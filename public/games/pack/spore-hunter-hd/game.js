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
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','Score':'Score','Highscore':'High\x20Score','Time':'Time','TapToFix':'Tap\x20to\x20Fix'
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
var _0x146c85=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x2d7956=_0x146c85['MobileAdInGamePreroll'],_0x451335=_0x2d7956+_0x146c85['MobileAdInGamePreroll2'],_0x146c85=_0x451335+_0x146c85['MobileAdInGamePreroll3'],_0x46aa8b=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x46aa8b),_0x46aa8b<=_0x2d7956?this['selectedOverlayName']='MobileAdInGamePreroll':_0x46aa8b<=_0x451335?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x46aa8b<=_0x146c85&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x432137){
var _0x963275=_0x432137,_0x3117c2=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x963275+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x963275--,0x0>_0x963275&&(clearInterval(_0x3117c2),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x4423e6=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x1e3a58=_0x4423e6['MobileAdInGameHeader'],_0x588236=_0x1e3a58+_0x4423e6['MobileAdInGameHeader2'],_0x4423e6=_0x588236+_0x4423e6['MobileAdInGameHeader3'],_0x2f7706=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2f7706),_0x2f7706<=_0x1e3a58?this['selectedOverlayName']='MobileAdInGameHeader':_0x2f7706<=_0x588236?this['selectedOverlayName']='MobileAdInGameHeader2':_0x2f7706<=_0x4423e6&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x4ea8a4){
var _0x9fdcff=setInterval(function(){
_0x4ea8a4--,0x0>_0x4ea8a4&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x9fdcff));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x6d007e=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x193321=_0x6d007e['MobileAdInGameFooter'],_0x43249c=_0x193321+_0x6d007e['MobileAdInGameFooter2'],_0x6d007e=_0x43249c+_0x6d007e['MobileAdInGameFooter3'],_0x4bba69=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4bba69),_0x4bba69<=_0x193321?this['selectedOverlayName']='MobileAdInGameFooter':_0x4bba69<=_0x43249c?this['selectedOverlayName']='MobileAdInGameFooter2':_0x4bba69<=_0x6d007e&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x547409){
var _0x354012=setInterval(function(){
_0x547409--,0x0>_0x547409&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x354012));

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
var _0x200676=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x413bb4=_0x200676['MobileAdInGameEnd'],_0x59bdd1=_0x413bb4+_0x200676['MobileAdInGameEnd2'],_0x200676=_0x59bdd1+_0x200676['MobileAdInGameEnd3'],_0x268152=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x268152),_0x268152<=_0x413bb4?this['selectedOverlayName']='MobileAdInGameEnd':_0x268152<=_0x59bdd1?this['selectedOverlayName']='MobileAdInGameEnd2':_0x268152<=_0x200676&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x297473){
var _0x47a189=_0x297473,_0x54cfd0=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x47a189+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x47a189--,0x0>_0x47a189&&(clearInterval(_0x54cfd0),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0xb4c636,_0x285559){
var _0xe9792f=(function(){
var _0x11bb9a=!![];
return function(_0x383e82,_0x34753a){
var _0x743f2=_0x11bb9a?function(){
if(_0x34753a){
var _0x540ad9=_0x34753a['apply'](_0x383e82,arguments);
return _0x34753a=null,_0x540ad9;

}
}:function(){

};
return _0x11bb9a=![],_0x743f2;

};

}()),_0x30f2bf=_0xe9792f(this,function(){
var _0x43b389=function(){
var _0x5b5b80;
try{
_0x5b5b80=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x206916){
_0x5b5b80=window;

}return _0x5b5b80;

},_0x5ccc8f=_0x43b389(),_0x3da99c=_0x5ccc8f['console']=_0x5ccc8f['console']||{

},_0x44348b=['log','warn','info','error','exception','table','trace'];
for(var _0x182d19=0x0;
_0x182d19<_0x44348b['length'];
_0x182d19++){
var _0xa55f57=_0xe9792f['constructor']['prototype']['bind'](_0xe9792f),_0x3ba639=_0x44348b[_0x182d19],_0x43d586=_0x3da99c[_0x3ba639]||_0xa55f57;
_0xa55f57['__proto__']=_0xe9792f['bind'](_0xe9792f),_0xa55f57['toString']=_0x43d586['toString']['bind'](_0x43d586),_0x3da99c[_0x3ba639]=_0xa55f57;

}
});
_0x30f2bf(),'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0xb4c636['document']?_0x285559(_0xb4c636,!0x0):function(_0x27de35){
if(!_0x27de35['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x285559(_0x27de35);

}:_0x285559(_0xb4c636);

}('undefined'!=typeof window?window:this,function(_0x15a926,_0x394d22){
function _0x2314c1(_0x3630dd,_0x16a192){
_0x16a192=_0x16a192||_0x563cf7;
var _0x32910d=_0x16a192['createElement']('script');
_0x32910d['text']=_0x3630dd,_0x16a192['head']['appendChild'](_0x32910d)['parentNode']['removeChild'](_0x32910d);

}function _0x14931e(_0x344c4b){
var _0x34b2db=!!_0x344c4b&&'length'in _0x344c4b&&_0x344c4b['length'],_0x5a7fbf=_0x807a4e['type'](_0x344c4b);
return'function'!==_0x5a7fbf&&!_0x807a4e['isWindow'](_0x344c4b)&&('array'===_0x5a7fbf||0x0===_0x34b2db||'number'==typeof _0x34b2db&&0x0<_0x34b2db&&_0x34b2db-0x1 in _0x344c4b);

}function _0x219b21(_0x1d0dbb,_0x346968){
return _0x1d0dbb['nodeName']&&_0x1d0dbb['nodeName']['toLowerCase']()===_0x346968['toLowerCase']();

}function _0x587612(_0x108048,_0x2c392e,_0x3ab06f){
return _0x807a4e['isFunction'](_0x2c392e)?_0x807a4e['grep'](_0x108048,function(_0x4dfb0b,_0x21b6d9){
return!!_0x2c392e['call'](_0x4dfb0b,_0x21b6d9,_0x4dfb0b)!==_0x3ab06f;

}):_0x2c392e['nodeType']?_0x807a4e['grep'](_0x108048,function(_0x18166e){
return _0x18166e===_0x2c392e!==_0x3ab06f;

}):'string'!=typeof _0x2c392e?_0x807a4e['grep'](_0x108048,function(_0x3718bb){
return-0x1<_0x42b796['call'](_0x2c392e,_0x3718bb)!==_0x3ab06f;

}):_0x3cda3b['test'](_0x2c392e)?_0x807a4e['filter'](_0x2c392e,_0x108048,_0x3ab06f):(_0x2c392e=_0x807a4e['filter'](_0x2c392e,_0x108048),_0x807a4e['grep'](_0x108048,function(_0x178ae8){
return-0x1<_0x42b796['call'](_0x2c392e,_0x178ae8)!==_0x3ab06f&&0x1===_0x178ae8['nodeType'];

}));

}function _0xe2be00(_0x17f686,_0x3e7830){
for(;
(_0x17f686=_0x17f686[_0x3e7830])&&0x1!==_0x17f686['nodeType'];
);
return _0x17f686;

}function _0x3e4aec(_0x2bb200){
return _0x2bb200;

}function _0x428fc7(_0x312a69){
throw _0x312a69;

}function _0x20b4ca(_0x2aa15a,_0x41890d,_0x5c8b83,_0x5367cb){
var _0x518ecc;
try{
_0x2aa15a&&_0x807a4e['isFunction'](_0x518ecc=_0x2aa15a['promise'])?_0x518ecc['call'](_0x2aa15a)['done'](_0x41890d)['fail'](_0x5c8b83):_0x2aa15a&&_0x807a4e['isFunction'](_0x518ecc=_0x2aa15a['then'])?_0x518ecc['call'](_0x2aa15a,_0x41890d,_0x5c8b83):_0x41890d['apply'](void 0x0,[_0x2aa15a]['slice'](_0x5367cb));

}catch(_0x55bcee){
_0x5c8b83['apply'](void 0x0,[_0x55bcee]);

}
}function _0x5de1c4(){
_0x563cf7['removeEventListener']('DOMContentLoaded',_0x5de1c4),_0x15a926['removeEventListener']('load',_0x5de1c4),_0x807a4e['ready']();

}function _0x1870d0(){
this['expando']=_0x807a4e['expando']+_0x1870d0['uid']++;

}function _0x2e4b96(_0x52fe86,_0x25f409,_0x3cfb1b){
var _0x2bc141;
if(void 0x0===_0x3cfb1b&&0x1===_0x52fe86['nodeType']){
if(_0x2bc141='data-'+_0x25f409['replace'](_0x936006,'-$&')['toLowerCase'](),_0x3cfb1b=_0x52fe86['getAttribute'](_0x2bc141),'string'==typeof _0x3cfb1b){
try{
_0x3cfb1b='true'===_0x3cfb1b||'false'!==_0x3cfb1b&&('null'===_0x3cfb1b?null:_0x3cfb1b===+_0x3cfb1b+''?+_0x3cfb1b:_0x290dc4['test'](_0x3cfb1b)?JSON['parse'](_0x3cfb1b):_0x3cfb1b);

}catch(_0x882913){

}_0x2c2e32['set'](_0x52fe86,_0x25f409,_0x3cfb1b);

}else _0x3cfb1b=void 0x0;

}return _0x3cfb1b;

}function _0x5c4028(_0x5b5457,_0x1e629f,_0x576d03,_0x3de3c5){
var _0xc0171b,_0x56762c=0x1,_0xbd5e3=0x14,_0x41d3a2=_0x3de3c5?function(){
return _0x3de3c5['cur']();

}:function(){
return _0x807a4e['css'](_0x5b5457,_0x1e629f,'');

},_0x72f602=_0x41d3a2(),_0x278466=_0x576d03&&_0x576d03[0x3]||(_0x807a4e['cssNumber'][_0x1e629f]?'':'px'),_0x10cd89=(_0x807a4e['cssNumber'][_0x1e629f]||'px'!==_0x278466&&+_0x72f602)&&_0x583c2a['exec'](_0x807a4e['css'](_0x5b5457,_0x1e629f));
if(_0x10cd89&&_0x10cd89[0x3]!==_0x278466){
_0x278466=_0x278466||_0x10cd89[0x3],_0x576d03=_0x576d03||[],_0x10cd89=+_0x72f602||0x1;
do _0x56762c=_0x56762c||'.5',_0x10cd89/=_0x56762c,_0x807a4e['style'](_0x5b5457,_0x1e629f,_0x10cd89+_0x278466);
while(_0x56762c!==(_0x56762c=_0x41d3a2()/_0x72f602)&&0x1!==_0x56762c&&--_0xbd5e3);

}return _0x576d03&&(_0x10cd89=+_0x10cd89||+_0x72f602||0x0,_0xc0171b=_0x576d03[0x1]?_0x10cd89+(_0x576d03[0x1]+0x1)*_0x576d03[0x2]:+_0x576d03[0x2],_0x3de3c5&&(_0x3de3c5['unit']=_0x278466,_0x3de3c5['start']=_0x10cd89,_0x3de3c5['end']=_0xc0171b)),_0xc0171b;

}function _0x46b498(_0x497d1e,_0x2674d8){
for(var _0x1755b1,_0x1d57de,_0x263ab8=[],_0x2c0664=0x0,_0x333b89=_0x497d1e['length'];
_0x2c0664<_0x333b89;
_0x2c0664++)if(_0x1d57de=_0x497d1e[_0x2c0664],_0x1d57de['style']){
if(_0x1755b1=_0x1d57de['style']['display'],_0x2674d8){
if('none'===_0x1755b1&&(_0x263ab8[_0x2c0664]=_0x5eae6f['get'](_0x1d57de,'display')||null,_0x263ab8[_0x2c0664]||(_0x1d57de['style']['display']='')),''===_0x1d57de['style']['display']&&_0x361d49(_0x1d57de)){
_0x1755b1=_0x263ab8;
var _0x15326d=_0x2c0664,_0x12d980,_0x34db79=void 0x0;
_0x12d980=_0x1d57de['ownerDocument'];
var _0x308df7=_0x1d57de['nodeName'];
_0x12d980=(_0x1d57de=_0x386abe[_0x308df7])?_0x1d57de:(_0x34db79=_0x12d980['body']['appendChild'](_0x12d980['createElement'](_0x308df7)),_0x1d57de=_0x807a4e['css'](_0x34db79,'display'),_0x34db79['parentNode']['removeChild'](_0x34db79),'none'===_0x1d57de&&(_0x1d57de='block'),_0x386abe[_0x308df7]=_0x1d57de,_0x1d57de),_0x1755b1[_0x15326d]=_0x12d980;

}
}else'none'!==_0x1755b1&&(_0x263ab8[_0x2c0664]='none',_0x5eae6f['set'](_0x1d57de,'display',_0x1755b1));

}for(_0x2c0664=0x0;
_0x2c0664<_0x333b89;
_0x2c0664++)null!=_0x263ab8[_0x2c0664]&&(_0x497d1e[_0x2c0664]['style']['display']=_0x263ab8[_0x2c0664]);
return _0x497d1e;

}function _0x57a33e(_0x5c5433,_0x45449e){
var _0x2a7937;
return _0x2a7937='undefined'!=typeof _0x5c5433['getElementsByTagName']?_0x5c5433['getElementsByTagName'](_0x45449e||'*'):'undefined'!=typeof _0x5c5433['querySelectorAll']?_0x5c5433['querySelectorAll'](_0x45449e||'*'):[],void 0x0===_0x45449e||_0x45449e&&_0x219b21(_0x5c5433,_0x45449e)?_0x807a4e['merge']([_0x5c5433],_0x2a7937):_0x2a7937;

}function _0x5b307a(_0x18a336,_0x415665){
for(var _0x9dfc55=0x0,_0x18e46b=_0x18a336['length'];
_0x9dfc55<_0x18e46b;
_0x9dfc55++)_0x5eae6f['set'](_0x18a336[_0x9dfc55],'globalEval',!_0x415665||_0x5eae6f['get'](_0x415665[_0x9dfc55],'globalEval'));

}function _0x301446(_0x2e3e9e,_0x5221ca,_0x5b40e9,_0x3d709e,_0x45886a){
for(var _0xec274a,_0x64064d,_0x4d34bd,_0x409d21,_0x559c4e=_0x5221ca['createDocumentFragment'](),_0x197b43=[],_0x48dcf3=0x0,_0x48d2aa=_0x2e3e9e['length'];
_0x48dcf3<_0x48d2aa;
_0x48dcf3++)if(_0xec274a=_0x2e3e9e[_0x48dcf3],_0xec274a||0x0===_0xec274a){
if('object'===_0x807a4e['type'](_0xec274a))_0x807a4e['merge'](_0x197b43,_0xec274a['nodeType']?[_0xec274a]:_0xec274a);
else{
if(_0x20aba0['test'](_0xec274a)){
_0x64064d=_0x64064d||_0x559c4e['appendChild'](_0x5221ca['createElement']('div')),_0x4d34bd=(_0x4b7c1d['exec'](_0xec274a)||['',''])[0x1]['toLowerCase'](),_0x4d34bd=_0x18957a[_0x4d34bd]||_0x18957a['_default'],_0x64064d['innerHTML']=_0x4d34bd[0x1]+_0x807a4e['htmlPrefilter'](_0xec274a)+_0x4d34bd[0x2];
for(_0x4d34bd=_0x4d34bd[0x0];
_0x4d34bd--;
)_0x64064d=_0x64064d['lastChild'];
_0x807a4e['merge'](_0x197b43,_0x64064d['childNodes']),_0x64064d=_0x559c4e['firstChild'],_0x64064d['textContent']='';

}else _0x197b43['push'](_0x5221ca['createTextNode'](_0xec274a));

}
}_0x559c4e['textContent']='';
for(_0x48dcf3=0x0;
_0xec274a=_0x197b43[_0x48dcf3++];
)if(_0x3d709e&&-0x1<_0x807a4e['inArray'](_0xec274a,_0x3d709e))_0x45886a&&_0x45886a['push'](_0xec274a);
else{
if(_0x409d21=_0x807a4e['contains'](_0xec274a['ownerDocument'],_0xec274a),_0x64064d=_0x57a33e(_0x559c4e['appendChild'](_0xec274a),'script'),_0x409d21&&_0x5b307a(_0x64064d),_0x5b40e9){
for(_0x4d34bd=0x0;
_0xec274a=_0x64064d[_0x4d34bd++];
)_0x261a77['test'](_0xec274a['type']||'')&&_0x5b40e9['push'](_0xec274a);

}
}return _0x559c4e;

}function _0x165498(){
return!0x0;

}function _0x2f4391(){
return!0x1;

}function _0x39abab(){
try{
return _0x563cf7['activeElement'];

}catch(_0x22c8dd){

}
}function _0x4f851d(_0x405101,_0x3aede3,_0x128df3,_0xf3177d,_0x558d64,_0x2068e9){
var _0x4878ce,_0x3ffe7a;
if('object'==typeof _0x3aede3){
'string'!=typeof _0x128df3&&(_0xf3177d=_0xf3177d||_0x128df3,_0x128df3=void 0x0);
for(_0x3ffe7a in _0x3aede3)_0x4f851d(_0x405101,_0x3ffe7a,_0x128df3,_0xf3177d,_0x3aede3[_0x3ffe7a],_0x2068e9);
return _0x405101;

}if(null==_0xf3177d&&null==_0x558d64?(_0x558d64=_0x128df3,_0xf3177d=_0x128df3=void 0x0):null==_0x558d64&&('string'==typeof _0x128df3?(_0x558d64=_0xf3177d,_0xf3177d=void 0x0):(_0x558d64=_0xf3177d,_0xf3177d=_0x128df3,_0x128df3=void 0x0)),!0x1===_0x558d64)_0x558d64=_0x2f4391;
else{
if(!_0x558d64)return _0x405101;

}return 0x1===_0x2068e9&&(_0x4878ce=_0x558d64,_0x558d64=function(_0x5b8f5f){
return _0x807a4e()['off'](_0x5b8f5f),_0x4878ce['apply'](this,arguments);

},_0x558d64['guid']=_0x4878ce['guid']||(_0x4878ce['guid']=_0x807a4e['guid']++)),_0x405101['each'](function(){
_0x807a4e['event']['add'](this,_0x3aede3,_0x558d64,_0xf3177d,_0x128df3);

});

}function _0x394c22(_0x4c0112,_0xa4c9cf){
return _0x219b21(_0x4c0112,'table')&&_0x219b21(0xb!==_0xa4c9cf['nodeType']?_0xa4c9cf:_0xa4c9cf['firstChild'],'tr')?_0x807a4e('>tbody',_0x4c0112)[0x0]||_0x4c0112:_0x4c0112;

}function _0x383ab2(_0x5bcb02){
return _0x5bcb02['type']=(null!==_0x5bcb02['getAttribute']('type'))+'/'+_0x5bcb02['type'],_0x5bcb02;

}function _0x3d85f3(_0x49e098){
var _0x5c98c1=_0x311fc7['exec'](_0x49e098['type']);
return _0x5c98c1?_0x49e098['type']=_0x5c98c1[0x1]:_0x49e098['removeAttribute']('type'),_0x49e098;

}function _0x2e05bd(_0x1fc7c3,_0x354cba){
var _0xe98a96,_0x5c817f,_0x10050d,_0x5824b3,_0x53d6e6,_0x12ef68;
if(0x1===_0x354cba['nodeType']){
if(_0x5eae6f['hasData'](_0x1fc7c3)&&(_0xe98a96=_0x5eae6f['access'](_0x1fc7c3),_0x5c817f=_0x5eae6f['set'](_0x354cba,_0xe98a96),_0x12ef68=_0xe98a96['events']))for(_0x10050d in(delete _0x5c817f['handle'],_0x5c817f['events']={

},_0x12ef68)){
_0xe98a96=0x0;
for(_0x5c817f=_0x12ef68[_0x10050d]['length'];
_0xe98a96<_0x5c817f;
_0xe98a96++)_0x807a4e['event']['add'](_0x354cba,_0x10050d,_0x12ef68[_0x10050d][_0xe98a96]);

}_0x2c2e32['hasData'](_0x1fc7c3)&&(_0x5824b3=_0x2c2e32['access'](_0x1fc7c3),_0x53d6e6=_0x807a4e['extend']({

},_0x5824b3),_0x2c2e32['set'](_0x354cba,_0x53d6e6));

}
}function _0x95df3a(_0x5645d4,_0x5ab450,_0x2a468f,_0x4fca97){
_0x5ab450=_0x11db55['apply']([],_0x5ab450);
var _0x20ce8c,_0x286a5a,_0x2c3db3,_0x7ea02e,_0x5615b9=0x0,_0x2e2f75=_0x5645d4['length'],_0x4530b9=_0x2e2f75-0x1,_0x4143d4=_0x5ab450[0x0],_0x5d2d02=_0x807a4e['isFunction'](_0x4143d4);
if(_0x5d2d02||0x1<_0x2e2f75&&'string'==typeof _0x4143d4&&!_0x4610f9['checkClone']&&_0x2299c1['test'](_0x4143d4))return _0x5645d4['each'](function(_0x26459d){
var _0xb1e18d=_0x5645d4['eq'](_0x26459d);
_0x5d2d02&&(_0x5ab450[0x0]=_0x4143d4['call'](this,_0x26459d,_0xb1e18d['html']())),_0x95df3a(_0xb1e18d,_0x5ab450,_0x2a468f,_0x4fca97);

});
if(_0x2e2f75&&(_0x20ce8c=_0x301446(_0x5ab450,_0x5645d4[0x0]['ownerDocument'],!0x1,_0x5645d4,_0x4fca97),_0x286a5a=_0x20ce8c['firstChild'],0x1===_0x20ce8c['childNodes']['length']&&(_0x20ce8c=_0x286a5a),_0x286a5a||_0x4fca97)){
_0x286a5a=_0x807a4e['map'](_0x57a33e(_0x20ce8c,'script'),_0x383ab2);
for(_0x2c3db3=_0x286a5a['length'];
_0x5615b9<_0x2e2f75;
_0x5615b9++)_0x7ea02e=_0x20ce8c,_0x5615b9!==_0x4530b9&&(_0x7ea02e=_0x807a4e['clone'](_0x7ea02e,!0x0,!0x0),_0x2c3db3&&_0x807a4e['merge'](_0x286a5a,_0x57a33e(_0x7ea02e,'script'))),_0x2a468f['call'](_0x5645d4[_0x5615b9],_0x7ea02e,_0x5615b9);
if(_0x2c3db3){
_0x20ce8c=_0x286a5a[_0x286a5a['length']-0x1]['ownerDocument'],_0x807a4e['map'](_0x286a5a,_0x3d85f3);
for(_0x5615b9=0x0;
_0x5615b9<_0x2c3db3;
_0x5615b9++)_0x7ea02e=_0x286a5a[_0x5615b9],_0x261a77['test'](_0x7ea02e['type']||'')&&!_0x5eae6f['access'](_0x7ea02e,'globalEval')&&_0x807a4e['contains'](_0x20ce8c,_0x7ea02e)&&(_0x7ea02e['src']?_0x807a4e['_evalUrl']&&_0x807a4e['_evalUrl'](_0x7ea02e['src']):_0x2314c1(_0x7ea02e['textContent']['replace'](_0x17dc69,''),_0x20ce8c));

}
}return _0x5645d4;

}function _0x192e33(_0x20d2b9,_0x242d1e,_0x267dbc){
for(var _0x1030ed=_0x242d1e?_0x807a4e['filter'](_0x242d1e,_0x20d2b9):_0x20d2b9,_0x46e0e5=0x0;
null!=(_0x242d1e=_0x1030ed[_0x46e0e5]);
_0x46e0e5++)_0x267dbc||0x1!==_0x242d1e['nodeType']||_0x807a4e['cleanData'](_0x57a33e(_0x242d1e)),_0x242d1e['parentNode']&&(_0x267dbc&&_0x807a4e['contains'](_0x242d1e['ownerDocument'],_0x242d1e)&&_0x5b307a(_0x57a33e(_0x242d1e,'script')),_0x242d1e['parentNode']['removeChild'](_0x242d1e));
return _0x20d2b9;

}function _0x51fd64(_0x5177e9,_0x10fafe,_0x21b2bc){
var _0x4c2614,_0x6cfe,_0x46c8ed,_0x322a68,_0x161723=_0x5177e9['style'];
return _0x21b2bc=_0x21b2bc||_0x4f2d74(_0x5177e9),_0x21b2bc&&(_0x322a68=_0x21b2bc['getPropertyValue'](_0x10fafe)||_0x21b2bc[_0x10fafe],''!==_0x322a68||_0x807a4e['contains'](_0x5177e9['ownerDocument'],_0x5177e9)||(_0x322a68=_0x807a4e['style'](_0x5177e9,_0x10fafe)),!_0x4610f9['pixelMarginRight']()&&_0x4b7405['test'](_0x322a68)&&_0x587b1c['test'](_0x10fafe)&&(_0x4c2614=_0x161723['width'],_0x6cfe=_0x161723['minWidth'],_0x46c8ed=_0x161723['maxWidth'],_0x161723['minWidth']=_0x161723['maxWidth']=_0x161723['width']=_0x322a68,_0x322a68=_0x21b2bc['width'],_0x161723['width']=_0x4c2614,_0x161723['minWidth']=_0x6cfe,_0x161723['maxWidth']=_0x46c8ed)),void 0x0!==_0x322a68?_0x322a68+'':_0x322a68;

}function _0x5a119a(_0x5e46f2,_0x574b40){
return{
'get':function(){
return _0x5e46f2()?void delete this['get']:(this['get']=_0x574b40)['apply'](this,arguments);

}
};

}function _0x4d4fc6(_0x55b856){
var _0x1e9f21=_0x807a4e['cssProps'][_0x55b856];
if(!_0x1e9f21){
var _0x1e9f21=_0x807a4e['cssProps'],_0x5d3e57;
_0x2cd3ac:if(_0x5d3e57=_0x55b856,!(_0x5d3e57 in _0x355dd1)){
for(var _0x2ffe51=_0x5d3e57[0x0]['toUpperCase']()+_0x5d3e57['slice'](0x1),_0x25bc2b=_0x5bc1a0['length'];
_0x25bc2b--;
)if(_0x5d3e57=_0x5bc1a0[_0x25bc2b]+_0x2ffe51,_0x5d3e57 in _0x355dd1)break _0x2cd3ac;
_0x5d3e57=void 0x0;

}_0x1e9f21=_0x1e9f21[_0x55b856]=_0x5d3e57||_0x55b856;

}return _0x1e9f21;

}function _0x1eea00(_0x30d520,_0x407a79,_0x8629e2){
return(_0x30d520=_0x583c2a['exec'](_0x407a79))?Math['max'](0x0,_0x30d520[0x2]-(_0x8629e2||0x0))+(_0x30d520[0x3]||'px'):_0x407a79;

}function _0x5ad74f(_0x5e44ee,_0x1e0688,_0xbf34ce,_0x266589,_0x3c2c19){
var _0x56700f=0x0;
for(_0x1e0688=_0xbf34ce===(_0x266589?'border':'content')?0x4:'width'===_0x1e0688?0x1:0x0;
0x4>_0x1e0688;
_0x1e0688+=0x2)'margin'===_0xbf34ce&&(_0x56700f+=_0x807a4e['css'](_0x5e44ee,_0xbf34ce+_0x388e7d[_0x1e0688],!0x0,_0x3c2c19)),_0x266589?('content'===_0xbf34ce&&(_0x56700f-=_0x807a4e['css'](_0x5e44ee,'padding'+_0x388e7d[_0x1e0688],!0x0,_0x3c2c19)),'margin'!==_0xbf34ce&&(_0x56700f-=_0x807a4e['css'](_0x5e44ee,'border'+_0x388e7d[_0x1e0688]+'Width',!0x0,_0x3c2c19))):(_0x56700f+=_0x807a4e['css'](_0x5e44ee,'padding'+_0x388e7d[_0x1e0688],!0x0,_0x3c2c19),'padding'!==_0xbf34ce&&(_0x56700f+=_0x807a4e['css'](_0x5e44ee,'border'+_0x388e7d[_0x1e0688]+'Width',!0x0,_0x3c2c19)));
return _0x56700f;

}function _0x5b9411(_0xba3dc7,_0x8d9e78,_0x262012){
var _0x3711bc,_0x35d527=_0x4f2d74(_0xba3dc7),_0x2e26ec=_0x51fd64(_0xba3dc7,_0x8d9e78,_0x35d527),_0x3b0010='border-box'===_0x807a4e['css'](_0xba3dc7,'boxSizing',!0x1,_0x35d527);
return _0x4b7405['test'](_0x2e26ec)?_0x2e26ec:(_0x3711bc=_0x3b0010&&(_0x4610f9['boxSizingReliable']()||_0x2e26ec===_0xba3dc7['style'][_0x8d9e78]),'auto'===_0x2e26ec&&(_0x2e26ec=_0xba3dc7['offset'+_0x8d9e78[0x0]['toUpperCase']()+_0x8d9e78['slice'](0x1)]),_0x2e26ec=parseFloat(_0x2e26ec)||0x0,_0x2e26ec+_0x5ad74f(_0xba3dc7,_0x8d9e78,_0x262012||(_0x3b0010?'border':'content'),_0x3711bc,_0x35d527)+'px');

}function _0x262c18(_0x43f46d,_0x242c62,_0x4e6613,_0x223c35,_0x1b9646){
return new _0x262c18['prototype']['init'](_0x43f46d,_0x242c62,_0x4e6613,_0x223c35,_0x1b9646);

}function _0x3b063d(){
_0x330838&&(!0x1===_0x563cf7['hidden']&&_0x15a926['requestAnimationFrame']?_0x15a926['requestAnimationFrame'](_0x3b063d):_0x15a926['setTimeout'](_0x3b063d,_0x807a4e['fx']['interval']),_0x807a4e['fx']['tick']());

}function _0x4ff7f7(){
return _0x15a926['setTimeout'](function(){
_0x32ceba=void 0x0;

}),_0x32ceba=_0x807a4e['now']();

}function _0xe17905(_0x4df63c,_0x8d7c02){
var _0x5afee3,_0x5bea18=0x0,_0x56107e={
'height':_0x4df63c
};
for(_0x8d7c02=_0x8d7c02?0x1:0x0;
0x4>_0x5bea18;
_0x5bea18+=0x2-_0x8d7c02)_0x5afee3=_0x388e7d[_0x5bea18],_0x56107e['margin'+_0x5afee3]=_0x56107e['padding'+_0x5afee3]=_0x4df63c;
return _0x8d7c02&&(_0x56107e['opacity']=_0x56107e['width']=_0x4df63c),_0x56107e;

}function _0x59694f(_0xd59ee8,_0x288e02,_0x457901){
for(var _0x13fcb7,_0x432b18=(_0x2c9572['tweeners'][_0x288e02]||[])['concat'](_0x2c9572['tweeners']['*']),_0x3b8397=0x0,_0x53a805=_0x432b18['length'];
_0x3b8397<_0x53a805;
_0x3b8397++)if(_0x13fcb7=_0x432b18[_0x3b8397]['call'](_0x457901,_0x288e02,_0xd59ee8))return _0x13fcb7;

}function _0x2c9572(_0x22fcd6,_0xb397eb,_0x376d91){
var _0x45d66f,_0x1db529,_0x25b158=0x0,_0x3a3919=_0x2c9572['prefilters']['length'],_0x24303e=_0x807a4e['Deferred']()['always'](function(){
delete _0x5a0206['elem'];

}),_0x5a0206=function(){
if(_0x1db529)return!0x1;
for(var _0x356b2e=_0x32ceba||_0x4ff7f7(),_0x356b2e=Math['max'](0x0,_0x263de7['startTime']+_0x263de7['duration']-_0x356b2e),_0x253198=0x1-(_0x356b2e/_0x263de7['duration']||0x0),_0xc5b948=0x0,_0x341f1e=_0x263de7['tweens']['length'];
_0xc5b948<_0x341f1e;
_0xc5b948++)_0x263de7['tweens'][_0xc5b948]['run'](_0x253198);
return _0x24303e['notifyWith'](_0x22fcd6,[_0x263de7,_0x253198,_0x356b2e]),0x1>_0x253198&&_0x341f1e?_0x356b2e:(_0x341f1e||_0x24303e['notifyWith'](_0x22fcd6,[_0x263de7,0x1,0x0]),_0x24303e['resolveWith'](_0x22fcd6,[_0x263de7]),!0x1);

},_0x263de7=_0x24303e['promise']({
'elem':_0x22fcd6,'props':_0x807a4e['extend']({

},_0xb397eb),'opts':_0x807a4e['extend'](!0x0,{
'specialEasing':{

},'easing':_0x807a4e['easing']['_default']
},_0x376d91),'originalProperties':_0xb397eb,'originalOptions':_0x376d91,'startTime':_0x32ceba||_0x4ff7f7(),'duration':_0x376d91['duration'],'tweens':[],'createTween':function(_0x2cfafc,_0x29c513){
var _0x41f31e=_0x807a4e['Tween'](_0x22fcd6,_0x263de7['opts'],_0x2cfafc,_0x29c513,_0x263de7['opts']['specialEasing'][_0x2cfafc]||_0x263de7['opts']['easing']);
return _0x263de7['tweens']['push'](_0x41f31e),_0x41f31e;

},'stop':function(_0x501f8e){
var _0x1f4e42=0x0,_0x3f2280=_0x501f8e?_0x263de7['tweens']['length']:0x0;
if(_0x1db529)return this;
for(_0x1db529=!0x0;
_0x1f4e42<_0x3f2280;
_0x1f4e42++)_0x263de7['tweens'][_0x1f4e42]['run'](0x1);
return _0x501f8e?(_0x24303e['notifyWith'](_0x22fcd6,[_0x263de7,0x1,0x0]),_0x24303e['resolveWith'](_0x22fcd6,[_0x263de7,_0x501f8e])):_0x24303e['rejectWith'](_0x22fcd6,[_0x263de7,_0x501f8e]),this;

}
});
_0xb397eb=_0x263de7['props'],_0x376d91=_0x263de7['opts']['specialEasing'];
var _0x5af1de,_0xdec423,_0x12153c,_0x3643c2;
for(_0x45d66f in _0xb397eb)if(_0x5af1de=_0x807a4e['camelCase'](_0x45d66f),_0xdec423=_0x376d91[_0x5af1de],_0x12153c=_0xb397eb[_0x45d66f],Array['isArray'](_0x12153c)&&(_0xdec423=_0x12153c[0x1],_0x12153c=_0xb397eb[_0x45d66f]=_0x12153c[0x0]),_0x45d66f!==_0x5af1de&&(_0xb397eb[_0x5af1de]=_0x12153c,delete _0xb397eb[_0x45d66f]),_0x3643c2=_0x807a4e['cssHooks'][_0x5af1de],_0x3643c2&&'expand'in _0x3643c2){
for(_0x45d66f in(_0x12153c=_0x3643c2['expand'](_0x12153c),delete _0xb397eb[_0x5af1de],_0x12153c))_0x45d66f in _0xb397eb||(_0xb397eb[_0x45d66f]=_0x12153c[_0x45d66f],_0x376d91[_0x45d66f]=_0xdec423);

}else _0x376d91[_0x5af1de]=_0xdec423;
for(;
_0x25b158<_0x3a3919;
_0x25b158++)if(_0x45d66f=_0x2c9572['prefilters'][_0x25b158]['call'](_0x263de7,_0x22fcd6,_0xb397eb,_0x263de7['opts']))return _0x807a4e['isFunction'](_0x45d66f['stop'])&&(_0x807a4e['_queueHooks'](_0x263de7['elem'],_0x263de7['opts']['queue'])['stop']=_0x807a4e['proxy'](_0x45d66f['stop'],_0x45d66f)),_0x45d66f;
return _0x807a4e['map'](_0xb397eb,_0x59694f,_0x263de7),_0x807a4e['isFunction'](_0x263de7['opts']['start'])&&_0x263de7['opts']['start']['call'](_0x22fcd6,_0x263de7),_0x263de7['progress'](_0x263de7['opts']['progress'])['done'](_0x263de7['opts']['done'],_0x263de7['opts']['complete'])['fail'](_0x263de7['opts']['fail'])['always'](_0x263de7['opts']['always']),_0x807a4e['fx']['timer'](_0x807a4e['extend'](_0x5a0206,{
'elem':_0x22fcd6,'anim':_0x263de7,'queue':_0x263de7['opts']['queue']
})),_0x263de7;

}function _0x78d9a6(_0x1496cc){
return(_0x1496cc['match'](_0x4aefad)||[])['join']('\x20');

}function _0x576597(_0x4fa6d7){
return _0x4fa6d7['getAttribute']&&_0x4fa6d7['getAttribute']('class')||'';

}function _0x209709(_0x1d1087,_0x3c50f4,_0x3d4822,_0x3f46af){
var _0x4d0e9a;
if(Array['isArray'](_0x3c50f4))_0x807a4e['each'](_0x3c50f4,function(_0x1bd7d6,_0x10acf7){
_0x3d4822||_0xc98a51['test'](_0x1d1087)?_0x3f46af(_0x1d1087,_0x10acf7):_0x209709(_0x1d1087+'['+('object'==typeof _0x10acf7&&null!=_0x10acf7?_0x1bd7d6:'')+']',_0x10acf7,_0x3d4822,_0x3f46af);

});
else{
if(_0x3d4822||'object'!==_0x807a4e['type'](_0x3c50f4))_0x3f46af(_0x1d1087,_0x3c50f4);
else{
for(_0x4d0e9a in _0x3c50f4)_0x209709(_0x1d1087+'['+_0x4d0e9a+']',_0x3c50f4[_0x4d0e9a],_0x3d4822,_0x3f46af);

}
}
}function _0x34a0f3(_0x3cc37d){
return function(_0x267db5,_0x59879e){
'string'!=typeof _0x267db5&&(_0x59879e=_0x267db5,_0x267db5='*');
var _0x2635a3,_0x55fe41=0x0,_0x48328a=_0x267db5['toLowerCase']()['match'](_0x4aefad)||[];
if(_0x807a4e['isFunction'](_0x59879e)){
for(;
_0x2635a3=_0x48328a[_0x55fe41++];
)'+'===_0x2635a3[0x0]?(_0x2635a3=_0x2635a3['slice'](0x1)||'*',(_0x3cc37d[_0x2635a3]=_0x3cc37d[_0x2635a3]||[])['unshift'](_0x59879e)):(_0x3cc37d[_0x2635a3]=_0x3cc37d[_0x2635a3]||[])['push'](_0x59879e);

}
};

}function _0x1d0c62(_0x481e09,_0x2f4aca,_0x43ad83,_0x2169f9){
function _0x489d20(_0x2ca08b){
var _0x345893;
return _0x191ed1[_0x2ca08b]=!0x0,_0x807a4e['each'](_0x481e09[_0x2ca08b]||[],function(_0x1d9041,_0x341a51){
var _0x47ca83=_0x341a51(_0x2f4aca,_0x43ad83,_0x2169f9);
return'string'!=typeof _0x47ca83||_0x5dfc29||_0x191ed1[_0x47ca83]?_0x5dfc29?!(_0x345893=_0x47ca83):void 0x0:(_0x2f4aca['dataTypes']['unshift'](_0x47ca83),_0x489d20(_0x47ca83),!0x1);

}),_0x345893;

}var _0x191ed1={

},_0x5dfc29=_0x481e09===_0x1c6bcd;
return _0x489d20(_0x2f4aca['dataTypes'][0x0])||!_0x191ed1['*']&&_0x489d20('*');

}function _0x105ea4(_0xfe6f93,_0x443216){
var _0x17a4dc,_0x5437e1,_0x3e47cd=_0x807a4e['ajaxSettings']['flatOptions']||{

};
for(_0x17a4dc in _0x443216)void 0x0!==_0x443216[_0x17a4dc]&&((_0x3e47cd[_0x17a4dc]?_0xfe6f93:_0x5437e1||(_0x5437e1={

}))[_0x17a4dc]=_0x443216[_0x17a4dc]);
return _0x5437e1&&_0x807a4e['extend'](!0x0,_0xfe6f93,_0x5437e1),_0xfe6f93;

}var _0x2cc9e6=[],_0x563cf7=_0x15a926['document'],_0x14ec44=Object['getPrototypeOf'],_0x4afe01=_0x2cc9e6['slice'],_0x11db55=_0x2cc9e6['concat'],_0x7c7d55=_0x2cc9e6['push'],_0x42b796=_0x2cc9e6['indexOf'],_0x4deb13={

},_0x6ee8fd=_0x4deb13['toString'],_0x514d9c=_0x4deb13['hasOwnProperty'],_0x5eb5c5=_0x514d9c['toString'],_0x4a181d=_0x5eb5c5['call'](Object),_0x4610f9={

},_0x807a4e=function(_0x3cf927,_0x377571){
return new _0x807a4e['fn']['init'](_0x3cf927,_0x377571);

},_0x16a75d=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x3920c5=/^-ms-/,_0x564a06=/-([a-z])/g,_0x25fb74=function(_0x2e5246,_0xb67020){
return _0xb67020['toUpperCase']();

};
_0x807a4e['fn']=_0x807a4e['prototype']={
'jquery':'3.2.1','constructor':_0x807a4e,'length':0x0,'toArray':function(){
return _0x4afe01['call'](this);

},'get':function(_0x9e83f9){
return null==_0x9e83f9?_0x4afe01['call'](this):0x0>_0x9e83f9?this[_0x9e83f9+this['length']]:this[_0x9e83f9];

},'pushStack':function(_0x2ec178){
return _0x2ec178=_0x807a4e['merge'](this['constructor'](),_0x2ec178),(_0x2ec178['prevObject']=this,_0x2ec178);

},'each':function(_0x36c54a){
return _0x807a4e['each'](this,_0x36c54a);

},'map':function(_0x2fb41b){
return this['pushStack'](_0x807a4e['map'](this,function(_0x4eb73d,_0x5d6044){
return _0x2fb41b['call'](_0x4eb73d,_0x5d6044,_0x4eb73d);

}));

},'slice':function(){
return this['pushStack'](_0x4afe01['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x6fc90d){
var _0x5416f1=this['length'];
return _0x6fc90d=+_0x6fc90d+(0x0>_0x6fc90d?_0x5416f1:0x0),this['pushStack'](0x0<=_0x6fc90d&&_0x6fc90d<_0x5416f1?[this[_0x6fc90d]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x7c7d55,'sort':_0x2cc9e6['sort'],'splice':_0x2cc9e6['splice']
},_0x807a4e['extend']=_0x807a4e['fn']['extend']=function(){
var _0x336eff,_0x2bc8d0,_0x509496,_0x49e377,_0xe3427,_0x3f0047,_0x1cf5cb=arguments[0x0]||{

},_0x59b187=0x1,_0x796f26=arguments['length'],_0x2c38e5=!0x1;
'boolean'==typeof _0x1cf5cb&&(_0x2c38e5=_0x1cf5cb,_0x1cf5cb=arguments[_0x59b187]||{

},_0x59b187++),'object'==typeof _0x1cf5cb||_0x807a4e['isFunction'](_0x1cf5cb)||(_0x1cf5cb={

});
for(_0x59b187===_0x796f26&&(_0x1cf5cb=this,_0x59b187--);
_0x59b187<_0x796f26;
_0x59b187++)if(null!=(_0x336eff=arguments[_0x59b187])){
for(_0x2bc8d0 in _0x336eff)_0x509496=_0x1cf5cb[_0x2bc8d0],_0x49e377=_0x336eff[_0x2bc8d0],_0x1cf5cb!==_0x49e377&&(_0x2c38e5&&_0x49e377&&(_0x807a4e['isPlainObject'](_0x49e377)||(_0xe3427=Array['isArray'](_0x49e377)))?(_0xe3427?(_0xe3427=!0x1,_0x3f0047=_0x509496&&Array['isArray'](_0x509496)?_0x509496:[]):_0x3f0047=_0x509496&&_0x807a4e['isPlainObject'](_0x509496)?_0x509496:{

},_0x1cf5cb[_0x2bc8d0]=_0x807a4e['extend'](_0x2c38e5,_0x3f0047,_0x49e377)):void 0x0!==_0x49e377&&(_0x1cf5cb[_0x2bc8d0]=_0x49e377));

}return _0x1cf5cb;

},_0x807a4e['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x36a17b){
throw Error(_0x36a17b);

},'noop':function(){

},'isFunction':function(_0x22fc44){
return'function'===_0x807a4e['type'](_0x22fc44);

},'isWindow':function(_0x44e790){
return null!=_0x44e790&&_0x44e790===_0x44e790['window'];

},'isNumeric':function(_0x3c8f48){
var _0x3ea387=_0x807a4e['type'](_0x3c8f48);
return('number'===_0x3ea387||'string'===_0x3ea387)&&!isNaN(_0x3c8f48-parseFloat(_0x3c8f48));

},'isPlainObject':function(_0x223e6c){
var _0x4f88c3,_0x2cf7ca;
return!(!_0x223e6c||'[object\x20Object]'!==_0x6ee8fd['call'](_0x223e6c))&&(!(_0x4f88c3=_0x14ec44(_0x223e6c))||(_0x2cf7ca=_0x514d9c['call'](_0x4f88c3,'constructor')&&_0x4f88c3['constructor'],'function'==typeof _0x2cf7ca&&_0x5eb5c5['call'](_0x2cf7ca)===_0x4a181d));

},'isEmptyObject':function(_0x14e974){
for(var _0x4fc2e1 in _0x14e974)return!0x1;
return!0x0;

},'type':function(_0x195717){
return null==_0x195717?_0x195717+'':'object'==typeof _0x195717||'function'==typeof _0x195717?_0x4deb13[_0x6ee8fd['call'](_0x195717)]||'object':typeof _0x195717;

},'globalEval':function(_0x3c7383){
_0x2314c1(_0x3c7383);

},'camelCase':function(_0x58c380){
return _0x58c380['replace'](_0x3920c5,'ms-')['replace'](_0x564a06,_0x25fb74);

},'each':function(_0x15d11b,_0x5c396e){
var _0x66b4f,_0x510f0d=0x0;
if(_0x14931e(_0x15d11b)){
for(_0x66b4f=_0x15d11b['length'];
_0x510f0d<_0x66b4f&&!0x1!==_0x5c396e['call'](_0x15d11b[_0x510f0d],_0x510f0d,_0x15d11b[_0x510f0d]);
_0x510f0d++);

}else{
for(_0x510f0d in _0x15d11b)if(!0x1===_0x5c396e['call'](_0x15d11b[_0x510f0d],_0x510f0d,_0x15d11b[_0x510f0d]))break;

}return _0x15d11b;

},'trim':function(_0x28bfe1){
return null==_0x28bfe1?'':(_0x28bfe1+'')['replace'](_0x16a75d,'');

},'makeArray':function(_0x2824d0,_0x54101c){
var _0x1fe332=_0x54101c||[];
return null!=_0x2824d0&&(_0x14931e(Object(_0x2824d0))?_0x807a4e['merge'](_0x1fe332,'string'==typeof _0x2824d0?[_0x2824d0]:_0x2824d0):_0x7c7d55['call'](_0x1fe332,_0x2824d0)),_0x1fe332;

},'inArray':function(_0x4d87f7,_0x306567,_0x17197f){
return null==_0x306567?-0x1:_0x42b796['call'](_0x306567,_0x4d87f7,_0x17197f);

},'merge':function(_0xf33440,_0x311bb2){
for(var _0x14eaa1=+_0x311bb2['length'],_0x545aa7=0x0,_0x549293=_0xf33440['length'];
_0x545aa7<_0x14eaa1;
_0x545aa7++)_0xf33440[_0x549293++]=_0x311bb2[_0x545aa7];
return _0xf33440['length']=_0x549293,_0xf33440;

},'grep':function(_0x3c5466,_0x3f83e2,_0x2c885a){
for(var _0xdcc6e3=[],_0x4b53a3=0x0,_0x341db1=_0x3c5466['length'],_0x14f7d7=!_0x2c885a;
_0x4b53a3<_0x341db1;
_0x4b53a3++)_0x2c885a=!_0x3f83e2(_0x3c5466[_0x4b53a3],_0x4b53a3),_0x2c885a!==_0x14f7d7&&_0xdcc6e3['push'](_0x3c5466[_0x4b53a3]);
return _0xdcc6e3;

},'map':function(_0x8b4528,_0x307789,_0x101a32){
var _0x1b702d,_0x1940ec,_0x97eeae=0x0,_0x23a9c9=[];
if(_0x14931e(_0x8b4528)){
for(_0x1b702d=_0x8b4528['length'];
_0x97eeae<_0x1b702d;
_0x97eeae++)_0x1940ec=_0x307789(_0x8b4528[_0x97eeae],_0x97eeae,_0x101a32),null!=_0x1940ec&&_0x23a9c9['push'](_0x1940ec);

}else{
for(_0x97eeae in _0x8b4528)_0x1940ec=_0x307789(_0x8b4528[_0x97eeae],_0x97eeae,_0x101a32),null!=_0x1940ec&&_0x23a9c9['push'](_0x1940ec);

}return _0x11db55['apply']([],_0x23a9c9);

},'guid':0x1,'proxy':function(_0x21f536,_0x5d4583){
var _0x44d382,_0x1949fe,_0x375069;
if('string'==typeof _0x5d4583&&(_0x44d382=_0x21f536[_0x5d4583],_0x5d4583=_0x21f536,_0x21f536=_0x44d382),_0x807a4e['isFunction'](_0x21f536))return _0x1949fe=_0x4afe01['call'](arguments,0x2),_0x375069=function(){
return _0x21f536['apply'](_0x5d4583||this,_0x1949fe['concat'](_0x4afe01['call'](arguments)));

},_0x375069['guid']=_0x21f536['guid']=_0x21f536['guid']||_0x807a4e['guid']++,_0x375069;

},'now':Date['now'],'support':_0x4610f9
}),'function'==typeof Symbol&&(_0x807a4e['fn'][Symbol['iterator']]=_0x2cc9e6[Symbol['iterator']]),_0x807a4e['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0xf41ccc,_0x761166){
_0x4deb13['[object\x20'+_0x761166+']']=_0x761166['toLowerCase']();

});
var _0x31a848,_0x50c98b=_0x15a926,_0x3cac5c=function(_0x42c375,_0x4a7286,_0x4123ad,_0x1d80d2){
var _0x325c3d,_0x3c7e78,_0xcc3de4,_0x253c44,_0x323139,_0x33cb3a=_0x4a7286&&_0x4a7286['ownerDocument'],_0x2ea718=_0x4a7286?_0x4a7286['nodeType']:0x9;
if(_0x4123ad=_0x4123ad||[],'string'!=typeof _0x42c375||!_0x42c375||0x1!==_0x2ea718&&0x9!==_0x2ea718&&0xb!==_0x2ea718)return _0x4123ad;
if(!_0x1d80d2&&((_0x4a7286?_0x4a7286['ownerDocument']||_0x4a7286:_0x573e35)!==_0x1e61f3&&_0x1ebf17(_0x4a7286),_0x4a7286=_0x4a7286||_0x1e61f3,_0x5b8a08)){
if(0xb!==_0x2ea718&&(_0x253c44=_0x57db50['exec'](_0x42c375))){
if(_0x325c3d=_0x253c44[0x1]){
if(0x9===_0x2ea718){
if(!(_0x3c7e78=_0x4a7286['getElementById'](_0x325c3d)))return _0x4123ad;
if(_0x3c7e78['id']===_0x325c3d)return _0x4123ad['push'](_0x3c7e78),_0x4123ad;

}else{
if(_0x33cb3a&&(_0x3c7e78=_0x33cb3a['getElementById'](_0x325c3d))&&_0x17bc5f(_0x4a7286,_0x3c7e78)&&_0x3c7e78['id']===_0x325c3d)return _0x4123ad['push'](_0x3c7e78),_0x4123ad;

}
}else{
if(_0x253c44[0x2])return _0x3cd464['apply'](_0x4123ad,_0x4a7286['getElementsByTagName'](_0x42c375)),_0x4123ad;
if((_0x325c3d=_0x253c44[0x3])&&_0x1c50dc['getElementsByClassName']&&_0x4a7286['getElementsByClassName'])return _0x3cd464['apply'](_0x4123ad,_0x4a7286['getElementsByClassName'](_0x325c3d)),_0x4123ad;

}
}if(_0x1c50dc['qsa']&&!_0x570f09[_0x42c375+'\x20']&&(!_0x3350a6||!_0x3350a6['test'](_0x42c375))){
if(0x1!==_0x2ea718)_0x33cb3a=_0x4a7286,_0x323139=_0x42c375;
else{
if('object'!==_0x4a7286['nodeName']['toLowerCase']()){
(_0xcc3de4=_0x4a7286['getAttribute']('id'))?_0xcc3de4=_0xcc3de4['replace'](_0x2a309c,_0x1a2417):_0x4a7286['setAttribute']('id',_0xcc3de4=_0x4de270),_0x3c7e78=_0x3022d1(_0x42c375);
for(_0x325c3d=_0x3c7e78['length'];
_0x325c3d--;
)_0x3c7e78[_0x325c3d]='#'+_0xcc3de4+'\x20'+_0x2fb493(_0x3c7e78[_0x325c3d]);
_0x323139=_0x3c7e78['join'](','),_0x33cb3a=_0xb23909['test'](_0x42c375)&&_0x1046f4(_0x4a7286['parentNode'])||_0x4a7286;

}
}if(_0x323139)try{
return _0x3cd464['apply'](_0x4123ad,_0x33cb3a['querySelectorAll'](_0x323139)),_0x4123ad;

}catch(_0x2cb34f){

}finally{
_0xcc3de4===_0x4de270&&_0x4a7286['removeAttribute']('id');

}
}
}return _0x106af6(_0x42c375['replace'](_0x4b29c1,'$1'),_0x4a7286,_0x4123ad,_0x1d80d2);

},_0x5480c6=function(){
function _0x452fee(_0x225552,_0x3df4a9){
return _0x1c1471['push'](_0x225552+'\x20')>_0x411f9b['cacheLength']&&delete _0x452fee[_0x1c1471['shift']()],_0x452fee[_0x225552+'\x20']=_0x3df4a9;

}var _0x1c1471=[];
return _0x452fee;

},_0x11441b=function(_0x5f56ed){
return _0x5f56ed[_0x4de270]=!0x0,_0x5f56ed;

},_0x2153cc=function(_0x14eb5e){
var _0x37fbbf=_0x1e61f3['createElement']('fieldset');
try{
return!!_0x14eb5e(_0x37fbbf);

}catch(_0x4aaa06){
return!0x1;

}finally{
_0x37fbbf['parentNode']&&_0x37fbbf['parentNode']['removeChild'](_0x37fbbf);

}
},_0x48089b=function(_0x310d2d,_0x1d6e51){
for(var _0xd5de9f=_0x310d2d['split']('|'),_0x4be049=_0xd5de9f['length'];
_0x4be049--;
)_0x411f9b['attrHandle'][_0xd5de9f[_0x4be049]]=_0x1d6e51;

},_0x290b62=function(_0x184427,_0xaa2515){
var _0x6cb27c=_0xaa2515&&_0x184427,_0x96cdf0=_0x6cb27c&&0x1===_0x184427['nodeType']&&0x1===_0xaa2515['nodeType']&&_0x184427['sourceIndex']-_0xaa2515['sourceIndex'];
if(_0x96cdf0)return _0x96cdf0;
if(_0x6cb27c){
for(;
_0x6cb27c=_0x6cb27c['nextSibling'];
)if(_0x6cb27c===_0xaa2515)return-0x1;

}return _0x184427?0x1:-0x1;

},_0x3185b1=function(_0xc90468){
return function(_0x5827bb){
return'input'===_0x5827bb['nodeName']['toLowerCase']()&&_0x5827bb['type']===_0xc90468;

};

},_0x4f0bf2=function(_0x30f592){
return function(_0x22dd61){
var _0x15f775=_0x22dd61['nodeName']['toLowerCase']();
return('input'===_0x15f775||'button'===_0x15f775)&&_0x22dd61['type']===_0x30f592;

};

},_0x55a5f4=function(_0x59d5f3){
return function(_0x1006b4){
return'form'in _0x1006b4?_0x1006b4['parentNode']&&!0x1===_0x1006b4['disabled']?'label'in _0x1006b4?'label'in _0x1006b4['parentNode']?_0x1006b4['parentNode']['disabled']===_0x59d5f3:_0x1006b4['disabled']===_0x59d5f3:_0x1006b4['isDisabled']===_0x59d5f3||_0x1006b4['isDisabled']!==!_0x59d5f3&&_0x2da357(_0x1006b4)===_0x59d5f3:_0x1006b4['disabled']===_0x59d5f3:'label'in _0x1006b4&&_0x1006b4['disabled']===_0x59d5f3;

};

},_0x42ca87=function(_0x5eb7f2){
return _0x11441b(function(_0x2d7b71){
return _0x2d7b71=+_0x2d7b71,_0x11441b(function(_0x3dae7a,_0x46683b){
for(var _0x508e2e,_0x7c3159=_0x5eb7f2([],_0x3dae7a['length'],_0x2d7b71),_0x46771f=_0x7c3159['length'];
_0x46771f--;
)_0x3dae7a[_0x508e2e=_0x7c3159[_0x46771f]]&&(_0x3dae7a[_0x508e2e]=!(_0x46683b[_0x508e2e]=_0x3dae7a[_0x508e2e]));

});

});

},_0x1046f4=function(_0x48a840){
return _0x48a840&&'undefined'!=typeof _0x48a840['getElementsByTagName']&&_0x48a840;

},_0x5eb700=function(){

},_0x2fb493=function(_0x209f25){
for(var _0x175728=0x0,_0x3735a2=_0x209f25['length'],_0x15038a='';
_0x175728<_0x3735a2;
_0x175728++)_0x15038a+=_0x209f25[_0x175728]['value'];
return _0x15038a;

},_0x2184c9=function(_0x53147b,_0x6d26e,_0x33963f){
var _0x56e3c8=_0x6d26e['dir'],_0x478132=_0x6d26e['next'],_0x424a6a=_0x478132||_0x56e3c8,_0xcab4a8=_0x33963f&&'parentNode'===_0x424a6a,_0x204ee5=_0x1958d8++;
return _0x6d26e['first']?function(_0x220e1d,_0x5042e3,_0x17bf7f){
for(;
_0x220e1d=_0x220e1d[_0x56e3c8];
)if(0x1===_0x220e1d['nodeType']||_0xcab4a8)return _0x53147b(_0x220e1d,_0x5042e3,_0x17bf7f);
return!0x1;

}:function(_0x583ac0,_0x168521,_0x485478){
var _0xb8b3fe,_0x53d63c,_0x3c726e,_0x115a6e=[_0x2bfce5,_0x204ee5];
if(_0x485478)for(;
_0x583ac0=_0x583ac0[_0x56e3c8];
){
if((0x1===_0x583ac0['nodeType']||_0xcab4a8)&&_0x53147b(_0x583ac0,_0x168521,_0x485478))return!0x0;

}else{
for(;
_0x583ac0=_0x583ac0[_0x56e3c8];
)if(0x1===_0x583ac0['nodeType']||_0xcab4a8){
if(_0x3c726e=_0x583ac0[_0x4de270]||(_0x583ac0[_0x4de270]={

}),_0x53d63c=_0x3c726e[_0x583ac0['uniqueID']]||(_0x3c726e[_0x583ac0['uniqueID']]={

}),_0x478132&&_0x478132===_0x583ac0['nodeName']['toLowerCase']())_0x583ac0=_0x583ac0[_0x56e3c8]||_0x583ac0;
else{
if((_0xb8b3fe=_0x53d63c[_0x424a6a])&&_0xb8b3fe[0x0]===_0x2bfce5&&_0xb8b3fe[0x1]===_0x204ee5)return _0x115a6e[0x2]=_0xb8b3fe[0x2];
if(_0x53d63c[_0x424a6a]=_0x115a6e,_0x115a6e[0x2]=_0x53147b(_0x583ac0,_0x168521,_0x485478))return!0x0;

}
}
}return!0x1;

};

},_0x42278b=function(_0x5807f4){
return 0x1<_0x5807f4['length']?function(_0xcc5f6f,_0x19b92a,_0x5aabf6){
for(var _0x4d9c5e=_0x5807f4['length'];
_0x4d9c5e--;
)if(!_0x5807f4[_0x4d9c5e](_0xcc5f6f,_0x19b92a,_0x5aabf6))return!0x1;
return!0x0;

}:_0x5807f4[0x0];

},_0x448754=function(_0x797a1d,_0x9a57f8,_0x2b60c4,_0x274a38,_0x536613){
for(var _0x543242,_0x4984a0=[],_0x15b81a=0x0,_0x17e1a3=_0x797a1d['length'],_0x280c1e=null!=_0x9a57f8;
_0x15b81a<_0x17e1a3;
_0x15b81a++)(_0x543242=_0x797a1d[_0x15b81a])&&(_0x2b60c4&&!_0x2b60c4(_0x543242,_0x274a38,_0x536613)||(_0x4984a0['push'](_0x543242),_0x280c1e&&_0x9a57f8['push'](_0x15b81a)));
return _0x4984a0;

},_0x89b83c=function(_0x35c8b8,_0x435ca2,_0x51dc15,_0xf9ac95,_0x51d72f,_0x553bc0){
return _0xf9ac95&&!_0xf9ac95[_0x4de270]&&(_0xf9ac95=_0x89b83c(_0xf9ac95)),_0x51d72f&&!_0x51d72f[_0x4de270]&&(_0x51d72f=_0x89b83c(_0x51d72f,_0x553bc0)),_0x11441b(function(_0xb67adc,_0x51f0bb,_0x5998bd,_0x4a1c90){
var _0x53eb2a,_0x3f46d3,_0x5ce90d=[],_0x2fdd42=[],_0x38f649=_0x51f0bb['length'],_0xb7aae6;
if(!(_0xb7aae6=_0xb67adc)){
_0xb7aae6=_0x435ca2||'*';
for(var _0x3956de=_0x5998bd['nodeType']?[_0x5998bd]:_0x5998bd,_0x113b05=[],_0x29a5bb=0x0,_0x3c9730=_0x3956de['length'];
_0x29a5bb<_0x3c9730;
_0x29a5bb++)_0x3cac5c(_0xb7aae6,_0x3956de[_0x29a5bb],_0x113b05);
_0xb7aae6=_0x113b05;

}_0xb7aae6=!_0x35c8b8||!_0xb67adc&&_0x435ca2?_0xb7aae6:_0x448754(_0xb7aae6,_0x5ce90d,_0x35c8b8,_0x5998bd,_0x4a1c90),_0x3956de=_0x51dc15?_0x51d72f||(_0xb67adc?_0x35c8b8:_0x38f649||_0xf9ac95)?[]:_0x51f0bb:_0xb7aae6;
if(_0x51dc15&&_0x51dc15(_0xb7aae6,_0x3956de,_0x5998bd,_0x4a1c90),_0xf9ac95){
_0x53eb2a=_0x448754(_0x3956de,_0x2fdd42),_0xf9ac95(_0x53eb2a,[],_0x5998bd,_0x4a1c90);
for(_0x5998bd=_0x53eb2a['length'];
_0x5998bd--;
)(_0x3f46d3=_0x53eb2a[_0x5998bd])&&(_0x3956de[_0x2fdd42[_0x5998bd]]=!(_0xb7aae6[_0x2fdd42[_0x5998bd]]=_0x3f46d3));

}if(_0xb67adc){
if(_0x51d72f||_0x35c8b8){
if(_0x51d72f){
_0x53eb2a=[];
for(_0x5998bd=_0x3956de['length'];
_0x5998bd--;
)(_0x3f46d3=_0x3956de[_0x5998bd])&&_0x53eb2a['push'](_0xb7aae6[_0x5998bd]=_0x3f46d3);
_0x51d72f(null,_0x3956de=[],_0x53eb2a,_0x4a1c90);

}for(_0x5998bd=_0x3956de['length'];
_0x5998bd--;
)(_0x3f46d3=_0x3956de[_0x5998bd])&&-0x1<(_0x53eb2a=_0x51d72f?_0x4838a5(_0xb67adc,_0x3f46d3):_0x5ce90d[_0x5998bd])&&(_0xb67adc[_0x53eb2a]=!(_0x51f0bb[_0x53eb2a]=_0x3f46d3));

}
}else _0x3956de=_0x448754(_0x3956de===_0x51f0bb?_0x3956de['splice'](_0x38f649,_0x3956de['length']):_0x3956de),_0x51d72f?_0x51d72f(null,_0x51f0bb,_0x3956de,_0x4a1c90):_0x3cd464['apply'](_0x51f0bb,_0x3956de);

});

},_0x9e8735=function(_0x477af6){
var _0x452c07,_0x3b2f4e,_0x351ab9,_0x5f0fc4=_0x477af6['length'],_0x3883d1=_0x411f9b['relative'][_0x477af6[0x0]['type']];
_0x3b2f4e=_0x3883d1||_0x411f9b['relative']['\x20'];
for(var _0xa3d2d9=_0x3883d1?0x1:0x0,_0x27ffe9=_0x2184c9(function(_0x965c5d){
return _0x965c5d===_0x452c07;

},_0x3b2f4e,!0x0),_0x28e352=_0x2184c9(function(_0x492d2a){
return-0x1<_0x4838a5(_0x452c07,_0x492d2a);

},_0x3b2f4e,!0x0),_0x21e53b=[function(_0x21f7fe,_0x49e8ff,_0x2d305d){
return _0x21f7fe=!_0x3883d1&&(_0x2d305d||_0x49e8ff!==_0x327841)||((_0x452c07=_0x49e8ff)['nodeType']?_0x27ffe9(_0x21f7fe,_0x49e8ff,_0x2d305d):_0x28e352(_0x21f7fe,_0x49e8ff,_0x2d305d)),(_0x452c07=null,_0x21f7fe);

}];
_0xa3d2d9<_0x5f0fc4;
_0xa3d2d9++)if(_0x3b2f4e=_0x411f9b['relative'][_0x477af6[_0xa3d2d9]['type']])_0x21e53b=[_0x2184c9(_0x42278b(_0x21e53b),_0x3b2f4e)];
else{
if(_0x3b2f4e=_0x411f9b['filter'][_0x477af6[_0xa3d2d9]['type']]['apply'](null,_0x477af6[_0xa3d2d9]['matches']),_0x3b2f4e[_0x4de270]){
for(_0x351ab9=++_0xa3d2d9;
_0x351ab9<_0x5f0fc4&&!_0x411f9b['relative'][_0x477af6[_0x351ab9]['type']];
_0x351ab9++);
return _0x89b83c(0x1<_0xa3d2d9&&_0x42278b(_0x21e53b),0x1<_0xa3d2d9&&_0x2fb493(_0x477af6['slice'](0x0,_0xa3d2d9-0x1)['concat']({
'value':'\x20'===_0x477af6[_0xa3d2d9-0x2]['type']?'*':''
}))['replace'](_0x4b29c1,'$1'),_0x3b2f4e,_0xa3d2d9<_0x351ab9&&_0x9e8735(_0x477af6['slice'](_0xa3d2d9,_0x351ab9)),_0x351ab9<_0x5f0fc4&&_0x9e8735(_0x477af6=_0x477af6['slice'](_0x351ab9)),_0x351ab9<_0x5f0fc4&&_0x2fb493(_0x477af6));

}_0x21e53b['push'](_0x3b2f4e);

}return _0x42278b(_0x21e53b);

},_0x19d593,_0x1c50dc,_0x411f9b,_0x186f84,_0x1dbad5,_0x3022d1,_0x5f3dac,_0x106af6,_0x327841,_0x302150,_0x3eb655,_0x1ebf17,_0x1e61f3,_0x332a85,_0x5b8a08,_0x3350a6,_0x1ad3b2,_0x1841f7,_0x17bc5f,_0x4de270='sizzle'+0x1*new Date(),_0x573e35=_0x50c98b['document'],_0x2bfce5=0x0,_0x1958d8=0x0,_0x299df5=_0x5480c6(),_0x847ddd=_0x5480c6(),_0x570f09=_0x5480c6(),_0xb4b425=function(_0x1581bc,_0x16f78d){
return _0x1581bc===_0x16f78d&&(_0x3eb655=!0x0),0x0;

},_0x3769d2={

}['hasOwnProperty'],_0x44961e=[],_0x146f5d=_0x44961e['pop'],_0x10a79e=_0x44961e['push'],_0x3cd464=_0x44961e['push'],_0x314b30=_0x44961e['slice'],_0x4838a5=function(_0x3fc83e,_0x521e03){
for(var _0x537efe=0x0,_0x2d2a1b=_0x3fc83e['length'];
_0x537efe<_0x2d2a1b;
_0x537efe++)if(_0x3fc83e[_0x537efe]===_0x521e03)return _0x537efe;
return-0x1;

},_0x109973=/[\x20\t\r\n\f]+/g,_0x4b29c1=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x2d4846=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x35b64e=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x5c5745=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x172eb9=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x357cfe=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x39d427={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x381732=/^(?:input|select|textarea|button)$/i,_0x1ec98d=/^h\d$/i,_0x2aad78=/^[^{
]+\{
\s*\[native \w/,_0x57db50=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0xb23909=/[+~]/,_0x21fa46=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x47976c=function(_0x4b75e4,_0x64fe8a,_0x3eece9){
return _0x4b75e4='0x'+_0x64fe8a-0x10000,_0x4b75e4!==_0x4b75e4||_0x3eece9?_0x64fe8a:0x0>_0x4b75e4?String['fromCharCode'](_0x4b75e4+0x10000):String['fromCharCode'](_0x4b75e4>>0xa|0xd800,0x3ff&_0x4b75e4|0xdc00);

},_0x2a309c=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x1a2417=function(_0x55b471,_0x372297){
return _0x372297?'\x00'===_0x55b471?'�':_0x55b471['slice'](0x0,-0x1)+'\x5c'+_0x55b471['charCodeAt'](_0x55b471['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x55b471;

},_0x5f77b9=function(){
_0x1ebf17();

},_0x2da357=_0x2184c9(function(_0x3256d8){
return!0x0===_0x3256d8['disabled']&&('form'in _0x3256d8||'label'in _0x3256d8);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x3cd464['apply'](_0x44961e=_0x314b30['call'](_0x573e35['childNodes']),_0x573e35['childNodes']),_0x44961e[_0x573e35['childNodes']['length']]['nodeType'];

}catch(_0x585af4){
_0x3cd464={
'apply':_0x44961e['length']?function(_0x550b1e,_0x563a32){
_0x10a79e['apply'](_0x550b1e,_0x314b30['call'](_0x563a32));

}:function(_0x4afdf1,_0x48223b){
for(var _0x4c092f=_0x4afdf1['length'],_0x53bada=0x0;
_0x4afdf1[_0x4c092f++]=_0x48223b[_0x53bada++];
);
_0x4afdf1['length']=_0x4c092f-0x1;

}
};

}_0x1c50dc=_0x3cac5c['support']={

},_0x1dbad5=_0x3cac5c['isXML']=function(_0x2e51a7){
return _0x2e51a7=_0x2e51a7&&(_0x2e51a7['ownerDocument']||_0x2e51a7)['documentElement'],!!_0x2e51a7&&'HTML'!==_0x2e51a7['nodeName'];

},_0x1ebf17=_0x3cac5c['setDocument']=function(_0x505b68){
var _0x5d7ce8,_0x1e1521;
return _0x505b68=_0x505b68?_0x505b68['ownerDocument']||_0x505b68:_0x573e35,_0x505b68!==_0x1e61f3&&0x9===_0x505b68['nodeType']&&_0x505b68['documentElement']?(_0x1e61f3=_0x505b68,_0x332a85=_0x1e61f3['documentElement'],_0x5b8a08=!_0x1dbad5(_0x1e61f3),_0x573e35!==_0x1e61f3&&(_0x1e1521=_0x1e61f3['defaultView'])&&_0x1e1521['top']!==_0x1e1521&&(_0x1e1521['addEventListener']?_0x1e1521['addEventListener']('unload',_0x5f77b9,!0x1):_0x1e1521['attachEvent']&&_0x1e1521['attachEvent']('onunload',_0x5f77b9)),_0x1c50dc['attributes']=_0x2153cc(function(_0x2abf14){
return _0x2abf14['className']='i',!_0x2abf14['getAttribute']('className');

}),_0x1c50dc['getElementsByTagName']=_0x2153cc(function(_0x18c2fa){
return _0x18c2fa['appendChild'](_0x1e61f3['createComment']('')),!_0x18c2fa['getElementsByTagName']('*')['length'];

}),_0x1c50dc['getElementsByClassName']=_0x2aad78['test'](_0x1e61f3['getElementsByClassName']),_0x1c50dc['getById']=_0x2153cc(function(_0x29cc30){
return _0x332a85['appendChild'](_0x29cc30)['id']=_0x4de270,!_0x1e61f3['getElementsByName']||!_0x1e61f3['getElementsByName'](_0x4de270)['length'];

}),_0x1c50dc['getById']?(_0x411f9b['filter']['ID']=function(_0x403cd3){
var _0x5adc46=_0x403cd3['replace'](_0x21fa46,_0x47976c);
return function(_0xa07027){
return _0xa07027['getAttribute']('id')===_0x5adc46;

};

},_0x411f9b['find']['ID']=function(_0x5624ac,_0x67d8c2){
if('undefined'!=typeof _0x67d8c2['getElementById']&&_0x5b8a08){
var _0xb4890d=_0x67d8c2['getElementById'](_0x5624ac);
return _0xb4890d?[_0xb4890d]:[];

}
}):(_0x411f9b['filter']['ID']=function(_0x2c673c){
var _0x15eb14=_0x2c673c['replace'](_0x21fa46,_0x47976c);
return function(_0x5de55a){
return(_0x5de55a='undefined'!=typeof _0x5de55a['getAttributeNode']&&_0x5de55a['getAttributeNode']('id'))&&_0x5de55a['value']===_0x15eb14;

};

},_0x411f9b['find']['ID']=function(_0x45934d,_0x4d2f52){
if('undefined'!=typeof _0x4d2f52['getElementById']&&_0x5b8a08){
var _0x2dcc03,_0x1bed0b,_0x6c35bd,_0x2dd196=_0x4d2f52['getElementById'](_0x45934d);
if(_0x2dd196){
if(_0x2dcc03=_0x2dd196['getAttributeNode']('id'),_0x2dcc03&&_0x2dcc03['value']===_0x45934d)return[_0x2dd196];
_0x6c35bd=_0x4d2f52['getElementsByName'](_0x45934d);
for(_0x1bed0b=0x0;
_0x2dd196=_0x6c35bd[_0x1bed0b++];
)if(_0x2dcc03=_0x2dd196['getAttributeNode']('id'),_0x2dcc03&&_0x2dcc03['value']===_0x45934d)return[_0x2dd196];

}return[];

}
}),_0x411f9b['find']['TAG']=_0x1c50dc['getElementsByTagName']?function(_0x473cea,_0x13a0ba){
return'undefined'!=typeof _0x13a0ba['getElementsByTagName']?_0x13a0ba['getElementsByTagName'](_0x473cea):_0x1c50dc['qsa']?_0x13a0ba['querySelectorAll'](_0x473cea):void 0x0;

}:function(_0x591809,_0x1116a0){
var _0x6149e4,_0x19d1b2=[],_0x2c3588=0x0,_0x3b1006=_0x1116a0['getElementsByTagName'](_0x591809);
if('*'===_0x591809){
for(;
_0x6149e4=_0x3b1006[_0x2c3588++];
)0x1===_0x6149e4['nodeType']&&_0x19d1b2['push'](_0x6149e4);
return _0x19d1b2;

}return _0x3b1006;

},_0x411f9b['find']['CLASS']=_0x1c50dc['getElementsByClassName']&&function(_0x1754de,_0x3a7a4f){
if('undefined'!=typeof _0x3a7a4f['getElementsByClassName']&&_0x5b8a08)return _0x3a7a4f['getElementsByClassName'](_0x1754de);

},_0x1ad3b2=[],_0x3350a6=[],(_0x1c50dc['qsa']=_0x2aad78['test'](_0x1e61f3['querySelectorAll']))&&(_0x2153cc(function(_0x37142b){
_0x332a85['appendChild'](_0x37142b)['innerHTML']='<a\x20id=\x27'+_0x4de270+'\x27></a><select\x20id=\x27'+_0x4de270+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x37142b['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x3350a6['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x37142b['querySelectorAll']('[selected]')['length']||_0x3350a6['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x37142b['querySelectorAll']('[id~='+_0x4de270+'-]')['length']||_0x3350a6['push']('~='),_0x37142b['querySelectorAll'](':checked')['length']||_0x3350a6['push'](':checked'),_0x37142b['querySelectorAll']('a#'+_0x4de270+'+*')['length']||_0x3350a6['push']('.#.+[+~]');

}),_0x2153cc(function(_0x59b331){
_0x59b331['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x38776d=_0x1e61f3['createElement']('input');
_0x38776d['setAttribute']('type','hidden'),_0x59b331['appendChild'](_0x38776d)['setAttribute']('name','D'),_0x59b331['querySelectorAll']('[name=d]')['length']&&_0x3350a6['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x59b331['querySelectorAll'](':enabled')['length']&&_0x3350a6['push'](':enabled',':disabled'),_0x332a85['appendChild'](_0x59b331)['disabled']=!0x0,0x2!==_0x59b331['querySelectorAll'](':disabled')['length']&&_0x3350a6['push'](':enabled',':disabled'),_0x59b331['querySelectorAll']('*,:x'),_0x3350a6['push'](',.*:');

})),(_0x1c50dc['matchesSelector']=_0x2aad78['test'](_0x1841f7=_0x332a85['matches']||_0x332a85['webkitMatchesSelector']||_0x332a85['mozMatchesSelector']||_0x332a85['oMatchesSelector']||_0x332a85['msMatchesSelector']))&&_0x2153cc(function(_0x2f81cd){
_0x1c50dc['disconnectedMatch']=_0x1841f7['call'](_0x2f81cd,'*'),_0x1841f7['call'](_0x2f81cd,'[s!=\x27\x27]:x'),_0x1ad3b2['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x3350a6=_0x3350a6['length']&&RegExp(_0x3350a6['join']('|')),_0x1ad3b2=_0x1ad3b2['length']&&RegExp(_0x1ad3b2['join']('|')),_0x5d7ce8=_0x2aad78['test'](_0x332a85['compareDocumentPosition']),_0x17bc5f=_0x5d7ce8||_0x2aad78['test'](_0x332a85['contains'])?function(_0x44e31d,_0x1aba6b){
var _0x454476=0x9===_0x44e31d['nodeType']?_0x44e31d['documentElement']:_0x44e31d,_0x5581ea=_0x1aba6b&&_0x1aba6b['parentNode'];
return _0x44e31d===_0x5581ea||!(!_0x5581ea||0x1!==_0x5581ea['nodeType']||!(_0x454476['contains']?_0x454476['contains'](_0x5581ea):_0x44e31d['compareDocumentPosition']&&0x10&_0x44e31d['compareDocumentPosition'](_0x5581ea)));

}:function(_0x11bac2,_0x4ac148){
if(_0x4ac148){
for(;
_0x4ac148=_0x4ac148['parentNode'];
)if(_0x4ac148===_0x11bac2)return!0x0;

}return!0x1;

},_0xb4b425=_0x5d7ce8?function(_0x442ae1,_0x3c9b04){
if(_0x442ae1===_0x3c9b04)return _0x3eb655=!0x0,0x0;
var _0x14c2c9=!_0x442ae1['compareDocumentPosition']-!_0x3c9b04['compareDocumentPosition'];
return _0x14c2c9?_0x14c2c9:(_0x14c2c9=(_0x442ae1['ownerDocument']||_0x442ae1)===(_0x3c9b04['ownerDocument']||_0x3c9b04)?_0x442ae1['compareDocumentPosition'](_0x3c9b04):0x1,0x1&_0x14c2c9||!_0x1c50dc['sortDetached']&&_0x3c9b04['compareDocumentPosition'](_0x442ae1)===_0x14c2c9?_0x442ae1===_0x1e61f3||_0x442ae1['ownerDocument']===_0x573e35&&_0x17bc5f(_0x573e35,_0x442ae1)?-0x1:_0x3c9b04===_0x1e61f3||_0x3c9b04['ownerDocument']===_0x573e35&&_0x17bc5f(_0x573e35,_0x3c9b04)?0x1:_0x302150?_0x4838a5(_0x302150,_0x442ae1)-_0x4838a5(_0x302150,_0x3c9b04):0x0:0x4&_0x14c2c9?-0x1:0x1);

}:function(_0x40bd90,_0x48ff4d){
if(_0x40bd90===_0x48ff4d)return _0x3eb655=!0x0,0x0;
var _0x191dbb,_0x1e78a4=0x0;
_0x191dbb=_0x40bd90['parentNode'];
var _0x5213ea=_0x48ff4d['parentNode'],_0xefb0c5=[_0x40bd90],_0x43b9c3=[_0x48ff4d];
if(!_0x191dbb||!_0x5213ea)return _0x40bd90===_0x1e61f3?-0x1:_0x48ff4d===_0x1e61f3?0x1:_0x191dbb?-0x1:_0x5213ea?0x1:_0x302150?_0x4838a5(_0x302150,_0x40bd90)-_0x4838a5(_0x302150,_0x48ff4d):0x0;
if(_0x191dbb===_0x5213ea)return _0x290b62(_0x40bd90,_0x48ff4d);
for(_0x191dbb=_0x40bd90;
_0x191dbb=_0x191dbb['parentNode'];
)_0xefb0c5['unshift'](_0x191dbb);
for(_0x191dbb=_0x48ff4d;
_0x191dbb=_0x191dbb['parentNode'];
)_0x43b9c3['unshift'](_0x191dbb);
for(;
_0xefb0c5[_0x1e78a4]===_0x43b9c3[_0x1e78a4];
)_0x1e78a4++;
return _0x1e78a4?_0x290b62(_0xefb0c5[_0x1e78a4],_0x43b9c3[_0x1e78a4]):_0xefb0c5[_0x1e78a4]===_0x573e35?-0x1:_0x43b9c3[_0x1e78a4]===_0x573e35?0x1:0x0;

},_0x1e61f3):_0x1e61f3;

},_0x3cac5c['matches']=function(_0x33c367,_0x59b265){
return _0x3cac5c(_0x33c367,null,null,_0x59b265);

},_0x3cac5c['matchesSelector']=function(_0x4e0d9d,_0x1a2c20){
if((_0x4e0d9d['ownerDocument']||_0x4e0d9d)!==_0x1e61f3&&_0x1ebf17(_0x4e0d9d),_0x1a2c20=_0x1a2c20['replace'](_0x5c5745,'=\x27$1\x27]'),_0x1c50dc['matchesSelector']&&_0x5b8a08&&!_0x570f09[_0x1a2c20+'\x20']&&(!_0x1ad3b2||!_0x1ad3b2['test'](_0x1a2c20))&&(!_0x3350a6||!_0x3350a6['test'](_0x1a2c20)))try{
var _0xcee3e4=_0x1841f7['call'](_0x4e0d9d,_0x1a2c20);
if(_0xcee3e4||_0x1c50dc['disconnectedMatch']||_0x4e0d9d['document']&&0xb!==_0x4e0d9d['document']['nodeType'])return _0xcee3e4;

}catch(_0x5538e4){

}return 0x0<_0x3cac5c(_0x1a2c20,_0x1e61f3,null,[_0x4e0d9d])['length'];

},_0x3cac5c['contains']=function(_0x144203,_0x56de45){
return(_0x144203['ownerDocument']||_0x144203)!==_0x1e61f3&&_0x1ebf17(_0x144203),_0x17bc5f(_0x144203,_0x56de45);

},_0x3cac5c['attr']=function(_0x251959,_0x3c3330){
(_0x251959['ownerDocument']||_0x251959)!==_0x1e61f3&&_0x1ebf17(_0x251959);
var _0x2c9b81=_0x411f9b['attrHandle'][_0x3c3330['toLowerCase']()],_0x2c9b81=_0x2c9b81&&_0x3769d2['call'](_0x411f9b['attrHandle'],_0x3c3330['toLowerCase']())?_0x2c9b81(_0x251959,_0x3c3330,!_0x5b8a08):void 0x0;
return void 0x0!==_0x2c9b81?_0x2c9b81:_0x1c50dc['attributes']||!_0x5b8a08?_0x251959['getAttribute'](_0x3c3330):(_0x2c9b81=_0x251959['getAttributeNode'](_0x3c3330))&&_0x2c9b81['specified']?_0x2c9b81['value']:null;

},_0x3cac5c['escape']=function(_0x4f6e2d){
return(_0x4f6e2d+'')['replace'](_0x2a309c,_0x1a2417);

},_0x3cac5c['error']=function(_0xc9aefb){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0xc9aefb);

},_0x3cac5c['uniqueSort']=function(_0xffee34){
var _0x38ca9a,_0x431e94=[],_0x213acc=0x0,_0x54e755=0x0;
if(_0x3eb655=!_0x1c50dc['detectDuplicates'],_0x302150=!_0x1c50dc['sortStable']&&_0xffee34['slice'](0x0),_0xffee34['sort'](_0xb4b425),_0x3eb655){
for(;
_0x38ca9a=_0xffee34[_0x54e755++];
)_0x38ca9a===_0xffee34[_0x54e755]&&(_0x213acc=_0x431e94['push'](_0x54e755));
for(;
_0x213acc--;
)_0xffee34['splice'](_0x431e94[_0x213acc],0x1);

}return _0x302150=null,_0xffee34;

},_0x186f84=_0x3cac5c['getText']=function(_0x49b723){
var _0x3b8a1e,_0x51362b='',_0x3e2b04=0x0;
if(_0x3b8a1e=_0x49b723['nodeType']){
if(0x1===_0x3b8a1e||0x9===_0x3b8a1e||0xb===_0x3b8a1e){
if('string'==typeof _0x49b723['textContent'])return _0x49b723['textContent'];
for(_0x49b723=_0x49b723['firstChild'];
_0x49b723;
_0x49b723=_0x49b723['nextSibling'])_0x51362b+=_0x186f84(_0x49b723);

}else{
if(0x3===_0x3b8a1e||0x4===_0x3b8a1e)return _0x49b723['nodeValue'];

}
}else{
for(;
_0x3b8a1e=_0x49b723[_0x3e2b04++];
)_0x51362b+=_0x186f84(_0x3b8a1e);

}return _0x51362b;

},_0x411f9b=_0x3cac5c['selectors']={
'cacheLength':0x32,'createPseudo':_0x11441b,'match':_0x39d427,'attrHandle':{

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
'ATTR':function(_0x3f281f){
return _0x3f281f[0x1]=_0x3f281f[0x1]['replace'](_0x21fa46,_0x47976c),_0x3f281f[0x3]=(_0x3f281f[0x3]||_0x3f281f[0x4]||_0x3f281f[0x5]||'')['replace'](_0x21fa46,_0x47976c),'~='===_0x3f281f[0x2]&&(_0x3f281f[0x3]='\x20'+_0x3f281f[0x3]+'\x20'),_0x3f281f['slice'](0x0,0x4);

},'CHILD':function(_0x2ffddb){
return _0x2ffddb[0x1]=_0x2ffddb[0x1]['toLowerCase'](),'nth'===_0x2ffddb[0x1]['slice'](0x0,0x3)?(_0x2ffddb[0x3]||_0x3cac5c['error'](_0x2ffddb[0x0]),_0x2ffddb[0x4]=+(_0x2ffddb[0x4]?_0x2ffddb[0x5]+(_0x2ffddb[0x6]||0x1):0x2*('even'===_0x2ffddb[0x3]||'odd'===_0x2ffddb[0x3])),_0x2ffddb[0x5]=+(_0x2ffddb[0x7]+_0x2ffddb[0x8]||'odd'===_0x2ffddb[0x3])):_0x2ffddb[0x3]&&_0x3cac5c['error'](_0x2ffddb[0x0]),_0x2ffddb;

},'PSEUDO':function(_0x20d215){
var _0x3f32b3,_0x489a36=!_0x20d215[0x6]&&_0x20d215[0x2];
return _0x39d427['CHILD']['test'](_0x20d215[0x0])?null:(_0x20d215[0x3]?_0x20d215[0x2]=_0x20d215[0x4]||_0x20d215[0x5]||'':_0x489a36&&_0x172eb9['test'](_0x489a36)&&(_0x3f32b3=_0x3022d1(_0x489a36,!0x0))&&(_0x3f32b3=_0x489a36['indexOf'](')',_0x489a36['length']-_0x3f32b3)-_0x489a36['length'])&&(_0x20d215[0x0]=_0x20d215[0x0]['slice'](0x0,_0x3f32b3),_0x20d215[0x2]=_0x489a36['slice'](0x0,_0x3f32b3)),_0x20d215['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x3166aa){
var _0x3f2e11=_0x3166aa['replace'](_0x21fa46,_0x47976c)['toLowerCase']();
return'*'===_0x3166aa?function(){
return!0x0;

}:function(_0x2e36a5){
return _0x2e36a5['nodeName']&&_0x2e36a5['nodeName']['toLowerCase']()===_0x3f2e11;

};

},'CLASS':function(_0x30c1e4){
var _0x5c0bcc=_0x299df5[_0x30c1e4+'\x20'];
return _0x5c0bcc||(_0x5c0bcc=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x30c1e4+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x299df5(_0x30c1e4,function(_0xcce2de){
return _0x5c0bcc['test']('string'==typeof _0xcce2de['className']&&_0xcce2de['className']||'undefined'!=typeof _0xcce2de['getAttribute']&&_0xcce2de['getAttribute']('class')||'');

});

},'ATTR':function(_0x3fba82,_0xa421d8,_0x28bd06){
return function(_0x31512f){
return _0x31512f=_0x3cac5c['attr'](_0x31512f,_0x3fba82),null==_0x31512f?'!='===_0xa421d8:!_0xa421d8||(_0x31512f+='','='===_0xa421d8?_0x31512f===_0x28bd06:'!='===_0xa421d8?_0x31512f!==_0x28bd06:'^='===_0xa421d8?_0x28bd06&&0x0===_0x31512f['indexOf'](_0x28bd06):'*='===_0xa421d8?_0x28bd06&&-0x1<_0x31512f['indexOf'](_0x28bd06):'$='===_0xa421d8?_0x28bd06&&_0x31512f['slice'](-_0x28bd06['length'])===_0x28bd06:'~='===_0xa421d8?-0x1<('\x20'+_0x31512f['replace'](_0x109973,'\x20')+'\x20')['indexOf'](_0x28bd06):'|='===_0xa421d8&&(_0x31512f===_0x28bd06||_0x31512f['slice'](0x0,_0x28bd06['length']+0x1)===_0x28bd06+'-'));

};

},'CHILD':function(_0x3bb74a,_0x5e2664,_0x5e3d64,_0x440171,_0x4532ed){
var _0x2ddfab='nth'!==_0x3bb74a['slice'](0x0,0x3),_0x2306a9='last'!==_0x3bb74a['slice'](-0x4),_0x17fc61='of-type'===_0x5e2664;
return 0x1===_0x440171&&0x0===_0x4532ed?function(_0x156be8){
return!!_0x156be8['parentNode'];

}:function(_0x10ee25,_0x1c7d5d,_0x5d2844){
var _0x4394a4,_0x50ff52,_0x142cba,_0x1146b2,_0x225003,_0x4b41d1;
_0x1c7d5d=_0x2ddfab!==_0x2306a9?'nextSibling':'previousSibling';
var _0x19196b=_0x10ee25['parentNode'],_0x3bc460=_0x17fc61&&_0x10ee25['nodeName']['toLowerCase']();
_0x5d2844=!_0x5d2844&&!_0x17fc61;
var _0x46a04a=!0x1;
if(_0x19196b){
if(_0x2ddfab){
for(;
_0x1c7d5d;
){
for(_0x1146b2=_0x10ee25;
_0x1146b2=_0x1146b2[_0x1c7d5d];
)if(_0x17fc61?_0x1146b2['nodeName']['toLowerCase']()===_0x3bc460:0x1===_0x1146b2['nodeType'])return!0x1;
_0x4b41d1=_0x1c7d5d='only'===_0x3bb74a&&!_0x4b41d1&&'nextSibling';

}return!0x0;

}if(_0x4b41d1=[_0x2306a9?_0x19196b['firstChild']:_0x19196b['lastChild']],_0x2306a9&&_0x5d2844){
_0x1146b2=_0x19196b,_0x142cba=_0x1146b2[_0x4de270]||(_0x1146b2[_0x4de270]={

}),_0x50ff52=_0x142cba[_0x1146b2['uniqueID']]||(_0x142cba[_0x1146b2['uniqueID']]={

}),_0x4394a4=_0x50ff52[_0x3bb74a]||[],_0x46a04a=(_0x225003=_0x4394a4[0x0]===_0x2bfce5&&_0x4394a4[0x1])&&_0x4394a4[0x2];
for(_0x1146b2=_0x225003&&_0x19196b['childNodes'][_0x225003];
_0x1146b2=++_0x225003&&_0x1146b2&&_0x1146b2[_0x1c7d5d]||(_0x46a04a=_0x225003=0x0)||_0x4b41d1['pop']();
)if(0x1===_0x1146b2['nodeType']&&++_0x46a04a&&_0x1146b2===_0x10ee25){
_0x50ff52[_0x3bb74a]=[_0x2bfce5,_0x225003,_0x46a04a];
break;

}
}else{
if(_0x5d2844&&(_0x1146b2=_0x10ee25,_0x142cba=_0x1146b2[_0x4de270]||(_0x1146b2[_0x4de270]={

}),_0x50ff52=_0x142cba[_0x1146b2['uniqueID']]||(_0x142cba[_0x1146b2['uniqueID']]={

}),_0x4394a4=_0x50ff52[_0x3bb74a]||[],_0x225003=_0x4394a4[0x0]===_0x2bfce5&&_0x4394a4[0x1],_0x46a04a=_0x225003),!0x1===_0x46a04a){
for(;
(_0x1146b2=++_0x225003&&_0x1146b2&&_0x1146b2[_0x1c7d5d]||(_0x46a04a=_0x225003=0x0)||_0x4b41d1['pop']())&&(!(_0x17fc61?_0x1146b2['nodeName']['toLowerCase']()===_0x3bc460:0x1===_0x1146b2['nodeType'])||!++_0x46a04a||!(_0x5d2844&&(_0x142cba=_0x1146b2[_0x4de270]||(_0x1146b2[_0x4de270]={

}),_0x50ff52=_0x142cba[_0x1146b2['uniqueID']]||(_0x142cba[_0x1146b2['uniqueID']]={

}),_0x50ff52[_0x3bb74a]=[_0x2bfce5,_0x46a04a]),_0x1146b2===_0x10ee25));
);

}
}return _0x46a04a-=_0x4532ed,_0x46a04a===_0x440171||0x0===_0x46a04a%_0x440171&&0x0<=_0x46a04a/_0x440171;

}
};

},'PSEUDO':function(_0x1820a9,_0xfad14f){
var _0x316c22,_0x5261d2=_0x411f9b['pseudos'][_0x1820a9]||_0x411f9b['setFilters'][_0x1820a9['toLowerCase']()]||_0x3cac5c['error']('unsupported\x20pseudo:\x20'+_0x1820a9);
return _0x5261d2[_0x4de270]?_0x5261d2(_0xfad14f):0x1<_0x5261d2['length']?(_0x316c22=[_0x1820a9,_0x1820a9,'',_0xfad14f],_0x411f9b['setFilters']['hasOwnProperty'](_0x1820a9['toLowerCase']())?_0x11441b(function(_0x18d29f,_0x460f5e){
for(var _0x359b3a,_0x9c5536=_0x5261d2(_0x18d29f,_0xfad14f),_0x33b8ce=_0x9c5536['length'];
_0x33b8ce--;
)_0x359b3a=_0x4838a5(_0x18d29f,_0x9c5536[_0x33b8ce]),_0x18d29f[_0x359b3a]=!(_0x460f5e[_0x359b3a]=_0x9c5536[_0x33b8ce]);

}):function(_0x852231){
return _0x5261d2(_0x852231,0x0,_0x316c22);

}):_0x5261d2;

}
},'pseudos':{
'not':_0x11441b(function(_0xf4ee31){
var _0x11ae73=[],_0x3f3286=[],_0x2c6220=_0x5f3dac(_0xf4ee31['replace'](_0x4b29c1,'$1'));
return _0x2c6220[_0x4de270]?_0x11441b(function(_0x4cbec6,_0x4bc929,_0x4ac56e,_0x192316){
var _0x37dbfc;
_0x4ac56e=_0x2c6220(_0x4cbec6,null,_0x192316,[]);
for(_0x192316=_0x4cbec6['length'];
_0x192316--;
)(_0x37dbfc=_0x4ac56e[_0x192316])&&(_0x4cbec6[_0x192316]=!(_0x4bc929[_0x192316]=_0x37dbfc));

}):function(_0x950ff7,_0x4634f6,_0x3b1297){
return _0x11ae73[0x0]=_0x950ff7,_0x2c6220(_0x11ae73,null,_0x3b1297,_0x3f3286),_0x11ae73[0x0]=null,!_0x3f3286['pop']();

};

}),'has':_0x11441b(function(_0x1c2465){
return function(_0x2329a2){
return 0x0<_0x3cac5c(_0x1c2465,_0x2329a2)['length'];

};

}),'contains':_0x11441b(function(_0x352323){
return _0x352323=_0x352323['replace'](_0x21fa46,_0x47976c),function(_0x27cbc3){
return-0x1<(_0x27cbc3['textContent']||_0x27cbc3['innerText']||_0x186f84(_0x27cbc3))['indexOf'](_0x352323);

};

}),'lang':_0x11441b(function(_0x44bf29){
return _0x357cfe['test'](_0x44bf29||'')||_0x3cac5c['error']('unsupported\x20lang:\x20'+_0x44bf29),_0x44bf29=_0x44bf29['replace'](_0x21fa46,_0x47976c)['toLowerCase'](),function(_0x4af790){
var _0x43167b;
do if(_0x43167b=_0x5b8a08?_0x4af790['lang']:_0x4af790['getAttribute']('xml:lang')||_0x4af790['getAttribute']('lang'))return _0x43167b=_0x43167b['toLowerCase'](),_0x43167b===_0x44bf29||0x0===_0x43167b['indexOf'](_0x44bf29+'-');
while((_0x4af790=_0x4af790['parentNode'])&&0x1===_0x4af790['nodeType']);
return!0x1;

};

}),'target':function(_0x29254f){
var _0xdb478c=_0x50c98b['location']&&_0x50c98b['location']['hash'];
return _0xdb478c&&_0xdb478c['slice'](0x1)===_0x29254f['id'];

},'root':function(_0x22c915){
return _0x22c915===_0x332a85;

},'focus':function(_0x210694){
return _0x210694===_0x1e61f3['activeElement']&&(!_0x1e61f3['hasFocus']||_0x1e61f3['hasFocus']())&&!(!_0x210694['type']&&!_0x210694['href']&&!~_0x210694['tabIndex']);

},'enabled':_0x55a5f4(!0x1),'disabled':_0x55a5f4(!0x0),'checked':function(_0x57f048){
var _0x291c22=_0x57f048['nodeName']['toLowerCase']();
return'input'===_0x291c22&&!!_0x57f048['checked']||'option'===_0x291c22&&!!_0x57f048['selected'];

},'selected':function(_0x246822){
return _0x246822['parentNode']&&_0x246822['parentNode']['selectedIndex'],!0x0===_0x246822['selected'];

},'empty':function(_0x55c1cc){
for(_0x55c1cc=_0x55c1cc['firstChild'];
_0x55c1cc;
_0x55c1cc=_0x55c1cc['nextSibling'])if(0x6>_0x55c1cc['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x2ca7c1){
return!_0x411f9b['pseudos']['empty'](_0x2ca7c1);

},'header':function(_0x17b7f6){
return _0x1ec98d['test'](_0x17b7f6['nodeName']);

},'input':function(_0x1a8f02){
return _0x381732['test'](_0x1a8f02['nodeName']);

},'button':function(_0x34331f){
var _0x37dd92=_0x34331f['nodeName']['toLowerCase']();
return'input'===_0x37dd92&&'button'===_0x34331f['type']||'button'===_0x37dd92;

},'text':function(_0x3c52fa){
var _0x393d4a;
return'input'===_0x3c52fa['nodeName']['toLowerCase']()&&'text'===_0x3c52fa['type']&&(null==(_0x393d4a=_0x3c52fa['getAttribute']('type'))||'text'===_0x393d4a['toLowerCase']());

},'first':_0x42ca87(function(){
return[0x0];

}),'last':_0x42ca87(function(_0x5093a7,_0x5c949e){
return[_0x5c949e-0x1];

}),'eq':_0x42ca87(function(_0x2b14ad,_0x5252b5,_0x1aa0a1){
return[0x0>_0x1aa0a1?_0x1aa0a1+_0x5252b5:_0x1aa0a1];

}),'even':_0x42ca87(function(_0x530b86,_0x3de162){
for(var _0x2e7715=0x0;
_0x2e7715<_0x3de162;
_0x2e7715+=0x2)_0x530b86['push'](_0x2e7715);
return _0x530b86;

}),'odd':_0x42ca87(function(_0x3035a8,_0x96718c){
for(var _0x246844=0x1;
_0x246844<_0x96718c;
_0x246844+=0x2)_0x3035a8['push'](_0x246844);
return _0x3035a8;

}),'lt':_0x42ca87(function(_0x48326d,_0x507e19,_0x5296c1){
for(_0x507e19=0x0>_0x5296c1?_0x5296c1+_0x507e19:_0x5296c1;
0x0<=--_0x507e19;
)_0x48326d['push'](_0x507e19);
return _0x48326d;

}),'gt':_0x42ca87(function(_0x3ac9e6,_0x413b2c,_0x44c0c4){
for(_0x44c0c4=0x0>_0x44c0c4?_0x44c0c4+_0x413b2c:_0x44c0c4;
++_0x44c0c4<_0x413b2c;
)_0x3ac9e6['push'](_0x44c0c4);
return _0x3ac9e6;

})
}
},_0x411f9b['pseudos']['nth']=_0x411f9b['pseudos']['eq'];
for(_0x19d593 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x411f9b['pseudos'][_0x19d593]=_0x3185b1(_0x19d593);
for(_0x19d593 in{
'submit':!0x0,'reset':!0x0
})_0x411f9b['pseudos'][_0x19d593]=_0x4f0bf2(_0x19d593);
_0x5eb700['prototype']=_0x411f9b['filters']=_0x411f9b['pseudos'],_0x411f9b['setFilters']=new _0x5eb700(),_0x3022d1=_0x3cac5c['tokenize']=function(_0x94a65b,_0xcb096d){
var _0x1df9e4,_0x48ab88,_0x411471,_0x110baa,_0x5d9aa1,_0x48f479,_0xceeca4;
if(_0x5d9aa1=_0x847ddd[_0x94a65b+'\x20'])return _0xcb096d?0x0:_0x5d9aa1['slice'](0x0);
_0x5d9aa1=_0x94a65b,_0x48f479=[];
for(_0xceeca4=_0x411f9b['preFilter'];
_0x5d9aa1;
){
_0x1df9e4&&!(_0x48ab88=_0x2d4846['exec'](_0x5d9aa1))||(_0x48ab88&&(_0x5d9aa1=_0x5d9aa1['slice'](_0x48ab88[0x0]['length'])||_0x5d9aa1),_0x48f479['push'](_0x411471=[])),_0x1df9e4=!0x1,(_0x48ab88=_0x35b64e['exec'](_0x5d9aa1))&&(_0x1df9e4=_0x48ab88['shift'](),_0x411471['push']({
'value':_0x1df9e4,'type':_0x48ab88[0x0]['replace'](_0x4b29c1,'\x20')
}),_0x5d9aa1=_0x5d9aa1['slice'](_0x1df9e4['length']));
for(_0x110baa in _0x411f9b['filter'])!(_0x48ab88=_0x39d427[_0x110baa]['exec'](_0x5d9aa1))||_0xceeca4[_0x110baa]&&!(_0x48ab88=_0xceeca4[_0x110baa](_0x48ab88))||(_0x1df9e4=_0x48ab88['shift'](),_0x411471['push']({
'value':_0x1df9e4,'type':_0x110baa,'matches':_0x48ab88
}),_0x5d9aa1=_0x5d9aa1['slice'](_0x1df9e4['length']));
if(!_0x1df9e4)break;

}return _0xcb096d?_0x5d9aa1['length']:_0x5d9aa1?_0x3cac5c['error'](_0x94a65b):_0x847ddd(_0x94a65b,_0x48f479)['slice'](0x0);

},_0x31a848=(_0x5f3dac=_0x3cac5c['compile']=function(_0x170ae4,_0x14d297){
var _0x2cdadd,_0x289844=[],_0x764034=[],_0x2801b8=_0x570f09[_0x170ae4+'\x20'];
if(!_0x2801b8){
_0x14d297||(_0x14d297=_0x3022d1(_0x170ae4));
for(_0x2cdadd=_0x14d297['length'];
_0x2cdadd--;
)_0x2801b8=_0x9e8735(_0x14d297[_0x2cdadd]),_0x2801b8[_0x4de270]?_0x289844['push'](_0x2801b8):_0x764034['push'](_0x2801b8);
_0x2cdadd=_0x570f09;
var _0x5440bd=0x0<_0x289844['length'],_0x2a437e=0x0<_0x764034['length'],_0x2801b8=function(_0x336e65,_0x489fe0,_0x2b0b2d,_0x1de59a,_0x58f663){
var _0x1904f3,_0x47ee87,_0x260958,_0x5d5f0e=0x0,_0xc97f8f='0',_0x1948b5=_0x336e65&&[],_0x1898ee=[],_0x43cf4e=_0x327841,_0x26b001=_0x336e65||_0x2a437e&&_0x411f9b['find']['TAG']('*',_0x58f663),_0x1121e2=_0x2bfce5+=null==_0x43cf4e?0x1:Math['random']()||0.1,_0x26f0f6=_0x26b001['length'];
for(_0x58f663&&(_0x327841=_0x489fe0===_0x1e61f3||_0x489fe0||_0x58f663);
_0xc97f8f!==_0x26f0f6&&null!=(_0x1904f3=_0x26b001[_0xc97f8f]);
_0xc97f8f++){
if(_0x2a437e&&_0x1904f3){
_0x47ee87=0x0;
for(_0x489fe0||_0x1904f3['ownerDocument']===_0x1e61f3||(_0x1ebf17(_0x1904f3),_0x2b0b2d=!_0x5b8a08);
_0x260958=_0x764034[_0x47ee87++];
)if(_0x260958(_0x1904f3,_0x489fe0||_0x1e61f3,_0x2b0b2d)){
_0x1de59a['push'](_0x1904f3);
break;

}_0x58f663&&(_0x2bfce5=_0x1121e2);

}_0x5440bd&&((_0x1904f3=!_0x260958&&_0x1904f3)&&_0x5d5f0e--,_0x336e65&&_0x1948b5['push'](_0x1904f3));

}if(_0x5d5f0e+=_0xc97f8f,_0x5440bd&&_0xc97f8f!==_0x5d5f0e){
for(_0x47ee87=0x0;
_0x260958=_0x289844[_0x47ee87++];
)_0x260958(_0x1948b5,_0x1898ee,_0x489fe0,_0x2b0b2d);
if(_0x336e65){
if(0x0<_0x5d5f0e){
for(;
_0xc97f8f--;
)_0x1948b5[_0xc97f8f]||_0x1898ee[_0xc97f8f]||(_0x1898ee[_0xc97f8f]=_0x146f5d['call'](_0x1de59a));

}_0x1898ee=_0x448754(_0x1898ee);

}_0x3cd464['apply'](_0x1de59a,_0x1898ee),_0x58f663&&!_0x336e65&&0x0<_0x1898ee['length']&&0x1<_0x5d5f0e+_0x289844['length']&&_0x3cac5c['uniqueSort'](_0x1de59a);

}return _0x58f663&&(_0x2bfce5=_0x1121e2,_0x327841=_0x43cf4e),_0x1948b5;

},_0x2801b8=_0x5440bd?_0x11441b(_0x2801b8):_0x2801b8,_0x2801b8=_0x2cdadd(_0x170ae4,_0x2801b8);
_0x2801b8['selector']=_0x170ae4;

}return _0x2801b8;

},_0x106af6=_0x3cac5c['select']=function(_0x469fb3,_0x8a8523,_0x5d34db,_0x29350a){
var _0x3523a6,_0x3c6b42,_0x3acae1,_0x35951f,_0xbafd28,_0x7aa1cb='function'==typeof _0x469fb3&&_0x469fb3,_0x2971af=!_0x29350a&&_0x3022d1(_0x469fb3=_0x7aa1cb['selector']||_0x469fb3);
if(_0x5d34db=_0x5d34db||[],0x1===_0x2971af['length']){
if(_0x3c6b42=_0x2971af[0x0]=_0x2971af[0x0]['slice'](0x0),0x2<_0x3c6b42['length']&&'ID'===(_0x3acae1=_0x3c6b42[0x0])['type']&&0x9===_0x8a8523['nodeType']&&_0x5b8a08&&_0x411f9b['relative'][_0x3c6b42[0x1]['type']]){
if(_0x8a8523=(_0x411f9b['find']['ID'](_0x3acae1['matches'][0x0]['replace'](_0x21fa46,_0x47976c),_0x8a8523)||[])[0x0],!_0x8a8523)return _0x5d34db;
_0x7aa1cb&&(_0x8a8523=_0x8a8523['parentNode']),_0x469fb3=_0x469fb3['slice'](_0x3c6b42['shift']()['value']['length']);

}for(_0x3523a6=_0x39d427['needsContext']['test'](_0x469fb3)?0x0:_0x3c6b42['length'];
_0x3523a6--&&!(_0x3acae1=_0x3c6b42[_0x3523a6],_0x411f9b['relative'][_0x35951f=_0x3acae1['type']]);
)if((_0xbafd28=_0x411f9b['find'][_0x35951f])&&(_0x29350a=_0xbafd28(_0x3acae1['matches'][0x0]['replace'](_0x21fa46,_0x47976c),_0xb23909['test'](_0x3c6b42[0x0]['type'])&&_0x1046f4(_0x8a8523['parentNode'])||_0x8a8523))){
if(_0x3c6b42['splice'](_0x3523a6,0x1),_0x469fb3=_0x29350a['length']&&_0x2fb493(_0x3c6b42),!_0x469fb3)return _0x3cd464['apply'](_0x5d34db,_0x29350a),_0x5d34db;
break;

}
}return(_0x7aa1cb||_0x5f3dac(_0x469fb3,_0x2971af))(_0x29350a,_0x8a8523,!_0x5b8a08,_0x5d34db,!_0x8a8523||_0xb23909['test'](_0x469fb3)&&_0x1046f4(_0x8a8523['parentNode'])||_0x8a8523),_0x5d34db;

},_0x1c50dc['sortStable']=_0x4de270['split']('')['sort'](_0xb4b425)['join']('')===_0x4de270,_0x1c50dc['detectDuplicates']=!!_0x3eb655,_0x1ebf17(),_0x1c50dc['sortDetached']=_0x2153cc(function(_0x3fe714){
return 0x1&_0x3fe714['compareDocumentPosition'](_0x1e61f3['createElement']('fieldset'));

}),_0x2153cc(function(_0x1577b8){
return _0x1577b8['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x1577b8['firstChild']['getAttribute']('href');

})||_0x48089b('type|href|height|width',function(_0xe84430,_0x18b416,_0x37df2c){
if(!_0x37df2c)return _0xe84430['getAttribute'](_0x18b416,'type'===_0x18b416['toLowerCase']()?0x1:0x2);

}),_0x1c50dc['attributes']&&_0x2153cc(function(_0x1486ef){
return _0x1486ef['innerHTML']='<input/>',_0x1486ef['firstChild']['setAttribute']('value',''),''===_0x1486ef['firstChild']['getAttribute']('value');

})||_0x48089b('value',function(_0x4b7cf8,_0x4852e5,_0x36a7eb){
if(!_0x36a7eb&&'input'===_0x4b7cf8['nodeName']['toLowerCase']())return _0x4b7cf8['defaultValue'];

}),_0x2153cc(function(_0x524781){
return null==_0x524781['getAttribute']('disabled');

})||_0x48089b('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x31269d,_0x4e3f8b,_0x4d8c36){
var _0x23aa72;
if(!_0x4d8c36)return!0x0===_0x31269d[_0x4e3f8b]?_0x4e3f8b['toLowerCase']():(_0x23aa72=_0x31269d['getAttributeNode'](_0x4e3f8b))&&_0x23aa72['specified']?_0x23aa72['value']:null;

}),_0x3cac5c),_0x807a4e['find']=_0x31a848,_0x807a4e['expr']=_0x31a848['selectors'],_0x807a4e['expr'][':']=_0x807a4e['expr']['pseudos'],_0x807a4e['uniqueSort']=_0x807a4e['unique']=_0x31a848['uniqueSort'],_0x807a4e['text']=_0x31a848['getText'],_0x807a4e['isXMLDoc']=_0x31a848['isXML'],_0x807a4e['contains']=_0x31a848['contains'],_0x807a4e['escapeSelector']=_0x31a848['escape'];
var _0x3bc682=function(_0x1f1e44,_0x24116f,_0x1608b5){
for(var _0x442b5e=[],_0x5884a4=void 0x0!==_0x1608b5;
(_0x1f1e44=_0x1f1e44[_0x24116f])&&0x9!==_0x1f1e44['nodeType'];
)if(0x1===_0x1f1e44['nodeType']){
if(_0x5884a4&&_0x807a4e(_0x1f1e44)['is'](_0x1608b5))break;
_0x442b5e['push'](_0x1f1e44);

}return _0x442b5e;

},_0x43c8b8=function(_0x55d1bf,_0x46aedd){
for(var _0x31affc=[];
_0x55d1bf;
_0x55d1bf=_0x55d1bf['nextSibling'])0x1===_0x55d1bf['nodeType']&&_0x55d1bf!==_0x46aedd&&_0x31affc['push'](_0x55d1bf);
return _0x31affc;

},_0x56b608=_0x807a4e['expr']['match']['needsContext'],_0x37ad1c=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x3cda3b=/^.[^:#\[\.,]*$/;
_0x807a4e['filter']=function(_0x1b9c1b,_0x3092c4,_0xdc782c){
var _0x2f51f6=_0x3092c4[0x0];
return _0xdc782c&&(_0x1b9c1b=':not('+_0x1b9c1b+')'),0x1===_0x3092c4['length']&&0x1===_0x2f51f6['nodeType']?_0x807a4e['find']['matchesSelector'](_0x2f51f6,_0x1b9c1b)?[_0x2f51f6]:[]:_0x807a4e['find']['matches'](_0x1b9c1b,_0x807a4e['grep'](_0x3092c4,function(_0x387255){
return 0x1===_0x387255['nodeType'];

}));

},_0x807a4e['fn']['extend']({
'find':function(_0x5e2e8a){
var _0x4dec7c,_0x3d9d7e,_0x242cf8=this['length'],_0x160b4b=this;
if('string'!=typeof _0x5e2e8a)return this['pushStack'](_0x807a4e(_0x5e2e8a)['filter'](function(){
for(_0x4dec7c=0x0;
_0x4dec7c<_0x242cf8;
_0x4dec7c++)if(_0x807a4e['contains'](_0x160b4b[_0x4dec7c],this))return!0x0;

}));
_0x3d9d7e=this['pushStack']([]);
for(_0x4dec7c=0x0;
_0x4dec7c<_0x242cf8;
_0x4dec7c++)_0x807a4e['find'](_0x5e2e8a,_0x160b4b[_0x4dec7c],_0x3d9d7e);
return 0x1<_0x242cf8?_0x807a4e['uniqueSort'](_0x3d9d7e):_0x3d9d7e;

},'filter':function(_0x1ba01d){
return this['pushStack'](_0x587612(this,_0x1ba01d||[],!0x1));

},'not':function(_0x360203){
return this['pushStack'](_0x587612(this,_0x360203||[],!0x0));

},'is':function(_0x167cee){
return!!_0x587612(this,'string'==typeof _0x167cee&&_0x56b608['test'](_0x167cee)?_0x807a4e(_0x167cee):_0x167cee||[],!0x1)['length'];

}
});
var _0x726fef,_0xb3f295=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x807a4e['fn']['init']=function(_0x452d63,_0x7d7724,_0x18513a){
var _0x1dd26c,_0x5ebdda;
if(!_0x452d63)return this;
if(_0x18513a=_0x18513a||_0x726fef,'string'==typeof _0x452d63){
if(_0x1dd26c='<'===_0x452d63[0x0]&&'>'===_0x452d63[_0x452d63['length']-0x1]&&0x3<=_0x452d63['length']?[null,_0x452d63,null]:_0xb3f295['exec'](_0x452d63),!_0x1dd26c||!_0x1dd26c[0x1]&&_0x7d7724)return!_0x7d7724||_0x7d7724['jquery']?(_0x7d7724||_0x18513a)['find'](_0x452d63):this['constructor'](_0x7d7724)['find'](_0x452d63);
if(_0x1dd26c[0x1]){
if(_0x7d7724=_0x7d7724 instanceof _0x807a4e?_0x7d7724[0x0]:_0x7d7724,_0x807a4e['merge'](this,_0x807a4e['parseHTML'](_0x1dd26c[0x1],_0x7d7724&&_0x7d7724['nodeType']?_0x7d7724['ownerDocument']||_0x7d7724:_0x563cf7,!0x0)),_0x37ad1c['test'](_0x1dd26c[0x1])&&_0x807a4e['isPlainObject'](_0x7d7724)){
for(_0x1dd26c in _0x7d7724)_0x807a4e['isFunction'](this[_0x1dd26c])?this[_0x1dd26c](_0x7d7724[_0x1dd26c]):this['attr'](_0x1dd26c,_0x7d7724[_0x1dd26c]);

}return this;

}return _0x5ebdda=_0x563cf7['getElementById'](_0x1dd26c[0x2]),_0x5ebdda&&(this[0x0]=_0x5ebdda,this['length']=0x1),this;

}return _0x452d63['nodeType']?(this[0x0]=_0x452d63,this['length']=0x1,this):_0x807a4e['isFunction'](_0x452d63)?void 0x0!==_0x18513a['ready']?_0x18513a['ready'](_0x452d63):_0x452d63(_0x807a4e):_0x807a4e['makeArray'](_0x452d63,this);

})['prototype']=_0x807a4e['fn'],_0x726fef=_0x807a4e(_0x563cf7);
var _0x3f9089=/^(?:parents|prev(?:Until|All))/,_0x5b1c61={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x807a4e['fn']['extend']({
'has':function(_0x3f844d){
var _0x5ad5e6=_0x807a4e(_0x3f844d,this),_0x4dc34b=_0x5ad5e6['length'];
return this['filter'](function(){
for(var _0x437ad3=0x0;
_0x437ad3<_0x4dc34b;
_0x437ad3++)if(_0x807a4e['contains'](this,_0x5ad5e6[_0x437ad3]))return!0x0;

});

},'closest':function(_0x119e46,_0x3231cb){
var _0x420eae,_0x326792=0x0,_0x4cccc8=this['length'],_0x50ce71=[],_0x39c9c4='string'!=typeof _0x119e46&&_0x807a4e(_0x119e46);
if(!_0x56b608['test'](_0x119e46)){
for(;
_0x326792<_0x4cccc8;
_0x326792++)for(_0x420eae=this[_0x326792];
_0x420eae&&_0x420eae!==_0x3231cb;
_0x420eae=_0x420eae['parentNode'])if(0xb>_0x420eae['nodeType']&&(_0x39c9c4?-0x1<_0x39c9c4['index'](_0x420eae):0x1===_0x420eae['nodeType']&&_0x807a4e['find']['matchesSelector'](_0x420eae,_0x119e46))){
_0x50ce71['push'](_0x420eae);
break;

}
}return this['pushStack'](0x1<_0x50ce71['length']?_0x807a4e['uniqueSort'](_0x50ce71):_0x50ce71);

},'index':function(_0x617529){
return _0x617529?'string'==typeof _0x617529?_0x42b796['call'](_0x807a4e(_0x617529),this[0x0]):_0x42b796['call'](this,_0x617529['jquery']?_0x617529[0x0]:_0x617529):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x2459b4,_0x1f9748){
return this['pushStack'](_0x807a4e['uniqueSort'](_0x807a4e['merge'](this['get'](),_0x807a4e(_0x2459b4,_0x1f9748))));

},'addBack':function(_0x273d2c){
return this['add'](null==_0x273d2c?this['prevObject']:this['prevObject']['filter'](_0x273d2c));

}
}),_0x807a4e['each']({
'parent':function(_0x30f21d){
return(_0x30f21d=_0x30f21d['parentNode'])&&0xb!==_0x30f21d['nodeType']?_0x30f21d:null;

},'parents':function(_0x216695){
return _0x3bc682(_0x216695,'parentNode');

},'parentsUntil':function(_0x348df9,_0x5a4491,_0x1a3ed6){
return _0x3bc682(_0x348df9,'parentNode',_0x1a3ed6);

},'next':function(_0x5b8aa1){
return _0xe2be00(_0x5b8aa1,'nextSibling');

},'prev':function(_0x1d835a){
return _0xe2be00(_0x1d835a,'previousSibling');

},'nextAll':function(_0x74b0b8){
return _0x3bc682(_0x74b0b8,'nextSibling');

},'prevAll':function(_0x1c7c27){
return _0x3bc682(_0x1c7c27,'previousSibling');

},'nextUntil':function(_0x255e45,_0x333b37,_0x8e3db5){
return _0x3bc682(_0x255e45,'nextSibling',_0x8e3db5);

},'prevUntil':function(_0x518049,_0x47df59,_0x17ea9f){
return _0x3bc682(_0x518049,'previousSibling',_0x17ea9f);

},'siblings':function(_0x23e874){
return _0x43c8b8((_0x23e874['parentNode']||{

})['firstChild'],_0x23e874);

},'children':function(_0x280c32){
return _0x43c8b8(_0x280c32['firstChild']);

},'contents':function(_0x2d961a){
return _0x219b21(_0x2d961a,'iframe')?_0x2d961a['contentDocument']:(_0x219b21(_0x2d961a,'template')&&(_0x2d961a=_0x2d961a['content']||_0x2d961a),_0x807a4e['merge']([],_0x2d961a['childNodes']));

}
},function(_0x45508e,_0x46c5b6){
_0x807a4e['fn'][_0x45508e]=function(_0xfc54a8,_0x43552c){
var _0x4130b3=_0x807a4e['map'](this,_0x46c5b6,_0xfc54a8);
return'Until'!==_0x45508e['slice'](-0x5)&&(_0x43552c=_0xfc54a8),_0x43552c&&'string'==typeof _0x43552c&&(_0x4130b3=_0x807a4e['filter'](_0x43552c,_0x4130b3)),0x1<this['length']&&(_0x5b1c61[_0x45508e]||_0x807a4e['uniqueSort'](_0x4130b3),_0x3f9089['test'](_0x45508e)&&_0x4130b3['reverse']()),this['pushStack'](_0x4130b3);

};

});
var _0x4aefad=/[^\x20\t\r\n\f]+/g;
_0x807a4e['Callbacks']=function(_0x8ad5a){
var _0x3f7ef0;
if('string'==typeof _0x8ad5a){
var _0x39e1ae={

};
_0x3f7ef0=(_0x807a4e['each'](_0x8ad5a['match'](_0x4aefad)||[],function(_0x37442f,_0x5c2468){
_0x39e1ae[_0x5c2468]=!0x0;

}),_0x39e1ae);

}else _0x3f7ef0=_0x807a4e['extend']({

},_0x8ad5a);
_0x8ad5a=_0x3f7ef0;
var _0x6fc338,_0xfe689b,_0x59fc9b,_0x3cf667,_0x317a6a=[],_0x390c7d=[],_0x5db630=-0x1,_0xe6d876=function(){
_0x3cf667=_0x3cf667||_0x8ad5a['once'];
for(_0x59fc9b=_0x6fc338=!0x0;
_0x390c7d['length'];
_0x5db630=-0x1)for(_0xfe689b=_0x390c7d['shift']();
++_0x5db630<_0x317a6a['length'];
)!0x1===_0x317a6a[_0x5db630]['apply'](_0xfe689b[0x0],_0xfe689b[0x1])&&_0x8ad5a['stopOnFalse']&&(_0x5db630=_0x317a6a['length'],_0xfe689b=!0x1);
_0x8ad5a['memory']||(_0xfe689b=!0x1),_0x6fc338=!0x1,_0x3cf667&&(_0x317a6a=_0xfe689b?[]:'');

},_0x5f1352={
'add':function(){
return _0x317a6a&&(_0xfe689b&&!_0x6fc338&&(_0x5db630=_0x317a6a['length']-0x1,_0x390c7d['push'](_0xfe689b)),function _0x2dd55f(_0xe5e809){
_0x807a4e['each'](_0xe5e809,function(_0x2bb2b4,_0x299ddd){
_0x807a4e['isFunction'](_0x299ddd)?_0x8ad5a['unique']&&_0x5f1352['has'](_0x299ddd)||_0x317a6a['push'](_0x299ddd):_0x299ddd&&_0x299ddd['length']&&'string'!==_0x807a4e['type'](_0x299ddd)&&_0x2dd55f(_0x299ddd);

});

}(arguments),_0xfe689b&&!_0x6fc338&&_0xe6d876()),this;

},'remove':function(){
return _0x807a4e['each'](arguments,function(_0x25815f,_0x1e5f8a){
for(var _0x261eda;
-0x1<(_0x261eda=_0x807a4e['inArray'](_0x1e5f8a,_0x317a6a,_0x261eda));
)_0x317a6a['splice'](_0x261eda,0x1),_0x261eda<=_0x5db630&&_0x5db630--;

}),this;

},'has':function(_0x45591f){
return _0x45591f?-0x1<_0x807a4e['inArray'](_0x45591f,_0x317a6a):0x0<_0x317a6a['length'];

},'empty':function(){
return _0x317a6a&&(_0x317a6a=[]),this;

},'disable':function(){
return _0x3cf667=_0x390c7d=[],_0x317a6a=_0xfe689b='',this;

},'disabled':function(){
return!_0x317a6a;

},'lock':function(){
return _0x3cf667=_0x390c7d=[],_0xfe689b||_0x6fc338||(_0x317a6a=_0xfe689b=''),this;

},'locked':function(){
return!!_0x3cf667;

},'fireWith':function(_0x300e0e,_0x5bcd7d){
return _0x3cf667||(_0x5bcd7d=_0x5bcd7d||[],_0x5bcd7d=[_0x300e0e,_0x5bcd7d['slice']?_0x5bcd7d['slice']():_0x5bcd7d],_0x390c7d['push'](_0x5bcd7d),_0x6fc338||_0xe6d876()),this;

},'fire':function(){
return _0x5f1352['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x59fc9b;

}
};
return _0x5f1352;

},_0x807a4e['extend']({
'Deferred':function(_0x43aaf4){
var _0x5f9748=[['notify','progress',_0x807a4e['Callbacks']('memory'),_0x807a4e['Callbacks']('memory'),0x2],['resolve','done',_0x807a4e['Callbacks']('once\x20memory'),_0x807a4e['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x807a4e['Callbacks']('once\x20memory'),_0x807a4e['Callbacks']('once\x20memory'),0x1,'rejected']],_0x43a70f='pending',_0x30a6b2={
'state':function(){
return _0x43a70f;

},'always':function(){
return _0x2e4386['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x38da52){
return _0x30a6b2['then'](null,_0x38da52);

},'pipe':function(){
var _0x12b19a=arguments;
return _0x807a4e['Deferred'](function(_0x1e1d9b){
_0x807a4e['each'](_0x5f9748,function(_0x1bcc75,_0x2974cf){
var _0x54c588=_0x807a4e['isFunction'](_0x12b19a[_0x2974cf[0x4]])&&_0x12b19a[_0x2974cf[0x4]];
_0x2e4386[_0x2974cf[0x1]](function(){
var _0x505bcb=_0x54c588&&_0x54c588['apply'](this,arguments);
_0x505bcb&&_0x807a4e['isFunction'](_0x505bcb['promise'])?_0x505bcb['promise']()['progress'](_0x1e1d9b['notify'])['done'](_0x1e1d9b['resolve'])['fail'](_0x1e1d9b['reject']):_0x1e1d9b[_0x2974cf[0x0]+'With'](this,_0x54c588?[_0x505bcb]:arguments);

});

}),_0x12b19a=null;

})['promise']();

},'then':function(_0x57c04a,_0x3436e8,_0x2ae056){
function _0x5bff40(_0x6d7b52,_0x21253b,_0x4459b0,_0x497686){
return function(){
var _0x44784b=this,_0x3b3c6d=arguments,_0x29c6b3=function(){
var _0x10f05f,_0x24cc0c;
if(!(_0x6d7b52<_0x589d3e)){
if(_0x10f05f=_0x4459b0['apply'](_0x44784b,_0x3b3c6d),_0x10f05f===_0x21253b['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x24cc0c=_0x10f05f&&('object'==typeof _0x10f05f||'function'==typeof _0x10f05f)&&_0x10f05f['then'],_0x807a4e['isFunction'](_0x24cc0c)?_0x497686?_0x24cc0c['call'](_0x10f05f,_0x5bff40(_0x589d3e,_0x21253b,_0x3e4aec,_0x497686),_0x5bff40(_0x589d3e,_0x21253b,_0x428fc7,_0x497686)):(_0x589d3e++,_0x24cc0c['call'](_0x10f05f,_0x5bff40(_0x589d3e,_0x21253b,_0x3e4aec,_0x497686),_0x5bff40(_0x589d3e,_0x21253b,_0x428fc7,_0x497686),_0x5bff40(_0x589d3e,_0x21253b,_0x3e4aec,_0x21253b['notifyWith']))):(_0x4459b0!==_0x3e4aec&&(_0x44784b=void 0x0,_0x3b3c6d=[_0x10f05f]),(_0x497686||_0x21253b['resolveWith'])(_0x44784b,_0x3b3c6d));

}
},_0x4ea4cc=_0x497686?_0x29c6b3:function(){
try{
_0x29c6b3();

}catch(_0x533363){
_0x807a4e['Deferred']['exceptionHook']&&_0x807a4e['Deferred']['exceptionHook'](_0x533363,_0x4ea4cc['stackTrace']),_0x6d7b52+0x1>=_0x589d3e&&(_0x4459b0!==_0x428fc7&&(_0x44784b=void 0x0,_0x3b3c6d=[_0x533363]),_0x21253b['rejectWith'](_0x44784b,_0x3b3c6d));

}
};
_0x6d7b52?_0x4ea4cc():(_0x807a4e['Deferred']['getStackHook']&&(_0x4ea4cc['stackTrace']=_0x807a4e['Deferred']['getStackHook']()),_0x15a926['setTimeout'](_0x4ea4cc));

};

}var _0x589d3e=0x0;
return _0x807a4e['Deferred'](function(_0x3b49ad){
_0x5f9748[0x0][0x3]['add'](_0x5bff40(0x0,_0x3b49ad,_0x807a4e['isFunction'](_0x2ae056)?_0x2ae056:_0x3e4aec,_0x3b49ad['notifyWith'])),_0x5f9748[0x1][0x3]['add'](_0x5bff40(0x0,_0x3b49ad,_0x807a4e['isFunction'](_0x57c04a)?_0x57c04a:_0x3e4aec)),_0x5f9748[0x2][0x3]['add'](_0x5bff40(0x0,_0x3b49ad,_0x807a4e['isFunction'](_0x3436e8)?_0x3436e8:_0x428fc7));

})['promise']();

},'promise':function(_0x29de87){
return null!=_0x29de87?_0x807a4e['extend'](_0x29de87,_0x30a6b2):_0x30a6b2;

}
},_0x2e4386={

};
return _0x807a4e['each'](_0x5f9748,function(_0x1cf204,_0x2eb436){
var _0x57c64a=_0x2eb436[0x2],_0x483c1b=_0x2eb436[0x5];
_0x30a6b2[_0x2eb436[0x1]]=_0x57c64a['add'],_0x483c1b&&_0x57c64a['add'](function(){
_0x43a70f=_0x483c1b;

},_0x5f9748[0x3-_0x1cf204][0x2]['disable'],_0x5f9748[0x0][0x2]['lock']),_0x57c64a['add'](_0x2eb436[0x3]['fire']),_0x2e4386[_0x2eb436[0x0]]=function(){
return _0x2e4386[_0x2eb436[0x0]+'With'](this===_0x2e4386?void 0x0:this,arguments),this;

},_0x2e4386[_0x2eb436[0x0]+'With']=_0x57c64a['fireWith'];

}),_0x30a6b2['promise'](_0x2e4386),_0x43aaf4&&_0x43aaf4['call'](_0x2e4386,_0x2e4386),_0x2e4386;

},'when':function(_0x153a8b){
var _0x36e2f2=arguments['length'],_0xfc7a81=_0x36e2f2,_0x145918=Array(_0xfc7a81),_0x4ca1a0=_0x4afe01['call'](arguments),_0x4a63fc=_0x807a4e['Deferred'](),_0x3b03c7=function(_0xfe3ce1){
return function(_0x5aafb9){
_0x145918[_0xfe3ce1]=this,_0x4ca1a0[_0xfe3ce1]=0x1<arguments['length']?_0x4afe01['call'](arguments):_0x5aafb9,--_0x36e2f2||_0x4a63fc['resolveWith'](_0x145918,_0x4ca1a0);

};

};
if(0x1>=_0x36e2f2&&(_0x20b4ca(_0x153a8b,_0x4a63fc['done'](_0x3b03c7(_0xfc7a81))['resolve'],_0x4a63fc['reject'],!_0x36e2f2),'pending'===_0x4a63fc['state']()||_0x807a4e['isFunction'](_0x4ca1a0[_0xfc7a81]&&_0x4ca1a0[_0xfc7a81]['then'])))return _0x4a63fc['then']();
for(;
_0xfc7a81--;
)_0x20b4ca(_0x4ca1a0[_0xfc7a81],_0x3b03c7(_0xfc7a81),_0x4a63fc['reject']);
return _0x4a63fc['promise']();

}
});
var _0x22a2fd=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x807a4e['Deferred']['exceptionHook']=function(_0x3b531e,_0x5cd6e4){
_0x15a926['console']&&_0x15a926['console']['warn']&&_0x3b531e&&_0x22a2fd['test'](_0x3b531e['name'])&&_0x15a926['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x3b531e['message'],_0x3b531e['stack'],_0x5cd6e4);

},_0x807a4e['readyException']=function(_0x276a29){
_0x15a926['setTimeout'](function(){
throw _0x276a29;

});

};
var _0x529248=_0x807a4e['Deferred']();
_0x807a4e['fn']['ready']=function(_0x170002){
return _0x529248['then'](_0x170002)['catch'](function(_0x2967d5){
_0x807a4e['readyException'](_0x2967d5);

}),this;

},_0x807a4e['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x412ad1){
(!0x0===_0x412ad1?--_0x807a4e['readyWait']:_0x807a4e['isReady'])||(_0x807a4e['isReady']=!0x0,!0x0!==_0x412ad1&&0x0<--_0x807a4e['readyWait']||_0x529248['resolveWith'](_0x563cf7,[_0x807a4e]));

}
}),_0x807a4e['ready']['then']=_0x529248['then'],'complete'===_0x563cf7['readyState']||'loading'!==_0x563cf7['readyState']&&!_0x563cf7['documentElement']['doScroll']?_0x15a926['setTimeout'](_0x807a4e['ready']):(_0x563cf7['addEventListener']('DOMContentLoaded',_0x5de1c4),_0x15a926['addEventListener']('load',_0x5de1c4));
var _0x555451=function(_0x526ec1,_0x4b7b38,_0x4e6487,_0x3b87af,_0x11aabb,_0x3c54b2,_0xa55bb9){
var _0x5e742d=0x0,_0x15dde9=_0x526ec1['length'],_0x286daa=null==_0x4e6487;
if('object'===_0x807a4e['type'](_0x4e6487)){
for(_0x5e742d in(_0x11aabb=!0x0,_0x4e6487))_0x555451(_0x526ec1,_0x4b7b38,_0x5e742d,_0x4e6487[_0x5e742d],!0x0,_0x3c54b2,_0xa55bb9);

}else{
if(void 0x0!==_0x3b87af&&(_0x11aabb=!0x0,_0x807a4e['isFunction'](_0x3b87af)||(_0xa55bb9=!0x0),_0x286daa&&(_0xa55bb9?(_0x4b7b38['call'](_0x526ec1,_0x3b87af),_0x4b7b38=null):(_0x286daa=_0x4b7b38,_0x4b7b38=function(_0x2393ec,_0x251f8c,_0x5477b9){
return _0x286daa['call'](_0x807a4e(_0x2393ec),_0x5477b9);

})),_0x4b7b38)){
for(;
_0x5e742d<_0x15dde9;
_0x5e742d++)_0x4b7b38(_0x526ec1[_0x5e742d],_0x4e6487,_0xa55bb9?_0x3b87af:_0x3b87af['call'](_0x526ec1[_0x5e742d],_0x5e742d,_0x4b7b38(_0x526ec1[_0x5e742d],_0x4e6487)));

}
}return _0x11aabb?_0x526ec1:_0x286daa?_0x4b7b38['call'](_0x526ec1):_0x15dde9?_0x4b7b38(_0x526ec1[0x0],_0x4e6487):_0x3c54b2;

},_0x4c4413=function(_0x22f4e2){
return 0x1===_0x22f4e2['nodeType']||0x9===_0x22f4e2['nodeType']||!+_0x22f4e2['nodeType'];

};
_0x1870d0['uid']=0x1,_0x1870d0['prototype']={
'cache':function(_0x57f82d){
var _0x3680fd=_0x57f82d[this['expando']];
return _0x3680fd||(_0x3680fd={

},_0x4c4413(_0x57f82d)&&(_0x57f82d['nodeType']?_0x57f82d[this['expando']]=_0x3680fd:Object['defineProperty'](_0x57f82d,this['expando'],{
'value':_0x3680fd,'configurable':!0x0
}))),_0x3680fd;

},'set':function(_0x5d96dc,_0x9d9219,_0x2170e3){
var _0x40211c;
_0x5d96dc=this['cache'](_0x5d96dc);
if('string'==typeof _0x9d9219)_0x5d96dc[_0x807a4e['camelCase'](_0x9d9219)]=_0x2170e3;
else{
for(_0x40211c in _0x9d9219)_0x5d96dc[_0x807a4e['camelCase'](_0x40211c)]=_0x9d9219[_0x40211c];

}return _0x5d96dc;

},'get':function(_0xaa39c8,_0x200fe5){
return void 0x0===_0x200fe5?this['cache'](_0xaa39c8):_0xaa39c8[this['expando']]&&_0xaa39c8[this['expando']][_0x807a4e['camelCase'](_0x200fe5)];

},'access':function(_0x2e7228,_0x359129,_0x121ead){
return void 0x0===_0x359129||_0x359129&&'string'==typeof _0x359129&&void 0x0===_0x121ead?this['get'](_0x2e7228,_0x359129):(this['set'](_0x2e7228,_0x359129,_0x121ead),void 0x0!==_0x121ead?_0x121ead:_0x359129);

},'remove':function(_0xc8754e,_0x42dd2f){
var _0x586088,_0x4b40d7=_0xc8754e[this['expando']];
if(void 0x0!==_0x4b40d7){
if(void 0x0!==_0x42dd2f){
Array['isArray'](_0x42dd2f)?_0x42dd2f=_0x42dd2f['map'](_0x807a4e['camelCase']):(_0x42dd2f=_0x807a4e['camelCase'](_0x42dd2f),_0x42dd2f=_0x42dd2f in _0x4b40d7?[_0x42dd2f]:_0x42dd2f['match'](_0x4aefad)||[]);
for(_0x586088=_0x42dd2f['length'];
_0x586088--;
)delete _0x4b40d7[_0x42dd2f[_0x586088]];

}(void 0x0===_0x42dd2f||_0x807a4e['isEmptyObject'](_0x4b40d7))&&(_0xc8754e['nodeType']?_0xc8754e[this['expando']]=void 0x0:delete _0xc8754e[this['expando']]);

}
},'hasData':function(_0x587de6){
return _0x587de6=_0x587de6[this['expando']],void 0x0!==_0x587de6&&!_0x807a4e['isEmptyObject'](_0x587de6);

}
};
var _0x5eae6f=new _0x1870d0(),_0x2c2e32=new _0x1870d0(),_0x290dc4=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x936006=/[A-Z]/g;
_0x807a4e['extend']({
'hasData':function(_0x55f10e){
return _0x2c2e32['hasData'](_0x55f10e)||_0x5eae6f['hasData'](_0x55f10e);

},'data':function(_0x3784fa,_0x4d991a,_0x64f948){
return _0x2c2e32['access'](_0x3784fa,_0x4d991a,_0x64f948);

},'removeData':function(_0x173677,_0x177657){
_0x2c2e32['remove'](_0x173677,_0x177657);

},'_data':function(_0x55723e,_0x41a2cb,_0x2d6383){
return _0x5eae6f['access'](_0x55723e,_0x41a2cb,_0x2d6383);

},'_removeData':function(_0x31a551,_0x2695ff){
_0x5eae6f['remove'](_0x31a551,_0x2695ff);

}
}),_0x807a4e['fn']['extend']({
'data':function(_0xc4d7c,_0x558581){
var _0x5bbbfd,_0x5de639,_0x2d88f7,_0x5d4681=this[0x0],_0x1845eb=_0x5d4681&&_0x5d4681['attributes'];
if(void 0x0===_0xc4d7c){
if(this['length']&&(_0x2d88f7=_0x2c2e32['get'](_0x5d4681),0x1===_0x5d4681['nodeType']&&!_0x5eae6f['get'](_0x5d4681,'hasDataAttrs'))){
for(_0x5bbbfd=_0x1845eb['length'];
_0x5bbbfd--;
)_0x1845eb[_0x5bbbfd]&&(_0x5de639=_0x1845eb[_0x5bbbfd]['name'],0x0===_0x5de639['indexOf']('data-')&&(_0x5de639=_0x807a4e['camelCase'](_0x5de639['slice'](0x5)),_0x2e4b96(_0x5d4681,_0x5de639,_0x2d88f7[_0x5de639])));
_0x5eae6f['set'](_0x5d4681,'hasDataAttrs',!0x0);

}return _0x2d88f7;

}return'object'==typeof _0xc4d7c?this['each'](function(){
_0x2c2e32['set'](this,_0xc4d7c);

}):_0x555451(this,function(_0x172039){
var _0x101ee8;
if(_0x5d4681&&void 0x0===_0x172039){
if((_0x101ee8=_0x2c2e32['get'](_0x5d4681,_0xc4d7c),void 0x0!==_0x101ee8)||(_0x101ee8=_0x2e4b96(_0x5d4681,_0xc4d7c),void 0x0!==_0x101ee8))return _0x101ee8;

}else this['each'](function(){
_0x2c2e32['set'](this,_0xc4d7c,_0x172039);

});

},null,_0x558581,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x519b65){
return this['each'](function(){
_0x2c2e32['remove'](this,_0x519b65);

});

}
}),_0x807a4e['extend']({
'queue':function(_0x2f2b1f,_0x9dbfaf,_0x38fb72){
var _0xe5fc2b;
if(_0x2f2b1f)return _0x9dbfaf=(_0x9dbfaf||'fx')+'queue',_0xe5fc2b=_0x5eae6f['get'](_0x2f2b1f,_0x9dbfaf),_0x38fb72&&(!_0xe5fc2b||Array['isArray'](_0x38fb72)?_0xe5fc2b=_0x5eae6f['access'](_0x2f2b1f,_0x9dbfaf,_0x807a4e['makeArray'](_0x38fb72)):_0xe5fc2b['push'](_0x38fb72)),_0xe5fc2b||[];

},'dequeue':function(_0x3ff3f6,_0x27cedb){
_0x27cedb=_0x27cedb||'fx';
var _0x3dd515=_0x807a4e['queue'](_0x3ff3f6,_0x27cedb),_0x595562=_0x3dd515['length'],_0x136555=_0x3dd515['shift'](),_0x5e3b21=_0x807a4e['_queueHooks'](_0x3ff3f6,_0x27cedb),_0x1f01fa=function(){
_0x807a4e['dequeue'](_0x3ff3f6,_0x27cedb);

};
'inprogress'===_0x136555&&(_0x136555=_0x3dd515['shift'](),_0x595562--),_0x136555&&('fx'===_0x27cedb&&_0x3dd515['unshift']('inprogress'),delete _0x5e3b21['stop'],_0x136555['call'](_0x3ff3f6,_0x1f01fa,_0x5e3b21)),!_0x595562&&_0x5e3b21&&_0x5e3b21['empty']['fire']();

},'_queueHooks':function(_0x48f0d5,_0x2a756d){
var _0x1c7748=_0x2a756d+'queueHooks';
return _0x5eae6f['get'](_0x48f0d5,_0x1c7748)||_0x5eae6f['access'](_0x48f0d5,_0x1c7748,{
'empty':_0x807a4e['Callbacks']('once\x20memory')['add'](function(){
_0x5eae6f['remove'](_0x48f0d5,[_0x2a756d+'queue',_0x1c7748]);

})
});

}
}),_0x807a4e['fn']['extend']({
'queue':function(_0x8d1f2b,_0x46efdd){
var _0x38773d=0x2;
return'string'!=typeof _0x8d1f2b&&(_0x46efdd=_0x8d1f2b,_0x8d1f2b='fx',_0x38773d--),arguments['length']<_0x38773d?_0x807a4e['queue'](this[0x0],_0x8d1f2b):void 0x0===_0x46efdd?this:this['each'](function(){
var _0x449c42=_0x807a4e['queue'](this,_0x8d1f2b,_0x46efdd);
_0x807a4e['_queueHooks'](this,_0x8d1f2b),'fx'===_0x8d1f2b&&'inprogress'!==_0x449c42[0x0]&&_0x807a4e['dequeue'](this,_0x8d1f2b);

});

},'dequeue':function(_0x296265){
return this['each'](function(){
_0x807a4e['dequeue'](this,_0x296265);

});

},'clearQueue':function(_0x17e73f){
return this['queue'](_0x17e73f||'fx',[]);

},'promise':function(_0x4cd07d,_0x5b70ae){
var _0x35cd96,_0x445d32=0x1,_0x44f9c0=_0x807a4e['Deferred'](),_0x209882=this,_0x374e6b=this['length'],_0x19b493=function(){
--_0x445d32||_0x44f9c0['resolveWith'](_0x209882,[_0x209882]);

};
'string'!=typeof _0x4cd07d&&(_0x5b70ae=_0x4cd07d,_0x4cd07d=void 0x0);
for(_0x4cd07d=_0x4cd07d||'fx';
_0x374e6b--;
)(_0x35cd96=_0x5eae6f['get'](_0x209882[_0x374e6b],_0x4cd07d+'queueHooks'))&&_0x35cd96['empty']&&(_0x445d32++,_0x35cd96['empty']['add'](_0x19b493));
return _0x19b493(),_0x44f9c0['promise'](_0x5b70ae);

}
});
var _0x51dc92=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x583c2a=RegExp('^(?:([+-])=|)('+_0x51dc92+')([a-z%]*)$','i'),_0x388e7d=['Top','Right','Bottom','Left'],_0x361d49=function(_0x21e93f,_0x4cfa1a){
return _0x21e93f=_0x4cfa1a||_0x21e93f,'none'===_0x21e93f['style']['display']||''===_0x21e93f['style']['display']&&_0x807a4e['contains'](_0x21e93f['ownerDocument'],_0x21e93f)&&'none'===_0x807a4e['css'](_0x21e93f,'display');

},_0x54b733=function(_0xe6531b,_0x547595,_0x9f3701,_0x5cd92d){
var _0x520a2f,_0xa56725={

};
for(_0x520a2f in _0x547595)_0xa56725[_0x520a2f]=_0xe6531b['style'][_0x520a2f],_0xe6531b['style'][_0x520a2f]=_0x547595[_0x520a2f];
_0x9f3701=_0x9f3701['apply'](_0xe6531b,_0x5cd92d||[]);
for(_0x520a2f in _0x547595)_0xe6531b['style'][_0x520a2f]=_0xa56725[_0x520a2f];
return _0x9f3701;

},_0x386abe={

};
_0x807a4e['fn']['extend']({
'show':function(){
return _0x46b498(this,!0x0);

},'hide':function(){
return _0x46b498(this);

},'toggle':function(_0x2d1544){
return'boolean'==typeof _0x2d1544?_0x2d1544?this['show']():this['hide']():this['each'](function(){
_0x361d49(this)?_0x807a4e(this)['show']():_0x807a4e(this)['hide']();

});

}
});
var _0x2e8652=/^(?:checkbox|radio)$/i,_0x4b7c1d=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x261a77=/^$|\/(?:java|ecma)script/i,_0x18957a={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x18957a['optgroup']=_0x18957a['option'],_0x18957a['tbody']=_0x18957a['tfoot']=_0x18957a['colgroup']=_0x18957a['caption']=_0x18957a['thead'],_0x18957a['th']=_0x18957a['td'];
var _0x20aba0=/<|&#?\w+;
/,_0x3734ec=_0x563cf7['createDocumentFragment']()['appendChild'](_0x563cf7['createElement']('div')),_0x20f5f6=_0x563cf7['createElement']('input');
_0x20f5f6['setAttribute']('type','radio'),_0x20f5f6['setAttribute']('checked','checked'),_0x20f5f6['setAttribute']('name','t'),_0x3734ec['appendChild'](_0x20f5f6),_0x4610f9['checkClone']=_0x3734ec['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x3734ec['innerHTML']='<textarea>x</textarea>',_0x4610f9['noCloneChecked']=!!_0x3734ec['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x3ceb40=_0x563cf7['documentElement'],_0x292274=/^key/,_0x4829ae=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x1c112d=/^([^.]*)(?:\.(.+)|)/;
_0x807a4e['event']={
'global':{

},'add':function(_0x34615a,_0x16ec4d,_0x2e3b82,_0x324af0,_0x2e1aa9){
var _0x4ab513,_0x45c2da,_0x58466a,_0x5a8d8a,_0x3ce5f0,_0x59ca63,_0x10d7e4,_0x356597,_0x1983c7,_0x25c3b9;
if(_0x3ce5f0=_0x5eae6f['get'](_0x34615a)){
_0x2e3b82['handler']&&(_0x4ab513=_0x2e3b82,_0x2e3b82=_0x4ab513['handler'],_0x2e1aa9=_0x4ab513['selector']),_0x2e1aa9&&_0x807a4e['find']['matchesSelector'](_0x3ceb40,_0x2e1aa9),_0x2e3b82['guid']||(_0x2e3b82['guid']=_0x807a4e['guid']++),(_0x5a8d8a=_0x3ce5f0['events'])||(_0x5a8d8a=_0x3ce5f0['events']={

}),(_0x45c2da=_0x3ce5f0['handle'])||(_0x45c2da=_0x3ce5f0['handle']=function(_0x5de821){
return'undefined'!=typeof _0x807a4e&&_0x807a4e['event']['triggered']!==_0x5de821['type']?_0x807a4e['event']['dispatch']['apply'](_0x34615a,arguments):void 0x0;

}),_0x16ec4d=(_0x16ec4d||'')['match'](_0x4aefad)||[''];
for(_0x3ce5f0=_0x16ec4d['length'];
_0x3ce5f0--;
)_0x58466a=_0x1c112d['exec'](_0x16ec4d[_0x3ce5f0])||[],_0x1983c7=_0x25c3b9=_0x58466a[0x1],_0x58466a=(_0x58466a[0x2]||'')['split']('.')['sort'](),_0x1983c7&&(_0x10d7e4=_0x807a4e['event']['special'][_0x1983c7]||{

},_0x1983c7=(_0x2e1aa9?_0x10d7e4['delegateType']:_0x10d7e4['bindType'])||_0x1983c7,_0x10d7e4=_0x807a4e['event']['special'][_0x1983c7]||{

},_0x59ca63=_0x807a4e['extend']({
'type':_0x1983c7,'origType':_0x25c3b9,'data':_0x324af0,'handler':_0x2e3b82,'guid':_0x2e3b82['guid'],'selector':_0x2e1aa9,'needsContext':_0x2e1aa9&&_0x807a4e['expr']['match']['needsContext']['test'](_0x2e1aa9),'namespace':_0x58466a['join']('.')
},_0x4ab513),(_0x356597=_0x5a8d8a[_0x1983c7])||(_0x356597=_0x5a8d8a[_0x1983c7]=[],_0x356597['delegateCount']=0x0,_0x10d7e4['setup']&&!0x1!==_0x10d7e4['setup']['call'](_0x34615a,_0x324af0,_0x58466a,_0x45c2da)||_0x34615a['addEventListener']&&_0x34615a['addEventListener'](_0x1983c7,_0x45c2da)),_0x10d7e4['add']&&(_0x10d7e4['add']['call'](_0x34615a,_0x59ca63),_0x59ca63['handler']['guid']||(_0x59ca63['handler']['guid']=_0x2e3b82['guid'])),_0x2e1aa9?_0x356597['splice'](_0x356597['delegateCount']++,0x0,_0x59ca63):_0x356597['push'](_0x59ca63),_0x807a4e['event']['global'][_0x1983c7]=!0x0);

}
},'remove':function(_0x222923,_0x165eff,_0x438f65,_0x2cc4fd,_0x449c53){
var _0x540dd7,_0x2bd119,_0x3c612e,_0x3448ce,_0x4f8c0c,_0xc355b5,_0x903854,_0x54d3e3,_0x3b9da4,_0x378590,_0x905931,_0x4a008b=_0x5eae6f['hasData'](_0x222923)&&_0x5eae6f['get'](_0x222923);
if(_0x4a008b&&(_0x3448ce=_0x4a008b['events'])){
_0x165eff=(_0x165eff||'')['match'](_0x4aefad)||[''];
for(_0x4f8c0c=_0x165eff['length'];
_0x4f8c0c--;
)if(_0x3c612e=_0x1c112d['exec'](_0x165eff[_0x4f8c0c])||[],_0x3b9da4=_0x905931=_0x3c612e[0x1],_0x378590=(_0x3c612e[0x2]||'')['split']('.')['sort'](),_0x3b9da4){
_0x903854=_0x807a4e['event']['special'][_0x3b9da4]||{

},_0x3b9da4=(_0x2cc4fd?_0x903854['delegateType']:_0x903854['bindType'])||_0x3b9da4,_0x54d3e3=_0x3448ce[_0x3b9da4]||[],_0x3c612e=_0x3c612e[0x2]&&RegExp('(^|\x5c.)'+_0x378590['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x2bd119=_0x540dd7=_0x54d3e3['length'];
_0x540dd7--;
)_0xc355b5=_0x54d3e3[_0x540dd7],!_0x449c53&&_0x905931!==_0xc355b5['origType']||_0x438f65&&_0x438f65['guid']!==_0xc355b5['guid']||_0x3c612e&&!_0x3c612e['test'](_0xc355b5['namespace'])||_0x2cc4fd&&_0x2cc4fd!==_0xc355b5['selector']&&('**'!==_0x2cc4fd||!_0xc355b5['selector'])||(_0x54d3e3['splice'](_0x540dd7,0x1),_0xc355b5['selector']&&_0x54d3e3['delegateCount']--,_0x903854['remove']&&_0x903854['remove']['call'](_0x222923,_0xc355b5));
_0x2bd119&&!_0x54d3e3['length']&&(_0x903854['teardown']&&!0x1!==_0x903854['teardown']['call'](_0x222923,_0x378590,_0x4a008b['handle'])||_0x807a4e['removeEvent'](_0x222923,_0x3b9da4,_0x4a008b['handle']),delete _0x3448ce[_0x3b9da4]);

}else{
for(_0x3b9da4 in _0x3448ce)_0x807a4e['event']['remove'](_0x222923,_0x3b9da4+_0x165eff[_0x4f8c0c],_0x438f65,_0x2cc4fd,!0x0);

}_0x807a4e['isEmptyObject'](_0x3448ce)&&_0x5eae6f['remove'](_0x222923,'handle\x20events');

}
},'dispatch':function(_0x2220c3){
var _0x1bcf64=_0x807a4e['event']['fix'](_0x2220c3),_0x5d5fc9,_0x4a19a2,_0x5940b9,_0x23b027,_0x40f21f,_0x29cc76,_0x5660d2=Array(arguments['length']);
_0x4a19a2=(_0x5eae6f['get'](this,'events')||{

})[_0x1bcf64['type']]||[];
var _0x127ee2=_0x807a4e['event']['special'][_0x1bcf64['type']]||{

};
_0x5660d2[0x0]=_0x1bcf64;
for(_0x5d5fc9=0x1;
_0x5d5fc9<arguments['length'];
_0x5d5fc9++)_0x5660d2[_0x5d5fc9]=arguments[_0x5d5fc9];
if(_0x1bcf64['delegateTarget']=this,!_0x127ee2['preDispatch']||!0x1!==_0x127ee2['preDispatch']['call'](this,_0x1bcf64)){
_0x29cc76=_0x807a4e['event']['handlers']['call'](this,_0x1bcf64,_0x4a19a2);
for(_0x5d5fc9=0x0;
(_0x23b027=_0x29cc76[_0x5d5fc9++])&&!_0x1bcf64['isPropagationStopped']();
){
_0x1bcf64['currentTarget']=_0x23b027['elem'];
for(_0x4a19a2=0x0;
(_0x40f21f=_0x23b027['handlers'][_0x4a19a2++])&&!_0x1bcf64['isImmediatePropagationStopped']();
)_0x1bcf64['rnamespace']&&!_0x1bcf64['rnamespace']['test'](_0x40f21f['namespace'])||(_0x1bcf64['handleObj']=_0x40f21f,_0x1bcf64['data']=_0x40f21f['data'],_0x5940b9=((_0x807a4e['event']['special'][_0x40f21f['origType']]||{

})['handle']||_0x40f21f['handler'])['apply'](_0x23b027['elem'],_0x5660d2),void 0x0!==_0x5940b9&&!0x1===(_0x1bcf64['result']=_0x5940b9)&&(_0x1bcf64['preventDefault'](),_0x1bcf64['stopPropagation']()));

}return _0x127ee2['postDispatch']&&_0x127ee2['postDispatch']['call'](this,_0x1bcf64),_0x1bcf64['result'];

}
},'handlers':function(_0x4d083a,_0x38251f){
var _0x17b0de,_0xacd76e,_0x5b242d,_0x3d32aa,_0x5abca2,_0x10c2b3=[],_0x3d5130=_0x38251f['delegateCount'],_0x50541d=_0x4d083a['target'];
if(_0x3d5130&&_0x50541d['nodeType']&&!('click'===_0x4d083a['type']&&0x1<=_0x4d083a['button'])){
for(;
_0x50541d!==this;
_0x50541d=_0x50541d['parentNode']||this)if(0x1===_0x50541d['nodeType']&&('click'!==_0x4d083a['type']||!0x0!==_0x50541d['disabled'])){
_0x3d32aa=[],_0x5abca2={

};
for(_0x17b0de=0x0;
_0x17b0de<_0x3d5130;
_0x17b0de++)_0xacd76e=_0x38251f[_0x17b0de],_0x5b242d=_0xacd76e['selector']+'\x20',void 0x0===_0x5abca2[_0x5b242d]&&(_0x5abca2[_0x5b242d]=_0xacd76e['needsContext']?-0x1<_0x807a4e(_0x5b242d,this)['index'](_0x50541d):_0x807a4e['find'](_0x5b242d,this,null,[_0x50541d])['length']),_0x5abca2[_0x5b242d]&&_0x3d32aa['push'](_0xacd76e);
_0x3d32aa['length']&&_0x10c2b3['push']({
'elem':_0x50541d,'handlers':_0x3d32aa
});

}
}return _0x50541d=this,_0x3d5130<_0x38251f['length']&&_0x10c2b3['push']({
'elem':_0x50541d,'handlers':_0x38251f['slice'](_0x3d5130)
}),_0x10c2b3;

},'addProp':function(_0x32a6e0,_0x1504ca){
Object['defineProperty'](_0x807a4e['Event']['prototype'],_0x32a6e0,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x807a4e['isFunction'](_0x1504ca)?function(){
if(this['originalEvent'])return _0x1504ca(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x32a6e0];

},'set':function(_0x26a154){
Object['defineProperty'](this,_0x32a6e0,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x26a154
});

}
});

},'fix':function(_0x3eb6bf){
return _0x3eb6bf[_0x807a4e['expando']]?_0x3eb6bf:new _0x807a4e['Event'](_0x3eb6bf);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x39abab()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x39abab()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x219b21(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x201b1b){
return _0x219b21(_0x201b1b['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x57aa32){
void 0x0!==_0x57aa32['result']&&_0x57aa32['originalEvent']&&(_0x57aa32['originalEvent']['returnValue']=_0x57aa32['result']);

}
}
}
},_0x807a4e['removeEvent']=function(_0x13e463,_0x1a4adf,_0x478427){
_0x13e463['removeEventListener']&&_0x13e463['removeEventListener'](_0x1a4adf,_0x478427);

},_0x807a4e['Event']=function(_0x22663d,_0x5a9120){
return this instanceof _0x807a4e['Event']?(_0x22663d&&_0x22663d['type']?(this['originalEvent']=_0x22663d,this['type']=_0x22663d['type'],this['isDefaultPrevented']=_0x22663d['defaultPrevented']||void 0x0===_0x22663d['defaultPrevented']&&!0x1===_0x22663d['returnValue']?_0x165498:_0x2f4391,this['target']=_0x22663d['target']&&0x3===_0x22663d['target']['nodeType']?_0x22663d['target']['parentNode']:_0x22663d['target'],this['currentTarget']=_0x22663d['currentTarget'],this['relatedTarget']=_0x22663d['relatedTarget']):this['type']=_0x22663d,_0x5a9120&&_0x807a4e['extend'](this,_0x5a9120),this['timeStamp']=_0x22663d&&_0x22663d['timeStamp']||_0x807a4e['now'](),void(this[_0x807a4e['expando']]=!0x0)):new _0x807a4e['Event'](_0x22663d,_0x5a9120);

},_0x807a4e['Event']['prototype']={
'constructor':_0x807a4e['Event'],'isDefaultPrevented':_0x2f4391,'isPropagationStopped':_0x2f4391,'isImmediatePropagationStopped':_0x2f4391,'isSimulated':!0x1,'preventDefault':function(){
var _0x2a6d38=this['originalEvent'];
this['isDefaultPrevented']=_0x165498,_0x2a6d38&&!this['isSimulated']&&_0x2a6d38['preventDefault']();

},'stopPropagation':function(){
var _0x6f16e4=this['originalEvent'];
this['isPropagationStopped']=_0x165498,_0x6f16e4&&!this['isSimulated']&&_0x6f16e4['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x25637a=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x165498,_0x25637a&&!this['isSimulated']&&_0x25637a['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x807a4e['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x3bcd24){
var _0x18f019=_0x3bcd24['button'];
return null==_0x3bcd24['which']&&_0x292274['test'](_0x3bcd24['type'])?null!=_0x3bcd24['charCode']?_0x3bcd24['charCode']:_0x3bcd24['keyCode']:!_0x3bcd24['which']&&void 0x0!==_0x18f019&&_0x4829ae['test'](_0x3bcd24['type'])?0x1&_0x18f019?0x1:0x2&_0x18f019?0x3:0x4&_0x18f019?0x2:0x0:_0x3bcd24['which'];

}
},_0x807a4e['event']['addProp']),_0x807a4e['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x3c3d72,_0x49257e){
_0x807a4e['event']['special'][_0x3c3d72]={
'delegateType':_0x49257e,'bindType':_0x49257e,'handle':function(_0x196821){
var _0x221f4a,_0x2c0233=_0x196821['relatedTarget'],_0x5db1e3=_0x196821['handleObj'];
return _0x2c0233&&(_0x2c0233===this||_0x807a4e['contains'](this,_0x2c0233))||(_0x196821['type']=_0x5db1e3['origType'],_0x221f4a=_0x5db1e3['handler']['apply'](this,arguments),_0x196821['type']=_0x49257e),_0x221f4a;

}
};

}),_0x807a4e['fn']['extend']({
'on':function(_0x74d1da,_0x251dde,_0xd1d607,_0x2c464c){
return _0x4f851d(this,_0x74d1da,_0x251dde,_0xd1d607,_0x2c464c);

},'one':function(_0x314d35,_0x409f7f,_0x209631,_0x5e1570){
return _0x4f851d(this,_0x314d35,_0x409f7f,_0x209631,_0x5e1570,0x1);

},'off':function(_0x1b462a,_0x5680ed,_0x5443a7){
var _0x333ec1,_0x18be31;
if(_0x1b462a&&_0x1b462a['preventDefault']&&_0x1b462a['handleObj'])return _0x333ec1=_0x1b462a['handleObj'],_0x807a4e(_0x1b462a['delegateTarget'])['off'](_0x333ec1['namespace']?_0x333ec1['origType']+'.'+_0x333ec1['namespace']:_0x333ec1['origType'],_0x333ec1['selector'],_0x333ec1['handler']),this;
if('object'==typeof _0x1b462a){
for(_0x18be31 in _0x1b462a)this['off'](_0x18be31,_0x5680ed,_0x1b462a[_0x18be31]);
return this;

}return!0x1!==_0x5680ed&&'function'!=typeof _0x5680ed||(_0x5443a7=_0x5680ed,_0x5680ed=void 0x0),!0x1===_0x5443a7&&(_0x5443a7=_0x2f4391),this['each'](function(){
_0x807a4e['event']['remove'](this,_0x1b462a,_0x5443a7,_0x5680ed);

});

}
});
var _0x171fc7=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x47d959=/<script|<style|<link/i,_0x2299c1=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x311fc7=/^true\/(.*)/,_0x17dc69=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x807a4e['extend']({
'htmlPrefilter':function(_0x230525){
return _0x230525['replace'](_0x171fc7,'<$1></$2>');

},'clone':function(_0x3e0348,_0x3f7062,_0x1dbbf5){
var _0x4db2b6,_0x486691,_0xc9aee6,_0x2ee972,_0x153ce5=_0x3e0348['cloneNode'](!0x0),_0x5dd1e1=_0x807a4e['contains'](_0x3e0348['ownerDocument'],_0x3e0348);
if(!_0x4610f9['noCloneChecked']&&!(0x1!==_0x3e0348['nodeType']&&0xb!==_0x3e0348['nodeType']||_0x807a4e['isXMLDoc'](_0x3e0348))){
_0x2ee972=_0x57a33e(_0x153ce5),_0xc9aee6=_0x57a33e(_0x3e0348),_0x4db2b6=0x0;
for(_0x486691=_0xc9aee6['length'];
_0x4db2b6<_0x486691;
_0x4db2b6++){
var _0xf7155d=_0xc9aee6[_0x4db2b6],_0x4410a5=_0x2ee972[_0x4db2b6],_0xf4690a=_0x4410a5['nodeName']['toLowerCase']();
'input'===_0xf4690a&&_0x2e8652['test'](_0xf7155d['type'])?_0x4410a5['checked']=_0xf7155d['checked']:'input'!==_0xf4690a&&'textarea'!==_0xf4690a||(_0x4410a5['defaultValue']=_0xf7155d['defaultValue']);

}
}if(_0x3f7062){
if(_0x1dbbf5){
_0xc9aee6=_0xc9aee6||_0x57a33e(_0x3e0348),_0x2ee972=_0x2ee972||_0x57a33e(_0x153ce5),_0x4db2b6=0x0;
for(_0x486691=_0xc9aee6['length'];
_0x4db2b6<_0x486691;
_0x4db2b6++)_0x2e05bd(_0xc9aee6[_0x4db2b6],_0x2ee972[_0x4db2b6]);

}else _0x2e05bd(_0x3e0348,_0x153ce5);

}return _0x2ee972=_0x57a33e(_0x153ce5,'script'),0x0<_0x2ee972['length']&&_0x5b307a(_0x2ee972,!_0x5dd1e1&&_0x57a33e(_0x3e0348,'script')),_0x153ce5;

},'cleanData':function(_0x112226){
for(var _0x2de2bb,_0x24cc76,_0xd09e56,_0x56e05d=_0x807a4e['event']['special'],_0x173a95=0x0;
void 0x0!==(_0x24cc76=_0x112226[_0x173a95]);
_0x173a95++)if(_0x4c4413(_0x24cc76)){
if(_0x2de2bb=_0x24cc76[_0x5eae6f['expando']]){
if(_0x2de2bb['events']){
for(_0xd09e56 in _0x2de2bb['events'])_0x56e05d[_0xd09e56]?_0x807a4e['event']['remove'](_0x24cc76,_0xd09e56):_0x807a4e['removeEvent'](_0x24cc76,_0xd09e56,_0x2de2bb['handle']);

}_0x24cc76[_0x5eae6f['expando']]=void 0x0;

}_0x24cc76[_0x2c2e32['expando']]&&(_0x24cc76[_0x2c2e32['expando']]=void 0x0);

}
}
}),_0x807a4e['fn']['extend']({
'detach':function(_0x5c476f){
return _0x192e33(this,_0x5c476f,!0x0);

},'remove':function(_0x68c45e){
return _0x192e33(this,_0x68c45e);

},'text':function(_0x5270df){
return _0x555451(this,function(_0x31822c){
return void 0x0===_0x31822c?_0x807a4e['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x31822c);

});

},null,_0x5270df,arguments['length']);

},'append':function(){
return _0x95df3a(this,arguments,function(_0x2b7920){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x394c22(this,_0x2b7920)['appendChild'](_0x2b7920);

});

},'prepend':function(){
return _0x95df3a(this,arguments,function(_0x4eacd7){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x2a5748=_0x394c22(this,_0x4eacd7);
_0x2a5748['insertBefore'](_0x4eacd7,_0x2a5748['firstChild']);

}
});

},'before':function(){
return _0x95df3a(this,arguments,function(_0x244112){
this['parentNode']&&this['parentNode']['insertBefore'](_0x244112,this);

});

},'after':function(){
return _0x95df3a(this,arguments,function(_0x312a97){
this['parentNode']&&this['parentNode']['insertBefore'](_0x312a97,this['nextSibling']);

});

},'empty':function(){
for(var _0xd8f193,_0x70a2b3=0x0;
null!=(_0xd8f193=this[_0x70a2b3]);
_0x70a2b3++)0x1===_0xd8f193['nodeType']&&(_0x807a4e['cleanData'](_0x57a33e(_0xd8f193,!0x1)),_0xd8f193['textContent']='');
return this;

},'clone':function(_0x2898d9,_0x32d6bb){
return _0x2898d9=null!=_0x2898d9&&_0x2898d9,_0x32d6bb=null==_0x32d6bb?_0x2898d9:_0x32d6bb,this['map'](function(){
return _0x807a4e['clone'](this,_0x2898d9,_0x32d6bb);

});

},'html':function(_0x3a9eeb){
return _0x555451(this,function(_0x1e0bc7){
var _0x47edd2=this[0x0]||{

},_0x3abaf4=0x0,_0x22c94d=this['length'];
if(void 0x0===_0x1e0bc7&&0x1===_0x47edd2['nodeType'])return _0x47edd2['innerHTML'];
if('string'==typeof _0x1e0bc7&&!_0x47d959['test'](_0x1e0bc7)&&!_0x18957a[(_0x4b7c1d['exec'](_0x1e0bc7)||['',''])[0x1]['toLowerCase']()]){
_0x1e0bc7=_0x807a4e['htmlPrefilter'](_0x1e0bc7);
try{
for(;
_0x3abaf4<_0x22c94d;
_0x3abaf4++)_0x47edd2=this[_0x3abaf4]||{

},0x1===_0x47edd2['nodeType']&&(_0x807a4e['cleanData'](_0x57a33e(_0x47edd2,!0x1)),_0x47edd2['innerHTML']=_0x1e0bc7);
_0x47edd2=0x0;

}catch(_0x14bdcd){

}
}_0x47edd2&&this['empty']()['append'](_0x1e0bc7);

},null,_0x3a9eeb,arguments['length']);

},'replaceWith':function(){
var _0x2cc4d3=[];
return _0x95df3a(this,arguments,function(_0x237d46){
var _0x4f8bad=this['parentNode'];
0x0>_0x807a4e['inArray'](this,_0x2cc4d3)&&(_0x807a4e['cleanData'](_0x57a33e(this)),_0x4f8bad&&_0x4f8bad['replaceChild'](_0x237d46,this));

},_0x2cc4d3);

}
}),_0x807a4e['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0xb740d9,_0x4227eb){
_0x807a4e['fn'][_0xb740d9]=function(_0x5e9204){
for(var _0x78f847=[],_0x209a66=_0x807a4e(_0x5e9204),_0x22359a=_0x209a66['length']-0x1,_0x23c24b=0x0;
_0x23c24b<=_0x22359a;
_0x23c24b++)_0x5e9204=_0x23c24b===_0x22359a?this:this['clone'](!0x0),_0x807a4e(_0x209a66[_0x23c24b])[_0x4227eb](_0x5e9204),_0x7c7d55['apply'](_0x78f847,_0x5e9204['get']());
return this['pushStack'](_0x78f847);

};

});
var _0x587b1c=/^margin/,_0x4b7405=RegExp('^('+_0x51dc92+')(?!px)[a-z%]+$','i'),_0x4f2d74=function(_0x237f57){
var _0x1b0db9=_0x237f57['ownerDocument']['defaultView'];
return _0x1b0db9&&_0x1b0db9['opener']||(_0x1b0db9=_0x15a926),_0x1b0db9['getComputedStyle'](_0x237f57);

},_0x532364=function(){
if(_0x39ef20){
_0x39ef20['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x39ef20['innerHTML']='',_0x3ceb40['appendChild'](_0x863722);
var _0x53fa62=_0x15a926['getComputedStyle'](_0x39ef20);
_0x76fa4c='1%'!==_0x53fa62['top'],_0x15c097='2px'===_0x53fa62['marginLeft'],_0x2c48ec='4px'===_0x53fa62['width'],_0x39ef20['style']['marginRight']='50%',_0x3fabda='4px'===_0x53fa62['marginRight'],_0x3ceb40['removeChild'](_0x863722),_0x39ef20=null;

}
},_0x76fa4c,_0x2c48ec,_0x3fabda,_0x15c097,_0x863722=_0x563cf7['createElement']('div'),_0x39ef20=_0x563cf7['createElement']('div');
_0x39ef20['style']&&(_0x39ef20['style']['backgroundClip']='content-box',_0x39ef20['cloneNode'](!0x0)['style']['backgroundClip']='',_0x4610f9['clearCloneStyle']='content-box'===_0x39ef20['style']['backgroundClip'],_0x863722['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x863722['appendChild'](_0x39ef20),_0x807a4e['extend'](_0x4610f9,{
'pixelPosition':function(){
return _0x532364(),_0x76fa4c;

},'boxSizingReliable':function(){
return _0x532364(),_0x2c48ec;

},'pixelMarginRight':function(){
return _0x532364(),_0x3fabda;

},'reliableMarginLeft':function(){
return _0x532364(),_0x15c097;

}
})),!0x0;
var _0x4fcbe7=/^(none|table(?!-c[ea]).+)/,_0x12a9c1=/^--/,_0x48c9c2={
'position':'absolute','visibility':'hidden','display':'block'
},_0x1091c8={
'letterSpacing':'0','fontWeight':'400'
},_0x5bc1a0=['Webkit','Moz','ms'],_0x355dd1=_0x563cf7['createElement']('div')['style'];
_0x807a4e['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x3f0602,_0x5c1cc4){
if(_0x5c1cc4){
var _0x1923b0=_0x51fd64(_0x3f0602,'opacity');
return''===_0x1923b0?'1':_0x1923b0;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x3f6cc0,_0x16b769,_0x43c724,_0x5110ae){
if(_0x3f6cc0&&0x3!==_0x3f6cc0['nodeType']&&0x8!==_0x3f6cc0['nodeType']&&_0x3f6cc0['style']){
var _0x457f97,_0x216c54,_0x378818,_0x1f6f17=_0x807a4e['camelCase'](_0x16b769),_0x1f1861=_0x12a9c1['test'](_0x16b769),_0x51224a=_0x3f6cc0['style'];
return _0x1f1861||(_0x16b769=_0x4d4fc6(_0x1f6f17)),_0x378818=_0x807a4e['cssHooks'][_0x16b769]||_0x807a4e['cssHooks'][_0x1f6f17],void 0x0===_0x43c724?_0x378818&&'get'in _0x378818&&void 0x0!==(_0x457f97=_0x378818['get'](_0x3f6cc0,!0x1,_0x5110ae))?_0x457f97:_0x51224a[_0x16b769]:(_0x216c54=typeof _0x43c724,'string'===_0x216c54&&(_0x457f97=_0x583c2a['exec'](_0x43c724))&&_0x457f97[0x1]&&(_0x43c724=_0x5c4028(_0x3f6cc0,_0x16b769,_0x457f97),_0x216c54='number'),null!=_0x43c724&&_0x43c724===_0x43c724&&('number'===_0x216c54&&(_0x43c724+=_0x457f97&&_0x457f97[0x3]||(_0x807a4e['cssNumber'][_0x1f6f17]?'':'px')),_0x4610f9['clearCloneStyle']||''!==_0x43c724||0x0!==_0x16b769['indexOf']('background')||(_0x51224a[_0x16b769]='inherit'),_0x378818&&'set'in _0x378818&&void 0x0===(_0x43c724=_0x378818['set'](_0x3f6cc0,_0x43c724,_0x5110ae))||(_0x1f1861?_0x51224a['setProperty'](_0x16b769,_0x43c724):_0x51224a[_0x16b769]=_0x43c724)),void 0x0);

}
},'css':function(_0x46aee4,_0x29409b,_0x7532ff,_0x89e058){
var _0x703da1,_0x2bfc64,_0x19e288,_0x4d8082=_0x807a4e['camelCase'](_0x29409b);
return _0x12a9c1['test'](_0x29409b)||(_0x29409b=_0x4d4fc6(_0x4d8082)),_0x19e288=_0x807a4e['cssHooks'][_0x29409b]||_0x807a4e['cssHooks'][_0x4d8082],_0x19e288&&'get'in _0x19e288&&(_0x703da1=_0x19e288['get'](_0x46aee4,!0x0,_0x7532ff)),void 0x0===_0x703da1&&(_0x703da1=_0x51fd64(_0x46aee4,_0x29409b,_0x89e058)),'normal'===_0x703da1&&_0x29409b in _0x1091c8&&(_0x703da1=_0x1091c8[_0x29409b]),''===_0x7532ff||_0x7532ff?(_0x2bfc64=parseFloat(_0x703da1),!0x0===_0x7532ff||isFinite(_0x2bfc64)?_0x2bfc64||0x0:_0x703da1):_0x703da1;

}
}),_0x807a4e['each'](['height','width'],function(_0x126654,_0x340eeb){
_0x807a4e['cssHooks'][_0x340eeb]={
'get':function(_0x2c59e4,_0x92a79a,_0x7d5cf5){
if(_0x92a79a)return!_0x4fcbe7['test'](_0x807a4e['css'](_0x2c59e4,'display'))||_0x2c59e4['getClientRects']()['length']&&_0x2c59e4['getBoundingClientRect']()['width']?_0x5b9411(_0x2c59e4,_0x340eeb,_0x7d5cf5):_0x54b733(_0x2c59e4,_0x48c9c2,function(){
return _0x5b9411(_0x2c59e4,_0x340eeb,_0x7d5cf5);

});

},'set':function(_0x335a0d,_0x4c95e5,_0x2120c9){
var _0x418b85,_0xf06254=_0x2120c9&&_0x4f2d74(_0x335a0d);
return _0x2120c9=_0x2120c9&&_0x5ad74f(_0x335a0d,_0x340eeb,_0x2120c9,'border-box'===_0x807a4e['css'](_0x335a0d,'boxSizing',!0x1,_0xf06254),_0xf06254),(_0x2120c9&&(_0x418b85=_0x583c2a['exec'](_0x4c95e5))&&'px'!==(_0x418b85[0x3]||'px')&&(_0x335a0d['style'][_0x340eeb]=_0x4c95e5,_0x4c95e5=_0x807a4e['css'](_0x335a0d,_0x340eeb)),_0x1eea00(_0x335a0d,_0x4c95e5,_0x2120c9));

}
};

}),_0x807a4e['cssHooks']['marginLeft']=_0x5a119a(_0x4610f9['reliableMarginLeft'],function(_0x3200a7,_0x151f16){
if(_0x151f16)return(parseFloat(_0x51fd64(_0x3200a7,'marginLeft'))||_0x3200a7['getBoundingClientRect']()['left']-_0x54b733(_0x3200a7,{
'marginLeft':0x0
},function(){
return _0x3200a7['getBoundingClientRect']()['left'];

}))+'px';

}),_0x807a4e['each']({
'margin':'','padding':'','border':'Width'
},function(_0x3840af,_0xe8035c){
_0x807a4e['cssHooks'][_0x3840af+_0xe8035c]={
'expand':function(_0x2f1f46){
var _0x21cf72=0x0,_0x9e2cba={

};
for(_0x2f1f46='string'==typeof _0x2f1f46?_0x2f1f46['split']('\x20'):[_0x2f1f46];
0x4>_0x21cf72;
_0x21cf72++)_0x9e2cba[_0x3840af+_0x388e7d[_0x21cf72]+_0xe8035c]=_0x2f1f46[_0x21cf72]||_0x2f1f46[_0x21cf72-0x2]||_0x2f1f46[0x0];
return _0x9e2cba;

}
},_0x587b1c['test'](_0x3840af)||(_0x807a4e['cssHooks'][_0x3840af+_0xe8035c]['set']=_0x1eea00);

}),_0x807a4e['fn']['extend']({
'css':function(_0x5889b0,_0x363175){
return _0x555451(this,function(_0x4db38f,_0x3986b1,_0x5ef3ae){
var _0x5d03bd,_0x56c338={

},_0x7ad140=0x0;
if(Array['isArray'](_0x3986b1)){
_0x5ef3ae=_0x4f2d74(_0x4db38f);
for(_0x5d03bd=_0x3986b1['length'];
_0x7ad140<_0x5d03bd;
_0x7ad140++)_0x56c338[_0x3986b1[_0x7ad140]]=_0x807a4e['css'](_0x4db38f,_0x3986b1[_0x7ad140],!0x1,_0x5ef3ae);
return _0x56c338;

}return void 0x0!==_0x5ef3ae?_0x807a4e['style'](_0x4db38f,_0x3986b1,_0x5ef3ae):_0x807a4e['css'](_0x4db38f,_0x3986b1);

},_0x5889b0,_0x363175,0x1<arguments['length']);

}
}),_0x807a4e['Tween']=_0x262c18,_0x262c18['prototype']={
'constructor':_0x262c18,'init':function(_0x2a29ca,_0x636889,_0x56499b,_0x554a70,_0x555a47,_0x12dd92){
this['elem']=_0x2a29ca,this['prop']=_0x56499b,this['easing']=_0x555a47||_0x807a4e['easing']['_default'],this['options']=_0x636889,this['start']=this['now']=this['cur'](),this['end']=_0x554a70,this['unit']=_0x12dd92||(_0x807a4e['cssNumber'][_0x56499b]?'':'px');

},'cur':function(){
var _0x5d9a90=_0x262c18['propHooks'][this['prop']];
return _0x5d9a90&&_0x5d9a90['get']?_0x5d9a90['get'](this):_0x262c18['propHooks']['_default']['get'](this);

},'run':function(_0x1d361a){
var _0x3cf629,_0x378ab2=_0x262c18['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x3cf629=_0x807a4e['easing'][this['easing']](_0x1d361a,this['options']['duration']*_0x1d361a,0x0,0x1,this['options']['duration']):this['pos']=_0x3cf629=_0x1d361a,this['now']=(this['end']-this['start'])*_0x3cf629+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x378ab2&&_0x378ab2['set']?_0x378ab2['set'](this):_0x262c18['propHooks']['_default']['set'](this),this;

}
},_0x262c18['prototype']['init']['prototype']=_0x262c18['prototype'],_0x262c18['propHooks']={
'_default':{
'get':function(_0x3431c7){
var _0x9cd6d6;
return 0x1!==_0x3431c7['elem']['nodeType']||null!=_0x3431c7['elem'][_0x3431c7['prop']]&&null==_0x3431c7['elem']['style'][_0x3431c7['prop']]?_0x3431c7['elem'][_0x3431c7['prop']]:(_0x9cd6d6=_0x807a4e['css'](_0x3431c7['elem'],_0x3431c7['prop'],''),_0x9cd6d6&&'auto'!==_0x9cd6d6?_0x9cd6d6:0x0);

},'set':function(_0x2dc3dd){
_0x807a4e['fx']['step'][_0x2dc3dd['prop']]?_0x807a4e['fx']['step'][_0x2dc3dd['prop']](_0x2dc3dd):0x1!==_0x2dc3dd['elem']['nodeType']||null==_0x2dc3dd['elem']['style'][_0x807a4e['cssProps'][_0x2dc3dd['prop']]]&&!_0x807a4e['cssHooks'][_0x2dc3dd['prop']]?_0x2dc3dd['elem'][_0x2dc3dd['prop']]=_0x2dc3dd['now']:_0x807a4e['style'](_0x2dc3dd['elem'],_0x2dc3dd['prop'],_0x2dc3dd['now']+_0x2dc3dd['unit']);

}
}
},_0x262c18['propHooks']['scrollTop']=_0x262c18['propHooks']['scrollLeft']={
'set':function(_0x3de649){
_0x3de649['elem']['nodeType']&&_0x3de649['elem']['parentNode']&&(_0x3de649['elem'][_0x3de649['prop']]=_0x3de649['now']);

}
},_0x807a4e['easing']={
'linear':function(_0x4912d3){
return _0x4912d3;

},'swing':function(_0x1ba93f){
return 0.5-Math['cos'](_0x1ba93f*Math['PI'])/0x2;

},'_default':'swing'
},_0x807a4e['fx']=_0x262c18['prototype']['init'],_0x807a4e['fx']['step']={

};
var _0x32ceba,_0x330838,_0x565dbb=/^(?:toggle|show|hide)$/,_0x66ab54=/queueHooks$/;
_0x807a4e['Animation']=_0x807a4e['extend'](_0x2c9572,{
'tweeners':{
'*':[function(_0x3f257a,_0x4a22bf){
var _0x464259=this['createTween'](_0x3f257a,_0x4a22bf);
return _0x5c4028(_0x464259['elem'],_0x3f257a,_0x583c2a['exec'](_0x4a22bf),_0x464259),_0x464259;

}]
},'tweener':function(_0x9734f8,_0x18700a){
_0x807a4e['isFunction'](_0x9734f8)?(_0x18700a=_0x9734f8,_0x9734f8=['*']):_0x9734f8=_0x9734f8['match'](_0x4aefad);
for(var _0x2f59ff,_0x22d295=0x0,_0x18dc4e=_0x9734f8['length'];
_0x22d295<_0x18dc4e;
_0x22d295++)_0x2f59ff=_0x9734f8[_0x22d295],_0x2c9572['tweeners'][_0x2f59ff]=_0x2c9572['tweeners'][_0x2f59ff]||[],_0x2c9572['tweeners'][_0x2f59ff]['unshift'](_0x18700a);

},'prefilters':[function(_0x5a2397,_0xb35c90,_0xb86333){
var _0x5783c2,_0x36c423,_0x18848a,_0x117779,_0x4e2a10,_0x8b31fc,_0x38a0bb,_0x43ec51,_0x3dbe6a='width'in _0xb35c90||'height'in _0xb35c90,_0x5c6a26=this,_0x4fae8f={

},_0x334ad9=_0x5a2397['style'],_0x39af44=_0x5a2397['nodeType']&&_0x361d49(_0x5a2397),_0x1857db=_0x5eae6f['get'](_0x5a2397,'fxshow');
_0xb86333['queue']||(_0x117779=_0x807a4e['_queueHooks'](_0x5a2397,'fx'),null==_0x117779['unqueued']&&(_0x117779['unqueued']=0x0,_0x4e2a10=_0x117779['empty']['fire'],_0x117779['empty']['fire']=function(){
_0x117779['unqueued']||_0x4e2a10();

}),_0x117779['unqueued']++,_0x5c6a26['always'](function(){
_0x5c6a26['always'](function(){
_0x117779['unqueued']--,_0x807a4e['queue'](_0x5a2397,'fx')['length']||_0x117779['empty']['fire']();

});

}));
for(_0x5783c2 in _0xb35c90)if(_0x36c423=_0xb35c90[_0x5783c2],_0x565dbb['test'](_0x36c423)){
if(delete _0xb35c90[_0x5783c2],_0x18848a=_0x18848a||'toggle'===_0x36c423,_0x36c423===(_0x39af44?'hide':'show')){
if('show'!==_0x36c423||!_0x1857db||void 0x0===_0x1857db[_0x5783c2])continue;
_0x39af44=!0x0;

}_0x4fae8f[_0x5783c2]=_0x1857db&&_0x1857db[_0x5783c2]||_0x807a4e['style'](_0x5a2397,_0x5783c2);

}if(_0x8b31fc=!_0x807a4e['isEmptyObject'](_0xb35c90),_0x8b31fc||!_0x807a4e['isEmptyObject'](_0x4fae8f)){
for(_0x5783c2 in(_0x3dbe6a&&0x1===_0x5a2397['nodeType']&&(_0xb86333['overflow']=[_0x334ad9['overflow'],_0x334ad9['overflowX'],_0x334ad9['overflowY']],_0x38a0bb=_0x1857db&&_0x1857db['display'],null==_0x38a0bb&&(_0x38a0bb=_0x5eae6f['get'](_0x5a2397,'display')),_0x43ec51=_0x807a4e['css'](_0x5a2397,'display'),'none'===_0x43ec51&&(_0x38a0bb?_0x43ec51=_0x38a0bb:(_0x46b498([_0x5a2397],!0x0),_0x38a0bb=_0x5a2397['style']['display']||_0x38a0bb,_0x43ec51=_0x807a4e['css'](_0x5a2397,'display'),_0x46b498([_0x5a2397]))),('inline'===_0x43ec51||'inline-block'===_0x43ec51&&null!=_0x38a0bb)&&'none'===_0x807a4e['css'](_0x5a2397,'float')&&(_0x8b31fc||(_0x5c6a26['done'](function(){
_0x334ad9['display']=_0x38a0bb;

}),null==_0x38a0bb&&(_0x43ec51=_0x334ad9['display'],_0x38a0bb='none'===_0x43ec51?'':_0x43ec51)),_0x334ad9['display']='inline-block')),_0xb86333['overflow']&&(_0x334ad9['overflow']='hidden',_0x5c6a26['always'](function(){
_0x334ad9['overflow']=_0xb86333['overflow'][0x0],_0x334ad9['overflowX']=_0xb86333['overflow'][0x1],_0x334ad9['overflowY']=_0xb86333['overflow'][0x2];

})),_0x8b31fc=!0x1,_0x4fae8f))_0x8b31fc||(_0x1857db?'hidden'in _0x1857db&&(_0x39af44=_0x1857db['hidden']):_0x1857db=_0x5eae6f['access'](_0x5a2397,'fxshow',{
'display':_0x38a0bb
}),_0x18848a&&(_0x1857db['hidden']=!_0x39af44),_0x39af44&&_0x46b498([_0x5a2397],!0x0),_0x5c6a26['done'](function(){
_0x39af44||_0x46b498([_0x5a2397]),_0x5eae6f['remove'](_0x5a2397,'fxshow');
for(_0x5783c2 in _0x4fae8f)_0x807a4e['style'](_0x5a2397,_0x5783c2,_0x4fae8f[_0x5783c2]);

})),_0x8b31fc=_0x59694f(_0x39af44?_0x1857db[_0x5783c2]:0x0,_0x5783c2,_0x5c6a26),_0x5783c2 in _0x1857db||(_0x1857db[_0x5783c2]=_0x8b31fc['start'],_0x39af44&&(_0x8b31fc['end']=_0x8b31fc['start'],_0x8b31fc['start']=0x0));

}
}],'prefilter':function(_0x5d5480,_0x16b7c7){
_0x16b7c7?_0x2c9572['prefilters']['unshift'](_0x5d5480):_0x2c9572['prefilters']['push'](_0x5d5480);

}
}),_0x807a4e['speed']=function(_0xa9078b,_0x2a0a1b,_0x52480e){
var _0x2a73ab=_0xa9078b&&'object'==typeof _0xa9078b?_0x807a4e['extend']({

},_0xa9078b):{
'complete':_0x52480e||!_0x52480e&&_0x2a0a1b||_0x807a4e['isFunction'](_0xa9078b)&&_0xa9078b,'duration':_0xa9078b,'easing':_0x52480e&&_0x2a0a1b||_0x2a0a1b&&!_0x807a4e['isFunction'](_0x2a0a1b)&&_0x2a0a1b
};
return _0x807a4e['fx']['off']?_0x2a73ab['duration']=0x0:'number'!=typeof _0x2a73ab['duration']&&(_0x2a73ab['duration']in _0x807a4e['fx']['speeds']?_0x2a73ab['duration']=_0x807a4e['fx']['speeds'][_0x2a73ab['duration']]:_0x2a73ab['duration']=_0x807a4e['fx']['speeds']['_default']),null!=_0x2a73ab['queue']&&!0x0!==_0x2a73ab['queue']||(_0x2a73ab['queue']='fx'),_0x2a73ab['old']=_0x2a73ab['complete'],_0x2a73ab['complete']=function(){
_0x807a4e['isFunction'](_0x2a73ab['old'])&&_0x2a73ab['old']['call'](this),_0x2a73ab['queue']&&_0x807a4e['dequeue'](this,_0x2a73ab['queue']);

},_0x2a73ab;

},_0x807a4e['fn']['extend']({
'fadeTo':function(_0x4b6853,_0x2ff679,_0x32acc7,_0x20262b){
return this['filter'](_0x361d49)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x2ff679
},_0x4b6853,_0x32acc7,_0x20262b);

},'animate':function(_0x4e7f5c,_0x40270b,_0x2483bb,_0x9f7903){
var _0x388ec7=_0x807a4e['isEmptyObject'](_0x4e7f5c),_0x15f09e=_0x807a4e['speed'](_0x40270b,_0x2483bb,_0x9f7903);
return _0x40270b=function(){
var _0x5264b5=_0x2c9572(this,_0x807a4e['extend']({

},_0x4e7f5c),_0x15f09e);
(_0x388ec7||_0x5eae6f['get'](this,'finish'))&&_0x5264b5['stop'](!0x0);

},(_0x40270b['finish']=_0x40270b,_0x388ec7||!0x1===_0x15f09e['queue']?this['each'](_0x40270b):this['queue'](_0x15f09e['queue'],_0x40270b));

},'stop':function(_0x155f9c,_0x376a5d,_0x198258){
var _0x3a9826=function(_0x2fb2b6){
var _0x546e09=_0x2fb2b6['stop'];
delete _0x2fb2b6['stop'],_0x546e09(_0x198258);

};
return'string'!=typeof _0x155f9c&&(_0x198258=_0x376a5d,_0x376a5d=_0x155f9c,_0x155f9c=void 0x0),_0x376a5d&&!0x1!==_0x155f9c&&this['queue'](_0x155f9c||'fx',[]),this['each'](function(){
var _0x4d9437=!0x0,_0x2d3fe2=null!=_0x155f9c&&_0x155f9c+'queueHooks',_0x405688=_0x807a4e['timers'],_0x50beb1=_0x5eae6f['get'](this);
if(_0x2d3fe2)_0x50beb1[_0x2d3fe2]&&_0x50beb1[_0x2d3fe2]['stop']&&_0x3a9826(_0x50beb1[_0x2d3fe2]);
else{
for(_0x2d3fe2 in _0x50beb1)_0x50beb1[_0x2d3fe2]&&_0x50beb1[_0x2d3fe2]['stop']&&_0x66ab54['test'](_0x2d3fe2)&&_0x3a9826(_0x50beb1[_0x2d3fe2]);

}for(_0x2d3fe2=_0x405688['length'];
_0x2d3fe2--;
)_0x405688[_0x2d3fe2]['elem']!==this||null!=_0x155f9c&&_0x405688[_0x2d3fe2]['queue']!==_0x155f9c||(_0x405688[_0x2d3fe2]['anim']['stop'](_0x198258),_0x4d9437=!0x1,_0x405688['splice'](_0x2d3fe2,0x1));
!_0x4d9437&&_0x198258||_0x807a4e['dequeue'](this,_0x155f9c);

});

},'finish':function(_0x105f36){
return!0x1!==_0x105f36&&(_0x105f36=_0x105f36||'fx'),this['each'](function(){
var _0x479354,_0x388361=_0x5eae6f['get'](this),_0x17f8de=_0x388361[_0x105f36+'queue'];
_0x479354=_0x388361[_0x105f36+'queueHooks'];
var _0x236399=_0x807a4e['timers'],_0x977023=_0x17f8de?_0x17f8de['length']:0x0;
_0x388361['finish']=!0x0,_0x807a4e['queue'](this,_0x105f36,[]),_0x479354&&_0x479354['stop']&&_0x479354['stop']['call'](this,!0x0);
for(_0x479354=_0x236399['length'];
_0x479354--;
)_0x236399[_0x479354]['elem']===this&&_0x236399[_0x479354]['queue']===_0x105f36&&(_0x236399[_0x479354]['anim']['stop'](!0x0),_0x236399['splice'](_0x479354,0x1));
for(_0x479354=0x0;
_0x479354<_0x977023;
_0x479354++)_0x17f8de[_0x479354]&&_0x17f8de[_0x479354]['finish']&&_0x17f8de[_0x479354]['finish']['call'](this);
delete _0x388361['finish'];

});

}
}),_0x807a4e['each'](['toggle','show','hide'],function(_0x3ebb03,_0x2707e8){
var _0x53477f=_0x807a4e['fn'][_0x2707e8];
_0x807a4e['fn'][_0x2707e8]=function(_0x19423d,_0x15d6f6,_0x252122){
return null==_0x19423d||'boolean'==typeof _0x19423d?_0x53477f['apply'](this,arguments):this['animate'](_0xe17905(_0x2707e8,!0x0),_0x19423d,_0x15d6f6,_0x252122);

};

}),_0x807a4e['each']({
'slideDown':_0xe17905('show'),'slideUp':_0xe17905('hide'),'slideToggle':_0xe17905('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x4ff9f3,_0x267ead){
_0x807a4e['fn'][_0x4ff9f3]=function(_0x5ab9ee,_0x2f7a5e,_0x3029f8){
return this['animate'](_0x267ead,_0x5ab9ee,_0x2f7a5e,_0x3029f8);

};

}),_0x807a4e['timers']=[],_0x807a4e['fx']['tick']=function(){
var _0x3309d8,_0x124416=0x0,_0x43a5fd=_0x807a4e['timers'];
for(_0x32ceba=_0x807a4e['now']();
_0x124416<_0x43a5fd['length'];
_0x124416++)_0x3309d8=_0x43a5fd[_0x124416],_0x3309d8()||_0x43a5fd[_0x124416]!==_0x3309d8||_0x43a5fd['splice'](_0x124416--,0x1);
_0x43a5fd['length']||_0x807a4e['fx']['stop'](),_0x32ceba=void 0x0;

},_0x807a4e['fx']['timer']=function(_0x502e4a){
_0x807a4e['timers']['push'](_0x502e4a),_0x807a4e['fx']['start']();

},_0x807a4e['fx']['interval']=0xd,_0x807a4e['fx']['start']=function(){
_0x330838||(_0x330838=!0x0,_0x3b063d());

},_0x807a4e['fx']['stop']=function(){
_0x330838=null;

},_0x807a4e['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x807a4e['fn']['delay']=function(_0x4652ba,_0x159d3e){
return _0x4652ba=_0x807a4e['fx']?_0x807a4e['fx']['speeds'][_0x4652ba]||_0x4652ba:_0x4652ba,_0x159d3e=_0x159d3e||'fx',this['queue'](_0x159d3e,function(_0x299275,_0x31fde9){
var _0x1fa086=_0x15a926['setTimeout'](_0x299275,_0x4652ba);
_0x31fde9['stop']=function(){
_0x15a926['clearTimeout'](_0x1fa086);

};

});

};
var _0x62b6ae=_0x563cf7['createElement']('input'),_0x31aa82=_0x563cf7['createElement']('select')['appendChild'](_0x563cf7['createElement']('option'));
_0x62b6ae['type']='checkbox',_0x4610f9['checkOn']=''!==_0x62b6ae['value'],_0x4610f9['optSelected']=_0x31aa82['selected'],_0x62b6ae=_0x563cf7['createElement']('input'),_0x62b6ae['value']='t',_0x62b6ae['type']='radio',_0x4610f9['radioValue']='t'===_0x62b6ae['value'];
var _0x30c7a5,_0x79eae0=_0x807a4e['expr']['attrHandle'];
_0x807a4e['fn']['extend']({
'attr':function(_0x1c5ffc,_0x27a897){
return _0x555451(this,_0x807a4e['attr'],_0x1c5ffc,_0x27a897,0x1<arguments['length']);

},'removeAttr':function(_0x46d67c){
return this['each'](function(){
_0x807a4e['removeAttr'](this,_0x46d67c);

});

}
}),_0x807a4e['extend']({
'attr':function(_0x393d65,_0x332b94,_0x2b042c){
var _0x363b5c,_0x11cd05,_0x31a302=_0x393d65['nodeType'];
if(0x3!==_0x31a302&&0x8!==_0x31a302&&0x2!==_0x31a302)return'undefined'==typeof _0x393d65['getAttribute']?_0x807a4e['prop'](_0x393d65,_0x332b94,_0x2b042c):(0x1===_0x31a302&&_0x807a4e['isXMLDoc'](_0x393d65)||(_0x11cd05=_0x807a4e['attrHooks'][_0x332b94['toLowerCase']()]||(_0x807a4e['expr']['match']['bool']['test'](_0x332b94)?_0x30c7a5:void 0x0)),void 0x0!==_0x2b042c?null===_0x2b042c?void _0x807a4e['removeAttr'](_0x393d65,_0x332b94):_0x11cd05&&'set'in _0x11cd05&&void 0x0!==(_0x363b5c=_0x11cd05['set'](_0x393d65,_0x2b042c,_0x332b94))?_0x363b5c:(_0x393d65['setAttribute'](_0x332b94,_0x2b042c+''),_0x2b042c):_0x11cd05&&'get'in _0x11cd05&&null!==(_0x363b5c=_0x11cd05['get'](_0x393d65,_0x332b94))?_0x363b5c:(_0x363b5c=_0x807a4e['find']['attr'](_0x393d65,_0x332b94),null==_0x363b5c?void 0x0:_0x363b5c));

},'attrHooks':{
'type':{
'set':function(_0x175e59,_0x34ee4a){
if(!_0x4610f9['radioValue']&&'radio'===_0x34ee4a&&_0x219b21(_0x175e59,'input')){
var _0x16cd80=_0x175e59['value'];
return _0x175e59['setAttribute']('type',_0x34ee4a),_0x16cd80&&(_0x175e59['value']=_0x16cd80),_0x34ee4a;

}
}
}
},'removeAttr':function(_0x52241e,_0x4aad68){
var _0xbed332,_0x22aeb6=0x0,_0x2f8988=_0x4aad68&&_0x4aad68['match'](_0x4aefad);
if(_0x2f8988&&0x1===_0x52241e['nodeType']){
for(;
_0xbed332=_0x2f8988[_0x22aeb6++];
)_0x52241e['removeAttribute'](_0xbed332);

}
}
}),_0x30c7a5={
'set':function(_0x42b3f9,_0xe55329,_0x37886f){
return!0x1===_0xe55329?_0x807a4e['removeAttr'](_0x42b3f9,_0x37886f):_0x42b3f9['setAttribute'](_0x37886f,_0x37886f),_0x37886f;

}
},_0x807a4e['each'](_0x807a4e['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x3115fa,_0x4b8507){
var _0x6621bf=_0x79eae0[_0x4b8507]||_0x807a4e['find']['attr'];
_0x79eae0[_0x4b8507]=function(_0x19b2df,_0x11089a,_0x4a7404){
var _0x233de2,_0x42144a,_0x4cf8dc=_0x11089a['toLowerCase']();
return _0x4a7404||(_0x42144a=_0x79eae0[_0x4cf8dc],_0x79eae0[_0x4cf8dc]=_0x233de2,_0x233de2=null!=_0x6621bf(_0x19b2df,_0x11089a,_0x4a7404)?_0x4cf8dc:null,_0x79eae0[_0x4cf8dc]=_0x42144a),_0x233de2;

};

});
var _0x4fe855=/^(?:input|select|textarea|button)$/i,_0x325d54=/^(?:a|area)$/i;
_0x807a4e['fn']['extend']({
'prop':function(_0x5a2a6d,_0xd6ec6e){
return _0x555451(this,_0x807a4e['prop'],_0x5a2a6d,_0xd6ec6e,0x1<arguments['length']);

},'removeProp':function(_0x2358ab){
return this['each'](function(){
delete this[_0x807a4e['propFix'][_0x2358ab]||_0x2358ab];

});

}
}),_0x807a4e['extend']({
'prop':function(_0x35f161,_0x26459f,_0x1c0098){
var _0x298f3c,_0x4fff44,_0x2b178a=_0x35f161['nodeType'];
if(0x3!==_0x2b178a&&0x8!==_0x2b178a&&0x2!==_0x2b178a)return 0x1===_0x2b178a&&_0x807a4e['isXMLDoc'](_0x35f161)||(_0x26459f=_0x807a4e['propFix'][_0x26459f]||_0x26459f,_0x4fff44=_0x807a4e['propHooks'][_0x26459f]),void 0x0!==_0x1c0098?_0x4fff44&&'set'in _0x4fff44&&void 0x0!==(_0x298f3c=_0x4fff44['set'](_0x35f161,_0x1c0098,_0x26459f))?_0x298f3c:_0x35f161[_0x26459f]=_0x1c0098:_0x4fff44&&'get'in _0x4fff44&&null!==(_0x298f3c=_0x4fff44['get'](_0x35f161,_0x26459f))?_0x298f3c:_0x35f161[_0x26459f];

},'propHooks':{
'tabIndex':{
'get':function(_0x12c723){
var _0x92f5ab=_0x807a4e['find']['attr'](_0x12c723,'tabindex');
return _0x92f5ab?parseInt(_0x92f5ab,0xa):_0x4fe855['test'](_0x12c723['nodeName'])||_0x325d54['test'](_0x12c723['nodeName'])&&_0x12c723['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x4610f9['optSelected']||(_0x807a4e['propHooks']['selected']={
'get':function(_0x5c12c0){
return _0x5c12c0=_0x5c12c0['parentNode'],(_0x5c12c0&&_0x5c12c0['parentNode']&&_0x5c12c0['parentNode']['selectedIndex'],null);

},'set':function(_0x595d21){
_0x595d21=_0x595d21['parentNode'],_0x595d21&&(_0x595d21['selectedIndex'],_0x595d21['parentNode']&&_0x595d21['parentNode']['selectedIndex']);

}
}),_0x807a4e['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x807a4e['propFix'][this['toLowerCase']()]=this;

}),_0x807a4e['fn']['extend']({
'addClass':function(_0x40f83d){
var _0x97c7c1,_0x56ea6c,_0xe284ea,_0x2f7975,_0x4a7cce,_0xf071c7,_0x34c38a=0x0;
if(_0x807a4e['isFunction'](_0x40f83d))return this['each'](function(_0x12ce53){
_0x807a4e(this)['addClass'](_0x40f83d['call'](this,_0x12ce53,_0x576597(this)));

});
if('string'==typeof _0x40f83d&&_0x40f83d){
for(_0x97c7c1=_0x40f83d['match'](_0x4aefad)||[];
_0x56ea6c=this[_0x34c38a++];
)if(_0x2f7975=_0x576597(_0x56ea6c),_0xe284ea=0x1===_0x56ea6c['nodeType']&&'\x20'+_0x78d9a6(_0x2f7975)+'\x20'){
for(_0xf071c7=0x0;
_0x4a7cce=_0x97c7c1[_0xf071c7++];
)0x0>_0xe284ea['indexOf']('\x20'+_0x4a7cce+'\x20')&&(_0xe284ea+=_0x4a7cce+'\x20');
_0xe284ea=_0x78d9a6(_0xe284ea),_0x2f7975!==_0xe284ea&&_0x56ea6c['setAttribute']('class',_0xe284ea);

}
}return this;

},'removeClass':function(_0x296365){
var _0x3055bb,_0x595deb,_0x297eec,_0x173299,_0x338c73,_0x1b9892,_0x5ef588=0x0;
if(_0x807a4e['isFunction'](_0x296365))return this['each'](function(_0x1a0f9e){
_0x807a4e(this)['removeClass'](_0x296365['call'](this,_0x1a0f9e,_0x576597(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x296365&&_0x296365){
for(_0x3055bb=_0x296365['match'](_0x4aefad)||[];
_0x595deb=this[_0x5ef588++];
)if(_0x173299=_0x576597(_0x595deb),_0x297eec=0x1===_0x595deb['nodeType']&&'\x20'+_0x78d9a6(_0x173299)+'\x20'){
for(_0x1b9892=0x0;
_0x338c73=_0x3055bb[_0x1b9892++];
)for(;
-0x1<_0x297eec['indexOf']('\x20'+_0x338c73+'\x20');
)_0x297eec=_0x297eec['replace']('\x20'+_0x338c73+'\x20','\x20');
_0x297eec=_0x78d9a6(_0x297eec),_0x173299!==_0x297eec&&_0x595deb['setAttribute']('class',_0x297eec);

}
}return this;

},'toggleClass':function(_0x257520,_0x37efe8){
var _0x1298a2=typeof _0x257520;
return'boolean'==typeof _0x37efe8&&'string'===_0x1298a2?_0x37efe8?this['addClass'](_0x257520):this['removeClass'](_0x257520):_0x807a4e['isFunction'](_0x257520)?this['each'](function(_0x280406){
_0x807a4e(this)['toggleClass'](_0x257520['call'](this,_0x280406,_0x576597(this),_0x37efe8),_0x37efe8);

}):this['each'](function(){
var _0x5eeaa3,_0x572221,_0x1875ab,_0x34ff10;
if('string'===_0x1298a2){
_0x572221=0x0,_0x1875ab=_0x807a4e(this);
for(_0x34ff10=_0x257520['match'](_0x4aefad)||[];
_0x5eeaa3=_0x34ff10[_0x572221++];
)_0x1875ab['hasClass'](_0x5eeaa3)?_0x1875ab['removeClass'](_0x5eeaa3):_0x1875ab['addClass'](_0x5eeaa3);

}else void 0x0!==_0x257520&&'boolean'!==_0x1298a2||(_0x5eeaa3=_0x576597(this),_0x5eeaa3&&_0x5eae6f['set'](this,'__className__',_0x5eeaa3),this['setAttribute']&&this['setAttribute']('class',_0x5eeaa3||!0x1===_0x257520?'':_0x5eae6f['get'](this,'__className__')||''));

});

},'hasClass':function(_0x21e231){
var _0x34fae6,_0x3928b8=0x0;
for(_0x21e231='\x20'+_0x21e231+'\x20';
_0x34fae6=this[_0x3928b8++];
)if(0x1===_0x34fae6['nodeType']&&-0x1<('\x20'+_0x78d9a6(_0x576597(_0x34fae6))+'\x20')['indexOf'](_0x21e231))return!0x0;
return!0x1;

}
});
var _0x475ead=/\r/g;
_0x807a4e['fn']['extend']({
'val':function(_0x69c1d0){
var _0x33eb31,_0x1a7b57,_0x456d7e,_0x23f30d=this[0x0];
if(arguments['length'])return _0x456d7e=_0x807a4e['isFunction'](_0x69c1d0),this['each'](function(_0x54ef31){
var _0x2a0e0a;
0x1===this['nodeType']&&(_0x2a0e0a=_0x456d7e?_0x69c1d0['call'](this,_0x54ef31,_0x807a4e(this)['val']()):_0x69c1d0,null==_0x2a0e0a?_0x2a0e0a='':'number'==typeof _0x2a0e0a?_0x2a0e0a+='':Array['isArray'](_0x2a0e0a)&&(_0x2a0e0a=_0x807a4e['map'](_0x2a0e0a,function(_0x3dc132){
return null==_0x3dc132?'':_0x3dc132+'';

})),_0x33eb31=_0x807a4e['valHooks'][this['type']]||_0x807a4e['valHooks'][this['nodeName']['toLowerCase']()],_0x33eb31&&'set'in _0x33eb31&&void 0x0!==_0x33eb31['set'](this,_0x2a0e0a,'value')||(this['value']=_0x2a0e0a));

});
if(_0x23f30d)return _0x33eb31=_0x807a4e['valHooks'][_0x23f30d['type']]||_0x807a4e['valHooks'][_0x23f30d['nodeName']['toLowerCase']()],_0x33eb31&&'get'in _0x33eb31&&void 0x0!==(_0x1a7b57=_0x33eb31['get'](_0x23f30d,'value'))?_0x1a7b57:(_0x1a7b57=_0x23f30d['value'],'string'==typeof _0x1a7b57?_0x1a7b57['replace'](_0x475ead,''):null==_0x1a7b57?'':_0x1a7b57);

}
}),_0x807a4e['extend']({
'valHooks':{
'option':{
'get':function(_0x32c2bc){
var _0x2c3f67=_0x807a4e['find']['attr'](_0x32c2bc,'value');
return null!=_0x2c3f67?_0x2c3f67:_0x78d9a6(_0x807a4e['text'](_0x32c2bc));

}
},'select':{
'get':function(_0x5da4fe){
var _0x3ed3fd,_0x14774e,_0x5ea123=_0x5da4fe['options'],_0x59742e=_0x5da4fe['selectedIndex'],_0x510908='select-one'===_0x5da4fe['type'],_0x435f10=_0x510908?null:[],_0x292dcb=_0x510908?_0x59742e+0x1:_0x5ea123['length'];
for(_0x14774e=0x0>_0x59742e?_0x292dcb:_0x510908?_0x59742e:0x0;
_0x14774e<_0x292dcb;
_0x14774e++)if(_0x3ed3fd=_0x5ea123[_0x14774e],(_0x3ed3fd['selected']||_0x14774e===_0x59742e)&&!_0x3ed3fd['disabled']&&(!_0x3ed3fd['parentNode']['disabled']||!_0x219b21(_0x3ed3fd['parentNode'],'optgroup'))){
if(_0x5da4fe=_0x807a4e(_0x3ed3fd)['val'](),_0x510908)return _0x5da4fe;
_0x435f10['push'](_0x5da4fe);

}return _0x435f10;

},'set':function(_0x206d99,_0x3ea83f){
for(var _0x50913e,_0x46e024,_0x37cd9d=_0x206d99['options'],_0x20420c=_0x807a4e['makeArray'](_0x3ea83f),_0x241c0a=_0x37cd9d['length'];
_0x241c0a--;
)_0x46e024=_0x37cd9d[_0x241c0a],(_0x46e024['selected']=-0x1<_0x807a4e['inArray'](_0x807a4e['valHooks']['option']['get'](_0x46e024),_0x20420c))&&(_0x50913e=!0x0);
return _0x50913e||(_0x206d99['selectedIndex']=-0x1),_0x20420c;

}
}
}
}),_0x807a4e['each'](['radio','checkbox'],function(){
_0x807a4e['valHooks'][this]={
'set':function(_0x64cd70,_0x42a435){
if(Array['isArray'](_0x42a435))return _0x64cd70['checked']=-0x1<_0x807a4e['inArray'](_0x807a4e(_0x64cd70)['val'](),_0x42a435);

}
},_0x4610f9['checkOn']||(_0x807a4e['valHooks'][this]['get']=function(_0x3ec3fe){
return null===_0x3ec3fe['getAttribute']('value')?'on':_0x3ec3fe['value'];

});

});
var _0x440aec=/^(?:focusinfocus|focusoutblur)$/;
_0x807a4e['extend'](_0x807a4e['event'],{
'trigger':function(_0x32d197,_0x28a3ac,_0x1f421a,_0x1f9204){
var _0x9957e0,_0x58bf6d,_0x1b6080,_0x38a08f,_0x425812,_0x5cdcee,_0x40a137,_0x12ac3c=[_0x1f421a||_0x563cf7],_0x29a2b0=_0x514d9c['call'](_0x32d197,'type')?_0x32d197['type']:_0x32d197;
_0x9957e0=_0x514d9c['call'](_0x32d197,'namespace')?_0x32d197['namespace']['split']('.'):[];
if(_0x58bf6d=_0x1b6080=_0x1f421a=_0x1f421a||_0x563cf7,0x3!==_0x1f421a['nodeType']&&0x8!==_0x1f421a['nodeType']&&!_0x440aec['test'](_0x29a2b0+_0x807a4e['event']['triggered'])&&(-0x1<_0x29a2b0['indexOf']('.')&&(_0x9957e0=_0x29a2b0['split']('.'),_0x29a2b0=_0x9957e0['shift'](),_0x9957e0['sort']()),_0x425812=0x0>_0x29a2b0['indexOf'](':')&&'on'+_0x29a2b0,_0x32d197=_0x32d197[_0x807a4e['expando']]?_0x32d197:new _0x807a4e['Event'](_0x29a2b0,'object'==typeof _0x32d197&&_0x32d197),_0x32d197['isTrigger']=_0x1f9204?0x2:0x3,_0x32d197['namespace']=_0x9957e0['join']('.'),_0x32d197['rnamespace']=_0x32d197['namespace']?RegExp('(^|\x5c.)'+_0x9957e0['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x32d197['result']=void 0x0,_0x32d197['target']||(_0x32d197['target']=_0x1f421a),_0x28a3ac=null==_0x28a3ac?[_0x32d197]:_0x807a4e['makeArray'](_0x28a3ac,[_0x32d197]),_0x40a137=_0x807a4e['event']['special'][_0x29a2b0]||{

},_0x1f9204||!_0x40a137['trigger']||!0x1!==_0x40a137['trigger']['apply'](_0x1f421a,_0x28a3ac))){
if(!_0x1f9204&&!_0x40a137['noBubble']&&!_0x807a4e['isWindow'](_0x1f421a)){
_0x38a08f=_0x40a137['delegateType']||_0x29a2b0;
for(_0x440aec['test'](_0x38a08f+_0x29a2b0)||(_0x58bf6d=_0x58bf6d['parentNode']);
_0x58bf6d;
_0x58bf6d=_0x58bf6d['parentNode'])_0x12ac3c['push'](_0x58bf6d),_0x1b6080=_0x58bf6d;
_0x1b6080===(_0x1f421a['ownerDocument']||_0x563cf7)&&_0x12ac3c['push'](_0x1b6080['defaultView']||_0x1b6080['parentWindow']||_0x15a926);

}for(_0x9957e0=0x0;
(_0x58bf6d=_0x12ac3c[_0x9957e0++])&&!_0x32d197['isPropagationStopped']();
)_0x32d197['type']=0x1<_0x9957e0?_0x38a08f:_0x40a137['bindType']||_0x29a2b0,(_0x5cdcee=(_0x5eae6f['get'](_0x58bf6d,'events')||{

})[_0x32d197['type']]&&_0x5eae6f['get'](_0x58bf6d,'handle'))&&_0x5cdcee['apply'](_0x58bf6d,_0x28a3ac),(_0x5cdcee=_0x425812&&_0x58bf6d[_0x425812])&&_0x5cdcee['apply']&&_0x4c4413(_0x58bf6d)&&(_0x32d197['result']=_0x5cdcee['apply'](_0x58bf6d,_0x28a3ac),!0x1===_0x32d197['result']&&_0x32d197['preventDefault']());
return _0x32d197['type']=_0x29a2b0,_0x1f9204||_0x32d197['isDefaultPrevented']()||_0x40a137['_default']&&!0x1!==_0x40a137['_default']['apply'](_0x12ac3c['pop'](),_0x28a3ac)||!_0x4c4413(_0x1f421a)||_0x425812&&_0x807a4e['isFunction'](_0x1f421a[_0x29a2b0])&&!_0x807a4e['isWindow'](_0x1f421a)&&(_0x1b6080=_0x1f421a[_0x425812],_0x1b6080&&(_0x1f421a[_0x425812]=null),_0x807a4e['event']['triggered']=_0x29a2b0,_0x1f421a[_0x29a2b0](),_0x807a4e['event']['triggered']=void 0x0,_0x1b6080&&(_0x1f421a[_0x425812]=_0x1b6080)),_0x32d197['result'];

}
},'simulate':function(_0x4460ba,_0x25e1fb,_0x672315){
_0x4460ba=_0x807a4e['extend'](new _0x807a4e['Event'](),_0x672315,{
'type':_0x4460ba,'isSimulated':!0x0
}),_0x807a4e['event']['trigger'](_0x4460ba,null,_0x25e1fb);

}
}),_0x807a4e['fn']['extend']({
'trigger':function(_0x35d726,_0x4cf73c){
return this['each'](function(){
_0x807a4e['event']['trigger'](_0x35d726,_0x4cf73c,this);

});

},'triggerHandler':function(_0x26b9ec,_0x4e3810){
var _0x26ec29=this[0x0];
if(_0x26ec29)return _0x807a4e['event']['trigger'](_0x26b9ec,_0x4e3810,_0x26ec29,!0x0);

}
}),_0x807a4e['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x22aa71,_0x1333bf){
_0x807a4e['fn'][_0x1333bf]=function(_0x2916e3,_0x39f5e6){
return 0x0<arguments['length']?this['on'](_0x1333bf,null,_0x2916e3,_0x39f5e6):this['trigger'](_0x1333bf);

};

}),_0x807a4e['fn']['extend']({
'hover':function(_0x22a18d,_0x3d217e){
return this['mouseenter'](_0x22a18d)['mouseleave'](_0x3d217e||_0x22a18d);

}
}),_0x4610f9['focusin']='onfocusin'in _0x15a926,_0x4610f9['focusin']||_0x807a4e['each']({
'focus':'focusin','blur':'focusout'
},function(_0x3cde15,_0x1b0fca){
var _0x18381b=function(_0x5afafb){
_0x807a4e['event']['simulate'](_0x1b0fca,_0x5afafb['target'],_0x807a4e['event']['fix'](_0x5afafb));

};
_0x807a4e['event']['special'][_0x1b0fca]={
'setup':function(){
var _0x5789f8=this['ownerDocument']||this,_0x2356ad=_0x5eae6f['access'](_0x5789f8,_0x1b0fca);
_0x2356ad||_0x5789f8['addEventListener'](_0x3cde15,_0x18381b,!0x0),_0x5eae6f['access'](_0x5789f8,_0x1b0fca,(_0x2356ad||0x0)+0x1);

},'teardown':function(){
var _0x1499e9=this['ownerDocument']||this,_0x260d41=_0x5eae6f['access'](_0x1499e9,_0x1b0fca)-0x1;
_0x260d41?_0x5eae6f['access'](_0x1499e9,_0x1b0fca,_0x260d41):(_0x1499e9['removeEventListener'](_0x3cde15,_0x18381b,!0x0),_0x5eae6f['remove'](_0x1499e9,_0x1b0fca));

}
};

});
var _0x32eca9=_0x15a926['location'],_0x24635b=_0x807a4e['now'](),_0x588d7f=/\?/;
_0x807a4e['parseXML']=function(_0x26cfbb){
var _0x8b28d5;
if(!_0x26cfbb||'string'!=typeof _0x26cfbb)return null;
try{
_0x8b28d5=new _0x15a926['DOMParser']()['parseFromString'](_0x26cfbb,'text/xml');

}catch(_0x59589b){
_0x8b28d5=void 0x0;

}return _0x8b28d5&&!_0x8b28d5['getElementsByTagName']('parsererror')['length']||_0x807a4e['error']('Invalid\x20XML:\x20'+_0x26cfbb),_0x8b28d5;

};
var _0xc98a51=/\[\]$/,_0x1ae5a1=/\r?\n/g,_0x558f9a=/^(?:submit|button|image|reset|file)$/i,_0x4b8ede=/^(?:input|select|textarea|keygen)/i;
_0x807a4e['param']=function(_0xc8a43d,_0xf2104c){
var _0x553b49,_0x5db450=[],_0x3adc54=function(_0x4c5c1c,_0x4cde81){
var _0x4c41ea=_0x807a4e['isFunction'](_0x4cde81)?_0x4cde81():_0x4cde81;
_0x5db450[_0x5db450['length']]=encodeURIComponent(_0x4c5c1c)+'='+encodeURIComponent(null==_0x4c41ea?'':_0x4c41ea);

};
if(Array['isArray'](_0xc8a43d)||_0xc8a43d['jquery']&&!_0x807a4e['isPlainObject'](_0xc8a43d))_0x807a4e['each'](_0xc8a43d,function(){
_0x3adc54(this['name'],this['value']);

});
else{
for(_0x553b49 in _0xc8a43d)_0x209709(_0x553b49,_0xc8a43d[_0x553b49],_0xf2104c,_0x3adc54);

}return _0x5db450['join']('&');

},_0x807a4e['fn']['extend']({
'serialize':function(){
return _0x807a4e['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x4459b2=_0x807a4e['prop'](this,'elements');
return _0x4459b2?_0x807a4e['makeArray'](_0x4459b2):this;

})['filter'](function(){
var _0x3edc46=this['type'];
return this['name']&&!_0x807a4e(this)['is'](':disabled')&&_0x4b8ede['test'](this['nodeName'])&&!_0x558f9a['test'](_0x3edc46)&&(this['checked']||!_0x2e8652['test'](_0x3edc46));

})['map'](function(_0x1b84cb,_0x540a5e){
var _0x15f188=_0x807a4e(this)['val']();
return null==_0x15f188?null:Array['isArray'](_0x15f188)?_0x807a4e['map'](_0x15f188,function(_0x392a26){
return{
'name':_0x540a5e['name'],'value':_0x392a26['replace'](_0x1ae5a1,'\x0d\x0a')
};

}):{
'name':_0x540a5e['name'],'value':_0x15f188['replace'](_0x1ae5a1,'\x0d\x0a')
};

})['get']();

}
});
var _0x5a769f=/%20/g,_0x4ec0bb=/#.*$/,_0x568016=/([?&])_=[^&]*/,_0x12af8e=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0xafdc5c=/^(?:GET|HEAD)$/,_0x3b2caa=/^\/\//,_0x971690={

},_0x1c6bcd={

},_0x56b706='*/'['concat']('*'),_0x3aa353=_0x563cf7['createElement']('a');
_0x3aa353['href']=_0x32eca9['href'],_0x807a4e['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x32eca9['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x32eca9['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x56b706,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x807a4e['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x2b8ba7,_0x549ada){
return _0x549ada?_0x105ea4(_0x105ea4(_0x2b8ba7,_0x807a4e['ajaxSettings']),_0x549ada):_0x105ea4(_0x807a4e['ajaxSettings'],_0x2b8ba7);

},'ajaxPrefilter':_0x34a0f3(_0x971690),'ajaxTransport':_0x34a0f3(_0x1c6bcd),'ajax':function(_0x14d209,_0xf33325){
function _0x34c14b(_0x494797,_0x32de5e,_0x3b0c96,_0x6cdaa2){
var _0x2ee043,_0x124838,_0xdbfb54,_0x5f5c63,_0x3f219e=_0x32de5e;
if(!_0x176f5e){
_0x176f5e=!0x0,_0x385f15&&_0x15a926['clearTimeout'](_0x385f15),_0x3df112=void 0x0,_0x38a760=_0x6cdaa2||'',_0x27ffa6['readyState']=0x0<_0x494797?0x4:0x0,_0x6cdaa2=0xc8<=_0x494797&&0x12c>_0x494797||0x130===_0x494797;
if(_0x3b0c96){
_0xdbfb54=_0x5be81d;
for(var _0x4f637d=_0x27ffa6,_0x4bedf0,_0x5eaaf1,_0x19ff7b,_0x3de66d,_0x50a268=_0xdbfb54['contents'],_0xc34cb=_0xdbfb54['dataTypes'];
'*'===_0xc34cb[0x0];
)_0xc34cb['shift'](),void 0x0===_0x4bedf0&&(_0x4bedf0=_0xdbfb54['mimeType']||_0x4f637d['getResponseHeader']('Content-Type'));
if(_0x4bedf0){
for(_0x5eaaf1 in _0x50a268)if(_0x50a268[_0x5eaaf1]&&_0x50a268[_0x5eaaf1]['test'](_0x4bedf0)){
_0xc34cb['unshift'](_0x5eaaf1);
break;

}
}if(_0xc34cb[0x0]in _0x3b0c96)_0x19ff7b=_0xc34cb[0x0];
else{
for(_0x5eaaf1 in _0x3b0c96){
if(!_0xc34cb[0x0]||_0xdbfb54['converters'][_0x5eaaf1+'\x20'+_0xc34cb[0x0]]){
_0x19ff7b=_0x5eaaf1;
break;

}_0x3de66d||(_0x3de66d=_0x5eaaf1);

}_0x19ff7b=_0x19ff7b||_0x3de66d;

}_0xdbfb54=_0x3b0c96=_0x19ff7b?(_0x19ff7b!==_0xc34cb[0x0]&&_0xc34cb['unshift'](_0x19ff7b),_0x3b0c96[_0x19ff7b]):void 0x0;

}var _0x4c1e8f;
_0x34e3dd:{
_0x3b0c96=_0x5be81d,_0x4bedf0=_0xdbfb54,_0x5eaaf1=_0x27ffa6,_0x19ff7b=_0x6cdaa2;
var _0x35b49d,_0xe12fb6,_0x466378;
_0xdbfb54={

},_0x4f637d=_0x3b0c96['dataTypes']['slice']();
if(_0x4f637d[0x1]){
for(_0x35b49d in _0x3b0c96['converters'])_0xdbfb54[_0x35b49d['toLowerCase']()]=_0x3b0c96['converters'][_0x35b49d];

}for(_0x3de66d=_0x4f637d['shift']();
_0x3de66d;
)if(_0x3b0c96['responseFields'][_0x3de66d]&&(_0x5eaaf1[_0x3b0c96['responseFields'][_0x3de66d]]=_0x4bedf0),!_0x466378&&_0x19ff7b&&_0x3b0c96['dataFilter']&&(_0x4bedf0=_0x3b0c96['dataFilter'](_0x4bedf0,_0x3b0c96['dataType'])),_0x466378=_0x3de66d,_0x3de66d=_0x4f637d['shift']()){
if('*'===_0x3de66d)_0x3de66d=_0x466378;
else{
if('*'!==_0x466378&&_0x466378!==_0x3de66d){
if(_0x35b49d=_0xdbfb54[_0x466378+'\x20'+_0x3de66d]||_0xdbfb54['*\x20'+_0x3de66d],!_0x35b49d){
for(_0x4c1e8f in _0xdbfb54)if(_0xe12fb6=_0x4c1e8f['split']('\x20'),_0xe12fb6[0x1]===_0x3de66d&&(_0x35b49d=_0xdbfb54[_0x466378+'\x20'+_0xe12fb6[0x0]]||_0xdbfb54['*\x20'+_0xe12fb6[0x0]])){
!0x0===_0x35b49d?_0x35b49d=_0xdbfb54[_0x4c1e8f]:!0x0!==_0xdbfb54[_0x4c1e8f]&&(_0x3de66d=_0xe12fb6[0x0],_0x4f637d['unshift'](_0xe12fb6[0x1]));
break;

}
}if(!0x0!==_0x35b49d){
if(_0x35b49d&&_0x3b0c96['throws'])_0x4bedf0=_0x35b49d(_0x4bedf0);
else try{
_0x4bedf0=_0x35b49d(_0x4bedf0);

}catch(_0x5ee750){
_0x4c1e8f={
'state':'parsererror','error':_0x35b49d?_0x5ee750:'No\x20conversion\x20from\x20'+_0x466378+'\x20to\x20'+_0x3de66d
};
break _0x34e3dd;

}
}
}
}
}_0x4c1e8f={
'state':'success','data':_0x4bedf0
};

}_0xdbfb54=_0x4c1e8f,_0x6cdaa2?(_0x5be81d['ifModified']&&(_0x5f5c63=_0x27ffa6['getResponseHeader']('Last-Modified'),_0x5f5c63&&(_0x807a4e['lastModified'][_0x20f5dd]=_0x5f5c63),_0x5f5c63=_0x27ffa6['getResponseHeader']('etag'),_0x5f5c63&&(_0x807a4e['etag'][_0x20f5dd]=_0x5f5c63)),0xcc===_0x494797||'HEAD'===_0x5be81d['type']?_0x3f219e='nocontent':0x130===_0x494797?_0x3f219e='notmodified':(_0x3f219e=_0xdbfb54['state'],_0x2ee043=_0xdbfb54['data'],_0x124838=_0xdbfb54['error'],_0x6cdaa2=!_0x124838)):(_0x124838=_0x3f219e,!_0x494797&&_0x3f219e||(_0x3f219e='error',0x0>_0x494797&&(_0x494797=0x0))),_0x27ffa6['status']=_0x494797,_0x27ffa6['statusText']=(_0x32de5e||_0x3f219e)+'',_0x6cdaa2?_0x207a6e['resolveWith'](_0x3c1d85,[_0x2ee043,_0x3f219e,_0x27ffa6]):_0x207a6e['rejectWith'](_0x3c1d85,[_0x27ffa6,_0x3f219e,_0x124838]),_0x27ffa6['statusCode'](_0x7b5763),_0x7b5763=void 0x0,_0x8946ff&&_0x586f3c['trigger'](_0x6cdaa2?'ajaxSuccess':'ajaxError',[_0x27ffa6,_0x5be81d,_0x6cdaa2?_0x2ee043:_0x124838]),_0x146028['fireWith'](_0x3c1d85,[_0x27ffa6,_0x3f219e]),_0x8946ff&&(_0x586f3c['trigger']('ajaxComplete',[_0x27ffa6,_0x5be81d]),--_0x807a4e['active']||_0x807a4e['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x14d209&&(_0xf33325=_0x14d209,_0x14d209=void 0x0),_0xf33325=_0xf33325||{

};
var _0x3df112,_0x20f5dd,_0x38a760,_0xcc1111,_0x385f15,_0x5752e7,_0x176f5e,_0x8946ff,_0x15f7b8,_0x2c1539,_0x5be81d=_0x807a4e['ajaxSetup']({

},_0xf33325),_0x3c1d85=_0x5be81d['context']||_0x5be81d,_0x586f3c=_0x5be81d['context']&&(_0x3c1d85['nodeType']||_0x3c1d85['jquery'])?_0x807a4e(_0x3c1d85):_0x807a4e['event'],_0x207a6e=_0x807a4e['Deferred'](),_0x146028=_0x807a4e['Callbacks']('once\x20memory'),_0x7b5763=_0x5be81d['statusCode']||{

},_0x325de5={

},_0x3c9b69={

},_0x562b12='canceled',_0x27ffa6={
'readyState':0x0,'getResponseHeader':function(_0x29cd68){
var _0x1eb23a;
if(_0x176f5e){
if(!_0xcc1111){
for(_0xcc1111={

};
_0x1eb23a=_0x12af8e['exec'](_0x38a760);
)_0xcc1111[_0x1eb23a[0x1]['toLowerCase']()]=_0x1eb23a[0x2];

}_0x1eb23a=_0xcc1111[_0x29cd68['toLowerCase']()];

}return null==_0x1eb23a?null:_0x1eb23a;

},'getAllResponseHeaders':function(){
return _0x176f5e?_0x38a760:null;

},'setRequestHeader':function(_0x202b0b,_0x45951b){
return null==_0x176f5e&&(_0x202b0b=_0x3c9b69[_0x202b0b['toLowerCase']()]=_0x3c9b69[_0x202b0b['toLowerCase']()]||_0x202b0b,_0x325de5[_0x202b0b]=_0x45951b),this;

},'overrideMimeType':function(_0x3d1c4b){
return null==_0x176f5e&&(_0x5be81d['mimeType']=_0x3d1c4b),this;

},'statusCode':function(_0x34fda6){
var _0x32173e;
if(_0x34fda6){
if(_0x176f5e)_0x27ffa6['always'](_0x34fda6[_0x27ffa6['status']]);
else{
for(_0x32173e in _0x34fda6)_0x7b5763[_0x32173e]=[_0x7b5763[_0x32173e],_0x34fda6[_0x32173e]];

}
}return this;

},'abort':function(_0x56b7da){
return _0x56b7da=_0x56b7da||_0x562b12,(_0x3df112&&_0x3df112['abort'](_0x56b7da),_0x34c14b(0x0,_0x56b7da),this);

}
};
if(_0x207a6e['promise'](_0x27ffa6),_0x5be81d['url']=((_0x14d209||_0x5be81d['url']||_0x32eca9['href'])+'')['replace'](_0x3b2caa,_0x32eca9['protocol']+'//'),_0x5be81d['type']=_0xf33325['method']||_0xf33325['type']||_0x5be81d['method']||_0x5be81d['type'],_0x5be81d['dataTypes']=(_0x5be81d['dataType']||'*')['toLowerCase']()['match'](_0x4aefad)||[''],null==_0x5be81d['crossDomain']){
_0x5752e7=_0x563cf7['createElement']('a');
try{
_0x5752e7['href']=_0x5be81d['url'],_0x5752e7['href']=_0x5752e7['href'],_0x5be81d['crossDomain']=_0x3aa353['protocol']+'//'+_0x3aa353['host']!=_0x5752e7['protocol']+'//'+_0x5752e7['host'];

}catch(_0x3733c2){
_0x5be81d['crossDomain']=!0x0;

}
}if(_0x5be81d['data']&&_0x5be81d['processData']&&'string'!=typeof _0x5be81d['data']&&(_0x5be81d['data']=_0x807a4e['param'](_0x5be81d['data'],_0x5be81d['traditional'])),_0x1d0c62(_0x971690,_0x5be81d,_0xf33325,_0x27ffa6),_0x176f5e)return _0x27ffa6;
(_0x8946ff=_0x807a4e['event']&&_0x5be81d['global'])&&0x0===_0x807a4e['active']++&&_0x807a4e['event']['trigger']('ajaxStart'),_0x5be81d['type']=_0x5be81d['type']['toUpperCase'](),_0x5be81d['hasContent']=!_0xafdc5c['test'](_0x5be81d['type']),_0x20f5dd=_0x5be81d['url']['replace'](_0x4ec0bb,''),_0x5be81d['hasContent']?_0x5be81d['data']&&_0x5be81d['processData']&&0x0===(_0x5be81d['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x5be81d['data']=_0x5be81d['data']['replace'](_0x5a769f,'+')):(_0x2c1539=_0x5be81d['url']['slice'](_0x20f5dd['length']),_0x5be81d['data']&&(_0x20f5dd+=(_0x588d7f['test'](_0x20f5dd)?'&':'?')+_0x5be81d['data'],delete _0x5be81d['data']),!0x1===_0x5be81d['cache']&&(_0x20f5dd=_0x20f5dd['replace'](_0x568016,'$1'),_0x2c1539=(_0x588d7f['test'](_0x20f5dd)?'&':'?')+'_='+_0x24635b++ +_0x2c1539),_0x5be81d['url']=_0x20f5dd+_0x2c1539),_0x5be81d['ifModified']&&(_0x807a4e['lastModified'][_0x20f5dd]&&_0x27ffa6['setRequestHeader']('If-Modified-Since',_0x807a4e['lastModified'][_0x20f5dd]),_0x807a4e['etag'][_0x20f5dd]&&_0x27ffa6['setRequestHeader']('If-None-Match',_0x807a4e['etag'][_0x20f5dd])),(_0x5be81d['data']&&_0x5be81d['hasContent']&&!0x1!==_0x5be81d['contentType']||_0xf33325['contentType'])&&_0x27ffa6['setRequestHeader']('Content-Type',_0x5be81d['contentType']),_0x27ffa6['setRequestHeader']('Accept',_0x5be81d['dataTypes'][0x0]&&_0x5be81d['accepts'][_0x5be81d['dataTypes'][0x0]]?_0x5be81d['accepts'][_0x5be81d['dataTypes'][0x0]]+('*'!==_0x5be81d['dataTypes'][0x0]?',\x20'+_0x56b706+';
\x20q=0.01':''):_0x5be81d['accepts']['*']);
for(_0x15f7b8 in _0x5be81d['headers'])_0x27ffa6['setRequestHeader'](_0x15f7b8,_0x5be81d['headers'][_0x15f7b8]);
if(_0x5be81d['beforeSend']&&(!0x1===_0x5be81d['beforeSend']['call'](_0x3c1d85,_0x27ffa6,_0x5be81d)||_0x176f5e))return _0x27ffa6['abort']();
if(_0x562b12='abort',_0x146028['add'](_0x5be81d['complete']),_0x27ffa6['done'](_0x5be81d['success']),_0x27ffa6['fail'](_0x5be81d['error']),_0x3df112=_0x1d0c62(_0x1c6bcd,_0x5be81d,_0xf33325,_0x27ffa6)){
if(_0x27ffa6['readyState']=0x1,_0x8946ff&&_0x586f3c['trigger']('ajaxSend',[_0x27ffa6,_0x5be81d]),_0x176f5e)return _0x27ffa6;
_0x5be81d['async']&&0x0<_0x5be81d['timeout']&&(_0x385f15=_0x15a926['setTimeout'](function(){
_0x27ffa6['abort']('timeout');

},_0x5be81d['timeout']));
try{
_0x176f5e=!0x1,_0x3df112['send'](_0x325de5,_0x34c14b);

}catch(_0x52c773){
if(_0x176f5e)throw _0x52c773;
_0x34c14b(-0x1,_0x52c773);

}
}else _0x34c14b(-0x1,'No\x20Transport');
return _0x27ffa6;

},'getJSON':function(_0x413c9c,_0x3a6542,_0x4d67ec){
return _0x807a4e['get'](_0x413c9c,_0x3a6542,_0x4d67ec,'json');

},'getScript':function(_0x359c12,_0x2a8027){
return _0x807a4e['get'](_0x359c12,void 0x0,_0x2a8027,'script');

}
}),_0x807a4e['each'](['get','post'],function(_0xea7f67,_0x4f2322){
_0x807a4e[_0x4f2322]=function(_0x57c5e6,_0x4be1cb,_0x158699,_0x5169bd){
return _0x807a4e['isFunction'](_0x4be1cb)&&(_0x5169bd=_0x5169bd||_0x158699,_0x158699=_0x4be1cb,_0x4be1cb=void 0x0),_0x807a4e['ajax'](_0x807a4e['extend']({
'url':_0x57c5e6,'type':_0x4f2322,'dataType':_0x5169bd,'data':_0x4be1cb,'success':_0x158699
},_0x807a4e['isPlainObject'](_0x57c5e6)&&_0x57c5e6));

};

}),_0x807a4e['_evalUrl']=function(_0x501553){
return _0x807a4e['ajax']({
'url':_0x501553,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x807a4e['fn']['extend']({
'wrapAll':function(_0x8a3eb1){
var _0x4c4354;
return this[0x0]&&(_0x807a4e['isFunction'](_0x8a3eb1)&&(_0x8a3eb1=_0x8a3eb1['call'](this[0x0])),_0x4c4354=_0x807a4e(_0x8a3eb1,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x4c4354['insertBefore'](this[0x0]),_0x4c4354['map'](function(){
for(var _0x3291b6=this;
_0x3291b6['firstElementChild'];
)_0x3291b6=_0x3291b6['firstElementChild'];
return _0x3291b6;

})['append'](this)),this;

},'wrapInner':function(_0x756840){
return _0x807a4e['isFunction'](_0x756840)?this['each'](function(_0xdc60ae){
_0x807a4e(this)['wrapInner'](_0x756840['call'](this,_0xdc60ae));

}):this['each'](function(){
var _0x163f61=_0x807a4e(this),_0x4e4594=_0x163f61['contents']();
_0x4e4594['length']?_0x4e4594['wrapAll'](_0x756840):_0x163f61['append'](_0x756840);

});

},'wrap':function(_0x222c9f){
var _0x20568c=_0x807a4e['isFunction'](_0x222c9f);
return this['each'](function(_0x155d44){
_0x807a4e(this)['wrapAll'](_0x20568c?_0x222c9f['call'](this,_0x155d44):_0x222c9f);

});

},'unwrap':function(_0x543dfd){
return this['parent'](_0x543dfd)['not']('body')['each'](function(){
_0x807a4e(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x807a4e['expr']['pseudos']['hidden']=function(_0x1fac36){
return!_0x807a4e['expr']['pseudos']['visible'](_0x1fac36);

},_0x807a4e['expr']['pseudos']['visible']=function(_0x3ed0cd){
return!(!_0x3ed0cd['offsetWidth']&&!_0x3ed0cd['offsetHeight']&&!_0x3ed0cd['getClientRects']()['length']);

},_0x807a4e['ajaxSettings']['xhr']=function(){
try{
return new _0x15a926['XMLHttpRequest']();

}catch(_0x2968d1){

}
};
var _0x5b1414={
'0':0xc8,0x4c7:0xcc
},_0x53f1d6=_0x807a4e['ajaxSettings']['xhr']();
_0x4610f9['cors']=!!_0x53f1d6&&'withCredentials'in _0x53f1d6,_0x4610f9['ajax']=_0x53f1d6=!!_0x53f1d6,_0x807a4e['ajaxTransport'](function(_0x43148d){
var _0x134747,_0x355419;
if(_0x4610f9['cors']||_0x53f1d6&&!_0x43148d['crossDomain'])return{
'send':function(_0x5c351f,_0x511925){
var _0x3be01e,_0x4d0a06=_0x43148d['xhr']();
if(_0x4d0a06['open'](_0x43148d['type'],_0x43148d['url'],_0x43148d['async'],_0x43148d['username'],_0x43148d['password']),_0x43148d['xhrFields']){
for(_0x3be01e in _0x43148d['xhrFields'])_0x4d0a06[_0x3be01e]=_0x43148d['xhrFields'][_0x3be01e];

}_0x43148d['mimeType']&&_0x4d0a06['overrideMimeType']&&_0x4d0a06['overrideMimeType'](_0x43148d['mimeType']),_0x43148d['crossDomain']||_0x5c351f['X-Requested-With']||(_0x5c351f['X-Requested-With']='XMLHttpRequest');
for(_0x3be01e in _0x5c351f)_0x4d0a06['setRequestHeader'](_0x3be01e,_0x5c351f[_0x3be01e]);
_0x134747=function(_0x49cea0){
return function(){
_0x134747&&(_0x134747=_0x355419=_0x4d0a06['onload']=_0x4d0a06['onerror']=_0x4d0a06['onabort']=_0x4d0a06['onreadystatechange']=null,'abort'===_0x49cea0?_0x4d0a06['abort']():'error'===_0x49cea0?'number'!=typeof _0x4d0a06['status']?_0x511925(0x0,'error'):_0x511925(_0x4d0a06['status'],_0x4d0a06['statusText']):_0x511925(_0x5b1414[_0x4d0a06['status']]||_0x4d0a06['status'],_0x4d0a06['statusText'],'text'!==(_0x4d0a06['responseType']||'text')||'string'!=typeof _0x4d0a06['responseText']?{
'binary':_0x4d0a06['response']
}:{
'text':_0x4d0a06['responseText']
},_0x4d0a06['getAllResponseHeaders']()));

};

},_0x4d0a06['onload']=_0x134747(),_0x355419=_0x4d0a06['onerror']=_0x134747('error'),void 0x0!==_0x4d0a06['onabort']?_0x4d0a06['onabort']=_0x355419:_0x4d0a06['onreadystatechange']=function(){
0x4===_0x4d0a06['readyState']&&_0x15a926['setTimeout'](function(){
_0x134747&&_0x355419();

});

},_0x134747=_0x134747('abort');
try{
_0x4d0a06['send'](_0x43148d['hasContent']&&_0x43148d['data']||null);

}catch(_0x43644f){
if(_0x134747)throw _0x43644f;

}
},'abort':function(){
_0x134747&&_0x134747();

}
};

}),_0x807a4e['ajaxPrefilter'](function(_0x28193f){
_0x28193f['crossDomain']&&(_0x28193f['contents']['script']=!0x1);

}),_0x807a4e['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x5115a5){
return _0x807a4e['globalEval'](_0x5115a5),_0x5115a5;

}
}
}),_0x807a4e['ajaxPrefilter']('script',function(_0x44dee1){
void 0x0===_0x44dee1['cache']&&(_0x44dee1['cache']=!0x1),_0x44dee1['crossDomain']&&(_0x44dee1['type']='GET');

}),_0x807a4e['ajaxTransport']('script',function(_0x5cf183){
if(_0x5cf183['crossDomain']){
var _0x5ce322,_0x17cf50;
return{
'send':function(_0x1fae1e,_0x50fd9b){
_0x5ce322=_0x807a4e('<script>')['prop']({
'charset':_0x5cf183['scriptCharset'],'src':_0x5cf183['url']
})['on']('load\x20error',_0x17cf50=function(_0x204c6c){
_0x5ce322['remove'](),_0x17cf50=null,_0x204c6c&&_0x50fd9b('error'===_0x204c6c['type']?0x194:0xc8,_0x204c6c['type']);

}),_0x563cf7['head']['appendChild'](_0x5ce322[0x0]);

},'abort':function(){
_0x17cf50&&_0x17cf50();

}
};

}
});
var _0x1e7b3f=[],_0x328427=/(=)\?(?=&|$)|\?\?/;
_0x807a4e['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x27f929=_0x1e7b3f['pop']()||_0x807a4e['expando']+'_'+_0x24635b++;
return this[_0x27f929]=!0x0,_0x27f929;

}
}),_0x807a4e['ajaxPrefilter']('json\x20jsonp',function(_0x41c131,_0x14e33c,_0x3a65b2){
var _0x730d6,_0x54e5f1,_0x353e2c,_0xb052bc=!0x1!==_0x41c131['jsonp']&&(_0x328427['test'](_0x41c131['url'])?'url':'string'==typeof _0x41c131['data']&&0x0===(_0x41c131['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x328427['test'](_0x41c131['data'])&&'data');
if(_0xb052bc||'jsonp'===_0x41c131['dataTypes'][0x0])return _0x730d6=_0x41c131['jsonpCallback']=_0x807a4e['isFunction'](_0x41c131['jsonpCallback'])?_0x41c131['jsonpCallback']():_0x41c131['jsonpCallback'],_0xb052bc?_0x41c131[_0xb052bc]=_0x41c131[_0xb052bc]['replace'](_0x328427,'$1'+_0x730d6):!0x1!==_0x41c131['jsonp']&&(_0x41c131['url']+=(_0x588d7f['test'](_0x41c131['url'])?'&':'?')+_0x41c131['jsonp']+'='+_0x730d6),_0x41c131['converters']['script\x20json']=function(){
return _0x353e2c||_0x807a4e['error'](_0x730d6+'\x20was\x20not\x20called'),_0x353e2c[0x0];

},_0x41c131['dataTypes'][0x0]='json',_0x54e5f1=_0x15a926[_0x730d6],_0x15a926[_0x730d6]=function(){
_0x353e2c=arguments;

},_0x3a65b2['always'](function(){
void 0x0===_0x54e5f1?_0x807a4e(_0x15a926)['removeProp'](_0x730d6):_0x15a926[_0x730d6]=_0x54e5f1,_0x41c131[_0x730d6]&&(_0x41c131['jsonpCallback']=_0x14e33c['jsonpCallback'],_0x1e7b3f['push'](_0x730d6)),_0x353e2c&&_0x807a4e['isFunction'](_0x54e5f1)&&_0x54e5f1(_0x353e2c[0x0]),_0x353e2c=_0x54e5f1=void 0x0;

}),'script';

});
var _0x2b3490=_0x4610f9,_0x59d218,_0x5b5e62=_0x563cf7['implementation']['createHTMLDocument']('')['body'];
_0x59d218=(_0x5b5e62['innerHTML']='<form></form><form></form>',0x2===_0x5b5e62['childNodes']['length']),_0x2b3490['createHTMLDocument']=_0x59d218,_0x807a4e['parseHTML']=function(_0x274668,_0x2235bd,_0x144efb){
if('string'!=typeof _0x274668)return[];
'boolean'==typeof _0x2235bd&&(_0x144efb=_0x2235bd,_0x2235bd=!0x1);
var _0x1572d7,_0x3a5fc6,_0x54a4aa;
return _0x2235bd||(_0x4610f9['createHTMLDocument']?(_0x2235bd=_0x563cf7['implementation']['createHTMLDocument'](''),_0x1572d7=_0x2235bd['createElement']('base'),_0x1572d7['href']=_0x563cf7['location']['href'],_0x2235bd['head']['appendChild'](_0x1572d7)):_0x2235bd=_0x563cf7),_0x3a5fc6=_0x37ad1c['exec'](_0x274668),_0x54a4aa=!_0x144efb&&[],_0x3a5fc6?[_0x2235bd['createElement'](_0x3a5fc6[0x1])]:(_0x3a5fc6=_0x301446([_0x274668],_0x2235bd,_0x54a4aa),_0x54a4aa&&_0x54a4aa['length']&&_0x807a4e(_0x54a4aa)['remove'](),_0x807a4e['merge']([],_0x3a5fc6['childNodes']));

},_0x807a4e['fn']['load']=function(_0x2ef2b4,_0x3cfa9e,_0x4925bc){
var _0x391cf5,_0x42c0d9,_0xf5a76c,_0x4b6615=this,_0x31a877=_0x2ef2b4['indexOf']('\x20');
return-0x1<_0x31a877&&(_0x391cf5=_0x78d9a6(_0x2ef2b4['slice'](_0x31a877)),_0x2ef2b4=_0x2ef2b4['slice'](0x0,_0x31a877)),_0x807a4e['isFunction'](_0x3cfa9e)?(_0x4925bc=_0x3cfa9e,_0x3cfa9e=void 0x0):_0x3cfa9e&&'object'==typeof _0x3cfa9e&&(_0x42c0d9='POST'),0x0<_0x4b6615['length']&&_0x807a4e['ajax']({
'url':_0x2ef2b4,'type':_0x42c0d9||'GET','dataType':'html','data':_0x3cfa9e
})['done'](function(_0x2b930d){
_0xf5a76c=arguments,_0x4b6615['html'](_0x391cf5?_0x807a4e('<div>')['append'](_0x807a4e['parseHTML'](_0x2b930d))['find'](_0x391cf5):_0x2b930d);

})['always'](_0x4925bc&&function(_0x4bef99,_0x2a2bee){
_0x4b6615['each'](function(){
_0x4925bc['apply'](this,_0xf5a76c||[_0x4bef99['responseText'],_0x2a2bee,_0x4bef99]);

});

}),this;

},_0x807a4e['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x11d681,_0x50220f){
_0x807a4e['fn'][_0x50220f]=function(_0x5ce996){
return this['on'](_0x50220f,_0x5ce996);

};

}),_0x807a4e['expr']['pseudos']['animated']=function(_0x23c0f9){
return _0x807a4e['grep'](_0x807a4e['timers'],function(_0x278cb7){
return _0x23c0f9===_0x278cb7['elem'];

})['length'];

},_0x807a4e['offset']={
'setOffset':function(_0x6359fd,_0x198e36,_0x25dd0c){
var _0x61025f,_0x39fe53,_0x1faa98,_0x4717ba,_0x2bbf7,_0x32be6b,_0x5993fa=_0x807a4e['css'](_0x6359fd,'position'),_0x3c568d=_0x807a4e(_0x6359fd),_0x2f711c={

};
'static'===_0x5993fa&&(_0x6359fd['style']['position']='relative'),_0x2bbf7=_0x3c568d['offset'](),_0x1faa98=_0x807a4e['css'](_0x6359fd,'top'),_0x32be6b=_0x807a4e['css'](_0x6359fd,'left'),('absolute'===_0x5993fa||'fixed'===_0x5993fa)&&-0x1<(_0x1faa98+_0x32be6b)['indexOf']('auto')?(_0x61025f=_0x3c568d['position'](),_0x4717ba=_0x61025f['top'],_0x39fe53=_0x61025f['left']):(_0x4717ba=parseFloat(_0x1faa98)||0x0,_0x39fe53=parseFloat(_0x32be6b)||0x0),_0x807a4e['isFunction'](_0x198e36)&&(_0x198e36=_0x198e36['call'](_0x6359fd,_0x25dd0c,_0x807a4e['extend']({

},_0x2bbf7))),null!=_0x198e36['top']&&(_0x2f711c['top']=_0x198e36['top']-_0x2bbf7['top']+_0x4717ba),null!=_0x198e36['left']&&(_0x2f711c['left']=_0x198e36['left']-_0x2bbf7['left']+_0x39fe53),'using'in _0x198e36?_0x198e36['using']['call'](_0x6359fd,_0x2f711c):_0x3c568d['css'](_0x2f711c);

}
},_0x807a4e['fn']['extend']({
'offset':function(_0x390af0){
if(arguments['length'])return void 0x0===_0x390af0?this:this['each'](function(_0x37aaae){
_0x807a4e['offset']['setOffset'](this,_0x390af0,_0x37aaae);

});
var _0x3de739,_0xa5f170,_0x114910,_0x1cadea,_0x2fd0f1=this[0x0];
if(_0x2fd0f1)return _0x2fd0f1['getClientRects']()['length']?(_0x114910=_0x2fd0f1['getBoundingClientRect'](),_0x3de739=_0x2fd0f1['ownerDocument'],_0xa5f170=_0x3de739['documentElement'],_0x1cadea=_0x3de739['defaultView'],{
'top':_0x114910['top']+_0x1cadea['pageYOffset']-_0xa5f170['clientTop'],'left':_0x114910['left']+_0x1cadea['pageXOffset']-_0xa5f170['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x227065,_0x2fb73a,_0x77f89f=this[0x0],_0x2f6c0b={
'top':0x0,'left':0x0
};
return'fixed'===_0x807a4e['css'](_0x77f89f,'position')?_0x2fb73a=_0x77f89f['getBoundingClientRect']():(_0x227065=this['offsetParent'](),_0x2fb73a=this['offset'](),_0x219b21(_0x227065[0x0],'html')||(_0x2f6c0b=_0x227065['offset']()),_0x2f6c0b={
'top':_0x2f6c0b['top']+_0x807a4e['css'](_0x227065[0x0],'borderTopWidth',!0x0),'left':_0x2f6c0b['left']+_0x807a4e['css'](_0x227065[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x2fb73a['top']-_0x2f6c0b['top']-_0x807a4e['css'](_0x77f89f,'marginTop',!0x0),'left':_0x2fb73a['left']-_0x2f6c0b['left']-_0x807a4e['css'](_0x77f89f,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0xb389b=this['offsetParent'];
_0xb389b&&'static'===_0x807a4e['css'](_0xb389b,'position');
)_0xb389b=_0xb389b['offsetParent'];
return _0xb389b||_0x3ceb40;

});

}
}),_0x807a4e['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x142d48,_0x231fed){
var _0x2dd925='pageYOffset'===_0x231fed;
_0x807a4e['fn'][_0x142d48]=function(_0x259a7a){
return _0x555451(this,function(_0x1fb479,_0x2fa1ca,_0x1b1f2d){
var _0x2744c1;
return _0x807a4e['isWindow'](_0x1fb479)?_0x2744c1=_0x1fb479:0x9===_0x1fb479['nodeType']&&(_0x2744c1=_0x1fb479['defaultView']),void 0x0===_0x1b1f2d?_0x2744c1?_0x2744c1[_0x231fed]:_0x1fb479[_0x2fa1ca]:void(_0x2744c1?_0x2744c1['scrollTo'](_0x2dd925?_0x2744c1['pageXOffset']:_0x1b1f2d,_0x2dd925?_0x1b1f2d:_0x2744c1['pageYOffset']):_0x1fb479[_0x2fa1ca]=_0x1b1f2d);

},_0x142d48,_0x259a7a,arguments['length']);

};

}),_0x807a4e['each'](['top','left'],function(_0x2d7a81,_0x22cf44){
_0x807a4e['cssHooks'][_0x22cf44]=_0x5a119a(_0x4610f9['pixelPosition'],function(_0x4d1b06,_0x30357d){
if(_0x30357d)return _0x30357d=_0x51fd64(_0x4d1b06,_0x22cf44),_0x4b7405['test'](_0x30357d)?_0x807a4e(_0x4d1b06)['position']()[_0x22cf44]+'px':_0x30357d;

});

}),_0x807a4e['each']({
'Height':'height','Width':'width'
},function(_0x46ac57,_0x229dc4){
_0x807a4e['each']({
'padding':'inner'+_0x46ac57,'content':_0x229dc4,'':'outer'+_0x46ac57
},function(_0xfa2b4f,_0x4704f){
_0x807a4e['fn'][_0x4704f]=function(_0x496251,_0x6ee9e){
var _0x109c6a=arguments['length']&&(_0xfa2b4f||'boolean'!=typeof _0x496251),_0x1a9d53=_0xfa2b4f||(!0x0===_0x496251||!0x0===_0x6ee9e?'margin':'border');
return _0x555451(this,function(_0x3a9718,_0x8ba701,_0x15d701){
var _0x5d6343;
return _0x807a4e['isWindow'](_0x3a9718)?0x0===_0x4704f['indexOf']('outer')?_0x3a9718['inner'+_0x46ac57]:_0x3a9718['document']['documentElement']['client'+_0x46ac57]:0x9===_0x3a9718['nodeType']?(_0x5d6343=_0x3a9718['documentElement'],Math['max'](_0x3a9718['body']['scroll'+_0x46ac57],_0x5d6343['scroll'+_0x46ac57],_0x3a9718['body']['offset'+_0x46ac57],_0x5d6343['offset'+_0x46ac57],_0x5d6343['client'+_0x46ac57])):void 0x0===_0x15d701?_0x807a4e['css'](_0x3a9718,_0x8ba701,_0x1a9d53):_0x807a4e['style'](_0x3a9718,_0x8ba701,_0x15d701,_0x1a9d53);

},_0x229dc4,_0x109c6a?_0x496251:void 0x0,_0x109c6a);

};

});

}),_0x807a4e['fn']['extend']({
'bind':function(_0x55761a,_0x4a2bed,_0x5972ae){
return this['on'](_0x55761a,null,_0x4a2bed,_0x5972ae);

},'unbind':function(_0x2ff51c,_0x3594ed){
return this['off'](_0x2ff51c,null,_0x3594ed);

},'delegate':function(_0x5b17a1,_0x221479,_0x2165dd,_0x3c8b12){
return this['on'](_0x221479,_0x5b17a1,_0x2165dd,_0x3c8b12);

},'undelegate':function(_0x2ddeed,_0x50be45,_0x1e5086){
return 0x1===arguments['length']?this['off'](_0x2ddeed,'**'):this['off'](_0x50be45,_0x2ddeed||'**',_0x1e5086);

}
}),_0x807a4e['holdReady']=function(_0x17c1e8){
_0x17c1e8?_0x807a4e['readyWait']++:_0x807a4e['ready'](!0x0);

},_0x807a4e['isArray']=Array['isArray'],_0x807a4e['parseJSON']=JSON['parse'],_0x807a4e['nodeName']=_0x219b21,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x807a4e;

});
var _0x2eb1c9=_0x15a926['jQuery'],_0x4e01fa=_0x15a926['$'];
return _0x807a4e['noConflict']=function(_0x2a85e1){
return _0x15a926['$']===_0x807a4e&&(_0x15a926['$']=_0x4e01fa),_0x2a85e1&&_0x15a926['jQuery']===_0x807a4e&&(_0x15a926['jQuery']=_0x2eb1c9),_0x807a4e;

},_0x394d22||(_0x15a926['jQuery']=_0x15a926['$']=_0x807a4e),_0x807a4e;

});
function getInternetExplorerVersion(){
var _0x25ff8c=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x25ff8c=parseFloat(RegExp['$1'])),_0x25ff8c;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x25d0b5){
for(var _0x5d5ea1=window['location']['search']['substring'](0x1)['split']('&'),_0x6b398=0x0;
_0x6b398<_0x5d5ea1['length'];
_0x6b398++){
var _0x1e3050=_0x5d5ea1[_0x6b398]['split']('=');
if(decodeURIComponent(_0x1e3050[0x0])==_0x25d0b5)return decodeURIComponent(_0x1e3050[0x1]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x4eca16,_0x18f77d){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x18f77d||null,this['settings']={

};
for(var _0x1fa224 in this['defaults'])this['settings'][_0x1fa224]=this['defaults'][_0x1fa224];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x4eca16)){
for(var _0x1c3ad3 in _0x4eca16)this['settings'][_0x1c3ad3]=_0x4eca16[_0x1c3ad3];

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
var _0xc98825=this,_0x2ab688=this['settings'],_0x5bb952={

},_0x423cd9;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x5bb952=jukebox['Manager']['features']);
if(!0x0===_0x5bb952['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x5bcb59=function(_0x2ee4cc){
_0xc98825['__addToManager'](_0x2ee4cc);

};
this['context']['addEventListener']('canplaythrough',_0x5bcb59,!0x0),window['setTimeout'](function(){
_0xc98825['context']['removeEventListener']('canplaythrough',_0x5bcb59,!0x0),_0x5bcb59('timeout');

},_0x2ab688['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x423cd9 in this['HTML5API'])this[_0x423cd9]=this['HTML5API'][_0x423cd9];
0x1<_0x5bb952['channels']?!0x0===_0x2ab688['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x2ab688['spritemap'][_0x2ab688['autoplay']]&&this['play'](_0x2ab688['autoplay']):0x1===_0x5bb952['channels']&&void 0x0!==_0x2ab688['spritemap'][_0x2ab688['autoplay']]&&(this['backgroundMusic']=_0x2ab688['spritemap'][_0x2ab688['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x2ab688['autoplay'])),0x1==_0x5bb952['channels']&&!0x0!==_0x2ab688['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0xc98825['isPlaying']&&(_0xc98825['pause'](),_0xc98825['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0xc98825['__wasAutoPaused']&&(_0xc98825['resume'](),delete _0xc98825['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x5bb952['flashaudio']){
for(_0x423cd9 in this['FLASHAPI'])this[_0x423cd9]=this['FLASHAPI'][_0x423cd9];
_0x5bb952=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x2ab688['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x5bb952),!0x0===_0x2ab688['autoplay']?this['play'](0x0):_0x2ab688['spritemap'][_0x2ab688['autoplay']]&&this['play'](_0x2ab688['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x11a27f){
var _0x271d9d,_0x2d170b=this['settings']['flashMediaElement'],_0x127e68,_0x4351ef={
'flashvars':_0x11a27f['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x271d9d=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x271d9d);
var _0x5c8bbd=document['createElement']('object');
_0x5c8bbd['id']='jukebox-flashstream-'+this['id'],_0x5c8bbd['setAttribute']('type','application/x-shockwave-flash'),_0x5c8bbd['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x5c8bbd['setAttribute']('width','0'),_0x5c8bbd['setAttribute']('height','0'),_0x4351ef['movie']=_0x2d170b+'?x='+(Date['now']?Date['now']():+new Date()),_0x4351ef['flashvars']=_0x11a27f['join']('&amp;
');
for(_0x127e68 in _0x4351ef)_0x11a27f=document['createElement']('param'),_0x11a27f['setAttribute']('name',_0x127e68),_0x11a27f['setAttribute']('value',_0x4351ef[_0x127e68]),_0x5c8bbd['appendChild'](_0x11a27f);
_0x271d9d['outerHTML']=_0x5c8bbd['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x271d9d=document['createElement']('embed'),_0x271d9d['id']='jukebox-flashstream-'+this['id'],_0x271d9d['setAttribute']('type','application/x-shockwave-flash'),_0x271d9d['setAttribute']('width','100'),_0x271d9d['setAttribute']('height','100'),_0x4351ef['play']=!0x1,_0x4351ef['loop']=!0x1,_0x4351ef['src']=_0x2d170b+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x127e68 in _0x4351ef)_0x271d9d['setAttribute'](_0x127e68,_0x4351ef[_0x127e68]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x271d9d),this['context']=_0x271d9d;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x51abe2=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x51abe2,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x51abe2-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x5c97f2,_0x193ab0){
if(null!==this['isPlaying']&&!0x0!==_0x193ab0)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x5c97f2,this['id']);
else{
var _0x4642f0=this['settings']['spritemap'],_0x1b5e82;
if(void 0x0!==_0x4642f0[_0x5c97f2])_0x1b5e82=_0x4642f0[_0x5c97f2]['start'];
else{
if('number'===typeof _0x5c97f2){
_0x1b5e82=_0x5c97f2;
for(var _0x21af4b in _0x4642f0)if(_0x1b5e82>=_0x4642f0[_0x21af4b]['start']&&_0x1b5e82<=_0x4642f0[_0x21af4b]['end']){
_0x5c97f2=_0x21af4b;
break;

}
}
}void 0x0!==_0x1b5e82&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x4642f0[_0x5c97f2])&&(this['isPlaying']=this['settings']['spritemap'][_0x5c97f2],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x1b5e82));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x2d4c5c){
_0x2d4c5c='number'===typeof _0x2d4c5c?_0x2d4c5c:this['__lastPosition'];
if(null!==_0x2d4c5c)return this['play'](_0x2d4c5c),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x1441e4){
return this['context']['volume']=_0x1441e4,0.0001>Math['abs'](this['context']['volume']-_0x1441e4)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x56a74f){
try{
return this['context']['currentTime']=_0x56a74f,!0x0;

}catch(_0x3d4173){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x3795d5){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x3795d5),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x2bd380){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x2bd380):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x2429a0){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x143f89 in this['defaults'])this['settings'][_0x143f89]=this['defaults'][_0x143f89];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x2429a0)){
for(var _0x3859ee in _0x2429a0)this['settings'][_0x3859ee]=_0x2429a0[_0x3859ee];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x4c00e9=window['Audio']&&new Audio();
if(_0x4c00e9&&_0x4c00e9['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x4621ff=[{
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
}],_0x495c59,_0x1a3a01,_0x12c6d5=0x0,_0xe36526=_0x4621ff['length'];
_0x12c6d5<_0xe36526;
_0x12c6d5++)if(_0x1a3a01=_0x4621ff[_0x12c6d5]['e'],_0x4621ff[_0x12c6d5]['m']['length']&&'object'===typeof _0x4621ff[_0x12c6d5]['m']){
for(var _0x3f8257=0x0,_0x564156=_0x4621ff[_0x12c6d5]['m']['length'];
_0x3f8257<_0x564156;
_0x3f8257++)if(_0x495c59=_0x4621ff[_0x12c6d5]['m'][_0x3f8257],''!==_0x4c00e9['canPlayType'](_0x495c59)){
this['codecs'][_0x1a3a01]=_0x495c59;
break;

}else this['codecs'][_0x1a3a01]||(this['codecs'][_0x1a3a01]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x4c00e9['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x4c00e9['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x99cff0){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x28231f){
return this['__players']&&void 0x0!==this['__players'][_0x28231f]?this['__players'][_0x28231f]:null;

},'__getClone':function(_0x45063f,_0x1939dd){
for(var _0x132721 in this['__clones']){
var _0x390456=this['__clones'][_0x132721];
if(null===_0x390456['isPlaying']&&_0x390456['origin']===_0x45063f)return _0x390456;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x1939dd)){
_0x132721={

};
for(var _0xe8d2b1 in _0x1939dd)_0x132721[_0xe8d2b1]=_0x1939dd[_0xe8d2b1];
return _0x132721['autoplay']=!0x1,_0xe8d2b1=new jukebox['Player'](_0x132721,_0x45063f),_0xe8d2b1['isClone']=!0x0,_0xe8d2b1['wasReady']=!0x1,this['__clones'][_0xe8d2b1['id']]=_0xe8d2b1;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x3232e4=this['__queue'][0x0],_0xd88eeb=this['__getPlayerById'](_0x3232e4['origin']);
if(null!==_0xd88eeb){
var _0x4ad97e=this['__getClone'](_0x3232e4['origin'],_0xd88eeb['settings']);
null!==_0x4ad97e&&(!0x0===this['features']['volume']&&(_0xd88eeb=this['__players'][_0x3232e4['origin']])&&_0x4ad97e['setVolume'](_0xd88eeb['getVolume']()),this['add'](_0x4ad97e),_0x4ad97e['play'](_0x3232e4['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x4ad97e in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x3232e4=this['__queue'][0x0],_0xd88eeb=this['__getPlayerById'](_0x3232e4['origin']),null!==_0xd88eeb&&_0xd88eeb['play'](_0x3232e4['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x3232e4=this['__players'][_0x4ad97e],_0xd88eeb=_0x3232e4['getCurrentTime']()||0x0,_0x3232e4['isPlaying']&&!0x1===_0x3232e4['wasReady']?_0x3232e4['wasReady']=_0x3232e4['setCurrentTime'](_0x3232e4['isPlaying']['start']):_0x3232e4['isPlaying']&&!0x0===_0x3232e4['wasReady']?_0xd88eeb>_0x3232e4['isPlaying']['end']&&(!0x0===_0x3232e4['isPlaying']['loop']?_0x3232e4['play'](_0x3232e4['isPlaying']['start'],!0x0):_0x3232e4['stop']()):_0x3232e4['isClone']&&null===_0x3232e4['isPlaying']?this['remove'](_0x3232e4):void 0x0!==_0x3232e4['backgroundMusic']&&null===_0x3232e4['isPlaying']&&_0xd88eeb>_0x3232e4['backgroundMusic']['end']&&_0x3232e4['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x434a99){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x434a99)&&(_0x434a99=[_0x434a99]);
for(var _0x56b843=0x0,_0x160754=_0x434a99['length'];
_0x56b843<_0x160754;
_0x56b843++){
var _0x4a4ea0=_0x434a99[_0x56b843],_0x44dcfc=_0x4a4ea0['match'](/\.([^\.]*)$/)[0x1];
if(_0x44dcfc&&this['codecs'][_0x44dcfc])return _0x4a4ea0;

}return null;

},'add':function(_0x318693){
return _0x318693 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x318693['id']]?(this['__playersLength']++,this['__players'][_0x318693['id']]=_0x318693,!0x0):!0x1;

},'remove':function(_0x38e6f0){
return _0x38e6f0 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x38e6f0['id']]?(this['__playersLength']--,delete this['__players'][_0x38e6f0['id']],!0x0):!0x1;

},'addToQueue':function(_0x2f45eb,_0x404ec9){
return('string'===typeof _0x2f45eb||'number'===typeof _0x2f45eb)&&void 0x0!==this['__players'][_0x404ec9]?(this['__queue']['push']({
'pointer':_0x2f45eb,'origin':_0x404ec9
}),!0x0):!0x1;

}
},(function(){
var _0xc61adb=function(){
this['init']();

};
_0xc61adb['prototype']={
'init':function(){
var _0x4ec50e=this||_0x3f3ba2;
return _0x4ec50e['_counter']=0x3e8,_0x4ec50e['_html5AudioPool']=[],_0x4ec50e['html5PoolSize']=0xa,_0x4ec50e['_codecs']={

},_0x4ec50e['_howls']=[],_0x4ec50e['_muted']=!0x1,_0x4ec50e['_volume']=0x1,_0x4ec50e['_canPlayEvent']='canplaythrough',_0x4ec50e['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x4ec50e['masterGain']=null,_0x4ec50e['noAudio']=!0x1,_0x4ec50e['usingWebAudio']=!0x0,_0x4ec50e['autoSuspend']=!0x1,_0x4ec50e['ctx']=null,_0x4ec50e['autoUnlock']=!0x0,_0x4ec50e['_setup'](),_0x4ec50e;

},'volume':function(_0x17d34b){
var _0x58dd92=this||_0x3f3ba2;
_0x17d34b=parseFloat(_0x17d34b),_0x58dd92['ctx']||_0x5653f7();
if('undefined'!==typeof _0x17d34b&&0x0<=_0x17d34b&&0x1>=_0x17d34b){
_0x58dd92['_volume']=_0x17d34b;
if(_0x58dd92['_muted'])return _0x58dd92;
_0x58dd92['usingWebAudio']&&_0x58dd92['masterGain']['gain']['setValueAtTime'](_0x17d34b,_0x3f3ba2['ctx']['currentTime']);
for(var _0x52a770=0x0;
_0x52a770<_0x58dd92['_howls']['length'];
_0x52a770++)if(!_0x58dd92['_howls'][_0x52a770]['_webAudio'])for(var _0x4cc82b=_0x58dd92['_howls'][_0x52a770]['_getSoundIds'](),_0x569402=0x0;
_0x569402<_0x4cc82b['length'];
_0x569402++){
var _0x1ff872=_0x58dd92['_howls'][_0x52a770]['_soundById'](_0x4cc82b[_0x569402]);
_0x1ff872&&_0x1ff872['_node']&&(_0x1ff872['_node']['volume']=_0x1ff872['_volume']*_0x17d34b);

}return _0x58dd92;

}return _0x58dd92['_volume'];

},'mute':function(_0x2ad739){
var _0x701ce6=this||_0x3f3ba2;
_0x701ce6['ctx']||_0x5653f7(),_0x701ce6['_muted']=_0x2ad739,_0x701ce6['usingWebAudio']&&_0x701ce6['masterGain']['gain']['setValueAtTime'](_0x2ad739?0x0:_0x701ce6['_volume'],_0x3f3ba2['ctx']['currentTime']);
for(var _0x1aa1be=0x0;
_0x1aa1be<_0x701ce6['_howls']['length'];
_0x1aa1be++)if(!_0x701ce6['_howls'][_0x1aa1be]['_webAudio'])for(var _0x16e2a7=_0x701ce6['_howls'][_0x1aa1be]['_getSoundIds'](),_0x5b604e=0x0;
_0x5b604e<_0x16e2a7['length'];
_0x5b604e++){
var _0x17467c=_0x701ce6['_howls'][_0x1aa1be]['_soundById'](_0x16e2a7[_0x5b604e]);
_0x17467c&&_0x17467c['_node']&&(_0x17467c['_node']['muted']=_0x2ad739?!0x0:_0x17467c['_muted']);

}return _0x701ce6;

},'stop':function(){
for(var _0x39dea0=this||_0x3f3ba2,_0x1ddaba=0x0;
_0x1ddaba<_0x39dea0['_howls']['length'];
_0x1ddaba++)_0x39dea0['_howls'][_0x1ddaba]['stop']();
return _0x39dea0;

},'unload':function(){
for(var _0x42fffa=this||_0x3f3ba2,_0x294d2d=_0x42fffa['_howls']['length']-0x1;
0x0<=_0x294d2d;
_0x294d2d--)_0x42fffa['_howls'][_0x294d2d]['unload']();
return _0x42fffa['usingWebAudio']&&_0x42fffa['ctx']&&'undefined'!==typeof _0x42fffa['ctx']['close']&&(_0x42fffa['ctx']['close'](),_0x42fffa['ctx']=null,_0x5653f7()),_0x42fffa;

},'codecs':function(_0x4a0b46){
return(this||_0x3f3ba2)['_codecs'][_0x4a0b46['replace'](/^x-/,'')];

},'_setup':function(){
var _0x1b979e=this||_0x3f3ba2;
_0x1b979e['state']=_0x1b979e['ctx']?_0x1b979e['ctx']['state']||'suspended':'suspended',_0x1b979e['_autoSuspend']();
if(!_0x1b979e['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x5bf260=new Audio();
'undefined'===typeof _0x5bf260['oncanplaythrough']&&(_0x1b979e['_canPlayEvent']='canplay');

}catch(_0x3ee1a4){
_0x1b979e['noAudio']=!0x0;

}else _0x1b979e['noAudio']=!0x0;

}try{
_0x5bf260=new Audio(),_0x5bf260['muted']&&(_0x1b979e['noAudio']=!0x0);

}catch(_0x2f05a){

}return _0x1b979e['noAudio']||_0x1b979e['_setupCodecs'](),_0x1b979e;

},'_setupCodecs':function(){
var _0x4d766d=this||_0x3f3ba2,_0x553e11=null;
try{
_0x553e11='undefined'!==typeof Audio?new Audio():null;

}catch(_0x548928){
return _0x4d766d;

}if(!_0x553e11||'function'!==typeof _0x553e11['canPlayType'])return _0x4d766d;
var _0x5f2fd2=_0x553e11['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x808410=_0x4d766d['_navigator']&&_0x4d766d['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x808410=_0x808410&&0x21>parseInt(_0x808410[0x0]['split']('/')[0x1],0xa);
return _0x4d766d['_codecs']={
'mp3':!(_0x808410||!_0x5f2fd2&&!_0x553e11['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x5f2fd2,'opus':!!_0x553e11['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x553e11['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x553e11['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x553e11['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x553e11['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x553e11['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x553e11['canPlayType']('audio/x-m4a;
')||_0x553e11['canPlayType']('audio/m4a;
')||_0x553e11['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x553e11['canPlayType']('audio/x-m4b;
')||_0x553e11['canPlayType']('audio/m4b;
')||_0x553e11['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x553e11['canPlayType']('audio/x-mp4;
')||_0x553e11['canPlayType']('audio/mp4;
')||_0x553e11['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x553e11['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x553e11['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x553e11['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x553e11['canPlayType']('audio/x-flac;
')||_0x553e11['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x4d766d;

},'_unlockAudio':function(){
var _0x2fedca=this||_0x3f3ba2;
if(!_0x2fedca['_audioUnlocked']&&_0x2fedca['ctx']){
_0x2fedca['_audioUnlocked']=!0x1,_0x2fedca['autoUnlock']=!0x1,!_0x2fedca['_mobileUnloaded']&&0xac44!==_0x2fedca['ctx']['sampleRate']&&(_0x2fedca['_mobileUnloaded']=!0x0,_0x2fedca['unload']()),_0x2fedca['_scratchBuffer']=_0x2fedca['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x4e5256=function(){
for(;
_0x2fedca['_html5AudioPool']['length']<_0x2fedca['html5PoolSize'];
)try{
var _0x54ab0f=new Audio();
_0x54ab0f['_unlocked']=!0x0,_0x2fedca['_releaseHtml5Audio'](_0x54ab0f);

}catch(_0x43512d){
_0x2fedca['noAudio']=!0x0;
break;

}for(_0x54ab0f=0x0;
_0x54ab0f<_0x2fedca['_howls']['length'];
_0x54ab0f++)if(!_0x2fedca['_howls'][_0x54ab0f]['_webAudio'])for(var _0x570d22=_0x2fedca['_howls'][_0x54ab0f]['_getSoundIds'](),_0x5b9493=0x0;
_0x5b9493<_0x570d22['length'];
_0x5b9493++){
var _0x30abe3=_0x2fedca['_howls'][_0x54ab0f]['_soundById'](_0x570d22[_0x5b9493]);
_0x30abe3&&_0x30abe3['_node']&&!_0x30abe3['_node']['_unlocked']&&(_0x30abe3['_node']['_unlocked']=!0x0,_0x30abe3['_node']['load']());

}_0x2fedca['_autoResume']();
var _0xcb0504=_0x2fedca['ctx']['createBufferSource']();
_0xcb0504['buffer']=_0x2fedca['_scratchBuffer'],_0xcb0504['connect'](_0x2fedca['ctx']['destination']),'undefined'===typeof _0xcb0504['start']?_0xcb0504['noteOn'](0x0):_0xcb0504['start'](0x0),'function'===typeof _0x2fedca['ctx']['resume']&&_0x2fedca['ctx']['resume'](),_0xcb0504['onended']=function(){
_0xcb0504['disconnect'](0x0),_0x2fedca['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x4e5256,!0x0),document['removeEventListener']('touchend',_0x4e5256,!0x0),document['removeEventListener']('click',_0x4e5256,!0x0);
for(var _0x3d7f0f=0x0;
_0x3d7f0f<_0x2fedca['_howls']['length'];
_0x3d7f0f++)_0x2fedca['_howls'][_0x3d7f0f]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x4e5256,!0x0),document['addEventListener']('touchend',_0x4e5256,!0x0),document['addEventListener']('click',_0x4e5256,!0x0),_0x2fedca;

}
},'_obtainHtml5Audio':function(){
var _0x19ef24=this||_0x3f3ba2;
if(_0x19ef24['_html5AudioPool']['length'])return _0x19ef24['_html5AudioPool']['pop']();
return(_0x19ef24=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x19ef24 instanceof Promise||'function'===typeof _0x19ef24['then'])&&_0x19ef24['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x3eea75){
var _0x2f48cc=this||_0x3f3ba2;
return _0x3eea75['_unlocked']&&_0x2f48cc['_html5AudioPool']['push'](_0x3eea75),_0x2f48cc;

},'_autoSuspend':function(){
var _0x121bd8=this;
if(_0x121bd8['autoSuspend']&&_0x121bd8['ctx']&&'undefined'!==typeof _0x121bd8['ctx']['suspend']&&_0x3f3ba2['usingWebAudio']){
for(var _0x44aadd=0x0;
_0x44aadd<_0x121bd8['_howls']['length'];
_0x44aadd++)if(_0x121bd8['_howls'][_0x44aadd]['_webAudio']){
for(var _0x31f9aa=0x0;
_0x31f9aa<_0x121bd8['_howls'][_0x44aadd]['_sounds']['length'];
_0x31f9aa++)if(!_0x121bd8['_howls'][_0x44aadd]['_sounds'][_0x31f9aa]['_paused'])return _0x121bd8;

}return _0x121bd8['_suspendTimer']&&clearTimeout(_0x121bd8['_suspendTimer']),_0x121bd8['_suspendTimer']=setTimeout(function(){
if(_0x121bd8['autoSuspend']){
_0x121bd8['_suspendTimer']=null,_0x121bd8['state']='suspending';
var _0x3a8fc6=function(){
_0x121bd8['state']='suspended',_0x121bd8['_resumeAfterSuspend']&&(delete _0x121bd8['_resumeAfterSuspend'],_0x121bd8['_autoResume']());

};
_0x121bd8['ctx']['suspend']()['then'](_0x3a8fc6,_0x3a8fc6);

}
},0x7530),_0x121bd8;

}
},'_autoResume':function(){
var _0x36776b=this;
if(_0x36776b['ctx']&&'undefined'!==typeof _0x36776b['ctx']['resume']&&_0x3f3ba2['usingWebAudio'])return'running'===_0x36776b['state']&&'interrupted'!==_0x36776b['ctx']['state']&&_0x36776b['_suspendTimer']?(clearTimeout(_0x36776b['_suspendTimer']),_0x36776b['_suspendTimer']=null):'suspended'===_0x36776b['state']||'running'===_0x36776b['state']&&'interrupted'===_0x36776b['ctx']['state']?(_0x36776b['ctx']['resume']()['then'](function(){
_0x36776b['state']='running';
for(var _0x250460=0x0;
_0x250460<_0x36776b['_howls']['length'];
_0x250460++)_0x36776b['_howls'][_0x250460]['_emit']('resume');

}),_0x36776b['_suspendTimer']&&(clearTimeout(_0x36776b['_suspendTimer']),_0x36776b['_suspendTimer']=null)):'suspending'===_0x36776b['state']&&(_0x36776b['_resumeAfterSuspend']=!0x0),_0x36776b;

}
};
var _0x3f3ba2=new _0xc61adb(),_0x970e9f=function(_0x3ff388){
!_0x3ff388['src']||0x0===_0x3ff388['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x3ff388);

};
_0x970e9f['prototype']={
'init':function(_0x2d9bb1){
var _0x3962a1=this;
return _0x3f3ba2['ctx']||_0x5653f7(),_0x3962a1['_autoplay']=_0x2d9bb1['autoplay']||!0x1,_0x3962a1['_format']='string'!==typeof _0x2d9bb1['format']?_0x2d9bb1['format']:[_0x2d9bb1['format']],_0x3962a1['_html5']=_0x2d9bb1['html5']||!0x1,_0x3962a1['_muted']=_0x2d9bb1['mute']||!0x1,_0x3962a1['_loop']=_0x2d9bb1['loop']||!0x1,_0x3962a1['_pool']=_0x2d9bb1['pool']||0x5,_0x3962a1['_preload']='boolean'===typeof _0x2d9bb1['preload']||'metadata'===_0x2d9bb1['preload']?_0x2d9bb1['preload']:!0x0,_0x3962a1['_rate']=_0x2d9bb1['rate']||0x1,_0x3962a1['_sprite']=_0x2d9bb1['sprite']||{

},_0x3962a1['_src']='string'!==typeof _0x2d9bb1['src']?_0x2d9bb1['src']:[_0x2d9bb1['src']],_0x3962a1['_volume']=void 0x0!==_0x2d9bb1['volume']?_0x2d9bb1['volume']:0x1,_0x3962a1['_xhr']={
'method':_0x2d9bb1['xhr']&&_0x2d9bb1['xhr']['method']?_0x2d9bb1['xhr']['method']:'GET','headers':_0x2d9bb1['xhr']&&_0x2d9bb1['xhr']['headers']?_0x2d9bb1['xhr']['headers']:null,'withCredentials':_0x2d9bb1['xhr']&&_0x2d9bb1['xhr']['withCredentials']?_0x2d9bb1['xhr']['withCredentials']:!0x1
},_0x3962a1['_duration']=0x0,_0x3962a1['_state']='unloaded',_0x3962a1['_sounds']=[],_0x3962a1['_endTimers']={

},_0x3962a1['_queue']=[],_0x3962a1['_playLock']=!0x1,_0x3962a1['_onend']=_0x2d9bb1['onend']?[{
'fn':_0x2d9bb1['onend']
}]:[],_0x3962a1['_onfade']=_0x2d9bb1['onfade']?[{
'fn':_0x2d9bb1['onfade']
}]:[],_0x3962a1['_onload']=_0x2d9bb1['onload']?[{
'fn':_0x2d9bb1['onload']
}]:[],_0x3962a1['_onloaderror']=_0x2d9bb1['onloaderror']?[{
'fn':_0x2d9bb1['onloaderror']
}]:[],_0x3962a1['_onplayerror']=_0x2d9bb1['onplayerror']?[{
'fn':_0x2d9bb1['onplayerror']
}]:[],_0x3962a1['_onpause']=_0x2d9bb1['onpause']?[{
'fn':_0x2d9bb1['onpause']
}]:[],_0x3962a1['_onplay']=_0x2d9bb1['onplay']?[{
'fn':_0x2d9bb1['onplay']
}]:[],_0x3962a1['_onstop']=_0x2d9bb1['onstop']?[{
'fn':_0x2d9bb1['onstop']
}]:[],_0x3962a1['_onmute']=_0x2d9bb1['onmute']?[{
'fn':_0x2d9bb1['onmute']
}]:[],_0x3962a1['_onvolume']=_0x2d9bb1['onvolume']?[{
'fn':_0x2d9bb1['onvolume']
}]:[],_0x3962a1['_onrate']=_0x2d9bb1['onrate']?[{
'fn':_0x2d9bb1['onrate']
}]:[],_0x3962a1['_onseek']=_0x2d9bb1['onseek']?[{
'fn':_0x2d9bb1['onseek']
}]:[],_0x3962a1['_onunlock']=_0x2d9bb1['onunlock']?[{
'fn':_0x2d9bb1['onunlock']
}]:[],_0x3962a1['_onresume']=[],_0x3962a1['_webAudio']=_0x3f3ba2['usingWebAudio']&&!_0x3962a1['_html5'],'undefined'!==typeof _0x3f3ba2['ctx']&&_0x3f3ba2['ctx']&&_0x3f3ba2['autoUnlock']&&_0x3f3ba2['_unlockAudio'](),_0x3f3ba2['_howls']['push'](_0x3962a1),_0x3962a1['_autoplay']&&_0x3962a1['_queue']['push']({
'event':'play','action':function(){
_0x3962a1['play']();

}
}),_0x3962a1['_preload']&&'none'!==_0x3962a1['_preload']&&_0x3962a1['load'](),_0x3962a1;

},'load':function(){
var _0x13f203=null;
if(_0x3f3ba2['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x3de9b4=0x0;
_0x3de9b4<this['_src']['length'];
_0x3de9b4++){
var _0x2e287b,_0x6d0e79;
if(this['_format']&&this['_format'][_0x3de9b4])_0x2e287b=this['_format'][_0x3de9b4];
else{
_0x6d0e79=this['_src'][_0x3de9b4];
if('string'!==typeof _0x6d0e79){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x2e287b=/^data:audio\/([^;
,]+);
/i['exec'](_0x6d0e79))||(_0x2e287b=/\.([^.]+)$/['exec'](_0x6d0e79['split']('?',0x1)[0x0])),_0x2e287b&&(_0x2e287b=_0x2e287b[0x1]['toLowerCase']());

}_0x2e287b||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x2e287b&&_0x3f3ba2['codecs'](_0x2e287b)){
_0x13f203=this['_src'][_0x3de9b4];
break;

}
}if(_0x13f203){
this['_src']=_0x13f203,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x13f203['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x3c014a(this);
if(this['_webAudio']){
var _0x2ec857=this,_0x2b845a=_0x2ec857['_src'];
if(_0x486af7[_0x2b845a])_0x2ec857['_duration']=_0x486af7[_0x2b845a]['duration'],_0x20e109(_0x2ec857);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x2b845a)){
_0x13f203=atob(_0x2b845a['split'](',')[0x1]),_0x3de9b4=new Uint8Array(_0x13f203['length']);
for(_0x2e287b=0x0;
_0x2e287b<_0x13f203['length'];
++_0x2e287b)_0x3de9b4[_0x2e287b]=_0x13f203['charCodeAt'](_0x2e287b);
_0x215870(_0x3de9b4['buffer'],_0x2ec857);

}else{
var _0x1fbd5f=new XMLHttpRequest();
_0x1fbd5f['open'](_0x2ec857['_xhr']['method'],_0x2b845a,!0x0),_0x1fbd5f['withCredentials']=_0x2ec857['_xhr']['withCredentials'],_0x1fbd5f['responseType']='arraybuffer',_0x2ec857['_xhr']['headers']&&Object['keys'](_0x2ec857['_xhr']['headers'])['forEach'](function(_0x2591b3){
_0x1fbd5f['setRequestHeader'](_0x2591b3,_0x2ec857['_xhr']['headers'][_0x2591b3]);

}),_0x1fbd5f['onload']=function(){
var _0x481f33=(_0x1fbd5f['status']+'')[0x0];
'0'!==_0x481f33&&'2'!==_0x481f33&&'3'!==_0x481f33?_0x2ec857['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x1fbd5f['status']+'.'):_0x215870(_0x1fbd5f['response'],_0x2ec857);

},_0x1fbd5f['onerror']=function(){
_0x2ec857['_webAudio']&&(_0x2ec857['_html5']=!0x0,_0x2ec857['_webAudio']=!0x1,_0x2ec857['_sounds']=[],delete _0x486af7[_0x2b845a],_0x2ec857['load']());

};
try{
_0x1fbd5f['send']();

}catch(_0x41289f){
_0x1fbd5f['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x57698e,_0x2fe63b){
var _0x4d0d1f=this,_0x18cd16=null;
if('number'===typeof _0x57698e)_0x18cd16=_0x57698e,_0x57698e=null;
else{
if('string'===typeof _0x57698e&&'loaded'===_0x4d0d1f['_state']&&!_0x4d0d1f['_sprite'][_0x57698e])return null;
if('undefined'===typeof _0x57698e&&(_0x57698e='__default',!_0x4d0d1f['_playLock'])){
for(var _0x1c438a=0x0,_0x38aa62=0x0;
_0x38aa62<_0x4d0d1f['_sounds']['length'];
_0x38aa62++)_0x4d0d1f['_sounds'][_0x38aa62]['_paused']&&!_0x4d0d1f['_sounds'][_0x38aa62]['_ended']&&(_0x1c438a++,_0x18cd16=_0x4d0d1f['_sounds'][_0x38aa62]['_id']);
0x1===_0x1c438a?_0x57698e=null:_0x18cd16=null;

}
}var _0x106be1=_0x18cd16?_0x4d0d1f['_soundById'](_0x18cd16):_0x4d0d1f['_inactiveSound']();
if(!_0x106be1)return null;
_0x18cd16&&!_0x57698e&&(_0x57698e=_0x106be1['_sprite']||'__default');
if('loaded'!==_0x4d0d1f['_state']){
_0x106be1['_sprite']=_0x57698e,_0x106be1['_ended']=!0x1;
var _0x968f3d=_0x106be1['_id'];
return _0x4d0d1f['_queue']['push']({
'event':'play','action':function(){
_0x4d0d1f['play'](_0x968f3d);

}
}),_0x968f3d;

}if(_0x18cd16&&!_0x106be1['_paused'])return _0x2fe63b||_0x4d0d1f['_loadQueue']('play'),_0x106be1['_id'];
_0x4d0d1f['_webAudio']&&_0x3f3ba2['_autoResume']();
var _0x1bb26e=Math['max'](0x0,0x0<_0x106be1['_seek']?_0x106be1['_seek']:_0x4d0d1f['_sprite'][_0x57698e][0x0]/0x3e8),_0x1039e3=Math['max'](0x0,(_0x4d0d1f['_sprite'][_0x57698e][0x0]+_0x4d0d1f['_sprite'][_0x57698e][0x1])/0x3e8-_0x1bb26e),_0x38b4df=0x3e8*_0x1039e3/Math['abs'](_0x106be1['_rate']),_0x20ada3=_0x4d0d1f['_sprite'][_0x57698e][0x0]/0x3e8,_0x12a647=(_0x4d0d1f['_sprite'][_0x57698e][0x0]+_0x4d0d1f['_sprite'][_0x57698e][0x1])/0x3e8;
_0x106be1['_sprite']=_0x57698e,_0x106be1['_ended']=!0x1;
var _0x235874=function(){
_0x106be1['_paused']=!0x1,_0x106be1['_seek']=_0x1bb26e,_0x106be1['_start']=_0x20ada3,_0x106be1['_stop']=_0x12a647,_0x106be1['_loop']=!(!_0x106be1['_loop']&&!_0x4d0d1f['_sprite'][_0x57698e][0x2]);

};
if(_0x1bb26e>=_0x12a647)_0x4d0d1f['_ended'](_0x106be1);
else{
var _0x56958e=_0x106be1['_node'];
if(_0x4d0d1f['_webAudio'])_0x18cd16=function(){
_0x4d0d1f['_playLock']=!0x1,_0x235874(),_0x4d0d1f['_refreshBuffer'](_0x106be1),_0x56958e['gain']['setValueAtTime'](_0x106be1['_muted']||_0x4d0d1f['_muted']?0x0:_0x106be1['_volume'],_0x3f3ba2['ctx']['currentTime']),_0x106be1['_playStart']=_0x3f3ba2['ctx']['currentTime'],'undefined'===typeof _0x56958e['bufferSource']['start']?_0x106be1['_loop']?_0x56958e['bufferSource']['noteGrainOn'](0x0,_0x1bb26e,0x15180):_0x56958e['bufferSource']['noteGrainOn'](0x0,_0x1bb26e,_0x1039e3):_0x106be1['_loop']?_0x56958e['bufferSource']['start'](0x0,_0x1bb26e,0x15180):_0x56958e['bufferSource']['start'](0x0,_0x1bb26e,_0x1039e3),Infinity!==_0x38b4df&&(_0x4d0d1f['_endTimers'][_0x106be1['_id']]=setTimeout(_0x4d0d1f['_ended']['bind'](_0x4d0d1f,_0x106be1),_0x38b4df)),_0x2fe63b||setTimeout(function(){
_0x4d0d1f['_emit']('play',_0x106be1['_id']),_0x4d0d1f['_loadQueue']();

},0x0);

},'running'===_0x3f3ba2['state']&&'interrupted'!==_0x3f3ba2['ctx']['state']?_0x18cd16():(_0x4d0d1f['_playLock']=!0x0,_0x4d0d1f['once']('resume',_0x18cd16),_0x4d0d1f['_clearTimer'](_0x106be1['_id']));
else{
var _0x2b6000=function(){
_0x56958e['currentTime']=_0x1bb26e,_0x56958e['muted']=_0x106be1['_muted']||_0x4d0d1f['_muted']||_0x3f3ba2['_muted']||_0x56958e['muted'],_0x56958e['volume']=_0x106be1['_volume']*_0x3f3ba2['volume'](),_0x56958e['playbackRate']=_0x106be1['_rate'];
try{
var _0x522c67=_0x56958e['play']();
_0x522c67&&'undefined'!==typeof Promise&&(_0x522c67 instanceof Promise||'function'===typeof _0x522c67['then'])?(_0x4d0d1f['_playLock']=!0x0,_0x235874(),_0x522c67['then'](function(){
_0x4d0d1f['_playLock']=!0x1,_0x56958e['_unlocked']=!0x0,_0x2fe63b||(_0x4d0d1f['_emit']('play',_0x106be1['_id']),_0x4d0d1f['_loadQueue']());

})['catch'](function(){
_0x4d0d1f['_playLock']=!0x1,_0x4d0d1f['_emit']('playerror',_0x106be1['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x106be1['_ended']=!0x0,_0x106be1['_paused']=!0x0;

})):_0x2fe63b||(_0x4d0d1f['_playLock']=!0x1,_0x235874(),_0x4d0d1f['_emit']('play',_0x106be1['_id']),_0x4d0d1f['_loadQueue']()),_0x56958e['playbackRate']=_0x106be1['_rate'],_0x56958e['paused']?_0x4d0d1f['_emit']('playerror',_0x106be1['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x57698e||_0x106be1['_loop']?_0x4d0d1f['_endTimers'][_0x106be1['_id']]=setTimeout(_0x4d0d1f['_ended']['bind'](_0x4d0d1f,_0x106be1),_0x38b4df):(_0x4d0d1f['_endTimers'][_0x106be1['_id']]=function(){
_0x4d0d1f['_ended'](_0x106be1),_0x56958e['removeEventListener']('ended',_0x4d0d1f['_endTimers'][_0x106be1['_id']],!0x1);

},_0x56958e['addEventListener']('ended',_0x4d0d1f['_endTimers'][_0x106be1['_id']],!0x1));

}catch(_0x4d207c){
_0x4d0d1f['_emit']('playerror',_0x106be1['_id'],_0x4d207c);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x56958e['src']&&(_0x56958e['src']=_0x4d0d1f['_src'],_0x56958e['load']()),_0x18cd16=window&&window['ejecta']||!_0x56958e['readyState']&&_0x3f3ba2['_navigator']['isCocoonJS'];
if(0x3<=_0x56958e['readyState']||_0x18cd16)_0x2b6000();
else{
_0x4d0d1f['_playLock']=!0x0;
var _0x163544=function(){
_0x2b6000(),_0x56958e['removeEventListener'](_0x3f3ba2['_canPlayEvent'],_0x163544,!0x1);

};
_0x56958e['addEventListener'](_0x3f3ba2['_canPlayEvent'],_0x163544,!0x1),_0x4d0d1f['_clearTimer'](_0x106be1['_id']);

}
}return _0x106be1['_id'];

}
},'pause':function(_0x2d6f15,_0x12eee9){
var _0x539576=this;
if('loaded'!==_0x539576['_state']||_0x539576['_playLock'])return _0x539576['_queue']['push']({
'event':'pause','action':function(){
_0x539576['pause'](_0x2d6f15);

}
}),_0x539576;
for(var _0x43399f=_0x539576['_getSoundIds'](_0x2d6f15),_0x45fa5e=0x0;
_0x45fa5e<_0x43399f['length'];
_0x45fa5e++){
_0x539576['_clearTimer'](_0x43399f[_0x45fa5e]);
var _0x2aa92d=_0x539576['_soundById'](_0x43399f[_0x45fa5e]);
if(_0x2aa92d&&!_0x2aa92d['_paused']&&(_0x2aa92d['_seek']=_0x539576['seek'](_0x43399f[_0x45fa5e]),_0x2aa92d['_rateSeek']=0x0,_0x2aa92d['_paused']=!0x0,_0x539576['_stopFade'](_0x43399f[_0x45fa5e]),_0x2aa92d['_node'])){
if(_0x539576['_webAudio']){
if(!_0x2aa92d['_node']['bufferSource'])continue;
'undefined'===typeof _0x2aa92d['_node']['bufferSource']['stop']?_0x2aa92d['_node']['bufferSource']['noteOff'](0x0):_0x2aa92d['_node']['bufferSource']['stop'](0x0),_0x539576['_cleanBuffer'](_0x2aa92d['_node']);

}else(!isNaN(_0x2aa92d['_node']['duration'])||Infinity===_0x2aa92d['_node']['duration'])&&_0x2aa92d['_node']['pause']();

}_0x12eee9||_0x539576['_emit']('pause',_0x2aa92d?_0x2aa92d['_id']:null);

}return _0x539576;

},'stop':function(_0x4af467,_0x3934bd){
var _0x2545f5=this;
if('loaded'!==_0x2545f5['_state']||_0x2545f5['_playLock'])return _0x2545f5['_queue']['push']({
'event':'stop','action':function(){
_0x2545f5['stop'](_0x4af467);

}
}),_0x2545f5;
for(var _0x5cfead=_0x2545f5['_getSoundIds'](_0x4af467),_0x518164=0x0;
_0x518164<_0x5cfead['length'];
_0x518164++){
_0x2545f5['_clearTimer'](_0x5cfead[_0x518164]);
var _0x2a478e=_0x2545f5['_soundById'](_0x5cfead[_0x518164]);
if(_0x2a478e){
_0x2a478e['_seek']=_0x2a478e['_start']||0x0,_0x2a478e['_rateSeek']=0x0,_0x2a478e['_paused']=!0x0,_0x2a478e['_ended']=!0x0,_0x2545f5['_stopFade'](_0x5cfead[_0x518164]);
if(_0x2a478e['_node']){
if(_0x2545f5['_webAudio'])_0x2a478e['_node']['bufferSource']&&('undefined'===typeof _0x2a478e['_node']['bufferSource']['stop']?_0x2a478e['_node']['bufferSource']['noteOff'](0x0):_0x2a478e['_node']['bufferSource']['stop'](0x0),_0x2545f5['_cleanBuffer'](_0x2a478e['_node']));
else{
if(!isNaN(_0x2a478e['_node']['duration'])||Infinity===_0x2a478e['_node']['duration'])_0x2a478e['_node']['currentTime']=_0x2a478e['_start']||0x0,_0x2a478e['_node']['pause'](),Infinity===_0x2a478e['_node']['duration']&&_0x2545f5['_clearSound'](_0x2a478e['_node']);

}
}_0x3934bd||_0x2545f5['_emit']('stop',_0x2a478e['_id']);

}
}return _0x2545f5;

},'mute':function(_0x25e177,_0x56f67a){
var _0x42466c=this;
if('loaded'!==_0x42466c['_state']||_0x42466c['_playLock'])return _0x42466c['_queue']['push']({
'event':'mute','action':function(){
_0x42466c['mute'](_0x25e177,_0x56f67a);

}
}),_0x42466c;
if('undefined'===typeof _0x56f67a){
if('boolean'===typeof _0x25e177)_0x42466c['_muted']=_0x25e177;
else return _0x42466c['_muted'];

}for(var _0x250bee=_0x42466c['_getSoundIds'](_0x56f67a),_0x6ab9ef=0x0;
_0x6ab9ef<_0x250bee['length'];
_0x6ab9ef++){
var _0x52fc71=_0x42466c['_soundById'](_0x250bee[_0x6ab9ef]);
_0x52fc71&&(_0x52fc71['_muted']=_0x25e177,_0x52fc71['_interval']&&_0x42466c['_stopFade'](_0x52fc71['_id']),_0x42466c['_webAudio']&&_0x52fc71['_node']?_0x52fc71['_node']['gain']['setValueAtTime'](_0x25e177?0x0:_0x52fc71['_volume'],_0x3f3ba2['ctx']['currentTime']):_0x52fc71['_node']&&(_0x52fc71['_node']['muted']=_0x3f3ba2['_muted']?!0x0:_0x25e177),_0x42466c['_emit']('mute',_0x52fc71['_id']));

}return _0x42466c;

},'volume':function(){
var _0x26d0f3=this,_0x31f8a9=arguments,_0xf0b99,_0x34bcce;
if(0x0===_0x31f8a9['length'])return _0x26d0f3['_volume'];
0x1===_0x31f8a9['length']||0x2===_0x31f8a9['length']&&'undefined'===typeof _0x31f8a9[0x1]?0x0<=_0x26d0f3['_getSoundIds']()['indexOf'](_0x31f8a9[0x0])?_0x34bcce=parseInt(_0x31f8a9[0x0],0xa):_0xf0b99=parseFloat(_0x31f8a9[0x0]):0x2<=_0x31f8a9['length']&&(_0xf0b99=parseFloat(_0x31f8a9[0x0]),_0x34bcce=parseInt(_0x31f8a9[0x1],0xa));
var _0x1aa5c7;
if('undefined'!==typeof _0xf0b99&&0x0<=_0xf0b99&&0x1>=_0xf0b99){
if('loaded'!==_0x26d0f3['_state']||_0x26d0f3['_playLock'])return _0x26d0f3['_queue']['push']({
'event':'volume','action':function(){
_0x26d0f3['volume']['apply'](_0x26d0f3,_0x31f8a9);

}
}),_0x26d0f3;
'undefined'===typeof _0x34bcce&&(_0x26d0f3['_volume']=_0xf0b99),_0x34bcce=_0x26d0f3['_getSoundIds'](_0x34bcce);
for(var _0x5267c9=0x0;
_0x5267c9<_0x34bcce['length'];
_0x5267c9++)if(_0x1aa5c7=_0x26d0f3['_soundById'](_0x34bcce[_0x5267c9]))_0x1aa5c7['_volume']=_0xf0b99,_0x31f8a9[0x2]||_0x26d0f3['_stopFade'](_0x34bcce[_0x5267c9]),_0x26d0f3['_webAudio']&&_0x1aa5c7['_node']&&!_0x1aa5c7['_muted']?_0x1aa5c7['_node']['gain']['setValueAtTime'](_0xf0b99,_0x3f3ba2['ctx']['currentTime']):_0x1aa5c7['_node']&&!_0x1aa5c7['_muted']&&(_0x1aa5c7['_node']['volume']=_0xf0b99*_0x3f3ba2['volume']()),_0x26d0f3['_emit']('volume',_0x1aa5c7['_id']);

}else return(_0x1aa5c7=_0x34bcce?_0x26d0f3['_soundById'](_0x34bcce):_0x26d0f3['_sounds'][0x0])?_0x1aa5c7['_volume']:0x0;
return _0x26d0f3;

},'fade':function(_0x3e7195,_0x2ed417,_0x44f740,_0x5d0b40){
var _0x1519bd=this;
if('loaded'!==_0x1519bd['_state']||_0x1519bd['_playLock'])return _0x1519bd['_queue']['push']({
'event':'fade','action':function(){
_0x1519bd['fade'](_0x3e7195,_0x2ed417,_0x44f740,_0x5d0b40);

}
}),_0x1519bd;
_0x3e7195=Math['min'](Math['max'](0x0,parseFloat(_0x3e7195)),0x1),_0x2ed417=Math['min'](Math['max'](0x0,parseFloat(_0x2ed417)),0x1),_0x44f740=parseFloat(_0x44f740),_0x1519bd['volume'](_0x3e7195,_0x5d0b40);
for(var _0x177360=_0x1519bd['_getSoundIds'](_0x5d0b40),_0x3c7185=0x0;
_0x3c7185<_0x177360['length'];
_0x3c7185++){
var _0x4a5638=_0x1519bd['_soundById'](_0x177360[_0x3c7185]);
if(_0x4a5638){
_0x5d0b40||_0x1519bd['_stopFade'](_0x177360[_0x3c7185]);
if(_0x1519bd['_webAudio']&&!_0x4a5638['_muted']){
var _0x38c9be=_0x3f3ba2['ctx']['currentTime'],_0x533c11=_0x38c9be+_0x44f740/0x3e8;
_0x4a5638['_volume']=_0x3e7195,_0x4a5638['_node']['gain']['setValueAtTime'](_0x3e7195,_0x38c9be),_0x4a5638['_node']['gain']['linearRampToValueAtTime'](_0x2ed417,_0x533c11);

}_0x1519bd['_startFadeInterval'](_0x4a5638,_0x3e7195,_0x2ed417,_0x44f740,_0x177360[_0x3c7185],'undefined'===typeof _0x5d0b40);

}
}return _0x1519bd;

},'_startFadeInterval':function(_0x1805bb,_0x34ac0d,_0x15909d,_0xbd8695,_0x41216b,_0x4fff71){
var _0x1b7e00=this,_0x4248ce=_0x34ac0d,_0x16ba19=_0x15909d-_0x34ac0d;
_0x41216b=Math['abs'](_0x16ba19/0.01),_0x41216b=Math['max'](0x4,0x0<_0x41216b?_0xbd8695/_0x41216b:_0xbd8695);
var _0x3227da=Date['now']();
_0x1805bb['_fadeTo']=_0x15909d,_0x1805bb['_interval']=setInterval(function(){
var _0x30e35f=(Date['now']()-_0x3227da)/_0xbd8695;
_0x3227da=Date['now'](),_0x4248ce+=_0x16ba19*_0x30e35f,_0x4248ce=0x0>_0x16ba19?Math['max'](_0x15909d,_0x4248ce):Math['min'](_0x15909d,_0x4248ce),_0x4248ce=Math['round'](0x64*_0x4248ce)/0x64,_0x1b7e00['_webAudio']?_0x1805bb['_volume']=_0x4248ce:_0x1b7e00['volume'](_0x4248ce,_0x1805bb['_id'],!0x0),_0x4fff71&&(_0x1b7e00['_volume']=_0x4248ce);
if(_0x15909d<_0x34ac0d&&_0x4248ce<=_0x15909d||_0x15909d>_0x34ac0d&&_0x4248ce>=_0x15909d)clearInterval(_0x1805bb['_interval']),_0x1805bb['_interval']=null,_0x1805bb['_fadeTo']=null,_0x1b7e00['volume'](_0x15909d,_0x1805bb['_id']),_0x1b7e00['_emit']('fade',_0x1805bb['_id']);

},_0x41216b);

},'_stopFade':function(_0x7472e2){
var _0x2c0f7c=this['_soundById'](_0x7472e2);
return _0x2c0f7c&&_0x2c0f7c['_interval']&&(this['_webAudio']&&_0x2c0f7c['_node']['gain']['cancelScheduledValues'](_0x3f3ba2['ctx']['currentTime']),clearInterval(_0x2c0f7c['_interval']),_0x2c0f7c['_interval']=null,this['volume'](_0x2c0f7c['_fadeTo'],_0x7472e2),_0x2c0f7c['_fadeTo']=null,this['_emit']('fade',_0x7472e2)),this;

},'loop':function(){
var _0x25084f=arguments,_0x1e4a7e,_0x39595e;
if(0x0===_0x25084f['length'])return this['_loop'];
if(0x1===_0x25084f['length']){
if('boolean'===typeof _0x25084f[0x0])this['_loop']=_0x1e4a7e=_0x25084f[0x0];
else return(_0x25084f=this['_soundById'](parseInt(_0x25084f[0x0],0xa)))?_0x25084f['_loop']:!0x1;

}else 0x2===_0x25084f['length']&&(_0x1e4a7e=_0x25084f[0x0],_0x39595e=parseInt(_0x25084f[0x1],0xa));
_0x39595e=this['_getSoundIds'](_0x39595e);
for(var _0x4db030=0x0;
_0x4db030<_0x39595e['length'];
_0x4db030++)if(_0x25084f=this['_soundById'](_0x39595e[_0x4db030])){
if(_0x25084f['_loop']=_0x1e4a7e,this['_webAudio']&&_0x25084f['_node']&&_0x25084f['_node']['bufferSource']&&(_0x25084f['_node']['bufferSource']['loop']=_0x1e4a7e))_0x25084f['_node']['bufferSource']['loopStart']=_0x25084f['_start']||0x0,_0x25084f['_node']['bufferSource']['loopEnd']=_0x25084f['_stop'];

}return this;

},'rate':function(){
var _0x57a37f=this,_0x2783a3=arguments,_0x1c921e,_0x9aaae4;
0x0===_0x2783a3['length']?_0x9aaae4=_0x57a37f['_sounds'][0x0]['_id']:0x1===_0x2783a3['length']?0x0<=_0x57a37f['_getSoundIds']()['indexOf'](_0x2783a3[0x0])?_0x9aaae4=parseInt(_0x2783a3[0x0],0xa):_0x1c921e=parseFloat(_0x2783a3[0x0]):0x2===_0x2783a3['length']&&(_0x1c921e=parseFloat(_0x2783a3[0x0]),_0x9aaae4=parseInt(_0x2783a3[0x1],0xa));
var _0x56b666;
if('number'===typeof _0x1c921e){
if('loaded'!==_0x57a37f['_state']||_0x57a37f['_playLock'])return _0x57a37f['_queue']['push']({
'event':'rate','action':function(){
_0x57a37f['rate']['apply'](_0x57a37f,_0x2783a3);

}
}),_0x57a37f;
'undefined'===typeof _0x9aaae4&&(_0x57a37f['_rate']=_0x1c921e),_0x9aaae4=_0x57a37f['_getSoundIds'](_0x9aaae4);
for(var _0x3d0283=0x0;
_0x3d0283<_0x9aaae4['length'];
_0x3d0283++)if(_0x56b666=_0x57a37f['_soundById'](_0x9aaae4[_0x3d0283])){
_0x57a37f['playing'](_0x9aaae4[_0x3d0283])&&(_0x56b666['_rateSeek']=_0x57a37f['seek'](_0x9aaae4[_0x3d0283]),_0x56b666['_playStart']=_0x57a37f['_webAudio']?_0x3f3ba2['ctx']['currentTime']:_0x56b666['_playStart']),_0x56b666['_rate']=_0x1c921e,_0x57a37f['_webAudio']&&_0x56b666['_node']&&_0x56b666['_node']['bufferSource']?_0x56b666['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x1c921e,_0x3f3ba2['ctx']['currentTime']):_0x56b666['_node']&&(_0x56b666['_node']['playbackRate']=_0x1c921e);
var _0x4cffbe=_0x57a37f['seek'](_0x9aaae4[_0x3d0283]),_0x4cffbe=0x3e8*((_0x57a37f['_sprite'][_0x56b666['_sprite']][0x0]+_0x57a37f['_sprite'][_0x56b666['_sprite']][0x1])/0x3e8-_0x4cffbe)/Math['abs'](_0x56b666['_rate']);
if(_0x57a37f['_endTimers'][_0x9aaae4[_0x3d0283]]||!_0x56b666['_paused'])_0x57a37f['_clearTimer'](_0x9aaae4[_0x3d0283]),_0x57a37f['_endTimers'][_0x9aaae4[_0x3d0283]]=setTimeout(_0x57a37f['_ended']['bind'](_0x57a37f,_0x56b666),_0x4cffbe);
_0x57a37f['_emit']('rate',_0x56b666['_id']);

}
}else return(_0x56b666=_0x57a37f['_soundById'](_0x9aaae4))?_0x56b666['_rate']:_0x57a37f['_rate'];
return _0x57a37f;

},'seek':function(){
var _0x201469=this,_0x4d76f8=arguments,_0x49efe4,_0x4cdf04;
0x0===_0x4d76f8['length']?_0x4cdf04=_0x201469['_sounds'][0x0]['_id']:0x1===_0x4d76f8['length']?0x0<=_0x201469['_getSoundIds']()['indexOf'](_0x4d76f8[0x0])?_0x4cdf04=parseInt(_0x4d76f8[0x0],0xa):_0x201469['_sounds']['length']&&(_0x4cdf04=_0x201469['_sounds'][0x0]['_id'],_0x49efe4=parseFloat(_0x4d76f8[0x0])):0x2===_0x4d76f8['length']&&(_0x49efe4=parseFloat(_0x4d76f8[0x0]),_0x4cdf04=parseInt(_0x4d76f8[0x1],0xa));
if('undefined'===typeof _0x4cdf04)return _0x201469;
if('loaded'!==_0x201469['_state']||_0x201469['_playLock'])return _0x201469['_queue']['push']({
'event':'seek','action':function(){
_0x201469['seek']['apply'](_0x201469,_0x4d76f8);

}
}),_0x201469;
var _0x59ecbd=_0x201469['_soundById'](_0x4cdf04);
if(_0x59ecbd){
if('number'===typeof _0x49efe4&&0x0<=_0x49efe4){
var _0x1e0c59=_0x201469['playing'](_0x4cdf04);
_0x1e0c59&&_0x201469['pause'](_0x4cdf04,!0x0),_0x59ecbd['_seek']=_0x49efe4,_0x59ecbd['_ended']=!0x1,_0x201469['_clearTimer'](_0x4cdf04),!_0x201469['_webAudio']&&_0x59ecbd['_node']&&!isNaN(_0x59ecbd['_node']['duration'])&&(_0x59ecbd['_node']['currentTime']=_0x49efe4);
var _0x4b9bfc=function(){
_0x201469['_emit']('seek',_0x4cdf04),_0x1e0c59&&_0x201469['play'](_0x4cdf04,!0x0);

};
if(_0x1e0c59&&!_0x201469['_webAudio']){
var _0x111487=function(){
_0x201469['_playLock']?setTimeout(_0x111487,0x0):_0x4b9bfc();

};
setTimeout(_0x111487,0x0);

}else _0x4b9bfc();

}else return _0x201469['_webAudio']?(_0x49efe4=_0x201469['playing'](_0x4cdf04)?_0x3f3ba2['ctx']['currentTime']-_0x59ecbd['_playStart']:0x0,_0x59ecbd['_seek']+((_0x59ecbd['_rateSeek']?_0x59ecbd['_rateSeek']-_0x59ecbd['_seek']:0x0)+_0x49efe4*Math['abs'](_0x59ecbd['_rate']))):_0x59ecbd['_node']['currentTime'];

}return _0x201469;

},'playing':function(_0x1155e4){
if('number'===typeof _0x1155e4)return(_0x1155e4=this['_soundById'](_0x1155e4))?!_0x1155e4['_paused']:!0x1;
for(_0x1155e4=0x0;
_0x1155e4<this['_sounds']['length'];
_0x1155e4++)if(!this['_sounds'][_0x1155e4]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x2e7e0b){
var _0x55315f=this['_duration'];
return(_0x2e7e0b=this['_soundById'](_0x2e7e0b))&&(_0x55315f=this['_sprite'][_0x2e7e0b['_sprite']][0x1]/0x3e8),_0x55315f;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0xf607d0=this['_sounds'],_0x4e74fb=0x0;
_0x4e74fb<_0xf607d0['length'];
_0x4e74fb++)_0xf607d0[_0x4e74fb]['_paused']||this['stop'](_0xf607d0[_0x4e74fb]['_id']),this['_webAudio']||(this['_clearSound'](_0xf607d0[_0x4e74fb]['_node']),_0xf607d0[_0x4e74fb]['_node']['removeEventListener']('error',_0xf607d0[_0x4e74fb]['_errorFn'],!0x1),_0xf607d0[_0x4e74fb]['_node']['removeEventListener'](_0x3f3ba2['_canPlayEvent'],_0xf607d0[_0x4e74fb]['_loadFn'],!0x1),_0x3f3ba2['_releaseHtml5Audio'](_0xf607d0[_0x4e74fb]['_node'])),delete _0xf607d0[_0x4e74fb]['_node'],this['_clearTimer'](_0xf607d0[_0x4e74fb]['_id']);
_0x4e74fb=_0x3f3ba2['_howls']['indexOf'](this),0x0<=_0x4e74fb&&_0x3f3ba2['_howls']['splice'](_0x4e74fb,0x1),_0xf607d0=!0x0;
for(_0x4e74fb=0x0;
_0x4e74fb<_0x3f3ba2['_howls']['length'];
_0x4e74fb++)if(_0x3f3ba2['_howls'][_0x4e74fb]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x3f3ba2['_howls'][_0x4e74fb]['_src'])){
_0xf607d0=!0x1;
break;

}return _0x486af7&&_0xf607d0&&delete _0x486af7[this['_src']],_0x3f3ba2['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x3a7788,_0x58c332,_0x47f2b9,_0x3e1efe){
return _0x3a7788=this['_on'+_0x3a7788],'function'===typeof _0x58c332&&_0x3a7788['push'](_0x3e1efe?{
'id':_0x47f2b9,'fn':_0x58c332,'once':_0x3e1efe
}:{
'id':_0x47f2b9,'fn':_0x58c332
}),this;

},'off':function(_0x2eaac8,_0x394dfa,_0x10ac8b){
var _0x42aa9c=this['_on'+_0x2eaac8],_0x410fcf=0x0;
'number'===typeof _0x394dfa&&(_0x10ac8b=_0x394dfa,_0x394dfa=null);
if(_0x394dfa||_0x10ac8b)for(_0x410fcf=0x0;
_0x410fcf<_0x42aa9c['length'];
_0x410fcf++){
if(_0x2eaac8=_0x10ac8b===_0x42aa9c[_0x410fcf]['id'],_0x394dfa===_0x42aa9c[_0x410fcf]['fn']&&_0x2eaac8||!_0x394dfa&&_0x2eaac8){
_0x42aa9c['splice'](_0x410fcf,0x1);
break;

}
}else{
if(_0x2eaac8)this['_on'+_0x2eaac8]=[];
else{
_0x394dfa=Object['keys'](this);
for(_0x410fcf=0x0;
_0x410fcf<_0x394dfa['length'];
_0x410fcf++)0x0===_0x394dfa[_0x410fcf]['indexOf']('_on')&&Array['isArray'](this[_0x394dfa[_0x410fcf]])&&(this[_0x394dfa[_0x410fcf]]=[]);

}
}return this;

},'once':function(_0x2e5f08,_0x419c19,_0xcf3d53){
return this['on'](_0x2e5f08,_0x419c19,_0xcf3d53,0x1),this;

},'_emit':function(_0x10d7bb,_0x2da10d,_0x37d23c){
for(var _0xd75e07=this['_on'+_0x10d7bb],_0x490e48=_0xd75e07['length']-0x1;
0x0<=_0x490e48;
_0x490e48--)if(!_0xd75e07[_0x490e48]['id']||_0xd75e07[_0x490e48]['id']===_0x2da10d||'load'===_0x10d7bb)setTimeout(function(_0x5b156a){
_0x5b156a['call'](this,_0x2da10d,_0x37d23c);

}['bind'](this,_0xd75e07[_0x490e48]['fn']),0x0),_0xd75e07[_0x490e48]['once']&&this['off'](_0x10d7bb,_0xd75e07[_0x490e48]['fn'],_0xd75e07[_0x490e48]['id']);
return this['_loadQueue'](_0x10d7bb),this;

},'_loadQueue':function(_0x304a40){
if(0x0<this['_queue']['length']){
var _0x2d9eda=this['_queue'][0x0];
_0x2d9eda['event']===_0x304a40&&(this['_queue']['shift'](),this['_loadQueue']()),_0x304a40||_0x2d9eda['action']();

}return this;

},'_ended':function(_0x97e45a){
var _0x47a6e2=_0x97e45a['_sprite'];
if(!this['_webAudio']&&_0x97e45a['_node']&&!_0x97e45a['_node']['paused']&&!_0x97e45a['_node']['ended']&&_0x97e45a['_node']['currentTime']<_0x97e45a['_stop'])return setTimeout(this['_ended']['bind'](this,_0x97e45a),0x64),this;
_0x47a6e2=!(!_0x97e45a['_loop']&&!this['_sprite'][_0x47a6e2][0x2]),this['_emit']('end',_0x97e45a['_id']),!this['_webAudio']&&_0x47a6e2&&this['stop'](_0x97e45a['_id'],!0x0)['play'](_0x97e45a['_id']);
if(this['_webAudio']&&_0x47a6e2){
this['_emit']('play',_0x97e45a['_id']),_0x97e45a['_seek']=_0x97e45a['_start']||0x0,_0x97e45a['_rateSeek']=0x0,_0x97e45a['_playStart']=_0x3f3ba2['ctx']['currentTime'];
var _0x35be2d=0x3e8*(_0x97e45a['_stop']-_0x97e45a['_start'])/Math['abs'](_0x97e45a['_rate']);
this['_endTimers'][_0x97e45a['_id']]=setTimeout(this['_ended']['bind'](this,_0x97e45a),_0x35be2d);

}return this['_webAudio']&&!_0x47a6e2&&(_0x97e45a['_paused']=!0x0,_0x97e45a['_ended']=!0x0,_0x97e45a['_seek']=_0x97e45a['_start']||0x0,_0x97e45a['_rateSeek']=0x0,this['_clearTimer'](_0x97e45a['_id']),this['_cleanBuffer'](_0x97e45a['_node']),_0x3f3ba2['_autoSuspend']()),!this['_webAudio']&&!_0x47a6e2&&this['stop'](_0x97e45a['_id'],!0x0),this;

},'_clearTimer':function(_0xda9162){
if(this['_endTimers'][_0xda9162]){
if('function'!==typeof this['_endTimers'][_0xda9162])clearTimeout(this['_endTimers'][_0xda9162]);
else{
var _0x5d6366=this['_soundById'](_0xda9162);
_0x5d6366&&_0x5d6366['_node']&&_0x5d6366['_node']['removeEventListener']('ended',this['_endTimers'][_0xda9162],!0x1);

}delete this['_endTimers'][_0xda9162];

}return this;

},'_soundById':function(_0x3fca66){
for(var _0x534784=0x0;
_0x534784<this['_sounds']['length'];
_0x534784++)if(_0x3fca66===this['_sounds'][_0x534784]['_id'])return this['_sounds'][_0x534784];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x1073cd=0x0;
_0x1073cd<this['_sounds']['length'];
_0x1073cd++)if(this['_sounds'][_0x1073cd]['_ended'])return this['_sounds'][_0x1073cd]['reset']();
return new _0x3c014a(this);

},'_drain':function(){
var _0x2ae247=this['_pool'],_0x3df2ef=0x0,_0x264056=0x0;
if(!(this['_sounds']['length']<_0x2ae247)){
for(_0x264056=0x0;
_0x264056<this['_sounds']['length'];
_0x264056++)this['_sounds'][_0x264056]['_ended']&&_0x3df2ef++;
for(_0x264056=this['_sounds']['length']-0x1;
0x0<=_0x264056&&!(_0x3df2ef<=_0x2ae247);
_0x264056--)this['_sounds'][_0x264056]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x264056]['_node']&&this['_sounds'][_0x264056]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x264056,0x1),_0x3df2ef--);

}
},'_getSoundIds':function(_0x10e168){
if('undefined'===typeof _0x10e168){
_0x10e168=[];
for(var _0x47477e=0x0;
_0x47477e<this['_sounds']['length'];
_0x47477e++)_0x10e168['push'](this['_sounds'][_0x47477e]['_id']);
return _0x10e168;

}return[_0x10e168];

},'_refreshBuffer':function(_0x2bbe6c){
_0x2bbe6c['_node']['bufferSource']=_0x3f3ba2['ctx']['createBufferSource'](),_0x2bbe6c['_node']['bufferSource']['buffer']=_0x486af7[this['_src']],_0x2bbe6c['_panner']?_0x2bbe6c['_node']['bufferSource']['connect'](_0x2bbe6c['_panner']):_0x2bbe6c['_node']['bufferSource']['connect'](_0x2bbe6c['_node']);
if(_0x2bbe6c['_node']['bufferSource']['loop']=_0x2bbe6c['_loop'])_0x2bbe6c['_node']['bufferSource']['loopStart']=_0x2bbe6c['_start']||0x0,_0x2bbe6c['_node']['bufferSource']['loopEnd']=_0x2bbe6c['_stop']||0x0;
return _0x2bbe6c['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x2bbe6c['_rate'],_0x3f3ba2['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x17a1ee){
var _0x67a692=_0x3f3ba2['_navigator']&&0x0<=_0x3f3ba2['_navigator']['vendor']['indexOf']('Apple');
if(_0x3f3ba2['_scratchBuffer']&&_0x17a1ee['bufferSource']&&(_0x17a1ee['bufferSource']['onended']=null,_0x17a1ee['bufferSource']['disconnect'](0x0),_0x67a692))try{
_0x17a1ee['bufferSource']['buffer']=_0x3f3ba2['_scratchBuffer'];

}catch(_0x17fbf2){

}return _0x17a1ee['bufferSource']=null,this;

},'_clearSound':function(_0x3e99ef){
/MSIE |Trident\//['test'](_0x3f3ba2['_navigator']&&_0x3f3ba2['_navigator']['userAgent'])||(_0x3e99ef['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x3c014a=function(_0x2bd200){
this['_parent']=_0x2bd200,this['init']();

};
_0x3c014a['prototype']={
'init':function(){
var _0x3fc2d0=this['_parent'];
return this['_muted']=_0x3fc2d0['_muted'],this['_loop']=_0x3fc2d0['_loop'],this['_volume']=_0x3fc2d0['_volume'],this['_rate']=_0x3fc2d0['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x3f3ba2['_counter'],_0x3fc2d0['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x54493b=this['_parent'],_0x446998=_0x3f3ba2['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x54493b['_webAudio']?(this['_node']='undefined'===typeof _0x3f3ba2['ctx']['createGain']?_0x3f3ba2['ctx']['createGainNode']():_0x3f3ba2['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x446998,_0x3f3ba2['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x3f3ba2['masterGain'])):_0x3f3ba2['noAudio']||(this['_node']=_0x3f3ba2['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x3f3ba2['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x54493b['_src'],this['_node']['preload']=!0x0===_0x54493b['_preload']?'auto':_0x54493b['_preload'],this['_node']['volume']=_0x446998*_0x3f3ba2['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x156610=this['_parent'];
return this['_muted']=_0x156610['_muted'],this['_loop']=_0x156610['_loop'],this['_volume']=_0x156610['_volume'],this['_rate']=_0x156610['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x3f3ba2['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x4e370b=this['_parent'];
_0x4e370b['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x4e370b['_sprite'])['length']&&(_0x4e370b['_sprite']={
'__default':[0x0,0x3e8*_0x4e370b['_duration']]
}),'loaded'!==_0x4e370b['_state']&&(_0x4e370b['_state']='loaded',_0x4e370b['_emit']('load'),_0x4e370b['_loadQueue']()),this['_node']['removeEventListener'](_0x3f3ba2['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x486af7={

},_0x215870=function(_0x513426,_0xf1f6af){
var _0x2df003=function(){
_0xf1f6af['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x56e3bd=function(_0x4c23e5){
_0x4c23e5&&0x0<_0xf1f6af['_sounds']['length']?(_0x486af7[_0xf1f6af['_src']]=_0x4c23e5,_0x20e109(_0xf1f6af,_0x4c23e5)):_0x2df003();

};
'undefined'!==typeof Promise&&0x1===_0x3f3ba2['ctx']['decodeAudioData']['length']?_0x3f3ba2['ctx']['decodeAudioData'](_0x513426)['then'](_0x56e3bd)['catch'](_0x2df003):_0x3f3ba2['ctx']['decodeAudioData'](_0x513426,_0x56e3bd,_0x2df003);

},_0x20e109=function(_0x55c562,_0x19d1c8){
_0x19d1c8&&!_0x55c562['_duration']&&(_0x55c562['_duration']=_0x19d1c8['duration']),0x0===Object['keys'](_0x55c562['_sprite'])['length']&&(_0x55c562['_sprite']={
'__default':[0x0,0x3e8*_0x55c562['_duration']]
}),'loaded'!==_0x55c562['_state']&&(_0x55c562['_state']='loaded',_0x55c562['_emit']('load'),_0x55c562['_loadQueue']());

},_0x5653f7=function(){
if(_0x3f3ba2['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x3f3ba2['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x3f3ba2['ctx']=new webkitAudioContext():_0x3f3ba2['usingWebAudio']=!0x1;

}catch(_0x4c67f8){
_0x3f3ba2['usingWebAudio']=!0x1;

}_0x3f3ba2['ctx']||(_0x3f3ba2['usingWebAudio']=!0x1);
var _0x4a57c0=/iP(hone|od|ad)/['test'](_0x3f3ba2['_navigator']&&_0x3f3ba2['_navigator']['platform']),_0x4fcf27=_0x3f3ba2['_navigator']&&_0x3f3ba2['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x4fcf27=_0x4fcf27?parseInt(_0x4fcf27[0x1],0xa):null;
_0x4a57c0&&_0x4fcf27&&0x9>_0x4fcf27&&(_0x4a57c0=/safari/['test'](_0x3f3ba2['_navigator']&&_0x3f3ba2['_navigator']['userAgent']['toLowerCase']()),_0x3f3ba2['_navigator']&&!_0x4a57c0&&(_0x3f3ba2['usingWebAudio']=!0x1)),_0x3f3ba2['usingWebAudio']&&(_0x3f3ba2['masterGain']='undefined'===typeof _0x3f3ba2['ctx']['createGain']?_0x3f3ba2['ctx']['createGainNode']():_0x3f3ba2['ctx']['createGain'](),_0x3f3ba2['masterGain']['gain']['setValueAtTime'](_0x3f3ba2['_muted']?0x0:_0x3f3ba2['_volume'],_0x3f3ba2['ctx']['currentTime']),_0x3f3ba2['masterGain']['connect'](_0x3f3ba2['ctx']['destination'])),_0x3f3ba2['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x3f3ba2,'Howl':_0x970e9f
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x3f3ba2,exports['Howl']=_0x970e9f),'undefined'!==typeof global?(global['HowlerGlobal']=_0xc61adb,global['Howler']=_0x3f3ba2,global['Howl']=_0x970e9f,global['Sound']=_0x3c014a):'undefined'!==typeof window&&(window['HowlerGlobal']=_0xc61adb,window['Howler']=_0x3f3ba2,window['Howl']=_0x970e9f,window['Sound']=_0x3c014a);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x1e152a){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x5478f2=this['_howls']['length']-0x1;
0x0<=_0x5478f2;
_0x5478f2--)this['_howls'][_0x5478f2]['stereo'](_0x1e152a);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x46e63d,_0x51d0dc,_0x16fc48){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x51d0dc='number'!==typeof _0x51d0dc?this['_pos'][0x1]:_0x51d0dc,_0x16fc48='number'!==typeof _0x16fc48?this['_pos'][0x2]:_0x16fc48;
if('number'===typeof _0x46e63d)this['_pos']=[_0x46e63d,_0x51d0dc,_0x16fc48],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x2cae51,_0x4c472a,_0x2d898c,_0x1af071,_0x5252f1,_0xa06333){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0xc77e0e=this['_orientation'];
_0x4c472a='number'!==typeof _0x4c472a?_0xc77e0e[0x1]:_0x4c472a,_0x2d898c='number'!==typeof _0x2d898c?_0xc77e0e[0x2]:_0x2d898c,_0x1af071='number'!==typeof _0x1af071?_0xc77e0e[0x3]:_0x1af071,_0x5252f1='number'!==typeof _0x5252f1?_0xc77e0e[0x4]:_0x5252f1,_0xa06333='number'!==typeof _0xa06333?_0xc77e0e[0x5]:_0xa06333;
if('number'===typeof _0x2cae51)this['_orientation']=[_0x2cae51,_0x4c472a,_0x2d898c,_0x1af071,_0x5252f1,_0xa06333],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x2cae51,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x4c472a,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x2d898c,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x1af071,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x5252f1,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0xa06333,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x2cae51,_0x4c472a,_0x2d898c,_0x1af071,_0x5252f1,_0xa06333);
else return _0xc77e0e;
return this;

};
var _0x5546b9=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x2ebc87){
return this['_orientation']=_0x2ebc87['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x2ebc87['stereo']||null,this['_pos']=_0x2ebc87['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x2ebc87['coneInnerAngle']?_0x2ebc87['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x2ebc87['coneOuterAngle']?_0x2ebc87['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x2ebc87['coneOuterGain']?_0x2ebc87['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x2ebc87['distanceModel']?_0x2ebc87['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x2ebc87['maxDistance']?_0x2ebc87['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x2ebc87['panningModel']?_0x2ebc87['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x2ebc87['refDistance']?_0x2ebc87['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x2ebc87['rolloffFactor']?_0x2ebc87['rolloffFactor']:0x1
},this['_onstereo']=_0x2ebc87['onstereo']?[{
'fn':_0x2ebc87['onstereo']
}]:[],this['_onpos']=_0x2ebc87['onpos']?[{
'fn':_0x2ebc87['onpos']
}]:[],this['_onorientation']=_0x2ebc87['onorientation']?[{
'fn':_0x2ebc87['onorientation']
}]:[],_0x5546b9['call'](this,_0x2ebc87);

},Howl['prototype']['stereo']=function(_0x3b0ae7,_0x1318f3){
var _0x242f1e=this;
if(!_0x242f1e['_webAudio'])return _0x242f1e;
if('loaded'!==_0x242f1e['_state'])return _0x242f1e['_queue']['push']({
'event':'stereo','action':function(){
_0x242f1e['stereo'](_0x3b0ae7,_0x1318f3);

}
}),_0x242f1e;
var _0xb1ebb='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x1318f3){
if('number'===typeof _0x3b0ae7)_0x242f1e['_stereo']=_0x3b0ae7,_0x242f1e['_pos']=[_0x3b0ae7,0x0,0x0];
else return _0x242f1e['_stereo'];

}for(var _0x5a8b98=_0x242f1e['_getSoundIds'](_0x1318f3),_0x4fa2cf=0x0;
_0x4fa2cf<_0x5a8b98['length'];
_0x4fa2cf++){
var _0x199b0f=_0x242f1e['_soundById'](_0x5a8b98[_0x4fa2cf]);
if(_0x199b0f){
if('number'===typeof _0x3b0ae7)_0x199b0f['_stereo']=_0x3b0ae7,_0x199b0f['_pos']=[_0x3b0ae7,0x0,0x0],_0x199b0f['_node']&&(_0x199b0f['_pannerAttr']['panningModel']='equalpower',(!_0x199b0f['_panner']||!_0x199b0f['_panner']['pan'])&&_0x451403(_0x199b0f,_0xb1ebb),'spatial'===_0xb1ebb?'undefined'!==typeof _0x199b0f['_panner']['positionX']?(_0x199b0f['_panner']['positionX']['setValueAtTime'](_0x3b0ae7,Howler['ctx']['currentTime']),_0x199b0f['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x199b0f['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x199b0f['_panner']['setPosition'](_0x3b0ae7,0x0,0x0):_0x199b0f['_panner']['pan']['setValueAtTime'](_0x3b0ae7,Howler['ctx']['currentTime'])),_0x242f1e['_emit']('stereo',_0x199b0f['_id']);
else return _0x199b0f['_stereo'];

}
}return _0x242f1e;

},Howl['prototype']['pos']=function(_0x22ad9e,_0x306359,_0x5d1f86,_0x2a0199){
var _0x112b40=this;
if(!_0x112b40['_webAudio'])return _0x112b40;
if('loaded'!==_0x112b40['_state'])return _0x112b40['_queue']['push']({
'event':'pos','action':function(){
_0x112b40['pos'](_0x22ad9e,_0x306359,_0x5d1f86,_0x2a0199);

}
}),_0x112b40;
_0x306359='number'!==typeof _0x306359?0x0:_0x306359,_0x5d1f86='number'!==typeof _0x5d1f86?-0.5:_0x5d1f86;
if('undefined'===typeof _0x2a0199){
if('number'===typeof _0x22ad9e)_0x112b40['_pos']=[_0x22ad9e,_0x306359,_0x5d1f86];
else return _0x112b40['_pos'];

}for(var _0x3f5226=_0x112b40['_getSoundIds'](_0x2a0199),_0x1d910a=0x0;
_0x1d910a<_0x3f5226['length'];
_0x1d910a++){
var _0x209c88=_0x112b40['_soundById'](_0x3f5226[_0x1d910a]);
if(_0x209c88){
if('number'===typeof _0x22ad9e)_0x209c88['_pos']=[_0x22ad9e,_0x306359,_0x5d1f86],_0x209c88['_node']&&((!_0x209c88['_panner']||_0x209c88['_panner']['pan'])&&_0x451403(_0x209c88,'spatial'),'undefined'!==typeof _0x209c88['_panner']['positionX']?(_0x209c88['_panner']['positionX']['setValueAtTime'](_0x22ad9e,Howler['ctx']['currentTime']),_0x209c88['_panner']['positionY']['setValueAtTime'](_0x306359,Howler['ctx']['currentTime']),_0x209c88['_panner']['positionZ']['setValueAtTime'](_0x5d1f86,Howler['ctx']['currentTime'])):_0x209c88['_panner']['setPosition'](_0x22ad9e,_0x306359,_0x5d1f86)),_0x112b40['_emit']('pos',_0x209c88['_id']);
else return _0x209c88['_pos'];

}
}return _0x112b40;

},Howl['prototype']['orientation']=function(_0xbd7503,_0x11d806,_0x135e6a,_0x8ac684){
var _0x9092b9=this;
if(!_0x9092b9['_webAudio'])return _0x9092b9;
if('loaded'!==_0x9092b9['_state'])return _0x9092b9['_queue']['push']({
'event':'orientation','action':function(){
_0x9092b9['orientation'](_0xbd7503,_0x11d806,_0x135e6a,_0x8ac684);

}
}),_0x9092b9;
_0x11d806='number'!==typeof _0x11d806?_0x9092b9['_orientation'][0x1]:_0x11d806,_0x135e6a='number'!==typeof _0x135e6a?_0x9092b9['_orientation'][0x2]:_0x135e6a;
if('undefined'===typeof _0x8ac684){
if('number'===typeof _0xbd7503)_0x9092b9['_orientation']=[_0xbd7503,_0x11d806,_0x135e6a];
else return _0x9092b9['_orientation'];

}for(var _0x9df5b9=_0x9092b9['_getSoundIds'](_0x8ac684),_0x334924=0x0;
_0x334924<_0x9df5b9['length'];
_0x334924++){
var _0x42ec9b=_0x9092b9['_soundById'](_0x9df5b9[_0x334924]);
if(_0x42ec9b){
if('number'===typeof _0xbd7503)_0x42ec9b['_orientation']=[_0xbd7503,_0x11d806,_0x135e6a],_0x42ec9b['_node']&&(_0x42ec9b['_panner']||(_0x42ec9b['_pos']||(_0x42ec9b['_pos']=_0x9092b9['_pos']||[0x0,0x0,-0.5]),_0x451403(_0x42ec9b,'spatial')),'undefined'!==typeof _0x42ec9b['_panner']['orientationX']?(_0x42ec9b['_panner']['orientationX']['setValueAtTime'](_0xbd7503,Howler['ctx']['currentTime']),_0x42ec9b['_panner']['orientationY']['setValueAtTime'](_0x11d806,Howler['ctx']['currentTime']),_0x42ec9b['_panner']['orientationZ']['setValueAtTime'](_0x135e6a,Howler['ctx']['currentTime'])):_0x42ec9b['_panner']['setOrientation'](_0xbd7503,_0x11d806,_0x135e6a)),_0x9092b9['_emit']('orientation',_0x42ec9b['_id']);
else return _0x42ec9b['_orientation'];

}
}return _0x9092b9;

},Howl['prototype']['pannerAttr']=function(){
var _0x55135c=arguments,_0x1852b7,_0xbbdded;
if(!this['_webAudio'])return this;
if(0x0===_0x55135c['length'])return this['_pannerAttr'];
if(0x1===_0x55135c['length']){
if('object'===typeof _0x55135c[0x0])_0x1852b7=_0x55135c[0x0],'undefined'===typeof _0xbbdded&&(_0x1852b7['pannerAttr']||(_0x1852b7['pannerAttr']={
'coneInnerAngle':_0x1852b7['coneInnerAngle'],'coneOuterAngle':_0x1852b7['coneOuterAngle'],'coneOuterGain':_0x1852b7['coneOuterGain'],'distanceModel':_0x1852b7['distanceModel'],'maxDistance':_0x1852b7['maxDistance'],'refDistance':_0x1852b7['refDistance'],'rolloffFactor':_0x1852b7['rolloffFactor'],'panningModel':_0x1852b7['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x1852b7['pannerAttr']['coneInnerAngle']?_0x1852b7['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x1852b7['pannerAttr']['coneOuterAngle']?_0x1852b7['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x1852b7['pannerAttr']['coneOuterGain']?_0x1852b7['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x1852b7['pannerAttr']['distanceModel']?_0x1852b7['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x1852b7['pannerAttr']['maxDistance']?_0x1852b7['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x1852b7['pannerAttr']['refDistance']?_0x1852b7['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x1852b7['pannerAttr']['rolloffFactor']?_0x1852b7['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x1852b7['pannerAttr']['panningModel']?_0x1852b7['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x55135c=this['_soundById'](parseInt(_0x55135c[0x0],0xa)))?_0x55135c['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x55135c['length']&&(_0x1852b7=_0x55135c[0x0],_0xbbdded=parseInt(_0x55135c[0x1],0xa));
_0xbbdded=this['_getSoundIds'](_0xbbdded);
for(var _0x2f6001=0x0;
_0x2f6001<_0xbbdded['length'];
_0x2f6001++)if(_0x55135c=this['_soundById'](_0xbbdded[_0x2f6001])){
var _0x5b956b=_0x55135c['_pannerAttr'],_0x5b956b={
'coneInnerAngle':'undefined'!==typeof _0x1852b7['coneInnerAngle']?_0x1852b7['coneInnerAngle']:_0x5b956b['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x1852b7['coneOuterAngle']?_0x1852b7['coneOuterAngle']:_0x5b956b['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x1852b7['coneOuterGain']?_0x1852b7['coneOuterGain']:_0x5b956b['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x1852b7['distanceModel']?_0x1852b7['distanceModel']:_0x5b956b['distanceModel'],'maxDistance':'undefined'!==typeof _0x1852b7['maxDistance']?_0x1852b7['maxDistance']:_0x5b956b['maxDistance'],'refDistance':'undefined'!==typeof _0x1852b7['refDistance']?_0x1852b7['refDistance']:_0x5b956b['refDistance'],'rolloffFactor':'undefined'!==typeof _0x1852b7['rolloffFactor']?_0x1852b7['rolloffFactor']:_0x5b956b['rolloffFactor'],'panningModel':'undefined'!==typeof _0x1852b7['panningModel']?_0x1852b7['panningModel']:_0x5b956b['panningModel']
},_0x3c88e7=_0x55135c['_panner'];
_0x3c88e7?(_0x3c88e7['coneInnerAngle']=_0x5b956b['coneInnerAngle'],_0x3c88e7['coneOuterAngle']=_0x5b956b['coneOuterAngle'],_0x3c88e7['coneOuterGain']=_0x5b956b['coneOuterGain'],_0x3c88e7['distanceModel']=_0x5b956b['distanceModel'],_0x3c88e7['maxDistance']=_0x5b956b['maxDistance'],_0x3c88e7['refDistance']=_0x5b956b['refDistance'],_0x3c88e7['rolloffFactor']=_0x5b956b['rolloffFactor'],_0x3c88e7['panningModel']=_0x5b956b['panningModel']):(_0x55135c['_pos']||(_0x55135c['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x451403(_0x55135c,'spatial'));

}return this;

};
var _0x217450=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x410be5=this['_parent'];
this['_orientation']=_0x410be5['_orientation'],this['_stereo']=_0x410be5['_stereo'],this['_pos']=_0x410be5['_pos'],this['_pannerAttr']=_0x410be5['_pannerAttr'],_0x217450['call'](this),this['_stereo']?_0x410be5['stereo'](this['_stereo']):this['_pos']&&_0x410be5['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x114a16=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x21b13d=this['_parent'];
return this['_orientation']=_0x21b13d['_orientation'],this['_stereo']=_0x21b13d['_stereo'],this['_pos']=_0x21b13d['_pos'],this['_pannerAttr']=_0x21b13d['_pannerAttr'],this['_stereo']?_0x21b13d['stereo'](this['_stereo']):this['_pos']?_0x21b13d['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x21b13d['_refreshBuffer'](this)),_0x114a16['call'](this);

};
var _0x451403=function(_0x1f4e93,_0x30c323){
'spatial'===(_0x30c323||'spatial')?(_0x1f4e93['_panner']=Howler['ctx']['createPanner'](),_0x1f4e93['_panner']['coneInnerAngle']=_0x1f4e93['_pannerAttr']['coneInnerAngle'],_0x1f4e93['_panner']['coneOuterAngle']=_0x1f4e93['_pannerAttr']['coneOuterAngle'],_0x1f4e93['_panner']['coneOuterGain']=_0x1f4e93['_pannerAttr']['coneOuterGain'],_0x1f4e93['_panner']['distanceModel']=_0x1f4e93['_pannerAttr']['distanceModel'],_0x1f4e93['_panner']['maxDistance']=_0x1f4e93['_pannerAttr']['maxDistance'],_0x1f4e93['_panner']['refDistance']=_0x1f4e93['_pannerAttr']['refDistance'],_0x1f4e93['_panner']['rolloffFactor']=_0x1f4e93['_pannerAttr']['rolloffFactor'],_0x1f4e93['_panner']['panningModel']=_0x1f4e93['_pannerAttr']['panningModel'],'undefined'!==typeof _0x1f4e93['_panner']['positionX']?(_0x1f4e93['_panner']['positionX']['setValueAtTime'](_0x1f4e93['_pos'][0x0],Howler['ctx']['currentTime']),_0x1f4e93['_panner']['positionY']['setValueAtTime'](_0x1f4e93['_pos'][0x1],Howler['ctx']['currentTime']),_0x1f4e93['_panner']['positionZ']['setValueAtTime'](_0x1f4e93['_pos'][0x2],Howler['ctx']['currentTime'])):_0x1f4e93['_panner']['setPosition'](_0x1f4e93['_pos'][0x0],_0x1f4e93['_pos'][0x1],_0x1f4e93['_pos'][0x2]),'undefined'!==typeof _0x1f4e93['_panner']['orientationX']?(_0x1f4e93['_panner']['orientationX']['setValueAtTime'](_0x1f4e93['_orientation'][0x0],Howler['ctx']['currentTime']),_0x1f4e93['_panner']['orientationY']['setValueAtTime'](_0x1f4e93['_orientation'][0x1],Howler['ctx']['currentTime']),_0x1f4e93['_panner']['orientationZ']['setValueAtTime'](_0x1f4e93['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x1f4e93['_panner']['setOrientation'](_0x1f4e93['_orientation'][0x0],_0x1f4e93['_orientation'][0x1],_0x1f4e93['_orientation'][0x2])):(_0x1f4e93['_panner']=Howler['ctx']['createStereoPanner'](),_0x1f4e93['_panner']['pan']['setValueAtTime'](_0x1f4e93['_stereo'],Howler['ctx']['currentTime'])),_0x1f4e93['_panner']['connect'](_0x1f4e93['_node']),_0x1f4e93['_paused']||_0x1f4e93['_parent']['pause'](_0x1f4e93['_id'],!0x0)['play'](_0x1f4e93['_id'],!0x0);

};

}()),!function(_0x39da32,_0x46bc37){
'object'==typeof exports&&'undefined'!=typeof module?_0x46bc37():'function'==typeof define&&define['amd']?define(_0x46bc37):_0x46bc37();

}(0x0,function(){
function _0x202544(_0x688d55){
var _0x90dd89=this['constructor'];
return this['then'](function(_0x49f7b6){
return _0x90dd89['resolve'](_0x688d55())['then'](function(){
return _0x49f7b6;

});

},function(_0x2d6523){
return _0x90dd89['resolve'](_0x688d55())['then'](function(){
return _0x90dd89['reject'](_0x2d6523);

});

});

}function _0x3bbf02(){

}function _0x3e97f6(_0x5afbcc){
if(!(this instanceof _0x3e97f6))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x5afbcc)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x146d7b(_0x5afbcc,this);

}function _0x10e2dc(_0xc44c83,_0xe65f35){
for(;
0x3===_0xc44c83['_state'];
)_0xc44c83=_0xc44c83['_value'];
0x0!==_0xc44c83['_state']?(_0xc44c83['_handled']=!0x0,_0x3e97f6['_immediateFn'](function(){
var _0x4e1265=0x1===_0xc44c83['_state']?_0xe65f35['onFulfilled']:_0xe65f35['onRejected'];
if(null!==_0x4e1265){
var _0x20d6e5;
try{
_0x20d6e5=_0x4e1265(_0xc44c83['_value']);

}catch(_0xe807d6){
return void _0x15cf45(_0xe65f35['promise'],_0xe807d6);

}_0x3c7091(_0xe65f35['promise'],_0x20d6e5);

}else(0x1===_0xc44c83['_state']?_0x3c7091:_0x15cf45)(_0xe65f35['promise'],_0xc44c83['_value']);

})):_0xc44c83['_deferreds']['push'](_0xe65f35);

}function _0x3c7091(_0x403fd4,_0x5a66a6){
try{
if(_0x5a66a6===_0x403fd4)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x5a66a6&&('object'==typeof _0x5a66a6||'function'==typeof _0x5a66a6)){
var _0x4137ea=_0x5a66a6['then'];
if(_0x5a66a6 instanceof _0x3e97f6)return _0x403fd4['_state']=0x3,_0x403fd4['_value']=_0x5a66a6,void _0x619a31(_0x403fd4);
if('function'==typeof _0x4137ea)return void _0x146d7b(function(){
_0x4137ea['apply'](_0x5a66a6,arguments);

},_0x403fd4);

}_0x403fd4['_state']=0x1,_0x403fd4['_value']=_0x5a66a6,_0x619a31(_0x403fd4);

}catch(_0x532979){
_0x15cf45(_0x403fd4,_0x532979);

}
}function _0x15cf45(_0x443e05,_0x32fa00){
_0x443e05['_state']=0x2,_0x443e05['_value']=_0x32fa00,_0x619a31(_0x443e05);

}function _0x619a31(_0x351582){
0x2===_0x351582['_state']&&0x0===_0x351582['_deferreds']['length']&&_0x3e97f6['_immediateFn'](function(){
_0x351582['_handled']||_0x3e97f6['_unhandledRejectionFn'](_0x351582['_value']);

});
for(var _0x1be5a9=0x0,_0x1ac5dc=_0x351582['_deferreds']['length'];
_0x1ac5dc>_0x1be5a9;
_0x1be5a9++)_0x10e2dc(_0x351582,_0x351582['_deferreds'][_0x1be5a9]);
_0x351582['_deferreds']=null;

}function _0x146d7b(_0x596f41,_0x353282){
var _0x581e37=!0x1;
try{
_0x596f41(function(_0x2cc655){
_0x581e37||(_0x581e37=!0x0,_0x3c7091(_0x353282,_0x2cc655));

},function(_0x5ccebe){
_0x581e37||(_0x581e37=!0x0,_0x15cf45(_0x353282,_0x5ccebe));

});

}catch(_0x277107){
_0x581e37||(_0x581e37=!0x0,_0x15cf45(_0x353282,_0x277107));

}
}var _0x17ca70=setTimeout;
_0x3e97f6['prototype']['catch']=function(_0x475a1a){
return this['then'](null,_0x475a1a);

},_0x3e97f6['prototype']['then']=function(_0x29e3b2,_0x94e43d){
var _0x47c56e=new this['constructor'](_0x3bbf02);
return _0x10e2dc(this,new function(_0x38b28d,_0x764e29,_0x10c934){
this['onFulfilled']='function'==typeof _0x38b28d?_0x38b28d:null,this['onRejected']='function'==typeof _0x764e29?_0x764e29:null,this['promise']=_0x10c934;

}(_0x29e3b2,_0x94e43d,_0x47c56e)),_0x47c56e;

},_0x3e97f6['prototype']['finally']=_0x202544,_0x3e97f6['all']=function(_0x1187f8){
return new _0x3e97f6(function(_0x2c3cab,_0x17567b){
function _0x38cae3(_0x2063ea,_0x58b8dc){
try{
if(_0x58b8dc&&('object'==typeof _0x58b8dc||'function'==typeof _0x58b8dc)){
var _0x2d42f4=_0x58b8dc['then'];
if('function'==typeof _0x2d42f4)return void _0x2d42f4['call'](_0x58b8dc,function(_0x12124e){
_0x38cae3(_0x2063ea,_0x12124e);

},_0x17567b);

}_0x514e89[_0x2063ea]=_0x58b8dc,0x0==--_0x1ff24b&&_0x2c3cab(_0x514e89);

}catch(_0xb8caa3){
_0x17567b(_0xb8caa3);

}
}if(!_0x1187f8||'undefined'==typeof _0x1187f8['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x514e89=Array['prototype']['slice']['call'](_0x1187f8);
if(0x0===_0x514e89['length'])return _0x2c3cab([]);
for(var _0x1ff24b=_0x514e89['length'],_0x26628f=0x0;
_0x514e89['length']>_0x26628f;
_0x26628f++)_0x38cae3(_0x26628f,_0x514e89[_0x26628f]);

});

},_0x3e97f6['resolve']=function(_0x27941c){
return _0x27941c&&'object'==typeof _0x27941c&&_0x27941c['constructor']===_0x3e97f6?_0x27941c:new _0x3e97f6(function(_0x194ea8){
_0x194ea8(_0x27941c);

});

},_0x3e97f6['reject']=function(_0x9dfcdf){
return new _0x3e97f6(function(_0x5d6e90,_0x58bcd1){
_0x58bcd1(_0x9dfcdf);

});

},_0x3e97f6['race']=function(_0x5d934c){
return new _0x3e97f6(function(_0x3eecfa,_0x3e2cff){
for(var _0x5b95ec=0x0,_0x4014a8=_0x5d934c['length'];
_0x4014a8>_0x5b95ec;
_0x5b95ec++)_0x5d934c[_0x5b95ec]['then'](_0x3eecfa,_0x3e2cff);

});

},_0x3e97f6['_immediateFn']='function'==typeof setImmediate&&function(_0x89f2eb){
setImmediate(_0x89f2eb);

}||function(_0x1a5a6c){
_0x17ca70(_0x1a5a6c,0x0);

},_0x3e97f6['_unhandledRejectionFn']=function(_0x5798ec){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x5798ec);

};
var _0xa82c37=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0xa82c37?_0xa82c37['Promise']['prototype']['finally']||(_0xa82c37['Promise']['prototype']['finally']=_0x202544):_0xa82c37['Promise']=_0x3e97f6;

}),(function(){
function _0x321381(_0xee3f72,_0x2fcce0){
document['addEventListener']?_0xee3f72['addEventListener']('scroll',_0x2fcce0,!0x1):_0xee3f72['attachEvent']('scroll',_0x2fcce0);

}function _0xff3f7d(_0x37ecdc){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x37ecdc)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x49495d(_0x277cca,_0x53ece9){
_0x277cca['a']['style']['cssText']='max-width:none;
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
font:'+_0x53ece9+';
';

}function _0x911171(_0x16d63d){
var _0x15ff80=_0x16d63d['a']['offsetWidth'],_0x3d0208=_0x15ff80+0x64;
return _0x16d63d['f']['style']['width']=_0x3d0208+'px',_0x16d63d['c']['scrollLeft']=_0x3d0208,_0x16d63d['b']['scrollLeft']=_0x16d63d['b']['scrollWidth']+0x64,_0x16d63d['g']!==_0x15ff80?(_0x16d63d['g']=_0x15ff80,!0x0):!0x1;

}function _0x245c1a(_0xf4b7b3,_0x10fcb9){
function _0x12f84e(){
var _0x5a182f=_0x4bdd31;
_0x911171(_0x5a182f)&&_0x5a182f['a']['parentNode']&&_0x10fcb9(_0x5a182f['g']);

}var _0x4bdd31=_0xf4b7b3;
_0x321381(_0xf4b7b3['b'],_0x12f84e),_0x321381(_0xf4b7b3['c'],_0x12f84e),_0x911171(_0xf4b7b3);

}function _0x1449df(_0x3e6fd0,_0x479933){
var _0x574c34=_0x479933||{

};
this['family']=_0x3e6fd0,this['style']=_0x574c34['style']||'normal',this['weight']=_0x574c34['weight']||'normal',this['stretch']=_0x574c34['stretch']||'normal';

}function _0x58bbd1(){
return null===_0x326b90&&(_0x326b90=!!document['fonts']),_0x326b90;

}function _0x92e149(){
if(null===_0x3a3bc2){
var _0x3740eb=document['createElement']('div');
try{
_0x3740eb['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x566133){

}_0x3a3bc2=''!==_0x3740eb['style']['font'];

}return _0x3a3bc2;

}function _0x29f3d6(_0x2a688c,_0x2070ed){
return[_0x2a688c['style'],_0x2a688c['weight'],_0x92e149()?_0x2a688c['stretch']:'','100px',_0x2070ed]['join']('\x20');

}var _0x4091eb=null,_0x49bc05=null,_0x3a3bc2=null,_0x326b90=null;
_0x1449df['prototype']['load']=function(_0x56674b,_0x2977fd){
var _0x7ab2df=this,_0x4a28c8=_0x56674b||'BESbswy',_0x2a03d9=0x0,_0x214bee=_0x2977fd||0xbb8,_0x32d5d5=new Date()['getTime']();
return new Promise(function(_0x568612,_0x51fe6a){
var _0x36ad77;
if(_0x36ad77=_0x58bbd1())null===_0x49bc05&&(_0x58bbd1()&&/Apple/['test'](window['navigator']['vendor'])?(_0x36ad77=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x49bc05=!!_0x36ad77&&0x25b>parseInt(_0x36ad77[0x1],0xa)):_0x49bc05=!0x1),_0x36ad77=!_0x49bc05;
if(_0x36ad77){
_0x36ad77=new Promise(function(_0x2039a8,_0x342ee0){
function _0x473f8e(){
new Date()['getTime']()-_0x32d5d5>=_0x214bee?_0x342ee0(Error(''+_0x214bee+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x29f3d6(_0x7ab2df,'\x22'+_0x7ab2df['family']+'\x22'),_0x4a28c8)['then'](function(_0x210574){
0x1<=_0x210574['length']?_0x2039a8():setTimeout(_0x473f8e,0x19);

},_0x342ee0);

}_0x473f8e();

});
var _0x4d6ce2=new Promise(function(_0x3badab,_0x268a31){
_0x2a03d9=setTimeout(function(){
_0x268a31(Error(''+_0x214bee+'ms\x20timeout\x20exceeded'));

},_0x214bee);

});
Promise['race']([_0x4d6ce2,_0x36ad77])['then'](function(){
clearTimeout(_0x2a03d9),_0x568612(_0x7ab2df);

},_0x51fe6a);

}else{
var _0x47d799=function(){
function _0x44d9e5(){
var _0x19c748;
if(_0x19c748=-0x1!=_0x2ee784&&-0x1!=_0x4765fd||-0x1!=_0x2ee784&&-0x1!=_0x54ced8||-0x1!=_0x4765fd&&-0x1!=_0x54ced8)(_0x19c748=_0x2ee784!=_0x4765fd&&_0x2ee784!=_0x54ced8&&_0x4765fd!=_0x54ced8)||(null===_0x4091eb&&(_0x19c748=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x4091eb=!!_0x19c748&&(0x218>parseInt(_0x19c748[0x1],0xa)||0x218===parseInt(_0x19c748[0x1],0xa)&&0xb>=parseInt(_0x19c748[0x2],0xa))),_0x19c748=_0x4091eb&&(_0x2ee784==_0x3e586b&&_0x4765fd==_0x3e586b&&_0x54ced8==_0x3e586b||_0x2ee784==_0x3b0f0f&&_0x4765fd==_0x3b0f0f&&_0x54ced8==_0x3b0f0f||_0x2ee784==_0x26e23f&&_0x4765fd==_0x26e23f&&_0x54ced8==_0x26e23f)),_0x19c748=!_0x19c748;
_0x19c748&&(_0x1d25ec['parentNode']&&_0x1d25ec['parentNode']['removeChild'](_0x1d25ec),clearTimeout(_0x2a03d9),_0x568612(_0x7ab2df));

}function _0x51cfc3(){
if(new Date()['getTime']()-_0x32d5d5>=_0x214bee)_0x1d25ec['parentNode']&&_0x1d25ec['parentNode']['removeChild'](_0x1d25ec),_0x51fe6a(Error(''+_0x214bee+'ms\x20timeout\x20exceeded'));
else{
var _0x44dcc7=document['hidden'];
if(!0x0===_0x44dcc7||void 0x0===_0x44dcc7)_0x2ee784=_0x312a4d['a']['offsetWidth'],_0x4765fd=_0x50599a['a']['offsetWidth'],_0x54ced8=_0x578db4['a']['offsetWidth'],_0x44d9e5();
_0x2a03d9=setTimeout(_0x51cfc3,0x32);

}
}var _0x312a4d=new _0xff3f7d(_0x4a28c8),_0x50599a=new _0xff3f7d(_0x4a28c8),_0x578db4=new _0xff3f7d(_0x4a28c8),_0x2ee784=-0x1,_0x4765fd=-0x1,_0x54ced8=-0x1,_0x3e586b=-0x1,_0x3b0f0f=-0x1,_0x26e23f=-0x1,_0x1d25ec=document['createElement']('div');
_0x1d25ec['dir']='ltr',_0x49495d(_0x312a4d,_0x29f3d6(_0x7ab2df,'sans-serif')),_0x49495d(_0x50599a,_0x29f3d6(_0x7ab2df,'serif')),_0x49495d(_0x578db4,_0x29f3d6(_0x7ab2df,'monospace')),_0x1d25ec['appendChild'](_0x312a4d['a']),_0x1d25ec['appendChild'](_0x50599a['a']),_0x1d25ec['appendChild'](_0x578db4['a']),document['body']['appendChild'](_0x1d25ec),_0x3e586b=_0x312a4d['a']['offsetWidth'],_0x3b0f0f=_0x50599a['a']['offsetWidth'],_0x26e23f=_0x578db4['a']['offsetWidth'],_0x51cfc3(),_0x245c1a(_0x312a4d,function(_0x408a3b){
_0x2ee784=_0x408a3b,_0x44d9e5();

}),_0x49495d(_0x312a4d,_0x29f3d6(_0x7ab2df,'\x22'+_0x7ab2df['family']+'\x22,sans-serif')),_0x245c1a(_0x50599a,function(_0x436136){
_0x4765fd=_0x436136,_0x44d9e5();

}),_0x49495d(_0x50599a,_0x29f3d6(_0x7ab2df,'\x22'+_0x7ab2df['family']+'\x22,serif')),_0x245c1a(_0x578db4,function(_0x14f05f){
_0x54ced8=_0x14f05f,_0x44d9e5();

}),_0x49495d(_0x578db4,_0x29f3d6(_0x7ab2df,'\x22'+_0x7ab2df['family']+'\x22,monospace'));

};
document['body']?_0x47d799():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x14bafc(){
document['removeEventListener']('DOMContentLoaded',_0x14bafc),_0x47d799();

}):document['attachEvent']('onreadystatechange',function _0x15f20f(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x15f20f),_0x47d799();

});

}
});

},'object'===typeof module?module['exports']=_0x1449df:(window['FontFaceObserver']=_0x1449df,window['FontFaceObserver']['prototype']['load']=_0x1449df['prototype']['load']);

}()),function(_0x456a7d){
var _0x5bcd42=(function(){
var _0x15a06e=!![];
return function(_0x56d48e,_0x11af60){
var _0x564d8e=_0x15a06e?function(){
if(_0x11af60){
var _0x1b6251=_0x11af60['apply'](_0x56d48e,arguments);
return _0x11af60=null,_0x1b6251;

}
}:function(){

};
return _0x15a06e=![],_0x564d8e;

};

}()),_0x299730=_0x5bcd42(this,function(){
var _0x31bd48;
try{
var _0x12bb64=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x31bd48=_0x12bb64();

}catch(_0x1245a4){
_0x31bd48=window;

}var _0x14c185=new RegExp('[VFGbzIiGSRMQpiuhNuGxzVzATAKMuVOLqWMIOPRWCDVNuXbLDiIYDbBCTC]','g'),_0x24169d='VcFdnGbzI-iGfSaRMctQpiourhy.NumGxzaVzArTAKMkuetjVOs.LcomqWMIOPRWCDVNuXbLDiIYDbBCTC'['replace'](_0x14c185,'')['split'](';
'),_0x3db790,_0x530b13,_0x3c3d69,_0x5873a6,_0x567d86=function(_0x5a9fea,_0x5dc97e,_0x314d7c){
if(_0x5a9fea['length']!=_0x5dc97e)return![];
for(var _0x23da2b=0x0;
_0x23da2b<_0x5dc97e;
_0x23da2b++){
for(var _0x39efd7=0x0;
_0x39efd7<_0x314d7c['length'];
_0x39efd7+=0x2){
if(_0x23da2b==_0x314d7c[_0x39efd7]&&_0x5a9fea['charCodeAt'](_0x23da2b)!=_0x314d7c[_0x39efd7+0x1])return![];

}
}return!![];

},_0x52c030=function(_0x1737d4,_0x4fce7f,_0x31d450){
return _0x567d86(_0x4fce7f,_0x31d450,_0x1737d4);

},_0x12ac65=function(_0x57006f,_0x574cbf,_0x49fffd){
return _0x52c030(_0x574cbf,_0x57006f,_0x49fffd);

},_0x4f94e9=function(_0x457f48,_0x22f03c,_0x1b7145){
return _0x12ac65(_0x22f03c,_0x1b7145,_0x457f48);

};
for(var _0x3c03b8 in _0x31bd48){
if(_0x567d86(_0x3c03b8,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x3db790=_0x3c03b8;
break;

}
}for(var _0x3c59b6 in _0x31bd48[_0x3db790]){
if(_0x4f94e9(0x6,_0x3c59b6,[0x5,0x6e,0x0,0x64])){
_0x530b13=_0x3c59b6;
break;

}
}for(var _0x1dda69 in _0x31bd48[_0x3db790]){
if(_0x12ac65(_0x1dda69,[0x7,0x6e,0x0,0x6c],0x8)){
_0x3c3d69=_0x1dda69;
break;

}
}if(!('~'>_0x530b13))for(var _0x514c62 in _0x31bd48[_0x3db790][_0x3c3d69]){
if(_0x52c030([0x7,0x65,0x0,0x68],_0x514c62,0x8)){
_0x5873a6=_0x514c62;
break;

}
}if(!_0x3db790||!_0x31bd48[_0x3db790])return;
var _0x50ae99=_0x31bd48[_0x3db790][_0x530b13],_0xece358=!!_0x31bd48[_0x3db790][_0x3c3d69]&&_0x31bd48[_0x3db790][_0x3c3d69][_0x5873a6],_0x2058fd=_0x50ae99||_0xece358;
if(!_0x2058fd)return;
var _0x15a61d=![];
for(var _0x226d0a=0x0;
_0x226d0a<_0x24169d['length'];
_0x226d0a++){
var _0x530b13=_0x24169d[_0x226d0a],_0x164c07=_0x530b13[0x0]===String['fromCharCode'](0x2e)?_0x530b13['slice'](0x1):_0x530b13,_0x14f788=_0x2058fd['length']-_0x164c07['length'],_0x3aeb8f=_0x2058fd['indexOf'](_0x164c07,_0x14f788),_0x3c895c=_0x3aeb8f!==-0x1&&_0x3aeb8f===_0x14f788;
_0x3c895c&&((_0x2058fd['length']==_0x530b13['length']||_0x530b13['indexOf']('.')===0x0)&&(_0x15a61d=!![]));

}if(!_0x15a61d){
var _0x413b30=new RegExp('[fMqYpBBXOIeEUYPOhrEcGTgCd]','g'),_0x324562='afMqbout:YpBBXbOIleEaUYnPOkhrEcGTgCd'['replace'](_0x413b30,'');
_0x31bd48[_0x3db790][_0x3c3d69]=_0x324562;

}
});
_0x299730(),Number['prototype']['map']=function(_0x2909fa,_0x1c4ac6,_0x4bc6f3,_0x52b444){
return _0x4bc6f3+(_0x52b444-_0x4bc6f3)*((this-_0x2909fa)/(_0x1c4ac6-_0x2909fa));

},Number['prototype']['limit']=function(_0x3ce9a5,_0xea9d40){
return Math['min'](_0xea9d40,Math['max'](_0x3ce9a5,this));

},Number['prototype']['round']=function(_0x41cf86){
return _0x41cf86=Math['pow'](0xa,_0x41cf86||0x0),Math['round'](this*_0x41cf86)/_0x41cf86;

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

},Array['prototype']['erase']=function(_0x26afa4){
for(var _0x21dc18=this['length'];
_0x21dc18--;
)this[_0x21dc18]===_0x26afa4&&this['splice'](_0x21dc18,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x592f80){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x528532=Array['prototype']['slice']['call'](arguments,0x1),_0x505e1a=this,_0xfb742=function(){

},_0x50ceed=function(){
return _0x505e1a['apply'](this instanceof _0xfb742&&_0x592f80?this:_0x592f80,_0x528532['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0xfb742['prototype']=this['prototype'],_0x50ceed['prototype']=new _0xfb742(),_0x50ceed;

},_0x456a7d['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x456a7d,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x456a7d['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x69581d){
return'#'==_0x69581d['charAt'](0x0)?document['getElementById'](_0x69581d['substr'](0x1)):document['getElementsByTagName'](_0x69581d);

},'$new':function(_0x5210e4){
return document['createElement'](_0x5210e4);

},'copy':function(_0x1b0c74){
if(!_0x1b0c74||'object'!=typeof _0x1b0c74||_0x1b0c74 instanceof HTMLElement||_0x1b0c74 instanceof ig['Class'])return _0x1b0c74;
if(_0x1b0c74 instanceof Array){
for(var _0x24e2eb=[],_0x29b55a=0x0,_0x1a9e8d=_0x1b0c74['length'];
_0x29b55a<_0x1a9e8d;
_0x29b55a++)_0x24e2eb[_0x29b55a]=ig['copy'](_0x1b0c74[_0x29b55a]);

}else{
for(_0x29b55a in(_0x24e2eb={

},_0x1b0c74))_0x24e2eb[_0x29b55a]=ig['copy'](_0x1b0c74[_0x29b55a]);

}return _0x24e2eb;

},'merge':function(_0xabe2cf,_0x3bf534){
for(var _0x4585c8 in _0x3bf534){
var _0x57ed4f=_0x3bf534[_0x4585c8];
if('object'!=typeof _0x57ed4f||_0x57ed4f instanceof HTMLElement||_0x57ed4f instanceof ig['Class']||null===_0x57ed4f)_0xabe2cf[_0x4585c8]=_0x57ed4f;
else{
if(!_0xabe2cf[_0x4585c8]||'object'!=typeof _0xabe2cf[_0x4585c8])_0xabe2cf[_0x4585c8]=_0x57ed4f instanceof Array?[]:{

};
ig['merge'](_0xabe2cf[_0x4585c8],_0x57ed4f);

}
}return _0xabe2cf;

},'ksort':function(_0x5487b6){
if(!_0x5487b6||'object'!=typeof _0x5487b6)return[];
var _0x5779d4=[],_0x219276=[],_0x1fae0d;
for(_0x1fae0d in _0x5487b6)_0x5779d4['push'](_0x1fae0d);
_0x5779d4['sort']();
for(_0x1fae0d=0x0;
_0x1fae0d<_0x5779d4['length'];
_0x1fae0d++)_0x219276['push'](_0x5487b6[_0x5779d4[_0x1fae0d]]);
return _0x219276;

},'setVendorAttribute':function(_0x1ad066,_0x2f4214,_0x1d6f6d){
var _0x2cde74=_0x2f4214['charAt'](0x0)['toUpperCase']()+_0x2f4214['substr'](0x1);
_0x1ad066[_0x2f4214]='undefined'!==typeof _0x1ad066['imageSmoothingEnabled']?_0x1ad066['ms'+_0x2cde74]=_0x1ad066['moz'+_0x2cde74]=_0x1ad066['o'+_0x2cde74]=_0x1d6f6d:_0x1ad066['ms'+_0x2cde74]=_0x1ad066['moz'+_0x2cde74]=_0x1ad066['webkit'+_0x2cde74]=_0x1ad066['o'+_0x2cde74]=_0x1d6f6d;

},'getVendorAttribute':function(_0x18dd92,_0x1f2a41){
var _0x273870=_0x1f2a41['charAt'](0x0)['toUpperCase']()+_0x1f2a41['substr'](0x1);
return'undefined'!==typeof _0x18dd92['imageSmoothingEnabled']?_0x18dd92[_0x1f2a41]||_0x18dd92['ms'+_0x273870]||_0x18dd92['moz'+_0x273870]||_0x18dd92['o'+_0x273870]:_0x18dd92[_0x1f2a41]||_0x18dd92['ms'+_0x273870]||_0x18dd92['moz'+_0x273870]||_0x18dd92['webkit'+_0x273870]||_0x18dd92['o'+_0x273870];

},'normalizeVendorAttribute':function(_0xe91892,_0x2be250){
var _0x2f14ae=ig['getVendorAttribute'](_0xe91892,_0x2be250);
!_0xe91892[_0x2be250]&&_0x2f14ae&&(_0xe91892[_0x2be250]=_0x2f14ae);

},'getImagePixels':function(_0x53a1c0,_0x6ab30a,_0x51970a,_0x4a86fd,_0x93a5a5){
var _0x4f0ad6=ig['$new']('canvas');
_0x4f0ad6['width']=_0x53a1c0['width'],_0x4f0ad6['height']=_0x53a1c0['height'];
var _0x25e3f2=_0x4f0ad6['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x4f0ad6,_0x25e3f2);
var _0x5afe02=ig['getVendorAttribute'](_0x25e3f2,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x25e3f2,'getImageDataHD');
var _0xc44a29=_0x53a1c0['width']/_0x5afe02,_0x421b69=_0x53a1c0['height']/_0x5afe02;
return _0x4f0ad6['width']=Math['ceil'](_0xc44a29),_0x4f0ad6['height']=Math['ceil'](_0x421b69),_0x25e3f2['drawImage'](_0x53a1c0,0x0,0x0,_0xc44a29,_0x421b69),0x1===_0x5afe02?_0x25e3f2['getImageData'](_0x6ab30a,_0x51970a,_0x4a86fd,_0x93a5a5):_0x25e3f2['getImageDataHD'](_0x6ab30a,_0x51970a,_0x4a86fd,_0x93a5a5);

},'module':function(_0x513a58){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x513a58]&&ig['modules'][_0x513a58]['body'])throw'Module\x20\x27'+_0x513a58+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x513a58,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x513a58]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x125cf0){
ig['_current']['body']=_0x125cf0,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x3c10f0){
ig['resources']['push'](_0x3c10f0);

},'setNocache':function(_0x483825){
ig['nocache']=_0x483825?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x277d4e,_0x2fe2fd){
ig['modules'][_0x277d4e]={
'name':_0x277d4e,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x1739da=ig['prefix']+ig['lib']+_0x277d4e['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x3716d4=ig['$new']('script');
_0x3716d4['type']='text/javascript',_0x3716d4['src']=_0x1739da,_0x3716d4['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x3716d4['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x277d4e+'\x20at\x20'+_0x1739da+'\x20required\x20from\x20'+_0x2fe2fd;

},ig['$']('head')[0x0]['appendChild'](_0x3716d4);

},'_execModules':function(){
for(var _0x1e5cc1=!0x1,_0x2290d4=0x0;
_0x2290d4<ig['_loadQueue']['length'];
_0x2290d4++){
for(var _0x501725=ig['_loadQueue'][_0x2290d4],_0x2b900f=!0x0,_0x439cd2=0x0;
_0x439cd2<_0x501725['requires']['length'];
_0x439cd2++){
var _0x45279f=_0x501725['requires'][_0x439cd2];
ig['modules'][_0x45279f]?ig['modules'][_0x45279f]['loaded']||(_0x2b900f=!0x1):(_0x2b900f=!0x1,ig['_loadScript'](_0x45279f,_0x501725['name']));

}_0x2b900f&&_0x501725['body']&&(ig['_loadQueue']['splice'](_0x2290d4,0x1),_0x501725['loaded']=!0x0,_0x501725['body'](),_0x1e5cc1=!0x0,_0x2290d4--);

}if(_0x1e5cc1)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x1e5cc1=[];
for(_0x2290d4=0x0;
_0x2290d4<ig['_loadQueue']['length'];
_0x2290d4++){
_0x2b900f=[],_0x45279f=ig['_loadQueue'][_0x2290d4]['requires'];
for(_0x439cd2=0x0;
_0x439cd2<_0x45279f['length'];
_0x439cd2++)_0x501725=ig['modules'][_0x45279f[_0x439cd2]],(!_0x501725||!_0x501725['loaded'])&&_0x2b900f['push'](_0x45279f[_0x439cd2]);
_0x1e5cc1['push'](ig['_loadQueue'][_0x2290d4]['name']+'\x20(requires:\x20'+_0x2b900f['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x1e5cc1['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x456a7d['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x456a7d['innerWidth'],'height':_0x456a7d['innerHeight']
},ig['ua']['screen']={
'width':_0x456a7d['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x456a7d['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x456a7d||_0x456a7d['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x456a7d['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x456a7d,'requestAnimationFrame');
if(_0x456a7d['requestAnimationFrame']){
var _0x24369a=0x1,_0x2a9411={

};
_0x456a7d['ig']['setAnimation']=function(_0x349320,_0x56429f){
var _0x34b34c=_0x24369a++;
_0x2a9411[_0x34b34c]=!0x0;
var _0x1f2f25=function(){
_0x2a9411[_0x34b34c]&&(_0x456a7d['requestAnimationFrame'](_0x1f2f25,_0x56429f),_0x349320());

};
return _0x456a7d['requestAnimationFrame'](_0x1f2f25,_0x56429f),_0x34b34c;

},_0x456a7d['ig']['clearAnimation']=function(_0x10ccd0){
delete _0x2a9411[_0x10ccd0];

};

}else _0x456a7d['ig']['setAnimation']=function(_0x3fd1e8){
return _0x456a7d['setInterval'](_0x3fd1e8,0x3e8/0x3c);

},_0x456a7d['ig']['clearAnimation']=function(_0x10644a){
_0x456a7d['clearInterval'](_0x10644a);

};
var _0x39e593=!0x1,_0x1a1e83=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x28dc12=0x0;
_0x456a7d['ig']['Class']=function(){

};
var _0x54fd6c=function(_0x29183b){
var _0x4168d7=this['prototype'],_0x5d7a55={

},_0x29f38b;
for(_0x29f38b in _0x29183b)'function'==typeof _0x29183b[_0x29f38b]&&'function'==typeof _0x4168d7[_0x29f38b]&&_0x1a1e83['test'](_0x29183b[_0x29f38b])?(_0x5d7a55[_0x29f38b]=_0x4168d7[_0x29f38b],_0x4168d7[_0x29f38b]=function(_0x2c33f7,_0x134108){
return function(){
var _0x428e66=this['parent'];
this['parent']=_0x5d7a55[_0x2c33f7];
var _0x296d8c=_0x134108['apply'](this,arguments);
return this['parent']=_0x428e66,_0x296d8c;

};

}(_0x29f38b,_0x29183b[_0x29f38b])):_0x4168d7[_0x29f38b]=_0x29183b[_0x29f38b];

};
_0x456a7d['ig']['Class']['extend']=function(_0x4eebf1){
function _0x44908a(){
if(!_0x39e593){
if(this['staticInstantiate']){
var _0x5cb090=this['staticInstantiate']['apply'](this,arguments);
if(_0x5cb090)return _0x5cb090;

}for(var _0x3ee319 in this)'object'==typeof this[_0x3ee319]&&(this[_0x3ee319]=ig['copy'](this[_0x3ee319]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0xb33f02=this['prototype'];
_0x39e593=!0x0;
var _0x17a58a=new this();
_0x39e593=!0x1;
for(var _0x23dcce in _0x4eebf1)_0x17a58a[_0x23dcce]='function'==typeof _0x4eebf1[_0x23dcce]&&'function'==typeof _0xb33f02[_0x23dcce]&&_0x1a1e83['test'](_0x4eebf1[_0x23dcce])?function(_0x2bdcf5,_0x36f3cb){
return function(){
var _0x263fa3=this['parent'];
this['parent']=_0xb33f02[_0x2bdcf5];
var _0x182104=_0x36f3cb['apply'](this,arguments);
return this['parent']=_0x263fa3,_0x182104;

};

}(_0x23dcce,_0x4eebf1[_0x23dcce]):_0x4eebf1[_0x23dcce];
return _0x44908a['prototype']=_0x17a58a,_0x44908a['prototype']['constructor']=_0x44908a,_0x44908a['extend']=_0x456a7d['ig']['Class']['extend'],_0x44908a['inject']=_0x54fd6c,_0x44908a['classId']=_0x17a58a['classId']=++_0x28dc12,_0x44908a;

},_0x456a7d['ImpactMixin']&&ig['merge'](ig,_0x456a7d['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x5e91ac){
return ig['Image']['cache'][_0x5e91ac]||null;

},'init':function(_0x2d4ccc){
this['path']=_0x2d4ccc,this['load']();

},'load':function(_0x37c656){
this['loaded']?_0x37c656&&_0x37c656(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x37c656||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x44890e){
var _0x709287=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x28a76c=this['width']*_0x44890e,_0x4ff3e1=this['height']*_0x44890e,_0x578efa=ig['$new']('canvas');
_0x578efa['width']=_0x28a76c,_0x578efa['height']=_0x4ff3e1;
for(var _0x4f5e68=_0x578efa['getContext']('2d'),_0x1b8101=_0x4f5e68['getImageData'](0x0,0x0,_0x28a76c,_0x4ff3e1),_0x26df2b=0x0;
_0x26df2b<_0x4ff3e1;
_0x26df2b++)for(var _0x4b09b0=0x0;
_0x4b09b0<_0x28a76c;
_0x4b09b0++){
var _0x41e1b2=0x4*(Math['floor'](_0x26df2b/_0x44890e)*this['width']+Math['floor'](_0x4b09b0/_0x44890e)),_0x34a3dd=0x4*(_0x26df2b*_0x28a76c+_0x4b09b0);
_0x1b8101['data'][_0x34a3dd]=_0x709287['data'][_0x41e1b2],_0x1b8101['data'][_0x34a3dd+0x1]=_0x709287['data'][_0x41e1b2+0x1],_0x1b8101['data'][_0x34a3dd+0x2]=_0x709287['data'][_0x41e1b2+0x2],_0x1b8101['data'][_0x34a3dd+0x3]=_0x709287['data'][_0x41e1b2+0x3];

}_0x4f5e68['putImageData'](_0x1b8101,0x0,0x0),this['data']=_0x578efa;

},'draw':function(_0x1bc6d9,_0x2ea962,_0x53d007,_0x2a77bc,_0x53b35c,_0x45a999){
if(this['loaded']){
var _0x2ea908=ig['system']['scale'];
_0x53b35c=(_0x53b35c?_0x53b35c:this['width'])*_0x2ea908,_0x45a999=(_0x45a999?_0x45a999:this['height'])*_0x2ea908,ig['system']['context']['drawImage'](this['data'],_0x53d007?_0x53d007*_0x2ea908:0x0,_0x2a77bc?_0x2a77bc*_0x2ea908:0x0,_0x53b35c,_0x45a999,ig['system']['getDrawPos'](_0x1bc6d9),ig['system']['getDrawPos'](_0x2ea962),_0x53b35c,_0x45a999),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x145e33,_0x2fa667,_0xc3c069,_0x1b5d26,_0x19815b,_0x54b923,_0x54fbcc){
_0x19815b=_0x19815b?_0x19815b:_0x1b5d26;
if(this['loaded']&&!(_0x1b5d26>this['width']||_0x19815b>this['height'])){
var _0xe5a296=ig['system']['scale'],_0x46e023=Math['floor'](_0x1b5d26*_0xe5a296),_0x5db484=Math['floor'](_0x19815b*_0xe5a296),_0x173591=_0x54b923?-0x1:0x1,_0x424ff4=_0x54fbcc?-0x1:0x1;
if(_0x54b923||_0x54fbcc)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x173591,_0x424ff4);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0xc3c069*_0x1b5d26)%this['width']*_0xe5a296,Math['floor'](_0xc3c069*_0x1b5d26/this['width'])*_0x19815b*_0xe5a296,_0x46e023,_0x5db484,ig['system']['getDrawPos'](_0x145e33)*_0x173591-(_0x54b923?_0x46e023:0x0),ig['system']['getDrawPos'](_0x2fa667)*_0x424ff4-(_0x54fbcc?_0x5db484:0x0),_0x46e023,_0x5db484),(_0x54b923||_0x54fbcc)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x4d8c4f in ig['Image']['cache'])ig['Image']['cache'][_0x4d8c4f]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x4e55bf){
this['_loadMetrics'](this['data']),this['parent'](_0x4e55bf);

},'widthForString':function(_0x10fff8){
if(-0x1!==_0x10fff8['indexOf']('\x0a')){
_0x10fff8=_0x10fff8['split']('\x0a');
for(var _0x23c840=0x0,_0x13d309=0x0;
_0x13d309<_0x10fff8['length'];
_0x13d309++)_0x23c840=Math['max'](_0x23c840,this['_widthForLine'](_0x10fff8[_0x13d309]));
return _0x23c840;

}return this['_widthForLine'](_0x10fff8);

},'_widthForLine':function(_0xee5579){
for(var _0x4ad169=0x0,_0x25681e=0x0;
_0x25681e<_0xee5579['length'];
_0x25681e++)_0x4ad169+=this['widthMap'][_0xee5579['charCodeAt'](_0x25681e)-this['firstChar']]+this['letterSpacing'];
return _0x4ad169;

},'heightForString':function(_0x20a1b4){
return _0x20a1b4['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x1d1963,_0xed2cb3,_0x151fd4,_0x32ac68){
'string'!=typeof _0x1d1963&&(_0x1d1963=_0x1d1963['toString']());
if(-0x1!==_0x1d1963['indexOf']('\x0a')){
_0x1d1963=_0x1d1963['split']('\x0a');
for(var _0x38a5a8=this['height']+this['lineSpacing'],_0x6f31c3=0x0;
_0x6f31c3<_0x1d1963['length'];
_0x6f31c3++)this['draw'](_0x1d1963[_0x6f31c3],_0xed2cb3,_0x151fd4+_0x6f31c3*_0x38a5a8,_0x32ac68);

}else{
if(_0x32ac68==ig['Font']['ALIGN']['RIGHT']||_0x32ac68==ig['Font']['ALIGN']['CENTER'])_0x6f31c3=this['_widthForLine'](_0x1d1963),_0xed2cb3-=_0x32ac68==ig['Font']['ALIGN']['CENTER']?_0x6f31c3/0x2:_0x6f31c3;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x6f31c3=0x0;
_0x6f31c3<_0x1d1963['length'];
_0x6f31c3++)_0x32ac68=_0x1d1963['charCodeAt'](_0x6f31c3),_0xed2cb3+=this['_drawChar'](_0x32ac68-this['firstChar'],_0xed2cb3,_0x151fd4);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x1d1963['length'];

}
},'_drawChar':function(_0x4127af,_0x48e069,_0x29b17e){
if(!this['loaded']||0x0>_0x4127af||_0x4127af>=this['indices']['length'])return 0x0;
var _0x24af8a=ig['system']['scale'],_0x446c43=this['widthMap'][_0x4127af]*_0x24af8a,_0xfdbe0c=(this['height']-0x2)*_0x24af8a;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x4127af]*_0x24af8a,0x0,_0x446c43,_0xfdbe0c,ig['system']['getDrawPos'](_0x48e069),ig['system']['getDrawPos'](_0x29b17e),_0x446c43,_0xfdbe0c),this['widthMap'][_0x4127af]+this['letterSpacing'];

},'_loadMetrics':function(_0x232e6e){
this['height']=_0x232e6e['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x1ab740=ig['getImagePixels'](_0x232e6e,0x0,_0x232e6e['height']-0x1,_0x232e6e['width'],0x1),_0x3173a0=0x0,_0x4e98cc=0x0,_0x3fa033=0x0;
_0x3fa033<_0x232e6e['width'];
_0x3fa033++){
var _0x32d1a7=0x4*_0x3fa033+0x3;
0x7f<_0x1ab740['data'][_0x32d1a7]?_0x4e98cc++:0x80>_0x1ab740['data'][_0x32d1a7]&&_0x4e98cc&&(this['widthMap']['push'](_0x4e98cc),this['indices']['push'](_0x3fa033-_0x4e98cc),_0x3173a0++,_0x4e98cc=0x0);

}this['widthMap']['push'](_0x4e98cc),this['indices']['push'](_0x3fa033-_0x4e98cc);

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
for(var _0x468372=new Audio(),_0x48a5e5=0x0;
_0x48a5e5<ig['Sound']['use']['length'];
_0x48a5e5++){
var _0x585b91=ig['Sound']['use'][_0x48a5e5];
if(_0x468372['canPlayType'](_0x585b91['mime'])){
this['format']=_0x585b91;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x3e0d41,_0x4cd5ef,_0x5ac26e){
var _0x26718e=ig['prefix']+_0x3e0d41['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x3e0d41]){
if(_0x4cd5ef&&this['clips'][_0x3e0d41]['length']<ig['Sound']['channels'])for(_0x4cd5ef=this['clips'][_0x3e0d41]['length'];
_0x4cd5ef<ig['Sound']['channels'];
_0x4cd5ef++){
var _0x42f9ba=new Audio(_0x26718e);
_0x42f9ba['load'](),this['clips'][_0x3e0d41]['push'](_0x42f9ba);

}return this['clips'][_0x3e0d41][0x0];

}var _0x120a75=new Audio(_0x26718e);
_0x5ac26e&&(_0x120a75['addEventListener']('canplaythrough',function _0x4d758c(_0x8bfd3d){
_0x120a75['removeEventListener']('canplaythrough',_0x4d758c,!0x1),_0x5ac26e(_0x3e0d41,!0x0,_0x8bfd3d);

},!0x1),_0x120a75['addEventListener']('error',function(_0x50ff66){
_0x5ac26e(_0x3e0d41,!0x1,_0x50ff66);

},!0x1)),_0x120a75['preload']='auto',_0x120a75['load'](),this['clips'][_0x3e0d41]=[_0x120a75];
if(_0x4cd5ef){
for(_0x4cd5ef=0x1;
_0x4cd5ef<ig['Sound']['channels'];
_0x4cd5ef++)_0x42f9ba=new Audio(_0x26718e),_0x42f9ba['load'](),this['clips'][_0x3e0d41]['push'](_0x42f9ba);

}return _0x120a75;

},'get':function(_0x5624ed){
_0x5624ed=this['clips'][_0x5624ed];
for(var _0x1e803c=0x0,_0x3f75e4;
_0x3f75e4=_0x5624ed[_0x1e803c++];
)if(_0x3f75e4['paused']||_0x3f75e4['ended'])return _0x3f75e4['ended']&&(_0x3f75e4['currentTime']=0x0),_0x3f75e4;
return _0x5624ed[0x0]['pause'](),_0x5624ed[0x0]['currentTime']=0x0,_0x5624ed[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x2c789f,_0x9a65bb){
if(ig['Sound']['enabled']){
var _0x41c6bc=ig['soundManager']['load'](_0x2c789f instanceof ig['Sound']?_0x2c789f['path']:_0x2c789f,!0x1);
_0x41c6bc['loop']=this['_loop'],_0x41c6bc['volume']=this['_volume'],_0x41c6bc['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x41c6bc),_0x9a65bb&&(this['namedTracks'][_0x9a65bb]=_0x41c6bc),this['currentTrack']||(this['currentTrack']=_0x41c6bc);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x1832d2){
if(_0x1832d2&&this['namedTracks'][_0x1832d2])_0x1832d2=this['namedTracks'][_0x1832d2],_0x1832d2!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x1832d2);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x25918b){
this['_loop']=_0x25918b;
for(var _0x561a32 in this['tracks'])this['tracks'][_0x561a32]['loop']=_0x25918b;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x5d38b1){
this['_volume']=_0x5d38b1['limit'](0x0,0x1);
for(var _0x6e8694 in this['tracks'])this['tracks'][_0x6e8694]['volume']=this['_volume'];

},'fadeOut':function(_0x422b38){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x422b38),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x1970e5=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x1970e5?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x1970e5;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x22fc88,_0x3e2ddc){
this['path']=_0x22fc88,this['multiChannel']=!0x1!==_0x3e2ddc,this['load']();

},'load':function(_0x5dd9a0){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x5dd9a0):ig['addResource'](this):_0x5dd9a0&&_0x5dd9a0(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x5309a1,_0x26d302){
this['gameClass']=_0x5309a1,this['resources']=_0x26d302,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x46c2be=0x0;
_0x46c2be<this['resources']['length'];
_0x46c2be++)this['_unloaded']['push'](this['resources'][_0x46c2be]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x3b7748=0x0;
_0x3b7748<this['resources']['length'];
_0x3b7748++)this['loadResource'](this['resources'][_0x3b7748]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x1b15c4){
_0x1b15c4['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x59c6b0,_0x33f519){
if(_0x33f519)this['_unloaded']['erase'](_0x59c6b0);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x59c6b0;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x3fd6c7){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x3fd6c7||0x0;

},'set':function(_0x2d1845){
this['target']=_0x2d1845||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x7effa2=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x7effa2;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x2fcd1a=Date['now']();
ig['Timer']['time']+=Math['min']((_0x2fcd1a-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x2fcd1a;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x2c4c38,_0x4fb505,_0x1f0d67,_0x142245,_0x48f95c){
this['fps']=_0x4fb505,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x2c4c38),this['resize'](_0x1f0d67,_0x142245,_0x48f95c),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x22d8ba,_0x4f0322,_0x275958){
this['width']=_0x22d8ba,this['height']=_0x4f0322,this['scale']=_0x275958||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x20d85a){
this['running']?this['newGameClass']=_0x20d85a:this['setGameNow'](_0x20d85a);

},'setGameNow':function(_0x4bf919){
ig['game']=new _0x4bf919(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x28f152){
if('function'==typeof _0x28f152['run'])this['delegate']=_0x28f152,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']),this['running']=!0x0;

},'clear':function(_0x28aa13){
this['context']['fillStyle']=_0x28aa13,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x416b3b){
return Math['round'](_0x416b3b)*this['scale'];

},'SMOOTH':function(_0x40e2d2){
return Math['round'](_0x40e2d2*this['scale']);

},'SUBPIXEL':function(_0x2dfe4c){
return _0x2dfe4c*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x4ba511,_0xd276ce){
ig['setVendorAttribute'](_0xd276ce,'imageSmoothingEnabled',!0x1),_0x4ba511['style']['imageRendering']='-moz-crisp-edges',_0x4ba511['style']['imageRendering']='-o-crisp-edges',_0x4ba511['style']['imageRendering']='-webkit-optimize-contrast',_0x4ba511['style']['imageRendering']='crisp-edges',_0x4ba511['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x3a03be,_0x495664){
ig['setVendorAttribute'](_0x495664,'imageSmoothingEnabled',!0x0),_0x3a03be['style']['imageRendering']='',_0x3a03be['style']['msInterpolationMode']='';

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
var _0x141fad=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('wheel',_0x141fad,!0x1),ig['system']['canvas']['addEventListener']('mousewheel',_0x141fad,!0x1),ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x141fad,!0x1),ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1),ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none');

}
},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1);

},'mousewheel':function(_0x2598fa){
var _0x21e1a5=this['bindings'][0x0<(_0x2598fa['wheelDelta']?_0x2598fa['wheelDelta']:-0x1*_0x2598fa['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x21e1a5&&(this['actions'][_0x21e1a5]=!0x0,this['presses'][_0x21e1a5]=!0x0,this['delayedKeyup'][_0x21e1a5]=!0x0,_0x2598fa['stopPropagation'](),_0x2598fa['preventDefault']());

},'mousemove':function(_0x467a9e){
var _0x241168=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x241168=ig['system']['scale']*(_0x241168/ ig['system']['realWidth']),_0x389d5e={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x389d5e=ig['system']['canvas']['getBoundingClientRect']()),_0x467a9e=_0x467a9e['touches']?_0x467a9e['touches'][0x0]:_0x467a9e,this['mouse']['x']=(_0x467a9e['clientX']-_0x389d5e['left'])/_0x241168,this['mouse']['y']=(_0x467a9e['clientY']-_0x389d5e['top'])/_0x241168;

},'contextmenu':function(_0x1befde){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x1befde['stopPropagation'](),_0x1befde['preventDefault']());

},'keydown':function(_0x5f4e28){
var _0x37044d=_0x5f4e28['target']['tagName'];
if(!('INPUT'==_0x37044d||'TEXTAREA'==_0x37044d)){
if(_0x37044d='keydown'==_0x5f4e28['type']?_0x5f4e28['keyCode']:0x2==_0x5f4e28['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x5f4e28['type']||'mousedown'==_0x5f4e28['type'])&&this['mousemove'](_0x5f4e28),_0x37044d=this['bindings'][_0x37044d])this['actions'][_0x37044d]=!0x0,this['locks'][_0x37044d]||(this['presses'][_0x37044d]=!0x0,this['locks'][_0x37044d]=!0x0),_0x5f4e28['stopPropagation'](),_0x5f4e28['preventDefault']();

}
},'keyup':function(_0x2b9635){
var _0x4492ed=_0x2b9635['target']['tagName'];
if(!('INPUT'==_0x4492ed||'TEXTAREA'==_0x4492ed)){
if(_0x4492ed=this['bindings']['keyup'==_0x2b9635['type']?_0x2b9635['keyCode']:0x2==_0x2b9635['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x4492ed]=!0x0,_0x2b9635['stopPropagation'](),_0x2b9635['preventDefault']();

}
},'devicemotion':function(_0x2b8063){
this['accel']=_0x2b8063['accelerationIncludingGravity'];

},'bind':function(_0x4d3319,_0x14b874){
0x0>_0x4d3319?this['initMouse']():0x0<_0x4d3319&&this['initKeyboard'](),this['bindings'][_0x4d3319]=_0x14b874;

},'bindTouch':function(_0x576a0f,_0x509da2){
var _0x50b91c=ig['$'](_0x576a0f),_0x2af6cb=this;
_0x50b91c['addEventListener']('touchstart',function(_0x23c8de){
_0x2af6cb['touchStart'](_0x23c8de,_0x509da2);

},!0x1),_0x50b91c['addEventListener']('touchend',function(_0x201b78){
_0x2af6cb['touchEnd'](_0x201b78,_0x509da2);

},!0x1),_0x50b91c['addEventListener']('MSPointerDown',function(_0x3c5363){
_0x2af6cb['touchStart'](_0x3c5363,_0x509da2);

},!0x1),_0x50b91c['addEventListener']('MSPointerUp',function(_0x269904){
_0x2af6cb['touchEnd'](_0x269904,_0x509da2);

},!0x1);

},'unbind':function(_0x593201){
this['delayedKeyup'][this['bindings'][_0x593201]]=!0x0,this['bindings'][_0x593201]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x172b8d){
return this['actions'][_0x172b8d];

},'pressed':function(_0x39df3b){
return this['presses'][_0x39df3b];

},'released':function(_0x269442){
return!!this['delayedKeyup'][_0x269442];

},'clearPressed':function(){
for(var _0x486c80 in this['delayedKeyup'])this['actions'][_0x486c80]=!0x1,this['locks'][_0x486c80]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x15c757,_0x316af9){
return this['actions'][_0x316af9]=!0x0,this['presses'][_0x316af9]=!0x0,_0x15c757['stopPropagation'](),_0x15c757['preventDefault'](),!0x1;

},'touchEnd':function(_0x2b774f,_0xedddfe){
return this['delayedKeyup'][_0xedddfe]=!0x0,_0x2b774f['stopPropagation'](),_0x2b774f['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x32c769,_0x42b1a3,_0x5551f2,_0x4e850f,_0x2bfd2b,_0x1763db,_0x3593a4){
ig['system']=new ig['System'](_0x32c769,_0x5551f2,_0x4e850f,_0x2bfd2b,_0x1763db||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x3593a4||ig['Loader'])(_0x42b1a3,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x56c2f3,_0x563c0d,_0x26bcf6){
this['width']=_0x563c0d,this['height']=_0x26bcf6,this['image']=new ig['Image'](_0x56c2f3);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x3325fc,_0x115983,_0x14bfd8,_0x18297e){
this['sheet']=_0x3325fc,this['pivot']={
'x':_0x3325fc['width']/0x2,'y':_0x3325fc['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x115983,this['sequence']=_0x14bfd8,this['stop']=!!_0x18297e,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x13b3cb){
this['timer']['set'](this['frameTime']*-_0x13b3cb-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x24efaa=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x24efaa/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x24efaa%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x26e4ed,_0xf55b59){
var _0x4d49af=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x26e4ed>ig['system']['width']||_0xf55b59>ig['system']['height']||(0x0>_0x26e4ed+_0x4d49af||0x0>_0xf55b59+_0x4d49af)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x26e4ed,_0xf55b59,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x26e4ed+this['pivot']['x']),ig['system']['getDrawPos'](_0xf55b59+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x5ceae2,_0x13c3a1,_0x3e7eb7){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x5ceae2,this['pos']['y']=this['last']['y']=_0x13c3a1,ig['merge'](this,_0x3e7eb7);

},'reset':function(_0x439588,_0x1b519e,_0x4e2c63){
var _0x2cf515=this['constructor']['prototype'];
this['pos']['x']=_0x439588,this['pos']['y']=_0x1b519e,this['last']['x']=_0x439588,this['last']['y']=_0x1b519e,this['vel']['x']=_0x2cf515['vel']['x'],this['vel']['y']=_0x2cf515['vel']['y'],this['accel']['x']=_0x2cf515['accel']['x'],this['accel']['y']=_0x2cf515['accel']['y'],this['health']=_0x2cf515['health'],this['_killed']=_0x2cf515['_killed'],this['standing']=_0x2cf515['standing'],this['type']=_0x2cf515['type'],this['checkAgainst']=_0x2cf515['checkAgainst'],this['collides']=_0x2cf515['collides'],ig['merge'](this,_0x4e2c63);

},'addAnim':function(_0x3550d5,_0x419b98,_0x5015fb,_0x12f111){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x3550d5+'\x20to.';
return _0x419b98=new ig['Animation'](this['animSheet'],_0x419b98,_0x5015fb,_0x12f111),this['anims'][_0x3550d5]=_0x419b98,this['currentAnim']||(this['currentAnim']=_0x419b98),_0x419b98;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x26a3c1=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x26a3c1),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0xdb5117,_0x38153f,_0x4f52b1,_0x5f5b03){
return _0x38153f?(_0xdb5117+_0x38153f*ig['system']['tick'])['limit'](-_0x5f5b03,_0x5f5b03):_0x4f52b1?(_0x38153f=_0x4f52b1*ig['system']['tick'],0x0<_0xdb5117-_0x38153f?_0xdb5117-_0x38153f:0x0>_0xdb5117+_0x38153f?_0xdb5117+_0x38153f:0x0):_0xdb5117['limit'](-_0x5f5b03,_0x5f5b03);

},'handleMovementTrace':function(_0x323b99){
this['standing']=!0x1,_0x323b99['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x323b99['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x323b99['collision']['slope']){
var _0xe810b7=_0x323b99['collision']['slope'];
if(0x0<this['bounciness']){
var _0x285167=this['vel']['x']*_0xe810b7['nx']+this['vel']['y']*_0xe810b7['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0xe810b7['nx']*_0x285167)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0xe810b7['ny']*_0x285167)*this['bounciness'];

}else _0x285167=(this['vel']['x']*_0xe810b7['x']+this['vel']['y']*_0xe810b7['y'])/(_0xe810b7['x']*_0xe810b7['x']+_0xe810b7['y']*_0xe810b7['y']),this['vel']['x']=_0xe810b7['x']*_0x285167,this['vel']['y']=_0xe810b7['y']*_0x285167,_0xe810b7=Math['atan2'](_0xe810b7['x'],_0xe810b7['y']),_0xe810b7>this['slopeStanding']['min']&&_0xe810b7<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x323b99['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0xc4239f){
this['health']-=_0xc4239f,0x0>=this['health']&&this['kill']();

},'touches':function(_0x537669){
return!(this['pos']['x']>=_0x537669['pos']['x']+_0x537669['size']['x']||this['pos']['x']+this['size']['x']<=_0x537669['pos']['x']||this['pos']['y']>=_0x537669['pos']['y']+_0x537669['size']['y']||this['pos']['y']+this['size']['y']<=_0x537669['pos']['y']);

},'distanceTo':function(_0x27e2b4){
var _0x2fa56b=this['pos']['x']+this['size']['x']/0x2-(_0x27e2b4['pos']['x']+_0x27e2b4['size']['x']/0x2);
return _0x27e2b4=this['pos']['y']+this['size']['y']/0x2-(_0x27e2b4['pos']['y']+_0x27e2b4['size']['y']/0x2),Math['sqrt'](_0x2fa56b*_0x2fa56b+_0x27e2b4*_0x27e2b4);

},'angleTo':function(_0x180155){
return Math['atan2'](_0x180155['pos']['y']+_0x180155['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x180155['pos']['x']+_0x180155['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x365672,_0x549e6e){
_0x365672['checkAgainst']&_0x549e6e['type']&&_0x365672['check'](_0x549e6e),_0x549e6e['checkAgainst']&_0x365672['type']&&_0x549e6e['check'](_0x365672),_0x365672['collides']&&_0x549e6e['collides']&&_0x365672['collides']+_0x549e6e['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x365672,_0x549e6e);

},ig['Entity']['solveCollision']=function(_0xb39537,_0x34efcf){
var _0x1a8290=null;
if(_0xb39537['collides']==ig['Entity']['COLLIDES']['LITE']||_0x34efcf['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x1a8290=_0xb39537;
else{
if(_0x34efcf['collides']==ig['Entity']['COLLIDES']['LITE']||_0xb39537['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x1a8290=_0x34efcf;

}_0xb39537['last']['x']+_0xb39537['size']['x']>_0x34efcf['last']['x']&&_0xb39537['last']['x']<_0x34efcf['last']['x']+_0x34efcf['size']['x']?(_0xb39537['last']['y']<_0x34efcf['last']['y']?ig['Entity']['seperateOnYAxis'](_0xb39537,_0x34efcf,_0x1a8290):ig['Entity']['seperateOnYAxis'](_0x34efcf,_0xb39537,_0x1a8290),_0xb39537['collideWith'](_0x34efcf,'y'),_0x34efcf['collideWith'](_0xb39537,'y')):_0xb39537['last']['y']+_0xb39537['size']['y']>_0x34efcf['last']['y']&&_0xb39537['last']['y']<_0x34efcf['last']['y']+_0x34efcf['size']['y']&&(_0xb39537['last']['x']<_0x34efcf['last']['x']?ig['Entity']['seperateOnXAxis'](_0xb39537,_0x34efcf,_0x1a8290):ig['Entity']['seperateOnXAxis'](_0x34efcf,_0xb39537,_0x1a8290),_0xb39537['collideWith'](_0x34efcf,'x'),_0x34efcf['collideWith'](_0xb39537,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x3a29cc,_0x313c4f,_0x382aaf){
var _0x2c90de=_0x3a29cc['pos']['x']+_0x3a29cc['size']['x']-_0x313c4f['pos']['x'];
_0x382aaf?(_0x382aaf['vel']['x']=-_0x382aaf['vel']['x']*_0x382aaf['bounciness']+(_0x3a29cc===_0x382aaf?_0x313c4f:_0x3a29cc)['vel']['x'],_0x313c4f=ig['game']['collisionMap']['trace'](_0x382aaf['pos']['x'],_0x382aaf['pos']['y'],_0x382aaf==_0x3a29cc?-_0x2c90de:_0x2c90de,0x0,_0x382aaf['size']['x'],_0x382aaf['size']['y']),_0x382aaf['pos']['x']=_0x313c4f['pos']['x']):(_0x382aaf=(_0x3a29cc['vel']['x']-_0x313c4f['vel']['x'])/0x2,_0x3a29cc['vel']['x']=-_0x382aaf,_0x313c4f['vel']['x']=_0x382aaf,_0x382aaf=ig['game']['collisionMap']['trace'](_0x3a29cc['pos']['x'],_0x3a29cc['pos']['y'],-_0x2c90de/0x2,0x0,_0x3a29cc['size']['x'],_0x3a29cc['size']['y']),_0x3a29cc['pos']['x']=Math['floor'](_0x382aaf['pos']['x']),_0x3a29cc=ig['game']['collisionMap']['trace'](_0x313c4f['pos']['x'],_0x313c4f['pos']['y'],_0x2c90de/0x2,0x0,_0x313c4f['size']['x'],_0x313c4f['size']['y']),_0x313c4f['pos']['x']=Math['ceil'](_0x3a29cc['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x19d9fa,_0x5768e2,_0x3a101a){
var _0x3b942f=_0x19d9fa['pos']['y']+_0x19d9fa['size']['y']-_0x5768e2['pos']['y'];
if(_0x3a101a){
_0x5768e2=_0x19d9fa===_0x3a101a?_0x5768e2:_0x19d9fa,_0x3a101a['vel']['y']=-_0x3a101a['vel']['y']*_0x3a101a['bounciness']+_0x5768e2['vel']['y'];
var _0x3dc538=0x0;
_0x3a101a==_0x19d9fa&&Math['abs'](_0x3a101a['vel']['y']-_0x5768e2['vel']['y'])<_0x3a101a['minBounceVelocity']&&(_0x3a101a['standing']=!0x0,_0x3dc538=_0x5768e2['vel']['x']*ig['system']['tick']),_0x19d9fa=ig['game']['collisionMap']['trace'](_0x3a101a['pos']['x'],_0x3a101a['pos']['y'],_0x3dc538,_0x3a101a==_0x19d9fa?-_0x3b942f:_0x3b942f,_0x3a101a['size']['x'],_0x3a101a['size']['y']),_0x3a101a['pos']['y']=_0x19d9fa['pos']['y'],_0x3a101a['pos']['x']=_0x19d9fa['pos']['x'];

}else ig['game']['gravity']&&(_0x5768e2['standing']||0x0<_0x19d9fa['vel']['y'])?(_0x3a101a=ig['game']['collisionMap']['trace'](_0x19d9fa['pos']['x'],_0x19d9fa['pos']['y'],0x0,-(_0x19d9fa['pos']['y']+_0x19d9fa['size']['y']-_0x5768e2['pos']['y']),_0x19d9fa['size']['x'],_0x19d9fa['size']['y']),_0x19d9fa['pos']['y']=_0x3a101a['pos']['y'],0x0<_0x19d9fa['bounciness']&&_0x19d9fa['vel']['y']>_0x19d9fa['minBounceVelocity']?_0x19d9fa['vel']['y']*=-_0x19d9fa['bounciness']:(_0x19d9fa['standing']=!0x0,_0x19d9fa['vel']['y']=0x0)):(_0x3a101a=(_0x19d9fa['vel']['y']-_0x5768e2['vel']['y'])/0x2,_0x19d9fa['vel']['y']=-_0x3a101a,_0x5768e2['vel']['y']=_0x3a101a,_0x3dc538=_0x5768e2['vel']['x']*ig['system']['tick'],_0x3a101a=ig['game']['collisionMap']['trace'](_0x19d9fa['pos']['x'],_0x19d9fa['pos']['y'],_0x3dc538,-_0x3b942f/0x2,_0x19d9fa['size']['x'],_0x19d9fa['size']['y']),_0x19d9fa['pos']['y']=_0x3a101a['pos']['y'],_0x19d9fa=ig['game']['collisionMap']['trace'](_0x5768e2['pos']['x'],_0x5768e2['pos']['y'],0x0,_0x3b942f/0x2,_0x5768e2['size']['x'],_0x5768e2['size']['y']),_0x5768e2['pos']['y']=_0x19d9fa['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x5d670d,_0x460103){
this['tilesize']=_0x5d670d,this['data']=_0x460103,this['height']=_0x460103['length'],this['width']=_0x460103[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x1d523e,_0x44f0fa){
var _0x1d6a04=Math['floor'](_0x1d523e/this['tilesize']),_0x26f1c9=Math['floor'](_0x44f0fa/this['tilesize']);
return 0x0<=_0x1d6a04&&_0x1d6a04<this['width']&&0x0<=_0x26f1c9&&_0x26f1c9<this['height']?this['data'][_0x26f1c9][_0x1d6a04]:0x0;

},'setTile':function(_0x3e1baf,_0x271425,_0x13195a){
_0x3e1baf=Math['floor'](_0x3e1baf/this['tilesize']),_0x271425=Math['floor'](_0x271425/this['tilesize']),0x0<=_0x3e1baf&&_0x3e1baf<this['width']&&0x0<=_0x271425&&_0x271425<this['height']&&(this['data'][_0x271425][_0x3e1baf]=_0x13195a);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x3f1df9,_0xead56e,_0x414623){
this['parent'](_0x3f1df9,_0xead56e),this['tiledef']=_0x414623||ig['CollisionMap']['defaultTileDef'];
for(var _0x1c6d38 in this['tiledef'])_0x1c6d38|0x0>this['lastSlope']&&(this['lastSlope']=_0x1c6d38|0x0);

},'trace':function(_0x2504f7,_0x3274b2,_0x5085f0,_0x3ce44f,_0x4692b7,_0xd5760c){
var _0x2fdf2f={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x2504f7,'y':_0x3274b2
},'tile':{
'x':0x0,'y':0x0
}
},_0xd1dc3d=Math['ceil'](Math['max'](Math['abs'](_0x5085f0),Math['abs'](_0x3ce44f))/this['tilesize']);
if(0x1<_0xd1dc3d){
for(var _0x9b9223=_0x5085f0/_0xd1dc3d,_0x5ac372=_0x3ce44f/_0xd1dc3d,_0x552186=0x0;
_0x552186<_0xd1dc3d&&(_0x9b9223||_0x5ac372)&&!(this['_traceStep'](_0x2fdf2f,_0x2504f7,_0x3274b2,_0x9b9223,_0x5ac372,_0x4692b7,_0xd5760c,_0x5085f0,_0x3ce44f,_0x552186),_0x2504f7=_0x2fdf2f['pos']['x'],_0x3274b2=_0x2fdf2f['pos']['y'],_0x2fdf2f['collision']['x']&&(_0x5085f0=_0x9b9223=0x0),_0x2fdf2f['collision']['y']&&(_0x3ce44f=_0x5ac372=0x0),_0x2fdf2f['collision']['slope']);
_0x552186++);

}else this['_traceStep'](_0x2fdf2f,_0x2504f7,_0x3274b2,_0x5085f0,_0x3ce44f,_0x4692b7,_0xd5760c,_0x5085f0,_0x3ce44f,0x0);
return _0x2fdf2f;

},'_traceStep':function(_0x54795a,_0x4a56aa,_0xe7226e,_0x14abdc,_0x415658,_0x252352,_0x19abc4,_0x3efc45,_0x46652f,_0x3c29d0){
_0x54795a['pos']['x']+=_0x14abdc,_0x54795a['pos']['y']+=_0x415658;
var _0x536bd1=0x0;
if(_0x14abdc){
var _0x500295=0x0<_0x14abdc?_0x252352:0x0,_0x4b2865=0x0>_0x14abdc?this['tilesize']:0x0,_0x536bd1=Math['max'](Math['floor'](_0xe7226e/this['tilesize']),0x0),_0x4509bc=Math['min'](Math['ceil']((_0xe7226e+_0x19abc4)/this['tilesize']),this['height']);
_0x14abdc=Math['floor']((_0x54795a['pos']['x']+_0x500295)/this['tilesize']);
var _0x2b3d30=Math['floor']((_0x4a56aa+_0x500295)/this['tilesize']);
if(0x0<_0x3c29d0||_0x14abdc==_0x2b3d30||0x0>_0x2b3d30||_0x2b3d30>=this['width'])_0x2b3d30=-0x1;
if(0x0<=_0x14abdc&&_0x14abdc<this['width']){
for(var _0x504e37=_0x536bd1;
_0x504e37<_0x4509bc&&!(-0x1!=_0x2b3d30&&(_0x536bd1=this['data'][_0x504e37][_0x2b3d30],0x1<_0x536bd1&&_0x536bd1<=this['lastSlope']&&this['_checkTileDef'](_0x54795a,_0x536bd1,_0x4a56aa,_0xe7226e,_0x3efc45,_0x46652f,_0x252352,_0x19abc4,_0x2b3d30,_0x504e37)));
_0x504e37++)if(_0x536bd1=this['data'][_0x504e37][_0x14abdc],0x1==_0x536bd1||_0x536bd1>this['lastSlope']||0x1<_0x536bd1&&this['_checkTileDef'](_0x54795a,_0x536bd1,_0x4a56aa,_0xe7226e,_0x3efc45,_0x46652f,_0x252352,_0x19abc4,_0x14abdc,_0x504e37)){
if(0x1<_0x536bd1&&_0x536bd1<=this['lastSlope']&&_0x54795a['collision']['slope'])break;
_0x54795a['collision']['x']=!0x0,_0x54795a['tile']['x']=_0x536bd1,_0x4a56aa=_0x54795a['pos']['x']=_0x14abdc*this['tilesize']-_0x500295+_0x4b2865,_0x3efc45=0x0;
break;

}
}
}if(_0x415658){
_0x500295=0x0<_0x415658?_0x19abc4:0x0,_0x415658=0x0>_0x415658?this['tilesize']:0x0,_0x536bd1=Math['max'](Math['floor'](_0x54795a['pos']['x']/this['tilesize']),0x0),_0x4b2865=Math['min'](Math['ceil']((_0x54795a['pos']['x']+_0x252352)/this['tilesize']),this['width']),_0x504e37=Math['floor']((_0x54795a['pos']['y']+_0x500295)/this['tilesize']),_0x4509bc=Math['floor']((_0xe7226e+_0x500295)/this['tilesize']);
if(0x0<_0x3c29d0||_0x504e37==_0x4509bc||0x0>_0x4509bc||_0x4509bc>=this['height'])_0x4509bc=-0x1;
if(0x0<=_0x504e37&&_0x504e37<this['height']){
for(_0x14abdc=_0x536bd1;
_0x14abdc<_0x4b2865&&!(-0x1!=_0x4509bc&&(_0x536bd1=this['data'][_0x4509bc][_0x14abdc],0x1<_0x536bd1&&_0x536bd1<=this['lastSlope']&&this['_checkTileDef'](_0x54795a,_0x536bd1,_0x4a56aa,_0xe7226e,_0x3efc45,_0x46652f,_0x252352,_0x19abc4,_0x14abdc,_0x4509bc)));
_0x14abdc++)if(_0x536bd1=this['data'][_0x504e37][_0x14abdc],0x1==_0x536bd1||_0x536bd1>this['lastSlope']||0x1<_0x536bd1&&this['_checkTileDef'](_0x54795a,_0x536bd1,_0x4a56aa,_0xe7226e,_0x3efc45,_0x46652f,_0x252352,_0x19abc4,_0x14abdc,_0x504e37)){
if(0x1<_0x536bd1&&_0x536bd1<=this['lastSlope']&&_0x54795a['collision']['slope'])break;
_0x54795a['collision']['y']=!0x0,_0x54795a['tile']['y']=_0x536bd1,_0x54795a['pos']['y']=_0x504e37*this['tilesize']-_0x500295+_0x415658;
break;

}
}
}
},'_checkTileDef':function(_0x5ba0dd,_0x32dcf5,_0x56423a,_0x5196c4,_0x1e800b,_0x47c27b,_0x1c5cbc,_0x35f9bc,_0x4f9de6,_0x15f8d9){
var _0x291f99=this['tiledef'][_0x32dcf5];
if(!_0x291f99)return!0x1;
_0x32dcf5=(_0x291f99[0x2]-_0x291f99[0x0])*this['tilesize'];
var _0x3f0127=(_0x291f99[0x3]-_0x291f99[0x1])*this['tilesize'],_0x19d2f1=_0x291f99[0x4];
_0x1c5cbc=_0x56423a+_0x1e800b+(0x0>_0x3f0127?_0x1c5cbc:0x0)-(_0x4f9de6+_0x291f99[0x0])*this['tilesize'],_0x35f9bc=_0x5196c4+_0x47c27b+(0x0<_0x32dcf5?_0x35f9bc:0x0)-(_0x15f8d9+_0x291f99[0x1])*this['tilesize'];
if(0x0<_0x32dcf5*_0x35f9bc-_0x3f0127*_0x1c5cbc){
if(0x0>_0x1e800b*-_0x3f0127+_0x47c27b*_0x32dcf5)return _0x19d2f1;
_0x4f9de6=Math['sqrt'](_0x32dcf5*_0x32dcf5+_0x3f0127*_0x3f0127),_0x15f8d9=_0x3f0127/_0x4f9de6,_0x4f9de6=-_0x32dcf5/_0x4f9de6;
var _0x3622c8=_0x1c5cbc*_0x15f8d9+_0x35f9bc*_0x4f9de6,_0x291f99=_0x15f8d9*_0x3622c8,_0x3622c8=_0x4f9de6*_0x3622c8;
if(_0x291f99*_0x291f99+_0x3622c8*_0x3622c8>=_0x1e800b*_0x1e800b+_0x47c27b*_0x47c27b)return _0x19d2f1||0.5>_0x32dcf5*(_0x35f9bc-_0x47c27b)-_0x3f0127*(_0x1c5cbc-_0x1e800b);
return _0x5ba0dd['pos']['x']=_0x56423a+_0x1e800b-_0x291f99,_0x5ba0dd['pos']['y']=_0x5196c4+_0x47c27b-_0x3622c8,_0x5ba0dd['collision']['slope']={
'x':_0x32dcf5,'y':_0x3f0127,'nx':_0x15f8d9,'ny':_0x4f9de6
},!0x0;

}return!0x1;

}
});
var _0x3bb90f=0x1/0x3,_0x45c8ae=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x45c8ae,!0x0],0x6:[0x0,_0x45c8ae,0x1,_0x3bb90f,!0x0],0x7:[0x0,_0x3bb90f,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x45c8ae,0x1,0x1,0x0,!0x0],0x2b:[_0x3bb90f,0x1,_0x45c8ae,0x0,!0x0],0x36:[0x0,0x1,_0x3bb90f,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x3bb90f,!0x0],0x1c:[0x0,_0x3bb90f,0x1,_0x45c8ae,!0x0],0x1d:[0x0,_0x45c8ae,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x3bb90f,0x1,!0x0],0x2c:[_0x3bb90f,0x0,_0x45c8ae,0x1,!0x0],0x37:[_0x45c8ae,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x3bb90f,0x0,0x0,!0x0],0x11:[0x1,_0x45c8ae,0x0,_0x3bb90f,!0x0],0x12:[0x1,0x1,0x0,_0x45c8ae,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x3bb90f,0x1,0x0,0x0,!0x0],0x29:[_0x45c8ae,0x1,_0x3bb90f,0x0,!0x0],0x34:[0x1,0x1,_0x45c8ae,0x0,!0x0],0x26:[0x1,_0x45c8ae,0x0,0x1,!0x0],0x27:[0x1,_0x3bb90f,0x0,_0x45c8ae,!0x0],0x28:[0x1,0x0,0x0,_0x3bb90f,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x45c8ae,0x1,!0x0],0x2a:[_0x45c8ae,0x0,_0x3bb90f,0x1,!0x0],0x35:[_0x3bb90f,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x3dc544,_0x5d10a1,_0x1b1445,_0x187c0e){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x3dc544+_0x1b1445,'y':_0x5d10a1+_0x187c0e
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

},'init':function(_0x199f64,_0x5deeb6,_0x50ae1e){
this['parent'](_0x199f64,_0x5deeb6),this['setTileset'](_0x50ae1e);

},'setTileset':function(_0x583ecf){
this['tilesetName']=_0x583ecf instanceof ig['Image']?_0x583ecf['path']:_0x583ecf,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x1b8a59,_0x470c43){
this['scroll']['x']=_0x1b8a59/this['distance'],this['scroll']['y']=_0x470c43/this['distance'];

},'preRenderMapToChunks':function(){
var _0x4715c3=this['width']*this['tilesize']*ig['system']['scale'],_0x145252=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x4715c3,_0x145252),this['chunkSize']);
var _0xf875a1=Math['ceil'](_0x4715c3/this['chunkSize']),_0x5da24b=Math['ceil'](_0x145252/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x5286af=0x0;
_0x5286af<_0x5da24b;
_0x5286af++){
this['preRenderedChunks'][_0x5286af]=[];
for(var _0xa677ca=0x0;
_0xa677ca<_0xf875a1;
_0xa677ca++)this['preRenderedChunks'][_0x5286af][_0xa677ca]=this['preRenderChunk'](_0xa677ca,_0x5286af,_0xa677ca==_0xf875a1-0x1?_0x4715c3-_0xa677ca*this['chunkSize']:this['chunkSize'],_0x5286af==_0x5da24b-0x1?_0x145252-_0x5286af*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x584003,_0x4c1180,_0x56cf26,_0x5f1a94){
var _0x566048=_0x56cf26/this['tilesize']/ ig['system']['scale']+0x1,_0x21ca8c=_0x5f1a94/this['tilesize']/ ig['system']['scale']+0x1,_0x4d81c3=_0x584003*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x3f67be=_0x4c1180*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x584003=Math['floor'](_0x584003*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0x4c1180=Math['floor'](_0x4c1180*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x5d26e9=ig['$new']('canvas');
_0x5d26e9['width']=_0x56cf26,_0x5d26e9['height']=_0x5f1a94,_0x5d26e9['retinaResolutionEnabled']=!0x1,_0x5f1a94=_0x5d26e9['getContext']('2d'),ig['System']['scaleMode'](_0x5d26e9,_0x5f1a94),_0x56cf26=ig['system']['context'],ig['system']['context']=_0x5f1a94;
for(_0x5f1a94=0x0;
_0x5f1a94<_0x566048;
_0x5f1a94++)for(var _0x1450b3=0x0;
_0x1450b3<_0x21ca8c;
_0x1450b3++)if(_0x5f1a94+_0x584003<this['width']&&_0x1450b3+_0x4c1180<this['height']){
var _0x31e204=this['data'][_0x1450b3+_0x4c1180][_0x5f1a94+_0x584003];
_0x31e204&&this['tiles']['drawTile'](_0x5f1a94*this['tilesize']-_0x4d81c3,_0x1450b3*this['tilesize']-_0x3f67be,_0x31e204-0x1,this['tilesize']);

}return ig['system']['context']=_0x56cf26,_0x5d26e9;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x14216e=ig['system']['getDrawPos'](this['scroll']['x']),_0xf733b5=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x5759a0=this['width']*this['tilesize']*ig['system']['scale'],_0x14216e=(_0x14216e%_0x5759a0+_0x5759a0)%_0x5759a0,_0x5759a0=this['height']*this['tilesize']*ig['system']['scale'],_0xf733b5=(_0xf733b5%_0x5759a0+_0x5759a0)%_0x5759a0;
var _0x5759a0=Math['max'](Math['floor'](_0x14216e/this['chunkSize']),0x0),_0x134761=Math['max'](Math['floor'](_0xf733b5/this['chunkSize']),0x0),_0x5d6ff3=Math['ceil']((_0x14216e+ig['system']['realWidth'])/this['chunkSize']),_0x1b4bc4=Math['ceil']((_0xf733b5+ig['system']['realHeight'])/this['chunkSize']),_0x3df9c5=this['preRenderedChunks'][0x0]['length'],_0x1babbe=this['preRenderedChunks']['length'];
this['repeat']||(_0x5d6ff3=Math['min'](_0x5d6ff3,_0x3df9c5),_0x1b4bc4=Math['min'](_0x1b4bc4,_0x1babbe));
for(var _0x251bec=0x0;
_0x134761<_0x1b4bc4;
_0x134761++){
for(var _0x4110c9=0x0,_0x3e457d=_0x5759a0;
_0x3e457d<_0x5d6ff3;
_0x3e457d++){
var _0x3a98e6=this['preRenderedChunks'][_0x134761%_0x1babbe][_0x3e457d%_0x3df9c5],_0x4d1bf6=-_0x14216e+_0x3e457d*this['chunkSize']-_0x4110c9,_0x3c7711=-_0xf733b5+_0x134761*this['chunkSize']-_0x251bec;
ig['system']['context']['drawImage'](_0x3a98e6,_0x4d1bf6,_0x3c7711),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x4d1bf6,_0x3c7711,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x3a98e6['width']<this['chunkSize']&&_0x4d1bf6+_0x3a98e6['width']<ig['system']['realWidth']&&(_0x4110c9+=this['chunkSize']-_0x3a98e6['width'],_0x5d6ff3++);

}this['repeat']&&_0x3a98e6['height']<this['chunkSize']&&_0x3c7711+_0x3a98e6['height']<ig['system']['realHeight']&&(_0x251bec+=this['chunkSize']-_0x3a98e6['height'],_0x1b4bc4++);

}
},'drawTiled':function(){
for(var _0x2cfb6b=0x0,_0x49cb29=null,_0xedd5c0=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x7036ff=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x5ec0f9=this['scroll']['x']%this['tilesize'],_0x4b3b24=this['scroll']['y']%this['tilesize'],_0x25d0fe=-_0x5ec0f9-this['tilesize'],_0x5ec0f9=ig['system']['width']+this['tilesize']-_0x5ec0f9,_0x17b028=ig['system']['height']+this['tilesize']-_0x4b3b24,_0x39d4f4=-0x1,_0x4b3b24=-_0x4b3b24-this['tilesize'];
_0x4b3b24<_0x17b028;
_0x39d4f4++,_0x4b3b24+=this['tilesize']){
var _0x262bf5=_0x39d4f4+_0x7036ff;
if(_0x262bf5>=this['height']||0x0>_0x262bf5){
if(!this['repeat'])continue;
_0x262bf5=(_0x262bf5%this['height']+this['height'])%this['height'];

}for(var _0xae412b=-0x1,_0xc879ef=_0x25d0fe;
_0xc879ef<_0x5ec0f9;
_0xae412b++,_0xc879ef+=this['tilesize']){
_0x2cfb6b=_0xae412b+_0xedd5c0;
if(_0x2cfb6b>=this['width']||0x0>_0x2cfb6b){
if(!this['repeat'])continue;
_0x2cfb6b=(_0x2cfb6b%this['width']+this['width'])%this['width'];

}if(_0x2cfb6b=this['data'][_0x262bf5][_0x2cfb6b])(_0x49cb29=this['anims'][_0x2cfb6b-0x1])?_0x49cb29['draw'](_0xc879ef,_0x4b3b24):this['tiles']['drawTile'](_0xc879ef,_0x4b3b24,_0x2cfb6b-0x1,this['tilesize']);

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

},'loadLevel':function(_0x4a8bdc){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0xb62459=0x0;
_0xb62459<_0x4a8bdc['entities']['length'];
_0xb62459++){
var _0x2fea86=_0x4a8bdc['entities'][_0xb62459];
this['spawnEntity'](_0x2fea86['type'],_0x2fea86['x'],_0x2fea86['y'],_0x2fea86['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0xb62459=0x0;
_0xb62459<_0x4a8bdc['layer']['length'];
_0xb62459++)if(_0x2fea86=_0x4a8bdc['layer'][_0xb62459],'collision'==_0x2fea86['name'])this['collisionMap']=new ig['CollisionMap'](_0x2fea86['tilesize'],_0x2fea86['data']);
else{
var _0x165702=new ig['BackgroundMap'](_0x2fea86['tilesize'],_0x2fea86['data'],_0x2fea86['tilesetName']);
_0x165702['anims']=this['backgroundAnims'][_0x2fea86['tilesetName']]||{

},_0x165702['repeat']=_0x2fea86['repeat'],_0x165702['distance']=_0x2fea86['distance'],_0x165702['foreground']=!!_0x2fea86['foreground'],_0x165702['preRender']=!!_0x2fea86['preRender'],_0x165702['name']=_0x2fea86['name'],this['backgroundMaps']['push'](_0x165702);

}for(_0xb62459=0x0;
_0xb62459<this['entities']['length'];
_0xb62459++)this['entities'][_0xb62459]['ready']();

},'loadLevelDeferred':function(_0x53b9da){
this['_levelToLoad']=_0x53b9da;

},'getMapByName':function(_0x334459){
if('collision'==_0x334459)return this['collisionMap'];
for(var _0x2e4b5d=0x0;
_0x2e4b5d<this['backgroundMaps']['length'];
_0x2e4b5d++)if(this['backgroundMaps'][_0x2e4b5d]['name']==_0x334459)return this['backgroundMaps'][_0x2e4b5d];
return null;

},'getEntityByName':function(_0x1b0a31){
return this['namedEntities'][_0x1b0a31];

},'getEntitiesByType':function(_0x249427){
_0x249427='string'===typeof _0x249427?ig['global'][_0x249427]:_0x249427;
for(var _0x1def9f=[],_0x3c8f83=0x0;
_0x3c8f83<this['entities']['length'];
_0x3c8f83++){
var _0x38c095=this['entities'][_0x3c8f83];
_0x38c095 instanceof _0x249427&&!_0x38c095['_killed']&&_0x1def9f['push'](_0x38c095);

}return _0x1def9f;

},'spawnEntity':function(_0x269409,_0x3f7877,_0x5c45fd,_0x33b11c){
var _0x58d229='string'===typeof _0x269409?ig['global'][_0x269409]:_0x269409;
if(!_0x58d229)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x269409;
return _0x269409=new _0x58d229(_0x3f7877,_0x5c45fd,_0x33b11c||{

}),this['entities']['push'](_0x269409),_0x269409['name']&&(this['namedEntities'][_0x269409['name']]=_0x269409),_0x269409;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x571d43){
_0x571d43['name']&&delete this['namedEntities'][_0x571d43['name']],_0x571d43['_killed']=!0x0,_0x571d43['type']=ig['Entity']['TYPE']['NONE'],_0x571d43['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x571d43['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x571d43);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x5a529c=0x0;
_0x5a529c<this['_deferredKill']['length'];
_0x5a529c++)this['_deferredKill'][_0x5a529c]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x5a529c]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x38f422 in this['backgroundAnims']){
var _0x5a529c=this['backgroundAnims'][_0x38f422],_0x288f5a;
for(_0x288f5a in _0x5a529c)_0x5a529c[_0x288f5a]['update']();

}
},'updateEntities':function(){
for(var _0xcf2b8f=0x0;
_0xcf2b8f<this['entities']['length'];
_0xcf2b8f++){
var _0x4c9908=this['entities'][_0xcf2b8f];
_0x4c9908['_killed']||_0x4c9908['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x4659c7;
for(_0x4659c7=0x0;
_0x4659c7<this['backgroundMaps']['length'];
_0x4659c7++){
var _0x5cb242=this['backgroundMaps'][_0x4659c7];
if(_0x5cb242['foreground'])break;
_0x5cb242['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x5cb242['draw']();

}this['drawEntities']();
for(_0x4659c7;
_0x4659c7<this['backgroundMaps']['length'];
_0x4659c7++)_0x5cb242=this['backgroundMaps'][_0x4659c7],_0x5cb242['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x5cb242['draw']();

},'drawEntities':function(){
for(var _0x22a5a8=0x0;
_0x22a5a8<this['entities']['length'];
_0x22a5a8++)this['entities'][_0x22a5a8]['draw']();

},'checkEntities':function(){
for(var _0x2e3164={

},_0x377051=0x0;
_0x377051<this['entities']['length'];
_0x377051++){
var _0x218a5d=this['entities'][_0x377051];
if(!(_0x218a5d['type']==ig['Entity']['TYPE']['NONE']&&_0x218a5d['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x218a5d['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x35d08d={

},_0x1e8abe=Math['floor'](_0x218a5d['pos']['y']/this['cellSize']),_0x2497c6=Math['floor']((_0x218a5d['pos']['x']+_0x218a5d['size']['x'])/this['cellSize'])+0x1,_0x214d09=Math['floor']((_0x218a5d['pos']['y']+_0x218a5d['size']['y'])/this['cellSize'])+0x1,_0x3bbb68=Math['floor'](_0x218a5d['pos']['x']/this['cellSize']);
_0x3bbb68<_0x2497c6;
_0x3bbb68++)for(var _0x318266=_0x1e8abe;
_0x318266<_0x214d09;
_0x318266++)if(_0x2e3164[_0x3bbb68]){
if(_0x2e3164[_0x3bbb68][_0x318266]){
for(var _0x30b3b1=_0x2e3164[_0x3bbb68][_0x318266],_0xb18d99=0x0;
_0xb18d99<_0x30b3b1['length'];
_0xb18d99++)_0x218a5d['touches'](_0x30b3b1[_0xb18d99])&&!_0x35d08d[_0x30b3b1[_0xb18d99]['id']]&&(_0x35d08d[_0x30b3b1[_0xb18d99]['id']]=!0x0,ig['Entity']['checkPair'](_0x218a5d,_0x30b3b1[_0xb18d99]));
_0x30b3b1['push'](_0x218a5d);

}else _0x2e3164[_0x3bbb68][_0x318266]=[_0x218a5d];

}else _0x2e3164[_0x3bbb68]={

},_0x2e3164[_0x3bbb68][_0x318266]=[_0x218a5d];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x2469bc,_0x5b58d0){
return _0x2469bc['zIndex']-_0x5b58d0['zIndex'];

},'POS_X':function(_0x3de163,_0x479f13){
return _0x3de163['pos']['x']+_0x3de163['size']['x']-(_0x479f13['pos']['x']+_0x479f13['size']['x']);

},'POS_Y':function(_0x4d38d5,_0x175c69){
return _0x4d38d5['pos']['y']+_0x4d38d5['size']['y']-(_0x175c69['pos']['y']+_0x175c69['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x11b84c,_0x5bc08d){
_0x5bc08d['imageSmoothingEnabled']=_0x5bc08d['msImageSmoothingEnabled']=_0x5bc08d['mozImageSmoothingEnabled']=_0x5bc08d['oImageSmoothingEnabled']=!0x1,_0x11b84c['style']['imageRendering']='-moz-crisp-edges',_0x11b84c['style']['imageRendering']='-o-crisp-edges',_0x11b84c['style']['imageRendering']='-webkit-optimize-contrast',_0x11b84c['style']['imageRendering']='crisp-edges',_0x11b84c['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x198d88,_0x12359b){
_0x12359b['imageSmoothingEnabled']=_0x12359b['msImageSmoothingEnabled']=_0x12359b['mozImageSmoothingEnabled']=_0x12359b['oImageSmoothingEnabled']=!0x0,_0x198d88['style']['imageRendering']='',_0x198d88['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x4ea4da=!0x1;
try{
_0x4ea4da=window['self']!==window['top'],!0x1===_0x4ea4da&&(_0x4ea4da=0x0<window['frames']['length']);

}catch(_0x19cb05){
_0x4ea4da=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x312cde){
var _0x5df8dd=_0x312cde['target']['tagName'];
if(!('INPUT'==_0x5df8dd||'TEXTAREA'==_0x5df8dd)){
if(_0x5df8dd='keydown'==_0x312cde['type']?_0x312cde['keyCode']:0x2==_0x312cde['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x4ea4da&&0x0>_0x5df8dd&&window['focus'](),('touchstart'==_0x312cde['type']||'mousedown'==_0x312cde['type'])&&this['mousemove'](_0x312cde),_0x5df8dd=this['bindings'][_0x5df8dd])this['actions'][_0x5df8dd]=!0x0,this['locks'][_0x5df8dd]||(this['presses'][_0x5df8dd]=!0x0,this['locks'][_0x5df8dd]=!0x0),_0x312cde['stopPropagation'](),_0x312cde['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x2ba028){
var _0x29f265=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x18a5fb={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x18a5fb=ig['system']['canvas']['getBoundingClientRect']()),_0x2ba028=_0x2ba028['touches']?_0x2ba028['touches'][0x0]:_0x2ba028,this['mouse']['x']=(_0x2ba028['clientX']-_0x18a5fb['left'])/_0x29f265,this['mouse']['y']=(_0x2ba028['clientY']-_0x18a5fb['top'])/_0x29f265;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x565530){

}
},'keyup':function(_0xbebd72){
var _0x4d7ba2=_0xbebd72['target']['tagName'];
if(!('INPUT'==_0x4d7ba2||'TEXTAREA'==_0x4d7ba2)){
if(_0x4d7ba2=this['bindings']['keyup'==_0xbebd72['type']?_0xbebd72['keyCode']:0x2==_0xbebd72['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x4d7ba2]=!0x0,_0xbebd72['stopPropagation'](),_0xbebd72['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x34b998){

}
}
}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['defines'](function(){
ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['mobile'];

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'porkys','source':'media/fonts/porkys'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x19203f=document['createElement']('style');
_0x19203f['type']='text/css';
for(var _0x124559='',_0x21ac43=0x0;
_0x21ac43<this['fonts']['length'];
_0x21ac43++)var _0x49ca77=this['fonts'][_0x21ac43],_0x124559=_0x124559+('@font-face\x20{
font-family:\x20\x27'+_0x49ca77['name']+'\x27;
src:\x20url(\x27'+_0x49ca77['source']+'.eot\x27);
src:\x20url(\x27'+_0x49ca77['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x49ca77['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x49ca77['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x49ca77['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x49ca77['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x19203f['appendChild'](document['createTextNode'](_0x124559)),document['head']['appendChild'](_0x19203f);

}
},'isValid':function(){
for(var _0x1268fc=0x0;
_0x1268fc<this['fonts']['length'];
_0x1268fc++)if(!this['_isValidName'](this['fonts'][_0x1268fc]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x2e75dd){
return-0x1==_0x2e75dd['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x367393,_0x5c2eb1){
this['onload']=_0x367393,this['onerror']=_0x5c2eb1;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x503f21=[],_0x21cce9=0x0;
_0x21cce9<this['fontInfo']['fonts']['length'];
_0x21cce9++){
var _0x2aa0ea=new FontFaceObserver(this['fontInfo']['fonts'][_0x21cce9]['name']);
_0x503f21['push'](_0x2aa0ea['load']());

}Promise['all'](_0x503f21)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x5a8f0c,_0x60d16c,_0x11a2c3,_0x220b3d){
if(this['JQUERYAVAILABLE'])_0x5a8f0c['on'](_0x60d16c,_0x11a2c3);
else _0x5a8f0c['addEventListener'](_0x60d16c,_0x11a2c3,_0x220b3d);

},'create':function(_0x530197){
return this['JQUERYAVAILABLE']?$('<'+_0x530197+'>'):ig['$new'](_0x530197);

},'getElementByClass':function(_0x8a346f){
return this['JQUERYAVAILABLE']?$('.'+_0x8a346f):document['getElementsByClassName'](_0x8a346f);

},'getElementById':function(_0x31b416){
return this['JQUERYAVAILABLE']?0x0<$(_0x31b416)['length']?$(_0x31b416):null:ig['$'](_0x31b416);

},'appendChild':function(_0x1db345,_0x39327a){
this['JQUERYAVAILABLE']?_0x1db345['append'](_0x39327a):_0x1db345['appendChild'](_0x39327a);

},'appendToBody':function(_0x5033dc){
this['JQUERYAVAILABLE']?$('body')['append'](_0x5033dc):document['body']['appendChild'](_0x5033dc);

},'resize':function(_0x57e99f,_0x1db9f9,_0xc67da5){
if(this['JQUERYAVAILABLE'])_0x57e99f['width'](_0x1db9f9['toFixed'](0x2)),_0x57e99f['height'](_0xc67da5['toFixed'](0x2));
else{
var _0x363179=_0x57e99f['style']['visibility'];
_0x1db9f9='width:'+_0x1db9f9['toFixed'](0x2)+'px;
\x20height:'+_0xc67da5['toFixed'](0x2)+'px;
',this['attr'](_0x57e99f,'style',_0x1db9f9),_0x57e99f['style']['visibility']=_0x363179;

}
},'resizeOffsetLeft':function(_0x58ec35,_0x269172,_0x3a125c,_0x1b8fd6){
if(this['JQUERYAVAILABLE'])_0x58ec35['width'](_0x269172['toFixed'](0x2)),_0x58ec35['height'](_0x3a125c['toFixed'](0x2)),_0x58ec35['css']('left',_0x1b8fd6);
else{
var _0x24250e=_0x58ec35['style']['visibility'];
_0x269172='width:'+_0x269172['toFixed'](0x2)+'px;
\x20height:'+_0x3a125c['toFixed'](0x2)+'px;
\x20left:\x20'+_0x1b8fd6['toFixed'](0x2)+'px;
',this['attr'](_0x58ec35,'style',_0x269172),_0x58ec35['style']['visibility']=_0x24250e;

}
},'resizeOffset':function(_0x25173d,_0x449290,_0x4f011d,_0x342929,_0x59bf8f){
if(this['JQUERYAVAILABLE'])_0x25173d['width'](_0x449290['toFixed'](0x2)),_0x25173d['height'](_0x4f011d['toFixed'](0x2)),_0x25173d['css']('left',_0x342929),_0x25173d['css']('top',_0x59bf8f);
else{
var _0x1cfda3=_0x25173d['style']['visibility'];
_0x449290='width:'+_0x449290['toFixed'](0x2)+'px;
\x20height:'+_0x4f011d['toFixed'](0x2)+'px;
\x20left:\x20'+_0x342929['toFixed'](0x2)+'px;
\x20top:\x20'+_0x59bf8f['toFixed'](0x2)+'px;
',this['attr'](_0x25173d,'style',_0x449290),_0x25173d['style']['visibility']=_0x1cfda3;

}
},'css':function(_0x339124,_0x1b466c){
if(this['JQUERYAVAILABLE'])_0x339124['css'](_0x1b466c);
else{
var _0xe664dd='',_0xad80e1;
for(_0xad80e1 in _0x1b466c)_0xe664dd+=_0xad80e1+':'+_0x1b466c[_0xad80e1]+';
';
this['attr'](_0x339124,'style',_0xe664dd);

}
},'getOffsets':function(_0x1d36ea){
return this['JQUERYAVAILABLE']?(_0x1d36ea=_0x1d36ea['offset'](),{
'left':_0x1d36ea['left'],'top':_0x1d36ea['top']
}):{
'left':_0x1d36ea['offsetLeft'],'top':_0x1d36ea['offsetTop']
};

},'attr':function(_0x185e03,_0x43c541,_0x2b096e){
if('undefined'===typeof _0x2b096e)return this['JQUERYAVAILABLE']?_0x185e03['attr'](_0x43c541):_0x185e03['getAttribute'](_0x43c541);
this['JQUERYAVAILABLE']?_0x185e03['attr'](_0x43c541,_0x2b096e):_0x185e03['setAttribute'](_0x43c541,_0x2b096e);

},'show':function(_0x562c96){
_0x562c96&&'undefined'!==typeof _0x562c96&&(this['JQUERYAVAILABLE']?(_0x562c96['show'](),_0x562c96['css']('visibility','visible')):_0x562c96&&(_0x562c96['style']?_0x562c96['style']['visibility']='visible':_0x562c96[0x0]&&(_0x562c96[0x0]['style']['visibility']='visible')));

},'hide':function(_0x2959e2){
_0x2959e2&&'undefined'!==typeof _0x2959e2&&(this['JQUERYAVAILABLE']?(_0x2959e2['hide'](),_0x2959e2['css']('visibility','hidden')):_0x2959e2&&(_0x2959e2['style']?_0x2959e2['style']['visibility']='hidden':_0x2959e2[0x0]&&(_0x2959e2[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x4d3b28){
for(var _0x37f0dc=window['location']['search']['substring'](0x1)['split']('&'),_0x196c6b=0x0;
_0x196c6b<_0x37f0dc['length'];
_0x196c6b++){
var _0x25b083=_0x37f0dc[_0x196c6b]['split']('=');
if(decodeURIComponent(_0x25b083[0x0])==_0x4d3b28)return decodeURIComponent(_0x25b083[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x101d83=this['getQueryVariable']('device');
if(_0x101d83)switch(_0x101d83){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x52593c=this['getQueryVariable']('force-rotate');
if(_0x52593c)switch(_0x52593c){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x37fe04,_0x514971){
this['x']=_0x37fe04||0x0,this['y']=_0x514971||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x4f50bc){
return typeof _0x4f50bc===this['valType']&&(this['y']=_0x4f50bc),this['y'];

},'col':function(_0x4f8ee5){
return typeof _0x4f8ee5===this['valType']&&(this['x']=_0x4f8ee5),this['x'];

},'add':function(_0x16eb34){
return _0x16eb34 instanceof Vector2?(this['x']+=_0x16eb34['x'],this['y']+=_0x16eb34['y']):(this['x']+=_0x16eb34,this['y']+=_0x16eb34),this;

},'sub':function(_0x433d7d){
return _0x433d7d instanceof Vector2?(this['x']-=_0x433d7d['x'],this['y']-=_0x433d7d['y']):(this['x']-=_0x433d7d,this['y']-=_0x433d7d),this;

},'mul':function(_0x5871b6){
return _0x5871b6 instanceof Vector2?(this['x']*=_0x5871b6['x'],this['y']*=_0x5871b6['y']):(this['x']*=_0x5871b6,this['y']*=_0x5871b6),this;

},'div':function(_0x2e2e65){
return _0x2e2e65 instanceof Vector2?(0x0!=_0x2e2e65['x']&&(this['x']/=_0x2e2e65['x']),0x0!=_0x2e2e65['y']&&(this['y']/=_0x2e2e65['y'])):0x0!=_0x2e2e65&&(this['x']/=_0x2e2e65,this['y']/=_0x2e2e65),this;

},'equals':function(_0x1740f4){
return this['x']==_0x1740f4['x']&&this['y']==_0x1740f4['y'];

},'dot':function(_0x38df7c){
return this['x']*_0x38df7c['x']+this['y']*_0x38df7c['y'];

},'cross':function(_0x3ec639){
return this['x']*_0x3ec639['y']-this['y']*_0x3ec639['x'];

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

},'angleTo':function(_0x3934a2){
return Math['acos'](this['dot'](_0x3934a2)/(this['length']()*_0x3934a2['length']()));

},'toArray':function(_0x7b3172){
return[this['x'],this['y']]['slice'](0x0,_0x7b3172||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0xd5adf9,_0xcd4a70){
return this['x']=_0xd5adf9,this['y']=_0xcd4a70,this;

},'unit':function(){
var _0x3d25fe=this['length']();
if(0x0<_0x3d25fe)return new Vector2(this['x']/_0x3d25fe,this['y']/_0x3d25fe);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x28ae45=this['x'];
return this['x']=-this['y'],this['y']=_0x28ae45,this;

},'turnLeft':function(){
var _0x441f64=this['x'];
return this['x']=this['y'],this['y']=-_0x441f64,this;

},'rotate':function(_0xc52e03){
var _0x25fb1e=this['clone']();
return this['x']=_0x25fb1e['x']*Math['cos'](_0xc52e03)-_0x25fb1e['y']*Math['sin'](_0xc52e03),this['y']=_0x25fb1e['x']*Math['sin'](_0xc52e03)+_0x25fb1e['y']*Math['cos'](_0xc52e03),this;

}
},Vector2['negative']=function(_0x30ddf6){
return new Vector2(-_0x30ddf6['x'],-_0x30ddf6['y']);

},Vector2['add']=function(_0x5c183f,_0x4c8aa7){
return _0x4c8aa7 instanceof Vector2?new Vector2(_0x5c183f['x']+_0x4c8aa7['x'],_0x5c183f['y']+_0x4c8aa7['y']):new Vector2(_0x5c183f['x']+v,_0x5c183f['y']+v);

},Vector2['subtract']=function(_0x3613e6,_0x4bb4a5){
return _0x4bb4a5 instanceof Vector2?new Vector2(_0x3613e6['x']-_0x4bb4a5['x'],_0x3613e6['y']-_0x4bb4a5['y']):new Vector2(_0x3613e6['x']-v,_0x3613e6['y']-v);

},Vector2['multiply']=function(_0x8ddfff,_0x27684d){
return _0x27684d instanceof Vector2?new Vector2(_0x8ddfff['x']*_0x27684d['x'],_0x8ddfff['y']*_0x27684d['y']):new Vector2(_0x8ddfff['x']*v,_0x8ddfff['y']*v);

},Vector2['divide']=function(_0x29d46d,_0x33a937){
return _0x33a937 instanceof Vector2?new Vector2(_0x29d46d['x']/_0x33a937['x'],_0x29d46d['y']/_0x33a937['y']):new Vector2(_0x29d46d['x']/v,_0x29d46d['y']/v);

},Vector2['equals']=function(_0x429863,_0xe37a6a){
return _0x429863['x']==_0xe37a6a['x']&&_0x429863['y']==_0xe37a6a['y'];

},Vector2['dot']=function(_0x38899b,_0x3aa3a2){
return _0x38899b['x']*_0x3aa3a2['x']+_0x38899b['y']*_0x3aa3a2['y'];

},Vector2['cross']=function(_0x1adcc8,_0x3b26ad){
return _0x1adcc8['x']*_0x3b26ad['y']-_0x1adcc8['y']*_0x3b26ad['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x438,0x780)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x438,0x780)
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
},'init':function(_0x493f52){
this['domHandler']=_0x493f52;
if('undefined'===typeof _0x493f52)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x44ffa8=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x44ffa8['x'],this['mobile']['actualSize']['y']/_0x44ffa8['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x252a4e=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x252a4e=_0x252a4e['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x44ffa8['x']*_0x252a4e,this['mobile']['actualSize']['y']=_0x44ffa8['y']*_0x252a4e,this['scaleRatioMultiplier']['x']=_0x252a4e,this['scaleRatioMultiplier']['y']=_0x252a4e;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x44ffa8=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x44ffa8['x'],this['desktop']['actualSize']['y']/_0x44ffa8['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x252a4e=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x252a4e=_0x252a4e['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x44ffa8['x']*_0x252a4e,this['desktop']['actualSize']['y']=_0x44ffa8['y']*_0x252a4e,this['scaleRatioMultiplier']['x']=_0x252a4e,this['scaleRatioMultiplier']['y']=_0x252a4e);

},'resizeLayers':function(){
for(var _0x11546c=0x0;
_0x11546c<this['coreDivsToResize']['length'];
_0x11546c++){
var _0x50ea0c=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x11546c]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x5e4e64=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x1ae209=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x5e4e64&&(_0x5e4e64=0x0),0x0>_0x1ae209&&(_0x1ae209=0x0),ig['domHandler']['resizeOffset'](_0x50ea0c,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x5e4e64,_0x1ae209);
var _0x61d2d2=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x50ea0c,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x61d2d2=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x5e4e64=Math['min'](_0x61d2d2['x'],_0x61d2d2['y']),_0x61d2d2=this['mobile']['actualResolution']['y']*_0x5e4e64,_0x52d3e6=this['mobile']['actualResolution']['x']*_0x5e4e64,_0x5e4e64=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x61d2d2/0x2),_0x1ae209=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x52d3e6/0x2);
0x0>_0x5e4e64&&(_0x5e4e64=0x0),0x0>_0x1ae209&&(_0x1ae209=0x0),ig['domHandler']['resizeOffset'](_0x50ea0c,Math['floor'](_0x61d2d2),Math['floor'](_0x52d3e6),_0x5e4e64,_0x1ae209);

}
}
}else ig['domHandler']['resize'](_0x50ea0c,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x50ea0c,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x5e4e64=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x1ae209=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x5e4e64&&(_0x5e4e64=0x0),0x0>_0x1ae209&&(_0x1ae209=0x0),ig['domHandler']['resizeOffset'](_0x50ea0c,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x5e4e64,_0x1ae209));

}for(var _0x610c07 in this['adsToResize'])_0x11546c=ig['domHandler']['getElementById']('#'+_0x610c07),_0x50ea0c=ig['domHandler']['getElementById']('#'+_0x610c07+'-Box'),_0x61d2d2=(window['innerWidth']-this['adsToResize'][_0x610c07]['box-width'])/0x2+'px',_0x5e4e64=(window['innerHeight']-this['adsToResize'][_0x610c07]['box-height'])/0x2+'px',_0x11546c&&ig['domHandler']['css'](_0x11546c,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x50ea0c&&ig['domHandler']['css'](_0x50ea0c,{
'left':_0x61d2d2,'top':_0x5e4e64
});
_0x11546c=ig['domHandler']['getElementById']('#canvas'),_0x50ea0c=ig['domHandler']['getOffsets'](_0x11546c),_0x11546c=_0x50ea0c['left'],_0x50ea0c=_0x50ea0c['top'],_0x61d2d2=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x610c07 in this['dynamicClickableEntityDivs']){
_0x5e4e64=ig['domHandler']['getElementById']('#'+_0x610c07);
if(ig['ua']['mobile']){
var _0x52d3e6=this['dynamicClickableEntityDivs'][_0x610c07]['entity_pos_x'],_0x373ee3=this['dynamicClickableEntityDivs'][_0x610c07]['entity_pos_y'],_0x5c1f06=this['dynamicClickableEntityDivs'][_0x610c07]['width'],_0x1ae209=this['dynamicClickableEntityDivs'][_0x610c07]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x52d3e6=Math['floor'](_0x11546c+_0x52d3e6*this['scaleRatioMultiplier']['x'])+'px',_0x373ee3=Math['floor'](_0x50ea0c+_0x373ee3*this['scaleRatioMultiplier']['y'])+'px',_0x5c1f06=Math['floor'](_0x5c1f06*this['scaleRatioMultiplier']['x'])+'px',_0x1ae209=Math['floor'](_0x1ae209*this['scaleRatioMultiplier']['y'])+'px'):(_0x52d3e6=Math['floor'](_0x52d3e6*this['sizeRatio']['x'])+'px',_0x373ee3=Math['floor'](_0x373ee3*this['sizeRatio']['y'])+'px',_0x5c1f06=Math['floor'](_0x5c1f06*this['sizeRatio']['x'])+'px',_0x1ae209=Math['floor'](_0x1ae209*this['sizeRatio']['y'])+'px');

}else _0x52d3e6=this['dynamicClickableEntityDivs'][_0x610c07]['entity_pos_x'],_0x373ee3=this['dynamicClickableEntityDivs'][_0x610c07]['entity_pos_y'],_0x5c1f06=this['dynamicClickableEntityDivs'][_0x610c07]['width'],_0x1ae209=this['dynamicClickableEntityDivs'][_0x610c07]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x52d3e6=Math['floor'](_0x52d3e6*this['sizeRatio']['x'])+'px',_0x373ee3=Math['floor'](_0x373ee3*this['sizeRatio']['y'])+'px',_0x5c1f06=Math['floor'](_0x5c1f06*this['sizeRatio']['x'])+'px',_0x1ae209=Math['floor'](_0x1ae209*this['sizeRatio']['y'])+'px'):(_0x52d3e6=Math['floor'](_0x11546c+_0x52d3e6*this['scaleRatioMultiplier']['x'])+'px',_0x373ee3=Math['floor'](_0x50ea0c+_0x373ee3*this['scaleRatioMultiplier']['y'])+'px',_0x5c1f06=Math['floor'](_0x5c1f06*this['scaleRatioMultiplier']['x'])+'px',_0x1ae209=Math['floor'](_0x1ae209*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x5e4e64,{
'float':'left','position':'absolute','left':_0x52d3e6,'top':_0x373ee3,'width':_0x5c1f06,'height':_0x1ae209,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x610c07]['font-size']&&ig['domHandler']['css'](_0x5e4e64,{
'font-size':this['dynamicClickableEntityDivs'][_0x610c07]['font-size']*_0x61d2d2+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x48f390=!0x1,_0x48f390=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x64125f=this['domHandler']['getElementById']('#orientate'),_0x3a6302=this['domHandler']['getElementById']('#game');
_0x48f390?(this['domHandler']['show'](_0x64125f),this['domHandler']['hide'](_0x3a6302),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x3a6302),this['domHandler']['hide'](_0x64125f),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x2ee237 in this['adsToResize']){
var _0x229467=ig['domHandler']['getElementById']('#'+_0x2ee237),_0x32bda8=ig['domHandler']['getElementById']('#'+_0x2ee237+'-Box'),_0x191f9e=(window['innerWidth']-this['adsToResize'][_0x2ee237]['box-width'])/0x2+'px',_0x2f1d00=(window['innerHeight']-this['adsToResize'][_0x2ee237]['box-height'])/0x2+'px';
_0x229467&&ig['domHandler']['css'](_0x229467,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x32bda8&&ig['domHandler']['css'](_0x32bda8,{
'left':_0x191f9e,'top':_0x2f1d00
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x2d1a0f){
return _0x2d1a0f['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x477800){
return _0x477800['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x41642){
return _0x41642['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x5f3761){
window['scrollTo'](0x0,0x1),_0x5f3761['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0xbd6bf1=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x194ad3='ontouchstart'in document['documentElement'];
if(_0xbd6bf1&&_0x194ad3){
var _0x51302e=_0xbd6bf1=!0x1,_0x1f21a5=0x0,_0x486bf8=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0xbd6bf1=!0x0);

}catch(_0x4186e2){

}try{
if(_0xbd6bf1)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x29b62d){

}_0xbd6bf1=document['head']||document['body'],_0x194ad3=document['createElement']('style'),_0x194ad3['type']='text/css',_0x194ad3['styleSheet']?_0x194ad3['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x194ad3['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0xbd6bf1['appendChild'](_0x194ad3);
try{
addEventListener('test',null,{
get 'passive'(){
_0x51302e=!0x0;

}
});

}catch(_0x1d1b90){

}document['addEventListener']('touchstart',function(_0x473acc){
0x1===_0x473acc['touches']['length']&&(_0x1f21a5=_0x473acc['touches'][0x0]['clientY'],_0x486bf8=0x0===window['pageYOffset']);

},!!_0x51302e&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x3576ed){
var _0xe65646;
if(_0xe65646=_0x486bf8){
_0x486bf8=!0x1,_0xe65646=_0x3576ed['touches'][0x0]['clientY'];
var _0x3f953d=_0xe65646-_0x1f21a5;
_0xe65646=(_0x1f21a5=_0xe65646,0x0<_0x3f953d);

}if(_0xe65646)return _0x3576ed['preventDefault']();

},!!_0x51302e&&{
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
},'run':function(_0x1e47aa,_0x25cf17){
if(this['apiAvailable'][_0x1e47aa])this['apiAvailable'][_0x1e47aa](_0x25cf17);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x14a609){
this['debug']&&console['log']('play\x20sound\x20',_0x14a609);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x47f893){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x47f893?this['stayMuteFlag']=!0x0:_0x47f893&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x169a96){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x169a96?this['stayMuteFlag']=!0x1:_0x169a96&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x22d9b4,_0x4e9615){
this['parent'](_0x22d9b4,_0x4e9615);
for(var _0x3bfab0 in _0x22d9b4)this['soundList'][_0x3bfab0]=_0x3bfab0,ig['music']['add'](_0x22d9b4[_0x3bfab0]['path']+'.*',_0x3bfab0);
_0x4e9615&&_0x4e9615['loop']&&(ig['music']['loop']=_0x4e9615['loop']);

},'play':function(_0x33b9ff){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x33b9ff?ig['music']['play'](_0x33b9ff):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x276797){
console['log']('impactmusic:',_0x276797),ig['music']['volume']=0x0>_0x276797?0x0:isNaN(_0x276797)?0x1:0x1<_0x276797?0x1:_0x276797;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0xf8bba8){
this['parent'](_0xf8bba8),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x265c01){
this['parent'](_0x265c01),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x4b9bd2,_0x2ada2e){
this['parent'](_0x4b9bd2,_0x2ada2e);
for(var _0x336333 in _0x4b9bd2){
var _0x5f58cb=new ig['Sound'](_0x4b9bd2[_0x336333]['path']+'.*');
this['soundList'][_0x336333]=_0x5f58cb;

}
},'play':function(_0x12862e){
this['stayMuteFlag']||('object'===typeof _0x12862e?(console['log'](_0x12862e+'\x20exists'),_0x12862e['play']()):'string'===typeof _0x12862e&&this['soundList'][_0x12862e]['play']());

},'stop':function(_0x40bc6e){
this['parent'](_0x40bc6e),_0x40bc6e['stop']();

},'volume':function(_0x3a1e8c){
ig['soundManager']['volume']=0x0>_0x3a1e8c?0x0:isNaN(_0x3a1e8c)?0x1:0x1<_0x3a1e8c?0x1:_0x3a1e8c;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x3b17e9){
this['parent'](_0x3b17e9),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x344422){
this['parent'](_0x344422),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x22d515,_0xbf0a11){
this['parent'](_0x22d515,_0xbf0a11);
for(var _0x4fa39e in _0x22d515){
var _0x50d039=_0x22d515[_0x4fa39e]['path'],_0x50d039=new Howl({
'src':[_0x50d039+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x50d039+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x4fa39e]=_0x50d039;

}
},'play':function(_0x4528ae){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x4528ae?_0x4528ae['play']():'string'===typeof _0x4528ae&&this['soundList'][_0x4528ae]['play']());

},'stop':function(_0x183999){
this['parent'](_0x183999),'object'===typeof _0x183999?_0x183999['stop']():'string'===typeof _0x183999&&this['soundList'][_0x183999]['stop']();

},'volume':function(_0x257b97){
for(var _0x552add in this['soundList']){
if(0x0>_0x257b97){
this['soundList'][_0x552add]['volume'](0x0);
break;

}isNaN(_0x257b97)?this['soundList'][_0x552add]['volume'](0x1):0x1<_0x257b97?this['soundList'][_0x552add]['volume'](0x1):this['soundList'][_0x552add]['volume'](_0x257b97);

}
},'getVolume':function(){
for(var _0x489089 in this['soundList'])return this['soundList'][_0x489089]['volume']();

},'mute':function(_0x453e83){
this['parent'](_0x453e83),Howler['mute'](!0x0);

},'unmute':function(_0x3bfad1){
this['parent'](_0x3bfad1),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x270979,_0x5b329e){
this['parent'](_0x270979,_0x5b329e);
for(var _0x357266 in _0x270979){
var _0x274372=_0x270979[_0x357266]['path'],_0x274372=new Howl({
'src':[_0x274372+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x274372+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x357266]=_0x274372;

}
},'play':function(_0x27be9f){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x27be9f)this['bgmPlaying']=!0x0,_0x27be9f['play']();
else{
if('string'===typeof _0x27be9f)this['bgmPlaying']=!0x0,this['soundList'][_0x27be9f]['play']();
else for(var _0x4266e5 in this['soundList']){
this['soundList'][_0x4266e5]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x367db8){
this['parent'](_0x367db8);
if(this['bgmPlaying']){
for(var _0x56a993 in this['soundList'])this['soundList'][_0x56a993]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x15a87d){
console['log']('howler',_0x15a87d);
for(var _0x5d4910 in this['soundList']){
if(0x0>_0x15a87d){
this['soundList'][_0x5d4910]['volume'](0x0);
break;

}isNaN(_0x15a87d)?this['soundList'][_0x5d4910]['volume'](0x1):0x1<_0x15a87d?this['soundList'][_0x5d4910]['volume'](0x1):this['soundList'][_0x5d4910]['volume'](_0x15a87d);

}
},'getVolume':function(){
for(var _0x144ee5 in this['soundList'])return this['soundList'][_0x144ee5]['volume']();

},'mute':function(_0x724bd8){
this['parent'](_0x724bd8),Howler['mute'](!0x0);

},'unmute':function(_0x13299){
this['parent'](_0x13299),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x16f3af,_0x58efb6){
this['parent'](_0x16f3af,_0x58efb6);
for(var _0x27813b in _0x16f3af){
this['soundList'][_0x27813b]=_0x27813b;
var _0xac9b1e=_0x16f3af[_0x27813b]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0xac9b1e+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xac9b1e+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x16f3af[_0x27813b]['startMp3'],'end':_0x16f3af[_0x27813b]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x517017){
console['log']('jukebox:',_0x517017),0x0>=_0x517017?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x517017)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x517017?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x517017);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x185be2){
this['parent'](_0x185be2),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x1e692b){
this['parent'](_0x1e692b),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0xe0ec0d){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x2584bb){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x49d365){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0xe0ec0d));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0xe0ec0d,this['initWebAudio'](_0xe0ec0d));

},'initWebAudio':function(_0x3fb2cc){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x1fead6='start',_0x2ca5f9='stop',_0x308535=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x308535['start']&&(_0x1fead6='noteOn'),this['webaudio']['compatibility']['start']=_0x1fead6,'function'!==typeof _0x308535['stop']&&(_0x2ca5f9='noteOff'),this['webaudio']['compatibility']['stop']=_0x2ca5f9;
for(var _0x4b11c8 in _0x3fb2cc){
this['soundList'][_0x4b11c8]=_0x4b11c8;
var _0x2ca5f9=_0x3fb2cc[_0x4b11c8]['path'],_0x1fead6=_0x2ca5f9+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x262dc3=_0x2ca5f9+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x262dc3=_0x1fead6):(_0x2ca5f9=navigator['userAgent']['toLowerCase'](),-0x1!=_0x2ca5f9['indexOf']('safari')&&-0x1>=_0x2ca5f9['indexOf']('chrome')&&(_0x262dc3=_0x1fead6),_0x2ca5f9['indexOf']('win64')&&(_0x262dc3=_0x1fead6));
var _0x4faf36=new XMLHttpRequest();
_0x4faf36['open']('GET',_0x262dc3,!0x0),_0x4faf36['responseType']='arraybuffer',_0x4faf36['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x4faf36['response'],function(_0x2bc04d){
this['webaudio']['buffer']=_0x2bc04d,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x262dc3+'\x22.');

});

}['bind'](this),_0x4faf36['send']();
if(0x4==_0x4faf36['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x4df89f){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x3fb2cc));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x478ef2=function(){
var _0x25a5e3=webaudio['context'],_0x4febf4=_0x25a5e3['createBuffer'](0x1,0x1,0x5622),_0x2b1436=_0x25a5e3['createBufferSource']();
_0x2b1436['buffer']=_0x4febf4,_0x2b1436['connect'](_0x25a5e3['destination']),'undefined'===typeof _0x2b1436['start']?_0x2b1436['noteOn'](0x0):_0x2b1436['start'](0x0),setTimeout(function(){
(_0x2b1436['playbackState']===_0x2b1436['PLAYING_STATE']||_0x2b1436['playbackState']===_0x2b1436['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x478ef2,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x478ef2,!0x1);

}
},'initHTML5Audio':function(_0x1163f7){
if(this['useHTML5Audio']&&this['audio']){
var _0x2fd9c8=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x2fd9c8['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x2fd9c8['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x2fd9c8['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x2fd9c8['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x2fd9c8['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x2fd9c8['canPlayType']('audio/x-m4a;
')||_0x2fd9c8['canPlayType']('audio/m4a;
')||_0x2fd9c8['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x2fd9c8['canPlayType']('audio/x-mp4;
')||_0x2fd9c8['canPlayType']('audio/mp4;
')||_0x2fd9c8['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x2fd9c8['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0xbf0382 in _0x1163f7){
this['soundList'][_0xbf0382]=_0xbf0382;
var _0x305ec6=_0x1163f7[_0xbf0382]['path'],_0x2fd9c8=_0x305ec6+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x305ec6=_0x305ec6+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x43bcc2=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x43bcc2=_0x2fd9c8:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x43bcc2=_0x305ec6);
if(_0x43bcc2){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x43bcc2=_0x305ec6):(_0x1163f7=navigator['userAgent']['toLowerCase'](),-0x1!=_0x1163f7['indexOf']('safari')&&-0x1>=_0x1163f7['indexOf']('chrome')&&(_0x43bcc2=_0x305ec6)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x43bcc2,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x43bcc2,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0xa4aa87=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0xa4aa87,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0xa4aa87,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x38f7c6,_0x4f41a9){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x4f41a9&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x59f59d='start',_0x5a16d3='stop',_0x2b6bc=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x2b6bc['start']&&(_0x59f59d='noteOn'),this['webaudio']['compatibility']['start']=_0x59f59d,'function'!==typeof _0x2b6bc['stop']&&(_0x5a16d3='noteOff'),this['webaudio']['compatibility']['stop']=_0x5a16d3,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x4219a1){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x38f7c6||isNaN(_0x38f7c6))_0x38f7c6=0x0,this['pausedTime']&&(_0x38f7c6=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x38f7c6,this['webaudio']['buffer']['duration']-_0x38f7c6),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x38f7c6));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x38f7c6);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x18236c=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x38f7c6)&&(_0x38f7c6=0x0,this['pausedTime']&&(_0x38f7c6=this['pausedTime'])),_0x59f59d=this['_duration']-_0x38f7c6,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x44f58c=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x44f58c;

}this['play']();

}['bind'](this),0x3e8*_0x59f59d+this['playDelay']),0x4===_0x18236c['readyState']||!_0x18236c['readyState']&&navigator['isCocoonJS'])_0x18236c['readyState']=0x4,_0x18236c['currentTime']=_0x38f7c6,_0x18236c['muted']=this['muteFlag']||_0x18236c['muted'],_0x18236c['volume']=this['_volume'],setTimeout(function(){
_0x18236c['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x9ba5a4=function(){
typeof('function'==this['play'])&&(this['play'](),_0x18236c['removeEventListener']('canplaythrough',_0x9ba5a4,!0x1));

}['bind'](this);
_0x18236c['addEventListener']('canplaythrough',_0x9ba5a4,!0x1);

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
var _0x1cdd72=this['audio'];
0x4==_0x1cdd72['readyState']&&(this['pausedTime']=_0x1cdd72['currentTime'],_0x1cdd72['currentTime']=0x0,_0x1cdd72['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x3bcaaa){
if(isNaN(_0x3bcaaa)||null==_0x3bcaaa)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x3bcaaa,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x1cfe21){
this['parent'](_0x1cfe21),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x3edd9f){
this['parent'](_0x3edd9f),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-info')['defines'](function(){
SoundInfo=ig['Class']['extend']({
'FORMATS':{
'OGG':'.ogg','MP3':'.mp3'
},'sfx':{
'staticSound':{
'path':'media/audio/play/static'
},'playerShoot':{
'path':'media/audio/player-shoot'
},'buttonClick':{
'path':'media/audio/button-click'
},'enemyPop':{
'path':'media/audio/enemy-pop'
},'smallExplosion':{
'path':'media/audio/small-explosion'
},'laser1':{
'path':'media/audio/laser1'
},'hitIron':{
'path':'media/audio/hit-iron'
},'upgrade':{
'path':'media/audio/upgrade'
},'hit':{
'path':'media/audio/hit'
},'revive':{
'path':'media/audio/revive'
},'fixing1':{
'path':'media/audio/fixing1'
},'fixing2':{
'path':'media/audio/fixing2'
},'fixing3':{
'path':'media/audio/fixing3'
},'explode':{
'path':'media/audio/explode'
},'smallBonus':{
'path':'media/audio/small-bonus'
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
Howler&&(Howler['ctx']&&'running'!==Howler['ctx']['state']&&Howler['ctx']['resume'](),Howler['_audioUnlocked']||'function'===typeof Howler['_unlockAudio']&&Howler['_unlockAudio']()),ig&&ig['webaudio_ctx']&&ig['webaudio_ctx']['state']&&'running'!==ig['webaudio_ctx']['state']&&ig['webaudio_ctx']['resume'](),this['bgmPlayer']['webaudio']&&this['bgmPlayer']['webaudio']['context']&&this['bgmPlayer']['webaudio']['context']['state']&&'running'!==this['bgmPlayer']['webaudio']['context']['state']&&this['bgmPlayer']['webaudio']['context']['resume']();

},'checkBGM':function(){
return this['bgmPlayer']['stayMuteFlag'];

},'checkSFX':function(){
return this['sfxPlayer']['stayMuteFlag'];

},'muteSFX':function(_0x49ffeb){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x49ffeb);

},'muteBGM':function(_0x5051f4){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x5051f4);

},'unmuteSFX':function(_0x11ee86){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x11ee86);

},'unmuteBGM':function(_0x44bf3b){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x44bf3b);

},'muteAll':function(_0x32a159){
this['muteSFX'](_0x32a159),this['muteBGM'](_0x32a159);

},'unmuteAll':function(_0x285f42){
this['unlockWebAudio'](),this['unmuteSFX'](_0x285f42),this['unmuteBGM'](_0x285f42);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'initWindowHandler':function(){
'true'===ig['domHandler']['getQueryVariable']('webview')?($(window)['focus'](function(){
ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

}),$(window)['blur'](function(){
ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

})):(window['onfocus']=function(){
ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},window['onblur']=function(){
ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

});

},'initPowerButtonFix':function(){
var _0x446d17=this['getHiddenProp']();
_0x446d17&&(_0x446d17=_0x446d17['replace'](/[H|h]idden/,'')+'visibilitychange',document['addEventListener'](_0x446d17,this['visChange'])),window['addEventListener']('pagehide',function(){
ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

},!0x1),window['addEventListener']('pageshow',function(){
ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},!0x1);

},'getHiddenProp':function(){
var _0x3515e1=['webkit','moz','ms','o'];
if('hidden'in document)return'hidden';
for(var _0x1a72b4=0x0;
_0x1a72b4<_0x3515e1['length'];
_0x1a72b4++)if(_0x3515e1[_0x1a72b4]+'Hidden'in document)return _0x3515e1[_0x1a72b4]+'Hidden';
return null;

},'isHidden':function(){
var _0x544086=this['getHiddenProp']();
return!_0x544086?!0x1:document[_0x544086];

},'visChange':function(){
ig['soundHandler']['isHidden']()?ig['soundHandler']&&ig['soundHandler']['forceMuteAll']():ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x4e84c1;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x299a79=this['bgmPlayer']['jukeboxPlayer'];
if(_0x299a79){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x4e84c1=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x3d73fd=0.1;
ig['ua']['mobile']&&(_0x3d73fd=0.115,ig['ua']['android']&&(_0x3d73fd=0.45,_0x4e84c1&&(_0x3d73fd=0.3))),_0x299a79['settings']['spritemap']['music']&&(_0x4e84c1=_0x299a79['settings']['spritemap']['music']['end']-_0x3d73fd,_0x299a79['getCurrentTime']()>=_0x4e84c1&&(_0x4e84c1=_0x299a79['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x299a79['play'](_0x4e84c1,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x3d73fd)):_0x299a79['setCurrentTime'](_0x4e84c1)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x4e84c1=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x3d73fd=0.1,ig['ua']['mobile']&&(_0x3d73fd=0.115,ig['ua']['android']&&(_0x3d73fd=0.45,_0x4e84c1&&(_0x3d73fd=0.3))),_0x299a79=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x299a79=0.05),ig['music']['currentTrack']&&(_0x4e84c1=ig['music']['currentTrack']['duration']-_0x3d73fd,ig['music']['currentTrack']['currentTime']>=_0x4e84c1&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x299a79,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x3d73fd)):ig['music']['currentTrack']['currentTime']=_0x299a79)));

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
var _0x463f67=null;
return this['browserPrefixes']['forEach'](function(_0x21e3b3){
if(this['getHiddenPropertyName'](_0x21e3b3)in document)return _0x463f67=_0x21e3b3;

}['bind'](this)),_0x463f67;

},'getHiddenPropertyName':function(_0x510288){
return _0x510288?_0x510288+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x20c0e9){
return(_0x20c0e9?_0x20c0e9:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x46ee4c){
return _0x46ee4c?_0x46ee4c+'VisibilityState':'visibilityState';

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

},'focus':function(_0x1144ab){
window['focus']&&_0x1144ab&&window['focus']();

},'handleDelayedEvent':function(_0x4a4dd4){
if(!this['hasView']()||'pause'===_0x4a4dd4['type']||'pageHide'===_0x4a4dd4['type']||'blur'===_0x4a4dd4['type']||'focusout'===_0x4a4dd4['type']){
if('blur'===_0x4a4dd4['type']||'focusout'===_0x4a4dd4['type']){
if(_0x4a4dd4['srcElement']&&'text'===_0x4a4dd4['srcElement']['type'])return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x4a4dd4);

}if('focus'===_0x4a4dd4['type']||'focusin'===_0x4a4dd4['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x4a4dd4);

},'startDelayedEventHandler':function(_0xcfe00a){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x1c5325){
this['handleDelayedEvent'](_0x1c5325);

}['bind'](this,_0xcfe00a),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0xcfe00a):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x308ee8){
this['handleDelayedEvent'](_0x308ee8);

}['bind'](this,_0xcfe00a),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0xcfe00a):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x483d90){
this['handleDelayedEvent'](_0x483d90);

}['bind'](this,_0xcfe00a),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0xcfe00a);

},'onChange':function(_0x26a91f){
this['startDelayedEventHandler'](_0x26a91f);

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

},'isSet':function(_0x2c9075){
return null!==this['get'](_0x2c9075);

},'initUnset':function(_0x5c2ac4,_0x22e1e5){
null===this['get'](_0x5c2ac4)&&this['set'](_0x5c2ac4,_0x22e1e5);

},'get':function(_0x53d81a){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x53d81a));

}catch(_0x5f042d){
return window['localStorage']['getItem'](_0x53d81a);

}
},'getInt':function(_0x3275b8){
return~~this['get'](_0x3275b8);

},'getFloat':function(_0x527122){
return parseFloat(this['get'](_0x527122));

},'getBool':function(_0x59d969){
return!!this['get'](_0x59d969);

},'key':function(_0x35a18c){
return this['isCapable']()?window['localStorage']['key'](_0x35a18c):null;

},'set':function(_0x3169bf,_0x3bf2b7){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x3169bf,JSON['stringify'](_0x3bf2b7));

}catch(_0x263728){
console['log'](_0x263728);

}
},'setHighest':function(_0x39fa22,_0x27fe48){
_0x27fe48>this['getFloat'](_0x39fa22)&&this['set'](_0x39fa22,_0x27fe48);

},'remove':function(_0x24ca10){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x24ca10);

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
for(var _0x5494f8 in this['bindings']){
this[_0x5494f8]=_0x5494f8;
for(var _0x4461cc=0x0;
_0x4461cc<this['bindings'][_0x5494f8]['length'];
_0x4461cc++)ig['input']['bind'](this['bindings'][_0x5494f8][_0x4461cc],_0x5494f8);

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
for(var _0x1d8be3 in this['bindings']){
this[_0x1d8be3]=_0x1d8be3;
for(var _0x4d88b5=0x0;
_0x4d88b5<this['bindings'][_0x1d8be3]['length'];
_0x4d88b5++)ig['input']['bind'](this['bindings'][_0x1d8be3][_0x4d88b5],_0x1d8be3);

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
var _0x1b1e7a=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x1b1e7a&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x1b1e7a;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x286c7b){
return'object'==typeof _0x286c7b?_0x286c7b['pressed']:0x1==_0x286c7b;

},'buttonDown':function(_0x3c5e70){
if(_0x3c5e70=this['bindings'][_0x3c5e70])this['states'][_0x3c5e70]=!0x0,this['downLocks'][_0x3c5e70]||(this['presses'][_0x3c5e70]=!0x0,this['downLocks'][_0x3c5e70]=!0x0);

},'buttonUp':function(_0x3def6b){
if((_0x3def6b=this['bindings'][_0x3def6b])&&this['downLocks'][_0x3def6b]&&!this['upLocks'][_0x3def6b])this['states'][_0x3def6b]=!0x1,this['releases'][_0x3def6b]=!0x0,this['upLocks'][_0x3def6b]=!0x0;

},'clearPressed':function(){
for(var _0x2868cb in this['releases'])this['states'][_0x2868cb]=!0x1,this['downLocks'][_0x2868cb]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x5ac8c4,_0x3ac766){
this['bindings'][_0x5ac8c4]=_0x3ac766;

},'unbind':function(_0x452490){
this['releases'][this['bindings'][_0x452490]]=!0x0,this['bindings'][_0x452490]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x45741d){
return this['states'][_0x45741d];

},'pressed':function(_0x2758be){
return this['presses'][_0x2758be];

},'released':function(_0x1abd6a){
return this['releases'][_0x1abd6a];

},'clamp':function(_0x20191a,_0x173331,_0x31cca0){
return _0x20191a<_0x173331?_0x173331:_0x20191a>_0x31cca0?_0x31cca0:_0x20191a;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x3d8040 in this['bindings']){
for(var _0x170768=!0x1,_0x1d442c=0x0;
_0x1d442c<this['list']['length'];
_0x1d442c++){
var _0x3a5c3e=this['list'][_0x1d442c];
if(_0x3a5c3e&&_0x3a5c3e['buttons']&&this['buttonPressed'](_0x3a5c3e['buttons'][_0x3d8040])){
_0x170768=!0x0;
break;

}
}_0x170768?this['buttonDown'](_0x3d8040):this['buttonUp'](_0x3d8040);

}for(_0x1d442c=0x0;
_0x1d442c<this['list']['length'];
_0x1d442c++)if((_0x3a5c3e=this['list'][_0x1d442c])&&_0x3a5c3e['axes']){
_0x3d8040=_0x3a5c3e['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x170768=_0x3a5c3e['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x38c27a=_0x3a5c3e['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x3a5c3e=_0x3a5c3e['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x3d8040)?0x0:_0x3d8040,this['leftStick']['y']+=isNaN(_0x170768)?0x0:_0x170768,this['rightStick']['x']+=isNaN(_0x38c27a)?0x0:_0x38c27a,this['rightStick']['y']+=isNaN(_0x3a5c3e)?0x0:_0x3a5c3e;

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
for(var _0x4a1235 in this['bindings'])for(var _0x321ee5=0x0;
_0x321ee5<this['bindings'][_0x4a1235]['length'];
_0x321ee5++)ig['gamepadInput']['bind'](this['bindings'][_0x4a1235][_0x321ee5],_0x4a1235);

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
for(var _0x2d2f10=[],_0x38ad20=0x0;
_0x38ad20<ig['multitouchInput']['touches']['length'];
_0x38ad20++){
var _0xf6285d=ig['multitouchInput']['touches'][_0x38ad20];
_0x2d2f10['push']({
'x':_0xf6285d['x'],'y':_0xf6285d['y']
});

}return _0x2d2f10;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x21acda){
if(ig['ua']['touchDevice']){
var _0x55cf76=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4de1ce=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x55cf76=ig['system']['scale']*(_0x55cf76/ ig['system']['realWidth']),_0x4de1ce=ig['system']['scale']*(_0x4de1ce/ ig['system']['realHeight']);
if(_0x21acda['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x21acda['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x5132ca={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5132ca=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x5d5585=0x0;
_0x5d5585<_0x21acda['touches']['length'];
_0x5d5585++){
var _0x531c71=_0x21acda['touches'][_0x5d5585];
_0x531c71&&this['touches']['push']({
'x':(_0x531c71['clientX']-_0x5132ca['left'])/_0x55cf76,'y':(_0x531c71['clientY']-_0x5132ca['top'])/_0x4de1ce
});

}
}else this['windowMove'](_0x21acda);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5d3bf9){

}
},'touchup':function(_0x571d72){
var _0x56202b=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x56202b=ig['system']['scale']*(_0x56202b/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x571d72);
else{
this['lastEventUp']=_0x571d72;
var _0x3bc148={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3bc148=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x571d72=(_0x571d72['changedTouches'][0x0]['clientX']-_0x3bc148['left'])/_0x56202b;
for(_0x56202b=0x0;
_0x56202b<this['touches']['length'];
_0x56202b++)this['touches'][_0x56202b]['x']>=_0x571d72-0x28&&this['touches'][_0x56202b]['x']<=_0x571d72+0x28&&this['touches']['splice'](_0x56202b,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x570879){

}
},'windowKeyUp':function(_0x529316){
_0x529316='undefined'!=typeof _0x529316['identifier']?_0x529316['identifier']:'undefined'!=typeof _0x529316['pointerId']?_0x529316['pointerId']:0x1;
for(var _0x2a8c0f=0x0;
_0x2a8c0f<this['touches']['length'];
++_0x2a8c0f)this['touches'][_0x2a8c0f]['identifier']==_0x529316&&this['touches']['splice'](_0x2a8c0f,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1053e3){

}
},'windowMove':function(_0x5d9b6c){
var _0x5a6dcd=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2c8914=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5a6dcd=ig['system']['scale']*(_0x5a6dcd/ ig['system']['realWidth']),_0x2c8914=ig['system']['scale']*(_0x2c8914/ ig['system']['realHeight']),_0x59c8bc={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x59c8bc=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x3c0301='undefined'!=typeof _0x5d9b6c['identifier']?_0x5d9b6c['identifier']:'undefined'!=typeof _0x5d9b6c['pointerId']?_0x5d9b6c['pointerId']:0x1,_0x45a2ba=0x0;
_0x45a2ba<this['touches']['length'];
++_0x45a2ba)if(this['touches'][_0x45a2ba]['identifier']==_0x3c0301){
var _0x36c3b1=(_0x5d9b6c['clientY']-_0x59c8bc['top'])/_0x2c8914;
this['touches'][_0x45a2ba]['x']=(_0x5d9b6c['clientX']-_0x59c8bc['left'])/_0x5a6dcd,this['touches'][_0x45a2ba]['y']=_0x36c3b1;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x52583f){

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x1e9600,_0xe15c61){
null===this['get'](_0x1e9600)&&this['set'](_0x1e9600,_0xe15c61);

},'set':function(_0x4cf3a3,_0x48ce55){
this['tempData'][_0x4cf3a3]=JSON['stringify'](_0x48ce55);

},'setHighest':function(_0x5ea614,_0xf4c5dc){
_0xf4c5dc>this['getFloat'](_0x5ea614)&&this['set'](_0x5ea614,_0xf4c5dc);

},'get':function(_0x3b88b8){
return'undefined'==typeof this['tempData'][_0x3b88b8]?null:JSON['parse'](this['tempData'][_0x3b88b8]);

},'getInt':function(_0x365979){
return~~this['get'](_0x365979);

},'getFloat':function(_0xf377c){
return parseFloat(this['get'](_0xf377c));

},'getBool':function(_0x38fe21){
return!!this['get'](_0x38fe21);

},'isSet':function(_0x49d66d){
return null!==this['get'](_0x49d66d);

},'remove':function(_0xc999b8){
delete this['tempData'][_0xc999b8];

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

}catch(_0x2e7d90){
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

},'press':function(_0x43c82e){
return ig['input']['pressed'](_0x43c82e)||this['gamepad']&&this['gamepad']['press'](_0x43c82e)?!0x0:!0x1;

},'held':function(_0x1023fc){
return ig['input']['state'](_0x1023fc)||this['gamepad']&&this['gamepad']['state'](_0x1023fc)?!0x0:!0x1;

},'release':function(_0x44d0e){
return ig['input']['released'](_0x44d0e)||this['gamepad']&&this['gamepad']['released'](_0x44d0e)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x5085a9,_0xdfded0,_0x91d71b,_0x201def,_0x405809){
return _0x5085a9['x']>_0xdfded0+_0x201def||_0x5085a9['x']<_0xdfded0||_0x5085a9['y']>_0x91d71b+_0x405809||_0x5085a9['y']<_0x91d71b?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x31bb6b){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x82925e){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x82925e);

},'storageGet':function(_0x247cab){
return!this['localStorageSupport']?null:this['storage']['get'](_0x247cab);

},'storageSet':function(_0x106177,_0x4a1859){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x106177,_0x4a1859);

},'assert':function(_0x2790d1,_0xc43cb0,_0x5f5d36){
if(_0xc43cb0!==_0x5f5d36)throw'actualValue:'+_0xc43cb0+'\x20not\x20equal\x20to\x20testValue:'+_0x5f5d36+'\x20at\x20'+_0x2790d1;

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
var _0x1d8439=this['storage']['get'](this['storageName']);
if(null===_0x1d8439||'undefined'===typeof _0x1d8439)_0x1d8439=this['initData']();
for(var _0x494f8d in _0x1d8439)this['sessionData'][_0x494f8d]=_0x1d8439[_0x494f8d];
this['storage']['set'](this['storageName'],_0x1d8439);

},ig['Game']['prototype']['saveAll']=function(){
var _0x126ea9=this['storage']['get'](this['storageName']),_0x1f542e;
for(_0x1f542e in _0x126ea9)_0x126ea9[_0x1f542e]=this['sessionData'][_0x1f542e];
this['storage']['set'](this['storageName'],_0x126ea9);

},ig['Game']['prototype']['load']=function(_0x29f7f8){
return this['storage']['get'](this['storageName'])[_0x29f7f8];

},ig['Game']['prototype']['save']=function(_0x57806f,_0x9bb066){
var _0x4f2f98=this['storage']['get'](this['storageName']);
_0x4f2f98[_0x57806f]=_0x9bb066,this['storage']['set'](this['storageName'],_0x4f2f98);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'desktopCoverDIVID':'play-desktop','splashDesktop':new ig['Image']('media/graphics/splash/desktop/cover.png'),'splashMobile':new ig['Image']('media/graphics/splash/mobile/cover.png'),'barFrame':new ig['Image']('media/graphics/splash/loading/loading-bar-frame.png'),'barComplete':new ig['Image']('media/graphics/splash/loading/loading-bar-fill.png'),'barSize':{
'x':0x3f7,'y':0xe0
},'init':function(_0x1f81d5,_0x5dc6b1){
this['parent'](_0x1f81d5,_0x5dc6b1),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent'](),this['_drawStatus']=0x1,this['draw'](),_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}['bind'](this)):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0x115f3f){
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

}catch(_0x5e5059){
console['log'](_0x5e5059);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['desktopCoverDIV']['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x115f3f&&_0x115f3f();

}['bind'](this));

}
},'drawCheck':0x0,'draw':function(){
ig['system']['context']['font']='1px\x20porkys',ig['system']['context']['fillText']('porkys',-0x64,-0x64),this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x174529=ig['system']['scale'],_0x58b188=ig['system']['realWidth']/0x2-this['barSize']['x']/0x2,_0x4a29f3=ig['system']['realHeight']-0x145;
ig['ua']['mobile']?this['splashMobile']['draw'](0x0,0x0):this['splashDesktop']['draw'](0x0,0x0);
var _0x4efb66=this['barSize']['x']*this['_drawStatus'],_0x57ea93=_0x4efb66*_0x174529,_0x1ef85a=this['barSize']['y'],_0x58b188=_0x58b188*_0x174529,_0x174529=_0x4a29f3*_0x174529;
this['barFrame']['draw'](_0x58b188,_0x174529),0x0<_0x4efb66&&this['barComplete']['draw'](_0x58b188,_0x174529,0x0,0x0,_0x57ea93,_0x1ef85a);

}
});

}),!function(_0x47aef7,_0x4d7a2b){
'object'==typeof exports&&'undefined'!=typeof module?_0x4d7a2b():'function'==typeof define&&define['amd']?define(_0x4d7a2b):_0x4d7a2b();

}(0x0,function(){
function _0x44a871(_0x51e05a){
var _0xf16115=this['constructor'];
return this['then'](function(_0x3af062){
return _0xf16115['resolve'](_0x51e05a())['then'](function(){
return _0x3af062;

});

},function(_0x382aa0){
return _0xf16115['resolve'](_0x51e05a())['then'](function(){
return _0xf16115['reject'](_0x382aa0);

});

});

}function _0x457973(){

}function _0x3752d4(_0x14ac4f){
if(!(this instanceof _0x3752d4))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x14ac4f)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x2681b0(_0x14ac4f,this);

}function _0x3305a(_0x20f330,_0x2f1c15){
for(;
0x3===_0x20f330['_state'];
)_0x20f330=_0x20f330['_value'];
0x0!==_0x20f330['_state']?(_0x20f330['_handled']=!0x0,_0x3752d4['_immediateFn'](function(){
var _0x21d799=0x1===_0x20f330['_state']?_0x2f1c15['onFulfilled']:_0x2f1c15['onRejected'];
if(null!==_0x21d799){
var _0x371978;
try{
_0x371978=_0x21d799(_0x20f330['_value']);

}catch(_0x1b4d14){
return void _0x147c33(_0x2f1c15['promise'],_0x1b4d14);

}_0xa64299(_0x2f1c15['promise'],_0x371978);

}else(0x1===_0x20f330['_state']?_0xa64299:_0x147c33)(_0x2f1c15['promise'],_0x20f330['_value']);

})):_0x20f330['_deferreds']['push'](_0x2f1c15);

}function _0xa64299(_0x427205,_0x5da30c){
try{
if(_0x5da30c===_0x427205)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x5da30c&&('object'==typeof _0x5da30c||'function'==typeof _0x5da30c)){
var _0x4ef6b6=_0x5da30c['then'];
if(_0x5da30c instanceof _0x3752d4)return _0x427205['_state']=0x3,_0x427205['_value']=_0x5da30c,void _0xc9437d(_0x427205);
if('function'==typeof _0x4ef6b6)return void _0x2681b0(function(){
_0x4ef6b6['apply'](_0x5da30c,arguments);

},_0x427205);

}_0x427205['_state']=0x1,_0x427205['_value']=_0x5da30c,_0xc9437d(_0x427205);

}catch(_0x412637){
_0x147c33(_0x427205,_0x412637);

}
}function _0x147c33(_0x40c181,_0x8091c2){
_0x40c181['_state']=0x2,_0x40c181['_value']=_0x8091c2,_0xc9437d(_0x40c181);

}function _0xc9437d(_0xd10e5c){
0x2===_0xd10e5c['_state']&&0x0===_0xd10e5c['_deferreds']['length']&&_0x3752d4['_immediateFn'](function(){
_0xd10e5c['_handled']||_0x3752d4['_unhandledRejectionFn'](_0xd10e5c['_value']);

});
for(var _0x4be6fb=0x0,_0x20fd25=_0xd10e5c['_deferreds']['length'];
_0x20fd25>_0x4be6fb;
_0x4be6fb++)_0x3305a(_0xd10e5c,_0xd10e5c['_deferreds'][_0x4be6fb]);
_0xd10e5c['_deferreds']=null;

}function _0x2681b0(_0x8c37ef,_0x8be98c){
var _0x893ddc=!0x1;
try{
_0x8c37ef(function(_0x16e474){
_0x893ddc||(_0x893ddc=!0x0,_0xa64299(_0x8be98c,_0x16e474));

},function(_0x26b3ad){
_0x893ddc||(_0x893ddc=!0x0,_0x147c33(_0x8be98c,_0x26b3ad));

});

}catch(_0x3b4079){
_0x893ddc||(_0x893ddc=!0x0,_0x147c33(_0x8be98c,_0x3b4079));

}
}var _0x3d93a4=setTimeout;
_0x3752d4['prototype']['catch']=function(_0x3ff462){
return this['then'](null,_0x3ff462);

},_0x3752d4['prototype']['then']=function(_0x34ad72,_0x31d289){
var _0x400a2a=new this['constructor'](_0x457973);
return _0x3305a(this,new function(_0x15d985,_0x4fd4b1,_0x14444f){
this['onFulfilled']='function'==typeof _0x15d985?_0x15d985:null,this['onRejected']='function'==typeof _0x4fd4b1?_0x4fd4b1:null,this['promise']=_0x14444f;

}(_0x34ad72,_0x31d289,_0x400a2a)),_0x400a2a;

},_0x3752d4['prototype']['finally']=_0x44a871,_0x3752d4['all']=function(_0x1efa82){
return new _0x3752d4(function(_0x2319af,_0x16f1a7){
function _0xe72532(_0x8612da,_0x279284){
try{
if(_0x279284&&('object'==typeof _0x279284||'function'==typeof _0x279284)){
var _0xcfee99=_0x279284['then'];
if('function'==typeof _0xcfee99)return void _0xcfee99['call'](_0x279284,function(_0x56bffa){
_0xe72532(_0x8612da,_0x56bffa);

},_0x16f1a7);

}_0x218057[_0x8612da]=_0x279284,0x0==--_0x36a93c&&_0x2319af(_0x218057);

}catch(_0x7e6b30){
_0x16f1a7(_0x7e6b30);

}
}if(!_0x1efa82||'undefined'==typeof _0x1efa82['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x218057=Array['prototype']['slice']['call'](_0x1efa82);
if(0x0===_0x218057['length'])return _0x2319af([]);
for(var _0x36a93c=_0x218057['length'],_0x516ae3=0x0;
_0x218057['length']>_0x516ae3;
_0x516ae3++)_0xe72532(_0x516ae3,_0x218057[_0x516ae3]);

});

},_0x3752d4['resolve']=function(_0x43d9d3){
return _0x43d9d3&&'object'==typeof _0x43d9d3&&_0x43d9d3['constructor']===_0x3752d4?_0x43d9d3:new _0x3752d4(function(_0x5583bd){
_0x5583bd(_0x43d9d3);

});

},_0x3752d4['reject']=function(_0x221dbd){
return new _0x3752d4(function(_0x2d7271,_0x3fd38d){
_0x3fd38d(_0x221dbd);

});

},_0x3752d4['race']=function(_0x14e5ff){
return new _0x3752d4(function(_0x4b85eb,_0x1025b2){
for(var _0x3deba8=0x0,_0x20e4d7=_0x14e5ff['length'];
_0x20e4d7>_0x3deba8;
_0x3deba8++)_0x14e5ff[_0x3deba8]['then'](_0x4b85eb,_0x1025b2);

});

},_0x3752d4['_immediateFn']='function'==typeof setImmediate&&function(_0x1430b9){
setImmediate(_0x1430b9);

}||function(_0x516b1d){
_0x3d93a4(_0x516b1d,0x0);

},_0x3752d4['_unhandledRejectionFn']=function(_0x476745){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x476745);

};
var _0x1f8885=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x1f8885?_0x1f8885['Promise']['prototype']['finally']||(_0x1f8885['Promise']['prototype']['finally']=_0x44a871):_0x1f8885['Promise']=_0x3752d4;

}),ig['baked']=!0x0,ig['module']('plugins.font-loader')['requires']('impact.loader')['defines'](function(){
var _0x1d811a=function(_0x13c5c8,_0x5c18f6){
document['addEventListener']?_0x13c5c8['addEventListener']('scroll',_0x5c18f6,!0x1):_0x13c5c8['attachEvent']('scroll',_0x5c18f6);

},_0x27c322=function(_0x2b0679){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x2b0679)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x3f281b=function(_0x1c54b1,_0x17c95d){
_0x1c54b1['a']['style']['cssText']='max-width:none;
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
font:'+_0x17c95d+';
';

},_0x4fa90a=function(_0x1b4b72){
var _0x2b36ac=_0x1b4b72['a']['offsetWidth'],_0x50e164=_0x2b36ac+0x64;
return _0x1b4b72['f']['style']['width']=_0x50e164+'px',_0x1b4b72['c']['scrollLeft']=_0x50e164,_0x1b4b72['b']['scrollLeft']=_0x1b4b72['b']['scrollWidth']+0x64,_0x1b4b72['g']!==_0x2b36ac?(_0x1b4b72['g']=_0x2b36ac,!0x0):!0x1;

},_0x1a034e=function(_0x4bb10b,_0x322940){
function _0x3f9b95(){
var _0x4c0517=_0x309ce6;
_0x4fa90a(_0x4c0517)&&_0x4c0517['a']['parentNode']&&_0x322940(_0x4c0517['g']);

}var _0x309ce6=_0x4bb10b;
_0x1d811a(_0x4bb10b['b'],_0x3f9b95),_0x1d811a(_0x4bb10b['c'],_0x3f9b95),_0x4fa90a(_0x4bb10b);

},_0x5e326e=function(_0x33942e,_0x8af6bb){
var _0x1f217=_0x8af6bb||{

};
this['family']=_0x33942e,this['style']=_0x1f217['style']||'normal',this['weight']=_0x1f217['weight']||'normal',this['stretch']=_0x1f217['stretch']||'normal';

},_0x5d93d5=function(){
return null===_0x10be02&&(_0x10be02=!!document['fonts']),_0x10be02;

},_0x6f0b8c=function(){
if(null===_0x53e279){
var _0x4364bd=document['createElement']('div');
try{
_0x4364bd['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x4dcf07){

}_0x53e279=''!==_0x4364bd['style']['font'];

}return _0x53e279;

},_0x371a88=function(_0x12e431,_0x2effd1){
return[_0x12e431['style'],_0x12e431['weight'],_0x6f0b8c()?_0x12e431['stretch']:'','100px',_0x2effd1]['join']('\x20');

},_0x3e90bc=null,_0x54da34=null,_0x53e279=null,_0x10be02=null;
_0x5e326e['prototype']['load']=function(_0x18f397,_0x129cf2){
var _0x27e021=this,_0x42843e=_0x18f397||'BESbswy',_0x3264c7=0x0,_0x4151ea=_0x129cf2||0xbb8,_0x3f74f5=new Date()['getTime']();
return new Promise(function(_0x3f79e0,_0x3a3592){
var _0x2585a1;
if(_0x2585a1=_0x5d93d5())null===_0x54da34&&(_0x5d93d5()&&/Apple/['test'](window['navigator']['vendor'])?(_0x2585a1=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x54da34=!!_0x2585a1&&0x25b>parseInt(_0x2585a1[0x1],0xa)):_0x54da34=!0x1),_0x2585a1=!_0x54da34;
if(_0x2585a1){
_0x2585a1=new Promise(function(_0x4c6593,_0x4c6328){
function _0x1a0df3(){
new Date()['getTime']()-_0x3f74f5>=_0x4151ea?_0x4c6328(Error(''+_0x4151ea+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x371a88(_0x27e021,'\x22'+_0x27e021['family']+'\x22'),_0x42843e)['then'](function(_0x1c10a8){
0x1<=_0x1c10a8['length']?_0x4c6593():setTimeout(_0x1a0df3,0x19);

},_0x4c6328);

}_0x1a0df3();

});
var _0x1013e4=new Promise(function(_0x14a914,_0x351473){
_0x3264c7=setTimeout(function(){
_0x351473(Error(''+_0x4151ea+'ms\x20timeout\x20exceeded'));

},_0x4151ea);

});
Promise['race']([_0x1013e4,_0x2585a1])['then'](function(){
clearTimeout(_0x3264c7),_0x3f79e0(_0x27e021);

},_0x3a3592);

}else{
var _0x4e9d46=function(){
function _0xac4419(){
var _0x3da2cb;
if(_0x3da2cb=-0x1!=_0x43cdbf&&-0x1!=_0x55b9dd||-0x1!=_0x43cdbf&&-0x1!=_0x3b2413||-0x1!=_0x55b9dd&&-0x1!=_0x3b2413)(_0x3da2cb=_0x43cdbf!=_0x55b9dd&&_0x43cdbf!=_0x3b2413&&_0x55b9dd!=_0x3b2413)||(null===_0x3e90bc&&(_0x3da2cb=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x3e90bc=!!_0x3da2cb&&(0x218>parseInt(_0x3da2cb[0x1],0xa)||0x218===parseInt(_0x3da2cb[0x1],0xa)&&0xb>=parseInt(_0x3da2cb[0x2],0xa))),_0x3da2cb=_0x3e90bc&&(_0x43cdbf==_0x296fe0&&_0x55b9dd==_0x296fe0&&_0x3b2413==_0x296fe0||_0x43cdbf==_0x5f48ff&&_0x55b9dd==_0x5f48ff&&_0x3b2413==_0x5f48ff||_0x43cdbf==_0x2c41bc&&_0x55b9dd==_0x2c41bc&&_0x3b2413==_0x2c41bc)),_0x3da2cb=!_0x3da2cb;
_0x3da2cb&&(_0x2eb56e['parentNode']&&_0x2eb56e['parentNode']['removeChild'](_0x2eb56e),clearTimeout(_0x3264c7),_0x3f79e0(_0x27e021));

}function _0x4b63e4(){
if(new Date()['getTime']()-_0x3f74f5>=_0x4151ea)_0x2eb56e['parentNode']&&_0x2eb56e['parentNode']['removeChild'](_0x2eb56e),_0x3a3592(Error(''+_0x4151ea+'ms\x20timeout\x20exceeded'));
else{
var _0x4f88ff=document['hidden'];
if(!0x0===_0x4f88ff||void 0x0===_0x4f88ff)_0x43cdbf=_0x1a922e['a']['offsetWidth'],_0x55b9dd=_0x4f9b94['a']['offsetWidth'],_0x3b2413=_0x4c3c72['a']['offsetWidth'],_0xac4419();
_0x3264c7=setTimeout(_0x4b63e4,0x32);

}
}var _0x1a922e=new _0x27c322(_0x42843e),_0x4f9b94=new _0x27c322(_0x42843e),_0x4c3c72=new _0x27c322(_0x42843e),_0x43cdbf=-0x1,_0x55b9dd=-0x1,_0x3b2413=-0x1,_0x296fe0=-0x1,_0x5f48ff=-0x1,_0x2c41bc=-0x1,_0x2eb56e=document['createElement']('div');
_0x2eb56e['dir']='ltr',_0x3f281b(_0x1a922e,_0x371a88(_0x27e021,'sans-serif')),_0x3f281b(_0x4f9b94,_0x371a88(_0x27e021,'serif')),_0x3f281b(_0x4c3c72,_0x371a88(_0x27e021,'monospace')),_0x2eb56e['appendChild'](_0x1a922e['a']),_0x2eb56e['appendChild'](_0x4f9b94['a']),_0x2eb56e['appendChild'](_0x4c3c72['a']),document['body']['appendChild'](_0x2eb56e),_0x296fe0=_0x1a922e['a']['offsetWidth'],_0x5f48ff=_0x4f9b94['a']['offsetWidth'],_0x2c41bc=_0x4c3c72['a']['offsetWidth'],_0x4b63e4(),_0x1a034e(_0x1a922e,function(_0x524749){
_0x43cdbf=_0x524749,_0xac4419();

}),_0x3f281b(_0x1a922e,_0x371a88(_0x27e021,'\x22'+_0x27e021['family']+'\x22,sans-serif')),_0x1a034e(_0x4f9b94,function(_0x53c339){
_0x55b9dd=_0x53c339,_0xac4419();

}),_0x3f281b(_0x4f9b94,_0x371a88(_0x27e021,'\x22'+_0x27e021['family']+'\x22,serif')),_0x1a034e(_0x4c3c72,function(_0x1ed0be){
_0x3b2413=_0x1ed0be,_0xac4419();

}),_0x3f281b(_0x4c3c72,_0x371a88(_0x27e021,'\x22'+_0x27e021['family']+'\x22,monospace'));

};
document['body']?_0x4e9d46():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x2cb1b5(){
document['removeEventListener']('DOMContentLoaded',_0x2cb1b5),_0x4e9d46();

}):document['attachEvent']('onreadystatechange',function _0x22895e(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x22895e),_0x4e9d46();

});

}
});

},'object'===typeof module?module['exports']=_0x5e326e:(window['FontFaceObserver']=_0x5e326e,window['FontFaceObserver']['prototype']['load']=_0x5e326e['prototype']['load']),ig['Loader']['inject']({
'_parent':!0x1,'fonts':['porkys'],'load':function(){
this['_parent']=this['parent'];
for(var _0xecbbed=[],_0x4a7635=0x0;
_0x4a7635<this['fonts']['length'];
_0x4a7635++){
var _0x4fed79=new FontFaceObserver(this['fonts'][_0x4a7635]);
_0xecbbed['push'](_0x4fed79['load']());

}Promise['all'](_0xecbbed)['then'](this['loadParent']['bind'](this));

},'loadParent':function(){
this['_parent']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font-loaded-test')['defines'](function(){
ig['FontLoadedTest']=ig['Class']['extend']({
'testFont':function(_0x35cb49){
function _0x107c70(_0x5d330d){
return _0x4c188b['clearRect'](0x0,0x0,_0x24b04c['width'],_0x24b04c['height']),_0x4c188b['fillStyle']='rgba(0,0,0,1.0)',_0x4c188b['fillRect'](0x0,0x0,0x28,0x28),_0x4c188b['font']='20px\x20'+_0x5d330d,_0x4c188b['textBaseline']='top',_0x4c188b['fillStyle']='rgba(255,255,255,1.0)',_0x4c188b['fillText']('a',0x12,0x5),_0x4c188b['getImageData'](0x0,0x0,0x28,0x28);

}var _0x40248d='arial';
ig['ua']['ios']&&(_0x40248d='times');
if(_0x35cb49['toLowerCase']()==_0x40248d)return!0x0;
var _0x24b04c=ig['$new']('canvas');
_0x24b04c['width']=0x28,_0x24b04c['height']=0x28;
var _0x4c188b=_0x24b04c['getContext']('2d');
_0x35cb49=_0x107c70(_0x35cb49+','+_0x40248d);
for(var _0x40248d=_0x107c70(_0x40248d),_0x491211=!0x1,_0x393455=0x0;
_0x393455<_0x35cb49['data']['length'];
_0x393455++)if(_0x35cb49['data'][_0x393455]!=_0x40248d['data'][_0x393455]){
_0x491211=!0x0;
break;

}return!_0x491211?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x5bf37d){
for(var _0x20ebaf=0x0;
_0x20ebaf<this['length'];
++_0x20ebaf)if(this[_0x20ebaf]===_0x5bf37d)return _0x20ebaf;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0xd3b406=[],_0x6efa86=0x0;
_0x6efa86<this['tweens']['length'];
_0x6efa86++)this['tweens'][_0x6efa86]['update'](),this['tweens'][_0x6efa86]['complete']||_0xd3b406['push'](this['tweens'][_0x6efa86]);
this['tweens']=_0xd3b406;

}
},ig['Entity']['prototype']['tween']=function(_0x363330,_0xff421d,_0x2be5b6){
return _0x363330=new ig['Tween'](this,_0x363330,_0xff421d,_0x2be5b6),this['tweens']['push'](_0x363330),_0x363330;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x261caa=0x0;
_0x261caa<this['tweens']['length'];
_0x261caa++)this['tweens'][_0x261caa]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x49812c=0x0;
_0x49812c<this['tweens']['length'];
_0x49812c++)this['tweens'][_0x49812c]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x2f2ac6){
for(var _0x17dbe4=0x0;
_0x17dbe4<this['tweens']['length'];
_0x17dbe4++)this['tweens'][_0x17dbe4]['stop'](_0x2f2ac6);

},ig['Tween']=function(_0x47ddbd,_0x4f053e,_0x16ff1c,_0x26872e){
var _0x3d0f8e={

},_0xa9674f={

},_0x453d08={

},_0x449718=0x0,_0xa1f948=!0x1,_0x1dbe38=!0x1,_0x34cf79=!0x1;
this['duration']=_0x16ff1c,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x26872e),this['loopNum']=this['loopCount'],this['chain']=function(_0x59dfd5){
_0x34cf79=_0x59dfd5;

},this['initEnd']=function(_0x2a462c,_0x363799,_0x57098d){
if('object'!==typeof _0x363799[_0x2a462c])_0x57098d[_0x2a462c]=_0x363799[_0x2a462c];
else{
for(subprop in _0x363799[_0x2a462c])_0x57098d[_0x2a462c]||(_0x57098d[_0x2a462c]={

}),this['initEnd'](subprop,_0x363799[_0x2a462c],_0x57098d[_0x2a462c]);

}
},this['initStart']=function(_0xad5e9f,_0x1947b1,_0x56b1a3,_0x4d201a){
if('object'!==typeof _0x56b1a3[_0xad5e9f])'undefined'!==typeof _0x1947b1[_0xad5e9f]&&(_0x4d201a[_0xad5e9f]=_0x56b1a3[_0xad5e9f]);
else{
for(subprop in _0x56b1a3[_0xad5e9f])_0x4d201a[_0xad5e9f]||(_0x4d201a[_0xad5e9f]={

}),'undefined'!==typeof _0x1947b1[_0xad5e9f]&&this['initStart'](subprop,_0x1947b1[_0xad5e9f],_0x56b1a3[_0xad5e9f],_0x4d201a[_0xad5e9f]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x449718=0x0,-0x1==_0x47ddbd['tweens']['indexOf'](this)&&_0x47ddbd['tweens']['push'](this),_0x1dbe38=!0x0,_0xa1f948=new ig['Timer']();
for(var _0x2629c2 in _0x4f053e)this['initEnd'](_0x2629c2,_0x4f053e,_0xa9674f);
for(_0x2629c2 in _0xa9674f)this['initStart'](_0x2629c2,_0xa9674f,_0x47ddbd,_0x3d0f8e),this['initDelta'](_0x2629c2,_0x453d08,_0x47ddbd,_0xa9674f);

},this['initDelta']=function(_0x35af50,_0x3c50f9,_0x3defcd,_0x45955b){
if('object'!==typeof _0x45955b[_0x35af50])_0x3c50f9[_0x35af50]=_0x45955b[_0x35af50]-_0x3defcd[_0x35af50];
else{
for(subprop in _0x45955b[_0x35af50])_0x3c50f9[_0x35af50]||(_0x3c50f9[_0x35af50]={

}),this['initDelta'](subprop,_0x3c50f9[_0x35af50],_0x3defcd[_0x35af50],_0x45955b[_0x35af50]);

}
},this['propUpdate']=function(_0x3844b9,_0x1e7cbb,_0x5c00f5,_0x3c85ab,_0x2bd46){
if('object'!==typeof _0x5c00f5[_0x3844b9])_0x1e7cbb[_0x3844b9]='undefined'!=typeof _0x5c00f5[_0x3844b9]?_0x5c00f5[_0x3844b9]+_0x3c85ab[_0x3844b9]*_0x2bd46:_0x1e7cbb[_0x3844b9];
else{
for(subprop in _0x5c00f5[_0x3844b9])this['propUpdate'](subprop,_0x1e7cbb[_0x3844b9],_0x5c00f5[_0x3844b9],_0x3c85ab[_0x3844b9],_0x2bd46);

}
},this['propSet']=function(_0x13ab66,_0x1b0fe1,_0x260214){
if('object'!==typeof _0x1b0fe1[_0x13ab66])_0x260214[_0x13ab66]=_0x1b0fe1[_0x13ab66];
else{
for(subprop in _0x1b0fe1[_0x13ab66])_0x260214[_0x13ab66]||(_0x260214[_0x13ab66]={

}),this['propSet'](subprop,_0x1b0fe1[_0x13ab66],_0x260214[_0x13ab66]);

}
},this['update']=function(){
if(!_0x1dbe38)return!0x1;
if(this['delay']){
if(_0xa1f948['delta']()<this['delay'])return;
this['delay']=0x0,_0xa1f948['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x17099e=(_0xa1f948['delta']()+_0x449718)/this['duration'],_0x17099e=0x1<_0x17099e?0x1:_0x17099e,_0x6d6669=this['easing'](_0x17099e);
for(property in _0x453d08)this['propUpdate'](property,_0x47ddbd,_0x3d0f8e,_0x453d08,_0x6d6669);
if(0x1<=_0x17099e){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x34cf79&&_0x34cf79['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x3d0f8e)this['propSet'](property,_0x3d0f8e,_0x47ddbd);
_0x449718=0x0,_0xa1f948['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x17099e={

},_0x6d6669={

},ig['merge'](_0x17099e,_0xa9674f),ig['merge'](_0x6d6669,_0x3d0f8e),ig['merge'](_0x3d0f8e,_0x17099e),ig['merge'](_0xa9674f,_0x6d6669);
for(property in _0xa9674f)this['initDelta'](property,_0x453d08,_0x47ddbd,_0xa9674f);
_0x449718=0x0,_0xa1f948['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0xa1f948&&_0xa1f948['delta']&&(_0x449718+=_0xa1f948['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0xa1f948&&_0xa1f948['reset']&&_0xa1f948['reset']();

},this['stop']=function(_0x4c9631){
_0x4c9631&&(this['loop']=this['complete']=this['paused']=!0x1,_0x449718+=_0x16ff1c,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x3c378e){
return _0x3c378e;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x5e1658){
return _0x5e1658*_0x5e1658;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x1b8a82){
return-_0x1b8a82*(_0x1b8a82-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x484794){
return 0x1>(_0x484794*=0x2)?0.5*_0x484794*_0x484794:-0.5*(--_0x484794*(_0x484794-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x4346ac){
return _0x4346ac*_0x4346ac*_0x4346ac;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x5a3b94){
return--_0x5a3b94*_0x5a3b94*_0x5a3b94+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x50139e){
return 0x1>(_0x50139e*=0x2)?0.5*_0x50139e*_0x50139e*_0x50139e:0.5*((_0x50139e-=0x2)*_0x50139e*_0x50139e+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x4bf1aa){
return _0x4bf1aa*_0x4bf1aa*_0x4bf1aa*_0x4bf1aa;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x42aee7){
return-(--_0x42aee7*_0x42aee7*_0x42aee7*_0x42aee7-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x2619f6){
return 0x1>(_0x2619f6*=0x2)?0.5*_0x2619f6*_0x2619f6*_0x2619f6*_0x2619f6:-0.5*((_0x2619f6-=0x2)*_0x2619f6*_0x2619f6*_0x2619f6-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x4345ce){
return _0x4345ce*_0x4345ce*_0x4345ce*_0x4345ce*_0x4345ce;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x58c946){
return(_0x58c946-=0x1)*_0x58c946*_0x58c946*_0x58c946*_0x58c946+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x484e8b){
return 0x1>(_0x484e8b*=0x2)?0.5*_0x484e8b*_0x484e8b*_0x484e8b*_0x484e8b*_0x484e8b:0.5*((_0x484e8b-=0x2)*_0x484e8b*_0x484e8b*_0x484e8b*_0x484e8b+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x406b97){
return-Math['cos'](_0x406b97*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0xc4c595){
return Math['sin'](_0xc4c595*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x3e0fd6){
return-0.5*(Math['cos'](Math['PI']*_0x3e0fd6)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x4d9c4a){
return 0x0==_0x4d9c4a?0x0:Math['pow'](0x2,0xa*(_0x4d9c4a-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x409f68){
return 0x1==_0x409f68?0x1:-Math['pow'](0x2,-0xa*_0x409f68)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x809d4d){
return 0x0==_0x809d4d?0x0:0x1==_0x809d4d?0x1:0x1>(_0x809d4d*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x809d4d-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x809d4d-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x25fa06){
return-(Math['sqrt'](0x1-_0x25fa06*_0x25fa06)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x2ed4a0){
return Math['sqrt'](0x1- --_0x2ed4a0*_0x2ed4a0);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x2134f8){
return 0x1>(_0x2134f8/=0.5)?-0.5*(Math['sqrt'](0x1-_0x2134f8*_0x2134f8)-0x1):0.5*(Math['sqrt'](0x1-(_0x2134f8-=0x2)*_0x2134f8)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x550669){
var _0x1b065b,_0xd1fadb=0.1,_0x2d4f20=0.4;
if(0x0==_0x550669)return 0x0;
if(0x1==_0x550669)return 0x1;
return _0x2d4f20||(_0x2d4f20=0.3),!_0xd1fadb||0x1>_0xd1fadb?(_0xd1fadb=0x1,_0x1b065b=_0x2d4f20/0x4):_0x1b065b=_0x2d4f20/(0x2*Math['PI'])*Math['asin'](0x1/_0xd1fadb),-(_0xd1fadb*Math['pow'](0x2,0xa*(_0x550669-=0x1))*Math['sin'](0x2*(_0x550669-_0x1b065b)*Math['PI']/_0x2d4f20));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x32dfe4){
var _0x5de366,_0x2164d0=0.1,_0xae6150=0.4;
if(0x0==_0x32dfe4)return 0x0;
if(0x1==_0x32dfe4)return 0x1;
return _0xae6150||(_0xae6150=0.3),!_0x2164d0||0x1>_0x2164d0?(_0x2164d0=0x1,_0x5de366=_0xae6150/0x4):_0x5de366=_0xae6150/(0x2*Math['PI'])*Math['asin'](0x1/_0x2164d0),_0x2164d0*Math['pow'](0x2,-0xa*_0x32dfe4)*Math['sin'](0x2*(_0x32dfe4-_0x5de366)*Math['PI']/_0xae6150)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x21e866){
var _0x561cf7,_0x30e32e=0.1,_0x43f04c=0.4;
if(0x0==_0x21e866)return 0x0;
if(0x1==_0x21e866)return 0x1;
return _0x43f04c||(_0x43f04c=0.3),!_0x30e32e||0x1>_0x30e32e?(_0x30e32e=0x1,_0x561cf7=_0x43f04c/0x4):_0x561cf7=_0x43f04c/(0x2*Math['PI'])*Math['asin'](0x1/_0x30e32e),0x1>(_0x21e866*=0x2)?-0.5*_0x30e32e*Math['pow'](0x2,0xa*(_0x21e866-=0x1))*Math['sin'](0x2*(_0x21e866-_0x561cf7)*Math['PI']/_0x43f04c):0.5*_0x30e32e*Math['pow'](0x2,-0xa*(_0x21e866-=0x1))*Math['sin'](0x2*(_0x21e866-_0x561cf7)*Math['PI']/_0x43f04c)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x529698){
return _0x529698*_0x529698*(2.70158*_0x529698-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x57fbdb){
return(_0x57fbdb-=0x1)*_0x57fbdb*(2.70158*_0x57fbdb+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x2e7e84){
return 0x1>(_0x2e7e84*=0x2)?0.5*_0x2e7e84*_0x2e7e84*(3.5949095*_0x2e7e84-2.5949095):0.5*((_0x2e7e84-=0x2)*_0x2e7e84*(3.5949095*_0x2e7e84+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x260343){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x260343);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x2cfe12){
return(_0x2cfe12/=0x1)<0x1/2.75?7.5625*_0x2cfe12*_0x2cfe12:_0x2cfe12<0x2/2.75?7.5625*(_0x2cfe12-=1.5/2.75)*_0x2cfe12+0.75:_0x2cfe12<2.5/2.75?7.5625*(_0x2cfe12-=2.25/2.75)*_0x2cfe12+0.9375:7.5625*(_0x2cfe12-=2.625/2.75)*_0x2cfe12+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x329adf){
return 0.5>_0x329adf?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x329adf):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x329adf-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x508e93,_0x31aa68){
var _0x542bde=_0x508e93['length']-0x1,_0x109cba=_0x542bde*_0x31aa68,_0x459034=Math['floor'](_0x109cba),_0xc03862=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x31aa68?_0xc03862(_0x508e93[0x0],_0x508e93[0x1],_0x109cba):0x1<_0x31aa68?_0xc03862(_0x508e93[_0x542bde],_0x508e93[_0x542bde-0x1],_0x542bde-_0x109cba):_0xc03862(_0x508e93[_0x459034],_0x508e93[_0x459034+0x1>_0x542bde?_0x542bde:_0x459034+0x1],_0x109cba-_0x459034);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x1c13a2){
this['standing']=!0x1,_0x1c13a2['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x1c13a2['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x1c13a2['collision']['slope']){
var _0x4760d6=_0x1c13a2['collision']['slope'];
if(0x0<this['bounciness']){
var _0xd29237=this['vel']['x']*_0x4760d6['nx']+this['vel']['y']*_0x4760d6['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x4760d6['nx']*_0xd29237)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x4760d6['ny']*_0xd29237)*this['bounciness'];

}else _0xd29237=(this['vel']['x']*_0x4760d6['x']+this['vel']['y']*_0x4760d6['y'])/(_0x4760d6['x']*_0x4760d6['x']+_0x4760d6['y']*_0x4760d6['y']),this['vel']['x']=_0x4760d6['x']*_0xd29237,this['vel']['y']=_0x4760d6['y']*_0xd29237,_0x4760d6=Math['atan2'](_0x4760d6['x'],_0x4760d6['y']),_0x4760d6>this['slopeStanding']['min']&&_0x4760d6<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x1c13a2['pos']['x'],this['pos']['y']=_0x1c13a2['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x43adc9){
for(var _0x5055ca=0x0;
_0x5055ca<this['length'];
++_0x5055ca)if(this[_0x5055ca]===_0x43adc9)return _0x5055ca;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x398bd1){
this['_tweens']['push'](_0x398bd1);

},'remove':function(_0x5768ca){
_0x5768ca=this['_tweens']['indexOf'](_0x5768ca),-0x1!==_0x5768ca&&this['_tweens']['splice'](_0x5768ca,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x535ab8=0x0,_0x545884=null;
_0x535ab8<this['_tweens']['length'];
)_0x545884=this['_tweens'][_0x535ab8],_0x545884['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x545884),_0x545884['pause']()),_0x535ab8++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x46f07c=0x0;
_0x46f07c<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x46f07c]['resume'](),_0x46f07c++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x4d21c6,_0x4cef31){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x3eea2d=0x0;
for(_0x4d21c6=void 0x0!==_0x4d21c6?_0x4d21c6:ig['game']['tweens']['now']();
_0x3eea2d<this['_tweens']['length'];
)this['_tweens'][_0x3eea2d]['update'](_0x4d21c6)||_0x4cef31?_0x3eea2d++:this['_tweens']['splice'](_0x3eea2d,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x118eb6){
this['_object']=_0x118eb6;

},'to':function(_0x100aa7,_0x3f5c50){
return this['_valuesEnd']=_0x100aa7,void 0x0!==_0x3f5c50&&(this['_duration']=_0x3f5c50),this;

},'start':function(_0x49be87){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x49be87?_0x49be87:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x2db497 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x2db497]instanceof Array){
if(0x0===this['_valuesEnd'][_0x2db497]['length'])continue;
this['_valuesEnd'][_0x2db497]=[this['_object'][_0x2db497]]['concat'](this['_valuesEnd'][_0x2db497]);

}void 0x0!==this['_object'][_0x2db497]&&(this['_valuesStart'][_0x2db497]=this['_object'][_0x2db497],!0x1===this['_valuesStart'][_0x2db497]instanceof Array&&(this['_valuesStart'][_0x2db497]*=0x1),this['_valuesStartRepeat'][_0x2db497]=this['_valuesStart'][_0x2db497]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0xa62e56=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0xa62e56,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x923115=0x0,_0x4415c0=this['_chainedTweens']['length'];
_0x923115<_0x4415c0;
_0x923115++)this['_chainedTweens'][_0x923115]['stop']();

},'delay':function(_0x14663b){
return this['_delayTime']=_0x14663b,this;

},'repeat':function(_0x5bb518){
return this['_repeat']=_0x5bb518,this;

},'repeatDelay':function(_0x2691d9){
return this['_repeatDelayTime']=_0x2691d9,this;

},'yoyo':function(_0x10567e){
return this['_yoyo']=_0x10567e,this;

},'easing':function(_0x4e2fde){
return this['_easingFunction']=_0x4e2fde,this;

},'interpolation':function(_0x1516b3){
return this['_interpolationFunction']=_0x1516b3,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x52d6d5){
return this['_onStartCallback']=_0x52d6d5,this;

},'onUpdate':function(_0x2279cc){
return this['_onUpdateCallback']=_0x2279cc,this;

},'onComplete':function(_0x247635){
return this['_onCompleteCallback']=_0x247635,this;

},'onStop':function(_0x28ae7f){
return this['_onStopCallback']=_0x28ae7f,this;

},'onPause':function(_0x35e90e){
return this['_onPauseCallback']=_0x35e90e,this;

},'onResume':function(_0x287496){
return this['_onResumeCallback']=_0x287496,this;

},'update':function(_0x90f9a7){
var _0x169487,_0x4b3e6d,_0x3f11a4;
if(_0x90f9a7<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x4b3e6d=(_0x90f9a7-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x4b3e6d=0x1<_0x4b3e6d?0x1:_0x4b3e6d,_0x3f11a4=this['_easingFunction'](_0x4b3e6d);
for(_0x169487 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x169487]){
var _0x3eb47e=this['_valuesStart'][_0x169487]||0x0,_0x2d71fc=this['_valuesEnd'][_0x169487];
_0x2d71fc instanceof Array?this['_object'][_0x169487]=this['_interpolationFunction'](_0x2d71fc,_0x3f11a4):('string'===typeof _0x2d71fc&&(_0x2d71fc='+'===_0x2d71fc['charAt'](0x0)||'-'===_0x2d71fc['charAt'](0x0)?_0x3eb47e+parseFloat(_0x2d71fc):parseFloat(_0x2d71fc)),'number'===typeof _0x2d71fc&&(this['_object'][_0x169487]=_0x3eb47e+(_0x2d71fc-_0x3eb47e)*_0x3f11a4));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x3f11a4);
if(0x1===_0x4b3e6d){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x169487 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x169487]&&(this['_valuesStartRepeat'][_0x169487]=_valuesStartRepeat[_0x169487]+parseFloat(_valuesEnd[_0x169487])),this['_yoyo']&&(_0x4b3e6d=this['_valuesStartRepeat'][_0x169487],this['_valuesStartRepeat'][_0x169487]=this['_valuesEnd'][_0x169487],this['_valuesEnd'][_0x169487]=_0x4b3e6d),this['_valuesStart'][_0x169487]=this['_valuesStartRepeat'][_0x169487];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x90f9a7+this['_repeatDelayTime']:_0x90f9a7+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x90f9a7=0x0;
for(_0x169487=this['_chainedTweens']['length'];
_0x90f9a7<_0x169487;
_0x90f9a7++)this['_chainedTweens'][_0x90f9a7]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x5e317a=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x4bd2ea,_0x3ec8ba){
var _0x2fef96=_0x4bd2ea['length']-0x1,_0x11815a=_0x2fef96*_0x3ec8ba,_0x5c96a3=Math['floor'](_0x11815a),_0xe37296=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x3ec8ba?_0xe37296(_0x4bd2ea[0x0],_0x4bd2ea[0x1],_0x11815a):0x1<_0x3ec8ba?_0xe37296(_0x4bd2ea[_0x2fef96],_0x4bd2ea[_0x2fef96-0x1],_0x2fef96-_0x11815a):_0xe37296(_0x4bd2ea[_0x5c96a3],_0x4bd2ea[_0x5c96a3+0x1>_0x2fef96?_0x2fef96:_0x5c96a3+0x1],_0x11815a-_0x5c96a3);

},'Bezier':function(_0x3d0f7f,_0xd6f805){
for(var _0x159d8b=0x0,_0x201aa2=_0x3d0f7f['length']-0x1,_0x433ecb=Math['pow'],_0x12a007=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x377630=0x0;
_0x377630<=_0x201aa2;
_0x377630++)_0x159d8b+=_0x433ecb(0x1-_0xd6f805,_0x201aa2-_0x377630)*_0x433ecb(_0xd6f805,_0x377630)*_0x3d0f7f[_0x377630]*_0x12a007(_0x201aa2,_0x377630);
return _0x159d8b;

},'CatmullRom':function(_0x2365c8,_0x301f9c){
var _0x8eead8=_0x2365c8['length']-0x1,_0x300c47=_0x8eead8*_0x301f9c,_0x2448d6=Math['floor'](_0x300c47),_0x5cbcba=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x2365c8[0x0]===_0x2365c8[_0x8eead8]?(0x0>_0x301f9c&&(_0x2448d6=Math['floor'](_0x300c47=_0x8eead8*(0x1+_0x301f9c))),_0x5cbcba(_0x2365c8[(_0x2448d6-0x1+_0x8eead8)%_0x8eead8],_0x2365c8[_0x2448d6],_0x2365c8[(_0x2448d6+0x1)%_0x8eead8],_0x2365c8[(_0x2448d6+0x2)%_0x8eead8],_0x300c47-_0x2448d6)):0x0>_0x301f9c?_0x2365c8[0x0]-(_0x5cbcba(_0x2365c8[0x0],_0x2365c8[0x0],_0x2365c8[0x1],_0x2365c8[0x1],-_0x300c47)-_0x2365c8[0x0]):0x1<_0x301f9c?_0x2365c8[_0x8eead8]-(_0x5cbcba(_0x2365c8[_0x8eead8],_0x2365c8[_0x8eead8],_0x2365c8[_0x8eead8-0x1],_0x2365c8[_0x8eead8-0x1],_0x300c47-_0x8eead8)-_0x2365c8[_0x8eead8]):_0x5cbcba(_0x2365c8[_0x2448d6?_0x2448d6-0x1:0x0],_0x2365c8[_0x2448d6],_0x2365c8[_0x8eead8<_0x2448d6+0x1?_0x8eead8:_0x2448d6+0x1],_0x2365c8[_0x8eead8<_0x2448d6+0x2?_0x8eead8:_0x2448d6+0x2],_0x300c47-_0x2448d6);

},'Utils':{
'Linear':function(_0x42feed,_0x2bf6c8,_0x737f05){
return(_0x2bf6c8-_0x42feed)*_0x737f05+_0x42feed;

},'Bernstein':function(_0x1e3edc,_0x5a719d){
var _0x542e48=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x542e48(_0x1e3edc)/_0x542e48(_0x5a719d)/_0x542e48(_0x1e3edc-_0x5a719d);

},'Factorial':function(_0x7fcfbe){
var _0x50302a=0x1;
if(_0x5e317a[_0x7fcfbe])return _0x5e317a[_0x7fcfbe];
for(var _0x8a407d=_0x7fcfbe;
0x1<_0x8a407d;
_0x8a407d--)_0x50302a*=_0x8a407d;
return _0x5e317a[_0x7fcfbe]=_0x50302a;

},'CatmullRom':function(_0x5dac46,_0x30b1f7,_0x29335b,_0x4ea4a2,_0x1b68f6){
_0x5dac46=0.5*(_0x29335b-_0x5dac46),_0x4ea4a2=0.5*(_0x4ea4a2-_0x30b1f7);
var _0x169c9f=_0x1b68f6*_0x1b68f6;
return(0x2*_0x30b1f7-0x2*_0x29335b+_0x5dac46+_0x4ea4a2)*_0x1b68f6*_0x169c9f+(-0x3*_0x30b1f7+0x3*_0x29335b-0x2*_0x5dac46-_0x4ea4a2)*_0x169c9f+_0x5dac46*_0x1b68f6+_0x30b1f7;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x4870e8=getQueryVariable('webview');
if(_0x4870e8)switch(_0x4870e8){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x4870e8=getQueryVariable('debug'))switch(_0x4870e8){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x1ea205,_0x2fd7fc){
this['game']=_0x1ea205,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x2fd7fc);

},'loadLevel':function(_0x3deaca){
for(var _0x159cb0 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x119f3f=ig['domHandler']['getElementById']('#'+_0x159cb0);
ig['domHandler']['hide'](_0x119f3f);

}return this['currentLevel']=_0x3deaca,this['game']['loadLevel'](this['levels'][_0x3deaca]),!0x0;

},'loadLevelWithoutEntities':function(_0x45272f){
return this['currentLevel']=_0x45272f,this['game']['loadLevelWithoutEntities'](this['levels'][_0x45272f]),!0x0;

},'append':function(_0x5a1f36){
return newLevels=[],'object'===typeof _0x5a1f36?(_0x5a1f36['constructor']===[]['constructor']?newLevels=_0x5a1f36:newLevels[0x0]=_0x5a1f36,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x125cde){
var _0x3d4ca6=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x125cde&&(_0x3d4ca6=i);
return 0x0<=_0x3d4ca6?this['loadLevel'](_0x3d4ca6):!0x1;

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

},'isSet':function(_0x127845){
return null!==this['get'](_0x127845);

},'initUnset':function(_0x37fa90,_0x3100c2){
null===this['get'](_0x37fa90)&&this['set'](_0x37fa90,_0x3100c2);

},'get':function(_0x38a76a){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x38a76a));

}catch(_0x19fbde){
return window['localStorage']['getItem'](_0x38a76a);

}
},'getInt':function(_0x3d2400){
return~~this['get'](_0x3d2400);

},'getFloat':function(_0x17b59e){
return parseFloat(this['get'](_0x17b59e));

},'getBool':function(_0x535305){
return!!this['get'](_0x535305);

},'key':function(_0x31d4ce){
return this['isCapable']()?window['localStorage']['key'](_0x31d4ce):null;

},'set':function(_0x1b0fdb,_0xfcbe35){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x1b0fdb,JSON['stringify'](_0xfcbe35));

}catch(_0x45025b){
console['log'](_0x45025b);

}
},'setHighest':function(_0x787417,_0x19a609){
_0x19a609>this['getFloat'](_0x787417)&&this['set'](_0x787417,_0x19a609);

},'remove':function(_0x4f3ca0){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x4f3ca0);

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

}catch(_0x24714c){

}
},'requestFullscreen':function(){
var _0x152563=document['documentElement'];
_0x152563['requestFullscreen']?_0x152563['requestFullscreen']():_0x152563['webkitRequestFullscreen']?_0x152563['webkitRequestFullscreen']():_0x152563['mozRequestFullScreen']?_0x152563['mozRequestFullScreen']():_0x152563['msRequestFullscreen']?_0x152563['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x44ec4d){
var _0x598237=ig['Fullscreen']['divs'],_0x1c63c0;
for(_0x1c63c0 in _0x598237)_0x598237=ig['domHandler']['getElementById']('#'+_0x1c63c0),ig['domHandler']['hide'](_0x598237);
return this['parent'](_0x44ec4d);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x33abee=ig['Fullscreen']['divs'],_0x59dd3d;
for(_0x59dd3d in _0x33abee){
var _0xb4ad3a=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x5bcc48=ig['domHandler']['getElementById']('#'+_0x59dd3d),_0x1dbefa=_0x33abee[_0x59dd3d]['entity_pos_x'],_0x4e0e50=_0x33abee[_0x59dd3d]['entity_pos_y'],_0x2d8c35=_0x33abee[_0x59dd3d]['width'],_0x487489=_0x33abee[_0x59dd3d]['height'],_0x55af65=ig['domHandler']['getElementById']('#canvas'),_0x55af65=ig['domHandler']['getOffsets'](_0x55af65);
ig['domHandler']['css'](_0x5bcc48,{
'float':'left','position':'absolute','left':Math['floor'](_0x55af65['left']+_0x1dbefa*_0xb4ad3a)+'px','top':Math['floor'](_0x55af65['top']+_0x4e0e50*_0xb4ad3a)+'px','width':Math['floor'](_0x2d8c35*_0xb4ad3a)+'px','height':Math['floor'](_0x487489*_0xb4ad3a)+'px','z-index':0x3
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0x96,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x1a2198,_0x5d5ea0,_0xfc88ed){
this['parent'](_0x1a2198,_0x5d5ea0,_0xfc88ed),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'kill':function(){
this['parent']();

},'destroy':function(){
this['identifier']='fullscreen-button-layer';
var _0x2b5205=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x2b5205&&ig['domHandler']['css'](_0x2b5205,{
'position':'absolute','left':0x0,'top':0x0,'width':0x0,'height':0x0
});

},'initSize':function(){
this['size']['x']=this['enterImage']['width'],this['size']['y']=this['enterImage']['height'],this['createClickableLayer'](),this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x591cb0=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x591cb0?(ig['domHandler']['show'](_0x591cb0),ig['domHandler']['attr'](_0x591cb0,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x146fd0,_0x2e795e){
_0x146fd0=this['pos']['x'],_0x2e795e=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']===_0x146fd0&&this['prevPos']['y']===_0x2e795e)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x146fd0,this['prevPos']['y']=_0x2e795e);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x25577f=this['identifier'],_0x53213c=this['invisImagePath'],_0x884d1e=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x884d1e,'id',_0x25577f),ig['domHandler']['attr'](_0x884d1e,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x2b20dc=ig['domHandler']['create']('a'),_0x2cceaa=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x2cceaa,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x2cceaa,'src',_0x53213c),_0x53213c=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x21b486=ig['domHandler']['getElementById']('#canvas'),_0x884bb5=ig['domHandler']['getOffsets'](_0x21b486),_0x21b486=_0x884bb5['left'],_0x884bb5=_0x884bb5['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x21b486=Math['floor'](_0x21b486+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x884bb5=Math['floor'](_0x884bb5+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x2d88cb=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x53213c=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x21b486=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x884bb5=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2d88cb=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x53213c=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x21b486=ig['domHandler']['getElementById']('#canvas'),_0x884bb5=ig['domHandler']['getOffsets'](_0x21b486),_0x21b486=_0x884bb5['left'],_0x884bb5=_0x884bb5['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x21b486=Math['floor'](_0x21b486+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x884bb5=Math['floor'](_0x884bb5+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2d88cb=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x53213c=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x21b486=Math['floor'](_0x21b486+this['pos']['x']*_0x53213c)+'px',_0x884bb5=Math['floor'](_0x884bb5+this['pos']['y']*_0x53213c)+'px',_0x2d88cb=Math['floor'](this['size']['x']*_0x53213c)+'px',_0x53213c=Math['floor'](this['size']['y']*_0x53213c)+'px');
ig['domHandler']['css'](_0x884d1e,{
'float':'left','position':'absolute','left':_0x21b486,'top':_0x884bb5,'width':_0x2d88cb,'height':_0x53213c,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x884d1e,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x2b20dc,_0x2cceaa),ig['domHandler']['appendChild'](_0x884d1e,_0x2b20dc),ig['domHandler']['appendToBody'](_0x884d1e),ig['Fullscreen']['divs'][_0x25577f]={

},ig['Fullscreen']['divs'][_0x25577f]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x25577f]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x25577f]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x25577f]['entity_pos_y']=this['pos']['y'];

},'updateDivPosition':function(){
this['identifier']='fullscreen-button-layer';
var _0x4428eb=ig['domHandler']['getElementById']('#'+this['identifier']),_0x5f3186=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x1e91b3=ig['domHandler']['getElementById']('#canvas'),_0x47db0a=ig['domHandler']['getOffsets'](_0x1e91b3),_0x1e91b3=_0x47db0a['left'],_0x47db0a=_0x47db0a['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x1e91b3=Math['floor'](_0x1e91b3+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x47db0a=Math['floor'](_0x47db0a+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x3bcd06=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5f3186=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x1e91b3=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x47db0a=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3bcd06=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5f3186=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x1e91b3=ig['domHandler']['getElementById']('#canvas'),_0x47db0a=ig['domHandler']['getOffsets'](_0x1e91b3),_0x1e91b3=_0x47db0a['left'],_0x47db0a=_0x47db0a['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x1e91b3=Math['floor'](_0x1e91b3+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x47db0a=Math['floor'](_0x47db0a+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3bcd06=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5f3186=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x1e91b3=Math['floor'](_0x1e91b3+this['pos']['x']*_0x5f3186)+'px',_0x47db0a=Math['floor'](_0x47db0a+this['pos']['y']*_0x5f3186)+'px',_0x3bcd06=Math['floor'](this['size']['x']*_0x5f3186)+'px',_0x5f3186=Math['floor'](this['size']['y']*_0x5f3186)+'px');
_0x4428eb&&ig['domHandler']['css'](_0x4428eb,{
'float':'left','position':'absolute','left':_0x1e91b3,'top':_0x47db0a,'width':_0x3bcd06,'height':_0x5f3186,'z-index':0x3
});

}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x542024,_0x531b7d,_0x9e1276,_0x785dc2){
this['r']=_0x542024||0x0,this['g']=_0x531b7d||0x0,this['b']=_0x9e1276||0x0,this['a']=_0x785dc2||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x3f55c8=this['r']['toString'](0x10),_0x59a151=this['g']['toString'](0x10),_0x544f77=this['b']['toString'](0x10);
0x2>_0x3f55c8['length'];
)_0x3f55c8='0'+_0x3f55c8;
for(;
0x2>_0x59a151['length'];
)_0x59a151='0'+_0x59a151;
for(;
0x2>_0x544f77['length'];
)_0x544f77='0'+_0x544f77;
return'#'+_0x3f55c8+_0x59a151+_0x544f77;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x551c1f,_0x1d2e76,_0x463fde){
this['parent'](_0x551c1f,_0x1d2e76,_0x463fde),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x551c1f=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x1d2e76=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x551c1f['chain'](_0x1d2e76),_0x551c1f['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x2cca59){
for(k in dynamicClickableEntityDivs)if(k==_0x2cca59)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x203f6b,_0xb2ac67,_0x225a18){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x203f6b)?(ig['game']['showOverlay']([_0x203f6b]),$('#'+_0x203f6b)['find']('[href]')['attr']('href',_0xb2ac67)):this['createClickableOutboundLayer'](_0x203f6b,_0xb2ac67,'media/graphics/misc/invisible.png',_0x225a18));

},'createClickableOutboundLayer':function(_0x2d409e,_0x1baf6a,_0x236bbb,_0x52dabf){
var _0x3041a8=ig['$new']('div');
_0x3041a8['id']=_0x2d409e,document['body']['appendChild'](_0x3041a8),_0x3041a8=$('#'+_0x3041a8['id']),_0x3041a8['css']('float','left'),_0x3041a8['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x557c2b=window['innerHeight']/mobileHeight,_0x25aa01=window['innerWidth']/mobileWidth;
_0x3041a8['css']('left',this['pos']['x']*_0x25aa01),_0x3041a8['css']('top',this['pos']['y']*_0x557c2b),_0x3041a8['css']('width',this['size']['x']*_0x25aa01),_0x3041a8['css']('height',this['size']['y']*_0x557c2b);

}else _0x557c2b=w/0x2-destW/0x2,_0x25aa01=h/0x2-destH/0x2,console['log'](_0x557c2b,_0x25aa01),_0x3041a8['css']('left',_0x557c2b+this['pos']['x']*multiplier),_0x3041a8['css']('top',_0x25aa01+this['pos']['y']*multiplier),_0x3041a8['css']('width',this['size']['x']*multiplier),_0x3041a8['css']('height',this['size']['y']*multiplier);
_0x52dabf?_0x3041a8['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x1baf6a+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x236bbb+'\x27></a>'):_0x3041a8['html']('<a\x20href=\x27'+_0x1baf6a+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x236bbb+'\x27></a>'),dynamicClickableEntityDivs[_0x2d409e]={

},dynamicClickableEntityDivs[_0x2d409e]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x2d409e]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x2d409e]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x2d409e]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.others.marketjs-entity')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityMarketjsEntity=ig['Entity']['extend']({
'idleSheetInfo':null,'scaling':!0x1,'bodyScale':0x1,'init':function(_0x52c003,_0x1c5ced,_0x1ebf0f){
null!=this['idleSheetInfo']&&(this['setSpriteSheet']('idle'),this['setSize']('idle')),this['parent'](_0x52c003,_0x1c5ced,_0x1ebf0f);

},'setSpriteSheet':function(_0x196fd0){
this[_0x196fd0+'Sheet']=new ig['AnimationSheet'](this[_0x196fd0+'SheetInfo']['sheetImage']['path'],this[_0x196fd0+'SheetInfo']['sheetImage']['width']/this[_0x196fd0+'SheetInfo']['sheetX'],this[_0x196fd0+'SheetInfo']['sheetImage']['height']/this[_0x196fd0+'SheetInfo']['sheetY']);

},'setSize':function(_0x52d4a9){
this['size']['x']=this[_0x52d4a9+'SheetInfo']['sheetImage']['width']/this[_0x52d4a9+'SheetInfo']['sheetX'],this['size']['y']=this[_0x52d4a9+'SheetInfo']['sheetImage']['height']/this[_0x52d4a9+'SheetInfo']['sheetY'];

},'update':function(){
this['parent'](),!0x0==this['scaling']&&this['setScale'](this['bodyScale'],this['bodyScale']);

},'setTopMiddlePosition':function(_0x5520e5,_0x3de0e5){
this['pos']['x']=_0x5520e5-this['size']['x']/0x2,this['pos']['y']=_0x3de0e5;

},'getTopMiddlePosition':function(){
var _0xf30d1=new Vector2();
return _0xf30d1['x']=this['pos']['x']+this['size']['x']/0x2,_0xf30d1['y']=this['pos']['y'],_0xf30d1;

},'setMiddlePosition':function(_0x22dd6c,_0x2ae38d){
this['pos']['x']=_0x22dd6c-this['size']['x']/0x2,this['pos']['y']=_0x2ae38d-this['size']['y']/0x2;

},'getMiddlePosition':function(){
var _0x2dae80=new Vector2();
return _0x2dae80['x']=this['pos']['x']+this['size']['x']/0x2,_0x2dae80['y']=this['pos']['y']+this['size']['y']/0x2,_0x2dae80;

},'setBottomMiddlePosition':function(_0x406c5e,_0x508957){
this['pos']['x']=_0x406c5e-this['size']['x']/0x2,this['pos']['y']=_0x508957-this['size']['y'];

},'getBottomMiddlePosition':function(){
var _0x419424=new Vector2();
return _0x419424['x']=this['pos']['x']+this['size']['x']/0x2,_0x419424['y']=this['pos']['y']+this['size']['y'],_0x419424;

},'stringPosition':function(){
return'pos:\x20{
'+this['pos']['x']+',\x20'+this['pos']['y']+'
}';

},'stringSize':function(){
return'size:\x20{
'+this['size']['x']+',\x20'+this['size']['y']+'
}';

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('game.entities.others.marketjs-entity','plugins.data.vector')['defines'](function(){
EntityButton=EntityMarketjsEntity['extend']({
'zIndex':0x0,'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'fillColor':null,'zIndex':0x17318,'originalPos':null,'disable':!0x1,'isClicking':!0x1,'isTweening':!0x1,'init':function(_0x4e85a9,_0x3bd079,_0x96294c){
this['parent'](_0x4e85a9,_0x3bd079,_0x96294c),!ig['global']['wm']&&!isNaN(_0x96294c['zIndex'])&&(this['zIndex']=_0x96294c['zIndex']),_0x4e85a9=Math['floor'](0x100*Math['random']()),_0x3bd079=Math['floor'](0x100*Math['random']()),_0x96294c=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x4e85a9+','+_0x96294c+','+_0x3bd079+',1)',this['scaling']=!0x0;

},'clicked':function(){
this['disable']||ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['buttonClick']);

},'clicking':function(){
throw'no\x20implementation\x20on\x20clicking()';

},'released':function(){
throw'no\x20implementation\x20on\x20released()';

},'disableClick':function(){
this['disable']=!0x0;

},'enableClick':function(){
this['disable']=!0x1;

},'show':function(_0x32ecc0,_0x4eb77f){
this['isTweening']=this['disable']=!0x0,null==_0x32ecc0&&(_0x32ecc0=0.5),this['pos']['x']=this['originalPos']['x'],this['pos']['y']=this['originalPos']['y'],this['bodyScale']=0x0,this['tween']({
'bodyScale':0x1
},_0x32ecc0,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['isTweening']=this['disable']=!0x1,_0x4eb77f?_0x4eb77f():'';

}['bind'](this)
})['start']();

},'hide':function(_0x445a31,_0x1c051e){
this['isTweening']=this['disable']=!0x0,null==_0x445a31&&(_0x445a31=0.5),this['tween']({
'bodyScale':0x0
},_0x445a31,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['isTweening']=this['disable']=!0x1,_0x1c051e?_0x1c051e():'',this['pos']['y']=-0x3e8;

}['bind'](this)
})['start']();

},'setMiddlePosition':function(_0x4cf6f9,_0x37215e){
this['pos']['x']=_0x4cf6f9-this['size']['x']/0x2,this['pos']['y']=_0x37215e-this['size']['y']/0x2,this['originalPos']=new Vector2(this['pos']['x'],this['pos']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x19a880){
this['pos']=new Vector2(_0x19a880['pos']['x'],_0x19a880['pos']['y']),this['size']=new Vector2(_0x19a880['size']['x'],_0x19a880['size']['y']);
var _0x17280f='more-games',_0x36f1b6='www.google.com',_0x220dab=!0x1;
_0x19a880['div_layer_name']&&(_0x17280f=_0x19a880['div_layer_name']),_0x19a880['link']&&(_0x36f1b6=_0x19a880['link']),_0x19a880['newWindow']&&(_0x220dab=_0x19a880['newWindow']),this['createClickableLayer'](_0x17280f,_0x36f1b6,_0x220dab);

},'createClickableLayer':function(_0x5ade9d,_0x5ce4f0,_0x5ef520){
this['identifier']=_0x5ade9d;
var _0x4fb763=ig['domHandler']['getElementById']('#'+_0x5ade9d);
_0x4fb763?(ig['domHandler']['show'](_0x4fb763),ig['domHandler']['attr'](_0x4fb763,'href',_0x5ce4f0)):this['createClickableOutboundLayer'](_0x5ade9d,_0x5ce4f0,this['invisImagePath'],_0x5ef520);

},'update':function(_0x16985c,_0x4d881a){
this['pos']['x']===_0x16985c&&this['pos']['y']===_0x4d881a||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x4b056a,_0x5becf1,_0xc383a1,_0x3a04a5){
var _0x5630eb=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x5630eb,'id',_0x4b056a);
var _0x255d03=ig['domHandler']['create']('a');
_0x3a04a5?(ig['domHandler']['attr'](_0x255d03,'href',_0x5becf1),ig['domHandler']['attr'](_0x255d03,'target','_blank')):ig['domHandler']['attr'](_0x255d03,'href',_0x5becf1),_0x5becf1=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x5becf1,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x5becf1,'src',_0xc383a1),_0xc383a1=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x3a04a5=ig['domHandler']['getElementById']('#canvas'),_0x3a04a5=ig['domHandler']['getOffsets'](_0x3a04a5);
var _0x183f0c=_0x3a04a5['left'],_0x5396d2=_0x3a04a5['top'];
console['log'](_0x3a04a5['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x3a04a5=Math['floor'](_0x183f0c+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5396d2=Math['floor'](_0x5396d2+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x183f0c=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xc383a1=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x3a04a5=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5396d2=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x183f0c=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xc383a1=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x3a04a5=ig['domHandler']['getElementById']('#canvas'),_0x3a04a5=ig['domHandler']['getOffsets'](_0x3a04a5),_0x183f0c=_0x3a04a5['left'],_0x5396d2=_0x3a04a5['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x3a04a5=Math['floor'](_0x183f0c+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5396d2=Math['floor'](_0x5396d2+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x183f0c=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xc383a1=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x3a04a5=Math['floor'](_0x183f0c+this['pos']['x']*_0xc383a1)+'px',_0x5396d2=Math['floor'](_0x5396d2+this['pos']['y']*_0xc383a1)+'px',_0x183f0c=Math['floor'](this['size']['x']*_0xc383a1)+'px',_0xc383a1=Math['floor'](this['size']['y']*_0xc383a1)+'px');
ig['domHandler']['css'](_0x5630eb,{
'float':'left','position':'absolute','left':_0x3a04a5,'top':_0x5396d2,'width':_0x183f0c,'height':_0xc383a1,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x5630eb,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x255d03,_0x5becf1),ig['domHandler']['appendChild'](_0x5630eb,_0x255d03),ig['domHandler']['appendToBody'](_0x5630eb),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x4b056a]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x4b056a]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x4b056a]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x4b056a]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x4b056a]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0xff5353,_0x3b2123,_0xadd912){
this['parent'](_0xff5353,_0x3b2123,_0xadd912);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0xadd912&&_0xadd912['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0xadd912['div_layer_name']?_0xadd912['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x4c58f2=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x4c58f2);

},'hide':function(){
var _0x49fa25=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x49fa25);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x6bc74,_0x25cc4f,_0xc1a0be){
this['parent'](_0x6bc74,_0x25cc4f,_0xc1a0be);
if(_0xc1a0be)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x6bc74=_0xc1a0be['div_layer_name'],console['log']('settings.centralize:',_0xc1a0be['centralize']),_0xc1a0be['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x6bc74='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x6bc74,'centralize':centralize
});

}catch(_0x5f4693){
console['log'](_0x5f4693);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/menu/button-more-games.png',0x166,0x166),'size':{
'x':0x166,'y':0x166
},'zIndex':0x0,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','isTweening':!0x1,'init':function(_0x269e97,_0x3d2aea,_0x3f2d95){
this['parent'](_0x269e97,_0x3d2aea,_0x3f2d95),ig['global']['wm']||(this['div_layer_name']=_0x3f2d95['div_layer_name']?_0x3f2d95['div_layer_name']:'more-games',this['scaling']=!0x0);

},'setButtonLink':function(){
_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']();

},'update':function(){
this['parent']();
var _0x1218bb=ig['game']['io']['mouse']['getPos']();
this['mouseOver']=!ig['ua']['mobile']&&_0x1218bb['x']>=this['pos']['x']&&_0x1218bb['x']<=this['pos']['x']+this['size']['x']&&_0x1218bb['y']>=this['pos']['y']&&_0x1218bb['y']<=this['pos']['y']+this['size']['y']?!0x0:!0x1;

},'show':function(_0x904dbc,_0x7becc6){
this['isTweening']=!0x0,null==_0x904dbc&&(_0x904dbc=0.5),this['pos']['x']=this['originalPos']['x'],this['pos']['y']=this['originalPos']['y'],this['bodyScale']=0x0,this['tween']({
'bodyScale':0x1
},_0x904dbc,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['isTweening']=this['disable']=!0x1,_0x7becc6?_0x7becc6():'';

}['bind'](this)
})['start']();

},'hide':function(_0x16fd12,_0x377495){
this['isTweening']=!0x0,null==_0x16fd12&&(_0x16fd12=0.5),this['tween']({
'bodyScale':0x0
},_0x16fd12,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['isTweening']=this['disable']=!0x1,_0x377495?_0x377495():'',this['pos']['y']=-0x3e8;

}['bind'](this)
})['start']();

},'clicked':function(){
this['parent']();

},'clicking':function(){

},'released':function(){

},'disableClick':function(){
this['parent']();
var _0x6711b5=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x6711b5&&ig['domHandler']['hide'](_0x6711b5);

},'enableClick':function(){
this['parent']();
var _0x117c90=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x117c90&&ig['domHandler']['show'](_0x117c90);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x31b4a1){
this['objectArray']['push'](_0x31b4a1);

},'clickObject':function(_0x2b549b){
this['isFirstPressed']&&'function'==typeof _0x2b549b['clicked']&&(_0x2b549b['clicked'](),this['addToClickedObjectList'](_0x2b549b)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x2b549b['clicking']&&_0x2b549b['clicking'](),this['isReleased']&&'function'==typeof _0x2b549b['released']&&(_0x2b549b['released'](),this['removeFromClickedObjectList'](_0x2b549b));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x1a572f=null,_0x1e7a6d=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x1e7a6d&&(_0x1e7a6d=this['objectArray'][a]['zIndex'],_0x1a572f=this['objectArray'][a]);
if(null!=_0x1a572f)null!=this['hoveringItem']?this['hoveringItem']!=_0x1a572f&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x1a572f['over']&&_0x1a572f['over']()):'function'==typeof _0x1a572f['over']&&_0x1a572f['over'](),this['hoveringItem']=_0x1a572f,this['clickObject'](_0x1a572f),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x1a572f=0x0;
_0x1a572f<this['clickedObjectList']['length'];
_0x1a572f++)_0x1e7a6d=this['clickedObjectList'][_0x1a572f],'function'==typeof _0x1e7a6d['releasedOutside']&&_0x1e7a6d['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x234f65){
this['clickedObjectList']['push'](_0x234f65);

},'removeFromClickedObjectList':function(_0x4eb892){
for(var _0x37ac28=[],_0x260ffb=0x0;
_0x260ffb<this['clickedObjectList']['length'];
_0x260ffb++){
var _0x423d0b=this['clickedObjectList'][_0x260ffb];
_0x423d0b!=_0x4eb892&&_0x37ac28['push'](_0x423d0b);

}this['clickedObjectList']=_0x37ac28;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x4c4cf9,_0x22285c,_0x1ef418){
this['parent'](_0x4c4cf9,_0x22285c,_0x1ef418);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-extended')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityPointerExtended=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x1602e8){
this['objectArray']['push'](_0x1602e8);

},'clickObject':function(_0x8ceb78){
this['isFirstPressed']&&'function'==typeof _0x8ceb78['clicked']&&(_0x8ceb78['clicked'](),this['addToClickedObjectList'](_0x8ceb78)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x8ceb78['clicking']&&_0x8ceb78['clicking'](),this['isReleased']&&'function'==typeof _0x8ceb78['released']&&(_0x8ceb78['released'](),this['removeFromClickedObjectList'](_0x8ceb78));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x15aa61=null,_0x296b31=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x296b31&&(_0x296b31=this['objectArray'][a]['zIndex'],_0x15aa61=this['objectArray'][a]);
if(null!=_0x15aa61)null!=this['hoveringItem']?this['hoveringItem']!=_0x15aa61&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x15aa61['over']&&_0x15aa61['over']()):'function'==typeof _0x15aa61['over']&&_0x15aa61['over'](),this['hoveringItem']=_0x15aa61,this['clickObject'](_0x15aa61),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x296b31=0x0;
_0x296b31<this['clickedObjectList']['length'];
_0x296b31++){
var _0xe037ba=this['clickedObjectList'][_0x296b31];
'function'==typeof _0xe037ba['releasedOutside']&&_0xe037ba['releasedOutside']();

}this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click'),ig['game']['pointerOverButton']=null!=_0x15aa61?_0x15aa61 instanceof EntityButton?!0x0:!0x1:!0x1;

},'addToClickedObjectList':function(_0x25a0dc){
this['clickedObjectList']['push'](_0x25a0dc);

},'removeFromClickedObjectList':function(_0x4d071d){
for(var _0x42766e=[],_0x4ef0a8=0x0;
_0x4ef0a8<this['clickedObjectList']['length'];
_0x4ef0a8++){
var _0x5f49b1=this['clickedObjectList'][_0x4ef0a8];
_0x5f49b1!=_0x4d071d&&_0x42766e['push'](_0x5f49b1);

}this['clickedObjectList']=_0x42766e;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x17d6b1,_0x41ec03,_0x40e50f){
this['parent'](_0x17d6b1,_0x41ec03,_0x40e50f),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x4b7832){
for(k in dynamicClickableEntityDivs)if(k==_0x4b7832)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x26a55f,_0x20d6f4,_0x50b02a){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x26a55f)?(ig['game']['showOverlay']([_0x26a55f]),$('#'+_0x26a55f)['find']('[href]')['attr']('href',_0x20d6f4)):this['createClickableOutboundLayer'](_0x26a55f,_0x20d6f4,'media/graphics/misc/invisible.png',_0x50b02a));

},'createClickableOutboundLayer':function(_0x33bfd2,_0x25c2e4,_0x8282c8,_0x5d9674){
var _0x1d71f9=ig['$new']('div');
_0x1d71f9['id']=_0x33bfd2,document['body']['appendChild'](_0x1d71f9),$('#'+_0x1d71f9['id'])['css']('float','left'),$('#'+_0x1d71f9['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x1d71f9['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x1d71f9['id'])['css']('position','absolute');
var _0x1419af=w/0x2-destW/0x2,_0x43c09c=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x1d71f9['id'])['css']('left',this['pos']['x']),$('#'+_0x1d71f9['id'])['css']('top',this['pos']['y'])):($('#'+_0x1d71f9['id'])['css']('left',_0x1419af+this['pos']['x']*multiplier),$('#'+_0x1d71f9['id'])['css']('top',_0x43c09c+this['pos']['y']*multiplier)),_0x5d9674?$('#'+_0x1d71f9['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x25c2e4+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x8282c8+'\x27></a>'):$('#'+_0x1d71f9['id'])['html']('<a\x20href=\x27'+_0x25c2e4+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x8282c8+'\x27></a>'),dynamicClickableEntityDivs[_0x33bfd2]={

},dynamicClickableEntityDivs[_0x33bfd2]['width']=$('#'+_0x1d71f9['id'])['width'](),dynamicClickableEntityDivs[_0x33bfd2]['height']=$('#'+_0x1d71f9['id'])['height'](),dynamicClickableEntityDivs[_0x33bfd2]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x33bfd2]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x45d89c=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x45d89c['length'];
i++)_0x45d89c[i]!=this&&(_0x45d89c[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x10f991=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x10f991['length'];
i++)_0x10f991[i]!=this&&(_0x10f991[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x5b2fbb,_0xcf3961,_0x53180a){
this['parent'](_0x5b2fbb,_0xcf3961,_0x53180a),console['log']('Opening\x20v1.0.4'),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['logoCacheSize']=Math['round'](0x2*logoSize),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x3fe9af,_0x4eb1bb,_0xad2333,_0x31f015,_0x5ad93e){
return _0x3fe9af={
'x':_0x4eb1bb,'y':_0xad2333,'width':_0x31f015,'height':_0x5ad93e,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x3fe9af
},this['objects']['push'](_0x3fe9af),_0x3fe9af;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x56bb0d=ig['system']['tick'];
_0x56bb0d>0x1/0x3c&&(_0x56bb0d=0x1/0x3c),this['updateLocalTween'](_0x56bb0d),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5ab60d){

}
},'addLocalDelayedCall':function(_0x5a13a0,_0x62bb93){
this['addLocalTweenTo'](null,{

},_0x5a13a0,this['easeNone'],0x0,_0x62bb93);

},'addLocalTweenTo':function(_0x2e1a4a,_0x37d044,_0x1de05e,_0x3664ca,_0x399376,_0x338fe0){
'undefined'==typeof _0x399376&&(_0x399376=0x0),'undefined'==typeof _0x3664ca&&(_0x3664ca=this['easeNone']),'undefined'==typeof _0x338fe0&&(_0x338fe0=null),_0x1de05e={
'obj':_0x2e1a4a,'endProperties':_0x37d044,'duration':_0x1de05e,'easing':_0x3664ca,'delay':_0x399376,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x338fe0
};
for(var _0xb9d929 in _0x37d044)Object['hasOwnProperty']['call'](_0x37d044,_0xb9d929)&&(_0x1de05e['startProperties'][_0xb9d929]=_0x2e1a4a[_0xb9d929],_0x1de05e['deltaProperties'][_0xb9d929]=_0x37d044[_0xb9d929]-_0x2e1a4a[_0xb9d929]);
this['localTweens']['push'](_0x1de05e);

},'updateLocalTween':function(_0x425e96){
for(var _0x5e1f38=0x0;
_0x5e1f38<this['localTweens']['length'];
_0x5e1f38++){
var _0x3e0c3b=this['localTweens'][_0x5e1f38];
if(0x0<_0x3e0c3b['delay'])_0x3e0c3b['delay']-=_0x425e96;
else{
_0x3e0c3b['elapsed']+=_0x425e96;
for(var _0x2474f7 in _0x3e0c3b['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x3e0c3b['deltaProperties'],_0x2474f7)){
var _0x377d69=_0x3e0c3b['deltaProperties'][_0x2474f7],_0x5a0214=_0x3e0c3b['startProperties'][_0x2474f7],_0x5c52c6=_0x3e0c3b['easing'],_0x231eb8=_0x3e0c3b['elapsed']/_0x3e0c3b['duration'];
0x1<_0x231eb8&&(_0x231eb8=0x1),_0x231eb8=_0x5c52c6(_0x231eb8),_0x3e0c3b['obj'][_0x2474f7]=_0x5a0214+_0x377d69*_0x231eb8;

}if(_0x3e0c3b['elapsed']>=_0x3e0c3b['duration']&&(this['localTweens']['splice'](_0x5e1f38,0x1),_0x5e1f38--,_0x3e0c3b['onComplete']))_0x3e0c3b['onComplete']();

}
}
},'quadOut':function(_0xd713aa){
return-_0xd713aa*(_0xd713aa-0x2);

},'quartOut':function(_0x4234b2){
return-(--_0x4234b2*_0x4234b2*_0x4234b2*_0x4234b2-0x1);

},'backOut':function(_0x58ff00){
return(_0x58ff00-=0x1)*_0x58ff00*(2.70158*_0x58ff00+1.70158)+0x1;

},'easeNone':function(_0x3eb1a8){
return _0x3eb1a8;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x1e2ec9=ig['system']['context'];
_0x1e2ec9['fillStyle']='#ffffff',_0x1e2ec9['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x1e2ec9=0x0;
_0x1e2ec9<this['objects']['length'];
_0x1e2ec9++){
var _0xcbf22=this['objects'][_0x1e2ec9];
0x1<_0xcbf22['alpha']&&(_0xcbf22['alpha']=0x1);
if(0x0!=_0xcbf22['scaleX']&&0x0!=_0xcbf22['scaleY']&&0x0<_0xcbf22['alpha'])this[_0xcbf22['drawFunctionName']](_0xcbf22);

}
}
},'drawLogoShield':function(_0xd9192c){
if(!this['logoCanvas']){
this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=this['logoCacheSize'],this['logoCanvas']['height']=this['logoCacheSize'];
var _0x54f5ce=this['logoCanvas']['getContext']('2d'),_0x5a3d9c=this['logoCacheSize'],_0x59497e=this['logoCacheSize'],_0x28827a=0x0,_0x138fbb=0x0;
_0x54f5ce['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x54f5ce['save'](),_0x54f5ce['fillStyle']='#e35026',_0x54f5ce['beginPath'](),_0x54f5ce['moveTo'](_0x28827a+0.06*_0x5a3d9c,_0x138fbb),_0x54f5ce['lineTo'](_0x28827a+0.94*_0x5a3d9c,_0x138fbb),_0x54f5ce['lineTo'](_0x28827a+0.86*_0x5a3d9c,_0x138fbb+0.89*_0x59497e),_0x54f5ce['lineTo'](_0x28827a+0.5*_0x5a3d9c,_0x138fbb+_0x59497e),_0x54f5ce['lineTo'](_0x28827a+0.14*_0x5a3d9c,_0x138fbb+0.89*_0x59497e),_0x54f5ce['closePath'](),_0x54f5ce['fill'](),_0x54f5ce['fillStyle']='#ee652b',_0x54f5ce['beginPath'](),_0x54f5ce['moveTo'](_0x28827a+0.5*_0x5a3d9c,_0x138fbb+0.07*_0x59497e),_0x54f5ce['lineTo'](_0x28827a+0.86*_0x5a3d9c,_0x138fbb+0.07*_0x59497e),_0x54f5ce['lineTo'](_0x28827a+0.79*_0x5a3d9c,_0x138fbb+0.84*_0x59497e),_0x54f5ce['lineTo'](_0x28827a+0.5*_0x5a3d9c,_0x138fbb+0.92*_0x59497e),_0x54f5ce['closePath'](),_0x54f5ce['fill'](),_0x54f5ce['restore']();

}_0x5a3d9c=_0xd9192c['width']*_0xd9192c['scaleX'],_0x59497e=_0xd9192c['height']*_0xd9192c['scaleY'],_0x28827a=ig['system']['width']/0x2+_0xd9192c['x']-_0x5a3d9c/0x2,_0x138fbb=ig['system']['height']/0x2+_0xd9192c['y']-_0x59497e/0x2,_0x54f5ce=ig['system']['context'],_0x54f5ce['globalAlpha']=_0xd9192c['alpha'],_0x54f5ce['drawImage'](this['logoCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0x28827a,_0x138fbb,_0x5a3d9c,_0x59497e),_0x54f5ce['globalAlpha']=0x1;

},'drawLetterM':function(_0x5cab29){
if(!this['mCanvas']){
this['mCanvas']=ig['$new']('canvas'),this['mCanvas']['width']=this['logoCacheSize'],this['mCanvas']['height']=this['logoCacheSize'];
var _0x198b0c=this['mCanvas']['getContext']('2d'),_0x3446e7=this['logoCacheSize'],_0x268c6e=this['logoCacheSize'],_0x33a2d0=0x0,_0x4d1ab1=0x0;
_0x198b0c['save'](),_0x198b0c['fillStyle']='#ffffff',_0x198b0c['beginPath'](),_0x198b0c['moveTo'](_0x33a2d0+0.25*_0x3446e7,_0x4d1ab1+0.2*_0x268c6e),_0x198b0c['lineTo'](_0x33a2d0+0.4*_0x3446e7,_0x4d1ab1+0.2*_0x268c6e),_0x198b0c['lineTo'](_0x33a2d0+0.5*_0x3446e7,_0x4d1ab1+0.37*_0x268c6e),_0x198b0c['lineTo'](_0x33a2d0+0.6*_0x3446e7,_0x4d1ab1+0.2*_0x268c6e),_0x198b0c['lineTo'](_0x33a2d0+0.75*_0x3446e7,_0x4d1ab1+0.2*_0x268c6e),_0x198b0c['lineTo'](_0x33a2d0+0.75*_0x3446e7,_0x4d1ab1+0.7*_0x268c6e),_0x198b0c['lineTo'](_0x33a2d0+0.6*_0x3446e7,_0x4d1ab1+0.7*_0x268c6e),_0x198b0c['lineTo'](_0x33a2d0+0.6*_0x3446e7,_0x4d1ab1+0.45*_0x268c6e),_0x198b0c['lineTo'](_0x33a2d0+0.5*_0x3446e7,_0x4d1ab1+0.63*_0x268c6e),_0x198b0c['lineTo'](_0x33a2d0+0.4*_0x3446e7,_0x4d1ab1+0.45*_0x268c6e),_0x198b0c['lineTo'](_0x33a2d0+0.4*_0x3446e7,_0x4d1ab1+0.7*_0x268c6e),_0x198b0c['lineTo'](_0x33a2d0+0.25*_0x3446e7,_0x4d1ab1+0.7*_0x268c6e),_0x198b0c['closePath'](),_0x198b0c['fill'](),_0x198b0c['restore']();

}_0x198b0c=ig['system']['context'],_0x3446e7=_0x5cab29['width']*_0x5cab29['scaleX'],_0x268c6e=_0x5cab29['height']*_0x5cab29['scaleY'],_0x33a2d0=ig['system']['width']/0x2+_0x5cab29['x']-_0x3446e7/0x2,_0x4d1ab1=ig['system']['height']/0x2+_0x5cab29['y']-_0x268c6e/0x2,_0x198b0c['globalAlpha']=_0x5cab29['alpha'],_0x198b0c['drawImage'](this['mCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0x33a2d0,_0x4d1ab1,_0x3446e7,_0x268c6e),_0x198b0c['globalAlpha']=0x1;

},'drawText':function(_0x3c114f){
if(ig['splashLogoFontLoaded']){
var _0x456982=ig['system']['context'],_0xcd35ad=_0x3c114f['height']*_0x3c114f['scaleY'],_0x5a1f42=ig['system']['width']/0x2+_0x3c114f['x'],_0x24b82a=ig['system']['height']/0x2+_0x3c114f['y'];
_0x456982['save'](),_0x456982['globalAlpha']=_0x3c114f['alpha'],_0x3c114f=Math['round'](0x73/0x98*_0xcd35ad);
var _0x567468=Math['round'](0x3e/0x98*_0xcd35ad);
_0x456982['textAlign']='left',_0x456982['fillStyle']='#316198',_0x456982['font']=_0x3c114f+'px\x20logofont',_0x456982_0x456982['font']=_0x567468+'px\x20logofont',_0x456982['fillText']('HTML5\x20gaming\x20solutions',_0x5a1f42-0.02*_0x567468,_0x24b82a+_0xcd35ad-0.1*_0x567468),_0x456982['globalAlpha']=0x1,_0x456982['restore']();

}
},'drawCover':function(_0x3f84c9){
var _0x4f039d=ig['system']['context'],_0x2f7e13=ig['system']['width']/0x2+_0x3f84c9['x'],_0x25fa53=ig['system']['height']/0x2+_0x3f84c9['y'];
_0x4f039d['save'](),_0x4f039d['globalAlpha']=_0x3f84c9['alpha'],_0x4f039d['fillStyle']='#ffffff',_0x4f039d['fillRect'](_0x2f7e13-ig['system']['width']/0x2,_0x25fa53-this['logoCacheSize']/0x2,ig['system']['width']/0x2,this['logoCacheSize']),_0x4f039d['globalAlpha']=0x1,_0x4f039d['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x2edd1a=function(_0x349494,_0x482301){
document['addEventListener']?_0x349494['addEventListener']('scroll',_0x482301,!0x1):_0x349494['attachEvent']('scroll',_0x482301);

},_0xe1d184=function(_0x5ec92c){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x5ec92c)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x263ca3=function(_0x4aa0de,_0xd75a03){
_0x4aa0de['a']['style']['cssText']='max-width:none;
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
font:'+_0xd75a03+';
';

},_0x536966=function(_0x9ec5fa){
var _0x5604f3=_0x9ec5fa['a']['offsetWidth'],_0x1d9029=_0x5604f3+0x64;
return _0x9ec5fa['f']['style']['width']=_0x1d9029+'px',_0x9ec5fa['c']['scrollLeft']=_0x1d9029,_0x9ec5fa['b']['scrollLeft']=_0x9ec5fa['b']['scrollWidth']+0x64,_0x9ec5fa['g']!==_0x5604f3?(_0x9ec5fa['g']=_0x5604f3,!0x0):!0x1;

},_0xc32eb5=function(_0x1ae308,_0x1d533e){
function _0x312b26(){
var _0x145d04=_0x208257;
_0x536966(_0x145d04)&&_0x145d04['a']['parentNode']&&_0x1d533e(_0x145d04['g']);

}var _0x208257=_0x1ae308;
_0x2edd1a(_0x1ae308['b'],_0x312b26),_0x2edd1a(_0x1ae308['c'],_0x312b26),_0x536966(_0x1ae308);

},_0x24478b=function(_0x5853b0,_0xcb3b2c){
var _0x4620fe=_0xcb3b2c||{

};
this['family']=_0x5853b0,this['style']=_0x4620fe['style']||'normal',this['weight']=_0x4620fe['weight']||'normal',this['stretch']=_0x4620fe['stretch']||'normal';

},_0x50cabb=function(){
return null===_0x5a8cac&&(_0x5a8cac=!!document['fonts']),_0x5a8cac;

},_0x1586a2=function(){
if(null===_0x6c4372){
var _0x580e23=document['createElement']('div');
try{
_0x580e23['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x4bf8c6){

}_0x6c4372=''!==_0x580e23['style']['font'];

}return _0x6c4372;

},_0xb6bfad=function(_0x532ba6,_0x9098d9){
return[_0x532ba6['style'],_0x532ba6['weight'],_0x1586a2()?_0x532ba6['stretch']:'','100px',_0x9098d9]['join']('\x20');

},_0x4931c1=null,_0x2f9b20=null,_0x6c4372=null,_0x5a8cac=null;
_0x24478b['prototype']['load']=function(_0x27e5a3,_0x49cd87){
var _0x3863f0=this,_0x1d5f98=_0x27e5a3||'BESbswy',_0x11399a=0x0,_0x37bac8=_0x49cd87||0xbb8,_0x27682a=new Date()['getTime']();
return new Promise(function(_0x36298a,_0x10b9d6){
var _0x2fd475;
if(_0x2fd475=_0x50cabb())null===_0x2f9b20&&(_0x50cabb()&&/Apple/['test'](window['navigator']['vendor'])?(_0x2fd475=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x2f9b20=!!_0x2fd475&&0x25b>parseInt(_0x2fd475[0x1],0xa)):_0x2f9b20=!0x1),_0x2fd475=!_0x2f9b20;
if(_0x2fd475){
_0x2fd475=new Promise(function(_0x41a5a9,_0xbea3bd){
function _0x10556c(){
new Date()['getTime']()-_0x27682a>=_0x37bac8?_0xbea3bd(Error(''+_0x37bac8+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0xb6bfad(_0x3863f0,'\x22'+_0x3863f0['family']+'\x22'),_0x1d5f98)['then'](function(_0x3ae88f){
0x1<=_0x3ae88f['length']?_0x41a5a9():setTimeout(_0x10556c,0x19);

},_0xbea3bd);

}_0x10556c();

});
var _0x2b95e4=new Promise(function(_0x40b20b,_0x9c373f){
_0x11399a=setTimeout(function(){
_0x9c373f(Error(''+_0x37bac8+'ms\x20timeout\x20exceeded'));

},_0x37bac8);

});
Promise['race']([_0x2b95e4,_0x2fd475])['then'](function(){
clearTimeout(_0x11399a),_0x36298a(_0x3863f0);

},_0x10b9d6);

}else{
var _0x3a4d8b=function(){
function _0xd86a1a(){
var _0x51177d;
if(_0x51177d=-0x1!=_0x570b9b&&-0x1!=_0x18567c||-0x1!=_0x570b9b&&-0x1!=_0x4b55a2||-0x1!=_0x18567c&&-0x1!=_0x4b55a2)(_0x51177d=_0x570b9b!=_0x18567c&&_0x570b9b!=_0x4b55a2&&_0x18567c!=_0x4b55a2)||(null===_0x4931c1&&(_0x51177d=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x4931c1=!!_0x51177d&&(0x218>parseInt(_0x51177d[0x1],0xa)||0x218===parseInt(_0x51177d[0x1],0xa)&&0xb>=parseInt(_0x51177d[0x2],0xa))),_0x51177d=_0x4931c1&&(_0x570b9b==_0x1159ee&&_0x18567c==_0x1159ee&&_0x4b55a2==_0x1159ee||_0x570b9b==_0x3bfeb5&&_0x18567c==_0x3bfeb5&&_0x4b55a2==_0x3bfeb5||_0x570b9b==_0x4a80bc&&_0x18567c==_0x4a80bc&&_0x4b55a2==_0x4a80bc)),_0x51177d=!_0x51177d;
_0x51177d&&(_0x59042a['parentNode']&&_0x59042a['parentNode']['removeChild'](_0x59042a),clearTimeout(_0x11399a),_0x36298a(_0x3863f0));

}function _0x21de01(){
if(new Date()['getTime']()-_0x27682a>=_0x37bac8)_0x59042a['parentNode']&&_0x59042a['parentNode']['removeChild'](_0x59042a),_0x10b9d6(Error(''+_0x37bac8+'ms\x20timeout\x20exceeded'));
else{
var _0x552970=document['hidden'];
if(!0x0===_0x552970||void 0x0===_0x552970)_0x570b9b=_0x3886d5['a']['offsetWidth'],_0x18567c=_0x3dfbf7['a']['offsetWidth'],_0x4b55a2=_0x2a805c['a']['offsetWidth'],_0xd86a1a();
_0x11399a=setTimeout(_0x21de01,0x32);

}
}var _0x3886d5=new _0xe1d184(_0x1d5f98),_0x3dfbf7=new _0xe1d184(_0x1d5f98),_0x2a805c=new _0xe1d184(_0x1d5f98),_0x570b9b=-0x1,_0x18567c=-0x1,_0x4b55a2=-0x1,_0x1159ee=-0x1,_0x3bfeb5=-0x1,_0x4a80bc=-0x1,_0x59042a=document['createElement']('div');
_0x59042a['dir']='ltr',_0x263ca3(_0x3886d5,_0xb6bfad(_0x3863f0,'sans-serif')),_0x263ca3(_0x3dfbf7,_0xb6bfad(_0x3863f0,'serif')),_0x263ca3(_0x2a805c,_0xb6bfad(_0x3863f0,'monospace')),_0x59042a['appendChild'](_0x3886d5['a']),_0x59042a['appendChild'](_0x3dfbf7['a']),_0x59042a['appendChild'](_0x2a805c['a']),document['body']['appendChild'](_0x59042a),_0x1159ee=_0x3886d5['a']['offsetWidth'],_0x3bfeb5=_0x3dfbf7['a']['offsetWidth'],_0x4a80bc=_0x2a805c['a']['offsetWidth'],_0x21de01(),_0xc32eb5(_0x3886d5,function(_0x5ddab9){
_0x570b9b=_0x5ddab9,_0xd86a1a();

}),_0x263ca3(_0x3886d5,_0xb6bfad(_0x3863f0,'\x22'+_0x3863f0['family']+'\x22,sans-serif')),_0xc32eb5(_0x3dfbf7,function(_0x53d9f7){
_0x18567c=_0x53d9f7,_0xd86a1a();

}),_0x263ca3(_0x3dfbf7,_0xb6bfad(_0x3863f0,'\x22'+_0x3863f0['family']+'\x22,serif')),_0xc32eb5(_0x2a805c,function(_0x28d800){
_0x4b55a2=_0x28d800,_0xd86a1a();

}),_0x263ca3(_0x2a805c,_0xb6bfad(_0x3863f0,'\x22'+_0x3863f0['family']+'\x22,monospace'));

};
document['body']?_0x3a4d8b():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x57db5(){
document['removeEventListener']('DOMContentLoaded',_0x57db5),_0x3a4d8b();

}):document['attachEvent']('onreadystatechange',function _0x9c8ead(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x9c8ead),_0x3a4d8b();

});

}
});

},'object'===typeof module?module['exports']=_0x24478b:(window['FontFaceObserver']=_0x24478b,window['FontFaceObserver']['prototype']['load']=_0x24478b['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x24478b=document['createElement']('style'),_0x24478b['type']='text/css',_0x24478b['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x24478b),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-sound')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSound=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x32,'y':0x32
},'mutetest':!0x1,'name':'soundtest','init':function(_0xfccfd6,_0x2d2237,_0x23e70e){
this['parent'](_0xfccfd6,_0x2d2237,_0x23e70e);

},'draw':function(){
this['parent'](),ig['system']['context']['fillRect'](this['pos']['x'],this['pos']['y'],0x32,0x32);

},'clicked':function(){
console['log']('pressed'),this['mutetest']?(console['log']('unmute'),ig['soundHandler']['unmuteAll'](!0x0),this['mutetest']=!0x1):(console['log']('mute'),ig['soundHandler']['muteAll'](!0x0),this['mutetest']=!0x0);

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.test')['requires']('impact.entity')['defines'](function(){
EntityTest=ig['Entity']['extend']({
'zIndex':0x1869f,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'init':function(_0x24079d,_0x5b8b76,_0x1b3b4d){
this['parent'](_0x24079d,_0x5b8b76,_0x1b3b4d);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x5f02c2=ig['system']['context'];
_0x5f02c2['fillStyle']=this['color']['getHex'](),_0x5f02c2['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.test-control')['requires']('impact.entity','game.entities.test')['defines'](function(){
EntityTestControl=ig['Entity']['extend']({
'zIndex':0x1869f,'size':new Vector2(0x14,0x14),'testEnt':null,'tween':null,'init':function(_0x4e29a4,_0x3d47f1,_0x151c90){
this['parent'](_0x4e29a4,_0x3d47f1,_0x151c90),ig['global']['wm']||(ig['game']['testControl']=this,this['initTestCase3']()),ig['game']['spawnEntity'](ig['FullscreenButton'],0x5,0x5,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
});

},'initTestCase1':function(){
this['initTestCase1Initialized']=!0x0,this['testEnt']=ig['game']['spawnEntity'](EntityTest,0xc8,0xc8),this['tweenSlow']=new ig['TweenDef'](this['testEnt']['pos'])['to']({
'x':0x64,'y':0x64
},0x7d0)['easing'](ig['Tween']['Easing']['Bounce']['EaseOut'])['interpolation'](ig['Tween']['Interpolation']['Bezier'])['repeat'](0x2)['yoyo'](!0x0),this['tweenFast']=new ig['TweenDef'](this['testEnt']['pos'])['to']({
'x':0x12c,'y':0x12c
},0x1f4)['repeat'](0x4)['yoyo'](!0x0),this['tweenSlow']['chain'](this['tweenFast']),this['tweenFast']['chain'](this['tweenSlow']),this['tweenFast']['start']();

},'initTestCase2':function(){
this['initTestCase2Initialized']=!0x0,this['coordsTween']=new ig['TweenDef']({
'x':0x0,'y':0x0
})['to']({
'x':0x64,'y':0x64
},0x3e8)['easing'](ig['Tween']['Easing']['Bounce']['EaseInOut'])['onStart'](function(_0x58074d){
console['log']('Start',_0x58074d),this['coordsTween']['pause']();

}['bind'](this))['onUpdate'](function(){
0.5<=this['coordsTween']['_currentElapsed']&&this['coordsTween']['stop']();

}['bind'](this))['onStop'](function(_0x1142bf){
console['log']('Stop',_0x1142bf);

}['bind'](this))['onComplete'](function(_0x5b6f01){
console['log']('Complete',_0x5b6f01);

}['bind'](this))['onPause'](function(_0x6f6d6e){
console['log']('Pause',_0x6f6d6e),this['coordsTween']['resume']();

}['bind'](this))['onResume'](function(_0x38ae2f){
console['log']('Resume',_0x38ae2f);

}['bind'](this))['start']();

},'initTestCase3':function(){
this['initTestCase3Initialized']=!0x0,this['spawnTweenEntity'](),this['spawnTweenControlButtons']();

},'initTestCase4':function(){
this['initTestCase4Initialized']=!0x0,this['testEntityA']=ig['game']['spawnEntity'](EntityTest,0x1c2,0xc8,{
'control':this,'size':new Vector2(0x14,0x28)
}),this['testEntityB']=ig['game']['spawnEntity'](EntityTest,0x1db,0xc8,{
'control':this,'size':new Vector2(0x28,0x14)
}),this['testEntityB']['color']['r']=0xff,this['testEntityB']['color']['g']=0x0,this['testEntityB']['color']['b']=0x0;

},'spawnTweenEntity':function(){
this['tweenEntity']=ig['game']['spawnEntity'](EntityTest,0x37f,0x31,{
'control':this,'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),this['tweenControl']=new ig['TweenDef'](this['tweenEntity']['pos'])['to']({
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
},this['setupTweenControlButtons']();

},'setupTweenControlButtons':function(){
var _0x1994db=null;
for(buttonKey in this['tweenControlButtons'])_0x1994db=this['tweenControlButtons'][buttonKey],_0x1994db['name']=buttonKey,_0x1994db['backgroundColor']=_0x1994db['color']['getStyle'](),_0x1994db['foregroundColor']=_0x1994db['color']['getInvertedColor']()['getStyle'](),_0x1994db['draw']=function(){
ig['system']['context']['fillStyle']=this['backgroundColor'],ig['system']['context']['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']),ig['system']['context']['fillStyle']=this['foregroundColor'],ig['system']['context']['font']='18px\x20Arial',ig['system']['context']['textBaseline']='middle',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText'](this['name'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']);

};
this['tweenControlButtons']['start']['clicked']=function(){
console['log']('start'),this['control']['tweenControl']['start']();

},this['tweenControlButtons']['start']['clicking']=function(){

},this['tweenControlButtons']['start']['released']=function(){

},this['tweenControlButtons']['stop']['clicked']=function(){
console['log']('stop'),this['control']['tweenControl']['stop']();

},this['tweenControlButtons']['stop']['clicking']=function(){

},this['tweenControlButtons']['stop']['released']=function(){

},this['tweenControlButtons']['pause']['clicked']=function(){
console['log']('pause'),this['control']['tweenControl']['pause']();

},this['tweenControlButtons']['pause']['clicking']=function(){

},this['tweenControlButtons']['pause']['released']=function(){

},this['tweenControlButtons']['resume']['clicked']=function(){
console['log']('resume'),this['control']['tweenControl']['resume']();

},this['tweenControlButtons']['resume']['clicking']=function(){

},this['tweenControlButtons']['resume']['released']=function(){

},this['tweenControlButtons']['end']['clicked']=function(){
console['log']('end'),this['control']['tweenControl']['end']();

},this['tweenControlButtons']['end']['clicking']=function(){

},this['tweenControlButtons']['end']['released']=function(){

},this['tweenControlButtons']['pGame']['clicked']=function(){
ig['game']['pauseGame']();

},this['tweenControlButtons']['pGame']['clicking']=function(){

},this['tweenControlButtons']['pGame']['released']=function(){

};

},'update':function(){
this['parent']();

},'draw':function(){
this['parent'](),!0x0===this['testCase3Initialized']&&this['drawTestCase3Info']();

},'drawTestCase3Info':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.test-desktop')['requires']('impact.image','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.buttons.button-sound','game.entities.test-control')['defines'](function(){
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
},LevelTestDesktopResources=[new ig['Image']('media/graphics/backgrounds/desktop/background.jpg')];

}),ig['baked']=!0x0,ig['module']('game.levels.test-mobile')['requires']('impact.image','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.buttons.button-sound')['defines'](function(){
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
}],'layer':[{
'name':'background','width':0x9,'height':0x10,'linkWithCollision':!0x1,'visible':0x1,'tilesetName':'media/graphics/backgrounds/mobile/background.jpg','repeat':!0x1,'preRender':!0x0,'distance':'1','tilesize':0x3c,'foreground':!0x1,'data':[[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9],[0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12],[0x13,0x14,0x15,0x16,0x17,0x18,0x19,0x1a,0x1b],[0x1c,0x1d,0x1e,0x1f,0x20,0x21,0x22,0x23,0x24],[0x25,0x26,0x27,0x28,0x29,0x2a,0x2b,0x2c,0x2d],[0x2e,0x2f,0x30,0x31,0x32,0x33,0x34,0x35,0x36],[0x37,0x38,0x39,0x3a,0x3b,0x3c,0x3d,0x3e,0x3f],[0x40,0x41,0x42,0x43,0x44,0x45,0x46,0x47,0x48],[0x49,0x4a,0x4b,0x4c,0x4d,0x4e,0x4f,0x50,0x51],[0x52,0x53,0x54,0x55,0x56,0x57,0x58,0x59,0x5a],[0x5b,0x5c,0x5d,0x5e,0x5f,0x60,0x61,0x62,0x63],[0x64,0x65,0x66,0x67,0x68,0x69,0x6a,0x6b,0x6c],[0x6d,0x6e,0x6f,0x70,0x71,0x72,0x73,0x74,0x75],[0x76,0x77,0x78,0x79,0x7a,0x7b,0x7c,0x7d,0x7e],[0x7f,0x80,0x81,0x82,0x83,0x84,0x85,0x86,0x87],[0x88,0x89,0x8a,0x8b,0x8c,0x8d,0x8e,0x8f,0x90]]
}]
},LevelTestMobileResources=[new ig['Image']('media/graphics/backgrounds/mobile/background.jpg')];

}),ig['baked']=!0x0,ig['module']('game.entities.menu.game-title')['requires']('game.entities.others.marketjs-entity')['defines'](function(){
EntityGameTitle=EntityMarketjsEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/menu/title.png'),'sheetX':0x1,'sheetY':0x1
},'init':function(_0x3d033a,_0x130b3d,_0x3237b9){
this['parent'](_0x3d033a,_0x130b3d,_0x3237b9),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-play')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityButtonPlay=EntityButton['extend']({
'zIndex':0x0,'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/menu/button-play.png'),'sheetX':0x1,'sheetY':0x1
},'init':function(_0x5874ad,_0x1f939e,_0x32dcdc){
this['parent'](_0x5874ad,_0x1f939e,_0x32dcdc),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0]);

},'clicked':function(){
this['parent'](),!this['disable']&&!this['isClicking']&&!0x1==this['isClicking']&&(this['isClicking']=!0x0,this['tween']({
'bodyScale':0.8
},0.1,{
'onComplete':function(){
this['tween']({
'bodyScale':0x1
},0.1,{
'onComplete':function(){
this['controller']['onBtnPlayClicked'](),this['isClicking']=!0x1;

}['bind'](this)
})['start']();

}['bind'](this)
})['start']());

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-setting')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityButtonSetting=EntityButton['extend']({
'zIndex':0x0,'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/menu/button-settings.png'),'sheetX':0x1,'sheetY':0x1
},'init':function(_0x3d060a,_0x5460e1,_0xcf902){
this['parent'](_0x3d060a,_0x5460e1,_0xcf902),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0]);

},'ready':function(){

},'clicked':function(){
this['parent'](),!this['disable']&&!this['isClicking']&&!0x1==this['isClicking']&&(this['isClicking']=!0x0,this['tween']({
'bodyScale':0.8
},0.1,{
'onComplete':function(){
this['tween']({
'bodyScale':0x1
},0.1,{
'onComplete':function(){
this['controller']['openSettings'](),this['isClicking']=!0x1;

}['bind'](this)
})['start']();

}['bind'](this)
})['start']());

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-home')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityButtonHome=EntityButton['extend']({
'gravityFactor':0x0,'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/common/button-home.png'),'sheetX':0x1,'sheetY':0x1
},'offsetY':0x0,'pointerFocus':!0x1,'init':function(_0x3f26c1,_0x36c764,_0x2b518c){
this['parent'](_0x3f26c1,_0x36c764,_0x2b518c),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0]);

},'update':function(){
this['parent'](),this['pointerCollide']();

},'pointerCollide':function(){
if(!ig['ua']['mobile']&&!ig['game']['easing']){
var _0x190a76=ig['game']['getEntitiesByType'](EntityPointerExtended)[0x0];
if(!this['pointerFocus']||!(this['pos']['x']<=_0x190a76['pos']['x']&&this['pos']['y']<=_0x190a76['pos']['y']&&this['pos']['x']+this['size']['x']>=_0x190a76['pos']['x']&&this['pos']['y']+this['size']['y']+0x5>=_0x190a76['pos']['y']))this['pos']['x']<=_0x190a76['pos']['x']&&this['pos']['y']<=_0x190a76['pos']['y']&&this['pos']['x']+this['size']['x']>=_0x190a76['pos']['x']&&this['pos']['y']+this['size']['y']>=_0x190a76['pos']['y']?this['pointerFocus']||(this['offsetY']=-0x5,this['pointerFocus']=!0x0):this['pointerFocus']&&(this['offsetY']=0x0,this['pointerFocus']=!0x1);

}
},'clicked':function(){
this['parent'](),!0x1==ig['game']['easing']&&(ig['game']['easing']=!0x0,this['tween']({
'bodyScale':0.8
},0.1,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['tween']({
'bodyScale':0x1
},0.1,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
ig['game']['gotoMenu']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']());

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.common.pop-up-settings')['requires']('game.entities.others.marketjs-entity','game.entities.buttons.button','game.entities.buttons.button-home')['defines'](function(){
EntityPopUpSettings=EntityMarketjsEntity['extend']({
'gravityFactor':0x0,'zIndex':0x32,'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/common/settings-window.png'),'sheetX':0x1,'sheetY':0x1
},'titleText':new ig['Image']('media/graphics/sprites/common/settings-text.png'),'titleTextPause':new ig['Image']('media/graphics/sprites/common/paused-text.png'),'iconBgm':new ig['Image']('media/graphics/sprites/common/music-icon.png'),'iconSfx':new ig['Image']('media/graphics/sprites/common/sound-icon.png'),'buttonClose':null,'buttonHome':null,'barBgm':null,'barSfx':null,'init':function(_0x30a97b,_0x486e67,_0x17f6aa){
this['parent'](_0x30a97b,_0x486e67,_0x17f6aa),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0]),this['setMiddlePosition'](_0x17f6aa['controller']['rWidthH'],_0x17f6aa['controller']['rHeightH']),this['pos']['y']+=ig['system']['height'],this['blackBg']=ig['game']['spawnEntity'](EntityBlackBackground,0x0,0x0,{
'controller':this['controller'],'zIndex':this['zIndex']-0x1
}),this['barBgm']=ig['game']['spawnEntity'](EntityPUSettingsBarBgm,ig['system']['width'],ig['system']['height'],{
'controller':this['controller'],'zIndex':this['zIndex']+0x1
}),this['barSfx']=ig['game']['spawnEntity'](EntityPUSettingsBarSfx,ig['system']['width'],ig['system']['height'],{
'controller':this['controller'],'zIndex':this['zIndex']+0x1
}),this['controller']instanceof EntityMenuController?this['buttonClose']=ig['game']['spawnEntity'](EntityPUSettingsButtonClose,ig['system']['width'],ig['system']['height'],{
'controller':this['controller'],'zIndex':this['zIndex']+0x1
}):(this['buttonClose']=ig['game']['spawnEntity'](EntityPUSettingsButtonClose,ig['system']['width'],ig['system']['height'],{
'controller':this['controller'],'zIndex':this['zIndex']+0x1
}),this['buttonHome']=ig['game']['spawnEntity'](EntityButtonHome,ig['system']['width'],ig['system']['height'],{
'controller':this['controller'],'zIndex':this['zIndex']+0x1
}));

},'update':function(){
this['parent'](),this['barBgm']['pos']['x']=this['pos']['x']+9.1*this['size']['x']/0xa-this['barBgm']['size']['x'],this['barBgm']['pos']['y']=this['pos']['y']+0x9*this['size']['y']/0x14-0x1*this['barBgm']['size']['y']/0x2,this['barSfx']['pos']['x']=this['pos']['x']+9.1*this['size']['x']/0xa-this['barSfx']['size']['x'],this['barSfx']['pos']['y']=this['pos']['y']+0xe*this['size']['y']/0x14-0x1*this['barSfx']['size']['y']/0x2,this['controller']instanceof EntityMenuController?this['buttonClose']['pos']['x']=this['pos']['x']+0x1*this['size']['x']/0x2-0x1*this['buttonClose']['size']['x']/0x2:(this['buttonHome']['pos']['x']=this['pos']['x']+0x1*this['size']['x']/0x4-0x1*this['buttonHome']['size']['x']/0x2,this['buttonHome']['pos']['y']=this['pos']['y']+0x1a*this['size']['y']/0x14-0x1*this['buttonHome']['size']['y']/0x2+this['buttonHome']['offsetY'],this['buttonClose']['pos']['x']=this['pos']['x']+0x3*this['size']['x']/0x4-0x1*this['buttonClose']['size']['x']/0x2),this['buttonClose']['pos']['y']=this['pos']['y']+0x1a*this['size']['y']/0x14-0x1*this['buttonClose']['size']['y']/0x2+this['buttonClose']['offsetY'];

},'draw':function(){
var _0x1c7743,_0x5b7b8e;
this['parent'](),ig['system']['context']['save'](),this['controller']instanceof EntityMenuController?(_0x1c7743=this['pos']['x']+0x1*this['size']['x']/0x2-this['titleText']['width']/0x2,_0x5b7b8e=this['pos']['y']+2.6*this['size']['y']/0x14,this['titleText']['draw'](_0x1c7743,_0x5b7b8e)):(_0x1c7743=this['pos']['x']+0x1*this['size']['x']/0x2-this['titleTextPause']['width']/0x2,_0x5b7b8e=this['pos']['y']+2.6*this['size']['y']/0x14,this['titleTextPause']['draw'](_0x1c7743,_0x5b7b8e)),ig['system']['context']['restore']();

},'easeOut':function(){
this['blackBg']['easeOut'](),this['tween']({
'pos':{
'y':this['pos']['y']-ig['system']['height']
}
},0.2,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['pos']['y']+=0x2*ig['system']['height'];

}['bind'](this)
})['start']();

},'easeIn':function(){
this['blackBg']['easeIn'](),this['tween']({
'pos':{
'y':this['pos']['y']-ig['system']['height']
}
},0.2,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
ig['game']['easing']=!0x1;

}['bind'](this)
})['start']();

},'kill':function(){
this['blackBg']['kill'](),this['barBgm']['kill'](),this['barSfx']['kill'](),this['buttonClose']['kill'](),this['buttonHome']['kill'](),this['parent']();

}
}),EntityPUSettingsButtonClose=EntityButton['extend']({
'gravityFactor':0x0,'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/common/button-back.png'),'sheetX':0x1,'sheetY':0x1
},'scaling':!0x0,'offsetY':0x0,'pointerFocus':!0x1,'init':function(_0x6f00af,_0x3418cb,_0x30f3cd){
this['parent'](_0x6f00af,_0x3418cb,_0x30f3cd),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0]);

},'update':function(){
this['parent'](),this['pointerCollide']();

},'pointerCollide':function(){
if(!ig['ua']['mobile']&&!ig['game']['easing']){
var _0x236ace=ig['game']['getEntitiesByType'](EntityPointerExtended)[0x0];
if(!this['pointerFocus']||!(this['pos']['x']<=_0x236ace['pos']['x']&&this['pos']['y']<=_0x236ace['pos']['y']&&this['pos']['x']+this['size']['x']>=_0x236ace['pos']['x']&&this['pos']['y']+this['size']['y']+0x5>=_0x236ace['pos']['y']))this['pos']['x']<=_0x236ace['pos']['x']&&this['pos']['y']<=_0x236ace['pos']['y']&&this['pos']['x']+this['size']['x']>=_0x236ace['pos']['x']&&this['pos']['y']+this['size']['y']>=_0x236ace['pos']['y']?this['pointerFocus']||(this['offsetY']=-0x5,this['pointerFocus']=!0x0):this['pointerFocus']&&(this['offsetY']=0x0,this['pointerFocus']=!0x1);

}
},'clicked':function(){
this['parent'](),!0x1==ig['game']['easing']&&(ig['game']['easing']=!0x0,this['tween']({
'bodyScale':0.8
},0.1,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['tween']({
'bodyScale':0x1
},0.1,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['controller']['closeSettings']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']());

},'clicking':function(){

},'released':function(){

}
}),EntityPUSettingsBar=EntityMarketjsEntity['extend']({
'gravityFactor':0x0,'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/common/bar-1.png'),'sheetX':0x1,'sheetY':0x1
},'bar':new ig['Image']('media/graphics/sprites/common/bar-2.png'),'volume':0x1,'init':function(_0x506a2e,_0x5df49b,_0x9d470a){
this['parent'](_0x506a2e,_0x5df49b,_0x9d470a),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0],!0x0),this['sliderBar']=ig['game']['spawnEntity'](EntityPUSettingsSliderBar,ig['system']['width'],ig['system']['height'],{
'bar':this,'zIndex':this['zIndex']+0x1
});

},'update':function(){
this['parent']();
if(this['move']){
var _0x1598b8=ig['game']['io']['getClickPos']()['x']-this['pos']['x'];
0x0>_0x1598b8?_0x1598b8=0x0:_0x1598b8>this['size']['x']&&(_0x1598b8=this['size']['x']),this['volume']=_0x1598b8/this['size']['x'],ig['input']['released']('click')&&this['sliderBar']['released']();

}this['sliderBar']['setMiddlePosition'](1.1*this['pos']['x']+0.9*this['volume']*this['size']['x'],this['pos']['y']+this['size']['y']/0x2);

},'draw':function(){
this['parent']();
if(0x0<this['volume']){
ig['system']['context']['save']();
var _0xa6a6db=0x64<this['volume']?0x64:this['volume'];
ig['system']['context']['drawImage'](this['bar']['data'],0x0,0x0,this['bar']['width']*_0xa6a6db,this['bar']['height'],this['pos']['x']+0x1*this['size']['x']/0x2-this['bar']['width']*this['bodyScale']/0x2,this['pos']['y']+0x1*this['size']['y']/0x2-this['bar']['height']*this['bodyScale']/0x2,this['bar']['width']*this['bodyScale']*_0xa6a6db,this['bar']['height']*this['bodyScale']),ig['system']['context']['restore']();

}
},'updateTarget':function(){

}
}),EntityPUSettingsSliderBar=EntityButton['extend']({
'gravityFactor':0x0,'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/common/bar-3.png'),'sheetX':0x1,'sheetY':0x1
},'init':function(_0x6ba5d4,_0x412a33,_0x318dad){
this['parent'](_0x6ba5d4,_0x412a33,_0x318dad),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0],!0x0);

},'clicked':function(){
!0x1==ig['game']['easing']&&(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['buttonClick']),ig['game']['easing']=!0x0,this['bar']['move']=!0x0);

},'clicking':function(){

},'released':function(){
this['bar']['updateTarget'](),this['bar']['move']=!0x1,ig['game']['easing']=!0x1,ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['buttonClick']);

}
}),EntityPUSettingsBarBgm=EntityPUSettingsBar['extend']({
'ico':new ig['Image']('media/graphics/sprites/common/music-icon.png'),'init':function(_0x15deea,_0x4eac97,_0x4b3939){
this['parent'](_0x15deea,_0x4eac97,_0x4b3939),null!=ig['game']['volumeBgm']&&(this['volume']=ig['game']['volumeBgm']);

},'update':function(){
this['parent'](),this['move']&&(ig['game']['volumeBgm']=this['volume'],ig['soundHandler']['bgmPlayer']['volume'](ig['game']['volumeBgm']));

},'draw':function(){
this['parent'](),ig['system']['context']['save'](),ig['system']['context']['drawImage'](this['ico']['data'],this['controller']['popUpSettings']['pos']['x']+0.5*this['controller']['popUpSettings']['size']['x']/0xa,this['pos']['y']+0x1*this['size']['y']/0x2-this['ico']['height']*this['bodyScale']/0x2,this['ico']['width']*this['bodyScale'],this['ico']['height']*this['bodyScale']),ig['system']['context']['restore']();

},'updateTarget':function(){
ig['game']['save']('sh-volumeBgm',this['volume']);

}
}),EntityPUSettingsBarSfx=EntityPUSettingsBar['extend']({
'ico':new ig['Image']('media/graphics/sprites/common/sound-icon.png'),'init':function(_0x3aaa93,_0x2954a5,_0x263195){
this['parent'](_0x3aaa93,_0x2954a5,_0x263195),null!=ig['game']['volumeSfx']&&(this['volume']=ig['game']['volumeSfx']);

},'update':function(){
this['parent'](),this['move']&&(ig['game']['volumeSfx']=this['volume'],ig['soundHandler']['sfxPlayer']['volume'](ig['game']['volumeSfx']));

},'draw':function(){
this['parent'](),ig['system']['context']['save'](),ig['system']['context']['drawImage'](this['ico']['data'],this['controller']['popUpSettings']['pos']['x']+0.5*this['controller']['popUpSettings']['size']['x']/0xa,this['pos']['y']+0x1*this['size']['y']/0x2-this['ico']['height']*this['bodyScale']/0x2,this['ico']['width']*this['bodyScale'],this['ico']['height']*this['bodyScale']),ig['system']['context']['restore']();

},'updateTarget':function(){
ig['game']['save']('sh-volumeSfx',this['volume']);

}
}),EntityBlackBackground=EntityMarketjsEntity['extend']({
'gravityFactor':0x0,'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/common/black-50.png'),'sheetX':0x1,'sheetY':0x1
},'blackBg':new ig['Image']('media/graphics/sprites/common/black-50.png'),'opacity':0x0,'init':function(_0x83af5d,_0x280b93,_0x442ca7){
this['parent'](_0x83af5d,_0x280b93,_0x442ca7),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0]);

},'update':function(){
this['currentAnim']['alpha']=this['opacity'];

},'easeOut':function(){
console['log']('Bg\x20ease\x20out'),this['opacity']=0x0,this['tween']({
'opacity':0x0
},0.2,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
console['log']('Bg\x20ease\x20out\x20complete'),this['pos']['x']=ig['system']['width'],this['pos']['y']=ig['system']['height'];

}['bind'](this)
})['start']();

},'easeIn':function(){
console['log']('Bg\x20ease\x20in'),this['opacity']=0x1,this['tween']({
'opacity':0x1
},0.2,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
console['log']('Bg\x20ease\x20in\x20complete'),this['pos']['x']=0x0,this['pos']['y']=0x0;

}['bind'](this)
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.kvn-utility')['requires']('impact.entity')['defines'](function(){
ig['KvnUtility']={
'getRandomInteger':function(_0x3493d2,_0x245f95){
return Math['floor'](Math['random']()*(_0x245f95-_0x3493d2))+_0x3493d2;

},'getRandomNegative':function(_0x4ce0cc){
return _0x4ce0cc*(0x1==Math['floor'](0x2*Math['random']())?0x1:-0x1);

},'lerp':function(_0x1469db,_0x1b8249,_0x1667f7){
return(0x1-_0x1667f7)*_0x1469db+_0x1667f7*_0x1b8249;

},'drawStrokedText':function(_0x1e499a,_0x3ffa29,_0x20797e,_0x5c33df,_0x5ba0ba,_0x4dfbb6){
null==_0x5ba0ba&&(_0x5ba0ba='black'),null==_0x4dfbb6&&(_0x4dfbb6=0x4),_0x1e499a['save'](),_0x1e499a['strokeStyle']=_0x5ba0ba,_0x1e499a['lineWidth']=_0x4dfbb6,_0x1e499a['lineJoin']='round',_0x1e499a['miterLimit']=0x2,_0x1e499a['strokeText'](_0x3ffa29,_0x20797e,_0x5c33df),_0x1e499a['fillText'](_0x3ffa29,_0x20797e,_0x5c33df),_0x1e499a['restore']();

},'drawShadowedText':function(_0x1de7ff,_0x4e9a5e,_0x450531,_0x217452,_0x3ec0f5,_0x36dae3,_0x225c21,_0x192cac){
null==_0x3ec0f5&&(_0x3ec0f5='#000000'),null==_0x36dae3&&(_0x36dae3=0x3),null==_0x225c21&&(_0x225c21=0x4),null==_0x192cac&&(_0x192cac=0x4),_0x1de7ff['save'](),_0x1de7ff['shadowBlur']=_0x36dae3,_0x1de7ff['shadowColor']=_0x3ec0f5,_0x1de7ff['shadowOffsetX']=_0x225c21,_0x1de7ff['shadowOffsetY']=_0x192cac,_0x1de7ff['fillText'](_0x4e9a5e,_0x450531,_0x217452),_0x1de7ff['restore']();

},'drawGlowingText':function(_0x83c216,_0xd02a07,_0x5042cb,_0x1f5589,_0x587522,_0x1fa41e){
null==_0x1fa41e&&(_0x1fa41e=0xa),_0x83c216['save'](),_0x83c216['shadowBlur']=_0x1fa41e,_0x83c216['shadowColor']=_0x587522,_0x83c216['strokeText'](_0xd02a07,_0x5042cb,_0x1f5589);
for(_0x587522=0x0;
0x3>_0x587522;
_0x587522++)_0x83c216['fillText'](_0xd02a07,_0x5042cb,_0x1f5589);
_0x83c216['restore']();

},'drawBlurredText':function(_0x21a096,_0xa86c54,_0x2f46e4,_0x248cd2,_0x4f4a0b){
null==_0x4f4a0b&&(_0x4f4a0b=0x5),_0x21a096['save']();
var _0x1b706b=_0x21a096['measureText'](_0xa86c54)['width']+0x2*_0x4f4a0b;
_0x21a096['shadowColor']=_0x21a096['fillStyle'],_0x21a096['shadowOffsetX']=_0x1b706b+_0x2f46e4+_0x21a096['canvas']['width'],_0x21a096['shadowOffsetY']=0x0,_0x21a096['shadowBlur']=_0x4f4a0b,_0x21a096['fillText'](_0xa86c54,-_0x1b706b+-_0x21a096['canvas']['width'],_0x248cd2),_0x21a096['restore']();

},'drawReflectedText':function(_0xaabf8d,_0x3138d3,_0x11ef51,_0xd29b04,_0xebb4db,_0x34b1c1){
null==_0xebb4db&&(_0xebb4db=0.2),null==_0x34b1c1&&(_0x34b1c1=0.1),_0xaabf8d['save'](),_0xaabf8d['fillText'](_0x3138d3,_0x11ef51,_0xd29b04),_0xaabf8d['scale'](0x1,-_0xebb4db),_0xaabf8d['globalAlpha']=_0x34b1c1,_0xaabf8d['shadowColor']=_0xaabf8d['fillStyle'],_0xaabf8d['shadowBlur']=0xf,_0xaabf8d['fillText'](_0x3138d3,_0x11ef51,-(_0xd29b04*(0x1/_0xebb4db))),_0xaabf8d['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('game.entities.game.game-background')['requires']('plugins.kvn-utility','game.entities.others.marketjs-entity')['defines'](function(){
EntityGameBackground=EntityMarketjsEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/game-bg.png'),'sheetX':0x1,'sheetY':0x1
},'gravityFactor':0x0,'startPos':null,'timerScroll':null,'scrollTime':0xc,'isPaused':!0x1,'stopPosY':[-0x3c0,0x0,0x3c0],'stopPosBefore':0x0,'currentTargetStop':0x1,'init':function(_0x416132,_0x3070e7,_0x5b91ee){
this['parent'](_0x416132,_0x3070e7,_0x5b91ee),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0]),this['timerScroll']=new ig['Timer']();

},'update':function(){
if(!this['controller']['isGamePause']){
this['parent']();
var _0x16a4f1=this['timerScroll']['delta']()/this['scrollTime'];
0x1<_0x16a4f1&&(_0x16a4f1=0x1,this['timerScroll']['reset']());
var _0x51feff=ig['KvnUtility']['lerp'](this['stopPosY'][this['stopPosBefore']],this['stopPosY'][this['currentTargetStop']],_0x16a4f1);
this['pos']['y']=_0x51feff,0x1==_0x16a4f1&&(0x2==this['currentTargetStop']?(this['currentTargetStop']=0x1,this['stopPosBefore']=0x0):(this['stopPosBefore']=this['currentTargetStop'],this['currentTargetStop']++));

}
},'pause':function(){
this['timerScroll']['pause']();

},'unpause':function(){
this['timerScroll']['unpause']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.kvn-delay-execution')['requires']('impact.entity')['defines'](function(){
EntityKvnDelayExecution=ig['Entity']['extend']({
'timer':null,'delay':null,'callback':null,'init':function(_0x1f8ff0,_0x37a5d6,_0x4602ec){
this['parent'](_0x1f8ff0,_0x37a5d6,_0x4602ec);

},'setTimeOut':function(_0x53555c,_0x2cad28){
this['timer']=new ig['Timer'](),this['delay']=_0x53555c,this['callback']=_0x2cad28;

},'update':function(){
this['parent'](),this['timer']['delta']()>this['delay']&&(this['callback']?this['callback']():'',this['kill']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.menu-controller')['requires']('game.entities.menu.game-title','game.entities.buttons.button-play','game.entities.buttons.button-setting','game.entities.buttons.button-more-games','game.entities.common.pop-up-settings','game.entities.game.game-background','game.entities.kvn-delay-execution')['defines'](function(){
EntityMenuController=ig['Entity']['extend']({
'zIndex':-0xa,'size':{
'x':0x438,'y':0x780
},'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/background-menu.png',0x438,0x780),'rWidth':null,'rHeight':null,'rHeightH':null,'rWidthH':null,'menuOpened':'mainmenu','menuList':['mainmenu','settings'],'init':function(_0x273f43,_0x440aad,_0x52c988){
this['parent'](_0x273f43,_0x440aad,_0x52c988),this['addAnim']('idle',0x1,[0x0]),ig['game']['gravity']=0x0;
if(!ig['global']['wm']){
this['rWidth']=ig['system']['realWidth'],this['rHeight']=ig['system']['realHeight'],this['rHeightH']=this['rHeight']/0x2,this['rWidthH']=this['rWidth']/0x2,_0x273f43=0.3*this['rHeight'],_0x440aad=0.6*this['rHeight'],_0x52c988=0.85*this['rHeight'];
var _0x424e33=0.85*this['rHeight'];
this['title']=ig['game']['spawnEntity'](EntityGameTitle,0x0,0x0,{
'controller':this
}),this['title']['setMiddlePosition'](this['rWidthH'],_0x273f43),this['btnPlay']=ig['game']['spawnEntity'](EntityButtonPlay,0x0,0x0,{
'controller':this
}),this['btnPlay']['setMiddlePosition'](this['rWidthH'],_0x440aad),_SETTINGS['MoreGames']['Enabled']?(this['btnSettings']=ig['game']['spawnEntity'](EntityButtonSetting,0x0,0x0,{
'controller':this
}),this['btnSettings']['setMiddlePosition'](0.25*this['rWidth'],_0x52c988),this['btnMoreGames']=ig['game']['spawnEntity'](EntityButtonMoreGames,0x0,0x0,{
'controller':this
}),this['btnMoreGames']['setMiddlePosition'](0.75*this['rWidth'],_0x424e33),this['btnMoreGames']['setButtonLink']()):(this['btnSettings']=ig['game']['spawnEntity'](EntityButtonSetting,0x0,0x0,{
'controller':this
}),this['btnSettings']['setMiddlePosition'](this['rWidthH'],_0x52c988)),this['popUpSettings']=ig['game']['spawnEntity'](EntityPopUpSettings,this['rWidthH'],this['rHeightH'],{
'controller':this
}),this['mainMenuIn'](),ig['game']['spawnEntity'](EntityPointerExtended,0x0,0x0),ig['game']['spawnEntity'](ig['FullscreenButton'],0x5,0x5,{
'enterImage':new ig['Image']('media/graphics/misc/button-fullscreen.png'),'exitImage':new ig['Image']('media/graphics/misc/button-minimize.png')
});

}
},'mainMenuIn':function(_0x5a896d){
var _0x29e40e=new Vector2(this['title']['pos']['x'],this['title']['pos']['y']);
this['title']['pos']['y']=-0x10e,this['btnPlay']['pos']['y']=-0x3e8,this['btnSettings']['pos']['y']=-0x3e8,null!=this['btnMoreGames']&&(this['btnMoreGames']['pos']['y']=-0x3e8),this['title']['tween']({
'pos':{
'x':_0x29e40e['x'],'y':_0x29e40e['y']
}
},0x1,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['btnPlay']['show'](0.5,function(){
this['btnSettings']['show'](0.5,function(){
null!=this['btnMoreGames']&&this['btnMoreGames']['show'](0.5,function(){
_0x5a896d?_0x5a896d():'';

});

}['bind'](this));

}['bind'](this));

}['bind'](this)
})['start']();

},'mainMenuOut':function(){
this['title']['tween']({
'pos':{
'x':this['pos']['x'],'y':-0x10e
}
},0x1,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
ig['game']['spawnEntity'](EntityKvnDelayExecution,0x0,0x0,{
'controller':this
})['setTimeOut'](0.2,function(){
ig['game']['gotoGame']();

});

}['bind'](this)
})['start'](),this['btnPlay']['hide'](),this['btnSettings']['hide'](),null!=this['btnMoreGames']&&this['btnMoreGames']['hide']();

},'openSettings':function(){
this['menuOpened']=this['menuList'][0x1],this['popUpSettings']['easeIn'](),this['btnPlay']['disableClick'](),this['btnSettings']['disableClick'](),null!=this['btnMoreGames']&&this['btnMoreGames']['disableClick']();

},'closeSettings':function(){
this['menuOpened']=this['menuList'][0x0],this['popUpSettings']['easeOut'](),this['btnPlay']['enableClick'](),this['btnSettings']['enableClick'](),null!=this['btnMoreGames']&&this['btnMoreGames']['enableClick']();

},'onBtnPlayClicked':function(){
this['mainMenuOut']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.menu')['requires']('impact.image','game.entities.controllers.menu-controller')['defines'](function(){
LevelMenu={
'entities':[{
'type':'EntityMenuController','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-pause')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityButtonPause=EntityButton['extend']({
'zIndex':0x28,'gravityFactor':0x0,'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/button-pause.png'),'sheetX':0x1,'sheetY':0x1
},'init':function(_0x4d8c7c,_0x143876,_0x254890){
this['parent'](_0x4d8c7c,_0x143876,_0x254890),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0]),this['originalPos']=new Vector2(this['pos']['x'],this['pos']['y']);

},'ready':function(){

},'clicked':function(){
this['parent'](),!this['disable']&&!this['isClicking']&&!0x1==this['isClicking']&&(this['isClicking']=!0x0,this['tween']({
'bodyScale':0.8
},0.1,{
'onComplete':function(){
this['tween']({
'bodyScale':0x1
},0.1,{
'onComplete':function(){
this['controller']['openSettings'](),this['isClicking']=!0x1;

}['bind'](this)
})['start']();

}['bind'](this)
})['start']());

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-move')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityButtonMove=EntityButton['extend']({
'zIndex':0x23,'gravityFactor':0x0,'size':{
'x':0x438,'y':0x780
},'init':function(_0x4e5a9a,_0x2e421b,_0x36c5ee){
this['parent'](_0x4e5a9a,_0x2e421b,_0x36c5ee);

},'clicked':function(){
this['disable']||this['isClicking']||this['controller']['player']['requestToMove']();

},'clicking':function(){

},'released':function(){
this['controller']['player']['requestToStop']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game-screenshake')['requires']('impact.entity')['defines'](function(){
EntityGameScreenshake=ig['Entity']['extend']({
'duration':0.5,'strength':0x5,'init':function(_0x555482,_0x5b128d,_0x232595){
this['parent'](_0x555482,_0x5b128d,_0x232595),this['initShock'](),0x1<ig['game']['getEntitiesByType'](EntityGameScreenshake)['length']&&this['kill']();

},'initShock':function(){
this['shockTimer']=new ig['Timer'](),this['shockTimer']['set'](this['duration']);

},'resetShock':function(){
this['shockTimer']=null,ig['game']['screen']['x']=0x0,ig['game']['screen']['y']=0x0,this['kill']();

},'shock':function(){
var _0x3b3977=this['shockTimer']['delta']();
if(-0.2>_0x3b3977){
var _0x1d357f=this['strength']*Math['pow'](-_0x3b3977/this['duration'],0x2);
0.5<_0x1d357f&&(ig['game']['screen']['x']+=Math['random']()['map'](0x0,0x1,-_0x1d357f,_0x1d357f),ig['game']['screen']['y']+=Math['random']()['map'](0x0,0x1,-_0x1d357f,_0x1d357f));

}0x0<_0x3b3977&&this['resetShock']();

},'update':function(){
this['parent'](),this['shock']();

},'draw':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('impact.entity-pool')['requires']('impact.game')['defines'](function(){
ig['EntityPool']={
'pools':{

},'mixin':{
'staticInstantiate':function(_0x3c9081,_0x181630,_0x4d2e0e){
return ig['EntityPool']['getFromPool'](this['classId'],_0x3c9081,_0x181630,_0x4d2e0e);

},'erase':function(){
ig['EntityPool']['putInPool'](this);

}
},'enableFor':function(_0x3c6092){
_0x3c6092['inject'](this['mixin']);

},'getFromPool':function(_0x22cb88,_0x24fcd9,_0x4d2e9d,_0x46803b){
_0x22cb88=this['pools'][_0x22cb88];
if(!_0x22cb88||!_0x22cb88['length'])return null;
return _0x22cb88=_0x22cb88['pop'](),_0x22cb88['reset'](_0x24fcd9,_0x4d2e9d,_0x46803b),_0x22cb88;

},'putInPool':function(_0x152157){
this['pools'][_0x152157['classId']]?this['pools'][_0x152157['classId']]['push'](_0x152157):this['pools'][_0x152157['classId']]=[_0x152157];

},'drainPool':function(_0x9d72ce){
delete this['pools'][_0x9d72ce];

},'drainAllPools':function(){
this['pools']={

};

}
},ig['Game']['inject']({
'loadLevel':function(_0x225699){
ig['EntityPool']['drainAllPools'](),this['parent'](_0x225699);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.mini-score-notification')['requires']('impact.entity-pool','game.entities.others.marketjs-entity')['defines'](function(){
EntityMiniScoreNotification=EntityMarketjsEntity['extend']({
'gravityFactor':0x0,'text':'TEXT','init':function(_0x40b30f,_0x513867,_0x27e410){
this['parent'](_0x40b30f,_0x513867,_0x27e410),this['tween']({
'pos':{
'y':this['pos']['y']-0x32
}
},0.8,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']();

},'draw':function(){
this['parent']();
var _0x892ee5=ig['system']['context'];
_0x892ee5['save'](),_0x892ee5['font']='bold\x2020px\x20porkys',_0x892ee5['fillStyle']='#ffffff',_0x892ee5['textAlign']='center',_0x892ee5['textBaseline']='alphabetic',_0x892ee5['shadowOffsetX']=0x0,_0x892ee5['shadowOffsetY']=0x0,ig['KvnUtility']['drawGlowingText'](_0x892ee5,this['text'],this['pos']['x'],this['pos']['y'],'red',0x7),_0x892ee5['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.kvn-scale')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'scale':{
'x':0x1,'y':0x1
},'_offset':{
'x':0x0,'y':0x0
},'_scale':{
'x':0x1,'y':0x1
},'_size':{
'x':0x0,'y':0x0
},'init':function(_0x2eac76,_0x19195f,_0x15f0b1){
this['parent'](_0x2eac76,_0x19195f,_0x15f0b1);

},'scaleInit':function(){
this['_offset']['x']=this['offset']['x'],this['_offset']['y']=this['offset']['y'],this['_size']['x']=this['size']['x'],this['_size']['y']=this['size']['y'],this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x2c298d=ig['system']['context'];
_0x2c298d['save'](),_0x2c298d['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x2c298d['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0),_0x2c298d['restore']();

},'setScale':function(_0x37741f,_0x108608){
var _0x4f095d=this['size']['x'],_0x4cc2bd=this['size']['y'];
this['scale']['x']=_0x37741f||this['scale']['x'],this['scale']['y']=_0x108608||this['scale']['y'],this['_scale']['x']=this['scale']['x']/ ig['system']['scale'],this['_scale']['y']=this['scale']['y']/ ig['system']['scale'],this['offset']['x']=this['_offset']['x']*this['_scale']['x'],this['offset']['y']=this['_offset']['y']*this['_scale']['y'],this['size']['x']=this['_size']['x']*this['_scale']['x'],this['size']['y']=this['_size']['y']*this['_scale']['y'],this['pos']['x']+=(_0x4f095d-this['size']['x'])/0x2,this['pos']['y']+=(_0x4cc2bd-this['size']['y'])/0x2;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.enemy-explosion')['requires']('impact.entity-pool')['defines'](function(){
EntityEnemyExplosion=EntityMarketjsEntity['extend']({
'gravityFactor':0x0,'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/spore-explosion.png'),'sheetX':0x7,'sheetY':0x2
},'timerLifetime':null,'init':function(_0x429a05,_0x34a37a,_0x25bb7f){
this['parent'](_0x429a05,_0x34a37a,_0x25bb7f),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0.035,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa,0xb,0xc,0xd]),this['lifeTimer']=new ig['Timer'](),this['pos']['x']-=this['size']['x']/0x2,this['pos']['y']-=this['size']['y']/0x2;

},'reset':function(_0x40fca0,_0x40bc79,_0x156b43){
this['parent'](_0x40fca0,_0x40bc79,_0x156b43),this['currentAnim']=this['idle']['rewind'](),this['lifeTimer']=new ig['Timer'](),this['pos']['x']-=this['size']['x']/0x2,this['pos']['y']-=this['size']['y']/0x2;

},'update':function(){
0.49<this['lifeTimer']['delta']()&&this['kill'](),this['parent']();

}
}),ig['EntityPool']['enableFor'](EntityEnemyExplosion);

}),ig['baked']=!0x0,ig['module']('game.entities.game.enemy')['requires']('impact.entity-pool','plugins.kvn-scale','plugins.kvn-utility','game.entities.others.marketjs-entity','game.entities.game.enemy-explosion')['defines'](function(){
EntityEnemy=EntityMarketjsEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/green-spore.png'),'sheetX':0x8,'sheetY':0x5
},'gravityFactor':0x1,'zIndex':0xf,'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'maxHealth':null,'health':0xa,'maxVel':{
'x':0x320,'y':0x320
},'currentEnemyVariation':null,'isTweening':!0x1,'savedVelocity':0x0,'reboundSpeed':0x26c,'topMarginPosition':0xfa,'isGoingDown':null,'timerPushedBackCooldown':null,'pushedBackCooldown':0.01,'healthLimit1':0xf,'healthLimit2':0x1e,'healthLimit3':0x2d,'init':function(_0x44900c,_0x22b47c,_0x2d85ed){
this['parent'](_0x44900c,_0x22b47c,_0x2d85ed),this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x21]),this['idle1']=new ig['Animation'](this['idleSheet'],0x1,[0x20]),this['idle2']=new ig['Animation'](this['idleSheet'],0x1,[0x1f]),this['idle3']=new ig['Animation'](this['idleSheet'],0x1,[0x1e]),this['transition']=new ig['Animation'](this['idleSheet'],0.05,[0x14,0x15,0x16,0x17,0x18,0x19,0x1a,0x1b,0x1c,0x1d]),this['transition1']=new ig['Animation'](this['idleSheet'],0.05,[0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12,0x13]),this['transition2']=new ig['Animation'](this['idleSheet'],0.05,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9]),this['initAnim'](),this['offset']['x']=0.3*this['size']['x'],this['offset']['y']=0.36*this['size']['y'],this['size']['x']/=0x3,this['size']['y']=this['size']['x'],this['pos']['x']-=this['size']['x']/0x2,this['currentEnemyVariation']=null==_0x2d85ed['variation']?_0x2d85ed['enemyVariation']['medium']:_0x2d85ed['variation'],this['maxHealth']=this['health'],this['scaleInit'](),this['setScale'](this['currentEnemyVariation']['scale'],this['currentEnemyVariation']['scale']),this['scaling']=!0x0,this['bodyScale']=this['currentEnemyVariation']['scale'],this['isGoingDown']=!0x0,this['controller']['enemySpawned'](this),this['timerPushedBackCooldown']=new ig['Timer']();

},'reset':function(_0x2c8b29,_0xd8ee82,_0x1d9931){
this['parent'](_0x2c8b29,_0xd8ee82,_0x1d9931),this['currentAnim']=this['idle']['rewind'](),this['pos']['x']-=this['size']['x']/0x2,this['currentEnemyVariation']=null==_0x1d9931['variation']?_0x1d9931['enemyVariation']['medium']:_0x1d9931['variation'],this['setScale'](this['currentEnemyVariation']['scale'],this['currentEnemyVariation']['scale']),this['bodyScale']=this['currentEnemyVariation']['scale'];

},'update':function(){
if(!this['controller']['isGamePause']){
this['parent'](),this['health']<this['healthLimit1']?this['currentAnim']==this['idle1']?this['currentAnim']=this['transition']['rewind']():this['currentAnim']==this['transition']&&0x9==this['currentAnim']['frame']&&(this['currentAnim']=this['idle']):this['health']<this['healthLimit2']?this['currentAnim']==this['idle2']?this['currentAnim']=this['transition1']['rewind']():this['currentAnim']==this['transition1']&&0x9==this['currentAnim']['frame']&&(this['currentAnim']=this['idle1']):this['health']<this['healthLimit3']?this['currentAnim']==this['idle3']?this['currentAnim']=this['transition2']['rewind']():this['currentAnim']==this['transition2']&&0x9==this['currentAnim']['frame']&&(this['currentAnim']=this['idle2']):this['currentAnim']=this['idle3'];
var _0x163a42=this['controller']['rWidth']-this['size']['x'];
this['pos']['y']>this['controller']['rHeight']-this['size']['y']?(this['vel']['y']=-this['reboundSpeed'],this['isGoingDown']=!0x1):this['pos']['x']>_0x163a42?0x0<this['vel']['x']&&(this['vel']['x']=-this['vel']['x']):0x0>this['pos']['x']&&0x0>this['vel']['x']&&(this['vel']['x']=-this['vel']['x']),!this['isGoingDown']&&0x0<this['vel']['y']&&(this['isGoingDown']=!0x0);

}
},'check':function(_0x309a89){
_0x309a89 instanceof EntityPlayer&&_0x309a89['receiveDamage'](0x1,this);

},'draw':function(){
this['parent']();
var _0x32932d=ig['system']['context'];
_0x32932d['save']();
var _0x4e3f40=this['currentEnemyVariation']['fontSize'],_0x288ef4=''+this['health'];
_0x32932d['font']=_0x4e3f40+'px\x20porkys',_0x32932d['fillStyle']='#ffffff',_0x32932d['textAlign']='center',_0x32932d['textBaseline']='alphabetic',ig['KvnUtility']['drawStrokedText'](_0x32932d,_0x288ef4,this['pos']['x']+this['size']['x']/0x2-ig['game']['screen']['x'],this['pos']['y']+this['size']['y']/0x2+_0x4e3f40/0x2-ig['game']['screen']['y'],'#000000',0x1),_0x32932d['restore']();

},'receiveDamage':function(_0x1faf1d){
this['isTweening']||(this['isTweening']=!0x0,this['tween']({
'bodyScale':this['currentEnemyVariation']['scale']+0.08
},0.05,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['tween']({
'bodyScale':this['currentEnemyVariation']['scale']
},0.05,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['isTweening']=!0x1;

}['bind'](this)
})['start']();

}['bind'](this)
})['start']()),this['timerPushedBackCooldown']['delta']()>this['pushedBackCooldown']&&(this['isGoingDown']?0x12c<this['vel']['y']?(this['pos']['y']-=0xa,0x190<this['vel']['y']&&(this['vel']['y']-=0x7)):this['pos']['y']-=0x5:this['pos']['y']+=0x3,this['timerPushedBackCooldown']['reset']()),this['health']-=_0x1faf1d,0x0>=this['health']&&this['kill']();

},'kill':function(){
var _0x3ea041=this['getMiddlePosition']();
ig['game']['spawnEntity'](EntityEnemyExplosion,_0x3ea041['x'],_0x3ea041['y'],{
'controller':this['controller']
}),this['controller']['enemyDead'](this),ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['smallExplosion']),0x0!=this['currentEnemyVariation']['sizeIndex']&&this['splitSelf'](),this['parent']();

},'initAnim':function(){
this['currentAnim']=this['health']<this['healthLimit1']?this['idle']:this['health']<this['healthLimit2']?this['idle1']:this['health']<this['healthLimit3']?this['idle2']:this['idle3'];

},'splitSelf':function(){
var _0x5c13a9=ig['KvnUtility']['getRandomInteger'](Math['ceil'](0.4*this['maxHealth']),Math['floor'](0.6*this['maxHealth'])),_0xdf2f06=this['getMiddlePosition'](),_0x2d6284=this['controller']['enemyVariationArray'][this['currentEnemyVariation']['sizeIndex']-0x1],_0x4f5d97=new Vector2(this['size']['x']/this['currentEnemyVariation']['scale'],this['size']['y']/this['currentEnemyVariation']['scale']);
new Vector2(_0x4f5d97['x']*_0x2d6284['scale'],_0x4f5d97['y']*_0x2d6284['scale']),_0xdf2f06=new Vector2(_0xdf2f06['x'],_0xdf2f06['y']),_0x4f5d97=0x14>_0x5c13a9?EntityEnemyGreen:0x41>_0x5c13a9?EntityEnemyOrange:EntityEnemyRed,ig['game']['spawnEntity'](_0x4f5d97,_0xdf2f06['x']-0x1e,_0xdf2f06['y'],{
'vel':{
'x':-0x3c,'y':-0xc8
},'health':_0x5c13a9,'variation':_0x2d6284,'controller':this['controller']
}),ig['game']['spawnEntity'](_0x4f5d97,_0xdf2f06['x']+0x1e,_0xdf2f06['y'],{
'vel':{
'x':0x3c,'y':-0xc8
},'health':_0x5c13a9,'variation':_0x2d6284,'controller':this['controller']
});

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.enemy-special')['requires']('impact.entity-pool','plugins.kvn-scale','plugins.kvn-utility','game.entities.others.marketjs-entity')['defines'](function(){
EntityEnemySpecial=EntityMarketjsEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/saw.png'),'sheetX':0x1,'sheetY':0x1
},'gravityFactor':0.8,'zIndex':0x4,'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'maxVel':{
'x':0x320,'y':0x320
},'savedVelocity':0x0,'reboundSpeed':0x258,'topMarginPosition':0xfa,'isGoingDown':null,'hasTouchedGround':!0x1,'rotation':0x0,'rotateDuration':0x3,'timerRotation':null,'init':function(_0x367406,_0xabde34,_0x1b6832){
this['parent'](_0x367406,_0xabde34,_0x1b6832),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0]),this['pos']['x']-=this['size']['x']/0x2,this['offset']['x']=0.2*this['size']['x'],this['offset']['y']=0.2*this['size']['y'],this['size']['x']*=0.6,this['size']['y']*=0.6,this['scaleInit'](),this['setScale'](1.2,1.2),this['isGoingDown']=!0x0,this['timerRotation']=new ig['Timer']();

},'reset':function(_0x4cfb07,_0x4452d4,_0x1aec60){
this['parent'](_0x4cfb07,_0x4452d4,_0x1aec60),this['pos']['x']-=this['size']['x']/0x2,this['isGoingDown']=!0x0;

},'update':function(){
if(!this['controller']['isGamePause']){
this['parent'](),this['pos']['y']>this['controller']['rHeight']-this['size']['y']&&(this['vel']['y']=-this['reboundSpeed'],this['isGoingDown']=!0x1,this['hasTouchedGround']=!0x0),this['hasTouchedGround']&&(this['pos']['x']<-this['size']['x']-0x32?this['kill']():this['pos']['x']>this['controller']['rWidth']+0x32&&this['kill']()),!this['isGoingDown']&&0x0<this['vel']['y']&&(this['isGoingDown']=!0x0);
var _0x21cac2=this['timerRotation']['delta']()/this['rotateDuration'];
0x1<_0x21cac2&&(_0x21cac2=0x1,this['timerRotation']['reset']()),this['rotation']=ig['KvnUtility']['lerp'](0x0,0x168,_0x21cac2)['toRad'](),this['currentAnim']['angle']=this['rotation'];

}
},'check':function(_0xedfec0){
_0xedfec0 instanceof EntityPlayer&&_0xedfec0['receiveDamage'](0x1,this);

},'receiveDamage':function(){

}
}),ig['EntityPool']['enableFor'](EntityEnemySpecial);

}),ig['baked']=!0x0,ig['module']('game.entities.game.loot-drop')['requires']('game.entities.others.marketjs-entity')['defines'](function(){
EntityLootDrop=EntityMarketjsEntity['extend']({
'zIndex':0x14,'gravityFactor':0.8,'maxVel':{
'x':0x3e8,'y':0x3e8
},'init':function(_0x2394b5,_0x10d5f3,_0x5f2536){
this['parent'](_0x2394b5,_0x10d5f3,_0x5f2536),this['type']=ig['Entity']['TYPE']['B'],this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0]);

},'update':function(){
this['parent'](),this['isTouchGround']()&&(this['gravityFactor']=0x0,this['vel']['x']=0x0,this['vel']['y']=0x0);

},'isTouchGround':function(){
return this['pos']['y']+this['size']['y']>this['controller']['groundPosY']?!0x0:!0x1;

},'gotShot':function(){
null!=this['parentObj']&&this['pos']['x']>this['size']['x']&&(this['type']=ig['Entity']['TYPE']['A'],this['parentObj']['isLootDropped']=!0x0,this['parentObj']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.trap-item')['requires']('plugins.kvn-scale','game.entities.others.marketjs-entity','game.entities.game.loot-drop')['defines'](function(){
EntityTrapItem=EntityLootDrop['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/saw.png'),'sheetX':0x1,'sheetY':0x1
},'isActivated':!0x1,'velX':0x0,'init':function(_0x3f08ab,_0x188520,_0x3bd4ba){
this['parent'](_0x3f08ab,_0x188520,_0x3bd4ba),this['offset']['x']=0.2*this['size']['x'],this['offset']['y']=0.2*this['size']['y'],this['size']['x']*=0.6,this['size']['y']*=0.6,this['scaleInit'](),this['setScale'](0.3,0.3),this['scaling']=!0x0,this['bodyScale']=0.3,this['checkAgainst']=ig['Entity']['TYPE']['NONE'];

},'update':function(){
this['controller']['isGamePause']||(this['parent'](),this['isTouchGround']()&&!this['isActivated']?(this['gravityFactor']=0x0,this['vel']['x']=0x0,this['vel']['y']=0x0):this['isTouchGround']()&&(this['vel']['x']=this['velX'],this['vel']['y']=-0x258),this['isActivated']&&(this['gravityFactor']=0x1,this['pos']['x']<-this['size']['x']?this['kill']():this['pos']['x']>this['controller']['rWidth']&&this['kill']()));

},'trapActivate':function(){
this['isActivated']||(this['isActivated']=!0x0,this['vel']['y']=-0x258,this['tween']({
'bodyScale':0x1
},0x1,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['velX']=this['getMiddlePosition']()['x']<this['controller']['rWidthH']?0x28:-0x28,this['checkAgainst']=ig['Entity']['TYPE']['A'],this['type']=ig['Entity']['TYPE']['B'];

}['bind'](this)
})['start']());

},'check':function(_0x2ac772){
_0x2ac772 instanceof EntityPlayer&&_0x2ac772['receiveDamage'](0x1,this);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.bullet')['requires']('impact.entity-pool','game.entities.others.marketjs-entity','game.entities.game.enemy','game.entities.game.enemy-special','game.entities.game.loot-drop','game.entities.game.trap-item')['defines'](function(){
EntityBullet=EntityMarketjsEntity['extend']({
'zIndex':0xa,'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/shot.png'),'sheetX':0x1,'sheetY':0x1
},'maxVel':{
'x':0x1388,'y':0x1388
},'gravityFactor':0x0,'checkAgainst':ig['Entity']['TYPE']['BOTH'],'isMoved':!0x1,'posClickOffsetX':0x0,'init':function(_0x197504,_0x23d371,_0x7c58a8){
this['parent'](_0x197504,_0x23d371,_0x7c58a8),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0]),this['pos']['x']-=this['size']['x']/0x2;

},'reset':function(_0x52a0ff,_0x2b65b3,_0x6ffed6){
this['parent'](_0x52a0ff,_0x2b65b3,_0x6ffed6),this['pos']['x']-=this['size']['x']/0x2;

},'update':function(){
this['parent'](),-0x0>this['pos']['y']&&this['kill'](),0x0>this['pos']['x']&&this['kill'](),this['pos']['x']>this['controller']['rWidth']&&this['kill']();

},'check':function(_0x38736f){
_0x38736f instanceof EntityEnemy&&(_0x38736f['receiveDamage'](0x1,this),ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['laser1']),this['controller']['addScore'](0x1),this['kill']()),_0x38736f instanceof EntityLootDrop&&_0x38736f['gotShot'](),_0x38736f instanceof EntityEnemySpecial&&(_0x38736f['receiveDamage'](0x1,this),ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['hitIron']),this['kill']());

}
}),ig['EntityPool']['enableFor'](EntityBullet);

}),ig['baked']=!0x0,ig['module']('game.entities.game.upgrade-box')['requires']('game.entities.others.marketjs-entity','game.entities.game.loot-drop')['defines'](function(){
EntityUpgradeBox=EntityLootDrop['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/upgrade-box.png'),'sheetX':0x1,'sheetY':0x1
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.attached-weapon')['requires']('impact.entity-pool','game.entities.others.marketjs-entity','plugins.data.vector')['defines'](function(){
EntityAttachedWeapon=EntityMarketjsEntity['extend']({
'offsetPos':null,'init':function(_0x7f8a3,_0x25874b,_0x37a810){
this['parent'](_0x7f8a3,_0x25874b,_0x37a810),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0]),this['offsetPos']=new Vector2(_0x37a810['parentObj']['pos']['x']-this['pos']['x'],_0x37a810['parentObj']['pos']['y']-this['pos']['y']);

},'reset':function(_0x2be74e,_0x2040f3,_0x1d1549){
this['parent'](_0x2be74e,_0x2040f3,_0x1d1549),this['offsetPos']=new Vector2(_0x1d1549['parentObj']['pos']['x']-this['pos']['x'],_0x1d1549['parentObj']['pos']['y']-this['pos']['y']);

},'update':function(){
this['parent'](),this['pos']['x']=this['parentObj']['pos']['x']-this['offsetPos']['x'],this['pos']['y']=this['parentObj']['pos']['y']-this['offsetPos']['y'];

}
}),ig['EntityPool']['enableFor'](EntityAttachedWeapon);

}),ig['baked']=!0x0,ig['module']('game.entities.game.left-weapon')['requires']('game.entities.game.attached-weapon')['defines'](function(){
EntityLeftWeapon=EntityAttachedWeapon['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/left-weapon.png'),'sheetX':0x1,'sheetY':0x1
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.front-left-weapon')['requires']('game.entities.game.attached-weapon')['defines'](function(){
EntityFrontLeftWeapon=EntityAttachedWeapon['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/front-left-weapon.png'),'sheetX':0x1,'sheetY':0x1
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.front-right-weapon')['requires']('game.entities.game.attached-weapon')['defines'](function(){
EntityFrontRightWeapon=EntityAttachedWeapon['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/front-right-weapon.png'),'sheetX':0x1,'sheetY':0x1
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.right-weapon')['requires']('game.entities.game.attached-weapon')['defines'](function(){
EntityRightWeapon=EntityAttachedWeapon['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/right-weapon.png'),'sheetX':0x1,'sheetY':0x1
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.player-shield')['requires']('game.entities.game.attached-weapon')['defines'](function(){
EntityPlayerShield=EntityAttachedWeapon['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/shield.png'),'sheetX':0x1,'sheetY':0x1
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.player-explosion')['requires']('impact.entity-pool')['defines'](function(){
EntityPlayerExplosion=EntityMarketjsEntity['extend']({
'gravityFactor':0x0,'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/player-explosion.png'),'sheetX':0x3,'sheetY':0x3
},'timerLifetime':null,'init':function(_0x5a0138,_0x34ea73,_0x3b90a5){
this['parent'](_0x5a0138,_0x34ea73,_0x3b90a5),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0.1,[0x0,0x1,0x2,0x3,0x4,0x5,0x6]),this['lifeTimer']=new ig['Timer'](),this['pos']['x']-=this['size']['x']/0x2,this['pos']['y']-=this['size']['y']/0x2;

},'reset':function(_0x4585d7,_0x2c35eb,_0x9bd803){
this['parent'](_0x4585d7,_0x2c35eb,_0x9bd803),this['currentAnim']=this['idle']['rewind'](),this['lifeTimer']=new ig['Timer'](),this['pos']['x']-=this['size']['x']/0x2,this['pos']['y']-=this['size']['y']/0x2;

},'update':function(){
0.7<this['lifeTimer']['delta']()&&this['kill'](),this['parent']();

}
}),ig['EntityPool']['enableFor'](EntityPlayerExplosion);

}),ig['baked']=!0x0,ig['module']('game.entities.game.player-moves-vfx')['requires']('game.entities.game.attached-weapon')['defines'](function(){
EntityPlayerMovesVfx=EntityAttachedWeapon['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/plane-moves.png'),'sheetX':0x2,'sheetY':0x2
},'init':function(_0x4d8440,_0x108d4a,_0x1d2b4f){
this['parent'](_0x4d8440,_0x108d4a,_0x1d2b4f),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0.1,[0x0,0x1,0x2,0x3]);

},'setTopMiddlePosition':function(_0x3631ed,_0xe940f7){
this['parent'](_0x3631ed,_0xe940f7),this['offsetPos']=new Vector2(this['parentObj']['pos']['x']-this['pos']['x'],this['parentObj']['pos']['y']-this['pos']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.player-repair-vfx')['requires']('game.entities.others.marketjs-entity')['defines'](function(){
EntityPlayerRepairVfx=EntityMarketjsEntity['extend']({
'gravityFactor':0x0,'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/player-heal.png'),'sheetX':0x6,'sheetY':0x4
},'init':function(_0x69377a,_0x5ba937,_0xb09945){
this['parent'](_0x69377a,_0x5ba937,_0xb09945),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0.04,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12,0x13]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.repair-hammer')['requires']('impact.entity-pool','game.entities.others.marketjs-entity','plugins.data.vector')['defines'](function(){
EntityRepairHammer=EntityMarketjsEntity['extend']({
'gravityFactor':0x0,'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/hammer.png'),'sheetX':0x1,'sheetY':0x1
},'rotation':0x0,'init':function(_0x2cf8ee,_0x10ef29,_0x49205b){
this['parent'](_0x2cf8ee,_0x10ef29,_0x49205b),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0]);

},'reset':function(_0x219253,_0x218ccc,_0x1518cf){
this['parent'](_0x219253,_0x218ccc,_0x1518cf);

},'update':function(){
this['parent'](),this['currentAnim']['angle']=this['rotation'];

},'tweenPull':function(){

},'tweenHit':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.repair-hammer-right')['requires']('impact.entity-pool','game.entities.game.repair-hammer','game.entities.others.marketjs-entity','plugins.data.vector')['defines'](function(){
EntityRepairHammerRight=EntityRepairHammer['extend']({
'init':function(_0x2966db,_0x3f588e,_0x145453){
this['parent'](_0x2966db,_0x3f588e,_0x145453),this['currentAnim']['pivot']['x']=0.8*this['size']['x'],this['currentAnim']['pivot']['y']=0.8*this['size']['y'],this['rotation']=0.4,this['tweenPull']();

},'reset':function(_0x1fddda,_0x2c10ca,_0x4b6991){
this['parent'](_0x1fddda,_0x2c10ca,_0x4b6991);

},'update':function(){
this['parent']();

},'tweenPull':function(){
this['tween']({
'rotation':0.7
},0.1,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['tweenHit']();

}['bind'](this)
})['start']();

},'tweenHit':function(){
this['tween']({
'rotation':-0.7
},0.3,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.repair-hammer-left')['requires']('impact.entity-pool','game.entities.game.repair-hammer','game.entities.others.marketjs-entity','plugins.data.vector')['defines'](function(){
EntityRepairHammerLeft=EntityRepairHammer['extend']({
'init':function(_0x21901f,_0x59f4e7,_0x191105){
this['parent'](_0x21901f,_0x59f4e7,_0x191105),this['currentAnim']['pivot']['x']=0.2*this['size']['x'],this['currentAnim']['pivot']['y']=0.8*this['size']['y'],this['currentAnim']['flip']['x']=!0x0,this['rotation']=-0.4,this['tweenPull']();

},'reset':function(_0x534a13,_0x340198,_0xe7239a){
this['parent'](_0x534a13,_0x340198,_0xe7239a);

},'update':function(){
this['parent']();

},'tweenPull':function(){
this['tween']({
'rotation':-0.7
},0.1,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['tweenHit']();

}['bind'](this)
})['start']();

},'tweenHit':function(){
this['tween']({
'rotation':0.7
},0.3,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.repair-button')['requires']('impact.entity-pool','game.entities.others.marketjs-entity','plugins.data.vector')['defines'](function(){
EntityRepairButton=EntityMarketjsEntity['extend']({
'gravityFactor':0x0,'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/repair-button.png'),'sheetX':0x1,'sheetY':0x1
},'init':function(_0x1bc323,_0xbf8ae1,_0x1703ea){
this['parent'](_0x1bc323,_0xbf8ae1,_0x1703ea),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0]);

},'reset':function(_0x1edb9c,_0x5b99b4,_0x2502e4){
this['parent'](_0x1edb9c,_0x5b99b4,_0x2502e4);

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.player')['requires']('plugins.kvn-utility','game.entities.kvn-delay-execution','game.entities.others.marketjs-entity','game.entities.game-screenshake','game.entities.game.mini-score-notification','game.entities.game.bullet','game.entities.game.upgrade-box','game.entities.game.trap-item','game.entities.game.left-weapon','game.entities.game.front-left-weapon','game.entities.game.front-right-weapon','game.entities.game.right-weapon','game.entities.game.player-shield','game.entities.game.player-explosion','game.entities.game.enemy-explosion','game.entities.game.player-moves-vfx','game.entities.game.player-repair-vfx','game.entities.game.repair-hammer-right','game.entities.game.repair-hammer-left','game.entities.game.repair-button')['defines'](function(){
EntityPlayer=EntityMarketjsEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/plane.png'),'sheetX':0x6,'sheetY':0x6
},'gravityFactor':0x0,'zIndex':0xa,'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['BOTH'],'health':0x3,'barFrameRepairing':new ig['Image']('media/graphics/sprites/game/repairing-bar-frame.png'),'barFillRepairing':new ig['Image']('media/graphics/sprites/game/repairing-bar-fill.png'),'isMoved':!0x1,'posClickOffsetX':0x0,'timerShoot':null,'powerLevel':0x1,'leftWeapon':null,'frontLeftWeapon':null,'frontRightWeapon':null,'rightWeapon':null,'shield':null,'movesVfx':null,'isUsingShield':!0x1,'timerInvicibility':null,'shootInterval':0.07,'fixSfxIndex':0x0,'playerPosY':0x0,'timerPlayerMoveIn':null,'playerMovingIn':!0x1,'timerDamagedAnimation':null,'isBroken':!0x1,'repairStatus':0x0,'timerRepairTextBlink':null,'savedRepairTextColor':'#ffffff','timerSpawnRepairHammer':null,'modifierSpawnRepairHammer':0x0,'lastRepairHammer':0x0,'lastRepairHammerTap':0x0,'repairButton':null,'repairVfx':null,'moveInterval':0.001,'gradualMoveTimeStep':0.1,'closeMoveTimeStep':0.8,'moveStep':0.1,'reachMousePosX':!0x1,'lastMouseX':null,'canMove':!0x1,'init':function(_0x4c55b0,_0x20773e,_0x306b7a){
this['parent'](_0x4c55b0,_0x20773e,_0x306b7a),this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0]),this['damaged']=new ig['Animation'](this['idleSheet'],0.1,[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa,0xb]),this['repair']=new ig['Animation'](this['idleSheet'],0.04,[0xc,0xd,0xe,0xf,0x10,0x11,0x12,0x13,0x14,0x15,0x16,0x17,0x18,0x19,0x1a,0x1b,0x1c,0x1d,0x1e,0x1f]),this['currentAnim']=this['idle'],this['offset']['x']=0.2*this['size']['x'],this['offset']['y']=0.4*this['size']['y'],this['size']['x']*=0.6,this['size']['y']/=0x2,this['timerShoot']=new ig['Timer'](),this['timerDamagedAnimation']=new ig['Timer'](),this['timerRepairTextBlink']=new ig['Timer'](),this['timerInvicibility']=new ig['Timer'](),this['timerPlayerMoveIn']=new ig['Timer'](),this['timerSpawnRepairHammer']=new ig['Timer'](),this['playerPosY']=this['pos']['y'],this['enableMoveVfx'](),this['playerMoveIn']();

},'update':function(){
if(!this['controller']['isGamePause']&&!this['controller']['isGameOver']){
if(this['isBroken']){
this['isMoved']=!0x1;
if(null==this['repairButton']){
var _0x430d40=this['getMiddlePosition']();
this['repairButton']=ig['game']['spawnEntity'](EntityRepairButton,-0x3e8,-0x3e8,{
'controller':this['controller']
}),_0x430d40['x']>this['controller']['rWidthH']?this['repairButton']['setMiddlePosition'](_0x430d40['x']-this['size']['x']-this['repairButton']['size']['x']/0x2,_0x430d40['y']+0xa):this['repairButton']['setMiddlePosition'](_0x430d40['x']+this['size']['x']+this['repairButton']['size']['x']/0x2,_0x430d40['y']+0xa);

}if(0x1<this['timerSpawnRepairHammer']['delta']()+this['modifierSpawnRepairHammer']){
var _0x430d40=this['getMiddlePosition'](),_0x192db4={
'controller':this['controller']
},_0x4a6738=this['size']['x']/0x2;
0x0==this['lastRepairHammer']?(ig['game']['spawnEntity'](EntityRepairHammerRight,_0x430d40['x']+_0x4a6738,_0x430d40['y']-this['size']['y']-0x14,_0x192db4),this['lastRepairHammer']=0x1):(ig['game']['spawnEntity'](EntityRepairHammerLeft,_0x430d40['x']-0x3*_0x4a6738,_0x430d40['y']-this['size']['y']-0x14,_0x192db4),this['lastRepairHammer']=0x0),this['repairPlane'](0xa),this['timerSpawnRepairHammer']['reset'](),this['modifierSpawnRepairHammer']=0x0;

}
}else 0x0>ig['game']['io']['getClickPos']()['x']&&ig['game']['io']['getClickPos']()['x']>ig['system']['realWidth']&&(this['isMoved']=!0x1);
this['movePlayer'](),!this['controller']['isGameOver']&&!this['controller']['isGamePause']&&(this['timerShoot']['delta']()>this['shootInterval']&&this['canMove'])&&(this['shoot'](),this['timerShoot']['reset']()),this['isBroken']&&ig['input']['pressed']('click')&&(this['currentAnim']!=this['repair']&&(this['currentAnim']=this['repair']),null==this['repairVfx']&&(_0x430d40=this['getMiddlePosition'](),this['repairVfx']=ig['game']['spawnEntity'](EntityPlayerRepairVfx,-0x3e8,-0x3e8,{
'controller':this['controller'],'zIndex':this['zIndex']+0x1
}),this['repairVfx']['setMiddlePosition'](_0x430d40['x'],_0x430d40['y'])),this['repairPlane'](0xa),_0x430d40=this['getMiddlePosition'](),_0x192db4={
'controller':this['controller']
},_0x4a6738=this['size']['x']/0x2,0x0==this['lastRepairHammerTap']?(ig['game']['spawnEntity'](EntityRepairHammerRight,_0x430d40['x'],_0x430d40['y']-this['size']['y']-0x32,_0x192db4),this['lastRepairHammerTap']=0x1):(ig['game']['spawnEntity'](EntityRepairHammerLeft,_0x430d40['x']-0x2*_0x4a6738,_0x430d40['y']-this['size']['y']-0x32,_0x192db4),this['lastRepairHammerTap']=0x0),this['modifierSpawnRepairHammer']+=0.5),this['isUsingShield']&&0x5<this['timerInvicibility']['delta']()&&this['disableShield'](),this['parent']();

}
},'check':function(_0x1205f5){
_0x1205f5 instanceof EntityUpgradeBox&&(0x3>this['powerLevel']?this['upgradePower']():(this['controller']['addScore'](0xf),this['getMiddlePosition']()['x']>this['controller']['rWidthH']?ig['game']['spawnEntity'](EntityMiniScoreNotification,this['pos']['x']-0xa,this['pos']['y']-0xa,{
'text':'+15','controller':this['controller']
}):ig['game']['spawnEntity'](EntityMiniScoreNotification,this['pos']['x']+this['size']['x']+0xa,this['pos']['y']-0xa,{
'text':'+15','controller':this['controller']
}),ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['smallBonus'])),_0x1205f5['kill']()),_0x1205f5 instanceof EntityTrapItem&&_0x1205f5['trapActivate']();

},'requestToMove':function(){
!this['controller']['isGameOver']&&!this['controller']['isGamePause']&&(!this['isBroken']&&0xa<ig['game']['io']['getClickPos']()['x']&&ig['game']['io']['getClickPos']()['x']<ig['system']['realWidth']-0xa)&&(this['isMoved']=!0x0,this['posClickOffsetX']=ig['game']['io']['getClickPos']()['x']-this['pos']['x']);

},'requestToStop':function(){
this['isMoved']=!0x1;

},'movePlayer':function(){
if(this['playerMovingIn']){
var _0x556efc=this['timerPlayerMoveIn']['delta']();
0x1<_0x556efc&&(_0x556efc=0x1,this['playerMovingIn']=!0x1,this['canMove']=!0x0),this['pos']['y']=ig['KvnUtility']['lerp'](this['playerPosY']+0xc8,this['playerPosY'],_0x556efc);

}if(this['isMoved']&&this['canMove']){
var _0x556efc=ig['game']['io']['getClickPos']()['x'],_0x39d185=_0x556efc-this['size']['x']/0x2,_0x2a8a5b=ig['system']['width']-this['size']['x']-0x5;
0x5>_0x39d185?_0x39d185=0x5:_0x39d185>_0x2a8a5b&&(_0x39d185=_0x2a8a5b),null==this['lastMouseX']||this['lastMouseX']!=_0x556efc?(this['pos']['x']=this['reachMousePosX']?ig['KvnUtility']['lerp'](this['pos']['x'],_0x39d185,this['closeMoveTimeStep']):ig['KvnUtility']['lerp'](this['pos']['x'],_0x39d185,this['gradualMoveTimeStep']),this['moveStep']=this['gradualMoveTimeStep']):(this['moveStep']+=this['gradualMoveTimeStep'],0x1<this['moveStep']&&(this['moveStep']=0x1,this['reachMousePosX']=!0x0),this['pos']['x']=ig['KvnUtility']['lerp'](this['pos']['x'],_0x39d185,this['moveStep'])),this['lastMouseX']=_0x556efc,this['controller']['killTutorial']();

}else this['lastMouseX']=null,this['reachMousePosX']=!0x1;

},'shoot':function(){
if(this['isMoved']){
if(0x1==this['powerLevel']){
var _0x20e8a5={
'vel':{
'x':0x0,'y':-0x7d0
},'controller':this['controller']
};
ig['game']['spawnEntity'](EntityBullet,this['pos']['x']+this['size']['x']/0x2,this['pos']['y']-0x14,_0x20e8a5);

}else{
if(0x2==this['powerLevel'])_0x20e8a5={
'vel':{
'x':0x0,'y':-0x7d0
},'controller':this['controller']
},ig['game']['spawnEntity'](EntityBullet,this['pos']['x']+this['size']['x']/0x2,this['pos']['y']-0x14,_0x20e8a5),ig['game']['spawnEntity'](EntityBullet,this['pos']['x']+this['size']['x']/0x2-0x2c,this['pos']['y']-0xf,_0x20e8a5),ig['game']['spawnEntity'](EntityBullet,this['pos']['x']+this['size']['x']/0x2+0x2c,this['pos']['y']-0xf,_0x20e8a5),null==this['frontLeftWeapon']&&(_0x20e8a5={
'controller':this['controller'],'parentObj':this
},this['frontLeftWeapon']=ig['game']['spawnEntity'](EntityFrontLeftWeapon,this['pos']['x']+0x2,this['pos']['y']-0x8,_0x20e8a5)),null==this['frontRightWeapon']&&(_0x20e8a5={
'controller':this['controller'],'parentObj':this
},this['frontRightWeapon']=ig['game']['spawnEntity'](EntityFrontRightWeapon,this['pos']['x']+0x64,this['pos']['y']-0x8,_0x20e8a5));
else{
if(0x3==this['powerLevel']){
var _0x20e8a5={
'vel':{
'x':0x0,'y':-0x7d0
},'controller':this['controller']
},_0x3a0c41={
'vel':{
'x':-0x12c,'y':-0x7d0
},'controller':this['controller']
},_0xd84774={
'vel':{
'x':0x12c,'y':-0x7d0
},'controller':this['controller']
};
ig['game']['spawnEntity'](EntityBullet,this['pos']['x']+this['size']['x']/0x2,this['pos']['y']-0x14,_0x20e8a5),ig['game']['spawnEntity'](EntityBullet,this['pos']['x']+this['size']['x']/0x2-0x2c,this['pos']['y']-0xf,_0x20e8a5),ig['game']['spawnEntity'](EntityBullet,this['pos']['x']+this['size']['x']/0x2+0x2c,this['pos']['y']-0xf,_0x20e8a5),ig['game']['spawnEntity'](EntityBullet,this['pos']['x']+this['size']['x']/0x2-0x46,this['pos']['y']-0x5,_0x3a0c41),ig['game']['spawnEntity'](EntityBullet,this['pos']['x']+this['size']['x']/0x2+0x46,this['pos']['y']-0x5,_0xd84774),null==this['leftWeapon']&&(_0x20e8a5={
'controller':this['controller'],'parentObj':this
},this['leftWeapon']=ig['game']['spawnEntity'](EntityLeftWeapon,this['pos']['x']-0x16,this['pos']['y'],_0x20e8a5)),null==this['rightWeapon']&&(_0x20e8a5={
'controller':this['controller'],'parentObj':this
},this['rightWeapon']=ig['game']['spawnEntity'](EntityRightWeapon,this['pos']['x']+0x7c,this['pos']['y'],_0x20e8a5));

}
}
}ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['playerShoot']);

}
},'repairPlane':function(_0x410459){
this['repairStatus']+=_0x410459,0x64<=this['repairStatus']&&(this['repairStatus']=0x64,this['playerFixed']()),0x0==this['fixSfxIndex']?ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['fixing1']):0x1==this['fixSfxIndex']?ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['fixing2']):(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['fixing3']),this['fixSfxIndex']=0x0),this['fixSfxIndex']++;

},'upgradePower':function(){
0x3>this['powerLevel']&&(this['powerLevel']++,ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['upgrade']));

},'downgradePower':function(){
0x1<this['powerLevel']&&this['powerLevel']--,0x2==this['powerLevel']?(null!=this['leftWeapon']&&(this['leftWeapon']['kill'](),this['leftWeapon']=null),null!=this['rightWeapon']&&(this['rightWeapon']['kill'](),this['rightWeapon']=null)):0x1==this['powerLevel']&&(null!=this['frontLeftWeapon']&&(this['frontLeftWeapon']['kill'](),this['frontLeftWeapon']=null),null!=this['frontRightWeapon']&&(this['frontRightWeapon']['kill'](),this['frontRightWeapon']=null));

},'receiveDamage':function(_0x16c65d){
!this['controller']['isGameOver']&&!this['isUsingShield']&&!this['isBroken']&&(this['health']-=_0x16c65d,this['currentAnim']=this['damaged'],this['isBroken']=!0x0,this['disableMoveVfx'](),0x0<this['health']?(this['timerDamagedAnimation']['reset'](),this['repairStatus']=0x0,this['downgradePower'](),this['controller']['playerBroken'](),ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['hit']),_0x16c65d=this['getMiddlePosition'](),ig['game']['spawnEntity'](EntityPlayerExplosion,_0x16c65d['x'],_0x16c65d['y'],{
'zIndex':this['zIndex']+0x1,'controller':this['controller']
}),ig['game']['spawnEntity'](EntityGameScreenshake,0x0,0x0,{
'duration':0x1,'controller':this['controller']
})):this['kill']());

},'kill':function(){
this['controller']['gameOver']();
var _0x3fea20=this['getMiddlePosition']();
ig['game']['spawnEntity'](EntityPlayerExplosion,_0x3fea20['x'],_0x3fea20['y'],{
'zIndex':this['zIndex']+0x1,'controller':this['controller']
}),ig['game']['spawnEntity'](EntityGameScreenshake,0x0,0x0,{
'duration':0x1,'controller':this['controller']
}),ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['explode']),ig['game']['spawnEntity'](EntityKvnDelayExecution,0x0,0x0,{
'controller':this
})['setTimeOut'](0.4,function(){
ig['game']['spawnEntity'](EntityPlayerExplosion,_0x3fea20['x'],_0x3fea20['y'],{
'zIndex':this['zIndex']+0x1,'controller':this['controller']
}),ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['explode']);

}['bind'](this)),ig['game']['spawnEntity'](EntityKvnDelayExecution,0x0,0x0,{
'controller':this
})['setTimeOut'](0.8,function(){
ig['game']['spawnEntity'](EntityPlayerExplosion,_0x3fea20['x']+0x1e,_0x3fea20['y']+0x1e,{
'zIndex':this['zIndex']+0x1,'controller':this['controller']
}),ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['explode']);

}['bind'](this)),ig['game']['spawnEntity'](EntityKvnDelayExecution,0x0,0x0,{
'controller':this
})['setTimeOut'](1.2,function(){
ig['game']['spawnEntity'](EntityPlayerExplosion,_0x3fea20['x']-0x1e,_0x3fea20['y']-0x1e,{
'zIndex':this['zIndex']+0x1,'controller':this['controller']
}),ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['explode']);

}['bind'](this)),ig['game']['spawnEntity'](EntityKvnDelayExecution,0x0,0x0,{
'controller':this
})['setTimeOut'](1.6,function(){
ig['game']['spawnEntity'](EntityPlayerExplosion,_0x3fea20['x']-0x1e,_0x3fea20['y']+0x1e,{
'zIndex':this['zIndex']+0x1,'controller':this['controller']
}),ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['explode']);

}['bind'](this)),ig['game']['spawnEntity'](EntityKvnDelayExecution,0x0,0x0,{
'controller':this
})['setTimeOut'](0x2,function(){
ig['game']['spawnEntity'](EntityPlayerExplosion,_0x3fea20['x']+0x1e,_0x3fea20['y']-0x1e,{
'zIndex':this['zIndex']+0x1,'controller':this['controller']
}),ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['explode']);

}['bind'](this));

},'playerFixed':function(){
this['isBroken']=!0x1,this['currentAnim']=this['idle'],ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['revive']),this['enableShield'](),this['enableMoveVfx'](),this['controller']['playerFixed'](),this['repairButton']['kill'](),this['repairButton']=null,null!=this['repairVfx']&&(this['repairVfx']['kill'](),this['repairVfx']=null);

},'enableShield':function(){
if(null!=this['shield'])console['log']('Shield\x20already\x20enabled');
else{
var _0x311d8f={
'controller':this['controller'],'parentObj':this
},_0x57ceb1=this['getTopMiddlePosition'](),_0x57ceb1=new Vector2(_0x57ceb1['x']-0xc3,_0x57ceb1['y']-0x78);
this['shield']=ig['game']['spawnEntity'](EntityPlayerShield,_0x57ceb1['x'],_0x57ceb1['y'],_0x311d8f),this['isUsingShield']=!0x0,this['shieldDurability']=0x5,this['timerInvicibility']['reset']();

}
},'disableShield':function(){
this['isUsingShield']=!0x1,this['shield']['kill'](),this['shield']=null;

},'enableMoveVfx':function(){
if(null!=this['movesVfx'])console['log']('Moves\x20Vfx\x20already\x20enabled');
else{
var _0x4e21fb={
'controller':this['controller'],'parentObj':this
},_0x56665e=this['getBottomMiddlePosition']();
new Vector2(_0x56665e['x'],_0x56665e['y']),this['movesVfx']=ig['game']['spawnEntity'](EntityPlayerMovesVfx,-0x3e8,-0x3e8,_0x4e21fb),this['movesVfx']['setTopMiddlePosition'](_0x56665e['x'],_0x56665e['y']-0x1e);

}
},'disableMoveVfx':function(){
null!=this['movesVfx']&&(this['movesVfx']['kill'](),this['movesVfx']=null);

},'draw':function(){
this['parent']();
if(!this['controller']['isGameOver']){
var _0x407352=ig['system']['context'];
_0x407352['save']();
if(this['isBroken']){
var _0x37cbb8=this['getBottomMiddlePosition'](),_0x378260=_0x37cbb8['x']-this['barFrameRepairing']['width']/0x2-ig['game']['screen']['x'],_0x34e91b=_0x37cbb8['y']+0x14-ig['game']['screen']['y'],_0x508989=this['barFrameRepairing']['width']*this['repairStatus']/0x64;
this['barFrameRepairing']['draw'](_0x378260,_0x34e91b),0x0<_0x508989&&this['barFillRepairing']['draw'](_0x378260,_0x34e91b,0x0,0x0,_0x508989,this['barFrameRepairing']['height']),_0x378260=_STRINGS['Game']['TapToFix'],0.15<this['timerRepairTextBlink']['delta']()&&(this['savedRepairTextColor']='#ffffff'==this['savedRepairTextColor']?'#42acf8':'#ffffff',this['timerRepairTextBlink']['reset']()),_0x407352['fillStyle']=this['savedRepairTextColor'],_0x407352['font']='bold\x2040px\x20porkys',_0x407352['textAlign']='center',_0x407352['textBaseline']='alphabetic',_0x407352['fillText'](_0x378260,_0x37cbb8['x']-ig['game']['screen']['x'],_0x34e91b+this['barFrameRepairing']['height']+0x28);

}_0x407352['restore']();

}
},'playerMoveIn':function(){
this['playerMovingIn']||(this['playerMovingIn']=!0x0,this['timerPlayerMoveIn']['reset'](),this['canMove']=!0x1);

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
},'init':function(_0x1570cc,_0x3565c4,_0x4ae149){
this['parent'](_0x1570cc,_0x3565c4,_0x4ae149),this['_offset']['x']=this['offset']['x'],this['_offset']['y']=this['offset']['y'],this['_size']['x']=this['size']['x'],this['_size']['y']=this['size']['y'],this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x1db42d=ig['system']['context'];
_0x1db42d['save'](),_0x1db42d['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x1db42d['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0),_0x1db42d['restore']();

},'setScale':function(_0x526a21,_0x21095d){
var _0xd86b1=this['size']['x'],_0x5d97f1=this['size']['y'];
this['scale']['x']=_0x526a21||this['scale']['x'],this['scale']['y']=_0x21095d||this['scale']['y'],this['_scale']['x']=this['scale']['x']/ ig['system']['scale'],this['_scale']['y']=this['scale']['y']/ ig['system']['scale'],this['offset']['x']=this['_offset']['x']*this['_scale']['x'],this['offset']['y']=this['_offset']['y']*this['_scale']['y'],this['size']['x']=this['_size']['x']*this['_scale']['x'],this['size']['y']=this['_size']['y']*this['_scale']['y'],this['pos']['x']+=(_0xd86b1-this['size']['x'])/0x2,this['pos']['y']+=(_0x5d97f1-this['size']['y'])/0x2;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.enemy-green')['requires']('impact.entity-pool','plugins.scale','game.entities.game.enemy','game.entities.game.enemy-explosion')['defines'](function(){
EntityEnemyGreen=EntityEnemy['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/green-spore.png'),'sheetX':0x8,'sheetY':0x5
},'healthLimit1':0x14,'healthLimit2':0x32,'healthLimit3':0x5a
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.enemy-orange')['requires']('impact.entity-pool','plugins.scale','plugins.kvn-utility','game.entities.game.enemy','game.entities.game.enemy-green','game.entities.game.enemy-explosion')['defines'](function(){
EntityEnemyOrange=EntityEnemy['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/orange-spore.png'),'sheetX':0x8,'sheetY':0x5
},'healthLimit1':0x28,'healthLimit2':0x50,'healthLimit3':0x64
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.enemy-red')['requires']('impact.entity-pool','plugins.scale','game.entities.game.enemy','game.entities.game.enemy-orange','game.entities.game.enemy-explosion')['defines'](function(){
EntityEnemyRed=EntityEnemy['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/red-spore.png'),'sheetX':0x8,'sheetY':0x5
},'healthLimit1':0x28,'healthLimit2':0x50,'healthLimit3':0x78
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.drone')['requires']('game.entities.others.marketjs-entity','game.entities.game.upgrade-box','game.entities.game.trap-item')['defines'](function(){
EntityDrone=EntityMarketjsEntity['extend']({
'zIndex':0x14,'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/drone.png'),'sheetX':0x2,'sheetY':0x2
},'gravityFactor':0x0,'movementSpeed':0x12c,'timerLifetime':null,'loot':null,'isLootDropped':!0x1,'lootSpawnPos':{
'x':0x7e,'y':0xd0
},'init':function(_0x52abe0,_0x1f159c,_0x2b49b2){
this['parent'](_0x52abe0,_0x1f159c,_0x2b49b2),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0.05,[0x0,0x1,0x2,0x3]),this['vel']['x']=this['movementSpeed'],this['timerLifetime']=new ig['Timer'](),ig['global']['wm']||(this['loot']=ig['game']['spawnEntity'](EntityUpgradeBox,this['lootSpawnPos']['x'],this['lootSpawnPos']['y'],{
'controller':this['controller'],'parentObj':this
}));

},'update':function(){
this['controller']['isGamePause']||(this['parent'](),this['isLootDropped']?this['loot']=null:(this['loot']['setTopMiddlePosition'](this['pos']['x']+this['lootSpawnPos']['x'],this['pos']['y']+this['lootSpawnPos']['y']),this['loot']['vel']['y']=0x64),0xa<this['timerLifetime']['delta']()&&(!this['isLootDropped']&&null!=this['loot']&&this['loot']['kill'](),this['kill']()));

}
});

}),ig['baked']=!0x0,ig['module']('plugins.textwrapper')['requires']('plugins.kvn-utility')['defines'](function(){
ig['Textwrapper']=ig['Class']['extend']({
'textFontSize':0xc,'textFont':'walibi-holland,\x20Charcoal,\x20wwbd','textLineHeight':0xc,'textHeight':0x0,'textSpacing':0x0,'textAlign':'left','init':function(_0x3e8f17,_0x2992e0){
_0x3e8f17&&(this['textLineHeight']=this['textFontSize']=_0x3e8f17),_0x2992e0&&(this['textFont']=_0x2992e0);

},'wrapText':function(_0x4f05e9,_0x130f87){
if(!_0x4f05e9||''==_0x4f05e9||0x0>=_0x130f87)return[];
var _0x369422=ig['system']['context'];
_0x369422['font']=this['textFontSize']+'px\x20'+this['textFont'];
var _0x1ababd=_0x4f05e9['split']('\x20'),_0x227580='',_0x40cfae=[];
if(0x1==_0x1ababd['length'])for(var _0x5a7c8b=0x0;
_0x5a7c8b<_0x4f05e9['length'];
_0x5a7c8b++){
var _0x5acdcc=_0x227580+_0x4f05e9[_0x5a7c8b],_0x6ed2fa=_0x369422['measureText'](_0x5acdcc),_0x6ed2fa=_0x6ed2fa['width'];
_0x6ed2fa>_0x130f87&&0x0<_0x5a7c8b?(_0x40cfae['push'](_0x227580),_0x227580=_0x4f05e9[_0x5a7c8b]):_0x227580=_0x5acdcc;

}else{
for(_0x5a7c8b=0x0;
_0x5a7c8b<_0x1ababd['length'];
_0x5a7c8b++)_0x5acdcc=_0x227580+_0x1ababd[_0x5a7c8b]+'\x20',_0x6ed2fa=_0x369422['measureText'](_0x5acdcc),_0x6ed2fa=_0x6ed2fa['width'],'\x0a'==_0x1ababd[_0x5a7c8b]?(_0x40cfae['push'](_0x227580),_0x227580=''):_0x6ed2fa>_0x130f87&&0x0<_0x5a7c8b?(_0x40cfae['push'](_0x227580),_0x227580=_0x1ababd[_0x5a7c8b]+'\x20'):_0x227580=_0x5acdcc;
'\x20'==_0x227580['substr'](_0x227580['length']-0x1)&&(_0x227580=_0x227580['substr'](0x0,_0x227580['length']-0x1));

}return _0x40cfae['push'](_0x227580),this['textHeight']=(this['textLineHeight']+0x4)*_0x40cfae['length'],_0x40cfae;

},'fillTextWithSpacing':function(_0x3b27a4,_0x44c854,_0x39bf80,_0x2d7190,_0x1ce812){
var _0x4b2c82=0x0;
_0x3b27a4['save'](),_0x3b27a4['font']=this['textFontSize']+'px\x20'+this['textFont'],_0x3b27a4['restore']();
for(var _0x21da38=0x0;
_0x21da38<_0x44c854['length']-0x1;
_0x21da38++)char=_0x44c854['substr'](_0x21da38,0x1),_0x3b27a4['save'](),_0x3b27a4['font']=this['textFontSize']+'px\x20'+this['textFont'],_0x4b2c82+=_0x3b27a4['measureText'](char)['width'],_0x3b27a4['restore']();
_0x4b2c82-=_0x1ce812*(_0x44c854['length']+0x2),_0x3b27a4['save'](),_0x3b27a4['font']=this['textFontSize']+'px\x20'+this['textFont'],wAll=_0x3b27a4['measureText'](_0x44c854)['width'],'center'==this['textAlign']&&(_0x39bf80-=_0x4b2c82/0x2);
do char=_0x44c854['substr'](0x0,0x1),_0x44c854=_0x44c854['substr'](0x1),_0x3b27a4['fillText'](char,_0x39bf80,_0x2d7190),wShorter=''==_0x44c854?0x0:_0x3b27a4['measureText'](_0x44c854)['width'],wChar=wAll-wShorter,_0x39bf80+=wChar-_0x1ce812,wAll=wShorter;
while(''!=_0x44c854);
_0x3b27a4['restore']();

},'fillStrokedTextWithSpacing':function(_0x319a1a,_0x5bfeb5,_0x2d49d5,_0x8ac6dc,_0x325141){
var _0x2f8543=0x0;
_0x319a1a['save'](),_0x319a1a['font']=this['textFontSize']+'px\x20'+this['textFont'],_0x319a1a['restore']();
for(var _0x1b6a38=0x0;
_0x1b6a38<_0x5bfeb5['length'];
_0x1b6a38++)char=_0x5bfeb5['substr'](_0x1b6a38,0x1),_0x319a1a['save'](),_0x319a1a['font']=this['textFontSize']+'px\x20'+this['textFont'],_0x2f8543+=_0x319a1a['measureText'](char)['width'],_0x319a1a['restore']();
_0x2f8543+=_0x325141*(_0x5bfeb5['length']-0x2),_0x319a1a['save'](),_0x319a1a['font']='bold\x20'+this['textFontSize']+'px\x20'+this['textFont'],wAll=_0x319a1a['measureText'](_0x5bfeb5)['width'],'center'==this['textAlign']&&(_0x2d49d5-=_0x2f8543/0x2);
do char=_0x5bfeb5['substr'](0x0,0x1),_0x5bfeb5=_0x5bfeb5['substr'](0x1),ig['KvnUtility']['drawStrokedText'](_0x319a1a,char,_0x2d49d5,_0x8ac6dc,'#000000',0x2),wShorter=''==_0x5bfeb5?0x0:_0x319a1a['measureText'](_0x5bfeb5)['width'],wChar=wAll-wShorter,_0x2d49d5+=wChar+_0x325141,wAll=wShorter;
while(''!=_0x5bfeb5);
_0x319a1a['restore']();

},'drawTextList':function(_0x82af78,_0x58310a,_0x1a7048){
if(_0x82af78&&_0x82af78['length']&&!(0x0>=_0x82af78['length'])){
var _0x21010f=ig['system']['context'];
_0x21010f['font']=this['textFontSize']+'px\x20'+this['textFont'];
for(var _0x3eda85=0x0,_0x1ad003=0x0;
_0x1ad003<_0x82af78['length'];
_0x1ad003++)this['fillTextWithSpacing'](_0x21010f,_0x82af78[_0x1ad003],_0x58310a,_0x1a7048+_0x3eda85,this['textSpacing']),_0x3eda85+=this['textLineHeight']+0x4;

}
},'drawStrokedTextList':function(_0x5109ef,_0x4fbd19,_0x45cbba){
if(_0x5109ef&&_0x5109ef['length']&&!(0x0>=_0x5109ef['length'])){
var _0x522974=ig['system']['context'];
_0x522974['font']=this['textFontSize']+'px\x20'+this['textFont'];
for(var _0x4499e2=0x0,_0x457d11=0x0;
_0x457d11<_0x5109ef['length'];
_0x457d11++)this['fillStrokedTextWithSpacing'](_0x522974,_0x5109ef[_0x457d11],_0x4fbd19,_0x45cbba+_0x4499e2,this['textSpacing']),_0x4499e2+=this['textLineHeight']+0x4;

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-restart')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityButtonRestart=EntityButton['extend']({
'gravityFactor':0x0,'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/button-restart.png'),'sheetX':0x1,'sheetY':0x1
},'scaling':!0x0,'offsetY':0x0,'pointerFocus':!0x1,'init':function(_0x429382,_0xf46d4,_0x3f343a){
this['parent'](_0x429382,_0xf46d4,_0x3f343a),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0]);

},'update':function(){
this['parent'](),this['pointerCollide']();

},'pointerCollide':function(){
if(!ig['ua']['mobile']&&!ig['game']['easing']){
var _0x5cf43c=ig['game']['getEntitiesByType'](EntityPointerExtended)[0x0];
if(!this['pointerFocus']||!(this['pos']['x']<=_0x5cf43c['pos']['x']&&this['pos']['y']<=_0x5cf43c['pos']['y']&&this['pos']['x']+this['size']['x']>=_0x5cf43c['pos']['x']&&this['pos']['y']+this['size']['y']+0x5>=_0x5cf43c['pos']['y']))this['pos']['x']<=_0x5cf43c['pos']['x']&&this['pos']['y']<=_0x5cf43c['pos']['y']&&this['pos']['x']+this['size']['x']>=_0x5cf43c['pos']['x']&&this['pos']['y']+this['size']['y']>=_0x5cf43c['pos']['y']?this['pointerFocus']||(this['offsetY']=-0x5,this['pointerFocus']=!0x0):this['pointerFocus']&&(this['offsetY']=0x0,this['pointerFocus']=!0x1);

}
},'clicked':function(){
this['parent'](),!0x1==ig['game']['easing']&&(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['buttonClick']),ig['game']['easing']=!0x0,this['tween']({
'bodyScale':0.8
},0.1,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['tween']({
'bodyScale':0x1
},0.1,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
ig['game']['gotoGame']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']());

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.pop-up-gameover')['requires']('plugins.kvn-utility','plugins.textwrapper','game.entities.others.marketjs-entity','game.entities.buttons.button','game.entities.buttons.button-home','game.entities.buttons.button-restart')['defines'](function(){
EntityPopUpGameover=EntityMarketjsEntity['extend']({
'gravityFactor':0x0,'zIndex':0x32,'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/game-over-window.png'),'sheetX':0x1,'sheetY':0x1
},'titleText':new ig['Image']('media/graphics/sprites/game/game-over-text.png'),'buttonRestart':null,'buttonHome':null,'init':function(_0x59a8e5,_0x45747f,_0x330729){
this['parent'](_0x59a8e5,_0x45747f,_0x330729),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0]),this['setMiddlePosition'](_0x330729['controller']['rWidthH'],_0x330729['controller']['rHeightH']),this['pos']['y']+=ig['system']['height'],this['blackBg']=ig['game']['spawnEntity'](EntityBlackBackground,0x0,0x0,{
'controller':this['controller'],'zIndex':this['zIndex']-0x1
}),this['buttonRestart']=ig['game']['spawnEntity'](EntityButtonRestart,ig['system']['width'],ig['system']['height'],{
'controller':this['controller'],'zIndex':this['zIndex']+0x1
}),this['buttonHome']=ig['game']['spawnEntity'](EntityButtonHome,ig['system']['width'],ig['system']['height'],{
'controller':this['controller'],'zIndex':this['zIndex']+0x1
});

},'update':function(){
this['parent'](),this['buttonRestart']['pos']['x']=this['pos']['x']+0x1*this['size']['x']/0x4-0x1*this['buttonRestart']['size']['x']/0x2,this['buttonRestart']['pos']['y']=this['pos']['y']+0x1a*this['size']['y']/0x14-0x1*this['buttonRestart']['size']['y']/0x2+this['buttonRestart']['offsetY'],this['buttonHome']['pos']['x']=this['pos']['x']+0x3*this['size']['x']/0x4-0x1*this['buttonHome']['size']['x']/0x2,this['buttonHome']['pos']['y']=this['pos']['y']+0x1a*this['size']['y']/0x14-0x1*this['buttonHome']['size']['y']/0x2+this['buttonHome']['offsetY'];

},'draw':function(){
this['parent'](),ig['system']['context']['save']();
var _0x3aa9fd=this['pos']['y']+2.6*this['size']['y']/0x14+0x14;
this['titleText']['draw'](this['pos']['x']+0x1*this['size']['x']/0x2-this['titleText']['width']/0x2,_0x3aa9fd);
var _0x246add=ig['system']['context'],_0x526a63=0x69,_0x1fa3b3=this['pos']['x']+this['size']['x']/0x2,_0x3aa9fd=_0x3aa9fd+_0x526a63+0x2d+0x78,_0x1bb5e6=_STRINGS['Game']['Score']+':\x20'+parseInt(this['controller']['score']||0x0)['toLocaleString']();
_0x246add['textAlign']='left',_0x246add['font']='bold\x20'+_0x526a63+'px\x20porkys',_0x246add['fillStyle']='#ffffff';
var _0x45a192=new ig['Textwrapper'](_0x526a63,'porkys'),_0x1bb5e6=_0x45a192['wrapText'](_0x1bb5e6,0x3c1);
_0x45a192['textSpacing']=0x2,_0x45a192['textAlign']='center',_0x45a192['drawStrokedTextList'](_0x1bb5e6,_0x1fa3b3,_0x3aa9fd),_0x3aa9fd+=_0x526a63+0x2d+0xa,_0x526a63=0x5f,_0x246add['font']='bold\x20'+_0x526a63+'px\x20porkys',_0x246add['textAlign']='left',_0x1bb5e6=_STRINGS['Game']['Highscore']+':\x20'+parseInt(this['controller']['getHighscore']()||0x0)['toLocaleString'](),_0x45a192=new ig['Textwrapper'](_0x526a63,'porkys'),_0x1bb5e6=_0x45a192['wrapText'](_0x1bb5e6,0x3c1),_0x45a192['textSpacing']=0x2,_0x45a192['textAlign']='center',_0x45a192['drawStrokedTextList'](_0x1bb5e6,_0x1fa3b3,_0x3aa9fd),ig['system']['context']['restore']();

},'easeOut':function(){
this['blackBg']['easeOut'](),this['tween']({
'pos':{
'y':this['pos']['y']-ig['system']['height']
}
},0.2,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['pos']['y']+=0x2*ig['system']['height'];

}['bind'](this)
})['start']();

},'easeIn':function(){
this['blackBg']['easeIn'](),this['tween']({
'pos':{
'y':this['pos']['y']-ig['system']['height']
}
},0.2,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
ig['game']['easing']=!0x1;

}['bind'](this)
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.game-level')['requires']('plugins.kvn-utility','game.entities.others.marketjs-entity','game.entities.game.enemy-green','game.entities.game.enemy-orange','game.entities.game.enemy-red')['defines'](function(){
EntityGameLevel=EntityMarketjsEntity['extend']({
'enemiesSet':[],'currentPointer':0x0,'init':function(_0x6dc136,_0x32805a,_0x333428){
this['parent'](_0x6dc136,_0x32805a,_0x333428);

},'setEnemies':function(){
var _0x105f90=[];
switch(this['controller']['wave']){
case 0x1:_0x105f90=[{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x3,'maxHealth':0x5
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x3,'maxHealth':0xa
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0xa,'maxHealth':0xf
}];
break;
case 0x2:_0x105f90=[{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0xf,'maxHealth':0x14
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0xa,'maxHealth':0xf
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['big'],'minHealth':0x23,'maxHealth':0x28
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x14,'maxHealth':0x1e
}];
break;
case 0x3:_0x105f90=[{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0xa,'maxHealth':0x14
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x1e,'maxHealth':0x28
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['big'],'minHealth':0x32,'maxHealth':0x37
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['large'],'minHealth':0x1e,'maxHealth':0x23
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0xa,'maxHealth':0xf
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x1e,'maxHealth':0x23
}];
break;
case 0x4:_0x105f90=[{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['big'],'minHealth':0xa,'maxHealth':0xf
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x32,'maxHealth':0x37
},{
'enemyEntity':EntityEnemyRed,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x50,'maxHealth':0x64
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x32,'maxHealth':0x3c
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0xa,'maxHealth':0xf
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x5,'maxHealth':0xa
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['big'],'minHealth':0x32,'maxHealth':0x3c
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0xa,'maxHealth':0xf
}];
break;
case 0x5:_0x105f90=[{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0xa,'maxHealth':0x19
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x32,'maxHealth':0x37
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['large'],'minHealth':0x1e,'maxHealth':0x23
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x1e,'maxHealth':0x23
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x14,'maxHealth':0x19
},{
'enemyEntity':EntityEnemyRed,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x78,'maxHealth':0x82
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x32,'maxHealth':0x3c
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0xa,'maxHealth':0xf
}];
break;
case 0x6:_0x105f90=[{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0xa,'maxHealth':0x19
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x32,'maxHealth':0x37
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x5,'maxHealth':0xf
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x14,'maxHealth':0x19
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['large'],'minHealth':0x1e,'maxHealth':0x23
},{
'enemyEntity':EntityEnemyRed,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x78,'maxHealth':0x82
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x3,'maxHealth':0x5
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x14,'maxHealth':0x19
}];
break;
case 0x7:_0x105f90=[{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x1e,'maxHealth':0x28
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x32,'maxHealth':0x37
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x5,'maxHealth':0xf
},{
'enemyEntity':EntityEnemyRed,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0xbe,'maxHealth':0xc8
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x14,'maxHealth':0x19
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x3,'maxHealth':0x5
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0xa,'maxHealth':0xf
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['large'],'minHealth':0x46,'maxHealth':0x50
}];
break;
case 0x8:_0x105f90=[{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0xa,'maxHealth':0xf
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['big'],'minHealth':0x32,'maxHealth':0x37
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x5,'maxHealth':0xf
},{
'enemyEntity':EntityEnemyRed,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0xbe,'maxHealth':0xc8
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x14,'maxHealth':0x19
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x3,'maxHealth':0x5
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0xa,'maxHealth':0xf
},{
'enemyEntity':EntityEnemyRed,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x5a,'maxHealth':0x64
}];
break;
case 0x9:_0x105f90=[{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0xa,'maxHealth':0xf
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x32,'maxHealth':0x37
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x5,'maxHealth':0xf
},{
'enemyEntity':EntityEnemyRed,'enemySize':this['controller']['enemyVariation']['big'],'minHealth':0xfa,'maxHealth':0x12c
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x14,'maxHealth':0x19
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x3,'maxHealth':0x5
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x28,'maxHealth':0x2d
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0xf,'maxHealth':0x14
}];
break;
case 0xa:_0x105f90=[{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['large'],'minHealth':0x32,'maxHealth':0x3c
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x32,'maxHealth':0x37
},{
'enemyEntity':EntityEnemyRed,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0xc8,'maxHealth':0xfa
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x5,'maxHealth':0xf
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x14,'maxHealth':0x19
},{
'enemyEntity':EntityEnemyRed,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x96,'maxHealth':0xc8
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x3,'maxHealth':0x5
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x28,'maxHealth':0x2d
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0xf,'maxHealth':0x14
}];
break;
case 0xb:_0x105f90=[{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['large'],'minHealth':0x5a,'maxHealth':0x64
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x5,'maxHealth':0xa
},{
'enemyEntity':EntityEnemyRed,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0xc8,'maxHealth':0xfa
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x5,'maxHealth':0xf
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x14,'maxHealth':0x19
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x3,'maxHealth':0x5
},{
'enemyEntity':EntityEnemyRed,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0xaf,'maxHealth':0xc8
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x28,'maxHealth':0x2d
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0xf,'maxHealth':0x14
}];
break;
default:_0x105f90=[{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['large'],'minHealth':0x32,'maxHealth':0x3c
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x32,'maxHealth':0x37
},{
'enemyEntity':EntityEnemyRed,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0xc8,'maxHealth':0xfa
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x5,'maxHealth':0xf
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x14,'maxHealth':0x19
},{
'enemyEntity':EntityEnemyRed,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x96,'maxHealth':0xc8
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['small'],'minHealth':0x3,'maxHealth':0x5
},{
'enemyEntity':EntityEnemyOrange,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0x28,'maxHealth':0x2d
},{
'enemyEntity':EntityEnemyGreen,'enemySize':this['controller']['enemyVariation']['medium'],'minHealth':0xf,'maxHealth':0x14
}];

}this['currentPointer']=0x0,this['enemiesSet']=_0x105f90;

},'getEnemiesConfig':function(){
if(this['enemiesSet']['length']>this['currentPointer']){
var _0x4bc26b=this['enemiesSet'][this['currentPointer']];
return this['currentPointer']++,_0x4bc26b;

}return null;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.game-ui')['requires']('plugins.kvn-utility','game.entities.others.marketjs-entity','game.entities.kvn-delay-execution')['defines'](function(){
EntityGameUi=EntityMarketjsEntity['extend']({
'zIndex':0x28,'gravityFactor':0x0,'barFrameLife':new ig['Image']('media/graphics/sprites/game/life-bar-frame.png'),'barFillLife':new ig['Image']('media/graphics/sprites/game/life-bar-fill.png'),'shieldIcon':new ig['Image']('media/graphics/sprites/game/shield-icon.png'),'lifeBarPosModifier':new Vector2(0x0,0x0),'scoreScale':0x1,'scorePosModifier':new Vector2(0x0,0x0),'init':function(_0x205bee,_0x42bec9,_0x493ce8){
this['parent'](_0x205bee,_0x42bec9,_0x493ce8),ig['game']['spawnEntity'](EntityKvnDelayExecution,0x0,0x0,{
'controller':this
})['setTimeOut'](0x1,function(){
this['show']();

}['bind'](this)),this['lifeBarPosModifier']['x']=0x258,this['lifeBarPosModifier']['y']=0x0,this['scorePosModifier']['x']=0x0,this['scorePosModifier']['y']=-0x578;

},'draw':function(){
this['parent']();
var _0x105ddb=ig['system']['context'];
_0x105ddb['save']();
for(var _0x3bf318=this['controller']['player']['health'],_0x59ffb0=this['shieldIcon']['width'],_0xf2faf5=this['controller']['rWidth']-_0x59ffb0*_0x3bf318-0x5*_0x3bf318+this['lifeBarPosModifier']['x'],_0x377bab=0x0;
_0x377bab<_0x3bf318;
_0x377bab++)this['shieldIcon']['draw'](_0xf2faf5,0xa),_0xf2faf5=_0xf2faf5+_0x59ffb0+0x5;
_0x105ddb['restore'](),_0x105ddb['save'](),_0x3bf318=0x9b*this['scoreScale'],_0x59ffb0=''+this['controller']['score'],_0x105ddb['font']='bold\x20'+_0x3bf318+'px\x20porkys',_0x105ddb['fillStyle']='#ffffff',_0x105ddb['textAlign']='center',_0x105ddb['textBaseline']='alphabetic',_0x105ddb['shadowOffsetX']=0x0,_0x105ddb['shadowOffsetY']=0x0,ig['KvnUtility']['drawGlowingText'](_0x105ddb,_0x59ffb0,this['controller']['rWidthH']+this['scorePosModifier']['x'],_0x3bf318+0xcd+this['scorePosModifier']['y'],'red',0x14),_0x105ddb['restore']();

},'show':function(){
this['showLifeBar'](),ig['game']['spawnEntity'](EntityKvnDelayExecution,0x0,0x0,{
'controller':this
})['setTimeOut'](0.3,function(){
this['showScore']();

}['bind'](this));

},'hide':function(){
this['hideLifeBar'](),this['hideScore']();

},'showLifeBar':function(_0x181a65,_0xa11abb){
null==_0x181a65&&(_0x181a65=0.5),this['lifeBarPosModifier']['x']=0x258,this['lifeBarPosModifier']['y']=0x0,this['tween']({
'lifeBarPosModifier':new Vector2(0x0,0x0)
},_0x181a65,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
_0xa11abb?_0xa11abb():'';

}['bind'](this)
})['start']();

},'hideLifeBar':function(_0x37b944,_0x207249){
null==_0x37b944&&(_0x37b944=0.5),this['tween']({
'lifeBarPosModifier':new Vector2(0x118,0x0)
},_0x37b944,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
_0x207249?_0x207249():'';

}['bind'](this)
})['start']();

},'showScore':function(_0x19fecc,_0x4635bd){
null==_0x19fecc&&(_0x19fecc=0.5),this['scorePosModifier']['x']=0x0,this['scoreScale']=this['scorePosModifier']['y']=0x0,this['tween']({
'scoreScale':0x1
},_0x19fecc,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
_0x4635bd?_0x4635bd():'';

}['bind'](this)
})['start']();

},'hideScore':function(_0x2872d2,_0x1f5efd){
null==_0x2872d2&&(_0x2872d2=0.5),this['scorePosModifier']['x']=0x0,this['scorePosModifier']['y']=-0x578,this['scoreScale']=0x1,this['tween']({
'scoreScale':0x0
},_0x2872d2,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['scorePosModifier']['x']=0x0,this['scorePosModifier']['y']=-0x578,_0x1f5efd?_0x1f5efd():'';

}['bind'](this)
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.tutorial')['requires']('game.entities.others.marketjs-entity')['defines'](function(){
EntityTutorial=EntityMarketjsEntity['extend']({
'gravityFactor':0x0,'zIndex':0xa,'hand':null,'bar':null,'inTransition':!0x1,'init':function(_0x3d3f8e,_0x11ac19,_0x6fd173){
this['parent'](_0x3d3f8e,_0x11ac19,_0x6fd173),ig['global']['wm']||(this['bar']=ig['game']['spawnEntity'](EntityTutorialBar,this['pos']['x'],this['pos']['y'],{
'controller':this['controller'],'parentObj':this,'zIndex':this['zIndex']
}),this['hand']=ig['game']['spawnEntity'](EntityTutorialHand,this['pos']['x'],this['pos']['y']+this['bar']['size']['y']-0x3c,{
'controller':this['controller'],'parentObj':this,'zIndex':this['zIndex']
}),this['bar']['show'](),this['hand']['show']());

},'kill':function(){
return this['bar']['isActive']&&this['hand']['isActive']?(this['bar']['kill'](),this['hand']['kill'](),this['parent'](),!0x0):!0x1;

}
}),EntityTutorialBar=EntityMarketjsEntity['extend']({
'gravityFactor':0x0,'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/hand-slide-bar.png'),'sheetX':0x1,'sheetY':0x1
},'originalPos':null,'bodyScaleX':0x1,'bodyScaleY':0.8,'isActive':!0x1,'init':function(_0x5e6760,_0x5b94b2,_0x272333){
this['parent'](_0x5e6760,_0x5b94b2,_0x272333),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0]),this['setTopMiddlePosition'](this['pos']['x'],this['pos']['y']),this['originalPos']=new Vector2(this['pos']['x'],this['pos']['y']);

},'update':function(){
this['parent'](),this['setScale'](this['bodyScaleX'],this['bodyScaleY']);

},'show':function(_0x1e9ba3,_0x48fdc9){
null==_0x1e9ba3&&(_0x1e9ba3=0.5),this['pos']['x']=this['originalPos']['x'],this['pos']['y']=this['originalPos']['y'],this['bodyScaleY']=this['bodyScaleX']=0x0,this['tween']({
'bodyScaleX':0x1,'bodyScaleY':0.8
},_0x1e9ba3,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['isActive']=!0x0,_0x48fdc9?_0x48fdc9():'';

}['bind'](this)
})['start']();

},'hide':function(_0x291211,_0x5da649){
null==_0x291211&&(_0x291211=0.5),this['tween']({
'bodyScaleX':0x1,'bodyScaleY':0.8
},_0x291211,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['pos']['y']=-0x3e8,_0x5da649?_0x5da649():'';

}['bind'](this)
})['start']();

}
}),EntityTutorialHand=EntityMarketjsEntity['extend']({
'gravityFactor':0x0,'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/game/finger.png'),'sheetX':0x1,'sheetY':0x1
},'originalPos':null,'leftTarget':0x1e,'rightTarget':0x384,'isActive':!0x1,'init':function(_0x4f8323,_0x34b4c6,_0x22996f){
this['parent'](_0x4f8323,_0x34b4c6,_0x22996f),this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0]),this['setTopMiddlePosition'](this['pos']['x'],this['pos']['y']),this['originalPos']=new Vector2(this['pos']['x'],this['pos']['y']),this['scaling']=!0x0;

},'show':function(_0x32595a,_0x41f062){
null==_0x32595a&&(_0x32595a=0.5),this['pos']['x']=this['originalPos']['x'],this['pos']['y']=this['originalPos']['y'],this['bodyScale']=0x0,this['tween']({
'bodyScale':0x1
},_0x32595a,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['tweenHand'](),this['isActive']=!0x0,_0x41f062?_0x41f062():'';

}['bind'](this)
})['start']();

},'hide':function(_0xdf029d,_0x560a68){
null==_0xdf029d&&(_0xdf029d=0.5),this['bodyScale']=0x1,this['tween']({
'bodyScale':0x0
},_0xdf029d,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['pos']['y']=-0x3e8,_0x560a68?_0x560a68():'';

}['bind'](this)
})['start']();

},'tweenHand':function(){
this['tween']({
'pos':{
'x':this['rightTarget'],'y':this['pos']['y']
}
},0x1,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['tweenHandLeft']();

}['bind'](this)
})['start']();

},'tweenHandLeft':function(){
this['tween']({
'pos':{
'x':this['leftTarget'],'y':this['pos']['y']
}
},0x2,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['tweenHandRight']();

}['bind'](this)
})['start']();

},'tweenHandRight':function(){
this['tween']({
'pos':{
'x':this['rightTarget'],'y':this['pos']['y']
}
},0x2,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['tweenHandLeft']();

}['bind'](this)
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.game-controller')['requires']('game.entities.others.marketjs-entity','game.entities.game.game-background','game.entities.buttons.button-pause','game.entities.buttons.button-move','game.entities.game.player','game.entities.game.enemy','game.entities.game.enemy-special','game.entities.game.enemy-green','game.entities.game.enemy-orange','game.entities.game.enemy-red','game.entities.game.drone','game.entities.game.pop-up-gameover','game.entities.game.game-level','game.entities.game.game-ui','game.entities.game.tutorial','game.entities.kvn-delay-execution','plugins.kvn-utility')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'zIndex':-0xa,'size':{
'x':0x438,'y':0x780
},'isGameOver':!0x1,'isGamePause':!0x1,'timerGame':null,'timerSpawnEnemy':null,'timerSpawnDrone':null,'timerSpawnHazard':null,'enemySpawnInterval':0x3,'droneSpawnInterval':0x14,'hazardSpawnInterval':0x1e,'score':0x0,'playerMovedOnce':!0x1,'rWidth':null,'rHeight':null,'rHeightH':null,'rWidthH':null,'groundPosY':null,'enemyVariation':{
'small':{
'sizeIndex':0x0,'name':'small','scale':0.6,'fontSize':0x3c
},'medium':{
'sizeIndex':0x1,'name':'medium','scale':0.9,'fontSize':0x5a
},'big':{
'sizeIndex':0x2,'name':'big','scale':1.2,'fontSize':0x78
},'large':{
'sizeIndex':0x3,'name':'large','scale':1.7,'fontSize':0xaa
}
},'enemyVariationArray':[],'wave':0x1,'levelManager':null,'maxEnemySpawned':0x6,'arrayEnemyInStage':null,'init':function(_0x1df41a,_0x2d6e71,_0x3a0500){
this['parent'](_0x1df41a,_0x2d6e71,_0x3a0500),this['timerGame']=new ig['Timer'](),this['timerSpawnEnemy']=new ig['Timer'](),this['timerSpawnDrone']=new ig['Timer'](),this['timerSpawnHazard']=new ig['Timer'](),ig['game']['gravity']=0x12c,ig['global']['wm']||(this['rWidth']=ig['system']['realWidth'],this['rHeight']=ig['system']['realHeight'],this['rHeightH']=this['rHeight']/0x2,this['rWidthH']=this['rWidth']/0x2,this['groundPosY']=this['rHeight']-0x46,this['bg1']=ig['game']['spawnEntity'](EntityGameBackground,0x0,0x0,{
'zIndex':this['zIndex'],'stopPosBefore':0x0,'currentTargetStop':0x1,'controller':this
}),this['bg2']=ig['game']['spawnEntity'](EntityGameBackground,0x0,0x0,{
'zIndex':this['zIndex'],'stopPosBefore':0x1,'currentTargetStop':0x2,'controller':this
}),this['player']=ig['game']['spawnEntity'](EntityPlayer,this['rWidthH']-0x5d,this['rHeight']-0xfa,{
'controller':this
}),this['btnMove']=ig['game']['spawnEntity'](EntityButtonMove,0x0,0x0,{
'controller':this
}),ig['game']['spawnEntity'](EntityKvnDelayExecution,0x0,0x0,{
'controller':this
})['setTimeOut'](1.5,function(){
this['tutorial']=ig['game']['spawnEntity'](EntityTutorial,this['rWidthH'],this['rHeightH']+0x12c,{
'controller':this
});

}['bind'](this)),this['btnPause']=ig['game']['spawnEntity'](EntityButtonPause,0xa,0xa,{
'controller':this
}),this['btnPause']['pos']['x']=this['btnPause']['pos']['x']-this['btnPause']['size']['x']-0x14,ig['game']['spawnEntity'](EntityKvnDelayExecution,0x0,0x0,{
'controller':this
})['setTimeOut'](0x1,function(){
this['btnPause']['show']();

}['bind'](this)),this['popUpSettings']=ig['game']['spawnEntity'](EntityPopUpSettings,this['rWidthH'],this['rHeightH'],{
'controller':this
}),this['popUpGameover']=ig['game']['spawnEntity'](EntityPopUpGameover,this['rWidthH'],this['rHeightH'],{
'controller':this
}),this['levelManager']=ig['game']['spawnEntity'](EntityGameLevel,this['rWidth'],this['rHeight'],{
'controller':this
}),ig['game']['spawnEntity'](EntityGameUi,0x0,0x0,{
'controller':this
}),ig['game']['spawnEntity'](EntityPointerExtended,0x0,0x0),this['enemyVariationArray']=[this['enemyVariation']['small'],this['enemyVariation']['medium'],this['enemyVariation']['big'],this['enemyVariation']['large']],this['arrayEnemyInStage']=[]);

},'update':function(){
if(!this['isGamePause']&&!this['isGameOver']){
if(this['timerSpawnEnemy']['delta']()>this['enemySpawnInterval']&&this['canSpawnEnemy']()){
this['updateEnemies']();
var _0x1272bf=this['levelManager']['getEnemiesConfig'](),_0x1ffb6c=ig['KvnUtility']['getRandomInteger'](_0x1272bf['minHealth'],_0x1272bf['maxHealth']),_0x578f81=ig['KvnUtility']['getRandomInteger'](0x14,0x1e),_0x2afe3e=ig['KvnUtility']['getRandomInteger'](0x0,0x2);
0x0==_0x2afe3e?(_0x2afe3e=0.25*this['rWidth'],_0x1ffb6c={
'vel':{
'x':_0x578f81,'y':0x0
},'health':_0x1ffb6c,'variation':_0x1272bf['enemySize'],'controller':this
},_0x1272bf=ig['game']['spawnEntity'](_0x1272bf['enemyEntity'],this['rWidthH']/0x2,0x0,_0x1ffb6c)):(_0x2afe3e=0.75*this['rWidth'],_0x1ffb6c={
'vel':{
'x':-_0x578f81,'y':0x0
},'health':_0x1ffb6c,'variation':_0x1272bf['enemySize'],'controller':this
},_0x1272bf=ig['game']['spawnEntity'](_0x1272bf['enemyEntity'],this['rWidthH']+this['rWidthH']/0x2,0x0,_0x1ffb6c)),_0x1272bf['setTopMiddlePosition'](_0x2afe3e,-_0x1272bf['size']['y']-0xa),this['timerSpawnEnemy']['reset']();

}this['timerSpawnDrone']['delta']()>this['droneSpawnInterval']&&(_0x1ffb6c={
'controller':this
},ig['game']['spawnEntity'](EntityDrone,-0x64,0xc8,_0x1ffb6c),this['timerSpawnDrone']['reset']()),this['timerSpawnHazard']['delta']()>this['hazardSpawnInterval']&&0x3==this['player']['powerLevel']&&(_0x2afe3e=ig['KvnUtility']['getRandomInteger'](0x0,0x2),0x0==_0x2afe3e?(_0x2afe3e=0x0,_0x1272bf=0x32):(_0x2afe3e=this['rWidth'],_0x1272bf=-0x32),_0x1ffb6c={
'vel':{
'x':_0x1272bf,'y':0x0
},'controller':this
},_0x1272bf=ig['game']['spawnEntity'](EntityEnemySpecial,_0x2afe3e,0x0,_0x1ffb6c),_0x1272bf['setTopMiddlePosition'](_0x2afe3e,-_0x1272bf['size']['y']-0xa),this['timerSpawnHazard']['reset']());

}
},'killTutorial':function(){
null!=this['tutorial']&&this['tutorial']['kill']()&&(this['tutorial']=null,this['playerMovedOnce']=!0x0);

},'addScore':function(_0x234038){
this['isGameOver']||(this['score']+=_0x234038);

},'updateEnemies':function(){
this['levelManager']['enemiesSet']['length']==this['levelManager']['currentPointer']&&(0x0!=this['levelManager']['currentPointer']&&this['wave']++,this['levelManager']['setEnemies']());

},'canSpawnEnemy':function(){
return!this['playerMovedOnce']||this['arrayEnemyInStage']['length']>this['maxEnemySpawned']||this['player']['isBroken']?!0x1:!0x0;

},'enemySpawned':function(_0x124171){
this['arrayEnemyInStage']['push'](_0x124171);

},'enemyDead':function(_0x55b91c){
_0x55b91c instanceof EntityEnemyGreen?this['addScore'](0x1):_0x55b91c instanceof EntityEnemyOrange?this['addScore'](0x2):_0x55b91c instanceof EntityEnemyRed&&this['addScore'](0x3),this['arrayEnemyInStage']['erase'](_0x55b91c);

},'playerBroken':function(){
this['wave']=0x2>=this['wave']?0x1:0x7>this['wave']?this['wave']-0x2:this['wave']-0x3,this['levelManager']['currentPointer']=0x0,this['levelManager']['enemiesSet']['length']=0x0,this['bg1']['pause'](),this['bg2']['pause'](),this['timerSpawnDrone']['reset'](),console['log']('Player\x20broken.\x20\x0aReset\x20to\x20wave\x20'+this['wave']+'\x0aPointer\x20'+this['levelManager']['currentPointer']);

},'playerFixed':function(){
this['bg1']['unpause'](),this['bg2']['unpause']();

},'openSettings':function(){
this['popUpSettings']['easeIn'](),this['btnPause']['disableClick'](),this['isGamePause']=!0x0,this['bg1']['pause'](),this['bg2']['pause']();

},'closeSettings':function(){
this['popUpSettings']['easeOut'](),this['btnPause']['enableClick'](),this['isGamePause']=!0x1,this['bg1']['unpause'](),this['bg2']['unpause']();

},'gameOver':function(){
this['popUpSettings']['kill'](),this['btnPause']['disableClick'](),this['isGameOver']=!0x0,this['setHighscore'](this['score']),this['bg1']['pause'](),this['bg2']['pause'](),ig['game']['spawnEntity'](EntityKvnDelayExecution,0x0,0x0,{
'controller':this
})['setTimeOut'](0.2,function(){
this['isGamePause']=!0x1;

}['bind'](this)),ig['game']['spawnEntity'](EntityKvnDelayExecution,0x0,0x0,{
'controller':this
})['setTimeOut'](2.4,function(){
this['openGameoverPanel'](),ig['Timer']['timeScale']=0x1;

}['bind'](this));

},'openGameoverPanel':function(){
this['popUpGameover']['easeIn']();

},'getHighscore':function(){
var _0x381cce=ig['game']['load']('sh-highscore');
return null==_0x381cce&&(_0x381cce=0x0),_0x381cce;

},'setHighscore':function(_0x4fe67d){
var _0x2a04b9=this['getHighscore']();
_0x4fe67d>_0x2a04b9&&ig['game']['save']('sh-highscore',_0x4fe67d);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.game')['requires']('impact.image','game.entities.controllers.game-controller')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.patches.user-agent-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.font-loader','plugins.font-loaded-test','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.pointer-extended','game.entities.select','game.levels.opening','game.levels.test-desktop','game.levels.test-mobile','game.levels.menu','game.levels.game')['defines'](function(){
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
'name':'MJS-Game','version':'1.0','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['volumeSfx']=ig['game']['load']('sh-volumeSfx'),this['volumeBgm']=ig['game']['load']('sh-volumeBgm'),ig['soundHandler']['sfxPlayer']['volume'](this['volumeSfx']),ig['soundHandler']['bgmPlayer']['volume'](this['volumeBgm']),this['finalize']();

},'initData':function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x388de7=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x388de7,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x388de7);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x326d1d){
console['log'](_0x326d1d);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGame]):this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x19dd81){
console['log'](_0x19dd81),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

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

},'splashClick':function(){
var _0x3e8e61=ig['domHandler']['getElementById']('#play');
ig['domHandler']['hide'](_0x3e8e61),ig['apiHandler']['run']('MJSFooter'),ig['apiHandler']['run']('MJSHeader'),ig['game']['start']();

},'pauseGame':function(){
ig['system']['stopRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemPause'](),console['log']('Game\x20Paused');

},'resumeGame':function(){
ig['system']['startRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemResume'](),console['log']('Game\x20Resumed');

},'showOverlay':function(_0x2d2131){
for(i=0x0;
i<_0x2d2131['length'];
i++){
if($('#'+_0x2d2131[i]))$('#'+_0x2d2131[i])['show']();
if(document['getElementById'](_0x2d2131[i]))document['getElementById'](_0x2d2131[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0xc35a38){
for(i=0x0;
i<_0xc35a38['length'];
i++){
if($('#'+_0xc35a38[i]))$('#'+_0xc35a38[i])['hide']();
if(document['getElementById'](_0xc35a38[i]))document['getElementById'](_0xc35a38[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x198ab6=0x0;
_0x198ab6<this['entities']['length'];
_0x198ab6++){
this['entities'][_0x198ab6]['ignorePause']&&this['entities'][_0x198ab6]['update']();

}
},'checkWhilePaused':function(){
var _0x59d89c={

};
for(var _0x215524=0x0;
_0x215524<this['entities']['length'];
_0x215524++){
var _0x376fbf=this['entities'][_0x215524];
if(_0x376fbf['ignorePause']){
if(_0x376fbf['type']==ig['Entity']['TYPE']['NONE']&&_0x376fbf['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x376fbf['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x279bc9={

},_0x1be88e=Math['floor'](_0x376fbf['pos']['x']/this['cellSize']),_0x2ae214=Math['floor'](_0x376fbf['pos']['y']/this['cellSize']),_0x21ef38=Math['floor']((_0x376fbf['pos']['x']+_0x376fbf['size']['x'])/this['cellSize'])+0x1,_0x356a75=Math['floor']((_0x376fbf['pos']['y']+_0x376fbf['size']['y'])/this['cellSize'])+0x1;
for(var _0x41fd4f=_0x1be88e;
_0x41fd4f<_0x21ef38;
_0x41fd4f++){
for(var _0x215a3d=_0x2ae214;
_0x215a3d<_0x356a75;
_0x215a3d++){
if(!_0x59d89c[_0x41fd4f])_0x59d89c[_0x41fd4f]={

},_0x59d89c[_0x41fd4f][_0x215a3d]=[_0x376fbf];
else{
if(!_0x59d89c[_0x41fd4f][_0x215a3d])_0x59d89c[_0x41fd4f][_0x215a3d]=[_0x376fbf];
else{
var _0x377927=_0x59d89c[_0x41fd4f][_0x215a3d];
for(var _0x1b50eb=0x0;
_0x1b50eb<_0x377927['length'];
_0x1b50eb++){
_0x376fbf['touches'](_0x377927[_0x1b50eb])&&!_0x279bc9[_0x377927[_0x1b50eb]['id']]&&(_0x279bc9[_0x377927[_0x1b50eb]['id']]=!![],ig['Entity']['checkPair'](_0x376fbf,_0x377927[_0x1b50eb]));

}_0x377927['push'](_0x376fbf);

}
}
}
}
}
}
},'draw':function(){
ig['game']['sortEntitiesDeferred'](),this['parent'](),this['dctf']();

},'dctf':function(){
_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#'+_['$$$$']+_['$$$$']+_['$$$$']+_['$$$$']+_['$$$$']+_['$$$$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x4072d0,_0x4c75c5,_0x3059c4){
var _0x506ced=_0x4072d0['canvas'];
_0x4072d0['clearRect'](0x0,0x0,_0x4c75c5,_0x3059c4),_0x506ced['style']['display']='none',_0x506ced['offsetHeight'],_0x506ced['style']['display']='inherit';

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
},'debugCL':function(_0x11f06b){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x11f06b)):(this['debug']['length']<0x32?this['debug']['push'](_0x11f06b):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x11f06b)),this['debugLine']++),console['log'](_0x11f06b);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'gotoMenu':function(){
ig['game']['director']['jumpTo'](LevelMenu);

},'gotoGame':function(){
ig['game']['director']['jumpTo'](LevelGame);

}
}),ig['domHandler']=null,ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x51e27d=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x51e27d,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x51e27d,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())(),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'!'+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+',\x5c\x22'+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['$$$_']+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+_['$$_$']+'\x5c\x22!='+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['$$$_']+_['_$']+_['$$$$']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+'&&('+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+'.'+_['__']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$_$_']+_['$$__']+_['$$$_']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){

},'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+'.'+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){

},'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){

}),\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'('+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+');
'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'(\x5c'+_['__$']+_['$$_']+_['$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$$_']+','+_['_$']+'=\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.$(\x5c\x22'+_['$$__']+_['$_$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c\x22),\x5c'+_['__$']+_['$_$']+_['$$_']+'='+_['___']+';
\x5c'+_['__$']+_['$_$']+_['$$_']+'<'+_['_$']+'.'+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$__']+_['$$$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+';
\x5c'+_['__$']+_['$_$']+_['$$_']+'++)'+_['$$$_']+'='+_['_$']+'[\x5c'+_['__$']+_['$_$']+_['$$_']+'].\x5c'+_['__$']+_['$__']+_['$$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22'+_['_$_']+_['$$_$']+'\x5c\x22),\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'('+_['$$$_']+')
}();
'+'\x22')())();

});
