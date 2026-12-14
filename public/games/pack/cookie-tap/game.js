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
'Offline':'OFFLINE\x20EARNING','Hour':'hours','Minute':'minutes','Second':'seconds','Settings':'SETTINGS','Score':'Cookies','PerSecond':'cookies\x20per\x20second','Combo':'X\x20MULTIPLIER','Buy':'BUY','ShopLabel':'COOKIE','BuildingName':['tapper','grandma','farm','bakery','factory'],'UpgradeDesc':['Tappers\x20and\x20taps\x20are\x20twice\x20as\x20efficient.','Grandmas\x20are\x20twice\x20as\x20efficient.','Farms\x20are\x20twice\x20as\x20efficient.','Bakeries\x20are\x20twice\x20as\x20efficient.','Factories\x20are\x20twice\x20as\x20efficient.'],'Producing':'\x20PRODUCING','Each':'Each\x20producing\x20','CurrentMultiplier':'Current\x20Multiplier\x20:','NextMultiplier':'Next\x20Multiplier\x20:','NextLevel':'Upgrade\x20Level\x20:','Multiplier':'Multiplier\x20x','Requirement':'Next\x20Upgrade\x20Requirement\x20:','Level':'Owned\x20','Upgrade':'\x20Upgrade','OfflineDesc':'You\x20have\x20been\x20offline\x20for\x20:\x20','EarnedDesc':'You\x20earned\x20:\x20','OkayBtn':'OKAY','TutorialTap':'Tap\x20this\x20giant\x20cookie\x20to\x20get\x20more\x20cookies!','TutorialCombo':['When\x20this\x20bar\x20is\x20full,','you\x27ll\x20get\x20extra\x20cookies.'],'TutorialBuy':['Buy\x20buildings\x20to\x20produce','cookies\x20for\x20you\x20automatically.'],'TutorialUpgrade':['Don\x27t\x20forget\x20to\x20upgrade\x20your\x20building','to\x20get\x20more\x20cookies!'],'TutorialGolden':['This\x20is\x20it!\x20','This\x20special\x20cookie\x20will\x20give\x20you\x20extra\x20cookies!']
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
var _0x587e02=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x396744=_0x587e02['MobileAdInGamePreroll'],_0x4c3a49=_0x396744+_0x587e02['MobileAdInGamePreroll2'],_0x587e02=_0x4c3a49+_0x587e02['MobileAdInGamePreroll3'],_0x3524a5=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x3524a5),_0x3524a5<=_0x396744?this['selectedOverlayName']='MobileAdInGamePreroll':_0x3524a5<=_0x4c3a49?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x3524a5<=_0x587e02&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x5c4c82){
var _0x53eebd=_0x5c4c82,_0x48d282=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x53eebd+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x53eebd--,0x0>_0x53eebd&&(clearInterval(_0x48d282),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0xf9de9e=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x453b43=_0xf9de9e['MobileAdInGameHeader'],_0x3d9224=_0x453b43+_0xf9de9e['MobileAdInGameHeader2'],_0xf9de9e=_0x3d9224+_0xf9de9e['MobileAdInGameHeader3'],_0x10caa7=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x10caa7),_0x10caa7<=_0x453b43?this['selectedOverlayName']='MobileAdInGameHeader':_0x10caa7<=_0x3d9224?this['selectedOverlayName']='MobileAdInGameHeader2':_0x10caa7<=_0xf9de9e&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x975a2f){
var _0xe751c2=setInterval(function(){
_0x975a2f--,0x0>_0x975a2f&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0xe751c2));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x467a20=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x198ce9=_0x467a20['MobileAdInGameFooter'],_0x3a1eae=_0x198ce9+_0x467a20['MobileAdInGameFooter2'],_0x467a20=_0x3a1eae+_0x467a20['MobileAdInGameFooter3'],_0x1d5be8=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x1d5be8),_0x1d5be8<=_0x198ce9?this['selectedOverlayName']='MobileAdInGameFooter':_0x1d5be8<=_0x3a1eae?this['selectedOverlayName']='MobileAdInGameFooter2':_0x1d5be8<=_0x467a20&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x57bfb7){
var _0x1431ba=setInterval(function(){
_0x57bfb7--,0x0>_0x57bfb7&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x1431ba));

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
var _0x4548f0=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x1137fc=_0x4548f0['MobileAdInGameEnd'],_0xa61e77=_0x1137fc+_0x4548f0['MobileAdInGameEnd2'],_0x4548f0=_0xa61e77+_0x4548f0['MobileAdInGameEnd3'],_0xfcecea=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0xfcecea),_0xfcecea<=_0x1137fc?this['selectedOverlayName']='MobileAdInGameEnd':_0xfcecea<=_0xa61e77?this['selectedOverlayName']='MobileAdInGameEnd2':_0xfcecea<=_0x4548f0&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x58c71d){
var _0x181270=_0x58c71d,_0x513b4d=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x181270+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x181270--,0x0>_0x181270&&(clearInterval(_0x513b4d),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0xfdf31d,_0xe23b28){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0xfdf31d['document']?_0xe23b28(_0xfdf31d,!0x0):function(_0x35337e){
if(!_0x35337e['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0xe23b28(_0x35337e);

}:_0xe23b28(_0xfdf31d);

}('undefined'!=typeof window?window:this,function(_0x2cddb4,_0x310a31){
function _0x5c4a95(_0xf68a4f,_0x4c4021){
_0x4c4021=_0x4c4021||_0x56b290;
var _0x62836d=_0x4c4021['createElement']('script');
_0x62836d['text']=_0xf68a4f,_0x4c4021['head']['appendChild'](_0x62836d)['parentNode']['removeChild'](_0x62836d);

}function _0xdb9c4b(_0x301aa7){
var _0x6dd5e7=!!_0x301aa7&&'length'in _0x301aa7&&_0x301aa7['length'],_0x1437cc=_0x23b4f2['type'](_0x301aa7);
return'function'!==_0x1437cc&&!_0x23b4f2['isWindow'](_0x301aa7)&&('array'===_0x1437cc||0x0===_0x6dd5e7||'number'==typeof _0x6dd5e7&&0x0<_0x6dd5e7&&_0x6dd5e7-0x1 in _0x301aa7);

}function _0x1ee65b(_0x29d3c5,_0x35193e){
return _0x29d3c5['nodeName']&&_0x29d3c5['nodeName']['toLowerCase']()===_0x35193e['toLowerCase']();

}function _0x1e1fd1(_0x8a2f8f,_0x471835,_0x17d09c){
return _0x23b4f2['isFunction'](_0x471835)?_0x23b4f2['grep'](_0x8a2f8f,function(_0x298538,_0x18e9cd){
return!!_0x471835['call'](_0x298538,_0x18e9cd,_0x298538)!==_0x17d09c;

}):_0x471835['nodeType']?_0x23b4f2['grep'](_0x8a2f8f,function(_0x3a1459){
return _0x3a1459===_0x471835!==_0x17d09c;

}):'string'!=typeof _0x471835?_0x23b4f2['grep'](_0x8a2f8f,function(_0xcd254e){
return-0x1<_0x295449['call'](_0x471835,_0xcd254e)!==_0x17d09c;

}):_0xeac786['test'](_0x471835)?_0x23b4f2['filter'](_0x471835,_0x8a2f8f,_0x17d09c):(_0x471835=_0x23b4f2['filter'](_0x471835,_0x8a2f8f),_0x23b4f2['grep'](_0x8a2f8f,function(_0xee81ec){
return-0x1<_0x295449['call'](_0x471835,_0xee81ec)!==_0x17d09c&&0x1===_0xee81ec['nodeType'];

}));

}function _0x5e4b10(_0x1d841a,_0x2198a4){
for(;
(_0x1d841a=_0x1d841a[_0x2198a4])&&0x1!==_0x1d841a['nodeType'];
);
return _0x1d841a;

}function _0x31728b(_0x2e67b9){
return _0x2e67b9;

}function _0x2b1bc4(_0x15854c){
throw _0x15854c;

}function _0x3d95ca(_0x508619,_0x210a07,_0xef7771,_0x5b6275){
var _0x153ca3;
try{
_0x508619&&_0x23b4f2['isFunction'](_0x153ca3=_0x508619['promise'])?_0x153ca3['call'](_0x508619)['done'](_0x210a07)['fail'](_0xef7771):_0x508619&&_0x23b4f2['isFunction'](_0x153ca3=_0x508619['then'])?_0x153ca3['call'](_0x508619,_0x210a07,_0xef7771):_0x210a07['apply'](void 0x0,[_0x508619]['slice'](_0x5b6275));

}catch(_0x4447fc){
_0xef7771['apply'](void 0x0,[_0x4447fc]);

}
}function _0x4905fc(){
_0x56b290['removeEventListener']('DOMContentLoaded',_0x4905fc),_0x2cddb4['removeEventListener']('load',_0x4905fc),_0x23b4f2['ready']();

}function _0x47a6(){
this['expando']=_0x23b4f2['expando']+_0x47a6['uid']++;

}function _0x39d17d(_0x5c312a,_0x2cec76,_0x32862c){
var _0x4aef34;
if(void 0x0===_0x32862c&&0x1===_0x5c312a['nodeType']){
if(_0x4aef34='data-'+_0x2cec76['replace'](_0x3a3ac7,'-$&')['toLowerCase'](),_0x32862c=_0x5c312a['getAttribute'](_0x4aef34),'string'==typeof _0x32862c){
try{
_0x32862c='true'===_0x32862c||'false'!==_0x32862c&&('null'===_0x32862c?null:_0x32862c===+_0x32862c+''?+_0x32862c:_0x3e1590['test'](_0x32862c)?JSON['parse'](_0x32862c):_0x32862c);

}catch(_0x107058){

}_0x1e0be2['set'](_0x5c312a,_0x2cec76,_0x32862c);

}else _0x32862c=void 0x0;

}return _0x32862c;

}function _0xa4b976(_0x153d8b,_0x359383,_0x255256,_0x52b5ae){
var _0x1ffc1c,_0x148f50=0x1,_0x7a3f3a=0x14,_0x56c84d=_0x52b5ae?function(){
return _0x52b5ae['cur']();

}:function(){
return _0x23b4f2['css'](_0x153d8b,_0x359383,'');

},_0x31e0c2=_0x56c84d(),_0xc4fe17=_0x255256&&_0x255256[0x3]||(_0x23b4f2['cssNumber'][_0x359383]?'':'px'),_0x5be5b9=(_0x23b4f2['cssNumber'][_0x359383]||'px'!==_0xc4fe17&&+_0x31e0c2)&&_0x1326b9['exec'](_0x23b4f2['css'](_0x153d8b,_0x359383));
if(_0x5be5b9&&_0x5be5b9[0x3]!==_0xc4fe17){
_0xc4fe17=_0xc4fe17||_0x5be5b9[0x3],_0x255256=_0x255256||[],_0x5be5b9=+_0x31e0c2||0x1;
do _0x148f50=_0x148f50||'.5',_0x5be5b9/=_0x148f50,_0x23b4f2['style'](_0x153d8b,_0x359383,_0x5be5b9+_0xc4fe17);
while(_0x148f50!==(_0x148f50=_0x56c84d()/_0x31e0c2)&&0x1!==_0x148f50&&--_0x7a3f3a);

}return _0x255256&&(_0x5be5b9=+_0x5be5b9||+_0x31e0c2||0x0,_0x1ffc1c=_0x255256[0x1]?_0x5be5b9+(_0x255256[0x1]+0x1)*_0x255256[0x2]:+_0x255256[0x2],_0x52b5ae&&(_0x52b5ae['unit']=_0xc4fe17,_0x52b5ae['start']=_0x5be5b9,_0x52b5ae['end']=_0x1ffc1c)),_0x1ffc1c;

}function _0x263f58(_0x4339cb,_0x148cdb){
for(var _0x1942fa,_0x478e2c,_0x39118b=[],_0x6e7522=0x0,_0x3b3db9=_0x4339cb['length'];
_0x6e7522<_0x3b3db9;
_0x6e7522++)if(_0x478e2c=_0x4339cb[_0x6e7522],_0x478e2c['style']){
if(_0x1942fa=_0x478e2c['style']['display'],_0x148cdb){
if('none'===_0x1942fa&&(_0x39118b[_0x6e7522]=_0x212534['get'](_0x478e2c,'display')||null,_0x39118b[_0x6e7522]||(_0x478e2c['style']['display']='')),''===_0x478e2c['style']['display']&&_0x3406f0(_0x478e2c)){
_0x1942fa=_0x39118b;
var _0x385f63=_0x6e7522,_0x5d40c7,_0x786c54=void 0x0;
_0x5d40c7=_0x478e2c['ownerDocument'];
var _0x3c73d7=_0x478e2c['nodeName'];
_0x5d40c7=(_0x478e2c=_0x1d6783[_0x3c73d7])?_0x478e2c:(_0x786c54=_0x5d40c7['body']['appendChild'](_0x5d40c7['createElement'](_0x3c73d7)),_0x478e2c=_0x23b4f2['css'](_0x786c54,'display'),_0x786c54['parentNode']['removeChild'](_0x786c54),'none'===_0x478e2c&&(_0x478e2c='block'),_0x1d6783[_0x3c73d7]=_0x478e2c,_0x478e2c),_0x1942fa[_0x385f63]=_0x5d40c7;

}
}else'none'!==_0x1942fa&&(_0x39118b[_0x6e7522]='none',_0x212534['set'](_0x478e2c,'display',_0x1942fa));

}for(_0x6e7522=0x0;
_0x6e7522<_0x3b3db9;
_0x6e7522++)null!=_0x39118b[_0x6e7522]&&(_0x4339cb[_0x6e7522]['style']['display']=_0x39118b[_0x6e7522]);
return _0x4339cb;

}function _0x5ed4e2(_0x4de30e,_0x1f4d57){
var _0x4c4666;
return _0x4c4666='undefined'!=typeof _0x4de30e['getElementsByTagName']?_0x4de30e['getElementsByTagName'](_0x1f4d57||'*'):'undefined'!=typeof _0x4de30e['querySelectorAll']?_0x4de30e['querySelectorAll'](_0x1f4d57||'*'):[],void 0x0===_0x1f4d57||_0x1f4d57&&_0x1ee65b(_0x4de30e,_0x1f4d57)?_0x23b4f2['merge']([_0x4de30e],_0x4c4666):_0x4c4666;

}function _0xd8fb1e(_0x10c252,_0x458ffb){
for(var _0xdd81af=0x0,_0x5bc86a=_0x10c252['length'];
_0xdd81af<_0x5bc86a;
_0xdd81af++)_0x212534['set'](_0x10c252[_0xdd81af],'globalEval',!_0x458ffb||_0x212534['get'](_0x458ffb[_0xdd81af],'globalEval'));

}function _0x5b86e0(_0xb92e31,_0x465218,_0x48f741,_0x4a3264,_0x25b2a7){
for(var _0x11131d,_0xb926df,_0x17a187,_0x1f7ef5,_0x3fca63=_0x465218['createDocumentFragment'](),_0x53c721=[],_0x167feb=0x0,_0x43ce3a=_0xb92e31['length'];
_0x167feb<_0x43ce3a;
_0x167feb++)if(_0x11131d=_0xb92e31[_0x167feb],_0x11131d||0x0===_0x11131d){
if('object'===_0x23b4f2['type'](_0x11131d))_0x23b4f2['merge'](_0x53c721,_0x11131d['nodeType']?[_0x11131d]:_0x11131d);
else{
if(_0x7cf1a6['test'](_0x11131d)){
_0xb926df=_0xb926df||_0x3fca63['appendChild'](_0x465218['createElement']('div')),_0x17a187=(_0x170c8e['exec'](_0x11131d)||['',''])[0x1]['toLowerCase'](),_0x17a187=_0x2ed2cc[_0x17a187]||_0x2ed2cc['_default'],_0xb926df['innerHTML']=_0x17a187[0x1]+_0x23b4f2['htmlPrefilter'](_0x11131d)+_0x17a187[0x2];
for(_0x17a187=_0x17a187[0x0];
_0x17a187--;
)_0xb926df=_0xb926df['lastChild'];
_0x23b4f2['merge'](_0x53c721,_0xb926df['childNodes']),_0xb926df=_0x3fca63['firstChild'],_0xb926df['textContent']='';

}else _0x53c721['push'](_0x465218['createTextNode'](_0x11131d));

}
}_0x3fca63['textContent']='';
for(_0x167feb=0x0;
_0x11131d=_0x53c721[_0x167feb++];
)if(_0x4a3264&&-0x1<_0x23b4f2['inArray'](_0x11131d,_0x4a3264))_0x25b2a7&&_0x25b2a7['push'](_0x11131d);
else{
if(_0x1f7ef5=_0x23b4f2['contains'](_0x11131d['ownerDocument'],_0x11131d),_0xb926df=_0x5ed4e2(_0x3fca63['appendChild'](_0x11131d),'script'),_0x1f7ef5&&_0xd8fb1e(_0xb926df),_0x48f741){
for(_0x17a187=0x0;
_0x11131d=_0xb926df[_0x17a187++];
)_0x1d3a43['test'](_0x11131d['type']||'')&&_0x48f741['push'](_0x11131d);

}
}return _0x3fca63;

}function _0x593b17(){
return!0x0;

}function _0x1e95cb(){
return!0x1;

}function _0x4eb340(){
try{
return _0x56b290['activeElement'];

}catch(_0x42b931){

}
}function _0x5623cb(_0x4cc260,_0x2cf7f2,_0x4091b9,_0x4ec960,_0x54deea,_0x4d89ef){
var _0x2eee1b,_0x35b687;
if('object'==typeof _0x2cf7f2){
'string'!=typeof _0x4091b9&&(_0x4ec960=_0x4ec960||_0x4091b9,_0x4091b9=void 0x0);
for(_0x35b687 in _0x2cf7f2)_0x5623cb(_0x4cc260,_0x35b687,_0x4091b9,_0x4ec960,_0x2cf7f2[_0x35b687],_0x4d89ef);
return _0x4cc260;

}if(null==_0x4ec960&&null==_0x54deea?(_0x54deea=_0x4091b9,_0x4ec960=_0x4091b9=void 0x0):null==_0x54deea&&('string'==typeof _0x4091b9?(_0x54deea=_0x4ec960,_0x4ec960=void 0x0):(_0x54deea=_0x4ec960,_0x4ec960=_0x4091b9,_0x4091b9=void 0x0)),!0x1===_0x54deea)_0x54deea=_0x1e95cb;
else{
if(!_0x54deea)return _0x4cc260;

}return 0x1===_0x4d89ef&&(_0x2eee1b=_0x54deea,_0x54deea=function(_0x499c6e){
return _0x23b4f2()['off'](_0x499c6e),_0x2eee1b['apply'](this,arguments);

},_0x54deea['guid']=_0x2eee1b['guid']||(_0x2eee1b['guid']=_0x23b4f2['guid']++)),_0x4cc260['each'](function(){
_0x23b4f2['event']['add'](this,_0x2cf7f2,_0x54deea,_0x4ec960,_0x4091b9);

});

}function _0x5b62b1(_0x1228b6,_0x299ee8){
return _0x1ee65b(_0x1228b6,'table')&&_0x1ee65b(0xb!==_0x299ee8['nodeType']?_0x299ee8:_0x299ee8['firstChild'],'tr')?_0x23b4f2('>tbody',_0x1228b6)[0x0]||_0x1228b6:_0x1228b6;

}function _0x3e299c(_0x482098){
return _0x482098['type']=(null!==_0x482098['getAttribute']('type'))+'/'+_0x482098['type'],_0x482098;

}function _0xc809b5(_0x2c1555){
var _0x36dffb=_0x3b05d0['exec'](_0x2c1555['type']);
return _0x36dffb?_0x2c1555['type']=_0x36dffb[0x1]:_0x2c1555['removeAttribute']('type'),_0x2c1555;

}function _0x181c19(_0x2cfb2e,_0x15dc72){
var _0x54f72f,_0x5de469,_0x5ed14c,_0xc00229,_0x365901,_0x4329a0;
if(0x1===_0x15dc72['nodeType']){
if(_0x212534['hasData'](_0x2cfb2e)&&(_0x54f72f=_0x212534['access'](_0x2cfb2e),_0x5de469=_0x212534['set'](_0x15dc72,_0x54f72f),_0x4329a0=_0x54f72f['events']))for(_0x5ed14c in(delete _0x5de469['handle'],_0x5de469['events']={

},_0x4329a0)){
_0x54f72f=0x0;
for(_0x5de469=_0x4329a0[_0x5ed14c]['length'];
_0x54f72f<_0x5de469;
_0x54f72f++)_0x23b4f2['event']['add'](_0x15dc72,_0x5ed14c,_0x4329a0[_0x5ed14c][_0x54f72f]);

}_0x1e0be2['hasData'](_0x2cfb2e)&&(_0xc00229=_0x1e0be2['access'](_0x2cfb2e),_0x365901=_0x23b4f2['extend']({

},_0xc00229),_0x1e0be2['set'](_0x15dc72,_0x365901));

}
}function _0x3102ba(_0x46f2d3,_0x22292c,_0x21d683,_0x222ef4){
_0x22292c=_0x412c3b['apply']([],_0x22292c);
var _0x46bbf7,_0x14c75a,_0x2375d0,_0x2f4721,_0x413b6f=0x0,_0x49ed7f=_0x46f2d3['length'],_0x3844d5=_0x49ed7f-0x1,_0x3cb406=_0x22292c[0x0],_0x4a7348=_0x23b4f2['isFunction'](_0x3cb406);
if(_0x4a7348||0x1<_0x49ed7f&&'string'==typeof _0x3cb406&&!_0x5b743b['checkClone']&&_0x5068ea['test'](_0x3cb406))return _0x46f2d3['each'](function(_0x24814f){
var _0x14e8e2=_0x46f2d3['eq'](_0x24814f);
_0x4a7348&&(_0x22292c[0x0]=_0x3cb406['call'](this,_0x24814f,_0x14e8e2['html']())),_0x3102ba(_0x14e8e2,_0x22292c,_0x21d683,_0x222ef4);

});
if(_0x49ed7f&&(_0x46bbf7=_0x5b86e0(_0x22292c,_0x46f2d3[0x0]['ownerDocument'],!0x1,_0x46f2d3,_0x222ef4),_0x14c75a=_0x46bbf7['firstChild'],0x1===_0x46bbf7['childNodes']['length']&&(_0x46bbf7=_0x14c75a),_0x14c75a||_0x222ef4)){
_0x14c75a=_0x23b4f2['map'](_0x5ed4e2(_0x46bbf7,'script'),_0x3e299c);
for(_0x2375d0=_0x14c75a['length'];
_0x413b6f<_0x49ed7f;
_0x413b6f++)_0x2f4721=_0x46bbf7,_0x413b6f!==_0x3844d5&&(_0x2f4721=_0x23b4f2['clone'](_0x2f4721,!0x0,!0x0),_0x2375d0&&_0x23b4f2['merge'](_0x14c75a,_0x5ed4e2(_0x2f4721,'script'))),_0x21d683['call'](_0x46f2d3[_0x413b6f],_0x2f4721,_0x413b6f);
if(_0x2375d0){
_0x46bbf7=_0x14c75a[_0x14c75a['length']-0x1]['ownerDocument'],_0x23b4f2['map'](_0x14c75a,_0xc809b5);
for(_0x413b6f=0x0;
_0x413b6f<_0x2375d0;
_0x413b6f++)_0x2f4721=_0x14c75a[_0x413b6f],_0x1d3a43['test'](_0x2f4721['type']||'')&&!_0x212534['access'](_0x2f4721,'globalEval')&&_0x23b4f2['contains'](_0x46bbf7,_0x2f4721)&&(_0x2f4721['src']?_0x23b4f2['_evalUrl']&&_0x23b4f2['_evalUrl'](_0x2f4721['src']):_0x5c4a95(_0x2f4721['textContent']['replace'](_0x4c0c8c,''),_0x46bbf7));

}
}return _0x46f2d3;

}function _0x235099(_0x1cf903,_0xf73c26,_0x1932b7){
for(var _0x11e669=_0xf73c26?_0x23b4f2['filter'](_0xf73c26,_0x1cf903):_0x1cf903,_0x594e38=0x0;
null!=(_0xf73c26=_0x11e669[_0x594e38]);
_0x594e38++)_0x1932b7||0x1!==_0xf73c26['nodeType']||_0x23b4f2['cleanData'](_0x5ed4e2(_0xf73c26)),_0xf73c26['parentNode']&&(_0x1932b7&&_0x23b4f2['contains'](_0xf73c26['ownerDocument'],_0xf73c26)&&_0xd8fb1e(_0x5ed4e2(_0xf73c26,'script')),_0xf73c26['parentNode']['removeChild'](_0xf73c26));
return _0x1cf903;

}function _0x1ef6e5(_0x5a858e,_0x523a8e,_0x1fbaa9){
var _0x5e38c4,_0x12ac17,_0x1f6cd7,_0x2fcb80,_0x446489=_0x5a858e['style'];
return _0x1fbaa9=_0x1fbaa9||_0x357dae(_0x5a858e),_0x1fbaa9&&(_0x2fcb80=_0x1fbaa9['getPropertyValue'](_0x523a8e)||_0x1fbaa9[_0x523a8e],''!==_0x2fcb80||_0x23b4f2['contains'](_0x5a858e['ownerDocument'],_0x5a858e)||(_0x2fcb80=_0x23b4f2['style'](_0x5a858e,_0x523a8e)),!_0x5b743b['pixelMarginRight']()&&_0x219064['test'](_0x2fcb80)&&_0x2e3e98['test'](_0x523a8e)&&(_0x5e38c4=_0x446489['width'],_0x12ac17=_0x446489['minWidth'],_0x1f6cd7=_0x446489['maxWidth'],_0x446489['minWidth']=_0x446489['maxWidth']=_0x446489['width']=_0x2fcb80,_0x2fcb80=_0x1fbaa9['width'],_0x446489['width']=_0x5e38c4,_0x446489['minWidth']=_0x12ac17,_0x446489['maxWidth']=_0x1f6cd7)),void 0x0!==_0x2fcb80?_0x2fcb80+'':_0x2fcb80;

}function _0x38a642(_0x20a4e1,_0x16c427){
return{
'get':function(){
return _0x20a4e1()?void delete this['get']:(this['get']=_0x16c427)['apply'](this,arguments);

}
};

}function _0x5614d3(_0x59d971){
var _0x41ba7f=_0x23b4f2['cssProps'][_0x59d971];
if(!_0x41ba7f){
var _0x41ba7f=_0x23b4f2['cssProps'],_0x50aba1;
_0x34aabe:if(_0x50aba1=_0x59d971,!(_0x50aba1 in _0x5a0a95)){
for(var _0x481eab=_0x50aba1[0x0]['toUpperCase']()+_0x50aba1['slice'](0x1),_0x225e76=_0x41f6cc['length'];
_0x225e76--;
)if(_0x50aba1=_0x41f6cc[_0x225e76]+_0x481eab,_0x50aba1 in _0x5a0a95)break _0x34aabe;
_0x50aba1=void 0x0;

}_0x41ba7f=_0x41ba7f[_0x59d971]=_0x50aba1||_0x59d971;

}return _0x41ba7f;

}function _0x36c012(_0x58e7dd,_0x2f79c8,_0xdeddeb){
return(_0x58e7dd=_0x1326b9['exec'](_0x2f79c8))?Math['max'](0x0,_0x58e7dd[0x2]-(_0xdeddeb||0x0))+(_0x58e7dd[0x3]||'px'):_0x2f79c8;

}function _0x44d301(_0x513553,_0x32b8b5,_0x18b51f,_0x1ec67d,_0x587ce3){
var _0x44cc48=0x0;
for(_0x32b8b5=_0x18b51f===(_0x1ec67d?'border':'content')?0x4:'width'===_0x32b8b5?0x1:0x0;
0x4>_0x32b8b5;
_0x32b8b5+=0x2)'margin'===_0x18b51f&&(_0x44cc48+=_0x23b4f2['css'](_0x513553,_0x18b51f+_0x471b94[_0x32b8b5],!0x0,_0x587ce3)),_0x1ec67d?('content'===_0x18b51f&&(_0x44cc48-=_0x23b4f2['css'](_0x513553,'padding'+_0x471b94[_0x32b8b5],!0x0,_0x587ce3)),'margin'!==_0x18b51f&&(_0x44cc48-=_0x23b4f2['css'](_0x513553,'border'+_0x471b94[_0x32b8b5]+'Width',!0x0,_0x587ce3))):(_0x44cc48+=_0x23b4f2['css'](_0x513553,'padding'+_0x471b94[_0x32b8b5],!0x0,_0x587ce3),'padding'!==_0x18b51f&&(_0x44cc48+=_0x23b4f2['css'](_0x513553,'border'+_0x471b94[_0x32b8b5]+'Width',!0x0,_0x587ce3)));
return _0x44cc48;

}function _0x3524a3(_0x2668c8,_0x44b86d,_0x58de24){
var _0x5675e7,_0x558a33=_0x357dae(_0x2668c8),_0x231072=_0x1ef6e5(_0x2668c8,_0x44b86d,_0x558a33),_0x4fd65='border-box'===_0x23b4f2['css'](_0x2668c8,'boxSizing',!0x1,_0x558a33);
return _0x219064['test'](_0x231072)?_0x231072:(_0x5675e7=_0x4fd65&&(_0x5b743b['boxSizingReliable']()||_0x231072===_0x2668c8['style'][_0x44b86d]),'auto'===_0x231072&&(_0x231072=_0x2668c8['offset'+_0x44b86d[0x0]['toUpperCase']()+_0x44b86d['slice'](0x1)]),_0x231072=parseFloat(_0x231072)||0x0,_0x231072+_0x44d301(_0x2668c8,_0x44b86d,_0x58de24||(_0x4fd65?'border':'content'),_0x5675e7,_0x558a33)+'px');

}function _0x100542(_0x5cc47e,_0xfb4cea,_0xa0e7dc,_0x94872d,_0x5f17c9){
return new _0x100542['prototype']['init'](_0x5cc47e,_0xfb4cea,_0xa0e7dc,_0x94872d,_0x5f17c9);

}function _0x27e9f2(){
_0x5aa915&&(!0x1===_0x56b290['hidden']&&_0x2cddb4['requestAnimationFrame']?_0x2cddb4['requestAnimationFrame'](_0x27e9f2):_0x2cddb4['setTimeout'](_0x27e9f2,_0x23b4f2['fx']['interval']),_0x23b4f2['fx']['tick']());

}function _0xf1ff2b(){
return _0x2cddb4['setTimeout'](function(){
_0x1ef17e=void 0x0;

}),_0x1ef17e=_0x23b4f2['now']();

}function _0x1faab5(_0x4a84bd,_0x7dfc0){
var _0x39d48d,_0x2389af=0x0,_0x30e75c={
'height':_0x4a84bd
};
for(_0x7dfc0=_0x7dfc0?0x1:0x0;
0x4>_0x2389af;
_0x2389af+=0x2-_0x7dfc0)_0x39d48d=_0x471b94[_0x2389af],_0x30e75c['margin'+_0x39d48d]=_0x30e75c['padding'+_0x39d48d]=_0x4a84bd;
return _0x7dfc0&&(_0x30e75c['opacity']=_0x30e75c['width']=_0x4a84bd),_0x30e75c;

}function _0x2d6ecc(_0x1f097d,_0x392d26,_0x2ca000){
for(var _0x4ef489,_0x20755b=(_0x2b2c67['tweeners'][_0x392d26]||[])['concat'](_0x2b2c67['tweeners']['*']),_0x30aebb=0x0,_0xb35d5d=_0x20755b['length'];
_0x30aebb<_0xb35d5d;
_0x30aebb++)if(_0x4ef489=_0x20755b[_0x30aebb]['call'](_0x2ca000,_0x392d26,_0x1f097d))return _0x4ef489;

}function _0x2b2c67(_0x54e8d9,_0x5d930f,_0x4713c0){
var _0x27dbd2,_0xf90297,_0xe84fc6=0x0,_0x1cfcde=_0x2b2c67['prefilters']['length'],_0x3201af=_0x23b4f2['Deferred']()['always'](function(){
delete _0x14320d['elem'];

}),_0x14320d=function(){
if(_0xf90297)return!0x1;
for(var _0x201b21=_0x1ef17e||_0xf1ff2b(),_0x201b21=Math['max'](0x0,_0x53f6c0['startTime']+_0x53f6c0['duration']-_0x201b21),_0xaeabed=0x1-(_0x201b21/_0x53f6c0['duration']||0x0),_0x7dc7e3=0x0,_0xa5a1ff=_0x53f6c0['tweens']['length'];
_0x7dc7e3<_0xa5a1ff;
_0x7dc7e3++)_0x53f6c0['tweens'][_0x7dc7e3]['run'](_0xaeabed);
return _0x3201af['notifyWith'](_0x54e8d9,[_0x53f6c0,_0xaeabed,_0x201b21]),0x1>_0xaeabed&&_0xa5a1ff?_0x201b21:(_0xa5a1ff||_0x3201af['notifyWith'](_0x54e8d9,[_0x53f6c0,0x1,0x0]),_0x3201af['resolveWith'](_0x54e8d9,[_0x53f6c0]),!0x1);

},_0x53f6c0=_0x3201af['promise']({
'elem':_0x54e8d9,'props':_0x23b4f2['extend']({

},_0x5d930f),'opts':_0x23b4f2['extend'](!0x0,{
'specialEasing':{

},'easing':_0x23b4f2['easing']['_default']
},_0x4713c0),'originalProperties':_0x5d930f,'originalOptions':_0x4713c0,'startTime':_0x1ef17e||_0xf1ff2b(),'duration':_0x4713c0['duration'],'tweens':[],'createTween':function(_0x1bb6cb,_0x467573){
var _0x434968=_0x23b4f2['Tween'](_0x54e8d9,_0x53f6c0['opts'],_0x1bb6cb,_0x467573,_0x53f6c0['opts']['specialEasing'][_0x1bb6cb]||_0x53f6c0['opts']['easing']);
return _0x53f6c0['tweens']['push'](_0x434968),_0x434968;

},'stop':function(_0x527eaa){
var _0x4642fc=0x0,_0x401e53=_0x527eaa?_0x53f6c0['tweens']['length']:0x0;
if(_0xf90297)return this;
for(_0xf90297=!0x0;
_0x4642fc<_0x401e53;
_0x4642fc++)_0x53f6c0['tweens'][_0x4642fc]['run'](0x1);
return _0x527eaa?(_0x3201af['notifyWith'](_0x54e8d9,[_0x53f6c0,0x1,0x0]),_0x3201af['resolveWith'](_0x54e8d9,[_0x53f6c0,_0x527eaa])):_0x3201af['rejectWith'](_0x54e8d9,[_0x53f6c0,_0x527eaa]),this;

}
});
_0x5d930f=_0x53f6c0['props'],_0x4713c0=_0x53f6c0['opts']['specialEasing'];
var _0x46971a,_0x41b97b,_0x32b90f,_0x31acd8;
for(_0x27dbd2 in _0x5d930f)if(_0x46971a=_0x23b4f2['camelCase'](_0x27dbd2),_0x41b97b=_0x4713c0[_0x46971a],_0x32b90f=_0x5d930f[_0x27dbd2],Array['isArray'](_0x32b90f)&&(_0x41b97b=_0x32b90f[0x1],_0x32b90f=_0x5d930f[_0x27dbd2]=_0x32b90f[0x0]),_0x27dbd2!==_0x46971a&&(_0x5d930f[_0x46971a]=_0x32b90f,delete _0x5d930f[_0x27dbd2]),_0x31acd8=_0x23b4f2['cssHooks'][_0x46971a],_0x31acd8&&'expand'in _0x31acd8){
for(_0x27dbd2 in(_0x32b90f=_0x31acd8['expand'](_0x32b90f),delete _0x5d930f[_0x46971a],_0x32b90f))_0x27dbd2 in _0x5d930f||(_0x5d930f[_0x27dbd2]=_0x32b90f[_0x27dbd2],_0x4713c0[_0x27dbd2]=_0x41b97b);

}else _0x4713c0[_0x46971a]=_0x41b97b;
for(;
_0xe84fc6<_0x1cfcde;
_0xe84fc6++)if(_0x27dbd2=_0x2b2c67['prefilters'][_0xe84fc6]['call'](_0x53f6c0,_0x54e8d9,_0x5d930f,_0x53f6c0['opts']))return _0x23b4f2['isFunction'](_0x27dbd2['stop'])&&(_0x23b4f2['_queueHooks'](_0x53f6c0['elem'],_0x53f6c0['opts']['queue'])['stop']=_0x23b4f2['proxy'](_0x27dbd2['stop'],_0x27dbd2)),_0x27dbd2;
return _0x23b4f2['map'](_0x5d930f,_0x2d6ecc,_0x53f6c0),_0x23b4f2['isFunction'](_0x53f6c0['opts']['start'])&&_0x53f6c0['opts']['start']['call'](_0x54e8d9,_0x53f6c0),_0x53f6c0['progress'](_0x53f6c0['opts']['progress'])['done'](_0x53f6c0['opts']['done'],_0x53f6c0['opts']['complete'])['fail'](_0x53f6c0['opts']['fail'])['always'](_0x53f6c0['opts']['always']),_0x23b4f2['fx']['timer'](_0x23b4f2['extend'](_0x14320d,{
'elem':_0x54e8d9,'anim':_0x53f6c0,'queue':_0x53f6c0['opts']['queue']
})),_0x53f6c0;

}function _0x2e7cb1(_0x2e02d0){
return(_0x2e02d0['match'](_0x5597dd)||[])['join']('\x20');

}function _0x20c51e(_0x443942){
return _0x443942['getAttribute']&&_0x443942['getAttribute']('class')||'';

}function _0x51ef45(_0x2d9d0e,_0x169379,_0x3ace86,_0x4da5fa){
var _0x5bbcbc;
if(Array['isArray'](_0x169379))_0x23b4f2['each'](_0x169379,function(_0x2fbc73,_0x1f76ba){
_0x3ace86||_0x5d3a6f['test'](_0x2d9d0e)?_0x4da5fa(_0x2d9d0e,_0x1f76ba):_0x51ef45(_0x2d9d0e+'['+('object'==typeof _0x1f76ba&&null!=_0x1f76ba?_0x2fbc73:'')+']',_0x1f76ba,_0x3ace86,_0x4da5fa);

});
else{
if(_0x3ace86||'object'!==_0x23b4f2['type'](_0x169379))_0x4da5fa(_0x2d9d0e,_0x169379);
else{
for(_0x5bbcbc in _0x169379)_0x51ef45(_0x2d9d0e+'['+_0x5bbcbc+']',_0x169379[_0x5bbcbc],_0x3ace86,_0x4da5fa);

}
}
}function _0x637de1(_0x4ac7aa){
return function(_0x2d8f3f,_0x251c03){
'string'!=typeof _0x2d8f3f&&(_0x251c03=_0x2d8f3f,_0x2d8f3f='*');
var _0x12c3ae,_0x3249f2=0x0,_0x159c67=_0x2d8f3f['toLowerCase']()['match'](_0x5597dd)||[];
if(_0x23b4f2['isFunction'](_0x251c03)){
for(;
_0x12c3ae=_0x159c67[_0x3249f2++];
)'+'===_0x12c3ae[0x0]?(_0x12c3ae=_0x12c3ae['slice'](0x1)||'*',(_0x4ac7aa[_0x12c3ae]=_0x4ac7aa[_0x12c3ae]||[])['unshift'](_0x251c03)):(_0x4ac7aa[_0x12c3ae]=_0x4ac7aa[_0x12c3ae]||[])['push'](_0x251c03);

}
};

}function _0xbcde35(_0x2e1d14,_0x47a86c,_0x525a47,_0x55cfca){
function _0x37becb(_0x1107c5){
var _0x426286;
return _0x294707[_0x1107c5]=!0x0,_0x23b4f2['each'](_0x2e1d14[_0x1107c5]||[],function(_0x3423a2,_0x12d904){
var _0x3814ed=_0x12d904(_0x47a86c,_0x525a47,_0x55cfca);
return'string'!=typeof _0x3814ed||_0x4a17da||_0x294707[_0x3814ed]?_0x4a17da?!(_0x426286=_0x3814ed):void 0x0:(_0x47a86c['dataTypes']['unshift'](_0x3814ed),_0x37becb(_0x3814ed),!0x1);

}),_0x426286;

}var _0x294707={

},_0x4a17da=_0x2e1d14===_0x2c554d;
return _0x37becb(_0x47a86c['dataTypes'][0x0])||!_0x294707['*']&&_0x37becb('*');

}function _0x337b70(_0x15fd5a,_0x29c8a3){
var _0x1b2a5b,_0x33f278,_0xf393e4=_0x23b4f2['ajaxSettings']['flatOptions']||{

};
for(_0x1b2a5b in _0x29c8a3)void 0x0!==_0x29c8a3[_0x1b2a5b]&&((_0xf393e4[_0x1b2a5b]?_0x15fd5a:_0x33f278||(_0x33f278={

}))[_0x1b2a5b]=_0x29c8a3[_0x1b2a5b]);
return _0x33f278&&_0x23b4f2['extend'](!0x0,_0x15fd5a,_0x33f278),_0x15fd5a;

}var _0x3e8bd4=[],_0x56b290=_0x2cddb4['document'],_0x235a5f=Object['getPrototypeOf'],_0x1fe36d=_0x3e8bd4['slice'],_0x412c3b=_0x3e8bd4['concat'],_0x384305=_0x3e8bd4['push'],_0x295449=_0x3e8bd4['indexOf'],_0x578e4f={

},_0x549aa1=_0x578e4f['toString'],_0x581b0b=_0x578e4f['hasOwnProperty'],_0x306c12=_0x581b0b['toString'],_0x1fc3eb=_0x306c12['call'](Object),_0x5b743b={

},_0x23b4f2=function(_0x3ff488,_0x151aa7){
return new _0x23b4f2['fn']['init'](_0x3ff488,_0x151aa7);

},_0x25095f=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x557dcd=/^-ms-/,_0x404211=/-([a-z])/g,_0x5d4a4b=function(_0x2a507b,_0x5d76d0){
return _0x5d76d0['toUpperCase']();

};
_0x23b4f2['fn']=_0x23b4f2['prototype']={
'jquery':'3.2.1','constructor':_0x23b4f2,'length':0x0,'toArray':function(){
return _0x1fe36d['call'](this);

},'get':function(_0x44420f){
return null==_0x44420f?_0x1fe36d['call'](this):0x0>_0x44420f?this[_0x44420f+this['length']]:this[_0x44420f];

},'pushStack':function(_0x170587){
return _0x170587=_0x23b4f2['merge'](this['constructor'](),_0x170587),(_0x170587['prevObject']=this,_0x170587);

},'each':function(_0x1ee494){
return _0x23b4f2['each'](this,_0x1ee494);

},'map':function(_0x51abca){
return this['pushStack'](_0x23b4f2['map'](this,function(_0x2d1f97,_0x1a7dba){
return _0x51abca['call'](_0x2d1f97,_0x1a7dba,_0x2d1f97);

}));

},'slice':function(){
return this['pushStack'](_0x1fe36d['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x4d26f7){
var _0x564643=this['length'];
return _0x4d26f7=+_0x4d26f7+(0x0>_0x4d26f7?_0x564643:0x0),this['pushStack'](0x0<=_0x4d26f7&&_0x4d26f7<_0x564643?[this[_0x4d26f7]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x384305,'sort':_0x3e8bd4['sort'],'splice':_0x3e8bd4['splice']
},_0x23b4f2['extend']=_0x23b4f2['fn']['extend']=function(){
var _0x249aeb,_0x2c2f23,_0x494eaa,_0x58864e,_0x1a0c56,_0x37d6ca,_0x3451c8=arguments[0x0]||{

},_0x503512=0x1,_0x4cf680=arguments['length'],_0x30f892=!0x1;
'boolean'==typeof _0x3451c8&&(_0x30f892=_0x3451c8,_0x3451c8=arguments[_0x503512]||{

},_0x503512++),'object'==typeof _0x3451c8||_0x23b4f2['isFunction'](_0x3451c8)||(_0x3451c8={

});
for(_0x503512===_0x4cf680&&(_0x3451c8=this,_0x503512--);
_0x503512<_0x4cf680;
_0x503512++)if(null!=(_0x249aeb=arguments[_0x503512])){
for(_0x2c2f23 in _0x249aeb)_0x494eaa=_0x3451c8[_0x2c2f23],_0x58864e=_0x249aeb[_0x2c2f23],_0x3451c8!==_0x58864e&&(_0x30f892&&_0x58864e&&(_0x23b4f2['isPlainObject'](_0x58864e)||(_0x1a0c56=Array['isArray'](_0x58864e)))?(_0x1a0c56?(_0x1a0c56=!0x1,_0x37d6ca=_0x494eaa&&Array['isArray'](_0x494eaa)?_0x494eaa:[]):_0x37d6ca=_0x494eaa&&_0x23b4f2['isPlainObject'](_0x494eaa)?_0x494eaa:{

},_0x3451c8[_0x2c2f23]=_0x23b4f2['extend'](_0x30f892,_0x37d6ca,_0x58864e)):void 0x0!==_0x58864e&&(_0x3451c8[_0x2c2f23]=_0x58864e));

}return _0x3451c8;

},_0x23b4f2['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x16436a){
throw Error(_0x16436a);

},'noop':function(){

},'isFunction':function(_0x57d986){
return'function'===_0x23b4f2['type'](_0x57d986);

},'isWindow':function(_0x162379){
return null!=_0x162379&&_0x162379===_0x162379['window'];

},'isNumeric':function(_0x40752b){
var _0x1ba7c2=_0x23b4f2['type'](_0x40752b);
return('number'===_0x1ba7c2||'string'===_0x1ba7c2)&&!isNaN(_0x40752b-parseFloat(_0x40752b));

},'isPlainObject':function(_0x5b9188){
var _0x4d7cd7,_0x2eb44f;
return!(!_0x5b9188||'[object\x20Object]'!==_0x549aa1['call'](_0x5b9188))&&(!(_0x4d7cd7=_0x235a5f(_0x5b9188))||(_0x2eb44f=_0x581b0b['call'](_0x4d7cd7,'constructor')&&_0x4d7cd7['constructor'],'function'==typeof _0x2eb44f&&_0x306c12['call'](_0x2eb44f)===_0x1fc3eb));

},'isEmptyObject':function(_0x1928a1){
for(var _0x3cf025 in _0x1928a1)return!0x1;
return!0x0;

},'type':function(_0x26c546){
return null==_0x26c546?_0x26c546+'':'object'==typeof _0x26c546||'function'==typeof _0x26c546?_0x578e4f[_0x549aa1['call'](_0x26c546)]||'object':typeof _0x26c546;

},'globalEval':function(_0x108358){
_0x5c4a95(_0x108358);

},'camelCase':function(_0xf43dfc){
return _0xf43dfc['replace'](_0x557dcd,'ms-')['replace'](_0x404211,_0x5d4a4b);

},'each':function(_0x452dfb,_0x228264){
var _0x28a78a,_0x283ecb=0x0;
if(_0xdb9c4b(_0x452dfb)){
for(_0x28a78a=_0x452dfb['length'];
_0x283ecb<_0x28a78a&&!0x1!==_0x228264['call'](_0x452dfb[_0x283ecb],_0x283ecb,_0x452dfb[_0x283ecb]);
_0x283ecb++);

}else{
for(_0x283ecb in _0x452dfb)if(!0x1===_0x228264['call'](_0x452dfb[_0x283ecb],_0x283ecb,_0x452dfb[_0x283ecb]))break;

}return _0x452dfb;

},'trim':function(_0x1edd91){
return null==_0x1edd91?'':(_0x1edd91+'')['replace'](_0x25095f,'');

},'makeArray':function(_0x56a9a8,_0x11dcf5){
var _0x3ffd1b=_0x11dcf5||[];
return null!=_0x56a9a8&&(_0xdb9c4b(Object(_0x56a9a8))?_0x23b4f2['merge'](_0x3ffd1b,'string'==typeof _0x56a9a8?[_0x56a9a8]:_0x56a9a8):_0x384305['call'](_0x3ffd1b,_0x56a9a8)),_0x3ffd1b;

},'inArray':function(_0x51c906,_0x189d7b,_0x89469d){
return null==_0x189d7b?-0x1:_0x295449['call'](_0x189d7b,_0x51c906,_0x89469d);

},'merge':function(_0x3b1cab,_0x9d556){
for(var _0x3abe6d=+_0x9d556['length'],_0x2e971a=0x0,_0x33f4a0=_0x3b1cab['length'];
_0x2e971a<_0x3abe6d;
_0x2e971a++)_0x3b1cab[_0x33f4a0++]=_0x9d556[_0x2e971a];
return _0x3b1cab['length']=_0x33f4a0,_0x3b1cab;

},'grep':function(_0x3438c4,_0x61068c,_0x360a1f){
for(var _0x5d9cec=[],_0xe4a565=0x0,_0xfade16=_0x3438c4['length'],_0x3bce0d=!_0x360a1f;
_0xe4a565<_0xfade16;
_0xe4a565++)_0x360a1f=!_0x61068c(_0x3438c4[_0xe4a565],_0xe4a565),_0x360a1f!==_0x3bce0d&&_0x5d9cec['push'](_0x3438c4[_0xe4a565]);
return _0x5d9cec;

},'map':function(_0x752e8e,_0x22e6f3,_0x3ff2b7){
var _0x103053,_0x25f3ac,_0x2e0825=0x0,_0x23ed01=[];
if(_0xdb9c4b(_0x752e8e)){
for(_0x103053=_0x752e8e['length'];
_0x2e0825<_0x103053;
_0x2e0825++)_0x25f3ac=_0x22e6f3(_0x752e8e[_0x2e0825],_0x2e0825,_0x3ff2b7),null!=_0x25f3ac&&_0x23ed01['push'](_0x25f3ac);

}else{
for(_0x2e0825 in _0x752e8e)_0x25f3ac=_0x22e6f3(_0x752e8e[_0x2e0825],_0x2e0825,_0x3ff2b7),null!=_0x25f3ac&&_0x23ed01['push'](_0x25f3ac);

}return _0x412c3b['apply']([],_0x23ed01);

},'guid':0x1,'proxy':function(_0x3e08d0,_0x3e08a3){
var _0x1a1c3f,_0x5b559b,_0x387628;
if('string'==typeof _0x3e08a3&&(_0x1a1c3f=_0x3e08d0[_0x3e08a3],_0x3e08a3=_0x3e08d0,_0x3e08d0=_0x1a1c3f),_0x23b4f2['isFunction'](_0x3e08d0))return _0x5b559b=_0x1fe36d['call'](arguments,0x2),_0x387628=function(){
return _0x3e08d0['apply'](_0x3e08a3||this,_0x5b559b['concat'](_0x1fe36d['call'](arguments)));

},_0x387628['guid']=_0x3e08d0['guid']=_0x3e08d0['guid']||_0x23b4f2['guid']++,_0x387628;

},'now':Date['now'],'support':_0x5b743b
}),'function'==typeof Symbol&&(_0x23b4f2['fn'][Symbol['iterator']]=_0x3e8bd4[Symbol['iterator']]),_0x23b4f2['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x529f18,_0x17d3c8){
_0x578e4f['[object\x20'+_0x17d3c8+']']=_0x17d3c8['toLowerCase']();

});
var _0x480a39,_0x3412df=_0x2cddb4,_0x538378=function(_0x54621b,_0x37ced4,_0x58e561,_0x94cded){
var _0x15e216,_0x4f4acf,_0x29910c,_0x1ea29b,_0x3b0a7e,_0x313b60=_0x37ced4&&_0x37ced4['ownerDocument'],_0x252742=_0x37ced4?_0x37ced4['nodeType']:0x9;
if(_0x58e561=_0x58e561||[],'string'!=typeof _0x54621b||!_0x54621b||0x1!==_0x252742&&0x9!==_0x252742&&0xb!==_0x252742)return _0x58e561;
if(!_0x94cded&&((_0x37ced4?_0x37ced4['ownerDocument']||_0x37ced4:_0x12baab)!==_0x21019c&&_0x50caae(_0x37ced4),_0x37ced4=_0x37ced4||_0x21019c,_0x4c874b)){
if(0xb!==_0x252742&&(_0x1ea29b=_0x19c50e['exec'](_0x54621b))){
if(_0x15e216=_0x1ea29b[0x1]){
if(0x9===_0x252742){
if(!(_0x4f4acf=_0x37ced4['getElementById'](_0x15e216)))return _0x58e561;
if(_0x4f4acf['id']===_0x15e216)return _0x58e561['push'](_0x4f4acf),_0x58e561;

}else{
if(_0x313b60&&(_0x4f4acf=_0x313b60['getElementById'](_0x15e216))&&_0x2a478c(_0x37ced4,_0x4f4acf)&&_0x4f4acf['id']===_0x15e216)return _0x58e561['push'](_0x4f4acf),_0x58e561;

}
}else{
if(_0x1ea29b[0x2])return _0x813d46['apply'](_0x58e561,_0x37ced4['getElementsByTagName'](_0x54621b)),_0x58e561;
if((_0x15e216=_0x1ea29b[0x3])&&_0x378865['getElementsByClassName']&&_0x37ced4['getElementsByClassName'])return _0x813d46['apply'](_0x58e561,_0x37ced4['getElementsByClassName'](_0x15e216)),_0x58e561;

}
}if(_0x378865['qsa']&&!_0x15e109[_0x54621b+'\x20']&&(!_0x2b441e||!_0x2b441e['test'](_0x54621b))){
if(0x1!==_0x252742)_0x313b60=_0x37ced4,_0x3b0a7e=_0x54621b;
else{
if('object'!==_0x37ced4['nodeName']['toLowerCase']()){
(_0x29910c=_0x37ced4['getAttribute']('id'))?_0x29910c=_0x29910c['replace'](_0x41e7aa,_0x4dae87):_0x37ced4['setAttribute']('id',_0x29910c=_0x41cd85),_0x4f4acf=_0x4ea7f4(_0x54621b);
for(_0x15e216=_0x4f4acf['length'];
_0x15e216--;
)_0x4f4acf[_0x15e216]='#'+_0x29910c+'\x20'+_0x1e82ff(_0x4f4acf[_0x15e216]);
_0x3b0a7e=_0x4f4acf['join'](','),_0x313b60=_0x2cf501['test'](_0x54621b)&&_0x3db4e3(_0x37ced4['parentNode'])||_0x37ced4;

}
}if(_0x3b0a7e)try{
return _0x813d46['apply'](_0x58e561,_0x313b60['querySelectorAll'](_0x3b0a7e)),_0x58e561;

}catch(_0xc04e13){

}finally{
_0x29910c===_0x41cd85&&_0x37ced4['removeAttribute']('id');

}
}
}return _0x48a6f7(_0x54621b['replace'](_0x5a2148,'$1'),_0x37ced4,_0x58e561,_0x94cded);

},_0x18f6e4=function(){
function _0x4c14a(_0x3e53b4,_0x42a9af){
return _0x8f1fea['push'](_0x3e53b4+'\x20')>_0x134bd3['cacheLength']&&delete _0x4c14a[_0x8f1fea['shift']()],_0x4c14a[_0x3e53b4+'\x20']=_0x42a9af;

}var _0x8f1fea=[];
return _0x4c14a;

},_0x3f1aec=function(_0x42adab){
return _0x42adab[_0x41cd85]=!0x0,_0x42adab;

},_0xf013f1=function(_0x3771f2){
var _0x3fd0fb=_0x21019c['createElement']('fieldset');
try{
return!!_0x3771f2(_0x3fd0fb);

}catch(_0x935624){
return!0x1;

}finally{
_0x3fd0fb['parentNode']&&_0x3fd0fb['parentNode']['removeChild'](_0x3fd0fb);

}
},_0x1c1cfb=function(_0x2f1f33,_0x207b46){
for(var _0xfb707e=_0x2f1f33['split']('|'),_0x3b7928=_0xfb707e['length'];
_0x3b7928--;
)_0x134bd3['attrHandle'][_0xfb707e[_0x3b7928]]=_0x207b46;

},_0x4f9aad=function(_0x27544b,_0x4bab63){
var _0x204728=_0x4bab63&&_0x27544b,_0x21d09d=_0x204728&&0x1===_0x27544b['nodeType']&&0x1===_0x4bab63['nodeType']&&_0x27544b['sourceIndex']-_0x4bab63['sourceIndex'];
if(_0x21d09d)return _0x21d09d;
if(_0x204728){
for(;
_0x204728=_0x204728['nextSibling'];
)if(_0x204728===_0x4bab63)return-0x1;

}return _0x27544b?0x1:-0x1;

},_0x1c2df6=function(_0x4a0575){
return function(_0xdf9409){
return'input'===_0xdf9409['nodeName']['toLowerCase']()&&_0xdf9409['type']===_0x4a0575;

};

},_0x2817a9=function(_0x4ea953){
return function(_0x47c44f){
var _0x28b0a6=_0x47c44f['nodeName']['toLowerCase']();
return('input'===_0x28b0a6||'button'===_0x28b0a6)&&_0x47c44f['type']===_0x4ea953;

};

},_0x378835=function(_0x539a14){
return function(_0x345bca){
return'form'in _0x345bca?_0x345bca['parentNode']&&!0x1===_0x345bca['disabled']?'label'in _0x345bca?'label'in _0x345bca['parentNode']?_0x345bca['parentNode']['disabled']===_0x539a14:_0x345bca['disabled']===_0x539a14:_0x345bca['isDisabled']===_0x539a14||_0x345bca['isDisabled']!==!_0x539a14&&_0x527628(_0x345bca)===_0x539a14:_0x345bca['disabled']===_0x539a14:'label'in _0x345bca&&_0x345bca['disabled']===_0x539a14;

};

},_0x3ae8b2=function(_0x2bfd4a){
return _0x3f1aec(function(_0x1c4e24){
return _0x1c4e24=+_0x1c4e24,_0x3f1aec(function(_0x58cae9,_0x419b87){
for(var _0x347960,_0x5dc394=_0x2bfd4a([],_0x58cae9['length'],_0x1c4e24),_0x147715=_0x5dc394['length'];
_0x147715--;
)_0x58cae9[_0x347960=_0x5dc394[_0x147715]]&&(_0x58cae9[_0x347960]=!(_0x419b87[_0x347960]=_0x58cae9[_0x347960]));

});

});

},_0x3db4e3=function(_0x1ac7ef){
return _0x1ac7ef&&'undefined'!=typeof _0x1ac7ef['getElementsByTagName']&&_0x1ac7ef;

},_0x50ac0e=function(){

},_0x1e82ff=function(_0x54e076){
for(var _0x224047=0x0,_0x28c5bd=_0x54e076['length'],_0x532ea6='';
_0x224047<_0x28c5bd;
_0x224047++)_0x532ea6+=_0x54e076[_0x224047]['value'];
return _0x532ea6;

},_0x1cd10b=function(_0x1f99aa,_0x84e817,_0x3fef55){
var _0x5a4c9a=_0x84e817['dir'],_0x27223c=_0x84e817['next'],_0x584eda=_0x27223c||_0x5a4c9a,_0x439a1b=_0x3fef55&&'parentNode'===_0x584eda,_0x2603d1=_0x300bf2++;
return _0x84e817['first']?function(_0x4a0fb5,_0x494549,_0x502c7f){
for(;
_0x4a0fb5=_0x4a0fb5[_0x5a4c9a];
)if(0x1===_0x4a0fb5['nodeType']||_0x439a1b)return _0x1f99aa(_0x4a0fb5,_0x494549,_0x502c7f);
return!0x1;

}:function(_0xde9e1a,_0x2b3b7e,_0x2dcdb1){
var _0x359a4e,_0x401a7e,_0x220244,_0x199f3f=[_0x55da1a,_0x2603d1];
if(_0x2dcdb1)for(;
_0xde9e1a=_0xde9e1a[_0x5a4c9a];
){
if((0x1===_0xde9e1a['nodeType']||_0x439a1b)&&_0x1f99aa(_0xde9e1a,_0x2b3b7e,_0x2dcdb1))return!0x0;

}else{
for(;
_0xde9e1a=_0xde9e1a[_0x5a4c9a];
)if(0x1===_0xde9e1a['nodeType']||_0x439a1b){
if(_0x220244=_0xde9e1a[_0x41cd85]||(_0xde9e1a[_0x41cd85]={

}),_0x401a7e=_0x220244[_0xde9e1a['uniqueID']]||(_0x220244[_0xde9e1a['uniqueID']]={

}),_0x27223c&&_0x27223c===_0xde9e1a['nodeName']['toLowerCase']())_0xde9e1a=_0xde9e1a[_0x5a4c9a]||_0xde9e1a;
else{
if((_0x359a4e=_0x401a7e[_0x584eda])&&_0x359a4e[0x0]===_0x55da1a&&_0x359a4e[0x1]===_0x2603d1)return _0x199f3f[0x2]=_0x359a4e[0x2];
if(_0x401a7e[_0x584eda]=_0x199f3f,_0x199f3f[0x2]=_0x1f99aa(_0xde9e1a,_0x2b3b7e,_0x2dcdb1))return!0x0;

}
}
}return!0x1;

};

},_0x2a6394=function(_0x304ad3){
return 0x1<_0x304ad3['length']?function(_0x2411cb,_0x493e85,_0x1c35ab){
for(var _0x55efde=_0x304ad3['length'];
_0x55efde--;
)if(!_0x304ad3[_0x55efde](_0x2411cb,_0x493e85,_0x1c35ab))return!0x1;
return!0x0;

}:_0x304ad3[0x0];

},_0x3e974e=function(_0x490298,_0x115cb0,_0x5b4d31,_0x450f64,_0x50184e){
for(var _0xd7f99,_0x5946a0=[],_0x3d9028=0x0,_0x269624=_0x490298['length'],_0x52c0ba=null!=_0x115cb0;
_0x3d9028<_0x269624;
_0x3d9028++)(_0xd7f99=_0x490298[_0x3d9028])&&(_0x5b4d31&&!_0x5b4d31(_0xd7f99,_0x450f64,_0x50184e)||(_0x5946a0['push'](_0xd7f99),_0x52c0ba&&_0x115cb0['push'](_0x3d9028)));
return _0x5946a0;

},_0x54a1a7=function(_0x208c88,_0x1412a3,_0x1bd50f,_0x23a401,_0x402480,_0x2dc6c3){
return _0x23a401&&!_0x23a401[_0x41cd85]&&(_0x23a401=_0x54a1a7(_0x23a401)),_0x402480&&!_0x402480[_0x41cd85]&&(_0x402480=_0x54a1a7(_0x402480,_0x2dc6c3)),_0x3f1aec(function(_0x18132c,_0x332e9a,_0x1ddf38,_0x3d657c){
var _0x2aac18,_0x582b7a,_0x267fca=[],_0x4fe4ba=[],_0x5498a4=_0x332e9a['length'],_0xc65f15;
if(!(_0xc65f15=_0x18132c)){
_0xc65f15=_0x1412a3||'*';
for(var _0x40c49f=_0x1ddf38['nodeType']?[_0x1ddf38]:_0x1ddf38,_0x2a69db=[],_0x6239d6=0x0,_0x5562f0=_0x40c49f['length'];
_0x6239d6<_0x5562f0;
_0x6239d6++)_0x538378(_0xc65f15,_0x40c49f[_0x6239d6],_0x2a69db);
_0xc65f15=_0x2a69db;

}_0xc65f15=!_0x208c88||!_0x18132c&&_0x1412a3?_0xc65f15:_0x3e974e(_0xc65f15,_0x267fca,_0x208c88,_0x1ddf38,_0x3d657c),_0x40c49f=_0x1bd50f?_0x402480||(_0x18132c?_0x208c88:_0x5498a4||_0x23a401)?[]:_0x332e9a:_0xc65f15;
if(_0x1bd50f&&_0x1bd50f(_0xc65f15,_0x40c49f,_0x1ddf38,_0x3d657c),_0x23a401){
_0x2aac18=_0x3e974e(_0x40c49f,_0x4fe4ba),_0x23a401(_0x2aac18,[],_0x1ddf38,_0x3d657c);
for(_0x1ddf38=_0x2aac18['length'];
_0x1ddf38--;
)(_0x582b7a=_0x2aac18[_0x1ddf38])&&(_0x40c49f[_0x4fe4ba[_0x1ddf38]]=!(_0xc65f15[_0x4fe4ba[_0x1ddf38]]=_0x582b7a));

}if(_0x18132c){
if(_0x402480||_0x208c88){
if(_0x402480){
_0x2aac18=[];
for(_0x1ddf38=_0x40c49f['length'];
_0x1ddf38--;
)(_0x582b7a=_0x40c49f[_0x1ddf38])&&_0x2aac18['push'](_0xc65f15[_0x1ddf38]=_0x582b7a);
_0x402480(null,_0x40c49f=[],_0x2aac18,_0x3d657c);

}for(_0x1ddf38=_0x40c49f['length'];
_0x1ddf38--;
)(_0x582b7a=_0x40c49f[_0x1ddf38])&&-0x1<(_0x2aac18=_0x402480?_0x251cfc(_0x18132c,_0x582b7a):_0x267fca[_0x1ddf38])&&(_0x18132c[_0x2aac18]=!(_0x332e9a[_0x2aac18]=_0x582b7a));

}
}else _0x40c49f=_0x3e974e(_0x40c49f===_0x332e9a?_0x40c49f['splice'](_0x5498a4,_0x40c49f['length']):_0x40c49f),_0x402480?_0x402480(null,_0x332e9a,_0x40c49f,_0x3d657c):_0x813d46['apply'](_0x332e9a,_0x40c49f);

});

},_0x595bad=function(_0x2d74b3){
var _0x2837df,_0x3715e1,_0x287a68,_0x24a033=_0x2d74b3['length'],_0x36b595=_0x134bd3['relative'][_0x2d74b3[0x0]['type']];
_0x3715e1=_0x36b595||_0x134bd3['relative']['\x20'];
for(var _0x2811db=_0x36b595?0x1:0x0,_0x29cbc5=_0x1cd10b(function(_0x25a8f1){
return _0x25a8f1===_0x2837df;

},_0x3715e1,!0x0),_0x5bde2e=_0x1cd10b(function(_0x58512a){
return-0x1<_0x251cfc(_0x2837df,_0x58512a);

},_0x3715e1,!0x0),_0x5413aa=[function(_0x4914fc,_0x46621e,_0x36ae61){
return _0x4914fc=!_0x36b595&&(_0x36ae61||_0x46621e!==_0xa50dd2)||((_0x2837df=_0x46621e)['nodeType']?_0x29cbc5(_0x4914fc,_0x46621e,_0x36ae61):_0x5bde2e(_0x4914fc,_0x46621e,_0x36ae61)),(_0x2837df=null,_0x4914fc);

}];
_0x2811db<_0x24a033;
_0x2811db++)if(_0x3715e1=_0x134bd3['relative'][_0x2d74b3[_0x2811db]['type']])_0x5413aa=[_0x1cd10b(_0x2a6394(_0x5413aa),_0x3715e1)];
else{
if(_0x3715e1=_0x134bd3['filter'][_0x2d74b3[_0x2811db]['type']]['apply'](null,_0x2d74b3[_0x2811db]['matches']),_0x3715e1[_0x41cd85]){
for(_0x287a68=++_0x2811db;
_0x287a68<_0x24a033&&!_0x134bd3['relative'][_0x2d74b3[_0x287a68]['type']];
_0x287a68++);
return _0x54a1a7(0x1<_0x2811db&&_0x2a6394(_0x5413aa),0x1<_0x2811db&&_0x1e82ff(_0x2d74b3['slice'](0x0,_0x2811db-0x1)['concat']({
'value':'\x20'===_0x2d74b3[_0x2811db-0x2]['type']?'*':''
}))['replace'](_0x5a2148,'$1'),_0x3715e1,_0x2811db<_0x287a68&&_0x595bad(_0x2d74b3['slice'](_0x2811db,_0x287a68)),_0x287a68<_0x24a033&&_0x595bad(_0x2d74b3=_0x2d74b3['slice'](_0x287a68)),_0x287a68<_0x24a033&&_0x1e82ff(_0x2d74b3));

}_0x5413aa['push'](_0x3715e1);

}return _0x2a6394(_0x5413aa);

},_0xd72052,_0x378865,_0x134bd3,_0x3283b9,_0x28735d,_0x4ea7f4,_0x2606cb,_0x48a6f7,_0xa50dd2,_0x33d97f,_0x1805e1,_0x50caae,_0x21019c,_0x244eae,_0x4c874b,_0x2b441e,_0x6a37e5,_0x35798d,_0x2a478c,_0x41cd85='sizzle'+0x1*new Date(),_0x12baab=_0x3412df['document'],_0x55da1a=0x0,_0x300bf2=0x0,_0x151068=_0x18f6e4(),_0x467c99=_0x18f6e4(),_0x15e109=_0x18f6e4(),_0x3a04d9=function(_0x1ffbd6,_0x3cdc75){
return _0x1ffbd6===_0x3cdc75&&(_0x1805e1=!0x0),0x0;

},_0x4c95f2={

}['hasOwnProperty'],_0x48738c=[],_0x452e7f=_0x48738c['pop'],_0x1f06b7=_0x48738c['push'],_0x813d46=_0x48738c['push'],_0x4eaaf0=_0x48738c['slice'],_0x251cfc=function(_0x1b2a0d,_0x29b3b3){
for(var _0xeb4697=0x0,_0x321b1e=_0x1b2a0d['length'];
_0xeb4697<_0x321b1e;
_0xeb4697++)if(_0x1b2a0d[_0xeb4697]===_0x29b3b3)return _0xeb4697;
return-0x1;

},_0x23c51b=/[\x20\t\r\n\f]+/g,_0x5a2148=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x427bdf=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x4a8373=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x8b1e9b=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0xb90076=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x412d8d=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x38e99b={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0xb24dd2=/^(?:input|select|textarea|button)$/i,_0x504f2e=/^h\d$/i,_0xcdbc01=/^[^{
]+\{
\s*\[native \w/,_0x19c50e=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x2cf501=/[+~]/,_0x2533bc=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x37bdf4=function(_0x50811e,_0x3ed830,_0x44f499){
return _0x50811e='0x'+_0x3ed830-0x10000,_0x50811e!==_0x50811e||_0x44f499?_0x3ed830:0x0>_0x50811e?String['fromCharCode'](_0x50811e+0x10000):String['fromCharCode'](_0x50811e>>0xa|0xd800,0x3ff&_0x50811e|0xdc00);

},_0x41e7aa=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x4dae87=function(_0x4b19b7,_0x14e9db){
return _0x14e9db?'\x00'===_0x4b19b7?'�':_0x4b19b7['slice'](0x0,-0x1)+'\x5c'+_0x4b19b7['charCodeAt'](_0x4b19b7['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x4b19b7;

},_0x562721=function(){
_0x50caae();

},_0x527628=_0x1cd10b(function(_0x243c7c){
return!0x0===_0x243c7c['disabled']&&('form'in _0x243c7c||'label'in _0x243c7c);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x813d46['apply'](_0x48738c=_0x4eaaf0['call'](_0x12baab['childNodes']),_0x12baab['childNodes']),_0x48738c[_0x12baab['childNodes']['length']]['nodeType'];

}catch(_0x38cfb9){
_0x813d46={
'apply':_0x48738c['length']?function(_0x1b2e9f,_0x24721b){
_0x1f06b7['apply'](_0x1b2e9f,_0x4eaaf0['call'](_0x24721b));

}:function(_0x3c560f,_0x15f589){
for(var _0x7ca2cf=_0x3c560f['length'],_0x15a5c2=0x0;
_0x3c560f[_0x7ca2cf++]=_0x15f589[_0x15a5c2++];
);
_0x3c560f['length']=_0x7ca2cf-0x1;

}
};

}_0x378865=_0x538378['support']={

},_0x28735d=_0x538378['isXML']=function(_0x10e048){
return _0x10e048=_0x10e048&&(_0x10e048['ownerDocument']||_0x10e048)['documentElement'],!!_0x10e048&&'HTML'!==_0x10e048['nodeName'];

},_0x50caae=_0x538378['setDocument']=function(_0x31cd3e){
var _0x5ea834,_0x235f52;
return _0x31cd3e=_0x31cd3e?_0x31cd3e['ownerDocument']||_0x31cd3e:_0x12baab,_0x31cd3e!==_0x21019c&&0x9===_0x31cd3e['nodeType']&&_0x31cd3e['documentElement']?(_0x21019c=_0x31cd3e,_0x244eae=_0x21019c['documentElement'],_0x4c874b=!_0x28735d(_0x21019c),_0x12baab!==_0x21019c&&(_0x235f52=_0x21019c['defaultView'])&&_0x235f52['top']!==_0x235f52&&(_0x235f52['addEventListener']?_0x235f52['addEventListener']('unload',_0x562721,!0x1):_0x235f52['attachEvent']&&_0x235f52['attachEvent']('onunload',_0x562721)),_0x378865['attributes']=_0xf013f1(function(_0x168ece){
return _0x168ece['className']='i',!_0x168ece['getAttribute']('className');

}),_0x378865['getElementsByTagName']=_0xf013f1(function(_0x116a0c){
return _0x116a0c['appendChild'](_0x21019c['createComment']('')),!_0x116a0c['getElementsByTagName']('*')['length'];

}),_0x378865['getElementsByClassName']=_0xcdbc01['test'](_0x21019c['getElementsByClassName']),_0x378865['getById']=_0xf013f1(function(_0x5220a6){
return _0x244eae['appendChild'](_0x5220a6)['id']=_0x41cd85,!_0x21019c['getElementsByName']||!_0x21019c['getElementsByName'](_0x41cd85)['length'];

}),_0x378865['getById']?(_0x134bd3['filter']['ID']=function(_0x1bd747){
var _0x274943=_0x1bd747['replace'](_0x2533bc,_0x37bdf4);
return function(_0x7c586c){
return _0x7c586c['getAttribute']('id')===_0x274943;

};

},_0x134bd3['find']['ID']=function(_0x5364cf,_0x2f8736){
if('undefined'!=typeof _0x2f8736['getElementById']&&_0x4c874b){
var _0x2a2081=_0x2f8736['getElementById'](_0x5364cf);
return _0x2a2081?[_0x2a2081]:[];

}
}):(_0x134bd3['filter']['ID']=function(_0x161227){
var _0x1cd62e=_0x161227['replace'](_0x2533bc,_0x37bdf4);
return function(_0x329a6f){
return(_0x329a6f='undefined'!=typeof _0x329a6f['getAttributeNode']&&_0x329a6f['getAttributeNode']('id'))&&_0x329a6f['value']===_0x1cd62e;

};

},_0x134bd3['find']['ID']=function(_0x4badb0,_0xe16a02){
if('undefined'!=typeof _0xe16a02['getElementById']&&_0x4c874b){
var _0x68c05b,_0x103526,_0x5a6ead,_0x4c66ba=_0xe16a02['getElementById'](_0x4badb0);
if(_0x4c66ba){
if(_0x68c05b=_0x4c66ba['getAttributeNode']('id'),_0x68c05b&&_0x68c05b['value']===_0x4badb0)return[_0x4c66ba];
_0x5a6ead=_0xe16a02['getElementsByName'](_0x4badb0);
for(_0x103526=0x0;
_0x4c66ba=_0x5a6ead[_0x103526++];
)if(_0x68c05b=_0x4c66ba['getAttributeNode']('id'),_0x68c05b&&_0x68c05b['value']===_0x4badb0)return[_0x4c66ba];

}return[];

}
}),_0x134bd3['find']['TAG']=_0x378865['getElementsByTagName']?function(_0x2aeec4,_0x148d8e){
return'undefined'!=typeof _0x148d8e['getElementsByTagName']?_0x148d8e['getElementsByTagName'](_0x2aeec4):_0x378865['qsa']?_0x148d8e['querySelectorAll'](_0x2aeec4):void 0x0;

}:function(_0x591559,_0x2e6e27){
var _0x3134de,_0xf8f97a=[],_0x5aa01d=0x0,_0x2c7878=_0x2e6e27['getElementsByTagName'](_0x591559);
if('*'===_0x591559){
for(;
_0x3134de=_0x2c7878[_0x5aa01d++];
)0x1===_0x3134de['nodeType']&&_0xf8f97a['push'](_0x3134de);
return _0xf8f97a;

}return _0x2c7878;

},_0x134bd3['find']['CLASS']=_0x378865['getElementsByClassName']&&function(_0x2290ab,_0x31086f){
if('undefined'!=typeof _0x31086f['getElementsByClassName']&&_0x4c874b)return _0x31086f['getElementsByClassName'](_0x2290ab);

},_0x6a37e5=[],_0x2b441e=[],(_0x378865['qsa']=_0xcdbc01['test'](_0x21019c['querySelectorAll']))&&(_0xf013f1(function(_0x40f6c8){
_0x244eae['appendChild'](_0x40f6c8)['innerHTML']='<a\x20id=\x27'+_0x41cd85+'\x27></a><select\x20id=\x27'+_0x41cd85+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x40f6c8['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x2b441e['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x40f6c8['querySelectorAll']('[selected]')['length']||_0x2b441e['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x40f6c8['querySelectorAll']('[id~='+_0x41cd85+'-]')['length']||_0x2b441e['push']('~='),_0x40f6c8['querySelectorAll'](':checked')['length']||_0x2b441e['push'](':checked'),_0x40f6c8['querySelectorAll']('a#'+_0x41cd85+'+*')['length']||_0x2b441e['push']('.#.+[+~]');

}),_0xf013f1(function(_0x467053){
_0x467053['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x1af665=_0x21019c['createElement']('input');
_0x1af665['setAttribute']('type','hidden'),_0x467053['appendChild'](_0x1af665)['setAttribute']('name','D'),_0x467053['querySelectorAll']('[name=d]')['length']&&_0x2b441e['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x467053['querySelectorAll'](':enabled')['length']&&_0x2b441e['push'](':enabled',':disabled'),_0x244eae['appendChild'](_0x467053)['disabled']=!0x0,0x2!==_0x467053['querySelectorAll'](':disabled')['length']&&_0x2b441e['push'](':enabled',':disabled'),_0x467053['querySelectorAll']('*,:x'),_0x2b441e['push'](',.*:');

})),(_0x378865['matchesSelector']=_0xcdbc01['test'](_0x35798d=_0x244eae['matches']||_0x244eae['webkitMatchesSelector']||_0x244eae['mozMatchesSelector']||_0x244eae['oMatchesSelector']||_0x244eae['msMatchesSelector']))&&_0xf013f1(function(_0x2ddcbd){
_0x378865['disconnectedMatch']=_0x35798d['call'](_0x2ddcbd,'*'),_0x35798d['call'](_0x2ddcbd,'[s!=\x27\x27]:x'),_0x6a37e5['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x2b441e=_0x2b441e['length']&&RegExp(_0x2b441e['join']('|')),_0x6a37e5=_0x6a37e5['length']&&RegExp(_0x6a37e5['join']('|')),_0x5ea834=_0xcdbc01['test'](_0x244eae['compareDocumentPosition']),_0x2a478c=_0x5ea834||_0xcdbc01['test'](_0x244eae['contains'])?function(_0x177fc4,_0x4978c9){
var _0x3de9e8=0x9===_0x177fc4['nodeType']?_0x177fc4['documentElement']:_0x177fc4,_0x45f1dd=_0x4978c9&&_0x4978c9['parentNode'];
return _0x177fc4===_0x45f1dd||!(!_0x45f1dd||0x1!==_0x45f1dd['nodeType']||!(_0x3de9e8['contains']?_0x3de9e8['contains'](_0x45f1dd):_0x177fc4['compareDocumentPosition']&&0x10&_0x177fc4['compareDocumentPosition'](_0x45f1dd)));

}:function(_0x528d11,_0x1d3b64){
if(_0x1d3b64){
for(;
_0x1d3b64=_0x1d3b64['parentNode'];
)if(_0x1d3b64===_0x528d11)return!0x0;

}return!0x1;

},_0x3a04d9=_0x5ea834?function(_0x3f0183,_0x2e85ae){
if(_0x3f0183===_0x2e85ae)return _0x1805e1=!0x0,0x0;
var _0x4e18e5=!_0x3f0183['compareDocumentPosition']-!_0x2e85ae['compareDocumentPosition'];
return _0x4e18e5?_0x4e18e5:(_0x4e18e5=(_0x3f0183['ownerDocument']||_0x3f0183)===(_0x2e85ae['ownerDocument']||_0x2e85ae)?_0x3f0183['compareDocumentPosition'](_0x2e85ae):0x1,0x1&_0x4e18e5||!_0x378865['sortDetached']&&_0x2e85ae['compareDocumentPosition'](_0x3f0183)===_0x4e18e5?_0x3f0183===_0x21019c||_0x3f0183['ownerDocument']===_0x12baab&&_0x2a478c(_0x12baab,_0x3f0183)?-0x1:_0x2e85ae===_0x21019c||_0x2e85ae['ownerDocument']===_0x12baab&&_0x2a478c(_0x12baab,_0x2e85ae)?0x1:_0x33d97f?_0x251cfc(_0x33d97f,_0x3f0183)-_0x251cfc(_0x33d97f,_0x2e85ae):0x0:0x4&_0x4e18e5?-0x1:0x1);

}:function(_0x48053b,_0x3b1245){
if(_0x48053b===_0x3b1245)return _0x1805e1=!0x0,0x0;
var _0x4a6050,_0x2f5953=0x0;
_0x4a6050=_0x48053b['parentNode'];
var _0x26ee01=_0x3b1245['parentNode'],_0x12157e=[_0x48053b],_0x423605=[_0x3b1245];
if(!_0x4a6050||!_0x26ee01)return _0x48053b===_0x21019c?-0x1:_0x3b1245===_0x21019c?0x1:_0x4a6050?-0x1:_0x26ee01?0x1:_0x33d97f?_0x251cfc(_0x33d97f,_0x48053b)-_0x251cfc(_0x33d97f,_0x3b1245):0x0;
if(_0x4a6050===_0x26ee01)return _0x4f9aad(_0x48053b,_0x3b1245);
for(_0x4a6050=_0x48053b;
_0x4a6050=_0x4a6050['parentNode'];
)_0x12157e['unshift'](_0x4a6050);
for(_0x4a6050=_0x3b1245;
_0x4a6050=_0x4a6050['parentNode'];
)_0x423605['unshift'](_0x4a6050);
for(;
_0x12157e[_0x2f5953]===_0x423605[_0x2f5953];
)_0x2f5953++;
return _0x2f5953?_0x4f9aad(_0x12157e[_0x2f5953],_0x423605[_0x2f5953]):_0x12157e[_0x2f5953]===_0x12baab?-0x1:_0x423605[_0x2f5953]===_0x12baab?0x1:0x0;

},_0x21019c):_0x21019c;

},_0x538378['matches']=function(_0x56ca01,_0x44abfa){
return _0x538378(_0x56ca01,null,null,_0x44abfa);

},_0x538378['matchesSelector']=function(_0x17c852,_0x4cbb80){
if((_0x17c852['ownerDocument']||_0x17c852)!==_0x21019c&&_0x50caae(_0x17c852),_0x4cbb80=_0x4cbb80['replace'](_0x8b1e9b,'=\x27$1\x27]'),_0x378865['matchesSelector']&&_0x4c874b&&!_0x15e109[_0x4cbb80+'\x20']&&(!_0x6a37e5||!_0x6a37e5['test'](_0x4cbb80))&&(!_0x2b441e||!_0x2b441e['test'](_0x4cbb80)))try{
var _0x9f6a4=_0x35798d['call'](_0x17c852,_0x4cbb80);
if(_0x9f6a4||_0x378865['disconnectedMatch']||_0x17c852['document']&&0xb!==_0x17c852['document']['nodeType'])return _0x9f6a4;

}catch(_0x5410bc){

}return 0x0<_0x538378(_0x4cbb80,_0x21019c,null,[_0x17c852])['length'];

},_0x538378['contains']=function(_0x17e374,_0x534a99){
return(_0x17e374['ownerDocument']||_0x17e374)!==_0x21019c&&_0x50caae(_0x17e374),_0x2a478c(_0x17e374,_0x534a99);

},_0x538378['attr']=function(_0x4d22f8,_0x9dc847){
(_0x4d22f8['ownerDocument']||_0x4d22f8)!==_0x21019c&&_0x50caae(_0x4d22f8);
var _0x438ecb=_0x134bd3['attrHandle'][_0x9dc847['toLowerCase']()],_0x438ecb=_0x438ecb&&_0x4c95f2['call'](_0x134bd3['attrHandle'],_0x9dc847['toLowerCase']())?_0x438ecb(_0x4d22f8,_0x9dc847,!_0x4c874b):void 0x0;
return void 0x0!==_0x438ecb?_0x438ecb:_0x378865['attributes']||!_0x4c874b?_0x4d22f8['getAttribute'](_0x9dc847):(_0x438ecb=_0x4d22f8['getAttributeNode'](_0x9dc847))&&_0x438ecb['specified']?_0x438ecb['value']:null;

},_0x538378['escape']=function(_0x5d6c05){
return(_0x5d6c05+'')['replace'](_0x41e7aa,_0x4dae87);

},_0x538378['error']=function(_0x5bee19){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x5bee19);

},_0x538378['uniqueSort']=function(_0x4f7f86){
var _0xc7f72e,_0x395bea=[],_0x27aad6=0x0,_0x25f02f=0x0;
if(_0x1805e1=!_0x378865['detectDuplicates'],_0x33d97f=!_0x378865['sortStable']&&_0x4f7f86['slice'](0x0),_0x4f7f86['sort'](_0x3a04d9),_0x1805e1){
for(;
_0xc7f72e=_0x4f7f86[_0x25f02f++];
)_0xc7f72e===_0x4f7f86[_0x25f02f]&&(_0x27aad6=_0x395bea['push'](_0x25f02f));
for(;
_0x27aad6--;
)_0x4f7f86['splice'](_0x395bea[_0x27aad6],0x1);

}return _0x33d97f=null,_0x4f7f86;

},_0x3283b9=_0x538378['getText']=function(_0x3fc963){
var _0x2af1d1,_0x48b1c7='',_0x3026f3=0x0;
if(_0x2af1d1=_0x3fc963['nodeType']){
if(0x1===_0x2af1d1||0x9===_0x2af1d1||0xb===_0x2af1d1){
if('string'==typeof _0x3fc963['textContent'])return _0x3fc963['textContent'];
for(_0x3fc963=_0x3fc963['firstChild'];
_0x3fc963;
_0x3fc963=_0x3fc963['nextSibling'])_0x48b1c7+=_0x3283b9(_0x3fc963);

}else{
if(0x3===_0x2af1d1||0x4===_0x2af1d1)return _0x3fc963['nodeValue'];

}
}else{
for(;
_0x2af1d1=_0x3fc963[_0x3026f3++];
)_0x48b1c7+=_0x3283b9(_0x2af1d1);

}return _0x48b1c7;

},_0x134bd3=_0x538378['selectors']={
'cacheLength':0x32,'createPseudo':_0x3f1aec,'match':_0x38e99b,'attrHandle':{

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
'ATTR':function(_0x5ec9de){
return _0x5ec9de[0x1]=_0x5ec9de[0x1]['replace'](_0x2533bc,_0x37bdf4),_0x5ec9de[0x3]=(_0x5ec9de[0x3]||_0x5ec9de[0x4]||_0x5ec9de[0x5]||'')['replace'](_0x2533bc,_0x37bdf4),'~='===_0x5ec9de[0x2]&&(_0x5ec9de[0x3]='\x20'+_0x5ec9de[0x3]+'\x20'),_0x5ec9de['slice'](0x0,0x4);

},'CHILD':function(_0x3cce75){
return _0x3cce75[0x1]=_0x3cce75[0x1]['toLowerCase'](),'nth'===_0x3cce75[0x1]['slice'](0x0,0x3)?(_0x3cce75[0x3]||_0x538378['error'](_0x3cce75[0x0]),_0x3cce75[0x4]=+(_0x3cce75[0x4]?_0x3cce75[0x5]+(_0x3cce75[0x6]||0x1):0x2*('even'===_0x3cce75[0x3]||'odd'===_0x3cce75[0x3])),_0x3cce75[0x5]=+(_0x3cce75[0x7]+_0x3cce75[0x8]||'odd'===_0x3cce75[0x3])):_0x3cce75[0x3]&&_0x538378['error'](_0x3cce75[0x0]),_0x3cce75;

},'PSEUDO':function(_0x311071){
var _0xcfdf7a,_0x4004f0=!_0x311071[0x6]&&_0x311071[0x2];
return _0x38e99b['CHILD']['test'](_0x311071[0x0])?null:(_0x311071[0x3]?_0x311071[0x2]=_0x311071[0x4]||_0x311071[0x5]||'':_0x4004f0&&_0xb90076['test'](_0x4004f0)&&(_0xcfdf7a=_0x4ea7f4(_0x4004f0,!0x0))&&(_0xcfdf7a=_0x4004f0['indexOf'](')',_0x4004f0['length']-_0xcfdf7a)-_0x4004f0['length'])&&(_0x311071[0x0]=_0x311071[0x0]['slice'](0x0,_0xcfdf7a),_0x311071[0x2]=_0x4004f0['slice'](0x0,_0xcfdf7a)),_0x311071['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x19cd98){
var _0x288cb3=_0x19cd98['replace'](_0x2533bc,_0x37bdf4)['toLowerCase']();
return'*'===_0x19cd98?function(){
return!0x0;

}:function(_0x23f051){
return _0x23f051['nodeName']&&_0x23f051['nodeName']['toLowerCase']()===_0x288cb3;

};

},'CLASS':function(_0x57b390){
var _0x15fd05=_0x151068[_0x57b390+'\x20'];
return _0x15fd05||(_0x15fd05=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x57b390+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x151068(_0x57b390,function(_0x1e2f05){
return _0x15fd05['test']('string'==typeof _0x1e2f05['className']&&_0x1e2f05['className']||'undefined'!=typeof _0x1e2f05['getAttribute']&&_0x1e2f05['getAttribute']('class')||'');

});

},'ATTR':function(_0x10cc5a,_0x51f6bc,_0x129242){
return function(_0x34b56d){
return _0x34b56d=_0x538378['attr'](_0x34b56d,_0x10cc5a),null==_0x34b56d?'!='===_0x51f6bc:!_0x51f6bc||(_0x34b56d+='','='===_0x51f6bc?_0x34b56d===_0x129242:'!='===_0x51f6bc?_0x34b56d!==_0x129242:'^='===_0x51f6bc?_0x129242&&0x0===_0x34b56d['indexOf'](_0x129242):'*='===_0x51f6bc?_0x129242&&-0x1<_0x34b56d['indexOf'](_0x129242):'$='===_0x51f6bc?_0x129242&&_0x34b56d['slice'](-_0x129242['length'])===_0x129242:'~='===_0x51f6bc?-0x1<('\x20'+_0x34b56d['replace'](_0x23c51b,'\x20')+'\x20')['indexOf'](_0x129242):'|='===_0x51f6bc&&(_0x34b56d===_0x129242||_0x34b56d['slice'](0x0,_0x129242['length']+0x1)===_0x129242+'-'));

};

},'CHILD':function(_0x153e76,_0x1fe54e,_0x21ff60,_0x4c5280,_0x433225){
var _0x19e67c='nth'!==_0x153e76['slice'](0x0,0x3),_0x4d4286='last'!==_0x153e76['slice'](-0x4),_0x26f95b='of-type'===_0x1fe54e;
return 0x1===_0x4c5280&&0x0===_0x433225?function(_0x51313e){
return!!_0x51313e['parentNode'];

}:function(_0x527d15,_0x5ee7f7,_0x479326){
var _0x49d39c,_0x397082,_0x1e3ef6,_0x373d1d,_0xf26ed7,_0x4f6cf4;
_0x5ee7f7=_0x19e67c!==_0x4d4286?'nextSibling':'previousSibling';
var _0x131a0a=_0x527d15['parentNode'],_0x4b070e=_0x26f95b&&_0x527d15['nodeName']['toLowerCase']();
_0x479326=!_0x479326&&!_0x26f95b;
var _0x397f61=!0x1;
if(_0x131a0a){
if(_0x19e67c){
for(;
_0x5ee7f7;
){
for(_0x373d1d=_0x527d15;
_0x373d1d=_0x373d1d[_0x5ee7f7];
)if(_0x26f95b?_0x373d1d['nodeName']['toLowerCase']()===_0x4b070e:0x1===_0x373d1d['nodeType'])return!0x1;
_0x4f6cf4=_0x5ee7f7='only'===_0x153e76&&!_0x4f6cf4&&'nextSibling';

}return!0x0;

}if(_0x4f6cf4=[_0x4d4286?_0x131a0a['firstChild']:_0x131a0a['lastChild']],_0x4d4286&&_0x479326){
_0x373d1d=_0x131a0a,_0x1e3ef6=_0x373d1d[_0x41cd85]||(_0x373d1d[_0x41cd85]={

}),_0x397082=_0x1e3ef6[_0x373d1d['uniqueID']]||(_0x1e3ef6[_0x373d1d['uniqueID']]={

}),_0x49d39c=_0x397082[_0x153e76]||[],_0x397f61=(_0xf26ed7=_0x49d39c[0x0]===_0x55da1a&&_0x49d39c[0x1])&&_0x49d39c[0x2];
for(_0x373d1d=_0xf26ed7&&_0x131a0a['childNodes'][_0xf26ed7];
_0x373d1d=++_0xf26ed7&&_0x373d1d&&_0x373d1d[_0x5ee7f7]||(_0x397f61=_0xf26ed7=0x0)||_0x4f6cf4['pop']();
)if(0x1===_0x373d1d['nodeType']&&++_0x397f61&&_0x373d1d===_0x527d15){
_0x397082[_0x153e76]=[_0x55da1a,_0xf26ed7,_0x397f61];
break;

}
}else{
if(_0x479326&&(_0x373d1d=_0x527d15,_0x1e3ef6=_0x373d1d[_0x41cd85]||(_0x373d1d[_0x41cd85]={

}),_0x397082=_0x1e3ef6[_0x373d1d['uniqueID']]||(_0x1e3ef6[_0x373d1d['uniqueID']]={

}),_0x49d39c=_0x397082[_0x153e76]||[],_0xf26ed7=_0x49d39c[0x0]===_0x55da1a&&_0x49d39c[0x1],_0x397f61=_0xf26ed7),!0x1===_0x397f61){
for(;
(_0x373d1d=++_0xf26ed7&&_0x373d1d&&_0x373d1d[_0x5ee7f7]||(_0x397f61=_0xf26ed7=0x0)||_0x4f6cf4['pop']())&&(!(_0x26f95b?_0x373d1d['nodeName']['toLowerCase']()===_0x4b070e:0x1===_0x373d1d['nodeType'])||!++_0x397f61||!(_0x479326&&(_0x1e3ef6=_0x373d1d[_0x41cd85]||(_0x373d1d[_0x41cd85]={

}),_0x397082=_0x1e3ef6[_0x373d1d['uniqueID']]||(_0x1e3ef6[_0x373d1d['uniqueID']]={

}),_0x397082[_0x153e76]=[_0x55da1a,_0x397f61]),_0x373d1d===_0x527d15));
);

}
}return _0x397f61-=_0x433225,_0x397f61===_0x4c5280||0x0===_0x397f61%_0x4c5280&&0x0<=_0x397f61/_0x4c5280;

}
};

},'PSEUDO':function(_0x47b596,_0x2d82c4){
var _0x537ed0,_0x538845=_0x134bd3['pseudos'][_0x47b596]||_0x134bd3['setFilters'][_0x47b596['toLowerCase']()]||_0x538378['error']('unsupported\x20pseudo:\x20'+_0x47b596);
return _0x538845[_0x41cd85]?_0x538845(_0x2d82c4):0x1<_0x538845['length']?(_0x537ed0=[_0x47b596,_0x47b596,'',_0x2d82c4],_0x134bd3['setFilters']['hasOwnProperty'](_0x47b596['toLowerCase']())?_0x3f1aec(function(_0x119f0b,_0x17f14b){
for(var _0x5437a9,_0x5ea043=_0x538845(_0x119f0b,_0x2d82c4),_0x5b5782=_0x5ea043['length'];
_0x5b5782--;
)_0x5437a9=_0x251cfc(_0x119f0b,_0x5ea043[_0x5b5782]),_0x119f0b[_0x5437a9]=!(_0x17f14b[_0x5437a9]=_0x5ea043[_0x5b5782]);

}):function(_0x277065){
return _0x538845(_0x277065,0x0,_0x537ed0);

}):_0x538845;

}
},'pseudos':{
'not':_0x3f1aec(function(_0x2fab6a){
var _0x5e01c9=[],_0x3aba12=[],_0x2d22d9=_0x2606cb(_0x2fab6a['replace'](_0x5a2148,'$1'));
return _0x2d22d9[_0x41cd85]?_0x3f1aec(function(_0x21262c,_0x5f0790,_0x33172b,_0x623a4f){
var _0x5667a4;
_0x33172b=_0x2d22d9(_0x21262c,null,_0x623a4f,[]);
for(_0x623a4f=_0x21262c['length'];
_0x623a4f--;
)(_0x5667a4=_0x33172b[_0x623a4f])&&(_0x21262c[_0x623a4f]=!(_0x5f0790[_0x623a4f]=_0x5667a4));

}):function(_0x2d7f0b,_0xb4ef46,_0x13b162){
return _0x5e01c9[0x0]=_0x2d7f0b,_0x2d22d9(_0x5e01c9,null,_0x13b162,_0x3aba12),_0x5e01c9[0x0]=null,!_0x3aba12['pop']();

};

}),'has':_0x3f1aec(function(_0x229ccb){
return function(_0x4d59cd){
return 0x0<_0x538378(_0x229ccb,_0x4d59cd)['length'];

};

}),'contains':_0x3f1aec(function(_0x5ad0f5){
return _0x5ad0f5=_0x5ad0f5['replace'](_0x2533bc,_0x37bdf4),function(_0x460f1e){
return-0x1<(_0x460f1e['textContent']||_0x460f1e['innerText']||_0x3283b9(_0x460f1e))['indexOf'](_0x5ad0f5);

};

}),'lang':_0x3f1aec(function(_0x25d5ac){
return _0x412d8d['test'](_0x25d5ac||'')||_0x538378['error']('unsupported\x20lang:\x20'+_0x25d5ac),_0x25d5ac=_0x25d5ac['replace'](_0x2533bc,_0x37bdf4)['toLowerCase'](),function(_0x104cd5){
var _0x348c0a;
do if(_0x348c0a=_0x4c874b?_0x104cd5['lang']:_0x104cd5['getAttribute']('xml:lang')||_0x104cd5['getAttribute']('lang'))return _0x348c0a=_0x348c0a['toLowerCase'](),_0x348c0a===_0x25d5ac||0x0===_0x348c0a['indexOf'](_0x25d5ac+'-');
while((_0x104cd5=_0x104cd5['parentNode'])&&0x1===_0x104cd5['nodeType']);
return!0x1;

};

}),'target':function(_0x4cb5dc){
var _0xe64c73=_0x3412df['location']&&_0x3412df['location']['hash'];
return _0xe64c73&&_0xe64c73['slice'](0x1)===_0x4cb5dc['id'];

},'root':function(_0x24de8e){
return _0x24de8e===_0x244eae;

},'focus':function(_0x43b52e){
return _0x43b52e===_0x21019c['activeElement']&&(!_0x21019c['hasFocus']||_0x21019c['hasFocus']())&&!(!_0x43b52e['type']&&!_0x43b52e['href']&&!~_0x43b52e['tabIndex']);

},'enabled':_0x378835(!0x1),'disabled':_0x378835(!0x0),'checked':function(_0x4082f9){
var _0xadd914=_0x4082f9['nodeName']['toLowerCase']();
return'input'===_0xadd914&&!!_0x4082f9['checked']||'option'===_0xadd914&&!!_0x4082f9['selected'];

},'selected':function(_0xecec5e){
return _0xecec5e['parentNode']&&_0xecec5e['parentNode']['selectedIndex'],!0x0===_0xecec5e['selected'];

},'empty':function(_0x22650d){
for(_0x22650d=_0x22650d['firstChild'];
_0x22650d;
_0x22650d=_0x22650d['nextSibling'])if(0x6>_0x22650d['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x551a48){
return!_0x134bd3['pseudos']['empty'](_0x551a48);

},'header':function(_0x1411a1){
return _0x504f2e['test'](_0x1411a1['nodeName']);

},'input':function(_0x5e9a38){
return _0xb24dd2['test'](_0x5e9a38['nodeName']);

},'button':function(_0x53a9d9){
var _0x16c81e=_0x53a9d9['nodeName']['toLowerCase']();
return'input'===_0x16c81e&&'button'===_0x53a9d9['type']||'button'===_0x16c81e;

},'text':function(_0x99088c){
var _0x12537a;
return'input'===_0x99088c['nodeName']['toLowerCase']()&&'text'===_0x99088c['type']&&(null==(_0x12537a=_0x99088c['getAttribute']('type'))||'text'===_0x12537a['toLowerCase']());

},'first':_0x3ae8b2(function(){
return[0x0];

}),'last':_0x3ae8b2(function(_0x1e2ed5,_0x121a93){
return[_0x121a93-0x1];

}),'eq':_0x3ae8b2(function(_0x2a70c8,_0x3bca32,_0x48d00e){
return[0x0>_0x48d00e?_0x48d00e+_0x3bca32:_0x48d00e];

}),'even':_0x3ae8b2(function(_0x489c0,_0xbd3c2d){
for(var _0x60c31c=0x0;
_0x60c31c<_0xbd3c2d;
_0x60c31c+=0x2)_0x489c0['push'](_0x60c31c);
return _0x489c0;

}),'odd':_0x3ae8b2(function(_0x558fff,_0x271fa3){
for(var _0x1ad470=0x1;
_0x1ad470<_0x271fa3;
_0x1ad470+=0x2)_0x558fff['push'](_0x1ad470);
return _0x558fff;

}),'lt':_0x3ae8b2(function(_0x2b25d8,_0x186a1b,_0x1bb10a){
for(_0x186a1b=0x0>_0x1bb10a?_0x1bb10a+_0x186a1b:_0x1bb10a;
0x0<=--_0x186a1b;
)_0x2b25d8['push'](_0x186a1b);
return _0x2b25d8;

}),'gt':_0x3ae8b2(function(_0x5c8093,_0x20eb60,_0xc13de0){
for(_0xc13de0=0x0>_0xc13de0?_0xc13de0+_0x20eb60:_0xc13de0;
++_0xc13de0<_0x20eb60;
)_0x5c8093['push'](_0xc13de0);
return _0x5c8093;

})
}
},_0x134bd3['pseudos']['nth']=_0x134bd3['pseudos']['eq'];
for(_0xd72052 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x134bd3['pseudos'][_0xd72052]=_0x1c2df6(_0xd72052);
for(_0xd72052 in{
'submit':!0x0,'reset':!0x0
})_0x134bd3['pseudos'][_0xd72052]=_0x2817a9(_0xd72052);
_0x50ac0e['prototype']=_0x134bd3['filters']=_0x134bd3['pseudos'],_0x134bd3['setFilters']=new _0x50ac0e(),_0x4ea7f4=_0x538378['tokenize']=function(_0x376be8,_0x16b5c5){
var _0x4fc215,_0x31bd7f,_0x1a3eda,_0x2ffb06,_0x457a1d,_0x10966c,_0x3ec537;
if(_0x457a1d=_0x467c99[_0x376be8+'\x20'])return _0x16b5c5?0x0:_0x457a1d['slice'](0x0);
_0x457a1d=_0x376be8,_0x10966c=[];
for(_0x3ec537=_0x134bd3['preFilter'];
_0x457a1d;
){
_0x4fc215&&!(_0x31bd7f=_0x427bdf['exec'](_0x457a1d))||(_0x31bd7f&&(_0x457a1d=_0x457a1d['slice'](_0x31bd7f[0x0]['length'])||_0x457a1d),_0x10966c['push'](_0x1a3eda=[])),_0x4fc215=!0x1,(_0x31bd7f=_0x4a8373['exec'](_0x457a1d))&&(_0x4fc215=_0x31bd7f['shift'](),_0x1a3eda['push']({
'value':_0x4fc215,'type':_0x31bd7f[0x0]['replace'](_0x5a2148,'\x20')
}),_0x457a1d=_0x457a1d['slice'](_0x4fc215['length']));
for(_0x2ffb06 in _0x134bd3['filter'])!(_0x31bd7f=_0x38e99b[_0x2ffb06]['exec'](_0x457a1d))||_0x3ec537[_0x2ffb06]&&!(_0x31bd7f=_0x3ec537[_0x2ffb06](_0x31bd7f))||(_0x4fc215=_0x31bd7f['shift'](),_0x1a3eda['push']({
'value':_0x4fc215,'type':_0x2ffb06,'matches':_0x31bd7f
}),_0x457a1d=_0x457a1d['slice'](_0x4fc215['length']));
if(!_0x4fc215)break;

}return _0x16b5c5?_0x457a1d['length']:_0x457a1d?_0x538378['error'](_0x376be8):_0x467c99(_0x376be8,_0x10966c)['slice'](0x0);

},_0x480a39=(_0x2606cb=_0x538378['compile']=function(_0x39ba03,_0x2e92b9){
var _0x21034a,_0x247531=[],_0x10357d=[],_0x306a56=_0x15e109[_0x39ba03+'\x20'];
if(!_0x306a56){
_0x2e92b9||(_0x2e92b9=_0x4ea7f4(_0x39ba03));
for(_0x21034a=_0x2e92b9['length'];
_0x21034a--;
)_0x306a56=_0x595bad(_0x2e92b9[_0x21034a]),_0x306a56[_0x41cd85]?_0x247531['push'](_0x306a56):_0x10357d['push'](_0x306a56);
_0x21034a=_0x15e109;
var _0x447119=0x0<_0x247531['length'],_0x57f2a7=0x0<_0x10357d['length'],_0x306a56=function(_0x1e5f0b,_0x4d5d96,_0x27bf1d,_0x3cf16b,_0x24a82b){
var _0x21d398,_0x5a451c,_0x5f3038,_0x3db97e=0x0,_0x46df5a='0',_0x94acbb=_0x1e5f0b&&[],_0x15b462=[],_0x3147e0=_0xa50dd2,_0xdacd94=_0x1e5f0b||_0x57f2a7&&_0x134bd3['find']['TAG']('*',_0x24a82b),_0xe878c3=_0x55da1a+=null==_0x3147e0?0x1:Math['random']()||0.1,_0x1fb93b=_0xdacd94['length'];
for(_0x24a82b&&(_0xa50dd2=_0x4d5d96===_0x21019c||_0x4d5d96||_0x24a82b);
_0x46df5a!==_0x1fb93b&&null!=(_0x21d398=_0xdacd94[_0x46df5a]);
_0x46df5a++){
if(_0x57f2a7&&_0x21d398){
_0x5a451c=0x0;
for(_0x4d5d96||_0x21d398['ownerDocument']===_0x21019c||(_0x50caae(_0x21d398),_0x27bf1d=!_0x4c874b);
_0x5f3038=_0x10357d[_0x5a451c++];
)if(_0x5f3038(_0x21d398,_0x4d5d96||_0x21019c,_0x27bf1d)){
_0x3cf16b['push'](_0x21d398);
break;

}_0x24a82b&&(_0x55da1a=_0xe878c3);

}_0x447119&&((_0x21d398=!_0x5f3038&&_0x21d398)&&_0x3db97e--,_0x1e5f0b&&_0x94acbb['push'](_0x21d398));

}if(_0x3db97e+=_0x46df5a,_0x447119&&_0x46df5a!==_0x3db97e){
for(_0x5a451c=0x0;
_0x5f3038=_0x247531[_0x5a451c++];
)_0x5f3038(_0x94acbb,_0x15b462,_0x4d5d96,_0x27bf1d);
if(_0x1e5f0b){
if(0x0<_0x3db97e){
for(;
_0x46df5a--;
)_0x94acbb[_0x46df5a]||_0x15b462[_0x46df5a]||(_0x15b462[_0x46df5a]=_0x452e7f['call'](_0x3cf16b));

}_0x15b462=_0x3e974e(_0x15b462);

}_0x813d46['apply'](_0x3cf16b,_0x15b462),_0x24a82b&&!_0x1e5f0b&&0x0<_0x15b462['length']&&0x1<_0x3db97e+_0x247531['length']&&_0x538378['uniqueSort'](_0x3cf16b);

}return _0x24a82b&&(_0x55da1a=_0xe878c3,_0xa50dd2=_0x3147e0),_0x94acbb;

},_0x306a56=_0x447119?_0x3f1aec(_0x306a56):_0x306a56,_0x306a56=_0x21034a(_0x39ba03,_0x306a56);
_0x306a56['selector']=_0x39ba03;

}return _0x306a56;

},_0x48a6f7=_0x538378['select']=function(_0x46826f,_0x3ed9eb,_0x55156a,_0x460325){
var _0x207e29,_0x18da3e,_0x15ca29,_0x4419a1,_0x2b19b6,_0x4b83c1='function'==typeof _0x46826f&&_0x46826f,_0x2091ed=!_0x460325&&_0x4ea7f4(_0x46826f=_0x4b83c1['selector']||_0x46826f);
if(_0x55156a=_0x55156a||[],0x1===_0x2091ed['length']){
if(_0x18da3e=_0x2091ed[0x0]=_0x2091ed[0x0]['slice'](0x0),0x2<_0x18da3e['length']&&'ID'===(_0x15ca29=_0x18da3e[0x0])['type']&&0x9===_0x3ed9eb['nodeType']&&_0x4c874b&&_0x134bd3['relative'][_0x18da3e[0x1]['type']]){
if(_0x3ed9eb=(_0x134bd3['find']['ID'](_0x15ca29['matches'][0x0]['replace'](_0x2533bc,_0x37bdf4),_0x3ed9eb)||[])[0x0],!_0x3ed9eb)return _0x55156a;
_0x4b83c1&&(_0x3ed9eb=_0x3ed9eb['parentNode']),_0x46826f=_0x46826f['slice'](_0x18da3e['shift']()['value']['length']);

}for(_0x207e29=_0x38e99b['needsContext']['test'](_0x46826f)?0x0:_0x18da3e['length'];
_0x207e29--&&!(_0x15ca29=_0x18da3e[_0x207e29],_0x134bd3['relative'][_0x4419a1=_0x15ca29['type']]);
)if((_0x2b19b6=_0x134bd3['find'][_0x4419a1])&&(_0x460325=_0x2b19b6(_0x15ca29['matches'][0x0]['replace'](_0x2533bc,_0x37bdf4),_0x2cf501['test'](_0x18da3e[0x0]['type'])&&_0x3db4e3(_0x3ed9eb['parentNode'])||_0x3ed9eb))){
if(_0x18da3e['splice'](_0x207e29,0x1),_0x46826f=_0x460325['length']&&_0x1e82ff(_0x18da3e),!_0x46826f)return _0x813d46['apply'](_0x55156a,_0x460325),_0x55156a;
break;

}
}return(_0x4b83c1||_0x2606cb(_0x46826f,_0x2091ed))(_0x460325,_0x3ed9eb,!_0x4c874b,_0x55156a,!_0x3ed9eb||_0x2cf501['test'](_0x46826f)&&_0x3db4e3(_0x3ed9eb['parentNode'])||_0x3ed9eb),_0x55156a;

},_0x378865['sortStable']=_0x41cd85['split']('')['sort'](_0x3a04d9)['join']('')===_0x41cd85,_0x378865['detectDuplicates']=!!_0x1805e1,_0x50caae(),_0x378865['sortDetached']=_0xf013f1(function(_0x33e58b){
return 0x1&_0x33e58b['compareDocumentPosition'](_0x21019c['createElement']('fieldset'));

}),_0xf013f1(function(_0x154a7d){
return _0x154a7d['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x154a7d['firstChild']['getAttribute']('href');

})||_0x1c1cfb('type|href|height|width',function(_0x1f4b9b,_0x54a16c,_0x25d6cf){
if(!_0x25d6cf)return _0x1f4b9b['getAttribute'](_0x54a16c,'type'===_0x54a16c['toLowerCase']()?0x1:0x2);

}),_0x378865['attributes']&&_0xf013f1(function(_0x139f58){
return _0x139f58['innerHTML']='<input/>',_0x139f58['firstChild']['setAttribute']('value',''),''===_0x139f58['firstChild']['getAttribute']('value');

})||_0x1c1cfb('value',function(_0x5994ae,_0x590c55,_0x267277){
if(!_0x267277&&'input'===_0x5994ae['nodeName']['toLowerCase']())return _0x5994ae['defaultValue'];

}),_0xf013f1(function(_0x2b1c78){
return null==_0x2b1c78['getAttribute']('disabled');

})||_0x1c1cfb('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x57c739,_0x46ba61,_0x1a0f4f){
var _0xb825d2;
if(!_0x1a0f4f)return!0x0===_0x57c739[_0x46ba61]?_0x46ba61['toLowerCase']():(_0xb825d2=_0x57c739['getAttributeNode'](_0x46ba61))&&_0xb825d2['specified']?_0xb825d2['value']:null;

}),_0x538378),_0x23b4f2['find']=_0x480a39,_0x23b4f2['expr']=_0x480a39['selectors'],_0x23b4f2['expr'][':']=_0x23b4f2['expr']['pseudos'],_0x23b4f2['uniqueSort']=_0x23b4f2['unique']=_0x480a39['uniqueSort'],_0x23b4f2['text']=_0x480a39['getText'],_0x23b4f2['isXMLDoc']=_0x480a39['isXML'],_0x23b4f2['contains']=_0x480a39['contains'],_0x23b4f2['escapeSelector']=_0x480a39['escape'];
var _0x1f2e54=function(_0x4c00cf,_0x32c551,_0x4b9772){
for(var _0x5e8362=[],_0x34e9f1=void 0x0!==_0x4b9772;
(_0x4c00cf=_0x4c00cf[_0x32c551])&&0x9!==_0x4c00cf['nodeType'];
)if(0x1===_0x4c00cf['nodeType']){
if(_0x34e9f1&&_0x23b4f2(_0x4c00cf)['is'](_0x4b9772))break;
_0x5e8362['push'](_0x4c00cf);

}return _0x5e8362;

},_0x2ed37c=function(_0x238114,_0x11bdf0){
for(var _0x1b5860=[];
_0x238114;
_0x238114=_0x238114['nextSibling'])0x1===_0x238114['nodeType']&&_0x238114!==_0x11bdf0&&_0x1b5860['push'](_0x238114);
return _0x1b5860;

},_0x3e8ca7=_0x23b4f2['expr']['match']['needsContext'],_0x2ffda4=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0xeac786=/^.[^:#\[\.,]*$/;
_0x23b4f2['filter']=function(_0x364a6d,_0xd72d5c,_0x54f83c){
var _0x2a2d4f=_0xd72d5c[0x0];
return _0x54f83c&&(_0x364a6d=':not('+_0x364a6d+')'),0x1===_0xd72d5c['length']&&0x1===_0x2a2d4f['nodeType']?_0x23b4f2['find']['matchesSelector'](_0x2a2d4f,_0x364a6d)?[_0x2a2d4f]:[]:_0x23b4f2['find']['matches'](_0x364a6d,_0x23b4f2['grep'](_0xd72d5c,function(_0x276d48){
return 0x1===_0x276d48['nodeType'];

}));

},_0x23b4f2['fn']['extend']({
'find':function(_0x3ff50e){
var _0x6a9b72,_0x549009,_0xbabcca=this['length'],_0x3e08c7=this;
if('string'!=typeof _0x3ff50e)return this['pushStack'](_0x23b4f2(_0x3ff50e)['filter'](function(){
for(_0x6a9b72=0x0;
_0x6a9b72<_0xbabcca;
_0x6a9b72++)if(_0x23b4f2['contains'](_0x3e08c7[_0x6a9b72],this))return!0x0;

}));
_0x549009=this['pushStack']([]);
for(_0x6a9b72=0x0;
_0x6a9b72<_0xbabcca;
_0x6a9b72++)_0x23b4f2['find'](_0x3ff50e,_0x3e08c7[_0x6a9b72],_0x549009);
return 0x1<_0xbabcca?_0x23b4f2['uniqueSort'](_0x549009):_0x549009;

},'filter':function(_0x3f0419){
return this['pushStack'](_0x1e1fd1(this,_0x3f0419||[],!0x1));

},'not':function(_0x4b5b3b){
return this['pushStack'](_0x1e1fd1(this,_0x4b5b3b||[],!0x0));

},'is':function(_0x478085){
return!!_0x1e1fd1(this,'string'==typeof _0x478085&&_0x3e8ca7['test'](_0x478085)?_0x23b4f2(_0x478085):_0x478085||[],!0x1)['length'];

}
});
var _0x40d7ab,_0x5e5f63=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x23b4f2['fn']['init']=function(_0x41f58a,_0x38948f,_0x427634){
var _0x5da20e,_0x38f988;
if(!_0x41f58a)return this;
if(_0x427634=_0x427634||_0x40d7ab,'string'==typeof _0x41f58a){
if(_0x5da20e='<'===_0x41f58a[0x0]&&'>'===_0x41f58a[_0x41f58a['length']-0x1]&&0x3<=_0x41f58a['length']?[null,_0x41f58a,null]:_0x5e5f63['exec'](_0x41f58a),!_0x5da20e||!_0x5da20e[0x1]&&_0x38948f)return!_0x38948f||_0x38948f['jquery']?(_0x38948f||_0x427634)['find'](_0x41f58a):this['constructor'](_0x38948f)['find'](_0x41f58a);
if(_0x5da20e[0x1]){
if(_0x38948f=_0x38948f instanceof _0x23b4f2?_0x38948f[0x0]:_0x38948f,_0x23b4f2['merge'](this,_0x23b4f2['parseHTML'](_0x5da20e[0x1],_0x38948f&&_0x38948f['nodeType']?_0x38948f['ownerDocument']||_0x38948f:_0x56b290,!0x0)),_0x2ffda4['test'](_0x5da20e[0x1])&&_0x23b4f2['isPlainObject'](_0x38948f)){
for(_0x5da20e in _0x38948f)_0x23b4f2['isFunction'](this[_0x5da20e])?this[_0x5da20e](_0x38948f[_0x5da20e]):this['attr'](_0x5da20e,_0x38948f[_0x5da20e]);

}return this;

}return _0x38f988=_0x56b290['getElementById'](_0x5da20e[0x2]),_0x38f988&&(this[0x0]=_0x38f988,this['length']=0x1),this;

}return _0x41f58a['nodeType']?(this[0x0]=_0x41f58a,this['length']=0x1,this):_0x23b4f2['isFunction'](_0x41f58a)?void 0x0!==_0x427634['ready']?_0x427634['ready'](_0x41f58a):_0x41f58a(_0x23b4f2):_0x23b4f2['makeArray'](_0x41f58a,this);

})['prototype']=_0x23b4f2['fn'],_0x40d7ab=_0x23b4f2(_0x56b290);
var _0xdaae8f=/^(?:parents|prev(?:Until|All))/,_0x5df718={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x23b4f2['fn']['extend']({
'has':function(_0x188894){
var _0x10400f=_0x23b4f2(_0x188894,this),_0x214c25=_0x10400f['length'];
return this['filter'](function(){
for(var _0x271d18=0x0;
_0x271d18<_0x214c25;
_0x271d18++)if(_0x23b4f2['contains'](this,_0x10400f[_0x271d18]))return!0x0;

});

},'closest':function(_0xf3eb8,_0x4fc396){
var _0x33ea03,_0x44f0ff=0x0,_0x534c06=this['length'],_0x14edf4=[],_0x2ea168='string'!=typeof _0xf3eb8&&_0x23b4f2(_0xf3eb8);
if(!_0x3e8ca7['test'](_0xf3eb8)){
for(;
_0x44f0ff<_0x534c06;
_0x44f0ff++)for(_0x33ea03=this[_0x44f0ff];
_0x33ea03&&_0x33ea03!==_0x4fc396;
_0x33ea03=_0x33ea03['parentNode'])if(0xb>_0x33ea03['nodeType']&&(_0x2ea168?-0x1<_0x2ea168['index'](_0x33ea03):0x1===_0x33ea03['nodeType']&&_0x23b4f2['find']['matchesSelector'](_0x33ea03,_0xf3eb8))){
_0x14edf4['push'](_0x33ea03);
break;

}
}return this['pushStack'](0x1<_0x14edf4['length']?_0x23b4f2['uniqueSort'](_0x14edf4):_0x14edf4);

},'index':function(_0x440c80){
return _0x440c80?'string'==typeof _0x440c80?_0x295449['call'](_0x23b4f2(_0x440c80),this[0x0]):_0x295449['call'](this,_0x440c80['jquery']?_0x440c80[0x0]:_0x440c80):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x142faa,_0x1f51a2){
return this['pushStack'](_0x23b4f2['uniqueSort'](_0x23b4f2['merge'](this['get'](),_0x23b4f2(_0x142faa,_0x1f51a2))));

},'addBack':function(_0x3ed9c2){
return this['add'](null==_0x3ed9c2?this['prevObject']:this['prevObject']['filter'](_0x3ed9c2));

}
}),_0x23b4f2['each']({
'parent':function(_0x43aa5a){
return(_0x43aa5a=_0x43aa5a['parentNode'])&&0xb!==_0x43aa5a['nodeType']?_0x43aa5a:null;

},'parents':function(_0x2ab647){
return _0x1f2e54(_0x2ab647,'parentNode');

},'parentsUntil':function(_0x3e0cd5,_0x14bd60,_0x187fe3){
return _0x1f2e54(_0x3e0cd5,'parentNode',_0x187fe3);

},'next':function(_0x3266a4){
return _0x5e4b10(_0x3266a4,'nextSibling');

},'prev':function(_0x3f16b5){
return _0x5e4b10(_0x3f16b5,'previousSibling');

},'nextAll':function(_0x389db8){
return _0x1f2e54(_0x389db8,'nextSibling');

},'prevAll':function(_0x4ee787){
return _0x1f2e54(_0x4ee787,'previousSibling');

},'nextUntil':function(_0x5f462d,_0x472479,_0x475e53){
return _0x1f2e54(_0x5f462d,'nextSibling',_0x475e53);

},'prevUntil':function(_0x3d0d87,_0x5e5b4c,_0x44dfb9){
return _0x1f2e54(_0x3d0d87,'previousSibling',_0x44dfb9);

},'siblings':function(_0x4cb1d7){
return _0x2ed37c((_0x4cb1d7['parentNode']||{

})['firstChild'],_0x4cb1d7);

},'children':function(_0x4b1ffb){
return _0x2ed37c(_0x4b1ffb['firstChild']);

},'contents':function(_0x51b11b){
return _0x1ee65b(_0x51b11b,'iframe')?_0x51b11b['contentDocument']:(_0x1ee65b(_0x51b11b,'template')&&(_0x51b11b=_0x51b11b['content']||_0x51b11b),_0x23b4f2['merge']([],_0x51b11b['childNodes']));

}
},function(_0x59f80a,_0x167c38){
_0x23b4f2['fn'][_0x59f80a]=function(_0x39c20b,_0x5d1080){
var _0x5202f2=_0x23b4f2['map'](this,_0x167c38,_0x39c20b);
return'Until'!==_0x59f80a['slice'](-0x5)&&(_0x5d1080=_0x39c20b),_0x5d1080&&'string'==typeof _0x5d1080&&(_0x5202f2=_0x23b4f2['filter'](_0x5d1080,_0x5202f2)),0x1<this['length']&&(_0x5df718[_0x59f80a]||_0x23b4f2['uniqueSort'](_0x5202f2),_0xdaae8f['test'](_0x59f80a)&&_0x5202f2['reverse']()),this['pushStack'](_0x5202f2);

};

});
var _0x5597dd=/[^\x20\t\r\n\f]+/g;
_0x23b4f2['Callbacks']=function(_0x274190){
var _0x3e6ff4;
if('string'==typeof _0x274190){
var _0x96e4e4={

};
_0x3e6ff4=(_0x23b4f2['each'](_0x274190['match'](_0x5597dd)||[],function(_0x4162ff,_0x1453a3){
_0x96e4e4[_0x1453a3]=!0x0;

}),_0x96e4e4);

}else _0x3e6ff4=_0x23b4f2['extend']({

},_0x274190);
_0x274190=_0x3e6ff4;
var _0x37ce8d,_0x5820ad,_0x2af295,_0x58364a,_0x531e1d=[],_0x514522=[],_0x30d26f=-0x1,_0x2eed77=function(){
_0x58364a=_0x58364a||_0x274190['once'];
for(_0x2af295=_0x37ce8d=!0x0;
_0x514522['length'];
_0x30d26f=-0x1)for(_0x5820ad=_0x514522['shift']();
++_0x30d26f<_0x531e1d['length'];
)!0x1===_0x531e1d[_0x30d26f]['apply'](_0x5820ad[0x0],_0x5820ad[0x1])&&_0x274190['stopOnFalse']&&(_0x30d26f=_0x531e1d['length'],_0x5820ad=!0x1);
_0x274190['memory']||(_0x5820ad=!0x1),_0x37ce8d=!0x1,_0x58364a&&(_0x531e1d=_0x5820ad?[]:'');

},_0x5a4573={
'add':function(){
return _0x531e1d&&(_0x5820ad&&!_0x37ce8d&&(_0x30d26f=_0x531e1d['length']-0x1,_0x514522['push'](_0x5820ad)),function _0x200e3d(_0x389e03){
_0x23b4f2['each'](_0x389e03,function(_0x4ca6e8,_0x328057){
_0x23b4f2['isFunction'](_0x328057)?_0x274190['unique']&&_0x5a4573['has'](_0x328057)||_0x531e1d['push'](_0x328057):_0x328057&&_0x328057['length']&&'string'!==_0x23b4f2['type'](_0x328057)&&_0x200e3d(_0x328057);

});

}(arguments),_0x5820ad&&!_0x37ce8d&&_0x2eed77()),this;

},'remove':function(){
return _0x23b4f2['each'](arguments,function(_0x31ab19,_0x47dc55){
for(var _0x17188c;
-0x1<(_0x17188c=_0x23b4f2['inArray'](_0x47dc55,_0x531e1d,_0x17188c));
)_0x531e1d['splice'](_0x17188c,0x1),_0x17188c<=_0x30d26f&&_0x30d26f--;

}),this;

},'has':function(_0x2906db){
return _0x2906db?-0x1<_0x23b4f2['inArray'](_0x2906db,_0x531e1d):0x0<_0x531e1d['length'];

},'empty':function(){
return _0x531e1d&&(_0x531e1d=[]),this;

},'disable':function(){
return _0x58364a=_0x514522=[],_0x531e1d=_0x5820ad='',this;

},'disabled':function(){
return!_0x531e1d;

},'lock':function(){
return _0x58364a=_0x514522=[],_0x5820ad||_0x37ce8d||(_0x531e1d=_0x5820ad=''),this;

},'locked':function(){
return!!_0x58364a;

},'fireWith':function(_0x100159,_0x2e87cf){
return _0x58364a||(_0x2e87cf=_0x2e87cf||[],_0x2e87cf=[_0x100159,_0x2e87cf['slice']?_0x2e87cf['slice']():_0x2e87cf],_0x514522['push'](_0x2e87cf),_0x37ce8d||_0x2eed77()),this;

},'fire':function(){
return _0x5a4573['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x2af295;

}
};
return _0x5a4573;

},_0x23b4f2['extend']({
'Deferred':function(_0x136d1b){
var _0x4497a2=[['notify','progress',_0x23b4f2['Callbacks']('memory'),_0x23b4f2['Callbacks']('memory'),0x2],['resolve','done',_0x23b4f2['Callbacks']('once\x20memory'),_0x23b4f2['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x23b4f2['Callbacks']('once\x20memory'),_0x23b4f2['Callbacks']('once\x20memory'),0x1,'rejected']],_0x8cffe='pending',_0x1bd6d1={
'state':function(){
return _0x8cffe;

},'always':function(){
return _0x43d369['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x2ae898){
return _0x1bd6d1['then'](null,_0x2ae898);

},'pipe':function(){
var _0x59afa5=arguments;
return _0x23b4f2['Deferred'](function(_0x5431e4){
_0x23b4f2['each'](_0x4497a2,function(_0x2c8b1a,_0x407d31){
var _0x5045be=_0x23b4f2['isFunction'](_0x59afa5[_0x407d31[0x4]])&&_0x59afa5[_0x407d31[0x4]];
_0x43d369[_0x407d31[0x1]](function(){
var _0x12a9b8=_0x5045be&&_0x5045be['apply'](this,arguments);
_0x12a9b8&&_0x23b4f2['isFunction'](_0x12a9b8['promise'])?_0x12a9b8['promise']()['progress'](_0x5431e4['notify'])['done'](_0x5431e4['resolve'])['fail'](_0x5431e4['reject']):_0x5431e4[_0x407d31[0x0]+'With'](this,_0x5045be?[_0x12a9b8]:arguments);

});

}),_0x59afa5=null;

})['promise']();

},'then':function(_0x700475,_0x59137f,_0x2ea939){
function _0x41d708(_0xe3e95a,_0x2468d3,_0x31c45d,_0x3c9e58){
return function(){
var _0x327b40=this,_0x9c5389=arguments,_0x2bd5b5=function(){
var _0x2d1204,_0x12aa4b;
if(!(_0xe3e95a<_0x25b2dd)){
if(_0x2d1204=_0x31c45d['apply'](_0x327b40,_0x9c5389),_0x2d1204===_0x2468d3['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x12aa4b=_0x2d1204&&('object'==typeof _0x2d1204||'function'==typeof _0x2d1204)&&_0x2d1204['then'],_0x23b4f2['isFunction'](_0x12aa4b)?_0x3c9e58?_0x12aa4b['call'](_0x2d1204,_0x41d708(_0x25b2dd,_0x2468d3,_0x31728b,_0x3c9e58),_0x41d708(_0x25b2dd,_0x2468d3,_0x2b1bc4,_0x3c9e58)):(_0x25b2dd++,_0x12aa4b['call'](_0x2d1204,_0x41d708(_0x25b2dd,_0x2468d3,_0x31728b,_0x3c9e58),_0x41d708(_0x25b2dd,_0x2468d3,_0x2b1bc4,_0x3c9e58),_0x41d708(_0x25b2dd,_0x2468d3,_0x31728b,_0x2468d3['notifyWith']))):(_0x31c45d!==_0x31728b&&(_0x327b40=void 0x0,_0x9c5389=[_0x2d1204]),(_0x3c9e58||_0x2468d3['resolveWith'])(_0x327b40,_0x9c5389));

}
},_0x2d2997=_0x3c9e58?_0x2bd5b5:function(){
try{
_0x2bd5b5();

}catch(_0x5b2d21){
_0x23b4f2['Deferred']['exceptionHook']&&_0x23b4f2['Deferred']['exceptionHook'](_0x5b2d21,_0x2d2997['stackTrace']),_0xe3e95a+0x1>=_0x25b2dd&&(_0x31c45d!==_0x2b1bc4&&(_0x327b40=void 0x0,_0x9c5389=[_0x5b2d21]),_0x2468d3['rejectWith'](_0x327b40,_0x9c5389));

}
};
_0xe3e95a?_0x2d2997():(_0x23b4f2['Deferred']['getStackHook']&&(_0x2d2997['stackTrace']=_0x23b4f2['Deferred']['getStackHook']()),_0x2cddb4['setTimeout'](_0x2d2997));

};

}var _0x25b2dd=0x0;
return _0x23b4f2['Deferred'](function(_0xcf157b){
_0x4497a2[0x0][0x3]['add'](_0x41d708(0x0,_0xcf157b,_0x23b4f2['isFunction'](_0x2ea939)?_0x2ea939:_0x31728b,_0xcf157b['notifyWith'])),_0x4497a2[0x1][0x3]['add'](_0x41d708(0x0,_0xcf157b,_0x23b4f2['isFunction'](_0x700475)?_0x700475:_0x31728b)),_0x4497a2[0x2][0x3]['add'](_0x41d708(0x0,_0xcf157b,_0x23b4f2['isFunction'](_0x59137f)?_0x59137f:_0x2b1bc4));

})['promise']();

},'promise':function(_0x487224){
return null!=_0x487224?_0x23b4f2['extend'](_0x487224,_0x1bd6d1):_0x1bd6d1;

}
},_0x43d369={

};
return _0x23b4f2['each'](_0x4497a2,function(_0x52dbe3,_0x163a2c){
var _0x13c300=_0x163a2c[0x2],_0x161703=_0x163a2c[0x5];
_0x1bd6d1[_0x163a2c[0x1]]=_0x13c300['add'],_0x161703&&_0x13c300['add'](function(){
_0x8cffe=_0x161703;

},_0x4497a2[0x3-_0x52dbe3][0x2]['disable'],_0x4497a2[0x0][0x2]['lock']),_0x13c300['add'](_0x163a2c[0x3]['fire']),_0x43d369[_0x163a2c[0x0]]=function(){
return _0x43d369[_0x163a2c[0x0]+'With'](this===_0x43d369?void 0x0:this,arguments),this;

},_0x43d369[_0x163a2c[0x0]+'With']=_0x13c300['fireWith'];

}),_0x1bd6d1['promise'](_0x43d369),_0x136d1b&&_0x136d1b['call'](_0x43d369,_0x43d369),_0x43d369;

},'when':function(_0x49f97d){
var _0x219491=arguments['length'],_0x119911=_0x219491,_0xbb1aff=Array(_0x119911),_0x300708=_0x1fe36d['call'](arguments),_0x4aac2c=_0x23b4f2['Deferred'](),_0x228d17=function(_0x527137){
return function(_0x28d875){
_0xbb1aff[_0x527137]=this,_0x300708[_0x527137]=0x1<arguments['length']?_0x1fe36d['call'](arguments):_0x28d875,--_0x219491||_0x4aac2c['resolveWith'](_0xbb1aff,_0x300708);

};

};
if(0x1>=_0x219491&&(_0x3d95ca(_0x49f97d,_0x4aac2c['done'](_0x228d17(_0x119911))['resolve'],_0x4aac2c['reject'],!_0x219491),'pending'===_0x4aac2c['state']()||_0x23b4f2['isFunction'](_0x300708[_0x119911]&&_0x300708[_0x119911]['then'])))return _0x4aac2c['then']();
for(;
_0x119911--;
)_0x3d95ca(_0x300708[_0x119911],_0x228d17(_0x119911),_0x4aac2c['reject']);
return _0x4aac2c['promise']();

}
});
var _0x30caa1=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x23b4f2['Deferred']['exceptionHook']=function(_0x5e04ba,_0x5cc0eb){
_0x2cddb4['console']&&_0x2cddb4['console']['warn']&&_0x5e04ba&&_0x30caa1['test'](_0x5e04ba['name'])&&_0x2cddb4['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x5e04ba['message'],_0x5e04ba['stack'],_0x5cc0eb);

},_0x23b4f2['readyException']=function(_0x8a6e3b){
_0x2cddb4['setTimeout'](function(){
throw _0x8a6e3b;

});

};
var _0x5c267e=_0x23b4f2['Deferred']();
_0x23b4f2['fn']['ready']=function(_0x1665f2){
return _0x5c267e['then'](_0x1665f2)['catch'](function(_0x25452e){
_0x23b4f2['readyException'](_0x25452e);

}),this;

},_0x23b4f2['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x4bc445){
(!0x0===_0x4bc445?--_0x23b4f2['readyWait']:_0x23b4f2['isReady'])||(_0x23b4f2['isReady']=!0x0,!0x0!==_0x4bc445&&0x0<--_0x23b4f2['readyWait']||_0x5c267e['resolveWith'](_0x56b290,[_0x23b4f2]));

}
}),_0x23b4f2['ready']['then']=_0x5c267e['then'],'complete'===_0x56b290['readyState']||'loading'!==_0x56b290['readyState']&&!_0x56b290['documentElement']['doScroll']?_0x2cddb4['setTimeout'](_0x23b4f2['ready']):(_0x56b290['addEventListener']('DOMContentLoaded',_0x4905fc),_0x2cddb4['addEventListener']('load',_0x4905fc));
var _0x1a7790=function(_0x3ecfe4,_0x2bc140,_0x1851ef,_0x4aa2bb,_0x31c204,_0x11f41a,_0x2f6d8a){
var _0x2210a5=0x0,_0x1aca6e=_0x3ecfe4['length'],_0x410ffe=null==_0x1851ef;
if('object'===_0x23b4f2['type'](_0x1851ef)){
for(_0x2210a5 in(_0x31c204=!0x0,_0x1851ef))_0x1a7790(_0x3ecfe4,_0x2bc140,_0x2210a5,_0x1851ef[_0x2210a5],!0x0,_0x11f41a,_0x2f6d8a);

}else{
if(void 0x0!==_0x4aa2bb&&(_0x31c204=!0x0,_0x23b4f2['isFunction'](_0x4aa2bb)||(_0x2f6d8a=!0x0),_0x410ffe&&(_0x2f6d8a?(_0x2bc140['call'](_0x3ecfe4,_0x4aa2bb),_0x2bc140=null):(_0x410ffe=_0x2bc140,_0x2bc140=function(_0x32d0dd,_0x1e5f1e,_0x157197){
return _0x410ffe['call'](_0x23b4f2(_0x32d0dd),_0x157197);

})),_0x2bc140)){
for(;
_0x2210a5<_0x1aca6e;
_0x2210a5++)_0x2bc140(_0x3ecfe4[_0x2210a5],_0x1851ef,_0x2f6d8a?_0x4aa2bb:_0x4aa2bb['call'](_0x3ecfe4[_0x2210a5],_0x2210a5,_0x2bc140(_0x3ecfe4[_0x2210a5],_0x1851ef)));

}
}return _0x31c204?_0x3ecfe4:_0x410ffe?_0x2bc140['call'](_0x3ecfe4):_0x1aca6e?_0x2bc140(_0x3ecfe4[0x0],_0x1851ef):_0x11f41a;

},_0x1ccd2b=function(_0x34a26e){
return 0x1===_0x34a26e['nodeType']||0x9===_0x34a26e['nodeType']||!+_0x34a26e['nodeType'];

};
_0x47a6['uid']=0x1,_0x47a6['prototype']={
'cache':function(_0x50841c){
var _0x3fb735=_0x50841c[this['expando']];
return _0x3fb735||(_0x3fb735={

},_0x1ccd2b(_0x50841c)&&(_0x50841c['nodeType']?_0x50841c[this['expando']]=_0x3fb735:Object['defineProperty'](_0x50841c,this['expando'],{
'value':_0x3fb735,'configurable':!0x0
}))),_0x3fb735;

},'set':function(_0x59beaa,_0x1b6506,_0x21a366){
var _0x5512c6;
_0x59beaa=this['cache'](_0x59beaa);
if('string'==typeof _0x1b6506)_0x59beaa[_0x23b4f2['camelCase'](_0x1b6506)]=_0x21a366;
else{
for(_0x5512c6 in _0x1b6506)_0x59beaa[_0x23b4f2['camelCase'](_0x5512c6)]=_0x1b6506[_0x5512c6];

}return _0x59beaa;

},'get':function(_0x2621d2,_0x2eccbe){
return void 0x0===_0x2eccbe?this['cache'](_0x2621d2):_0x2621d2[this['expando']]&&_0x2621d2[this['expando']][_0x23b4f2['camelCase'](_0x2eccbe)];

},'access':function(_0x30ded5,_0x2acd39,_0x3dcd27){
return void 0x0===_0x2acd39||_0x2acd39&&'string'==typeof _0x2acd39&&void 0x0===_0x3dcd27?this['get'](_0x30ded5,_0x2acd39):(this['set'](_0x30ded5,_0x2acd39,_0x3dcd27),void 0x0!==_0x3dcd27?_0x3dcd27:_0x2acd39);

},'remove':function(_0x4836f7,_0x52016b){
var _0x5caa02,_0x18bef4=_0x4836f7[this['expando']];
if(void 0x0!==_0x18bef4){
if(void 0x0!==_0x52016b){
Array['isArray'](_0x52016b)?_0x52016b=_0x52016b['map'](_0x23b4f2['camelCase']):(_0x52016b=_0x23b4f2['camelCase'](_0x52016b),_0x52016b=_0x52016b in _0x18bef4?[_0x52016b]:_0x52016b['match'](_0x5597dd)||[]);
for(_0x5caa02=_0x52016b['length'];
_0x5caa02--;
)delete _0x18bef4[_0x52016b[_0x5caa02]];

}(void 0x0===_0x52016b||_0x23b4f2['isEmptyObject'](_0x18bef4))&&(_0x4836f7['nodeType']?_0x4836f7[this['expando']]=void 0x0:delete _0x4836f7[this['expando']]);

}
},'hasData':function(_0x2f392c){
return _0x2f392c=_0x2f392c[this['expando']],void 0x0!==_0x2f392c&&!_0x23b4f2['isEmptyObject'](_0x2f392c);

}
};
var _0x212534=new _0x47a6(),_0x1e0be2=new _0x47a6(),_0x3e1590=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x3a3ac7=/[A-Z]/g;
_0x23b4f2['extend']({
'hasData':function(_0x484c0f){
return _0x1e0be2['hasData'](_0x484c0f)||_0x212534['hasData'](_0x484c0f);

},'data':function(_0x2c2e24,_0x593d75,_0x15a026){
return _0x1e0be2['access'](_0x2c2e24,_0x593d75,_0x15a026);

},'removeData':function(_0xac1a5a,_0x4de84e){
_0x1e0be2['remove'](_0xac1a5a,_0x4de84e);

},'_data':function(_0x36ae2e,_0x508182,_0x27155a){
return _0x212534['access'](_0x36ae2e,_0x508182,_0x27155a);

},'_removeData':function(_0x3dd8c0,_0x2e69a2){
_0x212534['remove'](_0x3dd8c0,_0x2e69a2);

}
}),_0x23b4f2['fn']['extend']({
'data':function(_0x3944f5,_0x4fade6){
var _0x437e66,_0x5d3c37,_0x2a9f0a,_0x85056f=this[0x0],_0x3f4da2=_0x85056f&&_0x85056f['attributes'];
if(void 0x0===_0x3944f5){
if(this['length']&&(_0x2a9f0a=_0x1e0be2['get'](_0x85056f),0x1===_0x85056f['nodeType']&&!_0x212534['get'](_0x85056f,'hasDataAttrs'))){
for(_0x437e66=_0x3f4da2['length'];
_0x437e66--;
)_0x3f4da2[_0x437e66]&&(_0x5d3c37=_0x3f4da2[_0x437e66]['name'],0x0===_0x5d3c37['indexOf']('data-')&&(_0x5d3c37=_0x23b4f2['camelCase'](_0x5d3c37['slice'](0x5)),_0x39d17d(_0x85056f,_0x5d3c37,_0x2a9f0a[_0x5d3c37])));
_0x212534['set'](_0x85056f,'hasDataAttrs',!0x0);

}return _0x2a9f0a;

}return'object'==typeof _0x3944f5?this['each'](function(){
_0x1e0be2['set'](this,_0x3944f5);

}):_0x1a7790(this,function(_0x2edd79){
var _0x29f237;
if(_0x85056f&&void 0x0===_0x2edd79){
if((_0x29f237=_0x1e0be2['get'](_0x85056f,_0x3944f5),void 0x0!==_0x29f237)||(_0x29f237=_0x39d17d(_0x85056f,_0x3944f5),void 0x0!==_0x29f237))return _0x29f237;

}else this['each'](function(){
_0x1e0be2['set'](this,_0x3944f5,_0x2edd79);

});

},null,_0x4fade6,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x10500c){
return this['each'](function(){
_0x1e0be2['remove'](this,_0x10500c);

});

}
}),_0x23b4f2['extend']({
'queue':function(_0x1f3a6c,_0x2632ad,_0x24f6c0){
var _0x1294a6;
if(_0x1f3a6c)return _0x2632ad=(_0x2632ad||'fx')+'queue',_0x1294a6=_0x212534['get'](_0x1f3a6c,_0x2632ad),_0x24f6c0&&(!_0x1294a6||Array['isArray'](_0x24f6c0)?_0x1294a6=_0x212534['access'](_0x1f3a6c,_0x2632ad,_0x23b4f2['makeArray'](_0x24f6c0)):_0x1294a6['push'](_0x24f6c0)),_0x1294a6||[];

},'dequeue':function(_0xe0ed76,_0x254291){
_0x254291=_0x254291||'fx';
var _0x46d76d=_0x23b4f2['queue'](_0xe0ed76,_0x254291),_0x173092=_0x46d76d['length'],_0xaf429=_0x46d76d['shift'](),_0x1bd0e9=_0x23b4f2['_queueHooks'](_0xe0ed76,_0x254291),_0x5282e7=function(){
_0x23b4f2['dequeue'](_0xe0ed76,_0x254291);

};
'inprogress'===_0xaf429&&(_0xaf429=_0x46d76d['shift'](),_0x173092--),_0xaf429&&('fx'===_0x254291&&_0x46d76d['unshift']('inprogress'),delete _0x1bd0e9['stop'],_0xaf429['call'](_0xe0ed76,_0x5282e7,_0x1bd0e9)),!_0x173092&&_0x1bd0e9&&_0x1bd0e9['empty']['fire']();

},'_queueHooks':function(_0x25830a,_0x5a6ec7){
var _0x4c9192=_0x5a6ec7+'queueHooks';
return _0x212534['get'](_0x25830a,_0x4c9192)||_0x212534['access'](_0x25830a,_0x4c9192,{
'empty':_0x23b4f2['Callbacks']('once\x20memory')['add'](function(){
_0x212534['remove'](_0x25830a,[_0x5a6ec7+'queue',_0x4c9192]);

})
});

}
}),_0x23b4f2['fn']['extend']({
'queue':function(_0x2e81cf,_0x237a08){
var _0x148e39=0x2;
return'string'!=typeof _0x2e81cf&&(_0x237a08=_0x2e81cf,_0x2e81cf='fx',_0x148e39--),arguments['length']<_0x148e39?_0x23b4f2['queue'](this[0x0],_0x2e81cf):void 0x0===_0x237a08?this:this['each'](function(){
var _0x4cd006=_0x23b4f2['queue'](this,_0x2e81cf,_0x237a08);
_0x23b4f2['_queueHooks'](this,_0x2e81cf),'fx'===_0x2e81cf&&'inprogress'!==_0x4cd006[0x0]&&_0x23b4f2['dequeue'](this,_0x2e81cf);

});

},'dequeue':function(_0x5b5713){
return this['each'](function(){
_0x23b4f2['dequeue'](this,_0x5b5713);

});

},'clearQueue':function(_0x411d72){
return this['queue'](_0x411d72||'fx',[]);

},'promise':function(_0x2c52db,_0x150e35){
var _0x4dcdfb,_0x4a5536=0x1,_0x4e35de=_0x23b4f2['Deferred'](),_0x561925=this,_0x4c9272=this['length'],_0x477ff1=function(){
--_0x4a5536||_0x4e35de['resolveWith'](_0x561925,[_0x561925]);

};
'string'!=typeof _0x2c52db&&(_0x150e35=_0x2c52db,_0x2c52db=void 0x0);
for(_0x2c52db=_0x2c52db||'fx';
_0x4c9272--;
)(_0x4dcdfb=_0x212534['get'](_0x561925[_0x4c9272],_0x2c52db+'queueHooks'))&&_0x4dcdfb['empty']&&(_0x4a5536++,_0x4dcdfb['empty']['add'](_0x477ff1));
return _0x477ff1(),_0x4e35de['promise'](_0x150e35);

}
});
var _0x285f2a=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x1326b9=RegExp('^(?:([+-])=|)('+_0x285f2a+')([a-z%]*)$','i'),_0x471b94=['Top','Right','Bottom','Left'],_0x3406f0=function(_0x1379db,_0x4ab1b8){
return _0x1379db=_0x4ab1b8||_0x1379db,'none'===_0x1379db['style']['display']||''===_0x1379db['style']['display']&&_0x23b4f2['contains'](_0x1379db['ownerDocument'],_0x1379db)&&'none'===_0x23b4f2['css'](_0x1379db,'display');

},_0x43c7f3=function(_0x403431,_0x37d0d9,_0x1a1140,_0x113f74){
var _0x2362d6,_0x5d8ce7={

};
for(_0x2362d6 in _0x37d0d9)_0x5d8ce7[_0x2362d6]=_0x403431['style'][_0x2362d6],_0x403431['style'][_0x2362d6]=_0x37d0d9[_0x2362d6];
_0x1a1140=_0x1a1140['apply'](_0x403431,_0x113f74||[]);
for(_0x2362d6 in _0x37d0d9)_0x403431['style'][_0x2362d6]=_0x5d8ce7[_0x2362d6];
return _0x1a1140;

},_0x1d6783={

};
_0x23b4f2['fn']['extend']({
'show':function(){
return _0x263f58(this,!0x0);

},'hide':function(){
return _0x263f58(this);

},'toggle':function(_0x34dc57){
return'boolean'==typeof _0x34dc57?_0x34dc57?this['show']():this['hide']():this['each'](function(){
_0x3406f0(this)?_0x23b4f2(this)['show']():_0x23b4f2(this)['hide']();

});

}
});
var _0xb5b382=/^(?:checkbox|radio)$/i,_0x170c8e=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x1d3a43=/^$|\/(?:java|ecma)script/i,_0x2ed2cc={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x2ed2cc['optgroup']=_0x2ed2cc['option'],_0x2ed2cc['tbody']=_0x2ed2cc['tfoot']=_0x2ed2cc['colgroup']=_0x2ed2cc['caption']=_0x2ed2cc['thead'],_0x2ed2cc['th']=_0x2ed2cc['td'];
var _0x7cf1a6=/<|&#?\w+;
/,_0x2d1adc=_0x56b290['createDocumentFragment']()['appendChild'](_0x56b290['createElement']('div')),_0x22cbcd=_0x56b290['createElement']('input');
_0x22cbcd['setAttribute']('type','radio'),_0x22cbcd['setAttribute']('checked','checked'),_0x22cbcd['setAttribute']('name','t'),_0x2d1adc['appendChild'](_0x22cbcd),_0x5b743b['checkClone']=_0x2d1adc['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x2d1adc['innerHTML']='<textarea>x</textarea>',_0x5b743b['noCloneChecked']=!!_0x2d1adc['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x37b7a7=_0x56b290['documentElement'],_0x394657=/^key/,_0x525f23=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x1cc6be=/^([^.]*)(?:\.(.+)|)/;
_0x23b4f2['event']={
'global':{

},'add':function(_0x1bd1a2,_0x3bcb48,_0x16d800,_0x130ae9,_0x2709fd){
var _0x476875,_0x453841,_0x577df1,_0xd66bfa,_0x3130bb,_0x45e761,_0x5a8fd2,_0x15183c,_0x10dfe8,_0x23509e;
if(_0x3130bb=_0x212534['get'](_0x1bd1a2)){
_0x16d800['handler']&&(_0x476875=_0x16d800,_0x16d800=_0x476875['handler'],_0x2709fd=_0x476875['selector']),_0x2709fd&&_0x23b4f2['find']['matchesSelector'](_0x37b7a7,_0x2709fd),_0x16d800['guid']||(_0x16d800['guid']=_0x23b4f2['guid']++),(_0xd66bfa=_0x3130bb['events'])||(_0xd66bfa=_0x3130bb['events']={

}),(_0x453841=_0x3130bb['handle'])||(_0x453841=_0x3130bb['handle']=function(_0x13fa21){
return'undefined'!=typeof _0x23b4f2&&_0x23b4f2['event']['triggered']!==_0x13fa21['type']?_0x23b4f2['event']['dispatch']['apply'](_0x1bd1a2,arguments):void 0x0;

}),_0x3bcb48=(_0x3bcb48||'')['match'](_0x5597dd)||[''];
for(_0x3130bb=_0x3bcb48['length'];
_0x3130bb--;
)_0x577df1=_0x1cc6be['exec'](_0x3bcb48[_0x3130bb])||[],_0x10dfe8=_0x23509e=_0x577df1[0x1],_0x577df1=(_0x577df1[0x2]||'')['split']('.')['sort'](),_0x10dfe8&&(_0x5a8fd2=_0x23b4f2['event']['special'][_0x10dfe8]||{

},_0x10dfe8=(_0x2709fd?_0x5a8fd2['delegateType']:_0x5a8fd2['bindType'])||_0x10dfe8,_0x5a8fd2=_0x23b4f2['event']['special'][_0x10dfe8]||{

},_0x45e761=_0x23b4f2['extend']({
'type':_0x10dfe8,'origType':_0x23509e,'data':_0x130ae9,'handler':_0x16d800,'guid':_0x16d800['guid'],'selector':_0x2709fd,'needsContext':_0x2709fd&&_0x23b4f2['expr']['match']['needsContext']['test'](_0x2709fd),'namespace':_0x577df1['join']('.')
},_0x476875),(_0x15183c=_0xd66bfa[_0x10dfe8])||(_0x15183c=_0xd66bfa[_0x10dfe8]=[],_0x15183c['delegateCount']=0x0,_0x5a8fd2['setup']&&!0x1!==_0x5a8fd2['setup']['call'](_0x1bd1a2,_0x130ae9,_0x577df1,_0x453841)||_0x1bd1a2['addEventListener']&&_0x1bd1a2['addEventListener'](_0x10dfe8,_0x453841)),_0x5a8fd2['add']&&(_0x5a8fd2['add']['call'](_0x1bd1a2,_0x45e761),_0x45e761['handler']['guid']||(_0x45e761['handler']['guid']=_0x16d800['guid'])),_0x2709fd?_0x15183c['splice'](_0x15183c['delegateCount']++,0x0,_0x45e761):_0x15183c['push'](_0x45e761),_0x23b4f2['event']['global'][_0x10dfe8]=!0x0);

}
},'remove':function(_0x5214c7,_0x2e926a,_0x38e970,_0x23cf01,_0x1c3f03){
var _0x3eb5e8,_0x2eea5b,_0x294480,_0x2ea8ae,_0x46a6ba,_0x434c3e,_0x378302,_0x2d8b16,_0x25d6a4,_0x1896df,_0xd64b09,_0x1d35e9=_0x212534['hasData'](_0x5214c7)&&_0x212534['get'](_0x5214c7);
if(_0x1d35e9&&(_0x2ea8ae=_0x1d35e9['events'])){
_0x2e926a=(_0x2e926a||'')['match'](_0x5597dd)||[''];
for(_0x46a6ba=_0x2e926a['length'];
_0x46a6ba--;
)if(_0x294480=_0x1cc6be['exec'](_0x2e926a[_0x46a6ba])||[],_0x25d6a4=_0xd64b09=_0x294480[0x1],_0x1896df=(_0x294480[0x2]||'')['split']('.')['sort'](),_0x25d6a4){
_0x378302=_0x23b4f2['event']['special'][_0x25d6a4]||{

},_0x25d6a4=(_0x23cf01?_0x378302['delegateType']:_0x378302['bindType'])||_0x25d6a4,_0x2d8b16=_0x2ea8ae[_0x25d6a4]||[],_0x294480=_0x294480[0x2]&&RegExp('(^|\x5c.)'+_0x1896df['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x2eea5b=_0x3eb5e8=_0x2d8b16['length'];
_0x3eb5e8--;
)_0x434c3e=_0x2d8b16[_0x3eb5e8],!_0x1c3f03&&_0xd64b09!==_0x434c3e['origType']||_0x38e970&&_0x38e970['guid']!==_0x434c3e['guid']||_0x294480&&!_0x294480['test'](_0x434c3e['namespace'])||_0x23cf01&&_0x23cf01!==_0x434c3e['selector']&&('**'!==_0x23cf01||!_0x434c3e['selector'])||(_0x2d8b16['splice'](_0x3eb5e8,0x1),_0x434c3e['selector']&&_0x2d8b16['delegateCount']--,_0x378302['remove']&&_0x378302['remove']['call'](_0x5214c7,_0x434c3e));
_0x2eea5b&&!_0x2d8b16['length']&&(_0x378302['teardown']&&!0x1!==_0x378302['teardown']['call'](_0x5214c7,_0x1896df,_0x1d35e9['handle'])||_0x23b4f2['removeEvent'](_0x5214c7,_0x25d6a4,_0x1d35e9['handle']),delete _0x2ea8ae[_0x25d6a4]);

}else{
for(_0x25d6a4 in _0x2ea8ae)_0x23b4f2['event']['remove'](_0x5214c7,_0x25d6a4+_0x2e926a[_0x46a6ba],_0x38e970,_0x23cf01,!0x0);

}_0x23b4f2['isEmptyObject'](_0x2ea8ae)&&_0x212534['remove'](_0x5214c7,'handle\x20events');

}
},'dispatch':function(_0x1f77e8){
var _0x12d92d=_0x23b4f2['event']['fix'](_0x1f77e8),_0xb83103,_0x26ef8e,_0x3f612a,_0x24c858,_0x3b4e5e,_0x2b0980,_0x2b6211=Array(arguments['length']);
_0x26ef8e=(_0x212534['get'](this,'events')||{

})[_0x12d92d['type']]||[];
var _0x585ea8=_0x23b4f2['event']['special'][_0x12d92d['type']]||{

};
_0x2b6211[0x0]=_0x12d92d;
for(_0xb83103=0x1;
_0xb83103<arguments['length'];
_0xb83103++)_0x2b6211[_0xb83103]=arguments[_0xb83103];
if(_0x12d92d['delegateTarget']=this,!_0x585ea8['preDispatch']||!0x1!==_0x585ea8['preDispatch']['call'](this,_0x12d92d)){
_0x2b0980=_0x23b4f2['event']['handlers']['call'](this,_0x12d92d,_0x26ef8e);
for(_0xb83103=0x0;
(_0x24c858=_0x2b0980[_0xb83103++])&&!_0x12d92d['isPropagationStopped']();
){
_0x12d92d['currentTarget']=_0x24c858['elem'];
for(_0x26ef8e=0x0;
(_0x3b4e5e=_0x24c858['handlers'][_0x26ef8e++])&&!_0x12d92d['isImmediatePropagationStopped']();
)_0x12d92d['rnamespace']&&!_0x12d92d['rnamespace']['test'](_0x3b4e5e['namespace'])||(_0x12d92d['handleObj']=_0x3b4e5e,_0x12d92d['data']=_0x3b4e5e['data'],_0x3f612a=((_0x23b4f2['event']['special'][_0x3b4e5e['origType']]||{

})['handle']||_0x3b4e5e['handler'])['apply'](_0x24c858['elem'],_0x2b6211),void 0x0!==_0x3f612a&&!0x1===(_0x12d92d['result']=_0x3f612a)&&(_0x12d92d['preventDefault'](),_0x12d92d['stopPropagation']()));

}return _0x585ea8['postDispatch']&&_0x585ea8['postDispatch']['call'](this,_0x12d92d),_0x12d92d['result'];

}
},'handlers':function(_0x18818d,_0xb84d51){
var _0x350b2d,_0x13064c,_0x361f92,_0x365b97,_0x50828b,_0x5879ae=[],_0x4d7a8b=_0xb84d51['delegateCount'],_0x38f04a=_0x18818d['target'];
if(_0x4d7a8b&&_0x38f04a['nodeType']&&!('click'===_0x18818d['type']&&0x1<=_0x18818d['button'])){
for(;
_0x38f04a!==this;
_0x38f04a=_0x38f04a['parentNode']||this)if(0x1===_0x38f04a['nodeType']&&('click'!==_0x18818d['type']||!0x0!==_0x38f04a['disabled'])){
_0x365b97=[],_0x50828b={

};
for(_0x350b2d=0x0;
_0x350b2d<_0x4d7a8b;
_0x350b2d++)_0x13064c=_0xb84d51[_0x350b2d],_0x361f92=_0x13064c['selector']+'\x20',void 0x0===_0x50828b[_0x361f92]&&(_0x50828b[_0x361f92]=_0x13064c['needsContext']?-0x1<_0x23b4f2(_0x361f92,this)['index'](_0x38f04a):_0x23b4f2['find'](_0x361f92,this,null,[_0x38f04a])['length']),_0x50828b[_0x361f92]&&_0x365b97['push'](_0x13064c);
_0x365b97['length']&&_0x5879ae['push']({
'elem':_0x38f04a,'handlers':_0x365b97
});

}
}return _0x38f04a=this,_0x4d7a8b<_0xb84d51['length']&&_0x5879ae['push']({
'elem':_0x38f04a,'handlers':_0xb84d51['slice'](_0x4d7a8b)
}),_0x5879ae;

},'addProp':function(_0x40c177,_0x30360a){
Object['defineProperty'](_0x23b4f2['Event']['prototype'],_0x40c177,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x23b4f2['isFunction'](_0x30360a)?function(){
if(this['originalEvent'])return _0x30360a(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x40c177];

},'set':function(_0x530b11){
Object['defineProperty'](this,_0x40c177,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x530b11
});

}
});

},'fix':function(_0x4617d0){
return _0x4617d0[_0x23b4f2['expando']]?_0x4617d0:new _0x23b4f2['Event'](_0x4617d0);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x4eb340()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x4eb340()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x1ee65b(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x3da898){
return _0x1ee65b(_0x3da898['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x440400){
void 0x0!==_0x440400['result']&&_0x440400['originalEvent']&&(_0x440400['originalEvent']['returnValue']=_0x440400['result']);

}
}
}
},_0x23b4f2['removeEvent']=function(_0x36d0c8,_0x4b5397,_0x46a4a0){
_0x36d0c8['removeEventListener']&&_0x36d0c8['removeEventListener'](_0x4b5397,_0x46a4a0);

},_0x23b4f2['Event']=function(_0x14f72a,_0x5550b9){
return this instanceof _0x23b4f2['Event']?(_0x14f72a&&_0x14f72a['type']?(this['originalEvent']=_0x14f72a,this['type']=_0x14f72a['type'],this['isDefaultPrevented']=_0x14f72a['defaultPrevented']||void 0x0===_0x14f72a['defaultPrevented']&&!0x1===_0x14f72a['returnValue']?_0x593b17:_0x1e95cb,this['target']=_0x14f72a['target']&&0x3===_0x14f72a['target']['nodeType']?_0x14f72a['target']['parentNode']:_0x14f72a['target'],this['currentTarget']=_0x14f72a['currentTarget'],this['relatedTarget']=_0x14f72a['relatedTarget']):this['type']=_0x14f72a,_0x5550b9&&_0x23b4f2['extend'](this,_0x5550b9),this['timeStamp']=_0x14f72a&&_0x14f72a['timeStamp']||_0x23b4f2['now'](),void(this[_0x23b4f2['expando']]=!0x0)):new _0x23b4f2['Event'](_0x14f72a,_0x5550b9);

},_0x23b4f2['Event']['prototype']={
'constructor':_0x23b4f2['Event'],'isDefaultPrevented':_0x1e95cb,'isPropagationStopped':_0x1e95cb,'isImmediatePropagationStopped':_0x1e95cb,'isSimulated':!0x1,'preventDefault':function(){
var _0x435747=this['originalEvent'];
this['isDefaultPrevented']=_0x593b17,_0x435747&&!this['isSimulated']&&_0x435747['preventDefault']();

},'stopPropagation':function(){
var _0x59e860=this['originalEvent'];
this['isPropagationStopped']=_0x593b17,_0x59e860&&!this['isSimulated']&&_0x59e860['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x3e58b8=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x593b17,_0x3e58b8&&!this['isSimulated']&&_0x3e58b8['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x23b4f2['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0xe8a008){
var _0xaa31e2=_0xe8a008['button'];
return null==_0xe8a008['which']&&_0x394657['test'](_0xe8a008['type'])?null!=_0xe8a008['charCode']?_0xe8a008['charCode']:_0xe8a008['keyCode']:!_0xe8a008['which']&&void 0x0!==_0xaa31e2&&_0x525f23['test'](_0xe8a008['type'])?0x1&_0xaa31e2?0x1:0x2&_0xaa31e2?0x3:0x4&_0xaa31e2?0x2:0x0:_0xe8a008['which'];

}
},_0x23b4f2['event']['addProp']),_0x23b4f2['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x4dd6f6,_0x1f1b60){
_0x23b4f2['event']['special'][_0x4dd6f6]={
'delegateType':_0x1f1b60,'bindType':_0x1f1b60,'handle':function(_0x23e75d){
var _0x1f930e,_0x5e059c=_0x23e75d['relatedTarget'],_0x371687=_0x23e75d['handleObj'];
return _0x5e059c&&(_0x5e059c===this||_0x23b4f2['contains'](this,_0x5e059c))||(_0x23e75d['type']=_0x371687['origType'],_0x1f930e=_0x371687['handler']['apply'](this,arguments),_0x23e75d['type']=_0x1f1b60),_0x1f930e;

}
};

}),_0x23b4f2['fn']['extend']({
'on':function(_0x1ecef0,_0x7475e4,_0x5c69a4,_0x1bb644){
return _0x5623cb(this,_0x1ecef0,_0x7475e4,_0x5c69a4,_0x1bb644);

},'one':function(_0x52f6cc,_0x394d32,_0x2e991c,_0x3c7aea){
return _0x5623cb(this,_0x52f6cc,_0x394d32,_0x2e991c,_0x3c7aea,0x1);

},'off':function(_0x19e4c4,_0x25bdc6,_0x2bd6a2){
var _0x18919b,_0x2d33c1;
if(_0x19e4c4&&_0x19e4c4['preventDefault']&&_0x19e4c4['handleObj'])return _0x18919b=_0x19e4c4['handleObj'],_0x23b4f2(_0x19e4c4['delegateTarget'])['off'](_0x18919b['namespace']?_0x18919b['origType']+'.'+_0x18919b['namespace']:_0x18919b['origType'],_0x18919b['selector'],_0x18919b['handler']),this;
if('object'==typeof _0x19e4c4){
for(_0x2d33c1 in _0x19e4c4)this['off'](_0x2d33c1,_0x25bdc6,_0x19e4c4[_0x2d33c1]);
return this;

}return!0x1!==_0x25bdc6&&'function'!=typeof _0x25bdc6||(_0x2bd6a2=_0x25bdc6,_0x25bdc6=void 0x0),!0x1===_0x2bd6a2&&(_0x2bd6a2=_0x1e95cb),this['each'](function(){
_0x23b4f2['event']['remove'](this,_0x19e4c4,_0x2bd6a2,_0x25bdc6);

});

}
});
var _0x14299e=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x2dd7d7=/<script|<style|<link/i,_0x5068ea=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x3b05d0=/^true\/(.*)/,_0x4c0c8c=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x23b4f2['extend']({
'htmlPrefilter':function(_0x392d94){
return _0x392d94['replace'](_0x14299e,'<$1></$2>');

},'clone':function(_0x4094c9,_0x2841ca,_0x195761){
var _0x1f5d96,_0x3bc23a,_0x4930ea,_0x1695c4,_0x2db58f=_0x4094c9['cloneNode'](!0x0),_0x59fa31=_0x23b4f2['contains'](_0x4094c9['ownerDocument'],_0x4094c9);
if(!_0x5b743b['noCloneChecked']&&!(0x1!==_0x4094c9['nodeType']&&0xb!==_0x4094c9['nodeType']||_0x23b4f2['isXMLDoc'](_0x4094c9))){
_0x1695c4=_0x5ed4e2(_0x2db58f),_0x4930ea=_0x5ed4e2(_0x4094c9),_0x1f5d96=0x0;
for(_0x3bc23a=_0x4930ea['length'];
_0x1f5d96<_0x3bc23a;
_0x1f5d96++){
var _0x40ab47=_0x4930ea[_0x1f5d96],_0x500b6a=_0x1695c4[_0x1f5d96],_0x2b29e8=_0x500b6a['nodeName']['toLowerCase']();
'input'===_0x2b29e8&&_0xb5b382['test'](_0x40ab47['type'])?_0x500b6a['checked']=_0x40ab47['checked']:'input'!==_0x2b29e8&&'textarea'!==_0x2b29e8||(_0x500b6a['defaultValue']=_0x40ab47['defaultValue']);

}
}if(_0x2841ca){
if(_0x195761){
_0x4930ea=_0x4930ea||_0x5ed4e2(_0x4094c9),_0x1695c4=_0x1695c4||_0x5ed4e2(_0x2db58f),_0x1f5d96=0x0;
for(_0x3bc23a=_0x4930ea['length'];
_0x1f5d96<_0x3bc23a;
_0x1f5d96++)_0x181c19(_0x4930ea[_0x1f5d96],_0x1695c4[_0x1f5d96]);

}else _0x181c19(_0x4094c9,_0x2db58f);

}return _0x1695c4=_0x5ed4e2(_0x2db58f,'script'),0x0<_0x1695c4['length']&&_0xd8fb1e(_0x1695c4,!_0x59fa31&&_0x5ed4e2(_0x4094c9,'script')),_0x2db58f;

},'cleanData':function(_0x478efe){
for(var _0x55ad6f,_0x16bc44,_0x1dfc27,_0x1fd780=_0x23b4f2['event']['special'],_0x4ecf42=0x0;
void 0x0!==(_0x16bc44=_0x478efe[_0x4ecf42]);
_0x4ecf42++)if(_0x1ccd2b(_0x16bc44)){
if(_0x55ad6f=_0x16bc44[_0x212534['expando']]){
if(_0x55ad6f['events']){
for(_0x1dfc27 in _0x55ad6f['events'])_0x1fd780[_0x1dfc27]?_0x23b4f2['event']['remove'](_0x16bc44,_0x1dfc27):_0x23b4f2['removeEvent'](_0x16bc44,_0x1dfc27,_0x55ad6f['handle']);

}_0x16bc44[_0x212534['expando']]=void 0x0;

}_0x16bc44[_0x1e0be2['expando']]&&(_0x16bc44[_0x1e0be2['expando']]=void 0x0);

}
}
}),_0x23b4f2['fn']['extend']({
'detach':function(_0x2b48c6){
return _0x235099(this,_0x2b48c6,!0x0);

},'remove':function(_0x1c3d84){
return _0x235099(this,_0x1c3d84);

},'text':function(_0x176b0e){
return _0x1a7790(this,function(_0x537048){
return void 0x0===_0x537048?_0x23b4f2['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x537048);

});

},null,_0x176b0e,arguments['length']);

},'append':function(){
return _0x3102ba(this,arguments,function(_0x1cf52d){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x5b62b1(this,_0x1cf52d)['appendChild'](_0x1cf52d);

});

},'prepend':function(){
return _0x3102ba(this,arguments,function(_0x2c7dd0){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x6c3dbf=_0x5b62b1(this,_0x2c7dd0);
_0x6c3dbf['insertBefore'](_0x2c7dd0,_0x6c3dbf['firstChild']);

}
});

},'before':function(){
return _0x3102ba(this,arguments,function(_0x1b3201){
this['parentNode']&&this['parentNode']['insertBefore'](_0x1b3201,this);

});

},'after':function(){
return _0x3102ba(this,arguments,function(_0x25d81f){
this['parentNode']&&this['parentNode']['insertBefore'](_0x25d81f,this['nextSibling']);

});

},'empty':function(){
for(var _0x596cb2,_0x4f29f0=0x0;
null!=(_0x596cb2=this[_0x4f29f0]);
_0x4f29f0++)0x1===_0x596cb2['nodeType']&&(_0x23b4f2['cleanData'](_0x5ed4e2(_0x596cb2,!0x1)),_0x596cb2['textContent']='');
return this;

},'clone':function(_0x1d1b7a,_0x5971ed){
return _0x1d1b7a=null!=_0x1d1b7a&&_0x1d1b7a,_0x5971ed=null==_0x5971ed?_0x1d1b7a:_0x5971ed,this['map'](function(){
return _0x23b4f2['clone'](this,_0x1d1b7a,_0x5971ed);

});

},'html':function(_0x5b3be4){
return _0x1a7790(this,function(_0x536437){
var _0xffe739=this[0x0]||{

},_0xa0e56d=0x0,_0x16cd18=this['length'];
if(void 0x0===_0x536437&&0x1===_0xffe739['nodeType'])return _0xffe739['innerHTML'];
if('string'==typeof _0x536437&&!_0x2dd7d7['test'](_0x536437)&&!_0x2ed2cc[(_0x170c8e['exec'](_0x536437)||['',''])[0x1]['toLowerCase']()]){
_0x536437=_0x23b4f2['htmlPrefilter'](_0x536437);
try{
for(;
_0xa0e56d<_0x16cd18;
_0xa0e56d++)_0xffe739=this[_0xa0e56d]||{

},0x1===_0xffe739['nodeType']&&(_0x23b4f2['cleanData'](_0x5ed4e2(_0xffe739,!0x1)),_0xffe739['innerHTML']=_0x536437);
_0xffe739=0x0;

}catch(_0x4cf08f){

}
}_0xffe739&&this['empty']()['append'](_0x536437);

},null,_0x5b3be4,arguments['length']);

},'replaceWith':function(){
var _0x20758e=[];
return _0x3102ba(this,arguments,function(_0x3d00fe){
var _0x1e2f63=this['parentNode'];
0x0>_0x23b4f2['inArray'](this,_0x20758e)&&(_0x23b4f2['cleanData'](_0x5ed4e2(this)),_0x1e2f63&&_0x1e2f63['replaceChild'](_0x3d00fe,this));

},_0x20758e);

}
}),_0x23b4f2['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x4cd980,_0x220660){
_0x23b4f2['fn'][_0x4cd980]=function(_0x41e2b7){
for(var _0x47ec6a=[],_0x3c8d87=_0x23b4f2(_0x41e2b7),_0x8bbcab=_0x3c8d87['length']-0x1,_0x2d8bab=0x0;
_0x2d8bab<=_0x8bbcab;
_0x2d8bab++)_0x41e2b7=_0x2d8bab===_0x8bbcab?this:this['clone'](!0x0),_0x23b4f2(_0x3c8d87[_0x2d8bab])[_0x220660](_0x41e2b7),_0x384305['apply'](_0x47ec6a,_0x41e2b7['get']());
return this['pushStack'](_0x47ec6a);

};

});
var _0x2e3e98=/^margin/,_0x219064=RegExp('^('+_0x285f2a+')(?!px)[a-z%]+$','i'),_0x357dae=function(_0x37bf24){
var _0x5f4021=_0x37bf24['ownerDocument']['defaultView'];
return _0x5f4021&&_0x5f4021['opener']||(_0x5f4021=_0x2cddb4),_0x5f4021['getComputedStyle'](_0x37bf24);

},_0x3e2e4b=function(){
if(_0x40bd54){
_0x40bd54['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x40bd54['innerHTML']='',_0x37b7a7['appendChild'](_0x225b5e);
var _0x28c705=_0x2cddb4['getComputedStyle'](_0x40bd54);
_0x6ae407='1%'!==_0x28c705['top'],_0x21b083='2px'===_0x28c705['marginLeft'],_0x4c90e4='4px'===_0x28c705['width'],_0x40bd54['style']['marginRight']='50%',_0xa8ae04='4px'===_0x28c705['marginRight'],_0x37b7a7['removeChild'](_0x225b5e),_0x40bd54=null;

}
},_0x6ae407,_0x4c90e4,_0xa8ae04,_0x21b083,_0x225b5e=_0x56b290['createElement']('div'),_0x40bd54=_0x56b290['createElement']('div');
_0x40bd54['style']&&(_0x40bd54['style']['backgroundClip']='content-box',_0x40bd54['cloneNode'](!0x0)['style']['backgroundClip']='',_0x5b743b['clearCloneStyle']='content-box'===_0x40bd54['style']['backgroundClip'],_0x225b5e['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x225b5e['appendChild'](_0x40bd54),_0x23b4f2['extend'](_0x5b743b,{
'pixelPosition':function(){
return _0x3e2e4b(),_0x6ae407;

},'boxSizingReliable':function(){
return _0x3e2e4b(),_0x4c90e4;

},'pixelMarginRight':function(){
return _0x3e2e4b(),_0xa8ae04;

},'reliableMarginLeft':function(){
return _0x3e2e4b(),_0x21b083;

}
})),!0x0;
var _0x5241b4=/^(none|table(?!-c[ea]).+)/,_0x20d5ce=/^--/,_0x22a3bf={
'position':'absolute','visibility':'hidden','display':'block'
},_0x10b2bf={
'letterSpacing':'0','fontWeight':'400'
},_0x41f6cc=['Webkit','Moz','ms'],_0x5a0a95=_0x56b290['createElement']('div')['style'];
_0x23b4f2['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x307a76,_0x1ad016){
if(_0x1ad016){
var _0x43f3d9=_0x1ef6e5(_0x307a76,'opacity');
return''===_0x43f3d9?'1':_0x43f3d9;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x1cf685,_0x25c6f7,_0x5298dd,_0x169a6e){
if(_0x1cf685&&0x3!==_0x1cf685['nodeType']&&0x8!==_0x1cf685['nodeType']&&_0x1cf685['style']){
var _0x25a9ec,_0x2d919a,_0x13eab5,_0x16c0d3=_0x23b4f2['camelCase'](_0x25c6f7),_0x936456=_0x20d5ce['test'](_0x25c6f7),_0x2043b4=_0x1cf685['style'];
return _0x936456||(_0x25c6f7=_0x5614d3(_0x16c0d3)),_0x13eab5=_0x23b4f2['cssHooks'][_0x25c6f7]||_0x23b4f2['cssHooks'][_0x16c0d3],void 0x0===_0x5298dd?_0x13eab5&&'get'in _0x13eab5&&void 0x0!==(_0x25a9ec=_0x13eab5['get'](_0x1cf685,!0x1,_0x169a6e))?_0x25a9ec:_0x2043b4[_0x25c6f7]:(_0x2d919a=typeof _0x5298dd,'string'===_0x2d919a&&(_0x25a9ec=_0x1326b9['exec'](_0x5298dd))&&_0x25a9ec[0x1]&&(_0x5298dd=_0xa4b976(_0x1cf685,_0x25c6f7,_0x25a9ec),_0x2d919a='number'),null!=_0x5298dd&&_0x5298dd===_0x5298dd&&('number'===_0x2d919a&&(_0x5298dd+=_0x25a9ec&&_0x25a9ec[0x3]||(_0x23b4f2['cssNumber'][_0x16c0d3]?'':'px')),_0x5b743b['clearCloneStyle']||''!==_0x5298dd||0x0!==_0x25c6f7['indexOf']('background')||(_0x2043b4[_0x25c6f7]='inherit'),_0x13eab5&&'set'in _0x13eab5&&void 0x0===(_0x5298dd=_0x13eab5['set'](_0x1cf685,_0x5298dd,_0x169a6e))||(_0x936456?_0x2043b4['setProperty'](_0x25c6f7,_0x5298dd):_0x2043b4[_0x25c6f7]=_0x5298dd)),void 0x0);

}
},'css':function(_0x533f80,_0x5d1be6,_0x113030,_0x477391){
var _0x47fb9f,_0x3a6be2,_0xc2a59b,_0x12c6ba=_0x23b4f2['camelCase'](_0x5d1be6);
return _0x20d5ce['test'](_0x5d1be6)||(_0x5d1be6=_0x5614d3(_0x12c6ba)),_0xc2a59b=_0x23b4f2['cssHooks'][_0x5d1be6]||_0x23b4f2['cssHooks'][_0x12c6ba],_0xc2a59b&&'get'in _0xc2a59b&&(_0x47fb9f=_0xc2a59b['get'](_0x533f80,!0x0,_0x113030)),void 0x0===_0x47fb9f&&(_0x47fb9f=_0x1ef6e5(_0x533f80,_0x5d1be6,_0x477391)),'normal'===_0x47fb9f&&_0x5d1be6 in _0x10b2bf&&(_0x47fb9f=_0x10b2bf[_0x5d1be6]),''===_0x113030||_0x113030?(_0x3a6be2=parseFloat(_0x47fb9f),!0x0===_0x113030||isFinite(_0x3a6be2)?_0x3a6be2||0x0:_0x47fb9f):_0x47fb9f;

}
}),_0x23b4f2['each'](['height','width'],function(_0x3594bc,_0x524043){
_0x23b4f2['cssHooks'][_0x524043]={
'get':function(_0x7b65be,_0x3b6523,_0x4ae45c){
if(_0x3b6523)return!_0x5241b4['test'](_0x23b4f2['css'](_0x7b65be,'display'))||_0x7b65be['getClientRects']()['length']&&_0x7b65be['getBoundingClientRect']()['width']?_0x3524a3(_0x7b65be,_0x524043,_0x4ae45c):_0x43c7f3(_0x7b65be,_0x22a3bf,function(){
return _0x3524a3(_0x7b65be,_0x524043,_0x4ae45c);

});

},'set':function(_0xd47754,_0x40b1ca,_0x42293d){
var _0x20ba3b,_0xcf2994=_0x42293d&&_0x357dae(_0xd47754);
return _0x42293d=_0x42293d&&_0x44d301(_0xd47754,_0x524043,_0x42293d,'border-box'===_0x23b4f2['css'](_0xd47754,'boxSizing',!0x1,_0xcf2994),_0xcf2994),(_0x42293d&&(_0x20ba3b=_0x1326b9['exec'](_0x40b1ca))&&'px'!==(_0x20ba3b[0x3]||'px')&&(_0xd47754['style'][_0x524043]=_0x40b1ca,_0x40b1ca=_0x23b4f2['css'](_0xd47754,_0x524043)),_0x36c012(_0xd47754,_0x40b1ca,_0x42293d));

}
};

}),_0x23b4f2['cssHooks']['marginLeft']=_0x38a642(_0x5b743b['reliableMarginLeft'],function(_0x3b26cd,_0x237ecd){
if(_0x237ecd)return(parseFloat(_0x1ef6e5(_0x3b26cd,'marginLeft'))||_0x3b26cd['getBoundingClientRect']()['left']-_0x43c7f3(_0x3b26cd,{
'marginLeft':0x0
},function(){
return _0x3b26cd['getBoundingClientRect']()['left'];

}))+'px';

}),_0x23b4f2['each']({
'margin':'','padding':'','border':'Width'
},function(_0x547a80,_0xd48a29){
_0x23b4f2['cssHooks'][_0x547a80+_0xd48a29]={
'expand':function(_0x38010a){
var _0x2f903f=0x0,_0x553b40={

};
for(_0x38010a='string'==typeof _0x38010a?_0x38010a['split']('\x20'):[_0x38010a];
0x4>_0x2f903f;
_0x2f903f++)_0x553b40[_0x547a80+_0x471b94[_0x2f903f]+_0xd48a29]=_0x38010a[_0x2f903f]||_0x38010a[_0x2f903f-0x2]||_0x38010a[0x0];
return _0x553b40;

}
},_0x2e3e98['test'](_0x547a80)||(_0x23b4f2['cssHooks'][_0x547a80+_0xd48a29]['set']=_0x36c012);

}),_0x23b4f2['fn']['extend']({
'css':function(_0x48795a,_0x489fc0){
return _0x1a7790(this,function(_0x401eae,_0x2209fa,_0x32f8fb){
var _0x535c2c,_0x113cba={

},_0x1ed6d7=0x0;
if(Array['isArray'](_0x2209fa)){
_0x32f8fb=_0x357dae(_0x401eae);
for(_0x535c2c=_0x2209fa['length'];
_0x1ed6d7<_0x535c2c;
_0x1ed6d7++)_0x113cba[_0x2209fa[_0x1ed6d7]]=_0x23b4f2['css'](_0x401eae,_0x2209fa[_0x1ed6d7],!0x1,_0x32f8fb);
return _0x113cba;

}return void 0x0!==_0x32f8fb?_0x23b4f2['style'](_0x401eae,_0x2209fa,_0x32f8fb):_0x23b4f2['css'](_0x401eae,_0x2209fa);

},_0x48795a,_0x489fc0,0x1<arguments['length']);

}
}),_0x23b4f2['Tween']=_0x100542,_0x100542['prototype']={
'constructor':_0x100542,'init':function(_0x83df21,_0x557bd0,_0x5cbbd7,_0x57b22f,_0x4be5f7,_0x5ac335){
this['elem']=_0x83df21,this['prop']=_0x5cbbd7,this['easing']=_0x4be5f7||_0x23b4f2['easing']['_default'],this['options']=_0x557bd0,this['start']=this['now']=this['cur'](),this['end']=_0x57b22f,this['unit']=_0x5ac335||(_0x23b4f2['cssNumber'][_0x5cbbd7]?'':'px');

},'cur':function(){
var _0x1d3941=_0x100542['propHooks'][this['prop']];
return _0x1d3941&&_0x1d3941['get']?_0x1d3941['get'](this):_0x100542['propHooks']['_default']['get'](this);

},'run':function(_0x200d90){
var _0x455d1b,_0x4ce68b=_0x100542['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x455d1b=_0x23b4f2['easing'][this['easing']](_0x200d90,this['options']['duration']*_0x200d90,0x0,0x1,this['options']['duration']):this['pos']=_0x455d1b=_0x200d90,this['now']=(this['end']-this['start'])*_0x455d1b+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x4ce68b&&_0x4ce68b['set']?_0x4ce68b['set'](this):_0x100542['propHooks']['_default']['set'](this),this;

}
},_0x100542['prototype']['init']['prototype']=_0x100542['prototype'],_0x100542['propHooks']={
'_default':{
'get':function(_0x5bcbee){
var _0x5c01bc;
return 0x1!==_0x5bcbee['elem']['nodeType']||null!=_0x5bcbee['elem'][_0x5bcbee['prop']]&&null==_0x5bcbee['elem']['style'][_0x5bcbee['prop']]?_0x5bcbee['elem'][_0x5bcbee['prop']]:(_0x5c01bc=_0x23b4f2['css'](_0x5bcbee['elem'],_0x5bcbee['prop'],''),_0x5c01bc&&'auto'!==_0x5c01bc?_0x5c01bc:0x0);

},'set':function(_0x5a3c8b){
_0x23b4f2['fx']['step'][_0x5a3c8b['prop']]?_0x23b4f2['fx']['step'][_0x5a3c8b['prop']](_0x5a3c8b):0x1!==_0x5a3c8b['elem']['nodeType']||null==_0x5a3c8b['elem']['style'][_0x23b4f2['cssProps'][_0x5a3c8b['prop']]]&&!_0x23b4f2['cssHooks'][_0x5a3c8b['prop']]?_0x5a3c8b['elem'][_0x5a3c8b['prop']]=_0x5a3c8b['now']:_0x23b4f2['style'](_0x5a3c8b['elem'],_0x5a3c8b['prop'],_0x5a3c8b['now']+_0x5a3c8b['unit']);

}
}
},_0x100542['propHooks']['scrollTop']=_0x100542['propHooks']['scrollLeft']={
'set':function(_0x33134f){
_0x33134f['elem']['nodeType']&&_0x33134f['elem']['parentNode']&&(_0x33134f['elem'][_0x33134f['prop']]=_0x33134f['now']);

}
},_0x23b4f2['easing']={
'linear':function(_0x104dff){
return _0x104dff;

},'swing':function(_0x1b84e5){
return 0.5-Math['cos'](_0x1b84e5*Math['PI'])/0x2;

},'_default':'swing'
},_0x23b4f2['fx']=_0x100542['prototype']['init'],_0x23b4f2['fx']['step']={

};
var _0x1ef17e,_0x5aa915,_0x57e0d4=/^(?:toggle|show|hide)$/,_0x41546a=/queueHooks$/;
_0x23b4f2['Animation']=_0x23b4f2['extend'](_0x2b2c67,{
'tweeners':{
'*':[function(_0x3cb1a8,_0x58e95a){
var _0x173ea9=this['createTween'](_0x3cb1a8,_0x58e95a);
return _0xa4b976(_0x173ea9['elem'],_0x3cb1a8,_0x1326b9['exec'](_0x58e95a),_0x173ea9),_0x173ea9;

}]
},'tweener':function(_0x58ccb5,_0x14c723){
_0x23b4f2['isFunction'](_0x58ccb5)?(_0x14c723=_0x58ccb5,_0x58ccb5=['*']):_0x58ccb5=_0x58ccb5['match'](_0x5597dd);
for(var _0x1a5169,_0x2f4abc=0x0,_0x145e25=_0x58ccb5['length'];
_0x2f4abc<_0x145e25;
_0x2f4abc++)_0x1a5169=_0x58ccb5[_0x2f4abc],_0x2b2c67['tweeners'][_0x1a5169]=_0x2b2c67['tweeners'][_0x1a5169]||[],_0x2b2c67['tweeners'][_0x1a5169]['unshift'](_0x14c723);

},'prefilters':[function(_0x4ddc07,_0x372872,_0x4ab327){
var _0x428f8f,_0x31fbc1,_0x4d035c,_0xc97c6a,_0x525aef,_0x2d10e4,_0x3b3fe0,_0x2d21d0,_0x3a2af6='width'in _0x372872||'height'in _0x372872,_0x31834a=this,_0x2d0cbc={

},_0x4ecade=_0x4ddc07['style'],_0x19b242=_0x4ddc07['nodeType']&&_0x3406f0(_0x4ddc07),_0x51ae29=_0x212534['get'](_0x4ddc07,'fxshow');
_0x4ab327['queue']||(_0xc97c6a=_0x23b4f2['_queueHooks'](_0x4ddc07,'fx'),null==_0xc97c6a['unqueued']&&(_0xc97c6a['unqueued']=0x0,_0x525aef=_0xc97c6a['empty']['fire'],_0xc97c6a['empty']['fire']=function(){
_0xc97c6a['unqueued']||_0x525aef();

}),_0xc97c6a['unqueued']++,_0x31834a['always'](function(){
_0x31834a['always'](function(){
_0xc97c6a['unqueued']--,_0x23b4f2['queue'](_0x4ddc07,'fx')['length']||_0xc97c6a['empty']['fire']();

});

}));
for(_0x428f8f in _0x372872)if(_0x31fbc1=_0x372872[_0x428f8f],_0x57e0d4['test'](_0x31fbc1)){
if(delete _0x372872[_0x428f8f],_0x4d035c=_0x4d035c||'toggle'===_0x31fbc1,_0x31fbc1===(_0x19b242?'hide':'show')){
if('show'!==_0x31fbc1||!_0x51ae29||void 0x0===_0x51ae29[_0x428f8f])continue;
_0x19b242=!0x0;

}_0x2d0cbc[_0x428f8f]=_0x51ae29&&_0x51ae29[_0x428f8f]||_0x23b4f2['style'](_0x4ddc07,_0x428f8f);

}if(_0x2d10e4=!_0x23b4f2['isEmptyObject'](_0x372872),_0x2d10e4||!_0x23b4f2['isEmptyObject'](_0x2d0cbc)){
for(_0x428f8f in(_0x3a2af6&&0x1===_0x4ddc07['nodeType']&&(_0x4ab327['overflow']=[_0x4ecade['overflow'],_0x4ecade['overflowX'],_0x4ecade['overflowY']],_0x3b3fe0=_0x51ae29&&_0x51ae29['display'],null==_0x3b3fe0&&(_0x3b3fe0=_0x212534['get'](_0x4ddc07,'display')),_0x2d21d0=_0x23b4f2['css'](_0x4ddc07,'display'),'none'===_0x2d21d0&&(_0x3b3fe0?_0x2d21d0=_0x3b3fe0:(_0x263f58([_0x4ddc07],!0x0),_0x3b3fe0=_0x4ddc07['style']['display']||_0x3b3fe0,_0x2d21d0=_0x23b4f2['css'](_0x4ddc07,'display'),_0x263f58([_0x4ddc07]))),('inline'===_0x2d21d0||'inline-block'===_0x2d21d0&&null!=_0x3b3fe0)&&'none'===_0x23b4f2['css'](_0x4ddc07,'float')&&(_0x2d10e4||(_0x31834a['done'](function(){
_0x4ecade['display']=_0x3b3fe0;

}),null==_0x3b3fe0&&(_0x2d21d0=_0x4ecade['display'],_0x3b3fe0='none'===_0x2d21d0?'':_0x2d21d0)),_0x4ecade['display']='inline-block')),_0x4ab327['overflow']&&(_0x4ecade['overflow']='hidden',_0x31834a['always'](function(){
_0x4ecade['overflow']=_0x4ab327['overflow'][0x0],_0x4ecade['overflowX']=_0x4ab327['overflow'][0x1],_0x4ecade['overflowY']=_0x4ab327['overflow'][0x2];

})),_0x2d10e4=!0x1,_0x2d0cbc))_0x2d10e4||(_0x51ae29?'hidden'in _0x51ae29&&(_0x19b242=_0x51ae29['hidden']):_0x51ae29=_0x212534['access'](_0x4ddc07,'fxshow',{
'display':_0x3b3fe0
}),_0x4d035c&&(_0x51ae29['hidden']=!_0x19b242),_0x19b242&&_0x263f58([_0x4ddc07],!0x0),_0x31834a['done'](function(){
_0x19b242||_0x263f58([_0x4ddc07]),_0x212534['remove'](_0x4ddc07,'fxshow');
for(_0x428f8f in _0x2d0cbc)_0x23b4f2['style'](_0x4ddc07,_0x428f8f,_0x2d0cbc[_0x428f8f]);

})),_0x2d10e4=_0x2d6ecc(_0x19b242?_0x51ae29[_0x428f8f]:0x0,_0x428f8f,_0x31834a),_0x428f8f in _0x51ae29||(_0x51ae29[_0x428f8f]=_0x2d10e4['start'],_0x19b242&&(_0x2d10e4['end']=_0x2d10e4['start'],_0x2d10e4['start']=0x0));

}
}],'prefilter':function(_0x37e3d7,_0x3cedae){
_0x3cedae?_0x2b2c67['prefilters']['unshift'](_0x37e3d7):_0x2b2c67['prefilters']['push'](_0x37e3d7);

}
}),_0x23b4f2['speed']=function(_0x61f82,_0x4286c2,_0x2bcbd3){
var _0x3c942f=_0x61f82&&'object'==typeof _0x61f82?_0x23b4f2['extend']({

},_0x61f82):{
'complete':_0x2bcbd3||!_0x2bcbd3&&_0x4286c2||_0x23b4f2['isFunction'](_0x61f82)&&_0x61f82,'duration':_0x61f82,'easing':_0x2bcbd3&&_0x4286c2||_0x4286c2&&!_0x23b4f2['isFunction'](_0x4286c2)&&_0x4286c2
};
return _0x23b4f2['fx']['off']?_0x3c942f['duration']=0x0:'number'!=typeof _0x3c942f['duration']&&(_0x3c942f['duration']in _0x23b4f2['fx']['speeds']?_0x3c942f['duration']=_0x23b4f2['fx']['speeds'][_0x3c942f['duration']]:_0x3c942f['duration']=_0x23b4f2['fx']['speeds']['_default']),null!=_0x3c942f['queue']&&!0x0!==_0x3c942f['queue']||(_0x3c942f['queue']='fx'),_0x3c942f['old']=_0x3c942f['complete'],_0x3c942f['complete']=function(){
_0x23b4f2['isFunction'](_0x3c942f['old'])&&_0x3c942f['old']['call'](this),_0x3c942f['queue']&&_0x23b4f2['dequeue'](this,_0x3c942f['queue']);

},_0x3c942f;

},_0x23b4f2['fn']['extend']({
'fadeTo':function(_0x43ed80,_0x1c0faf,_0x48562a,_0x45313c){
return this['filter'](_0x3406f0)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x1c0faf
},_0x43ed80,_0x48562a,_0x45313c);

},'animate':function(_0x44091b,_0x2c224e,_0x5d98f6,_0x46dc56){
var _0x2f734b=_0x23b4f2['isEmptyObject'](_0x44091b),_0x15b438=_0x23b4f2['speed'](_0x2c224e,_0x5d98f6,_0x46dc56);
return _0x2c224e=function(){
var _0x583ce8=_0x2b2c67(this,_0x23b4f2['extend']({

},_0x44091b),_0x15b438);
(_0x2f734b||_0x212534['get'](this,'finish'))&&_0x583ce8['stop'](!0x0);

},(_0x2c224e['finish']=_0x2c224e,_0x2f734b||!0x1===_0x15b438['queue']?this['each'](_0x2c224e):this['queue'](_0x15b438['queue'],_0x2c224e));

},'stop':function(_0x119a69,_0x192b16,_0x1a1441){
var _0x27588c=function(_0x20cf5e){
var _0x3cbb58=_0x20cf5e['stop'];
delete _0x20cf5e['stop'],_0x3cbb58(_0x1a1441);

};
return'string'!=typeof _0x119a69&&(_0x1a1441=_0x192b16,_0x192b16=_0x119a69,_0x119a69=void 0x0),_0x192b16&&!0x1!==_0x119a69&&this['queue'](_0x119a69||'fx',[]),this['each'](function(){
var _0x5b9ea8=!0x0,_0xee0901=null!=_0x119a69&&_0x119a69+'queueHooks',_0x1044b0=_0x23b4f2['timers'],_0x1afa0b=_0x212534['get'](this);
if(_0xee0901)_0x1afa0b[_0xee0901]&&_0x1afa0b[_0xee0901]['stop']&&_0x27588c(_0x1afa0b[_0xee0901]);
else{
for(_0xee0901 in _0x1afa0b)_0x1afa0b[_0xee0901]&&_0x1afa0b[_0xee0901]['stop']&&_0x41546a['test'](_0xee0901)&&_0x27588c(_0x1afa0b[_0xee0901]);

}for(_0xee0901=_0x1044b0['length'];
_0xee0901--;
)_0x1044b0[_0xee0901]['elem']!==this||null!=_0x119a69&&_0x1044b0[_0xee0901]['queue']!==_0x119a69||(_0x1044b0[_0xee0901]['anim']['stop'](_0x1a1441),_0x5b9ea8=!0x1,_0x1044b0['splice'](_0xee0901,0x1));
!_0x5b9ea8&&_0x1a1441||_0x23b4f2['dequeue'](this,_0x119a69);

});

},'finish':function(_0x4b5e37){
return!0x1!==_0x4b5e37&&(_0x4b5e37=_0x4b5e37||'fx'),this['each'](function(){
var _0xe534c2,_0x139202=_0x212534['get'](this),_0x180a76=_0x139202[_0x4b5e37+'queue'];
_0xe534c2=_0x139202[_0x4b5e37+'queueHooks'];
var _0x2cc9eb=_0x23b4f2['timers'],_0x5a7c22=_0x180a76?_0x180a76['length']:0x0;
_0x139202['finish']=!0x0,_0x23b4f2['queue'](this,_0x4b5e37,[]),_0xe534c2&&_0xe534c2['stop']&&_0xe534c2['stop']['call'](this,!0x0);
for(_0xe534c2=_0x2cc9eb['length'];
_0xe534c2--;
)_0x2cc9eb[_0xe534c2]['elem']===this&&_0x2cc9eb[_0xe534c2]['queue']===_0x4b5e37&&(_0x2cc9eb[_0xe534c2]['anim']['stop'](!0x0),_0x2cc9eb['splice'](_0xe534c2,0x1));
for(_0xe534c2=0x0;
_0xe534c2<_0x5a7c22;
_0xe534c2++)_0x180a76[_0xe534c2]&&_0x180a76[_0xe534c2]['finish']&&_0x180a76[_0xe534c2]['finish']['call'](this);
delete _0x139202['finish'];

});

}
}),_0x23b4f2['each'](['toggle','show','hide'],function(_0x583820,_0x502071){
var _0x4ffd86=_0x23b4f2['fn'][_0x502071];
_0x23b4f2['fn'][_0x502071]=function(_0x3069af,_0x5d0d47,_0x343854){
return null==_0x3069af||'boolean'==typeof _0x3069af?_0x4ffd86['apply'](this,arguments):this['animate'](_0x1faab5(_0x502071,!0x0),_0x3069af,_0x5d0d47,_0x343854);

};

}),_0x23b4f2['each']({
'slideDown':_0x1faab5('show'),'slideUp':_0x1faab5('hide'),'slideToggle':_0x1faab5('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x4c1fbf,_0x3317af){
_0x23b4f2['fn'][_0x4c1fbf]=function(_0x25e969,_0x2339a1,_0x1943e7){
return this['animate'](_0x3317af,_0x25e969,_0x2339a1,_0x1943e7);

};

}),_0x23b4f2['timers']=[],_0x23b4f2['fx']['tick']=function(){
var _0x3c6e57,_0x4c072b=0x0,_0x36420e=_0x23b4f2['timers'];
for(_0x1ef17e=_0x23b4f2['now']();
_0x4c072b<_0x36420e['length'];
_0x4c072b++)_0x3c6e57=_0x36420e[_0x4c072b],_0x3c6e57()||_0x36420e[_0x4c072b]!==_0x3c6e57||_0x36420e['splice'](_0x4c072b--,0x1);
_0x36420e['length']||_0x23b4f2['fx']['stop'](),_0x1ef17e=void 0x0;

},_0x23b4f2['fx']['timer']=function(_0x200728){
_0x23b4f2['timers']['push'](_0x200728),_0x23b4f2['fx']['start']();

},_0x23b4f2['fx']['interval']=0xd,_0x23b4f2['fx']['start']=function(){
_0x5aa915||(_0x5aa915=!0x0,_0x27e9f2());

},_0x23b4f2['fx']['stop']=function(){
_0x5aa915=null;

},_0x23b4f2['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x23b4f2['fn']['delay']=function(_0x2933cc,_0x42094c){
return _0x2933cc=_0x23b4f2['fx']?_0x23b4f2['fx']['speeds'][_0x2933cc]||_0x2933cc:_0x2933cc,_0x42094c=_0x42094c||'fx',this['queue'](_0x42094c,function(_0x49e6ff,_0x508a7b){
var _0x4e773c=_0x2cddb4['setTimeout'](_0x49e6ff,_0x2933cc);
_0x508a7b['stop']=function(){
_0x2cddb4['clearTimeout'](_0x4e773c);

};

});

};
var _0x237575=_0x56b290['createElement']('input'),_0x4830e7=_0x56b290['createElement']('select')['appendChild'](_0x56b290['createElement']('option'));
_0x237575['type']='checkbox',_0x5b743b['checkOn']=''!==_0x237575['value'],_0x5b743b['optSelected']=_0x4830e7['selected'],_0x237575=_0x56b290['createElement']('input'),_0x237575['value']='t',_0x237575['type']='radio',_0x5b743b['radioValue']='t'===_0x237575['value'];
var _0x28e1c1,_0x26eb98=_0x23b4f2['expr']['attrHandle'];
_0x23b4f2['fn']['extend']({
'attr':function(_0x83f799,_0xe118){
return _0x1a7790(this,_0x23b4f2['attr'],_0x83f799,_0xe118,0x1<arguments['length']);

},'removeAttr':function(_0x496073){
return this['each'](function(){
_0x23b4f2['removeAttr'](this,_0x496073);

});

}
}),_0x23b4f2['extend']({
'attr':function(_0x246cae,_0x51f21f,_0x5dabb4){
var _0x319d18,_0x5ada47,_0x375242=_0x246cae['nodeType'];
if(0x3!==_0x375242&&0x8!==_0x375242&&0x2!==_0x375242)return'undefined'==typeof _0x246cae['getAttribute']?_0x23b4f2['prop'](_0x246cae,_0x51f21f,_0x5dabb4):(0x1===_0x375242&&_0x23b4f2['isXMLDoc'](_0x246cae)||(_0x5ada47=_0x23b4f2['attrHooks'][_0x51f21f['toLowerCase']()]||(_0x23b4f2['expr']['match']['bool']['test'](_0x51f21f)?_0x28e1c1:void 0x0)),void 0x0!==_0x5dabb4?null===_0x5dabb4?void _0x23b4f2['removeAttr'](_0x246cae,_0x51f21f):_0x5ada47&&'set'in _0x5ada47&&void 0x0!==(_0x319d18=_0x5ada47['set'](_0x246cae,_0x5dabb4,_0x51f21f))?_0x319d18:(_0x246cae['setAttribute'](_0x51f21f,_0x5dabb4+''),_0x5dabb4):_0x5ada47&&'get'in _0x5ada47&&null!==(_0x319d18=_0x5ada47['get'](_0x246cae,_0x51f21f))?_0x319d18:(_0x319d18=_0x23b4f2['find']['attr'](_0x246cae,_0x51f21f),null==_0x319d18?void 0x0:_0x319d18));

},'attrHooks':{
'type':{
'set':function(_0x10a3e1,_0x1744ee){
if(!_0x5b743b['radioValue']&&'radio'===_0x1744ee&&_0x1ee65b(_0x10a3e1,'input')){
var _0x2a59e2=_0x10a3e1['value'];
return _0x10a3e1['setAttribute']('type',_0x1744ee),_0x2a59e2&&(_0x10a3e1['value']=_0x2a59e2),_0x1744ee;

}
}
}
},'removeAttr':function(_0x4d0af0,_0x39834a){
var _0x314983,_0xab5ade=0x0,_0x129916=_0x39834a&&_0x39834a['match'](_0x5597dd);
if(_0x129916&&0x1===_0x4d0af0['nodeType']){
for(;
_0x314983=_0x129916[_0xab5ade++];
)_0x4d0af0['removeAttribute'](_0x314983);

}
}
}),_0x28e1c1={
'set':function(_0x17b3a4,_0x4020e2,_0x55af8a){
return!0x1===_0x4020e2?_0x23b4f2['removeAttr'](_0x17b3a4,_0x55af8a):_0x17b3a4['setAttribute'](_0x55af8a,_0x55af8a),_0x55af8a;

}
},_0x23b4f2['each'](_0x23b4f2['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x59f805,_0x1264f7){
var _0xa2bfd5=_0x26eb98[_0x1264f7]||_0x23b4f2['find']['attr'];
_0x26eb98[_0x1264f7]=function(_0x425e61,_0x384d9c,_0x375214){
var _0x193c1a,_0x2ecd10,_0x439d7c=_0x384d9c['toLowerCase']();
return _0x375214||(_0x2ecd10=_0x26eb98[_0x439d7c],_0x26eb98[_0x439d7c]=_0x193c1a,_0x193c1a=null!=_0xa2bfd5(_0x425e61,_0x384d9c,_0x375214)?_0x439d7c:null,_0x26eb98[_0x439d7c]=_0x2ecd10),_0x193c1a;

};

});
var _0x3d35d1=/^(?:input|select|textarea|button)$/i,_0x143135=/^(?:a|area)$/i;
_0x23b4f2['fn']['extend']({
'prop':function(_0x2289d8,_0x187f87){
return _0x1a7790(this,_0x23b4f2['prop'],_0x2289d8,_0x187f87,0x1<arguments['length']);

},'removeProp':function(_0x4de1ef){
return this['each'](function(){
delete this[_0x23b4f2['propFix'][_0x4de1ef]||_0x4de1ef];

});

}
}),_0x23b4f2['extend']({
'prop':function(_0x5261d4,_0x3b7c58,_0xe534c){
var _0x3d34da,_0x1be91b,_0x440804=_0x5261d4['nodeType'];
if(0x3!==_0x440804&&0x8!==_0x440804&&0x2!==_0x440804)return 0x1===_0x440804&&_0x23b4f2['isXMLDoc'](_0x5261d4)||(_0x3b7c58=_0x23b4f2['propFix'][_0x3b7c58]||_0x3b7c58,_0x1be91b=_0x23b4f2['propHooks'][_0x3b7c58]),void 0x0!==_0xe534c?_0x1be91b&&'set'in _0x1be91b&&void 0x0!==(_0x3d34da=_0x1be91b['set'](_0x5261d4,_0xe534c,_0x3b7c58))?_0x3d34da:_0x5261d4[_0x3b7c58]=_0xe534c:_0x1be91b&&'get'in _0x1be91b&&null!==(_0x3d34da=_0x1be91b['get'](_0x5261d4,_0x3b7c58))?_0x3d34da:_0x5261d4[_0x3b7c58];

},'propHooks':{
'tabIndex':{
'get':function(_0x287679){
var _0x486ce9=_0x23b4f2['find']['attr'](_0x287679,'tabindex');
return _0x486ce9?parseInt(_0x486ce9,0xa):_0x3d35d1['test'](_0x287679['nodeName'])||_0x143135['test'](_0x287679['nodeName'])&&_0x287679['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x5b743b['optSelected']||(_0x23b4f2['propHooks']['selected']={
'get':function(_0x490d01){
return _0x490d01=_0x490d01['parentNode'],(_0x490d01&&_0x490d01['parentNode']&&_0x490d01['parentNode']['selectedIndex'],null);

},'set':function(_0x3491dd){
_0x3491dd=_0x3491dd['parentNode'],_0x3491dd&&(_0x3491dd['selectedIndex'],_0x3491dd['parentNode']&&_0x3491dd['parentNode']['selectedIndex']);

}
}),_0x23b4f2['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x23b4f2['propFix'][this['toLowerCase']()]=this;

}),_0x23b4f2['fn']['extend']({
'addClass':function(_0xe63a7e){
var _0xf9821e,_0x3b625d,_0xfde30b,_0x509e5c,_0x5ef39e,_0x4c07e9,_0xf6f627=0x0;
if(_0x23b4f2['isFunction'](_0xe63a7e))return this['each'](function(_0x98519){
_0x23b4f2(this)['addClass'](_0xe63a7e['call'](this,_0x98519,_0x20c51e(this)));

});
if('string'==typeof _0xe63a7e&&_0xe63a7e){
for(_0xf9821e=_0xe63a7e['match'](_0x5597dd)||[];
_0x3b625d=this[_0xf6f627++];
)if(_0x509e5c=_0x20c51e(_0x3b625d),_0xfde30b=0x1===_0x3b625d['nodeType']&&'\x20'+_0x2e7cb1(_0x509e5c)+'\x20'){
for(_0x4c07e9=0x0;
_0x5ef39e=_0xf9821e[_0x4c07e9++];
)0x0>_0xfde30b['indexOf']('\x20'+_0x5ef39e+'\x20')&&(_0xfde30b+=_0x5ef39e+'\x20');
_0xfde30b=_0x2e7cb1(_0xfde30b),_0x509e5c!==_0xfde30b&&_0x3b625d['setAttribute']('class',_0xfde30b);

}
}return this;

},'removeClass':function(_0x570088){
var _0x1f4398,_0x257d0b,_0x4a961d,_0x5787ee,_0x47a2a3,_0x598d51,_0x9d0844=0x0;
if(_0x23b4f2['isFunction'](_0x570088))return this['each'](function(_0x445b3f){
_0x23b4f2(this)['removeClass'](_0x570088['call'](this,_0x445b3f,_0x20c51e(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x570088&&_0x570088){
for(_0x1f4398=_0x570088['match'](_0x5597dd)||[];
_0x257d0b=this[_0x9d0844++];
)if(_0x5787ee=_0x20c51e(_0x257d0b),_0x4a961d=0x1===_0x257d0b['nodeType']&&'\x20'+_0x2e7cb1(_0x5787ee)+'\x20'){
for(_0x598d51=0x0;
_0x47a2a3=_0x1f4398[_0x598d51++];
)for(;
-0x1<_0x4a961d['indexOf']('\x20'+_0x47a2a3+'\x20');
)_0x4a961d=_0x4a961d['replace']('\x20'+_0x47a2a3+'\x20','\x20');
_0x4a961d=_0x2e7cb1(_0x4a961d),_0x5787ee!==_0x4a961d&&_0x257d0b['setAttribute']('class',_0x4a961d);

}
}return this;

},'toggleClass':function(_0x20cc57,_0x3254c2){
var _0x3f2cb3=typeof _0x20cc57;
return'boolean'==typeof _0x3254c2&&'string'===_0x3f2cb3?_0x3254c2?this['addClass'](_0x20cc57):this['removeClass'](_0x20cc57):_0x23b4f2['isFunction'](_0x20cc57)?this['each'](function(_0x111f68){
_0x23b4f2(this)['toggleClass'](_0x20cc57['call'](this,_0x111f68,_0x20c51e(this),_0x3254c2),_0x3254c2);

}):this['each'](function(){
var _0x4f99e0,_0x2016ab,_0x44141a,_0x588d86;
if('string'===_0x3f2cb3){
_0x2016ab=0x0,_0x44141a=_0x23b4f2(this);
for(_0x588d86=_0x20cc57['match'](_0x5597dd)||[];
_0x4f99e0=_0x588d86[_0x2016ab++];
)_0x44141a['hasClass'](_0x4f99e0)?_0x44141a['removeClass'](_0x4f99e0):_0x44141a['addClass'](_0x4f99e0);

}else void 0x0!==_0x20cc57&&'boolean'!==_0x3f2cb3||(_0x4f99e0=_0x20c51e(this),_0x4f99e0&&_0x212534['set'](this,'__className__',_0x4f99e0),this['setAttribute']&&this['setAttribute']('class',_0x4f99e0||!0x1===_0x20cc57?'':_0x212534['get'](this,'__className__')||''));

});

},'hasClass':function(_0x587409){
var _0x508cfd,_0x499f38=0x0;
for(_0x587409='\x20'+_0x587409+'\x20';
_0x508cfd=this[_0x499f38++];
)if(0x1===_0x508cfd['nodeType']&&-0x1<('\x20'+_0x2e7cb1(_0x20c51e(_0x508cfd))+'\x20')['indexOf'](_0x587409))return!0x0;
return!0x1;

}
});
var _0x19242f=/\r/g;
_0x23b4f2['fn']['extend']({
'val':function(_0x5e1003){
var _0xf4836c,_0x566c03,_0x51ad65,_0xdb12ff=this[0x0];
if(arguments['length'])return _0x51ad65=_0x23b4f2['isFunction'](_0x5e1003),this['each'](function(_0xe0a68e){
var _0x43b007;
0x1===this['nodeType']&&(_0x43b007=_0x51ad65?_0x5e1003['call'](this,_0xe0a68e,_0x23b4f2(this)['val']()):_0x5e1003,null==_0x43b007?_0x43b007='':'number'==typeof _0x43b007?_0x43b007+='':Array['isArray'](_0x43b007)&&(_0x43b007=_0x23b4f2['map'](_0x43b007,function(_0x26115c){
return null==_0x26115c?'':_0x26115c+'';

})),_0xf4836c=_0x23b4f2['valHooks'][this['type']]||_0x23b4f2['valHooks'][this['nodeName']['toLowerCase']()],_0xf4836c&&'set'in _0xf4836c&&void 0x0!==_0xf4836c['set'](this,_0x43b007,'value')||(this['value']=_0x43b007));

});
if(_0xdb12ff)return _0xf4836c=_0x23b4f2['valHooks'][_0xdb12ff['type']]||_0x23b4f2['valHooks'][_0xdb12ff['nodeName']['toLowerCase']()],_0xf4836c&&'get'in _0xf4836c&&void 0x0!==(_0x566c03=_0xf4836c['get'](_0xdb12ff,'value'))?_0x566c03:(_0x566c03=_0xdb12ff['value'],'string'==typeof _0x566c03?_0x566c03['replace'](_0x19242f,''):null==_0x566c03?'':_0x566c03);

}
}),_0x23b4f2['extend']({
'valHooks':{
'option':{
'get':function(_0x1816bc){
var _0x5cda71=_0x23b4f2['find']['attr'](_0x1816bc,'value');
return null!=_0x5cda71?_0x5cda71:_0x2e7cb1(_0x23b4f2['text'](_0x1816bc));

}
},'select':{
'get':function(_0x2a4133){
var _0xad411d,_0x2e7c3e,_0x2868c9=_0x2a4133['options'],_0x65fb5b=_0x2a4133['selectedIndex'],_0x3b1f8d='select-one'===_0x2a4133['type'],_0x5bd217=_0x3b1f8d?null:[],_0x3f11fa=_0x3b1f8d?_0x65fb5b+0x1:_0x2868c9['length'];
for(_0x2e7c3e=0x0>_0x65fb5b?_0x3f11fa:_0x3b1f8d?_0x65fb5b:0x0;
_0x2e7c3e<_0x3f11fa;
_0x2e7c3e++)if(_0xad411d=_0x2868c9[_0x2e7c3e],(_0xad411d['selected']||_0x2e7c3e===_0x65fb5b)&&!_0xad411d['disabled']&&(!_0xad411d['parentNode']['disabled']||!_0x1ee65b(_0xad411d['parentNode'],'optgroup'))){
if(_0x2a4133=_0x23b4f2(_0xad411d)['val'](),_0x3b1f8d)return _0x2a4133;
_0x5bd217['push'](_0x2a4133);

}return _0x5bd217;

},'set':function(_0x349214,_0x3b464f){
for(var _0x46665f,_0x5f54c1,_0x191eba=_0x349214['options'],_0x54aed9=_0x23b4f2['makeArray'](_0x3b464f),_0x1f6406=_0x191eba['length'];
_0x1f6406--;
)_0x5f54c1=_0x191eba[_0x1f6406],(_0x5f54c1['selected']=-0x1<_0x23b4f2['inArray'](_0x23b4f2['valHooks']['option']['get'](_0x5f54c1),_0x54aed9))&&(_0x46665f=!0x0);
return _0x46665f||(_0x349214['selectedIndex']=-0x1),_0x54aed9;

}
}
}
}),_0x23b4f2['each'](['radio','checkbox'],function(){
_0x23b4f2['valHooks'][this]={
'set':function(_0x4f82b5,_0x49ec8e){
if(Array['isArray'](_0x49ec8e))return _0x4f82b5['checked']=-0x1<_0x23b4f2['inArray'](_0x23b4f2(_0x4f82b5)['val'](),_0x49ec8e);

}
},_0x5b743b['checkOn']||(_0x23b4f2['valHooks'][this]['get']=function(_0x3ebd4a){
return null===_0x3ebd4a['getAttribute']('value')?'on':_0x3ebd4a['value'];

});

});
var _0x471f1a=/^(?:focusinfocus|focusoutblur)$/;
_0x23b4f2['extend'](_0x23b4f2['event'],{
'trigger':function(_0x14892a,_0x64b550,_0x229568,_0xb7689f){
var _0x38a76d,_0x59aa06,_0x395daf,_0x3f15d4,_0x9d5e01,_0x3e0b5d,_0x2884f9,_0x485a2c=[_0x229568||_0x56b290],_0x368a98=_0x581b0b['call'](_0x14892a,'type')?_0x14892a['type']:_0x14892a;
_0x38a76d=_0x581b0b['call'](_0x14892a,'namespace')?_0x14892a['namespace']['split']('.'):[];
if(_0x59aa06=_0x395daf=_0x229568=_0x229568||_0x56b290,0x3!==_0x229568['nodeType']&&0x8!==_0x229568['nodeType']&&!_0x471f1a['test'](_0x368a98+_0x23b4f2['event']['triggered'])&&(-0x1<_0x368a98['indexOf']('.')&&(_0x38a76d=_0x368a98['split']('.'),_0x368a98=_0x38a76d['shift'](),_0x38a76d['sort']()),_0x9d5e01=0x0>_0x368a98['indexOf'](':')&&'on'+_0x368a98,_0x14892a=_0x14892a[_0x23b4f2['expando']]?_0x14892a:new _0x23b4f2['Event'](_0x368a98,'object'==typeof _0x14892a&&_0x14892a),_0x14892a['isTrigger']=_0xb7689f?0x2:0x3,_0x14892a['namespace']=_0x38a76d['join']('.'),_0x14892a['rnamespace']=_0x14892a['namespace']?RegExp('(^|\x5c.)'+_0x38a76d['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x14892a['result']=void 0x0,_0x14892a['target']||(_0x14892a['target']=_0x229568),_0x64b550=null==_0x64b550?[_0x14892a]:_0x23b4f2['makeArray'](_0x64b550,[_0x14892a]),_0x2884f9=_0x23b4f2['event']['special'][_0x368a98]||{

},_0xb7689f||!_0x2884f9['trigger']||!0x1!==_0x2884f9['trigger']['apply'](_0x229568,_0x64b550))){
if(!_0xb7689f&&!_0x2884f9['noBubble']&&!_0x23b4f2['isWindow'](_0x229568)){
_0x3f15d4=_0x2884f9['delegateType']||_0x368a98;
for(_0x471f1a['test'](_0x3f15d4+_0x368a98)||(_0x59aa06=_0x59aa06['parentNode']);
_0x59aa06;
_0x59aa06=_0x59aa06['parentNode'])_0x485a2c['push'](_0x59aa06),_0x395daf=_0x59aa06;
_0x395daf===(_0x229568['ownerDocument']||_0x56b290)&&_0x485a2c['push'](_0x395daf['defaultView']||_0x395daf['parentWindow']||_0x2cddb4);

}for(_0x38a76d=0x0;
(_0x59aa06=_0x485a2c[_0x38a76d++])&&!_0x14892a['isPropagationStopped']();
)_0x14892a['type']=0x1<_0x38a76d?_0x3f15d4:_0x2884f9['bindType']||_0x368a98,(_0x3e0b5d=(_0x212534['get'](_0x59aa06,'events')||{

})[_0x14892a['type']]&&_0x212534['get'](_0x59aa06,'handle'))&&_0x3e0b5d['apply'](_0x59aa06,_0x64b550),(_0x3e0b5d=_0x9d5e01&&_0x59aa06[_0x9d5e01])&&_0x3e0b5d['apply']&&_0x1ccd2b(_0x59aa06)&&(_0x14892a['result']=_0x3e0b5d['apply'](_0x59aa06,_0x64b550),!0x1===_0x14892a['result']&&_0x14892a['preventDefault']());
return _0x14892a['type']=_0x368a98,_0xb7689f||_0x14892a['isDefaultPrevented']()||_0x2884f9['_default']&&!0x1!==_0x2884f9['_default']['apply'](_0x485a2c['pop'](),_0x64b550)||!_0x1ccd2b(_0x229568)||_0x9d5e01&&_0x23b4f2['isFunction'](_0x229568[_0x368a98])&&!_0x23b4f2['isWindow'](_0x229568)&&(_0x395daf=_0x229568[_0x9d5e01],_0x395daf&&(_0x229568[_0x9d5e01]=null),_0x23b4f2['event']['triggered']=_0x368a98,_0x229568[_0x368a98](),_0x23b4f2['event']['triggered']=void 0x0,_0x395daf&&(_0x229568[_0x9d5e01]=_0x395daf)),_0x14892a['result'];

}
},'simulate':function(_0x413871,_0x82dbea,_0x34740a){
_0x413871=_0x23b4f2['extend'](new _0x23b4f2['Event'](),_0x34740a,{
'type':_0x413871,'isSimulated':!0x0
}),_0x23b4f2['event']['trigger'](_0x413871,null,_0x82dbea);

}
}),_0x23b4f2['fn']['extend']({
'trigger':function(_0x55dfe8,_0x16bde5){
return this['each'](function(){
_0x23b4f2['event']['trigger'](_0x55dfe8,_0x16bde5,this);

});

},'triggerHandler':function(_0x70a789,_0x4ee4bd){
var _0x345672=this[0x0];
if(_0x345672)return _0x23b4f2['event']['trigger'](_0x70a789,_0x4ee4bd,_0x345672,!0x0);

}
}),_0x23b4f2['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x32fbcc,_0x244032){
_0x23b4f2['fn'][_0x244032]=function(_0x57fd93,_0x4d3e98){
return 0x0<arguments['length']?this['on'](_0x244032,null,_0x57fd93,_0x4d3e98):this['trigger'](_0x244032);

};

}),_0x23b4f2['fn']['extend']({
'hover':function(_0x22c73b,_0x46ff3a){
return this['mouseenter'](_0x22c73b)['mouseleave'](_0x46ff3a||_0x22c73b);

}
}),_0x5b743b['focusin']='onfocusin'in _0x2cddb4,_0x5b743b['focusin']||_0x23b4f2['each']({
'focus':'focusin','blur':'focusout'
},function(_0x30c5e3,_0x4617ba){
var _0x492265=function(_0x4d3861){
_0x23b4f2['event']['simulate'](_0x4617ba,_0x4d3861['target'],_0x23b4f2['event']['fix'](_0x4d3861));

};
_0x23b4f2['event']['special'][_0x4617ba]={
'setup':function(){
var _0x1c30f0=this['ownerDocument']||this,_0x5f27d9=_0x212534['access'](_0x1c30f0,_0x4617ba);
_0x5f27d9||_0x1c30f0['addEventListener'](_0x30c5e3,_0x492265,!0x0),_0x212534['access'](_0x1c30f0,_0x4617ba,(_0x5f27d9||0x0)+0x1);

},'teardown':function(){
var _0x187915=this['ownerDocument']||this,_0x59cc55=_0x212534['access'](_0x187915,_0x4617ba)-0x1;
_0x59cc55?_0x212534['access'](_0x187915,_0x4617ba,_0x59cc55):(_0x187915['removeEventListener'](_0x30c5e3,_0x492265,!0x0),_0x212534['remove'](_0x187915,_0x4617ba));

}
};

});
var _0x2c36c9=_0x2cddb4['location'],_0x7d8067=_0x23b4f2['now'](),_0x1906dd=/\?/;
_0x23b4f2['parseXML']=function(_0x2fb675){
var _0x26fbd4;
if(!_0x2fb675||'string'!=typeof _0x2fb675)return null;
try{
_0x26fbd4=new _0x2cddb4['DOMParser']()['parseFromString'](_0x2fb675,'text/xml');

}catch(_0x3ba666){
_0x26fbd4=void 0x0;

}return _0x26fbd4&&!_0x26fbd4['getElementsByTagName']('parsererror')['length']||_0x23b4f2['error']('Invalid\x20XML:\x20'+_0x2fb675),_0x26fbd4;

};
var _0x5d3a6f=/\[\]$/,_0x38d399=/\r?\n/g,_0x319b8c=/^(?:submit|button|image|reset|file)$/i,_0x4508cc=/^(?:input|select|textarea|keygen)/i;
_0x23b4f2['param']=function(_0x21107a,_0x580d78){
var _0x3b85df,_0x111147=[],_0x5c554c=function(_0x5e9731,_0xaf6bbe){
var _0x14c9f1=_0x23b4f2['isFunction'](_0xaf6bbe)?_0xaf6bbe():_0xaf6bbe;
_0x111147[_0x111147['length']]=encodeURIComponent(_0x5e9731)+'='+encodeURIComponent(null==_0x14c9f1?'':_0x14c9f1);

};
if(Array['isArray'](_0x21107a)||_0x21107a['jquery']&&!_0x23b4f2['isPlainObject'](_0x21107a))_0x23b4f2['each'](_0x21107a,function(){
_0x5c554c(this['name'],this['value']);

});
else{
for(_0x3b85df in _0x21107a)_0x51ef45(_0x3b85df,_0x21107a[_0x3b85df],_0x580d78,_0x5c554c);

}return _0x111147['join']('&');

},_0x23b4f2['fn']['extend']({
'serialize':function(){
return _0x23b4f2['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x15400e=_0x23b4f2['prop'](this,'elements');
return _0x15400e?_0x23b4f2['makeArray'](_0x15400e):this;

})['filter'](function(){
var _0x2ecfb1=this['type'];
return this['name']&&!_0x23b4f2(this)['is'](':disabled')&&_0x4508cc['test'](this['nodeName'])&&!_0x319b8c['test'](_0x2ecfb1)&&(this['checked']||!_0xb5b382['test'](_0x2ecfb1));

})['map'](function(_0x15d0a0,_0x20082b){
var _0x2f6741=_0x23b4f2(this)['val']();
return null==_0x2f6741?null:Array['isArray'](_0x2f6741)?_0x23b4f2['map'](_0x2f6741,function(_0x22ca5d){
return{
'name':_0x20082b['name'],'value':_0x22ca5d['replace'](_0x38d399,'\x0d\x0a')
};

}):{
'name':_0x20082b['name'],'value':_0x2f6741['replace'](_0x38d399,'\x0d\x0a')
};

})['get']();

}
});
var _0x278c73=/%20/g,_0x56f514=/#.*$/,_0xc3174d=/([?&])_=[^&]*/,_0x29dc95=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x1ab558=/^(?:GET|HEAD)$/,_0xf2d56f=/^\/\//,_0x4859df={

},_0x2c554d={

},_0x4c5b83='*/'['concat']('*'),_0xdb3604=_0x56b290['createElement']('a');
_0xdb3604['href']=_0x2c36c9['href'],_0x23b4f2['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x2c36c9['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x2c36c9['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x4c5b83,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x23b4f2['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x43a6d8,_0x116178){
return _0x116178?_0x337b70(_0x337b70(_0x43a6d8,_0x23b4f2['ajaxSettings']),_0x116178):_0x337b70(_0x23b4f2['ajaxSettings'],_0x43a6d8);

},'ajaxPrefilter':_0x637de1(_0x4859df),'ajaxTransport':_0x637de1(_0x2c554d),'ajax':function(_0x31f1c6,_0x885308){
function _0x4ffef3(_0x5a8969,_0x2411c6,_0x3a1050,_0x30ce5f){
var _0x42556b,_0x196d01,_0x4d2a09,_0x261972,_0x109339=_0x2411c6;
if(!_0x5d70f3){
_0x5d70f3=!0x0,_0x20533f&&_0x2cddb4['clearTimeout'](_0x20533f),_0x3288a1=void 0x0,_0x581a62=_0x30ce5f||'',_0x270e02['readyState']=0x0<_0x5a8969?0x4:0x0,_0x30ce5f=0xc8<=_0x5a8969&&0x12c>_0x5a8969||0x130===_0x5a8969;
if(_0x3a1050){
_0x4d2a09=_0x2f325e;
for(var _0x5bceb4=_0x270e02,_0x22e327,_0x5d8d3c,_0x5cfcf8,_0x5d0e62,_0x36131e=_0x4d2a09['contents'],_0x2a3cf4=_0x4d2a09['dataTypes'];
'*'===_0x2a3cf4[0x0];
)_0x2a3cf4['shift'](),void 0x0===_0x22e327&&(_0x22e327=_0x4d2a09['mimeType']||_0x5bceb4['getResponseHeader']('Content-Type'));
if(_0x22e327){
for(_0x5d8d3c in _0x36131e)if(_0x36131e[_0x5d8d3c]&&_0x36131e[_0x5d8d3c]['test'](_0x22e327)){
_0x2a3cf4['unshift'](_0x5d8d3c);
break;

}
}if(_0x2a3cf4[0x0]in _0x3a1050)_0x5cfcf8=_0x2a3cf4[0x0];
else{
for(_0x5d8d3c in _0x3a1050){
if(!_0x2a3cf4[0x0]||_0x4d2a09['converters'][_0x5d8d3c+'\x20'+_0x2a3cf4[0x0]]){
_0x5cfcf8=_0x5d8d3c;
break;

}_0x5d0e62||(_0x5d0e62=_0x5d8d3c);

}_0x5cfcf8=_0x5cfcf8||_0x5d0e62;

}_0x4d2a09=_0x3a1050=_0x5cfcf8?(_0x5cfcf8!==_0x2a3cf4[0x0]&&_0x2a3cf4['unshift'](_0x5cfcf8),_0x3a1050[_0x5cfcf8]):void 0x0;

}var _0xe9cbd6;
_0x47486a:{
_0x3a1050=_0x2f325e,_0x22e327=_0x4d2a09,_0x5d8d3c=_0x270e02,_0x5cfcf8=_0x30ce5f;
var _0x2de14c,_0x2ad293,_0x404517;
_0x4d2a09={

},_0x5bceb4=_0x3a1050['dataTypes']['slice']();
if(_0x5bceb4[0x1]){
for(_0x2de14c in _0x3a1050['converters'])_0x4d2a09[_0x2de14c['toLowerCase']()]=_0x3a1050['converters'][_0x2de14c];

}for(_0x5d0e62=_0x5bceb4['shift']();
_0x5d0e62;
)if(_0x3a1050['responseFields'][_0x5d0e62]&&(_0x5d8d3c[_0x3a1050['responseFields'][_0x5d0e62]]=_0x22e327),!_0x404517&&_0x5cfcf8&&_0x3a1050['dataFilter']&&(_0x22e327=_0x3a1050['dataFilter'](_0x22e327,_0x3a1050['dataType'])),_0x404517=_0x5d0e62,_0x5d0e62=_0x5bceb4['shift']()){
if('*'===_0x5d0e62)_0x5d0e62=_0x404517;
else{
if('*'!==_0x404517&&_0x404517!==_0x5d0e62){
if(_0x2de14c=_0x4d2a09[_0x404517+'\x20'+_0x5d0e62]||_0x4d2a09['*\x20'+_0x5d0e62],!_0x2de14c){
for(_0xe9cbd6 in _0x4d2a09)if(_0x2ad293=_0xe9cbd6['split']('\x20'),_0x2ad293[0x1]===_0x5d0e62&&(_0x2de14c=_0x4d2a09[_0x404517+'\x20'+_0x2ad293[0x0]]||_0x4d2a09['*\x20'+_0x2ad293[0x0]])){
!0x0===_0x2de14c?_0x2de14c=_0x4d2a09[_0xe9cbd6]:!0x0!==_0x4d2a09[_0xe9cbd6]&&(_0x5d0e62=_0x2ad293[0x0],_0x5bceb4['unshift'](_0x2ad293[0x1]));
break;

}
}if(!0x0!==_0x2de14c){
if(_0x2de14c&&_0x3a1050['throws'])_0x22e327=_0x2de14c(_0x22e327);
else try{
_0x22e327=_0x2de14c(_0x22e327);

}catch(_0x3b3303){
_0xe9cbd6={
'state':'parsererror','error':_0x2de14c?_0x3b3303:'No\x20conversion\x20from\x20'+_0x404517+'\x20to\x20'+_0x5d0e62
};
break _0x47486a;

}
}
}
}
}_0xe9cbd6={
'state':'success','data':_0x22e327
};

}_0x4d2a09=_0xe9cbd6,_0x30ce5f?(_0x2f325e['ifModified']&&(_0x261972=_0x270e02['getResponseHeader']('Last-Modified'),_0x261972&&(_0x23b4f2['lastModified'][_0x2077a5]=_0x261972),_0x261972=_0x270e02['getResponseHeader']('etag'),_0x261972&&(_0x23b4f2['etag'][_0x2077a5]=_0x261972)),0xcc===_0x5a8969||'HEAD'===_0x2f325e['type']?_0x109339='nocontent':0x130===_0x5a8969?_0x109339='notmodified':(_0x109339=_0x4d2a09['state'],_0x42556b=_0x4d2a09['data'],_0x196d01=_0x4d2a09['error'],_0x30ce5f=!_0x196d01)):(_0x196d01=_0x109339,!_0x5a8969&&_0x109339||(_0x109339='error',0x0>_0x5a8969&&(_0x5a8969=0x0))),_0x270e02['status']=_0x5a8969,_0x270e02['statusText']=(_0x2411c6||_0x109339)+'',_0x30ce5f?_0x3c279f['resolveWith'](_0x1d9a62,[_0x42556b,_0x109339,_0x270e02]):_0x3c279f['rejectWith'](_0x1d9a62,[_0x270e02,_0x109339,_0x196d01]),_0x270e02['statusCode'](_0x31cb16),_0x31cb16=void 0x0,_0x21dc00&&_0x35ce5f['trigger'](_0x30ce5f?'ajaxSuccess':'ajaxError',[_0x270e02,_0x2f325e,_0x30ce5f?_0x42556b:_0x196d01]),_0x153afa['fireWith'](_0x1d9a62,[_0x270e02,_0x109339]),_0x21dc00&&(_0x35ce5f['trigger']('ajaxComplete',[_0x270e02,_0x2f325e]),--_0x23b4f2['active']||_0x23b4f2['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x31f1c6&&(_0x885308=_0x31f1c6,_0x31f1c6=void 0x0),_0x885308=_0x885308||{

};
var _0x3288a1,_0x2077a5,_0x581a62,_0x44546a,_0x20533f,_0x3c1fb7,_0x5d70f3,_0x21dc00,_0xcd98e9,_0x563157,_0x2f325e=_0x23b4f2['ajaxSetup']({

},_0x885308),_0x1d9a62=_0x2f325e['context']||_0x2f325e,_0x35ce5f=_0x2f325e['context']&&(_0x1d9a62['nodeType']||_0x1d9a62['jquery'])?_0x23b4f2(_0x1d9a62):_0x23b4f2['event'],_0x3c279f=_0x23b4f2['Deferred'](),_0x153afa=_0x23b4f2['Callbacks']('once\x20memory'),_0x31cb16=_0x2f325e['statusCode']||{

},_0x22d364={

},_0x2c8d1a={

},_0x2d68fc='canceled',_0x270e02={
'readyState':0x0,'getResponseHeader':function(_0x31006c){
var _0x6eec0d;
if(_0x5d70f3){
if(!_0x44546a){
for(_0x44546a={

};
_0x6eec0d=_0x29dc95['exec'](_0x581a62);
)_0x44546a[_0x6eec0d[0x1]['toLowerCase']()]=_0x6eec0d[0x2];

}_0x6eec0d=_0x44546a[_0x31006c['toLowerCase']()];

}return null==_0x6eec0d?null:_0x6eec0d;

},'getAllResponseHeaders':function(){
return _0x5d70f3?_0x581a62:null;

},'setRequestHeader':function(_0x572282,_0x2bc212){
return null==_0x5d70f3&&(_0x572282=_0x2c8d1a[_0x572282['toLowerCase']()]=_0x2c8d1a[_0x572282['toLowerCase']()]||_0x572282,_0x22d364[_0x572282]=_0x2bc212),this;

},'overrideMimeType':function(_0x2765dc){
return null==_0x5d70f3&&(_0x2f325e['mimeType']=_0x2765dc),this;

},'statusCode':function(_0x382ffc){
var _0x1f6011;
if(_0x382ffc){
if(_0x5d70f3)_0x270e02['always'](_0x382ffc[_0x270e02['status']]);
else{
for(_0x1f6011 in _0x382ffc)_0x31cb16[_0x1f6011]=[_0x31cb16[_0x1f6011],_0x382ffc[_0x1f6011]];

}
}return this;

},'abort':function(_0x4df9fd){
return _0x4df9fd=_0x4df9fd||_0x2d68fc,(_0x3288a1&&_0x3288a1['abort'](_0x4df9fd),_0x4ffef3(0x0,_0x4df9fd),this);

}
};
if(_0x3c279f['promise'](_0x270e02),_0x2f325e['url']=((_0x31f1c6||_0x2f325e['url']||_0x2c36c9['href'])+'')['replace'](_0xf2d56f,_0x2c36c9['protocol']+'//'),_0x2f325e['type']=_0x885308['method']||_0x885308['type']||_0x2f325e['method']||_0x2f325e['type'],_0x2f325e['dataTypes']=(_0x2f325e['dataType']||'*')['toLowerCase']()['match'](_0x5597dd)||[''],null==_0x2f325e['crossDomain']){
_0x3c1fb7=_0x56b290['createElement']('a');
try{
_0x3c1fb7['href']=_0x2f325e['url'],_0x3c1fb7['href']=_0x3c1fb7['href'],_0x2f325e['crossDomain']=_0xdb3604['protocol']+'//'+_0xdb3604['host']!=_0x3c1fb7['protocol']+'//'+_0x3c1fb7['host'];

}catch(_0x93ab45){
_0x2f325e['crossDomain']=!0x0;

}
}if(_0x2f325e['data']&&_0x2f325e['processData']&&'string'!=typeof _0x2f325e['data']&&(_0x2f325e['data']=_0x23b4f2['param'](_0x2f325e['data'],_0x2f325e['traditional'])),_0xbcde35(_0x4859df,_0x2f325e,_0x885308,_0x270e02),_0x5d70f3)return _0x270e02;
(_0x21dc00=_0x23b4f2['event']&&_0x2f325e['global'])&&0x0===_0x23b4f2['active']++&&_0x23b4f2['event']['trigger']('ajaxStart'),_0x2f325e['type']=_0x2f325e['type']['toUpperCase'](),_0x2f325e['hasContent']=!_0x1ab558['test'](_0x2f325e['type']),_0x2077a5=_0x2f325e['url']['replace'](_0x56f514,''),_0x2f325e['hasContent']?_0x2f325e['data']&&_0x2f325e['processData']&&0x0===(_0x2f325e['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x2f325e['data']=_0x2f325e['data']['replace'](_0x278c73,'+')):(_0x563157=_0x2f325e['url']['slice'](_0x2077a5['length']),_0x2f325e['data']&&(_0x2077a5+=(_0x1906dd['test'](_0x2077a5)?'&':'?')+_0x2f325e['data'],delete _0x2f325e['data']),!0x1===_0x2f325e['cache']&&(_0x2077a5=_0x2077a5['replace'](_0xc3174d,'$1'),_0x563157=(_0x1906dd['test'](_0x2077a5)?'&':'?')+'_='+_0x7d8067++ +_0x563157),_0x2f325e['url']=_0x2077a5+_0x563157),_0x2f325e['ifModified']&&(_0x23b4f2['lastModified'][_0x2077a5]&&_0x270e02['setRequestHeader']('If-Modified-Since',_0x23b4f2['lastModified'][_0x2077a5]),_0x23b4f2['etag'][_0x2077a5]&&_0x270e02['setRequestHeader']('If-None-Match',_0x23b4f2['etag'][_0x2077a5])),(_0x2f325e['data']&&_0x2f325e['hasContent']&&!0x1!==_0x2f325e['contentType']||_0x885308['contentType'])&&_0x270e02['setRequestHeader']('Content-Type',_0x2f325e['contentType']),_0x270e02['setRequestHeader']('Accept',_0x2f325e['dataTypes'][0x0]&&_0x2f325e['accepts'][_0x2f325e['dataTypes'][0x0]]?_0x2f325e['accepts'][_0x2f325e['dataTypes'][0x0]]+('*'!==_0x2f325e['dataTypes'][0x0]?',\x20'+_0x4c5b83+';
\x20q=0.01':''):_0x2f325e['accepts']['*']);
for(_0xcd98e9 in _0x2f325e['headers'])_0x270e02['setRequestHeader'](_0xcd98e9,_0x2f325e['headers'][_0xcd98e9]);
if(_0x2f325e['beforeSend']&&(!0x1===_0x2f325e['beforeSend']['call'](_0x1d9a62,_0x270e02,_0x2f325e)||_0x5d70f3))return _0x270e02['abort']();
if(_0x2d68fc='abort',_0x153afa['add'](_0x2f325e['complete']),_0x270e02['done'](_0x2f325e['success']),_0x270e02['fail'](_0x2f325e['error']),_0x3288a1=_0xbcde35(_0x2c554d,_0x2f325e,_0x885308,_0x270e02)){
if(_0x270e02['readyState']=0x1,_0x21dc00&&_0x35ce5f['trigger']('ajaxSend',[_0x270e02,_0x2f325e]),_0x5d70f3)return _0x270e02;
_0x2f325e['async']&&0x0<_0x2f325e['timeout']&&(_0x20533f=_0x2cddb4['setTimeout'](function(){
_0x270e02['abort']('timeout');

},_0x2f325e['timeout']));
try{
_0x5d70f3=!0x1,_0x3288a1['send'](_0x22d364,_0x4ffef3);

}catch(_0x166c87){
if(_0x5d70f3)throw _0x166c87;
_0x4ffef3(-0x1,_0x166c87);

}
}else _0x4ffef3(-0x1,'No\x20Transport');
return _0x270e02;

},'getJSON':function(_0x5659df,_0x490051,_0x1e2d02){
return _0x23b4f2['get'](_0x5659df,_0x490051,_0x1e2d02,'json');

},'getScript':function(_0x5cfcc8,_0xf6d28f){
return _0x23b4f2['get'](_0x5cfcc8,void 0x0,_0xf6d28f,'script');

}
}),_0x23b4f2['each'](['get','post'],function(_0x36407b,_0x3b1eaa){
_0x23b4f2[_0x3b1eaa]=function(_0x329e6a,_0x507e3e,_0x787cfa,_0x52a45e){
return _0x23b4f2['isFunction'](_0x507e3e)&&(_0x52a45e=_0x52a45e||_0x787cfa,_0x787cfa=_0x507e3e,_0x507e3e=void 0x0),_0x23b4f2['ajax'](_0x23b4f2['extend']({
'url':_0x329e6a,'type':_0x3b1eaa,'dataType':_0x52a45e,'data':_0x507e3e,'success':_0x787cfa
},_0x23b4f2['isPlainObject'](_0x329e6a)&&_0x329e6a));

};

}),_0x23b4f2['_evalUrl']=function(_0x3f2cf4){
return _0x23b4f2['ajax']({
'url':_0x3f2cf4,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x23b4f2['fn']['extend']({
'wrapAll':function(_0x15b112){
var _0x55dfd2;
return this[0x0]&&(_0x23b4f2['isFunction'](_0x15b112)&&(_0x15b112=_0x15b112['call'](this[0x0])),_0x55dfd2=_0x23b4f2(_0x15b112,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x55dfd2['insertBefore'](this[0x0]),_0x55dfd2['map'](function(){
for(var _0x1b00cf=this;
_0x1b00cf['firstElementChild'];
)_0x1b00cf=_0x1b00cf['firstElementChild'];
return _0x1b00cf;

})['append'](this)),this;

},'wrapInner':function(_0xf38494){
return _0x23b4f2['isFunction'](_0xf38494)?this['each'](function(_0x1197e6){
_0x23b4f2(this)['wrapInner'](_0xf38494['call'](this,_0x1197e6));

}):this['each'](function(){
var _0x5c9b82=_0x23b4f2(this),_0x1e8bf7=_0x5c9b82['contents']();
_0x1e8bf7['length']?_0x1e8bf7['wrapAll'](_0xf38494):_0x5c9b82['append'](_0xf38494);

});

},'wrap':function(_0x26d0dc){
var _0x2bcde6=_0x23b4f2['isFunction'](_0x26d0dc);
return this['each'](function(_0x5579be){
_0x23b4f2(this)['wrapAll'](_0x2bcde6?_0x26d0dc['call'](this,_0x5579be):_0x26d0dc);

});

},'unwrap':function(_0x436bfa){
return this['parent'](_0x436bfa)['not']('body')['each'](function(){
_0x23b4f2(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x23b4f2['expr']['pseudos']['hidden']=function(_0x47297f){
return!_0x23b4f2['expr']['pseudos']['visible'](_0x47297f);

},_0x23b4f2['expr']['pseudos']['visible']=function(_0xcc6289){
return!(!_0xcc6289['offsetWidth']&&!_0xcc6289['offsetHeight']&&!_0xcc6289['getClientRects']()['length']);

},_0x23b4f2['ajaxSettings']['xhr']=function(){
try{
return new _0x2cddb4['XMLHttpRequest']();

}catch(_0x16139b){

}
};
var _0x2a1c0e={
'0':0xc8,0x4c7:0xcc
},_0x3fad9c=_0x23b4f2['ajaxSettings']['xhr']();
_0x5b743b['cors']=!!_0x3fad9c&&'withCredentials'in _0x3fad9c,_0x5b743b['ajax']=_0x3fad9c=!!_0x3fad9c,_0x23b4f2['ajaxTransport'](function(_0x596ea7){
var _0x4cfe06,_0x55d27e;
if(_0x5b743b['cors']||_0x3fad9c&&!_0x596ea7['crossDomain'])return{
'send':function(_0x54c191,_0x433ad0){
var _0x28b950,_0x126bc4=_0x596ea7['xhr']();
if(_0x126bc4['open'](_0x596ea7['type'],_0x596ea7['url'],_0x596ea7['async'],_0x596ea7['username'],_0x596ea7['password']),_0x596ea7['xhrFields']){
for(_0x28b950 in _0x596ea7['xhrFields'])_0x126bc4[_0x28b950]=_0x596ea7['xhrFields'][_0x28b950];

}_0x596ea7['mimeType']&&_0x126bc4['overrideMimeType']&&_0x126bc4['overrideMimeType'](_0x596ea7['mimeType']),_0x596ea7['crossDomain']||_0x54c191['X-Requested-With']||(_0x54c191['X-Requested-With']='XMLHttpRequest');
for(_0x28b950 in _0x54c191)_0x126bc4['setRequestHeader'](_0x28b950,_0x54c191[_0x28b950]);
_0x4cfe06=function(_0x199912){
return function(){
_0x4cfe06&&(_0x4cfe06=_0x55d27e=_0x126bc4['onload']=_0x126bc4['onerror']=_0x126bc4['onabort']=_0x126bc4['onreadystatechange']=null,'abort'===_0x199912?_0x126bc4['abort']():'error'===_0x199912?'number'!=typeof _0x126bc4['status']?_0x433ad0(0x0,'error'):_0x433ad0(_0x126bc4['status'],_0x126bc4['statusText']):_0x433ad0(_0x2a1c0e[_0x126bc4['status']]||_0x126bc4['status'],_0x126bc4['statusText'],'text'!==(_0x126bc4['responseType']||'text')||'string'!=typeof _0x126bc4['responseText']?{
'binary':_0x126bc4['response']
}:{
'text':_0x126bc4['responseText']
},_0x126bc4['getAllResponseHeaders']()));

};

},_0x126bc4['onload']=_0x4cfe06(),_0x55d27e=_0x126bc4['onerror']=_0x4cfe06('error'),void 0x0!==_0x126bc4['onabort']?_0x126bc4['onabort']=_0x55d27e:_0x126bc4['onreadystatechange']=function(){
0x4===_0x126bc4['readyState']&&_0x2cddb4['setTimeout'](function(){
_0x4cfe06&&_0x55d27e();

});

},_0x4cfe06=_0x4cfe06('abort');
try{
_0x126bc4['send'](_0x596ea7['hasContent']&&_0x596ea7['data']||null);

}catch(_0x20ca12){
if(_0x4cfe06)throw _0x20ca12;

}
},'abort':function(){
_0x4cfe06&&_0x4cfe06();

}
};

}),_0x23b4f2['ajaxPrefilter'](function(_0x52e124){
_0x52e124['crossDomain']&&(_0x52e124['contents']['script']=!0x1);

}),_0x23b4f2['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x207666){
return _0x23b4f2['globalEval'](_0x207666),_0x207666;

}
}
}),_0x23b4f2['ajaxPrefilter']('script',function(_0x4c8f6f){
void 0x0===_0x4c8f6f['cache']&&(_0x4c8f6f['cache']=!0x1),_0x4c8f6f['crossDomain']&&(_0x4c8f6f['type']='GET');

}),_0x23b4f2['ajaxTransport']('script',function(_0x339ec1){
if(_0x339ec1['crossDomain']){
var _0x907093,_0x1c16dc;
return{
'send':function(_0x4ad7d7,_0x2ee874){
_0x907093=_0x23b4f2('<script>')['prop']({
'charset':_0x339ec1['scriptCharset'],'src':_0x339ec1['url']
})['on']('load\x20error',_0x1c16dc=function(_0x57b670){
_0x907093['remove'](),_0x1c16dc=null,_0x57b670&&_0x2ee874('error'===_0x57b670['type']?0x194:0xc8,_0x57b670['type']);

}),_0x56b290['head']['appendChild'](_0x907093[0x0]);

},'abort':function(){
_0x1c16dc&&_0x1c16dc();

}
};

}
});
var _0x1b92f1=[],_0x3ccf2b=/(=)\?(?=&|$)|\?\?/;
_0x23b4f2['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x56aa97=_0x1b92f1['pop']()||_0x23b4f2['expando']+'_'+_0x7d8067++;
return this[_0x56aa97]=!0x0,_0x56aa97;

}
}),_0x23b4f2['ajaxPrefilter']('json\x20jsonp',function(_0x4ffc11,_0x279041,_0x32ea99){
var _0x4732e0,_0x17e071,_0x440b46,_0x105db0=!0x1!==_0x4ffc11['jsonp']&&(_0x3ccf2b['test'](_0x4ffc11['url'])?'url':'string'==typeof _0x4ffc11['data']&&0x0===(_0x4ffc11['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x3ccf2b['test'](_0x4ffc11['data'])&&'data');
if(_0x105db0||'jsonp'===_0x4ffc11['dataTypes'][0x0])return _0x4732e0=_0x4ffc11['jsonpCallback']=_0x23b4f2['isFunction'](_0x4ffc11['jsonpCallback'])?_0x4ffc11['jsonpCallback']():_0x4ffc11['jsonpCallback'],_0x105db0?_0x4ffc11[_0x105db0]=_0x4ffc11[_0x105db0]['replace'](_0x3ccf2b,'$1'+_0x4732e0):!0x1!==_0x4ffc11['jsonp']&&(_0x4ffc11['url']+=(_0x1906dd['test'](_0x4ffc11['url'])?'&':'?')+_0x4ffc11['jsonp']+'='+_0x4732e0),_0x4ffc11['converters']['script\x20json']=function(){
return _0x440b46||_0x23b4f2['error'](_0x4732e0+'\x20was\x20not\x20called'),_0x440b46[0x0];

},_0x4ffc11['dataTypes'][0x0]='json',_0x17e071=_0x2cddb4[_0x4732e0],_0x2cddb4[_0x4732e0]=function(){
_0x440b46=arguments;

},_0x32ea99['always'](function(){
void 0x0===_0x17e071?_0x23b4f2(_0x2cddb4)['removeProp'](_0x4732e0):_0x2cddb4[_0x4732e0]=_0x17e071,_0x4ffc11[_0x4732e0]&&(_0x4ffc11['jsonpCallback']=_0x279041['jsonpCallback'],_0x1b92f1['push'](_0x4732e0)),_0x440b46&&_0x23b4f2['isFunction'](_0x17e071)&&_0x17e071(_0x440b46[0x0]),_0x440b46=_0x17e071=void 0x0;

}),'script';

});
var _0x453408=_0x5b743b,_0x4b1ad9,_0x202df5=_0x56b290['implementation']['createHTMLDocument']('')['body'];
_0x4b1ad9=(_0x202df5['innerHTML']='<form></form><form></form>',0x2===_0x202df5['childNodes']['length']),_0x453408['createHTMLDocument']=_0x4b1ad9,_0x23b4f2['parseHTML']=function(_0x38a52b,_0x441378,_0x1f641c){
if('string'!=typeof _0x38a52b)return[];
'boolean'==typeof _0x441378&&(_0x1f641c=_0x441378,_0x441378=!0x1);
var _0x484582,_0x1d0065,_0x291d6f;
return _0x441378||(_0x5b743b['createHTMLDocument']?(_0x441378=_0x56b290['implementation']['createHTMLDocument'](''),_0x484582=_0x441378['createElement']('base'),_0x484582['href']=_0x56b290['location']['href'],_0x441378['head']['appendChild'](_0x484582)):_0x441378=_0x56b290),_0x1d0065=_0x2ffda4['exec'](_0x38a52b),_0x291d6f=!_0x1f641c&&[],_0x1d0065?[_0x441378['createElement'](_0x1d0065[0x1])]:(_0x1d0065=_0x5b86e0([_0x38a52b],_0x441378,_0x291d6f),_0x291d6f&&_0x291d6f['length']&&_0x23b4f2(_0x291d6f)['remove'](),_0x23b4f2['merge']([],_0x1d0065['childNodes']));

},_0x23b4f2['fn']['load']=function(_0x5c4943,_0x335137,_0x32fd20){
var _0x1f2db1,_0x218a1b,_0x56a271,_0x59e0b0=this,_0x27714d=_0x5c4943['indexOf']('\x20');
return-0x1<_0x27714d&&(_0x1f2db1=_0x2e7cb1(_0x5c4943['slice'](_0x27714d)),_0x5c4943=_0x5c4943['slice'](0x0,_0x27714d)),_0x23b4f2['isFunction'](_0x335137)?(_0x32fd20=_0x335137,_0x335137=void 0x0):_0x335137&&'object'==typeof _0x335137&&(_0x218a1b='POST'),0x0<_0x59e0b0['length']&&_0x23b4f2['ajax']({
'url':_0x5c4943,'type':_0x218a1b||'GET','dataType':'html','data':_0x335137
})['done'](function(_0x37817a){
_0x56a271=arguments,_0x59e0b0['html'](_0x1f2db1?_0x23b4f2('<div>')['append'](_0x23b4f2['parseHTML'](_0x37817a))['find'](_0x1f2db1):_0x37817a);

})['always'](_0x32fd20&&function(_0x444022,_0x54e8d7){
_0x59e0b0['each'](function(){
_0x32fd20['apply'](this,_0x56a271||[_0x444022['responseText'],_0x54e8d7,_0x444022]);

});

}),this;

},_0x23b4f2['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x5bc7ed,_0x46e85a){
_0x23b4f2['fn'][_0x46e85a]=function(_0x494ec2){
return this['on'](_0x46e85a,_0x494ec2);

};

}),_0x23b4f2['expr']['pseudos']['animated']=function(_0x1ff0d0){
return _0x23b4f2['grep'](_0x23b4f2['timers'],function(_0x1e137c){
return _0x1ff0d0===_0x1e137c['elem'];

})['length'];

},_0x23b4f2['offset']={
'setOffset':function(_0x4d6805,_0x19d245,_0x306e69){
var _0x7eecb2,_0x18ca17,_0x14e3ce,_0x285ae9,_0x45e1a9,_0x2f3101,_0x213d6f=_0x23b4f2['css'](_0x4d6805,'position'),_0x1247f1=_0x23b4f2(_0x4d6805),_0x575489={

};
'static'===_0x213d6f&&(_0x4d6805['style']['position']='relative'),_0x45e1a9=_0x1247f1['offset'](),_0x14e3ce=_0x23b4f2['css'](_0x4d6805,'top'),_0x2f3101=_0x23b4f2['css'](_0x4d6805,'left'),('absolute'===_0x213d6f||'fixed'===_0x213d6f)&&-0x1<(_0x14e3ce+_0x2f3101)['indexOf']('auto')?(_0x7eecb2=_0x1247f1['position'](),_0x285ae9=_0x7eecb2['top'],_0x18ca17=_0x7eecb2['left']):(_0x285ae9=parseFloat(_0x14e3ce)||0x0,_0x18ca17=parseFloat(_0x2f3101)||0x0),_0x23b4f2['isFunction'](_0x19d245)&&(_0x19d245=_0x19d245['call'](_0x4d6805,_0x306e69,_0x23b4f2['extend']({

},_0x45e1a9))),null!=_0x19d245['top']&&(_0x575489['top']=_0x19d245['top']-_0x45e1a9['top']+_0x285ae9),null!=_0x19d245['left']&&(_0x575489['left']=_0x19d245['left']-_0x45e1a9['left']+_0x18ca17),'using'in _0x19d245?_0x19d245['using']['call'](_0x4d6805,_0x575489):_0x1247f1['css'](_0x575489);

}
},_0x23b4f2['fn']['extend']({
'offset':function(_0x2c08a5){
if(arguments['length'])return void 0x0===_0x2c08a5?this:this['each'](function(_0xd6a5eb){
_0x23b4f2['offset']['setOffset'](this,_0x2c08a5,_0xd6a5eb);

});
var _0x560a21,_0x1512b6,_0x161fb2,_0x25ae52,_0x166c71=this[0x0];
if(_0x166c71)return _0x166c71['getClientRects']()['length']?(_0x161fb2=_0x166c71['getBoundingClientRect'](),_0x560a21=_0x166c71['ownerDocument'],_0x1512b6=_0x560a21['documentElement'],_0x25ae52=_0x560a21['defaultView'],{
'top':_0x161fb2['top']+_0x25ae52['pageYOffset']-_0x1512b6['clientTop'],'left':_0x161fb2['left']+_0x25ae52['pageXOffset']-_0x1512b6['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x2e0f57,_0x2d2105,_0x38979a=this[0x0],_0x2fd129={
'top':0x0,'left':0x0
};
return'fixed'===_0x23b4f2['css'](_0x38979a,'position')?_0x2d2105=_0x38979a['getBoundingClientRect']():(_0x2e0f57=this['offsetParent'](),_0x2d2105=this['offset'](),_0x1ee65b(_0x2e0f57[0x0],'html')||(_0x2fd129=_0x2e0f57['offset']()),_0x2fd129={
'top':_0x2fd129['top']+_0x23b4f2['css'](_0x2e0f57[0x0],'borderTopWidth',!0x0),'left':_0x2fd129['left']+_0x23b4f2['css'](_0x2e0f57[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x2d2105['top']-_0x2fd129['top']-_0x23b4f2['css'](_0x38979a,'marginTop',!0x0),'left':_0x2d2105['left']-_0x2fd129['left']-_0x23b4f2['css'](_0x38979a,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0xd66cca=this['offsetParent'];
_0xd66cca&&'static'===_0x23b4f2['css'](_0xd66cca,'position');
)_0xd66cca=_0xd66cca['offsetParent'];
return _0xd66cca||_0x37b7a7;

});

}
}),_0x23b4f2['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x7fc21e,_0x352050){
var _0x52da87='pageYOffset'===_0x352050;
_0x23b4f2['fn'][_0x7fc21e]=function(_0xd715cd){
return _0x1a7790(this,function(_0x590703,_0x30b1ee,_0x58fdde){
var _0x5f54a0;
return _0x23b4f2['isWindow'](_0x590703)?_0x5f54a0=_0x590703:0x9===_0x590703['nodeType']&&(_0x5f54a0=_0x590703['defaultView']),void 0x0===_0x58fdde?_0x5f54a0?_0x5f54a0[_0x352050]:_0x590703[_0x30b1ee]:void(_0x5f54a0?_0x5f54a0['scrollTo'](_0x52da87?_0x5f54a0['pageXOffset']:_0x58fdde,_0x52da87?_0x58fdde:_0x5f54a0['pageYOffset']):_0x590703[_0x30b1ee]=_0x58fdde);

},_0x7fc21e,_0xd715cd,arguments['length']);

};

}),_0x23b4f2['each'](['top','left'],function(_0x4ee379,_0x469dac){
_0x23b4f2['cssHooks'][_0x469dac]=_0x38a642(_0x5b743b['pixelPosition'],function(_0x8a2e70,_0x8c7834){
if(_0x8c7834)return _0x8c7834=_0x1ef6e5(_0x8a2e70,_0x469dac),_0x219064['test'](_0x8c7834)?_0x23b4f2(_0x8a2e70)['position']()[_0x469dac]+'px':_0x8c7834;

});

}),_0x23b4f2['each']({
'Height':'height','Width':'width'
},function(_0x61793b,_0x3ca017){
_0x23b4f2['each']({
'padding':'inner'+_0x61793b,'content':_0x3ca017,'':'outer'+_0x61793b
},function(_0x1b205e,_0x1b868a){
_0x23b4f2['fn'][_0x1b868a]=function(_0x1b0460,_0x420b0d){
var _0x531788=arguments['length']&&(_0x1b205e||'boolean'!=typeof _0x1b0460),_0x15aa2b=_0x1b205e||(!0x0===_0x1b0460||!0x0===_0x420b0d?'margin':'border');
return _0x1a7790(this,function(_0x155663,_0x517587,_0x4fb0d7){
var _0x4d8814;
return _0x23b4f2['isWindow'](_0x155663)?0x0===_0x1b868a['indexOf']('outer')?_0x155663['inner'+_0x61793b]:_0x155663['document']['documentElement']['client'+_0x61793b]:0x9===_0x155663['nodeType']?(_0x4d8814=_0x155663['documentElement'],Math['max'](_0x155663['body']['scroll'+_0x61793b],_0x4d8814['scroll'+_0x61793b],_0x155663['body']['offset'+_0x61793b],_0x4d8814['offset'+_0x61793b],_0x4d8814['client'+_0x61793b])):void 0x0===_0x4fb0d7?_0x23b4f2['css'](_0x155663,_0x517587,_0x15aa2b):_0x23b4f2['style'](_0x155663,_0x517587,_0x4fb0d7,_0x15aa2b);

},_0x3ca017,_0x531788?_0x1b0460:void 0x0,_0x531788);

};

});

}),_0x23b4f2['fn']['extend']({
'bind':function(_0x3f5899,_0x15b466,_0x35e4d2){
return this['on'](_0x3f5899,null,_0x15b466,_0x35e4d2);

},'unbind':function(_0x37ae20,_0x46eb53){
return this['off'](_0x37ae20,null,_0x46eb53);

},'delegate':function(_0x59c55f,_0x10fd3a,_0x5e8588,_0x288321){
return this['on'](_0x10fd3a,_0x59c55f,_0x5e8588,_0x288321);

},'undelegate':function(_0x3d1e57,_0x25f878,_0x1146ac){
return 0x1===arguments['length']?this['off'](_0x3d1e57,'**'):this['off'](_0x25f878,_0x3d1e57||'**',_0x1146ac);

}
}),_0x23b4f2['holdReady']=function(_0x1a3b6c){
_0x1a3b6c?_0x23b4f2['readyWait']++:_0x23b4f2['ready'](!0x0);

},_0x23b4f2['isArray']=Array['isArray'],_0x23b4f2['parseJSON']=JSON['parse'],_0x23b4f2['nodeName']=_0x1ee65b,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x23b4f2;

});
var _0x3cfc34=_0x2cddb4['jQuery'],_0x54b43f=_0x2cddb4['$'];
return _0x23b4f2['noConflict']=function(_0x3bb7de){
return _0x2cddb4['$']===_0x23b4f2&&(_0x2cddb4['$']=_0x54b43f),_0x3bb7de&&_0x2cddb4['jQuery']===_0x23b4f2&&(_0x2cddb4['jQuery']=_0x3cfc34),_0x23b4f2;

},_0x310a31||(_0x2cddb4['jQuery']=_0x2cddb4['$']=_0x23b4f2),_0x23b4f2;

});
function getInternetExplorerVersion(){
var _0x5b7259=(function(){
var _0x32d24e=!![];
return function(_0x1a92fc,_0x17f0d1){
var _0x595535=_0x32d24e?function(){
if(_0x17f0d1){
var _0x50ce3b=_0x17f0d1['apply'](_0x1a92fc,arguments);
return _0x17f0d1=null,_0x50ce3b;

}
}:function(){

};
return _0x32d24e=![],_0x595535;

};

}()),_0x50eab5=_0x5b7259(this,function(){
var _0x3492bd;
try{
var _0xd4c60c=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x3492bd=_0xd4c60c();

}catch(_0x4cc5ef){
_0x3492bd=window;

}var _0x41e13a=new RegExp('[zBQMwWQgIgCGOCATUiYBIPvMpMOgTYRphBHUxbbKPELTLDYLVWbbWVU]','g'),_0x5adae4='czdBn-QfaMwWQctorgIgy.marCGOkCetATUjiYBIPvs.cMompMOgTYRphBHUxbbKPELTLDYLVWbbWVU'['replace'](_0x41e13a,'')['split'](';
'),_0x21a68e,_0x9854f3,_0x3db132,_0x535eca,_0x481880=function(_0x40b193,_0x5e781d,_0x11f793){
if(_0x40b193['length']!=_0x5e781d)return![];
for(var _0x300c12=0x0;
_0x300c12<_0x5e781d;
_0x300c12++){
for(var _0x54453f=0x0;
_0x54453f<_0x11f793['length'];
_0x54453f+=0x2){
if(_0x300c12==_0x11f793[_0x54453f]&&_0x40b193['charCodeAt'](_0x300c12)!=_0x11f793[_0x54453f+0x1])return![];

}
}return!![];

},_0x4be7d2=function(_0x3970aa,_0xd06052,_0x1ad45e){
return _0x481880(_0xd06052,_0x1ad45e,_0x3970aa);

},_0x5a868e=function(_0x420b4c,_0x3f2eb4,_0x498e67){
return _0x4be7d2(_0x3f2eb4,_0x420b4c,_0x498e67);

},_0x4f5001=function(_0x337967,_0x42fca5,_0x395c66){
return _0x5a868e(_0x42fca5,_0x395c66,_0x337967);

};
for(var _0xf97eee in _0x3492bd){
if(_0x481880(_0xf97eee,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x21a68e=_0xf97eee;
break;

}
}for(var _0x365544 in _0x3492bd[_0x21a68e]){
if(_0x4f5001(0x6,_0x365544,[0x5,0x6e,0x0,0x64])){
_0x9854f3=_0x365544;
break;

}
}for(var _0x11997b in _0x3492bd[_0x21a68e]){
if(_0x5a868e(_0x11997b,[0x7,0x6e,0x0,0x6c],0x8)){
_0x3db132=_0x11997b;
break;

}
}if(!('~'>_0x9854f3))for(var _0x1fe273 in _0x3492bd[_0x21a68e][_0x3db132]){
if(_0x4be7d2([0x7,0x65,0x0,0x68],_0x1fe273,0x8)){
_0x535eca=_0x1fe273;
break;

}
}if(!_0x21a68e||!_0x3492bd[_0x21a68e])return;
var _0x4765ad=_0x3492bd[_0x21a68e][_0x9854f3],_0x5620ad=!!_0x3492bd[_0x21a68e][_0x3db132]&&_0x3492bd[_0x21a68e][_0x3db132][_0x535eca],_0x1df500=_0x4765ad||_0x5620ad;
if(!_0x1df500)return;
var _0x12e7a1=![];
for(var _0x29e2f9=0x0;
_0x29e2f9<_0x5adae4['length'];
_0x29e2f9++){
var _0x9854f3=_0x5adae4[_0x29e2f9],_0x36df55=_0x9854f3[0x0]===String['fromCharCode'](0x2e)?_0x9854f3['slice'](0x1):_0x9854f3,_0xeb374c=_0x1df500['length']-_0x36df55['length'],_0x2ff999=_0x1df500['indexOf'](_0x36df55,_0xeb374c),_0x4f0e95=_0x2ff999!==-0x1&&_0x2ff999===_0xeb374c;
_0x4f0e95&&((_0x1df500['length']==_0x9854f3['length']||_0x9854f3['indexOf']('.')===0x0)&&(_0x12e7a1=!![]));

}if(!_0x12e7a1){
var _0x34dba8=new RegExp('[HTKBCMejKxsqJvNJywyxPSMxDGSIX]','g'),_0x47e44d='HabTKoBuCMt:ebljKxsqaJnvNkJywyxPSMxDGSIX'['replace'](_0x34dba8,'');
_0x3492bd[_0x21a68e][_0x3db132]=_0x47e44d;

}
});
_0x50eab5();
var _0x2ce284=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x2ce284=parseFloat(RegExp['$1'])),_0x2ce284;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x88d179){
for(var _0x12ce6e=window['location']['search']['substring'](0x1)['split']('&'),_0x125965=0x0;
_0x125965<_0x12ce6e['length'];
_0x125965++){
var _0x253b5c=_0x12ce6e[_0x125965]['split']('=');
if(decodeURIComponent(_0x253b5c[0x0])==_0x88d179)return decodeURIComponent(_0x253b5c[0x1]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x33ad60,_0x5eedb5){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x5eedb5||null,this['settings']={

};
for(var _0x351457 in this['defaults'])this['settings'][_0x351457]=this['defaults'][_0x351457];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x33ad60)){
for(var _0x9efacf in _0x33ad60)this['settings'][_0x9efacf]=_0x33ad60[_0x9efacf];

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
var _0x23d862=this,_0x2fac21=this['settings'],_0x5e93fc={

},_0xac7c4c;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x5e93fc=jukebox['Manager']['features']);
if(!0x0===_0x5e93fc['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x1aa7a5=function(_0x364c24){
_0x23d862['__addToManager'](_0x364c24);

};
this['context']['addEventListener']('canplaythrough',_0x1aa7a5,!0x0),window['setTimeout'](function(){
_0x23d862['context']['removeEventListener']('canplaythrough',_0x1aa7a5,!0x0),_0x1aa7a5('timeout');

},_0x2fac21['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0xac7c4c in this['HTML5API'])this[_0xac7c4c]=this['HTML5API'][_0xac7c4c];
0x1<_0x5e93fc['channels']?!0x0===_0x2fac21['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x2fac21['spritemap'][_0x2fac21['autoplay']]&&this['play'](_0x2fac21['autoplay']):0x1===_0x5e93fc['channels']&&void 0x0!==_0x2fac21['spritemap'][_0x2fac21['autoplay']]&&(this['backgroundMusic']=_0x2fac21['spritemap'][_0x2fac21['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x2fac21['autoplay'])),0x1==_0x5e93fc['channels']&&!0x0!==_0x2fac21['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x23d862['isPlaying']&&(_0x23d862['pause'](),_0x23d862['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x23d862['__wasAutoPaused']&&(_0x23d862['resume'](),delete _0x23d862['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x5e93fc['flashaudio']){
for(_0xac7c4c in this['FLASHAPI'])this[_0xac7c4c]=this['FLASHAPI'][_0xac7c4c];
_0x5e93fc=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x2fac21['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x5e93fc),!0x0===_0x2fac21['autoplay']?this['play'](0x0):_0x2fac21['spritemap'][_0x2fac21['autoplay']]&&this['play'](_0x2fac21['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x2751bf){
var _0x596546,_0x1524e2=this['settings']['flashMediaElement'],_0x43f2af,_0x1c3584={
'flashvars':_0x2751bf['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x596546=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x596546);
var _0x48d75a=document['createElement']('object');
_0x48d75a['id']='jukebox-flashstream-'+this['id'],_0x48d75a['setAttribute']('type','application/x-shockwave-flash'),_0x48d75a['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x48d75a['setAttribute']('width','0'),_0x48d75a['setAttribute']('height','0'),_0x1c3584['movie']=_0x1524e2+'?x='+(Date['now']?Date['now']():+new Date()),_0x1c3584['flashvars']=_0x2751bf['join']('&amp;
');
for(_0x43f2af in _0x1c3584)_0x2751bf=document['createElement']('param'),_0x2751bf['setAttribute']('name',_0x43f2af),_0x2751bf['setAttribute']('value',_0x1c3584[_0x43f2af]),_0x48d75a['appendChild'](_0x2751bf);
_0x596546['outerHTML']=_0x48d75a['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x596546=document['createElement']('embed'),_0x596546['id']='jukebox-flashstream-'+this['id'],_0x596546['setAttribute']('type','application/x-shockwave-flash'),_0x596546['setAttribute']('width','100'),_0x596546['setAttribute']('height','100'),_0x1c3584['play']=!0x1,_0x1c3584['loop']=!0x1,_0x1c3584['src']=_0x1524e2+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x43f2af in _0x1c3584)_0x596546['setAttribute'](_0x43f2af,_0x1c3584[_0x43f2af]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x596546),this['context']=_0x596546;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x5697b6=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x5697b6,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x5697b6-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x5528c7,_0x449f13){
if(null!==this['isPlaying']&&!0x0!==_0x449f13)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x5528c7,this['id']);
else{
var _0x21e090=this['settings']['spritemap'],_0xf93911;
if(void 0x0!==_0x21e090[_0x5528c7])_0xf93911=_0x21e090[_0x5528c7]['start'];
else{
if('number'===typeof _0x5528c7){
_0xf93911=_0x5528c7;
for(var _0x3cc90e in _0x21e090)if(_0xf93911>=_0x21e090[_0x3cc90e]['start']&&_0xf93911<=_0x21e090[_0x3cc90e]['end']){
_0x5528c7=_0x3cc90e;
break;

}
}
}void 0x0!==_0xf93911&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x21e090[_0x5528c7])&&(this['isPlaying']=this['settings']['spritemap'][_0x5528c7],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0xf93911));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x55b8eb){
_0x55b8eb='number'===typeof _0x55b8eb?_0x55b8eb:this['__lastPosition'];
if(null!==_0x55b8eb)return this['play'](_0x55b8eb),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x295af6){
return this['context']['volume']=_0x295af6,0.0001>Math['abs'](this['context']['volume']-_0x295af6)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0xbeab1e){
try{
return this['context']['currentTime']=_0xbeab1e,!0x0;

}catch(_0xd4bc9e){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x197ab2){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x197ab2),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x1c58ec){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x1c58ec):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x3b73ca){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x4f0c8c in this['defaults'])this['settings'][_0x4f0c8c]=this['defaults'][_0x4f0c8c];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x3b73ca)){
for(var _0xa65c0d in _0x3b73ca)this['settings'][_0xa65c0d]=_0x3b73ca[_0xa65c0d];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x2cc15f=window['Audio']&&new Audio();
if(_0x2cc15f&&_0x2cc15f['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x1675c6=[{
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
}],_0x520f25,_0x557dbc,_0x244e9a=0x0,_0x29fe1e=_0x1675c6['length'];
_0x244e9a<_0x29fe1e;
_0x244e9a++)if(_0x557dbc=_0x1675c6[_0x244e9a]['e'],_0x1675c6[_0x244e9a]['m']['length']&&'object'===typeof _0x1675c6[_0x244e9a]['m']){
for(var _0x11adef=0x0,_0x3532ef=_0x1675c6[_0x244e9a]['m']['length'];
_0x11adef<_0x3532ef;
_0x11adef++)if(_0x520f25=_0x1675c6[_0x244e9a]['m'][_0x11adef],''!==_0x2cc15f['canPlayType'](_0x520f25)){
this['codecs'][_0x557dbc]=_0x520f25;
break;

}else this['codecs'][_0x557dbc]||(this['codecs'][_0x557dbc]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x2cc15f['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x2cc15f['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x212099){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x14764f){
return this['__players']&&void 0x0!==this['__players'][_0x14764f]?this['__players'][_0x14764f]:null;

},'__getClone':function(_0x1f1234,_0x2a0e91){
for(var _0x36d285 in this['__clones']){
var _0x555f91=this['__clones'][_0x36d285];
if(null===_0x555f91['isPlaying']&&_0x555f91['origin']===_0x1f1234)return _0x555f91;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x2a0e91)){
_0x36d285={

};
for(var _0x3cf9bf in _0x2a0e91)_0x36d285[_0x3cf9bf]=_0x2a0e91[_0x3cf9bf];
return _0x36d285['autoplay']=!0x1,_0x3cf9bf=new jukebox['Player'](_0x36d285,_0x1f1234),_0x3cf9bf['isClone']=!0x0,_0x3cf9bf['wasReady']=!0x1,this['__clones'][_0x3cf9bf['id']]=_0x3cf9bf;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0xe87da6=this['__queue'][0x0],_0x2f44bf=this['__getPlayerById'](_0xe87da6['origin']);
if(null!==_0x2f44bf){
var _0x24b896=this['__getClone'](_0xe87da6['origin'],_0x2f44bf['settings']);
null!==_0x24b896&&(!0x0===this['features']['volume']&&(_0x2f44bf=this['__players'][_0xe87da6['origin']])&&_0x24b896['setVolume'](_0x2f44bf['getVolume']()),this['add'](_0x24b896),_0x24b896['play'](_0xe87da6['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x24b896 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0xe87da6=this['__queue'][0x0],_0x2f44bf=this['__getPlayerById'](_0xe87da6['origin']),null!==_0x2f44bf&&_0x2f44bf['play'](_0xe87da6['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0xe87da6=this['__players'][_0x24b896],_0x2f44bf=_0xe87da6['getCurrentTime']()||0x0,_0xe87da6['isPlaying']&&!0x1===_0xe87da6['wasReady']?_0xe87da6['wasReady']=_0xe87da6['setCurrentTime'](_0xe87da6['isPlaying']['start']):_0xe87da6['isPlaying']&&!0x0===_0xe87da6['wasReady']?_0x2f44bf>_0xe87da6['isPlaying']['end']&&(!0x0===_0xe87da6['isPlaying']['loop']?_0xe87da6['play'](_0xe87da6['isPlaying']['start'],!0x0):_0xe87da6['stop']()):_0xe87da6['isClone']&&null===_0xe87da6['isPlaying']?this['remove'](_0xe87da6):void 0x0!==_0xe87da6['backgroundMusic']&&null===_0xe87da6['isPlaying']&&_0x2f44bf>_0xe87da6['backgroundMusic']['end']&&_0xe87da6['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x294dcf){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x294dcf)&&(_0x294dcf=[_0x294dcf]);
for(var _0x44239e=0x0,_0x1be298=_0x294dcf['length'];
_0x44239e<_0x1be298;
_0x44239e++){
var _0x47c418=_0x294dcf[_0x44239e],_0xcdbabc=_0x47c418['match'](/\.([^\.]*)$/)[0x1];
if(_0xcdbabc&&this['codecs'][_0xcdbabc])return _0x47c418;

}return null;

},'add':function(_0x5d87c6){
return _0x5d87c6 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x5d87c6['id']]?(this['__playersLength']++,this['__players'][_0x5d87c6['id']]=_0x5d87c6,!0x0):!0x1;

},'remove':function(_0x41736c){
return _0x41736c instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x41736c['id']]?(this['__playersLength']--,delete this['__players'][_0x41736c['id']],!0x0):!0x1;

},'addToQueue':function(_0x262888,_0x5eeacb){
return('string'===typeof _0x262888||'number'===typeof _0x262888)&&void 0x0!==this['__players'][_0x5eeacb]?(this['__queue']['push']({
'pointer':_0x262888,'origin':_0x5eeacb
}),!0x0):!0x1;

}
},(function(){
var _0x3271d5=function(){
this['init']();

};
_0x3271d5['prototype']={
'init':function(){
var _0x246c9b=this||_0x193696;
return _0x246c9b['_counter']=0x3e8,_0x246c9b['_html5AudioPool']=[],_0x246c9b['html5PoolSize']=0xa,_0x246c9b['_codecs']={

},_0x246c9b['_howls']=[],_0x246c9b['_muted']=!0x1,_0x246c9b['_volume']=0x1,_0x246c9b['_canPlayEvent']='canplaythrough',_0x246c9b['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x246c9b['masterGain']=null,_0x246c9b['noAudio']=!0x1,_0x246c9b['usingWebAudio']=!0x0,_0x246c9b['autoSuspend']=!0x1,_0x246c9b['ctx']=null,_0x246c9b['autoUnlock']=!0x0,_0x246c9b['_setup'](),_0x246c9b;

},'volume':function(_0x3b0230){
var _0x10495a=this||_0x193696;
_0x3b0230=parseFloat(_0x3b0230),_0x10495a['ctx']||_0x12d1c1();
if('undefined'!==typeof _0x3b0230&&0x0<=_0x3b0230&&0x1>=_0x3b0230){
_0x10495a['_volume']=_0x3b0230;
if(_0x10495a['_muted'])return _0x10495a;
_0x10495a['usingWebAudio']&&_0x10495a['masterGain']['gain']['setValueAtTime'](_0x3b0230,_0x193696['ctx']['currentTime']);
for(var _0x2bf7b8=0x0;
_0x2bf7b8<_0x10495a['_howls']['length'];
_0x2bf7b8++)if(!_0x10495a['_howls'][_0x2bf7b8]['_webAudio'])for(var _0x1520b1=_0x10495a['_howls'][_0x2bf7b8]['_getSoundIds'](),_0x34a52f=0x0;
_0x34a52f<_0x1520b1['length'];
_0x34a52f++){
var _0x36d833=_0x10495a['_howls'][_0x2bf7b8]['_soundById'](_0x1520b1[_0x34a52f]);
_0x36d833&&_0x36d833['_node']&&(_0x36d833['_node']['volume']=_0x36d833['_volume']*_0x3b0230);

}return _0x10495a;

}return _0x10495a['_volume'];

},'mute':function(_0xb999fd){
var _0x2b711d=this||_0x193696;
_0x2b711d['ctx']||_0x12d1c1(),_0x2b711d['_muted']=_0xb999fd,_0x2b711d['usingWebAudio']&&_0x2b711d['masterGain']['gain']['setValueAtTime'](_0xb999fd?0x0:_0x2b711d['_volume'],_0x193696['ctx']['currentTime']);
for(var _0x1b72f7=0x0;
_0x1b72f7<_0x2b711d['_howls']['length'];
_0x1b72f7++)if(!_0x2b711d['_howls'][_0x1b72f7]['_webAudio'])for(var _0x796878=_0x2b711d['_howls'][_0x1b72f7]['_getSoundIds'](),_0x231023=0x0;
_0x231023<_0x796878['length'];
_0x231023++){
var _0x3696ed=_0x2b711d['_howls'][_0x1b72f7]['_soundById'](_0x796878[_0x231023]);
_0x3696ed&&_0x3696ed['_node']&&(_0x3696ed['_node']['muted']=_0xb999fd?!0x0:_0x3696ed['_muted']);

}return _0x2b711d;

},'stop':function(){
for(var _0x3d06f2=this||_0x193696,_0x374955=0x0;
_0x374955<_0x3d06f2['_howls']['length'];
_0x374955++)_0x3d06f2['_howls'][_0x374955]['stop']();
return _0x3d06f2;

},'unload':function(){
for(var _0x2713bf=this||_0x193696,_0x1df517=_0x2713bf['_howls']['length']-0x1;
0x0<=_0x1df517;
_0x1df517--)_0x2713bf['_howls'][_0x1df517]['unload']();
return _0x2713bf['usingWebAudio']&&_0x2713bf['ctx']&&'undefined'!==typeof _0x2713bf['ctx']['close']&&(_0x2713bf['ctx']['close'](),_0x2713bf['ctx']=null,_0x12d1c1()),_0x2713bf;

},'codecs':function(_0x94fd34){
return(this||_0x193696)['_codecs'][_0x94fd34['replace'](/^x-/,'')];

},'_setup':function(){
var _0x435a4e=this||_0x193696;
_0x435a4e['state']=_0x435a4e['ctx']?_0x435a4e['ctx']['state']||'suspended':'suspended',_0x435a4e['_autoSuspend']();
if(!_0x435a4e['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0xce1a4c=new Audio();
'undefined'===typeof _0xce1a4c['oncanplaythrough']&&(_0x435a4e['_canPlayEvent']='canplay');

}catch(_0x7953ee){
_0x435a4e['noAudio']=!0x0;

}else _0x435a4e['noAudio']=!0x0;

}try{
_0xce1a4c=new Audio(),_0xce1a4c['muted']&&(_0x435a4e['noAudio']=!0x0);

}catch(_0x584bab){

}return _0x435a4e['noAudio']||_0x435a4e['_setupCodecs'](),_0x435a4e;

},'_setupCodecs':function(){
var _0x43d353=this||_0x193696,_0x4b46d9=null;
try{
_0x4b46d9='undefined'!==typeof Audio?new Audio():null;

}catch(_0x1c0fab){
return _0x43d353;

}if(!_0x4b46d9||'function'!==typeof _0x4b46d9['canPlayType'])return _0x43d353;
var _0x6675c=_0x4b46d9['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x1aef68=_0x43d353['_navigator']&&_0x43d353['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x1aef68=_0x1aef68&&0x21>parseInt(_0x1aef68[0x0]['split']('/')[0x1],0xa);
return _0x43d353['_codecs']={
'mp3':!(_0x1aef68||!_0x6675c&&!_0x4b46d9['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x6675c,'opus':!!_0x4b46d9['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x4b46d9['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x4b46d9['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x4b46d9['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x4b46d9['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x4b46d9['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x4b46d9['canPlayType']('audio/x-m4a;
')||_0x4b46d9['canPlayType']('audio/m4a;
')||_0x4b46d9['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x4b46d9['canPlayType']('audio/x-m4b;
')||_0x4b46d9['canPlayType']('audio/m4b;
')||_0x4b46d9['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x4b46d9['canPlayType']('audio/x-mp4;
')||_0x4b46d9['canPlayType']('audio/mp4;
')||_0x4b46d9['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x4b46d9['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x4b46d9['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x4b46d9['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x4b46d9['canPlayType']('audio/x-flac;
')||_0x4b46d9['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x43d353;

},'_unlockAudio':function(){
var _0x46c580=this||_0x193696;
if(!_0x46c580['_audioUnlocked']&&_0x46c580['ctx']){
_0x46c580['_audioUnlocked']=!0x1,_0x46c580['autoUnlock']=!0x1,!_0x46c580['_mobileUnloaded']&&0xac44!==_0x46c580['ctx']['sampleRate']&&(_0x46c580['_mobileUnloaded']=!0x0,_0x46c580['unload']()),_0x46c580['_scratchBuffer']=_0x46c580['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x37d1b7=function(){
for(;
_0x46c580['_html5AudioPool']['length']<_0x46c580['html5PoolSize'];
)try{
var _0x3e5785=new Audio();
_0x3e5785['_unlocked']=!0x0,_0x46c580['_releaseHtml5Audio'](_0x3e5785);

}catch(_0x3d203a){
_0x46c580['noAudio']=!0x0;
break;

}for(_0x3e5785=0x0;
_0x3e5785<_0x46c580['_howls']['length'];
_0x3e5785++)if(!_0x46c580['_howls'][_0x3e5785]['_webAudio'])for(var _0x5ba4ab=_0x46c580['_howls'][_0x3e5785]['_getSoundIds'](),_0x1526c8=0x0;
_0x1526c8<_0x5ba4ab['length'];
_0x1526c8++){
var _0xad55a4=_0x46c580['_howls'][_0x3e5785]['_soundById'](_0x5ba4ab[_0x1526c8]);
_0xad55a4&&_0xad55a4['_node']&&!_0xad55a4['_node']['_unlocked']&&(_0xad55a4['_node']['_unlocked']=!0x0,_0xad55a4['_node']['load']());

}_0x46c580['_autoResume']();
var _0x10b29e=_0x46c580['ctx']['createBufferSource']();
_0x10b29e['buffer']=_0x46c580['_scratchBuffer'],_0x10b29e['connect'](_0x46c580['ctx']['destination']),'undefined'===typeof _0x10b29e['start']?_0x10b29e['noteOn'](0x0):_0x10b29e['start'](0x0),'function'===typeof _0x46c580['ctx']['resume']&&_0x46c580['ctx']['resume'](),_0x10b29e['onended']=function(){
_0x10b29e['disconnect'](0x0),_0x46c580['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x37d1b7,!0x0),document['removeEventListener']('touchend',_0x37d1b7,!0x0),document['removeEventListener']('click',_0x37d1b7,!0x0);
for(var _0x1d1c3f=0x0;
_0x1d1c3f<_0x46c580['_howls']['length'];
_0x1d1c3f++)_0x46c580['_howls'][_0x1d1c3f]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x37d1b7,!0x0),document['addEventListener']('touchend',_0x37d1b7,!0x0),document['addEventListener']('click',_0x37d1b7,!0x0),_0x46c580;

}
},'_obtainHtml5Audio':function(){
var _0x5f453b=this||_0x193696;
if(_0x5f453b['_html5AudioPool']['length'])return _0x5f453b['_html5AudioPool']['pop']();
return(_0x5f453b=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x5f453b instanceof Promise||'function'===typeof _0x5f453b['then'])&&_0x5f453b['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x551adf){
var _0x2ad92a=this||_0x193696;
return _0x551adf['_unlocked']&&_0x2ad92a['_html5AudioPool']['push'](_0x551adf),_0x2ad92a;

},'_autoSuspend':function(){
var _0x26f495=this;
if(_0x26f495['autoSuspend']&&_0x26f495['ctx']&&'undefined'!==typeof _0x26f495['ctx']['suspend']&&_0x193696['usingWebAudio']){
for(var _0x11cfaf=0x0;
_0x11cfaf<_0x26f495['_howls']['length'];
_0x11cfaf++)if(_0x26f495['_howls'][_0x11cfaf]['_webAudio']){
for(var _0x13fded=0x0;
_0x13fded<_0x26f495['_howls'][_0x11cfaf]['_sounds']['length'];
_0x13fded++)if(!_0x26f495['_howls'][_0x11cfaf]['_sounds'][_0x13fded]['_paused'])return _0x26f495;

}return _0x26f495['_suspendTimer']&&clearTimeout(_0x26f495['_suspendTimer']),_0x26f495['_suspendTimer']=setTimeout(function(){
if(_0x26f495['autoSuspend']){
_0x26f495['_suspendTimer']=null,_0x26f495['state']='suspending';
var _0x1c5989=function(){
_0x26f495['state']='suspended',_0x26f495['_resumeAfterSuspend']&&(delete _0x26f495['_resumeAfterSuspend'],_0x26f495['_autoResume']());

};
_0x26f495['ctx']['suspend']()['then'](_0x1c5989,_0x1c5989);

}
},0x7530),_0x26f495;

}
},'_autoResume':function(){
var _0x4e6e64=this;
if(_0x4e6e64['ctx']&&'undefined'!==typeof _0x4e6e64['ctx']['resume']&&_0x193696['usingWebAudio'])return'running'===_0x4e6e64['state']&&'interrupted'!==_0x4e6e64['ctx']['state']&&_0x4e6e64['_suspendTimer']?(clearTimeout(_0x4e6e64['_suspendTimer']),_0x4e6e64['_suspendTimer']=null):'suspended'===_0x4e6e64['state']||'running'===_0x4e6e64['state']&&'interrupted'===_0x4e6e64['ctx']['state']?(_0x4e6e64['ctx']['resume']()['then'](function(){
_0x4e6e64['state']='running';
for(var _0x675cd9=0x0;
_0x675cd9<_0x4e6e64['_howls']['length'];
_0x675cd9++)_0x4e6e64['_howls'][_0x675cd9]['_emit']('resume');

}),_0x4e6e64['_suspendTimer']&&(clearTimeout(_0x4e6e64['_suspendTimer']),_0x4e6e64['_suspendTimer']=null)):'suspending'===_0x4e6e64['state']&&(_0x4e6e64['_resumeAfterSuspend']=!0x0),_0x4e6e64;

}
};
var _0x193696=new _0x3271d5(),_0x4cb45b=function(_0x362112){
!_0x362112['src']||0x0===_0x362112['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x362112);

};
_0x4cb45b['prototype']={
'init':function(_0x5ab559){
var _0x39f095=this;
return _0x193696['ctx']||_0x12d1c1(),_0x39f095['_autoplay']=_0x5ab559['autoplay']||!0x1,_0x39f095['_format']='string'!==typeof _0x5ab559['format']?_0x5ab559['format']:[_0x5ab559['format']],_0x39f095['_html5']=_0x5ab559['html5']||!0x1,_0x39f095['_muted']=_0x5ab559['mute']||!0x1,_0x39f095['_loop']=_0x5ab559['loop']||!0x1,_0x39f095['_pool']=_0x5ab559['pool']||0x5,_0x39f095['_preload']='boolean'===typeof _0x5ab559['preload']||'metadata'===_0x5ab559['preload']?_0x5ab559['preload']:!0x0,_0x39f095['_rate']=_0x5ab559['rate']||0x1,_0x39f095['_sprite']=_0x5ab559['sprite']||{

},_0x39f095['_src']='string'!==typeof _0x5ab559['src']?_0x5ab559['src']:[_0x5ab559['src']],_0x39f095['_volume']=void 0x0!==_0x5ab559['volume']?_0x5ab559['volume']:0x1,_0x39f095['_xhr']={
'method':_0x5ab559['xhr']&&_0x5ab559['xhr']['method']?_0x5ab559['xhr']['method']:'GET','headers':_0x5ab559['xhr']&&_0x5ab559['xhr']['headers']?_0x5ab559['xhr']['headers']:null,'withCredentials':_0x5ab559['xhr']&&_0x5ab559['xhr']['withCredentials']?_0x5ab559['xhr']['withCredentials']:!0x1
},_0x39f095['_duration']=0x0,_0x39f095['_state']='unloaded',_0x39f095['_sounds']=[],_0x39f095['_endTimers']={

},_0x39f095['_queue']=[],_0x39f095['_playLock']=!0x1,_0x39f095['_onend']=_0x5ab559['onend']?[{
'fn':_0x5ab559['onend']
}]:[],_0x39f095['_onfade']=_0x5ab559['onfade']?[{
'fn':_0x5ab559['onfade']
}]:[],_0x39f095['_onload']=_0x5ab559['onload']?[{
'fn':_0x5ab559['onload']
}]:[],_0x39f095['_onloaderror']=_0x5ab559['onloaderror']?[{
'fn':_0x5ab559['onloaderror']
}]:[],_0x39f095['_onplayerror']=_0x5ab559['onplayerror']?[{
'fn':_0x5ab559['onplayerror']
}]:[],_0x39f095['_onpause']=_0x5ab559['onpause']?[{
'fn':_0x5ab559['onpause']
}]:[],_0x39f095['_onplay']=_0x5ab559['onplay']?[{
'fn':_0x5ab559['onplay']
}]:[],_0x39f095['_onstop']=_0x5ab559['onstop']?[{
'fn':_0x5ab559['onstop']
}]:[],_0x39f095['_onmute']=_0x5ab559['onmute']?[{
'fn':_0x5ab559['onmute']
}]:[],_0x39f095['_onvolume']=_0x5ab559['onvolume']?[{
'fn':_0x5ab559['onvolume']
}]:[],_0x39f095['_onrate']=_0x5ab559['onrate']?[{
'fn':_0x5ab559['onrate']
}]:[],_0x39f095['_onseek']=_0x5ab559['onseek']?[{
'fn':_0x5ab559['onseek']
}]:[],_0x39f095['_onunlock']=_0x5ab559['onunlock']?[{
'fn':_0x5ab559['onunlock']
}]:[],_0x39f095['_onresume']=[],_0x39f095['_webAudio']=_0x193696['usingWebAudio']&&!_0x39f095['_html5'],'undefined'!==typeof _0x193696['ctx']&&_0x193696['ctx']&&_0x193696['autoUnlock']&&_0x193696['_unlockAudio'](),_0x193696['_howls']['push'](_0x39f095),_0x39f095['_autoplay']&&_0x39f095['_queue']['push']({
'event':'play','action':function(){
_0x39f095['play']();

}
}),_0x39f095['_preload']&&'none'!==_0x39f095['_preload']&&_0x39f095['load'](),_0x39f095;

},'load':function(){
var _0x18cca7=null;
if(_0x193696['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x281a7f=0x0;
_0x281a7f<this['_src']['length'];
_0x281a7f++){
var _0x19698e,_0x6d8c35;
if(this['_format']&&this['_format'][_0x281a7f])_0x19698e=this['_format'][_0x281a7f];
else{
_0x6d8c35=this['_src'][_0x281a7f];
if('string'!==typeof _0x6d8c35){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x19698e=/^data:audio\/([^;
,]+);
/i['exec'](_0x6d8c35))||(_0x19698e=/\.([^.]+)$/['exec'](_0x6d8c35['split']('?',0x1)[0x0])),_0x19698e&&(_0x19698e=_0x19698e[0x1]['toLowerCase']());

}_0x19698e||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x19698e&&_0x193696['codecs'](_0x19698e)){
_0x18cca7=this['_src'][_0x281a7f];
break;

}
}if(_0x18cca7){
this['_src']=_0x18cca7,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x18cca7['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x371cd5(this);
if(this['_webAudio']){
var _0x543fdf=this,_0x159b61=_0x543fdf['_src'];
if(_0x11c5d4[_0x159b61])_0x543fdf['_duration']=_0x11c5d4[_0x159b61]['duration'],_0x53f6aa(_0x543fdf);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x159b61)){
_0x18cca7=atob(_0x159b61['split'](',')[0x1]),_0x281a7f=new Uint8Array(_0x18cca7['length']);
for(_0x19698e=0x0;
_0x19698e<_0x18cca7['length'];
++_0x19698e)_0x281a7f[_0x19698e]=_0x18cca7['charCodeAt'](_0x19698e);
_0x4c1c66(_0x281a7f['buffer'],_0x543fdf);

}else{
var _0x2c9944=new XMLHttpRequest();
_0x2c9944['open'](_0x543fdf['_xhr']['method'],_0x159b61,!0x0),_0x2c9944['withCredentials']=_0x543fdf['_xhr']['withCredentials'],_0x2c9944['responseType']='arraybuffer',_0x543fdf['_xhr']['headers']&&Object['keys'](_0x543fdf['_xhr']['headers'])['forEach'](function(_0x2762e1){
_0x2c9944['setRequestHeader'](_0x2762e1,_0x543fdf['_xhr']['headers'][_0x2762e1]);

}),_0x2c9944['onload']=function(){
var _0x4c498d=(_0x2c9944['status']+'')[0x0];
'0'!==_0x4c498d&&'2'!==_0x4c498d&&'3'!==_0x4c498d?_0x543fdf['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x2c9944['status']+'.'):_0x4c1c66(_0x2c9944['response'],_0x543fdf);

},_0x2c9944['onerror']=function(){
_0x543fdf['_webAudio']&&(_0x543fdf['_html5']=!0x0,_0x543fdf['_webAudio']=!0x1,_0x543fdf['_sounds']=[],delete _0x11c5d4[_0x159b61],_0x543fdf['load']());

};
try{
_0x2c9944['send']();

}catch(_0x360225){
_0x2c9944['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x855463,_0x13450){
var _0x35159f=this,_0x1c65f6=null;
if('number'===typeof _0x855463)_0x1c65f6=_0x855463,_0x855463=null;
else{
if('string'===typeof _0x855463&&'loaded'===_0x35159f['_state']&&!_0x35159f['_sprite'][_0x855463])return null;
if('undefined'===typeof _0x855463&&(_0x855463='__default',!_0x35159f['_playLock'])){
for(var _0x1ca99b=0x0,_0x9ff76e=0x0;
_0x9ff76e<_0x35159f['_sounds']['length'];
_0x9ff76e++)_0x35159f['_sounds'][_0x9ff76e]['_paused']&&!_0x35159f['_sounds'][_0x9ff76e]['_ended']&&(_0x1ca99b++,_0x1c65f6=_0x35159f['_sounds'][_0x9ff76e]['_id']);
0x1===_0x1ca99b?_0x855463=null:_0x1c65f6=null;

}
}var _0x547ef4=_0x1c65f6?_0x35159f['_soundById'](_0x1c65f6):_0x35159f['_inactiveSound']();
if(!_0x547ef4)return null;
_0x1c65f6&&!_0x855463&&(_0x855463=_0x547ef4['_sprite']||'__default');
if('loaded'!==_0x35159f['_state']){
_0x547ef4['_sprite']=_0x855463,_0x547ef4['_ended']=!0x1;
var _0x1958fe=_0x547ef4['_id'];
return _0x35159f['_queue']['push']({
'event':'play','action':function(){
_0x35159f['play'](_0x1958fe);

}
}),_0x1958fe;

}if(_0x1c65f6&&!_0x547ef4['_paused'])return _0x13450||_0x35159f['_loadQueue']('play'),_0x547ef4['_id'];
_0x35159f['_webAudio']&&_0x193696['_autoResume']();
var _0x5a494d=Math['max'](0x0,0x0<_0x547ef4['_seek']?_0x547ef4['_seek']:_0x35159f['_sprite'][_0x855463][0x0]/0x3e8),_0x2b92fd=Math['max'](0x0,(_0x35159f['_sprite'][_0x855463][0x0]+_0x35159f['_sprite'][_0x855463][0x1])/0x3e8-_0x5a494d),_0x531789=0x3e8*_0x2b92fd/Math['abs'](_0x547ef4['_rate']),_0x18fcdc=_0x35159f['_sprite'][_0x855463][0x0]/0x3e8,_0x6c818f=(_0x35159f['_sprite'][_0x855463][0x0]+_0x35159f['_sprite'][_0x855463][0x1])/0x3e8;
_0x547ef4['_sprite']=_0x855463,_0x547ef4['_ended']=!0x1;
var _0x309e6e=function(){
_0x547ef4['_paused']=!0x1,_0x547ef4['_seek']=_0x5a494d,_0x547ef4['_start']=_0x18fcdc,_0x547ef4['_stop']=_0x6c818f,_0x547ef4['_loop']=!(!_0x547ef4['_loop']&&!_0x35159f['_sprite'][_0x855463][0x2]);

};
if(_0x5a494d>=_0x6c818f)_0x35159f['_ended'](_0x547ef4);
else{
var _0x4f3547=_0x547ef4['_node'];
if(_0x35159f['_webAudio'])_0x1c65f6=function(){
_0x35159f['_playLock']=!0x1,_0x309e6e(),_0x35159f['_refreshBuffer'](_0x547ef4),_0x4f3547['gain']['setValueAtTime'](_0x547ef4['_muted']||_0x35159f['_muted']?0x0:_0x547ef4['_volume'],_0x193696['ctx']['currentTime']),_0x547ef4['_playStart']=_0x193696['ctx']['currentTime'],'undefined'===typeof _0x4f3547['bufferSource']['start']?_0x547ef4['_loop']?_0x4f3547['bufferSource']['noteGrainOn'](0x0,_0x5a494d,0x15180):_0x4f3547['bufferSource']['noteGrainOn'](0x0,_0x5a494d,_0x2b92fd):_0x547ef4['_loop']?_0x4f3547['bufferSource']['start'](0x0,_0x5a494d,0x15180):_0x4f3547['bufferSource']['start'](0x0,_0x5a494d,_0x2b92fd),Infinity!==_0x531789&&(_0x35159f['_endTimers'][_0x547ef4['_id']]=setTimeout(_0x35159f['_ended']['bind'](_0x35159f,_0x547ef4),_0x531789)),_0x13450||setTimeout(function(){
_0x35159f['_emit']('play',_0x547ef4['_id']),_0x35159f['_loadQueue']();

},0x0);

},'running'===_0x193696['state']&&'interrupted'!==_0x193696['ctx']['state']?_0x1c65f6():(_0x35159f['_playLock']=!0x0,_0x35159f['once']('resume',_0x1c65f6),_0x35159f['_clearTimer'](_0x547ef4['_id']));
else{
var _0x11f319=function(){
_0x4f3547['currentTime']=_0x5a494d,_0x4f3547['muted']=_0x547ef4['_muted']||_0x35159f['_muted']||_0x193696['_muted']||_0x4f3547['muted'],_0x4f3547['volume']=_0x547ef4['_volume']*_0x193696['volume'](),_0x4f3547['playbackRate']=_0x547ef4['_rate'];
try{
var _0x1f6d2e=_0x4f3547['play']();
_0x1f6d2e&&'undefined'!==typeof Promise&&(_0x1f6d2e instanceof Promise||'function'===typeof _0x1f6d2e['then'])?(_0x35159f['_playLock']=!0x0,_0x309e6e(),_0x1f6d2e['then'](function(){
_0x35159f['_playLock']=!0x1,_0x4f3547['_unlocked']=!0x0,_0x13450||(_0x35159f['_emit']('play',_0x547ef4['_id']),_0x35159f['_loadQueue']());

})['catch'](function(){
_0x35159f['_playLock']=!0x1,_0x35159f['_emit']('playerror',_0x547ef4['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x547ef4['_ended']=!0x0,_0x547ef4['_paused']=!0x0;

})):_0x13450||(_0x35159f['_playLock']=!0x1,_0x309e6e(),_0x35159f['_emit']('play',_0x547ef4['_id']),_0x35159f['_loadQueue']()),_0x4f3547['playbackRate']=_0x547ef4['_rate'],_0x4f3547['paused']?_0x35159f['_emit']('playerror',_0x547ef4['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x855463||_0x547ef4['_loop']?_0x35159f['_endTimers'][_0x547ef4['_id']]=setTimeout(_0x35159f['_ended']['bind'](_0x35159f,_0x547ef4),_0x531789):(_0x35159f['_endTimers'][_0x547ef4['_id']]=function(){
_0x35159f['_ended'](_0x547ef4),_0x4f3547['removeEventListener']('ended',_0x35159f['_endTimers'][_0x547ef4['_id']],!0x1);

},_0x4f3547['addEventListener']('ended',_0x35159f['_endTimers'][_0x547ef4['_id']],!0x1));

}catch(_0x654854){
_0x35159f['_emit']('playerror',_0x547ef4['_id'],_0x654854);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x4f3547['src']&&(_0x4f3547['src']=_0x35159f['_src'],_0x4f3547['load']()),_0x1c65f6=window&&window['ejecta']||!_0x4f3547['readyState']&&_0x193696['_navigator']['isCocoonJS'];
if(0x3<=_0x4f3547['readyState']||_0x1c65f6)_0x11f319();
else{
_0x35159f['_playLock']=!0x0;
var _0xbdf900=function(){
_0x11f319(),_0x4f3547['removeEventListener'](_0x193696['_canPlayEvent'],_0xbdf900,!0x1);

};
_0x4f3547['addEventListener'](_0x193696['_canPlayEvent'],_0xbdf900,!0x1),_0x35159f['_clearTimer'](_0x547ef4['_id']);

}
}return _0x547ef4['_id'];

}
},'pause':function(_0x424bb2,_0x43330b){
var _0x394493=this;
if('loaded'!==_0x394493['_state']||_0x394493['_playLock'])return _0x394493['_queue']['push']({
'event':'pause','action':function(){
_0x394493['pause'](_0x424bb2);

}
}),_0x394493;
for(var _0x4a8948=_0x394493['_getSoundIds'](_0x424bb2),_0x5f2b94=0x0;
_0x5f2b94<_0x4a8948['length'];
_0x5f2b94++){
_0x394493['_clearTimer'](_0x4a8948[_0x5f2b94]);
var _0x27ae1d=_0x394493['_soundById'](_0x4a8948[_0x5f2b94]);
if(_0x27ae1d&&!_0x27ae1d['_paused']&&(_0x27ae1d['_seek']=_0x394493['seek'](_0x4a8948[_0x5f2b94]),_0x27ae1d['_rateSeek']=0x0,_0x27ae1d['_paused']=!0x0,_0x394493['_stopFade'](_0x4a8948[_0x5f2b94]),_0x27ae1d['_node'])){
if(_0x394493['_webAudio']){
if(!_0x27ae1d['_node']['bufferSource'])continue;
'undefined'===typeof _0x27ae1d['_node']['bufferSource']['stop']?_0x27ae1d['_node']['bufferSource']['noteOff'](0x0):_0x27ae1d['_node']['bufferSource']['stop'](0x0),_0x394493['_cleanBuffer'](_0x27ae1d['_node']);

}else(!isNaN(_0x27ae1d['_node']['duration'])||Infinity===_0x27ae1d['_node']['duration'])&&_0x27ae1d['_node']['pause']();

}_0x43330b||_0x394493['_emit']('pause',_0x27ae1d?_0x27ae1d['_id']:null);

}return _0x394493;

},'stop':function(_0x232781,_0x167e44){
var _0x5a658a=this;
if('loaded'!==_0x5a658a['_state']||_0x5a658a['_playLock'])return _0x5a658a['_queue']['push']({
'event':'stop','action':function(){
_0x5a658a['stop'](_0x232781);

}
}),_0x5a658a;
for(var _0x4bfe82=_0x5a658a['_getSoundIds'](_0x232781),_0x343c6d=0x0;
_0x343c6d<_0x4bfe82['length'];
_0x343c6d++){
_0x5a658a['_clearTimer'](_0x4bfe82[_0x343c6d]);
var _0xbaee97=_0x5a658a['_soundById'](_0x4bfe82[_0x343c6d]);
if(_0xbaee97){
_0xbaee97['_seek']=_0xbaee97['_start']||0x0,_0xbaee97['_rateSeek']=0x0,_0xbaee97['_paused']=!0x0,_0xbaee97['_ended']=!0x0,_0x5a658a['_stopFade'](_0x4bfe82[_0x343c6d]);
if(_0xbaee97['_node']){
if(_0x5a658a['_webAudio'])_0xbaee97['_node']['bufferSource']&&('undefined'===typeof _0xbaee97['_node']['bufferSource']['stop']?_0xbaee97['_node']['bufferSource']['noteOff'](0x0):_0xbaee97['_node']['bufferSource']['stop'](0x0),_0x5a658a['_cleanBuffer'](_0xbaee97['_node']));
else{
if(!isNaN(_0xbaee97['_node']['duration'])||Infinity===_0xbaee97['_node']['duration'])_0xbaee97['_node']['currentTime']=_0xbaee97['_start']||0x0,_0xbaee97['_node']['pause'](),Infinity===_0xbaee97['_node']['duration']&&_0x5a658a['_clearSound'](_0xbaee97['_node']);

}
}_0x167e44||_0x5a658a['_emit']('stop',_0xbaee97['_id']);

}
}return _0x5a658a;

},'mute':function(_0x15084b,_0x5e4232){
var _0x1dc3dc=this;
if('loaded'!==_0x1dc3dc['_state']||_0x1dc3dc['_playLock'])return _0x1dc3dc['_queue']['push']({
'event':'mute','action':function(){
_0x1dc3dc['mute'](_0x15084b,_0x5e4232);

}
}),_0x1dc3dc;
if('undefined'===typeof _0x5e4232){
if('boolean'===typeof _0x15084b)_0x1dc3dc['_muted']=_0x15084b;
else return _0x1dc3dc['_muted'];

}for(var _0x23aded=_0x1dc3dc['_getSoundIds'](_0x5e4232),_0x35f70c=0x0;
_0x35f70c<_0x23aded['length'];
_0x35f70c++){
var _0x28baf9=_0x1dc3dc['_soundById'](_0x23aded[_0x35f70c]);
_0x28baf9&&(_0x28baf9['_muted']=_0x15084b,_0x28baf9['_interval']&&_0x1dc3dc['_stopFade'](_0x28baf9['_id']),_0x1dc3dc['_webAudio']&&_0x28baf9['_node']?_0x28baf9['_node']['gain']['setValueAtTime'](_0x15084b?0x0:_0x28baf9['_volume'],_0x193696['ctx']['currentTime']):_0x28baf9['_node']&&(_0x28baf9['_node']['muted']=_0x193696['_muted']?!0x0:_0x15084b),_0x1dc3dc['_emit']('mute',_0x28baf9['_id']));

}return _0x1dc3dc;

},'volume':function(){
var _0xf1d0f8=this,_0x27c58b=arguments,_0x259991,_0x379d74;
if(0x0===_0x27c58b['length'])return _0xf1d0f8['_volume'];
0x1===_0x27c58b['length']||0x2===_0x27c58b['length']&&'undefined'===typeof _0x27c58b[0x1]?0x0<=_0xf1d0f8['_getSoundIds']()['indexOf'](_0x27c58b[0x0])?_0x379d74=parseInt(_0x27c58b[0x0],0xa):_0x259991=parseFloat(_0x27c58b[0x0]):0x2<=_0x27c58b['length']&&(_0x259991=parseFloat(_0x27c58b[0x0]),_0x379d74=parseInt(_0x27c58b[0x1],0xa));
var _0x545c11;
if('undefined'!==typeof _0x259991&&0x0<=_0x259991&&0x1>=_0x259991){
if('loaded'!==_0xf1d0f8['_state']||_0xf1d0f8['_playLock'])return _0xf1d0f8['_queue']['push']({
'event':'volume','action':function(){
_0xf1d0f8['volume']['apply'](_0xf1d0f8,_0x27c58b);

}
}),_0xf1d0f8;
'undefined'===typeof _0x379d74&&(_0xf1d0f8['_volume']=_0x259991),_0x379d74=_0xf1d0f8['_getSoundIds'](_0x379d74);
for(var _0x2d88e0=0x0;
_0x2d88e0<_0x379d74['length'];
_0x2d88e0++)if(_0x545c11=_0xf1d0f8['_soundById'](_0x379d74[_0x2d88e0]))_0x545c11['_volume']=_0x259991,_0x27c58b[0x2]||_0xf1d0f8['_stopFade'](_0x379d74[_0x2d88e0]),_0xf1d0f8['_webAudio']&&_0x545c11['_node']&&!_0x545c11['_muted']?_0x545c11['_node']['gain']['setValueAtTime'](_0x259991,_0x193696['ctx']['currentTime']):_0x545c11['_node']&&!_0x545c11['_muted']&&(_0x545c11['_node']['volume']=_0x259991*_0x193696['volume']()),_0xf1d0f8['_emit']('volume',_0x545c11['_id']);

}else return(_0x545c11=_0x379d74?_0xf1d0f8['_soundById'](_0x379d74):_0xf1d0f8['_sounds'][0x0])?_0x545c11['_volume']:0x0;
return _0xf1d0f8;

},'fade':function(_0x307078,_0x11f5fd,_0x43d3aa,_0x27777f){
var _0x2bd14f=this;
if('loaded'!==_0x2bd14f['_state']||_0x2bd14f['_playLock'])return _0x2bd14f['_queue']['push']({
'event':'fade','action':function(){
_0x2bd14f['fade'](_0x307078,_0x11f5fd,_0x43d3aa,_0x27777f);

}
}),_0x2bd14f;
_0x307078=Math['min'](Math['max'](0x0,parseFloat(_0x307078)),0x1),_0x11f5fd=Math['min'](Math['max'](0x0,parseFloat(_0x11f5fd)),0x1),_0x43d3aa=parseFloat(_0x43d3aa),_0x2bd14f['volume'](_0x307078,_0x27777f);
for(var _0x57283d=_0x2bd14f['_getSoundIds'](_0x27777f),_0x4f71a5=0x0;
_0x4f71a5<_0x57283d['length'];
_0x4f71a5++){
var _0x5e7769=_0x2bd14f['_soundById'](_0x57283d[_0x4f71a5]);
if(_0x5e7769){
_0x27777f||_0x2bd14f['_stopFade'](_0x57283d[_0x4f71a5]);
if(_0x2bd14f['_webAudio']&&!_0x5e7769['_muted']){
var _0x122e21=_0x193696['ctx']['currentTime'],_0x22d071=_0x122e21+_0x43d3aa/0x3e8;
_0x5e7769['_volume']=_0x307078,_0x5e7769['_node']['gain']['setValueAtTime'](_0x307078,_0x122e21),_0x5e7769['_node']['gain']['linearRampToValueAtTime'](_0x11f5fd,_0x22d071);

}_0x2bd14f['_startFadeInterval'](_0x5e7769,_0x307078,_0x11f5fd,_0x43d3aa,_0x57283d[_0x4f71a5],'undefined'===typeof _0x27777f);

}
}return _0x2bd14f;

},'_startFadeInterval':function(_0x1e7bda,_0x4d2f1d,_0x18dc08,_0x273546,_0x449eac,_0x52f03b){
var _0xfa210a=this,_0x358a88=_0x4d2f1d,_0x30fe42=_0x18dc08-_0x4d2f1d;
_0x449eac=Math['abs'](_0x30fe42/0.01),_0x449eac=Math['max'](0x4,0x0<_0x449eac?_0x273546/_0x449eac:_0x273546);
var _0x263d67=Date['now']();
_0x1e7bda['_fadeTo']=_0x18dc08,_0x1e7bda['_interval']=setInterval(function(){
var _0x3efde7=(Date['now']()-_0x263d67)/_0x273546;
_0x263d67=Date['now'](),_0x358a88+=_0x30fe42*_0x3efde7,_0x358a88=0x0>_0x30fe42?Math['max'](_0x18dc08,_0x358a88):Math['min'](_0x18dc08,_0x358a88),_0x358a88=Math['round'](0x64*_0x358a88)/0x64,_0xfa210a['_webAudio']?_0x1e7bda['_volume']=_0x358a88:_0xfa210a['volume'](_0x358a88,_0x1e7bda['_id'],!0x0),_0x52f03b&&(_0xfa210a['_volume']=_0x358a88);
if(_0x18dc08<_0x4d2f1d&&_0x358a88<=_0x18dc08||_0x18dc08>_0x4d2f1d&&_0x358a88>=_0x18dc08)clearInterval(_0x1e7bda['_interval']),_0x1e7bda['_interval']=null,_0x1e7bda['_fadeTo']=null,_0xfa210a['volume'](_0x18dc08,_0x1e7bda['_id']),_0xfa210a['_emit']('fade',_0x1e7bda['_id']);

},_0x449eac);

},'_stopFade':function(_0x5d3e2a){
var _0x496620=this['_soundById'](_0x5d3e2a);
return _0x496620&&_0x496620['_interval']&&(this['_webAudio']&&_0x496620['_node']['gain']['cancelScheduledValues'](_0x193696['ctx']['currentTime']),clearInterval(_0x496620['_interval']),_0x496620['_interval']=null,this['volume'](_0x496620['_fadeTo'],_0x5d3e2a),_0x496620['_fadeTo']=null,this['_emit']('fade',_0x5d3e2a)),this;

},'loop':function(){
var _0x2a3b55=arguments,_0x4e8411,_0x557bd6;
if(0x0===_0x2a3b55['length'])return this['_loop'];
if(0x1===_0x2a3b55['length']){
if('boolean'===typeof _0x2a3b55[0x0])this['_loop']=_0x4e8411=_0x2a3b55[0x0];
else return(_0x2a3b55=this['_soundById'](parseInt(_0x2a3b55[0x0],0xa)))?_0x2a3b55['_loop']:!0x1;

}else 0x2===_0x2a3b55['length']&&(_0x4e8411=_0x2a3b55[0x0],_0x557bd6=parseInt(_0x2a3b55[0x1],0xa));
_0x557bd6=this['_getSoundIds'](_0x557bd6);
for(var _0xa6c1a9=0x0;
_0xa6c1a9<_0x557bd6['length'];
_0xa6c1a9++)if(_0x2a3b55=this['_soundById'](_0x557bd6[_0xa6c1a9])){
if(_0x2a3b55['_loop']=_0x4e8411,this['_webAudio']&&_0x2a3b55['_node']&&_0x2a3b55['_node']['bufferSource']&&(_0x2a3b55['_node']['bufferSource']['loop']=_0x4e8411))_0x2a3b55['_node']['bufferSource']['loopStart']=_0x2a3b55['_start']||0x0,_0x2a3b55['_node']['bufferSource']['loopEnd']=_0x2a3b55['_stop'];

}return this;

},'rate':function(){
var _0x59ffbe=this,_0x440e59=arguments,_0x3ca252,_0x334c8a;
0x0===_0x440e59['length']?_0x334c8a=_0x59ffbe['_sounds'][0x0]['_id']:0x1===_0x440e59['length']?0x0<=_0x59ffbe['_getSoundIds']()['indexOf'](_0x440e59[0x0])?_0x334c8a=parseInt(_0x440e59[0x0],0xa):_0x3ca252=parseFloat(_0x440e59[0x0]):0x2===_0x440e59['length']&&(_0x3ca252=parseFloat(_0x440e59[0x0]),_0x334c8a=parseInt(_0x440e59[0x1],0xa));
var _0x57f2b0;
if('number'===typeof _0x3ca252){
if('loaded'!==_0x59ffbe['_state']||_0x59ffbe['_playLock'])return _0x59ffbe['_queue']['push']({
'event':'rate','action':function(){
_0x59ffbe['rate']['apply'](_0x59ffbe,_0x440e59);

}
}),_0x59ffbe;
'undefined'===typeof _0x334c8a&&(_0x59ffbe['_rate']=_0x3ca252),_0x334c8a=_0x59ffbe['_getSoundIds'](_0x334c8a);
for(var _0x3cc7f1=0x0;
_0x3cc7f1<_0x334c8a['length'];
_0x3cc7f1++)if(_0x57f2b0=_0x59ffbe['_soundById'](_0x334c8a[_0x3cc7f1])){
_0x59ffbe['playing'](_0x334c8a[_0x3cc7f1])&&(_0x57f2b0['_rateSeek']=_0x59ffbe['seek'](_0x334c8a[_0x3cc7f1]),_0x57f2b0['_playStart']=_0x59ffbe['_webAudio']?_0x193696['ctx']['currentTime']:_0x57f2b0['_playStart']),_0x57f2b0['_rate']=_0x3ca252,_0x59ffbe['_webAudio']&&_0x57f2b0['_node']&&_0x57f2b0['_node']['bufferSource']?_0x57f2b0['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x3ca252,_0x193696['ctx']['currentTime']):_0x57f2b0['_node']&&(_0x57f2b0['_node']['playbackRate']=_0x3ca252);
var _0x4189c8=_0x59ffbe['seek'](_0x334c8a[_0x3cc7f1]),_0x4189c8=0x3e8*((_0x59ffbe['_sprite'][_0x57f2b0['_sprite']][0x0]+_0x59ffbe['_sprite'][_0x57f2b0['_sprite']][0x1])/0x3e8-_0x4189c8)/Math['abs'](_0x57f2b0['_rate']);
if(_0x59ffbe['_endTimers'][_0x334c8a[_0x3cc7f1]]||!_0x57f2b0['_paused'])_0x59ffbe['_clearTimer'](_0x334c8a[_0x3cc7f1]),_0x59ffbe['_endTimers'][_0x334c8a[_0x3cc7f1]]=setTimeout(_0x59ffbe['_ended']['bind'](_0x59ffbe,_0x57f2b0),_0x4189c8);
_0x59ffbe['_emit']('rate',_0x57f2b0['_id']);

}
}else return(_0x57f2b0=_0x59ffbe['_soundById'](_0x334c8a))?_0x57f2b0['_rate']:_0x59ffbe['_rate'];
return _0x59ffbe;

},'seek':function(){
var _0x3a8bdc=this,_0xecb4c5=arguments,_0x52c95d,_0x23dae3;
0x0===_0xecb4c5['length']?_0x23dae3=_0x3a8bdc['_sounds'][0x0]['_id']:0x1===_0xecb4c5['length']?0x0<=_0x3a8bdc['_getSoundIds']()['indexOf'](_0xecb4c5[0x0])?_0x23dae3=parseInt(_0xecb4c5[0x0],0xa):_0x3a8bdc['_sounds']['length']&&(_0x23dae3=_0x3a8bdc['_sounds'][0x0]['_id'],_0x52c95d=parseFloat(_0xecb4c5[0x0])):0x2===_0xecb4c5['length']&&(_0x52c95d=parseFloat(_0xecb4c5[0x0]),_0x23dae3=parseInt(_0xecb4c5[0x1],0xa));
if('undefined'===typeof _0x23dae3)return _0x3a8bdc;
if('loaded'!==_0x3a8bdc['_state']||_0x3a8bdc['_playLock'])return _0x3a8bdc['_queue']['push']({
'event':'seek','action':function(){
_0x3a8bdc['seek']['apply'](_0x3a8bdc,_0xecb4c5);

}
}),_0x3a8bdc;
var _0x1335ce=_0x3a8bdc['_soundById'](_0x23dae3);
if(_0x1335ce){
if('number'===typeof _0x52c95d&&0x0<=_0x52c95d){
var _0x4816d4=_0x3a8bdc['playing'](_0x23dae3);
_0x4816d4&&_0x3a8bdc['pause'](_0x23dae3,!0x0),_0x1335ce['_seek']=_0x52c95d,_0x1335ce['_ended']=!0x1,_0x3a8bdc['_clearTimer'](_0x23dae3),!_0x3a8bdc['_webAudio']&&_0x1335ce['_node']&&!isNaN(_0x1335ce['_node']['duration'])&&(_0x1335ce['_node']['currentTime']=_0x52c95d);
var _0x144909=function(){
_0x3a8bdc['_emit']('seek',_0x23dae3),_0x4816d4&&_0x3a8bdc['play'](_0x23dae3,!0x0);

};
if(_0x4816d4&&!_0x3a8bdc['_webAudio']){
var _0x7bb5a5=function(){
_0x3a8bdc['_playLock']?setTimeout(_0x7bb5a5,0x0):_0x144909();

};
setTimeout(_0x7bb5a5,0x0);

}else _0x144909();

}else return _0x3a8bdc['_webAudio']?(_0x52c95d=_0x3a8bdc['playing'](_0x23dae3)?_0x193696['ctx']['currentTime']-_0x1335ce['_playStart']:0x0,_0x1335ce['_seek']+((_0x1335ce['_rateSeek']?_0x1335ce['_rateSeek']-_0x1335ce['_seek']:0x0)+_0x52c95d*Math['abs'](_0x1335ce['_rate']))):_0x1335ce['_node']['currentTime'];

}return _0x3a8bdc;

},'playing':function(_0x1c6903){
if('number'===typeof _0x1c6903)return(_0x1c6903=this['_soundById'](_0x1c6903))?!_0x1c6903['_paused']:!0x1;
for(_0x1c6903=0x0;
_0x1c6903<this['_sounds']['length'];
_0x1c6903++)if(!this['_sounds'][_0x1c6903]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x3d9f16){
var _0x2aa712=this['_duration'];
return(_0x3d9f16=this['_soundById'](_0x3d9f16))&&(_0x2aa712=this['_sprite'][_0x3d9f16['_sprite']][0x1]/0x3e8),_0x2aa712;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x139618=this['_sounds'],_0x139558=0x0;
_0x139558<_0x139618['length'];
_0x139558++)_0x139618[_0x139558]['_paused']||this['stop'](_0x139618[_0x139558]['_id']),this['_webAudio']||(this['_clearSound'](_0x139618[_0x139558]['_node']),_0x139618[_0x139558]['_node']['removeEventListener']('error',_0x139618[_0x139558]['_errorFn'],!0x1),_0x139618[_0x139558]['_node']['removeEventListener'](_0x193696['_canPlayEvent'],_0x139618[_0x139558]['_loadFn'],!0x1),_0x193696['_releaseHtml5Audio'](_0x139618[_0x139558]['_node'])),delete _0x139618[_0x139558]['_node'],this['_clearTimer'](_0x139618[_0x139558]['_id']);
_0x139558=_0x193696['_howls']['indexOf'](this),0x0<=_0x139558&&_0x193696['_howls']['splice'](_0x139558,0x1),_0x139618=!0x0;
for(_0x139558=0x0;
_0x139558<_0x193696['_howls']['length'];
_0x139558++)if(_0x193696['_howls'][_0x139558]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x193696['_howls'][_0x139558]['_src'])){
_0x139618=!0x1;
break;

}return _0x11c5d4&&_0x139618&&delete _0x11c5d4[this['_src']],_0x193696['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x16f4e3,_0x3ef7e1,_0x19375f,_0x260efe){
return _0x16f4e3=this['_on'+_0x16f4e3],'function'===typeof _0x3ef7e1&&_0x16f4e3['push'](_0x260efe?{
'id':_0x19375f,'fn':_0x3ef7e1,'once':_0x260efe
}:{
'id':_0x19375f,'fn':_0x3ef7e1
}),this;

},'off':function(_0x3dd990,_0x30338b,_0x133533){
var _0x5662bf=this['_on'+_0x3dd990],_0x4f9bf7=0x0;
'number'===typeof _0x30338b&&(_0x133533=_0x30338b,_0x30338b=null);
if(_0x30338b||_0x133533)for(_0x4f9bf7=0x0;
_0x4f9bf7<_0x5662bf['length'];
_0x4f9bf7++){
if(_0x3dd990=_0x133533===_0x5662bf[_0x4f9bf7]['id'],_0x30338b===_0x5662bf[_0x4f9bf7]['fn']&&_0x3dd990||!_0x30338b&&_0x3dd990){
_0x5662bf['splice'](_0x4f9bf7,0x1);
break;

}
}else{
if(_0x3dd990)this['_on'+_0x3dd990]=[];
else{
_0x30338b=Object['keys'](this);
for(_0x4f9bf7=0x0;
_0x4f9bf7<_0x30338b['length'];
_0x4f9bf7++)0x0===_0x30338b[_0x4f9bf7]['indexOf']('_on')&&Array['isArray'](this[_0x30338b[_0x4f9bf7]])&&(this[_0x30338b[_0x4f9bf7]]=[]);

}
}return this;

},'once':function(_0x49c523,_0x56bd5d,_0x4cc6c8){
return this['on'](_0x49c523,_0x56bd5d,_0x4cc6c8,0x1),this;

},'_emit':function(_0x5b38f8,_0x54e138,_0x477481){
for(var _0x256e58=this['_on'+_0x5b38f8],_0x317937=_0x256e58['length']-0x1;
0x0<=_0x317937;
_0x317937--)if(!_0x256e58[_0x317937]['id']||_0x256e58[_0x317937]['id']===_0x54e138||'load'===_0x5b38f8)setTimeout(function(_0x22056c){
_0x22056c['call'](this,_0x54e138,_0x477481);

}['bind'](this,_0x256e58[_0x317937]['fn']),0x0),_0x256e58[_0x317937]['once']&&this['off'](_0x5b38f8,_0x256e58[_0x317937]['fn'],_0x256e58[_0x317937]['id']);
return this['_loadQueue'](_0x5b38f8),this;

},'_loadQueue':function(_0x7bae57){
if(0x0<this['_queue']['length']){
var _0x56b7eb=this['_queue'][0x0];
_0x56b7eb['event']===_0x7bae57&&(this['_queue']['shift'](),this['_loadQueue']()),_0x7bae57||_0x56b7eb['action']();

}return this;

},'_ended':function(_0x25900f){
var _0x372962=_0x25900f['_sprite'];
if(!this['_webAudio']&&_0x25900f['_node']&&!_0x25900f['_node']['paused']&&!_0x25900f['_node']['ended']&&_0x25900f['_node']['currentTime']<_0x25900f['_stop'])return setTimeout(this['_ended']['bind'](this,_0x25900f),0x64),this;
_0x372962=!(!_0x25900f['_loop']&&!this['_sprite'][_0x372962][0x2]),this['_emit']('end',_0x25900f['_id']),!this['_webAudio']&&_0x372962&&this['stop'](_0x25900f['_id'],!0x0)['play'](_0x25900f['_id']);
if(this['_webAudio']&&_0x372962){
this['_emit']('play',_0x25900f['_id']),_0x25900f['_seek']=_0x25900f['_start']||0x0,_0x25900f['_rateSeek']=0x0,_0x25900f['_playStart']=_0x193696['ctx']['currentTime'];
var _0x32baec=0x3e8*(_0x25900f['_stop']-_0x25900f['_start'])/Math['abs'](_0x25900f['_rate']);
this['_endTimers'][_0x25900f['_id']]=setTimeout(this['_ended']['bind'](this,_0x25900f),_0x32baec);

}return this['_webAudio']&&!_0x372962&&(_0x25900f['_paused']=!0x0,_0x25900f['_ended']=!0x0,_0x25900f['_seek']=_0x25900f['_start']||0x0,_0x25900f['_rateSeek']=0x0,this['_clearTimer'](_0x25900f['_id']),this['_cleanBuffer'](_0x25900f['_node']),_0x193696['_autoSuspend']()),!this['_webAudio']&&!_0x372962&&this['stop'](_0x25900f['_id'],!0x0),this;

},'_clearTimer':function(_0xcb5f4c){
if(this['_endTimers'][_0xcb5f4c]){
if('function'!==typeof this['_endTimers'][_0xcb5f4c])clearTimeout(this['_endTimers'][_0xcb5f4c]);
else{
var _0xcdaae8=this['_soundById'](_0xcb5f4c);
_0xcdaae8&&_0xcdaae8['_node']&&_0xcdaae8['_node']['removeEventListener']('ended',this['_endTimers'][_0xcb5f4c],!0x1);

}delete this['_endTimers'][_0xcb5f4c];

}return this;

},'_soundById':function(_0x3e5397){
for(var _0x407177=0x0;
_0x407177<this['_sounds']['length'];
_0x407177++)if(_0x3e5397===this['_sounds'][_0x407177]['_id'])return this['_sounds'][_0x407177];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x2a5036=0x0;
_0x2a5036<this['_sounds']['length'];
_0x2a5036++)if(this['_sounds'][_0x2a5036]['_ended'])return this['_sounds'][_0x2a5036]['reset']();
return new _0x371cd5(this);

},'_drain':function(){
var _0x498f11=this['_pool'],_0x31abc1=0x0,_0x19d17d=0x0;
if(!(this['_sounds']['length']<_0x498f11)){
for(_0x19d17d=0x0;
_0x19d17d<this['_sounds']['length'];
_0x19d17d++)this['_sounds'][_0x19d17d]['_ended']&&_0x31abc1++;
for(_0x19d17d=this['_sounds']['length']-0x1;
0x0<=_0x19d17d&&!(_0x31abc1<=_0x498f11);
_0x19d17d--)this['_sounds'][_0x19d17d]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x19d17d]['_node']&&this['_sounds'][_0x19d17d]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x19d17d,0x1),_0x31abc1--);

}
},'_getSoundIds':function(_0x41f814){
if('undefined'===typeof _0x41f814){
_0x41f814=[];
for(var _0xa5c6aa=0x0;
_0xa5c6aa<this['_sounds']['length'];
_0xa5c6aa++)_0x41f814['push'](this['_sounds'][_0xa5c6aa]['_id']);
return _0x41f814;

}return[_0x41f814];

},'_refreshBuffer':function(_0x2b4a10){
_0x2b4a10['_node']['bufferSource']=_0x193696['ctx']['createBufferSource'](),_0x2b4a10['_node']['bufferSource']['buffer']=_0x11c5d4[this['_src']],_0x2b4a10['_panner']?_0x2b4a10['_node']['bufferSource']['connect'](_0x2b4a10['_panner']):_0x2b4a10['_node']['bufferSource']['connect'](_0x2b4a10['_node']);
if(_0x2b4a10['_node']['bufferSource']['loop']=_0x2b4a10['_loop'])_0x2b4a10['_node']['bufferSource']['loopStart']=_0x2b4a10['_start']||0x0,_0x2b4a10['_node']['bufferSource']['loopEnd']=_0x2b4a10['_stop']||0x0;
return _0x2b4a10['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x2b4a10['_rate'],_0x193696['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x34c754){
var _0x11d2d3=_0x193696['_navigator']&&0x0<=_0x193696['_navigator']['vendor']['indexOf']('Apple');
if(_0x193696['_scratchBuffer']&&_0x34c754['bufferSource']&&(_0x34c754['bufferSource']['onended']=null,_0x34c754['bufferSource']['disconnect'](0x0),_0x11d2d3))try{
_0x34c754['bufferSource']['buffer']=_0x193696['_scratchBuffer'];

}catch(_0x1dddc9){

}return _0x34c754['bufferSource']=null,this;

},'_clearSound':function(_0x112645){
/MSIE |Trident\//['test'](_0x193696['_navigator']&&_0x193696['_navigator']['userAgent'])||(_0x112645['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x371cd5=function(_0x13f93){
this['_parent']=_0x13f93,this['init']();

};
_0x371cd5['prototype']={
'init':function(){
var _0x3a7191=this['_parent'];
return this['_muted']=_0x3a7191['_muted'],this['_loop']=_0x3a7191['_loop'],this['_volume']=_0x3a7191['_volume'],this['_rate']=_0x3a7191['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x193696['_counter'],_0x3a7191['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x5298a3=this['_parent'],_0x459488=_0x193696['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x5298a3['_webAudio']?(this['_node']='undefined'===typeof _0x193696['ctx']['createGain']?_0x193696['ctx']['createGainNode']():_0x193696['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x459488,_0x193696['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x193696['masterGain'])):_0x193696['noAudio']||(this['_node']=_0x193696['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x193696['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x5298a3['_src'],this['_node']['preload']=!0x0===_0x5298a3['_preload']?'auto':_0x5298a3['_preload'],this['_node']['volume']=_0x459488*_0x193696['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x29f451=this['_parent'];
return this['_muted']=_0x29f451['_muted'],this['_loop']=_0x29f451['_loop'],this['_volume']=_0x29f451['_volume'],this['_rate']=_0x29f451['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x193696['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x3e8d95=this['_parent'];
_0x3e8d95['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x3e8d95['_sprite'])['length']&&(_0x3e8d95['_sprite']={
'__default':[0x0,0x3e8*_0x3e8d95['_duration']]
}),'loaded'!==_0x3e8d95['_state']&&(_0x3e8d95['_state']='loaded',_0x3e8d95['_emit']('load'),_0x3e8d95['_loadQueue']()),this['_node']['removeEventListener'](_0x193696['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x11c5d4={

},_0x4c1c66=function(_0x34ad1f,_0x5d5d60){
var _0x1fa6cd=function(){
_0x5d5d60['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x4e0863=function(_0xd59d69){
_0xd59d69&&0x0<_0x5d5d60['_sounds']['length']?(_0x11c5d4[_0x5d5d60['_src']]=_0xd59d69,_0x53f6aa(_0x5d5d60,_0xd59d69)):_0x1fa6cd();

};
'undefined'!==typeof Promise&&0x1===_0x193696['ctx']['decodeAudioData']['length']?_0x193696['ctx']['decodeAudioData'](_0x34ad1f)['then'](_0x4e0863)['catch'](_0x1fa6cd):_0x193696['ctx']['decodeAudioData'](_0x34ad1f,_0x4e0863,_0x1fa6cd);

},_0x53f6aa=function(_0x91e28b,_0x486c13){
_0x486c13&&!_0x91e28b['_duration']&&(_0x91e28b['_duration']=_0x486c13['duration']),0x0===Object['keys'](_0x91e28b['_sprite'])['length']&&(_0x91e28b['_sprite']={
'__default':[0x0,0x3e8*_0x91e28b['_duration']]
}),'loaded'!==_0x91e28b['_state']&&(_0x91e28b['_state']='loaded',_0x91e28b['_emit']('load'),_0x91e28b['_loadQueue']());

},_0x12d1c1=function(){
if(_0x193696['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x193696['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x193696['ctx']=new webkitAudioContext():_0x193696['usingWebAudio']=!0x1;

}catch(_0x534cbc){
_0x193696['usingWebAudio']=!0x1;

}_0x193696['ctx']||(_0x193696['usingWebAudio']=!0x1);
var _0x2accd3=/iP(hone|od|ad)/['test'](_0x193696['_navigator']&&_0x193696['_navigator']['platform']),_0x5ca8f7=_0x193696['_navigator']&&_0x193696['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x5ca8f7=_0x5ca8f7?parseInt(_0x5ca8f7[0x1],0xa):null;
_0x2accd3&&_0x5ca8f7&&0x9>_0x5ca8f7&&(_0x2accd3=/safari/['test'](_0x193696['_navigator']&&_0x193696['_navigator']['userAgent']['toLowerCase']()),_0x193696['_navigator']&&!_0x2accd3&&(_0x193696['usingWebAudio']=!0x1)),_0x193696['usingWebAudio']&&(_0x193696['masterGain']='undefined'===typeof _0x193696['ctx']['createGain']?_0x193696['ctx']['createGainNode']():_0x193696['ctx']['createGain'](),_0x193696['masterGain']['gain']['setValueAtTime'](_0x193696['_muted']?0x0:_0x193696['_volume'],_0x193696['ctx']['currentTime']),_0x193696['masterGain']['connect'](_0x193696['ctx']['destination'])),_0x193696['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x193696,'Howl':_0x4cb45b
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x193696,exports['Howl']=_0x4cb45b),'undefined'!==typeof global?(global['HowlerGlobal']=_0x3271d5,global['Howler']=_0x193696,global['Howl']=_0x4cb45b,global['Sound']=_0x371cd5):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x3271d5,window['Howler']=_0x193696,window['Howl']=_0x4cb45b,window['Sound']=_0x371cd5);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x2a51fe){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x21d939=this['_howls']['length']-0x1;
0x0<=_0x21d939;
_0x21d939--)this['_howls'][_0x21d939]['stereo'](_0x2a51fe);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x92e1d9,_0x9886e4,_0xbe1c93){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x9886e4='number'!==typeof _0x9886e4?this['_pos'][0x1]:_0x9886e4,_0xbe1c93='number'!==typeof _0xbe1c93?this['_pos'][0x2]:_0xbe1c93;
if('number'===typeof _0x92e1d9)this['_pos']=[_0x92e1d9,_0x9886e4,_0xbe1c93],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x10aa50,_0x15b60e,_0x169bca,_0x1d00be,_0x340a26,_0x12cce9){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x14b90c=this['_orientation'];
_0x15b60e='number'!==typeof _0x15b60e?_0x14b90c[0x1]:_0x15b60e,_0x169bca='number'!==typeof _0x169bca?_0x14b90c[0x2]:_0x169bca,_0x1d00be='number'!==typeof _0x1d00be?_0x14b90c[0x3]:_0x1d00be,_0x340a26='number'!==typeof _0x340a26?_0x14b90c[0x4]:_0x340a26,_0x12cce9='number'!==typeof _0x12cce9?_0x14b90c[0x5]:_0x12cce9;
if('number'===typeof _0x10aa50)this['_orientation']=[_0x10aa50,_0x15b60e,_0x169bca,_0x1d00be,_0x340a26,_0x12cce9],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x10aa50,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x15b60e,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x169bca,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x1d00be,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x340a26,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x12cce9,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x10aa50,_0x15b60e,_0x169bca,_0x1d00be,_0x340a26,_0x12cce9);
else return _0x14b90c;
return this;

};
var _0x338dda=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x374a61){
return this['_orientation']=_0x374a61['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x374a61['stereo']||null,this['_pos']=_0x374a61['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x374a61['coneInnerAngle']?_0x374a61['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x374a61['coneOuterAngle']?_0x374a61['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x374a61['coneOuterGain']?_0x374a61['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x374a61['distanceModel']?_0x374a61['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x374a61['maxDistance']?_0x374a61['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x374a61['panningModel']?_0x374a61['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x374a61['refDistance']?_0x374a61['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x374a61['rolloffFactor']?_0x374a61['rolloffFactor']:0x1
},this['_onstereo']=_0x374a61['onstereo']?[{
'fn':_0x374a61['onstereo']
}]:[],this['_onpos']=_0x374a61['onpos']?[{
'fn':_0x374a61['onpos']
}]:[],this['_onorientation']=_0x374a61['onorientation']?[{
'fn':_0x374a61['onorientation']
}]:[],_0x338dda['call'](this,_0x374a61);

},Howl['prototype']['stereo']=function(_0x151092,_0x5e6da5){
var _0x2b7a01=this;
if(!_0x2b7a01['_webAudio'])return _0x2b7a01;
if('loaded'!==_0x2b7a01['_state'])return _0x2b7a01['_queue']['push']({
'event':'stereo','action':function(){
_0x2b7a01['stereo'](_0x151092,_0x5e6da5);

}
}),_0x2b7a01;
var _0x15631a='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x5e6da5){
if('number'===typeof _0x151092)_0x2b7a01['_stereo']=_0x151092,_0x2b7a01['_pos']=[_0x151092,0x0,0x0];
else return _0x2b7a01['_stereo'];

}for(var _0x11a5aa=_0x2b7a01['_getSoundIds'](_0x5e6da5),_0x4e71fa=0x0;
_0x4e71fa<_0x11a5aa['length'];
_0x4e71fa++){
var _0x5a8650=_0x2b7a01['_soundById'](_0x11a5aa[_0x4e71fa]);
if(_0x5a8650){
if('number'===typeof _0x151092)_0x5a8650['_stereo']=_0x151092,_0x5a8650['_pos']=[_0x151092,0x0,0x0],_0x5a8650['_node']&&(_0x5a8650['_pannerAttr']['panningModel']='equalpower',(!_0x5a8650['_panner']||!_0x5a8650['_panner']['pan'])&&_0x5350e2(_0x5a8650,_0x15631a),'spatial'===_0x15631a?'undefined'!==typeof _0x5a8650['_panner']['positionX']?(_0x5a8650['_panner']['positionX']['setValueAtTime'](_0x151092,Howler['ctx']['currentTime']),_0x5a8650['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x5a8650['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x5a8650['_panner']['setPosition'](_0x151092,0x0,0x0):_0x5a8650['_panner']['pan']['setValueAtTime'](_0x151092,Howler['ctx']['currentTime'])),_0x2b7a01['_emit']('stereo',_0x5a8650['_id']);
else return _0x5a8650['_stereo'];

}
}return _0x2b7a01;

},Howl['prototype']['pos']=function(_0x5e8982,_0x3ac54a,_0x219ba7,_0x156b5b){
var _0x5b0d78=this;
if(!_0x5b0d78['_webAudio'])return _0x5b0d78;
if('loaded'!==_0x5b0d78['_state'])return _0x5b0d78['_queue']['push']({
'event':'pos','action':function(){
_0x5b0d78['pos'](_0x5e8982,_0x3ac54a,_0x219ba7,_0x156b5b);

}
}),_0x5b0d78;
_0x3ac54a='number'!==typeof _0x3ac54a?0x0:_0x3ac54a,_0x219ba7='number'!==typeof _0x219ba7?-0.5:_0x219ba7;
if('undefined'===typeof _0x156b5b){
if('number'===typeof _0x5e8982)_0x5b0d78['_pos']=[_0x5e8982,_0x3ac54a,_0x219ba7];
else return _0x5b0d78['_pos'];

}for(var _0xd9efb8=_0x5b0d78['_getSoundIds'](_0x156b5b),_0x44e00e=0x0;
_0x44e00e<_0xd9efb8['length'];
_0x44e00e++){
var _0x4bf8de=_0x5b0d78['_soundById'](_0xd9efb8[_0x44e00e]);
if(_0x4bf8de){
if('number'===typeof _0x5e8982)_0x4bf8de['_pos']=[_0x5e8982,_0x3ac54a,_0x219ba7],_0x4bf8de['_node']&&((!_0x4bf8de['_panner']||_0x4bf8de['_panner']['pan'])&&_0x5350e2(_0x4bf8de,'spatial'),'undefined'!==typeof _0x4bf8de['_panner']['positionX']?(_0x4bf8de['_panner']['positionX']['setValueAtTime'](_0x5e8982,Howler['ctx']['currentTime']),_0x4bf8de['_panner']['positionY']['setValueAtTime'](_0x3ac54a,Howler['ctx']['currentTime']),_0x4bf8de['_panner']['positionZ']['setValueAtTime'](_0x219ba7,Howler['ctx']['currentTime'])):_0x4bf8de['_panner']['setPosition'](_0x5e8982,_0x3ac54a,_0x219ba7)),_0x5b0d78['_emit']('pos',_0x4bf8de['_id']);
else return _0x4bf8de['_pos'];

}
}return _0x5b0d78;

},Howl['prototype']['orientation']=function(_0x11a6a7,_0x3f06e8,_0x557f68,_0x2f78b3){
var _0x24e2ba=this;
if(!_0x24e2ba['_webAudio'])return _0x24e2ba;
if('loaded'!==_0x24e2ba['_state'])return _0x24e2ba['_queue']['push']({
'event':'orientation','action':function(){
_0x24e2ba['orientation'](_0x11a6a7,_0x3f06e8,_0x557f68,_0x2f78b3);

}
}),_0x24e2ba;
_0x3f06e8='number'!==typeof _0x3f06e8?_0x24e2ba['_orientation'][0x1]:_0x3f06e8,_0x557f68='number'!==typeof _0x557f68?_0x24e2ba['_orientation'][0x2]:_0x557f68;
if('undefined'===typeof _0x2f78b3){
if('number'===typeof _0x11a6a7)_0x24e2ba['_orientation']=[_0x11a6a7,_0x3f06e8,_0x557f68];
else return _0x24e2ba['_orientation'];

}for(var _0xe11b9f=_0x24e2ba['_getSoundIds'](_0x2f78b3),_0x355c42=0x0;
_0x355c42<_0xe11b9f['length'];
_0x355c42++){
var _0x5114be=_0x24e2ba['_soundById'](_0xe11b9f[_0x355c42]);
if(_0x5114be){
if('number'===typeof _0x11a6a7)_0x5114be['_orientation']=[_0x11a6a7,_0x3f06e8,_0x557f68],_0x5114be['_node']&&(_0x5114be['_panner']||(_0x5114be['_pos']||(_0x5114be['_pos']=_0x24e2ba['_pos']||[0x0,0x0,-0.5]),_0x5350e2(_0x5114be,'spatial')),'undefined'!==typeof _0x5114be['_panner']['orientationX']?(_0x5114be['_panner']['orientationX']['setValueAtTime'](_0x11a6a7,Howler['ctx']['currentTime']),_0x5114be['_panner']['orientationY']['setValueAtTime'](_0x3f06e8,Howler['ctx']['currentTime']),_0x5114be['_panner']['orientationZ']['setValueAtTime'](_0x557f68,Howler['ctx']['currentTime'])):_0x5114be['_panner']['setOrientation'](_0x11a6a7,_0x3f06e8,_0x557f68)),_0x24e2ba['_emit']('orientation',_0x5114be['_id']);
else return _0x5114be['_orientation'];

}
}return _0x24e2ba;

},Howl['prototype']['pannerAttr']=function(){
var _0x54ff93=arguments,_0x269b2f,_0x35373b;
if(!this['_webAudio'])return this;
if(0x0===_0x54ff93['length'])return this['_pannerAttr'];
if(0x1===_0x54ff93['length']){
if('object'===typeof _0x54ff93[0x0])_0x269b2f=_0x54ff93[0x0],'undefined'===typeof _0x35373b&&(_0x269b2f['pannerAttr']||(_0x269b2f['pannerAttr']={
'coneInnerAngle':_0x269b2f['coneInnerAngle'],'coneOuterAngle':_0x269b2f['coneOuterAngle'],'coneOuterGain':_0x269b2f['coneOuterGain'],'distanceModel':_0x269b2f['distanceModel'],'maxDistance':_0x269b2f['maxDistance'],'refDistance':_0x269b2f['refDistance'],'rolloffFactor':_0x269b2f['rolloffFactor'],'panningModel':_0x269b2f['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x269b2f['pannerAttr']['coneInnerAngle']?_0x269b2f['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x269b2f['pannerAttr']['coneOuterAngle']?_0x269b2f['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x269b2f['pannerAttr']['coneOuterGain']?_0x269b2f['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x269b2f['pannerAttr']['distanceModel']?_0x269b2f['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x269b2f['pannerAttr']['maxDistance']?_0x269b2f['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x269b2f['pannerAttr']['refDistance']?_0x269b2f['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x269b2f['pannerAttr']['rolloffFactor']?_0x269b2f['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x269b2f['pannerAttr']['panningModel']?_0x269b2f['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x54ff93=this['_soundById'](parseInt(_0x54ff93[0x0],0xa)))?_0x54ff93['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x54ff93['length']&&(_0x269b2f=_0x54ff93[0x0],_0x35373b=parseInt(_0x54ff93[0x1],0xa));
_0x35373b=this['_getSoundIds'](_0x35373b);
for(var _0x4448ff=0x0;
_0x4448ff<_0x35373b['length'];
_0x4448ff++)if(_0x54ff93=this['_soundById'](_0x35373b[_0x4448ff])){
var _0x3299fa=_0x54ff93['_pannerAttr'],_0x3299fa={
'coneInnerAngle':'undefined'!==typeof _0x269b2f['coneInnerAngle']?_0x269b2f['coneInnerAngle']:_0x3299fa['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x269b2f['coneOuterAngle']?_0x269b2f['coneOuterAngle']:_0x3299fa['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x269b2f['coneOuterGain']?_0x269b2f['coneOuterGain']:_0x3299fa['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x269b2f['distanceModel']?_0x269b2f['distanceModel']:_0x3299fa['distanceModel'],'maxDistance':'undefined'!==typeof _0x269b2f['maxDistance']?_0x269b2f['maxDistance']:_0x3299fa['maxDistance'],'refDistance':'undefined'!==typeof _0x269b2f['refDistance']?_0x269b2f['refDistance']:_0x3299fa['refDistance'],'rolloffFactor':'undefined'!==typeof _0x269b2f['rolloffFactor']?_0x269b2f['rolloffFactor']:_0x3299fa['rolloffFactor'],'panningModel':'undefined'!==typeof _0x269b2f['panningModel']?_0x269b2f['panningModel']:_0x3299fa['panningModel']
},_0x10cbaf=_0x54ff93['_panner'];
_0x10cbaf?(_0x10cbaf['coneInnerAngle']=_0x3299fa['coneInnerAngle'],_0x10cbaf['coneOuterAngle']=_0x3299fa['coneOuterAngle'],_0x10cbaf['coneOuterGain']=_0x3299fa['coneOuterGain'],_0x10cbaf['distanceModel']=_0x3299fa['distanceModel'],_0x10cbaf['maxDistance']=_0x3299fa['maxDistance'],_0x10cbaf['refDistance']=_0x3299fa['refDistance'],_0x10cbaf['rolloffFactor']=_0x3299fa['rolloffFactor'],_0x10cbaf['panningModel']=_0x3299fa['panningModel']):(_0x54ff93['_pos']||(_0x54ff93['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x5350e2(_0x54ff93,'spatial'));

}return this;

};
var _0x3315a8=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x3cc340=this['_parent'];
this['_orientation']=_0x3cc340['_orientation'],this['_stereo']=_0x3cc340['_stereo'],this['_pos']=_0x3cc340['_pos'],this['_pannerAttr']=_0x3cc340['_pannerAttr'],_0x3315a8['call'](this),this['_stereo']?_0x3cc340['stereo'](this['_stereo']):this['_pos']&&_0x3cc340['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x599bc9=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x27e4c8=this['_parent'];
return this['_orientation']=_0x27e4c8['_orientation'],this['_stereo']=_0x27e4c8['_stereo'],this['_pos']=_0x27e4c8['_pos'],this['_pannerAttr']=_0x27e4c8['_pannerAttr'],this['_stereo']?_0x27e4c8['stereo'](this['_stereo']):this['_pos']?_0x27e4c8['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x27e4c8['_refreshBuffer'](this)),_0x599bc9['call'](this);

};
var _0x5350e2=function(_0x90d272,_0x36d1c3){
'spatial'===(_0x36d1c3||'spatial')?(_0x90d272['_panner']=Howler['ctx']['createPanner'](),_0x90d272['_panner']['coneInnerAngle']=_0x90d272['_pannerAttr']['coneInnerAngle'],_0x90d272['_panner']['coneOuterAngle']=_0x90d272['_pannerAttr']['coneOuterAngle'],_0x90d272['_panner']['coneOuterGain']=_0x90d272['_pannerAttr']['coneOuterGain'],_0x90d272['_panner']['distanceModel']=_0x90d272['_pannerAttr']['distanceModel'],_0x90d272['_panner']['maxDistance']=_0x90d272['_pannerAttr']['maxDistance'],_0x90d272['_panner']['refDistance']=_0x90d272['_pannerAttr']['refDistance'],_0x90d272['_panner']['rolloffFactor']=_0x90d272['_pannerAttr']['rolloffFactor'],_0x90d272['_panner']['panningModel']=_0x90d272['_pannerAttr']['panningModel'],'undefined'!==typeof _0x90d272['_panner']['positionX']?(_0x90d272['_panner']['positionX']['setValueAtTime'](_0x90d272['_pos'][0x0],Howler['ctx']['currentTime']),_0x90d272['_panner']['positionY']['setValueAtTime'](_0x90d272['_pos'][0x1],Howler['ctx']['currentTime']),_0x90d272['_panner']['positionZ']['setValueAtTime'](_0x90d272['_pos'][0x2],Howler['ctx']['currentTime'])):_0x90d272['_panner']['setPosition'](_0x90d272['_pos'][0x0],_0x90d272['_pos'][0x1],_0x90d272['_pos'][0x2]),'undefined'!==typeof _0x90d272['_panner']['orientationX']?(_0x90d272['_panner']['orientationX']['setValueAtTime'](_0x90d272['_orientation'][0x0],Howler['ctx']['currentTime']),_0x90d272['_panner']['orientationY']['setValueAtTime'](_0x90d272['_orientation'][0x1],Howler['ctx']['currentTime']),_0x90d272['_panner']['orientationZ']['setValueAtTime'](_0x90d272['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x90d272['_panner']['setOrientation'](_0x90d272['_orientation'][0x0],_0x90d272['_orientation'][0x1],_0x90d272['_orientation'][0x2])):(_0x90d272['_panner']=Howler['ctx']['createStereoPanner'](),_0x90d272['_panner']['pan']['setValueAtTime'](_0x90d272['_stereo'],Howler['ctx']['currentTime'])),_0x90d272['_panner']['connect'](_0x90d272['_node']),_0x90d272['_paused']||_0x90d272['_parent']['pause'](_0x90d272['_id'],!0x0)['play'](_0x90d272['_id'],!0x0);

};

}()),!function(_0x3b4484,_0x3ab193){
'object'==typeof exports&&'undefined'!=typeof module?_0x3ab193():'function'==typeof define&&define['amd']?define(_0x3ab193):_0x3ab193();

}(0x0,function(){
function _0x130c30(_0x487d85){
var _0xf0d9fa=this['constructor'];
return this['then'](function(_0x2e7f5a){
return _0xf0d9fa['resolve'](_0x487d85())['then'](function(){
return _0x2e7f5a;

});

},function(_0x15588a){
return _0xf0d9fa['resolve'](_0x487d85())['then'](function(){
return _0xf0d9fa['reject'](_0x15588a);

});

});

}function _0x56bae0(){

}function _0x52200d(_0x17fc1e){
if(!(this instanceof _0x52200d))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x17fc1e)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x71c251(_0x17fc1e,this);

}function _0x5b3f59(_0xfd08f1,_0x403e70){
for(;
0x3===_0xfd08f1['_state'];
)_0xfd08f1=_0xfd08f1['_value'];
0x0!==_0xfd08f1['_state']?(_0xfd08f1['_handled']=!0x0,_0x52200d['_immediateFn'](function(){
var _0x376206=0x1===_0xfd08f1['_state']?_0x403e70['onFulfilled']:_0x403e70['onRejected'];
if(null!==_0x376206){
var _0x1a0f2c;
try{
_0x1a0f2c=_0x376206(_0xfd08f1['_value']);

}catch(_0x3d69cc){
return void _0x18ee2c(_0x403e70['promise'],_0x3d69cc);

}_0x1a8e13(_0x403e70['promise'],_0x1a0f2c);

}else(0x1===_0xfd08f1['_state']?_0x1a8e13:_0x18ee2c)(_0x403e70['promise'],_0xfd08f1['_value']);

})):_0xfd08f1['_deferreds']['push'](_0x403e70);

}function _0x1a8e13(_0x3df500,_0x5aa2aa){
try{
if(_0x5aa2aa===_0x3df500)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x5aa2aa&&('object'==typeof _0x5aa2aa||'function'==typeof _0x5aa2aa)){
var _0x397ba4=_0x5aa2aa['then'];
if(_0x5aa2aa instanceof _0x52200d)return _0x3df500['_state']=0x3,_0x3df500['_value']=_0x5aa2aa,void _0xa730df(_0x3df500);
if('function'==typeof _0x397ba4)return void _0x71c251(function(){
_0x397ba4['apply'](_0x5aa2aa,arguments);

},_0x3df500);

}_0x3df500['_state']=0x1,_0x3df500['_value']=_0x5aa2aa,_0xa730df(_0x3df500);

}catch(_0x44bf37){
_0x18ee2c(_0x3df500,_0x44bf37);

}
}function _0x18ee2c(_0x37fbb3,_0xde7b7d){
_0x37fbb3['_state']=0x2,_0x37fbb3['_value']=_0xde7b7d,_0xa730df(_0x37fbb3);

}function _0xa730df(_0x3ba2b3){
0x2===_0x3ba2b3['_state']&&0x0===_0x3ba2b3['_deferreds']['length']&&_0x52200d['_immediateFn'](function(){
_0x3ba2b3['_handled']||_0x52200d['_unhandledRejectionFn'](_0x3ba2b3['_value']);

});
for(var _0x7cbb75=0x0,_0x3e3721=_0x3ba2b3['_deferreds']['length'];
_0x3e3721>_0x7cbb75;
_0x7cbb75++)_0x5b3f59(_0x3ba2b3,_0x3ba2b3['_deferreds'][_0x7cbb75]);
_0x3ba2b3['_deferreds']=null;

}function _0x71c251(_0x2c558c,_0x42203b){
var _0x5a7e7e=!0x1;
try{
_0x2c558c(function(_0x5e0753){
_0x5a7e7e||(_0x5a7e7e=!0x0,_0x1a8e13(_0x42203b,_0x5e0753));

},function(_0x5b008e){
_0x5a7e7e||(_0x5a7e7e=!0x0,_0x18ee2c(_0x42203b,_0x5b008e));

});

}catch(_0x1d3a0c){
_0x5a7e7e||(_0x5a7e7e=!0x0,_0x18ee2c(_0x42203b,_0x1d3a0c));

}
}var _0x16858d=setTimeout;
_0x52200d['prototype']['catch']=function(_0xc76a74){
return this['then'](null,_0xc76a74);

},_0x52200d['prototype']['then']=function(_0x13dcfe,_0x1da87d){
var _0x32355c=new this['constructor'](_0x56bae0);
return _0x5b3f59(this,new function(_0x21550f,_0x367448,_0x3dedf1){
this['onFulfilled']='function'==typeof _0x21550f?_0x21550f:null,this['onRejected']='function'==typeof _0x367448?_0x367448:null,this['promise']=_0x3dedf1;

}(_0x13dcfe,_0x1da87d,_0x32355c)),_0x32355c;

},_0x52200d['prototype']['finally']=_0x130c30,_0x52200d['all']=function(_0x4113ee){
return new _0x52200d(function(_0x5867c5,_0x438204){
function _0x5223a7(_0x44e443,_0x4665af){
try{
if(_0x4665af&&('object'==typeof _0x4665af||'function'==typeof _0x4665af)){
var _0x1526a9=_0x4665af['then'];
if('function'==typeof _0x1526a9)return void _0x1526a9['call'](_0x4665af,function(_0x1f6fa2){
_0x5223a7(_0x44e443,_0x1f6fa2);

},_0x438204);

}_0x338a00[_0x44e443]=_0x4665af,0x0==--_0x35101f&&_0x5867c5(_0x338a00);

}catch(_0x1ef2ed){
_0x438204(_0x1ef2ed);

}
}if(!_0x4113ee||'undefined'==typeof _0x4113ee['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x338a00=Array['prototype']['slice']['call'](_0x4113ee);
if(0x0===_0x338a00['length'])return _0x5867c5([]);
for(var _0x35101f=_0x338a00['length'],_0x1b5447=0x0;
_0x338a00['length']>_0x1b5447;
_0x1b5447++)_0x5223a7(_0x1b5447,_0x338a00[_0x1b5447]);

});

},_0x52200d['resolve']=function(_0x106e5e){
return _0x106e5e&&'object'==typeof _0x106e5e&&_0x106e5e['constructor']===_0x52200d?_0x106e5e:new _0x52200d(function(_0x55c359){
_0x55c359(_0x106e5e);

});

},_0x52200d['reject']=function(_0x250435){
return new _0x52200d(function(_0x84fdfe,_0x5d70f7){
_0x5d70f7(_0x250435);

});

},_0x52200d['race']=function(_0x4d1bfc){
return new _0x52200d(function(_0x530d65,_0x506fae){
for(var _0x345b64=0x0,_0x27f004=_0x4d1bfc['length'];
_0x27f004>_0x345b64;
_0x345b64++)_0x4d1bfc[_0x345b64]['then'](_0x530d65,_0x506fae);

});

},_0x52200d['_immediateFn']='function'==typeof setImmediate&&function(_0x1e4947){
setImmediate(_0x1e4947);

}||function(_0x35c9f4){
_0x16858d(_0x35c9f4,0x0);

},_0x52200d['_unhandledRejectionFn']=function(_0x556008){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x556008);

};
var _0x140bd8=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x140bd8?_0x140bd8['Promise']['prototype']['finally']||(_0x140bd8['Promise']['prototype']['finally']=_0x130c30):_0x140bd8['Promise']=_0x52200d;

}),(function(){
function _0x15c620(_0x4b046b,_0x422e45){
document['addEventListener']?_0x4b046b['addEventListener']('scroll',_0x422e45,!0x1):_0x4b046b['attachEvent']('scroll',_0x422e45);

}function _0x3dd2b0(_0x32a4a0){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x32a4a0)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x3a9d44(_0x3b3ce0,_0x8f8fe6){
_0x3b3ce0['a']['style']['cssText']='max-width:none;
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
font:'+_0x8f8fe6+';
';

}function _0x5b8ef4(_0x497bfe){
var _0x2f39c5=_0x497bfe['a']['offsetWidth'],_0x22c6f6=_0x2f39c5+0x64;
return _0x497bfe['f']['style']['width']=_0x22c6f6+'px',_0x497bfe['c']['scrollLeft']=_0x22c6f6,_0x497bfe['b']['scrollLeft']=_0x497bfe['b']['scrollWidth']+0x64,_0x497bfe['g']!==_0x2f39c5?(_0x497bfe['g']=_0x2f39c5,!0x0):!0x1;

}function _0x94b674(_0x201c62,_0xbb3f){
function _0x2686e1(){
var _0x2eed38=_0x148d08;
_0x5b8ef4(_0x2eed38)&&_0x2eed38['a']['parentNode']&&_0xbb3f(_0x2eed38['g']);

}var _0x148d08=_0x201c62;
_0x15c620(_0x201c62['b'],_0x2686e1),_0x15c620(_0x201c62['c'],_0x2686e1),_0x5b8ef4(_0x201c62);

}function _0x2d5095(_0x536285,_0x50ece8){
var _0x4541ad=_0x50ece8||{

};
this['family']=_0x536285,this['style']=_0x4541ad['style']||'normal',this['weight']=_0x4541ad['weight']||'normal',this['stretch']=_0x4541ad['stretch']||'normal';

}function _0x270edf(){
return null===_0x39a033&&(_0x39a033=!!document['fonts']),_0x39a033;

}function _0x5d2d99(){
if(null===_0x543ad3){
var _0x2d5a7d=document['createElement']('div');
try{
_0x2d5a7d['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x4db4e3){

}_0x543ad3=''!==_0x2d5a7d['style']['font'];

}return _0x543ad3;

}function _0x52fbd4(_0xd9f217,_0x14c3fa){
return[_0xd9f217['style'],_0xd9f217['weight'],_0x5d2d99()?_0xd9f217['stretch']:'','100px',_0x14c3fa]['join']('\x20');

}var _0x206958=null,_0x2fc224=null,_0x543ad3=null,_0x39a033=null;
_0x2d5095['prototype']['load']=function(_0x1e959b,_0x67cbcd){
var _0x4226d6=this,_0x4a84f9=_0x1e959b||'BESbswy',_0x240a09=0x0,_0xa8d179=_0x67cbcd||0xbb8,_0x45fb71=new Date()['getTime']();
return new Promise(function(_0x7ddddc,_0x1d782a){
var _0x5c800c;
if(_0x5c800c=_0x270edf())null===_0x2fc224&&(_0x270edf()&&/Apple/['test'](window['navigator']['vendor'])?(_0x5c800c=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x2fc224=!!_0x5c800c&&0x25b>parseInt(_0x5c800c[0x1],0xa)):_0x2fc224=!0x1),_0x5c800c=!_0x2fc224;
if(_0x5c800c){
_0x5c800c=new Promise(function(_0x39d390,_0x460608){
function _0x21fd4d(){
new Date()['getTime']()-_0x45fb71>=_0xa8d179?_0x460608(Error(''+_0xa8d179+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x52fbd4(_0x4226d6,'\x22'+_0x4226d6['family']+'\x22'),_0x4a84f9)['then'](function(_0x41d0ee){
0x1<=_0x41d0ee['length']?_0x39d390():setTimeout(_0x21fd4d,0x19);

},_0x460608);

}_0x21fd4d();

});
var _0x4a1b14=new Promise(function(_0x1f9e70,_0x1653f8){
_0x240a09=setTimeout(function(){
_0x1653f8(Error(''+_0xa8d179+'ms\x20timeout\x20exceeded'));

},_0xa8d179);

});
Promise['race']([_0x4a1b14,_0x5c800c])['then'](function(){
clearTimeout(_0x240a09),_0x7ddddc(_0x4226d6);

},_0x1d782a);

}else{
var _0x4bde8a=function(){
function _0x943c22(){
var _0x335f1c;
if(_0x335f1c=-0x1!=_0x38a39a&&-0x1!=_0x27a5a4||-0x1!=_0x38a39a&&-0x1!=_0x4a1889||-0x1!=_0x27a5a4&&-0x1!=_0x4a1889)(_0x335f1c=_0x38a39a!=_0x27a5a4&&_0x38a39a!=_0x4a1889&&_0x27a5a4!=_0x4a1889)||(null===_0x206958&&(_0x335f1c=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x206958=!!_0x335f1c&&(0x218>parseInt(_0x335f1c[0x1],0xa)||0x218===parseInt(_0x335f1c[0x1],0xa)&&0xb>=parseInt(_0x335f1c[0x2],0xa))),_0x335f1c=_0x206958&&(_0x38a39a==_0x25dd63&&_0x27a5a4==_0x25dd63&&_0x4a1889==_0x25dd63||_0x38a39a==_0x5165a4&&_0x27a5a4==_0x5165a4&&_0x4a1889==_0x5165a4||_0x38a39a==_0x23d85c&&_0x27a5a4==_0x23d85c&&_0x4a1889==_0x23d85c)),_0x335f1c=!_0x335f1c;
_0x335f1c&&(_0x1a3390['parentNode']&&_0x1a3390['parentNode']['removeChild'](_0x1a3390),clearTimeout(_0x240a09),_0x7ddddc(_0x4226d6));

}function _0x2a916b(){
if(new Date()['getTime']()-_0x45fb71>=_0xa8d179)_0x1a3390['parentNode']&&_0x1a3390['parentNode']['removeChild'](_0x1a3390),_0x1d782a(Error(''+_0xa8d179+'ms\x20timeout\x20exceeded'));
else{
var _0x2cf5a9=document['hidden'];
if(!0x0===_0x2cf5a9||void 0x0===_0x2cf5a9)_0x38a39a=_0x69972['a']['offsetWidth'],_0x27a5a4=_0x5464e4['a']['offsetWidth'],_0x4a1889=_0x4fc9fa['a']['offsetWidth'],_0x943c22();
_0x240a09=setTimeout(_0x2a916b,0x32);

}
}var _0x69972=new _0x3dd2b0(_0x4a84f9),_0x5464e4=new _0x3dd2b0(_0x4a84f9),_0x4fc9fa=new _0x3dd2b0(_0x4a84f9),_0x38a39a=-0x1,_0x27a5a4=-0x1,_0x4a1889=-0x1,_0x25dd63=-0x1,_0x5165a4=-0x1,_0x23d85c=-0x1,_0x1a3390=document['createElement']('div');
_0x1a3390['dir']='ltr',_0x3a9d44(_0x69972,_0x52fbd4(_0x4226d6,'sans-serif')),_0x3a9d44(_0x5464e4,_0x52fbd4(_0x4226d6,'serif')),_0x3a9d44(_0x4fc9fa,_0x52fbd4(_0x4226d6,'monospace')),_0x1a3390['appendChild'](_0x69972['a']),_0x1a3390['appendChild'](_0x5464e4['a']),_0x1a3390['appendChild'](_0x4fc9fa['a']),document['body']['appendChild'](_0x1a3390),_0x25dd63=_0x69972['a']['offsetWidth'],_0x5165a4=_0x5464e4['a']['offsetWidth'],_0x23d85c=_0x4fc9fa['a']['offsetWidth'],_0x2a916b(),_0x94b674(_0x69972,function(_0x5f0d78){
_0x38a39a=_0x5f0d78,_0x943c22();

}),_0x3a9d44(_0x69972,_0x52fbd4(_0x4226d6,'\x22'+_0x4226d6['family']+'\x22,sans-serif')),_0x94b674(_0x5464e4,function(_0x5a3942){
_0x27a5a4=_0x5a3942,_0x943c22();

}),_0x3a9d44(_0x5464e4,_0x52fbd4(_0x4226d6,'\x22'+_0x4226d6['family']+'\x22,serif')),_0x94b674(_0x4fc9fa,function(_0x34e594){
_0x4a1889=_0x34e594,_0x943c22();

}),_0x3a9d44(_0x4fc9fa,_0x52fbd4(_0x4226d6,'\x22'+_0x4226d6['family']+'\x22,monospace'));

};
document['body']?_0x4bde8a():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x3fcad7(){
document['removeEventListener']('DOMContentLoaded',_0x3fcad7),_0x4bde8a();

}):document['attachEvent']('onreadystatechange',function _0x254b04(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x254b04),_0x4bde8a();

});

}
});

},'object'===typeof module?module['exports']=_0x2d5095:(window['FontFaceObserver']=_0x2d5095,window['FontFaceObserver']['prototype']['load']=_0x2d5095['prototype']['load']);

}()),function(_0x321e81){
var _0x5d6631=(function(){
var _0x140fd2=!![];
return function(_0x179d76,_0x343c3f){
var _0x2e6796=_0x140fd2?function(){
if(_0x343c3f){
var _0xf3c38=_0x343c3f['apply'](_0x179d76,arguments);
return _0x343c3f=null,_0xf3c38;

}
}:function(){

};
return _0x140fd2=![],_0x2e6796;

};

}()),_0x502b94=_0x5d6631(this,function(){
var _0x396167=function(){
var _0x38cf5a;
try{
_0x38cf5a=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x3a6b18){
_0x38cf5a=window;

}return _0x38cf5a;

},_0x381623=_0x396167(),_0x1c8ffc=_0x381623['console']=_0x381623['console']||{

},_0x1d2d17=['log','warn','info','error','exception','table','trace'];
for(var _0x3b4aa4=0x0;
_0x3b4aa4<_0x1d2d17['length'];
_0x3b4aa4++){
var _0x35fb3c=_0x5d6631['constructor']['prototype']['bind'](_0x5d6631),_0x55cd62=_0x1d2d17[_0x3b4aa4],_0x49c869=_0x1c8ffc[_0x55cd62]||_0x35fb3c;
_0x35fb3c['__proto__']=_0x5d6631['bind'](_0x5d6631),_0x35fb3c['toString']=_0x49c869['toString']['bind'](_0x49c869),_0x1c8ffc[_0x55cd62]=_0x35fb3c;

}
});
_0x502b94(),Number['prototype']['map']=function(_0x106eb4,_0x1139b7,_0x3e8083,_0x229090){
return _0x3e8083+(_0x229090-_0x3e8083)*((this-_0x106eb4)/(_0x1139b7-_0x106eb4));

},Number['prototype']['limit']=function(_0x3c6dc1,_0x5639cf){
return Math['min'](_0x5639cf,Math['max'](_0x3c6dc1,this));

},Number['prototype']['round']=function(_0x4cc93b){
return _0x4cc93b=Math['pow'](0xa,_0x4cc93b||0x0),Math['round'](this*_0x4cc93b)/_0x4cc93b;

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

},Array['prototype']['erase']=function(_0x118245){
for(var _0x231775=this['length'];
_0x231775--;
)this[_0x231775]===_0x118245&&this['splice'](_0x231775,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x22e476){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x258fa6=Array['prototype']['slice']['call'](arguments,0x1),_0xecbba2=this,_0x3141ae=function(){

},_0x316885=function(){
return _0xecbba2['apply'](this instanceof _0x3141ae&&_0x22e476?this:_0x22e476,_0x258fa6['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x3141ae['prototype']=this['prototype'],_0x316885['prototype']=new _0x3141ae(),_0x316885;

},_0x321e81['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x321e81,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x321e81['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x4f22bb){
return'#'==_0x4f22bb['charAt'](0x0)?document['getElementById'](_0x4f22bb['substr'](0x1)):document['getElementsByTagName'](_0x4f22bb);

},'$new':function(_0x42759b){
return document['createElement'](_0x42759b);

},'copy':function(_0x27531e){
if(!_0x27531e||'object'!=typeof _0x27531e||_0x27531e instanceof HTMLElement||_0x27531e instanceof ig['Class'])return _0x27531e;
if(_0x27531e instanceof Array){
for(var _0x2b3e59=[],_0x1f2a7a=0x0,_0x508947=_0x27531e['length'];
_0x1f2a7a<_0x508947;
_0x1f2a7a++)_0x2b3e59[_0x1f2a7a]=ig['copy'](_0x27531e[_0x1f2a7a]);

}else{
for(_0x1f2a7a in(_0x2b3e59={

},_0x27531e))_0x2b3e59[_0x1f2a7a]=ig['copy'](_0x27531e[_0x1f2a7a]);

}return _0x2b3e59;

},'merge':function(_0x26b898,_0x22332a){
for(var _0x50feb3 in _0x22332a){
var _0x4ad157=_0x22332a[_0x50feb3];
if('object'!=typeof _0x4ad157||_0x4ad157 instanceof HTMLElement||_0x4ad157 instanceof ig['Class']||null===_0x4ad157)_0x26b898[_0x50feb3]=_0x4ad157;
else{
if(!_0x26b898[_0x50feb3]||'object'!=typeof _0x26b898[_0x50feb3])_0x26b898[_0x50feb3]=_0x4ad157 instanceof Array?[]:{

};
ig['merge'](_0x26b898[_0x50feb3],_0x4ad157);

}
}return _0x26b898;

},'ksort':function(_0x8ffeec){
if(!_0x8ffeec||'object'!=typeof _0x8ffeec)return[];
var _0x54c3d0=[],_0x4cf3a5=[],_0x42c99a;
for(_0x42c99a in _0x8ffeec)_0x54c3d0['push'](_0x42c99a);
_0x54c3d0['sort']();
for(_0x42c99a=0x0;
_0x42c99a<_0x54c3d0['length'];
_0x42c99a++)_0x4cf3a5['push'](_0x8ffeec[_0x54c3d0[_0x42c99a]]);
return _0x4cf3a5;

},'setVendorAttribute':function(_0x1659e8,_0xdc0dae,_0x59b305){
var _0x46eaf4=_0xdc0dae['charAt'](0x0)['toUpperCase']()+_0xdc0dae['substr'](0x1);
_0x1659e8[_0xdc0dae]='undefined'!==typeof _0x1659e8['imageSmoothingEnabled']?_0x1659e8['ms'+_0x46eaf4]=_0x1659e8['moz'+_0x46eaf4]=_0x1659e8['o'+_0x46eaf4]=_0x59b305:_0x1659e8['ms'+_0x46eaf4]=_0x1659e8['moz'+_0x46eaf4]=_0x1659e8['webkit'+_0x46eaf4]=_0x1659e8['o'+_0x46eaf4]=_0x59b305;

},'getVendorAttribute':function(_0x416534,_0x5ed786){
var _0x2d7530=_0x5ed786['charAt'](0x0)['toUpperCase']()+_0x5ed786['substr'](0x1);
return'undefined'!==typeof _0x416534['imageSmoothingEnabled']?_0x416534[_0x5ed786]||_0x416534['ms'+_0x2d7530]||_0x416534['moz'+_0x2d7530]||_0x416534['o'+_0x2d7530]:_0x416534[_0x5ed786]||_0x416534['ms'+_0x2d7530]||_0x416534['moz'+_0x2d7530]||_0x416534['webkit'+_0x2d7530]||_0x416534['o'+_0x2d7530];

},'normalizeVendorAttribute':function(_0x3c7821,_0x4f1b9d){
var _0x144589=ig['getVendorAttribute'](_0x3c7821,_0x4f1b9d);
!_0x3c7821[_0x4f1b9d]&&_0x144589&&(_0x3c7821[_0x4f1b9d]=_0x144589);

},'getImagePixels':function(_0x12ab1b,_0x2bd2d7,_0x315535,_0x21af28,_0x13250c){
var _0x8d2900=ig['$new']('canvas');
_0x8d2900['width']=_0x12ab1b['width'],_0x8d2900['height']=_0x12ab1b['height'];
var _0x20f4d1=_0x8d2900['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x8d2900,_0x20f4d1);
var _0x3f8e88=ig['getVendorAttribute'](_0x20f4d1,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x20f4d1,'getImageDataHD');
var _0x30cc2c=_0x12ab1b['width']/_0x3f8e88,_0x5152dd=_0x12ab1b['height']/_0x3f8e88;
return _0x8d2900['width']=Math['ceil'](_0x30cc2c),_0x8d2900['height']=Math['ceil'](_0x5152dd),_0x20f4d1['drawImage'](_0x12ab1b,0x0,0x0,_0x30cc2c,_0x5152dd),0x1===_0x3f8e88?_0x20f4d1['getImageData'](_0x2bd2d7,_0x315535,_0x21af28,_0x13250c):_0x20f4d1['getImageDataHD'](_0x2bd2d7,_0x315535,_0x21af28,_0x13250c);

},'module':function(_0x45832a){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x45832a]&&ig['modules'][_0x45832a]['body'])throw'Module\x20\x27'+_0x45832a+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x45832a,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x45832a]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x3fa472){
ig['_current']['body']=_0x3fa472,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x37636e){
ig['resources']['push'](_0x37636e);

},'setNocache':function(_0x4b1d26){
ig['nocache']=_0x4b1d26?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x3de86d,_0x30d623){
ig['modules'][_0x3de86d]={
'name':_0x3de86d,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x7848e9=ig['prefix']+ig['lib']+_0x3de86d['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x2c2dec=ig['$new']('script');
_0x2c2dec['type']='text/javascript',_0x2c2dec['src']=_0x7848e9,_0x2c2dec['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x2c2dec['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x3de86d+'\x20at\x20'+_0x7848e9+'\x20required\x20from\x20'+_0x30d623;

},ig['$']('head')[0x0]['appendChild'](_0x2c2dec);

},'_execModules':function(){
for(var _0x1aa00b=!0x1,_0x253aae=0x0;
_0x253aae<ig['_loadQueue']['length'];
_0x253aae++){
for(var _0x4791b9=ig['_loadQueue'][_0x253aae],_0x28a582=!0x0,_0x261544=0x0;
_0x261544<_0x4791b9['requires']['length'];
_0x261544++){
var _0xbef82d=_0x4791b9['requires'][_0x261544];
ig['modules'][_0xbef82d]?ig['modules'][_0xbef82d]['loaded']||(_0x28a582=!0x1):(_0x28a582=!0x1,ig['_loadScript'](_0xbef82d,_0x4791b9['name']));

}_0x28a582&&_0x4791b9['body']&&(ig['_loadQueue']['splice'](_0x253aae,0x1),_0x4791b9['loaded']=!0x0,_0x4791b9['body'](),_0x1aa00b=!0x0,_0x253aae--);

}if(_0x1aa00b)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x1aa00b=[];
for(_0x253aae=0x0;
_0x253aae<ig['_loadQueue']['length'];
_0x253aae++){
_0x28a582=[],_0xbef82d=ig['_loadQueue'][_0x253aae]['requires'];
for(_0x261544=0x0;
_0x261544<_0xbef82d['length'];
_0x261544++)_0x4791b9=ig['modules'][_0xbef82d[_0x261544]],(!_0x4791b9||!_0x4791b9['loaded'])&&_0x28a582['push'](_0xbef82d[_0x261544]);
_0x1aa00b['push'](ig['_loadQueue'][_0x253aae]['name']+'\x20(requires:\x20'+_0x28a582['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x1aa00b['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x321e81['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x321e81['innerWidth'],'height':_0x321e81['innerHeight']
},ig['ua']['screen']={
'width':_0x321e81['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x321e81['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x321e81||_0x321e81['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x321e81['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x321e81,'requestAnimationFrame');
if(_0x321e81['requestAnimationFrame']){
var _0x53711c=0x1,_0x250b9c={

};
_0x321e81['ig']['setAnimation']=function(_0xca6934,_0xcab311){
var _0x4d043d=_0x53711c++;
_0x250b9c[_0x4d043d]=!0x0;
var _0x28abf8=function(){
_0x250b9c[_0x4d043d]&&(_0x321e81['requestAnimationFrame'](_0x28abf8,_0xcab311),_0xca6934());

};
return _0x321e81['requestAnimationFrame'](_0x28abf8,_0xcab311),_0x4d043d;

},_0x321e81['ig']['clearAnimation']=function(_0x46fc56){
delete _0x250b9c[_0x46fc56];

};

}else _0x321e81['ig']['setAnimation']=function(_0x4a074a){
return _0x321e81['setInterval'](_0x4a074a,0x3e8/0x3c);

},_0x321e81['ig']['clearAnimation']=function(_0xaf2d5a){
_0x321e81['clearInterval'](_0xaf2d5a);

};
var _0x46dc07=!0x1,_0x55f426=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x173d69=0x0;
_0x321e81['ig']['Class']=function(){

};
var _0x26d94f=function(_0x2c923d){
var _0x7d53ea=this['prototype'],_0x1f0a03={

},_0x5b24d5;
for(_0x5b24d5 in _0x2c923d)'function'==typeof _0x2c923d[_0x5b24d5]&&'function'==typeof _0x7d53ea[_0x5b24d5]&&_0x55f426['test'](_0x2c923d[_0x5b24d5])?(_0x1f0a03[_0x5b24d5]=_0x7d53ea[_0x5b24d5],_0x7d53ea[_0x5b24d5]=function(_0x35a576,_0x12bc44){
return function(){
var _0x37bfa9=this['parent'];
this['parent']=_0x1f0a03[_0x35a576];
var _0x4cc3f1=_0x12bc44['apply'](this,arguments);
return this['parent']=_0x37bfa9,_0x4cc3f1;

};

}(_0x5b24d5,_0x2c923d[_0x5b24d5])):_0x7d53ea[_0x5b24d5]=_0x2c923d[_0x5b24d5];

};
_0x321e81['ig']['Class']['extend']=function(_0x2f0ce8){
function _0xabb53b(){
if(!_0x46dc07){
if(this['staticInstantiate']){
var _0x2784fc=this['staticInstantiate']['apply'](this,arguments);
if(_0x2784fc)return _0x2784fc;

}for(var _0x42620f in this)'object'==typeof this[_0x42620f]&&(this[_0x42620f]=ig['copy'](this[_0x42620f]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x3e4f1d=this['prototype'];
_0x46dc07=!0x0;
var _0x5c43c2=new this();
_0x46dc07=!0x1;
for(var _0x2a7ae5 in _0x2f0ce8)_0x5c43c2[_0x2a7ae5]='function'==typeof _0x2f0ce8[_0x2a7ae5]&&'function'==typeof _0x3e4f1d[_0x2a7ae5]&&_0x55f426['test'](_0x2f0ce8[_0x2a7ae5])?function(_0x2917a4,_0x188ff5){
return function(){
var _0x20388f=this['parent'];
this['parent']=_0x3e4f1d[_0x2917a4];
var _0x498212=_0x188ff5['apply'](this,arguments);
return this['parent']=_0x20388f,_0x498212;

};

}(_0x2a7ae5,_0x2f0ce8[_0x2a7ae5]):_0x2f0ce8[_0x2a7ae5];
return _0xabb53b['prototype']=_0x5c43c2,_0xabb53b['prototype']['constructor']=_0xabb53b,_0xabb53b['extend']=_0x321e81['ig']['Class']['extend'],_0xabb53b['inject']=_0x26d94f,_0xabb53b['classId']=_0x5c43c2['classId']=++_0x173d69,_0xabb53b;

},_0x321e81['ImpactMixin']&&ig['merge'](ig,_0x321e81['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x4ee974){
return ig['Image']['cache'][_0x4ee974]||null;

},'init':function(_0x4a084f){
this['path']=_0x4a084f,this['load']();

},'load':function(_0x221a3e){
this['loaded']?_0x221a3e&&_0x221a3e(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x221a3e||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x2dbfb5){
var _0x4f3fd4=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x5208db=this['width']*_0x2dbfb5,_0x23e2d1=this['height']*_0x2dbfb5,_0x258b93=ig['$new']('canvas');
_0x258b93['width']=_0x5208db,_0x258b93['height']=_0x23e2d1;
for(var _0x22c8a7=_0x258b93['getContext']('2d'),_0x48f0ed=_0x22c8a7['getImageData'](0x0,0x0,_0x5208db,_0x23e2d1),_0x217be2=0x0;
_0x217be2<_0x23e2d1;
_0x217be2++)for(var _0x3d1348=0x0;
_0x3d1348<_0x5208db;
_0x3d1348++){
var _0x36f284=0x4*(Math['floor'](_0x217be2/_0x2dbfb5)*this['width']+Math['floor'](_0x3d1348/_0x2dbfb5)),_0x829372=0x4*(_0x217be2*_0x5208db+_0x3d1348);
_0x48f0ed['data'][_0x829372]=_0x4f3fd4['data'][_0x36f284],_0x48f0ed['data'][_0x829372+0x1]=_0x4f3fd4['data'][_0x36f284+0x1],_0x48f0ed['data'][_0x829372+0x2]=_0x4f3fd4['data'][_0x36f284+0x2],_0x48f0ed['data'][_0x829372+0x3]=_0x4f3fd4['data'][_0x36f284+0x3];

}_0x22c8a7['putImageData'](_0x48f0ed,0x0,0x0),this['data']=_0x258b93;

},'draw':function(_0x591799,_0x2ee664,_0x70d7e7,_0x279a35,_0xd1af62,_0xfbfe02){
if(this['loaded']){
var _0x32ae14=ig['system']['scale'];
_0xd1af62=(_0xd1af62?_0xd1af62:this['width'])*_0x32ae14,_0xfbfe02=(_0xfbfe02?_0xfbfe02:this['height'])*_0x32ae14,ig['system']['context']['drawImage'](this['data'],_0x70d7e7?_0x70d7e7*_0x32ae14:0x0,_0x279a35?_0x279a35*_0x32ae14:0x0,_0xd1af62,_0xfbfe02,ig['system']['getDrawPos'](_0x591799),ig['system']['getDrawPos'](_0x2ee664),_0xd1af62,_0xfbfe02),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x1cec0a,_0x1568fd,_0x1016aa,_0x288594,_0x25fe46,_0x495c72,_0x2cb7af){
_0x25fe46=_0x25fe46?_0x25fe46:_0x288594;
if(this['loaded']&&!(_0x288594>this['width']||_0x25fe46>this['height'])){
var _0x51d3e3=ig['system']['scale'],_0x57775a=Math['floor'](_0x288594*_0x51d3e3),_0x3c88db=Math['floor'](_0x25fe46*_0x51d3e3),_0xa7c5aa=_0x495c72?-0x1:0x1,_0xf05d31=_0x2cb7af?-0x1:0x1;
if(_0x495c72||_0x2cb7af)ig['system']['context']['save'](),ig['system']['context']['scale'](_0xa7c5aa,_0xf05d31);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x1016aa*_0x288594)%this['width']*_0x51d3e3,Math['floor'](_0x1016aa*_0x288594/this['width'])*_0x25fe46*_0x51d3e3,_0x57775a,_0x3c88db,ig['system']['getDrawPos'](_0x1cec0a)*_0xa7c5aa-(_0x495c72?_0x57775a:0x0),ig['system']['getDrawPos'](_0x1568fd)*_0xf05d31-(_0x2cb7af?_0x3c88db:0x0),_0x57775a,_0x3c88db),(_0x495c72||_0x2cb7af)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x7ab5fe in ig['Image']['cache'])ig['Image']['cache'][_0x7ab5fe]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0xd0585){
this['_loadMetrics'](this['data']),this['parent'](_0xd0585);

},'widthForString':function(_0x34ac56){
if(-0x1!==_0x34ac56['indexOf']('\x0a')){
_0x34ac56=_0x34ac56['split']('\x0a');
for(var _0x2f4e2f=0x0,_0x8e475b=0x0;
_0x8e475b<_0x34ac56['length'];
_0x8e475b++)_0x2f4e2f=Math['max'](_0x2f4e2f,this['_widthForLine'](_0x34ac56[_0x8e475b]));
return _0x2f4e2f;

}return this['_widthForLine'](_0x34ac56);

},'_widthForLine':function(_0x17eeff){
for(var _0x22ab97=0x0,_0x3de8c1=0x0;
_0x3de8c1<_0x17eeff['length'];
_0x3de8c1++)_0x22ab97+=this['widthMap'][_0x17eeff['charCodeAt'](_0x3de8c1)-this['firstChar']]+this['letterSpacing'];
return _0x22ab97;

},'heightForString':function(_0x47ab8e){
return _0x47ab8e['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x3615bf,_0x3de699,_0x11dd32,_0x57f7f7){
'string'!=typeof _0x3615bf&&(_0x3615bf=_0x3615bf['toString']());
if(-0x1!==_0x3615bf['indexOf']('\x0a')){
_0x3615bf=_0x3615bf['split']('\x0a');
for(var _0x26bff8=this['height']+this['lineSpacing'],_0x338fdf=0x0;
_0x338fdf<_0x3615bf['length'];
_0x338fdf++)this['draw'](_0x3615bf[_0x338fdf],_0x3de699,_0x11dd32+_0x338fdf*_0x26bff8,_0x57f7f7);

}else{
if(_0x57f7f7==ig['Font']['ALIGN']['RIGHT']||_0x57f7f7==ig['Font']['ALIGN']['CENTER'])_0x338fdf=this['_widthForLine'](_0x3615bf),_0x3de699-=_0x57f7f7==ig['Font']['ALIGN']['CENTER']?_0x338fdf/0x2:_0x338fdf;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x338fdf=0x0;
_0x338fdf<_0x3615bf['length'];
_0x338fdf++)_0x57f7f7=_0x3615bf['charCodeAt'](_0x338fdf),_0x3de699+=this['_drawChar'](_0x57f7f7-this['firstChar'],_0x3de699,_0x11dd32);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x3615bf['length'];

}
},'_drawChar':function(_0x56353b,_0x421495,_0x200a35){
if(!this['loaded']||0x0>_0x56353b||_0x56353b>=this['indices']['length'])return 0x0;
var _0x26cf9a=ig['system']['scale'],_0xff92c1=this['widthMap'][_0x56353b]*_0x26cf9a,_0x153212=(this['height']-0x2)*_0x26cf9a;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x56353b]*_0x26cf9a,0x0,_0xff92c1,_0x153212,ig['system']['getDrawPos'](_0x421495),ig['system']['getDrawPos'](_0x200a35),_0xff92c1,_0x153212),this['widthMap'][_0x56353b]+this['letterSpacing'];

},'_loadMetrics':function(_0x1c96ed){
this['height']=_0x1c96ed['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x78d016=ig['getImagePixels'](_0x1c96ed,0x0,_0x1c96ed['height']-0x1,_0x1c96ed['width'],0x1),_0x2c2ec9=0x0,_0x393daf=0x0,_0x42e6f0=0x0;
_0x42e6f0<_0x1c96ed['width'];
_0x42e6f0++){
var _0x30225c=0x4*_0x42e6f0+0x3;
0x7f<_0x78d016['data'][_0x30225c]?_0x393daf++:0x80>_0x78d016['data'][_0x30225c]&&_0x393daf&&(this['widthMap']['push'](_0x393daf),this['indices']['push'](_0x42e6f0-_0x393daf),_0x2c2ec9++,_0x393daf=0x0);

}this['widthMap']['push'](_0x393daf),this['indices']['push'](_0x42e6f0-_0x393daf);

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
for(var _0xf3a454=new Audio(),_0x5a84fe=0x0;
_0x5a84fe<ig['Sound']['use']['length'];
_0x5a84fe++){
var _0x437645=ig['Sound']['use'][_0x5a84fe];
if(_0xf3a454['canPlayType'](_0x437645['mime'])){
this['format']=_0x437645;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x1b1922,_0x1a6b30,_0x2f5ec5){
var _0x4d5029=ig['prefix']+_0x1b1922['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x1b1922]){
if(_0x1a6b30&&this['clips'][_0x1b1922]['length']<ig['Sound']['channels'])for(_0x1a6b30=this['clips'][_0x1b1922]['length'];
_0x1a6b30<ig['Sound']['channels'];
_0x1a6b30++){
var _0x4d101e=new Audio(_0x4d5029);
_0x4d101e['load'](),this['clips'][_0x1b1922]['push'](_0x4d101e);

}return this['clips'][_0x1b1922][0x0];

}var _0x370994=new Audio(_0x4d5029);
_0x2f5ec5&&(_0x370994['addEventListener']('canplaythrough',function _0x196fee(_0x50d3b6){
_0x370994['removeEventListener']('canplaythrough',_0x196fee,!0x1),_0x2f5ec5(_0x1b1922,!0x0,_0x50d3b6);

},!0x1),_0x370994['addEventListener']('error',function(_0x34a5c8){
_0x2f5ec5(_0x1b1922,!0x1,_0x34a5c8);

},!0x1)),_0x370994['preload']='auto',_0x370994['load'](),this['clips'][_0x1b1922]=[_0x370994];
if(_0x1a6b30){
for(_0x1a6b30=0x1;
_0x1a6b30<ig['Sound']['channels'];
_0x1a6b30++)_0x4d101e=new Audio(_0x4d5029),_0x4d101e['load'](),this['clips'][_0x1b1922]['push'](_0x4d101e);

}return _0x370994;

},'get':function(_0x1eae18){
_0x1eae18=this['clips'][_0x1eae18];
for(var _0x4503ab=0x0,_0x27461f;
_0x27461f=_0x1eae18[_0x4503ab++];
)if(_0x27461f['paused']||_0x27461f['ended'])return _0x27461f['ended']&&(_0x27461f['currentTime']=0x0),_0x27461f;
return _0x1eae18[0x0]['pause'](),_0x1eae18[0x0]['currentTime']=0x0,_0x1eae18[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x53f481,_0x21784d){
if(ig['Sound']['enabled']){
var _0x4a6951=ig['soundManager']['load'](_0x53f481 instanceof ig['Sound']?_0x53f481['path']:_0x53f481,!0x1);
_0x4a6951['loop']=this['_loop'],_0x4a6951['volume']=this['_volume'],_0x4a6951['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x4a6951),_0x21784d&&(this['namedTracks'][_0x21784d]=_0x4a6951),this['currentTrack']||(this['currentTrack']=_0x4a6951);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x4a4574){
if(_0x4a4574&&this['namedTracks'][_0x4a4574])_0x4a4574=this['namedTracks'][_0x4a4574],_0x4a4574!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x4a4574);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x2b4a4b){
this['_loop']=_0x2b4a4b;
for(var _0x5d2b2e in this['tracks'])this['tracks'][_0x5d2b2e]['loop']=_0x2b4a4b;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x2273fa){
this['_volume']=_0x2273fa['limit'](0x0,0x1);
for(var _0x14e3e9 in this['tracks'])this['tracks'][_0x14e3e9]['volume']=this['_volume'];

},'fadeOut':function(_0x3f26c6){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x3f26c6),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x1faff2=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x1faff2?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x1faff2;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x1f5de2,_0x3b9c05){
this['path']=_0x1f5de2,this['multiChannel']=!0x1!==_0x3b9c05,this['load']();

},'load':function(_0x281a82){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x281a82):ig['addResource'](this):_0x281a82&&_0x281a82(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0xfdc018,_0x531f8e){
this['gameClass']=_0xfdc018,this['resources']=_0x531f8e,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0xadfb21=0x0;
_0xadfb21<this['resources']['length'];
_0xadfb21++)this['_unloaded']['push'](this['resources'][_0xadfb21]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x4322b4=0x0;
_0x4322b4<this['resources']['length'];
_0x4322b4++)this['loadResource'](this['resources'][_0x4322b4]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x2e76f5){
_0x2e76f5['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x2c6a83,_0x3cc0e4){
if(_0x3cc0e4)this['_unloaded']['erase'](_0x2c6a83);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x2c6a83;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x55c7a8){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x55c7a8||0x0;

},'set':function(_0x18f97c){
this['target']=_0x18f97c||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x2abe91=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x2abe91;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x31afbd=Date['now']();
ig['Timer']['time']+=Math['min']((_0x31afbd-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x31afbd;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x5a483a,_0x55710e,_0x440443,_0x533d9f,_0x3ef50b){
this['fps']=_0x55710e,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x5a483a),this['resize'](_0x440443,_0x533d9f,_0x3ef50b),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x31e84f,_0x342ef6,_0xb3869a){
this['width']=_0x31e84f,this['height']=_0x342ef6,this['scale']=_0xb3869a||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x13bdba){
this['running']?this['newGameClass']=_0x13bdba:this['setGameNow'](_0x13bdba);

},'setGameNow':function(_0x45ac19){
ig['game']=new _0x45ac19(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x2251c0){
if('function'==typeof _0x2251c0['run'])this['delegate']=_0x2251c0,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']),this['running']=!0x0;

},'clear':function(_0x454f3f){
this['context']['fillStyle']=_0x454f3f,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x4023ce){
return Math['round'](_0x4023ce)*this['scale'];

},'SMOOTH':function(_0x158af8){
return Math['round'](_0x158af8*this['scale']);

},'SUBPIXEL':function(_0x19e836){
return _0x19e836*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x5ed2cf,_0x14095f){
ig['setVendorAttribute'](_0x14095f,'imageSmoothingEnabled',!0x1),_0x5ed2cf['style']['imageRendering']='-moz-crisp-edges',_0x5ed2cf['style']['imageRendering']='-o-crisp-edges',_0x5ed2cf['style']['imageRendering']='-webkit-optimize-contrast',_0x5ed2cf['style']['imageRendering']='crisp-edges',_0x5ed2cf['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x1c43b8,_0xdb4555){
ig['setVendorAttribute'](_0xdb4555,'imageSmoothingEnabled',!0x0),_0x1c43b8['style']['imageRendering']='',_0x1c43b8['style']['msInterpolationMode']='';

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
var _0x151c22=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x151c22,!0x1),ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x151c22,!0x1),ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1),ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none');

}
},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1);

},'mousewheel':function(_0x4f4aa7){
var _0x170928=this['bindings'][0x0<(_0x4f4aa7['wheelDelta']?_0x4f4aa7['wheelDelta']:-0x1*_0x4f4aa7['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x170928&&(this['actions'][_0x170928]=!0x0,this['presses'][_0x170928]=!0x0,this['delayedKeyup'][_0x170928]=!0x0,_0x4f4aa7['stopPropagation'](),_0x4f4aa7['preventDefault']());

},'mousemove':function(_0x279073){
var _0x2438a7=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2438a7=ig['system']['scale']*(_0x2438a7/ ig['system']['realWidth']),_0x241689={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x241689=ig['system']['canvas']['getBoundingClientRect']()),_0x279073=_0x279073['touches']?_0x279073['touches'][0x0]:_0x279073,this['mouse']['x']=(_0x279073['clientX']-_0x241689['left'])/_0x2438a7,this['mouse']['y']=(_0x279073['clientY']-_0x241689['top'])/_0x2438a7;

},'contextmenu':function(_0x258c56){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x258c56['stopPropagation'](),_0x258c56['preventDefault']());

},'keydown':function(_0x5557ba){
var _0x448725=_0x5557ba['target']['tagName'];
if(!('INPUT'==_0x448725||'TEXTAREA'==_0x448725)){
if(_0x448725='keydown'==_0x5557ba['type']?_0x5557ba['keyCode']:0x2==_0x5557ba['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x5557ba['type']||'mousedown'==_0x5557ba['type'])&&this['mousemove'](_0x5557ba),_0x448725=this['bindings'][_0x448725])this['actions'][_0x448725]=!0x0,this['locks'][_0x448725]||(this['presses'][_0x448725]=!0x0,this['locks'][_0x448725]=!0x0),_0x5557ba['stopPropagation'](),_0x5557ba['preventDefault']();

}
},'keyup':function(_0x42f63b){
var _0x4f4e34=_0x42f63b['target']['tagName'];
if(!('INPUT'==_0x4f4e34||'TEXTAREA'==_0x4f4e34)){
if(_0x4f4e34=this['bindings']['keyup'==_0x42f63b['type']?_0x42f63b['keyCode']:0x2==_0x42f63b['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x4f4e34]=!0x0,_0x42f63b['stopPropagation'](),_0x42f63b['preventDefault']();

}
},'devicemotion':function(_0x113bf2){
this['accel']=_0x113bf2['accelerationIncludingGravity'];

},'bind':function(_0x2d8c1c,_0x29a7d7){
0x0>_0x2d8c1c?this['initMouse']():0x0<_0x2d8c1c&&this['initKeyboard'](),this['bindings'][_0x2d8c1c]=_0x29a7d7;

},'bindTouch':function(_0x1eee8e,_0x372b19){
var _0x35c34f=ig['$'](_0x1eee8e),_0x4d6293=this;
_0x35c34f['addEventListener']('touchstart',function(_0x4cf604){
_0x4d6293['touchStart'](_0x4cf604,_0x372b19);

},!0x1),_0x35c34f['addEventListener']('touchend',function(_0x292631){
_0x4d6293['touchEnd'](_0x292631,_0x372b19);

},!0x1),_0x35c34f['addEventListener']('MSPointerDown',function(_0x263b3f){
_0x4d6293['touchStart'](_0x263b3f,_0x372b19);

},!0x1),_0x35c34f['addEventListener']('MSPointerUp',function(_0x2b9742){
_0x4d6293['touchEnd'](_0x2b9742,_0x372b19);

},!0x1);

},'unbind':function(_0x11eec1){
this['delayedKeyup'][this['bindings'][_0x11eec1]]=!0x0,this['bindings'][_0x11eec1]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x3db54e){
return this['actions'][_0x3db54e];

},'pressed':function(_0x303b9a){
return this['presses'][_0x303b9a];

},'released':function(_0x1a59d5){
return!!this['delayedKeyup'][_0x1a59d5];

},'clearPressed':function(){
for(var _0x5aedd4 in this['delayedKeyup'])this['actions'][_0x5aedd4]=!0x1,this['locks'][_0x5aedd4]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x4a86fd,_0x46de1b){
return this['actions'][_0x46de1b]=!0x0,this['presses'][_0x46de1b]=!0x0,_0x4a86fd['stopPropagation'](),_0x4a86fd['preventDefault'](),!0x1;

},'touchEnd':function(_0x1ff4b3,_0xad25da){
return this['delayedKeyup'][_0xad25da]=!0x0,_0x1ff4b3['stopPropagation'](),_0x1ff4b3['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x1ca2ce,_0x3f0e1e,_0xc5d65b,_0x18ee96,_0x6fd2d4,_0x178bb2,_0x252642){
ig['system']=new ig['System'](_0x1ca2ce,_0xc5d65b,_0x18ee96,_0x6fd2d4,_0x178bb2||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x252642||ig['Loader'])(_0x3f0e1e,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x36d41d,_0x2af9b8,_0xb2e474){
this['width']=_0x2af9b8,this['height']=_0xb2e474,this['image']=new ig['Image'](_0x36d41d);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x44c82b,_0x18f436,_0x514b1d,_0x346377){
this['sheet']=_0x44c82b,this['pivot']={
'x':_0x44c82b['width']/0x2,'y':_0x44c82b['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x18f436,this['sequence']=_0x514b1d,this['stop']=!!_0x346377,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x2e33df){
this['timer']['set'](this['frameTime']*-_0x2e33df-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x439190=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x439190/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x439190%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x5b0c2e,_0x3fbff0){
var _0xd34a5f=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x5b0c2e>ig['system']['width']||_0x3fbff0>ig['system']['height']||(0x0>_0x5b0c2e+_0xd34a5f||0x0>_0x3fbff0+_0xd34a5f)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x5b0c2e,_0x3fbff0,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x5b0c2e+this['pivot']['x']),ig['system']['getDrawPos'](_0x3fbff0+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x3d93ff,_0x3836c2,_0x5a64f0){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x3d93ff,this['pos']['y']=this['last']['y']=_0x3836c2,ig['merge'](this,_0x5a64f0);

},'reset':function(_0x29dec0,_0x239b06,_0x473bb4){
var _0x416332=this['constructor']['prototype'];
this['pos']['x']=_0x29dec0,this['pos']['y']=_0x239b06,this['last']['x']=_0x29dec0,this['last']['y']=_0x239b06,this['vel']['x']=_0x416332['vel']['x'],this['vel']['y']=_0x416332['vel']['y'],this['accel']['x']=_0x416332['accel']['x'],this['accel']['y']=_0x416332['accel']['y'],this['health']=_0x416332['health'],this['_killed']=_0x416332['_killed'],this['standing']=_0x416332['standing'],this['type']=_0x416332['type'],this['checkAgainst']=_0x416332['checkAgainst'],this['collides']=_0x416332['collides'],ig['merge'](this,_0x473bb4);

},'addAnim':function(_0x17c531,_0x3a0269,_0x3a2610,_0x4d2eb5){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x17c531+'\x20to.';
return _0x3a0269=new ig['Animation'](this['animSheet'],_0x3a0269,_0x3a2610,_0x4d2eb5),this['anims'][_0x17c531]=_0x3a0269,this['currentAnim']||(this['currentAnim']=_0x3a0269),_0x3a0269;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x3d42d9=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x3d42d9),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x2bb6fb,_0x9bb217,_0x6381fd,_0x5610c9){
return _0x9bb217?(_0x2bb6fb+_0x9bb217*ig['system']['tick'])['limit'](-_0x5610c9,_0x5610c9):_0x6381fd?(_0x9bb217=_0x6381fd*ig['system']['tick'],0x0<_0x2bb6fb-_0x9bb217?_0x2bb6fb-_0x9bb217:0x0>_0x2bb6fb+_0x9bb217?_0x2bb6fb+_0x9bb217:0x0):_0x2bb6fb['limit'](-_0x5610c9,_0x5610c9);

},'handleMovementTrace':function(_0x892bef){
this['standing']=!0x1,_0x892bef['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x892bef['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x892bef['collision']['slope']){
var _0x422540=_0x892bef['collision']['slope'];
if(0x0<this['bounciness']){
var _0x424fa9=this['vel']['x']*_0x422540['nx']+this['vel']['y']*_0x422540['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x422540['nx']*_0x424fa9)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x422540['ny']*_0x424fa9)*this['bounciness'];

}else _0x424fa9=(this['vel']['x']*_0x422540['x']+this['vel']['y']*_0x422540['y'])/(_0x422540['x']*_0x422540['x']+_0x422540['y']*_0x422540['y']),this['vel']['x']=_0x422540['x']*_0x424fa9,this['vel']['y']=_0x422540['y']*_0x424fa9,_0x422540=Math['atan2'](_0x422540['x'],_0x422540['y']),_0x422540>this['slopeStanding']['min']&&_0x422540<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x892bef['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x4a81ff){
this['health']-=_0x4a81ff,0x0>=this['health']&&this['kill']();

},'touches':function(_0x4b9d3a){
return!(this['pos']['x']>=_0x4b9d3a['pos']['x']+_0x4b9d3a['size']['x']||this['pos']['x']+this['size']['x']<=_0x4b9d3a['pos']['x']||this['pos']['y']>=_0x4b9d3a['pos']['y']+_0x4b9d3a['size']['y']||this['pos']['y']+this['size']['y']<=_0x4b9d3a['pos']['y']);

},'distanceTo':function(_0x5282d7){
var _0x1e3542=this['pos']['x']+this['size']['x']/0x2-(_0x5282d7['pos']['x']+_0x5282d7['size']['x']/0x2);
return _0x5282d7=this['pos']['y']+this['size']['y']/0x2-(_0x5282d7['pos']['y']+_0x5282d7['size']['y']/0x2),Math['sqrt'](_0x1e3542*_0x1e3542+_0x5282d7*_0x5282d7);

},'angleTo':function(_0x3f40b8){
return Math['atan2'](_0x3f40b8['pos']['y']+_0x3f40b8['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x3f40b8['pos']['x']+_0x3f40b8['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x248f3c,_0x57ce4c){
_0x248f3c['checkAgainst']&_0x57ce4c['type']&&_0x248f3c['check'](_0x57ce4c),_0x57ce4c['checkAgainst']&_0x248f3c['type']&&_0x57ce4c['check'](_0x248f3c),_0x248f3c['collides']&&_0x57ce4c['collides']&&_0x248f3c['collides']+_0x57ce4c['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x248f3c,_0x57ce4c);

},ig['Entity']['solveCollision']=function(_0x62858,_0x39c892){
var _0x3de3a4=null;
if(_0x62858['collides']==ig['Entity']['COLLIDES']['LITE']||_0x39c892['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x3de3a4=_0x62858;
else{
if(_0x39c892['collides']==ig['Entity']['COLLIDES']['LITE']||_0x62858['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x3de3a4=_0x39c892;

}_0x62858['last']['x']+_0x62858['size']['x']>_0x39c892['last']['x']&&_0x62858['last']['x']<_0x39c892['last']['x']+_0x39c892['size']['x']?(_0x62858['last']['y']<_0x39c892['last']['y']?ig['Entity']['seperateOnYAxis'](_0x62858,_0x39c892,_0x3de3a4):ig['Entity']['seperateOnYAxis'](_0x39c892,_0x62858,_0x3de3a4),_0x62858['collideWith'](_0x39c892,'y'),_0x39c892['collideWith'](_0x62858,'y')):_0x62858['last']['y']+_0x62858['size']['y']>_0x39c892['last']['y']&&_0x62858['last']['y']<_0x39c892['last']['y']+_0x39c892['size']['y']&&(_0x62858['last']['x']<_0x39c892['last']['x']?ig['Entity']['seperateOnXAxis'](_0x62858,_0x39c892,_0x3de3a4):ig['Entity']['seperateOnXAxis'](_0x39c892,_0x62858,_0x3de3a4),_0x62858['collideWith'](_0x39c892,'x'),_0x39c892['collideWith'](_0x62858,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x578962,_0x44ee3e,_0x3523d4){
var _0x3530d7=_0x578962['pos']['x']+_0x578962['size']['x']-_0x44ee3e['pos']['x'];
_0x3523d4?(_0x3523d4['vel']['x']=-_0x3523d4['vel']['x']*_0x3523d4['bounciness']+(_0x578962===_0x3523d4?_0x44ee3e:_0x578962)['vel']['x'],_0x44ee3e=ig['game']['collisionMap']['trace'](_0x3523d4['pos']['x'],_0x3523d4['pos']['y'],_0x3523d4==_0x578962?-_0x3530d7:_0x3530d7,0x0,_0x3523d4['size']['x'],_0x3523d4['size']['y']),_0x3523d4['pos']['x']=_0x44ee3e['pos']['x']):(_0x3523d4=(_0x578962['vel']['x']-_0x44ee3e['vel']['x'])/0x2,_0x578962['vel']['x']=-_0x3523d4,_0x44ee3e['vel']['x']=_0x3523d4,_0x3523d4=ig['game']['collisionMap']['trace'](_0x578962['pos']['x'],_0x578962['pos']['y'],-_0x3530d7/0x2,0x0,_0x578962['size']['x'],_0x578962['size']['y']),_0x578962['pos']['x']=Math['floor'](_0x3523d4['pos']['x']),_0x578962=ig['game']['collisionMap']['trace'](_0x44ee3e['pos']['x'],_0x44ee3e['pos']['y'],_0x3530d7/0x2,0x0,_0x44ee3e['size']['x'],_0x44ee3e['size']['y']),_0x44ee3e['pos']['x']=Math['ceil'](_0x578962['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x1f918f,_0x22a5b2,_0x539f7c){
var _0x116687=_0x1f918f['pos']['y']+_0x1f918f['size']['y']-_0x22a5b2['pos']['y'];
if(_0x539f7c){
_0x22a5b2=_0x1f918f===_0x539f7c?_0x22a5b2:_0x1f918f,_0x539f7c['vel']['y']=-_0x539f7c['vel']['y']*_0x539f7c['bounciness']+_0x22a5b2['vel']['y'];
var _0x3e9f6c=0x0;
_0x539f7c==_0x1f918f&&Math['abs'](_0x539f7c['vel']['y']-_0x22a5b2['vel']['y'])<_0x539f7c['minBounceVelocity']&&(_0x539f7c['standing']=!0x0,_0x3e9f6c=_0x22a5b2['vel']['x']*ig['system']['tick']),_0x1f918f=ig['game']['collisionMap']['trace'](_0x539f7c['pos']['x'],_0x539f7c['pos']['y'],_0x3e9f6c,_0x539f7c==_0x1f918f?-_0x116687:_0x116687,_0x539f7c['size']['x'],_0x539f7c['size']['y']),_0x539f7c['pos']['y']=_0x1f918f['pos']['y'],_0x539f7c['pos']['x']=_0x1f918f['pos']['x'];

}else ig['game']['gravity']&&(_0x22a5b2['standing']||0x0<_0x1f918f['vel']['y'])?(_0x539f7c=ig['game']['collisionMap']['trace'](_0x1f918f['pos']['x'],_0x1f918f['pos']['y'],0x0,-(_0x1f918f['pos']['y']+_0x1f918f['size']['y']-_0x22a5b2['pos']['y']),_0x1f918f['size']['x'],_0x1f918f['size']['y']),_0x1f918f['pos']['y']=_0x539f7c['pos']['y'],0x0<_0x1f918f['bounciness']&&_0x1f918f['vel']['y']>_0x1f918f['minBounceVelocity']?_0x1f918f['vel']['y']*=-_0x1f918f['bounciness']:(_0x1f918f['standing']=!0x0,_0x1f918f['vel']['y']=0x0)):(_0x539f7c=(_0x1f918f['vel']['y']-_0x22a5b2['vel']['y'])/0x2,_0x1f918f['vel']['y']=-_0x539f7c,_0x22a5b2['vel']['y']=_0x539f7c,_0x3e9f6c=_0x22a5b2['vel']['x']*ig['system']['tick'],_0x539f7c=ig['game']['collisionMap']['trace'](_0x1f918f['pos']['x'],_0x1f918f['pos']['y'],_0x3e9f6c,-_0x116687/0x2,_0x1f918f['size']['x'],_0x1f918f['size']['y']),_0x1f918f['pos']['y']=_0x539f7c['pos']['y'],_0x1f918f=ig['game']['collisionMap']['trace'](_0x22a5b2['pos']['x'],_0x22a5b2['pos']['y'],0x0,_0x116687/0x2,_0x22a5b2['size']['x'],_0x22a5b2['size']['y']),_0x22a5b2['pos']['y']=_0x1f918f['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x389581,_0x2e60a3){
this['tilesize']=_0x389581,this['data']=_0x2e60a3,this['height']=_0x2e60a3['length'],this['width']=_0x2e60a3[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x395e54,_0xadc13d){
var _0x4c2dc5=Math['floor'](_0x395e54/this['tilesize']),_0x259c77=Math['floor'](_0xadc13d/this['tilesize']);
return 0x0<=_0x4c2dc5&&_0x4c2dc5<this['width']&&0x0<=_0x259c77&&_0x259c77<this['height']?this['data'][_0x259c77][_0x4c2dc5]:0x0;

},'setTile':function(_0x44d29c,_0x5dbb5a,_0x2e76a3){
_0x44d29c=Math['floor'](_0x44d29c/this['tilesize']),_0x5dbb5a=Math['floor'](_0x5dbb5a/this['tilesize']),0x0<=_0x44d29c&&_0x44d29c<this['width']&&0x0<=_0x5dbb5a&&_0x5dbb5a<this['height']&&(this['data'][_0x5dbb5a][_0x44d29c]=_0x2e76a3);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x35c8d1,_0x58fbbf,_0x1c1834){
this['parent'](_0x35c8d1,_0x58fbbf),this['tiledef']=_0x1c1834||ig['CollisionMap']['defaultTileDef'];
for(var _0x103340 in this['tiledef'])_0x103340|0x0>this['lastSlope']&&(this['lastSlope']=_0x103340|0x0);

},'trace':function(_0x4c6750,_0x37cf68,_0x4ba8e2,_0x45c766,_0xd85887,_0x46111d){
var _0x5d91e0={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x4c6750,'y':_0x37cf68
},'tile':{
'x':0x0,'y':0x0
}
},_0x1f1524=Math['ceil'](Math['max'](Math['abs'](_0x4ba8e2),Math['abs'](_0x45c766))/this['tilesize']);
if(0x1<_0x1f1524){
for(var _0x3afdf0=_0x4ba8e2/_0x1f1524,_0x4ad99e=_0x45c766/_0x1f1524,_0x212ac1=0x0;
_0x212ac1<_0x1f1524&&(_0x3afdf0||_0x4ad99e)&&!(this['_traceStep'](_0x5d91e0,_0x4c6750,_0x37cf68,_0x3afdf0,_0x4ad99e,_0xd85887,_0x46111d,_0x4ba8e2,_0x45c766,_0x212ac1),_0x4c6750=_0x5d91e0['pos']['x'],_0x37cf68=_0x5d91e0['pos']['y'],_0x5d91e0['collision']['x']&&(_0x4ba8e2=_0x3afdf0=0x0),_0x5d91e0['collision']['y']&&(_0x45c766=_0x4ad99e=0x0),_0x5d91e0['collision']['slope']);
_0x212ac1++);

}else this['_traceStep'](_0x5d91e0,_0x4c6750,_0x37cf68,_0x4ba8e2,_0x45c766,_0xd85887,_0x46111d,_0x4ba8e2,_0x45c766,0x0);
return _0x5d91e0;

},'_traceStep':function(_0x55aa36,_0x5b8e7f,_0x2c8481,_0x16180e,_0x262ee8,_0x3e4340,_0x4f5668,_0x4b3dbc,_0x27d390,_0x26de3f){
_0x55aa36['pos']['x']+=_0x16180e,_0x55aa36['pos']['y']+=_0x262ee8;
var _0x300318=0x0;
if(_0x16180e){
var _0x3bf0ba=0x0<_0x16180e?_0x3e4340:0x0,_0x5ed2bd=0x0>_0x16180e?this['tilesize']:0x0,_0x300318=Math['max'](Math['floor'](_0x2c8481/this['tilesize']),0x0),_0x22964a=Math['min'](Math['ceil']((_0x2c8481+_0x4f5668)/this['tilesize']),this['height']);
_0x16180e=Math['floor']((_0x55aa36['pos']['x']+_0x3bf0ba)/this['tilesize']);
var _0x543d05=Math['floor']((_0x5b8e7f+_0x3bf0ba)/this['tilesize']);
if(0x0<_0x26de3f||_0x16180e==_0x543d05||0x0>_0x543d05||_0x543d05>=this['width'])_0x543d05=-0x1;
if(0x0<=_0x16180e&&_0x16180e<this['width']){
for(var _0x4fa6b1=_0x300318;
_0x4fa6b1<_0x22964a&&!(-0x1!=_0x543d05&&(_0x300318=this['data'][_0x4fa6b1][_0x543d05],0x1<_0x300318&&_0x300318<=this['lastSlope']&&this['_checkTileDef'](_0x55aa36,_0x300318,_0x5b8e7f,_0x2c8481,_0x4b3dbc,_0x27d390,_0x3e4340,_0x4f5668,_0x543d05,_0x4fa6b1)));
_0x4fa6b1++)if(_0x300318=this['data'][_0x4fa6b1][_0x16180e],0x1==_0x300318||_0x300318>this['lastSlope']||0x1<_0x300318&&this['_checkTileDef'](_0x55aa36,_0x300318,_0x5b8e7f,_0x2c8481,_0x4b3dbc,_0x27d390,_0x3e4340,_0x4f5668,_0x16180e,_0x4fa6b1)){
if(0x1<_0x300318&&_0x300318<=this['lastSlope']&&_0x55aa36['collision']['slope'])break;
_0x55aa36['collision']['x']=!0x0,_0x55aa36['tile']['x']=_0x300318,_0x5b8e7f=_0x55aa36['pos']['x']=_0x16180e*this['tilesize']-_0x3bf0ba+_0x5ed2bd,_0x4b3dbc=0x0;
break;

}
}
}if(_0x262ee8){
_0x3bf0ba=0x0<_0x262ee8?_0x4f5668:0x0,_0x262ee8=0x0>_0x262ee8?this['tilesize']:0x0,_0x300318=Math['max'](Math['floor'](_0x55aa36['pos']['x']/this['tilesize']),0x0),_0x5ed2bd=Math['min'](Math['ceil']((_0x55aa36['pos']['x']+_0x3e4340)/this['tilesize']),this['width']),_0x4fa6b1=Math['floor']((_0x55aa36['pos']['y']+_0x3bf0ba)/this['tilesize']),_0x22964a=Math['floor']((_0x2c8481+_0x3bf0ba)/this['tilesize']);
if(0x0<_0x26de3f||_0x4fa6b1==_0x22964a||0x0>_0x22964a||_0x22964a>=this['height'])_0x22964a=-0x1;
if(0x0<=_0x4fa6b1&&_0x4fa6b1<this['height']){
for(_0x16180e=_0x300318;
_0x16180e<_0x5ed2bd&&!(-0x1!=_0x22964a&&(_0x300318=this['data'][_0x22964a][_0x16180e],0x1<_0x300318&&_0x300318<=this['lastSlope']&&this['_checkTileDef'](_0x55aa36,_0x300318,_0x5b8e7f,_0x2c8481,_0x4b3dbc,_0x27d390,_0x3e4340,_0x4f5668,_0x16180e,_0x22964a)));
_0x16180e++)if(_0x300318=this['data'][_0x4fa6b1][_0x16180e],0x1==_0x300318||_0x300318>this['lastSlope']||0x1<_0x300318&&this['_checkTileDef'](_0x55aa36,_0x300318,_0x5b8e7f,_0x2c8481,_0x4b3dbc,_0x27d390,_0x3e4340,_0x4f5668,_0x16180e,_0x4fa6b1)){
if(0x1<_0x300318&&_0x300318<=this['lastSlope']&&_0x55aa36['collision']['slope'])break;
_0x55aa36['collision']['y']=!0x0,_0x55aa36['tile']['y']=_0x300318,_0x55aa36['pos']['y']=_0x4fa6b1*this['tilesize']-_0x3bf0ba+_0x262ee8;
break;

}
}
}
},'_checkTileDef':function(_0x10b14d,_0x1a253e,_0x5d0b6a,_0x2ece91,_0x51b8d8,_0x12f8e0,_0x579b0e,_0x3800b3,_0x54a159,_0x248e7f){
var _0x549078=this['tiledef'][_0x1a253e];
if(!_0x549078)return!0x1;
_0x1a253e=(_0x549078[0x2]-_0x549078[0x0])*this['tilesize'];
var _0x5d1b52=(_0x549078[0x3]-_0x549078[0x1])*this['tilesize'],_0x15eed7=_0x549078[0x4];
_0x579b0e=_0x5d0b6a+_0x51b8d8+(0x0>_0x5d1b52?_0x579b0e:0x0)-(_0x54a159+_0x549078[0x0])*this['tilesize'],_0x3800b3=_0x2ece91+_0x12f8e0+(0x0<_0x1a253e?_0x3800b3:0x0)-(_0x248e7f+_0x549078[0x1])*this['tilesize'];
if(0x0<_0x1a253e*_0x3800b3-_0x5d1b52*_0x579b0e){
if(0x0>_0x51b8d8*-_0x5d1b52+_0x12f8e0*_0x1a253e)return _0x15eed7;
_0x54a159=Math['sqrt'](_0x1a253e*_0x1a253e+_0x5d1b52*_0x5d1b52),_0x248e7f=_0x5d1b52/_0x54a159,_0x54a159=-_0x1a253e/_0x54a159;
var _0x4edde2=_0x579b0e*_0x248e7f+_0x3800b3*_0x54a159,_0x549078=_0x248e7f*_0x4edde2,_0x4edde2=_0x54a159*_0x4edde2;
if(_0x549078*_0x549078+_0x4edde2*_0x4edde2>=_0x51b8d8*_0x51b8d8+_0x12f8e0*_0x12f8e0)return _0x15eed7||0.5>_0x1a253e*(_0x3800b3-_0x12f8e0)-_0x5d1b52*(_0x579b0e-_0x51b8d8);
return _0x10b14d['pos']['x']=_0x5d0b6a+_0x51b8d8-_0x549078,_0x10b14d['pos']['y']=_0x2ece91+_0x12f8e0-_0x4edde2,_0x10b14d['collision']['slope']={
'x':_0x1a253e,'y':_0x5d1b52,'nx':_0x248e7f,'ny':_0x54a159
},!0x0;

}return!0x1;

}
});
var _0x2c8f90=0x1/0x3,_0x3b96c6=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x3b96c6,!0x0],0x6:[0x0,_0x3b96c6,0x1,_0x2c8f90,!0x0],0x7:[0x0,_0x2c8f90,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x3b96c6,0x1,0x1,0x0,!0x0],0x2b:[_0x2c8f90,0x1,_0x3b96c6,0x0,!0x0],0x36:[0x0,0x1,_0x2c8f90,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x2c8f90,!0x0],0x1c:[0x0,_0x2c8f90,0x1,_0x3b96c6,!0x0],0x1d:[0x0,_0x3b96c6,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x2c8f90,0x1,!0x0],0x2c:[_0x2c8f90,0x0,_0x3b96c6,0x1,!0x0],0x37:[_0x3b96c6,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x2c8f90,0x0,0x0,!0x0],0x11:[0x1,_0x3b96c6,0x0,_0x2c8f90,!0x0],0x12:[0x1,0x1,0x0,_0x3b96c6,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x2c8f90,0x1,0x0,0x0,!0x0],0x29:[_0x3b96c6,0x1,_0x2c8f90,0x0,!0x0],0x34:[0x1,0x1,_0x3b96c6,0x0,!0x0],0x26:[0x1,_0x3b96c6,0x0,0x1,!0x0],0x27:[0x1,_0x2c8f90,0x0,_0x3b96c6,!0x0],0x28:[0x1,0x0,0x0,_0x2c8f90,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x3b96c6,0x1,!0x0],0x2a:[_0x3b96c6,0x0,_0x2c8f90,0x1,!0x0],0x35:[_0x2c8f90,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x4dba26,_0x5d7f0f,_0xe284b7,_0x58775a){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x4dba26+_0xe284b7,'y':_0x5d7f0f+_0x58775a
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

},'init':function(_0x114ff9,_0x57f9fc,_0x3f29b4){
this['parent'](_0x114ff9,_0x57f9fc),this['setTileset'](_0x3f29b4);

},'setTileset':function(_0x2b3daa){
this['tilesetName']=_0x2b3daa instanceof ig['Image']?_0x2b3daa['path']:_0x2b3daa,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x4b000b,_0x2668ba){
this['scroll']['x']=_0x4b000b/this['distance'],this['scroll']['y']=_0x2668ba/this['distance'];

},'preRenderMapToChunks':function(){
var _0x54782a=this['width']*this['tilesize']*ig['system']['scale'],_0x424b2d=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x54782a,_0x424b2d),this['chunkSize']);
var _0x40664d=Math['ceil'](_0x54782a/this['chunkSize']),_0x14022e=Math['ceil'](_0x424b2d/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x1546d0=0x0;
_0x1546d0<_0x14022e;
_0x1546d0++){
this['preRenderedChunks'][_0x1546d0]=[];
for(var _0x5b8b39=0x0;
_0x5b8b39<_0x40664d;
_0x5b8b39++)this['preRenderedChunks'][_0x1546d0][_0x5b8b39]=this['preRenderChunk'](_0x5b8b39,_0x1546d0,_0x5b8b39==_0x40664d-0x1?_0x54782a-_0x5b8b39*this['chunkSize']:this['chunkSize'],_0x1546d0==_0x14022e-0x1?_0x424b2d-_0x1546d0*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x3c187f,_0x28974a,_0x4c54e6,_0x55f621){
var _0x19b093=_0x4c54e6/this['tilesize']/ ig['system']['scale']+0x1,_0x2b16eb=_0x55f621/this['tilesize']/ ig['system']['scale']+0x1,_0x3a0907=_0x3c187f*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x4f6c01=_0x28974a*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x3c187f=Math['floor'](_0x3c187f*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0x28974a=Math['floor'](_0x28974a*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x46f4fc=ig['$new']('canvas');
_0x46f4fc['width']=_0x4c54e6,_0x46f4fc['height']=_0x55f621,_0x46f4fc['retinaResolutionEnabled']=!0x1,_0x55f621=_0x46f4fc['getContext']('2d'),ig['System']['scaleMode'](_0x46f4fc,_0x55f621),_0x4c54e6=ig['system']['context'],ig['system']['context']=_0x55f621;
for(_0x55f621=0x0;
_0x55f621<_0x19b093;
_0x55f621++)for(var _0x30a76a=0x0;
_0x30a76a<_0x2b16eb;
_0x30a76a++)if(_0x55f621+_0x3c187f<this['width']&&_0x30a76a+_0x28974a<this['height']){
var _0x215a3b=this['data'][_0x30a76a+_0x28974a][_0x55f621+_0x3c187f];
_0x215a3b&&this['tiles']['drawTile'](_0x55f621*this['tilesize']-_0x3a0907,_0x30a76a*this['tilesize']-_0x4f6c01,_0x215a3b-0x1,this['tilesize']);

}return ig['system']['context']=_0x4c54e6,_0x46f4fc;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x3fe754=ig['system']['getDrawPos'](this['scroll']['x']),_0xe26fc2=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x38011e=this['width']*this['tilesize']*ig['system']['scale'],_0x3fe754=(_0x3fe754%_0x38011e+_0x38011e)%_0x38011e,_0x38011e=this['height']*this['tilesize']*ig['system']['scale'],_0xe26fc2=(_0xe26fc2%_0x38011e+_0x38011e)%_0x38011e;
var _0x38011e=Math['max'](Math['floor'](_0x3fe754/this['chunkSize']),0x0),_0x29d7ff=Math['max'](Math['floor'](_0xe26fc2/this['chunkSize']),0x0),_0x54c35d=Math['ceil']((_0x3fe754+ig['system']['realWidth'])/this['chunkSize']),_0x2cd042=Math['ceil']((_0xe26fc2+ig['system']['realHeight'])/this['chunkSize']),_0x366a51=this['preRenderedChunks'][0x0]['length'],_0x9c4bf1=this['preRenderedChunks']['length'];
this['repeat']||(_0x54c35d=Math['min'](_0x54c35d,_0x366a51),_0x2cd042=Math['min'](_0x2cd042,_0x9c4bf1));
for(var _0x1a1391=0x0;
_0x29d7ff<_0x2cd042;
_0x29d7ff++){
for(var _0x4a0832=0x0,_0x52942d=_0x38011e;
_0x52942d<_0x54c35d;
_0x52942d++){
var _0x23f87a=this['preRenderedChunks'][_0x29d7ff%_0x9c4bf1][_0x52942d%_0x366a51],_0x29da2e=-_0x3fe754+_0x52942d*this['chunkSize']-_0x4a0832,_0x4a3834=-_0xe26fc2+_0x29d7ff*this['chunkSize']-_0x1a1391;
ig['system']['context']['drawImage'](_0x23f87a,_0x29da2e,_0x4a3834),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x29da2e,_0x4a3834,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x23f87a['width']<this['chunkSize']&&_0x29da2e+_0x23f87a['width']<ig['system']['realWidth']&&(_0x4a0832+=this['chunkSize']-_0x23f87a['width'],_0x54c35d++);

}this['repeat']&&_0x23f87a['height']<this['chunkSize']&&_0x4a3834+_0x23f87a['height']<ig['system']['realHeight']&&(_0x1a1391+=this['chunkSize']-_0x23f87a['height'],_0x2cd042++);

}
},'drawTiled':function(){
for(var _0x2967c3=0x0,_0x3c097c=null,_0x4bad80=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x1f438c=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x1d4980=this['scroll']['x']%this['tilesize'],_0x5b8d6f=this['scroll']['y']%this['tilesize'],_0x4f7d2c=-_0x1d4980-this['tilesize'],_0x1d4980=ig['system']['width']+this['tilesize']-_0x1d4980,_0x326f38=ig['system']['height']+this['tilesize']-_0x5b8d6f,_0x4f6ae3=-0x1,_0x5b8d6f=-_0x5b8d6f-this['tilesize'];
_0x5b8d6f<_0x326f38;
_0x4f6ae3++,_0x5b8d6f+=this['tilesize']){
var _0x2d8487=_0x4f6ae3+_0x1f438c;
if(_0x2d8487>=this['height']||0x0>_0x2d8487){
if(!this['repeat'])continue;
_0x2d8487=(_0x2d8487%this['height']+this['height'])%this['height'];

}for(var _0x3ac3be=-0x1,_0x4a2af4=_0x4f7d2c;
_0x4a2af4<_0x1d4980;
_0x3ac3be++,_0x4a2af4+=this['tilesize']){
_0x2967c3=_0x3ac3be+_0x4bad80;
if(_0x2967c3>=this['width']||0x0>_0x2967c3){
if(!this['repeat'])continue;
_0x2967c3=(_0x2967c3%this['width']+this['width'])%this['width'];

}if(_0x2967c3=this['data'][_0x2d8487][_0x2967c3])(_0x3c097c=this['anims'][_0x2967c3-0x1])?_0x3c097c['draw'](_0x4a2af4,_0x5b8d6f):this['tiles']['drawTile'](_0x4a2af4,_0x5b8d6f,_0x2967c3-0x1,this['tilesize']);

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

},'loadLevel':function(_0x3f6d62){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x13f657=0x0;
_0x13f657<_0x3f6d62['entities']['length'];
_0x13f657++){
var _0xaae121=_0x3f6d62['entities'][_0x13f657];
this['spawnEntity'](_0xaae121['type'],_0xaae121['x'],_0xaae121['y'],_0xaae121['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x13f657=0x0;
_0x13f657<_0x3f6d62['layer']['length'];
_0x13f657++)if(_0xaae121=_0x3f6d62['layer'][_0x13f657],'collision'==_0xaae121['name'])this['collisionMap']=new ig['CollisionMap'](_0xaae121['tilesize'],_0xaae121['data']);
else{
var _0x27830f=new ig['BackgroundMap'](_0xaae121['tilesize'],_0xaae121['data'],_0xaae121['tilesetName']);
_0x27830f['anims']=this['backgroundAnims'][_0xaae121['tilesetName']]||{

},_0x27830f['repeat']=_0xaae121['repeat'],_0x27830f['distance']=_0xaae121['distance'],_0x27830f['foreground']=!!_0xaae121['foreground'],_0x27830f['preRender']=!!_0xaae121['preRender'],_0x27830f['name']=_0xaae121['name'],this['backgroundMaps']['push'](_0x27830f);

}for(_0x13f657=0x0;
_0x13f657<this['entities']['length'];
_0x13f657++)this['entities'][_0x13f657]['ready']();

},'loadLevelDeferred':function(_0x5d7e91){
this['_levelToLoad']=_0x5d7e91;

},'getMapByName':function(_0x5937c5){
if('collision'==_0x5937c5)return this['collisionMap'];
for(var _0x290a71=0x0;
_0x290a71<this['backgroundMaps']['length'];
_0x290a71++)if(this['backgroundMaps'][_0x290a71]['name']==_0x5937c5)return this['backgroundMaps'][_0x290a71];
return null;

},'getEntityByName':function(_0x42b37c){
return this['namedEntities'][_0x42b37c];

},'getEntitiesByType':function(_0x57a4df){
_0x57a4df='string'===typeof _0x57a4df?ig['global'][_0x57a4df]:_0x57a4df;
for(var _0x3a61e2=[],_0x40dd36=0x0;
_0x40dd36<this['entities']['length'];
_0x40dd36++){
var _0x19934e=this['entities'][_0x40dd36];
_0x19934e instanceof _0x57a4df&&!_0x19934e['_killed']&&_0x3a61e2['push'](_0x19934e);

}return _0x3a61e2;

},'spawnEntity':function(_0x2f6a42,_0x22330d,_0x177711,_0xb5e5a1){
var _0x3a4407='string'===typeof _0x2f6a42?ig['global'][_0x2f6a42]:_0x2f6a42;
if(!_0x3a4407)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x2f6a42;
return _0x2f6a42=new _0x3a4407(_0x22330d,_0x177711,_0xb5e5a1||{

}),this['entities']['push'](_0x2f6a42),_0x2f6a42['name']&&(this['namedEntities'][_0x2f6a42['name']]=_0x2f6a42),_0x2f6a42;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x5c1e85){
_0x5c1e85['name']&&delete this['namedEntities'][_0x5c1e85['name']],_0x5c1e85['_killed']=!0x0,_0x5c1e85['type']=ig['Entity']['TYPE']['NONE'],_0x5c1e85['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x5c1e85['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x5c1e85);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x3eda08=0x0;
_0x3eda08<this['_deferredKill']['length'];
_0x3eda08++)this['_deferredKill'][_0x3eda08]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x3eda08]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x326076 in this['backgroundAnims']){
var _0x3eda08=this['backgroundAnims'][_0x326076],_0x203b5f;
for(_0x203b5f in _0x3eda08)_0x3eda08[_0x203b5f]['update']();

}
},'updateEntities':function(){
for(var _0x27d7ad=0x0;
_0x27d7ad<this['entities']['length'];
_0x27d7ad++){
var _0x3fca1b=this['entities'][_0x27d7ad];
_0x3fca1b['_killed']||_0x3fca1b['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x2c2dac;
for(_0x2c2dac=0x0;
_0x2c2dac<this['backgroundMaps']['length'];
_0x2c2dac++){
var _0xb913e6=this['backgroundMaps'][_0x2c2dac];
if(_0xb913e6['foreground'])break;
_0xb913e6['setScreenPos'](this['screen']['x'],this['screen']['y']),_0xb913e6['draw']();

}this['drawEntities']();
for(_0x2c2dac;
_0x2c2dac<this['backgroundMaps']['length'];
_0x2c2dac++)_0xb913e6=this['backgroundMaps'][_0x2c2dac],_0xb913e6['setScreenPos'](this['screen']['x'],this['screen']['y']),_0xb913e6['draw']();

},'drawEntities':function(){
for(var _0x2d7310=0x0;
_0x2d7310<this['entities']['length'];
_0x2d7310++)this['entities'][_0x2d7310]['draw']();

},'checkEntities':function(){
for(var _0x1acfef={

},_0x52dcaf=0x0;
_0x52dcaf<this['entities']['length'];
_0x52dcaf++){
var _0x57c7b6=this['entities'][_0x52dcaf];
if(!(_0x57c7b6['type']==ig['Entity']['TYPE']['NONE']&&_0x57c7b6['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x57c7b6['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x15368e={

},_0x3131e1=Math['floor'](_0x57c7b6['pos']['y']/this['cellSize']),_0x244f66=Math['floor']((_0x57c7b6['pos']['x']+_0x57c7b6['size']['x'])/this['cellSize'])+0x1,_0x8139e=Math['floor']((_0x57c7b6['pos']['y']+_0x57c7b6['size']['y'])/this['cellSize'])+0x1,_0x25bef8=Math['floor'](_0x57c7b6['pos']['x']/this['cellSize']);
_0x25bef8<_0x244f66;
_0x25bef8++)for(var _0x43958=_0x3131e1;
_0x43958<_0x8139e;
_0x43958++)if(_0x1acfef[_0x25bef8]){
if(_0x1acfef[_0x25bef8][_0x43958]){
for(var _0x1a4d37=_0x1acfef[_0x25bef8][_0x43958],_0x53d769=0x0;
_0x53d769<_0x1a4d37['length'];
_0x53d769++)_0x57c7b6['touches'](_0x1a4d37[_0x53d769])&&!_0x15368e[_0x1a4d37[_0x53d769]['id']]&&(_0x15368e[_0x1a4d37[_0x53d769]['id']]=!0x0,ig['Entity']['checkPair'](_0x57c7b6,_0x1a4d37[_0x53d769]));
_0x1a4d37['push'](_0x57c7b6);

}else _0x1acfef[_0x25bef8][_0x43958]=[_0x57c7b6];

}else _0x1acfef[_0x25bef8]={

},_0x1acfef[_0x25bef8][_0x43958]=[_0x57c7b6];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x567bac,_0x4c55f0){
return _0x567bac['zIndex']-_0x4c55f0['zIndex'];

},'POS_X':function(_0x49b1b5,_0x4c609a){
return _0x49b1b5['pos']['x']+_0x49b1b5['size']['x']-(_0x4c609a['pos']['x']+_0x4c609a['size']['x']);

},'POS_Y':function(_0x45a87e,_0x4a41fd){
return _0x45a87e['pos']['y']+_0x45a87e['size']['y']-(_0x4a41fd['pos']['y']+_0x4a41fd['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-image-injector')['requires']('impact.image','impact.animation')['defines'](function(){
ig['Image']['inject']({
'tintCache':{

},'load':function(_0x100c8f){
ig['packer']&&ig['packer']['isImageInAtlas'](this['path'])?(this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],this['loaded']=ig['packer']['isImageLoadedForPath'](this['path']),_0x100c8f&&_0x100c8f(this['path'],!0x0)):this['parent'](_0x100c8f);

},'reload':function(){
ig['packer']['isImageInAtlas'](this['path'])||this['parent']();

},'resize':function(_0x2e3d7){
ig['packer']['isImageInAtlas'](this['path'])?console['warn']('PACKER\x20PLUGIN\x20WARNING!\x20:\x20image.scale\x20is\x20not\x20supported,\x20\x0aImage\x20path:'+this['path']):this['parent'](_0x2e3d7);

},'draw':function(_0x3be414,_0x53e471,_0x2b4a40,_0x4ba269,_0x59564a,_0x38f821,_0x23e18d,_0x388c97){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(!this['atlasImage']&&(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage']))return;
_0x59564a=_0x59564a?_0x59564a:this['width'],_0x38f821=_0x38f821?_0x38f821:this['height'],ig['system']['context']['drawImage'](this['atlasImage'],(_0x2b4a40?_0x2b4a40:0x0)+this['frameData']['frame']['x'],(_0x4ba269?_0x4ba269:0x0)+this['frameData']['frame']['y'],_0x59564a,_0x38f821,ig['system']['getDrawPos'](_0x3be414),ig['system']['getDrawPos'](_0x53e471),_0x23e18d?_0x23e18d:_0x59564a,_0x388c97?_0x388c97:_0x38f821);

}else _0x59564a=_0x59564a?_0x59564a:this['width'],_0x38f821=_0x38f821?_0x38f821:this['height'],ig['system']['context']['drawImage'](this['data'],_0x2b4a40?_0x2b4a40:0x0,_0x4ba269?_0x4ba269:0x0,_0x59564a,_0x38f821,ig['system']['getDrawPos'](_0x3be414),ig['system']['getDrawPos'](_0x53e471),_0x23e18d?_0x23e18d:_0x59564a,_0x388c97?_0x388c97:_0x38f821);
ig['Image']['drawCount']++;

},'drawImage':function(_0x4296a6,_0x3926a1,_0x17ce6b,_0x4bc2c8,_0x338fea,_0x2060a4,_0x556c71,_0x230c03){
_0x4296a6=_0x4296a6?_0x4296a6:0x0,_0x3926a1=_0x3926a1?_0x3926a1:0x0,0x2>=arguments['length']?this['draw'](_0x4296a6,_0x3926a1):0x4>=arguments['length']?(_0x17ce6b=_0x17ce6b?_0x17ce6b:this['width'],_0x4bc2c8=_0x4bc2c8?_0x4bc2c8:this['height'],this['draw'](_0x4296a6,_0x3926a1,0x0,0x0,this['width'],this['height'],_0x17ce6b,_0x4bc2c8)):(_0x17ce6b=_0x17ce6b?_0x17ce6b:this['width'],_0x4bc2c8=_0x4bc2c8?_0x4bc2c8:this['height'],_0x556c71=_0x556c71?_0x556c71:this['width'],_0x230c03=_0x230c03?_0x230c03:this['height'],this['draw'](_0x338fea?_0x338fea:0x0,_0x2060a4?_0x2060a4:0x0,_0x4296a6,_0x3926a1,_0x17ce6b,_0x4bc2c8,_0x556c71,_0x230c03));

},'drawTile':function(_0x4f20ae,_0x2b0f69,_0x1a6e35,_0x3a3e30,_0x2c85cb,_0x4da2f6,_0x10843f){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(this['atlasImage']||!(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage'])){
_0x2c85cb=_0x2c85cb?_0x2c85cb:_0x3a3e30;
var _0xa396fa=Math['floor'](_0x3a3e30),_0x2350ef=Math['floor'](_0x2c85cb),_0x50dbe8=_0x4da2f6?-0x1:0x1,_0x38c417=_0x10843f?-0x1:0x1;
if(_0x4da2f6||_0x10843f)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x50dbe8,_0x38c417);
ig['system']['context']['drawImage'](this['atlasImage'],Math['floor'](_0x1a6e35*_0x3a3e30)%this['width']+this['frameData']['frame']['x'],Math['floor'](_0x1a6e35*_0x3a3e30/this['width'])*_0x2c85cb+this['frameData']['frame']['y'],_0xa396fa,_0x2350ef,ig['system']['getDrawPos'](_0x4f20ae)*_0x50dbe8-(_0x4da2f6?_0xa396fa:0x0),ig['system']['getDrawPos'](_0x2b0f69)*_0x38c417-(_0x10843f?_0x2350ef:0x0),_0xa396fa,_0x2350ef),(_0x4da2f6||_0x10843f)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}else this['parent'](_0x4f20ae,_0x2b0f69,_0x1a6e35,_0x3a3e30,_0x2c85cb,_0x4da2f6,_0x10843f);

},'drawTileTint':function(_0x33bf04,_0x5634c8,_0x275d94,_0x318bde,_0x45494c,_0x1db2db,_0x1818a8,_0x2de7d8){
if(_0x33bf04=this['getTintedImageCanvas'](_0x33bf04)){
if(_0x1db2db=_0x1db2db?_0x1db2db:_0x45494c,this['loaded']&&!(_0x45494c>this['width']||_0x1db2db>this['height'])){
var _0x4b647f=ig['system']['scale'],_0xf7cd0c=Math['floor'](_0x45494c*_0x4b647f),_0x3f4801=Math['floor'](_0x1db2db*_0x4b647f),_0x514e54=_0x1818a8?-0x1:0x1,_0x227f18=_0x2de7d8?-0x1:0x1;
if(_0x1818a8||_0x2de7d8)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x514e54,_0x227f18);
ig['system']['context']['drawImage'](_0x33bf04,Math['floor'](_0x318bde*_0x45494c)%this['width']*_0x4b647f,Math['floor'](_0x318bde*_0x45494c/this['width'])*_0x1db2db*_0x4b647f,_0xf7cd0c,_0x3f4801,ig['system']['getDrawPos'](_0x5634c8)*_0x514e54-(_0x1818a8?_0xf7cd0c:0x0),ig['system']['getDrawPos'](_0x275d94)*_0x227f18-(_0x2de7d8?_0x3f4801:0x0),_0xf7cd0c,_0x3f4801),(_0x1818a8||_0x2de7d8)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
},'drawTint':function(_0x406c48,_0x474d2b,_0x34ca2e,_0x12eccf,_0x34b10e,_0x11f156,_0xc960aa,_0x1d84b7,_0x5afcfc){
if(_0x406c48=this['getTintedImageCanvas'](_0x406c48))_0x11f156=_0x11f156?_0x11f156:this['width'],_0xc960aa=_0xc960aa?_0xc960aa:this['height'],ig['system']['context']['drawImage'](_0x406c48,_0x12eccf?_0x12eccf:0x0,_0x34b10e?_0x34b10e:0x0,_0x11f156,_0xc960aa,ig['system']['getDrawPos'](_0x474d2b),ig['system']['getDrawPos'](_0x34ca2e),_0x1d84b7?_0x1d84b7:_0x11f156,_0x5afcfc?_0x5afcfc:_0xc960aa),ig['Image']['drawCount']++;

},'getTintedImageCanvas':function(_0x3b51d3){
if(!this['tintCache'][_0x3b51d3]){
if(ig['packer']['isImageInAtlas'](this['path'])&&!this['atlasImage']&&(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage']))return;
var _0x5ed9ec=ig['$new']('canvas');
_0x5ed9ec['width']=this['width'],_0x5ed9ec['height']=this['height'],this['atlasImage']?_0x5ed9ec['getContext']('2d')['drawImage'](this['atlasImage'],this['frameData']['frame']['x'],this['frameData']['frame']['y'],this['width'],this['height'],0x0,0x0,this['width'],this['height']):_0x5ed9ec['getContext']('2d')['drawImage'](this['data'],0x0,0x0,this['width'],this['height'],0x0,0x0,this['width'],this['height']);
for(var _0x432e05=_0x5ed9ec['getContext']('2d'),_0xfb3714=_0x432e05['getImageData'](0x0,0x0,this['width'],this['height']),_0x5ea920=_0xfb3714['data'],_0x31e3e9,_0x2b5659=_0x5ea920['length'],_0x424185,_0x1ad8ea,_0x38dd69,_0xab94e2,_0x330eaa=parseInt(_0x3b51d3['substr'](0x1,0x2),0x10)/0xff,_0x55dfa6=parseInt(_0x3b51d3['substr'](0x3,0x2),0x10)/0xff,_0x22ed1d=parseInt(_0x3b51d3['substr'](0x5,0x2),0x10)/0xff,_0x257a7d=0x0;
_0x257a7d<_0x2b5659;
_0x257a7d+=0x4)_0x31e3e9=_0x5ea920[_0x257a7d+0x3]/0xff,_0xab94e2=_0x31e3e9+0x1-0x1*_0x31e3e9,_0x424185=_0x5ea920[_0x257a7d]/0xff*_0x31e3e9,_0x1ad8ea=_0x5ea920[_0x257a7d+0x1]/0xff*_0x31e3e9,_0x38dd69=_0x5ea920[_0x257a7d+0x2]/0xff*_0x31e3e9,_0xab94e2=0xff/_0xab94e2,_0x5ea920[_0x257a7d]=(_0x424185*_0x330eaa+_0x330eaa*(0x1-_0x31e3e9))*_0xab94e2,_0x5ea920[_0x257a7d+0x1]=(_0x1ad8ea*_0x55dfa6+_0x55dfa6*(0x1-_0x31e3e9))*_0xab94e2,_0x5ea920[_0x257a7d+0x2]=(_0x38dd69*_0x22ed1d+_0x22ed1d*(0x1-_0x31e3e9))*_0xab94e2;
_0x432e05['putImageData'](_0xfb3714,0x0,0x0),this['tintCache'][_0x3b51d3]=_0x5ed9ec;

}return this['tintCache'][_0x3b51d3];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-animation-injector')['requires']('impact.image','impact.animation')['defines'](function(){
ig['Animation']['inject']({
'tint':null,'draw':function(_0x1d69f3,_0x42dabf){
if(this['tint']){
var _0x5796fd=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x1d69f3>ig['system']['width']||_0x42dabf>ig['system']['height']||(0x0>_0x1d69f3+_0x5796fd||0x0>_0x42dabf+_0x5796fd)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTileTint'](this['tint'],_0x1d69f3,_0x42dabf,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x1d69f3+this['pivot']['x']),ig['system']['getDrawPos'](_0x42dabf+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTileTint'](this['tint'],-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

}else this['parent'](_0x1d69f3,_0x42dabf);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-plugin')['requires']('plugins.packer.packer-image-injector','plugins.packer.packer-animation-injector')['defines'](function(){
ig['AtlasImage']=ig['Class']['extend']({
'init':function(_0x2cc317){
this['path']=_0x2cc317;

},'load':function(_0x52a712){
this['loadCallback']=_0x52a712||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache'];

},'onload':function(){
this['loaded']=!0x0,ig['packer']['refreshImageLoadedStatus'](),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['error']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

}
}),ig['packer']={
'textureJson':[],'textureAtlas':[],'jsonLoadStatus':[],'atlasLoadStatus':[],'textureExistStatus':[],'pathMap':{

},'initCallback':null,'initPacker':function(_0xa00e06){
if(window['packerplugin']&&0x0<packerplugin['textures']['length']){
console['log']('Packer\x20Plugin\x201.1.4\x20is\x20enabled,\x20loading\x20'+packerplugin['textures']['length']+'\x20texture\x20atlases...'),ig['packer']['initCallback']=_0xa00e06;
for(_0xa00e06=0x0;
_0xa00e06<packerplugin['textures']['length'];
_0xa00e06++)this['textureExistStatus']['push'](0x1);
this['loadAllJson']();

}else console['log']('Packer\x20Plugin\x201.1.4\x20is\x20disabled,\x20loading\x20individual\x20images...'),_0xa00e06();

},'loadAllJson':function(){
for(var _0x44dd05=0x0;
_0x44dd05<ig['packer']['textureExistStatus']['length'];
_0x44dd05++)0x1==ig['packer']['textureExistStatus'][_0x44dd05]&&(ig['packer']['textureJson']['push'](null),ig['packer']['textureAtlas']['push'](null),ig['packer']['jsonLoadStatus']['push'](0x1),ig['packer']['atlasLoadStatus']['push'](0x0),ig['packer']['textureJson'][_0x44dd05]=JSON['parse'](window['packerplugin']['json'][packerplugin['textures'][_0x44dd05]]));
ig['packer']['onLoadJsonComplete']();

},'onLoadJsonComplete':function(){
for(var _0x43de15=0x0;
_0x43de15<ig['packer']['textureJson']['length'];
_0x43de15++){
var _0x30370c=ig['packer']['textureJson'][_0x43de15],_0x21524f;
for(_0x21524f in _0x30370c['frames'])ig['packer']['pathMap'][_0x21524f]={
'path':_0x21524f,'textureIndex':_0x43de15
};
_0x30370c='media/graphics/packed/'+packerplugin['textures'][_0x43de15]+'.png',0x0<=packerplugin['textures'][_0x43de15]['indexOf']('big-jpg')&&(_0x30370c='media/graphics/packed/'+packerplugin['textures'][_0x43de15]+'.jpg'),_0x30370c=new ig['AtlasImage'](_0x30370c),ig['packer']['textureAtlas'][_0x43de15]=_0x30370c,ig['addResource'](_0x30370c);

}ig['packer']['initCallback']();

},'isImageInAtlas':function(_0x17229b){
return Object['hasOwnProperty']['call'](ig['packer']['pathMap'],_0x17229b)?!0x0:!0x1;

},'refreshImageLoadedStatus':function(){
for(var _0x1b9963 in ig['Image']['cache'])if(Object['hasOwnProperty']['call'](ig['Image']['cache'],_0x1b9963)){
var _0x2ad186=ig['Image']['cache'][_0x1b9963];
ig['packer']['isImageInAtlas'](_0x2ad186['path'])&&(_0x2ad186['loaded']=ig['packer']['isImageLoadedForPath'](_0x2ad186['path']));

}
},'isImageLoadedForPath':function(_0x39c7e0){
return ig['packer']['textureAtlas'][ig['packer']['pathMap'][_0x39c7e0]['textureIndex']]['loaded']?!0x0:!0x1;

},'getAtlasImage':function(_0x4b6557){
return _0x4b6557=ig['packer']['pathMap'][_0x4b6557]['textureIndex'],!ig['packer']['textureAtlas'][_0x4b6557]['loaded']?null:ig['packer']['textureAtlas'][_0x4b6557]['data'];

},'getFrameData':function(_0x22b9dd){
return ig['packer']['textureJson'][ig['packer']['pathMap'][_0x22b9dd]['textureIndex']]['frames'][_0x22b9dd];

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['defines'](function(){
ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['mobile'];

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x5f8bde,_0x1dfa51){
_0x1dfa51['imageSmoothingEnabled']=_0x1dfa51['msImageSmoothingEnabled']=_0x1dfa51['mozImageSmoothingEnabled']=_0x1dfa51['oImageSmoothingEnabled']=!0x1,_0x5f8bde['style']['imageRendering']='-moz-crisp-edges',_0x5f8bde['style']['imageRendering']='-o-crisp-edges',_0x5f8bde['style']['imageRendering']='-webkit-optimize-contrast',_0x5f8bde['style']['imageRendering']='crisp-edges',_0x5f8bde['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x31c131,_0x4212d6){
_0x4212d6['imageSmoothingEnabled']=_0x4212d6['msImageSmoothingEnabled']=_0x4212d6['mozImageSmoothingEnabled']=_0x4212d6['oImageSmoothingEnabled']=!0x0,_0x31c131['style']['imageRendering']='',_0x31c131['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x52456f=!0x1;
try{
_0x52456f=window['self']!==window['top'],!0x1===_0x52456f&&(_0x52456f=0x0<window['frames']['length']);

}catch(_0xf55567){
_0x52456f=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x34c95f){
var _0x170c66=_0x34c95f['target']['tagName'];
if(!('INPUT'==_0x170c66||'TEXTAREA'==_0x170c66)){
if(_0x170c66='keydown'==_0x34c95f['type']?_0x34c95f['keyCode']:0x2==_0x34c95f['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x52456f&&0x0>_0x170c66&&window['focus'](),('touchstart'==_0x34c95f['type']||'mousedown'==_0x34c95f['type'])&&this['mousemove'](_0x34c95f),_0x170c66=this['bindings'][_0x170c66])this['actions'][_0x170c66]=!0x0,this['locks'][_0x170c66]||(this['presses'][_0x170c66]=!0x0,this['locks'][_0x170c66]=!0x0),_0x34c95f['stopPropagation'](),_0x34c95f['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x20576b){
var _0x14b465=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x317554={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x317554=ig['system']['canvas']['getBoundingClientRect']()),_0x20576b=_0x20576b['touches']?_0x20576b['touches'][0x0]:_0x20576b,this['mouse']['x']=(_0x20576b['clientX']-_0x317554['left'])/_0x14b465,this['mouse']['y']=(_0x20576b['clientY']-_0x317554['top'])/_0x14b465;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x56f9db){

}
},'keyup':function(_0x5594d5){
var _0x567799=_0x5594d5['target']['tagName'];
if(!('INPUT'==_0x567799||'TEXTAREA'==_0x567799)){
if(_0x567799=this['bindings']['keyup'==_0x5594d5['type']?_0x5594d5['keyCode']:0x2==_0x5594d5['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x567799]=!0x0,_0x5594d5['stopPropagation'](),_0x5594d5['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4a8d73){

}
}
}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'jellee-roman','source':'media/fonts/jellee-roman'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x2ce4c4=document['createElement']('style');
_0x2ce4c4['type']='text/css';
for(var _0x17cb1f='',_0x308774=0x0;
_0x308774<this['fonts']['length'];
_0x308774++)var _0x1b0505=this['fonts'][_0x308774],_0x17cb1f=_0x17cb1f+('@font-face\x20{
font-family:\x20\x27'+_0x1b0505['name']+'\x27;
src:\x20url(\x27'+_0x1b0505['source']+'.eot\x27);
src:\x20url(\x27'+_0x1b0505['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x1b0505['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x1b0505['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x1b0505['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x1b0505['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x2ce4c4['appendChild'](document['createTextNode'](_0x17cb1f)),document['head']['appendChild'](_0x2ce4c4);

}
},'isValid':function(){
for(var _0xba580a=0x0;
_0xba580a<this['fonts']['length'];
_0xba580a++)if(!this['_isValidName'](this['fonts'][_0xba580a]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x2d3202){
return-0x1==_0x2d3202['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x331c9b,_0x4519da){
this['onload']=_0x331c9b,this['onerror']=_0x4519da;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x5ffcb8=[],_0x5601f7=0x0;
_0x5601f7<this['fontInfo']['fonts']['length'];
_0x5601f7++){
var _0x2aa973=new FontFaceObserver(this['fontInfo']['fonts'][_0x5601f7]['name']);
_0x5ffcb8['push'](_0x2aa973['load']());

}Promise['all'](_0x5ffcb8)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x220367,_0x2abd7d,_0x16c4ac,_0x46bac1){
if(this['JQUERYAVAILABLE'])_0x220367['on'](_0x2abd7d,_0x16c4ac);
else _0x220367['addEventListener'](_0x2abd7d,_0x16c4ac,_0x46bac1);

},'create':function(_0x4d32bf){
return this['JQUERYAVAILABLE']?$('<'+_0x4d32bf+'>'):ig['$new'](_0x4d32bf);

},'getElementByClass':function(_0x2fcd58){
return this['JQUERYAVAILABLE']?$('.'+_0x2fcd58):document['getElementsByClassName'](_0x2fcd58);

},'getElementById':function(_0x196b7){
return this['JQUERYAVAILABLE']?0x0<$(_0x196b7)['length']?$(_0x196b7):null:ig['$'](_0x196b7);

},'appendChild':function(_0x52ca54,_0x541067){
this['JQUERYAVAILABLE']?_0x52ca54['append'](_0x541067):_0x52ca54['appendChild'](_0x541067);

},'appendToBody':function(_0x430d78){
this['JQUERYAVAILABLE']?$('body')['append'](_0x430d78):document['body']['appendChild'](_0x430d78);

},'resize':function(_0x2a352a,_0x53092c,_0x289572){
if(this['JQUERYAVAILABLE'])_0x2a352a['width'](_0x53092c['toFixed'](0x2)),_0x2a352a['height'](_0x289572['toFixed'](0x2));
else{
var _0x13c30f=_0x2a352a['style']['visibility'];
_0x53092c='width:'+_0x53092c['toFixed'](0x2)+'px;
\x20height:'+_0x289572['toFixed'](0x2)+'px;
',this['attr'](_0x2a352a,'style',_0x53092c),_0x2a352a['style']['visibility']=_0x13c30f;

}
},'resizeOffsetLeft':function(_0x3381b8,_0x5bf8f6,_0x3d60a4,_0x1ed04c){
if(this['JQUERYAVAILABLE'])_0x3381b8['width'](_0x5bf8f6['toFixed'](0x2)),_0x3381b8['height'](_0x3d60a4['toFixed'](0x2)),_0x3381b8['css']('left',_0x1ed04c);
else{
var _0x4a7f4e=_0x3381b8['style']['visibility'];
_0x5bf8f6='width:'+_0x5bf8f6['toFixed'](0x2)+'px;
\x20height:'+_0x3d60a4['toFixed'](0x2)+'px;
\x20left:\x20'+_0x1ed04c['toFixed'](0x2)+'px;
',this['attr'](_0x3381b8,'style',_0x5bf8f6),_0x3381b8['style']['visibility']=_0x4a7f4e;

}
},'resizeOffset':function(_0x13c2cf,_0x1122ff,_0x41f460,_0x4c653c,_0x336bca){
if(this['JQUERYAVAILABLE'])_0x13c2cf['width'](_0x1122ff['toFixed'](0x2)),_0x13c2cf['height'](_0x41f460['toFixed'](0x2)),_0x13c2cf['css']('left',_0x4c653c),_0x13c2cf['css']('top',_0x336bca);
else{
var _0x1dfd42=_0x13c2cf['style']['visibility'];
_0x1122ff='width:'+_0x1122ff['toFixed'](0x2)+'px;
\x20height:'+_0x41f460['toFixed'](0x2)+'px;
\x20left:\x20'+_0x4c653c['toFixed'](0x2)+'px;
\x20top:\x20'+_0x336bca['toFixed'](0x2)+'px;
',this['attr'](_0x13c2cf,'style',_0x1122ff),_0x13c2cf['style']['visibility']=_0x1dfd42;

}
},'css':function(_0x1b2ee4,_0x26a404){
if(this['JQUERYAVAILABLE'])_0x1b2ee4['css'](_0x26a404);
else{
var _0x991600='',_0x6088af;
for(_0x6088af in _0x26a404)_0x991600+=_0x6088af+':'+_0x26a404[_0x6088af]+';
';
this['attr'](_0x1b2ee4,'style',_0x991600);

}
},'getOffsets':function(_0x495a81){
return this['JQUERYAVAILABLE']?(_0x495a81=_0x495a81['offset'](),{
'left':_0x495a81['left'],'top':_0x495a81['top']
}):{
'left':_0x495a81['offsetLeft'],'top':_0x495a81['offsetTop']
};

},'attr':function(_0x1c5a25,_0x412ef1,_0x564b84){
if('undefined'===typeof _0x564b84)return this['JQUERYAVAILABLE']?_0x1c5a25['attr'](_0x412ef1):_0x1c5a25['getAttribute'](_0x412ef1);
this['JQUERYAVAILABLE']?_0x1c5a25['attr'](_0x412ef1,_0x564b84):_0x1c5a25['setAttribute'](_0x412ef1,_0x564b84);

},'show':function(_0xfe3159){
_0xfe3159&&'undefined'!==typeof _0xfe3159&&(this['JQUERYAVAILABLE']?(_0xfe3159['show'](),_0xfe3159['css']('visibility','visible')):_0xfe3159&&(_0xfe3159['style']?_0xfe3159['style']['visibility']='visible':_0xfe3159[0x0]&&(_0xfe3159[0x0]['style']['visibility']='visible')));

},'hide':function(_0x4ec151){
_0x4ec151&&'undefined'!==typeof _0x4ec151&&(this['JQUERYAVAILABLE']?(_0x4ec151['hide'](),_0x4ec151['css']('visibility','hidden')):_0x4ec151&&(_0x4ec151['style']?_0x4ec151['style']['visibility']='hidden':_0x4ec151[0x0]&&(_0x4ec151[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x11d006){
for(var _0x2c1a0f=window['location']['search']['substring'](0x1)['split']('&'),_0x12d028=0x0;
_0x12d028<_0x2c1a0f['length'];
_0x12d028++){
var _0x3bcf5e=_0x2c1a0f[_0x12d028]['split']('=');
if(decodeURIComponent(_0x3bcf5e[0x0])==_0x11d006)return decodeURIComponent(_0x3bcf5e[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x2ca5f2=this['getQueryVariable']('device');
if(_0x2ca5f2)switch(_0x2ca5f2){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x1ceda0=this['getQueryVariable']('force-rotate');
if(_0x1ceda0)switch(_0x1ceda0){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x94d483,_0x2ae468){
this['x']=_0x94d483||0x0,this['y']=_0x2ae468||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x12542b){
return typeof _0x12542b===this['valType']&&(this['y']=_0x12542b),this['y'];

},'col':function(_0x2161f4){
return typeof _0x2161f4===this['valType']&&(this['x']=_0x2161f4),this['x'];

},'add':function(_0x6c658e){
return _0x6c658e instanceof Vector2?(this['x']+=_0x6c658e['x'],this['y']+=_0x6c658e['y']):(this['x']+=_0x6c658e,this['y']+=_0x6c658e),this;

},'sub':function(_0x5d2af0){
return _0x5d2af0 instanceof Vector2?(this['x']-=_0x5d2af0['x'],this['y']-=_0x5d2af0['y']):(this['x']-=_0x5d2af0,this['y']-=_0x5d2af0),this;

},'mul':function(_0x5655df){
return _0x5655df instanceof Vector2?(this['x']*=_0x5655df['x'],this['y']*=_0x5655df['y']):(this['x']*=_0x5655df,this['y']*=_0x5655df),this;

},'div':function(_0xf98b00){
return _0xf98b00 instanceof Vector2?(0x0!=_0xf98b00['x']&&(this['x']/=_0xf98b00['x']),0x0!=_0xf98b00['y']&&(this['y']/=_0xf98b00['y'])):0x0!=_0xf98b00&&(this['x']/=_0xf98b00,this['y']/=_0xf98b00),this;

},'equals':function(_0x585dec){
return this['x']==_0x585dec['x']&&this['y']==_0x585dec['y'];

},'dot':function(_0x78fefa){
return this['x']*_0x78fefa['x']+this['y']*_0x78fefa['y'];

},'cross':function(_0x3c0e43){
return this['x']*_0x3c0e43['y']-this['y']*_0x3c0e43['x'];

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

},'angleTo':function(_0x3abe27){
return Math['acos'](this['dot'](_0x3abe27)/(this['length']()*_0x3abe27['length']()));

},'toArray':function(_0x5c347d){
return[this['x'],this['y']]['slice'](0x0,_0x5c347d||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x338fc4,_0x3ff694){
return this['x']=_0x338fc4,this['y']=_0x3ff694,this;

},'unit':function(){
var _0x397ae9=this['length']();
if(0x0<_0x397ae9)return new Vector2(this['x']/_0x397ae9,this['y']/_0x397ae9);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x4ca478=this['x'];
return this['x']=-this['y'],this['y']=_0x4ca478,this;

},'turnLeft':function(){
var _0x4666cc=this['x'];
return this['x']=this['y'],this['y']=-_0x4666cc,this;

},'rotate':function(_0x2a2a62){
var _0x411a95=this['clone']();
return this['x']=_0x411a95['x']*Math['cos'](_0x2a2a62)-_0x411a95['y']*Math['sin'](_0x2a2a62),this['y']=_0x411a95['x']*Math['sin'](_0x2a2a62)+_0x411a95['y']*Math['cos'](_0x2a2a62),this;

}
},Vector2['negative']=function(_0x187af){
return new Vector2(-_0x187af['x'],-_0x187af['y']);

},Vector2['add']=function(_0x286e80,_0x7275a8){
return _0x7275a8 instanceof Vector2?new Vector2(_0x286e80['x']+_0x7275a8['x'],_0x286e80['y']+_0x7275a8['y']):new Vector2(_0x286e80['x']+v,_0x286e80['y']+v);

},Vector2['subtract']=function(_0x4f7a71,_0x2b06b6){
return _0x2b06b6 instanceof Vector2?new Vector2(_0x4f7a71['x']-_0x2b06b6['x'],_0x4f7a71['y']-_0x2b06b6['y']):new Vector2(_0x4f7a71['x']-v,_0x4f7a71['y']-v);

},Vector2['multiply']=function(_0xf8632f,_0x1ba82c){
return _0x1ba82c instanceof Vector2?new Vector2(_0xf8632f['x']*_0x1ba82c['x'],_0xf8632f['y']*_0x1ba82c['y']):new Vector2(_0xf8632f['x']*v,_0xf8632f['y']*v);

},Vector2['divide']=function(_0x1567fd,_0x11e83b){
return _0x11e83b instanceof Vector2?new Vector2(_0x1567fd['x']/_0x11e83b['x'],_0x1567fd['y']/_0x11e83b['y']):new Vector2(_0x1567fd['x']/v,_0x1567fd['y']/v);

},Vector2['equals']=function(_0x9c38a9,_0x199a4c){
return _0x9c38a9['x']==_0x199a4c['x']&&_0x9c38a9['y']==_0x199a4c['y'];

},Vector2['dot']=function(_0x3082bc,_0x1fb8e9){
return _0x3082bc['x']*_0x1fb8e9['x']+_0x3082bc['y']*_0x1fb8e9['y'];

},Vector2['cross']=function(_0x572d2d,_0x5b4e42){
return _0x572d2d['x']*_0x5b4e42['y']-_0x572d2d['y']*_0x5b4e42['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x21c,0x3c0)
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
},'init':function(_0x462458){
this['domHandler']=_0x462458;
if('undefined'===typeof _0x462458)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0xf88b81=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0xf88b81['x'],this['mobile']['actualSize']['y']/_0xf88b81['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x372838=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x372838=_0x372838['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0xf88b81['x']*_0x372838,this['mobile']['actualSize']['y']=_0xf88b81['y']*_0x372838,this['scaleRatioMultiplier']['x']=_0x372838,this['scaleRatioMultiplier']['y']=_0x372838;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0xf88b81=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0xf88b81['x'],this['desktop']['actualSize']['y']/_0xf88b81['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x372838=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x372838=_0x372838['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0xf88b81['x']*_0x372838,this['desktop']['actualSize']['y']=_0xf88b81['y']*_0x372838,this['scaleRatioMultiplier']['x']=_0x372838,this['scaleRatioMultiplier']['y']=_0x372838);

},'resizeLayers':function(){
for(var _0x95ce76=0x0;
_0x95ce76<this['coreDivsToResize']['length'];
_0x95ce76++){
var _0x5f28de=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x95ce76]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x167eee=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x4c0c36=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x167eee&&(_0x167eee=0x0),0x0>_0x4c0c36&&(_0x4c0c36=0x0),ig['domHandler']['resizeOffset'](_0x5f28de,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x167eee,_0x4c0c36);
var _0x42f9b7=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x5f28de,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x42f9b7=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x167eee=Math['min'](_0x42f9b7['x'],_0x42f9b7['y']),_0x42f9b7=this['mobile']['actualResolution']['y']*_0x167eee,_0x432693=this['mobile']['actualResolution']['x']*_0x167eee,_0x167eee=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x42f9b7/0x2),_0x4c0c36=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x432693/0x2);
0x0>_0x167eee&&(_0x167eee=0x0),0x0>_0x4c0c36&&(_0x4c0c36=0x0),ig['domHandler']['resizeOffset'](_0x5f28de,Math['floor'](_0x42f9b7),Math['floor'](_0x432693),_0x167eee,_0x4c0c36);

}
}
}else ig['domHandler']['resize'](_0x5f28de,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x5f28de,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x167eee=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x4c0c36=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x167eee&&(_0x167eee=0x0),0x0>_0x4c0c36&&(_0x4c0c36=0x0),ig['domHandler']['resizeOffset'](_0x5f28de,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x167eee,_0x4c0c36));

}for(var _0x29d529 in this['adsToResize'])_0x95ce76=ig['domHandler']['getElementById']('#'+_0x29d529),_0x5f28de=ig['domHandler']['getElementById']('#'+_0x29d529+'-Box'),_0x42f9b7=(window['innerWidth']-this['adsToResize'][_0x29d529]['box-width'])/0x2+'px',_0x167eee=(window['innerHeight']-this['adsToResize'][_0x29d529]['box-height'])/0x2+'px',_0x95ce76&&ig['domHandler']['css'](_0x95ce76,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x5f28de&&ig['domHandler']['css'](_0x5f28de,{
'left':_0x42f9b7,'top':_0x167eee
});
_0x95ce76=ig['domHandler']['getElementById']('#canvas'),_0x5f28de=ig['domHandler']['getOffsets'](_0x95ce76),_0x95ce76=_0x5f28de['left'],_0x5f28de=_0x5f28de['top'],_0x42f9b7=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x29d529 in this['dynamicClickableEntityDivs']){
_0x167eee=ig['domHandler']['getElementById']('#'+_0x29d529);
if(ig['ua']['mobile']){
var _0x432693=this['dynamicClickableEntityDivs'][_0x29d529]['entity_pos_x'],_0x15834c=this['dynamicClickableEntityDivs'][_0x29d529]['entity_pos_y'],_0x305248=this['dynamicClickableEntityDivs'][_0x29d529]['width'],_0x4c0c36=this['dynamicClickableEntityDivs'][_0x29d529]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x432693=Math['floor'](_0x95ce76+_0x432693*this['scaleRatioMultiplier']['x'])+'px',_0x15834c=Math['floor'](_0x5f28de+_0x15834c*this['scaleRatioMultiplier']['y'])+'px',_0x305248=Math['floor'](_0x305248*this['scaleRatioMultiplier']['x'])+'px',_0x4c0c36=Math['floor'](_0x4c0c36*this['scaleRatioMultiplier']['y'])+'px'):(_0x432693=Math['floor'](_0x432693*this['sizeRatio']['x'])+'px',_0x15834c=Math['floor'](_0x15834c*this['sizeRatio']['y'])+'px',_0x305248=Math['floor'](_0x305248*this['sizeRatio']['x'])+'px',_0x4c0c36=Math['floor'](_0x4c0c36*this['sizeRatio']['y'])+'px');

}else _0x432693=this['dynamicClickableEntityDivs'][_0x29d529]['entity_pos_x'],_0x15834c=this['dynamicClickableEntityDivs'][_0x29d529]['entity_pos_y'],_0x305248=this['dynamicClickableEntityDivs'][_0x29d529]['width'],_0x4c0c36=this['dynamicClickableEntityDivs'][_0x29d529]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x432693=Math['floor'](_0x432693*this['sizeRatio']['x'])+'px',_0x15834c=Math['floor'](_0x15834c*this['sizeRatio']['y'])+'px',_0x305248=Math['floor'](_0x305248*this['sizeRatio']['x'])+'px',_0x4c0c36=Math['floor'](_0x4c0c36*this['sizeRatio']['y'])+'px'):(_0x432693=Math['floor'](_0x95ce76+_0x432693*this['scaleRatioMultiplier']['x'])+'px',_0x15834c=Math['floor'](_0x5f28de+_0x15834c*this['scaleRatioMultiplier']['y'])+'px',_0x305248=Math['floor'](_0x305248*this['scaleRatioMultiplier']['x'])+'px',_0x4c0c36=Math['floor'](_0x4c0c36*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x167eee,{
'float':'left','position':'absolute','left':_0x432693,'top':_0x15834c,'width':_0x305248,'height':_0x4c0c36,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x29d529]['font-size']&&ig['domHandler']['css'](_0x167eee,{
'font-size':this['dynamicClickableEntityDivs'][_0x29d529]['font-size']*_0x42f9b7+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x4bfef1=!0x1,_0x4bfef1=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x5d41f0=this['domHandler']['getElementById']('#orientate'),_0x4fcb33=this['domHandler']['getElementById']('#game');
_0x4bfef1?(this['domHandler']['show'](_0x5d41f0),this['domHandler']['hide'](_0x4fcb33),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x4fcb33),this['domHandler']['hide'](_0x5d41f0),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x30a74f in this['adsToResize']){
var _0x5e0821=ig['domHandler']['getElementById']('#'+_0x30a74f),_0xf3929c=ig['domHandler']['getElementById']('#'+_0x30a74f+'-Box'),_0x26d598=(window['innerWidth']-this['adsToResize'][_0x30a74f]['box-width'])/0x2+'px',_0x1615f9=(window['innerHeight']-this['adsToResize'][_0x30a74f]['box-height'])/0x2+'px';
_0x5e0821&&ig['domHandler']['css'](_0x5e0821,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0xf3929c&&ig['domHandler']['css'](_0xf3929c,{
'left':_0x26d598,'top':_0x1615f9
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x4409c6){
return _0x4409c6['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x32a505){
return _0x32a505['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x24affc){
return _0x24affc['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x478fe7){
window['scrollTo'](0x0,0x1),_0x478fe7['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x32f072=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x29e893='ontouchstart'in document['documentElement'];
if(_0x32f072&&_0x29e893){
var _0x237904=_0x32f072=!0x1,_0x4e67d2=0x0,_0x294050=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x32f072=!0x0);

}catch(_0x3f3395){

}try{
if(_0x32f072)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x5109e6){

}_0x32f072=document['head']||document['body'],_0x29e893=document['createElement']('style'),_0x29e893['type']='text/css',_0x29e893['styleSheet']?_0x29e893['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x29e893['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x32f072['appendChild'](_0x29e893);
try{
addEventListener('test',null,{
get 'passive'(){
_0x237904=!0x0;

}
});

}catch(_0x342512){

}document['addEventListener']('touchstart',function(_0x4b130f){
0x1===_0x4b130f['touches']['length']&&(_0x4e67d2=_0x4b130f['touches'][0x0]['clientY'],_0x294050=0x0===window['pageYOffset']);

},!!_0x237904&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x421102){
var _0x48a606;
if(_0x48a606=_0x294050){
_0x294050=!0x1,_0x48a606=_0x421102['touches'][0x0]['clientY'];
var _0x3cb94c=_0x48a606-_0x4e67d2;
_0x48a606=(_0x4e67d2=_0x48a606,0x0<_0x3cb94c);

}if(_0x48a606)return _0x421102['preventDefault']();

},!!_0x237904&&{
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
},'run':function(_0x4a3075,_0x2b4707){
if(this['apiAvailable'][_0x4a3075])this['apiAvailable'][_0x4a3075](_0x2b4707);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x5e33e7){
this['debug']&&console['log']('play\x20sound\x20',_0x5e33e7);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x1393c1){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x1393c1?this['stayMuteFlag']=!0x0:_0x1393c1&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x3e7ee6){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x3e7ee6?this['stayMuteFlag']=!0x1:_0x3e7ee6&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x4c1271,_0x3b7611){
this['parent'](_0x4c1271,_0x3b7611);
for(var _0x1f5830 in _0x4c1271)this['soundList'][_0x1f5830]=_0x1f5830,ig['music']['add'](_0x4c1271[_0x1f5830]['path']+'.*',_0x1f5830);
_0x3b7611&&_0x3b7611['loop']&&(ig['music']['loop']=_0x3b7611['loop']);

},'play':function(_0x4a982c){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x4a982c?ig['music']['play'](_0x4a982c):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x3cdcd9){
console['log']('impactmusic:',_0x3cdcd9),ig['music']['volume']=0x0>_0x3cdcd9?0x0:isNaN(_0x3cdcd9)?0x1:0x1<_0x3cdcd9?0x1:_0x3cdcd9;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x1279c4){
this['parent'](_0x1279c4),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x4e2943){
this['parent'](_0x4e2943),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x29ed76,_0x250bff){
this['parent'](_0x29ed76,_0x250bff);
for(var _0x478ede in _0x29ed76){
var _0x28c1d7=new ig['Sound'](_0x29ed76[_0x478ede]['path']+'.*');
this['soundList'][_0x478ede]=_0x28c1d7;

}
},'play':function(_0x3d610c){
this['stayMuteFlag']||('object'===typeof _0x3d610c?(console['log'](_0x3d610c+'\x20exists'),_0x3d610c['play']()):'string'===typeof _0x3d610c&&this['soundList'][_0x3d610c]['play']());

},'stop':function(_0x3fbaf){
this['parent'](_0x3fbaf),_0x3fbaf['stop']();

},'volume':function(_0x3fcb46){
ig['soundManager']['volume']=0x0>_0x3fcb46?0x0:isNaN(_0x3fcb46)?0x1:0x1<_0x3fcb46?0x1:_0x3fcb46;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x5bf212){
this['parent'](_0x5bf212),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x540e1f){
this['parent'](_0x540e1f),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x5cdf9d,_0x2f9f8c){
this['parent'](_0x5cdf9d,_0x2f9f8c);
for(var _0x4e7cd7 in _0x5cdf9d){
var _0x3b6aa8=_0x5cdf9d[_0x4e7cd7]['path'],_0x3b6aa8=new Howl({
'src':[_0x3b6aa8+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3b6aa8+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x4e7cd7]=_0x3b6aa8;

}
},'play':function(_0x2d1ac6){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x2d1ac6?_0x2d1ac6['play']():'string'===typeof _0x2d1ac6&&this['soundList'][_0x2d1ac6]['play']());

},'stop':function(_0x1da999){
this['parent'](_0x1da999),'object'===typeof _0x1da999?_0x1da999['stop']():'string'===typeof _0x1da999&&this['soundList'][_0x1da999]['stop']();

},'volume':function(_0x44ce73){
for(var _0x4eb6e1 in this['soundList']){
if(0x0>_0x44ce73){
this['soundList'][_0x4eb6e1]['volume'](0x0);
break;

}isNaN(_0x44ce73)?this['soundList'][_0x4eb6e1]['volume'](0x1):0x1<_0x44ce73?this['soundList'][_0x4eb6e1]['volume'](0x1):this['soundList'][_0x4eb6e1]['volume'](_0x44ce73);

}
},'getVolume':function(){
for(var _0x4137c6 in this['soundList'])return this['soundList'][_0x4137c6]['volume']();

},'mute':function(_0x12028b){
this['parent'](_0x12028b),Howler['mute'](!0x0);

},'unmute':function(_0x322815){
this['parent'](_0x322815),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x2c174a,_0xffe73e){
this['parent'](_0x2c174a,_0xffe73e);
for(var _0x321338 in _0x2c174a){
var _0x1a9d70=_0x2c174a[_0x321338]['path'],_0x1a9d70=new Howl({
'src':[_0x1a9d70+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1a9d70+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x321338]=_0x1a9d70;

}
},'play':function(_0x52eed1){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x52eed1)this['bgmPlaying']=!0x0,_0x52eed1['play']();
else{
if('string'===typeof _0x52eed1)this['bgmPlaying']=!0x0,this['soundList'][_0x52eed1]['play']();
else for(var _0x2ffe5b in this['soundList']){
this['soundList'][_0x2ffe5b]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x234f10){
this['parent'](_0x234f10);
if(this['bgmPlaying']){
for(var _0x4c0afd in this['soundList'])this['soundList'][_0x4c0afd]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x51e648){
console['log']('howler',_0x51e648);
for(var _0x441015 in this['soundList']){
if(0x0>_0x51e648){
this['soundList'][_0x441015]['volume'](0x0);
break;

}isNaN(_0x51e648)?this['soundList'][_0x441015]['volume'](0x1):0x1<_0x51e648?this['soundList'][_0x441015]['volume'](0x1):this['soundList'][_0x441015]['volume'](_0x51e648);

}
},'getVolume':function(){
for(var _0x3856c6 in this['soundList'])return this['soundList'][_0x3856c6]['volume']();

},'mute':function(_0xebe7c5){
this['parent'](_0xebe7c5),Howler['mute'](!0x0);

},'unmute':function(_0x29f581){
this['parent'](_0x29f581),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x3a43c1,_0x2ccb0f){
this['parent'](_0x3a43c1,_0x2ccb0f);
for(var _0x40991d in _0x3a43c1){
this['soundList'][_0x40991d]=_0x40991d;
var _0x5723c7=_0x3a43c1[_0x40991d]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x5723c7+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5723c7+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x3a43c1[_0x40991d]['startMp3'],'end':_0x3a43c1[_0x40991d]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x30c78a){
console['log']('jukebox:',_0x30c78a),0x0>=_0x30c78a?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x30c78a)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x30c78a?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x30c78a);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x285aa5){
this['parent'](_0x285aa5),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x223b51){
this['parent'](_0x223b51),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x18fea8){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x59581e){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x14f367){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x18fea8));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x18fea8,this['initWebAudio'](_0x18fea8));

},'initWebAudio':function(_0x38f4b4){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x1eda53='start',_0x19ab1b='stop',_0x27c59e=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x27c59e['start']&&(_0x1eda53='noteOn'),this['webaudio']['compatibility']['start']=_0x1eda53,'function'!==typeof _0x27c59e['stop']&&(_0x19ab1b='noteOff'),this['webaudio']['compatibility']['stop']=_0x19ab1b;
for(var _0x12bea8 in _0x38f4b4){
this['soundList'][_0x12bea8]=_0x12bea8;
var _0x19ab1b=_0x38f4b4[_0x12bea8]['path'],_0x1eda53=_0x19ab1b+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x3b0dcc=_0x19ab1b+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x3b0dcc=_0x1eda53):(_0x19ab1b=navigator['userAgent']['toLowerCase'](),-0x1!=_0x19ab1b['indexOf']('safari')&&-0x1>=_0x19ab1b['indexOf']('chrome')&&(_0x3b0dcc=_0x1eda53),_0x19ab1b['indexOf']('win64')&&(_0x3b0dcc=_0x1eda53));
var _0x8c92dd=new XMLHttpRequest();
_0x8c92dd['open']('GET',_0x3b0dcc,!0x0),_0x8c92dd['responseType']='arraybuffer',_0x8c92dd['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x8c92dd['response'],function(_0x2c47ab){
this['webaudio']['buffer']=_0x2c47ab,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x3b0dcc+'\x22.');

});

}['bind'](this),_0x8c92dd['send']();
if(0x4==_0x8c92dd['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x4d4813){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x38f4b4));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x2d7173=function(){
var _0x331904=webaudio['context'],_0x5f0496=_0x331904['createBuffer'](0x1,0x1,0x5622),_0x1452d7=_0x331904['createBufferSource']();
_0x1452d7['buffer']=_0x5f0496,_0x1452d7['connect'](_0x331904['destination']),'undefined'===typeof _0x1452d7['start']?_0x1452d7['noteOn'](0x0):_0x1452d7['start'](0x0),setTimeout(function(){
(_0x1452d7['playbackState']===_0x1452d7['PLAYING_STATE']||_0x1452d7['playbackState']===_0x1452d7['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x2d7173,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x2d7173,!0x1);

}
},'initHTML5Audio':function(_0x9191f9){
if(this['useHTML5Audio']&&this['audio']){
var _0x5a253e=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x5a253e['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x5a253e['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x5a253e['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x5a253e['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x5a253e['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x5a253e['canPlayType']('audio/x-m4a;
')||_0x5a253e['canPlayType']('audio/m4a;
')||_0x5a253e['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x5a253e['canPlayType']('audio/x-mp4;
')||_0x5a253e['canPlayType']('audio/mp4;
')||_0x5a253e['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x5a253e['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x344e38 in _0x9191f9){
this['soundList'][_0x344e38]=_0x344e38;
var _0x2dad5f=_0x9191f9[_0x344e38]['path'],_0x5a253e=_0x2dad5f+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x2dad5f=_0x2dad5f+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x3fcb87=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x3fcb87=_0x5a253e:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x3fcb87=_0x2dad5f);
if(_0x3fcb87){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x3fcb87=_0x2dad5f):(_0x9191f9=navigator['userAgent']['toLowerCase'](),-0x1!=_0x9191f9['indexOf']('safari')&&-0x1>=_0x9191f9['indexOf']('chrome')&&(_0x3fcb87=_0x2dad5f)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x3fcb87,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x3fcb87,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x592eb7=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x592eb7,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x592eb7,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x5a831f,_0x313a6f){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x313a6f&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x3a76b5='start',_0x5e8800='stop',_0x58d870=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x58d870['start']&&(_0x3a76b5='noteOn'),this['webaudio']['compatibility']['start']=_0x3a76b5,'function'!==typeof _0x58d870['stop']&&(_0x5e8800='noteOff'),this['webaudio']['compatibility']['stop']=_0x5e8800,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x3af876){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x5a831f||isNaN(_0x5a831f))_0x5a831f=0x0,this['pausedTime']&&(_0x5a831f=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x5a831f,this['webaudio']['buffer']['duration']-_0x5a831f),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x5a831f));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x5a831f);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x183fce=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x5a831f)&&(_0x5a831f=0x0,this['pausedTime']&&(_0x5a831f=this['pausedTime'])),_0x3a76b5=this['_duration']-_0x5a831f,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x21dcf0=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x21dcf0;

}this['play']();

}['bind'](this),0x3e8*_0x3a76b5+this['playDelay']),0x4===_0x183fce['readyState']||!_0x183fce['readyState']&&navigator['isCocoonJS'])_0x183fce['readyState']=0x4,_0x183fce['currentTime']=_0x5a831f,_0x183fce['muted']=this['muteFlag']||_0x183fce['muted'],_0x183fce['volume']=this['_volume'],setTimeout(function(){
_0x183fce['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x3043b9=function(){
typeof('function'==this['play'])&&(this['play'](),_0x183fce['removeEventListener']('canplaythrough',_0x3043b9,!0x1));

}['bind'](this);
_0x183fce['addEventListener']('canplaythrough',_0x3043b9,!0x1);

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
var _0x5d6af6=this['audio'];
0x4==_0x5d6af6['readyState']&&(this['pausedTime']=_0x5d6af6['currentTime'],_0x5d6af6['currentTime']=0x0,_0x5d6af6['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x25759d){
if(isNaN(_0x25759d)||null==_0x25759d)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x25759d,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x2327ca){
this['parent'](_0x2327ca),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x5105ef){
this['parent'](_0x5105ef),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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
},'cookie':{
'path':'media/audio/cookie'
},'crunch':{
'path':'media/audio/crunch'
},'increase':{
'path':'media/audio/increase'
},'logosplash1':{
'path':'media/audio/opening/logosplash1'
},'logosplash2':{
'path':'media/audio/opening/logosplash2'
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

},'muteSFX':function(_0x20b7cc){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x20b7cc);

},'muteBGM':function(_0x42495e){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x42495e);

},'unmuteSFX':function(_0xcd6e6e){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0xcd6e6e);

},'unmuteBGM':function(_0x52487a){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x52487a);

},'muteAll':function(_0x464831){
this['muteSFX'](_0x464831),this['muteBGM'](_0x464831);

},'unmuteAll':function(_0x5bc096){
this['unlockWebAudio'](),this['unmuteSFX'](_0x5bc096),this['unmuteBGM'](_0x5bc096);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x59b58b;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x250b71=this['bgmPlayer']['jukeboxPlayer'];
if(_0x250b71){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x59b58b=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x219730=0.1;
ig['ua']['mobile']&&(_0x219730=0.115,ig['ua']['android']&&(_0x219730=0.45,_0x59b58b&&(_0x219730=0.3))),_0x250b71['settings']['spritemap']['music']&&(_0x59b58b=_0x250b71['settings']['spritemap']['music']['end']-_0x219730,_0x250b71['getCurrentTime']()>=_0x59b58b&&(_0x59b58b=_0x250b71['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x250b71['play'](_0x59b58b,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x219730)):_0x250b71['setCurrentTime'](_0x59b58b)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x59b58b=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x219730=0.1,ig['ua']['mobile']&&(_0x219730=0.115,ig['ua']['android']&&(_0x219730=0.45,_0x59b58b&&(_0x219730=0.3))),_0x250b71=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x250b71=0.05),ig['music']['currentTrack']&&(_0x59b58b=ig['music']['currentTrack']['duration']-_0x219730,ig['music']['currentTrack']['currentTime']>=_0x59b58b&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x250b71,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x219730)):ig['music']['currentTrack']['currentTime']=_0x250b71)));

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
var _0x1b3042=null;
return this['browserPrefixes']['forEach'](function(_0x2683ad){
if(this['getHiddenPropertyName'](_0x2683ad)in document)return _0x1b3042=_0x2683ad;

}['bind'](this)),_0x1b3042;

},'getHiddenPropertyName':function(_0xdf4e5){
return _0xdf4e5?_0xdf4e5+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x166668){
return(_0x166668?_0x166668:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x586c9b){
return _0x586c9b?_0x586c9b+'VisibilityState':'visibilityState';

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

},'focus':function(_0x13fc4f){
window['focus']&&_0x13fc4f&&window['focus']();

},'handleDelayedEvent':function(_0x111db){
if(!this['hasView']()||'pause'===_0x111db['type']||'pageHide'===_0x111db['type']||'blur'===_0x111db['type']||'focusout'===_0x111db['type']){
if('blur'===_0x111db['type']||'focusout'===_0x111db['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x111db);

}if('focus'===_0x111db['type']||'focusin'===_0x111db['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x111db);

},'startDelayedEventHandler':function(_0x110cec){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x26b281){
this['handleDelayedEvent'](_0x26b281);

}['bind'](this,_0x110cec),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x110cec):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x4b43a0){
this['handleDelayedEvent'](_0x4b43a0);

}['bind'](this,_0x110cec),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x110cec):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x2676e0){
this['handleDelayedEvent'](_0x2676e0);

}['bind'](this,_0x110cec),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x110cec);

},'onChange':function(_0x2b4770){
this['startDelayedEventHandler'](_0x2b4770);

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

},'isSet':function(_0x3772af){
return null!==this['get'](_0x3772af);

},'initUnset':function(_0x2fd3e1,_0x41baa1){
null===this['get'](_0x2fd3e1)&&this['set'](_0x2fd3e1,_0x41baa1);

},'get':function(_0x4881f4){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x4881f4));

}catch(_0x368054){
return window['localStorage']['getItem'](_0x4881f4);

}
},'getInt':function(_0x248723){
return~~this['get'](_0x248723);

},'getFloat':function(_0xccf318){
return parseFloat(this['get'](_0xccf318));

},'getBool':function(_0x37d13f){
return!!this['get'](_0x37d13f);

},'key':function(_0x49b813){
return this['isCapable']()?window['localStorage']['key'](_0x49b813):null;

},'set':function(_0x573f14,_0x10164e){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x573f14,JSON['stringify'](_0x10164e));

}catch(_0x3e4862){
console['log'](_0x3e4862);

}
},'setHighest':function(_0x20491b,_0x788b53){
_0x788b53>this['getFloat'](_0x20491b)&&this['set'](_0x20491b,_0x788b53);

},'remove':function(_0x494486){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x494486);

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
for(var _0xd84cc1 in this['bindings']){
this[_0xd84cc1]=_0xd84cc1;
for(var _0xe0866c=0x0;
_0xe0866c<this['bindings'][_0xd84cc1]['length'];
_0xe0866c++)ig['input']['bind'](this['bindings'][_0xd84cc1][_0xe0866c],_0xd84cc1);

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
for(var _0x5869ff in this['bindings']){
this[_0x5869ff]=_0x5869ff;
for(var _0x18bb95=0x0;
_0x18bb95<this['bindings'][_0x5869ff]['length'];
_0x18bb95++)ig['input']['bind'](this['bindings'][_0x5869ff][_0x18bb95],_0x5869ff);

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
var _0x14eb5a=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x14eb5a&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x14eb5a;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x51ce3d){
return'object'==typeof _0x51ce3d?_0x51ce3d['pressed']:0x1==_0x51ce3d;

},'buttonDown':function(_0x2964a0){
if(_0x2964a0=this['bindings'][_0x2964a0])this['states'][_0x2964a0]=!0x0,this['downLocks'][_0x2964a0]||(this['presses'][_0x2964a0]=!0x0,this['downLocks'][_0x2964a0]=!0x0);

},'buttonUp':function(_0x36e1b7){
if((_0x36e1b7=this['bindings'][_0x36e1b7])&&this['downLocks'][_0x36e1b7]&&!this['upLocks'][_0x36e1b7])this['states'][_0x36e1b7]=!0x1,this['releases'][_0x36e1b7]=!0x0,this['upLocks'][_0x36e1b7]=!0x0;

},'clearPressed':function(){
for(var _0x58dd9b in this['releases'])this['states'][_0x58dd9b]=!0x1,this['downLocks'][_0x58dd9b]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x1be5e4,_0x5da432){
this['bindings'][_0x1be5e4]=_0x5da432;

},'unbind':function(_0x361575){
this['releases'][this['bindings'][_0x361575]]=!0x0,this['bindings'][_0x361575]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x5de933){
return this['states'][_0x5de933];

},'pressed':function(_0x3c8617){
return this['presses'][_0x3c8617];

},'released':function(_0x5b3766){
return this['releases'][_0x5b3766];

},'clamp':function(_0x13a03d,_0x309ce2,_0x329105){
return _0x13a03d<_0x309ce2?_0x309ce2:_0x13a03d>_0x329105?_0x329105:_0x13a03d;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x2ce97c in this['bindings']){
for(var _0x937271=!0x1,_0x3b220b=0x0;
_0x3b220b<this['list']['length'];
_0x3b220b++){
var _0x3e0796=this['list'][_0x3b220b];
if(_0x3e0796&&_0x3e0796['buttons']&&this['buttonPressed'](_0x3e0796['buttons'][_0x2ce97c])){
_0x937271=!0x0;
break;

}
}_0x937271?this['buttonDown'](_0x2ce97c):this['buttonUp'](_0x2ce97c);

}for(_0x3b220b=0x0;
_0x3b220b<this['list']['length'];
_0x3b220b++)if((_0x3e0796=this['list'][_0x3b220b])&&_0x3e0796['axes']){
_0x2ce97c=_0x3e0796['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x937271=_0x3e0796['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x31e9d3=_0x3e0796['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x3e0796=_0x3e0796['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x2ce97c)?0x0:_0x2ce97c,this['leftStick']['y']+=isNaN(_0x937271)?0x0:_0x937271,this['rightStick']['x']+=isNaN(_0x31e9d3)?0x0:_0x31e9d3,this['rightStick']['y']+=isNaN(_0x3e0796)?0x0:_0x3e0796;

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
for(var _0x3993b9 in this['bindings'])for(var _0x21cb8a=0x0;
_0x21cb8a<this['bindings'][_0x3993b9]['length'];
_0x21cb8a++)ig['gamepadInput']['bind'](this['bindings'][_0x3993b9][_0x21cb8a],_0x3993b9);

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
for(var _0x4ef082=[],_0x2bd776=0x0;
_0x2bd776<ig['multitouchInput']['touches']['length'];
_0x2bd776++){
var _0x4eea19=ig['multitouchInput']['touches'][_0x2bd776];
_0x4ef082['push']({
'x':_0x4eea19['x'],'y':_0x4eea19['y']
});

}return _0x4ef082;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x122b18){
if(ig['ua']['touchDevice']){
var _0x1d21e7=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2f2a42=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1d21e7=ig['system']['scale']*(_0x1d21e7/ ig['system']['realWidth']),_0x2f2a42=ig['system']['scale']*(_0x2f2a42/ ig['system']['realHeight']);
if(_0x122b18['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x122b18['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x403a08={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x403a08=ig['system']['canvas']['getBoundingClientRect']());
for(var _0xe9c796=0x0;
_0xe9c796<_0x122b18['touches']['length'];
_0xe9c796++){
var _0xc4259c=_0x122b18['touches'][_0xe9c796];
_0xc4259c&&this['touches']['push']({
'x':(_0xc4259c['clientX']-_0x403a08['left'])/_0x1d21e7,'y':(_0xc4259c['clientY']-_0x403a08['top'])/_0x2f2a42
});

}
}else this['windowMove'](_0x122b18);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x551372){

}
},'touchdown':function(_0x7d4745){
var _0x393a3d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x51b0d0=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x393a3d=ig['system']['scale']*(_0x393a3d/ ig['system']['realWidth']),_0x51b0d0=ig['system']['scale']*(_0x51b0d0/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x7d4745);
else{
if(ig['ua']['touchDevice']&&_0x7d4745['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x7d4745['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0xe0bb97={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xe0bb97=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x143ab8=0x0;
_0x143ab8<_0x7d4745['touches']['length'];
_0x143ab8++){
var _0xaeedc2=_0x7d4745['touches'][_0x143ab8];
_0xaeedc2&&this['touches']['push']({
'x':(_0xaeedc2['clientX']-_0xe0bb97['left'])/_0x393a3d,'y':(_0xaeedc2['clientY']-_0xe0bb97['top'])/_0x51b0d0
});

}
}
}
},'touchup':function(_0x2934fc){
var _0x2a7ec5=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x2a7ec5=ig['system']['scale']*(_0x2a7ec5/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x2934fc);
else{
this['lastEventUp']=_0x2934fc;
var _0x317de0={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x317de0=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x2934fc=(_0x2934fc['changedTouches'][0x0]['clientX']-_0x317de0['left'])/_0x2a7ec5;
for(_0x2a7ec5=0x0;
_0x2a7ec5<this['touches']['length'];
_0x2a7ec5++)this['touches'][_0x2a7ec5]['x']>=_0x2934fc-0x28&&this['touches'][_0x2a7ec5]['x']<=_0x2934fc+0x28&&this['touches']['splice'](_0x2a7ec5,0x1);

}
}ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3af3d4){

}
},'windowKeyDown':function(_0x11a009){
var _0x3299f0=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2d02a1=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x3299f0=ig['system']['scale']*(_0x3299f0/ ig['system']['realWidth']),_0x2d02a1=ig['system']['scale']*(_0x2d02a1/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x42148d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x42148d=ig['system']['canvas']['getBoundingClientRect']()),_0x11a009=_0x11a009['changedTouches']?_0x11a009['changedTouches']:[_0x11a009];
for(var _0x5187cc=0x0;
_0x5187cc<_0x11a009['length'];
++_0x5187cc){
for(var _0x5838d3=_0x11a009[_0x5187cc],_0x38df0c='undefined'!=typeof _0x5838d3['identifier']?_0x5838d3['identifier']:'undefined'!=typeof _0x5838d3['pointerId']?_0x5838d3['pointerId']:0x1,_0x188bbd=(_0x5838d3['clientX']-_0x42148d['left'])/_0x3299f0,_0x5838d3=(_0x5838d3['clientY']-_0x42148d['top'])/_0x2d02a1,_0x14761b=0x0;
_0x14761b<this['touches']['length'];
++_0x14761b)this['touches'][_0x14761b]['identifier']==_0x38df0c&&this['touches']['splice'](_0x14761b,0x1);
this['touches']['push']({
'x':_0x188bbd,'y':_0x5838d3,'identifier':_0x38df0c
});

}for(_0x3299f0=0x0;
_0x3299f0<this['touches']['length'];
_0x3299f0++);

}
},'windowKeyUp':function(_0x56f13b){
_0x56f13b='undefined'!=typeof _0x56f13b['identifier']?_0x56f13b['identifier']:'undefined'!=typeof _0x56f13b['pointerId']?_0x56f13b['pointerId']:0x1;
for(var _0x5e7f15=0x0;
_0x5e7f15<this['touches']['length'];
++_0x5e7f15)this['touches'][_0x5e7f15]['identifier']==_0x56f13b&&this['touches']['splice'](_0x5e7f15,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5aedaf){

}
},'windowMove':function(_0x5ef275){
var _0x5b7c4d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x6437a3=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5b7c4d=ig['system']['scale']*(_0x5b7c4d/ ig['system']['realWidth']),_0x6437a3=ig['system']['scale']*(_0x6437a3/ ig['system']['realHeight']),_0x3f5554={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3f5554=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x455a01='undefined'!=typeof _0x5ef275['identifier']?_0x5ef275['identifier']:'undefined'!=typeof _0x5ef275['pointerId']?_0x5ef275['pointerId']:0x1,_0x4ce5b7=0x0;
_0x4ce5b7<this['touches']['length'];
++_0x4ce5b7)if(this['touches'][_0x4ce5b7]['identifier']==_0x455a01){
var _0x54a887=(_0x5ef275['clientY']-_0x3f5554['top'])/_0x6437a3;
this['touches'][_0x4ce5b7]['x']=(_0x5ef275['clientX']-_0x3f5554['left'])/_0x5b7c4d,this['touches'][_0x4ce5b7]['y']=_0x54a887;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4167af){

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x31d30c,_0x5c8db3){
null===this['get'](_0x31d30c)&&this['set'](_0x31d30c,_0x5c8db3);

},'set':function(_0x2fbab6,_0x1f2def){
this['tempData'][_0x2fbab6]=JSON['stringify'](_0x1f2def);

},'setHighest':function(_0x103c7,_0x140277){
_0x140277>this['getFloat'](_0x103c7)&&this['set'](_0x103c7,_0x140277);

},'get':function(_0x4722c2){
return'undefined'==typeof this['tempData'][_0x4722c2]?null:JSON['parse'](this['tempData'][_0x4722c2]);

},'getInt':function(_0x1d8ac1){
return~~this['get'](_0x1d8ac1);

},'getFloat':function(_0x138b80){
return parseFloat(this['get'](_0x138b80));

},'getBool':function(_0x1c92b4){
return!!this['get'](_0x1c92b4);

},'isSet':function(_0x3e6e7f){
return null!==this['get'](_0x3e6e7f);

},'remove':function(_0x4d8c34){
delete this['tempData'][_0x4d8c34];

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

}catch(_0x5883e7){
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

},'press':function(_0x5151b9){
return ig['input']['pressed'](_0x5151b9)||this['gamepad']&&this['gamepad']['press'](_0x5151b9)?!0x0:!0x1;

},'held':function(_0x2b4b2b){
return ig['input']['state'](_0x2b4b2b)||this['gamepad']&&this['gamepad']['state'](_0x2b4b2b)?!0x0:!0x1;

},'release':function(_0x4ba62d){
return ig['input']['released'](_0x4ba62d)||this['gamepad']&&this['gamepad']['released'](_0x4ba62d)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x4dd48b,_0x471427,_0x2c5276,_0x14d8cc,_0x4a9785){
return _0x4dd48b['x']>_0x471427+_0x14d8cc||_0x4dd48b['x']<_0x471427||_0x4dd48b['y']>_0x2c5276+_0x4a9785||_0x4dd48b['y']<_0x2c5276?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x363523){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x19ef5f){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x19ef5f);

},'storageGet':function(_0x3953d1){
return!this['localStorageSupport']?null:this['storage']['get'](_0x3953d1);

},'storageSet':function(_0x566b2c,_0xebc457){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x566b2c,_0xebc457);

},'assert':function(_0x3f31ba,_0x4dce10,_0x114fe0){
if(_0x4dce10!==_0x114fe0)throw'actualValue:'+_0x4dce10+'\x20not\x20equal\x20to\x20testValue:'+_0x114fe0+'\x20at\x20'+_0x3f31ba;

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
},'init':function(_0x33d40a,_0x1d60e6,_0x3335ac){
this['parent'](_0x33d40a,_0x1d60e6,_0x3335ac),this['_offset']['x']=this['offset']['x'],this['_offset']['y']=this['offset']['y'],this['_size']['x']=this['size']['x'],this['_size']['y']=this['size']['y'],this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x21bee8=ig['system']['context'];
_0x21bee8['save'](),this['centeredScale']?(_0x21bee8['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x'])+this['_size']['x']/0x2,ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])+this['_size']['y']/0x2),_0x21bee8['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](-this['_size']['x']/0x2,-this['_size']['y']/0x2)):(_0x21bee8['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x21bee8['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0)),_0x21bee8['restore']();

},'setScale':function(_0x51d786,_0x387b91){
var _0x2a6126=this['size']['x'],_0x4f5d80=this['size']['y'];
this['scale']['x']=_0x51d786||this['scale']['x'],this['scale']['y']=_0x387b91||this['scale']['y'],this['_scale']['x']=this['scale']['x']/ ig['system']['scale'],this['_scale']['y']=this['scale']['y']/ ig['system']['scale'],this['offset']['x']=this['_offset']['x']*this['_scale']['x'],this['offset']['y']=this['_offset']['y']*this['_scale']['y'],this['size']['x']=this['_size']['x']*this['_scale']['x'],this['size']['y']=this['_size']['y']*this['_scale']['y'],this['pos']['x']+=(_0x2a6126-this['size']['x'])/0x2,this['pos']['y']+=(_0x4f5d80-this['size']['y'])/0x2;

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
var _0x55b0a7=this['storage']['get'](this['storageName']);
if(null===_0x55b0a7||'undefined'===typeof _0x55b0a7)_0x55b0a7=this['initData']();
for(var _0x53951a in _0x55b0a7)this['sessionData'][_0x53951a]=_0x55b0a7[_0x53951a];
this['storage']['set'](this['storageName'],_0x55b0a7);

},ig['Game']['prototype']['saveAll']=function(){
var _0x40c586=this['storage']['get'](this['storageName']),_0x2f39e6;
for(_0x2f39e6 in _0x40c586)_0x40c586[_0x2f39e6]=this['sessionData'][_0x2f39e6];
this['storage']['set'](this['storageName'],_0x40c586);

},ig['Game']['prototype']['load']=function(_0x4d6e70){
return this['storage']['get'](this['storageName'])[_0x4d6e70];

},ig['Game']['prototype']['save']=function(_0x247fb9,_0x3a61e0){
var _0x50d926=this['storage']['get'](this['storageName']);
_0x50d926[_0x247fb9]=_0x3a61e0,this['storage']['set'](this['storageName'],_0x50d926);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bg':new ig['Image']('media/graphics/sprites/background/background.png'),'splashDesktop':new ig['Image']('media/graphics/splash/desktop/cover.png'),'splashMobile':new ig['Image']('media/graphics/splash/mobile/cover.png'),'loadingFrameImage':new ig['Image']('media/graphics/splash/loading/loading_frame.png'),'loadingBarImage':new ig['Image']('media/graphics/splash/loading/loading_bar.png'),'loadingBarSize':{
'x':0x140,'y':0x1e
},'init':function(_0x2556db,_0x3abe1f){
this['parent'](_0x2556db,_0x3abe1f),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent'](),this['_drawStatus']=0x1,this['draw'](),_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0x1d04a2){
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
\x20font-family:\x20jellee-roman;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>',(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x2b9142){
console['log'](_0x2b9142);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x1d04a2&&_0x1d04a2();

});

}
},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'],this['animWidth']=this['customAnim']['width'],this['customAnim']=new ig['Animation'](this['customAnim'],0.025,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);

},'animate':function(){
ig['Timer']['step'](),this['customAnim']['update']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#64bed8',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x28e438=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x19db43=ig['responsive']['fillScale'];
w=this['loadingBarSize']['x'],h=this['loadingBarSize']['y'],x=0.5*ig['responsive']['width']-w/0x2,y=0.65*ig['responsive']['height'],ig['responsive']['drawScaledImage'](this['bg'],_0x28e438['x'],_0x28e438['y'],_0x19db43,_0x19db43,0.5,0.5),ig['ua']['mobile']?this['splashMobile']['draw'](_0x28e438['x']-0.5*this['splashMobile']['width'],_0x28e438['y']-0.5*this['splashMobile']['height']):this['splashDesktop']['draw'](_0x28e438['x']-0.5*this['splashDesktop']['width'],_0x28e438['y']-0.5*this['splashDesktop']['height']),this['loadingFrameImage']['draw'](x,y,0x0,0x0,this['loadingBarSize']['x'],this['loadingBarSize']['y']),this['loadingBarImage']['draw'](x,y,0x0,0x0,this['loadingBarSize']['x']*this['_drawStatus'],this['loadingBarSize']['y']),ig['system']['context']['measureText'](_STRINGS['Splash']['Loading']),ig['system']['context']['font']='bold\x2014px\x20jellee-roman',ig['system']['context']['fillStyle']='#64bed8',this['drawVersion']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x1ed359=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x1ed359['save'](),_0x1ed359['textBaseline']='bottom',_0x1ed359['textAlign']='left',_0x1ed359['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x1ed359['fillStyle']=fillStyle||'#ffffff',_0x1ed359['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x1ed359['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x7087d2){
for(var _0x177fce=0x0;
_0x177fce<this['length'];
++_0x177fce)if(this[_0x177fce]===_0x7087d2)return _0x177fce;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0xec4b03=[],_0x39e584=0x0;
_0x39e584<this['tweens']['length'];
_0x39e584++)this['tweens'][_0x39e584]['update'](),this['tweens'][_0x39e584]['complete']||_0xec4b03['push'](this['tweens'][_0x39e584]);
this['tweens']=_0xec4b03;

}
},ig['Entity']['prototype']['tween']=function(_0x3a081a,_0x34954a,_0x28543c){
return _0x3a081a=new ig['Tween'](this,_0x3a081a,_0x34954a,_0x28543c),this['tweens']['push'](_0x3a081a),_0x3a081a;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x541424=0x0;
_0x541424<this['tweens']['length'];
_0x541424++)this['tweens'][_0x541424]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x36e29b=0x0;
_0x36e29b<this['tweens']['length'];
_0x36e29b++)this['tweens'][_0x36e29b]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x278f57){
for(var _0x235d0f=0x0;
_0x235d0f<this['tweens']['length'];
_0x235d0f++)this['tweens'][_0x235d0f]['stop'](_0x278f57);

},ig['Tween']=function(_0x35d07c,_0x12fa3e,_0x55634d,_0x1a6fb1){
var _0x408dbf={

},_0x428c34={

},_0x2bcaae={

},_0x5d26d5=0x0,_0x1056e2=!0x1,_0x2543e7=!0x1,_0x2e551a=!0x1;
this['duration']=_0x55634d,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=this['onUpdate']=this['onStart']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x1a6fb1),this['loopNum']=this['loopCount'],this['chain']=function(_0x162da4){
_0x2e551a=_0x162da4;

},this['initEnd']=function(_0x245a22,_0x1da372,_0xe21de1){
if('object'!==typeof _0x1da372[_0x245a22])_0xe21de1[_0x245a22]=_0x1da372[_0x245a22];
else{
for(subprop in _0x1da372[_0x245a22])_0xe21de1[_0x245a22]||(_0xe21de1[_0x245a22]={

}),this['initEnd'](subprop,_0x1da372[_0x245a22],_0xe21de1[_0x245a22]);

}
},this['initStart']=function(_0x27de63,_0x532573,_0x270a82,_0x5eb0f1){
if('object'!==typeof _0x270a82[_0x27de63])'undefined'!==typeof _0x532573[_0x27de63]&&(_0x5eb0f1[_0x27de63]=_0x270a82[_0x27de63]);
else{
for(subprop in _0x270a82[_0x27de63])_0x5eb0f1[_0x27de63]||(_0x5eb0f1[_0x27de63]={

}),'undefined'!==typeof _0x532573[_0x27de63]&&this['initStart'](subprop,_0x532573[_0x27de63],_0x270a82[_0x27de63],_0x5eb0f1[_0x27de63]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x5d26d5=0x0,-0x1==_0x35d07c['tweens']['indexOf'](this)&&_0x35d07c['tweens']['push'](this),_0x2543e7=!0x0,_0x1056e2=new ig['Timer']();
for(var _0x5eabe1 in _0x12fa3e)this['initEnd'](_0x5eabe1,_0x12fa3e,_0x428c34);
for(_0x5eabe1 in _0x428c34)this['initStart'](_0x5eabe1,_0x428c34,_0x35d07c,_0x408dbf),this['initDelta'](_0x5eabe1,_0x2bcaae,_0x35d07c,_0x428c34);
if(this['onStart'])this['onStart']();

},this['initDelta']=function(_0x4c5d13,_0x34126e,_0x4fc239,_0x5bc856){
if('object'!==typeof _0x5bc856[_0x4c5d13])_0x34126e[_0x4c5d13]=_0x5bc856[_0x4c5d13]-_0x4fc239[_0x4c5d13];
else{
for(subprop in _0x5bc856[_0x4c5d13])_0x34126e[_0x4c5d13]||(_0x34126e[_0x4c5d13]={

}),this['initDelta'](subprop,_0x34126e[_0x4c5d13],_0x4fc239[_0x4c5d13],_0x5bc856[_0x4c5d13]);

}
},this['propUpdate']=function(_0x5d655a,_0x50527d,_0xcfd3f6,_0x5eb355,_0x45ae17){
if('object'!==typeof _0xcfd3f6[_0x5d655a])_0x50527d[_0x5d655a]='undefined'!=typeof _0xcfd3f6[_0x5d655a]?_0xcfd3f6[_0x5d655a]+_0x5eb355[_0x5d655a]*_0x45ae17:_0x50527d[_0x5d655a];
else{
for(subprop in _0xcfd3f6[_0x5d655a])this['propUpdate'](subprop,_0x50527d[_0x5d655a],_0xcfd3f6[_0x5d655a],_0x5eb355[_0x5d655a],_0x45ae17);

}
},this['propSet']=function(_0x5a1fb0,_0x56e34f,_0xc48065){
if('object'!==typeof _0x56e34f[_0x5a1fb0])_0xc48065[_0x5a1fb0]=_0x56e34f[_0x5a1fb0];
else{
for(subprop in _0x56e34f[_0x5a1fb0])_0xc48065[_0x5a1fb0]||(_0xc48065[_0x5a1fb0]={

}),this['propSet'](subprop,_0x56e34f[_0x5a1fb0],_0xc48065[_0x5a1fb0]);

}
},this['update']=function(){
if(!_0x2543e7)return!0x1;
if(this['delay']){
if(_0x1056e2['delta']()<this['delay'])return;
this['delay']=0x0,_0x1056e2['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x10190b=(_0x1056e2['delta']()+_0x5d26d5)/this['duration'],_0x10190b=0x1<_0x10190b?0x1:_0x10190b,_0x261f7f=this['easing'](_0x10190b);
for(property in _0x2bcaae)this['propUpdate'](property,_0x35d07c,_0x408dbf,_0x2bcaae,_0x261f7f);
if(this['onUpdate'])this['onUpdate']();
if(0x1<=_0x10190b){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x2e551a&&_0x2e551a['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x408dbf)this['propSet'](property,_0x408dbf,_0x35d07c);
_0x5d26d5=0x0,_0x1056e2['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x10190b={

},_0x261f7f={

},ig['merge'](_0x10190b,_0x428c34),ig['merge'](_0x261f7f,_0x408dbf),ig['merge'](_0x408dbf,_0x10190b),ig['merge'](_0x428c34,_0x261f7f);
for(property in _0x428c34)this['initDelta'](property,_0x2bcaae,_0x35d07c,_0x428c34);
_0x5d26d5=0x0,_0x1056e2['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x1056e2&&_0x1056e2['delta']&&(_0x5d26d5+=_0x1056e2['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x1056e2&&_0x1056e2['reset']&&_0x1056e2['reset']();

},this['stop']=function(_0x3ab2f8){
_0x3ab2f8&&(this['loop']=this['complete']=this['paused']=!0x1,_0x5d26d5+=_0x55634d,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x140220){
return _0x140220;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x79e486){
return _0x79e486*_0x79e486;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0xe27bbf){
return-_0xe27bbf*(_0xe27bbf-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x4e39d4){
return 0x1>(_0x4e39d4*=0x2)?0.5*_0x4e39d4*_0x4e39d4:-0.5*(--_0x4e39d4*(_0x4e39d4-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0xfe219f){
return _0xfe219f*_0xfe219f*_0xfe219f;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x5d5be6){
return--_0x5d5be6*_0x5d5be6*_0x5d5be6+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x45ff48){
return 0x1>(_0x45ff48*=0x2)?0.5*_0x45ff48*_0x45ff48*_0x45ff48:0.5*((_0x45ff48-=0x2)*_0x45ff48*_0x45ff48+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x2ad5cc){
return _0x2ad5cc*_0x2ad5cc*_0x2ad5cc*_0x2ad5cc;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x1c74b3){
return-(--_0x1c74b3*_0x1c74b3*_0x1c74b3*_0x1c74b3-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x2ceb68){
return 0x1>(_0x2ceb68*=0x2)?0.5*_0x2ceb68*_0x2ceb68*_0x2ceb68*_0x2ceb68:-0.5*((_0x2ceb68-=0x2)*_0x2ceb68*_0x2ceb68*_0x2ceb68-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x393f56){
return _0x393f56*_0x393f56*_0x393f56*_0x393f56*_0x393f56;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x199191){
return(_0x199191-=0x1)*_0x199191*_0x199191*_0x199191*_0x199191+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x49a9b6){
return 0x1>(_0x49a9b6*=0x2)?0.5*_0x49a9b6*_0x49a9b6*_0x49a9b6*_0x49a9b6*_0x49a9b6:0.5*((_0x49a9b6-=0x2)*_0x49a9b6*_0x49a9b6*_0x49a9b6*_0x49a9b6+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x348f6d){
return-Math['cos'](_0x348f6d*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x57e67b){
return Math['sin'](_0x57e67b*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x562660){
return-0.5*(Math['cos'](Math['PI']*_0x562660)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x1d2476){
return 0x0==_0x1d2476?0x0:Math['pow'](0x2,0xa*(_0x1d2476-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x27e93a){
return 0x1==_0x27e93a?0x1:-Math['pow'](0x2,-0xa*_0x27e93a)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x254ce3){
return 0x0==_0x254ce3?0x0:0x1==_0x254ce3?0x1:0x1>(_0x254ce3*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x254ce3-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x254ce3-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x143d6c){
return-(Math['sqrt'](0x1-_0x143d6c*_0x143d6c)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x4fc406){
return Math['sqrt'](0x1- --_0x4fc406*_0x4fc406);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x3b6611){
return 0x1>(_0x3b6611/=0.5)?-0.5*(Math['sqrt'](0x1-_0x3b6611*_0x3b6611)-0x1):0.5*(Math['sqrt'](0x1-(_0x3b6611-=0x2)*_0x3b6611)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x11159f){
var _0x11538c,_0x359fab=0.1,_0x476690=0.4;
if(0x0==_0x11159f)return 0x0;
if(0x1==_0x11159f)return 0x1;
return _0x476690||(_0x476690=0.3),!_0x359fab||0x1>_0x359fab?(_0x359fab=0x1,_0x11538c=_0x476690/0x4):_0x11538c=_0x476690/(0x2*Math['PI'])*Math['asin'](0x1/_0x359fab),-(_0x359fab*Math['pow'](0x2,0xa*(_0x11159f-=0x1))*Math['sin'](0x2*(_0x11159f-_0x11538c)*Math['PI']/_0x476690));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x5b5075){
var _0x4cab71,_0x383a6a=0.1,_0x724828=0.4;
if(0x0==_0x5b5075)return 0x0;
if(0x1==_0x5b5075)return 0x1;
return _0x724828||(_0x724828=0.3),!_0x383a6a||0x1>_0x383a6a?(_0x383a6a=0x1,_0x4cab71=_0x724828/0x4):_0x4cab71=_0x724828/(0x2*Math['PI'])*Math['asin'](0x1/_0x383a6a),_0x383a6a*Math['pow'](0x2,-0xa*_0x5b5075)*Math['sin'](0x2*(_0x5b5075-_0x4cab71)*Math['PI']/_0x724828)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x2abe3b){
var _0x36528a,_0x2bd45e=0.1,_0x176d2b=0.4;
if(0x0==_0x2abe3b)return 0x0;
if(0x1==_0x2abe3b)return 0x1;
return _0x176d2b||(_0x176d2b=0.3),!_0x2bd45e||0x1>_0x2bd45e?(_0x2bd45e=0x1,_0x36528a=_0x176d2b/0x4):_0x36528a=_0x176d2b/(0x2*Math['PI'])*Math['asin'](0x1/_0x2bd45e),0x1>(_0x2abe3b*=0x2)?-0.5*_0x2bd45e*Math['pow'](0x2,0xa*(_0x2abe3b-=0x1))*Math['sin'](0x2*(_0x2abe3b-_0x36528a)*Math['PI']/_0x176d2b):0.5*_0x2bd45e*Math['pow'](0x2,-0xa*(_0x2abe3b-=0x1))*Math['sin'](0x2*(_0x2abe3b-_0x36528a)*Math['PI']/_0x176d2b)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x43cf1d){
return _0x43cf1d*_0x43cf1d*(2.70158*_0x43cf1d-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x317e04){
return(_0x317e04-=0x1)*_0x317e04*(2.70158*_0x317e04+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x3bf6ae){
return 0x1>(_0x3bf6ae*=0x2)?0.5*_0x3bf6ae*_0x3bf6ae*(3.5949095*_0x3bf6ae-2.5949095):0.5*((_0x3bf6ae-=0x2)*_0x3bf6ae*(3.5949095*_0x3bf6ae+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0xce6482){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0xce6482);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x264029){
return(_0x264029/=0x1)<0x1/2.75?7.5625*_0x264029*_0x264029:_0x264029<0x2/2.75?7.5625*(_0x264029-=1.5/2.75)*_0x264029+0.75:_0x264029<2.5/2.75?7.5625*(_0x264029-=2.25/2.75)*_0x264029+0.9375:7.5625*(_0x264029-=2.625/2.75)*_0x264029+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x3edfe9){
return 0.5>_0x3edfe9?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x3edfe9):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x3edfe9-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x45a278,_0x4338e2){
var _0x367ce7=_0x45a278['length']-0x1,_0x3dfd98=_0x367ce7*_0x4338e2,_0x2ef92b=Math['floor'](_0x3dfd98),_0x379329=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x4338e2?_0x379329(_0x45a278[0x0],_0x45a278[0x1],_0x3dfd98):0x1<_0x4338e2?_0x379329(_0x45a278[_0x367ce7],_0x45a278[_0x367ce7-0x1],_0x367ce7-_0x3dfd98):_0x379329(_0x45a278[_0x2ef92b],_0x45a278[_0x2ef92b+0x1>_0x367ce7?_0x367ce7:_0x2ef92b+0x1],_0x3dfd98-_0x2ef92b);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x189ea9){
this['standing']=!0x1,_0x189ea9['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x189ea9['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x189ea9['collision']['slope']){
var _0x449b4c=_0x189ea9['collision']['slope'];
if(0x0<this['bounciness']){
var _0x550fc2=this['vel']['x']*_0x449b4c['nx']+this['vel']['y']*_0x449b4c['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x449b4c['nx']*_0x550fc2)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x449b4c['ny']*_0x550fc2)*this['bounciness'];

}else _0x550fc2=(this['vel']['x']*_0x449b4c['x']+this['vel']['y']*_0x449b4c['y'])/(_0x449b4c['x']*_0x449b4c['x']+_0x449b4c['y']*_0x449b4c['y']),this['vel']['x']=_0x449b4c['x']*_0x550fc2,this['vel']['y']=_0x449b4c['y']*_0x550fc2,_0x449b4c=Math['atan2'](_0x449b4c['x'],_0x449b4c['y']),_0x449b4c>this['slopeStanding']['min']&&_0x449b4c<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x189ea9['pos']['x'],this['pos']['y']=_0x189ea9['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x1d9412){
for(var _0x189f66=0x0;
_0x189f66<this['length'];
++_0x189f66)if(this[_0x189f66]===_0x1d9412)return _0x189f66;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x574486){
this['_tweens']['push'](_0x574486);

},'remove':function(_0x554f7a){
_0x554f7a=this['_tweens']['indexOf'](_0x554f7a),-0x1!==_0x554f7a&&this['_tweens']['splice'](_0x554f7a,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x3f238f=0x0,_0x49b064=null;
_0x3f238f<this['_tweens']['length'];
)_0x49b064=this['_tweens'][_0x3f238f],_0x49b064['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x49b064),_0x49b064['pause']()),_0x3f238f++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x2d4876=0x0;
_0x2d4876<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x2d4876]['resume'](),_0x2d4876++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x52d880,_0x1afcb7){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x25bbb9=0x0;
for(_0x52d880=void 0x0!==_0x52d880?_0x52d880:ig['game']['tweens']['now']();
_0x25bbb9<this['_tweens']['length'];
)this['_tweens'][_0x25bbb9]['update'](_0x52d880)||_0x1afcb7?_0x25bbb9++:this['_tweens']['splice'](_0x25bbb9,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x118457){
this['_object']=_0x118457;

},'to':function(_0x423a4d,_0x1c0c80){
return this['_valuesEnd']=_0x423a4d,void 0x0!==_0x1c0c80&&(this['_duration']=_0x1c0c80),this;

},'start':function(_0x26ea43){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x26ea43?_0x26ea43:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x4ba75e in this['_valuesEnd']){
if(this['_valuesEnd'][_0x4ba75e]instanceof Array){
if(0x0===this['_valuesEnd'][_0x4ba75e]['length'])continue;
this['_valuesEnd'][_0x4ba75e]=[this['_object'][_0x4ba75e]]['concat'](this['_valuesEnd'][_0x4ba75e]);

}void 0x0!==this['_object'][_0x4ba75e]&&(this['_valuesStart'][_0x4ba75e]=this['_object'][_0x4ba75e],!0x1===this['_valuesStart'][_0x4ba75e]instanceof Array&&(this['_valuesStart'][_0x4ba75e]*=0x1),this['_valuesStartRepeat'][_0x4ba75e]=this['_valuesStart'][_0x4ba75e]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x4a804b=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x4a804b,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0xf5e60b=0x0,_0x56b55b=this['_chainedTweens']['length'];
_0xf5e60b<_0x56b55b;
_0xf5e60b++)this['_chainedTweens'][_0xf5e60b]['stop']();

},'delay':function(_0x307420){
return this['_delayTime']=_0x307420,this;

},'repeat':function(_0x2b2059){
return this['_repeat']=_0x2b2059,this;

},'repeatDelay':function(_0x26021f){
return this['_repeatDelayTime']=_0x26021f,this;

},'yoyo':function(_0xd4c71e){
return this['_yoyo']=_0xd4c71e,this;

},'easing':function(_0x4a0382){
return this['_easingFunction']=_0x4a0382,this;

},'interpolation':function(_0x275e33){
return this['_interpolationFunction']=_0x275e33,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x2a980e){
return this['_onStartCallback']=_0x2a980e,this;

},'onUpdate':function(_0x131747){
return this['_onUpdateCallback']=_0x131747,this;

},'onComplete':function(_0x112c8c){
return this['_onCompleteCallback']=_0x112c8c,this;

},'onStop':function(_0x22416f){
return this['_onStopCallback']=_0x22416f,this;

},'onPause':function(_0x35dc78){
return this['_onPauseCallback']=_0x35dc78,this;

},'onResume':function(_0x54e8d2){
return this['_onResumeCallback']=_0x54e8d2,this;

},'update':function(_0x4eaf19){
var _0x40723b,_0x40bd42,_0x1855fd;
if(_0x4eaf19<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x40bd42=(_0x4eaf19-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x40bd42=0x1<_0x40bd42?0x1:_0x40bd42,_0x1855fd=this['_easingFunction'](_0x40bd42);
for(_0x40723b in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x40723b]){
var _0x5e56ec=this['_valuesStart'][_0x40723b]||0x0,_0x1c1fbf=this['_valuesEnd'][_0x40723b];
_0x1c1fbf instanceof Array?this['_object'][_0x40723b]=this['_interpolationFunction'](_0x1c1fbf,_0x1855fd):('string'===typeof _0x1c1fbf&&(_0x1c1fbf='+'===_0x1c1fbf['charAt'](0x0)||'-'===_0x1c1fbf['charAt'](0x0)?_0x5e56ec+parseFloat(_0x1c1fbf):parseFloat(_0x1c1fbf)),'number'===typeof _0x1c1fbf&&(this['_object'][_0x40723b]=_0x5e56ec+(_0x1c1fbf-_0x5e56ec)*_0x1855fd));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x1855fd);
if(0x1===_0x40bd42){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x40723b in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x40723b]&&(this['_valuesStartRepeat'][_0x40723b]=_valuesStartRepeat[_0x40723b]+parseFloat(_valuesEnd[_0x40723b])),this['_yoyo']&&(_0x40bd42=this['_valuesStartRepeat'][_0x40723b],this['_valuesStartRepeat'][_0x40723b]=this['_valuesEnd'][_0x40723b],this['_valuesEnd'][_0x40723b]=_0x40bd42),this['_valuesStart'][_0x40723b]=this['_valuesStartRepeat'][_0x40723b];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x4eaf19+this['_repeatDelayTime']:_0x4eaf19+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x4eaf19=0x0;
for(_0x40723b=this['_chainedTweens']['length'];
_0x4eaf19<_0x40723b;
_0x4eaf19++)this['_chainedTweens'][_0x4eaf19]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x3280ae=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x248748,_0x48e39f){
var _0x452557=_0x248748['length']-0x1,_0xb0beb5=_0x452557*_0x48e39f,_0x1c6be3=Math['floor'](_0xb0beb5),_0x4667c2=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x48e39f?_0x4667c2(_0x248748[0x0],_0x248748[0x1],_0xb0beb5):0x1<_0x48e39f?_0x4667c2(_0x248748[_0x452557],_0x248748[_0x452557-0x1],_0x452557-_0xb0beb5):_0x4667c2(_0x248748[_0x1c6be3],_0x248748[_0x1c6be3+0x1>_0x452557?_0x452557:_0x1c6be3+0x1],_0xb0beb5-_0x1c6be3);

},'Bezier':function(_0x4dec85,_0x18b909){
for(var _0x83a07c=0x0,_0x3d6eaf=_0x4dec85['length']-0x1,_0x3aa878=Math['pow'],_0x2cfb49=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x54c2a3=0x0;
_0x54c2a3<=_0x3d6eaf;
_0x54c2a3++)_0x83a07c+=_0x3aa878(0x1-_0x18b909,_0x3d6eaf-_0x54c2a3)*_0x3aa878(_0x18b909,_0x54c2a3)*_0x4dec85[_0x54c2a3]*_0x2cfb49(_0x3d6eaf,_0x54c2a3);
return _0x83a07c;

},'CatmullRom':function(_0x2d5210,_0xc53678){
var _0x2e1b60=_0x2d5210['length']-0x1,_0x507cb6=_0x2e1b60*_0xc53678,_0x196623=Math['floor'](_0x507cb6),_0x1b7da6=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x2d5210[0x0]===_0x2d5210[_0x2e1b60]?(0x0>_0xc53678&&(_0x196623=Math['floor'](_0x507cb6=_0x2e1b60*(0x1+_0xc53678))),_0x1b7da6(_0x2d5210[(_0x196623-0x1+_0x2e1b60)%_0x2e1b60],_0x2d5210[_0x196623],_0x2d5210[(_0x196623+0x1)%_0x2e1b60],_0x2d5210[(_0x196623+0x2)%_0x2e1b60],_0x507cb6-_0x196623)):0x0>_0xc53678?_0x2d5210[0x0]-(_0x1b7da6(_0x2d5210[0x0],_0x2d5210[0x0],_0x2d5210[0x1],_0x2d5210[0x1],-_0x507cb6)-_0x2d5210[0x0]):0x1<_0xc53678?_0x2d5210[_0x2e1b60]-(_0x1b7da6(_0x2d5210[_0x2e1b60],_0x2d5210[_0x2e1b60],_0x2d5210[_0x2e1b60-0x1],_0x2d5210[_0x2e1b60-0x1],_0x507cb6-_0x2e1b60)-_0x2d5210[_0x2e1b60]):_0x1b7da6(_0x2d5210[_0x196623?_0x196623-0x1:0x0],_0x2d5210[_0x196623],_0x2d5210[_0x2e1b60<_0x196623+0x1?_0x2e1b60:_0x196623+0x1],_0x2d5210[_0x2e1b60<_0x196623+0x2?_0x2e1b60:_0x196623+0x2],_0x507cb6-_0x196623);

},'Utils':{
'Linear':function(_0x59ab97,_0x10b527,_0xa7fb9f){
return(_0x10b527-_0x59ab97)*_0xa7fb9f+_0x59ab97;

},'Bernstein':function(_0x1d49bd,_0x30e1f3){
var _0x4122b0=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x4122b0(_0x1d49bd)/_0x4122b0(_0x30e1f3)/_0x4122b0(_0x1d49bd-_0x30e1f3);

},'Factorial':function(_0xc57b80){
var _0x193aaf=0x1;
if(_0x3280ae[_0xc57b80])return _0x3280ae[_0xc57b80];
for(var _0xf97a83=_0xc57b80;
0x1<_0xf97a83;
_0xf97a83--)_0x193aaf*=_0xf97a83;
return _0x3280ae[_0xc57b80]=_0x193aaf;

},'CatmullRom':function(_0x320d5c,_0x12889b,_0x3effe3,_0x150f3b,_0x253b73){
_0x320d5c=0.5*(_0x3effe3-_0x320d5c),_0x150f3b=0.5*(_0x150f3b-_0x12889b);
var _0x1468bf=_0x253b73*_0x253b73;
return(0x2*_0x12889b-0x2*_0x3effe3+_0x320d5c+_0x150f3b)*_0x253b73*_0x1468bf+(-0x3*_0x12889b+0x3*_0x3effe3-0x2*_0x320d5c-_0x150f3b)*_0x1468bf+_0x320d5c*_0x253b73+_0x12889b;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x58c440=getQueryVariable('webview');
if(_0x58c440)switch(_0x58c440){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x58c440=getQueryVariable('debug'))switch(_0x58c440){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x3e8498,_0x328ac1){
this['game']=_0x3e8498,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x328ac1);

},'loadLevel':function(_0x34ee61){
for(var _0x202011 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x53543c=ig['domHandler']['getElementById']('#'+_0x202011);
ig['domHandler']['hide'](_0x53543c);

}return this['currentLevel']=_0x34ee61,this['game']['loadLevel'](this['levels'][_0x34ee61]),!0x0;

},'loadLevelWithoutEntities':function(_0x20eb39){
return this['currentLevel']=_0x20eb39,this['game']['loadLevelWithoutEntities'](this['levels'][_0x20eb39]),!0x0;

},'append':function(_0x23546a){
return newLevels=[],'object'===typeof _0x23546a?(_0x23546a['constructor']===[]['constructor']?newLevels=_0x23546a:newLevels[0x0]=_0x23546a,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x582646){
var _0x26dd8e=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x582646&&(_0x26dd8e=i);
return 0x0<=_0x26dd8e?this['loadLevel'](_0x26dd8e):!0x1;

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

},'isSet':function(_0x1af8c9){
return null!==this['get'](_0x1af8c9);

},'initUnset':function(_0x3c9408,_0x11dc61){
null===this['get'](_0x3c9408)&&this['set'](_0x3c9408,_0x11dc61);

},'get':function(_0x5c1d49){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x5c1d49));

}catch(_0x490263){
return window['localStorage']['getItem'](_0x5c1d49);

}
},'getInt':function(_0x33d446){
return~~this['get'](_0x33d446);

},'getFloat':function(_0x41d637){
return parseFloat(this['get'](_0x41d637));

},'getBool':function(_0x15fd4f){
return!!this['get'](_0x15fd4f);

},'key':function(_0x465490){
return this['isCapable']()?window['localStorage']['key'](_0x465490):null;

},'set':function(_0x5f5913,_0x54a506){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x5f5913,JSON['stringify'](_0x54a506));

}catch(_0x2623ef){
console['log'](_0x2623ef);

}
},'setHighest':function(_0x1a4dc9,_0x72b0ab){
_0x72b0ab>this['getFloat'](_0x1a4dc9)&&this['set'](_0x1a4dc9,_0x72b0ab);

},'remove':function(_0x119548){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x119548);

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
var _0x8b35d8=document['documentElement'];
_0x8b35d8['requestFullscreen']?_0x8b35d8['requestFullscreen']():_0x8b35d8['webkitRequestFullscreen']?_0x8b35d8['webkitRequestFullscreen']():_0x8b35d8['mozRequestFullScreen']?_0x8b35d8['mozRequestFullScreen']():_0x8b35d8['msRequestFullscreen']?_0x8b35d8['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x53a555){
var _0x4d59b6=ig['Fullscreen']['divs'],_0x1838e2;
for(_0x1838e2 in _0x4d59b6)_0x4d59b6=ig['domHandler']['getElementById']('#'+_0x1838e2),ig['domHandler']['hide'](_0x4d59b6);
return this['parent'](_0x53a555);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x1f6aa4=ig['Fullscreen']['divs'],_0x25be58;
for(_0x25be58 in _0x1f6aa4){
var _0x1e7ead=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x3bad47=ig['domHandler']['getElementById']('#'+_0x25be58),_0x3b4a2e=_0x1f6aa4[_0x25be58]['entity_pos_x'],_0x420c8a=_0x1f6aa4[_0x25be58]['entity_pos_y'],_0x58a9b6=_0x1f6aa4[_0x25be58]['width'],_0x48dcda=_0x1f6aa4[_0x25be58]['height'],_0x281278=ig['domHandler']['getElementById']('#canvas'),_0x281278=ig['domHandler']['getOffsets'](_0x281278);
ig['domHandler']['css'](_0x3bad47,{
'float':'left','position':'absolute','left':Math['floor'](_0x281278['left']+_0x3b4a2e*_0x1e7ead)+'px','top':Math['floor'](_0x281278['top']+_0x420c8a*_0x1e7ead)+'px','width':Math['floor'](_0x58a9b6*_0x1e7ead)+'px','height':Math['floor'](_0x48dcda*_0x1e7ead)+'px','z-index':0x3
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x5d9ae2,_0x3bf44e,_0x1b3330){
this['parent'](_0x5d9ae2,_0x3bf44e,_0x1b3330),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'show':function(){
var _0x327f1d=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x327f1d&&ig['domHandler']['show'](_0x327f1d);

},'hide':function(){
var _0x14c06f=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x14c06f&&ig['domHandler']['hide'](_0x14c06f);

},'kill':function(){
this['parent']();

},'destroy':function(){
this['parent'](),console['log']('destroy');

},'initSize':function(){
this['size']['x']=this['enterImage']['width'],this['size']['y']=this['enterImage']['height'],this['createClickableLayer'](),this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x12a851=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x12a851?(ig['domHandler']['show'](_0x12a851),ig['domHandler']['attr'](_0x12a851,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x438709,_0x17a0b5){
_0x438709=this['pos']['x'],_0x17a0b5=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']===_0x438709&&this['prevPos']['y']===_0x17a0b5)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x438709,this['prevPos']['y']=_0x17a0b5);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x1da305=this['identifier'],_0x4561d7=this['invisImagePath'],_0x2d46e1=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x2d46e1,'id',_0x1da305),ig['domHandler']['attr'](_0x2d46e1,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x358d26=ig['domHandler']['create']('a'),_0x5767b7=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x5767b7,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x5767b7,'src',_0x4561d7),_0x4561d7=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x34f15f=ig['domHandler']['getElementById']('#canvas'),_0x1f815b=ig['domHandler']['getOffsets'](_0x34f15f),_0x34f15f=_0x1f815b['left'],_0x1f815b=_0x1f815b['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x34f15f=Math['floor'](_0x34f15f+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1f815b=Math['floor'](_0x1f815b+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x385f8e=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4561d7=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x34f15f=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1f815b=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x385f8e=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4561d7=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x34f15f=ig['domHandler']['getElementById']('#canvas'),_0x1f815b=ig['domHandler']['getOffsets'](_0x34f15f),_0x34f15f=_0x1f815b['left'],_0x1f815b=_0x1f815b['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x34f15f=Math['floor'](_0x34f15f+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1f815b=Math['floor'](_0x1f815b+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x385f8e=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4561d7=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x34f15f=Math['floor'](_0x34f15f+this['pos']['x']*_0x4561d7)+'px',_0x1f815b=Math['floor'](_0x1f815b+this['pos']['y']*_0x4561d7)+'px',_0x385f8e=Math['floor'](this['size']['x']*_0x4561d7)+'px',_0x4561d7=Math['floor'](this['size']['y']*_0x4561d7)+'px');
ig['domHandler']['css'](_0x2d46e1,{
'float':'left','position':'absolute','left':_0x34f15f,'top':_0x1f815b,'width':_0x385f8e,'height':_0x4561d7,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x2d46e1,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x358d26,_0x5767b7),ig['domHandler']['appendChild'](_0x2d46e1,_0x358d26),ig['domHandler']['appendToBody'](_0x2d46e1),ig['Fullscreen']['divs'][_0x1da305]={

},ig['Fullscreen']['divs'][_0x1da305]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x1da305]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x1da305]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x1da305]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x34cc6c,_0x46c0f8,_0x2b2cf1){
switch(_0x2b2cf1){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x34cc6c,_0x46c0f8);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x34cc6c,_0x46c0f8);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x34cc6c,_0x46c0f8);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x34cc6c,_0x46c0f8);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x34cc6c,_0x46c0f8);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x34cc6c,_0x46c0f8);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x34cc6c,_0x46c0f8);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x34cc6c,_0x46c0f8);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x34cc6c,_0x46c0f8);
default:return this['toAnchorDefault'](_0x34cc6c,_0x46c0f8);

}
},'toAnchorDefault':function(_0x230868,_0xfa2381){
return{
'x':_0x230868+(this['width']-this['originalWidth'])/0x2,'y':_0xfa2381+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x52ea9b,_0x22e70a){
return{
'x':_0x52ea9b+this['halfWidth'],'y':_0x22e70a+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x5b80e3,_0x10c23b){
return{
'x':_0x5b80e3,'y':_0x10c23b+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x58c735,_0x178eb0){
return{
'x':_0x58c735+this['halfWidth'],'y':_0x178eb0
};

},'toAnchorRightMiddle':function(_0x239ad2,_0x4dd3a5){
return{
'x':_0x239ad2+this['width'],'y':_0x4dd3a5+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x569683,_0x257228){
return{
'x':_0x569683+this['halfWidth'],'y':_0x257228+this['height']
};

},'toAnchorTopLeft':function(_0x5bf85b,_0x133a13){
return{
'x':_0x5bf85b,'y':_0x133a13
};

},'toAnchorBottomLeft':function(_0x2aaaff,_0x3b4643){
return{
'x':_0x2aaaff,'y':_0x3b4643+this['height']
};

},'toAnchorTopRight':function(_0x1e85f5,_0x3225a7){
return{
'x':_0x1e85f5+this['width'],'y':_0x3225a7
};

},'toAnchorBottomRight':function(_0xc3df82,_0x4af32e){
return{
'x':_0xc3df82+this['width'],'y':_0x4af32e+this['height']
};

},'drawScaledImage':function(_0x3d37f6,_0x1a039c,_0x550127,_0x10c31c,_0x1bd475,_0x1146d3,_0x928d5e){
_0x1146d3||(_0x1146d3=0x0),_0x928d5e||(_0x928d5e=0x0);
var _0xab9e53=ig['system']['context'];
_0xab9e53['save'](),_0xab9e53['translate'](_0x1a039c,_0x550127),(0x1!=_0x10c31c||0x1!=_0x1bd475)&&_0xab9e53['scale'](_0x10c31c,_0x1bd475),_0x3d37f6['draw'](-_0x3d37f6['width']*_0x1146d3,-_0x3d37f6['height']*_0x928d5e),_0xab9e53['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x22ac2b=window['innerWidth'],_0x547b4b=window['innerHeight'],_0x3856c1=_0x22ac2b/_0x547b4b,_0x5c8858=this['originalResolution']['x']/this['originalResolution']['y'],_0x505289=0x0,_0x3b7021=0x0;
this['windowSize']=new Vector2(_0x22ac2b,_0x547b4b),_0x3856c1<_0x5c8858?(_0x505289=this['originalResolution']['x'],_0x3b7021=_0x505289/_0x3856c1,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x3b7021/this['originalResolution']['y']):(_0x3b7021=this['originalResolution']['y'],_0x505289=_0x3b7021*_0x3856c1,ig['responsive']['scaleX']=_0x505289/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x22ac2b/_0x505289,_0x547b4b/_0x3b7021),this['desktop']['actualResolution']=new Vector2(_0x505289,_0x3b7021),this['mobile']['actualResolution']=new Vector2(_0x505289,_0x3b7021),this['desktop']['actualSize']=new Vector2(_0x22ac2b,_0x547b4b),this['mobile']['actualSize']=new Vector2(_0x22ac2b,_0x547b4b),ig['responsive']['width']=_0x505289,ig['responsive']['height']=_0x3b7021,ig['responsive']['halfWidth']=_0x505289/0x2,ig['responsive']['halfHeight']=_0x3b7021/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x535068=0x0;
_0x535068<this['coreDivsToResize']['length'];
_0x535068++){
var _0x474278=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x535068]),_0x3dd45f=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0xc89c8=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x3dd45f&&(_0x3dd45f=0x0),0x0>_0xc89c8&&(_0xc89c8=0x0),ig['domHandler']['resizeOffset'](_0x474278,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x3dd45f,_0xc89c8);

}for(var _0x1a2479 in this['adsToResize'])_0x535068=ig['domHandler']['getElementById']('#'+_0x1a2479),_0x474278=ig['domHandler']['getElementById']('#'+_0x1a2479+'-Box'),_0x3dd45f=(window['innerWidth']-this['adsToResize'][_0x1a2479]['box-width'])/0x2+'px',_0xc89c8=(window['innerHeight']-this['adsToResize'][_0x1a2479]['box-height'])/0x2+'px',_0x535068&&ig['domHandler']['css'](_0x535068,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x474278&&ig['domHandler']['css'](_0x474278,{
'left':_0x3dd45f,'top':_0xc89c8
});
_0x535068=ig['domHandler']['getElementById']('#canvas'),_0x474278=ig['domHandler']['getOffsets'](_0x535068),_0x535068=_0x474278['left'],_0x474278=_0x474278['top'],_0x3dd45f=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x1a2479 in this['dynamicClickableEntityDivs'])_0xc89c8=ig['domHandler']['getElementById']('#'+_0x1a2479),ig['domHandler']['css'](_0xc89c8,{
'float':'left','position':'absolute','left':Math['floor'](_0x535068+this['dynamicClickableEntityDivs'][_0x1a2479]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x474278+this['dynamicClickableEntityDivs'][_0x1a2479]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x1a2479]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x1a2479]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x1a2479]['font-size']&&ig['domHandler']['css'](_0xc89c8,{
'font-size':this['dynamicClickableEntityDivs'][_0x1a2479]['font-size']*_0x3dd45f+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x53ac62=window['innerWidth'],_0xf068c2=window['innerHeight'],_0x4c2be1=_0x53ac62/_0xf068c2,_0x6f5c41=ig['responsive']['originalWidth'],_0x17692c=ig['responsive']['originalHeight'],_0x2a136b=_0x6f5c41/_0x17692c,_0x1c8561=Math['max'](_0x6f5c41,_0x17692c);
ig['ua']['mobile']&&(_0x1c8561=0x280),minSize=Math['min'](_0x6f5c41,_0x17692c),_0x4c2be1>_0x2a136b?(_0xf068c2>_0x17692c&&(_0xf068c2=_0x17692c),_0x53ac62=Math['floor'](window['innerWidth']/window['innerHeight']*_0xf068c2),_0x53ac62>_0x1c8561&&(_0x53ac62=_0x1c8561),_0xf068c2=Math['floor'](window['innerHeight']/window['innerWidth']*_0x53ac62)):(_0x53ac62>_0x6f5c41&&(_0x53ac62=_0x6f5c41),_0xf068c2=Math['floor'](window['innerHeight']/window['innerWidth']*_0x53ac62),_0xf068c2>_0x1c8561&&(_0xf068c2=_0x1c8561),_0x53ac62=Math['floor'](window['innerWidth']/window['innerHeight']*_0xf068c2)),_0x6f5c41=_0x4c2be1=0x1,window['innerWidth']>_0x1c8561&&(_0x4c2be1=window['innerWidth']/_0x1c8561),window['innerHeight']>_0x1c8561&&(_0x6f5c41=window['innerHeight']/_0x1c8561),wgl['system']['engine']['setSize'](_0x53ac62,_0xf068c2),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x4c2be1,_0x6f5c41)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x1c8561&&(ig['gameScene']['zoomFactor']=_0x1c8561/minSize),ig['wglW']=_0x53ac62,ig['wglH']=_0xf068c2,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x60c714,_0x1cf676,_0x4160eb){
this['parent'](_0x60c714,_0x1cf676,_0x4160eb),this['anchorType']='none',this['anchoredPositionX']=_0x60c714,this['anchoredPositionY']=_0x1cf676;

},'setAnchoredPosition':function(_0x2728fc,_0x5cb71a,_0x4300a2){
_0x4300a2||(_0x4300a2='default'),this['anchorType']=_0x4300a2,this['anchoredPositionX']=_0x2728fc,this['anchoredPositionY']=_0x5cb71a;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x238b32=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x238b32['x'],this['pos']['y']=_0x238b32['y'];

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x277b61,_0x1e8cb3,_0x576a74,_0x9c2434){
this['r']=_0x277b61||0x0,this['g']=_0x1e8cb3||0x0,this['b']=_0x576a74||0x0,this['a']=_0x9c2434||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x3549e5=this['r']['toString'](0x10),_0x477e72=this['g']['toString'](0x10),_0x248b96=this['b']['toString'](0x10);
0x2>_0x3549e5['length'];
)_0x3549e5='0'+_0x3549e5;
for(;
0x2>_0x477e72['length'];
)_0x477e72='0'+_0x477e72;
for(;
0x2>_0x248b96['length'];
)_0x248b96='0'+_0x248b96;
return'#'+_0x3549e5+_0x477e72+_0x248b96;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x99e1d4,_0x182bfa,_0x533c33){
this['parent'](_0x99e1d4,_0x182bfa,_0x533c33),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x99e1d4=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x182bfa=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x99e1d4['chain'](_0x182bfa),_0x99e1d4['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x49de7f){
for(k in dynamicClickableEntityDivs)if(k==_0x49de7f)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x298613,_0x12331c,_0x485917){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x298613)?(ig['game']['showOverlay']([_0x298613]),$('#'+_0x298613)['find']('[href]')['attr']('href',_0x12331c)):this['createClickableOutboundLayer'](_0x298613,_0x12331c,'media/graphics/misc/invisible.png',_0x485917));

},'createClickableOutboundLayer':function(_0x1a1de7,_0x10adb7,_0xfcdbf7,_0x54f980){
var _0x14be67=ig['$new']('div');
_0x14be67['id']=_0x1a1de7,document['body']['appendChild'](_0x14be67),_0x14be67=$('#'+_0x14be67['id']),_0x14be67['css']('float','left'),_0x14be67['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x462dd5=window['innerHeight']/mobileHeight,_0x1d4bfa=window['innerWidth']/mobileWidth;
_0x14be67['css']('left',this['pos']['x']*_0x1d4bfa),_0x14be67['css']('top',this['pos']['y']*_0x462dd5),_0x14be67['css']('width',this['size']['x']*_0x1d4bfa),_0x14be67['css']('height',this['size']['y']*_0x462dd5);

}else _0x462dd5=w/0x2-destW/0x2,_0x1d4bfa=h/0x2-destH/0x2,console['log'](_0x462dd5,_0x1d4bfa),_0x14be67['css']('left',_0x462dd5+this['pos']['x']*multiplier),_0x14be67['css']('top',_0x1d4bfa+this['pos']['y']*multiplier),_0x14be67['css']('width',this['size']['x']*multiplier),_0x14be67['css']('height',this['size']['y']*multiplier);
_0x54f980?_0x14be67['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x10adb7+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xfcdbf7+'\x27></a>'):_0x14be67['html']('<a\x20href=\x27'+_0x10adb7+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xfcdbf7+'\x27></a>'),dynamicClickableEntityDivs[_0x1a1de7]={

},dynamicClickableEntityDivs[_0x1a1de7]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x1a1de7]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x1a1de7]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x1a1de7]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'centeredScale':!0x0,'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'isEnabled':!0x0,'init':function(_0x52e23c,_0x587b9e,_0x1553ef){
this['parent'](_0x52e23c,_0x587b9e,_0x1553ef),!ig['global']['wm']&&!isNaN(_0x1553ef['zIndex'])&&(this['zIndex']=_0x1553ef['zIndex']),_0x52e23c=Math['floor'](0x100*Math['random']()),_0x587b9e=Math['floor'](0x100*Math['random']()),_0x1553ef=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x52e23c+','+_0x1553ef+','+_0x587b9e+',1)';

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
if(ig['input']['pressed']('click'))for(var _0x6375b3=0x0;
_0x6375b3<ig['game']['getEntitiesByType'](EntityPointer)['length'];
_0x6375b3++){
var _0x280b31=ig['game']['getEntitiesByType'](EntityPointer)[_0x6375b3];
ig['game']['sat']['simpleShapeIntersect'](this['getSAT'](),_0x280b31['getSAT']())&&this['clicked']();

}
},'collisionDetection':function(){
if(ig['input']['pressed']('click'))for(var _0x1be625=0x0;
_0x1be625<ig['game']['getEntitiesByType'](EntityPointer)['length'];
_0x1be625++){
var _0x2a943b=ig['game']['getEntitiesByType'](EntityPointer)[_0x1be625];
ig['game']['collision']['polyPoly'](this['getVertices'](),_0x2a943b['getVertices']())&&this['clicked']();

}
},'getVertices':function(){
this['pos']['x']+=ig['game']['screen']['x'],this['pos']['y']+=ig['game']['screen']['y'];
var _0x552ccc=[];
return _0x552ccc[0x0]={
'x':this['pos']['x'],'y':this['pos']['y']
},_0x552ccc[0x1]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']
},_0x552ccc[0x2]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']+this['size']['y']
},_0x552ccc[0x3]={
'x':this['pos']['x'],'y':this['pos']['y']+this['size']['y']
},_0x552ccc;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x2f91a6){
this['pos']=new Vector2(_0x2f91a6['pos']['x'],_0x2f91a6['pos']['y']),this['size']=new Vector2(_0x2f91a6['size']['x'],_0x2f91a6['size']['y']);
var _0x29bc1d='more-games',_0xbe585a='www.google.com',_0x4766b3=!0x1;
_0x2f91a6['div_layer_name']&&(_0x29bc1d=_0x2f91a6['div_layer_name']),_0x2f91a6['link']&&(_0xbe585a=_0x2f91a6['link']),_0x2f91a6['newWindow']&&(_0x4766b3=_0x2f91a6['newWindow']),this['createClickableLayer'](_0x29bc1d,_0xbe585a,_0x4766b3);

},'createClickableLayer':function(_0x590cb9,_0x36415b,_0x5ba0ef){
this['identifier']=_0x590cb9;
var _0x312108=ig['domHandler']['getElementById']('#'+_0x590cb9);
_0x312108?(ig['domHandler']['show'](_0x312108),ig['domHandler']['attr'](_0x312108,'href',_0x36415b)):this['createClickableOutboundLayer'](_0x590cb9,_0x36415b,this['invisImagePath'],_0x5ba0ef);

},'update':function(_0x5b9820,_0x2f443c){
this['pos']['x']==_0x5b9820&&this['pos']['y']==_0x2f443c||(this['pos']['x']=_0x5b9820,this['pos']['y']=_0x2f443c,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x3d1609,_0x474478,_0x5a8f29,_0x27278a){
var _0x399062=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x399062,'id',_0x3d1609);
var _0x1dbeac=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x399062,'mousedown',function(_0x1960cc){
_0x1960cc['preventDefault']();

}),_0x27278a?(ig['domHandler']['attr'](_0x1dbeac,'href',_0x474478),ig['domHandler']['attr'](_0x1dbeac,'target','_blank')):ig['domHandler']['attr'](_0x1dbeac,'href',_0x474478),_0x474478=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x474478,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x474478,'src',_0x5a8f29),_0x5a8f29=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x27278a=ig['domHandler']['getElementById']('#canvas');
var _0x126c3f=ig['domHandler']['getOffsets'](_0x27278a);
_0x27278a=_0x126c3f['left'],_0x126c3f=_0x126c3f['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag']){
_0x27278a=Math['floor'](_0x27278a+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
var _0x126c3f=Math['floor'](_0x126c3f+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x387736=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
_0x5a8f29=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';

}else _0x27278a=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x126c3f=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x387736=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5a8f29=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x27278a=ig['domHandler']['getElementById']('#canvas'),_0x126c3f=ig['domHandler']['getOffsets'](_0x27278a),_0x27278a=_0x126c3f['left'],_0x126c3f=_0x126c3f['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x27278a=Math['floor'](_0x27278a+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x126c3f=Math['floor'](_0x126c3f+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x387736=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5a8f29=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x27278a=Math['floor'](_0x27278a+this['pos']['x']*_0x5a8f29)+'px',_0x126c3f=Math['floor'](_0x126c3f+this['pos']['y']*_0x5a8f29)+'px',_0x387736=Math['floor'](this['size']['x']*_0x5a8f29)+'px',_0x5a8f29=Math['floor'](this['size']['y']*_0x5a8f29)+'px');
ig['domHandler']['css'](_0x399062,{
'float':'left','position':'absolute','left':_0x27278a,'top':_0x126c3f,'width':_0x387736,'height':_0x5a8f29,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x399062,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x1dbeac,_0x474478),ig['domHandler']['appendChild'](_0x399062,_0x1dbeac),ig['domHandler']['appendToBody'](_0x399062),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3d1609]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3d1609]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3d1609]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3d1609]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3d1609]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x3a46aa,_0x17ddf0,_0x4cec14){
this['parent'](_0x3a46aa,_0x17ddf0,_0x4cec14);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x4cec14&&_0x4cec14['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x4cec14['div_layer_name']?_0x4cec14['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x1a8a15=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x1a8a15);

},'hide':function(){
var _0x47d213=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x47d213);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x3c7d49,_0x2dcabf,_0x594ed5){
this['parent'](_0x3c7d49,_0x2dcabf,_0x594ed5);
if(_0x594ed5)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x3c7d49=_0x594ed5['div_layer_name'],console['log']('settings.centralize:',_0x594ed5['centralize']),_0x594ed5['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x3c7d49='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x3c7d49,'centralize':centralize
});

}catch(_0x35f9e4){
console['log'](_0x35f9e4);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/menu/moregame-btn.png',0x65,0x6e),'size':{
'x':0x65,'y':0x6e
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0xc923cc,_0x20f37c,_0x26a188){
this['parent'](_0xc923cc,_0x20f37c,_0x26a188),ig['global']['wm']||(this['div_layer_name']=_0x26a188['div_layer_name']?_0x26a188['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent'](),this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x4d1c45=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x4d1c45&&ig['domHandler']['show'](_0x4d1c45);

},'hide':function(){
var _0x48ee55=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x48ee55&&ig['domHandler']['hide'](_0x48ee55);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x20653c){
this['objectArray']['push'](_0x20653c);

},'clickObject':function(_0x5e3674){
this['isFirstPressed']&&'function'==typeof _0x5e3674['clicked']&&(_0x5e3674['clicked'](),this['addToClickedObjectList'](_0x5e3674)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x5e3674['clicking']&&_0x5e3674['clicking'](),this['isReleased']&&'function'==typeof _0x5e3674['released']&&(_0x5e3674['released'](),this['removeFromClickedObjectList'](_0x5e3674));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x3ebc1b=null,_0x5ef27c=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x5ef27c&&(_0x5ef27c=this['objectArray'][a]['zIndex'],_0x3ebc1b=this['objectArray'][a]);
if(null!=_0x3ebc1b)null!=this['hoveringItem']?this['hoveringItem']!=_0x3ebc1b&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x3ebc1b['over']&&_0x3ebc1b['over']()):'function'==typeof _0x3ebc1b['over']&&_0x3ebc1b['over'](),this['hoveringItem']=_0x3ebc1b,this['clickObject'](_0x3ebc1b),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x3ebc1b=0x0;
_0x3ebc1b<this['clickedObjectList']['length'];
_0x3ebc1b++)_0x5ef27c=this['clickedObjectList'][_0x3ebc1b],'function'==typeof _0x5ef27c['releasedOutside']&&_0x5ef27c['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x46fb07){
this['clickedObjectList']['push'](_0x46fb07);

},'removeFromClickedObjectList':function(_0x24aa56){
for(var _0x3ada2f=[],_0x597cb1=0x0;
_0x597cb1<this['clickedObjectList']['length'];
_0x597cb1++){
var _0x1b26f2=this['clickedObjectList'][_0x597cb1];
_0x1b26f2!=_0x24aa56&&_0x3ada2f['push'](_0x1b26f2);

}this['clickedObjectList']=_0x3ada2f;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x21fbf1,_0x30e62c,_0x188d42){
this['parent'](_0x21fbf1,_0x30e62c,_0x188d42);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x37c1c6,_0x26a304,_0xff2e06){
this['parent'](_0x37c1c6,_0x26a304,_0xff2e06),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x2e0e5e){
for(k in dynamicClickableEntityDivs)if(k==_0x2e0e5e)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x5b819f,_0x3467a9,_0x31763a){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x5b819f)?(ig['game']['showOverlay']([_0x5b819f]),$('#'+_0x5b819f)['find']('[href]')['attr']('href',_0x3467a9)):this['createClickableOutboundLayer'](_0x5b819f,_0x3467a9,'media/graphics/misc/invisible.png',_0x31763a));

},'createClickableOutboundLayer':function(_0x21a57d,_0x22256a,_0x208f75,_0x288c12){
var _0x14687f=ig['$new']('div');
_0x14687f['id']=_0x21a57d,document['body']['appendChild'](_0x14687f),$('#'+_0x14687f['id'])['css']('float','left'),$('#'+_0x14687f['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x14687f['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x14687f['id'])['css']('position','absolute');
var _0x56e48a=w/0x2-destW/0x2,_0x2846ef=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x14687f['id'])['css']('left',this['pos']['x']),$('#'+_0x14687f['id'])['css']('top',this['pos']['y'])):($('#'+_0x14687f['id'])['css']('left',_0x56e48a+this['pos']['x']*multiplier),$('#'+_0x14687f['id'])['css']('top',_0x2846ef+this['pos']['y']*multiplier)),_0x288c12?$('#'+_0x14687f['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x22256a+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x208f75+'\x27></a>'):$('#'+_0x14687f['id'])['html']('<a\x20href=\x27'+_0x22256a+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x208f75+'\x27></a>'),dynamicClickableEntityDivs[_0x21a57d]={

},dynamicClickableEntityDivs[_0x21a57d]['width']=$('#'+_0x14687f['id'])['width'](),dynamicClickableEntityDivs[_0x21a57d]['height']=$('#'+_0x14687f['id'])['height'](),dynamicClickableEntityDivs[_0x21a57d]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x21a57d]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x330282=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x330282['length'];
i++)_0x330282[i]!=this&&(_0x330282[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x4f1917=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x4f1917['length'];
i++)_0x4f1917[i]!=this&&(_0x4f1917[i]['isSelected']=!0x1);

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
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x3fcb36,_0x273b01,_0x22abb8){
this['parent'](_0x3fcb36,_0x273b01,_0x22abb8),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x10e140,_0x40a6b9,_0x1b52a1,_0x4f157b,_0x123bd4){
return _0x10e140={
'x':_0x40a6b9,'y':_0x1b52a1,'width':_0x4f157b,'height':_0x123bd4,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x10e140
},this['objects']['push'](_0x10e140),_0x10e140;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x1f75cd=ig['system']['tick'];
_0x1f75cd>0x1/0x3c&&(_0x1f75cd=0x1/0x3c),this['updateLocalTween'](_0x1f75cd),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xdb46c0){

}
},'addLocalDelayedCall':function(_0x29cf03,_0x32081b){
this['addLocalTweenTo'](null,{

},_0x29cf03,this['easeNone'],0x0,_0x32081b);

},'addLocalTweenTo':function(_0x30ce06,_0x5ac5a8,_0x1e3e4b,_0x5222c6,_0x71e665,_0x4d3622){
'undefined'==typeof _0x71e665&&(_0x71e665=0x0),'undefined'==typeof _0x5222c6&&(_0x5222c6=this['easeNone']),'undefined'==typeof _0x4d3622&&(_0x4d3622=null),_0x1e3e4b={
'obj':_0x30ce06,'endProperties':_0x5ac5a8,'duration':_0x1e3e4b,'easing':_0x5222c6,'delay':_0x71e665,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x4d3622
};
for(var _0x2641c8 in _0x5ac5a8)Object['hasOwnProperty']['call'](_0x5ac5a8,_0x2641c8)&&(_0x1e3e4b['startProperties'][_0x2641c8]=_0x30ce06[_0x2641c8],_0x1e3e4b['deltaProperties'][_0x2641c8]=_0x5ac5a8[_0x2641c8]-_0x30ce06[_0x2641c8]);
this['localTweens']['push'](_0x1e3e4b);

},'updateLocalTween':function(_0x1f52ae){
for(var _0x4ecb61=0x0;
_0x4ecb61<this['localTweens']['length'];
_0x4ecb61++){
var _0x4adf72=this['localTweens'][_0x4ecb61];
if(0x0<_0x4adf72['delay'])_0x4adf72['delay']-=_0x1f52ae;
else{
_0x4adf72['elapsed']+=_0x1f52ae;
for(var _0x5eae47 in _0x4adf72['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x4adf72['deltaProperties'],_0x5eae47)){
var _0x4b684b=_0x4adf72['deltaProperties'][_0x5eae47],_0x9d3796=_0x4adf72['startProperties'][_0x5eae47],_0x55b822=_0x4adf72['easing'],_0x5eec70=_0x4adf72['elapsed']/_0x4adf72['duration'];
0x1<_0x5eec70&&(_0x5eec70=0x1),_0x5eec70=_0x55b822(_0x5eec70),_0x4adf72['obj'][_0x5eae47]=_0x9d3796+_0x4b684b*_0x5eec70;

}if(_0x4adf72['elapsed']>=_0x4adf72['duration']&&(this['localTweens']['splice'](_0x4ecb61,0x1),_0x4ecb61--,_0x4adf72['onComplete']))_0x4adf72['onComplete']();

}
}
},'quadOut':function(_0x1dcad7){
return-_0x1dcad7*(_0x1dcad7-0x2);

},'quartOut':function(_0x1f7f9f){
return-(--_0x1f7f9f*_0x1f7f9f*_0x1f7f9f*_0x1f7f9f-0x1);

},'backOut':function(_0x1eb163){
return(_0x1eb163-=0x1)*_0x1eb163*(2.70158*_0x1eb163+1.70158)+0x1;

},'easeNone':function(_0x2530af){
return _0x2530af;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x5b3943=ig['system']['context'];
_0x5b3943['fillStyle']='#ffffff',_0x5b3943['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x5b3943=0x0;
_0x5b3943<this['objects']['length'];
_0x5b3943++){
var _0xbd39a4=this['objects'][_0x5b3943];
0x1<_0xbd39a4['alpha']&&(_0xbd39a4['alpha']=0x1);
if(0x0!=_0xbd39a4['scaleX']&&0x0!=_0xbd39a4['scaleY']&&0x0<_0xbd39a4['alpha'])this[_0xbd39a4['drawFunctionName']](_0xbd39a4);

}
}
},'drawLogoShield':function(_0xe6ec38){
this['logoCanvas']||(this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=0x2*Math['max'](ig['system']['width'],ig['system']['height']),this['logoCanvas']['height']=0x2*Math['max'](ig['system']['width'],ig['system']['height']));
var _0x386db3=this['logoCanvas']['getContext']('2d'),_0x2e7cee=_0xe6ec38['width']*_0xe6ec38['scaleX'],_0x4e45f9=_0xe6ec38['height']*_0xe6ec38['scaleY'],_0x5a73ed=0x0,_0x354ff7=0x0;
_0x386db3['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x386db3['save'](),_0x386db3['fillStyle']='#e35026',_0x386db3['beginPath'](),_0x386db3['moveTo'](_0x5a73ed+0.06*_0x2e7cee,_0x354ff7),_0x386db3['lineTo'](_0x5a73ed+0.94*_0x2e7cee,_0x354ff7),_0x386db3['lineTo'](_0x5a73ed+0.86*_0x2e7cee,_0x354ff7+0.89*_0x4e45f9),_0x386db3['lineTo'](_0x5a73ed+0.5*_0x2e7cee,_0x354ff7+_0x4e45f9),_0x386db3['lineTo'](_0x5a73ed+0.14*_0x2e7cee,_0x354ff7+0.89*_0x4e45f9),_0x386db3['closePath'](),_0x386db3['fill'](),_0x386db3['fillStyle']='#ee652b',_0x386db3['beginPath'](),_0x386db3['moveTo'](_0x5a73ed+0.5*_0x2e7cee,_0x354ff7+0.07*_0x4e45f9),_0x386db3['lineTo'](_0x5a73ed+0.86*_0x2e7cee,_0x354ff7+0.07*_0x4e45f9),_0x386db3['lineTo'](_0x5a73ed+0.79*_0x2e7cee,_0x354ff7+0.84*_0x4e45f9),_0x386db3['lineTo'](_0x5a73ed+0.5*_0x2e7cee,_0x354ff7+0.92*_0x4e45f9),_0x386db3['closePath'](),_0x386db3['fill'](),_0x386db3['restore'](),_0x5a73ed=ig['system']['width']/0x2+_0xe6ec38['x']-_0x2e7cee/0x2,_0x354ff7=ig['system']['height']/0x2+_0xe6ec38['y']-_0x4e45f9/0x2,_0x386db3=ig['system']['context'],_0x386db3['globalAlpha']=_0xe6ec38['alpha'],_0x386db3['drawImage'](this['logoCanvas'],0x0,0x0,_0x2e7cee,_0x4e45f9,_0x5a73ed,_0x354ff7,_0x2e7cee,_0x4e45f9),_0x386db3['globalAlpha']=0x1;

},'drawLetterM':function(_0x4971b0){
var _0x32909f=ig['system']['context'],_0x4949c9=_0x4971b0['width']*_0x4971b0['scaleX'],_0xeb4982=_0x4971b0['height']*_0x4971b0['scaleY'],_0x58779b=ig['system']['width']/0x2+_0x4971b0['x']-_0x4949c9/0x2,_0x166d0e=ig['system']['height']/0x2+_0x4971b0['y']-_0xeb4982/0x2;
_0x32909f['save'](),_0x32909f['globalAlpha']=_0x4971b0['alpha'],_0x32909f['fillStyle']='#ffffff',_0x32909f['beginPath'](),_0x32909f['moveTo'](_0x58779b+0.25*_0x4949c9,_0x166d0e+0.2*_0xeb4982),_0x32909f['lineTo'](_0x58779b+0.4*_0x4949c9,_0x166d0e+0.2*_0xeb4982),_0x32909f['lineTo'](_0x58779b+0.5*_0x4949c9,_0x166d0e+0.37*_0xeb4982),_0x32909f['lineTo'](_0x58779b+0.6*_0x4949c9,_0x166d0e+0.2*_0xeb4982),_0x32909f['lineTo'](_0x58779b+0.75*_0x4949c9,_0x166d0e+0.2*_0xeb4982),_0x32909f['lineTo'](_0x58779b+0.75*_0x4949c9,_0x166d0e+0.7*_0xeb4982),_0x32909f['lineTo'](_0x58779b+0.6*_0x4949c9,_0x166d0e+0.7*_0xeb4982),_0x32909f['lineTo'](_0x58779b+0.6*_0x4949c9,_0x166d0e+0.45*_0xeb4982),_0x32909f['lineTo'](_0x58779b+0.5*_0x4949c9,_0x166d0e+0.63*_0xeb4982),_0x32909f['lineTo'](_0x58779b+0.4*_0x4949c9,_0x166d0e+0.45*_0xeb4982),_0x32909f['lineTo'](_0x58779b+0.4*_0x4949c9,_0x166d0e+0.7*_0xeb4982),_0x32909f['lineTo'](_0x58779b+0.25*_0x4949c9,_0x166d0e+0.7*_0xeb4982),_0x32909f['closePath'](),_0x32909f['fill'](),_0x32909f['globalAlpha']=0x1,_0x32909f['restore']();

},'drawText':function(_0x306d78){
if(ig['splashLogoFontLoaded']){
var _0x497c17=ig['system']['context'],_0x36a0e9=_0x306d78['height']*_0x306d78['scaleY'],_0x165582=ig['system']['width']/0x2+_0x306d78['x'],_0x46ba1d=ig['system']['height']/0x2+_0x306d78['y'];
_0x497c17['save'](),_0x497c17['globalAlpha']=_0x306d78['alpha'],_0x306d78=Math['round'](0x73/0x98*_0x36a0e9);
var _0x3c411b=Math['round'](0x3e/0x98*_0x36a0e9);
_0x497c17['textAlign']='left',_0x497c17['fillStyle']='#316198',_0x497c17['font']=_0x306d78+'px\x20logofont',_0x497c17_0x497c17['font']=_0x3c411b+'px\x20logofont',_0x497c17['fillText']('HTML5\x20gaming\x20solutions',_0x165582-0.02*_0x3c411b,_0x46ba1d+_0x36a0e9-0.1*_0x3c411b),_0x497c17['globalAlpha']=0x1,_0x497c17['restore']();

}
},'drawCover':function(_0x595c6){
var _0x24b3e9=ig['system']['context'],_0x272d16=ig['system']['width']/0x2+_0x595c6['x'];
_0x24b3e9['save'](),_0x24b3e9['globalAlpha']=_0x595c6['alpha'],_0x24b3e9['fillStyle']='#ffffff',_0x24b3e9['fillRect'](_0x272d16-ig['system']['width'],0x0,ig['system']['width'],ig['system']['height']),_0x24b3e9['globalAlpha']=0x1,_0x24b3e9['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x3cc7e7=function(_0x20a220,_0x238ba1){
document['addEventListener']?_0x20a220['addEventListener']('scroll',_0x238ba1,!0x1):_0x20a220['attachEvent']('scroll',_0x238ba1);

},_0x5d09f5=function(_0x3dc843){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x3dc843)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x3beb62=function(_0x5b016c,_0x2bd97d){
_0x5b016c['a']['style']['cssText']='max-width:none;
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
font:'+_0x2bd97d+';
';

},_0x4f4824=function(_0x63c168){
var _0x54928d=_0x63c168['a']['offsetWidth'],_0x4746cd=_0x54928d+0x64;
return _0x63c168['f']['style']['width']=_0x4746cd+'px',_0x63c168['c']['scrollLeft']=_0x4746cd,_0x63c168['b']['scrollLeft']=_0x63c168['b']['scrollWidth']+0x64,_0x63c168['g']!==_0x54928d?(_0x63c168['g']=_0x54928d,!0x0):!0x1;

},_0x594c37=function(_0x573df9,_0x4829a8){
function _0x5b5796(){
var _0x587f3a=_0x29053f;
_0x4f4824(_0x587f3a)&&_0x587f3a['a']['parentNode']&&_0x4829a8(_0x587f3a['g']);

}var _0x29053f=_0x573df9;
_0x3cc7e7(_0x573df9['b'],_0x5b5796),_0x3cc7e7(_0x573df9['c'],_0x5b5796),_0x4f4824(_0x573df9);

},_0x260b01=function(_0x496058,_0x43bdad){
var _0x1502bf=_0x43bdad||{

};
this['family']=_0x496058,this['style']=_0x1502bf['style']||'normal',this['weight']=_0x1502bf['weight']||'normal',this['stretch']=_0x1502bf['stretch']||'normal';

},_0x5c3216=function(){
return null===_0x3f6feb&&(_0x3f6feb=!!document['fonts']),_0x3f6feb;

},_0x5f0337=function(){
if(null===_0x5d616d){
var _0x214b64=document['createElement']('div');
try{
_0x214b64['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x15ba18){

}_0x5d616d=''!==_0x214b64['style']['font'];

}return _0x5d616d;

},_0x573237=function(_0x1b53e5,_0x333a28){
return[_0x1b53e5['style'],_0x1b53e5['weight'],_0x5f0337()?_0x1b53e5['stretch']:'','100px',_0x333a28]['join']('\x20');

},_0x399f4d=null,_0x10688a=null,_0x5d616d=null,_0x3f6feb=null;
_0x260b01['prototype']['load']=function(_0x213b60,_0x440fa7){
var _0x2c2b70=this,_0xe79a1b=_0x213b60||'BESbswy',_0x16527c=0x0,_0x55ba6f=_0x440fa7||0xbb8,_0x5d7aa2=new Date()['getTime']();
return new Promise(function(_0x40e196,_0x1ae332){
var _0x3ef279;
if(_0x3ef279=_0x5c3216())null===_0x10688a&&(_0x5c3216()&&/Apple/['test'](window['navigator']['vendor'])?(_0x3ef279=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x10688a=!!_0x3ef279&&0x25b>parseInt(_0x3ef279[0x1],0xa)):_0x10688a=!0x1),_0x3ef279=!_0x10688a;
if(_0x3ef279){
_0x3ef279=new Promise(function(_0x2af847,_0x217087){
function _0x38a268(){
new Date()['getTime']()-_0x5d7aa2>=_0x55ba6f?_0x217087(Error(''+_0x55ba6f+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x573237(_0x2c2b70,'\x22'+_0x2c2b70['family']+'\x22'),_0xe79a1b)['then'](function(_0x1c12a4){
0x1<=_0x1c12a4['length']?_0x2af847():setTimeout(_0x38a268,0x19);

},_0x217087);

}_0x38a268();

});
var _0x555791=new Promise(function(_0x2a20e2,_0x44649f){
_0x16527c=setTimeout(function(){
_0x44649f(Error(''+_0x55ba6f+'ms\x20timeout\x20exceeded'));

},_0x55ba6f);

});
Promise['race']([_0x555791,_0x3ef279])['then'](function(){
clearTimeout(_0x16527c),_0x40e196(_0x2c2b70);

},_0x1ae332);

}else{
var _0x4f8c10=function(){
function _0x3ac394(){
var _0x36f8fb;
if(_0x36f8fb=-0x1!=_0x32dc58&&-0x1!=_0x4810e8||-0x1!=_0x32dc58&&-0x1!=_0x3af4aa||-0x1!=_0x4810e8&&-0x1!=_0x3af4aa)(_0x36f8fb=_0x32dc58!=_0x4810e8&&_0x32dc58!=_0x3af4aa&&_0x4810e8!=_0x3af4aa)||(null===_0x399f4d&&(_0x36f8fb=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x399f4d=!!_0x36f8fb&&(0x218>parseInt(_0x36f8fb[0x1],0xa)||0x218===parseInt(_0x36f8fb[0x1],0xa)&&0xb>=parseInt(_0x36f8fb[0x2],0xa))),_0x36f8fb=_0x399f4d&&(_0x32dc58==_0x471ecc&&_0x4810e8==_0x471ecc&&_0x3af4aa==_0x471ecc||_0x32dc58==_0x198f8a&&_0x4810e8==_0x198f8a&&_0x3af4aa==_0x198f8a||_0x32dc58==_0x16ca4f&&_0x4810e8==_0x16ca4f&&_0x3af4aa==_0x16ca4f)),_0x36f8fb=!_0x36f8fb;
_0x36f8fb&&(_0xf8f806['parentNode']&&_0xf8f806['parentNode']['removeChild'](_0xf8f806),clearTimeout(_0x16527c),_0x40e196(_0x2c2b70));

}function _0x1a2fdd(){
if(new Date()['getTime']()-_0x5d7aa2>=_0x55ba6f)_0xf8f806['parentNode']&&_0xf8f806['parentNode']['removeChild'](_0xf8f806),_0x1ae332(Error(''+_0x55ba6f+'ms\x20timeout\x20exceeded'));
else{
var _0x57dedd=document['hidden'];
if(!0x0===_0x57dedd||void 0x0===_0x57dedd)_0x32dc58=_0x3035f8['a']['offsetWidth'],_0x4810e8=_0x34b26e['a']['offsetWidth'],_0x3af4aa=_0x25a415['a']['offsetWidth'],_0x3ac394();
_0x16527c=setTimeout(_0x1a2fdd,0x32);

}
}var _0x3035f8=new _0x5d09f5(_0xe79a1b),_0x34b26e=new _0x5d09f5(_0xe79a1b),_0x25a415=new _0x5d09f5(_0xe79a1b),_0x32dc58=-0x1,_0x4810e8=-0x1,_0x3af4aa=-0x1,_0x471ecc=-0x1,_0x198f8a=-0x1,_0x16ca4f=-0x1,_0xf8f806=document['createElement']('div');
_0xf8f806['dir']='ltr',_0x3beb62(_0x3035f8,_0x573237(_0x2c2b70,'sans-serif')),_0x3beb62(_0x34b26e,_0x573237(_0x2c2b70,'serif')),_0x3beb62(_0x25a415,_0x573237(_0x2c2b70,'monospace')),_0xf8f806['appendChild'](_0x3035f8['a']),_0xf8f806['appendChild'](_0x34b26e['a']),_0xf8f806['appendChild'](_0x25a415['a']),document['body']['appendChild'](_0xf8f806),_0x471ecc=_0x3035f8['a']['offsetWidth'],_0x198f8a=_0x34b26e['a']['offsetWidth'],_0x16ca4f=_0x25a415['a']['offsetWidth'],_0x1a2fdd(),_0x594c37(_0x3035f8,function(_0x4ff0e7){
_0x32dc58=_0x4ff0e7,_0x3ac394();

}),_0x3beb62(_0x3035f8,_0x573237(_0x2c2b70,'\x22'+_0x2c2b70['family']+'\x22,sans-serif')),_0x594c37(_0x34b26e,function(_0x2e8a2b){
_0x4810e8=_0x2e8a2b,_0x3ac394();

}),_0x3beb62(_0x34b26e,_0x573237(_0x2c2b70,'\x22'+_0x2c2b70['family']+'\x22,serif')),_0x594c37(_0x25a415,function(_0xa8d66d){
_0x3af4aa=_0xa8d66d,_0x3ac394();

}),_0x3beb62(_0x25a415,_0x573237(_0x2c2b70,'\x22'+_0x2c2b70['family']+'\x22,monospace'));

};
document['body']?_0x4f8c10():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x5e0398(){
document['removeEventListener']('DOMContentLoaded',_0x5e0398),_0x4f8c10();

}):document['attachEvent']('onreadystatechange',function _0x816fb1(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x816fb1),_0x4f8c10();

});

}
});

},'object'===typeof module?module['exports']=_0x260b01:(window['FontFaceObserver']=_0x260b01,window['FontFaceObserver']['prototype']['load']=_0x260b01['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x260b01=document['createElement']('style'),_0x260b01['type']='text/css',_0x260b01['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x260b01),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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
'childArr':[],'spawnEntity':function(_0x4bfa02,_0x4bfb70,_0x2f7cd4,_0x1a23e4){
return _0x4bfa02=ig['game']['spawnEntity'](_0x4bfa02,this['pos']['x']+_0x4bfb70,this['pos']['y']+_0x2f7cd4,_0x1a23e4),_0x4bfa02['childX']=_0x4bfb70,_0x4bfa02['childY']=_0x2f7cd4,this['childArr']['push'](_0x4bfa02),_0x4bfa02;

},'kill':function(){
for(var _0x171fac=this['childArr']['length']-0x1;
0x0<=_0x171fac;
_0x171fac--)this['childArr']['pop']()['kill']();
this['childArr']=null,this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.bg.panel')['requires']('impact.entity')['defines'](function(){
EntityPanel=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x130,0x16f),'image':new ig['Image']('media/graphics/sprites/background/panel.png'),'center':null,'fillScale':null,'init':function(_0x445491,_0x3f89b7,_0x19246a){
this['parent'](_0x445491,_0x3f89b7,_0x19246a);

},'draw':function(){
this['parent']();
var _0x430173=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
ig['responsive']['drawScaledImage'](this['image'],_0x430173['x'],_0x430173['y'],0x1,0x1,0.5,0.5);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.bg.shadow')['requires']('impact.entity')['defines'](function(){
EntityShadow=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x3c0,0x21c),'image':new ig['Image']('media/graphics/sprites/background/shadow.png'),'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x5054e6,_0x1cf3b9,_0x596ac2){
this['parent'](_0x5054e6,_0x1cf3b9,_0x596ac2);

},'draw':function(){
this['context']=ig['system']['context'];
if(this['gAlpha']!=this['targetAlpha']){
this['context']['save'](),this['context']['globalAlpha']=this['lerp'](this['gAlpha'],this['targetAlpha'],0.1),this['gAlpha']=this['context']['globalAlpha'];
var _0x356903=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x4f6acf=ig['system']['width']/this['size']['x'],_0x415870=ig['system']['height']/this['size']['y'];
ig['responsive']['drawScaledImage'](this['image'],_0x356903['x'],_0x356903['y'],_0x4f6acf,_0x415870,0.5,0.5),this['context']['restore']();

}else _0x356903=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x4f6acf=ig['system']['width']/this['size']['x'],_0x415870=ig['system']['height']/this['size']['y'],ig['responsive']['drawScaledImage'](this['image'],_0x356903['x'],_0x356903['y'],_0x4f6acf,_0x415870,0.5,0.5);

},'lerp':function(_0x5810d4,_0x521e87,_0x4fdbb6){
return(0x1-_0x4fdbb6)*_0x5810d4+_0x4fdbb6*_0x521e87;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.slider-bar')['requires']('impact.entity')['defines'](function(){
EntitySliderBar=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0xc8,0x6),'image':new ig['Image']('media/graphics/sprites/setting/slider-bar.png'),'percentage':0x1,'init':function(_0x5ec0f5,_0x5efcce,_0x4aed8f){
this['parent'](_0x5ec0f5,_0x5efcce,_0x4aed8f);

},'draw':function(){
this['parent'](),this['image']['draw'](this['pos']['x'],this['pos']['y'],0x0,0x0,this['size']['x']*this['percentage'],this['size']['y']);

},'updatePercentage':function(_0x583e2a){
this['percentage']=_0x583e2a,0.01>=this['percentage']&&(this['percentage']=0.01);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.slider-frame')['requires']('impact.entity')['defines'](function(){
EntitySliderFrame=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0xc8,0x6),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/slider-frame.png',0xc8,0x6),'init':function(_0x75d88b,_0x312576,_0xa88d8a){
this['parent'](_0x75d88b,_0x312576,_0xa88d8a),this['addAnim']('idle',0x1,[0x0]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.slider-knot')['requires']('impact.entity','game.entities.pointer')['defines'](function(){
EntitySliderKnot=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'centeredScale':!0x0,'size':new Vector2(0x18,0x18),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/slider-knot.png',0x18,0x18),'pointer':null,'isHolding':!0x1,'zIndex':0x17700,'minX':0x0,'maxX':0x0,'changeCallback':null,'sliderBar':null,'init':function(_0x25b218,_0x15416d,_0x2a1972){
this['parent'](_0x25b218,_0x15416d,_0x2a1972),this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){
this['isHolding']=!0x0,this['pointer']=this['clickedFinger']?this['clickedFinger']:ig['game']['getEntitiesByType'](EntityPointer)[0x0];

},'released':function(){
console['log']('Release\x20input'),this['isHolding']=!0x1,this['pointer']=null,this['changeCallback']&&this['changeCallback']((this['anchoredPositionX']-this['minX'])/(this['maxX']-this['minX']));

},'update':function(){
this['parent']();
if(this['isHolding']&&null!=this['pointer']){
this['anchoredPositionX']=(null!=this['pointer']['pos']?this['pointer']['pos']['x']:this['pointer']['x'])-0.5*ig['responsive']['width']-0xa,this['checkLimit']();
var _0x1a81be=(this['anchoredPositionX']-this['minX'])/(this['maxX']-this['minX']);
this['sliderBar']&&this['sliderBar']['updatePercentage'](_0x1a81be),(this['pointer']['isReleased']||ig['ua']['mobile']&&'up'==this['pointer']['state'])&&this['released']();

}
},'checkLimit':function(){
this['anchoredPositionX']<this['minX']?this['anchoredPositionX']=this['minX']:this['anchoredPositionX']>this['maxX']&&(this['anchoredPositionX']=this['maxX']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.icon-music')['requires']('impact.entity')['defines'](function(){
EntityIconMusic=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x2e,0x31),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/icon-music.png',0x20,0x27),'init':function(_0x22297c,_0x44fb66,_0x1021af){
this['parent'](_0x22297c,_0x44fb66,_0x1021af),this['addAnim']('idle',0x1,[0x0]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.icon-sound')['requires']('impact.entity')['defines'](function(){
EntityIconSound=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x3a,0x2c),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/icon-sound.png',0x28,0x1e),'init':function(_0x137457,_0x82c0bd,_0x371fdb){
this['parent'](_0x137457,_0x82c0bd,_0x371fdb),this['addAnim']('idle',0x1,[0x0]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.text')['requires']('impact.entity')['defines'](function(){
EntityText=ig['Entity']['extend']({
'text':'','size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(255,\x20255,\x20255,\x200.5)','zIndex':0x2710,'textAlign':'center','outline':!0x1,'outlineColor':'#fff','lineWidth':0x3,'init':function(_0x306678,_0x48384d,_0x4873b5){
this['parent'](_0x306678,_0x48384d,_0x4873b5),'undefined'==typeof wm&&_0x4873b5&&(this['name']=_0x4873b5['name'],this['useLanguageFile']=_0x4873b5['useLanguageFile'],this['languageFileSectionName']=_0x4873b5['languageFileSectionName'],this['text']=eval(this['useLanguageFile'])?ig['game']['language']['selected'][this['languageFileSectionName']][_0x4873b5['text']]:_0x4873b5['text'],this['fontSize']=_0x4873b5['fontSize'],this['fontSize']||(this['fontSize']='24'),this['fontStyle']=_0x4873b5['fontStyle'],this['fontStyle']||(this['fontStyle']='Arial'),this['fontWeight']=_0x4873b5['fontWeight'],this['fontWeight']||(this['fontWeight']='bold'),this['fontColor']=_0x4873b5['fontColor'],this['fontColor']||(this['fontColor']='#fff'),this['backgroundBorderColor']=_0x4873b5['backgroundBorderColor'],this['backgroundColor']=_0x4873b5['backgroundColor'],this['backgroundHeight']=_0x4873b5['backgroundHeight']);

},'getSize':function(){
return new Vector2(ig['system']['context']['measureText'](this['text'])['width'],this['size']['y']);

},'draw':function(){
this['parent'](),ctx=ig['system']['context'],ctx['save'](),this['backgroundBorderColor']&&(ctx['fillStyle']=this['backgroundBorderColor'],ctx['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa-0x5,ig['system']['width'],this['backgroundHeight']+0xa)),this['backgroundColor']&&(ctx['fillStyle']=this['backgroundColor'],ctx['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa,ig['system']['width'],this['backgroundHeight'])),'undefined'==typeof wm&&(ctx['fillStyle']=this['fontColor'],ctx['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],ctx['textAlign']=this['textAlign'],this['outline']&&(ctx['lineWidth']=this['lineWidth'],ctx['strokeStyle']=this['outlineColor'],ctx['strokeText'](this['text'],this['pos']['x'],this['pos']['y']+this['size']['y'])),ctx['fillText'](this['text'],this['pos']['x'],this['pos']['y']+this['size']['y'])),ctx['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-animated')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonAnimated=EntityButton['extend']({
'initScaleX':0x1,'initScaleY':0x1,'isPressed':!0x1,'init':function(_0x2930ec,_0x1fe792,_0x4e5951){
this['parent'](_0x2930ec,_0x1fe792,_0x4e5951);

},'setInitScale':function(_0x5690ec,_0x3ed087){
this['setScale'](_0x5690ec,_0x3ed087),this['initScaleX']=_0x5690ec,this['initScaleY']=_0x3ed087;

},'clicked':function(){

},'clicking':function(){
this['isEnabled']&&!this['isPressed']&&(this['isPressed']=!0x0,this['setScaleTween'](this,0.9*this['initScaleX'],0.9*this['initScaleY'],0.1,0x0));

},'over':function(){

},'leave':function(){
this['isEnabled']&&(this['isPressed']=!0x1,this['setScaleTween'](this,this['initScaleX'],this['initScaleY'],0.1,0x0));

},'released':function(){
this['isEnabled']&&(this['isPressed']=!0x1,this['setScaleTween'](this,this['initScaleX'],this['initScaleY'],0.1,0x0));

},'setScaleTween':function(_0x5c4d6b,_0x210db3,_0xf189d6,_0x3ad4ea,_0xd05d62){
_0x210db3=_0x5c4d6b['tween']({
'scale':{
'x':_0x210db3,'y':_0xf189d6
}
},_0x3ad4ea,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x5c4d6b),'onComplete':function(){

}['bind'](_0x5c4d6b),'delay':_0xd05d62,'easing':ig['Tween']['Easing']['Back']['EaseOut']
}),_0x210db3['start'](),_0x5c4d6b['tempTween']=_0x210db3;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-close')['requires']('game.entities.buttons.button-animated')['defines'](function(){
EntityButtonClose=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/close-btn.png',0x31,0x35),'size':{
'x':0x31,'y':0x35
},'gAlpha':0x0,'targetAlpha':0x1,'panelParent':null,'init':function(_0x53de7d,_0x3047ce,_0x926882){
this['parent'](_0x53de7d,_0x3047ce,_0x926882),this['addAnim']('idle',0x1,[0x0]);

},'setParent':function(_0x376ca9){
this['panelParent']=_0x376ca9;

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
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/home-btn.png',0x5a,0x62),'size':{
'x':0x5a,'y':0x62
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x33777d,_0x516489,_0x4594a4){
this['parent'](_0x33777d,_0x516489,_0x4594a4),this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){

},'clicking':function(){
this['parent']();

},'released':function(){
this['parent'](),this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,ig['game']['titleController']?ig['game']['titleController']['hideSettingPanel']():ig['game']['gameController']&&ig['game']['gameController']['returnToTitle']();

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonOK'));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.setting-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.popup-controller','game.entities.bg.panel','game.entities.bg.shadow','game.entities.ui.slider-bar','game.entities.ui.slider-frame','game.entities.ui.slider-knot','game.entities.ui.icon-music','game.entities.ui.icon-sound','game.entities.text','game.entities.buttons.button-close','game.entities.buttons.button-home')['defines'](function(){
EntitySettingController=EntityPopupController['extend']({
'panelParent':null,'init':function(_0x213cb2,_0x2d79b9,_0x422ddd){
this['parent'](_0x213cb2,_0x2d79b9,_0x422ddd),this['spawnEntity'](EntityShadow,0x0,0x0,{

}),this['panel']=this['spawnEntity'](EntityPanel,0.5*ig['system']['width']-0x9c,0.5*ig['system']['height']-0xb6,{

}),this['title']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x28,'fontColor':'#fff','text':''+_STRINGS['Game']['Settings']
}),this['musicIcon']=this['spawnEntity'](EntityIconMusic,0.5*ig['system']['width']-0x78,0.5*ig['system']['height']-0x4b,{

}),this['soundIcon']=this['spawnEntity'](EntityIconSound,0.5*ig['system']['width']-0x78,0.5*ig['system']['height']+0x5,{

}),this['musicSliderBg']=this['spawnEntity'](EntitySliderFrame,0.475*ig['system']['width'],0.5*ig['system']['height']-0x38,{

}),this['soundSliderBg']=this['spawnEntity'](EntitySliderFrame,0.475*ig['system']['width'],0.5*ig['system']['height']+0x13,{

}),this['musicBar']=this['spawnEntity'](EntitySliderBar,0.475*ig['system']['width'],0.5*ig['system']['height']-0x38,{

}),this['soundBar']=this['spawnEntity'](EntitySliderBar,0.475*ig['system']['width'],0.5*ig['system']['height']+0x13,{

}),this['bgmKnot']=this['spawnEntity'](EntitySliderKnot,0.475*ig['system']['width']+0x78,0.5*ig['system']['height']-0x3c,{
'minX':-0x46,'maxX':0x6e,'changeCallback':this['changeBGMVolume']['bind'](this),'sliderBar':this['musicBar']
}),this['sfxKnot']=this['spawnEntity'](EntitySliderKnot,0.475*ig['system']['width']+0x78,0.5*ig['system']['height']+0xf,{
'minX':-0x46,'maxX':0x6e,'changeCallback':this['changeSFXVolume']['bind'](this),'sliderBar':this['soundBar']
}),this['closeBtn']=this['spawnEntity'](EntityButtonClose,0.5*ig['system']['width']-0x1a,0.5*ig['system']['height']+0x64,{

}),this['closeBtn']['setParent'](this),this['homeBtn']=this['spawnEntity'](EntityButtonHome,0.5*ig['system']['width']-0x1a,0.5*ig['system']['height']+0x64,{

}),this['panel']['setAnchoredPosition'](this['panel']['size']['x']/0x2,-this['panel']['size']['y']/0x2,'center-middle'),this['title']['setAnchoredPosition'](0x5,-0x96,'center-middle'),this['musicIcon']['setAnchoredPosition'](-0x78,-0x4b,'center-middle'),this['soundIcon']['setAnchoredPosition'](-0x78,0x5,'center-middle'),this['musicSliderBg']['setAnchoredPosition'](-0x46,-0x38,'center-middle'),this['soundSliderBg']['setAnchoredPosition'](-0x46,0x13,'center-middle'),this['musicBar']['setAnchoredPosition'](-0x46,-0x38,'center-middle'),this['soundBar']['setAnchoredPosition'](-0x46,0x13,'center-middle'),this['bgmKnot']['setAnchoredPosition'](-0x46,this['musicBar']['anchoredPositionY']-0x9,'center-middle'),this['sfxKnot']['setAnchoredPosition'](-0x46,this['soundBar']['anchoredPositionY']-0x9,'center-middle'),this['closeBtn']['setAnchoredPosition'](this['panel']['size']['x']/0x2-this['closeBtn']['size']['x']/0x2,-this['panel']['size']['y']/0x2-this['closeBtn']['size']['y']/0x4,'center-middle'),this['homeBtn']['setAnchoredPosition'](-this['homeBtn']['size']['x']/0x2,this['panel']['size']['y']/0x2-this['homeBtn']['size']['y']/0x2,'center-middle'),_0x213cb2=ig['game']['getMusicVolume'](),_0x2d79b9=ig['game']['getSoundVolume'](),this['musicBar']['updatePercentage'](_0x213cb2),this['soundBar']['updatePercentage'](_0x2d79b9),this['bgmKnot']['anchoredPositionX']=this['bgmKnot']['minX']+(this['bgmKnot']['maxX']-this['bgmKnot']['minX'])*_0x213cb2,this['sfxKnot']['anchoredPositionX']=this['sfxKnot']['minX']+(this['sfxKnot']['maxX']-this['sfxKnot']['minX'])*_0x2d79b9;

},'changeBGMVolume':function(_0x86d40b){
ig['soundHandler']['bgmPlayer']['volume'](_0x86d40b),ig['game']['setMusicVolume'](_0x86d40b),console['log']('Change\x20bgm\x20:\x20'+_0x86d40b);

},'changeSFXVolume':function(_0x521816){
ig['soundHandler']['sfxPlayer']['volume'](_0x521816),ig['game']['setSoundVolume'](_0x521816),console['log']('Change\x20sfx\x20:\x20'+_0x521816);

},'update':function(){
this['parent']();

},'setParent':function(_0x3ad38b){
this['panelParent']=_0x3ad38b;

},'hidePanel':function(){
this['panelParent']['hideSettingPanel']();
for(var _0x41bbbb=0x0;
_0x41bbbb<ig['game']['getEntitiesByType'](EntitySmallCookie)['length'];
_0x41bbbb++)ig['game']['getEntitiesByType'](EntitySmallCookie)[_0x41bbbb]['resumeTweens']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.bg.background')['requires']('impact.entity')['defines'](function(){
EntityBackground=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x3c0,0x21c),'image':new ig['Image']('media/graphics/sprites/background/background.png'),'center':null,'fillScale':null,'init':function(_0xb4980a,_0xc32b78,_0x1a3db9){
this['parent'](_0xb4980a,_0xc32b78,_0x1a3db9);

},'draw':function(){
this['parent']();
var _0x38663d=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
ig['responsive']['drawScaledImage'](this['image'],_0x38663d['x'],_0x38663d['y'],ig['system']['width']/this['size']['x'],ig['system']['height']/this['size']['y'],0.5,0.5);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.title')['requires']('impact.entity')['defines'](function(){
EntityTitle=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'centeredScale':!0x0,'size':new Vector2(0x161,0x132),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/title.png',0x161,0x132),'zIndex':0x32c8,'init':function(_0x5bad3b,_0x77de32,_0x283a3d){
this['parent'](_0x5bad3b,_0x77de32,_0x283a3d),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-play')['requires']('game.entities.buttons.button-animated')['defines'](function(){
EntityButtonPlay=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/play-btn.png',0x80,0x8b),'size':{
'x':0x80,'y':0x8b
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x6e4571,_0x5792e6,_0x1bd632){
this['parent'](_0x6e4571,_0x5792e6,_0x1bd632),this['addAnim']('idle',0x1,[0x0]);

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
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/setting-btn.png',0x65,0x6e),'size':{
'x':0x65,'y':0x6e
},'gAlpha':0x0,'targetAlpha':0x1,'centeredScale':!0x0,'init':function(_0x1139af,_0x32a7c7,_0x2f14cd){
this['parent'](_0x1139af,_0x32a7c7,_0x2f14cd),this['addAnim']('idle',0x1,[0x0]);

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
'playBtn':null,'settingBtn':null,'moreBtn':null,'fullscreenBtn':null,'settingPanel':null,'buttonEnabledTimer':null,'bgImage':new ig['Image']('media/graphics/sprites/background/background.png'),'init':function(_0x1dfc44,_0x218133,_0x1ee2f6){
this['parent'](_0x1dfc44,_0x218133,_0x1ee2f6),ig['game']['titleController']=this,ig['game']['gameController']=null,this['fullscreenBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xf,0xf,{
'enterImage':new ig['Image']('media/graphics/sprites/menu/enter-fullscreen.png'),'exitImage':new ig['Image']('media/graphics/sprites/menu/exit-fullscreen.png')
}),this['fullscreenBtn']['setAnchoredPosition'](0xf,0xf,'top-left'),ig['game']['spawnEntity'](EntityBackground,0x0,0x0,{

}),this['titleLogo']=ig['game']['spawnEntity'](EntityTitle,0.5*ig['system']['width'],0.1*ig['system']['height'],{

}),this['playBtn']=ig['game']['spawnEntity'](EntityButtonPlay,0.5*ig['system']['width']-0x49,0.625*ig['system']['height'],{

}),this['settingBtn']=ig['game']['spawnEntity'](EntityButtonSetting,0.5*ig['system']['width']+0xa0,0.65*ig['system']['height'],{

}),this['moreBtn']=ig['game']['spawnEntity'](EntityButtonMoreGames,0.5*ig['system']['width']-0x118,0.65*ig['system']['height'],{

}),this['titleLogo']['setAnchoredPosition'](-176.5,-0x104,'center-middle'),_SETTINGS['MoreGames']['Enabled']?(this['playBtn']['setAnchoredPosition'](-(this['playBtn']['size']['x']/0x2),0x96,'center-middle'),this['settingBtn']['setAnchoredPosition'](0x96-this['moreBtn']['size']['x']/0x2,this['playBtn']['anchoredPositionY']+0x14,'center-middle'),this['moreBtn']['setAnchoredPosition'](-0x96-this['moreBtn']['size']['x']/0x2,this['playBtn']['anchoredPositionY']+0x14,'center-middle')):(this['playBtn']['setAnchoredPosition'](-(this['playBtn']['size']['x']/0x2),0x50,'center-middle'),this['settingBtn']['setAnchoredPosition'](-(this['moreBtn']['size']['x']/0x2),0xfa,'center-middle')),this['titleLogo']['setScale'](0.01,0.01),this['playBtn']['setScale'](0.01,0.01),this['settingBtn']['setScale'](0.01,0.01),this['moreBtn']['setScale'](0.01,0.01),this['playBtn']['isEnabled']=!0x1,this['settingBtn']['isEnabled']=!0x1,this['moreBtn']['isEnabled']=!0x1,this['setScaleTween'](this['titleLogo'],0x1,0x1,0x0),this['setScaleTween'](this['playBtn'],0x1,0x1,0.5),this['setScaleTween'](this['settingBtn'],0x1,0x1,0x1),this['setScaleTween'](this['moreBtn'],0x1,0x1,0x1),this['buttonEnabledTimer']=new ig['Timer'](0x2);

},'setMoveTween':function(_0x29ef74,_0x5115c5,_0x304980,_0x56b30f,_0xd952e4,_0x249321){
null==_0x249321&&(_0x249321=ig['Tween']['Easing']['Back']['EaseOut']),_0x29ef74['tween']({
'anchoredPositionX':_0x5115c5,'anchoredPositionY':_0x304980
},_0x56b30f,{
'delay':_0xd952e4,'easing':_0x249321
})['start']();

},'setScaleTween':function(_0x45a8fe,_0x1ddf76,_0x5d9f66,_0x1491cd){
_0x45a8fe['tween']({
'scale':{
'x':_0x1ddf76,'y':_0x1ddf76
}
},_0x5d9f66,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x45a8fe),'delay':_0x1491cd,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'ready':function(){
this['parent']();

},'update':function(){
this['parent'](),this['buttonEnabledTimer']&&0x0<this['buttonEnabledTimer']['delta']()&&(this['playBtn']['isEnabled']=!0x0,this['settingBtn']['isEnabled']=!0x0,this['moreBtn']['isEnabled']=!0x0,this['buttonEnabledTimer']=null);

},'showSettingPanel':function(){
this['fullscreenBtn']['isEnabled']=!0x1,this['fullscreenBtn']['enableFullscreenButton']=!0x1,this['fullscreenBtn']['hide'](),this['playBtn']['isEnabled']=!0x1,this['settingBtn']['isEnabled']=!0x1,this['moreBtn']['isEnabled']=!0x1,this['moreBtn']['hide'](),this['settingPanel']=ig['game']['spawnEntity'](EntitySettingController,0x0,0x0,{

}),this['settingPanel']['setParent'](this);

},'hideSettingPanel':function(){
this['fullscreenBtn']['isEnabled']=!0x0,this['fullscreenBtn']['enableFullscreenButton']=!0x0,this['fullscreenBtn']['show'](),this['playBtn']['isEnabled']=!0x0,this['settingBtn']['isEnabled']=!0x0,this['moreBtn']['isEnabled']=!0x0,this['moreBtn']['show'](),this['settingPanel']&&(this['settingPanel']['kill'](),this['settingPanel']=null);

},'startTransitionOut':function(){
ig['game']['director']['nextLevel']();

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

}),ig['baked']=!0x0,ig['module']('game.entities.bg.item-shadow')['requires']('impact.entity')['defines'](function(){
EntityItemShadow=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x226,0xaa),'image':new ig['Image']('media/graphics/sprites/game/shadow.png'),'scaleX':0x1,'scaleY':0x1,'centerX':0x0,'centerY':0x0,'init':function(_0x22e1db,_0x4f2dec,_0x5c7d37){
this['parent'](_0x22e1db,_0x4f2dec,_0x5c7d37),this['zIndex']=0x28a;

},'draw':function(){
this['centerX']=ig['system']['width']/0x2,this['centerY']=ig['system']['height']-this['size']['y']*this['scaleY']/0x2-0xa,ig['responsive']['drawScaledImage'](this['image'],this['centerX'],this['centerY'],this['scaleX'],this['scaleY'],0.5,0.5);

},'lerp':function(_0x58ed5c,_0x5840cd,_0x450c60){
return(0x1-_0x450c60)*_0x58ed5c+_0x450c60*_0x5840cd;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-pause')['requires']('game.entities.buttons.button-animated')['defines'](function(){
EntityButtonPause=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/pause-btn.png',0x32,0x37),'size':{
'x':0x32,'y':0x37
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x429618,_0x4cb0f6,_0x3563be){
this['parent'](_0x429618,_0x4cb0f6,_0x3563be),this['zIndex']=0x1f4,this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){

},'clicking':function(){
this['parent']();

},'released':function(){
this['parent'](),this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0;
for(var _0x1a66b0=0x0;
_0x1a66b0<ig['game']['getEntitiesByType'](EntitySmallCookie)['length'];
_0x1a66b0++)ig['game']['getEntitiesByType'](EntitySmallCookie)[_0x1a66b0]['pauseTweens']();
ig['game']['gameController']['showPausePanel']();

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonOK'));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.utility')['requires']('impact.entity')['defines'](function(){
EntityUtility=ig['Entity']['extend']({
'isPortrait':!0x1,'init':function(_0x352f78,_0x592479,_0x5d386c){
this['parent'](_0x352f78,_0x592479,_0x5d386c),ig['game']['utility']=this;

},'update':function(){
this['parent']();

},'setScaleTween':function(_0x7dea6b,_0x284b2d,_0x2dc154,_0x6c4d3f,_0xeab2ed){
_0x284b2d=_0x7dea6b['tween']({
'scale':{
'x':_0x284b2d,'y':_0x2dc154
}
},_0x6c4d3f,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x7dea6b),'onComplete':function(){
this['tempTween']=null,0x0==this['scale']['x']&&0x0==this['scale']['y']&&this['kill']();

}['bind'](_0x7dea6b),'delay':_0xeab2ed,'easing':ig['Tween']['Easing']['Back']['EaseOut']
}),_0x284b2d['start'](),_0x7dea6b['tempTween']=_0x284b2d;

},'setMoveTween':function(_0x43ac4c,_0x4a35c5,_0x2f681f,_0x1a9735,_0x34125a,_0x2f538e){
null==_0x2f538e&&(_0x2f538e=ig['Tween']['Easing']['Back']['EaseOut']),_0x43ac4c['tween']({
'anchoredPositionX':_0x4a35c5,'anchoredPositionY':_0x2f681f
},_0x1a9735,{
'delay':_0x34125a,'easing':_0x2f538e
})['start']();

},'setFadeTween':function(_0x174375,_0x4abbc9,_0x4086b8,_0x199a0a,_0xbf7367){
null==_0xbf7367&&(_0xbf7367=ig['Tween']['Easing']['Back']['EaseOut']),_0x174375['tween']({
'alpha':_0x4abbc9
},_0x4086b8,{
'delay':_0x199a0a,'easing':_0xbf7367,'onComplete':function(){
_0x174375['kill']();

}['bind'](this)
})['start']();

},'setFadeHide':function(_0x23436d,_0x4f6231,_0x5e1383,_0x2a440f,_0xac3e5c){
null==_0xac3e5c&&(_0xac3e5c=ig['Tween']['Easing']['Exponential']['EaseInOut']),_0x23436d['tween']({
'alpha':_0x4f6231
},_0x5e1383,{
'delay':_0x2a440f,'easing':_0xac3e5c,'onComplete':function(){
_0x23436d['hide']();

}['bind'](this)
})['start']();

},'sentenceCase':function(_0x342b7c){
_0x342b7c=_0x342b7c['toLowerCase']()['split']('\x20');
for(var _0x2beb4a=0x0;
_0x2beb4a<_0x342b7c['length'];
_0x2beb4a++)_0x342b7c[_0x2beb4a]=_0x342b7c[_0x2beb4a][0x0]['toUpperCase']()+_0x342b7c[_0x2beb4a]['slice'](0x1);
return _0x342b7c['join']('\x20');

},'clampNumber':function(_0x1dcb12,_0x140b4e,_0x45ae24){
return _0x1dcb12<=_0x140b4e?_0x140b4e:_0x1dcb12>=_0x45ae24?_0x45ae24:_0x1dcb12;

},'getInString':function(_0x69359c){
if(0x0>=_0x69359c)return _0x69359c;
return powExp=exp=this['exponentLookup'](_0x69359c),0x0!=exp%0x3&&(powExp-=powExp%0x3),significant=(_0x69359c/Math['pow'](0xa,powExp))['toFixed'](0x2)['replace'](/\.?0+$/,''),annot=this['cookiesAnnotation'](exp),significant+annot;

},'exponentLookup':function(_0x4a1f4f){
return Math['floor'](Math['log'](_0x4a1f4f)/Math['log'](0xa));

},'cookiesAnnotation':function(_0x503cf6){
var _0x53e14a=['\x20','K','M','B','T'];
if(0x0>_0x503cf6)return _0x53e14a[0x0];
order=Math['floor'](_0x503cf6/0x3);
if(0x5>order)return _0x53e14a[order];
return startLeft=0x41,startRight=0x61,leftChar=startLeft+(order-0x5)/0x1a,rightChar=startRight+(order-0x5)%0x1a,String['fromCharCode'](leftChar)+String['fromCharCode'](rightChar);

},'getPriceFromExp':function(_0x5d7d86,_0x13b859){
return 0x0>=_0x13b859?_0x5d7d86:_0x5d7d86*Math['pow'](0xa,_0x13b859);

},'lerp':function(_0x9913b9,_0x1f40d5,_0x26c654){
return(0x1-_0x26c654)*_0x9913b9+_0x26c654*_0x1f40d5;

},'getStringTime':function(_0x5ced61){
return text=Math['floor'](_0x5ced61/0xe10)+'\x20'+_STRINGS['Game']['Hour']+'\x20'+Math['floor'](_0x5ced61%0xe10/0x3c)+'\x20'+_STRINGS['Game']['Minute']+'\x20'+Math['floor'](_0x5ced61%0x3c)+'\x20'+_STRINGS['Game']['Second'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.cookie')['requires']('impact.entity','game.entities.games.utility')['defines'](function(){
EntityCookie=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'zIndex':0x1f4,'score':0x1,'initScaleX':1.3,'initScaleY':1.3,'centeredScale':!0x0,'size':new Vector2(0xc8,0xc8),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/big-cookie.png',0xc8,0xc8),'init':function(_0xa89f30,_0x41a277,_0x5b5e98){
this['parent'](_0xa89f30,_0x41a277,_0x5b5e98),this['addAnim']('idle',0x1,[0x0]),this['setScale'](this['initScaleX'],this['initScaleY']);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'clicked':function(){
if(this['isEnabled']&&(!ig['game']['gameController']||!ig['game']['gameController']['isPaused']))ig['game']['utility']['setScaleTween'](this,0.9*this['initScaleX'],0.9*this['initScaleY'],0.1,0x0),ig['game']['utility']['setScaleTween'](this,this['initScaleX'],this['initScaleY'],0.1,0.1),ig['game']['gameController']['onCookieClicked'](),ig['soundHandler']['sfxPlayer']['play']('cookie');

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('impact.entity-pool')['requires']('impact.game')['defines'](function(){
ig['EntityPool']={
'pools':{

},'mixin':{
'staticInstantiate':function(_0x147c9c,_0x53e72e,_0x3fd0f8){
return ig['EntityPool']['getFromPool'](this['classId'],_0x147c9c,_0x53e72e,_0x3fd0f8);

},'erase':function(){
ig['EntityPool']['putInPool'](this);

}
},'enableFor':function(_0x518bdb){
_0x518bdb['inject'](this['mixin']);

},'getFromPool':function(_0x240ab7,_0x3d379b,_0x42de75,_0x4b5568){
_0x240ab7=this['pools'][_0x240ab7];
if(!_0x240ab7||!_0x240ab7['length'])return null;
return _0x240ab7=_0x240ab7['pop'](),_0x240ab7['reset'](_0x3d379b,_0x42de75,_0x4b5568),_0x240ab7;

},'putInPool':function(_0x3a750d){
this['pools'][_0x3a750d['classId']]?this['pools'][_0x3a750d['classId']]['push'](_0x3a750d):this['pools'][_0x3a750d['classId']]=[_0x3a750d];

},'drainPool':function(_0x23838f){
delete this['pools'][_0x23838f];

},'drainAllPools':function(){
this['pools']={

};

}
},ig['Game']['inject']({
'loadLevel':function(_0x352928){
ig['EntityPool']['drainAllPools'](),this['parent'](_0x352928);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.score-fx')['requires']('impact.entity-pool')['defines'](function(){
EntityScoreFX=EntityText['extend']({
'type':ig['Entity']['TYPE']['NONE'],'zIndex':0x1388,'centeredScale':!0x0,'fontStyle':'jellee-roman','fontSize':0x32,'text':'0','name':'fx','alpha':0x1,'zIndex':0x1f5,'init':function(_0x51bcd2,_0x45ab85,_0x2adf26){
this['parent'](_0x51bcd2,_0x45ab85,_0x2adf26),this['alpha']=0x1,this['fontColor']='#ffe181',this['zIndex']=0x1f5,ig['game']['sortEntitiesDeferred']();

},'showFX':function(_0x38840e,_0x1fe297){
this['fontSize']=null==_0x1fe297?0x28:_0x1fe297,this['text']='+'+_0x38840e,yOffset=ig['system']['height']-ig['system']['height']/0x2-0x118,this['setAnchoredPosition'](Math['floor'](0xc8*Math['random']()-0x64),Math['floor'](0xc8*Math['random']()-0x64),'center-middle'),this['zIndex']=0x1f5,ig['game']['utility']['setMoveTween'](this,this['anchoredPositionX'],this['anchoredPositionY']-yOffset,0x1,0x0,ig['Tween']['Easing']['Exponential']['EaseInOut']),ig['game']['utility']['setFadeTween'](this,0.1,0x1,0x0,ig['Tween']['Easing']['Exponential']['EaseInOut']);

},'showGoldenFX':function(_0x2650dc,_0x183cd6,_0x9c1bae){
this['fontSize']=0x3c,this['setAnchoredPosition'](_0x183cd6,_0x9c1bae,'center-middle'),this['text']='+'+_0x2650dc,ig['game']['utility']['setMoveTween'](this,this['anchoredPositionX'],this['anchoredPositionY']-0xfa,0x1,0x0,ig['Tween']['Easing']['Exponential']['EaseInOut']),ig['game']['utility']['setFadeTween'](this,0.1,0x1,0x0,ig['Tween']['Easing']['Exponential']['EaseInOut']);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'removeFX':function(){
console['log']('Kill\x20text\x20fx'),this['kill']();

}
}),ig['EntityPool']['enableFor'](EntityScoreFX);

}),ig['baked']=!0x0,ig['module']('game.entities.games.combo-bar')['requires']('impact.entity')['defines'](function(){
EntityComboBar=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'zIndex':0x3e9,'size':new Vector2(0x1e4,0x12),'image':new ig['Image']('media/graphics/sprites/game/combo-bar.png'),'percentage':0x1,'init':function(_0x43fc9d,_0x39ee34,_0x272434){
this['parent'](_0x43fc9d,_0x39ee34,_0x272434);

},'draw':function(){
this['parent'](),this['image']['draw'](this['pos']['x'],this['pos']['y'],0x0,0x0,this['size']['x']*this['percentage'],this['size']['y']);

},'updatePercentage':function(_0x6ad5a4){
this['percentage']=_0x6ad5a4,0.001>=this['percentage']&&(this['percentage']=0.001);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.combo-frame')['requires']('impact.entity')['defines'](function(){
EntityComboFrame=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'zIndex':0x3e8,'size':new Vector2(0x1e4,0x12),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/combo-frame.png',0x1e4,0x12),'init':function(_0xc4c793,_0x1e2081,_0x512ffa){
this['parent'](_0xc4c793,_0x1e2081,_0x512ffa),this['addAnim']('idle',0x1,[0x0]),this['setScale'](0x1,1.3);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.button-shop')['requires']('game.entities.buttons.button-animated','game.entities.text')['defines'](function(){
EntityButtonShop=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'zIndex':0x3e8,'index':0x0,'panelParent':null,'locked':!0x1,'size':new Vector2(0x47,0x1b),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/shop-buy-btn.png',0x47,0x1b),'init':function(_0x122870,_0x46e307,_0x50129f){
this['parent'](_0x122870,_0x46e307,_0x50129f),this['addAnim']('idle',0x1,[0x0]);

},'setParent':function(_0xf9c63b,_0x2f51a5){
this['panelParent']=_0xf9c63b,this['locked']=_0x2f51a5,this['renderButtonView']();

},'renderButtonView':function(){
this['currentAnim']['alpha']=ig['game']['sessionData']['cookies']>=this['panelParent']['currentPrice']?0x1:0.5;

},'clicked':function(){

},'clicking':function(){
this['isEnabled']&&(!this['locked']||ig['game']['sessionData']['cookies']>=this['panelParent']['currentPrice'])&&this['parent']();

},'released':function(){
if(this['isEnabled']&&(!this['locked']||ig['game']['sessionData']['cookies']>=this['panelParent']['currentPrice']))this['parent'](),this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,this['panelParent']['onBuyClicked']();

}['bind'](this),0x64);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.bg.item-panel')['requires']('impact.entity')['defines'](function(){
EntityItemPanel=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x277,0x1f7),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/item-panel.png',0x277,0x1f7),'centeredScale':!0x0,'center':null,'fillScale':null,'init':function(_0x8a8f77,_0x225386,_0x1c0115){
this['parent'](_0x8a8f77,_0x225386,_0x1c0115),this['addAnim']('idle',0x1,[0x0]),this['setScale'](0.8,0x1),this['setAnchoredPosition'](-315.5,-251.5,'center-middle');

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.shop-image')['requires']('impact.entity')['defines'](function(){
EntityShopImage=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'size':new Vector2(0x118,0xbe),'init':function(_0x420f24,_0x3586da,_0x508a5a){
this['parent'](_0x420f24,_0x3586da,_0x508a5a);

},'setImage':function(_0x57c5d9){
this['animSheet']=new ig['AnimationSheet']('media/graphics/sprites/game/icon-'+_0x57c5d9+'.png',0x118,0xbe),this['addAnim']('idle',0x1,[0x0]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.item-count-box')['requires']('impact.entity')['defines'](function(){
EntityItemCountBox=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'zIndex':0x44c,'size':new Vector2(0x32,0x32),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/item-count.png',0x32,0x32),'init':function(_0x29c9c5,_0x23b325,_0x10ad79){
this['parent'](_0x29c9c5,_0x23b325,_0x10ad79),this['addAnim']('idle',0x1,[0x0]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.shop-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.popup-controller','game.entities.bg.item-panel','game.entities.bg.shadow','game.entities.text','game.entities.buttons.button-close','game.entities.games.shop-image','game.entities.games.item-count-box')['defines'](function(){
EntityShopController=EntityPopupController['extend']({
'titleText':null,'itemImage':null,'buildingClass':null,'countBox':null,'numberOwnedText':null,'descLine1Text':null,'descLine2Text':null,'descLine3Text':null,'multiplierText':null,'mulitplierNextText':null,'multiplierReqText':null,'init':function(_0x234067,_0x47d415,_0x44dc1f){
this['parent'](_0x234067,_0x47d415,_0x44dc1f),this['spawnEntity'](EntityShadow,0x0,0x0,{

}),this['panel']=this['spawnEntity'](EntityItemPanel,0.5*ig['system']['width']-0x9c,0.5*ig['system']['height']-0xb6,{

}),this['titleText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x28,'fontColor':'#fff','text':'0'
}),this['descLine1Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x12,'fontColor':'#c57646','text':'Test'
}),this['descLine2Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x1e,'fontColor':'#744c47','text':'Test'
}),this['descLine3Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x11,'fontColor':'#c57646','text':'Test'
}),this['multiplierText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x12,'fontColor':'#c57646','text':'Test'
}),this['mulitplierNextText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x12,'fontColor':'#c57646','text':'Test'
}),this['multiplierReqText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x12,'fontColor':'#c57646','text':'Test'
}),this['itemImage']=this['spawnEntity'](EntityShopImage,0.5*ig['system']['width']-0x9c,0.5*ig['system']['height']-0xb6,{

}),this['closeBtn']=this['spawnEntity'](EntityButtonClose,0.5*ig['system']['width']-0x1a,0.5*ig['system']['height']+0x64,{

}),this['closeBtn']['setParent'](this),this['countBox']=this['spawnEntity'](EntityItemCountBox,0.5*ig['system']['width']-0x1a,0.5*ig['system']['height']+0x64,{

}),this['numberOwnedText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x19,'text':'OWNED'
}),this['closeBtn']['setAnchoredPosition'](0xf2-this['closeBtn']['size']['x']/0x2,-0xe6-this['closeBtn']['size']['y']/0x2,'center-middle'),this['titleText']['setAnchoredPosition'](0x0,-0xe1,'center-middle'),this['itemImage']['setAnchoredPosition'](-0x8c,-0xa5,'center-middle'),this['countBox']['setAnchoredPosition'](-0xbe-this['countBox']['size']['x']/0x2,-0x87-this['countBox']['size']['y']/0x2,'center-middle'),this['numberOwnedText']['setAnchoredPosition'](this['countBox']['anchoredPositionX']+this['countBox']['size']['x']/0x2,this['countBox']['anchoredPositionY'],'center-middle'),this['descLine1Text']['setAnchoredPosition'](0x0,0xa,'center-middle'),this['descLine2Text']['setAnchoredPosition'](0x0,this['descLine1Text']['anchoredPositionY']+0xa+this['descLine2Text']['fontSize'],'center-middle'),this['descLine3Text']['setAnchoredPosition'](0x0,this['descLine2Text']['anchoredPositionY']+0xa+this['descLine3Text']['fontSize'],'center-middle'),this['multiplierText']['setAnchoredPosition'](0x0,this['descLine3Text']['anchoredPositionY']+0xa+this['multiplierText']['fontSize'],'center-middle'),this['mulitplierNextText']['setAnchoredPosition'](0x0,this['multiplierText']['anchoredPositionY']+0x1e+this['mulitplierNextText']['fontSize'],'center-middle'),this['multiplierReqText']['setAnchoredPosition'](0x0,this['mulitplierNextText']['anchoredPositionY']+0xa+this['multiplierReqText']['fontSize'],'center-middle');

},'hidePanel':function(){
this['kill'](),ig['game']['gameController']['enabledButtons'](),this['buildingClass']['onCloseShop']();

},'setBuildingClass':function(_0x307f46){
this['buildingClass']=_0x307f46,this['numberOwnedText']['text']=ig['game']['sessionData']['numberOwned'][this['buildingClass']['buildingIndex']],this['changeTitle'](),this['setDesc'](),ig['game']['sessionData']['levelUpgrade'][this['buildingClass']['buildingIndex']]>=this['buildingClass']['upgradeData']['length']-0x1&&this['multiplierReqText']['kill']();

},'changeTitle':function(){
this['titleText']['text']=_STRINGS['Game']['ShopLabel']+'\x20'+_STRINGS['Game']['BuildingName'][this['buildingClass']['buildingIndex']]['toUpperCase'](),this['itemImage']['setImage'](_STRINGS['Game']['BuildingName'][this['buildingClass']['buildingIndex']]);

},'setDesc':function(){
this['descLine1Text']['text']=ig['game']['utility']['sentenceCase'](ig['game']['sessionData']['numberOwned'][this['buildingClass']['buildingIndex']]+'\x20'+_STRINGS['Game']['ShopLabel']+'\x20'+_STRINGS['Game']['BuildingName'][this['buildingClass']['buildingIndex']]+_STRINGS['Game']['Producing']),this['descLine2Text']['text']=ig['game']['utility']['getInString'](this['buildingClass']['getCPS'](),0x1)+'\x20'+_STRINGS['Game']['PerSecond']['toUpperCase'](),this['descLine3Text']['text']=_STRINGS['Game']['Each']['toUpperCase']()+this['buildingClass']['buildingData']['BaseCPS']+'\x20'+_STRINGS['Game']['PerSecond']['toUpperCase'](),this['multiplierText']['text']=_STRINGS['Game']['CurrentMultiplier']+'\x20'+this['buildingClass']['currentMultiplier'],this['mulitplierNextText']['text']=_STRINGS['Game']['NextLevel']+'\x20'+(ig['game']['sessionData']['levelUpgrade'][this['buildingClass']['buildingIndex']]+0x1),this['multiplierReqText']['text']=_STRINGS['Game']['Requirement']+'\x20'+this['buildingClass']['getUpgradeData']()['Req']+'\x20'+ig['game']['utility']['sentenceCase'](_STRINGS['Game']['ShopLabel']+'\x20'+_STRINGS['Game']['BuildingName'][this['buildingClass']['buildingIndex']]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.building')['requires']('impact.entity','game.entities.games.button-shop','game.entities.controllers.shop-controller','game.entities.text','game.entities.buttons.button-animated')['defines'](function(){
EntityBuilding=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'shopBtn':null,'buildingPriceTxt':null,'shopPanel':null,'itemCountBox':null,'itemCountText':null,'currentMultiplier':0x1,'buildingData':null,'upgradeData':null,'buildingIndex':0x0,'currentPrice':0x0,'buyMultiplier':0x1,'init':function(_0x806145,_0x346315,_0x1ac956){
this['parent'](_0x806145,_0x346315,_0x1ac956),this['zIndex']=0x2bc,this['shopBtn']=ig['game']['spawnEntity'](EntityButtonShop,ig['system']['width']+0x3c,0xa,{

}),this['buildingPriceTxt']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],-0x5,{
'fontStyle':'jellee-roman','fontSize':0x11,'text':'0'
}),this['itemCountText']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x12,'fontColor':'#ed9847','textAlign':'left','outline':!0x0,'outlineColor':'#744c47','text':0x0
});

},'setResponsive':function(){
this['setInitScale'](1.3,1.3),this['shopBtn']['setAnchoredPosition'](this['anchoredPositionX'],-0x3c,'bottom-center'),this['shopBtn']['setInitScale'](1.3,1.3),this['buildingPriceTxt']['setAnchoredPosition'](this['anchoredPositionX']+this['shopBtn']['size']['x']/0x2,-0x4b,'bottom-center'),this['itemCountText']['setAnchoredPosition'](this['anchoredPositionX']-0x5,this['anchoredPositionY']-0x14,'bottom-center');

},'onShopClicked':function(){
this['shopPanel']=ig['game']['spawnEntity'](EntityShopController,0x0,0x0,{

}),ig['game']['gameController']['disableButtons'](),this['shopPanel']['setBuildingClass'](this);

},'hideShopPanel':function(){
this['shopPanel']&&(this['shopPanel']['kill'](),this['shopPanel']=null);

},'updateNumberOwned':function(){
ig['game']['sessionData']['numberOwned'][this['buildingIndex']]+=this['buyMultiplier'],ig['game']['gameController']['addScore'](-this['currentPrice']),this['itemCountText']['text']=ig['game']['utility']['getInString'](ig['game']['sessionData']['numberOwned'][this['buildingIndex']],0x0),ig['game']['gameController']['updatePerSecond'](),ig['game']['gameController']['buyMultiplierBtn']['refreshMultiplier'](),this['checkUpgrade']();

},'getBasePrice':function(){
return ig['game']['utility']['clampNumber'](this['buildingData']['BaseCost']*Math['pow'](1.1,ig['game']['sessionData']['numberOwned'][this['buildingIndex']]),0x9,Number['MAX_VALUE']);

},'getCumulativePrice':function(_0x37754d){
_0x37754d=Math['pow'](1.15,_0x37754d+ig['game']['sessionData']['numberOwned'][this['buildingIndex']]);
var _0x43154c=Math['pow'](1.15,ig['game']['sessionData']['numberOwned'][this['buildingIndex']]);
return ig['game']['utility']['clampNumber'](this['buildingData']['BaseCost']*(_0x37754d-_0x43154c)/0.15);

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

},'updateBuyMultiplier':function(_0x515929){
-0x1==_0x515929&&(_0x515929=ig['game']['sessionData']['cookies']*(1.15-0x1)/(this['buildingData']['BaseCost']*Math['pow'](1.15,ig['game']['sessionData']['numberOwned'][this['buildingIndex']]))+0x1,_0x515929=Math['floor'](Math['log'](_0x515929)/Math['log'](0xa)/(Math['log'](1.15)/Math['log'](0xa))),0x0>=_0x515929&&(_0x515929=0x1)),this['buyMultiplier']=_0x515929,this['currentPrice']=this['getCumulativePrice'](_0x515929),this['buildingPriceTxt']['text']=ig['game']['utility']['getInString'](this['currentPrice'],0x0),this['shopBtn']['renderButtonView']();

},'upgradeBuilding':function(){
ig['game']['sessionData']['levelUpgrade'][this['buildingIndex']]+=0x1,this['calculateMultiplier'](),ig['game']['gameController']['updatePerSecond'](),ig['game']['gameController']['upgradeMaxBuyMultiplier'](),this['checkUpgrade']();

},'clicked':function(){

},'clicking':function(){
this['parent']();

},'released':function(){
this['parent'](),this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,this['onShopClicked']();

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonOK'));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.building-tapper')['requires']('game.entities.games.building')['defines'](function(){
EntityBuildingTapper=EntityBuilding['extend']({
'size':new Vector2(0x47,0x4a),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/shop-tapper.png',0x47,0x4a),'previousOwned':0x0,'init':function(_0x5bb1a0,_0x356bd9,_0x16ab72){
this['parent'](_0x5bb1a0,_0x356bd9,_0x16ab72),this['buildingIndex']=0x0,this['addAnim']('idle',0x1,[0x0]),this['buildingData']=ig['buildingdb']['Building0'],this['upgradeData']=ig['upgradedb']['Building0'],this['shopBtn']['setParent'](this,!0x0),this['setAnchoredPosition'](-0xd2-this['size']['x']/0x2,-0x96,'bottom-center'),this['setResponsive'](),this['itemCountText']['text']=ig['game']['sessionData']['numberOwned'][this['buildingIndex']],this['calculateMultiplier'](),this['checkUpgrade']();

},'onBuyClicked':function(){
this['parent'](),this['showtapperFX']();

},'showtapperFX':function(){
ig['game']['gameController']['addTapper'](this['previousOwned']),this['previousOwned']=ig['game']['sessionData']['numberOwned'][this['buildingIndex']];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.building-grandma')['requires']('game.entities.games.building')['defines'](function(){
EntityBuildingGrandma=EntityBuilding['extend']({
'size':new Vector2(0x47,0x4a),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/shop-grandma.png',0x47,0x4a),'init':function(_0x19b183,_0x535bc9,_0x2a3fa4){
this['parent'](_0x19b183,_0x535bc9,_0x2a3fa4),this['buildingIndex']=0x1,this['addAnim']('idle',0x1,[0x0]),this['buildingData']=ig['buildingdb']['Building1'],this['upgradeData']=ig['upgradedb']['Building1'],this['shopBtn']['setParent'](this,!0x0),this['setAnchoredPosition'](-0x69-this['size']['x']/0x2,-0x96,'bottom-center'),this['setResponsive'](),this['itemCountText']['text']=ig['game']['sessionData']['numberOwned'][this['buildingIndex']],this['calculateMultiplier'](),this['checkUpgrade']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.building-farm')['requires']('game.entities.games.building')['defines'](function(){
EntityBuildingFarm=EntityBuilding['extend']({
'size':new Vector2(0x47,0x4a),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/shop-farm.png',0x47,0x4a),'init':function(_0x49451f,_0xbe8894,_0x20b12c){
this['parent'](_0x49451f,_0xbe8894,_0x20b12c),this['buildingIndex']=0x2,this['addAnim']('idle',0x1,[0x0]),this['buildingData']=ig['buildingdb']['Building2'],this['upgradeData']=ig['upgradedb']['Building2'],this['shopBtn']['setParent'](this,!0x0),this['setAnchoredPosition'](-(this['size']['x']/0x2),-0x96,'bottom-center'),this['setResponsive'](),this['itemCountText']['text']=ig['game']['sessionData']['numberOwned'][this['buildingIndex']],this['calculateMultiplier'](),this['checkUpgrade']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.building-factory')['requires']('game.entities.games.building')['defines'](function(){
EntityBuildingFactory=EntityBuilding['extend']({
'size':new Vector2(0x47,0x4a),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/shop-factory.png',0x47,0x4a),'init':function(_0x482c77,_0x15eac5,_0x27a4fc){
this['parent'](_0x482c77,_0x15eac5,_0x27a4fc),this['buildingIndex']=0x4,this['addAnim']('idle',0x1,[0x0]),this['buildingData']=ig['buildingdb']['Building4'],this['upgradeData']=ig['upgradedb']['Building4'],this['shopBtn']['setParent'](this,!0x0),this['setAnchoredPosition'](0xd2-this['size']['x']/0x2,-0x96,'bottom-center'),this['setResponsive'](),this['itemCountText']['text']=ig['game']['sessionData']['numberOwned'][this['buildingIndex']],this['calculateMultiplier'](),this['checkUpgrade']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.building-bakery')['requires']('game.entities.games.building')['defines'](function(){
EntityBuildingBakery=EntityBuilding['extend']({
'size':new Vector2(0x47,0x4a),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/shop-bakery.png',0x47,0x4a),'centeredScale':!0x0,'init':function(_0xac7e1,_0x1e19ea,_0x4b1e7c){
this['buildingIndex']=0x3,this['buildingData']=ig['buildingdb']['Building3'],this['upgradeData']=ig['upgradedb']['Building3'],this['parent'](_0xac7e1,_0x1e19ea,_0x4b1e7c),this['addAnim']('idle',0x1,[0x0]),this['shopBtn']['setParent'](this,!0x0),this['setAnchoredPosition'](0x69-this['size']['x']/0x2,-0x96,'bottom-center'),this['setResponsive'](),this['itemCountText']['text']=ig['game']['sessionData']['numberOwned'][this['buildingIndex']],this['calculateMultiplier'](),this['checkUpgrade']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.finger-icon')['requires']('impact.entity')['defines'](function(){
EntityFingerIcon=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x10,0x18),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/floating-tap.png',0x10,0x18),'init':function(_0xb16f88,_0x4f4cc1,_0x2146df){
this['parent'](_0xb16f88,_0x4f4cc1,_0x2146df),this['addAnim']('idle',0x1,[0x0]),this['zIndex']=0x1f6;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.tapper-fx')['requires']('impact.entity','game.entities.games.finger-icon')['defines'](function(){
EntityTapperFX=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'tapperArray':[],'currentAngle':0x0,'timeAnimate':0x0,'currentIndex':0x0,'yOffset':0x87,'xOffset':0x87,'init':function(_0x16d876,_0x387464,_0x221070){
this['parent'](_0x16d876,_0x387464,_0x221070);

},'addTapper':function(_0x32ead1){
var _0x270e9d=this['tapperArray']['length'];
_0x32ead1>0x24-_0x270e9d&&(_0x32ead1=0x24-_0x270e9d);
for(i=0x0;
i<_0x32ead1;
i++)_0x270e9d=ig['game']['spawnEntity'](EntityFingerIcon,0.5*ig['system']['width']-0x91,0.5*ig['system']['height']-0x91),this['tapperArray']['push'](_0x270e9d);
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent'](),ig['game']['gameController']['isPaused']||(this['currentAngle']+=0.1,this['moveTapper']());

},'moveTapper':function(){
length=this['tapperArray']['length'];
for(i=0x0;
i<length;
i++)angle=this['currentAngle']+0xa*i,i==this['currentIndex']?(xPos=this['xOffset']*Math['cos'](angle*Math['PI']/0xb4),yPos=this['yOffset']*Math['sin'](angle*Math['PI']/0xb4)):(xPos=0x91*Math['cos'](angle*Math['PI']/0xb4),yPos=0x91*Math['sin'](angle*Math['PI']/0xb4)),this['tapperArray'][i]['setAnchoredPosition'](xPos-0x8,yPos-0xc,'center-middle'),this['tapperArray'][i]['currentAnim']['angle']=(angle-0x5a)*Math['PI']/0xb4;
this['timeAnimate']+=ig['system']['tick'],0x1<=this['timeAnimate']&&(this['timeAnimate']=0x0,0x0<this['tapperArray']['length']&&(this['tweenOffset'](),this['currentIndex']+=0x1,this['currentIndex']>=this['tapperArray']['length']&&(this['currentIndex']=0x0)));

},'tweenOffset':function(){
this['tween']({
'xOffset':0x87,'yOffset':0x87
},0.5,{
'delay':0x0,'easing':ig['Tween']['Easing']['Exponential']['EaseInOut']
})['start'](),this['tween']({
'xOffset':0x91,'yOffset':0x91
},0.5,{
'delay':0.5,'easing':ig['Tween']['Easing']['Exponential']['EaseInOut']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.small-cookie')['requires']('impact.entity','impact.entity-pool')['defines'](function(){
EntitySmallCookie=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x64,0x64),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/small-cookie.png',0x64,0x64),'alpha':0x1,'visible':!0x1,'init':function(_0x3f1441,_0x40f388,_0x37dbaa){
this['parent'](_0x3f1441,_0x40f388,_0x37dbaa),this['addAnim']('idle',0x1,[0x0]),this['setScale'](0.75,0.75),this['zIndex']=0x12c;

},'setAlpha':function(_0x20e2fe){
this['alpha']=_0x20e2fe,this['setAnchoredPosition'](Math['random']()*ig['system']['width']-ig['system']['width']/0x2-0x32,-0x64,'top-center'),_0x20e2fe=0x4b0*Math['random']()+0x190,ig['game']['utility']['setMoveTween'](this,this['anchoredPositionX'],this['anchoredPositionY']+_0x20e2fe,0xa,0x0,ig['Tween']['Easing']['Linear']['EaseNone']),ig['game']['utility']['setFadeHide'](this,0.01,0xa,0x0,ig['Tween']['Easing']['Exponential']['EaseInOut']),this['visible']=!0x0;

},'setGift':function(_0x48bfb4,_0xa5b6c8){
this['alpha']=0x1,this['setAnchoredPosition'](_0x48bfb4,_0xa5b6c8,'center-middle');
var _0x58baec=ig['system']['width']-this['anchoredPositionX'],_0x143b8d=ig['system']['height']-this['anchoredPositionY'],_0x58baec=Math['sqrt'](_0x58baec*_0x58baec+_0x143b8d*_0x143b8d),_0x143b8d=0x168*Math['random']();
xPos=_0x58baec*Math['cos'](_0x143b8d*Math['PI']/0xb4),yPos=_0x58baec*Math['sin'](_0x143b8d*Math['PI']/0xb4),ig['game']['utility']['setMoveTween'](this,xPos,yPos,0x5,0x0),ig['game']['utility']['setFadeHide'](this,0.01,0x2,0x0,ig['Tween']['Easing']['Exponential']['EaseInOut']),this['visible']=!0x0;

},'draw':function(){
this['parent'](),this['currentAnim']['alpha']=this['alpha'];

},'hide':function(){
this['setAnchoredPosition'](0x0,-0xc8,'top-center'),this['visible']=!0x1;

}
}),ig['EntityPool']['enableFor'](EntitySmallCookie);

}),ig['baked']=!0x0,ig['module']('game.entities.games.cookie-fx')['requires']('impact.entity','game.entities.games.small-cookie')['defines'](function(){
EntityCookieFX=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'cookiesArray':[],'cookiesEffect':[],'generateTimeGap':0.1,'timeCount':0x0,'currentIndex':0x0,'init':function(_0x19b235,_0x443cf5,_0x47a98a){
this['parent'](_0x19b235,_0x443cf5,_0x47a98a),this['preWarmCookies']();

},'preWarmCookies':function(){
for(i=0x0;
0x64>i;
i++){
var _0x214aa8=ig['game']['spawnEntity'](EntitySmallCookie,-0x64,-0x64);
this['cookiesArray']['push'](_0x214aa8);

}
},'showCookies':function(_0x1b2ca5){
for(i=0x0;
i<_0x1b2ca5;
i++)this['cookiesEffect']['length']<this['cookiesArray']['length']&&this['cookiesEffect']['push'](0x0);

},'update':function(){
this['parent'](),!ig['game']['gameController']['inTutorial']&&!ig['game']['gameController']['isPaused']&&(this['timeCount']+=ig['system']['tick'],this['timeCount']>=this['generateTimeGap']&&(this['timeCount']=0x0,0x0<this['cookiesEffect']['length']&&(this['showCookie'](),this['cookiesEffect']['shift']())));

},'showCookie':function(){
this['cookiesArray'][this['currentIndex']]['visible']||(this['cookiesArray'][this['currentIndex']]['setAlpha'](0.5),this['currentIndex']++,this['currentIndex']>=this['cookiesArray']['length']&&(this['currentIndex']=0x0));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.golden-cookie')['requires']('impact.entity','game.entities.games.score-fx','game.entities.games.small-cookie')['defines'](function(){
EntityGoldenCookie=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0xc8,0xc8),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/golden-cookie.png',0xc8,0xc8),'centeredScale':!0x0,'smallCookieArray':[],'manager':null,'isMoving':!0x1,'duration':0xf,'currentDuration':0x0,'speed':0.75,'alpha':0x1,'currentAngle':0x0,'distance':0x0,'targetDistance':0x0,'angleMovement':0x0,'cookieMoveAngle':0x0,'changeTargetDuration':0x0,'goldenTimeMin':0x3c,'goldenTimeMax':0xb4,'init':function(_0x12ddbb,_0x34a0a5,_0xe1a3e8){
this['parent'](_0x12ddbb,_0x34a0a5,_0xe1a3e8),this['addAnim']('idle',0x1,[0x0]),this['setScale'](0.5,0.5),this['offset']['x']=0x32,this['offset']['y']=0x32,this['zIndex']=0x258,this['preWarmSmallCookies']();

},'moveCookie':function(_0x39735d){
this['hide'](),this['isEnabled']=!0x0,this['manager']=_0x39735d,this['currentDuration']=0x0,this['setNewPosition'](),this['isMoving']=!0x0,this['alpha']=0x1;

},'update':function(){
this['parent']();
if(!ig['game']['gameController']['inTutorial']&&!ig['game']['gameController']['isPaused']&&!(!0x1==this['isEnabled']||ig['game']['gameController']['buttonsDisabled'])&&this['isMoving'])this['currentDuration']+=ig['system']['tick'],this['cookieMoveAngle']+=this['angleMovement'],this['animateGoldenCookie'](),this['currentDuration']>=this['changeTargetDuration']&&(this['setNewPosition'](),ig['game']['gameController']['tutorialManager']['checkGoldenTutorial']()),this['currentDuration']>=this['duration']&&(this['isMoving']=!0x1,ig['game']['utility']['setFadeHide'](this,0x0,1.5,0x0));

},'animateGoldenCookie':function(){
this['distance']=ig['game']['utility']['lerp'](this['distance'],this['targetDistance'],this['speed']*ig['system']['tick']),xPos=this['distance']*Math['cos'](this['cookieMoveAngle']*Math['PI']/0xb4),yPos=this['distance']*Math['sin'](this['cookieMoveAngle']*Math['PI']/0xb4),this['setAnchoredPosition'](xPos-this['size']['x']/this['scale']['x']/0x2,yPos-this['size']['y']/this['scale']['y']/0x2,'center-middle'),0x32>=Math['abs'](this['distance']-this['targetDistance'])&&ig['game']['gameController']['tutorialManager']['checkGoldenTutorial']();

},'setNewPosition':function(){
var _0x521195=this['anchoredPositionX']+this['size']['x']/this['scale']['x']/0x2,_0x33863a=this['anchoredPositionY']+this['size']['y']/this['scale']['y']/0x2;
this['distance']=Math['sqrt'](_0x521195*_0x521195+_0x33863a*_0x33863a),this['targetDistance']=0x96*Math['random']()+0x64,this['angleMovement']=Math['random']()-0.5,this['changeTargetDuration']=Math['random']()*this['duration']-this['currentDuration']+this['currentDuration'];

},'getGiftScore':function(){
percentage=Math['floor'](0xf*Math['random']()+0xf),giftScore=percentage*ig['game']['gameController']['perSecond'],this['showEffect'](giftScore,percentage);

},'preWarmSmallCookies':function(){
for(i=0x0;
i<this['goldenTimeMax'];
i++){
var _0x274a57=ig['game']['spawnEntity'](EntitySmallCookie,-0x64,-0x64,{

});
this['smallCookieArray']['push'](_0x274a57);

}
},'showFX':function(_0x4db1a5,_0x82758c){
for(i=0x0;
i<_0x82758c;
i++)this['smallCookieArray'][i]['setGift'](this['anchoredPositionX'],this['anchoredPositionY']);
ig['game']['spawnEntity'](EntityScoreFX,0x0,0x0,{

})['showGoldenFX'](ig['game']['utility']['getInString'](_0x4db1a5,0x1),this['anchoredPositionX'],this['anchoredPositionY']);

},'clicked':function(){
this['isEnabled']&&(score=this['getGiftScore'](),ig['soundHandler']['sfxPlayer']['play']('crunch'));

},'showEffect':function(_0x2b9258,_0x39e5a2){
this['showFX'](_0x2b9258,_0x39e5a2),this['manager']['destroyGoldenCookie'](_0x2b9258);

},'clicking':function(){

},'released':function(){

},'hide':function(){
this['setAnchoredPosition'](-ig['system']['width']-0xc8,-ig['system']['height']-0xc8,'top-left'),this['currentAngle']=0x0,this['isMoving']=!0x1;

},'draw':function(){
this['parent'](),this['currentAnim']['alpha']=this['alpha'],this['currentAnim']['angle']=this['currentAngle'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.button-generic')['requires']('game.entities.buttons.button-animated')['defines'](function(){
EntityButtonGeneric=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'zIndex':0x3e8,'index':0x0,'panelParent':null,'size':new Vector2(0x97,0x33),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/generic-btn.png',0x97,0x33),'init':function(_0x3572fa,_0x4cf805,_0x23464){
this['parent'](_0x3572fa,_0x4cf805,_0x23464),this['addAnim']('idle',0x1,[0x0]);

},'setParent':function(_0x277733){
this['panelParent']=_0x277733;

},'clicked':function(){

},'clicking':function(){
this['parent']();

},'renderButtonView':function(){

},'released':function(){
this['parent'](),this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,this['panelParent']['onGenericBtnClick']();

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonOK'));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.offline-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.popup-controller','game.entities.bg.item-panel','game.entities.bg.shadow','game.entities.text','game.entities.games.button-generic')['defines'](function(){
EntityOfflineController=EntityPopupController['extend']({
'titleText':null,'okBtn':null,'okText':null,'descLine1Text':null,'timeText':null,'descLine2Text':null,'earningText':null,'earning':0x0,'timeGap':0x0,'init':function(_0xec4a31,_0x3321c5,_0x2242fa){
this['parent'](_0xec4a31,_0x3321c5,_0x2242fa),this['spawnEntity'](EntityShadow,0x0,0x0,{

})['zIndex']=0x2711,this['panel']=this['spawnEntity'](EntityItemPanel,0.5*ig['system']['width']-0x9c,0.5*ig['system']['height']-0xb6,{

}),this['panel']['zIndex']=0x2712,this['titleText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x28,'fontColor':'#fff','text':_STRINGS['Game']['Offline']
}),this['titleText']['zIndex']=0x2713,this['descLine1Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x14,'fontColor':'#c57646','text':'Test'
}),this['descLine1Text']['zIndex']=0x2713,this['timeText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x19,'fontColor':'#c57646','text':'Test'
}),this['timeText']['zIndex']=0x2713,this['descLine2Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x14,'fontColor':'#c57646','text':'Test'
}),this['descLine2Text']['zIndex']=0x2713,this['earningText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x2d,'fontColor':'#744c47','text':'Test'
}),this['earningText']['zIndex']=0x2713,this['okBtn']=this['spawnEntity'](EntityButtonGeneric,0.5*ig['system']['width']-0x1a,0.5*ig['system']['height']+0x1e,{

}),this['okBtn']['setParent'](this,0x1),this['okText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0xf,'fontColor':'#fff','text':_STRINGS['Game']['OkayBtn']
}),this['okBtn']['zIndex']=0x2713,this['okText']['zIndex']=0x2713,this['titleText']['setAnchoredPosition'](0x0,-0xe1,'center-middle'),this['okBtn']['setAnchoredPosition'](-(this['okBtn']['size']['x']/this['okBtn']['scale']['x']/0x2),0xa5,'center-middle'),this['okText']['setAnchoredPosition'](this['okBtn']['anchoredPositionX']+this['okBtn']['size']['x']/this['okBtn']['scale']['x']/0x2,this['okBtn']['anchoredPositionY']-2.5,'center-middle'),this['descLine1Text']['setAnchoredPosition'](0x0,-0x78,'center-middle'),this['timeText']['setAnchoredPosition'](0x0,-0x3c,'center-middle'),this['descLine2Text']['setAnchoredPosition'](0x0,0x14,'center-middle'),this['earningText']['setAnchoredPosition'](0x0,0x50,'center-middle');

},'update':function(){
this['parent']();

},'onGenericBtnClick':function(){
this['hidePanel']();

},'hidePanel':function(){
this['kill'](),ig['game']['gameController']['offlinePanel']=null,ig['game']['gameController']['enabledButtons']();

},'showEarning':function(_0x42274d,_0xb0b863){
this['timeGap']=_0xb0b863,this['earning']=_0x42274d,this['setDesc']();

},'setDesc':function(){
this['descLine1Text']['text']=_STRINGS['Game']['OfflineDesc'],this['timeText']['text']=ig['game']['utility']['getStringTime'](this['timeGap']),this['descLine2Text']['text']=_STRINGS['Game']['EarnedDesc'],this['earningText']['text']=ig['game']['utility']['getInString'](this['earning'],0x1)+'\x20'+_STRINGS['Game']['Score']['toUpperCase']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.buy-multiplier')['requires']('game.entities.buttons.button-animated','game.entities.text')['defines'](function(){
EntityBuyMultiplier=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'zIndex':0x3e8,'index':0x0,'panelParent':null,'multiplierArray':[0x1,0xa,0x64,-0x1],'multiplierText':['1x','10x','100x','MAX'],'indexMultiplier':0x0,'buttonText':null,'size':new Vector2(0x97,0x33),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/generic-btn.png',0x97,0x33),'init':function(_0x5e42fc,_0x91bd92,_0x5dfe7f){
this['zIndex']=0x258,this['parent'](_0x5e42fc,_0x91bd92,_0x5dfe7f),this['addAnim']('idle',0x1,[0x0]),this['buttonText']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],-0x5,{
'fontStyle':'jellee-roman','fontSize':0x14,'text':'BUY\x20MAX'
}),this['setAnchoredPosition'](0xbe-this['size']['x']/0x2,-0xf0,'bottom-center'),this['buttonText']['setAnchoredPosition'](this['anchoredPositionX']+this['size']['x']/0x2,this['anchoredPositionY'],'bottom-center'),this['refreshMultiplier']();

},'renderTextMultiplier':function(){
this['buttonText']['text']=_STRINGS['Game']['Buy']+'\x20'+this['multiplierText'][this['indexMultiplier']];

},'refreshMultiplier':function(){
ig['game']['gameController']['changeBuyMultiplier'](this['multiplierArray'][this['indexMultiplier']]),this['renderTextMultiplier']();

},'setParent':function(_0x488796){
this['panelParent']=_0x488796;

},'clicked':function(){

},'clicking':function(){
ig['game']['gameController']['isPaused']||this['parent']();

},'renderButtonView':function(){

},'released':function(){
ig['game']['gameController']['isPaused']||(this['parent'](),this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,this['indexMultiplier']+=0x1,this['indexMultiplier']>=this['multiplierArray']['length']&&(this['indexMultiplier']=0x0),this['refreshMultiplier']();

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonOK')));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.building-icon')['requires']('impact.entity')['defines'](function(){
EntityBuildingIcon=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'size':new Vector2(0x47,0x4a),'animSheetTapper':new ig['AnimationSheet']('media/graphics/sprites/game/shop-tapper.png',0x47,0x4a),'animSheetGrandma':new ig['AnimationSheet']('media/graphics/sprites/game/shop-grandma.png',0x47,0x4a),'animSheetFarm':new ig['AnimationSheet']('media/graphics/sprites/game/shop-farm.png',0x47,0x4a),'animSheetBakery':new ig['AnimationSheet']('media/graphics/sprites/game/shop-bakery.png',0x47,0x4a),'animSheetFactory':new ig['AnimationSheet']('media/graphics/sprites/game/shop-factory.png',0x47,0x4a),'init':function(_0x4b1879,_0x2bf1fd,_0x4a41e1){
this['parent'](_0x4b1879,_0x2bf1fd,_0x4a41e1);

},'setImage':function(_0x3e46f9){
'tapper'==_0x3e46f9?this['animSheet']=this['animSheetTapper']:'grandma'==_0x3e46f9?this['animSheet']=this['animSheetGrandma']:'farm'==_0x3e46f9?this['animSheet']=this['animSheetFarm']:'bakery'==_0x3e46f9?this['animSheet']=this['animSheetBakery']:'factory'==_0x3e46f9&&(this['animSheet']=this['animSheetFactory']),this['addAnim']('idle',0x1,[0x0]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.upgrade-item')['requires']('impact.entity','game.entities.games.button-shop','game.entities.text','game.entities.games.building-icon')['defines'](function(){
EntityUpgradeItem=EntityPopupController['extend']({
'centeredScale':!0x0,'size':new Vector2(0xeb,0x56),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/upgrade-box.png',0xeb,0x56),'buildingImage':null,'upgradeTitle':null,'upgradeTitle2':null,'buttonbuy':null,'buildingPriceTxt':null,'currentPrice':0x0,'upgrademanager':null,'buildingData':null,'animDuration':0.3,'currentIndex':0x0,'init':function(_0x362ddc,_0x5d735e,_0x38489f){
this['parent'](_0x362ddc,_0x5d735e,_0x38489f),this['addAnim']('idle',0x1,[0x0]),this['zIndex']=0x258,this['upgradeTitle']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x12c,{
'fontStyle':'jellee-roman','fontSize':0xd,'fontColor':'#c57646','textAlign':'left','text':'Grandma'
}),this['upgradeTitle']['zIndex']=0x25a,this['upgradeTitle2']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x12c,{
'fontStyle':'jellee-roman','fontSize':0xd,'fontColor':'#c57646','textAlign':'left','text':'Grandma'
}),this['upgradeTitle2']['zIndex']=0x25a,this['buildingImage']=this['spawnEntity'](EntityBuildingIcon,0.5*ig['system']['width']-0x9c,0.5*ig['system']['height']-0x12c,{

}),this['buildingImage']['zIndex']=0x25d,this['buttonbuy']=this['spawnEntity'](EntityButtonShop,0.5*ig['system']['width']-0x1a,0.5*ig['system']['height']+0x1e,{

}),this['buttonbuy']['setParent'](this,!0x1),this['buildingPriceTxt']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],-0x5,{
'fontStyle':'jellee-roman','fontSize':0x11,'text':'0'
}),this['buttonbuy']['zIndex']=0x25a,this['buildingPriceTxt']['zIndex']=0x25a,this['buttonbuy']['setInitScale'](1.3,1.3);

},'setData':function(_0x362be4,_0x23753b){
this['upgrademanager']=_0x362be4,this['buildingData']=_0x23753b;
var _0x37120b=this['buildingData']['getUpgradeData']()['Name']['split']('\x20');
this['upgradeTitle']['text']=ig['game']['utility']['sentenceCase'](_0x37120b[0x0]),this['upgradeTitle2']['text']=ig['game']['utility']['sentenceCase'](_0x37120b[0x1])+'\x20'+_0x37120b[0x2],this['buildingImage']['setImage'](_STRINGS['Game']['BuildingName'][this['buildingData']['buildingIndex']]),this['currentPrice']=this['buildingData']['getPriceUpgrade'](),this['buildingPriceTxt']['text']=ig['game']['utility']['getInString'](this['currentPrice'],0x0),this['buttonbuy']['renderButtonView']();

},'setPosition':function(_0x317208,_0x1229a8){
this['currentIndex']=_0x317208,this['setAnchoredPosition'](-this['size']['x'],(this['size']['y']+0xa)*_0x317208+_0x1229a8,'top-left'),this['upgradeTitle']['setAnchoredPosition'](this['anchoredPositionX']+this['size']['x']/0x2-0x12,this['anchoredPositionY']-0xc,'top-left'),this['upgradeTitle2']['setAnchoredPosition'](this['anchoredPositionX']+this['size']['x']/0x2-0x12,this['anchoredPositionY']+0x5,'top-left'),this['buildingImage']['setAnchoredPosition'](this['anchoredPositionX']+0xf,this['anchoredPositionY']+0x5,'top-left'),this['buttonbuy']['setAnchoredPosition'](this['anchoredPositionX']+this['size']['x']/0x2-0xa,this['anchoredPositionY']+0x2d,'top-left'),this['buildingPriceTxt']['setAnchoredPosition'](this['buttonbuy']['anchoredPositionX']+this['buttonbuy']['size']['x']/this['buttonbuy']['scale']['x']/0x2+0xa,this['buttonbuy']['anchoredPositionY']-0xc,'top-left'),this['showAnim']();

},'onBuyClicked':function(){
this['upgrademanager']['onShowUpgradePanel'](this['currentIndex']),ig['soundHandler']['sfxPlayer']['play']('buttonOK');

},'onUpgradeAnimation':function(){
this['hideAnim'](),setTimeout(function(){
this['upgrademanager']['onRemoveItem'](this['currentIndex']);

}['bind'](this),0x3e8*this['animDuration']);

},'hideAnim':function(){
ig['game']['utility']['setMoveTween'](this,this['anchoredPositionX']-this['size']['x'],this['anchoredPositionY'],this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseOut']),ig['game']['utility']['setMoveTween'](this['upgradeTitle'],this['upgradeTitle']['anchoredPositionX']-this['size']['x'],this['upgradeTitle']['anchoredPositionY'],this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseOut']),ig['game']['utility']['setMoveTween'](this['upgradeTitle2'],this['upgradeTitle2']['anchoredPositionX']-this['size']['x'],this['upgradeTitle2']['anchoredPositionY'],this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseOut']),ig['game']['utility']['setMoveTween'](this['buildingImage'],this['buildingImage']['anchoredPositionX']-this['size']['x'],this['buildingImage']['anchoredPositionY'],this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseOut']),ig['game']['utility']['setMoveTween'](this['buttonbuy'],this['buttonbuy']['anchoredPositionX']-this['size']['x'],this['buttonbuy']['anchoredPositionY'],this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseOut']),ig['game']['utility']['setMoveTween'](this['buildingPriceTxt'],this['buildingPriceTxt']['anchoredPositionX']-this['size']['x'],this['buildingPriceTxt']['anchoredPositionY'],this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseOut']);

},'showAnim':function(){
ig['game']['utility']['setMoveTween'](this,this['anchoredPositionX']+this['size']['x'],this['anchoredPositionY'],this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseInOut']),ig['game']['utility']['setMoveTween'](this['upgradeTitle'],this['upgradeTitle']['anchoredPositionX']+this['size']['x'],this['upgradeTitle']['anchoredPositionY'],this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseInOut']),ig['game']['utility']['setMoveTween'](this['upgradeTitle2'],this['upgradeTitle2']['anchoredPositionX']+this['size']['x'],this['upgradeTitle2nchoredPositionY'],this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseInOut']),ig['game']['utility']['setMoveTween'](this['buildingImage'],this['buildingImage']['anchoredPositionX']+this['size']['x'],this['buildingImage']['anchoredPositionY'],this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseInOut']),ig['game']['utility']['setMoveTween'](this['buttonbuy'],this['buttonbuy']['anchoredPositionX']+this['size']['x'],this['buttonbuy']['anchoredPositionY'],this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseInOut']),ig['game']['utility']['setMoveTween'](this['buildingPriceTxt'],this['buildingPriceTxt']['anchoredPositionX']+this['size']['x'],this['buildingPriceTxt']['anchoredPositionY'],this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseInOut']);

},'repositionAnim':function(_0x319171,_0x420629){
this['currentIndex']!=_0x319171&&(this['currentIndex']=_0x319171,gap=this['anchoredPositionY']-((this['size']['y']+0xa)*this['currentIndex']+_0x420629),ig['game']['utility']['setMoveTween'](this,this['anchoredPositionX'],this['anchoredPositionY']-gap,this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseInOut']),ig['game']['utility']['setMoveTween'](this['upgradeTitle'],this['upgradeTitle']['anchoredPositionX'],this['upgradeTitle']['anchoredPositionY']-gap,this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseInOut']),ig['game']['utility']['setMoveTween'](this['upgradeTitle2'],this['upgradeTitle']['anchoredPositionX'],this['upgradeTitle2']['anchoredPositionY']-gap,this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseInOut']),ig['game']['utility']['setMoveTween'](this['buildingImage'],this['buildingImage']['anchoredPositionX'],this['buildingImage']['anchoredPositionY']-gap,this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseInOut']),ig['game']['utility']['setMoveTween'](this['buttonbuy'],this['buttonbuy']['anchoredPositionX'],this['buttonbuy']['anchoredPositionY']-gap,this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseInOut']),ig['game']['utility']['setMoveTween'](this['buildingPriceTxt'],this['buildingPriceTxt']['anchoredPositionX'],this['buildingPriceTxt']['anchoredPositionY']-gap,this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseInOut']));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.button-buy')['requires']('game.entities.buttons.button-animated')['defines'](function(){
EntityButtonBuy=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'zIndex':0x3e8,'index':0x0,'panelParent':null,'buyCount':0x0,'size':new Vector2(0x78,0x2f),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/item-buy-btn.png',0x78,0x2f),'init':function(_0x54d964,_0x252e13,_0x5b7f79){
this['parent'](_0x54d964,_0x252e13,_0x5b7f79),this['addAnim']('idle',0x1,[0x0]);

},'setParent':function(_0x31f197,_0x2f4ca3){
this['panelParent']=_0x31f197,this['buyCount']=_0x2f4ca3;

},'clicked':function(){

},'clicking':function(){
this['isEnabled']&&ig['game']['sessionData']['cookies']>=this['panelParent']['basePrice']*this['buyCount']&&this['parent']();

},'renderButtonView':function(){
this['currentAnim']['alpha']=ig['game']['sessionData']['cookies']>=this['panelParent']['basePrice']*this['buyCount']?0x1:0.5;

},'released':function(){
this['isEnabled']&&ig['game']['sessionData']['cookies']>=this['panelParent']['basePrice']*this['buyCount']&&(this['parent'](),this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,this['panelParent']['onBuyClicked'](this['buyCount']);

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonBuy'));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.upgrade-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.popup-controller','game.entities.bg.item-panel','game.entities.bg.shadow','game.entities.text','game.entities.buttons.button-close','game.entities.games.shop-image','game.entities.games.button-buy','game.entities.games.item-count-box')['defines'](function(){
EntityUpgradeController=EntityPopupController['extend']({
'titleText':null,'itemImage':null,'basePrice':0x0,'buyBtn':null,'buyPriceText':null,'buildingClass':null,'countBox':null,'levelText':null,'descLine1Text':null,'descLine2Text':null,'descLine3Text':null,'panelParent':null,'buildingIndex':0x0,'init':function(_0x4bb1c8,_0x18e51e,_0x3be499){
this['parent'](_0x4bb1c8,_0x18e51e,_0x3be499),this['spawnEntity'](EntityShadow,0x0,0x0,{

}),this['panel']=this['spawnEntity'](EntityItemPanel,0.5*ig['system']['width']-0x9c,0.5*ig['system']['height']-0xb6,{

}),this['titleText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x28,'fontColor':'#fff','text':'0'
}),this['descLine1Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x14,'fontColor':'#c57646','text':'Test'
}),this['descLine2Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x16,'fontColor':'#c57646','text':'Test'
}),this['descLine3Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x16,'fontColor':'#c57646','text':'Test'
}),this['itemImage']=this['spawnEntity'](EntityShopImage,0.5*ig['system']['width']-0x9c,0.5*ig['system']['height']-0xb6,{

}),this['closeBtn']=this['spawnEntity'](EntityButtonClose,0.5*ig['system']['width']-0x1a,0.5*ig['system']['height']+0x64,{

}),this['closeBtn']['setParent'](this),this['buyBtn']=this['spawnEntity'](EntityButtonBuy,0.5*ig['system']['width']-0x1a,0.5*ig['system']['height']+0x1e,{

}),this['buyBtn']['setParent'](this,0x1),this['buyPriceText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0xf,'fontColor':'#fff','text':'0'
}),this['countBox']=this['spawnEntity'](EntityItemCountBox,0.5*ig['system']['width']-0x1a,0.5*ig['system']['height']+0x64,{

}),this['levelText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x19,'fontColor':'#fff','text':'OWNED'
}),this['closeBtn']['setAnchoredPosition'](0xf2-this['closeBtn']['size']['x']/0x2,-0xe6-this['closeBtn']['size']['y']/0x2,'center-middle'),this['titleText']['setAnchoredPosition'](0x0,-0xe1,'center-middle'),this['itemImage']['setAnchoredPosition'](-0x8c,-0xa5,'center-middle'),this['buyBtn']['setAnchoredPosition'](-(this['buyBtn']['size']['x']/0x2),0xa5,'center-middle'),this['buyPriceText']['setAnchoredPosition'](this['buyBtn']['anchoredPositionX']+this['buyBtn']['size']['x']/0x2+0xa,this['buyBtn']['anchoredPositionY']-0x5,'center-middle'),this['countBox']['setAnchoredPosition'](-0xbe-this['countBox']['size']['x']/0x2,-0x87-this['countBox']['size']['y']/0x2,'center-middle'),this['levelText']['setAnchoredPosition'](this['countBox']['anchoredPositionX']+this['countBox']['size']['x']/0x2,this['countBox']['anchoredPositionY'],'center-middle'),this['descLine1Text']['setAnchoredPosition'](0x0,0x28,'center-middle'),this['descLine2Text']['setAnchoredPosition'](0x0,0x50,'center-middle'),this['descLine3Text']['setAnchoredPosition'](0x0,0x73,'center-middle');

},'update':function(){
this['parent']();

},'hidePanel':function(){
this['kill'](),ig['game']['gameController']['enabledButtons']();

},'setBuildingClass':function(_0x5c7e0e,_0x152a99,_0xbf2fa3){
this['panelParent']=_0x152a99,this['buildingIndex']=_0xbf2fa3,this['buildingClass']=_0x5c7e0e,this['levelText']['text']=ig['game']['sessionData']['levelUpgrade'][this['buildingClass']['buildingIndex']]+0x1,this['changeTitle'](),this['setPrice'](),this['setDesc'](),ig['game']['sessionData']['levelUpgrade'][this['buildingClass']['buildingIndex']]>=this['buildingClass']['upgradeData']['length']-0x1&&this['descLine3Text']['kill']();

},'changeTitle':function(){
this['titleText']['text']=ig['game']['utility']['sentenceCase'](this['buildingClass']['getUpgradeData']()['Name']),this['itemImage']['setImage'](_STRINGS['Game']['BuildingName'][this['buildingClass']['buildingIndex']]);

},'setPrice':function(){
this['basePrice']=ig['game']['utility']['getPriceFromExp'](this['buildingClass']['getUpgradeData']()['Price'],this['buildingClass']['getUpgradeData']()['Exp']),this['buyPriceText']['text']=ig['game']['utility']['getInString'](this['basePrice'],0x0),this['renderButtonsView']();

},'onBuyClicked':function(_0x436dd4){
ig['game']['sessionData']['cookies']>=this['basePrice']*_0x436dd4&&(ig['game']['gameController']['addScore'](-this['basePrice']*_0x436dd4),this['panelParent']['onUpgradeConfirmed'](this['buildingIndex']),this['buildingClass']['upgradeBuilding'](),ig['game']['gameController']['enabledButtons'](),this['kill']());

},'renderButtonsView':function(){
this['buyBtn']['renderButtonView']();

},'setDesc':function(){
this['descLine1Text']['text']=_STRINGS['Game']['UpgradeDesc'][this['buildingClass']['buildingIndex']],this['descLine2Text']['text']=_STRINGS['Game']['CurrentMultiplier']+'\x20'+this['buildingClass']['currentMultiplier'],this['descLine3Text']['text']=_STRINGS['Game']['NextMultiplier']+'\x20'+0x2*this['buildingClass']['currentMultiplier'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.upgrade-manager')['requires']('impact.entity','game.entities.games.upgrade-item','game.entities.controllers.upgrade-controller')['defines'](function(){
EntityUpgradeManager=ig['Entity']['extend']({
'centeredScale':!0x0,'upgradeArray':[],'buildingArray':[],'yDistance':0xc8,'upgradePanel':null,'init':function(_0x2d88a5,_0x9ad104,_0x3c8abd){
this['parent'](_0x2d88a5,_0x9ad104,_0x3c8abd);

},'createUpgradeItem':function(_0x380dfc){
if(!this['buildingArray']['includes'](_0x380dfc)){
var _0x258938=ig['game']['spawnEntity'](EntityUpgradeItem,0x0,0x0,{

});
_0x258938['setData'](this,_0x380dfc),this['upgradeArray']['push'](_0x258938),this['buildingArray']['push'](_0x380dfc),ig['game']['sortEntitiesDeferred'](),_0x258938['setPosition'](this['upgradeArray']['length']-0x1,this['yDistance']),ig['game']['gameController']['tutorialManager']['checkUpgradeTutorial']();

}
},'onShowUpgradePanel':function(_0x48b081){
this['upgradePanel']=ig['game']['spawnEntity'](EntityUpgradeController,0x0,0x0,{

}),ig['game']['gameController']['disableButtons'](),this['upgradePanel']['setBuildingClass'](this['buildingArray'][_0x48b081],this,_0x48b081);

},'onUpgradeConfirmed':function(_0xeae4d){
this['buildingArray']['splice'](_0xeae4d,0x1),this['upgradeArray'][_0xeae4d]['onUpgradeAnimation']();

},'onRemoveItem':function(_0x4d28a4){
this['upgradeArray'][_0x4d28a4]['kill'](),this['upgradeArray']['splice'](_0x4d28a4,0x1);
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
},'panelParent':null,'init':function(_0x2a8cf3,_0x15d308,_0x2a7b63){
this['parent'](_0x2a8cf3,_0x15d308,_0x2a7b63),this['size']=new Vector2(ig['system']['width'],ig['system']['height']);

},'setParent':function(_0x5a943f){
this['panelParent']=_0x5a943f;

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
'fontStyle':'jellee-roman','fontSize':0x14,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialTap']
}),this['buttonScreen']=this['spawnEntity'](EntityButtonScreen,0x0,0x0,{

}),this['buttonScreen']['setParent'](this),this['tutorialText']['setAnchoredPosition'](0x0,-0xfa,'center-middle'),this['tutorialText']['zIndex']=0x3ea;

},'setParent':function(_0x9ff53c){
this['panelParent']=_0x9ff53c,ig['game']['gameController']['cookie']['isEnabled']=!0x0;

},'onClickScreen':function(){
this['canKill']&&(ig['game']['sessionData']['tutorialTap']=!0x0,ig['game']['saveAll'](),this['panelParent']['hideTutorial'](),this['kill']());

},'draw':function(){
this['parent'](),dt=ig['system']['tick'],this['delay']-=dt,0x0>=this['delay']&&(this['canKill']=!0x0),this['blinkDelay']-=dt,0x0>=this['blinkDelay']&&(this['blinkDelay']=0.2,this['lineAlpha']=0x1==this['lineAlpha']?0.5:0x1),this['drawLine'](),this['drawBlackShadow']();

},'drawLine':function(){
ctx=ig['system']['context'],ctx['save'](),ctx['lineWidth']=this['lineWidth'],ctx['strokeStyle']=this['lineColor'],ctx['globalAlpha']=this['lineAlpha'],position=new Vector2(ig['game']['gameController']['cookie']['anchoredPositionX'],ig['game']['gameController']['cookie']['anchoredPositionY']),size=new Vector2(ig['game']['gameController']['cookie']['size']['x']*ig['game']['gameController']['cookie']['scale']['x'],ig['game']['gameController']['cookie']['size']['y']*ig['game']['gameController']['cookie']['scale']['y']),ctx['strokeRect'](0.5*ig['system']['width']-size['x']/0x2,0.5*ig['system']['height']-size['y']/0x2,size['x'],size['y']),ctx['globalAlpha']=0x1,ctx['restore']();

},'drawBlackShadow':function(){
ctx=ig['system']['context'],ctx['save'](),size=new Vector2(2.5*this['tutorialText']['getSize']()['x'],this['tutorialText']['getSize']()['y']+0x14),position=new Vector2(0.5*ig['system']['width']-size['x']/0x2,0.5*ig['system']['height']+this['tutorialText']['anchoredPositionY']+0xa-size['y']/0x2),ctx['globalAlpha']=0.4,ctx['fillStyle']='black',ctx['fillRect'](position['x'],position['y'],size['x'],size['y']+0x14),ctx['globalAlpha']=0x1,ctx['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.tutorial.tutorial-combo')['requires']('impact.entity','game.entities.text','game.entities.buttons.button-screen')['defines'](function(){
EntityTutorialCombo=EntityPopupController['extend']({
'panelParent':null,'lineWidth':0x5,'lineColor':'#fff','tutorialText':null,'tutorialText2':null,'buttonScreen':null,'delay':1.5,'canKill':!0x1,'zIndex':0x3e8,'blinkDelay':0.2,'lineAlpha':0.5,'init':function(){
this['tutorialText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x14,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialCombo'][0x0]
}),this['tutorialText2']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x14,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialCombo'][0x1]
}),this['buttonScreen']=this['spawnEntity'](EntityButtonScreen,0x0,0x0,{

}),this['buttonScreen']['setParent'](this),this['tutorialText']['setAnchoredPosition'](0x0,-0xfa,'center-middle'),this['tutorialText2']['setAnchoredPosition'](0x0,-0xc8,'center-middle'),this['zIndex']=0x3e8,this['tutorialText']['zIndex']=0x3ea,ig['game']['sortEntitiesDeferred']();

},'setParent':function(_0x1c5d90){
this['panelParent']=_0x1c5d90,ig['game']['gameController']['cookie']['isEnabled']=!0x0;

},'onClickScreen':function(){
this['canKill']&&(ig['game']['sessionData']['tutorialCombo']=!0x0,ig['game']['saveAll'](),this['panelParent']['hideTutorial'](),this['kill']());

},'draw':function(){
if(null==ig['game']['gameController']['comboFrame'])this['onClickScreen']();
else this['parent'](),dt=ig['system']['tick'],this['delay']-=dt,0x0>=this['delay']&&(this['canKill']=!0x0),this['blinkDelay']-=dt,0x0>=this['blinkDelay']&&(this['blinkDelay']=0.2,this['lineAlpha']=0x1==this['lineAlpha']?0.5:0x1),this['drawLine'](),this['drawBlackShadow']();

},'drawLine':function(){
ctx=ig['system']['context'],ctx['save'](),ctx['lineWidth']=this['lineWidth'],ctx['strokeStyle']=this['lineColor'],ctx['globalAlpha']=this['lineAlpha'],position=new Vector2(ig['game']['gameController']['comboFrame']['anchoredPositionX'],ig['game']['gameController']['comboFrame']['anchoredPositionY']),size=new Vector2(1.1*ig['game']['gameController']['comboFrame']['size']['x']*ig['game']['gameController']['comboFrame']['scale']['x'],1.3*ig['game']['gameController']['comboFrame']['size']['y']*ig['game']['gameController']['comboFrame']['scale']['y']),ctx['strokeRect'](0.5*ig['system']['width']-size['x']/0x2,position['y']-size['y']/0x4,size['x'],size['y']),ctx['globalAlpha']=0x1,ctx['restore']();

},'drawBlackShadow':function(){
ctx=ig['system']['context'],ctx['save'](),xSize=this['tutorialText']['getSize']()['x']>this['tutorialText2']['getSize']()['x']?this['tutorialText']['getSize']()['x']:this['tutorialText2']['getSize']()['x'],size=new Vector2(2.5*xSize,2.5*this['tutorialText']['getSize']()['y']),gap=(this['tutorialText']['anchoredPositionY']+this['tutorialText2']['anchoredPositionY'])/0x2,position=new Vector2(0.5*ig['system']['width']-size['x']/0x2,0.5*ig['system']['height']+0xa+gap-size['y']/0x2),ctx['globalAlpha']=0.4,ctx['fillStyle']='black',ctx['fillRect'](position['x'],position['y'],size['x'],size['y']+0x14),ctx['globalAlpha']=0x1,ctx['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.tutorial.tutorial-buy')['requires']('impact.entity','game.entities.text','game.entities.buttons.button-screen')['defines'](function(){
EntityTutorialBuy=EntityPopupController['extend']({
'panelParent':null,'lineWidth':0x5,'lineColor':'#fff','tutorialText':null,'tutorialText2':null,'buttonScreen':null,'delay':1.5,'canKill':!0x1,'zIndex':0x3e8,'blinkDelay':0.2,'lineAlpha':0.5,'init':function(){
this['tutorialText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x14,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialBuy'][0x0]
}),this['tutorialText2']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x14,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialBuy'][0x1]
}),this['buttonScreen']=this['spawnEntity'](EntityButtonScreen,0x0,0x0,{

}),this['buttonScreen']['setParent'](this),this['tutorialText']['setAnchoredPosition'](0x0,-0xfa,'center-middle'),this['tutorialText2']['setAnchoredPosition'](0x0,-0xc8,'center-middle'),this['zIndex']=0x3e8,this['tutorialText']['zIndex']=0x3ea,ig['game']['sortEntitiesDeferred']();

},'setParent':function(_0x4c1944){
this['panelParent']=_0x4c1944,ig['game']['gameController']['cookie']['isEnabled']=!0x0;

},'onClickScreen':function(){
this['canKill']&&(ig['game']['sessionData']['tutorialBuy']=!0x0,ig['game']['saveAll'](),this['panelParent']['hideTutorial'](),this['kill']());

},'draw':function(){
this['parent'](),dt=ig['system']['tick'],this['delay']-=dt,0x0>=this['delay']&&(this['canKill']=!0x0),this['blinkDelay']-=dt,0x0>=this['blinkDelay']&&(this['blinkDelay']=0.2,this['lineAlpha']=0x1==this['lineAlpha']?0.5:0x1),this['drawLine'](),this['drawBlackShadow']();

},'drawLine':function(){
ctx=ig['system']['context'],ctx['save'](),ctx['lineWidth']=this['lineWidth'],ctx['strokeStyle']=this['lineColor'],ctx['globalAlpha']=this['lineAlpha'],position=new Vector2(ig['game']['gameController']['tapperBtn']['anchoredPositionX'],ig['game']['gameController']['tapperBtn']['anchoredPositionY']),size=new Vector2(ig['game']['gameController']['tapperBtn']['size']['x']*ig['game']['gameController']['tapperBtn']['scale']['x'],1.3*ig['game']['gameController']['tapperBtn']['size']['y']*ig['game']['gameController']['tapperBtn']['scale']['y']),ctx['strokeRect'](0.5*ig['system']['width']+position['x']-ig['game']['gameController']['tapperBtn']['size']['x']/0x4,ig['system']['height']+position['y']-ig['game']['gameController']['tapperBtn']['size']['x']/0x4,size['x'],size['y']),ctx['globalAlpha']=0x1,ctx['restore']();

},'drawBlackShadow':function(){
ctx=ig['system']['context'],ctx['save'](),xSize=this['tutorialText']['getSize']()['x']>this['tutorialText2']['getSize']()['x']?this['tutorialText']['getSize']()['x']:this['tutorialText2']['getSize']()['x'],size=new Vector2(2.5*xSize,2.5*this['tutorialText']['getSize']()['y']),gap=(this['tutorialText']['anchoredPositionY']+this['tutorialText2']['anchoredPositionY'])/0x2,position=new Vector2(0.5*ig['system']['width']-size['x']/0x2,0.5*ig['system']['height']+0xa+gap-size['y']/0x2),ctx['globalAlpha']=0.3,ctx['fillStyle']='black',ctx['fillRect'](position['x'],position['y'],size['x'],size['y']+0x14),ctx['globalAlpha']=0x1,ctx['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.tutorial.tutorial-upgrade')['requires']('impact.entity','game.entities.text','game.entities.buttons.button-screen')['defines'](function(){
EntityTutorialUpgrade=EntityPopupController['extend']({
'panelParent':null,'lineWidth':0x5,'lineColor':'#fff','tutorialText':null,'tutorialText2':null,'buttonScreen':null,'delay':1.5,'canKill':!0x1,'zIndex':0x3e8,'blinkDelay':0.2,'lineAlpha':0.5,'init':function(){
this['tutorialText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x14,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialUpgrade'][0x0]
}),this['tutorialText2']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x14,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialUpgrade'][0x1]
}),this['buttonScreen']=this['spawnEntity'](EntityButtonScreen,0x0,0x0,{

}),this['buttonScreen']['setParent'](this),this['tutorialText']['setAnchoredPosition'](0x0,-0x96,'center-middle'),this['tutorialText2']['setAnchoredPosition'](0x0,-0x64,'center-middle'),this['zIndex']=0x3e8,this['tutorialText']['zIndex']=0x3ea;

},'setParent':function(_0xe72ba8){
this['panelParent']=_0xe72ba8,ig['game']['gameController']['cookie']['isEnabled']=!0x0;

},'onClickScreen':function(){
this['canKill']&&(ig['game']['sessionData']['tutorialUpgrade']=!0x0,ig['game']['saveAll'](),this['panelParent']['hideTutorial'](),this['kill']());

},'draw':function(){
this['parent'](),dt=ig['system']['tick'],this['delay']-=dt,0x0>=this['delay']&&(this['canKill']=!0x0),this['blinkDelay']-=dt,0x0>=this['blinkDelay']&&(this['blinkDelay']=0.2,this['lineAlpha']=0x1==this['lineAlpha']?0.5:0x1),this['drawLine'](),this['drawBlackShadow']();

},'drawLine':function(){
ctx=ig['system']['context'],ctx['save'](),ctx['lineWidth']=this['lineWidth'],ctx['strokeStyle']=this['lineColor'],ctx['globalAlpha']=this['lineAlpha'],position=new Vector2(ig['game']['gameController']['upgradeManager']['upgradeArray'][0x0]['anchoredPositionX'],ig['game']['gameController']['upgradeManager']['upgradeArray'][0x0]['anchoredPositionY']),size=new Vector2(ig['game']['gameController']['upgradeManager']['upgradeArray'][0x0]['size']['x']*ig['game']['gameController']['upgradeManager']['upgradeArray'][0x0]['scale']['x'],1.3*ig['game']['gameController']['upgradeManager']['upgradeArray'][0x0]['size']['y']*ig['game']['gameController']['upgradeManager']['upgradeArray'][0x0]['scale']['y']),ctx['strokeRect'](0x0,position['y']-0xa,size['x'],size['y']),ctx['globalAlpha']=0x1,ctx['restore']();

},'drawBlackShadow':function(){
ctx=ig['system']['context'],ctx['save'](),xSize=this['tutorialText']['getSize']()['x']>this['tutorialText2']['getSize']()['x']?this['tutorialText']['getSize']()['x']:this['tutorialText2']['getSize']()['x'],size=new Vector2(2.5*xSize,2.5*this['tutorialText']['getSize']()['y']),gap=(this['tutorialText']['anchoredPositionY']+this['tutorialText2']['anchoredPositionY'])/0x2,position=new Vector2(0.5*ig['system']['width']-size['x']/0x2,0.5*ig['system']['height']+0xa+gap-size['y']/0x2),ctx['globalAlpha']=0.3,ctx['fillStyle']='black',ctx['fillRect'](position['x'],position['y'],size['x'],size['y']+0x14),ctx['globalAlpha']=0x1,ctx['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.tutorial.tutorial-golden')['requires']('impact.entity','game.entities.text','game.entities.buttons.button-screen')['defines'](function(){
EntityTutorialGolden=EntityPopupController['extend']({
'panelParent':null,'lineWidth':0x5,'lineColor':'#fff','tutorialText':null,'tutorialText2':null,'buttonScreen':null,'delay':0x2,'canKill':!0x1,'zIndex':0x3e8,'blinkDelay':0.2,'lineAlpha':0.5,'init':function(){
this['tutorialText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x14,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialGolden'][0x0]
}),this['tutorialText2']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x14,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialGolden'][0x1]
}),this['buttonScreen']=this['spawnEntity'](EntityButtonScreen,0x0,0x0,{

}),this['buttonScreen']['setParent'](this),this['tutorialText']['setAnchoredPosition'](0x0,-0xfa,'center-middle'),this['tutorialText2']['setAnchoredPosition'](0x0,-0xc8,'center-middle'),this['zIndex']=0x3e8,this['tutorialText']['zIndex']=0x3ea,ig['game']['sortEntitiesDeferred']();

},'setParent':function(_0x2ad115){
this['panelParent']=_0x2ad115,ig['game']['gameController']['cookie']['isEnabled']=!0x0;

},'onClickScreen':function(){
this['canKill']&&(ig['game']['sessionData']['tutorialGolden']=!0x0,ig['game']['saveAll'](),this['panelParent']['hideTutorial'](),this['kill']());

},'draw':function(){
this['parent'](),dt=ig['system']['tick'],this['delay']-=dt,0x0>=this['delay']&&(this['canKill']=!0x0),this['blinkDelay']-=dt,0x0>=this['blinkDelay']&&(this['blinkDelay']=0.2,this['lineAlpha']=0x1==this['lineAlpha']?0.5:0x1),this['drawLine'](),this['drawBlackShadow']();

},'drawLine':function(){
ctx=ig['system']['context'],ctx['save'](),ctx['lineWidth']=this['lineWidth'],ctx['strokeStyle']=this['lineColor'],ctx['globalAlpha']=this['lineAlpha'],position=new Vector2(ig['game']['gameController']['goldenCookie']['anchoredPositionX'],ig['game']['gameController']['goldenCookie']['anchoredPositionY']),size=new Vector2(0x2*ig['game']['gameController']['goldenCookie']['size']['x']*ig['game']['gameController']['goldenCookie']['scale']['x'],0x2*ig['game']['gameController']['goldenCookie']['size']['y']*ig['game']['gameController']['goldenCookie']['scale']['y']),ctx['strokeRect'](0.5*ig['system']['width']+position['x'],0.5*ig['system']['height']+position['y'],size['x'],size['y']),ctx['globalAlpha']=0x1,ctx['restore']();

},'drawBlackShadow':function(){
ctx=ig['system']['context'],ctx['save'](),xSize=this['tutorialText']['getSize']()['x']>this['tutorialText2']['getSize']()['x']?this['tutorialText']['getSize']()['x']:this['tutorialText2']['getSize']()['x'],size=new Vector2(2.5*xSize,2.5*this['tutorialText']['getSize']()['y']),gap=(this['tutorialText']['anchoredPositionY']+this['tutorialText2']['anchoredPositionY'])/0x2,position=new Vector2(0.5*ig['system']['width']-size['x']/0x2,0.5*ig['system']['height']+0xa+gap-size['y']/0x2),ctx['globalAlpha']=0.3,ctx['fillStyle']='black',ctx['fillRect'](position['x'],position['y'],size['x'],size['y']+0x14),ctx['globalAlpha']=0x1,ctx['restore']();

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

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.setting-controller','game.entities.text','game.entities.bg.item-shadow','game.entities.bg.background','game.entities.buttons.button-pause','game.entities.games.cookie','game.entities.games.score-fx','game.entities.games.combo-bar','game.entities.games.combo-frame','game.entities.games.building-tapper','game.entities.games.building-grandma','game.entities.games.building-farm','game.entities.games.building-factory','game.entities.games.building-bakery','game.entities.games.tapper-fx','game.entities.games.cookie-fx','game.entities.games.golden-cookie','game.entities.controllers.offline-controller','game.entities.games.buy-multiplier','game.entities.games.upgrade-manager','game.entities.controllers.tutorial-manager')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'buttonsDisabled':!0x1,'settingBtn':null,'pausePanel':null,'offlinePanel':null,'isPaused':!0x1,'cookie':null,'scoreTxt':null,'tapperFX':null,'perSecondTxt':null,'utility':null,'tapperBtn':null,'grandmaBtn':null,'farmBtn':null,'factoryBtn':null,'bakeryBtn':null,'currentCombo':0x0,'comboLimit':0x64,'comboMultiplier':0x1,'maxComboMultiplier':0x4,'comboMultiplierText':null,'baseComboTap':0x3,'baseComboDecrease':0.03,'buttonShadow':null,'buyMultiplierBtn':null,'upgradeManager':null,'tutorialManager':null,'goldenCookie':null,'goldenMinDuration':0xa,'goldenMaxDuration':0x1e,'goldenCurrentDuration':0x0,'cookieFx':null,'maxOfflineTime':0x7080,'saveDuration':0x5,'inTutorial':!0x1,'buyMultiplier':0x1,'perSecond':0x0,'time':0x0,'stateDisabled':!0x1,'init':function(_0x257221,_0x1e20d3,_0x3adabe){
this['parent'](_0x257221,_0x1e20d3,_0x3adabe),ig['game']['titleController']=null,ig['game']['gameController']=this,this['utility']=ig['game']['spawnEntity'](EntityUtility,0x0,0x0,{

}),this['tutorialManager']=ig['game']['spawnEntity'](EntityTutorialController,0x0,0x0,{

}),ig['game']['spawnEntity'](EntityBackground,0x0,0x0,{

}),this['cookieFx']=ig['game']['spawnEntity'](EntityCookieFX,0.5*ig['system']['width']-0x64,0.5*ig['system']['height']-0x64),this['cookie']=ig['game']['spawnEntity'](EntityCookie,0.5*ig['system']['width']-0x64,0.5*ig['system']['height']-0x64),this['createGoldenCookie'](),this['settingBtn']=ig['game']['spawnEntity'](EntityButtonPause,ig['system']['width']+0x3c,0xa,{

}),this['scoreTxt']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],-0x1e,{
'fontStyle':'jellee-roman','fontSize':0x3c,'text':'0\x20Cookies'
}),this['perSecondTxt']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],-0xf,{
'fontStyle':'jellee-roman','fontSize':0x1e,'text':'0\x20per\x20second'
}),this['buttonShadow']=ig['game']['spawnEntity'](EntityItemShadow,0x0,0x0,{

}),this['upgradeManager']=ig['game']['spawnEntity'](EntityUpgradeManager,0x0,0x0,{

}),this['tapperBtn']=ig['game']['spawnEntity'](EntityBuildingTapper,0.5*ig['system']['width'],0x0,{

}),this['grandmaBtn']=ig['game']['spawnEntity'](EntityBuildingGrandma,0.5*ig['system']['width'],0x0,{

}),this['farmBtn']=ig['game']['spawnEntity'](EntityBuildingFarm,0.5*ig['system']['width'],0x0,{

}),this['factoryBtn']=ig['game']['spawnEntity'](EntityBuildingFactory,0.5*ig['system']['width'],0x0,{

}),this['bakeryBtn']=ig['game']['spawnEntity'](EntityBuildingBakery,0.5*ig['system']['width'],0x0,{

}),this['tapperFX']=ig['game']['spawnEntity'](EntityTapperFX,0.5*ig['system']['width'],0x0,{

}),this['buyMultiplierBtn']=ig['game']['spawnEntity'](EntityBuyMultiplier,0.5*ig['system']['width'],0x0,{

}),this['settingBtn']['setAnchoredPosition'](-0x3c,0xa,'top-right'),this['cookie']['setAnchoredPosition'](-0x64,-0x64,'center-middle'),this['scoreTxt']['setAnchoredPosition'](0x0,0x50,'top-center'),this['perSecondTxt']['setAnchoredPosition'](0x0,0x78,'top-center'),this['countGoldenDuration'](),this['destroyGoldenCookie'](0x0),this['updatePerSecond'](),this['checkTimeStamp'](),this['tapperBtn']['showtapperFX'](),this['tutorialManager']['checkTapTutorial']();

},'update':function(){
if(!this['inTutorial']&&!this['isPaused']){
this['parent'](),this['time']+=ig['system']['tick'];
if(0x1<=this['time']){
var _0x430645=this['perSecond'];
this['addScore'](_0x430645),0x0<_0x430645&&this['cookieFx']['showCookies'](Math['floor'](_0x430645)),this['time']=0x0,this['updateTimeStamp']();

}0x0<this['currentCombo']&&(this['currentCombo']-=this['decreaseComboValue'](),0x0>=this['currentCombo']&&(this['comboMultiplier']=0x1,this['renderComboText'](),this['updatePerSecond']()),this['renderComboView']()),this['goldenCurrentDuration']-=ig['system']['tick'],0x0>=this['goldenCurrentDuration']&&(this['countGoldenDuration'](),this['createGoldenCookie']()),this['saveDuration']-=ig['system']['tick'],0x0>=this['saveDuration']&&(this['saveDuration']=0x5,ig['game']['saveAll'](),this['upgradeMaxBuyMultiplier']());

}
},'showPausePanel':function(){
this['isPaused']=!0x0,this['pausePanel']=ig['game']['spawnEntity'](EntitySettingController,0x0,0x0,{

}),this['pausePanel']['setParent'](this),this['disableButtons']();

},'hideSettingPanel':function(){
this['isPaused']=!0x1,this['pausePanel']['kill'](),this['pausePanel']=null,this['enabledButtons']();

},'recalculateMultiplierBar':function(_0x16a0bf){
0x0<this['currentCombo']&&(this['currentCombo']-=ig['game']['utility']['clampNumber'](0x3c*this['decreaseComboValue']()*_0x16a0bf,0x0,0x64),0x0>=this['currentCombo']&&(this['comboMultiplier']=0x1,this['renderComboText'](),this['updatePerSecond']()),this['renderComboView']());

},'enabledButtons':function(){
this['buttonsDisabled']=!0x1,this['buyMultiplierBtn']['isEnabled']=!0x0,this['settingBtn']['isEnabled']=!0x0,this['tapperBtn']['isEnabled']=!0x0,this['tapperBtn']['shopBtn']['isEnabled']=!0x0,this['grandmaBtn']['isEnabled']=!0x0,this['grandmaBtn']['shopBtn']['isEnabled']=!0x0,this['farmBtn']['isEnabled']=!0x0,this['farmBtn']['shopBtn']['isEnabled']=!0x0,this['factoryBtn']['isEnabled']=!0x0,this['factoryBtn']['shopBtn']['isEnabled']=!0x0,this['bakeryBtn']['isEnabled']=!0x0,this['bakeryBtn']['shopBtn']['isEnabled']=!0x0,this['cookie']['isEnabled']=!0x0,this['upgradeManager']['enableButtons'](),null!=this['goldenCookie']&&(this['goldenCookie']['isEnabled']=!0x0),this['stateDisabled']=!0x1;

},'disableButtons':function(){
this['buttonsDisabled']=!0x0,this['buyMultiplierBtn']['isEnabled']=!0x1,this['settingBtn']['isEnabled']=!0x1,this['tapperBtn']['isEnabled']=!0x1,this['tapperBtn']['shopBtn']['isEnabled']=!0x1,this['grandmaBtn']['isEnabled']=!0x1,this['grandmaBtn']['shopBtn']['isEnabled']=!0x1,this['farmBtn']['isEnabled']=!0x1,this['farmBtn']['shopBtn']['isEnabled']=!0x1,this['factoryBtn']['isEnabled']=!0x1,this['factoryBtn']['shopBtn']['isEnabled']=!0x1,this['bakeryBtn']['isEnabled']=!0x1,this['bakeryBtn']['shopBtn']['isEnabled']=!0x1,this['cookie']['isEnabled']=!0x1,this['upgradeManager']['disableButtons'](),null!=this['goldenCookie']&&(this['goldenCookie']['isEnabled']=!0x1),this['stateDisabled']=!0x0;

},'addScore':function(_0x44d863){
ig['game']['sessionData']['cookies']=ig['game']['utility']['clampNumber'](ig['game']['sessionData']['cookies']+_0x44d863,0x0,Number['MAX_VALUE']),fixed=0x0,0x3e8<ig['game']['sessionData']['cookies']&&(fixed=0x2),this['scoreTxt']['text']=ig['game']['utility']['getInString'](ig['game']['sessionData']['cookies'],fixed)+'\x20'+_STRINGS['Game']['Score'],this['renderButtons'](),this['upgradeManager']['renderButtonViews'](),ig['game']['sessionData']['cookies']>=this['tapperBtn']['currentPrice']&&this['tutorialManager']['checkBuyTutorial']();

},'countGoldenDuration':function(){
this['goldenCurrentDuration']=Math['random']()*(this['goldenMaxDuration']-this['goldenMinDuration'])+this['goldenMinDuration'];

},'tapValue':function(){
return this['comboMultiplier']*this['tapperBtn']['currentMultiplier'];

},'createGoldenCookie':function(){
null==this['goldenCookie']?this['goldenCookie']=ig['game']['spawnEntity'](EntityGoldenCookie,0.5*ig['system']['width']-0x3e8,0.5*ig['system']['height']-0x3e8):this['goldenCookie']['moveCookie'](this);

},'destroyGoldenCookie':function(_0x2e9a4f){
this['goldenCookie']['hide'](),this['addScore'](_0x2e9a4f),this['goldenCookie']['isEnabled']=!0x1;

},'showFX':function(_0x764eac){
ig['game']['spawnEntity'](EntityScoreFX,0x0,0x0,{

})['showFX'](_0x764eac),this['cookieFx']['showCookies'](_0x764eac);

},'checkTimeStamp':function(){
if(null!=ig['game']['sessionData']['lastTimeStamp']){
var _0x581430=ig['game']['sessionData']['lastTimeStamp'],_0x581430=Math['abs'](new Date()['getTime']()-_0x581430)/0x3e8,_0x3f4448=ig['game']['utility']['clampNumber'](_0x581430,0x0,this['maxOfflineTime'])*this['perSecond'];
this['addScore'](_0x3f4448),this['recalculateMultiplierBar'](_0x581430),0x3c<_0x581430&&0x0<this['perSecond']&&!this['stateDisabled']&&this['showOfflinePanel'](_0x581430,_0x3f4448);

}this['updateTimeStamp']();

},'showUpgradeItem':function(_0x5472bf){
this['upgradeManager']['createUpgradeItem'](_0x5472bf);

},'showOfflinePanel':function(_0x33d383,_0x324d62){
this['disableButtons'](),null==this['offlinePanel']&&(this['offlinePanel']=ig['game']['spawnEntity'](EntityOfflineController,0x0,0x0,{

})),this['offlinePanel']['showEarning'](_0x324d62,_0x33d383);

},'updateTimeStamp':function(){
ig['game']['sessionData']['lastTimeStamp']=new Date()['getTime']();

},'onCookieClicked':function(){
this['addScore'](this['tapValue']()),this['showFX'](this['tapValue']()),this['currentCombo']=ig['game']['utility']['clampNumber'](this['currentCombo']+this['tapComboValue'](),0x0,this['comboLimit']),this['renderComboView'](),this['currentCombo']>=this['comboLimit']&&this['comboMultiplier']<this['maxComboMultiplier']&&(this['currentCombo']=0x1e,this['comboMultiplier']+=0x1,ig['soundHandler']['sfxPlayer']['play']('increase'),this['renderComboText'](),this['updatePerSecond'](),this['tutorialManager']['checkComboTutorial']());

},'tapComboValue':function(){
return ig['game']['utility']['clampNumber'](this['baseComboTap']-(this['baseComboTap']*Math['pow'](1.15,this['comboMultiplier']-0x1)-this['baseComboTap']),0x1,0x3);

},'decreaseComboValue':function(){
return ig['game']['utility']['clampNumber'](this['baseComboDecrease']*Math['pow'](1.15,this['comboMultiplier']-0x1),0.03,0x1);

},'changeBuyMultiplier':function(_0xcbc8c3){
this['buyMultiplier']=_0xcbc8c3,this['tapperBtn']['updateBuyMultiplier'](_0xcbc8c3),this['grandmaBtn']['updateBuyMultiplier'](_0xcbc8c3),this['farmBtn']['updateBuyMultiplier'](_0xcbc8c3),this['factoryBtn']['updateBuyMultiplier'](_0xcbc8c3),this['bakeryBtn']['updateBuyMultiplier'](_0xcbc8c3);

},'upgradeMaxBuyMultiplier':function(){
-0x1==this['buyMultiplier']&&this['changeBuyMultiplier'](this['buyMultiplier']);

},'renderComboView':function(){
0x0<this['currentCombo']?(null==this['comboFrame']&&(this['comboFrame']=ig['game']['spawnEntity'](EntityComboFrame,0.5*ig['system']['width'],0.5*ig['system']['height'],{

}),this['comboFrame']['setAnchoredPosition'](-0xf2,0xaa,'top-center')),null==this['comboBar']&&(this['comboBar']=ig['game']['spawnEntity'](EntityComboBar,0.5*ig['system']['width'],0.5*ig['system']['height'],{

}),this['comboBar']['setAnchoredPosition'](-0xf2,0xaa+0.3*this['comboBar']['size']['y']/0x2,'top-center')),null==this['comboMultiplierText']&&(this['comboMultiplierText']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],-0xf,{
'fontStyle':'jellee-roman','fontSize':0xf,'fontColor':'#fff','text':'1'+_STRINGS['Game']['Combo']
}),this['comboMultiplierText']['setAnchoredPosition'](0x0,0x9b,'top-center')),this['comboBar']['updatePercentage'](this['currentCombo']/this['comboLimit'])):(null!=this['comboFrame']&&(this['comboFrame']['kill'](),this['comboFrame']=null),null!=this['comboBar']&&(this['comboBar']['kill'](),this['comboBar']=null),null!=this['comboMultiplierText']&&(this['comboMultiplierText']['kill'](),this['comboMultiplierText']=null));

},'renderComboText':function(){
this['comboMultiplierText']['text']=this['comboMultiplier']+_STRINGS['Game']['Combo'];

},'renderButtons':function(){
this['tapperBtn']['shopBtn']['renderButtonView'](),this['grandmaBtn']['shopBtn']['renderButtonView'](),this['farmBtn']['shopBtn']['renderButtonView'](),this['factoryBtn']['shopBtn']['renderButtonView'](),this['bakeryBtn']['shopBtn']['renderButtonView']();

},'returnToTitle':function(){
ig['game']['director']['previousLevel']();

},'updatePerSecond':function(){
this['perSecond']=(this['tapperBtn']['getCPS']()+this['grandmaBtn']['getCPS']()+this['farmBtn']['getCPS']()+this['factoryBtn']['getCPS']()+this['bakeryBtn']['getCPS']())*this['comboMultiplier'],this['perSecondTxt']['text']=ig['game']['utility']['getInString'](this['perSecond'],0x1)+'\x20'+_STRINGS['Game']['PerSecond'];

},'addTapper':function(_0x5f3c3f){
addAmount=ig['game']['sessionData']['numberOwned'][0x0]-_0x5f3c3f,this['tapperFX']['addTapper'](addAmount);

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

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.packer.packer-plugin','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.scale','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.database.buildingdb','game.database.upgradedb','game.levels.opening','game.levels.title','game.levels.game')['defines'](function(){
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
'name':'MJS-cookie-tap','version':'1.0.0','frameworkVersion':'1.0.11','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['finalize'](),this['initGameSetting']();

},'initData':function(){
return this['sessionData']={
'sound':0.75,'music':0.3,'level':0x1,'cookies':0x0,'numberOwned':[0x0,0x0,0x0,0x0,0x0],'levelUpgrade':[0x0,0x0,0x0,0x0,0x0],'tutorialTap':![],'tutorialCombo':![],'tutorialBuy':![],'tutorialUpgrade':![],'tutorialGolden':![],'lastTimeStamp':null
};

},'initGameSetting':function(){
ig['soundHandler']['bgmPlayer']['volume'](ig['game']['sessionData']['music']),ig['soundHandler']['sfxPlayer']['volume'](ig['game']['sessionData']['sound']),console['log']('INIT\x20SESSION\x20DATA\x20FROM\x20MAIN');

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x3fa921=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x3fa921,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x3fa921);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0xa32f57){
console['log'](_0xa32f57);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGame]):this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x24614c){
console['log'](_0x24614c),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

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
ig['system']['startRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemResume']();
if(ig['game']['gameController']!=null)ig['game']['gameController']['checkTimeStamp']();
console['log']('Game\x20Resumed');

},'showOverlay':function(_0x4ead01){
for(i=0x0;
i<_0x4ead01['length'];
i++){
if($('#'+_0x4ead01[i]))$('#'+_0x4ead01[i])['show']();
if(document['getElementById'](_0x4ead01[i]))document['getElementById'](_0x4ead01[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x3adbd9){
for(i=0x0;
i<_0x3adbd9['length'];
i++){
if($('#'+_0x3adbd9[i]))$('#'+_0x3adbd9[i])['hide']();
if(document['getElementById'](_0x3adbd9[i]))document['getElementById'](_0x3adbd9[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x26f2f3=0x0;
_0x26f2f3<this['entities']['length'];
_0x26f2f3++){
this['entities'][_0x26f2f3]['ignorePause']&&this['entities'][_0x26f2f3]['update']();

}
},'checkWhilePaused':function(){
var _0x3f5e5b={

};
for(var _0x518722=0x0;
_0x518722<this['entities']['length'];
_0x518722++){
var _0x3c15a0=this['entities'][_0x518722];
if(_0x3c15a0['ignorePause']){
if(_0x3c15a0['type']==ig['Entity']['TYPE']['NONE']&&_0x3c15a0['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x3c15a0['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x3dfdfc={

},_0x483a6a=Math['floor'](_0x3c15a0['pos']['x']/this['cellSize']),_0x1ee0f9=Math['floor'](_0x3c15a0['pos']['y']/this['cellSize']),_0x45b541=Math['floor']((_0x3c15a0['pos']['x']+_0x3c15a0['size']['x'])/this['cellSize'])+0x1,_0x16f42a=Math['floor']((_0x3c15a0['pos']['y']+_0x3c15a0['size']['y'])/this['cellSize'])+0x1;
for(var _0x2039d5=_0x483a6a;
_0x2039d5<_0x45b541;
_0x2039d5++){
for(var _0x49da9c=_0x1ee0f9;
_0x49da9c<_0x16f42a;
_0x49da9c++){
if(!_0x3f5e5b[_0x2039d5])_0x3f5e5b[_0x2039d5]={

},_0x3f5e5b[_0x2039d5][_0x49da9c]=[_0x3c15a0];
else{
if(!_0x3f5e5b[_0x2039d5][_0x49da9c])_0x3f5e5b[_0x2039d5][_0x49da9c]=[_0x3c15a0];
else{
var _0x415043=_0x3f5e5b[_0x2039d5][_0x49da9c];
for(var _0x58e6bd=0x0;
_0x58e6bd<_0x415043['length'];
_0x58e6bd++){
_0x3c15a0['touches'](_0x415043[_0x58e6bd])&&!_0x3dfdfc[_0x415043[_0x58e6bd]['id']]&&(_0x3dfdfc[_0x415043[_0x58e6bd]['id']]=!![],ig['Entity']['checkPair'](_0x3c15a0,_0x415043[_0x58e6bd]));

}_0x415043['push'](_0x3c15a0);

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

},'clearCanvas':function(_0x4a92bb,_0x51f5ed,_0x203709){
var _0x4f8d29=_0x4a92bb['canvas'];
_0x4a92bb['clearRect'](0x0,0x0,_0x51f5ed,_0x203709),_0x4f8d29['style']['display']='none',_0x4f8d29['offsetHeight'],_0x4f8d29['style']['display']='inherit';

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
},'debugCL':function(_0x4fb29a){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x4fb29a)):(this['debug']['length']<0x32?this['debug']['push'](_0x4fb29a):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x4fb29a)),this['debugLine']++),console['log'](_0x4fb29a);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'setSoundVolume':function(_0x3229f0){
ig['game']['sessionData']['sound']=_0x3229f0,ig['game']['saveAll']();

},'getSoundVolume':function(){
var _0x29058c=ig['game']['sessionData']['sound'];
if(_0x29058c==null)_0x29058c=0x1;
return _0x29058c;

},'setMusicVolume':function(_0x5f171c){
ig['game']['sessionData']['music']=_0x5f171c,ig['game']['saveAll']();

},'getMusicVolume':function(){
var _0x4191b4=ig['game']['sessionData']['music'];
if(_0x4191b4==null)_0x4191b4=0x1;
return _0x4191b4;

}
}),ig['packer']['initPacker'](function(){
ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x43a070=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x43a070,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x43a070,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient']();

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
