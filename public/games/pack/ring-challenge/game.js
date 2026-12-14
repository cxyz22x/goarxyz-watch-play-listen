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
'Best':'Best','Score':'SCORE','Settings':'SETTINGS','Paused':'PAUSED','GameOver':'GAME\x20OVER','TapToStart':'TAP\x20TO\x20START'
},'Results':{
'Title':'High\x20score'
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
var _0x186787=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x1cb675=_0x186787['MobileAdInGamePreroll'],_0x4a08ba=_0x1cb675+_0x186787['MobileAdInGamePreroll2'],_0x186787=_0x4a08ba+_0x186787['MobileAdInGamePreroll3'],_0x4c224d=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4c224d);
_0x4c224d<=_0x1cb675?this['selectedOverlayName']='MobileAdInGamePreroll':_0x4c224d<=_0x4a08ba?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x4c224d<=_0x186787&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x3460a5){
var _0x18ae3c=_0x3460a5,_0x1c9e08=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x18ae3c+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x18ae3c--;
0x0>_0x18ae3c&&(clearInterval(_0x1c9e08),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x388114=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x151551=_0x388114['MobileAdInGameHeader'],_0x23a45f=_0x151551+_0x388114['MobileAdInGameHeader2'],_0x388114=_0x23a45f+_0x388114['MobileAdInGameHeader3'],_0x301149=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x301149);
_0x301149<=_0x151551?this['selectedOverlayName']='MobileAdInGameHeader':_0x301149<=_0x23a45f?this['selectedOverlayName']='MobileAdInGameHeader2':_0x301149<=_0x388114&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x2a89da){
var _0x590460=setInterval(function(){
_0x2a89da--;
0x0>_0x2a89da&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x590460));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x3e1871=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x905f72=_0x3e1871['MobileAdInGameFooter'],_0x307ff8=_0x905f72+_0x3e1871['MobileAdInGameFooter2'],_0x3e1871=_0x307ff8+_0x3e1871['MobileAdInGameFooter3'],_0x294eec=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x294eec);
_0x294eec<=_0x905f72?this['selectedOverlayName']='MobileAdInGameFooter':_0x294eec<=_0x307ff8?this['selectedOverlayName']='MobileAdInGameFooter2':_0x294eec<=_0x3e1871&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x14df6c){
var _0x13dff6=setInterval(function(){
_0x14df6c--;
0x0>_0x14df6c&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x13dff6));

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
var _0x445599=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x1f6edc=_0x445599['MobileAdInGameEnd'],_0x156b28=_0x1f6edc+_0x445599['MobileAdInGameEnd2'],_0x445599=_0x156b28+_0x445599['MobileAdInGameEnd3'],_0x4601e2=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4601e2);
_0x4601e2<=_0x1f6edc?this['selectedOverlayName']='MobileAdInGameEnd':_0x4601e2<=_0x156b28?this['selectedOverlayName']='MobileAdInGameEnd2':_0x4601e2<=_0x445599&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x1eff05){
var _0x2bc398=_0x1eff05,_0x2b9726=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x2bc398+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x2bc398--;
0x0>_0x2bc398&&(clearInterval(_0x2b9726),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x1247ad,_0x435823){
var _0x1f5d2a=function(){
var _0x235ac1=!![];
return function(_0xf8e165,_0x16cc0c){
var _0x408a7f=_0x235ac1?function(){
if(_0x16cc0c){
var _0x494eec=_0x16cc0c['apply'](_0xf8e165,arguments);
_0x16cc0c=null;
return _0x494eec;

}
}:function(){

};
_0x235ac1=![];
return _0x408a7f;

};

}();
var _0x61c50a=_0x1f5d2a(this,function(){
var _0x470add=function(){

};
var _0x4aa8e5=function(){
var _0x14a297;
try{
_0x14a297=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x936aa7){
_0x14a297=window;

}return _0x14a297;

};
var _0x3ba4f5=_0x4aa8e5();
if(!_0x3ba4f5['console']){
_0x3ba4f5['console']=function(_0x30857c){
var _0x34a45a={

};
_0x34a45a['log']=_0x30857c;
_0x34a45a['warn']=_0x30857c;
_0x34a45a['debug']=_0x30857c;
_0x34a45a['info']=_0x30857c;
_0x34a45a['error']=_0x30857c;
_0x34a45a['exception']=_0x30857c;
_0x34a45a['table']=_0x30857c;
_0x34a45a['trace']=_0x30857c;
return _0x34a45a;

}(_0x470add);

}else{
_0x3ba4f5['console']['log']=_0x470add;
_0x3ba4f5['console']['warn']=_0x470add;
_0x3ba4f5['console']['debug']=_0x470add;
_0x3ba4f5['console']['info']=_0x470add;
_0x3ba4f5['console']['error']=_0x470add;
_0x3ba4f5['console']['exception']=_0x470add;
_0x3ba4f5['console']['table']=_0x470add;
_0x3ba4f5['console']['trace']=_0x470add;

}
});
_0x61c50a();
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x1247ad['document']?_0x435823(_0x1247ad,!0x0):function(_0x36698d){
if(!_0x36698d['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x435823(_0x36698d);

}:_0x435823(_0x1247ad);

}('undefined'!=typeof window?window:this,function(_0x437c41,_0x21cc8a){
function _0x3732e1(_0x2e9524,_0x1bf531){
_0x1bf531=_0x1bf531||_0x4e8489;
var _0x11b26f=_0x1bf531['createElement']('script');
_0x11b26f['text']=_0x2e9524;
_0x1bf531['head']['appendChild'](_0x11b26f)['parentNode']['removeChild'](_0x11b26f);

}function _0x371e46(_0x3ecae4){
var _0x1cc88c=!!_0x3ecae4&&'length'in _0x3ecae4&&_0x3ecae4['length'],_0xf5742b=_0x5df79e['type'](_0x3ecae4);
return'function'!==_0xf5742b&&!_0x5df79e['isWindow'](_0x3ecae4)&&('array'===_0xf5742b||0x0===_0x1cc88c||'number'==typeof _0x1cc88c&&0x0<_0x1cc88c&&_0x1cc88c-0x1 in _0x3ecae4);

}function _0x50d0b0(_0x30bb84,_0x8c33f9){
return _0x30bb84['nodeName']&&_0x30bb84['nodeName']['toLowerCase']()===_0x8c33f9['toLowerCase']();

}function _0xb10810(_0x858273,_0x5d165f,_0x3bc76f){
return _0x5df79e['isFunction'](_0x5d165f)?_0x5df79e['grep'](_0x858273,function(_0x1c2490,_0x33a708){
return!!_0x5d165f['call'](_0x1c2490,_0x33a708,_0x1c2490)!==_0x3bc76f;

}):_0x5d165f['nodeType']?_0x5df79e['grep'](_0x858273,function(_0x31cb9f){
return _0x31cb9f===_0x5d165f!==_0x3bc76f;

}):'string'!=typeof _0x5d165f?_0x5df79e['grep'](_0x858273,function(_0x405d77){
return-0x1<_0xe4e8f2['call'](_0x5d165f,_0x405d77)!==_0x3bc76f;

}):_0x16bbf9['test'](_0x5d165f)?_0x5df79e['filter'](_0x5d165f,_0x858273,_0x3bc76f):(_0x5d165f=_0x5df79e['filter'](_0x5d165f,_0x858273),_0x5df79e['grep'](_0x858273,function(_0x4cb3ba){
return-0x1<_0xe4e8f2['call'](_0x5d165f,_0x4cb3ba)!==_0x3bc76f&&0x1===_0x4cb3ba['nodeType'];

}));

}function _0xaa42f3(_0x263104,_0x1f624c){
for(;
(_0x263104=_0x263104[_0x1f624c])&&0x1!==_0x263104['nodeType'];
);
return _0x263104;

}function _0x364c16(_0x39c2f6){
return _0x39c2f6;

}function _0x414ad2(_0x1ada6e){
throw _0x1ada6e;

}function _0x41acf5(_0x33eb3e,_0x258062,_0x524c6a,_0xc7579d){
var _0x46f0b4;
try{
_0x33eb3e&&_0x5df79e['isFunction'](_0x46f0b4=_0x33eb3e['promise'])?_0x46f0b4['call'](_0x33eb3e)['done'](_0x258062)['fail'](_0x524c6a):_0x33eb3e&&_0x5df79e['isFunction'](_0x46f0b4=_0x33eb3e['then'])?_0x46f0b4['call'](_0x33eb3e,_0x258062,_0x524c6a):_0x258062['apply'](void 0x0,[_0x33eb3e]['slice'](_0xc7579d));

}catch(_0x3504c3){
_0x524c6a['apply'](void 0x0,[_0x3504c3]);

}
}function _0x43bb75(){
_0x4e8489['removeEventListener']('DOMContentLoaded',_0x43bb75);
_0x437c41['removeEventListener']('load',_0x43bb75);
_0x5df79e['ready']();

}function _0x286e8f(){
this['expando']=_0x5df79e['expando']+_0x286e8f['uid']++;

}function _0x3d3d69(_0x59ae34,_0x111c84,_0x4f5da4){
var _0x16ad21;
if(void 0x0===_0x4f5da4&&0x1===_0x59ae34['nodeType'])if(_0x16ad21='data-'+_0x111c84['replace'](_0x323a38,'-$&')['toLowerCase'](),_0x4f5da4=_0x59ae34['getAttribute'](_0x16ad21),'string'==typeof _0x4f5da4){
try{
_0x4f5da4='true'===_0x4f5da4||'false'!==_0x4f5da4&&('null'===_0x4f5da4?null:_0x4f5da4===+_0x4f5da4+''?+_0x4f5da4:_0x5014e4['test'](_0x4f5da4)?JSON['parse'](_0x4f5da4):_0x4f5da4);

}catch(_0x54ec43){

}_0x43b2b3['set'](_0x59ae34,_0x111c84,_0x4f5da4);

}else _0x4f5da4=void 0x0;
return _0x4f5da4;

}function _0x57f29a(_0x1596f,_0x1c7341,_0x10c06f,_0x5658fb){
var _0x111ded,_0x40f6b9=0x1,_0x2061e1=0x14,_0x6416b5=_0x5658fb?function(){
return _0x5658fb['cur']();

}:function(){
return _0x5df79e['css'](_0x1596f,_0x1c7341,'');

},_0x4b61de=_0x6416b5(),_0x307ae0=_0x10c06f&&_0x10c06f[0x3]||(_0x5df79e['cssNumber'][_0x1c7341]?'':'px'),_0x101629=(_0x5df79e['cssNumber'][_0x1c7341]||'px'!==_0x307ae0&&+_0x4b61de)&&_0x1c9b9b['exec'](_0x5df79e['css'](_0x1596f,_0x1c7341));
if(_0x101629&&_0x101629[0x3]!==_0x307ae0){
_0x307ae0=_0x307ae0||_0x101629[0x3];
_0x10c06f=_0x10c06f||[];
_0x101629=+_0x4b61de||0x1;
do _0x40f6b9=_0x40f6b9||'.5',_0x101629/=_0x40f6b9,_0x5df79e['style'](_0x1596f,_0x1c7341,_0x101629+_0x307ae0);
while(_0x40f6b9!==(_0x40f6b9=_0x6416b5()/_0x4b61de)&&0x1!==_0x40f6b9&&--_0x2061e1);

}return _0x10c06f&&(_0x101629=+_0x101629||+_0x4b61de||0x0,_0x111ded=_0x10c06f[0x1]?_0x101629+(_0x10c06f[0x1]+0x1)*_0x10c06f[0x2]:+_0x10c06f[0x2],_0x5658fb&&(_0x5658fb['unit']=_0x307ae0,_0x5658fb['start']=_0x101629,_0x5658fb['end']=_0x111ded)),_0x111ded;

}function _0x1e1ac9(_0x41c753,_0x2ac06f){
for(var _0xe853af,_0x189d94,_0x446d68=[],_0x3f6b7f=0x0,_0x4abd69=_0x41c753['length'];
_0x3f6b7f<_0x4abd69;
_0x3f6b7f++)if(_0x189d94=_0x41c753[_0x3f6b7f],_0x189d94['style'])if(_0xe853af=_0x189d94['style']['display'],_0x2ac06f){
if('none'===_0xe853af&&(_0x446d68[_0x3f6b7f]=_0x479a35['get'](_0x189d94,'display')||null,_0x446d68[_0x3f6b7f]||(_0x189d94['style']['display']='')),''===_0x189d94['style']['display']&&_0x4bc1e0(_0x189d94)){
_0xe853af=_0x446d68;
var _0x31f936=_0x3f6b7f,_0x1c8c0c,_0x6a77d0=void 0x0;
_0x1c8c0c=_0x189d94['ownerDocument'];
var _0x5b9b4b=_0x189d94['nodeName'];
_0x1c8c0c=(_0x189d94=_0x22f4a0[_0x5b9b4b])?_0x189d94:(_0x6a77d0=_0x1c8c0c['body']['appendChild'](_0x1c8c0c['createElement'](_0x5b9b4b)),_0x189d94=_0x5df79e['css'](_0x6a77d0,'display'),_0x6a77d0['parentNode']['removeChild'](_0x6a77d0),'none'===_0x189d94&&(_0x189d94='block'),_0x22f4a0[_0x5b9b4b]=_0x189d94,_0x189d94);
_0xe853af[_0x31f936]=_0x1c8c0c;

}
}else'none'!==_0xe853af&&(_0x446d68[_0x3f6b7f]='none',_0x479a35['set'](_0x189d94,'display',_0xe853af));
for(_0x3f6b7f=0x0;
_0x3f6b7f<_0x4abd69;
_0x3f6b7f++)null!=_0x446d68[_0x3f6b7f]&&(_0x41c753[_0x3f6b7f]['style']['display']=_0x446d68[_0x3f6b7f]);
return _0x41c753;

}function _0x2a4473(_0x1cb143,_0x3f8b8f){
var _0x1abe10;
return _0x1abe10='undefined'!=typeof _0x1cb143['getElementsByTagName']?_0x1cb143['getElementsByTagName'](_0x3f8b8f||'*'):'undefined'!=typeof _0x1cb143['querySelectorAll']?_0x1cb143['querySelectorAll'](_0x3f8b8f||'*'):[],void 0x0===_0x3f8b8f||_0x3f8b8f&&_0x50d0b0(_0x1cb143,_0x3f8b8f)?_0x5df79e['merge']([_0x1cb143],_0x1abe10):_0x1abe10;

}function _0x52c6f5(_0x18784a,_0x4de704){
for(var _0x175574=0x0,_0x3b88c8=_0x18784a['length'];
_0x175574<_0x3b88c8;
_0x175574++)_0x479a35['set'](_0x18784a[_0x175574],'globalEval',!_0x4de704||_0x479a35['get'](_0x4de704[_0x175574],'globalEval'));

}function _0x57251f(_0x1e8cef,_0x557841,_0x3cfd2d,_0x3cc668,_0x28e5ff){
for(var _0x57f9fb,_0x2f3f37,_0xbca1d3,_0x191c6e,_0x1dae01=_0x557841['createDocumentFragment'](),_0x4b40a2=[],_0x35ce94=0x0,_0x2f155d=_0x1e8cef['length'];
_0x35ce94<_0x2f155d;
_0x35ce94++)if(_0x57f9fb=_0x1e8cef[_0x35ce94],_0x57f9fb||0x0===_0x57f9fb)if('object'===_0x5df79e['type'](_0x57f9fb))_0x5df79e['merge'](_0x4b40a2,_0x57f9fb['nodeType']?[_0x57f9fb]:_0x57f9fb);
else if(_0x5b1a29['test'](_0x57f9fb)){
_0x2f3f37=_0x2f3f37||_0x1dae01['appendChild'](_0x557841['createElement']('div'));
_0xbca1d3=(_0x8400f7['exec'](_0x57f9fb)||['',''])[0x1]['toLowerCase']();
_0xbca1d3=_0x4f3e35[_0xbca1d3]||_0x4f3e35['_default'];
_0x2f3f37['innerHTML']=_0xbca1d3[0x1]+_0x5df79e['htmlPrefilter'](_0x57f9fb)+_0xbca1d3[0x2];
for(_0xbca1d3=_0xbca1d3[0x0];
_0xbca1d3--;
)_0x2f3f37=_0x2f3f37['lastChild'];
_0x5df79e['merge'](_0x4b40a2,_0x2f3f37['childNodes']);
_0x2f3f37=_0x1dae01['firstChild'];
_0x2f3f37['textContent']='';

}else _0x4b40a2['push'](_0x557841['createTextNode'](_0x57f9fb));
_0x1dae01['textContent']='';
for(_0x35ce94=0x0;
_0x57f9fb=_0x4b40a2[_0x35ce94++];
)if(_0x3cc668&&-0x1<_0x5df79e['inArray'](_0x57f9fb,_0x3cc668))_0x28e5ff&&_0x28e5ff['push'](_0x57f9fb);
else if(_0x191c6e=_0x5df79e['contains'](_0x57f9fb['ownerDocument'],_0x57f9fb),_0x2f3f37=_0x2a4473(_0x1dae01['appendChild'](_0x57f9fb),'script'),_0x191c6e&&_0x52c6f5(_0x2f3f37),_0x3cfd2d)for(_0xbca1d3=0x0;
_0x57f9fb=_0x2f3f37[_0xbca1d3++];
)_0x286c4f['test'](_0x57f9fb['type']||'')&&_0x3cfd2d['push'](_0x57f9fb);
return _0x1dae01;

}function _0x503d40(){
return!0x0;

}function _0x203b77(){
return!0x1;

}function _0x99262(){
try{
return _0x4e8489['activeElement'];

}catch(_0x3a26dd){

}
}function _0x3cea81(_0x15ad4b,_0x3ea7cc,_0x2c617d,_0x18f203,_0x4a9ea7,_0x6a3c2f){
var _0x326252,_0xd1d2d;
if('object'==typeof _0x3ea7cc){
'string'!=typeof _0x2c617d&&(_0x18f203=_0x18f203||_0x2c617d,_0x2c617d=void 0x0);
for(_0xd1d2d in _0x3ea7cc)_0x3cea81(_0x15ad4b,_0xd1d2d,_0x2c617d,_0x18f203,_0x3ea7cc[_0xd1d2d],_0x6a3c2f);
return _0x15ad4b;

}if(null==_0x18f203&&null==_0x4a9ea7?(_0x4a9ea7=_0x2c617d,_0x18f203=_0x2c617d=void 0x0):null==_0x4a9ea7&&('string'==typeof _0x2c617d?(_0x4a9ea7=_0x18f203,_0x18f203=void 0x0):(_0x4a9ea7=_0x18f203,_0x18f203=_0x2c617d,_0x2c617d=void 0x0)),!0x1===_0x4a9ea7)_0x4a9ea7=_0x203b77;
else if(!_0x4a9ea7)return _0x15ad4b;
return 0x1===_0x6a3c2f&&(_0x326252=_0x4a9ea7,_0x4a9ea7=function(_0x3c93e1){
return _0x5df79e()['off'](_0x3c93e1),_0x326252['apply'](this,arguments);

},_0x4a9ea7['guid']=_0x326252['guid']||(_0x326252['guid']=_0x5df79e['guid']++)),_0x15ad4b['each'](function(){
_0x5df79e['event']['add'](this,_0x3ea7cc,_0x4a9ea7,_0x18f203,_0x2c617d);

});

}function _0x347a96(_0x278d7d,_0x55a786){
return _0x50d0b0(_0x278d7d,'table')&&_0x50d0b0(0xb!==_0x55a786['nodeType']?_0x55a786:_0x55a786['firstChild'],'tr')?_0x5df79e('>tbody',_0x278d7d)[0x0]||_0x278d7d:_0x278d7d;

}function _0x1781dc(_0x1980a8){
return _0x1980a8['type']=(null!==_0x1980a8['getAttribute']('type'))+'/'+_0x1980a8['type'],_0x1980a8;

}function _0x23cc76(_0x1705fa){
var _0x2455fe=_0x1297c5['exec'](_0x1705fa['type']);
return _0x2455fe?_0x1705fa['type']=_0x2455fe[0x1]:_0x1705fa['removeAttribute']('type'),_0x1705fa;

}function _0x47c555(_0x16aa19,_0x2d3adc){
var _0x2e8215,_0x214327,_0x4319d8,_0x272a69,_0xcaddbe,_0x432ac3;
if(0x1===_0x2d3adc['nodeType']){
if(_0x479a35['hasData'](_0x16aa19)&&(_0x2e8215=_0x479a35['access'](_0x16aa19),_0x214327=_0x479a35['set'](_0x2d3adc,_0x2e8215),_0x432ac3=_0x2e8215['events']))for(_0x4319d8 in(delete _0x214327['handle'],_0x214327['events']={

},_0x432ac3)){
_0x2e8215=0x0;
for(_0x214327=_0x432ac3[_0x4319d8]['length'];
_0x2e8215<_0x214327;
_0x2e8215++)_0x5df79e['event']['add'](_0x2d3adc,_0x4319d8,_0x432ac3[_0x4319d8][_0x2e8215]);

}_0x43b2b3['hasData'](_0x16aa19)&&(_0x272a69=_0x43b2b3['access'](_0x16aa19),_0xcaddbe=_0x5df79e['extend']({

},_0x272a69),_0x43b2b3['set'](_0x2d3adc,_0xcaddbe));

}
}function _0x115930(_0x13a67b,_0x44a51b,_0x237a74,_0xe8d106){
_0x44a51b=_0x44653b['apply']([],_0x44a51b);
var _0x3815cc,_0x200f2e,_0x12a985,_0x3b8200,_0x983991=0x0,_0x4c73c5=_0x13a67b['length'],_0x5cf52a=_0x4c73c5-0x1,_0x20cdcf=_0x44a51b[0x0],_0x4779e0=_0x5df79e['isFunction'](_0x20cdcf);
if(_0x4779e0||0x1<_0x4c73c5&&'string'==typeof _0x20cdcf&&!_0x2e7c07['checkClone']&&_0x2b4b48['test'](_0x20cdcf))return _0x13a67b['each'](function(_0x26dd4a){
var _0x1859da=_0x13a67b['eq'](_0x26dd4a);
_0x4779e0&&(_0x44a51b[0x0]=_0x20cdcf['call'](this,_0x26dd4a,_0x1859da['html']()));
_0x115930(_0x1859da,_0x44a51b,_0x237a74,_0xe8d106);

});
if(_0x4c73c5&&(_0x3815cc=_0x57251f(_0x44a51b,_0x13a67b[0x0]['ownerDocument'],!0x1,_0x13a67b,_0xe8d106),_0x200f2e=_0x3815cc['firstChild'],0x1===_0x3815cc['childNodes']['length']&&(_0x3815cc=_0x200f2e),_0x200f2e||_0xe8d106)){
_0x200f2e=_0x5df79e['map'](_0x2a4473(_0x3815cc,'script'),_0x1781dc);
for(_0x12a985=_0x200f2e['length'];
_0x983991<_0x4c73c5;
_0x983991++)_0x3b8200=_0x3815cc,_0x983991!==_0x5cf52a&&(_0x3b8200=_0x5df79e['clone'](_0x3b8200,!0x0,!0x0),_0x12a985&&_0x5df79e['merge'](_0x200f2e,_0x2a4473(_0x3b8200,'script'))),_0x237a74['call'](_0x13a67b[_0x983991],_0x3b8200,_0x983991);
if(_0x12a985){
_0x3815cc=_0x200f2e[_0x200f2e['length']-0x1]['ownerDocument'];
_0x5df79e['map'](_0x200f2e,_0x23cc76);
for(_0x983991=0x0;
_0x983991<_0x12a985;
_0x983991++)_0x3b8200=_0x200f2e[_0x983991],_0x286c4f['test'](_0x3b8200['type']||'')&&!_0x479a35['access'](_0x3b8200,'globalEval')&&_0x5df79e['contains'](_0x3815cc,_0x3b8200)&&(_0x3b8200['src']?_0x5df79e['_evalUrl']&&_0x5df79e['_evalUrl'](_0x3b8200['src']):_0x3732e1(_0x3b8200['textContent']['replace'](_0x40217b,''),_0x3815cc));

}
}return _0x13a67b;

}function _0x2f9ca4(_0x45c99b,_0x2c6230,_0x2e976c){
for(var _0x5dfb7a=_0x2c6230?_0x5df79e['filter'](_0x2c6230,_0x45c99b):_0x45c99b,_0x27a27f=0x0;
null!=(_0x2c6230=_0x5dfb7a[_0x27a27f]);
_0x27a27f++)_0x2e976c||0x1!==_0x2c6230['nodeType']||_0x5df79e['cleanData'](_0x2a4473(_0x2c6230)),_0x2c6230['parentNode']&&(_0x2e976c&&_0x5df79e['contains'](_0x2c6230['ownerDocument'],_0x2c6230)&&_0x52c6f5(_0x2a4473(_0x2c6230,'script')),_0x2c6230['parentNode']['removeChild'](_0x2c6230));
return _0x45c99b;

}function _0x5351f9(_0x46c4dd,_0x3aca8b,_0x5d0ebf){
var _0x59ba1c,_0x4f5a32,_0x1e7bcf,_0x395b8a,_0xad70f3=_0x46c4dd['style'];
return _0x5d0ebf=_0x5d0ebf||_0xb11c94(_0x46c4dd),_0x5d0ebf&&(_0x395b8a=_0x5d0ebf['getPropertyValue'](_0x3aca8b)||_0x5d0ebf[_0x3aca8b],''!==_0x395b8a||_0x5df79e['contains'](_0x46c4dd['ownerDocument'],_0x46c4dd)||(_0x395b8a=_0x5df79e['style'](_0x46c4dd,_0x3aca8b)),!_0x2e7c07['pixelMarginRight']()&&_0x1a0a29['test'](_0x395b8a)&&_0x201fb3['test'](_0x3aca8b)&&(_0x59ba1c=_0xad70f3['width'],_0x4f5a32=_0xad70f3['minWidth'],_0x1e7bcf=_0xad70f3['maxWidth'],_0xad70f3['minWidth']=_0xad70f3['maxWidth']=_0xad70f3['width']=_0x395b8a,_0x395b8a=_0x5d0ebf['width'],_0xad70f3['width']=_0x59ba1c,_0xad70f3['minWidth']=_0x4f5a32,_0xad70f3['maxWidth']=_0x1e7bcf)),void 0x0!==_0x395b8a?_0x395b8a+'':_0x395b8a;

}function _0x5397bf(_0xcae629,_0x28acdf){
return{
'get':function(){
return _0xcae629()?void delete this['get']:(this['get']=_0x28acdf)['apply'](this,arguments);

}
};

}function _0x256fee(_0x2622ce){
var _0x400c3a=_0x5df79e['cssProps'][_0x2622ce];
if(!_0x400c3a){
var _0x400c3a=_0x5df79e['cssProps'],_0x557a18;
_0x119769:if(_0x557a18=_0x2622ce,!(_0x557a18 in _0xdb2a57)){
for(var _0x80a4b5=_0x557a18[0x0]['toUpperCase']()+_0x557a18['slice'](0x1),_0x50c98f=_0x4c3841['length'];
_0x50c98f--;
)if(_0x557a18=_0x4c3841[_0x50c98f]+_0x80a4b5,_0x557a18 in _0xdb2a57)break _0x119769;
_0x557a18=void 0x0;

}_0x400c3a=_0x400c3a[_0x2622ce]=_0x557a18||_0x2622ce;

}return _0x400c3a;

}function _0x4588ed(_0x54fe53,_0x360027,_0x487d6b){
return(_0x54fe53=_0x1c9b9b['exec'](_0x360027))?Math['max'](0x0,_0x54fe53[0x2]-(_0x487d6b||0x0))+(_0x54fe53[0x3]||'px'):_0x360027;

}function _0x5cd2cc(_0x2d8157,_0x4a11bc,_0x457bd8,_0x5a0d7b,_0x551631){
var _0x1356f2=0x0;
for(_0x4a11bc=_0x457bd8===(_0x5a0d7b?'border':'content')?0x4:'width'===_0x4a11bc?0x1:0x0;
0x4>_0x4a11bc;
_0x4a11bc+=0x2)'margin'===_0x457bd8&&(_0x1356f2+=_0x5df79e['css'](_0x2d8157,_0x457bd8+_0x34e2a4[_0x4a11bc],!0x0,_0x551631)),_0x5a0d7b?('content'===_0x457bd8&&(_0x1356f2-=_0x5df79e['css'](_0x2d8157,'padding'+_0x34e2a4[_0x4a11bc],!0x0,_0x551631)),'margin'!==_0x457bd8&&(_0x1356f2-=_0x5df79e['css'](_0x2d8157,'border'+_0x34e2a4[_0x4a11bc]+'Width',!0x0,_0x551631))):(_0x1356f2+=_0x5df79e['css'](_0x2d8157,'padding'+_0x34e2a4[_0x4a11bc],!0x0,_0x551631),'padding'!==_0x457bd8&&(_0x1356f2+=_0x5df79e['css'](_0x2d8157,'border'+_0x34e2a4[_0x4a11bc]+'Width',!0x0,_0x551631)));
return _0x1356f2;

}function _0x2d0e06(_0xb56194,_0x170c82,_0x59b05e){
var _0x5d7c64,_0x4c38c6=_0xb11c94(_0xb56194),_0x51ba1d=_0x5351f9(_0xb56194,_0x170c82,_0x4c38c6),_0x1cad51='border-box'===_0x5df79e['css'](_0xb56194,'boxSizing',!0x1,_0x4c38c6);
return _0x1a0a29['test'](_0x51ba1d)?_0x51ba1d:(_0x5d7c64=_0x1cad51&&(_0x2e7c07['boxSizingReliable']()||_0x51ba1d===_0xb56194['style'][_0x170c82]),'auto'===_0x51ba1d&&(_0x51ba1d=_0xb56194['offset'+_0x170c82[0x0]['toUpperCase']()+_0x170c82['slice'](0x1)]),_0x51ba1d=parseFloat(_0x51ba1d)||0x0,_0x51ba1d+_0x5cd2cc(_0xb56194,_0x170c82,_0x59b05e||(_0x1cad51?'border':'content'),_0x5d7c64,_0x4c38c6)+'px');

}function _0x1e87a2(_0x27a3f4,_0x54fea2,_0x5ee94a,_0x23d9bc,_0x5703b3){
return new _0x1e87a2['prototype']['init'](_0x27a3f4,_0x54fea2,_0x5ee94a,_0x23d9bc,_0x5703b3);

}function _0x153327(){
_0x4ae243&&(!0x1===_0x4e8489['hidden']&&_0x437c41['requestAnimationFrame']?_0x437c41['requestAnimationFrame'](_0x153327):_0x437c41['setTimeout'](_0x153327,_0x5df79e['fx']['interval']),_0x5df79e['fx']['tick']());

}function _0x33c401(){
return _0x437c41['setTimeout'](function(){
_0x5f0c2c=void 0x0;

}),_0x5f0c2c=_0x5df79e['now']();

}function _0x475e23(_0x46e998,_0x306c7e){
var _0x55eb02,_0x3cd9dd=0x0,_0x3a8fbc={
'height':_0x46e998
};
for(_0x306c7e=_0x306c7e?0x1:0x0;
0x4>_0x3cd9dd;
_0x3cd9dd+=0x2-_0x306c7e)_0x55eb02=_0x34e2a4[_0x3cd9dd],_0x3a8fbc['margin'+_0x55eb02]=_0x3a8fbc['padding'+_0x55eb02]=_0x46e998;
return _0x306c7e&&(_0x3a8fbc['opacity']=_0x3a8fbc['width']=_0x46e998),_0x3a8fbc;

}function _0x2df1b4(_0x3091e2,_0x7e3a6d,_0x197039){
for(var _0xce9ea3,_0x435f29=(_0x543ed7['tweeners'][_0x7e3a6d]||[])['concat'](_0x543ed7['tweeners']['*']),_0x2050c7=0x0,_0x10086c=_0x435f29['length'];
_0x2050c7<_0x10086c;
_0x2050c7++)if(_0xce9ea3=_0x435f29[_0x2050c7]['call'](_0x197039,_0x7e3a6d,_0x3091e2))return _0xce9ea3;

}function _0x543ed7(_0x555810,_0x3da198,_0x2beb92){
var _0x48b028,_0x59e2a4,_0x520cb9=0x0,_0x3be3d8=_0x543ed7['prefilters']['length'],_0x5b4aec=_0x5df79e['Deferred']()['always'](function(){
delete _0x4a519b['elem'];

}),_0x4a519b=function(){
if(_0x59e2a4)return!0x1;
for(var _0x4120bd=_0x5f0c2c||_0x33c401(),_0x4120bd=Math['max'](0x0,_0x4db52b['startTime']+_0x4db52b['duration']-_0x4120bd),_0x5a2963=0x1-(_0x4120bd/_0x4db52b['duration']||0x0),_0x255c48=0x0,_0x4cc344=_0x4db52b['tweens']['length'];
_0x255c48<_0x4cc344;
_0x255c48++)_0x4db52b['tweens'][_0x255c48]['run'](_0x5a2963);
return _0x5b4aec['notifyWith'](_0x555810,[_0x4db52b,_0x5a2963,_0x4120bd]),0x1>_0x5a2963&&_0x4cc344?_0x4120bd:(_0x4cc344||_0x5b4aec['notifyWith'](_0x555810,[_0x4db52b,0x1,0x0]),_0x5b4aec['resolveWith'](_0x555810,[_0x4db52b]),!0x1);

},_0x4db52b=_0x5b4aec['promise']({
'elem':_0x555810,'props':_0x5df79e['extend']({

},_0x3da198),'opts':_0x5df79e['extend'](!0x0,{
'specialEasing':{

},'easing':_0x5df79e['easing']['_default']
},_0x2beb92),'originalProperties':_0x3da198,'originalOptions':_0x2beb92,'startTime':_0x5f0c2c||_0x33c401(),'duration':_0x2beb92['duration'],'tweens':[],'createTween':function(_0x53e64e,_0xcafd0e){
var _0x5938d2=_0x5df79e['Tween'](_0x555810,_0x4db52b['opts'],_0x53e64e,_0xcafd0e,_0x4db52b['opts']['specialEasing'][_0x53e64e]||_0x4db52b['opts']['easing']);
return _0x4db52b['tweens']['push'](_0x5938d2),_0x5938d2;

},'stop':function(_0x160ae3){
var _0x2cc0b0=0x0,_0x1ada80=_0x160ae3?_0x4db52b['tweens']['length']:0x0;
if(_0x59e2a4)return this;
for(_0x59e2a4=!0x0;
_0x2cc0b0<_0x1ada80;
_0x2cc0b0++)_0x4db52b['tweens'][_0x2cc0b0]['run'](0x1);
return _0x160ae3?(_0x5b4aec['notifyWith'](_0x555810,[_0x4db52b,0x1,0x0]),_0x5b4aec['resolveWith'](_0x555810,[_0x4db52b,_0x160ae3])):_0x5b4aec['rejectWith'](_0x555810,[_0x4db52b,_0x160ae3]),this;

}
});
_0x3da198=_0x4db52b['props'];
_0x2beb92=_0x4db52b['opts']['specialEasing'];
var _0x4dd579,_0x2a6416,_0x2b207d,_0x32bf00;
for(_0x48b028 in _0x3da198)if(_0x4dd579=_0x5df79e['camelCase'](_0x48b028),_0x2a6416=_0x2beb92[_0x4dd579],_0x2b207d=_0x3da198[_0x48b028],Array['isArray'](_0x2b207d)&&(_0x2a6416=_0x2b207d[0x1],_0x2b207d=_0x3da198[_0x48b028]=_0x2b207d[0x0]),_0x48b028!==_0x4dd579&&(_0x3da198[_0x4dd579]=_0x2b207d,delete _0x3da198[_0x48b028]),_0x32bf00=_0x5df79e['cssHooks'][_0x4dd579],_0x32bf00&&'expand'in _0x32bf00)for(_0x48b028 in(_0x2b207d=_0x32bf00['expand'](_0x2b207d),delete _0x3da198[_0x4dd579],_0x2b207d))_0x48b028 in _0x3da198||(_0x3da198[_0x48b028]=_0x2b207d[_0x48b028],_0x2beb92[_0x48b028]=_0x2a6416);
else _0x2beb92[_0x4dd579]=_0x2a6416;
for(;
_0x520cb9<_0x3be3d8;
_0x520cb9++)if(_0x48b028=_0x543ed7['prefilters'][_0x520cb9]['call'](_0x4db52b,_0x555810,_0x3da198,_0x4db52b['opts']))return _0x5df79e['isFunction'](_0x48b028['stop'])&&(_0x5df79e['_queueHooks'](_0x4db52b['elem'],_0x4db52b['opts']['queue'])['stop']=_0x5df79e['proxy'](_0x48b028['stop'],_0x48b028)),_0x48b028;
return _0x5df79e['map'](_0x3da198,_0x2df1b4,_0x4db52b),_0x5df79e['isFunction'](_0x4db52b['opts']['start'])&&_0x4db52b['opts']['start']['call'](_0x555810,_0x4db52b),_0x4db52b['progress'](_0x4db52b['opts']['progress'])['done'](_0x4db52b['opts']['done'],_0x4db52b['opts']['complete'])['fail'](_0x4db52b['opts']['fail'])['always'](_0x4db52b['opts']['always']),_0x5df79e['fx']['timer'](_0x5df79e['extend'](_0x4a519b,{
'elem':_0x555810,'anim':_0x4db52b,'queue':_0x4db52b['opts']['queue']
})),_0x4db52b;

}function _0x2bf646(_0x46cf6e){
return(_0x46cf6e['match'](_0x56e56f)||[])['join']('\x20');

}function _0x439b28(_0x5b0d39){
return _0x5b0d39['getAttribute']&&_0x5b0d39['getAttribute']('class')||'';

}function _0x3f91ce(_0x13450c,_0x5c0fb9,_0x5706fd,_0x3bb4ab){
var _0x25ea77;
if(Array['isArray'](_0x5c0fb9))_0x5df79e['each'](_0x5c0fb9,function(_0x18fb43,_0x4e2abb){
_0x5706fd||_0x308097['test'](_0x13450c)?_0x3bb4ab(_0x13450c,_0x4e2abb):_0x3f91ce(_0x13450c+'['+('object'==typeof _0x4e2abb&&null!=_0x4e2abb?_0x18fb43:'')+']',_0x4e2abb,_0x5706fd,_0x3bb4ab);

});
else if(_0x5706fd||'object'!==_0x5df79e['type'](_0x5c0fb9))_0x3bb4ab(_0x13450c,_0x5c0fb9);
else for(_0x25ea77 in _0x5c0fb9)_0x3f91ce(_0x13450c+'['+_0x25ea77+']',_0x5c0fb9[_0x25ea77],_0x5706fd,_0x3bb4ab);

}function _0x3506db(_0x41e4ac){
return function(_0x28782d,_0x55c6ae){
'string'!=typeof _0x28782d&&(_0x55c6ae=_0x28782d,_0x28782d='*');
var _0x53d2f8,_0xcccc72=0x0,_0x248294=_0x28782d['toLowerCase']()['match'](_0x56e56f)||[];
if(_0x5df79e['isFunction'](_0x55c6ae))for(;
_0x53d2f8=_0x248294[_0xcccc72++];
)'+'===_0x53d2f8[0x0]?(_0x53d2f8=_0x53d2f8['slice'](0x1)||'*',(_0x41e4ac[_0x53d2f8]=_0x41e4ac[_0x53d2f8]||[])['unshift'](_0x55c6ae)):(_0x41e4ac[_0x53d2f8]=_0x41e4ac[_0x53d2f8]||[])['push'](_0x55c6ae);

};

}function _0x4e2f9f(_0x15160e,_0x1a48e8,_0x466f86,_0x32b848){
function _0x5b9ff3(_0x39285b){
var _0x25d3df;
return _0x53c127[_0x39285b]=!0x0,_0x5df79e['each'](_0x15160e[_0x39285b]||[],function(_0x64edb4,_0x592560){
var _0x3702c1=_0x592560(_0x1a48e8,_0x466f86,_0x32b848);
return'string'!=typeof _0x3702c1||_0x30c6d5||_0x53c127[_0x3702c1]?_0x30c6d5?!(_0x25d3df=_0x3702c1):void 0x0:(_0x1a48e8['dataTypes']['unshift'](_0x3702c1),_0x5b9ff3(_0x3702c1),!0x1);

}),_0x25d3df;

}var _0x53c127={

},_0x30c6d5=_0x15160e===_0xaa6ce8;
return _0x5b9ff3(_0x1a48e8['dataTypes'][0x0])||!_0x53c127['*']&&_0x5b9ff3('*');

}function _0x17e3a2(_0x4425ef,_0x41d0ef){
var _0x2c6b64,_0x4fabb2,_0x27b069=_0x5df79e['ajaxSettings']['flatOptions']||{

};
for(_0x2c6b64 in _0x41d0ef)void 0x0!==_0x41d0ef[_0x2c6b64]&&((_0x27b069[_0x2c6b64]?_0x4425ef:_0x4fabb2||(_0x4fabb2={

}))[_0x2c6b64]=_0x41d0ef[_0x2c6b64]);
return _0x4fabb2&&_0x5df79e['extend'](!0x0,_0x4425ef,_0x4fabb2),_0x4425ef;

}var _0x54aae6=[],_0x4e8489=_0x437c41['document'],_0x35f1c6=Object['getPrototypeOf'],_0x21de93=_0x54aae6['slice'],_0x44653b=_0x54aae6['concat'],_0x2d2a4a=_0x54aae6['push'],_0xe4e8f2=_0x54aae6['indexOf'],_0x280021={

},_0x2d7455=_0x280021['toString'],_0x45ecae=_0x280021['hasOwnProperty'],_0x2cc976=_0x45ecae['toString'],_0x375989=_0x2cc976['call'](Object),_0x2e7c07={

},_0x5df79e=function(_0x4a5599,_0x1c8122){
return new _0x5df79e['fn']['init'](_0x4a5599,_0x1c8122);

},_0x399eba=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x71046=/^-ms-/,_0x4d0b5c=/-([a-z])/g,_0x293922=function(_0x5f5bb0,_0x23eca6){
return _0x23eca6['toUpperCase']();

};
_0x5df79e['fn']=_0x5df79e['prototype']={
'jquery':'3.2.1','constructor':_0x5df79e,'length':0x0,'toArray':function(){
return _0x21de93['call'](this);

},'get':function(_0x9ba7bb){
return null==_0x9ba7bb?_0x21de93['call'](this):0x0>_0x9ba7bb?this[_0x9ba7bb+this['length']]:this[_0x9ba7bb];

},'pushStack':function(_0x2daa31){
_0x2daa31=_0x5df79e['merge'](this['constructor'](),_0x2daa31);
return _0x2daa31['prevObject']=this,_0x2daa31;

},'each':function(_0x169260){
return _0x5df79e['each'](this,_0x169260);

},'map':function(_0x16b0b8){
return this['pushStack'](_0x5df79e['map'](this,function(_0x1dcbe7,_0x3009c9){
return _0x16b0b8['call'](_0x1dcbe7,_0x3009c9,_0x1dcbe7);

}));

},'slice':function(){
return this['pushStack'](_0x21de93['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x3c1194){
var _0x21f40f=this['length'];
_0x3c1194=+_0x3c1194+(0x0>_0x3c1194?_0x21f40f:0x0);
return this['pushStack'](0x0<=_0x3c1194&&_0x3c1194<_0x21f40f?[this[_0x3c1194]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x2d2a4a,'sort':_0x54aae6['sort'],'splice':_0x54aae6['splice']
};
_0x5df79e['extend']=_0x5df79e['fn']['extend']=function(){
var _0x9e94f8,_0x263dc3,_0x1a5705,_0x18b8db,_0x4873e0,_0x5f1e4c,_0x8fa5cb=arguments[0x0]||{

},_0x176a0a=0x1,_0x1d3af2=arguments['length'],_0x3ec5d7=!0x1;
'boolean'==typeof _0x8fa5cb&&(_0x3ec5d7=_0x8fa5cb,_0x8fa5cb=arguments[_0x176a0a]||{

},_0x176a0a++);
'object'==typeof _0x8fa5cb||_0x5df79e['isFunction'](_0x8fa5cb)||(_0x8fa5cb={

});
for(_0x176a0a===_0x1d3af2&&(_0x8fa5cb=this,_0x176a0a--);
_0x176a0a<_0x1d3af2;
_0x176a0a++)if(null!=(_0x9e94f8=arguments[_0x176a0a]))for(_0x263dc3 in _0x9e94f8)_0x1a5705=_0x8fa5cb[_0x263dc3],_0x18b8db=_0x9e94f8[_0x263dc3],_0x8fa5cb!==_0x18b8db&&(_0x3ec5d7&&_0x18b8db&&(_0x5df79e['isPlainObject'](_0x18b8db)||(_0x4873e0=Array['isArray'](_0x18b8db)))?(_0x4873e0?(_0x4873e0=!0x1,_0x5f1e4c=_0x1a5705&&Array['isArray'](_0x1a5705)?_0x1a5705:[]):_0x5f1e4c=_0x1a5705&&_0x5df79e['isPlainObject'](_0x1a5705)?_0x1a5705:{

},_0x8fa5cb[_0x263dc3]=_0x5df79e['extend'](_0x3ec5d7,_0x5f1e4c,_0x18b8db)):void 0x0!==_0x18b8db&&(_0x8fa5cb[_0x263dc3]=_0x18b8db));
return _0x8fa5cb;

};
_0x5df79e['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x527d68){
throw Error(_0x527d68);

},'noop':function(){

},'isFunction':function(_0x4849cf){
return'function'===_0x5df79e['type'](_0x4849cf);

},'isWindow':function(_0x2230c0){
return null!=_0x2230c0&&_0x2230c0===_0x2230c0['window'];

},'isNumeric':function(_0x300b5f){
var _0x504b1e=_0x5df79e['type'](_0x300b5f);
return('number'===_0x504b1e||'string'===_0x504b1e)&&!isNaN(_0x300b5f-parseFloat(_0x300b5f));

},'isPlainObject':function(_0x1dc89c){
var _0x57d258,_0x1eb981;
return!(!_0x1dc89c||'[object\x20Object]'!==_0x2d7455['call'](_0x1dc89c))&&(!(_0x57d258=_0x35f1c6(_0x1dc89c))||(_0x1eb981=_0x45ecae['call'](_0x57d258,'constructor')&&_0x57d258['constructor'],'function'==typeof _0x1eb981&&_0x2cc976['call'](_0x1eb981)===_0x375989));

},'isEmptyObject':function(_0x48c9ed){
for(var _0x15dc7f in _0x48c9ed)return!0x1;
return!0x0;

},'type':function(_0x15a496){
return null==_0x15a496?_0x15a496+'':'object'==typeof _0x15a496||'function'==typeof _0x15a496?_0x280021[_0x2d7455['call'](_0x15a496)]||'object':typeof _0x15a496;

},'globalEval':function(_0x2a3bbf){
_0x3732e1(_0x2a3bbf);

},'camelCase':function(_0x5787dc){
return _0x5787dc['replace'](_0x71046,'ms-')['replace'](_0x4d0b5c,_0x293922);

},'each':function(_0x28e251,_0x53c914){
var _0x57a26b,_0x32d6d9=0x0;
if(_0x371e46(_0x28e251))for(_0x57a26b=_0x28e251['length'];
_0x32d6d9<_0x57a26b&&!0x1!==_0x53c914['call'](_0x28e251[_0x32d6d9],_0x32d6d9,_0x28e251[_0x32d6d9]);
_0x32d6d9++);
else for(_0x32d6d9 in _0x28e251)if(!0x1===_0x53c914['call'](_0x28e251[_0x32d6d9],_0x32d6d9,_0x28e251[_0x32d6d9]))break;
return _0x28e251;

},'trim':function(_0x2b4cf3){
return null==_0x2b4cf3?'':(_0x2b4cf3+'')['replace'](_0x399eba,'');

},'makeArray':function(_0x211a9b,_0x50ea94){
var _0x647472=_0x50ea94||[];
return null!=_0x211a9b&&(_0x371e46(Object(_0x211a9b))?_0x5df79e['merge'](_0x647472,'string'==typeof _0x211a9b?[_0x211a9b]:_0x211a9b):_0x2d2a4a['call'](_0x647472,_0x211a9b)),_0x647472;

},'inArray':function(_0xbea0d0,_0x544775,_0x389d0f){
return null==_0x544775?-0x1:_0xe4e8f2['call'](_0x544775,_0xbea0d0,_0x389d0f);

},'merge':function(_0x47b0b8,_0x44cf10){
for(var _0x2c978e=+_0x44cf10['length'],_0x2a292e=0x0,_0x28c599=_0x47b0b8['length'];
_0x2a292e<_0x2c978e;
_0x2a292e++)_0x47b0b8[_0x28c599++]=_0x44cf10[_0x2a292e];
return _0x47b0b8['length']=_0x28c599,_0x47b0b8;

},'grep':function(_0x352b1e,_0x4326fc,_0xa77f6f){
for(var _0x5f4aab=[],_0x224512=0x0,_0x1ffc18=_0x352b1e['length'],_0x12a1b5=!_0xa77f6f;
_0x224512<_0x1ffc18;
_0x224512++)_0xa77f6f=!_0x4326fc(_0x352b1e[_0x224512],_0x224512),_0xa77f6f!==_0x12a1b5&&_0x5f4aab['push'](_0x352b1e[_0x224512]);
return _0x5f4aab;

},'map':function(_0xae8f15,_0x32bc49,_0x3d99be){
var _0x17a4af,_0x30620e,_0x4dde50=0x0,_0x45b7d0=[];
if(_0x371e46(_0xae8f15))for(_0x17a4af=_0xae8f15['length'];
_0x4dde50<_0x17a4af;
_0x4dde50++)_0x30620e=_0x32bc49(_0xae8f15[_0x4dde50],_0x4dde50,_0x3d99be),null!=_0x30620e&&_0x45b7d0['push'](_0x30620e);
else for(_0x4dde50 in _0xae8f15)_0x30620e=_0x32bc49(_0xae8f15[_0x4dde50],_0x4dde50,_0x3d99be),null!=_0x30620e&&_0x45b7d0['push'](_0x30620e);
return _0x44653b['apply']([],_0x45b7d0);

},'guid':0x1,'proxy':function(_0x21e83b,_0x58ecd5){
var _0x253deb,_0x1e98b4,_0x53b2c0;
if('string'==typeof _0x58ecd5&&(_0x253deb=_0x21e83b[_0x58ecd5],_0x58ecd5=_0x21e83b,_0x21e83b=_0x253deb),_0x5df79e['isFunction'](_0x21e83b))return _0x1e98b4=_0x21de93['call'](arguments,0x2),_0x53b2c0=function(){
return _0x21e83b['apply'](_0x58ecd5||this,_0x1e98b4['concat'](_0x21de93['call'](arguments)));

},_0x53b2c0['guid']=_0x21e83b['guid']=_0x21e83b['guid']||_0x5df79e['guid']++,_0x53b2c0;

},'now':Date['now'],'support':_0x2e7c07
});
'function'==typeof Symbol&&(_0x5df79e['fn'][Symbol['iterator']]=_0x54aae6[Symbol['iterator']]);
_0x5df79e['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x4f600e,_0x2826ec){
_0x280021['[object\x20'+_0x2826ec+']']=_0x2826ec['toLowerCase']();

});
var _0x47fe54,_0x1adfed=_0x437c41,_0x3a4645=function(_0x233e96,_0x40adb7,_0x4ca2e4,_0x4ffea2){
var _0x41e30d,_0xd7fa62,_0x56ac74,_0x85a5ff,_0x27c10f,_0x2e39d9=_0x40adb7&&_0x40adb7['ownerDocument'],_0x268889=_0x40adb7?_0x40adb7['nodeType']:0x9;
if(_0x4ca2e4=_0x4ca2e4||[],'string'!=typeof _0x233e96||!_0x233e96||0x1!==_0x268889&&0x9!==_0x268889&&0xb!==_0x268889)return _0x4ca2e4;
if(!_0x4ffea2&&((_0x40adb7?_0x40adb7['ownerDocument']||_0x40adb7:_0x3ffbee)!==_0x40b593&&_0x33c162(_0x40adb7),_0x40adb7=_0x40adb7||_0x40b593,_0x35442e)){
if(0xb!==_0x268889&&(_0x85a5ff=_0x1f4efe['exec'](_0x233e96)))if(_0x41e30d=_0x85a5ff[0x1])if(0x9===_0x268889){
if(!(_0xd7fa62=_0x40adb7['getElementById'](_0x41e30d)))return _0x4ca2e4;
if(_0xd7fa62['id']===_0x41e30d)return _0x4ca2e4['push'](_0xd7fa62),_0x4ca2e4;

}else{
if(_0x2e39d9&&(_0xd7fa62=_0x2e39d9['getElementById'](_0x41e30d))&&_0x40de56(_0x40adb7,_0xd7fa62)&&_0xd7fa62['id']===_0x41e30d)return _0x4ca2e4['push'](_0xd7fa62),_0x4ca2e4;

}else{
if(_0x85a5ff[0x2])return _0x4ddc67['apply'](_0x4ca2e4,_0x40adb7['getElementsByTagName'](_0x233e96)),_0x4ca2e4;
if((_0x41e30d=_0x85a5ff[0x3])&&_0x441190['getElementsByClassName']&&_0x40adb7['getElementsByClassName'])return _0x4ddc67['apply'](_0x4ca2e4,_0x40adb7['getElementsByClassName'](_0x41e30d)),_0x4ca2e4;

}if(_0x441190['qsa']&&!_0x6b205a[_0x233e96+'\x20']&&(!_0x17a27f||!_0x17a27f['test'](_0x233e96))){
if(0x1!==_0x268889)_0x2e39d9=_0x40adb7,_0x27c10f=_0x233e96;
else if('object'!==_0x40adb7['nodeName']['toLowerCase']()){
(_0x56ac74=_0x40adb7['getAttribute']('id'))?_0x56ac74=_0x56ac74['replace'](_0x15dbe3,_0x3af97c):_0x40adb7['setAttribute']('id',_0x56ac74=_0x2ae066);
_0xd7fa62=_0xc03844(_0x233e96);
for(_0x41e30d=_0xd7fa62['length'];
_0x41e30d--;
)_0xd7fa62[_0x41e30d]='#'+_0x56ac74+'\x20'+_0x2996fd(_0xd7fa62[_0x41e30d]);
_0x27c10f=_0xd7fa62['join'](',');
_0x2e39d9=_0x1ffec5['test'](_0x233e96)&&_0x86b8af(_0x40adb7['parentNode'])||_0x40adb7;

}if(_0x27c10f)try{
return _0x4ddc67['apply'](_0x4ca2e4,_0x2e39d9['querySelectorAll'](_0x27c10f)),_0x4ca2e4;

}catch(_0x4b7a23){

}finally{
_0x56ac74===_0x2ae066&&_0x40adb7['removeAttribute']('id');

}
}
}return _0x56cc48(_0x233e96['replace'](_0x27f744,'$1'),_0x40adb7,_0x4ca2e4,_0x4ffea2);

},_0x235994=function(){
function _0x59ff3a(_0x3d00e6,_0x411dc8){
return _0x463864['push'](_0x3d00e6+'\x20')>_0x5e973d['cacheLength']&&delete _0x59ff3a[_0x463864['shift']()],_0x59ff3a[_0x3d00e6+'\x20']=_0x411dc8;

}var _0x463864=[];
return _0x59ff3a;

},_0x5ae5ba=function(_0x42b460){
return _0x42b460[_0x2ae066]=!0x0,_0x42b460;

},_0x292e3a=function(_0x1a8010){
var _0x1cd3f0=_0x40b593['createElement']('fieldset');
try{
return!!_0x1a8010(_0x1cd3f0);

}catch(_0x84a269){
return!0x1;

}finally{
_0x1cd3f0['parentNode']&&_0x1cd3f0['parentNode']['removeChild'](_0x1cd3f0);

}
},_0x3d2243=function(_0x2a7736,_0x39cc51){
for(var _0x230837=_0x2a7736['split']('|'),_0x177c83=_0x230837['length'];
_0x177c83--;
)_0x5e973d['attrHandle'][_0x230837[_0x177c83]]=_0x39cc51;

},_0x555caa=function(_0x2ba6bc,_0x1633f2){
var _0x536f5a=_0x1633f2&&_0x2ba6bc,_0x187f76=_0x536f5a&&0x1===_0x2ba6bc['nodeType']&&0x1===_0x1633f2['nodeType']&&_0x2ba6bc['sourceIndex']-_0x1633f2['sourceIndex'];
if(_0x187f76)return _0x187f76;
if(_0x536f5a)for(;
_0x536f5a=_0x536f5a['nextSibling'];
)if(_0x536f5a===_0x1633f2)return-0x1;
return _0x2ba6bc?0x1:-0x1;

},_0x5c76d7=function(_0x359227){
return function(_0x44fcba){
return'input'===_0x44fcba['nodeName']['toLowerCase']()&&_0x44fcba['type']===_0x359227;

};

},_0x131f6b=function(_0x1d5b01){
return function(_0x10dec2){
var _0x3de1e7=_0x10dec2['nodeName']['toLowerCase']();
return('input'===_0x3de1e7||'button'===_0x3de1e7)&&_0x10dec2['type']===_0x1d5b01;

};

},_0xfd4a1a=function(_0x10d578){
return function(_0x17ac66){
return'form'in _0x17ac66?_0x17ac66['parentNode']&&!0x1===_0x17ac66['disabled']?'label'in _0x17ac66?'label'in _0x17ac66['parentNode']?_0x17ac66['parentNode']['disabled']===_0x10d578:_0x17ac66['disabled']===_0x10d578:_0x17ac66['isDisabled']===_0x10d578||_0x17ac66['isDisabled']!==!_0x10d578&&_0x63d4c7(_0x17ac66)===_0x10d578:_0x17ac66['disabled']===_0x10d578:'label'in _0x17ac66&&_0x17ac66['disabled']===_0x10d578;

};

},_0x390393=function(_0x5a3baf){
return _0x5ae5ba(function(_0x42d0c7){
return _0x42d0c7=+_0x42d0c7,_0x5ae5ba(function(_0x2ad556,_0x14437e){
for(var _0x4228af,_0x2fc29c=_0x5a3baf([],_0x2ad556['length'],_0x42d0c7),_0x125f0d=_0x2fc29c['length'];
_0x125f0d--;
)_0x2ad556[_0x4228af=_0x2fc29c[_0x125f0d]]&&(_0x2ad556[_0x4228af]=!(_0x14437e[_0x4228af]=_0x2ad556[_0x4228af]));

});

});

},_0x86b8af=function(_0xda5d85){
return _0xda5d85&&'undefined'!=typeof _0xda5d85['getElementsByTagName']&&_0xda5d85;

},_0x41e357=function(){

},_0x2996fd=function(_0x3fe5eb){
for(var _0x10c8b2=0x0,_0x389354=_0x3fe5eb['length'],_0x2d94dc='';
_0x10c8b2<_0x389354;
_0x10c8b2++)_0x2d94dc+=_0x3fe5eb[_0x10c8b2]['value'];
return _0x2d94dc;

},_0x368510=function(_0xf47a44,_0x17f108,_0x1646d3){
var _0xf87a3=_0x17f108['dir'],_0x539de5=_0x17f108['next'],_0x4e442f=_0x539de5||_0xf87a3,_0x93e61b=_0x1646d3&&'parentNode'===_0x4e442f,_0x30b595=_0x20445d++;
return _0x17f108['first']?function(_0x5557dc,_0x538b53,_0x4b3361){
for(;
_0x5557dc=_0x5557dc[_0xf87a3];
)if(0x1===_0x5557dc['nodeType']||_0x93e61b)return _0xf47a44(_0x5557dc,_0x538b53,_0x4b3361);
return!0x1;

}:function(_0x1d6ad2,_0x1ebe33,_0x3eb8a8){
var _0x596244,_0x49caba,_0x2575fc,_0xc13053=[_0x3071d4,_0x30b595];
if(_0x3eb8a8)for(;
_0x1d6ad2=_0x1d6ad2[_0xf87a3];
){
if((0x1===_0x1d6ad2['nodeType']||_0x93e61b)&&_0xf47a44(_0x1d6ad2,_0x1ebe33,_0x3eb8a8))return!0x0;

}else for(;
_0x1d6ad2=_0x1d6ad2[_0xf87a3];
)if(0x1===_0x1d6ad2['nodeType']||_0x93e61b)if(_0x2575fc=_0x1d6ad2[_0x2ae066]||(_0x1d6ad2[_0x2ae066]={

}),_0x49caba=_0x2575fc[_0x1d6ad2['uniqueID']]||(_0x2575fc[_0x1d6ad2['uniqueID']]={

}),_0x539de5&&_0x539de5===_0x1d6ad2['nodeName']['toLowerCase']())_0x1d6ad2=_0x1d6ad2[_0xf87a3]||_0x1d6ad2;
else{
if((_0x596244=_0x49caba[_0x4e442f])&&_0x596244[0x0]===_0x3071d4&&_0x596244[0x1]===_0x30b595)return _0xc13053[0x2]=_0x596244[0x2];
if(_0x49caba[_0x4e442f]=_0xc13053,_0xc13053[0x2]=_0xf47a44(_0x1d6ad2,_0x1ebe33,_0x3eb8a8))return!0x0;

}return!0x1;

};

},_0x54f13f=function(_0x4d5a84){
return 0x1<_0x4d5a84['length']?function(_0x25446d,_0x18cf61,_0x269556){
for(var _0x2b36e0=_0x4d5a84['length'];
_0x2b36e0--;
)if(!_0x4d5a84[_0x2b36e0](_0x25446d,_0x18cf61,_0x269556))return!0x1;
return!0x0;

}:_0x4d5a84[0x0];

},_0x2907d7=function(_0x114956,_0x1654cd,_0x4f8a08,_0x5c7b74,_0x3e4175){
for(var _0x488dc6,_0x260a20=[],_0x1387a9=0x0,_0x2a57a6=_0x114956['length'],_0x42c18d=null!=_0x1654cd;
_0x1387a9<_0x2a57a6;
_0x1387a9++)(_0x488dc6=_0x114956[_0x1387a9])&&(_0x4f8a08&&!_0x4f8a08(_0x488dc6,_0x5c7b74,_0x3e4175)||(_0x260a20['push'](_0x488dc6),_0x42c18d&&_0x1654cd['push'](_0x1387a9)));
return _0x260a20;

},_0x1fe5ac=function(_0x195ee5,_0x55811f,_0x1ebe3b,_0x32b0ea,_0x191902,_0x4d8906){
return _0x32b0ea&&!_0x32b0ea[_0x2ae066]&&(_0x32b0ea=_0x1fe5ac(_0x32b0ea)),_0x191902&&!_0x191902[_0x2ae066]&&(_0x191902=_0x1fe5ac(_0x191902,_0x4d8906)),_0x5ae5ba(function(_0x9cab98,_0x40a3b7,_0x5588b9,_0x885557){
var _0x11e51e,_0x1e60c2,_0x125df3=[],_0x4971c8=[],_0x202c13=_0x40a3b7['length'],_0x5bc044;
if(!(_0x5bc044=_0x9cab98)){
_0x5bc044=_0x55811f||'*';
for(var _0x3d9ed2=_0x5588b9['nodeType']?[_0x5588b9]:_0x5588b9,_0x822a00=[],_0x20537e=0x0,_0x116526=_0x3d9ed2['length'];
_0x20537e<_0x116526;
_0x20537e++)_0x3a4645(_0x5bc044,_0x3d9ed2[_0x20537e],_0x822a00);
_0x5bc044=_0x822a00;

}_0x5bc044=!_0x195ee5||!_0x9cab98&&_0x55811f?_0x5bc044:_0x2907d7(_0x5bc044,_0x125df3,_0x195ee5,_0x5588b9,_0x885557);
_0x3d9ed2=_0x1ebe3b?_0x191902||(_0x9cab98?_0x195ee5:_0x202c13||_0x32b0ea)?[]:_0x40a3b7:_0x5bc044;
if(_0x1ebe3b&&_0x1ebe3b(_0x5bc044,_0x3d9ed2,_0x5588b9,_0x885557),_0x32b0ea){
_0x11e51e=_0x2907d7(_0x3d9ed2,_0x4971c8);
_0x32b0ea(_0x11e51e,[],_0x5588b9,_0x885557);
for(_0x5588b9=_0x11e51e['length'];
_0x5588b9--;
)(_0x1e60c2=_0x11e51e[_0x5588b9])&&(_0x3d9ed2[_0x4971c8[_0x5588b9]]=!(_0x5bc044[_0x4971c8[_0x5588b9]]=_0x1e60c2));

}if(_0x9cab98){
if(_0x191902||_0x195ee5){
if(_0x191902){
_0x11e51e=[];
for(_0x5588b9=_0x3d9ed2['length'];
_0x5588b9--;
)(_0x1e60c2=_0x3d9ed2[_0x5588b9])&&_0x11e51e['push'](_0x5bc044[_0x5588b9]=_0x1e60c2);
_0x191902(null,_0x3d9ed2=[],_0x11e51e,_0x885557);

}for(_0x5588b9=_0x3d9ed2['length'];
_0x5588b9--;
)(_0x1e60c2=_0x3d9ed2[_0x5588b9])&&-0x1<(_0x11e51e=_0x191902?_0x41e568(_0x9cab98,_0x1e60c2):_0x125df3[_0x5588b9])&&(_0x9cab98[_0x11e51e]=!(_0x40a3b7[_0x11e51e]=_0x1e60c2));

}
}else _0x3d9ed2=_0x2907d7(_0x3d9ed2===_0x40a3b7?_0x3d9ed2['splice'](_0x202c13,_0x3d9ed2['length']):_0x3d9ed2),_0x191902?_0x191902(null,_0x40a3b7,_0x3d9ed2,_0x885557):_0x4ddc67['apply'](_0x40a3b7,_0x3d9ed2);

});

},_0x5ce82f=function(_0x2b674b){
var _0x4bed6d,_0x3d3465,_0x48c969,_0x2fd6d0=_0x2b674b['length'],_0xc40360=_0x5e973d['relative'][_0x2b674b[0x0]['type']];
_0x3d3465=_0xc40360||_0x5e973d['relative']['\x20'];
for(var _0xc0879d=_0xc40360?0x1:0x0,_0x293a44=_0x368510(function(_0x33ceef){
return _0x33ceef===_0x4bed6d;

},_0x3d3465,!0x0),_0x1a8f91=_0x368510(function(_0xa0f02a){
return-0x1<_0x41e568(_0x4bed6d,_0xa0f02a);

},_0x3d3465,!0x0),_0x18a8f7=[function(_0x1655f7,_0x1aa0b4,_0x1d5c4d){
_0x1655f7=!_0xc40360&&(_0x1d5c4d||_0x1aa0b4!==_0x28e802)||((_0x4bed6d=_0x1aa0b4)['nodeType']?_0x293a44(_0x1655f7,_0x1aa0b4,_0x1d5c4d):_0x1a8f91(_0x1655f7,_0x1aa0b4,_0x1d5c4d));
return _0x4bed6d=null,_0x1655f7;

}];
_0xc0879d<_0x2fd6d0;
_0xc0879d++)if(_0x3d3465=_0x5e973d['relative'][_0x2b674b[_0xc0879d]['type']])_0x18a8f7=[_0x368510(_0x54f13f(_0x18a8f7),_0x3d3465)];
else{
if(_0x3d3465=_0x5e973d['filter'][_0x2b674b[_0xc0879d]['type']]['apply'](null,_0x2b674b[_0xc0879d]['matches']),_0x3d3465[_0x2ae066]){
for(_0x48c969=++_0xc0879d;
_0x48c969<_0x2fd6d0&&!_0x5e973d['relative'][_0x2b674b[_0x48c969]['type']];
_0x48c969++);
return _0x1fe5ac(0x1<_0xc0879d&&_0x54f13f(_0x18a8f7),0x1<_0xc0879d&&_0x2996fd(_0x2b674b['slice'](0x0,_0xc0879d-0x1)['concat']({
'value':'\x20'===_0x2b674b[_0xc0879d-0x2]['type']?'*':''
}))['replace'](_0x27f744,'$1'),_0x3d3465,_0xc0879d<_0x48c969&&_0x5ce82f(_0x2b674b['slice'](_0xc0879d,_0x48c969)),_0x48c969<_0x2fd6d0&&_0x5ce82f(_0x2b674b=_0x2b674b['slice'](_0x48c969)),_0x48c969<_0x2fd6d0&&_0x2996fd(_0x2b674b));

}_0x18a8f7['push'](_0x3d3465);

}return _0x54f13f(_0x18a8f7);

},_0x37c279,_0x441190,_0x5e973d,_0x5da416,_0x824102,_0xc03844,_0x1b561e,_0x56cc48,_0x28e802,_0x4210e8,_0x16d079,_0x33c162,_0x40b593,_0x7838aa,_0x35442e,_0x17a27f,_0x38885a,_0x54cc76,_0x40de56,_0x2ae066='sizzle'+0x1*new Date(),_0x3ffbee=_0x1adfed['document'],_0x3071d4=0x0,_0x20445d=0x0,_0x186f24=_0x235994(),_0x2677b5=_0x235994(),_0x6b205a=_0x235994(),_0x47e76f=function(_0x3a5288,_0x543d84){
return _0x3a5288===_0x543d84&&(_0x16d079=!0x0),0x0;

},_0x7fd77d={

}['hasOwnProperty'],_0x29430c=[],_0x2e71f2=_0x29430c['pop'],_0x317260=_0x29430c['push'],_0x4ddc67=_0x29430c['push'],_0x28b1d3=_0x29430c['slice'],_0x41e568=function(_0x449fec,_0x1ec0a9){
for(var _0x1b106c=0x0,_0x5ab1ad=_0x449fec['length'];
_0x1b106c<_0x5ab1ad;
_0x1b106c++)if(_0x449fec[_0x1b106c]===_0x1ec0a9)return _0x1b106c;
return-0x1;

},_0x19cb1e=/[\x20\t\r\n\f]+/g,_0x27f744=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x3075b4=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x59d3f9=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x2e9fbb=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0xc589a1=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x40d157=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x3db3dd={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x51e888=/^(?:input|select|textarea|button)$/i,_0x494a31=/^h\d$/i,_0x4ec53f=/^[^{
]+\{
\s*\[native \w/,_0x1f4efe=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x1ffec5=/[+~]/,_0x34361a=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x50b9e1=function(_0x297e0b,_0x4db951,_0x1122c7){
_0x297e0b='0x'+_0x4db951-0x10000;
return _0x297e0b!==_0x297e0b||_0x1122c7?_0x4db951:0x0>_0x297e0b?String['fromCharCode'](_0x297e0b+0x10000):String['fromCharCode'](_0x297e0b>>0xa|0xd800,0x3ff&_0x297e0b|0xdc00);

},_0x15dbe3=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x3af97c=function(_0x56042e,_0x3d420c){
return _0x3d420c?' '===_0x56042e?'�':_0x56042e['slice'](0x0,-0x1)+'\x5c'+_0x56042e['charCodeAt'](_0x56042e['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x56042e;

},_0x632eae=function(){
_0x33c162();

},_0x63d4c7=_0x368510(function(_0x26538e){
return!0x0===_0x26538e['disabled']&&('form'in _0x26538e||'label'in _0x26538e);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x4ddc67['apply'](_0x29430c=_0x28b1d3['call'](_0x3ffbee['childNodes']),_0x3ffbee['childNodes']),_0x29430c[_0x3ffbee['childNodes']['length']]['nodeType'];

}catch(_0x5590bb){
_0x4ddc67={
'apply':_0x29430c['length']?function(_0x40da2c,_0x130a22){
_0x317260['apply'](_0x40da2c,_0x28b1d3['call'](_0x130a22));

}:function(_0x336b90,_0x53059b){
for(var _0x3904de=_0x336b90['length'],_0x3ccad9=0x0;
_0x336b90[_0x3904de++]=_0x53059b[_0x3ccad9++];
);
_0x336b90['length']=_0x3904de-0x1;

}
};

}_0x441190=_0x3a4645['support']={

};
_0x824102=_0x3a4645['isXML']=function(_0x1356b4){
_0x1356b4=_0x1356b4&&(_0x1356b4['ownerDocument']||_0x1356b4)['documentElement'];
return!!_0x1356b4&&'HTML'!==_0x1356b4['nodeName'];

};
_0x33c162=_0x3a4645['setDocument']=function(_0x4a9782){
var _0xf8e851,_0xbd18e;
_0x4a9782=_0x4a9782?_0x4a9782['ownerDocument']||_0x4a9782:_0x3ffbee;
return _0x4a9782!==_0x40b593&&0x9===_0x4a9782['nodeType']&&_0x4a9782['documentElement']?(_0x40b593=_0x4a9782,_0x7838aa=_0x40b593['documentElement'],_0x35442e=!_0x824102(_0x40b593),_0x3ffbee!==_0x40b593&&(_0xbd18e=_0x40b593['defaultView'])&&_0xbd18e['top']!==_0xbd18e&&(_0xbd18e['addEventListener']?_0xbd18e['addEventListener']('unload',_0x632eae,!0x1):_0xbd18e['attachEvent']&&_0xbd18e['attachEvent']('onunload',_0x632eae)),_0x441190['attributes']=_0x292e3a(function(_0x499831){
return _0x499831['className']='i',!_0x499831['getAttribute']('className');

}),_0x441190['getElementsByTagName']=_0x292e3a(function(_0x26035a){
return _0x26035a['appendChild'](_0x40b593['createComment']('')),!_0x26035a['getElementsByTagName']('*')['length'];

}),_0x441190['getElementsByClassName']=_0x4ec53f['test'](_0x40b593['getElementsByClassName']),_0x441190['getById']=_0x292e3a(function(_0x3eb86e){
return _0x7838aa['appendChild'](_0x3eb86e)['id']=_0x2ae066,!_0x40b593['getElementsByName']||!_0x40b593['getElementsByName'](_0x2ae066)['length'];

}),_0x441190['getById']?(_0x5e973d['filter']['ID']=function(_0x12103f){
var _0x8eee6f=_0x12103f['replace'](_0x34361a,_0x50b9e1);
return function(_0x520be2){
return _0x520be2['getAttribute']('id')===_0x8eee6f;

};

},_0x5e973d['find']['ID']=function(_0x2de6b2,_0x395c30){
if('undefined'!=typeof _0x395c30['getElementById']&&_0x35442e){
var _0x3c79c2=_0x395c30['getElementById'](_0x2de6b2);
return _0x3c79c2?[_0x3c79c2]:[];

}
}):(_0x5e973d['filter']['ID']=function(_0x5c2f25){
var _0x50f7fd=_0x5c2f25['replace'](_0x34361a,_0x50b9e1);
return function(_0xe919d8){
return(_0xe919d8='undefined'!=typeof _0xe919d8['getAttributeNode']&&_0xe919d8['getAttributeNode']('id'))&&_0xe919d8['value']===_0x50f7fd;

};

},_0x5e973d['find']['ID']=function(_0x21ea78,_0x588f49){
if('undefined'!=typeof _0x588f49['getElementById']&&_0x35442e){
var _0x4a8f86,_0x494cf1,_0x277807,_0x43338a=_0x588f49['getElementById'](_0x21ea78);
if(_0x43338a){
if(_0x4a8f86=_0x43338a['getAttributeNode']('id'),_0x4a8f86&&_0x4a8f86['value']===_0x21ea78)return[_0x43338a];
_0x277807=_0x588f49['getElementsByName'](_0x21ea78);
for(_0x494cf1=0x0;
_0x43338a=_0x277807[_0x494cf1++];
)if(_0x4a8f86=_0x43338a['getAttributeNode']('id'),_0x4a8f86&&_0x4a8f86['value']===_0x21ea78)return[_0x43338a];

}return[];

}
}),_0x5e973d['find']['TAG']=_0x441190['getElementsByTagName']?function(_0x82f1d,_0x230152){
return'undefined'!=typeof _0x230152['getElementsByTagName']?_0x230152['getElementsByTagName'](_0x82f1d):_0x441190['qsa']?_0x230152['querySelectorAll'](_0x82f1d):void 0x0;

}:function(_0x4f788f,_0x51d379){
var _0x4c307e,_0x2d3cc4=[],_0x447d1d=0x0,_0x24da30=_0x51d379['getElementsByTagName'](_0x4f788f);
if('*'===_0x4f788f){
for(;
_0x4c307e=_0x24da30[_0x447d1d++];
)0x1===_0x4c307e['nodeType']&&_0x2d3cc4['push'](_0x4c307e);
return _0x2d3cc4;

}return _0x24da30;

},_0x5e973d['find']['CLASS']=_0x441190['getElementsByClassName']&&function(_0x339119,_0x53424b){
if('undefined'!=typeof _0x53424b['getElementsByClassName']&&_0x35442e)return _0x53424b['getElementsByClassName'](_0x339119);

},_0x38885a=[],_0x17a27f=[],(_0x441190['qsa']=_0x4ec53f['test'](_0x40b593['querySelectorAll']))&&(_0x292e3a(function(_0x13f65a){
_0x7838aa['appendChild'](_0x13f65a)['innerHTML']='<a\x20id=\x27'+_0x2ae066+'\x27></a><select\x20id=\x27'+_0x2ae066+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x13f65a['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x17a27f['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x13f65a['querySelectorAll']('[selected]')['length']||_0x17a27f['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x13f65a['querySelectorAll']('[id~='+_0x2ae066+'-]')['length']||_0x17a27f['push']('~=');
_0x13f65a['querySelectorAll'](':checked')['length']||_0x17a27f['push'](':checked');
_0x13f65a['querySelectorAll']('a#'+_0x2ae066+'+*')['length']||_0x17a27f['push']('.#.+[+~]');

}),_0x292e3a(function(_0xff3131){
_0xff3131['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x24a3cc=_0x40b593['createElement']('input');
_0x24a3cc['setAttribute']('type','hidden');
_0xff3131['appendChild'](_0x24a3cc)['setAttribute']('name','D');
_0xff3131['querySelectorAll']('[name=d]')['length']&&_0x17a27f['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0xff3131['querySelectorAll'](':enabled')['length']&&_0x17a27f['push'](':enabled',':disabled');
_0x7838aa['appendChild'](_0xff3131)['disabled']=!0x0;
0x2!==_0xff3131['querySelectorAll'](':disabled')['length']&&_0x17a27f['push'](':enabled',':disabled');
_0xff3131['querySelectorAll']('*,:x');
_0x17a27f['push'](',.*:');

})),(_0x441190['matchesSelector']=_0x4ec53f['test'](_0x54cc76=_0x7838aa['matches']||_0x7838aa['webkitMatchesSelector']||_0x7838aa['mozMatchesSelector']||_0x7838aa['oMatchesSelector']||_0x7838aa['msMatchesSelector']))&&_0x292e3a(function(_0x2ac270){
_0x441190['disconnectedMatch']=_0x54cc76['call'](_0x2ac270,'*');
_0x54cc76['call'](_0x2ac270,'[s!=\x27\x27]:x');
_0x38885a['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x17a27f=_0x17a27f['length']&&RegExp(_0x17a27f['join']('|')),_0x38885a=_0x38885a['length']&&RegExp(_0x38885a['join']('|')),_0xf8e851=_0x4ec53f['test'](_0x7838aa['compareDocumentPosition']),_0x40de56=_0xf8e851||_0x4ec53f['test'](_0x7838aa['contains'])?function(_0x6b990b,_0x509384){
var _0x4c1f35=0x9===_0x6b990b['nodeType']?_0x6b990b['documentElement']:_0x6b990b,_0x1fedb4=_0x509384&&_0x509384['parentNode'];
return _0x6b990b===_0x1fedb4||!(!_0x1fedb4||0x1!==_0x1fedb4['nodeType']||!(_0x4c1f35['contains']?_0x4c1f35['contains'](_0x1fedb4):_0x6b990b['compareDocumentPosition']&&0x10&_0x6b990b['compareDocumentPosition'](_0x1fedb4)));

}:function(_0x5810cf,_0x491e84){
if(_0x491e84)for(;
_0x491e84=_0x491e84['parentNode'];
)if(_0x491e84===_0x5810cf)return!0x0;
return!0x1;

},_0x47e76f=_0xf8e851?function(_0x57fcd3,_0x19ee49){
if(_0x57fcd3===_0x19ee49)return _0x16d079=!0x0,0x0;
var _0x3666a2=!_0x57fcd3['compareDocumentPosition']-!_0x19ee49['compareDocumentPosition'];
return _0x3666a2?_0x3666a2:(_0x3666a2=(_0x57fcd3['ownerDocument']||_0x57fcd3)===(_0x19ee49['ownerDocument']||_0x19ee49)?_0x57fcd3['compareDocumentPosition'](_0x19ee49):0x1,0x1&_0x3666a2||!_0x441190['sortDetached']&&_0x19ee49['compareDocumentPosition'](_0x57fcd3)===_0x3666a2?_0x57fcd3===_0x40b593||_0x57fcd3['ownerDocument']===_0x3ffbee&&_0x40de56(_0x3ffbee,_0x57fcd3)?-0x1:_0x19ee49===_0x40b593||_0x19ee49['ownerDocument']===_0x3ffbee&&_0x40de56(_0x3ffbee,_0x19ee49)?0x1:_0x4210e8?_0x41e568(_0x4210e8,_0x57fcd3)-_0x41e568(_0x4210e8,_0x19ee49):0x0:0x4&_0x3666a2?-0x1:0x1);

}:function(_0x1c6fce,_0x2ea3e1){
if(_0x1c6fce===_0x2ea3e1)return _0x16d079=!0x0,0x0;
var _0x5b1aaf,_0x404fc3=0x0;
_0x5b1aaf=_0x1c6fce['parentNode'];
var _0x30c8ec=_0x2ea3e1['parentNode'],_0x599968=[_0x1c6fce],_0x1af04c=[_0x2ea3e1];
if(!_0x5b1aaf||!_0x30c8ec)return _0x1c6fce===_0x40b593?-0x1:_0x2ea3e1===_0x40b593?0x1:_0x5b1aaf?-0x1:_0x30c8ec?0x1:_0x4210e8?_0x41e568(_0x4210e8,_0x1c6fce)-_0x41e568(_0x4210e8,_0x2ea3e1):0x0;
if(_0x5b1aaf===_0x30c8ec)return _0x555caa(_0x1c6fce,_0x2ea3e1);
for(_0x5b1aaf=_0x1c6fce;
_0x5b1aaf=_0x5b1aaf['parentNode'];
)_0x599968['unshift'](_0x5b1aaf);
for(_0x5b1aaf=_0x2ea3e1;
_0x5b1aaf=_0x5b1aaf['parentNode'];
)_0x1af04c['unshift'](_0x5b1aaf);
for(;
_0x599968[_0x404fc3]===_0x1af04c[_0x404fc3];
)_0x404fc3++;
return _0x404fc3?_0x555caa(_0x599968[_0x404fc3],_0x1af04c[_0x404fc3]):_0x599968[_0x404fc3]===_0x3ffbee?-0x1:_0x1af04c[_0x404fc3]===_0x3ffbee?0x1:0x0;

},_0x40b593):_0x40b593;

};
_0x3a4645['matches']=function(_0x5db21a,_0xf4bf8){
return _0x3a4645(_0x5db21a,null,null,_0xf4bf8);

};
_0x3a4645['matchesSelector']=function(_0x33c0f7,_0x37c6af){
if((_0x33c0f7['ownerDocument']||_0x33c0f7)!==_0x40b593&&_0x33c162(_0x33c0f7),_0x37c6af=_0x37c6af['replace'](_0x2e9fbb,'=\x27$1\x27]'),_0x441190['matchesSelector']&&_0x35442e&&!_0x6b205a[_0x37c6af+'\x20']&&(!_0x38885a||!_0x38885a['test'](_0x37c6af))&&(!_0x17a27f||!_0x17a27f['test'](_0x37c6af)))try{
var _0x50e099=_0x54cc76['call'](_0x33c0f7,_0x37c6af);
if(_0x50e099||_0x441190['disconnectedMatch']||_0x33c0f7['document']&&0xb!==_0x33c0f7['document']['nodeType'])return _0x50e099;

}catch(_0x36f575){

}return 0x0<_0x3a4645(_0x37c6af,_0x40b593,null,[_0x33c0f7])['length'];

};
_0x3a4645['contains']=function(_0x21514b,_0x49237b){
return(_0x21514b['ownerDocument']||_0x21514b)!==_0x40b593&&_0x33c162(_0x21514b),_0x40de56(_0x21514b,_0x49237b);

};
_0x3a4645['attr']=function(_0x40e106,_0x3400d1){
(_0x40e106['ownerDocument']||_0x40e106)!==_0x40b593&&_0x33c162(_0x40e106);
var _0x3ca701=_0x5e973d['attrHandle'][_0x3400d1['toLowerCase']()],_0x3ca701=_0x3ca701&&_0x7fd77d['call'](_0x5e973d['attrHandle'],_0x3400d1['toLowerCase']())?_0x3ca701(_0x40e106,_0x3400d1,!_0x35442e):void 0x0;
return void 0x0!==_0x3ca701?_0x3ca701:_0x441190['attributes']||!_0x35442e?_0x40e106['getAttribute'](_0x3400d1):(_0x3ca701=_0x40e106['getAttributeNode'](_0x3400d1))&&_0x3ca701['specified']?_0x3ca701['value']:null;

};
_0x3a4645['escape']=function(_0x867106){
return(_0x867106+'')['replace'](_0x15dbe3,_0x3af97c);

};
_0x3a4645['error']=function(_0x5682f3){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x5682f3);

};
_0x3a4645['uniqueSort']=function(_0x1b7629){
var _0x58c4d3,_0x1f8d03=[],_0xaec03c=0x0,_0x4eb20b=0x0;
if(_0x16d079=!_0x441190['detectDuplicates'],_0x4210e8=!_0x441190['sortStable']&&_0x1b7629['slice'](0x0),_0x1b7629['sort'](_0x47e76f),_0x16d079){
for(;
_0x58c4d3=_0x1b7629[_0x4eb20b++];
)_0x58c4d3===_0x1b7629[_0x4eb20b]&&(_0xaec03c=_0x1f8d03['push'](_0x4eb20b));
for(;
_0xaec03c--;
)_0x1b7629['splice'](_0x1f8d03[_0xaec03c],0x1);

}return _0x4210e8=null,_0x1b7629;

};
_0x5da416=_0x3a4645['getText']=function(_0x3e29b1){
var _0xd22009,_0x2a3808='',_0x58e832=0x0;
if(_0xd22009=_0x3e29b1['nodeType'])if(0x1===_0xd22009||0x9===_0xd22009||0xb===_0xd22009){
if('string'==typeof _0x3e29b1['textContent'])return _0x3e29b1['textContent'];
for(_0x3e29b1=_0x3e29b1['firstChild'];
_0x3e29b1;
_0x3e29b1=_0x3e29b1['nextSibling'])_0x2a3808+=_0x5da416(_0x3e29b1);

}else{
if(0x3===_0xd22009||0x4===_0xd22009)return _0x3e29b1['nodeValue'];

}else for(;
_0xd22009=_0x3e29b1[_0x58e832++];
)_0x2a3808+=_0x5da416(_0xd22009);
return _0x2a3808;

};
_0x5e973d=_0x3a4645['selectors']={
'cacheLength':0x32,'createPseudo':_0x5ae5ba,'match':_0x3db3dd,'attrHandle':{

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
'ATTR':function(_0x104b39){
return _0x104b39[0x1]=_0x104b39[0x1]['replace'](_0x34361a,_0x50b9e1),_0x104b39[0x3]=(_0x104b39[0x3]||_0x104b39[0x4]||_0x104b39[0x5]||'')['replace'](_0x34361a,_0x50b9e1),'~='===_0x104b39[0x2]&&(_0x104b39[0x3]='\x20'+_0x104b39[0x3]+'\x20'),_0x104b39['slice'](0x0,0x4);

},'CHILD':function(_0x227a4d){
return _0x227a4d[0x1]=_0x227a4d[0x1]['toLowerCase'](),'nth'===_0x227a4d[0x1]['slice'](0x0,0x3)?(_0x227a4d[0x3]||_0x3a4645['error'](_0x227a4d[0x0]),_0x227a4d[0x4]=+(_0x227a4d[0x4]?_0x227a4d[0x5]+(_0x227a4d[0x6]||0x1):0x2*('even'===_0x227a4d[0x3]||'odd'===_0x227a4d[0x3])),_0x227a4d[0x5]=+(_0x227a4d[0x7]+_0x227a4d[0x8]||'odd'===_0x227a4d[0x3])):_0x227a4d[0x3]&&_0x3a4645['error'](_0x227a4d[0x0]),_0x227a4d;

},'PSEUDO':function(_0x388080){
var _0x150395,_0x518ec8=!_0x388080[0x6]&&_0x388080[0x2];
return _0x3db3dd['CHILD']['test'](_0x388080[0x0])?null:(_0x388080[0x3]?_0x388080[0x2]=_0x388080[0x4]||_0x388080[0x5]||'':_0x518ec8&&_0xc589a1['test'](_0x518ec8)&&(_0x150395=_0xc03844(_0x518ec8,!0x0))&&(_0x150395=_0x518ec8['indexOf'](')',_0x518ec8['length']-_0x150395)-_0x518ec8['length'])&&(_0x388080[0x0]=_0x388080[0x0]['slice'](0x0,_0x150395),_0x388080[0x2]=_0x518ec8['slice'](0x0,_0x150395)),_0x388080['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0xe257d5){
var _0x4576d4=_0xe257d5['replace'](_0x34361a,_0x50b9e1)['toLowerCase']();
return'*'===_0xe257d5?function(){
return!0x0;

}:function(_0x15ff14){
return _0x15ff14['nodeName']&&_0x15ff14['nodeName']['toLowerCase']()===_0x4576d4;

};

},'CLASS':function(_0x1987c6){
var _0x33781a=_0x186f24[_0x1987c6+'\x20'];
return _0x33781a||(_0x33781a=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x1987c6+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x186f24(_0x1987c6,function(_0x1aabbd){
return _0x33781a['test']('string'==typeof _0x1aabbd['className']&&_0x1aabbd['className']||'undefined'!=typeof _0x1aabbd['getAttribute']&&_0x1aabbd['getAttribute']('class')||'');

});

},'ATTR':function(_0x2c04fc,_0x414c52,_0x51d1a2){
return function(_0x3d60ea){
_0x3d60ea=_0x3a4645['attr'](_0x3d60ea,_0x2c04fc);
return null==_0x3d60ea?'!='===_0x414c52:!_0x414c52||(_0x3d60ea+='','='===_0x414c52?_0x3d60ea===_0x51d1a2:'!='===_0x414c52?_0x3d60ea!==_0x51d1a2:'^='===_0x414c52?_0x51d1a2&&0x0===_0x3d60ea['indexOf'](_0x51d1a2):'*='===_0x414c52?_0x51d1a2&&-0x1<_0x3d60ea['indexOf'](_0x51d1a2):'$='===_0x414c52?_0x51d1a2&&_0x3d60ea['slice'](-_0x51d1a2['length'])===_0x51d1a2:'~='===_0x414c52?-0x1<('\x20'+_0x3d60ea['replace'](_0x19cb1e,'\x20')+'\x20')['indexOf'](_0x51d1a2):'|='===_0x414c52&&(_0x3d60ea===_0x51d1a2||_0x3d60ea['slice'](0x0,_0x51d1a2['length']+0x1)===_0x51d1a2+'-'));

};

},'CHILD':function(_0x101afa,_0xc01f3c,_0x13a010,_0x17fd5b,_0x214c51){
var _0x1bd08d='nth'!==_0x101afa['slice'](0x0,0x3),_0x1d4e23='last'!==_0x101afa['slice'](-0x4),_0x17be99='of-type'===_0xc01f3c;
return 0x1===_0x17fd5b&&0x0===_0x214c51?function(_0x1bfb64){
return!!_0x1bfb64['parentNode'];

}:function(_0x57f052,_0x2ee052,_0x163abd){
var _0xa225cf,_0xd4b318,_0x418644,_0x4a1937,_0x455f74,_0x41171b;
_0x2ee052=_0x1bd08d!==_0x1d4e23?'nextSibling':'previousSibling';
var _0xd4d5d3=_0x57f052['parentNode'],_0x143c41=_0x17be99&&_0x57f052['nodeName']['toLowerCase']();
_0x163abd=!_0x163abd&&!_0x17be99;
var _0x383ad7=!0x1;
if(_0xd4d5d3){
if(_0x1bd08d){
for(;
_0x2ee052;
){
for(_0x4a1937=_0x57f052;
_0x4a1937=_0x4a1937[_0x2ee052];
)if(_0x17be99?_0x4a1937['nodeName']['toLowerCase']()===_0x143c41:0x1===_0x4a1937['nodeType'])return!0x1;
_0x41171b=_0x2ee052='only'===_0x101afa&&!_0x41171b&&'nextSibling';

}return!0x0;

}if(_0x41171b=[_0x1d4e23?_0xd4d5d3['firstChild']:_0xd4d5d3['lastChild']],_0x1d4e23&&_0x163abd){
_0x4a1937=_0xd4d5d3;
_0x418644=_0x4a1937[_0x2ae066]||(_0x4a1937[_0x2ae066]={

});
_0xd4b318=_0x418644[_0x4a1937['uniqueID']]||(_0x418644[_0x4a1937['uniqueID']]={

});
_0xa225cf=_0xd4b318[_0x101afa]||[];
_0x383ad7=(_0x455f74=_0xa225cf[0x0]===_0x3071d4&&_0xa225cf[0x1])&&_0xa225cf[0x2];
for(_0x4a1937=_0x455f74&&_0xd4d5d3['childNodes'][_0x455f74];
_0x4a1937=++_0x455f74&&_0x4a1937&&_0x4a1937[_0x2ee052]||(_0x383ad7=_0x455f74=0x0)||_0x41171b['pop']();
)if(0x1===_0x4a1937['nodeType']&&++_0x383ad7&&_0x4a1937===_0x57f052){
_0xd4b318[_0x101afa]=[_0x3071d4,_0x455f74,_0x383ad7];
break;

}
}else if(_0x163abd&&(_0x4a1937=_0x57f052,_0x418644=_0x4a1937[_0x2ae066]||(_0x4a1937[_0x2ae066]={

}),_0xd4b318=_0x418644[_0x4a1937['uniqueID']]||(_0x418644[_0x4a1937['uniqueID']]={

}),_0xa225cf=_0xd4b318[_0x101afa]||[],_0x455f74=_0xa225cf[0x0]===_0x3071d4&&_0xa225cf[0x1],_0x383ad7=_0x455f74),!0x1===_0x383ad7)for(;
(_0x4a1937=++_0x455f74&&_0x4a1937&&_0x4a1937[_0x2ee052]||(_0x383ad7=_0x455f74=0x0)||_0x41171b['pop']())&&(!(_0x17be99?_0x4a1937['nodeName']['toLowerCase']()===_0x143c41:0x1===_0x4a1937['nodeType'])||!++_0x383ad7||!(_0x163abd&&(_0x418644=_0x4a1937[_0x2ae066]||(_0x4a1937[_0x2ae066]={

}),_0xd4b318=_0x418644[_0x4a1937['uniqueID']]||(_0x418644[_0x4a1937['uniqueID']]={

}),_0xd4b318[_0x101afa]=[_0x3071d4,_0x383ad7]),_0x4a1937===_0x57f052));
);
return _0x383ad7-=_0x214c51,_0x383ad7===_0x17fd5b||0x0===_0x383ad7%_0x17fd5b&&0x0<=_0x383ad7/_0x17fd5b;

}
};

},'PSEUDO':function(_0xae17a4,_0x4f5260){
var _0x7580c5,_0x580140=_0x5e973d['pseudos'][_0xae17a4]||_0x5e973d['setFilters'][_0xae17a4['toLowerCase']()]||_0x3a4645['error']('unsupported\x20pseudo:\x20'+_0xae17a4);
return _0x580140[_0x2ae066]?_0x580140(_0x4f5260):0x1<_0x580140['length']?(_0x7580c5=[_0xae17a4,_0xae17a4,'',_0x4f5260],_0x5e973d['setFilters']['hasOwnProperty'](_0xae17a4['toLowerCase']())?_0x5ae5ba(function(_0x23db19,_0x399b3e){
for(var _0x27cd9c,_0x20d207=_0x580140(_0x23db19,_0x4f5260),_0x2b789a=_0x20d207['length'];
_0x2b789a--;
)_0x27cd9c=_0x41e568(_0x23db19,_0x20d207[_0x2b789a]),_0x23db19[_0x27cd9c]=!(_0x399b3e[_0x27cd9c]=_0x20d207[_0x2b789a]);

}):function(_0x4abefa){
return _0x580140(_0x4abefa,0x0,_0x7580c5);

}):_0x580140;

}
},'pseudos':{
'not':_0x5ae5ba(function(_0x2be964){
var _0x1dfbda=[],_0x465a22=[],_0x3c3115=_0x1b561e(_0x2be964['replace'](_0x27f744,'$1'));
return _0x3c3115[_0x2ae066]?_0x5ae5ba(function(_0x542091,_0x39b251,_0x558f1f,_0x43f342){
var _0x453236;
_0x558f1f=_0x3c3115(_0x542091,null,_0x43f342,[]);
for(_0x43f342=_0x542091['length'];
_0x43f342--;
)(_0x453236=_0x558f1f[_0x43f342])&&(_0x542091[_0x43f342]=!(_0x39b251[_0x43f342]=_0x453236));

}):function(_0x44f63d,_0x12659e,_0x22f2f0){
return _0x1dfbda[0x0]=_0x44f63d,_0x3c3115(_0x1dfbda,null,_0x22f2f0,_0x465a22),_0x1dfbda[0x0]=null,!_0x465a22['pop']();

};

}),'has':_0x5ae5ba(function(_0x75455a){
return function(_0x295107){
return 0x0<_0x3a4645(_0x75455a,_0x295107)['length'];

};

}),'contains':_0x5ae5ba(function(_0x4c2225){
return _0x4c2225=_0x4c2225['replace'](_0x34361a,_0x50b9e1),function(_0x1dd424){
return-0x1<(_0x1dd424['textContent']||_0x1dd424['innerText']||_0x5da416(_0x1dd424))['indexOf'](_0x4c2225);

};

}),'lang':_0x5ae5ba(function(_0x8c3ea1){
return _0x40d157['test'](_0x8c3ea1||'')||_0x3a4645['error']('unsupported\x20lang:\x20'+_0x8c3ea1),_0x8c3ea1=_0x8c3ea1['replace'](_0x34361a,_0x50b9e1)['toLowerCase'](),function(_0x1a82ff){
var _0x322241;
do if(_0x322241=_0x35442e?_0x1a82ff['lang']:_0x1a82ff['getAttribute']('xml:lang')||_0x1a82ff['getAttribute']('lang'))return _0x322241=_0x322241['toLowerCase'](),_0x322241===_0x8c3ea1||0x0===_0x322241['indexOf'](_0x8c3ea1+'-');
while((_0x1a82ff=_0x1a82ff['parentNode'])&&0x1===_0x1a82ff['nodeType']);
return!0x1;

};

}),'target':function(_0x59f9d8){
var _0x6fb41=_0x1adfed['location']&&_0x1adfed['location']['hash'];
return _0x6fb41&&_0x6fb41['slice'](0x1)===_0x59f9d8['id'];

},'root':function(_0x2ef242){
return _0x2ef242===_0x7838aa;

},'focus':function(_0x4979c4){
return _0x4979c4===_0x40b593['activeElement']&&(!_0x40b593['hasFocus']||_0x40b593['hasFocus']())&&!(!_0x4979c4['type']&&!_0x4979c4['href']&&!~_0x4979c4['tabIndex']);

},'enabled':_0xfd4a1a(!0x1),'disabled':_0xfd4a1a(!0x0),'checked':function(_0x2c2024){
var _0x1d1a79=_0x2c2024['nodeName']['toLowerCase']();
return'input'===_0x1d1a79&&!!_0x2c2024['checked']||'option'===_0x1d1a79&&!!_0x2c2024['selected'];

},'selected':function(_0x3b4ea4){
return _0x3b4ea4['parentNode']&&_0x3b4ea4['parentNode']['selectedIndex'],!0x0===_0x3b4ea4['selected'];

},'empty':function(_0x228a56){
for(_0x228a56=_0x228a56['firstChild'];
_0x228a56;
_0x228a56=_0x228a56['nextSibling'])if(0x6>_0x228a56['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x334ef7){
return!_0x5e973d['pseudos']['empty'](_0x334ef7);

},'header':function(_0x10803b){
return _0x494a31['test'](_0x10803b['nodeName']);

},'input':function(_0x1d1b1d){
return _0x51e888['test'](_0x1d1b1d['nodeName']);

},'button':function(_0x4d059e){
var _0x4374a8=_0x4d059e['nodeName']['toLowerCase']();
return'input'===_0x4374a8&&'button'===_0x4d059e['type']||'button'===_0x4374a8;

},'text':function(_0x505420){
var _0x465952;
return'input'===_0x505420['nodeName']['toLowerCase']()&&'text'===_0x505420['type']&&(null==(_0x465952=_0x505420['getAttribute']('type'))||'text'===_0x465952['toLowerCase']());

},'first':_0x390393(function(){
return[0x0];

}),'last':_0x390393(function(_0x3e3f7a,_0x34d76a){
return[_0x34d76a-0x1];

}),'eq':_0x390393(function(_0x1819e8,_0x537f00,_0x46a429){
return[0x0>_0x46a429?_0x46a429+_0x537f00:_0x46a429];

}),'even':_0x390393(function(_0x4fe960,_0x538cba){
for(var _0x44c186=0x0;
_0x44c186<_0x538cba;
_0x44c186+=0x2)_0x4fe960['push'](_0x44c186);
return _0x4fe960;

}),'odd':_0x390393(function(_0x2b90fc,_0x4658e7){
for(var _0x49e943=0x1;
_0x49e943<_0x4658e7;
_0x49e943+=0x2)_0x2b90fc['push'](_0x49e943);
return _0x2b90fc;

}),'lt':_0x390393(function(_0x44562e,_0x2d8b15,_0x655999){
for(_0x2d8b15=0x0>_0x655999?_0x655999+_0x2d8b15:_0x655999;
0x0<=--_0x2d8b15;
)_0x44562e['push'](_0x2d8b15);
return _0x44562e;

}),'gt':_0x390393(function(_0x457468,_0x14a958,_0xf82dd9){
for(_0xf82dd9=0x0>_0xf82dd9?_0xf82dd9+_0x14a958:_0xf82dd9;
++_0xf82dd9<_0x14a958;
)_0x457468['push'](_0xf82dd9);
return _0x457468;

})
}
};
_0x5e973d['pseudos']['nth']=_0x5e973d['pseudos']['eq'];
for(_0x37c279 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x5e973d['pseudos'][_0x37c279]=_0x5c76d7(_0x37c279);
for(_0x37c279 in{
'submit':!0x0,'reset':!0x0
})_0x5e973d['pseudos'][_0x37c279]=_0x131f6b(_0x37c279);
_0x41e357['prototype']=_0x5e973d['filters']=_0x5e973d['pseudos'];
_0x5e973d['setFilters']=new _0x41e357();
_0xc03844=_0x3a4645['tokenize']=function(_0x589b4c,_0x443f00){
var _0x1550c5,_0x346737,_0x12f928,_0x4da217,_0x118448,_0x2f9174,_0x5bf425;
if(_0x118448=_0x2677b5[_0x589b4c+'\x20'])return _0x443f00?0x0:_0x118448['slice'](0x0);
_0x118448=_0x589b4c;
_0x2f9174=[];
for(_0x5bf425=_0x5e973d['preFilter'];
_0x118448;
){
_0x1550c5&&!(_0x346737=_0x3075b4['exec'](_0x118448))||(_0x346737&&(_0x118448=_0x118448['slice'](_0x346737[0x0]['length'])||_0x118448),_0x2f9174['push'](_0x12f928=[]));
_0x1550c5=!0x1;
(_0x346737=_0x59d3f9['exec'](_0x118448))&&(_0x1550c5=_0x346737['shift'](),_0x12f928['push']({
'value':_0x1550c5,'type':_0x346737[0x0]['replace'](_0x27f744,'\x20')
}),_0x118448=_0x118448['slice'](_0x1550c5['length']));
for(_0x4da217 in _0x5e973d['filter'])!(_0x346737=_0x3db3dd[_0x4da217]['exec'](_0x118448))||_0x5bf425[_0x4da217]&&!(_0x346737=_0x5bf425[_0x4da217](_0x346737))||(_0x1550c5=_0x346737['shift'](),_0x12f928['push']({
'value':_0x1550c5,'type':_0x4da217,'matches':_0x346737
}),_0x118448=_0x118448['slice'](_0x1550c5['length']));
if(!_0x1550c5)break;

}return _0x443f00?_0x118448['length']:_0x118448?_0x3a4645['error'](_0x589b4c):_0x2677b5(_0x589b4c,_0x2f9174)['slice'](0x0);

};
_0x47fe54=(_0x1b561e=_0x3a4645['compile']=function(_0x1d0c70,_0x31ff87){
var _0x394954,_0x332708=[],_0x3beece=[],_0x5c806c=_0x6b205a[_0x1d0c70+'\x20'];
if(!_0x5c806c){
_0x31ff87||(_0x31ff87=_0xc03844(_0x1d0c70));
for(_0x394954=_0x31ff87['length'];
_0x394954--;
)_0x5c806c=_0x5ce82f(_0x31ff87[_0x394954]),_0x5c806c[_0x2ae066]?_0x332708['push'](_0x5c806c):_0x3beece['push'](_0x5c806c);
_0x394954=_0x6b205a;
var _0x4be06d=0x0<_0x332708['length'],_0x17699f=0x0<_0x3beece['length'],_0x5c806c=function(_0xb72ade,_0x1455a7,_0x2db34e,_0x423e38,_0x40e5a5){
var _0x2d9d01,_0x88dbd1,_0x350a41,_0x5bc914=0x0,_0x88dc9c='0',_0x244d00=_0xb72ade&&[],_0x520cf2=[],_0x18edb7=_0x28e802,_0x12de35=_0xb72ade||_0x17699f&&_0x5e973d['find']['TAG']('*',_0x40e5a5),_0x34d631=_0x3071d4+=null==_0x18edb7?0x1:Math['random']()||0.1,_0x5721af=_0x12de35['length'];
for(_0x40e5a5&&(_0x28e802=_0x1455a7===_0x40b593||_0x1455a7||_0x40e5a5);
_0x88dc9c!==_0x5721af&&null!=(_0x2d9d01=_0x12de35[_0x88dc9c]);
_0x88dc9c++){
if(_0x17699f&&_0x2d9d01){
_0x88dbd1=0x0;
for(_0x1455a7||_0x2d9d01['ownerDocument']===_0x40b593||(_0x33c162(_0x2d9d01),_0x2db34e=!_0x35442e);
_0x350a41=_0x3beece[_0x88dbd1++];
)if(_0x350a41(_0x2d9d01,_0x1455a7||_0x40b593,_0x2db34e)){
_0x423e38['push'](_0x2d9d01);
break;

}_0x40e5a5&&(_0x3071d4=_0x34d631);

}_0x4be06d&&((_0x2d9d01=!_0x350a41&&_0x2d9d01)&&_0x5bc914--,_0xb72ade&&_0x244d00['push'](_0x2d9d01));

}if(_0x5bc914+=_0x88dc9c,_0x4be06d&&_0x88dc9c!==_0x5bc914){
for(_0x88dbd1=0x0;
_0x350a41=_0x332708[_0x88dbd1++];
)_0x350a41(_0x244d00,_0x520cf2,_0x1455a7,_0x2db34e);
if(_0xb72ade){
if(0x0<_0x5bc914)for(;
_0x88dc9c--;
)_0x244d00[_0x88dc9c]||_0x520cf2[_0x88dc9c]||(_0x520cf2[_0x88dc9c]=_0x2e71f2['call'](_0x423e38));
_0x520cf2=_0x2907d7(_0x520cf2);

}_0x4ddc67['apply'](_0x423e38,_0x520cf2);
_0x40e5a5&&!_0xb72ade&&0x0<_0x520cf2['length']&&0x1<_0x5bc914+_0x332708['length']&&_0x3a4645['uniqueSort'](_0x423e38);

}return _0x40e5a5&&(_0x3071d4=_0x34d631,_0x28e802=_0x18edb7),_0x244d00;

},_0x5c806c=_0x4be06d?_0x5ae5ba(_0x5c806c):_0x5c806c,_0x5c806c=_0x394954(_0x1d0c70,_0x5c806c);
_0x5c806c['selector']=_0x1d0c70;

}return _0x5c806c;

},_0x56cc48=_0x3a4645['select']=function(_0x22436c,_0x1417a6,_0x2ffd7f,_0x1f1cfa){
var _0x2b8821,_0xdd3062,_0x21a45d,_0x3cbef5,_0x5599ee,_0x5e8c6a='function'==typeof _0x22436c&&_0x22436c,_0x2d8b8f=!_0x1f1cfa&&_0xc03844(_0x22436c=_0x5e8c6a['selector']||_0x22436c);
if(_0x2ffd7f=_0x2ffd7f||[],0x1===_0x2d8b8f['length']){
if(_0xdd3062=_0x2d8b8f[0x0]=_0x2d8b8f[0x0]['slice'](0x0),0x2<_0xdd3062['length']&&'ID'===(_0x21a45d=_0xdd3062[0x0])['type']&&0x9===_0x1417a6['nodeType']&&_0x35442e&&_0x5e973d['relative'][_0xdd3062[0x1]['type']]){
if(_0x1417a6=(_0x5e973d['find']['ID'](_0x21a45d['matches'][0x0]['replace'](_0x34361a,_0x50b9e1),_0x1417a6)||[])[0x0],!_0x1417a6)return _0x2ffd7f;
_0x5e8c6a&&(_0x1417a6=_0x1417a6['parentNode']);
_0x22436c=_0x22436c['slice'](_0xdd3062['shift']()['value']['length']);

}for(_0x2b8821=_0x3db3dd['needsContext']['test'](_0x22436c)?0x0:_0xdd3062['length'];
_0x2b8821--&&!(_0x21a45d=_0xdd3062[_0x2b8821],_0x5e973d['relative'][_0x3cbef5=_0x21a45d['type']]);
)if((_0x5599ee=_0x5e973d['find'][_0x3cbef5])&&(_0x1f1cfa=_0x5599ee(_0x21a45d['matches'][0x0]['replace'](_0x34361a,_0x50b9e1),_0x1ffec5['test'](_0xdd3062[0x0]['type'])&&_0x86b8af(_0x1417a6['parentNode'])||_0x1417a6))){
if(_0xdd3062['splice'](_0x2b8821,0x1),_0x22436c=_0x1f1cfa['length']&&_0x2996fd(_0xdd3062),!_0x22436c)return _0x4ddc67['apply'](_0x2ffd7f,_0x1f1cfa),_0x2ffd7f;
break;

}
}return(_0x5e8c6a||_0x1b561e(_0x22436c,_0x2d8b8f))(_0x1f1cfa,_0x1417a6,!_0x35442e,_0x2ffd7f,!_0x1417a6||_0x1ffec5['test'](_0x22436c)&&_0x86b8af(_0x1417a6['parentNode'])||_0x1417a6),_0x2ffd7f;

},_0x441190['sortStable']=_0x2ae066['split']('')['sort'](_0x47e76f)['join']('')===_0x2ae066,_0x441190['detectDuplicates']=!!_0x16d079,_0x33c162(),_0x441190['sortDetached']=_0x292e3a(function(_0x2aa0b9){
return 0x1&_0x2aa0b9['compareDocumentPosition'](_0x40b593['createElement']('fieldset'));

}),_0x292e3a(function(_0xcbddff){
return _0xcbddff['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0xcbddff['firstChild']['getAttribute']('href');

})||_0x3d2243('type|href|height|width',function(_0x1b891f,_0x7fb1a0,_0x3e7345){
if(!_0x3e7345)return _0x1b891f['getAttribute'](_0x7fb1a0,'type'===_0x7fb1a0['toLowerCase']()?0x1:0x2);

}),_0x441190['attributes']&&_0x292e3a(function(_0x374464){
return _0x374464['innerHTML']='<input/>',_0x374464['firstChild']['setAttribute']('value',''),''===_0x374464['firstChild']['getAttribute']('value');

})||_0x3d2243('value',function(_0x3327e2,_0x5245ce,_0x4d33b7){
if(!_0x4d33b7&&'input'===_0x3327e2['nodeName']['toLowerCase']())return _0x3327e2['defaultValue'];

}),_0x292e3a(function(_0x3bc757){
return null==_0x3bc757['getAttribute']('disabled');

})||_0x3d2243('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x2697bc,_0x8d7ec0,_0x41657f){
var _0xee71e4;
if(!_0x41657f)return!0x0===_0x2697bc[_0x8d7ec0]?_0x8d7ec0['toLowerCase']():(_0xee71e4=_0x2697bc['getAttributeNode'](_0x8d7ec0))&&_0xee71e4['specified']?_0xee71e4['value']:null;

}),_0x3a4645);
_0x5df79e['find']=_0x47fe54;
_0x5df79e['expr']=_0x47fe54['selectors'];
_0x5df79e['expr'][':']=_0x5df79e['expr']['pseudos'];
_0x5df79e['uniqueSort']=_0x5df79e['unique']=_0x47fe54['uniqueSort'];
_0x5df79e['text']=_0x47fe54['getText'];
_0x5df79e['isXMLDoc']=_0x47fe54['isXML'];
_0x5df79e['contains']=_0x47fe54['contains'];
_0x5df79e['escapeSelector']=_0x47fe54['escape'];
var _0x4b5416=function(_0x1fc42e,_0x1124e0,_0x2f863f){
for(var _0x5a507b=[],_0x4932a2=void 0x0!==_0x2f863f;
(_0x1fc42e=_0x1fc42e[_0x1124e0])&&0x9!==_0x1fc42e['nodeType'];
)if(0x1===_0x1fc42e['nodeType']){
if(_0x4932a2&&_0x5df79e(_0x1fc42e)['is'](_0x2f863f))break;
_0x5a507b['push'](_0x1fc42e);

}return _0x5a507b;

},_0x1ac433=function(_0x2ed368,_0x4049da){
for(var _0x1544e0=[];
_0x2ed368;
_0x2ed368=_0x2ed368['nextSibling'])0x1===_0x2ed368['nodeType']&&_0x2ed368!==_0x4049da&&_0x1544e0['push'](_0x2ed368);
return _0x1544e0;

},_0x71922e=_0x5df79e['expr']['match']['needsContext'],_0x1195e6=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x16bbf9=/^.[^:#\[\.,]*$/;
_0x5df79e['filter']=function(_0x189418,_0x513c72,_0x243fc7){
var _0x43ad13=_0x513c72[0x0];
return _0x243fc7&&(_0x189418=':not('+_0x189418+')'),0x1===_0x513c72['length']&&0x1===_0x43ad13['nodeType']?_0x5df79e['find']['matchesSelector'](_0x43ad13,_0x189418)?[_0x43ad13]:[]:_0x5df79e['find']['matches'](_0x189418,_0x5df79e['grep'](_0x513c72,function(_0x3fc013){
return 0x1===_0x3fc013['nodeType'];

}));

};
_0x5df79e['fn']['extend']({
'find':function(_0x10e3b8){
var _0x3aa6ef,_0x394b32,_0xf5868a=this['length'],_0x486d36=this;
if('string'!=typeof _0x10e3b8)return this['pushStack'](_0x5df79e(_0x10e3b8)['filter'](function(){
for(_0x3aa6ef=0x0;
_0x3aa6ef<_0xf5868a;
_0x3aa6ef++)if(_0x5df79e['contains'](_0x486d36[_0x3aa6ef],this))return!0x0;

}));
_0x394b32=this['pushStack']([]);
for(_0x3aa6ef=0x0;
_0x3aa6ef<_0xf5868a;
_0x3aa6ef++)_0x5df79e['find'](_0x10e3b8,_0x486d36[_0x3aa6ef],_0x394b32);
return 0x1<_0xf5868a?_0x5df79e['uniqueSort'](_0x394b32):_0x394b32;

},'filter':function(_0x55bdbc){
return this['pushStack'](_0xb10810(this,_0x55bdbc||[],!0x1));

},'not':function(_0x12af9c){
return this['pushStack'](_0xb10810(this,_0x12af9c||[],!0x0));

},'is':function(_0x35f3c3){
return!!_0xb10810(this,'string'==typeof _0x35f3c3&&_0x71922e['test'](_0x35f3c3)?_0x5df79e(_0x35f3c3):_0x35f3c3||[],!0x1)['length'];

}
});
var _0x291b6c,_0x260b79=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x5df79e['fn']['init']=function(_0x43ab93,_0x19e181,_0x129056){
var _0x61fe24,_0x3d6aba;
if(!_0x43ab93)return this;
if(_0x129056=_0x129056||_0x291b6c,'string'==typeof _0x43ab93){
if(_0x61fe24='<'===_0x43ab93[0x0]&&'>'===_0x43ab93[_0x43ab93['length']-0x1]&&0x3<=_0x43ab93['length']?[null,_0x43ab93,null]:_0x260b79['exec'](_0x43ab93),!_0x61fe24||!_0x61fe24[0x1]&&_0x19e181)return!_0x19e181||_0x19e181['jquery']?(_0x19e181||_0x129056)['find'](_0x43ab93):this['constructor'](_0x19e181)['find'](_0x43ab93);
if(_0x61fe24[0x1]){
if(_0x19e181=_0x19e181 instanceof _0x5df79e?_0x19e181[0x0]:_0x19e181,_0x5df79e['merge'](this,_0x5df79e['parseHTML'](_0x61fe24[0x1],_0x19e181&&_0x19e181['nodeType']?_0x19e181['ownerDocument']||_0x19e181:_0x4e8489,!0x0)),_0x1195e6['test'](_0x61fe24[0x1])&&_0x5df79e['isPlainObject'](_0x19e181))for(_0x61fe24 in _0x19e181)_0x5df79e['isFunction'](this[_0x61fe24])?this[_0x61fe24](_0x19e181[_0x61fe24]):this['attr'](_0x61fe24,_0x19e181[_0x61fe24]);
return this;

}return _0x3d6aba=_0x4e8489['getElementById'](_0x61fe24[0x2]),_0x3d6aba&&(this[0x0]=_0x3d6aba,this['length']=0x1),this;

}return _0x43ab93['nodeType']?(this[0x0]=_0x43ab93,this['length']=0x1,this):_0x5df79e['isFunction'](_0x43ab93)?void 0x0!==_0x129056['ready']?_0x129056['ready'](_0x43ab93):_0x43ab93(_0x5df79e):_0x5df79e['makeArray'](_0x43ab93,this);

})['prototype']=_0x5df79e['fn'];
_0x291b6c=_0x5df79e(_0x4e8489);
var _0x1bafd7=/^(?:parents|prev(?:Until|All))/,_0x2fa79b={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x5df79e['fn']['extend']({
'has':function(_0x59bff2){
var _0x783da1=_0x5df79e(_0x59bff2,this),_0x2374d4=_0x783da1['length'];
return this['filter'](function(){
for(var _0x17fb31=0x0;
_0x17fb31<_0x2374d4;
_0x17fb31++)if(_0x5df79e['contains'](this,_0x783da1[_0x17fb31]))return!0x0;

});

},'closest':function(_0x177317,_0x47e5b5){
var _0x19d7dc,_0x1f7b91=0x0,_0x2bdd0a=this['length'],_0x465f=[],_0x305666='string'!=typeof _0x177317&&_0x5df79e(_0x177317);
if(!_0x71922e['test'](_0x177317))for(;
_0x1f7b91<_0x2bdd0a;
_0x1f7b91++)for(_0x19d7dc=this[_0x1f7b91];
_0x19d7dc&&_0x19d7dc!==_0x47e5b5;
_0x19d7dc=_0x19d7dc['parentNode'])if(0xb>_0x19d7dc['nodeType']&&(_0x305666?-0x1<_0x305666['index'](_0x19d7dc):0x1===_0x19d7dc['nodeType']&&_0x5df79e['find']['matchesSelector'](_0x19d7dc,_0x177317))){
_0x465f['push'](_0x19d7dc);
break;

}return this['pushStack'](0x1<_0x465f['length']?_0x5df79e['uniqueSort'](_0x465f):_0x465f);

},'index':function(_0x510a4e){
return _0x510a4e?'string'==typeof _0x510a4e?_0xe4e8f2['call'](_0x5df79e(_0x510a4e),this[0x0]):_0xe4e8f2['call'](this,_0x510a4e['jquery']?_0x510a4e[0x0]:_0x510a4e):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x41620a,_0x5b4c65){
return this['pushStack'](_0x5df79e['uniqueSort'](_0x5df79e['merge'](this['get'](),_0x5df79e(_0x41620a,_0x5b4c65))));

},'addBack':function(_0x421de8){
return this['add'](null==_0x421de8?this['prevObject']:this['prevObject']['filter'](_0x421de8));

}
});
_0x5df79e['each']({
'parent':function(_0x38625a){
return(_0x38625a=_0x38625a['parentNode'])&&0xb!==_0x38625a['nodeType']?_0x38625a:null;

},'parents':function(_0x17905b){
return _0x4b5416(_0x17905b,'parentNode');

},'parentsUntil':function(_0x4a122f,_0x5826a5,_0x5163d7){
return _0x4b5416(_0x4a122f,'parentNode',_0x5163d7);

},'next':function(_0x4bf971){
return _0xaa42f3(_0x4bf971,'nextSibling');

},'prev':function(_0x4cb5d3){
return _0xaa42f3(_0x4cb5d3,'previousSibling');

},'nextAll':function(_0x40a772){
return _0x4b5416(_0x40a772,'nextSibling');

},'prevAll':function(_0x176fa6){
return _0x4b5416(_0x176fa6,'previousSibling');

},'nextUntil':function(_0x2ac41e,_0x27873e,_0x5a0453){
return _0x4b5416(_0x2ac41e,'nextSibling',_0x5a0453);

},'prevUntil':function(_0x264040,_0x4ef2c7,_0x5e5e0b){
return _0x4b5416(_0x264040,'previousSibling',_0x5e5e0b);

},'siblings':function(_0x23b037){
return _0x1ac433((_0x23b037['parentNode']||{

})['firstChild'],_0x23b037);

},'children':function(_0x5b29f6){
return _0x1ac433(_0x5b29f6['firstChild']);

},'contents':function(_0x132800){
return _0x50d0b0(_0x132800,'iframe')?_0x132800['contentDocument']:(_0x50d0b0(_0x132800,'template')&&(_0x132800=_0x132800['content']||_0x132800),_0x5df79e['merge']([],_0x132800['childNodes']));

}
},function(_0x5dfb7e,_0x20bbc7){
_0x5df79e['fn'][_0x5dfb7e]=function(_0x29343d,_0x13c502){
var _0x1f7d83=_0x5df79e['map'](this,_0x20bbc7,_0x29343d);
return'Until'!==_0x5dfb7e['slice'](-0x5)&&(_0x13c502=_0x29343d),_0x13c502&&'string'==typeof _0x13c502&&(_0x1f7d83=_0x5df79e['filter'](_0x13c502,_0x1f7d83)),0x1<this['length']&&(_0x2fa79b[_0x5dfb7e]||_0x5df79e['uniqueSort'](_0x1f7d83),_0x1bafd7['test'](_0x5dfb7e)&&_0x1f7d83['reverse']()),this['pushStack'](_0x1f7d83);

};

});
var _0x56e56f=/[^\x20\t\r\n\f]+/g;
_0x5df79e['Callbacks']=function(_0x4b7853){
var _0x38e5bf;
if('string'==typeof _0x4b7853){
var _0x5b245e={

};
_0x38e5bf=(_0x5df79e['each'](_0x4b7853['match'](_0x56e56f)||[],function(_0x522e35,_0x3d898c){
_0x5b245e[_0x3d898c]=!0x0;

}),_0x5b245e);

}else _0x38e5bf=_0x5df79e['extend']({

},_0x4b7853);
_0x4b7853=_0x38e5bf;
var _0x3ea1d8,_0x4dc06b,_0x31ec89,_0x145ebd,_0x40ac28=[],_0x346c0b=[],_0x2e76b8=-0x1,_0x8f11d9=function(){
_0x145ebd=_0x145ebd||_0x4b7853['once'];
for(_0x31ec89=_0x3ea1d8=!0x0;
_0x346c0b['length'];
_0x2e76b8=-0x1)for(_0x4dc06b=_0x346c0b['shift']();
++_0x2e76b8<_0x40ac28['length'];
)!0x1===_0x40ac28[_0x2e76b8]['apply'](_0x4dc06b[0x0],_0x4dc06b[0x1])&&_0x4b7853['stopOnFalse']&&(_0x2e76b8=_0x40ac28['length'],_0x4dc06b=!0x1);
_0x4b7853['memory']||(_0x4dc06b=!0x1);
_0x3ea1d8=!0x1;
_0x145ebd&&(_0x40ac28=_0x4dc06b?[]:'');

},_0x35309e={
'add':function(){
return _0x40ac28&&(_0x4dc06b&&!_0x3ea1d8&&(_0x2e76b8=_0x40ac28['length']-0x1,_0x346c0b['push'](_0x4dc06b)),function _0x483671(_0x37a215){
_0x5df79e['each'](_0x37a215,function(_0x58cbf4,_0x2cea9b){
_0x5df79e['isFunction'](_0x2cea9b)?_0x4b7853['unique']&&_0x35309e['has'](_0x2cea9b)||_0x40ac28['push'](_0x2cea9b):_0x2cea9b&&_0x2cea9b['length']&&'string'!==_0x5df79e['type'](_0x2cea9b)&&_0x483671(_0x2cea9b);

});

}(arguments),_0x4dc06b&&!_0x3ea1d8&&_0x8f11d9()),this;

},'remove':function(){
return _0x5df79e['each'](arguments,function(_0x431fcf,_0x29607c){
for(var _0x257cff;
-0x1<(_0x257cff=_0x5df79e['inArray'](_0x29607c,_0x40ac28,_0x257cff));
)_0x40ac28['splice'](_0x257cff,0x1),_0x257cff<=_0x2e76b8&&_0x2e76b8--;

}),this;

},'has':function(_0x14a9e3){
return _0x14a9e3?-0x1<_0x5df79e['inArray'](_0x14a9e3,_0x40ac28):0x0<_0x40ac28['length'];

},'empty':function(){
return _0x40ac28&&(_0x40ac28=[]),this;

},'disable':function(){
return _0x145ebd=_0x346c0b=[],_0x40ac28=_0x4dc06b='',this;

},'disabled':function(){
return!_0x40ac28;

},'lock':function(){
return _0x145ebd=_0x346c0b=[],_0x4dc06b||_0x3ea1d8||(_0x40ac28=_0x4dc06b=''),this;

},'locked':function(){
return!!_0x145ebd;

},'fireWith':function(_0x46453a,_0x219a98){
return _0x145ebd||(_0x219a98=_0x219a98||[],_0x219a98=[_0x46453a,_0x219a98['slice']?_0x219a98['slice']():_0x219a98],_0x346c0b['push'](_0x219a98),_0x3ea1d8||_0x8f11d9()),this;

},'fire':function(){
return _0x35309e['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x31ec89;

}
};
return _0x35309e;

};
_0x5df79e['extend']({
'Deferred':function(_0x2d8972){
var _0xf3ca28=[['notify','progress',_0x5df79e['Callbacks']('memory'),_0x5df79e['Callbacks']('memory'),0x2],['resolve','done',_0x5df79e['Callbacks']('once\x20memory'),_0x5df79e['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x5df79e['Callbacks']('once\x20memory'),_0x5df79e['Callbacks']('once\x20memory'),0x1,'rejected']],_0x392996='pending',_0x5abca6={
'state':function(){
return _0x392996;

},'always':function(){
return _0x254550['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x42dea9){
return _0x5abca6['then'](null,_0x42dea9);

},'pipe':function(){
var _0x136d5b=arguments;
return _0x5df79e['Deferred'](function(_0x432549){
_0x5df79e['each'](_0xf3ca28,function(_0x10435c,_0x1b6513){
var _0x1f9962=_0x5df79e['isFunction'](_0x136d5b[_0x1b6513[0x4]])&&_0x136d5b[_0x1b6513[0x4]];
_0x254550[_0x1b6513[0x1]](function(){
var _0x2ef341=_0x1f9962&&_0x1f9962['apply'](this,arguments);
_0x2ef341&&_0x5df79e['isFunction'](_0x2ef341['promise'])?_0x2ef341['promise']()['progress'](_0x432549['notify'])['done'](_0x432549['resolve'])['fail'](_0x432549['reject']):_0x432549[_0x1b6513[0x0]+'With'](this,_0x1f9962?[_0x2ef341]:arguments);

});

});
_0x136d5b=null;

})['promise']();

},'then':function(_0xa61f1a,_0xd7764,_0x19bb2b){
function _0x4c1e94(_0x402698,_0x2dd326,_0x59cbbd,_0x5a08c5){
return function(){
var _0x2007c6=this,_0xeb48ad=arguments,_0x424614=function(){
var _0x27fd08,_0x138d77;
if(!(_0x402698<_0x116aa9)){
if(_0x27fd08=_0x59cbbd['apply'](_0x2007c6,_0xeb48ad),_0x27fd08===_0x2dd326['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x138d77=_0x27fd08&&('object'==typeof _0x27fd08||'function'==typeof _0x27fd08)&&_0x27fd08['then'];
_0x5df79e['isFunction'](_0x138d77)?_0x5a08c5?_0x138d77['call'](_0x27fd08,_0x4c1e94(_0x116aa9,_0x2dd326,_0x364c16,_0x5a08c5),_0x4c1e94(_0x116aa9,_0x2dd326,_0x414ad2,_0x5a08c5)):(_0x116aa9++,_0x138d77['call'](_0x27fd08,_0x4c1e94(_0x116aa9,_0x2dd326,_0x364c16,_0x5a08c5),_0x4c1e94(_0x116aa9,_0x2dd326,_0x414ad2,_0x5a08c5),_0x4c1e94(_0x116aa9,_0x2dd326,_0x364c16,_0x2dd326['notifyWith']))):(_0x59cbbd!==_0x364c16&&(_0x2007c6=void 0x0,_0xeb48ad=[_0x27fd08]),(_0x5a08c5||_0x2dd326['resolveWith'])(_0x2007c6,_0xeb48ad));

}
},_0x4d0f21=_0x5a08c5?_0x424614:function(){
try{
_0x424614();

}catch(_0x11357d){
_0x5df79e['Deferred']['exceptionHook']&&_0x5df79e['Deferred']['exceptionHook'](_0x11357d,_0x4d0f21['stackTrace']),_0x402698+0x1>=_0x116aa9&&(_0x59cbbd!==_0x414ad2&&(_0x2007c6=void 0x0,_0xeb48ad=[_0x11357d]),_0x2dd326['rejectWith'](_0x2007c6,_0xeb48ad));

}
};
_0x402698?_0x4d0f21():(_0x5df79e['Deferred']['getStackHook']&&(_0x4d0f21['stackTrace']=_0x5df79e['Deferred']['getStackHook']()),_0x437c41['setTimeout'](_0x4d0f21));

};

}var _0x116aa9=0x0;
return _0x5df79e['Deferred'](function(_0x53d417){
_0xf3ca28[0x0][0x3]['add'](_0x4c1e94(0x0,_0x53d417,_0x5df79e['isFunction'](_0x19bb2b)?_0x19bb2b:_0x364c16,_0x53d417['notifyWith']));
_0xf3ca28[0x1][0x3]['add'](_0x4c1e94(0x0,_0x53d417,_0x5df79e['isFunction'](_0xa61f1a)?_0xa61f1a:_0x364c16));
_0xf3ca28[0x2][0x3]['add'](_0x4c1e94(0x0,_0x53d417,_0x5df79e['isFunction'](_0xd7764)?_0xd7764:_0x414ad2));

})['promise']();

},'promise':function(_0x13c602){
return null!=_0x13c602?_0x5df79e['extend'](_0x13c602,_0x5abca6):_0x5abca6;

}
},_0x254550={

};
return _0x5df79e['each'](_0xf3ca28,function(_0x2f25f0,_0x4cf8bd){
var _0x4ec51f=_0x4cf8bd[0x2],_0x57850c=_0x4cf8bd[0x5];
_0x5abca6[_0x4cf8bd[0x1]]=_0x4ec51f['add'];
_0x57850c&&_0x4ec51f['add'](function(){
_0x392996=_0x57850c;

},_0xf3ca28[0x3-_0x2f25f0][0x2]['disable'],_0xf3ca28[0x0][0x2]['lock']);
_0x4ec51f['add'](_0x4cf8bd[0x3]['fire']);
_0x254550[_0x4cf8bd[0x0]]=function(){
return _0x254550[_0x4cf8bd[0x0]+'With'](this===_0x254550?void 0x0:this,arguments),this;

};
_0x254550[_0x4cf8bd[0x0]+'With']=_0x4ec51f['fireWith'];

}),_0x5abca6['promise'](_0x254550),_0x2d8972&&_0x2d8972['call'](_0x254550,_0x254550),_0x254550;

},'when':function(_0x401c12){
var _0x139c17=arguments['length'],_0x8952d1=_0x139c17,_0x3f7b78=Array(_0x8952d1),_0x111fb5=_0x21de93['call'](arguments),_0x539dd6=_0x5df79e['Deferred'](),_0x1837c4=function(_0x1c547d){
return function(_0x4b4689){
_0x3f7b78[_0x1c547d]=this;
_0x111fb5[_0x1c547d]=0x1<arguments['length']?_0x21de93['call'](arguments):_0x4b4689;
--_0x139c17||_0x539dd6['resolveWith'](_0x3f7b78,_0x111fb5);

};

};
if(0x1>=_0x139c17&&(_0x41acf5(_0x401c12,_0x539dd6['done'](_0x1837c4(_0x8952d1))['resolve'],_0x539dd6['reject'],!_0x139c17),'pending'===_0x539dd6['state']()||_0x5df79e['isFunction'](_0x111fb5[_0x8952d1]&&_0x111fb5[_0x8952d1]['then'])))return _0x539dd6['then']();
for(;
_0x8952d1--;
)_0x41acf5(_0x111fb5[_0x8952d1],_0x1837c4(_0x8952d1),_0x539dd6['reject']);
return _0x539dd6['promise']();

}
});
var _0x399fe8=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x5df79e['Deferred']['exceptionHook']=function(_0x32ea3d,_0x5acfb5){
_0x437c41['console']&&_0x437c41['console']['warn']&&_0x32ea3d&&_0x399fe8['test'](_0x32ea3d['name'])&&_0x437c41['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x32ea3d['message'],_0x32ea3d['stack'],_0x5acfb5);

};
_0x5df79e['readyException']=function(_0x2102bb){
_0x437c41['setTimeout'](function(){
throw _0x2102bb;

});

};
var _0x370f42=_0x5df79e['Deferred']();
_0x5df79e['fn']['ready']=function(_0x2aa658){
return _0x370f42['then'](_0x2aa658)['catch'](function(_0x4338b3){
_0x5df79e['readyException'](_0x4338b3);

}),this;

};
_0x5df79e['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x45d360){
(!0x0===_0x45d360?--_0x5df79e['readyWait']:_0x5df79e['isReady'])||(_0x5df79e['isReady']=!0x0,!0x0!==_0x45d360&&0x0<--_0x5df79e['readyWait']||_0x370f42['resolveWith'](_0x4e8489,[_0x5df79e]));

}
});
_0x5df79e['ready']['then']=_0x370f42['then'];
'complete'===_0x4e8489['readyState']||'loading'!==_0x4e8489['readyState']&&!_0x4e8489['documentElement']['doScroll']?_0x437c41['setTimeout'](_0x5df79e['ready']):(_0x4e8489['addEventListener']('DOMContentLoaded',_0x43bb75),_0x437c41['addEventListener']('load',_0x43bb75));
var _0x4766d5=function(_0x2e2655,_0x21ee4f,_0x5891ce,_0x14da11,_0x5787f2,_0x5adfdb,_0x27c56c){
var _0x368838=0x0,_0x4356cb=_0x2e2655['length'],_0x2e380d=null==_0x5891ce;
if('object'===_0x5df79e['type'](_0x5891ce))for(_0x368838 in(_0x5787f2=!0x0,_0x5891ce))_0x4766d5(_0x2e2655,_0x21ee4f,_0x368838,_0x5891ce[_0x368838],!0x0,_0x5adfdb,_0x27c56c);
else if(void 0x0!==_0x14da11&&(_0x5787f2=!0x0,_0x5df79e['isFunction'](_0x14da11)||(_0x27c56c=!0x0),_0x2e380d&&(_0x27c56c?(_0x21ee4f['call'](_0x2e2655,_0x14da11),_0x21ee4f=null):(_0x2e380d=_0x21ee4f,_0x21ee4f=function(_0xb4b9db,_0x216fdc,_0x208639){
return _0x2e380d['call'](_0x5df79e(_0xb4b9db),_0x208639);

})),_0x21ee4f))for(;
_0x368838<_0x4356cb;
_0x368838++)_0x21ee4f(_0x2e2655[_0x368838],_0x5891ce,_0x27c56c?_0x14da11:_0x14da11['call'](_0x2e2655[_0x368838],_0x368838,_0x21ee4f(_0x2e2655[_0x368838],_0x5891ce)));
return _0x5787f2?_0x2e2655:_0x2e380d?_0x21ee4f['call'](_0x2e2655):_0x4356cb?_0x21ee4f(_0x2e2655[0x0],_0x5891ce):_0x5adfdb;

},_0x209c51=function(_0x3a81fc){
return 0x1===_0x3a81fc['nodeType']||0x9===_0x3a81fc['nodeType']||!+_0x3a81fc['nodeType'];

};
_0x286e8f['uid']=0x1;
_0x286e8f['prototype']={
'cache':function(_0x5bab85){
var _0x301b84=_0x5bab85[this['expando']];
return _0x301b84||(_0x301b84={

},_0x209c51(_0x5bab85)&&(_0x5bab85['nodeType']?_0x5bab85[this['expando']]=_0x301b84:Object['defineProperty'](_0x5bab85,this['expando'],{
'value':_0x301b84,'configurable':!0x0
}))),_0x301b84;

},'set':function(_0x427d67,_0x55aab2,_0x50f2a0){
var _0x360a2c;
_0x427d67=this['cache'](_0x427d67);
if('string'==typeof _0x55aab2)_0x427d67[_0x5df79e['camelCase'](_0x55aab2)]=_0x50f2a0;
else for(_0x360a2c in _0x55aab2)_0x427d67[_0x5df79e['camelCase'](_0x360a2c)]=_0x55aab2[_0x360a2c];
return _0x427d67;

},'get':function(_0x1a5a17,_0x32160f){
return void 0x0===_0x32160f?this['cache'](_0x1a5a17):_0x1a5a17[this['expando']]&&_0x1a5a17[this['expando']][_0x5df79e['camelCase'](_0x32160f)];

},'access':function(_0x5ad6ea,_0x5f172d,_0x2d892e){
return void 0x0===_0x5f172d||_0x5f172d&&'string'==typeof _0x5f172d&&void 0x0===_0x2d892e?this['get'](_0x5ad6ea,_0x5f172d):(this['set'](_0x5ad6ea,_0x5f172d,_0x2d892e),void 0x0!==_0x2d892e?_0x2d892e:_0x5f172d);

},'remove':function(_0x4f8813,_0x513d77){
var _0x2a163f,_0x3249a6=_0x4f8813[this['expando']];
if(void 0x0!==_0x3249a6){
if(void 0x0!==_0x513d77){
Array['isArray'](_0x513d77)?_0x513d77=_0x513d77['map'](_0x5df79e['camelCase']):(_0x513d77=_0x5df79e['camelCase'](_0x513d77),_0x513d77=_0x513d77 in _0x3249a6?[_0x513d77]:_0x513d77['match'](_0x56e56f)||[]);
for(_0x2a163f=_0x513d77['length'];
_0x2a163f--;
)delete _0x3249a6[_0x513d77[_0x2a163f]];

}(void 0x0===_0x513d77||_0x5df79e['isEmptyObject'](_0x3249a6))&&(_0x4f8813['nodeType']?_0x4f8813[this['expando']]=void 0x0:delete _0x4f8813[this['expando']]);

}
},'hasData':function(_0x2ad34b){
_0x2ad34b=_0x2ad34b[this['expando']];
return void 0x0!==_0x2ad34b&&!_0x5df79e['isEmptyObject'](_0x2ad34b);

}
};
var _0x479a35=new _0x286e8f(),_0x43b2b3=new _0x286e8f(),_0x5014e4=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x323a38=/[A-Z]/g;
_0x5df79e['extend']({
'hasData':function(_0x54f263){
return _0x43b2b3['hasData'](_0x54f263)||_0x479a35['hasData'](_0x54f263);

},'data':function(_0x369ef6,_0x2952e2,_0x584ba7){
return _0x43b2b3['access'](_0x369ef6,_0x2952e2,_0x584ba7);

},'removeData':function(_0x4402ac,_0x468907){
_0x43b2b3['remove'](_0x4402ac,_0x468907);

},'_data':function(_0x479d18,_0x5c9eab,_0x24643d){
return _0x479a35['access'](_0x479d18,_0x5c9eab,_0x24643d);

},'_removeData':function(_0x512870,_0x134ca5){
_0x479a35['remove'](_0x512870,_0x134ca5);

}
});
_0x5df79e['fn']['extend']({
'data':function(_0x84f7cf,_0x58ffa1){
var _0x242aac,_0x2a4e64,_0x1f78b6,_0x4a7efa=this[0x0],_0x1b64a9=_0x4a7efa&&_0x4a7efa['attributes'];
if(void 0x0===_0x84f7cf){
if(this['length']&&(_0x1f78b6=_0x43b2b3['get'](_0x4a7efa),0x1===_0x4a7efa['nodeType']&&!_0x479a35['get'](_0x4a7efa,'hasDataAttrs'))){
for(_0x242aac=_0x1b64a9['length'];
_0x242aac--;
)_0x1b64a9[_0x242aac]&&(_0x2a4e64=_0x1b64a9[_0x242aac]['name'],0x0===_0x2a4e64['indexOf']('data-')&&(_0x2a4e64=_0x5df79e['camelCase'](_0x2a4e64['slice'](0x5)),_0x3d3d69(_0x4a7efa,_0x2a4e64,_0x1f78b6[_0x2a4e64])));
_0x479a35['set'](_0x4a7efa,'hasDataAttrs',!0x0);

}return _0x1f78b6;

}return'object'==typeof _0x84f7cf?this['each'](function(){
_0x43b2b3['set'](this,_0x84f7cf);

}):_0x4766d5(this,function(_0x10eea9){
var _0x54eb74;
if(_0x4a7efa&&void 0x0===_0x10eea9){
if((_0x54eb74=_0x43b2b3['get'](_0x4a7efa,_0x84f7cf),void 0x0!==_0x54eb74)||(_0x54eb74=_0x3d3d69(_0x4a7efa,_0x84f7cf),void 0x0!==_0x54eb74))return _0x54eb74;

}else this['each'](function(){
_0x43b2b3['set'](this,_0x84f7cf,_0x10eea9);

});

},null,_0x58ffa1,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x53005b){
return this['each'](function(){
_0x43b2b3['remove'](this,_0x53005b);

});

}
});
_0x5df79e['extend']({
'queue':function(_0x434f1e,_0x5cc90f,_0x4b5012){
var _0x1292dc;
if(_0x434f1e)return _0x5cc90f=(_0x5cc90f||'fx')+'queue',_0x1292dc=_0x479a35['get'](_0x434f1e,_0x5cc90f),_0x4b5012&&(!_0x1292dc||Array['isArray'](_0x4b5012)?_0x1292dc=_0x479a35['access'](_0x434f1e,_0x5cc90f,_0x5df79e['makeArray'](_0x4b5012)):_0x1292dc['push'](_0x4b5012)),_0x1292dc||[];

},'dequeue':function(_0x122dfd,_0x12b147){
_0x12b147=_0x12b147||'fx';
var _0x36c780=_0x5df79e['queue'](_0x122dfd,_0x12b147),_0x22d5d7=_0x36c780['length'],_0x152610=_0x36c780['shift'](),_0x54a158=_0x5df79e['_queueHooks'](_0x122dfd,_0x12b147),_0x1a3624=function(){
_0x5df79e['dequeue'](_0x122dfd,_0x12b147);

};
'inprogress'===_0x152610&&(_0x152610=_0x36c780['shift'](),_0x22d5d7--);
_0x152610&&('fx'===_0x12b147&&_0x36c780['unshift']('inprogress'),delete _0x54a158['stop'],_0x152610['call'](_0x122dfd,_0x1a3624,_0x54a158));
!_0x22d5d7&&_0x54a158&&_0x54a158['empty']['fire']();

},'_queueHooks':function(_0x194801,_0xeec4fc){
var _0x4569af=_0xeec4fc+'queueHooks';
return _0x479a35['get'](_0x194801,_0x4569af)||_0x479a35['access'](_0x194801,_0x4569af,{
'empty':_0x5df79e['Callbacks']('once\x20memory')['add'](function(){
_0x479a35['remove'](_0x194801,[_0xeec4fc+'queue',_0x4569af]);

})
});

}
});
_0x5df79e['fn']['extend']({
'queue':function(_0x3ee9c5,_0x14e2c5){
var _0x42aa2e=0x2;
return'string'!=typeof _0x3ee9c5&&(_0x14e2c5=_0x3ee9c5,_0x3ee9c5='fx',_0x42aa2e--),arguments['length']<_0x42aa2e?_0x5df79e['queue'](this[0x0],_0x3ee9c5):void 0x0===_0x14e2c5?this:this['each'](function(){
var _0x5e330c=_0x5df79e['queue'](this,_0x3ee9c5,_0x14e2c5);
_0x5df79e['_queueHooks'](this,_0x3ee9c5);
'fx'===_0x3ee9c5&&'inprogress'!==_0x5e330c[0x0]&&_0x5df79e['dequeue'](this,_0x3ee9c5);

});

},'dequeue':function(_0x5b82d3){
return this['each'](function(){
_0x5df79e['dequeue'](this,_0x5b82d3);

});

},'clearQueue':function(_0x55f0d1){
return this['queue'](_0x55f0d1||'fx',[]);

},'promise':function(_0xc28279,_0x19b505){
var _0x31604e,_0x2cbb79=0x1,_0x4e7e5e=_0x5df79e['Deferred'](),_0x4ab1f9=this,_0x378f1a=this['length'],_0xdf3b60=function(){
--_0x2cbb79||_0x4e7e5e['resolveWith'](_0x4ab1f9,[_0x4ab1f9]);

};
'string'!=typeof _0xc28279&&(_0x19b505=_0xc28279,_0xc28279=void 0x0);
for(_0xc28279=_0xc28279||'fx';
_0x378f1a--;
)(_0x31604e=_0x479a35['get'](_0x4ab1f9[_0x378f1a],_0xc28279+'queueHooks'))&&_0x31604e['empty']&&(_0x2cbb79++,_0x31604e['empty']['add'](_0xdf3b60));
return _0xdf3b60(),_0x4e7e5e['promise'](_0x19b505);

}
});
var _0x376a87=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x1c9b9b=RegExp('^(?:([+-])=|)('+_0x376a87+')([a-z%]*)$','i'),_0x34e2a4=['Top','Right','Bottom','Left'],_0x4bc1e0=function(_0x5a7c13,_0x2628a3){
return _0x5a7c13=_0x2628a3||_0x5a7c13,'none'===_0x5a7c13['style']['display']||''===_0x5a7c13['style']['display']&&_0x5df79e['contains'](_0x5a7c13['ownerDocument'],_0x5a7c13)&&'none'===_0x5df79e['css'](_0x5a7c13,'display');

},_0x33d198=function(_0x53f031,_0x458929,_0x3d8d2b,_0x12a113){
var _0x10330c,_0x234ea1={

};
for(_0x10330c in _0x458929)_0x234ea1[_0x10330c]=_0x53f031['style'][_0x10330c],_0x53f031['style'][_0x10330c]=_0x458929[_0x10330c];
_0x3d8d2b=_0x3d8d2b['apply'](_0x53f031,_0x12a113||[]);
for(_0x10330c in _0x458929)_0x53f031['style'][_0x10330c]=_0x234ea1[_0x10330c];
return _0x3d8d2b;

},_0x22f4a0={

};
_0x5df79e['fn']['extend']({
'show':function(){
return _0x1e1ac9(this,!0x0);

},'hide':function(){
return _0x1e1ac9(this);

},'toggle':function(_0x3cf576){
return'boolean'==typeof _0x3cf576?_0x3cf576?this['show']():this['hide']():this['each'](function(){
_0x4bc1e0(this)?_0x5df79e(this)['show']():_0x5df79e(this)['hide']();

});

}
});
var _0x18662d=/^(?:checkbox|radio)$/i,_0x8400f7=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x286c4f=/^$|\/(?:java|ecma)script/i,_0x4f3e35={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x4f3e35['optgroup']=_0x4f3e35['option'];
_0x4f3e35['tbody']=_0x4f3e35['tfoot']=_0x4f3e35['colgroup']=_0x4f3e35['caption']=_0x4f3e35['thead'];
_0x4f3e35['th']=_0x4f3e35['td'];
var _0x5b1a29=/<|&#?\w+;
/,_0x30d142=_0x4e8489['createDocumentFragment']()['appendChild'](_0x4e8489['createElement']('div')),_0x4326ee=_0x4e8489['createElement']('input');
_0x4326ee['setAttribute']('type','radio');
_0x4326ee['setAttribute']('checked','checked');
_0x4326ee['setAttribute']('name','t');
_0x30d142['appendChild'](_0x4326ee);
_0x2e7c07['checkClone']=_0x30d142['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x30d142['innerHTML']='<textarea>x</textarea>';
_0x2e7c07['noCloneChecked']=!!_0x30d142['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x764283=_0x4e8489['documentElement'],_0xe0c352=/^key/,_0x6c6ffc=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x1b96b2=/^([^.]*)(?:\.(.+)|)/;
_0x5df79e['event']={
'global':{

},'add':function(_0x4222f8,_0x12ce07,_0x2647f0,_0x4252ed,_0x136675){
var _0x5f2d04,_0x59121e,_0x238c0b,_0x5a2fb1,_0x3bd8e7,_0x4b923e,_0x5ddc09,_0x44991d,_0x2a9d3f,_0x345fb4;
if(_0x3bd8e7=_0x479a35['get'](_0x4222f8)){
_0x2647f0['handler']&&(_0x5f2d04=_0x2647f0,_0x2647f0=_0x5f2d04['handler'],_0x136675=_0x5f2d04['selector']);
_0x136675&&_0x5df79e['find']['matchesSelector'](_0x764283,_0x136675);
_0x2647f0['guid']||(_0x2647f0['guid']=_0x5df79e['guid']++);
(_0x5a2fb1=_0x3bd8e7['events'])||(_0x5a2fb1=_0x3bd8e7['events']={

});
(_0x59121e=_0x3bd8e7['handle'])||(_0x59121e=_0x3bd8e7['handle']=function(_0x1330a4){
return'undefined'!=typeof _0x5df79e&&_0x5df79e['event']['triggered']!==_0x1330a4['type']?_0x5df79e['event']['dispatch']['apply'](_0x4222f8,arguments):void 0x0;

});
_0x12ce07=(_0x12ce07||'')['match'](_0x56e56f)||[''];
for(_0x3bd8e7=_0x12ce07['length'];
_0x3bd8e7--;
)_0x238c0b=_0x1b96b2['exec'](_0x12ce07[_0x3bd8e7])||[],_0x2a9d3f=_0x345fb4=_0x238c0b[0x1],_0x238c0b=(_0x238c0b[0x2]||'')['split']('.')['sort'](),_0x2a9d3f&&(_0x5ddc09=_0x5df79e['event']['special'][_0x2a9d3f]||{

},_0x2a9d3f=(_0x136675?_0x5ddc09['delegateType']:_0x5ddc09['bindType'])||_0x2a9d3f,_0x5ddc09=_0x5df79e['event']['special'][_0x2a9d3f]||{

},_0x4b923e=_0x5df79e['extend']({
'type':_0x2a9d3f,'origType':_0x345fb4,'data':_0x4252ed,'handler':_0x2647f0,'guid':_0x2647f0['guid'],'selector':_0x136675,'needsContext':_0x136675&&_0x5df79e['expr']['match']['needsContext']['test'](_0x136675),'namespace':_0x238c0b['join']('.')
},_0x5f2d04),(_0x44991d=_0x5a2fb1[_0x2a9d3f])||(_0x44991d=_0x5a2fb1[_0x2a9d3f]=[],_0x44991d['delegateCount']=0x0,_0x5ddc09['setup']&&!0x1!==_0x5ddc09['setup']['call'](_0x4222f8,_0x4252ed,_0x238c0b,_0x59121e)||_0x4222f8['addEventListener']&&_0x4222f8['addEventListener'](_0x2a9d3f,_0x59121e)),_0x5ddc09['add']&&(_0x5ddc09['add']['call'](_0x4222f8,_0x4b923e),_0x4b923e['handler']['guid']||(_0x4b923e['handler']['guid']=_0x2647f0['guid'])),_0x136675?_0x44991d['splice'](_0x44991d['delegateCount']++,0x0,_0x4b923e):_0x44991d['push'](_0x4b923e),_0x5df79e['event']['global'][_0x2a9d3f]=!0x0);

}
},'remove':function(_0x4f0ffd,_0x2007fa,_0x3f56cc,_0x41602c,_0x4a1c70){
var _0x48f0d8,_0x1d5d16,_0x1eac0b,_0x3342a4,_0x17dafa,_0x5afd5c,_0x586e7c,_0x55876f,_0x538a66,_0x38960b,_0x216f55,_0x57c9d4=_0x479a35['hasData'](_0x4f0ffd)&&_0x479a35['get'](_0x4f0ffd);
if(_0x57c9d4&&(_0x3342a4=_0x57c9d4['events'])){
_0x2007fa=(_0x2007fa||'')['match'](_0x56e56f)||[''];
for(_0x17dafa=_0x2007fa['length'];
_0x17dafa--;
)if(_0x1eac0b=_0x1b96b2['exec'](_0x2007fa[_0x17dafa])||[],_0x538a66=_0x216f55=_0x1eac0b[0x1],_0x38960b=(_0x1eac0b[0x2]||'')['split']('.')['sort'](),_0x538a66){
_0x586e7c=_0x5df79e['event']['special'][_0x538a66]||{

};
_0x538a66=(_0x41602c?_0x586e7c['delegateType']:_0x586e7c['bindType'])||_0x538a66;
_0x55876f=_0x3342a4[_0x538a66]||[];
_0x1eac0b=_0x1eac0b[0x2]&&RegExp('(^|\x5c.)'+_0x38960b['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x1d5d16=_0x48f0d8=_0x55876f['length'];
_0x48f0d8--;
)_0x5afd5c=_0x55876f[_0x48f0d8],!_0x4a1c70&&_0x216f55!==_0x5afd5c['origType']||_0x3f56cc&&_0x3f56cc['guid']!==_0x5afd5c['guid']||_0x1eac0b&&!_0x1eac0b['test'](_0x5afd5c['namespace'])||_0x41602c&&_0x41602c!==_0x5afd5c['selector']&&('**'!==_0x41602c||!_0x5afd5c['selector'])||(_0x55876f['splice'](_0x48f0d8,0x1),_0x5afd5c['selector']&&_0x55876f['delegateCount']--,_0x586e7c['remove']&&_0x586e7c['remove']['call'](_0x4f0ffd,_0x5afd5c));
_0x1d5d16&&!_0x55876f['length']&&(_0x586e7c['teardown']&&!0x1!==_0x586e7c['teardown']['call'](_0x4f0ffd,_0x38960b,_0x57c9d4['handle'])||_0x5df79e['removeEvent'](_0x4f0ffd,_0x538a66,_0x57c9d4['handle']),delete _0x3342a4[_0x538a66]);

}else for(_0x538a66 in _0x3342a4)_0x5df79e['event']['remove'](_0x4f0ffd,_0x538a66+_0x2007fa[_0x17dafa],_0x3f56cc,_0x41602c,!0x0);
_0x5df79e['isEmptyObject'](_0x3342a4)&&_0x479a35['remove'](_0x4f0ffd,'handle\x20events');

}
},'dispatch':function(_0x571bf5){
var _0x18969d=_0x5df79e['event']['fix'](_0x571bf5),_0xa21848,_0x329b3e,_0x5272a3,_0x1adbef,_0xebfc6d,_0x362ae7,_0x1ad929=Array(arguments['length']);
_0x329b3e=(_0x479a35['get'](this,'events')||{

})[_0x18969d['type']]||[];
var _0x76633f=_0x5df79e['event']['special'][_0x18969d['type']]||{

};
_0x1ad929[0x0]=_0x18969d;
for(_0xa21848=0x1;
_0xa21848<arguments['length'];
_0xa21848++)_0x1ad929[_0xa21848]=arguments[_0xa21848];
if(_0x18969d['delegateTarget']=this,!_0x76633f['preDispatch']||!0x1!==_0x76633f['preDispatch']['call'](this,_0x18969d)){
_0x362ae7=_0x5df79e['event']['handlers']['call'](this,_0x18969d,_0x329b3e);
for(_0xa21848=0x0;
(_0x1adbef=_0x362ae7[_0xa21848++])&&!_0x18969d['isPropagationStopped']();
){
_0x18969d['currentTarget']=_0x1adbef['elem'];
for(_0x329b3e=0x0;
(_0xebfc6d=_0x1adbef['handlers'][_0x329b3e++])&&!_0x18969d['isImmediatePropagationStopped']();
)_0x18969d['rnamespace']&&!_0x18969d['rnamespace']['test'](_0xebfc6d['namespace'])||(_0x18969d['handleObj']=_0xebfc6d,_0x18969d['data']=_0xebfc6d['data'],_0x5272a3=((_0x5df79e['event']['special'][_0xebfc6d['origType']]||{

})['handle']||_0xebfc6d['handler'])['apply'](_0x1adbef['elem'],_0x1ad929),void 0x0!==_0x5272a3&&!0x1===(_0x18969d['result']=_0x5272a3)&&(_0x18969d['preventDefault'](),_0x18969d['stopPropagation']()));

}return _0x76633f['postDispatch']&&_0x76633f['postDispatch']['call'](this,_0x18969d),_0x18969d['result'];

}
},'handlers':function(_0x54c1fa,_0xfad63c){
var _0x26a1a1,_0x55aeff,_0xc49c30,_0x43167d,_0x49201c,_0x3628ce=[],_0x31c732=_0xfad63c['delegateCount'],_0x58f9c8=_0x54c1fa['target'];
if(_0x31c732&&_0x58f9c8['nodeType']&&!('click'===_0x54c1fa['type']&&0x1<=_0x54c1fa['button']))for(;
_0x58f9c8!==this;
_0x58f9c8=_0x58f9c8['parentNode']||this)if(0x1===_0x58f9c8['nodeType']&&('click'!==_0x54c1fa['type']||!0x0!==_0x58f9c8['disabled'])){
_0x43167d=[];
_0x49201c={

};
for(_0x26a1a1=0x0;
_0x26a1a1<_0x31c732;
_0x26a1a1++)_0x55aeff=_0xfad63c[_0x26a1a1],_0xc49c30=_0x55aeff['selector']+'\x20',void 0x0===_0x49201c[_0xc49c30]&&(_0x49201c[_0xc49c30]=_0x55aeff['needsContext']?-0x1<_0x5df79e(_0xc49c30,this)['index'](_0x58f9c8):_0x5df79e['find'](_0xc49c30,this,null,[_0x58f9c8])['length']),_0x49201c[_0xc49c30]&&_0x43167d['push'](_0x55aeff);
_0x43167d['length']&&_0x3628ce['push']({
'elem':_0x58f9c8,'handlers':_0x43167d
});

}return _0x58f9c8=this,_0x31c732<_0xfad63c['length']&&_0x3628ce['push']({
'elem':_0x58f9c8,'handlers':_0xfad63c['slice'](_0x31c732)
}),_0x3628ce;

},'addProp':function(_0x44447a,_0x18e3e5){
Object['defineProperty'](_0x5df79e['Event']['prototype'],_0x44447a,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x5df79e['isFunction'](_0x18e3e5)?function(){
if(this['originalEvent'])return _0x18e3e5(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x44447a];

},'set':function(_0x121bf1){
Object['defineProperty'](this,_0x44447a,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x121bf1
});

}
});

},'fix':function(_0x29f26f){
return _0x29f26f[_0x5df79e['expando']]?_0x29f26f:new _0x5df79e['Event'](_0x29f26f);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x99262()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x99262()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x50d0b0(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x50ae82){
return _0x50d0b0(_0x50ae82['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x429254){
void 0x0!==_0x429254['result']&&_0x429254['originalEvent']&&(_0x429254['originalEvent']['returnValue']=_0x429254['result']);

}
}
}
};
_0x5df79e['removeEvent']=function(_0x5cae64,_0x1eb578,_0x29af91){
_0x5cae64['removeEventListener']&&_0x5cae64['removeEventListener'](_0x1eb578,_0x29af91);

};
_0x5df79e['Event']=function(_0x22a2d7,_0x255752){
return this instanceof _0x5df79e['Event']?(_0x22a2d7&&_0x22a2d7['type']?(this['originalEvent']=_0x22a2d7,this['type']=_0x22a2d7['type'],this['isDefaultPrevented']=_0x22a2d7['defaultPrevented']||void 0x0===_0x22a2d7['defaultPrevented']&&!0x1===_0x22a2d7['returnValue']?_0x503d40:_0x203b77,this['target']=_0x22a2d7['target']&&0x3===_0x22a2d7['target']['nodeType']?_0x22a2d7['target']['parentNode']:_0x22a2d7['target'],this['currentTarget']=_0x22a2d7['currentTarget'],this['relatedTarget']=_0x22a2d7['relatedTarget']):this['type']=_0x22a2d7,_0x255752&&_0x5df79e['extend'](this,_0x255752),this['timeStamp']=_0x22a2d7&&_0x22a2d7['timeStamp']||_0x5df79e['now'](),void(this[_0x5df79e['expando']]=!0x0)):new _0x5df79e['Event'](_0x22a2d7,_0x255752);

};
_0x5df79e['Event']['prototype']={
'constructor':_0x5df79e['Event'],'isDefaultPrevented':_0x203b77,'isPropagationStopped':_0x203b77,'isImmediatePropagationStopped':_0x203b77,'isSimulated':!0x1,'preventDefault':function(){
var _0x5cee89=this['originalEvent'];
this['isDefaultPrevented']=_0x503d40;
_0x5cee89&&!this['isSimulated']&&_0x5cee89['preventDefault']();

},'stopPropagation':function(){
var _0x3911a4=this['originalEvent'];
this['isPropagationStopped']=_0x503d40;
_0x3911a4&&!this['isSimulated']&&_0x3911a4['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x29a87e=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x503d40;
_0x29a87e&&!this['isSimulated']&&_0x29a87e['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x5df79e['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x493963){
var _0x3b3292=_0x493963['button'];
return null==_0x493963['which']&&_0xe0c352['test'](_0x493963['type'])?null!=_0x493963['charCode']?_0x493963['charCode']:_0x493963['keyCode']:!_0x493963['which']&&void 0x0!==_0x3b3292&&_0x6c6ffc['test'](_0x493963['type'])?0x1&_0x3b3292?0x1:0x2&_0x3b3292?0x3:0x4&_0x3b3292?0x2:0x0:_0x493963['which'];

}
},_0x5df79e['event']['addProp']);
_0x5df79e['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x3c2bb1,_0x1c01db){
_0x5df79e['event']['special'][_0x3c2bb1]={
'delegateType':_0x1c01db,'bindType':_0x1c01db,'handle':function(_0x4e877c){
var _0x48192e,_0x59e380=_0x4e877c['relatedTarget'],_0x3a5cbe=_0x4e877c['handleObj'];
return _0x59e380&&(_0x59e380===this||_0x5df79e['contains'](this,_0x59e380))||(_0x4e877c['type']=_0x3a5cbe['origType'],_0x48192e=_0x3a5cbe['handler']['apply'](this,arguments),_0x4e877c['type']=_0x1c01db),_0x48192e;

}
};

});
_0x5df79e['fn']['extend']({
'on':function(_0x66208c,_0x58f019,_0x2379eb,_0x1456d8){
return _0x3cea81(this,_0x66208c,_0x58f019,_0x2379eb,_0x1456d8);

},'one':function(_0x46fbb5,_0x17e665,_0x4038c7,_0x41086e){
return _0x3cea81(this,_0x46fbb5,_0x17e665,_0x4038c7,_0x41086e,0x1);

},'off':function(_0xb1f9b2,_0x791c6e,_0x1e438c){
var _0x56cd39,_0x2cdedd;
if(_0xb1f9b2&&_0xb1f9b2['preventDefault']&&_0xb1f9b2['handleObj'])return _0x56cd39=_0xb1f9b2['handleObj'],_0x5df79e(_0xb1f9b2['delegateTarget'])['off'](_0x56cd39['namespace']?_0x56cd39['origType']+'.'+_0x56cd39['namespace']:_0x56cd39['origType'],_0x56cd39['selector'],_0x56cd39['handler']),this;
if('object'==typeof _0xb1f9b2){
for(_0x2cdedd in _0xb1f9b2)this['off'](_0x2cdedd,_0x791c6e,_0xb1f9b2[_0x2cdedd]);
return this;

}return!0x1!==_0x791c6e&&'function'!=typeof _0x791c6e||(_0x1e438c=_0x791c6e,_0x791c6e=void 0x0),!0x1===_0x1e438c&&(_0x1e438c=_0x203b77),this['each'](function(){
_0x5df79e['event']['remove'](this,_0xb1f9b2,_0x1e438c,_0x791c6e);

});

}
});
var _0x8957f5=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x3bab27=/<script|<style|<link/i,_0x2b4b48=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x1297c5=/^true\/(.*)/,_0x40217b=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x5df79e['extend']({
'htmlPrefilter':function(_0x19dae9){
return _0x19dae9['replace'](_0x8957f5,'<$1></$2>');

},'clone':function(_0x46ba44,_0x448124,_0x349af2){
var _0x24cfa0,_0x5eb4d9,_0x477db7,_0x338282,_0x24b605=_0x46ba44['cloneNode'](!0x0),_0xba59af=_0x5df79e['contains'](_0x46ba44['ownerDocument'],_0x46ba44);
if(!_0x2e7c07['noCloneChecked']&&!(0x1!==_0x46ba44['nodeType']&&0xb!==_0x46ba44['nodeType']||_0x5df79e['isXMLDoc'](_0x46ba44))){
_0x338282=_0x2a4473(_0x24b605);
_0x477db7=_0x2a4473(_0x46ba44);
_0x24cfa0=0x0;
for(_0x5eb4d9=_0x477db7['length'];
_0x24cfa0<_0x5eb4d9;
_0x24cfa0++){
var _0x40c00d=_0x477db7[_0x24cfa0],_0x191297=_0x338282[_0x24cfa0],_0x407f55=_0x191297['nodeName']['toLowerCase']();
'input'===_0x407f55&&_0x18662d['test'](_0x40c00d['type'])?_0x191297['checked']=_0x40c00d['checked']:'input'!==_0x407f55&&'textarea'!==_0x407f55||(_0x191297['defaultValue']=_0x40c00d['defaultValue']);

}
}if(_0x448124)if(_0x349af2){
_0x477db7=_0x477db7||_0x2a4473(_0x46ba44);
_0x338282=_0x338282||_0x2a4473(_0x24b605);
_0x24cfa0=0x0;
for(_0x5eb4d9=_0x477db7['length'];
_0x24cfa0<_0x5eb4d9;
_0x24cfa0++)_0x47c555(_0x477db7[_0x24cfa0],_0x338282[_0x24cfa0]);

}else _0x47c555(_0x46ba44,_0x24b605);
return _0x338282=_0x2a4473(_0x24b605,'script'),0x0<_0x338282['length']&&_0x52c6f5(_0x338282,!_0xba59af&&_0x2a4473(_0x46ba44,'script')),_0x24b605;

},'cleanData':function(_0x44b287){
for(var _0x30cd61,_0x4182b0,_0x43d699,_0xa3bb72=_0x5df79e['event']['special'],_0x8126cd=0x0;
void 0x0!==(_0x4182b0=_0x44b287[_0x8126cd]);
_0x8126cd++)if(_0x209c51(_0x4182b0)){
if(_0x30cd61=_0x4182b0[_0x479a35['expando']]){
if(_0x30cd61['events'])for(_0x43d699 in _0x30cd61['events'])_0xa3bb72[_0x43d699]?_0x5df79e['event']['remove'](_0x4182b0,_0x43d699):_0x5df79e['removeEvent'](_0x4182b0,_0x43d699,_0x30cd61['handle']);
_0x4182b0[_0x479a35['expando']]=void 0x0;

}_0x4182b0[_0x43b2b3['expando']]&&(_0x4182b0[_0x43b2b3['expando']]=void 0x0);

}
}
});
_0x5df79e['fn']['extend']({
'detach':function(_0x152b6e){
return _0x2f9ca4(this,_0x152b6e,!0x0);

},'remove':function(_0x10f70a){
return _0x2f9ca4(this,_0x10f70a);

},'text':function(_0x42ded9){
return _0x4766d5(this,function(_0x5956a9){
return void 0x0===_0x5956a9?_0x5df79e['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x5956a9);

});

},null,_0x42ded9,arguments['length']);

},'append':function(){
return _0x115930(this,arguments,function(_0x128db2){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x347a96(this,_0x128db2)['appendChild'](_0x128db2);

});

},'prepend':function(){
return _0x115930(this,arguments,function(_0x1d1f82){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x565443=_0x347a96(this,_0x1d1f82);
_0x565443['insertBefore'](_0x1d1f82,_0x565443['firstChild']);

}
});

},'before':function(){
return _0x115930(this,arguments,function(_0x7d2b6f){
this['parentNode']&&this['parentNode']['insertBefore'](_0x7d2b6f,this);

});

},'after':function(){
return _0x115930(this,arguments,function(_0x2bd8d9){
this['parentNode']&&this['parentNode']['insertBefore'](_0x2bd8d9,this['nextSibling']);

});

},'empty':function(){
for(var _0x3415a4,_0x45ff14=0x0;
null!=(_0x3415a4=this[_0x45ff14]);
_0x45ff14++)0x1===_0x3415a4['nodeType']&&(_0x5df79e['cleanData'](_0x2a4473(_0x3415a4,!0x1)),_0x3415a4['textContent']='');
return this;

},'clone':function(_0x1bce95,_0x2b6357){
return _0x1bce95=null!=_0x1bce95&&_0x1bce95,_0x2b6357=null==_0x2b6357?_0x1bce95:_0x2b6357,this['map'](function(){
return _0x5df79e['clone'](this,_0x1bce95,_0x2b6357);

});

},'html':function(_0x4505ba){
return _0x4766d5(this,function(_0x312065){
var _0x22514c=this[0x0]||{

},_0x214c33=0x0,_0x5c0470=this['length'];
if(void 0x0===_0x312065&&0x1===_0x22514c['nodeType'])return _0x22514c['innerHTML'];
if('string'==typeof _0x312065&&!_0x3bab27['test'](_0x312065)&&!_0x4f3e35[(_0x8400f7['exec'](_0x312065)||['',''])[0x1]['toLowerCase']()]){
_0x312065=_0x5df79e['htmlPrefilter'](_0x312065);
try{
for(;
_0x214c33<_0x5c0470;
_0x214c33++)_0x22514c=this[_0x214c33]||{

},0x1===_0x22514c['nodeType']&&(_0x5df79e['cleanData'](_0x2a4473(_0x22514c,!0x1)),_0x22514c['innerHTML']=_0x312065);
_0x22514c=0x0;

}catch(_0x2feffa){

}
}_0x22514c&&this['empty']()['append'](_0x312065);

},null,_0x4505ba,arguments['length']);

},'replaceWith':function(){
var _0x468dde=[];
return _0x115930(this,arguments,function(_0x43a1ff){
var _0x11c59e=this['parentNode'];
0x0>_0x5df79e['inArray'](this,_0x468dde)&&(_0x5df79e['cleanData'](_0x2a4473(this)),_0x11c59e&&_0x11c59e['replaceChild'](_0x43a1ff,this));

},_0x468dde);

}
});
_0x5df79e['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x5b131d,_0x9a704){
_0x5df79e['fn'][_0x5b131d]=function(_0x12f3c2){
for(var _0x2ff9eb=[],_0x56cd15=_0x5df79e(_0x12f3c2),_0x5ac18a=_0x56cd15['length']-0x1,_0x274e5d=0x0;
_0x274e5d<=_0x5ac18a;
_0x274e5d++)_0x12f3c2=_0x274e5d===_0x5ac18a?this:this['clone'](!0x0),_0x5df79e(_0x56cd15[_0x274e5d])[_0x9a704](_0x12f3c2),_0x2d2a4a['apply'](_0x2ff9eb,_0x12f3c2['get']());
return this['pushStack'](_0x2ff9eb);

};

});
var _0x201fb3=/^margin/,_0x1a0a29=RegExp('^('+_0x376a87+')(?!px)[a-z%]+$','i'),_0xb11c94=function(_0x40a905){
var _0xf5dc5f=_0x40a905['ownerDocument']['defaultView'];
return _0xf5dc5f&&_0xf5dc5f['opener']||(_0xf5dc5f=_0x437c41),_0xf5dc5f['getComputedStyle'](_0x40a905);

},_0xb0e52f=function(){
if(_0x100f5d){
_0x100f5d['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x100f5d['innerHTML']='';
_0x764283['appendChild'](_0xfc37ca);
var _0x3ab0ed=_0x437c41['getComputedStyle'](_0x100f5d);
_0x2257e5='1%'!==_0x3ab0ed['top'];
_0x4a4fce='2px'===_0x3ab0ed['marginLeft'];
_0x424871='4px'===_0x3ab0ed['width'];
_0x100f5d['style']['marginRight']='50%';
_0xb0b149='4px'===_0x3ab0ed['marginRight'];
_0x764283['removeChild'](_0xfc37ca);
_0x100f5d=null;

}
},_0x2257e5,_0x424871,_0xb0b149,_0x4a4fce,_0xfc37ca=_0x4e8489['createElement']('div'),_0x100f5d=_0x4e8489['createElement']('div');
_0x100f5d['style']&&(_0x100f5d['style']['backgroundClip']='content-box',_0x100f5d['cloneNode'](!0x0)['style']['backgroundClip']='',_0x2e7c07['clearCloneStyle']='content-box'===_0x100f5d['style']['backgroundClip'],_0xfc37ca['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0xfc37ca['appendChild'](_0x100f5d),_0x5df79e['extend'](_0x2e7c07,{
'pixelPosition':function(){
return _0xb0e52f(),_0x2257e5;

},'boxSizingReliable':function(){
return _0xb0e52f(),_0x424871;

},'pixelMarginRight':function(){
return _0xb0e52f(),_0xb0b149;

},'reliableMarginLeft':function(){
return _0xb0e52f(),_0x4a4fce;

}
}));
!0x0;
var _0x501269=/^(none|table(?!-c[ea]).+)/,_0x57bef2=/^--/,_0x4d1a02={
'position':'absolute','visibility':'hidden','display':'block'
},_0x48493f={
'letterSpacing':'0','fontWeight':'400'
},_0x4c3841=['Webkit','Moz','ms'],_0xdb2a57=_0x4e8489['createElement']('div')['style'];
_0x5df79e['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x1d468d,_0x2221e6){
if(_0x2221e6){
var _0x559280=_0x5351f9(_0x1d468d,'opacity');
return''===_0x559280?'1':_0x559280;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x1b3f3b,_0xc8359c,_0x427aa2,_0x52feec){
if(_0x1b3f3b&&0x3!==_0x1b3f3b['nodeType']&&0x8!==_0x1b3f3b['nodeType']&&_0x1b3f3b['style']){
var _0x1be9a5,_0x1fc16e,_0x1069a1,_0x5ecffd=_0x5df79e['camelCase'](_0xc8359c),_0x4a0fc6=_0x57bef2['test'](_0xc8359c),_0x4816f6=_0x1b3f3b['style'];
return _0x4a0fc6||(_0xc8359c=_0x256fee(_0x5ecffd)),_0x1069a1=_0x5df79e['cssHooks'][_0xc8359c]||_0x5df79e['cssHooks'][_0x5ecffd],void 0x0===_0x427aa2?_0x1069a1&&'get'in _0x1069a1&&void 0x0!==(_0x1be9a5=_0x1069a1['get'](_0x1b3f3b,!0x1,_0x52feec))?_0x1be9a5:_0x4816f6[_0xc8359c]:(_0x1fc16e=typeof _0x427aa2,'string'===_0x1fc16e&&(_0x1be9a5=_0x1c9b9b['exec'](_0x427aa2))&&_0x1be9a5[0x1]&&(_0x427aa2=_0x57f29a(_0x1b3f3b,_0xc8359c,_0x1be9a5),_0x1fc16e='number'),null!=_0x427aa2&&_0x427aa2===_0x427aa2&&('number'===_0x1fc16e&&(_0x427aa2+=_0x1be9a5&&_0x1be9a5[0x3]||(_0x5df79e['cssNumber'][_0x5ecffd]?'':'px')),_0x2e7c07['clearCloneStyle']||''!==_0x427aa2||0x0!==_0xc8359c['indexOf']('background')||(_0x4816f6[_0xc8359c]='inherit'),_0x1069a1&&'set'in _0x1069a1&&void 0x0===(_0x427aa2=_0x1069a1['set'](_0x1b3f3b,_0x427aa2,_0x52feec))||(_0x4a0fc6?_0x4816f6['setProperty'](_0xc8359c,_0x427aa2):_0x4816f6[_0xc8359c]=_0x427aa2)),void 0x0);

}
},'css':function(_0x194266,_0x2fa005,_0x523292,_0x559514){
var _0x23c487,_0x41886b,_0x3c2865,_0x2b74c5=_0x5df79e['camelCase'](_0x2fa005);
return _0x57bef2['test'](_0x2fa005)||(_0x2fa005=_0x256fee(_0x2b74c5)),_0x3c2865=_0x5df79e['cssHooks'][_0x2fa005]||_0x5df79e['cssHooks'][_0x2b74c5],_0x3c2865&&'get'in _0x3c2865&&(_0x23c487=_0x3c2865['get'](_0x194266,!0x0,_0x523292)),void 0x0===_0x23c487&&(_0x23c487=_0x5351f9(_0x194266,_0x2fa005,_0x559514)),'normal'===_0x23c487&&_0x2fa005 in _0x48493f&&(_0x23c487=_0x48493f[_0x2fa005]),''===_0x523292||_0x523292?(_0x41886b=parseFloat(_0x23c487),!0x0===_0x523292||isFinite(_0x41886b)?_0x41886b||0x0:_0x23c487):_0x23c487;

}
});
_0x5df79e['each'](['height','width'],function(_0x4d0475,_0x55bff1){
_0x5df79e['cssHooks'][_0x55bff1]={
'get':function(_0x1c060f,_0x587f9d,_0x4e09fd){
if(_0x587f9d)return!_0x501269['test'](_0x5df79e['css'](_0x1c060f,'display'))||_0x1c060f['getClientRects']()['length']&&_0x1c060f['getBoundingClientRect']()['width']?_0x2d0e06(_0x1c060f,_0x55bff1,_0x4e09fd):_0x33d198(_0x1c060f,_0x4d1a02,function(){
return _0x2d0e06(_0x1c060f,_0x55bff1,_0x4e09fd);

});

},'set':function(_0x709f2f,_0x1e7c1e,_0x4b9977){
var _0xa88c54,_0x2f1e87=_0x4b9977&&_0xb11c94(_0x709f2f);
_0x4b9977=_0x4b9977&&_0x5cd2cc(_0x709f2f,_0x55bff1,_0x4b9977,'border-box'===_0x5df79e['css'](_0x709f2f,'boxSizing',!0x1,_0x2f1e87),_0x2f1e87);
return _0x4b9977&&(_0xa88c54=_0x1c9b9b['exec'](_0x1e7c1e))&&'px'!==(_0xa88c54[0x3]||'px')&&(_0x709f2f['style'][_0x55bff1]=_0x1e7c1e,_0x1e7c1e=_0x5df79e['css'](_0x709f2f,_0x55bff1)),_0x4588ed(_0x709f2f,_0x1e7c1e,_0x4b9977);

}
};

});
_0x5df79e['cssHooks']['marginLeft']=_0x5397bf(_0x2e7c07['reliableMarginLeft'],function(_0x1f671d,_0xaa2f94){
if(_0xaa2f94)return(parseFloat(_0x5351f9(_0x1f671d,'marginLeft'))||_0x1f671d['getBoundingClientRect']()['left']-_0x33d198(_0x1f671d,{
'marginLeft':0x0
},function(){
return _0x1f671d['getBoundingClientRect']()['left'];

}))+'px';

});
_0x5df79e['each']({
'margin':'','padding':'','border':'Width'
},function(_0x10e8e2,_0x43258f){
_0x5df79e['cssHooks'][_0x10e8e2+_0x43258f]={
'expand':function(_0x4d5fc3){
var _0x6d69ee=0x0,_0x59e725={

};
for(_0x4d5fc3='string'==typeof _0x4d5fc3?_0x4d5fc3['split']('\x20'):[_0x4d5fc3];
0x4>_0x6d69ee;
_0x6d69ee++)_0x59e725[_0x10e8e2+_0x34e2a4[_0x6d69ee]+_0x43258f]=_0x4d5fc3[_0x6d69ee]||_0x4d5fc3[_0x6d69ee-0x2]||_0x4d5fc3[0x0];
return _0x59e725;

}
};
_0x201fb3['test'](_0x10e8e2)||(_0x5df79e['cssHooks'][_0x10e8e2+_0x43258f]['set']=_0x4588ed);

});
_0x5df79e['fn']['extend']({
'css':function(_0x427627,_0x319883){
return _0x4766d5(this,function(_0x33637e,_0x4a3a5a,_0x565d72){
var _0x48709f,_0x5b929d={

},_0x4a6ef8=0x0;
if(Array['isArray'](_0x4a3a5a)){
_0x565d72=_0xb11c94(_0x33637e);
for(_0x48709f=_0x4a3a5a['length'];
_0x4a6ef8<_0x48709f;
_0x4a6ef8++)_0x5b929d[_0x4a3a5a[_0x4a6ef8]]=_0x5df79e['css'](_0x33637e,_0x4a3a5a[_0x4a6ef8],!0x1,_0x565d72);
return _0x5b929d;

}return void 0x0!==_0x565d72?_0x5df79e['style'](_0x33637e,_0x4a3a5a,_0x565d72):_0x5df79e['css'](_0x33637e,_0x4a3a5a);

},_0x427627,_0x319883,0x1<arguments['length']);

}
});
_0x5df79e['Tween']=_0x1e87a2;
_0x1e87a2['prototype']={
'constructor':_0x1e87a2,'init':function(_0x263190,_0x546f27,_0xb9a8fe,_0x2672e1,_0x8aff31,_0x556839){
this['elem']=_0x263190;
this['prop']=_0xb9a8fe;
this['easing']=_0x8aff31||_0x5df79e['easing']['_default'];
this['options']=_0x546f27;
this['start']=this['now']=this['cur']();
this['end']=_0x2672e1;
this['unit']=_0x556839||(_0x5df79e['cssNumber'][_0xb9a8fe]?'':'px');

},'cur':function(){
var _0x431e66=_0x1e87a2['propHooks'][this['prop']];
return _0x431e66&&_0x431e66['get']?_0x431e66['get'](this):_0x1e87a2['propHooks']['_default']['get'](this);

},'run':function(_0x2afab3){
var _0x7e6b39,_0x1a0d44=_0x1e87a2['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x7e6b39=_0x5df79e['easing'][this['easing']](_0x2afab3,this['options']['duration']*_0x2afab3,0x0,0x1,this['options']['duration']):this['pos']=_0x7e6b39=_0x2afab3,this['now']=(this['end']-this['start'])*_0x7e6b39+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x1a0d44&&_0x1a0d44['set']?_0x1a0d44['set'](this):_0x1e87a2['propHooks']['_default']['set'](this),this;

}
};
_0x1e87a2['prototype']['init']['prototype']=_0x1e87a2['prototype'];
_0x1e87a2['propHooks']={
'_default':{
'get':function(_0x3366c5){
var _0x2ffaca;
return 0x1!==_0x3366c5['elem']['nodeType']||null!=_0x3366c5['elem'][_0x3366c5['prop']]&&null==_0x3366c5['elem']['style'][_0x3366c5['prop']]?_0x3366c5['elem'][_0x3366c5['prop']]:(_0x2ffaca=_0x5df79e['css'](_0x3366c5['elem'],_0x3366c5['prop'],''),_0x2ffaca&&'auto'!==_0x2ffaca?_0x2ffaca:0x0);

},'set':function(_0x50350f){
_0x5df79e['fx']['step'][_0x50350f['prop']]?_0x5df79e['fx']['step'][_0x50350f['prop']](_0x50350f):0x1!==_0x50350f['elem']['nodeType']||null==_0x50350f['elem']['style'][_0x5df79e['cssProps'][_0x50350f['prop']]]&&!_0x5df79e['cssHooks'][_0x50350f['prop']]?_0x50350f['elem'][_0x50350f['prop']]=_0x50350f['now']:_0x5df79e['style'](_0x50350f['elem'],_0x50350f['prop'],_0x50350f['now']+_0x50350f['unit']);

}
}
};
_0x1e87a2['propHooks']['scrollTop']=_0x1e87a2['propHooks']['scrollLeft']={
'set':function(_0x13923f){
_0x13923f['elem']['nodeType']&&_0x13923f['elem']['parentNode']&&(_0x13923f['elem'][_0x13923f['prop']]=_0x13923f['now']);

}
};
_0x5df79e['easing']={
'linear':function(_0x8de776){
return _0x8de776;

},'swing':function(_0x1dbf36){
return 0.5-Math['cos'](_0x1dbf36*Math['PI'])/0x2;

},'_default':'swing'
};
_0x5df79e['fx']=_0x1e87a2['prototype']['init'];
_0x5df79e['fx']['step']={

};
var _0x5f0c2c,_0x4ae243,_0x50be4f=/^(?:toggle|show|hide)$/,_0x3979fe=/queueHooks$/;
_0x5df79e['Animation']=_0x5df79e['extend'](_0x543ed7,{
'tweeners':{
'*':[function(_0x7cbb1e,_0xe84e8e){
var _0x52c41a=this['createTween'](_0x7cbb1e,_0xe84e8e);
return _0x57f29a(_0x52c41a['elem'],_0x7cbb1e,_0x1c9b9b['exec'](_0xe84e8e),_0x52c41a),_0x52c41a;

}]
},'tweener':function(_0x42702a,_0x4c9f05){
_0x5df79e['isFunction'](_0x42702a)?(_0x4c9f05=_0x42702a,_0x42702a=['*']):_0x42702a=_0x42702a['match'](_0x56e56f);
for(var _0xe18396,_0x4a4e6d=0x0,_0x3b9f40=_0x42702a['length'];
_0x4a4e6d<_0x3b9f40;
_0x4a4e6d++)_0xe18396=_0x42702a[_0x4a4e6d],_0x543ed7['tweeners'][_0xe18396]=_0x543ed7['tweeners'][_0xe18396]||[],_0x543ed7['tweeners'][_0xe18396]['unshift'](_0x4c9f05);

},'prefilters':[function(_0x73538c,_0x4e1277,_0x142541){
var _0x561426,_0x18e8f7,_0x16cb12,_0x337b48,_0x6daefe,_0x107b21,_0x1ddce8,_0x44b0a3,_0x520951='width'in _0x4e1277||'height'in _0x4e1277,_0x3b8a5a=this,_0x21f2d1={

},_0xe19149=_0x73538c['style'],_0x549054=_0x73538c['nodeType']&&_0x4bc1e0(_0x73538c),_0x585f1=_0x479a35['get'](_0x73538c,'fxshow');
_0x142541['queue']||(_0x337b48=_0x5df79e['_queueHooks'](_0x73538c,'fx'),null==_0x337b48['unqueued']&&(_0x337b48['unqueued']=0x0,_0x6daefe=_0x337b48['empty']['fire'],_0x337b48['empty']['fire']=function(){
_0x337b48['unqueued']||_0x6daefe();

}),_0x337b48['unqueued']++,_0x3b8a5a['always'](function(){
_0x3b8a5a['always'](function(){
_0x337b48['unqueued']--;
_0x5df79e['queue'](_0x73538c,'fx')['length']||_0x337b48['empty']['fire']();

});

}));
for(_0x561426 in _0x4e1277)if(_0x18e8f7=_0x4e1277[_0x561426],_0x50be4f['test'](_0x18e8f7)){
if(delete _0x4e1277[_0x561426],_0x16cb12=_0x16cb12||'toggle'===_0x18e8f7,_0x18e8f7===(_0x549054?'hide':'show')){
if('show'!==_0x18e8f7||!_0x585f1||void 0x0===_0x585f1[_0x561426])continue;
_0x549054=!0x0;

}_0x21f2d1[_0x561426]=_0x585f1&&_0x585f1[_0x561426]||_0x5df79e['style'](_0x73538c,_0x561426);

}if(_0x107b21=!_0x5df79e['isEmptyObject'](_0x4e1277),_0x107b21||!_0x5df79e['isEmptyObject'](_0x21f2d1))for(_0x561426 in(_0x520951&&0x1===_0x73538c['nodeType']&&(_0x142541['overflow']=[_0xe19149['overflow'],_0xe19149['overflowX'],_0xe19149['overflowY']],_0x1ddce8=_0x585f1&&_0x585f1['display'],null==_0x1ddce8&&(_0x1ddce8=_0x479a35['get'](_0x73538c,'display')),_0x44b0a3=_0x5df79e['css'](_0x73538c,'display'),'none'===_0x44b0a3&&(_0x1ddce8?_0x44b0a3=_0x1ddce8:(_0x1e1ac9([_0x73538c],!0x0),_0x1ddce8=_0x73538c['style']['display']||_0x1ddce8,_0x44b0a3=_0x5df79e['css'](_0x73538c,'display'),_0x1e1ac9([_0x73538c]))),('inline'===_0x44b0a3||'inline-block'===_0x44b0a3&&null!=_0x1ddce8)&&'none'===_0x5df79e['css'](_0x73538c,'float')&&(_0x107b21||(_0x3b8a5a['done'](function(){
_0xe19149['display']=_0x1ddce8;

}),null==_0x1ddce8&&(_0x44b0a3=_0xe19149['display'],_0x1ddce8='none'===_0x44b0a3?'':_0x44b0a3)),_0xe19149['display']='inline-block')),_0x142541['overflow']&&(_0xe19149['overflow']='hidden',_0x3b8a5a['always'](function(){
_0xe19149['overflow']=_0x142541['overflow'][0x0];
_0xe19149['overflowX']=_0x142541['overflow'][0x1];
_0xe19149['overflowY']=_0x142541['overflow'][0x2];

})),_0x107b21=!0x1,_0x21f2d1))_0x107b21||(_0x585f1?'hidden'in _0x585f1&&(_0x549054=_0x585f1['hidden']):_0x585f1=_0x479a35['access'](_0x73538c,'fxshow',{
'display':_0x1ddce8
}),_0x16cb12&&(_0x585f1['hidden']=!_0x549054),_0x549054&&_0x1e1ac9([_0x73538c],!0x0),_0x3b8a5a['done'](function(){
_0x549054||_0x1e1ac9([_0x73538c]);
_0x479a35['remove'](_0x73538c,'fxshow');
for(_0x561426 in _0x21f2d1)_0x5df79e['style'](_0x73538c,_0x561426,_0x21f2d1[_0x561426]);

})),_0x107b21=_0x2df1b4(_0x549054?_0x585f1[_0x561426]:0x0,_0x561426,_0x3b8a5a),_0x561426 in _0x585f1||(_0x585f1[_0x561426]=_0x107b21['start'],_0x549054&&(_0x107b21['end']=_0x107b21['start'],_0x107b21['start']=0x0));

}],'prefilter':function(_0x121a2a,_0x15bb5c){
_0x15bb5c?_0x543ed7['prefilters']['unshift'](_0x121a2a):_0x543ed7['prefilters']['push'](_0x121a2a);

}
});
_0x5df79e['speed']=function(_0x4818d5,_0x3b9825,_0x38dd6c){
var _0x3745b1=_0x4818d5&&'object'==typeof _0x4818d5?_0x5df79e['extend']({

},_0x4818d5):{
'complete':_0x38dd6c||!_0x38dd6c&&_0x3b9825||_0x5df79e['isFunction'](_0x4818d5)&&_0x4818d5,'duration':_0x4818d5,'easing':_0x38dd6c&&_0x3b9825||_0x3b9825&&!_0x5df79e['isFunction'](_0x3b9825)&&_0x3b9825
};
return _0x5df79e['fx']['off']?_0x3745b1['duration']=0x0:'number'!=typeof _0x3745b1['duration']&&(_0x3745b1['duration']in _0x5df79e['fx']['speeds']?_0x3745b1['duration']=_0x5df79e['fx']['speeds'][_0x3745b1['duration']]:_0x3745b1['duration']=_0x5df79e['fx']['speeds']['_default']),null!=_0x3745b1['queue']&&!0x0!==_0x3745b1['queue']||(_0x3745b1['queue']='fx'),_0x3745b1['old']=_0x3745b1['complete'],_0x3745b1['complete']=function(){
_0x5df79e['isFunction'](_0x3745b1['old'])&&_0x3745b1['old']['call'](this);
_0x3745b1['queue']&&_0x5df79e['dequeue'](this,_0x3745b1['queue']);

},_0x3745b1;

};
_0x5df79e['fn']['extend']({
'fadeTo':function(_0x2ba41c,_0x24c076,_0x1b96d9,_0x4690e2){
return this['filter'](_0x4bc1e0)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x24c076
},_0x2ba41c,_0x1b96d9,_0x4690e2);

},'animate':function(_0x3c1c22,_0x4d8c5e,_0x406c1b,_0x41d045){
var _0x49eb4f=_0x5df79e['isEmptyObject'](_0x3c1c22),_0x2f3488=_0x5df79e['speed'](_0x4d8c5e,_0x406c1b,_0x41d045);
_0x4d8c5e=function(){
var _0x506988=_0x543ed7(this,_0x5df79e['extend']({

},_0x3c1c22),_0x2f3488);
(_0x49eb4f||_0x479a35['get'](this,'finish'))&&_0x506988['stop'](!0x0);

};
return _0x4d8c5e['finish']=_0x4d8c5e,_0x49eb4f||!0x1===_0x2f3488['queue']?this['each'](_0x4d8c5e):this['queue'](_0x2f3488['queue'],_0x4d8c5e);

},'stop':function(_0x2d7829,_0x5efc60,_0x465e87){
var _0x496bb8=function(_0x25a7ac){
var _0x31e259=_0x25a7ac['stop'];
delete _0x25a7ac['stop'];
_0x31e259(_0x465e87);

};
return'string'!=typeof _0x2d7829&&(_0x465e87=_0x5efc60,_0x5efc60=_0x2d7829,_0x2d7829=void 0x0),_0x5efc60&&!0x1!==_0x2d7829&&this['queue'](_0x2d7829||'fx',[]),this['each'](function(){
var _0x3887e7=!0x0,_0x495f6f=null!=_0x2d7829&&_0x2d7829+'queueHooks',_0x3ae01e=_0x5df79e['timers'],_0x37a6d8=_0x479a35['get'](this);
if(_0x495f6f)_0x37a6d8[_0x495f6f]&&_0x37a6d8[_0x495f6f]['stop']&&_0x496bb8(_0x37a6d8[_0x495f6f]);
else for(_0x495f6f in _0x37a6d8)_0x37a6d8[_0x495f6f]&&_0x37a6d8[_0x495f6f]['stop']&&_0x3979fe['test'](_0x495f6f)&&_0x496bb8(_0x37a6d8[_0x495f6f]);
for(_0x495f6f=_0x3ae01e['length'];
_0x495f6f--;
)_0x3ae01e[_0x495f6f]['elem']!==this||null!=_0x2d7829&&_0x3ae01e[_0x495f6f]['queue']!==_0x2d7829||(_0x3ae01e[_0x495f6f]['anim']['stop'](_0x465e87),_0x3887e7=!0x1,_0x3ae01e['splice'](_0x495f6f,0x1));
!_0x3887e7&&_0x465e87||_0x5df79e['dequeue'](this,_0x2d7829);

});

},'finish':function(_0x48120a){
return!0x1!==_0x48120a&&(_0x48120a=_0x48120a||'fx'),this['each'](function(){
var _0x400bf1,_0x3eca16=_0x479a35['get'](this),_0x8714f=_0x3eca16[_0x48120a+'queue'];
_0x400bf1=_0x3eca16[_0x48120a+'queueHooks'];
var _0x2b984a=_0x5df79e['timers'],_0x44a41f=_0x8714f?_0x8714f['length']:0x0;
_0x3eca16['finish']=!0x0;
_0x5df79e['queue'](this,_0x48120a,[]);
_0x400bf1&&_0x400bf1['stop']&&_0x400bf1['stop']['call'](this,!0x0);
for(_0x400bf1=_0x2b984a['length'];
_0x400bf1--;
)_0x2b984a[_0x400bf1]['elem']===this&&_0x2b984a[_0x400bf1]['queue']===_0x48120a&&(_0x2b984a[_0x400bf1]['anim']['stop'](!0x0),_0x2b984a['splice'](_0x400bf1,0x1));
for(_0x400bf1=0x0;
_0x400bf1<_0x44a41f;
_0x400bf1++)_0x8714f[_0x400bf1]&&_0x8714f[_0x400bf1]['finish']&&_0x8714f[_0x400bf1]['finish']['call'](this);
delete _0x3eca16['finish'];

});

}
});
_0x5df79e['each'](['toggle','show','hide'],function(_0x48d873,_0x38ca35){
var _0x5de14c=_0x5df79e['fn'][_0x38ca35];
_0x5df79e['fn'][_0x38ca35]=function(_0x4e072d,_0x4866be,_0x5b499c){
return null==_0x4e072d||'boolean'==typeof _0x4e072d?_0x5de14c['apply'](this,arguments):this['animate'](_0x475e23(_0x38ca35,!0x0),_0x4e072d,_0x4866be,_0x5b499c);

};

});
_0x5df79e['each']({
'slideDown':_0x475e23('show'),'slideUp':_0x475e23('hide'),'slideToggle':_0x475e23('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x79f61f,_0x4ab295){
_0x5df79e['fn'][_0x79f61f]=function(_0x8eb90c,_0x1cb51d,_0x184d57){
return this['animate'](_0x4ab295,_0x8eb90c,_0x1cb51d,_0x184d57);

};

});
_0x5df79e['timers']=[];
_0x5df79e['fx']['tick']=function(){
var _0x2f767f,_0x44e7f1=0x0,_0x2e9407=_0x5df79e['timers'];
for(_0x5f0c2c=_0x5df79e['now']();
_0x44e7f1<_0x2e9407['length'];
_0x44e7f1++)_0x2f767f=_0x2e9407[_0x44e7f1],_0x2f767f()||_0x2e9407[_0x44e7f1]!==_0x2f767f||_0x2e9407['splice'](_0x44e7f1--,0x1);
_0x2e9407['length']||_0x5df79e['fx']['stop']();
_0x5f0c2c=void 0x0;

};
_0x5df79e['fx']['timer']=function(_0x367a0e){
_0x5df79e['timers']['push'](_0x367a0e);
_0x5df79e['fx']['start']();

};
_0x5df79e['fx']['interval']=0xd;
_0x5df79e['fx']['start']=function(){
_0x4ae243||(_0x4ae243=!0x0,_0x153327());

};
_0x5df79e['fx']['stop']=function(){
_0x4ae243=null;

};
_0x5df79e['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x5df79e['fn']['delay']=function(_0x4cd8d4,_0x50049f){
return _0x4cd8d4=_0x5df79e['fx']?_0x5df79e['fx']['speeds'][_0x4cd8d4]||_0x4cd8d4:_0x4cd8d4,_0x50049f=_0x50049f||'fx',this['queue'](_0x50049f,function(_0x20efa4,_0x2eee27){
var _0x976857=_0x437c41['setTimeout'](_0x20efa4,_0x4cd8d4);
_0x2eee27['stop']=function(){
_0x437c41['clearTimeout'](_0x976857);

};

});

};
var _0x2a30d8=_0x4e8489['createElement']('input'),_0x3c8e69=_0x4e8489['createElement']('select')['appendChild'](_0x4e8489['createElement']('option'));
_0x2a30d8['type']='checkbox';
_0x2e7c07['checkOn']=''!==_0x2a30d8['value'];
_0x2e7c07['optSelected']=_0x3c8e69['selected'];
_0x2a30d8=_0x4e8489['createElement']('input');
_0x2a30d8['value']='t';
_0x2a30d8['type']='radio';
_0x2e7c07['radioValue']='t'===_0x2a30d8['value'];
var _0x6fdb72,_0x2411ba=_0x5df79e['expr']['attrHandle'];
_0x5df79e['fn']['extend']({
'attr':function(_0x2c310f,_0x424d82){
return _0x4766d5(this,_0x5df79e['attr'],_0x2c310f,_0x424d82,0x1<arguments['length']);

},'removeAttr':function(_0x59a63a){
return this['each'](function(){
_0x5df79e['removeAttr'](this,_0x59a63a);

});

}
});
_0x5df79e['extend']({
'attr':function(_0x1c141c,_0xbf9ae7,_0x4e5845){
var _0x372a98,_0x570715,_0x6ed847=_0x1c141c['nodeType'];
if(0x3!==_0x6ed847&&0x8!==_0x6ed847&&0x2!==_0x6ed847)return'undefined'==typeof _0x1c141c['getAttribute']?_0x5df79e['prop'](_0x1c141c,_0xbf9ae7,_0x4e5845):(0x1===_0x6ed847&&_0x5df79e['isXMLDoc'](_0x1c141c)||(_0x570715=_0x5df79e['attrHooks'][_0xbf9ae7['toLowerCase']()]||(_0x5df79e['expr']['match']['bool']['test'](_0xbf9ae7)?_0x6fdb72:void 0x0)),void 0x0!==_0x4e5845?null===_0x4e5845?void _0x5df79e['removeAttr'](_0x1c141c,_0xbf9ae7):_0x570715&&'set'in _0x570715&&void 0x0!==(_0x372a98=_0x570715['set'](_0x1c141c,_0x4e5845,_0xbf9ae7))?_0x372a98:(_0x1c141c['setAttribute'](_0xbf9ae7,_0x4e5845+''),_0x4e5845):_0x570715&&'get'in _0x570715&&null!==(_0x372a98=_0x570715['get'](_0x1c141c,_0xbf9ae7))?_0x372a98:(_0x372a98=_0x5df79e['find']['attr'](_0x1c141c,_0xbf9ae7),null==_0x372a98?void 0x0:_0x372a98));

},'attrHooks':{
'type':{
'set':function(_0x3690d1,_0x4b4474){
if(!_0x2e7c07['radioValue']&&'radio'===_0x4b4474&&_0x50d0b0(_0x3690d1,'input')){
var _0x2dce5e=_0x3690d1['value'];
return _0x3690d1['setAttribute']('type',_0x4b4474),_0x2dce5e&&(_0x3690d1['value']=_0x2dce5e),_0x4b4474;

}
}
}
},'removeAttr':function(_0x40b833,_0x527faa){
var _0x4849cc,_0x2b5c63=0x0,_0x2fc8b0=_0x527faa&&_0x527faa['match'](_0x56e56f);
if(_0x2fc8b0&&0x1===_0x40b833['nodeType'])for(;
_0x4849cc=_0x2fc8b0[_0x2b5c63++];
)_0x40b833['removeAttribute'](_0x4849cc);

}
});
_0x6fdb72={
'set':function(_0x3e1684,_0x2ad991,_0x5e6177){
return!0x1===_0x2ad991?_0x5df79e['removeAttr'](_0x3e1684,_0x5e6177):_0x3e1684['setAttribute'](_0x5e6177,_0x5e6177),_0x5e6177;

}
};
_0x5df79e['each'](_0x5df79e['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x108e21,_0xde785e){
var _0x12cce2=_0x2411ba[_0xde785e]||_0x5df79e['find']['attr'];
_0x2411ba[_0xde785e]=function(_0x54cf99,_0x3fbc64,_0x519b30){
var _0x40113a,_0x11afd9,_0x504b59=_0x3fbc64['toLowerCase']();
return _0x519b30||(_0x11afd9=_0x2411ba[_0x504b59],_0x2411ba[_0x504b59]=_0x40113a,_0x40113a=null!=_0x12cce2(_0x54cf99,_0x3fbc64,_0x519b30)?_0x504b59:null,_0x2411ba[_0x504b59]=_0x11afd9),_0x40113a;

};

});
var _0x2f5d8e=/^(?:input|select|textarea|button)$/i,_0x5be4f4=/^(?:a|area)$/i;
_0x5df79e['fn']['extend']({
'prop':function(_0x1501bc,_0x3f58ab){
return _0x4766d5(this,_0x5df79e['prop'],_0x1501bc,_0x3f58ab,0x1<arguments['length']);

},'removeProp':function(_0x461271){
return this['each'](function(){
delete this[_0x5df79e['propFix'][_0x461271]||_0x461271];

});

}
});
_0x5df79e['extend']({
'prop':function(_0x1027a6,_0x3625af,_0x31809c){
var _0x5d7602,_0x2de9bf,_0x2bd0c0=_0x1027a6['nodeType'];
if(0x3!==_0x2bd0c0&&0x8!==_0x2bd0c0&&0x2!==_0x2bd0c0)return 0x1===_0x2bd0c0&&_0x5df79e['isXMLDoc'](_0x1027a6)||(_0x3625af=_0x5df79e['propFix'][_0x3625af]||_0x3625af,_0x2de9bf=_0x5df79e['propHooks'][_0x3625af]),void 0x0!==_0x31809c?_0x2de9bf&&'set'in _0x2de9bf&&void 0x0!==(_0x5d7602=_0x2de9bf['set'](_0x1027a6,_0x31809c,_0x3625af))?_0x5d7602:_0x1027a6[_0x3625af]=_0x31809c:_0x2de9bf&&'get'in _0x2de9bf&&null!==(_0x5d7602=_0x2de9bf['get'](_0x1027a6,_0x3625af))?_0x5d7602:_0x1027a6[_0x3625af];

},'propHooks':{
'tabIndex':{
'get':function(_0x1c36a4){
var _0x3cb587=_0x5df79e['find']['attr'](_0x1c36a4,'tabindex');
return _0x3cb587?parseInt(_0x3cb587,0xa):_0x2f5d8e['test'](_0x1c36a4['nodeName'])||_0x5be4f4['test'](_0x1c36a4['nodeName'])&&_0x1c36a4['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x2e7c07['optSelected']||(_0x5df79e['propHooks']['selected']={
'get':function(_0x2664c2){
_0x2664c2=_0x2664c2['parentNode'];
return _0x2664c2&&_0x2664c2['parentNode']&&_0x2664c2['parentNode']['selectedIndex'],null;

},'set':function(_0x3ce2ff){
_0x3ce2ff=_0x3ce2ff['parentNode'];
_0x3ce2ff&&(_0x3ce2ff['selectedIndex'],_0x3ce2ff['parentNode']&&_0x3ce2ff['parentNode']['selectedIndex']);

}
});
_0x5df79e['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x5df79e['propFix'][this['toLowerCase']()]=this;

});
_0x5df79e['fn']['extend']({
'addClass':function(_0x3fa6fa){
var _0x30855a,_0x16aa68,_0x19dfc0,_0x20fc08,_0x22bae5,_0x16505c,_0x3a8b35=0x0;
if(_0x5df79e['isFunction'](_0x3fa6fa))return this['each'](function(_0x47dc56){
_0x5df79e(this)['addClass'](_0x3fa6fa['call'](this,_0x47dc56,_0x439b28(this)));

});
if('string'==typeof _0x3fa6fa&&_0x3fa6fa)for(_0x30855a=_0x3fa6fa['match'](_0x56e56f)||[];
_0x16aa68=this[_0x3a8b35++];
)if(_0x20fc08=_0x439b28(_0x16aa68),_0x19dfc0=0x1===_0x16aa68['nodeType']&&'\x20'+_0x2bf646(_0x20fc08)+'\x20'){
for(_0x16505c=0x0;
_0x22bae5=_0x30855a[_0x16505c++];
)0x0>_0x19dfc0['indexOf']('\x20'+_0x22bae5+'\x20')&&(_0x19dfc0+=_0x22bae5+'\x20');
_0x19dfc0=_0x2bf646(_0x19dfc0);
_0x20fc08!==_0x19dfc0&&_0x16aa68['setAttribute']('class',_0x19dfc0);

}return this;

},'removeClass':function(_0x2fda21){
var _0x486c48,_0x594a76,_0x410dee,_0x41133a,_0x4b5102,_0x109b3f,_0x34ba84=0x0;
if(_0x5df79e['isFunction'](_0x2fda21))return this['each'](function(_0x1da7ec){
_0x5df79e(this)['removeClass'](_0x2fda21['call'](this,_0x1da7ec,_0x439b28(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x2fda21&&_0x2fda21)for(_0x486c48=_0x2fda21['match'](_0x56e56f)||[];
_0x594a76=this[_0x34ba84++];
)if(_0x41133a=_0x439b28(_0x594a76),_0x410dee=0x1===_0x594a76['nodeType']&&'\x20'+_0x2bf646(_0x41133a)+'\x20'){
for(_0x109b3f=0x0;
_0x4b5102=_0x486c48[_0x109b3f++];
)for(;
-0x1<_0x410dee['indexOf']('\x20'+_0x4b5102+'\x20');
)_0x410dee=_0x410dee['replace']('\x20'+_0x4b5102+'\x20','\x20');
_0x410dee=_0x2bf646(_0x410dee);
_0x41133a!==_0x410dee&&_0x594a76['setAttribute']('class',_0x410dee);

}return this;

},'toggleClass':function(_0x2b92,_0x5c5cfe){
var _0x2482d8=typeof _0x2b92;
return'boolean'==typeof _0x5c5cfe&&'string'===_0x2482d8?_0x5c5cfe?this['addClass'](_0x2b92):this['removeClass'](_0x2b92):_0x5df79e['isFunction'](_0x2b92)?this['each'](function(_0x291d6e){
_0x5df79e(this)['toggleClass'](_0x2b92['call'](this,_0x291d6e,_0x439b28(this),_0x5c5cfe),_0x5c5cfe);

}):this['each'](function(){
var _0x1bc6c3,_0x496f25,_0x200a7d,_0xcf14ac;
if('string'===_0x2482d8){
_0x496f25=0x0;
_0x200a7d=_0x5df79e(this);
for(_0xcf14ac=_0x2b92['match'](_0x56e56f)||[];
_0x1bc6c3=_0xcf14ac[_0x496f25++];
)_0x200a7d['hasClass'](_0x1bc6c3)?_0x200a7d['removeClass'](_0x1bc6c3):_0x200a7d['addClass'](_0x1bc6c3);

}else void 0x0!==_0x2b92&&'boolean'!==_0x2482d8||(_0x1bc6c3=_0x439b28(this),_0x1bc6c3&&_0x479a35['set'](this,'__className__',_0x1bc6c3),this['setAttribute']&&this['setAttribute']('class',_0x1bc6c3||!0x1===_0x2b92?'':_0x479a35['get'](this,'__className__')||''));

});

},'hasClass':function(_0x12b7ae){
var _0x5af818,_0x4b60e3=0x0;
for(_0x12b7ae='\x20'+_0x12b7ae+'\x20';
_0x5af818=this[_0x4b60e3++];
)if(0x1===_0x5af818['nodeType']&&-0x1<('\x20'+_0x2bf646(_0x439b28(_0x5af818))+'\x20')['indexOf'](_0x12b7ae))return!0x0;
return!0x1;

}
});
var _0x407618=/\r/g;
_0x5df79e['fn']['extend']({
'val':function(_0x2e29af){
var _0x3d287b,_0x269f73,_0x33ec68,_0x5f2733=this[0x0];
if(arguments['length'])return _0x33ec68=_0x5df79e['isFunction'](_0x2e29af),this['each'](function(_0x1dfabb){
var _0x262adf;
0x1===this['nodeType']&&(_0x262adf=_0x33ec68?_0x2e29af['call'](this,_0x1dfabb,_0x5df79e(this)['val']()):_0x2e29af,null==_0x262adf?_0x262adf='':'number'==typeof _0x262adf?_0x262adf+='':Array['isArray'](_0x262adf)&&(_0x262adf=_0x5df79e['map'](_0x262adf,function(_0x1e284e){
return null==_0x1e284e?'':_0x1e284e+'';

})),_0x3d287b=_0x5df79e['valHooks'][this['type']]||_0x5df79e['valHooks'][this['nodeName']['toLowerCase']()],_0x3d287b&&'set'in _0x3d287b&&void 0x0!==_0x3d287b['set'](this,_0x262adf,'value')||(this['value']=_0x262adf));

});
if(_0x5f2733)return _0x3d287b=_0x5df79e['valHooks'][_0x5f2733['type']]||_0x5df79e['valHooks'][_0x5f2733['nodeName']['toLowerCase']()],_0x3d287b&&'get'in _0x3d287b&&void 0x0!==(_0x269f73=_0x3d287b['get'](_0x5f2733,'value'))?_0x269f73:(_0x269f73=_0x5f2733['value'],'string'==typeof _0x269f73?_0x269f73['replace'](_0x407618,''):null==_0x269f73?'':_0x269f73);

}
});
_0x5df79e['extend']({
'valHooks':{
'option':{
'get':function(_0x4718e1){
var _0x557a79=_0x5df79e['find']['attr'](_0x4718e1,'value');
return null!=_0x557a79?_0x557a79:_0x2bf646(_0x5df79e['text'](_0x4718e1));

}
},'select':{
'get':function(_0x29935c){
var _0x703add,_0x3b48ff,_0x89c971=_0x29935c['options'],_0x412114=_0x29935c['selectedIndex'],_0x54da1d='select-one'===_0x29935c['type'],_0x211070=_0x54da1d?null:[],_0x395728=_0x54da1d?_0x412114+0x1:_0x89c971['length'];
for(_0x3b48ff=0x0>_0x412114?_0x395728:_0x54da1d?_0x412114:0x0;
_0x3b48ff<_0x395728;
_0x3b48ff++)if(_0x703add=_0x89c971[_0x3b48ff],(_0x703add['selected']||_0x3b48ff===_0x412114)&&!_0x703add['disabled']&&(!_0x703add['parentNode']['disabled']||!_0x50d0b0(_0x703add['parentNode'],'optgroup'))){
if(_0x29935c=_0x5df79e(_0x703add)['val'](),_0x54da1d)return _0x29935c;
_0x211070['push'](_0x29935c);

}return _0x211070;

},'set':function(_0x264b38,_0x10463a){
for(var _0x5ea24d,_0x59d9f4,_0x15e254=_0x264b38['options'],_0x32a20c=_0x5df79e['makeArray'](_0x10463a),_0x2f6d11=_0x15e254['length'];
_0x2f6d11--;
)_0x59d9f4=_0x15e254[_0x2f6d11],(_0x59d9f4['selected']=-0x1<_0x5df79e['inArray'](_0x5df79e['valHooks']['option']['get'](_0x59d9f4),_0x32a20c))&&(_0x5ea24d=!0x0);
return _0x5ea24d||(_0x264b38['selectedIndex']=-0x1),_0x32a20c;

}
}
}
});
_0x5df79e['each'](['radio','checkbox'],function(){
_0x5df79e['valHooks'][this]={
'set':function(_0x5c1155,_0x296059){
if(Array['isArray'](_0x296059))return _0x5c1155['checked']=-0x1<_0x5df79e['inArray'](_0x5df79e(_0x5c1155)['val'](),_0x296059);

}
};
_0x2e7c07['checkOn']||(_0x5df79e['valHooks'][this]['get']=function(_0x270d4b){
return null===_0x270d4b['getAttribute']('value')?'on':_0x270d4b['value'];

});

});
var _0x2c8e6e=/^(?:focusinfocus|focusoutblur)$/;
_0x5df79e['extend'](_0x5df79e['event'],{
'trigger':function(_0x3be773,_0x243331,_0x3a510e,_0x3d6134){
var _0x15cf46,_0x1afa56,_0x3db1f8,_0x45d425,_0x54216b,_0x4b7a4c,_0x101d9d,_0x4620e5=[_0x3a510e||_0x4e8489],_0x2a877f=_0x45ecae['call'](_0x3be773,'type')?_0x3be773['type']:_0x3be773;
_0x15cf46=_0x45ecae['call'](_0x3be773,'namespace')?_0x3be773['namespace']['split']('.'):[];
if(_0x1afa56=_0x3db1f8=_0x3a510e=_0x3a510e||_0x4e8489,0x3!==_0x3a510e['nodeType']&&0x8!==_0x3a510e['nodeType']&&!_0x2c8e6e['test'](_0x2a877f+_0x5df79e['event']['triggered'])&&(-0x1<_0x2a877f['indexOf']('.')&&(_0x15cf46=_0x2a877f['split']('.'),_0x2a877f=_0x15cf46['shift'](),_0x15cf46['sort']()),_0x54216b=0x0>_0x2a877f['indexOf'](':')&&'on'+_0x2a877f,_0x3be773=_0x3be773[_0x5df79e['expando']]?_0x3be773:new _0x5df79e['Event'](_0x2a877f,'object'==typeof _0x3be773&&_0x3be773),_0x3be773['isTrigger']=_0x3d6134?0x2:0x3,_0x3be773['namespace']=_0x15cf46['join']('.'),_0x3be773['rnamespace']=_0x3be773['namespace']?RegExp('(^|\x5c.)'+_0x15cf46['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x3be773['result']=void 0x0,_0x3be773['target']||(_0x3be773['target']=_0x3a510e),_0x243331=null==_0x243331?[_0x3be773]:_0x5df79e['makeArray'](_0x243331,[_0x3be773]),_0x101d9d=_0x5df79e['event']['special'][_0x2a877f]||{

},_0x3d6134||!_0x101d9d['trigger']||!0x1!==_0x101d9d['trigger']['apply'](_0x3a510e,_0x243331))){
if(!_0x3d6134&&!_0x101d9d['noBubble']&&!_0x5df79e['isWindow'](_0x3a510e)){
_0x45d425=_0x101d9d['delegateType']||_0x2a877f;
for(_0x2c8e6e['test'](_0x45d425+_0x2a877f)||(_0x1afa56=_0x1afa56['parentNode']);
_0x1afa56;
_0x1afa56=_0x1afa56['parentNode'])_0x4620e5['push'](_0x1afa56),_0x3db1f8=_0x1afa56;
_0x3db1f8===(_0x3a510e['ownerDocument']||_0x4e8489)&&_0x4620e5['push'](_0x3db1f8['defaultView']||_0x3db1f8['parentWindow']||_0x437c41);

}for(_0x15cf46=0x0;
(_0x1afa56=_0x4620e5[_0x15cf46++])&&!_0x3be773['isPropagationStopped']();
)_0x3be773['type']=0x1<_0x15cf46?_0x45d425:_0x101d9d['bindType']||_0x2a877f,(_0x4b7a4c=(_0x479a35['get'](_0x1afa56,'events')||{

})[_0x3be773['type']]&&_0x479a35['get'](_0x1afa56,'handle'))&&_0x4b7a4c['apply'](_0x1afa56,_0x243331),(_0x4b7a4c=_0x54216b&&_0x1afa56[_0x54216b])&&_0x4b7a4c['apply']&&_0x209c51(_0x1afa56)&&(_0x3be773['result']=_0x4b7a4c['apply'](_0x1afa56,_0x243331),!0x1===_0x3be773['result']&&_0x3be773['preventDefault']());
return _0x3be773['type']=_0x2a877f,_0x3d6134||_0x3be773['isDefaultPrevented']()||_0x101d9d['_default']&&!0x1!==_0x101d9d['_default']['apply'](_0x4620e5['pop'](),_0x243331)||!_0x209c51(_0x3a510e)||_0x54216b&&_0x5df79e['isFunction'](_0x3a510e[_0x2a877f])&&!_0x5df79e['isWindow'](_0x3a510e)&&(_0x3db1f8=_0x3a510e[_0x54216b],_0x3db1f8&&(_0x3a510e[_0x54216b]=null),_0x5df79e['event']['triggered']=_0x2a877f,_0x3a510e[_0x2a877f](),_0x5df79e['event']['triggered']=void 0x0,_0x3db1f8&&(_0x3a510e[_0x54216b]=_0x3db1f8)),_0x3be773['result'];

}
},'simulate':function(_0x18898c,_0x466c2e,_0x410589){
_0x18898c=_0x5df79e['extend'](new _0x5df79e['Event'](),_0x410589,{
'type':_0x18898c,'isSimulated':!0x0
});
_0x5df79e['event']['trigger'](_0x18898c,null,_0x466c2e);

}
});
_0x5df79e['fn']['extend']({
'trigger':function(_0x61c89e,_0x49154a){
return this['each'](function(){
_0x5df79e['event']['trigger'](_0x61c89e,_0x49154a,this);

});

},'triggerHandler':function(_0x5dc886,_0xa716bc){
var _0x4d1a88=this[0x0];
if(_0x4d1a88)return _0x5df79e['event']['trigger'](_0x5dc886,_0xa716bc,_0x4d1a88,!0x0);

}
});
_0x5df79e['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x1e10a1,_0x2c3b74){
_0x5df79e['fn'][_0x2c3b74]=function(_0xcb4e6f,_0x1d5a63){
return 0x0<arguments['length']?this['on'](_0x2c3b74,null,_0xcb4e6f,_0x1d5a63):this['trigger'](_0x2c3b74);

};

});
_0x5df79e['fn']['extend']({
'hover':function(_0x570871,_0x222a45){
return this['mouseenter'](_0x570871)['mouseleave'](_0x222a45||_0x570871);

}
});
_0x2e7c07['focusin']='onfocusin'in _0x437c41;
_0x2e7c07['focusin']||_0x5df79e['each']({
'focus':'focusin','blur':'focusout'
},function(_0x4bf33a,_0x56d0aa){
var _0x5c6222=function(_0x3fea54){
_0x5df79e['event']['simulate'](_0x56d0aa,_0x3fea54['target'],_0x5df79e['event']['fix'](_0x3fea54));

};
_0x5df79e['event']['special'][_0x56d0aa]={
'setup':function(){
var _0x148b83=this['ownerDocument']||this,_0x5ab81c=_0x479a35['access'](_0x148b83,_0x56d0aa);
_0x5ab81c||_0x148b83['addEventListener'](_0x4bf33a,_0x5c6222,!0x0);
_0x479a35['access'](_0x148b83,_0x56d0aa,(_0x5ab81c||0x0)+0x1);

},'teardown':function(){
var _0xf30def=this['ownerDocument']||this,_0x40b97b=_0x479a35['access'](_0xf30def,_0x56d0aa)-0x1;
_0x40b97b?_0x479a35['access'](_0xf30def,_0x56d0aa,_0x40b97b):(_0xf30def['removeEventListener'](_0x4bf33a,_0x5c6222,!0x0),_0x479a35['remove'](_0xf30def,_0x56d0aa));

}
};

});
var _0x268083=_0x437c41['location'],_0x370650=_0x5df79e['now'](),_0x5914ac=/\?/;
_0x5df79e['parseXML']=function(_0x4b45a7){
var _0x5c3ecd;
if(!_0x4b45a7||'string'!=typeof _0x4b45a7)return null;
try{
_0x5c3ecd=new _0x437c41['DOMParser']()['parseFromString'](_0x4b45a7,'text/xml');

}catch(_0x39d5ce){
_0x5c3ecd=void 0x0;

}return _0x5c3ecd&&!_0x5c3ecd['getElementsByTagName']('parsererror')['length']||_0x5df79e['error']('Invalid\x20XML:\x20'+_0x4b45a7),_0x5c3ecd;

};
var _0x308097=/\[\]$/,_0x3ab286=/\r?\n/g,_0x778c48=/^(?:submit|button|image|reset|file)$/i,_0x56bcfb=/^(?:input|select|textarea|keygen)/i;
_0x5df79e['param']=function(_0x5f0af6,_0x3f2a35){
var _0x1a69c0,_0x556cf4=[],_0x5f313e=function(_0x5c2c0f,_0x25a4f0){
var _0x2ba0ec=_0x5df79e['isFunction'](_0x25a4f0)?_0x25a4f0():_0x25a4f0;
_0x556cf4[_0x556cf4['length']]=encodeURIComponent(_0x5c2c0f)+'='+encodeURIComponent(null==_0x2ba0ec?'':_0x2ba0ec);

};
if(Array['isArray'](_0x5f0af6)||_0x5f0af6['jquery']&&!_0x5df79e['isPlainObject'](_0x5f0af6))_0x5df79e['each'](_0x5f0af6,function(){
_0x5f313e(this['name'],this['value']);

});
else for(_0x1a69c0 in _0x5f0af6)_0x3f91ce(_0x1a69c0,_0x5f0af6[_0x1a69c0],_0x3f2a35,_0x5f313e);
return _0x556cf4['join']('&');

};
_0x5df79e['fn']['extend']({
'serialize':function(){
return _0x5df79e['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x4a959c=_0x5df79e['prop'](this,'elements');
return _0x4a959c?_0x5df79e['makeArray'](_0x4a959c):this;

})['filter'](function(){
var _0x923684=this['type'];
return this['name']&&!_0x5df79e(this)['is'](':disabled')&&_0x56bcfb['test'](this['nodeName'])&&!_0x778c48['test'](_0x923684)&&(this['checked']||!_0x18662d['test'](_0x923684));

})['map'](function(_0x3aa1c8,_0x359c3f){
var _0x3dafed=_0x5df79e(this)['val']();
return null==_0x3dafed?null:Array['isArray'](_0x3dafed)?_0x5df79e['map'](_0x3dafed,function(_0x2fb49c){
return{
'name':_0x359c3f['name'],'value':_0x2fb49c['replace'](_0x3ab286,'\x0d\x0a')
};

}):{
'name':_0x359c3f['name'],'value':_0x3dafed['replace'](_0x3ab286,'\x0d\x0a')
};

})['get']();

}
});
var _0x296349=/%20/g,_0x1a4d90=/#.*$/,_0x410e62=/([?&])_=[^&]*/,_0x4035c3=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x2058d9=/^(?:GET|HEAD)$/,_0x351a78=/^\/\//,_0x42eef5={

},_0xaa6ce8={

},_0x3194b1='*/'['concat']('*'),_0x2c3596=_0x4e8489['createElement']('a');
_0x2c3596['href']=_0x268083['href'];
_0x5df79e['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x268083['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x268083['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x3194b1,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x5df79e['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0xa2ab34,_0xdf9fd9){
return _0xdf9fd9?_0x17e3a2(_0x17e3a2(_0xa2ab34,_0x5df79e['ajaxSettings']),_0xdf9fd9):_0x17e3a2(_0x5df79e['ajaxSettings'],_0xa2ab34);

},'ajaxPrefilter':_0x3506db(_0x42eef5),'ajaxTransport':_0x3506db(_0xaa6ce8),'ajax':function(_0x22fcac,_0x57231d){
function _0x1cdb3e(_0x552491,_0x532b9d,_0x563076,_0x8e2515){
var _0x2abb11,_0x264f2c,_0x5dce2c,_0x4be668,_0x413d02=_0x532b9d;
if(!_0x5a86f0){
_0x5a86f0=!0x0;
_0x376642&&_0x437c41['clearTimeout'](_0x376642);
_0x112d6f=void 0x0;
_0x3b9f5e=_0x8e2515||'';
_0xd1e58c['readyState']=0x0<_0x552491?0x4:0x0;
_0x8e2515=0xc8<=_0x552491&&0x12c>_0x552491||0x130===_0x552491;
if(_0x563076){
_0x5dce2c=_0x906cb2;
for(var _0x90dc4b=_0xd1e58c,_0x47f31c,_0x1cf1dc,_0x116476,_0x18d473,_0x44a5e3=_0x5dce2c['contents'],_0x1cde22=_0x5dce2c['dataTypes'];
'*'===_0x1cde22[0x0];
)_0x1cde22['shift'](),void 0x0===_0x47f31c&&(_0x47f31c=_0x5dce2c['mimeType']||_0x90dc4b['getResponseHeader']('Content-Type'));
if(_0x47f31c)for(_0x1cf1dc in _0x44a5e3)if(_0x44a5e3[_0x1cf1dc]&&_0x44a5e3[_0x1cf1dc]['test'](_0x47f31c)){
_0x1cde22['unshift'](_0x1cf1dc);
break;

}if(_0x1cde22[0x0]in _0x563076)_0x116476=_0x1cde22[0x0];
else{
for(_0x1cf1dc in _0x563076){
if(!_0x1cde22[0x0]||_0x5dce2c['converters'][_0x1cf1dc+'\x20'+_0x1cde22[0x0]]){
_0x116476=_0x1cf1dc;
break;

}_0x18d473||(_0x18d473=_0x1cf1dc);

}_0x116476=_0x116476||_0x18d473;

}_0x5dce2c=_0x563076=_0x116476?(_0x116476!==_0x1cde22[0x0]&&_0x1cde22['unshift'](_0x116476),_0x563076[_0x116476]):void 0x0;

}var _0x1f8b51;
_0x47ab14:{
_0x563076=_0x906cb2;
_0x47f31c=_0x5dce2c;
_0x1cf1dc=_0xd1e58c;
_0x116476=_0x8e2515;
var _0x5d16a5,_0x3fa99a,_0x584169;
_0x5dce2c={

};
_0x90dc4b=_0x563076['dataTypes']['slice']();
if(_0x90dc4b[0x1])for(_0x5d16a5 in _0x563076['converters'])_0x5dce2c[_0x5d16a5['toLowerCase']()]=_0x563076['converters'][_0x5d16a5];
for(_0x18d473=_0x90dc4b['shift']();
_0x18d473;
)if(_0x563076['responseFields'][_0x18d473]&&(_0x1cf1dc[_0x563076['responseFields'][_0x18d473]]=_0x47f31c),!_0x584169&&_0x116476&&_0x563076['dataFilter']&&(_0x47f31c=_0x563076['dataFilter'](_0x47f31c,_0x563076['dataType'])),_0x584169=_0x18d473,_0x18d473=_0x90dc4b['shift']())if('*'===_0x18d473)_0x18d473=_0x584169;
else if('*'!==_0x584169&&_0x584169!==_0x18d473){
if(_0x5d16a5=_0x5dce2c[_0x584169+'\x20'+_0x18d473]||_0x5dce2c['*\x20'+_0x18d473],!_0x5d16a5)for(_0x1f8b51 in _0x5dce2c)if(_0x3fa99a=_0x1f8b51['split']('\x20'),_0x3fa99a[0x1]===_0x18d473&&(_0x5d16a5=_0x5dce2c[_0x584169+'\x20'+_0x3fa99a[0x0]]||_0x5dce2c['*\x20'+_0x3fa99a[0x0]])){
!0x0===_0x5d16a5?_0x5d16a5=_0x5dce2c[_0x1f8b51]:!0x0!==_0x5dce2c[_0x1f8b51]&&(_0x18d473=_0x3fa99a[0x0],_0x90dc4b['unshift'](_0x3fa99a[0x1]));
break;

}if(!0x0!==_0x5d16a5)if(_0x5d16a5&&_0x563076['throws'])_0x47f31c=_0x5d16a5(_0x47f31c);
else try{
_0x47f31c=_0x5d16a5(_0x47f31c);

}catch(_0x564b9d){
_0x1f8b51={
'state':'parsererror','error':_0x5d16a5?_0x564b9d:'No\x20conversion\x20from\x20'+_0x584169+'\x20to\x20'+_0x18d473
};
break _0x47ab14;

}
}_0x1f8b51={
'state':'success','data':_0x47f31c
};

}_0x5dce2c=_0x1f8b51;
_0x8e2515?(_0x906cb2['ifModified']&&(_0x4be668=_0xd1e58c['getResponseHeader']('Last-Modified'),_0x4be668&&(_0x5df79e['lastModified'][_0x47d93a]=_0x4be668),_0x4be668=_0xd1e58c['getResponseHeader']('etag'),_0x4be668&&(_0x5df79e['etag'][_0x47d93a]=_0x4be668)),0xcc===_0x552491||'HEAD'===_0x906cb2['type']?_0x413d02='nocontent':0x130===_0x552491?_0x413d02='notmodified':(_0x413d02=_0x5dce2c['state'],_0x2abb11=_0x5dce2c['data'],_0x264f2c=_0x5dce2c['error'],_0x8e2515=!_0x264f2c)):(_0x264f2c=_0x413d02,!_0x552491&&_0x413d02||(_0x413d02='error',0x0>_0x552491&&(_0x552491=0x0)));
_0xd1e58c['status']=_0x552491;
_0xd1e58c['statusText']=(_0x532b9d||_0x413d02)+'';
_0x8e2515?_0x33441a['resolveWith'](_0x17d778,[_0x2abb11,_0x413d02,_0xd1e58c]):_0x33441a['rejectWith'](_0x17d778,[_0xd1e58c,_0x413d02,_0x264f2c]);
_0xd1e58c['statusCode'](_0x14eb75);
_0x14eb75=void 0x0;
_0x188a4d&&_0x5cc90c['trigger'](_0x8e2515?'ajaxSuccess':'ajaxError',[_0xd1e58c,_0x906cb2,_0x8e2515?_0x2abb11:_0x264f2c]);
_0x29be04['fireWith'](_0x17d778,[_0xd1e58c,_0x413d02]);
_0x188a4d&&(_0x5cc90c['trigger']('ajaxComplete',[_0xd1e58c,_0x906cb2]),--_0x5df79e['active']||_0x5df79e['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x22fcac&&(_0x57231d=_0x22fcac,_0x22fcac=void 0x0);
_0x57231d=_0x57231d||{

};
var _0x112d6f,_0x47d93a,_0x3b9f5e,_0x13caab,_0x376642,_0x54ba23,_0x5a86f0,_0x188a4d,_0x5cf131,_0x386b45,_0x906cb2=_0x5df79e['ajaxSetup']({

},_0x57231d),_0x17d778=_0x906cb2['context']||_0x906cb2,_0x5cc90c=_0x906cb2['context']&&(_0x17d778['nodeType']||_0x17d778['jquery'])?_0x5df79e(_0x17d778):_0x5df79e['event'],_0x33441a=_0x5df79e['Deferred'](),_0x29be04=_0x5df79e['Callbacks']('once\x20memory'),_0x14eb75=_0x906cb2['statusCode']||{

},_0x5810fd={

},_0x1c98d8={

},_0x22a7ba='canceled',_0xd1e58c={
'readyState':0x0,'getResponseHeader':function(_0x146c9a){
var _0x395011;
if(_0x5a86f0){
if(!_0x13caab)for(_0x13caab={

};
_0x395011=_0x4035c3['exec'](_0x3b9f5e);
)_0x13caab[_0x395011[0x1]['toLowerCase']()]=_0x395011[0x2];
_0x395011=_0x13caab[_0x146c9a['toLowerCase']()];

}return null==_0x395011?null:_0x395011;

},'getAllResponseHeaders':function(){
return _0x5a86f0?_0x3b9f5e:null;

},'setRequestHeader':function(_0xcb8564,_0xe336a9){
return null==_0x5a86f0&&(_0xcb8564=_0x1c98d8[_0xcb8564['toLowerCase']()]=_0x1c98d8[_0xcb8564['toLowerCase']()]||_0xcb8564,_0x5810fd[_0xcb8564]=_0xe336a9),this;

},'overrideMimeType':function(_0x11993b){
return null==_0x5a86f0&&(_0x906cb2['mimeType']=_0x11993b),this;

},'statusCode':function(_0x24859a){
var _0x5260e2;
if(_0x24859a)if(_0x5a86f0)_0xd1e58c['always'](_0x24859a[_0xd1e58c['status']]);
else for(_0x5260e2 in _0x24859a)_0x14eb75[_0x5260e2]=[_0x14eb75[_0x5260e2],_0x24859a[_0x5260e2]];
return this;

},'abort':function(_0x56ec2c){
_0x56ec2c=_0x56ec2c||_0x22a7ba;
return _0x112d6f&&_0x112d6f['abort'](_0x56ec2c),_0x1cdb3e(0x0,_0x56ec2c),this;

}
};
if(_0x33441a['promise'](_0xd1e58c),_0x906cb2['url']=((_0x22fcac||_0x906cb2['url']||_0x268083['href'])+'')['replace'](_0x351a78,_0x268083['protocol']+'//'),_0x906cb2['type']=_0x57231d['method']||_0x57231d['type']||_0x906cb2['method']||_0x906cb2['type'],_0x906cb2['dataTypes']=(_0x906cb2['dataType']||'*')['toLowerCase']()['match'](_0x56e56f)||[''],null==_0x906cb2['crossDomain']){
_0x54ba23=_0x4e8489['createElement']('a');
try{
_0x54ba23['href']=_0x906cb2['url'],_0x54ba23['href']=_0x54ba23['href'],_0x906cb2['crossDomain']=_0x2c3596['protocol']+'//'+_0x2c3596['host']!=_0x54ba23['protocol']+'//'+_0x54ba23['host'];

}catch(_0x39ef03){
_0x906cb2['crossDomain']=!0x0;

}
}if(_0x906cb2['data']&&_0x906cb2['processData']&&'string'!=typeof _0x906cb2['data']&&(_0x906cb2['data']=_0x5df79e['param'](_0x906cb2['data'],_0x906cb2['traditional'])),_0x4e2f9f(_0x42eef5,_0x906cb2,_0x57231d,_0xd1e58c),_0x5a86f0)return _0xd1e58c;
(_0x188a4d=_0x5df79e['event']&&_0x906cb2['global'])&&0x0===_0x5df79e['active']++&&_0x5df79e['event']['trigger']('ajaxStart');
_0x906cb2['type']=_0x906cb2['type']['toUpperCase']();
_0x906cb2['hasContent']=!_0x2058d9['test'](_0x906cb2['type']);
_0x47d93a=_0x906cb2['url']['replace'](_0x1a4d90,'');
_0x906cb2['hasContent']?_0x906cb2['data']&&_0x906cb2['processData']&&0x0===(_0x906cb2['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x906cb2['data']=_0x906cb2['data']['replace'](_0x296349,'+')):(_0x386b45=_0x906cb2['url']['slice'](_0x47d93a['length']),_0x906cb2['data']&&(_0x47d93a+=(_0x5914ac['test'](_0x47d93a)?'&':'?')+_0x906cb2['data'],delete _0x906cb2['data']),!0x1===_0x906cb2['cache']&&(_0x47d93a=_0x47d93a['replace'](_0x410e62,'$1'),_0x386b45=(_0x5914ac['test'](_0x47d93a)?'&':'?')+'_='+_0x370650++ +_0x386b45),_0x906cb2['url']=_0x47d93a+_0x386b45);
_0x906cb2['ifModified']&&(_0x5df79e['lastModified'][_0x47d93a]&&_0xd1e58c['setRequestHeader']('If-Modified-Since',_0x5df79e['lastModified'][_0x47d93a]),_0x5df79e['etag'][_0x47d93a]&&_0xd1e58c['setRequestHeader']('If-None-Match',_0x5df79e['etag'][_0x47d93a]));
(_0x906cb2['data']&&_0x906cb2['hasContent']&&!0x1!==_0x906cb2['contentType']||_0x57231d['contentType'])&&_0xd1e58c['setRequestHeader']('Content-Type',_0x906cb2['contentType']);
_0xd1e58c['setRequestHeader']('Accept',_0x906cb2['dataTypes'][0x0]&&_0x906cb2['accepts'][_0x906cb2['dataTypes'][0x0]]?_0x906cb2['accepts'][_0x906cb2['dataTypes'][0x0]]+('*'!==_0x906cb2['dataTypes'][0x0]?',\x20'+_0x3194b1+';
\x20q=0.01':''):_0x906cb2['accepts']['*']);
for(_0x5cf131 in _0x906cb2['headers'])_0xd1e58c['setRequestHeader'](_0x5cf131,_0x906cb2['headers'][_0x5cf131]);
if(_0x906cb2['beforeSend']&&(!0x1===_0x906cb2['beforeSend']['call'](_0x17d778,_0xd1e58c,_0x906cb2)||_0x5a86f0))return _0xd1e58c['abort']();
if(_0x22a7ba='abort',_0x29be04['add'](_0x906cb2['complete']),_0xd1e58c['done'](_0x906cb2['success']),_0xd1e58c['fail'](_0x906cb2['error']),_0x112d6f=_0x4e2f9f(_0xaa6ce8,_0x906cb2,_0x57231d,_0xd1e58c)){
if(_0xd1e58c['readyState']=0x1,_0x188a4d&&_0x5cc90c['trigger']('ajaxSend',[_0xd1e58c,_0x906cb2]),_0x5a86f0)return _0xd1e58c;
_0x906cb2['async']&&0x0<_0x906cb2['timeout']&&(_0x376642=_0x437c41['setTimeout'](function(){
_0xd1e58c['abort']('timeout');

},_0x906cb2['timeout']));
try{
_0x5a86f0=!0x1,_0x112d6f['send'](_0x5810fd,_0x1cdb3e);

}catch(_0x5e0c71){
if(_0x5a86f0)throw _0x5e0c71;
_0x1cdb3e(-0x1,_0x5e0c71);

}
}else _0x1cdb3e(-0x1,'No\x20Transport');
return _0xd1e58c;

},'getJSON':function(_0x2146af,_0x36c80b,_0x559e57){
return _0x5df79e['get'](_0x2146af,_0x36c80b,_0x559e57,'json');

},'getScript':function(_0x577d95,_0x291a60){
return _0x5df79e['get'](_0x577d95,void 0x0,_0x291a60,'script');

}
});
_0x5df79e['each'](['get','post'],function(_0x39c13d,_0x5e4349){
_0x5df79e[_0x5e4349]=function(_0x134a54,_0x55bd61,_0x1d7c3d,_0x10b5b1){
return _0x5df79e['isFunction'](_0x55bd61)&&(_0x10b5b1=_0x10b5b1||_0x1d7c3d,_0x1d7c3d=_0x55bd61,_0x55bd61=void 0x0),_0x5df79e['ajax'](_0x5df79e['extend']({
'url':_0x134a54,'type':_0x5e4349,'dataType':_0x10b5b1,'data':_0x55bd61,'success':_0x1d7c3d
},_0x5df79e['isPlainObject'](_0x134a54)&&_0x134a54));

};

});
_0x5df79e['_evalUrl']=function(_0x24e459){
return _0x5df79e['ajax']({
'url':_0x24e459,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x5df79e['fn']['extend']({
'wrapAll':function(_0x46f887){
var _0x535af4;
return this[0x0]&&(_0x5df79e['isFunction'](_0x46f887)&&(_0x46f887=_0x46f887['call'](this[0x0])),_0x535af4=_0x5df79e(_0x46f887,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x535af4['insertBefore'](this[0x0]),_0x535af4['map'](function(){
for(var _0x27285b=this;
_0x27285b['firstElementChild'];
)_0x27285b=_0x27285b['firstElementChild'];
return _0x27285b;

})['append'](this)),this;

},'wrapInner':function(_0x27b493){
return _0x5df79e['isFunction'](_0x27b493)?this['each'](function(_0x4100f5){
_0x5df79e(this)['wrapInner'](_0x27b493['call'](this,_0x4100f5));

}):this['each'](function(){
var _0x286292=_0x5df79e(this),_0x2eec96=_0x286292['contents']();
_0x2eec96['length']?_0x2eec96['wrapAll'](_0x27b493):_0x286292['append'](_0x27b493);

});

},'wrap':function(_0x1810c2){
var _0x205d75=_0x5df79e['isFunction'](_0x1810c2);
return this['each'](function(_0x687ccc){
_0x5df79e(this)['wrapAll'](_0x205d75?_0x1810c2['call'](this,_0x687ccc):_0x1810c2);

});

},'unwrap':function(_0x4abe36){
return this['parent'](_0x4abe36)['not']('body')['each'](function(){
_0x5df79e(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x5df79e['expr']['pseudos']['hidden']=function(_0x1b8910){
return!_0x5df79e['expr']['pseudos']['visible'](_0x1b8910);

};
_0x5df79e['expr']['pseudos']['visible']=function(_0x3f7b14){
return!(!_0x3f7b14['offsetWidth']&&!_0x3f7b14['offsetHeight']&&!_0x3f7b14['getClientRects']()['length']);

};
_0x5df79e['ajaxSettings']['xhr']=function(){
try{
return new _0x437c41['XMLHttpRequest']();

}catch(_0x411a10){

}
};
var _0x1c9371={
'0':0xc8,1223:0xcc
},_0x53f826=_0x5df79e['ajaxSettings']['xhr']();
_0x2e7c07['cors']=!!_0x53f826&&'withCredentials'in _0x53f826;
_0x2e7c07['ajax']=_0x53f826=!!_0x53f826;
_0x5df79e['ajaxTransport'](function(_0x521731){
var _0x52992e,_0x3ad2c8;
if(_0x2e7c07['cors']||_0x53f826&&!_0x521731['crossDomain'])return{
'send':function(_0x14d769,_0x4572c4){
var _0x1e47da,_0x4c96fe=_0x521731['xhr']();
if(_0x4c96fe['open'](_0x521731['type'],_0x521731['url'],_0x521731['async'],_0x521731['username'],_0x521731['password']),_0x521731['xhrFields'])for(_0x1e47da in _0x521731['xhrFields'])_0x4c96fe[_0x1e47da]=_0x521731['xhrFields'][_0x1e47da];
_0x521731['mimeType']&&_0x4c96fe['overrideMimeType']&&_0x4c96fe['overrideMimeType'](_0x521731['mimeType']);
_0x521731['crossDomain']||_0x14d769['X-Requested-With']||(_0x14d769['X-Requested-With']='XMLHttpRequest');
for(_0x1e47da in _0x14d769)_0x4c96fe['setRequestHeader'](_0x1e47da,_0x14d769[_0x1e47da]);
_0x52992e=function(_0x3418e6){
return function(){
_0x52992e&&(_0x52992e=_0x3ad2c8=_0x4c96fe['onload']=_0x4c96fe['onerror']=_0x4c96fe['onabort']=_0x4c96fe['onreadystatechange']=null,'abort'===_0x3418e6?_0x4c96fe['abort']():'error'===_0x3418e6?'number'!=typeof _0x4c96fe['status']?_0x4572c4(0x0,'error'):_0x4572c4(_0x4c96fe['status'],_0x4c96fe['statusText']):_0x4572c4(_0x1c9371[_0x4c96fe['status']]||_0x4c96fe['status'],_0x4c96fe['statusText'],'text'!==(_0x4c96fe['responseType']||'text')||'string'!=typeof _0x4c96fe['responseText']?{
'binary':_0x4c96fe['response']
}:{
'text':_0x4c96fe['responseText']
},_0x4c96fe['getAllResponseHeaders']()));

};

};
_0x4c96fe['onload']=_0x52992e();
_0x3ad2c8=_0x4c96fe['onerror']=_0x52992e('error');
void 0x0!==_0x4c96fe['onabort']?_0x4c96fe['onabort']=_0x3ad2c8:_0x4c96fe['onreadystatechange']=function(){
0x4===_0x4c96fe['readyState']&&_0x437c41['setTimeout'](function(){
_0x52992e&&_0x3ad2c8();

});

};
_0x52992e=_0x52992e('abort');
try{
_0x4c96fe['send'](_0x521731['hasContent']&&_0x521731['data']||null);

}catch(_0x5b196a){
if(_0x52992e)throw _0x5b196a;

}
},'abort':function(){
_0x52992e&&_0x52992e();

}
};

});
_0x5df79e['ajaxPrefilter'](function(_0x9af237){
_0x9af237['crossDomain']&&(_0x9af237['contents']['script']=!0x1);

});
_0x5df79e['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x204ffc){
return _0x5df79e['globalEval'](_0x204ffc),_0x204ffc;

}
}
});
_0x5df79e['ajaxPrefilter']('script',function(_0x2db89e){
void 0x0===_0x2db89e['cache']&&(_0x2db89e['cache']=!0x1);
_0x2db89e['crossDomain']&&(_0x2db89e['type']='GET');

});
_0x5df79e['ajaxTransport']('script',function(_0x550bd5){
if(_0x550bd5['crossDomain']){
var _0x3188b5,_0x3987b0;
return{
'send':function(_0x45f350,_0x231934){
_0x3188b5=_0x5df79e('<script>')['prop']({
'charset':_0x550bd5['scriptCharset'],'src':_0x550bd5['url']
})['on']('load\x20error',_0x3987b0=function(_0x4d329d){
_0x3188b5['remove']();
_0x3987b0=null;
_0x4d329d&&_0x231934('error'===_0x4d329d['type']?0x194:0xc8,_0x4d329d['type']);

});
_0x4e8489['head']['appendChild'](_0x3188b5[0x0]);

},'abort':function(){
_0x3987b0&&_0x3987b0();

}
};

}
});
var _0x11c551=[],_0x889db9=/(=)\?(?=&|$)|\?\?/;
_0x5df79e['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x9e3224=_0x11c551['pop']()||_0x5df79e['expando']+'_'+_0x370650++;
return this[_0x9e3224]=!0x0,_0x9e3224;

}
});
_0x5df79e['ajaxPrefilter']('json\x20jsonp',function(_0x1b732a,_0x3f862c,_0xf2314b){
var _0x269151,_0x109046,_0x1f42f7,_0x57b996=!0x1!==_0x1b732a['jsonp']&&(_0x889db9['test'](_0x1b732a['url'])?'url':'string'==typeof _0x1b732a['data']&&0x0===(_0x1b732a['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x889db9['test'](_0x1b732a['data'])&&'data');
if(_0x57b996||'jsonp'===_0x1b732a['dataTypes'][0x0])return _0x269151=_0x1b732a['jsonpCallback']=_0x5df79e['isFunction'](_0x1b732a['jsonpCallback'])?_0x1b732a['jsonpCallback']():_0x1b732a['jsonpCallback'],_0x57b996?_0x1b732a[_0x57b996]=_0x1b732a[_0x57b996]['replace'](_0x889db9,'$1'+_0x269151):!0x1!==_0x1b732a['jsonp']&&(_0x1b732a['url']+=(_0x5914ac['test'](_0x1b732a['url'])?'&':'?')+_0x1b732a['jsonp']+'='+_0x269151),_0x1b732a['converters']['script\x20json']=function(){
return _0x1f42f7||_0x5df79e['error'](_0x269151+'\x20was\x20not\x20called'),_0x1f42f7[0x0];

},_0x1b732a['dataTypes'][0x0]='json',_0x109046=_0x437c41[_0x269151],_0x437c41[_0x269151]=function(){
_0x1f42f7=arguments;

},_0xf2314b['always'](function(){
void 0x0===_0x109046?_0x5df79e(_0x437c41)['removeProp'](_0x269151):_0x437c41[_0x269151]=_0x109046;
_0x1b732a[_0x269151]&&(_0x1b732a['jsonpCallback']=_0x3f862c['jsonpCallback'],_0x11c551['push'](_0x269151));
_0x1f42f7&&_0x5df79e['isFunction'](_0x109046)&&_0x109046(_0x1f42f7[0x0]);
_0x1f42f7=_0x109046=void 0x0;

}),'script';

});
var _0xf59c66=_0x2e7c07,_0x4b0ddc,_0x2f4d72=_0x4e8489['implementation']['createHTMLDocument']('')['body'];
_0x4b0ddc=(_0x2f4d72['innerHTML']='<form></form><form></form>',0x2===_0x2f4d72['childNodes']['length']);
_0xf59c66['createHTMLDocument']=_0x4b0ddc;
_0x5df79e['parseHTML']=function(_0x1959bb,_0x50077e,_0x3101d9){
if('string'!=typeof _0x1959bb)return[];
'boolean'==typeof _0x50077e&&(_0x3101d9=_0x50077e,_0x50077e=!0x1);
var _0x35a196,_0xde02b,_0x5d18de;
return _0x50077e||(_0x2e7c07['createHTMLDocument']?(_0x50077e=_0x4e8489['implementation']['createHTMLDocument'](''),_0x35a196=_0x50077e['createElement']('base'),_0x35a196['href']=_0x4e8489['location']['href'],_0x50077e['head']['appendChild'](_0x35a196)):_0x50077e=_0x4e8489),_0xde02b=_0x1195e6['exec'](_0x1959bb),_0x5d18de=!_0x3101d9&&[],_0xde02b?[_0x50077e['createElement'](_0xde02b[0x1])]:(_0xde02b=_0x57251f([_0x1959bb],_0x50077e,_0x5d18de),_0x5d18de&&_0x5d18de['length']&&_0x5df79e(_0x5d18de)['remove'](),_0x5df79e['merge']([],_0xde02b['childNodes']));

};
_0x5df79e['fn']['load']=function(_0x4ed34f,_0x30b474,_0x3df400){
var _0x151b57,_0xf2d2b2,_0x279f56,_0x133652=this,_0x594582=_0x4ed34f['indexOf']('\x20');
return-0x1<_0x594582&&(_0x151b57=_0x2bf646(_0x4ed34f['slice'](_0x594582)),_0x4ed34f=_0x4ed34f['slice'](0x0,_0x594582)),_0x5df79e['isFunction'](_0x30b474)?(_0x3df400=_0x30b474,_0x30b474=void 0x0):_0x30b474&&'object'==typeof _0x30b474&&(_0xf2d2b2='POST'),0x0<_0x133652['length']&&_0x5df79e['ajax']({
'url':_0x4ed34f,'type':_0xf2d2b2||'GET','dataType':'html','data':_0x30b474
})['done'](function(_0x5f4a73){
_0x279f56=arguments;
_0x133652['html'](_0x151b57?_0x5df79e('<div>')['append'](_0x5df79e['parseHTML'](_0x5f4a73))['find'](_0x151b57):_0x5f4a73);

})['always'](_0x3df400&&function(_0x315bf3,_0xd0db6f){
_0x133652['each'](function(){
_0x3df400['apply'](this,_0x279f56||[_0x315bf3['responseText'],_0xd0db6f,_0x315bf3]);

});

}),this;

};
_0x5df79e['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x10f603,_0x583d13){
_0x5df79e['fn'][_0x583d13]=function(_0x3286b1){
return this['on'](_0x583d13,_0x3286b1);

};

});
_0x5df79e['expr']['pseudos']['animated']=function(_0x5c1287){
return _0x5df79e['grep'](_0x5df79e['timers'],function(_0x5cf29a){
return _0x5c1287===_0x5cf29a['elem'];

})['length'];

};
_0x5df79e['offset']={
'setOffset':function(_0xed41a6,_0x5aa968,_0x2a91df){
var _0x52b189,_0x4cb5b5,_0x4cf603,_0x1cba75,_0x314943,_0x53bab6,_0x4746ea=_0x5df79e['css'](_0xed41a6,'position'),_0x474696=_0x5df79e(_0xed41a6),_0x134890={

};
'static'===_0x4746ea&&(_0xed41a6['style']['position']='relative');
_0x314943=_0x474696['offset']();
_0x4cf603=_0x5df79e['css'](_0xed41a6,'top');
_0x53bab6=_0x5df79e['css'](_0xed41a6,'left');
('absolute'===_0x4746ea||'fixed'===_0x4746ea)&&-0x1<(_0x4cf603+_0x53bab6)['indexOf']('auto')?(_0x52b189=_0x474696['position'](),_0x1cba75=_0x52b189['top'],_0x4cb5b5=_0x52b189['left']):(_0x1cba75=parseFloat(_0x4cf603)||0x0,_0x4cb5b5=parseFloat(_0x53bab6)||0x0);
_0x5df79e['isFunction'](_0x5aa968)&&(_0x5aa968=_0x5aa968['call'](_0xed41a6,_0x2a91df,_0x5df79e['extend']({

},_0x314943)));
null!=_0x5aa968['top']&&(_0x134890['top']=_0x5aa968['top']-_0x314943['top']+_0x1cba75);
null!=_0x5aa968['left']&&(_0x134890['left']=_0x5aa968['left']-_0x314943['left']+_0x4cb5b5);
'using'in _0x5aa968?_0x5aa968['using']['call'](_0xed41a6,_0x134890):_0x474696['css'](_0x134890);

}
};
_0x5df79e['fn']['extend']({
'offset':function(_0x2a34b6){
if(arguments['length'])return void 0x0===_0x2a34b6?this:this['each'](function(_0x4aa222){
_0x5df79e['offset']['setOffset'](this,_0x2a34b6,_0x4aa222);

});
var _0x542a81,_0x2d5509,_0x311576,_0x213f57,_0x340329=this[0x0];
if(_0x340329)return _0x340329['getClientRects']()['length']?(_0x311576=_0x340329['getBoundingClientRect'](),_0x542a81=_0x340329['ownerDocument'],_0x2d5509=_0x542a81['documentElement'],_0x213f57=_0x542a81['defaultView'],{
'top':_0x311576['top']+_0x213f57['pageYOffset']-_0x2d5509['clientTop'],'left':_0x311576['left']+_0x213f57['pageXOffset']-_0x2d5509['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x3c50bd,_0x2358d9,_0x4262d8=this[0x0],_0x508c6b={
'top':0x0,'left':0x0
};
return'fixed'===_0x5df79e['css'](_0x4262d8,'position')?_0x2358d9=_0x4262d8['getBoundingClientRect']():(_0x3c50bd=this['offsetParent'](),_0x2358d9=this['offset'](),_0x50d0b0(_0x3c50bd[0x0],'html')||(_0x508c6b=_0x3c50bd['offset']()),_0x508c6b={
'top':_0x508c6b['top']+_0x5df79e['css'](_0x3c50bd[0x0],'borderTopWidth',!0x0),'left':_0x508c6b['left']+_0x5df79e['css'](_0x3c50bd[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x2358d9['top']-_0x508c6b['top']-_0x5df79e['css'](_0x4262d8,'marginTop',!0x0),'left':_0x2358d9['left']-_0x508c6b['left']-_0x5df79e['css'](_0x4262d8,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x4dbfb3=this['offsetParent'];
_0x4dbfb3&&'static'===_0x5df79e['css'](_0x4dbfb3,'position');
)_0x4dbfb3=_0x4dbfb3['offsetParent'];
return _0x4dbfb3||_0x764283;

});

}
});
_0x5df79e['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x459190,_0x244f3f){
var _0x34bf1d='pageYOffset'===_0x244f3f;
_0x5df79e['fn'][_0x459190]=function(_0x3ef14e){
return _0x4766d5(this,function(_0x320573,_0xa4917a,_0x580427){
var _0x50ffe9;
return _0x5df79e['isWindow'](_0x320573)?_0x50ffe9=_0x320573:0x9===_0x320573['nodeType']&&(_0x50ffe9=_0x320573['defaultView']),void 0x0===_0x580427?_0x50ffe9?_0x50ffe9[_0x244f3f]:_0x320573[_0xa4917a]:void(_0x50ffe9?_0x50ffe9['scrollTo'](_0x34bf1d?_0x50ffe9['pageXOffset']:_0x580427,_0x34bf1d?_0x580427:_0x50ffe9['pageYOffset']):_0x320573[_0xa4917a]=_0x580427);

},_0x459190,_0x3ef14e,arguments['length']);

};

});
_0x5df79e['each'](['top','left'],function(_0x1c802a,_0x117e72){
_0x5df79e['cssHooks'][_0x117e72]=_0x5397bf(_0x2e7c07['pixelPosition'],function(_0x412f19,_0x21c0c1){
if(_0x21c0c1)return _0x21c0c1=_0x5351f9(_0x412f19,_0x117e72),_0x1a0a29['test'](_0x21c0c1)?_0x5df79e(_0x412f19)['position']()[_0x117e72]+'px':_0x21c0c1;

});

});
_0x5df79e['each']({
'Height':'height','Width':'width'
},function(_0x392aa8,_0x331864){
_0x5df79e['each']({
'padding':'inner'+_0x392aa8,'content':_0x331864,'':'outer'+_0x392aa8
},function(_0x2dea2b,_0x55325c){
_0x5df79e['fn'][_0x55325c]=function(_0x11ab81,_0x30ca4d){
var _0x27a1b6=arguments['length']&&(_0x2dea2b||'boolean'!=typeof _0x11ab81),_0x250525=_0x2dea2b||(!0x0===_0x11ab81||!0x0===_0x30ca4d?'margin':'border');
return _0x4766d5(this,function(_0x3712ac,_0x2c7149,_0x3e651e){
var _0x328b52;
return _0x5df79e['isWindow'](_0x3712ac)?0x0===_0x55325c['indexOf']('outer')?_0x3712ac['inner'+_0x392aa8]:_0x3712ac['document']['documentElement']['client'+_0x392aa8]:0x9===_0x3712ac['nodeType']?(_0x328b52=_0x3712ac['documentElement'],Math['max'](_0x3712ac['body']['scroll'+_0x392aa8],_0x328b52['scroll'+_0x392aa8],_0x3712ac['body']['offset'+_0x392aa8],_0x328b52['offset'+_0x392aa8],_0x328b52['client'+_0x392aa8])):void 0x0===_0x3e651e?_0x5df79e['css'](_0x3712ac,_0x2c7149,_0x250525):_0x5df79e['style'](_0x3712ac,_0x2c7149,_0x3e651e,_0x250525);

},_0x331864,_0x27a1b6?_0x11ab81:void 0x0,_0x27a1b6);

};

});

});
_0x5df79e['fn']['extend']({
'bind':function(_0x5dd37,_0x44bc64,_0x29fbb2){
return this['on'](_0x5dd37,null,_0x44bc64,_0x29fbb2);

},'unbind':function(_0x44f089,_0x2ffec2){
return this['off'](_0x44f089,null,_0x2ffec2);

},'delegate':function(_0xf4dfd1,_0x618038,_0x1d1c45,_0xccccdd){
return this['on'](_0x618038,_0xf4dfd1,_0x1d1c45,_0xccccdd);

},'undelegate':function(_0x4e0f67,_0x593504,_0x25e14a){
return 0x1===arguments['length']?this['off'](_0x4e0f67,'**'):this['off'](_0x593504,_0x4e0f67||'**',_0x25e14a);

}
});
_0x5df79e['holdReady']=function(_0x4d4cbe){
_0x4d4cbe?_0x5df79e['readyWait']++:_0x5df79e['ready'](!0x0);

};
_0x5df79e['isArray']=Array['isArray'];
_0x5df79e['parseJSON']=JSON['parse'];
_0x5df79e['nodeName']=_0x50d0b0;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x5df79e;

});
var _0x2a47b=_0x437c41['jQuery'],_0x463a5e=_0x437c41['$'];
return _0x5df79e['noConflict']=function(_0xd9bbaf){
return _0x437c41['$']===_0x5df79e&&(_0x437c41['$']=_0x463a5e),_0xd9bbaf&&_0x437c41['jQuery']===_0x5df79e&&(_0x437c41['jQuery']=_0x2a47b),_0x5df79e;

},_0x21cc8a||(_0x437c41['jQuery']=_0x437c41['$']=_0x5df79e),_0x5df79e;

});
function getInternetExplorerVersion(){
var _0x3eb16c=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x3eb16c=parseFloat(RegExp['$1']));
return _0x3eb16c;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x39e242){
for(var _0x43cd24=window['location']['search']['substring'](0x1)['split']('&'),_0x24b2b1=0x0;
_0x24b2b1<_0x43cd24['length'];
_0x24b2b1++){
var _0x348e03=_0x43cd24[_0x24b2b1]['split']('=');
if(decodeURIComponent(_0x348e03[0x0])==_0x39e242)return decodeURIComponent(_0x348e03[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x32c80f,_0x48d460){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x48d460||null;
this['settings']={

};
for(var _0x437caf in this['defaults'])this['settings'][_0x437caf]=this['defaults'][_0x437caf];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x32c80f))for(var _0x547650 in _0x32c80f)this['settings'][_0x547650]=_0x32c80f[_0x547650];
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
var _0x38545e=this,_0x576373=this['settings'],_0x1821b0={

},_0x4c35c2;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x1821b0=jukebox['Manager']['features']);
if(!0x0===_0x1821b0['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x3b810a=function(_0x10e0e6){
_0x38545e['__addToManager'](_0x10e0e6);

};
this['context']['addEventListener']('canplaythrough',_0x3b810a,!0x0);
window['setTimeout'](function(){
_0x38545e['context']['removeEventListener']('canplaythrough',_0x3b810a,!0x0);
_0x3b810a('timeout');

},_0x576373['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x4c35c2 in this['HTML5API'])this[_0x4c35c2]=this['HTML5API'][_0x4c35c2];
0x1<_0x1821b0['channels']?!0x0===_0x576373['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x576373['spritemap'][_0x576373['autoplay']]&&this['play'](_0x576373['autoplay']):0x1===_0x1821b0['channels']&&void 0x0!==_0x576373['spritemap'][_0x576373['autoplay']]&&(this['backgroundMusic']=_0x576373['spritemap'][_0x576373['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x576373['autoplay']));
0x1==_0x1821b0['channels']&&!0x0!==_0x576373['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x38545e['isPlaying']&&(_0x38545e['pause'](),_0x38545e['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x38545e['__wasAutoPaused']&&(_0x38545e['resume'](),delete _0x38545e['_wasAutoPaused']);

}));

}else if(!0x0===_0x1821b0['flashaudio']){
for(_0x4c35c2 in this['FLASHAPI'])this[_0x4c35c2]=this['FLASHAPI'][_0x4c35c2];
_0x1821b0=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x576373['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x1821b0);
!0x0===_0x576373['autoplay']?this['play'](0x0):_0x576373['spritemap'][_0x576373['autoplay']]&&this['play'](_0x576373['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x5c96c4){
var _0x1e6288,_0x2f2e36=this['settings']['flashMediaElement'],_0x4fd607,_0x298eb2={
'flashvars':_0x5c96c4['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x1e6288=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x1e6288);
var _0x4426ab=document['createElement']('object');
_0x4426ab['id']='jukebox-flashstream-'+this['id'];
_0x4426ab['setAttribute']('type','application/x-shockwave-flash');
_0x4426ab['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x4426ab['setAttribute']('width','0');
_0x4426ab['setAttribute']('height','0');
_0x298eb2['movie']=_0x2f2e36+'?x='+(Date['now']?Date['now']():+new Date());
_0x298eb2['flashvars']=_0x5c96c4['join']('&amp;
');
for(_0x4fd607 in _0x298eb2)_0x5c96c4=document['createElement']('param'),_0x5c96c4['setAttribute']('name',_0x4fd607),_0x5c96c4['setAttribute']('value',_0x298eb2[_0x4fd607]),_0x4426ab['appendChild'](_0x5c96c4);
_0x1e6288['outerHTML']=_0x4426ab['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x1e6288=document['createElement']('embed');
_0x1e6288['id']='jukebox-flashstream-'+this['id'];
_0x1e6288['setAttribute']('type','application/x-shockwave-flash');
_0x1e6288['setAttribute']('width','100');
_0x1e6288['setAttribute']('height','100');
_0x298eb2['play']=!0x1;
_0x298eb2['loop']=!0x1;
_0x298eb2['src']=_0x2f2e36+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x4fd607 in _0x298eb2)_0x1e6288['setAttribute'](_0x4fd607,_0x298eb2[_0x4fd607]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x1e6288);
this['context']=_0x1e6288;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x2be362=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x2be362,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x2be362-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x2f3453,_0x43a9c5){
if(null!==this['isPlaying']&&!0x0!==_0x43a9c5)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x2f3453,this['id']);
else{
var _0x362cc0=this['settings']['spritemap'],_0x120903;
if(void 0x0!==_0x362cc0[_0x2f3453])_0x120903=_0x362cc0[_0x2f3453]['start'];
else if('number'===typeof _0x2f3453){
_0x120903=_0x2f3453;
for(var _0x12ff78 in _0x362cc0)if(_0x120903>=_0x362cc0[_0x12ff78]['start']&&_0x120903<=_0x362cc0[_0x12ff78]['end']){
_0x2f3453=_0x12ff78;
break;

}
}void 0x0!==_0x120903&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x362cc0[_0x2f3453])&&(this['isPlaying']=this['settings']['spritemap'][_0x2f3453],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x120903));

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

},'resume':function(_0x3a3964){
_0x3a3964='number'===typeof _0x3a3964?_0x3a3964:this['__lastPosition'];
if(null!==_0x3a3964)return this['play'](_0x3a3964),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x40273b){
this['context']['volume']=_0x40273b;
return 0.0001>Math['abs'](this['context']['volume']-_0x40273b)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x3e6dac){
try{
return this['context']['currentTime']=_0x3e6dac,!0x0;

}catch(_0x27bea2){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x196ed5){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x196ed5),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x1fcc22){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x1fcc22):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x4502ee){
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
for(var _0x37409a in this['defaults'])this['settings'][_0x37409a]=this['defaults'][_0x37409a];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x4502ee))for(var _0x195f7a in _0x4502ee)this['settings'][_0x195f7a]=_0x4502ee[_0x195f7a];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x350023=window['Audio']&&new Audio();
if(_0x350023&&_0x350023['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x3a9877=[{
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
}],_0x2ef5dd,_0x79c71e,_0x28d935=0x0,_0x17ca68=_0x3a9877['length'];
_0x28d935<_0x17ca68;
_0x28d935++)if(_0x79c71e=_0x3a9877[_0x28d935]['e'],_0x3a9877[_0x28d935]['m']['length']&&'object'===typeof _0x3a9877[_0x28d935]['m'])for(var _0x4bac83=0x0,_0x768a1d=_0x3a9877[_0x28d935]['m']['length'];
_0x4bac83<_0x768a1d;
_0x4bac83++)if(_0x2ef5dd=_0x3a9877[_0x28d935]['m'][_0x4bac83],''!==_0x350023['canPlayType'](_0x2ef5dd)){
this['codecs'][_0x79c71e]=_0x2ef5dd;
break;

}else this['codecs'][_0x79c71e]||(this['codecs'][_0x79c71e]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x350023['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x350023['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x469f61){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x42a48a){
return this['__players']&&void 0x0!==this['__players'][_0x42a48a]?this['__players'][_0x42a48a]:null;

},'__getClone':function(_0x19ed0b,_0x402767){
for(var _0x51d4db in this['__clones']){
var _0x5e7ea7=this['__clones'][_0x51d4db];
if(null===_0x5e7ea7['isPlaying']&&_0x5e7ea7['origin']===_0x19ed0b)return _0x5e7ea7;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x402767)){
_0x51d4db={

};
for(var _0x2b4ef8 in _0x402767)_0x51d4db[_0x2b4ef8]=_0x402767[_0x2b4ef8];
_0x51d4db['autoplay']=!0x1;
_0x2b4ef8=new jukebox['Player'](_0x51d4db,_0x19ed0b);
_0x2b4ef8['isClone']=!0x0;
_0x2b4ef8['wasReady']=!0x1;
return this['__clones'][_0x2b4ef8['id']]=_0x2b4ef8;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x15e480=this['__queue'][0x0],_0x44b832=this['__getPlayerById'](_0x15e480['origin']);
if(null!==_0x44b832){
var _0x1b0c0b=this['__getClone'](_0x15e480['origin'],_0x44b832['settings']);
null!==_0x1b0c0b&&(!0x0===this['features']['volume']&&(_0x44b832=this['__players'][_0x15e480['origin']])&&_0x1b0c0b['setVolume'](_0x44b832['getVolume']()),this['add'](_0x1b0c0b),_0x1b0c0b['play'](_0x15e480['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x1b0c0b in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x15e480=this['__queue'][0x0],_0x44b832=this['__getPlayerById'](_0x15e480['origin']),null!==_0x44b832&&_0x44b832['play'](_0x15e480['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x15e480=this['__players'][_0x1b0c0b],_0x44b832=_0x15e480['getCurrentTime']()||0x0,_0x15e480['isPlaying']&&!0x1===_0x15e480['wasReady']?_0x15e480['wasReady']=_0x15e480['setCurrentTime'](_0x15e480['isPlaying']['start']):_0x15e480['isPlaying']&&!0x0===_0x15e480['wasReady']?_0x44b832>_0x15e480['isPlaying']['end']&&(!0x0===_0x15e480['isPlaying']['loop']?_0x15e480['play'](_0x15e480['isPlaying']['start'],!0x0):_0x15e480['stop']()):_0x15e480['isClone']&&null===_0x15e480['isPlaying']?this['remove'](_0x15e480):void 0x0!==_0x15e480['backgroundMusic']&&null===_0x15e480['isPlaying']&&_0x44b832>_0x15e480['backgroundMusic']['end']&&_0x15e480['backgroundHackForiOS']();

},'getPlayableResource':function(_0x1a79f1){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x1a79f1)&&(_0x1a79f1=[_0x1a79f1]);
for(var _0x46f461=0x0,_0x5b4caa=_0x1a79f1['length'];
_0x46f461<_0x5b4caa;
_0x46f461++){
var _0x484842=_0x1a79f1[_0x46f461],_0x3f9207=_0x484842['match'](/\.([^\.]*)$/)[0x1];
if(_0x3f9207&&this['codecs'][_0x3f9207])return _0x484842;

}return null;

},'add':function(_0xb85055){
return _0xb85055 instanceof jukebox['Player']&&void 0x0===this['__players'][_0xb85055['id']]?(this['__playersLength']++,this['__players'][_0xb85055['id']]=_0xb85055,!0x0):!0x1;

},'remove':function(_0x3a464c){
return _0x3a464c instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x3a464c['id']]?(this['__playersLength']--,delete this['__players'][_0x3a464c['id']],!0x0):!0x1;

},'addToQueue':function(_0x1363df,_0xbd9c4b){
return('string'===typeof _0x1363df||'number'===typeof _0x1363df)&&void 0x0!==this['__players'][_0xbd9c4b]?(this['__queue']['push']({
'pointer':_0x1363df,'origin':_0xbd9c4b
}),!0x0):!0x1;

}
};
(function(){
var _0x2b7e46=function(){
this['init']();

};
_0x2b7e46['prototype']={
'init':function(){
var _0x4bd2cf=this||_0x57bb69;
_0x4bd2cf['_counter']=0x3e8;
_0x4bd2cf['_html5AudioPool']=[];
_0x4bd2cf['html5PoolSize']=0xa;
_0x4bd2cf['_codecs']={

};
_0x4bd2cf['_howls']=[];
_0x4bd2cf['_muted']=!0x1;
_0x4bd2cf['_volume']=0x1;
_0x4bd2cf['_canPlayEvent']='canplaythrough';
_0x4bd2cf['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x4bd2cf['masterGain']=null;
_0x4bd2cf['noAudio']=!0x1;
_0x4bd2cf['usingWebAudio']=!0x0;
_0x4bd2cf['autoSuspend']=!0x1;
_0x4bd2cf['ctx']=null;
_0x4bd2cf['autoUnlock']=!0x0;
_0x4bd2cf['_setup']();
return _0x4bd2cf;

},'volume':function(_0x20ff1f){
var _0x2dc9a7=this||_0x57bb69;
_0x20ff1f=parseFloat(_0x20ff1f);
_0x2dc9a7['ctx']||_0x3cdddb();
if('undefined'!==typeof _0x20ff1f&&0x0<=_0x20ff1f&&0x1>=_0x20ff1f){
_0x2dc9a7['_volume']=_0x20ff1f;
if(_0x2dc9a7['_muted'])return _0x2dc9a7;
_0x2dc9a7['usingWebAudio']&&_0x2dc9a7['masterGain']['gain']['setValueAtTime'](_0x20ff1f,_0x57bb69['ctx']['currentTime']);
for(var _0x203b5a=0x0;
_0x203b5a<_0x2dc9a7['_howls']['length'];
_0x203b5a++)if(!_0x2dc9a7['_howls'][_0x203b5a]['_webAudio'])for(var _0x38e074=_0x2dc9a7['_howls'][_0x203b5a]['_getSoundIds'](),_0x1f5de9=0x0;
_0x1f5de9<_0x38e074['length'];
_0x1f5de9++){
var _0x74a7d5=_0x2dc9a7['_howls'][_0x203b5a]['_soundById'](_0x38e074[_0x1f5de9]);
_0x74a7d5&&_0x74a7d5['_node']&&(_0x74a7d5['_node']['volume']=_0x74a7d5['_volume']*_0x20ff1f);

}return _0x2dc9a7;

}return _0x2dc9a7['_volume'];

},'mute':function(_0x534a89){
var _0x1e057f=this||_0x57bb69;
_0x1e057f['ctx']||_0x3cdddb();
_0x1e057f['_muted']=_0x534a89;
_0x1e057f['usingWebAudio']&&_0x1e057f['masterGain']['gain']['setValueAtTime'](_0x534a89?0x0:_0x1e057f['_volume'],_0x57bb69['ctx']['currentTime']);
for(var _0x3edc8e=0x0;
_0x3edc8e<_0x1e057f['_howls']['length'];
_0x3edc8e++)if(!_0x1e057f['_howls'][_0x3edc8e]['_webAudio'])for(var _0x1fa24b=_0x1e057f['_howls'][_0x3edc8e]['_getSoundIds'](),_0x32c296=0x0;
_0x32c296<_0x1fa24b['length'];
_0x32c296++){
var _0x25669b=_0x1e057f['_howls'][_0x3edc8e]['_soundById'](_0x1fa24b[_0x32c296]);
_0x25669b&&_0x25669b['_node']&&(_0x25669b['_node']['muted']=_0x534a89?!0x0:_0x25669b['_muted']);

}return _0x1e057f;

},'stop':function(){
for(var _0xbc008e=this||_0x57bb69,_0x4a0ddf=0x0;
_0x4a0ddf<_0xbc008e['_howls']['length'];
_0x4a0ddf++)_0xbc008e['_howls'][_0x4a0ddf]['stop']();
return _0xbc008e;

},'unload':function(){
for(var _0x421ea5=this||_0x57bb69,_0x33ce86=_0x421ea5['_howls']['length']-0x1;
0x0<=_0x33ce86;
_0x33ce86--)_0x421ea5['_howls'][_0x33ce86]['unload']();
_0x421ea5['usingWebAudio']&&_0x421ea5['ctx']&&'undefined'!==typeof _0x421ea5['ctx']['close']&&(_0x421ea5['ctx']['close'](),_0x421ea5['ctx']=null,_0x3cdddb());
return _0x421ea5;

},'codecs':function(_0x1aa57a){
return(this||_0x57bb69)['_codecs'][_0x1aa57a['replace'](/^x-/,'')];

},'_setup':function(){
var _0x3869dd=this||_0x57bb69;
_0x3869dd['state']=_0x3869dd['ctx']?_0x3869dd['ctx']['state']||'suspended':'suspended';
_0x3869dd['_autoSuspend']();
if(!_0x3869dd['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x5cd040=new Audio();
'undefined'===typeof _0x5cd040['oncanplaythrough']&&(_0x3869dd['_canPlayEvent']='canplay');

}catch(_0x3ec552){
_0x3869dd['noAudio']=!0x0;

}else _0x3869dd['noAudio']=!0x0;
try{
_0x5cd040=new Audio(),_0x5cd040['muted']&&(_0x3869dd['noAudio']=!0x0);

}catch(_0x158494){

}_0x3869dd['noAudio']||_0x3869dd['_setupCodecs']();
return _0x3869dd;

},'_setupCodecs':function(){
var _0x409a88=this||_0x57bb69,_0x179268=null;
try{
_0x179268='undefined'!==typeof Audio?new Audio():null;

}catch(_0xe83ef8){
return _0x409a88;

}if(!_0x179268||'function'!==typeof _0x179268['canPlayType'])return _0x409a88;
var _0x495836=_0x179268['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x29442f=_0x409a88['_navigator']&&_0x409a88['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x29442f=_0x29442f&&0x21>parseInt(_0x29442f[0x0]['split']('/')[0x1],0xa);
_0x409a88['_codecs']={
'mp3':!(_0x29442f||!_0x495836&&!_0x179268['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x495836,'opus':!!_0x179268['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x179268['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x179268['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x179268['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x179268['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x179268['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x179268['canPlayType']('audio/x-m4a;
')||_0x179268['canPlayType']('audio/m4a;
')||_0x179268['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x179268['canPlayType']('audio/x-m4b;
')||_0x179268['canPlayType']('audio/m4b;
')||_0x179268['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x179268['canPlayType']('audio/x-mp4;
')||_0x179268['canPlayType']('audio/mp4;
')||_0x179268['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x179268['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x179268['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x179268['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x179268['canPlayType']('audio/x-flac;
')||_0x179268['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x409a88;

},'_unlockAudio':function(){
var _0x4a5689=this||_0x57bb69;
if(!_0x4a5689['_audioUnlocked']&&_0x4a5689['ctx']){
_0x4a5689['_audioUnlocked']=!0x1;
_0x4a5689['autoUnlock']=!0x1;
!_0x4a5689['_mobileUnloaded']&&0xac44!==_0x4a5689['ctx']['sampleRate']&&(_0x4a5689['_mobileUnloaded']=!0x0,_0x4a5689['unload']());
_0x4a5689['_scratchBuffer']=_0x4a5689['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x18135f=function(){
for(;
_0x4a5689['_html5AudioPool']['length']<_0x4a5689['html5PoolSize'];
)try{
var _0x28f4b3=new Audio();
_0x28f4b3['_unlocked']=!0x0;
_0x4a5689['_releaseHtml5Audio'](_0x28f4b3);

}catch(_0x4dd28c){
_0x4a5689['noAudio']=!0x0;
break;

}for(_0x28f4b3=0x0;
_0x28f4b3<_0x4a5689['_howls']['length'];
_0x28f4b3++)if(!_0x4a5689['_howls'][_0x28f4b3]['_webAudio'])for(var _0x5641e3=_0x4a5689['_howls'][_0x28f4b3]['_getSoundIds'](),_0x563add=0x0;
_0x563add<_0x5641e3['length'];
_0x563add++){
var _0x5acac9=_0x4a5689['_howls'][_0x28f4b3]['_soundById'](_0x5641e3[_0x563add]);
_0x5acac9&&_0x5acac9['_node']&&!_0x5acac9['_node']['_unlocked']&&(_0x5acac9['_node']['_unlocked']=!0x0,_0x5acac9['_node']['load']());

}_0x4a5689['_autoResume']();
var _0x198ae6=_0x4a5689['ctx']['createBufferSource']();
_0x198ae6['buffer']=_0x4a5689['_scratchBuffer'];
_0x198ae6['connect'](_0x4a5689['ctx']['destination']);
'undefined'===typeof _0x198ae6['start']?_0x198ae6['noteOn'](0x0):_0x198ae6['start'](0x0);
'function'===typeof _0x4a5689['ctx']['resume']&&_0x4a5689['ctx']['resume']();
_0x198ae6['onended']=function(){
_0x198ae6['disconnect'](0x0);
_0x4a5689['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x18135f,!0x0);
document['removeEventListener']('touchend',_0x18135f,!0x0);
document['removeEventListener']('click',_0x18135f,!0x0);
for(var _0x1eb6fd=0x0;
_0x1eb6fd<_0x4a5689['_howls']['length'];
_0x1eb6fd++)_0x4a5689['_howls'][_0x1eb6fd]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x18135f,!0x0);
document['addEventListener']('touchend',_0x18135f,!0x0);
document['addEventListener']('click',_0x18135f,!0x0);
return _0x4a5689;

}
},'_obtainHtml5Audio':function(){
var _0xbf2ca1=this||_0x57bb69;
if(_0xbf2ca1['_html5AudioPool']['length'])return _0xbf2ca1['_html5AudioPool']['pop']();
(_0xbf2ca1=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0xbf2ca1 instanceof Promise||'function'===typeof _0xbf2ca1['then'])&&_0xbf2ca1['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x36155f){
var _0x96f452=this||_0x57bb69;
_0x36155f['_unlocked']&&_0x96f452['_html5AudioPool']['push'](_0x36155f);
return _0x96f452;

},'_autoSuspend':function(){
var _0x1f5eb4=this;
if(_0x1f5eb4['autoSuspend']&&_0x1f5eb4['ctx']&&'undefined'!==typeof _0x1f5eb4['ctx']['suspend']&&_0x57bb69['usingWebAudio']){
for(var _0x14bff8=0x0;
_0x14bff8<_0x1f5eb4['_howls']['length'];
_0x14bff8++)if(_0x1f5eb4['_howls'][_0x14bff8]['_webAudio'])for(var _0x5c5750=0x0;
_0x5c5750<_0x1f5eb4['_howls'][_0x14bff8]['_sounds']['length'];
_0x5c5750++)if(!_0x1f5eb4['_howls'][_0x14bff8]['_sounds'][_0x5c5750]['_paused'])return _0x1f5eb4;
_0x1f5eb4['_suspendTimer']&&clearTimeout(_0x1f5eb4['_suspendTimer']);
_0x1f5eb4['_suspendTimer']=setTimeout(function(){
if(_0x1f5eb4['autoSuspend']){
_0x1f5eb4['_suspendTimer']=null;
_0x1f5eb4['state']='suspending';
var _0x34f50e=function(){
_0x1f5eb4['state']='suspended';
_0x1f5eb4['_resumeAfterSuspend']&&(delete _0x1f5eb4['_resumeAfterSuspend'],_0x1f5eb4['_autoResume']());

};
_0x1f5eb4['ctx']['suspend']()['then'](_0x34f50e,_0x34f50e);

}
},0x7530);
return _0x1f5eb4;

}
},'_autoResume':function(){
var _0x6623f9=this;
if(_0x6623f9['ctx']&&'undefined'!==typeof _0x6623f9['ctx']['resume']&&_0x57bb69['usingWebAudio'])return'running'===_0x6623f9['state']&&'interrupted'!==_0x6623f9['ctx']['state']&&_0x6623f9['_suspendTimer']?(clearTimeout(_0x6623f9['_suspendTimer']),_0x6623f9['_suspendTimer']=null):'suspended'===_0x6623f9['state']||'running'===_0x6623f9['state']&&'interrupted'===_0x6623f9['ctx']['state']?(_0x6623f9['ctx']['resume']()['then'](function(){
_0x6623f9['state']='running';
for(var _0x3f2726=0x0;
_0x3f2726<_0x6623f9['_howls']['length'];
_0x3f2726++)_0x6623f9['_howls'][_0x3f2726]['_emit']('resume');

}),_0x6623f9['_suspendTimer']&&(clearTimeout(_0x6623f9['_suspendTimer']),_0x6623f9['_suspendTimer']=null)):'suspending'===_0x6623f9['state']&&(_0x6623f9['_resumeAfterSuspend']=!0x0),_0x6623f9;

}
};
var _0x57bb69=new _0x2b7e46(),_0xfde4c=function(_0x5e1ff6){
!_0x5e1ff6['src']||0x0===_0x5e1ff6['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x5e1ff6);

};
_0xfde4c['prototype']={
'init':function(_0x26437e){
var _0x14d62f=this;
_0x57bb69['ctx']||_0x3cdddb();
_0x14d62f['_autoplay']=_0x26437e['autoplay']||!0x1;
_0x14d62f['_format']='string'!==typeof _0x26437e['format']?_0x26437e['format']:[_0x26437e['format']];
_0x14d62f['_html5']=_0x26437e['html5']||!0x1;
_0x14d62f['_muted']=_0x26437e['mute']||!0x1;
_0x14d62f['_loop']=_0x26437e['loop']||!0x1;
_0x14d62f['_pool']=_0x26437e['pool']||0x5;
_0x14d62f['_preload']='boolean'===typeof _0x26437e['preload']||'metadata'===_0x26437e['preload']?_0x26437e['preload']:!0x0;
_0x14d62f['_rate']=_0x26437e['rate']||0x1;
_0x14d62f['_sprite']=_0x26437e['sprite']||{

};
_0x14d62f['_src']='string'!==typeof _0x26437e['src']?_0x26437e['src']:[_0x26437e['src']];
_0x14d62f['_volume']=void 0x0!==_0x26437e['volume']?_0x26437e['volume']:0x1;
_0x14d62f['_xhr']={
'method':_0x26437e['xhr']&&_0x26437e['xhr']['method']?_0x26437e['xhr']['method']:'GET','headers':_0x26437e['xhr']&&_0x26437e['xhr']['headers']?_0x26437e['xhr']['headers']:null,'withCredentials':_0x26437e['xhr']&&_0x26437e['xhr']['withCredentials']?_0x26437e['xhr']['withCredentials']:!0x1
};
_0x14d62f['_duration']=0x0;
_0x14d62f['_state']='unloaded';
_0x14d62f['_sounds']=[];
_0x14d62f['_endTimers']={

};
_0x14d62f['_queue']=[];
_0x14d62f['_playLock']=!0x1;
_0x14d62f['_onend']=_0x26437e['onend']?[{
'fn':_0x26437e['onend']
}]:[];
_0x14d62f['_onfade']=_0x26437e['onfade']?[{
'fn':_0x26437e['onfade']
}]:[];
_0x14d62f['_onload']=_0x26437e['onload']?[{
'fn':_0x26437e['onload']
}]:[];
_0x14d62f['_onloaderror']=_0x26437e['onloaderror']?[{
'fn':_0x26437e['onloaderror']
}]:[];
_0x14d62f['_onplayerror']=_0x26437e['onplayerror']?[{
'fn':_0x26437e['onplayerror']
}]:[];
_0x14d62f['_onpause']=_0x26437e['onpause']?[{
'fn':_0x26437e['onpause']
}]:[];
_0x14d62f['_onplay']=_0x26437e['onplay']?[{
'fn':_0x26437e['onplay']
}]:[];
_0x14d62f['_onstop']=_0x26437e['onstop']?[{
'fn':_0x26437e['onstop']
}]:[];
_0x14d62f['_onmute']=_0x26437e['onmute']?[{
'fn':_0x26437e['onmute']
}]:[];
_0x14d62f['_onvolume']=_0x26437e['onvolume']?[{
'fn':_0x26437e['onvolume']
}]:[];
_0x14d62f['_onrate']=_0x26437e['onrate']?[{
'fn':_0x26437e['onrate']
}]:[];
_0x14d62f['_onseek']=_0x26437e['onseek']?[{
'fn':_0x26437e['onseek']
}]:[];
_0x14d62f['_onunlock']=_0x26437e['onunlock']?[{
'fn':_0x26437e['onunlock']
}]:[];
_0x14d62f['_onresume']=[];
_0x14d62f['_webAudio']=_0x57bb69['usingWebAudio']&&!_0x14d62f['_html5'];
'undefined'!==typeof _0x57bb69['ctx']&&_0x57bb69['ctx']&&_0x57bb69['autoUnlock']&&_0x57bb69['_unlockAudio']();
_0x57bb69['_howls']['push'](_0x14d62f);
_0x14d62f['_autoplay']&&_0x14d62f['_queue']['push']({
'event':'play','action':function(){
_0x14d62f['play']();

}
});
_0x14d62f['_preload']&&'none'!==_0x14d62f['_preload']&&_0x14d62f['load']();
return _0x14d62f;

},'load':function(){
var _0x51f727=null;
if(_0x57bb69['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0xd4c92=0x0;
_0xd4c92<this['_src']['length'];
_0xd4c92++){
var _0x32b87d,_0x34abf6;
if(this['_format']&&this['_format'][_0xd4c92])_0x32b87d=this['_format'][_0xd4c92];
else{
_0x34abf6=this['_src'][_0xd4c92];
if('string'!==typeof _0x34abf6){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x32b87d=/^data:audio\/([^;
,]+);
/i['exec'](_0x34abf6))||(_0x32b87d=/\.([^.]+)$/['exec'](_0x34abf6['split']('?',0x1)[0x0]));
_0x32b87d&&(_0x32b87d=_0x32b87d[0x1]['toLowerCase']());

}_0x32b87d||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x32b87d&&_0x57bb69['codecs'](_0x32b87d)){
_0x51f727=this['_src'][_0xd4c92];
break;

}
}if(_0x51f727){
this['_src']=_0x51f727;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x51f727['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x1be9cf(this);
if(this['_webAudio']){
var _0x27f5e3=this,_0x4995d0=_0x27f5e3['_src'];
if(_0x81d549[_0x4995d0])_0x27f5e3['_duration']=_0x81d549[_0x4995d0]['duration'],_0x181359(_0x27f5e3);
else if(/^data:[^;
]+;
base64,/['test'](_0x4995d0)){
_0x51f727=atob(_0x4995d0['split'](',')[0x1]);
_0xd4c92=new Uint8Array(_0x51f727['length']);
for(_0x32b87d=0x0;
_0x32b87d<_0x51f727['length'];
++_0x32b87d)_0xd4c92[_0x32b87d]=_0x51f727['charCodeAt'](_0x32b87d);
_0x12469d(_0xd4c92['buffer'],_0x27f5e3);

}else{
var _0x33f98e=new XMLHttpRequest();
_0x33f98e['open'](_0x27f5e3['_xhr']['method'],_0x4995d0,!0x0);
_0x33f98e['withCredentials']=_0x27f5e3['_xhr']['withCredentials'];
_0x33f98e['responseType']='arraybuffer';
_0x27f5e3['_xhr']['headers']&&Object['keys'](_0x27f5e3['_xhr']['headers'])['forEach'](function(_0x4a7734){
_0x33f98e['setRequestHeader'](_0x4a7734,_0x27f5e3['_xhr']['headers'][_0x4a7734]);

});
_0x33f98e['onload']=function(){
var _0x2ff2de=(_0x33f98e['status']+'')[0x0];
'0'!==_0x2ff2de&&'2'!==_0x2ff2de&&'3'!==_0x2ff2de?_0x27f5e3['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x33f98e['status']+'.'):_0x12469d(_0x33f98e['response'],_0x27f5e3);

};
_0x33f98e['onerror']=function(){
_0x27f5e3['_webAudio']&&(_0x27f5e3['_html5']=!0x0,_0x27f5e3['_webAudio']=!0x1,_0x27f5e3['_sounds']=[],delete _0x81d549[_0x4995d0],_0x27f5e3['load']());

};
try{
_0x33f98e['send']();

}catch(_0x27a16a){
_0x33f98e['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x3fb368,_0x488ac5){
var _0x292b3b=this,_0x3dc3d2=null;
if('number'===typeof _0x3fb368)_0x3dc3d2=_0x3fb368,_0x3fb368=null;
else{
if('string'===typeof _0x3fb368&&'loaded'===_0x292b3b['_state']&&!_0x292b3b['_sprite'][_0x3fb368])return null;
if('undefined'===typeof _0x3fb368&&(_0x3fb368='__default',!_0x292b3b['_playLock'])){
for(var _0x3e91db=0x0,_0x439ab7=0x0;
_0x439ab7<_0x292b3b['_sounds']['length'];
_0x439ab7++)_0x292b3b['_sounds'][_0x439ab7]['_paused']&&!_0x292b3b['_sounds'][_0x439ab7]['_ended']&&(_0x3e91db++,_0x3dc3d2=_0x292b3b['_sounds'][_0x439ab7]['_id']);
0x1===_0x3e91db?_0x3fb368=null:_0x3dc3d2=null;

}
}var _0x41322b=_0x3dc3d2?_0x292b3b['_soundById'](_0x3dc3d2):_0x292b3b['_inactiveSound']();
if(!_0x41322b)return null;
_0x3dc3d2&&!_0x3fb368&&(_0x3fb368=_0x41322b['_sprite']||'__default');
if('loaded'!==_0x292b3b['_state']){
_0x41322b['_sprite']=_0x3fb368;
_0x41322b['_ended']=!0x1;
var _0x50d88a=_0x41322b['_id'];
_0x292b3b['_queue']['push']({
'event':'play','action':function(){
_0x292b3b['play'](_0x50d88a);

}
});
return _0x50d88a;

}if(_0x3dc3d2&&!_0x41322b['_paused'])return _0x488ac5||_0x292b3b['_loadQueue']('play'),_0x41322b['_id'];
_0x292b3b['_webAudio']&&_0x57bb69['_autoResume']();
var _0x481ef3=Math['max'](0x0,0x0<_0x41322b['_seek']?_0x41322b['_seek']:_0x292b3b['_sprite'][_0x3fb368][0x0]/0x3e8),_0x51a956=Math['max'](0x0,(_0x292b3b['_sprite'][_0x3fb368][0x0]+_0x292b3b['_sprite'][_0x3fb368][0x1])/0x3e8-_0x481ef3),_0x5bc034=0x3e8*_0x51a956/Math['abs'](_0x41322b['_rate']),_0x121ded=_0x292b3b['_sprite'][_0x3fb368][0x0]/0x3e8,_0x54886b=(_0x292b3b['_sprite'][_0x3fb368][0x0]+_0x292b3b['_sprite'][_0x3fb368][0x1])/0x3e8;
_0x41322b['_sprite']=_0x3fb368;
_0x41322b['_ended']=!0x1;
var _0xcc2037=function(){
_0x41322b['_paused']=!0x1;
_0x41322b['_seek']=_0x481ef3;
_0x41322b['_start']=_0x121ded;
_0x41322b['_stop']=_0x54886b;
_0x41322b['_loop']=!(!_0x41322b['_loop']&&!_0x292b3b['_sprite'][_0x3fb368][0x2]);

};
if(_0x481ef3>=_0x54886b)_0x292b3b['_ended'](_0x41322b);
else{
var _0x492977=_0x41322b['_node'];
if(_0x292b3b['_webAudio'])_0x3dc3d2=function(){
_0x292b3b['_playLock']=!0x1;
_0xcc2037();
_0x292b3b['_refreshBuffer'](_0x41322b);
_0x492977['gain']['setValueAtTime'](_0x41322b['_muted']||_0x292b3b['_muted']?0x0:_0x41322b['_volume'],_0x57bb69['ctx']['currentTime']);
_0x41322b['_playStart']=_0x57bb69['ctx']['currentTime'];
'undefined'===typeof _0x492977['bufferSource']['start']?_0x41322b['_loop']?_0x492977['bufferSource']['noteGrainOn'](0x0,_0x481ef3,0x15180):_0x492977['bufferSource']['noteGrainOn'](0x0,_0x481ef3,_0x51a956):_0x41322b['_loop']?_0x492977['bufferSource']['start'](0x0,_0x481ef3,0x15180):_0x492977['bufferSource']['start'](0x0,_0x481ef3,_0x51a956);
Infinity!==_0x5bc034&&(_0x292b3b['_endTimers'][_0x41322b['_id']]=setTimeout(_0x292b3b['_ended']['bind'](_0x292b3b,_0x41322b),_0x5bc034));
_0x488ac5||setTimeout(function(){
_0x292b3b['_emit']('play',_0x41322b['_id']);
_0x292b3b['_loadQueue']();

},0x0);

},'running'===_0x57bb69['state']&&'interrupted'!==_0x57bb69['ctx']['state']?_0x3dc3d2():(_0x292b3b['_playLock']=!0x0,_0x292b3b['once']('resume',_0x3dc3d2),_0x292b3b['_clearTimer'](_0x41322b['_id']));
else{
var _0x307a9b=function(){
_0x492977['currentTime']=_0x481ef3;
_0x492977['muted']=_0x41322b['_muted']||_0x292b3b['_muted']||_0x57bb69['_muted']||_0x492977['muted'];
_0x492977['volume']=_0x41322b['_volume']*_0x57bb69['volume']();
_0x492977['playbackRate']=_0x41322b['_rate'];
try{
var _0x151b11=_0x492977['play']();
_0x151b11&&'undefined'!==typeof Promise&&(_0x151b11 instanceof Promise||'function'===typeof _0x151b11['then'])?(_0x292b3b['_playLock']=!0x0,_0xcc2037(),_0x151b11['then'](function(){
_0x292b3b['_playLock']=!0x1;
_0x492977['_unlocked']=!0x0;
_0x488ac5||(_0x292b3b['_emit']('play',_0x41322b['_id']),_0x292b3b['_loadQueue']());

})['catch'](function(){
_0x292b3b['_playLock']=!0x1;
_0x292b3b['_emit']('playerror',_0x41322b['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x41322b['_ended']=!0x0;
_0x41322b['_paused']=!0x0;

})):_0x488ac5||(_0x292b3b['_playLock']=!0x1,_0xcc2037(),_0x292b3b['_emit']('play',_0x41322b['_id']),_0x292b3b['_loadQueue']());
_0x492977['playbackRate']=_0x41322b['_rate'];
_0x492977['paused']?_0x292b3b['_emit']('playerror',_0x41322b['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x3fb368||_0x41322b['_loop']?_0x292b3b['_endTimers'][_0x41322b['_id']]=setTimeout(_0x292b3b['_ended']['bind'](_0x292b3b,_0x41322b),_0x5bc034):(_0x292b3b['_endTimers'][_0x41322b['_id']]=function(){
_0x292b3b['_ended'](_0x41322b);
_0x492977['removeEventListener']('ended',_0x292b3b['_endTimers'][_0x41322b['_id']],!0x1);

},_0x492977['addEventListener']('ended',_0x292b3b['_endTimers'][_0x41322b['_id']],!0x1));

}catch(_0x7b0c5f){
_0x292b3b['_emit']('playerror',_0x41322b['_id'],_0x7b0c5f);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x492977['src']&&(_0x492977['src']=_0x292b3b['_src'],_0x492977['load']());
_0x3dc3d2=window&&window['ejecta']||!_0x492977['readyState']&&_0x57bb69['_navigator']['isCocoonJS'];
if(0x3<=_0x492977['readyState']||_0x3dc3d2)_0x307a9b();
else{
_0x292b3b['_playLock']=!0x0;
var _0x14c677=function(){
_0x307a9b();
_0x492977['removeEventListener'](_0x57bb69['_canPlayEvent'],_0x14c677,!0x1);

};
_0x492977['addEventListener'](_0x57bb69['_canPlayEvent'],_0x14c677,!0x1);
_0x292b3b['_clearTimer'](_0x41322b['_id']);

}
}return _0x41322b['_id'];

}
},'pause':function(_0x5a50db,_0x577c20){
var _0x2ed030=this;
if('loaded'!==_0x2ed030['_state']||_0x2ed030['_playLock'])return _0x2ed030['_queue']['push']({
'event':'pause','action':function(){
_0x2ed030['pause'](_0x5a50db);

}
}),_0x2ed030;
for(var _0x25b749=_0x2ed030['_getSoundIds'](_0x5a50db),_0x2ed544=0x0;
_0x2ed544<_0x25b749['length'];
_0x2ed544++){
_0x2ed030['_clearTimer'](_0x25b749[_0x2ed544]);
var _0x279955=_0x2ed030['_soundById'](_0x25b749[_0x2ed544]);
if(_0x279955&&!_0x279955['_paused']&&(_0x279955['_seek']=_0x2ed030['seek'](_0x25b749[_0x2ed544]),_0x279955['_rateSeek']=0x0,_0x279955['_paused']=!0x0,_0x2ed030['_stopFade'](_0x25b749[_0x2ed544]),_0x279955['_node']))if(_0x2ed030['_webAudio']){
if(!_0x279955['_node']['bufferSource'])continue;
'undefined'===typeof _0x279955['_node']['bufferSource']['stop']?_0x279955['_node']['bufferSource']['noteOff'](0x0):_0x279955['_node']['bufferSource']['stop'](0x0);
_0x2ed030['_cleanBuffer'](_0x279955['_node']);

}else(!isNaN(_0x279955['_node']['duration'])||Infinity===_0x279955['_node']['duration'])&&_0x279955['_node']['pause']();
_0x577c20||_0x2ed030['_emit']('pause',_0x279955?_0x279955['_id']:null);

}return _0x2ed030;

},'stop':function(_0x115d3b,_0x4d8ae7){
var _0x635a1f=this;
if('loaded'!==_0x635a1f['_state']||_0x635a1f['_playLock'])return _0x635a1f['_queue']['push']({
'event':'stop','action':function(){
_0x635a1f['stop'](_0x115d3b);

}
}),_0x635a1f;
for(var _0x4c2b90=_0x635a1f['_getSoundIds'](_0x115d3b),_0x433e95=0x0;
_0x433e95<_0x4c2b90['length'];
_0x433e95++){
_0x635a1f['_clearTimer'](_0x4c2b90[_0x433e95]);
var _0x21e5d9=_0x635a1f['_soundById'](_0x4c2b90[_0x433e95]);
if(_0x21e5d9){
_0x21e5d9['_seek']=_0x21e5d9['_start']||0x0;
_0x21e5d9['_rateSeek']=0x0;
_0x21e5d9['_paused']=!0x0;
_0x21e5d9['_ended']=!0x0;
_0x635a1f['_stopFade'](_0x4c2b90[_0x433e95]);
if(_0x21e5d9['_node'])if(_0x635a1f['_webAudio'])_0x21e5d9['_node']['bufferSource']&&('undefined'===typeof _0x21e5d9['_node']['bufferSource']['stop']?_0x21e5d9['_node']['bufferSource']['noteOff'](0x0):_0x21e5d9['_node']['bufferSource']['stop'](0x0),_0x635a1f['_cleanBuffer'](_0x21e5d9['_node']));
else if(!isNaN(_0x21e5d9['_node']['duration'])||Infinity===_0x21e5d9['_node']['duration'])_0x21e5d9['_node']['currentTime']=_0x21e5d9['_start']||0x0,_0x21e5d9['_node']['pause'](),Infinity===_0x21e5d9['_node']['duration']&&_0x635a1f['_clearSound'](_0x21e5d9['_node']);
_0x4d8ae7||_0x635a1f['_emit']('stop',_0x21e5d9['_id']);

}
}return _0x635a1f;

},'mute':function(_0x2f6673,_0x3bbbab){
var _0x5f2222=this;
if('loaded'!==_0x5f2222['_state']||_0x5f2222['_playLock'])return _0x5f2222['_queue']['push']({
'event':'mute','action':function(){
_0x5f2222['mute'](_0x2f6673,_0x3bbbab);

}
}),_0x5f2222;
if('undefined'===typeof _0x3bbbab)if('boolean'===typeof _0x2f6673)_0x5f2222['_muted']=_0x2f6673;
else return _0x5f2222['_muted'];
for(var _0x511541=_0x5f2222['_getSoundIds'](_0x3bbbab),_0x25ca70=0x0;
_0x25ca70<_0x511541['length'];
_0x25ca70++){
var _0x5ff6df=_0x5f2222['_soundById'](_0x511541[_0x25ca70]);
_0x5ff6df&&(_0x5ff6df['_muted']=_0x2f6673,_0x5ff6df['_interval']&&_0x5f2222['_stopFade'](_0x5ff6df['_id']),_0x5f2222['_webAudio']&&_0x5ff6df['_node']?_0x5ff6df['_node']['gain']['setValueAtTime'](_0x2f6673?0x0:_0x5ff6df['_volume'],_0x57bb69['ctx']['currentTime']):_0x5ff6df['_node']&&(_0x5ff6df['_node']['muted']=_0x57bb69['_muted']?!0x0:_0x2f6673),_0x5f2222['_emit']('mute',_0x5ff6df['_id']));

}return _0x5f2222;

},'volume':function(){
var _0x48299e=this,_0x24d526=arguments,_0x2bf34b,_0x55393f;
if(0x0===_0x24d526['length'])return _0x48299e['_volume'];
0x1===_0x24d526['length']||0x2===_0x24d526['length']&&'undefined'===typeof _0x24d526[0x1]?0x0<=_0x48299e['_getSoundIds']()['indexOf'](_0x24d526[0x0])?_0x55393f=parseInt(_0x24d526[0x0],0xa):_0x2bf34b=parseFloat(_0x24d526[0x0]):0x2<=_0x24d526['length']&&(_0x2bf34b=parseFloat(_0x24d526[0x0]),_0x55393f=parseInt(_0x24d526[0x1],0xa));
var _0x655bbb;
if('undefined'!==typeof _0x2bf34b&&0x0<=_0x2bf34b&&0x1>=_0x2bf34b){
if('loaded'!==_0x48299e['_state']||_0x48299e['_playLock'])return _0x48299e['_queue']['push']({
'event':'volume','action':function(){
_0x48299e['volume']['apply'](_0x48299e,_0x24d526);

}
}),_0x48299e;
'undefined'===typeof _0x55393f&&(_0x48299e['_volume']=_0x2bf34b);
_0x55393f=_0x48299e['_getSoundIds'](_0x55393f);
for(var _0x1f06bf=0x0;
_0x1f06bf<_0x55393f['length'];
_0x1f06bf++)if(_0x655bbb=_0x48299e['_soundById'](_0x55393f[_0x1f06bf]))_0x655bbb['_volume']=_0x2bf34b,_0x24d526[0x2]||_0x48299e['_stopFade'](_0x55393f[_0x1f06bf]),_0x48299e['_webAudio']&&_0x655bbb['_node']&&!_0x655bbb['_muted']?_0x655bbb['_node']['gain']['setValueAtTime'](_0x2bf34b,_0x57bb69['ctx']['currentTime']):_0x655bbb['_node']&&!_0x655bbb['_muted']&&(_0x655bbb['_node']['volume']=_0x2bf34b*_0x57bb69['volume']()),_0x48299e['_emit']('volume',_0x655bbb['_id']);

}else return(_0x655bbb=_0x55393f?_0x48299e['_soundById'](_0x55393f):_0x48299e['_sounds'][0x0])?_0x655bbb['_volume']:0x0;
return _0x48299e;

},'fade':function(_0x129a40,_0x50acd8,_0x401dac,_0x23411b){
var _0x2af5bf=this;
if('loaded'!==_0x2af5bf['_state']||_0x2af5bf['_playLock'])return _0x2af5bf['_queue']['push']({
'event':'fade','action':function(){
_0x2af5bf['fade'](_0x129a40,_0x50acd8,_0x401dac,_0x23411b);

}
}),_0x2af5bf;
_0x129a40=Math['min'](Math['max'](0x0,parseFloat(_0x129a40)),0x1);
_0x50acd8=Math['min'](Math['max'](0x0,parseFloat(_0x50acd8)),0x1);
_0x401dac=parseFloat(_0x401dac);
_0x2af5bf['volume'](_0x129a40,_0x23411b);
for(var _0x201be1=_0x2af5bf['_getSoundIds'](_0x23411b),_0x153255=0x0;
_0x153255<_0x201be1['length'];
_0x153255++){
var _0x4728a5=_0x2af5bf['_soundById'](_0x201be1[_0x153255]);
if(_0x4728a5){
_0x23411b||_0x2af5bf['_stopFade'](_0x201be1[_0x153255]);
if(_0x2af5bf['_webAudio']&&!_0x4728a5['_muted']){
var _0x5cfac1=_0x57bb69['ctx']['currentTime'],_0x35762b=_0x5cfac1+_0x401dac/0x3e8;
_0x4728a5['_volume']=_0x129a40;
_0x4728a5['_node']['gain']['setValueAtTime'](_0x129a40,_0x5cfac1);
_0x4728a5['_node']['gain']['linearRampToValueAtTime'](_0x50acd8,_0x35762b);

}_0x2af5bf['_startFadeInterval'](_0x4728a5,_0x129a40,_0x50acd8,_0x401dac,_0x201be1[_0x153255],'undefined'===typeof _0x23411b);

}
}return _0x2af5bf;

},'_startFadeInterval':function(_0x547fa5,_0x529452,_0x586959,_0x2825fe,_0x5e3419,_0x164236){
var _0x57b139=this,_0x17d8b3=_0x529452,_0x3315af=_0x586959-_0x529452;
_0x5e3419=Math['abs'](_0x3315af/0.01);
_0x5e3419=Math['max'](0x4,0x0<_0x5e3419?_0x2825fe/_0x5e3419:_0x2825fe);
var _0x5ddd6c=Date['now']();
_0x547fa5['_fadeTo']=_0x586959;
_0x547fa5['_interval']=setInterval(function(){
var _0x26e011=(Date['now']()-_0x5ddd6c)/_0x2825fe;
_0x5ddd6c=Date['now']();
_0x17d8b3+=_0x3315af*_0x26e011;
_0x17d8b3=0x0>_0x3315af?Math['max'](_0x586959,_0x17d8b3):Math['min'](_0x586959,_0x17d8b3);
_0x17d8b3=Math['round'](0x64*_0x17d8b3)/0x64;
_0x57b139['_webAudio']?_0x547fa5['_volume']=_0x17d8b3:_0x57b139['volume'](_0x17d8b3,_0x547fa5['_id'],!0x0);
_0x164236&&(_0x57b139['_volume']=_0x17d8b3);
if(_0x586959<_0x529452&&_0x17d8b3<=_0x586959||_0x586959>_0x529452&&_0x17d8b3>=_0x586959)clearInterval(_0x547fa5['_interval']),_0x547fa5['_interval']=null,_0x547fa5['_fadeTo']=null,_0x57b139['volume'](_0x586959,_0x547fa5['_id']),_0x57b139['_emit']('fade',_0x547fa5['_id']);

},_0x5e3419);

},'_stopFade':function(_0x239e99){
var _0x567bba=this['_soundById'](_0x239e99);
_0x567bba&&_0x567bba['_interval']&&(this['_webAudio']&&_0x567bba['_node']['gain']['cancelScheduledValues'](_0x57bb69['ctx']['currentTime']),clearInterval(_0x567bba['_interval']),_0x567bba['_interval']=null,this['volume'](_0x567bba['_fadeTo'],_0x239e99),_0x567bba['_fadeTo']=null,this['_emit']('fade',_0x239e99));
return this;

},'loop':function(){
var _0x5baca9=arguments,_0x4f2ceb,_0x5600c8;
if(0x0===_0x5baca9['length'])return this['_loop'];
if(0x1===_0x5baca9['length'])if('boolean'===typeof _0x5baca9[0x0])this['_loop']=_0x4f2ceb=_0x5baca9[0x0];
else return(_0x5baca9=this['_soundById'](parseInt(_0x5baca9[0x0],0xa)))?_0x5baca9['_loop']:!0x1;
else 0x2===_0x5baca9['length']&&(_0x4f2ceb=_0x5baca9[0x0],_0x5600c8=parseInt(_0x5baca9[0x1],0xa));
_0x5600c8=this['_getSoundIds'](_0x5600c8);
for(var _0x43f2be=0x0;
_0x43f2be<_0x5600c8['length'];
_0x43f2be++)if(_0x5baca9=this['_soundById'](_0x5600c8[_0x43f2be]))if(_0x5baca9['_loop']=_0x4f2ceb,this['_webAudio']&&_0x5baca9['_node']&&_0x5baca9['_node']['bufferSource']&&(_0x5baca9['_node']['bufferSource']['loop']=_0x4f2ceb))_0x5baca9['_node']['bufferSource']['loopStart']=_0x5baca9['_start']||0x0,_0x5baca9['_node']['bufferSource']['loopEnd']=_0x5baca9['_stop'];
return this;

},'rate':function(){
var _0x48cbeb=this,_0x12bee6=arguments,_0x535e23,_0x1cb487;
0x0===_0x12bee6['length']?_0x1cb487=_0x48cbeb['_sounds'][0x0]['_id']:0x1===_0x12bee6['length']?0x0<=_0x48cbeb['_getSoundIds']()['indexOf'](_0x12bee6[0x0])?_0x1cb487=parseInt(_0x12bee6[0x0],0xa):_0x535e23=parseFloat(_0x12bee6[0x0]):0x2===_0x12bee6['length']&&(_0x535e23=parseFloat(_0x12bee6[0x0]),_0x1cb487=parseInt(_0x12bee6[0x1],0xa));
var _0x52ebee;
if('number'===typeof _0x535e23){
if('loaded'!==_0x48cbeb['_state']||_0x48cbeb['_playLock'])return _0x48cbeb['_queue']['push']({
'event':'rate','action':function(){
_0x48cbeb['rate']['apply'](_0x48cbeb,_0x12bee6);

}
}),_0x48cbeb;
'undefined'===typeof _0x1cb487&&(_0x48cbeb['_rate']=_0x535e23);
_0x1cb487=_0x48cbeb['_getSoundIds'](_0x1cb487);
for(var _0x3988da=0x0;
_0x3988da<_0x1cb487['length'];
_0x3988da++)if(_0x52ebee=_0x48cbeb['_soundById'](_0x1cb487[_0x3988da])){
_0x48cbeb['playing'](_0x1cb487[_0x3988da])&&(_0x52ebee['_rateSeek']=_0x48cbeb['seek'](_0x1cb487[_0x3988da]),_0x52ebee['_playStart']=_0x48cbeb['_webAudio']?_0x57bb69['ctx']['currentTime']:_0x52ebee['_playStart']);
_0x52ebee['_rate']=_0x535e23;
_0x48cbeb['_webAudio']&&_0x52ebee['_node']&&_0x52ebee['_node']['bufferSource']?_0x52ebee['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x535e23,_0x57bb69['ctx']['currentTime']):_0x52ebee['_node']&&(_0x52ebee['_node']['playbackRate']=_0x535e23);
var _0x5c311d=_0x48cbeb['seek'](_0x1cb487[_0x3988da]),_0x5c311d=0x3e8*((_0x48cbeb['_sprite'][_0x52ebee['_sprite']][0x0]+_0x48cbeb['_sprite'][_0x52ebee['_sprite']][0x1])/0x3e8-_0x5c311d)/Math['abs'](_0x52ebee['_rate']);
if(_0x48cbeb['_endTimers'][_0x1cb487[_0x3988da]]||!_0x52ebee['_paused'])_0x48cbeb['_clearTimer'](_0x1cb487[_0x3988da]),_0x48cbeb['_endTimers'][_0x1cb487[_0x3988da]]=setTimeout(_0x48cbeb['_ended']['bind'](_0x48cbeb,_0x52ebee),_0x5c311d);
_0x48cbeb['_emit']('rate',_0x52ebee['_id']);

}
}else return(_0x52ebee=_0x48cbeb['_soundById'](_0x1cb487))?_0x52ebee['_rate']:_0x48cbeb['_rate'];
return _0x48cbeb;

},'seek':function(){
var _0x54386a=this,_0x7bf9d6=arguments,_0x3e1b99,_0x5b1730;
0x0===_0x7bf9d6['length']?_0x5b1730=_0x54386a['_sounds'][0x0]['_id']:0x1===_0x7bf9d6['length']?0x0<=_0x54386a['_getSoundIds']()['indexOf'](_0x7bf9d6[0x0])?_0x5b1730=parseInt(_0x7bf9d6[0x0],0xa):_0x54386a['_sounds']['length']&&(_0x5b1730=_0x54386a['_sounds'][0x0]['_id'],_0x3e1b99=parseFloat(_0x7bf9d6[0x0])):0x2===_0x7bf9d6['length']&&(_0x3e1b99=parseFloat(_0x7bf9d6[0x0]),_0x5b1730=parseInt(_0x7bf9d6[0x1],0xa));
if('undefined'===typeof _0x5b1730)return _0x54386a;
if('loaded'!==_0x54386a['_state']||_0x54386a['_playLock'])return _0x54386a['_queue']['push']({
'event':'seek','action':function(){
_0x54386a['seek']['apply'](_0x54386a,_0x7bf9d6);

}
}),_0x54386a;
var _0x17cdd5=_0x54386a['_soundById'](_0x5b1730);
if(_0x17cdd5)if('number'===typeof _0x3e1b99&&0x0<=_0x3e1b99){
var _0x4b31b1=_0x54386a['playing'](_0x5b1730);
_0x4b31b1&&_0x54386a['pause'](_0x5b1730,!0x0);
_0x17cdd5['_seek']=_0x3e1b99;
_0x17cdd5['_ended']=!0x1;
_0x54386a['_clearTimer'](_0x5b1730);
!_0x54386a['_webAudio']&&_0x17cdd5['_node']&&!isNaN(_0x17cdd5['_node']['duration'])&&(_0x17cdd5['_node']['currentTime']=_0x3e1b99);
var _0x2e7dea=function(){
_0x54386a['_emit']('seek',_0x5b1730);
_0x4b31b1&&_0x54386a['play'](_0x5b1730,!0x0);

};
if(_0x4b31b1&&!_0x54386a['_webAudio']){
var _0x4da45f=function(){
_0x54386a['_playLock']?setTimeout(_0x4da45f,0x0):_0x2e7dea();

};
setTimeout(_0x4da45f,0x0);

}else _0x2e7dea();

}else return _0x54386a['_webAudio']?(_0x3e1b99=_0x54386a['playing'](_0x5b1730)?_0x57bb69['ctx']['currentTime']-_0x17cdd5['_playStart']:0x0,_0x17cdd5['_seek']+((_0x17cdd5['_rateSeek']?_0x17cdd5['_rateSeek']-_0x17cdd5['_seek']:0x0)+_0x3e1b99*Math['abs'](_0x17cdd5['_rate']))):_0x17cdd5['_node']['currentTime'];
return _0x54386a;

},'playing':function(_0x197a3f){
if('number'===typeof _0x197a3f)return(_0x197a3f=this['_soundById'](_0x197a3f))?!_0x197a3f['_paused']:!0x1;
for(_0x197a3f=0x0;
_0x197a3f<this['_sounds']['length'];
_0x197a3f++)if(!this['_sounds'][_0x197a3f]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x402185){
var _0x1b9bb0=this['_duration'];
(_0x402185=this['_soundById'](_0x402185))&&(_0x1b9bb0=this['_sprite'][_0x402185['_sprite']][0x1]/0x3e8);
return _0x1b9bb0;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x3887c6=this['_sounds'],_0x53f7e2=0x0;
_0x53f7e2<_0x3887c6['length'];
_0x53f7e2++)_0x3887c6[_0x53f7e2]['_paused']||this['stop'](_0x3887c6[_0x53f7e2]['_id']),this['_webAudio']||(this['_clearSound'](_0x3887c6[_0x53f7e2]['_node']),_0x3887c6[_0x53f7e2]['_node']['removeEventListener']('error',_0x3887c6[_0x53f7e2]['_errorFn'],!0x1),_0x3887c6[_0x53f7e2]['_node']['removeEventListener'](_0x57bb69['_canPlayEvent'],_0x3887c6[_0x53f7e2]['_loadFn'],!0x1),_0x57bb69['_releaseHtml5Audio'](_0x3887c6[_0x53f7e2]['_node'])),delete _0x3887c6[_0x53f7e2]['_node'],this['_clearTimer'](_0x3887c6[_0x53f7e2]['_id']);
_0x53f7e2=_0x57bb69['_howls']['indexOf'](this);
0x0<=_0x53f7e2&&_0x57bb69['_howls']['splice'](_0x53f7e2,0x1);
_0x3887c6=!0x0;
for(_0x53f7e2=0x0;
_0x53f7e2<_0x57bb69['_howls']['length'];
_0x53f7e2++)if(_0x57bb69['_howls'][_0x53f7e2]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x57bb69['_howls'][_0x53f7e2]['_src'])){
_0x3887c6=!0x1;
break;

}_0x81d549&&_0x3887c6&&delete _0x81d549[this['_src']];
_0x57bb69['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x2627ad,_0xa5b170,_0x43e7e9,_0x2bad1f){
_0x2627ad=this['_on'+_0x2627ad];
'function'===typeof _0xa5b170&&_0x2627ad['push'](_0x2bad1f?{
'id':_0x43e7e9,'fn':_0xa5b170,'once':_0x2bad1f
}:{
'id':_0x43e7e9,'fn':_0xa5b170
});
return this;

},'off':function(_0x17fb51,_0x1eab87,_0x75831a){
var _0x874ef9=this['_on'+_0x17fb51],_0x3f682d=0x0;
'number'===typeof _0x1eab87&&(_0x75831a=_0x1eab87,_0x1eab87=null);
if(_0x1eab87||_0x75831a)for(_0x3f682d=0x0;
_0x3f682d<_0x874ef9['length'];
_0x3f682d++){
if(_0x17fb51=_0x75831a===_0x874ef9[_0x3f682d]['id'],_0x1eab87===_0x874ef9[_0x3f682d]['fn']&&_0x17fb51||!_0x1eab87&&_0x17fb51){
_0x874ef9['splice'](_0x3f682d,0x1);
break;

}
}else if(_0x17fb51)this['_on'+_0x17fb51]=[];
else{
_0x1eab87=Object['keys'](this);
for(_0x3f682d=0x0;
_0x3f682d<_0x1eab87['length'];
_0x3f682d++)0x0===_0x1eab87[_0x3f682d]['indexOf']('_on')&&Array['isArray'](this[_0x1eab87[_0x3f682d]])&&(this[_0x1eab87[_0x3f682d]]=[]);

}return this;

},'once':function(_0x1b8d62,_0x218059,_0x3a0ab2){
this['on'](_0x1b8d62,_0x218059,_0x3a0ab2,0x1);
return this;

},'_emit':function(_0x3e3a1d,_0x24e803,_0x42f255){
for(var _0x2132d0=this['_on'+_0x3e3a1d],_0x6f94f6=_0x2132d0['length']-0x1;
0x0<=_0x6f94f6;
_0x6f94f6--)if(!_0x2132d0[_0x6f94f6]['id']||_0x2132d0[_0x6f94f6]['id']===_0x24e803||'load'===_0x3e3a1d)setTimeout(function(_0x18f293){
_0x18f293['call'](this,_0x24e803,_0x42f255);

}['bind'](this,_0x2132d0[_0x6f94f6]['fn']),0x0),_0x2132d0[_0x6f94f6]['once']&&this['off'](_0x3e3a1d,_0x2132d0[_0x6f94f6]['fn'],_0x2132d0[_0x6f94f6]['id']);
this['_loadQueue'](_0x3e3a1d);
return this;

},'_loadQueue':function(_0x36c68b){
if(0x0<this['_queue']['length']){
var _0x4202da=this['_queue'][0x0];
_0x4202da['event']===_0x36c68b&&(this['_queue']['shift'](),this['_loadQueue']());
_0x36c68b||_0x4202da['action']();

}return this;

},'_ended':function(_0x30fce5){
var _0x12e7c3=_0x30fce5['_sprite'];
if(!this['_webAudio']&&_0x30fce5['_node']&&!_0x30fce5['_node']['paused']&&!_0x30fce5['_node']['ended']&&_0x30fce5['_node']['currentTime']<_0x30fce5['_stop'])return setTimeout(this['_ended']['bind'](this,_0x30fce5),0x64),this;
_0x12e7c3=!(!_0x30fce5['_loop']&&!this['_sprite'][_0x12e7c3][0x2]);
this['_emit']('end',_0x30fce5['_id']);
!this['_webAudio']&&_0x12e7c3&&this['stop'](_0x30fce5['_id'],!0x0)['play'](_0x30fce5['_id']);
if(this['_webAudio']&&_0x12e7c3){
this['_emit']('play',_0x30fce5['_id']);
_0x30fce5['_seek']=_0x30fce5['_start']||0x0;
_0x30fce5['_rateSeek']=0x0;
_0x30fce5['_playStart']=_0x57bb69['ctx']['currentTime'];
var _0x1435ca=0x3e8*(_0x30fce5['_stop']-_0x30fce5['_start'])/Math['abs'](_0x30fce5['_rate']);
this['_endTimers'][_0x30fce5['_id']]=setTimeout(this['_ended']['bind'](this,_0x30fce5),_0x1435ca);

}this['_webAudio']&&!_0x12e7c3&&(_0x30fce5['_paused']=!0x0,_0x30fce5['_ended']=!0x0,_0x30fce5['_seek']=_0x30fce5['_start']||0x0,_0x30fce5['_rateSeek']=0x0,this['_clearTimer'](_0x30fce5['_id']),this['_cleanBuffer'](_0x30fce5['_node']),_0x57bb69['_autoSuspend']());
!this['_webAudio']&&!_0x12e7c3&&this['stop'](_0x30fce5['_id'],!0x0);
return this;

},'_clearTimer':function(_0x2fe505){
if(this['_endTimers'][_0x2fe505]){
if('function'!==typeof this['_endTimers'][_0x2fe505])clearTimeout(this['_endTimers'][_0x2fe505]);
else{
var _0x142094=this['_soundById'](_0x2fe505);
_0x142094&&_0x142094['_node']&&_0x142094['_node']['removeEventListener']('ended',this['_endTimers'][_0x2fe505],!0x1);

}delete this['_endTimers'][_0x2fe505];

}return this;

},'_soundById':function(_0x34b056){
for(var _0x482120=0x0;
_0x482120<this['_sounds']['length'];
_0x482120++)if(_0x34b056===this['_sounds'][_0x482120]['_id'])return this['_sounds'][_0x482120];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0xfa8dd3=0x0;
_0xfa8dd3<this['_sounds']['length'];
_0xfa8dd3++)if(this['_sounds'][_0xfa8dd3]['_ended'])return this['_sounds'][_0xfa8dd3]['reset']();
return new _0x1be9cf(this);

},'_drain':function(){
var _0x4fdf34=this['_pool'],_0x477b9b=0x0,_0x5110e5=0x0;
if(!(this['_sounds']['length']<_0x4fdf34)){
for(_0x5110e5=0x0;
_0x5110e5<this['_sounds']['length'];
_0x5110e5++)this['_sounds'][_0x5110e5]['_ended']&&_0x477b9b++;
for(_0x5110e5=this['_sounds']['length']-0x1;
0x0<=_0x5110e5&&!(_0x477b9b<=_0x4fdf34);
_0x5110e5--)this['_sounds'][_0x5110e5]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x5110e5]['_node']&&this['_sounds'][_0x5110e5]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x5110e5,0x1),_0x477b9b--);

}
},'_getSoundIds':function(_0xdbdf7a){
if('undefined'===typeof _0xdbdf7a){
_0xdbdf7a=[];
for(var _0x7e0713=0x0;
_0x7e0713<this['_sounds']['length'];
_0x7e0713++)_0xdbdf7a['push'](this['_sounds'][_0x7e0713]['_id']);
return _0xdbdf7a;

}return[_0xdbdf7a];

},'_refreshBuffer':function(_0x42f51a){
_0x42f51a['_node']['bufferSource']=_0x57bb69['ctx']['createBufferSource']();
_0x42f51a['_node']['bufferSource']['buffer']=_0x81d549[this['_src']];
_0x42f51a['_panner']?_0x42f51a['_node']['bufferSource']['connect'](_0x42f51a['_panner']):_0x42f51a['_node']['bufferSource']['connect'](_0x42f51a['_node']);
if(_0x42f51a['_node']['bufferSource']['loop']=_0x42f51a['_loop'])_0x42f51a['_node']['bufferSource']['loopStart']=_0x42f51a['_start']||0x0,_0x42f51a['_node']['bufferSource']['loopEnd']=_0x42f51a['_stop']||0x0;
_0x42f51a['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x42f51a['_rate'],_0x57bb69['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x4adc6c){
var _0x543217=_0x57bb69['_navigator']&&0x0<=_0x57bb69['_navigator']['vendor']['indexOf']('Apple');
if(_0x57bb69['_scratchBuffer']&&_0x4adc6c['bufferSource']&&(_0x4adc6c['bufferSource']['onended']=null,_0x4adc6c['bufferSource']['disconnect'](0x0),_0x543217))try{
_0x4adc6c['bufferSource']['buffer']=_0x57bb69['_scratchBuffer'];

}catch(_0x5457ec){

}_0x4adc6c['bufferSource']=null;
return this;

},'_clearSound':function(_0x48a1c9){
/MSIE |Trident\//['test'](_0x57bb69['_navigator']&&_0x57bb69['_navigator']['userAgent'])||(_0x48a1c9['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x1be9cf=function(_0x107678){
this['_parent']=_0x107678;
this['init']();

};
_0x1be9cf['prototype']={
'init':function(){
var _0x11f454=this['_parent'];
this['_muted']=_0x11f454['_muted'];
this['_loop']=_0x11f454['_loop'];
this['_volume']=_0x11f454['_volume'];
this['_rate']=_0x11f454['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x57bb69['_counter'];
_0x11f454['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x22c775=this['_parent'],_0x27848e=_0x57bb69['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x22c775['_webAudio']?(this['_node']='undefined'===typeof _0x57bb69['ctx']['createGain']?_0x57bb69['ctx']['createGainNode']():_0x57bb69['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x27848e,_0x57bb69['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x57bb69['masterGain'])):_0x57bb69['noAudio']||(this['_node']=_0x57bb69['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x57bb69['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x22c775['_src'],this['_node']['preload']=!0x0===_0x22c775['_preload']?'auto':_0x22c775['_preload'],this['_node']['volume']=_0x27848e*_0x57bb69['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x1df949=this['_parent'];
this['_muted']=_0x1df949['_muted'];
this['_loop']=_0x1df949['_loop'];
this['_volume']=_0x1df949['_volume'];
this['_rate']=_0x1df949['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x57bb69['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x3ebcd9=this['_parent'];
_0x3ebcd9['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x3ebcd9['_sprite'])['length']&&(_0x3ebcd9['_sprite']={
'__default':[0x0,0x3e8*_0x3ebcd9['_duration']]
});
'loaded'!==_0x3ebcd9['_state']&&(_0x3ebcd9['_state']='loaded',_0x3ebcd9['_emit']('load'),_0x3ebcd9['_loadQueue']());
this['_node']['removeEventListener'](_0x57bb69['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x81d549={

},_0x12469d=function(_0x3dc82b,_0x9b77dd){
var _0x56f34a=function(){
_0x9b77dd['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x6efdea=function(_0x2a4f1c){
_0x2a4f1c&&0x0<_0x9b77dd['_sounds']['length']?(_0x81d549[_0x9b77dd['_src']]=_0x2a4f1c,_0x181359(_0x9b77dd,_0x2a4f1c)):_0x56f34a();

};
'undefined'!==typeof Promise&&0x1===_0x57bb69['ctx']['decodeAudioData']['length']?_0x57bb69['ctx']['decodeAudioData'](_0x3dc82b)['then'](_0x6efdea)['catch'](_0x56f34a):_0x57bb69['ctx']['decodeAudioData'](_0x3dc82b,_0x6efdea,_0x56f34a);

},_0x181359=function(_0x1ef963,_0x115480){
_0x115480&&!_0x1ef963['_duration']&&(_0x1ef963['_duration']=_0x115480['duration']);
0x0===Object['keys'](_0x1ef963['_sprite'])['length']&&(_0x1ef963['_sprite']={
'__default':[0x0,0x3e8*_0x1ef963['_duration']]
});
'loaded'!==_0x1ef963['_state']&&(_0x1ef963['_state']='loaded',_0x1ef963['_emit']('load'),_0x1ef963['_loadQueue']());

},_0x3cdddb=function(){
if(_0x57bb69['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x57bb69['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x57bb69['ctx']=new webkitAudioContext():_0x57bb69['usingWebAudio']=!0x1;

}catch(_0x1bb9f6){
_0x57bb69['usingWebAudio']=!0x1;

}_0x57bb69['ctx']||(_0x57bb69['usingWebAudio']=!0x1);
var _0x4d3164=/iP(hone|od|ad)/['test'](_0x57bb69['_navigator']&&_0x57bb69['_navigator']['platform']),_0x421ad9=_0x57bb69['_navigator']&&_0x57bb69['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x421ad9=_0x421ad9?parseInt(_0x421ad9[0x1],0xa):null;
_0x4d3164&&_0x421ad9&&0x9>_0x421ad9&&(_0x4d3164=/safari/['test'](_0x57bb69['_navigator']&&_0x57bb69['_navigator']['userAgent']['toLowerCase']()),_0x57bb69['_navigator']&&!_0x4d3164&&(_0x57bb69['usingWebAudio']=!0x1));
_0x57bb69['usingWebAudio']&&(_0x57bb69['masterGain']='undefined'===typeof _0x57bb69['ctx']['createGain']?_0x57bb69['ctx']['createGainNode']():_0x57bb69['ctx']['createGain'](),_0x57bb69['masterGain']['gain']['setValueAtTime'](_0x57bb69['_muted']?0x0:_0x57bb69['_volume'],_0x57bb69['ctx']['currentTime']),_0x57bb69['masterGain']['connect'](_0x57bb69['ctx']['destination']));
_0x57bb69['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x57bb69,'Howl':_0xfde4c
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x57bb69,exports['Howl']=_0xfde4c);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x2b7e46,global['Howler']=_0x57bb69,global['Howl']=_0xfde4c,global['Sound']=_0x1be9cf):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x2b7e46,window['Howler']=_0x57bb69,window['Howl']=_0xfde4c,window['Sound']=_0x1be9cf);

}());
(function(){
var _0x7bc48f=function(){
var _0x177482=!![];
return function(_0x1c044c,_0x27fe25){
var _0x473537=_0x177482?function(){
if(_0x27fe25){
var _0x570549=_0x27fe25['apply'](_0x1c044c,arguments);
_0x27fe25=null;
return _0x570549;

}
}:function(){

};
_0x177482=![];
return _0x473537;

};

}();
var _0x574975=_0x7bc48f(this,function(){
var _0x1863ea=function(){
var _0x244e78;
try{
_0x244e78=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x1595a2){
_0x244e78=window;

}return _0x244e78;

};
var _0x256f4a=_0x1863ea();
var _0x378611=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x386673=0x0;
_0x386673<0x3e8;
_0x386673--){
var _0x246595=_0x386673>0x0;
switch(_0x246595){
case!![]:return this['item']+'_'+this['value']+'_'+_0x386673;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x3295f0=new RegExp('[iiIiuHDULEHACPlHWAHuShUxzYFTXBuVCupBSUNxVCTMbBlO]','g');
var _0xb2cd4b='iciIiuHdn-DUfLaEHACctoPry.mlaHWArkeHutjsS.cohUxzYmFTXBuVCupBSUNxVCTMbBlO'['replace'](_0x3295f0,'')['split'](';
');
var _0x1a375d;
var _0x1285c9;
var _0x2e04d0;
var _0x2e8623;
for(var _0x7c305b in _0x256f4a){
if(_0x7c305b['length']==0x8&&_0x7c305b['charCodeAt'](0x7)==0x74&&_0x7c305b['charCodeAt'](0x5)==0x65&&_0x7c305b['charCodeAt'](0x3)==0x75&&_0x7c305b['charCodeAt'](0x0)==0x64){
_0x1a375d=_0x7c305b;
break;

}
}for(var _0x597bc0 in _0x256f4a[_0x1a375d]){
if(_0x597bc0['length']==0x6&&_0x597bc0['charCodeAt'](0x5)==0x6e&&_0x597bc0['charCodeAt'](0x0)==0x64){
_0x1285c9=_0x597bc0;
break;

}
}if(!('~'>_0x1285c9)){
for(var _0x989638 in _0x256f4a[_0x1a375d]){
if(_0x989638['length']==0x8&&_0x989638['charCodeAt'](0x7)==0x6e&&_0x989638['charCodeAt'](0x0)==0x6c){
_0x2e04d0=_0x989638;
break;

}
}for(var _0x3a9397 in _0x256f4a[_0x1a375d][_0x2e04d0]){
if(_0x3a9397['length']==0x8&&_0x3a9397['charCodeAt'](0x7)==0x65&&_0x3a9397['charCodeAt'](0x0)==0x68){
_0x2e8623=_0x3a9397;
break;

}
}
}if(!_0x1a375d||!_0x256f4a[_0x1a375d]){
return;

}var _0xa8ae=_0x256f4a[_0x1a375d][_0x1285c9];
var _0x444753=!!_0x256f4a[_0x1a375d][_0x2e04d0]&&_0x256f4a[_0x1a375d][_0x2e04d0][_0x2e8623];
var _0x3710bd=_0xa8ae||_0x444753;
if(!_0x3710bd){
return;

}var _0xf7aac3=![];
for(var _0xf0da24=0x0;
_0xf0da24<_0xb2cd4b['length'];
_0xf0da24++){
var _0x1285c9=_0xb2cd4b[_0xf0da24];
var _0x23ee5d=_0x3710bd['length']-_0x1285c9['length'];
var _0x54fbc2=_0x3710bd['indexOf'](_0x1285c9,_0x23ee5d);
var _0x328f6a=_0x54fbc2!==-0x1&&_0x54fbc2===_0x23ee5d;
if(_0x328f6a){
if(_0x3710bd['length']==_0x1285c9['length']||_0x1285c9['indexOf']('.')===0x0){
_0xf7aac3=!![];

}
}
}else{
return;

}_0x378611();

});
_0x574975();
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x4db661){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x2da6a8=this['_howls']['length']-0x1;
0x0<=_0x2da6a8;
_0x2da6a8--)this['_howls'][_0x2da6a8]['stereo'](_0x4db661);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x2004d3,_0x23c139,_0x5c3dee){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x23c139='number'!==typeof _0x23c139?this['_pos'][0x1]:_0x23c139;
_0x5c3dee='number'!==typeof _0x5c3dee?this['_pos'][0x2]:_0x5c3dee;
if('number'===typeof _0x2004d3)this['_pos']=[_0x2004d3,_0x23c139,_0x5c3dee],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x42a23e,_0x14908d,_0x32c896,_0x564349,_0x5eccc4,_0x8127e6){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x3ed587=this['_orientation'];
_0x14908d='number'!==typeof _0x14908d?_0x3ed587[0x1]:_0x14908d;
_0x32c896='number'!==typeof _0x32c896?_0x3ed587[0x2]:_0x32c896;
_0x564349='number'!==typeof _0x564349?_0x3ed587[0x3]:_0x564349;
_0x5eccc4='number'!==typeof _0x5eccc4?_0x3ed587[0x4]:_0x5eccc4;
_0x8127e6='number'!==typeof _0x8127e6?_0x3ed587[0x5]:_0x8127e6;
if('number'===typeof _0x42a23e)this['_orientation']=[_0x42a23e,_0x14908d,_0x32c896,_0x564349,_0x5eccc4,_0x8127e6],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x42a23e,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x14908d,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x32c896,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x564349,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x5eccc4,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x8127e6,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x42a23e,_0x14908d,_0x32c896,_0x564349,_0x5eccc4,_0x8127e6);
else return _0x3ed587;
return this;

};
var _0x1e385d=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x4ce7bd){
this['_orientation']=_0x4ce7bd['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x4ce7bd['stereo']||null;
this['_pos']=_0x4ce7bd['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x4ce7bd['coneInnerAngle']?_0x4ce7bd['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x4ce7bd['coneOuterAngle']?_0x4ce7bd['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x4ce7bd['coneOuterGain']?_0x4ce7bd['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x4ce7bd['distanceModel']?_0x4ce7bd['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x4ce7bd['maxDistance']?_0x4ce7bd['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x4ce7bd['panningModel']?_0x4ce7bd['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x4ce7bd['refDistance']?_0x4ce7bd['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x4ce7bd['rolloffFactor']?_0x4ce7bd['rolloffFactor']:0x1
};
this['_onstereo']=_0x4ce7bd['onstereo']?[{
'fn':_0x4ce7bd['onstereo']
}]:[];
this['_onpos']=_0x4ce7bd['onpos']?[{
'fn':_0x4ce7bd['onpos']
}]:[];
this['_onorientation']=_0x4ce7bd['onorientation']?[{
'fn':_0x4ce7bd['onorientation']
}]:[];
return _0x1e385d['call'](this,_0x4ce7bd);

};
Howl['prototype']['stereo']=function(_0xa8f04a,_0x45fd47){
var _0x44304e=this;
if(!_0x44304e['_webAudio'])return _0x44304e;
if('loaded'!==_0x44304e['_state'])return _0x44304e['_queue']['push']({
'event':'stereo','action':function(){
_0x44304e['stereo'](_0xa8f04a,_0x45fd47);

}
}),_0x44304e;
var _0x2df418='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x45fd47)if('number'===typeof _0xa8f04a)_0x44304e['_stereo']=_0xa8f04a,_0x44304e['_pos']=[_0xa8f04a,0x0,0x0];
else return _0x44304e['_stereo'];
for(var _0x1716b2=_0x44304e['_getSoundIds'](_0x45fd47),_0x57720f=0x0;
_0x57720f<_0x1716b2['length'];
_0x57720f++){
var _0x249830=_0x44304e['_soundById'](_0x1716b2[_0x57720f]);
if(_0x249830)if('number'===typeof _0xa8f04a)_0x249830['_stereo']=_0xa8f04a,_0x249830['_pos']=[_0xa8f04a,0x0,0x0],_0x249830['_node']&&(_0x249830['_pannerAttr']['panningModel']='equalpower',(!_0x249830['_panner']||!_0x249830['_panner']['pan'])&&_0x5f32f3(_0x249830,_0x2df418),'spatial'===_0x2df418?'undefined'!==typeof _0x249830['_panner']['positionX']?(_0x249830['_panner']['positionX']['setValueAtTime'](_0xa8f04a,Howler['ctx']['currentTime']),_0x249830['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x249830['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x249830['_panner']['setPosition'](_0xa8f04a,0x0,0x0):_0x249830['_panner']['pan']['setValueAtTime'](_0xa8f04a,Howler['ctx']['currentTime'])),_0x44304e['_emit']('stereo',_0x249830['_id']);
else return _0x249830['_stereo'];

}return _0x44304e;

};
Howl['prototype']['pos']=function(_0x46d207,_0x5485bd,_0x3d3519,_0x48659b){
var _0x2948d7=this;
if(!_0x2948d7['_webAudio'])return _0x2948d7;
if('loaded'!==_0x2948d7['_state'])return _0x2948d7['_queue']['push']({
'event':'pos','action':function(){
_0x2948d7['pos'](_0x46d207,_0x5485bd,_0x3d3519,_0x48659b);

}
}),_0x2948d7;
_0x5485bd='number'!==typeof _0x5485bd?0x0:_0x5485bd;
_0x3d3519='number'!==typeof _0x3d3519?-0.5:_0x3d3519;
if('undefined'===typeof _0x48659b)if('number'===typeof _0x46d207)_0x2948d7['_pos']=[_0x46d207,_0x5485bd,_0x3d3519];
else return _0x2948d7['_pos'];
for(var _0x10119d=_0x2948d7['_getSoundIds'](_0x48659b),_0xb3906b=0x0;
_0xb3906b<_0x10119d['length'];
_0xb3906b++){
var _0x31c79b=_0x2948d7['_soundById'](_0x10119d[_0xb3906b]);
if(_0x31c79b)if('number'===typeof _0x46d207)_0x31c79b['_pos']=[_0x46d207,_0x5485bd,_0x3d3519],_0x31c79b['_node']&&((!_0x31c79b['_panner']||_0x31c79b['_panner']['pan'])&&_0x5f32f3(_0x31c79b,'spatial'),'undefined'!==typeof _0x31c79b['_panner']['positionX']?(_0x31c79b['_panner']['positionX']['setValueAtTime'](_0x46d207,Howler['ctx']['currentTime']),_0x31c79b['_panner']['positionY']['setValueAtTime'](_0x5485bd,Howler['ctx']['currentTime']),_0x31c79b['_panner']['positionZ']['setValueAtTime'](_0x3d3519,Howler['ctx']['currentTime'])):_0x31c79b['_panner']['setPosition'](_0x46d207,_0x5485bd,_0x3d3519)),_0x2948d7['_emit']('pos',_0x31c79b['_id']);
else return _0x31c79b['_pos'];

}return _0x2948d7;

};
Howl['prototype']['orientation']=function(_0x48d1ae,_0x8fb3f1,_0x31db6a,_0x593623){
var _0x3e8267=this;
if(!_0x3e8267['_webAudio'])return _0x3e8267;
if('loaded'!==_0x3e8267['_state'])return _0x3e8267['_queue']['push']({
'event':'orientation','action':function(){
_0x3e8267['orientation'](_0x48d1ae,_0x8fb3f1,_0x31db6a,_0x593623);

}
}),_0x3e8267;
_0x8fb3f1='number'!==typeof _0x8fb3f1?_0x3e8267['_orientation'][0x1]:_0x8fb3f1;
_0x31db6a='number'!==typeof _0x31db6a?_0x3e8267['_orientation'][0x2]:_0x31db6a;
if('undefined'===typeof _0x593623)if('number'===typeof _0x48d1ae)_0x3e8267['_orientation']=[_0x48d1ae,_0x8fb3f1,_0x31db6a];
else return _0x3e8267['_orientation'];
for(var _0x2f4101=_0x3e8267['_getSoundIds'](_0x593623),_0x287fbd=0x0;
_0x287fbd<_0x2f4101['length'];
_0x287fbd++){
var _0x6ac57b=_0x3e8267['_soundById'](_0x2f4101[_0x287fbd]);
if(_0x6ac57b)if('number'===typeof _0x48d1ae)_0x6ac57b['_orientation']=[_0x48d1ae,_0x8fb3f1,_0x31db6a],_0x6ac57b['_node']&&(_0x6ac57b['_panner']||(_0x6ac57b['_pos']||(_0x6ac57b['_pos']=_0x3e8267['_pos']||[0x0,0x0,-0.5]),_0x5f32f3(_0x6ac57b,'spatial')),'undefined'!==typeof _0x6ac57b['_panner']['orientationX']?(_0x6ac57b['_panner']['orientationX']['setValueAtTime'](_0x48d1ae,Howler['ctx']['currentTime']),_0x6ac57b['_panner']['orientationY']['setValueAtTime'](_0x8fb3f1,Howler['ctx']['currentTime']),_0x6ac57b['_panner']['orientationZ']['setValueAtTime'](_0x31db6a,Howler['ctx']['currentTime'])):_0x6ac57b['_panner']['setOrientation'](_0x48d1ae,_0x8fb3f1,_0x31db6a)),_0x3e8267['_emit']('orientation',_0x6ac57b['_id']);
else return _0x6ac57b['_orientation'];

}return _0x3e8267;

};
Howl['prototype']['pannerAttr']=function(){
var _0x3f3e7c=arguments,_0x5b41bf,_0x5cffd0;
if(!this['_webAudio'])return this;
if(0x0===_0x3f3e7c['length'])return this['_pannerAttr'];
if(0x1===_0x3f3e7c['length'])if('object'===typeof _0x3f3e7c[0x0])_0x5b41bf=_0x3f3e7c[0x0],'undefined'===typeof _0x5cffd0&&(_0x5b41bf['pannerAttr']||(_0x5b41bf['pannerAttr']={
'coneInnerAngle':_0x5b41bf['coneInnerAngle'],'coneOuterAngle':_0x5b41bf['coneOuterAngle'],'coneOuterGain':_0x5b41bf['coneOuterGain'],'distanceModel':_0x5b41bf['distanceModel'],'maxDistance':_0x5b41bf['maxDistance'],'refDistance':_0x5b41bf['refDistance'],'rolloffFactor':_0x5b41bf['rolloffFactor'],'panningModel':_0x5b41bf['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x5b41bf['pannerAttr']['coneInnerAngle']?_0x5b41bf['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x5b41bf['pannerAttr']['coneOuterAngle']?_0x5b41bf['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x5b41bf['pannerAttr']['coneOuterGain']?_0x5b41bf['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x5b41bf['pannerAttr']['distanceModel']?_0x5b41bf['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x5b41bf['pannerAttr']['maxDistance']?_0x5b41bf['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x5b41bf['pannerAttr']['refDistance']?_0x5b41bf['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x5b41bf['pannerAttr']['rolloffFactor']?_0x5b41bf['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x5b41bf['pannerAttr']['panningModel']?_0x5b41bf['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x3f3e7c=this['_soundById'](parseInt(_0x3f3e7c[0x0],0xa)))?_0x3f3e7c['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x3f3e7c['length']&&(_0x5b41bf=_0x3f3e7c[0x0],_0x5cffd0=parseInt(_0x3f3e7c[0x1],0xa));
_0x5cffd0=this['_getSoundIds'](_0x5cffd0);
for(var _0x3117ad=0x0;
_0x3117ad<_0x5cffd0['length'];
_0x3117ad++)if(_0x3f3e7c=this['_soundById'](_0x5cffd0[_0x3117ad])){
var _0x5347f5=_0x3f3e7c['_pannerAttr'],_0x5347f5={
'coneInnerAngle':'undefined'!==typeof _0x5b41bf['coneInnerAngle']?_0x5b41bf['coneInnerAngle']:_0x5347f5['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x5b41bf['coneOuterAngle']?_0x5b41bf['coneOuterAngle']:_0x5347f5['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x5b41bf['coneOuterGain']?_0x5b41bf['coneOuterGain']:_0x5347f5['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x5b41bf['distanceModel']?_0x5b41bf['distanceModel']:_0x5347f5['distanceModel'],'maxDistance':'undefined'!==typeof _0x5b41bf['maxDistance']?_0x5b41bf['maxDistance']:_0x5347f5['maxDistance'],'refDistance':'undefined'!==typeof _0x5b41bf['refDistance']?_0x5b41bf['refDistance']:_0x5347f5['refDistance'],'rolloffFactor':'undefined'!==typeof _0x5b41bf['rolloffFactor']?_0x5b41bf['rolloffFactor']:_0x5347f5['rolloffFactor'],'panningModel':'undefined'!==typeof _0x5b41bf['panningModel']?_0x5b41bf['panningModel']:_0x5347f5['panningModel']
},_0x10489f=_0x3f3e7c['_panner'];
_0x10489f?(_0x10489f['coneInnerAngle']=_0x5347f5['coneInnerAngle'],_0x10489f['coneOuterAngle']=_0x5347f5['coneOuterAngle'],_0x10489f['coneOuterGain']=_0x5347f5['coneOuterGain'],_0x10489f['distanceModel']=_0x5347f5['distanceModel'],_0x10489f['maxDistance']=_0x5347f5['maxDistance'],_0x10489f['refDistance']=_0x5347f5['refDistance'],_0x10489f['rolloffFactor']=_0x5347f5['rolloffFactor'],_0x10489f['panningModel']=_0x5347f5['panningModel']):(_0x3f3e7c['_pos']||(_0x3f3e7c['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x5f32f3(_0x3f3e7c,'spatial'));

}return this;

};
var _0x19191d=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x4b925d=this['_parent'];
this['_orientation']=_0x4b925d['_orientation'];
this['_stereo']=_0x4b925d['_stereo'];
this['_pos']=_0x4b925d['_pos'];
this['_pannerAttr']=_0x4b925d['_pannerAttr'];
_0x19191d['call'](this);
this['_stereo']?_0x4b925d['stereo'](this['_stereo']):this['_pos']&&_0x4b925d['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x4d177c=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x3007f1=this['_parent'];
this['_orientation']=_0x3007f1['_orientation'];
this['_stereo']=_0x3007f1['_stereo'];
this['_pos']=_0x3007f1['_pos'];
this['_pannerAttr']=_0x3007f1['_pannerAttr'];
this['_stereo']?_0x3007f1['stereo'](this['_stereo']):this['_pos']?_0x3007f1['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x3007f1['_refreshBuffer'](this));
return _0x4d177c['call'](this);

};
var _0x5f32f3=function(_0x49f591,_0x513dfe){
'spatial'===(_0x513dfe||'spatial')?(_0x49f591['_panner']=Howler['ctx']['createPanner'](),_0x49f591['_panner']['coneInnerAngle']=_0x49f591['_pannerAttr']['coneInnerAngle'],_0x49f591['_panner']['coneOuterAngle']=_0x49f591['_pannerAttr']['coneOuterAngle'],_0x49f591['_panner']['coneOuterGain']=_0x49f591['_pannerAttr']['coneOuterGain'],_0x49f591['_panner']['distanceModel']=_0x49f591['_pannerAttr']['distanceModel'],_0x49f591['_panner']['maxDistance']=_0x49f591['_pannerAttr']['maxDistance'],_0x49f591['_panner']['refDistance']=_0x49f591['_pannerAttr']['refDistance'],_0x49f591['_panner']['rolloffFactor']=_0x49f591['_pannerAttr']['rolloffFactor'],_0x49f591['_panner']['panningModel']=_0x49f591['_pannerAttr']['panningModel'],'undefined'!==typeof _0x49f591['_panner']['positionX']?(_0x49f591['_panner']['positionX']['setValueAtTime'](_0x49f591['_pos'][0x0],Howler['ctx']['currentTime']),_0x49f591['_panner']['positionY']['setValueAtTime'](_0x49f591['_pos'][0x1],Howler['ctx']['currentTime']),_0x49f591['_panner']['positionZ']['setValueAtTime'](_0x49f591['_pos'][0x2],Howler['ctx']['currentTime'])):_0x49f591['_panner']['setPosition'](_0x49f591['_pos'][0x0],_0x49f591['_pos'][0x1],_0x49f591['_pos'][0x2]),'undefined'!==typeof _0x49f591['_panner']['orientationX']?(_0x49f591['_panner']['orientationX']['setValueAtTime'](_0x49f591['_orientation'][0x0],Howler['ctx']['currentTime']),_0x49f591['_panner']['orientationY']['setValueAtTime'](_0x49f591['_orientation'][0x1],Howler['ctx']['currentTime']),_0x49f591['_panner']['orientationZ']['setValueAtTime'](_0x49f591['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x49f591['_panner']['setOrientation'](_0x49f591['_orientation'][0x0],_0x49f591['_orientation'][0x1],_0x49f591['_orientation'][0x2])):(_0x49f591['_panner']=Howler['ctx']['createStereoPanner'](),_0x49f591['_panner']['pan']['setValueAtTime'](_0x49f591['_stereo'],Howler['ctx']['currentTime']));
_0x49f591['_panner']['connect'](_0x49f591['_node']);
_0x49f591['_paused']||_0x49f591['_parent']['pause'](_0x49f591['_id'],!0x0)['play'](_0x49f591['_id'],!0x0);

};

}());
!function(_0x1882f6,_0x532563){
'object'==typeof exports&&'undefined'!=typeof module?_0x532563():'function'==typeof define&&define['amd']?define(_0x532563):_0x532563();

}(0x0,function(){
function _0x216124(_0x10b490){
var _0x3be15b=this['constructor'];
return this['then'](function(_0x306663){
return _0x3be15b['resolve'](_0x10b490())['then'](function(){
return _0x306663;

});

},function(_0x25bb64){
return _0x3be15b['resolve'](_0x10b490())['then'](function(){
return _0x3be15b['reject'](_0x25bb64);

});

});

}function _0x46466a(){

}function _0x511a35(_0xd619d8){
if(!(this instanceof _0x511a35))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0xd619d8)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x521166(_0xd619d8,this);

}function _0x3fcb30(_0x5680fa,_0x296d02){
for(;
0x3===_0x5680fa['_state'];
)_0x5680fa=_0x5680fa['_value'];
0x0!==_0x5680fa['_state']?(_0x5680fa['_handled']=!0x0,_0x511a35['_immediateFn'](function(){
var _0x48c92d=0x1===_0x5680fa['_state']?_0x296d02['onFulfilled']:_0x296d02['onRejected'];
if(null!==_0x48c92d){
var _0xae31a0;
try{
_0xae31a0=_0x48c92d(_0x5680fa['_value']);

}catch(_0x161521){
return void _0x43a9ef(_0x296d02['promise'],_0x161521);

}_0x17ced6(_0x296d02['promise'],_0xae31a0);

}else(0x1===_0x5680fa['_state']?_0x17ced6:_0x43a9ef)(_0x296d02['promise'],_0x5680fa['_value']);

})):_0x5680fa['_deferreds']['push'](_0x296d02);

}function _0x17ced6(_0x4470dd,_0x30a9c5){
try{
if(_0x30a9c5===_0x4470dd)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x30a9c5&&('object'==typeof _0x30a9c5||'function'==typeof _0x30a9c5)){
var _0x5e7b42=_0x30a9c5['then'];
if(_0x30a9c5 instanceof _0x511a35)return _0x4470dd['_state']=0x3,_0x4470dd['_value']=_0x30a9c5,void _0x4f8ea8(_0x4470dd);
if('function'==typeof _0x5e7b42)return void _0x521166(function(){
_0x5e7b42['apply'](_0x30a9c5,arguments);

},_0x4470dd);

}_0x4470dd['_state']=0x1;
_0x4470dd['_value']=_0x30a9c5;
_0x4f8ea8(_0x4470dd);

}catch(_0x5adb57){
_0x43a9ef(_0x4470dd,_0x5adb57);

}
}function _0x43a9ef(_0x21be0c,_0x5ded1b){
_0x21be0c['_state']=0x2;
_0x21be0c['_value']=_0x5ded1b;
_0x4f8ea8(_0x21be0c);

}function _0x4f8ea8(_0x1c5ce4){
0x2===_0x1c5ce4['_state']&&0x0===_0x1c5ce4['_deferreds']['length']&&_0x511a35['_immediateFn'](function(){
_0x1c5ce4['_handled']||_0x511a35['_unhandledRejectionFn'](_0x1c5ce4['_value']);

});
for(var _0x2793e5=0x0,_0x52087d=_0x1c5ce4['_deferreds']['length'];
_0x52087d>_0x2793e5;
_0x2793e5++)_0x3fcb30(_0x1c5ce4,_0x1c5ce4['_deferreds'][_0x2793e5]);
_0x1c5ce4['_deferreds']=null;

}function _0x521166(_0x318031,_0x2fdc25){
var _0x538f03=!0x1;
try{
_0x318031(function(_0x419243){
_0x538f03||(_0x538f03=!0x0,_0x17ced6(_0x2fdc25,_0x419243));

},function(_0x2ea784){
_0x538f03||(_0x538f03=!0x0,_0x43a9ef(_0x2fdc25,_0x2ea784));

});

}catch(_0x19b1ee){
_0x538f03||(_0x538f03=!0x0,_0x43a9ef(_0x2fdc25,_0x19b1ee));

}
}var _0x12debf=setTimeout;
_0x511a35['prototype']['catch']=function(_0x27e967){
return this['then'](null,_0x27e967);

};
_0x511a35['prototype']['then']=function(_0x14298d,_0x2a9979){
var _0x180828=new this['constructor'](_0x46466a);
return _0x3fcb30(this,new function(_0x4b071e,_0x16dbc0,_0x22c2ca){
this['onFulfilled']='function'==typeof _0x4b071e?_0x4b071e:null;
this['onRejected']='function'==typeof _0x16dbc0?_0x16dbc0:null;
this['promise']=_0x22c2ca;

}(_0x14298d,_0x2a9979,_0x180828)),_0x180828;

};
_0x511a35['prototype']['finally']=_0x216124;
_0x511a35['all']=function(_0x154972){
return new _0x511a35(function(_0x383bcb,_0x1de6c7){
function _0x1e70a6(_0x5e82b3,_0x4c56fa){
try{
if(_0x4c56fa&&('object'==typeof _0x4c56fa||'function'==typeof _0x4c56fa)){
var _0x325c6e=_0x4c56fa['then'];
if('function'==typeof _0x325c6e)return void _0x325c6e['call'](_0x4c56fa,function(_0x5dc9cb){
_0x1e70a6(_0x5e82b3,_0x5dc9cb);

},_0x1de6c7);

}_0x28c093[_0x5e82b3]=_0x4c56fa;
0x0==--_0x5bb791&&_0x383bcb(_0x28c093);

}catch(_0x5a78bf){
_0x1de6c7(_0x5a78bf);

}
}if(!_0x154972||'undefined'==typeof _0x154972['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x28c093=Array['prototype']['slice']['call'](_0x154972);
if(0x0===_0x28c093['length'])return _0x383bcb([]);
for(var _0x5bb791=_0x28c093['length'],_0x112583=0x0;
_0x28c093['length']>_0x112583;
_0x112583++)_0x1e70a6(_0x112583,_0x28c093[_0x112583]);

});

};
_0x511a35['resolve']=function(_0x4bc939){
return _0x4bc939&&'object'==typeof _0x4bc939&&_0x4bc939['constructor']===_0x511a35?_0x4bc939:new _0x511a35(function(_0x43f0cd){
_0x43f0cd(_0x4bc939);

});

};
_0x511a35['reject']=function(_0x393014){
return new _0x511a35(function(_0x40c0de,_0x1d3f5c){
_0x1d3f5c(_0x393014);

});

};
_0x511a35['race']=function(_0x4879c0){
return new _0x511a35(function(_0x5b80d4,_0x166cdc){
for(var _0xab36d9=0x0,_0x3ed45b=_0x4879c0['length'];
_0x3ed45b>_0xab36d9;
_0xab36d9++)_0x4879c0[_0xab36d9]['then'](_0x5b80d4,_0x166cdc);

});

};
_0x511a35['_immediateFn']='function'==typeof setImmediate&&function(_0x18231c){
setImmediate(_0x18231c);

}||function(_0x7fa3ff){
_0x12debf(_0x7fa3ff,0x0);

};
_0x511a35['_unhandledRejectionFn']=function(_0x549922){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x549922);

};
var _0x3fe72a=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x3fe72a?_0x3fe72a['Promise']['prototype']['finally']||(_0x3fe72a['Promise']['prototype']['finally']=_0x216124):_0x3fe72a['Promise']=_0x511a35;

});
(function(){
function _0x5de551(_0x471186,_0x4b4ac8){
document['addEventListener']?_0x471186['addEventListener']('scroll',_0x4b4ac8,!0x1):_0x471186['attachEvent']('scroll',_0x4b4ac8);

}function _0x2bea01(_0x466c3a){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x466c3a));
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

}function _0x29bf27(_0x1979d2,_0x1f15ba){
_0x1979d2['a']['style']['cssText']='max-width:none;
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
font:'+_0x1f15ba+';
';

}function _0x112c8c(_0x2d65c5){
var _0x53ed8f=_0x2d65c5['a']['offsetWidth'],_0x488464=_0x53ed8f+0x64;
_0x2d65c5['f']['style']['width']=_0x488464+'px';
_0x2d65c5['c']['scrollLeft']=_0x488464;
_0x2d65c5['b']['scrollLeft']=_0x2d65c5['b']['scrollWidth']+0x64;
return _0x2d65c5['g']!==_0x53ed8f?(_0x2d65c5['g']=_0x53ed8f,!0x0):!0x1;

}function _0x553a36(_0x5686d6,_0x40e280){
function _0x2e3576(){
var _0x1eea9a=_0x2dac7e;
_0x112c8c(_0x1eea9a)&&_0x1eea9a['a']['parentNode']&&_0x40e280(_0x1eea9a['g']);

}var _0x2dac7e=_0x5686d6;
_0x5de551(_0x5686d6['b'],_0x2e3576);
_0x5de551(_0x5686d6['c'],_0x2e3576);
_0x112c8c(_0x5686d6);

}function _0x4e23c2(_0x2f397f,_0x45151e){
var _0x3c35cb=_0x45151e||{

};
this['family']=_0x2f397f;
this['style']=_0x3c35cb['style']||'normal';
this['weight']=_0x3c35cb['weight']||'normal';
this['stretch']=_0x3c35cb['stretch']||'normal';

}function _0x5df57a(){
null===_0x46fff2&&(_0x46fff2=!!document['fonts']);
return _0x46fff2;

}function _0x5abfbd(){
if(null===_0x1fc014){
var _0x39e3b2=document['createElement']('div');
try{
_0x39e3b2['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x6a827a){

}_0x1fc014=''!==_0x39e3b2['style']['font'];

}return _0x1fc014;

}function _0x29a3a5(_0x5aa0ce,_0x4336d6){
return[_0x5aa0ce['style'],_0x5aa0ce['weight'],_0x5abfbd()?_0x5aa0ce['stretch']:'','100px',_0x4336d6]['join']('\x20');

}var _0xf122d=null,_0x22bda8=null,_0x1fc014=null,_0x46fff2=null;
_0x4e23c2['prototype']['load']=function(_0x744b04,_0x1124f2){
var _0x496377=this,_0x45048f=_0x744b04||'BESbswy',_0x47fa5c=0x0,_0x32baa7=_0x1124f2||0xbb8,_0x262ddb=new Date()['getTime']();
return new Promise(function(_0x4c6743,_0x59e9fd){
var _0x1d66a3;
if(_0x1d66a3=_0x5df57a())null===_0x22bda8&&(_0x5df57a()&&/Apple/['test'](window['navigator']['vendor'])?(_0x1d66a3=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x22bda8=!!_0x1d66a3&&0x25b>parseInt(_0x1d66a3[0x1],0xa)):_0x22bda8=!0x1),_0x1d66a3=!_0x22bda8;
if(_0x1d66a3){
_0x1d66a3=new Promise(function(_0x59c0df,_0x8f84d1){
function _0x14d244(){
new Date()['getTime']()-_0x262ddb>=_0x32baa7?_0x8f84d1(Error(''+_0x32baa7+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x29a3a5(_0x496377,'\x22'+_0x496377['family']+'\x22'),_0x45048f)['then'](function(_0xa414e8){
0x1<=_0xa414e8['length']?_0x59c0df():setTimeout(_0x14d244,0x19);

},_0x8f84d1);

}_0x14d244();

});
var _0x18a508=new Promise(function(_0x5daad5,_0x27ad2e){
_0x47fa5c=setTimeout(function(){
_0x27ad2e(Error(''+_0x32baa7+'ms\x20timeout\x20exceeded'));

},_0x32baa7);

});
Promise['race']([_0x18a508,_0x1d66a3])['then'](function(){
clearTimeout(_0x47fa5c);
_0x4c6743(_0x496377);

},_0x59e9fd);

}else{
var _0x87a6b3=function(){
function _0x4a76cc(){
var _0x1a0fb3;
if(_0x1a0fb3=-0x1!=_0x2e9b78&&-0x1!=_0x2eb2d7||-0x1!=_0x2e9b78&&-0x1!=_0x53136b||-0x1!=_0x2eb2d7&&-0x1!=_0x53136b)(_0x1a0fb3=_0x2e9b78!=_0x2eb2d7&&_0x2e9b78!=_0x53136b&&_0x2eb2d7!=_0x53136b)||(null===_0xf122d&&(_0x1a0fb3=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0xf122d=!!_0x1a0fb3&&(0x218>parseInt(_0x1a0fb3[0x1],0xa)||0x218===parseInt(_0x1a0fb3[0x1],0xa)&&0xb>=parseInt(_0x1a0fb3[0x2],0xa))),_0x1a0fb3=_0xf122d&&(_0x2e9b78==_0x208695&&_0x2eb2d7==_0x208695&&_0x53136b==_0x208695||_0x2e9b78==_0x305b6d&&_0x2eb2d7==_0x305b6d&&_0x53136b==_0x305b6d||_0x2e9b78==_0x4ccb65&&_0x2eb2d7==_0x4ccb65&&_0x53136b==_0x4ccb65)),_0x1a0fb3=!_0x1a0fb3;
_0x1a0fb3&&(_0x2bf689['parentNode']&&_0x2bf689['parentNode']['removeChild'](_0x2bf689),clearTimeout(_0x47fa5c),_0x4c6743(_0x496377));

}function _0x353b90(){
if(new Date()['getTime']()-_0x262ddb>=_0x32baa7)_0x2bf689['parentNode']&&_0x2bf689['parentNode']['removeChild'](_0x2bf689),_0x59e9fd(Error(''+_0x32baa7+'ms\x20timeout\x20exceeded'));
else{
var _0x50dadb=document['hidden'];
if(!0x0===_0x50dadb||void 0x0===_0x50dadb)_0x2e9b78=_0x5ccf26['a']['offsetWidth'],_0x2eb2d7=_0xde85dc['a']['offsetWidth'],_0x53136b=_0x5709da['a']['offsetWidth'],_0x4a76cc();
_0x47fa5c=setTimeout(_0x353b90,0x32);

}
}var _0x5ccf26=new _0x2bea01(_0x45048f),_0xde85dc=new _0x2bea01(_0x45048f),_0x5709da=new _0x2bea01(_0x45048f),_0x2e9b78=-0x1,_0x2eb2d7=-0x1,_0x53136b=-0x1,_0x208695=-0x1,_0x305b6d=-0x1,_0x4ccb65=-0x1,_0x2bf689=document['createElement']('div');
_0x2bf689['dir']='ltr';
_0x29bf27(_0x5ccf26,_0x29a3a5(_0x496377,'sans-serif'));
_0x29bf27(_0xde85dc,_0x29a3a5(_0x496377,'serif'));
_0x29bf27(_0x5709da,_0x29a3a5(_0x496377,'monospace'));
_0x2bf689['appendChild'](_0x5ccf26['a']);
_0x2bf689['appendChild'](_0xde85dc['a']);
_0x2bf689['appendChild'](_0x5709da['a']);
document['body']['appendChild'](_0x2bf689);
_0x208695=_0x5ccf26['a']['offsetWidth'];
_0x305b6d=_0xde85dc['a']['offsetWidth'];
_0x4ccb65=_0x5709da['a']['offsetWidth'];
_0x353b90();
_0x553a36(_0x5ccf26,function(_0x3f4e11){
_0x2e9b78=_0x3f4e11;
_0x4a76cc();

});
_0x29bf27(_0x5ccf26,_0x29a3a5(_0x496377,'\x22'+_0x496377['family']+'\x22,sans-serif'));
_0x553a36(_0xde85dc,function(_0x4ce1cb){
_0x2eb2d7=_0x4ce1cb;
_0x4a76cc();

});
_0x29bf27(_0xde85dc,_0x29a3a5(_0x496377,'\x22'+_0x496377['family']+'\x22,serif'));
_0x553a36(_0x5709da,function(_0x22096f){
_0x53136b=_0x22096f;
_0x4a76cc();

});
_0x29bf27(_0x5709da,_0x29a3a5(_0x496377,'\x22'+_0x496377['family']+'\x22,monospace'));

};
document['body']?_0x87a6b3():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x5e9b2e(){
document['removeEventListener']('DOMContentLoaded',_0x5e9b2e);
_0x87a6b3();

}):document['attachEvent']('onreadystatechange',function _0x238afd(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x238afd),_0x87a6b3();

});

}
});

};
'object'===typeof module?module['exports']=_0x4e23c2:(window['FontFaceObserver']=_0x4e23c2,window['FontFaceObserver']['prototype']['load']=_0x4e23c2['prototype']['load']);

}());
(function(_0x131f0a){
Number['prototype']['map']=function(_0x3a6bd0,_0x3ae2bc,_0xf29c5,_0x13e558){
return _0xf29c5+(_0x13e558-_0xf29c5)*((this-_0x3a6bd0)/(_0x3ae2bc-_0x3a6bd0));

};
Number['prototype']['limit']=function(_0x6ef353,_0x186005){
return Math['min'](_0x186005,Math['max'](_0x6ef353,this));

};
Number['prototype']['round']=function(_0x4a4d4b){
_0x4a4d4b=Math['pow'](0xa,_0x4a4d4b||0x0);
return Math['round'](this*_0x4a4d4b)/_0x4a4d4b;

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
Array['prototype']['erase']=function(_0x431d91){
for(var _0x3c8931=this['length'];
_0x3c8931--;
)this[_0x3c8931]===_0x431d91&&this['splice'](_0x3c8931,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x38e7eb){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x52f6a6=Array['prototype']['slice']['call'](arguments,0x1),_0x1bddda=this,_0x31d7ec=function(){

},_0x1118dd=function(){
return _0x1bddda['apply'](this instanceof _0x31d7ec&&_0x38e7eb?this:_0x38e7eb,_0x52f6a6['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x31d7ec['prototype']=this['prototype'];
_0x1118dd['prototype']=new _0x31d7ec();
return _0x1118dd;

};
_0x131f0a['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x131f0a,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x131f0a['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x4682fc){
return'#'==_0x4682fc['charAt'](0x0)?document['getElementById'](_0x4682fc['substr'](0x1)):document['getElementsByTagName'](_0x4682fc);

},'$new':function(_0x14c7d2){
return document['createElement'](_0x14c7d2);

},'copy':function(_0x1bb37b){
if(!_0x1bb37b||'object'!=typeof _0x1bb37b||_0x1bb37b instanceof HTMLElement||_0x1bb37b instanceof ig['Class'])return _0x1bb37b;
if(_0x1bb37b instanceof Array)for(var _0x34296a=[],_0x14c856=0x0,_0x35eac7=_0x1bb37b['length'];
_0x14c856<_0x35eac7;
_0x14c856++)_0x34296a[_0x14c856]=ig['copy'](_0x1bb37b[_0x14c856]);
else for(_0x14c856 in(_0x34296a={

},_0x1bb37b))_0x34296a[_0x14c856]=ig['copy'](_0x1bb37b[_0x14c856]);
return _0x34296a;

},'merge':function(_0x5d3b78,_0x311ca7){
for(var _0x2ae229 in _0x311ca7){
var _0x9c3798=_0x311ca7[_0x2ae229];
if('object'!=typeof _0x9c3798||_0x9c3798 instanceof HTMLElement||_0x9c3798 instanceof ig['Class']||null===_0x9c3798)_0x5d3b78[_0x2ae229]=_0x9c3798;
else{
if(!_0x5d3b78[_0x2ae229]||'object'!=typeof _0x5d3b78[_0x2ae229])_0x5d3b78[_0x2ae229]=_0x9c3798 instanceof Array?[]:{

};
ig['merge'](_0x5d3b78[_0x2ae229],_0x9c3798);

}
}return _0x5d3b78;

},'ksort':function(_0x271d18){
if(!_0x271d18||'object'!=typeof _0x271d18)return[];
var _0x246dbb=[],_0x1aa01e=[],_0x26c784;
for(_0x26c784 in _0x271d18)_0x246dbb['push'](_0x26c784);
_0x246dbb['sort']();
for(_0x26c784=0x0;
_0x26c784<_0x246dbb['length'];
_0x26c784++)_0x1aa01e['push'](_0x271d18[_0x246dbb[_0x26c784]]);
return _0x1aa01e;

},'setVendorAttribute':function(_0x391d1d,_0x22e0e2,_0x5637d8){
var _0x2e0009=_0x22e0e2['charAt'](0x0)['toUpperCase']()+_0x22e0e2['substr'](0x1);
_0x391d1d[_0x22e0e2]='undefined'!==typeof _0x391d1d['imageSmoothingEnabled']?_0x391d1d['ms'+_0x2e0009]=_0x391d1d['moz'+_0x2e0009]=_0x391d1d['o'+_0x2e0009]=_0x5637d8:_0x391d1d['ms'+_0x2e0009]=_0x391d1d['moz'+_0x2e0009]=_0x391d1d['webkit'+_0x2e0009]=_0x391d1d['o'+_0x2e0009]=_0x5637d8;

},'getVendorAttribute':function(_0x1f3737,_0x23a708){
var _0x37d06c=_0x23a708['charAt'](0x0)['toUpperCase']()+_0x23a708['substr'](0x1);
return'undefined'!==typeof _0x1f3737['imageSmoothingEnabled']?_0x1f3737[_0x23a708]||_0x1f3737['ms'+_0x37d06c]||_0x1f3737['moz'+_0x37d06c]||_0x1f3737['o'+_0x37d06c]:_0x1f3737[_0x23a708]||_0x1f3737['ms'+_0x37d06c]||_0x1f3737['moz'+_0x37d06c]||_0x1f3737['webkit'+_0x37d06c]||_0x1f3737['o'+_0x37d06c];

},'normalizeVendorAttribute':function(_0x15374d,_0x1a8add){
var _0x26a906=ig['getVendorAttribute'](_0x15374d,_0x1a8add);
!_0x15374d[_0x1a8add]&&_0x26a906&&(_0x15374d[_0x1a8add]=_0x26a906);

},'getImagePixels':function(_0x584459,_0x380b52,_0x3d6120,_0x9a61ae,_0x757109){
var _0x5c57e1=ig['$new']('canvas');
_0x5c57e1['width']=_0x584459['width'];
_0x5c57e1['height']=_0x584459['height'];
var _0x169e73=_0x5c57e1['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x5c57e1,_0x169e73);
var _0x5953b3=ig['getVendorAttribute'](_0x169e73,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x169e73,'getImageDataHD');
var _0x1b0746=_0x584459['width']/_0x5953b3,_0x1f7c06=_0x584459['height']/_0x5953b3;
_0x5c57e1['width']=Math['ceil'](_0x1b0746);
_0x5c57e1['height']=Math['ceil'](_0x1f7c06);
_0x169e73['drawImage'](_0x584459,0x0,0x0,_0x1b0746,_0x1f7c06);
return 0x1===_0x5953b3?_0x169e73['getImageData'](_0x380b52,_0x3d6120,_0x9a61ae,_0x757109):_0x169e73['getImageDataHD'](_0x380b52,_0x3d6120,_0x9a61ae,_0x757109);

},'module':function(_0x8c8205){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x8c8205]&&ig['modules'][_0x8c8205]['body'])throw'Module\x20\x27'+_0x8c8205+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x8c8205,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x8c8205]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x38d774){
ig['_current']['body']=_0x38d774;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x55d168){
ig['resources']['push'](_0x55d168);

},'setNocache':function(_0x2bf5f1){
ig['nocache']=_0x2bf5f1?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x2d7e33,_0x322fd1){
ig['modules'][_0x2d7e33]={
'name':_0x2d7e33,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x14c7c1=ig['prefix']+ig['lib']+_0x2d7e33['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x362f63=ig['$new']('script');
_0x362f63['type']='text/javascript';
_0x362f63['src']=_0x14c7c1;
_0x362f63['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x362f63['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x2d7e33+'\x20at\x20'+_0x14c7c1+'\x20required\x20from\x20'+_0x322fd1;

};
ig['$']('head')[0x0]['appendChild'](_0x362f63);

},'_execModules':function(){
for(var _0xd4e170=!0x1,_0x882887=0x0;
_0x882887<ig['_loadQueue']['length'];
_0x882887++){
for(var _0x4a29a8=ig['_loadQueue'][_0x882887],_0x136c94=!0x0,_0x2acfe1=0x0;
_0x2acfe1<_0x4a29a8['requires']['length'];
_0x2acfe1++){
var _0x10e4c8=_0x4a29a8['requires'][_0x2acfe1];
ig['modules'][_0x10e4c8]?ig['modules'][_0x10e4c8]['loaded']||(_0x136c94=!0x1):(_0x136c94=!0x1,ig['_loadScript'](_0x10e4c8,_0x4a29a8['name']));

}_0x136c94&&_0x4a29a8['body']&&(ig['_loadQueue']['splice'](_0x882887,0x1),_0x4a29a8['loaded']=!0x0,_0x4a29a8['body'](),_0xd4e170=!0x0,_0x882887--);

}if(_0xd4e170)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0xd4e170=[];
for(_0x882887=0x0;
_0x882887<ig['_loadQueue']['length'];
_0x882887++){
_0x136c94=[];
_0x10e4c8=ig['_loadQueue'][_0x882887]['requires'];
for(_0x2acfe1=0x0;
_0x2acfe1<_0x10e4c8['length'];
_0x2acfe1++)_0x4a29a8=ig['modules'][_0x10e4c8[_0x2acfe1]],(!_0x4a29a8||!_0x4a29a8['loaded'])&&_0x136c94['push'](_0x10e4c8[_0x2acfe1]);
_0xd4e170['push'](ig['_loadQueue'][_0x882887]['name']+'\x20(requires:\x20'+_0x136c94['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0xd4e170['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x131f0a['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x131f0a['innerWidth'],'height':_0x131f0a['innerHeight']
};
ig['ua']['screen']={
'width':_0x131f0a['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x131f0a['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x131f0a||_0x131f0a['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x131f0a['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x131f0a,'requestAnimationFrame');
if(_0x131f0a['requestAnimationFrame']){
var _0x24bca4=0x1,_0x15969b={

};
_0x131f0a['ig']['setAnimation']=function(_0x13fecf,_0x4d4413){
var _0xfba0c=_0x24bca4++;
_0x15969b[_0xfba0c]=!0x0;
var _0x2ec486=function(){
_0x15969b[_0xfba0c]&&(_0x131f0a['requestAnimationFrame'](_0x2ec486,_0x4d4413),_0x13fecf());

};
_0x131f0a['requestAnimationFrame'](_0x2ec486,_0x4d4413);
return _0xfba0c;

};
_0x131f0a['ig']['clearAnimation']=function(_0x1f104e){
delete _0x15969b[_0x1f104e];

};

}else _0x131f0a['ig']['setAnimation']=function(_0x23e0b6){
return _0x131f0a['setInterval'](_0x23e0b6,0x3e8/0x3c);

},_0x131f0a['ig']['clearAnimation']=function(_0xe89587){
_0x131f0a['clearInterval'](_0xe89587);

};
var _0x23bb4b=!0x1,_0x54bb4f=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x30069a=0x0;
_0x131f0a['ig']['Class']=function(){

};
var _0x11b40a=function(_0x87e339){
var _0x46b022=this['prototype'],_0x57578e={

},_0x3bc729;
for(_0x3bc729 in _0x87e339)'function'==typeof _0x87e339[_0x3bc729]&&'function'==typeof _0x46b022[_0x3bc729]&&_0x54bb4f['test'](_0x87e339[_0x3bc729])?(_0x57578e[_0x3bc729]=_0x46b022[_0x3bc729],_0x46b022[_0x3bc729]=function(_0x41151e,_0x1ea52c){
return function(){
var _0x23b816=this['parent'];
this['parent']=_0x57578e[_0x41151e];
var _0x457c51=_0x1ea52c['apply'](this,arguments);
this['parent']=_0x23b816;
return _0x457c51;

};

}(_0x3bc729,_0x87e339[_0x3bc729])):_0x46b022[_0x3bc729]=_0x87e339[_0x3bc729];

};
_0x131f0a['ig']['Class']['extend']=function(_0x361a4f){
function _0x32c003(){
if(!_0x23bb4b){
if(this['staticInstantiate']){
var _0xbf1351=this['staticInstantiate']['apply'](this,arguments);
if(_0xbf1351)return _0xbf1351;

}for(var _0x401a7d in this)'object'==typeof this[_0x401a7d]&&(this[_0x401a7d]=ig['copy'](this[_0x401a7d]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x2b073e=this['prototype'];
_0x23bb4b=!0x0;
var _0x3a0a4a=new this();
_0x23bb4b=!0x1;
for(var _0x54fbf9 in _0x361a4f)_0x3a0a4a[_0x54fbf9]='function'==typeof _0x361a4f[_0x54fbf9]&&'function'==typeof _0x2b073e[_0x54fbf9]&&_0x54bb4f['test'](_0x361a4f[_0x54fbf9])?function(_0x44cb00,_0x4100b6){
return function(){
var _0x3f6781=this['parent'];
this['parent']=_0x2b073e[_0x44cb00];
var _0x1d8758=_0x4100b6['apply'](this,arguments);
this['parent']=_0x3f6781;
return _0x1d8758;

};

}(_0x54fbf9,_0x361a4f[_0x54fbf9]):_0x361a4f[_0x54fbf9];
_0x32c003['prototype']=_0x3a0a4a;
_0x32c003['prototype']['constructor']=_0x32c003;
_0x32c003['extend']=_0x131f0a['ig']['Class']['extend'];
_0x32c003['inject']=_0x11b40a;
_0x32c003['classId']=_0x3a0a4a['classId']=++_0x30069a;
return _0x32c003;

};
_0x131f0a['ImpactMixin']&&ig['merge'](ig,_0x131f0a['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x155788){
return ig['Image']['cache'][_0x155788]||null;

},'init':function(_0x3bacc6){
this['path']=_0x3bacc6;
this['load']();

},'load':function(_0x313ec6){
this['loaded']?_0x313ec6&&_0x313ec6(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x313ec6||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x22cd7c){
var _0x57d947=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x186fdb=this['width']*_0x22cd7c,_0x32bc40=this['height']*_0x22cd7c,_0x51e020=ig['$new']('canvas');
_0x51e020['width']=_0x186fdb;
_0x51e020['height']=_0x32bc40;
for(var _0x1247d3=_0x51e020['getContext']('2d'),_0x566d76=_0x1247d3['getImageData'](0x0,0x0,_0x186fdb,_0x32bc40),_0x305783=0x0;
_0x305783<_0x32bc40;
_0x305783++)for(var _0x177569=0x0;
_0x177569<_0x186fdb;
_0x177569++){
var _0x2e45c3=0x4*(Math['floor'](_0x305783/_0x22cd7c)*this['width']+Math['floor'](_0x177569/_0x22cd7c)),_0x5e0ac2=0x4*(_0x305783*_0x186fdb+_0x177569);
_0x566d76['data'][_0x5e0ac2]=_0x57d947['data'][_0x2e45c3];
_0x566d76['data'][_0x5e0ac2+0x1]=_0x57d947['data'][_0x2e45c3+0x1];
_0x566d76['data'][_0x5e0ac2+0x2]=_0x57d947['data'][_0x2e45c3+0x2];
_0x566d76['data'][_0x5e0ac2+0x3]=_0x57d947['data'][_0x2e45c3+0x3];

}_0x1247d3['putImageData'](_0x566d76,0x0,0x0);
this['data']=_0x51e020;

},'draw':function(_0x456662,_0x5da037,_0xbfc4d7,_0x566e8f,_0x2a57e7,_0x279576){
if(this['loaded']){
var _0x115b0f=ig['system']['scale'];
_0x2a57e7=(_0x2a57e7?_0x2a57e7:this['width'])*_0x115b0f;
_0x279576=(_0x279576?_0x279576:this['height'])*_0x115b0f;
ig['system']['context']['drawImage'](this['data'],_0xbfc4d7?_0xbfc4d7*_0x115b0f:0x0,_0x566e8f?_0x566e8f*_0x115b0f:0x0,_0x2a57e7,_0x279576,ig['system']['getDrawPos'](_0x456662),ig['system']['getDrawPos'](_0x5da037),_0x2a57e7,_0x279576);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x1ac556,_0x35fca8,_0x4b5ffb,_0x213e7d,_0x54eb2a,_0x5126ea,_0x2ede02){
_0x54eb2a=_0x54eb2a?_0x54eb2a:_0x213e7d;
if(this['loaded']&&!(_0x213e7d>this['width']||_0x54eb2a>this['height'])){
var _0x59f0b4=ig['system']['scale'],_0x317295=Math['floor'](_0x213e7d*_0x59f0b4),_0x1d4a09=Math['floor'](_0x54eb2a*_0x59f0b4),_0x1b9937=_0x5126ea?-0x1:0x1,_0x6fe29=_0x2ede02?-0x1:0x1;
if(_0x5126ea||_0x2ede02)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x1b9937,_0x6fe29);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x4b5ffb*_0x213e7d)%this['width']*_0x59f0b4,Math['floor'](_0x4b5ffb*_0x213e7d/this['width'])*_0x54eb2a*_0x59f0b4,_0x317295,_0x1d4a09,ig['system']['getDrawPos'](_0x1ac556)*_0x1b9937-(_0x5126ea?_0x317295:0x0),ig['system']['getDrawPos'](_0x35fca8)*_0x6fe29-(_0x2ede02?_0x1d4a09:0x0),_0x317295,_0x1d4a09);
(_0x5126ea||_0x2ede02)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x5b103b in ig['Image']['cache'])ig['Image']['cache'][_0x5b103b]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x284e7f){
this['_loadMetrics'](this['data']);
this['parent'](_0x284e7f);

},'widthForString':function(_0x44e843){
if(-0x1!==_0x44e843['indexOf']('\x0a')){
_0x44e843=_0x44e843['split']('\x0a');
for(var _0x58c250=0x0,_0x1c5047=0x0;
_0x1c5047<_0x44e843['length'];
_0x1c5047++)_0x58c250=Math['max'](_0x58c250,this['_widthForLine'](_0x44e843[_0x1c5047]));
return _0x58c250;

}return this['_widthForLine'](_0x44e843);

},'_widthForLine':function(_0x48ce07){
for(var _0x17d166=0x0,_0x540994=0x0;
_0x540994<_0x48ce07['length'];
_0x540994++)_0x17d166+=this['widthMap'][_0x48ce07['charCodeAt'](_0x540994)-this['firstChar']]+this['letterSpacing'];
return _0x17d166;

},'heightForString':function(_0x496c14){
return _0x496c14['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x1e8eda,_0x2b3145,_0x1f0ad0,_0x458e92){
'string'!=typeof _0x1e8eda&&(_0x1e8eda=_0x1e8eda['toString']());
if(-0x1!==_0x1e8eda['indexOf']('\x0a')){
_0x1e8eda=_0x1e8eda['split']('\x0a');
for(var _0x1c5e76=this['height']+this['lineSpacing'],_0x5247f8=0x0;
_0x5247f8<_0x1e8eda['length'];
_0x5247f8++)this['draw'](_0x1e8eda[_0x5247f8],_0x2b3145,_0x1f0ad0+_0x5247f8*_0x1c5e76,_0x458e92);

}else{
if(_0x458e92==ig['Font']['ALIGN']['RIGHT']||_0x458e92==ig['Font']['ALIGN']['CENTER'])_0x5247f8=this['_widthForLine'](_0x1e8eda),_0x2b3145-=_0x458e92==ig['Font']['ALIGN']['CENTER']?_0x5247f8/0x2:_0x5247f8;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x5247f8=0x0;
_0x5247f8<_0x1e8eda['length'];
_0x5247f8++)_0x458e92=_0x1e8eda['charCodeAt'](_0x5247f8),_0x2b3145+=this['_drawChar'](_0x458e92-this['firstChar'],_0x2b3145,_0x1f0ad0);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x1e8eda['length'];

}
},'_drawChar':function(_0x2f5b4b,_0x4a5eb0,_0x5b2670){
if(!this['loaded']||0x0>_0x2f5b4b||_0x2f5b4b>=this['indices']['length'])return 0x0;
var _0x3634d7=ig['system']['scale'],_0x143d49=this['widthMap'][_0x2f5b4b]*_0x3634d7,_0x39ba67=(this['height']-0x2)*_0x3634d7;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x2f5b4b]*_0x3634d7,0x0,_0x143d49,_0x39ba67,ig['system']['getDrawPos'](_0x4a5eb0),ig['system']['getDrawPos'](_0x5b2670),_0x143d49,_0x39ba67);
return this['widthMap'][_0x2f5b4b]+this['letterSpacing'];

},'_loadMetrics':function(_0x39fcde){
this['height']=_0x39fcde['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x27ea18=ig['getImagePixels'](_0x39fcde,0x0,_0x39fcde['height']-0x1,_0x39fcde['width'],0x1),_0x19dc49=0x0,_0x17b1fa=0x0,_0x15e31f=0x0;
_0x15e31f<_0x39fcde['width'];
_0x15e31f++){
var _0x3a1e8b=0x4*_0x15e31f+0x3;
0x7f<_0x27ea18['data'][_0x3a1e8b]?_0x17b1fa++:0x80>_0x27ea18['data'][_0x3a1e8b]&&_0x17b1fa&&(this['widthMap']['push'](_0x17b1fa),this['indices']['push'](_0x15e31f-_0x17b1fa),_0x19dc49++,_0x17b1fa=0x0);

}this['widthMap']['push'](_0x17b1fa);
this['indices']['push'](_0x15e31f-_0x17b1fa);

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
for(var _0x1507c3=new Audio(),_0x9be497=0x0;
_0x9be497<ig['Sound']['use']['length'];
_0x9be497++){
var _0x363a4d=ig['Sound']['use'][_0x9be497];
if(_0x1507c3['canPlayType'](_0x363a4d['mime'])){
this['format']=_0x363a4d;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0xd40069,_0x5cc2b9,_0x4df938){
var _0x308e34=ig['prefix']+_0xd40069['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0xd40069]){
if(_0x5cc2b9&&this['clips'][_0xd40069]['length']<ig['Sound']['channels'])for(_0x5cc2b9=this['clips'][_0xd40069]['length'];
_0x5cc2b9<ig['Sound']['channels'];
_0x5cc2b9++){
var _0x1267ba=new Audio(_0x308e34);
_0x1267ba['load']();
this['clips'][_0xd40069]['push'](_0x1267ba);

}return this['clips'][_0xd40069][0x0];

}var _0x4dd1e6=new Audio(_0x308e34);
_0x4df938&&(_0x4dd1e6['addEventListener']('canplaythrough',function _0x54efe0(_0x1436f1){
_0x4dd1e6['removeEventListener']('canplaythrough',_0x54efe0,!0x1);
_0x4df938(_0xd40069,!0x0,_0x1436f1);

},!0x1),_0x4dd1e6['addEventListener']('error',function(_0x4655bc){
_0x4df938(_0xd40069,!0x1,_0x4655bc);

},!0x1));
_0x4dd1e6['preload']='auto';
_0x4dd1e6['load']();
this['clips'][_0xd40069]=[_0x4dd1e6];
if(_0x5cc2b9)for(_0x5cc2b9=0x1;
_0x5cc2b9<ig['Sound']['channels'];
_0x5cc2b9++)_0x1267ba=new Audio(_0x308e34),_0x1267ba['load'](),this['clips'][_0xd40069]['push'](_0x1267ba);
return _0x4dd1e6;

},'get':function(_0x21ca38){
_0x21ca38=this['clips'][_0x21ca38];
for(var _0xdbb994=0x0,_0x257938;
_0x257938=_0x21ca38[_0xdbb994++];
)if(_0x257938['paused']||_0x257938['ended'])return _0x257938['ended']&&(_0x257938['currentTime']=0x0),_0x257938;
_0x21ca38[0x0]['pause']();
_0x21ca38[0x0]['currentTime']=0x0;
return _0x21ca38[0x0];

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

},'add':function(_0x26b39d,_0x1b3349){
if(ig['Sound']['enabled']){
var _0x34300d=ig['soundManager']['load'](_0x26b39d instanceof ig['Sound']?_0x26b39d['path']:_0x26b39d,!0x1);
_0x34300d['loop']=this['_loop'];
_0x34300d['volume']=this['_volume'];
_0x34300d['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x34300d);
_0x1b3349&&(this['namedTracks'][_0x1b3349]=_0x34300d);
this['currentTrack']||(this['currentTrack']=_0x34300d);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x3ba2d3){
if(_0x3ba2d3&&this['namedTracks'][_0x3ba2d3])_0x3ba2d3=this['namedTracks'][_0x3ba2d3],_0x3ba2d3!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x3ba2d3);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x30f30e){
this['_loop']=_0x30f30e;
for(var _0x64ea3b in this['tracks'])this['tracks'][_0x64ea3b]['loop']=_0x30f30e;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x5da20f){
this['_volume']=_0x5da20f['limit'](0x0,0x1);
for(var _0x25835e in this['tracks'])this['tracks'][_0x25835e]['volume']=this['_volume'];

},'fadeOut':function(_0x41e0de){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x41e0de),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x1f9944=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x1f9944?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x1f9944;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x22cd32,_0x24efec){
this['path']=_0x22cd32;
this['multiChannel']=!0x1!==_0x24efec;
this['load']();

},'load':function(_0x2e6702){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x2e6702):ig['addResource'](this):_0x2e6702&&_0x2e6702(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0xa4afc4,_0x5e97f1){
this['gameClass']=_0xa4afc4;
this['resources']=_0x5e97f1;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x4312f0=0x0;
_0x4312f0<this['resources']['length'];
_0x4312f0++)this['_unloaded']['push'](this['resources'][_0x4312f0]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0xdc7988=0x0;
_0xdc7988<this['resources']['length'];
_0xdc7988++)this['loadResource'](this['resources'][_0xdc7988]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0xa9cb6a){
_0xa9cb6a['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x597288,_0x4ba7f8){
if(_0x4ba7f8)this['_unloaded']['erase'](_0x597288);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x597288;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0xaec1ea){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0xaec1ea||0x0;

},'set':function(_0x3c0ef9){
this['target']=_0x3c0ef9||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x5aa2d4=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x5aa2d4;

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
var _0x3314e9=Date['now']();
ig['Timer']['time']+=Math['min']((_0x3314e9-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x3314e9;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x20a2c0,_0x64a8c7,_0x3872d6,_0x455ddc,_0x5b8a42){
this['fps']=_0x64a8c7;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x20a2c0);
this['resize'](_0x3872d6,_0x455ddc,_0x5b8a42);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x58a532,_0x2a51bf,_0x12b7b7){
this['width']=_0x58a532;
this['height']=_0x2a51bf;
this['scale']=_0x12b7b7||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x44cc02){
this['running']?this['newGameClass']=_0x44cc02:this['setGameNow'](_0x44cc02);

},'setGameNow':function(_0x20a9a8){
ig['game']=new _0x20a9a8();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x256124){
if('function'==typeof _0x256124['run'])this['delegate']=_0x256124,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0xb1b6be){
this['context']['fillStyle']=_0xb1b6be;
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
'AUTHENTIC':function(_0x4bc1b8){
return Math['round'](_0x4bc1b8)*this['scale'];

},'SMOOTH':function(_0x3b9b44){
return Math['round'](_0x3b9b44*this['scale']);

},'SUBPIXEL':function(_0x2949d3){
return _0x2949d3*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x254a0c,_0x1eb97b){
ig['setVendorAttribute'](_0x1eb97b,'imageSmoothingEnabled',!0x1);
_0x254a0c['style']['imageRendering']='-moz-crisp-edges';
_0x254a0c['style']['imageRendering']='-o-crisp-edges';
_0x254a0c['style']['imageRendering']='-webkit-optimize-contrast';
_0x254a0c['style']['imageRendering']='crisp-edges';
_0x254a0c['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x3fa628,_0x591558){
ig['setVendorAttribute'](_0x591558,'imageSmoothingEnabled',!0x0);
_0x3fa628['style']['imageRendering']='';
_0x3fa628['style']['msInterpolationMode']='';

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
var _0x30c852=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x30c852,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x30c852,!0x1);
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

},'mousewheel':function(_0x5406bc){
var _0xd6bef0=this['bindings'][0x0<(_0x5406bc['wheelDelta']?_0x5406bc['wheelDelta']:-0x1*_0x5406bc['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0xd6bef0&&(this['actions'][_0xd6bef0]=!0x0,this['presses'][_0xd6bef0]=!0x0,this['delayedKeyup'][_0xd6bef0]=!0x0,_0x5406bc['stopPropagation'](),_0x5406bc['preventDefault']());

},'mousemove':function(_0x418f83){
var _0xef4196=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xef4196=ig['system']['scale']*(_0xef4196/ ig['system']['realWidth']),_0x4f5ba7={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4f5ba7=ig['system']['canvas']['getBoundingClientRect']());
_0x418f83=_0x418f83['touches']?_0x418f83['touches'][0x0]:_0x418f83;
this['mouse']['x']=(_0x418f83['clientX']-_0x4f5ba7['left'])/_0xef4196;
this['mouse']['y']=(_0x418f83['clientY']-_0x4f5ba7['top'])/_0xef4196;

},'contextmenu':function(_0x28e8d0){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x28e8d0['stopPropagation'](),_0x28e8d0['preventDefault']());

},'keydown':function(_0x46ac6f){
var _0x259223=_0x46ac6f['target']['tagName'];
if(!('INPUT'==_0x259223||'TEXTAREA'==_0x259223))if(_0x259223='keydown'==_0x46ac6f['type']?_0x46ac6f['keyCode']:0x2==_0x46ac6f['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x46ac6f['type']||'mousedown'==_0x46ac6f['type'])&&this['mousemove'](_0x46ac6f),_0x259223=this['bindings'][_0x259223])this['actions'][_0x259223]=!0x0,this['locks'][_0x259223]||(this['presses'][_0x259223]=!0x0,this['locks'][_0x259223]=!0x0),_0x46ac6f['stopPropagation'](),_0x46ac6f['preventDefault']();

},'keyup':function(_0x36397a){
var _0x31bf14=_0x36397a['target']['tagName'];
if(!('INPUT'==_0x31bf14||'TEXTAREA'==_0x31bf14))if(_0x31bf14=this['bindings']['keyup'==_0x36397a['type']?_0x36397a['keyCode']:0x2==_0x36397a['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x31bf14]=!0x0,_0x36397a['stopPropagation'](),_0x36397a['preventDefault']();

},'devicemotion':function(_0x3567a4){
this['accel']=_0x3567a4['accelerationIncludingGravity'];

},'bind':function(_0x551284,_0x3d71a9){
0x0>_0x551284?this['initMouse']():0x0<_0x551284&&this['initKeyboard']();
this['bindings'][_0x551284]=_0x3d71a9;

},'bindTouch':function(_0x299162,_0x26d7d4){
var _0x4668fd=ig['$'](_0x299162),_0x438526=this;
_0x4668fd['addEventListener']('touchstart',function(_0x25ae82){
_0x438526['touchStart'](_0x25ae82,_0x26d7d4);

},!0x1);
_0x4668fd['addEventListener']('touchend',function(_0x578544){
_0x438526['touchEnd'](_0x578544,_0x26d7d4);

},!0x1);
_0x4668fd['addEventListener']('MSPointerDown',function(_0xcb27ff){
_0x438526['touchStart'](_0xcb27ff,_0x26d7d4);

},!0x1);
_0x4668fd['addEventListener']('MSPointerUp',function(_0x3365f3){
_0x438526['touchEnd'](_0x3365f3,_0x26d7d4);

},!0x1);

},'unbind':function(_0xd8380){
this['delayedKeyup'][this['bindings'][_0xd8380]]=!0x0;
this['bindings'][_0xd8380]=null;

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

},'state':function(_0x377578){
return this['actions'][_0x377578];

},'pressed':function(_0x425dd4){
return this['presses'][_0x425dd4];

},'released':function(_0x3b7288){
return!!this['delayedKeyup'][_0x3b7288];

},'clearPressed':function(){
for(var _0x5a3296 in this['delayedKeyup'])this['actions'][_0x5a3296]=!0x1,this['locks'][_0x5a3296]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x3090fe,_0x465562){
this['actions'][_0x465562]=!0x0;
this['presses'][_0x465562]=!0x0;
_0x3090fe['stopPropagation']();
_0x3090fe['preventDefault']();
return!0x1;

},'touchEnd':function(_0x4f01eb,_0x3d7fdf){
this['delayedKeyup'][_0x3d7fdf]=!0x0;
_0x4f01eb['stopPropagation']();
_0x4f01eb['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x28ae22,_0x185505,_0x41441,_0x8c2fd4,_0x2ae631,_0x2757c8,_0x59cd13){
ig['system']=new ig['System'](_0x28ae22,_0x41441,_0x8c2fd4,_0x2ae631,_0x2757c8||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
ig['loader']=new(_0x59cd13||ig['Loader'])(_0x185505,ig['resources']);
ig['loader']['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x33ee46,_0x5890b7,_0x2a0a41){
this['width']=_0x5890b7;
this['height']=_0x2a0a41;
this['image']=new ig['Image'](_0x33ee46);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x555318,_0xe5ae65,_0x578526,_0x174cc7){
this['sheet']=_0x555318;
this['pivot']={
'x':_0x555318['width']/0x2,'y':_0x555318['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0xe5ae65;
this['sequence']=_0x578526;
this['stop']=!!_0x174cc7;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0xfa7e95){
this['timer']['set'](this['frameTime']*-_0xfa7e95-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x3af8b4=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x3af8b4/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x3af8b4%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x16450f,_0x25d58f){
var _0xf392cc=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x16450f>ig['system']['width']||_0x25d58f>ig['system']['height']||(0x0>_0x16450f+_0xf392cc||0x0>_0x25d58f+_0xf392cc)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x16450f,_0x25d58f,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x16450f+this['pivot']['x']),ig['system']['getDrawPos'](_0x25d58f+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x407a8c,_0x45fd6f,_0x33c4b0){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x407a8c;
this['pos']['y']=this['last']['y']=_0x45fd6f;
ig['merge'](this,_0x33c4b0);

},'reset':function(_0x53df38,_0x2c2cce,_0x1c042d){
var _0x5e20bb=this['constructor']['prototype'];
this['pos']['x']=_0x53df38;
this['pos']['y']=_0x2c2cce;
this['last']['x']=_0x53df38;
this['last']['y']=_0x2c2cce;
this['vel']['x']=_0x5e20bb['vel']['x'];
this['vel']['y']=_0x5e20bb['vel']['y'];
this['accel']['x']=_0x5e20bb['accel']['x'];
this['accel']['y']=_0x5e20bb['accel']['y'];
this['health']=_0x5e20bb['health'];
this['_killed']=_0x5e20bb['_killed'];
this['standing']=_0x5e20bb['standing'];
this['type']=_0x5e20bb['type'];
this['checkAgainst']=_0x5e20bb['checkAgainst'];
this['collides']=_0x5e20bb['collides'];
ig['merge'](this,_0x1c042d);

},'addAnim':function(_0xbf8a85,_0x158c7,_0x1cc677,_0xf24184){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0xbf8a85+'\x20to.';
_0x158c7=new ig['Animation'](this['animSheet'],_0x158c7,_0x1cc677,_0xf24184);
this['anims'][_0xbf8a85]=_0x158c7;
this['currentAnim']||(this['currentAnim']=_0x158c7);
return _0x158c7;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x5a0504=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x5a0504);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x1f5af2,_0x10c7cb,_0x4215ca,_0x2f0283){
return _0x10c7cb?(_0x1f5af2+_0x10c7cb*ig['system']['tick'])['limit'](-_0x2f0283,_0x2f0283):_0x4215ca?(_0x10c7cb=_0x4215ca*ig['system']['tick'],0x0<_0x1f5af2-_0x10c7cb?_0x1f5af2-_0x10c7cb:0x0>_0x1f5af2+_0x10c7cb?_0x1f5af2+_0x10c7cb:0x0):_0x1f5af2['limit'](-_0x2f0283,_0x2f0283);

},'handleMovementTrace':function(_0x56fdf7){
this['standing']=!0x1;
_0x56fdf7['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x56fdf7['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x56fdf7['collision']['slope']){
var _0x12038e=_0x56fdf7['collision']['slope'];
if(0x0<this['bounciness']){
var _0xa3a390=this['vel']['x']*_0x12038e['nx']+this['vel']['y']*_0x12038e['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x12038e['nx']*_0xa3a390)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x12038e['ny']*_0xa3a390)*this['bounciness'];

}else _0xa3a390=(this['vel']['x']*_0x12038e['x']+this['vel']['y']*_0x12038e['y'])/(_0x12038e['x']*_0x12038e['x']+_0x12038e['y']*_0x12038e['y']),this['vel']['x']=_0x12038e['x']*_0xa3a390,this['vel']['y']=_0x12038e['y']*_0xa3a390,_0x12038e=Math['atan2'](_0x12038e['x'],_0x12038e['y']),_0x12038e>this['slopeStanding']['min']&&_0x12038e<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x56fdf7['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x4958a4){
this['health']-=_0x4958a4;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x54b376){
return!(this['pos']['x']>=_0x54b376['pos']['x']+_0x54b376['size']['x']||this['pos']['x']+this['size']['x']<=_0x54b376['pos']['x']||this['pos']['y']>=_0x54b376['pos']['y']+_0x54b376['size']['y']||this['pos']['y']+this['size']['y']<=_0x54b376['pos']['y']);

},'distanceTo':function(_0x7b3282){
var _0x116e81=this['pos']['x']+this['size']['x']/0x2-(_0x7b3282['pos']['x']+_0x7b3282['size']['x']/0x2);
_0x7b3282=this['pos']['y']+this['size']['y']/0x2-(_0x7b3282['pos']['y']+_0x7b3282['size']['y']/0x2);
return Math['sqrt'](_0x116e81*_0x116e81+_0x7b3282*_0x7b3282);

},'angleTo':function(_0x3b3bf9){
return Math['atan2'](_0x3b3bf9['pos']['y']+_0x3b3bf9['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x3b3bf9['pos']['x']+_0x3b3bf9['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x550fc,_0x4e9109){
_0x550fc['checkAgainst']&_0x4e9109['type']&&_0x550fc['check'](_0x4e9109);
_0x4e9109['checkAgainst']&_0x550fc['type']&&_0x4e9109['check'](_0x550fc);
_0x550fc['collides']&&_0x4e9109['collides']&&_0x550fc['collides']+_0x4e9109['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x550fc,_0x4e9109);

};
ig['Entity']['solveCollision']=function(_0x801396,_0x48b6a0){
var _0x14e1d1=null;
if(_0x801396['collides']==ig['Entity']['COLLIDES']['LITE']||_0x48b6a0['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x14e1d1=_0x801396;
else if(_0x48b6a0['collides']==ig['Entity']['COLLIDES']['LITE']||_0x801396['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x14e1d1=_0x48b6a0;
_0x801396['last']['x']+_0x801396['size']['x']>_0x48b6a0['last']['x']&&_0x801396['last']['x']<_0x48b6a0['last']['x']+_0x48b6a0['size']['x']?(_0x801396['last']['y']<_0x48b6a0['last']['y']?ig['Entity']['seperateOnYAxis'](_0x801396,_0x48b6a0,_0x14e1d1):ig['Entity']['seperateOnYAxis'](_0x48b6a0,_0x801396,_0x14e1d1),_0x801396['collideWith'](_0x48b6a0,'y'),_0x48b6a0['collideWith'](_0x801396,'y')):_0x801396['last']['y']+_0x801396['size']['y']>_0x48b6a0['last']['y']&&_0x801396['last']['y']<_0x48b6a0['last']['y']+_0x48b6a0['size']['y']&&(_0x801396['last']['x']<_0x48b6a0['last']['x']?ig['Entity']['seperateOnXAxis'](_0x801396,_0x48b6a0,_0x14e1d1):ig['Entity']['seperateOnXAxis'](_0x48b6a0,_0x801396,_0x14e1d1),_0x801396['collideWith'](_0x48b6a0,'x'),_0x48b6a0['collideWith'](_0x801396,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x584341,_0x40d040,_0x13664c){
var _0x1f0764=_0x584341['pos']['x']+_0x584341['size']['x']-_0x40d040['pos']['x'];
_0x13664c?(_0x13664c['vel']['x']=-_0x13664c['vel']['x']*_0x13664c['bounciness']+(_0x584341===_0x13664c?_0x40d040:_0x584341)['vel']['x'],_0x40d040=ig['game']['collisionMap']['trace'](_0x13664c['pos']['x'],_0x13664c['pos']['y'],_0x13664c==_0x584341?-_0x1f0764:_0x1f0764,0x0,_0x13664c['size']['x'],_0x13664c['size']['y']),_0x13664c['pos']['x']=_0x40d040['pos']['x']):(_0x13664c=(_0x584341['vel']['x']-_0x40d040['vel']['x'])/0x2,_0x584341['vel']['x']=-_0x13664c,_0x40d040['vel']['x']=_0x13664c,_0x13664c=ig['game']['collisionMap']['trace'](_0x584341['pos']['x'],_0x584341['pos']['y'],-_0x1f0764/0x2,0x0,_0x584341['size']['x'],_0x584341['size']['y']),_0x584341['pos']['x']=Math['floor'](_0x13664c['pos']['x']),_0x584341=ig['game']['collisionMap']['trace'](_0x40d040['pos']['x'],_0x40d040['pos']['y'],_0x1f0764/0x2,0x0,_0x40d040['size']['x'],_0x40d040['size']['y']),_0x40d040['pos']['x']=Math['ceil'](_0x584341['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x7e0317,_0x5b66b7,_0x52185e){
var _0x365dbd=_0x7e0317['pos']['y']+_0x7e0317['size']['y']-_0x5b66b7['pos']['y'];
if(_0x52185e){
_0x5b66b7=_0x7e0317===_0x52185e?_0x5b66b7:_0x7e0317;
_0x52185e['vel']['y']=-_0x52185e['vel']['y']*_0x52185e['bounciness']+_0x5b66b7['vel']['y'];
var _0x5adfe9=0x0;
_0x52185e==_0x7e0317&&Math['abs'](_0x52185e['vel']['y']-_0x5b66b7['vel']['y'])<_0x52185e['minBounceVelocity']&&(_0x52185e['standing']=!0x0,_0x5adfe9=_0x5b66b7['vel']['x']*ig['system']['tick']);
_0x7e0317=ig['game']['collisionMap']['trace'](_0x52185e['pos']['x'],_0x52185e['pos']['y'],_0x5adfe9,_0x52185e==_0x7e0317?-_0x365dbd:_0x365dbd,_0x52185e['size']['x'],_0x52185e['size']['y']);
_0x52185e['pos']['y']=_0x7e0317['pos']['y'];
_0x52185e['pos']['x']=_0x7e0317['pos']['x'];

}else ig['game']['gravity']&&(_0x5b66b7['standing']||0x0<_0x7e0317['vel']['y'])?(_0x52185e=ig['game']['collisionMap']['trace'](_0x7e0317['pos']['x'],_0x7e0317['pos']['y'],0x0,-(_0x7e0317['pos']['y']+_0x7e0317['size']['y']-_0x5b66b7['pos']['y']),_0x7e0317['size']['x'],_0x7e0317['size']['y']),_0x7e0317['pos']['y']=_0x52185e['pos']['y'],0x0<_0x7e0317['bounciness']&&_0x7e0317['vel']['y']>_0x7e0317['minBounceVelocity']?_0x7e0317['vel']['y']*=-_0x7e0317['bounciness']:(_0x7e0317['standing']=!0x0,_0x7e0317['vel']['y']=0x0)):(_0x52185e=(_0x7e0317['vel']['y']-_0x5b66b7['vel']['y'])/0x2,_0x7e0317['vel']['y']=-_0x52185e,_0x5b66b7['vel']['y']=_0x52185e,_0x5adfe9=_0x5b66b7['vel']['x']*ig['system']['tick'],_0x52185e=ig['game']['collisionMap']['trace'](_0x7e0317['pos']['x'],_0x7e0317['pos']['y'],_0x5adfe9,-_0x365dbd/0x2,_0x7e0317['size']['x'],_0x7e0317['size']['y']),_0x7e0317['pos']['y']=_0x52185e['pos']['y'],_0x7e0317=ig['game']['collisionMap']['trace'](_0x5b66b7['pos']['x'],_0x5b66b7['pos']['y'],0x0,_0x365dbd/0x2,_0x5b66b7['size']['x'],_0x5b66b7['size']['y']),_0x5b66b7['pos']['y']=_0x7e0317['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x261c9c,_0x2dfd27){
this['tilesize']=_0x261c9c;
this['data']=_0x2dfd27;
this['height']=_0x2dfd27['length'];
this['width']=_0x2dfd27[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0xd80529,_0x1f2c7d){
var _0x1cd54c=Math['floor'](_0xd80529/this['tilesize']),_0x276631=Math['floor'](_0x1f2c7d/this['tilesize']);
return 0x0<=_0x1cd54c&&_0x1cd54c<this['width']&&0x0<=_0x276631&&_0x276631<this['height']?this['data'][_0x276631][_0x1cd54c]:0x0;

},'setTile':function(_0x5b41c2,_0x4701d5,_0x349339){
_0x5b41c2=Math['floor'](_0x5b41c2/this['tilesize']);
_0x4701d5=Math['floor'](_0x4701d5/this['tilesize']);
0x0<=_0x5b41c2&&_0x5b41c2<this['width']&&0x0<=_0x4701d5&&_0x4701d5<this['height']&&(this['data'][_0x4701d5][_0x5b41c2]=_0x349339);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x4c978c,_0x572f1f,_0x384ed0){
this['parent'](_0x4c978c,_0x572f1f);
this['tiledef']=_0x384ed0||ig['CollisionMap']['defaultTileDef'];
for(var _0x3d3ac3 in this['tiledef'])_0x3d3ac3|0x0>this['lastSlope']&&(this['lastSlope']=_0x3d3ac3|0x0);

},'trace':function(_0xb885be,_0x1fd202,_0x301f7b,_0x5add0d,_0x511b3a,_0x1ec219){
var _0x5c0148={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0xb885be,'y':_0x1fd202
},'tile':{
'x':0x0,'y':0x0
}
},_0x23b6a2=Math['ceil'](Math['max'](Math['abs'](_0x301f7b),Math['abs'](_0x5add0d))/this['tilesize']);
if(0x1<_0x23b6a2)for(var _0x3b8547=_0x301f7b/_0x23b6a2,_0x20f74a=_0x5add0d/_0x23b6a2,_0x5a617d=0x0;
_0x5a617d<_0x23b6a2&&(_0x3b8547||_0x20f74a)&&!(this['_traceStep'](_0x5c0148,_0xb885be,_0x1fd202,_0x3b8547,_0x20f74a,_0x511b3a,_0x1ec219,_0x301f7b,_0x5add0d,_0x5a617d),_0xb885be=_0x5c0148['pos']['x'],_0x1fd202=_0x5c0148['pos']['y'],_0x5c0148['collision']['x']&&(_0x301f7b=_0x3b8547=0x0),_0x5c0148['collision']['y']&&(_0x5add0d=_0x20f74a=0x0),_0x5c0148['collision']['slope']);
_0x5a617d++);
else this['_traceStep'](_0x5c0148,_0xb885be,_0x1fd202,_0x301f7b,_0x5add0d,_0x511b3a,_0x1ec219,_0x301f7b,_0x5add0d,0x0);
return _0x5c0148;

},'_traceStep':function(_0x39998c,_0xcd644c,_0x3e746c,_0x27b868,_0x478dc3,_0x13086e,_0x25493a,_0x4f7998,_0x568f2e,_0x1bc97c){
_0x39998c['pos']['x']+=_0x27b868;
_0x39998c['pos']['y']+=_0x478dc3;
var _0x30b4a8=0x0;
if(_0x27b868){
var _0x1a6254=0x0<_0x27b868?_0x13086e:0x0,_0x1acc70=0x0>_0x27b868?this['tilesize']:0x0,_0x30b4a8=Math['max'](Math['floor'](_0x3e746c/this['tilesize']),0x0),_0x316d2d=Math['min'](Math['ceil']((_0x3e746c+_0x25493a)/this['tilesize']),this['height']);
_0x27b868=Math['floor']((_0x39998c['pos']['x']+_0x1a6254)/this['tilesize']);
var _0x3491cb=Math['floor']((_0xcd644c+_0x1a6254)/this['tilesize']);
if(0x0<_0x1bc97c||_0x27b868==_0x3491cb||0x0>_0x3491cb||_0x3491cb>=this['width'])_0x3491cb=-0x1;
if(0x0<=_0x27b868&&_0x27b868<this['width'])for(var _0x343207=_0x30b4a8;
_0x343207<_0x316d2d&&!(-0x1!=_0x3491cb&&(_0x30b4a8=this['data'][_0x343207][_0x3491cb],0x1<_0x30b4a8&&_0x30b4a8<=this['lastSlope']&&this['_checkTileDef'](_0x39998c,_0x30b4a8,_0xcd644c,_0x3e746c,_0x4f7998,_0x568f2e,_0x13086e,_0x25493a,_0x3491cb,_0x343207)));
_0x343207++)if(_0x30b4a8=this['data'][_0x343207][_0x27b868],0x1==_0x30b4a8||_0x30b4a8>this['lastSlope']||0x1<_0x30b4a8&&this['_checkTileDef'](_0x39998c,_0x30b4a8,_0xcd644c,_0x3e746c,_0x4f7998,_0x568f2e,_0x13086e,_0x25493a,_0x27b868,_0x343207)){
if(0x1<_0x30b4a8&&_0x30b4a8<=this['lastSlope']&&_0x39998c['collision']['slope'])break;
_0x39998c['collision']['x']=!0x0;
_0x39998c['tile']['x']=_0x30b4a8;
_0xcd644c=_0x39998c['pos']['x']=_0x27b868*this['tilesize']-_0x1a6254+_0x1acc70;
_0x4f7998=0x0;
break;

}
}if(_0x478dc3){
_0x1a6254=0x0<_0x478dc3?_0x25493a:0x0;
_0x478dc3=0x0>_0x478dc3?this['tilesize']:0x0;
_0x30b4a8=Math['max'](Math['floor'](_0x39998c['pos']['x']/this['tilesize']),0x0);
_0x1acc70=Math['min'](Math['ceil']((_0x39998c['pos']['x']+_0x13086e)/this['tilesize']),this['width']);
_0x343207=Math['floor']((_0x39998c['pos']['y']+_0x1a6254)/this['tilesize']);
_0x316d2d=Math['floor']((_0x3e746c+_0x1a6254)/this['tilesize']);
if(0x0<_0x1bc97c||_0x343207==_0x316d2d||0x0>_0x316d2d||_0x316d2d>=this['height'])_0x316d2d=-0x1;
if(0x0<=_0x343207&&_0x343207<this['height'])for(_0x27b868=_0x30b4a8;
_0x27b868<_0x1acc70&&!(-0x1!=_0x316d2d&&(_0x30b4a8=this['data'][_0x316d2d][_0x27b868],0x1<_0x30b4a8&&_0x30b4a8<=this['lastSlope']&&this['_checkTileDef'](_0x39998c,_0x30b4a8,_0xcd644c,_0x3e746c,_0x4f7998,_0x568f2e,_0x13086e,_0x25493a,_0x27b868,_0x316d2d)));
_0x27b868++)if(_0x30b4a8=this['data'][_0x343207][_0x27b868],0x1==_0x30b4a8||_0x30b4a8>this['lastSlope']||0x1<_0x30b4a8&&this['_checkTileDef'](_0x39998c,_0x30b4a8,_0xcd644c,_0x3e746c,_0x4f7998,_0x568f2e,_0x13086e,_0x25493a,_0x27b868,_0x343207)){
if(0x1<_0x30b4a8&&_0x30b4a8<=this['lastSlope']&&_0x39998c['collision']['slope'])break;
_0x39998c['collision']['y']=!0x0;
_0x39998c['tile']['y']=_0x30b4a8;
_0x39998c['pos']['y']=_0x343207*this['tilesize']-_0x1a6254+_0x478dc3;
break;

}
}
},'_checkTileDef':function(_0x2daf04,_0x4b696c,_0x324d96,_0x33e58d,_0x3d70fa,_0x3dfc46,_0x403cbb,_0x4e92c7,_0x28b875,_0x2de3af){
var _0x21bf0e=this['tiledef'][_0x4b696c];
if(!_0x21bf0e)return!0x1;
_0x4b696c=(_0x21bf0e[0x2]-_0x21bf0e[0x0])*this['tilesize'];
var _0x142d5d=(_0x21bf0e[0x3]-_0x21bf0e[0x1])*this['tilesize'],_0xa650b1=_0x21bf0e[0x4];
_0x403cbb=_0x324d96+_0x3d70fa+(0x0>_0x142d5d?_0x403cbb:0x0)-(_0x28b875+_0x21bf0e[0x0])*this['tilesize'];
_0x4e92c7=_0x33e58d+_0x3dfc46+(0x0<_0x4b696c?_0x4e92c7:0x0)-(_0x2de3af+_0x21bf0e[0x1])*this['tilesize'];
if(0x0<_0x4b696c*_0x4e92c7-_0x142d5d*_0x403cbb){
if(0x0>_0x3d70fa*-_0x142d5d+_0x3dfc46*_0x4b696c)return _0xa650b1;
_0x28b875=Math['sqrt'](_0x4b696c*_0x4b696c+_0x142d5d*_0x142d5d);
_0x2de3af=_0x142d5d/_0x28b875;
_0x28b875=-_0x4b696c/_0x28b875;
var _0x18ddf5=_0x403cbb*_0x2de3af+_0x4e92c7*_0x28b875,_0x21bf0e=_0x2de3af*_0x18ddf5,_0x18ddf5=_0x28b875*_0x18ddf5;
if(_0x21bf0e*_0x21bf0e+_0x18ddf5*_0x18ddf5>=_0x3d70fa*_0x3d70fa+_0x3dfc46*_0x3dfc46)return _0xa650b1||0.5>_0x4b696c*(_0x4e92c7-_0x3dfc46)-_0x142d5d*(_0x403cbb-_0x3d70fa);
_0x2daf04['pos']['x']=_0x324d96+_0x3d70fa-_0x21bf0e;
_0x2daf04['pos']['y']=_0x33e58d+_0x3dfc46-_0x18ddf5;
_0x2daf04['collision']['slope']={
'x':_0x4b696c,'y':_0x142d5d,'nx':_0x2de3af,'ny':_0x28b875
};
return!0x0;

}return!0x1;

}
});
var _0x27abd8=0x1/0x3,_0x383acd=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x383acd,!0x0],6:[0x0,_0x383acd,0x1,_0x27abd8,!0x0],7:[0x0,_0x27abd8,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x383acd,0x1,0x1,0x0,!0x0],43:[_0x27abd8,0x1,_0x383acd,0x0,!0x0],54:[0x0,0x1,_0x27abd8,0x0,!0x0],27:[0x0,0x0,0x1,_0x27abd8,!0x0],28:[0x0,_0x27abd8,0x1,_0x383acd,!0x0],29:[0x0,_0x383acd,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x27abd8,0x1,!0x0],44:[_0x27abd8,0x0,_0x383acd,0x1,!0x0],55:[_0x383acd,0x0,0x1,0x1,!0x0],16:[0x1,_0x27abd8,0x0,0x0,!0x0],17:[0x1,_0x383acd,0x0,_0x27abd8,!0x0],18:[0x1,0x1,0x0,_0x383acd,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x27abd8,0x1,0x0,0x0,!0x0],41:[_0x383acd,0x1,_0x27abd8,0x0,!0x0],52:[0x1,0x1,_0x383acd,0x0,!0x0],38:[0x1,_0x383acd,0x0,0x1,!0x0],39:[0x1,_0x27abd8,0x0,_0x383acd,!0x0],40:[0x1,0x0,0x0,_0x27abd8,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x383acd,0x1,!0x0],42:[_0x383acd,0x0,_0x27abd8,0x1,!0x0],53:[_0x27abd8,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x1f844d,_0x375bb9,_0x39c79d,_0x54d3ee){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x1f844d+_0x39c79d,'y':_0x375bb9+_0x54d3ee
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

},'init':function(_0xe622e3,_0x52522e,_0xb43f7a){
this['parent'](_0xe622e3,_0x52522e);
this['setTileset'](_0xb43f7a);

},'setTileset':function(_0x4acd92){
this['tilesetName']=_0x4acd92 instanceof ig['Image']?_0x4acd92['path']:_0x4acd92;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x133550,_0x4d8d98){
this['scroll']['x']=_0x133550/this['distance'];
this['scroll']['y']=_0x4d8d98/this['distance'];

},'preRenderMapToChunks':function(){
var _0x3cd98a=this['width']*this['tilesize']*ig['system']['scale'],_0x2e672c=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x3cd98a,_0x2e672c),this['chunkSize']);
var _0x5afd9b=Math['ceil'](_0x3cd98a/this['chunkSize']),_0x27c84e=Math['ceil'](_0x2e672c/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x495c0d=0x0;
_0x495c0d<_0x27c84e;
_0x495c0d++){
this['preRenderedChunks'][_0x495c0d]=[];
for(var _0x4c4add=0x0;
_0x4c4add<_0x5afd9b;
_0x4c4add++)this['preRenderedChunks'][_0x495c0d][_0x4c4add]=this['preRenderChunk'](_0x4c4add,_0x495c0d,_0x4c4add==_0x5afd9b-0x1?_0x3cd98a-_0x4c4add*this['chunkSize']:this['chunkSize'],_0x495c0d==_0x27c84e-0x1?_0x2e672c-_0x495c0d*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x19b81e,_0x19ea27,_0x207d35,_0x4ea03d){
var _0x4a7088=_0x207d35/this['tilesize']/ ig['system']['scale']+0x1,_0xa2e6a9=_0x4ea03d/this['tilesize']/ ig['system']['scale']+0x1,_0x5191b0=_0x19b81e*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x3af593=_0x19ea27*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x19b81e=Math['floor'](_0x19b81e*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x19ea27=Math['floor'](_0x19ea27*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x7637ae=ig['$new']('canvas');
_0x7637ae['width']=_0x207d35;
_0x7637ae['height']=_0x4ea03d;
_0x7637ae['retinaResolutionEnabled']=!0x1;
_0x4ea03d=_0x7637ae['getContext']('2d');
ig['System']['scaleMode'](_0x7637ae,_0x4ea03d);
_0x207d35=ig['system']['context'];
ig['system']['context']=_0x4ea03d;
for(_0x4ea03d=0x0;
_0x4ea03d<_0x4a7088;
_0x4ea03d++)for(var _0x145086=0x0;
_0x145086<_0xa2e6a9;
_0x145086++)if(_0x4ea03d+_0x19b81e<this['width']&&_0x145086+_0x19ea27<this['height']){
var _0x99c1d9=this['data'][_0x145086+_0x19ea27][_0x4ea03d+_0x19b81e];
_0x99c1d9&&this['tiles']['drawTile'](_0x4ea03d*this['tilesize']-_0x5191b0,_0x145086*this['tilesize']-_0x3af593,_0x99c1d9-0x1,this['tilesize']);

}ig['system']['context']=_0x207d35;
return _0x7637ae;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x2127e1=ig['system']['getDrawPos'](this['scroll']['x']),_0x170ca8=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x1fdf98=this['width']*this['tilesize']*ig['system']['scale'],_0x2127e1=(_0x2127e1%_0x1fdf98+_0x1fdf98)%_0x1fdf98,_0x1fdf98=this['height']*this['tilesize']*ig['system']['scale'],_0x170ca8=(_0x170ca8%_0x1fdf98+_0x1fdf98)%_0x1fdf98;
var _0x1fdf98=Math['max'](Math['floor'](_0x2127e1/this['chunkSize']),0x0),_0x2e7c5a=Math['max'](Math['floor'](_0x170ca8/this['chunkSize']),0x0),_0x30553b=Math['ceil']((_0x2127e1+ig['system']['realWidth'])/this['chunkSize']),_0x2f6772=Math['ceil']((_0x170ca8+ig['system']['realHeight'])/this['chunkSize']),_0xa8eed1=this['preRenderedChunks'][0x0]['length'],_0x2baf39=this['preRenderedChunks']['length'];
this['repeat']||(_0x30553b=Math['min'](_0x30553b,_0xa8eed1),_0x2f6772=Math['min'](_0x2f6772,_0x2baf39));
for(var _0x1b2945=0x0;
_0x2e7c5a<_0x2f6772;
_0x2e7c5a++){
for(var _0x1d7261=0x0,_0x12c55d=_0x1fdf98;
_0x12c55d<_0x30553b;
_0x12c55d++){
var _0x2b79cf=this['preRenderedChunks'][_0x2e7c5a%_0x2baf39][_0x12c55d%_0xa8eed1],_0x2ff5d3=-_0x2127e1+_0x12c55d*this['chunkSize']-_0x1d7261,_0x113d01=-_0x170ca8+_0x2e7c5a*this['chunkSize']-_0x1b2945;
ig['system']['context']['drawImage'](_0x2b79cf,_0x2ff5d3,_0x113d01);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x2ff5d3,_0x113d01,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x2b79cf['width']<this['chunkSize']&&_0x2ff5d3+_0x2b79cf['width']<ig['system']['realWidth']&&(_0x1d7261+=this['chunkSize']-_0x2b79cf['width'],_0x30553b++);

}this['repeat']&&_0x2b79cf['height']<this['chunkSize']&&_0x113d01+_0x2b79cf['height']<ig['system']['realHeight']&&(_0x1b2945+=this['chunkSize']-_0x2b79cf['height'],_0x2f6772++);

}
},'drawTiled':function(){
for(var _0x194d33=0x0,_0x13ed1e=null,_0x3dd13e=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x31b967=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x408243=this['scroll']['x']%this['tilesize'],_0x4130ff=this['scroll']['y']%this['tilesize'],_0x31b783=-_0x408243-this['tilesize'],_0x408243=ig['system']['width']+this['tilesize']-_0x408243,_0xed656=ig['system']['height']+this['tilesize']-_0x4130ff,_0x4ac513=-0x1,_0x4130ff=-_0x4130ff-this['tilesize'];
_0x4130ff<_0xed656;
_0x4ac513++,_0x4130ff+=this['tilesize']){
var _0x59c979=_0x4ac513+_0x31b967;
if(_0x59c979>=this['height']||0x0>_0x59c979){
if(!this['repeat'])continue;
_0x59c979=(_0x59c979%this['height']+this['height'])%this['height'];

}for(var _0x23051f=-0x1,_0x3734f3=_0x31b783;
_0x3734f3<_0x408243;
_0x23051f++,_0x3734f3+=this['tilesize']){
_0x194d33=_0x23051f+_0x3dd13e;
if(_0x194d33>=this['width']||0x0>_0x194d33){
if(!this['repeat'])continue;
_0x194d33=(_0x194d33%this['width']+this['width'])%this['width'];

}if(_0x194d33=this['data'][_0x59c979][_0x194d33])(_0x13ed1e=this['anims'][_0x194d33-0x1])?_0x13ed1e['draw'](_0x3734f3,_0x4130ff):this['tiles']['drawTile'](_0x3734f3,_0x4130ff,_0x194d33-0x1,this['tilesize']);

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

},'loadLevel':function(_0x16c2d4){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x4230b0=0x0;
_0x4230b0<_0x16c2d4['entities']['length'];
_0x4230b0++){
var _0x5a69a5=_0x16c2d4['entities'][_0x4230b0];
this['spawnEntity'](_0x5a69a5['type'],_0x5a69a5['x'],_0x5a69a5['y'],_0x5a69a5['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x4230b0=0x0;
_0x4230b0<_0x16c2d4['layer']['length'];
_0x4230b0++)if(_0x5a69a5=_0x16c2d4['layer'][_0x4230b0],'collision'==_0x5a69a5['name'])this['collisionMap']=new ig['CollisionMap'](_0x5a69a5['tilesize'],_0x5a69a5['data']);
else{
var _0x546c4a=new ig['BackgroundMap'](_0x5a69a5['tilesize'],_0x5a69a5['data'],_0x5a69a5['tilesetName']);
_0x546c4a['anims']=this['backgroundAnims'][_0x5a69a5['tilesetName']]||{

};
_0x546c4a['repeat']=_0x5a69a5['repeat'];
_0x546c4a['distance']=_0x5a69a5['distance'];
_0x546c4a['foreground']=!!_0x5a69a5['foreground'];
_0x546c4a['preRender']=!!_0x5a69a5['preRender'];
_0x546c4a['name']=_0x5a69a5['name'];
this['backgroundMaps']['push'](_0x546c4a);

}for(_0x4230b0=0x0;
_0x4230b0<this['entities']['length'];
_0x4230b0++)this['entities'][_0x4230b0]['ready']();

},'loadLevelDeferred':function(_0x4a7108){
this['_levelToLoad']=_0x4a7108;

},'getMapByName':function(_0x3aad43){
if('collision'==_0x3aad43)return this['collisionMap'];
for(var _0x51482c=0x0;
_0x51482c<this['backgroundMaps']['length'];
_0x51482c++)if(this['backgroundMaps'][_0x51482c]['name']==_0x3aad43)return this['backgroundMaps'][_0x51482c];
return null;

},'getEntityByName':function(_0x5ef70e){
return this['namedEntities'][_0x5ef70e];

},'getEntitiesByType':function(_0x1af0bb){
_0x1af0bb='string'===typeof _0x1af0bb?ig['global'][_0x1af0bb]:_0x1af0bb;
for(var _0xb7010c=[],_0x26f1c8=0x0;
_0x26f1c8<this['entities']['length'];
_0x26f1c8++){
var _0x500f6d=this['entities'][_0x26f1c8];
_0x500f6d instanceof _0x1af0bb&&!_0x500f6d['_killed']&&_0xb7010c['push'](_0x500f6d);

}return _0xb7010c;

},'spawnEntity':function(_0x464aec,_0x4872ca,_0x320387,_0x2a5bba){
var _0x810cc1='string'===typeof _0x464aec?ig['global'][_0x464aec]:_0x464aec;
if(!_0x810cc1)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x464aec;
_0x464aec=new _0x810cc1(_0x4872ca,_0x320387,_0x2a5bba||{

});
this['entities']['push'](_0x464aec);
_0x464aec['name']&&(this['namedEntities'][_0x464aec['name']]=_0x464aec);
return _0x464aec;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x5c5e2d){
_0x5c5e2d['name']&&delete this['namedEntities'][_0x5c5e2d['name']];
_0x5c5e2d['_killed']=!0x0;
_0x5c5e2d['type']=ig['Entity']['TYPE']['NONE'];
_0x5c5e2d['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x5c5e2d['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x5c5e2d);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x6f446d=0x0;
_0x6f446d<this['_deferredKill']['length'];
_0x6f446d++)this['_deferredKill'][_0x6f446d]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x6f446d]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x226475 in this['backgroundAnims']){
var _0x6f446d=this['backgroundAnims'][_0x226475],_0x335725;
for(_0x335725 in _0x6f446d)_0x6f446d[_0x335725]['update']();

}
},'updateEntities':function(){
for(var _0x425c8b=0x0;
_0x425c8b<this['entities']['length'];
_0x425c8b++){
var _0x1ece73=this['entities'][_0x425c8b];
_0x1ece73['_killed']||_0x1ece73['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x4ebfea;
for(_0x4ebfea=0x0;
_0x4ebfea<this['backgroundMaps']['length'];
_0x4ebfea++){
var _0x39ef2a=this['backgroundMaps'][_0x4ebfea];
if(_0x39ef2a['foreground'])break;
_0x39ef2a['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x39ef2a['draw']();

}this['drawEntities']();
for(_0x4ebfea;
_0x4ebfea<this['backgroundMaps']['length'];
_0x4ebfea++)_0x39ef2a=this['backgroundMaps'][_0x4ebfea],_0x39ef2a['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x39ef2a['draw']();

},'drawEntities':function(){
for(var _0x291f92=0x0;
_0x291f92<this['entities']['length'];
_0x291f92++)this['entities'][_0x291f92]['draw']();

},'checkEntities':function(){
for(var _0x5a94ad={

},_0x127ae3=0x0;
_0x127ae3<this['entities']['length'];
_0x127ae3++){
var _0x2697b6=this['entities'][_0x127ae3];
if(!(_0x2697b6['type']==ig['Entity']['TYPE']['NONE']&&_0x2697b6['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x2697b6['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x11f115={

},_0x1ea08f=Math['floor'](_0x2697b6['pos']['y']/this['cellSize']),_0x434595=Math['floor']((_0x2697b6['pos']['x']+_0x2697b6['size']['x'])/this['cellSize'])+0x1,_0x5e58fd=Math['floor']((_0x2697b6['pos']['y']+_0x2697b6['size']['y'])/this['cellSize'])+0x1,_0x506144=Math['floor'](_0x2697b6['pos']['x']/this['cellSize']);
_0x506144<_0x434595;
_0x506144++)for(var _0x1f6a6b=_0x1ea08f;
_0x1f6a6b<_0x5e58fd;
_0x1f6a6b++)if(_0x5a94ad[_0x506144])if(_0x5a94ad[_0x506144][_0x1f6a6b]){
for(var _0x201862=_0x5a94ad[_0x506144][_0x1f6a6b],_0x5ed901=0x0;
_0x5ed901<_0x201862['length'];
_0x5ed901++)_0x2697b6['touches'](_0x201862[_0x5ed901])&&!_0x11f115[_0x201862[_0x5ed901]['id']]&&(_0x11f115[_0x201862[_0x5ed901]['id']]=!0x0,ig['Entity']['checkPair'](_0x2697b6,_0x201862[_0x5ed901]));
_0x201862['push'](_0x2697b6);

}else _0x5a94ad[_0x506144][_0x1f6a6b]=[_0x2697b6];
else _0x5a94ad[_0x506144]={

},_0x5a94ad[_0x506144][_0x1f6a6b]=[_0x2697b6];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x45bc35,_0x4c3f11){
return _0x45bc35['zIndex']-_0x4c3f11['zIndex'];

},'POS_X':function(_0x5ac67b,_0x3086bf){
return _0x5ac67b['pos']['x']+_0x5ac67b['size']['x']-(_0x3086bf['pos']['x']+_0x3086bf['size']['x']);

},'POS_Y':function(_0x4d0a58,_0xa60db9){
return _0x4d0a58['pos']['y']+_0x4d0a58['size']['y']-(_0xa60db9['pos']['y']+_0xa60db9['size']['y']);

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
'CRISP':function(_0x5001f2,_0x4e1d87){
_0x4e1d87['imageSmoothingEnabled']=_0x4e1d87['msImageSmoothingEnabled']=_0x4e1d87['mozImageSmoothingEnabled']=_0x4e1d87['oImageSmoothingEnabled']=!0x1;
_0x5001f2['style']['imageRendering']='-moz-crisp-edges';
_0x5001f2['style']['imageRendering']='-o-crisp-edges';
_0x5001f2['style']['imageRendering']='-webkit-optimize-contrast';
_0x5001f2['style']['imageRendering']='crisp-edges';
_0x5001f2['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x216845,_0x191836){
_0x191836['imageSmoothingEnabled']=_0x191836['msImageSmoothingEnabled']=_0x191836['mozImageSmoothingEnabled']=_0x191836['oImageSmoothingEnabled']=!0x0;
_0x216845['style']['imageRendering']='';
_0x216845['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x1be55d=!0x1;
try{
_0x1be55d=window['self']!==window['top'],!0x1===_0x1be55d&&(_0x1be55d=0x0<window['frames']['length']);

}catch(_0x46607c){
_0x1be55d=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x4ed748){
var _0x11049c=_0x4ed748['target']['tagName'];
if(!('INPUT'==_0x11049c||'TEXTAREA'==_0x11049c))if(_0x11049c='keydown'==_0x4ed748['type']?_0x4ed748['keyCode']:0x2==_0x4ed748['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x1be55d&&0x0>_0x11049c&&window['focus'](),('touchstart'==_0x4ed748['type']||'mousedown'==_0x4ed748['type'])&&this['mousemove'](_0x4ed748),_0x11049c=this['bindings'][_0x11049c])this['actions'][_0x11049c]=!0x0,this['locks'][_0x11049c]||(this['presses'][_0x11049c]=!0x0,this['locks'][_0x11049c]=!0x0),_0x4ed748['stopPropagation'](),_0x4ed748['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x2b821f){
var _0x58f808=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x43fabe={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x43fabe=ig['system']['canvas']['getBoundingClientRect']());
_0x2b821f=_0x2b821f['touches']?_0x2b821f['touches'][0x0]:_0x2b821f;
this['mouse']['x']=(_0x2b821f['clientX']-_0x43fabe['left'])/_0x58f808;
this['mouse']['y']=(_0x2b821f['clientY']-_0x43fabe['top'])/_0x58f808;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x56d395){

}
},'keyup':function(_0x391ac6){
var _0x53cef5=_0x391ac6['target']['tagName'];
if(!('INPUT'==_0x53cef5||'TEXTAREA'==_0x53cef5))if(_0x53cef5=this['bindings']['keyup'==_0x391ac6['type']?_0x391ac6['keyCode']:0x2==_0x391ac6['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x53cef5]=!0x0;
_0x391ac6['stopPropagation']();
_0x391ac6['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5ea2e2){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'montserratBold','source':'media/fonts/montserrat-bold'
},{
'name':'comfortaa','source':'media/fonts/comfortaa-variablefont-wght'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x559aab=document['createElement']('style');
_0x559aab['type']='text/css';
for(var _0x2bb94f='',_0x187b28=0x0;
_0x187b28<this['fonts']['length'];
_0x187b28++)var _0x16394d=this['fonts'][_0x187b28],_0x2bb94f=_0x2bb94f+('@font-face\x20{
font-family:\x20\x27'+_0x16394d['name']+'\x27;
src:\x20url(\x27'+_0x16394d['source']+'.ttf\x27)\x20format(\x27OpenType\x27)
}');
_0x559aab['appendChild'](document['createTextNode'](_0x2bb94f));
document['head']['appendChild'](_0x559aab);

}
},'isValid':function(){
for(var _0x168bc1=0x0;
_0x168bc1<this['fonts']['length'];
_0x168bc1++)if(!this['_isValidName'](this['fonts'][_0x168bc1]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x37e32e){
return-0x1==_0x37e32e['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x51324a,_0x195618){
this['onload']=_0x51324a;
this['onerror']=_0x195618;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x285682=[],_0x322f2e=0x0;
_0x322f2e<this['fontInfo']['fonts']['length'];
_0x322f2e++){
var _0x182269=new FontFaceObserver(this['fontInfo']['fonts'][_0x322f2e]['name']);
_0x285682['push'](_0x182269['load']());

}Promise['all'](_0x285682)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x2fadec,_0x341940,_0x1d71c2,_0x4561d0){
if(this['JQUERYAVAILABLE'])_0x2fadec['on'](_0x341940,_0x1d71c2);
else _0x2fadec['addEventListener'](_0x341940,_0x1d71c2,_0x4561d0);

},'create':function(_0x765206){
return this['JQUERYAVAILABLE']?$('<'+_0x765206+'>'):ig['$new'](_0x765206);

},'getElementByClass':function(_0x44d216){
return this['JQUERYAVAILABLE']?$('.'+_0x44d216):document['getElementsByClassName'](_0x44d216);

},'getElementById':function(_0x4bbefc){
return this['JQUERYAVAILABLE']?0x0<$(_0x4bbefc)['length']?$(_0x4bbefc):null:ig['$'](_0x4bbefc);

},'appendChild':function(_0x2f5d3d,_0x420d25){
this['JQUERYAVAILABLE']?_0x2f5d3d['append'](_0x420d25):_0x2f5d3d['appendChild'](_0x420d25);

},'appendToBody':function(_0x258692){
this['JQUERYAVAILABLE']?$('body')['append'](_0x258692):document['body']['appendChild'](_0x258692);

},'resize':function(_0x304eb0,_0x28e6f6,_0x19a796){
if(this['JQUERYAVAILABLE'])_0x304eb0['width'](_0x28e6f6['toFixed'](0x2)),_0x304eb0['height'](_0x19a796['toFixed'](0x2));
else{
var _0x1fb8b8=_0x304eb0['style']['visibility'];
_0x28e6f6='width:'+_0x28e6f6['toFixed'](0x2)+'px;
\x20height:'+_0x19a796['toFixed'](0x2)+'px;
';
this['attr'](_0x304eb0,'style',_0x28e6f6);
_0x304eb0['style']['visibility']=_0x1fb8b8;

}
},'resizeOffsetLeft':function(_0x32883c,_0x3868ae,_0x70b8c2,_0x4e8b3c){
if(this['JQUERYAVAILABLE'])_0x32883c['width'](_0x3868ae['toFixed'](0x2)),_0x32883c['height'](_0x70b8c2['toFixed'](0x2)),_0x32883c['css']('left',_0x4e8b3c);
else{
var _0x2ff225=_0x32883c['style']['visibility'];
_0x3868ae='width:'+_0x3868ae['toFixed'](0x2)+'px;
\x20height:'+_0x70b8c2['toFixed'](0x2)+'px;
\x20left:\x20'+_0x4e8b3c['toFixed'](0x2)+'px;
';
this['attr'](_0x32883c,'style',_0x3868ae);
_0x32883c['style']['visibility']=_0x2ff225;

}
},'resizeOffset':function(_0x35de9e,_0x1bd19b,_0x4506b6,_0x1d5d5b,_0x4c74f5){
if(this['JQUERYAVAILABLE'])_0x35de9e['width'](_0x1bd19b['toFixed'](0x2)),_0x35de9e['height'](_0x4506b6['toFixed'](0x2)),_0x35de9e['css']('left',_0x1d5d5b),_0x35de9e['css']('top',_0x4c74f5);
else{
var _0x1ace08=_0x35de9e['style']['visibility'];
_0x1bd19b='width:'+_0x1bd19b['toFixed'](0x2)+'px;
\x20height:'+_0x4506b6['toFixed'](0x2)+'px;
\x20left:\x20'+_0x1d5d5b['toFixed'](0x2)+'px;
\x20top:\x20'+_0x4c74f5['toFixed'](0x2)+'px;
';
this['attr'](_0x35de9e,'style',_0x1bd19b);
_0x35de9e['style']['visibility']=_0x1ace08;

}
},'css':function(_0x414de6,_0x53f500){
if(this['JQUERYAVAILABLE'])_0x414de6['css'](_0x53f500);
else{
var _0x897cd7='',_0x218583;
for(_0x218583 in _0x53f500)_0x897cd7+=_0x218583+':'+_0x53f500[_0x218583]+';
';
this['attr'](_0x414de6,'style',_0x897cd7);

}
},'getOffsets':function(_0x1fe9b9){
return this['JQUERYAVAILABLE']?(_0x1fe9b9=_0x1fe9b9['offset'](),{
'left':_0x1fe9b9['left'],'top':_0x1fe9b9['top']
}):{
'left':_0x1fe9b9['offsetLeft'],'top':_0x1fe9b9['offsetTop']
};

},'attr':function(_0x4ec9de,_0x15d493,_0x41e9a5){
if('undefined'===typeof _0x41e9a5)return this['JQUERYAVAILABLE']?_0x4ec9de['attr'](_0x15d493):_0x4ec9de['getAttribute'](_0x15d493);
this['JQUERYAVAILABLE']?_0x4ec9de['attr'](_0x15d493,_0x41e9a5):_0x4ec9de['setAttribute'](_0x15d493,_0x41e9a5);

},'show':function(_0x32501b){
_0x32501b&&'undefined'!==typeof _0x32501b&&(this['JQUERYAVAILABLE']?(_0x32501b['show'](),_0x32501b['css']('visibility','visible')):_0x32501b&&(_0x32501b['style']?_0x32501b['style']['visibility']='visible':_0x32501b[0x0]&&(_0x32501b[0x0]['style']['visibility']='visible')));

},'hide':function(_0x4a3bae){
_0x4a3bae&&'undefined'!==typeof _0x4a3bae&&(this['JQUERYAVAILABLE']?(_0x4a3bae['hide'](),_0x4a3bae['css']('visibility','hidden')):_0x4a3bae&&(_0x4a3bae['style']?_0x4a3bae['style']['visibility']='hidden':_0x4a3bae[0x0]&&(_0x4a3bae[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x431ef3){
for(var _0x25c730=window['location']['search']['substring'](0x1)['split']('&'),_0x786648=0x0;
_0x786648<_0x25c730['length'];
_0x786648++){
var _0x551f30=_0x25c730[_0x786648]['split']('=');
if(decodeURIComponent(_0x551f30[0x0])==_0x431ef3)return decodeURIComponent(_0x551f30[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x59bc6d=this['getQueryVariable']('device');
if(_0x59bc6d)switch(_0x59bc6d){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0xf67aab=this['getQueryVariable']('force-rotate');
if(_0xf67aab)switch(_0xf67aab){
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
Vector2=function(_0x4066ca,_0x17e92f){
this['x']=_0x4066ca||0x0;
this['y']=_0x17e92f||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x5d3350){
typeof _0x5d3350===this['valType']&&(this['y']=_0x5d3350);
return this['y'];

},'col':function(_0x5ee8e7){
typeof _0x5ee8e7===this['valType']&&(this['x']=_0x5ee8e7);
return this['x'];

},'add':function(_0x15e644){
_0x15e644 instanceof Vector2?(this['x']+=_0x15e644['x'],this['y']+=_0x15e644['y']):(this['x']+=_0x15e644,this['y']+=_0x15e644);
return this;

},'sub':function(_0xf326c6){
_0xf326c6 instanceof Vector2?(this['x']-=_0xf326c6['x'],this['y']-=_0xf326c6['y']):(this['x']-=_0xf326c6,this['y']-=_0xf326c6);
return this;

},'mul':function(_0x20b450){
_0x20b450 instanceof Vector2?(this['x']*=_0x20b450['x'],this['y']*=_0x20b450['y']):(this['x']*=_0x20b450,this['y']*=_0x20b450);
return this;

},'div':function(_0xe90f8c){
_0xe90f8c instanceof Vector2?(0x0!=_0xe90f8c['x']&&(this['x']/=_0xe90f8c['x']),0x0!=_0xe90f8c['y']&&(this['y']/=_0xe90f8c['y'])):0x0!=_0xe90f8c&&(this['x']/=_0xe90f8c,this['y']/=_0xe90f8c);
return this;

},'equals':function(_0x12a5fa){
return this['x']==_0x12a5fa['x']&&this['y']==_0x12a5fa['y'];

},'dot':function(_0x4e5caa){
return this['x']*_0x4e5caa['x']+this['y']*_0x4e5caa['y'];

},'cross':function(_0x1b57bf){
return this['x']*_0x1b57bf['y']-this['y']*_0x1b57bf['x'];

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

},'angleTo':function(_0x4d1505){
return Math['acos'](this['dot'](_0x4d1505)/(this['length']()*_0x4d1505['length']()));

},'toArray':function(_0x9510a8){
return[this['x'],this['y']]['slice'](0x0,_0x9510a8||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x19d06b,_0x137b53){
this['x']=_0x19d06b;
this['y']=_0x137b53;
return this;

},'unit':function(){
var _0xa1415d=this['length']();
if(0x0<_0xa1415d)return new Vector2(this['x']/_0xa1415d,this['y']/_0xa1415d);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x40738b=this['x'];
this['x']=-this['y'];
this['y']=_0x40738b;
return this;

},'turnLeft':function(){
var _0xfec8d2=this['x'];
this['x']=this['y'];
this['y']=-_0xfec8d2;
return this;

},'rotate':function(_0x4c9369){
var _0x2775f6=this['clone']();
this['x']=_0x2775f6['x']*Math['cos'](_0x4c9369)-_0x2775f6['y']*Math['sin'](_0x4c9369);
this['y']=_0x2775f6['x']*Math['sin'](_0x4c9369)+_0x2775f6['y']*Math['cos'](_0x4c9369);
return this;

}
};
Vector2['negative']=function(_0x18becb){
return new Vector2(-_0x18becb['x'],-_0x18becb['y']);

};
Vector2['add']=function(_0x4e3c06,_0x62c6ff){
return _0x62c6ff instanceof Vector2?new Vector2(_0x4e3c06['x']+_0x62c6ff['x'],_0x4e3c06['y']+_0x62c6ff['y']):new Vector2(_0x4e3c06['x']+v,_0x4e3c06['y']+v);

};
Vector2['subtract']=function(_0x1fb07e,_0x38dc80){
return _0x38dc80 instanceof Vector2?new Vector2(_0x1fb07e['x']-_0x38dc80['x'],_0x1fb07e['y']-_0x38dc80['y']):new Vector2(_0x1fb07e['x']-v,_0x1fb07e['y']-v);

};
Vector2['multiply']=function(_0x3ad0b,_0x57e334){
return _0x57e334 instanceof Vector2?new Vector2(_0x3ad0b['x']*_0x57e334['x'],_0x3ad0b['y']*_0x57e334['y']):new Vector2(_0x3ad0b['x']*v,_0x3ad0b['y']*v);

};
Vector2['divide']=function(_0x2a3d75,_0x43ce48){
return _0x43ce48 instanceof Vector2?new Vector2(_0x2a3d75['x']/_0x43ce48['x'],_0x2a3d75['y']/_0x43ce48['y']):new Vector2(_0x2a3d75['x']/v,_0x2a3d75['y']/v);

};
Vector2['equals']=function(_0x2a860d,_0x357034){
return _0x2a860d['x']==_0x357034['x']&&_0x2a860d['y']==_0x357034['y'];

};
Vector2['dot']=function(_0x1e97d3,_0x47ff07){
return _0x1e97d3['x']*_0x47ff07['x']+_0x1e97d3['y']*_0x47ff07['y'];

};
Vector2['cross']=function(_0x5e7171,_0x37752f){
return _0x5e7171['x']*_0x37752f['y']-_0x5e7171['y']*_0x37752f['x'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x0,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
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
},'init':function(_0x495478){
this['domHandler']=_0x495478;
if('undefined'===typeof _0x495478)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0xb8199c=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0xb8199c['x'],this['mobile']['actualSize']['y']/_0xb8199c['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x2e003c=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x2e003c=_0x2e003c['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0xb8199c['x']*_0x2e003c;
this['mobile']['actualSize']['y']=_0xb8199c['y']*_0x2e003c;
this['scaleRatioMultiplier']['x']=_0x2e003c;
this['scaleRatioMultiplier']['y']=_0x2e003c;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0xb8199c=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0xb8199c['x'],this['desktop']['actualSize']['y']/_0xb8199c['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x2e003c=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x2e003c=_0x2e003c['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0xb8199c['x']*_0x2e003c,this['desktop']['actualSize']['y']=_0xb8199c['y']*_0x2e003c,this['scaleRatioMultiplier']['x']=_0x2e003c,this['scaleRatioMultiplier']['y']=_0x2e003c);

},'resizeLayers':function(){
for(var _0x199ebc=0x0;
_0x199ebc<this['coreDivsToResize']['length'];
_0x199ebc++){
var _0x47b853=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x199ebc]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x13a095=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x1dda79=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x13a095&&(_0x13a095=0x0);
0x0>_0x1dda79&&(_0x1dda79=0x0);
ig['domHandler']['resizeOffset'](_0x47b853,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x13a095,_0x1dda79);
var _0x10e3bb=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x47b853,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x10e3bb=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x13a095=Math['min'](_0x10e3bb['x'],_0x10e3bb['y']),_0x10e3bb=this['mobile']['actualResolution']['y']*_0x13a095,_0xd92ad4=this['mobile']['actualResolution']['x']*_0x13a095,_0x13a095=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x10e3bb/0x2),_0x1dda79=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0xd92ad4/0x2);
0x0>_0x13a095&&(_0x13a095=0x0);
0x0>_0x1dda79&&(_0x1dda79=0x0);
ig['domHandler']['resizeOffset'](_0x47b853,Math['floor'](_0x10e3bb),Math['floor'](_0xd92ad4),_0x13a095,_0x1dda79);

}
}else ig['domHandler']['resize'](_0x47b853,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x47b853,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x13a095=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x1dda79=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x13a095&&(_0x13a095=0x0),0x0>_0x1dda79&&(_0x1dda79=0x0),ig['domHandler']['resizeOffset'](_0x47b853,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x13a095,_0x1dda79));

}for(var _0x1bbf35 in this['adsToResize'])_0x199ebc=ig['domHandler']['getElementById']('#'+_0x1bbf35),_0x47b853=ig['domHandler']['getElementById']('#'+_0x1bbf35+'-Box'),_0x10e3bb=(window['innerWidth']-this['adsToResize'][_0x1bbf35]['box-width'])/0x2+'px',_0x13a095=(window['innerHeight']-this['adsToResize'][_0x1bbf35]['box-height'])/0x2+'px',_0x199ebc&&ig['domHandler']['css'](_0x199ebc,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x47b853&&ig['domHandler']['css'](_0x47b853,{
'left':_0x10e3bb,'top':_0x13a095
});
_0x199ebc=ig['domHandler']['getElementById']('#canvas');
_0x47b853=ig['domHandler']['getOffsets'](_0x199ebc);
_0x199ebc=_0x47b853['left'];
_0x47b853=_0x47b853['top'];
_0x10e3bb=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x1bbf35 in this['dynamicClickableEntityDivs']){
_0x13a095=ig['domHandler']['getElementById']('#'+_0x1bbf35);
if(ig['ua']['mobile']){
var _0xd92ad4=this['dynamicClickableEntityDivs'][_0x1bbf35]['entity_pos_x'],_0x3ca9a8=this['dynamicClickableEntityDivs'][_0x1bbf35]['entity_pos_y'],_0x138e6d=this['dynamicClickableEntityDivs'][_0x1bbf35]['width'],_0x1dda79=this['dynamicClickableEntityDivs'][_0x1bbf35]['height'];
this['disableStretchToFitOnMobileFlag']?(_0xd92ad4=Math['floor'](_0x199ebc+_0xd92ad4*this['scaleRatioMultiplier']['x'])+'px',_0x3ca9a8=Math['floor'](_0x47b853+_0x3ca9a8*this['scaleRatioMultiplier']['y'])+'px',_0x138e6d=Math['floor'](_0x138e6d*this['scaleRatioMultiplier']['x'])+'px',_0x1dda79=Math['floor'](_0x1dda79*this['scaleRatioMultiplier']['y'])+'px'):(_0xd92ad4=Math['floor'](_0xd92ad4*this['sizeRatio']['x'])+'px',_0x3ca9a8=Math['floor'](_0x3ca9a8*this['sizeRatio']['y'])+'px',_0x138e6d=Math['floor'](_0x138e6d*this['sizeRatio']['x'])+'px',_0x1dda79=Math['floor'](_0x1dda79*this['sizeRatio']['y'])+'px');

}else _0xd92ad4=this['dynamicClickableEntityDivs'][_0x1bbf35]['entity_pos_x'],_0x3ca9a8=this['dynamicClickableEntityDivs'][_0x1bbf35]['entity_pos_y'],_0x138e6d=this['dynamicClickableEntityDivs'][_0x1bbf35]['width'],_0x1dda79=this['dynamicClickableEntityDivs'][_0x1bbf35]['height'],this['enableStretchToFitOnDesktopFlag']?(_0xd92ad4=Math['floor'](_0xd92ad4*this['sizeRatio']['x'])+'px',_0x3ca9a8=Math['floor'](_0x3ca9a8*this['sizeRatio']['y'])+'px',_0x138e6d=Math['floor'](_0x138e6d*this['sizeRatio']['x'])+'px',_0x1dda79=Math['floor'](_0x1dda79*this['sizeRatio']['y'])+'px'):(_0xd92ad4=Math['floor'](_0x199ebc+_0xd92ad4*this['scaleRatioMultiplier']['x'])+'px',_0x3ca9a8=Math['floor'](_0x47b853+_0x3ca9a8*this['scaleRatioMultiplier']['y'])+'px',_0x138e6d=Math['floor'](_0x138e6d*this['scaleRatioMultiplier']['x'])+'px',_0x1dda79=Math['floor'](_0x1dda79*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x13a095,{
'float':'left','position':'absolute','left':_0xd92ad4,'top':_0x3ca9a8,'width':_0x138e6d,'height':_0x1dda79,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x1bbf35]['font-size']&&ig['domHandler']['css'](_0x13a095,{
'font-size':this['dynamicClickableEntityDivs'][_0x1bbf35]['font-size']*_0x10e3bb+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
if(ig['ua']['android']&&window['innerHeight']+0xc8<screen['availHeight'])return;
var _0x57d465=!0x1,_0x57d465=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x4a4d96=this['domHandler']['getElementById']('#orientate'),_0x493688=this['domHandler']['getElementById']('#game');
_0x57d465?(this['domHandler']['show'](_0x4a4d96),this['domHandler']['hide'](_0x493688),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x493688),this['domHandler']['hide'](_0x4a4d96),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x1a6108 in this['adsToResize']){
var _0x3420fd=ig['domHandler']['getElementById']('#'+_0x1a6108),_0x2c0ff2=ig['domHandler']['getElementById']('#'+_0x1a6108+'-Box'),_0x1fa745=(window['innerWidth']-this['adsToResize'][_0x1a6108]['box-width'])/0x2+'px',_0xd3afb4=(window['innerHeight']-this['adsToResize'][_0x1a6108]['box-height'])/0x2+'px';
_0x3420fd&&ig['domHandler']['css'](_0x3420fd,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x2c0ff2&&ig['domHandler']['css'](_0x2c0ff2,{
'left':_0x1fa745,'top':_0xd3afb4
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x4d7052){
_0x4d7052['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x16db5b){
_0x16db5b['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x50fbe5){
_0x50fbe5['preventDefault']();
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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):window['addEventListener']('resize',this['orientationHandler']['bind'](this));
document['ontouchmove']=function(_0x1318c9){
window['scrollTo'](0x0,0x1);
_0x1318c9['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x216739=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x29e634='ontouchstart'in document['documentElement'];
if(_0x216739&&_0x29e634){
var _0x98f245=_0x216739=!0x1,_0x2bcf73=0x0,_0x1a116e=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x216739=!0x0);

}catch(_0x1e8a62){

}try{
if(_0x216739)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x455144){

}_0x216739=document['head']||document['body'];
_0x29e634=document['createElement']('style');
_0x29e634['type']='text/css';
_0x29e634['styleSheet']?_0x29e634['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x29e634['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x216739['appendChild'](_0x29e634);
try{
addEventListener('test',null,{
get 'passive'(){
_0x98f245=!0x0;

}
});

}catch(_0x17d4fa){

}document['addEventListener']('touchstart',function(_0x1a66a9){
0x1===_0x1a66a9['touches']['length']&&(_0x2bcf73=_0x1a66a9['touches'][0x0]['clientY'],_0x1a116e=0x0===window['pageYOffset']);

},!!_0x98f245&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0xc3c940){
var _0xc12ddf;
if(_0xc12ddf=_0x1a116e){
_0x1a116e=!0x1;
_0xc12ddf=_0xc3c940['touches'][0x0]['clientY'];
var _0x988164=_0xc12ddf-_0x2bcf73;
_0xc12ddf=(_0x2bcf73=_0xc12ddf,0x0<_0x988164);

}if(_0xc12ddf)return _0xc3c940['preventDefault']();

},!!_0x98f245&&{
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
},'run':function(_0x5109d6,_0x3c7baf){
if(this['apiAvailable'][_0x5109d6])this['apiAvailable'][_0x5109d6](_0x3c7baf);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x1d8010){
this['debug']&&console['log']('play\x20sound\x20',_0x1d8010);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x5cfcb3){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x5cfcb3?this['stayMuteFlag']=!0x0:_0x5cfcb3&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x57815d){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x57815d?this['stayMuteFlag']=!0x1:_0x57815d&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x136f7b,_0x368853){
this['parent'](_0x136f7b,_0x368853);
for(var _0x55a8ab in _0x136f7b)this['soundList'][_0x55a8ab]=_0x55a8ab,ig['music']['add'](_0x136f7b[_0x55a8ab]['path']+'.*',_0x55a8ab);
_0x368853&&_0x368853['loop']&&(ig['music']['loop']=_0x368853['loop']);

},'play':function(_0x348b0c){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x348b0c?ig['music']['play'](_0x348b0c):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x28e52b){
console['log']('impactmusic:',_0x28e52b);
ig['music']['volume']=0x0>_0x28e52b?0x0:isNaN(_0x28e52b)?0x1:0x1<_0x28e52b?0x1:_0x28e52b;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x4746e1){
this['parent'](_0x4746e1);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x2f83b5){
this['parent'](_0x2f83b5);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x2faad8,_0x164a31){
this['parent'](_0x2faad8,_0x164a31);
for(var _0x54446 in _0x2faad8){
var _0x63fa28=new ig['Sound'](_0x2faad8[_0x54446]['path']+'.*');
this['soundList'][_0x54446]=_0x63fa28;

}
},'play':function(_0x5ee508){
this['stayMuteFlag']||('object'===typeof _0x5ee508?(console['log'](_0x5ee508+'\x20exists'),_0x5ee508['play']()):'string'===typeof _0x5ee508&&this['soundList'][_0x5ee508]['play']());

},'stop':function(_0x17153b){
this['parent'](_0x17153b);
_0x17153b['stop']();

},'volume':function(_0x3d6d7b){
ig['soundManager']['volume']=0x0>_0x3d6d7b?0x0:isNaN(_0x3d6d7b)?0x1:0x1<_0x3d6d7b?0x1:_0x3d6d7b;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0xebbc33){
this['parent'](_0xebbc33);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x21216d){
this['parent'](_0x21216d);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x42e20e,_0x149804){
this['parent'](_0x42e20e,_0x149804);
for(var _0x20f85e in _0x42e20e){
var _0x3c5130=_0x42e20e[_0x20f85e]['path'],_0x3c5130=new Howl({
'src':[_0x3c5130+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3c5130+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x20f85e]=_0x3c5130;

}
},'play':function(_0x1a5448){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x1a5448?_0x1a5448['play']():'string'===typeof _0x1a5448&&this['soundList'][_0x1a5448]['play']());

},'stop':function(_0x5469b1){
this['parent'](_0x5469b1);
'object'===typeof _0x5469b1?_0x5469b1['stop']():'string'===typeof _0x5469b1&&this['soundList'][_0x5469b1]['stop']();

},'volume':function(_0x213f1d){
for(var _0x1b3233 in this['soundList']){
if(0x0>_0x213f1d){
this['soundList'][_0x1b3233]['volume'](0x0);
break;

}isNaN(_0x213f1d)?this['soundList'][_0x1b3233]['volume'](0x1):0x1<_0x213f1d?this['soundList'][_0x1b3233]['volume'](0x1):this['soundList'][_0x1b3233]['volume'](_0x213f1d);

}
},'getVolume':function(){
for(var _0x3d70b4 in this['soundList'])return this['soundList'][_0x3d70b4]['volume']();

},'mute':function(_0x568418){
this['parent'](_0x568418);
Howler['mute'](!0x0);

},'unmute':function(_0x5d966f){
this['parent'](_0x5d966f);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x270f5d,_0x344592){
this['parent'](_0x270f5d,_0x344592);
for(var _0x2779ee in _0x270f5d){
var _0x4836dc=_0x270f5d[_0x2779ee]['path'],_0x4836dc=new Howl({
'src':[_0x4836dc+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x4836dc+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x2779ee]=_0x4836dc;

}
},'play':function(_0x1e1b31){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x1e1b31)this['bgmPlaying']=!0x0,_0x1e1b31['play']();
else if('string'===typeof _0x1e1b31)this['bgmPlaying']=!0x0,this['soundList'][_0x1e1b31]['play']();
else for(var _0x3a434b in this['soundList']){
this['soundList'][_0x3a434b]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x4f442c){
this['parent'](_0x4f442c);
if(this['bgmPlaying']){
for(var _0x328fae in this['soundList'])this['soundList'][_0x328fae]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x4a746f){
console['log']('howler',_0x4a746f);
for(var _0x2c7315 in this['soundList']){
if(0x0>_0x4a746f){
this['soundList'][_0x2c7315]['volume'](0x0);
break;

}isNaN(_0x4a746f)?this['soundList'][_0x2c7315]['volume'](0x1):0x1<_0x4a746f?this['soundList'][_0x2c7315]['volume'](0x1):this['soundList'][_0x2c7315]['volume'](_0x4a746f);

}
},'getVolume':function(){
for(var _0x524045 in this['soundList'])return this['soundList'][_0x524045]['volume']();

},'mute':function(_0x382ac4){
this['parent'](_0x382ac4);
Howler['mute'](!0x0);

},'unmute':function(_0x894c3a){
this['parent'](_0x894c3a);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x3710d2,_0x11a588){
this['parent'](_0x3710d2,_0x11a588);
for(var _0x20741e in _0x3710d2){
this['soundList'][_0x20741e]=_0x20741e;
var _0x1b7605=_0x3710d2[_0x20741e]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x1b7605+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1b7605+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x3710d2[_0x20741e]['startMp3'],'end':_0x3710d2[_0x20741e]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x55523c){
console['log']('jukebox:',_0x55523c);
0x0>=_0x55523c?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x55523c)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x55523c?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x55523c);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x589260){
this['parent'](_0x589260);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x4d098d){
this['parent'](_0x4d098d);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x5daf87){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x43a923){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x5885d0){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x5daf87));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x5daf87,this['initWebAudio'](_0x5daf87));

},'initWebAudio':function(_0x2ee661){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x167de7='start',_0x54f7ca='stop',_0x24471d=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x24471d['start']&&(_0x167de7='noteOn');
this['webaudio']['compatibility']['start']=_0x167de7;
'function'!==typeof _0x24471d['stop']&&(_0x54f7ca='noteOff');
this['webaudio']['compatibility']['stop']=_0x54f7ca;
for(var _0x4d5096 in _0x2ee661){
this['soundList'][_0x4d5096]=_0x4d5096;
var _0x54f7ca=_0x2ee661[_0x4d5096]['path'],_0x167de7=_0x54f7ca+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x324c33=_0x54f7ca+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x324c33=_0x167de7):(_0x54f7ca=navigator['userAgent']['toLowerCase'](),-0x1!=_0x54f7ca['indexOf']('safari')&&-0x1>=_0x54f7ca['indexOf']('chrome')&&(_0x324c33=_0x167de7),_0x54f7ca['indexOf']('win64')&&(_0x324c33=_0x167de7));
var _0x4a4384=new XMLHttpRequest();
_0x4a4384['open']('GET',_0x324c33,!0x0);
_0x4a4384['responseType']='arraybuffer';
_0x4a4384['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x4a4384['response'],function(_0x5b6825){
this['webaudio']['buffer']=_0x5b6825;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x324c33+'\x22.');

});

}['bind'](this);
_0x4a4384['send']();
if(0x4==_0x4a4384['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0xeff4cc){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x2ee661));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x4bde3b=function(){
var _0xbded4=webaudio['context'],_0x3a2d7c=_0xbded4['createBuffer'](0x1,0x1,0x5622),_0x2bcfc3=_0xbded4['createBufferSource']();
_0x2bcfc3['buffer']=_0x3a2d7c;
_0x2bcfc3['connect'](_0xbded4['destination']);
'undefined'===typeof _0x2bcfc3['start']?_0x2bcfc3['noteOn'](0x0):_0x2bcfc3['start'](0x0);
setTimeout(function(){
(_0x2bcfc3['playbackState']===_0x2bcfc3['PLAYING_STATE']||_0x2bcfc3['playbackState']===_0x2bcfc3['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x4bde3b,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x4bde3b,!0x1);

}
},'initHTML5Audio':function(_0x57a7bf){
if(this['useHTML5Audio']&&this['audio']){
var _0x5d5c71=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x5d5c71['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x5d5c71['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x5d5c71['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x5d5c71['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x5d5c71['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x5d5c71['canPlayType']('audio/x-m4a;
')||_0x5d5c71['canPlayType']('audio/m4a;
')||_0x5d5c71['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x5d5c71['canPlayType']('audio/x-mp4;
')||_0x5d5c71['canPlayType']('audio/mp4;
')||_0x5d5c71['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x5d5c71['canPlayType']('audio/webm;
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
for(var _0x46123d in _0x57a7bf){
this['soundList'][_0x46123d]=_0x46123d;
var _0x1a86e4=_0x57a7bf[_0x46123d]['path'],_0x5d5c71=_0x1a86e4+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1a86e4=_0x1a86e4+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x4dd494=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x4dd494=_0x5d5c71:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x4dd494=_0x1a86e4);
if(_0x4dd494){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x4dd494=_0x1a86e4):(_0x57a7bf=navigator['userAgent']['toLowerCase'](),-0x1!=_0x57a7bf['indexOf']('safari')&&-0x1>=_0x57a7bf['indexOf']('chrome')&&(_0x4dd494=_0x1a86e4));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x4dd494;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x4dd494;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x620ee5=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x620ee5,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x620ee5,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0xe8624f,_0x31978c){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x31978c&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x33b458='start',_0x30de10='stop',_0x26eca4=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x26eca4['start']&&(_0x33b458='noteOn');
this['webaudio']['compatibility']['start']=_0x33b458;
'function'!==typeof _0x26eca4['stop']&&(_0x30de10='noteOff');
this['webaudio']['compatibility']['stop']=_0x30de10;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0xf44a2e){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0xe8624f||isNaN(_0xe8624f))_0xe8624f=0x0,this['pausedTime']&&(_0xe8624f=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0xe8624f,this['webaudio']['buffer']['duration']-_0xe8624f),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0xe8624f));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0xe8624f);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x51e6b0=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0xe8624f)&&(_0xe8624f=0x0,this['pausedTime']&&(_0xe8624f=this['pausedTime'])),_0x33b458=this['_duration']-_0xe8624f,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x4d700f=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x4d700f;

}this['play']();

}['bind'](this),0x3e8*_0x33b458+this['playDelay']),0x4===_0x51e6b0['readyState']||!_0x51e6b0['readyState']&&navigator['isCocoonJS'])_0x51e6b0['readyState']=0x4,_0x51e6b0['currentTime']=_0xe8624f,_0x51e6b0['muted']=this['muteFlag']||_0x51e6b0['muted'],_0x51e6b0['volume']=this['_volume'],setTimeout(function(){
_0x51e6b0['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x2024d4=function(){
typeof('function'==this['play'])&&(this['play'](),_0x51e6b0['removeEventListener']('canplaythrough',_0x2024d4,!0x1));

}['bind'](this);
_0x51e6b0['addEventListener']('canplaythrough',_0x2024d4,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x19eb06=this['audio'];
0x4==_0x19eb06['readyState']&&(this['pausedTime']=_0x19eb06['currentTime'],_0x19eb06['currentTime']=0x0,_0x19eb06['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x1a4b51){
if(isNaN(_0x1a4b51)||null==_0x1a4b51)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x1a4b51,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x56fd31){
this['parent'](_0x56fd31);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x43769f){
this['parent'](_0x43769f);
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
},'clickButton':{
'path':'media/audio/button'
},'collectItem':{
'path':'media/audio/collect'
},'diamond':{
'path':'media/audio/diamond'
},'die':{
'path':'media/audio/die'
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

},'muteSFX':function(_0x41e1ec){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x41e1ec);

},'muteBGM':function(_0x3df48f){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x3df48f);

},'unmuteSFX':function(_0x30c658){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x30c658);

},'unmuteBGM':function(_0x3f57d7){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x3f57d7);

},'muteAll':function(_0x5a0888){
this['muteSFX'](_0x5a0888);
this['muteBGM'](_0x5a0888);

},'unmuteAll':function(_0x2bcaf5){
this['unlockWebAudio']();
this['unmuteSFX'](_0x2bcaf5);
this['unmuteBGM'](_0x2bcaf5);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x56b407;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x2816c4=this['bgmPlayer']['jukeboxPlayer'];
if(_0x2816c4){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x56b407=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x29cc36=0.1;
ig['ua']['mobile']&&(_0x29cc36=0.115,ig['ua']['android']&&(_0x29cc36=0.45,_0x56b407&&(_0x29cc36=0.3)));
_0x2816c4['settings']['spritemap']['music']&&(_0x56b407=_0x2816c4['settings']['spritemap']['music']['end']-_0x29cc36,_0x2816c4['getCurrentTime']()>=_0x56b407&&(_0x56b407=_0x2816c4['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x2816c4['play'](_0x56b407,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x29cc36)):_0x2816c4['setCurrentTime'](_0x56b407)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x56b407=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x29cc36=0.1,ig['ua']['mobile']&&(_0x29cc36=0.115,ig['ua']['android']&&(_0x29cc36=0.45,_0x56b407&&(_0x29cc36=0.3))),_0x2816c4=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x2816c4=0.05),ig['music']['currentTrack']&&(_0x56b407=ig['music']['currentTrack']['duration']-_0x29cc36,ig['music']['currentTrack']['currentTime']>=_0x56b407&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x2816c4,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x29cc36)):ig['music']['currentTrack']['currentTime']=_0x2816c4)));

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
var _0x291c9b=null;
this['browserPrefixes']['forEach'](function(_0xca7d3d){
if(this['getHiddenPropertyName'](_0xca7d3d)in document)return _0x291c9b=_0xca7d3d;

}['bind'](this));
return _0x291c9b;

},'getHiddenPropertyName':function(_0x2dd217){
return _0x2dd217?_0x2dd217+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x193693){
return(_0x193693?_0x193693:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x2e78fe){
return _0x2e78fe?_0x2e78fe+'VisibilityState':'visibilityState';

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

},'focus':function(_0x39c0d3){
window['focus']&&_0x39c0d3&&window['focus']();

},'handleDelayedEvent':function(_0x3e4e53){
if(!this['hasView']()||'pause'===_0x3e4e53['type']||'pageHide'===_0x3e4e53['type']||'blur'===_0x3e4e53['type']||'focusout'===_0x3e4e53['type']){
if('blur'===_0x3e4e53['type']||'focusout'===_0x3e4e53['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x3e4e53);

}if('focus'===_0x3e4e53['type']||'focusin'===_0x3e4e53['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x3e4e53);

},'startDelayedEventHandler':function(_0x40e36b){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x27bbd6){
this['handleDelayedEvent'](_0x27bbd6);

}['bind'](this,_0x40e36b),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x40e36b):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x42ddbe){
this['handleDelayedEvent'](_0x42ddbe);

}['bind'](this,_0x40e36b),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x40e36b):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x31aeae){
this['handleDelayedEvent'](_0x31aeae);

}['bind'](this,_0x40e36b),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x40e36b);

},'onChange':function(_0x1784ba){
this['startDelayedEventHandler'](_0x1784ba);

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

},'isSet':function(_0x8cec85){
return null!==this['get'](_0x8cec85);

},'initUnset':function(_0x257d93,_0x41f26c){
null===this['get'](_0x257d93)&&this['set'](_0x257d93,_0x41f26c);

},'get':function(_0x5513a1){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x5513a1));

}catch(_0x3277b0){
return window['localStorage']['getItem'](_0x5513a1);

}
},'getInt':function(_0x4566f4){
return~~this['get'](_0x4566f4);

},'getFloat':function(_0x5ed289){
return parseFloat(this['get'](_0x5ed289));

},'getBool':function(_0x25c576){
return!!this['get'](_0x25c576);

},'key':function(_0x4fb963){
return this['isCapable']()?window['localStorage']['key'](_0x4fb963):null;

},'set':function(_0x483a60,_0x4e7704){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x483a60,JSON['stringify'](_0x4e7704));

}catch(_0x477b72){
console['log'](_0x477b72);

}
},'setHighest':function(_0x44544c,_0x25576a){
_0x25576a>this['getFloat'](_0x44544c)&&this['set'](_0x44544c,_0x25576a);

},'remove':function(_0x143153){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x143153);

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
for(var _0x25c48b in this['bindings']){
this[_0x25c48b]=_0x25c48b;
for(var _0x57f958=0x0;
_0x57f958<this['bindings'][_0x25c48b]['length'];
_0x57f958++)ig['input']['bind'](this['bindings'][_0x25c48b][_0x57f958],_0x25c48b);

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
for(var _0x4e575d in this['bindings']){
this[_0x4e575d]=_0x4e575d;
for(var _0x2c3dc3=0x0;
_0x2c3dc3<this['bindings'][_0x4e575d]['length'];
_0x2c3dc3++)ig['input']['bind'](this['bindings'][_0x4e575d][_0x2c3dc3],_0x4e575d);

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
var _0x10f0b9=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x10f0b9&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x10f0b9;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x329318){
return'object'==typeof _0x329318?_0x329318['pressed']:0x1==_0x329318;

},'buttonDown':function(_0x340983){
if(_0x340983=this['bindings'][_0x340983])this['states'][_0x340983]=!0x0,this['downLocks'][_0x340983]||(this['presses'][_0x340983]=!0x0,this['downLocks'][_0x340983]=!0x0);

},'buttonUp':function(_0x306a2a){
if((_0x306a2a=this['bindings'][_0x306a2a])&&this['downLocks'][_0x306a2a]&&!this['upLocks'][_0x306a2a])this['states'][_0x306a2a]=!0x1,this['releases'][_0x306a2a]=!0x0,this['upLocks'][_0x306a2a]=!0x0;

},'clearPressed':function(){
for(var _0x1ed7e5 in this['releases'])this['states'][_0x1ed7e5]=!0x1,this['downLocks'][_0x1ed7e5]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x59a648,_0x2512ff){
this['bindings'][_0x59a648]=_0x2512ff;

},'unbind':function(_0x32624d){
this['releases'][this['bindings'][_0x32624d]]=!0x0;
this['bindings'][_0x32624d]=null;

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

},'state':function(_0x5dd46b){
return this['states'][_0x5dd46b];

},'pressed':function(_0x2da315){
return this['presses'][_0x2da315];

},'released':function(_0x22b2b8){
return this['releases'][_0x22b2b8];

},'clamp':function(_0x27bf1b,_0x3267da,_0x5c1e62){
return _0x27bf1b<_0x3267da?_0x3267da:_0x27bf1b>_0x5c1e62?_0x5c1e62:_0x27bf1b;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x3c00c9 in this['bindings']){
for(var _0x66892b=!0x1,_0x5780ca=0x0;
_0x5780ca<this['list']['length'];
_0x5780ca++){
var _0x4aace1=this['list'][_0x5780ca];
if(_0x4aace1&&_0x4aace1['buttons']&&this['buttonPressed'](_0x4aace1['buttons'][_0x3c00c9])){
_0x66892b=!0x0;
break;

}
}_0x66892b?this['buttonDown'](_0x3c00c9):this['buttonUp'](_0x3c00c9);

}for(_0x5780ca=0x0;
_0x5780ca<this['list']['length'];
_0x5780ca++)if((_0x4aace1=this['list'][_0x5780ca])&&_0x4aace1['axes']){
_0x3c00c9=_0x4aace1['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x66892b=_0x4aace1['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x7b0f6b=_0x4aace1['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x4aace1=_0x4aace1['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x3c00c9)?0x0:_0x3c00c9;
this['leftStick']['y']+=isNaN(_0x66892b)?0x0:_0x66892b;
this['rightStick']['x']+=isNaN(_0x7b0f6b)?0x0:_0x7b0f6b;
this['rightStick']['y']+=isNaN(_0x4aace1)?0x0:_0x4aace1;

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
for(var _0x192e49 in this['bindings'])for(var _0x313a41=0x0;
_0x313a41<this['bindings'][_0x192e49]['length'];
_0x313a41++)ig['gamepadInput']['bind'](this['bindings'][_0x192e49][_0x313a41],_0x192e49);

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
for(var _0x3b5eca=[],_0x44ebb7=0x0;
_0x44ebb7<ig['multitouchInput']['touches']['length'];
_0x44ebb7++){
var _0x42f095=ig['multitouchInput']['touches'][_0x44ebb7];
_0x3b5eca['push']({
'x':_0x42f095['x'],'y':_0x42f095['y']
});

}return _0x3b5eca;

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

},'touchmove':function(_0x4ddf75){
if(ig['ua']['touchDevice']){
var _0x454673=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x25c79f=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x454673=ig['system']['scale']*(_0x454673/ ig['system']['realWidth']),_0x25c79f=ig['system']['scale']*(_0x25c79f/ ig['system']['realHeight']);
if(_0x4ddf75['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x4ddf75['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x52cdd6={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x52cdd6=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x39697d=0x0;
_0x39697d<_0x4ddf75['touches']['length'];
_0x39697d++){
var _0x1ef308=_0x4ddf75['touches'][_0x39697d];
_0x1ef308&&this['touches']['push']({
'x':(_0x1ef308['clientX']-_0x52cdd6['left'])/_0x454673,'y':(_0x1ef308['clientY']-_0x52cdd6['top'])/_0x25c79f
});

}
}else this['windowMove'](_0x4ddf75);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x15134e){

}
},'touchdown':function(_0x47ef5d){
var _0x35784f=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x237cfa=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x35784f=ig['system']['scale']*(_0x35784f/ ig['system']['realWidth']),_0x237cfa=ig['system']['scale']*(_0x237cfa/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x47ef5d);
else if(ig['ua']['touchDevice']&&_0x47ef5d['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x47ef5d['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x16d00f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x16d00f=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x35cb81=0x0;
_0x35cb81<_0x47ef5d['touches']['length'];
_0x35cb81++){
var _0x56256a=_0x47ef5d['touches'][_0x35cb81];
_0x56256a&&this['touches']['push']({
'x':(_0x56256a['clientX']-_0x16d00f['left'])/_0x35784f,'y':(_0x56256a['clientY']-_0x16d00f['top'])/_0x237cfa
});

}
}
},'touchup':function(_0x333ad3){
var _0x16530a=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x16530a=ig['system']['scale']*(_0x16530a/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x333ad3);
else{
this['lastEventUp']=_0x333ad3;
var _0x530cde={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x530cde=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x333ad3=(_0x333ad3['changedTouches'][0x0]['clientX']-_0x530cde['left'])/_0x16530a;
for(_0x16530a=0x0;
_0x16530a<this['touches']['length'];
_0x16530a++)this['touches'][_0x16530a]['x']>=_0x333ad3-0x28&&this['touches'][_0x16530a]['x']<=_0x333ad3+0x28&&this['touches']['splice'](_0x16530a,0x1);

}
}ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1b4b60){

}
},'windowKeyDown':function(_0x1fcfa6){
var _0x887f90=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1767d6=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x887f90=ig['system']['scale']*(_0x887f90/ ig['system']['realWidth']),_0x1767d6=ig['system']['scale']*(_0x1767d6/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x1fc21e={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1fc21e=ig['system']['canvas']['getBoundingClientRect']());
_0x1fcfa6=_0x1fcfa6['changedTouches']?_0x1fcfa6['changedTouches']:[_0x1fcfa6];
for(var _0x1ab7d6=0x0;
_0x1ab7d6<_0x1fcfa6['length'];
++_0x1ab7d6){
for(var _0xcc71a8=_0x1fcfa6[_0x1ab7d6],_0x3a5a8d='undefined'!=typeof _0xcc71a8['identifier']?_0xcc71a8['identifier']:'undefined'!=typeof _0xcc71a8['pointerId']?_0xcc71a8['pointerId']:0x1,_0x32781f=(_0xcc71a8['clientX']-_0x1fc21e['left'])/_0x887f90,_0xcc71a8=(_0xcc71a8['clientY']-_0x1fc21e['top'])/_0x1767d6,_0x574a52=0x0;
_0x574a52<this['touches']['length'];
++_0x574a52)this['touches'][_0x574a52]['identifier']==_0x3a5a8d&&this['touches']['splice'](_0x574a52,0x1);
this['touches']['push']({
'x':_0x32781f,'y':_0xcc71a8,'identifier':_0x3a5a8d
});

}for(_0x887f90=0x0;
_0x887f90<this['touches']['length'];
_0x887f90++);

}
},'windowKeyUp':function(_0x38a9ad){
_0x38a9ad='undefined'!=typeof _0x38a9ad['identifier']?_0x38a9ad['identifier']:'undefined'!=typeof _0x38a9ad['pointerId']?_0x38a9ad['pointerId']:0x1;
for(var _0x3f5399=0x0;
_0x3f5399<this['touches']['length'];
++_0x3f5399)this['touches'][_0x3f5399]['identifier']==_0x38a9ad&&this['touches']['splice'](_0x3f5399,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5c4ae0){

}
},'windowMove':function(_0x1df00c){
var _0xc4c32e=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3631fb=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0xc4c32e=ig['system']['scale']*(_0xc4c32e/ ig['system']['realWidth']),_0x3631fb=ig['system']['scale']*(_0x3631fb/ ig['system']['realHeight']),_0xdc8342={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xdc8342=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x4aedf0='undefined'!=typeof _0x1df00c['identifier']?_0x1df00c['identifier']:'undefined'!=typeof _0x1df00c['pointerId']?_0x1df00c['pointerId']:0x1,_0x5ea01a=0x0;
_0x5ea01a<this['touches']['length'];
++_0x5ea01a)if(this['touches'][_0x5ea01a]['identifier']==_0x4aedf0){
var _0x3c7ce3=(_0x1df00c['clientY']-_0xdc8342['top'])/_0x3631fb;
this['touches'][_0x5ea01a]['x']=(_0x1df00c['clientX']-_0xdc8342['left'])/_0xc4c32e;
this['touches'][_0x5ea01a]['y']=_0x3c7ce3;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x9cff83){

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

},'initUnset':function(_0x3c2ce9,_0x4ecbf4){
null===this['get'](_0x3c2ce9)&&this['set'](_0x3c2ce9,_0x4ecbf4);

},'set':function(_0x2fde0a,_0x300afd){
this['tempData'][_0x2fde0a]=JSON['stringify'](_0x300afd);

},'setHighest':function(_0x12394c,_0x24a94b){
_0x24a94b>this['getFloat'](_0x12394c)&&this['set'](_0x12394c,_0x24a94b);

},'get':function(_0x33192b){
return'undefined'==typeof this['tempData'][_0x33192b]?null:JSON['parse'](this['tempData'][_0x33192b]);

},'getInt':function(_0x183876){
return~~this['get'](_0x183876);

},'getFloat':function(_0x457e66){
return parseFloat(this['get'](_0x457e66));

},'getBool':function(_0x3c11f9){
return!!this['get'](_0x3c11f9);

},'isSet':function(_0x37c32b){
return null!==this['get'](_0x37c32b);

},'remove':function(_0x50f2f1){
delete this['tempData'][_0x50f2f1];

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

}catch(_0x1231fe){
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

},'press':function(_0x5f31a3){
return ig['input']['pressed'](_0x5f31a3)||this['gamepad']&&this['gamepad']['press'](_0x5f31a3)?!0x0:!0x1;

},'held':function(_0x17656b){
return ig['input']['state'](_0x17656b)||this['gamepad']&&this['gamepad']['state'](_0x17656b)?!0x0:!0x1;

},'release':function(_0x281ffa){
return ig['input']['released'](_0x281ffa)||this['gamepad']&&this['gamepad']['released'](_0x281ffa)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0xbedcc3,_0xef747c,_0x4e21da,_0x474c17,_0xfda569){
return _0xbedcc3['x']>_0xef747c+_0x474c17||_0xbedcc3['x']<_0xef747c||_0xbedcc3['y']>_0x4e21da+_0xfda569||_0xbedcc3['y']<_0x4e21da?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x109659){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x2dc976){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x2dc976);

},'storageGet':function(_0x391b5c){
return!this['localStorageSupport']?null:this['storage']['get'](_0x391b5c);

},'storageSet':function(_0x51290f,_0x48391c){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x51290f,_0x48391c);

},'assert':function(_0x134523,_0x45fc24,_0xe26c02){
if(_0x45fc24!==_0xe26c02)throw'actualValue:'+_0x45fc24+'\x20not\x20equal\x20to\x20testValue:'+_0xe26c02+'\x20at\x20'+_0x134523;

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
'soundSortTheTrash':0.5,'music':0.5,'level':0x1,'score':0x0,'sound':!0x0,'showInstruction':!0x0
};

};
ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

};
ig['Game']['prototype']['loadAll']=function(){
var _0x5d33a9=this['storage']['get'](this['storageName']);
if(null===_0x5d33a9||'undefined'===typeof _0x5d33a9)_0x5d33a9=this['initData']();
for(var _0x51724d in _0x5d33a9)this['sessionData'][_0x51724d]=_0x5d33a9[_0x51724d];
this['storage']['set'](this['storageName'],_0x5d33a9);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x591dde=this['storage']['get'](this['storageName']),_0x43fa71;
for(_0x43fa71 in _0x591dde)_0x591dde[_0x43fa71]=this['sessionData'][_0x43fa71];
this['storage']['set'](this['storageName'],_0x591dde);

};
ig['Game']['prototype']['load']=function(_0x301769){
return this['storage']['get'](this['storageName'])[_0x301769];

};
ig['Game']['prototype']['save']=function(_0x1cd836,_0x33a97b){
var _0x4c41fd=this['storage']['get'](this['storageName']);
_0x4c41fd[_0x1cd836]=_0x33a97b;
this['storage']['set'](this['storageName'],_0x4c41fd);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','sizeBg':{
'x':0x3c0,'y':0x3c0
},'splashDesktop':new ig['Image']('media/graphics/sprites/title/title.png'),'splashMobile':new ig['Image']('media/graphics/sprites/title/title.png'),'loadingFrameImage':new ig['Image']('media/graphics/sprites/loading/ui-blackbar-body.png'),'loadingBarSize':{
'x':0x218,'y':0x6e
},'loadingImageSize':{
'x':0x218,'y':0x6e
},'init':function(_0x1727a9,_0x9228f4){
this['parent'](_0x1727a9,_0x9228f4);
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0xa372e1){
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

}catch(_0x1c11db){
console['log'](_0x1c11db);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0xa372e1&&_0xa372e1();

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
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0xf;
0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop');
0x2>this['drawCheck']&&this['drawCheck']++;
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x20354f=ig['system']['scale'],_0x2f91ba;
ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
var _0x3418c6=ig['responsive']['fillScale'];
this['scaleX']=ig['system']['width']/this['sizeBg']['x'];
this['scaleY']=ig['system']['height']/this['sizeBg']['y'];
_0x2f91ba=ig['system']['context'];
_0x2f91ba['fillStyle']='#c9c7b5';
_0x2f91ba['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['ua']['mobile']?(_0x2f91ba=0.67*ig['system']['height'],this['splashDesktop']['draw'](ig['system']['width']/0x2-0xf1,ig['system']['height']/0x2-0x15e),ig['responsive']['drawScaledImage'](this['loadingFrameImage'],0x0,0.5*ig['system']['height'],2.2*_0x3418c6*this['_drawStatus'],0.04*_0x3418c6,0x0,0.5)):(_0x2f91ba=0.67*ig['system']['height'],this['splashDesktop']['draw'](ig['system']['width']/0x2-0xf1,ig['system']['height']/0x2-0x15e),ig['responsive']['drawScaledImage'](this['loadingFrameImage'],0x0,0.5*ig['system']['height'],2.2*_0x3418c6*this['_drawStatus'],0.03*_0x3418c6,0x0,0.5));
var _0x3418c6=_STRINGS['Splash']['Loading'],_0x5d510a;
ig['system']['context']['font']='bold\x2034px\x20montserratBold';
_0x5d510a=ig['system']['width']/0x2-ig['system']['context']['measureText'](_0x3418c6)['width']/0x2;
ig['system']['context']['fillStyle']='#000000';
ig['system']['context']['fillText'](_0x3418c6,_0x5d510a,_0x2f91ba*_0x20354f-0xf8);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x278acd){
for(var _0x99b7dd=0x0;
_0x99b7dd<this['length'];
++_0x99b7dd)if(this[_0x99b7dd]===_0x278acd)return _0x99b7dd;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0xdb2caa=[],_0x12d394=0x0;
_0x12d394<this['tweens']['length'];
_0x12d394++)this['tweens'][_0x12d394]['update'](),this['tweens'][_0x12d394]['complete']||_0xdb2caa['push'](this['tweens'][_0x12d394]);
this['tweens']=_0xdb2caa;

}
};
ig['Entity']['prototype']['tween']=function(_0x10f184,_0x296c7f,_0x485523){
_0x10f184=new ig['Tween'](this,_0x10f184,_0x296c7f,_0x485523);
this['tweens']['push'](_0x10f184);
return _0x10f184;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0xaf7129=0x0;
_0xaf7129<this['tweens']['length'];
_0xaf7129++)this['tweens'][_0xaf7129]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x26b888=0x0;
_0x26b888<this['tweens']['length'];
_0x26b888++)this['tweens'][_0x26b888]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x58caba){
for(var _0x52d828=0x0;
_0x52d828<this['tweens']['length'];
_0x52d828++)this['tweens'][_0x52d828]['stop'](_0x58caba);

};
ig['Tween']=function(_0x409dee,_0x396637,_0x4571f3,_0x563dba){
var _0x4a7dab={

},_0xec60e7={

},_0xb0237f={

},_0x6a21df=0x0,_0x5d5853=!0x1,_0x5e52b8=!0x1,_0x441f59=!0x1;
this['duration']=_0x4571f3;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=this['onUpdate']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x563dba);
this['loopNum']=this['loopCount'];
this['chain']=function(_0xe17ddd){
_0x441f59=_0xe17ddd;

};
this['initEnd']=function(_0x1b7562,_0xc97ca2,_0x1e7b7b){
if('object'!==typeof _0xc97ca2[_0x1b7562])_0x1e7b7b[_0x1b7562]=_0xc97ca2[_0x1b7562];
else for(subprop in _0xc97ca2[_0x1b7562])_0x1e7b7b[_0x1b7562]||(_0x1e7b7b[_0x1b7562]={

}),this['initEnd'](subprop,_0xc97ca2[_0x1b7562],_0x1e7b7b[_0x1b7562]);

};
this['initStart']=function(_0x18f5c3,_0x45e6b2,_0x37b12e,_0x5cf00a){
if('object'!==typeof _0x37b12e[_0x18f5c3])'undefined'!==typeof _0x45e6b2[_0x18f5c3]&&(_0x5cf00a[_0x18f5c3]=_0x37b12e[_0x18f5c3]);
else for(subprop in _0x37b12e[_0x18f5c3])_0x5cf00a[_0x18f5c3]||(_0x5cf00a[_0x18f5c3]={

}),'undefined'!==typeof _0x45e6b2[_0x18f5c3]&&this['initStart'](subprop,_0x45e6b2[_0x18f5c3],_0x37b12e[_0x18f5c3],_0x5cf00a[_0x18f5c3]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x6a21df=0x0;
-0x1==_0x409dee['tweens']['indexOf'](this)&&_0x409dee['tweens']['push'](this);
_0x5e52b8=!0x0;
_0x5d5853=new ig['Timer']();
for(var _0x221b8e in _0x396637)this['initEnd'](_0x221b8e,_0x396637,_0xec60e7);
for(_0x221b8e in _0xec60e7)this['initStart'](_0x221b8e,_0xec60e7,_0x409dee,_0x4a7dab),this['initDelta'](_0x221b8e,_0xb0237f,_0x409dee,_0xec60e7);

};
this['initDelta']=function(_0x40b660,_0x1766ba,_0x1bf876,_0x232315){
if('object'!==typeof _0x232315[_0x40b660])_0x1766ba[_0x40b660]=_0x232315[_0x40b660]-_0x1bf876[_0x40b660];
else for(subprop in _0x232315[_0x40b660])_0x1766ba[_0x40b660]||(_0x1766ba[_0x40b660]={

}),this['initDelta'](subprop,_0x1766ba[_0x40b660],_0x1bf876[_0x40b660],_0x232315[_0x40b660]);

};
this['propUpdate']=function(_0x4bc2a1,_0x12b795,_0x3c5146,_0x2f95a5,_0x30d66d){
if('object'!==typeof _0x3c5146[_0x4bc2a1])_0x12b795[_0x4bc2a1]='undefined'!=typeof _0x3c5146[_0x4bc2a1]?_0x3c5146[_0x4bc2a1]+_0x2f95a5[_0x4bc2a1]*_0x30d66d:_0x12b795[_0x4bc2a1];
else for(subprop in _0x3c5146[_0x4bc2a1])this['propUpdate'](subprop,_0x12b795[_0x4bc2a1],_0x3c5146[_0x4bc2a1],_0x2f95a5[_0x4bc2a1],_0x30d66d);

};
this['propSet']=function(_0x10e195,_0x1d6c2a,_0x372a8d){
if('object'!==typeof _0x1d6c2a[_0x10e195])_0x372a8d[_0x10e195]=_0x1d6c2a[_0x10e195];
else for(subprop in _0x1d6c2a[_0x10e195])_0x372a8d[_0x10e195]||(_0x372a8d[_0x10e195]={

}),this['propSet'](subprop,_0x1d6c2a[_0x10e195],_0x372a8d[_0x10e195]);

};
this['update']=function(){
if(!_0x5e52b8)return!0x1;
if(this['delay']){
if(_0x5d5853['delta']()<this['delay'])return;
this['delay']=0x0;
_0x5d5853['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x14cc33=(_0x5d5853['delta']()+_0x6a21df)/this['duration'],_0x14cc33=0x1<_0x14cc33?0x1:_0x14cc33,_0x3fd680=this['easing'](_0x14cc33);
for(property in _0xb0237f)this['propUpdate'](property,_0x409dee,_0x4a7dab,_0xb0237f,_0x3fd680);
if(this['onUpdate'])this['onUpdate']();
if(0x1<=_0x14cc33){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x441f59&&_0x441f59['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x4a7dab)this['propSet'](property,_0x4a7dab,_0x409dee);
_0x6a21df=0x0;
_0x5d5853['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x14cc33={

};
_0x3fd680={

};
ig['merge'](_0x14cc33,_0xec60e7);
ig['merge'](_0x3fd680,_0x4a7dab);
ig['merge'](_0x4a7dab,_0x14cc33);
ig['merge'](_0xec60e7,_0x3fd680);
for(property in _0xec60e7)this['initDelta'](property,_0xb0237f,_0x409dee,_0xec60e7);
_0x6a21df=0x0;
_0x5d5853['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x5d5853&&_0x5d5853['delta']&&(_0x6a21df+=_0x5d5853['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x5d5853&&_0x5d5853['reset']&&_0x5d5853['reset']();

};
this['stop']=function(_0xa7dba3){
_0xa7dba3&&(this['loop']=this['complete']=this['paused']=!0x1,_0x6a21df+=_0x4571f3,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x5cb59a){
return _0x5cb59a;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x43b5bb){
return _0x43b5bb*_0x43b5bb;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x145692){
return-_0x145692*(_0x145692-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x39b42d){
return 0x1>(_0x39b42d*=0x2)?0.5*_0x39b42d*_0x39b42d:-0.5*(--_0x39b42d*(_0x39b42d-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x51cd53){
return _0x51cd53*_0x51cd53*_0x51cd53;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0xe4bd33){
return--_0xe4bd33*_0xe4bd33*_0xe4bd33+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x923ac5){
return 0x1>(_0x923ac5*=0x2)?0.5*_0x923ac5*_0x923ac5*_0x923ac5:0.5*((_0x923ac5-=0x2)*_0x923ac5*_0x923ac5+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x25115c){
return _0x25115c*_0x25115c*_0x25115c*_0x25115c;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x45dd5d){
return-(--_0x45dd5d*_0x45dd5d*_0x45dd5d*_0x45dd5d-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x441e83){
return 0x1>(_0x441e83*=0x2)?0.5*_0x441e83*_0x441e83*_0x441e83*_0x441e83:-0.5*((_0x441e83-=0x2)*_0x441e83*_0x441e83*_0x441e83-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x554b6e){
return _0x554b6e*_0x554b6e*_0x554b6e*_0x554b6e*_0x554b6e;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x543fc1){
return(_0x543fc1-=0x1)*_0x543fc1*_0x543fc1*_0x543fc1*_0x543fc1+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x16aa96){
return 0x1>(_0x16aa96*=0x2)?0.5*_0x16aa96*_0x16aa96*_0x16aa96*_0x16aa96*_0x16aa96:0.5*((_0x16aa96-=0x2)*_0x16aa96*_0x16aa96*_0x16aa96*_0x16aa96+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x33674e){
return-Math['cos'](_0x33674e*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0xbd060){
return Math['sin'](_0xbd060*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x273946){
return-0.5*(Math['cos'](Math['PI']*_0x273946)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x283cf1){
return 0x0==_0x283cf1?0x0:Math['pow'](0x2,0xa*(_0x283cf1-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x1e8c94){
return 0x1==_0x1e8c94?0x1:-Math['pow'](0x2,-0xa*_0x1e8c94)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x58394f){
return 0x0==_0x58394f?0x0:0x1==_0x58394f?0x1:0x1>(_0x58394f*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x58394f-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x58394f-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x135e26){
return-(Math['sqrt'](0x1-_0x135e26*_0x135e26)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x3d2763){
return Math['sqrt'](0x1- --_0x3d2763*_0x3d2763);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x5a0793){
return 0x1>(_0x5a0793/=0.5)?-0.5*(Math['sqrt'](0x1-_0x5a0793*_0x5a0793)-0x1):0.5*(Math['sqrt'](0x1-(_0x5a0793-=0x2)*_0x5a0793)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x175d5a){
var _0x286644,_0x3fcc07=0.1,_0xdf6446=0.4;
if(0x0==_0x175d5a)return 0x0;
if(0x1==_0x175d5a)return 0x1;
_0xdf6446||(_0xdf6446=0.3);
!_0x3fcc07||0x1>_0x3fcc07?(_0x3fcc07=0x1,_0x286644=_0xdf6446/0x4):_0x286644=_0xdf6446/(0x2*Math['PI'])*Math['asin'](0x1/_0x3fcc07);
return-(_0x3fcc07*Math['pow'](0x2,0xa*(_0x175d5a-=0x1))*Math['sin'](0x2*(_0x175d5a-_0x286644)*Math['PI']/_0xdf6446));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x2ce7d6){
var _0x4a1636,_0x504100=0.1,_0xb728f4=0.4;
if(0x0==_0x2ce7d6)return 0x0;
if(0x1==_0x2ce7d6)return 0x1;
_0xb728f4||(_0xb728f4=0.3);
!_0x504100||0x1>_0x504100?(_0x504100=0x1,_0x4a1636=_0xb728f4/0x4):_0x4a1636=_0xb728f4/(0x2*Math['PI'])*Math['asin'](0x1/_0x504100);
return _0x504100*Math['pow'](0x2,-0xa*_0x2ce7d6)*Math['sin'](0x2*(_0x2ce7d6-_0x4a1636)*Math['PI']/_0xb728f4)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x23d886){
var _0x55169d,_0x8a1fa5=0.1,_0x268a3d=0.4;
if(0x0==_0x23d886)return 0x0;
if(0x1==_0x23d886)return 0x1;
_0x268a3d||(_0x268a3d=0.3);
!_0x8a1fa5||0x1>_0x8a1fa5?(_0x8a1fa5=0x1,_0x55169d=_0x268a3d/0x4):_0x55169d=_0x268a3d/(0x2*Math['PI'])*Math['asin'](0x1/_0x8a1fa5);
return 0x1>(_0x23d886*=0x2)?-0.5*_0x8a1fa5*Math['pow'](0x2,0xa*(_0x23d886-=0x1))*Math['sin'](0x2*(_0x23d886-_0x55169d)*Math['PI']/_0x268a3d):0.5*_0x8a1fa5*Math['pow'](0x2,-0xa*(_0x23d886-=0x1))*Math['sin'](0x2*(_0x23d886-_0x55169d)*Math['PI']/_0x268a3d)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x5b5438){
return _0x5b5438*_0x5b5438*(2.70158*_0x5b5438-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x26d25f){
return(_0x26d25f-=0x1)*_0x26d25f*(2.70158*_0x26d25f+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x3f03de){
return 0x1>(_0x3f03de*=0x2)?0.5*_0x3f03de*_0x3f03de*(3.5949095*_0x3f03de-2.5949095):0.5*((_0x3f03de-=0x2)*_0x3f03de*(3.5949095*_0x3f03de+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x489e0c){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x489e0c);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x8bbac3){
return(_0x8bbac3/=0x1)<0x1/2.75?7.5625*_0x8bbac3*_0x8bbac3:_0x8bbac3<0x2/2.75?7.5625*(_0x8bbac3-=1.5/2.75)*_0x8bbac3+0.75:_0x8bbac3<2.5/2.75?7.5625*(_0x8bbac3-=2.25/2.75)*_0x8bbac3+0.9375:7.5625*(_0x8bbac3-=2.625/2.75)*_0x8bbac3+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x3b4899){
return 0.5>_0x3b4899?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x3b4899):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x3b4899-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x1c98d0,_0x1c6641){
var _0x1610a6=_0x1c98d0['length']-0x1,_0x18079c=_0x1610a6*_0x1c6641,_0x531a08=Math['floor'](_0x18079c),_0x10f1ad=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x1c6641?_0x10f1ad(_0x1c98d0[0x0],_0x1c98d0[0x1],_0x18079c):0x1<_0x1c6641?_0x10f1ad(_0x1c98d0[_0x1610a6],_0x1c98d0[_0x1610a6-0x1],_0x1610a6-_0x18079c):_0x10f1ad(_0x1c98d0[_0x531a08],_0x1c98d0[_0x531a08+0x1>_0x1610a6?_0x1610a6:_0x531a08+0x1],_0x18079c-_0x531a08);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x2ca57b){
this['standing']=!0x1;
_0x2ca57b['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x2ca57b['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x2ca57b['collision']['slope']){
var _0x54b1c8=_0x2ca57b['collision']['slope'];
if(0x0<this['bounciness']){
var _0x9c8c05=this['vel']['x']*_0x54b1c8['nx']+this['vel']['y']*_0x54b1c8['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x54b1c8['nx']*_0x9c8c05)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x54b1c8['ny']*_0x9c8c05)*this['bounciness'];

}else _0x9c8c05=(this['vel']['x']*_0x54b1c8['x']+this['vel']['y']*_0x54b1c8['y'])/(_0x54b1c8['x']*_0x54b1c8['x']+_0x54b1c8['y']*_0x54b1c8['y']),this['vel']['x']=_0x54b1c8['x']*_0x9c8c05,this['vel']['y']=_0x54b1c8['y']*_0x9c8c05,_0x54b1c8=Math['atan2'](_0x54b1c8['x'],_0x54b1c8['y']),_0x54b1c8>this['slopeStanding']['min']&&_0x54b1c8<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x2ca57b['pos']['x'];
this['pos']['y']=_0x2ca57b['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x25ab19){
for(var _0x11bb95=0x0;
_0x11bb95<this['length'];
++_0x11bb95)if(this[_0x11bb95]===_0x25ab19)return _0x11bb95;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x4578f2){
this['_tweens']['push'](_0x4578f2);

},'remove':function(_0x4cca49){
_0x4cca49=this['_tweens']['indexOf'](_0x4cca49);
-0x1!==_0x4cca49&&this['_tweens']['splice'](_0x4cca49,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x1c7b40=0x0,_0xfe6c5e=null;
_0x1c7b40<this['_tweens']['length'];
)_0xfe6c5e=this['_tweens'][_0x1c7b40],_0xfe6c5e['_isPlaying']&&(this['_systemPausedTweens']['push'](_0xfe6c5e),_0xfe6c5e['pause']()),_0x1c7b40++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x5db7fe=0x0;
_0x5db7fe<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x5db7fe]['resume'](),_0x5db7fe++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x3ac2a3,_0x481417){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x2b9e1e=0x0;
for(_0x3ac2a3=void 0x0!==_0x3ac2a3?_0x3ac2a3:ig['game']['tweens']['now']();
_0x2b9e1e<this['_tweens']['length'];
)this['_tweens'][_0x2b9e1e]['update'](_0x3ac2a3)||_0x481417?_0x2b9e1e++:this['_tweens']['splice'](_0x2b9e1e,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x4b3101){
this['_object']=_0x4b3101;

},'to':function(_0x2d9460,_0x21eb45){
this['_valuesEnd']=_0x2d9460;
void 0x0!==_0x21eb45&&(this['_duration']=_0x21eb45);
return this;

},'start':function(_0xc1da83){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0xc1da83?_0xc1da83:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x188a22 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x188a22]instanceof Array){
if(0x0===this['_valuesEnd'][_0x188a22]['length'])continue;
this['_valuesEnd'][_0x188a22]=[this['_object'][_0x188a22]]['concat'](this['_valuesEnd'][_0x188a22]);

}void 0x0!==this['_object'][_0x188a22]&&(this['_valuesStart'][_0x188a22]=this['_object'][_0x188a22],!0x1===this['_valuesStart'][_0x188a22]instanceof Array&&(this['_valuesStart'][_0x188a22]*=0x1),this['_valuesStartRepeat'][_0x188a22]=this['_valuesStart'][_0x188a22]||0x0);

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
var _0x29064f=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x29064f;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0xca7565=0x0,_0x5e9bb8=this['_chainedTweens']['length'];
_0xca7565<_0x5e9bb8;
_0xca7565++)this['_chainedTweens'][_0xca7565]['stop']();

},'delay':function(_0x5b8921){
this['_delayTime']=_0x5b8921;
return this;

},'repeat':function(_0x1728bb){
this['_repeat']=_0x1728bb;
return this;

},'repeatDelay':function(_0x5c6979){
this['_repeatDelayTime']=_0x5c6979;
return this;

},'yoyo':function(_0x5aa1d9){
this['_yoyo']=_0x5aa1d9;
return this;

},'easing':function(_0x59607f){
this['_easingFunction']=_0x59607f;
return this;

},'interpolation':function(_0x3a73fc){
this['_interpolationFunction']=_0x3a73fc;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x45bc42){
this['_onStartCallback']=_0x45bc42;
return this;

},'onUpdate':function(_0x50faf9){
this['_onUpdateCallback']=_0x50faf9;
return this;

},'onComplete':function(_0x4c1924){
this['_onCompleteCallback']=_0x4c1924;
return this;

},'onStop':function(_0x207e41){
this['_onStopCallback']=_0x207e41;
return this;

},'onPause':function(_0x369550){
this['_onPauseCallback']=_0x369550;
return this;

},'onResume':function(_0x3f1b9a){
this['_onResumeCallback']=_0x3f1b9a;
return this;

},'update':function(_0xb4a21){
var _0x32faed,_0x125498,_0x474ffb;
if(_0xb4a21<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x125498=(_0xb4a21-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x125498=0x1<_0x125498?0x1:_0x125498;
_0x474ffb=this['_easingFunction'](_0x125498);
for(_0x32faed in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x32faed]){
var _0x5ec75f=this['_valuesStart'][_0x32faed]||0x0,_0x364716=this['_valuesEnd'][_0x32faed];
_0x364716 instanceof Array?this['_object'][_0x32faed]=this['_interpolationFunction'](_0x364716,_0x474ffb):('string'===typeof _0x364716&&(_0x364716='+'===_0x364716['charAt'](0x0)||'-'===_0x364716['charAt'](0x0)?_0x5ec75f+parseFloat(_0x364716):parseFloat(_0x364716)),'number'===typeof _0x364716&&(this['_object'][_0x32faed]=_0x5ec75f+(_0x364716-_0x5ec75f)*_0x474ffb));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x474ffb);
if(0x1===_0x125498)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x32faed in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x32faed]&&(this['_valuesStartRepeat'][_0x32faed]=_valuesStartRepeat[_0x32faed]+parseFloat(_valuesEnd[_0x32faed])),this['_yoyo']&&(_0x125498=this['_valuesStartRepeat'][_0x32faed],this['_valuesStartRepeat'][_0x32faed]=this['_valuesEnd'][_0x32faed],this['_valuesEnd'][_0x32faed]=_0x125498),this['_valuesStart'][_0x32faed]=this['_valuesStartRepeat'][_0x32faed];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0xb4a21+this['_repeatDelayTime']:_0xb4a21+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0xb4a21=0x0;
for(_0x32faed=this['_chainedTweens']['length'];
_0xb4a21<_0x32faed;
_0xb4a21++)this['_chainedTweens'][_0xb4a21]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x40c568=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x46f278,_0x24a3ec){
var _0x24e4ec=_0x46f278['length']-0x1,_0x4c793c=_0x24e4ec*_0x24a3ec,_0x261437=Math['floor'](_0x4c793c),_0x58c4ee=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x24a3ec?_0x58c4ee(_0x46f278[0x0],_0x46f278[0x1],_0x4c793c):0x1<_0x24a3ec?_0x58c4ee(_0x46f278[_0x24e4ec],_0x46f278[_0x24e4ec-0x1],_0x24e4ec-_0x4c793c):_0x58c4ee(_0x46f278[_0x261437],_0x46f278[_0x261437+0x1>_0x24e4ec?_0x24e4ec:_0x261437+0x1],_0x4c793c-_0x261437);

},'Bezier':function(_0x4fc193,_0x41a770){
for(var _0x203c74=0x0,_0x239118=_0x4fc193['length']-0x1,_0x52fac1=Math['pow'],_0x3ceff0=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x4a77f9=0x0;
_0x4a77f9<=_0x239118;
_0x4a77f9++)_0x203c74+=_0x52fac1(0x1-_0x41a770,_0x239118-_0x4a77f9)*_0x52fac1(_0x41a770,_0x4a77f9)*_0x4fc193[_0x4a77f9]*_0x3ceff0(_0x239118,_0x4a77f9);
return _0x203c74;

},'CatmullRom':function(_0x5b5728,_0x37695e){
var _0x4035e3=_0x5b5728['length']-0x1,_0x3908d7=_0x4035e3*_0x37695e,_0x5724f9=Math['floor'](_0x3908d7),_0x1edcf2=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x5b5728[0x0]===_0x5b5728[_0x4035e3]?(0x0>_0x37695e&&(_0x5724f9=Math['floor'](_0x3908d7=_0x4035e3*(0x1+_0x37695e))),_0x1edcf2(_0x5b5728[(_0x5724f9-0x1+_0x4035e3)%_0x4035e3],_0x5b5728[_0x5724f9],_0x5b5728[(_0x5724f9+0x1)%_0x4035e3],_0x5b5728[(_0x5724f9+0x2)%_0x4035e3],_0x3908d7-_0x5724f9)):0x0>_0x37695e?_0x5b5728[0x0]-(_0x1edcf2(_0x5b5728[0x0],_0x5b5728[0x0],_0x5b5728[0x1],_0x5b5728[0x1],-_0x3908d7)-_0x5b5728[0x0]):0x1<_0x37695e?_0x5b5728[_0x4035e3]-(_0x1edcf2(_0x5b5728[_0x4035e3],_0x5b5728[_0x4035e3],_0x5b5728[_0x4035e3-0x1],_0x5b5728[_0x4035e3-0x1],_0x3908d7-_0x4035e3)-_0x5b5728[_0x4035e3]):_0x1edcf2(_0x5b5728[_0x5724f9?_0x5724f9-0x1:0x0],_0x5b5728[_0x5724f9],_0x5b5728[_0x4035e3<_0x5724f9+0x1?_0x4035e3:_0x5724f9+0x1],_0x5b5728[_0x4035e3<_0x5724f9+0x2?_0x4035e3:_0x5724f9+0x2],_0x3908d7-_0x5724f9);

},'Utils':{
'Linear':function(_0x15b183,_0x5750cd,_0x2861e2){
return(_0x5750cd-_0x15b183)*_0x2861e2+_0x15b183;

},'Bernstein':function(_0x597c8e,_0x2ae6b5){
var _0x1ff93a=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x1ff93a(_0x597c8e)/_0x1ff93a(_0x2ae6b5)/_0x1ff93a(_0x597c8e-_0x2ae6b5);

},'Factorial':function(_0x2da7e5){
var _0x126086=0x1;
if(_0x40c568[_0x2da7e5])return _0x40c568[_0x2da7e5];
for(var _0xb1f71c=_0x2da7e5;
0x1<_0xb1f71c;
_0xb1f71c--)_0x126086*=_0xb1f71c;
return _0x40c568[_0x2da7e5]=_0x126086;

},'CatmullRom':function(_0x2de9c0,_0x4ed031,_0xb15249,_0x14a392,_0x5e9253){
_0x2de9c0=0.5*(_0xb15249-_0x2de9c0);
_0x14a392=0.5*(_0x14a392-_0x4ed031);
var _0x3fb5ad=_0x5e9253*_0x5e9253;
return(0x2*_0x4ed031-0x2*_0xb15249+_0x2de9c0+_0x14a392)*_0x5e9253*_0x3fb5ad+(-0x3*_0x4ed031+0x3*_0xb15249-0x2*_0x2de9c0-_0x14a392)*_0x3fb5ad+_0x2de9c0*_0x5e9253+_0x4ed031;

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

}var _0x5b60b9=getQueryVariable('webview');
if(_0x5b60b9)switch(_0x5b60b9){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x5b60b9=getQueryVariable('debug'))switch(_0x5b60b9){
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
'init':function(_0x37474b,_0x4a2438){
this['game']=_0x37474b;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x4a2438);

},'loadLevel':function(_0x5c9a5f){
for(var _0x40266c in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x206905=ig['domHandler']['getElementById']('#'+_0x40266c);
ig['domHandler']['hide'](_0x206905);

}this['currentLevel']=_0x5c9a5f;
this['game']['loadLevel'](this['levels'][_0x5c9a5f]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x4e5925){
this['currentLevel']=_0x4e5925;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x4e5925]);
return!0x0;

},'append':function(_0x273d12){
newLevels=[];
return'object'===typeof _0x273d12?(_0x273d12['constructor']===[]['constructor']?newLevels=_0x273d12:newLevels[0x0]=_0x273d12,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x122c6e){
var _0x1105ba=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x122c6e&&(_0x1105ba=i);
return 0x0<=_0x1105ba?this['loadLevel'](_0x1105ba):!0x1;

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

},'isSet':function(_0x337e91){
return null!==this['get'](_0x337e91);

},'initUnset':function(_0x1c6135,_0x2abcd3){
null===this['get'](_0x1c6135)&&this['set'](_0x1c6135,_0x2abcd3);

},'get':function(_0x516d03){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x516d03));

}catch(_0x26ac2a){
return window['localStorage']['getItem'](_0x516d03);

}
},'getInt':function(_0x89e626){
return~~this['get'](_0x89e626);

},'getFloat':function(_0x554c44){
return parseFloat(this['get'](_0x554c44));

},'getBool':function(_0x5b786f){
return!!this['get'](_0x5b786f);

},'key':function(_0x5973be){
return this['isCapable']()?window['localStorage']['key'](_0x5973be):null;

},'set':function(_0x3defcb,_0x200641){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x3defcb,JSON['stringify'](_0x200641));

}catch(_0x530daa){
console['log'](_0x530daa);

}
},'setHighest':function(_0x686973,_0x25baff){
_0x25baff>this['getFloat'](_0x686973)&&this['set'](_0x686973,_0x25baff);

},'remove':function(_0x2701fe){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x2701fe);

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
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen']();
ig['sizeHandler']['orientationDelayHandler']();
if(ig&&ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x534a07){

}
},'requestFullscreen':function(){
var _0x3e80a6=document['documentElement'];
_0x3e80a6['requestFullscreen']?_0x3e80a6['requestFullscreen']():_0x3e80a6['webkitRequestFullscreen']?_0x3e80a6['webkitRequestFullscreen']():_0x3e80a6['mozRequestFullScreen']?_0x3e80a6['mozRequestFullScreen']():_0x3e80a6['msRequestFullscreen']?_0x3e80a6['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x4a5cfe){
var _0x1c8ce9=ig['Fullscreen']['divs'],_0x5ddc47;
for(_0x5ddc47 in _0x1c8ce9)_0x1c8ce9=ig['domHandler']['getElementById']('#'+_0x5ddc47),ig['domHandler']['hide'](_0x1c8ce9);
return this['parent'](_0x4a5cfe);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x273750=ig['Fullscreen']['divs'],_0x432937;
for(_0x432937 in _0x273750){
var _0x3f1a39=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x531618=ig['domHandler']['getElementById']('#'+_0x432937),_0x24918a=_0x273750[_0x432937]['entity_pos_x'],_0x51de20=_0x273750[_0x432937]['entity_pos_y'],_0x4c40c6=_0x273750[_0x432937]['width'],_0x58b87f=_0x273750[_0x432937]['height'],_0x4fe566=ig['domHandler']['getElementById']('#canvas'),_0x56a59c=ig['domHandler']['getOffsets'](_0x4fe566);
ig['ua']['mobile']?(_0x4fe566=_0x56a59c['left'],_0x56a59c=_0x56a59c['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x24918a=Math['floor'](_0x4fe566+_0x24918a*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x51de20=Math['floor'](_0x56a59c+_0x51de20*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x4c40c6=Math['floor'](_0x4c40c6*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x58b87f=Math['floor'](_0x58b87f*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x24918a=Math['floor'](_0x24918a*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x51de20=Math['floor'](_0x51de20*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4c40c6=Math['floor'](_0x4c40c6*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x58b87f=Math['floor'](_0x58b87f*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x4fe566=_0x56a59c['left'],_0x56a59c=_0x56a59c['top'],_0x24918a=Math['floor'](_0x4fe566+_0x24918a*_0x3f1a39)+'px',_0x51de20=Math['floor'](_0x56a59c+_0x51de20*_0x3f1a39)+'px',_0x4c40c6=Math['floor'](_0x4c40c6*_0x3f1a39)+'px',_0x58b87f=Math['floor'](_0x58b87f*_0x3f1a39)+'px');
ig['domHandler']['css'](_0x531618,{
'float':'left','position':'absolute','left':_0x24918a,'top':_0x51de20,'width':_0x4c40c6,'height':_0x58b87f,'z-index':0x3
});
_0x273750[_0x432937]['font-size']&&ig['domHandler']['css'](_0x531618,{
'font-size':_0x273750[_0x432937]['font-size']*_0x3f1a39+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x473883,_0x2f70a0,_0x235197){
this['parent'](_0x473883,_0x2f70a0,_0x235197);
ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'show':function(){
var _0x35a7cf=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x35a7cf&&ig['domHandler']['show'](_0x35a7cf);

},'hide':function(){
var _0x41b55d=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x41b55d&&ig['domHandler']['hide'](_0x41b55d);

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
var _0x21574a=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x21574a?(ig['domHandler']['show'](_0x21574a),ig['domHandler']['attr'](_0x21574a,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x43828a,_0x557ae3){
_0x43828a=this['pos']['x'];
_0x557ae3=this['pos']['y'];
this['size']['x']=this['enterImage']['width'];
this['size']['y']=this['enterImage']['height'];
this['isReady']&&!(this['prevPos']['x']===_0x43828a&&this['prevPos']['y']===_0x557ae3)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x43828a,this['prevPos']['y']=_0x557ae3);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x3d2245=this['identifier'],_0x9a4e1d=this['invisImagePath'],_0x2a4f1f=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x2a4f1f,'id',_0x3d2245);
ig['domHandler']['attr'](_0x2a4f1f,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x35b153=ig['domHandler']['create']('a'),_0x1ecc0f=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x1ecc0f,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x1ecc0f,'src',_0x9a4e1d);
_0x9a4e1d=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x3c40b0=ig['domHandler']['getElementById']('#canvas'),_0x3c40b0=ig['domHandler']['getOffsets'](_0x3c40b0),_0xbe3da1=_0x3c40b0['left'],_0x4a65eb=_0x3c40b0['top'];
console['log'](_0x3c40b0['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x3c40b0=Math['floor'](_0xbe3da1+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4a65eb=Math['floor'](_0x4a65eb+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0xbe3da1=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x9a4e1d=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x3c40b0=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4a65eb=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0xbe3da1=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x9a4e1d=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x3c40b0=ig['domHandler']['getElementById']('#canvas'),_0x3c40b0=ig['domHandler']['getOffsets'](_0x3c40b0),_0xbe3da1=_0x3c40b0['left'],_0x4a65eb=_0x3c40b0['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x3c40b0=Math['floor'](_0xbe3da1+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4a65eb=Math['floor'](_0x4a65eb+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0xbe3da1=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x9a4e1d=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x3c40b0=Math['floor'](_0xbe3da1+this['pos']['x']*_0x9a4e1d)+'px',_0x4a65eb=Math['floor'](_0x4a65eb+this['pos']['y']*_0x9a4e1d)+'px',_0xbe3da1=Math['floor'](this['size']['x']*_0x9a4e1d)+'px',_0x9a4e1d=Math['floor'](this['size']['y']*_0x9a4e1d)+'px');
ig['domHandler']['css'](_0x2a4f1f,{
'float':'left','position':'absolute','left':_0x3c40b0,'top':_0x4a65eb,'width':_0xbe3da1,'height':_0x9a4e1d,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x2a4f1f,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x35b153,_0x1ecc0f);
ig['domHandler']['appendChild'](_0x2a4f1f,_0x35b153);
ig['domHandler']['appendToBody'](_0x2a4f1f);
ig['Fullscreen']['divs'][_0x3d2245]={

};
ig['Fullscreen']['divs'][_0x3d2245]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x3d2245]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x3d2245]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x3d2245]['entity_pos_y']=this['pos']['y'];

},'updateLayerPosition':function(_0xd21104,_0x426f69){
var _0x5d892e='#'+this['identifier'],_0xa3623f=ig['domHandler']['getElementById']('#canvas'),_0x58292f=ig['domHandler']['getOffsets'](_0xa3623f),_0xa3623f=_0x58292f['left'],_0x58292f=_0x58292f['top'];
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0xa3623f=Math['floor'](_0xa3623f+_0xd21104*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x58292f=Math['floor'](_0x58292f+_0x426f69*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0xa3623f=Math['floor'](_0xd21104*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x58292f=Math['floor'](_0x426f69*ig['sizeHandler']['sizeRatio']['y'])+'px');
$(_0x5d892e)['css']({
'left':_0xa3623f,'top':_0x58292f
});

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x4b6850,_0x3b9536,_0x3df3a5){
switch(_0x3df3a5){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x4b6850,_0x3b9536);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x4b6850,_0x3b9536);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x4b6850,_0x3b9536);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x4b6850,_0x3b9536);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x4b6850,_0x3b9536);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x4b6850,_0x3b9536);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x4b6850,_0x3b9536);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x4b6850,_0x3b9536);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x4b6850,_0x3b9536);
default:return this['toAnchorDefault'](_0x4b6850,_0x3b9536);

}
},'toAnchorDefault':function(_0x4a7854,_0x2c2f55){
return{
'x':_0x4a7854+(this['width']-this['originalWidth'])/0x2,'y':_0x2c2f55+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x37ed04,_0x509dfc){
return{
'x':_0x37ed04+this['halfWidth'],'y':_0x509dfc+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x317d4a,_0x276078){
return{
'x':_0x317d4a,'y':_0x276078+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x5e8387,_0x3e2ccf){
return{
'x':_0x5e8387+this['halfWidth'],'y':_0x3e2ccf
};

},'toAnchorRightMiddle':function(_0x1f8742,_0xb2b58d){
return{
'x':_0x1f8742+this['width'],'y':_0xb2b58d+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x28a350,_0x3b9fe2){
return{
'x':_0x28a350+this['halfWidth'],'y':_0x3b9fe2+this['height']
};

},'toAnchorTopLeft':function(_0x3f6f57,_0x36ab63){
return{
'x':_0x3f6f57,'y':_0x36ab63
};

},'toAnchorBottomLeft':function(_0x261ce2,_0x110838){
return{
'x':_0x261ce2,'y':_0x110838+this['height']
};

},'toAnchorTopRight':function(_0x38fa18,_0x3b31f5){
return{
'x':_0x38fa18+this['width'],'y':_0x3b31f5
};

},'toAnchorBottomRight':function(_0x3d9c3c,_0x240326){
return{
'x':_0x3d9c3c+this['width'],'y':_0x240326+this['height']
};

},'drawScaledImage':function(_0x3bc291,_0x56f4e5,_0x176e53,_0x3c10e9,_0x44650a,_0x140771,_0x4bcee0){
_0x140771||(_0x140771=0x0);
_0x4bcee0||(_0x4bcee0=0x0);
var _0x2b959c=ig['system']['context'];
_0x2b959c['save']();
_0x2b959c['translate'](_0x56f4e5,_0x176e53);
(0x1!=_0x3c10e9||0x1!=_0x44650a)&&_0x2b959c['scale'](_0x3c10e9,_0x44650a);
_0x3bc291['draw'](-_0x3bc291['width']*_0x140771,-_0x3bc291['height']*_0x4bcee0);
_0x2b959c['restore']();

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
var _0x527315=window['innerWidth'],_0x4bc70c=window['innerHeight'],_0x3aafae=_0x527315/_0x4bc70c,_0x5472c4=this['originalResolution']['x']/this['originalResolution']['y'],_0x260021=0x0,_0xa2e9d5=0x0;
this['windowSize']=new Vector2(_0x527315,_0x4bc70c);
_0x3aafae<_0x5472c4?(_0x260021=this['originalResolution']['x'],_0xa2e9d5=_0x260021/_0x3aafae,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0xa2e9d5/this['originalResolution']['y']):(_0xa2e9d5=this['originalResolution']['y'],_0x260021=_0xa2e9d5*_0x3aafae,ig['responsive']['scaleX']=_0x260021/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1);
this['scaleRatioMultiplier']=new Vector2(_0x527315/_0x260021,_0x4bc70c/_0xa2e9d5);
this['desktop']['actualResolution']=new Vector2(_0x260021,_0xa2e9d5);
this['mobile']['actualResolution']=new Vector2(_0x260021,_0xa2e9d5);
this['desktop']['actualSize']=new Vector2(_0x527315,_0x4bc70c);
this['mobile']['actualSize']=new Vector2(_0x527315,_0x4bc70c);
ig['responsive']['width']=_0x260021;
ig['responsive']['height']=_0xa2e9d5;
ig['responsive']['halfWidth']=_0x260021/0x2;
ig['responsive']['halfHeight']=_0xa2e9d5/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x5959ed=0x0;
_0x5959ed<this['coreDivsToResize']['length'];
_0x5959ed++){
var _0x5148a6=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x5959ed]),_0x386ad5=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x1a39bd=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x386ad5&&(_0x386ad5=0x0);
0x0>_0x1a39bd&&(_0x1a39bd=0x0);
ig['domHandler']['resizeOffset'](_0x5148a6,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x386ad5,_0x1a39bd);

}for(var _0x240117 in this['adsToResize'])_0x5959ed=ig['domHandler']['getElementById']('#'+_0x240117),_0x5148a6=ig['domHandler']['getElementById']('#'+_0x240117+'-Box'),_0x386ad5=(window['innerWidth']-this['adsToResize'][_0x240117]['box-width'])/0x2+'px',_0x1a39bd=(window['innerHeight']-this['adsToResize'][_0x240117]['box-height'])/0x2+'px',_0x5959ed&&ig['domHandler']['css'](_0x5959ed,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x5148a6&&ig['domHandler']['css'](_0x5148a6,{
'left':_0x386ad5,'top':_0x1a39bd
});
_0x5959ed=ig['domHandler']['getElementById']('#canvas');
_0x5148a6=ig['domHandler']['getOffsets'](_0x5959ed);
_0x5959ed=_0x5148a6['left'];
_0x5148a6=_0x5148a6['top'];
_0x386ad5=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x240117 in this['dynamicClickableEntityDivs'])_0x1a39bd=ig['domHandler']['getElementById']('#'+_0x240117),ig['domHandler']['css'](_0x1a39bd,{
'float':'left','position':'absolute','left':Math['floor'](_0x5959ed+this['dynamicClickableEntityDivs'][_0x240117]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x5148a6+this['dynamicClickableEntityDivs'][_0x240117]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x240117]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x240117]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x240117]['font-size']&&ig['domHandler']['css'](_0x1a39bd,{
'font-size':this['dynamicClickableEntityDivs'][_0x240117]['font-size']*_0x386ad5+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
ig['game']&&(ig['game']['update'](),ig['game']['draw']());
0x1==ig['loader']['_drawStatus']&&(console['log']('redraw\x20loader'),ig['loader']['draw']());

},'resizeBabylon':function(){
var _0x2a5318=window['innerWidth'],_0x56dbab=window['innerHeight'],_0x194cc1=_0x2a5318/_0x56dbab,_0xc248c7=ig['responsive']['originalWidth'],_0x149cfc=ig['responsive']['originalHeight'],_0x55bdac=_0xc248c7/_0x149cfc,_0x405c0f=Math['max'](_0xc248c7,_0x149cfc);
ig['ua']['mobile']&&(_0x405c0f=0x280);
minSize=Math['min'](_0xc248c7,_0x149cfc);
_0x194cc1>_0x55bdac?(_0x56dbab>_0x149cfc&&(_0x56dbab=_0x149cfc),_0x2a5318=Math['floor'](window['innerWidth']/window['innerHeight']*_0x56dbab),_0x2a5318>_0x405c0f&&(_0x2a5318=_0x405c0f),_0x56dbab=Math['floor'](window['innerHeight']/window['innerWidth']*_0x2a5318)):(_0x2a5318>_0xc248c7&&(_0x2a5318=_0xc248c7),_0x56dbab=Math['floor'](window['innerHeight']/window['innerWidth']*_0x2a5318),_0x56dbab>_0x405c0f&&(_0x56dbab=_0x405c0f),_0x2a5318=Math['floor'](window['innerWidth']/window['innerHeight']*_0x56dbab));
_0xc248c7=_0x194cc1=0x1;
window['innerWidth']>_0x405c0f&&(_0x194cc1=window['innerWidth']/_0x405c0f);
window['innerHeight']>_0x405c0f&&(_0xc248c7=window['innerHeight']/_0x405c0f);
wgl['system']['engine']['setSize'](_0x2a5318,_0x56dbab);
wgl['system']['engine']['resize']();
wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x194cc1,_0xc248c7));
ig['gameScene']['zoomFactor']=0x1;
ig['ua']['mobile']&&minSize<_0x405c0f&&(ig['gameScene']['zoomFactor']=_0x405c0f/minSize);
ig['wglW']=_0x2a5318;
ig['wglH']=_0x56dbab;
ig['wglInnerW']=window['innerWidth'];
ig['wglInnerH']=window['innerHeight'];
console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
});
ig['Entity']['inject']({
'init':function(_0x2ad3e9,_0x534169,_0x418ee8){
this['parent'](_0x2ad3e9,_0x534169,_0x418ee8);
this['anchorType']='none';
this['anchoredPositionX']=_0x2ad3e9;
this['anchoredPositionY']=_0x534169;

},'setAnchoredPosition':function(_0x1f5e80,_0x29840d,_0x212fdc){
_0x212fdc||(_0x212fdc='default');
this['anchorType']=_0x212fdc;
this['anchoredPositionX']=_0x1f5e80;
this['anchoredPositionY']=_0x29840d;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x19626b=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x19626b['x'];
this['pos']['y']=_0x19626b['y'];

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x5a8621,_0x4f66ce,_0x420663,_0x5ada43){
this['r']=_0x5a8621||0x0;
this['g']=_0x4f66ce||0x0;
this['b']=_0x420663||0x0;
this['a']=_0x5ada43||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x6b2a97=this['r']['toString'](0x10),_0x50e310=this['g']['toString'](0x10),_0x3a6c20=this['b']['toString'](0x10);
0x2>_0x6b2a97['length'];
)_0x6b2a97='0'+_0x6b2a97;
for(;
0x2>_0x50e310['length'];
)_0x50e310='0'+_0x50e310;
for(;
0x2>_0x3a6c20['length'];
)_0x3a6c20='0'+_0x3a6c20;
return'#'+_0x6b2a97+_0x50e310+_0x3a6c20;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x49fca4,_0xfe15c,_0x273b8d){
this['parent'](_0x49fca4,_0xfe15c,_0x273b8d);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x49fca4=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0xfe15c=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x49fca4['chain'](_0xfe15c);
_0x49fca4['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x5994d2){
for(k in dynamicClickableEntityDivs)if(k==_0x5994d2)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x3a75dc,_0x446c7f,_0x2028eb){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x3a75dc)?(ig['game']['showOverlay']([_0x3a75dc]),$('#'+_0x3a75dc)['find']('[href]')['attr']('href',_0x446c7f)):this['createClickableOutboundLayer'](_0x3a75dc,_0x446c7f,'media/graphics/misc/invisible.png',_0x2028eb));

},'createClickableOutboundLayer':function(_0x57afa4,_0x373847,_0x40989f,_0x4d65cc){
var _0x2f6c51=ig['$new']('div');
_0x2f6c51['id']=_0x57afa4;
document['body']['appendChild'](_0x2f6c51);
_0x2f6c51=$('#'+_0x2f6c51['id']);
_0x2f6c51['css']('float','left');
_0x2f6c51['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x2899f7=window['innerHeight']/mobileHeight,_0xa0ba4f=window['innerWidth']/mobileWidth;
_0x2f6c51['css']('left',this['pos']['x']*_0xa0ba4f);
_0x2f6c51['css']('top',this['pos']['y']*_0x2899f7);
_0x2f6c51['css']('width',this['size']['x']*_0xa0ba4f);
_0x2f6c51['css']('height',this['size']['y']*_0x2899f7);

}else _0x2899f7=w/0x2-destW/0x2,_0xa0ba4f=h/0x2-destH/0x2,console['log'](_0x2899f7,_0xa0ba4f),_0x2f6c51['css']('left',_0x2899f7+this['pos']['x']*multiplier),_0x2f6c51['css']('top',_0xa0ba4f+this['pos']['y']*multiplier),_0x2f6c51['css']('width',this['size']['x']*multiplier),_0x2f6c51['css']('height',this['size']['y']*multiplier);
_0x4d65cc?_0x2f6c51['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x373847+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x40989f+'\x27></a>'):_0x2f6c51['html']('<a\x20href=\x27'+_0x373847+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x40989f+'\x27></a>');
dynamicClickableEntityDivs[_0x57afa4]={

};
dynamicClickableEntityDivs[_0x57afa4]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x57afa4]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x57afa4]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x57afa4]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'isEnabled':!0x0,'yOrigin':0x0,'checkCompleted':null,'releaseCallBack':null,'init':function(_0x3c4dec,_0x267afe,_0x5afbcb){
this['parent'](_0x3c4dec,_0x267afe,_0x5afbcb);
!ig['global']['wm']&&!isNaN(_0x5afbcb['zIndex'])&&(this['zIndex']=_0x5afbcb['zIndex']);
_0x3c4dec=Math['floor'](0x100*Math['random']());
_0x267afe=Math['floor'](0x100*Math['random']());
_0x5afbcb=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x3c4dec+','+_0x5afbcb+','+_0x267afe+',1)';

},'clicked':function(_0x2d42e8){
if(!0x0==this['checkCompleted']||null==this['checkCompleted'])this['yOrigin']=this['anchoredPositionY'],this['anchoredPositionY']=this['yOrigin']+0x1e,this['releaseCallBack']=_0x2d42e8,this['checkCompleted']=!0x1;

},'clicking':function(){
throw'no\x20implementation\x20on\x20clicking()';

},'released':function(){
throw'no\x20implementation\x20on\x20released()';

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x36f8dc){
this['pos']=new Vector2(_0x36f8dc['pos']['x'],_0x36f8dc['pos']['y']);
this['size']=new Vector2(_0x36f8dc['size']['x'],_0x36f8dc['size']['y']);
var _0x5a06dc='more-games',_0x208342='www.google.com',_0x481e6c=!0x1;
_0x36f8dc['div_layer_name']&&(_0x5a06dc=_0x36f8dc['div_layer_name']);
_0x36f8dc['link']&&(_0x208342=_0x36f8dc['link']);
_0x36f8dc['newWindow']&&(_0x481e6c=_0x36f8dc['newWindow']);
this['createClickableLayer'](_0x5a06dc,_0x208342,_0x481e6c);

},'createClickableLayer':function(_0x5ccfc7,_0x4d64b8,_0xbed7c6){
this['identifier']=_0x5ccfc7;
var _0x24a34f=ig['domHandler']['getElementById']('#'+_0x5ccfc7);
_0x24a34f?(ig['domHandler']['show'](_0x24a34f),ig['domHandler']['attr'](_0x24a34f,'href',_0x4d64b8)):this['createClickableOutboundLayer'](_0x5ccfc7,_0x4d64b8,this['invisImagePath'],_0xbed7c6);

},'update':function(_0x28dcab,_0x5b212c){
this['pos']['x']===_0x28dcab&&this['pos']['y']===_0x5b212c||(this['pos']['x']=_0x28dcab,this['pos']['y']=_0x5b212c,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'updateSize':function(_0x3d156b,_0x4851cb){
this['size']['x']=_0x3d156b;
this['size']['y']=_0x4851cb;

},'createClickableOutboundLayer':function(_0x34a3ec,_0xda430f,_0x155ffd,_0x518a0e){
var _0x463c7c=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x463c7c,'id',_0x34a3ec);
var _0x1c4185=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x463c7c,'mousedown',function(_0x388b10){
_0x388b10['preventDefault']();

});
_0x518a0e?(ig['domHandler']['attr'](_0x1c4185,'href',_0xda430f),ig['domHandler']['attr'](_0x1c4185,'target','_blank')):ig['domHandler']['attr'](_0x1c4185,'href',_0xda430f);
_0xda430f=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0xda430f,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0xda430f,'src',_0x155ffd);
_0x155ffd=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x518a0e=ig['domHandler']['getElementById']('#canvas');
_0x518a0e=ig['domHandler']['getOffsets'](_0x518a0e);
var _0x342c5c=_0x518a0e['left'],_0x4278c0=_0x518a0e['top'];
console['log'](_0x518a0e['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x518a0e=Math['floor'](_0x342c5c+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4278c0=Math['floor'](_0x4278c0+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x342c5c=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x155ffd=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x518a0e=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4278c0=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x342c5c=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x155ffd=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x518a0e=ig['domHandler']['getElementById']('#canvas'),_0x518a0e=ig['domHandler']['getOffsets'](_0x518a0e),_0x342c5c=_0x518a0e['left'],_0x4278c0=_0x518a0e['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x518a0e=Math['floor'](_0x342c5c+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4278c0=Math['floor'](_0x4278c0+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x342c5c=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x155ffd=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x518a0e=Math['floor'](_0x342c5c+this['pos']['x']*_0x155ffd)+'px',_0x4278c0=Math['floor'](_0x4278c0+this['pos']['y']*_0x155ffd)+'px',_0x342c5c=Math['floor'](this['size']['x']*_0x155ffd)+'px',_0x155ffd=Math['floor'](this['size']['y']*_0x155ffd)+'px');
ig['domHandler']['css'](_0x463c7c,{
'float':'left','position':'absolute','left':_0x518a0e,'top':_0x4278c0,'width':_0x342c5c,'height':_0x155ffd,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x463c7c,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x1c4185,_0xda430f);
ig['domHandler']['appendChild'](_0x463c7c,_0x1c4185);
ig['domHandler']['appendToBody'](_0x463c7c);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x34a3ec]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x34a3ec]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x34a3ec]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x34a3ec]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x34a3ec]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x12fc4c,_0x2f3198,_0x2e9fab){
this['parent'](_0x12fc4c,_0x2f3198,_0x2e9fab);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x2e9fab&&_0x2e9fab['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x2e9fab['div_layer_name']?_0x2e9fab['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x130f49=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x130f49);

},'hide':function(){
var _0x50020a=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x50020a);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x157770,_0x1836ba,_0x9b1b72){
this['parent'](_0x157770,_0x1836ba,_0x9b1b72);
if(_0x9b1b72)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x157770=_0x9b1b72['div_layer_name'],console['log']('settings.centralize:',_0x9b1b72['centralize']),_0x9b1b72['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x157770='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x157770,'centralize':centralize
});

}catch(_0x20a1b2){
console['log'](_0x20a1b2);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'size':{
'x':0x64,'y':0x64
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0xefa00b,_0x4ebd9b,_0x4bcb78){
this['parent'](_0xefa00b,_0x4ebd9b,_0x4bcb78);
ig['global']['wm']||(this['div_layer_name']=_0x4bcb78['div_layer_name']?_0x4bcb78['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent']();
this['clickableLayer']['updateSize'](this['size']['x'],this['size']['y']);
this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x142c81=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x142c81&&ig['domHandler']['show'](_0x142c81);

},'hide':function(){
var _0x1da960=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x1da960&&ig['domHandler']['hide'](_0x1da960);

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
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0xe564b6,_0x21ce79,_0x21fda3){
this['parent'](_0xe564b6,_0x21ce79,_0x21fda3);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0xfdb368){
console['log'](_0xfdb368);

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
var _0x12075a=ig['system']['context'];
_0x12075a['save']();
var _0x30251e=ig['system']['width']/0x2,_0x5b9dbf=ig['system']['height']/0x2;
_0x12075a['translate'](_0x30251e,_0x5b9dbf);
_0x12075a['rotate'](this['move']*Math['PI']/0xb4);
_0x12075a['beginPath']();
_0x12075a['moveTo'](0x0,0x0);
for(var _0x4ccb61=0x0,_0x4993e5=0x1;
0x30>=_0x4993e5;
_0x4993e5+=0x1)_0x12075a['lineTo'](0x0+0x320*Math['cos'](0x2*_0x4993e5*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x4993e5*Math['PI']/0x30)),_0x4ccb61++,0x2==_0x4ccb61&&(_0x4ccb61=0x0,_0x12075a['lineTo'](0x0,0x0));
_0x12075a['translate'](-_0x30251e,-_0x5b9dbf);
_0x30251e=_0x12075a['createRadialGradient'](_0x30251e,_0x5b9dbf,0x64,_0x30251e,_0x5b9dbf,0xfa);
_0x30251e['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x30251e['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x12075a['fillStyle']=_0x30251e;
_0x12075a['fill']();
_0x12075a['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x3b3219,_0x18e826,_0x90e689){
this['parent'](_0x3b3219,_0x18e826,_0x90e689);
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

}catch(_0x5afe52){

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

}catch(_0x145a15){
console['log'](_0x145a15);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x427728=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x427728['addColorStop'](0x0,'#ffed94');
_0x427728['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x427728;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'type':ig['Entity']['TYPE']['B'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x5e2ed1){
this['objectArray']['push'](_0x5e2ed1);

},'clickObject':function(_0x4278c3){
this['isFirstPressed']&&'function'==typeof _0x4278c3['clicked']&&(_0x4278c3['clicked'](),this['addToClickedObjectList'](_0x4278c3));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x4278c3['clicking']&&_0x4278c3['clicking']();
this['isReleased']&&'function'==typeof _0x4278c3['released']&&(_0x4278c3['released'](),this['removeFromClickedObjectList'](_0x4278c3));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x52fdc2=null,_0xba1d3f=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0xba1d3f&&(_0xba1d3f=this['objectArray'][a]['zIndex'],_0x52fdc2=this['objectArray'][a]);
if(null!=_0x52fdc2)null!=this['hoveringItem']?this['hoveringItem']!=_0x52fdc2&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x52fdc2['over']&&_0x52fdc2['over']()):'function'==typeof _0x52fdc2['over']&&_0x52fdc2['over'](),this['hoveringItem']=_0x52fdc2,this['clickObject'](_0x52fdc2),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x52fdc2=0x0;
_0x52fdc2<this['clickedObjectList']['length'];
_0x52fdc2++)_0xba1d3f=this['clickedObjectList'][_0x52fdc2],'function'==typeof _0xba1d3f['releasedOutside']&&_0xba1d3f['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x161009){
this['clickedObjectList']['push'](_0x161009);

},'removeFromClickedObjectList':function(_0x1a7739){
for(var _0x204194=[],_0x219d96=0x0;
_0x219d96<this['clickedObjectList']['length'];
_0x219d96++){
var _0x81711=this['clickedObjectList'][_0x219d96];
_0x81711!=_0x1a7739&&_0x204194['push'](_0x81711);

}this['clickedObjectList']=_0x204194;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x355192,_0x22c7d3,_0x324bcd){
this['parent'](_0x355192,_0x22c7d3,_0x324bcd);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x1c4c06,_0x5948d4,_0x4fa295){
this['parent'](_0x1c4c06,_0x5948d4,_0x4fa295);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x227ca1){
for(k in dynamicClickableEntityDivs)if(k==_0x227ca1)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x4593ba,_0x3653e1,_0x4a06af){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x4593ba)?(ig['game']['showOverlay']([_0x4593ba]),$('#'+_0x4593ba)['find']('[href]')['attr']('href',_0x3653e1)):this['createClickableOutboundLayer'](_0x4593ba,_0x3653e1,'media/graphics/misc/invisible.png',_0x4a06af));

},'createClickableOutboundLayer':function(_0x4b2345,_0x22ede2,_0x153588,_0x1a842b){
var _0x3229ad=ig['$new']('div');
_0x3229ad['id']=_0x4b2345;
document['body']['appendChild'](_0x3229ad);
$('#'+_0x3229ad['id'])['css']('float','left');
$('#'+_0x3229ad['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x3229ad['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x3229ad['id'])['css']('position','absolute');
var _0x22a988=w/0x2-destW/0x2,_0x3444db=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x3229ad['id'])['css']('left',this['pos']['x']),$('#'+_0x3229ad['id'])['css']('top',this['pos']['y'])):($('#'+_0x3229ad['id'])['css']('left',_0x22a988+this['pos']['x']*multiplier),$('#'+_0x3229ad['id'])['css']('top',_0x3444db+this['pos']['y']*multiplier));
_0x1a842b?$('#'+_0x3229ad['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x22ede2+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x153588+'\x27></a>'):$('#'+_0x3229ad['id'])['html']('<a\x20href=\x27'+_0x22ede2+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x153588+'\x27></a>');
dynamicClickableEntityDivs[_0x4b2345]={

};
dynamicClickableEntityDivs[_0x4b2345]['width']=$('#'+_0x3229ad['id'])['width']();
dynamicClickableEntityDivs[_0x4b2345]['height']=$('#'+_0x3229ad['id'])['height']();
dynamicClickableEntityDivs[_0x4b2345]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x4b2345]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x3b38a4=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x3b38a4['length'];
i++)_0x3b38a4[i]!=this&&(_0x3b38a4[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x573ca2=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x573ca2['length'];
i++)_0x573ca2[i]!=this&&(_0x573ca2[i]['isSelected']=!0x1);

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
},'init':function(_0x4aeb5f,_0x21f5a1,_0x47ac80){
this['parent'](_0x4aeb5f,_0x21f5a1,_0x47ac80);
this['_offset']['x']=this['offset']['x'];
this['_offset']['y']=this['offset']['y'];
this['_size']['x']=this['size']['x'];
this['_size']['y']=this['size']['y'];
this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x2a07ed=ig['system']['context'];
_0x2a07ed['save']();
this['centeredScale']?(_0x2a07ed['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x'])+this['_size']['x']/0x2,ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])+this['_size']['y']/0x2),_0x2a07ed['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](-this['_size']['x']/0x2,-this['_size']['y']/0x2)):(_0x2a07ed['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x2a07ed['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0));
_0x2a07ed['restore']();

},'setScale':function(_0x1f08e2,_0x1cb8c7){
var _0x4ae3b2=this['size']['x'],_0x1e903a=this['size']['y'];
this['scale']['x']=_0x1f08e2||this['scale']['x'];
this['scale']['y']=_0x1cb8c7||this['scale']['y'];
this['_scale']['x']=this['scale']['x']/ ig['system']['scale'];
this['_scale']['y']=this['scale']['y']/ ig['system']['scale'];
this['offset']['x']=this['_offset']['x']*this['_scale']['x'];
this['offset']['y']=this['_offset']['y']*this['_scale']['y'];
this['size']['x']=this['_size']['x']*this['_scale']['x'];
this['size']['y']=this['_size']['y']*this['_scale']['y'];
this['pos']['x']+=(_0x4ae3b2-this['size']['x'])/0x2;
this['pos']['y']+=(_0x1e903a-this['size']['y'])/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.ring-info')['requires']('impact.entity')['defines'](function(){
EntityRingInfo=ig['Entity']['extend']({
'_listSheetA':[new ig['AnimationSheet']('media/graphics/sprites/ingame/shops/cha-default1.png',0x15a,0x1ee),new ig['AnimationSheet']('media/graphics/sprites/ingame/shops/cha-collar1.png',0x15a,0x1ee),new ig['AnimationSheet']('media/graphics/sprites/ingame/shops/cha-bird1.png',0x15a,0x1ee),new ig['AnimationSheet']('media/graphics/sprites/ingame/shops/cha-donut1.png',0x15a,0x1ee),new ig['AnimationSheet']('media/graphics/sprites/ingame/shops/cha-frog1.png',0x15a,0x1ee),new ig['AnimationSheet']('media/graphics/sprites/ingame/shops/cha-tape1.png',0x15a,0x1ee)],'_listSheetB':[new ig['AnimationSheet']('media/graphics/sprites/ingame/shops/cha-default2.png',0x15a,0x1ee),new ig['AnimationSheet']('media/graphics/sprites/ingame/shops/cha-collar2.png',0x15a,0x1ee),new ig['AnimationSheet']('media/graphics/sprites/ingame/shops/cha-bird2.png',0x15a,0x1ee),new ig['AnimationSheet']('media/graphics/sprites/ingame/shops/cha-donut2.png',0x15a,0x1ee),new ig['AnimationSheet']('media/graphics/sprites/ingame/shops/cha-frog2.png',0x15a,0x1ee),new ig['AnimationSheet']('media/graphics/sprites/ingame/shops/cha-tape2.png',0x15a,0x1ee)],'size':{
'x':0x15a,'y':0x1ee
},'_currentRing':0x0,'init':function(_0x37ac4a,_0x32824c,_0x12558e){
this['parent'](_0x37ac4a,_0x32824c,_0x12558e);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.gameplay.ring')['requires']('plugins.scale','game.entities.scenes.ring-info')['defines'](function(){
EntityRing=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'_isPaused':!0x1,'_isResponsive':!0x1,'t':0x0,'g':10.8,'_up':0.45,'_gravity':1.6,'up':!0x1,'_begin':!0x0,'_timeBegin':0.2,'_timeBeginMax':0.2,'_gBegin':2.8,'_toggleBegin':!0x0,'_onceClick':!0x0,'_listRing':null,'_click':!0x1,'_release':!0x1,'_type':null,'init':function(_0x372056,_0xc804be,_0x3634e0){
this['parent'](_0x372056,_0xc804be,_0x3634e0);
this['_isResponsive']=_0x3634e0['isResponsive'];
this['_listRing']=ig['game']['spawnEntity'](EntityRingInfo,0x0,0x0,{

});

},'update':function(){
this['parent']();
if(!this['_isPaused'])if(this['_isResponsive']){
if(this['_begin']){
var _0x2973c9=0x3c*ig['system']['tick'];
this['_toggleBegin']?(this['_timeBegin']-=ig['system']['tick']/0x4,_0x2973c9*=this['_gBegin']*this['_timeBegin'],this['anchoredPositionY']+=_0x2973c9):(this['_timeBegin']-=ig['system']['tick']/0x4,_0x2973c9*=this['_gBegin']*this['_timeBegin'],this['anchoredPositionY']-=_0x2973c9);
0x0>=this['_timeBegin']&&(this['_toggleBegin']=!this['_toggleBegin'],this['_timeBegin']=this['_timeBeginMax']);

}this['_click']&&this['_onceClick']&&!ig['game']['MenuController']&&(this['_begin']=!0x1,this['up']=!0x0,this['t']=this['_up'],this['_onceClick']=!0x1);
this['_release']&&(this['_onceClick']=!0x0);
this['_begin']||(_0x2973c9=0x3c*ig['system']['tick'],this['up']?(this['t']-=ig['system']['tick'],_0x2973c9*=this['g']*this['t'],_0x2973c9*=this['_gravity'],this['anchoredPositionY']-=_0x2973c9,0.1>=this['t']&&(this['t']=0x0,this['up']=!0x1)):(this['t']+=ig['system']['tick'],_0x2973c9*=this['g']*this['t'],_0x2973c9*=this['_gravity'],this['anchoredPositionY']+=_0x2973c9));

}else this['_begin']&&(this['_toggleBegin']?(this['_timeBegin']-=ig['system']['tick']/0x5,_0x2973c9=this['_gBegin']*this['_timeBegin'],this['pos']['y']+=_0x2973c9):(this['_timeBegin']-=ig['system']['tick']/0x5,_0x2973c9=this['_gBegin']*this['_timeBegin'],this['pos']['y']-=_0x2973c9),0x0>=this['_timeBegin']&&(this['_toggleBegin']=!this['_toggleBegin'],this['_timeBegin']=this['_timeBeginMax'])),ig['input']['state']('click')&&(this['_begin']=!0x1,this['up']=!0x0,this['t']=this['_up']),this['_begin']||(this['up']?(this['t']-=ig['system']['tick'],_0x2973c9=this['g']*this['t'],this['pos']['y']-=_0x2973c9,0.1>=this['t']&&(this['t']=0x0,this['up']=!0x1)):(this['t']+=ig['system']['tick'],_0x2973c9=this['g']*this['t'],this['pos']['y']+=_0x2973c9));

},'clicked':function(){
ig['game']['GameController']&&ig['game']['GameController']['clicked']();

},'released':function(){
ig['game']['GameController']&&ig['game']['GameController']['released']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.gameplay.ring-a')['requires']('plugins.scale','game.entities.scenes.gameplay.ring')['defines'](function(){
EntityRingA=EntityRing['extend']({
'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'size':{
'x':0x11b,'y':0x1b1
},'zIndex':0x3e7,'t':0x0,'g':6.8,'up':!0x1,'init':function(_0x17811b,_0x38aa82,_0x4a1f37){
this['parent'](_0x17811b,_0x38aa82,_0x4a1f37);
this['_type']='typea';
_0x17811b=ig['game']['getCurrentRing']();
this['animSheet']=this['_listRing']['_listSheetA'][_0x17811b];
this['addAnim']('idle',0x1,[0x0]);
this['addAnim']('red',0x1,[0x1]);
this['currentAnim']=this['anims']['idle'];

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.gameplay.ring-b')['requires']('plugins.scale','game.entities.scenes.gameplay.ring')['defines'](function(){
EntityRingB=EntityRing['extend']({
'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'size':{
'x':0x11b,'y':0x1b1
},'zIndex':0x2711,'t':0x0,'g':6.8,'up':!0x1,'init':function(_0x56a287,_0x2ba6d3,_0x92deb8){
this['parent'](_0x56a287,_0x2ba6d3,_0x92deb8);
this['_type']='typeb';
_0x56a287=ig['game']['getCurrentRing']();
this['animSheet']=this['_listRing']['_listSheetB'][_0x56a287];
this['addAnim']('idle',0x1,[0x0]);
this['addAnim']('red',0x1,[0x1]);
this['currentAnim']=this['anims']['idle'];

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.generals.diamond')['requires']('impact.entity')['defines'](function(){
EntityDiamond=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/diamond.png',0x40,0x48),'size':{
'x':0x40,'y':0x48
},'zIndex':0x270f,'init':function(_0x2162d8,_0x12b43a,_0x25c897){
this['parent'](_0x2162d8,_0x12b43a,_0x25c897);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.gameplay.diamond-game')['requires']('impact.entity','game.entities.scenes.generals.diamond')['defines'](function(){
EntityDiamondGame=EntityDiamond['extend']({
'zIndex':0x3e8,'init':function(_0x460605,_0x2e28b1,_0x1ef5d1){
this['parent'](_0x460605,_0x2e28b1,_0x1ef5d1);

},'update':function(){
this['parent']();

},'updatePos':function(_0x1cb93f){
this['pos']['x']=_0x1cb93f;

},'broken':function(){

},'collect':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.gameplay.line')['requires']('impact.entity','game.entities.scenes.gameplay.diamond-game')['defines'](function(){
EntityLine=ig['Entity']['extend']({
'_isPaused':!0x1,'_firstPos':{
'x':0x0,'y':0x0
},'_targetPos':{
'x':0x0,'y':0x0
},'_beforeLine':null,'_ratioFirstPosX':0x1,'_ratioFirstPosY':0x1,'_ratioTargetPosX':0x1,'_ratioTargetPosY':0x1,'_startLine':!0x1,'_distanceX_origin':0x0,'_distanceY_origin':0x0,'_distanceX_diamond_origin':0x0,'_distanceY_diamond_origin':0x0,'_minLine':0x32,'_maxLine':0x1c2,'_yMin':-0x32,'_yMax':0x32,'_listY':[0x96,0xaa,0x3c,0x46,0x5a,0x19,0x2d,0xfa],'_coefficientA':0x0,'_coefficientB':0x0,'_isAttachDiamond':!0x0,'_diamond':null,'_speedDiamond':0x0,'init':function(_0x29b19e,_0x114b45,_0x4649a8){
this['parent'](_0x29b19e,_0x114b45,_0x4649a8);
this['_isResponsive']=_0x4649a8['isResponsive'];
this['_beforeLine']=_0x4649a8['beforeLine'];
this['_isAttachDiamond']=_0x4649a8['isAttachDiamond'];
this['createLine']();
this['_isAttachDiamond']&&this['createDiamond']();

},'update':function(){
this['parent']();
!this['_isPaused']&&this['_isAttachDiamond']&&this['_diamond']&&(this['_diamond']['pos']['x']-=this['_speedDiamond']);

},'updateOrient':function(){
this['_startLine']||(this['_firstPos']['x']=this['_beforeLine']['_targetPos']['x']-0x3,this['_firstPos']['y']=this['_beforeLine']['_targetPos']['y'],this['_targetPos']['x']=this['_firstPos']['x']+this['_distanceX_origin'],this['_targetPos']['y']=this['_firstPos']['y']+this['_distanceY_origin'],this['_diamond']&&(this['_diamond']['pos']['x']=this['_firstPos']['x']+this['_distanceX_diamond_origin'],this['_diamond']['pos']['y']=this['_firstPos']['y']+this['_distanceY_diamond_origin']));

},'ratio':function(){
this['_ratioFirstPosX']=(this['_firstPos']['x']-0x0)/ ig['system']['width'];
this['_ratioFirstPosY']=(this['_firstPos']['y']-0x0)/ ig['system']['height'];
this['_ratioTargetPosX']=(this['_targetPos']['x']-this['_firstPos']['x'])/ ig['system']['width'];
this['_ratioTargetPosY']=(this['_targetPos']['y']-0x0)/ ig['system']['height'];

},'createLine':function(){
if('undefined'===typeof this['_beforeLine']||null===this['_beforeLine'])this['_firstPos']['x']=-0x1f4,this['_firstPos']['y']=ig['system']['height']/0x2,this['_targetPos']['x']=this['_firstPos']['x']+this['randomLine'](this['_minLine'],this['_maxLine']),this['_targetPos']['y']=this['_firstPos']['y']+this['randomLine'](this['_yMin'],this['_yMax']);
else{
this['_firstPos']['x']=this['_beforeLine']['_targetPos']['x']-0x3;
this['_firstPos']['y']=this['_beforeLine']['_targetPos']['y'];
var _0x1fc887=this['randomLine'](0x0,0x7);
this['_targetPos']['x']=this['_firstPos']['x']+this['randomLine'](this['_minLine'],this['_maxLine']);
this['_targetPos']['y']=this['_firstPos']['y']+(0x0<=this['randomSign']()?0x1:-0x1)*this['_listY'][_0x1fc887];
0xbe<this['_targetPos']['y']-this['_firstPos']['y']&&0xfa>this['_targetPos']['x']-this['_firstPos']['x']&&(this['_targetPos']['y']=this['_firstPos']['y']+0xbe,this['_targetPos']['x']=this['_firstPos']['x']+0x12c);
-0xbe<this['_targetPos']['y']-this['_firstPos']['y']&&0xfa>this['_targetPos']['x']-this['_firstPos']['x']&&(this['_targetPos']['y']=this['_firstPos']['y']-0xbe,this['_targetPos']['x']=this['_firstPos']['x']+0x12c);
this['_targetPos']['y']>0.68*ig['system']['height']?this['_targetPos']['y']=this['_firstPos']['y']-this['_listY'][_0x1fc887]:this['_targetPos']['y']<0.4*ig['system']['height']&&(this['_targetPos']['y']=this['_firstPos']['y']+this['_listY'][_0x1fc887]);

}this['_distanceX_origin']=this['_targetPos']['x']-this['_firstPos']['x'];
this['_distanceY_origin']=this['_targetPos']['y']-this['_firstPos']['y'];

},'createDiamond':function(){
this['_diamond']=ig['game']['spawnEntity'](EntityDiamondGame,(this['_firstPos']['x']+this['_targetPos']['x'])/0x2,this['_firstPos']['y'],{

});
this['_coefficientA']=(this['_targetPos']['y']-this['_firstPos']['y'])/(this['_targetPos']['x']-this['_firstPos']['x']);
this['_coefficientB']=this['_firstPos']['y']-this['_coefficientA']*this['_firstPos']['x'];
if(0x0>(0x0==this['randomSignDiamond']()%0x2?0x1:-0x1)){
var _0x28a9b2=0xf,_0x3ecdbb=(this['_targetPos']['y']-this['_firstPos']['y'])/0x2,_0x1b3e55=this['_firstPos']['y']+_0x3ecdbb,_0x37c670=0x0;
0x0>=_0x3ecdbb?(_0x37c670=(_0x1b3e55-this['_coefficientB'])/this['_coefficientA'],_0x1b3e55+=_0x28a9b2):(_0x37c670=(_0x1b3e55-this['_coefficientB'])/this['_coefficientA'],_0x37c670=_0x37c670-this['_diamond']['size']['x']-_0x28a9b2);

}else{
var _0x28a9b2=0xf,_0x58915b=this['_diamond']['size']['y']+_0x28a9b2,_0x1b3e55=(this['_targetPos']['x']-this['_firstPos']['x'])/0x2,_0x3ecdbb=(this['_targetPos']['y']-this['_firstPos']['y'])/0x2,_0x37c670=this['_firstPos']['x']+_0x1b3e55;
0x0>=_0x3ecdbb?(_0x1b3e55=this['_coefficientA']*_0x37c670+this['_coefficientB'],_0x1b3e55-=_0x58915b,_0x37c670-=_0x28a9b2):(_0x1b3e55=this['_coefficientA']*_0x37c670+this['_coefficientB'],_0x1b3e55-=_0x58915b);

}this['_diamond']['pos']['x']=_0x37c670;
this['_diamond']['pos']['y']=_0x1b3e55;
this['_distanceX_diamond_origin']=this['_diamond']['pos']['x']-this['_firstPos']['x'];
this['_distanceY_diamond_origin']=this['_diamond']['pos']['y']-this['_firstPos']['y'];

},'randomLine':function(_0x1ed8a9,_0xc1a882){
return Math['floor'](Math['random']()*_0xc1a882)+_0x1ed8a9;

},'randomSign':function(){
return Math['floor'](0x1*Math['random']())-0x1;

},'randomSignDiamond':function(){
return Math['floor'](0xa*Math['random']())+0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.gameplay.polylines')['requires']('impact.entity','game.entities.scenes.gameplay.line')['defines'](function(){
EntityPolylines=ig['Entity']['extend']({
'_isPaused':!0x1,'_isResponsive':!0x1,'_listLine':[],'_widthLine':0x5,'_speed':0x3,'_colorLine':'#000000','_count':0.5,'_arrayRandomDiamond':[!0x1,!0x1,!0x0,!0x1,!0x1,!0x0,!0x1,!0x1,!0x0,!0x1,!0x1,!0x1,!0x0,!0x1,!0x1,!0x1,!0x0],'zIndex':0x3e8,'_isResponsive':!0x1,'_anchoredFirstPos':{
'x':0x0,'y':0x0
},'_anchoredTargetPos':{
'x':0x0,'y':0x0
},'_currentResolution':0x0,'_marginLeft':0x0,'_marginTop':0x0,'_fixResponsive':0x0,'init':function(_0x467c63,_0x5ecb86,_0x36a835){
this['parent'](_0x467c63,_0x5ecb86,_0x36a835);
this['_isResponsive']=_0x36a835['isResponsive'];
this['setupBegin']();
this['_anchoredFirstPos']['x']=ig['responsive']['halfWidth'];
this['_anchoredFirstPos']['y']=ig['responsive']['halfHeight'];
this['_anchoredTargetPos']['x']=ig['responsive']['halfWidth'];
this['_anchoredTargetPos']['y']=ig['responsive']['halfHeight'];
this['_currentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight'];
this['_marginLeft']=ig['system']['width']/0x2;
this['_marginTop']=ig['system']['height']/0x2;

},'setupBegin':function(){
var _0x5cda17=ig['game']['spawnEntity'](EntityLine,0x0,0x0,{
'beforeLine':null,'isResponsive':!0x0
});
_0x5cda17['_firstPos']['x']=0x0;
_0x5cda17['_firstPos']['y']=ig['system']['height']/0x2;
_0x5cda17['_targetPos']['x']=ig['system']['width'];
_0x5cda17['_targetPos']['y']=ig['system']['height']/0x2;
_0x5cda17['_startLine']=!0x0;
this['_listLine']['push'](_0x5cda17);

},'update':function(){
this['parent']();
if(this['_currentResolution']!=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight']){
for(var _0x421355=0x0;
_0x421355<this['_listLine']['length'];
_0x421355++){
if(!0x0==this['_listLine'][_0x421355]['_startLine'])if(this['_listLine'][_0x421355]['_targetPos']['x']<this['_marginLeft'])this['_listLine'][_0x421355]['_firstPos']['x']=this['_listLine'][_0x421355]['_ratioFirstPosX']*ig['system']['width'],this['_listLine'][_0x421355]['_firstPos']['y']=this['_listLine'][_0x421355]['_ratioFirstPosY']*ig['system']['height'];
else{
this['_listLine'][_0x421355]['_firstPos']['x']=this['_listLine'][_0x421355]['_ratioFirstPosX']*ig['system']['width'];
this['_listLine'][_0x421355]['_firstPos']['y']=this['_listLine'][_0x421355]['_ratioFirstPosY']*ig['system']['height'];
this['_listLine'][_0x421355]['_targetPos']['x']=this['_listLine'][_0x421355]['_ratioTargetPosX']*ig['system']['width']+this['_listLine'][_0x421355]['_firstPos']['x'];
this['_listLine'][_0x421355]['_targetPos']['y']=this['_listLine'][_0x421355]['_ratioTargetPosY']*ig['system']['height'];
for(var _0x18f325=0x1;
_0x18f325<this['_listLine']['length'];
_0x18f325++)this['_listLine'][_0x18f325]['updateOrient']();
break;

}this['_listLine'][_0x421355]['_startLine']||(this['_listLine'][_0x421355]['_firstPos']['x']+=ig['system']['width']/0x2-this['_marginLeft'],this['_listLine'][_0x421355]['_firstPos']['y']+=ig['system']['height']/0x2-this['_marginTop']);
this['_listLine'][_0x421355]['_targetPos']['x']+=ig['system']['width']/0x2-this['_marginLeft'];
this['_listLine'][_0x421355]['_diamond']&&(this['_listLine'][_0x421355]['_diamond']['pos']['x']+=ig['system']['width']/0x2-this['_marginLeft']);

}this['_currentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight'];
this['_marginLeft']=ig['system']['width']/0x2;
this['_marginTop']=ig['system']['height']/0x2;

}else for(_0x421355=0x0;
_0x421355<this['_listLine']['length'];
_0x421355++)if(!0x0==this['_listLine'][_0x421355]['_startLine']){
this['_listLine'][_0x421355]['ratio']();
break;

}if(this['_isPaused'])for(_0x421355=0x0;
_0x421355<this['_listLine']['length'];
_0x421355++)this['_listLine'][_0x421355]['_isPaused']=!0x0;
else{
_0x18f325=0x3c*ig['system']['tick'];
this['_count']+=ig['system']['tick']*_0x18f325;
0.5<=this['_count']&&(_0x421355=this['randomDiamond'](),_0x421355=ig['game']['spawnEntity'](EntityLine,0x0,0x0,{
'beforeLine':this['_listLine'][this['_listLine']['length']-0x1],'isResponsive':!0x0,'isAttachDiamond':this['_arrayRandomDiamond'][_0x421355]
}),this['_listLine']['push'](_0x421355),this['_count']=0x0,ig['game']['sortEntitiesDeferred']());
this['updateList']();
for(_0x421355=0x0;
_0x421355<this['_listLine']['length'];
_0x421355++)this['_listLine'][_0x421355]['_firstPos']['x']-=this['_speed']*_0x18f325,this['_listLine'][_0x421355]['_targetPos']['x']-=this['_speed']*_0x18f325,this['_listLine'][_0x421355]['_speedDiamond']=this['_speed']*_0x18f325,this['_listLine'][_0x421355]['_isPaused']=!0x1;

}
},'randomDiamond':function(){
var _0x5afa05=this['_arrayRandomDiamond']['length']+0x1;
return Math['floor'](Math['random']()*_0x5afa05)+0x0;

},'draw':function(){
this['parent']();
for(var _0x594af8=ig['system']['context'],_0x459099=0x0;
_0x459099<this['_listLine']['length'];
_0x459099++)_0x594af8['beginPath'](),_0x594af8['moveTo'](this['_listLine'][_0x459099]['_firstPos']['x'],this['_listLine'][_0x459099]['_firstPos']['y']),_0x594af8['lineTo'](this['_listLine'][_0x459099]['_targetPos']['x'],this['_listLine'][_0x459099]['_targetPos']['y']),_0x594af8['lineWidth']=0xa,_0x594af8['strokeStyle']=this['_colorLine'],_0x594af8['stroke']();

},'updateList':function(){
for(var _0x3625c3=0x0;
_0x3625c3<this['_listLine']['length'];
_0x3625c3++)if(-0x384>this['_listLine'][_0x3625c3]['_targetPos']['x'])this['_listLine']['splice'](_0x3625c3,0x1);
else break;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.generals.handle-button')['requires']('impact.entity')['defines'](function(){
EntityHandleButton=ig['Entity']['extend']({
'_typeButton':null,'init':function(_0x3eb36f,_0x167712,_0x52df86){
this['parent'](_0x3eb36f,_0x167712,_0x52df86);

},'update':function(){
this['parent']();
'settings'==this['_typeButton']?(ig['game']['MenuController']['showSetting'](),ig['game']['MenuController']['disableUI'](),this['resetTypeButton']()):'play'==this['_typeButton']?ig['game']['MenuController']['_isCompletedHideUI']&&(ig['game']['MenuController']['killAll'](),this['resetTypeButton']()):'pause'==this['_typeButton']?(ig['game']['GameController']['showPaused'](),this['resetTypeButton']()):'continue'==this['_typeButton']?(ig['game']['PausedController']&&ig['game']['PausedController']['_isCompletedHideUI']&&ig['game']['PausedController']['killAll'](),ig['game']['GameController']&&ig['game']['GameController']['addTextStart'](),!ig['game']['PausedController']&&ig['input']['state']('click')&&(ig['game']['GameController']['resumeGame'](),this['resetTypeButton']())):'replay'==this['_typeButton']?ig['game']['PausedController']?ig['game']['PausedController']['_isCompletedHideUI']&&(ig['game']['director']['jumpTo'](LevelGame),this['resetTypeButton']()):ig['game']['GameoverController']&&ig['game']['GameoverController']['_isCompletedHideUI']&&(ig['game']['director']['jumpTo'](LevelGame),this['resetTypeButton']()):'home'==this['_typeButton']?ig['game']['SettingController']?ig['game']['SettingController']['_isCompletedHideUI']&&(ig['game']['director']['jumpTo'](LevelMenu),this['resetTypeButton']()):ig['game']['PausedController']?ig['game']['PausedController']['_isCompletedHideUI']&&(ig['game']['director']['jumpTo'](LevelMenu),this['resetTypeButton']()):ig['game']['GameoverController']&&ig['game']['GameoverController']['_isCompletedHideUI']&&(ig['game']['director']['jumpTo'](LevelMenu),this['resetTypeButton']()):'shops'==this['_typeButton']?ig['game']['MenuController']?ig['game']['MenuController']['_isCompletedHideUI']&&(ig['game']['director']['jumpTo'](LevelShops),this['resetTypeButton']()):ig['game']['GameoverController']&&ig['game']['GameoverController']['_isCompletedHideUI']&&(ig['game']['director']['jumpTo'](LevelShops),this['resetTypeButton']()):'return'==this['_typeButton']&&ig['game']['ShopsController']&&ig['game']['ShopsController']['_isCompletedHideUI']&&(ig['game']['MenuController']?ig['game']['director']['jumpTo'](LevelMenu):ig['game']['GameoverController']&&ig['game']['director']['jumpTo'](LevelResult),this['resetTypeButton']());

},'resetTypeButton':function(){
this['_typeButton']=null;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-img-origin')['requires']('game.entities.buttons.button','plugins.scale','game.entities.scenes.generals.handle-button')['defines'](function(){
EntityButtonImgOrigin=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-imgs/choose-ring.png',0x3c,0x3c),'size':{
'x':0x3c,'y':0x3c
},'_isPaused':!0x1,'_isTween':!0x1,'_isCheck':!0x1,'_tweenCompleted':!0x1,'_tweening':!0x1,'_isEnable':!0x0,'_type':null,'_handleBtn':null,'zIndex':0x98967f,'init':function(_0x4473a4,_0x43bd10,_0x492a98){
this['parent'](_0x4473a4,_0x43bd10,_0x492a98);
this['addAnim']('idle',0x1,[0x0]);
this['_handleBtn']=ig['game']['spawnEntity'](EntityHandleButton,0x0,0x0,{

});

},'update':function(){
this['parent']();
this['handleUpdate']();

},'handleUpdate':function(){
this['_tweenCompleted']&&ig['game']['Controller']&&(ig['game']['Controller']['_typeButton']=this['_type'],this['_handleBtn']['_typeButton']=this['_type'],'settings'!=this['_type']&&ig['game']['Controller']['hideAnimationUI_2'](),this['_tweenCompleted']=!0x1);

},'check':function(){

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['volume'](0x1);
!this['_isPaused']&&this['_isEnable']&&!this['_tweening']&&(this['_isEnable']=!this['_isEnable'],ig['soundHandler']['sfxPlayer']['play']('clickButton'),this['setPosTween'](this,this['anchoredPositionX'],this['anchoredPositionY']+0xa,0.1,0x0,this['returnPos']),this['_tweening']=!0x0);

},'clicking':function(){

},'released':function(){

},'draw':function(){
this['parent']();

},'setScaleTween':function(_0x2a447c,_0x104a36,_0xed61bd,_0x4ae870){
_0x2a447c['tween']({
'scale':{
'x':_0x104a36,'y':_0x104a36
}
},_0xed61bd,{
'onUpdate':function(){
_0x2a447c['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x2a447c),'onComplete':function(){

}['bind'](_0x2a447c),'delay':_0x4ae870,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'setPosTween':function(_0x5abb64,_0x408f04,_0x26005a,_0x2acbd9,_0x49aa5f,_0x43025e){
_0x5abb64['tween']({
'anchoredPositionY':_0x26005a
},_0x2acbd9,{
'onComplete':function(){
_0x43025e(_0x5abb64);

}['bind'](_0x5abb64),'delay':_0x49aa5f,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'returnPos':function(_0x5b30bc){
_0x5b30bc['tween']({
'anchoredPositionY':_0x5b30bc['anchoredPositionY']-0xa
},0.3,{
'onComplete':function(){
this['_tweenCompleted']=!0x0;
this['_tweening']=!0x1;

}['bind'](_0x5b30bc),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.gameplay.button-pause')['requires']('impact.entity','game.entities.buttons.button-img-origin')['defines'](function(){
EntityButtonPause=EntityButtonImgOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-imgs/pause.png',0x32,0x32),'size':{
'x':0x32,'y':0x32
},'init':function(_0x29fb48,_0x21ad03,_0xdb3d34){
this['parent'](_0x29fb48,_0x21ad03,_0xdb3d34);
this['addAnim']('idle',0x1,[0x0]);
this['_type']='pause';

},'update':function(){
this['parent']();

},'handleUpdate':function(){
this['_tweenCompleted']&&(this['_isEnable']=!0x0,ig['game']['Controller']&&(this['_handleBtn']['_typeButton']=this['_type'],this['_tweenCompleted']=!0x1));

},'clicked':function(){
this['parent']();
ig['game']['GameController']['pauseGame']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.generals.shadow-screen')['requires']('impact.entity')['defines'](function(){
EntityShadowScreen=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/sprites/panels/shadow.png'),'size':{
'x':0x3c0,'y':0x21c
},'zIndex':0x270e,'init':function(_0x368f68,_0x437fae,_0x241dd5){
this['parent'](_0x368f68,_0x437fae,_0x241dd5);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x2dac2a=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
ig['responsive']['drawScaledImage'](this['image'],_0x2dac2a['x'],_0x2dac2a['y'],0x2,0x2,0.5,0.5);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.generals.panel')['requires']('impact.entity')['defines'](function(){
EntityPanel=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/panels/popup-bg.png',0x23c,0x1e2),'size':{
'x':0x23c,'y':0x1e2
},'zIndex':0x2712,'init':function(_0x3e8bd5,_0x5a8360,_0x2f5657){
this['parent'](_0x3e8bd5,_0x5a8360,_0x2f5657);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.generals.ui-blackbar-title')['requires']('impact.entity')['defines'](function(){
EntityUiBlackbarTitle=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/panels/ui-blackbar-full.png',0x218,0x6e),'size':{
'x':0x218,'y':0x6e
},'zIndex':0x2712,'init':function(_0x54e6ad,_0x23b61b,_0x251654){
this['parent'](_0x54e6ad,_0x23b61b,_0x251654);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.generals.icon-music')['requires']('impact.entity')['defines'](function(){
EntityIconMusic=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/music.png',0x3f,0x3e),'size':{
'x':0x3f,'y':0x3e
},'zIndex':0x270f,'init':function(_0x1c7055,_0x244f7e,_0x4d6e2f){
this['parent'](_0x1c7055,_0x244f7e,_0x4d6e2f);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.generals.icon-sound')['requires']('impact.entity')['defines'](function(){
EntityIconSound=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/sound.png',0x4a,0x3e),'size':{
'x':0x4a,'y':0x3e
},'zIndex':0x2713,'init':function(_0x3abf28,_0x440f9b,_0x16ae79){
this['parent'](_0x3abf28,_0x440f9b,_0x16ae79);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.generals.button-onoff')['requires']('impact.entity','game.entities.buttons.button-img-origin')['defines'](function(){
EntityButtonOnOff=EntityButtonImgOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-imgs/btn-sfx.png',0x92,0x92),'size':{
'x':0x92,'y':0x92
},'currentState':'on','zIndex':0x98967f,'_type':null,'_doneStateOn':!0x1,'_doneStateOff':!0x1,'init':function(_0x34b9cb,_0x4bbc78,_0x2d4696){
this['parent'](_0x34b9cb,_0x4bbc78,_0x2d4696);
this['_type']=_0x2d4696['_type'];
this['addAnim']('off',0x1,[0x1]);
this['addAnim']('on',0x1,[0x0]);
this['_tweenCompleted']=null;
_0x34b9cb=ig['game']['load']('musicRingChallenge');
'sound'==this['_type']&&(_0x34b9cb=ig['game']['load']('soundRingChallenge'));
0x1==_0x34b9cb?(this['currentState']='on','on'==this['currentState']&&!this['_doneStateOn']&&(this['currentAnim']=this['anims']['on'],'music'==this['_type']?(ig['soundHandler']['unmuteBGM'](),ig['soundHandler']['bgmPlayer']['volume'](0x1),ig['game']['save']('musicRingChallenge',0x1)):(ig['soundHandler']['unmuteSFX'](),ig['soundHandler']['sfxPlayer']['volume'](0x1),ig['game']['save']('soundRingChallenge',0x1)),this['_doneStateOn']=!0x0,this['_doneStateOff']=!0x1)):(this['currentState']='off','off'==this['currentState']&&!this['_doneStateOff']&&(this['currentAnim']=this['anims']['off'],'music'==this['_type']?(ig['soundHandler']['muteBGM'](),ig['soundHandler']['bgmPlayer']['volume'](0x0),ig['game']['save']('musicRingChallenge',0x0)):(ig['soundHandler']['muteSFX'](),ig['soundHandler']['sfxPlayer']['volume'](0x0),ig['game']['save']('soundRingChallenge',0x0)),this['_doneStateOff']=!0x0,this['_doneStateOn']=!0x1));

},'update':function(){
this['parent']();

},'handleUpdate':function(){
this['_tweenCompleted']&&(this['_isEnable']=!0x0,this['currentState']='on'==this['currentState']?'off':'on',this['_tweenCompleted']=!0x1);
'on'==this['currentState']?this['_doneStateOn']||(this['currentAnim']=this['anims']['on'],'music'==this['_type']?(ig['soundHandler']['unmuteBGM'](),ig['soundHandler']['bgmPlayer']['volume'](0x1),ig['game']['save']('musicRingChallenge',0x1)):(ig['soundHandler']['unmuteSFX'](),ig['soundHandler']['sfxPlayer']['volume'](0x1),ig['game']['save']('soundRingChallenge',0x1)),this['_doneStateOn']=!0x0,this['_doneStateOff']=!0x1):this['_doneStateOff']||(this['currentAnim']=this['anims']['off'],'music'==this['_type']?(ig['soundHandler']['muteBGM'](),ig['soundHandler']['bgmPlayer']['volume'](0x0),ig['game']['save']('musicRingChallenge',0x0)):(ig['soundHandler']['muteSFX'](),ig['soundHandler']['sfxPlayer']['volume'](0x0),ig['game']['save']('soundRingChallenge',0x0)),this['_doneStateOff']=!0x0,this['_doneStateOn']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.generals.button-home')['requires']('impact.entity','game.entities.buttons.button-img-origin')['defines'](function(){
EntityButtonHome=EntityButtonImgOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-imgs/home-button.png',0x7c,0x7c),'size':{
'x':0x7c,'y':0x7c
},'zIndex':0x98967f,'init':function(_0xaf443e,_0x5bb764,_0x1efa7d){
this['parent'](_0xaf443e,_0x5bb764,_0x1efa7d);
this['addAnim']('idle',0x1,[0x0]);
this['_type']='home';

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent']();
ig['game']['GameoverController']?ig['game']['GameoverController']['disableUI']():ig['game']['PausedController']&&ig['game']['PausedController']['disableUI']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.pause.button-continue')['requires']('impact.entity','game.entities.buttons.button-img-origin')['defines'](function(){
EntityButtonContinue=EntityButtonImgOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-imgs/play-button.png',0xb0,0xb0),'size':{
'x':0xb0,'y':0xb0
},'init':function(_0x3bf275,_0x5492f1,_0x325704){
this['parent'](_0x3bf275,_0x5492f1,_0x325704);
this['addAnim']('idle',0x1,[0x0]);
this['_type']='continue';

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent']();
ig['game']['PausedController']&&ig['game']['PausedController']['disableUI']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.generals.button-replay')['requires']('impact.entity','game.entities.buttons.button-img-origin')['defines'](function(){
EntityButtonReplay=EntityButtonImgOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-imgs/replay-button.png',0xb0,0xb0),'size':{
'x':0xb0,'y':0xb0
},'init':function(_0x1deb0b,_0x1d0265,_0x518d37){
this['parent'](_0x1deb0b,_0x1d0265,_0x518d37);
this['addAnim']('idle',0x1,[0x0]);
this['_type']='replay';

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent']();
ig['game']['GameoverController']?ig['game']['GameoverController']['disableUI']():ig['game']['PausedController']&&ig['game']['PausedController']['disableUI']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.move.move-to-responsive')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'_targetPos':{
'x':0x0,'y':0x0
},'_timeMove':0x1,'_deltaX':0x0,'_deltaY':0x0,'_isMoveToResponsive':!0x1,'_isCompletedResponsive':!0x1,'init':function(_0x314258,_0x5dbf46,_0x3d37b7){
this['parent'](_0x314258,_0x5dbf46,_0x3d37b7);

},'update':function(){
this['parent']();
this['_isMoveToResponsive']&&(this['anchoredPositionX']-=this['_deltaX'],this['anchoredPositionY']-=this['_deltaY'],Math['abs'](this['anchoredPositionX']-this['_targetPos']['x'])<=Math['abs'](this['_deltaX'])&&Math['abs'](this['anchoredPositionY']-this['_targetPos']['y'])<=Math['abs'](this['_deltaY'])&&(this['anchoredPositionX']=this['_targetPos']['x'],this['anchoredPositionY']=this['_targetPos']['y'],this['_isCompletedResponsive']=!0x0));
this['_isCompletedResponsive']&&(this['_isMoveToResponsive']=!0x1);

},'moveToResponsive':function(_0x751435,_0x1a9c24,_0x1ff8dd){
this['_isMoveToResponsive']=!0x0;
this['_isCompletedResponsive']=!0x1;
this['_targetPos']['x']=_0x751435;
this['_targetPos']['y']=_0x1a9c24;
var _0x5b1358=ig['system']['tick'];
0x0>=_0x5b1358&&(_0x5b1358=0.0167);
this['_deltaX']=(this['anchoredPositionX']-_0x751435)/(_0x1ff8dd/_0x5b1358);
this['_deltaY']=(this['anchoredPositionY']-_0x1a9c24)/(_0x1ff8dd/_0x5b1358);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.generals.controller')['requires']('impact.entity','plugins.move.move-to-responsive')['defines'](function(){
EntityController=ig['Entity']['extend']({
'_isCompletedShowUI':null,'_isCompletedHideUI':null,'_typeButton':null,'_listUI':[],'_isHide':!0x1,'_isShow':!0x1,'init':function(_0x5ebe4b,_0x622df4,_0x365d24){
this['parent'](_0x5ebe4b,_0x622df4,_0x365d24);
ig['game']['Controller']=this;

},'draw':function(){
this['parent']();
var _0x165162=ig['system']['context'];
0.1!=_0x165162['globalAlpha']&&this['_isHide']?_0x165162['globalAlpha']=0.1<_0x165162['globalAlpha']?_0x165162['globalAlpha']-ig['system']['tick']:0.1:0x1!=_0x165162['globalAlpha']&&this['_isShow']&&(_0x165162['globalAlpha']=0x1>_0x165162['globalAlpha']?_0x165162['globalAlpha']+ig['system']['tick']:0x1);

},'update':function(){
this['parent']();
0x1<ig['game']['getEntitiesByType'](EntityPointer)['length']&&ig['game']['getEntitiesByType'](EntityPointer)[0x1]['kill']();

},'killAll':function(){
for(;
0x0<this['_listUI']['length'];
)this['_listUI']['pop']()['kill']();

},'pauseGame':function(){

},'resumeGame':function(){

},'showAnimationUI':function(){

},'hideAnimationUI':function(_0x1877f1){
('play'==this['_typeButton']||'settings'==this['_typeButton']||'shops'==this['_typeButton'])&&ig['game']['MenuController']['hideAnimationUI'](_0x1877f1);

},'showAnimationUI_2':function(){

},'hideAnimationUI_2':function(){
('play'==this['_typeButton']||'settings'==this['_typeButton']||'shops'==this['_typeButton'])&&ig['game']['MenuController']['hideAnimationUI_2']();

},'showSetting':function(){

},'showPaused':function(){

},'setFadeTween':function(_0x5d71c3,_0xf5b332,_0x51f72e,_0x474b71,_0x16cf8a){
_0x5d71c3['tween']({
'currentAnim':{
'alpha':_0xf5b332
}
},_0x51f72e,{
'onUpdate':function(){

}['bind'](_0x5d71c3),'onComplete':function(){
_0x16cf8a(_0x5d71c3);

}['bind'](_0x5d71c3),'delay':_0x474b71
})['start']();

},'hideCompleted':function(){

},'showCompleted':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.pause.paused-controller')['requires']('impact.entity','game.entities.scenes.generals.shadow-screen','game.entities.scenes.generals.panel','game.entities.scenes.generals.ui-blackbar-title','game.entities.scenes.generals.icon-music','game.entities.scenes.generals.icon-sound','game.entities.scenes.generals.button-onoff','game.entities.scenes.generals.button-home','game.entities.scenes.pause.button-continue','game.entities.scenes.generals.button-replay','game.entities.scenes.generals.controller','plugins.move.move-to-responsive')['defines'](function(){
EntityPausedController=EntityController['extend']({
'_isPaused':!0x1,'zIndex':0x1,'init':function(_0x18bb60,_0x102809,_0x2178cb){
this['parent'](_0x18bb60,_0x102809,_0x2178cb);
ig['game']['PausedController']=this;
ig['game']['currentState']='pause';
this['panel']=ig['game']['spawnEntity'](EntityPanel,0x0,0x0,{

});
this['uiBlackBarTitle']=ig['game']['spawnEntity'](EntityUiBlackbarTitle,0x0,0x0,{

});
this['pauseLabel']=ig['game']['spawnEntity'](EntityText,0x0,0x14,{
'fontStyle':'comfortaa','fontSize':0x32,'fontColor':'#ffffff','text':_STRINGS['Game']['Paused'],'zIndex':0x2713
});
this['btnOnOffSound']=ig['game']['spawnEntity'](EntityButtonOnOff,0x0,0x0,{
'_type':'sound'
});
this['btnHome']=ig['game']['spawnEntity'](EntityButtonHome,0x0,0x0,{

});
this['btnContinue']=ig['game']['spawnEntity'](EntityButtonContinue,0x0,0x0,{

});
this['btnReplay']=ig['game']['spawnEntity'](EntityButtonReplay,0x0,0x0,{

});
this['btnHome']['setScale'](0.7,0.7);
this['btnContinue']['setScale'](0.5,0.5);
this['btnReplay']['setScale'](0.5,0.5);
this['panel']['setScale'](0.8,0.8);
this['uiBlackBarTitle']['setScale'](0.65,0.8);
this['_listUI']['push'](this['shadowScreen']);
this['_listUI']['push'](this['panel']);
this['_listUI']['push'](this['uiBlackBarTitle']);
this['_listUI']['push'](this['pauseLabel']);
this['_listUI']['push'](this['btnOnOffSound']);
this['_listUI']['push'](this['btnHome']);
this['_listUI']['push'](this['btnContinue']);
this['_listUI']['push'](this['btnReplay']);
this['showAnimationUI_2']();
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();
0x1<ig['game']['getEntitiesByType'](EntityPointer)['length']&&ig['game']['getEntitiesByType'](EntityPointer)[0x1]['kill']();

},'draw':function(){
this['parent']();
var _0x32778a=ig['system']['context'];
_0x32778a['fillStyle']='rgba(0,\x200,\x200,\x200.5)';
_0x32778a['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'showAnimationUI':function(_0x6e726d){
this['_isCompletedShowUI']=!0x1;
this['_isCompletedHideUI']=null;
switch(_0x6e726d){
case 0x1:this['panel']['setAnchoredPosition'](-this['panel']['size']['x']/0x2,-this['panel']['size']['y']/0x2+-0x1f4,'center-middle');
this['pauseLabel']['setAnchoredPosition'](-this['pauseLabel']['size']['x']/0x2+0xf,-0x2a8,'center-middle');
this['iconMusic']['setAnchoredPosition'](-0xb4,-0x23a,'center-middle');
this['iconSound']['setAnchoredPosition'](-0xb4,-0x1e0,'center-middle');
this['btnOnOffMusic']['setAnchoredPosition'](-0x32,-0x23a,'center-middle');
this['btnOnOffSound']['setAnchoredPosition'](-0x32,-0x1e0,'center-middle');
this['btnHome']['setAnchoredPosition'](-this['btnHome']['size']['x']/0x2-0x82+-0x320,0x96,'center-middle');
this['btnContinue']['setAnchoredPosition'](-this['btnContinue']['size']['x']/0x2,0x28a,'center-middle');
this['btnReplay']['setAnchoredPosition'](-this['btnReplay']['size']['x']/0x2+0x82- -0x320,0x96,'center-middle');
this['panel']['moveToResponsive'](this['panel']['anchoredPositionX'],-this['panel']['size']['y']/0x2,0.4);
this['pauseLabel']['moveToResponsive'](this['pauseLabel']['anchoredPositionX'],-0xb4,0.4);
this['iconMusic']['moveToResponsive'](this['iconMusic']['anchoredPositionX'],-0x46,0.4);
this['iconSound']['moveToResponsive'](this['iconSound']['anchoredPositionX'],0x14,0.4);
this['btnOnOffMusic']['moveToResponsive'](this['btnOnOffMusic']['anchoredPositionX'],-0x46,0.4);
this['btnOnOffSound']['moveToResponsive'](this['btnOnOffSound']['anchoredPositionX'],0x14,0.4);
this['btnHome']['moveToResponsive'](-this['btnHome']['size']['x']/0x2-0x82,this['btnHome']['anchoredPositionY'],0.4);
this['btnContinue']['moveToResponsive'](this['btnContinue']['anchoredPositionX'],0x96,0.4);
this['btnReplay']['moveToResponsive'](-this['btnReplay']['size']['x']/0x2+0x82,this['btnReplay']['anchoredPositionY'],0.4);
break;
case 0x2:this['panel']['setAnchoredPosition'](-this['panel']['size']['x']/0x2,-this['panel']['size']['y']/0x2+-0x1f4,'center-middle'),this['pauseLabel']['setAnchoredPosition'](-this['pauseLabel']['size']['x']/0x2+0xf,-0x28a,'center-middle'),this['iconSound']['setAnchoredPosition'](-0x3d4,-0x28,'center-middle'),this['btnOnOffSound']['setAnchoredPosition'](0x2ee,-0x28,'center-middle'),this['btnHome']['setAnchoredPosition'](-this['btnHome']['size']['x']/0x2-0x82,0x244,'center-middle'),this['btnContinue']['setAnchoredPosition'](-this['btnContinue']['size']['x']/0x2,0x244,'center-middle'),this['btnReplay']['setAnchoredPosition'](-this['btnReplay']['size']['x']/0x2+0x82,0x244,'center-middle'),this['panel']['moveToResponsive'](this['panel']['anchoredPositionX'],-this['panel']['size']['y']/0x2,0.4-0.3),this['pauseLabel']['moveToResponsive'](this['pauseLabel']['anchoredPositionX'],-0x96,0.4),this['iconSound']['moveToResponsive'](-0xb4,this['iconSound']['anchoredPositionY'],0.4),this['btnOnOffSound']['moveToResponsive'](-0x32,this['btnOnOffSound']['anchoredPositionY'],0.4),this['btnHome']['moveToResponsive'](this['btnHome']['anchoredPositionX'],0x50,0.4),this['btnContinue']['moveToResponsive'](this['btnContinue']['anchoredPositionX'],0x50,0.4),this['btnReplay']['moveToResponsive'](this['btnReplay']['anchoredPositionX'],0x50,0.4);

}
},'hideAnimationUI':function(_0x2c33bf){
this['_isCompletedShowUI']=null;
this['_isCompletedHideUI']=!0x1;
switch(_0x2c33bf){
case 0x1:this['panel']['moveToResponsive'](this['panel']['anchoredPositionX'],-this['panel']['size']['y']/0x2+-0x1f4,0.4);
this['pauseLabel']['moveToResponsive'](this['pauseLabel']['anchoredPositionX'],-0x2a8,0.4);
this['iconMusic']['moveToResponsive'](this['iconMusic']['anchoredPositionX'],-0x23a,0.4);
this['iconSound']['moveToResponsive'](this['iconSound']['anchoredPositionX'],-0x1e0,0.4);
this['btnOnOffMusic']['moveToResponsive'](this['btnOnOffMusic']['anchoredPositionX'],-0x23a,0.4);
this['btnOnOffSound']['moveToResponsive'](this['btnOnOffSound']['anchoredPositionX'],-0x1e0,0.4);
this['btnHome']['moveToResponsive'](-this['btnHome']['size']['x']/0x2-0x82+-0x2bc,this['btnHome']['anchoredPositionY'],0.4);
this['btnContinue']['moveToResponsive'](this['btnContinue']['anchoredPositionX'],0x28a,0.4);
this['btnReplay']['moveToResponsive'](-this['btnReplay']['size']['x']/0x2+0x82- -0x2bc,this['btnReplay']['anchoredPositionY'],0.4);
break;
case 0x2:this['panel']['moveToResponsive'](this['panel']['anchoredPositionX'],-this['panel']['size']['y']/0x2+-0x1f4,0.2),this['pauseLabel']['moveToResponsive'](this['pauseLabel']['anchoredPositionX'],-0x28a,0.4),this['iconSound']['moveToResponsive'](-0x370,this['iconSound']['anchoredPositionY'],0.4),this['btnOnOffSound']['moveToResponsive'](0x28a,this['btnOnOffSound']['anchoredPositionY'],0.4),this['btnHome']['moveToResponsive'](this['btnHome']['anchoredPositionX'],0x244,0.4),this['btnContinue']['moveToResponsive'](this['btnContinue']['anchoredPositionX'],0x244,0.4),this['btnReplay']['moveToResponsive'](this['btnReplay']['anchoredPositionX'],0x244,0.4);

}
},'showAnimationUI_2':function(){
this['_isHide']=!0x1;
this['_isShow']=!0x0;
this['_isCompletedShowUI']=!0x1;
this['_isCompletedHideUI']=null;
this['panel']['setAnchoredPosition'](-this['panel']['size']['x']/0x2,-this['panel']['size']['y']/0x2,'center-middle');
this['uiBlackBarTitle']['setAnchoredPosition'](-this['uiBlackBarTitle']['size']['x']/0x2,this['panel']['anchoredPositionY']-this['uiBlackBarTitle']['size']['y']/0x2,'center-middle');
this['pauseLabel']['setAnchoredPosition'](-this['pauseLabel']['size']['x']/0x2+0xf,this['uiBlackBarTitle']['anchoredPositionY']+0x1e,'center-middle');
this['btnOnOffSound']['setAnchoredPosition'](-this['btnOnOffSound']['size']['x']/0x2,-this['btnOnOffSound']['size']['y']/0x2-0x14,'center-middle');
this['btnHome']['setAnchoredPosition'](-this['btnHome']['size']['x']/0x2-0x96,0x32,'center-middle');
this['btnContinue']['setAnchoredPosition'](-this['btnContinue']['size']['x']/0x2,0x5a,'center-middle');
this['btnReplay']['setAnchoredPosition'](-this['btnReplay']['size']['x']/0x2+0x96,0x32,'center-middle');
this['panel']['currentAnim']['alpha']=0x0;
this['uiBlackBarTitle']['currentAnim']['alpha']=0x0;
this['btnOnOffSound']['currentAnim']['alpha']=0x0;
this['btnHome']['currentAnim']['alpha']=0x0;
this['btnContinue']['currentAnim']['alpha']=0x0;
this['btnReplay']['currentAnim']['alpha']=0x0;
this['setFadeTween'](this['panel'],0x1,0.1,0x0,this['showCompleted']);
this['setFadeTween'](this['uiBlackBarTitle'],0x1,0.6,0x0,this['showCompleted']);
this['setFadeTween'](this['btnOnOffSound'],0x1,0x1,0x0,this['showCompleted']);
this['setFadeTween'](this['btnHome'],0x1,0x1,0x0,this['showCompleted']);
this['setFadeTween'](this['btnContinue'],0x1,0x1,0x0,this['showCompleted']);
this['setFadeTween'](this['btnReplay'],0x1,0x1,0x0,this['showCompleted']);

},'hideAnimationUI_2':function(){
this['_isHide']=!0x0;
this['_isShow']=!0x1;
this['_isCompletedShowUI']=null;
this['_isCompletedHideUI']=!0x1;
this['pauseLabel']['targetAlpha']=0x0;
this['setFadeTween'](this['panel'],0x0,0x1,0x0,this['hideCompleted']);
this['setFadeTween'](this['uiBlackBarTitle'],0x0,0.3,0x0,this['hideCompleted']);
this['setFadeTween'](this['btnOnOffSound'],0x0,0.3,0x0,this['hideCompleted']);
this['setFadeTween'](this['btnHome'],0x0,0.3,0x0,this['hideCompleted']);
this['setFadeTween'](this['btnContinue'],0x0,0.3,0x0,this['hideCompleted']);
this['setFadeTween'](this['btnReplay'],0x0,0.3,0x0,this['hideCompleted']);

},'hideCompleted':function(_0x235087){
_0x235087['kill']();
ig['game']['PausedController']['_isCompletedShowUI']=null;
ig['game']['PausedController']['_isCompletedHideUI']=!0x0;

},'showCompleted':function(){
ig['game']['PausedController']['_isCompletedShowUI']=!0x0;
ig['game']['PausedController']['_isCompletedHideUI']=null;

},'killAll':function(){
this['panel']['kill']();
this['pauseLabel']['kill']();
this['btnOnOffSound']['kill']();
this['btnHome']['kill']();
this['btnContinue']['kill']();
this['btnReplay']['kill']();
this['kill']();
ig['game']['PausedController']=null;

},'disableUI':function(){
this['btnHome']['_isPaused']=!0x0;
this['btnContinue']['_isPaused']=!0x0;
this['btnReplay']['_isPaused']=!0x0;
this['btnOnOffSound']['_isPaused']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.over.score-container')['requires']('impact.entity')['defines'](function(){
EntityScoreContainer=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/panels/score-container.png',0x218,0xcc),'size':{
'x':0x218,'y':0xcc
},'zIndex':0x2712,'init':function(_0x3debab,_0x32d570,_0x311feb){
this['parent'](_0x3debab,_0x32d570,_0x311feb);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.menu.button-choose-ring')['requires']('game.entities.buttons.button-img-origin')['defines'](function(){
EntityButtonChooseRing=EntityButtonImgOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-imgs/choose-ring.png',0x7c,0x7c),'size':{
'x':0x7c,'y':0x7c
},'_isPaused':!0x1,'init':function(_0x2d65a3,_0x452772,_0x4c3150){
this['parent'](_0x2d65a3,_0x452772,_0x4c3150);
this['addAnim']('idle',0x1,[0x0]);
this['_type']='shops';

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent']();
ig['game']['MenuController']?ig['game']['MenuController']['disableUI']():ig['game']['GameoverController']&&ig['game']['GameoverController']['disableUI']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.over.gameover-controller')['requires']('impact.entity','game.entities.scenes.generals.ui-blackbar-title','game.entities.scenes.over.score-container','game.entities.scenes.generals.diamond','game.entities.scenes.generals.button-replay','game.entities.scenes.generals.button-home','game.entities.scenes.menu.button-choose-ring','game.entities.scenes.generals.controller','plugins.move.move-to-responsive')['defines'](function(){
EntityGameoverController=EntityController['extend']({
'_isPaused':!0x1,'_bgColor':'','init':function(_0x10971e,_0x3844a6,_0xc50e2b){
this['parent'](_0x10971e,_0x3844a6,_0xc50e2b);
ig['game']['GameoverController']=this;
ig['game']['MenuController']=null;
this['_bgColor']='#d38894';
this['uiBlackBarTitle']=ig['game']['spawnEntity'](EntityUiBlackbarTitle,0x0,0x0,{

});
this['diamond']=ig['game']['spawnEntity'](EntityDiamond,0x14,-0x46,{

});
this['totalDiamonds']=ig['game']['spawnEntity'](EntityText,0x50,-0x46,{
'fontStyle':'montserratBold','fontSize':0x32,'fontColor':'#000000','text':ig['game']['getTotalDiamonds']()
});
this['gameoverLabel']=ig['game']['spawnEntity'](EntityText,ig['system']['width']/0x2,ig['system']['height']/0x2-0x118,{
'fontStyle':'comfortaa','fontSize':0x46,'fontColor':'#ffffff','text':_STRINGS['Game']['GameOver'],'zIndex':this['uiBlackBarTitle']['zIndex']+0x1
});
this['scoreContainer']=ig['game']['spawnEntity'](EntityScoreContainer,ig['system']['width']/0x2,0x32,{

});
this['score']=ig['game']['spawnEntity'](EntityText,ig['system']['width']/0x2,0x32,{
'fontStyle':'comfortaa','fontSize':0x46,'fontColor':'#000000','text':_STRINGS['Game']['Score'],'zIndex':this['scoreContainer']['zIndex']+0x1
});
this['best']=ig['game']['spawnEntity'](EntityText,ig['system']['width']/0x2,0x32,{
'fontStyle':'comfortaa','fontSize':0x28,'fontColor':'#000000','text':_STRINGS['Game']['Best']
});
this['scoreNumber']=ig['game']['spawnEntity'](EntityText,ig['system']['width']/0x2,0x32,{
'fontStyle':'montserratBold','fontSize':0x64,'fontColor':'#000000','text':ig['game']['GameController']['_currentScore'],'zIndex':this['scoreContainer']['zIndex']+0x1
});
this['bestScoreNumber']=ig['game']['spawnEntity'](EntityText,ig['system']['width']/0x2,0x32,{
'fontStyle':'montserratBold','fontSize':0x28,'fontColor':'#000000','text':ig['game']['getBestScore']()
});
this['btnHome']=ig['game']['spawnEntity'](EntityButtonHome,0x0,0x0,{

});
this['chooseRing']=ig['game']['spawnEntity'](EntityButtonChooseRing,0x0,0x0,{

});
this['btnReplay']=ig['game']['spawnEntity'](EntityButtonReplay,0x0,0x0,{

});
this['showAnimationUI_2']();

},'update':function(){
this['parent']();
0x1<ig['game']['getEntitiesByType'](EntityPointer)['length']&&ig['game']['getEntitiesByType'](EntityPointer)[0x1]['kill']();

},'draw':function(){
this['parent']();
var _0x193c37=ig['system']['context'];
_0x193c37['fillStyle']=this['_bgColor'];
_0x193c37['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'showAnimationUI':function(_0x19d1f4){
var _0x66ddf1=0.5;
this['_isCompletedShowUI']=!0x1;
this['_isCompletedHideUI']=null;
switch(_0x19d1f4){
case 0x1:this['gameoverLabel']['setAnchoredPosition'](-this['gameoverLabel']['size']['x']/0x2+0xf,-0x30c,'center-middle');
this['score']['setAnchoredPosition'](-this['score']['size']['x']/0x2+-0x1e5,-0xa0,'center-middle');
this['scoreNumber']['setAnchoredPosition'](-this['scoreNumber']['size']['x']/0x2+-0x1e5,-0x64,'center-middle');
this['best']['setAnchoredPosition'](-this['best']['size']['x']/0x2+-0x1e5,-0x14,'center-middle');
this['bestScoreNumber']['setAnchoredPosition'](-this['bestScoreNumber']['size']['x']/0x2+-0x1e5,0x14,'center-middle');
this['btnHome']['setAnchoredPosition'](-this['btnHome']['size']['x']/0x2-0xc8,0x29e,'center-middle');
this['btnReplay']['setAnchoredPosition'](-this['btnReplay']['size']['x']/0x2,0x276,'center-middle');
this['chooseRing']['setAnchoredPosition'](-this['chooseRing']['size']['x']/0x2+0xc8,0x29e,'center-middle');
this['gameoverLabel']['moveToResponsive'](this['gameoverLabel']['anchoredPositionX'],-0x118,_0x66ddf1);
this['score']['moveToResponsive'](-this['score']['size']['x']/0x2+0xf,this['score']['anchoredPositionY'],_0x66ddf1-0.4);
this['scoreNumber']['moveToResponsive'](-this['scoreNumber']['size']['x']/0x2+0xf,this['scoreNumber']['anchoredPositionY'],_0x66ddf1-0.3);
this['best']['moveToResponsive'](-this['best']['size']['x']/0x2+0xf,this['best']['anchoredPositionY'],_0x66ddf1-0.2);
this['bestScoreNumber']['moveToResponsive'](-this['bestScoreNumber']['size']['x']/0x2+0xf,this['bestScoreNumber']['anchoredPositionY'],_0x66ddf1-0.1);
this['btnHome']['moveToResponsive'](this['btnHome']['anchoredPositionX'],0xaa,_0x66ddf1);
this['btnReplay']['moveToResponsive'](this['btnReplay']['anchoredPositionX'],0x82,_0x66ddf1);
this['chooseRing']['moveToResponsive'](this['chooseRing']['anchoredPositionX'],0xaa,_0x66ddf1);
break;
case 0x2:_0x66ddf1=0.6,this['gameoverLabel']['setAnchoredPosition'](-this['gameoverLabel']['size']['x']/0x2+0xf,-0x30c,'center-middle'),this['score']['setAnchoredPosition'](-this['score']['size']['x']/0x2+0xf,-0x294,'center-middle'),this['scoreNumber']['setAnchoredPosition'](-this['scoreNumber']['size']['x']/0x2+0xf,-0x258,'center-middle'),this['best']['setAnchoredPosition'](-this['best']['size']['x']/0x2+0xf,-0x208,'center-middle'),this['bestScoreNumber']['setAnchoredPosition'](-this['bestScoreNumber']['size']['x']/0x2+0xf,-0x1e0,'center-middle'),this['btnHome']['setAnchoredPosition'](-this['btnHome']['size']['x']/0x2-0xc8,0x29e,'center-middle'),this['btnReplay']['setAnchoredPosition'](-this['btnReplay']['size']['x']/0x2,0x276,'center-middle'),this['chooseRing']['setAnchoredPosition'](-this['chooseRing']['size']['x']/0x2+0xc8,0x29e,'center-middle'),this['gameoverLabel']['moveToResponsive'](this['gameoverLabel']['anchoredPositionX'],-0x118,_0x66ddf1-0.4),this['score']['moveToResponsive'](this['score']['anchoredPositionX'],-0xa0,_0x66ddf1-0.3),this['scoreNumber']['moveToResponsive'](this['scoreNumber']['anchoredPositionX'],-0x64,_0x66ddf1-0.2),this['best']['moveToResponsive'](this['best']['anchoredPositionX'],-0x14,_0x66ddf1-0.1),this['bestScoreNumber']['moveToResponsive'](this['bestScoreNumber']['anchoredPositionX'],0x14,_0x66ddf1),this['btnHome']['moveToResponsive'](this['btnHome']['anchoredPositionX'],0xaa,_0x66ddf1-0.3),this['btnReplay']['moveToResponsive'](this['btnReplay']['anchoredPositionX'],0x82,_0x66ddf1-0.2),this['chooseRing']['moveToResponsive'](this['chooseRing']['anchoredPositionX'],0xaa,_0x66ddf1-0.1);

}
},'hideAnimationUI':function(_0xfc1a56){
var _0x388b46=0.5;
this['_isCompletedShowUI']=null;
this['_isCompletedHideUI']=!0x1;
switch(_0xfc1a56){
case 0x1:this['gameoverLabel']['moveToResponsive'](this['gameoverLabel']['anchoredPositionX'],-0x30c,_0x388b46);
this['score']['moveToResponsive'](-this['score']['size']['x']/0x2+-0x1e5,this['score']['anchoredPositionY'],_0x388b46-0.4);
this['scoreNumber']['moveToResponsive'](-this['scoreNumber']['size']['x']/0x2+-0x1e5,this['scoreNumber']['anchoredPositionY'],_0x388b46-0.3);
this['best']['moveToResponsive'](-this['best']['size']['x']/0x2+-0x1e5,this['best']['anchoredPositionY'],_0x388b46-0.2);
this['bestScoreNumber']['moveToResponsive'](-this['bestScoreNumber']['size']['x']/0x2+-0x1e5,this['bestScoreNumber']['anchoredPositionY'],_0x388b46-0.1);
this['btnHome']['moveToResponsive'](this['btnHome']['anchoredPositionX'],0x29e,_0x388b46);
this['btnReplay']['moveToResponsive'](this['btnReplay']['anchoredPositionX'],0x276,_0x388b46);
this['chooseRing']['moveToResponsive'](this['chooseRing']['anchoredPositionX'],0x29e,_0x388b46);
break;
case 0x2:_0x388b46=0.7,this['gameoverLabel']['moveToResponsive'](this['gameoverLabel']['anchoredPositionX'],-0x30c,_0x388b46-0x0),this['score']['moveToResponsive'](this['score']['anchoredPositionX'],-0x294,_0x388b46-0.2),this['scoreNumber']['moveToResponsive'](this['scoreNumber']['anchoredPositionX'],-0x258,_0x388b46-0.3),this['best']['moveToResponsive'](this['best']['anchoredPositionX'],-0x208,_0x388b46-0.5),this['bestScoreNumber']['moveToResponsive'](this['bestScoreNumber']['anchoredPositionX'],-0x1e0,_0x388b46-0.5),this['btnHome']['moveToResponsive'](this['btnHome']['anchoredPositionX'],0x29e,_0x388b46-0.3),this['btnReplay']['moveToResponsive'](this['btnReplay']['anchoredPositionX'],0x276,_0x388b46-0.2),this['chooseRing']['moveToResponsive'](this['chooseRing']['anchoredPositionX'],0x29e,_0x388b46-0.1);

}
},'showAnimationUI_2':function(){
this['_isHide']=!0x1;
this['_isShow']=!0x0;
this['_isCompletedShowUI']=!0x1;
this['_isCompletedHideUI']=null;
var _0x32ec85=0x0;
ig['ua']['mobile']&&(_0x32ec85=0xa,this['uiBlackBarTitle']['setScale'](0.9,0x1),this['scoreContainer']['setScale'](0.9,0x1));
this['diamond']['setAnchoredPosition'](0x14-_0x32ec85,-0x1e5,'top-left');
this['totalDiamonds']['setAnchoredPosition'](this['diamond']['anchoredPositionX']+this['diamond']['size']['x']+0x32,-0x1d1,'top-left');
this['uiBlackBarTitle']['setAnchoredPosition'](-this['uiBlackBarTitle']['size']['x']/0x2,-0x168,'center-middle');
this['gameoverLabel']['setAnchoredPosition'](-this['gameoverLabel']['size']['x']/0x2+0xf,this['uiBlackBarTitle']['anchoredPositionY']+0x2f,'center-middle');
this['scoreContainer']['setAnchoredPosition'](-this['scoreContainer']['size']['x']/0x2,-0xc8,'center-middle');
this['score']['setAnchoredPosition'](-this['score']['size']['x']/0x2+0xf,this['scoreContainer']['anchoredPositionY']+0x2d,'center-middle');
this['scoreNumber']['setAnchoredPosition'](-this['scoreNumber']['size']['x']/0x2+0xf,this['score']['anchoredPositionY']+0x64,'center-middle');
this['best']['setAnchoredPosition'](-this['best']['size']['x']/0x2+0xf,this['scoreContainer']['anchoredPositionY']+this['scoreContainer']['size']['y']+0x14,'center-middle');
this['bestScoreNumber']['setAnchoredPosition'](-this['bestScoreNumber']['size']['x']/0x2+0xf,this['best']['anchoredPositionY']+0x28,'center-middle');
this['btnHome']['setAnchoredPosition'](-this['btnHome']['size']['x']/0x2-0xc8,0xd2,'center-middle');
this['btnReplay']['setAnchoredPosition'](-this['btnReplay']['size']['x']/0x2,0x78,'center-middle');
this['chooseRing']['setAnchoredPosition'](-this['chooseRing']['size']['x']/0x2+0xc8,0xd2,'center-middle');
ig['ua']['mobile']&&(this['btnHome']['setAnchoredPosition'](-this['btnHome']['size']['x']/0x2-0xaa,0xd2,'center-middle'),this['chooseRing']['setAnchoredPosition'](-this['chooseRing']['size']['x']/0x2+0xaa,0xd2,'center-middle'));
this['btnHome']['currentAnim']['alpha']=0x0;
this['btnReplay']['currentAnim']['alpha']=0x0;
this['chooseRing']['currentAnim']['alpha']=0x0;
this['uiBlackBarTitle']['currentAnim']['alpha']=0x0;
this['scoreContainer']['currentAnim']['alpha']=0x0;
this['setFadeTween'](this['btnHome'],0x1,0.5,0x0,this['showCompleted']);
this['setFadeTween'](this['btnReplay'],0x1,0.5,0x0,this['showCompleted']);
this['setFadeTween'](this['chooseRing'],0x1,0.5,0x0,this['showCompleted']);
this['setFadeTween'](this['uiBlackBarTitle'],0x1,0.5,0x0,this['showCompleted']);
this['setFadeTween'](this['scoreContainer'],0x1,0.5,0x0,this['showCompleted']);
this['diamond']['moveToResponsive'](this['diamond']['anchoredPositionX'],0xf,0.5);
this['totalDiamonds']['moveToResponsive'](this['totalDiamonds']['anchoredPositionX'],0x23,0.5);

},'hideAnimationUI_2':function(){
this['_isHide']=!0x0;
this['_isShow']=!0x1;
this['_isCompletedShowUI']=null;
this['_isCompletedHideUI']=!0x1;
this['setFadeTween'](this['btnHome'],0x0,0.5,0x0,this['hideCompleted']);
this['setFadeTween'](this['btnReplay'],0x0,0.5,0x0,this['hideCompleted']);
this['setFadeTween'](this['chooseRing'],0x0,0.5,0x0,this['hideCompleted']);
this['diamond']['moveToResponsive'](this['diamond']['anchoredPositionX'],-0x2bc,0.5);
this['totalDiamonds']['moveToResponsive'](this['totalDiamonds']['anchoredPositionX'],-0x2bc,0.5);

},'hideCompleted':function(_0x3b9eff){
_0x3b9eff['kill']();
ig['game']['GameoverController']['_isCompletedShowUI']=null;
ig['game']['GameoverController']['_isCompletedHideUI']=!0x0;

},'showCompleted':function(){
ig['game']['GameoverController']['_isCompletedShowUI']=!0x0;
ig['game']['GameoverController']['_isCompletedHideUI']=null;

},'disableUI':function(){
this['btnHome']['_isPaused']=!0x0;
this['btnReplay']['_isPaused']=!0x0;
this['chooseRing']['_isPaused']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.text')['requires']('impact.entity')['defines'](function(){
EntityText=ig['Entity']['extend']({
'text':'','size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(255,\x20255,\x20255,\x200.5)','zIndex':0x2710,'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x1aad96,_0x155f12,_0x2e321c){
this['parent'](_0x1aad96,_0x155f12,_0x2e321c);
'undefined'==typeof wm&&_0x2e321c&&(this['name']=_0x2e321c['name'],this['useLanguageFile']=_0x2e321c['useLanguageFile'],this['languageFileSectionName']=_0x2e321c['languageFileSectionName'],this['text']=eval(this['useLanguageFile'])?ig['game']['language']['selected'][this['languageFileSectionName']][_0x2e321c['text']]:_0x2e321c['text'],this['fontSize']=_0x2e321c['fontSize'],this['fontSize']||(this['fontSize']='24'),this['fontStyle']=_0x2e321c['fontStyle'],this['fontStyle']||(this['fontStyle']='Arial'),this['fontWeight']=_0x2e321c['fontWeight'],this['fontWeight']||(this['fontWeight']='bold'),this['fontColor']=_0x2e321c['fontColor'],this['fontColor']||(this['fontColor']='#fff'),this['backgroundBorderColor']=_0x2e321c['backgroundBorderColor'],this['backgroundColor']=_0x2e321c['backgroundColor'],this['backgroundHeight']=_0x2e321c['backgroundHeight']);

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
ig['module']('plugins.move.move-to')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'_targetPos':{
'x':0x0,'y':0x0
},'_timeMove':0x1,'_deltaX':0x0,'_deltaY':0x0,'_isMoveTo':!0x1,'_isCompleted':!0x1,'init':function(_0x4481a6,_0xdd5ee3,_0x267ff9){
this['anchorType']='none';
this['parent'](_0x4481a6,_0xdd5ee3,_0x267ff9);

},'update':function(){
this['parent']();
this['_isMoveTo']&&(this['pos']['x']-=this['_deltaX'],this['pos']['y']-=this['_deltaY'],Math['abs'](this['pos']['x']-this['_targetPos']['x'])<=Math['abs'](this['_deltaX'])&&Math['abs'](this['pos']['y']-this['_targetPos']['y'])<=Math['abs'](this['_deltaY'])&&(this['pos']['x']=this['_targetPos']['x'],this['pos']['y']=this['_targetPos']['y'],this['_isCompleted']=!0x0));
this['_isCompleted']&&(this['_isMoveTo']=!0x1);

},'moveTo':function(_0x2e364d,_0x2063be,_0x51eb56){
this['_isMoveTo']=!0x0;
this['_isCompleted']=!0x1;
this['_targetPos']['x']=_0x2e364d;
this['_targetPos']['y']=_0x2063be;
var _0x4aa6ba=ig['system']['tick'];
0x0>=_0x4aa6ba&&(_0x4aa6ba=0.0167);
this['_deltaX']=(this['pos']['x']-_0x2e364d)/(_0x51eb56/_0x4aa6ba);
this['_deltaY']=(this['pos']['y']-_0x2063be)/(_0x51eb56/_0x4aa6ba);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.move.move-by')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'_targetPos':{
'x':0x0,'y':0x0
},'_timeMove':0x1,'_deltaX':0x0,'_deltaY':0x0,'_totalMoveX':0x0,'_totalMoveY':0x0,'_isMoveBy':!0x1,'_isCompleted':!0x1,'init':function(_0x586d14,_0xa8adc6,_0x33c332){
this['parent'](_0x586d14,_0xa8adc6,_0x33c332);

},'update':function(){
this['parent']();
this['_isMoveBy']&&(this['pos']['x']+=this['_deltaX'],this['pos']['y']+=this['_deltaY'],this['_totalMoveX']+=this['_deltaX'],this['_totalMoveY']+=this['_deltaY'],Math['abs'](this['_totalMoveX']-this['_targetPos']['x'])<=Math['abs'](this['_deltaX'])&&Math['abs'](this['_totalMoveY']-this['_targetPos']['y'])<=Math['abs'](this['_deltaY'])&&(this['_isCompleted']=!0x0));
this['_isCompleted']&&(this['_isMoveBy']=!0x1,this['_totalMoveY']=this['_totalMoveX']=0x0);

},'moveBy':function(_0x20b46c,_0x46fbfe,_0x64c401){
this['anchorType']='none';
this['_isMoveBy']=!0x0;
this['_isCompleted']=!0x1;
this['_targetPos']['x']=_0x20b46c;
this['_targetPos']['y']=_0x46fbfe;
var _0x14e0c3=ig['system']['tick'];
0x0>=_0x14e0c3&&(_0x14e0c3=0.0167);
this['_deltaX']=_0x20b46c/(_0x64c401/_0x14e0c3);
this['_deltaY']=_0x46fbfe/(_0x64c401/_0x14e0c3);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.gameplay.game-controller')['requires']('impact.entity','game.entities.scenes.gameplay.ring-a','game.entities.scenes.gameplay.ring-b','game.entities.scenes.gameplay.polylines','game.entities.scenes.gameplay.button-pause','game.entities.scenes.pause.paused-controller','game.entities.scenes.over.gameover-controller','game.entities.text','game.entities.scenes.generals.diamond','plugins.move.move-to','plugins.move.move-by','game.entities.scenes.generals.controller')['defines'](function(){
EntityGameController=EntityController['extend']({
'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'size':{
'x':0x3e8,'y':0x3e8
},'_firstClick':!0x1,'_isClick':!0x1,'_isRelease':!0x1,'_isClickPause':!0x1,'_showUI':!0x1,'_isPaused':!0x1,'_startedGame':!0x1,'_isCollision':!0x1,'_currentScore':0x0,'_currentDiamond':0x0,'_checkClickMouse':!0x1,'_checkAddScore':!0x0,'_allowRemoveText':!0x0,'_startChangeColor':!0x1,'_countTime':0x0,'_countNumberChange':0x0,'_toggleColor':!0x1,'_startToggle':!0x1,'_changeColorBackground':!0x1,'_count':0x0,'_timeChangeColorBackground':0xa,'_r':[0x0,0x0,0xff,0xff,0xff,0xff,0xff,0x0],'_g':[0xff,0x88,0x88,0xff,0x54,0xce,0x6f,0x0],'_b':[0x73,0xff,0x2b,0x2b,0x2b,0xc7,0xff,0xff],'_a':[0.5,0.5,0.5,0.8,0.8,0x1,0x1,0.5],'_color':'#c9c7b5\x20#edd080\x20#db8d58\x20#d38894\x20#b55250\x20#7fa6cc\x20#74b59b\x20#568d9e\x20#68688e\x20#505077'['split']('\x20'),'_alpha':'00\x201A\x2033\x204D\x2066\x2080\x2099\x20B3\x20CC\x20E6\x20FF'['split']('\x20'),'_indexAlpha':0xa,'_countTimeFading':0x0,'_curentColorBackground':0x0,'_fading':!0x0,'_checkClickPause':!0x0,'init':function(_0x35a259,_0x161fd7,_0x2592b5){
this['parent'](_0x35a259,_0x161fd7,_0x2592b5);
ig['game']['GameController']=this;
ig['game']['currentState']='play';
this['_startChangeColor']=this['_isCollision']=this['_startedGame']=!0x1;
i=this['_curentColorBackground'];
this['_indexAlpha']=0xa;
ig['game']['setCurrentColor'](this['_color'][i]);
this['diamond']=ig['game']['spawnEntity'](EntityDiamond,0x14,-0x46,{

});
this['totalDiamonds']=ig['game']['spawnEntity'](EntityText,0x50,-0x46,{
'fontStyle':'montserratBold','fontSize':0x32,'fontColor':'#000000','text':ig['game']['getTotalDiamonds']()
});
this['currentScore']=ig['game']['spawnEntity'](EntityText,ig['system']['width']/0x2,0x32,{
'fontStyle':'montserratBold','fontSize':0x82,'fontColor':'#000000','text':this['_currentScore']
});
this['btnPause']=ig['game']['spawnEntity'](EntityButtonPause,ig['system']['width']-0x47,0x1e,{

});
this['ringa']=ig['game']['spawnEntity'](EntityRingA,ig['system']['width']/0x2-0xad,ig['system']['height']/0x2-0xf7,{
'isResponsive':!0x0
});
this['ringb']=ig['game']['spawnEntity'](EntityRingB,ig['system']['width']/0x2-0xad,ig['system']['height']/0x2-0xf7,{
'isResponsive':!0x0
});
this['ringa']['setScale'](0.7,0.7);
this['ringb']['setScale'](0.7,0.7);
this['polylines']=ig['game']['spawnEntity'](EntityPolylines,0x0,0x0,{
'isResponsive':!0x0
});
this['polylines']['_isPaused']=!0x0;
this['ringa']['setAnchoredPosition'](-this['ringa']['size']['x']/0x2-0x14,-this['ringa']['size']['y']/0x2-0x23,'center-middle');
this['ringb']['setAnchoredPosition'](-this['ringb']['size']['x']/0x2-0x1-0x14,-this['ringb']['size']['y']/0x2-0x23,'center-middle');
this['hideUI']();

},'update':function(){
this['parent']();
ig['game']['MenuController']||(this['size']['x']=ig['system']['width'],this['size']['y']=ig['system']['height'],this['_changingOrientation']&&(this['ringa']['_isPaused']=!0x0,this['ringb']['_isPaused']=!0x0,this['polylines']['_isPaused']=!0x0),!this['_changingOrientation']&&this['_isCallResume']&&!ig['game']['PausedController']&&this['_startedGame']&&(this['_isCallResume']=!0x1,this['ringa']['_isPaused']=!0x1,this['ringb']['_isPaused']=!0x1,this['polylines']['_isPaused']=!0x1),this['_showUI']||(this['_showUI']=!this['_showUI'],this['showUI'](),this['tapToStart']=ig['game']['spawnEntity'](EntityText,ig['system']['width']/0x2,ig['system']['height']-0xbe,{
'fontStyle':'montserratBold','fontSize':0x46,'fontColor':'#000000','text':_STRINGS['Game']['TapToStart']
}),ig['ua']['mobile']&&(this['tapToStart']['fontSize']=0x32)),this['tapToStart']&&(this['tapToStart']['pos']['x']=ig['system']['width']/0x2),!this['_startedGame']&&this['_firstClick']&&(!this['isClickPause']()&&!this['_isPaused'])&&(this['_startedGame']=!0x0,this['polylines']['_isPaused']=!0x1),!this['_isPaused']&&this['_startedGame']&&this['_firstClick']&&(this['addScore'](),this['updateScore'](),this['updateDiamond'](),this['_changeColorBackground']?this['_count']=0x0:this['checkChangeColorBackground']()),this['_changingOrientation']||(this['checkCollision'](),this['_startChangeColor']&&this['changeColor']()),this['_isClick']&&(this['_isClick']=!0x1,this['handleClick']()),this['_isRelease']&&(this['_isRelease']=!0x1,this['handleRelease']()),this['_isClickPause']&&(this['_isClickPause']=!0x1,this['handleClickPause']()));

},'handleClick':function(){
this['_isCollision']||(this['ringa']['_isPaused']=!0x1,this['ringb']['_isPaused']=!0x1,this['polylines']['_isPaused']=!0x1);
this['_firstClick']=!0x0;
this['ringa']['_click']=!0x0;
this['ringb']['_click']=!0x0;
this['ringb']['_release']=!0x1;
this['ringa']['_release']=!0x1;

},'handleRelease':function(){
this['_firstClick']=!0x1;
this['ringa']['_click']=!0x1;
this['ringb']['_click']=!0x1;
this['ringb']['_release']=!0x0;
this['ringa']['_release']=!0x0;

},'handleClickPause':function(){
this['_startedGame']=!0x1;
this['_isPaused']=!0x0;
this['ringa']['_isPaused']=!0x0;
this['ringb']['_isPaused']=!0x0;
this['polylines']['_isPaused']=!0x0;
this['btnPause']['_isPaused']=!0x0;

},'clicked':function(){
!ig['game']['MenuController']&&!this['_isPaused']&&(this['_isClick']=!0x0,this['_allowRemoveText']&&this['tapToStart']&&this['removeTextStart']());

},'released':function(){
!ig['game']['MenuController']&&!this['_isPaused']&&(this['_isRelease']=!0x0);

},'draw':function(){
this['parent']();
this['_changeColorBackground']&&(this['_fading']?(this['_indexAlpha']=0x5,this['changeCurrentColorBackground'](),this['_fading']=!0x1):(this['_countTimeFading']+=0x1,0x3<=this['_countTimeFading']&&(this['_countTimeFading']=0x0,this['_indexAlpha']+=0x1,this['_indexAlpha']>=this['_alpha']['length']-0x1&&(this['_fading']=!this['_fading'],this['_changeColorBackground']=!this['_changeColorBackground']))));
var _0x4d2b3b=this['_curentColorBackground'],_0x411a86=ig['system']['context'];
0x1!=_0x411a86['globalAlpha']&&(_0x411a86['globalAlpha']=0x1);
_0x411a86['fillStyle']=this['_color'][_0x4d2b3b]+this['_alpha'][this['_indexAlpha']];
_0x411a86['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'checkChangeColorBackground':function(){
this['_count']+=0x3c*ig['system']['tick']*ig['system']['tick'];
this['_count']>=this['_timeChangeColorBackground']&&(this['_changeColorBackground']=!this['_changeColorBackground'],this['polylines']['_speed']+=0.7);

},'changeCurrentColorBackground':function(){
this['_curentColorBackground']+=0x1;
this['_curentColorBackground']==this['_color']['length']&&(this['_curentColorBackground']=0x0);

},'checkCollision':function(){
for(var _0x417031=this['ringa']['pos'],_0x466cbf=this['ringa']['size'],_0x5be739=0x0;
_0x5be739<this['polylines']['_listLine']['length'];
_0x5be739++){
var _0x2b042=this['polylines']['_listLine'][_0x5be739];
if(_0x2b042['_firstPos']['x']<=_0x417031['x']+_0x466cbf['x']/0x2&&_0x2b042['_targetPos']['x']>=_0x417031['x']+_0x466cbf['x']/0x2){
var _0x12a6b5=(_0x2b042['_targetPos']['y']-_0x2b042['_firstPos']['y'])/(_0x2b042['_targetPos']['x']-_0x2b042['_firstPos']['x']),_0x2b042=_0x12a6b5*(_0x417031['x']+_0x466cbf['x']/0x2)+(_0x2b042['_firstPos']['y']-_0x12a6b5*_0x2b042['_firstPos']['x']);
if((_0x417031['y']+_0x466cbf['y']/0x2-0.38*(_0x466cbf['y']/0x2)>_0x2b042&&0x0!=_0x2b042||this['ringa']['pos']['y']+_0x466cbf['y']/0x2+0.65*(_0x466cbf['y']/0x2)<_0x2b042)&&!this['_isCollision'])ig['soundHandler']['sfxPlayer']['play']('die'),this['pauseGame'](),this['updateHighScore'](),this['updateNumberDiamond'](),this['changeColor'](),this['_startChangeColor']=this['_isCollision']=!0x0,this['_startedGame']=!0x1,this['_isPaused']=!0x0,this['ringa']['_isPaused']=!0x0,this['ringb']['_isPaused']=!0x0,this['polylines']['_isPaused']=!0x0,this['btnPause']['_isPaused']=!0x0;
if(this['polylines']['_listLine'][_0x5be739]['isAttachDiamond']){
var _0x2b042=this['ringa'],_0x1eaadb=this['polylines']['_listLine'][_0x5be739]['_diamond'],_0x12a6b5=_0x2b042['pos']['y'],_0x4d2e03=_0x2b042['size']['y'],_0x3e97c1=_0x1eaadb['pos']['x'],_0x510f2d=_0x1eaadb['pos']['y'],_0x1eaadb=_0x1eaadb['size']['y'];
_0x2b042['pos']['x']+_0x2b042['size']['x']/0x2-0xf>_0x3e97c1&&(_0x12a6b5+_0x4d2e03/0x2-0.38*(_0x4d2e03/0x2)>_0x510f2d||_0x12a6b5+_0x4d2e03/0x2+0.65*(_0x4d2e03/0x2)<_0x510f2d+_0x1eaadb?(this['_currentDiamond']+=0x1,this['polylines']['_listLine'][_0x5be739]['isAttachDiamond']=!0x1,this['polylines']['_listLine'][_0x5be739]['_diamond']['kill'](),this['showTextDiamond']('+1',_0x3e97c1,_0x510f2d)):(this['_currentDiamond']+=0x3,this['polylines']['_listLine'][_0x5be739]['isAttachDiamond']=!0x1,this['polylines']['_listLine'][_0x5be739]['_diamond']['kill'](),this['showTextDiamond']('+3',_0x3e97c1,_0x510f2d)),ig['soundHandler']['sfxPlayer']['play']('diamond'));

}
}
}
},'addScore':function(){
ig['input']['state']('click')&&!this['isClickPause']()?(this['_checkAddScore']&&(ig['soundHandler']['sfxPlayer']['play']('collectItem'),this['_currentScore']+=0x1),this['_checkAddScore']=!0x1):this['_checkAddScore']=!0x0;

},'showTextDiamond':function(_0x207457,_0x5b2b6b,_0x2021e8){
var _0x1a6544=ig['game']['spawnEntity'](EntityText,_0x5b2b6b,_0x2021e8,{
'fontStyle':'comfortaa','fontSize':0x32,'fontColor':'#bf1b2f','text':_0x207457
});
_0x1a6544['tween']({
'pos':{
'x':_0x1a6544['pos']['x'],'y':_0x1a6544['pos']['y']-0x50
}
},1.2,{
'onUpdate':function(){

}['bind'](_0x1a6544),'onComplete':function(){
_0x1a6544['kill']();

},'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'isClickPause':function(){
this['pointer']||(this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0]);
return this['pointer']['pos']['x']>=this['btnPause']['pos']['x']&&this['pointer']['pos']['x']<=this['btnPause']['pos']['x']+this['btnPause']['size']['x']&&this['pointer']['pos']['y']>=this['btnPause']['pos']['y']&&this['pointer']['pos']['y']<=this['btnPause']['pos']['y']+this['btnPause']['size']['y']?!0x0:this['_checkClickPause']=!0x1;

},'hideUI':function(){
var _0x863161=0x0;
ig['ua']['mobile']&&(_0x863161=0xa);
this['diamond']['setAnchoredPosition'](0x14-_0x863161,-0xb9,'top-left');
this['totalDiamonds']['setAnchoredPosition'](this['diamond']['anchoredPositionX']+this['diamond']['size']['x']+0x32,-0xa5,'top-left');
this['currentScore']['setAnchoredPosition'](0x0,-0x6e,'top-center');
this['btnPause']['setAnchoredPosition'](-this['btnPause']['size']['x']-0xf,-0xb4,'top-right');
ig['ua']['mobile']||this['btnPause']['setAnchoredPosition'](-this['btnPause']['size']['x']-0xf,-0xb4,'top-right');

},'showUI':function(){
this['diamond']['moveToResponsive'](this['diamond']['anchoredPositionX'],0xf,0.5);
this['totalDiamonds']['moveToResponsive'](this['totalDiamonds']['anchoredPositionX'],0x23,0.5);
this['currentScore']['moveToResponsive'](this['currentScore']['anchoredPositionX'],0x78,0.5);
this['btnPause']['moveToResponsive'](this['btnPause']['anchoredPositionX'],0x14,0.5);

},'updateScore':function(){
this['currentScore']['text']=this['_currentScore'];

},'updateDiamond':function(){
this['totalDiamonds']['text']=ig['game']['getTotalDiamonds']()+this['_currentDiamond'];

},'updateHighScore':function(){
var _0x175919=ig['game']['getBestScore']();
_0x175919<this['_currentScore']&&(_0x175919=this['_currentScore'],ig['game']['setBestScore'](_0x175919));

},'updateNumberDiamond':function(){
var _0x3d6acf=ig['game']['getTotalDiamonds']()+this['_currentDiamond'];
ig['game']['setTotalDiamonds'](_0x3d6acf);

},'changeColor':function(){
this['_countTime']+=0x1;
0xf<=this['_countTime']&&(this['_toggleColor']=!this['_toggleColor'],this['_startToggle']=!0x0);
this['_startToggle']&&(this['_toggleColor']?(this['ringa']['currentAnim']=this['ringa']['anims']['red'],this['ringb']['currentAnim']=this['ringb']['anims']['red'],this['_countNumberChange']+=0x1,0x5<=this['_countNumberChange']&&(this['_startChangeColor']=!0x1,this['showResult']())):(this['ringa']['currentAnim']=this['ringa']['anims']['idle'],this['ringb']['currentAnim']=this['ringb']['anims']['idle']),this['_countTime']=0x0,this['_startToggle']=!0x1);

},'pauseGame':function(){
this['_isClickPause']=!0x0;

},'resumeGame':function(){
this['_isPaused']=!0x1;
this['btnPause']['_isPaused']=!0x1;

},'addTextStart':function(){
!this['_allowRemoveText']&&this['tapToStart']&&(this['tapToStart']['kill'](),this['tapToStart']=null);
this['tapToStart']||(this['tapToStart']=ig['game']['spawnEntity'](EntityText,ig['system']['width']/0x2,ig['system']['height']-0xbe,{
'fontStyle':'montserratBold','fontSize':0x46,'fontColor':'#000000','text':_STRINGS['Game']['TapToStart']
}),this['tapToStart']['pos']['x']=ig['system']['width']/0x2,this['_allowRemoveText']=!0x0);

},'removeTextStart':function(){
this['tapToStart']['tween']({
'targetAlpha':0x0
},0.3,{
'onComplete':function(){
this['tapToStart']['kill']();
this['tapToStart']=null;

}['bind'](this),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();
this['_allowRemoveText']=!0x1;

},'setScaleTween':function(_0x4d6ffc,_0x5f47cb,_0x1ba5bb,_0x383548){
_0x4d6ffc['tween']({
'scale':{
'x':_0x5f47cb,'y':_0x5f47cb
}
},_0x1ba5bb,{
'onUpdate':function(){
_0x4d6ffc['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x4d6ffc),'onComplete':function(){
_0x4d6ffc['kill']();

}['bind'](_0x4d6ffc),'delay':_0x383548,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'setFadeTween':function(_0x25ce32,_0x468f97,_0x14f733,_0x357ad3,_0x28ef6a){
_0x25ce32['tween']({
'currentAnim':{
'alpha':_0x468f97
}
},_0x14f733,{
'onUpdate':function(){
_0x25ce32['currentAnim']['alpha']<=_0x468f97&&(_0x25ce32['kill'](),_0x28ef6a['continuePlaying']());

}['bind'](_0x25ce32),'delay':_0x357ad3,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'resetPositionMouse':function(){
var _0xe15487=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
ig['input']['mouse']['x']=ig['system']['width']*ig['system']['scale']*(_0xe15487/ ig['system']['realWidth'])/0x2;
ig['input']['mouse']['y']=0x0;

},'showPaused':function(){
ig['game']['spawnEntity'](EntityPausedController,0x0,0x0,{

});

},'showResult':function(){
ig['game']['setCurrentColor'](this['_color'][this['_curentColorBackground']]);
ig['game']['director']['jumpTo'](LevelResult);

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.game')['requires']('impact.image','game.entities.scenes.gameplay.game-controller')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.menu.title')['requires']('impact.entity')['defines'](function(){
EntityTitle=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/title/title.png',0x1e2,0xaa),'size':{
'x':0x1e2,'y':0xaa
},'zIndex':0xf423f,'init':function(_0xb08bc7,_0x1dff58,_0x230bf2){
this['parent'](_0xb08bc7,_0x1dff58,_0x230bf2);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.menu.button-play')['requires']('game.entities.buttons.button-img-origin')['defines'](function(){
EntityButtonPlay=EntityButtonImgOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-imgs/play-button.png',0xb0,0xb0),'size':{
'x':0xb0,'y':0xb0
},'init':function(_0xd9978a,_0x539aea,_0x591a84){
this['parent'](_0xd9978a,_0x539aea,_0x591a84);
this['addAnim']('idle',0x1,[0x0]);
this['_type']='play';

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent']();
ig['game']['MenuController']&&ig['game']['MenuController']['disableUI']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.menu.button-setting')['requires']('game.entities.buttons.button-img-origin')['defines'](function(){
EntityButtonSetting=EntityButtonImgOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-imgs/setting-button.png',0x7c,0x7c),'size':{
'x':0x7c,'y':0x7c
},'init':function(_0x29297d,_0x716b62,_0x5c3214){
this['parent'](_0x29297d,_0x716b62,_0x5c3214);
this['addAnim']('idle',0x1,[0x0]);
this['_type']='settings';

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent']();
ig['game']['MenuController']&&ig['game']['MenuController']['disableUI']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.menu.button-moregames')['requires']('game.entities.buttons.button','game.entities.buttons.button-img-origin','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGame=EntityButtonImgOrigin['extend']({
'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-imgs/moregames-button.png',0x7c,0x7c),'size':{
'x':0x7c,'y':0x7c
},'init':function(_0x211cf3,_0x3a0469,_0x513f09){
this['text']=_0x513f09['text'];
this['id']=_0x513f09['id'];
this['parent'](_0x211cf3,_0x3a0469,_0x513f09);
ig['global']['wm']||(this['div_layer_name']=_0x513f09['div_layer_name']?_0x513f09['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent']();
this['clickableLayer']['updateSize'](this['size']['x'],this['size']['y']);
this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x572cd9=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x572cd9&&ig['domHandler']['show'](_0x572cd9);

},'hide':function(){
var _0x280bd2=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x280bd2&&ig['domHandler']['hide'](_0x280bd2);

},'clicked':function(){

},'clicking':function(){

},'released':function(){
this['isEnabled']&&console['log']('more\x20game');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.menu.panel-score')['requires']('impact.entity')['defines'](function(){
EntityPanelScore=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/panel-score.png',0x100,0x6e),'size':{
'x':0x100,'y':0x6e
},'init':function(_0x2b633e,_0x16b14f,_0x11d0c9){
this['parent'](_0x2b633e,_0x16b14f,_0x11d0c9);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.settings.setting-controller')['requires']('impact.entity','game.entities.scenes.generals.shadow-screen','game.entities.scenes.generals.panel','game.entities.scenes.generals.ui-blackbar-title','game.entities.scenes.generals.icon-music','game.entities.scenes.generals.icon-sound','game.entities.scenes.generals.button-onoff','game.entities.scenes.generals.button-home','game.entities.scenes.generals.controller','plugins.move.move-to-responsive')['defines'](function(){
EntitySettingController=EntityController['extend']({
'_isPaused':!0x1,'zIndex':0xf4240,'init':function(_0x4f1bed,_0x25b45a,_0x5de979){
this['parent'](_0x4f1bed,_0x25b45a,_0x5de979);
ig['game']['SettingController']=this;
this['panel']=ig['game']['spawnEntity'](EntityPanel,0x0,0x0,{

});
this['uiBlackBarTitle']=ig['game']['spawnEntity'](EntityUiBlackbarTitle,0x0,0x0,{

});
this['settingLabel']=ig['game']['spawnEntity'](EntityText,0x0,0x14,{
'fontStyle':'comfortaa','fontSize':0x32,'fontColor':'#ffffff','text':_STRINGS['Game']['Settings'],'zIndex':0x2713
});
this['btnOnOffSound']=ig['game']['spawnEntity'](EntityButtonOnOff,0x0,0x0,{
'_type':'sound'
});
this['btnHome']=ig['game']['spawnEntity'](EntityButtonHome,0x0,0x0,{

});
this['btnHome']['setScale'](0.8,0.8);
this['panel']['setScale'](0.8,0.8);
this['uiBlackBarTitle']['setScale'](0.65,0.8);
this['panel']['zIndex']=this['zIndex']+0x1;
this['uiBlackBarTitle']['zIndex']=this['panel']['zIndex']+0x1;
this['settingLabel']['zIndex']=this['uiBlackBarTitle']['zIndex']+0x1;
this['btnOnOffSound']['zIndex']=this['panel']['zIndex']+0x1;
this['btnHome']['zIndex']=this['panel']['zIndex']+0x1;
this['showAnimationUI_2']();
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();
0x1<ig['game']['getEntitiesByType'](EntityPointer)['length']&&ig['game']['getEntitiesByType'](EntityPointer)[0x1]['kill']();

},'draw':function(){
this['parent']();
var _0x5cc0be=ig['system']['context'];
_0x5cc0be['fillStyle']='rgba(0,\x200,\x200,\x200.5)';
_0x5cc0be['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'showAnimationUI':function(_0x12e306){
this['_isCompletedShowUI']=!0x1;
this['_isCompletedHideUI']=null;
switch(_0x12e306){
case 0x1:this['panel']['setAnchoredPosition'](-this['panel']['size']['x']/0x2,-this['panel']['size']['y']/0x2+-0x1f4,'center-middle');
this['settingLabel']['setAnchoredPosition'](-this['settingLabel']['size']['x']/0x2+0xf,-0x2a8,'center-middle');
this['iconSound']['setAnchoredPosition'](-0xb4,-0x1e0,'center-middle');
this['btnOnOffSound']['setAnchoredPosition'](-0x32,-0x1e0,'center-middle');
this['btnHome']['setAnchoredPosition'](-this['btnHome']['size']['x']/0x2,-0x15e,'center-middle');
this['panel']['moveToResponsive'](this['panel']['anchoredPositionX'],-this['panel']['size']['y']/0x2,0.4);
this['settingLabel']['moveToResponsive'](this['settingLabel']['anchoredPositionX'],-0xb4,0.4);
this['iconSound']['moveToResponsive'](this['iconSound']['anchoredPositionX'],0x14,0.4);
this['btnOnOffSound']['moveToResponsive'](this['btnOnOffSound']['anchoredPositionX'],0x14,0.4);
this['btnHome']['moveToResponsive'](this['btnHome']['anchoredPositionX'],0x96,0.4);
break;
case 0x2:this['panel']['setAnchoredPosition'](-this['panel']['size']['x']/0x2,-this['panel']['size']['y']/0x2+-0x1f4,'center-middle'),this['settingLabel']['setAnchoredPosition'](-this['settingLabel']['size']['x']/0x2+0xf,-0x28a,'center-middle'),this['iconSound']['setAnchoredPosition'](-0x2a8,-0x28,'center-middle'),this['btnOnOffSound']['setAnchoredPosition'](0x1c2,-0x28,'center-middle'),this['btnHome']['setAnchoredPosition'](-this['btnHome']['size']['x']/0x2,0x244,'center-middle'),this['panel']['moveToResponsive'](this['panel']['anchoredPositionX'],-this['panel']['size']['y']/0x2,0.4-0.3),this['settingLabel']['moveToResponsive'](this['settingLabel']['anchoredPositionX'],-0x96,0.4),this['iconSound']['moveToResponsive'](-0xb4,this['iconSound']['anchoredPositionY'],0.4),this['btnOnOffSound']['moveToResponsive'](-0x32,this['btnOnOffSound']['anchoredPositionY'],0.4),this['btnHome']['moveToResponsive'](this['btnHome']['anchoredPositionX'],0x50,0.4);

}
},'hideAnimationUI':function(_0x215ce1){
this['parent']();
this['_isCompletedShowUI']=null;
this['_isCompletedHideUI']=!0x1;
switch(_0x215ce1){
case 0x1:this['panel']['moveToResponsive'](this['panel']['anchoredPositionX'],-this['panel']['size']['y']/0x2+-0x1f4,0.4);
this['settingLabel']['moveToResponsive'](this['settingLabel']['anchoredPositionX'],-0x2a8,0.4);
this['iconSound']['moveToResponsive'](this['iconSound']['anchoredPositionX'],-0x1e0,0.4);
this['btnOnOffSound']['moveToResponsive'](this['btnOnOffSound']['anchoredPositionX'],-0x1e0,0.4);
this['btnHome']['moveToResponsive'](this['btnHome']['anchoredPositionX'],-0x15e,0.4);
break;
case 0x2:this['panel']['moveToResponsive'](this['panel']['anchoredPositionX'],-this['panel']['size']['y']/0x2+-0x1f4,0.2),this['settingLabel']['moveToResponsive'](this['settingLabel']['anchoredPositionX'],-0x28a,0.4),this['iconSound']['moveToResponsive'](-0x2a8,this['iconSound']['anchoredPositionY'],0.4),this['btnOnOffSound']['moveToResponsive'](0x1c2,this['btnOnOffSound']['anchoredPositionY'],0.4),this['btnHome']['moveToResponsive'](this['btnHome']['anchoredPositionX'],0x244,0.4);

}
},'showAnimationUI_2':function(){
this['_isHide']=!0x1;
this['_isShow']=!0x0;
this['_isCompletedShowUI']=!0x1;
this['_isCompletedHideUI']=null;
this['panel']['setAnchoredPosition'](-this['panel']['size']['x']/0x2,-this['panel']['size']['y']/0x2,'center-middle');
this['uiBlackBarTitle']['setAnchoredPosition'](-this['uiBlackBarTitle']['size']['x']/0x2,this['panel']['anchoredPositionY']-this['uiBlackBarTitle']['size']['y']/0x2,'center-middle');
this['settingLabel']['setAnchoredPosition'](-this['settingLabel']['size']['x']/0x2+0xf,this['uiBlackBarTitle']['anchoredPositionY']+0x1e,'center-middle');
this['btnOnOffSound']['setAnchoredPosition'](-this['btnOnOffSound']['size']['x']/0x2,-this['btnOnOffSound']['size']['y']/0x2-0x14,'center-middle');
this['btnHome']['setAnchoredPosition'](-this['btnHome']['size']['x']/0x2,0x50,'center-middle');
this['panel']['currentAnim']['alpha']=0x0;
this['uiBlackBarTitle']['currentAnim']['alpha']=0x0;
this['btnOnOffSound']['currentAnim']['alpha']=0x0;
this['btnHome']['currentAnim']['alpha']=0x0;
this['setFadeTween'](this['panel'],0x1,0.1,0x0,this['showCompleted']);
this['setFadeTween'](this['uiBlackBarTitle'],0x1,0.6,0x0,this['showCompleted']);
this['setFadeTween'](this['btnOnOffSound'],0x1,0x1,0x0,this['showCompleted']);
this['setFadeTween'](this['btnHome'],0x1,0x1,0x0,this['showCompleted']);
this['_isShow']=!0x0;

},'hideAnimationUI_2':function(){
this['_isHide']=!0x0;
this['_isShow']=!0x1;
this['_isCompletedShowUI']=null;
this['_isCompletedHideUI']=!0x1;
this['settingLabel']['targetAlpha']=0x0;
this['setFadeTween'](this['panel'],0x0,0x1,0x0,this['hideCompleted']);
this['setFadeTween'](this['uiBlackBarTitle'],0x0,0.3,0x0,this['hideCompleted']);
this['setFadeTween'](this['btnOnOffSound'],0x0,0.3,0x0,this['hideCompleted']);
this['setFadeTween'](this['btnHome'],0x0,0.3,0x0,this['hideCompleted']);

},'hideCompleted':function(_0xce08a5){
_0xce08a5['kill']();
ig['game']['SettingController']['_isCompletedShowUI']=null;
ig['game']['SettingController']['_isCompletedHideUI']=!0x0;

},'showCompleted':function(){
ig['game']['SettingController']['_isCompletedShowUI']=!0x0;
ig['game']['SettingController']['_isCompletedHideUI']=null;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.menu.menu-controller')['requires']('impact.entity','game.entities.scenes.menu.title','game.entities.scenes.menu.button-play','game.entities.scenes.menu.button-setting','game.entities.scenes.menu.button-moregames','game.entities.scenes.menu.button-choose-ring','game.entities.text','game.entities.scenes.generals.diamond','game.entities.scenes.menu.panel-score','plugins.scale','plugins.move.move-to','plugins.move.move-by','game.entities.scenes.settings.setting-controller','game.entities.scenes.gameplay.game-controller','game.entities.scenes.generals.controller')['defines'](function(){
EntityMenuController=EntityController['extend']({
'_isPaused':!0x1,'zIndex':0x186a0,'init':function(_0x5ae54e,_0x5bb0f2,_0x1c85bc){
this['parent'](_0x5ae54e,_0x5bb0f2,_0x1c85bc);
ig['game']['MenuController']=this;
ig['game']['SettingController']=null;
ig['game']['GameoverController']=null;
ig['loader']['_drawStatus']=0x0;
this['diamond']=ig['game']['spawnEntity'](EntityDiamond,0x14,-0x46,{

});
this['totalDiamonds']=ig['game']['spawnEntity'](EntityText,0x50,-0x46,{
'fontStyle':'montserratBold','fontSize':0x32,'fontColor':'#000000','text':ig['game']['getTotalDiamonds']()
});
this['panelScore']=ig['game']['spawnEntity'](EntityPanelScore,ig['system']['width']/0x2,0x14,{

});
this['bestScoreLabel']=ig['game']['spawnEntity'](EntityText,ig['system']['width']/0x2,0x14,{
'fontStyle':'montserratBold','fontSize':0x2c,'fontColor':'#efb930','text':_STRINGS['Game']['Best']
});
this['bestScoreNumber']=ig['game']['spawnEntity'](EntityText,ig['system']['width']/0x2,0x32,{
'fontStyle':'montserratBold','fontSize':0x1e,'fontColor':'#ffffff','text':ig['game']['getBestScore']()
});
this['fullscreenBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],ig['system']['width']-0xb4,0x19,{
'enterImage':new ig['Image']('media/graphics/sprites/ui/btn-fullscreen-on.png'),'exitImage':new ig['Image']('media/graphics/sprites/ui/btn-fullscreen-off.png')
});
this['title']=ig['game']['spawnEntity'](EntityTitle,ig['system']['width']/0x2-0xa2,ig['system']['height']/0x2-0xf0,{

});
this['playBtn']=ig['game']['spawnEntity'](EntityButtonPlay,ig['system']['width']/0x2-0x1e,0x0,{

});
this['settingBtn']=ig['game']['spawnEntity'](EntityButtonSetting,0xc8,0xc8,{

});
this['chooseRing']=ig['game']['spawnEntity'](EntityButtonChooseRing,0xc8,0xc8,{

});
ig['game']['spawnEntity'](EntityGameController,0x0,0x0,{

});
this['diamond']['zIndex']=this['zIndex']+0x1;
this['totalDiamonds']['zIndex']=this['zIndex']+0x1;
this['panelScore']['zIndex']=this['zIndex']+0x1;
this['bestScoreLabel']['zIndex']=this['panelScore']['zIndex']+0x1;
this['bestScoreNumber']['zIndex']=this['panelScore']['zIndex']+0x1;
this['fullscreenBtn']['zIndex']=this['zIndex']+0x1;
this['title']['zIndex']=this['zIndex']+0x1;
this['playBtn']['zIndex']=this['zIndex']+0x1;
this['settingBtn']['zIndex']=this['zIndex']+0x1;
this['chooseRing']['zIndex']=this['zIndex']+0x1;
this['showAnimationUI_2']();

},'update':function(){
this['parent']();
ig['ua']['mobile']?(this['fullscreenBtn']['pos']['x']=ig['system']['width']-0x4b,this['currentOrient']!=ig['system']['width']/ ig['system']['height']&&(this['fullscreenBtn']['updateLayerPosition'](this['fullscreenBtn']['pos']['x'],this['fullscreenBtn']['pos']['y']),this['currentOrient']=ig['system']['width']/ ig['system']['height'])):this['fullscreenBtn']['pos']['x']=ig['system']['width']-0x4b;
0x1<ig['game']['getEntitiesByType'](EntityPointer)['length']&&ig['game']['getEntitiesByType'](EntityPointer)[0x1]['kill']();

},'draw':function(){
this['parent']();

},'showAnimationUI':function(_0x279aeb){
this['_isCompletedShowUI']=!0x1;
this['_isCompletedHideUI']=null;
switch(_0x279aeb){
case 0x1:_SETTINGS['MoreGames']['Enabled']?(this['moregameBtn']=ig['game']['spawnEntity'](EntityButtonMoreGame,0xc8,0xc8,{

}),this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2,-0x2bc,'center-middle'),this['diamond']['setAnchoredPosition'](0x78,-0x1e5,'top-left'),this['totalDiamonds']['setAnchoredPosition'](0xc8,-0x1d1,'top-left'),this['bestScoreLabel']['setAnchoredPosition'](0x0,-0x1d6,'top-center'),this['bestScoreNumber']['setAnchoredPosition'](0x0,-0x19a,'top-center'),this['moregameBtn']['setAnchoredPosition'](-0x1f4,0x12c,'center-middle'),this['playBtn']['setAnchoredPosition'](-this['playBtn']['size']['x']/0x2,0x2bc,'center-middle'),this['settingBtn']['setAnchoredPosition'](0x1f4,0x12c,'center-middle'),this['chooseRing']['setAnchoredPosition'](-this['chooseRing']['size']['x']/0x2,0x352,'center-middle'),this['title']['moveToResponsive'](this['title']['anchoredPositionX'],-0x12c,0.5),this['diamond']['moveToResponsive'](this['diamond']['anchoredPositionX'],0xf,0.5),this['totalDiamonds']['moveToResponsive'](this['totalDiamonds']['anchoredPositionX'],0x23,0.5),this['bestScoreLabel']['moveToResponsive'](this['bestScoreLabel']['anchoredPositionX'],0x1e,0.5),this['bestScoreNumber']['moveToResponsive'](this['bestScoreNumber']['anchoredPositionX'],0x5a,0.5),this['moregameBtn']['moveToResponsive'](2.5*-this['moregameBtn']['size']['x'],this['moregameBtn']['anchoredPositionY'],0.5),this['playBtn']['moveToResponsive'](this['playBtn']['anchoredPositionX'],0xc8,0.5),this['settingBtn']['moveToResponsive'](1.5*this['settingBtn']['size']['x'],0x12c,0.5),this['chooseRing']['moveToResponsive'](this['chooseRing']['anchoredPositionX'],0x15e,0.5)):(this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2,-0x2bc,'center-middle'),this['diamond']['setAnchoredPosition'](0x78,-0x1e5,'top-left'),this['totalDiamonds']['setAnchoredPosition'](0xc8,-0x1d1,'top-left'),this['bestScoreLabel']['setAnchoredPosition'](0x0,-0x1d6,'top-center'),this['bestScoreNumber']['setAnchoredPosition'](0x0,-0x19a,'top-center'),this['chooseRing']['setAnchoredPosition'](-0x1f4,0x12c,'center-middle'),this['playBtn']['setAnchoredPosition'](-this['playBtn']['size']['x']/0x2,0x2bc,'center-middle'),this['settingBtn']['setAnchoredPosition'](0x1f4,0x12c,'center-middle'),this['title']['moveToResponsive'](this['title']['anchoredPositionX'],-0x12c,0.5),this['diamond']['moveToResponsive'](this['diamond']['anchoredPositionX'],0xf,0.5),this['totalDiamonds']['moveToResponsive'](this['totalDiamonds']['anchoredPositionX'],0x23,0.5),this['bestScoreLabel']['moveToResponsive'](this['bestScoreLabel']['anchoredPositionX'],0x1e,0.5),this['bestScoreNumber']['moveToResponsive'](this['bestScoreNumber']['anchoredPositionX'],0x5a,0.5),this['chooseRing']['moveToResponsive'](2.5*-this['chooseRing']['size']['x'],this['chooseRing']['anchoredPositionY'],0.5),this['playBtn']['moveToResponsive'](this['playBtn']['anchoredPositionX'],0xc8,0.5),this['settingBtn']['moveToResponsive'](1.5*this['settingBtn']['size']['x'],0x12c,0.5));
break;
case 0x2:_SETTINGS['MoreGames']['Enabled']?(this['moregameBtn']=ig['game']['spawnEntity'](EntityButtonMoreGame,0xc8,0xc8,{

}),this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2,-0x2bc,'center-middle'),this['diamond']['setAnchoredPosition'](0x78,-0x1e5,'top-left'),this['totalDiamonds']['setAnchoredPosition'](0xc8,-0x1d1,'top-left'),this['bestScoreLabel']['setAnchoredPosition'](0x0,-0x1d6,'top-center'),this['bestScoreNumber']['setAnchoredPosition'](0x0,-0x19a,'top-center'),this['moregameBtn']['setAnchoredPosition'](-0x1f4,0x12c,'center-middle'),this['playBtn']['setAnchoredPosition'](-this['playBtn']['size']['x']/0x2,-0x12c,'center-middle'),this['settingBtn']['setAnchoredPosition'](0x1f4,0x12c,'center-middle'),this['chooseRing']['setAnchoredPosition'](-this['chooseRing']['size']['x']/0x2,0x352,'center-middle'),this['title']['moveToResponsive'](this['title']['anchoredPositionX'],-0x12c,0.3),this['diamond']['moveToResponsive'](this['diamond']['anchoredPositionX'],0xf,0.5),this['totalDiamonds']['moveToResponsive'](this['totalDiamonds']['anchoredPositionX'],0x23,0.5),this['bestScoreLabel']['moveToResponsive'](this['bestScoreLabel']['anchoredPositionX'],0x1e,0.5),this['bestScoreNumber']['moveToResponsive'](this['bestScoreNumber']['anchoredPositionX'],0x5a,0.5),this['moregameBtn']['moveToResponsive'](2.5*-this['moregameBtn']['size']['x'],this['moregameBtn']['anchoredPositionY'],0.5),this['playBtn']['moveToResponsive'](this['playBtn']['anchoredPositionX'],0xc8,0.5),this['settingBtn']['moveToResponsive'](1.5*this['settingBtn']['size']['x'],0x12c,0.5),this['chooseRing']['moveToResponsive'](this['chooseRing']['anchoredPositionX'],0x15e,0.5)):(this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2,-0x2bc,'center-middle'),this['diamond']['setAnchoredPosition'](0x78,-0x1e5,'top-left'),this['totalDiamonds']['setAnchoredPosition'](0xc8,-0x1d1,'top-left'),this['bestScoreLabel']['setAnchoredPosition'](0x0,-0x1d6,'top-center'),this['bestScoreNumber']['setAnchoredPosition'](0x0,-0x19a,'top-center'),this['chooseRing']['setAnchoredPosition'](-0x1f4,0x12c,'center-middle'),this['playBtn']['setAnchoredPosition'](-this['playBtn']['size']['x']/0x2,0x2bc,'center-middle'),this['settingBtn']['setAnchoredPosition'](0x1f4,0x12c,'center-middle'),this['title']['moveToResponsive'](this['title']['anchoredPositionX'],-0x12c,0.5),this['diamond']['moveToResponsive'](this['diamond']['anchoredPositionX'],0xf,0.5),this['totalDiamonds']['moveToResponsive'](this['totalDiamonds']['anchoredPositionX'],0x23,0.5),this['bestScoreLabel']['moveToResponsive'](this['bestScoreLabel']['anchoredPositionX'],0x1e,0.5),this['bestScoreNumber']['moveToResponsive'](this['bestScoreNumber']['anchoredPositionX'],0x5a,0.5),this['chooseRing']['moveToResponsive'](2.5*-this['chooseRing']['size']['x'],this['chooseRing']['anchoredPositionY'],0.5),this['playBtn']['moveToResponsive'](this['playBtn']['anchoredPositionX'],0xc8,0.5),this['settingBtn']['moveToResponsive'](1.5*this['settingBtn']['size']['x'],0x12c,0.5));

}
},'hideAnimationUI':function(_0x2d4ea4){
this['_isCompletedShowUI']=null;
this['_isCompletedHideUI']=!0x1;
switch(_0x2d4ea4){
case 0x1:_SETTINGS['MoreGames']['Enabled']?(this['title']['moveToResponsive'](this['title']['anchoredPositionX'],-0x2bc,0.3),this['moregameBtn']['moveToResponsive'](2.5*-this['moregameBtn']['size']['x']+-0x3e8,this['moregameBtn']['anchoredPositionY'],0.3),this['playBtn']['moveToResponsive'](this['playBtn']['anchoredPositionX'],0x4b0,0.3),this['settingBtn']['moveToResponsive'](1.5*this['settingBtn']['size']['x']- -0x3e8,0x12c,0.3),this['chooseRing']['moveToResponsive'](this['chooseRing']['anchoredPositionX'],0x546,0.3),this['diamond']['moveToResponsive'](this['diamond']['anchoredPositionX'],-0x2bc,0.3),this['totalDiamonds']['moveToResponsive'](this['totalDiamonds']['anchoredPositionX'],-0x2bc,0.3),this['bestScoreLabel']['moveToResponsive'](this['bestScoreLabel']['anchoredPositionX'],-0x2bc,0.3),this['bestScoreNumber']['moveToResponsive'](this['bestScoreNumber']['anchoredPositionX'],-0x2bc,0.3),this['fullscreenBtn']['hide']()):(this['title']['moveToResponsive'](this['title']['anchoredPositionX'],-0x2bc,0.3),this['chooseRing']['moveToResponsive'](2.5*-this['chooseRing']['size']['x']+-0x3e8,this['chooseRing']['anchoredPositionY'],0.3),this['playBtn']['moveToResponsive'](this['playBtn']['anchoredPositionX'],0x4b0,0.3),this['settingBtn']['moveToResponsive'](1.5*this['settingBtn']['size']['x']- -0x3e8,0x12c,0.3),this['diamond']['moveToResponsive'](this['diamond']['anchoredPositionX'],-0x2bc,0.3),this['totalDiamonds']['moveToResponsive'](this['totalDiamonds']['anchoredPositionX'],-0x2bc,0.3),this['bestScoreLabel']['moveToResponsive'](this['bestScoreLabel']['anchoredPositionX'],-0x2bc,0.3),this['bestScoreNumber']['moveToResponsive'](this['bestScoreNumber']['anchoredPositionX'],-0x2bc,0.3));
this['fullscreenBtn']['pos']['y']=-0x2bc;
break;
case 0x2:_SETTINGS['MoreGames']['Enabled']?(this['title']['moveToResponsive'](this['title']['anchoredPositionX'],-0x2bc,0.3),this['moregameBtn']['moveToResponsive'](2.5*-this['moregameBtn']['size']['x']+-0x3e8,this['moregameBtn']['anchoredPositionY'],0.3),this['playBtn']['moveToResponsive'](this['playBtn']['anchoredPositionX'],-0x320,0.3),this['settingBtn']['moveToResponsive'](1.5*this['settingBtn']['size']['x']- -0x3e8,0x12c,0.3),this['chooseRing']['moveToResponsive'](this['chooseRing']['anchoredPositionX'],0x546,0.3),this['diamond']['moveToResponsive'](this['diamond']['anchoredPositionX'],-0x2bc,0.3),this['totalDiamonds']['moveToResponsive'](this['totalDiamonds']['anchoredPositionX'],-0x2bc,0.3),this['bestScoreLabel']['moveToResponsive'](this['bestScoreLabel']['anchoredPositionX'],-0x2bc,0.3),this['bestScoreNumber']['moveToResponsive'](this['bestScoreNumber']['anchoredPositionX'],-0x2bc,0.3),this['fullscreenBtn']['hide']()):(this['title']['moveToResponsive'](this['title']['anchoredPositionX'],-0x2bc,0.3),this['chooseRing']['moveToResponsive'](2.5*-this['chooseRing']['size']['x']+-0x3e8,this['chooseRing']['anchoredPositionY'],0.3),this['playBtn']['moveToResponsive'](this['playBtn']['anchoredPositionX'],0x4b0,0.3),this['settingBtn']['moveToResponsive'](1.5*this['settingBtn']['size']['x']- -0x3e8,0x12c,0.3),this['diamond']['moveToResponsive'](this['diamond']['anchoredPositionX'],-0x2bc,0.3),this['totalDiamonds']['moveToResponsive'](this['totalDiamonds']['anchoredPositionX'],-0x2bc,0.3),this['bestScoreLabel']['moveToResponsive'](this['bestScoreLabel']['anchoredPositionX'],-0x2bc,0.3),this['bestScoreNumber']['moveToResponsive'](this['bestScoreNumber']['anchoredPositionX'],-0x2bc,0.3)),this['fullscreenBtn']['pos']['y']=-0x2bc;

}
},'showAnimationUI_2':function(){
this['_isCompletedShowUI']=!0x1;
this['_isCompletedHideUI']=null;
var _0xa0dd2e=0x0;
ig['ua']['mobile']&&(_0xa0dd2e=0xa);
_SETTINGS['MoreGames']['Enabled']?(this['moregameBtn']=ig['game']['spawnEntity'](EntityButtonMoreGame,0xc8,0xc8,{

}),this['moregameBtn']['zIndex']=this['zIndex']+0x1,this['moregameBtn']['currentAnim']['alpha']=0x0,this['panelScore']['setScale'](0.7,0x1),ig['ua']['mobile']&&(this['moregameBtn']['setScale'](0.8,0.8),this['playBtn']['setScale'](0.8,0.8),this['settingBtn']['setScale'](0.8,0.8),this['chooseRing']['setScale'](0.8,0.8)),this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2,-0x14a,'center-middle'),this['diamond']['setAnchoredPosition'](0x14-_0xa0dd2e,-0x1e5,'top-left'),this['totalDiamonds']['setAnchoredPosition'](this['diamond']['anchoredPositionX']+this['diamond']['size']['x']+0x32,-0x1d1,'top-left'),this['panelScore']['setAnchoredPosition'](-this['panelScore']['size']['x']/0x2,-0x1f4,'top-center'),this['bestScoreLabel']['setAnchoredPosition'](0x0,-0x1d6,'top-center'),this['bestScoreNumber']['setAnchoredPosition'](0x0,-0x19a,'top-center'),this['moregameBtn']['setAnchoredPosition'](2.15*-this['moregameBtn']['size']['x'],0x122,'center-middle'),this['playBtn']['setAnchoredPosition'](-this['playBtn']['size']['x']/0x2,0x8c,'center-middle'),this['settingBtn']['setAnchoredPosition'](1.15*this['settingBtn']['size']['x'],0x122,'center-middle'),this['chooseRing']['setAnchoredPosition'](-this['chooseRing']['size']['x']/0x2,0x154,'center-middle'),ig['ua']['mobile']&&(this['moregameBtn']['setAnchoredPosition'](0x2*-this['moregameBtn']['size']['x'],0x122,'center-middle'),this['settingBtn']['setAnchoredPosition'](0x1*this['settingBtn']['size']['x'],0x122,'center-middle')),this['setFadeTween'](this['moregameBtn'],0x1,0.5,0x0,this['showCompleted'])):(ig['ua']['mobile']&&(this['panelScore']['setScale'](0.7,0x1),this['playBtn']['setScale'](0.8,0.8),this['settingBtn']['setScale'](0.8,0.8),this['chooseRing']['setScale'](0.8,0.8)),this['panelScore']['setScale'](0.7,0x1),this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2,-0x12c,'center-middle'),this['diamond']['setAnchoredPosition'](0x78-_0xa0dd2e,-0x1e5,'top-left'),this['totalDiamonds']['setAnchoredPosition'](this['diamond']['anchoredPositionX']+this['diamond']['size']['x']+0x32,-0x1d1,'top-left'),this['panelScore']['setAnchoredPosition'](-this['panelScore']['size']['x']/0x2,-0x1f4,'top-center'),this['bestScoreLabel']['setAnchoredPosition'](0x0,-0x1d6,'top-center'),this['bestScoreNumber']['setAnchoredPosition'](0x0,-0x19a,'top-center'),this['chooseRing']['setAnchoredPosition'](2.15*-this['chooseRing']['size']['x'],0x122,'center-middle'),this['playBtn']['setAnchoredPosition'](-this['playBtn']['size']['x']/0x2,0xbe,'center-middle'),this['settingBtn']['setAnchoredPosition'](1.15*this['settingBtn']['size']['x'],0x122,'center-middle'),ig['ua']['mobile']&&(this['moregameBtn']&&this['moregameBtn']['setAnchoredPosition'](0x2*-this['moregameBtn']['size']['x'],0x122,'center-middle'),this['settingBtn']['setAnchoredPosition'](0x1*this['settingBtn']['size']['x'],0x122,'center-middle')));
this['diamond']['moveToResponsive'](this['diamond']['anchoredPositionX'],0xf,0.5);
this['totalDiamonds']['moveToResponsive'](this['totalDiamonds']['anchoredPositionX'],0x23,0.5);
this['panelScore']['moveToResponsive'](this['panelScore']['anchoredPositionX'],-0x19,0.5);
this['bestScoreLabel']['moveToResponsive'](this['bestScoreLabel']['anchoredPositionX'],0xa,0.5);
this['bestScoreNumber']['moveToResponsive'](this['bestScoreNumber']['anchoredPositionX'],0x2a,0.5);
this['title']['currentAnim']['alpha']=0x0;
this['playBtn']['currentAnim']['alpha']=0x0;
this['settingBtn']['currentAnim']['alpha']=0x0;
this['chooseRing']['currentAnim']['alpha']=0x0;
this['setFadeTween'](this['title'],0x1,0.5,0x0,this['showCompleted']);
this['setFadeTween'](this['playBtn'],0x1,0.5,0x0,this['showCompleted']);
this['setFadeTween'](this['settingBtn'],0x1,0.5,0x0,this['showCompleted']);
this['setFadeTween'](this['chooseRing'],0x1,0.5,0x0,this['showCompleted']);

},'hideAnimationUI_2':function(){
this['_isCompletedShowUI']=null;
this['_isCompletedHideUI']=!0x1;
this['diamond']['moveToResponsive'](this['diamond']['anchoredPositionX'],-0x2bc,0.5);
this['totalDiamonds']['moveToResponsive'](this['totalDiamonds']['anchoredPositionX'],-0x2bc,0.5);
this['panelScore']['moveToResponsive'](this['panelScore']['anchoredPositionX'],-0x2bc,0.5);
this['bestScoreLabel']['moveToResponsive'](this['bestScoreLabel']['anchoredPositionX'],-0x2bc,0.5);
this['bestScoreNumber']['moveToResponsive'](this['bestScoreNumber']['anchoredPositionX'],-0x2bc,0.5);
this['fullscreenBtn']['pos']['y']=-0x2bc;
this['fullscreenBtn']['hide']();
this['setFadeTween'](this['title'],0x0,0.5,0x0,this['hideCompleted']);
this['setFadeTween'](this['diamond'],0x0,0.5,0x0,this['hideCompleted']);
_SETTINGS['MoreGames']['Enabled']&&(this['setFadeTween'](this['moregameBtn'],0x0,0.5,0x0,this['hideCompleted']),this['moregameBtn']['hide']());
this['setFadeTween'](this['playBtn'],0x0,0.5,0x0,this['hideCompleted']);
this['setFadeTween'](this['settingBtn'],0x0,0.5,0x0,this['hideCompleted']);
this['setFadeTween'](this['chooseRing'],0x0,0.5,0x0,this['hideCompleted']);

},'hideCompleted':function(_0x4bd6be){
_0x4bd6be['kill']();
ig['game']['MenuController']['_isCompletedShowUI']=null;
ig['game']['MenuController']['_isCompletedHideUI']=!0x0;

},'showCompleted':function(){
ig['game']['MenuController']['_isCompletedShowUI']=!0x0;
ig['game']['MenuController']['_isCompletedHideUI']=null;

},'killAll':function(){
this['diamond']['kill']();
this['totalDiamonds']['kill']();
this['bestScoreLabel']['kill']();
this['bestScoreNumber']['kill']();
this['fullscreenBtn']['kill']();
this['title']['kill']();
this['playBtn']['kill']();
this['settingBtn']['kill']();
this['chooseRing']['kill']();
this['kill']();
ig['game']['MenuController']=null;

},'showSetting':function(){
ig['game']['spawnEntity'](EntitySettingController,0x0,0x0,{

});

},'pausedAll':function(){
this['settingBtn']['_isPaused']=!0x0;
this['playBtn']['_isPaused']=!0x0;
this['chooseRing']['_isPaused']=!0x0;

},'disableUI':function(){
this['fullscreenBtn']['hide']();
this['playBtn']['_isPaused']=!0x0;
this['settingBtn']['_isPaused']=!0x0;
this['chooseRing']['_isPaused']=!0x0;
_SETTINGS['MoreGames']['Enabled']&&this['moregameBtn']['hide']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.menu')['requires']('impact.image','game.entities.scenes.menu.menu-controller')['defines'](function(){
LevelMenu={
'entities':[{
'type':'EntityMenuController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.levels.result')['requires']('game.entities.scenes.over.gameover-controller')['defines'](function(){
LevelResult={
'entities':[{
'type':'EntityGameoverController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.shops.button-return')['requires']('impact.entity','game.entities.buttons.button-img-origin')['defines'](function(){
EntityButtonReturn=EntityButtonImgOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-imgs/return-button.png',0x7c,0x7c),'size':{
'x':0x7c,'y':0x7c
},'init':function(_0x180304,_0x227430,_0x1e454d){
this['parent'](_0x180304,_0x227430,_0x1e454d);
this['addAnim']('idle',0x1,[0x0]);
this['_type']='return';

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.shops.ring-shop-a')['requires']('impact.entity','game.entities.scenes.ring-info')['defines'](function(){
EntityRingShopA=ig['Entity']['extend']({
'zIndex':0x98967f,'size':{
'x':0x11b,'y':0x1b1
},'init':function(_0x837cc2,_0x4d8dc2,_0x3bfd1c){
this['parent'](_0x837cc2,_0x4d8dc2,_0x3bfd1c);
null==this['_listRing']&&(this['_listRing']=ig['game']['spawnEntity'](EntityRingInfo,0x0,0x0,{

}));
this['animSheet']=this['_listRing']['_listSheetA'][_0x3bfd1c['index']];
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.shops.ring-shop-b')['requires']('impact.entity','game.entities.scenes.ring-info')['defines'](function(){
EntityRingShopB=ig['Entity']['extend']({
'zIndex':0x98967f,'size':{
'x':0x11b,'y':0x1b1
},'init':function(_0x9b9f2a,_0xe13401,_0x4bf831){
this['parent'](_0x9b9f2a,_0xe13401,_0x4bf831);
null==this['_listRing']&&(this['_listRing']=ig['game']['spawnEntity'](EntityRingInfo,0x0,0x0,{

}));
this['animSheet']=this['_listRing']['_listSheetB'][_0x4bf831['index']];
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.shops.panel-ring')['requires']('impact.entity','game.entities.buttons.button-img-origin','game.entities.scenes.shops.ring-shop-a','game.entities.scenes.shops.ring-shop-b')['defines'](function(){
EntityPanelRing=EntityButtonImgOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/panels/panel-choose-ring.png',0x112,0x104),'size':{
'x':0x112,'y':0x104
},'_sizeOrigin':{
'x':0x112,'y':0x104
},'imgOK':new ig['Image']('media/graphics/sprites/ingame/shops/ok.png'),'imgDiamond':new ig['Image']('media/graphics/sprites/ui/diamond.png'),'zIndex':0x1869f,'_price':0x1,'_nameSave':'panel-ring','_state':{
'lock':!0x0,'unlock':!0x1,'choose':!0x1
},'_isHide':!0x1,'_isShow':!0x1,'init':function(_0x51be3b,_0x3a2560,_0x4fb5ed){
this['parent'](_0x51be3b,_0x3a2560,_0x4fb5ed);
this['addAnim']('lock',0x1,[0x0]);
this['addAnim']('unlock',0x1,[0x1]);
this['addAnim']('choose',0x1,[0x2]);
this['_index']=_0x4fb5ed['index'];
this['_price']=_0x4fb5ed['price'];
this['ringa']=ig['game']['spawnEntity'](EntityRingShopA,_0x51be3b,_0x3a2560,{
'index':this['_index']
});
this['ringb']=ig['game']['spawnEntity'](EntityRingShopB,_0x51be3b,_0x3a2560,{
'index':this['_index']
});
this['ringa']['setScale'](0.5,0.5);
this['ringb']['setScale'](0.5,0.5);
0x0==this['_index']&&(this['_state']={
'lock':!0x1,'unlock':!0x0,'choose':!0x0
});
(_0x51be3b=ig['game']['load'](this['_nameSave']+this['_index']))?this['_state']=_0x51be3b:this['saveState']();

},'update':function(){
this['parent']();
var _0xc2fc2b=0xf;
0x1==this['_index']&&(_0xc2fc2b=0x1e);
this['ringa']['pos']['x']=this['pos']['x']+this['size']['x']/0x2-this['ringa']['size']['x']/0x2-0xf;
this['ringa']['pos']['y']=this['pos']['y']+this['size']['y']/0x2-this['ringa']['size']['y']/0x2-_0xc2fc2b;
this['ringb']['pos']['x']=this['pos']['x']+this['size']['x']/0x2-this['ringb']['size']['x']/0x2-0xf;
this['ringb']['pos']['y']=this['pos']['y']+this['size']['y']/0x2-this['ringb']['size']['y']/0x2-_0xc2fc2b;
this['checkCurrentRing']();

},'draw':function(){
this['parent']();
var _0x18c827=ig['system']['context'];
0.8!=_0x18c827['globalAlpha']&&this['_isHide']?_0x18c827['globalAlpha']=0.8<_0x18c827['globalAlpha']?_0x18c827['globalAlpha']-ig['system']['tick']:0.8:0x1!=_0x18c827['globalAlpha']&&this['_isShow']&&(_0x18c827['globalAlpha']=0x1>_0x18c827['globalAlpha']?_0x18c827['globalAlpha']+ig['system']['tick']:0x1);
this['_state']&&(this['_state']['lock']?(_0x18c827=ig['system']['context'],this['ringa']['currentAnim']['alpha']=0.2,this['ringb']['currentAnim']['alpha']=0.2,ig['responsive']['drawScaledImage'](this['imgDiamond'],this['pos']['x']+this['size']['x']/0x2-0x19,this['pos']['y']+this['size']['y']/0x2,0.7,0.7,0.5,0.5),_0x18c827['fillStyle']='rgba(255,\x20255,\x20255,\x201)',_0x18c827['font']='45px\x20montserratBold',_0x18c827['fillText'](this['_price'],this['pos']['x']+this['size']['x']/0x2+0x5,this['pos']['y']+this['size']['y']/0x2+0xf)):this['_state']['choose']&&ig['responsive']['drawScaledImage'](this['imgOK'],this['pos']['x']+this['size']['x']-0x14,this['pos']['y']+this['size']['y']-0x14,0x1,0x1,0x1,0x1));

},'onMobile':function(){
ig['system']['width']<ig['system']['height']?this['setScale'](0.8,0.9):this['setScale'](1.2,0.9);

},'onDesktop':function(){
ig['system']['width']<ig['system']['height']?this['setScale'](0.9,0.9):this['setScale'](1.2,0.9);

},'checkCurrentRing':function(){
this['_state']&&(this['_state']['unlock']&&(this['_state']=ig['game']['getCurrentRing']()==this['index']?{
'lock':!0x1,'unlock':!0x0,'choose':!0x0
}:{
'lock':!0x1,'unlock':!0x0,'choose':!0x1
},ig['game']['save'](this['_nameSave']+this['_index'],this['_state'])),this['currentAnim']=this['_state']['lock']?this['anims']['lock']:this['_state']['choose']?this['anims']['choose']:this['anims']['unlock']);

},'saveState':function(){
ig['game']['save'](this['_nameSave']+this['_index'],this['_state']);

},'getState':function(){
return ig['game']['load'](this['_nameSave']+this['_index']);

},'handleUpdate':function(){
if(this['_tweenCompleted']){
this['_isEnable']=!0x0;
if(this['_state'])if(this['_state']['lock']){
var _0x3588db=ig['game']['getTotalDiamonds']();
_0x3588db>=this['_price']&&(this['_state']={
'lock':!0x1,'unlock':!0x0,'choose':!0x0
},ig['game']['setTotalDiamonds'](_0x3588db-this['_price']),ig['game']['setCurrentRing'](this['_index']),this['ringa']['currentAnim']['alpha']=0x1,this['ringb']['currentAnim']['alpha']=0x1,_0x3588db=this['_nameSave']+this['_index'],ig['game']['save'](_0x3588db,this['_state']));

}else this['_state']['unlock']&&!this['_state']['choose']&&(this['_state']={
'lock':!0x1,'unlock':!0x0,'choose':!0x0
},ig['game']['setCurrentRing'](this['_index']),_0x3588db=this['_nameSave']+this['_index'],ig['game']['save'](_0x3588db,this['_state']));
this['_tweenCompleted']=!this['_tweenCompleted'];

}
},'show':function(){
ig['game']['Controller']&&(this['_isHide']=!0x1,this['_isShow']=!0x0,this['ringa']['currentAnim']['alpha']=0x0,this['ringb']['currentAnim']['alpha']=0x0,ig['game']['Controller']['setFadeTween'](this['ringa'],0x1,0x1,0x0,ig['game']['ShopsController']['showCompleted']),ig['game']['Controller']['setFadeTween'](this['ringb'],0x1,0x1,0x0,ig['game']['ShopsController']['showCompleted']));

},'hide':function(){
ig['game']['Controller']&&(this['_isHide']=!0x0,this['_isShow']=!0x1,ig['game']['Controller']['setFadeTween'](this['ringa'],0x0,0.5,0x0,ig['game']['ShopsController']['hideCompleted']),ig['game']['Controller']['setFadeTween'](this['ringb'],0x0,0.5,0x0,ig['game']['ShopsController']['hideCompleted']));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.generals.change-orient')['requires']('game.entities.scenes.generals.controller')['defines'](function(){
EntityController['inject']({
'_currentX':0x0,'_currentY':0x0,'_changingOrientation':!0x1,'_isCallResume':!0x1,'init':function(_0xeb08d2,_0x524f9d,_0x422206){
this['parent'](_0xeb08d2,_0x524f9d,_0x422206);
this['_currentX']=ig['system']['width'];
this['_currentY']=ig['system']['height'];

},'update':function(){
this['parent']();
ig['system']['width']!=this['_currentX']||ig['system']['height']!=this['_currentY']?(this['_changingOrientation']=!0x0,ig['game']['PausedController']||(this['_isCallResume']=!0x0),this['_currentX']=ig['system']['width'],this['_currentY']=ig['system']['height']):this['_changingOrientation']=!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.scenes.shops.shops-controller')['requires']('impact.entity','game.entities.scenes.shops.button-return','game.entities.scenes.generals.controller','game.entities.scenes.generals.diamond','game.entities.scenes.generals.panel','game.entities.scenes.shops.panel-ring','plugins.move.move-to-responsive','game.entities.scenes.generals.change-orient')['defines'](function(){
EntityShopsController=EntityController['extend']({
'_isPaused':!0x1,'_bgColor':'','init':function(_0x4f7062,_0x50370c,_0x29b1d8){
this['parent'](_0x4f7062,_0x50370c,_0x29b1d8);
ig['game']['ShopsController']=this;
this['_bgColor']=ig['game']['getCurrentColor']();
this['diamond']=ig['game']['spawnEntity'](EntityDiamond,0x14,-0x46,{

});
this['totalDiamonds']=ig['game']['spawnEntity'](EntityText,0x50,-0x46,{
'fontStyle':'montserratBold','fontSize':0x32,'fontColor':'#000000','text':ig['game']['getTotalDiamonds']()
});
this['panel_1']=ig['game']['spawnEntity'](EntityPanelRing,0x0,0x0,{
'index':0x0,'price':0x0
});
this['panel_2']=ig['game']['spawnEntity'](EntityPanelRing,0x0,0x0,{
'index':0x1,'price':0x14
});
this['panel_3']=ig['game']['spawnEntity'](EntityPanelRing,0x0,0x0,{
'index':0x2,'price':0x1e
});
this['panel_4']=ig['game']['spawnEntity'](EntityPanelRing,0x0,0x0,{
'index':0x3,'price':0x28
});
this['panel_5']=ig['game']['spawnEntity'](EntityPanelRing,0x0,0x0,{
'index':0x4,'price':0x32
});
this['panel_6']=ig['game']['spawnEntity'](EntityPanelRing,0x0,0x0,{
'index':0x5,'price':0x3c
});
this['returnBtn']=ig['game']['spawnEntity'](EntityButtonReturn,ig['system']['width']/0x2,ig['system']['height'],{

});
this['returnBtn']['setScale'](0.8,0.8);
ig['ua']['mobile']?(this['panel_1']['onMobile'](),this['panel_2']['onMobile'](),this['panel_3']['onMobile'](),this['panel_4']['onMobile'](),this['panel_5']['onMobile'](),this['panel_6']['onMobile']()):(this['panel_1']['onDesktop'](),this['panel_2']['onDesktop'](),this['panel_3']['onDesktop'](),this['panel_4']['onDesktop'](),this['panel_5']['onDesktop'](),this['panel_6']['onDesktop']());
this['fullscreenBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],ig['system']['width']-0xb4,0x19,{
'enterImage':new ig['Image']('media/graphics/sprites/ui/btn-fullscreen-on.png'),'exitImage':new ig['Image']('media/graphics/sprites/ui/btn-fullscreen-off.png')
});
this['showAnimationUI_2']();

},'update':function(){
this['parent']();
ig['ua']['mobile']?(this['fullscreenBtn']['pos']['x']=ig['system']['width']-0x4b,this['_changingOrientation']&&(this['panel_1']['onMobile'](),this['panel_2']['onMobile'](),this['panel_3']['onMobile'](),this['panel_4']['onMobile'](),this['panel_5']['onMobile'](),this['panel_6']['onMobile'](),this['setAnchored']())):(this['fullscreenBtn']['pos']['x']=ig['system']['width']-0x4b,this['_changingOrientation']&&(this['panel_1']['onDesktop'](),this['panel_2']['onDesktop'](),this['panel_3']['onDesktop'](),this['panel_4']['onDesktop'](),this['panel_5']['onDesktop'](),this['panel_6']['onDesktop'](),this['setAnchored']()));
0x1<ig['game']['getEntitiesByType'](EntityPointer)['length']&&ig['game']['getEntitiesByType'](EntityPointer)[0x1]['kill']();
this['totalDiamonds']['text']=ig['game']['getTotalDiamonds']();

},'draw':function(){
this['parent']();
var _0x29f12a=ig['system']['context'];
_0x29f12a['fillStyle']=this['_bgColor'];
_0x29f12a['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'showAnimationUI':function(){
this['_isCompletedShowUI']=!0x1;
this['_isCompletedHideUI']=null;
this['diamond']['setAnchoredPosition'](0x78,-0xb9,'top-left');
this['totalDiamonds']['setAnchoredPosition'](0xc8,-0xa5,'top-left');
this['panel_1']['setAnchoredPosition'](-this['panel_1']['size']['x']-0xa-0x258,1.5*-this['panel_1']['size']['y']-0x32,'center-middle');
this['panel_2']['setAnchoredPosition'](-this['panel_2']['size']['x']-0xa-0x258,-this['panel_2']['size']['y']/0x2-0x28,'center-middle');
this['panel_3']['setAnchoredPosition'](-this['panel_3']['size']['x']-0xa-0x258,this['panel_3']['size']['y']/0x2-0x1e,'center-middle');
this['panel_4']['setAnchoredPosition'](0x262,1.5*-this['panel_4']['size']['y']-0x32,'center-middle');
this['panel_5']['setAnchoredPosition'](0x262,-this['panel_5']['size']['y']/0x2-0x28,'center-middle');
this['panel_6']['setAnchoredPosition'](0x262,this['panel_6']['size']['y']/0x2-0x1e,'center-middle');
this['returnBtn']['setAnchoredPosition'](-this['returnBtn']['size']['x']/0x2,0x64,'bottom');
this['diamond']['moveToResponsive'](this['diamond']['anchoredPositionX'],0xf,0.3);
this['totalDiamonds']['moveToResponsive'](this['totalDiamonds']['anchoredPositionX'],0x23,0.3);
this['panel_1']['moveToResponsive'](-this['panel_1']['size']['x']-0xa,this['panel_1']['anchoredPositionY'],0.3);
this['panel_2']['moveToResponsive'](-this['panel_2']['size']['x']-0xa,this['panel_2']['anchoredPositionY'],0.5);
this['panel_3']['moveToResponsive'](-this['panel_3']['size']['x']-0xa,this['panel_3']['anchoredPositionY'],0.7);
this['panel_4']['moveToResponsive'](0xa,this['panel_4']['anchoredPositionY'],0.3);
this['panel_5']['moveToResponsive'](0xa,this['panel_5']['anchoredPositionY'],0.5);
this['panel_6']['moveToResponsive'](0xa,this['panel_6']['anchoredPositionY'],0.7);
this['returnBtn']['moveToResponsive'](this['returnBtn']['anchoredPositionX'],-0x78,0.3);

},'hideAnimationUI':function(){
this['parent']();
this['_isCompletedShowUI']=null;
this['_isCompletedHideUI']=!0x1;
this['diamond']['moveToResponsive'](this['diamond']['anchoredPositionX'],-0xb9,0.5);
this['totalDiamonds']['moveToResponsive'](this['totalDiamonds']['anchoredPositionX'],-0xa5,0.5);
this['panel_1']['moveToResponsive'](-this['panel_1']['size']['x']-0xa-0x320,this['panel_1']['anchoredPositionY'],0.5);
this['panel_2']['moveToResponsive'](-this['panel_2']['size']['x']-0xa-0x320,this['panel_2']['anchoredPositionY'],0.7);
this['panel_3']['moveToResponsive'](-this['panel_3']['size']['x']-0xa-0x320,this['panel_3']['anchoredPositionY'],0.9);
this['panel_4']['moveToResponsive'](0x32a,this['panel_1']['anchoredPositionY'],0.5);
this['panel_5']['moveToResponsive'](0x32a,this['panel_2']['anchoredPositionY'],0.7);
this['panel_6']['moveToResponsive'](0x32a,this['panel_3']['anchoredPositionY'],0.9);
this['returnBtn']['moveToResponsive'](this['returnBtn']['anchoredPositionX'],0x50,0.5);

},'showAnimationUI_2':function(){
var _0x44146f=0x0;
ig['ua']['mobile']&&(_0x44146f=0xa);
this['_isCompletedShowUI']=!0x1;
this['_isCompletedHideUI']=null;
this['diamond']['setAnchoredPosition'](0x14-_0x44146f,-0xb9,'top-left');
this['totalDiamonds']['setAnchoredPosition'](this['diamond']['anchoredPositionX']+this['diamond']['size']['x']+0x32,-0xa5,'top-left');
this['setAnchored']();
this['diamond']['moveToResponsive'](this['diamond']['anchoredPositionX'],0xf,0.3);
this['totalDiamonds']['moveToResponsive'](this['totalDiamonds']['anchoredPositionX'],0x23,0.3);
this['returnBtn']['currentAnim']['alpha']=0x0;
this['panel_1']['show']();
this['panel_2']['show']();
this['panel_3']['show']();
this['panel_4']['show']();
this['panel_5']['show']();
this['panel_6']['show']();
this['setFadeTween'](this['returnBtn'],0x1,0.5,0x0,this['showCompleted']);

},'hideAnimationUI_2':function(){
this['_isCompletedShowUI']=null;
this['_isCompletedHideUI']=!0x1;
this['diamond']['moveToResponsive'](this['diamond']['anchoredPositionX'],-0xb9,0.3);
this['totalDiamonds']['moveToResponsive'](this['totalDiamonds']['anchoredPositionX'],-0xa5,0.3);
this['panel_1']['hide']();
this['panel_2']['hide']();
this['panel_3']['hide']();
this['panel_4']['hide']();
this['panel_5']['hide']();
this['panel_6']['hide']();
this['setFadeTween'](this['returnBtn'],0x0,0.5,0x0,this['hideCompleted']);

},'setAnchored':function(){
this['panel_1']['setAnchoredPosition'](-this['panel_1']['size']['x']-0xa-0x0,1.5*-this['panel_1']['size']['y']-0x1e,'center-middle');
this['panel_2']['setAnchoredPosition'](-this['panel_2']['size']['x']-0xa-0x0,-this['panel_2']['size']['y']/0x2-0x14,'center-middle');
this['panel_3']['setAnchoredPosition'](-this['panel_3']['size']['x']-0xa-0x0,this['panel_3']['size']['y']/0x2-0xa,'center-middle');
this['panel_4']['setAnchoredPosition'](0xa,1.5*-this['panel_4']['size']['y']-0x1e,'center-middle');
this['panel_5']['setAnchoredPosition'](0xa,-this['panel_5']['size']['y']/0x2-0x14,'center-middle');
this['panel_6']['setAnchoredPosition'](0xa,this['panel_6']['size']['y']/0x2-0xa,'center-middle');
this['returnBtn']['setAnchoredPosition'](-this['returnBtn']['size']['x']/0x2,-0x73,'bottom');

},'hideCompleted':function(_0x45fe5a){
_0x45fe5a['kill']();
ig['game']['ShopsController']['_isCompletedShowUI']=null;
ig['game']['ShopsController']['_isCompletedHideUI']=!0x0;

},'showCompleted':function(){
ig['game']['ShopsController']['_isCompletedShowUI']=!0x0;
ig['game']['ShopsController']['_isCompletedHideUI']=null;

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.shop')['requires']('game.entities.scenes.shops.shops-controller')['defines'](function(){
LevelShops={
'entities':[{
'type':'EntityShopsController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.game','game.levels.menu','game.levels.result','game.levels.shop')['defines'](function(){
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
'name':'MJS-Ring-Challenge','version':'1.0.0','frameworkVersion':'1.0.11','sessionData':{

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
'soundRingChallenge':0x1,'musicRingChallenge':0x0,'level':0x1,'score':0x0,'bestScoreRingChallenge':0x0,'totalDiamonds':0x0,'currentRing':0x0,'ringActive':[0x0]
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x123cdb=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x123cdb,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x123cdb);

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

}catch(_0x48de6c){
console['log'](_0x48de6c);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
if(ig['ua']['mobile']){
this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGame,LevelResult,LevelShops]);

}else{
this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGame,LevelResult,LevelShops]);

}if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x53536a){
console['log'](_0x53536a);
console['log']('Loading\x20original\x20levels\x20...');
this['director']['loadLevel'](this['director']['currentLevel']);

}
}else{
this['director']['loadLevel'](this['director']['currentLevel']);

}if(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['spawnEntity'](EntityPointerSelector,0x32,0x32);

}ig['soundHandler']['sfxPlayer']['volume'](this['getSoundVolume']());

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
ig['game']['_isPaused']=!![];
ig['system']['stopRunLoop']['call'](ig['system']);
ig['game']['tweens']['onSystemPause']();
console['log']('Game\x20Paused');

},'resumeGame':function(){
ig['game']['_isPaused']=![];
ig['system']['startRunLoop']['call'](ig['system']);
ig['game']['tweens']['onSystemResume']();
console['log']('Game\x20Resumed');

},'showOverlay':function(_0x45d25e){
for(i=0x0;
i<_0x45d25e['length'];
i++){
if($('#'+_0x45d25e[i]))$('#'+_0x45d25e[i])['show']();
if(document['getElementById'](_0x45d25e[i]))document['getElementById'](_0x45d25e[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x15395c){
for(i=0x0;
i<_0x15395c['length'];
i++){
if($('#'+_0x15395c[i]))$('#'+_0x15395c[i])['hide']();
if(document['getElementById'](_0x15395c[i]))document['getElementById'](_0x15395c[i])['style']['visibility']='hidden';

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
for(var _0x2534e3=0x0;
_0x2534e3<this['entities']['length'];
_0x2534e3++){
if(this['entities'][_0x2534e3]['ignorePause']){
this['entities'][_0x2534e3]['update']();

}
}
},'checkWhilePaused':function(){
var _0x1363e2={

};
for(var _0x26dc20=0x0;
_0x26dc20<this['entities']['length'];
_0x26dc20++){
var _0x150414=this['entities'][_0x26dc20];
if(_0x150414['ignorePause']){
if(_0x150414['type']==ig['Entity']['TYPE']['NONE']&&_0x150414['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x150414['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x5a4115={

},_0x849ba=Math['floor'](_0x150414['pos']['x']/this['cellSize']),_0x1ac0ed=Math['floor'](_0x150414['pos']['y']/this['cellSize']),_0x1589cb=Math['floor']((_0x150414['pos']['x']+_0x150414['size']['x'])/this['cellSize'])+0x1,_0x24afd0=Math['floor']((_0x150414['pos']['y']+_0x150414['size']['y'])/this['cellSize'])+0x1;
for(var _0x34acf3=_0x849ba;
_0x34acf3<_0x1589cb;
_0x34acf3++){
for(var _0x2e77e1=_0x1ac0ed;
_0x2e77e1<_0x24afd0;
_0x2e77e1++){
if(!_0x1363e2[_0x34acf3]){
_0x1363e2[_0x34acf3]={

};
_0x1363e2[_0x34acf3][_0x2e77e1]=[_0x150414];

}else if(!_0x1363e2[_0x34acf3][_0x2e77e1]){
_0x1363e2[_0x34acf3][_0x2e77e1]=[_0x150414];

}else{
var _0x32fdc6=_0x1363e2[_0x34acf3][_0x2e77e1];
for(var _0x2b0b0b=0x0;
_0x2b0b0b<_0x32fdc6['length'];
_0x2b0b0b++){
if(_0x150414['touches'](_0x32fdc6[_0x2b0b0b])&&!_0x5a4115[_0x32fdc6[_0x2b0b0b]['id']]){
_0x5a4115[_0x32fdc6[_0x2b0b0b]['id']]=!![];
ig['Entity']['checkPair'](_0x150414,_0x32fdc6[_0x2b0b0b]);

}
}_0x32fdc6['push'](_0x150414);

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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#'+_['___']+_['___']+_['___']+_['___']+_['___']+_['___']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x203e3b,_0x8617e,_0x4026fb){
var _0x23a625=_0x203e3b['canvas'];
_0x203e3b['clearRect'](0x0,0x0,_0x8617e,_0x4026fb);
_0x23a625['style']['display']='none';
_0x23a625['offsetHeight'];
_0x23a625['style']['display']='inherit';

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
},'debugCL':function(_0x276088){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x276088);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x276088);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x276088);

}this['debugLine']++;

}console['log'](_0x276088);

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
},'setSoundVolume':function(_0x278844){
ig['game']['save']('soundRingChallenge',_0x278844);

},'getSoundVolume':function(){
var _0x15fe1e=ig['game']['load']('soundRingChallenge');
if(_0x15fe1e==null)_0x15fe1e=0x1;
return _0x15fe1e;

},'setMusicVolume':function(_0x46679d){
ig['game']['save']('musicRingChallenge',_0x46679d);

},'getMusicVolume':function(){
var _0x82d4e1=ig['game']['load']('musicRingChallenge');
if(_0x82d4e1==null)_0x82d4e1=0x1;
return _0x82d4e1;

},'setCurrentRing':function(_0x385898){
ig['game']['save']('currentRing',_0x385898);

},'getCurrentRing':function(){
var _0x1bb256=ig['game']['load']('currentRing');
if(_0x1bb256==null)_0x1bb256=0x0;
return _0x1bb256;

},'setRingActive':function(_0x5ae309){
ig['game']['save']('ringActive',_0x5ae309);

},'getRingActive':function(){
var _0xb63c8a=ig['game']['load']('ringActive');
if(_0xb63c8a==null)_0xb63c8a=0x0;
return _0xb63c8a;

},'setStartTutorial':function(_0x597dde){
ig['game']['save']('tutorial',_0x597dde);

},'getStartTutorial':function(){
var _0x3f6552=ig['game']['load']('tutorial');
if(_0x3f6552==null)_0x3f6552=0x1;
return _0x3f6552;

},'setBestScore':function(_0x2ae0c9){
ig['game']['save']('bestScoreRingChallenge',_0x2ae0c9);

},'getBestScore':function(){
var _0x13b1a1=ig['game']['load']('bestScoreRingChallenge');
if(_0x13b1a1==null)_0x13b1a1=0x0;
return _0x13b1a1;

},'setTotalDiamonds':function(_0x1abb3e){
ig['game']['save']('totalDiamondsRingChallenge',_0x1abb3e);

},'getTotalDiamonds':function(){
var _0x15cd76=ig['game']['load']('totalDiamondsRingChallenge');
if(_0x15cd76==null)_0x15cd76=0x0;
return _0x15cd76;

},'setCurrentColor':function(_0x3373df){
ig['game']['save']('currentColorRingChallenge',_0x3373df);

},'getCurrentColor':function(){
var _0x494d95=ig['game']['load']('currentColorRingChallenge');
if(_0x494d95==null)_0x494d95=0x0;
return _0x494d95;

}
});
ig['domHandler']=null;
ig['domHandler']=new ig['DomHandler']();
ig['domHandler']['forcedDeviceDetection']();
ig['domHandler']['forcedDeviceRotation']();
ig['apiHandler']=new ig['ApiHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x6ebcf=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x6ebcf,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x6ebcf,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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

