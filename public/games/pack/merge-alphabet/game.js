var _STRINGS={
'alphabet':'\x20A\x20B\x20C\x20D\x20E\x20F\x20G\x20H\x20I\x20J\x20K\x20L\x20M\x20N\x20O\x20P\x20Q\x20R\x20S\x20T\x20U\x20V\x20W\x20X\x20Y\x20Z\x20'['split']('\x20'),'tileColor':['','#68C3DF','#F06BA8','#F6CDA3','#7067AE'],'Ad':{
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
var _0x44d79e=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x3c00da=_0x44d79e['MobileAdInGamePreroll'],_0xf32dcd=_0x3c00da+_0x44d79e['MobileAdInGamePreroll2'],_0x44d79e=_0xf32dcd+_0x44d79e['MobileAdInGamePreroll3'],_0x13ffc5=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x13ffc5),_0x13ffc5<=_0x3c00da?this['selectedOverlayName']='MobileAdInGamePreroll':_0x13ffc5<=_0xf32dcd?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x13ffc5<=_0x44d79e&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x2d3953){
var _0x298078=_0x2d3953,_0x1f97ae=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x298078+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x298078--,0x0>_0x298078&&(clearInterval(_0x1f97ae),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x4f530b=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x22fd9b=_0x4f530b['MobileAdInGameHeader'],_0x3e6432=_0x22fd9b+_0x4f530b['MobileAdInGameHeader2'],_0x4f530b=_0x3e6432+_0x4f530b['MobileAdInGameHeader3'],_0xdfa0fb=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0xdfa0fb),_0xdfa0fb<=_0x22fd9b?this['selectedOverlayName']='MobileAdInGameHeader':_0xdfa0fb<=_0x3e6432?this['selectedOverlayName']='MobileAdInGameHeader2':_0xdfa0fb<=_0x4f530b&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x396f6e){
var _0x81485e=setInterval(function(){
_0x396f6e--,0x0>_0x396f6e&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x81485e));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x21fe06=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x4e4c7e=_0x21fe06['MobileAdInGameFooter'],_0x3accab=_0x4e4c7e+_0x21fe06['MobileAdInGameFooter2'],_0x21fe06=_0x3accab+_0x21fe06['MobileAdInGameFooter3'],_0xa94b57=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0xa94b57),_0xa94b57<=_0x4e4c7e?this['selectedOverlayName']='MobileAdInGameFooter':_0xa94b57<=_0x3accab?this['selectedOverlayName']='MobileAdInGameFooter2':_0xa94b57<=_0x21fe06&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0xabe506){
var _0x30ce52=setInterval(function(){
_0xabe506--,0x0>_0xabe506&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x30ce52));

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
var _0x2d223d=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x3d31b9=_0x2d223d['MobileAdInGameEnd'],_0x3a69af=_0x3d31b9+_0x2d223d['MobileAdInGameEnd2'],_0x2d223d=_0x3a69af+_0x2d223d['MobileAdInGameEnd3'],_0x22a7ce=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x22a7ce),_0x22a7ce<=_0x3d31b9?this['selectedOverlayName']='MobileAdInGameEnd':_0x22a7ce<=_0x3a69af?this['selectedOverlayName']='MobileAdInGameEnd2':_0x22a7ce<=_0x2d223d&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x24ce9b){
var _0xc2173=_0x24ce9b,_0xefe149=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0xc2173+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0xc2173--,0x0>_0xc2173&&(clearInterval(_0xefe149),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x57107c,_0xfe7e23){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x57107c['document']?_0xfe7e23(_0x57107c,!0x0):function(_0x13771a){
if(!_0x13771a['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0xfe7e23(_0x13771a);

}:_0xfe7e23(_0x57107c);

}('undefined'!=typeof window?window:this,function(_0xddcae7,_0x5915a7){
function _0x2ad078(_0x147269,_0x2b0041){
_0x2b0041=_0x2b0041||_0x329ab9;
var _0x24944a=_0x2b0041['createElement']('script');
_0x24944a['text']=_0x147269,_0x2b0041['head']['appendChild'](_0x24944a)['parentNode']['removeChild'](_0x24944a);

}function _0x312d80(_0x414251){
var _0x5aa680=!!_0x414251&&'length'in _0x414251&&_0x414251['length'],_0x9468d1=_0x190660['type'](_0x414251);
return'function'!==_0x9468d1&&!_0x190660['isWindow'](_0x414251)&&('array'===_0x9468d1||0x0===_0x5aa680||'number'==typeof _0x5aa680&&0x0<_0x5aa680&&_0x5aa680-0x1 in _0x414251);

}function _0xf718(_0xb00570,_0x3ad651){
return _0xb00570['nodeName']&&_0xb00570['nodeName']['toLowerCase']()===_0x3ad651['toLowerCase']();

}function _0x36257f(_0x157731,_0x512d9f,_0x5e7b84){
return _0x190660['isFunction'](_0x512d9f)?_0x190660['grep'](_0x157731,function(_0x582285,_0x16ece0){
return!!_0x512d9f['call'](_0x582285,_0x16ece0,_0x582285)!==_0x5e7b84;

}):_0x512d9f['nodeType']?_0x190660['grep'](_0x157731,function(_0x414dc1){
return _0x414dc1===_0x512d9f!==_0x5e7b84;

}):'string'!=typeof _0x512d9f?_0x190660['grep'](_0x157731,function(_0x1b2150){
return-0x1<_0x381c19['call'](_0x512d9f,_0x1b2150)!==_0x5e7b84;

}):_0x130306['test'](_0x512d9f)?_0x190660['filter'](_0x512d9f,_0x157731,_0x5e7b84):(_0x512d9f=_0x190660['filter'](_0x512d9f,_0x157731),_0x190660['grep'](_0x157731,function(_0x4ebb6e){
return-0x1<_0x381c19['call'](_0x512d9f,_0x4ebb6e)!==_0x5e7b84&&0x1===_0x4ebb6e['nodeType'];

}));

}function _0x2ff7ff(_0x5935d5,_0x5b7dc0){
for(;
(_0x5935d5=_0x5935d5[_0x5b7dc0])&&0x1!==_0x5935d5['nodeType'];
);
return _0x5935d5;

}function _0x55ed77(_0x55831b){
return _0x55831b;

}function _0x45ee78(_0x225f83){
throw _0x225f83;

}function _0xfcd4c(_0x5c17d2,_0x4b3183,_0x4bc5da,_0x1c0ad7){
var _0x1342d8;
try{
_0x5c17d2&&_0x190660['isFunction'](_0x1342d8=_0x5c17d2['promise'])?_0x1342d8['call'](_0x5c17d2)['done'](_0x4b3183)['fail'](_0x4bc5da):_0x5c17d2&&_0x190660['isFunction'](_0x1342d8=_0x5c17d2['then'])?_0x1342d8['call'](_0x5c17d2,_0x4b3183,_0x4bc5da):_0x4b3183['apply'](void 0x0,[_0x5c17d2]['slice'](_0x1c0ad7));

}catch(_0x231248){
_0x4bc5da['apply'](void 0x0,[_0x231248]);

}
}function _0x297e34(){
_0x329ab9['removeEventListener']('DOMContentLoaded',_0x297e34),_0xddcae7['removeEventListener']('load',_0x297e34),_0x190660['ready']();

}function _0x38c3c9(){
this['expando']=_0x190660['expando']+_0x38c3c9['uid']++;

}function _0x43db58(_0x6bd98e,_0xb45616,_0x53c738){
var _0x57c761;
if(void 0x0===_0x53c738&&0x1===_0x6bd98e['nodeType']){
if(_0x57c761='data-'+_0xb45616['replace'](_0x4ff2ad,'-$&')['toLowerCase'](),_0x53c738=_0x6bd98e['getAttribute'](_0x57c761),'string'==typeof _0x53c738){
try{
_0x53c738='true'===_0x53c738||'false'!==_0x53c738&&('null'===_0x53c738?null:_0x53c738===+_0x53c738+''?+_0x53c738:_0x1c44b9['test'](_0x53c738)?JSON['parse'](_0x53c738):_0x53c738);

}catch(_0x11630d){

}_0xa640a6['set'](_0x6bd98e,_0xb45616,_0x53c738);

}else _0x53c738=void 0x0;

}return _0x53c738;

}function _0x98490d(_0x560d08,_0x1ae16e,_0x1dfa63,_0x2282c4){
var _0x83796c,_0x5e60ac=0x1,_0x5674a8=0x14,_0x5a9b84=_0x2282c4?function(){
return _0x2282c4['cur']();

}:function(){
return _0x190660['css'](_0x560d08,_0x1ae16e,'');

},_0x549bb8=_0x5a9b84(),_0x1752c9=_0x1dfa63&&_0x1dfa63[0x3]||(_0x190660['cssNumber'][_0x1ae16e]?'':'px'),_0x37d69c=(_0x190660['cssNumber'][_0x1ae16e]||'px'!==_0x1752c9&&+_0x549bb8)&&_0x43f9b1['exec'](_0x190660['css'](_0x560d08,_0x1ae16e));
if(_0x37d69c&&_0x37d69c[0x3]!==_0x1752c9){
_0x1752c9=_0x1752c9||_0x37d69c[0x3],_0x1dfa63=_0x1dfa63||[],_0x37d69c=+_0x549bb8||0x1;
do _0x5e60ac=_0x5e60ac||'.5',_0x37d69c/=_0x5e60ac,_0x190660['style'](_0x560d08,_0x1ae16e,_0x37d69c+_0x1752c9);
while(_0x5e60ac!==(_0x5e60ac=_0x5a9b84()/_0x549bb8)&&0x1!==_0x5e60ac&&--_0x5674a8);

}return _0x1dfa63&&(_0x37d69c=+_0x37d69c||+_0x549bb8||0x0,_0x83796c=_0x1dfa63[0x1]?_0x37d69c+(_0x1dfa63[0x1]+0x1)*_0x1dfa63[0x2]:+_0x1dfa63[0x2],_0x2282c4&&(_0x2282c4['unit']=_0x1752c9,_0x2282c4['start']=_0x37d69c,_0x2282c4['end']=_0x83796c)),_0x83796c;

}function _0x4dfb36(_0x533766,_0x46f564){
for(var _0x594c64,_0xc36223,_0x397616=[],_0xe15678=0x0,_0x44f146=_0x533766['length'];
_0xe15678<_0x44f146;
_0xe15678++)if(_0xc36223=_0x533766[_0xe15678],_0xc36223['style']){
if(_0x594c64=_0xc36223['style']['display'],_0x46f564){
if('none'===_0x594c64&&(_0x397616[_0xe15678]=_0xe64679['get'](_0xc36223,'display')||null,_0x397616[_0xe15678]||(_0xc36223['style']['display']='')),''===_0xc36223['style']['display']&&_0x1ad348(_0xc36223)){
_0x594c64=_0x397616;
var _0x184ddc=_0xe15678,_0x4bae50,_0x153581=void 0x0;
_0x4bae50=_0xc36223['ownerDocument'];
var _0x2df6d8=_0xc36223['nodeName'];
_0x4bae50=(_0xc36223=_0x3618ed[_0x2df6d8])?_0xc36223:(_0x153581=_0x4bae50['body']['appendChild'](_0x4bae50['createElement'](_0x2df6d8)),_0xc36223=_0x190660['css'](_0x153581,'display'),_0x153581['parentNode']['removeChild'](_0x153581),'none'===_0xc36223&&(_0xc36223='block'),_0x3618ed[_0x2df6d8]=_0xc36223,_0xc36223),_0x594c64[_0x184ddc]=_0x4bae50;

}
}else'none'!==_0x594c64&&(_0x397616[_0xe15678]='none',_0xe64679['set'](_0xc36223,'display',_0x594c64));

}for(_0xe15678=0x0;
_0xe15678<_0x44f146;
_0xe15678++)null!=_0x397616[_0xe15678]&&(_0x533766[_0xe15678]['style']['display']=_0x397616[_0xe15678]);
return _0x533766;

}function _0x184c17(_0x21a6ee,_0x3a8433){
var _0x70c9b;
return _0x70c9b='undefined'!=typeof _0x21a6ee['getElementsByTagName']?_0x21a6ee['getElementsByTagName'](_0x3a8433||'*'):'undefined'!=typeof _0x21a6ee['querySelectorAll']?_0x21a6ee['querySelectorAll'](_0x3a8433||'*'):[],void 0x0===_0x3a8433||_0x3a8433&&_0xf718(_0x21a6ee,_0x3a8433)?_0x190660['merge']([_0x21a6ee],_0x70c9b):_0x70c9b;

}function _0x2454a0(_0x5c741a,_0x28e526){
for(var _0xd0420f=0x0,_0x41283f=_0x5c741a['length'];
_0xd0420f<_0x41283f;
_0xd0420f++)_0xe64679['set'](_0x5c741a[_0xd0420f],'globalEval',!_0x28e526||_0xe64679['get'](_0x28e526[_0xd0420f],'globalEval'));

}function _0x592d3e(_0x51072c,_0xf17e92,_0x3ff19e,_0x2cfd36,_0x1ea596){
for(var _0x33c7,_0x2c75a1,_0x121d07,_0x27a669,_0x3188b8=_0xf17e92['createDocumentFragment'](),_0x5f19af=[],_0xa9be1c=0x0,_0x1d816e=_0x51072c['length'];
_0xa9be1c<_0x1d816e;
_0xa9be1c++)if(_0x33c7=_0x51072c[_0xa9be1c],_0x33c7||0x0===_0x33c7){
if('object'===_0x190660['type'](_0x33c7))_0x190660['merge'](_0x5f19af,_0x33c7['nodeType']?[_0x33c7]:_0x33c7);
else{
if(_0x1cd5f4['test'](_0x33c7)){
_0x2c75a1=_0x2c75a1||_0x3188b8['appendChild'](_0xf17e92['createElement']('div')),_0x121d07=(_0xdf153a['exec'](_0x33c7)||['',''])[0x1]['toLowerCase'](),_0x121d07=_0x178d9f[_0x121d07]||_0x178d9f['_default'],_0x2c75a1['innerHTML']=_0x121d07[0x1]+_0x190660['htmlPrefilter'](_0x33c7)+_0x121d07[0x2];
for(_0x121d07=_0x121d07[0x0];
_0x121d07--;
)_0x2c75a1=_0x2c75a1['lastChild'];
_0x190660['merge'](_0x5f19af,_0x2c75a1['childNodes']),_0x2c75a1=_0x3188b8['firstChild'],_0x2c75a1['textContent']='';

}else _0x5f19af['push'](_0xf17e92['createTextNode'](_0x33c7));

}
}_0x3188b8['textContent']='';
for(_0xa9be1c=0x0;
_0x33c7=_0x5f19af[_0xa9be1c++];
)if(_0x2cfd36&&-0x1<_0x190660['inArray'](_0x33c7,_0x2cfd36))_0x1ea596&&_0x1ea596['push'](_0x33c7);
else{
if(_0x27a669=_0x190660['contains'](_0x33c7['ownerDocument'],_0x33c7),_0x2c75a1=_0x184c17(_0x3188b8['appendChild'](_0x33c7),'script'),_0x27a669&&_0x2454a0(_0x2c75a1),_0x3ff19e){
for(_0x121d07=0x0;
_0x33c7=_0x2c75a1[_0x121d07++];
)_0x23d2b5['test'](_0x33c7['type']||'')&&_0x3ff19e['push'](_0x33c7);

}
}return _0x3188b8;

}function _0x1e5c5f(){
return!0x0;

}function _0x4780c9(){
return!0x1;

}function _0x142032(){
try{
return _0x329ab9['activeElement'];

}catch(_0x45452f){

}
}function _0x3cf4fe(_0x101578,_0x2155e5,_0x1a289e,_0x351a85,_0x592586,_0x216411){
var _0x52e243,_0x856e0f;
if('object'==typeof _0x2155e5){
'string'!=typeof _0x1a289e&&(_0x351a85=_0x351a85||_0x1a289e,_0x1a289e=void 0x0);
for(_0x856e0f in _0x2155e5)_0x3cf4fe(_0x101578,_0x856e0f,_0x1a289e,_0x351a85,_0x2155e5[_0x856e0f],_0x216411);
return _0x101578;

}if(null==_0x351a85&&null==_0x592586?(_0x592586=_0x1a289e,_0x351a85=_0x1a289e=void 0x0):null==_0x592586&&('string'==typeof _0x1a289e?(_0x592586=_0x351a85,_0x351a85=void 0x0):(_0x592586=_0x351a85,_0x351a85=_0x1a289e,_0x1a289e=void 0x0)),!0x1===_0x592586)_0x592586=_0x4780c9;
else{
if(!_0x592586)return _0x101578;

}return 0x1===_0x216411&&(_0x52e243=_0x592586,_0x592586=function(_0x4a9120){
return _0x190660()['off'](_0x4a9120),_0x52e243['apply'](this,arguments);

},_0x592586['guid']=_0x52e243['guid']||(_0x52e243['guid']=_0x190660['guid']++)),_0x101578['each'](function(){
_0x190660['event']['add'](this,_0x2155e5,_0x592586,_0x351a85,_0x1a289e);

});

}function _0x284a84(_0x59d64a,_0x1d4d02){
return _0xf718(_0x59d64a,'table')&&_0xf718(0xb!==_0x1d4d02['nodeType']?_0x1d4d02:_0x1d4d02['firstChild'],'tr')?_0x190660('>tbody',_0x59d64a)[0x0]||_0x59d64a:_0x59d64a;

}function _0xd31693(_0xd4340){
return _0xd4340['type']=(null!==_0xd4340['getAttribute']('type'))+'/'+_0xd4340['type'],_0xd4340;

}function _0x53960c(_0x4e7d31){
var _0x423b98=_0x194640['exec'](_0x4e7d31['type']);
return _0x423b98?_0x4e7d31['type']=_0x423b98[0x1]:_0x4e7d31['removeAttribute']('type'),_0x4e7d31;

}function _0x1e50e2(_0x355a5d,_0x221ea5){
var _0x51a97d,_0x1e2442,_0x5b9f9b,_0x58139c,_0xf6d41e,_0x562fee;
if(0x1===_0x221ea5['nodeType']){
if(_0xe64679['hasData'](_0x355a5d)&&(_0x51a97d=_0xe64679['access'](_0x355a5d),_0x1e2442=_0xe64679['set'](_0x221ea5,_0x51a97d),_0x562fee=_0x51a97d['events']))for(_0x5b9f9b in(delete _0x1e2442['handle'],_0x1e2442['events']={

},_0x562fee)){
_0x51a97d=0x0;
for(_0x1e2442=_0x562fee[_0x5b9f9b]['length'];
_0x51a97d<_0x1e2442;
_0x51a97d++)_0x190660['event']['add'](_0x221ea5,_0x5b9f9b,_0x562fee[_0x5b9f9b][_0x51a97d]);

}_0xa640a6['hasData'](_0x355a5d)&&(_0x58139c=_0xa640a6['access'](_0x355a5d),_0xf6d41e=_0x190660['extend']({

},_0x58139c),_0xa640a6['set'](_0x221ea5,_0xf6d41e));

}
}function _0x4aa58a(_0x46917d,_0x34d173,_0x120024,_0x25c8b7){
_0x34d173=_0x5891f9['apply']([],_0x34d173);
var _0x3a9fc9,_0x438d47,_0x1eb09f,_0x56ea2c,_0x1ae26a=0x0,_0x5a87f9=_0x46917d['length'],_0x1f11c3=_0x5a87f9-0x1,_0x30c4fa=_0x34d173[0x0],_0x1a47e2=_0x190660['isFunction'](_0x30c4fa);
if(_0x1a47e2||0x1<_0x5a87f9&&'string'==typeof _0x30c4fa&&!_0x26cea9['checkClone']&&_0x49e578['test'](_0x30c4fa))return _0x46917d['each'](function(_0x59baec){
var _0x1bfc66=_0x46917d['eq'](_0x59baec);
_0x1a47e2&&(_0x34d173[0x0]=_0x30c4fa['call'](this,_0x59baec,_0x1bfc66['html']())),_0x4aa58a(_0x1bfc66,_0x34d173,_0x120024,_0x25c8b7);

});
if(_0x5a87f9&&(_0x3a9fc9=_0x592d3e(_0x34d173,_0x46917d[0x0]['ownerDocument'],!0x1,_0x46917d,_0x25c8b7),_0x438d47=_0x3a9fc9['firstChild'],0x1===_0x3a9fc9['childNodes']['length']&&(_0x3a9fc9=_0x438d47),_0x438d47||_0x25c8b7)){
_0x438d47=_0x190660['map'](_0x184c17(_0x3a9fc9,'script'),_0xd31693);
for(_0x1eb09f=_0x438d47['length'];
_0x1ae26a<_0x5a87f9;
_0x1ae26a++)_0x56ea2c=_0x3a9fc9,_0x1ae26a!==_0x1f11c3&&(_0x56ea2c=_0x190660['clone'](_0x56ea2c,!0x0,!0x0),_0x1eb09f&&_0x190660['merge'](_0x438d47,_0x184c17(_0x56ea2c,'script'))),_0x120024['call'](_0x46917d[_0x1ae26a],_0x56ea2c,_0x1ae26a);
if(_0x1eb09f){
_0x3a9fc9=_0x438d47[_0x438d47['length']-0x1]['ownerDocument'],_0x190660['map'](_0x438d47,_0x53960c);
for(_0x1ae26a=0x0;
_0x1ae26a<_0x1eb09f;
_0x1ae26a++)_0x56ea2c=_0x438d47[_0x1ae26a],_0x23d2b5['test'](_0x56ea2c['type']||'')&&!_0xe64679['access'](_0x56ea2c,'globalEval')&&_0x190660['contains'](_0x3a9fc9,_0x56ea2c)&&(_0x56ea2c['src']?_0x190660['_evalUrl']&&_0x190660['_evalUrl'](_0x56ea2c['src']):_0x2ad078(_0x56ea2c['textContent']['replace'](_0x5799a9,''),_0x3a9fc9));

}
}return _0x46917d;

}function _0x55b2a1(_0x4e6e95,_0x585ac0,_0x14b0cd){
for(var _0x25f996=_0x585ac0?_0x190660['filter'](_0x585ac0,_0x4e6e95):_0x4e6e95,_0x14c010=0x0;
null!=(_0x585ac0=_0x25f996[_0x14c010]);
_0x14c010++)_0x14b0cd||0x1!==_0x585ac0['nodeType']||_0x190660['cleanData'](_0x184c17(_0x585ac0)),_0x585ac0['parentNode']&&(_0x14b0cd&&_0x190660['contains'](_0x585ac0['ownerDocument'],_0x585ac0)&&_0x2454a0(_0x184c17(_0x585ac0,'script')),_0x585ac0['parentNode']['removeChild'](_0x585ac0));
return _0x4e6e95;

}function _0x207b0c(_0x3da106,_0x2a6c17,_0x2ffa4d){
var _0x57f4cd,_0x594477,_0x1b6293,_0x509cc2,_0x570611=_0x3da106['style'];
return _0x2ffa4d=_0x2ffa4d||_0x56fa7c(_0x3da106),_0x2ffa4d&&(_0x509cc2=_0x2ffa4d['getPropertyValue'](_0x2a6c17)||_0x2ffa4d[_0x2a6c17],''!==_0x509cc2||_0x190660['contains'](_0x3da106['ownerDocument'],_0x3da106)||(_0x509cc2=_0x190660['style'](_0x3da106,_0x2a6c17)),!_0x26cea9['pixelMarginRight']()&&_0x348af8['test'](_0x509cc2)&&_0x76dccd['test'](_0x2a6c17)&&(_0x57f4cd=_0x570611['width'],_0x594477=_0x570611['minWidth'],_0x1b6293=_0x570611['maxWidth'],_0x570611['minWidth']=_0x570611['maxWidth']=_0x570611['width']=_0x509cc2,_0x509cc2=_0x2ffa4d['width'],_0x570611['width']=_0x57f4cd,_0x570611['minWidth']=_0x594477,_0x570611['maxWidth']=_0x1b6293)),void 0x0!==_0x509cc2?_0x509cc2+'':_0x509cc2;

}function _0xfdb2cd(_0x1954b7,_0x2dbdb1){
return{
'get':function(){
return _0x1954b7()?void delete this['get']:(this['get']=_0x2dbdb1)['apply'](this,arguments);

}
};

}function _0x3ed007(_0x3bc882){
var _0x529319=_0x190660['cssProps'][_0x3bc882];
if(!_0x529319){
var _0x529319=_0x190660['cssProps'],_0x557054;
_0x1a01aa:if(_0x557054=_0x3bc882,!(_0x557054 in _0x24e0ef)){
for(var _0x1c0676=_0x557054[0x0]['toUpperCase']()+_0x557054['slice'](0x1),_0x45a6c3=_0x163341['length'];
_0x45a6c3--;
)if(_0x557054=_0x163341[_0x45a6c3]+_0x1c0676,_0x557054 in _0x24e0ef)break _0x1a01aa;
_0x557054=void 0x0;

}_0x529319=_0x529319[_0x3bc882]=_0x557054||_0x3bc882;

}return _0x529319;

}function _0x1d3874(_0xc464a1,_0x46198f,_0x4fc1ce){
return(_0xc464a1=_0x43f9b1['exec'](_0x46198f))?Math['max'](0x0,_0xc464a1[0x2]-(_0x4fc1ce||0x0))+(_0xc464a1[0x3]||'px'):_0x46198f;

}function _0x951635(_0x1fd279,_0xfe9911,_0x24ef58,_0x3fdd0e,_0x43860f){
var _0x3ab6aa=0x0;
for(_0xfe9911=_0x24ef58===(_0x3fdd0e?'border':'content')?0x4:'width'===_0xfe9911?0x1:0x0;
0x4>_0xfe9911;
_0xfe9911+=0x2)'margin'===_0x24ef58&&(_0x3ab6aa+=_0x190660['css'](_0x1fd279,_0x24ef58+_0x1aa932[_0xfe9911],!0x0,_0x43860f)),_0x3fdd0e?('content'===_0x24ef58&&(_0x3ab6aa-=_0x190660['css'](_0x1fd279,'padding'+_0x1aa932[_0xfe9911],!0x0,_0x43860f)),'margin'!==_0x24ef58&&(_0x3ab6aa-=_0x190660['css'](_0x1fd279,'border'+_0x1aa932[_0xfe9911]+'Width',!0x0,_0x43860f))):(_0x3ab6aa+=_0x190660['css'](_0x1fd279,'padding'+_0x1aa932[_0xfe9911],!0x0,_0x43860f),'padding'!==_0x24ef58&&(_0x3ab6aa+=_0x190660['css'](_0x1fd279,'border'+_0x1aa932[_0xfe9911]+'Width',!0x0,_0x43860f)));
return _0x3ab6aa;

}function _0x373faf(_0x33048b,_0x1ff971,_0x2f0bf1){
var _0x4a82bc,_0x140166=_0x56fa7c(_0x33048b),_0x3eaf31=_0x207b0c(_0x33048b,_0x1ff971,_0x140166),_0x4bf2ec='border-box'===_0x190660['css'](_0x33048b,'boxSizing',!0x1,_0x140166);
return _0x348af8['test'](_0x3eaf31)?_0x3eaf31:(_0x4a82bc=_0x4bf2ec&&(_0x26cea9['boxSizingReliable']()||_0x3eaf31===_0x33048b['style'][_0x1ff971]),'auto'===_0x3eaf31&&(_0x3eaf31=_0x33048b['offset'+_0x1ff971[0x0]['toUpperCase']()+_0x1ff971['slice'](0x1)]),_0x3eaf31=parseFloat(_0x3eaf31)||0x0,_0x3eaf31+_0x951635(_0x33048b,_0x1ff971,_0x2f0bf1||(_0x4bf2ec?'border':'content'),_0x4a82bc,_0x140166)+'px');

}function _0x532fc1(_0x335b39,_0x47c3a4,_0x2cd3e6,_0x59301a,_0x122f16){
return new _0x532fc1['prototype']['init'](_0x335b39,_0x47c3a4,_0x2cd3e6,_0x59301a,_0x122f16);

}function _0x5d7f50(){
_0x29bd2c&&(!0x1===_0x329ab9['hidden']&&_0xddcae7['requestAnimationFrame']?_0xddcae7['requestAnimationFrame'](_0x5d7f50):_0xddcae7['setTimeout'](_0x5d7f50,_0x190660['fx']['interval']),_0x190660['fx']['tick']());

}function _0x3868d5(){
return _0xddcae7['setTimeout'](function(){
_0x54c7df=void 0x0;

}),_0x54c7df=_0x190660['now']();

}function _0x3543dc(_0x2f175f,_0x399cb0){
var _0xd7d3d4,_0x3f6f19=0x0,_0x31edbe={
'height':_0x2f175f
};
for(_0x399cb0=_0x399cb0?0x1:0x0;
0x4>_0x3f6f19;
_0x3f6f19+=0x2-_0x399cb0)_0xd7d3d4=_0x1aa932[_0x3f6f19],_0x31edbe['margin'+_0xd7d3d4]=_0x31edbe['padding'+_0xd7d3d4]=_0x2f175f;
return _0x399cb0&&(_0x31edbe['opacity']=_0x31edbe['width']=_0x2f175f),_0x31edbe;

}function _0x24f634(_0x42c41c,_0x5862fa,_0xd07b59){
for(var _0x1b80cd,_0x3c2726=(_0x2c2f9a['tweeners'][_0x5862fa]||[])['concat'](_0x2c2f9a['tweeners']['*']),_0x1c7ada=0x0,_0x69cc07=_0x3c2726['length'];
_0x1c7ada<_0x69cc07;
_0x1c7ada++)if(_0x1b80cd=_0x3c2726[_0x1c7ada]['call'](_0xd07b59,_0x5862fa,_0x42c41c))return _0x1b80cd;

}function _0x2c2f9a(_0x56b8e0,_0x3acb43,_0x114ab2){
var _0x134928,_0x281c9f,_0x571024=0x0,_0x2a3585=_0x2c2f9a['prefilters']['length'],_0x1a757d=_0x190660['Deferred']()['always'](function(){
delete _0x9b9c28['elem'];

}),_0x9b9c28=function(){
if(_0x281c9f)return!0x1;
for(var _0x53c33d=_0x54c7df||_0x3868d5(),_0x53c33d=Math['max'](0x0,_0x1c43e3['startTime']+_0x1c43e3['duration']-_0x53c33d),_0x1dbc2d=0x1-(_0x53c33d/_0x1c43e3['duration']||0x0),_0x160101=0x0,_0x501e49=_0x1c43e3['tweens']['length'];
_0x160101<_0x501e49;
_0x160101++)_0x1c43e3['tweens'][_0x160101]['run'](_0x1dbc2d);
return _0x1a757d['notifyWith'](_0x56b8e0,[_0x1c43e3,_0x1dbc2d,_0x53c33d]),0x1>_0x1dbc2d&&_0x501e49?_0x53c33d:(_0x501e49||_0x1a757d['notifyWith'](_0x56b8e0,[_0x1c43e3,0x1,0x0]),_0x1a757d['resolveWith'](_0x56b8e0,[_0x1c43e3]),!0x1);

},_0x1c43e3=_0x1a757d['promise']({
'elem':_0x56b8e0,'props':_0x190660['extend']({

},_0x3acb43),'opts':_0x190660['extend'](!0x0,{
'specialEasing':{

},'easing':_0x190660['easing']['_default']
},_0x114ab2),'originalProperties':_0x3acb43,'originalOptions':_0x114ab2,'startTime':_0x54c7df||_0x3868d5(),'duration':_0x114ab2['duration'],'tweens':[],'createTween':function(_0x2574ca,_0x33903f){
var _0x4ea5c4=_0x190660['Tween'](_0x56b8e0,_0x1c43e3['opts'],_0x2574ca,_0x33903f,_0x1c43e3['opts']['specialEasing'][_0x2574ca]||_0x1c43e3['opts']['easing']);
return _0x1c43e3['tweens']['push'](_0x4ea5c4),_0x4ea5c4;

},'stop':function(_0x27c8e6){
var _0x5aa57e=0x0,_0x16b838=_0x27c8e6?_0x1c43e3['tweens']['length']:0x0;
if(_0x281c9f)return this;
for(_0x281c9f=!0x0;
_0x5aa57e<_0x16b838;
_0x5aa57e++)_0x1c43e3['tweens'][_0x5aa57e]['run'](0x1);
return _0x27c8e6?(_0x1a757d['notifyWith'](_0x56b8e0,[_0x1c43e3,0x1,0x0]),_0x1a757d['resolveWith'](_0x56b8e0,[_0x1c43e3,_0x27c8e6])):_0x1a757d['rejectWith'](_0x56b8e0,[_0x1c43e3,_0x27c8e6]),this;

}
});
_0x3acb43=_0x1c43e3['props'],_0x114ab2=_0x1c43e3['opts']['specialEasing'];
var _0x50da53,_0x3f104,_0x24611c,_0x371586;
for(_0x134928 in _0x3acb43)if(_0x50da53=_0x190660['camelCase'](_0x134928),_0x3f104=_0x114ab2[_0x50da53],_0x24611c=_0x3acb43[_0x134928],Array['isArray'](_0x24611c)&&(_0x3f104=_0x24611c[0x1],_0x24611c=_0x3acb43[_0x134928]=_0x24611c[0x0]),_0x134928!==_0x50da53&&(_0x3acb43[_0x50da53]=_0x24611c,delete _0x3acb43[_0x134928]),_0x371586=_0x190660['cssHooks'][_0x50da53],_0x371586&&'expand'in _0x371586){
for(_0x134928 in(_0x24611c=_0x371586['expand'](_0x24611c),delete _0x3acb43[_0x50da53],_0x24611c))_0x134928 in _0x3acb43||(_0x3acb43[_0x134928]=_0x24611c[_0x134928],_0x114ab2[_0x134928]=_0x3f104);

}else _0x114ab2[_0x50da53]=_0x3f104;
for(;
_0x571024<_0x2a3585;
_0x571024++)if(_0x134928=_0x2c2f9a['prefilters'][_0x571024]['call'](_0x1c43e3,_0x56b8e0,_0x3acb43,_0x1c43e3['opts']))return _0x190660['isFunction'](_0x134928['stop'])&&(_0x190660['_queueHooks'](_0x1c43e3['elem'],_0x1c43e3['opts']['queue'])['stop']=_0x190660['proxy'](_0x134928['stop'],_0x134928)),_0x134928;
return _0x190660['map'](_0x3acb43,_0x24f634,_0x1c43e3),_0x190660['isFunction'](_0x1c43e3['opts']['start'])&&_0x1c43e3['opts']['start']['call'](_0x56b8e0,_0x1c43e3),_0x1c43e3['progress'](_0x1c43e3['opts']['progress'])['done'](_0x1c43e3['opts']['done'],_0x1c43e3['opts']['complete'])['fail'](_0x1c43e3['opts']['fail'])['always'](_0x1c43e3['opts']['always']),_0x190660['fx']['timer'](_0x190660['extend'](_0x9b9c28,{
'elem':_0x56b8e0,'anim':_0x1c43e3,'queue':_0x1c43e3['opts']['queue']
})),_0x1c43e3;

}function _0x246f4c(_0x3032e8){
return(_0x3032e8['match'](_0x21289f)||[])['join']('\x20');

}function _0x324345(_0x5a9396){
return _0x5a9396['getAttribute']&&_0x5a9396['getAttribute']('class')||'';

}function _0x4abefc(_0x281b45,_0x576ea2,_0x36a279,_0x4b9150){
var _0xe42316;
if(Array['isArray'](_0x576ea2))_0x190660['each'](_0x576ea2,function(_0x441a90,_0x20d930){
_0x36a279||_0x3f4733['test'](_0x281b45)?_0x4b9150(_0x281b45,_0x20d930):_0x4abefc(_0x281b45+'['+('object'==typeof _0x20d930&&null!=_0x20d930?_0x441a90:'')+']',_0x20d930,_0x36a279,_0x4b9150);

});
else{
if(_0x36a279||'object'!==_0x190660['type'](_0x576ea2))_0x4b9150(_0x281b45,_0x576ea2);
else{
for(_0xe42316 in _0x576ea2)_0x4abefc(_0x281b45+'['+_0xe42316+']',_0x576ea2[_0xe42316],_0x36a279,_0x4b9150);

}
}
}function _0x31e298(_0x9c0780){
return function(_0x2ea22d,_0x513b11){
'string'!=typeof _0x2ea22d&&(_0x513b11=_0x2ea22d,_0x2ea22d='*');
var _0x2e8f3b,_0x583b9a=0x0,_0x261382=_0x2ea22d['toLowerCase']()['match'](_0x21289f)||[];
if(_0x190660['isFunction'](_0x513b11)){
for(;
_0x2e8f3b=_0x261382[_0x583b9a++];
)'+'===_0x2e8f3b[0x0]?(_0x2e8f3b=_0x2e8f3b['slice'](0x1)||'*',(_0x9c0780[_0x2e8f3b]=_0x9c0780[_0x2e8f3b]||[])['unshift'](_0x513b11)):(_0x9c0780[_0x2e8f3b]=_0x9c0780[_0x2e8f3b]||[])['push'](_0x513b11);

}
};

}function _0x4df4f3(_0x5560df,_0x31fd51,_0x489e72,_0x33a0d5){
function _0x171ed7(_0x143646){
var _0x11e4cb;
return _0x4d68b1[_0x143646]=!0x0,_0x190660['each'](_0x5560df[_0x143646]||[],function(_0x39ec9a,_0x1dbaac){
var _0x1a8454=_0x1dbaac(_0x31fd51,_0x489e72,_0x33a0d5);
return'string'!=typeof _0x1a8454||_0x399299||_0x4d68b1[_0x1a8454]?_0x399299?!(_0x11e4cb=_0x1a8454):void 0x0:(_0x31fd51['dataTypes']['unshift'](_0x1a8454),_0x171ed7(_0x1a8454),!0x1);

}),_0x11e4cb;

}var _0x4d68b1={

},_0x399299=_0x5560df===_0x54983d;
return _0x171ed7(_0x31fd51['dataTypes'][0x0])||!_0x4d68b1['*']&&_0x171ed7('*');

}function _0x4d27a5(_0x4d78c3,_0xb7aae7){
var _0x5a0cf1,_0x1ac8f4,_0x3e6a72=_0x190660['ajaxSettings']['flatOptions']||{

};
for(_0x5a0cf1 in _0xb7aae7)void 0x0!==_0xb7aae7[_0x5a0cf1]&&((_0x3e6a72[_0x5a0cf1]?_0x4d78c3:_0x1ac8f4||(_0x1ac8f4={

}))[_0x5a0cf1]=_0xb7aae7[_0x5a0cf1]);
return _0x1ac8f4&&_0x190660['extend'](!0x0,_0x4d78c3,_0x1ac8f4),_0x4d78c3;

}var _0x57cc2f=[],_0x329ab9=_0xddcae7['document'],_0x38cf81=Object['getPrototypeOf'],_0xe64bfa=_0x57cc2f['slice'],_0x5891f9=_0x57cc2f['concat'],_0xdf6147=_0x57cc2f['push'],_0x381c19=_0x57cc2f['indexOf'],_0x55efc1={

},_0x23882f=_0x55efc1['toString'],_0x1275ef=_0x55efc1['hasOwnProperty'],_0x887287=_0x1275ef['toString'],_0x4bd506=_0x887287['call'](Object),_0x26cea9={

},_0x190660=function(_0x496ba2,_0x4bebe7){
return new _0x190660['fn']['init'](_0x496ba2,_0x4bebe7);

},_0x3916db=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x1ed83a=/^-ms-/,_0x27fece=/-([a-z])/g,_0x436e4=function(_0x15a659,_0x5c8da1){
return _0x5c8da1['toUpperCase']();

};
_0x190660['fn']=_0x190660['prototype']={
'jquery':'3.2.1','constructor':_0x190660,'length':0x0,'toArray':function(){
return _0xe64bfa['call'](this);

},'get':function(_0x597e28){
return null==_0x597e28?_0xe64bfa['call'](this):0x0>_0x597e28?this[_0x597e28+this['length']]:this[_0x597e28];

},'pushStack':function(_0x47a350){
return _0x47a350=_0x190660['merge'](this['constructor'](),_0x47a350),(_0x47a350['prevObject']=this,_0x47a350);

},'each':function(_0x3bbef2){
return _0x190660['each'](this,_0x3bbef2);

},'map':function(_0x57b9b9){
return this['pushStack'](_0x190660['map'](this,function(_0x557fdc,_0x3422da){
return _0x57b9b9['call'](_0x557fdc,_0x3422da,_0x557fdc);

}));

},'slice':function(){
return this['pushStack'](_0xe64bfa['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x3c6202){
var _0x5507b8=this['length'];
return _0x3c6202=+_0x3c6202+(0x0>_0x3c6202?_0x5507b8:0x0),this['pushStack'](0x0<=_0x3c6202&&_0x3c6202<_0x5507b8?[this[_0x3c6202]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0xdf6147,'sort':_0x57cc2f['sort'],'splice':_0x57cc2f['splice']
},_0x190660['extend']=_0x190660['fn']['extend']=function(){
var _0x40a75e,_0x574813,_0x279453,_0x4cd25e,_0x3687ea,_0x162060,_0x2471ca=arguments[0x0]||{

},_0x12732b=0x1,_0x1b7964=arguments['length'],_0x3f70ec=!0x1;
'boolean'==typeof _0x2471ca&&(_0x3f70ec=_0x2471ca,_0x2471ca=arguments[_0x12732b]||{

},_0x12732b++),'object'==typeof _0x2471ca||_0x190660['isFunction'](_0x2471ca)||(_0x2471ca={

});
for(_0x12732b===_0x1b7964&&(_0x2471ca=this,_0x12732b--);
_0x12732b<_0x1b7964;
_0x12732b++)if(null!=(_0x40a75e=arguments[_0x12732b])){
for(_0x574813 in _0x40a75e)_0x279453=_0x2471ca[_0x574813],_0x4cd25e=_0x40a75e[_0x574813],_0x2471ca!==_0x4cd25e&&(_0x3f70ec&&_0x4cd25e&&(_0x190660['isPlainObject'](_0x4cd25e)||(_0x3687ea=Array['isArray'](_0x4cd25e)))?(_0x3687ea?(_0x3687ea=!0x1,_0x162060=_0x279453&&Array['isArray'](_0x279453)?_0x279453:[]):_0x162060=_0x279453&&_0x190660['isPlainObject'](_0x279453)?_0x279453:{

},_0x2471ca[_0x574813]=_0x190660['extend'](_0x3f70ec,_0x162060,_0x4cd25e)):void 0x0!==_0x4cd25e&&(_0x2471ca[_0x574813]=_0x4cd25e));

}return _0x2471ca;

},_0x190660['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x450c6f){
throw Error(_0x450c6f);

},'noop':function(){

},'isFunction':function(_0x18c3a4){
return'function'===_0x190660['type'](_0x18c3a4);

},'isWindow':function(_0x561c3d){
return null!=_0x561c3d&&_0x561c3d===_0x561c3d['window'];

},'isNumeric':function(_0x5ae186){
var _0x38a211=_0x190660['type'](_0x5ae186);
return('number'===_0x38a211||'string'===_0x38a211)&&!isNaN(_0x5ae186-parseFloat(_0x5ae186));

},'isPlainObject':function(_0x3caa67){
var _0x3d747e,_0xecba52;
return!(!_0x3caa67||'[object\x20Object]'!==_0x23882f['call'](_0x3caa67))&&(!(_0x3d747e=_0x38cf81(_0x3caa67))||(_0xecba52=_0x1275ef['call'](_0x3d747e,'constructor')&&_0x3d747e['constructor'],'function'==typeof _0xecba52&&_0x887287['call'](_0xecba52)===_0x4bd506));

},'isEmptyObject':function(_0x5038ba){
for(var _0x5e9ebc in _0x5038ba)return!0x1;
return!0x0;

},'type':function(_0x30f22d){
return null==_0x30f22d?_0x30f22d+'':'object'==typeof _0x30f22d||'function'==typeof _0x30f22d?_0x55efc1[_0x23882f['call'](_0x30f22d)]||'object':typeof _0x30f22d;

},'globalEval':function(_0x252589){
_0x2ad078(_0x252589);

},'camelCase':function(_0x2e59f9){
return _0x2e59f9['replace'](_0x1ed83a,'ms-')['replace'](_0x27fece,_0x436e4);

},'each':function(_0x14273e,_0xfe2316){
var _0x68f24,_0xe2c914=0x0;
if(_0x312d80(_0x14273e)){
for(_0x68f24=_0x14273e['length'];
_0xe2c914<_0x68f24&&!0x1!==_0xfe2316['call'](_0x14273e[_0xe2c914],_0xe2c914,_0x14273e[_0xe2c914]);
_0xe2c914++);

}else{
for(_0xe2c914 in _0x14273e)if(!0x1===_0xfe2316['call'](_0x14273e[_0xe2c914],_0xe2c914,_0x14273e[_0xe2c914]))break;

}return _0x14273e;

},'trim':function(_0x22bb86){
return null==_0x22bb86?'':(_0x22bb86+'')['replace'](_0x3916db,'');

},'makeArray':function(_0x425ee9,_0xc94f5f){
var _0x10373c=_0xc94f5f||[];
return null!=_0x425ee9&&(_0x312d80(Object(_0x425ee9))?_0x190660['merge'](_0x10373c,'string'==typeof _0x425ee9?[_0x425ee9]:_0x425ee9):_0xdf6147['call'](_0x10373c,_0x425ee9)),_0x10373c;

},'inArray':function(_0x5e1f0c,_0x1d06c1,_0x2114f2){
return null==_0x1d06c1?-0x1:_0x381c19['call'](_0x1d06c1,_0x5e1f0c,_0x2114f2);

},'merge':function(_0x556b53,_0x16820f){
for(var _0x5a3088=+_0x16820f['length'],_0x42ee86=0x0,_0x32158e=_0x556b53['length'];
_0x42ee86<_0x5a3088;
_0x42ee86++)_0x556b53[_0x32158e++]=_0x16820f[_0x42ee86];
return _0x556b53['length']=_0x32158e,_0x556b53;

},'grep':function(_0x1349cf,_0x28e900,_0x3cb84e){
for(var _0x44ebe8=[],_0x1d027b=0x0,_0x2d9a98=_0x1349cf['length'],_0x13b063=!_0x3cb84e;
_0x1d027b<_0x2d9a98;
_0x1d027b++)_0x3cb84e=!_0x28e900(_0x1349cf[_0x1d027b],_0x1d027b),_0x3cb84e!==_0x13b063&&_0x44ebe8['push'](_0x1349cf[_0x1d027b]);
return _0x44ebe8;

},'map':function(_0x25a2b0,_0x35d423,_0x1a051b){
var _0x280c6c,_0x64d2c7,_0xd08632=0x0,_0x486ae6=[];
if(_0x312d80(_0x25a2b0)){
for(_0x280c6c=_0x25a2b0['length'];
_0xd08632<_0x280c6c;
_0xd08632++)_0x64d2c7=_0x35d423(_0x25a2b0[_0xd08632],_0xd08632,_0x1a051b),null!=_0x64d2c7&&_0x486ae6['push'](_0x64d2c7);

}else{
for(_0xd08632 in _0x25a2b0)_0x64d2c7=_0x35d423(_0x25a2b0[_0xd08632],_0xd08632,_0x1a051b),null!=_0x64d2c7&&_0x486ae6['push'](_0x64d2c7);

}return _0x5891f9['apply']([],_0x486ae6);

},'guid':0x1,'proxy':function(_0x305b05,_0x46eb06){
var _0x1470a5,_0x520cb1,_0x36acc0;
if('string'==typeof _0x46eb06&&(_0x1470a5=_0x305b05[_0x46eb06],_0x46eb06=_0x305b05,_0x305b05=_0x1470a5),_0x190660['isFunction'](_0x305b05))return _0x520cb1=_0xe64bfa['call'](arguments,0x2),_0x36acc0=function(){
return _0x305b05['apply'](_0x46eb06||this,_0x520cb1['concat'](_0xe64bfa['call'](arguments)));

},_0x36acc0['guid']=_0x305b05['guid']=_0x305b05['guid']||_0x190660['guid']++,_0x36acc0;

},'now':Date['now'],'support':_0x26cea9
}),'function'==typeof Symbol&&(_0x190660['fn'][Symbol['iterator']]=_0x57cc2f[Symbol['iterator']]),_0x190660['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x402165,_0x157403){
_0x55efc1['[object\x20'+_0x157403+']']=_0x157403['toLowerCase']();

});
var _0x2c9168,_0x5262c9=_0xddcae7,_0x2bbde0=function(_0x477634,_0x1acd10,_0x2f14e5,_0x227695){
var _0x587706,_0x19cb51,_0x21a8cc,_0x4f9488,_0x208d73,_0x4e3793=_0x1acd10&&_0x1acd10['ownerDocument'],_0x2b9967=_0x1acd10?_0x1acd10['nodeType']:0x9;
if(_0x2f14e5=_0x2f14e5||[],'string'!=typeof _0x477634||!_0x477634||0x1!==_0x2b9967&&0x9!==_0x2b9967&&0xb!==_0x2b9967)return _0x2f14e5;
if(!_0x227695&&((_0x1acd10?_0x1acd10['ownerDocument']||_0x1acd10:_0x415bcc)!==_0x4c61ac&&_0x43db6d(_0x1acd10),_0x1acd10=_0x1acd10||_0x4c61ac,_0x23e6fd)){
if(0xb!==_0x2b9967&&(_0x4f9488=_0x52caa8['exec'](_0x477634))){
if(_0x587706=_0x4f9488[0x1]){
if(0x9===_0x2b9967){
if(!(_0x19cb51=_0x1acd10['getElementById'](_0x587706)))return _0x2f14e5;
if(_0x19cb51['id']===_0x587706)return _0x2f14e5['push'](_0x19cb51),_0x2f14e5;

}else{
if(_0x4e3793&&(_0x19cb51=_0x4e3793['getElementById'](_0x587706))&&_0x3ffe36(_0x1acd10,_0x19cb51)&&_0x19cb51['id']===_0x587706)return _0x2f14e5['push'](_0x19cb51),_0x2f14e5;

}
}else{
if(_0x4f9488[0x2])return _0x2ef355['apply'](_0x2f14e5,_0x1acd10['getElementsByTagName'](_0x477634)),_0x2f14e5;
if((_0x587706=_0x4f9488[0x3])&&_0x15f6ae['getElementsByClassName']&&_0x1acd10['getElementsByClassName'])return _0x2ef355['apply'](_0x2f14e5,_0x1acd10['getElementsByClassName'](_0x587706)),_0x2f14e5;

}
}if(_0x15f6ae['qsa']&&!_0xd22ee1[_0x477634+'\x20']&&(!_0x3cdc0e||!_0x3cdc0e['test'](_0x477634))){
if(0x1!==_0x2b9967)_0x4e3793=_0x1acd10,_0x208d73=_0x477634;
else{
if('object'!==_0x1acd10['nodeName']['toLowerCase']()){
(_0x21a8cc=_0x1acd10['getAttribute']('id'))?_0x21a8cc=_0x21a8cc['replace'](_0x12df93,_0x5da35e):_0x1acd10['setAttribute']('id',_0x21a8cc=_0x5affc5),_0x19cb51=_0x5b52cc(_0x477634);
for(_0x587706=_0x19cb51['length'];
_0x587706--;
)_0x19cb51[_0x587706]='#'+_0x21a8cc+'\x20'+_0x2a50a3(_0x19cb51[_0x587706]);
_0x208d73=_0x19cb51['join'](','),_0x4e3793=_0x277a9a['test'](_0x477634)&&_0xac1a57(_0x1acd10['parentNode'])||_0x1acd10;

}
}if(_0x208d73)try{
return _0x2ef355['apply'](_0x2f14e5,_0x4e3793['querySelectorAll'](_0x208d73)),_0x2f14e5;

}catch(_0x579283){

}finally{
_0x21a8cc===_0x5affc5&&_0x1acd10['removeAttribute']('id');

}
}
}return _0x2d0f31(_0x477634['replace'](_0x2cafbb,'$1'),_0x1acd10,_0x2f14e5,_0x227695);

},_0x1bfb62=function(){
function _0x34b2dc(_0x23e6bc,_0xf143fc){
return _0x2207ba['push'](_0x23e6bc+'\x20')>_0x51e121['cacheLength']&&delete _0x34b2dc[_0x2207ba['shift']()],_0x34b2dc[_0x23e6bc+'\x20']=_0xf143fc;

}var _0x2207ba=[];
return _0x34b2dc;

},_0x2597af=function(_0x54fe28){
return _0x54fe28[_0x5affc5]=!0x0,_0x54fe28;

},_0x3dd661=function(_0x153eef){
var _0x3623d5=_0x4c61ac['createElement']('fieldset');
try{
return!!_0x153eef(_0x3623d5);

}catch(_0x13d5ef){
return!0x1;

}finally{
_0x3623d5['parentNode']&&_0x3623d5['parentNode']['removeChild'](_0x3623d5);

}
},_0x4e3fee=function(_0x1bc159,_0x4ecd24){
for(var _0x5a6831=_0x1bc159['split']('|'),_0xe0e3cd=_0x5a6831['length'];
_0xe0e3cd--;
)_0x51e121['attrHandle'][_0x5a6831[_0xe0e3cd]]=_0x4ecd24;

},_0x16a069=function(_0x556ef8,_0x488adc){
var _0x4e0cb5=_0x488adc&&_0x556ef8,_0x5193cb=_0x4e0cb5&&0x1===_0x556ef8['nodeType']&&0x1===_0x488adc['nodeType']&&_0x556ef8['sourceIndex']-_0x488adc['sourceIndex'];
if(_0x5193cb)return _0x5193cb;
if(_0x4e0cb5){
for(;
_0x4e0cb5=_0x4e0cb5['nextSibling'];
)if(_0x4e0cb5===_0x488adc)return-0x1;

}return _0x556ef8?0x1:-0x1;

},_0x2a008f=function(_0x130147){
return function(_0x45c1ac){
return'input'===_0x45c1ac['nodeName']['toLowerCase']()&&_0x45c1ac['type']===_0x130147;

};

},_0x12c6c6=function(_0x5879f9){
return function(_0x1d9c7b){
var _0x2f18dc=_0x1d9c7b['nodeName']['toLowerCase']();
return('input'===_0x2f18dc||'button'===_0x2f18dc)&&_0x1d9c7b['type']===_0x5879f9;

};

},_0x315bf5=function(_0x23701f){
return function(_0x247fc2){
return'form'in _0x247fc2?_0x247fc2['parentNode']&&!0x1===_0x247fc2['disabled']?'label'in _0x247fc2?'label'in _0x247fc2['parentNode']?_0x247fc2['parentNode']['disabled']===_0x23701f:_0x247fc2['disabled']===_0x23701f:_0x247fc2['isDisabled']===_0x23701f||_0x247fc2['isDisabled']!==!_0x23701f&&_0x57d66c(_0x247fc2)===_0x23701f:_0x247fc2['disabled']===_0x23701f:'label'in _0x247fc2&&_0x247fc2['disabled']===_0x23701f;

};

},_0x1d243a=function(_0x2f32fd){
return _0x2597af(function(_0x447d41){
return _0x447d41=+_0x447d41,_0x2597af(function(_0x124d69,_0x235d74){
for(var _0x5c652c,_0x3d2083=_0x2f32fd([],_0x124d69['length'],_0x447d41),_0x69b927=_0x3d2083['length'];
_0x69b927--;
)_0x124d69[_0x5c652c=_0x3d2083[_0x69b927]]&&(_0x124d69[_0x5c652c]=!(_0x235d74[_0x5c652c]=_0x124d69[_0x5c652c]));

});

});

},_0xac1a57=function(_0x10faf4){
return _0x10faf4&&'undefined'!=typeof _0x10faf4['getElementsByTagName']&&_0x10faf4;

},_0x433372=function(){

},_0x2a50a3=function(_0x2d029c){
for(var _0x1373ef=0x0,_0x37aefe=_0x2d029c['length'],_0x3e3cd2='';
_0x1373ef<_0x37aefe;
_0x1373ef++)_0x3e3cd2+=_0x2d029c[_0x1373ef]['value'];
return _0x3e3cd2;

},_0x5c821c=function(_0x2308ad,_0x2f461c,_0xfdce02){
var _0x33e13b=_0x2f461c['dir'],_0x206117=_0x2f461c['next'],_0x32da19=_0x206117||_0x33e13b,_0x36b50c=_0xfdce02&&'parentNode'===_0x32da19,_0x2cc842=_0x2ca32b++;
return _0x2f461c['first']?function(_0x2d7ff1,_0x26aafa,_0x5a15fd){
for(;
_0x2d7ff1=_0x2d7ff1[_0x33e13b];
)if(0x1===_0x2d7ff1['nodeType']||_0x36b50c)return _0x2308ad(_0x2d7ff1,_0x26aafa,_0x5a15fd);
return!0x1;

}:function(_0x20d1dd,_0x255023,_0x2dae37){
var _0x1ddbaa,_0x46f681,_0x406b52,_0x54f867=[_0xcc831c,_0x2cc842];
if(_0x2dae37)for(;
_0x20d1dd=_0x20d1dd[_0x33e13b];
){
if((0x1===_0x20d1dd['nodeType']||_0x36b50c)&&_0x2308ad(_0x20d1dd,_0x255023,_0x2dae37))return!0x0;

}else{
for(;
_0x20d1dd=_0x20d1dd[_0x33e13b];
)if(0x1===_0x20d1dd['nodeType']||_0x36b50c){
if(_0x406b52=_0x20d1dd[_0x5affc5]||(_0x20d1dd[_0x5affc5]={

}),_0x46f681=_0x406b52[_0x20d1dd['uniqueID']]||(_0x406b52[_0x20d1dd['uniqueID']]={

}),_0x206117&&_0x206117===_0x20d1dd['nodeName']['toLowerCase']())_0x20d1dd=_0x20d1dd[_0x33e13b]||_0x20d1dd;
else{
if((_0x1ddbaa=_0x46f681[_0x32da19])&&_0x1ddbaa[0x0]===_0xcc831c&&_0x1ddbaa[0x1]===_0x2cc842)return _0x54f867[0x2]=_0x1ddbaa[0x2];
if(_0x46f681[_0x32da19]=_0x54f867,_0x54f867[0x2]=_0x2308ad(_0x20d1dd,_0x255023,_0x2dae37))return!0x0;

}
}
}return!0x1;

};

},_0x297b73=function(_0x3f0153){
return 0x1<_0x3f0153['length']?function(_0x4bb422,_0x11340f,_0xa74571){
for(var _0x19f0e8=_0x3f0153['length'];
_0x19f0e8--;
)if(!_0x3f0153[_0x19f0e8](_0x4bb422,_0x11340f,_0xa74571))return!0x1;
return!0x0;

}:_0x3f0153[0x0];

},_0x3b44d7=function(_0xa77d75,_0x2f14e8,_0xebaa19,_0x4186d3,_0x2fdff6){
for(var _0x50b495,_0x1d2b36=[],_0x55e1be=0x0,_0xb28b87=_0xa77d75['length'],_0x3c589e=null!=_0x2f14e8;
_0x55e1be<_0xb28b87;
_0x55e1be++)(_0x50b495=_0xa77d75[_0x55e1be])&&(_0xebaa19&&!_0xebaa19(_0x50b495,_0x4186d3,_0x2fdff6)||(_0x1d2b36['push'](_0x50b495),_0x3c589e&&_0x2f14e8['push'](_0x55e1be)));
return _0x1d2b36;

},_0x387bd9=function(_0x535c53,_0x4b1f89,_0x2f4c90,_0x26af09,_0x2e54c1,_0x1709f7){
return _0x26af09&&!_0x26af09[_0x5affc5]&&(_0x26af09=_0x387bd9(_0x26af09)),_0x2e54c1&&!_0x2e54c1[_0x5affc5]&&(_0x2e54c1=_0x387bd9(_0x2e54c1,_0x1709f7)),_0x2597af(function(_0x2ad4d4,_0x5a0806,_0x423610,_0x1fbffc){
var _0x340d1a,_0x523ec6,_0x10f894=[],_0x104a9c=[],_0x17e1e2=_0x5a0806['length'],_0x375f98;
if(!(_0x375f98=_0x2ad4d4)){
_0x375f98=_0x4b1f89||'*';
for(var _0x4f43c0=_0x423610['nodeType']?[_0x423610]:_0x423610,_0x2d6197=[],_0x11825e=0x0,_0x428e86=_0x4f43c0['length'];
_0x11825e<_0x428e86;
_0x11825e++)_0x2bbde0(_0x375f98,_0x4f43c0[_0x11825e],_0x2d6197);
_0x375f98=_0x2d6197;

}_0x375f98=!_0x535c53||!_0x2ad4d4&&_0x4b1f89?_0x375f98:_0x3b44d7(_0x375f98,_0x10f894,_0x535c53,_0x423610,_0x1fbffc),_0x4f43c0=_0x2f4c90?_0x2e54c1||(_0x2ad4d4?_0x535c53:_0x17e1e2||_0x26af09)?[]:_0x5a0806:_0x375f98;
if(_0x2f4c90&&_0x2f4c90(_0x375f98,_0x4f43c0,_0x423610,_0x1fbffc),_0x26af09){
_0x340d1a=_0x3b44d7(_0x4f43c0,_0x104a9c),_0x26af09(_0x340d1a,[],_0x423610,_0x1fbffc);
for(_0x423610=_0x340d1a['length'];
_0x423610--;
)(_0x523ec6=_0x340d1a[_0x423610])&&(_0x4f43c0[_0x104a9c[_0x423610]]=!(_0x375f98[_0x104a9c[_0x423610]]=_0x523ec6));

}if(_0x2ad4d4){
if(_0x2e54c1||_0x535c53){
if(_0x2e54c1){
_0x340d1a=[];
for(_0x423610=_0x4f43c0['length'];
_0x423610--;
)(_0x523ec6=_0x4f43c0[_0x423610])&&_0x340d1a['push'](_0x375f98[_0x423610]=_0x523ec6);
_0x2e54c1(null,_0x4f43c0=[],_0x340d1a,_0x1fbffc);

}for(_0x423610=_0x4f43c0['length'];
_0x423610--;
)(_0x523ec6=_0x4f43c0[_0x423610])&&-0x1<(_0x340d1a=_0x2e54c1?_0x4ea834(_0x2ad4d4,_0x523ec6):_0x10f894[_0x423610])&&(_0x2ad4d4[_0x340d1a]=!(_0x5a0806[_0x340d1a]=_0x523ec6));

}
}else _0x4f43c0=_0x3b44d7(_0x4f43c0===_0x5a0806?_0x4f43c0['splice'](_0x17e1e2,_0x4f43c0['length']):_0x4f43c0),_0x2e54c1?_0x2e54c1(null,_0x5a0806,_0x4f43c0,_0x1fbffc):_0x2ef355['apply'](_0x5a0806,_0x4f43c0);

});

},_0x8c8240=function(_0xa15512){
var _0x45bca6,_0x21ef0d,_0x211321,_0x2a1640=_0xa15512['length'],_0x50c7ed=_0x51e121['relative'][_0xa15512[0x0]['type']];
_0x21ef0d=_0x50c7ed||_0x51e121['relative']['\x20'];
for(var _0x4dba82=_0x50c7ed?0x1:0x0,_0x85276f=_0x5c821c(function(_0x4834b1){
return _0x4834b1===_0x45bca6;

},_0x21ef0d,!0x0),_0x184a08=_0x5c821c(function(_0x3067e4){
return-0x1<_0x4ea834(_0x45bca6,_0x3067e4);

},_0x21ef0d,!0x0),_0x2df605=[function(_0x2caa71,_0x4816ad,_0x479ccf){
return _0x2caa71=!_0x50c7ed&&(_0x479ccf||_0x4816ad!==_0x24234e)||((_0x45bca6=_0x4816ad)['nodeType']?_0x85276f(_0x2caa71,_0x4816ad,_0x479ccf):_0x184a08(_0x2caa71,_0x4816ad,_0x479ccf)),(_0x45bca6=null,_0x2caa71);

}];
_0x4dba82<_0x2a1640;
_0x4dba82++)if(_0x21ef0d=_0x51e121['relative'][_0xa15512[_0x4dba82]['type']])_0x2df605=[_0x5c821c(_0x297b73(_0x2df605),_0x21ef0d)];
else{
if(_0x21ef0d=_0x51e121['filter'][_0xa15512[_0x4dba82]['type']]['apply'](null,_0xa15512[_0x4dba82]['matches']),_0x21ef0d[_0x5affc5]){
for(_0x211321=++_0x4dba82;
_0x211321<_0x2a1640&&!_0x51e121['relative'][_0xa15512[_0x211321]['type']];
_0x211321++);
return _0x387bd9(0x1<_0x4dba82&&_0x297b73(_0x2df605),0x1<_0x4dba82&&_0x2a50a3(_0xa15512['slice'](0x0,_0x4dba82-0x1)['concat']({
'value':'\x20'===_0xa15512[_0x4dba82-0x2]['type']?'*':''
}))['replace'](_0x2cafbb,'$1'),_0x21ef0d,_0x4dba82<_0x211321&&_0x8c8240(_0xa15512['slice'](_0x4dba82,_0x211321)),_0x211321<_0x2a1640&&_0x8c8240(_0xa15512=_0xa15512['slice'](_0x211321)),_0x211321<_0x2a1640&&_0x2a50a3(_0xa15512));

}_0x2df605['push'](_0x21ef0d);

}return _0x297b73(_0x2df605);

},_0x57b18f,_0x15f6ae,_0x51e121,_0x4193b5,_0x1515b2,_0x5b52cc,_0x530a83,_0x2d0f31,_0x24234e,_0x13b0bc,_0x462e34,_0x43db6d,_0x4c61ac,_0x5a1184,_0x23e6fd,_0x3cdc0e,_0x573e04,_0x4a24dd,_0x3ffe36,_0x5affc5='sizzle'+0x1*new Date(),_0x415bcc=_0x5262c9['document'],_0xcc831c=0x0,_0x2ca32b=0x0,_0x13a744=_0x1bfb62(),_0x5bee0d=_0x1bfb62(),_0xd22ee1=_0x1bfb62(),_0x25eaef=function(_0x2ac4b3,_0x2844d5){
return _0x2ac4b3===_0x2844d5&&(_0x462e34=!0x0),0x0;

},_0x4a45e8={

}['hasOwnProperty'],_0xbca22=[],_0x1d59a1=_0xbca22['pop'],_0x3475b4=_0xbca22['push'],_0x2ef355=_0xbca22['push'],_0xf92ac7=_0xbca22['slice'],_0x4ea834=function(_0x4753e4,_0x2c9039){
for(var _0x4152f1=0x0,_0xfb24cd=_0x4753e4['length'];
_0x4152f1<_0xfb24cd;
_0x4152f1++)if(_0x4753e4[_0x4152f1]===_0x2c9039)return _0x4152f1;
return-0x1;

},_0x23c7f4=/[\x20\t\r\n\f]+/g,_0x2cafbb=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x2042aa=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x49b22c=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x3cc3b4=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x2916b9=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x56dfb4=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x1d7df3={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x417a35=/^(?:input|select|textarea|button)$/i,_0x10af92=/^h\d$/i,_0x3ef776=/^[^{
]+\{
\s*\[native \w/,_0x52caa8=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x277a9a=/[+~]/,_0x113910=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x20156c=function(_0x1120b1,_0x5abacf,_0x428e43){
return _0x1120b1='0x'+_0x5abacf-0x10000,_0x1120b1!==_0x1120b1||_0x428e43?_0x5abacf:0x0>_0x1120b1?String['fromCharCode'](_0x1120b1+0x10000):String['fromCharCode'](_0x1120b1>>0xa|0xd800,0x3ff&_0x1120b1|0xdc00);

},_0x12df93=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x5da35e=function(_0x39a37c,_0x29c535){
return _0x29c535?'\x00'===_0x39a37c?'�':_0x39a37c['slice'](0x0,-0x1)+'\x5c'+_0x39a37c['charCodeAt'](_0x39a37c['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x39a37c;

},_0x147972=function(){
_0x43db6d();

},_0x57d66c=_0x5c821c(function(_0x1f9ad2){
return!0x0===_0x1f9ad2['disabled']&&('form'in _0x1f9ad2||'label'in _0x1f9ad2);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x2ef355['apply'](_0xbca22=_0xf92ac7['call'](_0x415bcc['childNodes']),_0x415bcc['childNodes']),_0xbca22[_0x415bcc['childNodes']['length']]['nodeType'];

}catch(_0x27e057){
_0x2ef355={
'apply':_0xbca22['length']?function(_0x556945,_0x273d9a){
_0x3475b4['apply'](_0x556945,_0xf92ac7['call'](_0x273d9a));

}:function(_0x5205b8,_0xc52bc9){
for(var _0xf8352f=_0x5205b8['length'],_0x3bec3b=0x0;
_0x5205b8[_0xf8352f++]=_0xc52bc9[_0x3bec3b++];
);
_0x5205b8['length']=_0xf8352f-0x1;

}
};

}_0x15f6ae=_0x2bbde0['support']={

},_0x1515b2=_0x2bbde0['isXML']=function(_0x4957d6){
return _0x4957d6=_0x4957d6&&(_0x4957d6['ownerDocument']||_0x4957d6)['documentElement'],!!_0x4957d6&&'HTML'!==_0x4957d6['nodeName'];

},_0x43db6d=_0x2bbde0['setDocument']=function(_0x6e4186){
var _0x43ee7b,_0x1c2bbb;
return _0x6e4186=_0x6e4186?_0x6e4186['ownerDocument']||_0x6e4186:_0x415bcc,_0x6e4186!==_0x4c61ac&&0x9===_0x6e4186['nodeType']&&_0x6e4186['documentElement']?(_0x4c61ac=_0x6e4186,_0x5a1184=_0x4c61ac['documentElement'],_0x23e6fd=!_0x1515b2(_0x4c61ac),_0x415bcc!==_0x4c61ac&&(_0x1c2bbb=_0x4c61ac['defaultView'])&&_0x1c2bbb['top']!==_0x1c2bbb&&(_0x1c2bbb['addEventListener']?_0x1c2bbb['addEventListener']('unload',_0x147972,!0x1):_0x1c2bbb['attachEvent']&&_0x1c2bbb['attachEvent']('onunload',_0x147972)),_0x15f6ae['attributes']=_0x3dd661(function(_0x368ffc){
return _0x368ffc['className']='i',!_0x368ffc['getAttribute']('className');

}),_0x15f6ae['getElementsByTagName']=_0x3dd661(function(_0x866355){
return _0x866355['appendChild'](_0x4c61ac['createComment']('')),!_0x866355['getElementsByTagName']('*')['length'];

}),_0x15f6ae['getElementsByClassName']=_0x3ef776['test'](_0x4c61ac['getElementsByClassName']),_0x15f6ae['getById']=_0x3dd661(function(_0x890508){
return _0x5a1184['appendChild'](_0x890508)['id']=_0x5affc5,!_0x4c61ac['getElementsByName']||!_0x4c61ac['getElementsByName'](_0x5affc5)['length'];

}),_0x15f6ae['getById']?(_0x51e121['filter']['ID']=function(_0x2d93b4){
var _0x14bcf1=_0x2d93b4['replace'](_0x113910,_0x20156c);
return function(_0x27100c){
return _0x27100c['getAttribute']('id')===_0x14bcf1;

};

},_0x51e121['find']['ID']=function(_0x3b5a21,_0x2dd0b6){
if('undefined'!=typeof _0x2dd0b6['getElementById']&&_0x23e6fd){
var _0x363d21=_0x2dd0b6['getElementById'](_0x3b5a21);
return _0x363d21?[_0x363d21]:[];

}
}):(_0x51e121['filter']['ID']=function(_0x4fbeaf){
var _0x440440=_0x4fbeaf['replace'](_0x113910,_0x20156c);
return function(_0x4c277c){
return(_0x4c277c='undefined'!=typeof _0x4c277c['getAttributeNode']&&_0x4c277c['getAttributeNode']('id'))&&_0x4c277c['value']===_0x440440;

};

},_0x51e121['find']['ID']=function(_0x4a50d9,_0x1f4827){
if('undefined'!=typeof _0x1f4827['getElementById']&&_0x23e6fd){
var _0x5bff35,_0x18a557,_0x202739,_0x1c95eb=_0x1f4827['getElementById'](_0x4a50d9);
if(_0x1c95eb){
if(_0x5bff35=_0x1c95eb['getAttributeNode']('id'),_0x5bff35&&_0x5bff35['value']===_0x4a50d9)return[_0x1c95eb];
_0x202739=_0x1f4827['getElementsByName'](_0x4a50d9);
for(_0x18a557=0x0;
_0x1c95eb=_0x202739[_0x18a557++];
)if(_0x5bff35=_0x1c95eb['getAttributeNode']('id'),_0x5bff35&&_0x5bff35['value']===_0x4a50d9)return[_0x1c95eb];

}return[];

}
}),_0x51e121['find']['TAG']=_0x15f6ae['getElementsByTagName']?function(_0x5459da,_0x2d0b89){
return'undefined'!=typeof _0x2d0b89['getElementsByTagName']?_0x2d0b89['getElementsByTagName'](_0x5459da):_0x15f6ae['qsa']?_0x2d0b89['querySelectorAll'](_0x5459da):void 0x0;

}:function(_0x162cae,_0x3bac3f){
var _0x1757eb,_0x5ae1b2=[],_0x52d58a=0x0,_0x3a0251=_0x3bac3f['getElementsByTagName'](_0x162cae);
if('*'===_0x162cae){
for(;
_0x1757eb=_0x3a0251[_0x52d58a++];
)0x1===_0x1757eb['nodeType']&&_0x5ae1b2['push'](_0x1757eb);
return _0x5ae1b2;

}return _0x3a0251;

},_0x51e121['find']['CLASS']=_0x15f6ae['getElementsByClassName']&&function(_0x354427,_0x28139f){
if('undefined'!=typeof _0x28139f['getElementsByClassName']&&_0x23e6fd)return _0x28139f['getElementsByClassName'](_0x354427);

},_0x573e04=[],_0x3cdc0e=[],(_0x15f6ae['qsa']=_0x3ef776['test'](_0x4c61ac['querySelectorAll']))&&(_0x3dd661(function(_0x2321d1){
_0x5a1184['appendChild'](_0x2321d1)['innerHTML']='<a\x20id=\x27'+_0x5affc5+'\x27></a><select\x20id=\x27'+_0x5affc5+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x2321d1['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x3cdc0e['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x2321d1['querySelectorAll']('[selected]')['length']||_0x3cdc0e['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x2321d1['querySelectorAll']('[id~='+_0x5affc5+'-]')['length']||_0x3cdc0e['push']('~='),_0x2321d1['querySelectorAll'](':checked')['length']||_0x3cdc0e['push'](':checked'),_0x2321d1['querySelectorAll']('a#'+_0x5affc5+'+*')['length']||_0x3cdc0e['push']('.#.+[+~]');

}),_0x3dd661(function(_0x4d99cd){
_0x4d99cd['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x574a05=_0x4c61ac['createElement']('input');
_0x574a05['setAttribute']('type','hidden'),_0x4d99cd['appendChild'](_0x574a05)['setAttribute']('name','D'),_0x4d99cd['querySelectorAll']('[name=d]')['length']&&_0x3cdc0e['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x4d99cd['querySelectorAll'](':enabled')['length']&&_0x3cdc0e['push'](':enabled',':disabled'),_0x5a1184['appendChild'](_0x4d99cd)['disabled']=!0x0,0x2!==_0x4d99cd['querySelectorAll'](':disabled')['length']&&_0x3cdc0e['push'](':enabled',':disabled'),_0x4d99cd['querySelectorAll']('*,:x'),_0x3cdc0e['push'](',.*:');

})),(_0x15f6ae['matchesSelector']=_0x3ef776['test'](_0x4a24dd=_0x5a1184['matches']||_0x5a1184['webkitMatchesSelector']||_0x5a1184['mozMatchesSelector']||_0x5a1184['oMatchesSelector']||_0x5a1184['msMatchesSelector']))&&_0x3dd661(function(_0x5b4d72){
_0x15f6ae['disconnectedMatch']=_0x4a24dd['call'](_0x5b4d72,'*'),_0x4a24dd['call'](_0x5b4d72,'[s!=\x27\x27]:x'),_0x573e04['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x3cdc0e=_0x3cdc0e['length']&&RegExp(_0x3cdc0e['join']('|')),_0x573e04=_0x573e04['length']&&RegExp(_0x573e04['join']('|')),_0x43ee7b=_0x3ef776['test'](_0x5a1184['compareDocumentPosition']),_0x3ffe36=_0x43ee7b||_0x3ef776['test'](_0x5a1184['contains'])?function(_0x23f090,_0x1247a8){
var _0x3f6163=0x9===_0x23f090['nodeType']?_0x23f090['documentElement']:_0x23f090,_0x1dcd23=_0x1247a8&&_0x1247a8['parentNode'];
return _0x23f090===_0x1dcd23||!(!_0x1dcd23||0x1!==_0x1dcd23['nodeType']||!(_0x3f6163['contains']?_0x3f6163['contains'](_0x1dcd23):_0x23f090['compareDocumentPosition']&&0x10&_0x23f090['compareDocumentPosition'](_0x1dcd23)));

}:function(_0x69031f,_0x353015){
if(_0x353015){
for(;
_0x353015=_0x353015['parentNode'];
)if(_0x353015===_0x69031f)return!0x0;

}return!0x1;

},_0x25eaef=_0x43ee7b?function(_0x3d56bb,_0x282ae7){
if(_0x3d56bb===_0x282ae7)return _0x462e34=!0x0,0x0;
var _0x3c7463=!_0x3d56bb['compareDocumentPosition']-!_0x282ae7['compareDocumentPosition'];
return _0x3c7463?_0x3c7463:(_0x3c7463=(_0x3d56bb['ownerDocument']||_0x3d56bb)===(_0x282ae7['ownerDocument']||_0x282ae7)?_0x3d56bb['compareDocumentPosition'](_0x282ae7):0x1,0x1&_0x3c7463||!_0x15f6ae['sortDetached']&&_0x282ae7['compareDocumentPosition'](_0x3d56bb)===_0x3c7463?_0x3d56bb===_0x4c61ac||_0x3d56bb['ownerDocument']===_0x415bcc&&_0x3ffe36(_0x415bcc,_0x3d56bb)?-0x1:_0x282ae7===_0x4c61ac||_0x282ae7['ownerDocument']===_0x415bcc&&_0x3ffe36(_0x415bcc,_0x282ae7)?0x1:_0x13b0bc?_0x4ea834(_0x13b0bc,_0x3d56bb)-_0x4ea834(_0x13b0bc,_0x282ae7):0x0:0x4&_0x3c7463?-0x1:0x1);

}:function(_0x563798,_0x21eb81){
if(_0x563798===_0x21eb81)return _0x462e34=!0x0,0x0;
var _0xcd322d,_0x380324=0x0;
_0xcd322d=_0x563798['parentNode'];
var _0x222a9e=_0x21eb81['parentNode'],_0x1ba846=[_0x563798],_0x30c9fb=[_0x21eb81];
if(!_0xcd322d||!_0x222a9e)return _0x563798===_0x4c61ac?-0x1:_0x21eb81===_0x4c61ac?0x1:_0xcd322d?-0x1:_0x222a9e?0x1:_0x13b0bc?_0x4ea834(_0x13b0bc,_0x563798)-_0x4ea834(_0x13b0bc,_0x21eb81):0x0;
if(_0xcd322d===_0x222a9e)return _0x16a069(_0x563798,_0x21eb81);
for(_0xcd322d=_0x563798;
_0xcd322d=_0xcd322d['parentNode'];
)_0x1ba846['unshift'](_0xcd322d);
for(_0xcd322d=_0x21eb81;
_0xcd322d=_0xcd322d['parentNode'];
)_0x30c9fb['unshift'](_0xcd322d);
for(;
_0x1ba846[_0x380324]===_0x30c9fb[_0x380324];
)_0x380324++;
return _0x380324?_0x16a069(_0x1ba846[_0x380324],_0x30c9fb[_0x380324]):_0x1ba846[_0x380324]===_0x415bcc?-0x1:_0x30c9fb[_0x380324]===_0x415bcc?0x1:0x0;

},_0x4c61ac):_0x4c61ac;

},_0x2bbde0['matches']=function(_0x181226,_0x185d20){
return _0x2bbde0(_0x181226,null,null,_0x185d20);

},_0x2bbde0['matchesSelector']=function(_0x4c2b7b,_0x22c2f4){
if((_0x4c2b7b['ownerDocument']||_0x4c2b7b)!==_0x4c61ac&&_0x43db6d(_0x4c2b7b),_0x22c2f4=_0x22c2f4['replace'](_0x3cc3b4,'=\x27$1\x27]'),_0x15f6ae['matchesSelector']&&_0x23e6fd&&!_0xd22ee1[_0x22c2f4+'\x20']&&(!_0x573e04||!_0x573e04['test'](_0x22c2f4))&&(!_0x3cdc0e||!_0x3cdc0e['test'](_0x22c2f4)))try{
var _0x700389=_0x4a24dd['call'](_0x4c2b7b,_0x22c2f4);
if(_0x700389||_0x15f6ae['disconnectedMatch']||_0x4c2b7b['document']&&0xb!==_0x4c2b7b['document']['nodeType'])return _0x700389;

}catch(_0x5768a5){

}return 0x0<_0x2bbde0(_0x22c2f4,_0x4c61ac,null,[_0x4c2b7b])['length'];

},_0x2bbde0['contains']=function(_0x5e813,_0x2bfb26){
return(_0x5e813['ownerDocument']||_0x5e813)!==_0x4c61ac&&_0x43db6d(_0x5e813),_0x3ffe36(_0x5e813,_0x2bfb26);

},_0x2bbde0['attr']=function(_0x7b9983,_0x31fde7){
(_0x7b9983['ownerDocument']||_0x7b9983)!==_0x4c61ac&&_0x43db6d(_0x7b9983);
var _0x412757=_0x51e121['attrHandle'][_0x31fde7['toLowerCase']()],_0x412757=_0x412757&&_0x4a45e8['call'](_0x51e121['attrHandle'],_0x31fde7['toLowerCase']())?_0x412757(_0x7b9983,_0x31fde7,!_0x23e6fd):void 0x0;
return void 0x0!==_0x412757?_0x412757:_0x15f6ae['attributes']||!_0x23e6fd?_0x7b9983['getAttribute'](_0x31fde7):(_0x412757=_0x7b9983['getAttributeNode'](_0x31fde7))&&_0x412757['specified']?_0x412757['value']:null;

},_0x2bbde0['escape']=function(_0xf69547){
return(_0xf69547+'')['replace'](_0x12df93,_0x5da35e);

},_0x2bbde0['error']=function(_0x9efc06){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x9efc06);

},_0x2bbde0['uniqueSort']=function(_0x1f9436){
var _0x5ae17,_0x4ce57a=[],_0x22e549=0x0,_0x57a530=0x0;
if(_0x462e34=!_0x15f6ae['detectDuplicates'],_0x13b0bc=!_0x15f6ae['sortStable']&&_0x1f9436['slice'](0x0),_0x1f9436['sort'](_0x25eaef),_0x462e34){
for(;
_0x5ae17=_0x1f9436[_0x57a530++];
)_0x5ae17===_0x1f9436[_0x57a530]&&(_0x22e549=_0x4ce57a['push'](_0x57a530));
for(;
_0x22e549--;
)_0x1f9436['splice'](_0x4ce57a[_0x22e549],0x1);

}return _0x13b0bc=null,_0x1f9436;

},_0x4193b5=_0x2bbde0['getText']=function(_0x5759af){
var _0x6d55cd,_0x4b2dcc='',_0x3be6e3=0x0;
if(_0x6d55cd=_0x5759af['nodeType']){
if(0x1===_0x6d55cd||0x9===_0x6d55cd||0xb===_0x6d55cd){
if('string'==typeof _0x5759af['textContent'])return _0x5759af['textContent'];
for(_0x5759af=_0x5759af['firstChild'];
_0x5759af;
_0x5759af=_0x5759af['nextSibling'])_0x4b2dcc+=_0x4193b5(_0x5759af);

}else{
if(0x3===_0x6d55cd||0x4===_0x6d55cd)return _0x5759af['nodeValue'];

}
}else{
for(;
_0x6d55cd=_0x5759af[_0x3be6e3++];
)_0x4b2dcc+=_0x4193b5(_0x6d55cd);

}return _0x4b2dcc;

},_0x51e121=_0x2bbde0['selectors']={
'cacheLength':0x32,'createPseudo':_0x2597af,'match':_0x1d7df3,'attrHandle':{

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
'ATTR':function(_0x1e8116){
return _0x1e8116[0x1]=_0x1e8116[0x1]['replace'](_0x113910,_0x20156c),_0x1e8116[0x3]=(_0x1e8116[0x3]||_0x1e8116[0x4]||_0x1e8116[0x5]||'')['replace'](_0x113910,_0x20156c),'~='===_0x1e8116[0x2]&&(_0x1e8116[0x3]='\x20'+_0x1e8116[0x3]+'\x20'),_0x1e8116['slice'](0x0,0x4);

},'CHILD':function(_0x1f3a81){
return _0x1f3a81[0x1]=_0x1f3a81[0x1]['toLowerCase'](),'nth'===_0x1f3a81[0x1]['slice'](0x0,0x3)?(_0x1f3a81[0x3]||_0x2bbde0['error'](_0x1f3a81[0x0]),_0x1f3a81[0x4]=+(_0x1f3a81[0x4]?_0x1f3a81[0x5]+(_0x1f3a81[0x6]||0x1):0x2*('even'===_0x1f3a81[0x3]||'odd'===_0x1f3a81[0x3])),_0x1f3a81[0x5]=+(_0x1f3a81[0x7]+_0x1f3a81[0x8]||'odd'===_0x1f3a81[0x3])):_0x1f3a81[0x3]&&_0x2bbde0['error'](_0x1f3a81[0x0]),_0x1f3a81;

},'PSEUDO':function(_0x3f6c4d){
var _0x4dde8a,_0x51e790=!_0x3f6c4d[0x6]&&_0x3f6c4d[0x2];
return _0x1d7df3['CHILD']['test'](_0x3f6c4d[0x0])?null:(_0x3f6c4d[0x3]?_0x3f6c4d[0x2]=_0x3f6c4d[0x4]||_0x3f6c4d[0x5]||'':_0x51e790&&_0x2916b9['test'](_0x51e790)&&(_0x4dde8a=_0x5b52cc(_0x51e790,!0x0))&&(_0x4dde8a=_0x51e790['indexOf'](')',_0x51e790['length']-_0x4dde8a)-_0x51e790['length'])&&(_0x3f6c4d[0x0]=_0x3f6c4d[0x0]['slice'](0x0,_0x4dde8a),_0x3f6c4d[0x2]=_0x51e790['slice'](0x0,_0x4dde8a)),_0x3f6c4d['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x4547c6){
var _0x1c18ee=_0x4547c6['replace'](_0x113910,_0x20156c)['toLowerCase']();
return'*'===_0x4547c6?function(){
return!0x0;

}:function(_0x2cfaa2){
return _0x2cfaa2['nodeName']&&_0x2cfaa2['nodeName']['toLowerCase']()===_0x1c18ee;

};

},'CLASS':function(_0x2d7706){
var _0x26c02d=_0x13a744[_0x2d7706+'\x20'];
return _0x26c02d||(_0x26c02d=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x2d7706+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x13a744(_0x2d7706,function(_0x59ec0b){
return _0x26c02d['test']('string'==typeof _0x59ec0b['className']&&_0x59ec0b['className']||'undefined'!=typeof _0x59ec0b['getAttribute']&&_0x59ec0b['getAttribute']('class')||'');

});

},'ATTR':function(_0x52b557,_0x88a78c,_0x448c90){
return function(_0x5b1649){
return _0x5b1649=_0x2bbde0['attr'](_0x5b1649,_0x52b557),null==_0x5b1649?'!='===_0x88a78c:!_0x88a78c||(_0x5b1649+='','='===_0x88a78c?_0x5b1649===_0x448c90:'!='===_0x88a78c?_0x5b1649!==_0x448c90:'^='===_0x88a78c?_0x448c90&&0x0===_0x5b1649['indexOf'](_0x448c90):'*='===_0x88a78c?_0x448c90&&-0x1<_0x5b1649['indexOf'](_0x448c90):'$='===_0x88a78c?_0x448c90&&_0x5b1649['slice'](-_0x448c90['length'])===_0x448c90:'~='===_0x88a78c?-0x1<('\x20'+_0x5b1649['replace'](_0x23c7f4,'\x20')+'\x20')['indexOf'](_0x448c90):'|='===_0x88a78c&&(_0x5b1649===_0x448c90||_0x5b1649['slice'](0x0,_0x448c90['length']+0x1)===_0x448c90+'-'));

};

},'CHILD':function(_0x18f975,_0x4d5fa0,_0x2289d0,_0x450ede,_0xfd635e){
var _0x1434dd='nth'!==_0x18f975['slice'](0x0,0x3),_0x2df3e6='last'!==_0x18f975['slice'](-0x4),_0x18567d='of-type'===_0x4d5fa0;
return 0x1===_0x450ede&&0x0===_0xfd635e?function(_0xcdee5e){
return!!_0xcdee5e['parentNode'];

}:function(_0xd2831,_0x142266,_0x3ff15b){
var _0x1d53e6,_0x5c81fb,_0x2e1b45,_0x4c131e,_0x20e14b,_0x4ec375;
_0x142266=_0x1434dd!==_0x2df3e6?'nextSibling':'previousSibling';
var _0x30057b=_0xd2831['parentNode'],_0x5e5e13=_0x18567d&&_0xd2831['nodeName']['toLowerCase']();
_0x3ff15b=!_0x3ff15b&&!_0x18567d;
var _0x1ddd29=!0x1;
if(_0x30057b){
if(_0x1434dd){
for(;
_0x142266;
){
for(_0x4c131e=_0xd2831;
_0x4c131e=_0x4c131e[_0x142266];
)if(_0x18567d?_0x4c131e['nodeName']['toLowerCase']()===_0x5e5e13:0x1===_0x4c131e['nodeType'])return!0x1;
_0x4ec375=_0x142266='only'===_0x18f975&&!_0x4ec375&&'nextSibling';

}return!0x0;

}if(_0x4ec375=[_0x2df3e6?_0x30057b['firstChild']:_0x30057b['lastChild']],_0x2df3e6&&_0x3ff15b){
_0x4c131e=_0x30057b,_0x2e1b45=_0x4c131e[_0x5affc5]||(_0x4c131e[_0x5affc5]={

}),_0x5c81fb=_0x2e1b45[_0x4c131e['uniqueID']]||(_0x2e1b45[_0x4c131e['uniqueID']]={

}),_0x1d53e6=_0x5c81fb[_0x18f975]||[],_0x1ddd29=(_0x20e14b=_0x1d53e6[0x0]===_0xcc831c&&_0x1d53e6[0x1])&&_0x1d53e6[0x2];
for(_0x4c131e=_0x20e14b&&_0x30057b['childNodes'][_0x20e14b];
_0x4c131e=++_0x20e14b&&_0x4c131e&&_0x4c131e[_0x142266]||(_0x1ddd29=_0x20e14b=0x0)||_0x4ec375['pop']();
)if(0x1===_0x4c131e['nodeType']&&++_0x1ddd29&&_0x4c131e===_0xd2831){
_0x5c81fb[_0x18f975]=[_0xcc831c,_0x20e14b,_0x1ddd29];
break;

}
}else{
if(_0x3ff15b&&(_0x4c131e=_0xd2831,_0x2e1b45=_0x4c131e[_0x5affc5]||(_0x4c131e[_0x5affc5]={

}),_0x5c81fb=_0x2e1b45[_0x4c131e['uniqueID']]||(_0x2e1b45[_0x4c131e['uniqueID']]={

}),_0x1d53e6=_0x5c81fb[_0x18f975]||[],_0x20e14b=_0x1d53e6[0x0]===_0xcc831c&&_0x1d53e6[0x1],_0x1ddd29=_0x20e14b),!0x1===_0x1ddd29){
for(;
(_0x4c131e=++_0x20e14b&&_0x4c131e&&_0x4c131e[_0x142266]||(_0x1ddd29=_0x20e14b=0x0)||_0x4ec375['pop']())&&(!(_0x18567d?_0x4c131e['nodeName']['toLowerCase']()===_0x5e5e13:0x1===_0x4c131e['nodeType'])||!++_0x1ddd29||!(_0x3ff15b&&(_0x2e1b45=_0x4c131e[_0x5affc5]||(_0x4c131e[_0x5affc5]={

}),_0x5c81fb=_0x2e1b45[_0x4c131e['uniqueID']]||(_0x2e1b45[_0x4c131e['uniqueID']]={

}),_0x5c81fb[_0x18f975]=[_0xcc831c,_0x1ddd29]),_0x4c131e===_0xd2831));
);

}
}return _0x1ddd29-=_0xfd635e,_0x1ddd29===_0x450ede||0x0===_0x1ddd29%_0x450ede&&0x0<=_0x1ddd29/_0x450ede;

}
};

},'PSEUDO':function(_0x31530a,_0x4df4ae){
var _0x5dfffe,_0x376bf8=_0x51e121['pseudos'][_0x31530a]||_0x51e121['setFilters'][_0x31530a['toLowerCase']()]||_0x2bbde0['error']('unsupported\x20pseudo:\x20'+_0x31530a);
return _0x376bf8[_0x5affc5]?_0x376bf8(_0x4df4ae):0x1<_0x376bf8['length']?(_0x5dfffe=[_0x31530a,_0x31530a,'',_0x4df4ae],_0x51e121['setFilters']['hasOwnProperty'](_0x31530a['toLowerCase']())?_0x2597af(function(_0x172dfa,_0x1d23f2){
for(var _0x30f6de,_0x594f15=_0x376bf8(_0x172dfa,_0x4df4ae),_0x1e6cc7=_0x594f15['length'];
_0x1e6cc7--;
)_0x30f6de=_0x4ea834(_0x172dfa,_0x594f15[_0x1e6cc7]),_0x172dfa[_0x30f6de]=!(_0x1d23f2[_0x30f6de]=_0x594f15[_0x1e6cc7]);

}):function(_0x5df430){
return _0x376bf8(_0x5df430,0x0,_0x5dfffe);

}):_0x376bf8;

}
},'pseudos':{
'not':_0x2597af(function(_0x4a19c2){
var _0x4cc0bc=[],_0x2c357e=[],_0x2d18ef=_0x530a83(_0x4a19c2['replace'](_0x2cafbb,'$1'));
return _0x2d18ef[_0x5affc5]?_0x2597af(function(_0x1bccd9,_0xc23f21,_0x2a2104,_0x403dd1){
var _0x54b758;
_0x2a2104=_0x2d18ef(_0x1bccd9,null,_0x403dd1,[]);
for(_0x403dd1=_0x1bccd9['length'];
_0x403dd1--;
)(_0x54b758=_0x2a2104[_0x403dd1])&&(_0x1bccd9[_0x403dd1]=!(_0xc23f21[_0x403dd1]=_0x54b758));

}):function(_0x560603,_0x18f1e4,_0x17bb3f){
return _0x4cc0bc[0x0]=_0x560603,_0x2d18ef(_0x4cc0bc,null,_0x17bb3f,_0x2c357e),_0x4cc0bc[0x0]=null,!_0x2c357e['pop']();

};

}),'has':_0x2597af(function(_0x231982){
return function(_0x2ee4ef){
return 0x0<_0x2bbde0(_0x231982,_0x2ee4ef)['length'];

};

}),'contains':_0x2597af(function(_0x564cf2){
return _0x564cf2=_0x564cf2['replace'](_0x113910,_0x20156c),function(_0x34679e){
return-0x1<(_0x34679e['textContent']||_0x34679e['innerText']||_0x4193b5(_0x34679e))['indexOf'](_0x564cf2);

};

}),'lang':_0x2597af(function(_0x1e4e1b){
return _0x56dfb4['test'](_0x1e4e1b||'')||_0x2bbde0['error']('unsupported\x20lang:\x20'+_0x1e4e1b),_0x1e4e1b=_0x1e4e1b['replace'](_0x113910,_0x20156c)['toLowerCase'](),function(_0x15bc33){
var _0x347971;
do if(_0x347971=_0x23e6fd?_0x15bc33['lang']:_0x15bc33['getAttribute']('xml:lang')||_0x15bc33['getAttribute']('lang'))return _0x347971=_0x347971['toLowerCase'](),_0x347971===_0x1e4e1b||0x0===_0x347971['indexOf'](_0x1e4e1b+'-');
while((_0x15bc33=_0x15bc33['parentNode'])&&0x1===_0x15bc33['nodeType']);
return!0x1;

};

}),'target':function(_0x5e5bb1){
var _0x263a53=_0x5262c9['location']&&_0x5262c9['location']['hash'];
return _0x263a53&&_0x263a53['slice'](0x1)===_0x5e5bb1['id'];

},'root':function(_0x3dfa8c){
return _0x3dfa8c===_0x5a1184;

},'focus':function(_0xc24102){
return _0xc24102===_0x4c61ac['activeElement']&&(!_0x4c61ac['hasFocus']||_0x4c61ac['hasFocus']())&&!(!_0xc24102['type']&&!_0xc24102['href']&&!~_0xc24102['tabIndex']);

},'enabled':_0x315bf5(!0x1),'disabled':_0x315bf5(!0x0),'checked':function(_0x1b3246){
var _0x4c182e=_0x1b3246['nodeName']['toLowerCase']();
return'input'===_0x4c182e&&!!_0x1b3246['checked']||'option'===_0x4c182e&&!!_0x1b3246['selected'];

},'selected':function(_0x47adf6){
return _0x47adf6['parentNode']&&_0x47adf6['parentNode']['selectedIndex'],!0x0===_0x47adf6['selected'];

},'empty':function(_0x2175e5){
for(_0x2175e5=_0x2175e5['firstChild'];
_0x2175e5;
_0x2175e5=_0x2175e5['nextSibling'])if(0x6>_0x2175e5['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x23f2e1){
return!_0x51e121['pseudos']['empty'](_0x23f2e1);

},'header':function(_0x336c5f){
return _0x10af92['test'](_0x336c5f['nodeName']);

},'input':function(_0x29e3de){
return _0x417a35['test'](_0x29e3de['nodeName']);

},'button':function(_0x5aa15a){
var _0x48f19b=_0x5aa15a['nodeName']['toLowerCase']();
return'input'===_0x48f19b&&'button'===_0x5aa15a['type']||'button'===_0x48f19b;

},'text':function(_0x4c8a40){
var _0xbd6901;
return'input'===_0x4c8a40['nodeName']['toLowerCase']()&&'text'===_0x4c8a40['type']&&(null==(_0xbd6901=_0x4c8a40['getAttribute']('type'))||'text'===_0xbd6901['toLowerCase']());

},'first':_0x1d243a(function(){
return[0x0];

}),'last':_0x1d243a(function(_0x4b6d8d,_0x36f696){
return[_0x36f696-0x1];

}),'eq':_0x1d243a(function(_0x27f917,_0x3ec67e,_0x5cf806){
return[0x0>_0x5cf806?_0x5cf806+_0x3ec67e:_0x5cf806];

}),'even':_0x1d243a(function(_0x51f1a7,_0x315e21){
for(var _0x370675=0x0;
_0x370675<_0x315e21;
_0x370675+=0x2)_0x51f1a7['push'](_0x370675);
return _0x51f1a7;

}),'odd':_0x1d243a(function(_0x46c8cd,_0x2b5598){
for(var _0x581634=0x1;
_0x581634<_0x2b5598;
_0x581634+=0x2)_0x46c8cd['push'](_0x581634);
return _0x46c8cd;

}),'lt':_0x1d243a(function(_0x378ce6,_0x236a99,_0x4a8225){
for(_0x236a99=0x0>_0x4a8225?_0x4a8225+_0x236a99:_0x4a8225;
0x0<=--_0x236a99;
)_0x378ce6['push'](_0x236a99);
return _0x378ce6;

}),'gt':_0x1d243a(function(_0x2227c8,_0x11e930,_0x50e19f){
for(_0x50e19f=0x0>_0x50e19f?_0x50e19f+_0x11e930:_0x50e19f;
++_0x50e19f<_0x11e930;
)_0x2227c8['push'](_0x50e19f);
return _0x2227c8;

})
}
},_0x51e121['pseudos']['nth']=_0x51e121['pseudos']['eq'];
for(_0x57b18f in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x51e121['pseudos'][_0x57b18f]=_0x2a008f(_0x57b18f);
for(_0x57b18f in{
'submit':!0x0,'reset':!0x0
})_0x51e121['pseudos'][_0x57b18f]=_0x12c6c6(_0x57b18f);
_0x433372['prototype']=_0x51e121['filters']=_0x51e121['pseudos'],_0x51e121['setFilters']=new _0x433372(),_0x5b52cc=_0x2bbde0['tokenize']=function(_0x8b7da2,_0x59fff6){
var _0x17f09f,_0x40e0f0,_0x93d292,_0x5ad17f,_0x5cc4eb,_0x24a725,_0x5cc3d9;
if(_0x5cc4eb=_0x5bee0d[_0x8b7da2+'\x20'])return _0x59fff6?0x0:_0x5cc4eb['slice'](0x0);
_0x5cc4eb=_0x8b7da2,_0x24a725=[];
for(_0x5cc3d9=_0x51e121['preFilter'];
_0x5cc4eb;
){
_0x17f09f&&!(_0x40e0f0=_0x2042aa['exec'](_0x5cc4eb))||(_0x40e0f0&&(_0x5cc4eb=_0x5cc4eb['slice'](_0x40e0f0[0x0]['length'])||_0x5cc4eb),_0x24a725['push'](_0x93d292=[])),_0x17f09f=!0x1,(_0x40e0f0=_0x49b22c['exec'](_0x5cc4eb))&&(_0x17f09f=_0x40e0f0['shift'](),_0x93d292['push']({
'value':_0x17f09f,'type':_0x40e0f0[0x0]['replace'](_0x2cafbb,'\x20')
}),_0x5cc4eb=_0x5cc4eb['slice'](_0x17f09f['length']));
for(_0x5ad17f in _0x51e121['filter'])!(_0x40e0f0=_0x1d7df3[_0x5ad17f]['exec'](_0x5cc4eb))||_0x5cc3d9[_0x5ad17f]&&!(_0x40e0f0=_0x5cc3d9[_0x5ad17f](_0x40e0f0))||(_0x17f09f=_0x40e0f0['shift'](),_0x93d292['push']({
'value':_0x17f09f,'type':_0x5ad17f,'matches':_0x40e0f0
}),_0x5cc4eb=_0x5cc4eb['slice'](_0x17f09f['length']));
if(!_0x17f09f)break;

}return _0x59fff6?_0x5cc4eb['length']:_0x5cc4eb?_0x2bbde0['error'](_0x8b7da2):_0x5bee0d(_0x8b7da2,_0x24a725)['slice'](0x0);

},_0x2c9168=(_0x530a83=_0x2bbde0['compile']=function(_0x4a8eef,_0x23ad50){
var _0x55f825,_0x133e39=[],_0x19c9ae=[],_0x1de4bf=_0xd22ee1[_0x4a8eef+'\x20'];
if(!_0x1de4bf){
_0x23ad50||(_0x23ad50=_0x5b52cc(_0x4a8eef));
for(_0x55f825=_0x23ad50['length'];
_0x55f825--;
)_0x1de4bf=_0x8c8240(_0x23ad50[_0x55f825]),_0x1de4bf[_0x5affc5]?_0x133e39['push'](_0x1de4bf):_0x19c9ae['push'](_0x1de4bf);
_0x55f825=_0xd22ee1;
var _0x34bbb3=0x0<_0x133e39['length'],_0x3810a4=0x0<_0x19c9ae['length'],_0x1de4bf=function(_0x4b4c2f,_0x586918,_0x4e12fd,_0x1e52ba,_0x34d016){
var _0x3403e5,_0x261335,_0x657507,_0x14c1f3=0x0,_0x1c96da='0',_0x2bc6f6=_0x4b4c2f&&[],_0x33744c=[],_0x191e39=_0x24234e,_0x1d88f5=_0x4b4c2f||_0x3810a4&&_0x51e121['find']['TAG']('*',_0x34d016),_0x3a59e0=_0xcc831c+=null==_0x191e39?0x1:Math['random']()||0.1,_0x47c789=_0x1d88f5['length'];
for(_0x34d016&&(_0x24234e=_0x586918===_0x4c61ac||_0x586918||_0x34d016);
_0x1c96da!==_0x47c789&&null!=(_0x3403e5=_0x1d88f5[_0x1c96da]);
_0x1c96da++){
if(_0x3810a4&&_0x3403e5){
_0x261335=0x0;
for(_0x586918||_0x3403e5['ownerDocument']===_0x4c61ac||(_0x43db6d(_0x3403e5),_0x4e12fd=!_0x23e6fd);
_0x657507=_0x19c9ae[_0x261335++];
)if(_0x657507(_0x3403e5,_0x586918||_0x4c61ac,_0x4e12fd)){
_0x1e52ba['push'](_0x3403e5);
break;

}_0x34d016&&(_0xcc831c=_0x3a59e0);

}_0x34bbb3&&((_0x3403e5=!_0x657507&&_0x3403e5)&&_0x14c1f3--,_0x4b4c2f&&_0x2bc6f6['push'](_0x3403e5));

}if(_0x14c1f3+=_0x1c96da,_0x34bbb3&&_0x1c96da!==_0x14c1f3){
for(_0x261335=0x0;
_0x657507=_0x133e39[_0x261335++];
)_0x657507(_0x2bc6f6,_0x33744c,_0x586918,_0x4e12fd);
if(_0x4b4c2f){
if(0x0<_0x14c1f3){
for(;
_0x1c96da--;
)_0x2bc6f6[_0x1c96da]||_0x33744c[_0x1c96da]||(_0x33744c[_0x1c96da]=_0x1d59a1['call'](_0x1e52ba));

}_0x33744c=_0x3b44d7(_0x33744c);

}_0x2ef355['apply'](_0x1e52ba,_0x33744c),_0x34d016&&!_0x4b4c2f&&0x0<_0x33744c['length']&&0x1<_0x14c1f3+_0x133e39['length']&&_0x2bbde0['uniqueSort'](_0x1e52ba);

}return _0x34d016&&(_0xcc831c=_0x3a59e0,_0x24234e=_0x191e39),_0x2bc6f6;

},_0x1de4bf=_0x34bbb3?_0x2597af(_0x1de4bf):_0x1de4bf,_0x1de4bf=_0x55f825(_0x4a8eef,_0x1de4bf);
_0x1de4bf['selector']=_0x4a8eef;

}return _0x1de4bf;

},_0x2d0f31=_0x2bbde0['select']=function(_0x42bc1b,_0x3944fc,_0x4eac2c,_0x2be675){
var _0x78a46d,_0x5dacc9,_0x1d72b4,_0x222986,_0x568d81,_0x4eb6c0='function'==typeof _0x42bc1b&&_0x42bc1b,_0x4b666d=!_0x2be675&&_0x5b52cc(_0x42bc1b=_0x4eb6c0['selector']||_0x42bc1b);
if(_0x4eac2c=_0x4eac2c||[],0x1===_0x4b666d['length']){
if(_0x5dacc9=_0x4b666d[0x0]=_0x4b666d[0x0]['slice'](0x0),0x2<_0x5dacc9['length']&&'ID'===(_0x1d72b4=_0x5dacc9[0x0])['type']&&0x9===_0x3944fc['nodeType']&&_0x23e6fd&&_0x51e121['relative'][_0x5dacc9[0x1]['type']]){
if(_0x3944fc=(_0x51e121['find']['ID'](_0x1d72b4['matches'][0x0]['replace'](_0x113910,_0x20156c),_0x3944fc)||[])[0x0],!_0x3944fc)return _0x4eac2c;
_0x4eb6c0&&(_0x3944fc=_0x3944fc['parentNode']),_0x42bc1b=_0x42bc1b['slice'](_0x5dacc9['shift']()['value']['length']);

}for(_0x78a46d=_0x1d7df3['needsContext']['test'](_0x42bc1b)?0x0:_0x5dacc9['length'];
_0x78a46d--&&!(_0x1d72b4=_0x5dacc9[_0x78a46d],_0x51e121['relative'][_0x222986=_0x1d72b4['type']]);
)if((_0x568d81=_0x51e121['find'][_0x222986])&&(_0x2be675=_0x568d81(_0x1d72b4['matches'][0x0]['replace'](_0x113910,_0x20156c),_0x277a9a['test'](_0x5dacc9[0x0]['type'])&&_0xac1a57(_0x3944fc['parentNode'])||_0x3944fc))){
if(_0x5dacc9['splice'](_0x78a46d,0x1),_0x42bc1b=_0x2be675['length']&&_0x2a50a3(_0x5dacc9),!_0x42bc1b)return _0x2ef355['apply'](_0x4eac2c,_0x2be675),_0x4eac2c;
break;

}
}return(_0x4eb6c0||_0x530a83(_0x42bc1b,_0x4b666d))(_0x2be675,_0x3944fc,!_0x23e6fd,_0x4eac2c,!_0x3944fc||_0x277a9a['test'](_0x42bc1b)&&_0xac1a57(_0x3944fc['parentNode'])||_0x3944fc),_0x4eac2c;

},_0x15f6ae['sortStable']=_0x5affc5['split']('')['sort'](_0x25eaef)['join']('')===_0x5affc5,_0x15f6ae['detectDuplicates']=!!_0x462e34,_0x43db6d(),_0x15f6ae['sortDetached']=_0x3dd661(function(_0x2deebd){
return 0x1&_0x2deebd['compareDocumentPosition'](_0x4c61ac['createElement']('fieldset'));

}),_0x3dd661(function(_0x35e2ea){
return _0x35e2ea['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x35e2ea['firstChild']['getAttribute']('href');

})||_0x4e3fee('type|href|height|width',function(_0x4efc7f,_0x27c4b4,_0x848b09){
if(!_0x848b09)return _0x4efc7f['getAttribute'](_0x27c4b4,'type'===_0x27c4b4['toLowerCase']()?0x1:0x2);

}),_0x15f6ae['attributes']&&_0x3dd661(function(_0x46d449){
return _0x46d449['innerHTML']='<input/>',_0x46d449['firstChild']['setAttribute']('value',''),''===_0x46d449['firstChild']['getAttribute']('value');

})||_0x4e3fee('value',function(_0xb46f8,_0x525f11,_0x192a30){
if(!_0x192a30&&'input'===_0xb46f8['nodeName']['toLowerCase']())return _0xb46f8['defaultValue'];

}),_0x3dd661(function(_0x359ef8){
return null==_0x359ef8['getAttribute']('disabled');

})||_0x4e3fee('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x4485d7,_0x260449,_0x2af86e){
var _0x2e16aa;
if(!_0x2af86e)return!0x0===_0x4485d7[_0x260449]?_0x260449['toLowerCase']():(_0x2e16aa=_0x4485d7['getAttributeNode'](_0x260449))&&_0x2e16aa['specified']?_0x2e16aa['value']:null;

}),_0x2bbde0),_0x190660['find']=_0x2c9168,_0x190660['expr']=_0x2c9168['selectors'],_0x190660['expr'][':']=_0x190660['expr']['pseudos'],_0x190660['uniqueSort']=_0x190660['unique']=_0x2c9168['uniqueSort'],_0x190660['text']=_0x2c9168['getText'],_0x190660['isXMLDoc']=_0x2c9168['isXML'],_0x190660['contains']=_0x2c9168['contains'],_0x190660['escapeSelector']=_0x2c9168['escape'];
var _0x56a28a=function(_0x2c64ba,_0x2dea70,_0x30ce7c){
for(var _0x49de32=[],_0x4244aa=void 0x0!==_0x30ce7c;
(_0x2c64ba=_0x2c64ba[_0x2dea70])&&0x9!==_0x2c64ba['nodeType'];
)if(0x1===_0x2c64ba['nodeType']){
if(_0x4244aa&&_0x190660(_0x2c64ba)['is'](_0x30ce7c))break;
_0x49de32['push'](_0x2c64ba);

}return _0x49de32;

},_0x16523e=function(_0x44d8ac,_0x2d86b3){
for(var _0x330e9c=[];
_0x44d8ac;
_0x44d8ac=_0x44d8ac['nextSibling'])0x1===_0x44d8ac['nodeType']&&_0x44d8ac!==_0x2d86b3&&_0x330e9c['push'](_0x44d8ac);
return _0x330e9c;

},_0x5c1a4d=_0x190660['expr']['match']['needsContext'],_0x58dcff=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x130306=/^.[^:#\[\.,]*$/;
_0x190660['filter']=function(_0x208278,_0x36631,_0x2b8ea8){
var _0x26490d=_0x36631[0x0];
return _0x2b8ea8&&(_0x208278=':not('+_0x208278+')'),0x1===_0x36631['length']&&0x1===_0x26490d['nodeType']?_0x190660['find']['matchesSelector'](_0x26490d,_0x208278)?[_0x26490d]:[]:_0x190660['find']['matches'](_0x208278,_0x190660['grep'](_0x36631,function(_0x23317e){
return 0x1===_0x23317e['nodeType'];

}));

},_0x190660['fn']['extend']({
'find':function(_0xde3f25){
var _0x3c382d,_0x215194,_0x205512=this['length'],_0x50c6ee=this;
if('string'!=typeof _0xde3f25)return this['pushStack'](_0x190660(_0xde3f25)['filter'](function(){
for(_0x3c382d=0x0;
_0x3c382d<_0x205512;
_0x3c382d++)if(_0x190660['contains'](_0x50c6ee[_0x3c382d],this))return!0x0;

}));
_0x215194=this['pushStack']([]);
for(_0x3c382d=0x0;
_0x3c382d<_0x205512;
_0x3c382d++)_0x190660['find'](_0xde3f25,_0x50c6ee[_0x3c382d],_0x215194);
return 0x1<_0x205512?_0x190660['uniqueSort'](_0x215194):_0x215194;

},'filter':function(_0x46cabe){
return this['pushStack'](_0x36257f(this,_0x46cabe||[],!0x1));

},'not':function(_0x11e396){
return this['pushStack'](_0x36257f(this,_0x11e396||[],!0x0));

},'is':function(_0x3f47bc){
return!!_0x36257f(this,'string'==typeof _0x3f47bc&&_0x5c1a4d['test'](_0x3f47bc)?_0x190660(_0x3f47bc):_0x3f47bc||[],!0x1)['length'];

}
});
var _0x434d8d,_0x53288c=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x190660['fn']['init']=function(_0xba4a10,_0x3673cd,_0x44f9cd){
var _0x329c46,_0x484706;
if(!_0xba4a10)return this;
if(_0x44f9cd=_0x44f9cd||_0x434d8d,'string'==typeof _0xba4a10){
if(_0x329c46='<'===_0xba4a10[0x0]&&'>'===_0xba4a10[_0xba4a10['length']-0x1]&&0x3<=_0xba4a10['length']?[null,_0xba4a10,null]:_0x53288c['exec'](_0xba4a10),!_0x329c46||!_0x329c46[0x1]&&_0x3673cd)return!_0x3673cd||_0x3673cd['jquery']?(_0x3673cd||_0x44f9cd)['find'](_0xba4a10):this['constructor'](_0x3673cd)['find'](_0xba4a10);
if(_0x329c46[0x1]){
if(_0x3673cd=_0x3673cd instanceof _0x190660?_0x3673cd[0x0]:_0x3673cd,_0x190660['merge'](this,_0x190660['parseHTML'](_0x329c46[0x1],_0x3673cd&&_0x3673cd['nodeType']?_0x3673cd['ownerDocument']||_0x3673cd:_0x329ab9,!0x0)),_0x58dcff['test'](_0x329c46[0x1])&&_0x190660['isPlainObject'](_0x3673cd)){
for(_0x329c46 in _0x3673cd)_0x190660['isFunction'](this[_0x329c46])?this[_0x329c46](_0x3673cd[_0x329c46]):this['attr'](_0x329c46,_0x3673cd[_0x329c46]);

}return this;

}return _0x484706=_0x329ab9['getElementById'](_0x329c46[0x2]),_0x484706&&(this[0x0]=_0x484706,this['length']=0x1),this;

}return _0xba4a10['nodeType']?(this[0x0]=_0xba4a10,this['length']=0x1,this):_0x190660['isFunction'](_0xba4a10)?void 0x0!==_0x44f9cd['ready']?_0x44f9cd['ready'](_0xba4a10):_0xba4a10(_0x190660):_0x190660['makeArray'](_0xba4a10,this);

})['prototype']=_0x190660['fn'],_0x434d8d=_0x190660(_0x329ab9);
var _0x39f5ff=/^(?:parents|prev(?:Until|All))/,_0x3d5628={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x190660['fn']['extend']({
'has':function(_0xf1f85d){
var _0x2eb0a3=_0x190660(_0xf1f85d,this),_0x159348=_0x2eb0a3['length'];
return this['filter'](function(){
for(var _0x2b461a=0x0;
_0x2b461a<_0x159348;
_0x2b461a++)if(_0x190660['contains'](this,_0x2eb0a3[_0x2b461a]))return!0x0;

});

},'closest':function(_0x513b95,_0x2c8c2c){
var _0x478234,_0x8f89=0x0,_0x498bff=this['length'],_0x54c8c9=[],_0xe30ce6='string'!=typeof _0x513b95&&_0x190660(_0x513b95);
if(!_0x5c1a4d['test'](_0x513b95)){
for(;
_0x8f89<_0x498bff;
_0x8f89++)for(_0x478234=this[_0x8f89];
_0x478234&&_0x478234!==_0x2c8c2c;
_0x478234=_0x478234['parentNode'])if(0xb>_0x478234['nodeType']&&(_0xe30ce6?-0x1<_0xe30ce6['index'](_0x478234):0x1===_0x478234['nodeType']&&_0x190660['find']['matchesSelector'](_0x478234,_0x513b95))){
_0x54c8c9['push'](_0x478234);
break;

}
}return this['pushStack'](0x1<_0x54c8c9['length']?_0x190660['uniqueSort'](_0x54c8c9):_0x54c8c9);

},'index':function(_0x5980f2){
return _0x5980f2?'string'==typeof _0x5980f2?_0x381c19['call'](_0x190660(_0x5980f2),this[0x0]):_0x381c19['call'](this,_0x5980f2['jquery']?_0x5980f2[0x0]:_0x5980f2):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x32261e,_0x3aa6bc){
return this['pushStack'](_0x190660['uniqueSort'](_0x190660['merge'](this['get'](),_0x190660(_0x32261e,_0x3aa6bc))));

},'addBack':function(_0x1e37be){
return this['add'](null==_0x1e37be?this['prevObject']:this['prevObject']['filter'](_0x1e37be));

}
}),_0x190660['each']({
'parent':function(_0x826199){
return(_0x826199=_0x826199['parentNode'])&&0xb!==_0x826199['nodeType']?_0x826199:null;

},'parents':function(_0x5bcc5b){
return _0x56a28a(_0x5bcc5b,'parentNode');

},'parentsUntil':function(_0x51a90c,_0x26ec78,_0x500aba){
return _0x56a28a(_0x51a90c,'parentNode',_0x500aba);

},'next':function(_0x5b1f20){
return _0x2ff7ff(_0x5b1f20,'nextSibling');

},'prev':function(_0x5793ca){
return _0x2ff7ff(_0x5793ca,'previousSibling');

},'nextAll':function(_0x44c7de){
return _0x56a28a(_0x44c7de,'nextSibling');

},'prevAll':function(_0x2aaae6){
return _0x56a28a(_0x2aaae6,'previousSibling');

},'nextUntil':function(_0x5c3a4e,_0x5bda71,_0x264364){
return _0x56a28a(_0x5c3a4e,'nextSibling',_0x264364);

},'prevUntil':function(_0x1c57f2,_0x563b22,_0x2a8b82){
return _0x56a28a(_0x1c57f2,'previousSibling',_0x2a8b82);

},'siblings':function(_0x1c9b6a){
return _0x16523e((_0x1c9b6a['parentNode']||{

})['firstChild'],_0x1c9b6a);

},'children':function(_0x36345d){
return _0x16523e(_0x36345d['firstChild']);

},'contents':function(_0x414592){
return _0xf718(_0x414592,'iframe')?_0x414592['contentDocument']:(_0xf718(_0x414592,'template')&&(_0x414592=_0x414592['content']||_0x414592),_0x190660['merge']([],_0x414592['childNodes']));

}
},function(_0x1371af,_0x1c3c91){
_0x190660['fn'][_0x1371af]=function(_0xdaf4df,_0x1bc92f){
var _0x4fbf69=_0x190660['map'](this,_0x1c3c91,_0xdaf4df);
return'Until'!==_0x1371af['slice'](-0x5)&&(_0x1bc92f=_0xdaf4df),_0x1bc92f&&'string'==typeof _0x1bc92f&&(_0x4fbf69=_0x190660['filter'](_0x1bc92f,_0x4fbf69)),0x1<this['length']&&(_0x3d5628[_0x1371af]||_0x190660['uniqueSort'](_0x4fbf69),_0x39f5ff['test'](_0x1371af)&&_0x4fbf69['reverse']()),this['pushStack'](_0x4fbf69);

};

});
var _0x21289f=/[^\x20\t\r\n\f]+/g;
_0x190660['Callbacks']=function(_0x1eb0f6){
var _0x4bd262;
if('string'==typeof _0x1eb0f6){
var _0x59a6dd={

};
_0x4bd262=(_0x190660['each'](_0x1eb0f6['match'](_0x21289f)||[],function(_0x2ff004,_0x39fdbd){
_0x59a6dd[_0x39fdbd]=!0x0;

}),_0x59a6dd);

}else _0x4bd262=_0x190660['extend']({

},_0x1eb0f6);
_0x1eb0f6=_0x4bd262;
var _0x1bb054,_0x809214,_0x57558e,_0x56d5f2,_0x9c4cb6=[],_0x1e6a6a=[],_0x299d28=-0x1,_0x6871fe=function(){
_0x56d5f2=_0x56d5f2||_0x1eb0f6['once'];
for(_0x57558e=_0x1bb054=!0x0;
_0x1e6a6a['length'];
_0x299d28=-0x1)for(_0x809214=_0x1e6a6a['shift']();
++_0x299d28<_0x9c4cb6['length'];
)!0x1===_0x9c4cb6[_0x299d28]['apply'](_0x809214[0x0],_0x809214[0x1])&&_0x1eb0f6['stopOnFalse']&&(_0x299d28=_0x9c4cb6['length'],_0x809214=!0x1);
_0x1eb0f6['memory']||(_0x809214=!0x1),_0x1bb054=!0x1,_0x56d5f2&&(_0x9c4cb6=_0x809214?[]:'');

},_0x2e852c={
'add':function(){
return _0x9c4cb6&&(_0x809214&&!_0x1bb054&&(_0x299d28=_0x9c4cb6['length']-0x1,_0x1e6a6a['push'](_0x809214)),function _0x27ab39(_0x5bff4b){
_0x190660['each'](_0x5bff4b,function(_0x444232,_0x46cc8d){
_0x190660['isFunction'](_0x46cc8d)?_0x1eb0f6['unique']&&_0x2e852c['has'](_0x46cc8d)||_0x9c4cb6['push'](_0x46cc8d):_0x46cc8d&&_0x46cc8d['length']&&'string'!==_0x190660['type'](_0x46cc8d)&&_0x27ab39(_0x46cc8d);

});

}(arguments),_0x809214&&!_0x1bb054&&_0x6871fe()),this;

},'remove':function(){
return _0x190660['each'](arguments,function(_0x266257,_0xf7faa5){
for(var _0x913d77;
-0x1<(_0x913d77=_0x190660['inArray'](_0xf7faa5,_0x9c4cb6,_0x913d77));
)_0x9c4cb6['splice'](_0x913d77,0x1),_0x913d77<=_0x299d28&&_0x299d28--;

}),this;

},'has':function(_0x8644fc){
return _0x8644fc?-0x1<_0x190660['inArray'](_0x8644fc,_0x9c4cb6):0x0<_0x9c4cb6['length'];

},'empty':function(){
return _0x9c4cb6&&(_0x9c4cb6=[]),this;

},'disable':function(){
return _0x56d5f2=_0x1e6a6a=[],_0x9c4cb6=_0x809214='',this;

},'disabled':function(){
return!_0x9c4cb6;

},'lock':function(){
return _0x56d5f2=_0x1e6a6a=[],_0x809214||_0x1bb054||(_0x9c4cb6=_0x809214=''),this;

},'locked':function(){
return!!_0x56d5f2;

},'fireWith':function(_0x136030,_0xadaf8d){
return _0x56d5f2||(_0xadaf8d=_0xadaf8d||[],_0xadaf8d=[_0x136030,_0xadaf8d['slice']?_0xadaf8d['slice']():_0xadaf8d],_0x1e6a6a['push'](_0xadaf8d),_0x1bb054||_0x6871fe()),this;

},'fire':function(){
return _0x2e852c['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x57558e;

}
};
return _0x2e852c;

},_0x190660['extend']({
'Deferred':function(_0x108044){
var _0x51f120=[['notify','progress',_0x190660['Callbacks']('memory'),_0x190660['Callbacks']('memory'),0x2],['resolve','done',_0x190660['Callbacks']('once\x20memory'),_0x190660['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x190660['Callbacks']('once\x20memory'),_0x190660['Callbacks']('once\x20memory'),0x1,'rejected']],_0x2bc467='pending',_0x118cf6={
'state':function(){
return _0x2bc467;

},'always':function(){
return _0x148fb4['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x85e84){
return _0x118cf6['then'](null,_0x85e84);

},'pipe':function(){
var _0xece53e=arguments;
return _0x190660['Deferred'](function(_0x2f2dc4){
_0x190660['each'](_0x51f120,function(_0x48a5b4,_0x337afa){
var _0x212daa=_0x190660['isFunction'](_0xece53e[_0x337afa[0x4]])&&_0xece53e[_0x337afa[0x4]];
_0x148fb4[_0x337afa[0x1]](function(){
var _0x2d3897=_0x212daa&&_0x212daa['apply'](this,arguments);
_0x2d3897&&_0x190660['isFunction'](_0x2d3897['promise'])?_0x2d3897['promise']()['progress'](_0x2f2dc4['notify'])['done'](_0x2f2dc4['resolve'])['fail'](_0x2f2dc4['reject']):_0x2f2dc4[_0x337afa[0x0]+'With'](this,_0x212daa?[_0x2d3897]:arguments);

});

}),_0xece53e=null;

})['promise']();

},'then':function(_0x48a44e,_0xba2536,_0xae059a){
function _0x18dcd7(_0x26ec39,_0x592799,_0x4f7c48,_0xf93a1e){
return function(){
var _0x18c814=this,_0x2d8ce3=arguments,_0x281ddc=function(){
var _0x1a5da2,_0x5a3ac1;
if(!(_0x26ec39<_0x480ebc)){
if(_0x1a5da2=_0x4f7c48['apply'](_0x18c814,_0x2d8ce3),_0x1a5da2===_0x592799['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x5a3ac1=_0x1a5da2&&('object'==typeof _0x1a5da2||'function'==typeof _0x1a5da2)&&_0x1a5da2['then'],_0x190660['isFunction'](_0x5a3ac1)?_0xf93a1e?_0x5a3ac1['call'](_0x1a5da2,_0x18dcd7(_0x480ebc,_0x592799,_0x55ed77,_0xf93a1e),_0x18dcd7(_0x480ebc,_0x592799,_0x45ee78,_0xf93a1e)):(_0x480ebc++,_0x5a3ac1['call'](_0x1a5da2,_0x18dcd7(_0x480ebc,_0x592799,_0x55ed77,_0xf93a1e),_0x18dcd7(_0x480ebc,_0x592799,_0x45ee78,_0xf93a1e),_0x18dcd7(_0x480ebc,_0x592799,_0x55ed77,_0x592799['notifyWith']))):(_0x4f7c48!==_0x55ed77&&(_0x18c814=void 0x0,_0x2d8ce3=[_0x1a5da2]),(_0xf93a1e||_0x592799['resolveWith'])(_0x18c814,_0x2d8ce3));

}
},_0x18fd9c=_0xf93a1e?_0x281ddc:function(){
try{
_0x281ddc();

}catch(_0x1c03e1){
_0x190660['Deferred']['exceptionHook']&&_0x190660['Deferred']['exceptionHook'](_0x1c03e1,_0x18fd9c['stackTrace']),_0x26ec39+0x1>=_0x480ebc&&(_0x4f7c48!==_0x45ee78&&(_0x18c814=void 0x0,_0x2d8ce3=[_0x1c03e1]),_0x592799['rejectWith'](_0x18c814,_0x2d8ce3));

}
};
_0x26ec39?_0x18fd9c():(_0x190660['Deferred']['getStackHook']&&(_0x18fd9c['stackTrace']=_0x190660['Deferred']['getStackHook']()),_0xddcae7['setTimeout'](_0x18fd9c));

};

}var _0x480ebc=0x0;
return _0x190660['Deferred'](function(_0x2fe322){
_0x51f120[0x0][0x3]['add'](_0x18dcd7(0x0,_0x2fe322,_0x190660['isFunction'](_0xae059a)?_0xae059a:_0x55ed77,_0x2fe322['notifyWith'])),_0x51f120[0x1][0x3]['add'](_0x18dcd7(0x0,_0x2fe322,_0x190660['isFunction'](_0x48a44e)?_0x48a44e:_0x55ed77)),_0x51f120[0x2][0x3]['add'](_0x18dcd7(0x0,_0x2fe322,_0x190660['isFunction'](_0xba2536)?_0xba2536:_0x45ee78));

})['promise']();

},'promise':function(_0x27934f){
return null!=_0x27934f?_0x190660['extend'](_0x27934f,_0x118cf6):_0x118cf6;

}
},_0x148fb4={

};
return _0x190660['each'](_0x51f120,function(_0x30d381,_0x301d46){
var _0x4f9bbb=_0x301d46[0x2],_0x4c86cf=_0x301d46[0x5];
_0x118cf6[_0x301d46[0x1]]=_0x4f9bbb['add'],_0x4c86cf&&_0x4f9bbb['add'](function(){
_0x2bc467=_0x4c86cf;

},_0x51f120[0x3-_0x30d381][0x2]['disable'],_0x51f120[0x0][0x2]['lock']),_0x4f9bbb['add'](_0x301d46[0x3]['fire']),_0x148fb4[_0x301d46[0x0]]=function(){
return _0x148fb4[_0x301d46[0x0]+'With'](this===_0x148fb4?void 0x0:this,arguments),this;

},_0x148fb4[_0x301d46[0x0]+'With']=_0x4f9bbb['fireWith'];

}),_0x118cf6['promise'](_0x148fb4),_0x108044&&_0x108044['call'](_0x148fb4,_0x148fb4),_0x148fb4;

},'when':function(_0x5914ad){
var _0x2fdd11=arguments['length'],_0x3bcd39=_0x2fdd11,_0xd42abc=Array(_0x3bcd39),_0x40213a=_0xe64bfa['call'](arguments),_0xd2cf68=_0x190660['Deferred'](),_0x23425b=function(_0x5c3945){
return function(_0x553fb9){
_0xd42abc[_0x5c3945]=this,_0x40213a[_0x5c3945]=0x1<arguments['length']?_0xe64bfa['call'](arguments):_0x553fb9,--_0x2fdd11||_0xd2cf68['resolveWith'](_0xd42abc,_0x40213a);

};

};
if(0x1>=_0x2fdd11&&(_0xfcd4c(_0x5914ad,_0xd2cf68['done'](_0x23425b(_0x3bcd39))['resolve'],_0xd2cf68['reject'],!_0x2fdd11),'pending'===_0xd2cf68['state']()||_0x190660['isFunction'](_0x40213a[_0x3bcd39]&&_0x40213a[_0x3bcd39]['then'])))return _0xd2cf68['then']();
for(;
_0x3bcd39--;
)_0xfcd4c(_0x40213a[_0x3bcd39],_0x23425b(_0x3bcd39),_0xd2cf68['reject']);
return _0xd2cf68['promise']();

}
});
var _0x10aa36=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x190660['Deferred']['exceptionHook']=function(_0x460a02,_0x40a5c2){
_0xddcae7['console']&&_0xddcae7['console']['warn']&&_0x460a02&&_0x10aa36['test'](_0x460a02['name'])&&_0xddcae7['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x460a02['message'],_0x460a02['stack'],_0x40a5c2);

},_0x190660['readyException']=function(_0x4525f7){
_0xddcae7['setTimeout'](function(){
throw _0x4525f7;

});

};
var _0x2e25b7=_0x190660['Deferred']();
_0x190660['fn']['ready']=function(_0x2a5ca7){
return _0x2e25b7['then'](_0x2a5ca7)['catch'](function(_0x4e2ef0){
_0x190660['readyException'](_0x4e2ef0);

}),this;

},_0x190660['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x42a6e1){
(!0x0===_0x42a6e1?--_0x190660['readyWait']:_0x190660['isReady'])||(_0x190660['isReady']=!0x0,!0x0!==_0x42a6e1&&0x0<--_0x190660['readyWait']||_0x2e25b7['resolveWith'](_0x329ab9,[_0x190660]));

}
}),_0x190660['ready']['then']=_0x2e25b7['then'],'complete'===_0x329ab9['readyState']||'loading'!==_0x329ab9['readyState']&&!_0x329ab9['documentElement']['doScroll']?_0xddcae7['setTimeout'](_0x190660['ready']):(_0x329ab9['addEventListener']('DOMContentLoaded',_0x297e34),_0xddcae7['addEventListener']('load',_0x297e34));
var _0xe5a33f=function(_0x375734,_0x8490c3,_0x4b85fc,_0x5559e1,_0x6723,_0x31b07c,_0x952af9){
var _0x429a0b=0x0,_0x5b0fc5=_0x375734['length'],_0x439682=null==_0x4b85fc;
if('object'===_0x190660['type'](_0x4b85fc)){
for(_0x429a0b in(_0x6723=!0x0,_0x4b85fc))_0xe5a33f(_0x375734,_0x8490c3,_0x429a0b,_0x4b85fc[_0x429a0b],!0x0,_0x31b07c,_0x952af9);

}else{
if(void 0x0!==_0x5559e1&&(_0x6723=!0x0,_0x190660['isFunction'](_0x5559e1)||(_0x952af9=!0x0),_0x439682&&(_0x952af9?(_0x8490c3['call'](_0x375734,_0x5559e1),_0x8490c3=null):(_0x439682=_0x8490c3,_0x8490c3=function(_0x1e01e8,_0x4deab0,_0x505df3){
return _0x439682['call'](_0x190660(_0x1e01e8),_0x505df3);

})),_0x8490c3)){
for(;
_0x429a0b<_0x5b0fc5;
_0x429a0b++)_0x8490c3(_0x375734[_0x429a0b],_0x4b85fc,_0x952af9?_0x5559e1:_0x5559e1['call'](_0x375734[_0x429a0b],_0x429a0b,_0x8490c3(_0x375734[_0x429a0b],_0x4b85fc)));

}
}return _0x6723?_0x375734:_0x439682?_0x8490c3['call'](_0x375734):_0x5b0fc5?_0x8490c3(_0x375734[0x0],_0x4b85fc):_0x31b07c;

},_0x4b55c8=function(_0x215699){
return 0x1===_0x215699['nodeType']||0x9===_0x215699['nodeType']||!+_0x215699['nodeType'];

};
_0x38c3c9['uid']=0x1,_0x38c3c9['prototype']={
'cache':function(_0x280279){
var _0x5d4da4=_0x280279[this['expando']];
return _0x5d4da4||(_0x5d4da4={

},_0x4b55c8(_0x280279)&&(_0x280279['nodeType']?_0x280279[this['expando']]=_0x5d4da4:Object['defineProperty'](_0x280279,this['expando'],{
'value':_0x5d4da4,'configurable':!0x0
}))),_0x5d4da4;

},'set':function(_0x1c99d2,_0x1a9711,_0x3a630a){
var _0x1c48f1;
_0x1c99d2=this['cache'](_0x1c99d2);
if('string'==typeof _0x1a9711)_0x1c99d2[_0x190660['camelCase'](_0x1a9711)]=_0x3a630a;
else{
for(_0x1c48f1 in _0x1a9711)_0x1c99d2[_0x190660['camelCase'](_0x1c48f1)]=_0x1a9711[_0x1c48f1];

}return _0x1c99d2;

},'get':function(_0x1cc157,_0x2887a4){
return void 0x0===_0x2887a4?this['cache'](_0x1cc157):_0x1cc157[this['expando']]&&_0x1cc157[this['expando']][_0x190660['camelCase'](_0x2887a4)];

},'access':function(_0x2f0a21,_0x23fec5,_0x362ef0){
return void 0x0===_0x23fec5||_0x23fec5&&'string'==typeof _0x23fec5&&void 0x0===_0x362ef0?this['get'](_0x2f0a21,_0x23fec5):(this['set'](_0x2f0a21,_0x23fec5,_0x362ef0),void 0x0!==_0x362ef0?_0x362ef0:_0x23fec5);

},'remove':function(_0x30e86d,_0x4017fb){
var _0x4e781b,_0x365ce1=_0x30e86d[this['expando']];
if(void 0x0!==_0x365ce1){
if(void 0x0!==_0x4017fb){
Array['isArray'](_0x4017fb)?_0x4017fb=_0x4017fb['map'](_0x190660['camelCase']):(_0x4017fb=_0x190660['camelCase'](_0x4017fb),_0x4017fb=_0x4017fb in _0x365ce1?[_0x4017fb]:_0x4017fb['match'](_0x21289f)||[]);
for(_0x4e781b=_0x4017fb['length'];
_0x4e781b--;
)delete _0x365ce1[_0x4017fb[_0x4e781b]];

}(void 0x0===_0x4017fb||_0x190660['isEmptyObject'](_0x365ce1))&&(_0x30e86d['nodeType']?_0x30e86d[this['expando']]=void 0x0:delete _0x30e86d[this['expando']]);

}
},'hasData':function(_0x3ef1f3){
return _0x3ef1f3=_0x3ef1f3[this['expando']],void 0x0!==_0x3ef1f3&&!_0x190660['isEmptyObject'](_0x3ef1f3);

}
};
var _0xe64679=new _0x38c3c9(),_0xa640a6=new _0x38c3c9(),_0x1c44b9=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x4ff2ad=/[A-Z]/g;
_0x190660['extend']({
'hasData':function(_0x1ccbca){
return _0xa640a6['hasData'](_0x1ccbca)||_0xe64679['hasData'](_0x1ccbca);

},'data':function(_0xae477d,_0x40faff,_0x15c4ae){
return _0xa640a6['access'](_0xae477d,_0x40faff,_0x15c4ae);

},'removeData':function(_0x401d64,_0x20bb8f){
_0xa640a6['remove'](_0x401d64,_0x20bb8f);

},'_data':function(_0x24c4a9,_0x125614,_0x5105af){
return _0xe64679['access'](_0x24c4a9,_0x125614,_0x5105af);

},'_removeData':function(_0x3786cf,_0x3bae41){
_0xe64679['remove'](_0x3786cf,_0x3bae41);

}
}),_0x190660['fn']['extend']({
'data':function(_0x11e6f6,_0x5a14b2){
var _0x31969a,_0x590df6,_0x4b7d55,_0x430a2e=this[0x0],_0x2eebec=_0x430a2e&&_0x430a2e['attributes'];
if(void 0x0===_0x11e6f6){
if(this['length']&&(_0x4b7d55=_0xa640a6['get'](_0x430a2e),0x1===_0x430a2e['nodeType']&&!_0xe64679['get'](_0x430a2e,'hasDataAttrs'))){
for(_0x31969a=_0x2eebec['length'];
_0x31969a--;
)_0x2eebec[_0x31969a]&&(_0x590df6=_0x2eebec[_0x31969a]['name'],0x0===_0x590df6['indexOf']('data-')&&(_0x590df6=_0x190660['camelCase'](_0x590df6['slice'](0x5)),_0x43db58(_0x430a2e,_0x590df6,_0x4b7d55[_0x590df6])));
_0xe64679['set'](_0x430a2e,'hasDataAttrs',!0x0);

}return _0x4b7d55;

}return'object'==typeof _0x11e6f6?this['each'](function(){
_0xa640a6['set'](this,_0x11e6f6);

}):_0xe5a33f(this,function(_0x1acdfa){
var _0x499e71;
if(_0x430a2e&&void 0x0===_0x1acdfa){
if((_0x499e71=_0xa640a6['get'](_0x430a2e,_0x11e6f6),void 0x0!==_0x499e71)||(_0x499e71=_0x43db58(_0x430a2e,_0x11e6f6),void 0x0!==_0x499e71))return _0x499e71;

}else this['each'](function(){
_0xa640a6['set'](this,_0x11e6f6,_0x1acdfa);

});

},null,_0x5a14b2,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x222f4c){
return this['each'](function(){
_0xa640a6['remove'](this,_0x222f4c);

});

}
}),_0x190660['extend']({
'queue':function(_0x4a32ce,_0x5aec01,_0x41d470){
var _0x5a936b;
if(_0x4a32ce)return _0x5aec01=(_0x5aec01||'fx')+'queue',_0x5a936b=_0xe64679['get'](_0x4a32ce,_0x5aec01),_0x41d470&&(!_0x5a936b||Array['isArray'](_0x41d470)?_0x5a936b=_0xe64679['access'](_0x4a32ce,_0x5aec01,_0x190660['makeArray'](_0x41d470)):_0x5a936b['push'](_0x41d470)),_0x5a936b||[];

},'dequeue':function(_0x2f1d52,_0x34ad22){
_0x34ad22=_0x34ad22||'fx';
var _0x248805=_0x190660['queue'](_0x2f1d52,_0x34ad22),_0x486f8a=_0x248805['length'],_0x2e8e1a=_0x248805['shift'](),_0x42d3e3=_0x190660['_queueHooks'](_0x2f1d52,_0x34ad22),_0x5d1ca7=function(){
_0x190660['dequeue'](_0x2f1d52,_0x34ad22);

};
'inprogress'===_0x2e8e1a&&(_0x2e8e1a=_0x248805['shift'](),_0x486f8a--),_0x2e8e1a&&('fx'===_0x34ad22&&_0x248805['unshift']('inprogress'),delete _0x42d3e3['stop'],_0x2e8e1a['call'](_0x2f1d52,_0x5d1ca7,_0x42d3e3)),!_0x486f8a&&_0x42d3e3&&_0x42d3e3['empty']['fire']();

},'_queueHooks':function(_0x4bc72d,_0x5022ee){
var _0x336050=_0x5022ee+'queueHooks';
return _0xe64679['get'](_0x4bc72d,_0x336050)||_0xe64679['access'](_0x4bc72d,_0x336050,{
'empty':_0x190660['Callbacks']('once\x20memory')['add'](function(){
_0xe64679['remove'](_0x4bc72d,[_0x5022ee+'queue',_0x336050]);

})
});

}
}),_0x190660['fn']['extend']({
'queue':function(_0xc437fe,_0x45be4f){
var _0x1c333c=0x2;
return'string'!=typeof _0xc437fe&&(_0x45be4f=_0xc437fe,_0xc437fe='fx',_0x1c333c--),arguments['length']<_0x1c333c?_0x190660['queue'](this[0x0],_0xc437fe):void 0x0===_0x45be4f?this:this['each'](function(){
var _0x532595=_0x190660['queue'](this,_0xc437fe,_0x45be4f);
_0x190660['_queueHooks'](this,_0xc437fe),'fx'===_0xc437fe&&'inprogress'!==_0x532595[0x0]&&_0x190660['dequeue'](this,_0xc437fe);

});

},'dequeue':function(_0x4a72bf){
return this['each'](function(){
_0x190660['dequeue'](this,_0x4a72bf);

});

},'clearQueue':function(_0x22a192){
return this['queue'](_0x22a192||'fx',[]);

},'promise':function(_0xd7ad58,_0x272e89){
var _0x3e9fa0,_0xc726e4=0x1,_0x586338=_0x190660['Deferred'](),_0x451181=this,_0x44112d=this['length'],_0x906dac=function(){
--_0xc726e4||_0x586338['resolveWith'](_0x451181,[_0x451181]);

};
'string'!=typeof _0xd7ad58&&(_0x272e89=_0xd7ad58,_0xd7ad58=void 0x0);
for(_0xd7ad58=_0xd7ad58||'fx';
_0x44112d--;
)(_0x3e9fa0=_0xe64679['get'](_0x451181[_0x44112d],_0xd7ad58+'queueHooks'))&&_0x3e9fa0['empty']&&(_0xc726e4++,_0x3e9fa0['empty']['add'](_0x906dac));
return _0x906dac(),_0x586338['promise'](_0x272e89);

}
});
var _0x109b58=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x43f9b1=RegExp('^(?:([+-])=|)('+_0x109b58+')([a-z%]*)$','i'),_0x1aa932=['Top','Right','Bottom','Left'],_0x1ad348=function(_0x13d351,_0xba41a4){
return _0x13d351=_0xba41a4||_0x13d351,'none'===_0x13d351['style']['display']||''===_0x13d351['style']['display']&&_0x190660['contains'](_0x13d351['ownerDocument'],_0x13d351)&&'none'===_0x190660['css'](_0x13d351,'display');

},_0x47d951=function(_0x42d85f,_0x4e79b4,_0x18e13f,_0x5c4b5e){
var _0x5093dd,_0x53cfec={

};
for(_0x5093dd in _0x4e79b4)_0x53cfec[_0x5093dd]=_0x42d85f['style'][_0x5093dd],_0x42d85f['style'][_0x5093dd]=_0x4e79b4[_0x5093dd];
_0x18e13f=_0x18e13f['apply'](_0x42d85f,_0x5c4b5e||[]);
for(_0x5093dd in _0x4e79b4)_0x42d85f['style'][_0x5093dd]=_0x53cfec[_0x5093dd];
return _0x18e13f;

},_0x3618ed={

};
_0x190660['fn']['extend']({
'show':function(){
return _0x4dfb36(this,!0x0);

},'hide':function(){
return _0x4dfb36(this);

},'toggle':function(_0x1ad9a1){
return'boolean'==typeof _0x1ad9a1?_0x1ad9a1?this['show']():this['hide']():this['each'](function(){
_0x1ad348(this)?_0x190660(this)['show']():_0x190660(this)['hide']();

});

}
});
var _0x4aec7a=/^(?:checkbox|radio)$/i,_0xdf153a=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x23d2b5=/^$|\/(?:java|ecma)script/i,_0x178d9f={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x178d9f['optgroup']=_0x178d9f['option'],_0x178d9f['tbody']=_0x178d9f['tfoot']=_0x178d9f['colgroup']=_0x178d9f['caption']=_0x178d9f['thead'],_0x178d9f['th']=_0x178d9f['td'];
var _0x1cd5f4=/<|&#?\w+;
/,_0x3abee4=_0x329ab9['createDocumentFragment']()['appendChild'](_0x329ab9['createElement']('div')),_0xea1ef0=_0x329ab9['createElement']('input');
_0xea1ef0['setAttribute']('type','radio'),_0xea1ef0['setAttribute']('checked','checked'),_0xea1ef0['setAttribute']('name','t'),_0x3abee4['appendChild'](_0xea1ef0),_0x26cea9['checkClone']=_0x3abee4['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x3abee4['innerHTML']='<textarea>x</textarea>',_0x26cea9['noCloneChecked']=!!_0x3abee4['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x463b3b=_0x329ab9['documentElement'],_0x3a0d58=/^key/,_0x3f50eb=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x366040=/^([^.]*)(?:\.(.+)|)/;
_0x190660['event']={
'global':{

},'add':function(_0x5a054a,_0x4ccc7b,_0x416236,_0x1e1805,_0x3777a6){
var _0xd49fd9,_0x338ee0,_0x22559a,_0x300232,_0x549f57,_0x326e45,_0x3af8a2,_0xed9d25,_0x4c24fd,_0x1963bc;
if(_0x549f57=_0xe64679['get'](_0x5a054a)){
_0x416236['handler']&&(_0xd49fd9=_0x416236,_0x416236=_0xd49fd9['handler'],_0x3777a6=_0xd49fd9['selector']),_0x3777a6&&_0x190660['find']['matchesSelector'](_0x463b3b,_0x3777a6),_0x416236['guid']||(_0x416236['guid']=_0x190660['guid']++),(_0x300232=_0x549f57['events'])||(_0x300232=_0x549f57['events']={

}),(_0x338ee0=_0x549f57['handle'])||(_0x338ee0=_0x549f57['handle']=function(_0x2c337d){
return'undefined'!=typeof _0x190660&&_0x190660['event']['triggered']!==_0x2c337d['type']?_0x190660['event']['dispatch']['apply'](_0x5a054a,arguments):void 0x0;

}),_0x4ccc7b=(_0x4ccc7b||'')['match'](_0x21289f)||[''];
for(_0x549f57=_0x4ccc7b['length'];
_0x549f57--;
)_0x22559a=_0x366040['exec'](_0x4ccc7b[_0x549f57])||[],_0x4c24fd=_0x1963bc=_0x22559a[0x1],_0x22559a=(_0x22559a[0x2]||'')['split']('.')['sort'](),_0x4c24fd&&(_0x3af8a2=_0x190660['event']['special'][_0x4c24fd]||{

},_0x4c24fd=(_0x3777a6?_0x3af8a2['delegateType']:_0x3af8a2['bindType'])||_0x4c24fd,_0x3af8a2=_0x190660['event']['special'][_0x4c24fd]||{

},_0x326e45=_0x190660['extend']({
'type':_0x4c24fd,'origType':_0x1963bc,'data':_0x1e1805,'handler':_0x416236,'guid':_0x416236['guid'],'selector':_0x3777a6,'needsContext':_0x3777a6&&_0x190660['expr']['match']['needsContext']['test'](_0x3777a6),'namespace':_0x22559a['join']('.')
},_0xd49fd9),(_0xed9d25=_0x300232[_0x4c24fd])||(_0xed9d25=_0x300232[_0x4c24fd]=[],_0xed9d25['delegateCount']=0x0,_0x3af8a2['setup']&&!0x1!==_0x3af8a2['setup']['call'](_0x5a054a,_0x1e1805,_0x22559a,_0x338ee0)||_0x5a054a['addEventListener']&&_0x5a054a['addEventListener'](_0x4c24fd,_0x338ee0)),_0x3af8a2['add']&&(_0x3af8a2['add']['call'](_0x5a054a,_0x326e45),_0x326e45['handler']['guid']||(_0x326e45['handler']['guid']=_0x416236['guid'])),_0x3777a6?_0xed9d25['splice'](_0xed9d25['delegateCount']++,0x0,_0x326e45):_0xed9d25['push'](_0x326e45),_0x190660['event']['global'][_0x4c24fd]=!0x0);

}
},'remove':function(_0x151cb1,_0x52602d,_0x46455f,_0x2ee01b,_0x17dcbd){
var _0x2f72ec,_0x3679ef,_0x4ad511,_0x22c482,_0x566216,_0x9e9d75,_0x4f1ef0,_0x9ed14e,_0x194bb6,_0x48c8ab,_0x4d70b5,_0xe69b65=_0xe64679['hasData'](_0x151cb1)&&_0xe64679['get'](_0x151cb1);
if(_0xe69b65&&(_0x22c482=_0xe69b65['events'])){
_0x52602d=(_0x52602d||'')['match'](_0x21289f)||[''];
for(_0x566216=_0x52602d['length'];
_0x566216--;
)if(_0x4ad511=_0x366040['exec'](_0x52602d[_0x566216])||[],_0x194bb6=_0x4d70b5=_0x4ad511[0x1],_0x48c8ab=(_0x4ad511[0x2]||'')['split']('.')['sort'](),_0x194bb6){
_0x4f1ef0=_0x190660['event']['special'][_0x194bb6]||{

},_0x194bb6=(_0x2ee01b?_0x4f1ef0['delegateType']:_0x4f1ef0['bindType'])||_0x194bb6,_0x9ed14e=_0x22c482[_0x194bb6]||[],_0x4ad511=_0x4ad511[0x2]&&RegExp('(^|\x5c.)'+_0x48c8ab['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x3679ef=_0x2f72ec=_0x9ed14e['length'];
_0x2f72ec--;
)_0x9e9d75=_0x9ed14e[_0x2f72ec],!_0x17dcbd&&_0x4d70b5!==_0x9e9d75['origType']||_0x46455f&&_0x46455f['guid']!==_0x9e9d75['guid']||_0x4ad511&&!_0x4ad511['test'](_0x9e9d75['namespace'])||_0x2ee01b&&_0x2ee01b!==_0x9e9d75['selector']&&('**'!==_0x2ee01b||!_0x9e9d75['selector'])||(_0x9ed14e['splice'](_0x2f72ec,0x1),_0x9e9d75['selector']&&_0x9ed14e['delegateCount']--,_0x4f1ef0['remove']&&_0x4f1ef0['remove']['call'](_0x151cb1,_0x9e9d75));
_0x3679ef&&!_0x9ed14e['length']&&(_0x4f1ef0['teardown']&&!0x1!==_0x4f1ef0['teardown']['call'](_0x151cb1,_0x48c8ab,_0xe69b65['handle'])||_0x190660['removeEvent'](_0x151cb1,_0x194bb6,_0xe69b65['handle']),delete _0x22c482[_0x194bb6]);

}else{
for(_0x194bb6 in _0x22c482)_0x190660['event']['remove'](_0x151cb1,_0x194bb6+_0x52602d[_0x566216],_0x46455f,_0x2ee01b,!0x0);

}_0x190660['isEmptyObject'](_0x22c482)&&_0xe64679['remove'](_0x151cb1,'handle\x20events');

}
},'dispatch':function(_0x248479){
var _0x96111c=_0x190660['event']['fix'](_0x248479),_0x4aa4eb,_0x496db1,_0x3ce3b5,_0x3494e7,_0x5029a1,_0x3d89e3,_0x3a4d0a=Array(arguments['length']);
_0x496db1=(_0xe64679['get'](this,'events')||{

})[_0x96111c['type']]||[];
var _0xbd0736=_0x190660['event']['special'][_0x96111c['type']]||{

};
_0x3a4d0a[0x0]=_0x96111c;
for(_0x4aa4eb=0x1;
_0x4aa4eb<arguments['length'];
_0x4aa4eb++)_0x3a4d0a[_0x4aa4eb]=arguments[_0x4aa4eb];
if(_0x96111c['delegateTarget']=this,!_0xbd0736['preDispatch']||!0x1!==_0xbd0736['preDispatch']['call'](this,_0x96111c)){
_0x3d89e3=_0x190660['event']['handlers']['call'](this,_0x96111c,_0x496db1);
for(_0x4aa4eb=0x0;
(_0x3494e7=_0x3d89e3[_0x4aa4eb++])&&!_0x96111c['isPropagationStopped']();
){
_0x96111c['currentTarget']=_0x3494e7['elem'];
for(_0x496db1=0x0;
(_0x5029a1=_0x3494e7['handlers'][_0x496db1++])&&!_0x96111c['isImmediatePropagationStopped']();
)_0x96111c['rnamespace']&&!_0x96111c['rnamespace']['test'](_0x5029a1['namespace'])||(_0x96111c['handleObj']=_0x5029a1,_0x96111c['data']=_0x5029a1['data'],_0x3ce3b5=((_0x190660['event']['special'][_0x5029a1['origType']]||{

})['handle']||_0x5029a1['handler'])['apply'](_0x3494e7['elem'],_0x3a4d0a),void 0x0!==_0x3ce3b5&&!0x1===(_0x96111c['result']=_0x3ce3b5)&&(_0x96111c['preventDefault'](),_0x96111c['stopPropagation']()));

}return _0xbd0736['postDispatch']&&_0xbd0736['postDispatch']['call'](this,_0x96111c),_0x96111c['result'];

}
},'handlers':function(_0x1e08ce,_0x3e0c55){
var _0x270d48,_0x2f9143,_0x5c1da0,_0xda0107,_0x1067d1,_0x3c92de=[],_0x29118f=_0x3e0c55['delegateCount'],_0x8133d6=_0x1e08ce['target'];
if(_0x29118f&&_0x8133d6['nodeType']&&!('click'===_0x1e08ce['type']&&0x1<=_0x1e08ce['button'])){
for(;
_0x8133d6!==this;
_0x8133d6=_0x8133d6['parentNode']||this)if(0x1===_0x8133d6['nodeType']&&('click'!==_0x1e08ce['type']||!0x0!==_0x8133d6['disabled'])){
_0xda0107=[],_0x1067d1={

};
for(_0x270d48=0x0;
_0x270d48<_0x29118f;
_0x270d48++)_0x2f9143=_0x3e0c55[_0x270d48],_0x5c1da0=_0x2f9143['selector']+'\x20',void 0x0===_0x1067d1[_0x5c1da0]&&(_0x1067d1[_0x5c1da0]=_0x2f9143['needsContext']?-0x1<_0x190660(_0x5c1da0,this)['index'](_0x8133d6):_0x190660['find'](_0x5c1da0,this,null,[_0x8133d6])['length']),_0x1067d1[_0x5c1da0]&&_0xda0107['push'](_0x2f9143);
_0xda0107['length']&&_0x3c92de['push']({
'elem':_0x8133d6,'handlers':_0xda0107
});

}
}return _0x8133d6=this,_0x29118f<_0x3e0c55['length']&&_0x3c92de['push']({
'elem':_0x8133d6,'handlers':_0x3e0c55['slice'](_0x29118f)
}),_0x3c92de;

},'addProp':function(_0x853c88,_0x3cfb5a){
Object['defineProperty'](_0x190660['Event']['prototype'],_0x853c88,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x190660['isFunction'](_0x3cfb5a)?function(){
if(this['originalEvent'])return _0x3cfb5a(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x853c88];

},'set':function(_0x382843){
Object['defineProperty'](this,_0x853c88,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x382843
});

}
});

},'fix':function(_0x4278bb){
return _0x4278bb[_0x190660['expando']]?_0x4278bb:new _0x190660['Event'](_0x4278bb);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x142032()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x142032()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0xf718(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x2f6128){
return _0xf718(_0x2f6128['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x8a154b){
void 0x0!==_0x8a154b['result']&&_0x8a154b['originalEvent']&&(_0x8a154b['originalEvent']['returnValue']=_0x8a154b['result']);

}
}
}
},_0x190660['removeEvent']=function(_0x3bfe3f,_0x8e6588,_0x307949){
_0x3bfe3f['removeEventListener']&&_0x3bfe3f['removeEventListener'](_0x8e6588,_0x307949);

},_0x190660['Event']=function(_0x14fa6c,_0x36912c){
return this instanceof _0x190660['Event']?(_0x14fa6c&&_0x14fa6c['type']?(this['originalEvent']=_0x14fa6c,this['type']=_0x14fa6c['type'],this['isDefaultPrevented']=_0x14fa6c['defaultPrevented']||void 0x0===_0x14fa6c['defaultPrevented']&&!0x1===_0x14fa6c['returnValue']?_0x1e5c5f:_0x4780c9,this['target']=_0x14fa6c['target']&&0x3===_0x14fa6c['target']['nodeType']?_0x14fa6c['target']['parentNode']:_0x14fa6c['target'],this['currentTarget']=_0x14fa6c['currentTarget'],this['relatedTarget']=_0x14fa6c['relatedTarget']):this['type']=_0x14fa6c,_0x36912c&&_0x190660['extend'](this,_0x36912c),this['timeStamp']=_0x14fa6c&&_0x14fa6c['timeStamp']||_0x190660['now'](),void(this[_0x190660['expando']]=!0x0)):new _0x190660['Event'](_0x14fa6c,_0x36912c);

},_0x190660['Event']['prototype']={
'constructor':_0x190660['Event'],'isDefaultPrevented':_0x4780c9,'isPropagationStopped':_0x4780c9,'isImmediatePropagationStopped':_0x4780c9,'isSimulated':!0x1,'preventDefault':function(){
var _0x4999ea=this['originalEvent'];
this['isDefaultPrevented']=_0x1e5c5f,_0x4999ea&&!this['isSimulated']&&_0x4999ea['preventDefault']();

},'stopPropagation':function(){
var _0x218100=this['originalEvent'];
this['isPropagationStopped']=_0x1e5c5f,_0x218100&&!this['isSimulated']&&_0x218100['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x3926d2=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x1e5c5f,_0x3926d2&&!this['isSimulated']&&_0x3926d2['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x190660['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x326054){
var _0x3d46f3=_0x326054['button'];
return null==_0x326054['which']&&_0x3a0d58['test'](_0x326054['type'])?null!=_0x326054['charCode']?_0x326054['charCode']:_0x326054['keyCode']:!_0x326054['which']&&void 0x0!==_0x3d46f3&&_0x3f50eb['test'](_0x326054['type'])?0x1&_0x3d46f3?0x1:0x2&_0x3d46f3?0x3:0x4&_0x3d46f3?0x2:0x0:_0x326054['which'];

}
},_0x190660['event']['addProp']),_0x190660['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x7c4c0e,_0x182384){
_0x190660['event']['special'][_0x7c4c0e]={
'delegateType':_0x182384,'bindType':_0x182384,'handle':function(_0xb2d623){
var _0x4802b5,_0x393047=_0xb2d623['relatedTarget'],_0x360365=_0xb2d623['handleObj'];
return _0x393047&&(_0x393047===this||_0x190660['contains'](this,_0x393047))||(_0xb2d623['type']=_0x360365['origType'],_0x4802b5=_0x360365['handler']['apply'](this,arguments),_0xb2d623['type']=_0x182384),_0x4802b5;

}
};

}),_0x190660['fn']['extend']({
'on':function(_0x4d5eb8,_0x39bd7b,_0x407e8b,_0x519e4c){
return _0x3cf4fe(this,_0x4d5eb8,_0x39bd7b,_0x407e8b,_0x519e4c);

},'one':function(_0x13f018,_0x3fab32,_0x4e08d2,_0x1072be){
return _0x3cf4fe(this,_0x13f018,_0x3fab32,_0x4e08d2,_0x1072be,0x1);

},'off':function(_0x2874cd,_0x2ddcec,_0x56faa6){
var _0x1dd59d,_0x1802aa;
if(_0x2874cd&&_0x2874cd['preventDefault']&&_0x2874cd['handleObj'])return _0x1dd59d=_0x2874cd['handleObj'],_0x190660(_0x2874cd['delegateTarget'])['off'](_0x1dd59d['namespace']?_0x1dd59d['origType']+'.'+_0x1dd59d['namespace']:_0x1dd59d['origType'],_0x1dd59d['selector'],_0x1dd59d['handler']),this;
if('object'==typeof _0x2874cd){
for(_0x1802aa in _0x2874cd)this['off'](_0x1802aa,_0x2ddcec,_0x2874cd[_0x1802aa]);
return this;

}return!0x1!==_0x2ddcec&&'function'!=typeof _0x2ddcec||(_0x56faa6=_0x2ddcec,_0x2ddcec=void 0x0),!0x1===_0x56faa6&&(_0x56faa6=_0x4780c9),this['each'](function(){
_0x190660['event']['remove'](this,_0x2874cd,_0x56faa6,_0x2ddcec);

});

}
});
var _0x28c8b8=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x262482=/<script|<style|<link/i,_0x49e578=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x194640=/^true\/(.*)/,_0x5799a9=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x190660['extend']({
'htmlPrefilter':function(_0x3098b2){
return _0x3098b2['replace'](_0x28c8b8,'<$1></$2>');

},'clone':function(_0x168368,_0xa531e,_0x464051){
var _0x84993e,_0x31a1e4,_0x3b8081,_0x3d1768,_0x4d1124=_0x168368['cloneNode'](!0x0),_0x19ae95=_0x190660['contains'](_0x168368['ownerDocument'],_0x168368);
if(!_0x26cea9['noCloneChecked']&&!(0x1!==_0x168368['nodeType']&&0xb!==_0x168368['nodeType']||_0x190660['isXMLDoc'](_0x168368))){
_0x3d1768=_0x184c17(_0x4d1124),_0x3b8081=_0x184c17(_0x168368),_0x84993e=0x0;
for(_0x31a1e4=_0x3b8081['length'];
_0x84993e<_0x31a1e4;
_0x84993e++){
var _0x5d6381=_0x3b8081[_0x84993e],_0x330146=_0x3d1768[_0x84993e],_0x51f57e=_0x330146['nodeName']['toLowerCase']();
'input'===_0x51f57e&&_0x4aec7a['test'](_0x5d6381['type'])?_0x330146['checked']=_0x5d6381['checked']:'input'!==_0x51f57e&&'textarea'!==_0x51f57e||(_0x330146['defaultValue']=_0x5d6381['defaultValue']);

}
}if(_0xa531e){
if(_0x464051){
_0x3b8081=_0x3b8081||_0x184c17(_0x168368),_0x3d1768=_0x3d1768||_0x184c17(_0x4d1124),_0x84993e=0x0;
for(_0x31a1e4=_0x3b8081['length'];
_0x84993e<_0x31a1e4;
_0x84993e++)_0x1e50e2(_0x3b8081[_0x84993e],_0x3d1768[_0x84993e]);

}else _0x1e50e2(_0x168368,_0x4d1124);

}return _0x3d1768=_0x184c17(_0x4d1124,'script'),0x0<_0x3d1768['length']&&_0x2454a0(_0x3d1768,!_0x19ae95&&_0x184c17(_0x168368,'script')),_0x4d1124;

},'cleanData':function(_0x3c89d1){
for(var _0x1c9096,_0x5c3f2f,_0x42ac0d,_0x531d6c=_0x190660['event']['special'],_0x437740=0x0;
void 0x0!==(_0x5c3f2f=_0x3c89d1[_0x437740]);
_0x437740++)if(_0x4b55c8(_0x5c3f2f)){
if(_0x1c9096=_0x5c3f2f[_0xe64679['expando']]){
if(_0x1c9096['events']){
for(_0x42ac0d in _0x1c9096['events'])_0x531d6c[_0x42ac0d]?_0x190660['event']['remove'](_0x5c3f2f,_0x42ac0d):_0x190660['removeEvent'](_0x5c3f2f,_0x42ac0d,_0x1c9096['handle']);

}_0x5c3f2f[_0xe64679['expando']]=void 0x0;

}_0x5c3f2f[_0xa640a6['expando']]&&(_0x5c3f2f[_0xa640a6['expando']]=void 0x0);

}
}
}),_0x190660['fn']['extend']({
'detach':function(_0x89ef5a){
return _0x55b2a1(this,_0x89ef5a,!0x0);

},'remove':function(_0x53d101){
return _0x55b2a1(this,_0x53d101);

},'text':function(_0x4e46ba){
return _0xe5a33f(this,function(_0x294829){
return void 0x0===_0x294829?_0x190660['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x294829);

});

},null,_0x4e46ba,arguments['length']);

},'append':function(){
return _0x4aa58a(this,arguments,function(_0x199c7){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x284a84(this,_0x199c7)['appendChild'](_0x199c7);

});

},'prepend':function(){
return _0x4aa58a(this,arguments,function(_0x188d6f){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x10fd32=_0x284a84(this,_0x188d6f);
_0x10fd32['insertBefore'](_0x188d6f,_0x10fd32['firstChild']);

}
});

},'before':function(){
return _0x4aa58a(this,arguments,function(_0x2e9b46){
this['parentNode']&&this['parentNode']['insertBefore'](_0x2e9b46,this);

});

},'after':function(){
return _0x4aa58a(this,arguments,function(_0x4f24d3){
this['parentNode']&&this['parentNode']['insertBefore'](_0x4f24d3,this['nextSibling']);

});

},'empty':function(){
for(var _0x51c6a6,_0x30fe4d=0x0;
null!=(_0x51c6a6=this[_0x30fe4d]);
_0x30fe4d++)0x1===_0x51c6a6['nodeType']&&(_0x190660['cleanData'](_0x184c17(_0x51c6a6,!0x1)),_0x51c6a6['textContent']='');
return this;

},'clone':function(_0x555dcb,_0x3274be){
return _0x555dcb=null!=_0x555dcb&&_0x555dcb,_0x3274be=null==_0x3274be?_0x555dcb:_0x3274be,this['map'](function(){
return _0x190660['clone'](this,_0x555dcb,_0x3274be);

});

},'html':function(_0x2f7b70){
return _0xe5a33f(this,function(_0x3933d7){
var _0x5f4d86=this[0x0]||{

},_0x5d1710=0x0,_0x240163=this['length'];
if(void 0x0===_0x3933d7&&0x1===_0x5f4d86['nodeType'])return _0x5f4d86['innerHTML'];
if('string'==typeof _0x3933d7&&!_0x262482['test'](_0x3933d7)&&!_0x178d9f[(_0xdf153a['exec'](_0x3933d7)||['',''])[0x1]['toLowerCase']()]){
_0x3933d7=_0x190660['htmlPrefilter'](_0x3933d7);
try{
for(;
_0x5d1710<_0x240163;
_0x5d1710++)_0x5f4d86=this[_0x5d1710]||{

},0x1===_0x5f4d86['nodeType']&&(_0x190660['cleanData'](_0x184c17(_0x5f4d86,!0x1)),_0x5f4d86['innerHTML']=_0x3933d7);
_0x5f4d86=0x0;

}catch(_0x1adce9){

}
}_0x5f4d86&&this['empty']()['append'](_0x3933d7);

},null,_0x2f7b70,arguments['length']);

},'replaceWith':function(){
var _0x528cc9=[];
return _0x4aa58a(this,arguments,function(_0xd2fe4e){
var _0x5f1d3f=this['parentNode'];
0x0>_0x190660['inArray'](this,_0x528cc9)&&(_0x190660['cleanData'](_0x184c17(this)),_0x5f1d3f&&_0x5f1d3f['replaceChild'](_0xd2fe4e,this));

},_0x528cc9);

}
}),_0x190660['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x474b33,_0x1950dc){
_0x190660['fn'][_0x474b33]=function(_0x1801a3){
for(var _0x2d1dbd=[],_0x5aee61=_0x190660(_0x1801a3),_0x13b081=_0x5aee61['length']-0x1,_0x22eda5=0x0;
_0x22eda5<=_0x13b081;
_0x22eda5++)_0x1801a3=_0x22eda5===_0x13b081?this:this['clone'](!0x0),_0x190660(_0x5aee61[_0x22eda5])[_0x1950dc](_0x1801a3),_0xdf6147['apply'](_0x2d1dbd,_0x1801a3['get']());
return this['pushStack'](_0x2d1dbd);

};

});
var _0x76dccd=/^margin/,_0x348af8=RegExp('^('+_0x109b58+')(?!px)[a-z%]+$','i'),_0x56fa7c=function(_0x5358f7){
var _0xdb0626=_0x5358f7['ownerDocument']['defaultView'];
return _0xdb0626&&_0xdb0626['opener']||(_0xdb0626=_0xddcae7),_0xdb0626['getComputedStyle'](_0x5358f7);

},_0x5c9154=function(){
if(_0x492c07){
_0x492c07['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x492c07['innerHTML']='',_0x463b3b['appendChild'](_0x200f0c);
var _0x344739=_0xddcae7['getComputedStyle'](_0x492c07);
_0x40907e='1%'!==_0x344739['top'],_0x1d4f7c='2px'===_0x344739['marginLeft'],_0x27af9a='4px'===_0x344739['width'],_0x492c07['style']['marginRight']='50%',_0x53d709='4px'===_0x344739['marginRight'],_0x463b3b['removeChild'](_0x200f0c),_0x492c07=null;

}
},_0x40907e,_0x27af9a,_0x53d709,_0x1d4f7c,_0x200f0c=_0x329ab9['createElement']('div'),_0x492c07=_0x329ab9['createElement']('div');
_0x492c07['style']&&(_0x492c07['style']['backgroundClip']='content-box',_0x492c07['cloneNode'](!0x0)['style']['backgroundClip']='',_0x26cea9['clearCloneStyle']='content-box'===_0x492c07['style']['backgroundClip'],_0x200f0c['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x200f0c['appendChild'](_0x492c07),_0x190660['extend'](_0x26cea9,{
'pixelPosition':function(){
return _0x5c9154(),_0x40907e;

},'boxSizingReliable':function(){
return _0x5c9154(),_0x27af9a;

},'pixelMarginRight':function(){
return _0x5c9154(),_0x53d709;

},'reliableMarginLeft':function(){
return _0x5c9154(),_0x1d4f7c;

}
})),!0x0;
var _0x3567f3=/^(none|table(?!-c[ea]).+)/,_0x32d79d=/^--/,_0x15229c={
'position':'absolute','visibility':'hidden','display':'block'
},_0x33d352={
'letterSpacing':'0','fontWeight':'400'
},_0x163341=['Webkit','Moz','ms'],_0x24e0ef=_0x329ab9['createElement']('div')['style'];
_0x190660['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x5e2876,_0x17e058){
if(_0x17e058){
var _0x2cb0b2=_0x207b0c(_0x5e2876,'opacity');
return''===_0x2cb0b2?'1':_0x2cb0b2;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x453a2f,_0x5932f0,_0x3f3801,_0x53006d){
if(_0x453a2f&&0x3!==_0x453a2f['nodeType']&&0x8!==_0x453a2f['nodeType']&&_0x453a2f['style']){
var _0x417ef8,_0x28bc05,_0x17e209,_0x28079a=_0x190660['camelCase'](_0x5932f0),_0x5b9d9e=_0x32d79d['test'](_0x5932f0),_0x59f664=_0x453a2f['style'];
return _0x5b9d9e||(_0x5932f0=_0x3ed007(_0x28079a)),_0x17e209=_0x190660['cssHooks'][_0x5932f0]||_0x190660['cssHooks'][_0x28079a],void 0x0===_0x3f3801?_0x17e209&&'get'in _0x17e209&&void 0x0!==(_0x417ef8=_0x17e209['get'](_0x453a2f,!0x1,_0x53006d))?_0x417ef8:_0x59f664[_0x5932f0]:(_0x28bc05=typeof _0x3f3801,'string'===_0x28bc05&&(_0x417ef8=_0x43f9b1['exec'](_0x3f3801))&&_0x417ef8[0x1]&&(_0x3f3801=_0x98490d(_0x453a2f,_0x5932f0,_0x417ef8),_0x28bc05='number'),null!=_0x3f3801&&_0x3f3801===_0x3f3801&&('number'===_0x28bc05&&(_0x3f3801+=_0x417ef8&&_0x417ef8[0x3]||(_0x190660['cssNumber'][_0x28079a]?'':'px')),_0x26cea9['clearCloneStyle']||''!==_0x3f3801||0x0!==_0x5932f0['indexOf']('background')||(_0x59f664[_0x5932f0]='inherit'),_0x17e209&&'set'in _0x17e209&&void 0x0===(_0x3f3801=_0x17e209['set'](_0x453a2f,_0x3f3801,_0x53006d))||(_0x5b9d9e?_0x59f664['setProperty'](_0x5932f0,_0x3f3801):_0x59f664[_0x5932f0]=_0x3f3801)),void 0x0);

}
},'css':function(_0xfff799,_0x114c81,_0x5ceac2,_0x7ffb8c){
var _0x2bedad,_0x35a071,_0x5f30be,_0x2a7d89=_0x190660['camelCase'](_0x114c81);
return _0x32d79d['test'](_0x114c81)||(_0x114c81=_0x3ed007(_0x2a7d89)),_0x5f30be=_0x190660['cssHooks'][_0x114c81]||_0x190660['cssHooks'][_0x2a7d89],_0x5f30be&&'get'in _0x5f30be&&(_0x2bedad=_0x5f30be['get'](_0xfff799,!0x0,_0x5ceac2)),void 0x0===_0x2bedad&&(_0x2bedad=_0x207b0c(_0xfff799,_0x114c81,_0x7ffb8c)),'normal'===_0x2bedad&&_0x114c81 in _0x33d352&&(_0x2bedad=_0x33d352[_0x114c81]),''===_0x5ceac2||_0x5ceac2?(_0x35a071=parseFloat(_0x2bedad),!0x0===_0x5ceac2||isFinite(_0x35a071)?_0x35a071||0x0:_0x2bedad):_0x2bedad;

}
}),_0x190660['each'](['height','width'],function(_0x18e365,_0x442b93){
_0x190660['cssHooks'][_0x442b93]={
'get':function(_0x1f9926,_0x42e665,_0x3c4a3e){
if(_0x42e665)return!_0x3567f3['test'](_0x190660['css'](_0x1f9926,'display'))||_0x1f9926['getClientRects']()['length']&&_0x1f9926['getBoundingClientRect']()['width']?_0x373faf(_0x1f9926,_0x442b93,_0x3c4a3e):_0x47d951(_0x1f9926,_0x15229c,function(){
return _0x373faf(_0x1f9926,_0x442b93,_0x3c4a3e);

});

},'set':function(_0x3c0fe7,_0x4a8ee2,_0x80a607){
var _0x33fa6e,_0x4b8671=_0x80a607&&_0x56fa7c(_0x3c0fe7);
return _0x80a607=_0x80a607&&_0x951635(_0x3c0fe7,_0x442b93,_0x80a607,'border-box'===_0x190660['css'](_0x3c0fe7,'boxSizing',!0x1,_0x4b8671),_0x4b8671),(_0x80a607&&(_0x33fa6e=_0x43f9b1['exec'](_0x4a8ee2))&&'px'!==(_0x33fa6e[0x3]||'px')&&(_0x3c0fe7['style'][_0x442b93]=_0x4a8ee2,_0x4a8ee2=_0x190660['css'](_0x3c0fe7,_0x442b93)),_0x1d3874(_0x3c0fe7,_0x4a8ee2,_0x80a607));

}
};

}),_0x190660['cssHooks']['marginLeft']=_0xfdb2cd(_0x26cea9['reliableMarginLeft'],function(_0x263ce6,_0x33d22e){
if(_0x33d22e)return(parseFloat(_0x207b0c(_0x263ce6,'marginLeft'))||_0x263ce6['getBoundingClientRect']()['left']-_0x47d951(_0x263ce6,{
'marginLeft':0x0
},function(){
return _0x263ce6['getBoundingClientRect']()['left'];

}))+'px';

}),_0x190660['each']({
'margin':'','padding':'','border':'Width'
},function(_0x4267d8,_0xcc7783){
_0x190660['cssHooks'][_0x4267d8+_0xcc7783]={
'expand':function(_0x419eef){
var _0x5070cb=0x0,_0x49d4d1={

};
for(_0x419eef='string'==typeof _0x419eef?_0x419eef['split']('\x20'):[_0x419eef];
0x4>_0x5070cb;
_0x5070cb++)_0x49d4d1[_0x4267d8+_0x1aa932[_0x5070cb]+_0xcc7783]=_0x419eef[_0x5070cb]||_0x419eef[_0x5070cb-0x2]||_0x419eef[0x0];
return _0x49d4d1;

}
},_0x76dccd['test'](_0x4267d8)||(_0x190660['cssHooks'][_0x4267d8+_0xcc7783]['set']=_0x1d3874);

}),_0x190660['fn']['extend']({
'css':function(_0xb3c510,_0x4b4fa0){
return _0xe5a33f(this,function(_0x4e984f,_0x4c9368,_0x4e9da2){
var _0x205f31,_0xe80221={

},_0x50c4d1=0x0;
if(Array['isArray'](_0x4c9368)){
_0x4e9da2=_0x56fa7c(_0x4e984f);
for(_0x205f31=_0x4c9368['length'];
_0x50c4d1<_0x205f31;
_0x50c4d1++)_0xe80221[_0x4c9368[_0x50c4d1]]=_0x190660['css'](_0x4e984f,_0x4c9368[_0x50c4d1],!0x1,_0x4e9da2);
return _0xe80221;

}return void 0x0!==_0x4e9da2?_0x190660['style'](_0x4e984f,_0x4c9368,_0x4e9da2):_0x190660['css'](_0x4e984f,_0x4c9368);

},_0xb3c510,_0x4b4fa0,0x1<arguments['length']);

}
}),_0x190660['Tween']=_0x532fc1,_0x532fc1['prototype']={
'constructor':_0x532fc1,'init':function(_0x56851d,_0x3e80c6,_0x42abca,_0x56a2e8,_0x2d26fb,_0x52aee1){
this['elem']=_0x56851d,this['prop']=_0x42abca,this['easing']=_0x2d26fb||_0x190660['easing']['_default'],this['options']=_0x3e80c6,this['start']=this['now']=this['cur'](),this['end']=_0x56a2e8,this['unit']=_0x52aee1||(_0x190660['cssNumber'][_0x42abca]?'':'px');

},'cur':function(){
var _0x4941ce=_0x532fc1['propHooks'][this['prop']];
return _0x4941ce&&_0x4941ce['get']?_0x4941ce['get'](this):_0x532fc1['propHooks']['_default']['get'](this);

},'run':function(_0x54b117){
var _0x3c9f12,_0x146da1=_0x532fc1['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x3c9f12=_0x190660['easing'][this['easing']](_0x54b117,this['options']['duration']*_0x54b117,0x0,0x1,this['options']['duration']):this['pos']=_0x3c9f12=_0x54b117,this['now']=(this['end']-this['start'])*_0x3c9f12+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x146da1&&_0x146da1['set']?_0x146da1['set'](this):_0x532fc1['propHooks']['_default']['set'](this),this;

}
},_0x532fc1['prototype']['init']['prototype']=_0x532fc1['prototype'],_0x532fc1['propHooks']={
'_default':{
'get':function(_0x4331de){
var _0x5ad498;
return 0x1!==_0x4331de['elem']['nodeType']||null!=_0x4331de['elem'][_0x4331de['prop']]&&null==_0x4331de['elem']['style'][_0x4331de['prop']]?_0x4331de['elem'][_0x4331de['prop']]:(_0x5ad498=_0x190660['css'](_0x4331de['elem'],_0x4331de['prop'],''),_0x5ad498&&'auto'!==_0x5ad498?_0x5ad498:0x0);

},'set':function(_0x19b5a8){
_0x190660['fx']['step'][_0x19b5a8['prop']]?_0x190660['fx']['step'][_0x19b5a8['prop']](_0x19b5a8):0x1!==_0x19b5a8['elem']['nodeType']||null==_0x19b5a8['elem']['style'][_0x190660['cssProps'][_0x19b5a8['prop']]]&&!_0x190660['cssHooks'][_0x19b5a8['prop']]?_0x19b5a8['elem'][_0x19b5a8['prop']]=_0x19b5a8['now']:_0x190660['style'](_0x19b5a8['elem'],_0x19b5a8['prop'],_0x19b5a8['now']+_0x19b5a8['unit']);

}
}
},_0x532fc1['propHooks']['scrollTop']=_0x532fc1['propHooks']['scrollLeft']={
'set':function(_0x8c00c0){
_0x8c00c0['elem']['nodeType']&&_0x8c00c0['elem']['parentNode']&&(_0x8c00c0['elem'][_0x8c00c0['prop']]=_0x8c00c0['now']);

}
},_0x190660['easing']={
'linear':function(_0x43515d){
return _0x43515d;

},'swing':function(_0x118aec){
return 0.5-Math['cos'](_0x118aec*Math['PI'])/0x2;

},'_default':'swing'
},_0x190660['fx']=_0x532fc1['prototype']['init'],_0x190660['fx']['step']={

};
var _0x54c7df,_0x29bd2c,_0x2a46ec=/^(?:toggle|show|hide)$/,_0x42047e=/queueHooks$/;
_0x190660['Animation']=_0x190660['extend'](_0x2c2f9a,{
'tweeners':{
'*':[function(_0x4a478a,_0xf3c448){
var _0x52557c=this['createTween'](_0x4a478a,_0xf3c448);
return _0x98490d(_0x52557c['elem'],_0x4a478a,_0x43f9b1['exec'](_0xf3c448),_0x52557c),_0x52557c;

}]
},'tweener':function(_0x574940,_0x2fc8dc){
_0x190660['isFunction'](_0x574940)?(_0x2fc8dc=_0x574940,_0x574940=['*']):_0x574940=_0x574940['match'](_0x21289f);
for(var _0x43d8d9,_0x350570=0x0,_0x44d110=_0x574940['length'];
_0x350570<_0x44d110;
_0x350570++)_0x43d8d9=_0x574940[_0x350570],_0x2c2f9a['tweeners'][_0x43d8d9]=_0x2c2f9a['tweeners'][_0x43d8d9]||[],_0x2c2f9a['tweeners'][_0x43d8d9]['unshift'](_0x2fc8dc);

},'prefilters':[function(_0x33142b,_0x1a4ca8,_0xfceff4){
var _0x3ade16,_0x33321f,_0x32b316,_0x170a59,_0x3dd36d,_0x438681,_0x2d2ab4,_0x5e3cf4,_0x2d8416='width'in _0x1a4ca8||'height'in _0x1a4ca8,_0x57c93f=this,_0x2232a8={

},_0xb316e3=_0x33142b['style'],_0x3ead23=_0x33142b['nodeType']&&_0x1ad348(_0x33142b),_0x5d14cd=_0xe64679['get'](_0x33142b,'fxshow');
_0xfceff4['queue']||(_0x170a59=_0x190660['_queueHooks'](_0x33142b,'fx'),null==_0x170a59['unqueued']&&(_0x170a59['unqueued']=0x0,_0x3dd36d=_0x170a59['empty']['fire'],_0x170a59['empty']['fire']=function(){
_0x170a59['unqueued']||_0x3dd36d();

}),_0x170a59['unqueued']++,_0x57c93f['always'](function(){
_0x57c93f['always'](function(){
_0x170a59['unqueued']--,_0x190660['queue'](_0x33142b,'fx')['length']||_0x170a59['empty']['fire']();

});

}));
for(_0x3ade16 in _0x1a4ca8)if(_0x33321f=_0x1a4ca8[_0x3ade16],_0x2a46ec['test'](_0x33321f)){
if(delete _0x1a4ca8[_0x3ade16],_0x32b316=_0x32b316||'toggle'===_0x33321f,_0x33321f===(_0x3ead23?'hide':'show')){
if('show'!==_0x33321f||!_0x5d14cd||void 0x0===_0x5d14cd[_0x3ade16])continue;
_0x3ead23=!0x0;

}_0x2232a8[_0x3ade16]=_0x5d14cd&&_0x5d14cd[_0x3ade16]||_0x190660['style'](_0x33142b,_0x3ade16);

}if(_0x438681=!_0x190660['isEmptyObject'](_0x1a4ca8),_0x438681||!_0x190660['isEmptyObject'](_0x2232a8)){
for(_0x3ade16 in(_0x2d8416&&0x1===_0x33142b['nodeType']&&(_0xfceff4['overflow']=[_0xb316e3['overflow'],_0xb316e3['overflowX'],_0xb316e3['overflowY']],_0x2d2ab4=_0x5d14cd&&_0x5d14cd['display'],null==_0x2d2ab4&&(_0x2d2ab4=_0xe64679['get'](_0x33142b,'display')),_0x5e3cf4=_0x190660['css'](_0x33142b,'display'),'none'===_0x5e3cf4&&(_0x2d2ab4?_0x5e3cf4=_0x2d2ab4:(_0x4dfb36([_0x33142b],!0x0),_0x2d2ab4=_0x33142b['style']['display']||_0x2d2ab4,_0x5e3cf4=_0x190660['css'](_0x33142b,'display'),_0x4dfb36([_0x33142b]))),('inline'===_0x5e3cf4||'inline-block'===_0x5e3cf4&&null!=_0x2d2ab4)&&'none'===_0x190660['css'](_0x33142b,'float')&&(_0x438681||(_0x57c93f['done'](function(){
_0xb316e3['display']=_0x2d2ab4;

}),null==_0x2d2ab4&&(_0x5e3cf4=_0xb316e3['display'],_0x2d2ab4='none'===_0x5e3cf4?'':_0x5e3cf4)),_0xb316e3['display']='inline-block')),_0xfceff4['overflow']&&(_0xb316e3['overflow']='hidden',_0x57c93f['always'](function(){
_0xb316e3['overflow']=_0xfceff4['overflow'][0x0],_0xb316e3['overflowX']=_0xfceff4['overflow'][0x1],_0xb316e3['overflowY']=_0xfceff4['overflow'][0x2];

})),_0x438681=!0x1,_0x2232a8))_0x438681||(_0x5d14cd?'hidden'in _0x5d14cd&&(_0x3ead23=_0x5d14cd['hidden']):_0x5d14cd=_0xe64679['access'](_0x33142b,'fxshow',{
'display':_0x2d2ab4
}),_0x32b316&&(_0x5d14cd['hidden']=!_0x3ead23),_0x3ead23&&_0x4dfb36([_0x33142b],!0x0),_0x57c93f['done'](function(){
_0x3ead23||_0x4dfb36([_0x33142b]),_0xe64679['remove'](_0x33142b,'fxshow');
for(_0x3ade16 in _0x2232a8)_0x190660['style'](_0x33142b,_0x3ade16,_0x2232a8[_0x3ade16]);

})),_0x438681=_0x24f634(_0x3ead23?_0x5d14cd[_0x3ade16]:0x0,_0x3ade16,_0x57c93f),_0x3ade16 in _0x5d14cd||(_0x5d14cd[_0x3ade16]=_0x438681['start'],_0x3ead23&&(_0x438681['end']=_0x438681['start'],_0x438681['start']=0x0));

}
}],'prefilter':function(_0x8d3584,_0x36ed47){
_0x36ed47?_0x2c2f9a['prefilters']['unshift'](_0x8d3584):_0x2c2f9a['prefilters']['push'](_0x8d3584);

}
}),_0x190660['speed']=function(_0x547690,_0xb2f9e3,_0x552a49){
var _0x57168d=_0x547690&&'object'==typeof _0x547690?_0x190660['extend']({

},_0x547690):{
'complete':_0x552a49||!_0x552a49&&_0xb2f9e3||_0x190660['isFunction'](_0x547690)&&_0x547690,'duration':_0x547690,'easing':_0x552a49&&_0xb2f9e3||_0xb2f9e3&&!_0x190660['isFunction'](_0xb2f9e3)&&_0xb2f9e3
};
return _0x190660['fx']['off']?_0x57168d['duration']=0x0:'number'!=typeof _0x57168d['duration']&&(_0x57168d['duration']in _0x190660['fx']['speeds']?_0x57168d['duration']=_0x190660['fx']['speeds'][_0x57168d['duration']]:_0x57168d['duration']=_0x190660['fx']['speeds']['_default']),null!=_0x57168d['queue']&&!0x0!==_0x57168d['queue']||(_0x57168d['queue']='fx'),_0x57168d['old']=_0x57168d['complete'],_0x57168d['complete']=function(){
_0x190660['isFunction'](_0x57168d['old'])&&_0x57168d['old']['call'](this),_0x57168d['queue']&&_0x190660['dequeue'](this,_0x57168d['queue']);

},_0x57168d;

},_0x190660['fn']['extend']({
'fadeTo':function(_0x1399dd,_0x2f49e4,_0x77870f,_0x60c38a){
return this['filter'](_0x1ad348)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x2f49e4
},_0x1399dd,_0x77870f,_0x60c38a);

},'animate':function(_0xa7ed3b,_0x55ac1b,_0x598af4,_0x454169){
var _0x4ab432=_0x190660['isEmptyObject'](_0xa7ed3b),_0x1b72ee=_0x190660['speed'](_0x55ac1b,_0x598af4,_0x454169);
return _0x55ac1b=function(){
var _0x11de5f=_0x2c2f9a(this,_0x190660['extend']({

},_0xa7ed3b),_0x1b72ee);
(_0x4ab432||_0xe64679['get'](this,'finish'))&&_0x11de5f['stop'](!0x0);

},(_0x55ac1b['finish']=_0x55ac1b,_0x4ab432||!0x1===_0x1b72ee['queue']?this['each'](_0x55ac1b):this['queue'](_0x1b72ee['queue'],_0x55ac1b));

},'stop':function(_0x5c8735,_0x5f346e,_0x4d176b){
var _0x47d00c=function(_0xa5093a){
var _0x511d8f=_0xa5093a['stop'];
delete _0xa5093a['stop'],_0x511d8f(_0x4d176b);

};
return'string'!=typeof _0x5c8735&&(_0x4d176b=_0x5f346e,_0x5f346e=_0x5c8735,_0x5c8735=void 0x0),_0x5f346e&&!0x1!==_0x5c8735&&this['queue'](_0x5c8735||'fx',[]),this['each'](function(){
var _0x41da97=!0x0,_0x39cbe3=null!=_0x5c8735&&_0x5c8735+'queueHooks',_0x358f5f=_0x190660['timers'],_0x4015e1=_0xe64679['get'](this);
if(_0x39cbe3)_0x4015e1[_0x39cbe3]&&_0x4015e1[_0x39cbe3]['stop']&&_0x47d00c(_0x4015e1[_0x39cbe3]);
else{
for(_0x39cbe3 in _0x4015e1)_0x4015e1[_0x39cbe3]&&_0x4015e1[_0x39cbe3]['stop']&&_0x42047e['test'](_0x39cbe3)&&_0x47d00c(_0x4015e1[_0x39cbe3]);

}for(_0x39cbe3=_0x358f5f['length'];
_0x39cbe3--;
)_0x358f5f[_0x39cbe3]['elem']!==this||null!=_0x5c8735&&_0x358f5f[_0x39cbe3]['queue']!==_0x5c8735||(_0x358f5f[_0x39cbe3]['anim']['stop'](_0x4d176b),_0x41da97=!0x1,_0x358f5f['splice'](_0x39cbe3,0x1));
!_0x41da97&&_0x4d176b||_0x190660['dequeue'](this,_0x5c8735);

});

},'finish':function(_0x47f45d){
return!0x1!==_0x47f45d&&(_0x47f45d=_0x47f45d||'fx'),this['each'](function(){
var _0x565c97,_0x3f7766=_0xe64679['get'](this),_0x37b33e=_0x3f7766[_0x47f45d+'queue'];
_0x565c97=_0x3f7766[_0x47f45d+'queueHooks'];
var _0x2a850e=_0x190660['timers'],_0x2870ad=_0x37b33e?_0x37b33e['length']:0x0;
_0x3f7766['finish']=!0x0,_0x190660['queue'](this,_0x47f45d,[]),_0x565c97&&_0x565c97['stop']&&_0x565c97['stop']['call'](this,!0x0);
for(_0x565c97=_0x2a850e['length'];
_0x565c97--;
)_0x2a850e[_0x565c97]['elem']===this&&_0x2a850e[_0x565c97]['queue']===_0x47f45d&&(_0x2a850e[_0x565c97]['anim']['stop'](!0x0),_0x2a850e['splice'](_0x565c97,0x1));
for(_0x565c97=0x0;
_0x565c97<_0x2870ad;
_0x565c97++)_0x37b33e[_0x565c97]&&_0x37b33e[_0x565c97]['finish']&&_0x37b33e[_0x565c97]['finish']['call'](this);
delete _0x3f7766['finish'];

});

}
}),_0x190660['each'](['toggle','show','hide'],function(_0x18ebde,_0x58acc7){
var _0x566b8d=_0x190660['fn'][_0x58acc7];
_0x190660['fn'][_0x58acc7]=function(_0x249e10,_0x54f669,_0x3cdc26){
return null==_0x249e10||'boolean'==typeof _0x249e10?_0x566b8d['apply'](this,arguments):this['animate'](_0x3543dc(_0x58acc7,!0x0),_0x249e10,_0x54f669,_0x3cdc26);

};

}),_0x190660['each']({
'slideDown':_0x3543dc('show'),'slideUp':_0x3543dc('hide'),'slideToggle':_0x3543dc('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x2fc132,_0x4f02bc){
_0x190660['fn'][_0x2fc132]=function(_0x43a852,_0x420297,_0x2156ce){
return this['animate'](_0x4f02bc,_0x43a852,_0x420297,_0x2156ce);

};

}),_0x190660['timers']=[],_0x190660['fx']['tick']=function(){
var _0x3e6c1a,_0x3faa4e=0x0,_0x3039bc=_0x190660['timers'];
for(_0x54c7df=_0x190660['now']();
_0x3faa4e<_0x3039bc['length'];
_0x3faa4e++)_0x3e6c1a=_0x3039bc[_0x3faa4e],_0x3e6c1a()||_0x3039bc[_0x3faa4e]!==_0x3e6c1a||_0x3039bc['splice'](_0x3faa4e--,0x1);
_0x3039bc['length']||_0x190660['fx']['stop'](),_0x54c7df=void 0x0;

},_0x190660['fx']['timer']=function(_0x3648fd){
_0x190660['timers']['push'](_0x3648fd),_0x190660['fx']['start']();

},_0x190660['fx']['interval']=0xd,_0x190660['fx']['start']=function(){
_0x29bd2c||(_0x29bd2c=!0x0,_0x5d7f50());

},_0x190660['fx']['stop']=function(){
_0x29bd2c=null;

},_0x190660['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x190660['fn']['delay']=function(_0x10ef85,_0x5d7d8f){
return _0x10ef85=_0x190660['fx']?_0x190660['fx']['speeds'][_0x10ef85]||_0x10ef85:_0x10ef85,_0x5d7d8f=_0x5d7d8f||'fx',this['queue'](_0x5d7d8f,function(_0x310dfc,_0x28ad11){
var _0x3ec39d=_0xddcae7['setTimeout'](_0x310dfc,_0x10ef85);
_0x28ad11['stop']=function(){
_0xddcae7['clearTimeout'](_0x3ec39d);

};

});

};
var _0x37eadb=_0x329ab9['createElement']('input'),_0x30d77b=_0x329ab9['createElement']('select')['appendChild'](_0x329ab9['createElement']('option'));
_0x37eadb['type']='checkbox',_0x26cea9['checkOn']=''!==_0x37eadb['value'],_0x26cea9['optSelected']=_0x30d77b['selected'],_0x37eadb=_0x329ab9['createElement']('input'),_0x37eadb['value']='t',_0x37eadb['type']='radio',_0x26cea9['radioValue']='t'===_0x37eadb['value'];
var _0x60220e,_0x54d575=_0x190660['expr']['attrHandle'];
_0x190660['fn']['extend']({
'attr':function(_0x2e5bc6,_0x16c5be){
return _0xe5a33f(this,_0x190660['attr'],_0x2e5bc6,_0x16c5be,0x1<arguments['length']);

},'removeAttr':function(_0x377eb6){
return this['each'](function(){
_0x190660['removeAttr'](this,_0x377eb6);

});

}
}),_0x190660['extend']({
'attr':function(_0x52c104,_0x49803c,_0x1c2927){
var _0x56fe40,_0x81e88d,_0x55e5ae=_0x52c104['nodeType'];
if(0x3!==_0x55e5ae&&0x8!==_0x55e5ae&&0x2!==_0x55e5ae)return'undefined'==typeof _0x52c104['getAttribute']?_0x190660['prop'](_0x52c104,_0x49803c,_0x1c2927):(0x1===_0x55e5ae&&_0x190660['isXMLDoc'](_0x52c104)||(_0x81e88d=_0x190660['attrHooks'][_0x49803c['toLowerCase']()]||(_0x190660['expr']['match']['bool']['test'](_0x49803c)?_0x60220e:void 0x0)),void 0x0!==_0x1c2927?null===_0x1c2927?void _0x190660['removeAttr'](_0x52c104,_0x49803c):_0x81e88d&&'set'in _0x81e88d&&void 0x0!==(_0x56fe40=_0x81e88d['set'](_0x52c104,_0x1c2927,_0x49803c))?_0x56fe40:(_0x52c104['setAttribute'](_0x49803c,_0x1c2927+''),_0x1c2927):_0x81e88d&&'get'in _0x81e88d&&null!==(_0x56fe40=_0x81e88d['get'](_0x52c104,_0x49803c))?_0x56fe40:(_0x56fe40=_0x190660['find']['attr'](_0x52c104,_0x49803c),null==_0x56fe40?void 0x0:_0x56fe40));

},'attrHooks':{
'type':{
'set':function(_0x5e17e6,_0x4dfbf7){
if(!_0x26cea9['radioValue']&&'radio'===_0x4dfbf7&&_0xf718(_0x5e17e6,'input')){
var _0x3bad74=_0x5e17e6['value'];
return _0x5e17e6['setAttribute']('type',_0x4dfbf7),_0x3bad74&&(_0x5e17e6['value']=_0x3bad74),_0x4dfbf7;

}
}
}
},'removeAttr':function(_0x5529fe,_0x3b0f1f){
var _0x29507c,_0x3c61de=0x0,_0x1273fa=_0x3b0f1f&&_0x3b0f1f['match'](_0x21289f);
if(_0x1273fa&&0x1===_0x5529fe['nodeType']){
for(;
_0x29507c=_0x1273fa[_0x3c61de++];
)_0x5529fe['removeAttribute'](_0x29507c);

}
}
}),_0x60220e={
'set':function(_0x1eddfa,_0x622af7,_0x1db6d8){
return!0x1===_0x622af7?_0x190660['removeAttr'](_0x1eddfa,_0x1db6d8):_0x1eddfa['setAttribute'](_0x1db6d8,_0x1db6d8),_0x1db6d8;

}
},_0x190660['each'](_0x190660['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x532066,_0x366a53){
var _0x158e86=_0x54d575[_0x366a53]||_0x190660['find']['attr'];
_0x54d575[_0x366a53]=function(_0x219752,_0x2f73fc,_0x1cea27){
var _0x4e65ef,_0x4e1328,_0x38ebdc=_0x2f73fc['toLowerCase']();
return _0x1cea27||(_0x4e1328=_0x54d575[_0x38ebdc],_0x54d575[_0x38ebdc]=_0x4e65ef,_0x4e65ef=null!=_0x158e86(_0x219752,_0x2f73fc,_0x1cea27)?_0x38ebdc:null,_0x54d575[_0x38ebdc]=_0x4e1328),_0x4e65ef;

};

});
var _0x276d68=/^(?:input|select|textarea|button)$/i,_0x3d27fc=/^(?:a|area)$/i;
_0x190660['fn']['extend']({
'prop':function(_0x42be9a,_0x2cb7b7){
return _0xe5a33f(this,_0x190660['prop'],_0x42be9a,_0x2cb7b7,0x1<arguments['length']);

},'removeProp':function(_0x462108){
return this['each'](function(){
delete this[_0x190660['propFix'][_0x462108]||_0x462108];

});

}
}),_0x190660['extend']({
'prop':function(_0x2f09aa,_0x47ff19,_0x35d82b){
var _0x55da43,_0x70d273,_0x71d7dd=_0x2f09aa['nodeType'];
if(0x3!==_0x71d7dd&&0x8!==_0x71d7dd&&0x2!==_0x71d7dd)return 0x1===_0x71d7dd&&_0x190660['isXMLDoc'](_0x2f09aa)||(_0x47ff19=_0x190660['propFix'][_0x47ff19]||_0x47ff19,_0x70d273=_0x190660['propHooks'][_0x47ff19]),void 0x0!==_0x35d82b?_0x70d273&&'set'in _0x70d273&&void 0x0!==(_0x55da43=_0x70d273['set'](_0x2f09aa,_0x35d82b,_0x47ff19))?_0x55da43:_0x2f09aa[_0x47ff19]=_0x35d82b:_0x70d273&&'get'in _0x70d273&&null!==(_0x55da43=_0x70d273['get'](_0x2f09aa,_0x47ff19))?_0x55da43:_0x2f09aa[_0x47ff19];

},'propHooks':{
'tabIndex':{
'get':function(_0x24925d){
var _0x95f06d=_0x190660['find']['attr'](_0x24925d,'tabindex');
return _0x95f06d?parseInt(_0x95f06d,0xa):_0x276d68['test'](_0x24925d['nodeName'])||_0x3d27fc['test'](_0x24925d['nodeName'])&&_0x24925d['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x26cea9['optSelected']||(_0x190660['propHooks']['selected']={
'get':function(_0x344d0b){
return _0x344d0b=_0x344d0b['parentNode'],(_0x344d0b&&_0x344d0b['parentNode']&&_0x344d0b['parentNode']['selectedIndex'],null);

},'set':function(_0x104b1b){
_0x104b1b=_0x104b1b['parentNode'],_0x104b1b&&(_0x104b1b['selectedIndex'],_0x104b1b['parentNode']&&_0x104b1b['parentNode']['selectedIndex']);

}
}),_0x190660['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x190660['propFix'][this['toLowerCase']()]=this;

}),_0x190660['fn']['extend']({
'addClass':function(_0x281600){
var _0x182df8,_0x36619b,_0x999a36,_0x552d9a,_0x31a582,_0x3be6cf,_0x3123e7=0x0;
if(_0x190660['isFunction'](_0x281600))return this['each'](function(_0x3ee70b){
_0x190660(this)['addClass'](_0x281600['call'](this,_0x3ee70b,_0x324345(this)));

});
if('string'==typeof _0x281600&&_0x281600){
for(_0x182df8=_0x281600['match'](_0x21289f)||[];
_0x36619b=this[_0x3123e7++];
)if(_0x552d9a=_0x324345(_0x36619b),_0x999a36=0x1===_0x36619b['nodeType']&&'\x20'+_0x246f4c(_0x552d9a)+'\x20'){
for(_0x3be6cf=0x0;
_0x31a582=_0x182df8[_0x3be6cf++];
)0x0>_0x999a36['indexOf']('\x20'+_0x31a582+'\x20')&&(_0x999a36+=_0x31a582+'\x20');
_0x999a36=_0x246f4c(_0x999a36),_0x552d9a!==_0x999a36&&_0x36619b['setAttribute']('class',_0x999a36);

}
}return this;

},'removeClass':function(_0x317ef7){
var _0x3d1ac7,_0x494a2a,_0x225a15,_0x38aadc,_0x5b8c64,_0x420c25,_0x569b29=0x0;
if(_0x190660['isFunction'](_0x317ef7))return this['each'](function(_0x50ba29){
_0x190660(this)['removeClass'](_0x317ef7['call'](this,_0x50ba29,_0x324345(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x317ef7&&_0x317ef7){
for(_0x3d1ac7=_0x317ef7['match'](_0x21289f)||[];
_0x494a2a=this[_0x569b29++];
)if(_0x38aadc=_0x324345(_0x494a2a),_0x225a15=0x1===_0x494a2a['nodeType']&&'\x20'+_0x246f4c(_0x38aadc)+'\x20'){
for(_0x420c25=0x0;
_0x5b8c64=_0x3d1ac7[_0x420c25++];
)for(;
-0x1<_0x225a15['indexOf']('\x20'+_0x5b8c64+'\x20');
)_0x225a15=_0x225a15['replace']('\x20'+_0x5b8c64+'\x20','\x20');
_0x225a15=_0x246f4c(_0x225a15),_0x38aadc!==_0x225a15&&_0x494a2a['setAttribute']('class',_0x225a15);

}
}return this;

},'toggleClass':function(_0x314794,_0x4072bf){
var _0x2a04b4=typeof _0x314794;
return'boolean'==typeof _0x4072bf&&'string'===_0x2a04b4?_0x4072bf?this['addClass'](_0x314794):this['removeClass'](_0x314794):_0x190660['isFunction'](_0x314794)?this['each'](function(_0x482b48){
_0x190660(this)['toggleClass'](_0x314794['call'](this,_0x482b48,_0x324345(this),_0x4072bf),_0x4072bf);

}):this['each'](function(){
var _0x11e32c,_0x33740b,_0x509ce8,_0x3ae35f;
if('string'===_0x2a04b4){
_0x33740b=0x0,_0x509ce8=_0x190660(this);
for(_0x3ae35f=_0x314794['match'](_0x21289f)||[];
_0x11e32c=_0x3ae35f[_0x33740b++];
)_0x509ce8['hasClass'](_0x11e32c)?_0x509ce8['removeClass'](_0x11e32c):_0x509ce8['addClass'](_0x11e32c);

}else void 0x0!==_0x314794&&'boolean'!==_0x2a04b4||(_0x11e32c=_0x324345(this),_0x11e32c&&_0xe64679['set'](this,'__className__',_0x11e32c),this['setAttribute']&&this['setAttribute']('class',_0x11e32c||!0x1===_0x314794?'':_0xe64679['get'](this,'__className__')||''));

});

},'hasClass':function(_0x1ef165){
var _0x36b660,_0x1670f8=0x0;
for(_0x1ef165='\x20'+_0x1ef165+'\x20';
_0x36b660=this[_0x1670f8++];
)if(0x1===_0x36b660['nodeType']&&-0x1<('\x20'+_0x246f4c(_0x324345(_0x36b660))+'\x20')['indexOf'](_0x1ef165))return!0x0;
return!0x1;

}
});
var _0x593561=/\r/g;
_0x190660['fn']['extend']({
'val':function(_0xa424fd){
var _0x1b7d69,_0x1f7b27,_0x493640,_0x1277e0=this[0x0];
if(arguments['length'])return _0x493640=_0x190660['isFunction'](_0xa424fd),this['each'](function(_0x364133){
var _0x397ac6;
0x1===this['nodeType']&&(_0x397ac6=_0x493640?_0xa424fd['call'](this,_0x364133,_0x190660(this)['val']()):_0xa424fd,null==_0x397ac6?_0x397ac6='':'number'==typeof _0x397ac6?_0x397ac6+='':Array['isArray'](_0x397ac6)&&(_0x397ac6=_0x190660['map'](_0x397ac6,function(_0xfbf7bc){
return null==_0xfbf7bc?'':_0xfbf7bc+'';

})),_0x1b7d69=_0x190660['valHooks'][this['type']]||_0x190660['valHooks'][this['nodeName']['toLowerCase']()],_0x1b7d69&&'set'in _0x1b7d69&&void 0x0!==_0x1b7d69['set'](this,_0x397ac6,'value')||(this['value']=_0x397ac6));

});
if(_0x1277e0)return _0x1b7d69=_0x190660['valHooks'][_0x1277e0['type']]||_0x190660['valHooks'][_0x1277e0['nodeName']['toLowerCase']()],_0x1b7d69&&'get'in _0x1b7d69&&void 0x0!==(_0x1f7b27=_0x1b7d69['get'](_0x1277e0,'value'))?_0x1f7b27:(_0x1f7b27=_0x1277e0['value'],'string'==typeof _0x1f7b27?_0x1f7b27['replace'](_0x593561,''):null==_0x1f7b27?'':_0x1f7b27);

}
}),_0x190660['extend']({
'valHooks':{
'option':{
'get':function(_0x3f37c5){
var _0x362402=_0x190660['find']['attr'](_0x3f37c5,'value');
return null!=_0x362402?_0x362402:_0x246f4c(_0x190660['text'](_0x3f37c5));

}
},'select':{
'get':function(_0x32b70f){
var _0x5380fb,_0x4cce6d,_0x2ee163=_0x32b70f['options'],_0x19fd54=_0x32b70f['selectedIndex'],_0x4d1461='select-one'===_0x32b70f['type'],_0x19246a=_0x4d1461?null:[],_0x3898f0=_0x4d1461?_0x19fd54+0x1:_0x2ee163['length'];
for(_0x4cce6d=0x0>_0x19fd54?_0x3898f0:_0x4d1461?_0x19fd54:0x0;
_0x4cce6d<_0x3898f0;
_0x4cce6d++)if(_0x5380fb=_0x2ee163[_0x4cce6d],(_0x5380fb['selected']||_0x4cce6d===_0x19fd54)&&!_0x5380fb['disabled']&&(!_0x5380fb['parentNode']['disabled']||!_0xf718(_0x5380fb['parentNode'],'optgroup'))){
if(_0x32b70f=_0x190660(_0x5380fb)['val'](),_0x4d1461)return _0x32b70f;
_0x19246a['push'](_0x32b70f);

}return _0x19246a;

},'set':function(_0x5f57e8,_0x53faca){
for(var _0x267593,_0xb7896f,_0x5263cd=_0x5f57e8['options'],_0x2f5b89=_0x190660['makeArray'](_0x53faca),_0x4d26a6=_0x5263cd['length'];
_0x4d26a6--;
)_0xb7896f=_0x5263cd[_0x4d26a6],(_0xb7896f['selected']=-0x1<_0x190660['inArray'](_0x190660['valHooks']['option']['get'](_0xb7896f),_0x2f5b89))&&(_0x267593=!0x0);
return _0x267593||(_0x5f57e8['selectedIndex']=-0x1),_0x2f5b89;

}
}
}
}),_0x190660['each'](['radio','checkbox'],function(){
_0x190660['valHooks'][this]={
'set':function(_0x2e231b,_0x25013f){
if(Array['isArray'](_0x25013f))return _0x2e231b['checked']=-0x1<_0x190660['inArray'](_0x190660(_0x2e231b)['val'](),_0x25013f);

}
},_0x26cea9['checkOn']||(_0x190660['valHooks'][this]['get']=function(_0x186694){
return null===_0x186694['getAttribute']('value')?'on':_0x186694['value'];

});

});
var _0x2b4e47=/^(?:focusinfocus|focusoutblur)$/;
_0x190660['extend'](_0x190660['event'],{
'trigger':function(_0x59050d,_0xfd8220,_0x4044f6,_0x3e5e17){
var _0x220978,_0x260dbc,_0x34c4cc,_0x473534,_0x5a7b15,_0x461a10,_0x7db63d,_0x59a32d=[_0x4044f6||_0x329ab9],_0x21d618=_0x1275ef['call'](_0x59050d,'type')?_0x59050d['type']:_0x59050d;
_0x220978=_0x1275ef['call'](_0x59050d,'namespace')?_0x59050d['namespace']['split']('.'):[];
if(_0x260dbc=_0x34c4cc=_0x4044f6=_0x4044f6||_0x329ab9,0x3!==_0x4044f6['nodeType']&&0x8!==_0x4044f6['nodeType']&&!_0x2b4e47['test'](_0x21d618+_0x190660['event']['triggered'])&&(-0x1<_0x21d618['indexOf']('.')&&(_0x220978=_0x21d618['split']('.'),_0x21d618=_0x220978['shift'](),_0x220978['sort']()),_0x5a7b15=0x0>_0x21d618['indexOf'](':')&&'on'+_0x21d618,_0x59050d=_0x59050d[_0x190660['expando']]?_0x59050d:new _0x190660['Event'](_0x21d618,'object'==typeof _0x59050d&&_0x59050d),_0x59050d['isTrigger']=_0x3e5e17?0x2:0x3,_0x59050d['namespace']=_0x220978['join']('.'),_0x59050d['rnamespace']=_0x59050d['namespace']?RegExp('(^|\x5c.)'+_0x220978['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x59050d['result']=void 0x0,_0x59050d['target']||(_0x59050d['target']=_0x4044f6),_0xfd8220=null==_0xfd8220?[_0x59050d]:_0x190660['makeArray'](_0xfd8220,[_0x59050d]),_0x7db63d=_0x190660['event']['special'][_0x21d618]||{

},_0x3e5e17||!_0x7db63d['trigger']||!0x1!==_0x7db63d['trigger']['apply'](_0x4044f6,_0xfd8220))){
if(!_0x3e5e17&&!_0x7db63d['noBubble']&&!_0x190660['isWindow'](_0x4044f6)){
_0x473534=_0x7db63d['delegateType']||_0x21d618;
for(_0x2b4e47['test'](_0x473534+_0x21d618)||(_0x260dbc=_0x260dbc['parentNode']);
_0x260dbc;
_0x260dbc=_0x260dbc['parentNode'])_0x59a32d['push'](_0x260dbc),_0x34c4cc=_0x260dbc;
_0x34c4cc===(_0x4044f6['ownerDocument']||_0x329ab9)&&_0x59a32d['push'](_0x34c4cc['defaultView']||_0x34c4cc['parentWindow']||_0xddcae7);

}for(_0x220978=0x0;
(_0x260dbc=_0x59a32d[_0x220978++])&&!_0x59050d['isPropagationStopped']();
)_0x59050d['type']=0x1<_0x220978?_0x473534:_0x7db63d['bindType']||_0x21d618,(_0x461a10=(_0xe64679['get'](_0x260dbc,'events')||{

})[_0x59050d['type']]&&_0xe64679['get'](_0x260dbc,'handle'))&&_0x461a10['apply'](_0x260dbc,_0xfd8220),(_0x461a10=_0x5a7b15&&_0x260dbc[_0x5a7b15])&&_0x461a10['apply']&&_0x4b55c8(_0x260dbc)&&(_0x59050d['result']=_0x461a10['apply'](_0x260dbc,_0xfd8220),!0x1===_0x59050d['result']&&_0x59050d['preventDefault']());
return _0x59050d['type']=_0x21d618,_0x3e5e17||_0x59050d['isDefaultPrevented']()||_0x7db63d['_default']&&!0x1!==_0x7db63d['_default']['apply'](_0x59a32d['pop'](),_0xfd8220)||!_0x4b55c8(_0x4044f6)||_0x5a7b15&&_0x190660['isFunction'](_0x4044f6[_0x21d618])&&!_0x190660['isWindow'](_0x4044f6)&&(_0x34c4cc=_0x4044f6[_0x5a7b15],_0x34c4cc&&(_0x4044f6[_0x5a7b15]=null),_0x190660['event']['triggered']=_0x21d618,_0x4044f6[_0x21d618](),_0x190660['event']['triggered']=void 0x0,_0x34c4cc&&(_0x4044f6[_0x5a7b15]=_0x34c4cc)),_0x59050d['result'];

}
},'simulate':function(_0x42c9e8,_0x3cf2a7,_0x380baa){
_0x42c9e8=_0x190660['extend'](new _0x190660['Event'](),_0x380baa,{
'type':_0x42c9e8,'isSimulated':!0x0
}),_0x190660['event']['trigger'](_0x42c9e8,null,_0x3cf2a7);

}
}),_0x190660['fn']['extend']({
'trigger':function(_0x5923bb,_0x2fe683){
return this['each'](function(){
_0x190660['event']['trigger'](_0x5923bb,_0x2fe683,this);

});

},'triggerHandler':function(_0xc386ce,_0x168567){
var _0x477094=this[0x0];
if(_0x477094)return _0x190660['event']['trigger'](_0xc386ce,_0x168567,_0x477094,!0x0);

}
}),_0x190660['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x296cef,_0x482363){
_0x190660['fn'][_0x482363]=function(_0x8839,_0xa72402){
return 0x0<arguments['length']?this['on'](_0x482363,null,_0x8839,_0xa72402):this['trigger'](_0x482363);

};

}),_0x190660['fn']['extend']({
'hover':function(_0x52805f,_0x593a92){
return this['mouseenter'](_0x52805f)['mouseleave'](_0x593a92||_0x52805f);

}
}),_0x26cea9['focusin']='onfocusin'in _0xddcae7,_0x26cea9['focusin']||_0x190660['each']({
'focus':'focusin','blur':'focusout'
},function(_0x8f29b3,_0x4f4486){
var _0x527706=function(_0x306703){
_0x190660['event']['simulate'](_0x4f4486,_0x306703['target'],_0x190660['event']['fix'](_0x306703));

};
_0x190660['event']['special'][_0x4f4486]={
'setup':function(){
var _0x5b2729=this['ownerDocument']||this,_0x28c9c3=_0xe64679['access'](_0x5b2729,_0x4f4486);
_0x28c9c3||_0x5b2729['addEventListener'](_0x8f29b3,_0x527706,!0x0),_0xe64679['access'](_0x5b2729,_0x4f4486,(_0x28c9c3||0x0)+0x1);

},'teardown':function(){
var _0x3ecc56=this['ownerDocument']||this,_0x5021f1=_0xe64679['access'](_0x3ecc56,_0x4f4486)-0x1;
_0x5021f1?_0xe64679['access'](_0x3ecc56,_0x4f4486,_0x5021f1):(_0x3ecc56['removeEventListener'](_0x8f29b3,_0x527706,!0x0),_0xe64679['remove'](_0x3ecc56,_0x4f4486));

}
};

});
var _0x463682=_0xddcae7['location'],_0x54266b=_0x190660['now'](),_0x29b143=/\?/;
_0x190660['parseXML']=function(_0x193357){
var _0x37e207;
if(!_0x193357||'string'!=typeof _0x193357)return null;
try{
_0x37e207=new _0xddcae7['DOMParser']()['parseFromString'](_0x193357,'text/xml');

}catch(_0x3854ba){
_0x37e207=void 0x0;

}return _0x37e207&&!_0x37e207['getElementsByTagName']('parsererror')['length']||_0x190660['error']('Invalid\x20XML:\x20'+_0x193357),_0x37e207;

};
var _0x3f4733=/\[\]$/,_0x2a48ae=/\r?\n/g,_0x595c14=/^(?:submit|button|image|reset|file)$/i,_0x49e422=/^(?:input|select|textarea|keygen)/i;
_0x190660['param']=function(_0x32eda1,_0x34e8bd){
var _0x51c96d,_0x5ce327=[],_0x2ab842=function(_0x479a03,_0x536339){
var _0xff408c=_0x190660['isFunction'](_0x536339)?_0x536339():_0x536339;
_0x5ce327[_0x5ce327['length']]=encodeURIComponent(_0x479a03)+'='+encodeURIComponent(null==_0xff408c?'':_0xff408c);

};
if(Array['isArray'](_0x32eda1)||_0x32eda1['jquery']&&!_0x190660['isPlainObject'](_0x32eda1))_0x190660['each'](_0x32eda1,function(){
_0x2ab842(this['name'],this['value']);

});
else{
for(_0x51c96d in _0x32eda1)_0x4abefc(_0x51c96d,_0x32eda1[_0x51c96d],_0x34e8bd,_0x2ab842);

}return _0x5ce327['join']('&');

},_0x190660['fn']['extend']({
'serialize':function(){
return _0x190660['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x226ffb=_0x190660['prop'](this,'elements');
return _0x226ffb?_0x190660['makeArray'](_0x226ffb):this;

})['filter'](function(){
var _0x32abe2=this['type'];
return this['name']&&!_0x190660(this)['is'](':disabled')&&_0x49e422['test'](this['nodeName'])&&!_0x595c14['test'](_0x32abe2)&&(this['checked']||!_0x4aec7a['test'](_0x32abe2));

})['map'](function(_0x258221,_0x25b5d7){
var _0xf42b16=_0x190660(this)['val']();
return null==_0xf42b16?null:Array['isArray'](_0xf42b16)?_0x190660['map'](_0xf42b16,function(_0x34fe3a){
return{
'name':_0x25b5d7['name'],'value':_0x34fe3a['replace'](_0x2a48ae,'\x0d\x0a')
};

}):{
'name':_0x25b5d7['name'],'value':_0xf42b16['replace'](_0x2a48ae,'\x0d\x0a')
};

})['get']();

}
});
var _0x244e48=/%20/g,_0x5943cc=/#.*$/,_0x3d4668=/([?&])_=[^&]*/,_0x1c8a66=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x3eaaa2=/^(?:GET|HEAD)$/,_0x344157=/^\/\//,_0x5cff23={

},_0x54983d={

},_0x2cbdc6='*/'['concat']('*'),_0x210a55=_0x329ab9['createElement']('a');
_0x210a55['href']=_0x463682['href'],_0x190660['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x463682['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x463682['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x2cbdc6,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x190660['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x2fdc26,_0x557f9e){
return _0x557f9e?_0x4d27a5(_0x4d27a5(_0x2fdc26,_0x190660['ajaxSettings']),_0x557f9e):_0x4d27a5(_0x190660['ajaxSettings'],_0x2fdc26);

},'ajaxPrefilter':_0x31e298(_0x5cff23),'ajaxTransport':_0x31e298(_0x54983d),'ajax':function(_0x1b5b48,_0x27b56d){
function _0x43e509(_0x397be5,_0x157c93,_0x1ee220,_0x2520ec){
var _0x360104,_0x1d8f2f,_0x54c394,_0x308c74,_0xede33c=_0x157c93;
if(!_0x491a84){
_0x491a84=!0x0,_0x33e435&&_0xddcae7['clearTimeout'](_0x33e435),_0x4a12b2=void 0x0,_0x51642c=_0x2520ec||'',_0x1e926c['readyState']=0x0<_0x397be5?0x4:0x0,_0x2520ec=0xc8<=_0x397be5&&0x12c>_0x397be5||0x130===_0x397be5;
if(_0x1ee220){
_0x54c394=_0x23baec;
for(var _0x5e0fab=_0x1e926c,_0x56b07f,_0x300629,_0x17ea40,_0x15bbce,_0x502817=_0x54c394['contents'],_0x466b45=_0x54c394['dataTypes'];
'*'===_0x466b45[0x0];
)_0x466b45['shift'](),void 0x0===_0x56b07f&&(_0x56b07f=_0x54c394['mimeType']||_0x5e0fab['getResponseHeader']('Content-Type'));
if(_0x56b07f){
for(_0x300629 in _0x502817)if(_0x502817[_0x300629]&&_0x502817[_0x300629]['test'](_0x56b07f)){
_0x466b45['unshift'](_0x300629);
break;

}
}if(_0x466b45[0x0]in _0x1ee220)_0x17ea40=_0x466b45[0x0];
else{
for(_0x300629 in _0x1ee220){
if(!_0x466b45[0x0]||_0x54c394['converters'][_0x300629+'\x20'+_0x466b45[0x0]]){
_0x17ea40=_0x300629;
break;

}_0x15bbce||(_0x15bbce=_0x300629);

}_0x17ea40=_0x17ea40||_0x15bbce;

}_0x54c394=_0x1ee220=_0x17ea40?(_0x17ea40!==_0x466b45[0x0]&&_0x466b45['unshift'](_0x17ea40),_0x1ee220[_0x17ea40]):void 0x0;

}var _0x4653f2;
_0x303799:{
_0x1ee220=_0x23baec,_0x56b07f=_0x54c394,_0x300629=_0x1e926c,_0x17ea40=_0x2520ec;
var _0x583f23,_0x2f844c,_0x276516;
_0x54c394={

},_0x5e0fab=_0x1ee220['dataTypes']['slice']();
if(_0x5e0fab[0x1]){
for(_0x583f23 in _0x1ee220['converters'])_0x54c394[_0x583f23['toLowerCase']()]=_0x1ee220['converters'][_0x583f23];

}for(_0x15bbce=_0x5e0fab['shift']();
_0x15bbce;
)if(_0x1ee220['responseFields'][_0x15bbce]&&(_0x300629[_0x1ee220['responseFields'][_0x15bbce]]=_0x56b07f),!_0x276516&&_0x17ea40&&_0x1ee220['dataFilter']&&(_0x56b07f=_0x1ee220['dataFilter'](_0x56b07f,_0x1ee220['dataType'])),_0x276516=_0x15bbce,_0x15bbce=_0x5e0fab['shift']()){
if('*'===_0x15bbce)_0x15bbce=_0x276516;
else{
if('*'!==_0x276516&&_0x276516!==_0x15bbce){
if(_0x583f23=_0x54c394[_0x276516+'\x20'+_0x15bbce]||_0x54c394['*\x20'+_0x15bbce],!_0x583f23){
for(_0x4653f2 in _0x54c394)if(_0x2f844c=_0x4653f2['split']('\x20'),_0x2f844c[0x1]===_0x15bbce&&(_0x583f23=_0x54c394[_0x276516+'\x20'+_0x2f844c[0x0]]||_0x54c394['*\x20'+_0x2f844c[0x0]])){
!0x0===_0x583f23?_0x583f23=_0x54c394[_0x4653f2]:!0x0!==_0x54c394[_0x4653f2]&&(_0x15bbce=_0x2f844c[0x0],_0x5e0fab['unshift'](_0x2f844c[0x1]));
break;

}
}if(!0x0!==_0x583f23){
if(_0x583f23&&_0x1ee220['throws'])_0x56b07f=_0x583f23(_0x56b07f);
else try{
_0x56b07f=_0x583f23(_0x56b07f);

}catch(_0x13087b){
_0x4653f2={
'state':'parsererror','error':_0x583f23?_0x13087b:'No\x20conversion\x20from\x20'+_0x276516+'\x20to\x20'+_0x15bbce
};
break _0x303799;

}
}
}
}
}_0x4653f2={
'state':'success','data':_0x56b07f
};

}_0x54c394=_0x4653f2,_0x2520ec?(_0x23baec['ifModified']&&(_0x308c74=_0x1e926c['getResponseHeader']('Last-Modified'),_0x308c74&&(_0x190660['lastModified'][_0x2cb8a3]=_0x308c74),_0x308c74=_0x1e926c['getResponseHeader']('etag'),_0x308c74&&(_0x190660['etag'][_0x2cb8a3]=_0x308c74)),0xcc===_0x397be5||'HEAD'===_0x23baec['type']?_0xede33c='nocontent':0x130===_0x397be5?_0xede33c='notmodified':(_0xede33c=_0x54c394['state'],_0x360104=_0x54c394['data'],_0x1d8f2f=_0x54c394['error'],_0x2520ec=!_0x1d8f2f)):(_0x1d8f2f=_0xede33c,!_0x397be5&&_0xede33c||(_0xede33c='error',0x0>_0x397be5&&(_0x397be5=0x0))),_0x1e926c['status']=_0x397be5,_0x1e926c['statusText']=(_0x157c93||_0xede33c)+'',_0x2520ec?_0x131ba3['resolveWith'](_0x57fd8a,[_0x360104,_0xede33c,_0x1e926c]):_0x131ba3['rejectWith'](_0x57fd8a,[_0x1e926c,_0xede33c,_0x1d8f2f]),_0x1e926c['statusCode'](_0x3b8088),_0x3b8088=void 0x0,_0x342cf1&&_0x20b55c['trigger'](_0x2520ec?'ajaxSuccess':'ajaxError',[_0x1e926c,_0x23baec,_0x2520ec?_0x360104:_0x1d8f2f]),_0x3e0703['fireWith'](_0x57fd8a,[_0x1e926c,_0xede33c]),_0x342cf1&&(_0x20b55c['trigger']('ajaxComplete',[_0x1e926c,_0x23baec]),--_0x190660['active']||_0x190660['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x1b5b48&&(_0x27b56d=_0x1b5b48,_0x1b5b48=void 0x0),_0x27b56d=_0x27b56d||{

};
var _0x4a12b2,_0x2cb8a3,_0x51642c,_0x3b29f9,_0x33e435,_0x448e51,_0x491a84,_0x342cf1,_0x88515d,_0x53b9d5,_0x23baec=_0x190660['ajaxSetup']({

},_0x27b56d),_0x57fd8a=_0x23baec['context']||_0x23baec,_0x20b55c=_0x23baec['context']&&(_0x57fd8a['nodeType']||_0x57fd8a['jquery'])?_0x190660(_0x57fd8a):_0x190660['event'],_0x131ba3=_0x190660['Deferred'](),_0x3e0703=_0x190660['Callbacks']('once\x20memory'),_0x3b8088=_0x23baec['statusCode']||{

},_0x59aa57={

},_0x50acb4={

},_0xf8d8e2='canceled',_0x1e926c={
'readyState':0x0,'getResponseHeader':function(_0x38d461){
var _0xbdfe56;
if(_0x491a84){
if(!_0x3b29f9){
for(_0x3b29f9={

};
_0xbdfe56=_0x1c8a66['exec'](_0x51642c);
)_0x3b29f9[_0xbdfe56[0x1]['toLowerCase']()]=_0xbdfe56[0x2];

}_0xbdfe56=_0x3b29f9[_0x38d461['toLowerCase']()];

}return null==_0xbdfe56?null:_0xbdfe56;

},'getAllResponseHeaders':function(){
return _0x491a84?_0x51642c:null;

},'setRequestHeader':function(_0x139d7c,_0x2946fe){
return null==_0x491a84&&(_0x139d7c=_0x50acb4[_0x139d7c['toLowerCase']()]=_0x50acb4[_0x139d7c['toLowerCase']()]||_0x139d7c,_0x59aa57[_0x139d7c]=_0x2946fe),this;

},'overrideMimeType':function(_0x53f44d){
return null==_0x491a84&&(_0x23baec['mimeType']=_0x53f44d),this;

},'statusCode':function(_0x4e748d){
var _0x2ec4ed;
if(_0x4e748d){
if(_0x491a84)_0x1e926c['always'](_0x4e748d[_0x1e926c['status']]);
else{
for(_0x2ec4ed in _0x4e748d)_0x3b8088[_0x2ec4ed]=[_0x3b8088[_0x2ec4ed],_0x4e748d[_0x2ec4ed]];

}
}return this;

},'abort':function(_0x53ae6e){
return _0x53ae6e=_0x53ae6e||_0xf8d8e2,(_0x4a12b2&&_0x4a12b2['abort'](_0x53ae6e),_0x43e509(0x0,_0x53ae6e),this);

}
};
if(_0x131ba3['promise'](_0x1e926c),_0x23baec['url']=((_0x1b5b48||_0x23baec['url']||_0x463682['href'])+'')['replace'](_0x344157,_0x463682['protocol']+'//'),_0x23baec['type']=_0x27b56d['method']||_0x27b56d['type']||_0x23baec['method']||_0x23baec['type'],_0x23baec['dataTypes']=(_0x23baec['dataType']||'*')['toLowerCase']()['match'](_0x21289f)||[''],null==_0x23baec['crossDomain']){
_0x448e51=_0x329ab9['createElement']('a');
try{
_0x448e51['href']=_0x23baec['url'],_0x448e51['href']=_0x448e51['href'],_0x23baec['crossDomain']=_0x210a55['protocol']+'//'+_0x210a55['host']!=_0x448e51['protocol']+'//'+_0x448e51['host'];

}catch(_0x56ae6a){
_0x23baec['crossDomain']=!0x0;

}
}if(_0x23baec['data']&&_0x23baec['processData']&&'string'!=typeof _0x23baec['data']&&(_0x23baec['data']=_0x190660['param'](_0x23baec['data'],_0x23baec['traditional'])),_0x4df4f3(_0x5cff23,_0x23baec,_0x27b56d,_0x1e926c),_0x491a84)return _0x1e926c;
(_0x342cf1=_0x190660['event']&&_0x23baec['global'])&&0x0===_0x190660['active']++&&_0x190660['event']['trigger']('ajaxStart'),_0x23baec['type']=_0x23baec['type']['toUpperCase'](),_0x23baec['hasContent']=!_0x3eaaa2['test'](_0x23baec['type']),_0x2cb8a3=_0x23baec['url']['replace'](_0x5943cc,''),_0x23baec['hasContent']?_0x23baec['data']&&_0x23baec['processData']&&0x0===(_0x23baec['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x23baec['data']=_0x23baec['data']['replace'](_0x244e48,'+')):(_0x53b9d5=_0x23baec['url']['slice'](_0x2cb8a3['length']),_0x23baec['data']&&(_0x2cb8a3+=(_0x29b143['test'](_0x2cb8a3)?'&':'?')+_0x23baec['data'],delete _0x23baec['data']),!0x1===_0x23baec['cache']&&(_0x2cb8a3=_0x2cb8a3['replace'](_0x3d4668,'$1'),_0x53b9d5=(_0x29b143['test'](_0x2cb8a3)?'&':'?')+'_='+_0x54266b++ +_0x53b9d5),_0x23baec['url']=_0x2cb8a3+_0x53b9d5),_0x23baec['ifModified']&&(_0x190660['lastModified'][_0x2cb8a3]&&_0x1e926c['setRequestHeader']('If-Modified-Since',_0x190660['lastModified'][_0x2cb8a3]),_0x190660['etag'][_0x2cb8a3]&&_0x1e926c['setRequestHeader']('If-None-Match',_0x190660['etag'][_0x2cb8a3])),(_0x23baec['data']&&_0x23baec['hasContent']&&!0x1!==_0x23baec['contentType']||_0x27b56d['contentType'])&&_0x1e926c['setRequestHeader']('Content-Type',_0x23baec['contentType']),_0x1e926c['setRequestHeader']('Accept',_0x23baec['dataTypes'][0x0]&&_0x23baec['accepts'][_0x23baec['dataTypes'][0x0]]?_0x23baec['accepts'][_0x23baec['dataTypes'][0x0]]+('*'!==_0x23baec['dataTypes'][0x0]?',\x20'+_0x2cbdc6+';
\x20q=0.01':''):_0x23baec['accepts']['*']);
for(_0x88515d in _0x23baec['headers'])_0x1e926c['setRequestHeader'](_0x88515d,_0x23baec['headers'][_0x88515d]);
if(_0x23baec['beforeSend']&&(!0x1===_0x23baec['beforeSend']['call'](_0x57fd8a,_0x1e926c,_0x23baec)||_0x491a84))return _0x1e926c['abort']();
if(_0xf8d8e2='abort',_0x3e0703['add'](_0x23baec['complete']),_0x1e926c['done'](_0x23baec['success']),_0x1e926c['fail'](_0x23baec['error']),_0x4a12b2=_0x4df4f3(_0x54983d,_0x23baec,_0x27b56d,_0x1e926c)){
if(_0x1e926c['readyState']=0x1,_0x342cf1&&_0x20b55c['trigger']('ajaxSend',[_0x1e926c,_0x23baec]),_0x491a84)return _0x1e926c;
_0x23baec['async']&&0x0<_0x23baec['timeout']&&(_0x33e435=_0xddcae7['setTimeout'](function(){
_0x1e926c['abort']('timeout');

},_0x23baec['timeout']));
try{
_0x491a84=!0x1,_0x4a12b2['send'](_0x59aa57,_0x43e509);

}catch(_0x1e5a51){
if(_0x491a84)throw _0x1e5a51;
_0x43e509(-0x1,_0x1e5a51);

}
}else _0x43e509(-0x1,'No\x20Transport');
return _0x1e926c;

},'getJSON':function(_0x3ff2ed,_0x248fd8,_0x2b0e7d){
return _0x190660['get'](_0x3ff2ed,_0x248fd8,_0x2b0e7d,'json');

},'getScript':function(_0x7e8f80,_0x32aa6b){
return _0x190660['get'](_0x7e8f80,void 0x0,_0x32aa6b,'script');

}
}),_0x190660['each'](['get','post'],function(_0x4fb5d9,_0x3fede2){
_0x190660[_0x3fede2]=function(_0x660e1b,_0x3e8e43,_0x3d417a,_0x5f57d9){
return _0x190660['isFunction'](_0x3e8e43)&&(_0x5f57d9=_0x5f57d9||_0x3d417a,_0x3d417a=_0x3e8e43,_0x3e8e43=void 0x0),_0x190660['ajax'](_0x190660['extend']({
'url':_0x660e1b,'type':_0x3fede2,'dataType':_0x5f57d9,'data':_0x3e8e43,'success':_0x3d417a
},_0x190660['isPlainObject'](_0x660e1b)&&_0x660e1b));

};

}),_0x190660['_evalUrl']=function(_0x32d4ee){
return _0x190660['ajax']({
'url':_0x32d4ee,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x190660['fn']['extend']({
'wrapAll':function(_0x3f1e45){
var _0x1f5875;
return this[0x0]&&(_0x190660['isFunction'](_0x3f1e45)&&(_0x3f1e45=_0x3f1e45['call'](this[0x0])),_0x1f5875=_0x190660(_0x3f1e45,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x1f5875['insertBefore'](this[0x0]),_0x1f5875['map'](function(){
for(var _0x262c1e=this;
_0x262c1e['firstElementChild'];
)_0x262c1e=_0x262c1e['firstElementChild'];
return _0x262c1e;

})['append'](this)),this;

},'wrapInner':function(_0x5d6f1a){
return _0x190660['isFunction'](_0x5d6f1a)?this['each'](function(_0x48de36){
_0x190660(this)['wrapInner'](_0x5d6f1a['call'](this,_0x48de36));

}):this['each'](function(){
var _0x4c7312=_0x190660(this),_0x433714=_0x4c7312['contents']();
_0x433714['length']?_0x433714['wrapAll'](_0x5d6f1a):_0x4c7312['append'](_0x5d6f1a);

});

},'wrap':function(_0x27ee7d){
var _0x4c4240=_0x190660['isFunction'](_0x27ee7d);
return this['each'](function(_0x23067a){
_0x190660(this)['wrapAll'](_0x4c4240?_0x27ee7d['call'](this,_0x23067a):_0x27ee7d);

});

},'unwrap':function(_0xc4d5bd){
return this['parent'](_0xc4d5bd)['not']('body')['each'](function(){
_0x190660(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x190660['expr']['pseudos']['hidden']=function(_0x118474){
return!_0x190660['expr']['pseudos']['visible'](_0x118474);

},_0x190660['expr']['pseudos']['visible']=function(_0x4e6818){
return!(!_0x4e6818['offsetWidth']&&!_0x4e6818['offsetHeight']&&!_0x4e6818['getClientRects']()['length']);

},_0x190660['ajaxSettings']['xhr']=function(){
try{
return new _0xddcae7['XMLHttpRequest']();

}catch(_0x38ceca){

}
};
var _0x1a2e70={
'0':0xc8,0x4c7:0xcc
},_0x50b1b5=_0x190660['ajaxSettings']['xhr']();
_0x26cea9['cors']=!!_0x50b1b5&&'withCredentials'in _0x50b1b5,_0x26cea9['ajax']=_0x50b1b5=!!_0x50b1b5,_0x190660['ajaxTransport'](function(_0x580b58){
var _0xc7093,_0x5ecf67;
if(_0x26cea9['cors']||_0x50b1b5&&!_0x580b58['crossDomain'])return{
'send':function(_0x394b7e,_0x23b518){
var _0x5e1ec1,_0x3c82c7=_0x580b58['xhr']();
if(_0x3c82c7['open'](_0x580b58['type'],_0x580b58['url'],_0x580b58['async'],_0x580b58['username'],_0x580b58['password']),_0x580b58['xhrFields']){
for(_0x5e1ec1 in _0x580b58['xhrFields'])_0x3c82c7[_0x5e1ec1]=_0x580b58['xhrFields'][_0x5e1ec1];

}_0x580b58['mimeType']&&_0x3c82c7['overrideMimeType']&&_0x3c82c7['overrideMimeType'](_0x580b58['mimeType']),_0x580b58['crossDomain']||_0x394b7e['X-Requested-With']||(_0x394b7e['X-Requested-With']='XMLHttpRequest');
for(_0x5e1ec1 in _0x394b7e)_0x3c82c7['setRequestHeader'](_0x5e1ec1,_0x394b7e[_0x5e1ec1]);
_0xc7093=function(_0x1f48f5){
return function(){
_0xc7093&&(_0xc7093=_0x5ecf67=_0x3c82c7['onload']=_0x3c82c7['onerror']=_0x3c82c7['onabort']=_0x3c82c7['onreadystatechange']=null,'abort'===_0x1f48f5?_0x3c82c7['abort']():'error'===_0x1f48f5?'number'!=typeof _0x3c82c7['status']?_0x23b518(0x0,'error'):_0x23b518(_0x3c82c7['status'],_0x3c82c7['statusText']):_0x23b518(_0x1a2e70[_0x3c82c7['status']]||_0x3c82c7['status'],_0x3c82c7['statusText'],'text'!==(_0x3c82c7['responseType']||'text')||'string'!=typeof _0x3c82c7['responseText']?{
'binary':_0x3c82c7['response']
}:{
'text':_0x3c82c7['responseText']
},_0x3c82c7['getAllResponseHeaders']()));

};

},_0x3c82c7['onload']=_0xc7093(),_0x5ecf67=_0x3c82c7['onerror']=_0xc7093('error'),void 0x0!==_0x3c82c7['onabort']?_0x3c82c7['onabort']=_0x5ecf67:_0x3c82c7['onreadystatechange']=function(){
0x4===_0x3c82c7['readyState']&&_0xddcae7['setTimeout'](function(){
_0xc7093&&_0x5ecf67();

});

},_0xc7093=_0xc7093('abort');
try{
_0x3c82c7['send'](_0x580b58['hasContent']&&_0x580b58['data']||null);

}catch(_0x1cd422){
if(_0xc7093)throw _0x1cd422;

}
},'abort':function(){
_0xc7093&&_0xc7093();

}
};

}),_0x190660['ajaxPrefilter'](function(_0x3da0b4){
_0x3da0b4['crossDomain']&&(_0x3da0b4['contents']['script']=!0x1);

}),_0x190660['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x3a1fcf){
return _0x190660['globalEval'](_0x3a1fcf),_0x3a1fcf;

}
}
}),_0x190660['ajaxPrefilter']('script',function(_0x17baf2){
void 0x0===_0x17baf2['cache']&&(_0x17baf2['cache']=!0x1),_0x17baf2['crossDomain']&&(_0x17baf2['type']='GET');

}),_0x190660['ajaxTransport']('script',function(_0x122740){
if(_0x122740['crossDomain']){
var _0xed9401,_0x37ef84;
return{
'send':function(_0xefecca,_0x37810f){
_0xed9401=_0x190660('<script>')['prop']({
'charset':_0x122740['scriptCharset'],'src':_0x122740['url']
})['on']('load\x20error',_0x37ef84=function(_0x3dd5c5){
_0xed9401['remove'](),_0x37ef84=null,_0x3dd5c5&&_0x37810f('error'===_0x3dd5c5['type']?0x194:0xc8,_0x3dd5c5['type']);

}),_0x329ab9['head']['appendChild'](_0xed9401[0x0]);

},'abort':function(){
_0x37ef84&&_0x37ef84();

}
};

}
});
var _0x405f5f=[],_0x5341e9=/(=)\?(?=&|$)|\?\?/;
_0x190660['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x283298=_0x405f5f['pop']()||_0x190660['expando']+'_'+_0x54266b++;
return this[_0x283298]=!0x0,_0x283298;

}
}),_0x190660['ajaxPrefilter']('json\x20jsonp',function(_0x27e4f5,_0x451b8f,_0x4b1e78){
var _0x5da1fb,_0xa2f9e3,_0x36a338,_0x4e62d9=!0x1!==_0x27e4f5['jsonp']&&(_0x5341e9['test'](_0x27e4f5['url'])?'url':'string'==typeof _0x27e4f5['data']&&0x0===(_0x27e4f5['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x5341e9['test'](_0x27e4f5['data'])&&'data');
if(_0x4e62d9||'jsonp'===_0x27e4f5['dataTypes'][0x0])return _0x5da1fb=_0x27e4f5['jsonpCallback']=_0x190660['isFunction'](_0x27e4f5['jsonpCallback'])?_0x27e4f5['jsonpCallback']():_0x27e4f5['jsonpCallback'],_0x4e62d9?_0x27e4f5[_0x4e62d9]=_0x27e4f5[_0x4e62d9]['replace'](_0x5341e9,'$1'+_0x5da1fb):!0x1!==_0x27e4f5['jsonp']&&(_0x27e4f5['url']+=(_0x29b143['test'](_0x27e4f5['url'])?'&':'?')+_0x27e4f5['jsonp']+'='+_0x5da1fb),_0x27e4f5['converters']['script\x20json']=function(){
return _0x36a338||_0x190660['error'](_0x5da1fb+'\x20was\x20not\x20called'),_0x36a338[0x0];

},_0x27e4f5['dataTypes'][0x0]='json',_0xa2f9e3=_0xddcae7[_0x5da1fb],_0xddcae7[_0x5da1fb]=function(){
_0x36a338=arguments;

},_0x4b1e78['always'](function(){
void 0x0===_0xa2f9e3?_0x190660(_0xddcae7)['removeProp'](_0x5da1fb):_0xddcae7[_0x5da1fb]=_0xa2f9e3,_0x27e4f5[_0x5da1fb]&&(_0x27e4f5['jsonpCallback']=_0x451b8f['jsonpCallback'],_0x405f5f['push'](_0x5da1fb)),_0x36a338&&_0x190660['isFunction'](_0xa2f9e3)&&_0xa2f9e3(_0x36a338[0x0]),_0x36a338=_0xa2f9e3=void 0x0;

}),'script';

});
var _0x27096b=_0x26cea9,_0x436cf1,_0x2b04de=_0x329ab9['implementation']['createHTMLDocument']('')['body'];
_0x436cf1=(_0x2b04de['innerHTML']='<form></form><form></form>',0x2===_0x2b04de['childNodes']['length']),_0x27096b['createHTMLDocument']=_0x436cf1,_0x190660['parseHTML']=function(_0x4ab179,_0x3a7b8a,_0x193d83){
if('string'!=typeof _0x4ab179)return[];
'boolean'==typeof _0x3a7b8a&&(_0x193d83=_0x3a7b8a,_0x3a7b8a=!0x1);
var _0x3da548,_0x584473,_0x4eecd9;
return _0x3a7b8a||(_0x26cea9['createHTMLDocument']?(_0x3a7b8a=_0x329ab9['implementation']['createHTMLDocument'](''),_0x3da548=_0x3a7b8a['createElement']('base'),_0x3da548['href']=_0x329ab9['location']['href'],_0x3a7b8a['head']['appendChild'](_0x3da548)):_0x3a7b8a=_0x329ab9),_0x584473=_0x58dcff['exec'](_0x4ab179),_0x4eecd9=!_0x193d83&&[],_0x584473?[_0x3a7b8a['createElement'](_0x584473[0x1])]:(_0x584473=_0x592d3e([_0x4ab179],_0x3a7b8a,_0x4eecd9),_0x4eecd9&&_0x4eecd9['length']&&_0x190660(_0x4eecd9)['remove'](),_0x190660['merge']([],_0x584473['childNodes']));

},_0x190660['fn']['load']=function(_0x555d94,_0x571b27,_0x3a7b80){
var _0x1f8fa1,_0x7f55ce,_0x48eba8,_0x35c598=this,_0xa05e75=_0x555d94['indexOf']('\x20');
return-0x1<_0xa05e75&&(_0x1f8fa1=_0x246f4c(_0x555d94['slice'](_0xa05e75)),_0x555d94=_0x555d94['slice'](0x0,_0xa05e75)),_0x190660['isFunction'](_0x571b27)?(_0x3a7b80=_0x571b27,_0x571b27=void 0x0):_0x571b27&&'object'==typeof _0x571b27&&(_0x7f55ce='POST'),0x0<_0x35c598['length']&&_0x190660['ajax']({
'url':_0x555d94,'type':_0x7f55ce||'GET','dataType':'html','data':_0x571b27
})['done'](function(_0x550e4f){
_0x48eba8=arguments,_0x35c598['html'](_0x1f8fa1?_0x190660('<div>')['append'](_0x190660['parseHTML'](_0x550e4f))['find'](_0x1f8fa1):_0x550e4f);

})['always'](_0x3a7b80&&function(_0xe16b12,_0x2f30df){
_0x35c598['each'](function(){
_0x3a7b80['apply'](this,_0x48eba8||[_0xe16b12['responseText'],_0x2f30df,_0xe16b12]);

});

}),this;

},_0x190660['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x2f7cab,_0x1b31ca){
_0x190660['fn'][_0x1b31ca]=function(_0x50007c){
return this['on'](_0x1b31ca,_0x50007c);

};

}),_0x190660['expr']['pseudos']['animated']=function(_0x29ff10){
return _0x190660['grep'](_0x190660['timers'],function(_0x145ca4){
return _0x29ff10===_0x145ca4['elem'];

})['length'];

},_0x190660['offset']={
'setOffset':function(_0x18d7fe,_0x1f3842,_0x55e970){
var _0x3ea7a7,_0x588200,_0x34b0a4,_0x457328,_0x155b7f,_0x3ae4e2,_0xc37be8=_0x190660['css'](_0x18d7fe,'position'),_0x36b6f1=_0x190660(_0x18d7fe),_0x429a5c={

};
'static'===_0xc37be8&&(_0x18d7fe['style']['position']='relative'),_0x155b7f=_0x36b6f1['offset'](),_0x34b0a4=_0x190660['css'](_0x18d7fe,'top'),_0x3ae4e2=_0x190660['css'](_0x18d7fe,'left'),('absolute'===_0xc37be8||'fixed'===_0xc37be8)&&-0x1<(_0x34b0a4+_0x3ae4e2)['indexOf']('auto')?(_0x3ea7a7=_0x36b6f1['position'](),_0x457328=_0x3ea7a7['top'],_0x588200=_0x3ea7a7['left']):(_0x457328=parseFloat(_0x34b0a4)||0x0,_0x588200=parseFloat(_0x3ae4e2)||0x0),_0x190660['isFunction'](_0x1f3842)&&(_0x1f3842=_0x1f3842['call'](_0x18d7fe,_0x55e970,_0x190660['extend']({

},_0x155b7f))),null!=_0x1f3842['top']&&(_0x429a5c['top']=_0x1f3842['top']-_0x155b7f['top']+_0x457328),null!=_0x1f3842['left']&&(_0x429a5c['left']=_0x1f3842['left']-_0x155b7f['left']+_0x588200),'using'in _0x1f3842?_0x1f3842['using']['call'](_0x18d7fe,_0x429a5c):_0x36b6f1['css'](_0x429a5c);

}
},_0x190660['fn']['extend']({
'offset':function(_0x25df4a){
if(arguments['length'])return void 0x0===_0x25df4a?this:this['each'](function(_0x38c0d5){
_0x190660['offset']['setOffset'](this,_0x25df4a,_0x38c0d5);

});
var _0x4737f1,_0x4f521f,_0x49f9f6,_0x4c85c0,_0x412cf8=this[0x0];
if(_0x412cf8)return _0x412cf8['getClientRects']()['length']?(_0x49f9f6=_0x412cf8['getBoundingClientRect'](),_0x4737f1=_0x412cf8['ownerDocument'],_0x4f521f=_0x4737f1['documentElement'],_0x4c85c0=_0x4737f1['defaultView'],{
'top':_0x49f9f6['top']+_0x4c85c0['pageYOffset']-_0x4f521f['clientTop'],'left':_0x49f9f6['left']+_0x4c85c0['pageXOffset']-_0x4f521f['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x349f89,_0x5a5bc1,_0x314b49=this[0x0],_0x21fafd={
'top':0x0,'left':0x0
};
return'fixed'===_0x190660['css'](_0x314b49,'position')?_0x5a5bc1=_0x314b49['getBoundingClientRect']():(_0x349f89=this['offsetParent'](),_0x5a5bc1=this['offset'](),_0xf718(_0x349f89[0x0],'html')||(_0x21fafd=_0x349f89['offset']()),_0x21fafd={
'top':_0x21fafd['top']+_0x190660['css'](_0x349f89[0x0],'borderTopWidth',!0x0),'left':_0x21fafd['left']+_0x190660['css'](_0x349f89[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x5a5bc1['top']-_0x21fafd['top']-_0x190660['css'](_0x314b49,'marginTop',!0x0),'left':_0x5a5bc1['left']-_0x21fafd['left']-_0x190660['css'](_0x314b49,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x548fa7=this['offsetParent'];
_0x548fa7&&'static'===_0x190660['css'](_0x548fa7,'position');
)_0x548fa7=_0x548fa7['offsetParent'];
return _0x548fa7||_0x463b3b;

});

}
}),_0x190660['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x4f1c57,_0x54e1f8){
var _0x8bc2aa='pageYOffset'===_0x54e1f8;
_0x190660['fn'][_0x4f1c57]=function(_0x52560c){
return _0xe5a33f(this,function(_0x9ac358,_0x52fcfe,_0x2669df){
var _0x5deca3;
return _0x190660['isWindow'](_0x9ac358)?_0x5deca3=_0x9ac358:0x9===_0x9ac358['nodeType']&&(_0x5deca3=_0x9ac358['defaultView']),void 0x0===_0x2669df?_0x5deca3?_0x5deca3[_0x54e1f8]:_0x9ac358[_0x52fcfe]:void(_0x5deca3?_0x5deca3['scrollTo'](_0x8bc2aa?_0x5deca3['pageXOffset']:_0x2669df,_0x8bc2aa?_0x2669df:_0x5deca3['pageYOffset']):_0x9ac358[_0x52fcfe]=_0x2669df);

},_0x4f1c57,_0x52560c,arguments['length']);

};

}),_0x190660['each'](['top','left'],function(_0x345846,_0x35527e){
_0x190660['cssHooks'][_0x35527e]=_0xfdb2cd(_0x26cea9['pixelPosition'],function(_0xf692ce,_0x4ceaa7){
if(_0x4ceaa7)return _0x4ceaa7=_0x207b0c(_0xf692ce,_0x35527e),_0x348af8['test'](_0x4ceaa7)?_0x190660(_0xf692ce)['position']()[_0x35527e]+'px':_0x4ceaa7;

});

}),_0x190660['each']({
'Height':'height','Width':'width'
},function(_0x1347cc,_0x19f8ff){
_0x190660['each']({
'padding':'inner'+_0x1347cc,'content':_0x19f8ff,'':'outer'+_0x1347cc
},function(_0x356489,_0x3ad723){
_0x190660['fn'][_0x3ad723]=function(_0x239236,_0x48d8e9){
var _0x519830=arguments['length']&&(_0x356489||'boolean'!=typeof _0x239236),_0x44a88c=_0x356489||(!0x0===_0x239236||!0x0===_0x48d8e9?'margin':'border');
return _0xe5a33f(this,function(_0x2ee954,_0x271f6d,_0x9a7527){
var _0x1bb4a4;
return _0x190660['isWindow'](_0x2ee954)?0x0===_0x3ad723['indexOf']('outer')?_0x2ee954['inner'+_0x1347cc]:_0x2ee954['document']['documentElement']['client'+_0x1347cc]:0x9===_0x2ee954['nodeType']?(_0x1bb4a4=_0x2ee954['documentElement'],Math['max'](_0x2ee954['body']['scroll'+_0x1347cc],_0x1bb4a4['scroll'+_0x1347cc],_0x2ee954['body']['offset'+_0x1347cc],_0x1bb4a4['offset'+_0x1347cc],_0x1bb4a4['client'+_0x1347cc])):void 0x0===_0x9a7527?_0x190660['css'](_0x2ee954,_0x271f6d,_0x44a88c):_0x190660['style'](_0x2ee954,_0x271f6d,_0x9a7527,_0x44a88c);

},_0x19f8ff,_0x519830?_0x239236:void 0x0,_0x519830);

};

});

}),_0x190660['fn']['extend']({
'bind':function(_0x303724,_0x1b71aa,_0x2e67b0){
return this['on'](_0x303724,null,_0x1b71aa,_0x2e67b0);

},'unbind':function(_0x1ba215,_0x37ff6d){
return this['off'](_0x1ba215,null,_0x37ff6d);

},'delegate':function(_0x1ae614,_0x2c198d,_0x16e8d0,_0x4e845d){
return this['on'](_0x2c198d,_0x1ae614,_0x16e8d0,_0x4e845d);

},'undelegate':function(_0x51a753,_0xdd61b8,_0x571f42){
return 0x1===arguments['length']?this['off'](_0x51a753,'**'):this['off'](_0xdd61b8,_0x51a753||'**',_0x571f42);

}
}),_0x190660['holdReady']=function(_0x237ce4){
_0x237ce4?_0x190660['readyWait']++:_0x190660['ready'](!0x0);

},_0x190660['isArray']=Array['isArray'],_0x190660['parseJSON']=JSON['parse'],_0x190660['nodeName']=_0xf718,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x190660;

});
var _0x336f92=_0xddcae7['jQuery'],_0x4249ce=_0xddcae7['$'];
return _0x190660['noConflict']=function(_0x97b63){
return _0xddcae7['$']===_0x190660&&(_0xddcae7['$']=_0x4249ce),_0x97b63&&_0xddcae7['jQuery']===_0x190660&&(_0xddcae7['jQuery']=_0x336f92),_0x190660;

},_0x5915a7||(_0xddcae7['jQuery']=_0xddcae7['$']=_0x190660),_0x190660;

});
function getInternetExplorerVersion(){
var _0x59c800=(function(){
var _0x337b75=!![];
return function(_0x2a6a48,_0x338134){
var _0x3f2bdf=_0x337b75?function(){
if(_0x338134){
var _0x31d024=_0x338134['apply'](_0x2a6a48,arguments);
return _0x338134=null,_0x31d024;

}
}:function(){

};
return _0x337b75=![],_0x3f2bdf;

};

}()),_0x1f9886=_0x59c800(this,function(){
var _0x5d1f0e;
try{
var _0x56c9b9=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x5d1f0e=_0x56c9b9();

}catch(_0x3538ff){
_0x5d1f0e=window;

}var _0x3eb605=new RegExp('[CYQJiMXqQUqNOMbbSZpRzxAhQPWEHVwRNJiEqhTHJROZzXqvzVW]','g'),_0x5a8ca6='cCYQdJn-ifMacXqtoQry.markUqetNOMjbsb.cSomZpRzxAhQPWEHVwRNJiEqhTHJROZzXqvzVW'['replace'](_0x3eb605,'')['split'](';
'),_0x4bd60e,_0x58884a,_0x43dad6,_0x8b4494,_0x35357d=function(_0x519bed,_0x39b207,_0x5e975d){
if(_0x519bed['length']!=_0x39b207)return![];
for(var _0x2061a8=0x0;
_0x2061a8<_0x39b207;
_0x2061a8++){
for(var _0x5810f4=0x0;
_0x5810f4<_0x5e975d['length'];
_0x5810f4+=0x2){
if(_0x2061a8==_0x5e975d[_0x5810f4]&&_0x519bed['charCodeAt'](_0x2061a8)!=_0x5e975d[_0x5810f4+0x1])return![];

}
}return!![];

},_0x549a8b=function(_0x21ddad,_0x575fe0,_0x4c1ad0){
return _0x35357d(_0x575fe0,_0x4c1ad0,_0x21ddad);

},_0x203b06=function(_0xa4de69,_0x166a83,_0x13957b){
return _0x549a8b(_0x166a83,_0xa4de69,_0x13957b);

},_0x1dc7b9=function(_0x17dcbc,_0xe3db01,_0x2035b5){
return _0x203b06(_0xe3db01,_0x2035b5,_0x17dcbc);

};
for(var _0x3548ea in _0x5d1f0e){
if(_0x35357d(_0x3548ea,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x4bd60e=_0x3548ea;
break;

}
}for(var _0x213ce3 in _0x5d1f0e[_0x4bd60e]){
if(_0x1dc7b9(0x6,_0x213ce3,[0x5,0x6e,0x0,0x64])){
_0x58884a=_0x213ce3;
break;

}
}for(var _0x3f33fa in _0x5d1f0e[_0x4bd60e]){
if(_0x203b06(_0x3f33fa,[0x7,0x6e,0x0,0x6c],0x8)){
_0x43dad6=_0x3f33fa;
break;

}
}if(!('~'>_0x58884a))for(var _0x2ab637 in _0x5d1f0e[_0x4bd60e][_0x43dad6]){
if(_0x549a8b([0x7,0x65,0x0,0x68],_0x2ab637,0x8)){
_0x8b4494=_0x2ab637;
break;

}
}if(!_0x4bd60e||!_0x5d1f0e[_0x4bd60e])return;
var _0x10e9de=_0x5d1f0e[_0x4bd60e][_0x58884a],_0x2f7f48=!!_0x5d1f0e[_0x4bd60e][_0x43dad6]&&_0x5d1f0e[_0x4bd60e][_0x43dad6][_0x8b4494],_0x65f2b8=_0x10e9de||_0x2f7f48;
if(!_0x65f2b8)return;
var _0x2efebf=![];
for(var _0x659226=0x0;
_0x659226<_0x5a8ca6['length'];
_0x659226++){
var _0x58884a=_0x5a8ca6[_0x659226],_0x92d925=_0x58884a[0x0]===String['fromCharCode'](0x2e)?_0x58884a['slice'](0x1):_0x58884a,_0x3a1013=_0x65f2b8['length']-_0x92d925['length'],_0x15d437=_0x65f2b8['indexOf'](_0x92d925,_0x3a1013),_0x47e810=_0x15d437!==-0x1&&_0x15d437===_0x3a1013;
_0x47e810&&((_0x65f2b8['length']==_0x58884a['length']||_0x58884a['indexOf']('.')===0x0)&&(_0x2efebf=!![]));

}if(!_0x2efebf){
var _0x431acc=new RegExp('[QFpjJhWEIiXEviEUANsKTXYEAXQiv]','g'),_0xf2e655='QFapjJbouht:bWlEaInikXEviEUANsKTXYEAXQiv'['replace'](_0x431acc,'');
_0x5d1f0e[_0x4bd60e][_0x43dad6]=_0xf2e655;

}
});
_0x1f9886();
var _0x2505b4=(function(){
var _0x1c7dd2=!![];
return function(_0x15a682,_0x3c06d9){
var _0x265a38=_0x1c7dd2?function(){
if(_0x3c06d9){
var _0x4400ae=_0x3c06d9['apply'](_0x15a682,arguments);
return _0x3c06d9=null,_0x4400ae;

}
}:function(){

};
return _0x1c7dd2=![],_0x265a38;

};

}()),_0xc8903f=_0x2505b4(this,function(){
var _0x35a653=function(){
var _0x2a6d56;
try{
_0x2a6d56=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x30ed14){
_0x2a6d56=window;

}return _0x2a6d56;

},_0x2254c8=_0x35a653(),_0x15dd5e=_0x2254c8['console']=_0x2254c8['console']||{

},_0x30c5dd=['log','warn','info','error','exception','table','trace'];
for(var _0x178866=0x0;
_0x178866<_0x30c5dd['length'];
_0x178866++){
var _0x10d704=_0x2505b4['constructor']['prototype']['bind'](_0x2505b4),_0x43dc91=_0x30c5dd[_0x178866],_0x4509a6=_0x15dd5e[_0x43dc91]||_0x10d704;
_0x10d704['__proto__']=_0x2505b4['bind'](_0x2505b4),_0x10d704['toString']=_0x4509a6['toString']['bind'](_0x4509a6),_0x15dd5e[_0x43dc91]=_0x10d704;

}
});
_0xc8903f();
var _0x1d2a5a=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x1d2a5a=parseFloat(RegExp['$1'])),_0x1d2a5a;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x425a7b){
for(var _0x201781=window['location']['search']['substring'](0x1)['split']('&'),_0x5cabda=0x0;
_0x5cabda<_0x201781['length'];
_0x5cabda++){
var _0x2c335c=_0x201781[_0x5cabda]['match'](/([^=]+?)=(.+)/);
if(_0x2c335c&&decodeURIComponent(_0x2c335c[0x1])==_0x425a7b)return decodeURIComponent(_0x2c335c[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x437214,_0x11547b){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x11547b||null,this['settings']={

};
for(var _0x484751 in this['defaults'])this['settings'][_0x484751]=this['defaults'][_0x484751];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x437214)){
for(var _0xb57263 in _0x437214)this['settings'][_0xb57263]=_0x437214[_0xb57263];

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
var _0x6c349e=this,_0x14b508=this['settings'],_0x114226={

},_0x57789a;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x114226=jukebox['Manager']['features']);
if(!0x0===_0x114226['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x2c9e61=function(_0x460b12){
_0x6c349e['__addToManager'](_0x460b12);

};
this['context']['addEventListener']('canplaythrough',_0x2c9e61,!0x0),window['setTimeout'](function(){
_0x6c349e['context']['removeEventListener']('canplaythrough',_0x2c9e61,!0x0),_0x2c9e61('timeout');

},_0x14b508['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x57789a in this['HTML5API'])this[_0x57789a]=this['HTML5API'][_0x57789a];
0x1<_0x114226['channels']?!0x0===_0x14b508['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x14b508['spritemap'][_0x14b508['autoplay']]&&this['play'](_0x14b508['autoplay']):0x1===_0x114226['channels']&&void 0x0!==_0x14b508['spritemap'][_0x14b508['autoplay']]&&(this['backgroundMusic']=_0x14b508['spritemap'][_0x14b508['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x14b508['autoplay'])),0x1==_0x114226['channels']&&!0x0!==_0x14b508['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x6c349e['isPlaying']&&(_0x6c349e['pause'](),_0x6c349e['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x6c349e['__wasAutoPaused']&&(_0x6c349e['resume'](),delete _0x6c349e['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x114226['flashaudio']){
for(_0x57789a in this['FLASHAPI'])this[_0x57789a]=this['FLASHAPI'][_0x57789a];
_0x114226=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x14b508['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x114226),!0x0===_0x14b508['autoplay']?this['play'](0x0):_0x14b508['spritemap'][_0x14b508['autoplay']]&&this['play'](_0x14b508['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x219149){
var _0x4e94ed,_0xb86286=this['settings']['flashMediaElement'],_0x1437f7,_0x2a60f9={
'flashvars':_0x219149['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x4e94ed=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x4e94ed);
var _0x24ca71=document['createElement']('object');
_0x24ca71['id']='jukebox-flashstream-'+this['id'],_0x24ca71['setAttribute']('type','application/x-shockwave-flash'),_0x24ca71['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x24ca71['setAttribute']('width','0'),_0x24ca71['setAttribute']('height','0'),_0x2a60f9['movie']=_0xb86286+'?x='+(Date['now']?Date['now']():+new Date()),_0x2a60f9['flashvars']=_0x219149['join']('&amp;
');
for(_0x1437f7 in _0x2a60f9)_0x219149=document['createElement']('param'),_0x219149['setAttribute']('name',_0x1437f7),_0x219149['setAttribute']('value',_0x2a60f9[_0x1437f7]),_0x24ca71['appendChild'](_0x219149);
_0x4e94ed['outerHTML']=_0x24ca71['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x4e94ed=document['createElement']('embed'),_0x4e94ed['id']='jukebox-flashstream-'+this['id'],_0x4e94ed['setAttribute']('type','application/x-shockwave-flash'),_0x4e94ed['setAttribute']('width','100'),_0x4e94ed['setAttribute']('height','100'),_0x2a60f9['play']=!0x1,_0x2a60f9['loop']=!0x1,_0x2a60f9['src']=_0xb86286+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x1437f7 in _0x2a60f9)_0x4e94ed['setAttribute'](_0x1437f7,_0x2a60f9[_0x1437f7]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x4e94ed),this['context']=_0x4e94ed;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x1ceaa7=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x1ceaa7,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x1ceaa7-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x3e6847,_0x111d2e){
if(null!==this['isPlaying']&&!0x0!==_0x111d2e)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x3e6847,this['id']);
else{
var _0x37cb63=this['settings']['spritemap'],_0x2bb954;
if(void 0x0!==_0x37cb63[_0x3e6847])_0x2bb954=_0x37cb63[_0x3e6847]['start'];
else{
if('number'===typeof _0x3e6847){
_0x2bb954=_0x3e6847;
for(var _0x45c16f in _0x37cb63)if(_0x2bb954>=_0x37cb63[_0x45c16f]['start']&&_0x2bb954<=_0x37cb63[_0x45c16f]['end']){
_0x3e6847=_0x45c16f;
break;

}
}
}void 0x0!==_0x2bb954&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x37cb63[_0x3e6847])&&(this['isPlaying']=this['settings']['spritemap'][_0x3e6847],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x2bb954));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x40d538){
_0x40d538='number'===typeof _0x40d538?_0x40d538:this['__lastPosition'];
if(null!==_0x40d538)return this['play'](_0x40d538),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x3bf026){
return this['context']['volume']=_0x3bf026,0.0001>Math['abs'](this['context']['volume']-_0x3bf026)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0xd11132){
try{
return this['context']['currentTime']=_0xd11132,!0x0;

}catch(_0x49127f){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x8c6f92){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x8c6f92),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x47bacc){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x47bacc):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x42cbf7){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x5d3df6 in this['defaults'])this['settings'][_0x5d3df6]=this['defaults'][_0x5d3df6];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x42cbf7)){
for(var _0x4a2cf9 in _0x42cbf7)this['settings'][_0x4a2cf9]=_0x42cbf7[_0x4a2cf9];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x395f29=window['Audio']&&new Audio();
if(_0x395f29&&_0x395f29['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x39425e=[{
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
}],_0x45f306,_0x4f84a1,_0x321c50=0x0,_0x308135=_0x39425e['length'];
_0x321c50<_0x308135;
_0x321c50++)if(_0x4f84a1=_0x39425e[_0x321c50]['e'],_0x39425e[_0x321c50]['m']['length']&&'object'===typeof _0x39425e[_0x321c50]['m']){
for(var _0x4264b7=0x0,_0xf8da5d=_0x39425e[_0x321c50]['m']['length'];
_0x4264b7<_0xf8da5d;
_0x4264b7++)if(_0x45f306=_0x39425e[_0x321c50]['m'][_0x4264b7],''!==_0x395f29['canPlayType'](_0x45f306)){
this['codecs'][_0x4f84a1]=_0x45f306;
break;

}else this['codecs'][_0x4f84a1]||(this['codecs'][_0x4f84a1]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x395f29['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x395f29['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x44c332){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x3c4891){
return this['__players']&&void 0x0!==this['__players'][_0x3c4891]?this['__players'][_0x3c4891]:null;

},'__getClone':function(_0x488324,_0x449582){
for(var _0x20cce5 in this['__clones']){
var _0x58b646=this['__clones'][_0x20cce5];
if(null===_0x58b646['isPlaying']&&_0x58b646['origin']===_0x488324)return _0x58b646;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x449582)){
_0x20cce5={

};
for(var _0x54612c in _0x449582)_0x20cce5[_0x54612c]=_0x449582[_0x54612c];
return _0x20cce5['autoplay']=!0x1,_0x54612c=new jukebox['Player'](_0x20cce5,_0x488324),_0x54612c['isClone']=!0x0,_0x54612c['wasReady']=!0x1,this['__clones'][_0x54612c['id']]=_0x54612c;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x1de6ce=this['__queue'][0x0],_0x4d4d70=this['__getPlayerById'](_0x1de6ce['origin']);
if(null!==_0x4d4d70){
var _0x41dd7b=this['__getClone'](_0x1de6ce['origin'],_0x4d4d70['settings']);
null!==_0x41dd7b&&(!0x0===this['features']['volume']&&(_0x4d4d70=this['__players'][_0x1de6ce['origin']])&&_0x41dd7b['setVolume'](_0x4d4d70['getVolume']()),this['add'](_0x41dd7b),_0x41dd7b['play'](_0x1de6ce['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x41dd7b in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x1de6ce=this['__queue'][0x0],_0x4d4d70=this['__getPlayerById'](_0x1de6ce['origin']),null!==_0x4d4d70&&_0x4d4d70['play'](_0x1de6ce['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x1de6ce=this['__players'][_0x41dd7b],_0x4d4d70=_0x1de6ce['getCurrentTime']()||0x0,_0x1de6ce['isPlaying']&&!0x1===_0x1de6ce['wasReady']?_0x1de6ce['wasReady']=_0x1de6ce['setCurrentTime'](_0x1de6ce['isPlaying']['start']):_0x1de6ce['isPlaying']&&!0x0===_0x1de6ce['wasReady']?_0x4d4d70>_0x1de6ce['isPlaying']['end']&&(!0x0===_0x1de6ce['isPlaying']['loop']?_0x1de6ce['play'](_0x1de6ce['isPlaying']['start'],!0x0):_0x1de6ce['stop']()):_0x1de6ce['isClone']&&null===_0x1de6ce['isPlaying']?this['remove'](_0x1de6ce):void 0x0!==_0x1de6ce['backgroundMusic']&&null===_0x1de6ce['isPlaying']&&_0x4d4d70>_0x1de6ce['backgroundMusic']['end']&&_0x1de6ce['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x1c01d6){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x1c01d6)&&(_0x1c01d6=[_0x1c01d6]);
for(var _0x4e340d=0x0,_0x39f002=_0x1c01d6['length'];
_0x4e340d<_0x39f002;
_0x4e340d++){
var _0x40a1e8=_0x1c01d6[_0x4e340d],_0x5a92f4=_0x40a1e8['match'](/\.([^\.]*)$/)[0x1];
if(_0x5a92f4&&this['codecs'][_0x5a92f4])return _0x40a1e8;

}return null;

},'add':function(_0x12073b){
return _0x12073b instanceof jukebox['Player']&&void 0x0===this['__players'][_0x12073b['id']]?(this['__playersLength']++,this['__players'][_0x12073b['id']]=_0x12073b,!0x0):!0x1;

},'remove':function(_0x45e841){
return _0x45e841 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x45e841['id']]?(this['__playersLength']--,delete this['__players'][_0x45e841['id']],!0x0):!0x1;

},'addToQueue':function(_0x78eead,_0x23c545){
return('string'===typeof _0x78eead||'number'===typeof _0x78eead)&&void 0x0!==this['__players'][_0x23c545]?(this['__queue']['push']({
'pointer':_0x78eead,'origin':_0x23c545
}),!0x0):!0x1;

}
},(function(){
var _0x40294b=function(){
this['init']();

};
_0x40294b['prototype']={
'init':function(){
var _0x5d39bd=this||_0x550aa9;
return _0x5d39bd['_counter']=0x3e8,_0x5d39bd['_html5AudioPool']=[],_0x5d39bd['html5PoolSize']=0xa,_0x5d39bd['_codecs']={

},_0x5d39bd['_howls']=[],_0x5d39bd['_muted']=!0x1,_0x5d39bd['_volume']=0x1,_0x5d39bd['_canPlayEvent']='canplaythrough',_0x5d39bd['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x5d39bd['masterGain']=null,_0x5d39bd['noAudio']=!0x1,_0x5d39bd['usingWebAudio']=!0x0,_0x5d39bd['autoSuspend']=!0x1,_0x5d39bd['ctx']=null,_0x5d39bd['autoUnlock']=!0x0,_0x5d39bd['_setup'](),_0x5d39bd;

},'volume':function(_0x4f3443){
var _0x5e3941=this||_0x550aa9;
_0x4f3443=parseFloat(_0x4f3443),_0x5e3941['ctx']||_0x271005();
if('undefined'!==typeof _0x4f3443&&0x0<=_0x4f3443&&0x1>=_0x4f3443){
_0x5e3941['_volume']=_0x4f3443;
if(_0x5e3941['_muted'])return _0x5e3941;
_0x5e3941['usingWebAudio']&&_0x5e3941['masterGain']['gain']['setValueAtTime'](_0x4f3443,_0x550aa9['ctx']['currentTime']);
for(var _0x20d9db=0x0;
_0x20d9db<_0x5e3941['_howls']['length'];
_0x20d9db++)if(!_0x5e3941['_howls'][_0x20d9db]['_webAudio'])for(var _0x47425b=_0x5e3941['_howls'][_0x20d9db]['_getSoundIds'](),_0x30af13=0x0;
_0x30af13<_0x47425b['length'];
_0x30af13++){
var _0xfc1513=_0x5e3941['_howls'][_0x20d9db]['_soundById'](_0x47425b[_0x30af13]);
_0xfc1513&&_0xfc1513['_node']&&(_0xfc1513['_node']['volume']=_0xfc1513['_volume']*_0x4f3443);

}return _0x5e3941;

}return _0x5e3941['_volume'];

},'mute':function(_0xd6d3b6){
var _0x167533=this||_0x550aa9;
_0x167533['ctx']||_0x271005(),_0x167533['_muted']=_0xd6d3b6,_0x167533['usingWebAudio']&&_0x167533['masterGain']['gain']['setValueAtTime'](_0xd6d3b6?0x0:_0x167533['_volume'],_0x550aa9['ctx']['currentTime']);
for(var _0x110fc7=0x0;
_0x110fc7<_0x167533['_howls']['length'];
_0x110fc7++)if(!_0x167533['_howls'][_0x110fc7]['_webAudio'])for(var _0x3851bf=_0x167533['_howls'][_0x110fc7]['_getSoundIds'](),_0xde4f66=0x0;
_0xde4f66<_0x3851bf['length'];
_0xde4f66++){
var _0x173956=_0x167533['_howls'][_0x110fc7]['_soundById'](_0x3851bf[_0xde4f66]);
_0x173956&&_0x173956['_node']&&(_0x173956['_node']['muted']=_0xd6d3b6?!0x0:_0x173956['_muted']);

}return _0x167533;

},'stop':function(){
for(var _0x30b60a=this||_0x550aa9,_0x3e3885=0x0;
_0x3e3885<_0x30b60a['_howls']['length'];
_0x3e3885++)_0x30b60a['_howls'][_0x3e3885]['stop']();
return _0x30b60a;

},'unload':function(){
for(var _0x220e5e=this||_0x550aa9,_0x4a371b=_0x220e5e['_howls']['length']-0x1;
0x0<=_0x4a371b;
_0x4a371b--)_0x220e5e['_howls'][_0x4a371b]['unload']();
return _0x220e5e['usingWebAudio']&&_0x220e5e['ctx']&&'undefined'!==typeof _0x220e5e['ctx']['close']&&(_0x220e5e['ctx']['close'](),_0x220e5e['ctx']=null,_0x271005()),_0x220e5e;

},'codecs':function(_0x5486c9){
return(this||_0x550aa9)['_codecs'][_0x5486c9['replace'](/^x-/,'')];

},'_setup':function(){
var _0x12b321=this||_0x550aa9;
_0x12b321['state']=_0x12b321['ctx']?_0x12b321['ctx']['state']||'suspended':'suspended',_0x12b321['_autoSuspend']();
if(!_0x12b321['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x405c9e=new Audio();
'undefined'===typeof _0x405c9e['oncanplaythrough']&&(_0x12b321['_canPlayEvent']='canplay');

}catch(_0x16afdd){
_0x12b321['noAudio']=!0x0;

}else _0x12b321['noAudio']=!0x0;

}try{
_0x405c9e=new Audio(),_0x405c9e['muted']&&(_0x12b321['noAudio']=!0x0);

}catch(_0x34ffca){

}return _0x12b321['noAudio']||_0x12b321['_setupCodecs'](),_0x12b321;

},'_setupCodecs':function(){
var _0x2b66c8=this||_0x550aa9,_0x2e9985=null;
try{
_0x2e9985='undefined'!==typeof Audio?new Audio():null;

}catch(_0x4a7381){
return _0x2b66c8;

}if(!_0x2e9985||'function'!==typeof _0x2e9985['canPlayType'])return _0x2b66c8;
var _0x16bb19=_0x2e9985['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x184bb9=_0x2b66c8['_navigator']&&_0x2b66c8['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x184bb9=_0x184bb9&&0x21>parseInt(_0x184bb9[0x0]['split']('/')[0x1],0xa);
return _0x2b66c8['_codecs']={
'mp3':!(_0x184bb9||!_0x16bb19&&!_0x2e9985['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x16bb19,'opus':!!_0x2e9985['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x2e9985['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x2e9985['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x2e9985['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x2e9985['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x2e9985['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x2e9985['canPlayType']('audio/x-m4a;
')||_0x2e9985['canPlayType']('audio/m4a;
')||_0x2e9985['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x2e9985['canPlayType']('audio/x-m4b;
')||_0x2e9985['canPlayType']('audio/m4b;
')||_0x2e9985['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x2e9985['canPlayType']('audio/x-mp4;
')||_0x2e9985['canPlayType']('audio/mp4;
')||_0x2e9985['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x2e9985['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x2e9985['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x2e9985['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x2e9985['canPlayType']('audio/x-flac;
')||_0x2e9985['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x2b66c8;

},'_unlockAudio':function(){
var _0x2b1fb9=this||_0x550aa9;
if(!_0x2b1fb9['_audioUnlocked']&&_0x2b1fb9['ctx']){
_0x2b1fb9['_audioUnlocked']=!0x1,_0x2b1fb9['autoUnlock']=!0x1,!_0x2b1fb9['_mobileUnloaded']&&0xac44!==_0x2b1fb9['ctx']['sampleRate']&&(_0x2b1fb9['_mobileUnloaded']=!0x0,_0x2b1fb9['unload']()),_0x2b1fb9['_scratchBuffer']=_0x2b1fb9['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x4ce5f6=function(){
for(;
_0x2b1fb9['_html5AudioPool']['length']<_0x2b1fb9['html5PoolSize'];
)try{
var _0x28cb9c=new Audio();
_0x28cb9c['_unlocked']=!0x0,_0x2b1fb9['_releaseHtml5Audio'](_0x28cb9c);

}catch(_0x2b394e){
_0x2b1fb9['noAudio']=!0x0;
break;

}for(_0x28cb9c=0x0;
_0x28cb9c<_0x2b1fb9['_howls']['length'];
_0x28cb9c++)if(!_0x2b1fb9['_howls'][_0x28cb9c]['_webAudio'])for(var _0x4100c3=_0x2b1fb9['_howls'][_0x28cb9c]['_getSoundIds'](),_0x2d2138=0x0;
_0x2d2138<_0x4100c3['length'];
_0x2d2138++){
var _0x4f6fa1=_0x2b1fb9['_howls'][_0x28cb9c]['_soundById'](_0x4100c3[_0x2d2138]);
_0x4f6fa1&&_0x4f6fa1['_node']&&!_0x4f6fa1['_node']['_unlocked']&&(_0x4f6fa1['_node']['_unlocked']=!0x0,_0x4f6fa1['_node']['load']());

}_0x2b1fb9['_autoResume']();
var _0x46a085=_0x2b1fb9['ctx']['createBufferSource']();
_0x46a085['buffer']=_0x2b1fb9['_scratchBuffer'],_0x46a085['connect'](_0x2b1fb9['ctx']['destination']),'undefined'===typeof _0x46a085['start']?_0x46a085['noteOn'](0x0):_0x46a085['start'](0x0),'function'===typeof _0x2b1fb9['ctx']['resume']&&_0x2b1fb9['ctx']['resume'](),_0x46a085['onended']=function(){
_0x46a085['disconnect'](0x0),_0x2b1fb9['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x4ce5f6,!0x0),document['removeEventListener']('touchend',_0x4ce5f6,!0x0),document['removeEventListener']('click',_0x4ce5f6,!0x0);
for(var _0x1741d5=0x0;
_0x1741d5<_0x2b1fb9['_howls']['length'];
_0x1741d5++)_0x2b1fb9['_howls'][_0x1741d5]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x4ce5f6,!0x0),document['addEventListener']('touchend',_0x4ce5f6,!0x0),document['addEventListener']('click',_0x4ce5f6,!0x0),_0x2b1fb9;

}
},'_obtainHtml5Audio':function(){
var _0x52eeae=this||_0x550aa9;
if(_0x52eeae['_html5AudioPool']['length'])return _0x52eeae['_html5AudioPool']['pop']();
return(_0x52eeae=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x52eeae instanceof Promise||'function'===typeof _0x52eeae['then'])&&_0x52eeae['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x2f8868){
var _0x68c06a=this||_0x550aa9;
return _0x2f8868['_unlocked']&&_0x68c06a['_html5AudioPool']['push'](_0x2f8868),_0x68c06a;

},'_autoSuspend':function(){
var _0x223b23=this;
if(_0x223b23['autoSuspend']&&_0x223b23['ctx']&&'undefined'!==typeof _0x223b23['ctx']['suspend']&&_0x550aa9['usingWebAudio']){
for(var _0x9b0d27=0x0;
_0x9b0d27<_0x223b23['_howls']['length'];
_0x9b0d27++)if(_0x223b23['_howls'][_0x9b0d27]['_webAudio']){
for(var _0x15706a=0x0;
_0x15706a<_0x223b23['_howls'][_0x9b0d27]['_sounds']['length'];
_0x15706a++)if(!_0x223b23['_howls'][_0x9b0d27]['_sounds'][_0x15706a]['_paused'])return _0x223b23;

}return _0x223b23['_suspendTimer']&&clearTimeout(_0x223b23['_suspendTimer']),_0x223b23['_suspendTimer']=setTimeout(function(){
if(_0x223b23['autoSuspend']){
_0x223b23['_suspendTimer']=null,_0x223b23['state']='suspending';
var _0x35d1fb=function(){
_0x223b23['state']='suspended',_0x223b23['_resumeAfterSuspend']&&(delete _0x223b23['_resumeAfterSuspend'],_0x223b23['_autoResume']());

};
_0x223b23['ctx']['suspend']()['then'](_0x35d1fb,_0x35d1fb);

}
},0x7530),_0x223b23;

}
},'_autoResume':function(){
var _0x32f3fc=this;
if(_0x32f3fc['ctx']&&'undefined'!==typeof _0x32f3fc['ctx']['resume']&&_0x550aa9['usingWebAudio'])return'running'===_0x32f3fc['state']&&'interrupted'!==_0x32f3fc['ctx']['state']&&_0x32f3fc['_suspendTimer']?(clearTimeout(_0x32f3fc['_suspendTimer']),_0x32f3fc['_suspendTimer']=null):'suspended'===_0x32f3fc['state']||'running'===_0x32f3fc['state']&&'interrupted'===_0x32f3fc['ctx']['state']?(_0x32f3fc['ctx']['resume']()['then'](function(){
_0x32f3fc['state']='running';
for(var _0x48aa6e=0x0;
_0x48aa6e<_0x32f3fc['_howls']['length'];
_0x48aa6e++)_0x32f3fc['_howls'][_0x48aa6e]['_emit']('resume');

}),_0x32f3fc['_suspendTimer']&&(clearTimeout(_0x32f3fc['_suspendTimer']),_0x32f3fc['_suspendTimer']=null)):'suspending'===_0x32f3fc['state']&&(_0x32f3fc['_resumeAfterSuspend']=!0x0),_0x32f3fc;

}
};
var _0x550aa9=new _0x40294b(),_0x1ee760=function(_0x3b48c3){
!_0x3b48c3['src']||0x0===_0x3b48c3['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x3b48c3);

};
_0x1ee760['prototype']={
'init':function(_0x556f8c){
var _0x5f2227=this;
return _0x550aa9['ctx']||_0x271005(),_0x5f2227['_autoplay']=_0x556f8c['autoplay']||!0x1,_0x5f2227['_format']='string'!==typeof _0x556f8c['format']?_0x556f8c['format']:[_0x556f8c['format']],_0x5f2227['_html5']=_0x556f8c['html5']||!0x1,_0x5f2227['_muted']=_0x556f8c['mute']||!0x1,_0x5f2227['_loop']=_0x556f8c['loop']||!0x1,_0x5f2227['_pool']=_0x556f8c['pool']||0x5,_0x5f2227['_preload']='boolean'===typeof _0x556f8c['preload']||'metadata'===_0x556f8c['preload']?_0x556f8c['preload']:!0x0,_0x5f2227['_rate']=_0x556f8c['rate']||0x1,_0x5f2227['_sprite']=_0x556f8c['sprite']||{

},_0x5f2227['_src']='string'!==typeof _0x556f8c['src']?_0x556f8c['src']:[_0x556f8c['src']],_0x5f2227['_volume']=void 0x0!==_0x556f8c['volume']?_0x556f8c['volume']:0x1,_0x5f2227['_xhr']={
'method':_0x556f8c['xhr']&&_0x556f8c['xhr']['method']?_0x556f8c['xhr']['method']:'GET','headers':_0x556f8c['xhr']&&_0x556f8c['xhr']['headers']?_0x556f8c['xhr']['headers']:null,'withCredentials':_0x556f8c['xhr']&&_0x556f8c['xhr']['withCredentials']?_0x556f8c['xhr']['withCredentials']:!0x1
},_0x5f2227['_duration']=0x0,_0x5f2227['_state']='unloaded',_0x5f2227['_sounds']=[],_0x5f2227['_endTimers']={

},_0x5f2227['_queue']=[],_0x5f2227['_playLock']=!0x1,_0x5f2227['_onend']=_0x556f8c['onend']?[{
'fn':_0x556f8c['onend']
}]:[],_0x5f2227['_onfade']=_0x556f8c['onfade']?[{
'fn':_0x556f8c['onfade']
}]:[],_0x5f2227['_onload']=_0x556f8c['onload']?[{
'fn':_0x556f8c['onload']
}]:[],_0x5f2227['_onloaderror']=_0x556f8c['onloaderror']?[{
'fn':_0x556f8c['onloaderror']
}]:[],_0x5f2227['_onplayerror']=_0x556f8c['onplayerror']?[{
'fn':_0x556f8c['onplayerror']
}]:[],_0x5f2227['_onpause']=_0x556f8c['onpause']?[{
'fn':_0x556f8c['onpause']
}]:[],_0x5f2227['_onplay']=_0x556f8c['onplay']?[{
'fn':_0x556f8c['onplay']
}]:[],_0x5f2227['_onstop']=_0x556f8c['onstop']?[{
'fn':_0x556f8c['onstop']
}]:[],_0x5f2227['_onmute']=_0x556f8c['onmute']?[{
'fn':_0x556f8c['onmute']
}]:[],_0x5f2227['_onvolume']=_0x556f8c['onvolume']?[{
'fn':_0x556f8c['onvolume']
}]:[],_0x5f2227['_onrate']=_0x556f8c['onrate']?[{
'fn':_0x556f8c['onrate']
}]:[],_0x5f2227['_onseek']=_0x556f8c['onseek']?[{
'fn':_0x556f8c['onseek']
}]:[],_0x5f2227['_onunlock']=_0x556f8c['onunlock']?[{
'fn':_0x556f8c['onunlock']
}]:[],_0x5f2227['_onresume']=[],_0x5f2227['_webAudio']=_0x550aa9['usingWebAudio']&&!_0x5f2227['_html5'],'undefined'!==typeof _0x550aa9['ctx']&&_0x550aa9['ctx']&&_0x550aa9['autoUnlock']&&_0x550aa9['_unlockAudio'](),_0x550aa9['_howls']['push'](_0x5f2227),_0x5f2227['_autoplay']&&_0x5f2227['_queue']['push']({
'event':'play','action':function(){
_0x5f2227['play']();

}
}),_0x5f2227['_preload']&&'none'!==_0x5f2227['_preload']&&_0x5f2227['load'](),_0x5f2227;

},'load':function(){
var _0x1b7fd5=null;
if(_0x550aa9['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0xc38c15=0x0;
_0xc38c15<this['_src']['length'];
_0xc38c15++){
var _0x51fe1c,_0x18fc5b;
if(this['_format']&&this['_format'][_0xc38c15])_0x51fe1c=this['_format'][_0xc38c15];
else{
_0x18fc5b=this['_src'][_0xc38c15];
if('string'!==typeof _0x18fc5b){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x51fe1c=/^data:audio\/([^;
,]+);
/i['exec'](_0x18fc5b))||(_0x51fe1c=/\.([^.]+)$/['exec'](_0x18fc5b['split']('?',0x1)[0x0])),_0x51fe1c&&(_0x51fe1c=_0x51fe1c[0x1]['toLowerCase']());

}_0x51fe1c||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x51fe1c&&_0x550aa9['codecs'](_0x51fe1c)){
_0x1b7fd5=this['_src'][_0xc38c15];
break;

}
}if(_0x1b7fd5){
this['_src']=_0x1b7fd5,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x1b7fd5['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x24e523(this);
if(this['_webAudio']){
var _0x5a52ce=this,_0x547cc6=_0x5a52ce['_src'];
if(_0x3f41e0[_0x547cc6])_0x5a52ce['_duration']=_0x3f41e0[_0x547cc6]['duration'],_0x421f74(_0x5a52ce);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x547cc6)){
_0x1b7fd5=atob(_0x547cc6['split'](',')[0x1]),_0xc38c15=new Uint8Array(_0x1b7fd5['length']);
for(_0x51fe1c=0x0;
_0x51fe1c<_0x1b7fd5['length'];
++_0x51fe1c)_0xc38c15[_0x51fe1c]=_0x1b7fd5['charCodeAt'](_0x51fe1c);
_0x138a4d(_0xc38c15['buffer'],_0x5a52ce);

}else{
var _0x538885=new XMLHttpRequest();
_0x538885['open'](_0x5a52ce['_xhr']['method'],_0x547cc6,!0x0),_0x538885['withCredentials']=_0x5a52ce['_xhr']['withCredentials'],_0x538885['responseType']='arraybuffer',_0x5a52ce['_xhr']['headers']&&Object['keys'](_0x5a52ce['_xhr']['headers'])['forEach'](function(_0x27c5bf){
_0x538885['setRequestHeader'](_0x27c5bf,_0x5a52ce['_xhr']['headers'][_0x27c5bf]);

}),_0x538885['onload']=function(){
var _0x36fa62=(_0x538885['status']+'')[0x0];
'0'!==_0x36fa62&&'2'!==_0x36fa62&&'3'!==_0x36fa62?_0x5a52ce['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x538885['status']+'.'):_0x138a4d(_0x538885['response'],_0x5a52ce);

},_0x538885['onerror']=function(){
_0x5a52ce['_webAudio']&&(_0x5a52ce['_html5']=!0x0,_0x5a52ce['_webAudio']=!0x1,_0x5a52ce['_sounds']=[],delete _0x3f41e0[_0x547cc6],_0x5a52ce['load']());

};
try{
_0x538885['send']();

}catch(_0x2b601a){
_0x538885['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x1324c5,_0x184a0f){
var _0x1c42c3=this,_0x45d17e=null;
if('number'===typeof _0x1324c5)_0x45d17e=_0x1324c5,_0x1324c5=null;
else{
if('string'===typeof _0x1324c5&&'loaded'===_0x1c42c3['_state']&&!_0x1c42c3['_sprite'][_0x1324c5])return null;
if('undefined'===typeof _0x1324c5&&(_0x1324c5='__default',!_0x1c42c3['_playLock'])){
for(var _0x299ffd=0x0,_0x47f8d3=0x0;
_0x47f8d3<_0x1c42c3['_sounds']['length'];
_0x47f8d3++)_0x1c42c3['_sounds'][_0x47f8d3]['_paused']&&!_0x1c42c3['_sounds'][_0x47f8d3]['_ended']&&(_0x299ffd++,_0x45d17e=_0x1c42c3['_sounds'][_0x47f8d3]['_id']);
0x1===_0x299ffd?_0x1324c5=null:_0x45d17e=null;

}
}var _0x2c980f=_0x45d17e?_0x1c42c3['_soundById'](_0x45d17e):_0x1c42c3['_inactiveSound']();
if(!_0x2c980f)return null;
_0x45d17e&&!_0x1324c5&&(_0x1324c5=_0x2c980f['_sprite']||'__default');
if('loaded'!==_0x1c42c3['_state']){
_0x2c980f['_sprite']=_0x1324c5,_0x2c980f['_ended']=!0x1;
var _0x37d494=_0x2c980f['_id'];
return _0x1c42c3['_queue']['push']({
'event':'play','action':function(){
_0x1c42c3['play'](_0x37d494);

}
}),_0x37d494;

}if(_0x45d17e&&!_0x2c980f['_paused'])return _0x184a0f||_0x1c42c3['_loadQueue']('play'),_0x2c980f['_id'];
_0x1c42c3['_webAudio']&&_0x550aa9['_autoResume']();
var _0x124043=Math['max'](0x0,0x0<_0x2c980f['_seek']?_0x2c980f['_seek']:_0x1c42c3['_sprite'][_0x1324c5][0x0]/0x3e8),_0x1ebeb8=Math['max'](0x0,(_0x1c42c3['_sprite'][_0x1324c5][0x0]+_0x1c42c3['_sprite'][_0x1324c5][0x1])/0x3e8-_0x124043),_0x848c03=0x3e8*_0x1ebeb8/Math['abs'](_0x2c980f['_rate']),_0x3cb871=_0x1c42c3['_sprite'][_0x1324c5][0x0]/0x3e8,_0xf270a5=(_0x1c42c3['_sprite'][_0x1324c5][0x0]+_0x1c42c3['_sprite'][_0x1324c5][0x1])/0x3e8;
_0x2c980f['_sprite']=_0x1324c5,_0x2c980f['_ended']=!0x1;
var _0x474980=function(){
_0x2c980f['_paused']=!0x1,_0x2c980f['_seek']=_0x124043,_0x2c980f['_start']=_0x3cb871,_0x2c980f['_stop']=_0xf270a5,_0x2c980f['_loop']=!(!_0x2c980f['_loop']&&!_0x1c42c3['_sprite'][_0x1324c5][0x2]);

};
if(_0x124043>=_0xf270a5)_0x1c42c3['_ended'](_0x2c980f);
else{
var _0x1dd7c5=_0x2c980f['_node'];
if(_0x1c42c3['_webAudio'])_0x45d17e=function(){
_0x1c42c3['_playLock']=!0x1,_0x474980(),_0x1c42c3['_refreshBuffer'](_0x2c980f),_0x1dd7c5['gain']['setValueAtTime'](_0x2c980f['_muted']||_0x1c42c3['_muted']?0x0:_0x2c980f['_volume'],_0x550aa9['ctx']['currentTime']),_0x2c980f['_playStart']=_0x550aa9['ctx']['currentTime'],'undefined'===typeof _0x1dd7c5['bufferSource']['start']?_0x2c980f['_loop']?_0x1dd7c5['bufferSource']['noteGrainOn'](0x0,_0x124043,0x15180):_0x1dd7c5['bufferSource']['noteGrainOn'](0x0,_0x124043,_0x1ebeb8):_0x2c980f['_loop']?_0x1dd7c5['bufferSource']['start'](0x0,_0x124043,0x15180):_0x1dd7c5['bufferSource']['start'](0x0,_0x124043,_0x1ebeb8),Infinity!==_0x848c03&&(_0x1c42c3['_endTimers'][_0x2c980f['_id']]=setTimeout(_0x1c42c3['_ended']['bind'](_0x1c42c3,_0x2c980f),_0x848c03)),_0x184a0f||setTimeout(function(){
_0x1c42c3['_emit']('play',_0x2c980f['_id']),_0x1c42c3['_loadQueue']();

},0x0);

},'running'===_0x550aa9['state']&&'interrupted'!==_0x550aa9['ctx']['state']?_0x45d17e():(_0x1c42c3['_playLock']=!0x0,_0x1c42c3['once']('resume',_0x45d17e),_0x1c42c3['_clearTimer'](_0x2c980f['_id']));
else{
var _0x453ee9=function(){
_0x1dd7c5['currentTime']=_0x124043,_0x1dd7c5['muted']=_0x2c980f['_muted']||_0x1c42c3['_muted']||_0x550aa9['_muted']||_0x1dd7c5['muted'],_0x1dd7c5['volume']=_0x2c980f['_volume']*_0x550aa9['volume'](),_0x1dd7c5['playbackRate']=_0x2c980f['_rate'];
try{
var _0x5b9fca=_0x1dd7c5['play']();
_0x5b9fca&&'undefined'!==typeof Promise&&(_0x5b9fca instanceof Promise||'function'===typeof _0x5b9fca['then'])?(_0x1c42c3['_playLock']=!0x0,_0x474980(),_0x5b9fca['then'](function(){
_0x1c42c3['_playLock']=!0x1,_0x1dd7c5['_unlocked']=!0x0,_0x184a0f||(_0x1c42c3['_emit']('play',_0x2c980f['_id']),_0x1c42c3['_loadQueue']());

})['catch'](function(){
_0x1c42c3['_playLock']=!0x1,_0x1c42c3['_emit']('playerror',_0x2c980f['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x2c980f['_ended']=!0x0,_0x2c980f['_paused']=!0x0;

})):_0x184a0f||(_0x1c42c3['_playLock']=!0x1,_0x474980(),_0x1c42c3['_emit']('play',_0x2c980f['_id']),_0x1c42c3['_loadQueue']()),_0x1dd7c5['playbackRate']=_0x2c980f['_rate'],_0x1dd7c5['paused']?_0x1c42c3['_emit']('playerror',_0x2c980f['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x1324c5||_0x2c980f['_loop']?_0x1c42c3['_endTimers'][_0x2c980f['_id']]=setTimeout(_0x1c42c3['_ended']['bind'](_0x1c42c3,_0x2c980f),_0x848c03):(_0x1c42c3['_endTimers'][_0x2c980f['_id']]=function(){
_0x1c42c3['_ended'](_0x2c980f),_0x1dd7c5['removeEventListener']('ended',_0x1c42c3['_endTimers'][_0x2c980f['_id']],!0x1);

},_0x1dd7c5['addEventListener']('ended',_0x1c42c3['_endTimers'][_0x2c980f['_id']],!0x1));

}catch(_0x4fce39){
_0x1c42c3['_emit']('playerror',_0x2c980f['_id'],_0x4fce39);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x1dd7c5['src']&&(_0x1dd7c5['src']=_0x1c42c3['_src'],_0x1dd7c5['load']()),_0x45d17e=window&&window['ejecta']||!_0x1dd7c5['readyState']&&_0x550aa9['_navigator']['isCocoonJS'];
if(0x3<=_0x1dd7c5['readyState']||_0x45d17e)_0x453ee9();
else{
_0x1c42c3['_playLock']=!0x0;
var _0x5e3546=function(){
_0x453ee9(),_0x1dd7c5['removeEventListener'](_0x550aa9['_canPlayEvent'],_0x5e3546,!0x1);

};
_0x1dd7c5['addEventListener'](_0x550aa9['_canPlayEvent'],_0x5e3546,!0x1),_0x1c42c3['_clearTimer'](_0x2c980f['_id']);

}
}return _0x2c980f['_id'];

}
},'pause':function(_0x558aeb,_0x499f3f){
var _0x14eae9=this;
if('loaded'!==_0x14eae9['_state']||_0x14eae9['_playLock'])return _0x14eae9['_queue']['push']({
'event':'pause','action':function(){
_0x14eae9['pause'](_0x558aeb);

}
}),_0x14eae9;
for(var _0x2b3ced=_0x14eae9['_getSoundIds'](_0x558aeb),_0x420cf8=0x0;
_0x420cf8<_0x2b3ced['length'];
_0x420cf8++){
_0x14eae9['_clearTimer'](_0x2b3ced[_0x420cf8]);
var _0x4d1220=_0x14eae9['_soundById'](_0x2b3ced[_0x420cf8]);
if(_0x4d1220&&!_0x4d1220['_paused']&&(_0x4d1220['_seek']=_0x14eae9['seek'](_0x2b3ced[_0x420cf8]),_0x4d1220['_rateSeek']=0x0,_0x4d1220['_paused']=!0x0,_0x14eae9['_stopFade'](_0x2b3ced[_0x420cf8]),_0x4d1220['_node'])){
if(_0x14eae9['_webAudio']){
if(!_0x4d1220['_node']['bufferSource'])continue;
'undefined'===typeof _0x4d1220['_node']['bufferSource']['stop']?_0x4d1220['_node']['bufferSource']['noteOff'](0x0):_0x4d1220['_node']['bufferSource']['stop'](0x0),_0x14eae9['_cleanBuffer'](_0x4d1220['_node']);

}else(!isNaN(_0x4d1220['_node']['duration'])||Infinity===_0x4d1220['_node']['duration'])&&_0x4d1220['_node']['pause']();

}_0x499f3f||_0x14eae9['_emit']('pause',_0x4d1220?_0x4d1220['_id']:null);

}return _0x14eae9;

},'stop':function(_0x57cad5,_0x1c557b){
var _0x3abe89=this;
if('loaded'!==_0x3abe89['_state']||_0x3abe89['_playLock'])return _0x3abe89['_queue']['push']({
'event':'stop','action':function(){
_0x3abe89['stop'](_0x57cad5);

}
}),_0x3abe89;
for(var _0x4584ab=_0x3abe89['_getSoundIds'](_0x57cad5),_0xf4caf6=0x0;
_0xf4caf6<_0x4584ab['length'];
_0xf4caf6++){
_0x3abe89['_clearTimer'](_0x4584ab[_0xf4caf6]);
var _0x41556e=_0x3abe89['_soundById'](_0x4584ab[_0xf4caf6]);
if(_0x41556e){
_0x41556e['_seek']=_0x41556e['_start']||0x0,_0x41556e['_rateSeek']=0x0,_0x41556e['_paused']=!0x0,_0x41556e['_ended']=!0x0,_0x3abe89['_stopFade'](_0x4584ab[_0xf4caf6]);
if(_0x41556e['_node']){
if(_0x3abe89['_webAudio'])_0x41556e['_node']['bufferSource']&&('undefined'===typeof _0x41556e['_node']['bufferSource']['stop']?_0x41556e['_node']['bufferSource']['noteOff'](0x0):_0x41556e['_node']['bufferSource']['stop'](0x0),_0x3abe89['_cleanBuffer'](_0x41556e['_node']));
else{
if(!isNaN(_0x41556e['_node']['duration'])||Infinity===_0x41556e['_node']['duration'])_0x41556e['_node']['currentTime']=_0x41556e['_start']||0x0,_0x41556e['_node']['pause'](),Infinity===_0x41556e['_node']['duration']&&_0x3abe89['_clearSound'](_0x41556e['_node']);

}
}_0x1c557b||_0x3abe89['_emit']('stop',_0x41556e['_id']);

}
}return _0x3abe89;

},'mute':function(_0x41ec79,_0x1b6c4f){
var _0x9368d7=this;
if('loaded'!==_0x9368d7['_state']||_0x9368d7['_playLock'])return _0x9368d7['_queue']['push']({
'event':'mute','action':function(){
_0x9368d7['mute'](_0x41ec79,_0x1b6c4f);

}
}),_0x9368d7;
if('undefined'===typeof _0x1b6c4f){
if('boolean'===typeof _0x41ec79)_0x9368d7['_muted']=_0x41ec79;
else return _0x9368d7['_muted'];

}for(var _0x4e1cf8=_0x9368d7['_getSoundIds'](_0x1b6c4f),_0x550f72=0x0;
_0x550f72<_0x4e1cf8['length'];
_0x550f72++){
var _0x383184=_0x9368d7['_soundById'](_0x4e1cf8[_0x550f72]);
_0x383184&&(_0x383184['_muted']=_0x41ec79,_0x383184['_interval']&&_0x9368d7['_stopFade'](_0x383184['_id']),_0x9368d7['_webAudio']&&_0x383184['_node']?_0x383184['_node']['gain']['setValueAtTime'](_0x41ec79?0x0:_0x383184['_volume'],_0x550aa9['ctx']['currentTime']):_0x383184['_node']&&(_0x383184['_node']['muted']=_0x550aa9['_muted']?!0x0:_0x41ec79),_0x9368d7['_emit']('mute',_0x383184['_id']));

}return _0x9368d7;

},'volume':function(){
var _0x2e0b77=this,_0x4da602=arguments,_0x2e03cf,_0x3ea996;
if(0x0===_0x4da602['length'])return _0x2e0b77['_volume'];
0x1===_0x4da602['length']||0x2===_0x4da602['length']&&'undefined'===typeof _0x4da602[0x1]?0x0<=_0x2e0b77['_getSoundIds']()['indexOf'](_0x4da602[0x0])?_0x3ea996=parseInt(_0x4da602[0x0],0xa):_0x2e03cf=parseFloat(_0x4da602[0x0]):0x2<=_0x4da602['length']&&(_0x2e03cf=parseFloat(_0x4da602[0x0]),_0x3ea996=parseInt(_0x4da602[0x1],0xa));
var _0x3e3ebc;
if('undefined'!==typeof _0x2e03cf&&0x0<=_0x2e03cf&&0x1>=_0x2e03cf){
if('loaded'!==_0x2e0b77['_state']||_0x2e0b77['_playLock'])return _0x2e0b77['_queue']['push']({
'event':'volume','action':function(){
_0x2e0b77['volume']['apply'](_0x2e0b77,_0x4da602);

}
}),_0x2e0b77;
'undefined'===typeof _0x3ea996&&(_0x2e0b77['_volume']=_0x2e03cf),_0x3ea996=_0x2e0b77['_getSoundIds'](_0x3ea996);
for(var _0xad3b5e=0x0;
_0xad3b5e<_0x3ea996['length'];
_0xad3b5e++)if(_0x3e3ebc=_0x2e0b77['_soundById'](_0x3ea996[_0xad3b5e]))_0x3e3ebc['_volume']=_0x2e03cf,_0x4da602[0x2]||_0x2e0b77['_stopFade'](_0x3ea996[_0xad3b5e]),_0x2e0b77['_webAudio']&&_0x3e3ebc['_node']&&!_0x3e3ebc['_muted']?_0x3e3ebc['_node']['gain']['setValueAtTime'](_0x2e03cf,_0x550aa9['ctx']['currentTime']):_0x3e3ebc['_node']&&!_0x3e3ebc['_muted']&&(_0x3e3ebc['_node']['volume']=_0x2e03cf*_0x550aa9['volume']()),_0x2e0b77['_emit']('volume',_0x3e3ebc['_id']);

}else return(_0x3e3ebc=_0x3ea996?_0x2e0b77['_soundById'](_0x3ea996):_0x2e0b77['_sounds'][0x0])?_0x3e3ebc['_volume']:0x0;
return _0x2e0b77;

},'fade':function(_0x32b63b,_0x11571d,_0x1399b3,_0x26f6d0){
var _0x254502=this;
if('loaded'!==_0x254502['_state']||_0x254502['_playLock'])return _0x254502['_queue']['push']({
'event':'fade','action':function(){
_0x254502['fade'](_0x32b63b,_0x11571d,_0x1399b3,_0x26f6d0);

}
}),_0x254502;
_0x32b63b=Math['min'](Math['max'](0x0,parseFloat(_0x32b63b)),0x1),_0x11571d=Math['min'](Math['max'](0x0,parseFloat(_0x11571d)),0x1),_0x1399b3=parseFloat(_0x1399b3),_0x254502['volume'](_0x32b63b,_0x26f6d0);
for(var _0x527891=_0x254502['_getSoundIds'](_0x26f6d0),_0x190ec3=0x0;
_0x190ec3<_0x527891['length'];
_0x190ec3++){
var _0x42e2eb=_0x254502['_soundById'](_0x527891[_0x190ec3]);
if(_0x42e2eb){
_0x26f6d0||_0x254502['_stopFade'](_0x527891[_0x190ec3]);
if(_0x254502['_webAudio']&&!_0x42e2eb['_muted']){
var _0x3791ad=_0x550aa9['ctx']['currentTime'],_0x47c2dd=_0x3791ad+_0x1399b3/0x3e8;
_0x42e2eb['_volume']=_0x32b63b,_0x42e2eb['_node']['gain']['setValueAtTime'](_0x32b63b,_0x3791ad),_0x42e2eb['_node']['gain']['linearRampToValueAtTime'](_0x11571d,_0x47c2dd);

}_0x254502['_startFadeInterval'](_0x42e2eb,_0x32b63b,_0x11571d,_0x1399b3,_0x527891[_0x190ec3],'undefined'===typeof _0x26f6d0);

}
}return _0x254502;

},'_startFadeInterval':function(_0x19e7d4,_0x5ddc65,_0x6ce8ac,_0x2ae984,_0x531fdf,_0x4631a5){
var _0x2530e4=this,_0x409aca=_0x5ddc65,_0x5c7d58=_0x6ce8ac-_0x5ddc65;
_0x531fdf=Math['abs'](_0x5c7d58/0.01),_0x531fdf=Math['max'](0x4,0x0<_0x531fdf?_0x2ae984/_0x531fdf:_0x2ae984);
var _0x141fc6=Date['now']();
_0x19e7d4['_fadeTo']=_0x6ce8ac,_0x19e7d4['_interval']=setInterval(function(){
var _0x525821=(Date['now']()-_0x141fc6)/_0x2ae984;
_0x141fc6=Date['now'](),_0x409aca+=_0x5c7d58*_0x525821,_0x409aca=0x0>_0x5c7d58?Math['max'](_0x6ce8ac,_0x409aca):Math['min'](_0x6ce8ac,_0x409aca),_0x409aca=Math['round'](0x64*_0x409aca)/0x64,_0x2530e4['_webAudio']?_0x19e7d4['_volume']=_0x409aca:_0x2530e4['volume'](_0x409aca,_0x19e7d4['_id'],!0x0),_0x4631a5&&(_0x2530e4['_volume']=_0x409aca);
if(_0x6ce8ac<_0x5ddc65&&_0x409aca<=_0x6ce8ac||_0x6ce8ac>_0x5ddc65&&_0x409aca>=_0x6ce8ac)clearInterval(_0x19e7d4['_interval']),_0x19e7d4['_interval']=null,_0x19e7d4['_fadeTo']=null,_0x2530e4['volume'](_0x6ce8ac,_0x19e7d4['_id']),_0x2530e4['_emit']('fade',_0x19e7d4['_id']);

},_0x531fdf);

},'_stopFade':function(_0x9b5814){
var _0x2ea53d=this['_soundById'](_0x9b5814);
return _0x2ea53d&&_0x2ea53d['_interval']&&(this['_webAudio']&&_0x2ea53d['_node']['gain']['cancelScheduledValues'](_0x550aa9['ctx']['currentTime']),clearInterval(_0x2ea53d['_interval']),_0x2ea53d['_interval']=null,this['volume'](_0x2ea53d['_fadeTo'],_0x9b5814),_0x2ea53d['_fadeTo']=null,this['_emit']('fade',_0x9b5814)),this;

},'loop':function(){
var _0x1c37df=arguments,_0x373f22,_0xa72d18;
if(0x0===_0x1c37df['length'])return this['_loop'];
if(0x1===_0x1c37df['length']){
if('boolean'===typeof _0x1c37df[0x0])this['_loop']=_0x373f22=_0x1c37df[0x0];
else return(_0x1c37df=this['_soundById'](parseInt(_0x1c37df[0x0],0xa)))?_0x1c37df['_loop']:!0x1;

}else 0x2===_0x1c37df['length']&&(_0x373f22=_0x1c37df[0x0],_0xa72d18=parseInt(_0x1c37df[0x1],0xa));
_0xa72d18=this['_getSoundIds'](_0xa72d18);
for(var _0x100cf3=0x0;
_0x100cf3<_0xa72d18['length'];
_0x100cf3++)if(_0x1c37df=this['_soundById'](_0xa72d18[_0x100cf3])){
if(_0x1c37df['_loop']=_0x373f22,this['_webAudio']&&_0x1c37df['_node']&&_0x1c37df['_node']['bufferSource']&&(_0x1c37df['_node']['bufferSource']['loop']=_0x373f22))_0x1c37df['_node']['bufferSource']['loopStart']=_0x1c37df['_start']||0x0,_0x1c37df['_node']['bufferSource']['loopEnd']=_0x1c37df['_stop'];

}return this;

},'rate':function(){
var _0x2f75fa=this,_0x278ff7=arguments,_0x14ff1a,_0x4f296c;
0x0===_0x278ff7['length']?_0x4f296c=_0x2f75fa['_sounds'][0x0]['_id']:0x1===_0x278ff7['length']?0x0<=_0x2f75fa['_getSoundIds']()['indexOf'](_0x278ff7[0x0])?_0x4f296c=parseInt(_0x278ff7[0x0],0xa):_0x14ff1a=parseFloat(_0x278ff7[0x0]):0x2===_0x278ff7['length']&&(_0x14ff1a=parseFloat(_0x278ff7[0x0]),_0x4f296c=parseInt(_0x278ff7[0x1],0xa));
var _0x3b5546;
if('number'===typeof _0x14ff1a){
if('loaded'!==_0x2f75fa['_state']||_0x2f75fa['_playLock'])return _0x2f75fa['_queue']['push']({
'event':'rate','action':function(){
_0x2f75fa['rate']['apply'](_0x2f75fa,_0x278ff7);

}
}),_0x2f75fa;
'undefined'===typeof _0x4f296c&&(_0x2f75fa['_rate']=_0x14ff1a),_0x4f296c=_0x2f75fa['_getSoundIds'](_0x4f296c);
for(var _0x1ae955=0x0;
_0x1ae955<_0x4f296c['length'];
_0x1ae955++)if(_0x3b5546=_0x2f75fa['_soundById'](_0x4f296c[_0x1ae955])){
_0x2f75fa['playing'](_0x4f296c[_0x1ae955])&&(_0x3b5546['_rateSeek']=_0x2f75fa['seek'](_0x4f296c[_0x1ae955]),_0x3b5546['_playStart']=_0x2f75fa['_webAudio']?_0x550aa9['ctx']['currentTime']:_0x3b5546['_playStart']),_0x3b5546['_rate']=_0x14ff1a,_0x2f75fa['_webAudio']&&_0x3b5546['_node']&&_0x3b5546['_node']['bufferSource']?_0x3b5546['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x14ff1a,_0x550aa9['ctx']['currentTime']):_0x3b5546['_node']&&(_0x3b5546['_node']['playbackRate']=_0x14ff1a);
var _0x1a4408=_0x2f75fa['seek'](_0x4f296c[_0x1ae955]),_0x1a4408=0x3e8*((_0x2f75fa['_sprite'][_0x3b5546['_sprite']][0x0]+_0x2f75fa['_sprite'][_0x3b5546['_sprite']][0x1])/0x3e8-_0x1a4408)/Math['abs'](_0x3b5546['_rate']);
if(_0x2f75fa['_endTimers'][_0x4f296c[_0x1ae955]]||!_0x3b5546['_paused'])_0x2f75fa['_clearTimer'](_0x4f296c[_0x1ae955]),_0x2f75fa['_endTimers'][_0x4f296c[_0x1ae955]]=setTimeout(_0x2f75fa['_ended']['bind'](_0x2f75fa,_0x3b5546),_0x1a4408);
_0x2f75fa['_emit']('rate',_0x3b5546['_id']);

}
}else return(_0x3b5546=_0x2f75fa['_soundById'](_0x4f296c))?_0x3b5546['_rate']:_0x2f75fa['_rate'];
return _0x2f75fa;

},'seek':function(){
var _0x5978ba=this,_0x5ed75e=arguments,_0x48057a,_0x32b8d5;
0x0===_0x5ed75e['length']?_0x32b8d5=_0x5978ba['_sounds'][0x0]['_id']:0x1===_0x5ed75e['length']?0x0<=_0x5978ba['_getSoundIds']()['indexOf'](_0x5ed75e[0x0])?_0x32b8d5=parseInt(_0x5ed75e[0x0],0xa):_0x5978ba['_sounds']['length']&&(_0x32b8d5=_0x5978ba['_sounds'][0x0]['_id'],_0x48057a=parseFloat(_0x5ed75e[0x0])):0x2===_0x5ed75e['length']&&(_0x48057a=parseFloat(_0x5ed75e[0x0]),_0x32b8d5=parseInt(_0x5ed75e[0x1],0xa));
if('undefined'===typeof _0x32b8d5)return _0x5978ba;
if('loaded'!==_0x5978ba['_state']||_0x5978ba['_playLock'])return _0x5978ba['_queue']['push']({
'event':'seek','action':function(){
_0x5978ba['seek']['apply'](_0x5978ba,_0x5ed75e);

}
}),_0x5978ba;
var _0x475b38=_0x5978ba['_soundById'](_0x32b8d5);
if(_0x475b38){
if('number'===typeof _0x48057a&&0x0<=_0x48057a){
var _0x1804c1=_0x5978ba['playing'](_0x32b8d5);
_0x1804c1&&_0x5978ba['pause'](_0x32b8d5,!0x0),_0x475b38['_seek']=_0x48057a,_0x475b38['_ended']=!0x1,_0x5978ba['_clearTimer'](_0x32b8d5),!_0x5978ba['_webAudio']&&_0x475b38['_node']&&!isNaN(_0x475b38['_node']['duration'])&&(_0x475b38['_node']['currentTime']=_0x48057a);
var _0x416667=function(){
_0x5978ba['_emit']('seek',_0x32b8d5),_0x1804c1&&_0x5978ba['play'](_0x32b8d5,!0x0);

};
if(_0x1804c1&&!_0x5978ba['_webAudio']){
var _0x140862=function(){
_0x5978ba['_playLock']?setTimeout(_0x140862,0x0):_0x416667();

};
setTimeout(_0x140862,0x0);

}else _0x416667();

}else return _0x5978ba['_webAudio']?(_0x48057a=_0x5978ba['playing'](_0x32b8d5)?_0x550aa9['ctx']['currentTime']-_0x475b38['_playStart']:0x0,_0x475b38['_seek']+((_0x475b38['_rateSeek']?_0x475b38['_rateSeek']-_0x475b38['_seek']:0x0)+_0x48057a*Math['abs'](_0x475b38['_rate']))):_0x475b38['_node']['currentTime'];

}return _0x5978ba;

},'playing':function(_0x2100f4){
if('number'===typeof _0x2100f4)return(_0x2100f4=this['_soundById'](_0x2100f4))?!_0x2100f4['_paused']:!0x1;
for(_0x2100f4=0x0;
_0x2100f4<this['_sounds']['length'];
_0x2100f4++)if(!this['_sounds'][_0x2100f4]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x5d535a){
var _0x66caf1=this['_duration'];
return(_0x5d535a=this['_soundById'](_0x5d535a))&&(_0x66caf1=this['_sprite'][_0x5d535a['_sprite']][0x1]/0x3e8),_0x66caf1;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x44a70e=this['_sounds'],_0xc36c9b=0x0;
_0xc36c9b<_0x44a70e['length'];
_0xc36c9b++)_0x44a70e[_0xc36c9b]['_paused']||this['stop'](_0x44a70e[_0xc36c9b]['_id']),this['_webAudio']||(this['_clearSound'](_0x44a70e[_0xc36c9b]['_node']),_0x44a70e[_0xc36c9b]['_node']['removeEventListener']('error',_0x44a70e[_0xc36c9b]['_errorFn'],!0x1),_0x44a70e[_0xc36c9b]['_node']['removeEventListener'](_0x550aa9['_canPlayEvent'],_0x44a70e[_0xc36c9b]['_loadFn'],!0x1),_0x550aa9['_releaseHtml5Audio'](_0x44a70e[_0xc36c9b]['_node'])),delete _0x44a70e[_0xc36c9b]['_node'],this['_clearTimer'](_0x44a70e[_0xc36c9b]['_id']);
_0xc36c9b=_0x550aa9['_howls']['indexOf'](this),0x0<=_0xc36c9b&&_0x550aa9['_howls']['splice'](_0xc36c9b,0x1),_0x44a70e=!0x0;
for(_0xc36c9b=0x0;
_0xc36c9b<_0x550aa9['_howls']['length'];
_0xc36c9b++)if(_0x550aa9['_howls'][_0xc36c9b]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x550aa9['_howls'][_0xc36c9b]['_src'])){
_0x44a70e=!0x1;
break;

}return _0x3f41e0&&_0x44a70e&&delete _0x3f41e0[this['_src']],_0x550aa9['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x3080d2,_0x132b2a,_0x112098,_0x1533f4){
return _0x3080d2=this['_on'+_0x3080d2],'function'===typeof _0x132b2a&&_0x3080d2['push'](_0x1533f4?{
'id':_0x112098,'fn':_0x132b2a,'once':_0x1533f4
}:{
'id':_0x112098,'fn':_0x132b2a
}),this;

},'off':function(_0x5e1f42,_0x309ee3,_0x4f84b2){
var _0x3dbbff=this['_on'+_0x5e1f42],_0x3c06b2=0x0;
'number'===typeof _0x309ee3&&(_0x4f84b2=_0x309ee3,_0x309ee3=null);
if(_0x309ee3||_0x4f84b2)for(_0x3c06b2=0x0;
_0x3c06b2<_0x3dbbff['length'];
_0x3c06b2++){
if(_0x5e1f42=_0x4f84b2===_0x3dbbff[_0x3c06b2]['id'],_0x309ee3===_0x3dbbff[_0x3c06b2]['fn']&&_0x5e1f42||!_0x309ee3&&_0x5e1f42){
_0x3dbbff['splice'](_0x3c06b2,0x1);
break;

}
}else{
if(_0x5e1f42)this['_on'+_0x5e1f42]=[];
else{
_0x309ee3=Object['keys'](this);
for(_0x3c06b2=0x0;
_0x3c06b2<_0x309ee3['length'];
_0x3c06b2++)0x0===_0x309ee3[_0x3c06b2]['indexOf']('_on')&&Array['isArray'](this[_0x309ee3[_0x3c06b2]])&&(this[_0x309ee3[_0x3c06b2]]=[]);

}
}return this;

},'once':function(_0xa02a2b,_0x19ea85,_0x592575){
return this['on'](_0xa02a2b,_0x19ea85,_0x592575,0x1),this;

},'_emit':function(_0x481189,_0x496428,_0x389eb5){
for(var _0x4722e4=this['_on'+_0x481189],_0x2cf96b=_0x4722e4['length']-0x1;
0x0<=_0x2cf96b;
_0x2cf96b--)if(!_0x4722e4[_0x2cf96b]['id']||_0x4722e4[_0x2cf96b]['id']===_0x496428||'load'===_0x481189)setTimeout(function(_0x54c055){
_0x54c055['call'](this,_0x496428,_0x389eb5);

}['bind'](this,_0x4722e4[_0x2cf96b]['fn']),0x0),_0x4722e4[_0x2cf96b]['once']&&this['off'](_0x481189,_0x4722e4[_0x2cf96b]['fn'],_0x4722e4[_0x2cf96b]['id']);
return this['_loadQueue'](_0x481189),this;

},'_loadQueue':function(_0x205759){
if(0x0<this['_queue']['length']){
var _0x4666c4=this['_queue'][0x0];
_0x4666c4['event']===_0x205759&&(this['_queue']['shift'](),this['_loadQueue']()),_0x205759||_0x4666c4['action']();

}return this;

},'_ended':function(_0x714058){
var _0x343bb3=_0x714058['_sprite'];
if(!this['_webAudio']&&_0x714058['_node']&&!_0x714058['_node']['paused']&&!_0x714058['_node']['ended']&&_0x714058['_node']['currentTime']<_0x714058['_stop'])return setTimeout(this['_ended']['bind'](this,_0x714058),0x64),this;
_0x343bb3=!(!_0x714058['_loop']&&!this['_sprite'][_0x343bb3][0x2]),this['_emit']('end',_0x714058['_id']),!this['_webAudio']&&_0x343bb3&&this['stop'](_0x714058['_id'],!0x0)['play'](_0x714058['_id']);
if(this['_webAudio']&&_0x343bb3){
this['_emit']('play',_0x714058['_id']),_0x714058['_seek']=_0x714058['_start']||0x0,_0x714058['_rateSeek']=0x0,_0x714058['_playStart']=_0x550aa9['ctx']['currentTime'];
var _0x53ed46=0x3e8*(_0x714058['_stop']-_0x714058['_start'])/Math['abs'](_0x714058['_rate']);
this['_endTimers'][_0x714058['_id']]=setTimeout(this['_ended']['bind'](this,_0x714058),_0x53ed46);

}return this['_webAudio']&&!_0x343bb3&&(_0x714058['_paused']=!0x0,_0x714058['_ended']=!0x0,_0x714058['_seek']=_0x714058['_start']||0x0,_0x714058['_rateSeek']=0x0,this['_clearTimer'](_0x714058['_id']),this['_cleanBuffer'](_0x714058['_node']),_0x550aa9['_autoSuspend']()),!this['_webAudio']&&!_0x343bb3&&this['stop'](_0x714058['_id'],!0x0),this;

},'_clearTimer':function(_0x4398fe){
if(this['_endTimers'][_0x4398fe]){
if('function'!==typeof this['_endTimers'][_0x4398fe])clearTimeout(this['_endTimers'][_0x4398fe]);
else{
var _0x17fc9c=this['_soundById'](_0x4398fe);
_0x17fc9c&&_0x17fc9c['_node']&&_0x17fc9c['_node']['removeEventListener']('ended',this['_endTimers'][_0x4398fe],!0x1);

}delete this['_endTimers'][_0x4398fe];

}return this;

},'_soundById':function(_0x335f29){
for(var _0x3e152f=0x0;
_0x3e152f<this['_sounds']['length'];
_0x3e152f++)if(_0x335f29===this['_sounds'][_0x3e152f]['_id'])return this['_sounds'][_0x3e152f];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x3d7ae4=0x0;
_0x3d7ae4<this['_sounds']['length'];
_0x3d7ae4++)if(this['_sounds'][_0x3d7ae4]['_ended'])return this['_sounds'][_0x3d7ae4]['reset']();
return new _0x24e523(this);

},'_drain':function(){
var _0x414c47=this['_pool'],_0x26e782=0x0,_0x242de8=0x0;
if(!(this['_sounds']['length']<_0x414c47)){
for(_0x242de8=0x0;
_0x242de8<this['_sounds']['length'];
_0x242de8++)this['_sounds'][_0x242de8]['_ended']&&_0x26e782++;
for(_0x242de8=this['_sounds']['length']-0x1;
0x0<=_0x242de8&&!(_0x26e782<=_0x414c47);
_0x242de8--)this['_sounds'][_0x242de8]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x242de8]['_node']&&this['_sounds'][_0x242de8]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x242de8,0x1),_0x26e782--);

}
},'_getSoundIds':function(_0x3c65d5){
if('undefined'===typeof _0x3c65d5){
_0x3c65d5=[];
for(var _0x35229d=0x0;
_0x35229d<this['_sounds']['length'];
_0x35229d++)_0x3c65d5['push'](this['_sounds'][_0x35229d]['_id']);
return _0x3c65d5;

}return[_0x3c65d5];

},'_refreshBuffer':function(_0xb45ab){
_0xb45ab['_node']['bufferSource']=_0x550aa9['ctx']['createBufferSource'](),_0xb45ab['_node']['bufferSource']['buffer']=_0x3f41e0[this['_src']],_0xb45ab['_panner']?_0xb45ab['_node']['bufferSource']['connect'](_0xb45ab['_panner']):_0xb45ab['_node']['bufferSource']['connect'](_0xb45ab['_node']);
if(_0xb45ab['_node']['bufferSource']['loop']=_0xb45ab['_loop'])_0xb45ab['_node']['bufferSource']['loopStart']=_0xb45ab['_start']||0x0,_0xb45ab['_node']['bufferSource']['loopEnd']=_0xb45ab['_stop']||0x0;
return _0xb45ab['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0xb45ab['_rate'],_0x550aa9['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x102dd4){
var _0x79b451=_0x550aa9['_navigator']&&0x0<=_0x550aa9['_navigator']['vendor']['indexOf']('Apple');
if(_0x550aa9['_scratchBuffer']&&_0x102dd4['bufferSource']&&(_0x102dd4['bufferSource']['onended']=null,_0x102dd4['bufferSource']['disconnect'](0x0),_0x79b451))try{
_0x102dd4['bufferSource']['buffer']=_0x550aa9['_scratchBuffer'];

}catch(_0x33c0b9){

}return _0x102dd4['bufferSource']=null,this;

},'_clearSound':function(_0x32cfa1){
/MSIE |Trident\//['test'](_0x550aa9['_navigator']&&_0x550aa9['_navigator']['userAgent'])||(_0x32cfa1['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x24e523=function(_0x5c9690){
this['_parent']=_0x5c9690,this['init']();

};
_0x24e523['prototype']={
'init':function(){
var _0x434fba=this['_parent'];
return this['_muted']=_0x434fba['_muted'],this['_loop']=_0x434fba['_loop'],this['_volume']=_0x434fba['_volume'],this['_rate']=_0x434fba['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x550aa9['_counter'],_0x434fba['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x16a872=this['_parent'],_0x2cc6e4=_0x550aa9['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x16a872['_webAudio']?(this['_node']='undefined'===typeof _0x550aa9['ctx']['createGain']?_0x550aa9['ctx']['createGainNode']():_0x550aa9['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x2cc6e4,_0x550aa9['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x550aa9['masterGain'])):_0x550aa9['noAudio']||(this['_node']=_0x550aa9['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x550aa9['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x16a872['_src'],this['_node']['preload']=!0x0===_0x16a872['_preload']?'auto':_0x16a872['_preload'],this['_node']['volume']=_0x2cc6e4*_0x550aa9['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x3dc8d0=this['_parent'];
return this['_muted']=_0x3dc8d0['_muted'],this['_loop']=_0x3dc8d0['_loop'],this['_volume']=_0x3dc8d0['_volume'],this['_rate']=_0x3dc8d0['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x550aa9['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0xe4e2f0=this['_parent'];
_0xe4e2f0['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0xe4e2f0['_sprite'])['length']&&(_0xe4e2f0['_sprite']={
'__default':[0x0,0x3e8*_0xe4e2f0['_duration']]
}),'loaded'!==_0xe4e2f0['_state']&&(_0xe4e2f0['_state']='loaded',_0xe4e2f0['_emit']('load'),_0xe4e2f0['_loadQueue']()),this['_node']['removeEventListener'](_0x550aa9['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x3f41e0={

},_0x138a4d=function(_0x490504,_0x117a2c){
var _0x2b1522=function(){
_0x117a2c['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x14a2e6=function(_0x16921b){
_0x16921b&&0x0<_0x117a2c['_sounds']['length']?(_0x3f41e0[_0x117a2c['_src']]=_0x16921b,_0x421f74(_0x117a2c,_0x16921b)):_0x2b1522();

};
'undefined'!==typeof Promise&&0x1===_0x550aa9['ctx']['decodeAudioData']['length']?_0x550aa9['ctx']['decodeAudioData'](_0x490504)['then'](_0x14a2e6)['catch'](_0x2b1522):_0x550aa9['ctx']['decodeAudioData'](_0x490504,_0x14a2e6,_0x2b1522);

},_0x421f74=function(_0x343015,_0x13792f){
_0x13792f&&!_0x343015['_duration']&&(_0x343015['_duration']=_0x13792f['duration']),0x0===Object['keys'](_0x343015['_sprite'])['length']&&(_0x343015['_sprite']={
'__default':[0x0,0x3e8*_0x343015['_duration']]
}),'loaded'!==_0x343015['_state']&&(_0x343015['_state']='loaded',_0x343015['_emit']('load'),_0x343015['_loadQueue']());

},_0x271005=function(){
if(_0x550aa9['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x550aa9['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x550aa9['ctx']=new webkitAudioContext():_0x550aa9['usingWebAudio']=!0x1;

}catch(_0x38f3d2){
_0x550aa9['usingWebAudio']=!0x1;

}_0x550aa9['ctx']||(_0x550aa9['usingWebAudio']=!0x1);
var _0x552fda=/iP(hone|od|ad)/['test'](_0x550aa9['_navigator']&&_0x550aa9['_navigator']['platform']),_0x4231c2=_0x550aa9['_navigator']&&_0x550aa9['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x4231c2=_0x4231c2?parseInt(_0x4231c2[0x1],0xa):null;
_0x552fda&&_0x4231c2&&0x9>_0x4231c2&&(_0x552fda=/safari/['test'](_0x550aa9['_navigator']&&_0x550aa9['_navigator']['userAgent']['toLowerCase']()),_0x550aa9['_navigator']&&!_0x552fda&&(_0x550aa9['usingWebAudio']=!0x1)),_0x550aa9['usingWebAudio']&&(_0x550aa9['masterGain']='undefined'===typeof _0x550aa9['ctx']['createGain']?_0x550aa9['ctx']['createGainNode']():_0x550aa9['ctx']['createGain'](),_0x550aa9['masterGain']['gain']['setValueAtTime'](_0x550aa9['_muted']?0x0:_0x550aa9['_volume'],_0x550aa9['ctx']['currentTime']),_0x550aa9['masterGain']['connect'](_0x550aa9['ctx']['destination'])),_0x550aa9['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x550aa9,'Howl':_0x1ee760
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x550aa9,exports['Howl']=_0x1ee760),'undefined'!==typeof global?(global['HowlerGlobal']=_0x40294b,global['Howler']=_0x550aa9,global['Howl']=_0x1ee760,global['Sound']=_0x24e523):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x40294b,window['Howler']=_0x550aa9,window['Howl']=_0x1ee760,window['Sound']=_0x24e523);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x4eb86b){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x549170=this['_howls']['length']-0x1;
0x0<=_0x549170;
_0x549170--)this['_howls'][_0x549170]['stereo'](_0x4eb86b);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x35bea1,_0x3ae4c9,_0xc1baa1){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x3ae4c9='number'!==typeof _0x3ae4c9?this['_pos'][0x1]:_0x3ae4c9,_0xc1baa1='number'!==typeof _0xc1baa1?this['_pos'][0x2]:_0xc1baa1;
if('number'===typeof _0x35bea1)this['_pos']=[_0x35bea1,_0x3ae4c9,_0xc1baa1],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x15ad18,_0xf2fcc4,_0x4109e7,_0x1e3544,_0x5aa726,_0x2c5c86){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x8bdf07=this['_orientation'];
_0xf2fcc4='number'!==typeof _0xf2fcc4?_0x8bdf07[0x1]:_0xf2fcc4,_0x4109e7='number'!==typeof _0x4109e7?_0x8bdf07[0x2]:_0x4109e7,_0x1e3544='number'!==typeof _0x1e3544?_0x8bdf07[0x3]:_0x1e3544,_0x5aa726='number'!==typeof _0x5aa726?_0x8bdf07[0x4]:_0x5aa726,_0x2c5c86='number'!==typeof _0x2c5c86?_0x8bdf07[0x5]:_0x2c5c86;
if('number'===typeof _0x15ad18)this['_orientation']=[_0x15ad18,_0xf2fcc4,_0x4109e7,_0x1e3544,_0x5aa726,_0x2c5c86],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x15ad18,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0xf2fcc4,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x4109e7,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x1e3544,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x5aa726,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x2c5c86,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x15ad18,_0xf2fcc4,_0x4109e7,_0x1e3544,_0x5aa726,_0x2c5c86);
else return _0x8bdf07;
return this;

};
var _0x5b75c0=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x2a247f){
return this['_orientation']=_0x2a247f['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x2a247f['stereo']||null,this['_pos']=_0x2a247f['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x2a247f['coneInnerAngle']?_0x2a247f['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x2a247f['coneOuterAngle']?_0x2a247f['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x2a247f['coneOuterGain']?_0x2a247f['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x2a247f['distanceModel']?_0x2a247f['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x2a247f['maxDistance']?_0x2a247f['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x2a247f['panningModel']?_0x2a247f['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x2a247f['refDistance']?_0x2a247f['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x2a247f['rolloffFactor']?_0x2a247f['rolloffFactor']:0x1
},this['_onstereo']=_0x2a247f['onstereo']?[{
'fn':_0x2a247f['onstereo']
}]:[],this['_onpos']=_0x2a247f['onpos']?[{
'fn':_0x2a247f['onpos']
}]:[],this['_onorientation']=_0x2a247f['onorientation']?[{
'fn':_0x2a247f['onorientation']
}]:[],_0x5b75c0['call'](this,_0x2a247f);

},Howl['prototype']['stereo']=function(_0x292d15,_0x368fc0){
var _0x4469f9=this;
if(!_0x4469f9['_webAudio'])return _0x4469f9;
if('loaded'!==_0x4469f9['_state'])return _0x4469f9['_queue']['push']({
'event':'stereo','action':function(){
_0x4469f9['stereo'](_0x292d15,_0x368fc0);

}
}),_0x4469f9;
var _0x487524='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x368fc0){
if('number'===typeof _0x292d15)_0x4469f9['_stereo']=_0x292d15,_0x4469f9['_pos']=[_0x292d15,0x0,0x0];
else return _0x4469f9['_stereo'];

}for(var _0x35dbd3=_0x4469f9['_getSoundIds'](_0x368fc0),_0x7047a9=0x0;
_0x7047a9<_0x35dbd3['length'];
_0x7047a9++){
var _0x3d8ce7=_0x4469f9['_soundById'](_0x35dbd3[_0x7047a9]);
if(_0x3d8ce7){
if('number'===typeof _0x292d15)_0x3d8ce7['_stereo']=_0x292d15,_0x3d8ce7['_pos']=[_0x292d15,0x0,0x0],_0x3d8ce7['_node']&&(_0x3d8ce7['_pannerAttr']['panningModel']='equalpower',(!_0x3d8ce7['_panner']||!_0x3d8ce7['_panner']['pan'])&&_0xd567c4(_0x3d8ce7,_0x487524),'spatial'===_0x487524?'undefined'!==typeof _0x3d8ce7['_panner']['positionX']?(_0x3d8ce7['_panner']['positionX']['setValueAtTime'](_0x292d15,Howler['ctx']['currentTime']),_0x3d8ce7['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x3d8ce7['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x3d8ce7['_panner']['setPosition'](_0x292d15,0x0,0x0):_0x3d8ce7['_panner']['pan']['setValueAtTime'](_0x292d15,Howler['ctx']['currentTime'])),_0x4469f9['_emit']('stereo',_0x3d8ce7['_id']);
else return _0x3d8ce7['_stereo'];

}
}return _0x4469f9;

},Howl['prototype']['pos']=function(_0xebb29a,_0x57ba38,_0x2e0630,_0x311d94){
var _0x59a623=this;
if(!_0x59a623['_webAudio'])return _0x59a623;
if('loaded'!==_0x59a623['_state'])return _0x59a623['_queue']['push']({
'event':'pos','action':function(){
_0x59a623['pos'](_0xebb29a,_0x57ba38,_0x2e0630,_0x311d94);

}
}),_0x59a623;
_0x57ba38='number'!==typeof _0x57ba38?0x0:_0x57ba38,_0x2e0630='number'!==typeof _0x2e0630?-0.5:_0x2e0630;
if('undefined'===typeof _0x311d94){
if('number'===typeof _0xebb29a)_0x59a623['_pos']=[_0xebb29a,_0x57ba38,_0x2e0630];
else return _0x59a623['_pos'];

}for(var _0x5e0753=_0x59a623['_getSoundIds'](_0x311d94),_0x2897db=0x0;
_0x2897db<_0x5e0753['length'];
_0x2897db++){
var _0x3d61c0=_0x59a623['_soundById'](_0x5e0753[_0x2897db]);
if(_0x3d61c0){
if('number'===typeof _0xebb29a)_0x3d61c0['_pos']=[_0xebb29a,_0x57ba38,_0x2e0630],_0x3d61c0['_node']&&((!_0x3d61c0['_panner']||_0x3d61c0['_panner']['pan'])&&_0xd567c4(_0x3d61c0,'spatial'),'undefined'!==typeof _0x3d61c0['_panner']['positionX']?(_0x3d61c0['_panner']['positionX']['setValueAtTime'](_0xebb29a,Howler['ctx']['currentTime']),_0x3d61c0['_panner']['positionY']['setValueAtTime'](_0x57ba38,Howler['ctx']['currentTime']),_0x3d61c0['_panner']['positionZ']['setValueAtTime'](_0x2e0630,Howler['ctx']['currentTime'])):_0x3d61c0['_panner']['setPosition'](_0xebb29a,_0x57ba38,_0x2e0630)),_0x59a623['_emit']('pos',_0x3d61c0['_id']);
else return _0x3d61c0['_pos'];

}
}return _0x59a623;

},Howl['prototype']['orientation']=function(_0x392da5,_0x14c344,_0x52edd5,_0x2637ad){
var _0x2396cc=this;
if(!_0x2396cc['_webAudio'])return _0x2396cc;
if('loaded'!==_0x2396cc['_state'])return _0x2396cc['_queue']['push']({
'event':'orientation','action':function(){
_0x2396cc['orientation'](_0x392da5,_0x14c344,_0x52edd5,_0x2637ad);

}
}),_0x2396cc;
_0x14c344='number'!==typeof _0x14c344?_0x2396cc['_orientation'][0x1]:_0x14c344,_0x52edd5='number'!==typeof _0x52edd5?_0x2396cc['_orientation'][0x2]:_0x52edd5;
if('undefined'===typeof _0x2637ad){
if('number'===typeof _0x392da5)_0x2396cc['_orientation']=[_0x392da5,_0x14c344,_0x52edd5];
else return _0x2396cc['_orientation'];

}for(var _0x3151d6=_0x2396cc['_getSoundIds'](_0x2637ad),_0x1d5d0f=0x0;
_0x1d5d0f<_0x3151d6['length'];
_0x1d5d0f++){
var _0x3ef5e8=_0x2396cc['_soundById'](_0x3151d6[_0x1d5d0f]);
if(_0x3ef5e8){
if('number'===typeof _0x392da5)_0x3ef5e8['_orientation']=[_0x392da5,_0x14c344,_0x52edd5],_0x3ef5e8['_node']&&(_0x3ef5e8['_panner']||(_0x3ef5e8['_pos']||(_0x3ef5e8['_pos']=_0x2396cc['_pos']||[0x0,0x0,-0.5]),_0xd567c4(_0x3ef5e8,'spatial')),'undefined'!==typeof _0x3ef5e8['_panner']['orientationX']?(_0x3ef5e8['_panner']['orientationX']['setValueAtTime'](_0x392da5,Howler['ctx']['currentTime']),_0x3ef5e8['_panner']['orientationY']['setValueAtTime'](_0x14c344,Howler['ctx']['currentTime']),_0x3ef5e8['_panner']['orientationZ']['setValueAtTime'](_0x52edd5,Howler['ctx']['currentTime'])):_0x3ef5e8['_panner']['setOrientation'](_0x392da5,_0x14c344,_0x52edd5)),_0x2396cc['_emit']('orientation',_0x3ef5e8['_id']);
else return _0x3ef5e8['_orientation'];

}
}return _0x2396cc;

},Howl['prototype']['pannerAttr']=function(){
var _0x255f61=arguments,_0x576c7f,_0xfac123;
if(!this['_webAudio'])return this;
if(0x0===_0x255f61['length'])return this['_pannerAttr'];
if(0x1===_0x255f61['length']){
if('object'===typeof _0x255f61[0x0])_0x576c7f=_0x255f61[0x0],'undefined'===typeof _0xfac123&&(_0x576c7f['pannerAttr']||(_0x576c7f['pannerAttr']={
'coneInnerAngle':_0x576c7f['coneInnerAngle'],'coneOuterAngle':_0x576c7f['coneOuterAngle'],'coneOuterGain':_0x576c7f['coneOuterGain'],'distanceModel':_0x576c7f['distanceModel'],'maxDistance':_0x576c7f['maxDistance'],'refDistance':_0x576c7f['refDistance'],'rolloffFactor':_0x576c7f['rolloffFactor'],'panningModel':_0x576c7f['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x576c7f['pannerAttr']['coneInnerAngle']?_0x576c7f['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x576c7f['pannerAttr']['coneOuterAngle']?_0x576c7f['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x576c7f['pannerAttr']['coneOuterGain']?_0x576c7f['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x576c7f['pannerAttr']['distanceModel']?_0x576c7f['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x576c7f['pannerAttr']['maxDistance']?_0x576c7f['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x576c7f['pannerAttr']['refDistance']?_0x576c7f['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x576c7f['pannerAttr']['rolloffFactor']?_0x576c7f['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x576c7f['pannerAttr']['panningModel']?_0x576c7f['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x255f61=this['_soundById'](parseInt(_0x255f61[0x0],0xa)))?_0x255f61['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x255f61['length']&&(_0x576c7f=_0x255f61[0x0],_0xfac123=parseInt(_0x255f61[0x1],0xa));
_0xfac123=this['_getSoundIds'](_0xfac123);
for(var _0x1b3725=0x0;
_0x1b3725<_0xfac123['length'];
_0x1b3725++)if(_0x255f61=this['_soundById'](_0xfac123[_0x1b3725])){
var _0x27f673=_0x255f61['_pannerAttr'],_0x27f673={
'coneInnerAngle':'undefined'!==typeof _0x576c7f['coneInnerAngle']?_0x576c7f['coneInnerAngle']:_0x27f673['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x576c7f['coneOuterAngle']?_0x576c7f['coneOuterAngle']:_0x27f673['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x576c7f['coneOuterGain']?_0x576c7f['coneOuterGain']:_0x27f673['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x576c7f['distanceModel']?_0x576c7f['distanceModel']:_0x27f673['distanceModel'],'maxDistance':'undefined'!==typeof _0x576c7f['maxDistance']?_0x576c7f['maxDistance']:_0x27f673['maxDistance'],'refDistance':'undefined'!==typeof _0x576c7f['refDistance']?_0x576c7f['refDistance']:_0x27f673['refDistance'],'rolloffFactor':'undefined'!==typeof _0x576c7f['rolloffFactor']?_0x576c7f['rolloffFactor']:_0x27f673['rolloffFactor'],'panningModel':'undefined'!==typeof _0x576c7f['panningModel']?_0x576c7f['panningModel']:_0x27f673['panningModel']
},_0x107e63=_0x255f61['_panner'];
_0x107e63?(_0x107e63['coneInnerAngle']=_0x27f673['coneInnerAngle'],_0x107e63['coneOuterAngle']=_0x27f673['coneOuterAngle'],_0x107e63['coneOuterGain']=_0x27f673['coneOuterGain'],_0x107e63['distanceModel']=_0x27f673['distanceModel'],_0x107e63['maxDistance']=_0x27f673['maxDistance'],_0x107e63['refDistance']=_0x27f673['refDistance'],_0x107e63['rolloffFactor']=_0x27f673['rolloffFactor'],_0x107e63['panningModel']=_0x27f673['panningModel']):(_0x255f61['_pos']||(_0x255f61['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0xd567c4(_0x255f61,'spatial'));

}return this;

};
var _0xd6d3d1=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x316583=this['_parent'];
this['_orientation']=_0x316583['_orientation'],this['_stereo']=_0x316583['_stereo'],this['_pos']=_0x316583['_pos'],this['_pannerAttr']=_0x316583['_pannerAttr'],_0xd6d3d1['call'](this),this['_stereo']?_0x316583['stereo'](this['_stereo']):this['_pos']&&_0x316583['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x3677de=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x18eb00=this['_parent'];
return this['_orientation']=_0x18eb00['_orientation'],this['_stereo']=_0x18eb00['_stereo'],this['_pos']=_0x18eb00['_pos'],this['_pannerAttr']=_0x18eb00['_pannerAttr'],this['_stereo']?_0x18eb00['stereo'](this['_stereo']):this['_pos']?_0x18eb00['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x18eb00['_refreshBuffer'](this)),_0x3677de['call'](this);

};
var _0xd567c4=function(_0x3bbfd8,_0x25dae7){
'spatial'===(_0x25dae7||'spatial')?(_0x3bbfd8['_panner']=Howler['ctx']['createPanner'](),_0x3bbfd8['_panner']['coneInnerAngle']=_0x3bbfd8['_pannerAttr']['coneInnerAngle'],_0x3bbfd8['_panner']['coneOuterAngle']=_0x3bbfd8['_pannerAttr']['coneOuterAngle'],_0x3bbfd8['_panner']['coneOuterGain']=_0x3bbfd8['_pannerAttr']['coneOuterGain'],_0x3bbfd8['_panner']['distanceModel']=_0x3bbfd8['_pannerAttr']['distanceModel'],_0x3bbfd8['_panner']['maxDistance']=_0x3bbfd8['_pannerAttr']['maxDistance'],_0x3bbfd8['_panner']['refDistance']=_0x3bbfd8['_pannerAttr']['refDistance'],_0x3bbfd8['_panner']['rolloffFactor']=_0x3bbfd8['_pannerAttr']['rolloffFactor'],_0x3bbfd8['_panner']['panningModel']=_0x3bbfd8['_pannerAttr']['panningModel'],'undefined'!==typeof _0x3bbfd8['_panner']['positionX']?(_0x3bbfd8['_panner']['positionX']['setValueAtTime'](_0x3bbfd8['_pos'][0x0],Howler['ctx']['currentTime']),_0x3bbfd8['_panner']['positionY']['setValueAtTime'](_0x3bbfd8['_pos'][0x1],Howler['ctx']['currentTime']),_0x3bbfd8['_panner']['positionZ']['setValueAtTime'](_0x3bbfd8['_pos'][0x2],Howler['ctx']['currentTime'])):_0x3bbfd8['_panner']['setPosition'](_0x3bbfd8['_pos'][0x0],_0x3bbfd8['_pos'][0x1],_0x3bbfd8['_pos'][0x2]),'undefined'!==typeof _0x3bbfd8['_panner']['orientationX']?(_0x3bbfd8['_panner']['orientationX']['setValueAtTime'](_0x3bbfd8['_orientation'][0x0],Howler['ctx']['currentTime']),_0x3bbfd8['_panner']['orientationY']['setValueAtTime'](_0x3bbfd8['_orientation'][0x1],Howler['ctx']['currentTime']),_0x3bbfd8['_panner']['orientationZ']['setValueAtTime'](_0x3bbfd8['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x3bbfd8['_panner']['setOrientation'](_0x3bbfd8['_orientation'][0x0],_0x3bbfd8['_orientation'][0x1],_0x3bbfd8['_orientation'][0x2])):(_0x3bbfd8['_panner']=Howler['ctx']['createStereoPanner'](),_0x3bbfd8['_panner']['pan']['setValueAtTime'](_0x3bbfd8['_stereo'],Howler['ctx']['currentTime'])),_0x3bbfd8['_panner']['connect'](_0x3bbfd8['_node']),_0x3bbfd8['_paused']||_0x3bbfd8['_parent']['pause'](_0x3bbfd8['_id'],!0x0)['play'](_0x3bbfd8['_id'],!0x0);

};

}()),!function(_0x59180e,_0x219fc0){
'object'==typeof exports&&'undefined'!=typeof module?_0x219fc0():'function'==typeof define&&define['amd']?define(_0x219fc0):_0x219fc0();

}(0x0,function(){
function _0x1df80d(_0x545942){
var _0x10542b=this['constructor'];
return this['then'](function(_0x49e5e6){
return _0x10542b['resolve'](_0x545942())['then'](function(){
return _0x49e5e6;

});

},function(_0x52f1ea){
return _0x10542b['resolve'](_0x545942())['then'](function(){
return _0x10542b['reject'](_0x52f1ea);

});

});

}function _0x465a4e(){

}function _0x2be405(_0x2101be){
if(!(this instanceof _0x2be405))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x2101be)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x5611b0(_0x2101be,this);

}function _0x2154f6(_0x9a1a64,_0x5d331a){
for(;
0x3===_0x9a1a64['_state'];
)_0x9a1a64=_0x9a1a64['_value'];
0x0!==_0x9a1a64['_state']?(_0x9a1a64['_handled']=!0x0,_0x2be405['_immediateFn'](function(){
var _0x3c9d53=0x1===_0x9a1a64['_state']?_0x5d331a['onFulfilled']:_0x5d331a['onRejected'];
if(null!==_0x3c9d53){
var _0x40826e;
try{
_0x40826e=_0x3c9d53(_0x9a1a64['_value']);

}catch(_0x583737){
return void _0x3be925(_0x5d331a['promise'],_0x583737);

}_0x569ae6(_0x5d331a['promise'],_0x40826e);

}else(0x1===_0x9a1a64['_state']?_0x569ae6:_0x3be925)(_0x5d331a['promise'],_0x9a1a64['_value']);

})):_0x9a1a64['_deferreds']['push'](_0x5d331a);

}function _0x569ae6(_0x301077,_0x38028e){
try{
if(_0x38028e===_0x301077)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x38028e&&('object'==typeof _0x38028e||'function'==typeof _0x38028e)){
var _0x4d4fb0=_0x38028e['then'];
if(_0x38028e instanceof _0x2be405)return _0x301077['_state']=0x3,_0x301077['_value']=_0x38028e,void _0x40038c(_0x301077);
if('function'==typeof _0x4d4fb0)return void _0x5611b0(function(){
_0x4d4fb0['apply'](_0x38028e,arguments);

},_0x301077);

}_0x301077['_state']=0x1,_0x301077['_value']=_0x38028e,_0x40038c(_0x301077);

}catch(_0x4f66ce){
_0x3be925(_0x301077,_0x4f66ce);

}
}function _0x3be925(_0x5a8e37,_0x3660c6){
_0x5a8e37['_state']=0x2,_0x5a8e37['_value']=_0x3660c6,_0x40038c(_0x5a8e37);

}function _0x40038c(_0x44e757){
0x2===_0x44e757['_state']&&0x0===_0x44e757['_deferreds']['length']&&_0x2be405['_immediateFn'](function(){
_0x44e757['_handled']||_0x2be405['_unhandledRejectionFn'](_0x44e757['_value']);

});
for(var _0x13eb13=0x0,_0x125eed=_0x44e757['_deferreds']['length'];
_0x125eed>_0x13eb13;
_0x13eb13++)_0x2154f6(_0x44e757,_0x44e757['_deferreds'][_0x13eb13]);
_0x44e757['_deferreds']=null;

}function _0x5611b0(_0x54a142,_0x48db8e){
var _0x50c76f=!0x1;
try{
_0x54a142(function(_0x317369){
_0x50c76f||(_0x50c76f=!0x0,_0x569ae6(_0x48db8e,_0x317369));

},function(_0x952e38){
_0x50c76f||(_0x50c76f=!0x0,_0x3be925(_0x48db8e,_0x952e38));

});

}catch(_0x766555){
_0x50c76f||(_0x50c76f=!0x0,_0x3be925(_0x48db8e,_0x766555));

}
}var _0x4eca98=setTimeout;
_0x2be405['prototype']['catch']=function(_0xa2ecb5){
return this['then'](null,_0xa2ecb5);

},_0x2be405['prototype']['then']=function(_0x32401d,_0x5c5ca7){
var _0x3134ff=new this['constructor'](_0x465a4e);
return _0x2154f6(this,new function(_0x3cb098,_0x119f94,_0x576558){
this['onFulfilled']='function'==typeof _0x3cb098?_0x3cb098:null,this['onRejected']='function'==typeof _0x119f94?_0x119f94:null,this['promise']=_0x576558;

}(_0x32401d,_0x5c5ca7,_0x3134ff)),_0x3134ff;

},_0x2be405['prototype']['finally']=_0x1df80d,_0x2be405['all']=function(_0x42cc7b){
return new _0x2be405(function(_0x48340c,_0x15e0ae){
function _0x31f8e1(_0x17907b,_0x12bb42){
try{
if(_0x12bb42&&('object'==typeof _0x12bb42||'function'==typeof _0x12bb42)){
var _0x56d172=_0x12bb42['then'];
if('function'==typeof _0x56d172)return void _0x56d172['call'](_0x12bb42,function(_0xe690f){
_0x31f8e1(_0x17907b,_0xe690f);

},_0x15e0ae);

}_0x26f645[_0x17907b]=_0x12bb42,0x0==--_0x38dcca&&_0x48340c(_0x26f645);

}catch(_0x2fbcb6){
_0x15e0ae(_0x2fbcb6);

}
}if(!_0x42cc7b||'undefined'==typeof _0x42cc7b['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x26f645=Array['prototype']['slice']['call'](_0x42cc7b);
if(0x0===_0x26f645['length'])return _0x48340c([]);
for(var _0x38dcca=_0x26f645['length'],_0x58ed21=0x0;
_0x26f645['length']>_0x58ed21;
_0x58ed21++)_0x31f8e1(_0x58ed21,_0x26f645[_0x58ed21]);

});

},_0x2be405['resolve']=function(_0x2c59b4){
return _0x2c59b4&&'object'==typeof _0x2c59b4&&_0x2c59b4['constructor']===_0x2be405?_0x2c59b4:new _0x2be405(function(_0xde2e28){
_0xde2e28(_0x2c59b4);

});

},_0x2be405['reject']=function(_0x3a8a9d){
return new _0x2be405(function(_0x14f875,_0xb3689e){
_0xb3689e(_0x3a8a9d);

});

},_0x2be405['race']=function(_0x1c0654){
return new _0x2be405(function(_0x5169b7,_0x1f3791){
for(var _0x2bda69=0x0,_0x7d311=_0x1c0654['length'];
_0x7d311>_0x2bda69;
_0x2bda69++)_0x1c0654[_0x2bda69]['then'](_0x5169b7,_0x1f3791);

});

},_0x2be405['_immediateFn']='function'==typeof setImmediate&&function(_0x1360df){
setImmediate(_0x1360df);

}||function(_0x456a36){
_0x4eca98(_0x456a36,0x0);

},_0x2be405['_unhandledRejectionFn']=function(_0x2ebcba){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x2ebcba);

};
var _0x185c6d=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x185c6d?_0x185c6d['Promise']['prototype']['finally']||(_0x185c6d['Promise']['prototype']['finally']=_0x1df80d):_0x185c6d['Promise']=_0x2be405;

}),(function(){
function _0xdc8e0c(_0x509d1e,_0x8cd8d9){
document['addEventListener']?_0x509d1e['addEventListener']('scroll',_0x8cd8d9,!0x1):_0x509d1e['attachEvent']('scroll',_0x8cd8d9);

}function _0x26ac84(_0x553e6c){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x553e6c)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x3fb161(_0x3c4a63,_0x48ad89){
_0x3c4a63['a']['style']['cssText']='max-width:none;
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
font:'+_0x48ad89+';
';

}function _0x5b6ccf(_0x25e6cb){
var _0x5debf6=_0x25e6cb['a']['offsetWidth'],_0x11faca=_0x5debf6+0x64;
return _0x25e6cb['f']['style']['width']=_0x11faca+'px',_0x25e6cb['c']['scrollLeft']=_0x11faca,_0x25e6cb['b']['scrollLeft']=_0x25e6cb['b']['scrollWidth']+0x64,_0x25e6cb['g']!==_0x5debf6?(_0x25e6cb['g']=_0x5debf6,!0x0):!0x1;

}function _0x3d53e4(_0x357960,_0x232040){
function _0x4d642d(){
var _0x330816=_0x43fc64;
_0x5b6ccf(_0x330816)&&_0x330816['a']['parentNode']&&_0x232040(_0x330816['g']);

}var _0x43fc64=_0x357960;
_0xdc8e0c(_0x357960['b'],_0x4d642d),_0xdc8e0c(_0x357960['c'],_0x4d642d),_0x5b6ccf(_0x357960);

}function _0x3776dd(_0x4ae4e0,_0x4ac554){
var _0x1e2901=_0x4ac554||{

};
this['family']=_0x4ae4e0,this['style']=_0x1e2901['style']||'normal',this['weight']=_0x1e2901['weight']||'normal',this['stretch']=_0x1e2901['stretch']||'normal';

}function _0x34d05e(){
return null===_0x315ab5&&(_0x315ab5=!!document['fonts']),_0x315ab5;

}function _0x3ba881(){
if(null===_0x3874bd){
var _0x14bbf9=document['createElement']('div');
try{
_0x14bbf9['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x15027b){

}_0x3874bd=''!==_0x14bbf9['style']['font'];

}return _0x3874bd;

}function _0x2f0ab7(_0x52aa70,_0x27da02){
return[_0x52aa70['style'],_0x52aa70['weight'],_0x3ba881()?_0x52aa70['stretch']:'','100px',_0x27da02]['join']('\x20');

}var _0x2acc46=null,_0x2e5ec0=null,_0x3874bd=null,_0x315ab5=null;
_0x3776dd['prototype']['load']=function(_0x476d5f,_0x95eb1a){
var _0x183a1a=this,_0x7b63ea=_0x476d5f||'BESbswy',_0x3c3cc8=0x0,_0x554354=_0x95eb1a||0xbb8,_0x4337a8=new Date()['getTime']();
return new Promise(function(_0x8f2751,_0x40d468){
var _0x37d254;
if(_0x37d254=_0x34d05e())null===_0x2e5ec0&&(_0x34d05e()&&/Apple/['test'](window['navigator']['vendor'])?(_0x37d254=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x2e5ec0=!!_0x37d254&&0x25b>parseInt(_0x37d254[0x1],0xa)):_0x2e5ec0=!0x1),_0x37d254=!_0x2e5ec0;
if(_0x37d254){
_0x37d254=new Promise(function(_0x1cf60b,_0xb4d42f){
function _0x24f15a(){
new Date()['getTime']()-_0x4337a8>=_0x554354?_0xb4d42f(Error(''+_0x554354+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x2f0ab7(_0x183a1a,'\x22'+_0x183a1a['family']+'\x22'),_0x7b63ea)['then'](function(_0x18b9ae){
0x1<=_0x18b9ae['length']?_0x1cf60b():setTimeout(_0x24f15a,0x19);

},_0xb4d42f);

}_0x24f15a();

});
var _0x4627ce=new Promise(function(_0xd36fbf,_0x4c6d7c){
_0x3c3cc8=setTimeout(function(){
_0x4c6d7c(Error(''+_0x554354+'ms\x20timeout\x20exceeded'));

},_0x554354);

});
Promise['race']([_0x4627ce,_0x37d254])['then'](function(){
clearTimeout(_0x3c3cc8),_0x8f2751(_0x183a1a);

},_0x40d468);

}else{
var _0x1a6ca8=function(){
function _0x24676a(){
var _0x3ac21b;
if(_0x3ac21b=-0x1!=_0x2c303e&&-0x1!=_0x11f205||-0x1!=_0x2c303e&&-0x1!=_0x1e792a||-0x1!=_0x11f205&&-0x1!=_0x1e792a)(_0x3ac21b=_0x2c303e!=_0x11f205&&_0x2c303e!=_0x1e792a&&_0x11f205!=_0x1e792a)||(null===_0x2acc46&&(_0x3ac21b=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x2acc46=!!_0x3ac21b&&(0x218>parseInt(_0x3ac21b[0x1],0xa)||0x218===parseInt(_0x3ac21b[0x1],0xa)&&0xb>=parseInt(_0x3ac21b[0x2],0xa))),_0x3ac21b=_0x2acc46&&(_0x2c303e==_0x18550b&&_0x11f205==_0x18550b&&_0x1e792a==_0x18550b||_0x2c303e==_0x1ff797&&_0x11f205==_0x1ff797&&_0x1e792a==_0x1ff797||_0x2c303e==_0x2075d6&&_0x11f205==_0x2075d6&&_0x1e792a==_0x2075d6)),_0x3ac21b=!_0x3ac21b;
_0x3ac21b&&(_0x10daf7['parentNode']&&_0x10daf7['parentNode']['removeChild'](_0x10daf7),clearTimeout(_0x3c3cc8),_0x8f2751(_0x183a1a));

}function _0x389729(){
if(new Date()['getTime']()-_0x4337a8>=_0x554354)_0x10daf7['parentNode']&&_0x10daf7['parentNode']['removeChild'](_0x10daf7),_0x40d468(Error(''+_0x554354+'ms\x20timeout\x20exceeded'));
else{
var _0x39373b=document['hidden'];
if(!0x0===_0x39373b||void 0x0===_0x39373b)_0x2c303e=_0x34bc87['a']['offsetWidth'],_0x11f205=_0x152f90['a']['offsetWidth'],_0x1e792a=_0x119b3a['a']['offsetWidth'],_0x24676a();
_0x3c3cc8=setTimeout(_0x389729,0x32);

}
}var _0x34bc87=new _0x26ac84(_0x7b63ea),_0x152f90=new _0x26ac84(_0x7b63ea),_0x119b3a=new _0x26ac84(_0x7b63ea),_0x2c303e=-0x1,_0x11f205=-0x1,_0x1e792a=-0x1,_0x18550b=-0x1,_0x1ff797=-0x1,_0x2075d6=-0x1,_0x10daf7=document['createElement']('div');
_0x10daf7['dir']='ltr',_0x3fb161(_0x34bc87,_0x2f0ab7(_0x183a1a,'sans-serif')),_0x3fb161(_0x152f90,_0x2f0ab7(_0x183a1a,'serif')),_0x3fb161(_0x119b3a,_0x2f0ab7(_0x183a1a,'monospace')),_0x10daf7['appendChild'](_0x34bc87['a']),_0x10daf7['appendChild'](_0x152f90['a']),_0x10daf7['appendChild'](_0x119b3a['a']),document['body']['appendChild'](_0x10daf7),_0x18550b=_0x34bc87['a']['offsetWidth'],_0x1ff797=_0x152f90['a']['offsetWidth'],_0x2075d6=_0x119b3a['a']['offsetWidth'],_0x389729(),_0x3d53e4(_0x34bc87,function(_0x26cf5a){
_0x2c303e=_0x26cf5a,_0x24676a();

}),_0x3fb161(_0x34bc87,_0x2f0ab7(_0x183a1a,'\x22'+_0x183a1a['family']+'\x22,sans-serif')),_0x3d53e4(_0x152f90,function(_0x4ee8c7){
_0x11f205=_0x4ee8c7,_0x24676a();

}),_0x3fb161(_0x152f90,_0x2f0ab7(_0x183a1a,'\x22'+_0x183a1a['family']+'\x22,serif')),_0x3d53e4(_0x119b3a,function(_0x7e0cbb){
_0x1e792a=_0x7e0cbb,_0x24676a();

}),_0x3fb161(_0x119b3a,_0x2f0ab7(_0x183a1a,'\x22'+_0x183a1a['family']+'\x22,monospace'));

};
document['body']?_0x1a6ca8():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x334e2d(){
document['removeEventListener']('DOMContentLoaded',_0x334e2d),_0x1a6ca8();

}):document['attachEvent']('onreadystatechange',function _0x46c936(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x46c936),_0x1a6ca8();

});

}
});

},'object'===typeof module?module['exports']=_0x3776dd:(window['FontFaceObserver']=_0x3776dd,window['FontFaceObserver']['prototype']['load']=_0x3776dd['prototype']['load']);

}()),function(_0x14da88){
Number['prototype']['map']=function(_0x4192c1,_0x1a8c90,_0x5fb611,_0x1c97fe){
return _0x5fb611+(_0x1c97fe-_0x5fb611)*((this-_0x4192c1)/(_0x1a8c90-_0x4192c1));

},Number['prototype']['limit']=function(_0x149224,_0x566765){
return Math['min'](_0x566765,Math['max'](_0x149224,this));

},Number['prototype']['round']=function(_0x1e0d0e){
return _0x1e0d0e=Math['pow'](0xa,_0x1e0d0e||0x0),Math['round'](this*_0x1e0d0e)/_0x1e0d0e;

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
'value':function(_0x1bd6b8){
for(var _0x108ac1=this['length'];
_0x108ac1--;
)this[_0x108ac1]===_0x1bd6b8&&this['splice'](_0x108ac1,0x1);
return this;

}
}),Object['defineProperty'](Array['prototype'],'random',{
'value':function(){
return this[Math['floor'](Math['random']()*this['length'])];

}
}),Function['prototype']['bind']=Function['prototype']['bind']||function(_0x2be807){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x2cd499=Array['prototype']['slice']['call'](arguments,0x1),_0x2e3f1b=this,_0x15eb97=function(){

},_0x1ba781=function(){
return _0x2e3f1b['apply'](this instanceof _0x15eb97&&_0x2be807?this:_0x2be807,_0x2cd499['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x15eb97['prototype']=this['prototype'],_0x1ba781['prototype']=new _0x15eb97(),_0x1ba781;

},_0x14da88['ig']={
'game':null,'debug':null,'version':'1.24','global':_0x14da88,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x14da88['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x1f10ab){
return'#'==_0x1f10ab['charAt'](0x0)?document['getElementById'](_0x1f10ab['substr'](0x1)):document['getElementsByTagName'](_0x1f10ab);

},'$new':function(_0x468255){
return document['createElement'](_0x468255);

},'copy':function(_0x1ddb24){
if(!_0x1ddb24||'object'!=typeof _0x1ddb24||_0x1ddb24 instanceof HTMLElement||_0x1ddb24 instanceof ig['Class'])return _0x1ddb24;
if(_0x1ddb24 instanceof Array){
for(var _0x5fd71a=[],_0x3920dc=0x0,_0x540133=_0x1ddb24['length'];
_0x3920dc<_0x540133;
_0x3920dc++)_0x5fd71a[_0x3920dc]=ig['copy'](_0x1ddb24[_0x3920dc]);

}else{
for(_0x3920dc in(_0x5fd71a={

},_0x1ddb24))_0x5fd71a[_0x3920dc]=ig['copy'](_0x1ddb24[_0x3920dc]);

}return _0x5fd71a;

},'merge':function(_0x44f6f5,_0x1a0861){
for(var _0x42bcec in _0x1a0861){
var _0x58f1=_0x1a0861[_0x42bcec];
if('object'!=typeof _0x58f1||_0x58f1 instanceof HTMLElement||_0x58f1 instanceof ig['Class']||null===_0x58f1)_0x44f6f5[_0x42bcec]=_0x58f1;
else{
if(!_0x44f6f5[_0x42bcec]||'object'!=typeof _0x44f6f5[_0x42bcec])_0x44f6f5[_0x42bcec]=_0x58f1 instanceof Array?[]:{

};
ig['merge'](_0x44f6f5[_0x42bcec],_0x58f1);

}
}return _0x44f6f5;

},'ksort':function(_0x1c2bb7){
if(!_0x1c2bb7||'object'!=typeof _0x1c2bb7)return[];
var _0x32e759=[],_0x21e6f6=[],_0xe0878e;
for(_0xe0878e in _0x1c2bb7)_0x32e759['push'](_0xe0878e);
_0x32e759['sort']();
for(_0xe0878e=0x0;
_0xe0878e<_0x32e759['length'];
_0xe0878e++)_0x21e6f6['push'](_0x1c2bb7[_0x32e759[_0xe0878e]]);
return _0x21e6f6;

},'setVendorAttribute':function(_0x255c57,_0x552462,_0x4ac906){
var _0x4e6f9f=_0x552462['charAt'](0x0)['toUpperCase']()+_0x552462['substr'](0x1);
_0x255c57[_0x552462]=_0x255c57['ms'+_0x4e6f9f]=_0x255c57['moz'+_0x4e6f9f]=_0x255c57['webkit'+_0x4e6f9f]=_0x255c57['o'+_0x4e6f9f]=_0x4ac906;

},'getVendorAttribute':function(_0x41337e,_0x266dc6){
var _0x387b49=_0x266dc6['charAt'](0x0)['toUpperCase']()+_0x266dc6['substr'](0x1);
return _0x41337e[_0x266dc6]||_0x41337e['ms'+_0x387b49]||_0x41337e['moz'+_0x387b49]||_0x41337e['webkit'+_0x387b49]||_0x41337e['o'+_0x387b49];

},'normalizeVendorAttribute':function(_0x3780ef,_0x476b80){
var _0x53dac7=ig['getVendorAttribute'](_0x3780ef,_0x476b80);
!_0x3780ef[_0x476b80]&&_0x53dac7&&(_0x3780ef[_0x476b80]=_0x53dac7);

},'getImagePixels':function(_0x4fc326,_0x4176a3,_0x2c7a04,_0x3473b8,_0x1d895f){
var _0x13c04a=ig['$new']('canvas');
_0x13c04a['width']=_0x4fc326['width'],_0x13c04a['height']=_0x4fc326['height'];
var _0x533df5=_0x13c04a['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x13c04a,_0x533df5);
var _0x4f6877=ig['getVendorAttribute'](_0x533df5,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x533df5,'getImageDataHD');
var _0x175b05=_0x4fc326['width']/_0x4f6877,_0x4a0ad8=_0x4fc326['height']/_0x4f6877;
return _0x13c04a['width']=Math['ceil'](_0x175b05),_0x13c04a['height']=Math['ceil'](_0x4a0ad8),_0x533df5['drawImage'](_0x4fc326,0x0,0x0,_0x175b05,_0x4a0ad8),0x1===_0x4f6877?_0x533df5['getImageData'](_0x4176a3,_0x2c7a04,_0x3473b8,_0x1d895f):_0x533df5['getImageDataHD'](_0x4176a3,_0x2c7a04,_0x3473b8,_0x1d895f);

},'module':function(_0x5e4960){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x5e4960]&&ig['modules'][_0x5e4960]['body'])throw'Module\x20\x27'+_0x5e4960+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x5e4960,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x5e4960]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x23f1e9){
ig['_current']['body']=_0x23f1e9,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x1fb0f6){
ig['resources']['push'](_0x1fb0f6);

},'setNocache':function(_0x186e3c){
ig['nocache']=_0x186e3c?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x4f1be9,_0x44c4b4){
ig['modules'][_0x4f1be9]={
'name':_0x4f1be9,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x22401e=ig['prefix']+ig['lib']+_0x4f1be9['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x1ddf9e=ig['$new']('script');
_0x1ddf9e['type']='text/javascript',_0x1ddf9e['src']=_0x22401e,_0x1ddf9e['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x1ddf9e['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x4f1be9+'\x20at\x20'+_0x22401e+'\x20required\x20from\x20'+_0x44c4b4;

},ig['$']('head')[0x0]['appendChild'](_0x1ddf9e);

},'_execModules':function(){
for(var _0x431a62=!0x1,_0x5c6b74=0x0;
_0x5c6b74<ig['_loadQueue']['length'];
_0x5c6b74++){
for(var _0x18c274=ig['_loadQueue'][_0x5c6b74],_0x5d5147=!0x0,_0x34b07e=0x0;
_0x34b07e<_0x18c274['requires']['length'];
_0x34b07e++){
var _0x1e2407=_0x18c274['requires'][_0x34b07e];
ig['modules'][_0x1e2407]?ig['modules'][_0x1e2407]['loaded']||(_0x5d5147=!0x1):(_0x5d5147=!0x1,ig['_loadScript'](_0x1e2407,_0x18c274['name']));

}_0x5d5147&&_0x18c274['body']&&(ig['_loadQueue']['splice'](_0x5c6b74,0x1),_0x18c274['loaded']=!0x0,_0x18c274['body'](),_0x431a62=!0x0,_0x5c6b74--);

}if(_0x431a62)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x431a62=[];
for(_0x5c6b74=0x0;
_0x5c6b74<ig['_loadQueue']['length'];
_0x5c6b74++){
_0x5d5147=[],_0x1e2407=ig['_loadQueue'][_0x5c6b74]['requires'];
for(_0x34b07e=0x0;
_0x34b07e<_0x1e2407['length'];
_0x34b07e++)_0x18c274=ig['modules'][_0x1e2407[_0x34b07e]],(!_0x18c274||!_0x18c274['loaded'])&&_0x5d5147['push'](_0x1e2407[_0x34b07e]);
_0x431a62['push'](ig['_loadQueue'][_0x5c6b74]['name']+'\x20(requires:\x20'+_0x5d5147['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x431a62['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x14da88['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x14da88['innerWidth'],'height':_0x14da88['innerHeight']
},ig['ua']['screen']={
'width':_0x14da88['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x14da88['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone|iPod/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['winPhone']||/mobile/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x14da88||_0x14da88['navigator']['msMaxTouchPoints'];

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x14da88['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x14da88,'requestAnimationFrame');
if(_0x14da88['requestAnimationFrame']){
var _0x16ce16=0x1,_0x3538b4={

};
_0x14da88['ig']['setAnimation']=function(_0x59e494){
var _0x1503fd=_0x16ce16++;
_0x3538b4[_0x1503fd]=!0x0;
var _0x7e770c=function(){
_0x3538b4[_0x1503fd]&&(_0x14da88['requestAnimationFrame'](_0x7e770c),_0x59e494());

};
return _0x14da88['requestAnimationFrame'](_0x7e770c),_0x1503fd;

},_0x14da88['ig']['clearAnimation']=function(_0x139b35){
delete _0x3538b4[_0x139b35];

};

}else _0x14da88['ig']['setAnimation']=function(_0x43b5a5){
return _0x14da88['setInterval'](_0x43b5a5,0x3e8/0x3c);

},_0x14da88['ig']['clearAnimation']=function(_0x36ecc1){
_0x14da88['clearInterval'](_0x36ecc1);

};
var _0x51a177=!0x1,_0x82d2e=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x30a8d7=0x0;
_0x14da88['ig']['Class']=function(){

};
var _0x3167aa=function(_0x10edee){
var _0x3809b0=this['prototype'],_0x2d5d15={

},_0x4dba02;
for(_0x4dba02 in _0x10edee)'function'==typeof _0x10edee[_0x4dba02]&&'function'==typeof _0x3809b0[_0x4dba02]&&_0x82d2e['test'](_0x10edee[_0x4dba02])?(_0x2d5d15[_0x4dba02]=_0x3809b0[_0x4dba02],_0x3809b0[_0x4dba02]=function(_0x272781,_0x357c09){
return function(){
var _0x4607ca=this['parent'];
this['parent']=_0x2d5d15[_0x272781];
var _0x426b2f=_0x357c09['apply'](this,arguments);
return this['parent']=_0x4607ca,_0x426b2f;

};

}(_0x4dba02,_0x10edee[_0x4dba02])):_0x3809b0[_0x4dba02]=_0x10edee[_0x4dba02];

};
_0x14da88['ig']['Class']['extend']=function(_0x2654fb){
function _0x557bef(){
if(!_0x51a177){
if(this['staticInstantiate']){
var _0x3aed28=this['staticInstantiate']['apply'](this,arguments);
if(_0x3aed28)return _0x3aed28;

}for(var _0x5ab582 in this)'object'==typeof this[_0x5ab582]&&(this[_0x5ab582]=ig['copy'](this[_0x5ab582]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x929093=this['prototype'];
_0x51a177=!0x0;
var _0x49d97a=new this();
_0x51a177=!0x1;
for(var _0x296c76 in _0x2654fb)_0x49d97a[_0x296c76]='function'==typeof _0x2654fb[_0x296c76]&&'function'==typeof _0x929093[_0x296c76]&&_0x82d2e['test'](_0x2654fb[_0x296c76])?function(_0x3d77c0,_0x2e2a7c){
return function(){
var _0x46abea=this['parent'];
this['parent']=_0x929093[_0x3d77c0];
var _0x379aca=_0x2e2a7c['apply'](this,arguments);
return this['parent']=_0x46abea,_0x379aca;

};

}(_0x296c76,_0x2654fb[_0x296c76]):_0x2654fb[_0x296c76];
return _0x557bef['prototype']=_0x49d97a,_0x557bef['prototype']['constructor']=_0x557bef,_0x557bef['extend']=_0x14da88['ig']['Class']['extend'],_0x557bef['inject']=_0x3167aa,_0x557bef['classId']=_0x49d97a['classId']=++_0x30a8d7,_0x557bef;

},_0x14da88['ImpactMixin']&&ig['merge'](ig,_0x14da88['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x1773d1){
return ig['Image']['cache'][_0x1773d1]||null;

},'init':function(_0x2d913b){
this['path']=_0x2d913b,this['load']();

},'load':function(_0x1fe800){
this['loaded']?_0x1fe800&&_0x1fe800(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x1fe800||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x1a9982){
var _0x23c709=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x3a66a0=this['width']*_0x1a9982,_0x11275a=this['height']*_0x1a9982,_0x2246e1=ig['$new']('canvas');
_0x2246e1['width']=_0x3a66a0,_0x2246e1['height']=_0x11275a;
for(var _0x42a7bb=_0x2246e1['getContext']('2d'),_0x21ddbe=_0x42a7bb['getImageData'](0x0,0x0,_0x3a66a0,_0x11275a),_0x1b6b17=0x0;
_0x1b6b17<_0x11275a;
_0x1b6b17++)for(var _0x15daec=0x0;
_0x15daec<_0x3a66a0;
_0x15daec++){
var _0xc89ce8=0x4*(Math['floor'](_0x1b6b17/_0x1a9982)*this['width']+Math['floor'](_0x15daec/_0x1a9982)),_0x5b3249=0x4*(_0x1b6b17*_0x3a66a0+_0x15daec);
_0x21ddbe['data'][_0x5b3249]=_0x23c709['data'][_0xc89ce8],_0x21ddbe['data'][_0x5b3249+0x1]=_0x23c709['data'][_0xc89ce8+0x1],_0x21ddbe['data'][_0x5b3249+0x2]=_0x23c709['data'][_0xc89ce8+0x2],_0x21ddbe['data'][_0x5b3249+0x3]=_0x23c709['data'][_0xc89ce8+0x3];

}_0x42a7bb['putImageData'](_0x21ddbe,0x0,0x0),this['data']=_0x2246e1;

},'draw':function(_0x451cfa,_0x3e74e1,_0x18d644,_0x414a79,_0x1d620e,_0x4bea61){
if(this['loaded']){
var _0xbdafbb=ig['system']['scale'];
_0x1d620e=(_0x1d620e?_0x1d620e:this['width'])*_0xbdafbb,_0x4bea61=(_0x4bea61?_0x4bea61:this['height'])*_0xbdafbb,ig['system']['context']['drawImage'](this['data'],_0x18d644?_0x18d644*_0xbdafbb:0x0,_0x414a79?_0x414a79*_0xbdafbb:0x0,_0x1d620e,_0x4bea61,ig['system']['getDrawPos'](_0x451cfa),ig['system']['getDrawPos'](_0x3e74e1),_0x1d620e,_0x4bea61),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x288542,_0x2aea5e,_0x5968f6,_0x569671,_0x3f976b,_0x25d31f,_0x430506){
_0x3f976b=_0x3f976b?_0x3f976b:_0x569671;
if(this['loaded']&&!(_0x569671>this['width']||_0x3f976b>this['height'])){
var _0x55209e=ig['system']['scale'],_0x3593d7=Math['floor'](_0x569671*_0x55209e),_0x15f9dc=Math['floor'](_0x3f976b*_0x55209e),_0x3d993a=_0x25d31f?-0x1:0x1,_0x2e9e1f=_0x430506?-0x1:0x1;
if(_0x25d31f||_0x430506)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x3d993a,_0x2e9e1f);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x5968f6*_0x569671)%this['width']*_0x55209e,Math['floor'](_0x5968f6*_0x569671/this['width'])*_0x3f976b*_0x55209e,_0x3593d7,_0x15f9dc,ig['system']['getDrawPos'](_0x288542)*_0x3d993a-(_0x25d31f?_0x3593d7:0x0),ig['system']['getDrawPos'](_0x2aea5e)*_0x2e9e1f-(_0x430506?_0x15f9dc:0x0),_0x3593d7,_0x15f9dc),(_0x25d31f||_0x430506)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x1359b0 in ig['Image']['cache'])ig['Image']['cache'][_0x1359b0]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x4610df){
this['_loadMetrics'](this['data']),this['parent'](_0x4610df),this['height']-=0x2;

},'widthForString':function(_0x39c4ed){
if(-0x1!==_0x39c4ed['indexOf']('\x0a')){
_0x39c4ed=_0x39c4ed['split']('\x0a');
for(var _0x39556b=0x0,_0x323f86=0x0;
_0x323f86<_0x39c4ed['length'];
_0x323f86++)_0x39556b=Math['max'](_0x39556b,this['_widthForLine'](_0x39c4ed[_0x323f86]));
return _0x39556b;

}return this['_widthForLine'](_0x39c4ed);

},'_widthForLine':function(_0x1d289b){
for(var _0x5bcbff=0x0,_0x24f632=0x0;
_0x24f632<_0x1d289b['length'];
_0x24f632++)_0x5bcbff+=this['widthMap'][_0x1d289b['charCodeAt'](_0x24f632)-this['firstChar']];
return 0x0<_0x1d289b['length']&&(_0x5bcbff+=this['letterSpacing']*(_0x1d289b['length']-0x1)),_0x5bcbff;

},'heightForString':function(_0x3c6ba8){
return _0x3c6ba8['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x424b67,_0x537ed9,_0x505046,_0x5b18b4){
'string'!=typeof _0x424b67&&(_0x424b67=_0x424b67['toString']());
if(-0x1!==_0x424b67['indexOf']('\x0a')){
_0x424b67=_0x424b67['split']('\x0a');
for(var _0x3f176d=this['height']+this['lineSpacing'],_0x2af19b=0x0;
_0x2af19b<_0x424b67['length'];
_0x2af19b++)this['draw'](_0x424b67[_0x2af19b],_0x537ed9,_0x505046+_0x2af19b*_0x3f176d,_0x5b18b4);

}else{
if(_0x5b18b4==ig['Font']['ALIGN']['RIGHT']||_0x5b18b4==ig['Font']['ALIGN']['CENTER'])_0x2af19b=this['_widthForLine'](_0x424b67),_0x537ed9-=_0x5b18b4==ig['Font']['ALIGN']['CENTER']?_0x2af19b/0x2:_0x2af19b;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x2af19b=0x0;
_0x2af19b<_0x424b67['length'];
_0x2af19b++)_0x5b18b4=_0x424b67['charCodeAt'](_0x2af19b),_0x537ed9+=this['_drawChar'](_0x5b18b4-this['firstChar'],_0x537ed9,_0x505046);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x424b67['length'];

}
},'_drawChar':function(_0x16802a,_0xec22b,_0x17b419){
if(!this['loaded']||0x0>_0x16802a||_0x16802a>=this['indices']['length'])return 0x0;
var _0x501868=ig['system']['scale'],_0x4f1536=this['widthMap'][_0x16802a]*_0x501868,_0x1c0c9c=this['height']*_0x501868;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x16802a]*_0x501868,0x0,_0x4f1536,_0x1c0c9c,ig['system']['getDrawPos'](_0xec22b),ig['system']['getDrawPos'](_0x17b419),_0x4f1536,_0x1c0c9c),this['widthMap'][_0x16802a]+this['letterSpacing'];

},'_loadMetrics':function(_0x241d3a){
this['widthMap']=[],this['indices']=[];
for(var _0x8ae289=ig['getImagePixels'](_0x241d3a,0x0,_0x241d3a['height']-0x1,_0x241d3a['width'],0x1),_0x59efca=0x0,_0x4b9fee=0x0;
_0x4b9fee<_0x241d3a['width'];
_0x4b9fee++){
var _0x3b348d=0x4*_0x4b9fee+0x3;
0x7f<_0x8ae289['data'][_0x3b348d]?_0x59efca++:0x80>_0x8ae289['data'][_0x3b348d]&&_0x59efca&&(this['widthMap']['push'](_0x59efca),this['indices']['push'](_0x4b9fee-_0x59efca),_0x59efca=0x0);

}this['widthMap']['push'](_0x59efca),this['indices']['push'](_0x4b9fee-_0x59efca);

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
for(var _0x22f50a=new Audio(),_0x1f048f=0x0;
_0x1f048f<ig['Sound']['use']['length'];
_0x1f048f++){
var _0x66001e=ig['Sound']['use'][_0x1f048f];
if(_0x22f50a['canPlayType'](_0x66001e['mime'])){
this['format']=_0x66001e;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1),ig['Sound']['enabled']&&ig['Sound']['useWebAudio']&&(this['audioContext']=new AudioContext(),this['boundWebAudioUnlock']=this['unlockWebAudio']['bind'](this),ig['system']['canvas']['addEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1));

}
},'unlockWebAudio':function(){
ig['system']['canvas']['removeEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['removeEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1);
var _0xa8af68=this['audioContext']['createBuffer'](0x1,0x1,0x5622),_0x5c05f3=this['audioContext']['createBufferSource']();
_0x5c05f3['buffer']=_0xa8af68,_0x5c05f3['connect'](this['audioContext']['destination']),_0x5c05f3['start'](0x0);

},'load':function(_0x59634b,_0x445905,_0x19dd7b){
return _0x445905&&ig['Sound']['useWebAudio']?this['loadWebAudio'](_0x59634b,_0x445905,_0x19dd7b):this['loadHTML5Audio'](_0x59634b,_0x445905,_0x19dd7b);

},'loadWebAudio':function(_0x12f2c1,_0x3bd3b4,_0x386506){
_0x3bd3b4=ig['prefix']+_0x12f2c1['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x12f2c1])return this['clips'][_0x12f2c1];
var _0x2ee675=new ig['Sound']['WebAudioSource']();
this['clips'][_0x12f2c1]=_0x2ee675;
var _0x316672=new XMLHttpRequest();
_0x316672['open']('GET',_0x3bd3b4,!0x0),_0x316672['responseType']='arraybuffer';
var _0x403f44=this;
return _0x316672['onload']=function(_0x2b144c){
_0x403f44['audioContext']['decodeAudioData'](_0x316672['response'],function(_0x46ee9a){
_0x2ee675['buffer']=_0x46ee9a,_0x386506&&_0x386506(_0x12f2c1,!0x0,_0x2b144c);

},function(_0x5d915d){
_0x386506&&_0x386506(_0x12f2c1,!0x1,_0x5d915d);

});

},_0x316672['onerror']=function(_0x2632aa){
_0x386506&&_0x386506(_0x12f2c1,!0x1,_0x2632aa);

},_0x316672['send'](),_0x2ee675;

},'loadHTML5Audio':function(_0x154635,_0x22238c,_0x4f207a){
var _0x380176=ig['prefix']+_0x154635['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x154635]){
if(this['clips'][_0x154635]instanceof ig['Sound']['WebAudioSource'])return this['clips'][_0x154635];
if(_0x22238c&&this['clips'][_0x154635]['length']<ig['Sound']['channels'])for(_0x22238c=this['clips'][_0x154635]['length'];
_0x22238c<ig['Sound']['channels'];
_0x22238c++){
var _0x13db4a=new Audio(_0x380176);
_0x13db4a['load'](),this['clips'][_0x154635]['push'](_0x13db4a);

}return this['clips'][_0x154635][0x0];

}var _0x3d5697=new Audio(_0x380176);
_0x4f207a&&(ig['ua']['mobile']?setTimeout(function(){
_0x4f207a(_0x154635,!0x0,null);

},0x0):(_0x3d5697['addEventListener']('canplaythrough',function _0x38fda2(_0x28a736){
_0x3d5697['removeEventListener']('canplaythrough',_0x38fda2,!0x1),_0x4f207a(_0x154635,!0x0,_0x28a736);

},!0x1),_0x3d5697['addEventListener']('error',function(_0x31f0fc){
_0x4f207a(_0x154635,!0x1,_0x31f0fc);

},!0x1))),_0x3d5697['preload']='auto',_0x3d5697['load'](),this['clips'][_0x154635]=[_0x3d5697];
if(_0x22238c){
for(_0x22238c=0x1;
_0x22238c<ig['Sound']['channels'];
_0x22238c++)_0x13db4a=new Audio(_0x380176),_0x13db4a['load'](),this['clips'][_0x154635]['push'](_0x13db4a);

}return _0x3d5697;

},'get':function(_0x558818){
if((_0x558818=this['clips'][_0x558818])&&_0x558818 instanceof ig['Sound']['WebAudioSource'])return _0x558818;
for(var _0x714127=0x0,_0x45e4e3;
_0x45e4e3=_0x558818[_0x714127++];
)if(_0x45e4e3['paused']||_0x45e4e3['ended'])return _0x45e4e3['ended']&&(_0x45e4e3['currentTime']=0x0),_0x45e4e3;
return _0x558818[0x0]['pause'](),_0x558818[0x0]['currentTime']=0x0,_0x558818[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
});

},'add':function(_0x15e69d,_0x5e8db7){
if(ig['Sound']['enabled']){
var _0x1cb58c=_0x15e69d instanceof ig['Sound']?_0x15e69d['path']:_0x15e69d,_0x2dd6b0=ig['soundManager']['load'](_0x1cb58c,!0x1);
if(_0x2dd6b0 instanceof ig['Sound']['WebAudioSource'])throw ig['system']['stopRunLoop'](),'Sound\x20\x27'+_0x1cb58c+'\x27\x20loaded\x20as\x20Multichannel\x20but\x20used\x20for\x20Music.\x20Set\x20the\x20multiChannel\x20param\x20to\x20false\x20when\x20loading,\x20e.g.:\x20new\x20ig.Sound(path,\x20false)';
_0x2dd6b0['loop']=this['_loop'],_0x2dd6b0['volume']=this['_volume'],_0x2dd6b0['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x2dd6b0),_0x5e8db7&&(this['namedTracks'][_0x5e8db7]=_0x2dd6b0),this['currentTrack']||(this['currentTrack']=_0x2dd6b0);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x268905){
if(_0x268905&&this['namedTracks'][_0x268905])_0x268905=this['namedTracks'][_0x268905],_0x268905!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x268905);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0xc77ad){
this['_loop']=_0xc77ad;
for(var _0x1f4e79 in this['tracks'])this['tracks'][_0x1f4e79]['loop']=_0xc77ad;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x576e33){
this['_volume']=_0x576e33['limit'](0x0,0x1);
for(var _0x319620 in this['tracks'])this['tracks'][_0x319620]['volume']=this['_volume'];

},'fadeOut':function(_0x419d62){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['_fadeTimer']=new ig['Timer'](_0x419d62),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x437b41=this['_fadeTimer']['delta']()['map'](-this['_fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x437b41?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x437b41;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'_loop':!0x1,'init':function(_0xcc3859,_0x26d2c4){
this['path']=_0xcc3859,this['multiChannel']=!0x1!==_0x26d2c4,Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
}),this['load']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x5bf1b3){
this['_loop']=_0x5bf1b3,this['currentClip']&&(this['currentClip']['loop']=_0x5bf1b3);

},'load':function(_0x1881bf){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x1881bf):ig['addResource'](this):_0x1881bf&&_0x1881bf(this['path'],!0x0);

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
var _0x1428b5=ig['soundManager']['audioContext']['createBufferSource']();
_0x1428b5['buffer']=this['buffer'],_0x1428b5['connect'](this['gain']),_0x1428b5['loop']=this['_loop'];
var _0x3d014e=this;
this['sources']['push'](_0x1428b5),_0x1428b5['onended']=function(){
_0x3d014e['sources']['erase'](_0x1428b5);

},_0x1428b5['start'](0x0);

}
},'pause':function(){
for(var _0x24ec0d=0x0;
_0x24ec0d<this['sources']['length'];
_0x24ec0d++)try{
this['sources'][_0x24ec0d]['stop']();

}catch(_0x1ac054){

}
},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x1aed77){
this['_loop']=_0x1aed77;
for(var _0x256645=0x0;
_0x256645<this['sources']['length'];
_0x256645++)this['sources'][_0x256645]['loop']=_0x1aed77;

},'getVolume':function(){
return this['gain']['gain']['value'];

},'setVolume':function(_0x8a382a){
this['gain']['gain']['value']=_0x8a382a;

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x3e332f,_0x5181ae){
this['gameClass']=_0x3e332f,this['resources']=_0x5181ae,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x1795a9=0x0;
_0x1795a9<this['resources']['length'];
_0x1795a9++)this['_unloaded']['push'](this['resources'][_0x1795a9]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x197bce=0x0;
_0x197bce<this['resources']['length'];
_0x197bce++)this['loadResource'](this['resources'][_0x197bce]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x133b93){
_0x133b93['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']),ig['system']['setGame'](this['gameClass']));

},'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
var _0x3c2d7b=ig['system']['scale'],_0x26a0f9=(0.6*ig['system']['width'])['floor'](),_0x3afc11=(0.1*ig['system']['height'])['floor'](),_0x8517c1=(0.5*ig['system']['width']-_0x26a0f9/0x2)['floor'](),_0x2f8f1c=(0.5*ig['system']['height']-_0x3afc11/0x2)['floor']();
ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x8517c1*_0x3c2d7b,_0x2f8f1c*_0x3c2d7b,_0x26a0f9*_0x3c2d7b,_0x3afc11*_0x3c2d7b),ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](_0x8517c1*_0x3c2d7b+_0x3c2d7b,_0x2f8f1c*_0x3c2d7b+_0x3c2d7b,_0x26a0f9*_0x3c2d7b-_0x3c2d7b-_0x3c2d7b,_0x3afc11*_0x3c2d7b-_0x3c2d7b-_0x3c2d7b),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x8517c1*_0x3c2d7b,_0x2f8f1c*_0x3c2d7b,_0x26a0f9*_0x3c2d7b*this['_drawStatus'],_0x3afc11*_0x3c2d7b);

},'_loadCallback':function(_0x55d935,_0x22cd67){
if(_0x22cd67)this['_unloaded']['erase'](_0x55d935);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x55d935;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x5d7071){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x5d7071||0x0;

},'set':function(_0x546df6){
this['target']=_0x546df6||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x397098=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x397098;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x3c0589=Date['now']();
ig['Timer']['time']+=Math['min']((_0x3c0589-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x3c0589;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x5eba31,_0xd92c1a,_0x11cbcc,_0x297d68,_0x3ec16f){
this['fps']=_0xd92c1a,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x5eba31),this['resize'](_0x11cbcc,_0x297d68,_0x3ec16f),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x2b00b9,_0x4885ee,_0x18e74b){
this['width']=_0x2b00b9,this['height']=_0x4885ee,this['scale']=_0x18e74b||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x168fad){
this['running']?this['newGameClass']=_0x168fad:this['setGameNow'](_0x168fad);

},'setGameNow':function(_0xf88c62){
ig['game']=new _0xf88c62(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x3d7b19){
if('function'==typeof _0x3d7b19['run'])this['delegate']=_0x3d7b19,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x4e4716){
this['context']['fillStyle']=_0x4e4716,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x918247){
return Math['round'](_0x918247)*this['scale'];

},'SMOOTH':function(_0x1b7fe1){
return Math['round'](_0x1b7fe1*this['scale']);

},'SUBPIXEL':function(_0xe93c83){
return _0xe93c83*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x3ec721,_0x5d0d17){
ig['setVendorAttribute'](_0x5d0d17,'imageSmoothingEnabled',!0x1),_0x3ec721['style']['imageRendering']='-moz-crisp-edges',_0x3ec721['style']['imageRendering']='-o-crisp-edges',_0x3ec721['style']['imageRendering']='-webkit-optimize-contrast',_0x3ec721['style']['imageRendering']='crisp-edges',_0x3ec721['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x16b625,_0xf67f4d){
ig['setVendorAttribute'](_0xf67f4d,'imageSmoothingEnabled',!0x0),_0x16b625['style']['imageRendering']='',_0x16b625['style']['msInterpolationMode']='';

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

},'mousewheel':function(_0xf1ba6e){
var _0x46125c=this['bindings'][0x0>_0xf1ba6e['deltaY']?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x46125c&&(this['actions'][_0x46125c]=!0x0,this['presses'][_0x46125c]=!0x0,this['delayedKeyup'][_0x46125c]=!0x0,_0xf1ba6e['stopPropagation'](),_0xf1ba6e['preventDefault']());

},'mousemove':function(_0x4f01cf){
var _0x9cf846=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']),_0x3733e9={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3733e9=ig['system']['canvas']['getBoundingClientRect']()),_0x4f01cf=_0x4f01cf['touches']?_0x4f01cf['touches'][0x0]:_0x4f01cf,this['mouse']['x']=(_0x4f01cf['clientX']-_0x3733e9['left'])/_0x9cf846,this['mouse']['y']=(_0x4f01cf['clientY']-_0x3733e9['top'])/_0x9cf846;

},'contextmenu':function(_0x5bd0dd){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x5bd0dd['stopPropagation'](),_0x5bd0dd['preventDefault']());

},'keydown':function(_0x5f1143){
var _0x39e1b1=_0x5f1143['target']['tagName'];
if(!('INPUT'==_0x39e1b1||'TEXTAREA'==_0x39e1b1)){
if(_0x39e1b1='keydown'==_0x5f1143['type']?_0x5f1143['keyCode']:0x2==_0x5f1143['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x39e1b1&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0x5f1143['type']||'mousedown'==_0x5f1143['type'])&&this['mousemove'](_0x5f1143),_0x39e1b1=this['bindings'][_0x39e1b1])this['actions'][_0x39e1b1]=!0x0,this['locks'][_0x39e1b1]||(this['presses'][_0x39e1b1]=!0x0,this['locks'][_0x39e1b1]=!0x0),_0x5f1143['preventDefault']();

}
},'keyup':function(_0x36dd2b){
var _0x5db13b=_0x36dd2b['target']['tagName'];
if(!('INPUT'==_0x5db13b||'TEXTAREA'==_0x5db13b)){
if(_0x5db13b=this['bindings']['keyup'==_0x36dd2b['type']?_0x36dd2b['keyCode']:0x2==_0x36dd2b['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x5db13b]=!0x0,_0x36dd2b['preventDefault']();

}
},'devicemotion':function(_0x3dd2ce){
this['accel']=_0x3dd2ce['accelerationIncludingGravity'];

},'bind':function(_0x3966d4,_0x3c2788){
0x0>_0x3966d4?this['initMouse']():0x0<_0x3966d4&&this['initKeyboard'](),this['bindings'][_0x3966d4]=_0x3c2788;

},'bindTouch':function(_0x1a6212,_0x109b99){
var _0x25e16=ig['$'](_0x1a6212),_0x3329f9=this;
_0x25e16['addEventListener']('touchstart',function(_0xe6da6){
_0x3329f9['touchStart'](_0xe6da6,_0x109b99);

},!0x1),_0x25e16['addEventListener']('touchend',function(_0x15fe33){
_0x3329f9['touchEnd'](_0x15fe33,_0x109b99);

},!0x1),_0x25e16['addEventListener']('MSPointerDown',function(_0x435322){
_0x3329f9['touchStart'](_0x435322,_0x109b99);

},!0x1),_0x25e16['addEventListener']('MSPointerUp',function(_0x362657){
_0x3329f9['touchEnd'](_0x362657,_0x109b99);

},!0x1);

},'unbind':function(_0x275955){
this['delayedKeyup'][this['bindings'][_0x275955]]=!0x0,this['bindings'][_0x275955]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x3bc2fc){
return this['actions'][_0x3bc2fc];

},'pressed':function(_0x5aa262){
return this['presses'][_0x5aa262];

},'released':function(_0x44c67d){
return!!this['delayedKeyup'][_0x44c67d];

},'clearPressed':function(){
for(var _0x5f45cf in this['delayedKeyup'])this['actions'][_0x5f45cf]=!0x1,this['locks'][_0x5f45cf]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x58d08a,_0x59c69d){
return this['actions'][_0x59c69d]=!0x0,this['presses'][_0x59c69d]=!0x0,_0x58d08a['stopPropagation'](),_0x58d08a['preventDefault'](),!0x1;

},'touchEnd':function(_0x5e513c,_0x322a84){
return this['delayedKeyup'][_0x322a84]=!0x0,_0x5e513c['stopPropagation'](),_0x5e513c['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x2efce5,_0x2318e8,_0x7c7b44,_0x48117e,_0x97d138,_0xa25538,_0x358558){
ig['system']=new ig['System'](_0x2efce5,_0x7c7b44,_0x48117e,_0x97d138,_0xa25538||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x358558||ig['Loader'])(_0x2318e8,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x3ec75a,_0x49d429,_0xaa4746){
this['width']=_0x49d429,this['height']=_0xaa4746,this['image']=new ig['Image'](_0x3ec75a);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frameTime':0x0,'frame':0x0,'tile':0x0,'stop':!0x1,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x42d8dd,_0x1dff89,_0x1fa150,_0x1f2df4){
this['sheet']=_0x42d8dd,this['pivot']={
'x':_0x42d8dd['width']/0x2,'y':_0x42d8dd['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x1dff89,this['sequence']=_0x1fa150,this['stop']=!!_0x1f2df4,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x508117){
this['timer']['set'](this['frameTime']*-_0x508117-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x583efd=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x583efd/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x583efd%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x299b88,_0x4548ce){
var _0x5e4fed=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x299b88>ig['system']['width']||_0x4548ce>ig['system']['height']||(0x0>_0x299b88+_0x5e4fed||0x0>_0x4548ce+_0x5e4fed)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x299b88,_0x4548ce,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x299b88+this['pivot']['x']),ig['system']['getDrawPos'](_0x4548ce+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x413e78,_0xcb1661,_0x57cebd){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x413e78,this['pos']['y']=this['last']['y']=_0xcb1661,ig['merge'](this,_0x57cebd);

},'reset':function(_0x28d286,_0x52845f,_0x3fce53){
var _0x53cd80=this['constructor']['prototype'];
this['pos']['x']=_0x28d286,this['pos']['y']=_0x52845f,this['last']['x']=_0x28d286,this['last']['y']=_0x52845f,this['vel']['x']=_0x53cd80['vel']['x'],this['vel']['y']=_0x53cd80['vel']['y'],this['accel']['x']=_0x53cd80['accel']['x'],this['accel']['y']=_0x53cd80['accel']['y'],this['health']=_0x53cd80['health'],this['_killed']=_0x53cd80['_killed'],this['standing']=_0x53cd80['standing'],this['type']=_0x53cd80['type'],this['checkAgainst']=_0x53cd80['checkAgainst'],this['collides']=_0x53cd80['collides'],ig['merge'](this,_0x3fce53);

},'addAnim':function(_0x352cc7,_0x90a5f6,_0x520fc1,_0x31f859){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x352cc7+'\x20to.';
return _0x90a5f6=new ig['Animation'](this['animSheet'],_0x90a5f6,_0x520fc1,_0x31f859),this['anims'][_0x352cc7]=_0x90a5f6,this['currentAnim']||(this['currentAnim']=_0x90a5f6),_0x90a5f6;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x1ae43c=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x1ae43c),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x57f020,_0x3fc58a,_0x232b7e,_0x516c5c){
return _0x3fc58a?(_0x57f020+_0x3fc58a*ig['system']['tick'])['limit'](-_0x516c5c,_0x516c5c):_0x232b7e?(_0x3fc58a=_0x232b7e*ig['system']['tick'],0x0<_0x57f020-_0x3fc58a?_0x57f020-_0x3fc58a:0x0>_0x57f020+_0x3fc58a?_0x57f020+_0x3fc58a:0x0):_0x57f020['limit'](-_0x516c5c,_0x516c5c);

},'handleMovementTrace':function(_0x5834b4){
this['standing']=!0x1,_0x5834b4['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x5834b4['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x5834b4['collision']['slope']){
var _0x1e46dd=_0x5834b4['collision']['slope'];
if(0x0<this['bounciness']){
var _0x41f105=this['vel']['x']*_0x1e46dd['nx']+this['vel']['y']*_0x1e46dd['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x1e46dd['nx']*_0x41f105)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x1e46dd['ny']*_0x41f105)*this['bounciness'];

}else _0x41f105=(this['vel']['x']*_0x1e46dd['x']+this['vel']['y']*_0x1e46dd['y'])/(_0x1e46dd['x']*_0x1e46dd['x']+_0x1e46dd['y']*_0x1e46dd['y']),this['vel']['x']=_0x1e46dd['x']*_0x41f105,this['vel']['y']=_0x1e46dd['y']*_0x41f105,_0x1e46dd=Math['atan2'](_0x1e46dd['x'],_0x1e46dd['y']),_0x1e46dd>this['slopeStanding']['min']&&_0x1e46dd<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x5834b4['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x41152b){
this['health']-=_0x41152b,0x0>=this['health']&&this['kill']();

},'touches':function(_0x284d48){
return!(this['pos']['x']>=_0x284d48['pos']['x']+_0x284d48['size']['x']||this['pos']['x']+this['size']['x']<=_0x284d48['pos']['x']||this['pos']['y']>=_0x284d48['pos']['y']+_0x284d48['size']['y']||this['pos']['y']+this['size']['y']<=_0x284d48['pos']['y']);

},'distanceTo':function(_0x2a0e14){
var _0x333b18=this['pos']['x']+this['size']['x']/0x2-(_0x2a0e14['pos']['x']+_0x2a0e14['size']['x']/0x2);
return _0x2a0e14=this['pos']['y']+this['size']['y']/0x2-(_0x2a0e14['pos']['y']+_0x2a0e14['size']['y']/0x2),Math['sqrt'](_0x333b18*_0x333b18+_0x2a0e14*_0x2a0e14);

},'angleTo':function(_0x3d5d6e){
return Math['atan2'](_0x3d5d6e['pos']['y']+_0x3d5d6e['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x3d5d6e['pos']['x']+_0x3d5d6e['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x562b8d,_0x27cf2a){
_0x562b8d['checkAgainst']&_0x27cf2a['type']&&_0x562b8d['check'](_0x27cf2a),_0x27cf2a['checkAgainst']&_0x562b8d['type']&&_0x27cf2a['check'](_0x562b8d),_0x562b8d['collides']&&_0x27cf2a['collides']&&_0x562b8d['collides']+_0x27cf2a['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x562b8d,_0x27cf2a);

},ig['Entity']['solveCollision']=function(_0x20ba5a,_0x4e436d){
var _0x4db01c=null;
if(_0x20ba5a['collides']==ig['Entity']['COLLIDES']['LITE']||_0x4e436d['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4db01c=_0x20ba5a;
else{
if(_0x4e436d['collides']==ig['Entity']['COLLIDES']['LITE']||_0x20ba5a['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4db01c=_0x4e436d;

}_0x20ba5a['last']['x']+_0x20ba5a['size']['x']>_0x4e436d['last']['x']&&_0x20ba5a['last']['x']<_0x4e436d['last']['x']+_0x4e436d['size']['x']?(_0x20ba5a['last']['y']<_0x4e436d['last']['y']?ig['Entity']['seperateOnYAxis'](_0x20ba5a,_0x4e436d,_0x4db01c):ig['Entity']['seperateOnYAxis'](_0x4e436d,_0x20ba5a,_0x4db01c),_0x20ba5a['collideWith'](_0x4e436d,'y'),_0x4e436d['collideWith'](_0x20ba5a,'y')):_0x20ba5a['last']['y']+_0x20ba5a['size']['y']>_0x4e436d['last']['y']&&_0x20ba5a['last']['y']<_0x4e436d['last']['y']+_0x4e436d['size']['y']&&(_0x20ba5a['last']['x']<_0x4e436d['last']['x']?ig['Entity']['seperateOnXAxis'](_0x20ba5a,_0x4e436d,_0x4db01c):ig['Entity']['seperateOnXAxis'](_0x4e436d,_0x20ba5a,_0x4db01c),_0x20ba5a['collideWith'](_0x4e436d,'x'),_0x4e436d['collideWith'](_0x20ba5a,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x6ea763,_0xf2f2ba,_0x53abd0){
var _0x58259a=_0x6ea763['pos']['x']+_0x6ea763['size']['x']-_0xf2f2ba['pos']['x'];
_0x53abd0?(_0x53abd0['vel']['x']=-_0x53abd0['vel']['x']*_0x53abd0['bounciness']+(_0x6ea763===_0x53abd0?_0xf2f2ba:_0x6ea763)['vel']['x'],_0xf2f2ba=ig['game']['collisionMap']['trace'](_0x53abd0['pos']['x'],_0x53abd0['pos']['y'],_0x53abd0==_0x6ea763?-_0x58259a:_0x58259a,0x0,_0x53abd0['size']['x'],_0x53abd0['size']['y']),_0x53abd0['pos']['x']=_0xf2f2ba['pos']['x']):(_0x53abd0=(_0x6ea763['vel']['x']-_0xf2f2ba['vel']['x'])/0x2,_0x6ea763['vel']['x']=-_0x53abd0,_0xf2f2ba['vel']['x']=_0x53abd0,_0x53abd0=ig['game']['collisionMap']['trace'](_0x6ea763['pos']['x'],_0x6ea763['pos']['y'],-_0x58259a/0x2,0x0,_0x6ea763['size']['x'],_0x6ea763['size']['y']),_0x6ea763['pos']['x']=Math['floor'](_0x53abd0['pos']['x']),_0x6ea763=ig['game']['collisionMap']['trace'](_0xf2f2ba['pos']['x'],_0xf2f2ba['pos']['y'],_0x58259a/0x2,0x0,_0xf2f2ba['size']['x'],_0xf2f2ba['size']['y']),_0xf2f2ba['pos']['x']=Math['ceil'](_0x6ea763['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x491d29,_0x283e6f,_0x4eb9ec){
var _0x1024e8=_0x491d29['pos']['y']+_0x491d29['size']['y']-_0x283e6f['pos']['y'];
if(_0x4eb9ec){
_0x283e6f=_0x491d29===_0x4eb9ec?_0x283e6f:_0x491d29,_0x4eb9ec['vel']['y']=-_0x4eb9ec['vel']['y']*_0x4eb9ec['bounciness']+_0x283e6f['vel']['y'];
var _0x42981a=0x0;
_0x4eb9ec==_0x491d29&&Math['abs'](_0x4eb9ec['vel']['y']-_0x283e6f['vel']['y'])<_0x4eb9ec['minBounceVelocity']&&(_0x4eb9ec['standing']=!0x0,_0x42981a=_0x283e6f['vel']['x']*ig['system']['tick']),_0x491d29=ig['game']['collisionMap']['trace'](_0x4eb9ec['pos']['x'],_0x4eb9ec['pos']['y'],_0x42981a,_0x4eb9ec==_0x491d29?-_0x1024e8:_0x1024e8,_0x4eb9ec['size']['x'],_0x4eb9ec['size']['y']),_0x4eb9ec['pos']['y']=_0x491d29['pos']['y'],_0x4eb9ec['pos']['x']=_0x491d29['pos']['x'];

}else ig['game']['gravity']&&(_0x283e6f['standing']||0x0<_0x491d29['vel']['y'])?(_0x4eb9ec=ig['game']['collisionMap']['trace'](_0x491d29['pos']['x'],_0x491d29['pos']['y'],0x0,-(_0x491d29['pos']['y']+_0x491d29['size']['y']-_0x283e6f['pos']['y']),_0x491d29['size']['x'],_0x491d29['size']['y']),_0x491d29['pos']['y']=_0x4eb9ec['pos']['y'],0x0<_0x491d29['bounciness']&&_0x491d29['vel']['y']>_0x491d29['minBounceVelocity']?_0x491d29['vel']['y']*=-_0x491d29['bounciness']:(_0x491d29['standing']=!0x0,_0x491d29['vel']['y']=0x0)):(_0x4eb9ec=(_0x491d29['vel']['y']-_0x283e6f['vel']['y'])/0x2,_0x491d29['vel']['y']=-_0x4eb9ec,_0x283e6f['vel']['y']=_0x4eb9ec,_0x42981a=_0x283e6f['vel']['x']*ig['system']['tick'],_0x4eb9ec=ig['game']['collisionMap']['trace'](_0x491d29['pos']['x'],_0x491d29['pos']['y'],_0x42981a,-_0x1024e8/0x2,_0x491d29['size']['x'],_0x491d29['size']['y']),_0x491d29['pos']['y']=_0x4eb9ec['pos']['y'],_0x491d29=ig['game']['collisionMap']['trace'](_0x283e6f['pos']['x'],_0x283e6f['pos']['y'],0x0,_0x1024e8/0x2,_0x283e6f['size']['x'],_0x283e6f['size']['y']),_0x283e6f['pos']['y']=_0x491d29['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'pxWidth':0x1,'pxHeight':0x1,'data':[[]],'name':null,'init':function(_0x25a68a,_0x4de06b){
this['tilesize']=_0x25a68a,this['data']=_0x4de06b,this['height']=_0x4de06b['length'],this['width']=_0x4de06b[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x43917a,_0x2936ec){
var _0x318189=Math['floor'](_0x43917a/this['tilesize']),_0x53ba41=Math['floor'](_0x2936ec/this['tilesize']);
return 0x0<=_0x318189&&_0x318189<this['width']&&0x0<=_0x53ba41&&_0x53ba41<this['height']?this['data'][_0x53ba41][_0x318189]:0x0;

},'setTile':function(_0x221ecf,_0x39219c,_0x3ce5ff){
_0x221ecf=Math['floor'](_0x221ecf/this['tilesize']),_0x39219c=Math['floor'](_0x39219c/this['tilesize']),0x0<=_0x221ecf&&_0x221ecf<this['width']&&0x0<=_0x39219c&&_0x39219c<this['height']&&(this['data'][_0x39219c][_0x221ecf]=_0x3ce5ff);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x365e1e,_0xb54041,_0x1fe650){
this['parent'](_0x365e1e,_0xb54041),this['tiledef']=_0x1fe650||ig['CollisionMap']['defaultTileDef'];
for(var _0x3a8389 in this['tiledef'])_0x3a8389|0x0>this['lastSlope']&&(this['lastSlope']=_0x3a8389|0x0);

},'trace':function(_0x253043,_0x261632,_0x370b40,_0x5c11e3,_0x655a03,_0x4c8600){
var _0x5888b8={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x253043,'y':_0x261632
},'tile':{
'x':0x0,'y':0x0
}
},_0x3ac127=Math['ceil']((Math['max'](Math['abs'](_0x370b40),Math['abs'](_0x5c11e3))+0.1)/this['tilesize']);
if(0x1<_0x3ac127){
for(var _0x3c0953=_0x370b40/_0x3ac127,_0x5db1ff=_0x5c11e3/_0x3ac127,_0x138c9f=0x0;
_0x138c9f<_0x3ac127&&(_0x3c0953||_0x5db1ff)&&!(this['_traceStep'](_0x5888b8,_0x253043,_0x261632,_0x3c0953,_0x5db1ff,_0x655a03,_0x4c8600,_0x370b40,_0x5c11e3,_0x138c9f),_0x253043=_0x5888b8['pos']['x'],_0x261632=_0x5888b8['pos']['y'],_0x5888b8['collision']['x']&&(_0x370b40=_0x3c0953=0x0),_0x5888b8['collision']['y']&&(_0x5c11e3=_0x5db1ff=0x0),_0x5888b8['collision']['slope']);
_0x138c9f++);

}else this['_traceStep'](_0x5888b8,_0x253043,_0x261632,_0x370b40,_0x5c11e3,_0x655a03,_0x4c8600,_0x370b40,_0x5c11e3,0x0);
return _0x5888b8;

},'_traceStep':function(_0x2cf458,_0x121e13,_0x2bbac1,_0x5b8493,_0x31a35b,_0x5df240,_0x5d9aab,_0x50245a,_0x4cdfa9,_0x305eb6){
_0x2cf458['pos']['x']+=_0x5b8493,_0x2cf458['pos']['y']+=_0x31a35b;
var _0x37189d=0x0;
if(_0x5b8493){
var _0xa017e7=0x0<_0x5b8493?_0x5df240:0x0,_0xbf1f0b=0x0>_0x5b8493?this['tilesize']:0x0,_0x37189d=Math['max'](Math['floor'](_0x2bbac1/this['tilesize']),0x0),_0x44e496=Math['min'](Math['ceil']((_0x2bbac1+_0x5d9aab)/this['tilesize']),this['height']);
_0x5b8493=Math['floor']((_0x2cf458['pos']['x']+_0xa017e7)/this['tilesize']);
var _0x3e0f38=Math['floor']((_0x121e13+_0xa017e7)/this['tilesize']);
if(0x0<_0x305eb6||_0x5b8493==_0x3e0f38||0x0>_0x3e0f38||_0x3e0f38>=this['width'])_0x3e0f38=-0x1;
if(0x0<=_0x5b8493&&_0x5b8493<this['width']){
for(var _0xb974bb=_0x37189d;
_0xb974bb<_0x44e496&&!(-0x1!=_0x3e0f38&&(_0x37189d=this['data'][_0xb974bb][_0x3e0f38],0x1<_0x37189d&&_0x37189d<=this['lastSlope']&&this['_checkTileDef'](_0x2cf458,_0x37189d,_0x121e13,_0x2bbac1,_0x50245a,_0x4cdfa9,_0x5df240,_0x5d9aab,_0x3e0f38,_0xb974bb)));
_0xb974bb++)if(_0x37189d=this['data'][_0xb974bb][_0x5b8493],0x1==_0x37189d||_0x37189d>this['lastSlope']||0x1<_0x37189d&&this['_checkTileDef'](_0x2cf458,_0x37189d,_0x121e13,_0x2bbac1,_0x50245a,_0x4cdfa9,_0x5df240,_0x5d9aab,_0x5b8493,_0xb974bb)){
if(0x1<_0x37189d&&_0x37189d<=this['lastSlope']&&_0x2cf458['collision']['slope'])break;
_0x2cf458['collision']['x']=!0x0,_0x2cf458['tile']['x']=_0x37189d,_0x121e13=_0x2cf458['pos']['x']=_0x5b8493*this['tilesize']-_0xa017e7+_0xbf1f0b,_0x50245a=0x0;
break;

}
}
}if(_0x31a35b){
_0xa017e7=0x0<_0x31a35b?_0x5d9aab:0x0,_0x31a35b=0x0>_0x31a35b?this['tilesize']:0x0,_0x37189d=Math['max'](Math['floor'](_0x2cf458['pos']['x']/this['tilesize']),0x0),_0xbf1f0b=Math['min'](Math['ceil']((_0x2cf458['pos']['x']+_0x5df240)/this['tilesize']),this['width']),_0xb974bb=Math['floor']((_0x2cf458['pos']['y']+_0xa017e7)/this['tilesize']),_0x44e496=Math['floor']((_0x2bbac1+_0xa017e7)/this['tilesize']);
if(0x0<_0x305eb6||_0xb974bb==_0x44e496||0x0>_0x44e496||_0x44e496>=this['height'])_0x44e496=-0x1;
if(0x0<=_0xb974bb&&_0xb974bb<this['height']){
for(_0x5b8493=_0x37189d;
_0x5b8493<_0xbf1f0b&&!(-0x1!=_0x44e496&&(_0x37189d=this['data'][_0x44e496][_0x5b8493],0x1<_0x37189d&&_0x37189d<=this['lastSlope']&&this['_checkTileDef'](_0x2cf458,_0x37189d,_0x121e13,_0x2bbac1,_0x50245a,_0x4cdfa9,_0x5df240,_0x5d9aab,_0x5b8493,_0x44e496)));
_0x5b8493++)if(_0x37189d=this['data'][_0xb974bb][_0x5b8493],0x1==_0x37189d||_0x37189d>this['lastSlope']||0x1<_0x37189d&&this['_checkTileDef'](_0x2cf458,_0x37189d,_0x121e13,_0x2bbac1,_0x50245a,_0x4cdfa9,_0x5df240,_0x5d9aab,_0x5b8493,_0xb974bb)){
if(0x1<_0x37189d&&_0x37189d<=this['lastSlope']&&_0x2cf458['collision']['slope'])break;
_0x2cf458['collision']['y']=!0x0,_0x2cf458['tile']['y']=_0x37189d,_0x2cf458['pos']['y']=_0xb974bb*this['tilesize']-_0xa017e7+_0x31a35b;
break;

}
}
}
},'_checkTileDef':function(_0x4afa73,_0x1893e2,_0x24b632,_0x56cac4,_0x23d413,_0x35308a,_0x342bc9,_0x4fe54d,_0x4e284d,_0x1030a4){
var _0x53dc3c=this['tiledef'][_0x1893e2];
if(!_0x53dc3c)return!0x1;
_0x1893e2=(_0x53dc3c[0x2]-_0x53dc3c[0x0])*this['tilesize'];
var _0x48c78a=(_0x53dc3c[0x3]-_0x53dc3c[0x1])*this['tilesize'],_0x2f6e62=_0x53dc3c[0x4];
_0x342bc9=_0x24b632+_0x23d413+(0x0>_0x48c78a?_0x342bc9:0x0)-(_0x4e284d+_0x53dc3c[0x0])*this['tilesize'],_0x4fe54d=_0x56cac4+_0x35308a+(0x0<_0x1893e2?_0x4fe54d:0x0)-(_0x1030a4+_0x53dc3c[0x1])*this['tilesize'];
if(0x0<_0x1893e2*_0x4fe54d-_0x48c78a*_0x342bc9){
if(0x0>_0x23d413*-_0x48c78a+_0x35308a*_0x1893e2)return _0x2f6e62;
_0x4e284d=Math['sqrt'](_0x1893e2*_0x1893e2+_0x48c78a*_0x48c78a),_0x1030a4=_0x48c78a/_0x4e284d,_0x4e284d=-_0x1893e2/_0x4e284d;
var _0x31a325=_0x342bc9*_0x1030a4+_0x4fe54d*_0x4e284d,_0x53dc3c=_0x1030a4*_0x31a325,_0x31a325=_0x4e284d*_0x31a325;
if(_0x53dc3c*_0x53dc3c+_0x31a325*_0x31a325>=_0x23d413*_0x23d413+_0x35308a*_0x35308a)return _0x2f6e62||0.5>_0x1893e2*(_0x4fe54d-_0x35308a)-_0x48c78a*(_0x342bc9-_0x23d413);
return _0x4afa73['pos']['x']=_0x24b632+_0x23d413-_0x53dc3c,_0x4afa73['pos']['y']=_0x56cac4+_0x35308a-_0x31a325,_0x4afa73['collision']['slope']={
'x':_0x1893e2,'y':_0x48c78a,'nx':_0x1030a4,'ny':_0x4e284d
},!0x0;

}return!0x1;

}
});
var _0x29bc91=0x1/0x3,_0x5abcd7=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x5abcd7,!0x0],0x6:[0x0,_0x5abcd7,0x1,_0x29bc91,!0x0],0x7:[0x0,_0x29bc91,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x5abcd7,0x1,0x1,0x0,!0x0],0x2b:[_0x29bc91,0x1,_0x5abcd7,0x0,!0x0],0x36:[0x0,0x1,_0x29bc91,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x29bc91,!0x0],0x1c:[0x0,_0x29bc91,0x1,_0x5abcd7,!0x0],0x1d:[0x0,_0x5abcd7,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x29bc91,0x1,!0x0],0x2c:[_0x29bc91,0x0,_0x5abcd7,0x1,!0x0],0x37:[_0x5abcd7,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x29bc91,0x0,0x0,!0x0],0x11:[0x1,_0x5abcd7,0x0,_0x29bc91,!0x0],0x12:[0x1,0x1,0x0,_0x5abcd7,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x29bc91,0x1,0x0,0x0,!0x0],0x29:[_0x5abcd7,0x1,_0x29bc91,0x0,!0x0],0x34:[0x1,0x1,_0x5abcd7,0x0,!0x0],0x26:[0x1,_0x5abcd7,0x0,0x1,!0x0],0x27:[0x1,_0x29bc91,0x0,_0x5abcd7,!0x0],0x28:[0x1,0x0,0x0,_0x29bc91,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x5abcd7,0x1,!0x0],0x2a:[_0x5abcd7,0x0,_0x29bc91,0x1,!0x0],0x35:[_0x29bc91,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x359b80,_0x5ed045,_0x181001,_0x452017){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x359b80+_0x181001,'y':_0x5ed045+_0x452017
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

},'init':function(_0x21b6bc,_0x4baa0a,_0x17333c){
this['parent'](_0x21b6bc,_0x4baa0a),this['setTileset'](_0x17333c);

},'setTileset':function(_0x1bc0f2){
this['tilesetName']=_0x1bc0f2 instanceof ig['Image']?_0x1bc0f2['path']:_0x1bc0f2,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x56026b,_0xee539){
this['scroll']['x']=_0x56026b/this['distance'],this['scroll']['y']=_0xee539/this['distance'];

},'preRenderMapToChunks':function(){
var _0x5da9ef=this['width']*this['tilesize']*ig['system']['scale'],_0x5aa0e2=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x5da9ef,_0x5aa0e2),this['chunkSize']);
var _0x168d92=Math['ceil'](_0x5da9ef/this['chunkSize']),_0x234bec=Math['ceil'](_0x5aa0e2/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x4172e4=0x0;
_0x4172e4<_0x234bec;
_0x4172e4++){
this['preRenderedChunks'][_0x4172e4]=[];
for(var _0x50ac0f=0x0;
_0x50ac0f<_0x168d92;
_0x50ac0f++)this['preRenderedChunks'][_0x4172e4][_0x50ac0f]=this['preRenderChunk'](_0x50ac0f,_0x4172e4,_0x50ac0f==_0x168d92-0x1?_0x5da9ef-_0x50ac0f*this['chunkSize']:this['chunkSize'],_0x4172e4==_0x234bec-0x1?_0x5aa0e2-_0x4172e4*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x22c232,_0x13163f,_0x42201a,_0x436f16){
var _0x5db34f=_0x42201a/this['tilesize']/ ig['system']['scale']+0x1,_0x112e06=_0x436f16/this['tilesize']/ ig['system']['scale']+0x1,_0x401d93=_0x22c232*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x59eb75=_0x13163f*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x22c232=Math['floor'](_0x22c232*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x244a32=Math['floor'](_0x13163f*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x13163f=ig['$new']('canvas'),_0x13163f['width']=_0x42201a,_0x13163f['height']=_0x436f16,_0x13163f['retinaResolutionEnabled']=!0x1,_0x436f16=_0x13163f['getContext']('2d'),ig['System']['scaleMode'](_0x13163f,_0x436f16),_0x42201a=ig['system']['context'],ig['system']['context']=_0x436f16;
for(_0x436f16=0x0;
_0x436f16<_0x5db34f;
_0x436f16++)for(var _0xbe3af2=0x0;
_0xbe3af2<_0x112e06;
_0xbe3af2++)if(_0x436f16+_0x22c232<this['width']&&_0xbe3af2+_0x244a32<this['height']){
var _0x41f951=this['data'][_0xbe3af2+_0x244a32][_0x436f16+_0x22c232];
_0x41f951&&this['tiles']['drawTile'](_0x436f16*this['tilesize']-_0x401d93,_0xbe3af2*this['tilesize']-_0x59eb75,_0x41f951-0x1,this['tilesize']);

}return ig['system']['context']=_0x42201a,_0x5db34f=new Image(),_0x5db34f['src']=_0x13163f['toDataURL'](),_0x5db34f['width']=_0x13163f['width'],_0x5db34f['height']=_0x13163f['height'],_0x5db34f;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x3802e8=ig['system']['getDrawPos'](this['scroll']['x']),_0x1fdc3a=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x359886=this['width']*this['tilesize']*ig['system']['scale'],_0x3802e8=(_0x3802e8%_0x359886+_0x359886)%_0x359886,_0x359886=this['height']*this['tilesize']*ig['system']['scale'],_0x1fdc3a=(_0x1fdc3a%_0x359886+_0x359886)%_0x359886;
var _0x359886=Math['max'](Math['floor'](_0x3802e8/this['chunkSize']),0x0),_0x5e1bc9=Math['max'](Math['floor'](_0x1fdc3a/this['chunkSize']),0x0),_0xbcbaa4=Math['ceil']((_0x3802e8+ig['system']['realWidth'])/this['chunkSize']),_0x379f96=Math['ceil']((_0x1fdc3a+ig['system']['realHeight'])/this['chunkSize']),_0x4f83ac=this['preRenderedChunks'][0x0]['length'],_0x57feaa=this['preRenderedChunks']['length'];
this['repeat']||(_0xbcbaa4=Math['min'](_0xbcbaa4,_0x4f83ac),_0x379f96=Math['min'](_0x379f96,_0x57feaa));
for(var _0x121caf=0x0,_0x51ab02=_0x5e1bc9;
_0x51ab02<_0x379f96;
_0x51ab02++){
for(var _0x29671f=0x0,_0x565ca5=_0x359886;
_0x565ca5<_0xbcbaa4;
_0x565ca5++){
var _0x2bc03d=this['preRenderedChunks'][_0x51ab02%_0x57feaa][_0x565ca5%_0x4f83ac],_0x2a3f86=-_0x3802e8+_0x565ca5*this['chunkSize']-_0x29671f,_0x2dea6d=-_0x1fdc3a+_0x51ab02*this['chunkSize']-_0x121caf;
ig['system']['context']['drawImage'](_0x2bc03d,_0x2a3f86,_0x2dea6d),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x2a3f86,_0x2dea6d,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x2bc03d['width']<this['chunkSize']&&_0x2a3f86+_0x2bc03d['width']<ig['system']['realWidth']&&(_0x29671f+=this['chunkSize']-_0x2bc03d['width'],_0x51ab02==_0x5e1bc9&&_0xbcbaa4++);

}this['repeat']&&_0x2bc03d['height']<this['chunkSize']&&_0x2dea6d+_0x2bc03d['height']<ig['system']['realHeight']&&(_0x121caf+=this['chunkSize']-_0x2bc03d['height'],_0x379f96++);

}
},'drawTiled':function(){
for(var _0x198343=0x0,_0x4ff8a3=null,_0x5a37e3=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x2cd833=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x371962=this['scroll']['x']%this['tilesize'],_0x3bf7c9=this['scroll']['y']%this['tilesize'],_0x27213e=-_0x371962-this['tilesize'],_0x371962=ig['system']['width']+this['tilesize']-_0x371962,_0x56be96=ig['system']['height']+this['tilesize']-_0x3bf7c9,_0x5e115=-0x1,_0x3bf7c9=-_0x3bf7c9-this['tilesize'];
_0x3bf7c9<_0x56be96;
_0x5e115++,_0x3bf7c9+=this['tilesize']){
var _0x566c83=_0x5e115+_0x2cd833;
if(_0x566c83>=this['height']||0x0>_0x566c83){
if(!this['repeat'])continue;
_0x566c83=(_0x566c83%this['height']+this['height'])%this['height'];

}for(var _0x52bac2=-0x1,_0x16ebaf=_0x27213e;
_0x16ebaf<_0x371962;
_0x52bac2++,_0x16ebaf+=this['tilesize']){
_0x198343=_0x52bac2+_0x5a37e3;
if(_0x198343>=this['width']||0x0>_0x198343){
if(!this['repeat'])continue;
_0x198343=(_0x198343%this['width']+this['width'])%this['width'];

}if(_0x198343=this['data'][_0x566c83][_0x198343])(_0x4ff8a3=this['anims'][_0x198343-0x1])?_0x4ff8a3['draw'](_0x16ebaf,_0x3bf7c9):this['tiles']['drawTile'](_0x16ebaf,_0x3bf7c9,_0x198343-0x1,this['tilesize']);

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

},'loadLevel':function(_0x5ac9b7){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x5650f7=0x0;
_0x5650f7<_0x5ac9b7['entities']['length'];
_0x5650f7++){
var _0x34f1a5=_0x5ac9b7['entities'][_0x5650f7];
this['spawnEntity'](_0x34f1a5['type'],_0x34f1a5['x'],_0x34f1a5['y'],_0x34f1a5['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x5650f7=0x0;
_0x5650f7<_0x5ac9b7['layer']['length'];
_0x5650f7++)if(_0x34f1a5=_0x5ac9b7['layer'][_0x5650f7],'collision'==_0x34f1a5['name'])this['collisionMap']=new ig['CollisionMap'](_0x34f1a5['tilesize'],_0x34f1a5['data']);
else{
var _0x5e1e06=new ig['BackgroundMap'](_0x34f1a5['tilesize'],_0x34f1a5['data'],_0x34f1a5['tilesetName']);
_0x5e1e06['anims']=this['backgroundAnims'][_0x34f1a5['tilesetName']]||{

},_0x5e1e06['repeat']=_0x34f1a5['repeat'],_0x5e1e06['distance']=_0x34f1a5['distance'],_0x5e1e06['foreground']=!!_0x34f1a5['foreground'],_0x5e1e06['preRender']=!!_0x34f1a5['preRender'],_0x5e1e06['name']=_0x34f1a5['name'],this['backgroundMaps']['push'](_0x5e1e06);

}for(_0x5650f7=0x0;
_0x5650f7<this['entities']['length'];
_0x5650f7++)this['entities'][_0x5650f7]['ready']();

},'loadLevelDeferred':function(_0x370222){
this['_levelToLoad']=_0x370222;

},'getMapByName':function(_0x120b91){
if('collision'==_0x120b91)return this['collisionMap'];
for(var _0x6f3ca=0x0;
_0x6f3ca<this['backgroundMaps']['length'];
_0x6f3ca++)if(this['backgroundMaps'][_0x6f3ca]['name']==_0x120b91)return this['backgroundMaps'][_0x6f3ca];
return null;

},'getEntityByName':function(_0x2533ad){
return this['namedEntities'][_0x2533ad];

},'getEntitiesByType':function(_0x28cdde){
_0x28cdde='string'===typeof _0x28cdde?ig['global'][_0x28cdde]:_0x28cdde;
for(var _0x5f5937=[],_0x153c57=0x0;
_0x153c57<this['entities']['length'];
_0x153c57++){
var _0x18cda6=this['entities'][_0x153c57];
_0x18cda6 instanceof _0x28cdde&&!_0x18cda6['_killed']&&_0x5f5937['push'](_0x18cda6);

}return _0x5f5937;

},'spawnEntity':function(_0x40da3f,_0x442ad2,_0x5a02fa,_0x2ca406){
var _0x10362a='string'===typeof _0x40da3f?ig['global'][_0x40da3f]:_0x40da3f;
if(!_0x10362a)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x40da3f;
return _0x40da3f=new _0x10362a(_0x442ad2,_0x5a02fa,_0x2ca406||{

}),this['entities']['push'](_0x40da3f),_0x40da3f['name']&&(this['namedEntities'][_0x40da3f['name']]=_0x40da3f),_0x40da3f;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0xc9f929){
_0xc9f929['name']&&delete this['namedEntities'][_0xc9f929['name']],_0xc9f929['_killed']=!0x0,_0xc9f929['type']=ig['Entity']['TYPE']['NONE'],_0xc9f929['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0xc9f929['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0xc9f929);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x284864=0x0;
_0x284864<this['_deferredKill']['length'];
_0x284864++)this['_deferredKill'][_0x284864]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x284864]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x34f8e5 in this['backgroundAnims']){
var _0x284864=this['backgroundAnims'][_0x34f8e5],_0x7d8b47;
for(_0x7d8b47 in _0x284864)_0x284864[_0x7d8b47]['update']();

}
},'updateEntities':function(){
for(var _0x3f3a08=0x0;
_0x3f3a08<this['entities']['length'];
_0x3f3a08++){
var _0x3d8d7=this['entities'][_0x3f3a08];
_0x3d8d7['_killed']||_0x3d8d7['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x5f18df;
for(_0x5f18df=0x0;
_0x5f18df<this['backgroundMaps']['length'];
_0x5f18df++){
var _0x23c565=this['backgroundMaps'][_0x5f18df];
if(_0x23c565['foreground'])break;
_0x23c565['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x23c565['draw']();

}this['drawEntities']();
for(_0x5f18df;
_0x5f18df<this['backgroundMaps']['length'];
_0x5f18df++)_0x23c565=this['backgroundMaps'][_0x5f18df],_0x23c565['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x23c565['draw']();

},'drawEntities':function(){
for(var _0x4df040=0x0;
_0x4df040<this['entities']['length'];
_0x4df040++)this['entities'][_0x4df040]['draw']();

},'checkEntities':function(){
for(var _0xa44277={

},_0x1a57a9=0x0;
_0x1a57a9<this['entities']['length'];
_0x1a57a9++){
var _0xfe1380=this['entities'][_0x1a57a9];
if(!(_0xfe1380['type']==ig['Entity']['TYPE']['NONE']&&_0xfe1380['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0xfe1380['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x28b098={

},_0x1032d3=Math['floor'](_0xfe1380['pos']['y']/this['cellSize']),_0x3a5e0f=Math['floor']((_0xfe1380['pos']['x']+_0xfe1380['size']['x'])/this['cellSize'])+0x1,_0x544504=Math['floor']((_0xfe1380['pos']['y']+_0xfe1380['size']['y'])/this['cellSize'])+0x1,_0x43885f=Math['floor'](_0xfe1380['pos']['x']/this['cellSize']);
_0x43885f<_0x3a5e0f;
_0x43885f++)for(var _0x2c49d1=_0x1032d3;
_0x2c49d1<_0x544504;
_0x2c49d1++)if(_0xa44277[_0x43885f]){
if(_0xa44277[_0x43885f][_0x2c49d1]){
for(var _0x298feb=_0xa44277[_0x43885f][_0x2c49d1],_0x237fb1=0x0;
_0x237fb1<_0x298feb['length'];
_0x237fb1++)_0xfe1380['touches'](_0x298feb[_0x237fb1])&&!_0x28b098[_0x298feb[_0x237fb1]['id']]&&(_0x28b098[_0x298feb[_0x237fb1]['id']]=!0x0,ig['Entity']['checkPair'](_0xfe1380,_0x298feb[_0x237fb1]));
_0x298feb['push'](_0xfe1380);

}else _0xa44277[_0x43885f][_0x2c49d1]=[_0xfe1380];

}else _0xa44277[_0x43885f]={

},_0xa44277[_0x43885f][_0x2c49d1]=[_0xfe1380];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x4c0213,_0x17d934){
return _0x4c0213['zIndex']-_0x17d934['zIndex'];

},'POS_X':function(_0xf44932,_0x1d0cc0){
return _0xf44932['pos']['x']+_0xf44932['size']['x']-(_0x1d0cc0['pos']['x']+_0x1d0cc0['size']['x']);

},'POS_Y':function(_0x38a32b,_0x29a7e7){
return _0x38a32b['pos']['y']+_0x38a32b['size']['y']-(_0x29a7e7['pos']['y']+_0x29a7e7['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.system','impact.impact')['defines'](function(){
ig['System']['inject']({
'fps':0x3c
}),ig['system']&&(ig['system']['fps']=0x3c),ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x3d4211=0x1,_0x2bae81={

};
window['ig']['setAnimation']=function(_0x35cb9f,_0x2912f9){
var _0x259cd4=_0x3d4211++;
_0x2bae81[_0x259cd4]=!0x0;
var _0x372396=0x3e8/0x3c,_0x43299d=0x3c,_0x5b634b=0x0,_0xe09d63=0x0,_0x10c6ff=0x0,_0x218879=0x0,_0xff1f53=function(){
_0x2bae81[_0x259cd4]&&(timestamp=Date['now'](),_0xe09d63=_0x5b634b,_0x5b634b=timestamp,_0x218879=_0x5b634b-_0xe09d63,_0x43299d=0.8*_0x43299d+0.2*(0x3e8/_0x218879),0x3c<_0x43299d&&0x3f<=_0x43299d?(_0x10c6ff=Math['min'](Math['max'](0x2*_0x372396+_0xe09d63-timestamp,0x0),_0x372396),setTimeout(function(){
window['requestAnimationFrame'](_0xff1f53,_0x2912f9);

},_0x10c6ff),_0x35cb9f(timestamp)):(window['requestAnimationFrame'](_0xff1f53,_0x2912f9),_0x35cb9f()));

};
return window['requestAnimationFrame'](_0xff1f53,_0x2912f9),_0x259cd4;

},window['ig']['clearAnimation']=function(_0x26fe27){
delete _0x2bae81[_0x26fe27];

};

}else window['ig']['setAnimation']=function(_0x3ae5d3){
return window['setInterval'](_0x3ae5d3,0x3e8/0x3c);

},window['ig']['clearAnimation']=function(_0x186763){
window['clearInterval'](_0x186763);

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x191970=Date['now'](),_0x2277d7=(_0x191970-ig['Timer']['_last'])/0x3e8;
0x0>_0x2277d7&&(_0x2277d7=0x0),ig['Timer']['time']+=Math['min'](_0x2277d7,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x191970;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['requires']('impact.impact')['defines'](function(){
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x3512d2,_0x567036){
_0x567036['imageSmoothingEnabled']=_0x567036['msImageSmoothingEnabled']=_0x567036['mozImageSmoothingEnabled']=_0x567036['oImageSmoothingEnabled']=!0x1,_0x3512d2['style']['imageRendering']='-moz-crisp-edges',_0x3512d2['style']['imageRendering']='-o-crisp-edges',_0x3512d2['style']['imageRendering']='-webkit-optimize-contrast',_0x3512d2['style']['imageRendering']='crisp-edges',_0x3512d2['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x2ca05b,_0x3cd66d){
_0x3cd66d['imageSmoothingEnabled']=_0x3cd66d['msImageSmoothingEnabled']=_0x3cd66d['oImageSmoothingEnabled']=!0x0,_0x2ca05b['style']['imageRendering']='',_0x2ca05b['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x532846=!0x1;
try{
_0x532846=window['self']!==window['top'],!0x1===_0x532846&&(_0x532846=0x0<window['frames']['length']);

}catch(_0x10fabd){
_0x532846=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x857742){
var _0x13a8d9=_0x857742['target']['tagName'];
if(!('INPUT'==_0x13a8d9||'TEXTAREA'==_0x13a8d9)){
if(_0x13a8d9='keydown'==_0x857742['type']?_0x857742['keyCode']:0x2==_0x857742['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x532846&&0x0>_0x13a8d9&&window['focus'](),('touchstart'==_0x857742['type']||'mousedown'==_0x857742['type'])&&this['mousemove'](_0x857742),_0x13a8d9=this['bindings'][_0x13a8d9])this['actions'][_0x13a8d9]=!0x0,this['locks'][_0x13a8d9]||(this['presses'][_0x13a8d9]=!0x0,this['locks'][_0x13a8d9]=!0x0),_0x857742['stopPropagation'](),_0x857742['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1);

},'mousemove':function(_0x3d9987){
this['parent'](_0x3d9987);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3d0cd4){

}
},'mouseleave':function(){
this['clearState']('click');

},'keyup':function(_0x25efb4){
this['parent'](_0x25efb4);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x130398){

}
},'clearState':function(_0x4a3464){
this['actions'][_0x4a3464]=!0x1;

},'clearAllState':function(){
for(var _0x7689b in this['actions'])this['clearState'](_0x7689b);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x5b3cec,_0x281e81){
this['x']=_0x5b3cec||0x0,this['y']=_0x281e81||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0xf8bad){
return typeof _0xf8bad===this['valType']&&(this['y']=_0xf8bad),this['y'];

},'col':function(_0x2d2a5c){
return typeof _0x2d2a5c===this['valType']&&(this['x']=_0x2d2a5c),this['x'];

},'add':function(_0x354501){
return _0x354501 instanceof Vector2?(this['x']+=_0x354501['x'],this['y']+=_0x354501['y']):(this['x']+=_0x354501,this['y']+=_0x354501),this;

},'sub':function(_0xca0197){
return _0xca0197 instanceof Vector2?(this['x']-=_0xca0197['x'],this['y']-=_0xca0197['y']):(this['x']-=_0xca0197,this['y']-=_0xca0197),this;

},'mul':function(_0x83e445){
return _0x83e445 instanceof Vector2?(this['x']*=_0x83e445['x'],this['y']*=_0x83e445['y']):(this['x']*=_0x83e445,this['y']*=_0x83e445),this;

},'div':function(_0x4d3a10){
return _0x4d3a10 instanceof Vector2?(0x0!=_0x4d3a10['x']&&(this['x']/=_0x4d3a10['x']),0x0!=_0x4d3a10['y']&&(this['y']/=_0x4d3a10['y'])):0x0!=_0x4d3a10&&(this['x']/=_0x4d3a10,this['y']/=_0x4d3a10),this;

},'equals':function(_0xf90945){
return this['x']==_0xf90945['x']&&this['y']==_0xf90945['y'];

},'dot':function(_0x178189){
return this['x']*_0x178189['x']+this['y']*_0x178189['y'];

},'cross':function(_0x28d285){
return this['x']*_0x28d285['y']-this['y']*_0x28d285['x'];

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

},'angleTo':function(_0x3a182f){
return Math['acos'](this['dot'](_0x3a182f)/(this['length']()*_0x3a182f['length']()));

},'toArray':function(_0x562fae){
return[this['x'],this['y']]['slice'](0x0,_0x562fae||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x5d825f,_0x33d8c8){
return this['x']=_0x5d825f,this['y']=_0x33d8c8,this;

},'unit':function(){
var _0x5f9464=this['length']();
if(0x0<_0x5f9464)return new Vector2(this['x']/_0x5f9464,this['y']/_0x5f9464);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x32d443=this['x'];
return this['x']=-this['y'],this['y']=_0x32d443,this;

},'turnLeft':function(){
var _0x5a4f22=this['x'];
return this['x']=this['y'],this['y']=-_0x5a4f22,this;

},'rotate':function(_0x346a87){
var _0x4cc581=this['clone']();
return this['x']=_0x4cc581['x']*Math['cos'](_0x346a87)-_0x4cc581['y']*Math['sin'](_0x346a87),this['y']=_0x4cc581['x']*Math['sin'](_0x346a87)+_0x4cc581['y']*Math['cos'](_0x346a87),this;

}
},Vector2['negative']=function(_0xa17a0c){
return new Vector2(-_0xa17a0c['x'],-_0xa17a0c['y']);

},Vector2['add']=function(_0x4ef292,_0x39987d){
return _0x39987d instanceof Vector2?new Vector2(_0x4ef292['x']+_0x39987d['x'],_0x4ef292['y']+_0x39987d['y']):new Vector2(_0x4ef292['x']+_0x39987d,_0x4ef292['y']+_0x39987d);

},Vector2['subtract']=function(_0x421e45,_0x233738){
return _0x233738 instanceof Vector2?new Vector2(_0x421e45['x']-_0x233738['x'],_0x421e45['y']-_0x233738['y']):new Vector2(_0x421e45['x']-_0x233738,_0x421e45['y']-_0x233738);

},Vector2['multiply']=function(_0x1a1923,_0x266d98){
return _0x266d98 instanceof Vector2?new Vector2(_0x1a1923['x']*_0x266d98['x'],_0x1a1923['y']*_0x266d98['y']):new Vector2(_0x1a1923['x']*_0x266d98,_0x1a1923['y']*_0x266d98);

},Vector2['divide']=function(_0x4ad9a4,_0x4c9d64){
return _0x4c9d64 instanceof Vector2?new Vector2(_0x4ad9a4['x']/_0x4c9d64['x'],_0x4ad9a4['y']/_0x4c9d64['y']):new Vector2(_0x4ad9a4['x']/_0x4c9d64,_0x4ad9a4['y']/_0x4c9d64);

},Vector2['equals']=function(_0x4b211e,_0x70cec8){
return _0x4b211e['x']==_0x70cec8['x']&&_0x4b211e['y']==_0x70cec8['y'];

},Vector2['dot']=function(_0x10cad9,_0x57e40f){
return _0x10cad9['x']*_0x57e40f['x']+_0x10cad9['y']*_0x57e40f['y'];

},Vector2['cross']=function(_0x2a1e18,_0x495449){
return _0x2a1e18['x']*_0x495449['y']-_0x2a1e18['y']*_0x495449['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x3c9f08,_0x59a8d7,_0x234d4c,_0xa977a6){
this['r']=_0x3c9f08||0x0,this['g']=_0x59a8d7||0x0,this['b']=_0x234d4c||0x0,this['a']=_0xa977a6||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x2e6da1=this['r']['toString'](0x10),_0x52554a=this['g']['toString'](0x10),_0x587459=this['b']['toString'](0x10);
0x2>_0x2e6da1['length'];
)_0x2e6da1='0'+_0x2e6da1;
for(;
0x2>_0x52554a['length'];
)_0x52554a='0'+_0x52554a;
for(;
0x2>_0x587459['length'];
)_0x587459='0'+_0x587459;
return'#'+_0x2e6da1+_0x52554a+_0x587459;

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
var _0x155585=document['createElement']('style');
_0x155585['type']='text/css';
for(var _0x11ece2='',_0x3ceb9e=0x0;
_0x3ceb9e<this['fonts']['length'];
_0x3ceb9e++)var _0x2c8c32=this['fonts'][_0x3ceb9e],_0x11ece2=_0x11ece2+('@font-face\x20{
font-family:\x20\x27'+_0x2c8c32['name']+'\x27;
src:\x20url(\x27'+_0x2c8c32['source']+'.eot\x27);
src:\x20url(\x27'+_0x2c8c32['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x2c8c32['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x2c8c32['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x2c8c32['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x2c8c32['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x155585['appendChild'](document['createTextNode'](_0x11ece2)),document['head']['appendChild'](_0x155585);

}
},'isValid':function(){
for(var _0x9add5=0x0;
_0x9add5<this['fonts']['length'];
_0x9add5++)if(!this['_isValidName'](this['fonts'][_0x9add5]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x4f4d0b){
return-0x1==_0x4f4d0b['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x388b55,_0x5baea4){
this['onload']=_0x388b55,this['onerror']=_0x5baea4;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x2a362c=[],_0x27661d=0x0;
_0x27661d<this['fontInfo']['fonts']['length'];
_0x27661d++){
var _0x275b8a=new FontFaceObserver(this['fontInfo']['fonts'][_0x27661d]['name']);
_0x2a362c['push'](_0x275b8a['load']());

}Promise['all'](_0x2a362c)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x840d84,_0xf5c26e,_0x3bebf3,_0xcddca2){
if(this['JQUERYAVAILABLE'])_0x840d84['on'](_0xf5c26e,_0x3bebf3);
else _0x840d84['addEventListener'](_0xf5c26e,_0x3bebf3,_0xcddca2);

},'create':function(_0x1891fd){
return this['JQUERYAVAILABLE']?$('<'+_0x1891fd+'>'):ig['$new'](_0x1891fd);

},'getElementByClass':function(_0x557a6c){
return this['JQUERYAVAILABLE']?$('.'+_0x557a6c):document['getElementsByClassName'](_0x557a6c);

},'getElementById':function(_0x140f5d){
return this['JQUERYAVAILABLE']?0x0<$(_0x140f5d)['length']?$(_0x140f5d):null:ig['$'](_0x140f5d);

},'appendChild':function(_0x56a69b,_0x120662){
this['JQUERYAVAILABLE']?_0x56a69b['append'](_0x120662):_0x56a69b['appendChild'](_0x120662);

},'appendToBody':function(_0x4e99ef){
this['JQUERYAVAILABLE']?$('body')['append'](_0x4e99ef):document['body']['appendChild'](_0x4e99ef);

},'appendToHead':function(_0x7f6b69){
this['JQUERYAVAILABLE']?$('head')['append'](_0x7f6b69):document['head']['appendChild'](_0x7f6b69);

},'removeChild':function(_0x1c3031,_0x167ce5){
this['JQUERYAVAILABLE']?_0x1c3031['remove'](_0x167ce5):_0x1c3031['removeChild'](_0x167ce5);

},'removeFromBody':function(_0x55d407){
this['JQUERYAVAILABLE']?$(_0x55d407)['remove']():document['body']['removeChild'](_0x55d407);

},'removeFromHead':function(_0x995fa5){
this['JQUERYAVAILABLE']?$(_0x995fa5)['remove']():document['head']['removeChild'](_0x995fa5);

},'text':function(_0x2b82d4,_0x5992a5){
this['JQUERYAVAILABLE']?_0x2b82d4['text'](_0x5992a5):_0x2b82d4['innerText']=_0x5992a5;

},'val':function(_0x38cdf1,_0x2ead7){
this['JQUERYAVAILABLE']?_0x38cdf1['val'](_0x2ead7):_0x38cdf1['value']=_0x2ead7;

},'getVal':function(_0x365edb){
return this['JQUERYAVAILABLE']?_0x365edb['val']():_0x365edb['value'];

},'getAttr':function(_0x58ac80,_0x430a2d){
return this['JQUERYAVAILABLE']?_0x58ac80['attr'](_0x430a2d):_0x58ac80['getAttribute'](_0x430a2d);

},'getText':function(_0x7719f3){
return this['JQUERYAVAILABLE']?_0x7719f3['text']():_0x7719f3['innerText'];

},'html':function(_0x1c8249,_0x238dd1){
this['JQUERYAVAILABLE']?_0x1c8249['html'](_0x238dd1):_0x1c8249['innerHTML']=_0x238dd1;

},'resize':function(_0xe70ba1,_0x344b37,_0x4c6fc4){
if(this['JQUERYAVAILABLE'])_0xe70ba1['width'](_0x344b37['toFixed'](0x2)),_0xe70ba1['height'](_0x4c6fc4['toFixed'](0x2));
else{
var _0x26b9fa=_0xe70ba1['style']['visibility'];
_0x344b37='width:'+_0x344b37['toFixed'](0x2)+'px;
\x20height:'+_0x4c6fc4['toFixed'](0x2)+'px;
',this['attr'](_0xe70ba1,'style',_0x344b37),_0xe70ba1['style']['visibility']=_0x26b9fa;

}
},'resizeOffsetLeft':function(_0x439814,_0x16b7da,_0x2f6a0c,_0xfd32ae){
if(this['JQUERYAVAILABLE'])_0x439814['width'](_0x16b7da['toFixed'](0x2)),_0x439814['height'](_0x2f6a0c['toFixed'](0x2)),_0x439814['css']('left',_0xfd32ae);
else{
var _0x5b4ffe=_0x439814['style']['visibility'];
_0x16b7da='width:'+_0x16b7da['toFixed'](0x2)+'px;
\x20height:'+_0x2f6a0c['toFixed'](0x2)+'px;
\x20left:\x20'+_0xfd32ae['toFixed'](0x2)+'px;
',this['attr'](_0x439814,'style',_0x16b7da),_0x439814['style']['visibility']=_0x5b4ffe;

}
},'resizeOffset':function(_0x4d31e6,_0x145686,_0x2d03de,_0x5d2e9e,_0x5cefca){
if(this['JQUERYAVAILABLE'])_0x4d31e6['width'](_0x145686['toFixed'](0x2)),_0x4d31e6['height'](_0x2d03de['toFixed'](0x2)),_0x4d31e6['css']('left',_0x5d2e9e),_0x4d31e6['css']('top',_0x5cefca);
else{
var _0x41afc2=_0x4d31e6['style']['visibility'];
_0x145686='width:'+_0x145686['toFixed'](0x2)+'px;
\x20height:'+_0x2d03de['toFixed'](0x2)+'px;
\x20left:\x20'+_0x5d2e9e['toFixed'](0x2)+'px;
\x20top:\x20'+_0x5cefca['toFixed'](0x2)+'px;
',this['attr'](_0x4d31e6,'style',_0x145686),_0x4d31e6['style']['visibility']=_0x41afc2;

}
},'css':function(_0x1d360a,_0x375450){
if(this['JQUERYAVAILABLE'])_0x1d360a['css'](_0x375450);
else{
var _0x2739b3='',_0x51215a;
for(_0x51215a in _0x375450)_0x2739b3+=_0x51215a+':'+_0x375450[_0x51215a]+';
';
this['attr'](_0x1d360a,'style',_0x2739b3);

}
},'getOffsets':function(_0x3d8cab){
return this['JQUERYAVAILABLE']?(_0x3d8cab=_0x3d8cab['offset'](),{
'left':_0x3d8cab['left'],'top':_0x3d8cab['top']
}):{
'left':_0x3d8cab['offsetLeft'],'top':_0x3d8cab['offsetTop']
};

},'attr':function(_0x3aa936,_0x1a88d4,_0x3543de){
if('undefined'===typeof _0x3543de)return this['JQUERYAVAILABLE']?_0x3aa936['attr'](_0x1a88d4):_0x3aa936['getAttribute'](_0x1a88d4);
this['JQUERYAVAILABLE']?_0x3aa936['attr'](_0x1a88d4,_0x3543de):_0x3aa936['setAttribute'](_0x1a88d4,_0x3543de);

},'show':function(_0x358497){
_0x358497&&'undefined'!==typeof _0x358497&&(this['JQUERYAVAILABLE']?(_0x358497['show'](),_0x358497['css']('visibility','visible')):_0x358497&&(_0x358497['style']?_0x358497['style']['visibility']='visible':_0x358497[0x0]&&(_0x358497[0x0]['style']['visibility']='visible')));

},'hide':function(_0x450b27){
_0x450b27&&'undefined'!==typeof _0x450b27&&(this['JQUERYAVAILABLE']?(_0x450b27['hide'](),_0x450b27['css']('visibility','hidden')):_0x450b27&&(_0x450b27['style']?_0x450b27['style']['visibility']='hidden':_0x450b27[0x0]&&(_0x450b27[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x2d62d5){
for(var _0x5525b3=window['location']['search']['substring'](0x1)['split']('&'),_0x5ac4cb=0x0;
_0x5ac4cb<_0x5525b3['length'];
_0x5ac4cb++){
var _0x451c53=_0x5525b3[_0x5ac4cb]['match'](/([^=]+?)=(.+)/);
if(_0x451c53&&decodeURIComponent(_0x451c53[0x1])==_0x2d62d5)return decodeURIComponent(_0x451c53[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x4b4069=this['getQueryVariable']('device');
if(_0x4b4069)switch(_0x4b4069){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x428277=this['getQueryVariable']('force-rotate');
if(_0x428277)switch(_0x428277){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
},'setZIndex':function(_0x338664,_0x7fb011){
this['JQUERYAVAILABLE']?_0x338664['css']('zIndex',_0x7fb011):_0x338664&&(_0x338664['style']?_0x338664['style']['zIndex']=_0x7fb011:_0x338664[0x0]&&(_0x338664[0x0]['style']['zIndex']=_0x7fb011));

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
},'init':function(_0x232561){
this['domHandler']=_0x232561;
if('undefined'===typeof _0x232561)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x72aa77=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x72aa77['x'],this['mobile']['actualSize']['y']/_0x72aa77['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x1022c0=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x1022c0=_0x1022c0['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x72aa77['x']*_0x1022c0,this['mobile']['actualSize']['y']=_0x72aa77['y']*_0x1022c0,this['scaleRatioMultiplier']['x']=_0x1022c0,this['scaleRatioMultiplier']['y']=_0x1022c0;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x72aa77=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x72aa77['x'],this['desktop']['actualSize']['y']/_0x72aa77['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x1022c0=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x1022c0=_0x1022c0['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x72aa77['x']*_0x1022c0,this['desktop']['actualSize']['y']=_0x72aa77['y']*_0x1022c0,this['scaleRatioMultiplier']['x']=_0x1022c0,this['scaleRatioMultiplier']['y']=_0x1022c0);

},'resizeLayers':function(){
for(var _0x56ec3c=0x0;
_0x56ec3c<this['coreDivsToResize']['length'];
_0x56ec3c++){
var _0x29f3d0=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x56ec3c]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x13b20a=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x5afa55=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x13b20a&&(_0x13b20a=0x0),0x0>_0x5afa55&&(_0x5afa55=0x0),ig['domHandler']['resizeOffset'](_0x29f3d0,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x13b20a,_0x5afa55);
var _0x7454bf=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x29f3d0,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x7454bf=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x13b20a=Math['min'](_0x7454bf['x'],_0x7454bf['y']),_0x7454bf=this['mobile']['actualResolution']['y']*_0x13b20a,_0x1a853a=this['mobile']['actualResolution']['x']*_0x13b20a,_0x13b20a=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x7454bf/0x2),_0x5afa55=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x1a853a/0x2);
0x0>_0x13b20a&&(_0x13b20a=0x0),0x0>_0x5afa55&&(_0x5afa55=0x0),ig['domHandler']['resizeOffset'](_0x29f3d0,Math['floor'](_0x7454bf),Math['floor'](_0x1a853a),_0x13b20a,_0x5afa55);

}
}
}else ig['domHandler']['resize'](_0x29f3d0,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x29f3d0,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x13b20a=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x5afa55=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x13b20a&&(_0x13b20a=0x0),0x0>_0x5afa55&&(_0x5afa55=0x0),ig['domHandler']['resizeOffset'](_0x29f3d0,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x13b20a,_0x5afa55));

}for(var _0x1035b5 in this['adsToResize'])_0x56ec3c=ig['domHandler']['getElementById']('#'+_0x1035b5),_0x29f3d0=ig['domHandler']['getElementById']('#'+_0x1035b5+'-Box'),_0x7454bf=(window['innerWidth']-this['adsToResize'][_0x1035b5]['box-width'])/0x2+'px',_0x13b20a=(window['innerHeight']-this['adsToResize'][_0x1035b5]['box-height'])/0x2+'px',_0x56ec3c&&ig['domHandler']['css'](_0x56ec3c,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x29f3d0&&ig['domHandler']['css'](_0x29f3d0,{
'left':_0x7454bf,'top':_0x13b20a
});
_0x56ec3c=ig['domHandler']['getElementById']('#canvas'),_0x29f3d0=ig['domHandler']['getOffsets'](_0x56ec3c),_0x56ec3c=_0x29f3d0['left'],_0x29f3d0=_0x29f3d0['top'],_0x7454bf=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x1035b5 in this['dynamicClickableEntityDivs'])_0x13b20a=ig['domHandler']['getElementById']('#'+_0x1035b5),ig['domHandler']['css'](_0x13b20a,{
'float':'left','position':'absolute','left':Math['floor'](_0x56ec3c+this['dynamicClickableEntityDivs'][_0x1035b5]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x29f3d0+this['dynamicClickableEntityDivs'][_0x1035b5]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x1035b5]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x1035b5]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x1035b5]['font-size']&&ig['domHandler']['css'](_0x13b20a,{
'font-size':this['dynamicClickableEntityDivs'][_0x1035b5]['font-size']*_0x7454bf+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...'),this['resize'](),ig['ua']['mobile']&&this['resizeAds']();

},'resizeAds':function(){
for(var _0x19c30d in this['adsToResize']){
var _0x51aca9=ig['domHandler']['getElementById']('#'+_0x19c30d),_0xc0e856=ig['domHandler']['getElementById']('#'+_0x19c30d+'-Box'),_0x39b424=(window['innerWidth']-this['adsToResize'][_0x19c30d]['box-width'])/0x2+'px',_0x12a564=(window['innerHeight']-this['adsToResize'][_0x19c30d]['box-height'])/0x2+'px';
_0x51aca9&&ig['domHandler']['css'](_0x51aca9,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0xc0e856&&ig['domHandler']['css'](_0xc0e856,{
'left':_0x39b424,'top':_0x12a564
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x4216a9){
return _0x4216a9['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x1fac17){
return _0x1fac17['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x1652e8){
return _0x1652e8['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x57943b){
window['scrollTo'](0x0,0x1),_0x57943b['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x142e3c=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x4ec6d7='ontouchstart'in document['documentElement'];
if(_0x142e3c&&_0x4ec6d7){
var _0x34ef45=_0x142e3c=!0x1,_0x368d31=0x0,_0x24d455=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x142e3c=!0x0);

}catch(_0x1b83ae){

}try{
if(_0x142e3c)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x202301){

}_0x142e3c=document['head']||document['body'],_0x4ec6d7=document['createElement']('style'),_0x4ec6d7['type']='text/css',_0x4ec6d7['styleSheet']?_0x4ec6d7['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x4ec6d7['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x142e3c['appendChild'](_0x4ec6d7);
try{
addEventListener('test',null,{
get 'passive'(){
_0x34ef45=!0x0;

}
});

}catch(_0x495b74){

}document['addEventListener']('touchstart',function(_0x250f23){
0x1===_0x250f23['touches']['length']&&(_0x368d31=_0x250f23['touches'][0x0]['clientY'],_0x24d455=0x0===window['pageYOffset']);

},!!_0x34ef45&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x1a73af){
var _0x26490e;
if(_0x26490e=_0x24d455){
_0x24d455=!0x1,_0x26490e=_0x1a73af['touches'][0x0]['clientY'];
var _0x2b49fb=_0x26490e-_0x368d31;
_0x26490e=(_0x368d31=_0x26490e,0x0<_0x2b49fb);

}if(_0x26490e)return _0x1a73af['preventDefault']();

},!!_0x34ef45&&{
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
},'run':function(_0xf63b0b,_0x3bf326){
if(this['apiAvailable'][_0xf63b0b])this['apiAvailable'][_0xf63b0b](_0x3bf326);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x4a6284){
this['debug']&&console['log']('play\x20sound\x20',_0x4a6284);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x14f66a){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x14f66a?this['stayMuteFlag']=!0x0:_0x14f66a&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x3ac705){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x3ac705?this['stayMuteFlag']=!0x1:_0x3ac705&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x1a1d75,_0x48b666){
this['parent'](_0x1a1d75,_0x48b666);
for(var _0x66e325 in _0x1a1d75)this['soundList'][_0x66e325]=_0x66e325,ig['music']['add'](_0x1a1d75[_0x66e325]['path']+'.*',_0x66e325);
_0x48b666&&_0x48b666['loop']&&(ig['music']['loop']=_0x48b666['loop']);

},'play':function(_0x191047){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x191047?ig['music']['play'](_0x191047):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x529e12){
console['log']('impactmusic:',_0x529e12),ig['music']['volume']=0x0>_0x529e12?0x0:isNaN(_0x529e12)?0x1:0x1<_0x529e12?0x1:_0x529e12;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x13d4c7){
this['parent'](_0x13d4c7),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x5234ff){
this['parent'](_0x5234ff),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x51ff73,_0x3b4d5b){
this['parent'](_0x51ff73,_0x3b4d5b);
for(var _0x1f0bef in _0x51ff73){
var _0x570f68=new ig['Sound'](_0x51ff73[_0x1f0bef]['path']+'.*');
this['soundList'][_0x1f0bef]=_0x570f68;

}
},'play':function(_0x279bb2){
this['stayMuteFlag']||('object'===typeof _0x279bb2?(console['log'](_0x279bb2+'\x20exists'),_0x279bb2['play']()):'string'===typeof _0x279bb2&&this['soundList'][_0x279bb2]['play']());

},'stop':function(_0xf9bbcd){
this['parent'](_0xf9bbcd),_0xf9bbcd['stop']();

},'volume':function(_0xe17d15){
ig['soundManager']['volume']=0x0>_0xe17d15?0x0:isNaN(_0xe17d15)?0x1:0x1<_0xe17d15?0x1:_0xe17d15;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x3f57bd){
this['parent'](_0x3f57bd),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x3133be){
this['parent'](_0x3133be),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x48ae8d,_0x489d85){
this['parent'](_0x48ae8d,_0x489d85);
for(var _0x10b86f in _0x48ae8d){
var _0xe6499a=_0x48ae8d[_0x10b86f]['path'],_0xe6499a=new Howl({
'src':[_0xe6499a+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xe6499a+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x10b86f]=_0xe6499a;

}
},'play':function(_0x1c6a16){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x1c6a16?_0x1c6a16['play']():'string'===typeof _0x1c6a16&&this['soundList'][_0x1c6a16]['play']());

},'stop':function(_0x3395e2){
this['parent'](_0x3395e2),'object'===typeof _0x3395e2?_0x3395e2['stop']():'string'===typeof _0x3395e2&&this['soundList'][_0x3395e2]['stop']();

},'volume':function(_0xb9fc02){
for(var _0xdc172c in this['soundList']){
if(0x0>_0xb9fc02){
this['soundList'][_0xdc172c]['volume'](0x0);
break;

}isNaN(_0xb9fc02)?this['soundList'][_0xdc172c]['volume'](0x1):0x1<_0xb9fc02?this['soundList'][_0xdc172c]['volume'](0x1):this['soundList'][_0xdc172c]['volume'](_0xb9fc02);

}
},'getVolume':function(){
for(var _0x17b846 in this['soundList'])return this['soundList'][_0x17b846]['volume']();

},'mute':function(_0x490bc2){
this['parent'](_0x490bc2),Howler['mute'](!0x0);

},'unmute':function(_0x2653bd){
this['parent'](_0x2653bd),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x48e78d,_0x57fdbc){
this['parent'](_0x48e78d,_0x57fdbc);
for(var _0x59311f in _0x48e78d){
var _0x27810c=_0x48e78d[_0x59311f]['path'],_0x27810c=new Howl({
'src':[_0x27810c+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x27810c+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x59311f]=_0x27810c;

}
},'play':function(_0x4659d1){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x4659d1)this['bgmPlaying']=!0x0,_0x4659d1['play']();
else{
if('string'===typeof _0x4659d1)this['bgmPlaying']=!0x0,this['soundList'][_0x4659d1]['play']();
else for(var _0x539efe in this['soundList']){
this['soundList'][_0x539efe]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x5a1eb1){
this['parent'](_0x5a1eb1);
if(this['bgmPlaying']){
for(var _0x1443c5 in this['soundList'])this['soundList'][_0x1443c5]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x3dff7a){
console['log']('howler',_0x3dff7a);
for(var _0x3660d1 in this['soundList']){
if(0x0>_0x3dff7a){
this['soundList'][_0x3660d1]['volume'](0x0);
break;

}isNaN(_0x3dff7a)?this['soundList'][_0x3660d1]['volume'](0x1):0x1<_0x3dff7a?this['soundList'][_0x3660d1]['volume'](0x1):this['soundList'][_0x3660d1]['volume'](_0x3dff7a);

}
},'getVolume':function(){
for(var _0x112492 in this['soundList'])return this['soundList'][_0x112492]['volume']();

},'mute':function(_0x1788f4){
this['parent'](_0x1788f4),Howler['mute'](!0x0);

},'unmute':function(_0x1a8c1e){
this['parent'](_0x1a8c1e),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x2faa1e,_0x51f3b1){
this['parent'](_0x2faa1e,_0x51f3b1);
for(var _0x546f82 in _0x2faa1e){
this['soundList'][_0x546f82]=_0x546f82;
var _0x2debf2=_0x2faa1e[_0x546f82]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x2debf2+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x2debf2+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x2faa1e[_0x546f82]['startMp3'],'end':_0x2faa1e[_0x546f82]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x2f1fc9){
console['log']('jukebox:',_0x2f1fc9),0x0>=_0x2f1fc9?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x2f1fc9)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x2f1fc9?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x2f1fc9);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x531462){
this['parent'](_0x531462),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x4c6de9){
this['parent'](_0x4c6de9),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x4bebf2){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x171019){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x228e62){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x4bebf2));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x4bebf2,this['initWebAudio'](_0x4bebf2));

},'initWebAudio':function(_0x37aca0){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x9df390='start',_0x23fd09='stop',_0x24e37e=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x24e37e['start']&&(_0x9df390='noteOn'),this['webaudio']['compatibility']['start']=_0x9df390,'function'!==typeof _0x24e37e['stop']&&(_0x23fd09='noteOff'),this['webaudio']['compatibility']['stop']=_0x23fd09;
for(var _0x88c0a1 in _0x37aca0){
this['soundList'][_0x88c0a1]=_0x88c0a1;
var _0x23fd09=_0x37aca0[_0x88c0a1]['path'],_0x9df390=_0x23fd09+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x3fe05f=_0x23fd09+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x3fe05f=_0x9df390):(_0x23fd09=navigator['userAgent']['toLowerCase'](),-0x1!=_0x23fd09['indexOf']('safari')&&-0x1>=_0x23fd09['indexOf']('chrome')&&(_0x3fe05f=_0x9df390),_0x23fd09['indexOf']('win64')&&(_0x3fe05f=_0x9df390));
var _0x282271=new XMLHttpRequest();
_0x282271['open']('GET',_0x3fe05f,!0x0),_0x282271['responseType']='arraybuffer',_0x282271['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x282271['response'],function(_0x4ee70d){
this['webaudio']['buffer']=_0x4ee70d,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x3fe05f+'\x22.');

});

}['bind'](this),_0x282271['send']();
if(0x4==_0x282271['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x38cfcf){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x37aca0));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0xb9bf24=function(){
var _0x26a9b2=webaudio['context'],_0x2915f7=_0x26a9b2['createBuffer'](0x1,0x1,0x5622),_0x5e8e45=_0x26a9b2['createBufferSource']();
_0x5e8e45['buffer']=_0x2915f7,_0x5e8e45['connect'](_0x26a9b2['destination']),'undefined'===typeof _0x5e8e45['start']?_0x5e8e45['noteOn'](0x0):_0x5e8e45['start'](0x0),setTimeout(function(){
(_0x5e8e45['playbackState']===_0x5e8e45['PLAYING_STATE']||_0x5e8e45['playbackState']===_0x5e8e45['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0xb9bf24,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0xb9bf24,!0x1);

}
},'initHTML5Audio':function(_0x2366c0){
if(this['useHTML5Audio']&&this['audio']){
var _0x3aba93=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x3aba93['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x3aba93['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x3aba93['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x3aba93['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x3aba93['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x3aba93['canPlayType']('audio/x-m4a;
')||_0x3aba93['canPlayType']('audio/m4a;
')||_0x3aba93['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x3aba93['canPlayType']('audio/x-mp4;
')||_0x3aba93['canPlayType']('audio/mp4;
')||_0x3aba93['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x3aba93['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x4d83c6 in _0x2366c0){
this['soundList'][_0x4d83c6]=_0x4d83c6;
var _0x413d74=_0x2366c0[_0x4d83c6]['path'],_0x3aba93=_0x413d74+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x413d74=_0x413d74+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x19f7f9=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x19f7f9=_0x3aba93:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x19f7f9=_0x413d74);
if(_0x19f7f9){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x19f7f9=_0x413d74):(_0x2366c0=navigator['userAgent']['toLowerCase'](),-0x1!=_0x2366c0['indexOf']('safari')&&-0x1>=_0x2366c0['indexOf']('chrome')&&(_0x19f7f9=_0x413d74)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x19f7f9,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x19f7f9,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x49916a=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x49916a,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x49916a,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x1c7c63,_0x5498d1){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x5498d1&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x10ea0f='start',_0x352106='stop',_0x374408=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x374408['start']&&(_0x10ea0f='noteOn'),this['webaudio']['compatibility']['start']=_0x10ea0f,'function'!==typeof _0x374408['stop']&&(_0x352106='noteOff'),this['webaudio']['compatibility']['stop']=_0x352106,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x4cbd4d){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x1c7c63||isNaN(_0x1c7c63))_0x1c7c63=0x0,this['pausedTime']&&(_0x1c7c63=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x1c7c63,this['webaudio']['buffer']['duration']-_0x1c7c63),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x1c7c63));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x1c7c63);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x12ac87=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x1c7c63)&&(_0x1c7c63=0x0,this['pausedTime']&&(_0x1c7c63=this['pausedTime'])),_0x10ea0f=this['_duration']-_0x1c7c63,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x20a9b7=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x20a9b7;

}this['play']();

}['bind'](this),0x3e8*_0x10ea0f+this['playDelay']),0x4===_0x12ac87['readyState']||!_0x12ac87['readyState']&&navigator['isCocoonJS'])_0x12ac87['readyState']=0x4,_0x12ac87['currentTime']=_0x1c7c63,_0x12ac87['muted']=this['muteFlag']||_0x12ac87['muted'],_0x12ac87['volume']=this['_volume'],setTimeout(function(){
_0x12ac87['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x3c519b=function(){
typeof('function'==this['play'])&&(this['play'](),_0x12ac87['removeEventListener']('canplaythrough',_0x3c519b,!0x1));

}['bind'](this);
_0x12ac87['addEventListener']('canplaythrough',_0x3c519b,!0x1);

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
var _0x247f52=this['audio'];
0x4==_0x247f52['readyState']&&(this['pausedTime']=_0x247f52['currentTime'],_0x247f52['currentTime']=0x0,_0x247f52['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x30b5c9){
if(isNaN(_0x30b5c9)||null==_0x30b5c9)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x30b5c9,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x3c6865){
this['parent'](_0x3c6865),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x5782ca){
this['parent'](_0x5782ca),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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

},'muteSFX':function(_0x48f2f0){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x48f2f0);

},'muteBGM':function(_0x1617f8){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x1617f8);

},'unmuteSFX':function(_0x2b8021){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x2b8021);

},'unmuteBGM':function(_0x55bad8){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x55bad8);

},'muteAll':function(_0x4c40da){
this['muteSFX'](_0x4c40da),this['muteBGM'](_0x4c40da);

},'unmuteAll':function(_0x519ca9){
this['unlockWebAudio'](),this['unmuteSFX'](_0x519ca9),this['unmuteBGM'](_0x519ca9);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x4ff2de;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x553537=this['bgmPlayer']['jukeboxPlayer'];
if(_0x553537){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x4ff2de=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x5164b5=0.1;
ig['ua']['mobile']&&(_0x5164b5=0.115,ig['ua']['android']&&(_0x5164b5=0.45,_0x4ff2de&&(_0x5164b5=0.3))),_0x553537['settings']['spritemap']['music']&&(_0x4ff2de=_0x553537['settings']['spritemap']['music']['end']-_0x5164b5,_0x553537['getCurrentTime']()>=_0x4ff2de&&(_0x4ff2de=_0x553537['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x553537['play'](_0x4ff2de,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x5164b5)):_0x553537['setCurrentTime'](_0x4ff2de)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x4ff2de=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x5164b5=0.1,ig['ua']['mobile']&&(_0x5164b5=0.115,ig['ua']['android']&&(_0x5164b5=0.45,_0x4ff2de&&(_0x5164b5=0.3))),_0x553537=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x553537=0.05),ig['music']['currentTrack']&&(_0x4ff2de=ig['music']['currentTrack']['duration']-_0x5164b5,ig['music']['currentTrack']['currentTime']>=_0x4ff2de&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x553537,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x5164b5)):ig['music']['currentTrack']['currentTime']=_0x553537)));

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
var _0x2ef3a6=null;
return this['browserPrefixes']['forEach'](function(_0x20bb23){
if(this['getHiddenPropertyName'](_0x20bb23)in document)return _0x2ef3a6=_0x20bb23;

}['bind'](this)),_0x2ef3a6;

},'getHiddenPropertyName':function(_0x36205d){
return _0x36205d?_0x36205d+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x3382f2){
return(_0x3382f2?_0x3382f2:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x4b9822){
return _0x4b9822?_0x4b9822+'VisibilityState':'visibilityState';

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

},'focus':function(_0x106812){
window['focus']&&_0x106812&&(document['activeElement']&&'function'===typeof document['activeElement']['blur']&&document['activeElement']['blur'](),window['focus']());

},'handleDelayedEvent':function(_0x393f16){
if(!this['hasView']()||'pause'===_0x393f16['type']||'pageHide'===_0x393f16['type']||'blur'===_0x393f16['type']||'focusout'===_0x393f16['type']){
if('blur'===_0x393f16['type']||'focusout'===_0x393f16['type']){
var _0x4710cf=_0x393f16['path']||_0x393f16['composedPath']&&_0x393f16['composedPath']();
if(_0x4710cf&&0x2<_0x4710cf['length']||_0x393f16['srcElement']&&('INPUT'===_0x393f16['srcElement']['tagName']||'TEXTAREA'===_0x393f16['srcElement']['tagName']))return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x393f16);

}if('focus'===_0x393f16['type']||'focusin'===_0x393f16['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x393f16);

},'startDelayedEventHandler':function(_0x2c2828){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x5c3853){
this['handleDelayedEvent'](_0x5c3853);

}['bind'](this,_0x2c2828),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x2c2828):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x25145e){
this['handleDelayedEvent'](_0x25145e);

}['bind'](this,_0x2c2828),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x2c2828):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x4049e9){
this['handleDelayedEvent'](_0x4049e9);

}['bind'](this,_0x2c2828),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x2c2828);

},'onChange':function(_0x27bdac){
this['startDelayedEventHandler'](_0x27bdac);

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

},'isSet':function(_0x38c4c2){
return null!==this['get'](_0x38c4c2);

},'initUnset':function(_0x21f7eb,_0x45f773){
null===this['get'](_0x21f7eb)&&this['set'](_0x21f7eb,_0x45f773);

},'get':function(_0xe8d99d){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0xe8d99d));

}catch(_0x5498d4){
return window['localStorage']['getItem'](_0xe8d99d);

}
},'getInt':function(_0x480582){
return~~this['get'](_0x480582);

},'getFloat':function(_0x1dcec1){
return parseFloat(this['get'](_0x1dcec1));

},'getBool':function(_0x5468ba){
return!!this['get'](_0x5468ba);

},'key':function(_0x4a1008){
return this['isCapable']()?window['localStorage']['key'](_0x4a1008):null;

},'set':function(_0xdfd612,_0x14c0b6){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0xdfd612,JSON['stringify'](_0x14c0b6));

}catch(_0x2294c3){
console['log'](_0x2294c3);

}
},'setHighest':function(_0x11e9cb,_0x9ff4b5){
_0x9ff4b5>this['getFloat'](_0x11e9cb)&&this['set'](_0x11e9cb,_0x9ff4b5);

},'remove':function(_0x3ff525){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x3ff525);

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
for(var _0x2eb730 in this['bindings']){
this[_0x2eb730]=_0x2eb730;
for(var _0x33f46b=0x0;
_0x33f46b<this['bindings'][_0x2eb730]['length'];
_0x33f46b++)ig['input']['bind'](this['bindings'][_0x2eb730][_0x33f46b],_0x2eb730);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
var _0x457398=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']);
return this['pos']['set'](ig['input']['mouse']['x']*_0x457398/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']*_0x457398/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'PREVENT_PAGE_SCROLLING_OVER_IFRAME':[ig['KEY']['UP_ARROW'],ig['KEY']['DOWN_ARROW'],ig['KEY']['LEFT_ARROW'],ig['KEY']['RIGHT_ARROW'],ig['KEY']['PAGE_UP'],ig['KEY']['PAGE_DOWN']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'moveup':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'movedown':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW']]
},'init':function(){
for(var _0x3e893b in this['bindings']){
this[_0x3e893b]=_0x3e893b;
for(var _0x5bc399=0x0;
_0x5bc399<this['bindings'][_0x3e893b]['length'];
_0x5bc399++)ig['input']['bind'](this['bindings'][_0x3e893b][_0x5bc399],_0x3e893b);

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
var _0x384ae0=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x384ae0&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x384ae0;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0xdf7a83){
return'object'==typeof _0xdf7a83?_0xdf7a83['pressed']:0x1==_0xdf7a83;

},'buttonDown':function(_0x272e20){
if(_0x272e20=this['bindings'][_0x272e20])this['states'][_0x272e20]=!0x0,this['downLocks'][_0x272e20]||(this['presses'][_0x272e20]=!0x0,this['downLocks'][_0x272e20]=!0x0);

},'buttonUp':function(_0x3b3882){
if((_0x3b3882=this['bindings'][_0x3b3882])&&this['downLocks'][_0x3b3882]&&!this['upLocks'][_0x3b3882])this['states'][_0x3b3882]=!0x1,this['releases'][_0x3b3882]=!0x0,this['upLocks'][_0x3b3882]=!0x0;

},'clearPressed':function(){
for(var _0x19ca06 in this['releases'])this['states'][_0x19ca06]=!0x1,this['downLocks'][_0x19ca06]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x3d5430,_0x2a7660){
this['bindings'][_0x3d5430]=_0x2a7660;

},'unbind':function(_0x2e23cd){
this['releases'][this['bindings'][_0x2e23cd]]=!0x0,this['bindings'][_0x2e23cd]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0xf96f07){
return this['states'][_0xf96f07];

},'pressed':function(_0x10b276){
return this['presses'][_0x10b276];

},'released':function(_0x16111f){
return this['releases'][_0x16111f];

},'clamp':function(_0x25c7fd,_0x383a97,_0xf69f89){
return _0x25c7fd<_0x383a97?_0x383a97:_0x25c7fd>_0xf69f89?_0xf69f89:_0x25c7fd;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x1077d1 in this['bindings']){
for(var _0x62f72=!0x1,_0x477c4f=0x0;
_0x477c4f<this['list']['length'];
_0x477c4f++){
var _0x308ff5=this['list'][_0x477c4f];
if(_0x308ff5&&_0x308ff5['buttons']&&this['buttonPressed'](_0x308ff5['buttons'][_0x1077d1])){
_0x62f72=!0x0;
break;

}
}_0x62f72?this['buttonDown'](_0x1077d1):this['buttonUp'](_0x1077d1);

}for(_0x477c4f=0x0;
_0x477c4f<this['list']['length'];
_0x477c4f++)if((_0x308ff5=this['list'][_0x477c4f])&&_0x308ff5['axes']){
_0x1077d1=_0x308ff5['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x62f72=_0x308ff5['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x23658e=_0x308ff5['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x308ff5=_0x308ff5['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x1077d1)?0x0:_0x1077d1,this['leftStick']['y']+=isNaN(_0x62f72)?0x0:_0x62f72,this['rightStick']['x']+=isNaN(_0x23658e)?0x0:_0x23658e,this['rightStick']['y']+=isNaN(_0x308ff5)?0x0:_0x308ff5;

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
for(var _0x155c2c in this['bindings'])for(var _0x115015=0x0;
_0x115015<this['bindings'][_0x155c2c]['length'];
_0x115015++)ig['gamepadInput']['bind'](this['bindings'][_0x155c2c][_0x115015],_0x155c2c);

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
for(var _0x2829b8=[],_0x16d052=0x0;
_0x16d052<ig['multitouchInput']['touches']['length'];
_0x16d052++){
var _0x2d7307=ig['multitouchInput']['touches'][_0x16d052];
_0x2829b8['push']({
'x':_0x2d7307['x'],'y':_0x2d7307['y']
});

}return _0x2829b8;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x59cbd3){
if(ig['ua']['touchDevice']){
var _0x323761=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2bfc0b=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x323761=ig['system']['scale']*(_0x323761/ ig['system']['realWidth']),_0x2bfc0b=ig['system']['scale']*(_0x2bfc0b/ ig['system']['realHeight']);
if(_0x59cbd3['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x59cbd3['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0xf4316d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xf4316d=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x57236b=0x0;
_0x57236b<_0x59cbd3['touches']['length'];
_0x57236b++){
var _0x1453b7=_0x59cbd3['touches'][_0x57236b];
_0x1453b7&&this['touches']['push']({
'x':(_0x1453b7['clientX']-_0xf4316d['left'])/_0x323761,'y':(_0x1453b7['clientY']-_0xf4316d['top'])/_0x2bfc0b
});

}
}else this['windowMove'](_0x59cbd3);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5f699e){

}
},'touchdown':function(_0x5781db){
var _0x216b44=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1c0631=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x216b44=ig['system']['scale']*(_0x216b44/ ig['system']['realWidth']),_0x1c0631=ig['system']['scale']*(_0x1c0631/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x5781db);
else{
if(ig['ua']['touchDevice']&&_0x5781db['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x5781db['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x4549b6={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4549b6=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3e7b01=0x0;
_0x3e7b01<_0x5781db['touches']['length'];
_0x3e7b01++){
var _0x5c2bed=_0x5781db['touches'][_0x3e7b01];
_0x5c2bed&&this['touches']['push']({
'x':(_0x5c2bed['clientX']-_0x4549b6['left'])/_0x216b44,'y':(_0x5c2bed['clientY']-_0x4549b6['top'])/_0x1c0631
});

}
}
}
},'touchup':function(_0x4bca99){
var _0x3dca82=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x3dca82=ig['system']['scale']*(_0x3dca82/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x4bca99);
else{
this['lastEventUp']=_0x4bca99;
var _0xea5189={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xea5189=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x4bca99=(_0x4bca99['changedTouches'][0x0]['clientX']-_0xea5189['left'])/_0x3dca82;
for(_0x3dca82=0x0;
_0x3dca82<this['touches']['length'];
_0x3dca82++)this['touches'][_0x3dca82]['x']>=_0x4bca99-0x28&&this['touches'][_0x3dca82]['x']<=_0x4bca99+0x28&&this['touches']['splice'](_0x3dca82,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x370475){

}
},'windowKeyDown':function(_0x46ec89){
var _0x468fd8=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x52c5a8=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x468fd8=ig['system']['scale']*(_0x468fd8/ ig['system']['realWidth']),_0x52c5a8=ig['system']['scale']*(_0x52c5a8/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x5b8835={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5b8835=ig['system']['canvas']['getBoundingClientRect']()),_0x46ec89=_0x46ec89['changedTouches']?_0x46ec89['changedTouches']:[_0x46ec89];
for(var _0x5e4320=0x0;
_0x5e4320<_0x46ec89['length'];
++_0x5e4320){
for(var _0x103483=_0x46ec89[_0x5e4320],_0x37376e='undefined'!=typeof _0x103483['identifier']?_0x103483['identifier']:'undefined'!=typeof _0x103483['pointerId']?_0x103483['pointerId']:0x1,_0x2efc17=(_0x103483['clientX']-_0x5b8835['left'])/_0x468fd8,_0x103483=(_0x103483['clientY']-_0x5b8835['top'])/_0x52c5a8,_0x39a4c9=0x0;
_0x39a4c9<this['touches']['length'];
++_0x39a4c9)this['touches'][_0x39a4c9]['identifier']==_0x37376e&&this['touches']['splice'](_0x39a4c9,0x1);
this['touches']['push']({
'x':_0x2efc17,'y':_0x103483,'identifier':_0x37376e
});

}for(_0x468fd8=0x0;
_0x468fd8<this['touches']['length'];
_0x468fd8++);

}
},'windowKeyUp':function(_0x112a7e){
_0x112a7e='undefined'!=typeof _0x112a7e['identifier']?_0x112a7e['identifier']:'undefined'!=typeof _0x112a7e['pointerId']?_0x112a7e['pointerId']:0x1;
for(var _0x40b75c=0x0;
_0x40b75c<this['touches']['length'];
++_0x40b75c)this['touches'][_0x40b75c]['identifier']==_0x112a7e&&this['touches']['splice'](_0x40b75c,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2473e0){

}
},'windowMove':function(_0x565120){
var _0x310a9b=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x41bb94=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x310a9b=ig['system']['scale']*(_0x310a9b/ ig['system']['realWidth']),_0x41bb94=ig['system']['scale']*(_0x41bb94/ ig['system']['realHeight']),_0x499ee0={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x499ee0=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x260c83='undefined'!=typeof _0x565120['identifier']?_0x565120['identifier']:'undefined'!=typeof _0x565120['pointerId']?_0x565120['pointerId']:0x1,_0x8d0b41=0x0;
_0x8d0b41<this['touches']['length'];
++_0x8d0b41)if(this['touches'][_0x8d0b41]['identifier']==_0x260c83){
var _0x7053f4=(_0x565120['clientY']-_0x499ee0['top'])/_0x41bb94;
this['touches'][_0x8d0b41]['x']=(_0x565120['clientX']-_0x499ee0['left'])/_0x310a9b,this['touches'][_0x8d0b41]['y']=_0x7053f4;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3cc3f0){

}
},'clear':function(){
for(var _0x1ea609=0x0;
_0x1ea609<this['released']['length'];
++_0x1ea609)this['released'][_0x1ea609]&&(this['released']['splice'](_0x1ea609,0x1),_0x1ea609--);

},'pollMultitouch':function(_0x561ae8){
!this['multitouchCapable']&&0x1<_0x561ae8&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x113267,_0x398c08){
for(var _0x2af383=0x0;
_0x2af383<_0x398c08['length'];
_0x2af383++)for(var _0x38ccde=0x0;
_0x38ccde<_0x113267['length'];
_0x38ccde++)_0x113267[_0x38ccde]['identifier']===_0x398c08[_0x2af383]['identifier']&&(_0x113267['splice'](_0x38ccde,0x1),_0x38ccde--);

},'updateSizeProperties':function(){
var _0x45b27c=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5bc467=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x45b27c/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x5bc467/ ig['system']['realHeight']);

},'upgrade':function(_0x20d015,_0x4092ea,_0x2205fd){
var _0x3e6c86={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3e6c86=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x180fd5=(_0x2205fd['clientX']-_0x3e6c86['left'])/this['scaleX'],_0x3e6c86=(_0x2205fd['clientY']-_0x3e6c86['top'])/this['scaleY'],_0x57e5f9=0x0;
_0x57e5f9<_0x20d015['length'];
_0x57e5f9++)if(void 0x0!==typeof _0x20d015[_0x57e5f9]['identifier']&&void 0x0!==typeof _0x2205fd['identifier']&&_0x2205fd['identifier']===_0x20d015[_0x57e5f9]['identifier']){
_0x20d015['splice'](_0x57e5f9,0x1),_0x4092ea['push']({
'identifier':_0x2205fd['identifier'],'x':_0x180fd5,'y':_0x3e6c86
});
break;

}
},'updateArray':function(_0x4faa1d,_0xd85178){
var _0x2662a3={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2662a3=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x2e5b05=(_0xd85178['clientX']-_0x2662a3['left'])/this['scaleX'],_0x2662a3=(_0xd85178['clientY']-_0x2662a3['top'])/this['scaleY'],_0x1a1d74=0x0;
_0x1a1d74<_0x4faa1d['length'];
_0x1a1d74++)if(void 0x0!==typeof _0x4faa1d[_0x1a1d74]['identifier']&&void 0x0!==typeof _0xd85178['identifier']&&_0xd85178['identifier']===_0x4faa1d[_0x1a1d74]['identifier']){
_0x4faa1d[_0x1a1d74]['x']=_0x2e5b05,_0x4faa1d[_0x1a1d74]['y']=_0x2662a3;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x23dff8,_0x5876c2){
null===this['get'](_0x23dff8)&&this['set'](_0x23dff8,_0x5876c2);

},'set':function(_0x3a688e,_0x392841){
this['tempData'][_0x3a688e]=JSON['stringify'](_0x392841);

},'setHighest':function(_0x270b63,_0x3be6ec){
_0x3be6ec>this['getFloat'](_0x270b63)&&this['set'](_0x270b63,_0x3be6ec);

},'get':function(_0x5a27b2){
return'undefined'==typeof this['tempData'][_0x5a27b2]?null:JSON['parse'](this['tempData'][_0x5a27b2]);

},'getInt':function(_0x5c2954){
return~~this['get'](_0x5c2954);

},'getFloat':function(_0x22776b){
return parseFloat(this['get'](_0x22776b));

},'getBool':function(_0x27f4f8){
return!!this['get'](_0x27f4f8);

},'isSet':function(_0x58756b){
return null!==this['get'](_0x58756b);

},'remove':function(_0x2abc72){
delete this['tempData'][_0x2abc72];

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

}catch(_0x5966a7){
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

},'press':function(_0x40ebd6){
return ig['input']['pressed'](_0x40ebd6)||this['gamepad']&&this['gamepad']['press'](_0x40ebd6)?!0x0:!0x1;

},'held':function(_0x57907f){
return ig['input']['state'](_0x57907f)||this['gamepad']&&this['gamepad']['state'](_0x57907f)?!0x0:!0x1;

},'release':function(_0x5b437d){
return ig['input']['released'](_0x5b437d)||this['gamepad']&&this['gamepad']['released'](_0x5b437d)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x31eba1,_0x5ea2cb,_0x1a7889,_0x4902f1,_0x1abf1c){
return _0x31eba1['x']>_0x5ea2cb+_0x4902f1||_0x31eba1['x']<_0x5ea2cb||_0x31eba1['y']>_0x1a7889+_0x1abf1c||_0x31eba1['y']<_0x1a7889?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x173321){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x1e8e96){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x1e8e96):null;

},'storageGet':function(_0x233d62){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x233d62):null;

},'storageSet':function(_0x3aab67,_0x1cc864){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x3aab67,_0x1cc864):null;

},'assert':function(_0x5d88ac,_0x12195b,_0x3c296e){
if(_0x12195b!==_0x3c296e)throw'actualValue:'+_0x12195b+'\x20not\x20equal\x20to\x20testValue:'+_0x3c296e+'\x20at\x20'+_0x5d88ac;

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
var _0x274ecc=this['storage']['get'](this['storageName']);
if(null===_0x274ecc||'undefined'===typeof _0x274ecc)_0x274ecc=this['initData']();
for(var _0xdd6506 in _0x274ecc)this['sessionData'][_0xdd6506]=_0x274ecc[_0xdd6506];
this['storage']['set'](this['storageName'],_0x274ecc);

},ig['Game']['prototype']['saveAll']=function(){
var _0x529829=this['storage']['get'](this['storageName']),_0x30a537;
for(_0x30a537 in _0x529829)_0x529829[_0x30a537]=this['sessionData'][_0x30a537];
this['storage']['set'](this['storageName'],_0x529829);

},ig['Game']['prototype']['load']=function(_0x2f311b){
return this['storage']['get'](this['storageName'])[_0x2f311b];

},ig['Game']['prototype']['save']=function(_0x22529d,_0x452498){
var _0x506844=this['storage']['get'](this['storageName']);
_0x506844[_0x22529d]=_0x452498,this['storage']['set'](this['storageName'],_0x506844);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','splashDesktop':new ig['Image']('media/graphics/sprites/bg2.png'),'splashMobile':new ig['Image']('media/graphics/sprites/bg2.png'),'loadingTitle':new ig['Image']('media/graphics/sprites/title.png'),'loadingBg':new ig['Image']('media/graphics/sprites/loading-bg.png'),'loadingFill':new ig['Image']('media/graphics/sprites/loading.png'),'customAnim':new ig['AnimationSheet']('media/graphics/splash/loading/anim.png',0x100,0xa0),'init':function(_0x392713,_0x4534d5){
this['parent'](_0x392713,_0x4534d5),this['setupCustomAnimation'](),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['_endParent']=this['parent'],this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass']);

}['bind'](this)):(this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass'])),this['draw']();

},'tapToStartDiv':function(_0x2008c2){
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

}catch(_0x255fa7){
console['log'](_0x255fa7);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x2008c2&&_0x2008c2();

});

}
},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'],this['animWidth']=this['customAnim']['width'],this['customAnim']=new ig['Animation'](this['customAnim'],0.025,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);

},'animate':function(){
ig['Timer']['step']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x3dd49b=ig['system']['scale'];
ig['ua']['mobile']?this['splashMobile']['draw'](ig['system']['width']/0x2-this['splashDesktop']['width']/0x2,ig['system']['height']/0x2-this['splashDesktop']['height']/0x2):this['splashDesktop']['draw'](ig['system']['width']/0x2-this['splashDesktop']['width']/0x2,ig['system']['height']/0x2-this['splashDesktop']['height']/0x2),this['splashDesktop']['draw'](ig['system']['width']/0x2-0x2*(this['splashDesktop']['width']/0x2),ig['system']['height']/0x2-this['splashDesktop']['height']/0x2),this['splashDesktop']['draw'](ig['system']['width']/0x2+this['splashDesktop']['width']/0x2,ig['system']['height']/0x2-this['splashDesktop']['height']/0x2),ig['system']['context']['drawImage'](this['loadingBg']['data'],0x0,0x0,this['loadingBg']['width'],this['loadingBg']['height'],ig['system']['width']/0x2-this['loadingBg']['width']/0x2,0.67*ig['system']['height'],this['loadingBg']['width']*_0x3dd49b,this['loadingBg']['height']*_0x3dd49b),ig['system']['context']['drawImage'](this['loadingFill']['data'],0x0,0x0,this['loadingFill']['width'],this['loadingFill']['height'],ig['system']['width']/0x2-this['loadingFill']['width']/0x2,0.67*ig['system']['height'],this['loadingFill']['width']*_0x3dd49b*this['_drawStatus'],this['loadingFill']['height']*_0x3dd49b),this['animate'](),ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['font']='16px\x20bahnschrift',this['loadingTitle']['draw'](ig['system']['width']/0x2-0.5*this['loadingTitle']['width'],0.35*ig['system']['height']-0.5*this['loadingTitle']['height']);
var _0x238a52;
ig['system']['context']['font']='bold\x2014px\x20bahnschrift',ig['system']['context']['fillStyle']='#926E76',text=_STRINGS['Splash']['Loading'],_0x3dd49b=ig['system']['width']/0x2-1.5*ig['system']['context']['measureText'](text)['width'],_0x238a52=0.6*ig['system']['height'],ig['system']['context']['font']='50px\x20bahnschrift',ig['system']['context']['fillText'](text,_0x3dd49b,_0x238a52),text=_STRINGS['Splash']['LogoLine2'],ig['system']['context']['measureText'](text),this['drawVersion']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x4e658d=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x4e658d['save'](),_0x4e658d['textBaseline']='bottom',_0x4e658d['textAlign']='left',_0x4e658d['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x4e658d['fillStyle']=fillStyle||'#ffffff',_0x4e658d['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x4e658d['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x312c99){
for(var _0x231619=0x0;
_0x231619<this['length'];
++_0x231619)if(this[_0x231619]===_0x312c99)return _0x231619;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x4f2e70=[],_0x3ed2da=0x0;
_0x3ed2da<this['tweens']['length'];
_0x3ed2da++)this['tweens'][_0x3ed2da]['update'](),this['tweens'][_0x3ed2da]['complete']||_0x4f2e70['push'](this['tweens'][_0x3ed2da]);
this['tweens']=_0x4f2e70;

}
},ig['Entity']['prototype']['tween']=function(_0x2ed1b5,_0x5e4360,_0xd813cf){
return _0x2ed1b5=new ig['Tween'](this,_0x2ed1b5,_0x5e4360,_0xd813cf),this['tweens']['push'](_0x2ed1b5),_0x2ed1b5;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x22cda8=0x0;
_0x22cda8<this['tweens']['length'];
_0x22cda8++)this['tweens'][_0x22cda8]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x260870=0x0;
_0x260870<this['tweens']['length'];
_0x260870++)this['tweens'][_0x260870]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x408e59){
for(var _0x3e9fff=0x0;
_0x3e9fff<this['tweens']['length'];
_0x3e9fff++)this['tweens'][_0x3e9fff]['stop'](_0x408e59);

},ig['Tween']=function(_0x297f9e,_0x250849,_0x207693,_0x9efb99){
var _0x5ed7f4={

},_0x457d03={

},_0x2cfaa6={

},_0x216607=0x0,_0x1c4bb=!0x1,_0x421bd5=!0x1,_0x22e6a5=!0x1;
this['duration']=_0x207693,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x9efb99),this['loopNum']=this['loopCount'],this['chain']=function(_0x2220b5){
_0x22e6a5=_0x2220b5;

},this['initEnd']=function(_0x15c74b,_0x28dfe8,_0x530c60){
if('object'!==typeof _0x28dfe8[_0x15c74b])_0x530c60[_0x15c74b]=_0x28dfe8[_0x15c74b];
else{
for(subprop in _0x28dfe8[_0x15c74b])_0x530c60[_0x15c74b]||(_0x530c60[_0x15c74b]={

}),this['initEnd'](subprop,_0x28dfe8[_0x15c74b],_0x530c60[_0x15c74b]);

}
},this['initStart']=function(_0x4889f9,_0x84cb8b,_0x51c635,_0x529722){
if('object'!==typeof _0x51c635[_0x4889f9])'undefined'!==typeof _0x84cb8b[_0x4889f9]&&(_0x529722[_0x4889f9]=_0x51c635[_0x4889f9]);
else{
for(subprop in _0x51c635[_0x4889f9])_0x529722[_0x4889f9]||(_0x529722[_0x4889f9]={

}),'undefined'!==typeof _0x84cb8b[_0x4889f9]&&this['initStart'](subprop,_0x84cb8b[_0x4889f9],_0x51c635[_0x4889f9],_0x529722[_0x4889f9]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x216607=0x0,-0x1==_0x297f9e['tweens']['indexOf'](this)&&_0x297f9e['tweens']['push'](this),_0x421bd5=!0x0,_0x1c4bb=new ig['Timer']();
for(var _0x492d21 in _0x250849)this['initEnd'](_0x492d21,_0x250849,_0x457d03);
for(_0x492d21 in _0x457d03)this['initStart'](_0x492d21,_0x457d03,_0x297f9e,_0x5ed7f4),this['initDelta'](_0x492d21,_0x2cfaa6,_0x297f9e,_0x457d03);

},this['initDelta']=function(_0x9f9d96,_0x4133e1,_0x36b55,_0xc8ce6){
if('object'!==typeof _0xc8ce6[_0x9f9d96])_0x4133e1[_0x9f9d96]=_0xc8ce6[_0x9f9d96]-_0x36b55[_0x9f9d96];
else{
for(subprop in _0xc8ce6[_0x9f9d96])_0x4133e1[_0x9f9d96]||(_0x4133e1[_0x9f9d96]={

}),this['initDelta'](subprop,_0x4133e1[_0x9f9d96],_0x36b55[_0x9f9d96],_0xc8ce6[_0x9f9d96]);

}
},this['propUpdate']=function(_0x4e626e,_0x1e2b69,_0x1f3a53,_0x27c2ab,_0x4f9dc4){
if('object'!==typeof _0x1f3a53[_0x4e626e])_0x1e2b69[_0x4e626e]='undefined'!=typeof _0x1f3a53[_0x4e626e]?_0x1f3a53[_0x4e626e]+_0x27c2ab[_0x4e626e]*_0x4f9dc4:_0x1e2b69[_0x4e626e];
else{
for(subprop in _0x1f3a53[_0x4e626e])this['propUpdate'](subprop,_0x1e2b69[_0x4e626e],_0x1f3a53[_0x4e626e],_0x27c2ab[_0x4e626e],_0x4f9dc4);

}
},this['propSet']=function(_0x2180d0,_0x2d3902,_0x2097c5){
if('object'!==typeof _0x2d3902[_0x2180d0])_0x2097c5[_0x2180d0]=_0x2d3902[_0x2180d0];
else{
for(subprop in _0x2d3902[_0x2180d0])_0x2097c5[_0x2180d0]||(_0x2097c5[_0x2180d0]={

}),this['propSet'](subprop,_0x2d3902[_0x2180d0],_0x2097c5[_0x2180d0]);

}
},this['update']=function(){
if(!_0x421bd5)return!0x1;
if(this['delay']){
if(_0x1c4bb['delta']()<this['delay'])return;
this['delay']=0x0,_0x1c4bb['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x246870=(_0x1c4bb['delta']()+_0x216607)/this['duration'],_0x246870=0x1<_0x246870?0x1:_0x246870,_0x3f4e23=this['easing'](_0x246870);
for(property in _0x2cfaa6)this['propUpdate'](property,_0x297f9e,_0x5ed7f4,_0x2cfaa6,_0x3f4e23);
if(0x1<=_0x246870){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x22e6a5&&_0x22e6a5['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x5ed7f4)this['propSet'](property,_0x5ed7f4,_0x297f9e);
_0x216607=0x0,_0x1c4bb['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x246870={

},_0x3f4e23={

},ig['merge'](_0x246870,_0x457d03),ig['merge'](_0x3f4e23,_0x5ed7f4),ig['merge'](_0x5ed7f4,_0x246870),ig['merge'](_0x457d03,_0x3f4e23);
for(property in _0x457d03)this['initDelta'](property,_0x2cfaa6,_0x297f9e,_0x457d03);
_0x216607=0x0,_0x1c4bb['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x1c4bb&&_0x1c4bb['delta']&&(_0x216607+=_0x1c4bb['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x1c4bb&&_0x1c4bb['reset']&&_0x1c4bb['reset']();

},this['stop']=function(_0xdecbcd){
_0xdecbcd&&(this['loop']=this['complete']=this['paused']=!0x1,_0x216607+=_0x207693,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x1123a6){
return _0x1123a6;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x3f9e52){
return _0x3f9e52*_0x3f9e52;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x4251b0){
return-_0x4251b0*(_0x4251b0-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x1ff6e9){
return 0x1>(_0x1ff6e9*=0x2)?0.5*_0x1ff6e9*_0x1ff6e9:-0.5*(--_0x1ff6e9*(_0x1ff6e9-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x14fffe){
return _0x14fffe*_0x14fffe*_0x14fffe;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x731036){
return--_0x731036*_0x731036*_0x731036+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x116f6a){
return 0x1>(_0x116f6a*=0x2)?0.5*_0x116f6a*_0x116f6a*_0x116f6a:0.5*((_0x116f6a-=0x2)*_0x116f6a*_0x116f6a+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x13d8dc){
return _0x13d8dc*_0x13d8dc*_0x13d8dc*_0x13d8dc;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x4375de){
return-(--_0x4375de*_0x4375de*_0x4375de*_0x4375de-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x208983){
return 0x1>(_0x208983*=0x2)?0.5*_0x208983*_0x208983*_0x208983*_0x208983:-0.5*((_0x208983-=0x2)*_0x208983*_0x208983*_0x208983-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x33d15d){
return _0x33d15d*_0x33d15d*_0x33d15d*_0x33d15d*_0x33d15d;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x408a45){
return(_0x408a45-=0x1)*_0x408a45*_0x408a45*_0x408a45*_0x408a45+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x2fbad8){
return 0x1>(_0x2fbad8*=0x2)?0.5*_0x2fbad8*_0x2fbad8*_0x2fbad8*_0x2fbad8*_0x2fbad8:0.5*((_0x2fbad8-=0x2)*_0x2fbad8*_0x2fbad8*_0x2fbad8*_0x2fbad8+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x473cbf){
return-Math['cos'](_0x473cbf*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x39bdc1){
return Math['sin'](_0x39bdc1*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0xb30dc1){
return-0.5*(Math['cos'](Math['PI']*_0xb30dc1)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x173f54){
return 0x0==_0x173f54?0x0:Math['pow'](0x2,0xa*(_0x173f54-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x4bf23b){
return 0x1==_0x4bf23b?0x1:-Math['pow'](0x2,-0xa*_0x4bf23b)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x6e9e09){
return 0x0==_0x6e9e09?0x0:0x1==_0x6e9e09?0x1:0x1>(_0x6e9e09*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x6e9e09-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x6e9e09-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x2163dd){
return-(Math['sqrt'](0x1-_0x2163dd*_0x2163dd)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x1d5ffe){
return Math['sqrt'](0x1- --_0x1d5ffe*_0x1d5ffe);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0xa49d2e){
return 0x1>(_0xa49d2e/=0.5)?-0.5*(Math['sqrt'](0x1-_0xa49d2e*_0xa49d2e)-0x1):0.5*(Math['sqrt'](0x1-(_0xa49d2e-=0x2)*_0xa49d2e)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x3961f4){
var _0x3feba3,_0x901943=0.1,_0x55e129=0.4;
if(0x0==_0x3961f4)return 0x0;
if(0x1==_0x3961f4)return 0x1;
return _0x55e129||(_0x55e129=0.3),!_0x901943||0x1>_0x901943?(_0x901943=0x1,_0x3feba3=_0x55e129/0x4):_0x3feba3=_0x55e129/(0x2*Math['PI'])*Math['asin'](0x1/_0x901943),-(_0x901943*Math['pow'](0x2,0xa*(_0x3961f4-=0x1))*Math['sin'](0x2*(_0x3961f4-_0x3feba3)*Math['PI']/_0x55e129));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x4f6ef0){
var _0x4ae51e,_0xf096db=0.1,_0x4869b8=0.4;
if(0x0==_0x4f6ef0)return 0x0;
if(0x1==_0x4f6ef0)return 0x1;
return _0x4869b8||(_0x4869b8=0.3),!_0xf096db||0x1>_0xf096db?(_0xf096db=0x1,_0x4ae51e=_0x4869b8/0x4):_0x4ae51e=_0x4869b8/(0x2*Math['PI'])*Math['asin'](0x1/_0xf096db),_0xf096db*Math['pow'](0x2,-0xa*_0x4f6ef0)*Math['sin'](0x2*(_0x4f6ef0-_0x4ae51e)*Math['PI']/_0x4869b8)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x24343f){
var _0x39018d,_0x5b347d=0.1,_0x17b0db=0.4;
if(0x0==_0x24343f)return 0x0;
if(0x1==_0x24343f)return 0x1;
return _0x17b0db||(_0x17b0db=0.3),!_0x5b347d||0x1>_0x5b347d?(_0x5b347d=0x1,_0x39018d=_0x17b0db/0x4):_0x39018d=_0x17b0db/(0x2*Math['PI'])*Math['asin'](0x1/_0x5b347d),0x1>(_0x24343f*=0x2)?-0.5*_0x5b347d*Math['pow'](0x2,0xa*(_0x24343f-=0x1))*Math['sin'](0x2*(_0x24343f-_0x39018d)*Math['PI']/_0x17b0db):0.5*_0x5b347d*Math['pow'](0x2,-0xa*(_0x24343f-=0x1))*Math['sin'](0x2*(_0x24343f-_0x39018d)*Math['PI']/_0x17b0db)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x1e0c91){
return _0x1e0c91*_0x1e0c91*(2.70158*_0x1e0c91-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x29ebb4){
return(_0x29ebb4-=0x1)*_0x29ebb4*(2.70158*_0x29ebb4+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x138f72){
return 0x1>(_0x138f72*=0x2)?0.5*_0x138f72*_0x138f72*(3.5949095*_0x138f72-2.5949095):0.5*((_0x138f72-=0x2)*_0x138f72*(3.5949095*_0x138f72+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x5e785d){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x5e785d);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x2563f6){
return(_0x2563f6/=0x1)<0x1/2.75?7.5625*_0x2563f6*_0x2563f6:_0x2563f6<0x2/2.75?7.5625*(_0x2563f6-=1.5/2.75)*_0x2563f6+0.75:_0x2563f6<2.5/2.75?7.5625*(_0x2563f6-=2.25/2.75)*_0x2563f6+0.9375:7.5625*(_0x2563f6-=2.625/2.75)*_0x2563f6+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x5afeef){
return 0.5>_0x5afeef?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x5afeef):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x5afeef-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x41afce,_0x2cbf3a){
var _0x142975=_0x41afce['length']-0x1,_0x1227a6=_0x142975*_0x2cbf3a,_0x4629ad=Math['floor'](_0x1227a6),_0x355f82=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x2cbf3a?_0x355f82(_0x41afce[0x0],_0x41afce[0x1],_0x1227a6):0x1<_0x2cbf3a?_0x355f82(_0x41afce[_0x142975],_0x41afce[_0x142975-0x1],_0x142975-_0x1227a6):_0x355f82(_0x41afce[_0x4629ad],_0x41afce[_0x4629ad+0x1>_0x142975?_0x142975:_0x4629ad+0x1],_0x1227a6-_0x4629ad);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x3b068b){
this['standing']=!0x1,_0x3b068b['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x3b068b['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x3b068b['collision']['slope']){
var _0x4a4275=_0x3b068b['collision']['slope'];
if(0x0<this['bounciness']){
var _0x5040e2=this['vel']['x']*_0x4a4275['nx']+this['vel']['y']*_0x4a4275['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x4a4275['nx']*_0x5040e2)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x4a4275['ny']*_0x5040e2)*this['bounciness'];

}else _0x5040e2=(this['vel']['x']*_0x4a4275['x']+this['vel']['y']*_0x4a4275['y'])/(_0x4a4275['x']*_0x4a4275['x']+_0x4a4275['y']*_0x4a4275['y']),this['vel']['x']=_0x4a4275['x']*_0x5040e2,this['vel']['y']=_0x4a4275['y']*_0x5040e2,_0x4a4275=Math['atan2'](_0x4a4275['x'],_0x4a4275['y']),_0x4a4275>this['slopeStanding']['min']&&_0x4a4275<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x3b068b['pos']['x'],this['pos']['y']=_0x3b068b['pos']['y'];

},'update':function(){
this['parent'](),null!==this['clickableLayer']&&'undefined'!==typeof this['clickableLayer']&&null!==this['clickableLayer']['update']&&'function'===typeof this['clickableLayer']['update']&&this['clickableLayer']['update'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0xc8b651){
for(var _0xc1eb04=0x0;
_0xc1eb04<this['length'];
++_0xc1eb04)if(this[_0xc1eb04]===_0xc8b651)return _0xc1eb04;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x130cbc){
this['_tweens']['push'](_0x130cbc);

},'remove':function(_0x54f40e){
_0x54f40e=this['_tweens']['indexOf'](_0x54f40e),-0x1!==_0x54f40e&&this['_tweens']['splice'](_0x54f40e,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x4b977f=0x0,_0x4582a6=null;
_0x4b977f<this['_tweens']['length'];
)_0x4582a6=this['_tweens'][_0x4b977f],_0x4582a6['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x4582a6),_0x4582a6['pause']()),_0x4b977f++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x3f1d69=0x0;
_0x3f1d69<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x3f1d69]['resume'](),_0x3f1d69++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x4d0983,_0x48770e){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x4bf63e=0x0;
for(_0x4d0983=void 0x0!==_0x4d0983?_0x4d0983:ig['game']['tweens']['now']();
_0x4bf63e<this['_tweens']['length'];
)this['_tweens'][_0x4bf63e]['update'](_0x4d0983)||_0x48770e?_0x4bf63e++:this['_tweens']['splice'](_0x4bf63e,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x411b23){
this['_object']=_0x411b23;

},'to':function(_0x2b2b7,_0x1205f1){
return this['_valuesEnd']=_0x2b2b7,void 0x0!==_0x1205f1&&(this['_duration']=_0x1205f1),this;

},'start':function(_0x5a384d){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x5a384d?_0x5a384d:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x1f61bf in this['_valuesEnd']){
if(this['_valuesEnd'][_0x1f61bf]instanceof Array){
if(0x0===this['_valuesEnd'][_0x1f61bf]['length'])continue;
this['_valuesEnd'][_0x1f61bf]=[this['_object'][_0x1f61bf]]['concat'](this['_valuesEnd'][_0x1f61bf]);

}void 0x0!==this['_object'][_0x1f61bf]&&(this['_valuesStart'][_0x1f61bf]=this['_object'][_0x1f61bf],!0x1===this['_valuesStart'][_0x1f61bf]instanceof Array&&(this['_valuesStart'][_0x1f61bf]*=0x1),this['_valuesStartRepeat'][_0x1f61bf]=this['_valuesStart'][_0x1f61bf]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x23b6af=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x23b6af,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x1e39fe=0x0,_0x15e806=this['_chainedTweens']['length'];
_0x1e39fe<_0x15e806;
_0x1e39fe++)this['_chainedTweens'][_0x1e39fe]['stop']();

},'delay':function(_0x168f2a){
return this['_delayTime']=_0x168f2a,this;

},'repeat':function(_0x3ca14b){
return this['_repeat']=_0x3ca14b,this;

},'repeatDelay':function(_0x28ee2f){
return this['_repeatDelayTime']=_0x28ee2f,this;

},'yoyo':function(_0x31735d){
return this['_yoyo']=_0x31735d,this;

},'easing':function(_0x4b6e67){
return this['_easingFunction']=_0x4b6e67,this;

},'interpolation':function(_0x2a775a){
return this['_interpolationFunction']=_0x2a775a,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x3870cf){
return this['_onStartCallback']=_0x3870cf,this;

},'onUpdate':function(_0x43eebe){
return this['_onUpdateCallback']=_0x43eebe,this;

},'onComplete':function(_0x1281a3){
return this['_onCompleteCallback']=_0x1281a3,this;

},'onStop':function(_0x3dc1b6){
return this['_onStopCallback']=_0x3dc1b6,this;

},'onPause':function(_0x3e2bf0){
return this['_onPauseCallback']=_0x3e2bf0,this;

},'onResume':function(_0x47a982){
return this['_onResumeCallback']=_0x47a982,this;

},'update':function(_0x3c6466){
var _0x2abb09,_0x5167ee,_0x4c324a;
if(_0x3c6466<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x5167ee=(_0x3c6466-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x5167ee=0x1<_0x5167ee?0x1:_0x5167ee,_0x4c324a=this['_easingFunction'](_0x5167ee);
for(_0x2abb09 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x2abb09]){
var _0x1e9a12=this['_valuesStart'][_0x2abb09]||0x0,_0x40e33d=this['_valuesEnd'][_0x2abb09];
_0x40e33d instanceof Array?this['_object'][_0x2abb09]=this['_interpolationFunction'](_0x40e33d,_0x4c324a):('string'===typeof _0x40e33d&&(_0x40e33d='+'===_0x40e33d['charAt'](0x0)||'-'===_0x40e33d['charAt'](0x0)?_0x1e9a12+parseFloat(_0x40e33d):parseFloat(_0x40e33d)),'number'===typeof _0x40e33d&&(this['_object'][_0x2abb09]=_0x1e9a12+(_0x40e33d-_0x1e9a12)*_0x4c324a));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x4c324a);
if(0x1===_0x5167ee){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x2abb09 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x2abb09]&&(this['_valuesStartRepeat'][_0x2abb09]=_valuesStartRepeat[_0x2abb09]+parseFloat(_valuesEnd[_0x2abb09])),this['_yoyo']&&(_0x5167ee=this['_valuesStartRepeat'][_0x2abb09],this['_valuesStartRepeat'][_0x2abb09]=this['_valuesEnd'][_0x2abb09],this['_valuesEnd'][_0x2abb09]=_0x5167ee),this['_valuesStart'][_0x2abb09]=this['_valuesStartRepeat'][_0x2abb09];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x3c6466+this['_repeatDelayTime']:_0x3c6466+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x3c6466=0x0;
for(_0x2abb09=this['_chainedTweens']['length'];
_0x3c6466<_0x2abb09;
_0x3c6466++)this['_chainedTweens'][_0x3c6466]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x2300ed=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x3c7ac9,_0x4c114a){
var _0xbb1854=_0x3c7ac9['length']-0x1,_0x491e5e=_0xbb1854*_0x4c114a,_0x3fd660=Math['floor'](_0x491e5e),_0x4039e9=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x4c114a?_0x4039e9(_0x3c7ac9[0x0],_0x3c7ac9[0x1],_0x491e5e):0x1<_0x4c114a?_0x4039e9(_0x3c7ac9[_0xbb1854],_0x3c7ac9[_0xbb1854-0x1],_0xbb1854-_0x491e5e):_0x4039e9(_0x3c7ac9[_0x3fd660],_0x3c7ac9[_0x3fd660+0x1>_0xbb1854?_0xbb1854:_0x3fd660+0x1],_0x491e5e-_0x3fd660);

},'Bezier':function(_0x1c9ac3,_0x239fb9){
for(var _0x2eed4=0x0,_0x172e3d=_0x1c9ac3['length']-0x1,_0x5dc9bf=Math['pow'],_0x1c1313=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x175a2c=0x0;
_0x175a2c<=_0x172e3d;
_0x175a2c++)_0x2eed4+=_0x5dc9bf(0x1-_0x239fb9,_0x172e3d-_0x175a2c)*_0x5dc9bf(_0x239fb9,_0x175a2c)*_0x1c9ac3[_0x175a2c]*_0x1c1313(_0x172e3d,_0x175a2c);
return _0x2eed4;

},'CatmullRom':function(_0x13ef40,_0x2d5554){
var _0x2a6f99=_0x13ef40['length']-0x1,_0x18e9e9=_0x2a6f99*_0x2d5554,_0x4b42c5=Math['floor'](_0x18e9e9),_0x4be49e=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x13ef40[0x0]===_0x13ef40[_0x2a6f99]?(0x0>_0x2d5554&&(_0x4b42c5=Math['floor'](_0x18e9e9=_0x2a6f99*(0x1+_0x2d5554))),_0x4be49e(_0x13ef40[(_0x4b42c5-0x1+_0x2a6f99)%_0x2a6f99],_0x13ef40[_0x4b42c5],_0x13ef40[(_0x4b42c5+0x1)%_0x2a6f99],_0x13ef40[(_0x4b42c5+0x2)%_0x2a6f99],_0x18e9e9-_0x4b42c5)):0x0>_0x2d5554?_0x13ef40[0x0]-(_0x4be49e(_0x13ef40[0x0],_0x13ef40[0x0],_0x13ef40[0x1],_0x13ef40[0x1],-_0x18e9e9)-_0x13ef40[0x0]):0x1<_0x2d5554?_0x13ef40[_0x2a6f99]-(_0x4be49e(_0x13ef40[_0x2a6f99],_0x13ef40[_0x2a6f99],_0x13ef40[_0x2a6f99-0x1],_0x13ef40[_0x2a6f99-0x1],_0x18e9e9-_0x2a6f99)-_0x13ef40[_0x2a6f99]):_0x4be49e(_0x13ef40[_0x4b42c5?_0x4b42c5-0x1:0x0],_0x13ef40[_0x4b42c5],_0x13ef40[_0x2a6f99<_0x4b42c5+0x1?_0x2a6f99:_0x4b42c5+0x1],_0x13ef40[_0x2a6f99<_0x4b42c5+0x2?_0x2a6f99:_0x4b42c5+0x2],_0x18e9e9-_0x4b42c5);

},'Utils':{
'Linear':function(_0x199367,_0x2b40dc,_0xee85aa){
return(_0x2b40dc-_0x199367)*_0xee85aa+_0x199367;

},'Bernstein':function(_0x554083,_0x49f18e){
var _0x47da81=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x47da81(_0x554083)/_0x47da81(_0x49f18e)/_0x47da81(_0x554083-_0x49f18e);

},'Factorial':function(_0x583b8f){
var _0x40acf8=0x1;
if(_0x2300ed[_0x583b8f])return _0x2300ed[_0x583b8f];
for(var _0x8f1f4c=_0x583b8f;
0x1<_0x8f1f4c;
_0x8f1f4c--)_0x40acf8*=_0x8f1f4c;
return _0x2300ed[_0x583b8f]=_0x40acf8;

},'CatmullRom':function(_0x47d052,_0x15f40b,_0x3eaa56,_0x753eed,_0x4fa06a){
_0x47d052=0.5*(_0x3eaa56-_0x47d052),_0x753eed=0.5*(_0x753eed-_0x15f40b);
var _0x1bf725=_0x4fa06a*_0x4fa06a;
return(0x2*_0x15f40b-0x2*_0x3eaa56+_0x47d052+_0x753eed)*_0x4fa06a*_0x1bf725+(-0x3*_0x15f40b+0x3*_0x3eaa56-0x2*_0x47d052-_0x753eed)*_0x1bf725+_0x47d052*_0x4fa06a+_0x15f40b;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x3a09c5=getQueryVariable('webview');
if(_0x3a09c5)switch(_0x3a09c5){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x3a09c5=getQueryVariable('debug'))switch(_0x3a09c5){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x499d13,_0x595ded){
this['game']=_0x499d13,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x595ded);

},'loadLevel':function(_0x48adb3){
for(var _0x120909 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0xd9a0a8=ig['domHandler']['getElementById']('#'+_0x120909);
ig['domHandler']['hide'](_0xd9a0a8);

}return this['currentLevel']=_0x48adb3,this['game']['loadLevel'](this['levels'][_0x48adb3]),!0x0;

},'loadLevelWithoutEntities':function(_0x19197d){
return this['currentLevel']=_0x19197d,this['game']['loadLevelWithoutEntities'](this['levels'][_0x19197d]),!0x0;

},'append':function(_0x1f178f){
return newLevels=[],'object'===typeof _0x1f178f?(_0x1f178f['constructor']===[]['constructor']?newLevels=_0x1f178f:newLevels[0x0]=_0x1f178f,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x428c53){
var _0x3866d6=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x428c53&&(_0x3866d6=i);
return 0x0<=_0x3866d6?this['loadLevel'](_0x3866d6):!0x1;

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

},'isSet':function(_0x298683){
return null!==this['get'](_0x298683);

},'initUnset':function(_0xfcf04d,_0x4a2277){
null===this['get'](_0xfcf04d)&&this['set'](_0xfcf04d,_0x4a2277);

},'get':function(_0x414f80){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x414f80));

}catch(_0x492f22){
return window['localStorage']['getItem'](_0x414f80);

}
},'getInt':function(_0x5c0019){
return~~this['get'](_0x5c0019);

},'getFloat':function(_0x10df4b){
return parseFloat(this['get'](_0x10df4b));

},'getBool':function(_0x1e4b10){
return!!this['get'](_0x1e4b10);

},'key':function(_0x589047){
return this['isCapable']()?window['localStorage']['key'](_0x589047):null;

},'set':function(_0x414c5e,_0x3c6b88){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x414c5e,JSON['stringify'](_0x3c6b88));

}catch(_0x4c582e){
console['log'](_0x4c582e);

}
},'setHighest':function(_0x5a9fcb,_0x308f01){
_0x308f01>this['getFloat'](_0x5a9fcb)&&this['set'](_0x5a9fcb,_0x308f01);

},'remove':function(_0x1c65a2){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x1c65a2);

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

}catch(_0x45ee3b){

}
},'requestFullscreen':function(){
var _0x41b27c=document['documentElement'];
_0x41b27c['requestFullscreen']?_0x41b27c['requestFullscreen']():_0x41b27c['webkitRequestFullscreen']?_0x41b27c['webkitRequestFullscreen']():_0x41b27c['mozRequestFullScreen']?_0x41b27c['mozRequestFullScreen']():_0x41b27c['msRequestFullscreen']?_0x41b27c['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x40085b){
var _0x567297=ig['Fullscreen']['divs'],_0x38c61d;
for(_0x38c61d in _0x567297)_0x567297=ig['domHandler']['getElementById']('#'+_0x38c61d),ig['domHandler']['hide'](_0x567297);
return this['parent'](_0x40085b);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x446d31=ig['Fullscreen']['divs'],_0x58f4e1;
for(_0x58f4e1 in _0x446d31){
var _0x366645=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x903010=ig['domHandler']['getElementById']('#'+_0x58f4e1),_0xbed532=_0x446d31[_0x58f4e1]['entity_pos_x'],_0x2d613b=_0x446d31[_0x58f4e1]['entity_pos_y'],_0x111538=_0x446d31[_0x58f4e1]['width'],_0x269904=_0x446d31[_0x58f4e1]['height'],_0x3c8d6c=ig['domHandler']['getElementById']('#canvas'),_0x14d217=ig['domHandler']['getOffsets'](_0x3c8d6c);
ig['ua']['mobile']?(_0x3c8d6c=_0x14d217['left'],_0x14d217=_0x14d217['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0xbed532=Math['floor'](_0x3c8d6c+_0xbed532*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2d613b=Math['floor'](_0x14d217+_0x2d613b*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x111538=Math['floor'](_0x111538*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x269904=Math['floor'](_0x269904*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0xbed532=Math['floor'](_0xbed532*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2d613b=Math['floor'](_0x2d613b*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x111538=Math['floor'](_0x111538*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x269904=Math['floor'](_0x269904*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x3c8d6c=_0x14d217['left'],_0x14d217=_0x14d217['top'],_0xbed532=Math['floor'](_0x3c8d6c+_0xbed532*_0x366645)+'px',_0x2d613b=Math['floor'](_0x14d217+_0x2d613b*_0x366645)+'px',_0x111538=Math['floor'](_0x111538*_0x366645)+'px',_0x269904=Math['floor'](_0x269904*_0x366645)+'px'),ig['domHandler']['css'](_0x903010,{
'float':'left','position':'absolute','left':_0xbed532,'top':_0x2d613b,'width':_0x111538,'height':_0x269904,'z-index':0x3
}),_0x446d31[_0x58f4e1]['font-size']&&ig['domHandler']['css'](_0x903010,{
'font-size':_0x446d31[_0x58f4e1]['font-size']*_0x366645+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'isShown':!0x0,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x45b07c,_0xe049ec,_0x4f9965){
this['parent'](_0x45b07c,_0xe049ec,_0x4f9965),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'kill':function(){
this['parent']();
var _0x5cdabf=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x5cdabf&&ig['domHandler']['hide'](_0x5cdabf);

},'show':function(){
this['isShown']=!0x0;
var _0x2f74eb=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x2f74eb&&ig['domHandler']['show'](_0x2f74eb);

},'hide':function(){
this['isShown']=!0x1;
var _0x3f9dcd=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x3f9dcd&&ig['domHandler']['hide'](_0x3f9dcd);

},'initSize':function(){
this['size']['x']=this['enterImage']['width'],this['size']['y']=this['enterImage']['height'],this['createClickableLayer'](),this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0xe47261=ig['domHandler']['getElementById']('#'+this['identifier']);
_0xe47261?(ig['domHandler']['show'](_0xe47261),ig['domHandler']['attr'](_0xe47261,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x143dd9,_0x46a8a0){
_0x143dd9=this['pos']['x'],_0x46a8a0=this['pos']['y'];
if(this['isReady']&&!(this['prevPos']['x']===_0x143dd9&&this['prevPos']['y']===_0x46a8a0)){
ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'];
var _0x4d5e50=ig['domHandler']['getElementById']('#'+this['identifier']);
this['updateCSS'](_0x4d5e50),this['prevPos']['x']=_0x143dd9,this['prevPos']['y']=_0x46a8a0;

}
},'draw':function(){
this['isReady']&&this['isShown']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x5c8124=this['identifier'],_0x59eaf6=this['invisImagePath'],_0x10b466=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x10b466,'id',_0x5c8124),ig['domHandler']['attr'](_0x10b466,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x23bbe8=ig['domHandler']['create']('a'),_0x20b775=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x20b775,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x20b775,'src',_0x59eaf6),ig['domHandler']['addEvent'](_0x10b466,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x23bbe8,_0x20b775),ig['domHandler']['appendChild'](_0x10b466,_0x23bbe8),ig['domHandler']['appendToBody'](_0x10b466),ig['Fullscreen']['divs'][_0x5c8124]={

},ig['Fullscreen']['divs'][_0x5c8124]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x5c8124]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x5c8124]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x5c8124]['entity_pos_y']=this['pos']['y'],this['updateCSS'](_0x10b466);

},'updateCSS':function(_0x5de73a){
var _0x421405=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x5ee5c0=ig['domHandler']['getElementById']('#canvas'),_0x5ee5c0=ig['domHandler']['getOffsets'](_0x5ee5c0),_0x5d2829=_0x5ee5c0['left'],_0x5204db=_0x5ee5c0['top'];
console['log'](_0x5ee5c0['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x5ee5c0=Math['floor'](_0x5d2829+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5204db=Math['floor'](_0x5204db+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x5d2829=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x421405=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x5ee5c0=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5204db=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x5d2829=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x421405=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x5ee5c0=ig['domHandler']['getElementById']('#canvas'),_0x5ee5c0=ig['domHandler']['getOffsets'](_0x5ee5c0),_0x5d2829=_0x5ee5c0['left'],_0x5204db=_0x5ee5c0['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x5ee5c0=Math['floor'](_0x5d2829+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5204db=Math['floor'](_0x5204db+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x5d2829=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x421405=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x5ee5c0=Math['floor'](_0x5d2829+this['pos']['x']*_0x421405)+'px',_0x5204db=Math['floor'](_0x5204db+this['pos']['y']*_0x421405)+'px',_0x5d2829=Math['floor'](this['size']['x']*_0x421405)+'px',_0x421405=Math['floor'](this['size']['y']*_0x421405)+'px');
ig['domHandler']['css'](_0x5de73a,{
'float':'left','position':'absolute','left':_0x5ee5c0,'top':_0x5204db,'width':_0x5d2829,'height':_0x421405,'z-index':0x3
});

}
});

}),ig['baked']=!0x0,ig['module']('game.plugin')['requires']('plugins.handlers.size-handler','impact.game','impact.entity','plugins.director')['defines'](function(){
ig['SizeHandler']['inject']({
'minH':0x398,'minW':0x2d0,'portraitMode':!0x0,'sizeCalcs':function(){
var _0x3b83bb=window['innerWidth'],_0x58489c=window['innerHeight'],_0x4d351a,_0x5bb8a6;
this['r0']=this['minW']/this['minH'],_0x3b83bb/_0x58489c<this['r0']?(_0x4d351a=this['minW'],_0x5bb8a6=Math['round'](_0x4d351a/_0x3b83bb*_0x58489c)):(_0x5bb8a6=this['minH'],_0x4d351a=Math['round'](_0x5bb8a6/_0x58489c*_0x3b83bb)),ig['system']&&(this['dx']=(ig['system']['width']-_0x4d351a)/0x2,this['dy']=(ig['system']['height']-_0x5bb8a6)/0x2,ig['system']['resize'](_0x4d351a,_0x5bb8a6,this['scale'])),this['windowSize']=new Vector2(_0x3b83bb,_0x58489c),this['scaleRatioMultiplier']=new Vector2(_0x3b83bb/_0x4d351a,_0x58489c/_0x5bb8a6),this['desktop']['actualResolution']=new Vector2(_0x3b83bb,_0x58489c),this['mobile']['actualResolution']=new Vector2(_0x3b83bb,_0x58489c),this['desktop']['actualSize']=new Vector2(_0x3b83bb,_0x58489c),this['mobile']['actualSize']=new Vector2(_0x3b83bb,_0x58489c),ig['game']?(ig['game']['midX']=ig['system']['width']/0x2,ig['game']['midY']=ig['system']['height']/0x2,ig['game']['screen']['x']+=this['dx'],ig['game']['screen']['y']+=this['dy'],ig['game']['update'](),ig['game']['draw'](),this['repositionEntities']()):ig['loader']&&ig['loader']['draw']();

},'repositionEntities':function(){
if(ig['game'])for(var _0x434c54=0x0,_0x2a42f3=ig['game']['entities']['length'];
_0x434c54<_0x2a42f3;
_0x434c54++){
var _0x12a0d4=ig['game']['entities'][_0x434c54];
_0x12a0d4&&'function'===typeof _0x12a0d4['repos']&&_0x12a0d4['repos']();

}
}
}),ig['Game']['inject']({
'update':function(){
this['parent']();
if(ig['input']['pressed']('click')){
for(var _0x5a488b=null,_0x555027=this['entities']['length']-0x1;
-0x1<_0x555027;
_0x555027--){
var _0x43816a=this['entities'][_0x555027];
if(_0x43816a['isClickable']&&_0x43816a['underPointer']()&&(!_0x5a488b||_0x5a488b['zIndex']<_0x43816a['zIndex']))_0x5a488b=_0x43816a;

}_0x5a488b&&'function'===typeof _0x5a488b['clicked']&&_0x5a488b['clicked']();

}if(ig['input']['released']('click')){
_0x5a488b=null;
for(_0x555027=this['entities']['length']-0x1;
-0x1<_0x555027;
_0x555027--)if(_0x43816a=this['entities'][_0x555027],_0x43816a['isClickable']&&_0x43816a['underPointer']()&&(!_0x5a488b||_0x5a488b['zIndex']<_0x43816a['zIndex']))_0x5a488b=_0x43816a;
_0x5a488b&&'function'===typeof _0x5a488b['released']&&_0x5a488b['released']();

}
}
}),ig['Entity']['inject']({
'isClickable':!0x1,'zIndex':0x1,'size':{
'x':0x3c,'y':0x3c
},'underPointer':function(){
var _0x2489ef=ig['game']['io']['getClickPos']();
return this['containPoint']({
'x':_0x2489ef['x']+ig['game']['screen']['x'],'y':_0x2489ef['y']+ig['game']['screen']['y']
});

},'containPoint':function(_0x5c6bc0){
var _0x224a57=this['pos']['x'],_0x1cf66a=_0x224a57+this['size']['x'],_0x11b0fe=this['pos']['y'],_0x4c7939=_0x11b0fe+this['size']['y'];
return _0x5c6bc0['x']>_0x224a57&&_0x5c6bc0['x']<_0x1cf66a&&_0x5c6bc0['y']>_0x11b0fe&&_0x5c6bc0['y']<_0x4c7939;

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
'drawScale':function(_0x47d30d,_0x1676d9,_0x2635a8,_0x5c0d9b){
this['loaded']&&(ig['system']['context']['drawImage'](this['data'],0x0,0x0,this['width'],this['height'],_0x47d30d,_0x1676d9,_0x2635a8,_0x5c0d9b),ig['Image']['drawCount']++);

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

},'fadeIn':function(_0x2e85e8){
this['alpha']=0x0,this['tween']({
'alpha':0x1
},0.12,{
'onComplete':function(){
'function'===typeof _0x2e85e8&&_0x2e85e8();

}['bind'](this)
})['start']();

},'draw':function(){

}
}),ig['Director']['inject']({
'loadLevel':function(_0x21320a){
var _0x38f794=ig['game']['spawnEntity'](EntityOverlay,0x0,0x0);
return _0x38f794['fadeIn'](function(){
_0x38f794['kill'](),this['loadLevelOri'](_0x21320a),_0x38f794=ig['game']['spawnEntity'](EntityOverlay,0x0,0x0),_0x38f794['fadeOut']();

}['bind'](this)),!0x0;

},'loadLevelOri':function(_0x117ee8){
var _0x8c9ee4=ig['Fullscreen']['divs'],_0x34172c;
for(_0x34172c in _0x8c9ee4)_0x8c9ee4=ig['domHandler']['getElementById']('#'+_0x34172c),ig['domHandler']['hide'](_0x8c9ee4);
for(_0x34172c in ig['sizeHandler']['dynamicClickableEntityDivs'])_0x8c9ee4=ig['domHandler']['getElementById']('#'+_0x34172c),ig['domHandler']['hide'](_0x8c9ee4);
return this['currentLevel']=_0x117ee8,this['game']['loadLevel'](this['levels'][_0x117ee8]),!0x0;

}
}),ig['util']={
'pi2':0x2*Math['PI'],'pio2':Math['PI']/0x2,'lerp':function(_0x3fc13,_0x2aab8f,_0x495488){
return _0x495488=0x0>_0x495488?0x0:_0x495488,_0x3fc13+(_0x2aab8f-_0x3fc13)*(0x1<_0x495488?0x1:_0x495488);

},'drawImageScaled':function(_0x27cc32){
ig['system']['context']['drawImage'](_0x27cc32['data'],0x0,0x0,_0x27cc32['width'],_0x27cc32['height'],0x0,0x0,ig['system']['width'],ig['system']['height']);

},'distanceBetweenPoints':function(_0x17f411,_0x4045d8){
return Math['sqrt'](Math['pow'](_0x17f411['x']-_0x4045d8['x'],0x2)+Math['pow'](_0x17f411['y']-_0x4045d8['y'],0x2));

},'distanceBetween':function(_0x466150,_0x3576be,_0x336633,_0x3cbea6){
return Math['sqrt'](Math['pow'](_0x336633-_0x466150,0x2)+Math['pow'](_0x3cbea6-_0x3576be,0x2));

},'angleBetweenPoints':function(_0x302d46,_0x15ef57){
return Math['atan2'](_0x15ef57['y']-_0x302d46['y'],_0x15ef57['x']-_0x302d46['x']);

},'angleBetween':function(_0xadb7a9,_0x4064ea,_0x548811,_0x1898be){
return Math['atan2'](_0x1898be-_0x4064ea,_0x548811-_0xadb7a9);

},'toRad':function(_0x5c62a5){
return _0x5c62a5/0xb4*Math['PI'];

},'toDeg':function(_0xc45d02){
return 0xb4*(_0xc45d02/Math['PI']);

},'rBetween':function(_0x401a88,_0x531b90){
return _0x401a88+Math['random']()*(_0x531b90-_0x401a88);

},'iBetween':function(_0x3a2e09,_0x6dec43){
return _0x3a2e09+Math['floor'](Math['random']()*(_0x6dec43-_0x3a2e09+0x1));

},'containPoint':function(_0x37e676,_0x139554){
for(var _0x5e5818,_0x1d924c=0x0;
_0x1d924c<_0x37e676['length'];
_0x1d924c++){
var _0x884d06=_0x1d924c+0x1;
_0x884d06==_0x37e676['length']&&(_0x884d06=0x0);
var _0x4f99ff=_0x37e676[_0x1d924c],_0x884d06=_0x37e676[_0x884d06],_0x4f99ff=(_0x139554['y']-_0x4f99ff['y'])*(_0x884d06['x']-_0x4f99ff['x'])-(_0x139554['x']-_0x4f99ff['x'])*(_0x884d06['y']-_0x4f99ff['y']);
if(0x0==_0x4f99ff)break;
if(0x0===_0x1d924c)_0x5e5818=_0x4f99ff;
else{
if(0x0>_0x5e5818*_0x4f99ff)return!0x1;

}
}return!0x0;

},'normalizeAngle':function(_0x317771){
return _0x317771-=Math['floor'](_0x317771/ ig['util']['pi2'])*ig['util']['pi2'],0x0>_0x317771&&(_0x317771+=ig['util']['pi2']),_0x317771;

},'pick':function(_0x37cb4c){
var _0x1b69ee=Math['floor'](Math['random']()*_0x37cb4c['length']);
return _0x37cb4c['splice'](_0x1b69ee,0x1)[0x0];

}
},ig['poly']={
'raycast':function(_0x50d502,_0x5cf7db,_0x1d8609){
for(var _0xf62c63=[],_0x336d13=0x0;
_0x336d13<_0x50d502['length'];
_0x336d13++){
var _0x5a29b8=_0x336d13+0x1;
_0x5a29b8==_0x50d502['length']&&(_0x5a29b8=0x0),_0x5a29b8=this['raycastLine'](_0x5cf7db,_0x1d8609,_0x50d502[_0x336d13],_0x50d502[_0x5a29b8]),0x1==_0x5a29b8['length']&&_0xf62c63['push'](_0x5a29b8[0x0]);

}return _0xf62c63;

},'linesIntersect':function(_0x2837b2,_0x451c18,_0x4253ac,_0x29afcd){
var _0x419435=(_0x2837b2['x']-_0x451c18['x'])*(_0x4253ac['y']-_0x29afcd['y'])-(_0x2837b2['y']-_0x451c18['y'])*(_0x4253ac['x']-_0x29afcd['x']);
if(0x0==_0x419435)return!0x1;
var _0x50cb41=_0x2837b2['x']*_0x451c18['y']-_0x2837b2['y']*_0x451c18['x'],_0xff23eb=_0x4253ac['x']*_0x29afcd['y']-_0x4253ac['y']*_0x29afcd['x'];
return{
'x':(_0x50cb41*(_0x4253ac['x']-_0x29afcd['x'])-(_0x2837b2['x']-_0x451c18['x'])*_0xff23eb)/_0x419435,'y':(_0x50cb41*(_0x4253ac['y']-_0x29afcd['y'])-(_0x2837b2['y']-_0x451c18['y'])*_0xff23eb)/_0x419435
};

},'raycastLine':function(_0x26a3d8,_0x49cc83,_0x351c3e,_0x5b417f){
var _0x35c58c=this['linesIntersect'](_0x26a3d8,_0x49cc83,_0x351c3e,_0x5b417f),_0x275e10=[];
if(_0x35c58c){
var _0x39457c,_0xad9fd6;
_0x351c3e['x']==_0x5b417f['x']?(_0xad9fd6=_0x35c58c['y'],_0x351c3e['y']<_0x5b417f['y']?(_0x39457c=_0x351c3e['y'],_0x351c3e=_0x5b417f['y']):(_0x39457c=_0x5b417f['y'],_0x351c3e=_0x351c3e['y'])):(_0xad9fd6=_0x35c58c['x'],_0x351c3e['x']<_0x5b417f['x']?(_0x39457c=_0x351c3e['x'],_0x351c3e=_0x5b417f['x']):(_0x39457c=_0x5b417f['x'],_0x351c3e=_0x351c3e['x']));
var _0x21ecf1;
_0x26a3d8['x']==_0x49cc83['x']?(_0x21ecf1=_0x35c58c['y'],_0x26a3d8['y']<_0x49cc83['y']?(_0x5b417f=_0x26a3d8['y'],_0x26a3d8=_0x49cc83['y']):(_0x5b417f=_0x49cc83['y'],_0x26a3d8=_0x26a3d8['y'])):(_0x21ecf1=_0x35c58c['x'],_0x26a3d8['x']<_0x49cc83['x']?(_0x5b417f=_0x26a3d8['x'],_0x26a3d8=_0x49cc83['x']):(_0x5b417f=_0x49cc83['x'],_0x26a3d8=_0x26a3d8['x'])),_0xad9fd6>=_0x39457c&&_0xad9fd6<=_0x351c3e&&(_0x21ecf1>=_0x5b417f&&_0x21ecf1<=_0x26a3d8)&&_0x275e10['push'](_0x35c58c);

}return _0x275e10;

},'pointInPoly':function(_0xe8b591,_0x30f297){
for(var _0x2a19dd=!0x1,_0x18f37b=_0x30f297[0x0]['x'],_0x1662a8=_0x30f297[0x0]['x'],_0x55c0cf=_0x30f297[0x0]['y'],_0x5eb2dc=_0x30f297[0x0]['y'],_0x4235e4=0x1;
_0x4235e4<_0x30f297['length'];
_0x4235e4++)var _0x1c0096=_0x30f297[_0x4235e4],_0x18f37b=Math['min'](_0x1c0096['x'],_0x18f37b),_0x1662a8=Math['max'](_0x1c0096['x'],_0x1662a8),_0x55c0cf=Math['min'](_0x1c0096['y'],_0x55c0cf),_0x5eb2dc=Math['max'](_0x1c0096['y'],_0x5eb2dc);
if(_0xe8b591['x']<_0x18f37b||_0xe8b591['x']>_0x1662a8||_0xe8b591['y']<_0x55c0cf||_0xe8b591['y']>_0x5eb2dc)return!0x1;
_0x18f37b=0x0,_0x1662a8=_0x30f297['length']-0x1,_0x18f37b;
for(_0x1662a8;
_0x18f37b<_0x30f297['length'];
_0x1662a8=_0x18f37b++)_0x30f297[_0x18f37b]['y']>_0xe8b591['y']!=_0x30f297[_0x1662a8]['y']>_0xe8b591['y']&&_0xe8b591['x']<(_0x30f297[_0x1662a8]['x']-_0x30f297[_0x18f37b]['x'])*(_0xe8b591['y']-_0x30f297[_0x18f37b]['y'])/(_0x30f297[_0x1662a8]['y']-_0x30f297[_0x18f37b]['y'])+_0x30f297[_0x18f37b]['x']&&(_0x2a19dd=!_0x2a19dd);
return _0x2a19dd;

},'compareDist':function(_0x4e3ac3,_0x401594,_0x5500dd){
return _0x401594=Math['pow'](_0x401594['x']-_0x4e3ac3['x'],0x2)+Math['pow'](_0x401594['y']-_0x4e3ac3['y'],0x2),_0x4e3ac3=Math['pow'](_0x5500dd['x']-_0x4e3ac3['x'],0x2)+Math['pow'](_0x5500dd['y']-_0x4e3ac3['y'],0x2),_0x401594<_0x4e3ac3;

},'clamp':function(_0x113b68,_0x291b98,_0x2ae042){
return Math['max'](_0x291b98,Math['min'](_0x2ae042,_0x113b68));

},'circleVsRect':function(_0x42eacd,_0x43e6ee){
var _0x42f5c8=this['clamp'](_0x42eacd['x'],_0x43e6ee['x'],_0x43e6ee['x']+_0x43e6ee['w']),_0x24e334=this['clamp'](_0x42eacd['y'],_0x43e6ee['y'],_0x43e6ee['y']+_0x43e6ee['h']),_0x42f5c8=_0x42eacd['x']-_0x42f5c8,_0x24e334=_0x42eacd['y']-_0x24e334;
return _0x42f5c8*_0x42f5c8+_0x24e334*_0x24e334<_0x42eacd['r']*_0x42eacd['r'];

}
},ig['drawUtil']={
'fontStyle':function(_0x53c677,_0x349b64,_0x44cd63){
var _0x29b7cb=ig['system']['context'];
_0x29b7cb['font']=_0x53c677,_0x29b7cb['fillStyle']=_0x349b64,_0x29b7cb['textAlign']=_0x44cd63;

},'strokeStyle':function(_0x1535b8,_0x5afcde){
var _0x335e87=ig['system']['context'];
_0x335e87['strokeStyle']=_0x1535b8,_0x335e87['lineWidth']=_0x5afcde;

},'clearScreen':function(_0x5d9015){
var _0x44813b=ig['system']['context'];
_0x44813b['fillStyle']=_0x5d9015,_0x44813b['clearRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'fillScreen':function(_0x35fe2b){
var _0x39c377=ig['system']['context'];
_0x39c377['fillStyle']=_0x35fe2b,_0x39c377['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'roundRect':function(_0xff8193,_0x3c625b,_0x3a9b94,_0x28fa7a,_0x18e0a2){
var _0x246957=ig['system']['context'];
return _0x246957['beginPath'](),_0x246957['moveTo'](_0xff8193+_0x18e0a2,_0x3c625b),_0x246957['arcTo'](_0xff8193+_0x3a9b94,_0x3c625b,_0xff8193+_0x3a9b94,_0x3c625b+_0x28fa7a,_0x18e0a2),_0x246957['arcTo'](_0xff8193+_0x3a9b94,_0x3c625b+_0x28fa7a,_0xff8193,_0x3c625b+_0x28fa7a,_0x18e0a2),_0x246957['arcTo'](_0xff8193,_0x3c625b+_0x28fa7a,_0xff8193,_0x3c625b,_0x18e0a2),_0x246957['arcTo'](_0xff8193,_0x3c625b,_0xff8193+_0x3a9b94,_0x3c625b,_0x18e0a2),_0x246957['closePath'](),_0x246957;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x14c520,_0x43627d,_0x5bb37c){
this['parent'](_0x14c520,_0x43627d,_0x5bb37c),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x14c520=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x43627d=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x14c520['chain'](_0x43627d),_0x14c520['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x5eae2){
for(k in dynamicClickableEntityDivs)if(k==_0x5eae2)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x20d217,_0x4ad902,_0x31adb3){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x20d217)?(ig['game']['showOverlay']([_0x20d217]),$('#'+_0x20d217)['find']('[href]')['attr']('href',_0x4ad902)):this['createClickableOutboundLayer'](_0x20d217,_0x4ad902,'media/graphics/misc/invisible.png',_0x31adb3));

},'createClickableOutboundLayer':function(_0x32e03a,_0xceada8,_0x2c5a3c,_0x5a7b89){
var _0x3c90be=ig['$new']('div');
_0x3c90be['id']=_0x32e03a,document['body']['appendChild'](_0x3c90be),_0x3c90be=$('#'+_0x3c90be['id']),_0x3c90be['css']('float','left'),_0x3c90be['css']('position','absolute');
if(ig['ua']['mobile']){
var _0xe4e1e8=window['innerHeight']/mobileHeight,_0x1cae43=window['innerWidth']/mobileWidth;
_0x3c90be['css']('left',this['pos']['x']*_0x1cae43),_0x3c90be['css']('top',this['pos']['y']*_0xe4e1e8),_0x3c90be['css']('width',this['size']['x']*_0x1cae43),_0x3c90be['css']('height',this['size']['y']*_0xe4e1e8);

}else _0xe4e1e8=w/0x2-destW/0x2,_0x1cae43=h/0x2-destH/0x2,console['log'](_0xe4e1e8,_0x1cae43),_0x3c90be['css']('left',_0xe4e1e8+this['pos']['x']*multiplier),_0x3c90be['css']('top',_0x1cae43+this['pos']['y']*multiplier),_0x3c90be['css']('width',this['size']['x']*multiplier),_0x3c90be['css']('height',this['size']['y']*multiplier);
_0x5a7b89?_0x3c90be['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0xceada8+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2c5a3c+'\x27></a>'):_0x3c90be['html']('<a\x20href=\x27'+_0xceada8+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2c5a3c+'\x27></a>'),dynamicClickableEntityDivs[_0x32e03a]={

},dynamicClickableEntityDivs[_0x32e03a]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x32e03a]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x32e03a]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x32e03a]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x25084e,_0x4530c2,_0x225535){
this['parent'](_0x25084e,_0x4530c2,_0x225535),this['_parent']&&(this['zIndex']=this['_parent']['zIndex']+0xa),this['zIndex']=this['btnZIndex']||this['zIndex'],this['btnImage']&&(this['size']={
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
'version':'1.0.0','pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0xd8fb79){
this['pos']=new Vector2(_0xd8fb79['pos']['x'],_0xd8fb79['pos']['y']),this['size']=new Vector2(_0xd8fb79['size']['x'],_0xd8fb79['size']['y']);
var _0x343569='more-games',_0x367522='https://example.invalid',_0x5d0f71=!0x1;
_0xd8fb79['div_layer_name']&&(_0x343569=_0xd8fb79['div_layer_name']),_0xd8fb79['link']&&(_0x367522=_0xd8fb79['link']),_0xd8fb79['newWindow']&&(_0x5d0f71=_0xd8fb79['newWindow']),this['createClickableLayer'](_0x343569,_0x367522,_0x5d0f71);

},'createClickableLayer':function(_0x2b4054,_0x36b19e,_0xb070a5){
this['identifier']=_0x2b4054;
var _0x3309c5=ig['domHandler']['getElementById']('#'+_0x2b4054);
_0x3309c5?(ig['domHandler']['show'](_0x3309c5),ig['domHandler']['attr'](_0x3309c5,'href',_0x36b19e)):this['createClickableOutboundLayer'](_0x2b4054,_0x36b19e,this['invisImagePath'],_0xb070a5);

},'update':function(_0x3beb20,_0x30be3c,_0x484e89,_0x5f1749){
this['pos']['x']===_0x3beb20&&this['pos']['y']===_0x30be3c&&this['size']['x']===_0x484e89&&this['size']['y']===_0x5f1749||(this['pos']['x']=_0x3beb20,this['pos']['y']=_0x30be3c,this['size']['x']=_0x484e89,this['size']['y']=_0x5f1749,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],_0x3beb20=ig['domHandler']['getElementById']('#'+this['identifier']),this['updateCSS'](_0x3beb20));

},'createClickableOutboundLayer':function(_0x3bcbd8,_0x1771eb,_0x5153ab,_0x48a3cc){
var _0x16aa26=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x16aa26,'id',_0x3bcbd8);
var _0x627f66=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x16aa26,'mousedown',function(_0xcb3714){
_0xcb3714['preventDefault']();

}),_0x48a3cc?(ig['domHandler']['attr'](_0x627f66,'href',_0x1771eb),ig['domHandler']['attr'](_0x627f66,'target','_blank')):ig['domHandler']['attr'](_0x627f66,'href',_0x1771eb),_0x1771eb=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x1771eb,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x1771eb,'src',_0x5153ab),ig['domHandler']['addEvent'](_0x16aa26,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x627f66,_0x1771eb),ig['domHandler']['appendChild'](_0x16aa26,_0x627f66),ig['domHandler']['appendToBody'](_0x16aa26),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3bcbd8]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3bcbd8]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3bcbd8]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3bcbd8]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3bcbd8]['entity_pos_y']=this['pos']['y'],this['updateCSS'](_0x16aa26);

},'updateCSS':function(_0x170ee4){
var _0x5b02d4=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x84c7f2=ig['domHandler']['getElementById']('#canvas'),_0x37321c=ig['domHandler']['getOffsets'](_0x84c7f2),_0x84c7f2=_0x37321c['left'],_0x37321c=_0x37321c['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x84c7f2=Math['floor'](_0x84c7f2+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x37321c=Math['floor'](_0x37321c+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x4b78a0=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5b02d4=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x84c7f2=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x37321c=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4b78a0=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5b02d4=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x84c7f2=ig['domHandler']['getElementById']('#canvas'),_0x37321c=ig['domHandler']['getOffsets'](_0x84c7f2),_0x84c7f2=_0x37321c['left'],_0x37321c=_0x37321c['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x84c7f2=Math['floor'](_0x84c7f2+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x37321c=Math['floor'](_0x37321c+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4b78a0=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5b02d4=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x84c7f2=Math['floor'](_0x84c7f2+this['pos']['x']*_0x5b02d4)+'px',_0x37321c=Math['floor'](_0x37321c+this['pos']['y']*_0x5b02d4)+'px',_0x4b78a0=Math['floor'](this['size']['x']*_0x5b02d4)+'px',_0x5b02d4=Math['floor'](this['size']['y']*_0x5b02d4)+'px');
ig['domHandler']['css'](_0x170ee4,{
'float':'left','position':'absolute','left':_0x84c7f2,'top':_0x37321c,'width':_0x4b78a0,'height':_0x5b02d4,'z-index':0x3
});

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x141d15,_0x2fad99,_0x3c7b46){
this['parent'](_0x141d15,_0x2fad99,_0x3c7b46);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x3c7b46&&_0x3c7b46['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x3c7b46['div_layer_name']?_0x3c7b46['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x111293=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x111293);

},'hide':function(){
var _0x15b289=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x15b289);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x5cb500,_0x3e2b84,_0x2aeb27){
this['parent'](_0x5cb500,_0x3e2b84,_0x2aeb27);
if(_0x2aeb27)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x5cb500=_0x2aeb27['div_layer_name'],console['log']('settings.centralize:',_0x2aeb27['centralize']),_0x2aeb27['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x5cb500='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x5cb500,'centralize':centralize
});

}catch(_0x96504a){
console['log'](_0x96504a);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'image':new ig['Image']('media/graphics/sprites/btn-more-games.png'),'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','fontSize':0x24,'enabled':!0x0,'scale':{
'x':0x1,'y':0x1
},'init':function(_0x4525af,_0x386563,_0x55e2e3){
ig['global']['wm']||(this['text']=_STRINGS['Game']['MoreGames']),this['parent'](_0x4525af,_0x386563,_0x55e2e3),this['size']={
'x':this['image']['width'],'y':this['image']['height']
},this['pos']={
'x':ig['system']['width']/0x2-this['size']['x']/0x2+ig['game']['screen']['x'],'y':ig['system']['height']/0x2+ig['game']['screen']['y']
},this['halfSize']={
'x':this['size']['x']/0x2,'y':this['size']['y']/0x2
},ig['global']['wm']||(this['div_layer_name']=_0x55e2e3['div_layer_name']?_0x55e2e3['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['animSheet']=new ig['AnimationSheet'](this['image']['path'],this['image']['width'],this['image']['height']),this['addAnim']('idle',0.05,[0x0],!0x0),_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this),this['repos'](),ig['sizeHandler']['resizeLayers']()):this['kill']());

},'show':function(){
var _0x10008e=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x10008e&&ig['domHandler']['show'](_0x10008e);

},'hide':function(){
var _0x35eadd=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x35eadd&&ig['domHandler']['hide'](_0x35eadd);

},'repos':function(){
this['pos']['x']=ig['game']['midX']-this['size']['x']/0x2,this['pos']['y']=0x5*ig['system']['height']/0x7+ig['game']['screen']['y'],this['clickableLayer']&&this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'draw':function(){
if(this['enabled']){
var _0x1ba7c7=ig['system']['context'];
_0x1ba7c7['save'](),_0x1ba7c7['translate'](ig['system']['getDrawPos'](this['pos']['x']+this['halfSize']['x']),ig['system']['getDrawPos'](this['pos']['y']+this['halfSize']['y'])),_0x1ba7c7['scale'](this['scale']['x'],this['scale']['y']),this['image']['draw'](-this['halfSize']['x'],-this['halfSize']['y']),_0x1ba7c7['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'name':'pointer','check':function(_0x588f22){
this['objectArray']['push'](_0x588f22);

},'clickObject':function(_0x280f3f){
this['isFirstPressed']&&'function'==typeof _0x280f3f['clicked']&&(_0x280f3f['clicked'](),this['addToClickedObjectList'](_0x280f3f)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x280f3f['clicking']&&_0x280f3f['clicking'](),this['isReleased']&&'function'==typeof _0x280f3f['released']&&(_0x280f3f['released'](),this['removeFromClickedObjectList'](_0x280f3f));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos'](),this['pos']['x']+=ig['game']['screen']['x'],this['pos']['y']+=ig['game']['screen']['y'],this['pos']['x']-=0.5*this['size']['x'],this['pos']['y']-=0.5*this['size']['y'];

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x1093d5=null,_0xf02053=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0xf02053&&(_0xf02053=this['objectArray'][a]['zIndex'],_0x1093d5=this['objectArray'][a]);
if(null!=_0x1093d5)null!=this['hoveringItem']?this['hoveringItem']!=_0x1093d5&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x1093d5['over']&&_0x1093d5['over']()):'function'==typeof _0x1093d5['over']&&_0x1093d5['over'](),this['hoveringItem']=_0x1093d5,this['clickObject'](_0x1093d5),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x1093d5=0x0;
_0x1093d5<this['clickedObjectList']['length'];
_0x1093d5++)_0xf02053=this['clickedObjectList'][_0x1093d5],'function'==typeof _0xf02053['releasedOutside']&&_0xf02053['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x5325c2){
this['clickedObjectList']['push'](_0x5325c2);

},'removeFromClickedObjectList':function(_0x241a17){
for(var _0x1251dd=[],_0x46fabd=0x0;
_0x46fabd<this['clickedObjectList']['length'];
_0x46fabd++){
var _0x1f9caa=this['clickedObjectList'][_0x46fabd];
_0x1f9caa!=_0x241a17&&_0x1251dd['push'](_0x1f9caa);

}this['clickedObjectList']=_0x1251dd;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x29b412,_0x45a917,_0x58b5d3){
this['parent'](_0x29b412,_0x45a917,_0x58b5d3);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x51d085,_0x34a165,_0x2275b5){
this['parent'](_0x51d085,_0x34a165,_0x2275b5),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x385af5){
for(k in dynamicClickableEntityDivs)if(k==_0x385af5)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x39a2dd,_0x3b3ee8,_0x345b5f){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x39a2dd)?(ig['game']['showOverlay']([_0x39a2dd]),$('#'+_0x39a2dd)['find']('[href]')['attr']('href',_0x3b3ee8)):this['createClickableOutboundLayer'](_0x39a2dd,_0x3b3ee8,'media/graphics/misc/invisible.png',_0x345b5f));

},'createClickableOutboundLayer':function(_0x5ea940,_0x5f02f1,_0x121a7b,_0x127a97){
var _0x10879b=ig['$new']('div');
_0x10879b['id']=_0x5ea940,document['body']['appendChild'](_0x10879b),$('#'+_0x10879b['id'])['css']('float','left'),$('#'+_0x10879b['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x10879b['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x10879b['id'])['css']('position','absolute');
var _0xe436ac=w/0x2-destW/0x2,_0x43b280=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x10879b['id'])['css']('left',this['pos']['x']),$('#'+_0x10879b['id'])['css']('top',this['pos']['y'])):($('#'+_0x10879b['id'])['css']('left',_0xe436ac+this['pos']['x']*multiplier),$('#'+_0x10879b['id'])['css']('top',_0x43b280+this['pos']['y']*multiplier)),_0x127a97?$('#'+_0x10879b['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x5f02f1+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x121a7b+'\x27></a>'):$('#'+_0x10879b['id'])['html']('<a\x20href=\x27'+_0x5f02f1+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x121a7b+'\x27></a>'),dynamicClickableEntityDivs[_0x5ea940]={

},dynamicClickableEntityDivs[_0x5ea940]['width']=$('#'+_0x10879b['id'])['width'](),dynamicClickableEntityDivs[_0x5ea940]['height']=$('#'+_0x10879b['id'])['height'](),dynamicClickableEntityDivs[_0x5ea940]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x5ea940]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0xce180=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0xce180['length'];
i++)_0xce180[i]!=this&&(_0xce180[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x3a60e8=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x3a60e8['length'];
i++)_0x3a60e8[i]!=this&&(_0x3a60e8[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x46829e,_0x56a77a,_0x3681ce){
this['parent'](_0x46829e,_0x56a77a,_0x3681ce),console['log']('Opening\x20v1.0.4'),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['logoCacheSize']=Math['round'](0x2*logoSize),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x1a6de4,_0xe19d64,_0x3c146b,_0x377f47,_0x29419c){
return _0x1a6de4={
'x':_0xe19d64,'y':_0x3c146b,'width':_0x377f47,'height':_0x29419c,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x1a6de4
},this['objects']['push'](_0x1a6de4),_0x1a6de4;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x11e67f=ig['system']['tick'];
_0x11e67f>0x1/0x3c&&(_0x11e67f=0x1/0x3c),this['updateLocalTween'](_0x11e67f),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x12bd71){

}
},'addLocalDelayedCall':function(_0x59f894,_0x1c1446){
this['addLocalTweenTo'](null,{

},_0x59f894,this['easeNone'],0x0,_0x1c1446);

},'addLocalTweenTo':function(_0x7320e,_0x427e7d,_0x300bf7,_0x470a64,_0x18af63,_0x3b0fd6){
'undefined'==typeof _0x18af63&&(_0x18af63=0x0),'undefined'==typeof _0x470a64&&(_0x470a64=this['easeNone']),'undefined'==typeof _0x3b0fd6&&(_0x3b0fd6=null),_0x300bf7={
'obj':_0x7320e,'endProperties':_0x427e7d,'duration':_0x300bf7,'easing':_0x470a64,'delay':_0x18af63,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x3b0fd6
};
for(var _0x305954 in _0x427e7d)Object['hasOwnProperty']['call'](_0x427e7d,_0x305954)&&(_0x300bf7['startProperties'][_0x305954]=_0x7320e[_0x305954],_0x300bf7['deltaProperties'][_0x305954]=_0x427e7d[_0x305954]-_0x7320e[_0x305954]);
this['localTweens']['push'](_0x300bf7);

},'updateLocalTween':function(_0x5cbdea){
for(var _0xb67b71=0x0;
_0xb67b71<this['localTweens']['length'];
_0xb67b71++){
var _0x12f758=this['localTweens'][_0xb67b71];
if(0x0<_0x12f758['delay'])_0x12f758['delay']-=_0x5cbdea;
else{
_0x12f758['elapsed']+=_0x5cbdea;
for(var _0x126f55 in _0x12f758['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x12f758['deltaProperties'],_0x126f55)){
var _0x1d48a3=_0x12f758['deltaProperties'][_0x126f55],_0x5edef3=_0x12f758['startProperties'][_0x126f55],_0x2b93e3=_0x12f758['easing'],_0x3bad87=_0x12f758['elapsed']/_0x12f758['duration'];
0x1<_0x3bad87&&(_0x3bad87=0x1),_0x3bad87=_0x2b93e3(_0x3bad87),_0x12f758['obj'][_0x126f55]=_0x5edef3+_0x1d48a3*_0x3bad87;

}if(_0x12f758['elapsed']>=_0x12f758['duration']&&(this['localTweens']['splice'](_0xb67b71,0x1),_0xb67b71--,_0x12f758['onComplete']))_0x12f758['onComplete']();

}
}
},'quadOut':function(_0x2b4f81){
return-_0x2b4f81*(_0x2b4f81-0x2);

},'quartOut':function(_0x3bc974){
return-(--_0x3bc974*_0x3bc974*_0x3bc974*_0x3bc974-0x1);

},'backOut':function(_0x8a0caf){
return(_0x8a0caf-=0x1)*_0x8a0caf*(2.70158*_0x8a0caf+1.70158)+0x1;

},'easeNone':function(_0x509a92){
return _0x509a92;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x5e35af=ig['system']['context'];
_0x5e35af['fillStyle']='#ffffff',_0x5e35af['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x5e35af=0x0;
_0x5e35af<this['objects']['length'];
_0x5e35af++){
var _0x556c44=this['objects'][_0x5e35af];
0x1<_0x556c44['alpha']&&(_0x556c44['alpha']=0x1);
if(0x0!=_0x556c44['scaleX']&&0x0!=_0x556c44['scaleY']&&0x0<_0x556c44['alpha'])this[_0x556c44['drawFunctionName']](_0x556c44);

}
}
},'drawLogoShield':function(_0x37358c){
if(!this['logoCanvas']){
this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=this['logoCacheSize'],this['logoCanvas']['height']=this['logoCacheSize'];
var _0x14d187=this['logoCanvas']['getContext']('2d'),_0x285db5=this['logoCacheSize'],_0xaa2f7=this['logoCacheSize'],_0x55f2f3=0x0,_0x2422f0=0x0;
_0x14d187['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x14d187['save'](),_0x14d187['fillStyle']='#e35026',_0x14d187['beginPath'](),_0x14d187['moveTo'](_0x55f2f3+0.06*_0x285db5,_0x2422f0),_0x14d187['lineTo'](_0x55f2f3+0.94*_0x285db5,_0x2422f0),_0x14d187['lineTo'](_0x55f2f3+0.86*_0x285db5,_0x2422f0+0.89*_0xaa2f7),_0x14d187['lineTo'](_0x55f2f3+0.5*_0x285db5,_0x2422f0+_0xaa2f7),_0x14d187['lineTo'](_0x55f2f3+0.14*_0x285db5,_0x2422f0+0.89*_0xaa2f7),_0x14d187['closePath'](),_0x14d187['fill'](),_0x14d187['fillStyle']='#ee652b',_0x14d187['beginPath'](),_0x14d187['moveTo'](_0x55f2f3+0.5*_0x285db5,_0x2422f0+0.07*_0xaa2f7),_0x14d187['lineTo'](_0x55f2f3+0.86*_0x285db5,_0x2422f0+0.07*_0xaa2f7),_0x14d187['lineTo'](_0x55f2f3+0.79*_0x285db5,_0x2422f0+0.84*_0xaa2f7),_0x14d187['lineTo'](_0x55f2f3+0.5*_0x285db5,_0x2422f0+0.92*_0xaa2f7),_0x14d187['closePath'](),_0x14d187['fill'](),_0x14d187['restore']();

}_0x285db5=_0x37358c['width']*_0x37358c['scaleX'],_0xaa2f7=_0x37358c['height']*_0x37358c['scaleY'],_0x55f2f3=ig['system']['width']/0x2+_0x37358c['x']-_0x285db5/0x2,_0x2422f0=ig['system']['height']/0x2+_0x37358c['y']-_0xaa2f7/0x2,_0x14d187=ig['system']['context'],_0x14d187['globalAlpha']=_0x37358c['alpha'],_0x14d187['drawImage'](this['logoCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0x55f2f3,_0x2422f0,_0x285db5,_0xaa2f7),_0x14d187['globalAlpha']=0x1;

},'drawLetterM':function(_0x35292e){
if(!this['mCanvas']){
this['mCanvas']=ig['$new']('canvas'),this['mCanvas']['width']=this['logoCacheSize'],this['mCanvas']['height']=this['logoCacheSize'];
var _0x260e7e=this['mCanvas']['getContext']('2d'),_0x29960d=this['logoCacheSize'],_0x5e8b82=this['logoCacheSize'],_0x38a8ef=0x0,_0x44b714=0x0;
_0x260e7e['save'](),_0x260e7e['fillStyle']='#ffffff',_0x260e7e['beginPath'](),_0x260e7e['moveTo'](_0x38a8ef+0.25*_0x29960d,_0x44b714+0.2*_0x5e8b82),_0x260e7e['lineTo'](_0x38a8ef+0.4*_0x29960d,_0x44b714+0.2*_0x5e8b82),_0x260e7e['lineTo'](_0x38a8ef+0.5*_0x29960d,_0x44b714+0.37*_0x5e8b82),_0x260e7e['lineTo'](_0x38a8ef+0.6*_0x29960d,_0x44b714+0.2*_0x5e8b82),_0x260e7e['lineTo'](_0x38a8ef+0.75*_0x29960d,_0x44b714+0.2*_0x5e8b82),_0x260e7e['lineTo'](_0x38a8ef+0.75*_0x29960d,_0x44b714+0.7*_0x5e8b82),_0x260e7e['lineTo'](_0x38a8ef+0.6*_0x29960d,_0x44b714+0.7*_0x5e8b82),_0x260e7e['lineTo'](_0x38a8ef+0.6*_0x29960d,_0x44b714+0.45*_0x5e8b82),_0x260e7e['lineTo'](_0x38a8ef+0.5*_0x29960d,_0x44b714+0.63*_0x5e8b82),_0x260e7e['lineTo'](_0x38a8ef+0.4*_0x29960d,_0x44b714+0.45*_0x5e8b82),_0x260e7e['lineTo'](_0x38a8ef+0.4*_0x29960d,_0x44b714+0.7*_0x5e8b82),_0x260e7e['lineTo'](_0x38a8ef+0.25*_0x29960d,_0x44b714+0.7*_0x5e8b82),_0x260e7e['closePath'](),_0x260e7e['fill'](),_0x260e7e['restore']();

}_0x260e7e=ig['system']['context'],_0x29960d=_0x35292e['width']*_0x35292e['scaleX'],_0x5e8b82=_0x35292e['height']*_0x35292e['scaleY'],_0x38a8ef=ig['system']['width']/0x2+_0x35292e['x']-_0x29960d/0x2,_0x44b714=ig['system']['height']/0x2+_0x35292e['y']-_0x5e8b82/0x2,_0x260e7e['globalAlpha']=_0x35292e['alpha'],_0x260e7e['drawImage'](this['mCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0x38a8ef,_0x44b714,_0x29960d,_0x5e8b82),_0x260e7e['globalAlpha']=0x1;

},'drawText':function(_0x29c656){
if(ig['splashLogoFontLoaded']){
var _0x1c184e=ig['system']['context'],_0x2ded1f=_0x29c656['height']*_0x29c656['scaleY'],_0x54492c=ig['system']['width']/0x2+_0x29c656['x'],_0x680d1f=ig['system']['height']/0x2+_0x29c656['y'];
_0x1c184e['save'](),_0x1c184e['globalAlpha']=_0x29c656['alpha'],_0x29c656=Math['round'](0x73/0x98*_0x2ded1f);
var _0x433566=Math['round'](0x3e/0x98*_0x2ded1f);
_0x1c184e['textAlign']='left',_0x1c184e['fillStyle']='#316198',_0x1c184e['font']=_0x29c656+'px\x20logofont',_0x1c184e_0x1c184e['font']=_0x433566+'px\x20logofont',_0x1c184e['fillText']('HTML5\x20gaming\x20solutions',_0x54492c-0.02*_0x433566,_0x680d1f+_0x2ded1f-0.1*_0x433566),_0x1c184e['globalAlpha']=0x1,_0x1c184e['restore']();

}
},'drawCover':function(_0x4892f4){
var _0x14bbc1=ig['system']['context'],_0x53708d=ig['system']['width']/0x2+_0x4892f4['x'],_0x184279=ig['system']['height']/0x2+_0x4892f4['y'];
_0x14bbc1['save'](),_0x14bbc1['globalAlpha']=_0x4892f4['alpha'],_0x14bbc1['fillStyle']='#ffffff',_0x14bbc1['fillRect'](_0x53708d-ig['system']['width']/0x2,_0x184279-this['logoCacheSize']/0x2,ig['system']['width']/0x2,this['logoCacheSize']),_0x14bbc1['globalAlpha']=0x1,_0x14bbc1['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x2caf8d=function(_0x5559fa,_0x5d4b19){
document['addEventListener']?_0x5559fa['addEventListener']('scroll',_0x5d4b19,!0x1):_0x5559fa['attachEvent']('scroll',_0x5d4b19);

},_0x278ab8=function(_0x532d95){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x532d95)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x1ee6ce=function(_0x2ccb3e,_0x1df363){
_0x2ccb3e['a']['style']['cssText']='max-width:none;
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
font:'+_0x1df363+';
';

},_0x2b1992=function(_0x1e6c98){
var _0x4f5eda=_0x1e6c98['a']['offsetWidth'],_0x4b6184=_0x4f5eda+0x64;
return _0x1e6c98['f']['style']['width']=_0x4b6184+'px',_0x1e6c98['c']['scrollLeft']=_0x4b6184,_0x1e6c98['b']['scrollLeft']=_0x1e6c98['b']['scrollWidth']+0x64,_0x1e6c98['g']!==_0x4f5eda?(_0x1e6c98['g']=_0x4f5eda,!0x0):!0x1;

},_0x4b90be=function(_0x3f7a9a,_0x1298d5){
function _0x12c34a(){
var _0x507027=_0x426ce3;
_0x2b1992(_0x507027)&&_0x507027['a']['parentNode']&&_0x1298d5(_0x507027['g']);

}var _0x426ce3=_0x3f7a9a;
_0x2caf8d(_0x3f7a9a['b'],_0x12c34a),_0x2caf8d(_0x3f7a9a['c'],_0x12c34a),_0x2b1992(_0x3f7a9a);

},_0x31e922=function(_0x4dff00,_0x2d70a6){
var _0x2cef82=_0x2d70a6||{

};
this['family']=_0x4dff00,this['style']=_0x2cef82['style']||'normal',this['weight']=_0x2cef82['weight']||'normal',this['stretch']=_0x2cef82['stretch']||'normal';

},_0x45efc2=function(){
return null===_0x5b2ff8&&(_0x5b2ff8=!!document['fonts']),_0x5b2ff8;

},_0x56ac89=function(){
if(null===_0x1f560c){
var _0x116191=document['createElement']('div');
try{
_0x116191['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x9546cb){

}_0x1f560c=''!==_0x116191['style']['font'];

}return _0x1f560c;

},_0x12b0d1=function(_0x9e716e,_0x1daaad){
return[_0x9e716e['style'],_0x9e716e['weight'],_0x56ac89()?_0x9e716e['stretch']:'','100px',_0x1daaad]['join']('\x20');

},_0xf1b71c=null,_0x260e08=null,_0x1f560c=null,_0x5b2ff8=null;
_0x31e922['prototype']['load']=function(_0xea331e,_0x4f2fd8){
var _0x439498=this,_0x12091f=_0xea331e||'BESbswy',_0x2e62cc=0x0,_0x50a26e=_0x4f2fd8||0xbb8,_0x350371=new Date()['getTime']();
return new Promise(function(_0x269c21,_0x268961){
var _0xb91fb9;
if(_0xb91fb9=_0x45efc2())null===_0x260e08&&(_0x45efc2()&&/Apple/['test'](window['navigator']['vendor'])?(_0xb91fb9=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x260e08=!!_0xb91fb9&&0x25b>parseInt(_0xb91fb9[0x1],0xa)):_0x260e08=!0x1),_0xb91fb9=!_0x260e08;
if(_0xb91fb9){
_0xb91fb9=new Promise(function(_0x2a4ddc,_0x478285){
function _0x46bb14(){
new Date()['getTime']()-_0x350371>=_0x50a26e?_0x478285(Error(''+_0x50a26e+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x12b0d1(_0x439498,'\x22'+_0x439498['family']+'\x22'),_0x12091f)['then'](function(_0x4cb002){
0x1<=_0x4cb002['length']?_0x2a4ddc():setTimeout(_0x46bb14,0x19);

},_0x478285);

}_0x46bb14();

});
var _0x151776=new Promise(function(_0x275bcf,_0x3aae6c){
_0x2e62cc=setTimeout(function(){
_0x3aae6c(Error(''+_0x50a26e+'ms\x20timeout\x20exceeded'));

},_0x50a26e);

});
Promise['race']([_0x151776,_0xb91fb9])['then'](function(){
clearTimeout(_0x2e62cc),_0x269c21(_0x439498);

},_0x268961);

}else{
var _0x2e24e0=function(){
function _0xe2bb57(){
var _0xede566;
if(_0xede566=-0x1!=_0x553a4d&&-0x1!=_0x4fc674||-0x1!=_0x553a4d&&-0x1!=_0x33e613||-0x1!=_0x4fc674&&-0x1!=_0x33e613)(_0xede566=_0x553a4d!=_0x4fc674&&_0x553a4d!=_0x33e613&&_0x4fc674!=_0x33e613)||(null===_0xf1b71c&&(_0xede566=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0xf1b71c=!!_0xede566&&(0x218>parseInt(_0xede566[0x1],0xa)||0x218===parseInt(_0xede566[0x1],0xa)&&0xb>=parseInt(_0xede566[0x2],0xa))),_0xede566=_0xf1b71c&&(_0x553a4d==_0x202f5b&&_0x4fc674==_0x202f5b&&_0x33e613==_0x202f5b||_0x553a4d==_0x50df46&&_0x4fc674==_0x50df46&&_0x33e613==_0x50df46||_0x553a4d==_0xe3f73&&_0x4fc674==_0xe3f73&&_0x33e613==_0xe3f73)),_0xede566=!_0xede566;
_0xede566&&(_0x10b664['parentNode']&&_0x10b664['parentNode']['removeChild'](_0x10b664),clearTimeout(_0x2e62cc),_0x269c21(_0x439498));

}function _0x4347f8(){
if(new Date()['getTime']()-_0x350371>=_0x50a26e)_0x10b664['parentNode']&&_0x10b664['parentNode']['removeChild'](_0x10b664),_0x268961(Error(''+_0x50a26e+'ms\x20timeout\x20exceeded'));
else{
var _0x2a03c7=document['hidden'];
if(!0x0===_0x2a03c7||void 0x0===_0x2a03c7)_0x553a4d=_0x5b7251['a']['offsetWidth'],_0x4fc674=_0x193ac6['a']['offsetWidth'],_0x33e613=_0x3dfbc0['a']['offsetWidth'],_0xe2bb57();
_0x2e62cc=setTimeout(_0x4347f8,0x32);

}
}var _0x5b7251=new _0x278ab8(_0x12091f),_0x193ac6=new _0x278ab8(_0x12091f),_0x3dfbc0=new _0x278ab8(_0x12091f),_0x553a4d=-0x1,_0x4fc674=-0x1,_0x33e613=-0x1,_0x202f5b=-0x1,_0x50df46=-0x1,_0xe3f73=-0x1,_0x10b664=document['createElement']('div');
_0x10b664['dir']='ltr',_0x1ee6ce(_0x5b7251,_0x12b0d1(_0x439498,'sans-serif')),_0x1ee6ce(_0x193ac6,_0x12b0d1(_0x439498,'serif')),_0x1ee6ce(_0x3dfbc0,_0x12b0d1(_0x439498,'monospace')),_0x10b664['appendChild'](_0x5b7251['a']),_0x10b664['appendChild'](_0x193ac6['a']),_0x10b664['appendChild'](_0x3dfbc0['a']),document['body']['appendChild'](_0x10b664),_0x202f5b=_0x5b7251['a']['offsetWidth'],_0x50df46=_0x193ac6['a']['offsetWidth'],_0xe3f73=_0x3dfbc0['a']['offsetWidth'],_0x4347f8(),_0x4b90be(_0x5b7251,function(_0x300f81){
_0x553a4d=_0x300f81,_0xe2bb57();

}),_0x1ee6ce(_0x5b7251,_0x12b0d1(_0x439498,'\x22'+_0x439498['family']+'\x22,sans-serif')),_0x4b90be(_0x193ac6,function(_0x3eb62b){
_0x4fc674=_0x3eb62b,_0xe2bb57();

}),_0x1ee6ce(_0x193ac6,_0x12b0d1(_0x439498,'\x22'+_0x439498['family']+'\x22,serif')),_0x4b90be(_0x3dfbc0,function(_0x3f23ac){
_0x33e613=_0x3f23ac,_0xe2bb57();

}),_0x1ee6ce(_0x3dfbc0,_0x12b0d1(_0x439498,'\x22'+_0x439498['family']+'\x22,monospace'));

};
document['body']?_0x2e24e0():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x47f5eb(){
document['removeEventListener']('DOMContentLoaded',_0x47f5eb),_0x2e24e0();

}):document['attachEvent']('onreadystatechange',function _0x237626(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x237626),_0x2e24e0();

});

}
});

},'object'===typeof module?module['exports']=_0x31e922:(window['FontFaceObserver']=_0x31e922,window['FontFaceObserver']['prototype']['load']=_0x31e922['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x31e922=document['createElement']('style'),_0x31e922['type']='text/css',_0x31e922['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x31e922),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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
'playBtnImage':new ig['Image']('media/graphics/sprites/btn-play.png'),'isClick':!0x1,'init':function(_0x2d7582,_0x27df16,_0x7f469){
_0x7f469['btnImage']=this['playBtnImage'],this['parent'](_0x2d7582,_0x27df16,_0x7f469),this['pos']={
'x':ig['system']['width']/0x2-this['size']['x']/0x2+ig['game']['screen']['x'],'y':ig['system']['height']/0x2+ig['game']['screen']['y']
},this['repos']();

},'onClicked':function(){

},'onReleased':function(){
!this['controller']['settings']['isOn']&&!this['isClick']&&(ig['soundHandler']['sfxPlayer']['play']('click'),this['isClick']=!0x0,this['shakeEffect']());

},'repos':function(){
this['pos']={
'x':ig['system']['width']/0x2-this['size']['x']/0x2+ig['game']['screen']['x'],'y':0x4*ig['system']['height']/0x7+ig['game']['screen']['y']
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
'settingBtnImagee':new ig['Image']('media/graphics/sprites/settings.png'),'isClick':!0x1,'init':function(_0x1962fe,_0x52b958,_0xc0e703){
_0xc0e703['btnImage']=this['settingBtnImagee'],this['parent'](_0x1962fe,_0x52b958,_0xc0e703),this['pos']={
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
'homeBtnImage':new ig['Image']('media/graphics/sprites/btn-home.png'),'isClick':!0x1,'init':function(_0x11095e,_0x20f0b7,_0x171d5c){
_0x171d5c['btnImage']=this['homeBtnImage'],this['parent'](_0x11095e,_0x20f0b7,_0x171d5c);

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
'btnImage':new ig['Image']('media/graphics/sprites/btn-on.png'),'btnImage2':new ig['Image']('media/graphics/sprites/btn-off.png'),'isClick':!0x1,'init':function(_0x307fa2,_0x288889,_0x1848a0){
_0x1848a0=_0x1848a0||{

},_0x1848a0['btnImage']=this['btnImage'],this['parent'](_0x307fa2,_0x288889,_0x1848a0),ig['game']['load']('music'),this['size']={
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
'isOn':!0x0,'btnImage':new ig['Image']('media/graphics/sprites/btn-on.png'),'btnImage2':new ig['Image']('media/graphics/sprites/btn-off.png'),'isClick':!0x1,'init':function(_0x57e18a,_0x1e7b9f,_0x48d13f){
_0x48d13f=_0x48d13f||{

},_0x48d13f['btnImage']=this['btnImage'],this['parent'](_0x57e18a,_0x1e7b9f,_0x48d13f),this['size']={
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
'isOn':!0x0,'tweenY':0x0,'alpha':0x0,'musicImage':new ig['Image']('media/graphics/sprites/icon-music.png'),'sfxImage':new ig['Image']('media/graphics/sprites/icon-sound.png'),'panelImage':new ig['Image']('media/graphics/sprites/popup.png'),'init':function(_0x3d0ee6,_0x319596,_0x4a062b){
this['parent'](_0x3d0ee6,_0x319596,_0x4a062b),this['zIndex']=_0x4a062b['zIndex'],this['size']={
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
var _0x4cc81b=ig['system']['context'];
_0x4cc81b['save'](),_0x4cc81b['fillStyle']='black',_0x4cc81b['globalAlpha']=this['alpha'],_0x4cc81b['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x4cc81b['globalAlpha']=0x1,this['panelImage']['draw'](ig['system']['width']/0x2-this['size']['x']/0x2,ig['system']['height']/0x2-this['size']['y']/0x2+this['tweenY']),_0x4cc81b['fillStyle']='black',_0x4cc81b['font']='bold\x2080px\x20bahnschrift',_0x4cc81b['textAlign']='center',_0x4cc81b['fillText'](_STRINGS['Game']['Settings'],ig['system']['width']/0x2-this['size']['x']/0x2+this['size']['x']/0x2,ig['system']['height']/0x2-this['size']['y']/0x2+0x50+this['tweenY']),this['musicImage']['draw'](ig['system']['width']/0x2-this['size']['x']/0x2+1.5*this['musicImage']['width'],ig['system']['height']/0x2-1.4*this['musicImage']['height']+this['tweenY']),this['sfxImage']['draw'](ig['system']['width']/0x2-this['size']['x']/0x2+1.5*this['sfxImage']['width'],ig['system']['height']/0x2+this['tweenY']),_0x4cc81b['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.main-controller')['requires']('impact.entity','game.entities.buttons.button-more-games','game.entities.buttons.button-play','game.entities.buttons.button-settings','game.entities.panel.settings')['defines'](function(){
EntityMainController=ig['Entity']['extend']({
'name':'main\x20controller','alpha':0x0,'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png'),'titleImage':new ig['Image']('media/graphics/sprites/title.png'),'bgImage':new ig['Image']('media/graphics/sprites/bg2.png'),'init':function(_0x318b54,_0x13b852,_0x2c3591){
this['parent'](_0x318b54,_0x13b852,_0x2c3591),this['buttonFullscreen']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x14,0x14,{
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
var _0x518ae6=ig['system']['height']/0x2-0x96,_0x379816=ig['system']['context'];
_0x379816['save'](),_0x379816['fillStyle']='#926E76',this['bgImage']['draw'](ig['system']['width']/0x2-this['bgImage']['width']/0x2,ig['system']['height']/0x2-this['bgImage']['height']/0x2),this['bgImage']['draw'](ig['system']['width']/0x2-this['bgImage']['width'],ig['system']['height']/0x2-this['bgImage']['height']/0x2),this['bgImage']['draw'](ig['system']['width']/0x2+this['bgImage']['width']/0x2,ig['system']['height']/0x2-this['bgImage']['height']/0x2),this['titleImage']['draw'](ig['system']['width']/0x2-0.5*this['titleImage']['width'],_0x518ae6-0.5*this['titleImage']['height']),_0x379816['fillStyle']='black',_0x379816['globalAlpha']=this['alpha'],_0x379816['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x379816['restore']();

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
'zIndex':0x7d0,'name':'button\x20pause','pausedBtnImage':new ig['Image']('media/graphics/sprites/btn-pause.png'),'isClick':!0x1,'init':function(_0x405915,_0x5205c7,_0x3d8dd5){
_0x3d8dd5['btnImage']=this['pausedBtnImage'],this['parent'](_0x405915,_0x5205c7,_0x3d8dd5),this['pos']={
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
'zIndex':0x7d0,'replayBtnImage':new ig['Image']('media/graphics/sprites/btn-replay.png'),'isClick':!0x1,'init':function(_0x51bb6d,_0x1e1786,_0x36bc38){
_0x36bc38['btnImage']=this['replayBtnImage'],this['parent'](_0x51bb6d,_0x1e1786,_0x36bc38);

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
'isClick':!0x1,'init':function(_0x4a6112,_0x4f6e14,_0x244515){
_0x244515['btnImage']=this['playBtnImage'],this['parent'](_0x4a6112,_0x4f6e14,_0x244515);

},'draw':function(){
this['parent']();
var _0xe958f0=ig['system']['context'];
_0xe958f0['save'](),_0xe958f0['fillStyle']='#27B573',_0xe958f0['font']='bold\x2030px\x20arial',_0xe958f0['textAlign']='center',_0xe958f0['fillText']('REVIVE',ig['system']['width']/0x2,ig['system']['height']/0x2+0x15e-0x85),_0xe958f0['restore']();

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
'zIndex':0x4b0,'gravityFactor':0x0,'isOn':!0x0,'alpha':0x0,'tweenY':0x0,'panelImage':new ig['Image']('media/graphics/sprites/gameover-popup.png'),'scoreImage':new ig['Image']('media/graphics/sprites/score-popup.png'),'bestImage':new ig['Image']('media/graphics/sprites/best-popup.png'),'init':function(_0x1089e7,_0x4b3d95,_0x315704){
this['parent'](_0x1089e7,_0x4b3d95,_0x315704),ig['soundHandler']['sfxPlayer']['play']('gameover'),this['controller']['eventPressing']=!0x0,this['best']=ig['game']['load']('score'),this['best']<this['controller']['score']&&(ig['game']['save']('score',this['controller']['score']),this['best']=ig['game']['load']('score')),this['size']={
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
var _0x3fbfa9=ig['system']['context'];
_0x3fbfa9['save'](),_0x3fbfa9['fillStyle']='black',_0x3fbfa9['globalAlpha']=this['alpha'],_0x3fbfa9['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x3fbfa9['globalAlpha']=0x1,this['panelImage']['draw'](ig['system']['width']/0x2-this['size']['x']/0x2,ig['system']['height']/0x2-this['size']['y']/0x2+this['tweenY']),this['scoreImage']['draw'](ig['system']['width']/0x2-1.15*(this['scoreImage']['width']/0x2),ig['system']['height']/0x2-1.5*this['scoreImage']['height']+this['tweenY']),this['bestImage']['draw'](ig['system']['width']/0x2-1.15*(this['bestImage']['width']/0x2),ig['system']['height']/0x2-0x1e+this['tweenY']),_0x3fbfa9['fillStyle']='#3B2313',_0x3fbfa9['textAlign']='center',_0x3fbfa9['font']='40px\x20bahnschrift',_0x3fbfa9['fillText'](this['controller']['score'],ig['system']['width']/0x2-0xf,ig['system']['height']/0x2-this['size']['y']/0x2+0xd0+this['tweenY']),_0x3fbfa9['fillText'](this['best'],ig['system']['width']/0x2-0xf,ig['system']['height']/0x2-this['size']['y']/0x2+0x148+this['tweenY']),_0x3fbfa9['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.grid')['requires']('impact.entity')['defines'](function(){
EntityGrid=ig['Entity']['extend']({
'zIndex':0x3e8,'boardImage':new ig['Image']('media/graphics/sprites/board.png'),'tileEmptyImage':new ig['Image']('media/graphics/sprites/tile-empty.png'),'size':{
'x':0x2bc,'y':0x2bc
},'init':function(_0x350071,_0x26da30,_0x51bbf8){
this['parent'](_0x350071,_0x26da30,_0x51bbf8),this['pos']={
'x':ig['system']['width']/0x2-this['size']['x']/0x2,'y':ig['system']['height']/0x2-this['size']['y']/0x2
};

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x58b553=0x0,_0x31e08f=0x0,_0x5349f3=ig['system']['width']/0x2-this['size']['x']/0x2,_0x3d2cdd=ig['system']['height']/0x2-this['size']['y']/0x2,_0x27a5dd=ig['system']['context'];
_0x27a5dd['save'](),this['boardImage']['draw'](_0x5349f3,_0x3d2cdd);
for(var _0x4b9e65=0x0;
0x10>_0x4b9e65;
_0x4b9e65++)0x4==_0x4b9e65&&(_0x58b553=0x0,_0x31e08f=0xaa),0x8==_0x4b9e65&&(_0x58b553=0x0,_0x31e08f+=0xaa),0xc==_0x4b9e65&&(_0x58b553=0x0,_0x31e08f+=0xaa),this['tileEmptyImage']['draw'](_0x5349f3+0x14+_0x58b553,_0x3d2cdd+0x14+_0x31e08f),_0x58b553+=0xaa;
_0x27a5dd['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.square')['requires']('impact.entity')['defines'](function(){
EntitySquare=ig['Entity']['extend']({
'zIndex':0x3e8,'value':0x1,'doubleValue':!0x1,'size':{
'x':0x96,'y':0x96
},'alpha':0x0,'alphaText':0x0,'timeScale':0.3,'textSize':0x64,'textSizeTmp':0x64,'isTween':!0x1,'isTweenZ':!0x0,'isDecreaseTxtSize':!0x1,'n':0x1,'valueMark':0x64,'bgColor':_STRINGS['tileColor'][0x1],'textColor':'#061645','posTmp':{
'x':0x0,'y':0x0
},'init':function(_0x21f56c,_0x57283b,_0x32b797){
this['parent'](_0x21f56c,_0x57283b,_0x32b797),this['posTmp']={
'x':this['pos']['x'],'y':this['pos']['y']
},this['tween']({
'alpha':0x1
},this['timeScale'])['start']();

},'update':function(){
this['parent']();

},'repos':function(){

},'tweenX':function(_0x2bf46e){
this['tween']({
'pos':{
'x':this['controller']['grid']['pos']['x']+0x14+0xaa*_0x2bf46e
}
},0.095,{
'onComplete':function(){

}['bind'](this)
})['start']();

},'tweenY':function(_0x45ee44){
this['tween']({
'pos':{
'y':this['controller']['grid']['pos']['y']+0x14+0xaa*_0x45ee44
}
},0.095,{
'onComplete':function(){

}['bind'](this)
})['start']();

},'draw':function(){
this['parent']();
var _0x32099c=ig['system']['context'];
_0x32099c['save'](),_0x32099c['fillStyle']=this['bgColor'],_0x32099c['globalAlpha']=this['alpha'],_0x32099c['fillRect'](this['pos']['x']-ig['game']['screen']['x'],this['pos']['y']-ig['game']['screen']['y'],this['size']['x'],this['size']['y']),_0x32099c['fillStyle']=this['textColor'],0x1<this['value']/this['valueMark']&&!this['isDecreaseTxtSize']&&(this['isDecreaseTxtSize']=!0x0,this['textSizeTmp']=this['textSize']=0x64-0x14*this['n'],this['valueMark']*=0xa,0x4>this['n']&&(this['n']+=0x1)),this['doubleValue']&&!this['isTween']&&(this['isTween']=!0x0,this['doubleValue']=!0x1,0x80==this['value']&&console['log'](this['textSizeTmp']),this['tween']({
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
})['start']()),_0x32099c['font']='bold\x20'+this['textSize']+'px\x20bahnschrift',_0x32099c['textAlign']='center',_0x32099c['fillText'](_STRINGS['alphabet'][this['value']],this['pos']['x']+this['size']['x']/0x2-ig['game']['screen']['x'],this['pos']['y']+this['size']['y']/0x2+0.35*this['textSize']-ig['game']['screen']['y']),0x1a<this['value']&&!0x0==this['isTweenZ']&&(this['isTweenZ']=!0x1,this['tween']({
'alpha':0x0
},0.5,{
'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']()),_0x32099c['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.ingame-controller')['requires']('impact.entity','game.entities.buttons.button-paused','game.entities.panel.game-over','game.entities.ingame.grid','game.entities.ingame.square')['defines'](function(){
EntityIngameController=ig['Entity']['extend']({
'name':'ingame\x20controller','alpha':0x1,'square':[],'score':0x0,'best':0x0,'sizeTxt':0x1e,'timeScale':0.3,'bonusScore':0x0,'counterMoveTime':0x0,'isPlaySfx':!0x1,'eventPressing':!0x1,'pausedPanel':null,'gameOverPanel':null,'bgImage':new ig['Image']('media/graphics/sprites/bg.png'),'bestImage':new ig['Image']('media/graphics/sprites/best-score.png'),'scoreImage':new ig['Image']('media/graphics/sprites/score.png'),'isClick':!0x1,'isStart':!0x1,'init':function(_0x201283,_0x35df10,_0x59e376){
this['parent'](_0x201283,_0x35df10,_0x59e376),this['tween']({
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
var _0x462877=Math['floor'](0x4*Math['random']())+0x0,_0x26dd82=Math['floor'](0x4*Math['random']())+0x0,_0x462877=this['grid']['pos']['x']+0x14+0xaa*_0x462877,_0x26dd82=this['grid']['pos']['y']+0x14+0xaa*_0x26dd82,_0x79f926=this['square']['map'](function(_0x1d3a7a){
return''+_0x1d3a7a['posTmp']['x']+'\x20'+_0x1d3a7a['posTmp']['y'];

});
do _0x462877=Math['floor'](0x4*Math['random']())+0x0,_0x26dd82=Math['floor'](0x4*Math['random']())+0x0,_0x462877=this['grid']['pos']['x']+0x14+0xaa*_0x462877,_0x26dd82=this['grid']['pos']['y']+0x14+0xaa*_0x26dd82;
while(_0x79f926['includes'](''+_0x462877+'\x20'+_0x26dd82));
0x8==this['square']['length']&&(this['timeScale']=0.2),0xb==this['square']['length']&&(this['timeScale']=0.1),_0x79f926=ig['game']['spawnEntity'](EntitySquare,_0x462877,_0x26dd82,{
'controller':this,'value':0x1,'timeScale':this['timeScale']
}),this['square']['push'](_0x79f926);

},'update':function(){
this['parent'](),this['counterMoveTime']++,ig['game']['io']['press']('click')&&!this['isClick']&&(this['isClick']=!0x0,this['mousePos']=ig['game']['io']['getClickPos']());
if(ig['game']['io']['release']('click')&&null==this['gameOverPanel']&&null==this['pausedPanel']&&this['isClick']){
this['mouseLastPos']=ig['game']['io']['getLastClickPos'](),this['movement']=!0x1,this['mouseLastPos']['x']<this['mousePos']['x']-0x1e&&this['mouseLastPos']['y']>this['mousePos']['y']-0x50&&(this['mouseLastPos']['y']<this['mousePos']['y']+0x50&&!this['eventPressing'])&&(this['isStart']||(this['isStart']=!0x0),this['eventPressing']=!0x0,this['moveLeft']()),this['mouseLastPos']['x']>this['mousePos']['x']+0x1e&&this['mouseLastPos']['y']>this['mousePos']['y']-0x50&&(this['mouseLastPos']['y']<this['mousePos']['y']+0x50&&!this['eventPressing'])&&(this['isStart']||(this['isStart']=!0x0),this['eventPressing']=!0x0,this['moveRight']()),this['mouseLastPos']['y']>this['mousePos']['y']+0x1e&&this['mouseLastPos']['x']<this['mousePos']['x']+0x82&&(this['mouseLastPos']['x']>this['mousePos']['x']-0x82&&!this['eventPressing'])&&(this['isStart']||(this['isStart']=!0x0),this['eventPressing']=!0x0,this['moveDown']()),this['mouseLastPos']['y']<this['mousePos']['y']-0x1e&&this['mouseLastPos']['x']<this['mousePos']['x']+0x82&&(this['mouseLastPos']['x']>this['mousePos']['x']-0x82&&!this['eventPressing'])&&(this['isStart']||(this['isStart']=!0x0),this['eventPressing']=!0x0,this['moveUp']());
try{
setTimeout(function(){
for(var _0x4d3187=[],_0x150abe=0x0;
_0x150abe<this['square']['length'];
_0x150abe++)for(var _0x31c572=0x0;
_0x31c572<this['square']['length'];
_0x31c572++)if(_0x150abe!=_0x31c572&&this['square'][_0x150abe]['posTmp']['x']==this['square'][_0x31c572]['posTmp']['x']&&this['square'][_0x150abe]['posTmp']['y']==this['square'][_0x31c572]['posTmp']['y']&&(this['requireForBgm']=!0x0,!_0x4d3187['find'](function(_0x28fa51){
return _0x28fa51['posTmp']['x']==this['square'][_0x150abe]['posTmp']['x']&&_0x28fa51['posTmp']['y']==this['square'][_0x150abe]['posTmp']['y'];

}['bind'](this)))){
_0x4d3187['push'](this['square'][_0x150abe]),this['square'][_0x31c572]['isDecreaseTxtSize']=!0x1,this['square'][_0x31c572]['value']+=0x1,this['square'][_0x31c572]['valueMark']=this['square'][_0x150abe]['valueMark'],this['square'][_0x31c572]['doubleValue']=!0x0,this['score']+=Math['pow'](0x2,this['square'][_0x31c572]['value']);
var _0x21e594=0x3e8*(this['counterMoveTime']/0x3c);
this['bonusScore']=0x0>=_0x21e594?0x0:Math['round'](0x64*(0x64/_0x21e594)),this['score']+=this['bonusScore'],this['square'][_0x31c572]['bgColor']=0x3>=this['square'][_0x31c572]['value']?_STRINGS['tileColor'][this['square'][_0x31c572]['value']]:_STRINGS['tileColor'][0x4],0x1a<this['square'][_0x31c572]['value']&&this['square']['splice'](_0x31c572,0x1),this['square'][_0x150abe]['kill'](),this['square']['splice'](_0x150abe,0x1),this['counterMoveTime']=0x0;

}this['requireForBgm']&&(ig['soundHandler']['sfxPlayer']['play']('merging'),this['requireForBgm']=!0x1);
if(0x10==this['square']['length']){
var _0x58f22a=!0x0;
this['square']['forEach'](function(_0x458ad4){
var _0x4b1db0=this['square']['find'](function(_0x47927a){
return _0x458ad4['posTmp']['x']==_0x47927a['posTmp']['x']&&_0x458ad4['posTmp']['y']-0xaa==_0x47927a['posTmp']['y'];

}['bind'](this)),_0x5c8903=this['square']['find'](function(_0x2859e6){
return _0x458ad4['posTmp']['x']+0xaa==_0x2859e6['posTmp']['x']&&_0x458ad4['posTmp']['y']==_0x2859e6['posTmp']['y'];

}['bind'](this)),_0x2dcf18=this['square']['find'](function(_0x4f511c){
return _0x458ad4['posTmp']['x']==_0x4f511c['posTmp']['x']&&_0x458ad4['posTmp']['y']+0xaa==_0x4f511c['posTmp']['y'];

}['bind'](this)),_0x1b12e0=this['square']['find'](function(_0x182e78){
return _0x458ad4['posTmp']['x']-0xaa==_0x182e78['posTmp']['x']&&_0x458ad4['posTmp']['y']==_0x182e78['posTmp']['y'];

}['bind'](this));
if(_0x4b1db0&&_0x4b1db0['value']==_0x458ad4['value']||_0x5c8903&&_0x5c8903['value']==_0x458ad4['value']||_0x2dcf18&&_0x2dcf18['value']==_0x458ad4['value']||_0x1b12e0&&_0x1b12e0['value']==_0x458ad4['value'])_0x58f22a=!0x1;

}['bind'](this)),_0x58f22a&&(this['gameOverPanel']=ig['game']['spawnEntity'](EntityGameOver,0x0,0x0,{
'controller':this
}));

}
}['bind'](this),0x8);

}catch(_0x56b0b0){
console['log'](_0x56b0b0);

}this['movement']&&this['generateSquare'](),this['isClick']=this['eventPressing']=!0x1;

}if(ig['game']['io']['press']('moveup')&&null==this['pausedPanel']&&null==this['gameOverPanel']||ig['game']['io']['press']('movedown')&&null==this['pausedPanel']&&null==this['gameOverPanel']||ig['game']['io']['press']('moveleft')&&null==this['pausedPanel']&&null==this['gameOverPanel']||ig['game']['io']['press']('moveright')&&null==this['pausedPanel']&&null==this['gameOverPanel']){
this['isStart']||(this['isStart']=!0x0),this['movement']=!0x1,ig['game']['io']['press']('moveup')&&!this['eventPressing']&&(this['eventPressing']=!0x0,this['moveUp']()),ig['game']['io']['press']('movedown')&&!this['eventPressing']&&(this['eventPressing']=!0x0,this['moveDown']()),ig['game']['io']['press']('moveleft')&&!this['eventPressing']&&(this['eventPressing']=!0x0,this['moveLeft']()),ig['game']['io']['press']('moveright')&&!this['eventPressing']&&(this['eventPressing']=!0x0,this['moveRight']());
try{
setTimeout(function(){
for(var _0x44b895=[],_0xb0a668=0x0;
_0xb0a668<this['square']['length'];
_0xb0a668++)for(var _0x5bbc2d=0x0;
_0x5bbc2d<this['square']['length'];
_0x5bbc2d++)if(_0xb0a668!=_0x5bbc2d&&this['square'][_0xb0a668]['posTmp']['x']==this['square'][_0x5bbc2d]['posTmp']['x']&&this['square'][_0xb0a668]['posTmp']['y']==this['square'][_0x5bbc2d]['posTmp']['y']&&(this['requireForBgm']=!0x0,!_0x44b895['find'](function(_0x11fd0d){
return _0x11fd0d['posTmp']['x']==this['square'][_0xb0a668]['posTmp']['x']&&_0x11fd0d['posTmp']['y']==this['square'][_0xb0a668]['posTmp']['y'];

}['bind'](this)))){
_0x44b895['push'](this['square'][_0xb0a668]),this['square'][_0x5bbc2d]['isDecreaseTxtSize']=!0x1,this['square'][_0x5bbc2d]['value']+=0x1,this['square'][_0x5bbc2d]['valueMark']=this['square'][_0xb0a668]['valueMark'],this['square'][_0x5bbc2d]['doubleValue']=!0x0,this['score']+=Math['pow'](0x2,this['square'][_0x5bbc2d]['value']);
var _0x4cd780=0x3e8*(this['counterMoveTime']/0x3c);
this['bonusScore']=0x0>=_0x4cd780?0x0:Math['round'](0x64*(0x64/_0x4cd780)),this['score']+=this['bonusScore'],this['square'][_0x5bbc2d]['bgColor']=0x3>=this['square'][_0x5bbc2d]['value']?_STRINGS['tileColor'][this['square'][_0x5bbc2d]['value']]:_STRINGS['tileColor'][0x4],0x1a<this['square'][_0x5bbc2d]['value']&&this['square']['splice'](_0x5bbc2d,0x1),this['square'][_0xb0a668]['kill'](),this['square']['splice'](_0xb0a668,0x1),this['counterMoveTime']=0x0;

}this['requireForBgm']&&(ig['soundHandler']['sfxPlayer']['play']('merging'),this['requireForBgm']=!0x1);
if(0x10==this['square']['length']){
var _0x8287c0=!0x0;
this['square']['forEach'](function(_0x52862f){
var _0x4a3091=this['square']['find'](function(_0x1a0c18){
return _0x52862f['posTmp']['x']==_0x1a0c18['posTmp']['x']&&_0x52862f['posTmp']['y']-0xaa==_0x1a0c18['posTmp']['y'];

}['bind'](this)),_0x43b65b=this['square']['find'](function(_0x460d48){
return _0x52862f['posTmp']['x']+0xaa==_0x460d48['posTmp']['x']&&_0x52862f['posTmp']['y']==_0x460d48['posTmp']['y'];

}['bind'](this)),_0x2380f6=this['square']['find'](function(_0x188e66){
return _0x52862f['posTmp']['x']==_0x188e66['posTmp']['x']&&_0x52862f['posTmp']['y']+0xaa==_0x188e66['posTmp']['y'];

}['bind'](this)),_0x253a79=this['square']['find'](function(_0x3101fc){
return _0x52862f['posTmp']['x']-0xaa==_0x3101fc['posTmp']['x']&&_0x52862f['posTmp']['y']==_0x3101fc['posTmp']['y'];

}['bind'](this));
if(_0x4a3091&&_0x4a3091['value']==_0x52862f['value']||_0x43b65b&&_0x43b65b['value']==_0x52862f['value']||_0x2380f6&&_0x2380f6['value']==_0x52862f['value']||_0x253a79&&_0x253a79['value']==_0x52862f['value'])_0x8287c0=!0x1;

}['bind'](this)),_0x8287c0&&(this['gameOverPanel']=ig['game']['spawnEntity'](EntityGameOver,0x0,0x0,{
'controller':this
}));

}
}['bind'](this),0x8);

}catch(_0x54f9d0){
console['log'](_0x54f9d0);

}this['movement']&&this['generateSquare'](),this['eventPressing']=!0x1;

}
},'moveLeft':function(){
for(var _0x46cd6b=this['grid']['pos']['y']+0x14;
_0x46cd6b<=this['grid']['pos']['y']+0x14+0x1fe;
_0x46cd6b+=0xaa)for(var _0x2be306=['free','free','free','free'],_0xd36749=this['grid']['pos']['x']+0x14;
_0xd36749<=this['grid']['pos']['x']+0x14+0x1fe;
_0xd36749+=0xaa)this['square']['forEach'](function(_0x155633){
if(_0x155633['posTmp']['y']==_0x46cd6b&&_0x155633['posTmp']['x']==_0xd36749){
var _0x3a58d6=-0x1==_0x2be306['indexOf']('occupied')?_0x2be306['indexOf']('free'):_0x2be306['indexOf']('occupied'),_0x4f7836=_0x155633['posTmp']['x'];
if(_0x3a58d6==_0x2be306['indexOf']('free'))_0x155633['posTmp']['x']!=this['grid']['pos']['x']+0x14+0xaa*_0x3a58d6&&(this['reqForMoveSfx']=!0x0),_0x155633['posTmp']['x']=this['grid']['pos']['x']+0x14+0xaa*_0x3a58d6,_0x155633['tweenX'](_0x3a58d6),_0x2be306[_0x3a58d6]='occupied';
else{
if(_0x3a58d6==_0x2be306['indexOf']('occupied')){
var _0x104981=this['square']['find'](function(_0x3a4a64){
return _0x3a4a64['posTmp']['x']==this['grid']['pos']['x']+0x14+0xaa*_0x3a58d6&&_0x3a4a64['posTmp']['y']==_0x46cd6b;

}['bind'](this));
_0x104981&&_0x104981['value']==_0x155633['value']?(_0x155633['posTmp']['x']!=this['grid']['pos']['x']+0x14+0xaa*_0x3a58d6&&(this['reqForMoveSfx']=!0x0),_0x155633['posTmp']['x']=this['grid']['pos']['x']+0x14+0xaa*_0x3a58d6,_0x155633['tweenX'](_0x3a58d6),_0x2be306[_0x3a58d6]='blocked'):(_0x155633['posTmp']['x']!=this['grid']['pos']['x']+0x14+0xaa*(_0x3a58d6+0x1)&&(this['reqForMoveSfx']=!0x0),_0x155633['posTmp']['x']=this['grid']['pos']['x']+0x14+0xaa*(_0x3a58d6+0x1),_0x155633['tweenX'](_0x3a58d6+0x1),_0x2be306[_0x3a58d6]='blocked',_0x2be306[_0x3a58d6+0x1]='occupied');

}
}_0x155633['posTmp']['x']!=_0x4f7836&&(this['movement']=!0x0);

}
}['bind'](this));
this['reqForMoveSfx']&&(ig['soundHandler']['sfxPlayer']['play']('move'),this['reqForMoveSfx']=!0x1);

},'moveRight':function(){
for(var _0x4cb474=this['grid']['pos']['y']+0x14;
_0x4cb474<=this['grid']['pos']['y']+0x14+0x1fe;
_0x4cb474+=0xaa)for(var _0x34bcd8=['free','free','free','free'],_0x82cd70=this['grid']['pos']['x']+0x14+0x1fe;
0x0<=_0x82cd70;
_0x82cd70-=0xaa)this['square']['forEach'](function(_0x13fb64){
if(_0x13fb64['posTmp']['y']==_0x4cb474&&_0x13fb64['posTmp']['x']==_0x82cd70){
var _0x1fce9a=-0x1==_0x34bcd8['lastIndexOf']('occupied')?_0x34bcd8['lastIndexOf']('free'):_0x34bcd8['lastIndexOf']('occupied'),_0x49c42a=_0x13fb64['posTmp']['x'];
if(_0x1fce9a==_0x34bcd8['lastIndexOf']('free'))_0x13fb64['posTmp']['x']!=this['grid']['pos']['x']+0x14+0xaa*_0x1fce9a&&(this['reqForMoveSfx']=!0x0),_0x13fb64['posTmp']['x']=this['grid']['pos']['x']+0x14+0xaa*_0x1fce9a,_0x13fb64['tweenX'](_0x1fce9a),_0x34bcd8[_0x1fce9a]='occupied';
else{
if(_0x1fce9a==_0x34bcd8['lastIndexOf']('occupied')){
var _0x4acd61=this['square']['find'](function(_0xd10bf7){
return _0xd10bf7['posTmp']['x']==this['grid']['pos']['x']+0x14+0xaa*_0x1fce9a&&_0xd10bf7['pos']['y']==_0x4cb474;

}['bind'](this));
_0x4acd61&&_0x4acd61['value']==_0x13fb64['value']?(_0x13fb64['posTmp']['x']!=this['grid']['pos']['x']+0x14+0xaa*_0x1fce9a&&(this['reqForMoveSfx']=!0x0),_0x13fb64['posTmp']['x']=this['grid']['pos']['x']+0x14+0xaa*_0x1fce9a,_0x13fb64['tweenX'](_0x1fce9a),_0x34bcd8[_0x1fce9a]='blocked'):(_0x13fb64['posTmp']['x']!=this['grid']['pos']['x']+0x14+0xaa*(_0x1fce9a-0x1)&&(this['reqForMoveSfx']=!0x0),_0x13fb64['posTmp']['x']=this['grid']['pos']['x']+0x14+0xaa*(_0x1fce9a-0x1),_0x13fb64['tweenX'](_0x1fce9a-0x1),_0x34bcd8[_0x1fce9a]='blocked',_0x34bcd8[_0x1fce9a-0x1]='occupied');

}
}_0x13fb64['posTmp']['x']!=_0x49c42a&&(this['movement']=!0x0);

}
}['bind'](this));
this['reqForMoveSfx']&&(ig['soundHandler']['sfxPlayer']['play']('move'),this['reqForMoveSfx']=!0x1);

},'moveDown':function(){
for(var _0x8f9f84=this['grid']['pos']['x']+0x14;
_0x8f9f84<=this['grid']['pos']['x']+0x14+0x1fe;
_0x8f9f84+=0xaa)for(var _0x19b2be=['free','free','free','free'],_0x5da022=this['grid']['pos']['y']+0x14+0x1fe;
0x0<=_0x5da022;
_0x5da022-=0xaa)this['square']['forEach'](function(_0x588844){
if(_0x588844['posTmp']['x']==_0x8f9f84&&_0x588844['posTmp']['y']==_0x5da022){
var _0x34b3fd=-0x1==_0x19b2be['lastIndexOf']('occupied')?_0x19b2be['lastIndexOf']('free'):_0x19b2be['lastIndexOf']('occupied'),_0x533871=_0x588844['posTmp']['y'];
if(_0x34b3fd==_0x19b2be['lastIndexOf']('free'))_0x588844['posTmp']['y']!=this['grid']['pos']['y']+0x14+0xaa*_0x34b3fd&&(this['reqForMoveSfx']=!0x0),_0x588844['posTmp']['y']=this['grid']['pos']['y']+0x14+0xaa*_0x34b3fd,_0x588844['tweenY'](_0x34b3fd),_0x19b2be[_0x34b3fd]='occupied';
else{
if(_0x34b3fd==_0x19b2be['lastIndexOf']('occupied')){
var _0xaaafea=this['square']['find'](function(_0x1d94c6){
return _0x1d94c6['posTmp']['y']==this['grid']['pos']['y']+0x14+0xaa*_0x34b3fd&&_0x1d94c6['posTmp']['x']==_0x8f9f84;

}['bind'](this));
_0xaaafea&&_0xaaafea['value']==_0x588844['value']?(_0x588844['posTmp']['y']!=this['grid']['pos']['y']+0x14+0xaa*_0x34b3fd&&(this['reqForMoveSfx']=!0x0),_0x588844['posTmp']['y']=this['grid']['pos']['y']+0x14+0xaa*_0x34b3fd,_0x588844['tweenY'](_0x34b3fd),_0x19b2be[_0x34b3fd]='blocked'):(_0x588844['posTmp']['y']!=this['grid']['pos']['y']+0x14+0xaa*(_0x34b3fd-0x1)&&(this['reqForMoveSfx']=!0x0),_0x588844['posTmp']['y']=this['grid']['pos']['y']+0x14+0xaa*(_0x34b3fd-0x1),_0x588844['tweenY'](_0x34b3fd-0x1),_0x19b2be[_0x34b3fd]='blocked',_0x19b2be[_0x34b3fd-0x1]='occupied');

}
}_0x588844['posTmp']['y']!=_0x533871&&(this['movement']=!0x0);

}
}['bind'](this));
this['reqForMoveSfx']&&(ig['soundHandler']['sfxPlayer']['play']('move'),this['reqForMoveSfx']=!0x1);

},'moveUp':function(){
for(var _0x216c60=this['grid']['pos']['x']+0x14;
_0x216c60<=this['grid']['pos']['x']+0x14+0x1fe;
_0x216c60+=0xaa)for(var _0x2167f0=['free','free','free','free'],_0x271192=this['grid']['pos']['y']+0x14;
_0x271192<=this['grid']['pos']['y']+0x14+0x1fe;
_0x271192+=0xaa)this['square']['forEach'](function(_0x5b12fa){
if(_0x5b12fa['posTmp']['x']==_0x216c60&&_0x5b12fa['posTmp']['y']==_0x271192){
var _0x30f892=-0x1==_0x2167f0['indexOf']('occupied')?_0x2167f0['indexOf']('free'):_0x2167f0['indexOf']('occupied'),_0x592d23=_0x5b12fa['posTmp']['y'];
if(_0x30f892==_0x2167f0['indexOf']('free'))_0x5b12fa['posTmp']['y']!=this['grid']['pos']['y']+0x14+0xaa*_0x30f892&&(this['reqForMoveSfx']=!0x0),_0x5b12fa['posTmp']['y']=this['grid']['pos']['y']+0x14+0xaa*_0x30f892,_0x5b12fa['tweenY'](_0x30f892),_0x2167f0[_0x30f892]='occupied';
else{
if(_0x30f892==_0x2167f0['indexOf']('occupied')){
var _0x1556dd=this['square']['find'](function(_0x4bb620){
return _0x4bb620['posTmp']['y']==this['grid']['pos']['y']+0x14+0xaa*_0x30f892&&_0x4bb620['posTmp']['x']==_0x216c60;

}['bind'](this));
_0x1556dd&&_0x1556dd['value']==_0x5b12fa['value']?(_0x5b12fa['posTmp']['y']!=this['grid']['pos']['y']+0x14+0xaa*_0x30f892&&(this['reqForMoveSfx']=!0x0),_0x5b12fa['posTmp']['y']=this['grid']['pos']['y']+0x14+0xaa*_0x30f892,_0x5b12fa['tweenY'](_0x30f892),_0x2167f0[_0x30f892]='blocked'):(_0x5b12fa['posTmp']['y']!=this['grid']['pos']['y']+0x14+0xaa*(_0x30f892+0x1)&&(this['reqForMoveSfx']=!0x0),_0x5b12fa['posTmp']['y']=this['grid']['pos']['y']+0x14+0xaa*(_0x30f892+0x1),_0x5b12fa['tweenY'](_0x30f892+0x1),_0x2167f0[_0x30f892]='blocked',_0x2167f0[_0x30f892+0x1]='occupied');

}
}_0x5b12fa['posTmp']['y']!=_0x592d23&&(this['movement']=!0x0);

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
var _0x59de5e=ig['system']['context'];
_0x59de5e['save'](),_0x59de5e['fillStyle']='#FAFBDE',this['bgImage']['draw'](ig['system']['width']/0x2-this['bgImage']['width']/0x2,ig['system']['height']/0x2-this['bgImage']['height']/0x2),_0x59de5e['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']/0x2-this['bgImage']['height']/0x2+0xa),_0x59de5e['fillRect'](0x0,ig['system']['height']/0x2+this['bgImage']['height']/0x2,ig['system']['width'],ig['system']['height']/0x2-this['bgImage']['height']/0x2),this['bgImage']['draw'](ig['system']['width']/0x2-this['bgImage']['width'],ig['system']['height']/0x2-this['bgImage']['height']/0x2),this['bgImage']['draw'](ig['system']['width']/0x2+this['bgImage']['width']/0x2,ig['system']['height']/0x2-this['bgImage']['height']/0x2),this['scoreImage']['draw'](0x14,0xa),1.43>window['innerWidth']/window['innerHeight']?this['bestImage']['draw'](0x14+this['scoreImage']['width']+0x32,0xd):this['bestImage']['draw'](0x14,0xa+this['scoreImage']['height']+0x32),_0x59de5e['globalAlpha']=this['alpha'],_0x59de5e['fillStyle']='#76321B',_0x59de5e['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x59de5e['globalAlpha']=0x1,_0x59de5e['font']='bold\x2035px\x20bahnschrift',_0x59de5e['textAlign']='center',_0x59de5e['fillText'](this['score'],0x14+this['scoreImage']['width']/0x2,0xa+1.5*this['scoreImage']['height']),1.43>window['innerWidth']/window['innerHeight']?_0x59de5e['fillText'](this['best'],0x14+this['bestImage']['width']+0x32+this['bestImage']['width']/0x2,0xa+1.5*this['scoreImage']['height']):_0x59de5e['fillText'](this['best'],0x14+this['bestImage']['width']/0x2,0x2*this['scoreImage']['height']+0x5a),this['isStart']||(_0x59de5e['font']='bold\x20'+this['sizeTxt']+'px\x20bahnschrift',_0x59de5e['fillText'](_STRINGS['Game']['Tutorial'],ig['system']['width']/0x2,this['grid']['pos']['y']+this['grid']['size']['y']+0x32-ig['game']['screen']['y'])),_0x59de5e['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-resume')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityButtonResume=EntityButton['extend']({
'btnImage':new ig['Image']('media/graphics/sprites/btn-resume.png'),'isClick':!0x1,'init':function(_0x168db2,_0xeb8b36,_0x8893b8){
_0x8893b8=_0x8893b8||{

},_0x8893b8['btnImage']=this['btnImage'],this['parent'](_0x168db2,_0xeb8b36,_0x8893b8);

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
'zIndex':0x4b0,'isOn':!0x0,'alpha':0x0,'tweenY':0x0,'isOn':!0x0,'gravityFactor':0x0,'musicImage':new ig['Image']('media/graphics/sprites/icon-music.png'),'sfxImage':new ig['Image']('media/graphics/sprites/icon-sound.png'),'panelImage':new ig['Image']('media/graphics/sprites/paused-popup.png'),'init':function(_0x3f6623,_0x101e29,_0x58b50f){
this['parent'](_0x3f6623,_0x101e29,_0x58b50f),this['best']=ig['game']['load']('score'),this['size']={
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
var _0x280ed7=ig['system']['context'];
_0x280ed7['save'](),_0x280ed7['fillStyle']='black',_0x280ed7['globalAlpha']=this['alpha'],_0x280ed7['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x280ed7['globalAlpha']=0x1,this['panelImage']['draw'](ig['system']['width']/0x2-this['size']['x']/0x2,ig['system']['height']/0x2-this['size']['y']/0x2+this['tweenY']),_0x280ed7['fillStyle']='black',_0x280ed7['font']='bold\x2080px\x20bahnschrift',_0x280ed7['textAlign']='center',this['musicImage']['draw'](ig['system']['width']/0x2-this['size']['x']/0x2+1.5*this['musicImage']['width'],ig['system']['height']/0x2-1.4*this['musicImage']['height']+this['tweenY']),this['sfxImage']['draw'](ig['system']['width']/0x2-this['size']['x']/0x2+1.5*this['sfxImage']['width'],ig['system']['height']/0x2+this['tweenY']),_0x280ed7['restore']();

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
'name':'merge-alphabet','version':'1.0.0','frameworkVersion':'1.1.2','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['loadAudio'](),ig['sizeHandler']['resize']();
var _0x12c941=ig['game']['load']('music');
if(!_0x12c941)ig['soundHandler']['muteBGM']();
var _0x20f2cb=ig['game']['load']('sound');
if(!_0x20f2cb)ig['soundHandler']['muteSFX']();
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
var _0x46fdc5=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x46fdc5,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x46fdc5);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x4410c8){
console['log'](_0x4410c8);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats'](),this['director']=new ig['Director'](this,[LevelOpening,LevelMain]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x1d377b){
console['log'](_0x1d377b),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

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

},'showOverlay':function(_0xa52876){
for(i=0x0;
i<_0xa52876['length'];
i++){
if($('#'+_0xa52876[i]))$('#'+_0xa52876[i])['show']();
if(document['getElementById'](_0xa52876[i]))document['getElementById'](_0xa52876[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x40dbf7){
for(i=0x0;
i<_0x40dbf7['length'];
i++){
if($('#'+_0x40dbf7[i]))$('#'+_0x40dbf7[i])['hide']();
if(document['getElementById'](_0x40dbf7[i]))document['getElementById'](_0x40dbf7[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x37071c=0x0;
_0x37071c<this['entities']['length'];
_0x37071c++){
this['entities'][_0x37071c]['ignorePause']&&this['entities'][_0x37071c]['update']();

}
},'checkWhilePaused':function(){
var _0x28afde={

};
for(var _0x13a56e=0x0;
_0x13a56e<this['entities']['length'];
_0x13a56e++){
var _0xd52d3c=this['entities'][_0x13a56e];
if(_0xd52d3c['ignorePause']){
if(_0xd52d3c['type']==ig['Entity']['TYPE']['NONE']&&_0xd52d3c['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0xd52d3c['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x5cb3a6={

},_0x14f8b4=Math['floor'](_0xd52d3c['pos']['x']/this['cellSize']),_0x4d360d=Math['floor'](_0xd52d3c['pos']['y']/this['cellSize']),_0x189698=Math['floor']((_0xd52d3c['pos']['x']+_0xd52d3c['size']['x'])/this['cellSize'])+0x1,_0x540ad7=Math['floor']((_0xd52d3c['pos']['y']+_0xd52d3c['size']['y'])/this['cellSize'])+0x1;
for(var _0x58f049=_0x14f8b4;
_0x58f049<_0x189698;
_0x58f049++){
for(var _0xcf925e=_0x4d360d;
_0xcf925e<_0x540ad7;
_0xcf925e++){
if(!_0x28afde[_0x58f049])_0x28afde[_0x58f049]={

},_0x28afde[_0x58f049][_0xcf925e]=[_0xd52d3c];
else{
if(!_0x28afde[_0x58f049][_0xcf925e])_0x28afde[_0x58f049][_0xcf925e]=[_0xd52d3c];
else{
var _0x30611c=_0x28afde[_0x58f049][_0xcf925e];
for(var _0x3c7509=0x0;
_0x3c7509<_0x30611c['length'];
_0x3c7509++){
_0xd52d3c['touches'](_0x30611c[_0x3c7509])&&!_0x5cb3a6[_0x30611c[_0x3c7509]['id']]&&(_0x5cb3a6[_0x30611c[_0x3c7509]['id']]=!![],ig['Entity']['checkPair'](_0xd52d3c,_0x30611c[_0x3c7509]));

}_0x30611c['push'](_0xd52d3c);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#'+_['___']+_['___']+_['___']+_['___']+_['___']+_['___']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['$__']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x284b6d,_0x47ef85,_0xefd7f7){
var _0x2721b4=_0x284b6d['canvas'];
_0x284b6d['clearRect'](0x0,0x0,_0x47ef85,_0xefd7f7),_0x2721b4['style']['display']='none',_0x2721b4['offsetHeight'],_0x2721b4['style']['display']='inherit';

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
},'debugCL':function(_0x5bfe28){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x5bfe28)):(this['debug']['length']<0x32?this['debug']['push'](_0x5bfe28):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x5bfe28)),this['debugLine']++),console['log'](_0x5bfe28);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'drawVersion':function(){
if(typeof _SETTINGS['Versioning']!=='undefined'&&_SETTINGS['Versioning']!==null){
if(_SETTINGS['Versioning']['DrawVersion']){
var _0x2bf9b5=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x2bf9b5['save'](),_0x2bf9b5['textBaseline']='bottom',_0x2bf9b5['textAlign']='left',_0x2bf9b5['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x2bf9b5['fillStyle']=fillStyle||'#ffffff',_0x2bf9b5['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x2bf9b5['restore']();

}
}
}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x1cba6b=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x1cba6b,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x1cba6b,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
