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
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','Score':'Score','Time':'Time','HowToPlay':'HOW\x20TO\x20PLAY','Tutorial11':'Drag\x20the\x20paddle','Tutorial12':'to\x20hit\x20the\x20ball','Tutorial21':'Hit\x20slowly\x20or\x20quickly','Tutorial22':'to\x20control\x20ball\x20speed','Tutorial31':'To\x20get\x20more\x20spin,','Tutorial32':'drag\x20the\x20paddle\x20sideways','Tutorial33':'after\x20hitting\x20the\x20ball'
},'Results':{
'Title':'High\x20score'
}
};
var CONSTS={
'table':{
'posX':0x0,'posY':0x0,'width':0x0,'height':0x0,'singleSide':0x1e,'serviceArea':0x0,'serviceAreaTop':0x0,'serviceAreaBottom':0x0,'shortLine':0x14,'lineWidthRect':0xa,'straightLineWidth':0x5,'widthNet':0xa,'colorLine':'#ffffff','colorTable':'#4a73b5'
},'ball':{
'defaultScale':0.9,'minScale':0.7,'maxScale':1.25,'maxVelX':0x7d0,'maxVelY':0x7d0,'spin':3.5
}
};
var _SETTINGS={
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
'Enabled':!0x0
}
};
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
var _0x51f8fe=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x4247cb=_0x51f8fe['MobileAdInGamePreroll'],_0x31c131=_0x4247cb+_0x51f8fe['MobileAdInGamePreroll2'],_0x51f8fe=_0x31c131+_0x51f8fe['MobileAdInGamePreroll3'],_0x53b90c=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x53b90c);
_0x53b90c<=_0x4247cb?this['selectedOverlayName']='MobileAdInGamePreroll':_0x53b90c<=_0x31c131?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x53b90c<=_0x51f8fe&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']);
this['overlay']=$('#'+this['selectedOverlayName']);
this['box']=$('#'+this['selectedOverlayName']+'-Box');
this['game']=$('#game');
this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
};
this['box']['width'](this['ad_width']);
this['box']['height'](this['ad_height']);
this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2);
this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2);
this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x28cab9){
var _0x99d571=_0x28cab9,_0x1219b4=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x99d571+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x99d571--;
0x0>_0x99d571&&(clearInterval(_0x1219b4),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x132190=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x43671c=_0x132190['MobileAdInGameHeader'],_0x56759c=_0x43671c+_0x132190['MobileAdInGameHeader2'],_0x132190=_0x56759c+_0x132190['MobileAdInGameHeader3'],_0x34a442=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x34a442);
_0x34a442<=_0x43671c?this['selectedOverlayName']='MobileAdInGameHeader':_0x34a442<=_0x56759c?this['selectedOverlayName']='MobileAdInGameHeader2':_0x34a442<=_0x132190&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x4aea26){
var _0x214c07=setInterval(function(){
_0x4aea26--;
0x0>_0x4aea26&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x214c07));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x27054f=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x31cadd=_0x27054f['MobileAdInGameFooter'],_0x54a2ae=_0x31cadd+_0x27054f['MobileAdInGameFooter2'],_0x27054f=_0x54a2ae+_0x27054f['MobileAdInGameFooter3'],_0x4b6984=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4b6984);
_0x4b6984<=_0x31cadd?this['selectedOverlayName']='MobileAdInGameFooter':_0x4b6984<=_0x54a2ae?this['selectedOverlayName']='MobileAdInGameFooter2':_0x4b6984<=_0x27054f&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x36a205){
var _0x739b1b=setInterval(function(){
_0x36a205--;
0x0>_0x36a205&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x739b1b));

},0x3e8);

}
};
var MobileAdInGameEnd={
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
var _0x39aa5a=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x22c755=_0x39aa5a['MobileAdInGameEnd'],_0x22dd73=_0x22c755+_0x39aa5a['MobileAdInGameEnd2'],_0x39aa5a=_0x22dd73+_0x39aa5a['MobileAdInGameEnd3'],_0x5c11e5=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x5c11e5);
_0x5c11e5<=_0x22c755?this['selectedOverlayName']='MobileAdInGameEnd':_0x5c11e5<=_0x22dd73?this['selectedOverlayName']='MobileAdInGameEnd2':_0x5c11e5<=_0x39aa5a&&(this['selectedOverlayName']='MobileAdInGameEnd3');
console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']);
this['overlay']=$('#'+this['selectedOverlayName']);
this['box']=$('#'+this['selectedOverlayName']+'-Box');
this['game']=$('#game');
this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
};
this['box']['width'](this['ad_width']);
this['box']['height'](this['ad_height']);
this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2);
this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2);
this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x2a0807){
var _0x4b75ab=_0x2a0807,_0x353c35=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x4b75ab+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x4b75ab--;
0x0>_0x4b75ab&&(clearInterval(_0x353c35),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x3223d4,_0x4e56a1){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x3223d4['document']?_0x4e56a1(_0x3223d4,!0x0):function(_0x3180f0){
if(!_0x3180f0['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x4e56a1(_0x3180f0);

}:_0x4e56a1(_0x3223d4);

}('undefined'!=typeof window?window:this,function(_0x936036,_0x4104c1){
function _0x2f08d1(_0x490192,_0x44b639){
_0x44b639=_0x44b639||_0x5b44cf;
var _0x52a94a=_0x44b639['createElement']('script');
_0x52a94a['text']=_0x490192;
_0x44b639['head']['appendChild'](_0x52a94a)['parentNode']['removeChild'](_0x52a94a);

}function _0x4b56f0(_0x10167c){
var _0x2126d0=!!_0x10167c&&'length'in _0x10167c&&_0x10167c['length'],_0x3b261c=_0x511a65['type'](_0x10167c);
return'function'!==_0x3b261c&&!_0x511a65['isWindow'](_0x10167c)&&('array'===_0x3b261c||0x0===_0x2126d0||'number'==typeof _0x2126d0&&0x0<_0x2126d0&&_0x2126d0-0x1 in _0x10167c);

}function _0x9a546(_0x2497e4,_0x43c783){
return _0x2497e4['nodeName']&&_0x2497e4['nodeName']['toLowerCase']()===_0x43c783['toLowerCase']();

}function _0x1bd910(_0x12aa0f,_0x174890,_0x13d1a9){
return _0x511a65['isFunction'](_0x174890)?_0x511a65['grep'](_0x12aa0f,function(_0x215ad3,_0x1ef960){
return!!_0x174890['call'](_0x215ad3,_0x1ef960,_0x215ad3)!==_0x13d1a9;

}):_0x174890['nodeType']?_0x511a65['grep'](_0x12aa0f,function(_0x1f8b8a){
return _0x1f8b8a===_0x174890!==_0x13d1a9;

}):'string'!=typeof _0x174890?_0x511a65['grep'](_0x12aa0f,function(_0x1ca322){
return-0x1<_0x42b69c['call'](_0x174890,_0x1ca322)!==_0x13d1a9;

}):_0x5e3fd6['test'](_0x174890)?_0x511a65['filter'](_0x174890,_0x12aa0f,_0x13d1a9):(_0x174890=_0x511a65['filter'](_0x174890,_0x12aa0f),_0x511a65['grep'](_0x12aa0f,function(_0x2975d9){
return-0x1<_0x42b69c['call'](_0x174890,_0x2975d9)!==_0x13d1a9&&0x1===_0x2975d9['nodeType'];

}));

}function _0x2713f3(_0x16ba3c,_0x95315d){
for(;
(_0x16ba3c=_0x16ba3c[_0x95315d])&&0x1!==_0x16ba3c['nodeType'];
);
return _0x16ba3c;

}function _0x5ad4d0(_0x3c0e42){
return _0x3c0e42;

}function _0x2e1958(_0x3aab9e){
throw _0x3aab9e;

}function _0x498836(_0x909a5d,_0xef6185,_0x48f5b1,_0x1212a1){
var _0x38953c;
try{
_0x909a5d&&_0x511a65['isFunction'](_0x38953c=_0x909a5d['promise'])?_0x38953c['call'](_0x909a5d)['done'](_0xef6185)['fail'](_0x48f5b1):_0x909a5d&&_0x511a65['isFunction'](_0x38953c=_0x909a5d['then'])?_0x38953c['call'](_0x909a5d,_0xef6185,_0x48f5b1):_0xef6185['apply'](void 0x0,[_0x909a5d]['slice'](_0x1212a1));

}catch(_0x2295cc){
_0x48f5b1['apply'](void 0x0,[_0x2295cc]);

}
}function _0x2717b7(){
_0x5b44cf['removeEventListener']('DOMContentLoaded',_0x2717b7);
_0x936036['removeEventListener']('load',_0x2717b7);
_0x511a65['ready']();

}function _0x586b81(){
this['expando']=_0x511a65['expando']+_0x586b81['uid']++;

}function _0x3616b6(_0x16134b,_0x3e99a5,_0x26ba92){
var _0x341880;
if(void 0x0===_0x26ba92&&0x1===_0x16134b['nodeType'])if(_0x341880='data-'+_0x3e99a5['replace'](_0x7aae6a,'-$&')['toLowerCase'](),_0x26ba92=_0x16134b['getAttribute'](_0x341880),'string'==typeof _0x26ba92){
try{
_0x26ba92='true'===_0x26ba92||'false'!==_0x26ba92&&('null'===_0x26ba92?null:_0x26ba92===+_0x26ba92+''?+_0x26ba92:_0x18bb7b['test'](_0x26ba92)?JSON['parse'](_0x26ba92):_0x26ba92);

}catch(_0x1e4335){

}_0xa09964['set'](_0x16134b,_0x3e99a5,_0x26ba92);

}else _0x26ba92=void 0x0;
return _0x26ba92;

}function _0x33f292(_0x3e05da,_0xc8e80e,_0x3d713d,_0xe79d8b){
var _0x44cda5,_0x32dc1e=0x1,_0x100593=0x14,_0x1c2bf3=_0xe79d8b?function(){
return _0xe79d8b['cur']();

}:function(){
return _0x511a65['css'](_0x3e05da,_0xc8e80e,'');

},_0x30aa12=_0x1c2bf3(),_0x338a30=_0x3d713d&&_0x3d713d[0x3]||(_0x511a65['cssNumber'][_0xc8e80e]?'':'px'),_0x4676cc=(_0x511a65['cssNumber'][_0xc8e80e]||'px'!==_0x338a30&&+_0x30aa12)&&_0x3f9de4['exec'](_0x511a65['css'](_0x3e05da,_0xc8e80e));
if(_0x4676cc&&_0x4676cc[0x3]!==_0x338a30){
_0x338a30=_0x338a30||_0x4676cc[0x3];
_0x3d713d=_0x3d713d||[];
_0x4676cc=+_0x30aa12||0x1;
do _0x32dc1e=_0x32dc1e||'.5',_0x4676cc/=_0x32dc1e,_0x511a65['style'](_0x3e05da,_0xc8e80e,_0x4676cc+_0x338a30);
while(_0x32dc1e!==(_0x32dc1e=_0x1c2bf3()/_0x30aa12)&&0x1!==_0x32dc1e&&--_0x100593);

}return _0x3d713d&&(_0x4676cc=+_0x4676cc||+_0x30aa12||0x0,_0x44cda5=_0x3d713d[0x1]?_0x4676cc+(_0x3d713d[0x1]+0x1)*_0x3d713d[0x2]:+_0x3d713d[0x2],_0xe79d8b&&(_0xe79d8b['unit']=_0x338a30,_0xe79d8b['start']=_0x4676cc,_0xe79d8b['end']=_0x44cda5)),_0x44cda5;

}function _0x2f2552(_0x31f183,_0x13e1bd){
for(var _0x3e0d8b,_0x8cc3de,_0x32cde7=[],_0x216350=0x0,_0x40ca43=_0x31f183['length'];
_0x216350<_0x40ca43;
_0x216350++)if(_0x8cc3de=_0x31f183[_0x216350],_0x8cc3de['style'])if(_0x3e0d8b=_0x8cc3de['style']['display'],_0x13e1bd){
if('none'===_0x3e0d8b&&(_0x32cde7[_0x216350]=_0xbf178a['get'](_0x8cc3de,'display')||null,_0x32cde7[_0x216350]||(_0x8cc3de['style']['display']='')),''===_0x8cc3de['style']['display']&&_0x289368(_0x8cc3de)){
_0x3e0d8b=_0x32cde7;
var _0x291871=_0x216350,_0x24cfd4,_0x52c8c1=void 0x0;
_0x24cfd4=_0x8cc3de['ownerDocument'];
var _0x5dfdf7=_0x8cc3de['nodeName'];
_0x24cfd4=(_0x8cc3de=_0x2d3caa[_0x5dfdf7])?_0x8cc3de:(_0x52c8c1=_0x24cfd4['body']['appendChild'](_0x24cfd4['createElement'](_0x5dfdf7)),_0x8cc3de=_0x511a65['css'](_0x52c8c1,'display'),_0x52c8c1['parentNode']['removeChild'](_0x52c8c1),'none'===_0x8cc3de&&(_0x8cc3de='block'),_0x2d3caa[_0x5dfdf7]=_0x8cc3de,_0x8cc3de);
_0x3e0d8b[_0x291871]=_0x24cfd4;

}
}else'none'!==_0x3e0d8b&&(_0x32cde7[_0x216350]='none',_0xbf178a['set'](_0x8cc3de,'display',_0x3e0d8b));
for(_0x216350=0x0;
_0x216350<_0x40ca43;
_0x216350++)null!=_0x32cde7[_0x216350]&&(_0x31f183[_0x216350]['style']['display']=_0x32cde7[_0x216350]);
return _0x31f183;

}function _0x87f7fe(_0x17d15b,_0x3fe3ed){
var _0x3b2a26;
return _0x3b2a26='undefined'!=typeof _0x17d15b['getElementsByTagName']?_0x17d15b['getElementsByTagName'](_0x3fe3ed||'*'):'undefined'!=typeof _0x17d15b['querySelectorAll']?_0x17d15b['querySelectorAll'](_0x3fe3ed||'*'):[],void 0x0===_0x3fe3ed||_0x3fe3ed&&_0x9a546(_0x17d15b,_0x3fe3ed)?_0x511a65['merge']([_0x17d15b],_0x3b2a26):_0x3b2a26;

}function _0x3fa9f5(_0x36260b,_0x21ff46){
for(var _0x51a611=0x0,_0xd50424=_0x36260b['length'];
_0x51a611<_0xd50424;
_0x51a611++)_0xbf178a['set'](_0x36260b[_0x51a611],'globalEval',!_0x21ff46||_0xbf178a['get'](_0x21ff46[_0x51a611],'globalEval'));

}function _0x309a7b(_0x256bda,_0x4e0ce9,_0x2b8976,_0x5e2844,_0x1ae51d){
for(var _0x3dbe6e,_0x33adfd,_0x1816a2,_0x9f4887,_0xb040cb=_0x4e0ce9['createDocumentFragment'](),_0x395e8e=[],_0x1c61be=0x0,_0x4b1ab8=_0x256bda['length'];
_0x1c61be<_0x4b1ab8;
_0x1c61be++)if(_0x3dbe6e=_0x256bda[_0x1c61be],_0x3dbe6e||0x0===_0x3dbe6e)if('object'===_0x511a65['type'](_0x3dbe6e))_0x511a65['merge'](_0x395e8e,_0x3dbe6e['nodeType']?[_0x3dbe6e]:_0x3dbe6e);
else if(_0x49b9fe['test'](_0x3dbe6e)){
_0x33adfd=_0x33adfd||_0xb040cb['appendChild'](_0x4e0ce9['createElement']('div'));
_0x1816a2=(_0x38d885['exec'](_0x3dbe6e)||['',''])[0x1]['toLowerCase']();
_0x1816a2=_0x5b1d70[_0x1816a2]||_0x5b1d70['_default'];
_0x33adfd['innerHTML']=_0x1816a2[0x1]+_0x511a65['htmlPrefilter'](_0x3dbe6e)+_0x1816a2[0x2];
for(_0x1816a2=_0x1816a2[0x0];
_0x1816a2--;
)_0x33adfd=_0x33adfd['lastChild'];
_0x511a65['merge'](_0x395e8e,_0x33adfd['childNodes']);
_0x33adfd=_0xb040cb['firstChild'];
_0x33adfd['textContent']='';

}else _0x395e8e['push'](_0x4e0ce9['createTextNode'](_0x3dbe6e));
_0xb040cb['textContent']='';
for(_0x1c61be=0x0;
_0x3dbe6e=_0x395e8e[_0x1c61be++];
)if(_0x5e2844&&-0x1<_0x511a65['inArray'](_0x3dbe6e,_0x5e2844))_0x1ae51d&&_0x1ae51d['push'](_0x3dbe6e);
else if(_0x9f4887=_0x511a65['contains'](_0x3dbe6e['ownerDocument'],_0x3dbe6e),_0x33adfd=_0x87f7fe(_0xb040cb['appendChild'](_0x3dbe6e),'script'),_0x9f4887&&_0x3fa9f5(_0x33adfd),_0x2b8976)for(_0x1816a2=0x0;
_0x3dbe6e=_0x33adfd[_0x1816a2++];
)_0x42f731['test'](_0x3dbe6e['type']||'')&&_0x2b8976['push'](_0x3dbe6e);
return _0xb040cb;

}function _0xe1ffb0(){
return!0x0;

}function _0x1eaceb(){
return!0x1;

}function _0x640536(){
try{
return _0x5b44cf['activeElement'];

}catch(_0xb39a54){

}
}function _0x220878(_0x1a5acd,_0x537bda,_0x1e6377,_0x1b8a3f,_0x4cbb0a,_0xc6e4e3){
var _0xa2f160,_0x2469ed;
if('object'==typeof _0x537bda){
'string'!=typeof _0x1e6377&&(_0x1b8a3f=_0x1b8a3f||_0x1e6377,_0x1e6377=void 0x0);
for(_0x2469ed in _0x537bda)_0x220878(_0x1a5acd,_0x2469ed,_0x1e6377,_0x1b8a3f,_0x537bda[_0x2469ed],_0xc6e4e3);
return _0x1a5acd;

}if(null==_0x1b8a3f&&null==_0x4cbb0a?(_0x4cbb0a=_0x1e6377,_0x1b8a3f=_0x1e6377=void 0x0):null==_0x4cbb0a&&('string'==typeof _0x1e6377?(_0x4cbb0a=_0x1b8a3f,_0x1b8a3f=void 0x0):(_0x4cbb0a=_0x1b8a3f,_0x1b8a3f=_0x1e6377,_0x1e6377=void 0x0)),!0x1===_0x4cbb0a)_0x4cbb0a=_0x1eaceb;
else if(!_0x4cbb0a)return _0x1a5acd;
return 0x1===_0xc6e4e3&&(_0xa2f160=_0x4cbb0a,_0x4cbb0a=function(_0x8f2a62){
return _0x511a65()['off'](_0x8f2a62),_0xa2f160['apply'](this,arguments);

},_0x4cbb0a['guid']=_0xa2f160['guid']||(_0xa2f160['guid']=_0x511a65['guid']++)),_0x1a5acd['each'](function(){
_0x511a65['event']['add'](this,_0x537bda,_0x4cbb0a,_0x1b8a3f,_0x1e6377);

});

}function _0x557061(_0x34d3ad,_0x2ab7b7){
return _0x9a546(_0x34d3ad,'table')&&_0x9a546(0xb!==_0x2ab7b7['nodeType']?_0x2ab7b7:_0x2ab7b7['firstChild'],'tr')?_0x511a65('>tbody',_0x34d3ad)[0x0]||_0x34d3ad:_0x34d3ad;

}function _0x28718a(_0x129fb1){
return _0x129fb1['type']=(null!==_0x129fb1['getAttribute']('type'))+'/'+_0x129fb1['type'],_0x129fb1;

}function _0x3a95fd(_0x4ed1f8){
var _0x96b077=_0xb14c1e['exec'](_0x4ed1f8['type']);
return _0x96b077?_0x4ed1f8['type']=_0x96b077[0x1]:_0x4ed1f8['removeAttribute']('type'),_0x4ed1f8;

}function _0x4d9ee9(_0x47ae29,_0x8a5af4){
var _0x23170c,_0x355039,_0x429e4d,_0x58b4f3,_0x5d70e3,_0x5140f5;
if(0x1===_0x8a5af4['nodeType']){
if(_0xbf178a['hasData'](_0x47ae29)&&(_0x23170c=_0xbf178a['access'](_0x47ae29),_0x355039=_0xbf178a['set'](_0x8a5af4,_0x23170c),_0x5140f5=_0x23170c['events']))for(_0x429e4d in(delete _0x355039['handle'],_0x355039['events']={

},_0x5140f5)){
_0x23170c=0x0;
for(_0x355039=_0x5140f5[_0x429e4d]['length'];
_0x23170c<_0x355039;
_0x23170c++)_0x511a65['event']['add'](_0x8a5af4,_0x429e4d,_0x5140f5[_0x429e4d][_0x23170c]);

}_0xa09964['hasData'](_0x47ae29)&&(_0x58b4f3=_0xa09964['access'](_0x47ae29),_0x5d70e3=_0x511a65['extend']({

},_0x58b4f3),_0xa09964['set'](_0x8a5af4,_0x5d70e3));

}
}function _0x2e24ad(_0x11be4e,_0x555bdd,_0x3b71f9,_0x3874ef){
_0x555bdd=_0xbcb57['apply']([],_0x555bdd);
var _0x49ba00,_0x4dfc95,_0x25a06f,_0x1f9a9e,_0x1bc619=0x0,_0x3ef0d1=_0x11be4e['length'],_0x440891=_0x3ef0d1-0x1,_0x27c943=_0x555bdd[0x0],_0x408a10=_0x511a65['isFunction'](_0x27c943);
if(_0x408a10||0x1<_0x3ef0d1&&'string'==typeof _0x27c943&&!_0xfbc354['checkClone']&&_0xb463a0['test'](_0x27c943))return _0x11be4e['each'](function(_0x70950b){
var _0x4fe709=_0x11be4e['eq'](_0x70950b);
_0x408a10&&(_0x555bdd[0x0]=_0x27c943['call'](this,_0x70950b,_0x4fe709['html']()));
_0x2e24ad(_0x4fe709,_0x555bdd,_0x3b71f9,_0x3874ef);

});
if(_0x3ef0d1&&(_0x49ba00=_0x309a7b(_0x555bdd,_0x11be4e[0x0]['ownerDocument'],!0x1,_0x11be4e,_0x3874ef),_0x4dfc95=_0x49ba00['firstChild'],0x1===_0x49ba00['childNodes']['length']&&(_0x49ba00=_0x4dfc95),_0x4dfc95||_0x3874ef)){
_0x4dfc95=_0x511a65['map'](_0x87f7fe(_0x49ba00,'script'),_0x28718a);
for(_0x25a06f=_0x4dfc95['length'];
_0x1bc619<_0x3ef0d1;
_0x1bc619++)_0x1f9a9e=_0x49ba00,_0x1bc619!==_0x440891&&(_0x1f9a9e=_0x511a65['clone'](_0x1f9a9e,!0x0,!0x0),_0x25a06f&&_0x511a65['merge'](_0x4dfc95,_0x87f7fe(_0x1f9a9e,'script'))),_0x3b71f9['call'](_0x11be4e[_0x1bc619],_0x1f9a9e,_0x1bc619);
if(_0x25a06f){
_0x49ba00=_0x4dfc95[_0x4dfc95['length']-0x1]['ownerDocument'];
_0x511a65['map'](_0x4dfc95,_0x3a95fd);
for(_0x1bc619=0x0;
_0x1bc619<_0x25a06f;
_0x1bc619++)_0x1f9a9e=_0x4dfc95[_0x1bc619],_0x42f731['test'](_0x1f9a9e['type']||'')&&!_0xbf178a['access'](_0x1f9a9e,'globalEval')&&_0x511a65['contains'](_0x49ba00,_0x1f9a9e)&&(_0x1f9a9e['src']?_0x511a65['_evalUrl']&&_0x511a65['_evalUrl'](_0x1f9a9e['src']):_0x2f08d1(_0x1f9a9e['textContent']['replace'](_0x75b847,''),_0x49ba00));

}
}return _0x11be4e;

}function _0x15a45b(_0x23684a,_0x2852c7,_0x5503eb){
for(var _0x5df6da=_0x2852c7?_0x511a65['filter'](_0x2852c7,_0x23684a):_0x23684a,_0x4253c6=0x0;
null!=(_0x2852c7=_0x5df6da[_0x4253c6]);
_0x4253c6++)_0x5503eb||0x1!==_0x2852c7['nodeType']||_0x511a65['cleanData'](_0x87f7fe(_0x2852c7)),_0x2852c7['parentNode']&&(_0x5503eb&&_0x511a65['contains'](_0x2852c7['ownerDocument'],_0x2852c7)&&_0x3fa9f5(_0x87f7fe(_0x2852c7,'script')),_0x2852c7['parentNode']['removeChild'](_0x2852c7));
return _0x23684a;

}function _0x1d8c3c(_0xeae307,_0x1a4d1c,_0x1d1ad9){
var _0x8e9b7c,_0x1f9b8a,_0x217352,_0x349190,_0x334166=_0xeae307['style'];
return _0x1d1ad9=_0x1d1ad9||_0x485897(_0xeae307),_0x1d1ad9&&(_0x349190=_0x1d1ad9['getPropertyValue'](_0x1a4d1c)||_0x1d1ad9[_0x1a4d1c],''!==_0x349190||_0x511a65['contains'](_0xeae307['ownerDocument'],_0xeae307)||(_0x349190=_0x511a65['style'](_0xeae307,_0x1a4d1c)),!_0xfbc354['pixelMarginRight']()&&_0x1038aa['test'](_0x349190)&&_0x3b9110['test'](_0x1a4d1c)&&(_0x8e9b7c=_0x334166['width'],_0x1f9b8a=_0x334166['minWidth'],_0x217352=_0x334166['maxWidth'],_0x334166['minWidth']=_0x334166['maxWidth']=_0x334166['width']=_0x349190,_0x349190=_0x1d1ad9['width'],_0x334166['width']=_0x8e9b7c,_0x334166['minWidth']=_0x1f9b8a,_0x334166['maxWidth']=_0x217352)),void 0x0!==_0x349190?_0x349190+'':_0x349190;

}function _0x382fb5(_0x106fe1,_0x384bb8){
return{
'get':function(){
return _0x106fe1()?void delete this['get']:(this['get']=_0x384bb8)['apply'](this,arguments);

}
};

}function _0x568125(_0x30a354){
var _0x1317d3=_0x511a65['cssProps'][_0x30a354];
if(!_0x1317d3){
var _0x1317d3=_0x511a65['cssProps'],_0x24b6e1;
_0x490fe6:if(_0x24b6e1=_0x30a354,!(_0x24b6e1 in _0x1d590e)){
for(var _0x1ff0d0=_0x24b6e1[0x0]['toUpperCase']()+_0x24b6e1['slice'](0x1),_0x5d48a9=_0x23335b['length'];
_0x5d48a9--;
)if(_0x24b6e1=_0x23335b[_0x5d48a9]+_0x1ff0d0,_0x24b6e1 in _0x1d590e)break _0x490fe6;
_0x24b6e1=void 0x0;

}_0x1317d3=_0x1317d3[_0x30a354]=_0x24b6e1||_0x30a354;

}return _0x1317d3;

}function _0x4f6bef(_0x41ee10,_0x50e233,_0xd2b291){
return(_0x41ee10=_0x3f9de4['exec'](_0x50e233))?Math['max'](0x0,_0x41ee10[0x2]-(_0xd2b291||0x0))+(_0x41ee10[0x3]||'px'):_0x50e233;

}function _0x5847a2(_0x273d66,_0x5760c0,_0x4a256f,_0x1a4604,_0xf4205){
var _0x5598ad=0x0;
for(_0x5760c0=_0x4a256f===(_0x1a4604?'border':'content')?0x4:'width'===_0x5760c0?0x1:0x0;
0x4>_0x5760c0;
_0x5760c0+=0x2)'margin'===_0x4a256f&&(_0x5598ad+=_0x511a65['css'](_0x273d66,_0x4a256f+_0x38a427[_0x5760c0],!0x0,_0xf4205)),_0x1a4604?('content'===_0x4a256f&&(_0x5598ad-=_0x511a65['css'](_0x273d66,'padding'+_0x38a427[_0x5760c0],!0x0,_0xf4205)),'margin'!==_0x4a256f&&(_0x5598ad-=_0x511a65['css'](_0x273d66,'border'+_0x38a427[_0x5760c0]+'Width',!0x0,_0xf4205))):(_0x5598ad+=_0x511a65['css'](_0x273d66,'padding'+_0x38a427[_0x5760c0],!0x0,_0xf4205),'padding'!==_0x4a256f&&(_0x5598ad+=_0x511a65['css'](_0x273d66,'border'+_0x38a427[_0x5760c0]+'Width',!0x0,_0xf4205)));
return _0x5598ad;

}function _0x65d2d9(_0x56479e,_0x43316c,_0x479d21){
var _0x363e48,_0x1d374d=_0x485897(_0x56479e),_0x20c58b=_0x1d8c3c(_0x56479e,_0x43316c,_0x1d374d),_0x4831f2='border-box'===_0x511a65['css'](_0x56479e,'boxSizing',!0x1,_0x1d374d);
return _0x1038aa['test'](_0x20c58b)?_0x20c58b:(_0x363e48=_0x4831f2&&(_0xfbc354['boxSizingReliable']()||_0x20c58b===_0x56479e['style'][_0x43316c]),'auto'===_0x20c58b&&(_0x20c58b=_0x56479e['offset'+_0x43316c[0x0]['toUpperCase']()+_0x43316c['slice'](0x1)]),_0x20c58b=parseFloat(_0x20c58b)||0x0,_0x20c58b+_0x5847a2(_0x56479e,_0x43316c,_0x479d21||(_0x4831f2?'border':'content'),_0x363e48,_0x1d374d)+'px');

}function _0x39d90c(_0x15dd92,_0xa98078,_0x189d22,_0x4fa379,_0x2bb5f9){
return new _0x39d90c['prototype']['init'](_0x15dd92,_0xa98078,_0x189d22,_0x4fa379,_0x2bb5f9);

}function _0x285b02(){
_0x37d365&&(!0x1===_0x5b44cf['hidden']&&_0x936036['requestAnimationFrame']?_0x936036['requestAnimationFrame'](_0x285b02):_0x936036['setTimeout'](_0x285b02,_0x511a65['fx']['interval']),_0x511a65['fx']['tick']());

}function _0x45de34(){
return _0x936036['setTimeout'](function(){
_0x355587=void 0x0;

}),_0x355587=_0x511a65['now']();

}function _0x306f41(_0x1b662d,_0xcfe6e8){
var _0x51db05,_0x249bb0=0x0,_0x203825={
'height':_0x1b662d
};
for(_0xcfe6e8=_0xcfe6e8?0x1:0x0;
0x4>_0x249bb0;
_0x249bb0+=0x2-_0xcfe6e8)_0x51db05=_0x38a427[_0x249bb0],_0x203825['margin'+_0x51db05]=_0x203825['padding'+_0x51db05]=_0x1b662d;
return _0xcfe6e8&&(_0x203825['opacity']=_0x203825['width']=_0x1b662d),_0x203825;

}function _0x1e4848(_0x2f91b8,_0x3b6514,_0x2cfbe2){
for(var _0x5e1944,_0x111e98=(_0x37a7e2['tweeners'][_0x3b6514]||[])['concat'](_0x37a7e2['tweeners']['*']),_0x3c5c6e=0x0,_0x32d7df=_0x111e98['length'];
_0x3c5c6e<_0x32d7df;
_0x3c5c6e++)if(_0x5e1944=_0x111e98[_0x3c5c6e]['call'](_0x2cfbe2,_0x3b6514,_0x2f91b8))return _0x5e1944;

}function _0x37a7e2(_0x4906ed,_0x53ced6,_0x17ae8b){
var _0x2aadee,_0x3d4657,_0x124c77=0x0,_0x2137ee=_0x37a7e2['prefilters']['length'],_0x3178b6=_0x511a65['Deferred']()['always'](function(){
delete _0x472dd0['elem'];

}),_0x472dd0=function(){
if(_0x3d4657)return!0x1;
for(var _0xd66307=_0x355587||_0x45de34(),_0xd66307=Math['max'](0x0,_0x39bd86['startTime']+_0x39bd86['duration']-_0xd66307),_0x552a07=0x1-(_0xd66307/_0x39bd86['duration']||0x0),_0x6c1066=0x0,_0x34c4e1=_0x39bd86['tweens']['length'];
_0x6c1066<_0x34c4e1;
_0x6c1066++)_0x39bd86['tweens'][_0x6c1066]['run'](_0x552a07);
return _0x3178b6['notifyWith'](_0x4906ed,[_0x39bd86,_0x552a07,_0xd66307]),0x1>_0x552a07&&_0x34c4e1?_0xd66307:(_0x34c4e1||_0x3178b6['notifyWith'](_0x4906ed,[_0x39bd86,0x1,0x0]),_0x3178b6['resolveWith'](_0x4906ed,[_0x39bd86]),!0x1);

},_0x39bd86=_0x3178b6['promise']({
'elem':_0x4906ed,'props':_0x511a65['extend']({

},_0x53ced6),'opts':_0x511a65['extend'](!0x0,{
'specialEasing':{

},'easing':_0x511a65['easing']['_default']
},_0x17ae8b),'originalProperties':_0x53ced6,'originalOptions':_0x17ae8b,'startTime':_0x355587||_0x45de34(),'duration':_0x17ae8b['duration'],'tweens':[],'createTween':function(_0x479588,_0x4e1e08){
var _0x5eb344=_0x511a65['Tween'](_0x4906ed,_0x39bd86['opts'],_0x479588,_0x4e1e08,_0x39bd86['opts']['specialEasing'][_0x479588]||_0x39bd86['opts']['easing']);
return _0x39bd86['tweens']['push'](_0x5eb344),_0x5eb344;

},'stop':function(_0x968864){
var _0x1a6af1=0x0,_0x3d27cb=_0x968864?_0x39bd86['tweens']['length']:0x0;
if(_0x3d4657)return this;
for(_0x3d4657=!0x0;
_0x1a6af1<_0x3d27cb;
_0x1a6af1++)_0x39bd86['tweens'][_0x1a6af1]['run'](0x1);
return _0x968864?(_0x3178b6['notifyWith'](_0x4906ed,[_0x39bd86,0x1,0x0]),_0x3178b6['resolveWith'](_0x4906ed,[_0x39bd86,_0x968864])):_0x3178b6['rejectWith'](_0x4906ed,[_0x39bd86,_0x968864]),this;

}
});
_0x53ced6=_0x39bd86['props'];
_0x17ae8b=_0x39bd86['opts']['specialEasing'];
var _0x3b7d8e,_0x3c1c43,_0x1ffdc3,_0x530496;
for(_0x2aadee in _0x53ced6)if(_0x3b7d8e=_0x511a65['camelCase'](_0x2aadee),_0x3c1c43=_0x17ae8b[_0x3b7d8e],_0x1ffdc3=_0x53ced6[_0x2aadee],Array['isArray'](_0x1ffdc3)&&(_0x3c1c43=_0x1ffdc3[0x1],_0x1ffdc3=_0x53ced6[_0x2aadee]=_0x1ffdc3[0x0]),_0x2aadee!==_0x3b7d8e&&(_0x53ced6[_0x3b7d8e]=_0x1ffdc3,delete _0x53ced6[_0x2aadee]),_0x530496=_0x511a65['cssHooks'][_0x3b7d8e],_0x530496&&'expand'in _0x530496)for(_0x2aadee in(_0x1ffdc3=_0x530496['expand'](_0x1ffdc3),delete _0x53ced6[_0x3b7d8e],_0x1ffdc3))_0x2aadee in _0x53ced6||(_0x53ced6[_0x2aadee]=_0x1ffdc3[_0x2aadee],_0x17ae8b[_0x2aadee]=_0x3c1c43);
else _0x17ae8b[_0x3b7d8e]=_0x3c1c43;
for(;
_0x124c77<_0x2137ee;
_0x124c77++)if(_0x2aadee=_0x37a7e2['prefilters'][_0x124c77]['call'](_0x39bd86,_0x4906ed,_0x53ced6,_0x39bd86['opts']))return _0x511a65['isFunction'](_0x2aadee['stop'])&&(_0x511a65['_queueHooks'](_0x39bd86['elem'],_0x39bd86['opts']['queue'])['stop']=_0x511a65['proxy'](_0x2aadee['stop'],_0x2aadee)),_0x2aadee;
return _0x511a65['map'](_0x53ced6,_0x1e4848,_0x39bd86),_0x511a65['isFunction'](_0x39bd86['opts']['start'])&&_0x39bd86['opts']['start']['call'](_0x4906ed,_0x39bd86),_0x39bd86['progress'](_0x39bd86['opts']['progress'])['done'](_0x39bd86['opts']['done'],_0x39bd86['opts']['complete'])['fail'](_0x39bd86['opts']['fail'])['always'](_0x39bd86['opts']['always']),_0x511a65['fx']['timer'](_0x511a65['extend'](_0x472dd0,{
'elem':_0x4906ed,'anim':_0x39bd86,'queue':_0x39bd86['opts']['queue']
})),_0x39bd86;

}function _0x3ce190(_0x44ad1d){
return(_0x44ad1d['match'](_0x38cf58)||[])['join']('\x20');

}function _0x2ffb5a(_0x5ee7ac){
return _0x5ee7ac['getAttribute']&&_0x5ee7ac['getAttribute']('class')||'';

}function _0x3888d1(_0x58f1ef,_0x23ed8f,_0x469a55,_0x1befb0){
var _0x1f5ab1;
if(Array['isArray'](_0x23ed8f))_0x511a65['each'](_0x23ed8f,function(_0x45eb06,_0x4a3c41){
_0x469a55||_0x4b99fd['test'](_0x58f1ef)?_0x1befb0(_0x58f1ef,_0x4a3c41):_0x3888d1(_0x58f1ef+'['+('object'==typeof _0x4a3c41&&null!=_0x4a3c41?_0x45eb06:'')+']',_0x4a3c41,_0x469a55,_0x1befb0);

});
else if(_0x469a55||'object'!==_0x511a65['type'](_0x23ed8f))_0x1befb0(_0x58f1ef,_0x23ed8f);
else for(_0x1f5ab1 in _0x23ed8f)_0x3888d1(_0x58f1ef+'['+_0x1f5ab1+']',_0x23ed8f[_0x1f5ab1],_0x469a55,_0x1befb0);

}function _0xc0eb4a(_0x21d4a6){
return function(_0x3f1d4d,_0x13415e){
'string'!=typeof _0x3f1d4d&&(_0x13415e=_0x3f1d4d,_0x3f1d4d='*');
var _0x938c1e,_0x32f88e=0x0,_0x5759e6=_0x3f1d4d['toLowerCase']()['match'](_0x38cf58)||[];
if(_0x511a65['isFunction'](_0x13415e))for(;
_0x938c1e=_0x5759e6[_0x32f88e++];
)'+'===_0x938c1e[0x0]?(_0x938c1e=_0x938c1e['slice'](0x1)||'*',(_0x21d4a6[_0x938c1e]=_0x21d4a6[_0x938c1e]||[])['unshift'](_0x13415e)):(_0x21d4a6[_0x938c1e]=_0x21d4a6[_0x938c1e]||[])['push'](_0x13415e);

};

}function _0x28252a(_0x314de4,_0x4e8e2e,_0x331ad7,_0x552d02){
function _0x46f843(_0x5e2a14){
var _0xf4a6c8;
return _0x504a4e[_0x5e2a14]=!0x0,_0x511a65['each'](_0x314de4[_0x5e2a14]||[],function(_0x2fd9e2,_0x4579dc){
var _0x487604=_0x4579dc(_0x4e8e2e,_0x331ad7,_0x552d02);
return'string'!=typeof _0x487604||_0x529deb||_0x504a4e[_0x487604]?_0x529deb?!(_0xf4a6c8=_0x487604):void 0x0:(_0x4e8e2e['dataTypes']['unshift'](_0x487604),_0x46f843(_0x487604),!0x1);

}),_0xf4a6c8;

}var _0x504a4e={

},_0x529deb=_0x314de4===_0x10924b;
return _0x46f843(_0x4e8e2e['dataTypes'][0x0])||!_0x504a4e['*']&&_0x46f843('*');

}function _0x257332(_0x1aa641,_0x7171ea){
var _0x1d75ec,_0x542291,_0x251add=_0x511a65['ajaxSettings']['flatOptions']||{

};
for(_0x1d75ec in _0x7171ea)void 0x0!==_0x7171ea[_0x1d75ec]&&((_0x251add[_0x1d75ec]?_0x1aa641:_0x542291||(_0x542291={

}))[_0x1d75ec]=_0x7171ea[_0x1d75ec]);
return _0x542291&&_0x511a65['extend'](!0x0,_0x1aa641,_0x542291),_0x1aa641;

}var _0x5f1f6e=[],_0x5b44cf=_0x936036['document'],_0x2c7be2=Object['getPrototypeOf'],_0x5c8b18=_0x5f1f6e['slice'],_0xbcb57=_0x5f1f6e['concat'],_0x4c01c7=_0x5f1f6e['push'],_0x42b69c=_0x5f1f6e['indexOf'],_0x4fa5b4={

},_0x9986f8=_0x4fa5b4['toString'],_0x268820=_0x4fa5b4['hasOwnProperty'],_0x69b8b2=_0x268820['toString'],_0x49b011=_0x69b8b2['call'](Object),_0xfbc354={

},_0x511a65=function(_0x147936,_0x3156f2){
return new _0x511a65['fn']['init'](_0x147936,_0x3156f2);

},_0x9c6c33=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x40a2f5=/^-ms-/,_0x4a2311=/-([a-z])/g,_0x30acef=function(_0x53251c,_0x598e5f){
return _0x598e5f['toUpperCase']();

};
_0x511a65['fn']=_0x511a65['prototype']={
'jquery':'3.2.1','constructor':_0x511a65,'length':0x0,'toArray':function(){
return _0x5c8b18['call'](this);

},'get':function(_0x4452cf){
return null==_0x4452cf?_0x5c8b18['call'](this):0x0>_0x4452cf?this[_0x4452cf+this['length']]:this[_0x4452cf];

},'pushStack':function(_0x85d766){
_0x85d766=_0x511a65['merge'](this['constructor'](),_0x85d766);
return _0x85d766['prevObject']=this,_0x85d766;

},'each':function(_0x2e05f3){
return _0x511a65['each'](this,_0x2e05f3);

},'map':function(_0x167653){
return this['pushStack'](_0x511a65['map'](this,function(_0x39ea96,_0x348853){
return _0x167653['call'](_0x39ea96,_0x348853,_0x39ea96);

}));

},'slice':function(){
return this['pushStack'](_0x5c8b18['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x182e08){
var _0x47e370=this['length'];
_0x182e08=+_0x182e08+(0x0>_0x182e08?_0x47e370:0x0);
return this['pushStack'](0x0<=_0x182e08&&_0x182e08<_0x47e370?[this[_0x182e08]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x4c01c7,'sort':_0x5f1f6e['sort'],'splice':_0x5f1f6e['splice']
};
_0x511a65['extend']=_0x511a65['fn']['extend']=function(){
var _0x2ce9ca,_0x28ece1,_0x484f80,_0x3ed379,_0x5a1323,_0x103d45,_0x1ab03b=arguments[0x0]||{

},_0x1871cf=0x1,_0x4d6d5c=arguments['length'],_0x44b03a=!0x1;
'boolean'==typeof _0x1ab03b&&(_0x44b03a=_0x1ab03b,_0x1ab03b=arguments[_0x1871cf]||{

},_0x1871cf++);
'object'==typeof _0x1ab03b||_0x511a65['isFunction'](_0x1ab03b)||(_0x1ab03b={

});
for(_0x1871cf===_0x4d6d5c&&(_0x1ab03b=this,_0x1871cf--);
_0x1871cf<_0x4d6d5c;
_0x1871cf++)if(null!=(_0x2ce9ca=arguments[_0x1871cf]))for(_0x28ece1 in _0x2ce9ca)_0x484f80=_0x1ab03b[_0x28ece1],_0x3ed379=_0x2ce9ca[_0x28ece1],_0x1ab03b!==_0x3ed379&&(_0x44b03a&&_0x3ed379&&(_0x511a65['isPlainObject'](_0x3ed379)||(_0x5a1323=Array['isArray'](_0x3ed379)))?(_0x5a1323?(_0x5a1323=!0x1,_0x103d45=_0x484f80&&Array['isArray'](_0x484f80)?_0x484f80:[]):_0x103d45=_0x484f80&&_0x511a65['isPlainObject'](_0x484f80)?_0x484f80:{

},_0x1ab03b[_0x28ece1]=_0x511a65['extend'](_0x44b03a,_0x103d45,_0x3ed379)):void 0x0!==_0x3ed379&&(_0x1ab03b[_0x28ece1]=_0x3ed379));
return _0x1ab03b;

};
_0x511a65['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x3ac615){
throw Error(_0x3ac615);

},'noop':function(){

},'isFunction':function(_0x3eb782){
return'function'===_0x511a65['type'](_0x3eb782);

},'isWindow':function(_0x36ffa6){
return null!=_0x36ffa6&&_0x36ffa6===_0x36ffa6['window'];

},'isNumeric':function(_0x12274b){
var _0x43bfc7=_0x511a65['type'](_0x12274b);
return('number'===_0x43bfc7||'string'===_0x43bfc7)&&!isNaN(_0x12274b-parseFloat(_0x12274b));

},'isPlainObject':function(_0x11a6af){
var _0x5103d3,_0x573b92;
return!(!_0x11a6af||'[object\x20Object]'!==_0x9986f8['call'](_0x11a6af))&&(!(_0x5103d3=_0x2c7be2(_0x11a6af))||(_0x573b92=_0x268820['call'](_0x5103d3,'constructor')&&_0x5103d3['constructor'],'function'==typeof _0x573b92&&_0x69b8b2['call'](_0x573b92)===_0x49b011));

},'isEmptyObject':function(_0x3f06af){
for(var _0x158ea9 in _0x3f06af)return!0x1;
return!0x0;

},'type':function(_0x2bb9ad){
return null==_0x2bb9ad?_0x2bb9ad+'':'object'==typeof _0x2bb9ad||'function'==typeof _0x2bb9ad?_0x4fa5b4[_0x9986f8['call'](_0x2bb9ad)]||'object':typeof _0x2bb9ad;

},'globalEval':function(_0x215ab7){
_0x2f08d1(_0x215ab7);

},'camelCase':function(_0x1b7646){
return _0x1b7646['replace'](_0x40a2f5,'ms-')['replace'](_0x4a2311,_0x30acef);

},'each':function(_0x5a7baf,_0x17aa8d){
var _0x84f68b,_0x4ca5e2=0x0;
if(_0x4b56f0(_0x5a7baf))for(_0x84f68b=_0x5a7baf['length'];
_0x4ca5e2<_0x84f68b&&!0x1!==_0x17aa8d['call'](_0x5a7baf[_0x4ca5e2],_0x4ca5e2,_0x5a7baf[_0x4ca5e2]);
_0x4ca5e2++);
else for(_0x4ca5e2 in _0x5a7baf)if(!0x1===_0x17aa8d['call'](_0x5a7baf[_0x4ca5e2],_0x4ca5e2,_0x5a7baf[_0x4ca5e2]))break;
return _0x5a7baf;

},'trim':function(_0x3f0fef){
return null==_0x3f0fef?'':(_0x3f0fef+'')['replace'](_0x9c6c33,'');

},'makeArray':function(_0x5a3e08,_0x39c0a3){
var _0x2743c5=_0x39c0a3||[];
return null!=_0x5a3e08&&(_0x4b56f0(Object(_0x5a3e08))?_0x511a65['merge'](_0x2743c5,'string'==typeof _0x5a3e08?[_0x5a3e08]:_0x5a3e08):_0x4c01c7['call'](_0x2743c5,_0x5a3e08)),_0x2743c5;

},'inArray':function(_0x553389,_0x24baeb,_0x565501){
return null==_0x24baeb?-0x1:_0x42b69c['call'](_0x24baeb,_0x553389,_0x565501);

},'merge':function(_0xdac393,_0x27d7a0){
for(var _0x3c239c=+_0x27d7a0['length'],_0x2a8d5f=0x0,_0x591519=_0xdac393['length'];
_0x2a8d5f<_0x3c239c;
_0x2a8d5f++)_0xdac393[_0x591519++]=_0x27d7a0[_0x2a8d5f];
return _0xdac393['length']=_0x591519,_0xdac393;

},'grep':function(_0x45931f,_0x5916f9,_0x4e5ecb){
for(var _0x2eda8f=[],_0x32f12b=0x0,_0x2c2a36=_0x45931f['length'],_0x4011a0=!_0x4e5ecb;
_0x32f12b<_0x2c2a36;
_0x32f12b++)_0x4e5ecb=!_0x5916f9(_0x45931f[_0x32f12b],_0x32f12b),_0x4e5ecb!==_0x4011a0&&_0x2eda8f['push'](_0x45931f[_0x32f12b]);
return _0x2eda8f;

},'map':function(_0x3b11b7,_0x4f4ede,_0x320940){
var _0x2be20a,_0x4a156a,_0x31a220=0x0,_0x49e0c5=[];
if(_0x4b56f0(_0x3b11b7))for(_0x2be20a=_0x3b11b7['length'];
_0x31a220<_0x2be20a;
_0x31a220++)_0x4a156a=_0x4f4ede(_0x3b11b7[_0x31a220],_0x31a220,_0x320940),null!=_0x4a156a&&_0x49e0c5['push'](_0x4a156a);
else for(_0x31a220 in _0x3b11b7)_0x4a156a=_0x4f4ede(_0x3b11b7[_0x31a220],_0x31a220,_0x320940),null!=_0x4a156a&&_0x49e0c5['push'](_0x4a156a);
return _0xbcb57['apply']([],_0x49e0c5);

},'guid':0x1,'proxy':function(_0x4fdcaf,_0x33b69b){
var _0x265ed2,_0x531c16,_0xb19714;
if('string'==typeof _0x33b69b&&(_0x265ed2=_0x4fdcaf[_0x33b69b],_0x33b69b=_0x4fdcaf,_0x4fdcaf=_0x265ed2),_0x511a65['isFunction'](_0x4fdcaf))return _0x531c16=_0x5c8b18['call'](arguments,0x2),_0xb19714=function(){
return _0x4fdcaf['apply'](_0x33b69b||this,_0x531c16['concat'](_0x5c8b18['call'](arguments)));

},_0xb19714['guid']=_0x4fdcaf['guid']=_0x4fdcaf['guid']||_0x511a65['guid']++,_0xb19714;

},'now':Date['now'],'support':_0xfbc354
});
'function'==typeof Symbol&&(_0x511a65['fn'][Symbol['iterator']]=_0x5f1f6e[Symbol['iterator']]);
_0x511a65['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x19fded,_0x57d0f5){
_0x4fa5b4['[object\x20'+_0x57d0f5+']']=_0x57d0f5['toLowerCase']();

});
var _0x59a4d5,_0x333695=_0x936036,_0x337858=function(_0xc75b1a,_0x3d334f,_0x38c5d8,_0x3c0c3c){
var _0x301055,_0x5cae1d,_0x2b22f4,_0x34cb1b,_0x469993,_0x1fd0ad=_0x3d334f&&_0x3d334f['ownerDocument'],_0x54f757=_0x3d334f?_0x3d334f['nodeType']:0x9;
if(_0x38c5d8=_0x38c5d8||[],'string'!=typeof _0xc75b1a||!_0xc75b1a||0x1!==_0x54f757&&0x9!==_0x54f757&&0xb!==_0x54f757)return _0x38c5d8;
if(!_0x3c0c3c&&((_0x3d334f?_0x3d334f['ownerDocument']||_0x3d334f:_0x446e46)!==_0x18cc9e&&_0x4f6ba3(_0x3d334f),_0x3d334f=_0x3d334f||_0x18cc9e,_0x5a606e)){
if(0xb!==_0x54f757&&(_0x34cb1b=_0x30b4d4['exec'](_0xc75b1a)))if(_0x301055=_0x34cb1b[0x1])if(0x9===_0x54f757){
if(!(_0x5cae1d=_0x3d334f['getElementById'](_0x301055)))return _0x38c5d8;
if(_0x5cae1d['id']===_0x301055)return _0x38c5d8['push'](_0x5cae1d),_0x38c5d8;

}else{
if(_0x1fd0ad&&(_0x5cae1d=_0x1fd0ad['getElementById'](_0x301055))&&_0x390458(_0x3d334f,_0x5cae1d)&&_0x5cae1d['id']===_0x301055)return _0x38c5d8['push'](_0x5cae1d),_0x38c5d8;

}else{
if(_0x34cb1b[0x2])return _0x120830['apply'](_0x38c5d8,_0x3d334f['getElementsByTagName'](_0xc75b1a)),_0x38c5d8;
if((_0x301055=_0x34cb1b[0x3])&&_0x46b2d5['getElementsByClassName']&&_0x3d334f['getElementsByClassName'])return _0x120830['apply'](_0x38c5d8,_0x3d334f['getElementsByClassName'](_0x301055)),_0x38c5d8;

}if(_0x46b2d5['qsa']&&!_0x5cb7f0[_0xc75b1a+'\x20']&&(!_0xcde18a||!_0xcde18a['test'](_0xc75b1a))){
if(0x1!==_0x54f757)_0x1fd0ad=_0x3d334f,_0x469993=_0xc75b1a;
else if('object'!==_0x3d334f['nodeName']['toLowerCase']()){
(_0x2b22f4=_0x3d334f['getAttribute']('id'))?_0x2b22f4=_0x2b22f4['replace'](_0x2fde14,_0x5b7ef8):_0x3d334f['setAttribute']('id',_0x2b22f4=_0x1a6f40);
_0x5cae1d=_0x25733e(_0xc75b1a);
for(_0x301055=_0x5cae1d['length'];
_0x301055--;
)_0x5cae1d[_0x301055]='#'+_0x2b22f4+'\x20'+_0x175dc3(_0x5cae1d[_0x301055]);
_0x469993=_0x5cae1d['join'](',');
_0x1fd0ad=_0x146fe6['test'](_0xc75b1a)&&_0x5a9fbb(_0x3d334f['parentNode'])||_0x3d334f;

}if(_0x469993)try{
return _0x120830['apply'](_0x38c5d8,_0x1fd0ad['querySelectorAll'](_0x469993)),_0x38c5d8;

}catch(_0x53bac4){

}finally{
_0x2b22f4===_0x1a6f40&&_0x3d334f['removeAttribute']('id');

}
}
}return _0x2b3b3f(_0xc75b1a['replace'](_0x42d61f,'$1'),_0x3d334f,_0x38c5d8,_0x3c0c3c);

},_0x120cd7=function(){
function _0x1e4e4d(_0x613111,_0xf2583b){
return _0x368349['push'](_0x613111+'\x20')>_0x5836f8['cacheLength']&&delete _0x1e4e4d[_0x368349['shift']()],_0x1e4e4d[_0x613111+'\x20']=_0xf2583b;

}var _0x368349=[];
return _0x1e4e4d;

},_0x1472f6=function(_0x3ec724){
return _0x3ec724[_0x1a6f40]=!0x0,_0x3ec724;

},_0x29cc1a=function(_0x559d2e){
var _0x28cc28=_0x18cc9e['createElement']('fieldset');
try{
return!!_0x559d2e(_0x28cc28);

}catch(_0x4d4c76){
return!0x1;

}finally{
_0x28cc28['parentNode']&&_0x28cc28['parentNode']['removeChild'](_0x28cc28);

}
},_0x5cdef4=function(_0x39fb85,_0x53983e){
for(var _0x8f6e79=_0x39fb85['split']('|'),_0x3bfc39=_0x8f6e79['length'];
_0x3bfc39--;
)_0x5836f8['attrHandle'][_0x8f6e79[_0x3bfc39]]=_0x53983e;

},_0x3bf838=function(_0x473ed8,_0x183611){
var _0x30881d=_0x183611&&_0x473ed8,_0x16c430=_0x30881d&&0x1===_0x473ed8['nodeType']&&0x1===_0x183611['nodeType']&&_0x473ed8['sourceIndex']-_0x183611['sourceIndex'];
if(_0x16c430)return _0x16c430;
if(_0x30881d)for(;
_0x30881d=_0x30881d['nextSibling'];
)if(_0x30881d===_0x183611)return-0x1;
return _0x473ed8?0x1:-0x1;

},_0x46c240=function(_0x3a19a3){
return function(_0x4a8c6d){
return'input'===_0x4a8c6d['nodeName']['toLowerCase']()&&_0x4a8c6d['type']===_0x3a19a3;

};

},_0x4347dd=function(_0x591c88){
return function(_0x34c9ec){
var _0x36d292=_0x34c9ec['nodeName']['toLowerCase']();
return('input'===_0x36d292||'button'===_0x36d292)&&_0x34c9ec['type']===_0x591c88;

};

},_0x4c946c=function(_0x1bf89b){
return function(_0x85445d){
return'form'in _0x85445d?_0x85445d['parentNode']&&!0x1===_0x85445d['disabled']?'label'in _0x85445d?'label'in _0x85445d['parentNode']?_0x85445d['parentNode']['disabled']===_0x1bf89b:_0x85445d['disabled']===_0x1bf89b:_0x85445d['isDisabled']===_0x1bf89b||_0x85445d['isDisabled']!==!_0x1bf89b&&_0x14ad53(_0x85445d)===_0x1bf89b:_0x85445d['disabled']===_0x1bf89b:'label'in _0x85445d&&_0x85445d['disabled']===_0x1bf89b;

};

},_0x2e1c0a=function(_0x95c28e){
return _0x1472f6(function(_0x194dbf){
return _0x194dbf=+_0x194dbf,_0x1472f6(function(_0x4b8ea4,_0x361d95){
for(var _0x277356,_0x18b584=_0x95c28e([],_0x4b8ea4['length'],_0x194dbf),_0x426bf7=_0x18b584['length'];
_0x426bf7--;
)_0x4b8ea4[_0x277356=_0x18b584[_0x426bf7]]&&(_0x4b8ea4[_0x277356]=!(_0x361d95[_0x277356]=_0x4b8ea4[_0x277356]));

});

});

},_0x5a9fbb=function(_0x4bb197){
return _0x4bb197&&'undefined'!=typeof _0x4bb197['getElementsByTagName']&&_0x4bb197;

},_0x41d8d7=function(){

},_0x175dc3=function(_0x1ec000){
for(var _0x1662f4=0x0,_0x54835f=_0x1ec000['length'],_0x361b58='';
_0x1662f4<_0x54835f;
_0x1662f4++)_0x361b58+=_0x1ec000[_0x1662f4]['value'];
return _0x361b58;

},_0x1182ad=function(_0x3345c7,_0x117c13,_0x392421){
var _0x2f2868=_0x117c13['dir'],_0xb6fbe4=_0x117c13['next'],_0x5c971c=_0xb6fbe4||_0x2f2868,_0x49c2f1=_0x392421&&'parentNode'===_0x5c971c,_0x21aeeb=_0x3a4664++;
return _0x117c13['first']?function(_0x953ac6,_0xea7122,_0x34a8cd){
for(;
_0x953ac6=_0x953ac6[_0x2f2868];
)if(0x1===_0x953ac6['nodeType']||_0x49c2f1)return _0x3345c7(_0x953ac6,_0xea7122,_0x34a8cd);
return!0x1;

}:function(_0x9ae7a9,_0x28a573,_0x112038){
var _0x4611ae,_0x625403,_0x5d0b7c,_0x881c0a=[_0x300177,_0x21aeeb];
if(_0x112038)for(;
_0x9ae7a9=_0x9ae7a9[_0x2f2868];
){
if((0x1===_0x9ae7a9['nodeType']||_0x49c2f1)&&_0x3345c7(_0x9ae7a9,_0x28a573,_0x112038))return!0x0;

}else for(;
_0x9ae7a9=_0x9ae7a9[_0x2f2868];
)if(0x1===_0x9ae7a9['nodeType']||_0x49c2f1)if(_0x5d0b7c=_0x9ae7a9[_0x1a6f40]||(_0x9ae7a9[_0x1a6f40]={

}),_0x625403=_0x5d0b7c[_0x9ae7a9['uniqueID']]||(_0x5d0b7c[_0x9ae7a9['uniqueID']]={

}),_0xb6fbe4&&_0xb6fbe4===_0x9ae7a9['nodeName']['toLowerCase']())_0x9ae7a9=_0x9ae7a9[_0x2f2868]||_0x9ae7a9;
else{
if((_0x4611ae=_0x625403[_0x5c971c])&&_0x4611ae[0x0]===_0x300177&&_0x4611ae[0x1]===_0x21aeeb)return _0x881c0a[0x2]=_0x4611ae[0x2];
if(_0x625403[_0x5c971c]=_0x881c0a,_0x881c0a[0x2]=_0x3345c7(_0x9ae7a9,_0x28a573,_0x112038))return!0x0;

}return!0x1;

};

},_0x36efbb=function(_0x4e53bd){
return 0x1<_0x4e53bd['length']?function(_0xcf8f2c,_0x3490a1,_0x508f04){
for(var _0x47a705=_0x4e53bd['length'];
_0x47a705--;
)if(!_0x4e53bd[_0x47a705](_0xcf8f2c,_0x3490a1,_0x508f04))return!0x1;
return!0x0;

}:_0x4e53bd[0x0];

},_0x4f73f7=function(_0x5dce6c,_0x401fe4,_0x4e6774,_0x13c64f,_0x144ae3){
for(var _0x1ef8cb,_0x2926e3=[],_0x316ac3=0x0,_0x39b813=_0x5dce6c['length'],_0x162a95=null!=_0x401fe4;
_0x316ac3<_0x39b813;
_0x316ac3++)(_0x1ef8cb=_0x5dce6c[_0x316ac3])&&(_0x4e6774&&!_0x4e6774(_0x1ef8cb,_0x13c64f,_0x144ae3)||(_0x2926e3['push'](_0x1ef8cb),_0x162a95&&_0x401fe4['push'](_0x316ac3)));
return _0x2926e3;

},_0x2d610d=function(_0xa21934,_0x3fa99c,_0x242b8b,_0x1b1fd2,_0x215e0e,_0x34b0ab){
return _0x1b1fd2&&!_0x1b1fd2[_0x1a6f40]&&(_0x1b1fd2=_0x2d610d(_0x1b1fd2)),_0x215e0e&&!_0x215e0e[_0x1a6f40]&&(_0x215e0e=_0x2d610d(_0x215e0e,_0x34b0ab)),_0x1472f6(function(_0x4cd709,_0x4466ab,_0x3671cf,_0x159c25){
var _0x23e56b,_0x47823c,_0xfef5d5=[],_0xeff1db=[],_0x27c531=_0x4466ab['length'],_0x717bc2;
if(!(_0x717bc2=_0x4cd709)){
_0x717bc2=_0x3fa99c||'*';
for(var _0x565079=_0x3671cf['nodeType']?[_0x3671cf]:_0x3671cf,_0x28fd50=[],_0x35255e=0x0,_0x210328=_0x565079['length'];
_0x35255e<_0x210328;
_0x35255e++)_0x337858(_0x717bc2,_0x565079[_0x35255e],_0x28fd50);
_0x717bc2=_0x28fd50;

}_0x717bc2=!_0xa21934||!_0x4cd709&&_0x3fa99c?_0x717bc2:_0x4f73f7(_0x717bc2,_0xfef5d5,_0xa21934,_0x3671cf,_0x159c25);
_0x565079=_0x242b8b?_0x215e0e||(_0x4cd709?_0xa21934:_0x27c531||_0x1b1fd2)?[]:_0x4466ab:_0x717bc2;
if(_0x242b8b&&_0x242b8b(_0x717bc2,_0x565079,_0x3671cf,_0x159c25),_0x1b1fd2){
_0x23e56b=_0x4f73f7(_0x565079,_0xeff1db);
_0x1b1fd2(_0x23e56b,[],_0x3671cf,_0x159c25);
for(_0x3671cf=_0x23e56b['length'];
_0x3671cf--;
)(_0x47823c=_0x23e56b[_0x3671cf])&&(_0x565079[_0xeff1db[_0x3671cf]]=!(_0x717bc2[_0xeff1db[_0x3671cf]]=_0x47823c));

}if(_0x4cd709){
if(_0x215e0e||_0xa21934){
if(_0x215e0e){
_0x23e56b=[];
for(_0x3671cf=_0x565079['length'];
_0x3671cf--;
)(_0x47823c=_0x565079[_0x3671cf])&&_0x23e56b['push'](_0x717bc2[_0x3671cf]=_0x47823c);
_0x215e0e(null,_0x565079=[],_0x23e56b,_0x159c25);

}for(_0x3671cf=_0x565079['length'];
_0x3671cf--;
)(_0x47823c=_0x565079[_0x3671cf])&&-0x1<(_0x23e56b=_0x215e0e?_0x4b91aa(_0x4cd709,_0x47823c):_0xfef5d5[_0x3671cf])&&(_0x4cd709[_0x23e56b]=!(_0x4466ab[_0x23e56b]=_0x47823c));

}
}else _0x565079=_0x4f73f7(_0x565079===_0x4466ab?_0x565079['splice'](_0x27c531,_0x565079['length']):_0x565079),_0x215e0e?_0x215e0e(null,_0x4466ab,_0x565079,_0x159c25):_0x120830['apply'](_0x4466ab,_0x565079);

});

},_0x4b94b5=function(_0x3f0d2c){
var _0x4818c1,_0x2ef503,_0x11146f,_0x18c037=_0x3f0d2c['length'],_0x402848=_0x5836f8['relative'][_0x3f0d2c[0x0]['type']];
_0x2ef503=_0x402848||_0x5836f8['relative']['\x20'];
for(var _0x187cc1=_0x402848?0x1:0x0,_0x4ebdac=_0x1182ad(function(_0x574d12){
return _0x574d12===_0x4818c1;

},_0x2ef503,!0x0),_0xb6cfe0=_0x1182ad(function(_0x23b19f){
return-0x1<_0x4b91aa(_0x4818c1,_0x23b19f);

},_0x2ef503,!0x0),_0x14978e=[function(_0x1fadde,_0x2ff45a,_0x5397ff){
_0x1fadde=!_0x402848&&(_0x5397ff||_0x2ff45a!==_0x3d286f)||((_0x4818c1=_0x2ff45a)['nodeType']?_0x4ebdac(_0x1fadde,_0x2ff45a,_0x5397ff):_0xb6cfe0(_0x1fadde,_0x2ff45a,_0x5397ff));
return _0x4818c1=null,_0x1fadde;

}];
_0x187cc1<_0x18c037;
_0x187cc1++)if(_0x2ef503=_0x5836f8['relative'][_0x3f0d2c[_0x187cc1]['type']])_0x14978e=[_0x1182ad(_0x36efbb(_0x14978e),_0x2ef503)];
else{
if(_0x2ef503=_0x5836f8['filter'][_0x3f0d2c[_0x187cc1]['type']]['apply'](null,_0x3f0d2c[_0x187cc1]['matches']),_0x2ef503[_0x1a6f40]){
for(_0x11146f=++_0x187cc1;
_0x11146f<_0x18c037&&!_0x5836f8['relative'][_0x3f0d2c[_0x11146f]['type']];
_0x11146f++);
return _0x2d610d(0x1<_0x187cc1&&_0x36efbb(_0x14978e),0x1<_0x187cc1&&_0x175dc3(_0x3f0d2c['slice'](0x0,_0x187cc1-0x1)['concat']({
'value':'\x20'===_0x3f0d2c[_0x187cc1-0x2]['type']?'*':''
}))['replace'](_0x42d61f,'$1'),_0x2ef503,_0x187cc1<_0x11146f&&_0x4b94b5(_0x3f0d2c['slice'](_0x187cc1,_0x11146f)),_0x11146f<_0x18c037&&_0x4b94b5(_0x3f0d2c=_0x3f0d2c['slice'](_0x11146f)),_0x11146f<_0x18c037&&_0x175dc3(_0x3f0d2c));

}_0x14978e['push'](_0x2ef503);

}return _0x36efbb(_0x14978e);

},_0x5c28c0,_0x46b2d5,_0x5836f8,_0x5d9103,_0x533171,_0x25733e,_0x1a7943,_0x2b3b3f,_0x3d286f,_0x3afb9c,_0x502a16,_0x4f6ba3,_0x18cc9e,_0xe9d0fe,_0x5a606e,_0xcde18a,_0x193d5f,_0x4c2b90,_0x390458,_0x1a6f40='sizzle'+0x1*new Date(),_0x446e46=_0x333695['document'],_0x300177=0x0,_0x3a4664=0x0,_0x5a12a2=_0x120cd7(),_0x5528b6=_0x120cd7(),_0x5cb7f0=_0x120cd7(),_0x35ce38=function(_0x5140ce,_0xcf5889){
return _0x5140ce===_0xcf5889&&(_0x502a16=!0x0),0x0;

},_0x5b48e6={

}['hasOwnProperty'],_0x18ed80=[],_0x3b2bdd=_0x18ed80['pop'],_0x15cb94=_0x18ed80['push'],_0x120830=_0x18ed80['push'],_0xd55a5e=_0x18ed80['slice'],_0x4b91aa=function(_0x5ae578,_0x1e48de){
for(var _0x112746=0x0,_0x2e3439=_0x5ae578['length'];
_0x112746<_0x2e3439;
_0x112746++)if(_0x5ae578[_0x112746]===_0x1e48de)return _0x112746;
return-0x1;

},_0x9eeb94=/[\x20\t\r\n\f]+/g,_0x42d61f=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x36b9a4=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x5657b5=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x18fe17=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x304b40=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x30e27b=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x5e089c={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x5dfb2b=/^(?:input|select|textarea|button)$/i,_0x5d1224=/^h\d$/i,_0x6fe7c0=/^[^{
]+\{
\s*\[native \w/,_0x30b4d4=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x146fe6=/[+~]/,_0x9cdc9a=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x22610b=function(_0x1c131f,_0x19b3e7,_0x9d7e0b){
_0x1c131f='0x'+_0x19b3e7-0x10000;
return _0x1c131f!==_0x1c131f||_0x9d7e0b?_0x19b3e7:0x0>_0x1c131f?String['fromCharCode'](_0x1c131f+0x10000):String['fromCharCode'](_0x1c131f>>0xa|0xd800,0x3ff&_0x1c131f|0xdc00);

},_0x2fde14=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x5b7ef8=function(_0x521b8b,_0x53e484){
return _0x53e484?' '===_0x521b8b?'�':_0x521b8b['slice'](0x0,-0x1)+'\x5c'+_0x521b8b['charCodeAt'](_0x521b8b['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x521b8b;

},_0x2c45a7=function(){
_0x4f6ba3();

},_0x14ad53=_0x1182ad(function(_0x2919f7){
return!0x0===_0x2919f7['disabled']&&('form'in _0x2919f7||'label'in _0x2919f7);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x120830['apply'](_0x18ed80=_0xd55a5e['call'](_0x446e46['childNodes']),_0x446e46['childNodes']),_0x18ed80[_0x446e46['childNodes']['length']]['nodeType'];

}catch(_0x266559){
_0x120830={
'apply':_0x18ed80['length']?function(_0x385302,_0x14e613){
_0x15cb94['apply'](_0x385302,_0xd55a5e['call'](_0x14e613));

}:function(_0x39d68f,_0x542279){
for(var _0xe37bb6=_0x39d68f['length'],_0x347bf1=0x0;
_0x39d68f[_0xe37bb6++]=_0x542279[_0x347bf1++];
);
_0x39d68f['length']=_0xe37bb6-0x1;

}
};

}_0x46b2d5=_0x337858['support']={

};
_0x533171=_0x337858['isXML']=function(_0x21e18a){
_0x21e18a=_0x21e18a&&(_0x21e18a['ownerDocument']||_0x21e18a)['documentElement'];
return!!_0x21e18a&&'HTML'!==_0x21e18a['nodeName'];

};
_0x4f6ba3=_0x337858['setDocument']=function(_0x3e49b6){
var _0x4bbb92,_0xb33848;
_0x3e49b6=_0x3e49b6?_0x3e49b6['ownerDocument']||_0x3e49b6:_0x446e46;
return _0x3e49b6!==_0x18cc9e&&0x9===_0x3e49b6['nodeType']&&_0x3e49b6['documentElement']?(_0x18cc9e=_0x3e49b6,_0xe9d0fe=_0x18cc9e['documentElement'],_0x5a606e=!_0x533171(_0x18cc9e),_0x446e46!==_0x18cc9e&&(_0xb33848=_0x18cc9e['defaultView'])&&_0xb33848['top']!==_0xb33848&&(_0xb33848['addEventListener']?_0xb33848['addEventListener']('unload',_0x2c45a7,!0x1):_0xb33848['attachEvent']&&_0xb33848['attachEvent']('onunload',_0x2c45a7)),_0x46b2d5['attributes']=_0x29cc1a(function(_0x2ab1b8){
return _0x2ab1b8['className']='i',!_0x2ab1b8['getAttribute']('className');

}),_0x46b2d5['getElementsByTagName']=_0x29cc1a(function(_0x130d15){
return _0x130d15['appendChild'](_0x18cc9e['createComment']('')),!_0x130d15['getElementsByTagName']('*')['length'];

}),_0x46b2d5['getElementsByClassName']=_0x6fe7c0['test'](_0x18cc9e['getElementsByClassName']),_0x46b2d5['getById']=_0x29cc1a(function(_0x226bbc){
return _0xe9d0fe['appendChild'](_0x226bbc)['id']=_0x1a6f40,!_0x18cc9e['getElementsByName']||!_0x18cc9e['getElementsByName'](_0x1a6f40)['length'];

}),_0x46b2d5['getById']?(_0x5836f8['filter']['ID']=function(_0x239dcf){
var _0x343c0a=_0x239dcf['replace'](_0x9cdc9a,_0x22610b);
return function(_0x3f034d){
return _0x3f034d['getAttribute']('id')===_0x343c0a;

};

},_0x5836f8['find']['ID']=function(_0x3d453f,_0x48d4f2){
if('undefined'!=typeof _0x48d4f2['getElementById']&&_0x5a606e){
var _0x587ca1=_0x48d4f2['getElementById'](_0x3d453f);
return _0x587ca1?[_0x587ca1]:[];

}
}):(_0x5836f8['filter']['ID']=function(_0x358faf){
var _0xa56ccf=_0x358faf['replace'](_0x9cdc9a,_0x22610b);
return function(_0x244a04){
return(_0x244a04='undefined'!=typeof _0x244a04['getAttributeNode']&&_0x244a04['getAttributeNode']('id'))&&_0x244a04['value']===_0xa56ccf;

};

},_0x5836f8['find']['ID']=function(_0x1a1c13,_0x7898d0){
if('undefined'!=typeof _0x7898d0['getElementById']&&_0x5a606e){
var _0x12f800,_0xa3b552,_0x132dd1,_0x2e5963=_0x7898d0['getElementById'](_0x1a1c13);
if(_0x2e5963){
if(_0x12f800=_0x2e5963['getAttributeNode']('id'),_0x12f800&&_0x12f800['value']===_0x1a1c13)return[_0x2e5963];
_0x132dd1=_0x7898d0['getElementsByName'](_0x1a1c13);
for(_0xa3b552=0x0;
_0x2e5963=_0x132dd1[_0xa3b552++];
)if(_0x12f800=_0x2e5963['getAttributeNode']('id'),_0x12f800&&_0x12f800['value']===_0x1a1c13)return[_0x2e5963];

}return[];

}
}),_0x5836f8['find']['TAG']=_0x46b2d5['getElementsByTagName']?function(_0x185479,_0x1c4e90){
return'undefined'!=typeof _0x1c4e90['getElementsByTagName']?_0x1c4e90['getElementsByTagName'](_0x185479):_0x46b2d5['qsa']?_0x1c4e90['querySelectorAll'](_0x185479):void 0x0;

}:function(_0x40c304,_0x2b6632){
var _0x45c891,_0x2b429e=[],_0x58fe37=0x0,_0x5854e=_0x2b6632['getElementsByTagName'](_0x40c304);
if('*'===_0x40c304){
for(;
_0x45c891=_0x5854e[_0x58fe37++];
)0x1===_0x45c891['nodeType']&&_0x2b429e['push'](_0x45c891);
return _0x2b429e;

}return _0x5854e;

},_0x5836f8['find']['CLASS']=_0x46b2d5['getElementsByClassName']&&function(_0x5ecf78,_0x98f485){
if('undefined'!=typeof _0x98f485['getElementsByClassName']&&_0x5a606e)return _0x98f485['getElementsByClassName'](_0x5ecf78);

},_0x193d5f=[],_0xcde18a=[],(_0x46b2d5['qsa']=_0x6fe7c0['test'](_0x18cc9e['querySelectorAll']))&&(_0x29cc1a(function(_0x3bd285){
_0xe9d0fe['appendChild'](_0x3bd285)['innerHTML']='<a\x20id=\x27'+_0x1a6f40+'\x27></a><select\x20id=\x27'+_0x1a6f40+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x3bd285['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0xcde18a['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x3bd285['querySelectorAll']('[selected]')['length']||_0xcde18a['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x3bd285['querySelectorAll']('[id~='+_0x1a6f40+'-]')['length']||_0xcde18a['push']('~=');
_0x3bd285['querySelectorAll'](':checked')['length']||_0xcde18a['push'](':checked');
_0x3bd285['querySelectorAll']('a#'+_0x1a6f40+'+*')['length']||_0xcde18a['push']('.#.+[+~]');

}),_0x29cc1a(function(_0x37c163){
_0x37c163['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x4f6b90=_0x18cc9e['createElement']('input');
_0x4f6b90['setAttribute']('type','hidden');
_0x37c163['appendChild'](_0x4f6b90)['setAttribute']('name','D');
_0x37c163['querySelectorAll']('[name=d]')['length']&&_0xcde18a['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x37c163['querySelectorAll'](':enabled')['length']&&_0xcde18a['push'](':enabled',':disabled');
_0xe9d0fe['appendChild'](_0x37c163)['disabled']=!0x0;
0x2!==_0x37c163['querySelectorAll'](':disabled')['length']&&_0xcde18a['push'](':enabled',':disabled');
_0x37c163['querySelectorAll']('*,:x');
_0xcde18a['push'](',.*:');

})),(_0x46b2d5['matchesSelector']=_0x6fe7c0['test'](_0x4c2b90=_0xe9d0fe['matches']||_0xe9d0fe['webkitMatchesSelector']||_0xe9d0fe['mozMatchesSelector']||_0xe9d0fe['oMatchesSelector']||_0xe9d0fe['msMatchesSelector']))&&_0x29cc1a(function(_0xd746dc){
_0x46b2d5['disconnectedMatch']=_0x4c2b90['call'](_0xd746dc,'*');
_0x4c2b90['call'](_0xd746dc,'[s!=\x27\x27]:x');
_0x193d5f['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0xcde18a=_0xcde18a['length']&&RegExp(_0xcde18a['join']('|')),_0x193d5f=_0x193d5f['length']&&RegExp(_0x193d5f['join']('|')),_0x4bbb92=_0x6fe7c0['test'](_0xe9d0fe['compareDocumentPosition']),_0x390458=_0x4bbb92||_0x6fe7c0['test'](_0xe9d0fe['contains'])?function(_0x2adf5b,_0x1d78c9){
var _0x54463a=0x9===_0x2adf5b['nodeType']?_0x2adf5b['documentElement']:_0x2adf5b,_0x135028=_0x1d78c9&&_0x1d78c9['parentNode'];
return _0x2adf5b===_0x135028||!(!_0x135028||0x1!==_0x135028['nodeType']||!(_0x54463a['contains']?_0x54463a['contains'](_0x135028):_0x2adf5b['compareDocumentPosition']&&0x10&_0x2adf5b['compareDocumentPosition'](_0x135028)));

}:function(_0x28d542,_0x23444f){
if(_0x23444f)for(;
_0x23444f=_0x23444f['parentNode'];
)if(_0x23444f===_0x28d542)return!0x0;
return!0x1;

},_0x35ce38=_0x4bbb92?function(_0xd796ec,_0x1423dd){
if(_0xd796ec===_0x1423dd)return _0x502a16=!0x0,0x0;
var _0x51aff7=!_0xd796ec['compareDocumentPosition']-!_0x1423dd['compareDocumentPosition'];
return _0x51aff7?_0x51aff7:(_0x51aff7=(_0xd796ec['ownerDocument']||_0xd796ec)===(_0x1423dd['ownerDocument']||_0x1423dd)?_0xd796ec['compareDocumentPosition'](_0x1423dd):0x1,0x1&_0x51aff7||!_0x46b2d5['sortDetached']&&_0x1423dd['compareDocumentPosition'](_0xd796ec)===_0x51aff7?_0xd796ec===_0x18cc9e||_0xd796ec['ownerDocument']===_0x446e46&&_0x390458(_0x446e46,_0xd796ec)?-0x1:_0x1423dd===_0x18cc9e||_0x1423dd['ownerDocument']===_0x446e46&&_0x390458(_0x446e46,_0x1423dd)?0x1:_0x3afb9c?_0x4b91aa(_0x3afb9c,_0xd796ec)-_0x4b91aa(_0x3afb9c,_0x1423dd):0x0:0x4&_0x51aff7?-0x1:0x1);

}:function(_0x2c13f4,_0x123c21){
if(_0x2c13f4===_0x123c21)return _0x502a16=!0x0,0x0;
var _0x11fe2b,_0x3c1933=0x0;
_0x11fe2b=_0x2c13f4['parentNode'];
var _0x530a18=_0x123c21['parentNode'],_0x2d2c7a=[_0x2c13f4],_0x30e69e=[_0x123c21];
if(!_0x11fe2b||!_0x530a18)return _0x2c13f4===_0x18cc9e?-0x1:_0x123c21===_0x18cc9e?0x1:_0x11fe2b?-0x1:_0x530a18?0x1:_0x3afb9c?_0x4b91aa(_0x3afb9c,_0x2c13f4)-_0x4b91aa(_0x3afb9c,_0x123c21):0x0;
if(_0x11fe2b===_0x530a18)return _0x3bf838(_0x2c13f4,_0x123c21);
for(_0x11fe2b=_0x2c13f4;
_0x11fe2b=_0x11fe2b['parentNode'];
)_0x2d2c7a['unshift'](_0x11fe2b);
for(_0x11fe2b=_0x123c21;
_0x11fe2b=_0x11fe2b['parentNode'];
)_0x30e69e['unshift'](_0x11fe2b);
for(;
_0x2d2c7a[_0x3c1933]===_0x30e69e[_0x3c1933];
)_0x3c1933++;
return _0x3c1933?_0x3bf838(_0x2d2c7a[_0x3c1933],_0x30e69e[_0x3c1933]):_0x2d2c7a[_0x3c1933]===_0x446e46?-0x1:_0x30e69e[_0x3c1933]===_0x446e46?0x1:0x0;

},_0x18cc9e):_0x18cc9e;

};
_0x337858['matches']=function(_0x13bb0e,_0x518a88){
return _0x337858(_0x13bb0e,null,null,_0x518a88);

};
_0x337858['matchesSelector']=function(_0x16afec,_0x440eed){
if((_0x16afec['ownerDocument']||_0x16afec)!==_0x18cc9e&&_0x4f6ba3(_0x16afec),_0x440eed=_0x440eed['replace'](_0x18fe17,'=\x27$1\x27]'),_0x46b2d5['matchesSelector']&&_0x5a606e&&!_0x5cb7f0[_0x440eed+'\x20']&&(!_0x193d5f||!_0x193d5f['test'](_0x440eed))&&(!_0xcde18a||!_0xcde18a['test'](_0x440eed)))try{
var _0x24365e=_0x4c2b90['call'](_0x16afec,_0x440eed);
if(_0x24365e||_0x46b2d5['disconnectedMatch']||_0x16afec['document']&&0xb!==_0x16afec['document']['nodeType'])return _0x24365e;

}catch(_0x55840d){

}return 0x0<_0x337858(_0x440eed,_0x18cc9e,null,[_0x16afec])['length'];

};
_0x337858['contains']=function(_0x405041,_0x545678){
return(_0x405041['ownerDocument']||_0x405041)!==_0x18cc9e&&_0x4f6ba3(_0x405041),_0x390458(_0x405041,_0x545678);

};
_0x337858['attr']=function(_0x3f8ba2,_0x184f12){
(_0x3f8ba2['ownerDocument']||_0x3f8ba2)!==_0x18cc9e&&_0x4f6ba3(_0x3f8ba2);
var _0x3dcbd3=_0x5836f8['attrHandle'][_0x184f12['toLowerCase']()],_0x3dcbd3=_0x3dcbd3&&_0x5b48e6['call'](_0x5836f8['attrHandle'],_0x184f12['toLowerCase']())?_0x3dcbd3(_0x3f8ba2,_0x184f12,!_0x5a606e):void 0x0;
return void 0x0!==_0x3dcbd3?_0x3dcbd3:_0x46b2d5['attributes']||!_0x5a606e?_0x3f8ba2['getAttribute'](_0x184f12):(_0x3dcbd3=_0x3f8ba2['getAttributeNode'](_0x184f12))&&_0x3dcbd3['specified']?_0x3dcbd3['value']:null;

};
_0x337858['escape']=function(_0x52cdfb){
return(_0x52cdfb+'')['replace'](_0x2fde14,_0x5b7ef8);

};
_0x337858['error']=function(_0x33afb0){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x33afb0);

};
_0x337858['uniqueSort']=function(_0x42f81a){
var _0x56c60c,_0x2ac2f7=[],_0x3fab6b=0x0,_0x3a79f6=0x0;
if(_0x502a16=!_0x46b2d5['detectDuplicates'],_0x3afb9c=!_0x46b2d5['sortStable']&&_0x42f81a['slice'](0x0),_0x42f81a['sort'](_0x35ce38),_0x502a16){
for(;
_0x56c60c=_0x42f81a[_0x3a79f6++];
)_0x56c60c===_0x42f81a[_0x3a79f6]&&(_0x3fab6b=_0x2ac2f7['push'](_0x3a79f6));
for(;
_0x3fab6b--;
)_0x42f81a['splice'](_0x2ac2f7[_0x3fab6b],0x1);

}return _0x3afb9c=null,_0x42f81a;

};
_0x5d9103=_0x337858['getText']=function(_0x494a6c){
var _0x330540,_0x257ee8='',_0x42004a=0x0;
if(_0x330540=_0x494a6c['nodeType'])if(0x1===_0x330540||0x9===_0x330540||0xb===_0x330540){
if('string'==typeof _0x494a6c['textContent'])return _0x494a6c['textContent'];
for(_0x494a6c=_0x494a6c['firstChild'];
_0x494a6c;
_0x494a6c=_0x494a6c['nextSibling'])_0x257ee8+=_0x5d9103(_0x494a6c);

}else{
if(0x3===_0x330540||0x4===_0x330540)return _0x494a6c['nodeValue'];

}else for(;
_0x330540=_0x494a6c[_0x42004a++];
)_0x257ee8+=_0x5d9103(_0x330540);
return _0x257ee8;

};
_0x5836f8=_0x337858['selectors']={
'cacheLength':0x32,'createPseudo':_0x1472f6,'match':_0x5e089c,'attrHandle':{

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
'ATTR':function(_0x47146a){
return _0x47146a[0x1]=_0x47146a[0x1]['replace'](_0x9cdc9a,_0x22610b),_0x47146a[0x3]=(_0x47146a[0x3]||_0x47146a[0x4]||_0x47146a[0x5]||'')['replace'](_0x9cdc9a,_0x22610b),'~='===_0x47146a[0x2]&&(_0x47146a[0x3]='\x20'+_0x47146a[0x3]+'\x20'),_0x47146a['slice'](0x0,0x4);

},'CHILD':function(_0x5c8259){
return _0x5c8259[0x1]=_0x5c8259[0x1]['toLowerCase'](),'nth'===_0x5c8259[0x1]['slice'](0x0,0x3)?(_0x5c8259[0x3]||_0x337858['error'](_0x5c8259[0x0]),_0x5c8259[0x4]=+(_0x5c8259[0x4]?_0x5c8259[0x5]+(_0x5c8259[0x6]||0x1):0x2*('even'===_0x5c8259[0x3]||'odd'===_0x5c8259[0x3])),_0x5c8259[0x5]=+(_0x5c8259[0x7]+_0x5c8259[0x8]||'odd'===_0x5c8259[0x3])):_0x5c8259[0x3]&&_0x337858['error'](_0x5c8259[0x0]),_0x5c8259;

},'PSEUDO':function(_0x1b2936){
var _0x153b4c,_0x11d65e=!_0x1b2936[0x6]&&_0x1b2936[0x2];
return _0x5e089c['CHILD']['test'](_0x1b2936[0x0])?null:(_0x1b2936[0x3]?_0x1b2936[0x2]=_0x1b2936[0x4]||_0x1b2936[0x5]||'':_0x11d65e&&_0x304b40['test'](_0x11d65e)&&(_0x153b4c=_0x25733e(_0x11d65e,!0x0))&&(_0x153b4c=_0x11d65e['indexOf'](')',_0x11d65e['length']-_0x153b4c)-_0x11d65e['length'])&&(_0x1b2936[0x0]=_0x1b2936[0x0]['slice'](0x0,_0x153b4c),_0x1b2936[0x2]=_0x11d65e['slice'](0x0,_0x153b4c)),_0x1b2936['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x22e7d7){
var _0x323c34=_0x22e7d7['replace'](_0x9cdc9a,_0x22610b)['toLowerCase']();
return'*'===_0x22e7d7?function(){
return!0x0;

}:function(_0x3931df){
return _0x3931df['nodeName']&&_0x3931df['nodeName']['toLowerCase']()===_0x323c34;

};

},'CLASS':function(_0xdcbcb){
var _0x549bff=_0x5a12a2[_0xdcbcb+'\x20'];
return _0x549bff||(_0x549bff=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0xdcbcb+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x5a12a2(_0xdcbcb,function(_0x5408e6){
return _0x549bff['test']('string'==typeof _0x5408e6['className']&&_0x5408e6['className']||'undefined'!=typeof _0x5408e6['getAttribute']&&_0x5408e6['getAttribute']('class')||'');

});

},'ATTR':function(_0x1c92fd,_0x2a927d,_0x39aa83){
return function(_0x88e41f){
_0x88e41f=_0x337858['attr'](_0x88e41f,_0x1c92fd);
return null==_0x88e41f?'!='===_0x2a927d:!_0x2a927d||(_0x88e41f+='','='===_0x2a927d?_0x88e41f===_0x39aa83:'!='===_0x2a927d?_0x88e41f!==_0x39aa83:'^='===_0x2a927d?_0x39aa83&&0x0===_0x88e41f['indexOf'](_0x39aa83):'*='===_0x2a927d?_0x39aa83&&-0x1<_0x88e41f['indexOf'](_0x39aa83):'$='===_0x2a927d?_0x39aa83&&_0x88e41f['slice'](-_0x39aa83['length'])===_0x39aa83:'~='===_0x2a927d?-0x1<('\x20'+_0x88e41f['replace'](_0x9eeb94,'\x20')+'\x20')['indexOf'](_0x39aa83):'|='===_0x2a927d&&(_0x88e41f===_0x39aa83||_0x88e41f['slice'](0x0,_0x39aa83['length']+0x1)===_0x39aa83+'-'));

};

},'CHILD':function(_0x4c590f,_0x1e18b9,_0x4f8032,_0x4c53ba,_0x3db8fd){
var _0x126749='nth'!==_0x4c590f['slice'](0x0,0x3),_0x4a9c7c='last'!==_0x4c590f['slice'](-0x4),_0x29246e='of-type'===_0x1e18b9;
return 0x1===_0x4c53ba&&0x0===_0x3db8fd?function(_0x3f4c6f){
return!!_0x3f4c6f['parentNode'];

}:function(_0x78a0c5,_0x3c1175,_0x41d99c){
var _0x9d5547,_0x2ea600,_0x2391f8,_0x198557,_0x4c241b,_0x11c311;
_0x3c1175=_0x126749!==_0x4a9c7c?'nextSibling':'previousSibling';
var _0x1bec27=_0x78a0c5['parentNode'],_0x51da96=_0x29246e&&_0x78a0c5['nodeName']['toLowerCase']();
_0x41d99c=!_0x41d99c&&!_0x29246e;
var _0x29f6ae=!0x1;
if(_0x1bec27){
if(_0x126749){
for(;
_0x3c1175;
){
for(_0x198557=_0x78a0c5;
_0x198557=_0x198557[_0x3c1175];
)if(_0x29246e?_0x198557['nodeName']['toLowerCase']()===_0x51da96:0x1===_0x198557['nodeType'])return!0x1;
_0x11c311=_0x3c1175='only'===_0x4c590f&&!_0x11c311&&'nextSibling';

}return!0x0;

}if(_0x11c311=[_0x4a9c7c?_0x1bec27['firstChild']:_0x1bec27['lastChild']],_0x4a9c7c&&_0x41d99c){
_0x198557=_0x1bec27;
_0x2391f8=_0x198557[_0x1a6f40]||(_0x198557[_0x1a6f40]={

});
_0x2ea600=_0x2391f8[_0x198557['uniqueID']]||(_0x2391f8[_0x198557['uniqueID']]={

});
_0x9d5547=_0x2ea600[_0x4c590f]||[];
_0x29f6ae=(_0x4c241b=_0x9d5547[0x0]===_0x300177&&_0x9d5547[0x1])&&_0x9d5547[0x2];
for(_0x198557=_0x4c241b&&_0x1bec27['childNodes'][_0x4c241b];
_0x198557=++_0x4c241b&&_0x198557&&_0x198557[_0x3c1175]||(_0x29f6ae=_0x4c241b=0x0)||_0x11c311['pop']();
)if(0x1===_0x198557['nodeType']&&++_0x29f6ae&&_0x198557===_0x78a0c5){
_0x2ea600[_0x4c590f]=[_0x300177,_0x4c241b,_0x29f6ae];
break;

}
}else if(_0x41d99c&&(_0x198557=_0x78a0c5,_0x2391f8=_0x198557[_0x1a6f40]||(_0x198557[_0x1a6f40]={

}),_0x2ea600=_0x2391f8[_0x198557['uniqueID']]||(_0x2391f8[_0x198557['uniqueID']]={

}),_0x9d5547=_0x2ea600[_0x4c590f]||[],_0x4c241b=_0x9d5547[0x0]===_0x300177&&_0x9d5547[0x1],_0x29f6ae=_0x4c241b),!0x1===_0x29f6ae)for(;
(_0x198557=++_0x4c241b&&_0x198557&&_0x198557[_0x3c1175]||(_0x29f6ae=_0x4c241b=0x0)||_0x11c311['pop']())&&(!(_0x29246e?_0x198557['nodeName']['toLowerCase']()===_0x51da96:0x1===_0x198557['nodeType'])||!++_0x29f6ae||!(_0x41d99c&&(_0x2391f8=_0x198557[_0x1a6f40]||(_0x198557[_0x1a6f40]={

}),_0x2ea600=_0x2391f8[_0x198557['uniqueID']]||(_0x2391f8[_0x198557['uniqueID']]={

}),_0x2ea600[_0x4c590f]=[_0x300177,_0x29f6ae]),_0x198557===_0x78a0c5));
);
return _0x29f6ae-=_0x3db8fd,_0x29f6ae===_0x4c53ba||0x0===_0x29f6ae%_0x4c53ba&&0x0<=_0x29f6ae/_0x4c53ba;

}
};

},'PSEUDO':function(_0x5afe7b,_0x174b04){
var _0x2282b8,_0x1217d0=_0x5836f8['pseudos'][_0x5afe7b]||_0x5836f8['setFilters'][_0x5afe7b['toLowerCase']()]||_0x337858['error']('unsupported\x20pseudo:\x20'+_0x5afe7b);
return _0x1217d0[_0x1a6f40]?_0x1217d0(_0x174b04):0x1<_0x1217d0['length']?(_0x2282b8=[_0x5afe7b,_0x5afe7b,'',_0x174b04],_0x5836f8['setFilters']['hasOwnProperty'](_0x5afe7b['toLowerCase']())?_0x1472f6(function(_0x285a32,_0x19f8b8){
for(var _0x4becd3,_0xaaa235=_0x1217d0(_0x285a32,_0x174b04),_0x41ab3d=_0xaaa235['length'];
_0x41ab3d--;
)_0x4becd3=_0x4b91aa(_0x285a32,_0xaaa235[_0x41ab3d]),_0x285a32[_0x4becd3]=!(_0x19f8b8[_0x4becd3]=_0xaaa235[_0x41ab3d]);

}):function(_0x1a2247){
return _0x1217d0(_0x1a2247,0x0,_0x2282b8);

}):_0x1217d0;

}
},'pseudos':{
'not':_0x1472f6(function(_0x266229){
var _0x2997d2=[],_0x39dcdd=[],_0x275301=_0x1a7943(_0x266229['replace'](_0x42d61f,'$1'));
return _0x275301[_0x1a6f40]?_0x1472f6(function(_0x69c127,_0x2297f3,_0x442afb,_0xc4bf25){
var _0x2f6442;
_0x442afb=_0x275301(_0x69c127,null,_0xc4bf25,[]);
for(_0xc4bf25=_0x69c127['length'];
_0xc4bf25--;
)(_0x2f6442=_0x442afb[_0xc4bf25])&&(_0x69c127[_0xc4bf25]=!(_0x2297f3[_0xc4bf25]=_0x2f6442));

}):function(_0x5639ed,_0x515216,_0x8123a6){
return _0x2997d2[0x0]=_0x5639ed,_0x275301(_0x2997d2,null,_0x8123a6,_0x39dcdd),_0x2997d2[0x0]=null,!_0x39dcdd['pop']();

};

}),'has':_0x1472f6(function(_0x23f3a6){
return function(_0x1768d4){
return 0x0<_0x337858(_0x23f3a6,_0x1768d4)['length'];

};

}),'contains':_0x1472f6(function(_0x50dedd){
return _0x50dedd=_0x50dedd['replace'](_0x9cdc9a,_0x22610b),function(_0x4d2e26){
return-0x1<(_0x4d2e26['textContent']||_0x4d2e26['innerText']||_0x5d9103(_0x4d2e26))['indexOf'](_0x50dedd);

};

}),'lang':_0x1472f6(function(_0x11a981){
return _0x30e27b['test'](_0x11a981||'')||_0x337858['error']('unsupported\x20lang:\x20'+_0x11a981),_0x11a981=_0x11a981['replace'](_0x9cdc9a,_0x22610b)['toLowerCase'](),function(_0x361bce){
var _0x3b44a5;
do if(_0x3b44a5=_0x5a606e?_0x361bce['lang']:_0x361bce['getAttribute']('xml:lang')||_0x361bce['getAttribute']('lang'))return _0x3b44a5=_0x3b44a5['toLowerCase'](),_0x3b44a5===_0x11a981||0x0===_0x3b44a5['indexOf'](_0x11a981+'-');
while((_0x361bce=_0x361bce['parentNode'])&&0x1===_0x361bce['nodeType']);
return!0x1;

};

}),'target':function(_0x1d44b8){
var _0x5099d4=_0x333695['location']&&_0x333695['location']['hash'];
return _0x5099d4&&_0x5099d4['slice'](0x1)===_0x1d44b8['id'];

},'root':function(_0x4bd8cf){
return _0x4bd8cf===_0xe9d0fe;

},'focus':function(_0x12c3a9){
return _0x12c3a9===_0x18cc9e['activeElement']&&(!_0x18cc9e['hasFocus']||_0x18cc9e['hasFocus']())&&!(!_0x12c3a9['type']&&!_0x12c3a9['href']&&!~_0x12c3a9['tabIndex']);

},'enabled':_0x4c946c(!0x1),'disabled':_0x4c946c(!0x0),'checked':function(_0x20e831){
var _0x41b39f=_0x20e831['nodeName']['toLowerCase']();
return'input'===_0x41b39f&&!!_0x20e831['checked']||'option'===_0x41b39f&&!!_0x20e831['selected'];

},'selected':function(_0x21f916){
return _0x21f916['parentNode']&&_0x21f916['parentNode']['selectedIndex'],!0x0===_0x21f916['selected'];

},'empty':function(_0x10ba6d){
for(_0x10ba6d=_0x10ba6d['firstChild'];
_0x10ba6d;
_0x10ba6d=_0x10ba6d['nextSibling'])if(0x6>_0x10ba6d['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x2e0702){
return!_0x5836f8['pseudos']['empty'](_0x2e0702);

},'header':function(_0x4ee8a1){
return _0x5d1224['test'](_0x4ee8a1['nodeName']);

},'input':function(_0x5dc1a5){
return _0x5dfb2b['test'](_0x5dc1a5['nodeName']);

},'button':function(_0x1e8646){
var _0xbf6328=_0x1e8646['nodeName']['toLowerCase']();
return'input'===_0xbf6328&&'button'===_0x1e8646['type']||'button'===_0xbf6328;

},'text':function(_0x8d4954){
var _0x4df38a;
return'input'===_0x8d4954['nodeName']['toLowerCase']()&&'text'===_0x8d4954['type']&&(null==(_0x4df38a=_0x8d4954['getAttribute']('type'))||'text'===_0x4df38a['toLowerCase']());

},'first':_0x2e1c0a(function(){
return[0x0];

}),'last':_0x2e1c0a(function(_0x23ce46,_0x2176d8){
return[_0x2176d8-0x1];

}),'eq':_0x2e1c0a(function(_0x469c2a,_0x50e126,_0x29604e){
return[0x0>_0x29604e?_0x29604e+_0x50e126:_0x29604e];

}),'even':_0x2e1c0a(function(_0x3f1463,_0x14ced6){
for(var _0x306928=0x0;
_0x306928<_0x14ced6;
_0x306928+=0x2)_0x3f1463['push'](_0x306928);
return _0x3f1463;

}),'odd':_0x2e1c0a(function(_0x5d41f8,_0x48664a){
for(var _0x3e5481=0x1;
_0x3e5481<_0x48664a;
_0x3e5481+=0x2)_0x5d41f8['push'](_0x3e5481);
return _0x5d41f8;

}),'lt':_0x2e1c0a(function(_0x17e0e5,_0x56c2b4,_0x50a7ce){
for(_0x56c2b4=0x0>_0x50a7ce?_0x50a7ce+_0x56c2b4:_0x50a7ce;
0x0<=--_0x56c2b4;
)_0x17e0e5['push'](_0x56c2b4);
return _0x17e0e5;

}),'gt':_0x2e1c0a(function(_0x5d78f8,_0x27e63a,_0x271c77){
for(_0x271c77=0x0>_0x271c77?_0x271c77+_0x27e63a:_0x271c77;
++_0x271c77<_0x27e63a;
)_0x5d78f8['push'](_0x271c77);
return _0x5d78f8;

})
}
};
_0x5836f8['pseudos']['nth']=_0x5836f8['pseudos']['eq'];
for(_0x5c28c0 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x5836f8['pseudos'][_0x5c28c0]=_0x46c240(_0x5c28c0);
for(_0x5c28c0 in{
'submit':!0x0,'reset':!0x0
})_0x5836f8['pseudos'][_0x5c28c0]=_0x4347dd(_0x5c28c0);
_0x41d8d7['prototype']=_0x5836f8['filters']=_0x5836f8['pseudos'];
_0x5836f8['setFilters']=new _0x41d8d7();
_0x25733e=_0x337858['tokenize']=function(_0x508ecb,_0xed7c04){
var _0x1bc5d7,_0x56eb5b,_0x1a9339,_0x4545ea,_0x13e415,_0xb4be8f,_0x50578b;
if(_0x13e415=_0x5528b6[_0x508ecb+'\x20'])return _0xed7c04?0x0:_0x13e415['slice'](0x0);
_0x13e415=_0x508ecb;
_0xb4be8f=[];
for(_0x50578b=_0x5836f8['preFilter'];
_0x13e415;
){
_0x1bc5d7&&!(_0x56eb5b=_0x36b9a4['exec'](_0x13e415))||(_0x56eb5b&&(_0x13e415=_0x13e415['slice'](_0x56eb5b[0x0]['length'])||_0x13e415),_0xb4be8f['push'](_0x1a9339=[]));
_0x1bc5d7=!0x1;
(_0x56eb5b=_0x5657b5['exec'](_0x13e415))&&(_0x1bc5d7=_0x56eb5b['shift'](),_0x1a9339['push']({
'value':_0x1bc5d7,'type':_0x56eb5b[0x0]['replace'](_0x42d61f,'\x20')
}),_0x13e415=_0x13e415['slice'](_0x1bc5d7['length']));
for(_0x4545ea in _0x5836f8['filter'])!(_0x56eb5b=_0x5e089c[_0x4545ea]['exec'](_0x13e415))||_0x50578b[_0x4545ea]&&!(_0x56eb5b=_0x50578b[_0x4545ea](_0x56eb5b))||(_0x1bc5d7=_0x56eb5b['shift'](),_0x1a9339['push']({
'value':_0x1bc5d7,'type':_0x4545ea,'matches':_0x56eb5b
}),_0x13e415=_0x13e415['slice'](_0x1bc5d7['length']));
if(!_0x1bc5d7)break;

}return _0xed7c04?_0x13e415['length']:_0x13e415?_0x337858['error'](_0x508ecb):_0x5528b6(_0x508ecb,_0xb4be8f)['slice'](0x0);

};
_0x59a4d5=(_0x1a7943=_0x337858['compile']=function(_0x338de2,_0x47a10f){
var _0x3daa2d,_0xea08f9=[],_0x3e6c90=[],_0x35dbf1=_0x5cb7f0[_0x338de2+'\x20'];
if(!_0x35dbf1){
_0x47a10f||(_0x47a10f=_0x25733e(_0x338de2));
for(_0x3daa2d=_0x47a10f['length'];
_0x3daa2d--;
)_0x35dbf1=_0x4b94b5(_0x47a10f[_0x3daa2d]),_0x35dbf1[_0x1a6f40]?_0xea08f9['push'](_0x35dbf1):_0x3e6c90['push'](_0x35dbf1);
_0x3daa2d=_0x5cb7f0;
var _0x157bdf=0x0<_0xea08f9['length'],_0x8639a5=0x0<_0x3e6c90['length'],_0x35dbf1=function(_0x185386,_0x2f5f2b,_0x307ab9,_0x2a5a81,_0x1c0b15){
var _0x4951f2,_0x51246e,_0xe2f18d,_0x31ac31=0x0,_0x18c53f='0',_0x27b38c=_0x185386&&[],_0x298e5d=[],_0x1d6cef=_0x3d286f,_0x580ccd=_0x185386||_0x8639a5&&_0x5836f8['find']['TAG']('*',_0x1c0b15),_0x5b5c14=_0x300177+=null==_0x1d6cef?0x1:Math['random']()||0.1,_0x4d872a=_0x580ccd['length'];
for(_0x1c0b15&&(_0x3d286f=_0x2f5f2b===_0x18cc9e||_0x2f5f2b||_0x1c0b15);
_0x18c53f!==_0x4d872a&&null!=(_0x4951f2=_0x580ccd[_0x18c53f]);
_0x18c53f++){
if(_0x8639a5&&_0x4951f2){
_0x51246e=0x0;
for(_0x2f5f2b||_0x4951f2['ownerDocument']===_0x18cc9e||(_0x4f6ba3(_0x4951f2),_0x307ab9=!_0x5a606e);
_0xe2f18d=_0x3e6c90[_0x51246e++];
)if(_0xe2f18d(_0x4951f2,_0x2f5f2b||_0x18cc9e,_0x307ab9)){
_0x2a5a81['push'](_0x4951f2);
break;

}_0x1c0b15&&(_0x300177=_0x5b5c14);

}_0x157bdf&&((_0x4951f2=!_0xe2f18d&&_0x4951f2)&&_0x31ac31--,_0x185386&&_0x27b38c['push'](_0x4951f2));

}if(_0x31ac31+=_0x18c53f,_0x157bdf&&_0x18c53f!==_0x31ac31){
for(_0x51246e=0x0;
_0xe2f18d=_0xea08f9[_0x51246e++];
)_0xe2f18d(_0x27b38c,_0x298e5d,_0x2f5f2b,_0x307ab9);
if(_0x185386){
if(0x0<_0x31ac31)for(;
_0x18c53f--;
)_0x27b38c[_0x18c53f]||_0x298e5d[_0x18c53f]||(_0x298e5d[_0x18c53f]=_0x3b2bdd['call'](_0x2a5a81));
_0x298e5d=_0x4f73f7(_0x298e5d);

}_0x120830['apply'](_0x2a5a81,_0x298e5d);
_0x1c0b15&&!_0x185386&&0x0<_0x298e5d['length']&&0x1<_0x31ac31+_0xea08f9['length']&&_0x337858['uniqueSort'](_0x2a5a81);

}return _0x1c0b15&&(_0x300177=_0x5b5c14,_0x3d286f=_0x1d6cef),_0x27b38c;

},_0x35dbf1=_0x157bdf?_0x1472f6(_0x35dbf1):_0x35dbf1,_0x35dbf1=_0x3daa2d(_0x338de2,_0x35dbf1);
_0x35dbf1['selector']=_0x338de2;

}return _0x35dbf1;

},_0x2b3b3f=_0x337858['select']=function(_0x4844e5,_0x235e30,_0x4edebe,_0x853acb){
var _0x3edd8a,_0x1cef9c,_0x12c45b,_0x3cbb51,_0x168595,_0x195f5e='function'==typeof _0x4844e5&&_0x4844e5,_0x1428bc=!_0x853acb&&_0x25733e(_0x4844e5=_0x195f5e['selector']||_0x4844e5);
if(_0x4edebe=_0x4edebe||[],0x1===_0x1428bc['length']){
if(_0x1cef9c=_0x1428bc[0x0]=_0x1428bc[0x0]['slice'](0x0),0x2<_0x1cef9c['length']&&'ID'===(_0x12c45b=_0x1cef9c[0x0])['type']&&0x9===_0x235e30['nodeType']&&_0x5a606e&&_0x5836f8['relative'][_0x1cef9c[0x1]['type']]){
if(_0x235e30=(_0x5836f8['find']['ID'](_0x12c45b['matches'][0x0]['replace'](_0x9cdc9a,_0x22610b),_0x235e30)||[])[0x0],!_0x235e30)return _0x4edebe;
_0x195f5e&&(_0x235e30=_0x235e30['parentNode']);
_0x4844e5=_0x4844e5['slice'](_0x1cef9c['shift']()['value']['length']);

}for(_0x3edd8a=_0x5e089c['needsContext']['test'](_0x4844e5)?0x0:_0x1cef9c['length'];
_0x3edd8a--&&!(_0x12c45b=_0x1cef9c[_0x3edd8a],_0x5836f8['relative'][_0x3cbb51=_0x12c45b['type']]);
)if((_0x168595=_0x5836f8['find'][_0x3cbb51])&&(_0x853acb=_0x168595(_0x12c45b['matches'][0x0]['replace'](_0x9cdc9a,_0x22610b),_0x146fe6['test'](_0x1cef9c[0x0]['type'])&&_0x5a9fbb(_0x235e30['parentNode'])||_0x235e30))){
if(_0x1cef9c['splice'](_0x3edd8a,0x1),_0x4844e5=_0x853acb['length']&&_0x175dc3(_0x1cef9c),!_0x4844e5)return _0x120830['apply'](_0x4edebe,_0x853acb),_0x4edebe;
break;

}
}return(_0x195f5e||_0x1a7943(_0x4844e5,_0x1428bc))(_0x853acb,_0x235e30,!_0x5a606e,_0x4edebe,!_0x235e30||_0x146fe6['test'](_0x4844e5)&&_0x5a9fbb(_0x235e30['parentNode'])||_0x235e30),_0x4edebe;

},_0x46b2d5['sortStable']=_0x1a6f40['split']('')['sort'](_0x35ce38)['join']('')===_0x1a6f40,_0x46b2d5['detectDuplicates']=!!_0x502a16,_0x4f6ba3(),_0x46b2d5['sortDetached']=_0x29cc1a(function(_0x2bcaed){
return 0x1&_0x2bcaed['compareDocumentPosition'](_0x18cc9e['createElement']('fieldset'));

}),_0x29cc1a(function(_0x1206d8){
return _0x1206d8['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x1206d8['firstChild']['getAttribute']('href');

})||_0x5cdef4('type|href|height|width',function(_0x20c829,_0x1cc5db,_0x5d7a17){
if(!_0x5d7a17)return _0x20c829['getAttribute'](_0x1cc5db,'type'===_0x1cc5db['toLowerCase']()?0x1:0x2);

}),_0x46b2d5['attributes']&&_0x29cc1a(function(_0x300cf7){
return _0x300cf7['innerHTML']='<input/>',_0x300cf7['firstChild']['setAttribute']('value',''),''===_0x300cf7['firstChild']['getAttribute']('value');

})||_0x5cdef4('value',function(_0x250150,_0x13a7fb,_0x203e28){
if(!_0x203e28&&'input'===_0x250150['nodeName']['toLowerCase']())return _0x250150['defaultValue'];

}),_0x29cc1a(function(_0x47b5a2){
return null==_0x47b5a2['getAttribute']('disabled');

})||_0x5cdef4('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x517592,_0x4e2433,_0x13c035){
var _0x169016;
if(!_0x13c035)return!0x0===_0x517592[_0x4e2433]?_0x4e2433['toLowerCase']():(_0x169016=_0x517592['getAttributeNode'](_0x4e2433))&&_0x169016['specified']?_0x169016['value']:null;

}),_0x337858);
_0x511a65['find']=_0x59a4d5;
_0x511a65['expr']=_0x59a4d5['selectors'];
_0x511a65['expr'][':']=_0x511a65['expr']['pseudos'];
_0x511a65['uniqueSort']=_0x511a65['unique']=_0x59a4d5['uniqueSort'];
_0x511a65['text']=_0x59a4d5['getText'];
_0x511a65['isXMLDoc']=_0x59a4d5['isXML'];
_0x511a65['contains']=_0x59a4d5['contains'];
_0x511a65['escapeSelector']=_0x59a4d5['escape'];
var _0x32915e=function(_0x169f8f,_0x4726bd,_0x584c03){
for(var _0x1e7a2e=[],_0x528069=void 0x0!==_0x584c03;
(_0x169f8f=_0x169f8f[_0x4726bd])&&0x9!==_0x169f8f['nodeType'];
)if(0x1===_0x169f8f['nodeType']){
if(_0x528069&&_0x511a65(_0x169f8f)['is'](_0x584c03))break;
_0x1e7a2e['push'](_0x169f8f);

}return _0x1e7a2e;

},_0x20e183=function(_0x340771,_0x1c17a3){
for(var _0x3bd42b=[];
_0x340771;
_0x340771=_0x340771['nextSibling'])0x1===_0x340771['nodeType']&&_0x340771!==_0x1c17a3&&_0x3bd42b['push'](_0x340771);
return _0x3bd42b;

},_0x45b65f=_0x511a65['expr']['match']['needsContext'],_0x1ae2be=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x5e3fd6=/^.[^:#\[\.,]*$/;
_0x511a65['filter']=function(_0x5a1a18,_0x16070b,_0x43981e){
var _0x39c2ee=_0x16070b[0x0];
return _0x43981e&&(_0x5a1a18=':not('+_0x5a1a18+')'),0x1===_0x16070b['length']&&0x1===_0x39c2ee['nodeType']?_0x511a65['find']['matchesSelector'](_0x39c2ee,_0x5a1a18)?[_0x39c2ee]:[]:_0x511a65['find']['matches'](_0x5a1a18,_0x511a65['grep'](_0x16070b,function(_0x2937ee){
return 0x1===_0x2937ee['nodeType'];

}));

};
_0x511a65['fn']['extend']({
'find':function(_0x5d23e1){
var _0x5b2c80,_0x1baad1,_0x29b254=this['length'],_0x268ca8=this;
if('string'!=typeof _0x5d23e1)return this['pushStack'](_0x511a65(_0x5d23e1)['filter'](function(){
for(_0x5b2c80=0x0;
_0x5b2c80<_0x29b254;
_0x5b2c80++)if(_0x511a65['contains'](_0x268ca8[_0x5b2c80],this))return!0x0;

}));
_0x1baad1=this['pushStack']([]);
for(_0x5b2c80=0x0;
_0x5b2c80<_0x29b254;
_0x5b2c80++)_0x511a65['find'](_0x5d23e1,_0x268ca8[_0x5b2c80],_0x1baad1);
return 0x1<_0x29b254?_0x511a65['uniqueSort'](_0x1baad1):_0x1baad1;

},'filter':function(_0x393efa){
return this['pushStack'](_0x1bd910(this,_0x393efa||[],!0x1));

},'not':function(_0xd8a90d){
return this['pushStack'](_0x1bd910(this,_0xd8a90d||[],!0x0));

},'is':function(_0x170a3b){
return!!_0x1bd910(this,'string'==typeof _0x170a3b&&_0x45b65f['test'](_0x170a3b)?_0x511a65(_0x170a3b):_0x170a3b||[],!0x1)['length'];

}
});
var _0x59cecd,_0x3644b9=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x511a65['fn']['init']=function(_0x1a112a,_0x2e1a8e,_0x372680){
var _0x2f4a5e,_0x1027d0;
if(!_0x1a112a)return this;
if(_0x372680=_0x372680||_0x59cecd,'string'==typeof _0x1a112a){
if(_0x2f4a5e='<'===_0x1a112a[0x0]&&'>'===_0x1a112a[_0x1a112a['length']-0x1]&&0x3<=_0x1a112a['length']?[null,_0x1a112a,null]:_0x3644b9['exec'](_0x1a112a),!_0x2f4a5e||!_0x2f4a5e[0x1]&&_0x2e1a8e)return!_0x2e1a8e||_0x2e1a8e['jquery']?(_0x2e1a8e||_0x372680)['find'](_0x1a112a):this['constructor'](_0x2e1a8e)['find'](_0x1a112a);
if(_0x2f4a5e[0x1]){
if(_0x2e1a8e=_0x2e1a8e instanceof _0x511a65?_0x2e1a8e[0x0]:_0x2e1a8e,_0x511a65['merge'](this,_0x511a65['parseHTML'](_0x2f4a5e[0x1],_0x2e1a8e&&_0x2e1a8e['nodeType']?_0x2e1a8e['ownerDocument']||_0x2e1a8e:_0x5b44cf,!0x0)),_0x1ae2be['test'](_0x2f4a5e[0x1])&&_0x511a65['isPlainObject'](_0x2e1a8e))for(_0x2f4a5e in _0x2e1a8e)_0x511a65['isFunction'](this[_0x2f4a5e])?this[_0x2f4a5e](_0x2e1a8e[_0x2f4a5e]):this['attr'](_0x2f4a5e,_0x2e1a8e[_0x2f4a5e]);
return this;

}return _0x1027d0=_0x5b44cf['getElementById'](_0x2f4a5e[0x2]),_0x1027d0&&(this[0x0]=_0x1027d0,this['length']=0x1),this;

}return _0x1a112a['nodeType']?(this[0x0]=_0x1a112a,this['length']=0x1,this):_0x511a65['isFunction'](_0x1a112a)?void 0x0!==_0x372680['ready']?_0x372680['ready'](_0x1a112a):_0x1a112a(_0x511a65):_0x511a65['makeArray'](_0x1a112a,this);

})['prototype']=_0x511a65['fn'];
_0x59cecd=_0x511a65(_0x5b44cf);
var _0x31c4ff=/^(?:parents|prev(?:Until|All))/,_0x28838c={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x511a65['fn']['extend']({
'has':function(_0x531599){
var _0x549a4b=_0x511a65(_0x531599,this),_0x24f1a3=_0x549a4b['length'];
return this['filter'](function(){
for(var _0x3ef1e4=0x0;
_0x3ef1e4<_0x24f1a3;
_0x3ef1e4++)if(_0x511a65['contains'](this,_0x549a4b[_0x3ef1e4]))return!0x0;

});

},'closest':function(_0x1abf47,_0x3cfbd7){
var _0x4de347,_0xebd977=0x0,_0x2522b7=this['length'],_0x6fdf73=[],_0x8d0bf0='string'!=typeof _0x1abf47&&_0x511a65(_0x1abf47);
if(!_0x45b65f['test'](_0x1abf47))for(;
_0xebd977<_0x2522b7;
_0xebd977++)for(_0x4de347=this[_0xebd977];
_0x4de347&&_0x4de347!==_0x3cfbd7;
_0x4de347=_0x4de347['parentNode'])if(0xb>_0x4de347['nodeType']&&(_0x8d0bf0?-0x1<_0x8d0bf0['index'](_0x4de347):0x1===_0x4de347['nodeType']&&_0x511a65['find']['matchesSelector'](_0x4de347,_0x1abf47))){
_0x6fdf73['push'](_0x4de347);
break;

}return this['pushStack'](0x1<_0x6fdf73['length']?_0x511a65['uniqueSort'](_0x6fdf73):_0x6fdf73);

},'index':function(_0x4b9100){
return _0x4b9100?'string'==typeof _0x4b9100?_0x42b69c['call'](_0x511a65(_0x4b9100),this[0x0]):_0x42b69c['call'](this,_0x4b9100['jquery']?_0x4b9100[0x0]:_0x4b9100):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x2689a6,_0x1c9c28){
return this['pushStack'](_0x511a65['uniqueSort'](_0x511a65['merge'](this['get'](),_0x511a65(_0x2689a6,_0x1c9c28))));

},'addBack':function(_0x4702a6){
return this['add'](null==_0x4702a6?this['prevObject']:this['prevObject']['filter'](_0x4702a6));

}
});
_0x511a65['each']({
'parent':function(_0x29c329){
return(_0x29c329=_0x29c329['parentNode'])&&0xb!==_0x29c329['nodeType']?_0x29c329:null;

},'parents':function(_0x5f7886){
return _0x32915e(_0x5f7886,'parentNode');

},'parentsUntil':function(_0x32c3af,_0x766342,_0x2a6aa6){
return _0x32915e(_0x32c3af,'parentNode',_0x2a6aa6);

},'next':function(_0x518f52){
return _0x2713f3(_0x518f52,'nextSibling');

},'prev':function(_0x1fd9c3){
return _0x2713f3(_0x1fd9c3,'previousSibling');

},'nextAll':function(_0x17739f){
return _0x32915e(_0x17739f,'nextSibling');

},'prevAll':function(_0x3251cc){
return _0x32915e(_0x3251cc,'previousSibling');

},'nextUntil':function(_0x5f4397,_0x40ba39,_0x2588e8){
return _0x32915e(_0x5f4397,'nextSibling',_0x2588e8);

},'prevUntil':function(_0x34d55e,_0x496a50,_0x4eff33){
return _0x32915e(_0x34d55e,'previousSibling',_0x4eff33);

},'siblings':function(_0x4e776f){
return _0x20e183((_0x4e776f['parentNode']||{

})['firstChild'],_0x4e776f);

},'children':function(_0x87aa8c){
return _0x20e183(_0x87aa8c['firstChild']);

},'contents':function(_0xd09816){
return _0x9a546(_0xd09816,'iframe')?_0xd09816['contentDocument']:(_0x9a546(_0xd09816,'template')&&(_0xd09816=_0xd09816['content']||_0xd09816),_0x511a65['merge']([],_0xd09816['childNodes']));

}
},function(_0x1fda92,_0x265907){
_0x511a65['fn'][_0x1fda92]=function(_0x24dcf2,_0xa1ba8c){
var _0x20a5c3=_0x511a65['map'](this,_0x265907,_0x24dcf2);
return'Until'!==_0x1fda92['slice'](-0x5)&&(_0xa1ba8c=_0x24dcf2),_0xa1ba8c&&'string'==typeof _0xa1ba8c&&(_0x20a5c3=_0x511a65['filter'](_0xa1ba8c,_0x20a5c3)),0x1<this['length']&&(_0x28838c[_0x1fda92]||_0x511a65['uniqueSort'](_0x20a5c3),_0x31c4ff['test'](_0x1fda92)&&_0x20a5c3['reverse']()),this['pushStack'](_0x20a5c3);

};

});
var _0x38cf58=/[^\x20\t\r\n\f]+/g;
_0x511a65['Callbacks']=function(_0x2e1335){
var _0x55e979;
if('string'==typeof _0x2e1335){
var _0x3e7c12={

};
_0x55e979=(_0x511a65['each'](_0x2e1335['match'](_0x38cf58)||[],function(_0x24d0cf,_0x1b335f){
_0x3e7c12[_0x1b335f]=!0x0;

}),_0x3e7c12);

}else _0x55e979=_0x511a65['extend']({

},_0x2e1335);
_0x2e1335=_0x55e979;
var _0x1bbec1,_0x464423,_0x44582c,_0x31540a,_0x510d72=[],_0x8ee57b=[],_0x116475=-0x1,_0x5db13d=function(){
_0x31540a=_0x31540a||_0x2e1335['once'];
for(_0x44582c=_0x1bbec1=!0x0;
_0x8ee57b['length'];
_0x116475=-0x1)for(_0x464423=_0x8ee57b['shift']();
++_0x116475<_0x510d72['length'];
)!0x1===_0x510d72[_0x116475]['apply'](_0x464423[0x0],_0x464423[0x1])&&_0x2e1335['stopOnFalse']&&(_0x116475=_0x510d72['length'],_0x464423=!0x1);
_0x2e1335['memory']||(_0x464423=!0x1);
_0x1bbec1=!0x1;
_0x31540a&&(_0x510d72=_0x464423?[]:'');

},_0x5db629={
'add':function(){
return _0x510d72&&(_0x464423&&!_0x1bbec1&&(_0x116475=_0x510d72['length']-0x1,_0x8ee57b['push'](_0x464423)),function _0x1dd7ec(_0x367fae){
_0x511a65['each'](_0x367fae,function(_0x5c2fa4,_0x1f00d5){
_0x511a65['isFunction'](_0x1f00d5)?_0x2e1335['unique']&&_0x5db629['has'](_0x1f00d5)||_0x510d72['push'](_0x1f00d5):_0x1f00d5&&_0x1f00d5['length']&&'string'!==_0x511a65['type'](_0x1f00d5)&&_0x1dd7ec(_0x1f00d5);

});

}(arguments),_0x464423&&!_0x1bbec1&&_0x5db13d()),this;

},'remove':function(){
return _0x511a65['each'](arguments,function(_0x108a1b,_0x5c34f6){
for(var _0x1f149b;
-0x1<(_0x1f149b=_0x511a65['inArray'](_0x5c34f6,_0x510d72,_0x1f149b));
)_0x510d72['splice'](_0x1f149b,0x1),_0x1f149b<=_0x116475&&_0x116475--;

}),this;

},'has':function(_0x5bbd7c){
return _0x5bbd7c?-0x1<_0x511a65['inArray'](_0x5bbd7c,_0x510d72):0x0<_0x510d72['length'];

},'empty':function(){
return _0x510d72&&(_0x510d72=[]),this;

},'disable':function(){
return _0x31540a=_0x8ee57b=[],_0x510d72=_0x464423='',this;

},'disabled':function(){
return!_0x510d72;

},'lock':function(){
return _0x31540a=_0x8ee57b=[],_0x464423||_0x1bbec1||(_0x510d72=_0x464423=''),this;

},'locked':function(){
return!!_0x31540a;

},'fireWith':function(_0x468370,_0x2ea956){
return _0x31540a||(_0x2ea956=_0x2ea956||[],_0x2ea956=[_0x468370,_0x2ea956['slice']?_0x2ea956['slice']():_0x2ea956],_0x8ee57b['push'](_0x2ea956),_0x1bbec1||_0x5db13d()),this;

},'fire':function(){
return _0x5db629['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x44582c;

}
};
return _0x5db629;

};
_0x511a65['extend']({
'Deferred':function(_0x4fcaa9){
var _0x31d536=[['notify','progress',_0x511a65['Callbacks']('memory'),_0x511a65['Callbacks']('memory'),0x2],['resolve','done',_0x511a65['Callbacks']('once\x20memory'),_0x511a65['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x511a65['Callbacks']('once\x20memory'),_0x511a65['Callbacks']('once\x20memory'),0x1,'rejected']],_0x4efc63='pending',_0x856528={
'state':function(){
return _0x4efc63;

},'always':function(){
return _0xa47bc2['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x4484a7){
return _0x856528['then'](null,_0x4484a7);

},'pipe':function(){
var _0x3e8534=arguments;
return _0x511a65['Deferred'](function(_0x2cdec2){
_0x511a65['each'](_0x31d536,function(_0x28eade,_0x4e0729){
var _0x3b806f=_0x511a65['isFunction'](_0x3e8534[_0x4e0729[0x4]])&&_0x3e8534[_0x4e0729[0x4]];
_0xa47bc2[_0x4e0729[0x1]](function(){
var _0x1539c5=_0x3b806f&&_0x3b806f['apply'](this,arguments);
_0x1539c5&&_0x511a65['isFunction'](_0x1539c5['promise'])?_0x1539c5['promise']()['progress'](_0x2cdec2['notify'])['done'](_0x2cdec2['resolve'])['fail'](_0x2cdec2['reject']):_0x2cdec2[_0x4e0729[0x0]+'With'](this,_0x3b806f?[_0x1539c5]:arguments);

});

});
_0x3e8534=null;

})['promise']();

},'then':function(_0x41b361,_0x16c9e4,_0x56e773){
function _0x5d0f67(_0x181f81,_0x16550b,_0x1c4f44,_0x33fbd7){
return function(){
var _0x3d87d2=this,_0x473ec4=arguments,_0x3ce811=function(){
var _0x50163b,_0x42c590;
if(!(_0x181f81<_0x349018)){
if(_0x50163b=_0x1c4f44['apply'](_0x3d87d2,_0x473ec4),_0x50163b===_0x16550b['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x42c590=_0x50163b&&('object'==typeof _0x50163b||'function'==typeof _0x50163b)&&_0x50163b['then'];
_0x511a65['isFunction'](_0x42c590)?_0x33fbd7?_0x42c590['call'](_0x50163b,_0x5d0f67(_0x349018,_0x16550b,_0x5ad4d0,_0x33fbd7),_0x5d0f67(_0x349018,_0x16550b,_0x2e1958,_0x33fbd7)):(_0x349018++,_0x42c590['call'](_0x50163b,_0x5d0f67(_0x349018,_0x16550b,_0x5ad4d0,_0x33fbd7),_0x5d0f67(_0x349018,_0x16550b,_0x2e1958,_0x33fbd7),_0x5d0f67(_0x349018,_0x16550b,_0x5ad4d0,_0x16550b['notifyWith']))):(_0x1c4f44!==_0x5ad4d0&&(_0x3d87d2=void 0x0,_0x473ec4=[_0x50163b]),(_0x33fbd7||_0x16550b['resolveWith'])(_0x3d87d2,_0x473ec4));

}
},_0x48f8a9=_0x33fbd7?_0x3ce811:function(){
try{
_0x3ce811();

}catch(_0xd8f438){
_0x511a65['Deferred']['exceptionHook']&&_0x511a65['Deferred']['exceptionHook'](_0xd8f438,_0x48f8a9['stackTrace']),_0x181f81+0x1>=_0x349018&&(_0x1c4f44!==_0x2e1958&&(_0x3d87d2=void 0x0,_0x473ec4=[_0xd8f438]),_0x16550b['rejectWith'](_0x3d87d2,_0x473ec4));

}
};
_0x181f81?_0x48f8a9():(_0x511a65['Deferred']['getStackHook']&&(_0x48f8a9['stackTrace']=_0x511a65['Deferred']['getStackHook']()),_0x936036['setTimeout'](_0x48f8a9));

};

}var _0x349018=0x0;
return _0x511a65['Deferred'](function(_0xbc6d59){
_0x31d536[0x0][0x3]['add'](_0x5d0f67(0x0,_0xbc6d59,_0x511a65['isFunction'](_0x56e773)?_0x56e773:_0x5ad4d0,_0xbc6d59['notifyWith']));
_0x31d536[0x1][0x3]['add'](_0x5d0f67(0x0,_0xbc6d59,_0x511a65['isFunction'](_0x41b361)?_0x41b361:_0x5ad4d0));
_0x31d536[0x2][0x3]['add'](_0x5d0f67(0x0,_0xbc6d59,_0x511a65['isFunction'](_0x16c9e4)?_0x16c9e4:_0x2e1958));

})['promise']();

},'promise':function(_0x4fd0d0){
return null!=_0x4fd0d0?_0x511a65['extend'](_0x4fd0d0,_0x856528):_0x856528;

}
},_0xa47bc2={

};
return _0x511a65['each'](_0x31d536,function(_0x52eb04,_0x4f924d){
var _0x14d880=_0x4f924d[0x2],_0xb5cb6b=_0x4f924d[0x5];
_0x856528[_0x4f924d[0x1]]=_0x14d880['add'];
_0xb5cb6b&&_0x14d880['add'](function(){
_0x4efc63=_0xb5cb6b;

},_0x31d536[0x3-_0x52eb04][0x2]['disable'],_0x31d536[0x0][0x2]['lock']);
_0x14d880['add'](_0x4f924d[0x3]['fire']);
_0xa47bc2[_0x4f924d[0x0]]=function(){
return _0xa47bc2[_0x4f924d[0x0]+'With'](this===_0xa47bc2?void 0x0:this,arguments),this;

};
_0xa47bc2[_0x4f924d[0x0]+'With']=_0x14d880['fireWith'];

}),_0x856528['promise'](_0xa47bc2),_0x4fcaa9&&_0x4fcaa9['call'](_0xa47bc2,_0xa47bc2),_0xa47bc2;

},'when':function(_0x5d341a){
var _0x549d38=arguments['length'],_0x57c7d7=_0x549d38,_0x2241e4=Array(_0x57c7d7),_0x4aa2fd=_0x5c8b18['call'](arguments),_0x571870=_0x511a65['Deferred'](),_0x20f06b=function(_0x54f00b){
return function(_0x4007a1){
_0x2241e4[_0x54f00b]=this;
_0x4aa2fd[_0x54f00b]=0x1<arguments['length']?_0x5c8b18['call'](arguments):_0x4007a1;
--_0x549d38||_0x571870['resolveWith'](_0x2241e4,_0x4aa2fd);

};

};
if(0x1>=_0x549d38&&(_0x498836(_0x5d341a,_0x571870['done'](_0x20f06b(_0x57c7d7))['resolve'],_0x571870['reject'],!_0x549d38),'pending'===_0x571870['state']()||_0x511a65['isFunction'](_0x4aa2fd[_0x57c7d7]&&_0x4aa2fd[_0x57c7d7]['then'])))return _0x571870['then']();
for(;
_0x57c7d7--;
)_0x498836(_0x4aa2fd[_0x57c7d7],_0x20f06b(_0x57c7d7),_0x571870['reject']);
return _0x571870['promise']();

}
});
var _0x2a9778=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x511a65['Deferred']['exceptionHook']=function(_0x3ef794,_0x42127f){
_0x936036['console']&&_0x936036['console']['warn']&&_0x3ef794&&_0x2a9778['test'](_0x3ef794['name'])&&_0x936036['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x3ef794['message'],_0x3ef794['stack'],_0x42127f);

};
_0x511a65['readyException']=function(_0x3c985c){
_0x936036['setTimeout'](function(){
throw _0x3c985c;

});

};
var _0x7e5cec=_0x511a65['Deferred']();
_0x511a65['fn']['ready']=function(_0x1463b3){
return _0x7e5cec['then'](_0x1463b3)['catch'](function(_0x5b7d2d){
_0x511a65['readyException'](_0x5b7d2d);

}),this;

};
_0x511a65['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x4681dd){
(!0x0===_0x4681dd?--_0x511a65['readyWait']:_0x511a65['isReady'])||(_0x511a65['isReady']=!0x0,!0x0!==_0x4681dd&&0x0<--_0x511a65['readyWait']||_0x7e5cec['resolveWith'](_0x5b44cf,[_0x511a65]));

}
});
_0x511a65['ready']['then']=_0x7e5cec['then'];
'complete'===_0x5b44cf['readyState']||'loading'!==_0x5b44cf['readyState']&&!_0x5b44cf['documentElement']['doScroll']?_0x936036['setTimeout'](_0x511a65['ready']):(_0x5b44cf['addEventListener']('DOMContentLoaded',_0x2717b7),_0x936036['addEventListener']('load',_0x2717b7));
var _0x3913f0=function(_0x19d8de,_0x5c1438,_0x4214f1,_0x1e9107,_0x20576e,_0x30c124,_0x42bba7){
var _0x365506=0x0,_0x1a4be2=_0x19d8de['length'],_0x49960c=null==_0x4214f1;
if('object'===_0x511a65['type'](_0x4214f1))for(_0x365506 in(_0x20576e=!0x0,_0x4214f1))_0x3913f0(_0x19d8de,_0x5c1438,_0x365506,_0x4214f1[_0x365506],!0x0,_0x30c124,_0x42bba7);
else if(void 0x0!==_0x1e9107&&(_0x20576e=!0x0,_0x511a65['isFunction'](_0x1e9107)||(_0x42bba7=!0x0),_0x49960c&&(_0x42bba7?(_0x5c1438['call'](_0x19d8de,_0x1e9107),_0x5c1438=null):(_0x49960c=_0x5c1438,_0x5c1438=function(_0x58279d,_0x49be6b,_0x1ee5de){
return _0x49960c['call'](_0x511a65(_0x58279d),_0x1ee5de);

})),_0x5c1438))for(;
_0x365506<_0x1a4be2;
_0x365506++)_0x5c1438(_0x19d8de[_0x365506],_0x4214f1,_0x42bba7?_0x1e9107:_0x1e9107['call'](_0x19d8de[_0x365506],_0x365506,_0x5c1438(_0x19d8de[_0x365506],_0x4214f1)));
return _0x20576e?_0x19d8de:_0x49960c?_0x5c1438['call'](_0x19d8de):_0x1a4be2?_0x5c1438(_0x19d8de[0x0],_0x4214f1):_0x30c124;

},_0x3523ff=function(_0x391fab){
return 0x1===_0x391fab['nodeType']||0x9===_0x391fab['nodeType']||!+_0x391fab['nodeType'];

};
_0x586b81['uid']=0x1;
_0x586b81['prototype']={
'cache':function(_0x4947e9){
var _0xe6d8dc=_0x4947e9[this['expando']];
return _0xe6d8dc||(_0xe6d8dc={

},_0x3523ff(_0x4947e9)&&(_0x4947e9['nodeType']?_0x4947e9[this['expando']]=_0xe6d8dc:Object['defineProperty'](_0x4947e9,this['expando'],{
'value':_0xe6d8dc,'configurable':!0x0
}))),_0xe6d8dc;

},'set':function(_0x45369c,_0x65d901,_0x52e034){
var _0x128745;
_0x45369c=this['cache'](_0x45369c);
if('string'==typeof _0x65d901)_0x45369c[_0x511a65['camelCase'](_0x65d901)]=_0x52e034;
else for(_0x128745 in _0x65d901)_0x45369c[_0x511a65['camelCase'](_0x128745)]=_0x65d901[_0x128745];
return _0x45369c;

},'get':function(_0x1d0932,_0x4d6182){
return void 0x0===_0x4d6182?this['cache'](_0x1d0932):_0x1d0932[this['expando']]&&_0x1d0932[this['expando']][_0x511a65['camelCase'](_0x4d6182)];

},'access':function(_0x3a8e6e,_0x5000d8,_0x568a81){
return void 0x0===_0x5000d8||_0x5000d8&&'string'==typeof _0x5000d8&&void 0x0===_0x568a81?this['get'](_0x3a8e6e,_0x5000d8):(this['set'](_0x3a8e6e,_0x5000d8,_0x568a81),void 0x0!==_0x568a81?_0x568a81:_0x5000d8);

},'remove':function(_0x1e720d,_0x38feec){
var _0x4071f9,_0xd51a81=_0x1e720d[this['expando']];
if(void 0x0!==_0xd51a81){
if(void 0x0!==_0x38feec){
Array['isArray'](_0x38feec)?_0x38feec=_0x38feec['map'](_0x511a65['camelCase']):(_0x38feec=_0x511a65['camelCase'](_0x38feec),_0x38feec=_0x38feec in _0xd51a81?[_0x38feec]:_0x38feec['match'](_0x38cf58)||[]);
for(_0x4071f9=_0x38feec['length'];
_0x4071f9--;
)delete _0xd51a81[_0x38feec[_0x4071f9]];

}(void 0x0===_0x38feec||_0x511a65['isEmptyObject'](_0xd51a81))&&(_0x1e720d['nodeType']?_0x1e720d[this['expando']]=void 0x0:delete _0x1e720d[this['expando']]);

}
},'hasData':function(_0x3d22ff){
_0x3d22ff=_0x3d22ff[this['expando']];
return void 0x0!==_0x3d22ff&&!_0x511a65['isEmptyObject'](_0x3d22ff);

}
};
var _0xbf178a=new _0x586b81(),_0xa09964=new _0x586b81(),_0x18bb7b=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x7aae6a=/[A-Z]/g;
_0x511a65['extend']({
'hasData':function(_0x52b917){
return _0xa09964['hasData'](_0x52b917)||_0xbf178a['hasData'](_0x52b917);

},'data':function(_0x45500b,_0x4cdde0,_0x9c64d4){
return _0xa09964['access'](_0x45500b,_0x4cdde0,_0x9c64d4);

},'removeData':function(_0x2cfc54,_0x1c82ff){
_0xa09964['remove'](_0x2cfc54,_0x1c82ff);

},'_data':function(_0x534e51,_0xc52cbe,_0x511973){
return _0xbf178a['access'](_0x534e51,_0xc52cbe,_0x511973);

},'_removeData':function(_0x358e7d,_0x1f5fa4){
_0xbf178a['remove'](_0x358e7d,_0x1f5fa4);

}
});
_0x511a65['fn']['extend']({
'data':function(_0x51e37e,_0x3cf956){
var _0x3d5e0f,_0x3a0de2,_0x1df09a,_0x45e872=this[0x0],_0x5aab53=_0x45e872&&_0x45e872['attributes'];
if(void 0x0===_0x51e37e){
if(this['length']&&(_0x1df09a=_0xa09964['get'](_0x45e872),0x1===_0x45e872['nodeType']&&!_0xbf178a['get'](_0x45e872,'hasDataAttrs'))){
for(_0x3d5e0f=_0x5aab53['length'];
_0x3d5e0f--;
)_0x5aab53[_0x3d5e0f]&&(_0x3a0de2=_0x5aab53[_0x3d5e0f]['name'],0x0===_0x3a0de2['indexOf']('data-')&&(_0x3a0de2=_0x511a65['camelCase'](_0x3a0de2['slice'](0x5)),_0x3616b6(_0x45e872,_0x3a0de2,_0x1df09a[_0x3a0de2])));
_0xbf178a['set'](_0x45e872,'hasDataAttrs',!0x0);

}return _0x1df09a;

}return'object'==typeof _0x51e37e?this['each'](function(){
_0xa09964['set'](this,_0x51e37e);

}):_0x3913f0(this,function(_0x4297ef){
var _0x20d4ae;
if(_0x45e872&&void 0x0===_0x4297ef){
if((_0x20d4ae=_0xa09964['get'](_0x45e872,_0x51e37e),void 0x0!==_0x20d4ae)||(_0x20d4ae=_0x3616b6(_0x45e872,_0x51e37e),void 0x0!==_0x20d4ae))return _0x20d4ae;

}else this['each'](function(){
_0xa09964['set'](this,_0x51e37e,_0x4297ef);

});

},null,_0x3cf956,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x5d47fd){
return this['each'](function(){
_0xa09964['remove'](this,_0x5d47fd);

});

}
});
_0x511a65['extend']({
'queue':function(_0x2cfe21,_0x203a52,_0x1fb7db){
var _0x42d78b;
if(_0x2cfe21)return _0x203a52=(_0x203a52||'fx')+'queue',_0x42d78b=_0xbf178a['get'](_0x2cfe21,_0x203a52),_0x1fb7db&&(!_0x42d78b||Array['isArray'](_0x1fb7db)?_0x42d78b=_0xbf178a['access'](_0x2cfe21,_0x203a52,_0x511a65['makeArray'](_0x1fb7db)):_0x42d78b['push'](_0x1fb7db)),_0x42d78b||[];

},'dequeue':function(_0x458a8f,_0x356962){
_0x356962=_0x356962||'fx';
var _0x340f0b=_0x511a65['queue'](_0x458a8f,_0x356962),_0x27442d=_0x340f0b['length'],_0x577fd4=_0x340f0b['shift'](),_0x2d1acc=_0x511a65['_queueHooks'](_0x458a8f,_0x356962),_0x283a4f=function(){
_0x511a65['dequeue'](_0x458a8f,_0x356962);

};
'inprogress'===_0x577fd4&&(_0x577fd4=_0x340f0b['shift'](),_0x27442d--);
_0x577fd4&&('fx'===_0x356962&&_0x340f0b['unshift']('inprogress'),delete _0x2d1acc['stop'],_0x577fd4['call'](_0x458a8f,_0x283a4f,_0x2d1acc));
!_0x27442d&&_0x2d1acc&&_0x2d1acc['empty']['fire']();

},'_queueHooks':function(_0x1615c6,_0xba5f87){
var _0x125503=_0xba5f87+'queueHooks';
return _0xbf178a['get'](_0x1615c6,_0x125503)||_0xbf178a['access'](_0x1615c6,_0x125503,{
'empty':_0x511a65['Callbacks']('once\x20memory')['add'](function(){
_0xbf178a['remove'](_0x1615c6,[_0xba5f87+'queue',_0x125503]);

})
});

}
});
_0x511a65['fn']['extend']({
'queue':function(_0x574b5e,_0x286fad){
var _0x4af135=0x2;
return'string'!=typeof _0x574b5e&&(_0x286fad=_0x574b5e,_0x574b5e='fx',_0x4af135--),arguments['length']<_0x4af135?_0x511a65['queue'](this[0x0],_0x574b5e):void 0x0===_0x286fad?this:this['each'](function(){
var _0x2a3e7f=_0x511a65['queue'](this,_0x574b5e,_0x286fad);
_0x511a65['_queueHooks'](this,_0x574b5e);
'fx'===_0x574b5e&&'inprogress'!==_0x2a3e7f[0x0]&&_0x511a65['dequeue'](this,_0x574b5e);

});

},'dequeue':function(_0x3bea70){
return this['each'](function(){
_0x511a65['dequeue'](this,_0x3bea70);

});

},'clearQueue':function(_0x4d18dc){
return this['queue'](_0x4d18dc||'fx',[]);

},'promise':function(_0x50508e,_0x225790){
var _0x6c0ee7,_0x918b69=0x1,_0x11d7bc=_0x511a65['Deferred'](),_0x3dd3e7=this,_0x26c357=this['length'],_0x1e5b36=function(){
--_0x918b69||_0x11d7bc['resolveWith'](_0x3dd3e7,[_0x3dd3e7]);

};
'string'!=typeof _0x50508e&&(_0x225790=_0x50508e,_0x50508e=void 0x0);
for(_0x50508e=_0x50508e||'fx';
_0x26c357--;
)(_0x6c0ee7=_0xbf178a['get'](_0x3dd3e7[_0x26c357],_0x50508e+'queueHooks'))&&_0x6c0ee7['empty']&&(_0x918b69++,_0x6c0ee7['empty']['add'](_0x1e5b36));
return _0x1e5b36(),_0x11d7bc['promise'](_0x225790);

}
});
var _0x30f881=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x3f9de4=RegExp('^(?:([+-])=|)('+_0x30f881+')([a-z%]*)$','i'),_0x38a427=['Top','Right','Bottom','Left'],_0x289368=function(_0x4cb56a,_0x6b7da9){
return _0x4cb56a=_0x6b7da9||_0x4cb56a,'none'===_0x4cb56a['style']['display']||''===_0x4cb56a['style']['display']&&_0x511a65['contains'](_0x4cb56a['ownerDocument'],_0x4cb56a)&&'none'===_0x511a65['css'](_0x4cb56a,'display');

},_0x498748=function(_0x12db0e,_0x1a402b,_0x3a977c,_0x4e7286){
var _0x2567a4,_0x4fa1ee={

};
for(_0x2567a4 in _0x1a402b)_0x4fa1ee[_0x2567a4]=_0x12db0e['style'][_0x2567a4],_0x12db0e['style'][_0x2567a4]=_0x1a402b[_0x2567a4];
_0x3a977c=_0x3a977c['apply'](_0x12db0e,_0x4e7286||[]);
for(_0x2567a4 in _0x1a402b)_0x12db0e['style'][_0x2567a4]=_0x4fa1ee[_0x2567a4];
return _0x3a977c;

},_0x2d3caa={

};
_0x511a65['fn']['extend']({
'show':function(){
return _0x2f2552(this,!0x0);

},'hide':function(){
return _0x2f2552(this);

},'toggle':function(_0x2b8059){
return'boolean'==typeof _0x2b8059?_0x2b8059?this['show']():this['hide']():this['each'](function(){
_0x289368(this)?_0x511a65(this)['show']():_0x511a65(this)['hide']();

});

}
});
var _0x7103b2=/^(?:checkbox|radio)$/i,_0x38d885=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x42f731=/^$|\/(?:java|ecma)script/i,_0x5b1d70={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x5b1d70['optgroup']=_0x5b1d70['option'];
_0x5b1d70['tbody']=_0x5b1d70['tfoot']=_0x5b1d70['colgroup']=_0x5b1d70['caption']=_0x5b1d70['thead'];
_0x5b1d70['th']=_0x5b1d70['td'];
var _0x49b9fe=/<|&#?\w+;
/,_0x354e29=_0x5b44cf['createDocumentFragment']()['appendChild'](_0x5b44cf['createElement']('div')),_0x241ceb=_0x5b44cf['createElement']('input');
_0x241ceb['setAttribute']('type','radio');
_0x241ceb['setAttribute']('checked','checked');
_0x241ceb['setAttribute']('name','t');
_0x354e29['appendChild'](_0x241ceb);
_0xfbc354['checkClone']=_0x354e29['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x354e29['innerHTML']='<textarea>x</textarea>';
_0xfbc354['noCloneChecked']=!!_0x354e29['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x293d4e=_0x5b44cf['documentElement'],_0x525453=/^key/,_0x6afbaf=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x27476b=/^([^.]*)(?:\.(.+)|)/;
_0x511a65['event']={
'global':{

},'add':function(_0x46f508,_0x57e01f,_0x56ef15,_0x1cfece,_0x5f4a48){
var _0x48c1e8,_0x161d78,_0x1ddef3,_0x11509d,_0x2434cb,_0x2e51f9,_0xc21d63,_0x1b1226,_0x2412cb,_0x5b0b75;
if(_0x2434cb=_0xbf178a['get'](_0x46f508)){
_0x56ef15['handler']&&(_0x48c1e8=_0x56ef15,_0x56ef15=_0x48c1e8['handler'],_0x5f4a48=_0x48c1e8['selector']);
_0x5f4a48&&_0x511a65['find']['matchesSelector'](_0x293d4e,_0x5f4a48);
_0x56ef15['guid']||(_0x56ef15['guid']=_0x511a65['guid']++);
(_0x11509d=_0x2434cb['events'])||(_0x11509d=_0x2434cb['events']={

});
(_0x161d78=_0x2434cb['handle'])||(_0x161d78=_0x2434cb['handle']=function(_0x36167b){
return'undefined'!=typeof _0x511a65&&_0x511a65['event']['triggered']!==_0x36167b['type']?_0x511a65['event']['dispatch']['apply'](_0x46f508,arguments):void 0x0;

});
_0x57e01f=(_0x57e01f||'')['match'](_0x38cf58)||[''];
for(_0x2434cb=_0x57e01f['length'];
_0x2434cb--;
)_0x1ddef3=_0x27476b['exec'](_0x57e01f[_0x2434cb])||[],_0x2412cb=_0x5b0b75=_0x1ddef3[0x1],_0x1ddef3=(_0x1ddef3[0x2]||'')['split']('.')['sort'](),_0x2412cb&&(_0xc21d63=_0x511a65['event']['special'][_0x2412cb]||{

},_0x2412cb=(_0x5f4a48?_0xc21d63['delegateType']:_0xc21d63['bindType'])||_0x2412cb,_0xc21d63=_0x511a65['event']['special'][_0x2412cb]||{

},_0x2e51f9=_0x511a65['extend']({
'type':_0x2412cb,'origType':_0x5b0b75,'data':_0x1cfece,'handler':_0x56ef15,'guid':_0x56ef15['guid'],'selector':_0x5f4a48,'needsContext':_0x5f4a48&&_0x511a65['expr']['match']['needsContext']['test'](_0x5f4a48),'namespace':_0x1ddef3['join']('.')
},_0x48c1e8),(_0x1b1226=_0x11509d[_0x2412cb])||(_0x1b1226=_0x11509d[_0x2412cb]=[],_0x1b1226['delegateCount']=0x0,_0xc21d63['setup']&&!0x1!==_0xc21d63['setup']['call'](_0x46f508,_0x1cfece,_0x1ddef3,_0x161d78)||_0x46f508['addEventListener']&&_0x46f508['addEventListener'](_0x2412cb,_0x161d78)),_0xc21d63['add']&&(_0xc21d63['add']['call'](_0x46f508,_0x2e51f9),_0x2e51f9['handler']['guid']||(_0x2e51f9['handler']['guid']=_0x56ef15['guid'])),_0x5f4a48?_0x1b1226['splice'](_0x1b1226['delegateCount']++,0x0,_0x2e51f9):_0x1b1226['push'](_0x2e51f9),_0x511a65['event']['global'][_0x2412cb]=!0x0);

}
},'remove':function(_0x21e167,_0x2e6227,_0x3b8dbe,_0x4ae385,_0x2820ff){
var _0x15fede,_0x2731ad,_0x345745,_0x22e391,_0xc6a725,_0x265517,_0x56fa98,_0x3237f6,_0x55ffe2,_0x2ca816,_0x5f07a6,_0x4668b0=_0xbf178a['hasData'](_0x21e167)&&_0xbf178a['get'](_0x21e167);
if(_0x4668b0&&(_0x22e391=_0x4668b0['events'])){
_0x2e6227=(_0x2e6227||'')['match'](_0x38cf58)||[''];
for(_0xc6a725=_0x2e6227['length'];
_0xc6a725--;
)if(_0x345745=_0x27476b['exec'](_0x2e6227[_0xc6a725])||[],_0x55ffe2=_0x5f07a6=_0x345745[0x1],_0x2ca816=(_0x345745[0x2]||'')['split']('.')['sort'](),_0x55ffe2){
_0x56fa98=_0x511a65['event']['special'][_0x55ffe2]||{

};
_0x55ffe2=(_0x4ae385?_0x56fa98['delegateType']:_0x56fa98['bindType'])||_0x55ffe2;
_0x3237f6=_0x22e391[_0x55ffe2]||[];
_0x345745=_0x345745[0x2]&&RegExp('(^|\x5c.)'+_0x2ca816['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x2731ad=_0x15fede=_0x3237f6['length'];
_0x15fede--;
)_0x265517=_0x3237f6[_0x15fede],!_0x2820ff&&_0x5f07a6!==_0x265517['origType']||_0x3b8dbe&&_0x3b8dbe['guid']!==_0x265517['guid']||_0x345745&&!_0x345745['test'](_0x265517['namespace'])||_0x4ae385&&_0x4ae385!==_0x265517['selector']&&('**'!==_0x4ae385||!_0x265517['selector'])||(_0x3237f6['splice'](_0x15fede,0x1),_0x265517['selector']&&_0x3237f6['delegateCount']--,_0x56fa98['remove']&&_0x56fa98['remove']['call'](_0x21e167,_0x265517));
_0x2731ad&&!_0x3237f6['length']&&(_0x56fa98['teardown']&&!0x1!==_0x56fa98['teardown']['call'](_0x21e167,_0x2ca816,_0x4668b0['handle'])||_0x511a65['removeEvent'](_0x21e167,_0x55ffe2,_0x4668b0['handle']),delete _0x22e391[_0x55ffe2]);

}else for(_0x55ffe2 in _0x22e391)_0x511a65['event']['remove'](_0x21e167,_0x55ffe2+_0x2e6227[_0xc6a725],_0x3b8dbe,_0x4ae385,!0x0);
_0x511a65['isEmptyObject'](_0x22e391)&&_0xbf178a['remove'](_0x21e167,'handle\x20events');

}
},'dispatch':function(_0x130c7f){
var _0x1b0e5c=_0x511a65['event']['fix'](_0x130c7f),_0x3ba3b2,_0x30fabe,_0x1c3a26,_0x426751,_0x7bea36,_0x2e4921,_0x3c363c=Array(arguments['length']);
_0x30fabe=(_0xbf178a['get'](this,'events')||{

})[_0x1b0e5c['type']]||[];
var _0x44b325=_0x511a65['event']['special'][_0x1b0e5c['type']]||{

};
_0x3c363c[0x0]=_0x1b0e5c;
for(_0x3ba3b2=0x1;
_0x3ba3b2<arguments['length'];
_0x3ba3b2++)_0x3c363c[_0x3ba3b2]=arguments[_0x3ba3b2];
if(_0x1b0e5c['delegateTarget']=this,!_0x44b325['preDispatch']||!0x1!==_0x44b325['preDispatch']['call'](this,_0x1b0e5c)){
_0x2e4921=_0x511a65['event']['handlers']['call'](this,_0x1b0e5c,_0x30fabe);
for(_0x3ba3b2=0x0;
(_0x426751=_0x2e4921[_0x3ba3b2++])&&!_0x1b0e5c['isPropagationStopped']();
){
_0x1b0e5c['currentTarget']=_0x426751['elem'];
for(_0x30fabe=0x0;
(_0x7bea36=_0x426751['handlers'][_0x30fabe++])&&!_0x1b0e5c['isImmediatePropagationStopped']();
)_0x1b0e5c['rnamespace']&&!_0x1b0e5c['rnamespace']['test'](_0x7bea36['namespace'])||(_0x1b0e5c['handleObj']=_0x7bea36,_0x1b0e5c['data']=_0x7bea36['data'],_0x1c3a26=((_0x511a65['event']['special'][_0x7bea36['origType']]||{

})['handle']||_0x7bea36['handler'])['apply'](_0x426751['elem'],_0x3c363c),void 0x0!==_0x1c3a26&&!0x1===(_0x1b0e5c['result']=_0x1c3a26)&&(_0x1b0e5c['preventDefault'](),_0x1b0e5c['stopPropagation']()));

}return _0x44b325['postDispatch']&&_0x44b325['postDispatch']['call'](this,_0x1b0e5c),_0x1b0e5c['result'];

}
},'handlers':function(_0x5e8d49,_0x703b74){
var _0x114e23,_0x40ce60,_0x1ddc2d,_0x467d8b,_0xb54103,_0x55f441=[],_0x5115b7=_0x703b74['delegateCount'],_0x21a35e=_0x5e8d49['target'];
if(_0x5115b7&&_0x21a35e['nodeType']&&!('click'===_0x5e8d49['type']&&0x1<=_0x5e8d49['button']))for(;
_0x21a35e!==this;
_0x21a35e=_0x21a35e['parentNode']||this)if(0x1===_0x21a35e['nodeType']&&('click'!==_0x5e8d49['type']||!0x0!==_0x21a35e['disabled'])){
_0x467d8b=[];
_0xb54103={

};
for(_0x114e23=0x0;
_0x114e23<_0x5115b7;
_0x114e23++)_0x40ce60=_0x703b74[_0x114e23],_0x1ddc2d=_0x40ce60['selector']+'\x20',void 0x0===_0xb54103[_0x1ddc2d]&&(_0xb54103[_0x1ddc2d]=_0x40ce60['needsContext']?-0x1<_0x511a65(_0x1ddc2d,this)['index'](_0x21a35e):_0x511a65['find'](_0x1ddc2d,this,null,[_0x21a35e])['length']),_0xb54103[_0x1ddc2d]&&_0x467d8b['push'](_0x40ce60);
_0x467d8b['length']&&_0x55f441['push']({
'elem':_0x21a35e,'handlers':_0x467d8b
});

}return _0x21a35e=this,_0x5115b7<_0x703b74['length']&&_0x55f441['push']({
'elem':_0x21a35e,'handlers':_0x703b74['slice'](_0x5115b7)
}),_0x55f441;

},'addProp':function(_0x42fafa,_0x5cd7e5){
Object['defineProperty'](_0x511a65['Event']['prototype'],_0x42fafa,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x511a65['isFunction'](_0x5cd7e5)?function(){
if(this['originalEvent'])return _0x5cd7e5(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x42fafa];

},'set':function(_0xeef3b8){
Object['defineProperty'](this,_0x42fafa,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0xeef3b8
});

}
});

},'fix':function(_0x21e52d){
return _0x21e52d[_0x511a65['expando']]?_0x21e52d:new _0x511a65['Event'](_0x21e52d);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x640536()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x640536()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x9a546(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x2552ce){
return _0x9a546(_0x2552ce['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x51ca6f){
void 0x0!==_0x51ca6f['result']&&_0x51ca6f['originalEvent']&&(_0x51ca6f['originalEvent']['returnValue']=_0x51ca6f['result']);

}
}
}
};
_0x511a65['removeEvent']=function(_0x173b39,_0x4e4f8d,_0x12e815){
_0x173b39['removeEventListener']&&_0x173b39['removeEventListener'](_0x4e4f8d,_0x12e815);

};
_0x511a65['Event']=function(_0x52774d,_0x2380b8){
return this instanceof _0x511a65['Event']?(_0x52774d&&_0x52774d['type']?(this['originalEvent']=_0x52774d,this['type']=_0x52774d['type'],this['isDefaultPrevented']=_0x52774d['defaultPrevented']||void 0x0===_0x52774d['defaultPrevented']&&!0x1===_0x52774d['returnValue']?_0xe1ffb0:_0x1eaceb,this['target']=_0x52774d['target']&&0x3===_0x52774d['target']['nodeType']?_0x52774d['target']['parentNode']:_0x52774d['target'],this['currentTarget']=_0x52774d['currentTarget'],this['relatedTarget']=_0x52774d['relatedTarget']):this['type']=_0x52774d,_0x2380b8&&_0x511a65['extend'](this,_0x2380b8),this['timeStamp']=_0x52774d&&_0x52774d['timeStamp']||_0x511a65['now'](),void(this[_0x511a65['expando']]=!0x0)):new _0x511a65['Event'](_0x52774d,_0x2380b8);

};
_0x511a65['Event']['prototype']={
'constructor':_0x511a65['Event'],'isDefaultPrevented':_0x1eaceb,'isPropagationStopped':_0x1eaceb,'isImmediatePropagationStopped':_0x1eaceb,'isSimulated':!0x1,'preventDefault':function(){
var _0x99bc29=this['originalEvent'];
this['isDefaultPrevented']=_0xe1ffb0;
_0x99bc29&&!this['isSimulated']&&_0x99bc29['preventDefault']();

},'stopPropagation':function(){
var _0x6d9605=this['originalEvent'];
this['isPropagationStopped']=_0xe1ffb0;
_0x6d9605&&!this['isSimulated']&&_0x6d9605['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x4a79f1=this['originalEvent'];
this['isImmediatePropagationStopped']=_0xe1ffb0;
_0x4a79f1&&!this['isSimulated']&&_0x4a79f1['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x511a65['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x1b44c1){
var _0x2c158f=_0x1b44c1['button'];
return null==_0x1b44c1['which']&&_0x525453['test'](_0x1b44c1['type'])?null!=_0x1b44c1['charCode']?_0x1b44c1['charCode']:_0x1b44c1['keyCode']:!_0x1b44c1['which']&&void 0x0!==_0x2c158f&&_0x6afbaf['test'](_0x1b44c1['type'])?0x1&_0x2c158f?0x1:0x2&_0x2c158f?0x3:0x4&_0x2c158f?0x2:0x0:_0x1b44c1['which'];

}
},_0x511a65['event']['addProp']);
_0x511a65['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x25ea79,_0x3df4ab){
_0x511a65['event']['special'][_0x25ea79]={
'delegateType':_0x3df4ab,'bindType':_0x3df4ab,'handle':function(_0x1e01d6){
var _0x41845b,_0x4fcc83=_0x1e01d6['relatedTarget'],_0x536a6e=_0x1e01d6['handleObj'];
return _0x4fcc83&&(_0x4fcc83===this||_0x511a65['contains'](this,_0x4fcc83))||(_0x1e01d6['type']=_0x536a6e['origType'],_0x41845b=_0x536a6e['handler']['apply'](this,arguments),_0x1e01d6['type']=_0x3df4ab),_0x41845b;

}
};

});
_0x511a65['fn']['extend']({
'on':function(_0x5d8bcb,_0x78084,_0x104c07,_0x12ca07){
return _0x220878(this,_0x5d8bcb,_0x78084,_0x104c07,_0x12ca07);

},'one':function(_0x303b92,_0x2e75ed,_0xfb0a7,_0x4a7906){
return _0x220878(this,_0x303b92,_0x2e75ed,_0xfb0a7,_0x4a7906,0x1);

},'off':function(_0x3817b9,_0x32e423,_0x24215b){
var _0x5521cf,_0x46dc48;
if(_0x3817b9&&_0x3817b9['preventDefault']&&_0x3817b9['handleObj'])return _0x5521cf=_0x3817b9['handleObj'],_0x511a65(_0x3817b9['delegateTarget'])['off'](_0x5521cf['namespace']?_0x5521cf['origType']+'.'+_0x5521cf['namespace']:_0x5521cf['origType'],_0x5521cf['selector'],_0x5521cf['handler']),this;
if('object'==typeof _0x3817b9){
for(_0x46dc48 in _0x3817b9)this['off'](_0x46dc48,_0x32e423,_0x3817b9[_0x46dc48]);
return this;

}return!0x1!==_0x32e423&&'function'!=typeof _0x32e423||(_0x24215b=_0x32e423,_0x32e423=void 0x0),!0x1===_0x24215b&&(_0x24215b=_0x1eaceb),this['each'](function(){
_0x511a65['event']['remove'](this,_0x3817b9,_0x24215b,_0x32e423);

});

}
});
var _0x3f6fba=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x250ab3=/<script|<style|<link/i,_0xb463a0=/checked\s*(?:[^=]|=\s*.checked.)/i,_0xb14c1e=/^true\/(.*)/,_0x75b847=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x511a65['extend']({
'htmlPrefilter':function(_0x17b98e){
return _0x17b98e['replace'](_0x3f6fba,'<$1></$2>');

},'clone':function(_0x3f3427,_0xf1ed62,_0x47851a){
var _0x25afdc,_0x29f630,_0x427727,_0x1b5d5c,_0xeb1c1a=_0x3f3427['cloneNode'](!0x0),_0x3e8f2e=_0x511a65['contains'](_0x3f3427['ownerDocument'],_0x3f3427);
if(!_0xfbc354['noCloneChecked']&&!(0x1!==_0x3f3427['nodeType']&&0xb!==_0x3f3427['nodeType']||_0x511a65['isXMLDoc'](_0x3f3427))){
_0x1b5d5c=_0x87f7fe(_0xeb1c1a);
_0x427727=_0x87f7fe(_0x3f3427);
_0x25afdc=0x0;
for(_0x29f630=_0x427727['length'];
_0x25afdc<_0x29f630;
_0x25afdc++){
var _0x39c79b=_0x427727[_0x25afdc],_0x1715a5=_0x1b5d5c[_0x25afdc],_0x503957=_0x1715a5['nodeName']['toLowerCase']();
'input'===_0x503957&&_0x7103b2['test'](_0x39c79b['type'])?_0x1715a5['checked']=_0x39c79b['checked']:'input'!==_0x503957&&'textarea'!==_0x503957||(_0x1715a5['defaultValue']=_0x39c79b['defaultValue']);

}
}if(_0xf1ed62)if(_0x47851a){
_0x427727=_0x427727||_0x87f7fe(_0x3f3427);
_0x1b5d5c=_0x1b5d5c||_0x87f7fe(_0xeb1c1a);
_0x25afdc=0x0;
for(_0x29f630=_0x427727['length'];
_0x25afdc<_0x29f630;
_0x25afdc++)_0x4d9ee9(_0x427727[_0x25afdc],_0x1b5d5c[_0x25afdc]);

}else _0x4d9ee9(_0x3f3427,_0xeb1c1a);
return _0x1b5d5c=_0x87f7fe(_0xeb1c1a,'script'),0x0<_0x1b5d5c['length']&&_0x3fa9f5(_0x1b5d5c,!_0x3e8f2e&&_0x87f7fe(_0x3f3427,'script')),_0xeb1c1a;

},'cleanData':function(_0x2376c4){
for(var _0x35a200,_0x2bc151,_0xe7397f,_0x4ee033=_0x511a65['event']['special'],_0x3b057e=0x0;
void 0x0!==(_0x2bc151=_0x2376c4[_0x3b057e]);
_0x3b057e++)if(_0x3523ff(_0x2bc151)){
if(_0x35a200=_0x2bc151[_0xbf178a['expando']]){
if(_0x35a200['events'])for(_0xe7397f in _0x35a200['events'])_0x4ee033[_0xe7397f]?_0x511a65['event']['remove'](_0x2bc151,_0xe7397f):_0x511a65['removeEvent'](_0x2bc151,_0xe7397f,_0x35a200['handle']);
_0x2bc151[_0xbf178a['expando']]=void 0x0;

}_0x2bc151[_0xa09964['expando']]&&(_0x2bc151[_0xa09964['expando']]=void 0x0);

}
}
});
_0x511a65['fn']['extend']({
'detach':function(_0x55d820){
return _0x15a45b(this,_0x55d820,!0x0);

},'remove':function(_0x595c5c){
return _0x15a45b(this,_0x595c5c);

},'text':function(_0x568c7a){
return _0x3913f0(this,function(_0x3dbbad){
return void 0x0===_0x3dbbad?_0x511a65['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x3dbbad);

});

},null,_0x568c7a,arguments['length']);

},'append':function(){
return _0x2e24ad(this,arguments,function(_0x290c72){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x557061(this,_0x290c72)['appendChild'](_0x290c72);

});

},'prepend':function(){
return _0x2e24ad(this,arguments,function(_0x298bba){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x19f7da=_0x557061(this,_0x298bba);
_0x19f7da['insertBefore'](_0x298bba,_0x19f7da['firstChild']);

}
});

},'before':function(){
return _0x2e24ad(this,arguments,function(_0x2250e8){
this['parentNode']&&this['parentNode']['insertBefore'](_0x2250e8,this);

});

},'after':function(){
return _0x2e24ad(this,arguments,function(_0x4824e8){
this['parentNode']&&this['parentNode']['insertBefore'](_0x4824e8,this['nextSibling']);

});

},'empty':function(){
for(var _0x4d1ff2,_0x24e5d1=0x0;
null!=(_0x4d1ff2=this[_0x24e5d1]);
_0x24e5d1++)0x1===_0x4d1ff2['nodeType']&&(_0x511a65['cleanData'](_0x87f7fe(_0x4d1ff2,!0x1)),_0x4d1ff2['textContent']='');
return this;

},'clone':function(_0xd3fb9d,_0x54d715){
return _0xd3fb9d=null!=_0xd3fb9d&&_0xd3fb9d,_0x54d715=null==_0x54d715?_0xd3fb9d:_0x54d715,this['map'](function(){
return _0x511a65['clone'](this,_0xd3fb9d,_0x54d715);

});

},'html':function(_0x56783b){
return _0x3913f0(this,function(_0x224244){
var _0x301149=this[0x0]||{

},_0x28cf18=0x0,_0x4a7d43=this['length'];
if(void 0x0===_0x224244&&0x1===_0x301149['nodeType'])return _0x301149['innerHTML'];
if('string'==typeof _0x224244&&!_0x250ab3['test'](_0x224244)&&!_0x5b1d70[(_0x38d885['exec'](_0x224244)||['',''])[0x1]['toLowerCase']()]){
_0x224244=_0x511a65['htmlPrefilter'](_0x224244);
try{
for(;
_0x28cf18<_0x4a7d43;
_0x28cf18++)_0x301149=this[_0x28cf18]||{

},0x1===_0x301149['nodeType']&&(_0x511a65['cleanData'](_0x87f7fe(_0x301149,!0x1)),_0x301149['innerHTML']=_0x224244);
_0x301149=0x0;

}catch(_0x37f277){

}
}_0x301149&&this['empty']()['append'](_0x224244);

},null,_0x56783b,arguments['length']);

},'replaceWith':function(){
var _0x4f63e5=[];
return _0x2e24ad(this,arguments,function(_0x318a07){
var _0x4f0563=this['parentNode'];
0x0>_0x511a65['inArray'](this,_0x4f63e5)&&(_0x511a65['cleanData'](_0x87f7fe(this)),_0x4f0563&&_0x4f0563['replaceChild'](_0x318a07,this));

},_0x4f63e5);

}
});
_0x511a65['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x529a50,_0x524d3a){
_0x511a65['fn'][_0x529a50]=function(_0x252f92){
for(var _0x5a0261=[],_0x3808d5=_0x511a65(_0x252f92),_0x5a7277=_0x3808d5['length']-0x1,_0x52793b=0x0;
_0x52793b<=_0x5a7277;
_0x52793b++)_0x252f92=_0x52793b===_0x5a7277?this:this['clone'](!0x0),_0x511a65(_0x3808d5[_0x52793b])[_0x524d3a](_0x252f92),_0x4c01c7['apply'](_0x5a0261,_0x252f92['get']());
return this['pushStack'](_0x5a0261);

};

});
var _0x3b9110=/^margin/,_0x1038aa=RegExp('^('+_0x30f881+')(?!px)[a-z%]+$','i'),_0x485897=function(_0x34fad4){
var _0x1754f1=_0x34fad4['ownerDocument']['defaultView'];
return _0x1754f1&&_0x1754f1['opener']||(_0x1754f1=_0x936036),_0x1754f1['getComputedStyle'](_0x34fad4);

},_0x3eabac=function(){
if(_0x1d2f33){
_0x1d2f33['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x1d2f33['innerHTML']='';
_0x293d4e['appendChild'](_0x1c3af6);
var _0x1f8139=_0x936036['getComputedStyle'](_0x1d2f33);
_0x16f455='1%'!==_0x1f8139['top'];
_0x18c084='2px'===_0x1f8139['marginLeft'];
_0x5ea0d7='4px'===_0x1f8139['width'];
_0x1d2f33['style']['marginRight']='50%';
_0x3ade07='4px'===_0x1f8139['marginRight'];
_0x293d4e['removeChild'](_0x1c3af6);
_0x1d2f33=null;

}
},_0x16f455,_0x5ea0d7,_0x3ade07,_0x18c084,_0x1c3af6=_0x5b44cf['createElement']('div'),_0x1d2f33=_0x5b44cf['createElement']('div');
_0x1d2f33['style']&&(_0x1d2f33['style']['backgroundClip']='content-box',_0x1d2f33['cloneNode'](!0x0)['style']['backgroundClip']='',_0xfbc354['clearCloneStyle']='content-box'===_0x1d2f33['style']['backgroundClip'],_0x1c3af6['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x1c3af6['appendChild'](_0x1d2f33),_0x511a65['extend'](_0xfbc354,{
'pixelPosition':function(){
return _0x3eabac(),_0x16f455;

},'boxSizingReliable':function(){
return _0x3eabac(),_0x5ea0d7;

},'pixelMarginRight':function(){
return _0x3eabac(),_0x3ade07;

},'reliableMarginLeft':function(){
return _0x3eabac(),_0x18c084;

}
}));
!0x0;
var _0xf09368=/^(none|table(?!-c[ea]).+)/,_0x32fbbf=/^--/,_0x1ec015={
'position':'absolute','visibility':'hidden','display':'block'
},_0x2f7861={
'letterSpacing':'0','fontWeight':'400'
},_0x23335b=['Webkit','Moz','ms'],_0x1d590e=_0x5b44cf['createElement']('div')['style'];
_0x511a65['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x309d29,_0x45302b){
if(_0x45302b){
var _0x5bc36e=_0x1d8c3c(_0x309d29,'opacity');
return''===_0x5bc36e?'1':_0x5bc36e;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x97c749,_0xaf857b,_0x1ea099,_0xdc120d){
if(_0x97c749&&0x3!==_0x97c749['nodeType']&&0x8!==_0x97c749['nodeType']&&_0x97c749['style']){
var _0x1fd28e,_0x50dfdd,_0x21737e,_0x568de8=_0x511a65['camelCase'](_0xaf857b),_0x3ce324=_0x32fbbf['test'](_0xaf857b),_0x26d58f=_0x97c749['style'];
return _0x3ce324||(_0xaf857b=_0x568125(_0x568de8)),_0x21737e=_0x511a65['cssHooks'][_0xaf857b]||_0x511a65['cssHooks'][_0x568de8],void 0x0===_0x1ea099?_0x21737e&&'get'in _0x21737e&&void 0x0!==(_0x1fd28e=_0x21737e['get'](_0x97c749,!0x1,_0xdc120d))?_0x1fd28e:_0x26d58f[_0xaf857b]:(_0x50dfdd=typeof _0x1ea099,'string'===_0x50dfdd&&(_0x1fd28e=_0x3f9de4['exec'](_0x1ea099))&&_0x1fd28e[0x1]&&(_0x1ea099=_0x33f292(_0x97c749,_0xaf857b,_0x1fd28e),_0x50dfdd='number'),null!=_0x1ea099&&_0x1ea099===_0x1ea099&&('number'===_0x50dfdd&&(_0x1ea099+=_0x1fd28e&&_0x1fd28e[0x3]||(_0x511a65['cssNumber'][_0x568de8]?'':'px')),_0xfbc354['clearCloneStyle']||''!==_0x1ea099||0x0!==_0xaf857b['indexOf']('background')||(_0x26d58f[_0xaf857b]='inherit'),_0x21737e&&'set'in _0x21737e&&void 0x0===(_0x1ea099=_0x21737e['set'](_0x97c749,_0x1ea099,_0xdc120d))||(_0x3ce324?_0x26d58f['setProperty'](_0xaf857b,_0x1ea099):_0x26d58f[_0xaf857b]=_0x1ea099)),void 0x0);

}
},'css':function(_0x5ad340,_0x562bb2,_0x5094f7,_0x11c2e7){
var _0x490f5d,_0x1b862f,_0xfbebf9,_0x442f07=_0x511a65['camelCase'](_0x562bb2);
return _0x32fbbf['test'](_0x562bb2)||(_0x562bb2=_0x568125(_0x442f07)),_0xfbebf9=_0x511a65['cssHooks'][_0x562bb2]||_0x511a65['cssHooks'][_0x442f07],_0xfbebf9&&'get'in _0xfbebf9&&(_0x490f5d=_0xfbebf9['get'](_0x5ad340,!0x0,_0x5094f7)),void 0x0===_0x490f5d&&(_0x490f5d=_0x1d8c3c(_0x5ad340,_0x562bb2,_0x11c2e7)),'normal'===_0x490f5d&&_0x562bb2 in _0x2f7861&&(_0x490f5d=_0x2f7861[_0x562bb2]),''===_0x5094f7||_0x5094f7?(_0x1b862f=parseFloat(_0x490f5d),!0x0===_0x5094f7||isFinite(_0x1b862f)?_0x1b862f||0x0:_0x490f5d):_0x490f5d;

}
});
_0x511a65['each'](['height','width'],function(_0x307736,_0x8f442){
_0x511a65['cssHooks'][_0x8f442]={
'get':function(_0x1c8fa7,_0x14a7df,_0x3479a4){
if(_0x14a7df)return!_0xf09368['test'](_0x511a65['css'](_0x1c8fa7,'display'))||_0x1c8fa7['getClientRects']()['length']&&_0x1c8fa7['getBoundingClientRect']()['width']?_0x65d2d9(_0x1c8fa7,_0x8f442,_0x3479a4):_0x498748(_0x1c8fa7,_0x1ec015,function(){
return _0x65d2d9(_0x1c8fa7,_0x8f442,_0x3479a4);

});

},'set':function(_0x2b6ca2,_0x23cd6d,_0x29f9f3){
var _0x8780f1,_0x55d772=_0x29f9f3&&_0x485897(_0x2b6ca2);
_0x29f9f3=_0x29f9f3&&_0x5847a2(_0x2b6ca2,_0x8f442,_0x29f9f3,'border-box'===_0x511a65['css'](_0x2b6ca2,'boxSizing',!0x1,_0x55d772),_0x55d772);
return _0x29f9f3&&(_0x8780f1=_0x3f9de4['exec'](_0x23cd6d))&&'px'!==(_0x8780f1[0x3]||'px')&&(_0x2b6ca2['style'][_0x8f442]=_0x23cd6d,_0x23cd6d=_0x511a65['css'](_0x2b6ca2,_0x8f442)),_0x4f6bef(_0x2b6ca2,_0x23cd6d,_0x29f9f3);

}
};

});
_0x511a65['cssHooks']['marginLeft']=_0x382fb5(_0xfbc354['reliableMarginLeft'],function(_0x542ed4,_0x427c6c){
if(_0x427c6c)return(parseFloat(_0x1d8c3c(_0x542ed4,'marginLeft'))||_0x542ed4['getBoundingClientRect']()['left']-_0x498748(_0x542ed4,{
'marginLeft':0x0
},function(){
return _0x542ed4['getBoundingClientRect']()['left'];

}))+'px';

});
_0x511a65['each']({
'margin':'','padding':'','border':'Width'
},function(_0x3e7d0d,_0x41134b){
_0x511a65['cssHooks'][_0x3e7d0d+_0x41134b]={
'expand':function(_0x1172a3){
var _0x25efe3=0x0,_0x1b232c={

};
for(_0x1172a3='string'==typeof _0x1172a3?_0x1172a3['split']('\x20'):[_0x1172a3];
0x4>_0x25efe3;
_0x25efe3++)_0x1b232c[_0x3e7d0d+_0x38a427[_0x25efe3]+_0x41134b]=_0x1172a3[_0x25efe3]||_0x1172a3[_0x25efe3-0x2]||_0x1172a3[0x0];
return _0x1b232c;

}
};
_0x3b9110['test'](_0x3e7d0d)||(_0x511a65['cssHooks'][_0x3e7d0d+_0x41134b]['set']=_0x4f6bef);

});
_0x511a65['fn']['extend']({
'css':function(_0x4e51c8,_0x1a530c){
return _0x3913f0(this,function(_0x2db430,_0x6f71c3,_0x557159){
var _0x4b0668,_0x2ee113={

},_0x281ac3=0x0;
if(Array['isArray'](_0x6f71c3)){
_0x557159=_0x485897(_0x2db430);
for(_0x4b0668=_0x6f71c3['length'];
_0x281ac3<_0x4b0668;
_0x281ac3++)_0x2ee113[_0x6f71c3[_0x281ac3]]=_0x511a65['css'](_0x2db430,_0x6f71c3[_0x281ac3],!0x1,_0x557159);
return _0x2ee113;

}return void 0x0!==_0x557159?_0x511a65['style'](_0x2db430,_0x6f71c3,_0x557159):_0x511a65['css'](_0x2db430,_0x6f71c3);

},_0x4e51c8,_0x1a530c,0x1<arguments['length']);

}
});
_0x511a65['Tween']=_0x39d90c;
_0x39d90c['prototype']={
'constructor':_0x39d90c,'init':function(_0x46a898,_0x54df0e,_0x1d99ac,_0x4c8a5b,_0x3a6983,_0x269e9f){
this['elem']=_0x46a898;
this['prop']=_0x1d99ac;
this['easing']=_0x3a6983||_0x511a65['easing']['_default'];
this['options']=_0x54df0e;
this['start']=this['now']=this['cur']();
this['end']=_0x4c8a5b;
this['unit']=_0x269e9f||(_0x511a65['cssNumber'][_0x1d99ac]?'':'px');

},'cur':function(){
var _0x288edf=_0x39d90c['propHooks'][this['prop']];
return _0x288edf&&_0x288edf['get']?_0x288edf['get'](this):_0x39d90c['propHooks']['_default']['get'](this);

},'run':function(_0x3c3374){
var _0x29cbb6,_0x1fd6e1=_0x39d90c['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x29cbb6=_0x511a65['easing'][this['easing']](_0x3c3374,this['options']['duration']*_0x3c3374,0x0,0x1,this['options']['duration']):this['pos']=_0x29cbb6=_0x3c3374,this['now']=(this['end']-this['start'])*_0x29cbb6+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x1fd6e1&&_0x1fd6e1['set']?_0x1fd6e1['set'](this):_0x39d90c['propHooks']['_default']['set'](this),this;

}
};
_0x39d90c['prototype']['init']['prototype']=_0x39d90c['prototype'];
_0x39d90c['propHooks']={
'_default':{
'get':function(_0x398e44){
var _0x55e28d;
return 0x1!==_0x398e44['elem']['nodeType']||null!=_0x398e44['elem'][_0x398e44['prop']]&&null==_0x398e44['elem']['style'][_0x398e44['prop']]?_0x398e44['elem'][_0x398e44['prop']]:(_0x55e28d=_0x511a65['css'](_0x398e44['elem'],_0x398e44['prop'],''),_0x55e28d&&'auto'!==_0x55e28d?_0x55e28d:0x0);

},'set':function(_0x5751b1){
_0x511a65['fx']['step'][_0x5751b1['prop']]?_0x511a65['fx']['step'][_0x5751b1['prop']](_0x5751b1):0x1!==_0x5751b1['elem']['nodeType']||null==_0x5751b1['elem']['style'][_0x511a65['cssProps'][_0x5751b1['prop']]]&&!_0x511a65['cssHooks'][_0x5751b1['prop']]?_0x5751b1['elem'][_0x5751b1['prop']]=_0x5751b1['now']:_0x511a65['style'](_0x5751b1['elem'],_0x5751b1['prop'],_0x5751b1['now']+_0x5751b1['unit']);

}
}
};
_0x39d90c['propHooks']['scrollTop']=_0x39d90c['propHooks']['scrollLeft']={
'set':function(_0x359caa){
_0x359caa['elem']['nodeType']&&_0x359caa['elem']['parentNode']&&(_0x359caa['elem'][_0x359caa['prop']]=_0x359caa['now']);

}
};
_0x511a65['easing']={
'linear':function(_0x3eebff){
return _0x3eebff;

},'swing':function(_0x5b26a2){
return 0.5-Math['cos'](_0x5b26a2*Math['PI'])/0x2;

},'_default':'swing'
};
_0x511a65['fx']=_0x39d90c['prototype']['init'];
_0x511a65['fx']['step']={

};
var _0x355587,_0x37d365,_0x4585ec=/^(?:toggle|show|hide)$/,_0x5d3a34=/queueHooks$/;
_0x511a65['Animation']=_0x511a65['extend'](_0x37a7e2,{
'tweeners':{
'*':[function(_0x3064f4,_0x3f2f2f){
var _0x1f423c=this['createTween'](_0x3064f4,_0x3f2f2f);
return _0x33f292(_0x1f423c['elem'],_0x3064f4,_0x3f9de4['exec'](_0x3f2f2f),_0x1f423c),_0x1f423c;

}]
},'tweener':function(_0x3050a1,_0x2d883f){
_0x511a65['isFunction'](_0x3050a1)?(_0x2d883f=_0x3050a1,_0x3050a1=['*']):_0x3050a1=_0x3050a1['match'](_0x38cf58);
for(var _0x36a3ba,_0x3f8b7c=0x0,_0x3e84b1=_0x3050a1['length'];
_0x3f8b7c<_0x3e84b1;
_0x3f8b7c++)_0x36a3ba=_0x3050a1[_0x3f8b7c],_0x37a7e2['tweeners'][_0x36a3ba]=_0x37a7e2['tweeners'][_0x36a3ba]||[],_0x37a7e2['tweeners'][_0x36a3ba]['unshift'](_0x2d883f);

},'prefilters':[function(_0x4af244,_0x4643d7,_0xf1ad25){
var _0x3785aa,_0x28472a,_0x355ad9,_0x4515cd,_0x24b02c,_0x5d9484,_0x13ab74,_0x145ea0,_0x4a3e5b='width'in _0x4643d7||'height'in _0x4643d7,_0x36015c=this,_0x4fc71e={

},_0xda73f1=_0x4af244['style'],_0x5d4ce6=_0x4af244['nodeType']&&_0x289368(_0x4af244),_0x146eca=_0xbf178a['get'](_0x4af244,'fxshow');
_0xf1ad25['queue']||(_0x4515cd=_0x511a65['_queueHooks'](_0x4af244,'fx'),null==_0x4515cd['unqueued']&&(_0x4515cd['unqueued']=0x0,_0x24b02c=_0x4515cd['empty']['fire'],_0x4515cd['empty']['fire']=function(){
_0x4515cd['unqueued']||_0x24b02c();

}),_0x4515cd['unqueued']++,_0x36015c['always'](function(){
_0x36015c['always'](function(){
_0x4515cd['unqueued']--;
_0x511a65['queue'](_0x4af244,'fx')['length']||_0x4515cd['empty']['fire']();

});

}));
for(_0x3785aa in _0x4643d7)if(_0x28472a=_0x4643d7[_0x3785aa],_0x4585ec['test'](_0x28472a)){
if(delete _0x4643d7[_0x3785aa],_0x355ad9=_0x355ad9||'toggle'===_0x28472a,_0x28472a===(_0x5d4ce6?'hide':'show')){
if('show'!==_0x28472a||!_0x146eca||void 0x0===_0x146eca[_0x3785aa])continue;
_0x5d4ce6=!0x0;

}_0x4fc71e[_0x3785aa]=_0x146eca&&_0x146eca[_0x3785aa]||_0x511a65['style'](_0x4af244,_0x3785aa);

}if(_0x5d9484=!_0x511a65['isEmptyObject'](_0x4643d7),_0x5d9484||!_0x511a65['isEmptyObject'](_0x4fc71e))for(_0x3785aa in(_0x4a3e5b&&0x1===_0x4af244['nodeType']&&(_0xf1ad25['overflow']=[_0xda73f1['overflow'],_0xda73f1['overflowX'],_0xda73f1['overflowY']],_0x13ab74=_0x146eca&&_0x146eca['display'],null==_0x13ab74&&(_0x13ab74=_0xbf178a['get'](_0x4af244,'display')),_0x145ea0=_0x511a65['css'](_0x4af244,'display'),'none'===_0x145ea0&&(_0x13ab74?_0x145ea0=_0x13ab74:(_0x2f2552([_0x4af244],!0x0),_0x13ab74=_0x4af244['style']['display']||_0x13ab74,_0x145ea0=_0x511a65['css'](_0x4af244,'display'),_0x2f2552([_0x4af244]))),('inline'===_0x145ea0||'inline-block'===_0x145ea0&&null!=_0x13ab74)&&'none'===_0x511a65['css'](_0x4af244,'float')&&(_0x5d9484||(_0x36015c['done'](function(){
_0xda73f1['display']=_0x13ab74;

}),null==_0x13ab74&&(_0x145ea0=_0xda73f1['display'],_0x13ab74='none'===_0x145ea0?'':_0x145ea0)),_0xda73f1['display']='inline-block')),_0xf1ad25['overflow']&&(_0xda73f1['overflow']='hidden',_0x36015c['always'](function(){
_0xda73f1['overflow']=_0xf1ad25['overflow'][0x0];
_0xda73f1['overflowX']=_0xf1ad25['overflow'][0x1];
_0xda73f1['overflowY']=_0xf1ad25['overflow'][0x2];

})),_0x5d9484=!0x1,_0x4fc71e))_0x5d9484||(_0x146eca?'hidden'in _0x146eca&&(_0x5d4ce6=_0x146eca['hidden']):_0x146eca=_0xbf178a['access'](_0x4af244,'fxshow',{
'display':_0x13ab74
}),_0x355ad9&&(_0x146eca['hidden']=!_0x5d4ce6),_0x5d4ce6&&_0x2f2552([_0x4af244],!0x0),_0x36015c['done'](function(){
_0x5d4ce6||_0x2f2552([_0x4af244]);
_0xbf178a['remove'](_0x4af244,'fxshow');
for(_0x3785aa in _0x4fc71e)_0x511a65['style'](_0x4af244,_0x3785aa,_0x4fc71e[_0x3785aa]);

})),_0x5d9484=_0x1e4848(_0x5d4ce6?_0x146eca[_0x3785aa]:0x0,_0x3785aa,_0x36015c),_0x3785aa in _0x146eca||(_0x146eca[_0x3785aa]=_0x5d9484['start'],_0x5d4ce6&&(_0x5d9484['end']=_0x5d9484['start'],_0x5d9484['start']=0x0));

}],'prefilter':function(_0x3d2b93,_0x1e0d2c){
_0x1e0d2c?_0x37a7e2['prefilters']['unshift'](_0x3d2b93):_0x37a7e2['prefilters']['push'](_0x3d2b93);

}
});
_0x511a65['speed']=function(_0x4e97c8,_0x4bfdb1,_0x3aac76){
var _0x2116c3=_0x4e97c8&&'object'==typeof _0x4e97c8?_0x511a65['extend']({

},_0x4e97c8):{
'complete':_0x3aac76||!_0x3aac76&&_0x4bfdb1||_0x511a65['isFunction'](_0x4e97c8)&&_0x4e97c8,'duration':_0x4e97c8,'easing':_0x3aac76&&_0x4bfdb1||_0x4bfdb1&&!_0x511a65['isFunction'](_0x4bfdb1)&&_0x4bfdb1
};
return _0x511a65['fx']['off']?_0x2116c3['duration']=0x0:'number'!=typeof _0x2116c3['duration']&&(_0x2116c3['duration']in _0x511a65['fx']['speeds']?_0x2116c3['duration']=_0x511a65['fx']['speeds'][_0x2116c3['duration']]:_0x2116c3['duration']=_0x511a65['fx']['speeds']['_default']),null!=_0x2116c3['queue']&&!0x0!==_0x2116c3['queue']||(_0x2116c3['queue']='fx'),_0x2116c3['old']=_0x2116c3['complete'],_0x2116c3['complete']=function(){
_0x511a65['isFunction'](_0x2116c3['old'])&&_0x2116c3['old']['call'](this);
_0x2116c3['queue']&&_0x511a65['dequeue'](this,_0x2116c3['queue']);

},_0x2116c3;

};
_0x511a65['fn']['extend']({
'fadeTo':function(_0x3557c1,_0xd5f44a,_0x1d4bbb,_0x235105){
return this['filter'](_0x289368)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0xd5f44a
},_0x3557c1,_0x1d4bbb,_0x235105);

},'animate':function(_0x2d3dc9,_0x12e448,_0x27c03a,_0x10844c){
var _0x2b924c=_0x511a65['isEmptyObject'](_0x2d3dc9),_0x205ce8=_0x511a65['speed'](_0x12e448,_0x27c03a,_0x10844c);
_0x12e448=function(){
var _0x25940e=_0x37a7e2(this,_0x511a65['extend']({

},_0x2d3dc9),_0x205ce8);
(_0x2b924c||_0xbf178a['get'](this,'finish'))&&_0x25940e['stop'](!0x0);

};
return _0x12e448['finish']=_0x12e448,_0x2b924c||!0x1===_0x205ce8['queue']?this['each'](_0x12e448):this['queue'](_0x205ce8['queue'],_0x12e448);

},'stop':function(_0x41836f,_0x113919,_0x41bbed){
var _0x311736=function(_0x1828d8){
var _0x2b9e15=_0x1828d8['stop'];
delete _0x1828d8['stop'];
_0x2b9e15(_0x41bbed);

};
return'string'!=typeof _0x41836f&&(_0x41bbed=_0x113919,_0x113919=_0x41836f,_0x41836f=void 0x0),_0x113919&&!0x1!==_0x41836f&&this['queue'](_0x41836f||'fx',[]),this['each'](function(){
var _0x31c2d9=!0x0,_0x28cbce=null!=_0x41836f&&_0x41836f+'queueHooks',_0x4475c9=_0x511a65['timers'],_0x239f26=_0xbf178a['get'](this);
if(_0x28cbce)_0x239f26[_0x28cbce]&&_0x239f26[_0x28cbce]['stop']&&_0x311736(_0x239f26[_0x28cbce]);
else for(_0x28cbce in _0x239f26)_0x239f26[_0x28cbce]&&_0x239f26[_0x28cbce]['stop']&&_0x5d3a34['test'](_0x28cbce)&&_0x311736(_0x239f26[_0x28cbce]);
for(_0x28cbce=_0x4475c9['length'];
_0x28cbce--;
)_0x4475c9[_0x28cbce]['elem']!==this||null!=_0x41836f&&_0x4475c9[_0x28cbce]['queue']!==_0x41836f||(_0x4475c9[_0x28cbce]['anim']['stop'](_0x41bbed),_0x31c2d9=!0x1,_0x4475c9['splice'](_0x28cbce,0x1));
!_0x31c2d9&&_0x41bbed||_0x511a65['dequeue'](this,_0x41836f);

});

},'finish':function(_0x5f569a){
return!0x1!==_0x5f569a&&(_0x5f569a=_0x5f569a||'fx'),this['each'](function(){
var _0x48bc9e,_0x159fe5=_0xbf178a['get'](this),_0x2735a9=_0x159fe5[_0x5f569a+'queue'];
_0x48bc9e=_0x159fe5[_0x5f569a+'queueHooks'];
var _0x3220cc=_0x511a65['timers'],_0x297ad6=_0x2735a9?_0x2735a9['length']:0x0;
_0x159fe5['finish']=!0x0;
_0x511a65['queue'](this,_0x5f569a,[]);
_0x48bc9e&&_0x48bc9e['stop']&&_0x48bc9e['stop']['call'](this,!0x0);
for(_0x48bc9e=_0x3220cc['length'];
_0x48bc9e--;
)_0x3220cc[_0x48bc9e]['elem']===this&&_0x3220cc[_0x48bc9e]['queue']===_0x5f569a&&(_0x3220cc[_0x48bc9e]['anim']['stop'](!0x0),_0x3220cc['splice'](_0x48bc9e,0x1));
for(_0x48bc9e=0x0;
_0x48bc9e<_0x297ad6;
_0x48bc9e++)_0x2735a9[_0x48bc9e]&&_0x2735a9[_0x48bc9e]['finish']&&_0x2735a9[_0x48bc9e]['finish']['call'](this);
delete _0x159fe5['finish'];

});

}
});
_0x511a65['each'](['toggle','show','hide'],function(_0x1dc1df,_0x1f177b){
var _0x2fbcb8=_0x511a65['fn'][_0x1f177b];
_0x511a65['fn'][_0x1f177b]=function(_0x328d87,_0x550c7c,_0x2d820a){
return null==_0x328d87||'boolean'==typeof _0x328d87?_0x2fbcb8['apply'](this,arguments):this['animate'](_0x306f41(_0x1f177b,!0x0),_0x328d87,_0x550c7c,_0x2d820a);

};

});
_0x511a65['each']({
'slideDown':_0x306f41('show'),'slideUp':_0x306f41('hide'),'slideToggle':_0x306f41('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x1a444c,_0x4e0fe6){
_0x511a65['fn'][_0x1a444c]=function(_0x1c0870,_0x562410,_0x3cf3e7){
return this['animate'](_0x4e0fe6,_0x1c0870,_0x562410,_0x3cf3e7);

};

});
_0x511a65['timers']=[];
_0x511a65['fx']['tick']=function(){
var _0x412d26,_0x315036=0x0,_0x3c01cd=_0x511a65['timers'];
for(_0x355587=_0x511a65['now']();
_0x315036<_0x3c01cd['length'];
_0x315036++)_0x412d26=_0x3c01cd[_0x315036],_0x412d26()||_0x3c01cd[_0x315036]!==_0x412d26||_0x3c01cd['splice'](_0x315036--,0x1);
_0x3c01cd['length']||_0x511a65['fx']['stop']();
_0x355587=void 0x0;

};
_0x511a65['fx']['timer']=function(_0x1e5d2b){
_0x511a65['timers']['push'](_0x1e5d2b);
_0x511a65['fx']['start']();

};
_0x511a65['fx']['interval']=0xd;
_0x511a65['fx']['start']=function(){
_0x37d365||(_0x37d365=!0x0,_0x285b02());

};
_0x511a65['fx']['stop']=function(){
_0x37d365=null;

};
_0x511a65['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x511a65['fn']['delay']=function(_0x1ccbcf,_0x46e049){
return _0x1ccbcf=_0x511a65['fx']?_0x511a65['fx']['speeds'][_0x1ccbcf]||_0x1ccbcf:_0x1ccbcf,_0x46e049=_0x46e049||'fx',this['queue'](_0x46e049,function(_0x3a56c0,_0xeabe67){
var _0x5d60bd=_0x936036['setTimeout'](_0x3a56c0,_0x1ccbcf);
_0xeabe67['stop']=function(){
_0x936036['clearTimeout'](_0x5d60bd);

};

});

};
var _0x45f918=_0x5b44cf['createElement']('input'),_0x5aab0c=_0x5b44cf['createElement']('select')['appendChild'](_0x5b44cf['createElement']('option'));
_0x45f918['type']='checkbox';
_0xfbc354['checkOn']=''!==_0x45f918['value'];
_0xfbc354['optSelected']=_0x5aab0c['selected'];
_0x45f918=_0x5b44cf['createElement']('input');
_0x45f918['value']='t';
_0x45f918['type']='radio';
_0xfbc354['radioValue']='t'===_0x45f918['value'];
var _0x515924,_0xf5ecf5=_0x511a65['expr']['attrHandle'];
_0x511a65['fn']['extend']({
'attr':function(_0x308bcc,_0x1c3e52){
return _0x3913f0(this,_0x511a65['attr'],_0x308bcc,_0x1c3e52,0x1<arguments['length']);

},'removeAttr':function(_0xdc6f99){
return this['each'](function(){
_0x511a65['removeAttr'](this,_0xdc6f99);

});

}
});
_0x511a65['extend']({
'attr':function(_0x2dcfa7,_0x48ba7f,_0x5bfad9){
var _0xfe26b8,_0x120c7d,_0x41cbe4=_0x2dcfa7['nodeType'];
if(0x3!==_0x41cbe4&&0x8!==_0x41cbe4&&0x2!==_0x41cbe4)return'undefined'==typeof _0x2dcfa7['getAttribute']?_0x511a65['prop'](_0x2dcfa7,_0x48ba7f,_0x5bfad9):(0x1===_0x41cbe4&&_0x511a65['isXMLDoc'](_0x2dcfa7)||(_0x120c7d=_0x511a65['attrHooks'][_0x48ba7f['toLowerCase']()]||(_0x511a65['expr']['match']['bool']['test'](_0x48ba7f)?_0x515924:void 0x0)),void 0x0!==_0x5bfad9?null===_0x5bfad9?void _0x511a65['removeAttr'](_0x2dcfa7,_0x48ba7f):_0x120c7d&&'set'in _0x120c7d&&void 0x0!==(_0xfe26b8=_0x120c7d['set'](_0x2dcfa7,_0x5bfad9,_0x48ba7f))?_0xfe26b8:(_0x2dcfa7['setAttribute'](_0x48ba7f,_0x5bfad9+''),_0x5bfad9):_0x120c7d&&'get'in _0x120c7d&&null!==(_0xfe26b8=_0x120c7d['get'](_0x2dcfa7,_0x48ba7f))?_0xfe26b8:(_0xfe26b8=_0x511a65['find']['attr'](_0x2dcfa7,_0x48ba7f),null==_0xfe26b8?void 0x0:_0xfe26b8));

},'attrHooks':{
'type':{
'set':function(_0x6b5aa9,_0x1a2221){
if(!_0xfbc354['radioValue']&&'radio'===_0x1a2221&&_0x9a546(_0x6b5aa9,'input')){
var _0x495fb6=_0x6b5aa9['value'];
return _0x6b5aa9['setAttribute']('type',_0x1a2221),_0x495fb6&&(_0x6b5aa9['value']=_0x495fb6),_0x1a2221;

}
}
}
},'removeAttr':function(_0x3aad48,_0x1fca0c){
var _0x4ad2d9,_0x220cb0=0x0,_0x3b007d=_0x1fca0c&&_0x1fca0c['match'](_0x38cf58);
if(_0x3b007d&&0x1===_0x3aad48['nodeType'])for(;
_0x4ad2d9=_0x3b007d[_0x220cb0++];
)_0x3aad48['removeAttribute'](_0x4ad2d9);

}
});
_0x515924={
'set':function(_0x21eed8,_0x4dd417,_0x19c4a2){
return!0x1===_0x4dd417?_0x511a65['removeAttr'](_0x21eed8,_0x19c4a2):_0x21eed8['setAttribute'](_0x19c4a2,_0x19c4a2),_0x19c4a2;

}
};
_0x511a65['each'](_0x511a65['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x10e62a,_0x21cd9b){
var _0x5f0b17=_0xf5ecf5[_0x21cd9b]||_0x511a65['find']['attr'];
_0xf5ecf5[_0x21cd9b]=function(_0x599983,_0x4abde4,_0xa226ff){
var _0x4066a1,_0x60a521,_0x14319f=_0x4abde4['toLowerCase']();
return _0xa226ff||(_0x60a521=_0xf5ecf5[_0x14319f],_0xf5ecf5[_0x14319f]=_0x4066a1,_0x4066a1=null!=_0x5f0b17(_0x599983,_0x4abde4,_0xa226ff)?_0x14319f:null,_0xf5ecf5[_0x14319f]=_0x60a521),_0x4066a1;

};

});
var _0x3eea23=/^(?:input|select|textarea|button)$/i,_0x3cddea=/^(?:a|area)$/i;
_0x511a65['fn']['extend']({
'prop':function(_0x5bfad,_0x4922d4){
return _0x3913f0(this,_0x511a65['prop'],_0x5bfad,_0x4922d4,0x1<arguments['length']);

},'removeProp':function(_0x2be54c){
return this['each'](function(){
delete this[_0x511a65['propFix'][_0x2be54c]||_0x2be54c];

});

}
});
_0x511a65['extend']({
'prop':function(_0x10513f,_0x3a6e47,_0x4044c0){
var _0x54b5bd,_0x996a9e,_0x5e2b9a=_0x10513f['nodeType'];
if(0x3!==_0x5e2b9a&&0x8!==_0x5e2b9a&&0x2!==_0x5e2b9a)return 0x1===_0x5e2b9a&&_0x511a65['isXMLDoc'](_0x10513f)||(_0x3a6e47=_0x511a65['propFix'][_0x3a6e47]||_0x3a6e47,_0x996a9e=_0x511a65['propHooks'][_0x3a6e47]),void 0x0!==_0x4044c0?_0x996a9e&&'set'in _0x996a9e&&void 0x0!==(_0x54b5bd=_0x996a9e['set'](_0x10513f,_0x4044c0,_0x3a6e47))?_0x54b5bd:_0x10513f[_0x3a6e47]=_0x4044c0:_0x996a9e&&'get'in _0x996a9e&&null!==(_0x54b5bd=_0x996a9e['get'](_0x10513f,_0x3a6e47))?_0x54b5bd:_0x10513f[_0x3a6e47];

},'propHooks':{
'tabIndex':{
'get':function(_0x34d3d5){
var _0x425589=_0x511a65['find']['attr'](_0x34d3d5,'tabindex');
return _0x425589?parseInt(_0x425589,0xa):_0x3eea23['test'](_0x34d3d5['nodeName'])||_0x3cddea['test'](_0x34d3d5['nodeName'])&&_0x34d3d5['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0xfbc354['optSelected']||(_0x511a65['propHooks']['selected']={
'get':function(_0x280b7c){
_0x280b7c=_0x280b7c['parentNode'];
return _0x280b7c&&_0x280b7c['parentNode']&&_0x280b7c['parentNode']['selectedIndex'],null;

},'set':function(_0x56183a){
_0x56183a=_0x56183a['parentNode'];
_0x56183a&&(_0x56183a['selectedIndex'],_0x56183a['parentNode']&&_0x56183a['parentNode']['selectedIndex']);

}
});
_0x511a65['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x511a65['propFix'][this['toLowerCase']()]=this;

});
_0x511a65['fn']['extend']({
'addClass':function(_0x5580a5){
var _0x78bf62,_0x2743bc,_0x221c2c,_0x2887d0,_0xb52b4e,_0x4ef26f,_0x1a0a70=0x0;
if(_0x511a65['isFunction'](_0x5580a5))return this['each'](function(_0x4fdcc2){
_0x511a65(this)['addClass'](_0x5580a5['call'](this,_0x4fdcc2,_0x2ffb5a(this)));

});
if('string'==typeof _0x5580a5&&_0x5580a5)for(_0x78bf62=_0x5580a5['match'](_0x38cf58)||[];
_0x2743bc=this[_0x1a0a70++];
)if(_0x2887d0=_0x2ffb5a(_0x2743bc),_0x221c2c=0x1===_0x2743bc['nodeType']&&'\x20'+_0x3ce190(_0x2887d0)+'\x20'){
for(_0x4ef26f=0x0;
_0xb52b4e=_0x78bf62[_0x4ef26f++];
)0x0>_0x221c2c['indexOf']('\x20'+_0xb52b4e+'\x20')&&(_0x221c2c+=_0xb52b4e+'\x20');
_0x221c2c=_0x3ce190(_0x221c2c);
_0x2887d0!==_0x221c2c&&_0x2743bc['setAttribute']('class',_0x221c2c);

}return this;

},'removeClass':function(_0xc5008f){
var _0x56e163,_0x14c1b1,_0x5f0c5d,_0x50469f,_0x4ae93e,_0x3d1525,_0x199357=0x0;
if(_0x511a65['isFunction'](_0xc5008f))return this['each'](function(_0x4114ad){
_0x511a65(this)['removeClass'](_0xc5008f['call'](this,_0x4114ad,_0x2ffb5a(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0xc5008f&&_0xc5008f)for(_0x56e163=_0xc5008f['match'](_0x38cf58)||[];
_0x14c1b1=this[_0x199357++];
)if(_0x50469f=_0x2ffb5a(_0x14c1b1),_0x5f0c5d=0x1===_0x14c1b1['nodeType']&&'\x20'+_0x3ce190(_0x50469f)+'\x20'){
for(_0x3d1525=0x0;
_0x4ae93e=_0x56e163[_0x3d1525++];
)for(;
-0x1<_0x5f0c5d['indexOf']('\x20'+_0x4ae93e+'\x20');
)_0x5f0c5d=_0x5f0c5d['replace']('\x20'+_0x4ae93e+'\x20','\x20');
_0x5f0c5d=_0x3ce190(_0x5f0c5d);
_0x50469f!==_0x5f0c5d&&_0x14c1b1['setAttribute']('class',_0x5f0c5d);

}return this;

},'toggleClass':function(_0x225a8a,_0x2604b6){
var _0x1886fa=typeof _0x225a8a;
return'boolean'==typeof _0x2604b6&&'string'===_0x1886fa?_0x2604b6?this['addClass'](_0x225a8a):this['removeClass'](_0x225a8a):_0x511a65['isFunction'](_0x225a8a)?this['each'](function(_0x54b793){
_0x511a65(this)['toggleClass'](_0x225a8a['call'](this,_0x54b793,_0x2ffb5a(this),_0x2604b6),_0x2604b6);

}):this['each'](function(){
var _0x259c3d,_0x111d9d,_0x5380e1,_0x487632;
if('string'===_0x1886fa){
_0x111d9d=0x0;
_0x5380e1=_0x511a65(this);
for(_0x487632=_0x225a8a['match'](_0x38cf58)||[];
_0x259c3d=_0x487632[_0x111d9d++];
)_0x5380e1['hasClass'](_0x259c3d)?_0x5380e1['removeClass'](_0x259c3d):_0x5380e1['addClass'](_0x259c3d);

}else void 0x0!==_0x225a8a&&'boolean'!==_0x1886fa||(_0x259c3d=_0x2ffb5a(this),_0x259c3d&&_0xbf178a['set'](this,'__className__',_0x259c3d),this['setAttribute']&&this['setAttribute']('class',_0x259c3d||!0x1===_0x225a8a?'':_0xbf178a['get'](this,'__className__')||''));

});

},'hasClass':function(_0x18b58e){
var _0x2242a7,_0x3e314=0x0;
for(_0x18b58e='\x20'+_0x18b58e+'\x20';
_0x2242a7=this[_0x3e314++];
)if(0x1===_0x2242a7['nodeType']&&-0x1<('\x20'+_0x3ce190(_0x2ffb5a(_0x2242a7))+'\x20')['indexOf'](_0x18b58e))return!0x0;
return!0x1;

}
});
var _0x1fec7e=/\r/g;
_0x511a65['fn']['extend']({
'val':function(_0x16edb5){
var _0x3bd64b,_0x11e9d6,_0x464023,_0x1458b2=this[0x0];
if(arguments['length'])return _0x464023=_0x511a65['isFunction'](_0x16edb5),this['each'](function(_0x24bf11){
var _0x478792;
0x1===this['nodeType']&&(_0x478792=_0x464023?_0x16edb5['call'](this,_0x24bf11,_0x511a65(this)['val']()):_0x16edb5,null==_0x478792?_0x478792='':'number'==typeof _0x478792?_0x478792+='':Array['isArray'](_0x478792)&&(_0x478792=_0x511a65['map'](_0x478792,function(_0x4e15df){
return null==_0x4e15df?'':_0x4e15df+'';

})),_0x3bd64b=_0x511a65['valHooks'][this['type']]||_0x511a65['valHooks'][this['nodeName']['toLowerCase']()],_0x3bd64b&&'set'in _0x3bd64b&&void 0x0!==_0x3bd64b['set'](this,_0x478792,'value')||(this['value']=_0x478792));

});
if(_0x1458b2)return _0x3bd64b=_0x511a65['valHooks'][_0x1458b2['type']]||_0x511a65['valHooks'][_0x1458b2['nodeName']['toLowerCase']()],_0x3bd64b&&'get'in _0x3bd64b&&void 0x0!==(_0x11e9d6=_0x3bd64b['get'](_0x1458b2,'value'))?_0x11e9d6:(_0x11e9d6=_0x1458b2['value'],'string'==typeof _0x11e9d6?_0x11e9d6['replace'](_0x1fec7e,''):null==_0x11e9d6?'':_0x11e9d6);

}
});
_0x511a65['extend']({
'valHooks':{
'option':{
'get':function(_0x29d97a){
var _0x2b8797=_0x511a65['find']['attr'](_0x29d97a,'value');
return null!=_0x2b8797?_0x2b8797:_0x3ce190(_0x511a65['text'](_0x29d97a));

}
},'select':{
'get':function(_0x585804){
var _0x1e9574,_0x482eb8,_0xdaf68e=_0x585804['options'],_0x644994=_0x585804['selectedIndex'],_0x49b601='select-one'===_0x585804['type'],_0x2baeff=_0x49b601?null:[],_0x30524b=_0x49b601?_0x644994+0x1:_0xdaf68e['length'];
for(_0x482eb8=0x0>_0x644994?_0x30524b:_0x49b601?_0x644994:0x0;
_0x482eb8<_0x30524b;
_0x482eb8++)if(_0x1e9574=_0xdaf68e[_0x482eb8],(_0x1e9574['selected']||_0x482eb8===_0x644994)&&!_0x1e9574['disabled']&&(!_0x1e9574['parentNode']['disabled']||!_0x9a546(_0x1e9574['parentNode'],'optgroup'))){
if(_0x585804=_0x511a65(_0x1e9574)['val'](),_0x49b601)return _0x585804;
_0x2baeff['push'](_0x585804);

}return _0x2baeff;

},'set':function(_0x5ced2b,_0x5ea04f){
for(var _0x41c5db,_0x5e3629,_0x49c2a2=_0x5ced2b['options'],_0x158bd5=_0x511a65['makeArray'](_0x5ea04f),_0x10861a=_0x49c2a2['length'];
_0x10861a--;
)_0x5e3629=_0x49c2a2[_0x10861a],(_0x5e3629['selected']=-0x1<_0x511a65['inArray'](_0x511a65['valHooks']['option']['get'](_0x5e3629),_0x158bd5))&&(_0x41c5db=!0x0);
return _0x41c5db||(_0x5ced2b['selectedIndex']=-0x1),_0x158bd5;

}
}
}
});
_0x511a65['each'](['radio','checkbox'],function(){
_0x511a65['valHooks'][this]={
'set':function(_0x31a158,_0x3207bd){
if(Array['isArray'](_0x3207bd))return _0x31a158['checked']=-0x1<_0x511a65['inArray'](_0x511a65(_0x31a158)['val'](),_0x3207bd);

}
};
_0xfbc354['checkOn']||(_0x511a65['valHooks'][this]['get']=function(_0x881dcc){
return null===_0x881dcc['getAttribute']('value')?'on':_0x881dcc['value'];

});

});
var _0x1ddee8=/^(?:focusinfocus|focusoutblur)$/;
_0x511a65['extend'](_0x511a65['event'],{
'trigger':function(_0x294ede,_0x339431,_0x5bdf72,_0x46af78){
var _0x4ce828,_0x417b28,_0x13a58d,_0x5ab359,_0x3d8cb7,_0x4499b0,_0x268a2d,_0x5f3830=[_0x5bdf72||_0x5b44cf],_0x297f88=_0x268820['call'](_0x294ede,'type')?_0x294ede['type']:_0x294ede;
_0x4ce828=_0x268820['call'](_0x294ede,'namespace')?_0x294ede['namespace']['split']('.'):[];
if(_0x417b28=_0x13a58d=_0x5bdf72=_0x5bdf72||_0x5b44cf,0x3!==_0x5bdf72['nodeType']&&0x8!==_0x5bdf72['nodeType']&&!_0x1ddee8['test'](_0x297f88+_0x511a65['event']['triggered'])&&(-0x1<_0x297f88['indexOf']('.')&&(_0x4ce828=_0x297f88['split']('.'),_0x297f88=_0x4ce828['shift'](),_0x4ce828['sort']()),_0x3d8cb7=0x0>_0x297f88['indexOf'](':')&&'on'+_0x297f88,_0x294ede=_0x294ede[_0x511a65['expando']]?_0x294ede:new _0x511a65['Event'](_0x297f88,'object'==typeof _0x294ede&&_0x294ede),_0x294ede['isTrigger']=_0x46af78?0x2:0x3,_0x294ede['namespace']=_0x4ce828['join']('.'),_0x294ede['rnamespace']=_0x294ede['namespace']?RegExp('(^|\x5c.)'+_0x4ce828['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x294ede['result']=void 0x0,_0x294ede['target']||(_0x294ede['target']=_0x5bdf72),_0x339431=null==_0x339431?[_0x294ede]:_0x511a65['makeArray'](_0x339431,[_0x294ede]),_0x268a2d=_0x511a65['event']['special'][_0x297f88]||{

},_0x46af78||!_0x268a2d['trigger']||!0x1!==_0x268a2d['trigger']['apply'](_0x5bdf72,_0x339431))){
if(!_0x46af78&&!_0x268a2d['noBubble']&&!_0x511a65['isWindow'](_0x5bdf72)){
_0x5ab359=_0x268a2d['delegateType']||_0x297f88;
for(_0x1ddee8['test'](_0x5ab359+_0x297f88)||(_0x417b28=_0x417b28['parentNode']);
_0x417b28;
_0x417b28=_0x417b28['parentNode'])_0x5f3830['push'](_0x417b28),_0x13a58d=_0x417b28;
_0x13a58d===(_0x5bdf72['ownerDocument']||_0x5b44cf)&&_0x5f3830['push'](_0x13a58d['defaultView']||_0x13a58d['parentWindow']||_0x936036);

}for(_0x4ce828=0x0;
(_0x417b28=_0x5f3830[_0x4ce828++])&&!_0x294ede['isPropagationStopped']();
)_0x294ede['type']=0x1<_0x4ce828?_0x5ab359:_0x268a2d['bindType']||_0x297f88,(_0x4499b0=(_0xbf178a['get'](_0x417b28,'events')||{

})[_0x294ede['type']]&&_0xbf178a['get'](_0x417b28,'handle'))&&_0x4499b0['apply'](_0x417b28,_0x339431),(_0x4499b0=_0x3d8cb7&&_0x417b28[_0x3d8cb7])&&_0x4499b0['apply']&&_0x3523ff(_0x417b28)&&(_0x294ede['result']=_0x4499b0['apply'](_0x417b28,_0x339431),!0x1===_0x294ede['result']&&_0x294ede['preventDefault']());
return _0x294ede['type']=_0x297f88,_0x46af78||_0x294ede['isDefaultPrevented']()||_0x268a2d['_default']&&!0x1!==_0x268a2d['_default']['apply'](_0x5f3830['pop'](),_0x339431)||!_0x3523ff(_0x5bdf72)||_0x3d8cb7&&_0x511a65['isFunction'](_0x5bdf72[_0x297f88])&&!_0x511a65['isWindow'](_0x5bdf72)&&(_0x13a58d=_0x5bdf72[_0x3d8cb7],_0x13a58d&&(_0x5bdf72[_0x3d8cb7]=null),_0x511a65['event']['triggered']=_0x297f88,_0x5bdf72[_0x297f88](),_0x511a65['event']['triggered']=void 0x0,_0x13a58d&&(_0x5bdf72[_0x3d8cb7]=_0x13a58d)),_0x294ede['result'];

}
},'simulate':function(_0x41a7b8,_0xccd5ae,_0xfc25a3){
_0x41a7b8=_0x511a65['extend'](new _0x511a65['Event'](),_0xfc25a3,{
'type':_0x41a7b8,'isSimulated':!0x0
});
_0x511a65['event']['trigger'](_0x41a7b8,null,_0xccd5ae);

}
});
_0x511a65['fn']['extend']({
'trigger':function(_0x16f5f9,_0x32a6d9){
return this['each'](function(){
_0x511a65['event']['trigger'](_0x16f5f9,_0x32a6d9,this);

});

},'triggerHandler':function(_0x3faee6,_0x3271f4){
var _0x38ad43=this[0x0];
if(_0x38ad43)return _0x511a65['event']['trigger'](_0x3faee6,_0x3271f4,_0x38ad43,!0x0);

}
});
_0x511a65['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x1f304f,_0x48f3ac){
_0x511a65['fn'][_0x48f3ac]=function(_0x11853f,_0x4c58f7){
return 0x0<arguments['length']?this['on'](_0x48f3ac,null,_0x11853f,_0x4c58f7):this['trigger'](_0x48f3ac);

};

});
_0x511a65['fn']['extend']({
'hover':function(_0x567f3f,_0x59443e){
return this['mouseenter'](_0x567f3f)['mouseleave'](_0x59443e||_0x567f3f);

}
});
_0xfbc354['focusin']='onfocusin'in _0x936036;
_0xfbc354['focusin']||_0x511a65['each']({
'focus':'focusin','blur':'focusout'
},function(_0x4ef597,_0x1ac786){
var _0xea0250=function(_0x7eeff5){
_0x511a65['event']['simulate'](_0x1ac786,_0x7eeff5['target'],_0x511a65['event']['fix'](_0x7eeff5));

};
_0x511a65['event']['special'][_0x1ac786]={
'setup':function(){
var _0x7067a0=this['ownerDocument']||this,_0x123364=_0xbf178a['access'](_0x7067a0,_0x1ac786);
_0x123364||_0x7067a0['addEventListener'](_0x4ef597,_0xea0250,!0x0);
_0xbf178a['access'](_0x7067a0,_0x1ac786,(_0x123364||0x0)+0x1);

},'teardown':function(){
var _0x330e21=this['ownerDocument']||this,_0x526840=_0xbf178a['access'](_0x330e21,_0x1ac786)-0x1;
_0x526840?_0xbf178a['access'](_0x330e21,_0x1ac786,_0x526840):(_0x330e21['removeEventListener'](_0x4ef597,_0xea0250,!0x0),_0xbf178a['remove'](_0x330e21,_0x1ac786));

}
};

});
var _0xd1c459=_0x936036['location'],_0x16eb20=_0x511a65['now'](),_0x146b7e=/\?/;
_0x511a65['parseXML']=function(_0x1f0a1d){
var _0x16bf52;
if(!_0x1f0a1d||'string'!=typeof _0x1f0a1d)return null;
try{
_0x16bf52=new _0x936036['DOMParser']()['parseFromString'](_0x1f0a1d,'text/xml');

}catch(_0x3b6edb){
_0x16bf52=void 0x0;

}return _0x16bf52&&!_0x16bf52['getElementsByTagName']('parsererror')['length']||_0x511a65['error']('Invalid\x20XML:\x20'+_0x1f0a1d),_0x16bf52;

};
var _0x4b99fd=/\[\]$/,_0x46dcf4=/\r?\n/g,_0x1dfdb1=/^(?:submit|button|image|reset|file)$/i,_0x55bfd4=/^(?:input|select|textarea|keygen)/i;
_0x511a65['param']=function(_0x1baba,_0x7840f6){
var _0x577381,_0x596bc3=[],_0x3ded7=function(_0x3db165,_0x2c4afe){
var _0x27066f=_0x511a65['isFunction'](_0x2c4afe)?_0x2c4afe():_0x2c4afe;
_0x596bc3[_0x596bc3['length']]=encodeURIComponent(_0x3db165)+'='+encodeURIComponent(null==_0x27066f?'':_0x27066f);

};
if(Array['isArray'](_0x1baba)||_0x1baba['jquery']&&!_0x511a65['isPlainObject'](_0x1baba))_0x511a65['each'](_0x1baba,function(){
_0x3ded7(this['name'],this['value']);

});
else for(_0x577381 in _0x1baba)_0x3888d1(_0x577381,_0x1baba[_0x577381],_0x7840f6,_0x3ded7);
return _0x596bc3['join']('&');

};
_0x511a65['fn']['extend']({
'serialize':function(){
return _0x511a65['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x164970=_0x511a65['prop'](this,'elements');
return _0x164970?_0x511a65['makeArray'](_0x164970):this;

})['filter'](function(){
var _0x989949=this['type'];
return this['name']&&!_0x511a65(this)['is'](':disabled')&&_0x55bfd4['test'](this['nodeName'])&&!_0x1dfdb1['test'](_0x989949)&&(this['checked']||!_0x7103b2['test'](_0x989949));

})['map'](function(_0x233774,_0x4fec5c){
var _0x189a54=_0x511a65(this)['val']();
return null==_0x189a54?null:Array['isArray'](_0x189a54)?_0x511a65['map'](_0x189a54,function(_0x5a0bcb){
return{
'name':_0x4fec5c['name'],'value':_0x5a0bcb['replace'](_0x46dcf4,'\x0d\x0a')
};

}):{
'name':_0x4fec5c['name'],'value':_0x189a54['replace'](_0x46dcf4,'\x0d\x0a')
};

})['get']();

}
});
var _0x43163e=/%20/g,_0x537265=/#.*$/,_0x1114bc=/([?&])_=[^&]*/,_0x4143bd=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x2f38ba=/^(?:GET|HEAD)$/,_0x2522dc=/^\/\//,_0x29a86a={

},_0x10924b={

},_0x4d3af2='*/'['concat']('*'),_0x549c1c=_0x5b44cf['createElement']('a');
_0x549c1c['href']=_0xd1c459['href'];
_0x511a65['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0xd1c459['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0xd1c459['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x4d3af2,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x511a65['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0xd7e8ff,_0xd14fb9){
return _0xd14fb9?_0x257332(_0x257332(_0xd7e8ff,_0x511a65['ajaxSettings']),_0xd14fb9):_0x257332(_0x511a65['ajaxSettings'],_0xd7e8ff);

},'ajaxPrefilter':_0xc0eb4a(_0x29a86a),'ajaxTransport':_0xc0eb4a(_0x10924b),'ajax':function(_0x271583,_0x508484){
function _0x11ba67(_0xaeae14,_0x1a1e3c,_0xb7977,_0x118d31){
var _0x2acb03,_0x513a2c,_0xbfcb1a,_0x5a6be4,_0x3e3142=_0x1a1e3c;
if(!_0x273380){
_0x273380=!0x0;
_0x2751d9&&_0x936036['clearTimeout'](_0x2751d9);
_0x5226ef=void 0x0;
_0x381d64=_0x118d31||'';
_0x28e09a['readyState']=0x0<_0xaeae14?0x4:0x0;
_0x118d31=0xc8<=_0xaeae14&&0x12c>_0xaeae14||0x130===_0xaeae14;
if(_0xb7977){
_0xbfcb1a=_0x3b4f9d;
for(var _0x335d71=_0x28e09a,_0x19670d,_0x47995e,_0xa2a60e,_0x509734,_0x4aac92=_0xbfcb1a['contents'],_0x363159=_0xbfcb1a['dataTypes'];
'*'===_0x363159[0x0];
)_0x363159['shift'](),void 0x0===_0x19670d&&(_0x19670d=_0xbfcb1a['mimeType']||_0x335d71['getResponseHeader']('Content-Type'));
if(_0x19670d)for(_0x47995e in _0x4aac92)if(_0x4aac92[_0x47995e]&&_0x4aac92[_0x47995e]['test'](_0x19670d)){
_0x363159['unshift'](_0x47995e);
break;

}if(_0x363159[0x0]in _0xb7977)_0xa2a60e=_0x363159[0x0];
else{
for(_0x47995e in _0xb7977){
if(!_0x363159[0x0]||_0xbfcb1a['converters'][_0x47995e+'\x20'+_0x363159[0x0]]){
_0xa2a60e=_0x47995e;
break;

}_0x509734||(_0x509734=_0x47995e);

}_0xa2a60e=_0xa2a60e||_0x509734;

}_0xbfcb1a=_0xb7977=_0xa2a60e?(_0xa2a60e!==_0x363159[0x0]&&_0x363159['unshift'](_0xa2a60e),_0xb7977[_0xa2a60e]):void 0x0;

}var _0x32ad3e;
_0x352d2d:{
_0xb7977=_0x3b4f9d;
_0x19670d=_0xbfcb1a;
_0x47995e=_0x28e09a;
_0xa2a60e=_0x118d31;
var _0x15f97f,_0x222aeb,_0x5b5a90;
_0xbfcb1a={

};
_0x335d71=_0xb7977['dataTypes']['slice']();
if(_0x335d71[0x1])for(_0x15f97f in _0xb7977['converters'])_0xbfcb1a[_0x15f97f['toLowerCase']()]=_0xb7977['converters'][_0x15f97f];
for(_0x509734=_0x335d71['shift']();
_0x509734;
)if(_0xb7977['responseFields'][_0x509734]&&(_0x47995e[_0xb7977['responseFields'][_0x509734]]=_0x19670d),!_0x5b5a90&&_0xa2a60e&&_0xb7977['dataFilter']&&(_0x19670d=_0xb7977['dataFilter'](_0x19670d,_0xb7977['dataType'])),_0x5b5a90=_0x509734,_0x509734=_0x335d71['shift']())if('*'===_0x509734)_0x509734=_0x5b5a90;
else if('*'!==_0x5b5a90&&_0x5b5a90!==_0x509734){
if(_0x15f97f=_0xbfcb1a[_0x5b5a90+'\x20'+_0x509734]||_0xbfcb1a['*\x20'+_0x509734],!_0x15f97f)for(_0x32ad3e in _0xbfcb1a)if(_0x222aeb=_0x32ad3e['split']('\x20'),_0x222aeb[0x1]===_0x509734&&(_0x15f97f=_0xbfcb1a[_0x5b5a90+'\x20'+_0x222aeb[0x0]]||_0xbfcb1a['*\x20'+_0x222aeb[0x0]])){
!0x0===_0x15f97f?_0x15f97f=_0xbfcb1a[_0x32ad3e]:!0x0!==_0xbfcb1a[_0x32ad3e]&&(_0x509734=_0x222aeb[0x0],_0x335d71['unshift'](_0x222aeb[0x1]));
break;

}if(!0x0!==_0x15f97f)if(_0x15f97f&&_0xb7977['throws'])_0x19670d=_0x15f97f(_0x19670d);
else try{
_0x19670d=_0x15f97f(_0x19670d);

}catch(_0x5bc5bb){
_0x32ad3e={
'state':'parsererror','error':_0x15f97f?_0x5bc5bb:'No\x20conversion\x20from\x20'+_0x5b5a90+'\x20to\x20'+_0x509734
};
break _0x352d2d;

}
}_0x32ad3e={
'state':'success','data':_0x19670d
};

}_0xbfcb1a=_0x32ad3e;
_0x118d31?(_0x3b4f9d['ifModified']&&(_0x5a6be4=_0x28e09a['getResponseHeader']('Last-Modified'),_0x5a6be4&&(_0x511a65['lastModified'][_0x406e4c]=_0x5a6be4),_0x5a6be4=_0x28e09a['getResponseHeader']('etag'),_0x5a6be4&&(_0x511a65['etag'][_0x406e4c]=_0x5a6be4)),0xcc===_0xaeae14||'HEAD'===_0x3b4f9d['type']?_0x3e3142='nocontent':0x130===_0xaeae14?_0x3e3142='notmodified':(_0x3e3142=_0xbfcb1a['state'],_0x2acb03=_0xbfcb1a['data'],_0x513a2c=_0xbfcb1a['error'],_0x118d31=!_0x513a2c)):(_0x513a2c=_0x3e3142,!_0xaeae14&&_0x3e3142||(_0x3e3142='error',0x0>_0xaeae14&&(_0xaeae14=0x0)));
_0x28e09a['status']=_0xaeae14;
_0x28e09a['statusText']=(_0x1a1e3c||_0x3e3142)+'';
_0x118d31?_0x615601['resolveWith'](_0x25205f,[_0x2acb03,_0x3e3142,_0x28e09a]):_0x615601['rejectWith'](_0x25205f,[_0x28e09a,_0x3e3142,_0x513a2c]);
_0x28e09a['statusCode'](_0x3a942a);
_0x3a942a=void 0x0;
_0x368467&&_0xb8861c['trigger'](_0x118d31?'ajaxSuccess':'ajaxError',[_0x28e09a,_0x3b4f9d,_0x118d31?_0x2acb03:_0x513a2c]);
_0x3bf645['fireWith'](_0x25205f,[_0x28e09a,_0x3e3142]);
_0x368467&&(_0xb8861c['trigger']('ajaxComplete',[_0x28e09a,_0x3b4f9d]),--_0x511a65['active']||_0x511a65['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x271583&&(_0x508484=_0x271583,_0x271583=void 0x0);
_0x508484=_0x508484||{

};
var _0x5226ef,_0x406e4c,_0x381d64,_0x2129df,_0x2751d9,_0xcdb98f,_0x273380,_0x368467,_0x5c23d7,_0x299c91,_0x3b4f9d=_0x511a65['ajaxSetup']({

},_0x508484),_0x25205f=_0x3b4f9d['context']||_0x3b4f9d,_0xb8861c=_0x3b4f9d['context']&&(_0x25205f['nodeType']||_0x25205f['jquery'])?_0x511a65(_0x25205f):_0x511a65['event'],_0x615601=_0x511a65['Deferred'](),_0x3bf645=_0x511a65['Callbacks']('once\x20memory'),_0x3a942a=_0x3b4f9d['statusCode']||{

},_0x2bab4a={

},_0x1abf6e={

},_0xbbb12c='canceled',_0x28e09a={
'readyState':0x0,'getResponseHeader':function(_0x42d90e){
var _0x44bb99;
if(_0x273380){
if(!_0x2129df)for(_0x2129df={

};
_0x44bb99=_0x4143bd['exec'](_0x381d64);
)_0x2129df[_0x44bb99[0x1]['toLowerCase']()]=_0x44bb99[0x2];
_0x44bb99=_0x2129df[_0x42d90e['toLowerCase']()];

}return null==_0x44bb99?null:_0x44bb99;

},'getAllResponseHeaders':function(){
return _0x273380?_0x381d64:null;

},'setRequestHeader':function(_0x22a2eb,_0x3450b1){
return null==_0x273380&&(_0x22a2eb=_0x1abf6e[_0x22a2eb['toLowerCase']()]=_0x1abf6e[_0x22a2eb['toLowerCase']()]||_0x22a2eb,_0x2bab4a[_0x22a2eb]=_0x3450b1),this;

},'overrideMimeType':function(_0x257c44){
return null==_0x273380&&(_0x3b4f9d['mimeType']=_0x257c44),this;

},'statusCode':function(_0x5339c4){
var _0x11c00d;
if(_0x5339c4)if(_0x273380)_0x28e09a['always'](_0x5339c4[_0x28e09a['status']]);
else for(_0x11c00d in _0x5339c4)_0x3a942a[_0x11c00d]=[_0x3a942a[_0x11c00d],_0x5339c4[_0x11c00d]];
return this;

},'abort':function(_0x3413cc){
_0x3413cc=_0x3413cc||_0xbbb12c;
return _0x5226ef&&_0x5226ef['abort'](_0x3413cc),_0x11ba67(0x0,_0x3413cc),this;

}
};
if(_0x615601['promise'](_0x28e09a),_0x3b4f9d['url']=((_0x271583||_0x3b4f9d['url']||_0xd1c459['href'])+'')['replace'](_0x2522dc,_0xd1c459['protocol']+'//'),_0x3b4f9d['type']=_0x508484['method']||_0x508484['type']||_0x3b4f9d['method']||_0x3b4f9d['type'],_0x3b4f9d['dataTypes']=(_0x3b4f9d['dataType']||'*')['toLowerCase']()['match'](_0x38cf58)||[''],null==_0x3b4f9d['crossDomain']){
_0xcdb98f=_0x5b44cf['createElement']('a');
try{
_0xcdb98f['href']=_0x3b4f9d['url'],_0xcdb98f['href']=_0xcdb98f['href'],_0x3b4f9d['crossDomain']=_0x549c1c['protocol']+'//'+_0x549c1c['host']!=_0xcdb98f['protocol']+'//'+_0xcdb98f['host'];

}catch(_0x9458){
_0x3b4f9d['crossDomain']=!0x0;

}
}if(_0x3b4f9d['data']&&_0x3b4f9d['processData']&&'string'!=typeof _0x3b4f9d['data']&&(_0x3b4f9d['data']=_0x511a65['param'](_0x3b4f9d['data'],_0x3b4f9d['traditional'])),_0x28252a(_0x29a86a,_0x3b4f9d,_0x508484,_0x28e09a),_0x273380)return _0x28e09a;
(_0x368467=_0x511a65['event']&&_0x3b4f9d['global'])&&0x0===_0x511a65['active']++&&_0x511a65['event']['trigger']('ajaxStart');
_0x3b4f9d['type']=_0x3b4f9d['type']['toUpperCase']();
_0x3b4f9d['hasContent']=!_0x2f38ba['test'](_0x3b4f9d['type']);
_0x406e4c=_0x3b4f9d['url']['replace'](_0x537265,'');
_0x3b4f9d['hasContent']?_0x3b4f9d['data']&&_0x3b4f9d['processData']&&0x0===(_0x3b4f9d['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x3b4f9d['data']=_0x3b4f9d['data']['replace'](_0x43163e,'+')):(_0x299c91=_0x3b4f9d['url']['slice'](_0x406e4c['length']),_0x3b4f9d['data']&&(_0x406e4c+=(_0x146b7e['test'](_0x406e4c)?'&':'?')+_0x3b4f9d['data'],delete _0x3b4f9d['data']),!0x1===_0x3b4f9d['cache']&&(_0x406e4c=_0x406e4c['replace'](_0x1114bc,'$1'),_0x299c91=(_0x146b7e['test'](_0x406e4c)?'&':'?')+'_='+_0x16eb20++ +_0x299c91),_0x3b4f9d['url']=_0x406e4c+_0x299c91);
_0x3b4f9d['ifModified']&&(_0x511a65['lastModified'][_0x406e4c]&&_0x28e09a['setRequestHeader']('If-Modified-Since',_0x511a65['lastModified'][_0x406e4c]),_0x511a65['etag'][_0x406e4c]&&_0x28e09a['setRequestHeader']('If-None-Match',_0x511a65['etag'][_0x406e4c]));
(_0x3b4f9d['data']&&_0x3b4f9d['hasContent']&&!0x1!==_0x3b4f9d['contentType']||_0x508484['contentType'])&&_0x28e09a['setRequestHeader']('Content-Type',_0x3b4f9d['contentType']);
_0x28e09a['setRequestHeader']('Accept',_0x3b4f9d['dataTypes'][0x0]&&_0x3b4f9d['accepts'][_0x3b4f9d['dataTypes'][0x0]]?_0x3b4f9d['accepts'][_0x3b4f9d['dataTypes'][0x0]]+('*'!==_0x3b4f9d['dataTypes'][0x0]?',\x20'+_0x4d3af2+';
\x20q=0.01':''):_0x3b4f9d['accepts']['*']);
for(_0x5c23d7 in _0x3b4f9d['headers'])_0x28e09a['setRequestHeader'](_0x5c23d7,_0x3b4f9d['headers'][_0x5c23d7]);
if(_0x3b4f9d['beforeSend']&&(!0x1===_0x3b4f9d['beforeSend']['call'](_0x25205f,_0x28e09a,_0x3b4f9d)||_0x273380))return _0x28e09a['abort']();
if(_0xbbb12c='abort',_0x3bf645['add'](_0x3b4f9d['complete']),_0x28e09a['done'](_0x3b4f9d['success']),_0x28e09a['fail'](_0x3b4f9d['error']),_0x5226ef=_0x28252a(_0x10924b,_0x3b4f9d,_0x508484,_0x28e09a)){
if(_0x28e09a['readyState']=0x1,_0x368467&&_0xb8861c['trigger']('ajaxSend',[_0x28e09a,_0x3b4f9d]),_0x273380)return _0x28e09a;
_0x3b4f9d['async']&&0x0<_0x3b4f9d['timeout']&&(_0x2751d9=_0x936036['setTimeout'](function(){
_0x28e09a['abort']('timeout');

},_0x3b4f9d['timeout']));
try{
_0x273380=!0x1,_0x5226ef['send'](_0x2bab4a,_0x11ba67);

}catch(_0x131dc0){
if(_0x273380)throw _0x131dc0;
_0x11ba67(-0x1,_0x131dc0);

}
}else _0x11ba67(-0x1,'No\x20Transport');
return _0x28e09a;

},'getJSON':function(_0x5e81d2,_0x3000d8,_0x15ca36){
return _0x511a65['get'](_0x5e81d2,_0x3000d8,_0x15ca36,'json');

},'getScript':function(_0x4510b5,_0x201265){
return _0x511a65['get'](_0x4510b5,void 0x0,_0x201265,'script');

}
});
_0x511a65['each'](['get','post'],function(_0x54f828,_0x17893a){
_0x511a65[_0x17893a]=function(_0x121291,_0x7b8388,_0x39929c,_0x1e0e17){
return _0x511a65['isFunction'](_0x7b8388)&&(_0x1e0e17=_0x1e0e17||_0x39929c,_0x39929c=_0x7b8388,_0x7b8388=void 0x0),_0x511a65['ajax'](_0x511a65['extend']({
'url':_0x121291,'type':_0x17893a,'dataType':_0x1e0e17,'data':_0x7b8388,'success':_0x39929c
},_0x511a65['isPlainObject'](_0x121291)&&_0x121291));

};

});
_0x511a65['_evalUrl']=function(_0x1ea754){
return _0x511a65['ajax']({
'url':_0x1ea754,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x511a65['fn']['extend']({
'wrapAll':function(_0x305627){
var _0x36a12f;
return this[0x0]&&(_0x511a65['isFunction'](_0x305627)&&(_0x305627=_0x305627['call'](this[0x0])),_0x36a12f=_0x511a65(_0x305627,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x36a12f['insertBefore'](this[0x0]),_0x36a12f['map'](function(){
for(var _0x37b9f4=this;
_0x37b9f4['firstElementChild'];
)_0x37b9f4=_0x37b9f4['firstElementChild'];
return _0x37b9f4;

})['append'](this)),this;

},'wrapInner':function(_0x225860){
return _0x511a65['isFunction'](_0x225860)?this['each'](function(_0xcc5543){
_0x511a65(this)['wrapInner'](_0x225860['call'](this,_0xcc5543));

}):this['each'](function(){
var _0x5f3d2b=_0x511a65(this),_0x315924=_0x5f3d2b['contents']();
_0x315924['length']?_0x315924['wrapAll'](_0x225860):_0x5f3d2b['append'](_0x225860);

});

},'wrap':function(_0x323858){
var _0x3e9869=_0x511a65['isFunction'](_0x323858);
return this['each'](function(_0x450913){
_0x511a65(this)['wrapAll'](_0x3e9869?_0x323858['call'](this,_0x450913):_0x323858);

});

},'unwrap':function(_0x1847ca){
return this['parent'](_0x1847ca)['not']('body')['each'](function(){
_0x511a65(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x511a65['expr']['pseudos']['hidden']=function(_0x35a256){
return!_0x511a65['expr']['pseudos']['visible'](_0x35a256);

};
_0x511a65['expr']['pseudos']['visible']=function(_0x106db){
return!(!_0x106db['offsetWidth']&&!_0x106db['offsetHeight']&&!_0x106db['getClientRects']()['length']);

};
_0x511a65['ajaxSettings']['xhr']=function(){
try{
return new _0x936036['XMLHttpRequest']();

}catch(_0xd62d9d){

}
};
var _0x6a5ebf={
'0':0xc8,1223:0xcc
},_0x10fc8a=_0x511a65['ajaxSettings']['xhr']();
_0xfbc354['cors']=!!_0x10fc8a&&'withCredentials'in _0x10fc8a;
_0xfbc354['ajax']=_0x10fc8a=!!_0x10fc8a;
_0x511a65['ajaxTransport'](function(_0xa3670d){
var _0x1ffc0e,_0x3133d7;
if(_0xfbc354['cors']||_0x10fc8a&&!_0xa3670d['crossDomain'])return{
'send':function(_0x1bea47,_0x298911){
var _0x10b5c2,_0x794da=_0xa3670d['xhr']();
if(_0x794da['open'](_0xa3670d['type'],_0xa3670d['url'],_0xa3670d['async'],_0xa3670d['username'],_0xa3670d['password']),_0xa3670d['xhrFields'])for(_0x10b5c2 in _0xa3670d['xhrFields'])_0x794da[_0x10b5c2]=_0xa3670d['xhrFields'][_0x10b5c2];
_0xa3670d['mimeType']&&_0x794da['overrideMimeType']&&_0x794da['overrideMimeType'](_0xa3670d['mimeType']);
_0xa3670d['crossDomain']||_0x1bea47['X-Requested-With']||(_0x1bea47['X-Requested-With']='XMLHttpRequest');
for(_0x10b5c2 in _0x1bea47)_0x794da['setRequestHeader'](_0x10b5c2,_0x1bea47[_0x10b5c2]);
_0x1ffc0e=function(_0x36d502){
return function(){
_0x1ffc0e&&(_0x1ffc0e=_0x3133d7=_0x794da['onload']=_0x794da['onerror']=_0x794da['onabort']=_0x794da['onreadystatechange']=null,'abort'===_0x36d502?_0x794da['abort']():'error'===_0x36d502?'number'!=typeof _0x794da['status']?_0x298911(0x0,'error'):_0x298911(_0x794da['status'],_0x794da['statusText']):_0x298911(_0x6a5ebf[_0x794da['status']]||_0x794da['status'],_0x794da['statusText'],'text'!==(_0x794da['responseType']||'text')||'string'!=typeof _0x794da['responseText']?{
'binary':_0x794da['response']
}:{
'text':_0x794da['responseText']
},_0x794da['getAllResponseHeaders']()));

};

};
_0x794da['onload']=_0x1ffc0e();
_0x3133d7=_0x794da['onerror']=_0x1ffc0e('error');
void 0x0!==_0x794da['onabort']?_0x794da['onabort']=_0x3133d7:_0x794da['onreadystatechange']=function(){
0x4===_0x794da['readyState']&&_0x936036['setTimeout'](function(){
_0x1ffc0e&&_0x3133d7();

});

};
_0x1ffc0e=_0x1ffc0e('abort');
try{
_0x794da['send'](_0xa3670d['hasContent']&&_0xa3670d['data']||null);

}catch(_0x3f73e){
if(_0x1ffc0e)throw _0x3f73e;

}
},'abort':function(){
_0x1ffc0e&&_0x1ffc0e();

}
};

});
_0x511a65['ajaxPrefilter'](function(_0x37d9ea){
_0x37d9ea['crossDomain']&&(_0x37d9ea['contents']['script']=!0x1);

});
_0x511a65['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x36a930){
return _0x511a65['globalEval'](_0x36a930),_0x36a930;

}
}
});
_0x511a65['ajaxPrefilter']('script',function(_0x5b4277){
void 0x0===_0x5b4277['cache']&&(_0x5b4277['cache']=!0x1);
_0x5b4277['crossDomain']&&(_0x5b4277['type']='GET');

});
_0x511a65['ajaxTransport']('script',function(_0x580a7c){
if(_0x580a7c['crossDomain']){
var _0x117cd4,_0x15ccf9;
return{
'send':function(_0x161e12,_0x37839d){
_0x117cd4=_0x511a65('<script>')['prop']({
'charset':_0x580a7c['scriptCharset'],'src':_0x580a7c['url']
})['on']('load\x20error',_0x15ccf9=function(_0x672e38){
_0x117cd4['remove']();
_0x15ccf9=null;
_0x672e38&&_0x37839d('error'===_0x672e38['type']?0x194:0xc8,_0x672e38['type']);

});
_0x5b44cf['head']['appendChild'](_0x117cd4[0x0]);

},'abort':function(){
_0x15ccf9&&_0x15ccf9();

}
};

}
});
var _0x44f5f4=[],_0x1b1952=/(=)\?(?=&|$)|\?\?/;
_0x511a65['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x1788ae=_0x44f5f4['pop']()||_0x511a65['expando']+'_'+_0x16eb20++;
return this[_0x1788ae]=!0x0,_0x1788ae;

}
});
_0x511a65['ajaxPrefilter']('json\x20jsonp',function(_0x511762,_0x132fd5,_0x9841d8){
var _0xe0031,_0x56e1f8,_0x2133f8,_0x4d1b61=!0x1!==_0x511762['jsonp']&&(_0x1b1952['test'](_0x511762['url'])?'url':'string'==typeof _0x511762['data']&&0x0===(_0x511762['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x1b1952['test'](_0x511762['data'])&&'data');
if(_0x4d1b61||'jsonp'===_0x511762['dataTypes'][0x0])return _0xe0031=_0x511762['jsonpCallback']=_0x511a65['isFunction'](_0x511762['jsonpCallback'])?_0x511762['jsonpCallback']():_0x511762['jsonpCallback'],_0x4d1b61?_0x511762[_0x4d1b61]=_0x511762[_0x4d1b61]['replace'](_0x1b1952,'$1'+_0xe0031):!0x1!==_0x511762['jsonp']&&(_0x511762['url']+=(_0x146b7e['test'](_0x511762['url'])?'&':'?')+_0x511762['jsonp']+'='+_0xe0031),_0x511762['converters']['script\x20json']=function(){
return _0x2133f8||_0x511a65['error'](_0xe0031+'\x20was\x20not\x20called'),_0x2133f8[0x0];

},_0x511762['dataTypes'][0x0]='json',_0x56e1f8=_0x936036[_0xe0031],_0x936036[_0xe0031]=function(){
_0x2133f8=arguments;

},_0x9841d8['always'](function(){
void 0x0===_0x56e1f8?_0x511a65(_0x936036)['removeProp'](_0xe0031):_0x936036[_0xe0031]=_0x56e1f8;
_0x511762[_0xe0031]&&(_0x511762['jsonpCallback']=_0x132fd5['jsonpCallback'],_0x44f5f4['push'](_0xe0031));
_0x2133f8&&_0x511a65['isFunction'](_0x56e1f8)&&_0x56e1f8(_0x2133f8[0x0]);
_0x2133f8=_0x56e1f8=void 0x0;

}),'script';

});
var _0x3379a6=_0xfbc354,_0x1e7a6b,_0x4ec698=_0x5b44cf['implementation']['createHTMLDocument']('')['body'];
_0x1e7a6b=(_0x4ec698['innerHTML']='<form></form><form></form>',0x2===_0x4ec698['childNodes']['length']);
_0x3379a6['createHTMLDocument']=_0x1e7a6b;
_0x511a65['parseHTML']=function(_0x531f31,_0x552b1f,_0x5a92b8){
if('string'!=typeof _0x531f31)return[];
'boolean'==typeof _0x552b1f&&(_0x5a92b8=_0x552b1f,_0x552b1f=!0x1);
var _0x41a802,_0x4b6bd7,_0x57bdb6;
return _0x552b1f||(_0xfbc354['createHTMLDocument']?(_0x552b1f=_0x5b44cf['implementation']['createHTMLDocument'](''),_0x41a802=_0x552b1f['createElement']('base'),_0x41a802['href']=_0x5b44cf['location']['href'],_0x552b1f['head']['appendChild'](_0x41a802)):_0x552b1f=_0x5b44cf),_0x4b6bd7=_0x1ae2be['exec'](_0x531f31),_0x57bdb6=!_0x5a92b8&&[],_0x4b6bd7?[_0x552b1f['createElement'](_0x4b6bd7[0x1])]:(_0x4b6bd7=_0x309a7b([_0x531f31],_0x552b1f,_0x57bdb6),_0x57bdb6&&_0x57bdb6['length']&&_0x511a65(_0x57bdb6)['remove'](),_0x511a65['merge']([],_0x4b6bd7['childNodes']));

};
_0x511a65['fn']['load']=function(_0x4b3878,_0x10b310,_0x2a9693){
var _0x149770,_0x3a4107,_0x3ac32e,_0x741918=this,_0x58a7ee=_0x4b3878['indexOf']('\x20');
return-0x1<_0x58a7ee&&(_0x149770=_0x3ce190(_0x4b3878['slice'](_0x58a7ee)),_0x4b3878=_0x4b3878['slice'](0x0,_0x58a7ee)),_0x511a65['isFunction'](_0x10b310)?(_0x2a9693=_0x10b310,_0x10b310=void 0x0):_0x10b310&&'object'==typeof _0x10b310&&(_0x3a4107='POST'),0x0<_0x741918['length']&&_0x511a65['ajax']({
'url':_0x4b3878,'type':_0x3a4107||'GET','dataType':'html','data':_0x10b310
})['done'](function(_0x12306b){
_0x3ac32e=arguments;
_0x741918['html'](_0x149770?_0x511a65('<div>')['append'](_0x511a65['parseHTML'](_0x12306b))['find'](_0x149770):_0x12306b);

})['always'](_0x2a9693&&function(_0x28b6bb,_0x5dfeb5){
_0x741918['each'](function(){
_0x2a9693['apply'](this,_0x3ac32e||[_0x28b6bb['responseText'],_0x5dfeb5,_0x28b6bb]);

});

}),this;

};
_0x511a65['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x2eb1db,_0xababdc){
_0x511a65['fn'][_0xababdc]=function(_0x752c9d){
return this['on'](_0xababdc,_0x752c9d);

};

});
_0x511a65['expr']['pseudos']['animated']=function(_0x4bbd27){
return _0x511a65['grep'](_0x511a65['timers'],function(_0x4ac1e1){
return _0x4bbd27===_0x4ac1e1['elem'];

})['length'];

};
_0x511a65['offset']={
'setOffset':function(_0x4677d8,_0x370653,_0x4a03fe){
var _0x2eef98,_0x2efd03,_0x482392,_0xf4c85f,_0x151ce7,_0x13b08b,_0x5793f0=_0x511a65['css'](_0x4677d8,'position'),_0x1a080b=_0x511a65(_0x4677d8),_0x2d9ef8={

};
'static'===_0x5793f0&&(_0x4677d8['style']['position']='relative');
_0x151ce7=_0x1a080b['offset']();
_0x482392=_0x511a65['css'](_0x4677d8,'top');
_0x13b08b=_0x511a65['css'](_0x4677d8,'left');
('absolute'===_0x5793f0||'fixed'===_0x5793f0)&&-0x1<(_0x482392+_0x13b08b)['indexOf']('auto')?(_0x2eef98=_0x1a080b['position'](),_0xf4c85f=_0x2eef98['top'],_0x2efd03=_0x2eef98['left']):(_0xf4c85f=parseFloat(_0x482392)||0x0,_0x2efd03=parseFloat(_0x13b08b)||0x0);
_0x511a65['isFunction'](_0x370653)&&(_0x370653=_0x370653['call'](_0x4677d8,_0x4a03fe,_0x511a65['extend']({

},_0x151ce7)));
null!=_0x370653['top']&&(_0x2d9ef8['top']=_0x370653['top']-_0x151ce7['top']+_0xf4c85f);
null!=_0x370653['left']&&(_0x2d9ef8['left']=_0x370653['left']-_0x151ce7['left']+_0x2efd03);
'using'in _0x370653?_0x370653['using']['call'](_0x4677d8,_0x2d9ef8):_0x1a080b['css'](_0x2d9ef8);

}
};
_0x511a65['fn']['extend']({
'offset':function(_0x4d5c74){
if(arguments['length'])return void 0x0===_0x4d5c74?this:this['each'](function(_0x17079c){
_0x511a65['offset']['setOffset'](this,_0x4d5c74,_0x17079c);

});
var _0x43c5fb,_0x12a28d,_0x5a2be3,_0x3e1bdc,_0x1daa5c=this[0x0];
if(_0x1daa5c)return _0x1daa5c['getClientRects']()['length']?(_0x5a2be3=_0x1daa5c['getBoundingClientRect'](),_0x43c5fb=_0x1daa5c['ownerDocument'],_0x12a28d=_0x43c5fb['documentElement'],_0x3e1bdc=_0x43c5fb['defaultView'],{
'top':_0x5a2be3['top']+_0x3e1bdc['pageYOffset']-_0x12a28d['clientTop'],'left':_0x5a2be3['left']+_0x3e1bdc['pageXOffset']-_0x12a28d['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x4be19e,_0xb49a4e,_0x1f63d8=this[0x0],_0x45dbe6={
'top':0x0,'left':0x0
};
return'fixed'===_0x511a65['css'](_0x1f63d8,'position')?_0xb49a4e=_0x1f63d8['getBoundingClientRect']():(_0x4be19e=this['offsetParent'](),_0xb49a4e=this['offset'](),_0x9a546(_0x4be19e[0x0],'html')||(_0x45dbe6=_0x4be19e['offset']()),_0x45dbe6={
'top':_0x45dbe6['top']+_0x511a65['css'](_0x4be19e[0x0],'borderTopWidth',!0x0),'left':_0x45dbe6['left']+_0x511a65['css'](_0x4be19e[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0xb49a4e['top']-_0x45dbe6['top']-_0x511a65['css'](_0x1f63d8,'marginTop',!0x0),'left':_0xb49a4e['left']-_0x45dbe6['left']-_0x511a65['css'](_0x1f63d8,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0xaf9a77=this['offsetParent'];
_0xaf9a77&&'static'===_0x511a65['css'](_0xaf9a77,'position');
)_0xaf9a77=_0xaf9a77['offsetParent'];
return _0xaf9a77||_0x293d4e;

});

}
});
_0x511a65['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x32f105,_0x3a7fb0){
var _0x259663='pageYOffset'===_0x3a7fb0;
_0x511a65['fn'][_0x32f105]=function(_0x1722e9){
return _0x3913f0(this,function(_0x19580c,_0x3a6467,_0x567be2){
var _0x316c57;
return _0x511a65['isWindow'](_0x19580c)?_0x316c57=_0x19580c:0x9===_0x19580c['nodeType']&&(_0x316c57=_0x19580c['defaultView']),void 0x0===_0x567be2?_0x316c57?_0x316c57[_0x3a7fb0]:_0x19580c[_0x3a6467]:void(_0x316c57?_0x316c57['scrollTo'](_0x259663?_0x316c57['pageXOffset']:_0x567be2,_0x259663?_0x567be2:_0x316c57['pageYOffset']):_0x19580c[_0x3a6467]=_0x567be2);

},_0x32f105,_0x1722e9,arguments['length']);

};

});
_0x511a65['each'](['top','left'],function(_0x1dfa59,_0x46bc49){
_0x511a65['cssHooks'][_0x46bc49]=_0x382fb5(_0xfbc354['pixelPosition'],function(_0x236d8f,_0x751997){
if(_0x751997)return _0x751997=_0x1d8c3c(_0x236d8f,_0x46bc49),_0x1038aa['test'](_0x751997)?_0x511a65(_0x236d8f)['position']()[_0x46bc49]+'px':_0x751997;

});

});
_0x511a65['each']({
'Height':'height','Width':'width'
},function(_0x58a3e2,_0x37503f){
_0x511a65['each']({
'padding':'inner'+_0x58a3e2,'content':_0x37503f,'':'outer'+_0x58a3e2
},function(_0x5333b7,_0xeb5846){
_0x511a65['fn'][_0xeb5846]=function(_0x4aacb6,_0x394bf7){
var _0x506130=arguments['length']&&(_0x5333b7||'boolean'!=typeof _0x4aacb6),_0x5051f0=_0x5333b7||(!0x0===_0x4aacb6||!0x0===_0x394bf7?'margin':'border');
return _0x3913f0(this,function(_0x5217a6,_0x5b7abf,_0xb2b82c){
var _0x3fbd59;
return _0x511a65['isWindow'](_0x5217a6)?0x0===_0xeb5846['indexOf']('outer')?_0x5217a6['inner'+_0x58a3e2]:_0x5217a6['document']['documentElement']['client'+_0x58a3e2]:0x9===_0x5217a6['nodeType']?(_0x3fbd59=_0x5217a6['documentElement'],Math['max'](_0x5217a6['body']['scroll'+_0x58a3e2],_0x3fbd59['scroll'+_0x58a3e2],_0x5217a6['body']['offset'+_0x58a3e2],_0x3fbd59['offset'+_0x58a3e2],_0x3fbd59['client'+_0x58a3e2])):void 0x0===_0xb2b82c?_0x511a65['css'](_0x5217a6,_0x5b7abf,_0x5051f0):_0x511a65['style'](_0x5217a6,_0x5b7abf,_0xb2b82c,_0x5051f0);

},_0x37503f,_0x506130?_0x4aacb6:void 0x0,_0x506130);

};

});

});
_0x511a65['fn']['extend']({
'bind':function(_0x2b8a55,_0x4dbccb,_0xcd8f2f){
return this['on'](_0x2b8a55,null,_0x4dbccb,_0xcd8f2f);

},'unbind':function(_0x592c83,_0x721e86){
return this['off'](_0x592c83,null,_0x721e86);

},'delegate':function(_0x22195c,_0x3a2f1f,_0xed3288,_0x28bb49){
return this['on'](_0x3a2f1f,_0x22195c,_0xed3288,_0x28bb49);

},'undelegate':function(_0x526ce8,_0x39a7e7,_0x599c2c){
return 0x1===arguments['length']?this['off'](_0x526ce8,'**'):this['off'](_0x39a7e7,_0x526ce8||'**',_0x599c2c);

}
});
_0x511a65['holdReady']=function(_0xd8a6ae){
_0xd8a6ae?_0x511a65['readyWait']++:_0x511a65['ready'](!0x0);

};
_0x511a65['isArray']=Array['isArray'];
_0x511a65['parseJSON']=JSON['parse'];
_0x511a65['nodeName']=_0x9a546;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x511a65;

});
var _0x3e832c=_0x936036['jQuery'],_0x35b9dc=_0x936036['$'];
return _0x511a65['noConflict']=function(_0x377733){
return _0x936036['$']===_0x511a65&&(_0x936036['$']=_0x35b9dc),_0x377733&&_0x936036['jQuery']===_0x511a65&&(_0x936036['jQuery']=_0x3e832c),_0x511a65;

},_0x4104c1||(_0x936036['jQuery']=_0x936036['$']=_0x511a65),_0x511a65;

});
function getInternetExplorerVersion(){
var _0x45315f=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x45315f=parseFloat(RegExp['$1']));
return _0x45315f;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x292a87){
for(var _0xb58a7b=window['location']['search']['substring'](0x1)['split']('&'),_0x10a871=0x0;
_0x10a871<_0xb58a7b['length'];
_0x10a871++){
var _0x34aab3=_0xb58a7b[_0x10a871]['split']('=');
if(decodeURIComponent(_0x34aab3[0x0])==_0x292a87)return decodeURIComponent(_0x34aab3[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x59619f,_0x14dbcc){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x14dbcc||null;
this['settings']={

};
for(var _0x16c32d in this['defaults'])this['settings'][_0x16c32d]=this['defaults'][_0x16c32d];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x59619f))for(var _0x186fc6 in _0x59619f)this['settings'][_0x186fc6]=_0x59619f[_0x186fc6];
'[object\x20Function]'===Object['prototype']['toString']['call'](jukebox['Manager'])&&(jukebox['Manager']=new jukebox['Manager']());
this['resource']=this['isPlaying']=null;
this['resource']='[object\x20Object]'===Object['prototype']['toString']['call'](jukebox['Manager'])?jukebox['Manager']['getPlayableResource'](this['settings']['resources']):this['settings']['resources'][0x0]||null;
if(null===this['resource'])throw'Your\x20browser\x20can\x27t\x20playback\x20the\x20given\x20resources\x20-\x20or\x20you\x20have\x20missed\x20to\x20include\x20jukebox.Manager';
this['__init']();
return this;

};
jukebox['__jukeboxId']=0x0;
jukebox['Player']['prototype']={
'defaults':{
'resources':[],'autoplay':!0x1,'spritemap':{

},'flashMediaElement':'./swf/FlashMediaElement.swf','timeout':0x3e8
},'__addToManager':function(){
!0x0!==this['__wasAddedToManager']&&(jukebox['Manager']['add'](this),this['__wasAddedToManager']=!0x0);

},'__init':function(){
var _0x242ac4=this,_0x4c1c3c=this['settings'],_0x2cecac={

},_0x2643d3;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x2cecac=jukebox['Manager']['features']);
if(!0x0===_0x2cecac['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x2d931e=function(_0x85ce32){
_0x242ac4['__addToManager'](_0x85ce32);

};
this['context']['addEventListener']('canplaythrough',_0x2d931e,!0x0);
window['setTimeout'](function(){
_0x242ac4['context']['removeEventListener']('canplaythrough',_0x2d931e,!0x0);
_0x2d931e('timeout');

},_0x4c1c3c['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x2643d3 in this['HTML5API'])this[_0x2643d3]=this['HTML5API'][_0x2643d3];
0x1<_0x2cecac['channels']?!0x0===_0x4c1c3c['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x4c1c3c['spritemap'][_0x4c1c3c['autoplay']]&&this['play'](_0x4c1c3c['autoplay']):0x1===_0x2cecac['channels']&&void 0x0!==_0x4c1c3c['spritemap'][_0x4c1c3c['autoplay']]&&(this['backgroundMusic']=_0x4c1c3c['spritemap'][_0x4c1c3c['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x4c1c3c['autoplay']));
0x1==_0x2cecac['channels']&&!0x0!==_0x4c1c3c['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x242ac4['isPlaying']&&(_0x242ac4['pause'](),_0x242ac4['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x242ac4['__wasAutoPaused']&&(_0x242ac4['resume'](),delete _0x242ac4['_wasAutoPaused']);

}));

}else if(!0x0===_0x2cecac['flashaudio']){
for(_0x2643d3 in this['FLASHAPI'])this[_0x2643d3]=this['FLASHAPI'][_0x2643d3];
_0x2cecac=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x4c1c3c['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x2cecac);
!0x0===_0x4c1c3c['autoplay']?this['play'](0x0):_0x4c1c3c['spritemap'][_0x4c1c3c['autoplay']]&&this['play'](_0x4c1c3c['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x1f6e15){
var _0x599a40,_0xb5479e=this['settings']['flashMediaElement'],_0x478635,_0x225db6={
'flashvars':_0x1f6e15['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x599a40=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x599a40);
var _0x2bcdee=document['createElement']('object');
_0x2bcdee['id']='jukebox-flashstream-'+this['id'];
_0x2bcdee['setAttribute']('type','application/x-shockwave-flash');
_0x2bcdee['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x2bcdee['setAttribute']('width','0');
_0x2bcdee['setAttribute']('height','0');
_0x225db6['movie']=_0xb5479e+'?x='+(Date['now']?Date['now']():+new Date());
_0x225db6['flashvars']=_0x1f6e15['join']('&amp;
');
for(_0x478635 in _0x225db6)_0x1f6e15=document['createElement']('param'),_0x1f6e15['setAttribute']('name',_0x478635),_0x1f6e15['setAttribute']('value',_0x225db6[_0x478635]),_0x2bcdee['appendChild'](_0x1f6e15);
_0x599a40['outerHTML']=_0x2bcdee['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x599a40=document['createElement']('embed');
_0x599a40['id']='jukebox-flashstream-'+this['id'];
_0x599a40['setAttribute']('type','application/x-shockwave-flash');
_0x599a40['setAttribute']('width','100');
_0x599a40['setAttribute']('height','100');
_0x225db6['play']=!0x1;
_0x225db6['loop']=!0x1;
_0x225db6['src']=_0xb5479e+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x478635 in _0x225db6)_0x599a40['setAttribute'](_0x478635,_0x225db6[_0x478635]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x599a40);
this['context']=_0x599a40;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0xe39205=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0xe39205,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0xe39205-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x26edb8,_0x579feb){
if(null!==this['isPlaying']&&!0x0!==_0x579feb)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x26edb8,this['id']);
else{
var _0x5eefac=this['settings']['spritemap'],_0xbc6b2;
if(void 0x0!==_0x5eefac[_0x26edb8])_0xbc6b2=_0x5eefac[_0x26edb8]['start'];
else if('number'===typeof _0x26edb8){
_0xbc6b2=_0x26edb8;
for(var _0x4661fe in _0x5eefac)if(_0xbc6b2>=_0x5eefac[_0x4661fe]['start']&&_0xbc6b2<=_0x5eefac[_0x4661fe]['end']){
_0x26edb8=_0x4661fe;
break;

}
}void 0x0!==_0xbc6b2&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x5eefac[_0x26edb8])&&(this['isPlaying']=this['settings']['spritemap'][_0x26edb8],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0xbc6b2));

}
},'stop':function(){
this['__lastPosition']=0x0;
this['isPlaying']=null;
this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause']();
return!0x0;

},'pause':function(){
this['isPlaying']=null;
this['__lastPosition']=this['getCurrentTime']();
this['context']['pause']();
return this['__lastPosition'];

},'resume':function(_0xcb06f5){
_0xcb06f5='number'===typeof _0xcb06f5?_0xcb06f5:this['__lastPosition'];
if(null!==_0xcb06f5)return this['play'](_0xcb06f5),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x3d4d9a){
this['context']['volume']=_0x3d4d9a;
return 0.0001>Math['abs'](this['context']['volume']-_0x3d4d9a)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x12a05f){
try{
return this['context']['currentTime']=_0x12a05f,!0x0;

}catch(_0x1a64b5){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x7b5da8){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x7b5da8),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x3f96f9){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x3f96f9):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x50ca99){
this['features']={

};
this['codecs']={

};
this['__players']={

};
this['__playersLength']=0x0;
this['__clones']={

};
this['__queue']=[];
this['settings']={

};
for(var _0x5be1dd in this['defaults'])this['settings'][_0x5be1dd]=this['defaults'][_0x5be1dd];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x50ca99))for(var _0x39fc6a in _0x50ca99)this['settings'][_0x39fc6a]=_0x50ca99[_0x39fc6a];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x549855=window['Audio']&&new Audio();
if(_0x549855&&_0x549855['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x260703=[{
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
}],_0x3944b0,_0x3082c0,_0x2009bd=0x0,_0x387368=_0x260703['length'];
_0x2009bd<_0x387368;
_0x2009bd++)if(_0x3082c0=_0x260703[_0x2009bd]['e'],_0x260703[_0x2009bd]['m']['length']&&'object'===typeof _0x260703[_0x2009bd]['m'])for(var _0xf929dd=0x0,_0x360323=_0x260703[_0x2009bd]['m']['length'];
_0xf929dd<_0x360323;
_0xf929dd++)if(_0x3944b0=_0x260703[_0x2009bd]['m'][_0xf929dd],''!==_0x549855['canPlayType'](_0x3944b0)){
this['codecs'][_0x3082c0]=_0x3944b0;
break;

}else this['codecs'][_0x3082c0]||(this['codecs'][_0x3082c0]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x549855['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x549855['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0xa05d41){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x46c6f9){
return this['__players']&&void 0x0!==this['__players'][_0x46c6f9]?this['__players'][_0x46c6f9]:null;

},'__getClone':function(_0x355e9c,_0x1623aa){
for(var _0x2dbdb2 in this['__clones']){
var _0x36c656=this['__clones'][_0x2dbdb2];
if(null===_0x36c656['isPlaying']&&_0x36c656['origin']===_0x355e9c)return _0x36c656;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x1623aa)){
_0x2dbdb2={

};
for(var _0x1c4274 in _0x1623aa)_0x2dbdb2[_0x1c4274]=_0x1623aa[_0x1c4274];
_0x2dbdb2['autoplay']=!0x1;
_0x1c4274=new jukebox['Player'](_0x2dbdb2,_0x355e9c);
_0x1c4274['isClone']=!0x0;
_0x1c4274['wasReady']=!0x1;
return this['__clones'][_0x1c4274['id']]=_0x1c4274;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x4ac357=this['__queue'][0x0],_0x4d73cd=this['__getPlayerById'](_0x4ac357['origin']);
if(null!==_0x4d73cd){
var _0x35bfdd=this['__getClone'](_0x4ac357['origin'],_0x4d73cd['settings']);
null!==_0x35bfdd&&(!0x0===this['features']['volume']&&(_0x4d73cd=this['__players'][_0x4ac357['origin']])&&_0x35bfdd['setVolume'](_0x4d73cd['getVolume']()),this['add'](_0x35bfdd),_0x35bfdd['play'](_0x4ac357['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x35bfdd in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x4ac357=this['__queue'][0x0],_0x4d73cd=this['__getPlayerById'](_0x4ac357['origin']),null!==_0x4d73cd&&_0x4d73cd['play'](_0x4ac357['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x4ac357=this['__players'][_0x35bfdd],_0x4d73cd=_0x4ac357['getCurrentTime']()||0x0,_0x4ac357['isPlaying']&&!0x1===_0x4ac357['wasReady']?_0x4ac357['wasReady']=_0x4ac357['setCurrentTime'](_0x4ac357['isPlaying']['start']):_0x4ac357['isPlaying']&&!0x0===_0x4ac357['wasReady']?_0x4d73cd>_0x4ac357['isPlaying']['end']&&(!0x0===_0x4ac357['isPlaying']['loop']?_0x4ac357['play'](_0x4ac357['isPlaying']['start'],!0x0):_0x4ac357['stop']()):_0x4ac357['isClone']&&null===_0x4ac357['isPlaying']?this['remove'](_0x4ac357):void 0x0!==_0x4ac357['backgroundMusic']&&null===_0x4ac357['isPlaying']&&_0x4d73cd>_0x4ac357['backgroundMusic']['end']&&_0x4ac357['backgroundHackForiOS']();

},'getPlayableResource':function(_0x412204){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x412204)&&(_0x412204=[_0x412204]);
for(var _0x10545a=0x0,_0x1db1f9=_0x412204['length'];
_0x10545a<_0x1db1f9;
_0x10545a++){
var _0x2cecf8=_0x412204[_0x10545a],_0x543c56=_0x2cecf8['match'](/\.([^\.]*)$/)[0x1];
if(_0x543c56&&this['codecs'][_0x543c56])return _0x2cecf8;

}return null;

},'add':function(_0x357b13){
return _0x357b13 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x357b13['id']]?(this['__playersLength']++,this['__players'][_0x357b13['id']]=_0x357b13,!0x0):!0x1;

},'remove':function(_0x19afe2){
return _0x19afe2 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x19afe2['id']]?(this['__playersLength']--,delete this['__players'][_0x19afe2['id']],!0x0):!0x1;

},'addToQueue':function(_0x559937,_0x4b0043){
return('string'===typeof _0x559937||'number'===typeof _0x559937)&&void 0x0!==this['__players'][_0x4b0043]?(this['__queue']['push']({
'pointer':_0x559937,'origin':_0x4b0043
}),!0x0):!0x1;

}
};
(function(){
var _0x2fa1d0=function(){
var _0x4f1990=!![];
return function(_0x39a1de,_0x101f0e){
var _0x24b6c0=_0x4f1990?function(){
if(_0x101f0e){
var _0x2dfe25=_0x101f0e['apply'](_0x39a1de,arguments);
_0x101f0e=null;
return _0x2dfe25;

}
}:function(){

};
_0x4f1990=![];
return _0x24b6c0;

};

}();
var _0x2ba1df=_0x2fa1d0(this,function(){
var _0x4231d1=function(){

};
var _0x3daff2=function(){
var _0x1f4e4c;
try{
_0x1f4e4c=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x3d35d7){
_0x1f4e4c=window;

}return _0x1f4e4c;

};
var _0x36c572=_0x3daff2();
if(!_0x36c572['console']){
_0x36c572['console']=function(_0x3a634f){
var _0x445c86={

};
_0x445c86['log']=_0x3a634f;
_0x445c86['warn']=_0x3a634f;
_0x445c86['debug']=_0x3a634f;
_0x445c86['info']=_0x3a634f;
_0x445c86['error']=_0x3a634f;
_0x445c86['exception']=_0x3a634f;
_0x445c86['table']=_0x3a634f;
_0x445c86['trace']=_0x3a634f;
return _0x445c86;

}(_0x4231d1);

}else{
_0x36c572['console']['log']=_0x4231d1;
_0x36c572['console']['warn']=_0x4231d1;
_0x36c572['console']['debug']=_0x4231d1;
_0x36c572['console']['info']=_0x4231d1;
_0x36c572['console']['error']=_0x4231d1;
_0x36c572['console']['exception']=_0x4231d1;
_0x36c572['console']['table']=_0x4231d1;
_0x36c572['console']['trace']=_0x4231d1;

}
});
_0x2ba1df();
var _0x2fcedc=function(){
this['init']();

};
_0x2fcedc['prototype']={
'init':function(){
var _0x305e47=this||_0x392669;
_0x305e47['_counter']=0x3e8;
_0x305e47['_html5AudioPool']=[];
_0x305e47['html5PoolSize']=0xa;
_0x305e47['_codecs']={

};
_0x305e47['_howls']=[];
_0x305e47['_muted']=!0x1;
_0x305e47['_volume']=0x1;
_0x305e47['_canPlayEvent']='canplaythrough';
_0x305e47['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x305e47['masterGain']=null;
_0x305e47['noAudio']=!0x1;
_0x305e47['usingWebAudio']=!0x0;
_0x305e47['autoSuspend']=!0x1;
_0x305e47['ctx']=null;
_0x305e47['autoUnlock']=!0x0;
_0x305e47['_setup']();
return _0x305e47;

},'volume':function(_0x199a7a){
var _0x5d9240=this||_0x392669;
_0x199a7a=parseFloat(_0x199a7a);
_0x5d9240['ctx']||_0x29992e();
if('undefined'!==typeof _0x199a7a&&0x0<=_0x199a7a&&0x1>=_0x199a7a){
_0x5d9240['_volume']=_0x199a7a;
if(_0x5d9240['_muted'])return _0x5d9240;
_0x5d9240['usingWebAudio']&&_0x5d9240['masterGain']['gain']['setValueAtTime'](_0x199a7a,_0x392669['ctx']['currentTime']);
for(var _0x2a221e=0x0;
_0x2a221e<_0x5d9240['_howls']['length'];
_0x2a221e++)if(!_0x5d9240['_howls'][_0x2a221e]['_webAudio'])for(var _0x132ac3=_0x5d9240['_howls'][_0x2a221e]['_getSoundIds'](),_0x417659=0x0;
_0x417659<_0x132ac3['length'];
_0x417659++){
var _0x15d5d1=_0x5d9240['_howls'][_0x2a221e]['_soundById'](_0x132ac3[_0x417659]);
_0x15d5d1&&_0x15d5d1['_node']&&(_0x15d5d1['_node']['volume']=_0x15d5d1['_volume']*_0x199a7a);

}return _0x5d9240;

}return _0x5d9240['_volume'];

},'mute':function(_0xdf2be0){
var _0x1c58ec=this||_0x392669;
_0x1c58ec['ctx']||_0x29992e();
_0x1c58ec['_muted']=_0xdf2be0;
_0x1c58ec['usingWebAudio']&&_0x1c58ec['masterGain']['gain']['setValueAtTime'](_0xdf2be0?0x0:_0x1c58ec['_volume'],_0x392669['ctx']['currentTime']);
for(var _0x4999de=0x0;
_0x4999de<_0x1c58ec['_howls']['length'];
_0x4999de++)if(!_0x1c58ec['_howls'][_0x4999de]['_webAudio'])for(var _0x136846=_0x1c58ec['_howls'][_0x4999de]['_getSoundIds'](),_0x5cce25=0x0;
_0x5cce25<_0x136846['length'];
_0x5cce25++){
var _0x1e9014=_0x1c58ec['_howls'][_0x4999de]['_soundById'](_0x136846[_0x5cce25]);
_0x1e9014&&_0x1e9014['_node']&&(_0x1e9014['_node']['muted']=_0xdf2be0?!0x0:_0x1e9014['_muted']);

}return _0x1c58ec;

},'stop':function(){
for(var _0xa9e964=this||_0x392669,_0x304ccb=0x0;
_0x304ccb<_0xa9e964['_howls']['length'];
_0x304ccb++)_0xa9e964['_howls'][_0x304ccb]['stop']();
return _0xa9e964;

},'unload':function(){
for(var _0x4f30b6=this||_0x392669,_0x5e2093=_0x4f30b6['_howls']['length']-0x1;
0x0<=_0x5e2093;
_0x5e2093--)_0x4f30b6['_howls'][_0x5e2093]['unload']();
_0x4f30b6['usingWebAudio']&&_0x4f30b6['ctx']&&'undefined'!==typeof _0x4f30b6['ctx']['close']&&(_0x4f30b6['ctx']['close'](),_0x4f30b6['ctx']=null,_0x29992e());
return _0x4f30b6;

},'codecs':function(_0x1e443c){
return(this||_0x392669)['_codecs'][_0x1e443c['replace'](/^x-/,'')];

},'_setup':function(){
var _0x26c16e=this||_0x392669;
_0x26c16e['state']=_0x26c16e['ctx']?_0x26c16e['ctx']['state']||'suspended':'suspended';
_0x26c16e['_autoSuspend']();
if(!_0x26c16e['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x297f01=new Audio();
'undefined'===typeof _0x297f01['oncanplaythrough']&&(_0x26c16e['_canPlayEvent']='canplay');

}catch(_0x16230c){
_0x26c16e['noAudio']=!0x0;

}else _0x26c16e['noAudio']=!0x0;
try{
_0x297f01=new Audio(),_0x297f01['muted']&&(_0x26c16e['noAudio']=!0x0);

}catch(_0x438a79){

}_0x26c16e['noAudio']||_0x26c16e['_setupCodecs']();
return _0x26c16e;

},'_setupCodecs':function(){
var _0x3106da=this||_0x392669,_0x321092=null;
try{
_0x321092='undefined'!==typeof Audio?new Audio():null;

}catch(_0x30f57e){
return _0x3106da;

}if(!_0x321092||'function'!==typeof _0x321092['canPlayType'])return _0x3106da;
var _0x5a5d62=_0x321092['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x101a01=_0x3106da['_navigator']&&_0x3106da['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x101a01=_0x101a01&&0x21>parseInt(_0x101a01[0x0]['split']('/')[0x1],0xa);
_0x3106da['_codecs']={
'mp3':!(_0x101a01||!_0x5a5d62&&!_0x321092['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x5a5d62,'opus':!!_0x321092['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x321092['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x321092['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x321092['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x321092['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x321092['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x321092['canPlayType']('audio/x-m4a;
')||_0x321092['canPlayType']('audio/m4a;
')||_0x321092['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x321092['canPlayType']('audio/x-m4b;
')||_0x321092['canPlayType']('audio/m4b;
')||_0x321092['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x321092['canPlayType']('audio/x-mp4;
')||_0x321092['canPlayType']('audio/mp4;
')||_0x321092['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x321092['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x321092['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x321092['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x321092['canPlayType']('audio/x-flac;
')||_0x321092['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x3106da;

},'_unlockAudio':function(){
var _0x558648=this||_0x392669;
if(!_0x558648['_audioUnlocked']&&_0x558648['ctx']){
_0x558648['_audioUnlocked']=!0x1;
_0x558648['autoUnlock']=!0x1;
!_0x558648['_mobileUnloaded']&&0xac44!==_0x558648['ctx']['sampleRate']&&(_0x558648['_mobileUnloaded']=!0x0,_0x558648['unload']());
_0x558648['_scratchBuffer']=_0x558648['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x196d76=function(){
for(;
_0x558648['_html5AudioPool']['length']<_0x558648['html5PoolSize'];
)try{
var _0x5b319c=new Audio();
_0x5b319c['_unlocked']=!0x0;
_0x558648['_releaseHtml5Audio'](_0x5b319c);

}catch(_0xc1b926){
_0x558648['noAudio']=!0x0;
break;

}for(_0x5b319c=0x0;
_0x5b319c<_0x558648['_howls']['length'];
_0x5b319c++)if(!_0x558648['_howls'][_0x5b319c]['_webAudio'])for(var _0x22f942=_0x558648['_howls'][_0x5b319c]['_getSoundIds'](),_0x177564=0x0;
_0x177564<_0x22f942['length'];
_0x177564++){
var _0x317b21=_0x558648['_howls'][_0x5b319c]['_soundById'](_0x22f942[_0x177564]);
_0x317b21&&_0x317b21['_node']&&!_0x317b21['_node']['_unlocked']&&(_0x317b21['_node']['_unlocked']=!0x0,_0x317b21['_node']['load']());

}_0x558648['_autoResume']();
var _0x1c1b62=_0x558648['ctx']['createBufferSource']();
_0x1c1b62['buffer']=_0x558648['_scratchBuffer'];
_0x1c1b62['connect'](_0x558648['ctx']['destination']);
'undefined'===typeof _0x1c1b62['start']?_0x1c1b62['noteOn'](0x0):_0x1c1b62['start'](0x0);
'function'===typeof _0x558648['ctx']['resume']&&_0x558648['ctx']['resume']();
_0x1c1b62['onended']=function(){
_0x1c1b62['disconnect'](0x0);
_0x558648['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x196d76,!0x0);
document['removeEventListener']('touchend',_0x196d76,!0x0);
document['removeEventListener']('click',_0x196d76,!0x0);
for(var _0x1d4c9c=0x0;
_0x1d4c9c<_0x558648['_howls']['length'];
_0x1d4c9c++)_0x558648['_howls'][_0x1d4c9c]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x196d76,!0x0);
document['addEventListener']('touchend',_0x196d76,!0x0);
document['addEventListener']('click',_0x196d76,!0x0);
return _0x558648;

}
},'_obtainHtml5Audio':function(){
var _0x467eb2=this||_0x392669;
if(_0x467eb2['_html5AudioPool']['length'])return _0x467eb2['_html5AudioPool']['pop']();
(_0x467eb2=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x467eb2 instanceof Promise||'function'===typeof _0x467eb2['then'])&&_0x467eb2['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x1cb393){
var _0x425a0a=this||_0x392669;
_0x1cb393['_unlocked']&&_0x425a0a['_html5AudioPool']['push'](_0x1cb393);
return _0x425a0a;

},'_autoSuspend':function(){
var _0xf1cd75=this;
if(_0xf1cd75['autoSuspend']&&_0xf1cd75['ctx']&&'undefined'!==typeof _0xf1cd75['ctx']['suspend']&&_0x392669['usingWebAudio']){
for(var _0x3c54fe=0x0;
_0x3c54fe<_0xf1cd75['_howls']['length'];
_0x3c54fe++)if(_0xf1cd75['_howls'][_0x3c54fe]['_webAudio'])for(var _0x56ed06=0x0;
_0x56ed06<_0xf1cd75['_howls'][_0x3c54fe]['_sounds']['length'];
_0x56ed06++)if(!_0xf1cd75['_howls'][_0x3c54fe]['_sounds'][_0x56ed06]['_paused'])return _0xf1cd75;
_0xf1cd75['_suspendTimer']&&clearTimeout(_0xf1cd75['_suspendTimer']);
_0xf1cd75['_suspendTimer']=setTimeout(function(){
if(_0xf1cd75['autoSuspend']){
_0xf1cd75['_suspendTimer']=null;
_0xf1cd75['state']='suspending';
var _0x40782a=function(){
_0xf1cd75['state']='suspended';
_0xf1cd75['_resumeAfterSuspend']&&(delete _0xf1cd75['_resumeAfterSuspend'],_0xf1cd75['_autoResume']());

};
_0xf1cd75['ctx']['suspend']()['then'](_0x40782a,_0x40782a);

}
},0x7530);
return _0xf1cd75;

}
},'_autoResume':function(){
var _0x3136c8=this;
if(_0x3136c8['ctx']&&'undefined'!==typeof _0x3136c8['ctx']['resume']&&_0x392669['usingWebAudio'])return'running'===_0x3136c8['state']&&'interrupted'!==_0x3136c8['ctx']['state']&&_0x3136c8['_suspendTimer']?(clearTimeout(_0x3136c8['_suspendTimer']),_0x3136c8['_suspendTimer']=null):'suspended'===_0x3136c8['state']||'running'===_0x3136c8['state']&&'interrupted'===_0x3136c8['ctx']['state']?(_0x3136c8['ctx']['resume']()['then'](function(){
_0x3136c8['state']='running';
for(var _0x151ca7=0x0;
_0x151ca7<_0x3136c8['_howls']['length'];
_0x151ca7++)_0x3136c8['_howls'][_0x151ca7]['_emit']('resume');

}),_0x3136c8['_suspendTimer']&&(clearTimeout(_0x3136c8['_suspendTimer']),_0x3136c8['_suspendTimer']=null)):'suspending'===_0x3136c8['state']&&(_0x3136c8['_resumeAfterSuspend']=!0x0),_0x3136c8;

}
};
var _0x392669=new _0x2fcedc(),_0x4e07d4=function(_0x27c998){
!_0x27c998['src']||0x0===_0x27c998['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x27c998);

};
_0x4e07d4['prototype']={
'init':function(_0x40c4a2){
var _0x364c7b=this;
_0x392669['ctx']||_0x29992e();
_0x364c7b['_autoplay']=_0x40c4a2['autoplay']||!0x1;
_0x364c7b['_format']='string'!==typeof _0x40c4a2['format']?_0x40c4a2['format']:[_0x40c4a2['format']];
_0x364c7b['_html5']=_0x40c4a2['html5']||!0x1;
_0x364c7b['_muted']=_0x40c4a2['mute']||!0x1;
_0x364c7b['_loop']=_0x40c4a2['loop']||!0x1;
_0x364c7b['_pool']=_0x40c4a2['pool']||0x5;
_0x364c7b['_preload']='boolean'===typeof _0x40c4a2['preload']||'metadata'===_0x40c4a2['preload']?_0x40c4a2['preload']:!0x0;
_0x364c7b['_rate']=_0x40c4a2['rate']||0x1;
_0x364c7b['_sprite']=_0x40c4a2['sprite']||{

};
_0x364c7b['_src']='string'!==typeof _0x40c4a2['src']?_0x40c4a2['src']:[_0x40c4a2['src']];
_0x364c7b['_volume']=void 0x0!==_0x40c4a2['volume']?_0x40c4a2['volume']:0x1;
_0x364c7b['_xhr']={
'method':_0x40c4a2['xhr']&&_0x40c4a2['xhr']['method']?_0x40c4a2['xhr']['method']:'GET','headers':_0x40c4a2['xhr']&&_0x40c4a2['xhr']['headers']?_0x40c4a2['xhr']['headers']:null,'withCredentials':_0x40c4a2['xhr']&&_0x40c4a2['xhr']['withCredentials']?_0x40c4a2['xhr']['withCredentials']:!0x1
};
_0x364c7b['_duration']=0x0;
_0x364c7b['_state']='unloaded';
_0x364c7b['_sounds']=[];
_0x364c7b['_endTimers']={

};
_0x364c7b['_queue']=[];
_0x364c7b['_playLock']=!0x1;
_0x364c7b['_onend']=_0x40c4a2['onend']?[{
'fn':_0x40c4a2['onend']
}]:[];
_0x364c7b['_onfade']=_0x40c4a2['onfade']?[{
'fn':_0x40c4a2['onfade']
}]:[];
_0x364c7b['_onload']=_0x40c4a2['onload']?[{
'fn':_0x40c4a2['onload']
}]:[];
_0x364c7b['_onloaderror']=_0x40c4a2['onloaderror']?[{
'fn':_0x40c4a2['onloaderror']
}]:[];
_0x364c7b['_onplayerror']=_0x40c4a2['onplayerror']?[{
'fn':_0x40c4a2['onplayerror']
}]:[];
_0x364c7b['_onpause']=_0x40c4a2['onpause']?[{
'fn':_0x40c4a2['onpause']
}]:[];
_0x364c7b['_onplay']=_0x40c4a2['onplay']?[{
'fn':_0x40c4a2['onplay']
}]:[];
_0x364c7b['_onstop']=_0x40c4a2['onstop']?[{
'fn':_0x40c4a2['onstop']
}]:[];
_0x364c7b['_onmute']=_0x40c4a2['onmute']?[{
'fn':_0x40c4a2['onmute']
}]:[];
_0x364c7b['_onvolume']=_0x40c4a2['onvolume']?[{
'fn':_0x40c4a2['onvolume']
}]:[];
_0x364c7b['_onrate']=_0x40c4a2['onrate']?[{
'fn':_0x40c4a2['onrate']
}]:[];
_0x364c7b['_onseek']=_0x40c4a2['onseek']?[{
'fn':_0x40c4a2['onseek']
}]:[];
_0x364c7b['_onunlock']=_0x40c4a2['onunlock']?[{
'fn':_0x40c4a2['onunlock']
}]:[];
_0x364c7b['_onresume']=[];
_0x364c7b['_webAudio']=_0x392669['usingWebAudio']&&!_0x364c7b['_html5'];
'undefined'!==typeof _0x392669['ctx']&&_0x392669['ctx']&&_0x392669['autoUnlock']&&_0x392669['_unlockAudio']();
_0x392669['_howls']['push'](_0x364c7b);
_0x364c7b['_autoplay']&&_0x364c7b['_queue']['push']({
'event':'play','action':function(){
_0x364c7b['play']();

}
});
_0x364c7b['_preload']&&'none'!==_0x364c7b['_preload']&&_0x364c7b['load']();
return _0x364c7b;

},'load':function(){
var _0x59b485=null;
if(_0x392669['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x134cdc=0x0;
_0x134cdc<this['_src']['length'];
_0x134cdc++){
var _0x124e6d,_0x5064a3;
if(this['_format']&&this['_format'][_0x134cdc])_0x124e6d=this['_format'][_0x134cdc];
else{
_0x5064a3=this['_src'][_0x134cdc];
if('string'!==typeof _0x5064a3){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x124e6d=/^data:audio\/([^;
,]+);
/i['exec'](_0x5064a3))||(_0x124e6d=/\.([^.]+)$/['exec'](_0x5064a3['split']('?',0x1)[0x0]));
_0x124e6d&&(_0x124e6d=_0x124e6d[0x1]['toLowerCase']());

}_0x124e6d||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x124e6d&&_0x392669['codecs'](_0x124e6d)){
_0x59b485=this['_src'][_0x134cdc];
break;

}
}if(_0x59b485){
this['_src']=_0x59b485;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x59b485['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x4afe50(this);
if(this['_webAudio']){
var _0x54fdb1=this,_0x1bfa7a=_0x54fdb1['_src'];
if(_0x5483bf[_0x1bfa7a])_0x54fdb1['_duration']=_0x5483bf[_0x1bfa7a]['duration'],_0x155fbf(_0x54fdb1);
else if(/^data:[^;
]+;
base64,/['test'](_0x1bfa7a)){
_0x59b485=atob(_0x1bfa7a['split'](',')[0x1]);
_0x134cdc=new Uint8Array(_0x59b485['length']);
for(_0x124e6d=0x0;
_0x124e6d<_0x59b485['length'];
++_0x124e6d)_0x134cdc[_0x124e6d]=_0x59b485['charCodeAt'](_0x124e6d);
_0x228b06(_0x134cdc['buffer'],_0x54fdb1);

}else{
var _0x5baddf=new XMLHttpRequest();
_0x5baddf['open'](_0x54fdb1['_xhr']['method'],_0x1bfa7a,!0x0);
_0x5baddf['withCredentials']=_0x54fdb1['_xhr']['withCredentials'];
_0x5baddf['responseType']='arraybuffer';
_0x54fdb1['_xhr']['headers']&&Object['keys'](_0x54fdb1['_xhr']['headers'])['forEach'](function(_0xdddf7e){
_0x5baddf['setRequestHeader'](_0xdddf7e,_0x54fdb1['_xhr']['headers'][_0xdddf7e]);

});
_0x5baddf['onload']=function(){
var _0x5becfb=(_0x5baddf['status']+'')[0x0];
'0'!==_0x5becfb&&'2'!==_0x5becfb&&'3'!==_0x5becfb?_0x54fdb1['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x5baddf['status']+'.'):_0x228b06(_0x5baddf['response'],_0x54fdb1);

};
_0x5baddf['onerror']=function(){
_0x54fdb1['_webAudio']&&(_0x54fdb1['_html5']=!0x0,_0x54fdb1['_webAudio']=!0x1,_0x54fdb1['_sounds']=[],delete _0x5483bf[_0x1bfa7a],_0x54fdb1['load']());

};
try{
_0x5baddf['send']();

}catch(_0x2b1386){
_0x5baddf['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x1bc3dc,_0x57aad0){
var _0x33c87b=this,_0x532cc1=null;
if('number'===typeof _0x1bc3dc)_0x532cc1=_0x1bc3dc,_0x1bc3dc=null;
else{
if('string'===typeof _0x1bc3dc&&'loaded'===_0x33c87b['_state']&&!_0x33c87b['_sprite'][_0x1bc3dc])return null;
if('undefined'===typeof _0x1bc3dc&&(_0x1bc3dc='__default',!_0x33c87b['_playLock'])){
for(var _0x2e01d2=0x0,_0x5ad922=0x0;
_0x5ad922<_0x33c87b['_sounds']['length'];
_0x5ad922++)_0x33c87b['_sounds'][_0x5ad922]['_paused']&&!_0x33c87b['_sounds'][_0x5ad922]['_ended']&&(_0x2e01d2++,_0x532cc1=_0x33c87b['_sounds'][_0x5ad922]['_id']);
0x1===_0x2e01d2?_0x1bc3dc=null:_0x532cc1=null;

}
}var _0x5b58cc=_0x532cc1?_0x33c87b['_soundById'](_0x532cc1):_0x33c87b['_inactiveSound']();
if(!_0x5b58cc)return null;
_0x532cc1&&!_0x1bc3dc&&(_0x1bc3dc=_0x5b58cc['_sprite']||'__default');
if('loaded'!==_0x33c87b['_state']){
_0x5b58cc['_sprite']=_0x1bc3dc;
_0x5b58cc['_ended']=!0x1;
var _0x9a76ce=_0x5b58cc['_id'];
_0x33c87b['_queue']['push']({
'event':'play','action':function(){
_0x33c87b['play'](_0x9a76ce);

}
});
return _0x9a76ce;

}if(_0x532cc1&&!_0x5b58cc['_paused'])return _0x57aad0||_0x33c87b['_loadQueue']('play'),_0x5b58cc['_id'];
_0x33c87b['_webAudio']&&_0x392669['_autoResume']();
var _0x1a7547=Math['max'](0x0,0x0<_0x5b58cc['_seek']?_0x5b58cc['_seek']:_0x33c87b['_sprite'][_0x1bc3dc][0x0]/0x3e8),_0x4ff7a5=Math['max'](0x0,(_0x33c87b['_sprite'][_0x1bc3dc][0x0]+_0x33c87b['_sprite'][_0x1bc3dc][0x1])/0x3e8-_0x1a7547),_0x3d6a4f=0x3e8*_0x4ff7a5/Math['abs'](_0x5b58cc['_rate']),_0x16e76=_0x33c87b['_sprite'][_0x1bc3dc][0x0]/0x3e8,_0x2f2b5d=(_0x33c87b['_sprite'][_0x1bc3dc][0x0]+_0x33c87b['_sprite'][_0x1bc3dc][0x1])/0x3e8;
_0x5b58cc['_sprite']=_0x1bc3dc;
_0x5b58cc['_ended']=!0x1;
var _0x435a0e=function(){
_0x5b58cc['_paused']=!0x1;
_0x5b58cc['_seek']=_0x1a7547;
_0x5b58cc['_start']=_0x16e76;
_0x5b58cc['_stop']=_0x2f2b5d;
_0x5b58cc['_loop']=!(!_0x5b58cc['_loop']&&!_0x33c87b['_sprite'][_0x1bc3dc][0x2]);

};
if(_0x1a7547>=_0x2f2b5d)_0x33c87b['_ended'](_0x5b58cc);
else{
var _0x1669e9=_0x5b58cc['_node'];
if(_0x33c87b['_webAudio'])_0x532cc1=function(){
_0x33c87b['_playLock']=!0x1;
_0x435a0e();
_0x33c87b['_refreshBuffer'](_0x5b58cc);
_0x1669e9['gain']['setValueAtTime'](_0x5b58cc['_muted']||_0x33c87b['_muted']?0x0:_0x5b58cc['_volume'],_0x392669['ctx']['currentTime']);
_0x5b58cc['_playStart']=_0x392669['ctx']['currentTime'];
'undefined'===typeof _0x1669e9['bufferSource']['start']?_0x5b58cc['_loop']?_0x1669e9['bufferSource']['noteGrainOn'](0x0,_0x1a7547,0x15180):_0x1669e9['bufferSource']['noteGrainOn'](0x0,_0x1a7547,_0x4ff7a5):_0x5b58cc['_loop']?_0x1669e9['bufferSource']['start'](0x0,_0x1a7547,0x15180):_0x1669e9['bufferSource']['start'](0x0,_0x1a7547,_0x4ff7a5);
Infinity!==_0x3d6a4f&&(_0x33c87b['_endTimers'][_0x5b58cc['_id']]=setTimeout(_0x33c87b['_ended']['bind'](_0x33c87b,_0x5b58cc),_0x3d6a4f));
_0x57aad0||setTimeout(function(){
_0x33c87b['_emit']('play',_0x5b58cc['_id']);
_0x33c87b['_loadQueue']();

},0x0);

},'running'===_0x392669['state']&&'interrupted'!==_0x392669['ctx']['state']?_0x532cc1():(_0x33c87b['_playLock']=!0x0,_0x33c87b['once']('resume',_0x532cc1),_0x33c87b['_clearTimer'](_0x5b58cc['_id']));
else{
var _0x6c58=function(){
_0x1669e9['currentTime']=_0x1a7547;
_0x1669e9['muted']=_0x5b58cc['_muted']||_0x33c87b['_muted']||_0x392669['_muted']||_0x1669e9['muted'];
_0x1669e9['volume']=_0x5b58cc['_volume']*_0x392669['volume']();
_0x1669e9['playbackRate']=_0x5b58cc['_rate'];
try{
var _0x520a6f=_0x1669e9['play']();
_0x520a6f&&'undefined'!==typeof Promise&&(_0x520a6f instanceof Promise||'function'===typeof _0x520a6f['then'])?(_0x33c87b['_playLock']=!0x0,_0x435a0e(),_0x520a6f['then'](function(){
_0x33c87b['_playLock']=!0x1;
_0x1669e9['_unlocked']=!0x0;
_0x57aad0||(_0x33c87b['_emit']('play',_0x5b58cc['_id']),_0x33c87b['_loadQueue']());

})['catch'](function(){
_0x33c87b['_playLock']=!0x1;
_0x33c87b['_emit']('playerror',_0x5b58cc['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x5b58cc['_ended']=!0x0;
_0x5b58cc['_paused']=!0x0;

})):_0x57aad0||(_0x33c87b['_playLock']=!0x1,_0x435a0e(),_0x33c87b['_emit']('play',_0x5b58cc['_id']),_0x33c87b['_loadQueue']());
_0x1669e9['playbackRate']=_0x5b58cc['_rate'];
_0x1669e9['paused']?_0x33c87b['_emit']('playerror',_0x5b58cc['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x1bc3dc||_0x5b58cc['_loop']?_0x33c87b['_endTimers'][_0x5b58cc['_id']]=setTimeout(_0x33c87b['_ended']['bind'](_0x33c87b,_0x5b58cc),_0x3d6a4f):(_0x33c87b['_endTimers'][_0x5b58cc['_id']]=function(){
_0x33c87b['_ended'](_0x5b58cc);
_0x1669e9['removeEventListener']('ended',_0x33c87b['_endTimers'][_0x5b58cc['_id']],!0x1);

},_0x1669e9['addEventListener']('ended',_0x33c87b['_endTimers'][_0x5b58cc['_id']],!0x1));

}catch(_0x43cf7a){
_0x33c87b['_emit']('playerror',_0x5b58cc['_id'],_0x43cf7a);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x1669e9['src']&&(_0x1669e9['src']=_0x33c87b['_src'],_0x1669e9['load']());
_0x532cc1=window&&window['ejecta']||!_0x1669e9['readyState']&&_0x392669['_navigator']['isCocoonJS'];
if(0x3<=_0x1669e9['readyState']||_0x532cc1)_0x6c58();
else{
_0x33c87b['_playLock']=!0x0;
var _0x2820ad=function(){
_0x6c58();
_0x1669e9['removeEventListener'](_0x392669['_canPlayEvent'],_0x2820ad,!0x1);

};
_0x1669e9['addEventListener'](_0x392669['_canPlayEvent'],_0x2820ad,!0x1);
_0x33c87b['_clearTimer'](_0x5b58cc['_id']);

}
}return _0x5b58cc['_id'];

}
},'pause':function(_0x5ba05e,_0x565076){
var _0x474398=this;
if('loaded'!==_0x474398['_state']||_0x474398['_playLock'])return _0x474398['_queue']['push']({
'event':'pause','action':function(){
_0x474398['pause'](_0x5ba05e);

}
}),_0x474398;
for(var _0x2349bb=_0x474398['_getSoundIds'](_0x5ba05e),_0x3e0580=0x0;
_0x3e0580<_0x2349bb['length'];
_0x3e0580++){
_0x474398['_clearTimer'](_0x2349bb[_0x3e0580]);
var _0x399166=_0x474398['_soundById'](_0x2349bb[_0x3e0580]);
if(_0x399166&&!_0x399166['_paused']&&(_0x399166['_seek']=_0x474398['seek'](_0x2349bb[_0x3e0580]),_0x399166['_rateSeek']=0x0,_0x399166['_paused']=!0x0,_0x474398['_stopFade'](_0x2349bb[_0x3e0580]),_0x399166['_node']))if(_0x474398['_webAudio']){
if(!_0x399166['_node']['bufferSource'])continue;
'undefined'===typeof _0x399166['_node']['bufferSource']['stop']?_0x399166['_node']['bufferSource']['noteOff'](0x0):_0x399166['_node']['bufferSource']['stop'](0x0);
_0x474398['_cleanBuffer'](_0x399166['_node']);

}else(!isNaN(_0x399166['_node']['duration'])||Infinity===_0x399166['_node']['duration'])&&_0x399166['_node']['pause']();
_0x565076||_0x474398['_emit']('pause',_0x399166?_0x399166['_id']:null);

}return _0x474398;

},'stop':function(_0x5a3811,_0x4f970a){
var _0x4e9eed=this;
if('loaded'!==_0x4e9eed['_state']||_0x4e9eed['_playLock'])return _0x4e9eed['_queue']['push']({
'event':'stop','action':function(){
_0x4e9eed['stop'](_0x5a3811);

}
}),_0x4e9eed;
for(var _0xcfcb49=_0x4e9eed['_getSoundIds'](_0x5a3811),_0x23aace=0x0;
_0x23aace<_0xcfcb49['length'];
_0x23aace++){
_0x4e9eed['_clearTimer'](_0xcfcb49[_0x23aace]);
var _0x377258=_0x4e9eed['_soundById'](_0xcfcb49[_0x23aace]);
if(_0x377258){
_0x377258['_seek']=_0x377258['_start']||0x0;
_0x377258['_rateSeek']=0x0;
_0x377258['_paused']=!0x0;
_0x377258['_ended']=!0x0;
_0x4e9eed['_stopFade'](_0xcfcb49[_0x23aace]);
if(_0x377258['_node'])if(_0x4e9eed['_webAudio'])_0x377258['_node']['bufferSource']&&('undefined'===typeof _0x377258['_node']['bufferSource']['stop']?_0x377258['_node']['bufferSource']['noteOff'](0x0):_0x377258['_node']['bufferSource']['stop'](0x0),_0x4e9eed['_cleanBuffer'](_0x377258['_node']));
else if(!isNaN(_0x377258['_node']['duration'])||Infinity===_0x377258['_node']['duration'])_0x377258['_node']['currentTime']=_0x377258['_start']||0x0,_0x377258['_node']['pause'](),Infinity===_0x377258['_node']['duration']&&_0x4e9eed['_clearSound'](_0x377258['_node']);
_0x4f970a||_0x4e9eed['_emit']('stop',_0x377258['_id']);

}
}return _0x4e9eed;

},'mute':function(_0x363efc,_0x322190){
var _0x4197ed=this;
if('loaded'!==_0x4197ed['_state']||_0x4197ed['_playLock'])return _0x4197ed['_queue']['push']({
'event':'mute','action':function(){
_0x4197ed['mute'](_0x363efc,_0x322190);

}
}),_0x4197ed;
if('undefined'===typeof _0x322190)if('boolean'===typeof _0x363efc)_0x4197ed['_muted']=_0x363efc;
else return _0x4197ed['_muted'];
for(var _0x1ba72f=_0x4197ed['_getSoundIds'](_0x322190),_0x1f057e=0x0;
_0x1f057e<_0x1ba72f['length'];
_0x1f057e++){
var _0x2ee9a5=_0x4197ed['_soundById'](_0x1ba72f[_0x1f057e]);
_0x2ee9a5&&(_0x2ee9a5['_muted']=_0x363efc,_0x2ee9a5['_interval']&&_0x4197ed['_stopFade'](_0x2ee9a5['_id']),_0x4197ed['_webAudio']&&_0x2ee9a5['_node']?_0x2ee9a5['_node']['gain']['setValueAtTime'](_0x363efc?0x0:_0x2ee9a5['_volume'],_0x392669['ctx']['currentTime']):_0x2ee9a5['_node']&&(_0x2ee9a5['_node']['muted']=_0x392669['_muted']?!0x0:_0x363efc),_0x4197ed['_emit']('mute',_0x2ee9a5['_id']));

}return _0x4197ed;

},'volume':function(){
var _0x6c29e=this,_0x2b2e87=arguments,_0x45e581,_0x2ead3e;
if(0x0===_0x2b2e87['length'])return _0x6c29e['_volume'];
0x1===_0x2b2e87['length']||0x2===_0x2b2e87['length']&&'undefined'===typeof _0x2b2e87[0x1]?0x0<=_0x6c29e['_getSoundIds']()['indexOf'](_0x2b2e87[0x0])?_0x2ead3e=parseInt(_0x2b2e87[0x0],0xa):_0x45e581=parseFloat(_0x2b2e87[0x0]):0x2<=_0x2b2e87['length']&&(_0x45e581=parseFloat(_0x2b2e87[0x0]),_0x2ead3e=parseInt(_0x2b2e87[0x1],0xa));
var _0xfb69ca;
if('undefined'!==typeof _0x45e581&&0x0<=_0x45e581&&0x1>=_0x45e581){
if('loaded'!==_0x6c29e['_state']||_0x6c29e['_playLock'])return _0x6c29e['_queue']['push']({
'event':'volume','action':function(){
_0x6c29e['volume']['apply'](_0x6c29e,_0x2b2e87);

}
}),_0x6c29e;
'undefined'===typeof _0x2ead3e&&(_0x6c29e['_volume']=_0x45e581);
_0x2ead3e=_0x6c29e['_getSoundIds'](_0x2ead3e);
for(var _0x1de5fb=0x0;
_0x1de5fb<_0x2ead3e['length'];
_0x1de5fb++)if(_0xfb69ca=_0x6c29e['_soundById'](_0x2ead3e[_0x1de5fb]))_0xfb69ca['_volume']=_0x45e581,_0x2b2e87[0x2]||_0x6c29e['_stopFade'](_0x2ead3e[_0x1de5fb]),_0x6c29e['_webAudio']&&_0xfb69ca['_node']&&!_0xfb69ca['_muted']?_0xfb69ca['_node']['gain']['setValueAtTime'](_0x45e581,_0x392669['ctx']['currentTime']):_0xfb69ca['_node']&&!_0xfb69ca['_muted']&&(_0xfb69ca['_node']['volume']=_0x45e581*_0x392669['volume']()),_0x6c29e['_emit']('volume',_0xfb69ca['_id']);

}else return(_0xfb69ca=_0x2ead3e?_0x6c29e['_soundById'](_0x2ead3e):_0x6c29e['_sounds'][0x0])?_0xfb69ca['_volume']:0x0;
return _0x6c29e;

},'fade':function(_0x55f414,_0xbe1f5f,_0x4e4ef1,_0x20c873){
var _0xf74181=this;
if('loaded'!==_0xf74181['_state']||_0xf74181['_playLock'])return _0xf74181['_queue']['push']({
'event':'fade','action':function(){
_0xf74181['fade'](_0x55f414,_0xbe1f5f,_0x4e4ef1,_0x20c873);

}
}),_0xf74181;
_0x55f414=Math['min'](Math['max'](0x0,parseFloat(_0x55f414)),0x1);
_0xbe1f5f=Math['min'](Math['max'](0x0,parseFloat(_0xbe1f5f)),0x1);
_0x4e4ef1=parseFloat(_0x4e4ef1);
_0xf74181['volume'](_0x55f414,_0x20c873);
for(var _0x124f86=_0xf74181['_getSoundIds'](_0x20c873),_0x39a88b=0x0;
_0x39a88b<_0x124f86['length'];
_0x39a88b++){
var _0x40762a=_0xf74181['_soundById'](_0x124f86[_0x39a88b]);
if(_0x40762a){
_0x20c873||_0xf74181['_stopFade'](_0x124f86[_0x39a88b]);
if(_0xf74181['_webAudio']&&!_0x40762a['_muted']){
var _0x4dfd7a=_0x392669['ctx']['currentTime'],_0x2e5d1f=_0x4dfd7a+_0x4e4ef1/0x3e8;
_0x40762a['_volume']=_0x55f414;
_0x40762a['_node']['gain']['setValueAtTime'](_0x55f414,_0x4dfd7a);
_0x40762a['_node']['gain']['linearRampToValueAtTime'](_0xbe1f5f,_0x2e5d1f);

}_0xf74181['_startFadeInterval'](_0x40762a,_0x55f414,_0xbe1f5f,_0x4e4ef1,_0x124f86[_0x39a88b],'undefined'===typeof _0x20c873);

}
}return _0xf74181;

},'_startFadeInterval':function(_0x1968bb,_0x2a7bfa,_0x39dda3,_0x156746,_0x221b5a,_0x2ca46f){
var _0x5d3f6c=this,_0x4e07f4=_0x2a7bfa,_0x505c5b=_0x39dda3-_0x2a7bfa;
_0x221b5a=Math['abs'](_0x505c5b/0.01);
_0x221b5a=Math['max'](0x4,0x0<_0x221b5a?_0x156746/_0x221b5a:_0x156746);
var _0x38dec6=Date['now']();
_0x1968bb['_fadeTo']=_0x39dda3;
_0x1968bb['_interval']=setInterval(function(){
var _0x2f1810=(Date['now']()-_0x38dec6)/_0x156746;
_0x38dec6=Date['now']();
_0x4e07f4+=_0x505c5b*_0x2f1810;
_0x4e07f4=0x0>_0x505c5b?Math['max'](_0x39dda3,_0x4e07f4):Math['min'](_0x39dda3,_0x4e07f4);
_0x4e07f4=Math['round'](0x64*_0x4e07f4)/0x64;
_0x5d3f6c['_webAudio']?_0x1968bb['_volume']=_0x4e07f4:_0x5d3f6c['volume'](_0x4e07f4,_0x1968bb['_id'],!0x0);
_0x2ca46f&&(_0x5d3f6c['_volume']=_0x4e07f4);
if(_0x39dda3<_0x2a7bfa&&_0x4e07f4<=_0x39dda3||_0x39dda3>_0x2a7bfa&&_0x4e07f4>=_0x39dda3)clearInterval(_0x1968bb['_interval']),_0x1968bb['_interval']=null,_0x1968bb['_fadeTo']=null,_0x5d3f6c['volume'](_0x39dda3,_0x1968bb['_id']),_0x5d3f6c['_emit']('fade',_0x1968bb['_id']);

},_0x221b5a);

},'_stopFade':function(_0x5f31f5){
var _0x3582bb=this['_soundById'](_0x5f31f5);
_0x3582bb&&_0x3582bb['_interval']&&(this['_webAudio']&&_0x3582bb['_node']['gain']['cancelScheduledValues'](_0x392669['ctx']['currentTime']),clearInterval(_0x3582bb['_interval']),_0x3582bb['_interval']=null,this['volume'](_0x3582bb['_fadeTo'],_0x5f31f5),_0x3582bb['_fadeTo']=null,this['_emit']('fade',_0x5f31f5));
return this;

},'loop':function(){
var _0x58d6da=arguments,_0x21373c,_0x25e10c;
if(0x0===_0x58d6da['length'])return this['_loop'];
if(0x1===_0x58d6da['length'])if('boolean'===typeof _0x58d6da[0x0])this['_loop']=_0x21373c=_0x58d6da[0x0];
else return(_0x58d6da=this['_soundById'](parseInt(_0x58d6da[0x0],0xa)))?_0x58d6da['_loop']:!0x1;
else 0x2===_0x58d6da['length']&&(_0x21373c=_0x58d6da[0x0],_0x25e10c=parseInt(_0x58d6da[0x1],0xa));
_0x25e10c=this['_getSoundIds'](_0x25e10c);
for(var _0x137c9d=0x0;
_0x137c9d<_0x25e10c['length'];
_0x137c9d++)if(_0x58d6da=this['_soundById'](_0x25e10c[_0x137c9d]))if(_0x58d6da['_loop']=_0x21373c,this['_webAudio']&&_0x58d6da['_node']&&_0x58d6da['_node']['bufferSource']&&(_0x58d6da['_node']['bufferSource']['loop']=_0x21373c))_0x58d6da['_node']['bufferSource']['loopStart']=_0x58d6da['_start']||0x0,_0x58d6da['_node']['bufferSource']['loopEnd']=_0x58d6da['_stop'];
return this;

},'rate':function(){
var _0x517ef5=this,_0x37c211=arguments,_0x5b2d81,_0x231b58;
0x0===_0x37c211['length']?_0x231b58=_0x517ef5['_sounds'][0x0]['_id']:0x1===_0x37c211['length']?0x0<=_0x517ef5['_getSoundIds']()['indexOf'](_0x37c211[0x0])?_0x231b58=parseInt(_0x37c211[0x0],0xa):_0x5b2d81=parseFloat(_0x37c211[0x0]):0x2===_0x37c211['length']&&(_0x5b2d81=parseFloat(_0x37c211[0x0]),_0x231b58=parseInt(_0x37c211[0x1],0xa));
var _0x226549;
if('number'===typeof _0x5b2d81){
if('loaded'!==_0x517ef5['_state']||_0x517ef5['_playLock'])return _0x517ef5['_queue']['push']({
'event':'rate','action':function(){
_0x517ef5['rate']['apply'](_0x517ef5,_0x37c211);

}
}),_0x517ef5;
'undefined'===typeof _0x231b58&&(_0x517ef5['_rate']=_0x5b2d81);
_0x231b58=_0x517ef5['_getSoundIds'](_0x231b58);
for(var _0x1cbacc=0x0;
_0x1cbacc<_0x231b58['length'];
_0x1cbacc++)if(_0x226549=_0x517ef5['_soundById'](_0x231b58[_0x1cbacc])){
_0x517ef5['playing'](_0x231b58[_0x1cbacc])&&(_0x226549['_rateSeek']=_0x517ef5['seek'](_0x231b58[_0x1cbacc]),_0x226549['_playStart']=_0x517ef5['_webAudio']?_0x392669['ctx']['currentTime']:_0x226549['_playStart']);
_0x226549['_rate']=_0x5b2d81;
_0x517ef5['_webAudio']&&_0x226549['_node']&&_0x226549['_node']['bufferSource']?_0x226549['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x5b2d81,_0x392669['ctx']['currentTime']):_0x226549['_node']&&(_0x226549['_node']['playbackRate']=_0x5b2d81);
var _0xeb007=_0x517ef5['seek'](_0x231b58[_0x1cbacc]),_0xeb007=0x3e8*((_0x517ef5['_sprite'][_0x226549['_sprite']][0x0]+_0x517ef5['_sprite'][_0x226549['_sprite']][0x1])/0x3e8-_0xeb007)/Math['abs'](_0x226549['_rate']);
if(_0x517ef5['_endTimers'][_0x231b58[_0x1cbacc]]||!_0x226549['_paused'])_0x517ef5['_clearTimer'](_0x231b58[_0x1cbacc]),_0x517ef5['_endTimers'][_0x231b58[_0x1cbacc]]=setTimeout(_0x517ef5['_ended']['bind'](_0x517ef5,_0x226549),_0xeb007);
_0x517ef5['_emit']('rate',_0x226549['_id']);

}
}else return(_0x226549=_0x517ef5['_soundById'](_0x231b58))?_0x226549['_rate']:_0x517ef5['_rate'];
return _0x517ef5;

},'seek':function(){
var _0x39971d=this,_0x31613d=arguments,_0x45165b,_0x4017df;
0x0===_0x31613d['length']?_0x4017df=_0x39971d['_sounds'][0x0]['_id']:0x1===_0x31613d['length']?0x0<=_0x39971d['_getSoundIds']()['indexOf'](_0x31613d[0x0])?_0x4017df=parseInt(_0x31613d[0x0],0xa):_0x39971d['_sounds']['length']&&(_0x4017df=_0x39971d['_sounds'][0x0]['_id'],_0x45165b=parseFloat(_0x31613d[0x0])):0x2===_0x31613d['length']&&(_0x45165b=parseFloat(_0x31613d[0x0]),_0x4017df=parseInt(_0x31613d[0x1],0xa));
if('undefined'===typeof _0x4017df)return _0x39971d;
if('loaded'!==_0x39971d['_state']||_0x39971d['_playLock'])return _0x39971d['_queue']['push']({
'event':'seek','action':function(){
_0x39971d['seek']['apply'](_0x39971d,_0x31613d);

}
}),_0x39971d;
var _0x30dd7d=_0x39971d['_soundById'](_0x4017df);
if(_0x30dd7d)if('number'===typeof _0x45165b&&0x0<=_0x45165b){
var _0x3908e7=_0x39971d['playing'](_0x4017df);
_0x3908e7&&_0x39971d['pause'](_0x4017df,!0x0);
_0x30dd7d['_seek']=_0x45165b;
_0x30dd7d['_ended']=!0x1;
_0x39971d['_clearTimer'](_0x4017df);
!_0x39971d['_webAudio']&&_0x30dd7d['_node']&&!isNaN(_0x30dd7d['_node']['duration'])&&(_0x30dd7d['_node']['currentTime']=_0x45165b);
var _0x34eb7a=function(){
_0x39971d['_emit']('seek',_0x4017df);
_0x3908e7&&_0x39971d['play'](_0x4017df,!0x0);

};
if(_0x3908e7&&!_0x39971d['_webAudio']){
var _0x4b33e8=function(){
_0x39971d['_playLock']?setTimeout(_0x4b33e8,0x0):_0x34eb7a();

};
setTimeout(_0x4b33e8,0x0);

}else _0x34eb7a();

}else return _0x39971d['_webAudio']?(_0x45165b=_0x39971d['playing'](_0x4017df)?_0x392669['ctx']['currentTime']-_0x30dd7d['_playStart']:0x0,_0x30dd7d['_seek']+((_0x30dd7d['_rateSeek']?_0x30dd7d['_rateSeek']-_0x30dd7d['_seek']:0x0)+_0x45165b*Math['abs'](_0x30dd7d['_rate']))):_0x30dd7d['_node']['currentTime'];
return _0x39971d;

},'playing':function(_0x4cacbd){
if('number'===typeof _0x4cacbd)return(_0x4cacbd=this['_soundById'](_0x4cacbd))?!_0x4cacbd['_paused']:!0x1;
for(_0x4cacbd=0x0;
_0x4cacbd<this['_sounds']['length'];
_0x4cacbd++)if(!this['_sounds'][_0x4cacbd]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x402d7c){
var _0x1fec6e=this['_duration'];
(_0x402d7c=this['_soundById'](_0x402d7c))&&(_0x1fec6e=this['_sprite'][_0x402d7c['_sprite']][0x1]/0x3e8);
return _0x1fec6e;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x451eaa=this['_sounds'],_0x1ddc6b=0x0;
_0x1ddc6b<_0x451eaa['length'];
_0x1ddc6b++)_0x451eaa[_0x1ddc6b]['_paused']||this['stop'](_0x451eaa[_0x1ddc6b]['_id']),this['_webAudio']||(this['_clearSound'](_0x451eaa[_0x1ddc6b]['_node']),_0x451eaa[_0x1ddc6b]['_node']['removeEventListener']('error',_0x451eaa[_0x1ddc6b]['_errorFn'],!0x1),_0x451eaa[_0x1ddc6b]['_node']['removeEventListener'](_0x392669['_canPlayEvent'],_0x451eaa[_0x1ddc6b]['_loadFn'],!0x1),_0x392669['_releaseHtml5Audio'](_0x451eaa[_0x1ddc6b]['_node'])),delete _0x451eaa[_0x1ddc6b]['_node'],this['_clearTimer'](_0x451eaa[_0x1ddc6b]['_id']);
_0x1ddc6b=_0x392669['_howls']['indexOf'](this);
0x0<=_0x1ddc6b&&_0x392669['_howls']['splice'](_0x1ddc6b,0x1);
_0x451eaa=!0x0;
for(_0x1ddc6b=0x0;
_0x1ddc6b<_0x392669['_howls']['length'];
_0x1ddc6b++)if(_0x392669['_howls'][_0x1ddc6b]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x392669['_howls'][_0x1ddc6b]['_src'])){
_0x451eaa=!0x1;
break;

}_0x5483bf&&_0x451eaa&&delete _0x5483bf[this['_src']];
_0x392669['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x1ac22d,_0x15df9f,_0x7d9ddd,_0x9d5f63){
_0x1ac22d=this['_on'+_0x1ac22d];
'function'===typeof _0x15df9f&&_0x1ac22d['push'](_0x9d5f63?{
'id':_0x7d9ddd,'fn':_0x15df9f,'once':_0x9d5f63
}:{
'id':_0x7d9ddd,'fn':_0x15df9f
});
return this;

},'off':function(_0x149c4d,_0x88c7f0,_0x5773f9){
var _0x197ddf=this['_on'+_0x149c4d],_0x4e4511=0x0;
'number'===typeof _0x88c7f0&&(_0x5773f9=_0x88c7f0,_0x88c7f0=null);
if(_0x88c7f0||_0x5773f9)for(_0x4e4511=0x0;
_0x4e4511<_0x197ddf['length'];
_0x4e4511++){
if(_0x149c4d=_0x5773f9===_0x197ddf[_0x4e4511]['id'],_0x88c7f0===_0x197ddf[_0x4e4511]['fn']&&_0x149c4d||!_0x88c7f0&&_0x149c4d){
_0x197ddf['splice'](_0x4e4511,0x1);
break;

}
}else if(_0x149c4d)this['_on'+_0x149c4d]=[];
else{
_0x88c7f0=Object['keys'](this);
for(_0x4e4511=0x0;
_0x4e4511<_0x88c7f0['length'];
_0x4e4511++)0x0===_0x88c7f0[_0x4e4511]['indexOf']('_on')&&Array['isArray'](this[_0x88c7f0[_0x4e4511]])&&(this[_0x88c7f0[_0x4e4511]]=[]);

}return this;

},'once':function(_0x2ad1bb,_0x3b4542,_0x1067d5){
this['on'](_0x2ad1bb,_0x3b4542,_0x1067d5,0x1);
return this;

},'_emit':function(_0x10f76f,_0x964044,_0x10fc5f){
for(var _0x41e2aa=this['_on'+_0x10f76f],_0x2391a9=_0x41e2aa['length']-0x1;
0x0<=_0x2391a9;
_0x2391a9--)if(!_0x41e2aa[_0x2391a9]['id']||_0x41e2aa[_0x2391a9]['id']===_0x964044||'load'===_0x10f76f)setTimeout(function(_0x25b082){
_0x25b082['call'](this,_0x964044,_0x10fc5f);

}['bind'](this,_0x41e2aa[_0x2391a9]['fn']),0x0),_0x41e2aa[_0x2391a9]['once']&&this['off'](_0x10f76f,_0x41e2aa[_0x2391a9]['fn'],_0x41e2aa[_0x2391a9]['id']);
this['_loadQueue'](_0x10f76f);
return this;

},'_loadQueue':function(_0x466734){
if(0x0<this['_queue']['length']){
var _0x72a713=this['_queue'][0x0];
_0x72a713['event']===_0x466734&&(this['_queue']['shift'](),this['_loadQueue']());
_0x466734||_0x72a713['action']();

}return this;

},'_ended':function(_0x420a9c){
var _0x2eb403=_0x420a9c['_sprite'];
if(!this['_webAudio']&&_0x420a9c['_node']&&!_0x420a9c['_node']['paused']&&!_0x420a9c['_node']['ended']&&_0x420a9c['_node']['currentTime']<_0x420a9c['_stop'])return setTimeout(this['_ended']['bind'](this,_0x420a9c),0x64),this;
_0x2eb403=!(!_0x420a9c['_loop']&&!this['_sprite'][_0x2eb403][0x2]);
this['_emit']('end',_0x420a9c['_id']);
!this['_webAudio']&&_0x2eb403&&this['stop'](_0x420a9c['_id'],!0x0)['play'](_0x420a9c['_id']);
if(this['_webAudio']&&_0x2eb403){
this['_emit']('play',_0x420a9c['_id']);
_0x420a9c['_seek']=_0x420a9c['_start']||0x0;
_0x420a9c['_rateSeek']=0x0;
_0x420a9c['_playStart']=_0x392669['ctx']['currentTime'];
var _0x164170=0x3e8*(_0x420a9c['_stop']-_0x420a9c['_start'])/Math['abs'](_0x420a9c['_rate']);
this['_endTimers'][_0x420a9c['_id']]=setTimeout(this['_ended']['bind'](this,_0x420a9c),_0x164170);

}this['_webAudio']&&!_0x2eb403&&(_0x420a9c['_paused']=!0x0,_0x420a9c['_ended']=!0x0,_0x420a9c['_seek']=_0x420a9c['_start']||0x0,_0x420a9c['_rateSeek']=0x0,this['_clearTimer'](_0x420a9c['_id']),this['_cleanBuffer'](_0x420a9c['_node']),_0x392669['_autoSuspend']());
!this['_webAudio']&&!_0x2eb403&&this['stop'](_0x420a9c['_id'],!0x0);
return this;

},'_clearTimer':function(_0x15e015){
if(this['_endTimers'][_0x15e015]){
if('function'!==typeof this['_endTimers'][_0x15e015])clearTimeout(this['_endTimers'][_0x15e015]);
else{
var _0x3abaf3=this['_soundById'](_0x15e015);
_0x3abaf3&&_0x3abaf3['_node']&&_0x3abaf3['_node']['removeEventListener']('ended',this['_endTimers'][_0x15e015],!0x1);

}delete this['_endTimers'][_0x15e015];

}return this;

},'_soundById':function(_0x565034){
for(var _0xa01f4b=0x0;
_0xa01f4b<this['_sounds']['length'];
_0xa01f4b++)if(_0x565034===this['_sounds'][_0xa01f4b]['_id'])return this['_sounds'][_0xa01f4b];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x4a7f59=0x0;
_0x4a7f59<this['_sounds']['length'];
_0x4a7f59++)if(this['_sounds'][_0x4a7f59]['_ended'])return this['_sounds'][_0x4a7f59]['reset']();
return new _0x4afe50(this);

},'_drain':function(){
var _0x738333=this['_pool'],_0x1debaa=0x0,_0x546f11=0x0;
if(!(this['_sounds']['length']<_0x738333)){
for(_0x546f11=0x0;
_0x546f11<this['_sounds']['length'];
_0x546f11++)this['_sounds'][_0x546f11]['_ended']&&_0x1debaa++;
for(_0x546f11=this['_sounds']['length']-0x1;
0x0<=_0x546f11&&!(_0x1debaa<=_0x738333);
_0x546f11--)this['_sounds'][_0x546f11]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x546f11]['_node']&&this['_sounds'][_0x546f11]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x546f11,0x1),_0x1debaa--);

}
},'_getSoundIds':function(_0x3307c8){
if('undefined'===typeof _0x3307c8){
_0x3307c8=[];
for(var _0x2534c8=0x0;
_0x2534c8<this['_sounds']['length'];
_0x2534c8++)_0x3307c8['push'](this['_sounds'][_0x2534c8]['_id']);
return _0x3307c8;

}return[_0x3307c8];

},'_refreshBuffer':function(_0x2bc50e){
_0x2bc50e['_node']['bufferSource']=_0x392669['ctx']['createBufferSource']();
_0x2bc50e['_node']['bufferSource']['buffer']=_0x5483bf[this['_src']];
_0x2bc50e['_panner']?_0x2bc50e['_node']['bufferSource']['connect'](_0x2bc50e['_panner']):_0x2bc50e['_node']['bufferSource']['connect'](_0x2bc50e['_node']);
if(_0x2bc50e['_node']['bufferSource']['loop']=_0x2bc50e['_loop'])_0x2bc50e['_node']['bufferSource']['loopStart']=_0x2bc50e['_start']||0x0,_0x2bc50e['_node']['bufferSource']['loopEnd']=_0x2bc50e['_stop']||0x0;
_0x2bc50e['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x2bc50e['_rate'],_0x392669['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0xeca5b2){
var _0x40c2ed=_0x392669['_navigator']&&0x0<=_0x392669['_navigator']['vendor']['indexOf']('Apple');
if(_0x392669['_scratchBuffer']&&_0xeca5b2['bufferSource']&&(_0xeca5b2['bufferSource']['onended']=null,_0xeca5b2['bufferSource']['disconnect'](0x0),_0x40c2ed))try{
_0xeca5b2['bufferSource']['buffer']=_0x392669['_scratchBuffer'];

}catch(_0x59b4b5){

}_0xeca5b2['bufferSource']=null;
return this;

},'_clearSound':function(_0x172239){
/MSIE |Trident\//['test'](_0x392669['_navigator']&&_0x392669['_navigator']['userAgent'])||(_0x172239['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x4afe50=function(_0x1b5a38){
this['_parent']=_0x1b5a38;
this['init']();

};
_0x4afe50['prototype']={
'init':function(){
var _0x12529e=this['_parent'];
this['_muted']=_0x12529e['_muted'];
this['_loop']=_0x12529e['_loop'];
this['_volume']=_0x12529e['_volume'];
this['_rate']=_0x12529e['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x392669['_counter'];
_0x12529e['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x1493df=this['_parent'],_0x11655a=_0x392669['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x1493df['_webAudio']?(this['_node']='undefined'===typeof _0x392669['ctx']['createGain']?_0x392669['ctx']['createGainNode']():_0x392669['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x11655a,_0x392669['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x392669['masterGain'])):_0x392669['noAudio']||(this['_node']=_0x392669['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x392669['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x1493df['_src'],this['_node']['preload']=!0x0===_0x1493df['_preload']?'auto':_0x1493df['_preload'],this['_node']['volume']=_0x11655a*_0x392669['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x1e7f67=this['_parent'];
this['_muted']=_0x1e7f67['_muted'];
this['_loop']=_0x1e7f67['_loop'];
this['_volume']=_0x1e7f67['_volume'];
this['_rate']=_0x1e7f67['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x392669['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x64528c=this['_parent'];
_0x64528c['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x64528c['_sprite'])['length']&&(_0x64528c['_sprite']={
'__default':[0x0,0x3e8*_0x64528c['_duration']]
});
'loaded'!==_0x64528c['_state']&&(_0x64528c['_state']='loaded',_0x64528c['_emit']('load'),_0x64528c['_loadQueue']());
this['_node']['removeEventListener'](_0x392669['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x5483bf={

},_0x228b06=function(_0x2d1c6f,_0xaff06e){
var _0x4ade37=function(){
_0xaff06e['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x3362de=function(_0x3ee9d6){
_0x3ee9d6&&0x0<_0xaff06e['_sounds']['length']?(_0x5483bf[_0xaff06e['_src']]=_0x3ee9d6,_0x155fbf(_0xaff06e,_0x3ee9d6)):_0x4ade37();

};
'undefined'!==typeof Promise&&0x1===_0x392669['ctx']['decodeAudioData']['length']?_0x392669['ctx']['decodeAudioData'](_0x2d1c6f)['then'](_0x3362de)['catch'](_0x4ade37):_0x392669['ctx']['decodeAudioData'](_0x2d1c6f,_0x3362de,_0x4ade37);

},_0x155fbf=function(_0x3a0431,_0x4bdabf){
_0x4bdabf&&!_0x3a0431['_duration']&&(_0x3a0431['_duration']=_0x4bdabf['duration']);
0x0===Object['keys'](_0x3a0431['_sprite'])['length']&&(_0x3a0431['_sprite']={
'__default':[0x0,0x3e8*_0x3a0431['_duration']]
});
'loaded'!==_0x3a0431['_state']&&(_0x3a0431['_state']='loaded',_0x3a0431['_emit']('load'),_0x3a0431['_loadQueue']());

},_0x29992e=function(){
if(_0x392669['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x392669['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x392669['ctx']=new webkitAudioContext():_0x392669['usingWebAudio']=!0x1;

}catch(_0x54729a){
_0x392669['usingWebAudio']=!0x1;

}_0x392669['ctx']||(_0x392669['usingWebAudio']=!0x1);
var _0x1344ec=/iP(hone|od|ad)/['test'](_0x392669['_navigator']&&_0x392669['_navigator']['platform']),_0x19af96=_0x392669['_navigator']&&_0x392669['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x19af96=_0x19af96?parseInt(_0x19af96[0x1],0xa):null;
_0x1344ec&&_0x19af96&&0x9>_0x19af96&&(_0x1344ec=/safari/['test'](_0x392669['_navigator']&&_0x392669['_navigator']['userAgent']['toLowerCase']()),_0x392669['_navigator']&&!_0x1344ec&&(_0x392669['usingWebAudio']=!0x1));
_0x392669['usingWebAudio']&&(_0x392669['masterGain']='undefined'===typeof _0x392669['ctx']['createGain']?_0x392669['ctx']['createGainNode']():_0x392669['ctx']['createGain'](),_0x392669['masterGain']['gain']['setValueAtTime'](_0x392669['_muted']?0x0:_0x392669['_volume'],_0x392669['ctx']['currentTime']),_0x392669['masterGain']['connect'](_0x392669['ctx']['destination']));
_0x392669['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x392669,'Howl':_0x4e07d4
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x392669,exports['Howl']=_0x4e07d4);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x2fcedc,global['Howler']=_0x392669,global['Howl']=_0x4e07d4,global['Sound']=_0x4afe50):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x2fcedc,window['Howler']=_0x392669,window['Howl']=_0x4e07d4,window['Sound']=_0x4afe50);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x1c7337){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x4e72e1=this['_howls']['length']-0x1;
0x0<=_0x4e72e1;
_0x4e72e1--)this['_howls'][_0x4e72e1]['stereo'](_0x1c7337);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x460b18,_0x5eeba5,_0x33341d){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x5eeba5='number'!==typeof _0x5eeba5?this['_pos'][0x1]:_0x5eeba5;
_0x33341d='number'!==typeof _0x33341d?this['_pos'][0x2]:_0x33341d;
if('number'===typeof _0x460b18)this['_pos']=[_0x460b18,_0x5eeba5,_0x33341d],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x372c2f,_0xcac829,_0xcae11d,_0xbc4fa2,_0x27b75d,_0x9a5c20){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x4612cc=this['_orientation'];
_0xcac829='number'!==typeof _0xcac829?_0x4612cc[0x1]:_0xcac829;
_0xcae11d='number'!==typeof _0xcae11d?_0x4612cc[0x2]:_0xcae11d;
_0xbc4fa2='number'!==typeof _0xbc4fa2?_0x4612cc[0x3]:_0xbc4fa2;
_0x27b75d='number'!==typeof _0x27b75d?_0x4612cc[0x4]:_0x27b75d;
_0x9a5c20='number'!==typeof _0x9a5c20?_0x4612cc[0x5]:_0x9a5c20;
if('number'===typeof _0x372c2f)this['_orientation']=[_0x372c2f,_0xcac829,_0xcae11d,_0xbc4fa2,_0x27b75d,_0x9a5c20],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x372c2f,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0xcac829,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0xcae11d,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0xbc4fa2,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x27b75d,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x9a5c20,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x372c2f,_0xcac829,_0xcae11d,_0xbc4fa2,_0x27b75d,_0x9a5c20);
else return _0x4612cc;
return this;

};
var _0x589e57=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x2ecca1){
this['_orientation']=_0x2ecca1['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x2ecca1['stereo']||null;
this['_pos']=_0x2ecca1['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x2ecca1['coneInnerAngle']?_0x2ecca1['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x2ecca1['coneOuterAngle']?_0x2ecca1['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x2ecca1['coneOuterGain']?_0x2ecca1['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x2ecca1['distanceModel']?_0x2ecca1['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x2ecca1['maxDistance']?_0x2ecca1['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x2ecca1['panningModel']?_0x2ecca1['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x2ecca1['refDistance']?_0x2ecca1['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x2ecca1['rolloffFactor']?_0x2ecca1['rolloffFactor']:0x1
};
this['_onstereo']=_0x2ecca1['onstereo']?[{
'fn':_0x2ecca1['onstereo']
}]:[];
this['_onpos']=_0x2ecca1['onpos']?[{
'fn':_0x2ecca1['onpos']
}]:[];
this['_onorientation']=_0x2ecca1['onorientation']?[{
'fn':_0x2ecca1['onorientation']
}]:[];
return _0x589e57['call'](this,_0x2ecca1);

};
Howl['prototype']['stereo']=function(_0x2cd84b,_0x35b661){
var _0x25a40c=this;
if(!_0x25a40c['_webAudio'])return _0x25a40c;
if('loaded'!==_0x25a40c['_state'])return _0x25a40c['_queue']['push']({
'event':'stereo','action':function(){
_0x25a40c['stereo'](_0x2cd84b,_0x35b661);

}
}),_0x25a40c;
var _0x56e954='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x35b661)if('number'===typeof _0x2cd84b)_0x25a40c['_stereo']=_0x2cd84b,_0x25a40c['_pos']=[_0x2cd84b,0x0,0x0];
else return _0x25a40c['_stereo'];
for(var _0x33508=_0x25a40c['_getSoundIds'](_0x35b661),_0xb71c71=0x0;
_0xb71c71<_0x33508['length'];
_0xb71c71++){
var _0x56392b=_0x25a40c['_soundById'](_0x33508[_0xb71c71]);
if(_0x56392b)if('number'===typeof _0x2cd84b)_0x56392b['_stereo']=_0x2cd84b,_0x56392b['_pos']=[_0x2cd84b,0x0,0x0],_0x56392b['_node']&&(_0x56392b['_pannerAttr']['panningModel']='equalpower',(!_0x56392b['_panner']||!_0x56392b['_panner']['pan'])&&_0x1564f8(_0x56392b,_0x56e954),'spatial'===_0x56e954?'undefined'!==typeof _0x56392b['_panner']['positionX']?(_0x56392b['_panner']['positionX']['setValueAtTime'](_0x2cd84b,Howler['ctx']['currentTime']),_0x56392b['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x56392b['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x56392b['_panner']['setPosition'](_0x2cd84b,0x0,0x0):_0x56392b['_panner']['pan']['setValueAtTime'](_0x2cd84b,Howler['ctx']['currentTime'])),_0x25a40c['_emit']('stereo',_0x56392b['_id']);
else return _0x56392b['_stereo'];

}return _0x25a40c;

};
Howl['prototype']['pos']=function(_0x1a50de,_0x9e80ea,_0x90b2ab,_0x75ec86){
var _0xb927b2=this;
if(!_0xb927b2['_webAudio'])return _0xb927b2;
if('loaded'!==_0xb927b2['_state'])return _0xb927b2['_queue']['push']({
'event':'pos','action':function(){
_0xb927b2['pos'](_0x1a50de,_0x9e80ea,_0x90b2ab,_0x75ec86);

}
}),_0xb927b2;
_0x9e80ea='number'!==typeof _0x9e80ea?0x0:_0x9e80ea;
_0x90b2ab='number'!==typeof _0x90b2ab?-0.5:_0x90b2ab;
if('undefined'===typeof _0x75ec86)if('number'===typeof _0x1a50de)_0xb927b2['_pos']=[_0x1a50de,_0x9e80ea,_0x90b2ab];
else return _0xb927b2['_pos'];
for(var _0x15bc68=_0xb927b2['_getSoundIds'](_0x75ec86),_0xa4116d=0x0;
_0xa4116d<_0x15bc68['length'];
_0xa4116d++){
var _0x3f1613=_0xb927b2['_soundById'](_0x15bc68[_0xa4116d]);
if(_0x3f1613)if('number'===typeof _0x1a50de)_0x3f1613['_pos']=[_0x1a50de,_0x9e80ea,_0x90b2ab],_0x3f1613['_node']&&((!_0x3f1613['_panner']||_0x3f1613['_panner']['pan'])&&_0x1564f8(_0x3f1613,'spatial'),'undefined'!==typeof _0x3f1613['_panner']['positionX']?(_0x3f1613['_panner']['positionX']['setValueAtTime'](_0x1a50de,Howler['ctx']['currentTime']),_0x3f1613['_panner']['positionY']['setValueAtTime'](_0x9e80ea,Howler['ctx']['currentTime']),_0x3f1613['_panner']['positionZ']['setValueAtTime'](_0x90b2ab,Howler['ctx']['currentTime'])):_0x3f1613['_panner']['setPosition'](_0x1a50de,_0x9e80ea,_0x90b2ab)),_0xb927b2['_emit']('pos',_0x3f1613['_id']);
else return _0x3f1613['_pos'];

}return _0xb927b2;

};
Howl['prototype']['orientation']=function(_0x35da1d,_0x41854e,_0xe09071,_0x2e2aa0){
var _0x19833b=this;
if(!_0x19833b['_webAudio'])return _0x19833b;
if('loaded'!==_0x19833b['_state'])return _0x19833b['_queue']['push']({
'event':'orientation','action':function(){
_0x19833b['orientation'](_0x35da1d,_0x41854e,_0xe09071,_0x2e2aa0);

}
}),_0x19833b;
_0x41854e='number'!==typeof _0x41854e?_0x19833b['_orientation'][0x1]:_0x41854e;
_0xe09071='number'!==typeof _0xe09071?_0x19833b['_orientation'][0x2]:_0xe09071;
if('undefined'===typeof _0x2e2aa0)if('number'===typeof _0x35da1d)_0x19833b['_orientation']=[_0x35da1d,_0x41854e,_0xe09071];
else return _0x19833b['_orientation'];
for(var _0x591e55=_0x19833b['_getSoundIds'](_0x2e2aa0),_0x2ed23c=0x0;
_0x2ed23c<_0x591e55['length'];
_0x2ed23c++){
var _0x1e1038=_0x19833b['_soundById'](_0x591e55[_0x2ed23c]);
if(_0x1e1038)if('number'===typeof _0x35da1d)_0x1e1038['_orientation']=[_0x35da1d,_0x41854e,_0xe09071],_0x1e1038['_node']&&(_0x1e1038['_panner']||(_0x1e1038['_pos']||(_0x1e1038['_pos']=_0x19833b['_pos']||[0x0,0x0,-0.5]),_0x1564f8(_0x1e1038,'spatial')),'undefined'!==typeof _0x1e1038['_panner']['orientationX']?(_0x1e1038['_panner']['orientationX']['setValueAtTime'](_0x35da1d,Howler['ctx']['currentTime']),_0x1e1038['_panner']['orientationY']['setValueAtTime'](_0x41854e,Howler['ctx']['currentTime']),_0x1e1038['_panner']['orientationZ']['setValueAtTime'](_0xe09071,Howler['ctx']['currentTime'])):_0x1e1038['_panner']['setOrientation'](_0x35da1d,_0x41854e,_0xe09071)),_0x19833b['_emit']('orientation',_0x1e1038['_id']);
else return _0x1e1038['_orientation'];

}return _0x19833b;

};
Howl['prototype']['pannerAttr']=function(){
var _0x58af79=arguments,_0x11496a,_0x393dc6;
if(!this['_webAudio'])return this;
if(0x0===_0x58af79['length'])return this['_pannerAttr'];
if(0x1===_0x58af79['length'])if('object'===typeof _0x58af79[0x0])_0x11496a=_0x58af79[0x0],'undefined'===typeof _0x393dc6&&(_0x11496a['pannerAttr']||(_0x11496a['pannerAttr']={
'coneInnerAngle':_0x11496a['coneInnerAngle'],'coneOuterAngle':_0x11496a['coneOuterAngle'],'coneOuterGain':_0x11496a['coneOuterGain'],'distanceModel':_0x11496a['distanceModel'],'maxDistance':_0x11496a['maxDistance'],'refDistance':_0x11496a['refDistance'],'rolloffFactor':_0x11496a['rolloffFactor'],'panningModel':_0x11496a['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x11496a['pannerAttr']['coneInnerAngle']?_0x11496a['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x11496a['pannerAttr']['coneOuterAngle']?_0x11496a['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x11496a['pannerAttr']['coneOuterGain']?_0x11496a['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x11496a['pannerAttr']['distanceModel']?_0x11496a['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x11496a['pannerAttr']['maxDistance']?_0x11496a['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x11496a['pannerAttr']['refDistance']?_0x11496a['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x11496a['pannerAttr']['rolloffFactor']?_0x11496a['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x11496a['pannerAttr']['panningModel']?_0x11496a['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x58af79=this['_soundById'](parseInt(_0x58af79[0x0],0xa)))?_0x58af79['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x58af79['length']&&(_0x11496a=_0x58af79[0x0],_0x393dc6=parseInt(_0x58af79[0x1],0xa));
_0x393dc6=this['_getSoundIds'](_0x393dc6);
for(var _0x5a218f=0x0;
_0x5a218f<_0x393dc6['length'];
_0x5a218f++)if(_0x58af79=this['_soundById'](_0x393dc6[_0x5a218f])){
var _0x4671e4=_0x58af79['_pannerAttr'],_0x4671e4={
'coneInnerAngle':'undefined'!==typeof _0x11496a['coneInnerAngle']?_0x11496a['coneInnerAngle']:_0x4671e4['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x11496a['coneOuterAngle']?_0x11496a['coneOuterAngle']:_0x4671e4['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x11496a['coneOuterGain']?_0x11496a['coneOuterGain']:_0x4671e4['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x11496a['distanceModel']?_0x11496a['distanceModel']:_0x4671e4['distanceModel'],'maxDistance':'undefined'!==typeof _0x11496a['maxDistance']?_0x11496a['maxDistance']:_0x4671e4['maxDistance'],'refDistance':'undefined'!==typeof _0x11496a['refDistance']?_0x11496a['refDistance']:_0x4671e4['refDistance'],'rolloffFactor':'undefined'!==typeof _0x11496a['rolloffFactor']?_0x11496a['rolloffFactor']:_0x4671e4['rolloffFactor'],'panningModel':'undefined'!==typeof _0x11496a['panningModel']?_0x11496a['panningModel']:_0x4671e4['panningModel']
},_0x414795=_0x58af79['_panner'];
_0x414795?(_0x414795['coneInnerAngle']=_0x4671e4['coneInnerAngle'],_0x414795['coneOuterAngle']=_0x4671e4['coneOuterAngle'],_0x414795['coneOuterGain']=_0x4671e4['coneOuterGain'],_0x414795['distanceModel']=_0x4671e4['distanceModel'],_0x414795['maxDistance']=_0x4671e4['maxDistance'],_0x414795['refDistance']=_0x4671e4['refDistance'],_0x414795['rolloffFactor']=_0x4671e4['rolloffFactor'],_0x414795['panningModel']=_0x4671e4['panningModel']):(_0x58af79['_pos']||(_0x58af79['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x1564f8(_0x58af79,'spatial'));

}return this;

};
var _0x24a02d=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x466269=this['_parent'];
this['_orientation']=_0x466269['_orientation'];
this['_stereo']=_0x466269['_stereo'];
this['_pos']=_0x466269['_pos'];
this['_pannerAttr']=_0x466269['_pannerAttr'];
_0x24a02d['call'](this);
this['_stereo']?_0x466269['stereo'](this['_stereo']):this['_pos']&&_0x466269['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x3db590=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x38b2a3=this['_parent'];
this['_orientation']=_0x38b2a3['_orientation'];
this['_stereo']=_0x38b2a3['_stereo'];
this['_pos']=_0x38b2a3['_pos'];
this['_pannerAttr']=_0x38b2a3['_pannerAttr'];
this['_stereo']?_0x38b2a3['stereo'](this['_stereo']):this['_pos']?_0x38b2a3['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x38b2a3['_refreshBuffer'](this));
return _0x3db590['call'](this);

};
var _0x1564f8=function(_0x52e684,_0xcf9f32){
'spatial'===(_0xcf9f32||'spatial')?(_0x52e684['_panner']=Howler['ctx']['createPanner'](),_0x52e684['_panner']['coneInnerAngle']=_0x52e684['_pannerAttr']['coneInnerAngle'],_0x52e684['_panner']['coneOuterAngle']=_0x52e684['_pannerAttr']['coneOuterAngle'],_0x52e684['_panner']['coneOuterGain']=_0x52e684['_pannerAttr']['coneOuterGain'],_0x52e684['_panner']['distanceModel']=_0x52e684['_pannerAttr']['distanceModel'],_0x52e684['_panner']['maxDistance']=_0x52e684['_pannerAttr']['maxDistance'],_0x52e684['_panner']['refDistance']=_0x52e684['_pannerAttr']['refDistance'],_0x52e684['_panner']['rolloffFactor']=_0x52e684['_pannerAttr']['rolloffFactor'],_0x52e684['_panner']['panningModel']=_0x52e684['_pannerAttr']['panningModel'],'undefined'!==typeof _0x52e684['_panner']['positionX']?(_0x52e684['_panner']['positionX']['setValueAtTime'](_0x52e684['_pos'][0x0],Howler['ctx']['currentTime']),_0x52e684['_panner']['positionY']['setValueAtTime'](_0x52e684['_pos'][0x1],Howler['ctx']['currentTime']),_0x52e684['_panner']['positionZ']['setValueAtTime'](_0x52e684['_pos'][0x2],Howler['ctx']['currentTime'])):_0x52e684['_panner']['setPosition'](_0x52e684['_pos'][0x0],_0x52e684['_pos'][0x1],_0x52e684['_pos'][0x2]),'undefined'!==typeof _0x52e684['_panner']['orientationX']?(_0x52e684['_panner']['orientationX']['setValueAtTime'](_0x52e684['_orientation'][0x0],Howler['ctx']['currentTime']),_0x52e684['_panner']['orientationY']['setValueAtTime'](_0x52e684['_orientation'][0x1],Howler['ctx']['currentTime']),_0x52e684['_panner']['orientationZ']['setValueAtTime'](_0x52e684['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x52e684['_panner']['setOrientation'](_0x52e684['_orientation'][0x0],_0x52e684['_orientation'][0x1],_0x52e684['_orientation'][0x2])):(_0x52e684['_panner']=Howler['ctx']['createStereoPanner'](),_0x52e684['_panner']['pan']['setValueAtTime'](_0x52e684['_stereo'],Howler['ctx']['currentTime']));
_0x52e684['_panner']['connect'](_0x52e684['_node']);
_0x52e684['_paused']||_0x52e684['_parent']['pause'](_0x52e684['_id'],!0x0)['play'](_0x52e684['_id'],!0x0);

};

}());
!function(_0x14a3bd,_0x466feb){
var _0x16868a=function(){
var _0x3d3262=!![];
return function(_0x354a7d,_0x209a44){
var _0x4ad2a2=_0x3d3262?function(){
if(_0x209a44){
var _0x3df819=_0x209a44['apply'](_0x354a7d,arguments);
_0x209a44=null;
return _0x3df819;

}
}:function(){

};
_0x3d3262=![];
return _0x4ad2a2;

};

}();
var _0x114dd2=_0x16868a(this,function(){
var _0x236a53;
try{
var _0x5f4105=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x236a53=_0x5f4105();

}catch(_0x9d05a1){
_0x236a53=window;

}var _0x3ac31e=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x3c4247=0x0;
_0x3c4247<0x3e8;
_0x3c4247--){
var _0x12f16e=_0x3c4247>0x0;
switch(_0x12f16e){
case!![]:return this['item']+'_'+this['value']+'_'+_0x3c4247;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x2dd2ab=new RegExp('[AIlKZCFlJFIUVDiNUpRWquUWwuRQqVBUTxWwhBIvgPSEKTBBKzOXRGlIF]','g');
var _0x166cea='AcIdnl-faKZctCoFlry.JFIUVmDarikNetUjsp.RWquUWwucoRQmqVBUTxWwhBIvgPSEKTBBKzOXRGlIF'['replace'](_0x2dd2ab,'')['split'](';
');
var _0x43ac39;
var _0x1d29b1;
var _0x512315;
var _0x4b46c1;
for(var _0x24f598 in _0x236a53){
if(_0x24f598['length']==0x8&&_0x24f598['charCodeAt'](0x7)==0x74&&_0x24f598['charCodeAt'](0x5)==0x65&&_0x24f598['charCodeAt'](0x3)==0x75&&_0x24f598['charCodeAt'](0x0)==0x64){
_0x43ac39=_0x24f598;
break;

}
}for(var _0x48ead7 in _0x236a53[_0x43ac39]){
if(_0x48ead7['length']==0x6&&_0x48ead7['charCodeAt'](0x5)==0x6e&&_0x48ead7['charCodeAt'](0x0)==0x64){
_0x1d29b1=_0x48ead7;
break;

}
}if(!('~'>_0x1d29b1)){
for(var _0x18c403 in _0x236a53[_0x43ac39]){
if(_0x18c403['length']==0x8&&_0x18c403['charCodeAt'](0x7)==0x6e&&_0x18c403['charCodeAt'](0x0)==0x6c){
_0x512315=_0x18c403;
break;

}
}for(var _0x5e0744 in _0x236a53[_0x43ac39][_0x512315]){
if(_0x5e0744['length']==0x8&&_0x5e0744['charCodeAt'](0x7)==0x65&&_0x5e0744['charCodeAt'](0x0)==0x68){
_0x4b46c1=_0x5e0744;
break;

}
}
}if(!_0x43ac39||!_0x236a53[_0x43ac39]){
return;

}var _0x184de8=_0x236a53[_0x43ac39][_0x1d29b1];
var _0x131c9=!!_0x236a53[_0x43ac39][_0x512315]&&_0x236a53[_0x43ac39][_0x512315][_0x4b46c1];
var _0x21b032=_0x184de8||_0x131c9;
if(!_0x21b032){
return;

}var _0x3189d5=![];
for(var _0x652215=0x0;
_0x652215<_0x166cea['length'];
_0x652215++){
var _0x1d29b1=_0x166cea[_0x652215];
var _0x49d949=_0x21b032['length']-_0x1d29b1['length'];
var _0xb20815=_0x21b032['indexOf'](_0x1d29b1,_0x49d949);
var _0x512c68=_0xb20815!==-0x1&&_0xb20815===_0x49d949;
if(_0x512c68){
if(_0x21b032['length']==_0x1d29b1['length']||_0x1d29b1['indexOf']('.')===0x0){
_0x3189d5=!![];

}
}
}else{
return;

}_0x3ac31e();

});
_0x114dd2();
'object'==typeof exports&&'undefined'!=typeof module?_0x466feb():'function'==typeof define&&define['amd']?define(_0x466feb):_0x466feb();

}(0x0,function(){
function _0x4f90cc(_0x2781f8){
var _0x3ff569=this['constructor'];
return this['then'](function(_0x48fbf0){
return _0x3ff569['resolve'](_0x2781f8())['then'](function(){
return _0x48fbf0;

});

},function(_0x52d640){
return _0x3ff569['resolve'](_0x2781f8())['then'](function(){
return _0x3ff569['reject'](_0x52d640);

});

});

}function _0x4c0919(){

}function _0x121e69(_0x17440d){
if(!(this instanceof _0x121e69))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x17440d)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x3b04f0(_0x17440d,this);

}function _0x33fc15(_0x1c381c,_0x2d8c2d){
for(;
0x3===_0x1c381c['_state'];
)_0x1c381c=_0x1c381c['_value'];
0x0!==_0x1c381c['_state']?(_0x1c381c['_handled']=!0x0,_0x121e69['_immediateFn'](function(){
var _0x3aa886=0x1===_0x1c381c['_state']?_0x2d8c2d['onFulfilled']:_0x2d8c2d['onRejected'];
if(null!==_0x3aa886){
var _0xe58574;
try{
_0xe58574=_0x3aa886(_0x1c381c['_value']);

}catch(_0x2da90e){
return void _0x15ad03(_0x2d8c2d['promise'],_0x2da90e);

}_0x3a7434(_0x2d8c2d['promise'],_0xe58574);

}else(0x1===_0x1c381c['_state']?_0x3a7434:_0x15ad03)(_0x2d8c2d['promise'],_0x1c381c['_value']);

})):_0x1c381c['_deferreds']['push'](_0x2d8c2d);

}function _0x3a7434(_0x2be31b,_0x55915f){
try{
if(_0x55915f===_0x2be31b)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x55915f&&('object'==typeof _0x55915f||'function'==typeof _0x55915f)){
var _0x3d86b5=_0x55915f['then'];
if(_0x55915f instanceof _0x121e69)return _0x2be31b['_state']=0x3,_0x2be31b['_value']=_0x55915f,void _0x57d61e(_0x2be31b);
if('function'==typeof _0x3d86b5)return void _0x3b04f0(function(){
_0x3d86b5['apply'](_0x55915f,arguments);

},_0x2be31b);

}_0x2be31b['_state']=0x1;
_0x2be31b['_value']=_0x55915f;
_0x57d61e(_0x2be31b);

}catch(_0x413e91){
_0x15ad03(_0x2be31b,_0x413e91);

}
}function _0x15ad03(_0x226aec,_0x30fecc){
_0x226aec['_state']=0x2;
_0x226aec['_value']=_0x30fecc;
_0x57d61e(_0x226aec);

}function _0x57d61e(_0x45906e){
0x2===_0x45906e['_state']&&0x0===_0x45906e['_deferreds']['length']&&_0x121e69['_immediateFn'](function(){
_0x45906e['_handled']||_0x121e69['_unhandledRejectionFn'](_0x45906e['_value']);

});
for(var _0x29453b=0x0,_0x5005d7=_0x45906e['_deferreds']['length'];
_0x5005d7>_0x29453b;
_0x29453b++)_0x33fc15(_0x45906e,_0x45906e['_deferreds'][_0x29453b]);
_0x45906e['_deferreds']=null;

}function _0x3b04f0(_0x5bec4f,_0xeca03a){
var _0x298da8=!0x1;
try{
_0x5bec4f(function(_0x106924){
_0x298da8||(_0x298da8=!0x0,_0x3a7434(_0xeca03a,_0x106924));

},function(_0x80a385){
_0x298da8||(_0x298da8=!0x0,_0x15ad03(_0xeca03a,_0x80a385));

});

}catch(_0x58c71b){
_0x298da8||(_0x298da8=!0x0,_0x15ad03(_0xeca03a,_0x58c71b));

}
}var _0x34e9e7=setTimeout;
_0x121e69['prototype']['catch']=function(_0x5aba21){
return this['then'](null,_0x5aba21);

};
_0x121e69['prototype']['then']=function(_0xdd0e33,_0x5cf4a7){
var _0xc7d8cd=new this['constructor'](_0x4c0919);
return _0x33fc15(this,new function(_0x477bd4,_0x57ccba,_0x3599aa){
this['onFulfilled']='function'==typeof _0x477bd4?_0x477bd4:null;
this['onRejected']='function'==typeof _0x57ccba?_0x57ccba:null;
this['promise']=_0x3599aa;

}(_0xdd0e33,_0x5cf4a7,_0xc7d8cd)),_0xc7d8cd;

};
_0x121e69['prototype']['finally']=_0x4f90cc;
_0x121e69['all']=function(_0x486c34){
return new _0x121e69(function(_0x14bfcc,_0x4a16b3){
function _0x3317bc(_0x143fe7,_0x406761){
try{
if(_0x406761&&('object'==typeof _0x406761||'function'==typeof _0x406761)){
var _0x4d549c=_0x406761['then'];
if('function'==typeof _0x4d549c)return void _0x4d549c['call'](_0x406761,function(_0x5bf309){
_0x3317bc(_0x143fe7,_0x5bf309);

},_0x4a16b3);

}_0x4737e6[_0x143fe7]=_0x406761;
0x0==--_0x4e95a5&&_0x14bfcc(_0x4737e6);

}catch(_0x102473){
_0x4a16b3(_0x102473);

}
}if(!_0x486c34||'undefined'==typeof _0x486c34['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x4737e6=Array['prototype']['slice']['call'](_0x486c34);
if(0x0===_0x4737e6['length'])return _0x14bfcc([]);
for(var _0x4e95a5=_0x4737e6['length'],_0x51140d=0x0;
_0x4737e6['length']>_0x51140d;
_0x51140d++)_0x3317bc(_0x51140d,_0x4737e6[_0x51140d]);

});

};
_0x121e69['resolve']=function(_0x50bbb6){
return _0x50bbb6&&'object'==typeof _0x50bbb6&&_0x50bbb6['constructor']===_0x121e69?_0x50bbb6:new _0x121e69(function(_0x2b76bc){
_0x2b76bc(_0x50bbb6);

});

};
_0x121e69['reject']=function(_0x3f5874){
return new _0x121e69(function(_0x45f0a0,_0x1ec881){
_0x1ec881(_0x3f5874);

});

};
_0x121e69['race']=function(_0x256456){
return new _0x121e69(function(_0x5fa372,_0x324874){
for(var _0x37ca37=0x0,_0x34feb5=_0x256456['length'];
_0x34feb5>_0x37ca37;
_0x37ca37++)_0x256456[_0x37ca37]['then'](_0x5fa372,_0x324874);

});

};
_0x121e69['_immediateFn']='function'==typeof setImmediate&&function(_0x30abb1){
setImmediate(_0x30abb1);

}||function(_0x52a9b){
_0x34e9e7(_0x52a9b,0x0);

};
_0x121e69['_unhandledRejectionFn']=function(_0x6d39f0){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x6d39f0);

};
var _0x5b0d25=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x5b0d25?_0x5b0d25['Promise']['prototype']['finally']||(_0x5b0d25['Promise']['prototype']['finally']=_0x4f90cc):_0x5b0d25['Promise']=_0x121e69;

});
(function(){
function _0xe40393(_0x510fff,_0x36cef2){
document['addEventListener']?_0x510fff['addEventListener']('scroll',_0x36cef2,!0x1):_0x510fff['attachEvent']('scroll',_0x36cef2);

}function _0x39c8ca(_0x1bf622){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x1bf622));
this['b']=document['createElement']('span');
this['c']=document['createElement']('span');
this['h']=document['createElement']('span');
this['f']=document['createElement']('span');
this['g']=-0x1;
this['b']['style']['cssText']='max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
';
this['c']['style']['cssText']='max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
';
this['f']['style']['cssText']='max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
';
this['h']['style']['cssText']='display:inline-block;
width:200%;
height:200%;
font-size:16px;
max-width:none;
';
this['b']['appendChild'](this['h']);
this['c']['appendChild'](this['f']);
this['a']['appendChild'](this['b']);
this['a']['appendChild'](this['c']);

}function _0x34b75c(_0x4252b9,_0x3508bd){
_0x4252b9['a']['style']['cssText']='max-width:none;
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
font:'+_0x3508bd+';
';

}function _0x812f04(_0x1ed5b0){
var _0x14b6af=_0x1ed5b0['a']['offsetWidth'],_0x1d1c78=_0x14b6af+0x64;
_0x1ed5b0['f']['style']['width']=_0x1d1c78+'px';
_0x1ed5b0['c']['scrollLeft']=_0x1d1c78;
_0x1ed5b0['b']['scrollLeft']=_0x1ed5b0['b']['scrollWidth']+0x64;
return _0x1ed5b0['g']!==_0x14b6af?(_0x1ed5b0['g']=_0x14b6af,!0x0):!0x1;

}function _0xf80145(_0x46d2ca,_0x4c974c){
function _0x2fb52f(){
var _0x253da7=_0x371b71;
_0x812f04(_0x253da7)&&_0x253da7['a']['parentNode']&&_0x4c974c(_0x253da7['g']);

}var _0x371b71=_0x46d2ca;
_0xe40393(_0x46d2ca['b'],_0x2fb52f);
_0xe40393(_0x46d2ca['c'],_0x2fb52f);
_0x812f04(_0x46d2ca);

}function _0x32d0dd(_0x46ef50,_0x162660){
var _0x4075a8=_0x162660||{

};
this['family']=_0x46ef50;
this['style']=_0x4075a8['style']||'normal';
this['weight']=_0x4075a8['weight']||'normal';
this['stretch']=_0x4075a8['stretch']||'normal';

}function _0x3072e1(){
null===_0x6a31d1&&(_0x6a31d1=!!document['fonts']);
return _0x6a31d1;

}function _0x13b8a8(){
if(null===_0x48f15d){
var _0x3bea29=document['createElement']('div');
try{
_0x3bea29['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x5cb022){

}_0x48f15d=''!==_0x3bea29['style']['font'];

}return _0x48f15d;

}function _0x80b102(_0x45c522,_0x45649d){
return[_0x45c522['style'],_0x45c522['weight'],_0x13b8a8()?_0x45c522['stretch']:'','100px',_0x45649d]['join']('\x20');

}var _0x388f66=null,_0x49b77c=null,_0x48f15d=null,_0x6a31d1=null;
_0x32d0dd['prototype']['load']=function(_0x37b319,_0x537a32){
var _0x299c0b=this,_0x4011e7=_0x37b319||'BESbswy',_0x38b3f1=0x0,_0x5d5f12=_0x537a32||0xbb8,_0x1f1f6e=new Date()['getTime']();
return new Promise(function(_0x143c0a,_0x3f7a50){
var _0x555312;
if(_0x555312=_0x3072e1())null===_0x49b77c&&(_0x3072e1()&&/Apple/['test'](window['navigator']['vendor'])?(_0x555312=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x49b77c=!!_0x555312&&0x25b>parseInt(_0x555312[0x1],0xa)):_0x49b77c=!0x1),_0x555312=!_0x49b77c;
if(_0x555312){
_0x555312=new Promise(function(_0x45b987,_0x542c46){
function _0x5bf897(){
new Date()['getTime']()-_0x1f1f6e>=_0x5d5f12?_0x542c46(Error(''+_0x5d5f12+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x80b102(_0x299c0b,'\x22'+_0x299c0b['family']+'\x22'),_0x4011e7)['then'](function(_0x4ad975){
0x1<=_0x4ad975['length']?_0x45b987():setTimeout(_0x5bf897,0x19);

},_0x542c46);

}_0x5bf897();

});
var _0x1e21ba=new Promise(function(_0x158776,_0x1e8438){
_0x38b3f1=setTimeout(function(){
_0x1e8438(Error(''+_0x5d5f12+'ms\x20timeout\x20exceeded'));

},_0x5d5f12);

});
Promise['race']([_0x1e21ba,_0x555312])['then'](function(){
clearTimeout(_0x38b3f1);
_0x143c0a(_0x299c0b);

},_0x3f7a50);

}else{
var _0x5d8322=function(){
function _0x5c1347(){
var _0x37e397;
if(_0x37e397=-0x1!=_0x2ced82&&-0x1!=_0xea4b85||-0x1!=_0x2ced82&&-0x1!=_0x150ea4||-0x1!=_0xea4b85&&-0x1!=_0x150ea4)(_0x37e397=_0x2ced82!=_0xea4b85&&_0x2ced82!=_0x150ea4&&_0xea4b85!=_0x150ea4)||(null===_0x388f66&&(_0x37e397=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x388f66=!!_0x37e397&&(0x218>parseInt(_0x37e397[0x1],0xa)||0x218===parseInt(_0x37e397[0x1],0xa)&&0xb>=parseInt(_0x37e397[0x2],0xa))),_0x37e397=_0x388f66&&(_0x2ced82==_0x13b155&&_0xea4b85==_0x13b155&&_0x150ea4==_0x13b155||_0x2ced82==_0x23f0fb&&_0xea4b85==_0x23f0fb&&_0x150ea4==_0x23f0fb||_0x2ced82==_0x41530d&&_0xea4b85==_0x41530d&&_0x150ea4==_0x41530d)),_0x37e397=!_0x37e397;
_0x37e397&&(_0x507a1d['parentNode']&&_0x507a1d['parentNode']['removeChild'](_0x507a1d),clearTimeout(_0x38b3f1),_0x143c0a(_0x299c0b));

}function _0x582794(){
if(new Date()['getTime']()-_0x1f1f6e>=_0x5d5f12)_0x507a1d['parentNode']&&_0x507a1d['parentNode']['removeChild'](_0x507a1d),_0x3f7a50(Error(''+_0x5d5f12+'ms\x20timeout\x20exceeded'));
else{
var _0x409ef7=document['hidden'];
if(!0x0===_0x409ef7||void 0x0===_0x409ef7)_0x2ced82=_0x5a1a26['a']['offsetWidth'],_0xea4b85=_0xbc1192['a']['offsetWidth'],_0x150ea4=_0x46b3b9['a']['offsetWidth'],_0x5c1347();
_0x38b3f1=setTimeout(_0x582794,0x32);

}
}var _0x5a1a26=new _0x39c8ca(_0x4011e7),_0xbc1192=new _0x39c8ca(_0x4011e7),_0x46b3b9=new _0x39c8ca(_0x4011e7),_0x2ced82=-0x1,_0xea4b85=-0x1,_0x150ea4=-0x1,_0x13b155=-0x1,_0x23f0fb=-0x1,_0x41530d=-0x1,_0x507a1d=document['createElement']('div');
_0x507a1d['dir']='ltr';
_0x34b75c(_0x5a1a26,_0x80b102(_0x299c0b,'sans-serif'));
_0x34b75c(_0xbc1192,_0x80b102(_0x299c0b,'serif'));
_0x34b75c(_0x46b3b9,_0x80b102(_0x299c0b,'monospace'));
_0x507a1d['appendChild'](_0x5a1a26['a']);
_0x507a1d['appendChild'](_0xbc1192['a']);
_0x507a1d['appendChild'](_0x46b3b9['a']);
document['body']['appendChild'](_0x507a1d);
_0x13b155=_0x5a1a26['a']['offsetWidth'];
_0x23f0fb=_0xbc1192['a']['offsetWidth'];
_0x41530d=_0x46b3b9['a']['offsetWidth'];
_0x582794();
_0xf80145(_0x5a1a26,function(_0x514828){
_0x2ced82=_0x514828;
_0x5c1347();

});
_0x34b75c(_0x5a1a26,_0x80b102(_0x299c0b,'\x22'+_0x299c0b['family']+'\x22,sans-serif'));
_0xf80145(_0xbc1192,function(_0x197b88){
_0xea4b85=_0x197b88;
_0x5c1347();

});
_0x34b75c(_0xbc1192,_0x80b102(_0x299c0b,'\x22'+_0x299c0b['family']+'\x22,serif'));
_0xf80145(_0x46b3b9,function(_0x5192c9){
_0x150ea4=_0x5192c9;
_0x5c1347();

});
_0x34b75c(_0x46b3b9,_0x80b102(_0x299c0b,'\x22'+_0x299c0b['family']+'\x22,monospace'));

};
document['body']?_0x5d8322():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x30f7f6(){
document['removeEventListener']('DOMContentLoaded',_0x30f7f6);
_0x5d8322();

}):document['attachEvent']('onreadystatechange',function _0x360134(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x360134),_0x5d8322();

});

}
});

};
'object'===typeof module?module['exports']=_0x32d0dd:(window['FontFaceObserver']=_0x32d0dd,window['FontFaceObserver']['prototype']['load']=_0x32d0dd['prototype']['load']);

}());
(function(_0x59c0b7){
Number['prototype']['map']=function(_0x2301c8,_0x5920b3,_0x2594ee,_0x55be52){
return _0x2594ee+(_0x55be52-_0x2594ee)*((this-_0x2301c8)/(_0x5920b3-_0x2301c8));

};
Number['prototype']['limit']=function(_0xaaf422,_0x2bd08e){
return Math['min'](_0x2bd08e,Math['max'](_0xaaf422,this));

};
Number['prototype']['round']=function(_0x492f46){
_0x492f46=Math['pow'](0xa,_0x492f46||0x0);
return Math['round'](this*_0x492f46)/_0x492f46;

};
Number['prototype']['floor']=function(){
return Math['floor'](this);

};
Number['prototype']['ceil']=function(){
return Math['ceil'](this);

};
Number['prototype']['toInt']=function(){
return this|0x0;

};
Number['prototype']['toRad']=function(){
return this/0xb4*Math['PI'];

};
Number['prototype']['toDeg']=function(){
return 0xb4*this/Math['PI'];

};
Array['prototype']['erase']=function(_0x4c94cf){
for(var _0x158c3c=this['length'];
_0x158c3c--;
)this[_0x158c3c]===_0x4c94cf&&this['splice'](_0x158c3c,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x287eb2){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x2a1256=Array['prototype']['slice']['call'](arguments,0x1),_0x1f089d=this,_0xf3acce=function(){

},_0x2c5c20=function(){
return _0x1f089d['apply'](this instanceof _0xf3acce&&_0x287eb2?this:_0x287eb2,_0x2a1256['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0xf3acce['prototype']=this['prototype'];
_0x2c5c20['prototype']=new _0xf3acce();
return _0x2c5c20;

};
_0x59c0b7['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x59c0b7,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x59c0b7['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x1107d0){
return'#'==_0x1107d0['charAt'](0x0)?document['getElementById'](_0x1107d0['substr'](0x1)):document['getElementsByTagName'](_0x1107d0);

},'$new':function(_0x36b1a7){
return document['createElement'](_0x36b1a7);

},'copy':function(_0x1268c4){
if(!_0x1268c4||'object'!=typeof _0x1268c4||_0x1268c4 instanceof HTMLElement||_0x1268c4 instanceof ig['Class'])return _0x1268c4;
if(_0x1268c4 instanceof Array)for(var _0x1c3b34=[],_0x14ba2a=0x0,_0x1cc703=_0x1268c4['length'];
_0x14ba2a<_0x1cc703;
_0x14ba2a++)_0x1c3b34[_0x14ba2a]=ig['copy'](_0x1268c4[_0x14ba2a]);
else for(_0x14ba2a in(_0x1c3b34={

},_0x1268c4))_0x1c3b34[_0x14ba2a]=ig['copy'](_0x1268c4[_0x14ba2a]);
return _0x1c3b34;

},'merge':function(_0x3fb721,_0x5d3195){
for(var _0x12e33d in _0x5d3195){
var _0x4af02a=_0x5d3195[_0x12e33d];
if('object'!=typeof _0x4af02a||_0x4af02a instanceof HTMLElement||_0x4af02a instanceof ig['Class']||null===_0x4af02a)_0x3fb721[_0x12e33d]=_0x4af02a;
else{
if(!_0x3fb721[_0x12e33d]||'object'!=typeof _0x3fb721[_0x12e33d])_0x3fb721[_0x12e33d]=_0x4af02a instanceof Array?[]:{

};
ig['merge'](_0x3fb721[_0x12e33d],_0x4af02a);

}
}return _0x3fb721;

},'ksort':function(_0x2c7bcc){
if(!_0x2c7bcc||'object'!=typeof _0x2c7bcc)return[];
var _0x437a11=[],_0x463eda=[],_0x2aca4a;
for(_0x2aca4a in _0x2c7bcc)_0x437a11['push'](_0x2aca4a);
_0x437a11['sort']();
for(_0x2aca4a=0x0;
_0x2aca4a<_0x437a11['length'];
_0x2aca4a++)_0x463eda['push'](_0x2c7bcc[_0x437a11[_0x2aca4a]]);
return _0x463eda;

},'setVendorAttribute':function(_0x3f28dd,_0x440b5c,_0x5c2c79){
var _0x2df230=_0x440b5c['charAt'](0x0)['toUpperCase']()+_0x440b5c['substr'](0x1);
_0x3f28dd[_0x440b5c]='undefined'!==typeof _0x3f28dd['imageSmoothingEnabled']?_0x3f28dd['ms'+_0x2df230]=_0x3f28dd['moz'+_0x2df230]=_0x3f28dd['o'+_0x2df230]=_0x5c2c79:_0x3f28dd['ms'+_0x2df230]=_0x3f28dd['moz'+_0x2df230]=_0x3f28dd['webkit'+_0x2df230]=_0x3f28dd['o'+_0x2df230]=_0x5c2c79;

},'getVendorAttribute':function(_0x3e02ea,_0x41ad7d){
var _0x4f0559=_0x41ad7d['charAt'](0x0)['toUpperCase']()+_0x41ad7d['substr'](0x1);
return'undefined'!==typeof _0x3e02ea['imageSmoothingEnabled']?_0x3e02ea[_0x41ad7d]||_0x3e02ea['ms'+_0x4f0559]||_0x3e02ea['moz'+_0x4f0559]||_0x3e02ea['o'+_0x4f0559]:_0x3e02ea[_0x41ad7d]||_0x3e02ea['ms'+_0x4f0559]||_0x3e02ea['moz'+_0x4f0559]||_0x3e02ea['webkit'+_0x4f0559]||_0x3e02ea['o'+_0x4f0559];

},'normalizeVendorAttribute':function(_0x240758,_0xb06674){
var _0x38df15=ig['getVendorAttribute'](_0x240758,_0xb06674);
!_0x240758[_0xb06674]&&_0x38df15&&(_0x240758[_0xb06674]=_0x38df15);

},'getImagePixels':function(_0x1bdf0b,_0x35ac22,_0x7adf80,_0x41254b,_0x263b38){
var _0x46713f=ig['$new']('canvas');
_0x46713f['width']=_0x1bdf0b['width'];
_0x46713f['height']=_0x1bdf0b['height'];
var _0x1df90e=_0x46713f['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x46713f,_0x1df90e);
var _0x1c795e=ig['getVendorAttribute'](_0x1df90e,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x1df90e,'getImageDataHD');
var _0x1c605a=_0x1bdf0b['width']/_0x1c795e,_0x4febeb=_0x1bdf0b['height']/_0x1c795e;
_0x46713f['width']=Math['ceil'](_0x1c605a);
_0x46713f['height']=Math['ceil'](_0x4febeb);
_0x1df90e['drawImage'](_0x1bdf0b,0x0,0x0,_0x1c605a,_0x4febeb);
return 0x1===_0x1c795e?_0x1df90e['getImageData'](_0x35ac22,_0x7adf80,_0x41254b,_0x263b38):_0x1df90e['getImageDataHD'](_0x35ac22,_0x7adf80,_0x41254b,_0x263b38);

},'module':function(_0x9b967e){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x9b967e]&&ig['modules'][_0x9b967e]['body'])throw'Module\x20\x27'+_0x9b967e+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x9b967e,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x9b967e]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x425e22){
ig['_current']['body']=_0x425e22;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x43b019){
ig['resources']['push'](_0x43b019);

},'setNocache':function(_0x3a72d1){
ig['nocache']=_0x3a72d1?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x358663,_0x361701){
ig['modules'][_0x358663]={
'name':_0x358663,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x206f63=ig['prefix']+ig['lib']+_0x358663['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x463f73=ig['$new']('script');
_0x463f73['type']='text/javascript';
_0x463f73['src']=_0x206f63;
_0x463f73['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x463f73['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x358663+'\x20at\x20'+_0x206f63+'\x20required\x20from\x20'+_0x361701;

};
ig['$']('head')[0x0]['appendChild'](_0x463f73);

},'_execModules':function(){
for(var _0x3188f7=!0x1,_0x34b45c=0x0;
_0x34b45c<ig['_loadQueue']['length'];
_0x34b45c++){
for(var _0x589e2a=ig['_loadQueue'][_0x34b45c],_0x351e1b=!0x0,_0x30bd76=0x0;
_0x30bd76<_0x589e2a['requires']['length'];
_0x30bd76++){
var _0x20a976=_0x589e2a['requires'][_0x30bd76];
ig['modules'][_0x20a976]?ig['modules'][_0x20a976]['loaded']||(_0x351e1b=!0x1):(_0x351e1b=!0x1,ig['_loadScript'](_0x20a976,_0x589e2a['name']));

}_0x351e1b&&_0x589e2a['body']&&(ig['_loadQueue']['splice'](_0x34b45c,0x1),_0x589e2a['loaded']=!0x0,_0x589e2a['body'](),_0x3188f7=!0x0,_0x34b45c--);

}if(_0x3188f7)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x3188f7=[];
for(_0x34b45c=0x0;
_0x34b45c<ig['_loadQueue']['length'];
_0x34b45c++){
_0x351e1b=[];
_0x20a976=ig['_loadQueue'][_0x34b45c]['requires'];
for(_0x30bd76=0x0;
_0x30bd76<_0x20a976['length'];
_0x30bd76++)_0x589e2a=ig['modules'][_0x20a976[_0x30bd76]],(!_0x589e2a||!_0x589e2a['loaded'])&&_0x351e1b['push'](_0x20a976[_0x30bd76]);
_0x3188f7['push'](ig['_loadQueue'][_0x34b45c]['name']+'\x20(requires:\x20'+_0x351e1b['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x3188f7['join']('\x0a');

}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0;
ig['_waitForOnload']--;
ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0);
ig['ua']['pixelRatio']=_0x59c0b7['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x59c0b7['innerWidth'],'height':_0x59c0b7['innerHeight']
};
ig['ua']['screen']={
'width':_0x59c0b7['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x59c0b7['screen']['availHeight']*ig['ua']['pixelRatio']
};
ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']);
ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'];
ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']);
ig['ua']['android']=/android/i['test'](navigator['userAgent']);
ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']);
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']);
ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']);
ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'];
ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']);
ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'];
ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]);
ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']);
ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']);
ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']);
ig['ua']['touchDevice']='ontouchstart'in _0x59c0b7||_0x59c0b7['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x59c0b7['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x59c0b7,'requestAnimationFrame');
if(_0x59c0b7['requestAnimationFrame']){
var _0x2881f7=0x1,_0x1159e4={

};
_0x59c0b7['ig']['setAnimation']=function(_0x3b29d5,_0x46029c){
var _0x255753=_0x2881f7++;
_0x1159e4[_0x255753]=!0x0;
var _0x532ab5=function(){
_0x1159e4[_0x255753]&&(_0x59c0b7['requestAnimationFrame'](_0x532ab5,_0x46029c),_0x3b29d5());

};
_0x59c0b7['requestAnimationFrame'](_0x532ab5,_0x46029c);
return _0x255753;

};
_0x59c0b7['ig']['clearAnimation']=function(_0x2f41a6){
delete _0x1159e4[_0x2f41a6];

};

}else _0x59c0b7['ig']['setAnimation']=function(_0x31df9f){
return _0x59c0b7['setInterval'](_0x31df9f,0x3e8/0x3c);

},_0x59c0b7['ig']['clearAnimation']=function(_0x5aa60f){
_0x59c0b7['clearInterval'](_0x5aa60f);

};
var _0x2ef764=!0x1,_0x56cb9a=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x39f08e=0x0;
_0x59c0b7['ig']['Class']=function(){

};
var _0x583d70=function(_0x32506f){
var _0x464c46=this['prototype'],_0x3e180b={

},_0xb71919;
for(_0xb71919 in _0x32506f)'function'==typeof _0x32506f[_0xb71919]&&'function'==typeof _0x464c46[_0xb71919]&&_0x56cb9a['test'](_0x32506f[_0xb71919])?(_0x3e180b[_0xb71919]=_0x464c46[_0xb71919],_0x464c46[_0xb71919]=function(_0x10aa9c,_0xc66255){
return function(){
var _0x5414c7=this['parent'];
this['parent']=_0x3e180b[_0x10aa9c];
var _0x504525=_0xc66255['apply'](this,arguments);
this['parent']=_0x5414c7;
return _0x504525;

};

}(_0xb71919,_0x32506f[_0xb71919])):_0x464c46[_0xb71919]=_0x32506f[_0xb71919];

};
_0x59c0b7['ig']['Class']['extend']=function(_0x4a2c29){
function _0x3e3b08(){
if(!_0x2ef764){
if(this['staticInstantiate']){
var _0x5200bc=this['staticInstantiate']['apply'](this,arguments);
if(_0x5200bc)return _0x5200bc;

}for(var _0x16de8c in this)'object'==typeof this[_0x16de8c]&&(this[_0x16de8c]=ig['copy'](this[_0x16de8c]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0xedb6b4=this['prototype'];
_0x2ef764=!0x0;
var _0x51b56b=new this();
_0x2ef764=!0x1;
for(var _0x4b8e4f in _0x4a2c29)_0x51b56b[_0x4b8e4f]='function'==typeof _0x4a2c29[_0x4b8e4f]&&'function'==typeof _0xedb6b4[_0x4b8e4f]&&_0x56cb9a['test'](_0x4a2c29[_0x4b8e4f])?function(_0x5144c2,_0xbf1112){
return function(){
var _0x6ffd9=this['parent'];
this['parent']=_0xedb6b4[_0x5144c2];
var _0x36cebb=_0xbf1112['apply'](this,arguments);
this['parent']=_0x6ffd9;
return _0x36cebb;

};

}(_0x4b8e4f,_0x4a2c29[_0x4b8e4f]):_0x4a2c29[_0x4b8e4f];
_0x3e3b08['prototype']=_0x51b56b;
_0x3e3b08['prototype']['constructor']=_0x3e3b08;
_0x3e3b08['extend']=_0x59c0b7['ig']['Class']['extend'];
_0x3e3b08['inject']=_0x583d70;
_0x3e3b08['classId']=_0x51b56b['classId']=++_0x39f08e;
return _0x3e3b08;

};
_0x59c0b7['ImpactMixin']&&ig['merge'](ig,_0x59c0b7['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x541e7a){
return ig['Image']['cache'][_0x541e7a]||null;

},'init':function(_0x59e7bf){
this['path']=_0x59e7bf;
this['load']();

},'load':function(_0xa9992){
this['loaded']?_0xa9992&&_0xa9992(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0xa9992||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1;
this['data']=new Image();
this['data']['onload']=this['onload']['bind'](this);
this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'];
this['height']=this['data']['height'];
this['loaded']=!0x0;
0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']);
this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0;
this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x166028){
var _0x422d5c=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x39a72b=this['width']*_0x166028,_0x5b294d=this['height']*_0x166028,_0xed170c=ig['$new']('canvas');
_0xed170c['width']=_0x39a72b;
_0xed170c['height']=_0x5b294d;
for(var _0xcbc681=_0xed170c['getContext']('2d'),_0x2bc736=_0xcbc681['getImageData'](0x0,0x0,_0x39a72b,_0x5b294d),_0x28b4d8=0x0;
_0x28b4d8<_0x5b294d;
_0x28b4d8++)for(var _0x31ac1f=0x0;
_0x31ac1f<_0x39a72b;
_0x31ac1f++){
var _0x392a3d=0x4*(Math['floor'](_0x28b4d8/_0x166028)*this['width']+Math['floor'](_0x31ac1f/_0x166028)),_0x159c91=0x4*(_0x28b4d8*_0x39a72b+_0x31ac1f);
_0x2bc736['data'][_0x159c91]=_0x422d5c['data'][_0x392a3d];
_0x2bc736['data'][_0x159c91+0x1]=_0x422d5c['data'][_0x392a3d+0x1];
_0x2bc736['data'][_0x159c91+0x2]=_0x422d5c['data'][_0x392a3d+0x2];
_0x2bc736['data'][_0x159c91+0x3]=_0x422d5c['data'][_0x392a3d+0x3];

}_0xcbc681['putImageData'](_0x2bc736,0x0,0x0);
this['data']=_0xed170c;

},'draw':function(_0x5d7916,_0x26f578,_0x3a6aa3,_0xc893fb,_0x3a97f8,_0x3f5340){
if(this['loaded']){
var _0x26d646=ig['system']['scale'];
_0x3a97f8=(_0x3a97f8?_0x3a97f8:this['width'])*_0x26d646;
_0x3f5340=(_0x3f5340?_0x3f5340:this['height'])*_0x26d646;
ig['system']['context']['drawImage'](this['data'],_0x3a6aa3?_0x3a6aa3*_0x26d646:0x0,_0xc893fb?_0xc893fb*_0x26d646:0x0,_0x3a97f8,_0x3f5340,ig['system']['getDrawPos'](_0x5d7916),ig['system']['getDrawPos'](_0x26f578),_0x3a97f8,_0x3f5340);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x1ccdbf,_0x2afb63,_0x3cb105,_0x558281,_0x1e7d15,_0x4cd38a,_0xbe1f59){
_0x1e7d15=_0x1e7d15?_0x1e7d15:_0x558281;
if(this['loaded']&&!(_0x558281>this['width']||_0x1e7d15>this['height'])){
var _0x231d49=ig['system']['scale'],_0x786488=Math['floor'](_0x558281*_0x231d49),_0xd8e94=Math['floor'](_0x1e7d15*_0x231d49),_0x5d8c8e=_0x4cd38a?-0x1:0x1,_0x56ca3b=_0xbe1f59?-0x1:0x1;
if(_0x4cd38a||_0xbe1f59)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x5d8c8e,_0x56ca3b);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x3cb105*_0x558281)%this['width']*_0x231d49,Math['floor'](_0x3cb105*_0x558281/this['width'])*_0x1e7d15*_0x231d49,_0x786488,_0xd8e94,ig['system']['getDrawPos'](_0x1ccdbf)*_0x5d8c8e-(_0x4cd38a?_0x786488:0x0),ig['system']['getDrawPos'](_0x2afb63)*_0x56ca3b-(_0xbe1f59?_0xd8e94:0x0),_0x786488,_0xd8e94);
(_0x4cd38a||_0xbe1f59)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x421c03 in ig['Image']['cache'])ig['Image']['cache'][_0x421c03]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x33f1a8){
this['_loadMetrics'](this['data']);
this['parent'](_0x33f1a8);

},'widthForString':function(_0x3c3919){
if(-0x1!==_0x3c3919['indexOf']('\x0a')){
_0x3c3919=_0x3c3919['split']('\x0a');
for(var _0x2487f3=0x0,_0x5af0bf=0x0;
_0x5af0bf<_0x3c3919['length'];
_0x5af0bf++)_0x2487f3=Math['max'](_0x2487f3,this['_widthForLine'](_0x3c3919[_0x5af0bf]));
return _0x2487f3;

}return this['_widthForLine'](_0x3c3919);

},'_widthForLine':function(_0x5dc248){
for(var _0x421fbc=0x0,_0xcf0352=0x0;
_0xcf0352<_0x5dc248['length'];
_0xcf0352++)_0x421fbc+=this['widthMap'][_0x5dc248['charCodeAt'](_0xcf0352)-this['firstChar']]+this['letterSpacing'];
return _0x421fbc;

},'heightForString':function(_0x4267d2){
return _0x4267d2['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x188ae8,_0x1e0911,_0x466675,_0x174a79){
'string'!=typeof _0x188ae8&&(_0x188ae8=_0x188ae8['toString']());
if(-0x1!==_0x188ae8['indexOf']('\x0a')){
_0x188ae8=_0x188ae8['split']('\x0a');
for(var _0x3ff589=this['height']+this['lineSpacing'],_0x21074e=0x0;
_0x21074e<_0x188ae8['length'];
_0x21074e++)this['draw'](_0x188ae8[_0x21074e],_0x1e0911,_0x466675+_0x21074e*_0x3ff589,_0x174a79);

}else{
if(_0x174a79==ig['Font']['ALIGN']['RIGHT']||_0x174a79==ig['Font']['ALIGN']['CENTER'])_0x21074e=this['_widthForLine'](_0x188ae8),_0x1e0911-=_0x174a79==ig['Font']['ALIGN']['CENTER']?_0x21074e/0x2:_0x21074e;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x21074e=0x0;
_0x21074e<_0x188ae8['length'];
_0x21074e++)_0x174a79=_0x188ae8['charCodeAt'](_0x21074e),_0x1e0911+=this['_drawChar'](_0x174a79-this['firstChar'],_0x1e0911,_0x466675);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x188ae8['length'];

}
},'_drawChar':function(_0xebca74,_0x1819da,_0x1e24a5){
if(!this['loaded']||0x0>_0xebca74||_0xebca74>=this['indices']['length'])return 0x0;
var _0x2434ca=ig['system']['scale'],_0x30eb8e=this['widthMap'][_0xebca74]*_0x2434ca,_0x40955c=(this['height']-0x2)*_0x2434ca;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0xebca74]*_0x2434ca,0x0,_0x30eb8e,_0x40955c,ig['system']['getDrawPos'](_0x1819da),ig['system']['getDrawPos'](_0x1e24a5),_0x30eb8e,_0x40955c);
return this['widthMap'][_0xebca74]+this['letterSpacing'];

},'_loadMetrics':function(_0x55a85b){
this['height']=_0x55a85b['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x12156a=ig['getImagePixels'](_0x55a85b,0x0,_0x55a85b['height']-0x1,_0x55a85b['width'],0x1),_0x3cf412=0x0,_0x367cd4=0x0,_0xa1698c=0x0;
_0xa1698c<_0x55a85b['width'];
_0xa1698c++){
var _0x5e10d3=0x4*_0xa1698c+0x3;
0x7f<_0x12156a['data'][_0x5e10d3]?_0x367cd4++:0x80>_0x12156a['data'][_0x5e10d3]&&_0x367cd4&&(this['widthMap']['push'](_0x367cd4),this['indices']['push'](_0xa1698c-_0x367cd4),_0x3cf412++,_0x367cd4=0x0);

}this['widthMap']['push'](_0x367cd4);
this['indices']['push'](_0xa1698c-_0x367cd4);

}
});
ig['Font']['ALIGN']={
'LEFT':0x0,'RIGHT':0x1,'CENTER':0x2
};

});
ig['baked']=!0x0;
ig['module']('impact.sound')['defines'](function(){
ig['SoundManager']=ig['Class']['extend']({
'clips':{

},'volume':0x1,'format':null,'init':function(){
if(!ig['Sound']['enabled']||!window['Audio'])ig['Sound']['enabled']=!0x1;
else{
for(var _0x15472a=new Audio(),_0x1ed982=0x0;
_0x1ed982<ig['Sound']['use']['length'];
_0x1ed982++){
var _0x23f954=ig['Sound']['use'][_0x1ed982];
if(_0x15472a['canPlayType'](_0x23f954['mime'])){
this['format']=_0x23f954;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x20ae3f,_0x156dec,_0xa03f09){
var _0x230f28=ig['prefix']+_0x20ae3f['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x20ae3f]){
if(_0x156dec&&this['clips'][_0x20ae3f]['length']<ig['Sound']['channels'])for(_0x156dec=this['clips'][_0x20ae3f]['length'];
_0x156dec<ig['Sound']['channels'];
_0x156dec++){
var _0x8340e2=new Audio(_0x230f28);
_0x8340e2['load']();
this['clips'][_0x20ae3f]['push'](_0x8340e2);

}return this['clips'][_0x20ae3f][0x0];

}var _0x60ea41=new Audio(_0x230f28);
_0xa03f09&&(_0x60ea41['addEventListener']('canplaythrough',function _0xc12075(_0x41a3e7){
_0x60ea41['removeEventListener']('canplaythrough',_0xc12075,!0x1);
_0xa03f09(_0x20ae3f,!0x0,_0x41a3e7);

},!0x1),_0x60ea41['addEventListener']('error',function(_0x38316d){
_0xa03f09(_0x20ae3f,!0x1,_0x38316d);

},!0x1));
_0x60ea41['preload']='auto';
_0x60ea41['load']();
this['clips'][_0x20ae3f]=[_0x60ea41];
if(_0x156dec)for(_0x156dec=0x1;
_0x156dec<ig['Sound']['channels'];
_0x156dec++)_0x8340e2=new Audio(_0x230f28),_0x8340e2['load'](),this['clips'][_0x20ae3f]['push'](_0x8340e2);
return _0x60ea41;

},'get':function(_0x4f28b2){
_0x4f28b2=this['clips'][_0x4f28b2];
for(var _0x170c4a=0x0,_0x56e248;
_0x56e248=_0x4f28b2[_0x170c4a++];
)if(_0x56e248['paused']||_0x56e248['ended'])return _0x56e248['ended']&&(_0x56e248['currentTime']=0x0),_0x56e248;
_0x4f28b2[0x0]['pause']();
_0x4f28b2[0x0]['currentTime']=0x0;
return _0x4f28b2[0x0];

}
});
ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this);
Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x2871e4,_0x4ca859){
if(ig['Sound']['enabled']){
var _0x27af70=ig['soundManager']['load'](_0x2871e4 instanceof ig['Sound']?_0x2871e4['path']:_0x2871e4,!0x1);
_0x27af70['loop']=this['_loop'];
_0x27af70['volume']=this['_volume'];
_0x27af70['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x27af70);
_0x4ca859&&(this['namedTracks'][_0x4ca859]=_0x27af70);
this['currentTrack']||(this['currentTrack']=_0x27af70);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x4f295d){
if(_0x4f295d&&this['namedTracks'][_0x4f295d])_0x4f295d=this['namedTracks'][_0x4f295d],_0x4f295d!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x4f295d);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x529e96){
this['_loop']=_0x529e96;
for(var _0x346004 in this['tracks'])this['tracks'][_0x346004]['loop']=_0x529e96;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x313234){
this['_volume']=_0x313234['limit'](0x0,0x1);
for(var _0x11a312 in this['tracks'])this['tracks'][_0x11a312]['volume']=this['_volume'];

},'fadeOut':function(_0x41f628){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x41f628),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x2a6f60=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x2a6f60?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x2a6f60;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x5d446d,_0x478939){
this['path']=_0x5d446d;
this['multiChannel']=!0x1!==_0x478939;
this['load']();

},'load':function(_0x1774ae){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x1774ae):ig['addResource'](this):_0x1774ae&&_0x1774ae(this['path'],!0x0);

},'play':function(){
ig['Sound']['enabled']&&(this['currentClip']=ig['soundManager']['get'](this['path']),this['currentClip']['volume']=ig['soundManager']['volume']*this['volume'],this['currentClip']['play']());

},'stop':function(){
this['currentClip']&&(this['currentClip']['pause'](),this['currentClip']['currentTime']=0x0);

}
});
ig['Sound']['FORMAT']={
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
};
ig['Sound']['use']=[ig['Sound']['FORMAT']['OGG'],ig['Sound']['FORMAT']['MP3']];
ig['Sound']['channels']=0x4;
ig['Sound']['enabled']=!0x0;

});
ig['baked']=!0x0;
ig['module']('impact.loader')['requires']('impact.image','impact.font','impact.sound')['defines'](function(){
ig['Loader']=ig['Class']['extend']({
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x34f644,_0x5d11e0){
this['gameClass']=_0x34f644;
this['resources']=_0x5d11e0;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0xc8f4da=0x0;
_0xc8f4da<this['resources']['length'];
_0xc8f4da++)this['_unloaded']['push'](this['resources'][_0xc8f4da]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x199702=0x0;
_0x199702<this['resources']['length'];
_0x199702++)this['loadResource'](this['resources'][_0x199702]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x1bc61f){
_0x1bc61f['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x350e5a,_0x413306){
if(_0x413306)this['_unloaded']['erase'](_0x350e5a);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x350e5a;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x27311e){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x27311e||0x0;

},'set':function(_0x22b374){
this['target']=_0x22b374||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x310bb4=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x310bb4;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
});
ig['Timer']['_last']=0x0;
ig['Timer']['time']=Number['MIN_VALUE'];
ig['Timer']['timeScale']=0x1;
ig['Timer']['maxStep']=0.05;
ig['Timer']['step']=function(){
var _0x28a112=Date['now']();
ig['Timer']['time']+=Math['min']((_0x28a112-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x28a112;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x5c16a4,_0x4fbd95,_0x280a6b,_0x46135f,_0x208f49){
this['fps']=_0x4fbd95;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x5c16a4);
this['resize'](_0x280a6b,_0x46135f,_0x208f49);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x5d99a9,_0x46634c,_0x16b6b9){
this['width']=_0x5d99a9;
this['height']=_0x46634c;
this['scale']=_0x16b6b9||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x4b4d1f){
this['running']?this['newGameClass']=_0x4b4d1f:this['setGameNow'](_0x4b4d1f);

},'setGameNow':function(_0x5b07f3){
ig['game']=new _0x5b07f3();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x164577){
if('function'==typeof _0x164577['run'])this['delegate']=_0x164577,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x4a1933){
this['context']['fillStyle']=_0x4a1933;
this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step']();
this['tick']=this['clock']['tick']();
this['delegate']['run']();
ig['input']['clearPressed']();
this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
});
ig['System']['DRAW']={
'AUTHENTIC':function(_0x16f030){
return Math['round'](_0x16f030)*this['scale'];

},'SMOOTH':function(_0x1b8e9c){
return Math['round'](_0x1b8e9c*this['scale']);

},'SUBPIXEL':function(_0x1a8d0a){
return _0x1a8d0a*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x413b81,_0x3ee100){
ig['setVendorAttribute'](_0x3ee100,'imageSmoothingEnabled',!0x1);
_0x413b81['style']['imageRendering']='-moz-crisp-edges';
_0x413b81['style']['imageRendering']='-o-crisp-edges';
_0x413b81['style']['imageRendering']='-webkit-optimize-contrast';
_0x413b81['style']['imageRendering']='crisp-edges';
_0x413b81['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x276af4,_0x331686){
ig['setVendorAttribute'](_0x331686,'imageSmoothingEnabled',!0x0);
_0x276af4['style']['imageRendering']='';
_0x276af4['style']['msInterpolationMode']='';

}
};
ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH'];

});
ig['baked']=!0x0;
ig['module']('impact.input')['defines'](function(){
ig['KEY']={
'MOUSE1':-0x1,'MOUSE2':-0x3,'MWHEEL_UP':-0x4,'MWHEEL_DOWN':-0x5,'BACKSPACE':0x8,'TAB':0x9,'ENTER':0xd,'PAUSE':0x13,'CAPS':0x14,'ESC':0x1b,'SPACE':0x20,'PAGE_UP':0x21,'PAGE_DOWN':0x22,'END':0x23,'HOME':0x24,'LEFT_ARROW':0x25,'UP_ARROW':0x26,'RIGHT_ARROW':0x27,'DOWN_ARROW':0x28,'INSERT':0x2d,'DELETE':0x2e,'_0':0x30,'_1':0x31,'_2':0x32,'_3':0x33,'_4':0x34,'_5':0x35,'_6':0x36,'_7':0x37,'_8':0x38,'_9':0x39,'A':0x41,'B':0x42,'C':0x43,'D':0x44,'E':0x45,'F':0x46,'G':0x47,'H':0x48,'I':0x49,'J':0x4a,'K':0x4b,'L':0x4c,'M':0x4d,'N':0x4e,'O':0x4f,'P':0x50,'Q':0x51,'R':0x52,'S':0x53,'T':0x54,'U':0x55,'V':0x56,'W':0x57,'X':0x58,'Y':0x59,'Z':0x5a,'NUMPAD_0':0x60,'NUMPAD_1':0x61,'NUMPAD_2':0x62,'NUMPAD_3':0x63,'NUMPAD_4':0x64,'NUMPAD_5':0x65,'NUMPAD_6':0x66,'NUMPAD_7':0x67,'NUMPAD_8':0x68,'NUMPAD_9':0x69,'MULTIPLY':0x6a,'ADD':0x6b,'SUBSTRACT':0x6d,'DECIMAL':0x6e,'DIVIDE':0x6f,'F1':0x70,'F2':0x71,'F3':0x72,'F4':0x73,'F5':0x74,'F6':0x75,'F7':0x76,'F8':0x77,'F9':0x78,'F10':0x79,'F11':0x7a,'F12':0x7b,'SHIFT':0x10,'CTRL':0x11,'ALT':0x12,'PLUS':0xbb,'COMMA':0xbc,'MINUS':0xbd,'PERIOD':0xbe
};
ig['Input']=ig['Class']['extend']({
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
var _0x4cf91c=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x4cf91c,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x4cf91c,!0x1);
ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1);
ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none');

}
},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1);

},'mousewheel':function(_0x491ab1){
var _0x43dd57=this['bindings'][0x0<(_0x491ab1['wheelDelta']?_0x491ab1['wheelDelta']:-0x1*_0x491ab1['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x43dd57&&(this['actions'][_0x43dd57]=!0x0,this['presses'][_0x43dd57]=!0x0,this['delayedKeyup'][_0x43dd57]=!0x0,_0x491ab1['stopPropagation'](),_0x491ab1['preventDefault']());

},'mousemove':function(_0x51ba61){
var _0xcc9901=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xcc9901=ig['system']['scale']*(_0xcc9901/ ig['system']['realWidth']),_0x198e14={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x198e14=ig['system']['canvas']['getBoundingClientRect']());
_0x51ba61=_0x51ba61['touches']?_0x51ba61['touches'][0x0]:_0x51ba61;
this['mouse']['x']=(_0x51ba61['clientX']-_0x198e14['left'])/_0xcc9901;
this['mouse']['y']=(_0x51ba61['clientY']-_0x198e14['top'])/_0xcc9901;

},'contextmenu':function(_0x254369){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x254369['stopPropagation'](),_0x254369['preventDefault']());

},'keydown':function(_0x17f083){
var _0x22097c=_0x17f083['target']['tagName'];
if(!('INPUT'==_0x22097c||'TEXTAREA'==_0x22097c))if(_0x22097c='keydown'==_0x17f083['type']?_0x17f083['keyCode']:0x2==_0x17f083['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x17f083['type']||'mousedown'==_0x17f083['type'])&&this['mousemove'](_0x17f083),_0x22097c=this['bindings'][_0x22097c])this['actions'][_0x22097c]=!0x0,this['locks'][_0x22097c]||(this['presses'][_0x22097c]=!0x0,this['locks'][_0x22097c]=!0x0),_0x17f083['stopPropagation'](),_0x17f083['preventDefault']();

},'keyup':function(_0x42e84b){
var _0x12e22a=_0x42e84b['target']['tagName'];
if(!('INPUT'==_0x12e22a||'TEXTAREA'==_0x12e22a))if(_0x12e22a=this['bindings']['keyup'==_0x42e84b['type']?_0x42e84b['keyCode']:0x2==_0x42e84b['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x12e22a]=!0x0,_0x42e84b['stopPropagation'](),_0x42e84b['preventDefault']();

},'devicemotion':function(_0x458b78){
this['accel']=_0x458b78['accelerationIncludingGravity'];

},'bind':function(_0x5995d3,_0x5483b0){
0x0>_0x5995d3?this['initMouse']():0x0<_0x5995d3&&this['initKeyboard']();
this['bindings'][_0x5995d3]=_0x5483b0;

},'bindTouch':function(_0xb7902,_0x3ff52a){
var _0x45ff5f=ig['$'](_0xb7902),_0x57cf63=this;
_0x45ff5f['addEventListener']('touchstart',function(_0x34c73a){
_0x57cf63['touchStart'](_0x34c73a,_0x3ff52a);

},!0x1);
_0x45ff5f['addEventListener']('touchend',function(_0x1e90fc){
_0x57cf63['touchEnd'](_0x1e90fc,_0x3ff52a);

},!0x1);
_0x45ff5f['addEventListener']('MSPointerDown',function(_0x4a2790){
_0x57cf63['touchStart'](_0x4a2790,_0x3ff52a);

},!0x1);
_0x45ff5f['addEventListener']('MSPointerUp',function(_0x25faaf){
_0x57cf63['touchEnd'](_0x25faaf,_0x3ff52a);

},!0x1);

},'unbind':function(_0x45dc46){
this['delayedKeyup'][this['bindings'][_0x45dc46]]=!0x0;
this['bindings'][_0x45dc46]=null;

},'unbindAll':function(){
this['bindings']={

};
this['actions']={

};
this['presses']={

};
this['locks']={

};
this['delayedKeyup']={

};

},'state':function(_0x4b44ec){
return this['actions'][_0x4b44ec];

},'pressed':function(_0x1ebf07){
return this['presses'][_0x1ebf07];

},'released':function(_0x202562){
return!!this['delayedKeyup'][_0x202562];

},'clearPressed':function(){
for(var _0xb0ed8d in this['delayedKeyup'])this['actions'][_0xb0ed8d]=!0x1,this['locks'][_0xb0ed8d]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x3ee711,_0x15717d){
this['actions'][_0x15717d]=!0x0;
this['presses'][_0x15717d]=!0x0;
_0x3ee711['stopPropagation']();
_0x3ee711['preventDefault']();
return!0x1;

},'touchEnd':function(_0x1432f9,_0x5d2f17){
this['delayedKeyup'][_0x5d2f17]=!0x0;
_0x1432f9['stopPropagation']();
_0x1432f9['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0xf05db1,_0x218fdc,_0x5209b4,_0x5e16f0,_0x5db6a2,_0x5562c6,_0x540483){
ig['system']=new ig['System'](_0xf05db1,_0x5209b4,_0x5e16f0,_0x5db6a2,_0x5562c6||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
ig['loader']=new(_0x540483||ig['Loader'])(_0x218fdc,ig['resources']);
ig['loader']['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x3a8339,_0x1a8fb2,_0x156101){
this['width']=_0x1a8fb2;
this['height']=_0x156101;
this['image']=new ig['Image'](_0x3a8339);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x5517c2,_0x5e00a2,_0x2158a0,_0x3fb8db){
this['sheet']=_0x5517c2;
this['pivot']={
'x':_0x5517c2['width']/0x2,'y':_0x5517c2['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x5e00a2;
this['sequence']=_0x2158a0;
this['stop']=!!_0x3fb8db;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x2f3477){
this['timer']['set'](this['frameTime']*-_0x2f3477-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x115aa0=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x115aa0/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x115aa0%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x4a739b,_0x180cea){
var _0x351dec=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x4a739b>ig['system']['width']||_0x180cea>ig['system']['height']||(0x0>_0x4a739b+_0x351dec||0x0>_0x180cea+_0x351dec)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x4a739b,_0x180cea,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x4a739b+this['pivot']['x']),ig['system']['getDrawPos'](_0x180cea+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

}
});

});
ig['baked']=!0x0;
ig['module']('impact.entity')['requires']('impact.animation','impact.impact')['defines'](function(){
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
},'init':function(_0xe80257,_0x58975b,_0x5d429d){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0xe80257;
this['pos']['y']=this['last']['y']=_0x58975b;
ig['merge'](this,_0x5d429d);

},'reset':function(_0x29feeb,_0x2739e2,_0x42acef){
var _0x3a88ae=this['constructor']['prototype'];
this['pos']['x']=_0x29feeb;
this['pos']['y']=_0x2739e2;
this['last']['x']=_0x29feeb;
this['last']['y']=_0x2739e2;
this['vel']['x']=_0x3a88ae['vel']['x'];
this['vel']['y']=_0x3a88ae['vel']['y'];
this['accel']['x']=_0x3a88ae['accel']['x'];
this['accel']['y']=_0x3a88ae['accel']['y'];
this['health']=_0x3a88ae['health'];
this['_killed']=_0x3a88ae['_killed'];
this['standing']=_0x3a88ae['standing'];
this['type']=_0x3a88ae['type'];
this['checkAgainst']=_0x3a88ae['checkAgainst'];
this['collides']=_0x3a88ae['collides'];
ig['merge'](this,_0x42acef);

},'addAnim':function(_0x267085,_0x1fcff7,_0x31a600,_0x22d528){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x267085+'\x20to.';
_0x1fcff7=new ig['Animation'](this['animSheet'],_0x1fcff7,_0x31a600,_0x22d528);
this['anims'][_0x267085]=_0x1fcff7;
this['currentAnim']||(this['currentAnim']=_0x1fcff7);
return _0x1fcff7;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x259da6=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x259da6);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x5aaff3,_0x3035c9,_0x2d5ff9,_0x35a51c){
return _0x3035c9?(_0x5aaff3+_0x3035c9*ig['system']['tick'])['limit'](-_0x35a51c,_0x35a51c):_0x2d5ff9?(_0x3035c9=_0x2d5ff9*ig['system']['tick'],0x0<_0x5aaff3-_0x3035c9?_0x5aaff3-_0x3035c9:0x0>_0x5aaff3+_0x3035c9?_0x5aaff3+_0x3035c9:0x0):_0x5aaff3['limit'](-_0x35a51c,_0x35a51c);

},'handleMovementTrace':function(_0x2f868b){
this['standing']=!0x1;
_0x2f868b['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x2f868b['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x2f868b['collision']['slope']){
var _0x28694f=_0x2f868b['collision']['slope'];
if(0x0<this['bounciness']){
var _0x293013=this['vel']['x']*_0x28694f['nx']+this['vel']['y']*_0x28694f['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x28694f['nx']*_0x293013)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x28694f['ny']*_0x293013)*this['bounciness'];

}else _0x293013=(this['vel']['x']*_0x28694f['x']+this['vel']['y']*_0x28694f['y'])/(_0x28694f['x']*_0x28694f['x']+_0x28694f['y']*_0x28694f['y']),this['vel']['x']=_0x28694f['x']*_0x293013,this['vel']['y']=_0x28694f['y']*_0x293013,_0x28694f=Math['atan2'](_0x28694f['x'],_0x28694f['y']),_0x28694f>this['slopeStanding']['min']&&_0x28694f<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x2f868b['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0xbe1e78){
this['health']-=_0xbe1e78;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x551ba1){
return!(this['pos']['x']>=_0x551ba1['pos']['x']+_0x551ba1['size']['x']||this['pos']['x']+this['size']['x']<=_0x551ba1['pos']['x']||this['pos']['y']>=_0x551ba1['pos']['y']+_0x551ba1['size']['y']||this['pos']['y']+this['size']['y']<=_0x551ba1['pos']['y']);

},'distanceTo':function(_0x3554aa){
var _0x4944ef=this['pos']['x']+this['size']['x']/0x2-(_0x3554aa['pos']['x']+_0x3554aa['size']['x']/0x2);
_0x3554aa=this['pos']['y']+this['size']['y']/0x2-(_0x3554aa['pos']['y']+_0x3554aa['size']['y']/0x2);
return Math['sqrt'](_0x4944ef*_0x4944ef+_0x3554aa*_0x3554aa);

},'angleTo':function(_0x4ffaf8){
return Math['atan2'](_0x4ffaf8['pos']['y']+_0x4ffaf8['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x4ffaf8['pos']['x']+_0x4ffaf8['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
});
ig['Entity']['_lastId']=0x0;
ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
};
ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
};
ig['Entity']['checkPair']=function(_0x1f81b7,_0x3f07ca){
_0x1f81b7['checkAgainst']&_0x3f07ca['type']&&_0x1f81b7['check'](_0x3f07ca);
_0x3f07ca['checkAgainst']&_0x1f81b7['type']&&_0x3f07ca['check'](_0x1f81b7);
_0x1f81b7['collides']&&_0x3f07ca['collides']&&_0x1f81b7['collides']+_0x3f07ca['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x1f81b7,_0x3f07ca);

};
ig['Entity']['solveCollision']=function(_0xea691,_0x56ad9b){
var _0x4a8f9e=null;
if(_0xea691['collides']==ig['Entity']['COLLIDES']['LITE']||_0x56ad9b['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4a8f9e=_0xea691;
else if(_0x56ad9b['collides']==ig['Entity']['COLLIDES']['LITE']||_0xea691['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4a8f9e=_0x56ad9b;
_0xea691['last']['x']+_0xea691['size']['x']>_0x56ad9b['last']['x']&&_0xea691['last']['x']<_0x56ad9b['last']['x']+_0x56ad9b['size']['x']?(_0xea691['last']['y']<_0x56ad9b['last']['y']?ig['Entity']['seperateOnYAxis'](_0xea691,_0x56ad9b,_0x4a8f9e):ig['Entity']['seperateOnYAxis'](_0x56ad9b,_0xea691,_0x4a8f9e),_0xea691['collideWith'](_0x56ad9b,'y'),_0x56ad9b['collideWith'](_0xea691,'y')):_0xea691['last']['y']+_0xea691['size']['y']>_0x56ad9b['last']['y']&&_0xea691['last']['y']<_0x56ad9b['last']['y']+_0x56ad9b['size']['y']&&(_0xea691['last']['x']<_0x56ad9b['last']['x']?ig['Entity']['seperateOnXAxis'](_0xea691,_0x56ad9b,_0x4a8f9e):ig['Entity']['seperateOnXAxis'](_0x56ad9b,_0xea691,_0x4a8f9e),_0xea691['collideWith'](_0x56ad9b,'x'),_0x56ad9b['collideWith'](_0xea691,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x422306,_0x32fd0c,_0xce035f){
var _0x62ad2c=_0x422306['pos']['x']+_0x422306['size']['x']-_0x32fd0c['pos']['x'];
_0xce035f?(_0xce035f['vel']['x']=-_0xce035f['vel']['x']*_0xce035f['bounciness']+(_0x422306===_0xce035f?_0x32fd0c:_0x422306)['vel']['x'],_0x32fd0c=ig['game']['collisionMap']['trace'](_0xce035f['pos']['x'],_0xce035f['pos']['y'],_0xce035f==_0x422306?-_0x62ad2c:_0x62ad2c,0x0,_0xce035f['size']['x'],_0xce035f['size']['y']),_0xce035f['pos']['x']=_0x32fd0c['pos']['x']):(_0xce035f=(_0x422306['vel']['x']-_0x32fd0c['vel']['x'])/0x2,_0x422306['vel']['x']=-_0xce035f,_0x32fd0c['vel']['x']=_0xce035f,_0xce035f=ig['game']['collisionMap']['trace'](_0x422306['pos']['x'],_0x422306['pos']['y'],-_0x62ad2c/0x2,0x0,_0x422306['size']['x'],_0x422306['size']['y']),_0x422306['pos']['x']=Math['floor'](_0xce035f['pos']['x']),_0x422306=ig['game']['collisionMap']['trace'](_0x32fd0c['pos']['x'],_0x32fd0c['pos']['y'],_0x62ad2c/0x2,0x0,_0x32fd0c['size']['x'],_0x32fd0c['size']['y']),_0x32fd0c['pos']['x']=Math['ceil'](_0x422306['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x59a227,_0x5a8d3f,_0x68e4d1){
var _0x5e44e2=_0x59a227['pos']['y']+_0x59a227['size']['y']-_0x5a8d3f['pos']['y'];
if(_0x68e4d1){
_0x5a8d3f=_0x59a227===_0x68e4d1?_0x5a8d3f:_0x59a227;
_0x68e4d1['vel']['y']=-_0x68e4d1['vel']['y']*_0x68e4d1['bounciness']+_0x5a8d3f['vel']['y'];
var _0x2d6445=0x0;
_0x68e4d1==_0x59a227&&Math['abs'](_0x68e4d1['vel']['y']-_0x5a8d3f['vel']['y'])<_0x68e4d1['minBounceVelocity']&&(_0x68e4d1['standing']=!0x0,_0x2d6445=_0x5a8d3f['vel']['x']*ig['system']['tick']);
_0x59a227=ig['game']['collisionMap']['trace'](_0x68e4d1['pos']['x'],_0x68e4d1['pos']['y'],_0x2d6445,_0x68e4d1==_0x59a227?-_0x5e44e2:_0x5e44e2,_0x68e4d1['size']['x'],_0x68e4d1['size']['y']);
_0x68e4d1['pos']['y']=_0x59a227['pos']['y'];
_0x68e4d1['pos']['x']=_0x59a227['pos']['x'];

}else ig['game']['gravity']&&(_0x5a8d3f['standing']||0x0<_0x59a227['vel']['y'])?(_0x68e4d1=ig['game']['collisionMap']['trace'](_0x59a227['pos']['x'],_0x59a227['pos']['y'],0x0,-(_0x59a227['pos']['y']+_0x59a227['size']['y']-_0x5a8d3f['pos']['y']),_0x59a227['size']['x'],_0x59a227['size']['y']),_0x59a227['pos']['y']=_0x68e4d1['pos']['y'],0x0<_0x59a227['bounciness']&&_0x59a227['vel']['y']>_0x59a227['minBounceVelocity']?_0x59a227['vel']['y']*=-_0x59a227['bounciness']:(_0x59a227['standing']=!0x0,_0x59a227['vel']['y']=0x0)):(_0x68e4d1=(_0x59a227['vel']['y']-_0x5a8d3f['vel']['y'])/0x2,_0x59a227['vel']['y']=-_0x68e4d1,_0x5a8d3f['vel']['y']=_0x68e4d1,_0x2d6445=_0x5a8d3f['vel']['x']*ig['system']['tick'],_0x68e4d1=ig['game']['collisionMap']['trace'](_0x59a227['pos']['x'],_0x59a227['pos']['y'],_0x2d6445,-_0x5e44e2/0x2,_0x59a227['size']['x'],_0x59a227['size']['y']),_0x59a227['pos']['y']=_0x68e4d1['pos']['y'],_0x59a227=ig['game']['collisionMap']['trace'](_0x5a8d3f['pos']['x'],_0x5a8d3f['pos']['y'],0x0,_0x5e44e2/0x2,_0x5a8d3f['size']['x'],_0x5a8d3f['size']['y']),_0x5a8d3f['pos']['y']=_0x59a227['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x515be9,_0x539bfd){
this['tilesize']=_0x515be9;
this['data']=_0x539bfd;
this['height']=_0x539bfd['length'];
this['width']=_0x539bfd[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x747b91,_0x119f1c){
var _0x411a73=Math['floor'](_0x747b91/this['tilesize']),_0x34a1e2=Math['floor'](_0x119f1c/this['tilesize']);
return 0x0<=_0x411a73&&_0x411a73<this['width']&&0x0<=_0x34a1e2&&_0x34a1e2<this['height']?this['data'][_0x34a1e2][_0x411a73]:0x0;

},'setTile':function(_0x2c73ee,_0x422d8e,_0x59fa3e){
_0x2c73ee=Math['floor'](_0x2c73ee/this['tilesize']);
_0x422d8e=Math['floor'](_0x422d8e/this['tilesize']);
0x0<=_0x2c73ee&&_0x2c73ee<this['width']&&0x0<=_0x422d8e&&_0x422d8e<this['height']&&(this['data'][_0x422d8e][_0x2c73ee]=_0x59fa3e);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x584906,_0x261ea0,_0x467607){
this['parent'](_0x584906,_0x261ea0);
this['tiledef']=_0x467607||ig['CollisionMap']['defaultTileDef'];
for(var _0xd52a6d in this['tiledef'])_0xd52a6d|0x0>this['lastSlope']&&(this['lastSlope']=_0xd52a6d|0x0);

},'trace':function(_0x8dc869,_0x11bd5d,_0x430d36,_0x1349c5,_0x12706e,_0x43c90b){
var _0x4be63c={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x8dc869,'y':_0x11bd5d
},'tile':{
'x':0x0,'y':0x0
}
},_0x29200e=Math['ceil'](Math['max'](Math['abs'](_0x430d36),Math['abs'](_0x1349c5))/this['tilesize']);
if(0x1<_0x29200e)for(var _0x4e7cc6=_0x430d36/_0x29200e,_0x20d15e=_0x1349c5/_0x29200e,_0x11bf10=0x0;
_0x11bf10<_0x29200e&&(_0x4e7cc6||_0x20d15e)&&!(this['_traceStep'](_0x4be63c,_0x8dc869,_0x11bd5d,_0x4e7cc6,_0x20d15e,_0x12706e,_0x43c90b,_0x430d36,_0x1349c5,_0x11bf10),_0x8dc869=_0x4be63c['pos']['x'],_0x11bd5d=_0x4be63c['pos']['y'],_0x4be63c['collision']['x']&&(_0x430d36=_0x4e7cc6=0x0),_0x4be63c['collision']['y']&&(_0x1349c5=_0x20d15e=0x0),_0x4be63c['collision']['slope']);
_0x11bf10++);
else this['_traceStep'](_0x4be63c,_0x8dc869,_0x11bd5d,_0x430d36,_0x1349c5,_0x12706e,_0x43c90b,_0x430d36,_0x1349c5,0x0);
return _0x4be63c;

},'_traceStep':function(_0x549691,_0x73ea90,_0x3fe17d,_0x1a389b,_0x2cddb3,_0x1f7993,_0x2d1bec,_0xd5833,_0x367132,_0x374103){
_0x549691['pos']['x']+=_0x1a389b;
_0x549691['pos']['y']+=_0x2cddb3;
var _0x3cf1a4=0x0;
if(_0x1a389b){
var _0x140eae=0x0<_0x1a389b?_0x1f7993:0x0,_0x54660e=0x0>_0x1a389b?this['tilesize']:0x0,_0x3cf1a4=Math['max'](Math['floor'](_0x3fe17d/this['tilesize']),0x0),_0x524faa=Math['min'](Math['ceil']((_0x3fe17d+_0x2d1bec)/this['tilesize']),this['height']);
_0x1a389b=Math['floor']((_0x549691['pos']['x']+_0x140eae)/this['tilesize']);
var _0x43ccd7=Math['floor']((_0x73ea90+_0x140eae)/this['tilesize']);
if(0x0<_0x374103||_0x1a389b==_0x43ccd7||0x0>_0x43ccd7||_0x43ccd7>=this['width'])_0x43ccd7=-0x1;
if(0x0<=_0x1a389b&&_0x1a389b<this['width'])for(var _0x21df90=_0x3cf1a4;
_0x21df90<_0x524faa&&!(-0x1!=_0x43ccd7&&(_0x3cf1a4=this['data'][_0x21df90][_0x43ccd7],0x1<_0x3cf1a4&&_0x3cf1a4<=this['lastSlope']&&this['_checkTileDef'](_0x549691,_0x3cf1a4,_0x73ea90,_0x3fe17d,_0xd5833,_0x367132,_0x1f7993,_0x2d1bec,_0x43ccd7,_0x21df90)));
_0x21df90++)if(_0x3cf1a4=this['data'][_0x21df90][_0x1a389b],0x1==_0x3cf1a4||_0x3cf1a4>this['lastSlope']||0x1<_0x3cf1a4&&this['_checkTileDef'](_0x549691,_0x3cf1a4,_0x73ea90,_0x3fe17d,_0xd5833,_0x367132,_0x1f7993,_0x2d1bec,_0x1a389b,_0x21df90)){
if(0x1<_0x3cf1a4&&_0x3cf1a4<=this['lastSlope']&&_0x549691['collision']['slope'])break;
_0x549691['collision']['x']=!0x0;
_0x549691['tile']['x']=_0x3cf1a4;
_0x73ea90=_0x549691['pos']['x']=_0x1a389b*this['tilesize']-_0x140eae+_0x54660e;
_0xd5833=0x0;
break;

}
}if(_0x2cddb3){
_0x140eae=0x0<_0x2cddb3?_0x2d1bec:0x0;
_0x2cddb3=0x0>_0x2cddb3?this['tilesize']:0x0;
_0x3cf1a4=Math['max'](Math['floor'](_0x549691['pos']['x']/this['tilesize']),0x0);
_0x54660e=Math['min'](Math['ceil']((_0x549691['pos']['x']+_0x1f7993)/this['tilesize']),this['width']);
_0x21df90=Math['floor']((_0x549691['pos']['y']+_0x140eae)/this['tilesize']);
_0x524faa=Math['floor']((_0x3fe17d+_0x140eae)/this['tilesize']);
if(0x0<_0x374103||_0x21df90==_0x524faa||0x0>_0x524faa||_0x524faa>=this['height'])_0x524faa=-0x1;
if(0x0<=_0x21df90&&_0x21df90<this['height'])for(_0x1a389b=_0x3cf1a4;
_0x1a389b<_0x54660e&&!(-0x1!=_0x524faa&&(_0x3cf1a4=this['data'][_0x524faa][_0x1a389b],0x1<_0x3cf1a4&&_0x3cf1a4<=this['lastSlope']&&this['_checkTileDef'](_0x549691,_0x3cf1a4,_0x73ea90,_0x3fe17d,_0xd5833,_0x367132,_0x1f7993,_0x2d1bec,_0x1a389b,_0x524faa)));
_0x1a389b++)if(_0x3cf1a4=this['data'][_0x21df90][_0x1a389b],0x1==_0x3cf1a4||_0x3cf1a4>this['lastSlope']||0x1<_0x3cf1a4&&this['_checkTileDef'](_0x549691,_0x3cf1a4,_0x73ea90,_0x3fe17d,_0xd5833,_0x367132,_0x1f7993,_0x2d1bec,_0x1a389b,_0x21df90)){
if(0x1<_0x3cf1a4&&_0x3cf1a4<=this['lastSlope']&&_0x549691['collision']['slope'])break;
_0x549691['collision']['y']=!0x0;
_0x549691['tile']['y']=_0x3cf1a4;
_0x549691['pos']['y']=_0x21df90*this['tilesize']-_0x140eae+_0x2cddb3;
break;

}
}
},'_checkTileDef':function(_0x4d91c5,_0x238d19,_0x2c2791,_0x1b0b0a,_0x4b83c1,_0x3854a6,_0x4ea7a1,_0x4bd4ca,_0x4811b1,_0x506fd8){
var _0xc22699=this['tiledef'][_0x238d19];
if(!_0xc22699)return!0x1;
_0x238d19=(_0xc22699[0x2]-_0xc22699[0x0])*this['tilesize'];
var _0x71a9f=(_0xc22699[0x3]-_0xc22699[0x1])*this['tilesize'],_0x1b4ffa=_0xc22699[0x4];
_0x4ea7a1=_0x2c2791+_0x4b83c1+(0x0>_0x71a9f?_0x4ea7a1:0x0)-(_0x4811b1+_0xc22699[0x0])*this['tilesize'];
_0x4bd4ca=_0x1b0b0a+_0x3854a6+(0x0<_0x238d19?_0x4bd4ca:0x0)-(_0x506fd8+_0xc22699[0x1])*this['tilesize'];
if(0x0<_0x238d19*_0x4bd4ca-_0x71a9f*_0x4ea7a1){
if(0x0>_0x4b83c1*-_0x71a9f+_0x3854a6*_0x238d19)return _0x1b4ffa;
_0x4811b1=Math['sqrt'](_0x238d19*_0x238d19+_0x71a9f*_0x71a9f);
_0x506fd8=_0x71a9f/_0x4811b1;
_0x4811b1=-_0x238d19/_0x4811b1;
var _0xc1e9ff=_0x4ea7a1*_0x506fd8+_0x4bd4ca*_0x4811b1,_0xc22699=_0x506fd8*_0xc1e9ff,_0xc1e9ff=_0x4811b1*_0xc1e9ff;
if(_0xc22699*_0xc22699+_0xc1e9ff*_0xc1e9ff>=_0x4b83c1*_0x4b83c1+_0x3854a6*_0x3854a6)return _0x1b4ffa||0.5>_0x238d19*(_0x4bd4ca-_0x3854a6)-_0x71a9f*(_0x4ea7a1-_0x4b83c1);
_0x4d91c5['pos']['x']=_0x2c2791+_0x4b83c1-_0xc22699;
_0x4d91c5['pos']['y']=_0x1b0b0a+_0x3854a6-_0xc1e9ff;
_0x4d91c5['collision']['slope']={
'x':_0x238d19,'y':_0x71a9f,'nx':_0x506fd8,'ny':_0x4811b1
};
return!0x0;

}return!0x1;

}
});
var _0x410e35=0x1/0x3,_0x27829f=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x27829f,!0x0],6:[0x0,_0x27829f,0x1,_0x410e35,!0x0],7:[0x0,_0x410e35,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x27829f,0x1,0x1,0x0,!0x0],43:[_0x410e35,0x1,_0x27829f,0x0,!0x0],54:[0x0,0x1,_0x410e35,0x0,!0x0],27:[0x0,0x0,0x1,_0x410e35,!0x0],28:[0x0,_0x410e35,0x1,_0x27829f,!0x0],29:[0x0,_0x27829f,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x410e35,0x1,!0x0],44:[_0x410e35,0x0,_0x27829f,0x1,!0x0],55:[_0x27829f,0x0,0x1,0x1,!0x0],16:[0x1,_0x410e35,0x0,0x0,!0x0],17:[0x1,_0x27829f,0x0,_0x410e35,!0x0],18:[0x1,0x1,0x0,_0x27829f,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x410e35,0x1,0x0,0x0,!0x0],41:[_0x27829f,0x1,_0x410e35,0x0,!0x0],52:[0x1,0x1,_0x27829f,0x0,!0x0],38:[0x1,_0x27829f,0x0,0x1,!0x0],39:[0x1,_0x410e35,0x0,_0x27829f,!0x0],40:[0x1,0x0,0x0,_0x410e35,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x27829f,0x1,!0x0],42:[_0x27829f,0x0,_0x410e35,0x1,!0x0],53:[_0x410e35,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x141464,_0x5d57e6,_0x13a3d0,_0x448b0e){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x141464+_0x13a3d0,'y':_0x5d57e6+_0x448b0e
},'tile':{
'x':0x0,'y':0x0
}
};

}
};

});
ig['baked']=!0x0;
ig['module']('impact.background-map')['requires']('impact.map','impact.image')['defines'](function(){
ig['BackgroundMap']=ig['Map']['extend']({
'tiles':null,'scroll':{
'x':0x0,'y':0x0
},'distance':0x1,'repeat':!0x1,'tilesetName':'','foreground':!0x1,'enabled':!0x0,'preRender':!0x1,'preRenderedChunks':null,'chunkSize':0x200,'debugChunks':!0x1,'anims':{

},'init':function(_0x409157,_0xefc4c3,_0x110e11){
this['parent'](_0x409157,_0xefc4c3);
this['setTileset'](_0x110e11);

},'setTileset':function(_0x560138){
this['tilesetName']=_0x560138 instanceof ig['Image']?_0x560138['path']:_0x560138;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x39455c,_0x1ba09e){
this['scroll']['x']=_0x39455c/this['distance'];
this['scroll']['y']=_0x1ba09e/this['distance'];

},'preRenderMapToChunks':function(){
var _0x57e40a=this['width']*this['tilesize']*ig['system']['scale'],_0xbbf796=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x57e40a,_0xbbf796),this['chunkSize']);
var _0x18badc=Math['ceil'](_0x57e40a/this['chunkSize']),_0x1b7b0f=Math['ceil'](_0xbbf796/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x6459e4=0x0;
_0x6459e4<_0x1b7b0f;
_0x6459e4++){
this['preRenderedChunks'][_0x6459e4]=[];
for(var _0x556f9e=0x0;
_0x556f9e<_0x18badc;
_0x556f9e++)this['preRenderedChunks'][_0x6459e4][_0x556f9e]=this['preRenderChunk'](_0x556f9e,_0x6459e4,_0x556f9e==_0x18badc-0x1?_0x57e40a-_0x556f9e*this['chunkSize']:this['chunkSize'],_0x6459e4==_0x1b7b0f-0x1?_0xbbf796-_0x6459e4*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x596660,_0x3dfd47,_0x583139,_0x41f7c7){
var _0x8a0458=_0x583139/this['tilesize']/ ig['system']['scale']+0x1,_0x1a4e66=_0x41f7c7/this['tilesize']/ ig['system']['scale']+0x1,_0x1096cf=_0x596660*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x4f4082=_0x3dfd47*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x596660=Math['floor'](_0x596660*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x3dfd47=Math['floor'](_0x3dfd47*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x3cf24f=ig['$new']('canvas');
_0x3cf24f['width']=_0x583139;
_0x3cf24f['height']=_0x41f7c7;
_0x3cf24f['retinaResolutionEnabled']=!0x1;
_0x41f7c7=_0x3cf24f['getContext']('2d');
ig['System']['scaleMode'](_0x3cf24f,_0x41f7c7);
_0x583139=ig['system']['context'];
ig['system']['context']=_0x41f7c7;
for(_0x41f7c7=0x0;
_0x41f7c7<_0x8a0458;
_0x41f7c7++)for(var _0x5948e0=0x0;
_0x5948e0<_0x1a4e66;
_0x5948e0++)if(_0x41f7c7+_0x596660<this['width']&&_0x5948e0+_0x3dfd47<this['height']){
var _0x417948=this['data'][_0x5948e0+_0x3dfd47][_0x41f7c7+_0x596660];
_0x417948&&this['tiles']['drawTile'](_0x41f7c7*this['tilesize']-_0x1096cf,_0x5948e0*this['tilesize']-_0x4f4082,_0x417948-0x1,this['tilesize']);

}ig['system']['context']=_0x583139;
return _0x3cf24f;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x2b0fd2=ig['system']['getDrawPos'](this['scroll']['x']),_0x1432f7=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x3ff346=this['width']*this['tilesize']*ig['system']['scale'],_0x2b0fd2=(_0x2b0fd2%_0x3ff346+_0x3ff346)%_0x3ff346,_0x3ff346=this['height']*this['tilesize']*ig['system']['scale'],_0x1432f7=(_0x1432f7%_0x3ff346+_0x3ff346)%_0x3ff346;
var _0x3ff346=Math['max'](Math['floor'](_0x2b0fd2/this['chunkSize']),0x0),_0x296052=Math['max'](Math['floor'](_0x1432f7/this['chunkSize']),0x0),_0xa90895=Math['ceil']((_0x2b0fd2+ig['system']['realWidth'])/this['chunkSize']),_0x5b9dce=Math['ceil']((_0x1432f7+ig['system']['realHeight'])/this['chunkSize']),_0xb357a5=this['preRenderedChunks'][0x0]['length'],_0x493957=this['preRenderedChunks']['length'];
this['repeat']||(_0xa90895=Math['min'](_0xa90895,_0xb357a5),_0x5b9dce=Math['min'](_0x5b9dce,_0x493957));
for(var _0x1e0017=0x0;
_0x296052<_0x5b9dce;
_0x296052++){
for(var _0x11346a=0x0,_0x2f8ebf=_0x3ff346;
_0x2f8ebf<_0xa90895;
_0x2f8ebf++){
var _0x551017=this['preRenderedChunks'][_0x296052%_0x493957][_0x2f8ebf%_0xb357a5],_0x32cefe=-_0x2b0fd2+_0x2f8ebf*this['chunkSize']-_0x11346a,_0x227199=-_0x1432f7+_0x296052*this['chunkSize']-_0x1e0017;
ig['system']['context']['drawImage'](_0x551017,_0x32cefe,_0x227199);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x32cefe,_0x227199,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x551017['width']<this['chunkSize']&&_0x32cefe+_0x551017['width']<ig['system']['realWidth']&&(_0x11346a+=this['chunkSize']-_0x551017['width'],_0xa90895++);

}this['repeat']&&_0x551017['height']<this['chunkSize']&&_0x227199+_0x551017['height']<ig['system']['realHeight']&&(_0x1e0017+=this['chunkSize']-_0x551017['height'],_0x5b9dce++);

}
},'drawTiled':function(){
for(var _0x518756=0x0,_0x308080=null,_0x588351=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x1cb6c7=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x2e94e7=this['scroll']['x']%this['tilesize'],_0x5ab642=this['scroll']['y']%this['tilesize'],_0x2ce283=-_0x2e94e7-this['tilesize'],_0x2e94e7=ig['system']['width']+this['tilesize']-_0x2e94e7,_0x16af0f=ig['system']['height']+this['tilesize']-_0x5ab642,_0x838ede=-0x1,_0x5ab642=-_0x5ab642-this['tilesize'];
_0x5ab642<_0x16af0f;
_0x838ede++,_0x5ab642+=this['tilesize']){
var _0xc2eaab=_0x838ede+_0x1cb6c7;
if(_0xc2eaab>=this['height']||0x0>_0xc2eaab){
if(!this['repeat'])continue;
_0xc2eaab=(_0xc2eaab%this['height']+this['height'])%this['height'];

}for(var _0xb380e5=-0x1,_0x3892f8=_0x2ce283;
_0x3892f8<_0x2e94e7;
_0xb380e5++,_0x3892f8+=this['tilesize']){
_0x518756=_0xb380e5+_0x588351;
if(_0x518756>=this['width']||0x0>_0x518756){
if(!this['repeat'])continue;
_0x518756=(_0x518756%this['width']+this['width'])%this['width'];

}if(_0x518756=this['data'][_0xc2eaab][_0x518756])(_0x308080=this['anims'][_0x518756-0x1])?_0x308080['draw'](_0x3892f8,_0x5ab642):this['tiles']['drawTile'](_0x3892f8,_0x5ab642,_0x518756-0x1,this['tilesize']);

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('impact.game')['requires']('impact.impact','impact.entity','impact.collision-map','impact.background-map')['defines'](function(){
ig['Game']=ig['Class']['extend']({
'clearColor':'#000000','gravity':0x0,'screen':{
'x':0x0,'y':0x0
},'_rscreen':{
'x':0x0,'y':0x0
},'entities':[],'namedEntities':{

},'collisionMap':ig['CollisionMap']['staticNoCollision'],'backgroundMaps':[],'backgroundAnims':{

},'autoSort':!0x1,'sortBy':null,'cellSize':0x40,'_deferredKill':[],'_levelToLoad':null,'_doSortEntities':!0x1,'staticInstantiate':function(){
this['sortBy']=this['sortBy']||ig['Game']['SORT']['Z_INDEX'];
ig['game']=this;
return null;

},'loadLevel':function(_0x55574b){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x3fbd17=0x0;
_0x3fbd17<_0x55574b['entities']['length'];
_0x3fbd17++){
var _0xb023e2=_0x55574b['entities'][_0x3fbd17];
this['spawnEntity'](_0xb023e2['type'],_0xb023e2['x'],_0xb023e2['y'],_0xb023e2['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x3fbd17=0x0;
_0x3fbd17<_0x55574b['layer']['length'];
_0x3fbd17++)if(_0xb023e2=_0x55574b['layer'][_0x3fbd17],'collision'==_0xb023e2['name'])this['collisionMap']=new ig['CollisionMap'](_0xb023e2['tilesize'],_0xb023e2['data']);
else{
var _0x4b411c=new ig['BackgroundMap'](_0xb023e2['tilesize'],_0xb023e2['data'],_0xb023e2['tilesetName']);
_0x4b411c['anims']=this['backgroundAnims'][_0xb023e2['tilesetName']]||{

};
_0x4b411c['repeat']=_0xb023e2['repeat'];
_0x4b411c['distance']=_0xb023e2['distance'];
_0x4b411c['foreground']=!!_0xb023e2['foreground'];
_0x4b411c['preRender']=!!_0xb023e2['preRender'];
_0x4b411c['name']=_0xb023e2['name'];
this['backgroundMaps']['push'](_0x4b411c);

}for(_0x3fbd17=0x0;
_0x3fbd17<this['entities']['length'];
_0x3fbd17++)this['entities'][_0x3fbd17]['ready']();

},'loadLevelDeferred':function(_0x329a60){
this['_levelToLoad']=_0x329a60;

},'getMapByName':function(_0x519690){
if('collision'==_0x519690)return this['collisionMap'];
for(var _0x282d27=0x0;
_0x282d27<this['backgroundMaps']['length'];
_0x282d27++)if(this['backgroundMaps'][_0x282d27]['name']==_0x519690)return this['backgroundMaps'][_0x282d27];
return null;

},'getEntityByName':function(_0x46109a){
return this['namedEntities'][_0x46109a];

},'getEntitiesByType':function(_0x2f88c4){
_0x2f88c4='string'===typeof _0x2f88c4?ig['global'][_0x2f88c4]:_0x2f88c4;
for(var _0x3996c8=[],_0x5aadd1=0x0;
_0x5aadd1<this['entities']['length'];
_0x5aadd1++){
var _0x5d153e=this['entities'][_0x5aadd1];
_0x5d153e instanceof _0x2f88c4&&!_0x5d153e['_killed']&&_0x3996c8['push'](_0x5d153e);

}return _0x3996c8;

},'spawnEntity':function(_0x5b24ab,_0x5e0c04,_0x564fd4,_0x1ff234){
var _0x6b726f='string'===typeof _0x5b24ab?ig['global'][_0x5b24ab]:_0x5b24ab;
if(!_0x6b726f)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x5b24ab;
_0x5b24ab=new _0x6b726f(_0x5e0c04,_0x564fd4,_0x1ff234||{

});
this['entities']['push'](_0x5b24ab);
_0x5b24ab['name']&&(this['namedEntities'][_0x5b24ab['name']]=_0x5b24ab);
return _0x5b24ab;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x36c515){
_0x36c515['name']&&delete this['namedEntities'][_0x36c515['name']];
_0x36c515['_killed']=!0x0;
_0x36c515['type']=ig['Entity']['TYPE']['NONE'];
_0x36c515['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x36c515['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x36c515);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x2d338b=0x0;
_0x2d338b<this['_deferredKill']['length'];
_0x2d338b++)this['_deferredKill'][_0x2d338b]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x2d338b]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x231cf5 in this['backgroundAnims']){
var _0x2d338b=this['backgroundAnims'][_0x231cf5],_0x39d29c;
for(_0x39d29c in _0x2d338b)_0x2d338b[_0x39d29c]['update']();

}
},'updateEntities':function(){
for(var _0x29906c=0x0;
_0x29906c<this['entities']['length'];
_0x29906c++){
var _0x57e0bb=this['entities'][_0x29906c];
_0x57e0bb['_killed']||_0x57e0bb['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x5d2919;
for(_0x5d2919=0x0;
_0x5d2919<this['backgroundMaps']['length'];
_0x5d2919++){
var _0x58ebee=this['backgroundMaps'][_0x5d2919];
if(_0x58ebee['foreground'])break;
_0x58ebee['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x58ebee['draw']();

}this['drawEntities']();
for(_0x5d2919;
_0x5d2919<this['backgroundMaps']['length'];
_0x5d2919++)_0x58ebee=this['backgroundMaps'][_0x5d2919],_0x58ebee['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x58ebee['draw']();

},'drawEntities':function(){
for(var _0x3e0f84=0x0;
_0x3e0f84<this['entities']['length'];
_0x3e0f84++)this['entities'][_0x3e0f84]['draw']();

},'checkEntities':function(){
for(var _0x30c621={

},_0x55d396=0x0;
_0x55d396<this['entities']['length'];
_0x55d396++){
var _0x58b054=this['entities'][_0x55d396];
if(!(_0x58b054['type']==ig['Entity']['TYPE']['NONE']&&_0x58b054['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x58b054['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x52a9b8={

},_0x289fa8=Math['floor'](_0x58b054['pos']['y']/this['cellSize']),_0x5eb53a=Math['floor']((_0x58b054['pos']['x']+_0x58b054['size']['x'])/this['cellSize'])+0x1,_0x3c8c5e=Math['floor']((_0x58b054['pos']['y']+_0x58b054['size']['y'])/this['cellSize'])+0x1,_0x4d50cf=Math['floor'](_0x58b054['pos']['x']/this['cellSize']);
_0x4d50cf<_0x5eb53a;
_0x4d50cf++)for(var _0xd66c04=_0x289fa8;
_0xd66c04<_0x3c8c5e;
_0xd66c04++)if(_0x30c621[_0x4d50cf])if(_0x30c621[_0x4d50cf][_0xd66c04]){
for(var _0x2bb25f=_0x30c621[_0x4d50cf][_0xd66c04],_0x282883=0x0;
_0x282883<_0x2bb25f['length'];
_0x282883++)_0x58b054['touches'](_0x2bb25f[_0x282883])&&!_0x52a9b8[_0x2bb25f[_0x282883]['id']]&&(_0x52a9b8[_0x2bb25f[_0x282883]['id']]=!0x0,ig['Entity']['checkPair'](_0x58b054,_0x2bb25f[_0x282883]));
_0x2bb25f['push'](_0x58b054);

}else _0x30c621[_0x4d50cf][_0xd66c04]=[_0x58b054];
else _0x30c621[_0x4d50cf]={

},_0x30c621[_0x4d50cf][_0xd66c04]=[_0x58b054];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x4e70aa,_0x5d335c){
return _0x4e70aa['zIndex']-_0x5d335c['zIndex'];

},'POS_X':function(_0x502b68,_0x20fc53){
return _0x502b68['pos']['x']+_0x502b68['size']['x']-(_0x20fc53['pos']['x']+_0x20fc53['size']['x']);

},'POS_Y':function(_0x2584a1,_0x4a974c){
return _0x2584a1['pos']['y']+_0x2584a1['size']['y']-(_0x4a974c['pos']['y']+_0x4a974c['size']['y']);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.user-agent-patch')['defines'](function(){
ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'];
ig['ua']['is_mac']='MacIntel'===navigator['platform'];
ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['mobile'];

});
ig['baked']=!0x0;
ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x25674b,_0x1cb794){
_0x1cb794['imageSmoothingEnabled']=_0x1cb794['msImageSmoothingEnabled']=_0x1cb794['mozImageSmoothingEnabled']=_0x1cb794['oImageSmoothingEnabled']=!0x1;
_0x25674b['style']['imageRendering']='-moz-crisp-edges';
_0x25674b['style']['imageRendering']='-o-crisp-edges';
_0x25674b['style']['imageRendering']='-webkit-optimize-contrast';
_0x25674b['style']['imageRendering']='crisp-edges';
_0x25674b['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x381b19,_0x2bc432){
_0x2bc432['imageSmoothingEnabled']=_0x2bc432['msImageSmoothingEnabled']=_0x2bc432['mozImageSmoothingEnabled']=_0x2bc432['oImageSmoothingEnabled']=!0x0;
_0x381b19['style']['imageRendering']='';
_0x381b19['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x12b015=!0x1;
try{
_0x12b015=window['self']!==window['top'],!0x1===_0x12b015&&(_0x12b015=0x0<window['frames']['length']);

}catch(_0x11b21b){
_0x12b015=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x23c776){
var _0x63e81a=_0x23c776['target']['tagName'];
if(!('INPUT'==_0x63e81a||'TEXTAREA'==_0x63e81a))if(_0x63e81a='keydown'==_0x23c776['type']?_0x23c776['keyCode']:0x2==_0x23c776['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x12b015&&0x0>_0x63e81a&&window['focus'](),('touchstart'==_0x23c776['type']||'mousedown'==_0x23c776['type'])&&this['mousemove'](_0x23c776),_0x63e81a=this['bindings'][_0x63e81a])this['actions'][_0x63e81a]=!0x0,this['locks'][_0x63e81a]||(this['presses'][_0x63e81a]=!0x0,this['locks'][_0x63e81a]=!0x0),_0x23c776['stopPropagation'](),_0x23c776['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x42b0bb){
var _0x388899=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x5ea7f8={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5ea7f8=ig['system']['canvas']['getBoundingClientRect']());
_0x42b0bb=_0x42b0bb['touches']?_0x42b0bb['touches'][0x0]:_0x42b0bb;
this['mouse']['x']=(_0x42b0bb['clientX']-_0x5ea7f8['left'])/_0x388899;
this['mouse']['y']=(_0x42b0bb['clientY']-_0x5ea7f8['top'])/_0x388899;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2add4d){

}
},'keyup':function(_0x181c09){
var _0x4c2771=_0x181c09['target']['tagName'];
if(!('INPUT'==_0x4c2771||'TEXTAREA'==_0x4c2771))if(_0x4c2771=this['bindings']['keyup'==_0x181c09['type']?_0x181c09['keyCode']:0x2==_0x181c09['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x4c2771]=!0x0;
_0x181c09['stopPropagation']();
_0x181c09['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x889cb3){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'leaguespartan','source':'media/fonts/leaguespartan-bold'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x49bf76=document['createElement']('style');
_0x49bf76['type']='text/css';
for(var _0x3528cb='',_0x35bc7f=0x0;
_0x35bc7f<this['fonts']['length'];
_0x35bc7f++)var _0x1f77be=this['fonts'][_0x35bc7f],_0x3528cb=_0x3528cb+('@font-face\x20{
font-family:\x20\x27'+_0x1f77be['name']+'\x27;
src:\x20url(\x27'+_0x1f77be['source']+'.otf\x27)\x20format(\x27OpenType\x27)
}');
_0x49bf76['appendChild'](document['createTextNode'](_0x3528cb));
document['head']['appendChild'](_0x49bf76);

}
},'isValid':function(){
for(var _0x1c418f=0x0;
_0x1c418f<this['fonts']['length'];
_0x1c418f++)if(!this['_isValidName'](this['fonts'][_0x1c418f]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x17a4bb){
return-0x1==_0x17a4bb['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x499cc3,_0xe58bfb){
this['onload']=_0x499cc3;
this['onerror']=_0xe58bfb;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x1707dc=[],_0x450960=0x0;
_0x450960<this['fontInfo']['fonts']['length'];
_0x450960++){
var _0xec2bf3=new FontFaceObserver(this['fontInfo']['fonts'][_0x450960]['name']);
_0x1707dc['push'](_0xec2bf3['load']());

}Promise['all'](_0x1707dc)['then'](this['onload'])['catch'](this['onerror']);

}
});
ig['Loader']['inject']({
'parentLoad':!0x1,'load':function(){
this['parentLoad']=this['parent'];
new ig['FontLoader'](this['onFontLoad']['bind'](this),this['onFontError']['bind'](this))['load']();

},'onFontLoad':function(){
this['parentLoad']();

},'onFontError':function(){
console['error']('Font\x20is\x20not\x20loaded');
this['parentLoad']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.dom-handler')['defines'](function(){
ig['DomHandler']=ig['Class']['extend']({
'JQUERYAVAILABLE':!0x1,'init':function(){
this['JQUERYAVAILABLE']=this['_jqueryAvailable']();

},'_jqueryAvailable':function(){
return'undefined'!==typeof jQuery;

},'addEvent':function(_0x210842,_0x28352a,_0x270bef,_0x1fff13){
if(this['JQUERYAVAILABLE'])_0x210842['on'](_0x28352a,_0x270bef);
else _0x210842['addEventListener'](_0x28352a,_0x270bef,_0x1fff13);

},'create':function(_0x3c9037){
return this['JQUERYAVAILABLE']?$('<'+_0x3c9037+'>'):ig['$new'](_0x3c9037);

},'getElementByClass':function(_0x567f50){
return this['JQUERYAVAILABLE']?$('.'+_0x567f50):document['getElementsByClassName'](_0x567f50);

},'getElementById':function(_0x21ecaa){
return this['JQUERYAVAILABLE']?0x0<$(_0x21ecaa)['length']?$(_0x21ecaa):null:ig['$'](_0x21ecaa);

},'appendChild':function(_0x5682cc,_0x36c66a){
this['JQUERYAVAILABLE']?_0x5682cc['append'](_0x36c66a):_0x5682cc['appendChild'](_0x36c66a);

},'appendToBody':function(_0x209cba){
this['JQUERYAVAILABLE']?$('body')['append'](_0x209cba):document['body']['appendChild'](_0x209cba);

},'resize':function(_0x3f4847,_0x2dc132,_0x31ae12){
if(this['JQUERYAVAILABLE'])_0x3f4847['width'](_0x2dc132['toFixed'](0x2)),_0x3f4847['height'](_0x31ae12['toFixed'](0x2));
else{
var _0x44f2d1=_0x3f4847['style']['visibility'];
_0x2dc132='width:'+_0x2dc132['toFixed'](0x2)+'px;
\x20height:'+_0x31ae12['toFixed'](0x2)+'px;
';
this['attr'](_0x3f4847,'style',_0x2dc132);
_0x3f4847['style']['visibility']=_0x44f2d1;

}
},'resizeOffsetLeft':function(_0x1ce5e3,_0x55d2e9,_0x10ead2,_0x26f2a3){
if(this['JQUERYAVAILABLE'])_0x1ce5e3['width'](_0x55d2e9['toFixed'](0x2)),_0x1ce5e3['height'](_0x10ead2['toFixed'](0x2)),_0x1ce5e3['css']('left',_0x26f2a3);
else{
var _0x135ef3=_0x1ce5e3['style']['visibility'];
_0x55d2e9='width:'+_0x55d2e9['toFixed'](0x2)+'px;
\x20height:'+_0x10ead2['toFixed'](0x2)+'px;
\x20left:\x20'+_0x26f2a3['toFixed'](0x2)+'px;
';
this['attr'](_0x1ce5e3,'style',_0x55d2e9);
_0x1ce5e3['style']['visibility']=_0x135ef3;

}
},'resizeOffset':function(_0x3d1b98,_0xeee69b,_0x3931c2,_0x5d897f,_0x4e361e){
if(this['JQUERYAVAILABLE'])_0x3d1b98['width'](_0xeee69b['toFixed'](0x2)),_0x3d1b98['height'](_0x3931c2['toFixed'](0x2)),_0x3d1b98['css']('left',_0x5d897f),_0x3d1b98['css']('top',_0x4e361e);
else{
var _0x571cee=_0x3d1b98['style']['visibility'];
_0xeee69b='width:'+_0xeee69b['toFixed'](0x2)+'px;
\x20height:'+_0x3931c2['toFixed'](0x2)+'px;
\x20left:\x20'+_0x5d897f['toFixed'](0x2)+'px;
\x20top:\x20'+_0x4e361e['toFixed'](0x2)+'px;
';
this['attr'](_0x3d1b98,'style',_0xeee69b);
_0x3d1b98['style']['visibility']=_0x571cee;

}
},'css':function(_0x39d2b7,_0x12138b){
if(this['JQUERYAVAILABLE'])_0x39d2b7['css'](_0x12138b);
else{
var _0x1aa73a='',_0x5c41c4;
for(_0x5c41c4 in _0x12138b)_0x1aa73a+=_0x5c41c4+':'+_0x12138b[_0x5c41c4]+';
';
this['attr'](_0x39d2b7,'style',_0x1aa73a);

}
},'getOffsets':function(_0x37d170){
return this['JQUERYAVAILABLE']?(_0x37d170=_0x37d170['offset'](),{
'left':_0x37d170['left'],'top':_0x37d170['top']
}):{
'left':_0x37d170['offsetLeft'],'top':_0x37d170['offsetTop']
};

},'attr':function(_0x4045d3,_0x570e37,_0x5a2be2){
if('undefined'===typeof _0x5a2be2)return this['JQUERYAVAILABLE']?_0x4045d3['attr'](_0x570e37):_0x4045d3['getAttribute'](_0x570e37);
this['JQUERYAVAILABLE']?_0x4045d3['attr'](_0x570e37,_0x5a2be2):_0x4045d3['setAttribute'](_0x570e37,_0x5a2be2);

},'show':function(_0xebf92e){
_0xebf92e&&'undefined'!==typeof _0xebf92e&&(this['JQUERYAVAILABLE']?(_0xebf92e['show'](),_0xebf92e['css']('visibility','visible')):_0xebf92e&&(_0xebf92e['style']?_0xebf92e['style']['visibility']='visible':_0xebf92e[0x0]&&(_0xebf92e[0x0]['style']['visibility']='visible')));

},'hide':function(_0x5da9e9){
_0x5da9e9&&'undefined'!==typeof _0x5da9e9&&(this['JQUERYAVAILABLE']?(_0x5da9e9['hide'](),_0x5da9e9['css']('visibility','hidden')):_0x5da9e9&&(_0x5da9e9['style']?_0x5da9e9['style']['visibility']='hidden':_0x5da9e9[0x0]&&(_0x5da9e9[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x449706){
for(var _0x28a4a3=window['location']['search']['substring'](0x1)['split']('&'),_0x2ec0ac=0x0;
_0x2ec0ac<_0x28a4a3['length'];
_0x2ec0ac++){
var _0xbda198=_0x28a4a3[_0x2ec0ac]['split']('=');
if(decodeURIComponent(_0xbda198[0x0])==_0x449706)return decodeURIComponent(_0xbda198[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x1c6855=this['getQueryVariable']('device');
if(_0x1c6855)switch(_0x1c6855){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x15735f=this['getQueryVariable']('force-rotate');
if(_0x15735f)switch(_0x15735f){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait');
window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal');
window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x1d93e5,_0x187cd7){
this['x']=_0x1d93e5||0x0;
this['y']=_0x187cd7||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x22c639){
typeof _0x22c639===this['valType']&&(this['y']=_0x22c639);
return this['y'];

},'col':function(_0x5e4d64){
typeof _0x5e4d64===this['valType']&&(this['x']=_0x5e4d64);
return this['x'];

},'add':function(_0x568cd4){
_0x568cd4 instanceof Vector2?(this['x']+=_0x568cd4['x'],this['y']+=_0x568cd4['y']):(this['x']+=_0x568cd4,this['y']+=_0x568cd4);
return this;

},'sub':function(_0x171ad2){
_0x171ad2 instanceof Vector2?(this['x']-=_0x171ad2['x'],this['y']-=_0x171ad2['y']):(this['x']-=_0x171ad2,this['y']-=_0x171ad2);
return this;

},'mul':function(_0x5bb18c){
_0x5bb18c instanceof Vector2?(this['x']*=_0x5bb18c['x'],this['y']*=_0x5bb18c['y']):(this['x']*=_0x5bb18c,this['y']*=_0x5bb18c);
return this;

},'div':function(_0x563101){
_0x563101 instanceof Vector2?(0x0!=_0x563101['x']&&(this['x']/=_0x563101['x']),0x0!=_0x563101['y']&&(this['y']/=_0x563101['y'])):0x0!=_0x563101&&(this['x']/=_0x563101,this['y']/=_0x563101);
return this;

},'equals':function(_0x1bba77){
return this['x']==_0x1bba77['x']&&this['y']==_0x1bba77['y'];

},'dot':function(_0xe264ee){
return this['x']*_0xe264ee['x']+this['y']*_0xe264ee['y'];

},'cross':function(_0x6125c7){
return this['x']*_0x6125c7['y']-this['y']*_0x6125c7['x'];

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

},'angleTo':function(_0x29257f){
return Math['acos'](this['dot'](_0x29257f)/(this['length']()*_0x29257f['length']()));

},'toArray':function(_0x57f4d9){
return[this['x'],this['y']]['slice'](0x0,_0x57f4d9||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x56fa75,_0x66d92){
this['x']=_0x56fa75;
this['y']=_0x66d92;
return this;

},'unit':function(){
var _0x4465d2=this['length']();
if(0x0<_0x4465d2)return new Vector2(this['x']/_0x4465d2,this['y']/_0x4465d2);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x5df537=this['x'];
this['x']=-this['y'];
this['y']=_0x5df537;
return this;

},'turnLeft':function(){
var _0x3a7413=this['x'];
this['x']=this['y'];
this['y']=-_0x3a7413;
return this;

},'rotate':function(_0x3a196a){
var _0x2b03cd=this['clone']();
this['x']=_0x2b03cd['x']*Math['cos'](_0x3a196a)-_0x2b03cd['y']*Math['sin'](_0x3a196a);
this['y']=_0x2b03cd['x']*Math['sin'](_0x3a196a)+_0x2b03cd['y']*Math['cos'](_0x3a196a);
return this;

}
};
Vector2['negative']=function(_0xca5d16){
return new Vector2(-_0xca5d16['x'],-_0xca5d16['y']);

};
Vector2['add']=function(_0x2ab1ec,_0x29ee30){
return _0x29ee30 instanceof Vector2?new Vector2(_0x2ab1ec['x']+_0x29ee30['x'],_0x2ab1ec['y']+_0x29ee30['y']):new Vector2(_0x2ab1ec['x']+v,_0x2ab1ec['y']+v);

};
Vector2['subtract']=function(_0x3e9088,_0x15d740){
return _0x15d740 instanceof Vector2?new Vector2(_0x3e9088['x']-_0x15d740['x'],_0x3e9088['y']-_0x15d740['y']):new Vector2(_0x3e9088['x']-v,_0x3e9088['y']-v);

};
Vector2['multiply']=function(_0x195ab6,_0x1d5b78){
return _0x1d5b78 instanceof Vector2?new Vector2(_0x195ab6['x']*_0x1d5b78['x'],_0x195ab6['y']*_0x1d5b78['y']):new Vector2(_0x195ab6['x']*v,_0x195ab6['y']*v);

};
Vector2['divide']=function(_0x55ff6e,_0x334f1f){
return _0x334f1f instanceof Vector2?new Vector2(_0x55ff6e['x']/_0x334f1f['x'],_0x55ff6e['y']/_0x334f1f['y']):new Vector2(_0x55ff6e['x']/v,_0x55ff6e['y']/v);

};
Vector2['equals']=function(_0x3d9019,_0x184451){
return _0x3d9019['x']==_0x184451['x']&&_0x3d9019['y']==_0x184451['y'];

};
Vector2['dot']=function(_0x499d4f,_0xf314b1){
return _0x499d4f['x']*_0xf314b1['x']+_0x499d4f['y']*_0xf314b1['y'];

};
Vector2['cross']=function(_0x3f3575,_0xfcf388){
return _0x3f3575['x']*_0xfcf388['y']-_0x3f3575['y']*_0xfcf388['x'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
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
},'init':function(_0x3216ea){
this['domHandler']=_0x3216ea;
if('undefined'===typeof _0x3216ea)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x25abd0=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x25abd0['x'],this['mobile']['actualSize']['y']/_0x25abd0['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x3bed22=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x3bed22=_0x3bed22['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x25abd0['x']*_0x3bed22;
this['mobile']['actualSize']['y']=_0x25abd0['y']*_0x3bed22;
this['scaleRatioMultiplier']['x']=_0x3bed22;
this['scaleRatioMultiplier']['y']=_0x3bed22;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x25abd0=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x25abd0['x'],this['desktop']['actualSize']['y']/_0x25abd0['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x3bed22=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x3bed22=_0x3bed22['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x25abd0['x']*_0x3bed22,this['desktop']['actualSize']['y']=_0x25abd0['y']*_0x3bed22,this['scaleRatioMultiplier']['x']=_0x3bed22,this['scaleRatioMultiplier']['y']=_0x3bed22);

},'resizeLayers':function(){
for(var _0x366bb7=0x0;
_0x366bb7<this['coreDivsToResize']['length'];
_0x366bb7++){
var _0x5652fa=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x366bb7]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x4becb8=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x417a7d=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x4becb8&&(_0x4becb8=0x0);
0x0>_0x417a7d&&(_0x417a7d=0x0);
ig['domHandler']['resizeOffset'](_0x5652fa,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x4becb8,_0x417a7d);
var _0x4a0e95=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x5652fa,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x4a0e95=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x4becb8=Math['min'](_0x4a0e95['x'],_0x4a0e95['y']),_0x4a0e95=this['mobile']['actualResolution']['y']*_0x4becb8,_0x2386db=this['mobile']['actualResolution']['x']*_0x4becb8,_0x4becb8=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x4a0e95/0x2),_0x417a7d=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x2386db/0x2);
0x0>_0x4becb8&&(_0x4becb8=0x0);
0x0>_0x417a7d&&(_0x417a7d=0x0);
ig['domHandler']['resizeOffset'](_0x5652fa,Math['floor'](_0x4a0e95),Math['floor'](_0x2386db),_0x4becb8,_0x417a7d);

}
}else ig['domHandler']['resize'](_0x5652fa,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x5652fa,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x4becb8=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x417a7d=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x4becb8&&(_0x4becb8=0x0),0x0>_0x417a7d&&(_0x417a7d=0x0),ig['domHandler']['resizeOffset'](_0x5652fa,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x4becb8,_0x417a7d));

}for(var _0x416816 in this['adsToResize'])_0x366bb7=ig['domHandler']['getElementById']('#'+_0x416816),_0x5652fa=ig['domHandler']['getElementById']('#'+_0x416816+'-Box'),_0x4a0e95=(window['innerWidth']-this['adsToResize'][_0x416816]['box-width'])/0x2+'px',_0x4becb8=(window['innerHeight']-this['adsToResize'][_0x416816]['box-height'])/0x2+'px',_0x366bb7&&ig['domHandler']['css'](_0x366bb7,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x5652fa&&ig['domHandler']['css'](_0x5652fa,{
'left':_0x4a0e95,'top':_0x4becb8
});
_0x366bb7=ig['domHandler']['getElementById']('#canvas');
_0x5652fa=ig['domHandler']['getOffsets'](_0x366bb7);
_0x366bb7=_0x5652fa['left'];
_0x5652fa=_0x5652fa['top'];
_0x4a0e95=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x416816 in this['dynamicClickableEntityDivs']){
_0x4becb8=ig['domHandler']['getElementById']('#'+_0x416816);
if(ig['ua']['mobile']){
var _0x2386db=this['dynamicClickableEntityDivs'][_0x416816]['entity_pos_x'],_0xbb4c8e=this['dynamicClickableEntityDivs'][_0x416816]['entity_pos_y'],_0x5b50ee=this['dynamicClickableEntityDivs'][_0x416816]['width'],_0x417a7d=this['dynamicClickableEntityDivs'][_0x416816]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x2386db=Math['floor'](_0x366bb7+_0x2386db*this['scaleRatioMultiplier']['x'])+'px',_0xbb4c8e=Math['floor'](_0x5652fa+_0xbb4c8e*this['scaleRatioMultiplier']['y'])+'px',_0x5b50ee=Math['floor'](_0x5b50ee*this['scaleRatioMultiplier']['x'])+'px',_0x417a7d=Math['floor'](_0x417a7d*this['scaleRatioMultiplier']['y'])+'px'):(_0x2386db=Math['floor'](_0x2386db*this['sizeRatio']['x'])+'px',_0xbb4c8e=Math['floor'](_0xbb4c8e*this['sizeRatio']['y'])+'px',_0x5b50ee=Math['floor'](_0x5b50ee*this['sizeRatio']['x'])+'px',_0x417a7d=Math['floor'](_0x417a7d*this['sizeRatio']['y'])+'px');

}else _0x2386db=this['dynamicClickableEntityDivs'][_0x416816]['entity_pos_x'],_0xbb4c8e=this['dynamicClickableEntityDivs'][_0x416816]['entity_pos_y'],_0x5b50ee=this['dynamicClickableEntityDivs'][_0x416816]['width'],_0x417a7d=this['dynamicClickableEntityDivs'][_0x416816]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x2386db=Math['floor'](_0x2386db*this['sizeRatio']['x'])+'px',_0xbb4c8e=Math['floor'](_0xbb4c8e*this['sizeRatio']['y'])+'px',_0x5b50ee=Math['floor'](_0x5b50ee*this['sizeRatio']['x'])+'px',_0x417a7d=Math['floor'](_0x417a7d*this['sizeRatio']['y'])+'px'):(_0x2386db=Math['floor'](_0x366bb7+_0x2386db*this['scaleRatioMultiplier']['x'])+'px',_0xbb4c8e=Math['floor'](_0x5652fa+_0xbb4c8e*this['scaleRatioMultiplier']['y'])+'px',_0x5b50ee=Math['floor'](_0x5b50ee*this['scaleRatioMultiplier']['x'])+'px',_0x417a7d=Math['floor'](_0x417a7d*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x4becb8,{
'float':'left','position':'absolute','left':_0x2386db,'top':_0xbb4c8e,'width':_0x5b50ee,'height':_0x417a7d,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x416816]['font-size']&&ig['domHandler']['css'](_0x4becb8,{
'font-size':this['dynamicClickableEntityDivs'][_0x416816]['font-size']*_0x4a0e95+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x226438=!0x1,_0x226438=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x472f36=this['domHandler']['getElementById']('#orientate'),_0x50ddd2=this['domHandler']['getElementById']('#game');
_0x226438?(this['domHandler']['show'](_0x472f36),this['domHandler']['hide'](_0x50ddd2),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x50ddd2),this['domHandler']['hide'](_0x472f36),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x21f84f in this['adsToResize']){
var _0x1c5be4=ig['domHandler']['getElementById']('#'+_0x21f84f),_0x324511=ig['domHandler']['getElementById']('#'+_0x21f84f+'-Box'),_0xd277a7=(window['innerWidth']-this['adsToResize'][_0x21f84f]['box-width'])/0x2+'px',_0x29a80d=(window['innerHeight']-this['adsToResize'][_0x21f84f]['box-height'])/0x2+'px';
_0x1c5be4&&ig['domHandler']['css'](_0x1c5be4,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x324511&&ig['domHandler']['css'](_0x324511,{
'left':_0xd277a7,'top':_0x29a80d
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x4898ab){
_0x4898ab['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0xcd716f){
_0xcd716f['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x118f6a){
_0x118f6a['preventDefault']();
return!0x1;

},!0x1));

},'orientationInterval':null,'orientationTimeout':null,'orientationHandler':function(){
this['reorient']();
window['scrollTo'](0x0,0x1);

},'orientationDelayHandler':function(){
null==this['orientationInterval']&&(this['orientationInterval']=window['setInterval'](this['orientationHandler']['bind'](this),0x64));
null==this['orientationTimeout']&&(this['orientationTimeout']=window['setTimeout'](function(){
this['clearAllIntervals']();

}['bind'](this),0x7d0));

},'clearAllIntervals':function(){
window['clearInterval'](this['orientationInterval']);
this['orientationInterval']=null;
window['clearTimeout'](this['orientationTimeout']);
this['orientationTimeout']=null;

},'eventListenerSetup':function(){
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this)));
document['ontouchmove']=function(_0x157bed){
window['scrollTo'](0x0,0x1);
_0x157bed['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x25b55f=window['chrome']||navigator['userAgent']['match']('CriOS'),_0xf873d4='ontouchstart'in document['documentElement'];
if(_0x25b55f&&_0xf873d4){
var _0x443c32=_0x25b55f=!0x1,_0x327674=0x0,_0x334cde=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x25b55f=!0x0);

}catch(_0x1389aa){

}try{
if(_0x25b55f)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x53b106){

}_0x25b55f=document['head']||document['body'];
_0xf873d4=document['createElement']('style');
_0xf873d4['type']='text/css';
_0xf873d4['styleSheet']?_0xf873d4['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0xf873d4['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20'));
_0x25b55f['appendChild'](_0xf873d4);
try{
addEventListener('test',null,{
get 'passive'(){
_0x443c32=!0x0;

}
});

}catch(_0x591837){

}document['addEventListener']('touchstart',function(_0x2ee82f){
0x1===_0x2ee82f['touches']['length']&&(_0x327674=_0x2ee82f['touches'][0x0]['clientY'],_0x334cde=0x0===window['pageYOffset']);

},!!_0x443c32&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x3a8362){
var _0xeca99c;
if(_0xeca99c=_0x334cde){
_0x334cde=!0x1;
_0xeca99c=_0x3a8362['touches'][0x0]['clientY'];
var _0x383e20=_0xeca99c-_0x327674;
_0xeca99c=(_0x327674=_0xeca99c,0x0<_0x383e20);

}if(_0xeca99c)return _0x3a8362['preventDefault']();

},!!_0x443c32&&{
'passive':!0x1
});

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.api-handler')['defines'](function(){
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
},'run':function(_0x4db1f2,_0x507ff2){
if(this['apiAvailable'][_0x4db1f2])this['apiAvailable'][_0x4db1f2](_0x507ff2);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x3c4de2){
this['debug']&&console['log']('play\x20sound\x20',_0x3c4de2);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0xf76bd5){
this['debug']&&console['log']('mute');
'undefined'===typeof _0xf76bd5?this['stayMuteFlag']=!0x0:_0xf76bd5&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0xbd3ec){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0xbd3ec?this['stayMuteFlag']=!0x1:_0xbd3ec&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x20230d,_0x576be9){
this['parent'](_0x20230d,_0x576be9);
for(var _0x135ae7 in _0x20230d)this['soundList'][_0x135ae7]=_0x135ae7,ig['music']['add'](_0x20230d[_0x135ae7]['path']+'.*',_0x135ae7);
_0x576be9&&_0x576be9['loop']&&(ig['music']['loop']=_0x576be9['loop']);

},'play':function(_0x99b387){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x99b387?ig['music']['play'](_0x99b387):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0xdd6dba){
console['log']('impactmusic:',_0xdd6dba);
ig['music']['volume']=0x0>_0xdd6dba?0x0:isNaN(_0xdd6dba)?0x1:0x1<_0xdd6dba?0x1:_0xdd6dba;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x51da10){
this['parent'](_0x51da10);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x2b3e59){
this['parent'](_0x2b3e59);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x2a2e93,_0x21f192){
this['parent'](_0x2a2e93,_0x21f192);
for(var _0x26e4c3 in _0x2a2e93){
var _0x1c49ae=new ig['Sound'](_0x2a2e93[_0x26e4c3]['path']+'.*');
this['soundList'][_0x26e4c3]=_0x1c49ae;

}
},'play':function(_0xa5d551){
this['stayMuteFlag']||('object'===typeof _0xa5d551?(console['log'](_0xa5d551+'\x20exists'),_0xa5d551['play']()):'string'===typeof _0xa5d551&&this['soundList'][_0xa5d551]['play']());

},'stop':function(_0x423c2b){
this['parent'](_0x423c2b);
_0x423c2b['stop']();

},'volume':function(_0x5df8af){
ig['soundManager']['volume']=0x0>_0x5df8af?0x0:isNaN(_0x5df8af)?0x1:0x1<_0x5df8af?0x1:_0x5df8af;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x77e7a9){
this['parent'](_0x77e7a9);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x2fed89){
this['parent'](_0x2fed89);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x3bb0e1,_0x2f31d5){
this['parent'](_0x3bb0e1,_0x2f31d5);
for(var _0x5f08d5 in _0x3bb0e1){
var _0x161f73=_0x3bb0e1[_0x5f08d5]['path'],_0x161f73=new Howl({
'src':[_0x161f73+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x161f73+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x5f08d5]=_0x161f73;

}
},'play':function(_0x152859){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x152859?_0x152859['play']():'string'===typeof _0x152859&&this['soundList'][_0x152859]['play']());

},'stop':function(_0x16d58c){
this['parent'](_0x16d58c);
'object'===typeof _0x16d58c?_0x16d58c['stop']():'string'===typeof _0x16d58c&&this['soundList'][_0x16d58c]['stop']();

},'volume':function(_0x51ad98){
for(var _0x1db271 in this['soundList']){
if(0x0>_0x51ad98){
this['soundList'][_0x1db271]['volume'](0x0);
break;

}isNaN(_0x51ad98)?this['soundList'][_0x1db271]['volume'](0x1):0x1<_0x51ad98?this['soundList'][_0x1db271]['volume'](0x1):this['soundList'][_0x1db271]['volume'](_0x51ad98);

}
},'getVolume':function(){
for(var _0x32679f in this['soundList'])return this['soundList'][_0x32679f]['volume']();

},'mute':function(_0x4bb088){
this['parent'](_0x4bb088);
Howler['mute'](!0x0);

},'unmute':function(_0xa49fd8){
this['parent'](_0xa49fd8);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x2a2114,_0x2cce03){
this['parent'](_0x2a2114,_0x2cce03);
for(var _0x191900 in _0x2a2114){
var _0x17c1e0=_0x2a2114[_0x191900]['path'],_0x17c1e0=new Howl({
'src':[_0x17c1e0+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x17c1e0+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x191900]=_0x17c1e0;

}
},'play':function(_0xf3524f){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0xf3524f)this['bgmPlaying']=!0x0,_0xf3524f['play']();
else if('string'===typeof _0xf3524f)this['bgmPlaying']=!0x0,this['soundList'][_0xf3524f]['play']();
else for(var _0x152f74 in this['soundList']){
this['soundList'][_0x152f74]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x4e55ec){
this['parent'](_0x4e55ec);
if(this['bgmPlaying']){
for(var _0x1715e8 in this['soundList'])this['soundList'][_0x1715e8]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x20d1da){
console['log']('howler',_0x20d1da);
for(var _0x5e54c5 in this['soundList']){
if(0x0>_0x20d1da){
this['soundList'][_0x5e54c5]['volume'](0x0);
break;

}isNaN(_0x20d1da)?this['soundList'][_0x5e54c5]['volume'](0x1):0x1<_0x20d1da?this['soundList'][_0x5e54c5]['volume'](0x1):this['soundList'][_0x5e54c5]['volume'](_0x20d1da);

}
},'getVolume':function(){
for(var _0x2ea325 in this['soundList'])return this['soundList'][_0x2ea325]['volume']();

},'mute':function(_0x38c401){
this['parent'](_0x38c401);
Howler['mute'](!0x0);

},'unmute':function(_0x57f46e){
this['parent'](_0x57f46e);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x4d7a64,_0x193268){
this['parent'](_0x4d7a64,_0x193268);
for(var _0x144421 in _0x4d7a64){
this['soundList'][_0x144421]=_0x144421;
var _0x202dc3=_0x4d7a64[_0x144421]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x202dc3+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x202dc3+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x4d7a64[_0x144421]['startMp3'],'end':_0x4d7a64[_0x144421]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x98e30d){
console['log']('jukebox:',_0x98e30d);
0x0>=_0x98e30d?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x98e30d)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x98e30d?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x98e30d);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x4d5872){
this['parent'](_0x4d5872);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x51f1fe){
this['parent'](_0x51f1fe);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x304e06){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x4bc80f){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x268158){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x304e06));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x304e06,this['initWebAudio'](_0x304e06));

},'initWebAudio':function(_0x3337a4){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x2678ad='start',_0x5ee7e5='stop',_0x8f3c66=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x8f3c66['start']&&(_0x2678ad='noteOn');
this['webaudio']['compatibility']['start']=_0x2678ad;
'function'!==typeof _0x8f3c66['stop']&&(_0x5ee7e5='noteOff');
this['webaudio']['compatibility']['stop']=_0x5ee7e5;
for(var _0x4b2341 in _0x3337a4){
this['soundList'][_0x4b2341]=_0x4b2341;
var _0x5ee7e5=_0x3337a4[_0x4b2341]['path'],_0x2678ad=_0x5ee7e5+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x398ba4=_0x5ee7e5+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x398ba4=_0x2678ad):(_0x5ee7e5=navigator['userAgent']['toLowerCase'](),-0x1!=_0x5ee7e5['indexOf']('safari')&&-0x1>=_0x5ee7e5['indexOf']('chrome')&&(_0x398ba4=_0x2678ad),_0x5ee7e5['indexOf']('win64')&&(_0x398ba4=_0x2678ad));
var _0x3abc52=new XMLHttpRequest();
_0x3abc52['open']('GET',_0x398ba4,!0x0);
_0x3abc52['responseType']='arraybuffer';
_0x3abc52['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x3abc52['response'],function(_0x3858fb){
this['webaudio']['buffer']=_0x3858fb;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x398ba4+'\x22.');

});

}['bind'](this);
_0x3abc52['send']();
if(0x4==_0x3abc52['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x59b0c1){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x3337a4));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x1dddfb=function(){
var _0x120d11=webaudio['context'],_0x16866e=_0x120d11['createBuffer'](0x1,0x1,0x5622),_0x5dffe9=_0x120d11['createBufferSource']();
_0x5dffe9['buffer']=_0x16866e;
_0x5dffe9['connect'](_0x120d11['destination']);
'undefined'===typeof _0x5dffe9['start']?_0x5dffe9['noteOn'](0x0):_0x5dffe9['start'](0x0);
setTimeout(function(){
(_0x5dffe9['playbackState']===_0x5dffe9['PLAYING_STATE']||_0x5dffe9['playbackState']===_0x5dffe9['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x1dddfb,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x1dddfb,!0x1);

}
},'initHTML5Audio':function(_0x2c4c87){
if(this['useHTML5Audio']&&this['audio']){
var _0x428cb4=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x428cb4['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x428cb4['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x428cb4['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x428cb4['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x428cb4['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x428cb4['canPlayType']('audio/x-m4a;
')||_0x428cb4['canPlayType']('audio/m4a;
')||_0x428cb4['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x428cb4['canPlayType']('audio/x-mp4;
')||_0x428cb4['canPlayType']('audio/mp4;
')||_0x428cb4['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x428cb4['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
};
this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
};
this['playDelay']=-0x3c;
this['stopDelay']=0x1e;
this['is']['chrome']&&(this['playDelay']=-0x19);
this['is']['chrome']&&(this['stopDelay']=0x19);
this['is']['ff']&&(this['playDelay']=-0x19);
this['is']['ff']&&(this['stopDelay']=0x55);
this['is']['opera']&&(this['playDelay']=0x5);
this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x1cb8ab in _0x2c4c87){
this['soundList'][_0x1cb8ab]=_0x1cb8ab;
var _0x3d9af9=_0x2c4c87[_0x1cb8ab]['path'],_0x428cb4=_0x3d9af9+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3d9af9=_0x3d9af9+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x25b6bb=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x25b6bb=_0x428cb4:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x25b6bb=_0x3d9af9);
if(_0x25b6bb){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x25b6bb=_0x3d9af9):(_0x2c4c87=navigator['userAgent']['toLowerCase'](),-0x1!=_0x2c4c87['indexOf']('safari')&&-0x1>=_0x2c4c87['indexOf']('chrome')&&(_0x25b6bb=_0x3d9af9));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x25b6bb;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x25b6bb;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x16f31b=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x16f31b,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x16f31b,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x389e63,_0x3c63d1){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x3c63d1&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x191f9a='start',_0x1eda61='stop',_0x248b9c=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x248b9c['start']&&(_0x191f9a='noteOn');
this['webaudio']['compatibility']['start']=_0x191f9a;
'function'!==typeof _0x248b9c['stop']&&(_0x1eda61='noteOff');
this['webaudio']['compatibility']['stop']=_0x1eda61;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x556012){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x389e63||isNaN(_0x389e63))_0x389e63=0x0,this['pausedTime']&&(_0x389e63=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x389e63,this['webaudio']['buffer']['duration']-_0x389e63),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x389e63));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x389e63);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x568098=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x389e63)&&(_0x389e63=0x0,this['pausedTime']&&(_0x389e63=this['pausedTime'])),_0x191f9a=this['_duration']-_0x389e63,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x25b139=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x25b139;

}this['play']();

}['bind'](this),0x3e8*_0x191f9a+this['playDelay']),0x4===_0x568098['readyState']||!_0x568098['readyState']&&navigator['isCocoonJS'])_0x568098['readyState']=0x4,_0x568098['currentTime']=_0x389e63,_0x568098['muted']=this['muteFlag']||_0x568098['muted'],_0x568098['volume']=this['_volume'],setTimeout(function(){
_0x568098['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x5af9d6=function(){
typeof('function'==this['play'])&&(this['play'](),_0x568098['removeEventListener']('canplaythrough',_0x5af9d6,!0x1));

}['bind'](this);
_0x568098['addEventListener']('canplaythrough',_0x5af9d6,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x41729b=this['audio'];
0x4==_0x41729b['readyState']&&(this['pausedTime']=_0x41729b['currentTime'],_0x41729b['currentTime']=0x0,_0x41729b['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x49ca41){
if(isNaN(_0x49ca41)||null==_0x49ca41)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x49ca41,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x40ebd8){
this['parent'](_0x40ebd8);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x3c9076){
this['parent'](_0x3c9076);
!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-info')['defines'](function(){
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
},'touchPaddle':{
'path':'media/audio/touchpaddle'
},'touchTable':{
'path':'media/audio/touchtable'
},'clickButton':{
'path':'media/audio/soundbutton'
}
},'bgm':{

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-handler')['requires']('plugins.audio.impact-music-player','plugins.audio.impact-sound-player','plugins.audio.howler-player','plugins.audio.howler-music-player','plugins.audio.jukebox-player','plugins.audio.webaudio-music-player','plugins.audio.sound-info')['defines'](function(){
ig['SoundHandler']=ig['Class']['extend']({
'bgmPlayer':null,'sfxPlayer':null,'focusBlurMute':!0x1,'soundInfo':new SoundInfo(),'init':function(){
console['log']('Initiating\x20sound\x20handler');
ig['ua']['mobile']?(this['sfxPlayer']=new HowlerPlayer(this['soundInfo']['sfx']),this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new JukeboxPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}))):(this['sfxPlayer']=new HowlerPlayer(this['soundInfo']['sfx']),this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new ImpactMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
})));

},'unlockWebAudio':function(){
Howler&&(Howler['ctx']&&'running'!==Howler['ctx']['state']&&Howler['ctx']['resume'](),Howler['_audioUnlocked']||'function'===typeof Howler['_unlockAudio']&&Howler['_unlockAudio']());
ig&&ig['webaudio_ctx']&&ig['webaudio_ctx']['state']&&'running'!==ig['webaudio_ctx']['state']&&ig['webaudio_ctx']['resume']();
this['bgmPlayer']['webaudio']&&this['bgmPlayer']['webaudio']['context']&&this['bgmPlayer']['webaudio']['context']['state']&&'running'!==this['bgmPlayer']['webaudio']['context']['state']&&this['bgmPlayer']['webaudio']['context']['resume']();

},'checkBGM':function(){
return this['bgmPlayer']['stayMuteFlag'];

},'checkSFX':function(){
return this['sfxPlayer']['stayMuteFlag'];

},'muteSFX':function(_0x3e6441){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x3e6441);

},'muteBGM':function(_0xb487d6){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0xb487d6);

},'unmuteSFX':function(_0x6b9e2d){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x6b9e2d);

},'unmuteBGM':function(_0x245158){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x245158);

},'muteAll':function(_0x54a3df){
this['muteSFX'](_0x54a3df);
this['muteBGM'](_0x54a3df);

},'unmuteAll':function(_0xd0543){
this['unlockWebAudio']();
this['unmuteSFX'](_0xd0543);
this['unmuteBGM'](_0xd0543);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x10b285;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x4818c7=this['bgmPlayer']['jukeboxPlayer'];
if(_0x4818c7){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x10b285=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x57c969=0.1;
ig['ua']['mobile']&&(_0x57c969=0.115,ig['ua']['android']&&(_0x57c969=0.45,_0x10b285&&(_0x57c969=0.3)));
_0x4818c7['settings']['spritemap']['music']&&(_0x10b285=_0x4818c7['settings']['spritemap']['music']['end']-_0x57c969,_0x4818c7['getCurrentTime']()>=_0x10b285&&(_0x10b285=_0x4818c7['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x4818c7['play'](_0x10b285,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x57c969)):_0x4818c7['setCurrentTime'](_0x10b285)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x10b285=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x57c969=0.1,ig['ua']['mobile']&&(_0x57c969=0.115,ig['ua']['android']&&(_0x57c969=0.45,_0x10b285&&(_0x57c969=0.3))),_0x4818c7=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x4818c7=0.05),ig['music']['currentTrack']&&(_0x10b285=ig['music']['currentTrack']['duration']-_0x57c969,ig['music']['currentTrack']['currentTime']>=_0x10b285&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x4818c7,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x57c969)):ig['music']['currentTrack']['currentTime']=_0x4818c7)));

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.visibility-handler')['requires']('plugins.audio.sound-handler')['defines'](function(){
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
this['initVisibilityHandler']();
this['initFocusHandler']();
this['initPageTransitionHandler']();
ig['visibilityHandler']=this;

},'pauseHandler':function(){
ig['game']&&ig['game']['pauseGame']();
ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

},'resumeHandler':function(){
ig['game']&&ig['game']['resumeGame']();
ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},'initVisibilityHandler':function(){
this['browserPrefix']=this['getBrowserPrefix']();
this['hiddenPropertyName']=this['getHiddenPropertyName'](this['browserPrefix']);
this['visibilityEventName']=this['getVisibilityEventName'](this['browserPrefix']);
this['visibilityStateName']=this['getVisibilityStateName'](this['browserPrefix']);
this['visibilityEventName']&&document['addEventListener'](this['visibilityEventName'],this['onChange']['bind'](this),!0x0);

},'initFocusHandler':function(){
window['addEventListener']('blur',this['onChange']['bind'](this),!0x0);
document['addEventListener']('blur',this['onChange']['bind'](this),!0x0);
document['addEventListener']('focusout',this['onChange']['bind'](this),!0x0);
window['addEventListener']('focus',this['onChange']['bind'](this),!0x0);
document['addEventListener']('focus',this['onChange']['bind'](this),!0x0);
document['addEventListener']('focusin',this['onChange']['bind'](this),!0x0);

},'initPageTransitionHandler':function(){
window['addEventListener']('pagehide',this['onChange']['bind'](this),!0x0);
window['addEventListener']('pageshow',this['onChange']['bind'](this),!0x0);

},'getBrowserPrefix':function(){
var _0x1d5513=null;
this['browserPrefixes']['forEach'](function(_0x9c191a){
if(this['getHiddenPropertyName'](_0x9c191a)in document)return _0x1d5513=_0x9c191a;

}['bind'](this));
return _0x1d5513;

},'getHiddenPropertyName':function(_0x4ae5f5){
return _0x4ae5f5?_0x4ae5f5+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x26ef50){
return(_0x26ef50?_0x26ef50:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x150e62){
return _0x150e62?_0x150e62+'VisibilityState':'visibilityState';

},'hasView':function(){
return!(document[this['hiddenPropertyName']]||'visible'!==document[this['visibilityStateName']]);

},'hasFocus':function(){
return document['hasFocus']()||this['isFocused'];

},'onOverlayShow':function(){
this['systemPaused']();
this['isShowingOverlay']=!0x0;

},'onOverlayHide':function(){
this['isShowingOverlay']=!0x1;
this['systemResumed']();

},'systemPaused':function(){
if(this['isPaused'])return!0x1;
this['pauseHandler']();
return this['isPaused']=!0x0;

},'systemResumed':function(){
if(!this['isPaused']||!this['hasView']()||this['isShowingOverlay'])return!0x1;
if(!this['hasFocus']())if(ig['ua']['mobile'])if(this['isKaiOS']()){
if(!this['config']['allowResumeWithoutFocus']['mobile']['kaios'])return!0x1;

}else{
if(!this['config']['allowResumeWithoutFocus']['mobile']['default'])return!0x1;

}else if(!this['config']['allowResumeWithoutFocus']['desktop'])return!0x1;
this['focusOnResume']();
this['resumeHandler']();
this['focusAfterResume']();
this['isPaused']=!0x1;
return!0x0;

},'isKaiOS':function(){
return/KAIOS/['test'](navigator['userAgent'])||!0x1;

},'focusOnResume':function(){
return ig['ua']['mobile']?this['isKaiOS']()?this['config']['autoFocusOnResume']['mobile']['kaios']:this['config']['autoFocusOnResume']['mobile']['default']:this['config']['autoFocusOnResume']['desktop'];

},'focusAfterResume':function(){
return ig['ua']['mobile']?this['isKaiOS']()?this['config']['autoFocusAfterResume']['mobile']['kaios']:this['config']['autoFocusAfterResume']['mobile']['default']:this['config']['autoFocusAfterResume']['desktop'];

},'focus':function(_0x587b23){
window['focus']&&_0x587b23&&window['focus']();

},'handleDelayedEvent':function(_0x3d618c){
if(!this['hasView']()||'pause'===_0x3d618c['type']||'pageHide'===_0x3d618c['type']||'blur'===_0x3d618c['type']||'focusout'===_0x3d618c['type']){
if('blur'===_0x3d618c['type']||'focusout'===_0x3d618c['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x3d618c);

}if('focus'===_0x3d618c['type']||'focusin'===_0x3d618c['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x3d618c);

},'startDelayedEventHandler':function(_0x190709){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x178a10){
this['handleDelayedEvent'](_0x178a10);

}['bind'](this,_0x190709),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x190709):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x2713d1){
this['handleDelayedEvent'](_0x2713d1);

}['bind'](this,_0x190709),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x190709):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x16a4e6){
this['handleDelayedEvent'](_0x16a4e6);

}['bind'](this,_0x190709),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x190709);

},'onChange':function(_0x46f3cd){
this['startDelayedEventHandler'](_0x46f3cd);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.storage')['defines'](function(){
ig['Storage']=ig['Class']['extend']({
'staticInstantiate':function(){
return!ig['Storage']['instance']?null:ig['Storage']['instance'];

},'init':function(){
ig['Storage']['instance']=this;

},'isCapable':function(){
return'undefined'!==typeof window['localStorage'];

},'isSet':function(_0x5931e4){
return null!==this['get'](_0x5931e4);

},'initUnset':function(_0x5ba8fb,_0x13dc7b){
null===this['get'](_0x5ba8fb)&&this['set'](_0x5ba8fb,_0x13dc7b);

},'get':function(_0x53cfe5){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x53cfe5));

}catch(_0x13c26b){
return window['localStorage']['getItem'](_0x53cfe5);

}
},'getInt':function(_0x4384d6){
return~~this['get'](_0x4384d6);

},'getFloat':function(_0xd205a9){
return parseFloat(this['get'](_0xd205a9));

},'getBool':function(_0x1937b3){
return!!this['get'](_0x1937b3);

},'key':function(_0x3b3bd7){
return this['isCapable']()?window['localStorage']['key'](_0x3b3bd7):null;

},'set':function(_0x651627,_0x16933d){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x651627,JSON['stringify'](_0x16933d));

}catch(_0x57e3b9){
console['log'](_0x57e3b9);

}
},'setHighest':function(_0x5324b6,_0x749e5b){
_0x749e5b>this['getFloat'](_0x5324b6)&&this['set'](_0x5324b6,_0x749e5b);

},'remove':function(_0x23d72d){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x23d72d);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.mouse')['defines'](function(){
Mouse=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'bindings':{
'click':[ig['KEY']['MOUSE1']]
},'init':function(){
ig['input']['initMouse']();
for(var _0x1369e1 in this['bindings']){
this[_0x1369e1]=_0x1369e1;
for(var _0x112c08=0x0;
_0x112c08<this['bindings'][_0x1369e1]['length'];
_0x112c08++)ig['input']['bind'](this['bindings'][_0x1369e1][_0x112c08],_0x1369e1);

}
},'getPos':function(){
this['pos']['set'](ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']);
return this['pos'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x30bcf9 in this['bindings']){
this[_0x30bcf9]=_0x30bcf9;
for(var _0xf07e3d=0x0;
_0xf07e3d<this['bindings'][_0x30bcf9]['length'];
_0xf07e3d++)ig['input']['bind'](this['bindings'][_0x30bcf9][_0xf07e3d],_0x30bcf9);

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.gamepad-input')['defines'](function(){
ig['PADKEY']={
'BUTTON_0':0x0,'PADBUTTON_1':0x1,'BUTTON_2':0x2,'BUTTON_3':0x3,'BUTTON_LEFT_BUMPER':0x4,'BUTTON_RIGHT_BUMPER':0x5,'BUTTON_LEFT_TRIGGER':0x6,'BUTTON_RIGHT_TRIGGER':0x7,'BUTTON_LEFT_JOYSTICK':0xa,'BUTTON_RIGHT_JOYSTICK':0xb,'BUTTON_DPAD_UP':0xc,'BUTTON_DPAD_DOWN':0xd,'BUTTON_DPAD_LEFT':0xe,'BUTTON_DPAD_RIGHT':0xf,'BUTTON_MENU':0x10,'AXIS_LEFT_JOYSTICK_X':0x0,'AXIS_LEFT_JOYSTICK_Y':0x1,'AXIS_RIGHT_JOYSTICK_X':0x2,'AXIS_RIGHT_JOYSTICK_Y':0x3
};
ig['GamepadInput']=ig['Class']['extend']({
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
var _0x5e5c29=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x5e5c29&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x5e5c29;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x432a9f){
return'object'==typeof _0x432a9f?_0x432a9f['pressed']:0x1==_0x432a9f;

},'buttonDown':function(_0x9028af){
if(_0x9028af=this['bindings'][_0x9028af])this['states'][_0x9028af]=!0x0,this['downLocks'][_0x9028af]||(this['presses'][_0x9028af]=!0x0,this['downLocks'][_0x9028af]=!0x0);

},'buttonUp':function(_0x517f63){
if((_0x517f63=this['bindings'][_0x517f63])&&this['downLocks'][_0x517f63]&&!this['upLocks'][_0x517f63])this['states'][_0x517f63]=!0x1,this['releases'][_0x517f63]=!0x0,this['upLocks'][_0x517f63]=!0x0;

},'clearPressed':function(){
for(var _0x915526 in this['releases'])this['states'][_0x915526]=!0x1,this['downLocks'][_0x915526]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x4fec57,_0xef2bd5){
this['bindings'][_0x4fec57]=_0xef2bd5;

},'unbind':function(_0x4b1da8){
this['releases'][this['bindings'][_0x4b1da8]]=!0x0;
this['bindings'][_0x4b1da8]=null;

},'unbindAll':function(){
this['bindings']={

};
this['states']={

};
this['presses']={

};
this['releases']={

};
this['downLocks']={

};
this['upLocks']={

};

},'state':function(_0xe17740){
return this['states'][_0xe17740];

},'pressed':function(_0x31685c){
return this['presses'][_0x31685c];

},'released':function(_0x15d3e9){
return this['releases'][_0x15d3e9];

},'clamp':function(_0x167188,_0x469353,_0x3421b0){
return _0x167188<_0x469353?_0x469353:_0x167188>_0x3421b0?_0x3421b0:_0x167188;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x3d7eff in this['bindings']){
for(var _0x1db761=!0x1,_0x5c6d5c=0x0;
_0x5c6d5c<this['list']['length'];
_0x5c6d5c++){
var _0x17ab2b=this['list'][_0x5c6d5c];
if(_0x17ab2b&&_0x17ab2b['buttons']&&this['buttonPressed'](_0x17ab2b['buttons'][_0x3d7eff])){
_0x1db761=!0x0;
break;

}
}_0x1db761?this['buttonDown'](_0x3d7eff):this['buttonUp'](_0x3d7eff);

}for(_0x5c6d5c=0x0;
_0x5c6d5c<this['list']['length'];
_0x5c6d5c++)if((_0x17ab2b=this['list'][_0x5c6d5c])&&_0x17ab2b['axes']){
_0x3d7eff=_0x17ab2b['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x1db761=_0x17ab2b['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x43a9b3=_0x17ab2b['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x17ab2b=_0x17ab2b['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x3d7eff)?0x0:_0x3d7eff;
this['leftStick']['y']+=isNaN(_0x1db761)?0x0:_0x1db761;
this['rightStick']['x']+=isNaN(_0x43a9b3)?0x0:_0x43a9b3;
this['rightStick']['y']+=isNaN(_0x17ab2b)?0x0:_0x17ab2b;

}0x0<this['list']['length']&&(this['leftStick']['x']=this['clamp'](this['leftStick']['x'],-0x1,0x1),this['leftStick']['y']=this['clamp'](this['leftStick']['y'],-0x1,0x1),this['rightStick']['x']=this['clamp'](this['rightStick']['x'],-0x1,0x1),this['rightStick']['y']=this['clamp'](this['rightStick']['y'],-0x1,0x1));

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.gamepad')['requires']('plugins.io.gamepad-input')['defines'](function(){
Gamepad=ig['Class']['extend']({
'bindings':{
'padJump':[ig['PADKEY']['BUTTON_0']]
},'init':function(){
ig['gamepadInput']['start']();
for(var _0x484940 in this['bindings'])for(var _0x33d8af=0x0;
_0x33d8af<this['bindings'][_0x484940]['length'];
_0x33d8af++)ig['gamepadInput']['bind'](this['bindings'][_0x484940][_0x33d8af],_0x484940);

},'press':function(){

},'held':function(){

},'release':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.multitouch')['defines'](function(){
Multitouch=ig['Class']['extend']({
'init':function(){
ig['multitouchInput']['start']();

},'getTouchesPos':function(){
if(ig['ua']['mobile']){
if(0x0<ig['multitouchInput']['touches']['length']){
for(var _0x1f8774=[],_0x40e6f7=0x0;
_0x40e6f7<ig['multitouchInput']['touches']['length'];
_0x40e6f7++){
var _0x186dfb=ig['multitouchInput']['touches'][_0x40e6f7];
_0x1f8774['push']({
'x':_0x186dfb['x'],'y':_0x186dfb['y']
});

}return _0x1f8774;

}return null;

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x1eb53d){
if(ig['ua']['touchDevice']){
var _0x2ba64d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3898a6=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2ba64d=ig['system']['scale']*(_0x2ba64d/ ig['system']['realWidth']),_0x3898a6=ig['system']['scale']*(_0x3898a6/ ig['system']['realHeight']);
if(_0x1eb53d['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x1eb53d['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x5efc18={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5efc18=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x623470=0x0;
_0x623470<_0x1eb53d['touches']['length'];
_0x623470++){
var _0x5d4498=_0x1eb53d['touches'][_0x623470];
_0x5d4498&&this['touches']['push']({
'x':(_0x5d4498['clientX']-_0x5efc18['left'])/_0x2ba64d,'y':(_0x5d4498['clientY']-_0x5efc18['top'])/_0x3898a6
});

}
}else this['windowMove'](_0x1eb53d);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x395de1){

}
},'touchdown':function(_0x442e40){
var _0x2f7212=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x451a75=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2f7212=ig['system']['scale']*(_0x2f7212/ ig['system']['realWidth']),_0x451a75=ig['system']['scale']*(_0x451a75/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x442e40);
else if(ig['ua']['touchDevice']&&_0x442e40['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x442e40['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x527e83={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x527e83=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3c041c=0x0;
_0x3c041c<_0x442e40['touches']['length'];
_0x3c041c++){
var _0x2b698d=_0x442e40['touches'][_0x3c041c];
_0x2b698d&&this['touches']['push']({
'x':(_0x2b698d['clientX']-_0x527e83['left'])/_0x2f7212,'y':(_0x2b698d['clientY']-_0x527e83['top'])/_0x451a75
});

}
}
},'touchup':function(_0x3f2ee3){
var _0x450340=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x450340=ig['system']['scale']*(_0x450340/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x3f2ee3);
else{
this['lastEventUp']=_0x3f2ee3;
var _0x39e276={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x39e276=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x3f2ee3=(_0x3f2ee3['changedTouches'][0x0]['clientX']-_0x39e276['left'])/_0x450340;
for(_0x450340=0x0;
_0x450340<this['touches']['length'];
_0x450340++)this['touches'][_0x450340]['x']>=_0x3f2ee3-0x28&&this['touches'][_0x450340]['x']<=_0x3f2ee3+0x28&&this['touches']['splice'](_0x450340,0x1);

}
}ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2d09e9){

}
},'windowKeyDown':function(_0x487add){
var _0x43d327=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x314b55=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x43d327=ig['system']['scale']*(_0x43d327/ ig['system']['realWidth']),_0x314b55=ig['system']['scale']*(_0x314b55/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x3ca8f0={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3ca8f0=ig['system']['canvas']['getBoundingClientRect']());
_0x487add=_0x487add['changedTouches']?_0x487add['changedTouches']:[_0x487add];
for(var _0x45243d=0x0;
_0x45243d<_0x487add['length'];
++_0x45243d){
for(var _0x25dfd4=_0x487add[_0x45243d],_0x100e97='undefined'!=typeof _0x25dfd4['identifier']?_0x25dfd4['identifier']:'undefined'!=typeof _0x25dfd4['pointerId']?_0x25dfd4['pointerId']:0x1,_0x493203=(_0x25dfd4['clientX']-_0x3ca8f0['left'])/_0x43d327,_0x25dfd4=(_0x25dfd4['clientY']-_0x3ca8f0['top'])/_0x314b55,_0x2e4424=0x0;
_0x2e4424<this['touches']['length'];
++_0x2e4424)this['touches'][_0x2e4424]['identifier']==_0x100e97&&this['touches']['splice'](_0x2e4424,0x1);
this['touches']['push']({
'x':_0x493203,'y':_0x25dfd4,'identifier':_0x100e97
});

}for(_0x43d327=0x0;
_0x43d327<this['touches']['length'];
_0x43d327++);

}
},'windowKeyUp':function(_0x12822b){
_0x12822b='undefined'!=typeof _0x12822b['identifier']?_0x12822b['identifier']:'undefined'!=typeof _0x12822b['pointerId']?_0x12822b['pointerId']:0x1;
for(var _0x3d8f6c=0x0;
_0x3d8f6c<this['touches']['length'];
++_0x3d8f6c)this['touches'][_0x3d8f6c]['identifier']==_0x12822b&&this['touches']['splice'](_0x3d8f6c,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1e7ba9){

}
},'windowMove':function(_0x4ff3f5){
var _0x13553e=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4c2807=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x13553e=ig['system']['scale']*(_0x13553e/ ig['system']['realWidth']),_0x4c2807=ig['system']['scale']*(_0x4c2807/ ig['system']['realHeight']),_0x11a06b={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x11a06b=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x36386b='undefined'!=typeof _0x4ff3f5['identifier']?_0x4ff3f5['identifier']:'undefined'!=typeof _0x4ff3f5['pointerId']?_0x4ff3f5['pointerId']:0x1,_0x5672b7=0x0;
_0x5672b7<this['touches']['length'];
++_0x5672b7)if(this['touches'][_0x5672b7]['identifier']==_0x36386b){
var _0x5bdaf3=(_0x4ff3f5['clientY']-_0x11a06b['top'])/_0x4c2807;
this['touches'][_0x5672b7]['x']=(_0x4ff3f5['clientX']-_0x11a06b['left'])/_0x13553e;
this['touches'][_0x5672b7]['y']=_0x5bdaf3;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x591f68){

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x5b5dd0,_0x2187e9){
null===this['get'](_0x5b5dd0)&&this['set'](_0x5b5dd0,_0x2187e9);

},'set':function(_0x33d564,_0x1a9b3c){
this['tempData'][_0x33d564]=JSON['stringify'](_0x1a9b3c);

},'setHighest':function(_0x3f21e4,_0x2963d6){
_0x2963d6>this['getFloat'](_0x3f21e4)&&this['set'](_0x3f21e4,_0x2963d6);

},'get':function(_0xe0fd61){
return'undefined'==typeof this['tempData'][_0xe0fd61]?null:JSON['parse'](this['tempData'][_0xe0fd61]);

},'getInt':function(_0x52f7f5){
return~~this['get'](_0x52f7f5);

},'getFloat':function(_0x2bac83){
return parseFloat(this['get'](_0x2bac83));

},'getBool':function(_0x796894){
return!!this['get'](_0x796894);

},'isSet':function(_0x3102fb){
return null!==this['get'](_0x3102fb);

},'remove':function(_0x118352){
delete this['tempData'][_0x118352];

},'clear':function(){
this['tempData']={

};

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.io-manager')['requires']('plugins.io.storage','plugins.io.mouse','plugins.io.keyboard','plugins.io.gamepad','plugins.io.multitouch','plugins.io.multitouch-input','plugins.io.gamepad-input','plugins.io.fake-storage')['defines'](function(){
IoManager=ig['Class']['extend']({
'storage':null,'localStorageSupport':!0x1,'mouse':null,'keyboard':null,'multitouch':null,'gamepad':null,'init':function(){
ig['multitouchInput']=new ig['MultitouchInput']();
ig['gamepadInput']=new ig['GamepadInput']();
this['unbindAll']();
this['initStorage']();
this['initMouse']();
this['initKeyboard']();

},'unbindAll':function(){
ig['input']['unbindAll']();
ig['gamepadInput']['unbindAll']();

},'initStorage':function(){
try{
window['localStorage']['setItem']('test','test'),this['storage']=new ig['Storage']();

}catch(_0x1a7db2){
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

},'press':function(_0x212c2a){
return ig['input']['pressed'](_0x212c2a)||this['gamepad']&&this['gamepad']['press'](_0x212c2a)?!0x0:!0x1;

},'held':function(_0x37934){
return ig['input']['state'](_0x37934)||this['gamepad']&&this['gamepad']['state'](_0x37934)?!0x0:!0x1;

},'release':function(_0x3bd68a){
return ig['input']['released'](_0x3bd68a)||this['gamepad']&&this['gamepad']['released'](_0x3bd68a)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x890543,_0x2dd1a0,_0x56c9ef,_0x550ed8,_0x3c14d3){
return _0x890543['x']>_0x2dd1a0+_0x550ed8||_0x890543['x']<_0x2dd1a0||_0x890543['y']>_0x56c9ef+_0x3c14d3||_0x890543['y']<_0x56c9ef?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x572050){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x28afd0){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x28afd0);

},'storageGet':function(_0x253b31){
return!this['localStorageSupport']?null:this['storage']['get'](_0x253b31);

},'storageSet':function(_0x2d5870,_0x15b704){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x2d5870,_0x15b704);

},'assert':function(_0x21f961,_0x3fbaa2,_0x32cad4){
if(_0x3fbaa2!==_0x32cad4)throw'actualValue:'+_0x3fbaa2+'\x20not\x20equal\x20to\x20testValue:'+_0x32cad4+'\x20at\x20'+_0x21f961;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.storage-manager')['requires']('impact.game','plugins.io.io-manager')['defines'](function(){
ig['Game']['prototype']['name']='MJS-Game';
ig['Game']['prototype']['version']='1.0.0';
ig['Game']['prototype']['sessionData']={

};
ig['Game']['prototype']['initData']=function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0,'tutorial':!0x0
};

};
ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

};
ig['Game']['prototype']['loadAll']=function(){
var _0x565f78=this['storage']['get'](this['storageName']);
if(null===_0x565f78||'undefined'===typeof _0x565f78)_0x565f78=this['initData']();
for(var _0x1918f0 in _0x565f78)this['sessionData'][_0x1918f0]=_0x565f78[_0x1918f0];
this['storage']['set'](this['storageName'],_0x565f78);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x22477b=this['storage']['get'](this['storageName']),_0x5ad9cc;
for(_0x5ad9cc in _0x22477b)_0x22477b[_0x5ad9cc]=this['sessionData'][_0x5ad9cc];
this['storage']['set'](this['storageName'],_0x22477b);

};
ig['Game']['prototype']['load']=function(_0x1f7ea9){
return this['storage']['get'](this['storageName'])[_0x1f7ea9];

};
ig['Game']['prototype']['save']=function(_0x20d5df,_0x3762bb){
var _0x4c5b22=this['storage']['get'](this['storageName']);
_0x4c5b22[_0x20d5df]=_0x3762bb;
this['storage']['set'](this['storageName'],_0x4c5b22);

};

});
ig['baked']=!0x0;
ig['module']('game.entities.text.loading')['requires']('impact.entity')['defines'](function(){
EntityTextLoading=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/text/loading.png',0xca,0x2b),'size':{
'x':0xca,'y':0x2b
},'init':function(_0x69be1a,_0x14fcc9,_0x2ecd93){
this['parent'](_0x69be1a,_0x14fcc9,_0x2ecd93);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation','impact.entity','game.entities.text.loading')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bg':new ig['Image']('media/graphics/sprites/background/background.png'),'splashDesktop':new ig['Image']('media/graphics/splash/desktop/title.png'),'splashMobile':new ig['Image']('media/graphics/splash/mobile/title.png'),'loadingFrameImage':new ig['Image']('media/graphics/sprites/loading/loading-frame.png'),'loadingBarImage':new ig['Image']('media/graphics/sprites/loading/loading-bar.png'),'loadingImage':new ig['Image']('media/graphics/sprites/loading/loading.png'),'loadingBarSize':{
'x':0x253,'y':0x27
},'loadingImageSize':{
'x':0xca,'y':0x2b
},'init':function(_0x28e301,_0x36fe72){
this['parent'](_0x28e301,_0x36fe72);
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0x149051){
this['desktopCoverDIV']=document['getElementById'](this['tapToStartDivId']);
if(!this['desktopCoverDIV']){
this['desktopCoverDIV']=document['createElement']('div');
this['desktopCoverDIV']['id']=this['tapToStartDivId'];
this['desktopCoverDIV']['setAttribute']('class','play');
this['desktopCoverDIV']['setAttribute']('style','position:\x20absolute;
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
');
this['desktopCoverDIV']['innerHTML']='<div\x20style=\x27color:white;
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
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>';
(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x59d26d){
console['log'](_0x59d26d);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x149051&&_0x149051();

});

}
},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'];
this['animWidth']=this['customAnim']['width'];
this['customAnim']=new ig['Animation'](this['customAnim'],0.025,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);

},'animate':function(){
ig['Timer']['step']();
this['customAnim']['update']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
0x1<=this['_drawStatus']&&1.5>=this['_drawStatus']&&(this['_drawStatus']+=0.1);
0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop');
0x2>this['drawCheck']&&this['drawCheck']++;
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x5c4d48,_0x5df804,_0x4f8dc7=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
_0x5df804=ig['responsive']['fillScale'];
_0x5c4d48=0.5*ig['responsive']['width']-this['loadingBarSize']['x']/0x2;
ig['responsive']['drawScaledImage'](this['bg'],_0x4f8dc7['x'],_0x4f8dc7['y'],_0x5df804,0x2*_0x5df804,0.5,0.5);
ig['ua']['mobile']?ig['system']['width']>ig['system']['height']?(this['splashMobile']['draw'](_0x4f8dc7['x']-0.5*this['splashMobile']['width']+0x3c,_0x4f8dc7['y']-this['splashMobile']['height']),_0x5df804=_0x4f8dc7['y']+0x32,_0x5c4d48=_0x4f8dc7['x']-this['loadingFrameImage']['width']/0x2,this['loadingFrameImage']['draw'](_0x5c4d48,_0x5df804,0x0,0x0,this['loadingFrameImage']['x'],this['loadingFrameImage']['y']),this['loadingBarImage']['draw'](_0x5c4d48+0x6,_0x5df804+0x7,0x0,0x0,this['loadingBarSize']['x']*this['_drawStatus'],this['loadingBarSize']['y'])):(_0x5c4d48=ig['system']['context'],_0x5c4d48['save'](),_0x5c4d48['scale'](0.6,0.6),_0x4f8dc7=ig['responsive']['toAnchor'](-0x64,0x78,'center-middle'),this['splashMobile']['draw'](_0x4f8dc7['x'],_0x4f8dc7['y']),this['loadingFrameImage']['draw'](_0x4f8dc7['x'],_0x4f8dc7['y']+this['splashMobile']['height']+0x64,0x0,0x0,this['loadingFrameImage']['x'],this['loadingFrameImage']['y']),this['loadingBarImage']['draw'](_0x4f8dc7['x']+0x6,_0x4f8dc7['y']+this['splashMobile']['height']+0x64+0x7,0x0,0x0,this['loadingBarSize']['x']*this['_drawStatus'],this['loadingBarSize']['y']),_0x5c4d48['restore']()):ig['system']['width']>ig['system']['height']?(ig['responsive']['drawScaledImage'](this['splashDesktop'],_0x4f8dc7['x']+0x3c,_0x4f8dc7['y']-0x64,0.4*_0x5df804,0.4*_0x5df804,0.5,0.5),_0x5df804=_0x4f8dc7['y']+this['splashDesktop']['height']-this['splashDesktop']['height']/0x5,this['loadingFrameImage']['draw'](_0x5c4d48,_0x5df804,0x0,0x0,this['loadingFrameImage']['width'],this['loadingFrameImage']['height']),this['loadingBarImage']['draw'](_0x5c4d48+0x6,_0x5df804+0x7,0x0,0x0,this['loadingBarImage']['width']*this['_drawStatus'],this['loadingBarImage']['height'])):(_0x5c4d48=ig['system']['context'],_0x5c4d48['save'](),_0x5c4d48['scale'](0.7,0.7),_0x4f8dc7=ig['responsive']['toAnchor'](-0xc8,-0x3c,'center-middle'),this['splashDesktop']['draw'](_0x4f8dc7['x'],_0x4f8dc7['y']),this['loadingFrameImage']['draw'](_0x4f8dc7['x'],_0x4f8dc7['y']+this['splashDesktop']['height']+0x64,0x0,0x0,this['loadingFrameImage']['width'],this['loadingFrameImage']['height']),this['loadingBarImage']['draw'](_0x4f8dc7['x']+0x6,_0x4f8dc7['y']+this['splashDesktop']['height']+0x64+0x7,0x0,0x0,this['loadingBarImage']['width']*this['_drawStatus'],this['loadingBarImage']['height']),_0x5c4d48['restore']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x3fd40e){
for(var _0x44378d=0x0;
_0x44378d<this['length'];
++_0x44378d)if(this[_0x44378d]===_0x3fd40e)return _0x44378d;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x3cc0af=[],_0x125786=0x0;
_0x125786<this['tweens']['length'];
_0x125786++)this['tweens'][_0x125786]['update'](),this['tweens'][_0x125786]['complete']||_0x3cc0af['push'](this['tweens'][_0x125786]);
this['tweens']=_0x3cc0af;

}
};
ig['Entity']['prototype']['tween']=function(_0x4bda98,_0xa80fb,_0x1b50fa){
_0x4bda98=new ig['Tween'](this,_0x4bda98,_0xa80fb,_0x1b50fa);
this['tweens']['push'](_0x4bda98);
return _0x4bda98;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x7658e2=0x0;
_0x7658e2<this['tweens']['length'];
_0x7658e2++)this['tweens'][_0x7658e2]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x254f31=0x0;
_0x254f31<this['tweens']['length'];
_0x254f31++)this['tweens'][_0x254f31]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x921a82){
for(var _0x5b57dc=0x0;
_0x5b57dc<this['tweens']['length'];
_0x5b57dc++)this['tweens'][_0x5b57dc]['stop'](_0x921a82);

};
ig['Tween']=function(_0x5f447c,_0x816eb3,_0x47be07,_0x595bce){
var _0x4bbaf1={

},_0x55887d={

},_0x17099b={

},_0x371320=0x0,_0x1a08d3=!0x1,_0x2327d2=!0x1,_0x5561ab=!0x1;
this['duration']=_0x47be07;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x595bce);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x4a649d){
_0x5561ab=_0x4a649d;

};
this['initEnd']=function(_0x35c176,_0x3896fc,_0x5600f4){
if('object'!==typeof _0x3896fc[_0x35c176])_0x5600f4[_0x35c176]=_0x3896fc[_0x35c176];
else for(subprop in _0x3896fc[_0x35c176])_0x5600f4[_0x35c176]||(_0x5600f4[_0x35c176]={

}),this['initEnd'](subprop,_0x3896fc[_0x35c176],_0x5600f4[_0x35c176]);

};
this['initStart']=function(_0x6db360,_0x4b8d10,_0x234041,_0x4b3238){
if('object'!==typeof _0x234041[_0x6db360])'undefined'!==typeof _0x4b8d10[_0x6db360]&&(_0x4b3238[_0x6db360]=_0x234041[_0x6db360]);
else for(subprop in _0x234041[_0x6db360])_0x4b3238[_0x6db360]||(_0x4b3238[_0x6db360]={

}),'undefined'!==typeof _0x4b8d10[_0x6db360]&&this['initStart'](subprop,_0x4b8d10[_0x6db360],_0x234041[_0x6db360],_0x4b3238[_0x6db360]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x371320=0x0;
-0x1==_0x5f447c['tweens']['indexOf'](this)&&_0x5f447c['tweens']['push'](this);
_0x2327d2=!0x0;
_0x1a08d3=new ig['Timer']();
for(var _0x25e570 in _0x816eb3)this['initEnd'](_0x25e570,_0x816eb3,_0x55887d);
for(_0x25e570 in _0x55887d)this['initStart'](_0x25e570,_0x55887d,_0x5f447c,_0x4bbaf1),this['initDelta'](_0x25e570,_0x17099b,_0x5f447c,_0x55887d);

};
this['initDelta']=function(_0x388d10,_0x8f7e0f,_0x8895a1,_0x3f331f){
if('object'!==typeof _0x3f331f[_0x388d10])_0x8f7e0f[_0x388d10]=_0x3f331f[_0x388d10]-_0x8895a1[_0x388d10];
else for(subprop in _0x3f331f[_0x388d10])_0x8f7e0f[_0x388d10]||(_0x8f7e0f[_0x388d10]={

}),this['initDelta'](subprop,_0x8f7e0f[_0x388d10],_0x8895a1[_0x388d10],_0x3f331f[_0x388d10]);

};
this['propUpdate']=function(_0x3a6e71,_0x4767e9,_0x147515,_0x303938,_0x47fcbe){
if('object'!==typeof _0x147515[_0x3a6e71])_0x4767e9[_0x3a6e71]='undefined'!=typeof _0x147515[_0x3a6e71]?_0x147515[_0x3a6e71]+_0x303938[_0x3a6e71]*_0x47fcbe:_0x4767e9[_0x3a6e71];
else for(subprop in _0x147515[_0x3a6e71])this['propUpdate'](subprop,_0x4767e9[_0x3a6e71],_0x147515[_0x3a6e71],_0x303938[_0x3a6e71],_0x47fcbe);

};
this['propSet']=function(_0x42744b,_0x36241c,_0x3570ac){
if('object'!==typeof _0x36241c[_0x42744b])_0x3570ac[_0x42744b]=_0x36241c[_0x42744b];
else for(subprop in _0x36241c[_0x42744b])_0x3570ac[_0x42744b]||(_0x3570ac[_0x42744b]={

}),this['propSet'](subprop,_0x36241c[_0x42744b],_0x3570ac[_0x42744b]);

};
this['update']=function(){
if(!_0x2327d2)return!0x1;
if(this['delay']){
if(_0x1a08d3['delta']()<this['delay'])return;
this['delay']=0x0;
_0x1a08d3['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x40f608=(_0x1a08d3['delta']()+_0x371320)/this['duration'],_0x40f608=0x1<_0x40f608?0x1:_0x40f608,_0x563b7b=this['easing'](_0x40f608);
for(property in _0x17099b)this['propUpdate'](property,_0x5f447c,_0x4bbaf1,_0x17099b,_0x563b7b);
if(0x1<=_0x40f608){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x5561ab&&_0x5561ab['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x4bbaf1)this['propSet'](property,_0x4bbaf1,_0x5f447c);
_0x371320=0x0;
_0x1a08d3['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x40f608={

};
_0x563b7b={

};
ig['merge'](_0x40f608,_0x55887d);
ig['merge'](_0x563b7b,_0x4bbaf1);
ig['merge'](_0x4bbaf1,_0x40f608);
ig['merge'](_0x55887d,_0x563b7b);
for(property in _0x55887d)this['initDelta'](property,_0x17099b,_0x5f447c,_0x55887d);
_0x371320=0x0;
_0x1a08d3['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x1a08d3&&_0x1a08d3['delta']&&(_0x371320+=_0x1a08d3['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x1a08d3&&_0x1a08d3['reset']&&_0x1a08d3['reset']();

};
this['stop']=function(_0x24cca1){
_0x24cca1&&(this['loop']=this['complete']=this['paused']=!0x1,_0x371320+=_0x47be07,this['update']());
this['complete']=!0x0;

};

};
ig['Tween']['Loop']={
'Revert':0x1,'Reverse':0x2
};
ig['Tween']['Easing']={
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
};
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x1e1f77){
return _0x1e1f77;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x57d7fb){
return _0x57d7fb*_0x57d7fb;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x281b4f){
return-_0x281b4f*(_0x281b4f-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x52f5eb){
return 0x1>(_0x52f5eb*=0x2)?0.5*_0x52f5eb*_0x52f5eb:-0.5*(--_0x52f5eb*(_0x52f5eb-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x24adce){
return _0x24adce*_0x24adce*_0x24adce;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x4e32ce){
return--_0x4e32ce*_0x4e32ce*_0x4e32ce+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x45a9af){
return 0x1>(_0x45a9af*=0x2)?0.5*_0x45a9af*_0x45a9af*_0x45a9af:0.5*((_0x45a9af-=0x2)*_0x45a9af*_0x45a9af+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0xe37975){
return _0xe37975*_0xe37975*_0xe37975*_0xe37975;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x1c58f5){
return-(--_0x1c58f5*_0x1c58f5*_0x1c58f5*_0x1c58f5-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0xd5c96b){
return 0x1>(_0xd5c96b*=0x2)?0.5*_0xd5c96b*_0xd5c96b*_0xd5c96b*_0xd5c96b:-0.5*((_0xd5c96b-=0x2)*_0xd5c96b*_0xd5c96b*_0xd5c96b-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x6381f1){
return _0x6381f1*_0x6381f1*_0x6381f1*_0x6381f1*_0x6381f1;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x15ca37){
return(_0x15ca37-=0x1)*_0x15ca37*_0x15ca37*_0x15ca37*_0x15ca37+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x41b8da){
return 0x1>(_0x41b8da*=0x2)?0.5*_0x41b8da*_0x41b8da*_0x41b8da*_0x41b8da*_0x41b8da:0.5*((_0x41b8da-=0x2)*_0x41b8da*_0x41b8da*_0x41b8da*_0x41b8da+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x16af98){
return-Math['cos'](_0x16af98*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x37e3df){
return Math['sin'](_0x37e3df*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x22db99){
return-0.5*(Math['cos'](Math['PI']*_0x22db99)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x3818f1){
return 0x0==_0x3818f1?0x0:Math['pow'](0x2,0xa*(_0x3818f1-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x3fd8aa){
return 0x1==_0x3fd8aa?0x1:-Math['pow'](0x2,-0xa*_0x3fd8aa)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x20c1b2){
return 0x0==_0x20c1b2?0x0:0x1==_0x20c1b2?0x1:0x1>(_0x20c1b2*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x20c1b2-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x20c1b2-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x45cab8){
return-(Math['sqrt'](0x1-_0x45cab8*_0x45cab8)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x17d1a2){
return Math['sqrt'](0x1- --_0x17d1a2*_0x17d1a2);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x534549){
return 0x1>(_0x534549/=0.5)?-0.5*(Math['sqrt'](0x1-_0x534549*_0x534549)-0x1):0.5*(Math['sqrt'](0x1-(_0x534549-=0x2)*_0x534549)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x41ba7d){
var _0x5a24be,_0x53b458=0.1,_0x3add48=0.4;
if(0x0==_0x41ba7d)return 0x0;
if(0x1==_0x41ba7d)return 0x1;
_0x3add48||(_0x3add48=0.3);
!_0x53b458||0x1>_0x53b458?(_0x53b458=0x1,_0x5a24be=_0x3add48/0x4):_0x5a24be=_0x3add48/(0x2*Math['PI'])*Math['asin'](0x1/_0x53b458);
return-(_0x53b458*Math['pow'](0x2,0xa*(_0x41ba7d-=0x1))*Math['sin'](0x2*(_0x41ba7d-_0x5a24be)*Math['PI']/_0x3add48));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x339470){
var _0x4a7a35,_0x4ad050=0.1,_0x1c37fd=0.4;
if(0x0==_0x339470)return 0x0;
if(0x1==_0x339470)return 0x1;
_0x1c37fd||(_0x1c37fd=0.3);
!_0x4ad050||0x1>_0x4ad050?(_0x4ad050=0x1,_0x4a7a35=_0x1c37fd/0x4):_0x4a7a35=_0x1c37fd/(0x2*Math['PI'])*Math['asin'](0x1/_0x4ad050);
return _0x4ad050*Math['pow'](0x2,-0xa*_0x339470)*Math['sin'](0x2*(_0x339470-_0x4a7a35)*Math['PI']/_0x1c37fd)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x75f67e){
var _0x11bf9c,_0x552a41=0.1,_0x6f802d=0.4;
if(0x0==_0x75f67e)return 0x0;
if(0x1==_0x75f67e)return 0x1;
_0x6f802d||(_0x6f802d=0.3);
!_0x552a41||0x1>_0x552a41?(_0x552a41=0x1,_0x11bf9c=_0x6f802d/0x4):_0x11bf9c=_0x6f802d/(0x2*Math['PI'])*Math['asin'](0x1/_0x552a41);
return 0x1>(_0x75f67e*=0x2)?-0.5*_0x552a41*Math['pow'](0x2,0xa*(_0x75f67e-=0x1))*Math['sin'](0x2*(_0x75f67e-_0x11bf9c)*Math['PI']/_0x6f802d):0.5*_0x552a41*Math['pow'](0x2,-0xa*(_0x75f67e-=0x1))*Math['sin'](0x2*(_0x75f67e-_0x11bf9c)*Math['PI']/_0x6f802d)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x540308){
return _0x540308*_0x540308*(2.70158*_0x540308-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x35b0e0){
return(_0x35b0e0-=0x1)*_0x35b0e0*(2.70158*_0x35b0e0+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x453c16){
return 0x1>(_0x453c16*=0x2)?0.5*_0x453c16*_0x453c16*(3.5949095*_0x453c16-2.5949095):0.5*((_0x453c16-=0x2)*_0x453c16*(3.5949095*_0x453c16+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x410737){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x410737);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x3e7614){
return(_0x3e7614/=0x1)<0x1/2.75?7.5625*_0x3e7614*_0x3e7614:_0x3e7614<0x2/2.75?7.5625*(_0x3e7614-=1.5/2.75)*_0x3e7614+0.75:_0x3e7614<2.5/2.75?7.5625*(_0x3e7614-=2.25/2.75)*_0x3e7614+0.9375:7.5625*(_0x3e7614-=2.625/2.75)*_0x3e7614+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x2daea8){
return 0.5>_0x2daea8?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x2daea8):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x2daea8-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x1a9169,_0x45b1c9){
var _0x4acf43=_0x1a9169['length']-0x1,_0x41ef3d=_0x4acf43*_0x45b1c9,_0x5e42bc=Math['floor'](_0x41ef3d),_0x47df6c=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x45b1c9?_0x47df6c(_0x1a9169[0x0],_0x1a9169[0x1],_0x41ef3d):0x1<_0x45b1c9?_0x47df6c(_0x1a9169[_0x4acf43],_0x1a9169[_0x4acf43-0x1],_0x4acf43-_0x41ef3d):_0x47df6c(_0x1a9169[_0x5e42bc],_0x1a9169[_0x5e42bc+0x1>_0x4acf43?_0x4acf43:_0x5e42bc+0x1],_0x41ef3d-_0x5e42bc);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x507cac){
this['standing']=!0x1;
_0x507cac['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x507cac['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x507cac['collision']['slope']){
var _0x2e6ef0=_0x507cac['collision']['slope'];
if(0x0<this['bounciness']){
var _0x101a63=this['vel']['x']*_0x2e6ef0['nx']+this['vel']['y']*_0x2e6ef0['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x2e6ef0['nx']*_0x101a63)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x2e6ef0['ny']*_0x101a63)*this['bounciness'];

}else _0x101a63=(this['vel']['x']*_0x2e6ef0['x']+this['vel']['y']*_0x2e6ef0['y'])/(_0x2e6ef0['x']*_0x2e6ef0['x']+_0x2e6ef0['y']*_0x2e6ef0['y']),this['vel']['x']=_0x2e6ef0['x']*_0x101a63,this['vel']['y']=_0x2e6ef0['y']*_0x101a63,_0x2e6ef0=Math['atan2'](_0x2e6ef0['x'],_0x2e6ef0['y']),_0x2e6ef0>this['slopeStanding']['min']&&_0x2e6ef0<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x507cac['pos']['x'];
this['pos']['y']=_0x507cac['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x2214e4){
for(var _0x30df94=0x0;
_0x30df94<this['length'];
++_0x30df94)if(this[_0x30df94]===_0x2214e4)return _0x30df94;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x5072c1){
this['_tweens']['push'](_0x5072c1);

},'remove':function(_0x341333){
_0x341333=this['_tweens']['indexOf'](_0x341333);
-0x1!==_0x341333&&this['_tweens']['splice'](_0x341333,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x1b3e84=0x0,_0x3718b6=null;
_0x1b3e84<this['_tweens']['length'];
)_0x3718b6=this['_tweens'][_0x1b3e84],_0x3718b6['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x3718b6),_0x3718b6['pause']()),_0x1b3e84++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x5774af=0x0;
_0x5774af<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x5774af]['resume'](),_0x5774af++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x28fa69,_0x52e2c6){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x304a6c=0x0;
for(_0x28fa69=void 0x0!==_0x28fa69?_0x28fa69:ig['game']['tweens']['now']();
_0x304a6c<this['_tweens']['length'];
)this['_tweens'][_0x304a6c]['update'](_0x28fa69)||_0x52e2c6?_0x304a6c++:this['_tweens']['splice'](_0x304a6c,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x31f259){
this['_object']=_0x31f259;

},'to':function(_0x24bd1b,_0x41aa30){
this['_valuesEnd']=_0x24bd1b;
void 0x0!==_0x41aa30&&(this['_duration']=_0x41aa30);
return this;

},'start':function(_0x32d191){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x32d191?_0x32d191:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x3a96b3 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x3a96b3]instanceof Array){
if(0x0===this['_valuesEnd'][_0x3a96b3]['length'])continue;
this['_valuesEnd'][_0x3a96b3]=[this['_object'][_0x3a96b3]]['concat'](this['_valuesEnd'][_0x3a96b3]);

}void 0x0!==this['_object'][_0x3a96b3]&&(this['_valuesStart'][_0x3a96b3]=this['_object'][_0x3a96b3],!0x1===this['_valuesStart'][_0x3a96b3]instanceof Array&&(this['_valuesStart'][_0x3a96b3]*=0x1),this['_valuesStartRepeat'][_0x3a96b3]=this['_valuesStart'][_0x3a96b3]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
ig['game']['tweens']['remove'](this);
this['_isPlaying']=!0x1;
null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']);
this['stopChainedTweens']();
return this;

},'pause':function(){
if(!this['_isPlaying'])return this;
ig['game']['tweens']['remove'](this);
this['_isPlaying']=!0x1;
this['_pauseTime']=ig['game']['tweens']['now']();
null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']);
return this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x5daab0=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x5daab0;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x5b5aae=0x0,_0x365fa9=this['_chainedTweens']['length'];
_0x5b5aae<_0x365fa9;
_0x5b5aae++)this['_chainedTweens'][_0x5b5aae]['stop']();

},'delay':function(_0x225704){
this['_delayTime']=_0x225704;
return this;

},'repeat':function(_0x595456){
this['_repeat']=_0x595456;
return this;

},'repeatDelay':function(_0x1c2bfd){
this['_repeatDelayTime']=_0x1c2bfd;
return this;

},'yoyo':function(_0x59d5ab){
this['_yoyo']=_0x59d5ab;
return this;

},'easing':function(_0x12491e){
this['_easingFunction']=_0x12491e;
return this;

},'interpolation':function(_0x44cf52){
this['_interpolationFunction']=_0x44cf52;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x32f6f3){
this['_onStartCallback']=_0x32f6f3;
return this;

},'onUpdate':function(_0x3d0c06){
this['_onUpdateCallback']=_0x3d0c06;
return this;

},'onComplete':function(_0x259055){
this['_onCompleteCallback']=_0x259055;
return this;

},'onStop':function(_0x3ebd5b){
this['_onStopCallback']=_0x3ebd5b;
return this;

},'onPause':function(_0x3fca3b){
this['_onPauseCallback']=_0x3fca3b;
return this;

},'onResume':function(_0x22baf2){
this['_onResumeCallback']=_0x22baf2;
return this;

},'update':function(_0x20604a){
var _0x10eae5,_0x55538c,_0x3aa881;
if(_0x20604a<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x55538c=(_0x20604a-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x55538c=0x1<_0x55538c?0x1:_0x55538c;
_0x3aa881=this['_easingFunction'](_0x55538c);
for(_0x10eae5 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x10eae5]){
var _0x554c2c=this['_valuesStart'][_0x10eae5]||0x0,_0x43da19=this['_valuesEnd'][_0x10eae5];
_0x43da19 instanceof Array?this['_object'][_0x10eae5]=this['_interpolationFunction'](_0x43da19,_0x3aa881):('string'===typeof _0x43da19&&(_0x43da19='+'===_0x43da19['charAt'](0x0)||'-'===_0x43da19['charAt'](0x0)?_0x554c2c+parseFloat(_0x43da19):parseFloat(_0x43da19)),'number'===typeof _0x43da19&&(this['_object'][_0x10eae5]=_0x554c2c+(_0x43da19-_0x554c2c)*_0x3aa881));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x3aa881);
if(0x1===_0x55538c)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x10eae5 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x10eae5]&&(this['_valuesStartRepeat'][_0x10eae5]=_valuesStartRepeat[_0x10eae5]+parseFloat(_valuesEnd[_0x10eae5])),this['_yoyo']&&(_0x55538c=this['_valuesStartRepeat'][_0x10eae5],this['_valuesStartRepeat'][_0x10eae5]=this['_valuesEnd'][_0x10eae5],this['_valuesEnd'][_0x10eae5]=_0x55538c),this['_valuesStart'][_0x10eae5]=this['_valuesStartRepeat'][_0x10eae5];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x20604a+this['_repeatDelayTime']:_0x20604a+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x20604a=0x0;
for(_0x10eae5=this['_chainedTweens']['length'];
_0x20604a<_0x10eae5;
_0x20604a++)this['_chainedTweens'][_0x20604a]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x25d0ec=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x20ed43,_0x554841){
var _0x4667ba=_0x20ed43['length']-0x1,_0x2043aa=_0x4667ba*_0x554841,_0x211922=Math['floor'](_0x2043aa),_0x28cf16=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x554841?_0x28cf16(_0x20ed43[0x0],_0x20ed43[0x1],_0x2043aa):0x1<_0x554841?_0x28cf16(_0x20ed43[_0x4667ba],_0x20ed43[_0x4667ba-0x1],_0x4667ba-_0x2043aa):_0x28cf16(_0x20ed43[_0x211922],_0x20ed43[_0x211922+0x1>_0x4667ba?_0x4667ba:_0x211922+0x1],_0x2043aa-_0x211922);

},'Bezier':function(_0x1440b8,_0x2e24e0){
for(var _0x34c457=0x0,_0x4a7e98=_0x1440b8['length']-0x1,_0x477199=Math['pow'],_0x32964c=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x3e0fec=0x0;
_0x3e0fec<=_0x4a7e98;
_0x3e0fec++)_0x34c457+=_0x477199(0x1-_0x2e24e0,_0x4a7e98-_0x3e0fec)*_0x477199(_0x2e24e0,_0x3e0fec)*_0x1440b8[_0x3e0fec]*_0x32964c(_0x4a7e98,_0x3e0fec);
return _0x34c457;

},'CatmullRom':function(_0x3f113a,_0x26aa73){
var _0x3f536d=_0x3f113a['length']-0x1,_0x1826f9=_0x3f536d*_0x26aa73,_0x5bc503=Math['floor'](_0x1826f9),_0x1e8bea=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x3f113a[0x0]===_0x3f113a[_0x3f536d]?(0x0>_0x26aa73&&(_0x5bc503=Math['floor'](_0x1826f9=_0x3f536d*(0x1+_0x26aa73))),_0x1e8bea(_0x3f113a[(_0x5bc503-0x1+_0x3f536d)%_0x3f536d],_0x3f113a[_0x5bc503],_0x3f113a[(_0x5bc503+0x1)%_0x3f536d],_0x3f113a[(_0x5bc503+0x2)%_0x3f536d],_0x1826f9-_0x5bc503)):0x0>_0x26aa73?_0x3f113a[0x0]-(_0x1e8bea(_0x3f113a[0x0],_0x3f113a[0x0],_0x3f113a[0x1],_0x3f113a[0x1],-_0x1826f9)-_0x3f113a[0x0]):0x1<_0x26aa73?_0x3f113a[_0x3f536d]-(_0x1e8bea(_0x3f113a[_0x3f536d],_0x3f113a[_0x3f536d],_0x3f113a[_0x3f536d-0x1],_0x3f113a[_0x3f536d-0x1],_0x1826f9-_0x3f536d)-_0x3f113a[_0x3f536d]):_0x1e8bea(_0x3f113a[_0x5bc503?_0x5bc503-0x1:0x0],_0x3f113a[_0x5bc503],_0x3f113a[_0x3f536d<_0x5bc503+0x1?_0x3f536d:_0x5bc503+0x1],_0x3f113a[_0x3f536d<_0x5bc503+0x2?_0x3f536d:_0x5bc503+0x2],_0x1826f9-_0x5bc503);

},'Utils':{
'Linear':function(_0x41886b,_0x144d03,_0x31127a){
return(_0x144d03-_0x41886b)*_0x31127a+_0x41886b;

},'Bernstein':function(_0x1d3c05,_0x285172){
var _0xfd8aca=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0xfd8aca(_0x1d3c05)/_0xfd8aca(_0x285172)/_0xfd8aca(_0x1d3c05-_0x285172);

},'Factorial':function(_0x1d3e89){
var _0x41044b=0x1;
if(_0x25d0ec[_0x1d3e89])return _0x25d0ec[_0x1d3e89];
for(var _0x172565=_0x1d3e89;
0x1<_0x172565;
_0x172565--)_0x41044b*=_0x172565;
return _0x25d0ec[_0x1d3e89]=_0x41044b;

},'CatmullRom':function(_0x1c83ab,_0x2c386f,_0x1f74b6,_0x11742e,_0x532ee3){
_0x1c83ab=0.5*(_0x1f74b6-_0x1c83ab);
_0x11742e=0.5*(_0x11742e-_0x2c386f);
var _0xd5ad55=_0x532ee3*_0x532ee3;
return(0x2*_0x2c386f-0x2*_0x1f74b6+_0x1c83ab+_0x11742e)*_0x532ee3*_0xd5ad55+(-0x3*_0x2c386f+0x3*_0x1f74b6-0x2*_0x1c83ab-_0x11742e)*_0xd5ad55+_0x1c83ab*_0x532ee3+_0x2c386f;

}
}
};

});
ig['baked']=!0x0;
ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x1b691f=getQueryVariable('webview');
if(_0x1b691f)switch(_0x1b691f){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x1b691f=getQueryVariable('debug'))switch(_0x1b691f){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x3ba7b1,_0x263779){
this['game']=_0x3ba7b1;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x263779);

},'loadLevel':function(_0x25751e){
for(var _0x460965 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x26a1e4=ig['domHandler']['getElementById']('#'+_0x460965);
ig['domHandler']['hide'](_0x26a1e4);

}this['currentLevel']=_0x25751e;
this['game']['loadLevel'](this['levels'][_0x25751e]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x3d0291){
this['currentLevel']=_0x3d0291;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x3d0291]);
return!0x0;

},'append':function(_0x54aa92){
newLevels=[];
return'object'===typeof _0x54aa92?(_0x54aa92['constructor']===[]['constructor']?newLevels=_0x54aa92:newLevels[0x0]=_0x54aa92,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x15d1e8){
var _0x2b2af2=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x15d1e8&&(_0x2b2af2=i);
return 0x0<=_0x2b2af2?this['loadLevel'](_0x2b2af2):!0x1;

},'firstLevel':function(){
return this['loadLevel'](0x0);

},'lastLevel':function(){
return this['loadLevel'](this['levels']['length']-0x1);

},'reloadLevel':function(){
return this['loadLevel'](this['currentLevel']);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.impact-storage')['requires']('impact.game')['defines'](function(){
ig['Storage']=ig['Class']['extend']({
'staticInstantiate':function(){
return!ig['Storage']['instance']?null:ig['Storage']['instance'];

},'init':function(){
ig['Storage']['instance']=this;

},'isCapable':function(){
return'undefined'!==typeof window['localStorage'];

},'isSet':function(_0x208b29){
return null!==this['get'](_0x208b29);

},'initUnset':function(_0xfdcb8d,_0x5e9bf6){
null===this['get'](_0xfdcb8d)&&this['set'](_0xfdcb8d,_0x5e9bf6);

},'get':function(_0x37d771){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x37d771));

}catch(_0x4ae78f){
return window['localStorage']['getItem'](_0x37d771);

}
},'getInt':function(_0x225d19){
return~~this['get'](_0x225d19);

},'getFloat':function(_0x358a86){
return parseFloat(this['get'](_0x358a86));

},'getBool':function(_0xd1dc9a){
return!!this['get'](_0xd1dc9a);

},'key':function(_0x47f88a){
return this['isCapable']()?window['localStorage']['key'](_0x47f88a):null;

},'set':function(_0x15e415,_0x4b11a6){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x15e415,JSON['stringify'](_0x4b11a6));

}catch(_0x58c0ba){
console['log'](_0x58c0ba);

}
},'setHighest':function(_0x481fc0,_0x47d54c){
_0x47d54c>this['getFloat'](_0x481fc0)&&this['set'](_0x481fc0,_0x47d54c);

},'remove':function(_0x359398){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x359398);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.fullscreen')['requires']('impact.entity','plugins.handlers.size-handler','plugins.director')['defines'](function(){
ig['Fullscreen']={
'enableFullscreenButton':!0x0,'_isEnabled':'notChecked','isEnabled':function(){
'notChecked'==this['_isEnabled']&&(this['_isEnabled']=document['fullscreenEnabled']||document['mozFullScreenEnabled']||document['webkitFullscreenEnabled']||document['msFullscreenEnabled']?!0x0:!0x1);
return this['_isEnabled'];

},'isFullscreen':function(){
return ig['Fullscreen']['isEnabled']()&&(document['fullscreenElement']||document['mozFullScreenElement']||document['webkitFullscreenElement']||document['msFullscreenElement'])?!0x0:!0x1;

},'toggleFullscreen':function(){
ig['soundHandler']['sfxPlayer']['play']('clickButton');
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen']();
ig['sizeHandler']['orientationDelayHandler']();
if(ig&&ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x561aa9){

}
},'requestFullscreen':function(){
var _0x3241aa=document['documentElement'];
_0x3241aa['requestFullscreen']?_0x3241aa['requestFullscreen']():_0x3241aa['webkitRequestFullscreen']?_0x3241aa['webkitRequestFullscreen']():_0x3241aa['mozRequestFullScreen']?_0x3241aa['mozRequestFullScreen']():_0x3241aa['msRequestFullscreen']?_0x3241aa['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x20a537){
var _0xdb951=ig['Fullscreen']['divs'],_0x47bf36;
for(_0x47bf36 in _0xdb951)_0xdb951=ig['domHandler']['getElementById']('#'+_0x47bf36),ig['domHandler']['hide'](_0xdb951);
return this['parent'](_0x20a537);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x44f9c9=ig['Fullscreen']['divs'],_0x493f13;
for(_0x493f13 in _0x44f9c9){
var _0x4e36b9=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x31ac08=ig['domHandler']['getElementById']('#'+_0x493f13),_0x16f816=_0x44f9c9[_0x493f13]['entity_pos_x'],_0x3e9bfc=_0x44f9c9[_0x493f13]['entity_pos_y'],_0x5158fb=_0x44f9c9[_0x493f13]['width'],_0x41834a=_0x44f9c9[_0x493f13]['height'],_0x1d12d3=ig['domHandler']['getElementById']('#canvas'),_0x1578ee=ig['domHandler']['getOffsets'](_0x1d12d3);
ig['ua']['mobile']?(_0x1d12d3=_0x1578ee['left'],_0x1578ee=_0x1578ee['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x16f816=Math['floor'](_0x1d12d3+_0x16f816*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3e9bfc=Math['floor'](_0x1578ee+_0x3e9bfc*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x5158fb=Math['floor'](_0x5158fb*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x41834a=Math['floor'](_0x41834a*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x16f816=Math['floor'](_0x16f816*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3e9bfc=Math['floor'](_0x3e9bfc*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x5158fb=Math['floor'](_0x5158fb*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x41834a=Math['floor'](_0x41834a*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x1d12d3=_0x1578ee['left'],_0x1578ee=_0x1578ee['top'],_0x16f816=Math['floor'](_0x1d12d3+_0x16f816*_0x4e36b9)+'px',_0x3e9bfc=Math['floor'](_0x1578ee+_0x3e9bfc*_0x4e36b9)+'px',_0x5158fb=Math['floor'](_0x5158fb*_0x4e36b9)+'px',_0x41834a=Math['floor'](_0x41834a*_0x4e36b9)+'px');
ig['domHandler']['css'](_0x31ac08,{
'float':'left','position':'absolute','left':_0x16f816,'top':_0x3e9bfc,'width':_0x5158fb,'height':_0x41834a,'z-index':0x3
});
_0x44f9c9[_0x493f13]['font-size']&&ig['domHandler']['css'](_0x31ac08,{
'font-size':_0x44f9c9[_0x493f13]['font-size']*_0x4e36b9+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x1a6a87,_0x3d34cc,_0xe4a1b0){
this['parent'](_0x1a6a87,_0x3d34cc,_0xe4a1b0);
ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'show':function(){
var _0x3b4fbf=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x3b4fbf&&ig['domHandler']['show'](_0x3b4fbf);

},'hide':function(){
var _0x46934e=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x46934e&&ig['domHandler']['hide'](_0x46934e);

},'kill':function(){
this['parent']();

},'destroy':function(){
this['parent']();
console['log']('destroy');

},'initSize':function(){
this['size']['x']=this['enterImage']['width'];
this['size']['y']=this['enterImage']['height'];
this['createClickableLayer']();
this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x384ab8=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x384ab8?(ig['domHandler']['show'](_0x384ab8),ig['domHandler']['attr'](_0x384ab8,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x3acf50,_0x1be828){
_0x3acf50=this['pos']['x'];
_0x1be828=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x3acf50&&this['prevPos']['y']===_0x1be828)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x3acf50,this['prevPos']['y']=_0x1be828);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x350d14=this['identifier'],_0xa7934e=this['invisImagePath'],_0x246db1=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x246db1,'id',_0x350d14);
ig['domHandler']['attr'](_0x246db1,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x165231=ig['domHandler']['create']('a'),_0x35ed06=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x35ed06,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x35ed06,'src',_0xa7934e);
_0xa7934e=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x5a46a6=ig['domHandler']['getElementById']('#canvas'),_0x5a46a6=ig['domHandler']['getOffsets'](_0x5a46a6),_0x2de415=_0x5a46a6['left'],_0x269857=_0x5a46a6['top'];
console['log'](_0x5a46a6['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x5a46a6=Math['floor'](_0x2de415+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x269857=Math['floor'](_0x269857+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x2de415=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xa7934e=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x5a46a6=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x269857=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2de415=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xa7934e=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x5a46a6=ig['domHandler']['getElementById']('#canvas'),_0x5a46a6=ig['domHandler']['getOffsets'](_0x5a46a6),_0x2de415=_0x5a46a6['left'],_0x269857=_0x5a46a6['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x5a46a6=Math['floor'](_0x2de415+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x269857=Math['floor'](_0x269857+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2de415=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xa7934e=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x5a46a6=Math['floor'](_0x2de415+this['pos']['x']*_0xa7934e)+'px',_0x269857=Math['floor'](_0x269857+this['pos']['y']*_0xa7934e)+'px',_0x2de415=Math['floor'](this['size']['x']*_0xa7934e)+'px',_0xa7934e=Math['floor'](this['size']['y']*_0xa7934e)+'px');
ig['domHandler']['css'](_0x246db1,{
'float':'left','position':'absolute','left':_0x5a46a6,'top':_0x269857,'width':_0x2de415,'height':_0xa7934e,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x246db1,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x165231,_0x35ed06);
ig['domHandler']['appendChild'](_0x246db1,_0x165231);
ig['domHandler']['appendToBody'](_0x246db1);
ig['Fullscreen']['divs'][_0x350d14]={

};
ig['Fullscreen']['divs'][_0x350d14]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x350d14]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x350d14]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x350d14]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x2285b8,_0x3525f3,_0x32326f){
switch(_0x32326f){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x2285b8,_0x3525f3);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x2285b8,_0x3525f3);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x2285b8,_0x3525f3);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x2285b8,_0x3525f3);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x2285b8,_0x3525f3);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x2285b8,_0x3525f3);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x2285b8,_0x3525f3);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x2285b8,_0x3525f3);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x2285b8,_0x3525f3);
default:return this['toAnchorDefault'](_0x2285b8,_0x3525f3);

}
},'toAnchorDefault':function(_0x3b04b6,_0x1180d3){
return{
'x':_0x3b04b6+(this['width']-this['originalWidth'])/0x2,'y':_0x1180d3+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x347388,_0xda8bd2){
return{
'x':_0x347388+this['halfWidth'],'y':_0xda8bd2+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x420358,_0x2f90e9){
return{
'x':_0x420358,'y':_0x2f90e9+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x4c1f1a,_0x2d4456){
return{
'x':_0x4c1f1a+this['halfWidth'],'y':_0x2d4456
};

},'toAnchorRightMiddle':function(_0x1a5fea,_0x126b73){
return{
'x':_0x1a5fea+this['width'],'y':_0x126b73+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x4d106e,_0x5c4e7a){
return{
'x':_0x4d106e+this['halfWidth'],'y':_0x5c4e7a+this['height']
};

},'toAnchorTopLeft':function(_0xbd43e2,_0x2606b3){
return{
'x':_0xbd43e2,'y':_0x2606b3
};

},'toAnchorBottomLeft':function(_0x35fa6b,_0xd93c37){
return{
'x':_0x35fa6b,'y':_0xd93c37+this['height']
};

},'toAnchorTopRight':function(_0x2e755a,_0x3094d3){
return{
'x':_0x2e755a+this['width'],'y':_0x3094d3
};

},'toAnchorBottomRight':function(_0x17cfa0,_0x343acc){
return{
'x':_0x17cfa0+this['width'],'y':_0x343acc+this['height']
};

},'drawScaledImage':function(_0x491fe3,_0x22fd9a,_0x3cca0b,_0x1a60fa,_0x4b8fe9,_0x37d5f1,_0x45b497){
_0x37d5f1||(_0x37d5f1=0x0);
_0x45b497||(_0x45b497=0x0);
var _0x21b310=ig['system']['context'];
_0x21b310['save']();
_0x21b310['translate'](_0x22fd9a,_0x3cca0b);
(0x1!=_0x1a60fa||0x1!=_0x4b8fe9)&&_0x21b310['scale'](_0x1a60fa,_0x4b8fe9);
_0x491fe3['draw'](-_0x491fe3['width']*_0x37d5f1,-_0x491fe3['height']*_0x45b497);
_0x21b310['restore']();

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0xb893d7=window['innerWidth'],_0x41b855=window['innerHeight'],_0x3cccec=_0xb893d7/_0x41b855,_0x500d55=this['originalResolution']['x']/this['originalResolution']['y'],_0x239f8e=0x0,_0x1ad39b=0x0;
this['windowSize']=new Vector2(_0xb893d7,_0x41b855);
_0x3cccec<_0x500d55?(_0x239f8e=this['originalResolution']['x'],_0x1ad39b=_0x239f8e/_0x3cccec,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x1ad39b/this['originalResolution']['y']):(_0x1ad39b=this['originalResolution']['y'],_0x239f8e=_0x1ad39b*_0x3cccec,ig['responsive']['scaleX']=_0x239f8e/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1);
this['scaleRatioMultiplier']=new Vector2(_0xb893d7/_0x239f8e,_0x41b855/_0x1ad39b);
this['desktop']['actualResolution']=new Vector2(_0x239f8e,_0x1ad39b);
this['mobile']['actualResolution']=new Vector2(_0x239f8e,_0x1ad39b);
this['desktop']['actualSize']=new Vector2(_0xb893d7,_0x41b855);
this['mobile']['actualSize']=new Vector2(_0xb893d7,_0x41b855);
ig['responsive']['width']=_0x239f8e;
ig['responsive']['height']=_0x1ad39b;
ig['responsive']['halfWidth']=_0x239f8e/0x2;
ig['responsive']['halfHeight']=_0x1ad39b/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x4b6547=0x0;
_0x4b6547<this['coreDivsToResize']['length'];
_0x4b6547++){
var _0x5b67af=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x4b6547]),_0x2bf3b1=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0xc047a4=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x2bf3b1&&(_0x2bf3b1=0x0);
0x0>_0xc047a4&&(_0xc047a4=0x0);
ig['domHandler']['resizeOffset'](_0x5b67af,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x2bf3b1,_0xc047a4);

}for(var _0x337b9c in this['adsToResize'])_0x4b6547=ig['domHandler']['getElementById']('#'+_0x337b9c),_0x5b67af=ig['domHandler']['getElementById']('#'+_0x337b9c+'-Box'),_0x2bf3b1=(window['innerWidth']-this['adsToResize'][_0x337b9c]['box-width'])/0x2+'px',_0xc047a4=(window['innerHeight']-this['adsToResize'][_0x337b9c]['box-height'])/0x2+'px',_0x4b6547&&ig['domHandler']['css'](_0x4b6547,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x5b67af&&ig['domHandler']['css'](_0x5b67af,{
'left':_0x2bf3b1,'top':_0xc047a4
});
_0x4b6547=ig['domHandler']['getElementById']('#canvas');
_0x5b67af=ig['domHandler']['getOffsets'](_0x4b6547);
_0x4b6547=_0x5b67af['left'];
_0x5b67af=_0x5b67af['top'];
_0x2bf3b1=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x337b9c in this['dynamicClickableEntityDivs'])_0xc047a4=ig['domHandler']['getElementById']('#'+_0x337b9c),ig['domHandler']['css'](_0xc047a4,{
'float':'left','position':'absolute','left':Math['floor'](_0x4b6547+this['dynamicClickableEntityDivs'][_0x337b9c]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x5b67af+this['dynamicClickableEntityDivs'][_0x337b9c]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x337b9c]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x337b9c]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x337b9c]['font-size']&&ig['domHandler']['css'](_0xc047a4,{
'font-size':this['dynamicClickableEntityDivs'][_0x337b9c]['font-size']*_0x2bf3b1+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
ig['game']&&(ig['game']['update'](),ig['game']['draw']());
0x1<=ig['loader']['_drawStatus']&&(console['log']('redraw'),ig['loader']['draw']());

},'resizeBabylon':function(){
var _0x1dc85c=window['innerWidth'],_0x4a73ef=window['innerHeight'],_0x4a01a7=_0x1dc85c/_0x4a73ef,_0x251b32=ig['responsive']['originalWidth'],_0x448c3a=ig['responsive']['originalHeight'],_0x57918d=_0x251b32/_0x448c3a,_0x41091a=Math['max'](_0x251b32,_0x448c3a);
ig['ua']['mobile']&&(_0x41091a=0x280);
minSize=Math['min'](_0x251b32,_0x448c3a);
_0x4a01a7>_0x57918d?(_0x4a73ef>_0x448c3a&&(_0x4a73ef=_0x448c3a),_0x1dc85c=Math['floor'](window['innerWidth']/window['innerHeight']*_0x4a73ef),_0x1dc85c>_0x41091a&&(_0x1dc85c=_0x41091a),_0x4a73ef=Math['floor'](window['innerHeight']/window['innerWidth']*_0x1dc85c)):(_0x1dc85c>_0x251b32&&(_0x1dc85c=_0x251b32),_0x4a73ef=Math['floor'](window['innerHeight']/window['innerWidth']*_0x1dc85c),_0x4a73ef>_0x41091a&&(_0x4a73ef=_0x41091a),_0x1dc85c=Math['floor'](window['innerWidth']/window['innerHeight']*_0x4a73ef));
_0x251b32=_0x4a01a7=0x1;
window['innerWidth']>_0x41091a&&(_0x4a01a7=window['innerWidth']/_0x41091a);
window['innerHeight']>_0x41091a&&(_0x251b32=window['innerHeight']/_0x41091a);
wgl['system']['engine']['setSize'](_0x1dc85c,_0x4a73ef);
wgl['system']['engine']['resize']();
wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x4a01a7,_0x251b32));
ig['gameScene']['zoomFactor']=0x1;
ig['ua']['mobile']&&minSize<_0x41091a&&(ig['gameScene']['zoomFactor']=_0x41091a/minSize);
ig['wglW']=_0x1dc85c;
ig['wglH']=_0x4a73ef;
ig['wglInnerW']=window['innerWidth'];
ig['wglInnerH']=window['innerHeight'];
console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
});
ig['Entity']['inject']({
'init':function(_0x348bc5,_0x14e3cf,_0x2f4786){
this['parent'](_0x348bc5,_0x14e3cf,_0x2f4786);
this['anchorType']='none';
this['anchoredPositionX']=_0x348bc5;
this['anchoredPositionY']=_0x14e3cf;

},'setAnchoredPosition':function(_0x4ded09,_0xb73ef,_0x2074d2){
_0x2074d2||(_0x2074d2='default');
this['anchorType']=_0x2074d2;
this['anchoredPositionX']=_0x4ded09;
this['anchoredPositionY']=_0xb73ef;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x1ef36f=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x1ef36f['x'];
this['pos']['y']=_0x1ef36f['y'];

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x1c71ff,_0x90a93c,_0x19a9bb,_0x232bfb){
this['r']=_0x1c71ff||0x0;
this['g']=_0x90a93c||0x0;
this['b']=_0x19a9bb||0x0;
this['a']=_0x232bfb||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0xec1dc1=this['r']['toString'](0x10),_0xb065a2=this['g']['toString'](0x10),_0x412465=this['b']['toString'](0x10);
0x2>_0xec1dc1['length'];
)_0xec1dc1='0'+_0xec1dc1;
for(;
0x2>_0xb065a2['length'];
)_0xb065a2='0'+_0xb065a2;
for(;
0x2>_0x412465['length'];
)_0x412465='0'+_0x412465;
return'#'+_0xec1dc1+_0xb065a2+_0x412465;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

});
this['START_BRANDING_SPLASH'];
ig['baked']=!0x0;
ig['module']('plugins.branding.splash')['requires']('impact.impact','impact.entity')['defines'](function(){
ig['BrandingSplash']=ig['Class']['extend']({
'init':function(){
ig['game']['spawnEntity'](EntityBranding,0x0,0x0);
console['log']('spawn\x20branding');

}
});
EntityBranding=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x5ef648,_0x37fb95,_0x1604da){
this['parent'](_0x5ef648,_0x37fb95,_0x1604da);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x5ef648=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x37fb95=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x5ef648['chain'](_0x37fb95);
_0x5ef648['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x57ec57){
for(k in dynamicClickableEntityDivs)if(k==_0x57ec57)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x4a72fb,_0x57a929,_0x2f398b){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x4a72fb)?(ig['game']['showOverlay']([_0x4a72fb]),$('#'+_0x4a72fb)['find']('[href]')['attr']('href',_0x57a929)):this['createClickableOutboundLayer'](_0x4a72fb,_0x57a929,'media/graphics/misc/invisible.png',_0x2f398b));

},'createClickableOutboundLayer':function(_0x1675c1,_0x222057,_0x51d124,_0xc2ab02){
var _0x3d3890=ig['$new']('div');
_0x3d3890['id']=_0x1675c1;
document['body']['appendChild'](_0x3d3890);
_0x3d3890=$('#'+_0x3d3890['id']);
_0x3d3890['css']('float','left');
_0x3d3890['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x551592=window['innerHeight']/mobileHeight,_0x51cf94=window['innerWidth']/mobileWidth;
_0x3d3890['css']('left',this['pos']['x']*_0x51cf94);
_0x3d3890['css']('top',this['pos']['y']*_0x551592);
_0x3d3890['css']('width',this['size']['x']*_0x51cf94);
_0x3d3890['css']('height',this['size']['y']*_0x551592);

}else _0x551592=w/0x2-destW/0x2,_0x51cf94=h/0x2-destH/0x2,console['log'](_0x551592,_0x51cf94),_0x3d3890['css']('left',_0x551592+this['pos']['x']*multiplier),_0x3d3890['css']('top',_0x51cf94+this['pos']['y']*multiplier),_0x3d3890['css']('width',this['size']['x']*multiplier),_0x3d3890['css']('height',this['size']['y']*multiplier);
_0xc2ab02?_0x3d3890['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x222057+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x51d124+'\x27></a>'):_0x3d3890['html']('<a\x20href=\x27'+_0x222057+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x51d124+'\x27></a>');
dynamicClickableEntityDivs[_0x1675c1]={

};
dynamicClickableEntityDivs[_0x1675c1]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x1675c1]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x1675c1]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x1675c1]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['font']='12px\x20Arial';
ig['system']['context']['textAlign']='left';
0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1;
this['parent']();
this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

});
this['END_BRANDING_SPLASH'];
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'isEnabled':!0x0,'yOrigin':0x0,'checkCompleted':null,'releaseCallBack':null,'init':function(_0x10b700,_0x5800eb,_0x227c52){
this['parent'](_0x10b700,_0x5800eb,_0x227c52);
!ig['global']['wm']&&!isNaN(_0x227c52['zIndex'])&&(this['zIndex']=_0x227c52['zIndex']);
_0x10b700=Math['floor'](0x100*Math['random']());
_0x5800eb=Math['floor'](0x100*Math['random']());
_0x227c52=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x10b700+','+_0x227c52+','+_0x5800eb+',1)';

},'clicked':function(_0xe981f8){
if(!0x0==this['checkCompleted']||null==this['checkCompleted'])this['yOrigin']=this['anchoredPositionY'],this['anchoredPositionY']=this['yOrigin']+0x14,this['releaseCallBack']=_0xe981f8,this['checkCompleted']=!0x1;

},'clicking':function(){
throw'no\x20implementation\x20on\x20clicking()';

},'released':function(){
throw'no\x20implementation\x20on\x20released()';

},'update':function(){
this['parent']();
0x0!=this['yOrigin']&&this['anchoredPositionY']>this['yOrigin']&&(this['anchoredPositionY']-=0x2);
this['anchoredPositionY']<=this['yOrigin']&&(this['checkCompleted']=!0x0,this['releaseCallBack']&&(this['releaseCallBack'](),this['releaseCallBack']=null),this['yOrigin']=0x0);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x38ceaf){
this['pos']=new Vector2(_0x38ceaf['pos']['x'],_0x38ceaf['pos']['y']);
this['size']=new Vector2(_0x38ceaf['size']['x'],_0x38ceaf['size']['y']);
var _0x423032='more-games',_0x313f34='www.google.com',_0x419f87=!0x1;
_0x38ceaf['div_layer_name']&&(_0x423032=_0x38ceaf['div_layer_name']);
_0x38ceaf['link']&&(_0x313f34=_0x38ceaf['link']);
_0x38ceaf['newWindow']&&(_0x419f87=_0x38ceaf['newWindow']);
this['createClickableLayer'](_0x423032,_0x313f34,_0x419f87);

},'createClickableLayer':function(_0x19253b,_0x3d1d50,_0x1c048b){
this['identifier']=_0x19253b;
var _0x24f2f4=ig['domHandler']['getElementById']('#'+_0x19253b);
_0x24f2f4?(ig['domHandler']['show'](_0x24f2f4),ig['domHandler']['attr'](_0x24f2f4,'href',_0x3d1d50)):this['createClickableOutboundLayer'](_0x19253b,_0x3d1d50,this['invisImagePath'],_0x1c048b);

},'update':function(_0x460fb0,_0x1fcfa7){
this['pos']['x']===_0x460fb0&&this['pos']['y']===_0x1fcfa7||(this['pos']['x']=_0x460fb0,this['pos']['y']=_0x1fcfa7,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'updateSize':function(_0x59005d,_0x43c6ed){
this['size']['x']=_0x59005d;
this['size']['y']=_0x43c6ed;

},'createClickableOutboundLayer':function(_0x89e6b2,_0x569e56,_0x80914a,_0x4db63d){
var _0x1da807=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x1da807,'id',_0x89e6b2);
var _0x81cb17=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x1da807,'mousedown',function(_0x2c69f1){
_0x2c69f1['preventDefault']();
ig['soundHandler']['sfxPlayer']['play']('clickButton');
console['log']('click\x20layer');

});
_0x4db63d?(ig['domHandler']['attr'](_0x81cb17,'href',_0x569e56),ig['domHandler']['attr'](_0x81cb17,'target','_blank')):ig['domHandler']['attr'](_0x81cb17,'href',_0x569e56);
_0x569e56=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x569e56,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x569e56,'src',_0x80914a);
_0x80914a=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x4db63d=ig['domHandler']['getElementById']('#canvas');
_0x4db63d=ig['domHandler']['getOffsets'](_0x4db63d);
var _0x42136d=_0x4db63d['left'],_0x339d79=_0x4db63d['top'];
console['log'](_0x4db63d['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x4db63d=Math['floor'](_0x42136d+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x339d79=Math['floor'](_0x339d79+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x42136d=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x80914a=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x4db63d=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x339d79=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x42136d=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x80914a=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x4db63d=ig['domHandler']['getElementById']('#canvas'),_0x4db63d=ig['domHandler']['getOffsets'](_0x4db63d),_0x42136d=_0x4db63d['left'],_0x339d79=_0x4db63d['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x4db63d=Math['floor'](_0x42136d+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x339d79=Math['floor'](_0x339d79+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x42136d=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x80914a=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x4db63d=Math['floor'](_0x42136d+this['pos']['x']*_0x80914a)+'px',_0x339d79=Math['floor'](_0x339d79+this['pos']['y']*_0x80914a)+'px',_0x42136d=Math['floor'](this['size']['x']*_0x80914a)+'px',_0x80914a=Math['floor'](this['size']['y']*_0x80914a)+'px');
ig['domHandler']['css'](_0x1da807,{
'float':'left','position':'absolute','left':_0x4db63d,'top':_0x339d79,'width':_0x42136d,'height':_0x80914a,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x1da807,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x81cb17,_0x569e56);
ig['domHandler']['appendChild'](_0x1da807,_0x81cb17);
ig['domHandler']['appendToBody'](_0x1da807);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x89e6b2]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x89e6b2]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x89e6b2]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x89e6b2]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x89e6b2]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x1e0562,_0x1e5b12,_0x13cca6){
this['parent'](_0x1e0562,_0x1e5b12,_0x13cca6);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x13cca6&&_0x13cca6['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x13cca6['div_layer_name']?_0x13cca6['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x498570=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x498570);

},'hide':function(){
var _0x5355b4=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x5355b4);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x4f6d63,_0x40b388,_0x375629){
this['parent'](_0x4f6d63,_0x40b388,_0x375629);
if(_0x375629)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x4f6d63=_0x375629['div_layer_name'],console['log']('settings.centralize:',_0x375629['centralize']),_0x375629['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x4f6d63='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x4f6d63,'centralize':centralize
});

}catch(_0x489c5c){
console['log'](_0x489c5c);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/buttons/moregames-button.png',0x7d,0x85),'size':{
'x':0x7d,'y':0x85
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x3fa828,_0x32be05,_0x146c7e){
this['parent'](_0x3fa828,_0x32be05,_0x146c7e);
ig['global']['wm']||(this['div_layer_name']=_0x146c7e['div_layer_name']?_0x146c7e['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent']();
this['clickableLayer']['updateSize'](this['size']['x'],this['size']['y']);
this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x5a779a=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x5a779a&&ig['domHandler']['show'](_0x5a779a);

},'hide':function(){
var _0x1987c6=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x1987c6&&ig['domHandler']['hide'](_0x1987c6);

},'clicked':function(){

},'clicking':function(){

},'released':function(){
this['isEnabled']&&console['log']('more\x20game');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.opening-shield')['requires']('impact.entity')['defines'](function(){
EntityOpeningShield=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x4c0e11,_0x498937,_0x5d5e6f){
this['parent'](_0x4c0e11,_0x498937,_0x5d5e6f);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x80bb0e){
console['log'](_0x80bb0e);

}
}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'update':function(){
this['parent']();
this['updateOriginalShieldOpening']();

},'draw':function(){
this['parent']();
ig['global']['wm']||(this['nextLevelTimer']&&0x0>this['nextLevelTimer']['delta']()&&(ig['system']['context']['globalAlpha']=-this['nextLevelTimer']['delta']()),this['drawOriginalShieldOpening']());

},'updateOriginalShieldOpening':function(){
this['initTimer']&&0x0<this['initTimer']['delta']()&&(this['initTimer']=null,this['sheildTimer']=new ig['Timer'](0.05));
this['sheildTimer']&&0x0<this['sheildTimer']['delta']()&&(0x3>this['shieldAnim']?(this['shieldAnim']++,this['sheildTimer']['reset']()):(this['sheildTimer']=null,this['moveTimer']=new ig['Timer'](0.001),this['mIconTimer']=new ig['Timer'](0.05),this['titleTimer']=new ig['Timer'](0.15)));
this['moveTimer']&&0x0<this['moveTimer']['delta']()&&(this['move']+=0.3,this['moveTimer']['reset']());
this['mIconTimer']&&0x0<this['mIconTimer']['delta']()&&(0xc>this['mIconAnim']?(this['mIconAnim']++,this['moveTimer']['reset']()):this['mIconTimer']=null);
this['titleTimer']&&0x0<this['titleTimer']['delta']()&&(0xb>this['titleAnim']?(this['titleAnim']++,this['titleTimer']['reset']()):(this['titleTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x1)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

},'drawOriginalShieldOpening':function(){
if(this['moveTimer']){
var _0x2ff985=ig['system']['context'];
_0x2ff985['save']();
var _0x3132cf=ig['system']['width']/0x2,_0x1588b7=ig['system']['height']/0x2;
_0x2ff985['translate'](_0x3132cf,_0x1588b7);
_0x2ff985['rotate'](this['move']*Math['PI']/0xb4);
_0x2ff985['beginPath']();
_0x2ff985['moveTo'](0x0,0x0);
for(var _0x39d575=0x0,_0x579821=0x1;
0x30>=_0x579821;
_0x579821+=0x1)_0x2ff985['lineTo'](0x0+0x320*Math['cos'](0x2*_0x579821*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x579821*Math['PI']/0x30)),_0x39d575++,0x2==_0x39d575&&(_0x39d575=0x0,_0x2ff985['lineTo'](0x0,0x0));
_0x2ff985['translate'](-_0x3132cf,-_0x1588b7);
_0x3132cf=_0x2ff985['createRadialGradient'](_0x3132cf,_0x1588b7,0x64,_0x3132cf,_0x1588b7,0xfa);
_0x3132cf['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x3132cf['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x2ff985['fillStyle']=_0x3132cf;
_0x2ff985['fill']();
_0x2ff985['restore']();

}this['shieldImage']['drawTile'](ig['system']['width']/0x2-0x5b,0x0-(0x300-ig['system']['height'])/0x2,this['shieldAnim'],0xb6,0x300);
this['moveTimer']&&(this['mIconImage']['drawTile'](ig['system']['width']/0x2-0x60,ig['system']['height']/0x2-0x46,this['mIconAnim'],0xa6,0xa0),this['titleImage']['drawTile'](ig['system']['width']/0x2-0xcc,ig['system']['height']/0x2+0x64,this['titleAnim'],0x199,0x4c));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.opening-kitty')['requires']('impact.entity')['defines'](function(){
EntityOpeningKitty=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0xf73f47,_0x386dd3,_0x2f84d6){
this['parent'](_0xf73f47,_0x386dd3,_0x2f84d6);
ig['loader']['_drawStatus']=0x0;

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2730b6){

}
},'draw':function(){
this['parent']();
ig['global']['wm']||(this['nextLevelTimer']&&0x0>this['nextLevelTimer']['delta']()&&(ig['system']['context']['globalAlpha']=-this['nextLevelTimer']['delta']()),this['drawKittyOpening']());

},'updateKittyOpening':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
if(this['initTimer']&&0x0<this['initTimer']['delta']()){
this['initTimer']=null;
try{
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);

}catch(_0x54333a){
console['log'](_0x54333a);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x333669=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x333669['addColorStop'](0x0,'#ffed94');
_0x333669['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x333669;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x4cf34b){
this['objectArray']['push'](_0x4cf34b);

},'clickObject':function(_0x1a20f4){
this['isFirstPressed']&&'function'==typeof _0x1a20f4['clicked']&&(_0x1a20f4['clicked'](),this['addToClickedObjectList'](_0x1a20f4));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x1a20f4['clicking']&&_0x1a20f4['clicking']();
this['isReleased']&&'function'==typeof _0x1a20f4['released']&&(_0x1a20f4['released'](),this['removeFromClickedObjectList'](_0x1a20f4));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x5f0495=null,_0x570fa8=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x570fa8&&(_0x570fa8=this['objectArray'][a]['zIndex'],_0x5f0495=this['objectArray'][a]);
if(null!=_0x5f0495)null!=this['hoveringItem']?this['hoveringItem']!=_0x5f0495&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x5f0495['over']&&_0x5f0495['over']()):'function'==typeof _0x5f0495['over']&&_0x5f0495['over'](),this['hoveringItem']=_0x5f0495,this['clickObject'](_0x5f0495),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x5f0495=0x0;
_0x5f0495<this['clickedObjectList']['length'];
_0x5f0495++)_0x570fa8=this['clickedObjectList'][_0x5f0495],'function'==typeof _0x570fa8['releasedOutside']&&_0x570fa8['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x578c41){
this['clickedObjectList']['push'](_0x578c41);

},'removeFromClickedObjectList':function(_0x42e001){
for(var _0x4f2940=[],_0x3030d8=0x0;
_0x3030d8<this['clickedObjectList']['length'];
_0x3030d8++){
var _0x44e1ed=this['clickedObjectList'][_0x3030d8];
_0x44e1ed!=_0x42e001&&_0x4f2940['push'](_0x44e1ed);

}this['clickedObjectList']=_0x4f2940;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x547bb8,_0x27bef5,_0x3c404e){
this['parent'](_0x547bb8,_0x27bef5,_0x3c404e);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x35a9ec,_0x2c7e02,_0x3eee03){
this['parent'](_0x35a9ec,_0x2c7e02,_0x3eee03);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x344790){
for(k in dynamicClickableEntityDivs)if(k==_0x344790)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x37094a,_0x4ef41f,_0x3b4381){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x37094a)?(ig['game']['showOverlay']([_0x37094a]),$('#'+_0x37094a)['find']('[href]')['attr']('href',_0x4ef41f)):this['createClickableOutboundLayer'](_0x37094a,_0x4ef41f,'media/graphics/misc/invisible.png',_0x3b4381));

},'createClickableOutboundLayer':function(_0x267b4f,_0x810dd6,_0x5652ce,_0x5cde16){
var _0x4ab4f7=ig['$new']('div');
_0x4ab4f7['id']=_0x267b4f;
document['body']['appendChild'](_0x4ab4f7);
$('#'+_0x4ab4f7['id'])['css']('float','left');
$('#'+_0x4ab4f7['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x4ab4f7['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x4ab4f7['id'])['css']('position','absolute');
var _0x507854=w/0x2-destW/0x2,_0x2effe2=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x4ab4f7['id'])['css']('left',this['pos']['x']),$('#'+_0x4ab4f7['id'])['css']('top',this['pos']['y'])):($('#'+_0x4ab4f7['id'])['css']('left',_0x507854+this['pos']['x']*multiplier),$('#'+_0x4ab4f7['id'])['css']('top',_0x2effe2+this['pos']['y']*multiplier));
_0x5cde16?$('#'+_0x4ab4f7['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x810dd6+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5652ce+'\x27></a>'):$('#'+_0x4ab4f7['id'])['html']('<a\x20href=\x27'+_0x810dd6+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5652ce+'\x27></a>');
dynamicClickableEntityDivs[_0x267b4f]={

};
dynamicClickableEntityDivs[_0x267b4f]['width']=$('#'+_0x4ab4f7['id'])['width']();
dynamicClickableEntityDivs[_0x267b4f]['height']=$('#'+_0x4ab4f7['id'])['height']();
dynamicClickableEntityDivs[_0x267b4f]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x267b4f]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x291a1a=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x291a1a['length'];
i++)_0x291a1a[i]!=this&&(_0x291a1a[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x12f48f=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x12f48f['length'];
i++)_0x12f48f[i]!=this&&(_0x12f48f[i]['isSelected']=!0x1);

},'update':function(){
this['parent']();
this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.opening')['requires']('impact.image','game.entities.opening-kitty')['defines'](function(){
LevelOpening={
'entities':[{
'type':'EntityOpeningKitty','x':0x208,'y':0xd4
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-sound')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSound=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x32,'y':0x32
},'mutetest':!0x1,'name':'soundtest','init':function(_0x150945,_0x4d396f,_0x563ecd){
this['parent'](_0x150945,_0x4d396f,_0x563ecd);

},'draw':function(){
this['parent']();
ig['system']['context']['fillRect'](this['pos']['x'],this['pos']['y'],0x32,0x32);

},'clicked':function(){
console['log']('pressed');
this['mutetest']?(console['log']('unmute'),ig['soundHandler']['unmuteAll'](!0x0),this['mutetest']=!0x1):(console['log']('mute'),ig['soundHandler']['muteAll'](!0x0),this['mutetest']=!0x0);

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.test')['requires']('impact.entity')['defines'](function(){
EntityTest=ig['Entity']['extend']({
'zIndex':0x1869f,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'init':function(_0x14b9a9,_0x15156e,_0x2376c9){
this['parent'](_0x14b9a9,_0x15156e,_0x2376c9);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x1788aa=ig['system']['context'];
_0x1788aa['fillStyle']=this['color']['getHex']();
_0x1788aa['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.test-control')['requires']('impact.entity','game.entities.test')['defines'](function(){
EntityTestControl=ig['Entity']['extend']({
'zIndex':0x1869f,'size':new Vector2(0x14,0x14),'testEnt':null,'tween':null,'init':function(_0x3a76a2,_0x1fc8ef,_0x1d633f){
this['parent'](_0x3a76a2,_0x1fc8ef,_0x1d633f);
ig['global']['wm']||(ig['game']['testControl']=this,this['initTestCase3'](),ig['game']['spawnEntity'](ig['FullscreenButton'],0x5,0x5,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
}));

},'ready':function(){
this['parent']();
console['log']('ready');

},'initTestCase1':function(){
this['initTestCase1Initialized']=!0x0;
this['testEnt']=ig['game']['spawnEntity'](EntityTest,0xc8,0xc8);
this['tweenSlow']=new ig['TweenDef'](this['testEnt']['pos'])['to']({
'x':0x64,'y':0x64
},0x7d0)['easing'](ig['Tween']['Easing']['Bounce']['EaseOut'])['interpolation'](ig['Tween']['Interpolation']['Bezier'])['repeat'](0x2)['yoyo'](!0x0);
this['tweenFast']=new ig['TweenDef'](this['testEnt']['pos'])['to']({
'x':0x12c,'y':0x12c
},0x1f4)['repeat'](0x4)['yoyo'](!0x0);
this['tweenSlow']['chain'](this['tweenFast']);
this['tweenFast']['chain'](this['tweenSlow']);
this['tweenFast']['start']();

},'initTestCase2':function(){
this['initTestCase2Initialized']=!0x0;
this['coordsTween']=new ig['TweenDef']({
'x':0x0,'y':0x0
})['to']({
'x':0x64,'y':0x64
},0x3e8)['easing'](ig['Tween']['Easing']['Bounce']['EaseInOut'])['onStart'](function(_0x1cc289){
console['log']('Start',_0x1cc289);
this['coordsTween']['pause']();

}['bind'](this))['onUpdate'](function(){
0.5<=this['coordsTween']['_currentElapsed']&&this['coordsTween']['stop']();

}['bind'](this))['onStop'](function(_0x44290f){
console['log']('Stop',_0x44290f);

}['bind'](this))['onComplete'](function(_0x582fab){
console['log']('Complete',_0x582fab);

}['bind'](this))['onPause'](function(_0x1f2cbd){
console['log']('Pause',_0x1f2cbd);
this['coordsTween']['resume']();

}['bind'](this))['onResume'](function(_0xed61a3){
console['log']('Resume',_0xed61a3);

}['bind'](this))['start']();

},'initTestCase3':function(){
this['initTestCase3Initialized']=!0x0;
this['spawnTweenEntity']();
this['spawnTweenControlButtons']();

},'initTestCase4':function(){
this['initTestCase4Initialized']=!0x0;
this['testEntityA']=ig['game']['spawnEntity'](EntityTest,0x1c2,0xc8,{
'control':this,'size':new Vector2(0x14,0x28)
});
this['testEntityB']=ig['game']['spawnEntity'](EntityTest,0x1db,0xc8,{
'control':this,'size':new Vector2(0x28,0x14)
});
this['testEntityB']['color']['r']=0xff;
this['testEntityB']['color']['g']=0x0;
this['testEntityB']['color']['b']=0x0;

},'spawnTweenEntity':function(){
this['tweenEntity']=ig['game']['spawnEntity'](EntityTest,0x37f,0x31,{
'control':this,'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
});
this['tweenControl']=new ig['TweenDef'](this['tweenEntity']['pos'])['to']({
'y':0x14a
},0x1388);

},'spawnTweenControlButtons':function(){
this['tweenControlButtons']={
'start':ig['game']['spawnEntity'](EntityButton,0x320,0x32,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),'stop':ig['game']['spawnEntity'](EntityButton,0x320,0x64,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),'pause':ig['game']['spawnEntity'](EntityButton,0x320,0x96,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),'resume':ig['game']['spawnEntity'](EntityButton,0x320,0xc8,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),'end':ig['game']['spawnEntity'](EntityButton,0x320,0xfa,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),'pGame':ig['game']['spawnEntity'](EntityButton,0x320,0x12c,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
})
};
this['setupTweenControlButtons']();

},'setupTweenControlButtons':function(){
var _0xc4a746=null;
for(buttonKey in this['tweenControlButtons'])_0xc4a746=this['tweenControlButtons'][buttonKey],_0xc4a746['name']=buttonKey,_0xc4a746['backgroundColor']=_0xc4a746['color']['getStyle'](),_0xc4a746['foregroundColor']=_0xc4a746['color']['getInvertedColor']()['getStyle'](),_0xc4a746['draw']=function(){
ig['system']['context']['fillStyle']=this['backgroundColor'];
ig['system']['context']['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
ig['system']['context']['fillStyle']=this['foregroundColor'];
ig['system']['context']['font']='18px\x20Arial';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](this['name'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']);

};
this['tweenControlButtons']['start']['clicked']=function(){
console['log']('start');
this['control']['tweenControl']['start']();

};
this['tweenControlButtons']['start']['clicking']=function(){

};
this['tweenControlButtons']['start']['released']=function(){

};
this['tweenControlButtons']['stop']['clicked']=function(){
console['log']('stop');
this['control']['tweenControl']['stop']();

};
this['tweenControlButtons']['stop']['clicking']=function(){

};
this['tweenControlButtons']['stop']['released']=function(){

};
this['tweenControlButtons']['pause']['clicked']=function(){
console['log']('pause');
this['control']['tweenControl']['pause']();

};
this['tweenControlButtons']['pause']['clicking']=function(){

};
this['tweenControlButtons']['pause']['released']=function(){

};
this['tweenControlButtons']['resume']['clicked']=function(){
console['log']('resume');
this['control']['tweenControl']['resume']();

};
this['tweenControlButtons']['resume']['clicking']=function(){

};
this['tweenControlButtons']['resume']['released']=function(){

};
this['tweenControlButtons']['end']['clicked']=function(){
console['log']('end');
this['control']['tweenControl']['end']();

};
this['tweenControlButtons']['end']['clicking']=function(){

};
this['tweenControlButtons']['end']['released']=function(){

};
this['tweenControlButtons']['pGame']['clicked']=function(){
ig['game']['pauseGame']();

};
this['tweenControlButtons']['pGame']['clicking']=function(){

};
this['tweenControlButtons']['pGame']['released']=function(){

};

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
!0x0===this['testCase3Initialized']&&this['drawTestCase3Info']();

},'drawTestCase3Info':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.test-desktop')['requires']('impact.image','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.buttons.button-sound','game.entities.test-control')['defines'](function(){
LevelTestDesktop={
'entities':[{
'type':'EntityBrandingLogoPlaceholder','x':0x128,'y':0x18c,'settings':{
'div_layer_name':'layer_mainmenu','centralize':'true'
}
},{
'type':'EntityButtonMoreGames','x':0x244,'y':0x11c,'settings':{
'div_layer_name':'layer_moregames_mainmenu'
}
},{
'type':'EntityPointer','x':0x260,'y':0x78
},{
'type':'EntityButtonSound','x':0x14c,'y':0x11c
},{
'type':'EntityTestControl','x':0x0,'y':0x0
}],'layer':[{
'name':'background','width':0x10,'height':0x9,'linkWithCollision':!0x1,'visible':0x1,'tilesetName':'media/graphics/backgrounds/desktop/background.jpg','repeat':!0x1,'preRender':!0x0,'distance':'1','tilesize':0x3c,'foreground':!0x1,'data':[[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa,0xb,0xc,0xd,0xe,0xf,0x10],[0x11,0x12,0x13,0x14,0x15,0x16,0x17,0x18,0x19,0x1a,0x1b,0x1c,0x1d,0x1e,0x1f,0x20],[0x21,0x22,0x23,0x24,0x25,0x26,0x27,0x28,0x29,0x2a,0x2b,0x2c,0x2d,0x2e,0x2f,0x30],[0x31,0x32,0x33,0x34,0x35,0x36,0x37,0x38,0x39,0x3a,0x3b,0x3c,0x3d,0x3e,0x3f,0x40],[0x41,0x42,0x43,0x44,0x45,0x46,0x47,0x48,0x49,0x4a,0x4b,0x4c,0x4d,0x4e,0x4f,0x50],[0x51,0x52,0x53,0x54,0x55,0x56,0x57,0x58,0x59,0x5a,0x5b,0x5c,0x5d,0x5e,0x5f,0x60],[0x61,0x62,0x63,0x64,0x65,0x66,0x67,0x68,0x69,0x6a,0x6b,0x6c,0x6d,0x6e,0x6f,0x70],[0x71,0x72,0x73,0x74,0x75,0x76,0x77,0x78,0x79,0x7a,0x7b,0x7c,0x7d,0x7e,0x7f,0x80],[0x81,0x82,0x83,0x84,0x85,0x86,0x87,0x88,0x89,0x8a,0x8b,0x8c,0x8d,0x8e,0x8f,0x90]]
}]
};
LevelTestDesktopResources=[new ig['Image']('media/graphics/backgrounds/desktop/background.jpg')];

});
ig['baked']=!0x0;
ig['module']('game.levels.test-mobile')['requires']('impact.image','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.buttons.button-sound','game.entities.test-control')['defines'](function(){
LevelTestMobile={
'entities':[{
'type':'EntityBrandingLogoPlaceholder','x':0xd8,'y':0x224,'settings':{
'div_layer_name':'layer_mainmenu','centralize':'true'
}
},{
'type':'EntityButtonMoreGames','x':0xee,'y':0x271,'settings':{
'div_layer_name':'layer_moregames_mainmenu'
}
},{
'type':'EntityPointer','x':0x1bc,'y':0xc0
},{
'type':'EntityButtonSound','x':0xf5,'y':0x1ea
},{
'type':'EntityTestControl','x':0x0,'y':0x0
}],'layer':[{
'name':'background','width':0x9,'height':0x10,'linkWithCollision':!0x1,'visible':0x1,'tilesetName':'media/graphics/backgrounds/mobile/background.jpg','repeat':!0x1,'preRender':!0x0,'distance':'1','tilesize':0x3c,'foreground':!0x1,'data':[[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9],[0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12],[0x13,0x14,0x15,0x16,0x17,0x18,0x19,0x1a,0x1b],[0x1c,0x1d,0x1e,0x1f,0x20,0x21,0x22,0x23,0x24],[0x25,0x26,0x27,0x28,0x29,0x2a,0x2b,0x2c,0x2d],[0x2e,0x2f,0x30,0x31,0x32,0x33,0x34,0x35,0x36],[0x37,0x38,0x39,0x3a,0x3b,0x3c,0x3d,0x3e,0x3f],[0x40,0x41,0x42,0x43,0x44,0x45,0x46,0x47,0x48],[0x49,0x4a,0x4b,0x4c,0x4d,0x4e,0x4f,0x50,0x51],[0x52,0x53,0x54,0x55,0x56,0x57,0x58,0x59,0x5a],[0x5b,0x5c,0x5d,0x5e,0x5f,0x60,0x61,0x62,0x63],[0x64,0x65,0x66,0x67,0x68,0x69,0x6a,0x6b,0x6c],[0x6d,0x6e,0x6f,0x70,0x71,0x72,0x73,0x74,0x75],[0x76,0x77,0x78,0x79,0x7a,0x7b,0x7c,0x7d,0x7e],[0x7f,0x80,0x81,0x82,0x83,0x84,0x85,0x86,0x87],[0x88,0x89,0x8a,0x8b,0x8c,0x8d,0x8e,0x8f,0x90]]
}]
};
LevelTestMobileResources=[new ig['Image']('media/graphics/backgrounds/mobile/background.jpg')];

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-play')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPlay=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/play-button.png',0xc3,0xcc),'size':{
'x':0xc3,'y':0xcc
},'init':function(_0x1e03d0,_0x11f311,_0x18faed){
this['parent'](_0x1e03d0,_0x11f311,_0x18faed);
this['addAnim']('idle',0x1,[0x0]);

},'draw':function(){
this['parent']();

},'clicked':function(){
this['parent'](this['release']['bind'](this));

},'clicking':function(){

},'released':function(){

},'release':function(){
this['isEnabled']&&(ig['input']['actions']={

},ig['soundHandler']['sfxPlayer']['play']('clickButton'),ig['game']['titleController']['startTransitionOut']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-setting')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSetting=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/setting-button.png',0x7d,0x85),'size':{
'x':0x7d,'y':0x85
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x295865,_0x5c77ab,_0x58c029){
this['parent'](_0x295865,_0x5c77ab,_0x58c029);
this['addAnim']('iddle',0x1,[0x0]);

},'clicked':function(){
this['parent'](this['release']['bind'](this));

},'clicking':function(){

},'released':function(){

},'release':function(){
this['isEnabled']&&(ig['soundHandler']['sfxPlayer']['play']('clickButton'),ig['game']['titleController']['showSettingPanel']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.title')['requires']('impact.entity')['defines'](function(){
EntityTitle=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/title.png',0x292,0x129),'size':{
'x':0x292,'y':0x129
},'init':function(_0x3c7c62,_0x2a39c0,_0x99543b){
this['parent'](_0x3c7c62,_0x2a39c0,_0x99543b);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.background')['requires']('impact.entity')['defines'](function(){
EntityBackground=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/background/background.png',0x3c0,0x21c),'image':new ig['Image']('media/graphics/sprites/background/background.png'),'center':null,'fillScale':null,'init':function(_0xb24eab,_0xa13515,_0x2380a9){
this['parent'](_0xb24eab,_0xa13515,_0x2380a9);

},'draw':function(){
this['parent']();
var _0x2e8e16=ig['system']['context'];
_0x2e8e16['beginPath']();
_0x2e8e16['rect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
_0x2e8e16['fillStyle']='#8bb68b';
_0x2e8e16['fill']();
_0x2e8e16['closePath']();
_0x2e8e16['fillStyle']='#000000';

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.popup-controller')['requires']('impact.entity')['defines'](function(){
EntityPopupController=ig['Entity']['extend']({
'childArr':[],'spawnEntity':function(_0x2ffedb,_0x56adb1,_0x388ce3,_0x457cbc){
_0x2ffedb=ig['game']['spawnEntity'](_0x2ffedb,this['pos']['x']+_0x56adb1,this['pos']['y']+_0x388ce3,_0x457cbc);
_0x2ffedb['childX']=_0x56adb1;
_0x2ffedb['childY']=_0x388ce3;
this['childArr']['push'](_0x2ffedb);
return _0x2ffedb;

},'kill':function(){
for(var _0x5691c6=this['childArr']['length']-0x1;
0x0<=_0x5691c6;
_0x5691c6--)this['childArr']['pop']()['kill']();
this['childArr']=null;
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.panel')['requires']('impact.entity')['defines'](function(){
EntityPanel=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x292,0x298),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/background/panel.png',0x292,0x298),'init':function(_0x4210cc,_0x592e34,_0x2d36ac){
this['parent'](_0x4210cc,_0x592e34,_0x2d36ac);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-home')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHome=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/home-button.png',0x7e,0x86),'size':{
'x':0x7e,'y':0x86
},'init':function(_0x3f3d0b,_0x4014b7,_0x16f202){
this['parent'](_0x3f3d0b,_0x4014b7,_0x16f202);
this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){
this['parent'](this['release']['bind'](this));

},'clicking':function(){

},'released':function(){

},'release':function(){
this['isEnabled']&&(ig['soundHandler']['sfxPlayer']['play']('clickButton'),ig['game']['titleController']?ig['game']['titleController']['hideSettingPanel']():ig['game']['gameController']&&ig['game']['gameController']['returnToTitle']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-resume')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonResume=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/resume-button.png',0x7e,0x86),'size':{
'x':0x7e,'y':0x86
},'init':function(_0x3cb544,_0x2fd73b,_0x30d0b2){
this['parent'](_0x3cb544,_0x2fd73b,_0x30d0b2);
this['addAnim']('idle',0x1,[0x0]);

},'draw':function(){
this['parent']();

},'clicked':function(){
this['parent'](this['release']['bind'](this));

},'clicking':function(){

},'released':function(){

},'release':function(){
this['isEnabled']&&(ig['input']['actions']={

},ig['soundHandler']['sfxPlayer']['play']('clickButton'),ig['game']['gameController']?ig['game']['gameController']['hidePausePanel']():ig['game']['titleController']&&ig['game']['titleController']['hideSettingPanel']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.icon-sound')['requires']('impact.entity')['defines'](function(){
EntityIconSound=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/icon-sound.png',0x53,0x51),'size':new Vector2(0x53,0x51),'init':function(_0x3187ad,_0x43728d,_0x29039a){
this['parent'](_0x3187ad,_0x43728d,_0x29039a);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.text')['requires']('impact.entity')['defines'](function(){
EntityText=ig['Entity']['extend']({
'text':'','size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(255,\x20255,\x20255,\x200.5)','zIndex':0x2710,'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x4209e5,_0x40266b,_0x3a58ff){
this['parent'](_0x4209e5,_0x40266b,_0x3a58ff);
'undefined'==typeof wm&&_0x3a58ff&&(this['name']=_0x3a58ff['name'],this['useLanguageFile']=_0x3a58ff['useLanguageFile'],this['languageFileSectionName']=_0x3a58ff['languageFileSectionName'],this['text']=eval(this['useLanguageFile'])?ig['game']['language']['selected'][this['languageFileSectionName']][_0x3a58ff['text']]:_0x3a58ff['text'],this['fontSize']=_0x3a58ff['fontSize'],this['fontSize']||(this['fontSize']='24'),this['fontStyle']=_0x3a58ff['fontStyle'],this['fontStyle']||(this['fontStyle']='Arial'),this['fontWeight']=_0x3a58ff['fontWeight'],this['fontWeight']||(this['fontWeight']='bold'),this['fontColor']=_0x3a58ff['fontColor'],this['fontColor']||(this['fontColor']='#fff'),this['backgroundBorderColor']=_0x3a58ff['backgroundBorderColor'],this['backgroundColor']=_0x3a58ff['backgroundColor'],this['backgroundHeight']=_0x3a58ff['backgroundHeight']);

},'update':function(){
this['parent']();
0x0==this['gAlpha']&&this['gAlpha']==this['targetAlpha']&&this['kill']();

},'draw':function(){
this['parent']();
this['backgroundBorderColor']&&(ig['system']['context']['fillStyle']=this['backgroundBorderColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa-0x5,ig['system']['width'],this['backgroundHeight']+0xa));
this['backgroundColor']&&(ig['system']['context']['fillStyle']=this['backgroundColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa,ig['system']['width'],this['backgroundHeight']));
'undefined'==typeof wm&&(ig['system']['context']['fillStyle']=this['fontColor'],ig['system']['context']['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],ig['system']['context']['fillText'](this['text'],this['pos']['x']-ig['system']['context']['measureText'](this['text'])['width']/0x2,this['pos']['y']+this['size']['y']));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.slider-knot')['requires']('impact.entity','game.entities.pointer')['defines'](function(){
EntitySliderKnot=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/knot.png',0x13,0x13),'size':{
'x':0x13,'y':0x13
},'pointer':null,'isHolding':!0x1,'minX':0x0,'maxX':0x0,'changeCallback':null,'sliderBar':null,'zIndex':0x17700,'scaleKnot':0x1,'init':function(_0x1184e6,_0x483d94,_0x30d43c){
this['parent'](_0x1184e6,_0x483d94,_0x30d43c);
this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){
this['isHolding']=!0x0;
this['pointer']=this['clickedFinger']?this['clickedFinger']:ig['game']['getEntitiesByType'](EntityPointer)[0x0];

},'released':function(){
this['isHolding']=!0x1;
this['pointer']=null;
this['changeCallback']&&this['changeCallback']((this['anchoredPositionX']-this['minX'])/(this['maxX']-this['minX']));

},'update':function(){
this['parent']();
this['isHolding']&&null!=this['pointer']&&(this['anchoredPositionX']=(null!=this['pointer']['pos']?this['pointer']['pos']['x']:this['pointer']['x'])-0.5*ig['responsive']['width']-0xa,this['checkLimit'](),(this['pointer']['isReleased']||'up'==this['pointer']['state'])&&this['released']());

},'checkLimit':function(){
this['anchoredPositionX']<this['minX']?this['anchoredPositionX']=this['minX']:this['anchoredPositionX']>this['maxX']&&(this['anchoredPositionX']=this['maxX']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.slider-frame')['requires']('impact.entity')['defines'](function(){
EntitySliderFrame=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/slider-frame.png',0x8c,0x4),'size':new Vector2(0x8c,0x4),'percentage':0x1,'init':function(_0x50c2b0,_0x440de1,_0x214ebf){
this['parent'](_0x50c2b0,_0x440de1,_0x214ebf);
this['addAnim']('idle',0x1,[0x0]);

},'draw':function(){
this['parent']();

},'updatePercentage':function(_0x115d0f){
this['percentage']=_0x115d0f;
0.01>=this['percentage']&&(this['percentage']=0.01);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.shadow-bg')['requires']('impact.entity')['defines'](function(){
EntityShadowBg=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'init':function(_0x4d051c,_0x1bc546,_0x386649){
this['parent'](_0x4d051c,_0x1bc546,_0x386649);

},'draw':function(){
this['parent']();
var _0x276a12=ig['system']['context'];
_0x276a12['fillStyle']='#000000';
_0x276a12['globalAlpha']=0.7;
_0x276a12['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
_0x276a12['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.scale')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'scale':{
'x':0x1,'y':0x1
},'_offset':{
'x':0x0,'y':0x0
},'_scale':{
'x':0x1,'y':0x1
},'_size':{
'x':0x0,'y':0x0
},'init':function(_0x1e5ff1,_0x38efee,_0x2eecd1){
this['parent'](_0x1e5ff1,_0x38efee,_0x2eecd1);
this['_offset']['x']=this['offset']['x'];
this['_offset']['y']=this['offset']['y'];
this['_size']['x']=this['size']['x'];
this['_size']['y']=this['size']['y'];
this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x1cc961=ig['system']['context'];
_0x1cc961['save']();
_0x1cc961['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y']));
_0x1cc961['scale'](this['_scale']['x'],this['_scale']['y']);
null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0);
_0x1cc961['restore']();

},'setScale':function(_0x170f92,_0x1c0573){
var _0x55405e=this['size']['x'],_0x28d56b=this['size']['y'];
this['scale']['x']=_0x170f92||this['scale']['x'];
this['scale']['y']=_0x1c0573||this['scale']['y'];
this['_scale']['x']=this['scale']['x']/ ig['system']['scale'];
this['_scale']['y']=this['scale']['y']/ ig['system']['scale'];
this['offset']['x']=this['_offset']['x']*this['_scale']['x'];
this['offset']['y']=this['_offset']['y']*this['_scale']['y'];
this['size']['x']=this['_size']['x']*this['_scale']['x'];
this['size']['y']=this['_size']['y']*this['_scale']['y'];
this['pos']['x']+=(_0x55405e-this['size']['x'])/0x2;
this['pos']['y']+=(_0x28d56b-this['size']['y'])/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.text.settings')['requires']('impact.entity')['defines'](function(){
EntityTextSettings=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/text/settings.png',0x22e,0x6f),'size':{
'x':0x22e,'y':0x6f
},'init':function(_0x481cd5,_0x55b9a3,_0x63f428){
this['parent'](_0x481cd5,_0x55b9a3,_0x63f428);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.move.moveTo')['requires']('impact.entity')['defines'](function(){
EntityMoveTo=ig['Entity']['extend']({
'ent':[],'targetX':0x1f4,'targetY':0x1f4,'time':0x1,'checkCompleteCallBack':null,'index':0x4,'mode':'horizoltal','init':function(_0x35499a,_0x42adad,_0x2530f0){
this['parent'](_0x35499a,_0x42adad,_0x2530f0);
for(_0x35499a=0x0;
_0x35499a<this['ent']['length'];
_0x35499a++)this['ent'][_0x35499a]['maxVel']['x']=0x2710,this['ent'][_0x35499a]['maxVel']['y']=0x2710;
this['startMove']();

},'startMove':function(){
if('vertical'==this['mode'])for(var _0xa991ab=0x0;
_0xa991ab<this['ent']['length'];
_0xa991ab++)this['ent'][_0xa991ab]['anchoredPositionY']+=this['index']*(0x1/this['time']);
else for(_0xa991ab=0x0;
_0xa991ab<this['ent']['length'];
_0xa991ab++)this['ent'][_0xa991ab]['anchoredPositionX']+=this['index']*(0x1/this['time']);

},'checkMove':function(){
var _0x5b832c=!0x1,_0x4deb75=0x0;
if('vertical'==this['mode']){
if(this['ent'][0x1]['pos']['y']+this['ent'][0x1]['size']['y']/0x2+this['index']*(0x1/this['time'])>=this['targetY']&&(_0x5b832c=!0x0,_0x4deb75=this['targetY']-(this['ent'][0x1]['pos']['y']+this['ent'][0x1]['size']['y']/0x2)),!0x0==_0x5b832c){
for(_0x5b832c=0x0;
_0x5b832c<this['ent']['length'];
_0x5b832c++)this['ent'][_0x5b832c]['anchoredPositionY']-=_0x4deb75;
this['index']=0x0;

}
}else if(this['ent'][0x1]['pos']['x']+this['ent'][0x1]['size']['x']/0x2+this['index']*(0x1/this['time'])>=this['targetX']&&(_0x5b832c=!0x0,_0x4deb75=this['targetX']-(this['ent'][0x1]['pos']['x']+this['ent'][0x1]['size']['x']/0x2)),!0x0==_0x5b832c){
for(_0x5b832c=0x0;
_0x5b832c<this['ent']['length'];
_0x5b832c++)this['ent'][_0x5b832c]['anchoredPositionX']-=_0x4deb75;
this['index']=0x0;

}
},'checkComplete':function(){
return 0x0==this['index']?!0x0:!0x1;

},'update':function(){
this['parent']();
this['startMove']();
this['checkMove']();
!0x0==this['checkComplete']()&&(this['checkCompleteCallBack']&&this['checkCompleteCallBack'](),this['kill']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-origin')['requires']('game.entities.buttons.button','plugins.scale')['defines'](function(){
EntityButtonOrigin=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'_enable':!0x0,'init':function(_0x34dba2,_0x1ca382,_0x353894){
this['parent'](_0x34dba2,_0x1ca382,_0x353894);

},'update':function(){
this['parent']();

},'check':function(){

},'clicked':function(){
this['_enable']&&(ig['soundHandler']['sfxPlayer']['volume'](ig['game']['getSoundVolume']()),ig['soundHandler']['sfxPlayer']['play']('clickButton'),this['controller']&&this['controller']['disableAllButtons'](),this['setPosTween'](this,this['anchoredPositionX'],this['anchoredPositionY']+0xa,0.1,0x0,this['returnPos']));

},'handleClick':function(){

},'enableClick':function(){
this['_enable']=!0x0;

},'disableClick':function(){
this['_enable']=!0x1;

},'clicking':function(){

},'released':function(){

},'draw':function(){
this['parent']();

},'setPosTween':function(_0x34ea1f,_0x2fff83,_0xcd4357,_0x438e64,_0x390828,_0x1b8aa1){
_0x34ea1f['tween']({
'anchoredPositionY':_0xcd4357
},_0x438e64,{
'onComplete':function(){
_0x1b8aa1(_0x34ea1f);

}['bind'](_0x34ea1f),'delay':_0x390828,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'returnPos':function(_0x66b822){
_0x66b822['tween']({
'anchoredPositionY':_0x66b822['anchoredPositionY']-0xa
},0.3,{
'onComplete':function(){
_0x66b822['handleClick']();

}['bind'](_0x66b822),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.on-off-button')['requires']('game.entities.buttons.button-origin')['defines'](function(){
EntityOnOffButton=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/onoff-button.png',0xc4,0x58),'size':{
'x':0xc4,'y':0x58
},'_mode':null,'init':function(_0x2f3ea7,_0x38bfcb,_0x3f00ba){
this['parent'](_0x2f3ea7,_0x38bfcb,_0x3f00ba);
this['addAnim']('on',0x1,[0x0]);
this['addAnim']('off',0x1,[0x1]);
this['_mode']=0x0<ig['soundHandler']['sfxPlayer']['getVolume']()?'on':'off';
this['currentAnim']='on'==this['_mode']?this['anims']['on']:this['anims']['off'];

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent']();
this['_enable']=!0x1;

},'handleClick':function(){
this['parent']();
this['_enable']=!0x0;
'on'==this['_mode']?(this['_mode']='off',this['currentAnim']=this['anims']['off'],ig['game']['setSoundVolume'](0x0),ig['soundHandler']['sfxPlayer']['volume'](0x0)):(this['_mode']='on',this['currentAnim']=this['anims']['on'],ig['game']['setSoundVolume'](0x1),ig['soundHandler']['sfxPlayer']['volume'](0x1));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.setting-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.bg.panel','game.entities.buttons.button-home','game.entities.buttons.button-resume','game.entities.ui.icon-sound','game.entities.text','game.entities.ui.slider-knot','game.entities.ui.slider-frame','game.entities.bg.shadow-bg','plugins.scale','game.entities.text.settings','game.entities.move.moveTo','game.entities.buttons.on-off-button')['defines'](function(){
EntitySettingController=EntityPopupController['extend']({
'currentMode':null,'currentOnPortraitMode':null,'init':function(_0x460a3d,_0x3a424,_0x12d1f6){
this['parent'](_0x460a3d,_0x3a424,_0x12d1f6);
this['spawnEntity'](EntityShadowBg,0x0,0x0,{

});
this['panel']=this['spawnEntity'](EntityPanel,-0x1f4,ig['system']['height']/0x2,{

});
this['soundIcon']=this['spawnEntity'](EntityIconSound,-0x1f4,ig['system']['height']/0x2,{

});
this['homeBtn']=this['spawnEntity'](EntityButtonHome,-0x1f4,ig['system']['height']/0x2,{

});
this['title']=this['spawnEntity'](EntityTextSettings,-0x1f4,ig['system']['height']/0x2,{

});
this['onoffBtn']=this['spawnEntity'](EntityOnOffButton,-0x1f4,ig['system']['width']/0x2,{

});
this['panel']['setScale'](0.8,0.9);
this['title']['setScale'](0.9,0.9);
this['panel']['setAnchoredPosition'](-this['panel']['size']['x']/0x2-0x1f4,-this['panel']['size']['y']/0x2,'center-middle');
this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2-0x1f4,this['panel']['anchoredPositionY']+0x3c,'center-middle');
this['soundIcon']['setAnchoredPosition'](-this['panel']['size']['x']/0x2+0x5a-0x1f4,this['panel']['anchoredPositionY']+0xfa,'center-middle');
this['onoffBtn']['setAnchoredPosition'](-this['panel']['size']['x']/0x2+0xfa-0x1f4,this['panel']['anchoredPositionY']+0xfa,'center-middle');
this['homeBtn']['setAnchoredPosition'](-this['homeBtn']['size']['x']/0x2-0x1f4,this['panel']['anchoredPositionY']+0x1ae,'center-middle');

},'update':function(){
this['parent']();

},'show':function(){
ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':[this['title'],this['panel'],this['homeBtn'],this['soundIcon'],this['onoffBtn']],'targetX':ig['system']['width']/0x2,'targetY':ig['system']['height']/0x2,'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this),'mode':'horizoltal'
});

},'hide':function(_0x2ebbf2){
this['funcCallBack']=_0x2ebbf2;
this['isMoveComplete']=!0x1;
ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':[this['title'],this['panel'],this['homeBtn'],this['soundIcon'],this['onoffBtn']],'targetX':1.5*ig['system']['width'],'targetY':0.5*ig['system']['height'],'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this),'mode':'horizoltal'
});

},'checkMoveComplete':function(){
this['currentOnPortraitMode']=this['currentMode']=null;
this['funcCallBack']&&this['funcCallBack']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.title-controller')['requires']('impact.entity','plugins.handlers.size-handler','game.entities.buttons.button-play','game.entities.buttons.button-setting','game.entities.ui.title','game.entities.buttons.button-more-games','game.entities.bg.background','game.entities.controllers.setting-controller')['defines'](function(){
EntityTitleController=ig['Entity']['extend']({
'playBtn':null,'moreBtn':null,'settingBtn':null,'fullscreenBtn':null,'settingPanel':null,'bgImg':new ig['Image']('media/graphics/sprites/background/background.png'),'currentMode':null,'mode':'landscape','init':function(_0x53a8af,_0x13b452,_0x5dc8de){
this['parent'](_0x53a8af,_0x13b452,_0x5dc8de);
ig['game']['gameController']=null;
ig['game']['titleController']=this;
ig['loader']['_drawStatus']=0x0;
this['fullscreenBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xa,0xa,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen.png')
});
ig['game']['spawnEntity'](EntityBackground,0x0,0x0,{

});
this['titleLogo']=ig['game']['spawnEntity'](EntityTitle,0.5*ig['system']['width'],0.1*ig['system']['height'],{

});
this['playBtn']=ig['game']['spawnEntity'](EntityButtonPlay,0.5*ig['system']['width']-0x49,0.625*ig['system']['height'],{

});
this['settingBtn']=ig['game']['spawnEntity'](EntityButtonSetting,0x64,0x64,{

});
ig['system']['width']<ig['system']['height']?this['titleLogo']['setScale'](0.8,0.8):this['titleLogo']['setScale'](0x1,0x1);
this['titleLogo']['setAnchoredPosition'](-this['titleLogo']['size']['x']/0x2,-0x17c,'center-middle');
_SETTINGS['MoreGames']['Enabled']?(this['moreBtn']=ig['game']['spawnEntity'](EntityButtonMoreGames,0.5*ig['system']['width']-0xc8,0.5*ig['system']['height']+0x64,{

}),this['playBtn']['setAnchoredPosition'](-this['playBtn']['size']['x']/0x2,0x1,'center-middle'),this['moreBtn']['setAnchoredPosition'](-0xe6,0x1*this['playBtn']['size']['y'],'center-middle'),this['settingBtn']['setAnchoredPosition'](0x64,0x1*this['playBtn']['size']['y'],'center-middle')):(this['playBtn']['setAnchoredPosition'](-this['playBtn']['size']['x']/0x2,-0x14,'center-middle'),this['settingBtn']['setAnchoredPosition'](-this['settingBtn']['size']['x']/0x2,0xc8,'center-middle'));

},'ready':function(){
this['parent']();

},'update':function(){
this['parent']();
0x2<=ig['game']['getEntitiesByType'](EntityPointer)['length']&&ig['game']['getEntitiesByType'](EntityPointer)[0x1]['kill']();
ig['system']['width']<ig['system']['height']?(this['titleLogo']['setScale'](0.73,0.73),this['titleLogo']['anchoredPositionX']=-this['titleLogo']['size']['x']/0x2+0x1c,this['titleLogo']['anchoredPositionY']=-0x118):(this['titleLogo']['setScale'](0x1,0x1),this['titleLogo']['anchoredPositionX']=-this['titleLogo']['size']['x']/0x2+0x3c,this['titleLogo']['anchoredPositionY']=-0x168);

},'startTransitionOut':function(){
ig['game']['director']['nextLevel']();

},'showSettingPanel':function(){
this['fullscreenBtn']['isEnabled']=!0x1;
this['fullscreenBtn']['enableFullscreenButton']=!0x1;
this['fullscreenBtn']['hide']();
this['playBtn']['isEnabled']=!0x1;
this['settingBtn']['isEnabled']=!0x1;
this['moreBtn']&&(this['moreBtn']['isEnabled']=!0x1,this['moreBtn']['hide']());
this['settingPanel']=ig['game']['spawnEntity'](EntitySettingController,0x0,0x0,{

});
this['settingPanel']['show']();

},'hideSettingPanel':function(){
this['fullscreenBtn']['isEnabled']=!0x0;
this['fullscreenBtn']['enableFullscreenButton']=!0x0;
this['fullscreenBtn']['show']();
this['playBtn']['isEnabled']=!0x0;
this['settingBtn']['isEnabled']=!0x0;
this['moreBtn']&&(this['moreBtn']['isEnabled']=!0x0,this['moreBtn']['show']());
this['settingPanel']['hide'](this['killSettingPanel']['bind'](this));

},'killSettingPanel':function(){
this['settingPanel']&&(this['settingPanel']['kill'](),this['settingPanel']=null);

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.title')['requires']('impact.image','game.entities.controllers.title-controller')['defines'](function(){
LevelTitle={
'entities':[{
'type':'EntityTitleController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-pause')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPause=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/pause-button.png',0x6d,0x74),'size':{
'x':0x6d,'y':0x74
},'paddlePlayer':null,'isClicked':!0x1,'init':function(_0x1b1915,_0x47a94,_0x50ec68){
this['parent'](_0x1b1915,_0x47a94,_0x50ec68);
this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){
ig['game']['tutorialController']||(this['isClicked']=!0x0,this['parent'](this['release']['bind'](this)));

},'clicking':function(){

},'released':function(){

},'release':function(){
this['isEnabled']&&this['isClicked']&&(ig['soundHandler']['sfxPlayer']['play']('clickButton'),ig['game']['gameController']&&(this['isClicked']=!0x1,ig['game']['gameController']['showPausePanel']()));

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.table')['requires']('impact.entity')['defines'](function(){
EntityTable=ig['Entity']['extend']({
'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'widthTable':0x0,'heightTable':0x0,'lineWidthRetangle':0x14,'lineWidthStraightVer':0x3,'lineWidthStraightHor':0x6,'sizeStraightHor':0xd,'currentWidth':null,'currentHeight':null,'init':function(_0x5d6293,_0x161997,_0xe2c3d3){
this['parent'](_0x5d6293,_0x161997,_0xe2c3d3);
ig['ua']['mobile']?ig['system']['width']>ig['system']['height']?(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2):(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2,this['widthTable']>=ig['system']['width']-0x64&&(this['widthTable']=ig['system']['width']/0x2,this['heightTable']=0x2*this['widthTable'])):ig['system']['width']>ig['system']['height']?(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2):(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2,this['widthTable']>=ig['system']['width']-0x64&&(this['widthTable']=ig['system']['width']/1.5,this['heightTable']=0x2*this['widthTable']));
this['lineWidthRetangle']=0x1e;
this['lineWidthStraightVer']=0x5;
this['lineWidthStraightHor']=0x9;
this['sizeStraightHor']=0xd*1.7;
this['setAnchoredPosition'](-this['widthTable']/0x2,-this['heightTable']/0x2,'center-middle');
CONSTS['table']['width']=this['widthTable'];
CONSTS['table']['height']=this['heightTable'];
CONSTS['table']['posX']=this['pos']['x'];
CONSTS['table']['posY']=this['pos']['y'];
CONSTS['table']['serviceAreaTop']=this['pos']['y']+0.25*this['heightTable'];
CONSTS['table']['serviceAreaBottom']=this['pos']['y']+0.75*this['heightTable'];

},'update':function(){
this['parent']();
var _0x2debeb=CONSTS['table'];
_0x2debeb['width']=this['widthTable'];
_0x2debeb['height']=this['heightTable'];
_0x2debeb['posX']=this['pos']['x'];
_0x2debeb['posY']=this['pos']['y'];
_0x2debeb['serviceAreaTop']=this['pos']['y']+0.25*this['heightTable'];
_0x2debeb['serviceAreaBottom']=this['pos']['y']+0.75*this['heightTable'];
_0x2debeb['serviceArea']=_0x2debeb['height']/0x2-(_0x2debeb['serviceAreaTop']-_0x2debeb['posY']);
this['widthTable']==this['currentWidth']&&this['heightTable']==this['currentHeight']&&null!=this['currentHeight']&&null!=this['currentWidth']||(ig['ua']['mobile']?ig['system']['width']>ig['system']['height']?(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2):(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2,this['widthTable']>=ig['system']['width']-0x64&&(this['widthTable']=ig['system']['width']/0x2,this['heightTable']=0x2*this['widthTable'])):ig['system']['width']>ig['system']['height']?(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2+0x32):(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2,this['widthTable']>=ig['system']['width']-0x64&&(this['widthTable']=ig['system']['width']/1.5,this['heightTable']=0x2*this['widthTable'])),this['currentHeight']=this['heightTable'],this['currentWidth']=this['widthTable'],this['setAnchoredPosition'](-this['widthTable']/0x2,-this['heightTable']/0x2,'center-middle'));

},'draw':function(){
this['parent']();
var _0x471155=ig['system']['context'],_0x558537=CONSTS['table'],_0x1c834d=_0x558537['width'],_0x23f005=_0x558537['height'],_0x1f8149=_0x558537['posX'],_0x46dcbb=_0x558537['posY'],_0x3628d8=_0x558537['singleSide'],_0x1ac18a=_0x558537['straightLineWidth'],_0x2ed80f=_0x558537['serviceAreaTop'],_0xab3e68=_0x558537['serviceAreaBottom'],_0x38cd88=_0x558537['colorLine'];
_0x471155['beginPath']();
_0x471155['lineWidth']=''+_0x558537['lineWidthRect'];
_0x471155['strokeStyle']=_0x38cd88;
_0x471155['rect'](_0x1f8149,_0x46dcbb,_0x1c834d,_0x23f005);
_0x471155['stroke']();
_0x471155['beginPath']();
_0x471155['fillStyle']=_0x558537['colorTable'];
_0x471155['fillRect'](_0x1f8149,_0x46dcbb,_0x1c834d,_0x23f005);
_0x471155['stroke']();
_0x471155['beginPath']();
_0x471155['lineWidth']=''+_0x1ac18a;
_0x471155['strokeStyle']=_0x38cd88;
_0x471155['moveTo'](_0x1f8149+_0x3628d8,_0x46dcbb);
_0x471155['lineTo'](_0x1f8149+_0x3628d8,_0x46dcbb+_0x23f005);
_0x471155['stroke']();
_0x471155['beginPath']();
_0x471155['lineWidth']=''+_0x1ac18a;
_0x471155['strokeStyle']=_0x38cd88;
_0x471155['moveTo'](_0x1f8149+_0x1c834d-_0x3628d8,_0x46dcbb);
_0x471155['lineTo'](_0x1f8149+_0x1c834d-_0x3628d8,_0x46dcbb+_0x23f005);
_0x471155['stroke']();
_0x471155['beginPath']();
_0x471155['lineWidth']=''+_0x1ac18a;
_0x471155['strokeStyle']=_0x38cd88;
_0x471155['moveTo'](_0x1f8149+_0x3628d8,_0x2ed80f);
_0x471155['lineTo'](_0x1f8149+_0x1c834d-_0x3628d8,_0x2ed80f);
_0x471155['stroke']();
_0x471155['beginPath']();
_0x471155['lineWidth']=''+_0x1ac18a;
_0x471155['strokeStyle']=_0x38cd88;
_0x471155['moveTo'](_0x1f8149+_0x3628d8,_0xab3e68);
_0x471155['lineTo'](_0x1f8149+_0x1c834d-_0x3628d8,_0xab3e68);
_0x471155['stroke']();
_0x471155['beginPath']();
_0x471155['lineWidth']=''+_0x1ac18a;
_0x471155['strokeStyle']=_0x38cd88;
_0x471155['moveTo'](_0x1f8149+_0x1c834d/0x2,_0x2ed80f);
_0x471155['lineTo'](_0x1f8149+_0x1c834d/0x2,_0xab3e68);
_0x471155['stroke']();
_0x471155['beginPath']();
_0x471155['lineWidth']=''+_0x1ac18a;
_0x471155['strokeStyle']=_0x38cd88;
_0x471155['moveTo'](_0x1f8149+_0x1c834d/0x2,_0x46dcbb);
_0x471155['lineTo'](_0x1f8149+_0x1c834d/0x2,_0x46dcbb+_0x558537['shortLine']);
_0x471155['stroke']();
_0x471155['beginPath']();
_0x471155['lineWidth']=''+_0x1ac18a;
_0x471155['strokeStyle']=_0x38cd88;
_0x471155['moveTo'](_0x1f8149+_0x1c834d/0x2,_0x46dcbb+_0x23f005);
_0x471155['lineTo'](_0x1f8149+_0x1c834d/0x2,_0x46dcbb+_0x23f005-_0x558537['shortLine']);
_0x471155['stroke']();
_0x471155['beginPath']();
_0x471155['lineWidth']=''+CONSTS['table']['widthNet'];
_0x471155['strokeStyle']=_0x38cd88;
_0x471155['moveTo'](_0x1f8149-0x32,_0x46dcbb+_0x23f005/0x2);
_0x471155['lineTo'](_0x1f8149+_0x1c834d+0x32,_0x46dcbb+_0x23f005/0x2);
_0x471155['stroke']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.effect-ball')['requires']('impact.entity')['defines'](function(){
EntityEffectBall=ig['Entity']['extend']({
'radius':0x0,'timeStartDrawEffect':0x0,'timeDrawEffect':0x0,'subGlobalAlpha':0x0,'scaleEffect':0x1,'type':0x0,'init':function(_0x1c1161,_0x4c558d,_0x726d1){
this['parent'](_0x1c1161,_0x4c558d,_0x726d1);
this['timeDrawEffect']=0.3;
this['radius']=_0x726d1['radius'];
this['timeStartDrawEffect']=_0x726d1['timeStart'];
this['scaleEffect']=_0x726d1['scaleEffect'];
this['type']=Math['floor'](0x4*Math['random']()+0x1);

},'update':function(){
this['parent']();
(Date['now']()-this['timeStartDrawEffect'])/0x3e8>this['timeDrawEffect']&&this['kill']();
this['radius']+=0.5;

},'draw':function(){
this['parent']();
var _0x3ed8ec=ig['system']['context'];
_0x3ed8ec['globalAlpha']-=this['subGlobalAlpha'];
this['subGlobalAlpha']+=(0x1-this['subGlobalAlpha'])/(this['timeDrawEffect']/ ig['system']['tick']);
_0x3ed8ec['beginPath']();
_0x3ed8ec['lineWidth']='1';
switch(this['type']){
case 0x1:_0x3ed8ec['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']+this['radius']);
_0x3ed8ec['lineTo'](this['pos']['x']+this['radius']+0x19*this['scaleEffect'],this['pos']['y']+this['radius']+0xf*this['scaleEffect']);
_0x3ed8ec['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']+this['radius']+0x19*this['scaleEffect']);
_0x3ed8ec['moveTo'](this['pos']['x']-this['radius'],this['pos']['y']-this['radius']);
_0x3ed8ec['lineTo'](this['pos']['x']-this['radius']-0x14*this['scaleEffect'],this['pos']['y']-this['radius']-0x5*this['scaleEffect']);
_0x3ed8ec['lineTo'](this['pos']['x']-this['radius']-0xf*this['scaleEffect'],this['pos']['y']-this['radius']-0xf*this['scaleEffect']);
_0x3ed8ec['moveTo'](this['pos']['x']-this['radius'],this['pos']['y']+this['radius']);
_0x3ed8ec['lineTo'](this['pos']['x']-this['radius']-0x19*this['scaleEffect'],this['pos']['y']+this['radius']+0xa*this['scaleEffect']);
_0x3ed8ec['lineTo'](this['pos']['x']-this['radius']-0x14*this['scaleEffect'],this['pos']['y']+this['radius']+0x14*this['scaleEffect']);
_0x3ed8ec['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']-this['radius']);
_0x3ed8ec['lineTo'](this['pos']['x']+this['radius']+0x1e*this['scaleEffect'],this['pos']['y']-this['radius']-0xf*this['scaleEffect']);
_0x3ed8ec['lineTo'](this['pos']['x']+this['radius']+0x19*this['scaleEffect'],this['pos']['y']-this['radius']-0x19*this['scaleEffect']);
_0x3ed8ec['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']);
_0x3ed8ec['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']+0x5*this['scaleEffect']);
_0x3ed8ec['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']-0x5*this['scaleEffect']);
break;
case 0x2:_0x3ed8ec['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']+this['radius']);
_0x3ed8ec['lineTo'](this['pos']['x']+this['radius']+0x19*this['scaleEffect'],this['pos']['y']+this['radius']+0xf*this['scaleEffect']);
_0x3ed8ec['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']+this['radius']+0x19*this['scaleEffect']);
_0x3ed8ec['moveTo'](this['pos']['x']-this['radius'],this['pos']['y']+this['radius']);
_0x3ed8ec['lineTo'](this['pos']['x']-this['radius']-0x19*this['scaleEffect'],this['pos']['y']+this['radius']+0xa*this['scaleEffect']);
_0x3ed8ec['lineTo'](this['pos']['x']-this['radius']-0x14*this['scaleEffect'],this['pos']['y']+this['radius']+0x14*this['scaleEffect']);
_0x3ed8ec['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']);
_0x3ed8ec['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']+0x5*this['scaleEffect']);
_0x3ed8ec['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']-0x5*this['scaleEffect']);
break;
case 0x3:_0x3ed8ec['moveTo'](this['pos']['x']-this['radius'],this['pos']['y']-this['radius']);
_0x3ed8ec['lineTo'](this['pos']['x']-this['radius']-0x14*this['scaleEffect'],this['pos']['y']-this['radius']-0x5*this['scaleEffect']);
_0x3ed8ec['lineTo'](this['pos']['x']-this['radius']-0xf*this['scaleEffect'],this['pos']['y']-this['radius']-0xf*this['scaleEffect']);
_0x3ed8ec['moveTo'](this['pos']['x']-this['radius'],this['pos']['y']+this['radius']);
_0x3ed8ec['lineTo'](this['pos']['x']-this['radius']-0x19*this['scaleEffect'],this['pos']['y']+this['radius']+0xa*this['scaleEffect']);
_0x3ed8ec['lineTo'](this['pos']['x']-this['radius']-0x14*this['scaleEffect'],this['pos']['y']+this['radius']+0x14*this['scaleEffect']);
break;
case 0x4:_0x3ed8ec['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']+this['radius']),_0x3ed8ec['lineTo'](this['pos']['x']+this['radius']+0x19*this['scaleEffect'],this['pos']['y']+this['radius']+0xf*this['scaleEffect']),_0x3ed8ec['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']+this['radius']+0x19*this['scaleEffect']),_0x3ed8ec['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']-this['radius']),_0x3ed8ec['lineTo'](this['pos']['x']+this['radius']+0x1e*this['scaleEffect'],this['pos']['y']-this['radius']-0xf*this['scaleEffect']),_0x3ed8ec['lineTo'](this['pos']['x']+this['radius']+0x19*this['scaleEffect'],this['pos']['y']-this['radius']-0x19*this['scaleEffect']),_0x3ed8ec['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']),_0x3ed8ec['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']+0x5*this['scaleEffect']),_0x3ed8ec['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']-0x5*this['scaleEffect']);

}_0x3ed8ec['closePath']();
_0x3ed8ec['fillStyle']='#000000';
_0x3ed8ec['fill']();
_0x3ed8ec['stroke']();
_0x3ed8ec['globalAlpha']=0x1;
_0x3ed8ec['fillStyle']='#ffffff';

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.ball')['requires']('impact.entity','game.entities.as.table','game.entities.as.effect-ball')['defines'](function(){
EntityBall=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'zIndex':0x834,'radius':0xa,'vector':{
'x':0x0,'y':0x0
},'size':{
'x':0x0,'y':0x0
},'center':{
'x':0x0,'y':0x0
},'turn':!0x0,'touchPaddle':!0x1,'maxRadius':0xd,'minRadius':0xa,'isToMin':!0x1,'isToMax':!0x0,'high':0x3,'timeFly':0x0,'allowEffect':!0x1,'isTouch':!0x1,'isTouchToHit':!0x1,'isInTable':!0x0,'table':null,'isInPlayer':!0x1,'isInCpu':!0x1,'numberTouch':0x0,'deltaRadius':0x0,'xOrigin':0x0,'yOrigin':0x0,'nextOne':!0x0,'isMove':!0x1,'isPause':!0x1,'currentPosition':'player','indexHight':0x1e,'scaleEffect':0.7,'lineWidthBall':0x5,'checkMobileHorizontalMode':!0x1,'checkMobileVerticalMode':!0x1,'currentMode':null,'currentOnPortraitMode':null,'anchoredX':0x0,'anchoredY':0x0,'curentResolution':0x0,'_firstServe':!0x0,'_secondServe':!0x1,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/tennis.png',0x37,0x37),'_currenScale':CONSTS['ball']['defaultScale'],'_maxScale':CONSTS['ball']['maxScale'],'_minScale':CONSTS['ball']['minScale'],'size':{
'x':0x37,'y':0x37
},'init':function(_0x4fa4c5,_0x4cb1a4,_0x1070f1){
this['parent'](_0x4fa4c5,_0x4cb1a4,_0x1070f1);
this['addAnim']('idle',0x1,[0x0]);
this['setScale'](this['_currenScale'],this['_currenScale']);
this['maxVel']['x']=CONSTS['ball']['maxVelX'];
this['maxVel']['y']=CONSTS['ball']['maxVelY'];
this['xOrigin']=this['pos']['x'];
this['yOrigin']=this['pos']['y'];
ig['ua']['mobile']&&(this['minRadius']=this['radius']=0x19,this['maxRadius']=this['minRadius']+0xc,this['scaleEffect']=0x2,this['indexHight']=0x1e,this['lineWidthBall']*=0x2);
this['anchoredX']=ig['responsive']['halfWidth'];
this['anchoredY']=ig['responsive']['halfHeight']+CONSTS['table']['height']/0x2;
this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight'];

},'update':function(){
if(!this['isPause']){
this['parent']();
if(ig['ua']['mobile']){
if(ig['system']['width']>ig['system']['height']&&('horizontal'!=this['currentMode']||null==this['currentMode']))this['checkMobileHorizontalMode']=!0x0,this['currentMode']='horizontal';
else if(ig['system']['width']<ig['system']['height']&&('vertical'!=this['currentMode']||null==this['currentMode']))this['checkMobileVerticalMode']=!0x0,this['currentMode']='vertical';
!0x0==this['checkMobileHorizontalMode']?(this['minRadius']=this['radius']=CONSTS['table']['width']/0x19,this['maxRadius']=this['minRadius']+0x8,this['scaleEffect']=0x1,this['indexHight']=0x1e,this['lineWidthBall']=0x5,this['checkMobileHorizontalMode']=!0x1):!0x0==this['checkMobileVerticalMode']&&(this['minRadius']=this['radius']=CONSTS['table']['width']/0x19,this['maxRadius']=this['minRadius']+0x8,this['scaleEffect']=0x1,this['indexHight']=0x1e,this['lineWidthBall']=0x5,this['checkMobileVerticalMode']=!0x1);

}else if(ig['system']['width']<ig['system']['height']&&(null==this['currentOnPortraitMode']||'vertical'==this['currentOnPortraitMode']))this['minRadius']=this['radius']=CONSTS['table']['width']/0x19,this['maxRadius']=this['minRadius']+0xa,this['scaleEffect']=0x1,this['indexHight']=0x1e,this['lineWidthBall']=0x5,this['currentOnPortraitMode']='horizontal';
else if(ig['system']['width']>ig['system']['height']&&(null==this['currentOnPortraitMode']||'horizontal'==this['currentOnPortraitMode']))this['minRadius']=this['radius']=CONSTS['table']['width']/0x19,this['maxRadius']=this['minRadius']+0xa,this['scaleEffect']=0x1,this['indexHight']=0x1e,this['lineWidthBall']=0x5,this['checkMobileHorizontalMode']=!0x1,this['currentOnPortraitMode']='vertical';
this['center']['x']=this['pos']['x']+this['size']['x']/0x2;
this['center']['y']=this['pos']['y']+this['size']['y']/0x2;
if(0x0!=this['vel']['x']||0x0!=this['vel']['y'])this['updateScale'](),this['isMove']=!0x0;
!0x1==this['isMove']&&(!0x0==this['turn']?(this['pos']['y']=CONSTS['table']['posY']+CONSTS['table']['height']+this['size']['y']/0x2,this['pos']['x']=CONSTS['table']['posX']+0.75*CONSTS['table']['width']-this['size']['x']/0x2):(this['pos']['y']=CONSTS['table']['posY']-0x2*this['size']['y'],this['pos']['x']=CONSTS['table']['posX']+0.25*CONSTS['table']['width']-this['size']['x']/0x2));
this['checkBallInTable']();

}ig['responsive']['halfWidth']/ ig['responsive']['halfHeight']!=this['curentResolution']&&(this['pos']['x']=this['anchoredX']+ig['responsive']['halfWidth'],this['pos']['y']=this['anchoredY']+ig['responsive']['halfHeight'],this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight']);
this['anchoredX']=this['pos']['x']-ig['responsive']['halfWidth'];
this['anchoredY']=this['pos']['y']-ig['responsive']['halfHeight'];

},'updateScale':function(){
this['touchPaddle']&&(this['touchPaddle']=!0x1);
this['_currenScale']+=this['deltaRadius'];
this['_currenScale']>=this['_maxScale']?(this['deltaRadius']=-this['deltaRadius'],this['_currenScale']=this['_maxScale']):this['_currenScale']<=this['_minScale']&&(this['deltaRadius']=-this['deltaRadius'],this['_currenScale']=this['_minScale']);
this['setScale'](this['_currenScale'],this['_currenScale']);

},'draw':function(){
this['parent']();
this['allowEffect']&&(this['allowEffect']=!0x1);

},'scaleBall':function(){
this['touchPaddle']&&(this['isToMax']=!0x0,this['touchPaddle']=this['isToMin']=!0x1);
this['isToMax']&&(this['radius']+=this['deltaRadius'],this['isToMax']=!0x0,this['isToMin']=!0x1);
this['isToMin']&&(this['radius']-=this['deltaRadius'],this['isToMin']=!0x0,this['isToMax']=!0x1);
this['radius']>=this['maxRadius']?(this['isToMin']=!0x0,this['isToMax']=!0x1):this['radius']<=this['minRadius']&&(this['isToMin']=!0x1,this['allowEffect']=this['isToMax']=!0x0);

},'checkBallInTable':function(){
var _0x4252df=CONSTS['table'];
this['isInTable']=this['center']['x']>_0x4252df['posX']-0x0+_0x4252df['singleSide']&&this['center']['x']<_0x4252df['posX']+_0x4252df['width']+0x0-_0x4252df['singleSide']&&this['center']['y']>=_0x4252df['posY']-0x0&&this['center']['y']<=_0x4252df['posY']+_0x4252df['height']+0x0?!0x0:!0x1;
this['center']['y']<_0x4252df['posY']+_0x4252df['height']/0x2?(this['isInCpu']=!0x0,this['isInPlayer']=!0x1):this['center']['y']>_0x4252df['posY']+_0x4252df['height']/0x2+0x0&&(this['isInCpu']=!0x1,this['isInPlayer']=!0x0);
_0x4252df=!0x1;
'cpu'===this['currentPosition']&&!0x1==this['isInCpu']?(this['currentPosition']='player',_0x4252df=!0x0):'player'===this['currentPosition']&&!0x1==this['isInPlayer']&&(this['currentPosition']='cpu',_0x4252df=!0x0);
!0x0==_0x4252df&&(this['numberTouch']=0x0);

},'resetPosition':function(){
(this['nextOne']=!this['nextOne'])?(this['pos']['x']=ig['responsive']['width']/0x2,this['pos']['y']=CONSTS['table']['posY']+CONSTS['table']['height']-0x3*this['size']['y'],this['turn']=!0x0):(this['pos']['x']=ig['responsive']['width']/0x2,this['pos']['y']=CONSTS['table']['posY']+0x3*this['size']['y'],this['turn']=!0x1);
this['vel']['x']=0x0;
this['vel']['y']=0x0;
this['_currenScale']=CONSTS['ball']['defaultScale'];
this['setScale'](this['_currenScale'],this['_currenScale']);
this['high']=0x3;
this['isMove']=!0x1;
this['_firstServe']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.paddle')['requires']('impact.entity','game.entities.as.ball','game.entities.as.table','plugins.scale')['defines'](function(){
EntityPaddle=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'zIndex':0x898,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/paddle.png',0xa6,0xa6),'size':{
'x':0xa6,'y':0xa6
},'isClicking':!0x0,'center':{
'x':0x0,'y':0x0
},'ball':null,'table':null,'shadow':null,'score':0x0,'coefficientScale':0x3,'currentMode':null,'checkMobileHorizontalMode':!0x1,'checkMobileVerticalMode':!0x1,'currentScale':null,'sizeX':0x0,'init':function(_0x2d01ed,_0x185955,_0x3988ad){
this['parent'](_0x2d01ed,_0x185955,_0x3988ad);
this['addAnim']('idle',0x1,[0x0]);
this['ball']=ig['game']['getEntitiesByType'](EntityBall)[0x0];
this['table']=ig['game']['getEntitiesByType'](EntityTable)[0x0];
this['sizeX']=this['size']['x'];
ig['ua']['mobile']?this['setScale'](0.8,0.8):this['setScale'](0x1,0x1);
this['scaleEffect']=0x1;

},'update':function(){
this['parent']();
this['coefficientScale']=this['table']['widthTable']/0x4/this['sizeX'];

},'updateCenter':function(){
this['center']['x']=this['pos']['x']+this['size']['x']/0x2;
this['center']['y']=this['pos']['y']+this['size']['y']/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.paddle-cpu')['requires']('impact.entity','game.entities.as.paddle','game.entities.as.ball')['defines'](function(){
EntityPaddleCpu=EntityPaddle['extend']({
'type':ig['Entity']['TYPE']['B'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/paddle-cpu.png',0xa6,0xa6),'size':{
'x':0xa6,'y':0xa6
},'center':{
'x':0x0,'y':0x0
},'yLimit':0x0,'allowEffect':!0x1,'score':0x0,'table':null,'checkToHit':!0x1,'isPause':!0x1,'scaleEffect':0.5,'startDrawEffect':0x0,'subGlobalAlpha':0x0,'posXEffect':0x0,'posYEffect':0x0,'radiusEffect':0xa,'anchoredX':0x0,'anchoredY':0x0,'curentResolution':0x0,'init':function(_0x1eb4a9,_0x21d26c,_0x52403f){
this['parent'](_0x1eb4a9,_0x21d26c,_0x52403f);
this['addAnim']('idle',0x1,[0x0]);
this['maxVel']['x']=0x3e8;
this['maxVel']['y']=0x3e8;
this['yLimit']=this['table']['anchoredPositionY'];
this['table']=ig['game']['getEntitiesByType'](EntityTable)[0x0];
this['anchoredX']=ig['responsive']['halfWidth'];
this['anchoredY']=ig['responsive']['halfHeight']+this['table']['heightTable']/0x2;
this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight'];

},'update':function(){
this['isPause']||(this['parent'](),this['updateCenter'](),this['ball']['turn']&&!this['ball']['isMove']?this['resetPosition']():this['vel']['x']=0x8*(this['ball']['center']['x']-this['center']['x']),this['yLimit']=this['table']['pos']['y']-this['size']['y']+0x32,ig['ua']['mobile']&&(this['yLimit']=ig['system']['width']<ig['system']['height']?this['table']['pos']['y']-1.5*this['size']['y']:this['table']['pos']['y']-this['size']['y']+0x19),this['hitTheBall']());
ig['responsive']['halfWidth']/ ig['responsive']['halfHeight']!=this['curentResolution']&&(this['pos']['x']=this['anchoredX']+ig['responsive']['halfWidth'],this['pos']['y']=this['anchoredY']+ig['responsive']['halfHeight'],this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight']);
this['anchoredX']=this['pos']['x']-ig['responsive']['halfWidth'];
this['anchoredY']=this['pos']['y']-ig['responsive']['halfHeight'];

},'check':function(){
!0x0!=this['ball']['turn']&&!(Math['sqrt']((this['center']['x']-this['ball']['center']['x'])*(this['center']['x']-this['ball']['center']['x'])+(this['center']['y']-this['ball']['center']['y'])*(this['center']['y']-this['ball']['center']['y']))>this['size']['x']/0x4+this['ball']['size']['x']/0x4)&&(ig['soundHandler']['sfxPlayer']['play']('touchPaddle'),this['forceOfCpuToBall'](),this['ball']['turn']=!0x0,this['allowEffect']=this['ball']['touchPaddle']=!0x0,this['ball']['isTouch']=!0x1,this['ball']['isTouchToHit']=!0x1,this['ball']['numberTouch']=0x0,this['checkToHit']=!0x1,this['startDrawEffect']=Date['now'](),this['subGlobalAlpha']=0x0,this['posXEffect']=this['ball']['center']['x'],this['posYEffect']=this['center']['y'],this['radiusEffect']=0xa);

},'_randomPos':{
'x':0x0,'y':0x0
},'forceOfCpuToBall':function(){
var _0x52db76=CONSTS['table'],_0x374d1a=_0x52db76['posY']+0.9*_0x52db76['height'],_0xda2eff=_0x52db76['posY']+0.5*_0x52db76['height']+0.4*_0x52db76['serviceArea'],_0x446419=_0x52db76['posX']+0x2*_0x52db76['singleSide'],_0x1adb77=_0x52db76['posX']+_0x52db76['width']-0x1*_0x52db76['singleSide'];
this['ball']['_firstServe']&&(this['ball']['_firstServe']=!0x1,_0x374d1a=0.75*_0x52db76['serviceAreaBottom'],_0x446419=_0x52db76['posX']+0.5*_0x52db76['width']+0x1*_0x52db76['singleSide']);
this['_randomPos']['y']=Math['floor'](Math['random']()*(_0x374d1a-_0xda2eff))+_0xda2eff;
this['_randomPos']['x']=Math['floor'](Math['random']()*(_0x1adb77-_0x446419))+_0x446419;
this['ball']['vel']['x']=this['_randomPos']['x']-this['ball']['center']['x'];
this['ball']['vel']['y']=this['_randomPos']['y']-this['ball']['center']['y'];
_0x52db76=Math['abs']((this['ball']['center']['y']-this['_randomPos']['y'])/this['ball']['vel']['y']);
this['ball']['deltaRadius']=(this['ball']['_maxScale']-this['ball']['_minScale']+(this['ball']['_maxScale']-this['ball']['_currenScale']))/(_0x52db76/ ig['system']['tick']);
this['ball']['timeFly']=_0x52db76;

},'updateCenter':function(){
this['center']['x']=this['pos']['x']+this['size']['x']/0x2;
this['center']['y']=this['pos']['y']+this['size']['y']/0x2;

},'hitTheBall':function(){
this['ball']['isTouchToHit']&&this['ball']['isInCpu']&&this['ball']['isInTable']&&(this['checkToHit']=!0x0);
this['ball']['_firstServe']&&!this['ball']['turn']?(this['vel']['x']=1.5*(this['ball']['center']['x']-this['center']['x']),this['vel']['y']=1.5*(this['ball']['center']['y']-this['center']['y'])):this['checkToHit']&&!this['ball']['turn']||!this['ball']['nextOne']&&!this['ball']['isMove']&&this['ball']['isInTable']?this['pos']['y']=this['pos']['y']<this['ball']['center']['y']?this['pos']['y']+0x4:this['pos']['y']-0x4:this['pos']['y']>this['yLimit']?this['pos']['y']-=0x3:this['pos']['y']<this['yLimit']&&(this['pos']['y']=this['yLimit'],this['vel']['y']=0x0);

},'distance':function(_0x3130ad,_0x373a77){
return Math['sqrt']((this['ball']['center']['x']-_0x373a77['x'])*(this['ball']['center']['x']-_0x373a77['x'])+(this['ball']['center']['y']-_0x373a77['y'])*(this['ball']['center']['y']-_0x373a77['y']));

},'draw':function(){
this['parent']();
this['drawEffect']();

},'drawEffect':function(){
if(!(0x64<Date['now']()-this['startDrawEffect'])){
var _0x2b3ecf=ig['system']['context'];
_0x2b3ecf['globalAlpha']-=this['subGlobalAlpha'];
this['subGlobalAlpha']+=(0x1-this['subGlobalAlpha'])/(0.1/ ig['system']['tick']);
this['radiusEffect']+=0x3;
_0x2b3ecf['beginPath']();
_0x2b3ecf['lineWidth']='1';
_0x2b3ecf['moveTo'](this['posXEffect'],this['posYEffect']+this['radiusEffect']+this['size']['y']/0x2);
_0x2b3ecf['lineTo'](this['posXEffect']-0x5*this['scaleEffect'],this['posYEffect']+this['radiusEffect']+this['size']['y']/0x2+0xf*this['scaleEffect']);
_0x2b3ecf['lineTo'](this['posXEffect']+0x5*this['scaleEffect'],this['posYEffect']+this['radiusEffect']+this['size']['y']/0x2+0xf*this['scaleEffect']);
_0x2b3ecf['moveTo'](this['posXEffect']-this['radiusEffect']-0x5*this['scaleEffect'],this['posYEffect']+this['radiusEffect']+this['size']['y']/0x2-0x5*this['scaleEffect']);
_0x2b3ecf['lineTo'](this['posXEffect']-this['radiusEffect']-0x14*this['scaleEffect'],this['posYEffect']+this['radiusEffect']+this['size']['y']/0x2+0x14*this['scaleEffect']);
_0x2b3ecf['lineTo'](this['posXEffect']-this['radiusEffect']-0x1e*this['scaleEffect'],this['posYEffect']+this['radiusEffect']+this['size']['y']/0x2+0xf*this['scaleEffect']);
_0x2b3ecf['moveTo'](this['posXEffect']+this['radiusEffect']+0x5*this['scaleEffect'],this['posYEffect']+this['radiusEffect']+this['size']['y']/0x2-0x5*this['scaleEffect']);
_0x2b3ecf['lineTo'](this['posXEffect']+this['radiusEffect']+0xa*this['scaleEffect'],this['posYEffect']+this['radiusEffect']+this['size']['y']/0x2+0x14*this['scaleEffect']);
_0x2b3ecf['lineTo'](this['posXEffect']+this['radiusEffect']+0x14*this['scaleEffect'],this['posYEffect']+this['radiusEffect']+this['size']['y']/0x2+0xf*this['scaleEffect']);
_0x2b3ecf['fillStyle']='#000000';
_0x2b3ecf['fill']();
_0x2b3ecf['stroke']();
_0x2b3ecf['globalAlpha']=0x1;
this['allowEffect']=!0x1;
_0x2b3ecf['fillStyle']='#ffffff';

}
},'resetPosition':function(){
this['pos']['y']=this['yLimit'];
this['pos']['x']=this['ball']['turn']?CONSTS['table']['posX']+0.25*CONSTS['table']['width']-this['size']['x']/0x2:CONSTS['table']['posX']+0.5*CONSTS['table']['width']-this['size']['x']/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.currentpos')['requires']('impact.entity')['defines'](function(){
ig['arraypos']={
'_maxArray':0x5,'_array':[],'pushFunc':function(_0x19e5b7){
this['_array']['push'](_0x19e5b7);
this['_array']['length']>this['_maxArray']&&this['_array']['splice'](0x0,0x1);

},'getDirection':function(){
var _0x5e4322={
'x':0x0,'y':0x0
};
this['_array']['length']==this['_maxArray']&&(_0x5e4322['x']=this['_array'][this['_maxArray']-0x1]['x']-this['_array'][0x0]['x'],_0x5e4322['y']=this['_array'][this['_maxArray']-0x1]['y']-this['_array'][0x0]['y']);
return _0x5e4322;

},'getLengthDirection':function(){
var _0x2ed287=this['getDirection']();
return Math['abs'](_0x2ed287['x']*_0x2ed287['x']+_0x2ed287['y']*_0x2ed287['y']);

}
};

});
ig['baked']=!0x0;
ig['module']('game.entities.as.paddle-player')['requires']('impact.entity','game.entities.as.paddle','game.entities.as.ball','game.entities.buttons.button-pause','game.entities.as.currentpos')['defines'](function(){
EntityPaddlePlayer=EntityPaddle['extend']({
'pointer':null,'isHolding':!0x1,'minX':-0xc8,'maxX':0xa0,'minY':0x14,'currentPos':{
'x':0x0,'y':0x0
},'collision':!0x1,'checkColision':!0x1,'allowEffect':!0x1,'score':0x0,'isPause':!0x1,'spinBall':null,'isHit':!0x1,'isSpin':!0x1,'scaleEffect':0.5,'startDrawEffect':0x0,'subGlobalAlpha':0x0,'posXEffect':0x0,'posYEffect':0x0,'radiusEffect':0xa,'isClick':!0x1,'checkk':!0x0,'anchoredX':0x0,'anchoredY':0x0,'curentResolution':0x0,'init':function(_0x117912,_0x4c86aa,_0x4883e9){
this['parent'](_0x117912,_0x4c86aa,_0x4883e9);
this['anchoredX']=this['anchoredPositionX'];
this['anchoredY']=this['anchoredPositionY'];
this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight'];

},'clicked':function(){
this['isHolding']=!0x0;

},'released':function(){
this['isHolding']=!0x1;
this['pointer']=null;
this['checkk']=!0x0;

},'update':function(){
if(!this['isPause']){
this['parent']();
null==this['pointer']&&(this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0]);
this['updateCenter']();
if(ig['input']['state']('click')){
this['isClick']=!0x0;
var _0x2bbbdf=ig['game']['getEntitiesByType'](EntityButtonPause)[0x0];
if(null!=this['pointer']){
if(this['pointer']['pos']['x']>_0x2bbbdf['pos']['x']&&this['pointer']['pos']['y']<_0x2bbbdf['pos']['y']+_0x2bbbdf['size']['y'])return;
if(this['checkk']){
this['checkk']=!0x1;
return;

}this['anchoredPositionX']=this['pointer']['pos']['x']-0.5*ig['responsive']['width']-this['size']['x']/0x2;
this['anchoredPositionY']=this['pointer']['pos']['y']-0.5*ig['responsive']['height']-this['size']['y']/0x2;
this['anchoredX']=this['anchoredPositionX'];
this['anchoredY']=this['anchoredPositionY'];
ig['arraypos']['pushFunc']({
'x':this['pos']['x'],'y':this['pos']['y']
});

}
}this['spinToBall']();
this['checkLimit']();

}
},'checkLimit':function(){
this['anchoredPositionY']<this['minY']&&(this['anchoredPositionY']=this['minY']);

},'check':function(){
!0x1!=this['ball']['turn']&&this['collisionArea']()&&(ig['soundHandler']['sfxPlayer']['play']('touchPaddle'),this['forceOfPlayerToBall'](),this['ball']['turn']=!0x1,this['allowEffect']=this['ball']['touchPaddle']=!0x0,this['ball']['isTouch']=!0x1,this['ball']['isTouchToHit']=!0x1,this['ball']['numberTouch']=0x0,this['startDrawEffect']=Date['now'](),this['subGlobalAlpha']=0x0,this['posXEffect']=this['ball']['pos']['x'],this['posYEffect']=this['center']['y'],this['radiusEffect']=0xa);

},'collisionArea':function(){
return Math['sqrt']((this['ball']['center']['x']-this['center']['x'])*(this['ball']['center']['x']-this['center']['x'])+(this['ball']['center']['y']-this['center']['y'])*(this['ball']['center']['y']-this['center']['y']))<this['size']['y']/0x2?(this['checkColision']=!0x1,!0x0):!0x1;

},'draw':function(){
this['parent']();
this['drawEffect']();

},'_randomPos':{
'x':0x0,'y':0x0
},'forceOfPlayerToBall':function(){
var _0xfc9cd9=this['ball']['vel']['y'];
this['ball']['_secondServe']=!0x0;
var _0x8e8458=ig['arraypos']['getLengthDirection']()/0x3e8;
0x5>_0x8e8458?_0x8e8458=0x5:0x7<_0x8e8458&&(_0x8e8458=0x7);
var _0x288352=ig['arraypos']['getDirection']()['x'],_0x160bab=ig['arraypos']['getDirection']()['y'];
2.5<Math['abs'](_0x288352/_0x160bab)&&(_0x288352/=2.5);
this['ball']['vel']['x']=0x3*_0x288352;
this['ball']['vel']['y']=-_0xfc9cd9+_0x160bab*_0x8e8458;
0x0<this['ball']['vel']['y']&&(this['ball']['vel']['y']=-this['ball']['vel']['y']);
-0x15e<this['ball']['vel']['y']&&(this['ball']['vel']['y']=-0x15e);
this['ball']['pos']['x']<CONSTS['table']['posX']+0.35*CONSTS['table']['width']?-0x50>this['ball']['vel']['x']&&(this['ball']['vel']['x']=-0x50):this['ball']['pos']['x']>CONSTS['table']['posX']+0.65*CONSTS['table']['width']&&0x50<this['ball']['vel']['x']&&(this['ball']['vel']['x']=0x50);
_0xfc9cd9=CONSTS['table'];
_0x8e8458=_0xfc9cd9['posY']+0.5*_0xfc9cd9['height']-0.3*_0xfc9cd9['serviceArea'];
_0x288352=_0xfc9cd9['posY']+0.1*_0xfc9cd9['height'];
this['ball']['_firstServe']&&(_0x288352=_0xfc9cd9['serviceAreaTop']+0.35*_0xfc9cd9['serviceArea']);
this['_randomPos']['y']=Math['floor'](Math['random']()*(_0x8e8458-_0x288352))+_0x288352;
this['_randomPos']['x']=this['ball']['pos']['x']+this['ball']['size']['x']/0x2-(this['ball']['pos']['y']+this['ball']['size']['y']/0x2-this['_randomPos']['y'])*(this['ball']['vel']['x']/this['ball']['vel']['y']);
this['ball']['_firstServe']&&(this['ball']['_firstServe']=!0x1,this['ball']['_secondServe']=!0x1,_0x8e8458=_0xfc9cd9['posX']+0.5*_0xfc9cd9['width']-0x1*_0xfc9cd9['singleSide'],_0xfc9cd9=_0xfc9cd9['posX']+0x2*_0xfc9cd9['singleSide'],this['_randomPos']['x']=Math['floor'](Math['random']()*(_0x8e8458-_0xfc9cd9))+_0xfc9cd9,this['ball']['vel']['x']=this['_randomPos']['x']-this['ball']['center']['x'],this['ball']['vel']['y']=this['_randomPos']['y']-this['ball']['center']['y']);
_0xfc9cd9=0.25*CONSTS['table']['height'];
Math['abs'](this['_randomPos']['y']-this['pos']['y'])<_0xfc9cd9&&(this['_randomPos']['y']-=_0xfc9cd9-Math['abs'](this['_randomPos']['y']-this['pos']['y']));
_0xfc9cd9=Math['abs']((this['ball']['pos']['y']+this['ball']['size']['y']/0x2-this['_randomPos']['y'])/this['ball']['vel']['y']);
this['ball']['deltaRadius']=(this['ball']['_maxScale']-this['ball']['_minScale']+(this['ball']['_maxScale']-this['ball']['_currenScale']))/(_0xfc9cd9/ ig['system']['tick']);
this['ball']['timeFly']=_0xfc9cd9;

},'spinToBall':function(){
null!=this['pointer']&&this['ball']['_secondServe']&&(0x0>this['ball']['vel']['y']?(null==this['spinBall']&&0xf<Math['abs'](this['pointer']['pos']['x']-this['center']['x'])&&(this['spinBall']=0x0>this['pointer']['pos']['x']-this['center']['x']?'left':'right'),null!=this['spinBall']&&(this['ball']['vel']['x']='left'==this['spinBall']?this['ball']['vel']['x']-CONSTS['ball']['spin']:this['ball']['vel']['x']+CONSTS['ball']['spin'],this['isSpin']=!0x0)):(this['spinBall']=null,this['isSpin']=!0x1));

},'drawEffect':function(){
var _0x1b9878=ig['system']['context'];
_0x1b9878['globalAlpha']-=this['subGlobalAlpha'];
this['subGlobalAlpha']+=(0x1-this['subGlobalAlpha'])/(0.1/ ig['system']['tick']);
this['radiusEffect']+=0x3;
_0x1b9878['beginPath']();
_0x1b9878['lineWidth']='1';
_0x1b9878['moveTo'](this['posXEffect'],this['posYEffect']-this['radiusEffect']-this['size']['y']/0x2);
_0x1b9878['lineTo'](this['posXEffect']-0x5*this['scaleEffect'],this['posYEffect']-this['radiusEffect']-this['size']['y']/0x2-0xf*this['scaleEffect']);
_0x1b9878['lineTo'](this['posXEffect']+0x5*this['scaleEffect'],this['posYEffect']-this['radiusEffect']-this['size']['y']/0x2-0xf*this['scaleEffect']);
_0x1b9878['moveTo'](this['posXEffect']-this['radiusEffect']-0x5*this['scaleEffect'],this['posYEffect']-this['radiusEffect']-this['size']['y']/0x2+0x5*this['scaleEffect']);
_0x1b9878['lineTo'](this['posXEffect']-this['radiusEffect']-0x14*this['scaleEffect'],this['posYEffect']-this['radiusEffect']-this['size']['y']/0x2-0x14*this['scaleEffect']);
_0x1b9878['lineTo'](this['posXEffect']-this['radiusEffect']-0x1e*this['scaleEffect'],this['posYEffect']-this['radiusEffect']-this['size']['y']/0x2-0xf*this['scaleEffect']);
_0x1b9878['moveTo'](this['posXEffect']+this['radiusEffect']+0x5*this['scaleEffect'],this['posYEffect']-this['radiusEffect']-this['size']['y']/0x2+0x5*this['scaleEffect']);
_0x1b9878['lineTo'](this['posXEffect']+this['radiusEffect']+0xa*this['scaleEffect'],this['posYEffect']-this['radiusEffect']-this['size']['y']/0x2-0x14*this['scaleEffect']);
_0x1b9878['lineTo'](this['posXEffect']+this['radiusEffect']+0x14*this['scaleEffect'],this['posYEffect']-this['radiusEffect']-this['size']['y']/0x2-0xf*this['scaleEffect']);
_0x1b9878['fillStyle']='#000000';
_0x1b9878['fill']();
_0x1b9878['stroke']();
_0x1b9878['globalAlpha']=0x1;
this['allowEffect']=!0x1;
_0x1b9878['fillStyle']='#ffffff';

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.shadow')['requires']('impact.entity','game.entities.as.ball','game.entities.as.table','game.entities.as.effect-ball')['defines'](function(){
EntityShadow=ig['Entity']['extend']({
'radius':0xa,'minRadius':0x0,'ball':null,'coefficientParabol':0x0,'sub':0x0,'add':0x0,'highX':0x5,'coefficientScale':0x1f4,'table':null,'init':function(_0x5b210a,_0x15edc8,_0x46d181){
this['parent'](_0x5b210a,_0x15edc8,_0x46d181);
this['coefficientScale']=0x4b0;

},'update':function(){
this['parent']();
null==this['ball']&&(this['ball']=ig['game']['getEntitiesByType'](EntityBall)[0x0]);
if(null!=this['ball']){
!0x1==this['ball']['isMove']&&!0x1==this['ball']['isInTable']&&(this['highX']=0x5);
if(!0x0==this['ball']['touchPaddle']||!0x1==this['ball']['isMove'])this['coefficientParabol']=0x0;
!0x1==this['ball']['isMove']&&(this['sub']=this['ball']['pos']['y']);

}
},'draw':function(){
this['parent']();
var _0x14a530=ig['system']['context'];
null!=this['ball']&&(this['radius']=0x1/Math['abs'](this['highX'])*this['coefficientScale'],0x14<this['radius']&&(this['radius']=0x14));
if(null!=this['ball']){
if(0x0==this['coefficientParabol']){
this['coefficientParabol']=this['ball']['timeFly']*this['ball']['vel']['y'];
this['coefficientParabol']=Math['abs'](this['coefficientParabol']);
var _0x42d29f=this['highX']*this['coefficientParabol']/(this['highX']-this['coefficientParabol']);
!0x0==this['ball']['turn']?this['add']=-Math['abs'](_0x42d29f):!0x1==this['ball']['turn']&&(this['add']=Math['abs'](_0x42d29f));
this['sub']=this['ball']['pos']['y']+this['add'];
this['coefficientParabol']+=Math['abs'](this['add']);

}_0x14a530['beginPath']();
_0x42d29f=this['ball']['pos']['y'];
_0x42d29f-=this['sub'];
_0x42d29f=Math['abs'](_0x42d29f);
0x0!=this['coefficientParabol']&&(this['highX']=-(0x1/this['coefficientParabol'])*_0x42d29f*_0x42d29f+_0x42d29f,0x0>=this['highX']&&(this['sub']=this['ball']['pos']['y'],!0x0==this['ball']['isMove']&&(this['ball']['isInTable']&&!this['ball']['touchPaddle']&&ig['game']['spawnEntity'](EntityEffectBall,this['ball']['center']['x'],this['ball']['center']['y'],{
'radius':this['ball']['radius'],'timeStart':Date['now'](),'scaleEffect':this['ball']['scaleEffect']
}),this['ball']['isTouch']=!0x0,this['ball']['isTouchToHit']=!0x0,this['ball']['numberTouch']+=0x1,ig['soundHandler']['sfxPlayer']['play']('touchTable'))));
_0x14a530['lineWidth']=0.1;
_0x14a530['globalAlpha']=0.3;
_0x14a530['strokeStyle']='#000000';
_0x14a530['arc'](this['ball']['pos']['x']+this['highX']+this['ball']['size']['x']/0x2,this['ball']['pos']['y']+0x5,this['radius'],0x0,0x2*Math['PI'],!0x1);
_0x14a530['fillStyle']='#000000';
_0x14a530['fill']();
_0x14a530['stroke']();
_0x14a530['globalAlpha']=0x1;

}var _0x42d29f=CONSTS['table']['posX'],_0x261e78=CONSTS['table']['posY'],_0xc135c0=CONSTS['table']['width'],_0x12748b=CONSTS['table']['height'],_0x257001=CONSTS['table']['lineWidthRect'];
_0x14a530['beginPath']();
_0x14a530['rect'](_0x42d29f+_0xc135c0+_0x257001/0x2,0x0,ig['system']['width'],ig['system']['height']);
_0x14a530['rect'](0x0,0x0,_0x42d29f-_0x257001/0x2,ig['system']['height']);
_0x14a530['rect'](0x0,0x0,ig['system']['width'],_0x261e78-_0x257001/0x2);
_0x14a530['rect'](0x0,_0x261e78+_0x12748b+_0x257001/0x2,ig['system']['width'],ig['system']['height']);
_0x14a530['fillStyle']='#8bb68b';
_0x14a530['fill']();
_0x14a530['closePath']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ball-trail')['requires']('impact.entity','game.entities.as.ball')['defines'](function(){
GameTrailNode=ig['Class']['extend']({
'x':0x0,'y':0x0,'time':0x0,'remainder':0x0,'prev':null,'next':null,'l':0x0,'w':0x1,'dx':0x0,'dy':0x0,'adx':0x0,'ady':0x0,'ndx':0x0,'ndy':0x0,'init':function(_0x5b2ae5,_0x293e93,_0x42b2c3,_0x4736f5){
this['x']=_0x5b2ae5;
this['y']=_0x293e93;
this['time']=_0x42b2c3;
this['remainder']=_0x4736f5;

},'setNext':function(_0x448bae){
this['next']=_0x448bae;
_0x448bae=this['next']['x']-this['x'];
var _0xe41dc2=this['next']['y']-this['y'],_0x3f8c82=Math['sqrt'](_0x448bae*_0x448bae+_0xe41dc2*_0xe41dc2);
this['l']=_0x3f8c82;
this['next']['l']=_0x3f8c82;
this['next']['dx']=_0x448bae/_0x3f8c82;
this['next']['dy']=_0xe41dc2/_0x3f8c82;
this['next']['ndx']=-this['next']['dy'];
this['next']['ndy']=this['next']['dx'];
this['prev']?(this['adx']=(this['dx']+this['next']['dx'])/0x2,this['ady']=(this['dy']+this['next']['dy'])/0x2,this['ndx']=-this['ady'],this['ndy']=this['adx']):(this['adx']=this['next']['dx'],this['ady']=this['next']['dy'],this['ndx']=-this['ady'],this['ndy']=this['adx'],this['dx']=this['next']['dx'],this['dy']=this['next']['dy']);

},'setPrev':function(_0x9b9a9e){
this['prev']=_0x9b9a9e;

}
});
EntityBallTrail=ig['Entity']['extend']({
'zIndex':0x7d0,'nodeList':[],'lineList':[],'pollInterval':0.01,'pollMaxDuration':0.15,'maxPollInterval':0.1,'nodeMinDistance':0x10,'chains':[],'enabled':!0x1,'ball':null,'anchoredX':0x0,'anchoredY':0x0,'curentResolution':0x0,'justedResolution':!0x1,'init':function(_0x8c6aad,_0x2167fb,_0x4bc9a2){
this['parent'](_0x8c6aad,_0x2167fb,_0x4bc9a2);
this['ball']=ig['game']['getEntitiesByType'](EntityBall)[0x0];
this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight'];

},'draw':function(){
var _0x4b2a71=ig['system']['context'];
_0x4b2a71['save']();
for(var _0x1ae5ea=0x0;
_0x1ae5ea<this['lineList']['length'];
_0x1ae5ea++)this['drawLineFromNodeList'](this['lineList'][_0x1ae5ea]);
this['justedResolution']=!0x1;
if(ig['responsive']['halfWidth']/ ig['responsive']['halfHeight']!=this['curentResolution']){
if(null!=this['ball']&&this['nodeList'][this['nodeList']['length']-0x1]){
this['anchoredX']=this['ball']['pos']['x']-this['nodeList'][this['nodeList']['length']-0x1]['x'];
this['anchoredY']=this['ball']['pos']['y']-this['nodeList'][this['nodeList']['length']-0x1]['y'];
for(_0x1ae5ea=0x0;
_0x1ae5ea<this['nodeList']['length'];
_0x1ae5ea++)this['nodeList'][_0x1ae5ea]['x']=this['anchoredX']+this['nodeList'][_0x1ae5ea]['x'],this['nodeList'][_0x1ae5ea]['y']=this['anchoredY']+this['nodeList'][_0x1ae5ea]['y'];

}this['justedResolution']=!0x0;
this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight'];

}this['drawLineFromNodeList'](this['nodeList']);
_0x4b2a71['restore']();

},'update':function(){
for(var _0x2379e4=ig['system']['clock']['delta'](),_0x2f770c=_0x2379e4%this['pollInterval'];
0x0<this['nodeList']['length'];
){
var _0xbf93f5=this['nodeList'][0x0];
if(_0x2379e4-_0x2f770c-(_0xbf93f5['time']-_0xbf93f5['remainder'])>=this['pollMaxDuration'])this['nodeList']['splice'](0x0,0x1),0x0<this['nodeList']['length']&&this['nodeList'][0x0]['setPrev'](null);
else break;

}for(var _0x44c875=0x0;
_0x44c875<this['lineList']['length'];
){
for(var _0x57a9e4=this['lineList'][_0x44c875];
0x0<_0x57a9e4['length'];
)if(_0xbf93f5=_0x57a9e4[0x0],_0x2379e4-_0x2f770c-(_0xbf93f5['time']-_0xbf93f5['remainder'])>=this['pollMaxDuration'])_0x57a9e4['splice'](0x0,0x1),0x0<_0x57a9e4['length']&&_0x57a9e4[0x0]['setPrev'](null);
else break;
0x0==_0x57a9e4['length']?this['lineList']['splice'](0x0,0x1):_0x44c875++;

}if(!(0x0<this['nodeList']['length']&&(_0x44c875=this['nodeList'][this['nodeList']['length']-0x1],_0x2379e4-(_0x44c875['time']-_0x44c875['remainder'])<this['pollInterval'])))if(null!=this['ball']&&(_0x44c875=this['ball']['center'],_0xbf93f5=_0x44c875['x'],_0x57a9e4=_0x44c875['y'],!this['justedResolution'])){
if(0x0<this['nodeList']['length']){
var _0x44c875=this['nodeList'][this['nodeList']['length']-0x1],_0x3b50a0=_0xbf93f5-_0x44c875['x'],_0x44c875=_0x57a9e4-_0x44c875['y'];
if(_0x3b50a0*_0x3b50a0+_0x44c875*_0x44c875<this['nodeMinDistance'])return;

}_0x2379e4=new GameTrailNode(_0xbf93f5,_0x57a9e4,_0x2379e4,_0x2f770c);
0x0<this['nodeList']['length']&&(_0x44c875=this['nodeList'][this['nodeList']['length']-0x1],_0x44c875['setNext'](_0x2379e4),_0x2379e4['setPrev'](_0x44c875));
this['nodeList']['push'](_0x2379e4);

}
},'drawLineFromNodeList':function(_0xc672c1){
if(_0xc672c1&&!(0x1>=_0xc672c1['length'])){
var _0x2463bc=ig['system']['context'];
_0x2463bc['save']();
_0x2463bc['lineWidth']=0x2;
_0x2463bc['strokeStyle']='rgba(255,255,255,0.5)';
if(null!=this['ball']){
for(var _0x21f829=this['ball']['size']['x']/0x2,_0x1cbc33=0x0;
_0x1cbc33<_0xc672c1['length'];
_0x1cbc33++){
var _0x207a32=_0xc672c1[_0x1cbc33],_0x428380=ig['system']['clock']['delta']()-_0x207a32['time'],_0x428380=_0x428380/this['pollMaxDuration'];
0x1<_0x428380&&(_0x428380=0x1);
_0x428380=0x1-_0x428380;
_0x207a32['t']=_0x428380;
_0x207a32['w']=_0x21f829*_0x428380;

}_0x2463bc['beginPath']();
_0x207a32=_0xc672c1[0x0];
_0x428380=_0x207a32['x']-_0x207a32['dx']*_0x207a32['w'];
_0x207a32=_0x207a32['y']-_0x207a32['dy']*_0x207a32['w'];
_0x2463bc['moveTo'](_0x428380,_0x207a32);
for(_0x1cbc33=0x0;
_0x1cbc33<_0xc672c1['length']-0x1;
_0x1cbc33++)_0x207a32=_0xc672c1[_0x1cbc33],_0x428380=_0x207a32['x']+_0x207a32['ndx']*_0x207a32['w'],_0x207a32=_0x207a32['y']+_0x207a32['ndy']*_0x207a32['w'],_0x2463bc['lineTo'](_0x428380,_0x207a32);
_0x207a32=_0xc672c1[_0xc672c1['length']-0x1];
_0x21f829>_0x207a32['l']&&(_0x21f829=_0x207a32['l']);
_0x428380=_0x207a32['x']+_0x207a32['ndx']*_0x207a32['w']+_0x207a32['dx']*_0x21f829;
_0x207a32=_0x207a32['y']+_0x207a32['ndy']*_0x207a32['w']+_0x207a32['dy']*_0x21f829;
_0x2463bc['lineTo'](_0x428380,_0x207a32);
_0x207a32=_0xc672c1[_0xc672c1['length']-0x1];
_0x428380=_0x207a32['x']+_0x207a32['dx']*_0x207a32['w'];
_0x207a32=_0x207a32['y']+_0x207a32['dy']*_0x207a32['w'];
_0x2463bc['lineTo'](_0x428380,_0x207a32);
_0x207a32=_0xc672c1[_0xc672c1['length']-0x1];
_0x428380=_0x207a32['x']-_0x207a32['ndx']*_0x207a32['w']+_0x207a32['dx']*_0x21f829;
_0x207a32=_0x207a32['y']-_0x207a32['ndy']*_0x207a32['w']+_0x207a32['dy']*_0x21f829;
_0x2463bc['lineTo'](_0x428380,_0x207a32);
for(_0x1cbc33=_0xc672c1['length']-0x2;
0x0<=_0x1cbc33;
_0x1cbc33--)_0x207a32=_0xc672c1[_0x1cbc33],_0x428380=_0x207a32['x']-_0x207a32['ndx']*_0x207a32['w'],_0x207a32=_0x207a32['y']-_0x207a32['ndy']*_0x207a32['w'],_0x2463bc['lineTo'](_0x428380,_0x207a32);
_0x2463bc['closePath']();
_0x2463bc['fillStyle']='rgba(255,255,255,0.75)';
_0x2463bc['fill']();
if(null!=this['ball']){
_0x21f829=this['ball']['size']['x']/0x2-0x5;
for(_0x1cbc33=0x0;
_0x1cbc33<_0xc672c1['length'];
_0x1cbc33++)_0x207a32=_0xc672c1[_0x1cbc33],_0x428380=ig['system']['clock']['delta']()-_0x207a32['time'],_0x428380/=this['pollMaxDuration'],0x1<_0x428380&&(_0x428380=0x1),_0x428380-=0x1,_0x207a32['t']=_0x428380,_0x207a32['w']=_0x21f829*_0x428380*_0x428380;
_0x2463bc['beginPath']();
_0x207a32=_0xc672c1[0x0];
_0x428380=_0x207a32['x']-_0x207a32['dx']*_0x207a32['w'];
_0x207a32=_0x207a32['y']-_0x207a32['dy']*_0x207a32['w'];
_0x2463bc['moveTo'](_0x428380,_0x207a32);
for(_0x1cbc33=0x0;
_0x1cbc33<_0xc672c1['length']-0x1;
_0x1cbc33++)_0x207a32=_0xc672c1[_0x1cbc33],_0x428380=_0x207a32['x']+_0x207a32['ndx']*_0x207a32['w'],_0x207a32=_0x207a32['y']+_0x207a32['ndy']*_0x207a32['w'],_0x2463bc['lineTo'](_0x428380,_0x207a32);
_0x207a32=_0xc672c1[_0xc672c1['length']-0x1];
_0x21f829>_0x207a32['l']&&(_0x21f829=_0x207a32['l']);
_0x428380=_0x207a32['x']+_0x207a32['ndx']*_0x207a32['w']+_0x207a32['dx']*_0x21f829;
_0x207a32=_0x207a32['y']+_0x207a32['ndy']*_0x207a32['w']+_0x207a32['dy']*_0x21f829;
_0x2463bc['lineTo'](_0x428380,_0x207a32);
_0x207a32=_0xc672c1[_0xc672c1['length']-0x1];
_0x428380=_0x207a32['x']+0x0*_0x207a32['dx'];
_0x207a32=_0x207a32['y']+0x0*_0x207a32['dy'];
_0x2463bc['lineTo'](_0x428380,_0x207a32);
_0x207a32=_0xc672c1[_0xc672c1['length']-0x1];
_0x428380=_0x207a32['x']-_0x207a32['ndx']*_0x207a32['w']+_0x207a32['dx']*_0x21f829;
_0x207a32=_0x207a32['y']-_0x207a32['ndy']*_0x207a32['w']+_0x207a32['dy']*_0x21f829;
_0x2463bc['lineTo'](_0x428380,_0x207a32);
for(_0x1cbc33=_0xc672c1['length']-0x2;
0x0<=_0x1cbc33;
_0x1cbc33--)_0x207a32=_0xc672c1[_0x1cbc33],_0x428380=_0x207a32['x']-_0x207a32['ndx']*_0x207a32['w'],_0x207a32=_0x207a32['y']-_0x207a32['ndy']*_0x207a32['w'],_0x2463bc['lineTo'](_0x428380,_0x207a32);
_0x2463bc['closePath']();
_0x2463bc['fillStyle']='rgb(255,255,255)';
_0x2463bc['fill']();
_0x2463bc['restore']();

}
}
}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.text.paused')['requires']('impact.entity')['defines'](function(){
EntityTextPaused=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/text/paused.png',0x1b2,0x6f),'size':{
'x':0x1b2,'y':0x6f
},'init':function(_0x46188e,_0x239871,_0xf4e156){
this['parent'](_0x46188e,_0x239871,_0xf4e156);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.pause-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.buttons.button-resume','game.entities.buttons.button-home','game.entities.bg.panel','game.entities.ui.icon-sound','game.entities.text','game.entities.ui.slider-knot','game.entities.ui.slider-frame','game.entities.bg.shadow-bg','game.entities.text.paused')['defines'](function(){
EntityPauseController=EntityPopupController['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'currentMode':null,'currentOnPortraitMode':null,'init':function(_0x277486,_0x3a0329,_0x467baf){
this['parent'](_0x277486,_0x3a0329,_0x467baf);
this['spawnEntity'](EntityShadowBg,0x0,0x0,{

});
this['panel']=this['spawnEntity'](EntityPanel,-0x1f4,ig['system']['height']/0x2,{

});
this['soundIcon']=this['spawnEntity'](EntityIconSound,-0x1f4,ig['system']['height']/0x2,{

});
this['homeBtn']=this['spawnEntity'](EntityButtonHome,-0x1f4,ig['system']['height']/0x2,{

});
this['resumeBtn']=this['spawnEntity'](EntityButtonResume,-0x1f4,ig['system']['height']/0x2,{

});
this['title']=this['spawnEntity'](EntityTextPaused,-0x1f4,ig['system']['height']/0x2,{

});
this['onoffBtn']=this['spawnEntity'](EntityOnOffButton,-0x1f4,ig['system']['width']/0x2,{

});
this['panel']['setScale'](0.8,0.9);
this['title']['setScale'](0.9,0.9);
this['panel']['setAnchoredPosition'](-this['panel']['size']['x']/0x2-0x1f4,-this['panel']['size']['y']/0x2,'center-middle');
this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2-0x1f4,this['panel']['anchoredPositionY']+0x3c,'center-middle');
this['soundIcon']['setAnchoredPosition'](-this['panel']['size']['x']/0x2+0x5a-0x1f4,this['panel']['anchoredPositionY']+0xfa,'center-middle');
this['onoffBtn']['setAnchoredPosition'](-this['panel']['size']['x']/0x2+0xfa-0x1f4,this['panel']['anchoredPositionY']+0xfa,'center-middle');
this['homeBtn']['setAnchoredPosition'](-this['homeBtn']['size']['x']/0x2-0x64-0x1f4,this['panel']['anchoredPositionY']+0x1ae,'center-middle');
this['resumeBtn']['setAnchoredPosition'](-this['resumeBtn']['size']['x']/0x2+0x64-0x1f4,this['panel']['anchoredPositionY']+0x1ae,'center-middle');

},'update':function(){
this['parent']();

},'show':function(){
ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':[this['title'],this['panel'],this['homeBtn'],this['resumeBtn'],this['soundIcon'],this['onoffBtn']],'targetX':ig['system']['width']/0x2,'targetY':ig['system']['height']/0x2,'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this),'mode':'horizoltal'
});

},'hide':function(_0x5bf26a){
this['funcCallBack']=_0x5bf26a;
this['isMoveComplete']=!0x1;
ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':[this['title'],this['panel'],this['homeBtn'],this['resumeBtn'],this['soundIcon'],this['onoffBtn']],'targetX':1.5*ig['system']['width'],'targetY':0.5*ig['system']['height'],'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this),'mode':'horizoltal'
});

},'checkMoveComplete':function(){
this['currentOnPortraitMode']=this['currentMode']=null;
this['funcCallBack']&&this['funcCallBack']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-replay')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonReplay=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/replay-button.png',0x7d,0x86),'size':{
'x':0x7d,'y':0x86
},'init':function(_0x1d13cc,_0x48d1d2,_0x355e35){
this['parent'](_0x1d13cc,_0x48d1d2,_0x355e35);
this['addAnim']('idle',0x1,[0x0]);

},'draw':function(){
this['parent']();

},'clicked':function(){
this['parent'](this['release']['bind'](this));

},'clicking':function(){

},'released':function(){

},'release':function(){
ig['input']['actions']={

};
this['isEnabled']&&(ig['soundHandler']['sfxPlayer']['play']('clickButton'),ig['game']['gameController']&&ig['game']['gameController']['replayGame']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.text.you-lost')['requires']('impact.entity')['defines'](function(){
EntityYouLost=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/text/you-lose.png',0x22e,0x6f),'size':{
'x':0x22e,'y':0x6f
},'init':function(_0x3ecf79,_0x4c7d44,_0x11d888){
this['parent'](_0x3ecf79,_0x4c7d44,_0x11d888);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.text.you-win')['requires']('impact.entity')['defines'](function(){
EntityYouWin=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/text/you-win.png',0x22e,0x6f),'size':{
'x':0x22e,'y':0x6f
},'init':function(_0xc14a50,_0x3bc1fb,_0x32ba77){
this['parent'](_0xc14a50,_0x3bc1fb,_0x32ba77);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.icon-cpu')['requires']('impact.entity')['defines'](function(){
EntityIconCpu=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/icon-cpu-go.png',0xa6,0xa6),'size':new Vector2(0xa6,0xa6),'init':function(_0x2aae0b,_0x245513,_0x304e56){
this['parent'](_0x2aae0b,_0x245513,_0x304e56);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.icon-player')['requires']('impact.entity')['defines'](function(){
EntityIconPlayer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/icon-player-go.png',0xa6,0xa6),'size':new Vector2(0xa6,0xa6),'init':function(_0x1d8fd5,_0x3db8e3,_0x23d984){
this['parent'](_0x1d8fd5,_0x3db8e3,_0x23d984);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.result-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.buttons.button-home','game.entities.text','game.entities.buttons.button-replay','game.entities.bg.shadow-bg','game.entities.text.you-lost','game.entities.text.you-win','game.entities.move.moveTo','game.entities.ui.icon-cpu','game.entities.ui.icon-player')['defines'](function(){
EntityResultController=EntityPopupController['extend']({
'win':!0x1,'title':null,'scCpu':0x0,'scPlayer':0x0,'zIndex':0xc350,'currentMode':null,'mode':'landscape','init':function(_0x10a931,_0x503d24,_0x36fa4c){
this['parent'](_0x10a931,_0x503d24,_0x36fa4c);
ig['game']['resultController']=this;
colorChange='#e8823d';
this['spawnEntity'](EntityShadowBg,0x0,0x0,{

});
this['panel']=this['spawnEntity'](EntityPanel,ig['system']['width']/0x2,-0x258,{

});
this['homeBtn']=this['spawnEntity'](EntityButtonHome,ig['system']['width']/0x2,-0x258,{

});
this['replayBtn']=this['spawnEntity'](EntityButtonReplay,ig['system']['width']/0x2,-0x258,{

});
this['title']=this['win']?this['spawnEntity'](EntityYouWin,ig['system']['width']/0x2,-0x258,{

}):this['spawnEntity'](EntityYouLost,ig['system']['width']/0x2,-0x258,{

});
this['scoreCpu']=this['spawnEntity'](EntityText,ig['system']['width']/0x2,-0x258,{
'fontStyle':'leaguespartan','fontSize':0x32,'text':this['scCpu'],'zIndex':0x9c40,'fontColor':'#af2d1d'
});
this['scorePlayer']=this['spawnEntity'](EntityText,ig['system']['width']/0x2,-0x258,{
'fontStyle':'leaguespartan','fontSize':0x32,'text':this['scPlayer'],'zIndex':0x9c40,'fontColor':'#4da954'
});
this['iconCpu']=this['spawnEntity'](EntityIconCpu,ig['system']['width']/0x2,-0x258,{

});
this['iconPlayer']=this['spawnEntity'](EntityIconPlayer,ig['system']['width']/0x2,-0x258,{

});
this['panel']['setScale'](0.8,0.9);
this['title']['setScale'](0.9,0.9);
this['iconCpu']['setScale'](0.7,0.7);
this['iconPlayer']['setScale'](0.7,0.7);
this['homeBtn']['setScale'](0.8,0.8);
this['replayBtn']['setScale'](0.8,0.8);
this['panel']['setAnchoredPosition'](-this['panel']['size']['x']/0x2,-0x258,'center-middle');
this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2,-0x226,'center-middle');
this['iconCpu']['setAnchoredPosition'](1.3*-this['iconCpu']['size']['x'],-0x19f,'center-middle');
this['iconPlayer']['setAnchoredPosition'](0.3*this['iconPlayer']['size']['x'],-0x19f,'center-middle');
this['scoreCpu']['setAnchoredPosition'](this['iconCpu']['anchoredPositionX']+this['iconCpu']['size']['x']/0x2-0x14,-0xfa,'center-middle');
this['scorePlayer']['setAnchoredPosition'](this['iconPlayer']['anchoredPositionX']+this['iconPlayer']['size']['x']/0x2,-0xfa,'center-middle');
this['homeBtn']['setAnchoredPosition'](1.3*-this['homeBtn']['size']['x'],this['panel']['size']['y']-this['homeBtn']['size']['y']-0x1e-0x258,'center-middle');
this['replayBtn']['setAnchoredPosition'](0.3*this['homeBtn']['size']['x'],this['panel']['size']['y']-this['replayBtn']['size']['y']-0x1e-0x258,'center-middle');

},'update':function(){
this['parent']();

},'show':function(){
ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':[this['title'],this['panel'],this['homeBtn'],this['replayBtn'],this['scoreCpu'],this['scorePlayer'],this['iconCpu'],this['iconPlayer']],'targetX':ig['system']['width']/0x2,'targetY':ig['system']['height']/0x2,'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this),'mode':'vertical'
});

},'hide':function(_0x55552d){
this['funcCallBack']=_0x55552d;
this['isMoveComplete']=!0x1;
ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':[this['title'],this['panel'],this['homeBtn'],this['replayBtn'],this['scoreCpu'],this['scorePlayer'],this['iconCpu'],this['iconPlayer']],'targetX':0.5*ig['system']['width'],'targetY':1.5*ig['system']['height'],'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this),'mode':'vertical'
});

},'checkMoveComplete':function(){
this['funcCallBack']&&this['funcCallBack']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.panel-tutorial')['requires']('impact.entity')['defines'](function(){
EntityPanelTutorial=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x292,0x298),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/background/panel.png',0x292,0x298),'init':function(_0x183e17,_0x31c2d7,_0x306676){
this['parent'](_0x183e17,_0x31c2d7,_0x306676);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-next')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonNext=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/next-button.png',0x7e,0x85),'size':{
'x':0x7e,'y':0x85
},'paddlePlayer':null,'init':function(_0x45e4b8,_0x14dee7,_0x314406){
this['parent'](_0x45e4b8,_0x14dee7,_0x314406);
this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){
this['parent'](this['release']['bind'](this));

},'clicking':function(){

},'released':function(){

},'release':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.text.title-tutorial')['requires']('impact.entity')['defines'](function(){
EntityTutorialTitle=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/text/how-to-play.png',0x1c2,0x4b),'size':{
'x':0x1c2,'y':0x4b
},'init':function(_0x52f32c,_0x577709,_0x1adfa3){
this['parent'](_0x52f32c,_0x577709,_0x1adfa3);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.text.text-tutorial')['requires']('impact.entity')['defines'](function(){
EntityTextTutorial=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/text/tutorial-text.png',0x1c2,0x186),'size':{
'x':0x1c2,'y':0x186
},'init':function(_0x7eb40,_0x5652de,_0x4e00d2){
this['parent'](_0x7eb40,_0x5652de,_0x4e00d2);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.tutorial-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.bg.panel-tutorial','game.entities.text','game.entities.buttons.button-next','game.entities.text.title-tutorial','game.entities.text.text-tutorial')['defines'](function(){
EntityTutorialController=EntityPopupController['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'next':0x1,'init':function(_0x45d884,_0x15829c,_0x38fd73){
this['parent'](_0x45d884,_0x15829c,_0x38fd73);
ig['game']['tutorialController']=this;
colorChange='#e8823d';
this['panelTutorial']=this['spawnEntity'](EntityPanelTutorial,-0x2bc,ig['system']['height']/0x2,{

});
this['title']=this['spawnEntity'](EntityTutorialTitle,-0x2bc,ig['system']['height']/0x2,{

});
this['text']=this['spawnEntity'](EntityTextTutorial,-0x2bc,ig['system']['height']/0x2,{

});
this['buttonNext']=this['spawnEntity'](EntityButtonNext,-0x2bc,ig['system']['height']/0x2,{

});
this['panelTutorial']['setScale'](0.8,0x1);
this['buttonNext']['setScale'](0.9,0.9);
this['panelTutorial']['setAnchoredPosition'](-(this['panelTutorial']['size']['x']/0x2)-0x2bc,-this['panelTutorial']['size']['y']/0x2,'center-middle');
this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2-0x2bc,this['panelTutorial']['anchoredPositionY']+0x32,'center-middle');
this['text']['setAnchoredPosition'](-this['text']['size']['x']/0x2-0x2bc,this['title']['anchoredPositionY']+0x50,'center-middle');
this['buttonNext']['setAnchoredPosition'](-this['buttonNext']['size']['x']/0x2-0x2bc,this['text']['anchoredPositionY']+this['text']['size']['y'],'center-middle');

},'update':function(){
this['parent']();
ig['input']['state']('click')&&(ig['input']['actions']={

},ig['soundHandler']['sfxPlayer']['play']('clickButton'),ig['game']['gameController']&&ig['game']['gameController']['hideTutorial']());

},'show':function(){
0x1==this['next']&&ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':[this['panelTutorial'],this['title'],this['text'],this['buttonNext']],'targetX':ig['system']['width']/0x2,'targetY':ig['system']['height']/0x2,'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this),'mode':'horizoltal'
});

},'hide':function(_0x48e554){
this['funcCallBack']=_0x48e554;
this['isMoveComplete']=!0x1;
0x1==this['next']&&ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':[this['panelTutorial'],this['title'],this['text'],this['buttonNext']],'targetX':1.5*ig['system']['width'],'targetY':0.5*ig['system']['height'],'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this),'mode':'horizoltal'
});

},'checkMoveComplete':function(){
this['funcCallBack']&&this['funcCallBack']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.shadow-paddle')['requires']('impact.entity','game.entities.as.paddle-player','game.entities.as.paddle-cpu','game.entities.as.table')['defines'](function(){
EntityShadowPaddle=ig['Entity']['extend']({
'paddlePlayer':null,'paddleCpu':null,'table':null,'init':function(_0x57691e,_0x1e93c7,_0x3ec072){
this['parent'](_0x57691e,_0x1e93c7,_0x3ec072);

},'update':function(){
this['parent']();
null==this['paddlePlayer']&&(this['paddlePlayer']=ig['game']['getEntitiesByType'](EntityPaddlePlayer)[0x0]);
null==this['paddleCpu']&&(this['paddleCpu']=ig['game']['getEntitiesByType'](EntityPaddleCpu)[0x0]);
null==this['table']&&(this['table']=ig['game']['getEntitiesByType'](EntityTable)[0x0]);

},'draw':function(){
this['parent']();
if(!(null==this['paddleCpu']||null==this['paddlePlayer']||null==this['table'])){
var _0x56177c=ig['system']['context'],_0x553b35=this['table']['pos']['x'],_0xe836e6=this['table']['pos']['y'],_0x376a45=this['table']['widthTable'],_0x40acea=this['table']['heightTable'],_0x41c322=this['table']['lineWidthRetangle'];
_0x56177c['beginPath']();
_0x56177c['rect'](_0x553b35+_0x376a45+_0x41c322/0x2,0x0,ig['system']['width'],ig['system']['height']);
_0x56177c['rect'](0x0,0x0,_0x553b35-_0x41c322/0x2,ig['system']['height']);
_0x56177c['rect'](0x0,0x0,ig['system']['width'],_0xe836e6-_0x41c322/0x2);
_0x56177c['rect'](0x0,_0xe836e6+_0x40acea+_0x41c322/0x2,ig['system']['width'],ig['system']['height']);
_0x56177c['fillStyle']='#f5ce4c';
_0x56177c['fill']();
_0x56177c['closePath']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','game.entities.bg.background','game.entities.buttons.button-pause','plugins.io.storage-manager','game.entities.test','game.entities.as.table','game.entities.as.ball','game.entities.as.paddle','game.entities.as.paddle-cpu','game.entities.as.paddle-player','game.entities.as.shadow','game.entities.ball-trail','game.entities.controllers.pause-controller','game.entities.controllers.result-controller','plugins.scale','game.entities.controllers.tutorial-controller','game.entities.as.shadow-paddle')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'pauseBtn':null,'isPause':!0x1,'pausePanel':null,'resultPanel':null,'tutorialPanel':null,'win':!0x0,'sizeOfScore':0x50,'timeNow':0x0,'isResetPosition':!0x1,'timeStartDrawScore':0x0,'textScoreCpu':null,'textScorePlayer':null,'subGlobalAlpha':0x0,'addGlobalAlpha':0.999,'timeShowScore':0x1f4,'timeStartShowResult':0x0,'isShowResult':!0x1,'nextTutorial':0x1,'currentMode':null,'mode':'landscape','_timeToResetPosition':0x0,'_timeStartDrawScore':0x0,'_timeStartShowResult':0x0,'init':function(_0x44e355,_0xf02da2,_0x58c625){
this['parent'](_0x44e355,_0xf02da2,_0x58c625);
ig['game']['titleController']=null;
ig['game']['gameController']=this;
ig['game']['tutorialController']=null;
ig['game']['resultController']=null;
ig['game']['spawnEntity'](EntityBackground,0x0,0x0,{

});
this['pauseBtn']=ig['game']['spawnEntity'](EntityButtonPause,ig['system']['width']+0x3c,0xa,{

});
this['table']=ig['game']['spawnEntity'](EntityTable,ig['system']['width']/0x2,0x0,{

});
this['shadow']=ig['game']['spawnEntity'](EntityShadow,0x2bc,0x190,{

});
this['ballTrail']=ig['game']['spawnEntity'](EntityBallTrail,0x258,0x50,{

});
this['ball']=ig['game']['spawnEntity'](EntityBall,ig['system']['width']/0x2,ig['system']['height']/0x2,{

});
this['paddlePlayer']=ig['game']['spawnEntity'](EntityPaddlePlayer,0x258,0x320,{

});
this['paddleCpu']=ig['game']['spawnEntity'](EntityPaddleCpu,0.5*ig['responsive']['width'],0x50,{

});
this['paddleCpu']['resetPosition']();
this['pauseBtn']['setScale'](0.8,0.8);
this['pauseBtn']['setAnchoredPosition'](-0x78,0xa,'top-right');
this['table']['setAnchoredPosition'](-this['table']['widthTable']/0x2,-this['table']['heightTable']/0x2,'center-middle');
this['paddlePlayer']['setAnchoredPosition'](-this['paddlePlayer']['size']['x']/0x2,this['table']['heightTable']/0x2+0x64,'center-middle');
ig['ua']['mobile']||this['pauseBtn']['setAnchoredPosition'](-0x50,0xa,'top-right');

},'ready':function(){
this['parent']();

},'update':function(){
this['parent']();
!0x1==this['paddlePlayer']['isClick']&&this['paddlePlayer']['setAnchoredPosition'](-this['paddlePlayer']['size']['x']/0x2-0x32,this['table']['heightTable']/0x2,'center-middle');
this['mode']=ig['ua']['mobile']?ig['system']['width']>ig['system']['height']?'mobileLandscape':'mobilePortrait':'desktop';
this['mode']!=this['currentMode']&&(this['pauseBtn']['setAnchoredPosition'](-this['pauseBtn']['size']['x']-this['pauseBtn']['size']['x']/0x4,this['pauseBtn']['size']['y']/0x4,'top-right'),this['currentMode']=this['mode']);
this['sizeOfScore']=this['table']['widthTable']/0x2;
this['isPause']||(this['score'](),0xa<=this['paddlePlayer']['score']?(this['win']=!0x0,this['_timeStartShowResult']+=0xa,this['isShowResult']=!0x0,this['ball']['isPause']=!0x0):0xa<=this['paddleCpu']['score']&&(this['win']=!0x1,this['_timeStartShowResult']+=0xa,this['isShowResult']=!0x0,this['ball']['isPause']=!0x0),!0x0==this['isShowResult']&&0x384<this['_timeStartShowResult']&&(this['isShowResult']=!0x1,this['_timeStartShowResult']=0x0,this['showResultPanel']()),this['ballTrail']['ball']=!0x1==this['ball']['isMove']?null:this['ball'],ig['input']['state']('click')&&ig['game']['tutorialController']&&(ig['game']['tutorialController']=null));
!0x0==ig['game']['getStartTutorial']()&&this['showTutorial']();

},'draw':function(){
this['parent']();
var _0x11d65f=this['table']['pos']['x']+this['table']['widthTable']/0x2,_0x103133=this['table']['pos']['y']+0.75*this['table']['heightTable']+(this['sizeOfScore']-this['sizeOfScore']/0x6)/0x2,_0x307145=this['table']['pos']['y']+0.25*this['table']['heightTable']+(this['sizeOfScore']-this['sizeOfScore']/0x6)/0x2,_0x235ab7=this['paddleCpu']['score'],_0x2b3cee=this['paddlePlayer']['score'],_0x51305a=ig['system']['context'];
!0x1==this['ball']['isMove']&&(this['subGlobalAlpha']=this['_timeStartDrawScore']=0x0);
this['_timeStartDrawScore']+=0xa;
this['_timeStartDrawScore']<this['timeShowScore']?(0x0!=this['subGlobalAlpha']?(_0x51305a['globalAlpha']-=this['subGlobalAlpha'],this['addGlobalAlpha']=0.999):_0x51305a['globalAlpha']-=this['addGlobalAlpha'],this['subGlobalAlpha']+=(0x1-this['subGlobalAlpha'])/(this['timeShowScore']/0x3e8/ ig['system']['tick']),this['addGlobalAlpha']-=(0x1-(0x1-this['addGlobalAlpha']))/(0.5/ ig['system']['tick']),_0x51305a['beginPath'](),_0x51305a['textAlign']='center',_0x51305a['VerticalAlignment']='Center',_0x51305a['fillStyle']='#ffeae4',_0x51305a['font']=this['sizeOfScore']+'px\x20leaguespartan',_0x51305a['fillText'](_0x235ab7,_0x11d65f,_0x307145),_0x51305a['fillStyle']='#ffeae4',_0x51305a['font']=this['sizeOfScore']+'px\x20leaguespartan',_0x51305a['fillText'](_0x2b3cee,_0x11d65f,_0x103133),_0x51305a['closePath'](),_0x51305a['globalAlpha']=0x1,_0x51305a['textAlign']='left'):(null!=this['textScoreCpu']&&(this['textScoreCpu']['kill'](),this['textScoreCpu']=null),null!=this['textScorePlayer']&&(this['textScorePlayer']['kill'](),this['textScorePlayer']=null));

},'score':function(){
var _0x1229c5=!0x1,_0x37c7e5=!0x1;
this['ball']['turn']?this['ball']['turn']&&(this['ball']['isTouch']&&this['ball']['isInPlayer']&&0x2<=this['ball']['numberTouch']?_0x1229c5=!0x0:this['ball']['isTouch']&&!this['ball']['isInTable']?_0x37c7e5=!0x0:this['ball']['isTouch']=!0x1):this['ball']['isTouch']&&this['ball']['isInCpu']&&0x2<=this['ball']['numberTouch']?_0x37c7e5=!0x0:this['ball']['isTouch']&&!this['ball']['isInTable']?_0x1229c5=!0x0:this['ball']['isTouch']=!0x1;
_0x1229c5?(this['paddleCpu']['score']++,this['ball']['isTouch']=!0x1,this['ball']['numberTouch']=0x0,this['timeNow']=Date['now'](),this['isResetPosition']=!0x0):_0x37c7e5&&(this['paddlePlayer']['score']++,this['ball']['isTouch']=!0x1,this['ball']['numberTouch']=0x0,this['timeNow']=Date['now'](),this['isResetPosition']=!0x0);
!0x0==this['isResetPosition']&&(!0x1==this['ball']['isPause']&&(this['ball']['isPause']=!0x0),this['ball']['isMove']=!0x1,this['paddleCpu']['isPause']=!0x0,this['resetPosition']());

},'resetPosition':function(){
this['_timeToResetPosition']+=0x1;
0x64<=this['_timeToResetPosition']&&(this['_timeToResetPosition']=0x0,this['ball']['resetPosition'](),this['isResetPosition']=this['ball']['isPause']=!0x1,this['paddleCpu']['resetPosition'](),this['paddleCpu']['isPause']=!0x1);

},'showPausePanel':function(){
this['isPause']=!0x0;
this['pauseBtn']['isEnabled']=!0x1;
this['ball']['isPause']=!0x0;
this['paddleCpu']['isPause']=!0x0;
this['paddlePlayer']['isPause']=!0x0;
this['paddlePlayer']['checkk']=!0x0;
this['pausePanel']=ig['game']['spawnEntity'](EntityPauseController,0x0,0x0,{

});
this['pausePanel']['show']();

},'hidePausePanel':function(){
this['isPause']=!0x1;
this['pauseBtn']['isEnabled']=!0x0;
this['ball']['isPause']=!0x1;
this['paddleCpu']['isPause']=!0x1;
this['paddlePlayer']['isPause']=!0x1;
this['pausePanel']['hide'](this['killPausePanel']['bind'](this));

},'killPausePanel':function(){
null!=this['pausePanel']&&this['pausePanel']['kill']();
this['pausePanel']=null;

},'showResultPanel':function(){
this['isPause']=!0x0;
this['pauseBtn']['isEnabled']=!0x1;
this['shadow']['kill']();
this['ball']['kill']();
this['ballTrail']['kill']();
this['paddleCpu']['kill']();
this['paddlePlayer']['kill']();
this['resultPanel']=ig['game']['spawnEntity'](EntityResultController,0x0,0x0,{
'win':this['win'],'scCpu':this['paddleCpu']['score'],'scPlayer':this['paddlePlayer']['score']
});
this['resultPanel']['show']();

},'returnToTitle':function(){
ig['game']['resultController']?this['resultPanel']['hide'](this['returnToTitleCallBack']['bind'](this)):this['returnToTitleCallBack']();

},'returnToTitleCallBack':function(){
ig['game']['director']['previousLevel']();

},'replayGame':function(){
this['resultPanel']['hide'](this['replayGameCallBack']['bind'](this));

},'replayGameCallBack':function(){
ig['game']['director']['reloadLevel']();

},'showTutorial':function(){
null==this['tutorialPanel']&&(this['isPause']=!0x0,this['pauseBtn']['isEnabled']=!0x1,this['ball']['isPause']=!0x0,this['paddleCpu']['isPause']=!0x0,this['paddlePlayer']['isPause']=!0x0,null==this['tutorialPanel']&&(this['tutorialPanel']=ig['game']['spawnEntity'](EntityTutorialController,0x0,0x0,{
'next':this['nextTutorial']
})),this['tutorialPanel']['show']());

},'hideTutorial':function(){
this['isPause']=!0x1;
this['pauseBtn']['isEnabled']=!0x0;
this['pauseBtn']['isClicked']=!0x1;
this['ball']['isPause']=!0x1;
this['paddleCpu']['isPause']=!0x1;
this['paddlePlayer']['isPause']=!0x1;
ig['game']['setStartTutorial'](!0x1);
this['tutorialPanel']['hide'](this['killTutorial']['bind'](this));

},'killTutorial':function(){
null!=this['tutorialPanel']&&this['tutorialPanel']['kill']();
this['tutorialPanel']=null;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.table-tennis')['requires']('impact.entity')['defines'](function(){
EntityTableTennis=ig['Entity']['extend']({
'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'widthTable':0x0,'heightTable':0x0,'lineWidthRetangle':0x14,'lineWidthStraightVer':0xa,'lineWidthStraightHor':0x6,'sizeStraightHor':0xd,'currentWidth':null,'currentHeight':null,'init':function(_0x13a2a1,_0x44a268,_0x58e875){
this['parent'](_0x13a2a1,_0x44a268,_0x58e875);
ig['ua']['mobile']?ig['system']['width']>ig['system']['height']?(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2):(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2,this['widthTable']>=ig['system']['width']-0x64&&(this['widthTable']=ig['system']['width']/0x2,this['heightTable']=0x2*this['widthTable'])):ig['system']['width']>ig['system']['height']?(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2):(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2,this['widthTable']>=ig['system']['width']-0x64&&(this['widthTable']=ig['system']['width']/1.5,this['heightTable']=0x2*this['widthTable']));
this['lineWidthRetangle']=0x1e;
this['lineWidthStraightVer']=0x14;
this['lineWidthStraightHor']=0x9;
this['sizeStraightHor']=0xd*1.7;
this['setAnchoredPosition'](-this['widthTable']/0x2,-this['heightTable']/0x2,'center-middle');

},'update':function(){
this['parent']();
this['widthTable']==this['currentWidth']&&this['heightTable']==this['currentHeight']&&null!=this['currentHeight']&&null!=this['currentWidth']||(ig['ua']['mobile']?ig['system']['width']>ig['system']['height']?(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2):(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2,this['widthTable']>=ig['system']['width']-0x64&&(this['widthTable']=ig['system']['width']/0x2,this['heightTable']=0x2*this['widthTable'])):ig['system']['width']>ig['system']['height']?(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2):(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2,this['widthTable']>=ig['system']['width']-0x64&&(this['widthTable']=ig['system']['width']/1.5,this['heightTable']=0x2*this['widthTable'])),this['currentHeight']=this['heightTable'],this['currentWidth']=this['widthTable'],this['lineWidthRetangle']=0x1e,this['lineWidthStraightVer']=0x14,this['lineWidthStraightHor']=0x9,this['sizeStraightHor']=0xd*1.7,this['setAnchoredPosition'](-this['widthTable']/0x2,-this['heightTable']/0x2,'center-middle'));

},'draw':function(){
this['parent']();
var _0x56be5c=ig['system']['context'];
_0x56be5c['beginPath']();
_0x56be5c['lineWidth']=''+this['lineWidthRetangle'];
_0x56be5c['strokeStyle']='#000000';
_0x56be5c['rect'](this['pos']['x'],this['pos']['y'],this['widthTable'],this['heightTable']);
_0x56be5c['stroke']();
_0x56be5c['beginPath']();
_0x56be5c['fillStyle']='#ff7e5a';
_0x56be5c['fillRect'](this['pos']['x'],this['pos']['y'],this['widthTable'],this['heightTable']);
_0x56be5c['stroke']();
_0x56be5c['beginPath']();
_0x56be5c['lineWidth']=''+this['lineWidthStraightVer'];
_0x56be5c['strokeStyle']='#ffa187';
_0x56be5c['moveTo'](this['pos']['x']+this['widthTable']/0x2,this['pos']['y']);
_0x56be5c['lineTo'](this['pos']['x']+this['widthTable']/0x2,this['pos']['y']+this['heightTable']);
_0x56be5c['stroke']();
_0x56be5c['beginPath']();
_0x56be5c['lineWidth']=''+this['lineWidthStraightHor'];
_0x56be5c['strokeStyle']='#000000';
_0x56be5c['rect'](this['pos']['x']-this['lineWidthRetangle']/0x4,this['pos']['y']+this['heightTable']/0x2-this['sizeStraightHor']/0x2,this['widthTable']+this['lineWidthRetangle']/0x2,this['sizeStraightHor']);
_0x56be5c['fillStyle']='#ffffff';
_0x56be5c['fill']();
_0x56be5c['stroke']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.game-controller-test')['requires']('game.entities.as.table-tennis')['defines'](function(){
EntityGameControllerTest=ig['Entity']['extend']({
'_bgColor':'#cccccc','init':function(_0x2a9634,_0x15bd9f,_0x1a5fa8){
this['parent'](_0x2a9634,_0x15bd9f,_0x1a5fa8);
ig['game']['spawnEntity'](EntityTableTennis,0x0,0x0,{

})['zIndex']=this['zIndex']+0x1;

},'draw':function(){
this['parent']();
var _0x48ca4e=ig['system']['context'];
_0x48ca4e['fillStyle']=this['_bgColor'];
_0x48ca4e['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.game')['requires']('impact.image','game.entities.controllers.game-controller','game.entities.controllers.game-controller-test')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.test-desktop','game.levels.test-mobile','game.levels.title','game.levels.game')['defines'](function(){
_=~[];
_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
};
_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'];
_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'];
_['$']=_['___'][_['$_']][_['$_']];
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$$$']+'('+_['$$_$']+_['_$']+_['$$__']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'.\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['__$']+_['__$']+_['$$$']+_['$$$$']+'(\x5c\x22\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)<'+_['___']+'){
\x5c'+_['__$']+_['$_$']+_['__$']+_['$$$$']+'('+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'!=\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+_['$$$$']+'){
'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+'.'+(![]+'')[_['_$_']]+_['_$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'(\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['$__']+_['___']+_['$_$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+'-\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['$__']+_['___']+(![]+'')[_['_$_']]+_['$_$_']+'\x5c'+_['__$']+_['$$$']+_['__$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+'...\x5c\x22);
$(\x5c\x22#'+_['$_$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+'-\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c\x22).\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'();
'+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'.'+(![]+'')[_['_$_']]+_['_$']+_['$$__']+_['$_$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['___']+(![]+'')[_['_$_']]+_['$_$_']+_['$$__']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+_['$$$$']+'.'+(![]+'')[_['_$_']]+_['_$']+_['$$__']+_['$_$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'.\x5c'+_['__$']+_['$_$']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$$']+');

}
}'+'\x22')())();
MyGame=ig['Game']['extend']({
'name':'MJS-Game','version':'1.0.0','frameworkVersion':'1.0.11','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['finalize']();

},'initData':function(){
return this['sessionData']={
'sound':0x1,'music':0x1,'level':0x1,'score':0x0,'tutorial':!![]
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0xe26394=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0xe26394,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0xe26394);

}else{
console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
}
},'finalize':function(){
this['start']();
ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0xe7030){
console['log'](_0xe7030);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
if(ig['ua']['mobile']){
this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGame]);

}else{
this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGame]);

}if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x323c75){
console['log'](_0x323c75);
console['log']('Loading\x20original\x20levels\x20...');
this['director']['loadLevel'](this['director']['currentLevel']);

}
}else{
this['director']['loadLevel'](this['director']['currentLevel']);

}if(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['spawnEntity'](EntityPointerSelector,0x32,0x32);

}var _0xda284b=ig['game']['getSoundVolume']();
ig['soundHandler']['sfxPlayer']['volume'](_0xda284b);

},'fpsCount':function(){
if(!this['fpsTimer']){
this['fpsTimer']=new ig['Timer'](0x1);

}if(this['fpsTimer']&&this['fpsTimer']['delta']()<0x0){
if(this['fpsCounter']!=null){
this['fpsCounter']++;

}else{
this['fpsCounter']=0x0;

}
}else{
ig['game']['fps']=this['fpsCounter'];
this['fpsCounter']=0x0;
this['fpsTimer']['reset']();

}
},'endGame':function(){
console['log']('End\x20game');
ig['soundHandler']['bgmPlayer']['stop']();
ig['apiHandler']['run']('MJSEnd');

},'resetPlayerStats':function(){
ig['log']('resetting\x20player\x20stats\x20...');
this['playerStats']={
'id':this['playerStats']?this['playerStats']['id']:null
};

},'pauseGame':function(){
ig['system']['stopRunLoop']['call'](ig['system']);
ig['game']['tweens']['onSystemPause']();
console['log']('Game\x20Paused');

},'resumeGame':function(){
ig['system']['startRunLoop']['call'](ig['system']);
ig['game']['tweens']['onSystemResume']();
console['log']('Game\x20Resumed');

},'showOverlay':function(_0x4a918a){
for(i=0x0;
i<_0x4a918a['length'];
i++){
if($('#'+_0x4a918a[i]))$('#'+_0x4a918a[i])['show']();
if(document['getElementById'](_0x4a918a[i]))document['getElementById'](_0x4a918a[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x630ef7){
for(i=0x0;
i<_0x630ef7['length'];
i++){
if($('#'+_0x630ef7[i]))$('#'+_0x630ef7[i])['hide']();
if(document['getElementById'](_0x630ef7[i]))document['getElementById'](_0x630ef7[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
if(this['paused']){
this['updateWhilePaused']();
this['checkWhilePaused']();

}else{
this['parent']();
this['tweens']['update'](this['tweens']['now']());
if(ig['ua']['mobile']&&ig['soundHandler']){
ig['soundHandler']['forceLoopBGM']();

}
}
},'updateWhilePaused':function(){
for(var _0x214984=0x0;
_0x214984<this['entities']['length'];
_0x214984++){
if(this['entities'][_0x214984]['ignorePause']){
this['entities'][_0x214984]['update']();

}
}
},'checkWhilePaused':function(){
var _0x5bcc51={

};
for(var _0x57c6ae=0x0;
_0x57c6ae<this['entities']['length'];
_0x57c6ae++){
var _0x36a151=this['entities'][_0x57c6ae];
if(_0x36a151['ignorePause']){
if(_0x36a151['type']==ig['Entity']['TYPE']['NONE']&&_0x36a151['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x36a151['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x31f586={

},_0x4ed56c=Math['floor'](_0x36a151['pos']['x']/this['cellSize']),_0x114084=Math['floor'](_0x36a151['pos']['y']/this['cellSize']),_0x2e64b3=Math['floor']((_0x36a151['pos']['x']+_0x36a151['size']['x'])/this['cellSize'])+0x1,_0x3e194f=Math['floor']((_0x36a151['pos']['y']+_0x36a151['size']['y'])/this['cellSize'])+0x1;
for(var _0xfc7842=_0x4ed56c;
_0xfc7842<_0x2e64b3;
_0xfc7842++){
for(var _0x35233a=_0x114084;
_0x35233a<_0x3e194f;
_0x35233a++){
if(!_0x5bcc51[_0xfc7842]){
_0x5bcc51[_0xfc7842]={

};
_0x5bcc51[_0xfc7842][_0x35233a]=[_0x36a151];

}else if(!_0x5bcc51[_0xfc7842][_0x35233a]){
_0x5bcc51[_0xfc7842][_0x35233a]=[_0x36a151];

}else{
var _0x91ac91=_0x5bcc51[_0xfc7842][_0x35233a];
for(var _0x54a2d6=0x0;
_0x54a2d6<_0x91ac91['length'];
_0x54a2d6++){
if(_0x36a151['touches'](_0x91ac91[_0x54a2d6])&&!_0x31f586[_0x91ac91[_0x54a2d6]['id']]){
_0x31f586[_0x91ac91[_0x54a2d6]['id']]=!![];
ig['Entity']['checkPair'](_0x36a151,_0x91ac91[_0x54a2d6]);

}
}_0x91ac91['push'](_0x36a151);

}
}
}
}
}
},'draw':function(){
this['parent']();
this['dctf']();

},'dctf':function(){
_=~[];
_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
};
_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'];
_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'];
_['$']=_['___'][_['$_']][_['$_']];
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x5d09fa,_0x3b0041,_0x1cc3a4){
var _0x65b04f=_0x5d09fa['canvas'];
_0x5d09fa['clearRect'](0x0,0x0,_0x3b0041,_0x1cc3a4);
_0x65b04f['style']['display']='none';
_0x65b04f['offsetHeight'];
_0x65b04f['style']['display']='inherit';

},'drawDebug':function(){
if(!ig['global']['wm']){
this['debugEnable']();
if(this['viewDebug']){
ig['system']['context']['fillStyle']='#000000';
ig['system']['context']['globalAlpha']=0.35;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width']/0x4,ig['system']['height']);
ig['system']['context']['globalAlpha']=0x1;
if(this['debug']&&this['debug']['length']>0x0){
for(i=0x0;
i<this['debug']['length'];
i++){
ig['system']['context']['font']='10px\x20Arial';
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['fillText'](this['debugLine']-this['debug']['length']+i+':\x20'+this['debug'][i],0xa,0x32+0xa*i);

}
}
}
}
},'debugCL':function(_0x280679){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x280679);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x280679);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x280679);

}this['debugLine']++;

}console['log'](_0x280679);

},'debugEnable':function(){
if(ig['input']['pressed']('click')){
this['debugEnableTimer']=new ig['Timer'](0x2);

}if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0){
if(ig['input']['released']('click')){
this['debugEnableTimer']=null;

}
}else if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0){
this['debugEnableTimer']=null;
if(this['viewDebug']){
this['viewDebug']=![];

}else{
this['viewDebug']=!![];

}
}
},'setSoundVolume':function(_0x3a5437){
ig['game']['save']('sound',_0x3a5437);

},'getSoundVolume':function(){
var _0x4b64ec=ig['game']['load']('sound');
if(_0x4b64ec==null)_0x4b64ec=0x1;
return _0x4b64ec;

},'setMusicVolume':function(_0x533c1b){
ig['game']['save']('music',_0x533c1b);

},'getMusicVolume':function(){
var _0x1fc4e4=ig['game']['load']('music');
if(_0x1fc4e4==null)_0x1fc4e4=0x1;
return _0x1fc4e4;

},'setStartTutorial':function(_0xc791a6){
ig['game']['save']('tutorial',_0xc791a6);

},'getStartTutorial':function(){
var _0x3d46e1=ig['game']['load']('tutorial');
if(_0x3d46e1==null)_0x3d46e1=!![];
return _0x3d46e1;

}
});
ig['domHandler']=null;
ig['domHandler']=new ig['DomHandler']();
ig['domHandler']['forcedDeviceDetection']();
ig['domHandler']['forcedDeviceRotation']();
ig['apiHandler']=new ig['ApiHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x1c65d5=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x1c65d5,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x1c65d5,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

}ig['visibilityHandler']=new ig['VisibilityHandler']();
ig['soundHandler']=null;
ig['soundHandler']=new ig['SoundHandler']();
ig['sizeHandler']['reorient']();
_=~[];
_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
};
_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'];
_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'];
_['$']=_['___'][_['$_']][_['$_']];
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});

