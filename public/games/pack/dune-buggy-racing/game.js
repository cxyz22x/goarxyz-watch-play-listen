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
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','Score':'Score','Time':'Time','Best':'Best','GameOver':'Game\x20Over'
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
'Enabled':!0x1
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
var _0x42aeb7=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x81f9d0=_0x42aeb7['MobileAdInGamePreroll'],_0x3e491a=_0x81f9d0+_0x42aeb7['MobileAdInGamePreroll2'],_0x42aeb7=_0x3e491a+_0x42aeb7['MobileAdInGamePreroll3'],_0x42cfde=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x42cfde),_0x42cfde<=_0x81f9d0?this['selectedOverlayName']='MobileAdInGamePreroll':_0x42cfde<=_0x3e491a?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x42cfde<=_0x42aeb7&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x93edd8){
var _0x4df67e=_0x93edd8,_0x13750a=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x4df67e+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x4df67e--,0x0>_0x4df67e&&(clearInterval(_0x13750a),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x234323=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x308464=_0x234323['MobileAdInGameHeader'],_0x1c3d18=_0x308464+_0x234323['MobileAdInGameHeader2'],_0x234323=_0x1c3d18+_0x234323['MobileAdInGameHeader3'],_0x38b28c=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x38b28c),_0x38b28c<=_0x308464?this['selectedOverlayName']='MobileAdInGameHeader':_0x38b28c<=_0x1c3d18?this['selectedOverlayName']='MobileAdInGameHeader2':_0x38b28c<=_0x234323&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x21d58a){
var _0x3eef95=setInterval(function(){
_0x21d58a--,0x0>_0x21d58a&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x3eef95));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x4241e4=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x5ae36f=_0x4241e4['MobileAdInGameFooter'],_0xe5f7a=_0x5ae36f+_0x4241e4['MobileAdInGameFooter2'],_0x4241e4=_0xe5f7a+_0x4241e4['MobileAdInGameFooter3'],_0x2b6c6b=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2b6c6b),_0x2b6c6b<=_0x5ae36f?this['selectedOverlayName']='MobileAdInGameFooter':_0x2b6c6b<=_0xe5f7a?this['selectedOverlayName']='MobileAdInGameFooter2':_0x2b6c6b<=_0x4241e4&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x56a889){
var _0xc636f6=setInterval(function(){
_0x56a889--,0x0>_0x56a889&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0xc636f6));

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
var _0x412bcc=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x24cc6e=_0x412bcc['MobileAdInGameEnd'],_0x3db22f=_0x24cc6e+_0x412bcc['MobileAdInGameEnd2'],_0x412bcc=_0x3db22f+_0x412bcc['MobileAdInGameEnd3'],_0x40f3f3=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x40f3f3),_0x40f3f3<=_0x24cc6e?this['selectedOverlayName']='MobileAdInGameEnd':_0x40f3f3<=_0x3db22f?this['selectedOverlayName']='MobileAdInGameEnd2':_0x40f3f3<=_0x412bcc&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x258f80){
var _0x4851c5=_0x258f80,_0xca7c1c=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x4851c5+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x4851c5--,0x0>_0x4851c5&&(clearInterval(_0xca7c1c),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x10aa29,_0x23536a){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x10aa29['document']?_0x23536a(_0x10aa29,!0x0):function(_0x135134){
if(!_0x135134['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x23536a(_0x135134);

}:_0x23536a(_0x10aa29);

}('undefined'!=typeof window?window:this,function(_0x270f3e,_0x496784){
function _0x1bee9d(_0x47078f,_0x32fcee){
_0x32fcee=_0x32fcee||_0x353e32;
var _0x432db4=_0x32fcee['createElement']('script');
_0x432db4['text']=_0x47078f,_0x32fcee['head']['appendChild'](_0x432db4)['parentNode']['removeChild'](_0x432db4);

}function _0x214174(_0xae13d0){
var _0xf4ea02=!!_0xae13d0&&'length'in _0xae13d0&&_0xae13d0['length'],_0x434405=_0x205256['type'](_0xae13d0);
return'function'!==_0x434405&&!_0x205256['isWindow'](_0xae13d0)&&('array'===_0x434405||0x0===_0xf4ea02||'number'==typeof _0xf4ea02&&0x0<_0xf4ea02&&_0xf4ea02-0x1 in _0xae13d0);

}function _0x31c386(_0x5ee7f9,_0x5067cf){
return _0x5ee7f9['nodeName']&&_0x5ee7f9['nodeName']['toLowerCase']()===_0x5067cf['toLowerCase']();

}function _0x438cc6(_0x25370c,_0x3a37fb,_0x1f81e9){
return _0x205256['isFunction'](_0x3a37fb)?_0x205256['grep'](_0x25370c,function(_0x43f961,_0x4e2ad9){
return!!_0x3a37fb['call'](_0x43f961,_0x4e2ad9,_0x43f961)!==_0x1f81e9;

}):_0x3a37fb['nodeType']?_0x205256['grep'](_0x25370c,function(_0x2c5371){
return _0x2c5371===_0x3a37fb!==_0x1f81e9;

}):'string'!=typeof _0x3a37fb?_0x205256['grep'](_0x25370c,function(_0x141464){
return-0x1<_0x4c2272['call'](_0x3a37fb,_0x141464)!==_0x1f81e9;

}):_0x5773ae['test'](_0x3a37fb)?_0x205256['filter'](_0x3a37fb,_0x25370c,_0x1f81e9):(_0x3a37fb=_0x205256['filter'](_0x3a37fb,_0x25370c),_0x205256['grep'](_0x25370c,function(_0x4500c2){
return-0x1<_0x4c2272['call'](_0x3a37fb,_0x4500c2)!==_0x1f81e9&&0x1===_0x4500c2['nodeType'];

}));

}function _0x509f40(_0xc8c049,_0x514fd3){
for(;
(_0xc8c049=_0xc8c049[_0x514fd3])&&0x1!==_0xc8c049['nodeType'];
);
return _0xc8c049;

}function _0x367ce0(_0x4b3f17){
return _0x4b3f17;

}function _0x1c6da0(_0x2f0c01){
throw _0x2f0c01;

}function _0x192660(_0xf2bd24,_0x178940,_0x4ae1f7,_0x37ec26){
var _0x2944a9;
try{
_0xf2bd24&&_0x205256['isFunction'](_0x2944a9=_0xf2bd24['promise'])?_0x2944a9['call'](_0xf2bd24)['done'](_0x178940)['fail'](_0x4ae1f7):_0xf2bd24&&_0x205256['isFunction'](_0x2944a9=_0xf2bd24['then'])?_0x2944a9['call'](_0xf2bd24,_0x178940,_0x4ae1f7):_0x178940['apply'](void 0x0,[_0xf2bd24]['slice'](_0x37ec26));

}catch(_0x522312){
_0x4ae1f7['apply'](void 0x0,[_0x522312]);

}
}function _0x509076(){
_0x353e32['removeEventListener']('DOMContentLoaded',_0x509076),_0x270f3e['removeEventListener']('load',_0x509076),_0x205256['ready']();

}function _0x9e2000(){
this['expando']=_0x205256['expando']+_0x9e2000['uid']++;

}function _0x1d8283(_0x23854c,_0x1fefea,_0x56d6fc){
var _0x31142f;
if(void 0x0===_0x56d6fc&&0x1===_0x23854c['nodeType']){
if(_0x31142f='data-'+_0x1fefea['replace'](_0x3818ac,'-$&')['toLowerCase'](),_0x56d6fc=_0x23854c['getAttribute'](_0x31142f),'string'==typeof _0x56d6fc){
try{
_0x56d6fc='true'===_0x56d6fc||'false'!==_0x56d6fc&&('null'===_0x56d6fc?null:_0x56d6fc===+_0x56d6fc+''?+_0x56d6fc:_0x522b5f['test'](_0x56d6fc)?JSON['parse'](_0x56d6fc):_0x56d6fc);

}catch(_0xf5e29e){

}_0x130143['set'](_0x23854c,_0x1fefea,_0x56d6fc);

}else _0x56d6fc=void 0x0;

}return _0x56d6fc;

}function _0x2e52ef(_0x28fc51,_0x21013d,_0x13f7ee,_0x767834){
var _0x561149,_0x359705=0x1,_0x50660c=0x14,_0x51ad19=_0x767834?function(){
return _0x767834['cur']();

}:function(){
return _0x205256['css'](_0x28fc51,_0x21013d,'');

},_0x88bbd1=_0x51ad19(),_0x4b1791=_0x13f7ee&&_0x13f7ee[0x3]||(_0x205256['cssNumber'][_0x21013d]?'':'px'),_0x46a7a9=(_0x205256['cssNumber'][_0x21013d]||'px'!==_0x4b1791&&+_0x88bbd1)&&_0x454932['exec'](_0x205256['css'](_0x28fc51,_0x21013d));
if(_0x46a7a9&&_0x46a7a9[0x3]!==_0x4b1791){
_0x4b1791=_0x4b1791||_0x46a7a9[0x3],_0x13f7ee=_0x13f7ee||[],_0x46a7a9=+_0x88bbd1||0x1;
do _0x359705=_0x359705||'.5',_0x46a7a9/=_0x359705,_0x205256['style'](_0x28fc51,_0x21013d,_0x46a7a9+_0x4b1791);
while(_0x359705!==(_0x359705=_0x51ad19()/_0x88bbd1)&&0x1!==_0x359705&&--_0x50660c);

}return _0x13f7ee&&(_0x46a7a9=+_0x46a7a9||+_0x88bbd1||0x0,_0x561149=_0x13f7ee[0x1]?_0x46a7a9+(_0x13f7ee[0x1]+0x1)*_0x13f7ee[0x2]:+_0x13f7ee[0x2],_0x767834&&(_0x767834['unit']=_0x4b1791,_0x767834['start']=_0x46a7a9,_0x767834['end']=_0x561149)),_0x561149;

}function _0x1fbd3a(_0x34b9e9,_0x6c92a0){
for(var _0x4938a0,_0x27186d,_0xf3b0ae=[],_0xb4b40b=0x0,_0x381ce8=_0x34b9e9['length'];
_0xb4b40b<_0x381ce8;
_0xb4b40b++)if(_0x27186d=_0x34b9e9[_0xb4b40b],_0x27186d['style']){
if(_0x4938a0=_0x27186d['style']['display'],_0x6c92a0){
if('none'===_0x4938a0&&(_0xf3b0ae[_0xb4b40b]=_0x869c51['get'](_0x27186d,'display')||null,_0xf3b0ae[_0xb4b40b]||(_0x27186d['style']['display']='')),''===_0x27186d['style']['display']&&_0x34d0b6(_0x27186d)){
_0x4938a0=_0xf3b0ae;
var _0x4110e6=_0xb4b40b,_0x410277,_0x43efcd=void 0x0;
_0x410277=_0x27186d['ownerDocument'];
var _0xea2b49=_0x27186d['nodeName'];
_0x410277=(_0x27186d=_0x3b9d42[_0xea2b49])?_0x27186d:(_0x43efcd=_0x410277['body']['appendChild'](_0x410277['createElement'](_0xea2b49)),_0x27186d=_0x205256['css'](_0x43efcd,'display'),_0x43efcd['parentNode']['removeChild'](_0x43efcd),'none'===_0x27186d&&(_0x27186d='block'),_0x3b9d42[_0xea2b49]=_0x27186d,_0x27186d),_0x4938a0[_0x4110e6]=_0x410277;

}
}else'none'!==_0x4938a0&&(_0xf3b0ae[_0xb4b40b]='none',_0x869c51['set'](_0x27186d,'display',_0x4938a0));

}for(_0xb4b40b=0x0;
_0xb4b40b<_0x381ce8;
_0xb4b40b++)null!=_0xf3b0ae[_0xb4b40b]&&(_0x34b9e9[_0xb4b40b]['style']['display']=_0xf3b0ae[_0xb4b40b]);
return _0x34b9e9;

}function _0x4526fe(_0x52d50f,_0x5af009){
var _0x58a02a;
return _0x58a02a='undefined'!=typeof _0x52d50f['getElementsByTagName']?_0x52d50f['getElementsByTagName'](_0x5af009||'*'):'undefined'!=typeof _0x52d50f['querySelectorAll']?_0x52d50f['querySelectorAll'](_0x5af009||'*'):[],void 0x0===_0x5af009||_0x5af009&&_0x31c386(_0x52d50f,_0x5af009)?_0x205256['merge']([_0x52d50f],_0x58a02a):_0x58a02a;

}function _0x235d7b(_0x5c6fc2,_0x162ca6){
for(var _0x400554=0x0,_0x370d20=_0x5c6fc2['length'];
_0x400554<_0x370d20;
_0x400554++)_0x869c51['set'](_0x5c6fc2[_0x400554],'globalEval',!_0x162ca6||_0x869c51['get'](_0x162ca6[_0x400554],'globalEval'));

}function _0x5d5251(_0x115dc5,_0x2449c9,_0x165e90,_0x3af50c,_0x5131af){
for(var _0x1262da,_0x53e95b,_0x10f2ca,_0xa7b62e,_0x392528=_0x2449c9['createDocumentFragment'](),_0x1e1d3f=[],_0x532930=0x0,_0x154673=_0x115dc5['length'];
_0x532930<_0x154673;
_0x532930++)if(_0x1262da=_0x115dc5[_0x532930],_0x1262da||0x0===_0x1262da){
if('object'===_0x205256['type'](_0x1262da))_0x205256['merge'](_0x1e1d3f,_0x1262da['nodeType']?[_0x1262da]:_0x1262da);
else{
if(_0x241928['test'](_0x1262da)){
_0x53e95b=_0x53e95b||_0x392528['appendChild'](_0x2449c9['createElement']('div')),_0x10f2ca=(_0x53de92['exec'](_0x1262da)||['',''])[0x1]['toLowerCase'](),_0x10f2ca=_0x4f8378[_0x10f2ca]||_0x4f8378['_default'],_0x53e95b['innerHTML']=_0x10f2ca[0x1]+_0x205256['htmlPrefilter'](_0x1262da)+_0x10f2ca[0x2];
for(_0x10f2ca=_0x10f2ca[0x0];
_0x10f2ca--;
)_0x53e95b=_0x53e95b['lastChild'];
_0x205256['merge'](_0x1e1d3f,_0x53e95b['childNodes']),_0x53e95b=_0x392528['firstChild'],_0x53e95b['textContent']='';

}else _0x1e1d3f['push'](_0x2449c9['createTextNode'](_0x1262da));

}
}_0x392528['textContent']='';
for(_0x532930=0x0;
_0x1262da=_0x1e1d3f[_0x532930++];
)if(_0x3af50c&&-0x1<_0x205256['inArray'](_0x1262da,_0x3af50c))_0x5131af&&_0x5131af['push'](_0x1262da);
else{
if(_0xa7b62e=_0x205256['contains'](_0x1262da['ownerDocument'],_0x1262da),_0x53e95b=_0x4526fe(_0x392528['appendChild'](_0x1262da),'script'),_0xa7b62e&&_0x235d7b(_0x53e95b),_0x165e90){
for(_0x10f2ca=0x0;
_0x1262da=_0x53e95b[_0x10f2ca++];
)_0x57be2e['test'](_0x1262da['type']||'')&&_0x165e90['push'](_0x1262da);

}
}return _0x392528;

}function _0x3435bb(){
return!0x0;

}function _0x4b4b35(){
return!0x1;

}function _0x2b54f2(){
try{
return _0x353e32['activeElement'];

}catch(_0x3186ec){

}
}function _0x283618(_0x2ff1aa,_0x48b460,_0x372c89,_0x5b68a1,_0x59e05e,_0x41ad7e){
var _0x3267a1,_0x200402;
if('object'==typeof _0x48b460){
'string'!=typeof _0x372c89&&(_0x5b68a1=_0x5b68a1||_0x372c89,_0x372c89=void 0x0);
for(_0x200402 in _0x48b460)_0x283618(_0x2ff1aa,_0x200402,_0x372c89,_0x5b68a1,_0x48b460[_0x200402],_0x41ad7e);
return _0x2ff1aa;

}if(null==_0x5b68a1&&null==_0x59e05e?(_0x59e05e=_0x372c89,_0x5b68a1=_0x372c89=void 0x0):null==_0x59e05e&&('string'==typeof _0x372c89?(_0x59e05e=_0x5b68a1,_0x5b68a1=void 0x0):(_0x59e05e=_0x5b68a1,_0x5b68a1=_0x372c89,_0x372c89=void 0x0)),!0x1===_0x59e05e)_0x59e05e=_0x4b4b35;
else{
if(!_0x59e05e)return _0x2ff1aa;

}return 0x1===_0x41ad7e&&(_0x3267a1=_0x59e05e,_0x59e05e=function(_0x52d9c0){
return _0x205256()['off'](_0x52d9c0),_0x3267a1['apply'](this,arguments);

},_0x59e05e['guid']=_0x3267a1['guid']||(_0x3267a1['guid']=_0x205256['guid']++)),_0x2ff1aa['each'](function(){
_0x205256['event']['add'](this,_0x48b460,_0x59e05e,_0x5b68a1,_0x372c89);

});

}function _0x3cea81(_0x3aef5c,_0x28aa77){
return _0x31c386(_0x3aef5c,'table')&&_0x31c386(0xb!==_0x28aa77['nodeType']?_0x28aa77:_0x28aa77['firstChild'],'tr')?_0x205256('>tbody',_0x3aef5c)[0x0]||_0x3aef5c:_0x3aef5c;

}function _0x10a8a2(_0x3089c3){
return _0x3089c3['type']=(null!==_0x3089c3['getAttribute']('type'))+'/'+_0x3089c3['type'],_0x3089c3;

}function _0x250dae(_0x174df1){
var _0xfdee88=_0x3065aa['exec'](_0x174df1['type']);
return _0xfdee88?_0x174df1['type']=_0xfdee88[0x1]:_0x174df1['removeAttribute']('type'),_0x174df1;

}function _0xa18b2c(_0x49b522,_0x4cf76d){
var _0x212948,_0xec2c14,_0x449205,_0x3d7e6a,_0x495032,_0x577d0d;
if(0x1===_0x4cf76d['nodeType']){
if(_0x869c51['hasData'](_0x49b522)&&(_0x212948=_0x869c51['access'](_0x49b522),_0xec2c14=_0x869c51['set'](_0x4cf76d,_0x212948),_0x577d0d=_0x212948['events']))for(_0x449205 in(delete _0xec2c14['handle'],_0xec2c14['events']={

},_0x577d0d)){
_0x212948=0x0;
for(_0xec2c14=_0x577d0d[_0x449205]['length'];
_0x212948<_0xec2c14;
_0x212948++)_0x205256['event']['add'](_0x4cf76d,_0x449205,_0x577d0d[_0x449205][_0x212948]);

}_0x130143['hasData'](_0x49b522)&&(_0x3d7e6a=_0x130143['access'](_0x49b522),_0x495032=_0x205256['extend']({

},_0x3d7e6a),_0x130143['set'](_0x4cf76d,_0x495032));

}
}function _0x295d40(_0x5b8a4b,_0x9b2f53,_0x55fe9e,_0x330c83){
_0x9b2f53=_0x1ff576['apply']([],_0x9b2f53);
var _0x38a51c,_0x15521f,_0x471892,_0x2472ad,_0x4302d2=0x0,_0x4ffc04=_0x5b8a4b['length'],_0x315e19=_0x4ffc04-0x1,_0x269fca=_0x9b2f53[0x0],_0x5f4a05=_0x205256['isFunction'](_0x269fca);
if(_0x5f4a05||0x1<_0x4ffc04&&'string'==typeof _0x269fca&&!_0x75e72f['checkClone']&&_0xa56278['test'](_0x269fca))return _0x5b8a4b['each'](function(_0x3ab6ae){
var _0x598ff1=_0x5b8a4b['eq'](_0x3ab6ae);
_0x5f4a05&&(_0x9b2f53[0x0]=_0x269fca['call'](this,_0x3ab6ae,_0x598ff1['html']())),_0x295d40(_0x598ff1,_0x9b2f53,_0x55fe9e,_0x330c83);

});
if(_0x4ffc04&&(_0x38a51c=_0x5d5251(_0x9b2f53,_0x5b8a4b[0x0]['ownerDocument'],!0x1,_0x5b8a4b,_0x330c83),_0x15521f=_0x38a51c['firstChild'],0x1===_0x38a51c['childNodes']['length']&&(_0x38a51c=_0x15521f),_0x15521f||_0x330c83)){
_0x15521f=_0x205256['map'](_0x4526fe(_0x38a51c,'script'),_0x10a8a2);
for(_0x471892=_0x15521f['length'];
_0x4302d2<_0x4ffc04;
_0x4302d2++)_0x2472ad=_0x38a51c,_0x4302d2!==_0x315e19&&(_0x2472ad=_0x205256['clone'](_0x2472ad,!0x0,!0x0),_0x471892&&_0x205256['merge'](_0x15521f,_0x4526fe(_0x2472ad,'script'))),_0x55fe9e['call'](_0x5b8a4b[_0x4302d2],_0x2472ad,_0x4302d2);
if(_0x471892){
_0x38a51c=_0x15521f[_0x15521f['length']-0x1]['ownerDocument'],_0x205256['map'](_0x15521f,_0x250dae);
for(_0x4302d2=0x0;
_0x4302d2<_0x471892;
_0x4302d2++)_0x2472ad=_0x15521f[_0x4302d2],_0x57be2e['test'](_0x2472ad['type']||'')&&!_0x869c51['access'](_0x2472ad,'globalEval')&&_0x205256['contains'](_0x38a51c,_0x2472ad)&&(_0x2472ad['src']?_0x205256['_evalUrl']&&_0x205256['_evalUrl'](_0x2472ad['src']):_0x1bee9d(_0x2472ad['textContent']['replace'](_0x2b7002,''),_0x38a51c));

}
}return _0x5b8a4b;

}function _0x250227(_0x18b5d9,_0x57a922,_0x1ce6f1){
for(var _0x39c793=_0x57a922?_0x205256['filter'](_0x57a922,_0x18b5d9):_0x18b5d9,_0x14b1b0=0x0;
null!=(_0x57a922=_0x39c793[_0x14b1b0]);
_0x14b1b0++)_0x1ce6f1||0x1!==_0x57a922['nodeType']||_0x205256['cleanData'](_0x4526fe(_0x57a922)),_0x57a922['parentNode']&&(_0x1ce6f1&&_0x205256['contains'](_0x57a922['ownerDocument'],_0x57a922)&&_0x235d7b(_0x4526fe(_0x57a922,'script')),_0x57a922['parentNode']['removeChild'](_0x57a922));
return _0x18b5d9;

}function _0x39b453(_0x25a701,_0x4dc0eb,_0x434dba){
var _0x46fbd0,_0x23dfeb,_0x27ed03,_0x3c25f6,_0x323e49=_0x25a701['style'];
return _0x434dba=_0x434dba||_0x280588(_0x25a701),_0x434dba&&(_0x3c25f6=_0x434dba['getPropertyValue'](_0x4dc0eb)||_0x434dba[_0x4dc0eb],''!==_0x3c25f6||_0x205256['contains'](_0x25a701['ownerDocument'],_0x25a701)||(_0x3c25f6=_0x205256['style'](_0x25a701,_0x4dc0eb)),!_0x75e72f['pixelMarginRight']()&&_0x29dada['test'](_0x3c25f6)&&_0x4731b5['test'](_0x4dc0eb)&&(_0x46fbd0=_0x323e49['width'],_0x23dfeb=_0x323e49['minWidth'],_0x27ed03=_0x323e49['maxWidth'],_0x323e49['minWidth']=_0x323e49['maxWidth']=_0x323e49['width']=_0x3c25f6,_0x3c25f6=_0x434dba['width'],_0x323e49['width']=_0x46fbd0,_0x323e49['minWidth']=_0x23dfeb,_0x323e49['maxWidth']=_0x27ed03)),void 0x0!==_0x3c25f6?_0x3c25f6+'':_0x3c25f6;

}function _0x2908d4(_0x2dd151,_0x1c5b10){
return{
'get':function(){
return _0x2dd151()?void delete this['get']:(this['get']=_0x1c5b10)['apply'](this,arguments);

}
};

}function _0x4eb977(_0x4dcabb){
var _0x38d524=_0x205256['cssProps'][_0x4dcabb];
if(!_0x38d524){
var _0x38d524=_0x205256['cssProps'],_0x5cdcea;
_0x5c7769:if(_0x5cdcea=_0x4dcabb,!(_0x5cdcea in _0x2b1195)){
for(var _0x2a4b5c=_0x5cdcea[0x0]['toUpperCase']()+_0x5cdcea['slice'](0x1),_0x1cc9ec=_0x3aa0af['length'];
_0x1cc9ec--;
)if(_0x5cdcea=_0x3aa0af[_0x1cc9ec]+_0x2a4b5c,_0x5cdcea in _0x2b1195)break _0x5c7769;
_0x5cdcea=void 0x0;

}_0x38d524=_0x38d524[_0x4dcabb]=_0x5cdcea||_0x4dcabb;

}return _0x38d524;

}function _0x87ce6c(_0x28e658,_0x9e44ad,_0x5e635b){
return(_0x28e658=_0x454932['exec'](_0x9e44ad))?Math['max'](0x0,_0x28e658[0x2]-(_0x5e635b||0x0))+(_0x28e658[0x3]||'px'):_0x9e44ad;

}function _0x1cc31a(_0xbc5e89,_0x3869d6,_0x16c0af,_0x35fde7,_0x285b28){
var _0x3989dd=0x0;
for(_0x3869d6=_0x16c0af===(_0x35fde7?'border':'content')?0x4:'width'===_0x3869d6?0x1:0x0;
0x4>_0x3869d6;
_0x3869d6+=0x2)'margin'===_0x16c0af&&(_0x3989dd+=_0x205256['css'](_0xbc5e89,_0x16c0af+_0x27c8b3[_0x3869d6],!0x0,_0x285b28)),_0x35fde7?('content'===_0x16c0af&&(_0x3989dd-=_0x205256['css'](_0xbc5e89,'padding'+_0x27c8b3[_0x3869d6],!0x0,_0x285b28)),'margin'!==_0x16c0af&&(_0x3989dd-=_0x205256['css'](_0xbc5e89,'border'+_0x27c8b3[_0x3869d6]+'Width',!0x0,_0x285b28))):(_0x3989dd+=_0x205256['css'](_0xbc5e89,'padding'+_0x27c8b3[_0x3869d6],!0x0,_0x285b28),'padding'!==_0x16c0af&&(_0x3989dd+=_0x205256['css'](_0xbc5e89,'border'+_0x27c8b3[_0x3869d6]+'Width',!0x0,_0x285b28)));
return _0x3989dd;

}function _0x217a4a(_0x270201,_0x33fc68,_0x143185){
var _0x58d959,_0x5d9092=_0x280588(_0x270201),_0x137d8e=_0x39b453(_0x270201,_0x33fc68,_0x5d9092),_0x33cb58='border-box'===_0x205256['css'](_0x270201,'boxSizing',!0x1,_0x5d9092);
return _0x29dada['test'](_0x137d8e)?_0x137d8e:(_0x58d959=_0x33cb58&&(_0x75e72f['boxSizingReliable']()||_0x137d8e===_0x270201['style'][_0x33fc68]),'auto'===_0x137d8e&&(_0x137d8e=_0x270201['offset'+_0x33fc68[0x0]['toUpperCase']()+_0x33fc68['slice'](0x1)]),_0x137d8e=parseFloat(_0x137d8e)||0x0,_0x137d8e+_0x1cc31a(_0x270201,_0x33fc68,_0x143185||(_0x33cb58?'border':'content'),_0x58d959,_0x5d9092)+'px');

}function _0x17adee(_0x58fa3c,_0x5ba970,_0x5e19e1,_0x266fa8,_0x28b240){
return new _0x17adee['prototype']['init'](_0x58fa3c,_0x5ba970,_0x5e19e1,_0x266fa8,_0x28b240);

}function _0x470ac9(){
_0x11d155&&(!0x1===_0x353e32['hidden']&&_0x270f3e['requestAnimationFrame']?_0x270f3e['requestAnimationFrame'](_0x470ac9):_0x270f3e['setTimeout'](_0x470ac9,_0x205256['fx']['interval']),_0x205256['fx']['tick']());

}function _0x58f3d1(){
return _0x270f3e['setTimeout'](function(){
_0x89c04f=void 0x0;

}),_0x89c04f=_0x205256['now']();

}function _0x12e7f4(_0x2386c3,_0x5771f9){
var _0x44894b,_0x8dd4d3=0x0,_0x54d275={
'height':_0x2386c3
};
for(_0x5771f9=_0x5771f9?0x1:0x0;
0x4>_0x8dd4d3;
_0x8dd4d3+=0x2-_0x5771f9)_0x44894b=_0x27c8b3[_0x8dd4d3],_0x54d275['margin'+_0x44894b]=_0x54d275['padding'+_0x44894b]=_0x2386c3;
return _0x5771f9&&(_0x54d275['opacity']=_0x54d275['width']=_0x2386c3),_0x54d275;

}function _0x3e4619(_0x483e3c,_0x5c7369,_0x440ac0){
for(var _0x13dbaf,_0x26b561=(_0x152b0d['tweeners'][_0x5c7369]||[])['concat'](_0x152b0d['tweeners']['*']),_0x3b8b43=0x0,_0x1f36be=_0x26b561['length'];
_0x3b8b43<_0x1f36be;
_0x3b8b43++)if(_0x13dbaf=_0x26b561[_0x3b8b43]['call'](_0x440ac0,_0x5c7369,_0x483e3c))return _0x13dbaf;

}function _0x152b0d(_0x4050a5,_0x3afdb3,_0xa78bff){
var _0x31faef,_0x1d77a2,_0x2623d0=0x0,_0x7623b2=_0x152b0d['prefilters']['length'],_0x39e015=_0x205256['Deferred']()['always'](function(){
delete _0x13abbe['elem'];

}),_0x13abbe=function(){
if(_0x1d77a2)return!0x1;
for(var _0x4b522f=_0x89c04f||_0x58f3d1(),_0x4b522f=Math['max'](0x0,_0x856b2d['startTime']+_0x856b2d['duration']-_0x4b522f),_0x1410c9=0x1-(_0x4b522f/_0x856b2d['duration']||0x0),_0x6782b2=0x0,_0x1db6f8=_0x856b2d['tweens']['length'];
_0x6782b2<_0x1db6f8;
_0x6782b2++)_0x856b2d['tweens'][_0x6782b2]['run'](_0x1410c9);
return _0x39e015['notifyWith'](_0x4050a5,[_0x856b2d,_0x1410c9,_0x4b522f]),0x1>_0x1410c9&&_0x1db6f8?_0x4b522f:(_0x1db6f8||_0x39e015['notifyWith'](_0x4050a5,[_0x856b2d,0x1,0x0]),_0x39e015['resolveWith'](_0x4050a5,[_0x856b2d]),!0x1);

},_0x856b2d=_0x39e015['promise']({
'elem':_0x4050a5,'props':_0x205256['extend']({

},_0x3afdb3),'opts':_0x205256['extend'](!0x0,{
'specialEasing':{

},'easing':_0x205256['easing']['_default']
},_0xa78bff),'originalProperties':_0x3afdb3,'originalOptions':_0xa78bff,'startTime':_0x89c04f||_0x58f3d1(),'duration':_0xa78bff['duration'],'tweens':[],'createTween':function(_0x186cb2,_0x3a62ad){
var _0x4855e3=_0x205256['Tween'](_0x4050a5,_0x856b2d['opts'],_0x186cb2,_0x3a62ad,_0x856b2d['opts']['specialEasing'][_0x186cb2]||_0x856b2d['opts']['easing']);
return _0x856b2d['tweens']['push'](_0x4855e3),_0x4855e3;

},'stop':function(_0x629cd2){
var _0x229638=0x0,_0xe4e7c4=_0x629cd2?_0x856b2d['tweens']['length']:0x0;
if(_0x1d77a2)return this;
for(_0x1d77a2=!0x0;
_0x229638<_0xe4e7c4;
_0x229638++)_0x856b2d['tweens'][_0x229638]['run'](0x1);
return _0x629cd2?(_0x39e015['notifyWith'](_0x4050a5,[_0x856b2d,0x1,0x0]),_0x39e015['resolveWith'](_0x4050a5,[_0x856b2d,_0x629cd2])):_0x39e015['rejectWith'](_0x4050a5,[_0x856b2d,_0x629cd2]),this;

}
});
_0x3afdb3=_0x856b2d['props'],_0xa78bff=_0x856b2d['opts']['specialEasing'];
var _0x58d7df,_0x4aabf2,_0x4071d3,_0x40f1c8;
for(_0x31faef in _0x3afdb3)if(_0x58d7df=_0x205256['camelCase'](_0x31faef),_0x4aabf2=_0xa78bff[_0x58d7df],_0x4071d3=_0x3afdb3[_0x31faef],Array['isArray'](_0x4071d3)&&(_0x4aabf2=_0x4071d3[0x1],_0x4071d3=_0x3afdb3[_0x31faef]=_0x4071d3[0x0]),_0x31faef!==_0x58d7df&&(_0x3afdb3[_0x58d7df]=_0x4071d3,delete _0x3afdb3[_0x31faef]),_0x40f1c8=_0x205256['cssHooks'][_0x58d7df],_0x40f1c8&&'expand'in _0x40f1c8){
for(_0x31faef in(_0x4071d3=_0x40f1c8['expand'](_0x4071d3),delete _0x3afdb3[_0x58d7df],_0x4071d3))_0x31faef in _0x3afdb3||(_0x3afdb3[_0x31faef]=_0x4071d3[_0x31faef],_0xa78bff[_0x31faef]=_0x4aabf2);

}else _0xa78bff[_0x58d7df]=_0x4aabf2;
for(;
_0x2623d0<_0x7623b2;
_0x2623d0++)if(_0x31faef=_0x152b0d['prefilters'][_0x2623d0]['call'](_0x856b2d,_0x4050a5,_0x3afdb3,_0x856b2d['opts']))return _0x205256['isFunction'](_0x31faef['stop'])&&(_0x205256['_queueHooks'](_0x856b2d['elem'],_0x856b2d['opts']['queue'])['stop']=_0x205256['proxy'](_0x31faef['stop'],_0x31faef)),_0x31faef;
return _0x205256['map'](_0x3afdb3,_0x3e4619,_0x856b2d),_0x205256['isFunction'](_0x856b2d['opts']['start'])&&_0x856b2d['opts']['start']['call'](_0x4050a5,_0x856b2d),_0x856b2d['progress'](_0x856b2d['opts']['progress'])['done'](_0x856b2d['opts']['done'],_0x856b2d['opts']['complete'])['fail'](_0x856b2d['opts']['fail'])['always'](_0x856b2d['opts']['always']),_0x205256['fx']['timer'](_0x205256['extend'](_0x13abbe,{
'elem':_0x4050a5,'anim':_0x856b2d,'queue':_0x856b2d['opts']['queue']
})),_0x856b2d;

}function _0x3b7f02(_0x20f94e){
return(_0x20f94e['match'](_0x1b858e)||[])['join']('\x20');

}function _0xb469ca(_0x36b09f){
return _0x36b09f['getAttribute']&&_0x36b09f['getAttribute']('class')||'';

}function _0xe293db(_0x2d0c10,_0x5eea77,_0x3aea21,_0x5bdeea){
var _0x5a9ca4;
if(Array['isArray'](_0x5eea77))_0x205256['each'](_0x5eea77,function(_0x26b97d,_0xe0bef2){
_0x3aea21||_0x1d9a40['test'](_0x2d0c10)?_0x5bdeea(_0x2d0c10,_0xe0bef2):_0xe293db(_0x2d0c10+'['+('object'==typeof _0xe0bef2&&null!=_0xe0bef2?_0x26b97d:'')+']',_0xe0bef2,_0x3aea21,_0x5bdeea);

});
else{
if(_0x3aea21||'object'!==_0x205256['type'](_0x5eea77))_0x5bdeea(_0x2d0c10,_0x5eea77);
else{
for(_0x5a9ca4 in _0x5eea77)_0xe293db(_0x2d0c10+'['+_0x5a9ca4+']',_0x5eea77[_0x5a9ca4],_0x3aea21,_0x5bdeea);

}
}
}function _0x1a52ca(_0x44c902){
return function(_0x461763,_0x36b5d8){
'string'!=typeof _0x461763&&(_0x36b5d8=_0x461763,_0x461763='*');
var _0x5c2bdc,_0x5e456e=0x0,_0x55d652=_0x461763['toLowerCase']()['match'](_0x1b858e)||[];
if(_0x205256['isFunction'](_0x36b5d8)){
for(;
_0x5c2bdc=_0x55d652[_0x5e456e++];
)'+'===_0x5c2bdc[0x0]?(_0x5c2bdc=_0x5c2bdc['slice'](0x1)||'*',(_0x44c902[_0x5c2bdc]=_0x44c902[_0x5c2bdc]||[])['unshift'](_0x36b5d8)):(_0x44c902[_0x5c2bdc]=_0x44c902[_0x5c2bdc]||[])['push'](_0x36b5d8);

}
};

}function _0x2b01e6(_0x51f662,_0x3c7616,_0x3ae3e5,_0x27d448){
function _0x59a709(_0x3b9b1d){
var _0x349371;
return _0x8a3ea4[_0x3b9b1d]=!0x0,_0x205256['each'](_0x51f662[_0x3b9b1d]||[],function(_0x35364c,_0x54c43f){
var _0x341db1=_0x54c43f(_0x3c7616,_0x3ae3e5,_0x27d448);
return'string'!=typeof _0x341db1||_0x3f1fc9||_0x8a3ea4[_0x341db1]?_0x3f1fc9?!(_0x349371=_0x341db1):void 0x0:(_0x3c7616['dataTypes']['unshift'](_0x341db1),_0x59a709(_0x341db1),!0x1);

}),_0x349371;

}var _0x8a3ea4={

},_0x3f1fc9=_0x51f662===_0x2570ee;
return _0x59a709(_0x3c7616['dataTypes'][0x0])||!_0x8a3ea4['*']&&_0x59a709('*');

}function _0x22f32e(_0x14d742,_0x273af0){
var _0x2f4a0a,_0x63162c,_0x1ba920=_0x205256['ajaxSettings']['flatOptions']||{

};
for(_0x2f4a0a in _0x273af0)void 0x0!==_0x273af0[_0x2f4a0a]&&((_0x1ba920[_0x2f4a0a]?_0x14d742:_0x63162c||(_0x63162c={

}))[_0x2f4a0a]=_0x273af0[_0x2f4a0a]);
return _0x63162c&&_0x205256['extend'](!0x0,_0x14d742,_0x63162c),_0x14d742;

}var _0x5797a4=[],_0x353e32=_0x270f3e['document'],_0x1bdf2e=Object['getPrototypeOf'],_0x2d5a75=_0x5797a4['slice'],_0x1ff576=_0x5797a4['concat'],_0x4292f2=_0x5797a4['push'],_0x4c2272=_0x5797a4['indexOf'],_0x13cd57={

},_0x3a3e11=_0x13cd57['toString'],_0xa42383=_0x13cd57['hasOwnProperty'],_0x30f283=_0xa42383['toString'],_0x415e08=_0x30f283['call'](Object),_0x75e72f={

},_0x205256=function(_0x194a25,_0x427bf8){
return new _0x205256['fn']['init'](_0x194a25,_0x427bf8);

},_0x358bbe=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x2a495d=/^-ms-/,_0x4219b6=/-([a-z])/g,_0x315521=function(_0x183645,_0x3ebee8){
return _0x3ebee8['toUpperCase']();

};
_0x205256['fn']=_0x205256['prototype']={
'jquery':'3.2.1','constructor':_0x205256,'length':0x0,'toArray':function(){
return _0x2d5a75['call'](this);

},'get':function(_0x2d8291){
return null==_0x2d8291?_0x2d5a75['call'](this):0x0>_0x2d8291?this[_0x2d8291+this['length']]:this[_0x2d8291];

},'pushStack':function(_0x4a60d9){
return _0x4a60d9=_0x205256['merge'](this['constructor'](),_0x4a60d9),(_0x4a60d9['prevObject']=this,_0x4a60d9);

},'each':function(_0xd1a258){
return _0x205256['each'](this,_0xd1a258);

},'map':function(_0x5ee17d){
return this['pushStack'](_0x205256['map'](this,function(_0x43197b,_0x22b076){
return _0x5ee17d['call'](_0x43197b,_0x22b076,_0x43197b);

}));

},'slice':function(){
return this['pushStack'](_0x2d5a75['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x5c3897){
var _0x1b3980=this['length'];
return _0x5c3897=+_0x5c3897+(0x0>_0x5c3897?_0x1b3980:0x0),this['pushStack'](0x0<=_0x5c3897&&_0x5c3897<_0x1b3980?[this[_0x5c3897]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x4292f2,'sort':_0x5797a4['sort'],'splice':_0x5797a4['splice']
},_0x205256['extend']=_0x205256['fn']['extend']=function(){
var _0x3c9ce7,_0x37e637,_0x4520bd,_0x47b797,_0x920ad6,_0x9fb80a,_0x14958f=arguments[0x0]||{

},_0x4a71af=0x1,_0x5160fe=arguments['length'],_0xc4c407=!0x1;
'boolean'==typeof _0x14958f&&(_0xc4c407=_0x14958f,_0x14958f=arguments[_0x4a71af]||{

},_0x4a71af++),'object'==typeof _0x14958f||_0x205256['isFunction'](_0x14958f)||(_0x14958f={

});
for(_0x4a71af===_0x5160fe&&(_0x14958f=this,_0x4a71af--);
_0x4a71af<_0x5160fe;
_0x4a71af++)if(null!=(_0x3c9ce7=arguments[_0x4a71af])){
for(_0x37e637 in _0x3c9ce7)_0x4520bd=_0x14958f[_0x37e637],_0x47b797=_0x3c9ce7[_0x37e637],_0x14958f!==_0x47b797&&(_0xc4c407&&_0x47b797&&(_0x205256['isPlainObject'](_0x47b797)||(_0x920ad6=Array['isArray'](_0x47b797)))?(_0x920ad6?(_0x920ad6=!0x1,_0x9fb80a=_0x4520bd&&Array['isArray'](_0x4520bd)?_0x4520bd:[]):_0x9fb80a=_0x4520bd&&_0x205256['isPlainObject'](_0x4520bd)?_0x4520bd:{

},_0x14958f[_0x37e637]=_0x205256['extend'](_0xc4c407,_0x9fb80a,_0x47b797)):void 0x0!==_0x47b797&&(_0x14958f[_0x37e637]=_0x47b797));

}return _0x14958f;

},_0x205256['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x36b00e){
throw Error(_0x36b00e);

},'noop':function(){

},'isFunction':function(_0x3ec848){
return'function'===_0x205256['type'](_0x3ec848);

},'isWindow':function(_0x54bbca){
return null!=_0x54bbca&&_0x54bbca===_0x54bbca['window'];

},'isNumeric':function(_0x1fb1bf){
var _0x4357d1=_0x205256['type'](_0x1fb1bf);
return('number'===_0x4357d1||'string'===_0x4357d1)&&!isNaN(_0x1fb1bf-parseFloat(_0x1fb1bf));

},'isPlainObject':function(_0x266e4c){
var _0x5255e8,_0x1e489e;
return!(!_0x266e4c||'[object\x20Object]'!==_0x3a3e11['call'](_0x266e4c))&&(!(_0x5255e8=_0x1bdf2e(_0x266e4c))||(_0x1e489e=_0xa42383['call'](_0x5255e8,'constructor')&&_0x5255e8['constructor'],'function'==typeof _0x1e489e&&_0x30f283['call'](_0x1e489e)===_0x415e08));

},'isEmptyObject':function(_0x32d995){
for(var _0x4a4888 in _0x32d995)return!0x1;
return!0x0;

},'type':function(_0x2034db){
return null==_0x2034db?_0x2034db+'':'object'==typeof _0x2034db||'function'==typeof _0x2034db?_0x13cd57[_0x3a3e11['call'](_0x2034db)]||'object':typeof _0x2034db;

},'globalEval':function(_0x4b94b4){
_0x1bee9d(_0x4b94b4);

},'camelCase':function(_0x7f90e9){
return _0x7f90e9['replace'](_0x2a495d,'ms-')['replace'](_0x4219b6,_0x315521);

},'each':function(_0x312b5b,_0x25c660){
var _0x58e571,_0x33cdae=0x0;
if(_0x214174(_0x312b5b)){
for(_0x58e571=_0x312b5b['length'];
_0x33cdae<_0x58e571&&!0x1!==_0x25c660['call'](_0x312b5b[_0x33cdae],_0x33cdae,_0x312b5b[_0x33cdae]);
_0x33cdae++);

}else{
for(_0x33cdae in _0x312b5b)if(!0x1===_0x25c660['call'](_0x312b5b[_0x33cdae],_0x33cdae,_0x312b5b[_0x33cdae]))break;

}return _0x312b5b;

},'trim':function(_0xc3b36){
return null==_0xc3b36?'':(_0xc3b36+'')['replace'](_0x358bbe,'');

},'makeArray':function(_0xd92a2c,_0x253705){
var _0x3b2339=_0x253705||[];
return null!=_0xd92a2c&&(_0x214174(Object(_0xd92a2c))?_0x205256['merge'](_0x3b2339,'string'==typeof _0xd92a2c?[_0xd92a2c]:_0xd92a2c):_0x4292f2['call'](_0x3b2339,_0xd92a2c)),_0x3b2339;

},'inArray':function(_0x8e4345,_0x279bc3,_0x103062){
return null==_0x279bc3?-0x1:_0x4c2272['call'](_0x279bc3,_0x8e4345,_0x103062);

},'merge':function(_0x5b1727,_0x5f0439){
for(var _0x46a5bb=+_0x5f0439['length'],_0x25d67a=0x0,_0x161639=_0x5b1727['length'];
_0x25d67a<_0x46a5bb;
_0x25d67a++)_0x5b1727[_0x161639++]=_0x5f0439[_0x25d67a];
return _0x5b1727['length']=_0x161639,_0x5b1727;

},'grep':function(_0x177597,_0xf0ebb,_0xbe75dc){
for(var _0x1262ca=[],_0x466d97=0x0,_0x5ee40b=_0x177597['length'],_0x49cff9=!_0xbe75dc;
_0x466d97<_0x5ee40b;
_0x466d97++)_0xbe75dc=!_0xf0ebb(_0x177597[_0x466d97],_0x466d97),_0xbe75dc!==_0x49cff9&&_0x1262ca['push'](_0x177597[_0x466d97]);
return _0x1262ca;

},'map':function(_0xc4037a,_0x4c7fce,_0x5e7cbd){
var _0x2b4f45,_0x203c7f,_0x104d0d=0x0,_0x119914=[];
if(_0x214174(_0xc4037a)){
for(_0x2b4f45=_0xc4037a['length'];
_0x104d0d<_0x2b4f45;
_0x104d0d++)_0x203c7f=_0x4c7fce(_0xc4037a[_0x104d0d],_0x104d0d,_0x5e7cbd),null!=_0x203c7f&&_0x119914['push'](_0x203c7f);

}else{
for(_0x104d0d in _0xc4037a)_0x203c7f=_0x4c7fce(_0xc4037a[_0x104d0d],_0x104d0d,_0x5e7cbd),null!=_0x203c7f&&_0x119914['push'](_0x203c7f);

}return _0x1ff576['apply']([],_0x119914);

},'guid':0x1,'proxy':function(_0x270685,_0x2b4c8f){
var _0x38685,_0x5ef68b,_0x3dfcb3;
if('string'==typeof _0x2b4c8f&&(_0x38685=_0x270685[_0x2b4c8f],_0x2b4c8f=_0x270685,_0x270685=_0x38685),_0x205256['isFunction'](_0x270685))return _0x5ef68b=_0x2d5a75['call'](arguments,0x2),_0x3dfcb3=function(){
return _0x270685['apply'](_0x2b4c8f||this,_0x5ef68b['concat'](_0x2d5a75['call'](arguments)));

},_0x3dfcb3['guid']=_0x270685['guid']=_0x270685['guid']||_0x205256['guid']++,_0x3dfcb3;

},'now':Date['now'],'support':_0x75e72f
}),'function'==typeof Symbol&&(_0x205256['fn'][Symbol['iterator']]=_0x5797a4[Symbol['iterator']]),_0x205256['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x10c4fb,_0x11603f){
_0x13cd57['[object\x20'+_0x11603f+']']=_0x11603f['toLowerCase']();

});
var _0x54953e,_0xf469f8=_0x270f3e,_0x25923b=function(_0x2b3df8,_0x103ada,_0x55ea0e,_0x27b02f){
var _0x1c68a1,_0x330370,_0x39fd4a,_0x286bf0,_0x5c73fd,_0x57a82c=_0x103ada&&_0x103ada['ownerDocument'],_0x18f632=_0x103ada?_0x103ada['nodeType']:0x9;
if(_0x55ea0e=_0x55ea0e||[],'string'!=typeof _0x2b3df8||!_0x2b3df8||0x1!==_0x18f632&&0x9!==_0x18f632&&0xb!==_0x18f632)return _0x55ea0e;
if(!_0x27b02f&&((_0x103ada?_0x103ada['ownerDocument']||_0x103ada:_0x306136)!==_0x35b231&&_0x5bbb59(_0x103ada),_0x103ada=_0x103ada||_0x35b231,_0x145221)){
if(0xb!==_0x18f632&&(_0x286bf0=_0x27c76e['exec'](_0x2b3df8))){
if(_0x1c68a1=_0x286bf0[0x1]){
if(0x9===_0x18f632){
if(!(_0x330370=_0x103ada['getElementById'](_0x1c68a1)))return _0x55ea0e;
if(_0x330370['id']===_0x1c68a1)return _0x55ea0e['push'](_0x330370),_0x55ea0e;

}else{
if(_0x57a82c&&(_0x330370=_0x57a82c['getElementById'](_0x1c68a1))&&_0x183dee(_0x103ada,_0x330370)&&_0x330370['id']===_0x1c68a1)return _0x55ea0e['push'](_0x330370),_0x55ea0e;

}
}else{
if(_0x286bf0[0x2])return _0x3209a8['apply'](_0x55ea0e,_0x103ada['getElementsByTagName'](_0x2b3df8)),_0x55ea0e;
if((_0x1c68a1=_0x286bf0[0x3])&&_0x202173['getElementsByClassName']&&_0x103ada['getElementsByClassName'])return _0x3209a8['apply'](_0x55ea0e,_0x103ada['getElementsByClassName'](_0x1c68a1)),_0x55ea0e;

}
}if(_0x202173['qsa']&&!_0x4a7ef9[_0x2b3df8+'\x20']&&(!_0x3bee1c||!_0x3bee1c['test'](_0x2b3df8))){
if(0x1!==_0x18f632)_0x57a82c=_0x103ada,_0x5c73fd=_0x2b3df8;
else{
if('object'!==_0x103ada['nodeName']['toLowerCase']()){
(_0x39fd4a=_0x103ada['getAttribute']('id'))?_0x39fd4a=_0x39fd4a['replace'](_0x3f2063,_0x212b49):_0x103ada['setAttribute']('id',_0x39fd4a=_0x1fffa8),_0x330370=_0x40936a(_0x2b3df8);
for(_0x1c68a1=_0x330370['length'];
_0x1c68a1--;
)_0x330370[_0x1c68a1]='#'+_0x39fd4a+'\x20'+_0x2cb902(_0x330370[_0x1c68a1]);
_0x5c73fd=_0x330370['join'](','),_0x57a82c=_0x319a86['test'](_0x2b3df8)&&_0xb0019f(_0x103ada['parentNode'])||_0x103ada;

}
}if(_0x5c73fd)try{
return _0x3209a8['apply'](_0x55ea0e,_0x57a82c['querySelectorAll'](_0x5c73fd)),_0x55ea0e;

}catch(_0x2f7bd0){

}finally{
_0x39fd4a===_0x1fffa8&&_0x103ada['removeAttribute']('id');

}
}
}return _0x3f915e(_0x2b3df8['replace'](_0x3f7332,'$1'),_0x103ada,_0x55ea0e,_0x27b02f);

},_0x1b565f=function(){
function _0x5c6c2f(_0x5949f6,_0x33b13e){
return _0x34eabc['push'](_0x5949f6+'\x20')>_0x25450f['cacheLength']&&delete _0x5c6c2f[_0x34eabc['shift']()],_0x5c6c2f[_0x5949f6+'\x20']=_0x33b13e;

}var _0x34eabc=[];
return _0x5c6c2f;

},_0xd37dea=function(_0x5ee75a){
return _0x5ee75a[_0x1fffa8]=!0x0,_0x5ee75a;

},_0x39247c=function(_0x495edf){
var _0x51a4f9=_0x35b231['createElement']('fieldset');
try{
return!!_0x495edf(_0x51a4f9);

}catch(_0x312381){
return!0x1;

}finally{
_0x51a4f9['parentNode']&&_0x51a4f9['parentNode']['removeChild'](_0x51a4f9);

}
},_0x4f7a59=function(_0x22c87b,_0x1f5f11){
for(var _0x53bd6d=_0x22c87b['split']('|'),_0x3c5509=_0x53bd6d['length'];
_0x3c5509--;
)_0x25450f['attrHandle'][_0x53bd6d[_0x3c5509]]=_0x1f5f11;

},_0x5a1e74=function(_0x416405,_0x23c733){
var _0x2c135a=_0x23c733&&_0x416405,_0x11f924=_0x2c135a&&0x1===_0x416405['nodeType']&&0x1===_0x23c733['nodeType']&&_0x416405['sourceIndex']-_0x23c733['sourceIndex'];
if(_0x11f924)return _0x11f924;
if(_0x2c135a){
for(;
_0x2c135a=_0x2c135a['nextSibling'];
)if(_0x2c135a===_0x23c733)return-0x1;

}return _0x416405?0x1:-0x1;

},_0xe72897=function(_0x86285b){
return function(_0x4de828){
return'input'===_0x4de828['nodeName']['toLowerCase']()&&_0x4de828['type']===_0x86285b;

};

},_0x354496=function(_0x4df708){
return function(_0x5757f2){
var _0x23efa9=_0x5757f2['nodeName']['toLowerCase']();
return('input'===_0x23efa9||'button'===_0x23efa9)&&_0x5757f2['type']===_0x4df708;

};

},_0x4b9e5a=function(_0x48aa7f){
return function(_0x3d2e33){
return'form'in _0x3d2e33?_0x3d2e33['parentNode']&&!0x1===_0x3d2e33['disabled']?'label'in _0x3d2e33?'label'in _0x3d2e33['parentNode']?_0x3d2e33['parentNode']['disabled']===_0x48aa7f:_0x3d2e33['disabled']===_0x48aa7f:_0x3d2e33['isDisabled']===_0x48aa7f||_0x3d2e33['isDisabled']!==!_0x48aa7f&&_0x5043b2(_0x3d2e33)===_0x48aa7f:_0x3d2e33['disabled']===_0x48aa7f:'label'in _0x3d2e33&&_0x3d2e33['disabled']===_0x48aa7f;

};

},_0x4e6d0c=function(_0xdc0076){
return _0xd37dea(function(_0x45e2c2){
return _0x45e2c2=+_0x45e2c2,_0xd37dea(function(_0x39029d,_0x5db418){
for(var _0x402969,_0x4cc759=_0xdc0076([],_0x39029d['length'],_0x45e2c2),_0x74b8d6=_0x4cc759['length'];
_0x74b8d6--;
)_0x39029d[_0x402969=_0x4cc759[_0x74b8d6]]&&(_0x39029d[_0x402969]=!(_0x5db418[_0x402969]=_0x39029d[_0x402969]));

});

});

},_0xb0019f=function(_0x36e2a0){
return _0x36e2a0&&'undefined'!=typeof _0x36e2a0['getElementsByTagName']&&_0x36e2a0;

},_0x3a8a87=function(){

},_0x2cb902=function(_0x1b5e99){
for(var _0x1b9edd=0x0,_0x139c73=_0x1b5e99['length'],_0x4aba74='';
_0x1b9edd<_0x139c73;
_0x1b9edd++)_0x4aba74+=_0x1b5e99[_0x1b9edd]['value'];
return _0x4aba74;

},_0x3abef3=function(_0x1c6308,_0x277161,_0x40dc7b){
var _0x48f6de=_0x277161['dir'],_0x5331b4=_0x277161['next'],_0xf3fde5=_0x5331b4||_0x48f6de,_0x25b1ce=_0x40dc7b&&'parentNode'===_0xf3fde5,_0x4f57cc=_0x5b087f++;
return _0x277161['first']?function(_0x52a551,_0x2ff329,_0x447a80){
for(;
_0x52a551=_0x52a551[_0x48f6de];
)if(0x1===_0x52a551['nodeType']||_0x25b1ce)return _0x1c6308(_0x52a551,_0x2ff329,_0x447a80);
return!0x1;

}:function(_0x325573,_0x587d59,_0x555292){
var _0x5b8639,_0x463c77,_0x3e2e46,_0x2f931b=[_0x36f93b,_0x4f57cc];
if(_0x555292)for(;
_0x325573=_0x325573[_0x48f6de];
){
if((0x1===_0x325573['nodeType']||_0x25b1ce)&&_0x1c6308(_0x325573,_0x587d59,_0x555292))return!0x0;

}else{
for(;
_0x325573=_0x325573[_0x48f6de];
)if(0x1===_0x325573['nodeType']||_0x25b1ce){
if(_0x3e2e46=_0x325573[_0x1fffa8]||(_0x325573[_0x1fffa8]={

}),_0x463c77=_0x3e2e46[_0x325573['uniqueID']]||(_0x3e2e46[_0x325573['uniqueID']]={

}),_0x5331b4&&_0x5331b4===_0x325573['nodeName']['toLowerCase']())_0x325573=_0x325573[_0x48f6de]||_0x325573;
else{
if((_0x5b8639=_0x463c77[_0xf3fde5])&&_0x5b8639[0x0]===_0x36f93b&&_0x5b8639[0x1]===_0x4f57cc)return _0x2f931b[0x2]=_0x5b8639[0x2];
if(_0x463c77[_0xf3fde5]=_0x2f931b,_0x2f931b[0x2]=_0x1c6308(_0x325573,_0x587d59,_0x555292))return!0x0;

}
}
}return!0x1;

};

},_0x1945ed=function(_0x7d55ad){
return 0x1<_0x7d55ad['length']?function(_0x5aeff8,_0x243f3f,_0x59c17a){
for(var _0x495bc7=_0x7d55ad['length'];
_0x495bc7--;
)if(!_0x7d55ad[_0x495bc7](_0x5aeff8,_0x243f3f,_0x59c17a))return!0x1;
return!0x0;

}:_0x7d55ad[0x0];

},_0x574bc7=function(_0x268678,_0x56e064,_0x124a2e,_0x1e634c,_0x5576c0){
for(var _0x5df0f1,_0x2ec18d=[],_0x103362=0x0,_0x47ed90=_0x268678['length'],_0x958f72=null!=_0x56e064;
_0x103362<_0x47ed90;
_0x103362++)(_0x5df0f1=_0x268678[_0x103362])&&(_0x124a2e&&!_0x124a2e(_0x5df0f1,_0x1e634c,_0x5576c0)||(_0x2ec18d['push'](_0x5df0f1),_0x958f72&&_0x56e064['push'](_0x103362)));
return _0x2ec18d;

},_0x5a8ec2=function(_0x5a70b3,_0x5829a2,_0xaad799,_0x308195,_0x3b9425,_0xa68358){
return _0x308195&&!_0x308195[_0x1fffa8]&&(_0x308195=_0x5a8ec2(_0x308195)),_0x3b9425&&!_0x3b9425[_0x1fffa8]&&(_0x3b9425=_0x5a8ec2(_0x3b9425,_0xa68358)),_0xd37dea(function(_0x2b6d8b,_0x42fdf8,_0x5add80,_0xaaec5a){
var _0x359aa8,_0x34b93d,_0x3ea861=[],_0x3f8e1f=[],_0x328e22=_0x42fdf8['length'],_0x1c5abf;
if(!(_0x1c5abf=_0x2b6d8b)){
_0x1c5abf=_0x5829a2||'*';
for(var _0x83cd3c=_0x5add80['nodeType']?[_0x5add80]:_0x5add80,_0x3ae52c=[],_0x11e415=0x0,_0x2b1166=_0x83cd3c['length'];
_0x11e415<_0x2b1166;
_0x11e415++)_0x25923b(_0x1c5abf,_0x83cd3c[_0x11e415],_0x3ae52c);
_0x1c5abf=_0x3ae52c;

}_0x1c5abf=!_0x5a70b3||!_0x2b6d8b&&_0x5829a2?_0x1c5abf:_0x574bc7(_0x1c5abf,_0x3ea861,_0x5a70b3,_0x5add80,_0xaaec5a),_0x83cd3c=_0xaad799?_0x3b9425||(_0x2b6d8b?_0x5a70b3:_0x328e22||_0x308195)?[]:_0x42fdf8:_0x1c5abf;
if(_0xaad799&&_0xaad799(_0x1c5abf,_0x83cd3c,_0x5add80,_0xaaec5a),_0x308195){
_0x359aa8=_0x574bc7(_0x83cd3c,_0x3f8e1f),_0x308195(_0x359aa8,[],_0x5add80,_0xaaec5a);
for(_0x5add80=_0x359aa8['length'];
_0x5add80--;
)(_0x34b93d=_0x359aa8[_0x5add80])&&(_0x83cd3c[_0x3f8e1f[_0x5add80]]=!(_0x1c5abf[_0x3f8e1f[_0x5add80]]=_0x34b93d));

}if(_0x2b6d8b){
if(_0x3b9425||_0x5a70b3){
if(_0x3b9425){
_0x359aa8=[];
for(_0x5add80=_0x83cd3c['length'];
_0x5add80--;
)(_0x34b93d=_0x83cd3c[_0x5add80])&&_0x359aa8['push'](_0x1c5abf[_0x5add80]=_0x34b93d);
_0x3b9425(null,_0x83cd3c=[],_0x359aa8,_0xaaec5a);

}for(_0x5add80=_0x83cd3c['length'];
_0x5add80--;
)(_0x34b93d=_0x83cd3c[_0x5add80])&&-0x1<(_0x359aa8=_0x3b9425?_0x3a9723(_0x2b6d8b,_0x34b93d):_0x3ea861[_0x5add80])&&(_0x2b6d8b[_0x359aa8]=!(_0x42fdf8[_0x359aa8]=_0x34b93d));

}
}else _0x83cd3c=_0x574bc7(_0x83cd3c===_0x42fdf8?_0x83cd3c['splice'](_0x328e22,_0x83cd3c['length']):_0x83cd3c),_0x3b9425?_0x3b9425(null,_0x42fdf8,_0x83cd3c,_0xaaec5a):_0x3209a8['apply'](_0x42fdf8,_0x83cd3c);

});

},_0x35ed0=function(_0x3fc74c){
var _0x4e41a3,_0x4175e7,_0x213070,_0x33fabf=_0x3fc74c['length'],_0x464e5d=_0x25450f['relative'][_0x3fc74c[0x0]['type']];
_0x4175e7=_0x464e5d||_0x25450f['relative']['\x20'];
for(var _0x564954=_0x464e5d?0x1:0x0,_0x584856=_0x3abef3(function(_0x1712a9){
return _0x1712a9===_0x4e41a3;

},_0x4175e7,!0x0),_0x590d37=_0x3abef3(function(_0xfd73d5){
return-0x1<_0x3a9723(_0x4e41a3,_0xfd73d5);

},_0x4175e7,!0x0),_0x21a3db=[function(_0x241575,_0x1af857,_0x1dd9e3){
return _0x241575=!_0x464e5d&&(_0x1dd9e3||_0x1af857!==_0x4bf495)||((_0x4e41a3=_0x1af857)['nodeType']?_0x584856(_0x241575,_0x1af857,_0x1dd9e3):_0x590d37(_0x241575,_0x1af857,_0x1dd9e3)),(_0x4e41a3=null,_0x241575);

}];
_0x564954<_0x33fabf;
_0x564954++)if(_0x4175e7=_0x25450f['relative'][_0x3fc74c[_0x564954]['type']])_0x21a3db=[_0x3abef3(_0x1945ed(_0x21a3db),_0x4175e7)];
else{
if(_0x4175e7=_0x25450f['filter'][_0x3fc74c[_0x564954]['type']]['apply'](null,_0x3fc74c[_0x564954]['matches']),_0x4175e7[_0x1fffa8]){
for(_0x213070=++_0x564954;
_0x213070<_0x33fabf&&!_0x25450f['relative'][_0x3fc74c[_0x213070]['type']];
_0x213070++);
return _0x5a8ec2(0x1<_0x564954&&_0x1945ed(_0x21a3db),0x1<_0x564954&&_0x2cb902(_0x3fc74c['slice'](0x0,_0x564954-0x1)['concat']({
'value':'\x20'===_0x3fc74c[_0x564954-0x2]['type']?'*':''
}))['replace'](_0x3f7332,'$1'),_0x4175e7,_0x564954<_0x213070&&_0x35ed0(_0x3fc74c['slice'](_0x564954,_0x213070)),_0x213070<_0x33fabf&&_0x35ed0(_0x3fc74c=_0x3fc74c['slice'](_0x213070)),_0x213070<_0x33fabf&&_0x2cb902(_0x3fc74c));

}_0x21a3db['push'](_0x4175e7);

}return _0x1945ed(_0x21a3db);

},_0x209519,_0x202173,_0x25450f,_0x3957c8,_0x983bdf,_0x40936a,_0x404b78,_0x3f915e,_0x4bf495,_0x3b44e5,_0x3bbea8,_0x5bbb59,_0x35b231,_0x2ce161,_0x145221,_0x3bee1c,_0x5ca01d,_0x4d794a,_0x183dee,_0x1fffa8='sizzle'+0x1*new Date(),_0x306136=_0xf469f8['document'],_0x36f93b=0x0,_0x5b087f=0x0,_0x4f1228=_0x1b565f(),_0x102bc7=_0x1b565f(),_0x4a7ef9=_0x1b565f(),_0x36bdbe=function(_0x28e9eb,_0x52cb1b){
return _0x28e9eb===_0x52cb1b&&(_0x3bbea8=!0x0),0x0;

},_0x503582={

}['hasOwnProperty'],_0x4a2f79=[],_0x347753=_0x4a2f79['pop'],_0x59e0b2=_0x4a2f79['push'],_0x3209a8=_0x4a2f79['push'],_0x1f77a3=_0x4a2f79['slice'],_0x3a9723=function(_0xe44da0,_0x23ea4f){
for(var _0x57a2f0=0x0,_0x5e9b99=_0xe44da0['length'];
_0x57a2f0<_0x5e9b99;
_0x57a2f0++)if(_0xe44da0[_0x57a2f0]===_0x23ea4f)return _0x57a2f0;
return-0x1;

},_0x36fca6=/[\x20\t\r\n\f]+/g,_0x3f7332=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x16007a=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x184e31=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x6b62c8=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x3ebb07=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x17570f=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x1a91bb={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x48f0b0=/^(?:input|select|textarea|button)$/i,_0x168d30=/^h\d$/i,_0xa03dbc=/^[^{
]+\{
\s*\[native \w/,_0x27c76e=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x319a86=/[+~]/,_0x52c957=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x20cd0f=function(_0x33ca0c,_0x3b6f7d,_0x2686f9){
return _0x33ca0c='0x'+_0x3b6f7d-0x10000,_0x33ca0c!==_0x33ca0c||_0x2686f9?_0x3b6f7d:0x0>_0x33ca0c?String['fromCharCode'](_0x33ca0c+0x10000):String['fromCharCode'](_0x33ca0c>>0xa|0xd800,0x3ff&_0x33ca0c|0xdc00);

},_0x3f2063=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x212b49=function(_0x376664,_0x1ecf82){
return _0x1ecf82?'\x00'===_0x376664?'�':_0x376664['slice'](0x0,-0x1)+'\x5c'+_0x376664['charCodeAt'](_0x376664['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x376664;

},_0x314542=function(){
_0x5bbb59();

},_0x5043b2=_0x3abef3(function(_0x313efa){
return!0x0===_0x313efa['disabled']&&('form'in _0x313efa||'label'in _0x313efa);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x3209a8['apply'](_0x4a2f79=_0x1f77a3['call'](_0x306136['childNodes']),_0x306136['childNodes']),_0x4a2f79[_0x306136['childNodes']['length']]['nodeType'];

}catch(_0x1a73ed){
_0x3209a8={
'apply':_0x4a2f79['length']?function(_0x253f20,_0x2113a3){
_0x59e0b2['apply'](_0x253f20,_0x1f77a3['call'](_0x2113a3));

}:function(_0x4dd3c0,_0x38e831){
for(var _0x50f0fb=_0x4dd3c0['length'],_0x9772ab=0x0;
_0x4dd3c0[_0x50f0fb++]=_0x38e831[_0x9772ab++];
);
_0x4dd3c0['length']=_0x50f0fb-0x1;

}
};

}_0x202173=_0x25923b['support']={

},_0x983bdf=_0x25923b['isXML']=function(_0x3a4d31){
return _0x3a4d31=_0x3a4d31&&(_0x3a4d31['ownerDocument']||_0x3a4d31)['documentElement'],!!_0x3a4d31&&'HTML'!==_0x3a4d31['nodeName'];

},_0x5bbb59=_0x25923b['setDocument']=function(_0x33514c){
var _0x2bf719,_0x14ea00;
return _0x33514c=_0x33514c?_0x33514c['ownerDocument']||_0x33514c:_0x306136,_0x33514c!==_0x35b231&&0x9===_0x33514c['nodeType']&&_0x33514c['documentElement']?(_0x35b231=_0x33514c,_0x2ce161=_0x35b231['documentElement'],_0x145221=!_0x983bdf(_0x35b231),_0x306136!==_0x35b231&&(_0x14ea00=_0x35b231['defaultView'])&&_0x14ea00['top']!==_0x14ea00&&(_0x14ea00['addEventListener']?_0x14ea00['addEventListener']('unload',_0x314542,!0x1):_0x14ea00['attachEvent']&&_0x14ea00['attachEvent']('onunload',_0x314542)),_0x202173['attributes']=_0x39247c(function(_0x5c982a){
return _0x5c982a['className']='i',!_0x5c982a['getAttribute']('className');

}),_0x202173['getElementsByTagName']=_0x39247c(function(_0x5db92f){
return _0x5db92f['appendChild'](_0x35b231['createComment']('')),!_0x5db92f['getElementsByTagName']('*')['length'];

}),_0x202173['getElementsByClassName']=_0xa03dbc['test'](_0x35b231['getElementsByClassName']),_0x202173['getById']=_0x39247c(function(_0x20d032){
return _0x2ce161['appendChild'](_0x20d032)['id']=_0x1fffa8,!_0x35b231['getElementsByName']||!_0x35b231['getElementsByName'](_0x1fffa8)['length'];

}),_0x202173['getById']?(_0x25450f['filter']['ID']=function(_0x37224e){
var _0x1c101b=_0x37224e['replace'](_0x52c957,_0x20cd0f);
return function(_0x46e2cc){
return _0x46e2cc['getAttribute']('id')===_0x1c101b;

};

},_0x25450f['find']['ID']=function(_0x152ee2,_0x236d15){
if('undefined'!=typeof _0x236d15['getElementById']&&_0x145221){
var _0x15456b=_0x236d15['getElementById'](_0x152ee2);
return _0x15456b?[_0x15456b]:[];

}
}):(_0x25450f['filter']['ID']=function(_0x495d1d){
var _0x3a521c=_0x495d1d['replace'](_0x52c957,_0x20cd0f);
return function(_0x48d4fa){
return(_0x48d4fa='undefined'!=typeof _0x48d4fa['getAttributeNode']&&_0x48d4fa['getAttributeNode']('id'))&&_0x48d4fa['value']===_0x3a521c;

};

},_0x25450f['find']['ID']=function(_0x1e4ea2,_0x2244d0){
if('undefined'!=typeof _0x2244d0['getElementById']&&_0x145221){
var _0x51ea2b,_0x55a4f7,_0x150e77,_0xd5e233=_0x2244d0['getElementById'](_0x1e4ea2);
if(_0xd5e233){
if(_0x51ea2b=_0xd5e233['getAttributeNode']('id'),_0x51ea2b&&_0x51ea2b['value']===_0x1e4ea2)return[_0xd5e233];
_0x150e77=_0x2244d0['getElementsByName'](_0x1e4ea2);
for(_0x55a4f7=0x0;
_0xd5e233=_0x150e77[_0x55a4f7++];
)if(_0x51ea2b=_0xd5e233['getAttributeNode']('id'),_0x51ea2b&&_0x51ea2b['value']===_0x1e4ea2)return[_0xd5e233];

}return[];

}
}),_0x25450f['find']['TAG']=_0x202173['getElementsByTagName']?function(_0x11b06e,_0x27509b){
return'undefined'!=typeof _0x27509b['getElementsByTagName']?_0x27509b['getElementsByTagName'](_0x11b06e):_0x202173['qsa']?_0x27509b['querySelectorAll'](_0x11b06e):void 0x0;

}:function(_0x2aa4e6,_0x13672c){
var _0x326f35,_0x125be3=[],_0x35e3b0=0x0,_0x2f0988=_0x13672c['getElementsByTagName'](_0x2aa4e6);
if('*'===_0x2aa4e6){
for(;
_0x326f35=_0x2f0988[_0x35e3b0++];
)0x1===_0x326f35['nodeType']&&_0x125be3['push'](_0x326f35);
return _0x125be3;

}return _0x2f0988;

},_0x25450f['find']['CLASS']=_0x202173['getElementsByClassName']&&function(_0x5f20d6,_0x3174b6){
if('undefined'!=typeof _0x3174b6['getElementsByClassName']&&_0x145221)return _0x3174b6['getElementsByClassName'](_0x5f20d6);

},_0x5ca01d=[],_0x3bee1c=[],(_0x202173['qsa']=_0xa03dbc['test'](_0x35b231['querySelectorAll']))&&(_0x39247c(function(_0x3fb486){
_0x2ce161['appendChild'](_0x3fb486)['innerHTML']='<a\x20id=\x27'+_0x1fffa8+'\x27></a><select\x20id=\x27'+_0x1fffa8+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x3fb486['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x3bee1c['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x3fb486['querySelectorAll']('[selected]')['length']||_0x3bee1c['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x3fb486['querySelectorAll']('[id~='+_0x1fffa8+'-]')['length']||_0x3bee1c['push']('~='),_0x3fb486['querySelectorAll'](':checked')['length']||_0x3bee1c['push'](':checked'),_0x3fb486['querySelectorAll']('a#'+_0x1fffa8+'+*')['length']||_0x3bee1c['push']('.#.+[+~]');

}),_0x39247c(function(_0x556d08){
_0x556d08['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x24b1a9=_0x35b231['createElement']('input');
_0x24b1a9['setAttribute']('type','hidden'),_0x556d08['appendChild'](_0x24b1a9)['setAttribute']('name','D'),_0x556d08['querySelectorAll']('[name=d]')['length']&&_0x3bee1c['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x556d08['querySelectorAll'](':enabled')['length']&&_0x3bee1c['push'](':enabled',':disabled'),_0x2ce161['appendChild'](_0x556d08)['disabled']=!0x0,0x2!==_0x556d08['querySelectorAll'](':disabled')['length']&&_0x3bee1c['push'](':enabled',':disabled'),_0x556d08['querySelectorAll']('*,:x'),_0x3bee1c['push'](',.*:');

})),(_0x202173['matchesSelector']=_0xa03dbc['test'](_0x4d794a=_0x2ce161['matches']||_0x2ce161['webkitMatchesSelector']||_0x2ce161['mozMatchesSelector']||_0x2ce161['oMatchesSelector']||_0x2ce161['msMatchesSelector']))&&_0x39247c(function(_0xe95506){
_0x202173['disconnectedMatch']=_0x4d794a['call'](_0xe95506,'*'),_0x4d794a['call'](_0xe95506,'[s!=\x27\x27]:x'),_0x5ca01d['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x3bee1c=_0x3bee1c['length']&&RegExp(_0x3bee1c['join']('|')),_0x5ca01d=_0x5ca01d['length']&&RegExp(_0x5ca01d['join']('|')),_0x2bf719=_0xa03dbc['test'](_0x2ce161['compareDocumentPosition']),_0x183dee=_0x2bf719||_0xa03dbc['test'](_0x2ce161['contains'])?function(_0x3c6b39,_0x1c50bd){
var _0x3ca88a=0x9===_0x3c6b39['nodeType']?_0x3c6b39['documentElement']:_0x3c6b39,_0x154d66=_0x1c50bd&&_0x1c50bd['parentNode'];
return _0x3c6b39===_0x154d66||!(!_0x154d66||0x1!==_0x154d66['nodeType']||!(_0x3ca88a['contains']?_0x3ca88a['contains'](_0x154d66):_0x3c6b39['compareDocumentPosition']&&0x10&_0x3c6b39['compareDocumentPosition'](_0x154d66)));

}:function(_0x1faf20,_0xd64366){
if(_0xd64366){
for(;
_0xd64366=_0xd64366['parentNode'];
)if(_0xd64366===_0x1faf20)return!0x0;

}return!0x1;

},_0x36bdbe=_0x2bf719?function(_0x2f656b,_0xbe8c2c){
if(_0x2f656b===_0xbe8c2c)return _0x3bbea8=!0x0,0x0;
var _0x329688=!_0x2f656b['compareDocumentPosition']-!_0xbe8c2c['compareDocumentPosition'];
return _0x329688?_0x329688:(_0x329688=(_0x2f656b['ownerDocument']||_0x2f656b)===(_0xbe8c2c['ownerDocument']||_0xbe8c2c)?_0x2f656b['compareDocumentPosition'](_0xbe8c2c):0x1,0x1&_0x329688||!_0x202173['sortDetached']&&_0xbe8c2c['compareDocumentPosition'](_0x2f656b)===_0x329688?_0x2f656b===_0x35b231||_0x2f656b['ownerDocument']===_0x306136&&_0x183dee(_0x306136,_0x2f656b)?-0x1:_0xbe8c2c===_0x35b231||_0xbe8c2c['ownerDocument']===_0x306136&&_0x183dee(_0x306136,_0xbe8c2c)?0x1:_0x3b44e5?_0x3a9723(_0x3b44e5,_0x2f656b)-_0x3a9723(_0x3b44e5,_0xbe8c2c):0x0:0x4&_0x329688?-0x1:0x1);

}:function(_0x341fe6,_0x2fc0a0){
if(_0x341fe6===_0x2fc0a0)return _0x3bbea8=!0x0,0x0;
var _0x23bf68,_0x359426=0x0;
_0x23bf68=_0x341fe6['parentNode'];
var _0x1a8d24=_0x2fc0a0['parentNode'],_0x1eab4e=[_0x341fe6],_0x452e69=[_0x2fc0a0];
if(!_0x23bf68||!_0x1a8d24)return _0x341fe6===_0x35b231?-0x1:_0x2fc0a0===_0x35b231?0x1:_0x23bf68?-0x1:_0x1a8d24?0x1:_0x3b44e5?_0x3a9723(_0x3b44e5,_0x341fe6)-_0x3a9723(_0x3b44e5,_0x2fc0a0):0x0;
if(_0x23bf68===_0x1a8d24)return _0x5a1e74(_0x341fe6,_0x2fc0a0);
for(_0x23bf68=_0x341fe6;
_0x23bf68=_0x23bf68['parentNode'];
)_0x1eab4e['unshift'](_0x23bf68);
for(_0x23bf68=_0x2fc0a0;
_0x23bf68=_0x23bf68['parentNode'];
)_0x452e69['unshift'](_0x23bf68);
for(;
_0x1eab4e[_0x359426]===_0x452e69[_0x359426];
)_0x359426++;
return _0x359426?_0x5a1e74(_0x1eab4e[_0x359426],_0x452e69[_0x359426]):_0x1eab4e[_0x359426]===_0x306136?-0x1:_0x452e69[_0x359426]===_0x306136?0x1:0x0;

},_0x35b231):_0x35b231;

},_0x25923b['matches']=function(_0x2b48ae,_0x2d854d){
return _0x25923b(_0x2b48ae,null,null,_0x2d854d);

},_0x25923b['matchesSelector']=function(_0x1a662,_0x38acad){
if((_0x1a662['ownerDocument']||_0x1a662)!==_0x35b231&&_0x5bbb59(_0x1a662),_0x38acad=_0x38acad['replace'](_0x6b62c8,'=\x27$1\x27]'),_0x202173['matchesSelector']&&_0x145221&&!_0x4a7ef9[_0x38acad+'\x20']&&(!_0x5ca01d||!_0x5ca01d['test'](_0x38acad))&&(!_0x3bee1c||!_0x3bee1c['test'](_0x38acad)))try{
var _0x380de9=_0x4d794a['call'](_0x1a662,_0x38acad);
if(_0x380de9||_0x202173['disconnectedMatch']||_0x1a662['document']&&0xb!==_0x1a662['document']['nodeType'])return _0x380de9;

}catch(_0x430528){

}return 0x0<_0x25923b(_0x38acad,_0x35b231,null,[_0x1a662])['length'];

},_0x25923b['contains']=function(_0x367c56,_0x27d9e3){
return(_0x367c56['ownerDocument']||_0x367c56)!==_0x35b231&&_0x5bbb59(_0x367c56),_0x183dee(_0x367c56,_0x27d9e3);

},_0x25923b['attr']=function(_0xe1bd55,_0x4a593c){
(_0xe1bd55['ownerDocument']||_0xe1bd55)!==_0x35b231&&_0x5bbb59(_0xe1bd55);
var _0x20e67a=_0x25450f['attrHandle'][_0x4a593c['toLowerCase']()],_0x20e67a=_0x20e67a&&_0x503582['call'](_0x25450f['attrHandle'],_0x4a593c['toLowerCase']())?_0x20e67a(_0xe1bd55,_0x4a593c,!_0x145221):void 0x0;
return void 0x0!==_0x20e67a?_0x20e67a:_0x202173['attributes']||!_0x145221?_0xe1bd55['getAttribute'](_0x4a593c):(_0x20e67a=_0xe1bd55['getAttributeNode'](_0x4a593c))&&_0x20e67a['specified']?_0x20e67a['value']:null;

},_0x25923b['escape']=function(_0x47c2f2){
return(_0x47c2f2+'')['replace'](_0x3f2063,_0x212b49);

},_0x25923b['error']=function(_0x1cedc3){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x1cedc3);

},_0x25923b['uniqueSort']=function(_0x560c57){
var _0x4079e9,_0x18c976=[],_0x1fb7b1=0x0,_0x11a502=0x0;
if(_0x3bbea8=!_0x202173['detectDuplicates'],_0x3b44e5=!_0x202173['sortStable']&&_0x560c57['slice'](0x0),_0x560c57['sort'](_0x36bdbe),_0x3bbea8){
for(;
_0x4079e9=_0x560c57[_0x11a502++];
)_0x4079e9===_0x560c57[_0x11a502]&&(_0x1fb7b1=_0x18c976['push'](_0x11a502));
for(;
_0x1fb7b1--;
)_0x560c57['splice'](_0x18c976[_0x1fb7b1],0x1);

}return _0x3b44e5=null,_0x560c57;

},_0x3957c8=_0x25923b['getText']=function(_0x50607b){
var _0x2ab0be,_0x352735='',_0x343ff4=0x0;
if(_0x2ab0be=_0x50607b['nodeType']){
if(0x1===_0x2ab0be||0x9===_0x2ab0be||0xb===_0x2ab0be){
if('string'==typeof _0x50607b['textContent'])return _0x50607b['textContent'];
for(_0x50607b=_0x50607b['firstChild'];
_0x50607b;
_0x50607b=_0x50607b['nextSibling'])_0x352735+=_0x3957c8(_0x50607b);

}else{
if(0x3===_0x2ab0be||0x4===_0x2ab0be)return _0x50607b['nodeValue'];

}
}else{
for(;
_0x2ab0be=_0x50607b[_0x343ff4++];
)_0x352735+=_0x3957c8(_0x2ab0be);

}return _0x352735;

},_0x25450f=_0x25923b['selectors']={
'cacheLength':0x32,'createPseudo':_0xd37dea,'match':_0x1a91bb,'attrHandle':{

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
'ATTR':function(_0x44db7d){
return _0x44db7d[0x1]=_0x44db7d[0x1]['replace'](_0x52c957,_0x20cd0f),_0x44db7d[0x3]=(_0x44db7d[0x3]||_0x44db7d[0x4]||_0x44db7d[0x5]||'')['replace'](_0x52c957,_0x20cd0f),'~='===_0x44db7d[0x2]&&(_0x44db7d[0x3]='\x20'+_0x44db7d[0x3]+'\x20'),_0x44db7d['slice'](0x0,0x4);

},'CHILD':function(_0x2cab15){
return _0x2cab15[0x1]=_0x2cab15[0x1]['toLowerCase'](),'nth'===_0x2cab15[0x1]['slice'](0x0,0x3)?(_0x2cab15[0x3]||_0x25923b['error'](_0x2cab15[0x0]),_0x2cab15[0x4]=+(_0x2cab15[0x4]?_0x2cab15[0x5]+(_0x2cab15[0x6]||0x1):0x2*('even'===_0x2cab15[0x3]||'odd'===_0x2cab15[0x3])),_0x2cab15[0x5]=+(_0x2cab15[0x7]+_0x2cab15[0x8]||'odd'===_0x2cab15[0x3])):_0x2cab15[0x3]&&_0x25923b['error'](_0x2cab15[0x0]),_0x2cab15;

},'PSEUDO':function(_0x2d8b3a){
var _0x59c527,_0x254657=!_0x2d8b3a[0x6]&&_0x2d8b3a[0x2];
return _0x1a91bb['CHILD']['test'](_0x2d8b3a[0x0])?null:(_0x2d8b3a[0x3]?_0x2d8b3a[0x2]=_0x2d8b3a[0x4]||_0x2d8b3a[0x5]||'':_0x254657&&_0x3ebb07['test'](_0x254657)&&(_0x59c527=_0x40936a(_0x254657,!0x0))&&(_0x59c527=_0x254657['indexOf'](')',_0x254657['length']-_0x59c527)-_0x254657['length'])&&(_0x2d8b3a[0x0]=_0x2d8b3a[0x0]['slice'](0x0,_0x59c527),_0x2d8b3a[0x2]=_0x254657['slice'](0x0,_0x59c527)),_0x2d8b3a['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x1ec983){
var _0x3e96e7=_0x1ec983['replace'](_0x52c957,_0x20cd0f)['toLowerCase']();
return'*'===_0x1ec983?function(){
return!0x0;

}:function(_0x2f0d45){
return _0x2f0d45['nodeName']&&_0x2f0d45['nodeName']['toLowerCase']()===_0x3e96e7;

};

},'CLASS':function(_0x5d2d59){
var _0x5ac189=_0x4f1228[_0x5d2d59+'\x20'];
return _0x5ac189||(_0x5ac189=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x5d2d59+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x4f1228(_0x5d2d59,function(_0x25de18){
return _0x5ac189['test']('string'==typeof _0x25de18['className']&&_0x25de18['className']||'undefined'!=typeof _0x25de18['getAttribute']&&_0x25de18['getAttribute']('class')||'');

});

},'ATTR':function(_0x3a26a9,_0x1877b3,_0x41247d){
return function(_0x25aea4){
return _0x25aea4=_0x25923b['attr'](_0x25aea4,_0x3a26a9),null==_0x25aea4?'!='===_0x1877b3:!_0x1877b3||(_0x25aea4+='','='===_0x1877b3?_0x25aea4===_0x41247d:'!='===_0x1877b3?_0x25aea4!==_0x41247d:'^='===_0x1877b3?_0x41247d&&0x0===_0x25aea4['indexOf'](_0x41247d):'*='===_0x1877b3?_0x41247d&&-0x1<_0x25aea4['indexOf'](_0x41247d):'$='===_0x1877b3?_0x41247d&&_0x25aea4['slice'](-_0x41247d['length'])===_0x41247d:'~='===_0x1877b3?-0x1<('\x20'+_0x25aea4['replace'](_0x36fca6,'\x20')+'\x20')['indexOf'](_0x41247d):'|='===_0x1877b3&&(_0x25aea4===_0x41247d||_0x25aea4['slice'](0x0,_0x41247d['length']+0x1)===_0x41247d+'-'));

};

},'CHILD':function(_0x35622f,_0x2e17f3,_0x406f0e,_0x58ff65,_0x45ab30){
var _0xd98ea1='nth'!==_0x35622f['slice'](0x0,0x3),_0x48e5b5='last'!==_0x35622f['slice'](-0x4),_0x418e7f='of-type'===_0x2e17f3;
return 0x1===_0x58ff65&&0x0===_0x45ab30?function(_0x4475e6){
return!!_0x4475e6['parentNode'];

}:function(_0x4a3596,_0x2f123e,_0x576540){
var _0x1c3431,_0x132d48,_0x2e94dd,_0x5a13ad,_0x16ca9a,_0x5a376c;
_0x2f123e=_0xd98ea1!==_0x48e5b5?'nextSibling':'previousSibling';
var _0x59eeb6=_0x4a3596['parentNode'],_0x42f0eb=_0x418e7f&&_0x4a3596['nodeName']['toLowerCase']();
_0x576540=!_0x576540&&!_0x418e7f;
var _0x51dd2d=!0x1;
if(_0x59eeb6){
if(_0xd98ea1){
for(;
_0x2f123e;
){
for(_0x5a13ad=_0x4a3596;
_0x5a13ad=_0x5a13ad[_0x2f123e];
)if(_0x418e7f?_0x5a13ad['nodeName']['toLowerCase']()===_0x42f0eb:0x1===_0x5a13ad['nodeType'])return!0x1;
_0x5a376c=_0x2f123e='only'===_0x35622f&&!_0x5a376c&&'nextSibling';

}return!0x0;

}if(_0x5a376c=[_0x48e5b5?_0x59eeb6['firstChild']:_0x59eeb6['lastChild']],_0x48e5b5&&_0x576540){
_0x5a13ad=_0x59eeb6,_0x2e94dd=_0x5a13ad[_0x1fffa8]||(_0x5a13ad[_0x1fffa8]={

}),_0x132d48=_0x2e94dd[_0x5a13ad['uniqueID']]||(_0x2e94dd[_0x5a13ad['uniqueID']]={

}),_0x1c3431=_0x132d48[_0x35622f]||[],_0x51dd2d=(_0x16ca9a=_0x1c3431[0x0]===_0x36f93b&&_0x1c3431[0x1])&&_0x1c3431[0x2];
for(_0x5a13ad=_0x16ca9a&&_0x59eeb6['childNodes'][_0x16ca9a];
_0x5a13ad=++_0x16ca9a&&_0x5a13ad&&_0x5a13ad[_0x2f123e]||(_0x51dd2d=_0x16ca9a=0x0)||_0x5a376c['pop']();
)if(0x1===_0x5a13ad['nodeType']&&++_0x51dd2d&&_0x5a13ad===_0x4a3596){
_0x132d48[_0x35622f]=[_0x36f93b,_0x16ca9a,_0x51dd2d];
break;

}
}else{
if(_0x576540&&(_0x5a13ad=_0x4a3596,_0x2e94dd=_0x5a13ad[_0x1fffa8]||(_0x5a13ad[_0x1fffa8]={

}),_0x132d48=_0x2e94dd[_0x5a13ad['uniqueID']]||(_0x2e94dd[_0x5a13ad['uniqueID']]={

}),_0x1c3431=_0x132d48[_0x35622f]||[],_0x16ca9a=_0x1c3431[0x0]===_0x36f93b&&_0x1c3431[0x1],_0x51dd2d=_0x16ca9a),!0x1===_0x51dd2d){
for(;
(_0x5a13ad=++_0x16ca9a&&_0x5a13ad&&_0x5a13ad[_0x2f123e]||(_0x51dd2d=_0x16ca9a=0x0)||_0x5a376c['pop']())&&(!(_0x418e7f?_0x5a13ad['nodeName']['toLowerCase']()===_0x42f0eb:0x1===_0x5a13ad['nodeType'])||!++_0x51dd2d||!(_0x576540&&(_0x2e94dd=_0x5a13ad[_0x1fffa8]||(_0x5a13ad[_0x1fffa8]={

}),_0x132d48=_0x2e94dd[_0x5a13ad['uniqueID']]||(_0x2e94dd[_0x5a13ad['uniqueID']]={

}),_0x132d48[_0x35622f]=[_0x36f93b,_0x51dd2d]),_0x5a13ad===_0x4a3596));
);

}
}return _0x51dd2d-=_0x45ab30,_0x51dd2d===_0x58ff65||0x0===_0x51dd2d%_0x58ff65&&0x0<=_0x51dd2d/_0x58ff65;

}
};

},'PSEUDO':function(_0x47df1d,_0x464c05){
var _0x4baa26,_0x4c5b32=_0x25450f['pseudos'][_0x47df1d]||_0x25450f['setFilters'][_0x47df1d['toLowerCase']()]||_0x25923b['error']('unsupported\x20pseudo:\x20'+_0x47df1d);
return _0x4c5b32[_0x1fffa8]?_0x4c5b32(_0x464c05):0x1<_0x4c5b32['length']?(_0x4baa26=[_0x47df1d,_0x47df1d,'',_0x464c05],_0x25450f['setFilters']['hasOwnProperty'](_0x47df1d['toLowerCase']())?_0xd37dea(function(_0x237f5d,_0x29eeb4){
for(var _0x23ff6e,_0x5cdf2c=_0x4c5b32(_0x237f5d,_0x464c05),_0x33c82c=_0x5cdf2c['length'];
_0x33c82c--;
)_0x23ff6e=_0x3a9723(_0x237f5d,_0x5cdf2c[_0x33c82c]),_0x237f5d[_0x23ff6e]=!(_0x29eeb4[_0x23ff6e]=_0x5cdf2c[_0x33c82c]);

}):function(_0x22cb69){
return _0x4c5b32(_0x22cb69,0x0,_0x4baa26);

}):_0x4c5b32;

}
},'pseudos':{
'not':_0xd37dea(function(_0x4fed5e){
var _0x310422=[],_0x463086=[],_0x2b8a54=_0x404b78(_0x4fed5e['replace'](_0x3f7332,'$1'));
return _0x2b8a54[_0x1fffa8]?_0xd37dea(function(_0x3b0873,_0x4c4dd3,_0x29a845,_0x204d24){
var _0x48aec2;
_0x29a845=_0x2b8a54(_0x3b0873,null,_0x204d24,[]);
for(_0x204d24=_0x3b0873['length'];
_0x204d24--;
)(_0x48aec2=_0x29a845[_0x204d24])&&(_0x3b0873[_0x204d24]=!(_0x4c4dd3[_0x204d24]=_0x48aec2));

}):function(_0x44925a,_0x2a9f26,_0x519267){
return _0x310422[0x0]=_0x44925a,_0x2b8a54(_0x310422,null,_0x519267,_0x463086),_0x310422[0x0]=null,!_0x463086['pop']();

};

}),'has':_0xd37dea(function(_0x44c240){
return function(_0x389e67){
return 0x0<_0x25923b(_0x44c240,_0x389e67)['length'];

};

}),'contains':_0xd37dea(function(_0x3df058){
return _0x3df058=_0x3df058['replace'](_0x52c957,_0x20cd0f),function(_0x2e0884){
return-0x1<(_0x2e0884['textContent']||_0x2e0884['innerText']||_0x3957c8(_0x2e0884))['indexOf'](_0x3df058);

};

}),'lang':_0xd37dea(function(_0x43e0b3){
return _0x17570f['test'](_0x43e0b3||'')||_0x25923b['error']('unsupported\x20lang:\x20'+_0x43e0b3),_0x43e0b3=_0x43e0b3['replace'](_0x52c957,_0x20cd0f)['toLowerCase'](),function(_0x26c1bf){
var _0xd47ec8;
do if(_0xd47ec8=_0x145221?_0x26c1bf['lang']:_0x26c1bf['getAttribute']('xml:lang')||_0x26c1bf['getAttribute']('lang'))return _0xd47ec8=_0xd47ec8['toLowerCase'](),_0xd47ec8===_0x43e0b3||0x0===_0xd47ec8['indexOf'](_0x43e0b3+'-');
while((_0x26c1bf=_0x26c1bf['parentNode'])&&0x1===_0x26c1bf['nodeType']);
return!0x1;

};

}),'target':function(_0x50dcce){
var _0x3a9c6b=_0xf469f8['location']&&_0xf469f8['location']['hash'];
return _0x3a9c6b&&_0x3a9c6b['slice'](0x1)===_0x50dcce['id'];

},'root':function(_0x59c606){
return _0x59c606===_0x2ce161;

},'focus':function(_0x9aa5bf){
return _0x9aa5bf===_0x35b231['activeElement']&&(!_0x35b231['hasFocus']||_0x35b231['hasFocus']())&&!(!_0x9aa5bf['type']&&!_0x9aa5bf['href']&&!~_0x9aa5bf['tabIndex']);

},'enabled':_0x4b9e5a(!0x1),'disabled':_0x4b9e5a(!0x0),'checked':function(_0x1e7258){
var _0x418081=_0x1e7258['nodeName']['toLowerCase']();
return'input'===_0x418081&&!!_0x1e7258['checked']||'option'===_0x418081&&!!_0x1e7258['selected'];

},'selected':function(_0x1c626b){
return _0x1c626b['parentNode']&&_0x1c626b['parentNode']['selectedIndex'],!0x0===_0x1c626b['selected'];

},'empty':function(_0x446f06){
for(_0x446f06=_0x446f06['firstChild'];
_0x446f06;
_0x446f06=_0x446f06['nextSibling'])if(0x6>_0x446f06['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x34ee2c){
return!_0x25450f['pseudos']['empty'](_0x34ee2c);

},'header':function(_0x500cd3){
return _0x168d30['test'](_0x500cd3['nodeName']);

},'input':function(_0x5e8ef9){
return _0x48f0b0['test'](_0x5e8ef9['nodeName']);

},'button':function(_0xa50ef7){
var _0x50d789=_0xa50ef7['nodeName']['toLowerCase']();
return'input'===_0x50d789&&'button'===_0xa50ef7['type']||'button'===_0x50d789;

},'text':function(_0x4d9a1f){
var _0x14edf5;
return'input'===_0x4d9a1f['nodeName']['toLowerCase']()&&'text'===_0x4d9a1f['type']&&(null==(_0x14edf5=_0x4d9a1f['getAttribute']('type'))||'text'===_0x14edf5['toLowerCase']());

},'first':_0x4e6d0c(function(){
return[0x0];

}),'last':_0x4e6d0c(function(_0x5e8f6b,_0x25d25a){
return[_0x25d25a-0x1];

}),'eq':_0x4e6d0c(function(_0x426056,_0x4d308d,_0x37a489){
return[0x0>_0x37a489?_0x37a489+_0x4d308d:_0x37a489];

}),'even':_0x4e6d0c(function(_0x3dbdb4,_0x4b4f16){
for(var _0x4b85cb=0x0;
_0x4b85cb<_0x4b4f16;
_0x4b85cb+=0x2)_0x3dbdb4['push'](_0x4b85cb);
return _0x3dbdb4;

}),'odd':_0x4e6d0c(function(_0x4d5708,_0x44d0c0){
for(var _0x5eb916=0x1;
_0x5eb916<_0x44d0c0;
_0x5eb916+=0x2)_0x4d5708['push'](_0x5eb916);
return _0x4d5708;

}),'lt':_0x4e6d0c(function(_0x5dde64,_0x3e40e1,_0x407f53){
for(_0x3e40e1=0x0>_0x407f53?_0x407f53+_0x3e40e1:_0x407f53;
0x0<=--_0x3e40e1;
)_0x5dde64['push'](_0x3e40e1);
return _0x5dde64;

}),'gt':_0x4e6d0c(function(_0x345b97,_0x3da08d,_0x9f4e6d){
for(_0x9f4e6d=0x0>_0x9f4e6d?_0x9f4e6d+_0x3da08d:_0x9f4e6d;
++_0x9f4e6d<_0x3da08d;
)_0x345b97['push'](_0x9f4e6d);
return _0x345b97;

})
}
},_0x25450f['pseudos']['nth']=_0x25450f['pseudos']['eq'];
for(_0x209519 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x25450f['pseudos'][_0x209519]=_0xe72897(_0x209519);
for(_0x209519 in{
'submit':!0x0,'reset':!0x0
})_0x25450f['pseudos'][_0x209519]=_0x354496(_0x209519);
_0x3a8a87['prototype']=_0x25450f['filters']=_0x25450f['pseudos'],_0x25450f['setFilters']=new _0x3a8a87(),_0x40936a=_0x25923b['tokenize']=function(_0x12f238,_0x52d963){
var _0x3f19e9,_0x49df9c,_0x2984b8,_0x42d5d8,_0x1060e9,_0x4abd53,_0x37d047;
if(_0x1060e9=_0x102bc7[_0x12f238+'\x20'])return _0x52d963?0x0:_0x1060e9['slice'](0x0);
_0x1060e9=_0x12f238,_0x4abd53=[];
for(_0x37d047=_0x25450f['preFilter'];
_0x1060e9;
){
_0x3f19e9&&!(_0x49df9c=_0x16007a['exec'](_0x1060e9))||(_0x49df9c&&(_0x1060e9=_0x1060e9['slice'](_0x49df9c[0x0]['length'])||_0x1060e9),_0x4abd53['push'](_0x2984b8=[])),_0x3f19e9=!0x1,(_0x49df9c=_0x184e31['exec'](_0x1060e9))&&(_0x3f19e9=_0x49df9c['shift'](),_0x2984b8['push']({
'value':_0x3f19e9,'type':_0x49df9c[0x0]['replace'](_0x3f7332,'\x20')
}),_0x1060e9=_0x1060e9['slice'](_0x3f19e9['length']));
for(_0x42d5d8 in _0x25450f['filter'])!(_0x49df9c=_0x1a91bb[_0x42d5d8]['exec'](_0x1060e9))||_0x37d047[_0x42d5d8]&&!(_0x49df9c=_0x37d047[_0x42d5d8](_0x49df9c))||(_0x3f19e9=_0x49df9c['shift'](),_0x2984b8['push']({
'value':_0x3f19e9,'type':_0x42d5d8,'matches':_0x49df9c
}),_0x1060e9=_0x1060e9['slice'](_0x3f19e9['length']));
if(!_0x3f19e9)break;

}return _0x52d963?_0x1060e9['length']:_0x1060e9?_0x25923b['error'](_0x12f238):_0x102bc7(_0x12f238,_0x4abd53)['slice'](0x0);

},_0x54953e=(_0x404b78=_0x25923b['compile']=function(_0x21b893,_0x2f77cb){
var _0xf9e2cc,_0x36578e=[],_0x24fcdc=[],_0xafac91=_0x4a7ef9[_0x21b893+'\x20'];
if(!_0xafac91){
_0x2f77cb||(_0x2f77cb=_0x40936a(_0x21b893));
for(_0xf9e2cc=_0x2f77cb['length'];
_0xf9e2cc--;
)_0xafac91=_0x35ed0(_0x2f77cb[_0xf9e2cc]),_0xafac91[_0x1fffa8]?_0x36578e['push'](_0xafac91):_0x24fcdc['push'](_0xafac91);
_0xf9e2cc=_0x4a7ef9;
var _0x4bd710=0x0<_0x36578e['length'],_0x1f8149=0x0<_0x24fcdc['length'],_0xafac91=function(_0x370a2e,_0x3bfc9c,_0x2a98c8,_0x173588,_0x391aae){
var _0x402f1b,_0x3fafbd,_0xe369e5,_0x383c97=0x0,_0x540a86='0',_0x2e7e03=_0x370a2e&&[],_0x10fd1c=[],_0x609c2=_0x4bf495,_0xb352e2=_0x370a2e||_0x1f8149&&_0x25450f['find']['TAG']('*',_0x391aae),_0x56c6e6=_0x36f93b+=null==_0x609c2?0x1:Math['random']()||0.1,_0x4798fe=_0xb352e2['length'];
for(_0x391aae&&(_0x4bf495=_0x3bfc9c===_0x35b231||_0x3bfc9c||_0x391aae);
_0x540a86!==_0x4798fe&&null!=(_0x402f1b=_0xb352e2[_0x540a86]);
_0x540a86++){
if(_0x1f8149&&_0x402f1b){
_0x3fafbd=0x0;
for(_0x3bfc9c||_0x402f1b['ownerDocument']===_0x35b231||(_0x5bbb59(_0x402f1b),_0x2a98c8=!_0x145221);
_0xe369e5=_0x24fcdc[_0x3fafbd++];
)if(_0xe369e5(_0x402f1b,_0x3bfc9c||_0x35b231,_0x2a98c8)){
_0x173588['push'](_0x402f1b);
break;

}_0x391aae&&(_0x36f93b=_0x56c6e6);

}_0x4bd710&&((_0x402f1b=!_0xe369e5&&_0x402f1b)&&_0x383c97--,_0x370a2e&&_0x2e7e03['push'](_0x402f1b));

}if(_0x383c97+=_0x540a86,_0x4bd710&&_0x540a86!==_0x383c97){
for(_0x3fafbd=0x0;
_0xe369e5=_0x36578e[_0x3fafbd++];
)_0xe369e5(_0x2e7e03,_0x10fd1c,_0x3bfc9c,_0x2a98c8);
if(_0x370a2e){
if(0x0<_0x383c97){
for(;
_0x540a86--;
)_0x2e7e03[_0x540a86]||_0x10fd1c[_0x540a86]||(_0x10fd1c[_0x540a86]=_0x347753['call'](_0x173588));

}_0x10fd1c=_0x574bc7(_0x10fd1c);

}_0x3209a8['apply'](_0x173588,_0x10fd1c),_0x391aae&&!_0x370a2e&&0x0<_0x10fd1c['length']&&0x1<_0x383c97+_0x36578e['length']&&_0x25923b['uniqueSort'](_0x173588);

}return _0x391aae&&(_0x36f93b=_0x56c6e6,_0x4bf495=_0x609c2),_0x2e7e03;

},_0xafac91=_0x4bd710?_0xd37dea(_0xafac91):_0xafac91,_0xafac91=_0xf9e2cc(_0x21b893,_0xafac91);
_0xafac91['selector']=_0x21b893;

}return _0xafac91;

},_0x3f915e=_0x25923b['select']=function(_0x541818,_0x34b89c,_0x515539,_0x317b12){
var _0x577f45,_0x10a3d1,_0x38f7f4,_0x42e35c,_0x56ad63,_0x45778e='function'==typeof _0x541818&&_0x541818,_0x16f381=!_0x317b12&&_0x40936a(_0x541818=_0x45778e['selector']||_0x541818);
if(_0x515539=_0x515539||[],0x1===_0x16f381['length']){
if(_0x10a3d1=_0x16f381[0x0]=_0x16f381[0x0]['slice'](0x0),0x2<_0x10a3d1['length']&&'ID'===(_0x38f7f4=_0x10a3d1[0x0])['type']&&0x9===_0x34b89c['nodeType']&&_0x145221&&_0x25450f['relative'][_0x10a3d1[0x1]['type']]){
if(_0x34b89c=(_0x25450f['find']['ID'](_0x38f7f4['matches'][0x0]['replace'](_0x52c957,_0x20cd0f),_0x34b89c)||[])[0x0],!_0x34b89c)return _0x515539;
_0x45778e&&(_0x34b89c=_0x34b89c['parentNode']),_0x541818=_0x541818['slice'](_0x10a3d1['shift']()['value']['length']);

}for(_0x577f45=_0x1a91bb['needsContext']['test'](_0x541818)?0x0:_0x10a3d1['length'];
_0x577f45--&&!(_0x38f7f4=_0x10a3d1[_0x577f45],_0x25450f['relative'][_0x42e35c=_0x38f7f4['type']]);
)if((_0x56ad63=_0x25450f['find'][_0x42e35c])&&(_0x317b12=_0x56ad63(_0x38f7f4['matches'][0x0]['replace'](_0x52c957,_0x20cd0f),_0x319a86['test'](_0x10a3d1[0x0]['type'])&&_0xb0019f(_0x34b89c['parentNode'])||_0x34b89c))){
if(_0x10a3d1['splice'](_0x577f45,0x1),_0x541818=_0x317b12['length']&&_0x2cb902(_0x10a3d1),!_0x541818)return _0x3209a8['apply'](_0x515539,_0x317b12),_0x515539;
break;

}
}return(_0x45778e||_0x404b78(_0x541818,_0x16f381))(_0x317b12,_0x34b89c,!_0x145221,_0x515539,!_0x34b89c||_0x319a86['test'](_0x541818)&&_0xb0019f(_0x34b89c['parentNode'])||_0x34b89c),_0x515539;

},_0x202173['sortStable']=_0x1fffa8['split']('')['sort'](_0x36bdbe)['join']('')===_0x1fffa8,_0x202173['detectDuplicates']=!!_0x3bbea8,_0x5bbb59(),_0x202173['sortDetached']=_0x39247c(function(_0x33320f){
return 0x1&_0x33320f['compareDocumentPosition'](_0x35b231['createElement']('fieldset'));

}),_0x39247c(function(_0x4d85cb){
return _0x4d85cb['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x4d85cb['firstChild']['getAttribute']('href');

})||_0x4f7a59('type|href|height|width',function(_0x8c533b,_0x132418,_0x305a14){
if(!_0x305a14)return _0x8c533b['getAttribute'](_0x132418,'type'===_0x132418['toLowerCase']()?0x1:0x2);

}),_0x202173['attributes']&&_0x39247c(function(_0x2a76b7){
return _0x2a76b7['innerHTML']='<input/>',_0x2a76b7['firstChild']['setAttribute']('value',''),''===_0x2a76b7['firstChild']['getAttribute']('value');

})||_0x4f7a59('value',function(_0x34b4b6,_0x5d3b56,_0x3bc7fb){
if(!_0x3bc7fb&&'input'===_0x34b4b6['nodeName']['toLowerCase']())return _0x34b4b6['defaultValue'];

}),_0x39247c(function(_0xda7a1b){
return null==_0xda7a1b['getAttribute']('disabled');

})||_0x4f7a59('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x431858,_0x177090,_0x35ecb6){
var _0x252154;
if(!_0x35ecb6)return!0x0===_0x431858[_0x177090]?_0x177090['toLowerCase']():(_0x252154=_0x431858['getAttributeNode'](_0x177090))&&_0x252154['specified']?_0x252154['value']:null;

}),_0x25923b),_0x205256['find']=_0x54953e,_0x205256['expr']=_0x54953e['selectors'],_0x205256['expr'][':']=_0x205256['expr']['pseudos'],_0x205256['uniqueSort']=_0x205256['unique']=_0x54953e['uniqueSort'],_0x205256['text']=_0x54953e['getText'],_0x205256['isXMLDoc']=_0x54953e['isXML'],_0x205256['contains']=_0x54953e['contains'],_0x205256['escapeSelector']=_0x54953e['escape'];
var _0x1351b7=function(_0x4f9281,_0x1be371,_0x1e9f46){
for(var _0x589617=[],_0xf2338d=void 0x0!==_0x1e9f46;
(_0x4f9281=_0x4f9281[_0x1be371])&&0x9!==_0x4f9281['nodeType'];
)if(0x1===_0x4f9281['nodeType']){
if(_0xf2338d&&_0x205256(_0x4f9281)['is'](_0x1e9f46))break;
_0x589617['push'](_0x4f9281);

}return _0x589617;

},_0x1fa301=function(_0x5173dc,_0x404624){
for(var _0x47412c=[];
_0x5173dc;
_0x5173dc=_0x5173dc['nextSibling'])0x1===_0x5173dc['nodeType']&&_0x5173dc!==_0x404624&&_0x47412c['push'](_0x5173dc);
return _0x47412c;

},_0x4caffb=_0x205256['expr']['match']['needsContext'],_0x55f88b=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x5773ae=/^.[^:#\[\.,]*$/;
_0x205256['filter']=function(_0x2aeae4,_0x12344b,_0x529595){
var _0x287ec3=_0x12344b[0x0];
return _0x529595&&(_0x2aeae4=':not('+_0x2aeae4+')'),0x1===_0x12344b['length']&&0x1===_0x287ec3['nodeType']?_0x205256['find']['matchesSelector'](_0x287ec3,_0x2aeae4)?[_0x287ec3]:[]:_0x205256['find']['matches'](_0x2aeae4,_0x205256['grep'](_0x12344b,function(_0x4db663){
return 0x1===_0x4db663['nodeType'];

}));

},_0x205256['fn']['extend']({
'find':function(_0x940d8a){
var _0x57fb3,_0x4d0a8f,_0x41ce7c=this['length'],_0x4539fd=this;
if('string'!=typeof _0x940d8a)return this['pushStack'](_0x205256(_0x940d8a)['filter'](function(){
for(_0x57fb3=0x0;
_0x57fb3<_0x41ce7c;
_0x57fb3++)if(_0x205256['contains'](_0x4539fd[_0x57fb3],this))return!0x0;

}));
_0x4d0a8f=this['pushStack']([]);
for(_0x57fb3=0x0;
_0x57fb3<_0x41ce7c;
_0x57fb3++)_0x205256['find'](_0x940d8a,_0x4539fd[_0x57fb3],_0x4d0a8f);
return 0x1<_0x41ce7c?_0x205256['uniqueSort'](_0x4d0a8f):_0x4d0a8f;

},'filter':function(_0x533591){
return this['pushStack'](_0x438cc6(this,_0x533591||[],!0x1));

},'not':function(_0x4a6f4b){
return this['pushStack'](_0x438cc6(this,_0x4a6f4b||[],!0x0));

},'is':function(_0x1b4bd4){
return!!_0x438cc6(this,'string'==typeof _0x1b4bd4&&_0x4caffb['test'](_0x1b4bd4)?_0x205256(_0x1b4bd4):_0x1b4bd4||[],!0x1)['length'];

}
});
var _0x445443,_0x385f4f=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x205256['fn']['init']=function(_0x383cbf,_0x411e91,_0x1df27c){
var _0x5e79e4,_0x5500c5;
if(!_0x383cbf)return this;
if(_0x1df27c=_0x1df27c||_0x445443,'string'==typeof _0x383cbf){
if(_0x5e79e4='<'===_0x383cbf[0x0]&&'>'===_0x383cbf[_0x383cbf['length']-0x1]&&0x3<=_0x383cbf['length']?[null,_0x383cbf,null]:_0x385f4f['exec'](_0x383cbf),!_0x5e79e4||!_0x5e79e4[0x1]&&_0x411e91)return!_0x411e91||_0x411e91['jquery']?(_0x411e91||_0x1df27c)['find'](_0x383cbf):this['constructor'](_0x411e91)['find'](_0x383cbf);
if(_0x5e79e4[0x1]){
if(_0x411e91=_0x411e91 instanceof _0x205256?_0x411e91[0x0]:_0x411e91,_0x205256['merge'](this,_0x205256['parseHTML'](_0x5e79e4[0x1],_0x411e91&&_0x411e91['nodeType']?_0x411e91['ownerDocument']||_0x411e91:_0x353e32,!0x0)),_0x55f88b['test'](_0x5e79e4[0x1])&&_0x205256['isPlainObject'](_0x411e91)){
for(_0x5e79e4 in _0x411e91)_0x205256['isFunction'](this[_0x5e79e4])?this[_0x5e79e4](_0x411e91[_0x5e79e4]):this['attr'](_0x5e79e4,_0x411e91[_0x5e79e4]);

}return this;

}return _0x5500c5=_0x353e32['getElementById'](_0x5e79e4[0x2]),_0x5500c5&&(this[0x0]=_0x5500c5,this['length']=0x1),this;

}return _0x383cbf['nodeType']?(this[0x0]=_0x383cbf,this['length']=0x1,this):_0x205256['isFunction'](_0x383cbf)?void 0x0!==_0x1df27c['ready']?_0x1df27c['ready'](_0x383cbf):_0x383cbf(_0x205256):_0x205256['makeArray'](_0x383cbf,this);

})['prototype']=_0x205256['fn'],_0x445443=_0x205256(_0x353e32);
var _0x553bb7=/^(?:parents|prev(?:Until|All))/,_0x3e8a91={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x205256['fn']['extend']({
'has':function(_0x48e98f){
var _0x35b5e5=_0x205256(_0x48e98f,this),_0x4acf83=_0x35b5e5['length'];
return this['filter'](function(){
for(var _0x406c7e=0x0;
_0x406c7e<_0x4acf83;
_0x406c7e++)if(_0x205256['contains'](this,_0x35b5e5[_0x406c7e]))return!0x0;

});

},'closest':function(_0x39f5f6,_0x1031f9){
var _0x3f8779,_0x2eb02c=0x0,_0x44be06=this['length'],_0x4c35bc=[],_0x4187c7='string'!=typeof _0x39f5f6&&_0x205256(_0x39f5f6);
if(!_0x4caffb['test'](_0x39f5f6)){
for(;
_0x2eb02c<_0x44be06;
_0x2eb02c++)for(_0x3f8779=this[_0x2eb02c];
_0x3f8779&&_0x3f8779!==_0x1031f9;
_0x3f8779=_0x3f8779['parentNode'])if(0xb>_0x3f8779['nodeType']&&(_0x4187c7?-0x1<_0x4187c7['index'](_0x3f8779):0x1===_0x3f8779['nodeType']&&_0x205256['find']['matchesSelector'](_0x3f8779,_0x39f5f6))){
_0x4c35bc['push'](_0x3f8779);
break;

}
}return this['pushStack'](0x1<_0x4c35bc['length']?_0x205256['uniqueSort'](_0x4c35bc):_0x4c35bc);

},'index':function(_0x19837f){
return _0x19837f?'string'==typeof _0x19837f?_0x4c2272['call'](_0x205256(_0x19837f),this[0x0]):_0x4c2272['call'](this,_0x19837f['jquery']?_0x19837f[0x0]:_0x19837f):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x39a4d6,_0x15e55e){
return this['pushStack'](_0x205256['uniqueSort'](_0x205256['merge'](this['get'](),_0x205256(_0x39a4d6,_0x15e55e))));

},'addBack':function(_0xe52b8a){
return this['add'](null==_0xe52b8a?this['prevObject']:this['prevObject']['filter'](_0xe52b8a));

}
}),_0x205256['each']({
'parent':function(_0x4fffef){
return(_0x4fffef=_0x4fffef['parentNode'])&&0xb!==_0x4fffef['nodeType']?_0x4fffef:null;

},'parents':function(_0x265828){
return _0x1351b7(_0x265828,'parentNode');

},'parentsUntil':function(_0x254fb3,_0x293ae9,_0x5e5ab2){
return _0x1351b7(_0x254fb3,'parentNode',_0x5e5ab2);

},'next':function(_0x33627f){
return _0x509f40(_0x33627f,'nextSibling');

},'prev':function(_0x3f0615){
return _0x509f40(_0x3f0615,'previousSibling');

},'nextAll':function(_0x54b223){
return _0x1351b7(_0x54b223,'nextSibling');

},'prevAll':function(_0x45c88e){
return _0x1351b7(_0x45c88e,'previousSibling');

},'nextUntil':function(_0x46c1b0,_0x3a5ece,_0x4c8852){
return _0x1351b7(_0x46c1b0,'nextSibling',_0x4c8852);

},'prevUntil':function(_0x46a0c2,_0x5ec414,_0x127638){
return _0x1351b7(_0x46a0c2,'previousSibling',_0x127638);

},'siblings':function(_0x1eed10){
return _0x1fa301((_0x1eed10['parentNode']||{

})['firstChild'],_0x1eed10);

},'children':function(_0x3cdf98){
return _0x1fa301(_0x3cdf98['firstChild']);

},'contents':function(_0x5f158e){
return _0x31c386(_0x5f158e,'iframe')?_0x5f158e['contentDocument']:(_0x31c386(_0x5f158e,'template')&&(_0x5f158e=_0x5f158e['content']||_0x5f158e),_0x205256['merge']([],_0x5f158e['childNodes']));

}
},function(_0x50b700,_0x27dd1c){
_0x205256['fn'][_0x50b700]=function(_0x4f1516,_0x58ad5d){
var _0x1a4fd3=_0x205256['map'](this,_0x27dd1c,_0x4f1516);
return'Until'!==_0x50b700['slice'](-0x5)&&(_0x58ad5d=_0x4f1516),_0x58ad5d&&'string'==typeof _0x58ad5d&&(_0x1a4fd3=_0x205256['filter'](_0x58ad5d,_0x1a4fd3)),0x1<this['length']&&(_0x3e8a91[_0x50b700]||_0x205256['uniqueSort'](_0x1a4fd3),_0x553bb7['test'](_0x50b700)&&_0x1a4fd3['reverse']()),this['pushStack'](_0x1a4fd3);

};

});
var _0x1b858e=/[^\x20\t\r\n\f]+/g;
_0x205256['Callbacks']=function(_0x24ed85){
var _0x32197f;
if('string'==typeof _0x24ed85){
var _0x3c5404={

};
_0x32197f=(_0x205256['each'](_0x24ed85['match'](_0x1b858e)||[],function(_0x32cef5,_0x2b0d8f){
_0x3c5404[_0x2b0d8f]=!0x0;

}),_0x3c5404);

}else _0x32197f=_0x205256['extend']({

},_0x24ed85);
_0x24ed85=_0x32197f;
var _0x204505,_0x5c1644,_0x463afc,_0xb59571,_0x38b5a2=[],_0x12caeb=[],_0x5bd808=-0x1,_0x30cc81=function(){
_0xb59571=_0xb59571||_0x24ed85['once'];
for(_0x463afc=_0x204505=!0x0;
_0x12caeb['length'];
_0x5bd808=-0x1)for(_0x5c1644=_0x12caeb['shift']();
++_0x5bd808<_0x38b5a2['length'];
)!0x1===_0x38b5a2[_0x5bd808]['apply'](_0x5c1644[0x0],_0x5c1644[0x1])&&_0x24ed85['stopOnFalse']&&(_0x5bd808=_0x38b5a2['length'],_0x5c1644=!0x1);
_0x24ed85['memory']||(_0x5c1644=!0x1),_0x204505=!0x1,_0xb59571&&(_0x38b5a2=_0x5c1644?[]:'');

},_0x1239cc={
'add':function(){
return _0x38b5a2&&(_0x5c1644&&!_0x204505&&(_0x5bd808=_0x38b5a2['length']-0x1,_0x12caeb['push'](_0x5c1644)),function _0x3a5aef(_0x3bff57){
_0x205256['each'](_0x3bff57,function(_0x28d50f,_0x1260a7){
_0x205256['isFunction'](_0x1260a7)?_0x24ed85['unique']&&_0x1239cc['has'](_0x1260a7)||_0x38b5a2['push'](_0x1260a7):_0x1260a7&&_0x1260a7['length']&&'string'!==_0x205256['type'](_0x1260a7)&&_0x3a5aef(_0x1260a7);

});

}(arguments),_0x5c1644&&!_0x204505&&_0x30cc81()),this;

},'remove':function(){
return _0x205256['each'](arguments,function(_0x5c18ce,_0x45eecf){
for(var _0xab8c20;
-0x1<(_0xab8c20=_0x205256['inArray'](_0x45eecf,_0x38b5a2,_0xab8c20));
)_0x38b5a2['splice'](_0xab8c20,0x1),_0xab8c20<=_0x5bd808&&_0x5bd808--;

}),this;

},'has':function(_0xe47775){
return _0xe47775?-0x1<_0x205256['inArray'](_0xe47775,_0x38b5a2):0x0<_0x38b5a2['length'];

},'empty':function(){
return _0x38b5a2&&(_0x38b5a2=[]),this;

},'disable':function(){
return _0xb59571=_0x12caeb=[],_0x38b5a2=_0x5c1644='',this;

},'disabled':function(){
return!_0x38b5a2;

},'lock':function(){
return _0xb59571=_0x12caeb=[],_0x5c1644||_0x204505||(_0x38b5a2=_0x5c1644=''),this;

},'locked':function(){
return!!_0xb59571;

},'fireWith':function(_0x4eacea,_0x507661){
return _0xb59571||(_0x507661=_0x507661||[],_0x507661=[_0x4eacea,_0x507661['slice']?_0x507661['slice']():_0x507661],_0x12caeb['push'](_0x507661),_0x204505||_0x30cc81()),this;

},'fire':function(){
return _0x1239cc['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x463afc;

}
};
return _0x1239cc;

},_0x205256['extend']({
'Deferred':function(_0x2f0396){
var _0x34906a=[['notify','progress',_0x205256['Callbacks']('memory'),_0x205256['Callbacks']('memory'),0x2],['resolve','done',_0x205256['Callbacks']('once\x20memory'),_0x205256['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x205256['Callbacks']('once\x20memory'),_0x205256['Callbacks']('once\x20memory'),0x1,'rejected']],_0x161493='pending',_0x5886f1={
'state':function(){
return _0x161493;

},'always':function(){
return _0x4d2fb6['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x34379e){
return _0x5886f1['then'](null,_0x34379e);

},'pipe':function(){
var _0xd4bb88=arguments;
return _0x205256['Deferred'](function(_0x456d0e){
_0x205256['each'](_0x34906a,function(_0x2f7892,_0x103293){
var _0x5d1ba0=_0x205256['isFunction'](_0xd4bb88[_0x103293[0x4]])&&_0xd4bb88[_0x103293[0x4]];
_0x4d2fb6[_0x103293[0x1]](function(){
var _0x52814f=_0x5d1ba0&&_0x5d1ba0['apply'](this,arguments);
_0x52814f&&_0x205256['isFunction'](_0x52814f['promise'])?_0x52814f['promise']()['progress'](_0x456d0e['notify'])['done'](_0x456d0e['resolve'])['fail'](_0x456d0e['reject']):_0x456d0e[_0x103293[0x0]+'With'](this,_0x5d1ba0?[_0x52814f]:arguments);

});

}),_0xd4bb88=null;

})['promise']();

},'then':function(_0x57ea82,_0x5c90b1,_0x3b0d81){
function _0x257e4b(_0x4581f1,_0x1f670c,_0x427d0b,_0x35d456){
return function(){
var _0x34593e=this,_0x733eb0=arguments,_0x55f9d0=function(){
var _0x193305,_0x4777ef;
if(!(_0x4581f1<_0x3b161f)){
if(_0x193305=_0x427d0b['apply'](_0x34593e,_0x733eb0),_0x193305===_0x1f670c['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x4777ef=_0x193305&&('object'==typeof _0x193305||'function'==typeof _0x193305)&&_0x193305['then'],_0x205256['isFunction'](_0x4777ef)?_0x35d456?_0x4777ef['call'](_0x193305,_0x257e4b(_0x3b161f,_0x1f670c,_0x367ce0,_0x35d456),_0x257e4b(_0x3b161f,_0x1f670c,_0x1c6da0,_0x35d456)):(_0x3b161f++,_0x4777ef['call'](_0x193305,_0x257e4b(_0x3b161f,_0x1f670c,_0x367ce0,_0x35d456),_0x257e4b(_0x3b161f,_0x1f670c,_0x1c6da0,_0x35d456),_0x257e4b(_0x3b161f,_0x1f670c,_0x367ce0,_0x1f670c['notifyWith']))):(_0x427d0b!==_0x367ce0&&(_0x34593e=void 0x0,_0x733eb0=[_0x193305]),(_0x35d456||_0x1f670c['resolveWith'])(_0x34593e,_0x733eb0));

}
},_0x6b90a3=_0x35d456?_0x55f9d0:function(){
try{
_0x55f9d0();

}catch(_0x5b3a01){
_0x205256['Deferred']['exceptionHook']&&_0x205256['Deferred']['exceptionHook'](_0x5b3a01,_0x6b90a3['stackTrace']),_0x4581f1+0x1>=_0x3b161f&&(_0x427d0b!==_0x1c6da0&&(_0x34593e=void 0x0,_0x733eb0=[_0x5b3a01]),_0x1f670c['rejectWith'](_0x34593e,_0x733eb0));

}
};
_0x4581f1?_0x6b90a3():(_0x205256['Deferred']['getStackHook']&&(_0x6b90a3['stackTrace']=_0x205256['Deferred']['getStackHook']()),_0x270f3e['setTimeout'](_0x6b90a3));

};

}var _0x3b161f=0x0;
return _0x205256['Deferred'](function(_0x43a1f3){
_0x34906a[0x0][0x3]['add'](_0x257e4b(0x0,_0x43a1f3,_0x205256['isFunction'](_0x3b0d81)?_0x3b0d81:_0x367ce0,_0x43a1f3['notifyWith'])),_0x34906a[0x1][0x3]['add'](_0x257e4b(0x0,_0x43a1f3,_0x205256['isFunction'](_0x57ea82)?_0x57ea82:_0x367ce0)),_0x34906a[0x2][0x3]['add'](_0x257e4b(0x0,_0x43a1f3,_0x205256['isFunction'](_0x5c90b1)?_0x5c90b1:_0x1c6da0));

})['promise']();

},'promise':function(_0x13d5d8){
return null!=_0x13d5d8?_0x205256['extend'](_0x13d5d8,_0x5886f1):_0x5886f1;

}
},_0x4d2fb6={

};
return _0x205256['each'](_0x34906a,function(_0x5bd5d7,_0x12e4b6){
var _0x393087=_0x12e4b6[0x2],_0xcc1c5b=_0x12e4b6[0x5];
_0x5886f1[_0x12e4b6[0x1]]=_0x393087['add'],_0xcc1c5b&&_0x393087['add'](function(){
_0x161493=_0xcc1c5b;

},_0x34906a[0x3-_0x5bd5d7][0x2]['disable'],_0x34906a[0x0][0x2]['lock']),_0x393087['add'](_0x12e4b6[0x3]['fire']),_0x4d2fb6[_0x12e4b6[0x0]]=function(){
return _0x4d2fb6[_0x12e4b6[0x0]+'With'](this===_0x4d2fb6?void 0x0:this,arguments),this;

},_0x4d2fb6[_0x12e4b6[0x0]+'With']=_0x393087['fireWith'];

}),_0x5886f1['promise'](_0x4d2fb6),_0x2f0396&&_0x2f0396['call'](_0x4d2fb6,_0x4d2fb6),_0x4d2fb6;

},'when':function(_0xbd4838){
var _0x4026f8=arguments['length'],_0x5eeb15=_0x4026f8,_0x2c8ce8=Array(_0x5eeb15),_0x6c0172=_0x2d5a75['call'](arguments),_0x5b799f=_0x205256['Deferred'](),_0x2c2f76=function(_0x1ab6d4){
return function(_0x4ac1e5){
_0x2c8ce8[_0x1ab6d4]=this,_0x6c0172[_0x1ab6d4]=0x1<arguments['length']?_0x2d5a75['call'](arguments):_0x4ac1e5,--_0x4026f8||_0x5b799f['resolveWith'](_0x2c8ce8,_0x6c0172);

};

};
if(0x1>=_0x4026f8&&(_0x192660(_0xbd4838,_0x5b799f['done'](_0x2c2f76(_0x5eeb15))['resolve'],_0x5b799f['reject'],!_0x4026f8),'pending'===_0x5b799f['state']()||_0x205256['isFunction'](_0x6c0172[_0x5eeb15]&&_0x6c0172[_0x5eeb15]['then'])))return _0x5b799f['then']();
for(;
_0x5eeb15--;
)_0x192660(_0x6c0172[_0x5eeb15],_0x2c2f76(_0x5eeb15),_0x5b799f['reject']);
return _0x5b799f['promise']();

}
});
var _0x2bd966=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x205256['Deferred']['exceptionHook']=function(_0x30dd8b,_0x3aac5d){
_0x270f3e['console']&&_0x270f3e['console']['warn']&&_0x30dd8b&&_0x2bd966['test'](_0x30dd8b['name'])&&_0x270f3e['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x30dd8b['message'],_0x30dd8b['stack'],_0x3aac5d);

},_0x205256['readyException']=function(_0x8e97b0){
_0x270f3e['setTimeout'](function(){
throw _0x8e97b0;

});

};
var _0xbbdb23=_0x205256['Deferred']();
_0x205256['fn']['ready']=function(_0xda0543){
return _0xbbdb23['then'](_0xda0543)['catch'](function(_0xd37d16){
_0x205256['readyException'](_0xd37d16);

}),this;

},_0x205256['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x2843d4){
(!0x0===_0x2843d4?--_0x205256['readyWait']:_0x205256['isReady'])||(_0x205256['isReady']=!0x0,!0x0!==_0x2843d4&&0x0<--_0x205256['readyWait']||_0xbbdb23['resolveWith'](_0x353e32,[_0x205256]));

}
}),_0x205256['ready']['then']=_0xbbdb23['then'],'complete'===_0x353e32['readyState']||'loading'!==_0x353e32['readyState']&&!_0x353e32['documentElement']['doScroll']?_0x270f3e['setTimeout'](_0x205256['ready']):(_0x353e32['addEventListener']('DOMContentLoaded',_0x509076),_0x270f3e['addEventListener']('load',_0x509076));
var _0x384c8b=function(_0x3ae598,_0x5ccf5f,_0xb1cb2d,_0x331721,_0x5e884a,_0xafa578,_0x2a88ad){
var _0x1f6b67=0x0,_0x3f8c27=_0x3ae598['length'],_0x26ca4c=null==_0xb1cb2d;
if('object'===_0x205256['type'](_0xb1cb2d)){
for(_0x1f6b67 in(_0x5e884a=!0x0,_0xb1cb2d))_0x384c8b(_0x3ae598,_0x5ccf5f,_0x1f6b67,_0xb1cb2d[_0x1f6b67],!0x0,_0xafa578,_0x2a88ad);

}else{
if(void 0x0!==_0x331721&&(_0x5e884a=!0x0,_0x205256['isFunction'](_0x331721)||(_0x2a88ad=!0x0),_0x26ca4c&&(_0x2a88ad?(_0x5ccf5f['call'](_0x3ae598,_0x331721),_0x5ccf5f=null):(_0x26ca4c=_0x5ccf5f,_0x5ccf5f=function(_0x893313,_0x4d0053,_0x5bd2f2){
return _0x26ca4c['call'](_0x205256(_0x893313),_0x5bd2f2);

})),_0x5ccf5f)){
for(;
_0x1f6b67<_0x3f8c27;
_0x1f6b67++)_0x5ccf5f(_0x3ae598[_0x1f6b67],_0xb1cb2d,_0x2a88ad?_0x331721:_0x331721['call'](_0x3ae598[_0x1f6b67],_0x1f6b67,_0x5ccf5f(_0x3ae598[_0x1f6b67],_0xb1cb2d)));

}
}return _0x5e884a?_0x3ae598:_0x26ca4c?_0x5ccf5f['call'](_0x3ae598):_0x3f8c27?_0x5ccf5f(_0x3ae598[0x0],_0xb1cb2d):_0xafa578;

},_0x17b8cf=function(_0x1216b8){
return 0x1===_0x1216b8['nodeType']||0x9===_0x1216b8['nodeType']||!+_0x1216b8['nodeType'];

};
_0x9e2000['uid']=0x1,_0x9e2000['prototype']={
'cache':function(_0xb7907a){
var _0x196688=_0xb7907a[this['expando']];
return _0x196688||(_0x196688={

},_0x17b8cf(_0xb7907a)&&(_0xb7907a['nodeType']?_0xb7907a[this['expando']]=_0x196688:Object['defineProperty'](_0xb7907a,this['expando'],{
'value':_0x196688,'configurable':!0x0
}))),_0x196688;

},'set':function(_0x12c371,_0x1fda72,_0x2de70e){
var _0x2b5bf7;
_0x12c371=this['cache'](_0x12c371);
if('string'==typeof _0x1fda72)_0x12c371[_0x205256['camelCase'](_0x1fda72)]=_0x2de70e;
else{
for(_0x2b5bf7 in _0x1fda72)_0x12c371[_0x205256['camelCase'](_0x2b5bf7)]=_0x1fda72[_0x2b5bf7];

}return _0x12c371;

},'get':function(_0x5b5fa0,_0x9f88ac){
return void 0x0===_0x9f88ac?this['cache'](_0x5b5fa0):_0x5b5fa0[this['expando']]&&_0x5b5fa0[this['expando']][_0x205256['camelCase'](_0x9f88ac)];

},'access':function(_0x365026,_0x2f1f00,_0x3d19f9){
return void 0x0===_0x2f1f00||_0x2f1f00&&'string'==typeof _0x2f1f00&&void 0x0===_0x3d19f9?this['get'](_0x365026,_0x2f1f00):(this['set'](_0x365026,_0x2f1f00,_0x3d19f9),void 0x0!==_0x3d19f9?_0x3d19f9:_0x2f1f00);

},'remove':function(_0x296f28,_0x17587b){
var _0x3c42e2,_0x350b90=_0x296f28[this['expando']];
if(void 0x0!==_0x350b90){
if(void 0x0!==_0x17587b){
Array['isArray'](_0x17587b)?_0x17587b=_0x17587b['map'](_0x205256['camelCase']):(_0x17587b=_0x205256['camelCase'](_0x17587b),_0x17587b=_0x17587b in _0x350b90?[_0x17587b]:_0x17587b['match'](_0x1b858e)||[]);
for(_0x3c42e2=_0x17587b['length'];
_0x3c42e2--;
)delete _0x350b90[_0x17587b[_0x3c42e2]];

}(void 0x0===_0x17587b||_0x205256['isEmptyObject'](_0x350b90))&&(_0x296f28['nodeType']?_0x296f28[this['expando']]=void 0x0:delete _0x296f28[this['expando']]);

}
},'hasData':function(_0x259206){
return _0x259206=_0x259206[this['expando']],void 0x0!==_0x259206&&!_0x205256['isEmptyObject'](_0x259206);

}
};
var _0x869c51=new _0x9e2000(),_0x130143=new _0x9e2000(),_0x522b5f=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x3818ac=/[A-Z]/g;
_0x205256['extend']({
'hasData':function(_0x1bc125){
return _0x130143['hasData'](_0x1bc125)||_0x869c51['hasData'](_0x1bc125);

},'data':function(_0x193433,_0x32f00d,_0x154c09){
return _0x130143['access'](_0x193433,_0x32f00d,_0x154c09);

},'removeData':function(_0x392d19,_0x4486e5){
_0x130143['remove'](_0x392d19,_0x4486e5);

},'_data':function(_0x19cc49,_0x4ce731,_0x4477f6){
return _0x869c51['access'](_0x19cc49,_0x4ce731,_0x4477f6);

},'_removeData':function(_0x37f6c1,_0x54c81b){
_0x869c51['remove'](_0x37f6c1,_0x54c81b);

}
}),_0x205256['fn']['extend']({
'data':function(_0x45e9a9,_0x413b02){
var _0x32ec16,_0x52e3de,_0x23959c,_0xb29a61=this[0x0],_0x8b89f2=_0xb29a61&&_0xb29a61['attributes'];
if(void 0x0===_0x45e9a9){
if(this['length']&&(_0x23959c=_0x130143['get'](_0xb29a61),0x1===_0xb29a61['nodeType']&&!_0x869c51['get'](_0xb29a61,'hasDataAttrs'))){
for(_0x32ec16=_0x8b89f2['length'];
_0x32ec16--;
)_0x8b89f2[_0x32ec16]&&(_0x52e3de=_0x8b89f2[_0x32ec16]['name'],0x0===_0x52e3de['indexOf']('data-')&&(_0x52e3de=_0x205256['camelCase'](_0x52e3de['slice'](0x5)),_0x1d8283(_0xb29a61,_0x52e3de,_0x23959c[_0x52e3de])));
_0x869c51['set'](_0xb29a61,'hasDataAttrs',!0x0);

}return _0x23959c;

}return'object'==typeof _0x45e9a9?this['each'](function(){
_0x130143['set'](this,_0x45e9a9);

}):_0x384c8b(this,function(_0x374a5b){
var _0x55cb2d;
if(_0xb29a61&&void 0x0===_0x374a5b){
if((_0x55cb2d=_0x130143['get'](_0xb29a61,_0x45e9a9),void 0x0!==_0x55cb2d)||(_0x55cb2d=_0x1d8283(_0xb29a61,_0x45e9a9),void 0x0!==_0x55cb2d))return _0x55cb2d;

}else this['each'](function(){
_0x130143['set'](this,_0x45e9a9,_0x374a5b);

});

},null,_0x413b02,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x194bf5){
return this['each'](function(){
_0x130143['remove'](this,_0x194bf5);

});

}
}),_0x205256['extend']({
'queue':function(_0x48d6c7,_0x13c029,_0x3f6dc0){
var _0x33b04b;
if(_0x48d6c7)return _0x13c029=(_0x13c029||'fx')+'queue',_0x33b04b=_0x869c51['get'](_0x48d6c7,_0x13c029),_0x3f6dc0&&(!_0x33b04b||Array['isArray'](_0x3f6dc0)?_0x33b04b=_0x869c51['access'](_0x48d6c7,_0x13c029,_0x205256['makeArray'](_0x3f6dc0)):_0x33b04b['push'](_0x3f6dc0)),_0x33b04b||[];

},'dequeue':function(_0x463000,_0x558298){
_0x558298=_0x558298||'fx';
var _0x4d638c=_0x205256['queue'](_0x463000,_0x558298),_0x29dde3=_0x4d638c['length'],_0x58fc77=_0x4d638c['shift'](),_0x4b5517=_0x205256['_queueHooks'](_0x463000,_0x558298),_0x597394=function(){
_0x205256['dequeue'](_0x463000,_0x558298);

};
'inprogress'===_0x58fc77&&(_0x58fc77=_0x4d638c['shift'](),_0x29dde3--),_0x58fc77&&('fx'===_0x558298&&_0x4d638c['unshift']('inprogress'),delete _0x4b5517['stop'],_0x58fc77['call'](_0x463000,_0x597394,_0x4b5517)),!_0x29dde3&&_0x4b5517&&_0x4b5517['empty']['fire']();

},'_queueHooks':function(_0x1a4c55,_0x3e712d){
var _0x324e5d=_0x3e712d+'queueHooks';
return _0x869c51['get'](_0x1a4c55,_0x324e5d)||_0x869c51['access'](_0x1a4c55,_0x324e5d,{
'empty':_0x205256['Callbacks']('once\x20memory')['add'](function(){
_0x869c51['remove'](_0x1a4c55,[_0x3e712d+'queue',_0x324e5d]);

})
});

}
}),_0x205256['fn']['extend']({
'queue':function(_0x197491,_0xd92024){
var _0x3ca6f9=0x2;
return'string'!=typeof _0x197491&&(_0xd92024=_0x197491,_0x197491='fx',_0x3ca6f9--),arguments['length']<_0x3ca6f9?_0x205256['queue'](this[0x0],_0x197491):void 0x0===_0xd92024?this:this['each'](function(){
var _0x1dea62=_0x205256['queue'](this,_0x197491,_0xd92024);
_0x205256['_queueHooks'](this,_0x197491),'fx'===_0x197491&&'inprogress'!==_0x1dea62[0x0]&&_0x205256['dequeue'](this,_0x197491);

});

},'dequeue':function(_0x1c2600){
return this['each'](function(){
_0x205256['dequeue'](this,_0x1c2600);

});

},'clearQueue':function(_0x3061d8){
return this['queue'](_0x3061d8||'fx',[]);

},'promise':function(_0x3589bb,_0x4239a2){
var _0x7e66fd,_0x18b8a7=0x1,_0x3d20de=_0x205256['Deferred'](),_0x2a0e5c=this,_0x440f2a=this['length'],_0xa4e27b=function(){
--_0x18b8a7||_0x3d20de['resolveWith'](_0x2a0e5c,[_0x2a0e5c]);

};
'string'!=typeof _0x3589bb&&(_0x4239a2=_0x3589bb,_0x3589bb=void 0x0);
for(_0x3589bb=_0x3589bb||'fx';
_0x440f2a--;
)(_0x7e66fd=_0x869c51['get'](_0x2a0e5c[_0x440f2a],_0x3589bb+'queueHooks'))&&_0x7e66fd['empty']&&(_0x18b8a7++,_0x7e66fd['empty']['add'](_0xa4e27b));
return _0xa4e27b(),_0x3d20de['promise'](_0x4239a2);

}
});
var _0x41d537=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x454932=RegExp('^(?:([+-])=|)('+_0x41d537+')([a-z%]*)$','i'),_0x27c8b3=['Top','Right','Bottom','Left'],_0x34d0b6=function(_0x12d21f,_0x38b4a7){
return _0x12d21f=_0x38b4a7||_0x12d21f,'none'===_0x12d21f['style']['display']||''===_0x12d21f['style']['display']&&_0x205256['contains'](_0x12d21f['ownerDocument'],_0x12d21f)&&'none'===_0x205256['css'](_0x12d21f,'display');

},_0x4394d6=function(_0x472137,_0x92ef58,_0x5d3454,_0x3ef561){
var _0x434ddb,_0xf9c1f9={

};
for(_0x434ddb in _0x92ef58)_0xf9c1f9[_0x434ddb]=_0x472137['style'][_0x434ddb],_0x472137['style'][_0x434ddb]=_0x92ef58[_0x434ddb];
_0x5d3454=_0x5d3454['apply'](_0x472137,_0x3ef561||[]);
for(_0x434ddb in _0x92ef58)_0x472137['style'][_0x434ddb]=_0xf9c1f9[_0x434ddb];
return _0x5d3454;

},_0x3b9d42={

};
_0x205256['fn']['extend']({
'show':function(){
return _0x1fbd3a(this,!0x0);

},'hide':function(){
return _0x1fbd3a(this);

},'toggle':function(_0x55c7be){
return'boolean'==typeof _0x55c7be?_0x55c7be?this['show']():this['hide']():this['each'](function(){
_0x34d0b6(this)?_0x205256(this)['show']():_0x205256(this)['hide']();

});

}
});
var _0x1b14f7=/^(?:checkbox|radio)$/i,_0x53de92=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x57be2e=/^$|\/(?:java|ecma)script/i,_0x4f8378={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x4f8378['optgroup']=_0x4f8378['option'],_0x4f8378['tbody']=_0x4f8378['tfoot']=_0x4f8378['colgroup']=_0x4f8378['caption']=_0x4f8378['thead'],_0x4f8378['th']=_0x4f8378['td'];
var _0x241928=/<|&#?\w+;
/,_0x244885=_0x353e32['createDocumentFragment']()['appendChild'](_0x353e32['createElement']('div')),_0x15f6e8=_0x353e32['createElement']('input');
_0x15f6e8['setAttribute']('type','radio'),_0x15f6e8['setAttribute']('checked','checked'),_0x15f6e8['setAttribute']('name','t'),_0x244885['appendChild'](_0x15f6e8),_0x75e72f['checkClone']=_0x244885['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x244885['innerHTML']='<textarea>x</textarea>',_0x75e72f['noCloneChecked']=!!_0x244885['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x52321e=_0x353e32['documentElement'],_0x7f407e=/^key/,_0x20ed3c=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x8e1018=/^([^.]*)(?:\.(.+)|)/;
_0x205256['event']={
'global':{

},'add':function(_0xa69b25,_0xcd928c,_0x4d80f7,_0x48b9d9,_0x1d48aa){
var _0x126a3f,_0x59b40b,_0xb2bfcf,_0x3f8999,_0x26f6ad,_0x2d11a9,_0x2f09e5,_0x6b056c,_0x12b59d,_0x24984e;
if(_0x26f6ad=_0x869c51['get'](_0xa69b25)){
_0x4d80f7['handler']&&(_0x126a3f=_0x4d80f7,_0x4d80f7=_0x126a3f['handler'],_0x1d48aa=_0x126a3f['selector']),_0x1d48aa&&_0x205256['find']['matchesSelector'](_0x52321e,_0x1d48aa),_0x4d80f7['guid']||(_0x4d80f7['guid']=_0x205256['guid']++),(_0x3f8999=_0x26f6ad['events'])||(_0x3f8999=_0x26f6ad['events']={

}),(_0x59b40b=_0x26f6ad['handle'])||(_0x59b40b=_0x26f6ad['handle']=function(_0x4a7ba4){
return'undefined'!=typeof _0x205256&&_0x205256['event']['triggered']!==_0x4a7ba4['type']?_0x205256['event']['dispatch']['apply'](_0xa69b25,arguments):void 0x0;

}),_0xcd928c=(_0xcd928c||'')['match'](_0x1b858e)||[''];
for(_0x26f6ad=_0xcd928c['length'];
_0x26f6ad--;
)_0xb2bfcf=_0x8e1018['exec'](_0xcd928c[_0x26f6ad])||[],_0x12b59d=_0x24984e=_0xb2bfcf[0x1],_0xb2bfcf=(_0xb2bfcf[0x2]||'')['split']('.')['sort'](),_0x12b59d&&(_0x2f09e5=_0x205256['event']['special'][_0x12b59d]||{

},_0x12b59d=(_0x1d48aa?_0x2f09e5['delegateType']:_0x2f09e5['bindType'])||_0x12b59d,_0x2f09e5=_0x205256['event']['special'][_0x12b59d]||{

},_0x2d11a9=_0x205256['extend']({
'type':_0x12b59d,'origType':_0x24984e,'data':_0x48b9d9,'handler':_0x4d80f7,'guid':_0x4d80f7['guid'],'selector':_0x1d48aa,'needsContext':_0x1d48aa&&_0x205256['expr']['match']['needsContext']['test'](_0x1d48aa),'namespace':_0xb2bfcf['join']('.')
},_0x126a3f),(_0x6b056c=_0x3f8999[_0x12b59d])||(_0x6b056c=_0x3f8999[_0x12b59d]=[],_0x6b056c['delegateCount']=0x0,_0x2f09e5['setup']&&!0x1!==_0x2f09e5['setup']['call'](_0xa69b25,_0x48b9d9,_0xb2bfcf,_0x59b40b)||_0xa69b25['addEventListener']&&_0xa69b25['addEventListener'](_0x12b59d,_0x59b40b)),_0x2f09e5['add']&&(_0x2f09e5['add']['call'](_0xa69b25,_0x2d11a9),_0x2d11a9['handler']['guid']||(_0x2d11a9['handler']['guid']=_0x4d80f7['guid'])),_0x1d48aa?_0x6b056c['splice'](_0x6b056c['delegateCount']++,0x0,_0x2d11a9):_0x6b056c['push'](_0x2d11a9),_0x205256['event']['global'][_0x12b59d]=!0x0);

}
},'remove':function(_0x1b6556,_0x1e7e3c,_0x4ce6ac,_0x4e179f,_0x3e74ba){
var _0x5dc950,_0x233249,_0x43368c,_0x42d90c,_0x144f1e,_0x48db94,_0xc9449a,_0x124fda,_0x1fab41,_0x4a9076,_0x2c6240,_0x1a32ca=_0x869c51['hasData'](_0x1b6556)&&_0x869c51['get'](_0x1b6556);
if(_0x1a32ca&&(_0x42d90c=_0x1a32ca['events'])){
_0x1e7e3c=(_0x1e7e3c||'')['match'](_0x1b858e)||[''];
for(_0x144f1e=_0x1e7e3c['length'];
_0x144f1e--;
)if(_0x43368c=_0x8e1018['exec'](_0x1e7e3c[_0x144f1e])||[],_0x1fab41=_0x2c6240=_0x43368c[0x1],_0x4a9076=(_0x43368c[0x2]||'')['split']('.')['sort'](),_0x1fab41){
_0xc9449a=_0x205256['event']['special'][_0x1fab41]||{

},_0x1fab41=(_0x4e179f?_0xc9449a['delegateType']:_0xc9449a['bindType'])||_0x1fab41,_0x124fda=_0x42d90c[_0x1fab41]||[],_0x43368c=_0x43368c[0x2]&&RegExp('(^|\x5c.)'+_0x4a9076['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x233249=_0x5dc950=_0x124fda['length'];
_0x5dc950--;
)_0x48db94=_0x124fda[_0x5dc950],!_0x3e74ba&&_0x2c6240!==_0x48db94['origType']||_0x4ce6ac&&_0x4ce6ac['guid']!==_0x48db94['guid']||_0x43368c&&!_0x43368c['test'](_0x48db94['namespace'])||_0x4e179f&&_0x4e179f!==_0x48db94['selector']&&('**'!==_0x4e179f||!_0x48db94['selector'])||(_0x124fda['splice'](_0x5dc950,0x1),_0x48db94['selector']&&_0x124fda['delegateCount']--,_0xc9449a['remove']&&_0xc9449a['remove']['call'](_0x1b6556,_0x48db94));
_0x233249&&!_0x124fda['length']&&(_0xc9449a['teardown']&&!0x1!==_0xc9449a['teardown']['call'](_0x1b6556,_0x4a9076,_0x1a32ca['handle'])||_0x205256['removeEvent'](_0x1b6556,_0x1fab41,_0x1a32ca['handle']),delete _0x42d90c[_0x1fab41]);

}else{
for(_0x1fab41 in _0x42d90c)_0x205256['event']['remove'](_0x1b6556,_0x1fab41+_0x1e7e3c[_0x144f1e],_0x4ce6ac,_0x4e179f,!0x0);

}_0x205256['isEmptyObject'](_0x42d90c)&&_0x869c51['remove'](_0x1b6556,'handle\x20events');

}
},'dispatch':function(_0x40ca22){
var _0x326957=_0x205256['event']['fix'](_0x40ca22),_0x24d88c,_0x21b71a,_0x947de1,_0x337168,_0x9261e4,_0x170f20,_0x25694b=Array(arguments['length']);
_0x21b71a=(_0x869c51['get'](this,'events')||{

})[_0x326957['type']]||[];
var _0x244108=_0x205256['event']['special'][_0x326957['type']]||{

};
_0x25694b[0x0]=_0x326957;
for(_0x24d88c=0x1;
_0x24d88c<arguments['length'];
_0x24d88c++)_0x25694b[_0x24d88c]=arguments[_0x24d88c];
if(_0x326957['delegateTarget']=this,!_0x244108['preDispatch']||!0x1!==_0x244108['preDispatch']['call'](this,_0x326957)){
_0x170f20=_0x205256['event']['handlers']['call'](this,_0x326957,_0x21b71a);
for(_0x24d88c=0x0;
(_0x337168=_0x170f20[_0x24d88c++])&&!_0x326957['isPropagationStopped']();
){
_0x326957['currentTarget']=_0x337168['elem'];
for(_0x21b71a=0x0;
(_0x9261e4=_0x337168['handlers'][_0x21b71a++])&&!_0x326957['isImmediatePropagationStopped']();
)_0x326957['rnamespace']&&!_0x326957['rnamespace']['test'](_0x9261e4['namespace'])||(_0x326957['handleObj']=_0x9261e4,_0x326957['data']=_0x9261e4['data'],_0x947de1=((_0x205256['event']['special'][_0x9261e4['origType']]||{

})['handle']||_0x9261e4['handler'])['apply'](_0x337168['elem'],_0x25694b),void 0x0!==_0x947de1&&!0x1===(_0x326957['result']=_0x947de1)&&(_0x326957['preventDefault'](),_0x326957['stopPropagation']()));

}return _0x244108['postDispatch']&&_0x244108['postDispatch']['call'](this,_0x326957),_0x326957['result'];

}
},'handlers':function(_0x4a0637,_0x4b8922){
var _0x25e1e9,_0x5094ef,_0xd4ab15,_0x1a29c7,_0x290ff8,_0xc5dca3=[],_0x13303f=_0x4b8922['delegateCount'],_0x30269f=_0x4a0637['target'];
if(_0x13303f&&_0x30269f['nodeType']&&!('click'===_0x4a0637['type']&&0x1<=_0x4a0637['button'])){
for(;
_0x30269f!==this;
_0x30269f=_0x30269f['parentNode']||this)if(0x1===_0x30269f['nodeType']&&('click'!==_0x4a0637['type']||!0x0!==_0x30269f['disabled'])){
_0x1a29c7=[],_0x290ff8={

};
for(_0x25e1e9=0x0;
_0x25e1e9<_0x13303f;
_0x25e1e9++)_0x5094ef=_0x4b8922[_0x25e1e9],_0xd4ab15=_0x5094ef['selector']+'\x20',void 0x0===_0x290ff8[_0xd4ab15]&&(_0x290ff8[_0xd4ab15]=_0x5094ef['needsContext']?-0x1<_0x205256(_0xd4ab15,this)['index'](_0x30269f):_0x205256['find'](_0xd4ab15,this,null,[_0x30269f])['length']),_0x290ff8[_0xd4ab15]&&_0x1a29c7['push'](_0x5094ef);
_0x1a29c7['length']&&_0xc5dca3['push']({
'elem':_0x30269f,'handlers':_0x1a29c7
});

}
}return _0x30269f=this,_0x13303f<_0x4b8922['length']&&_0xc5dca3['push']({
'elem':_0x30269f,'handlers':_0x4b8922['slice'](_0x13303f)
}),_0xc5dca3;

},'addProp':function(_0x1a9b5b,_0x1bab6b){
Object['defineProperty'](_0x205256['Event']['prototype'],_0x1a9b5b,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x205256['isFunction'](_0x1bab6b)?function(){
if(this['originalEvent'])return _0x1bab6b(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x1a9b5b];

},'set':function(_0x340000){
Object['defineProperty'](this,_0x1a9b5b,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x340000
});

}
});

},'fix':function(_0x457ae7){
return _0x457ae7[_0x205256['expando']]?_0x457ae7:new _0x205256['Event'](_0x457ae7);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x2b54f2()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x2b54f2()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x31c386(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x2c124e){
return _0x31c386(_0x2c124e['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x46a0eb){
void 0x0!==_0x46a0eb['result']&&_0x46a0eb['originalEvent']&&(_0x46a0eb['originalEvent']['returnValue']=_0x46a0eb['result']);

}
}
}
},_0x205256['removeEvent']=function(_0x566a28,_0x3e67af,_0x515bdd){
_0x566a28['removeEventListener']&&_0x566a28['removeEventListener'](_0x3e67af,_0x515bdd);

},_0x205256['Event']=function(_0x30f7c8,_0x36aad1){
return this instanceof _0x205256['Event']?(_0x30f7c8&&_0x30f7c8['type']?(this['originalEvent']=_0x30f7c8,this['type']=_0x30f7c8['type'],this['isDefaultPrevented']=_0x30f7c8['defaultPrevented']||void 0x0===_0x30f7c8['defaultPrevented']&&!0x1===_0x30f7c8['returnValue']?_0x3435bb:_0x4b4b35,this['target']=_0x30f7c8['target']&&0x3===_0x30f7c8['target']['nodeType']?_0x30f7c8['target']['parentNode']:_0x30f7c8['target'],this['currentTarget']=_0x30f7c8['currentTarget'],this['relatedTarget']=_0x30f7c8['relatedTarget']):this['type']=_0x30f7c8,_0x36aad1&&_0x205256['extend'](this,_0x36aad1),this['timeStamp']=_0x30f7c8&&_0x30f7c8['timeStamp']||_0x205256['now'](),void(this[_0x205256['expando']]=!0x0)):new _0x205256['Event'](_0x30f7c8,_0x36aad1);

},_0x205256['Event']['prototype']={
'constructor':_0x205256['Event'],'isDefaultPrevented':_0x4b4b35,'isPropagationStopped':_0x4b4b35,'isImmediatePropagationStopped':_0x4b4b35,'isSimulated':!0x1,'preventDefault':function(){
var _0x59ebc9=this['originalEvent'];
this['isDefaultPrevented']=_0x3435bb,_0x59ebc9&&!this['isSimulated']&&_0x59ebc9['preventDefault']();

},'stopPropagation':function(){
var _0x119138=this['originalEvent'];
this['isPropagationStopped']=_0x3435bb,_0x119138&&!this['isSimulated']&&_0x119138['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x126973=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x3435bb,_0x126973&&!this['isSimulated']&&_0x126973['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x205256['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x419362){
var _0x47880c=_0x419362['button'];
return null==_0x419362['which']&&_0x7f407e['test'](_0x419362['type'])?null!=_0x419362['charCode']?_0x419362['charCode']:_0x419362['keyCode']:!_0x419362['which']&&void 0x0!==_0x47880c&&_0x20ed3c['test'](_0x419362['type'])?0x1&_0x47880c?0x1:0x2&_0x47880c?0x3:0x4&_0x47880c?0x2:0x0:_0x419362['which'];

}
},_0x205256['event']['addProp']),_0x205256['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x7bfe56,_0x19cce2){
_0x205256['event']['special'][_0x7bfe56]={
'delegateType':_0x19cce2,'bindType':_0x19cce2,'handle':function(_0x162120){
var _0x3c912b,_0x216f95=_0x162120['relatedTarget'],_0x16a7df=_0x162120['handleObj'];
return _0x216f95&&(_0x216f95===this||_0x205256['contains'](this,_0x216f95))||(_0x162120['type']=_0x16a7df['origType'],_0x3c912b=_0x16a7df['handler']['apply'](this,arguments),_0x162120['type']=_0x19cce2),_0x3c912b;

}
};

}),_0x205256['fn']['extend']({
'on':function(_0x4d2e25,_0x16e290,_0x544868,_0x6dae1f){
return _0x283618(this,_0x4d2e25,_0x16e290,_0x544868,_0x6dae1f);

},'one':function(_0xe47767,_0x133376,_0x4ad913,_0x10a070){
return _0x283618(this,_0xe47767,_0x133376,_0x4ad913,_0x10a070,0x1);

},'off':function(_0x50d609,_0x291aa9,_0x58d5de){
var _0x103b20,_0x3ce5c4;
if(_0x50d609&&_0x50d609['preventDefault']&&_0x50d609['handleObj'])return _0x103b20=_0x50d609['handleObj'],_0x205256(_0x50d609['delegateTarget'])['off'](_0x103b20['namespace']?_0x103b20['origType']+'.'+_0x103b20['namespace']:_0x103b20['origType'],_0x103b20['selector'],_0x103b20['handler']),this;
if('object'==typeof _0x50d609){
for(_0x3ce5c4 in _0x50d609)this['off'](_0x3ce5c4,_0x291aa9,_0x50d609[_0x3ce5c4]);
return this;

}return!0x1!==_0x291aa9&&'function'!=typeof _0x291aa9||(_0x58d5de=_0x291aa9,_0x291aa9=void 0x0),!0x1===_0x58d5de&&(_0x58d5de=_0x4b4b35),this['each'](function(){
_0x205256['event']['remove'](this,_0x50d609,_0x58d5de,_0x291aa9);

});

}
});
var _0x3ef1fd=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x414c60=/<script|<style|<link/i,_0xa56278=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x3065aa=/^true\/(.*)/,_0x2b7002=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x205256['extend']({
'htmlPrefilter':function(_0x4b97ea){
return _0x4b97ea['replace'](_0x3ef1fd,'<$1></$2>');

},'clone':function(_0x46f0ac,_0x1b6878,_0x4a9e93){
var _0x198fc5,_0x1c6b65,_0x43c2f4,_0x477969,_0x114ed5=_0x46f0ac['cloneNode'](!0x0),_0x54fb64=_0x205256['contains'](_0x46f0ac['ownerDocument'],_0x46f0ac);
if(!_0x75e72f['noCloneChecked']&&!(0x1!==_0x46f0ac['nodeType']&&0xb!==_0x46f0ac['nodeType']||_0x205256['isXMLDoc'](_0x46f0ac))){
_0x477969=_0x4526fe(_0x114ed5),_0x43c2f4=_0x4526fe(_0x46f0ac),_0x198fc5=0x0;
for(_0x1c6b65=_0x43c2f4['length'];
_0x198fc5<_0x1c6b65;
_0x198fc5++){
var _0x349efc=_0x43c2f4[_0x198fc5],_0x569e2e=_0x477969[_0x198fc5],_0x34db84=_0x569e2e['nodeName']['toLowerCase']();
'input'===_0x34db84&&_0x1b14f7['test'](_0x349efc['type'])?_0x569e2e['checked']=_0x349efc['checked']:'input'!==_0x34db84&&'textarea'!==_0x34db84||(_0x569e2e['defaultValue']=_0x349efc['defaultValue']);

}
}if(_0x1b6878){
if(_0x4a9e93){
_0x43c2f4=_0x43c2f4||_0x4526fe(_0x46f0ac),_0x477969=_0x477969||_0x4526fe(_0x114ed5),_0x198fc5=0x0;
for(_0x1c6b65=_0x43c2f4['length'];
_0x198fc5<_0x1c6b65;
_0x198fc5++)_0xa18b2c(_0x43c2f4[_0x198fc5],_0x477969[_0x198fc5]);

}else _0xa18b2c(_0x46f0ac,_0x114ed5);

}return _0x477969=_0x4526fe(_0x114ed5,'script'),0x0<_0x477969['length']&&_0x235d7b(_0x477969,!_0x54fb64&&_0x4526fe(_0x46f0ac,'script')),_0x114ed5;

},'cleanData':function(_0x4872b1){
for(var _0x96b991,_0xaea50c,_0x5cc37b,_0x3f6f9a=_0x205256['event']['special'],_0x2d2a11=0x0;
void 0x0!==(_0xaea50c=_0x4872b1[_0x2d2a11]);
_0x2d2a11++)if(_0x17b8cf(_0xaea50c)){
if(_0x96b991=_0xaea50c[_0x869c51['expando']]){
if(_0x96b991['events']){
for(_0x5cc37b in _0x96b991['events'])_0x3f6f9a[_0x5cc37b]?_0x205256['event']['remove'](_0xaea50c,_0x5cc37b):_0x205256['removeEvent'](_0xaea50c,_0x5cc37b,_0x96b991['handle']);

}_0xaea50c[_0x869c51['expando']]=void 0x0;

}_0xaea50c[_0x130143['expando']]&&(_0xaea50c[_0x130143['expando']]=void 0x0);

}
}
}),_0x205256['fn']['extend']({
'detach':function(_0x38d026){
return _0x250227(this,_0x38d026,!0x0);

},'remove':function(_0x1cb186){
return _0x250227(this,_0x1cb186);

},'text':function(_0x5e5ceb){
return _0x384c8b(this,function(_0x5df31d){
return void 0x0===_0x5df31d?_0x205256['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x5df31d);

});

},null,_0x5e5ceb,arguments['length']);

},'append':function(){
return _0x295d40(this,arguments,function(_0x50a78b){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x3cea81(this,_0x50a78b)['appendChild'](_0x50a78b);

});

},'prepend':function(){
return _0x295d40(this,arguments,function(_0x262935){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x371849=_0x3cea81(this,_0x262935);
_0x371849['insertBefore'](_0x262935,_0x371849['firstChild']);

}
});

},'before':function(){
return _0x295d40(this,arguments,function(_0x509503){
this['parentNode']&&this['parentNode']['insertBefore'](_0x509503,this);

});

},'after':function(){
return _0x295d40(this,arguments,function(_0x45e5e6){
this['parentNode']&&this['parentNode']['insertBefore'](_0x45e5e6,this['nextSibling']);

});

},'empty':function(){
for(var _0x2290c8,_0x10681f=0x0;
null!=(_0x2290c8=this[_0x10681f]);
_0x10681f++)0x1===_0x2290c8['nodeType']&&(_0x205256['cleanData'](_0x4526fe(_0x2290c8,!0x1)),_0x2290c8['textContent']='');
return this;

},'clone':function(_0x259ea2,_0x4abd81){
return _0x259ea2=null!=_0x259ea2&&_0x259ea2,_0x4abd81=null==_0x4abd81?_0x259ea2:_0x4abd81,this['map'](function(){
return _0x205256['clone'](this,_0x259ea2,_0x4abd81);

});

},'html':function(_0x20eac6){
return _0x384c8b(this,function(_0x3475c7){
var _0x3ddc58=this[0x0]||{

},_0xe1428b=0x0,_0x325f44=this['length'];
if(void 0x0===_0x3475c7&&0x1===_0x3ddc58['nodeType'])return _0x3ddc58['innerHTML'];
if('string'==typeof _0x3475c7&&!_0x414c60['test'](_0x3475c7)&&!_0x4f8378[(_0x53de92['exec'](_0x3475c7)||['',''])[0x1]['toLowerCase']()]){
_0x3475c7=_0x205256['htmlPrefilter'](_0x3475c7);
try{
for(;
_0xe1428b<_0x325f44;
_0xe1428b++)_0x3ddc58=this[_0xe1428b]||{

},0x1===_0x3ddc58['nodeType']&&(_0x205256['cleanData'](_0x4526fe(_0x3ddc58,!0x1)),_0x3ddc58['innerHTML']=_0x3475c7);
_0x3ddc58=0x0;

}catch(_0x4d6830){

}
}_0x3ddc58&&this['empty']()['append'](_0x3475c7);

},null,_0x20eac6,arguments['length']);

},'replaceWith':function(){
var _0x17f660=[];
return _0x295d40(this,arguments,function(_0x362d26){
var _0x506dcb=this['parentNode'];
0x0>_0x205256['inArray'](this,_0x17f660)&&(_0x205256['cleanData'](_0x4526fe(this)),_0x506dcb&&_0x506dcb['replaceChild'](_0x362d26,this));

},_0x17f660);

}
}),_0x205256['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x242e01,_0x42b3cd){
_0x205256['fn'][_0x242e01]=function(_0x35e89c){
for(var _0x1726b7=[],_0x156210=_0x205256(_0x35e89c),_0x5be32c=_0x156210['length']-0x1,_0x3df58b=0x0;
_0x3df58b<=_0x5be32c;
_0x3df58b++)_0x35e89c=_0x3df58b===_0x5be32c?this:this['clone'](!0x0),_0x205256(_0x156210[_0x3df58b])[_0x42b3cd](_0x35e89c),_0x4292f2['apply'](_0x1726b7,_0x35e89c['get']());
return this['pushStack'](_0x1726b7);

};

});
var _0x4731b5=/^margin/,_0x29dada=RegExp('^('+_0x41d537+')(?!px)[a-z%]+$','i'),_0x280588=function(_0x3a14bf){
var _0x4ad604=_0x3a14bf['ownerDocument']['defaultView'];
return _0x4ad604&&_0x4ad604['opener']||(_0x4ad604=_0x270f3e),_0x4ad604['getComputedStyle'](_0x3a14bf);

},_0xb2f7d6=function(){
if(_0x5500ff){
_0x5500ff['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x5500ff['innerHTML']='',_0x52321e['appendChild'](_0x3cf661);
var _0x182d91=_0x270f3e['getComputedStyle'](_0x5500ff);
_0x39c4bd='1%'!==_0x182d91['top'],_0xb6ddd5='2px'===_0x182d91['marginLeft'],_0x2ad9af='4px'===_0x182d91['width'],_0x5500ff['style']['marginRight']='50%',_0x288cdc='4px'===_0x182d91['marginRight'],_0x52321e['removeChild'](_0x3cf661),_0x5500ff=null;

}
},_0x39c4bd,_0x2ad9af,_0x288cdc,_0xb6ddd5,_0x3cf661=_0x353e32['createElement']('div'),_0x5500ff=_0x353e32['createElement']('div');
_0x5500ff['style']&&(_0x5500ff['style']['backgroundClip']='content-box',_0x5500ff['cloneNode'](!0x0)['style']['backgroundClip']='',_0x75e72f['clearCloneStyle']='content-box'===_0x5500ff['style']['backgroundClip'],_0x3cf661['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x3cf661['appendChild'](_0x5500ff),_0x205256['extend'](_0x75e72f,{
'pixelPosition':function(){
return _0xb2f7d6(),_0x39c4bd;

},'boxSizingReliable':function(){
return _0xb2f7d6(),_0x2ad9af;

},'pixelMarginRight':function(){
return _0xb2f7d6(),_0x288cdc;

},'reliableMarginLeft':function(){
return _0xb2f7d6(),_0xb6ddd5;

}
})),!0x0;
var _0x3e32d8=/^(none|table(?!-c[ea]).+)/,_0x29985f=/^--/,_0x3929c1={
'position':'absolute','visibility':'hidden','display':'block'
},_0x59e3bc={
'letterSpacing':'0','fontWeight':'400'
},_0x3aa0af=['Webkit','Moz','ms'],_0x2b1195=_0x353e32['createElement']('div')['style'];
_0x205256['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x398538,_0x3797b6){
if(_0x3797b6){
var _0x25b64f=_0x39b453(_0x398538,'opacity');
return''===_0x25b64f?'1':_0x25b64f;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x2744a6,_0x568818,_0x297ab5,_0x23151b){
if(_0x2744a6&&0x3!==_0x2744a6['nodeType']&&0x8!==_0x2744a6['nodeType']&&_0x2744a6['style']){
var _0x1e5941,_0x319c89,_0x139c32,_0x31bf1c=_0x205256['camelCase'](_0x568818),_0x44aacb=_0x29985f['test'](_0x568818),_0x20b96a=_0x2744a6['style'];
return _0x44aacb||(_0x568818=_0x4eb977(_0x31bf1c)),_0x139c32=_0x205256['cssHooks'][_0x568818]||_0x205256['cssHooks'][_0x31bf1c],void 0x0===_0x297ab5?_0x139c32&&'get'in _0x139c32&&void 0x0!==(_0x1e5941=_0x139c32['get'](_0x2744a6,!0x1,_0x23151b))?_0x1e5941:_0x20b96a[_0x568818]:(_0x319c89=typeof _0x297ab5,'string'===_0x319c89&&(_0x1e5941=_0x454932['exec'](_0x297ab5))&&_0x1e5941[0x1]&&(_0x297ab5=_0x2e52ef(_0x2744a6,_0x568818,_0x1e5941),_0x319c89='number'),null!=_0x297ab5&&_0x297ab5===_0x297ab5&&('number'===_0x319c89&&(_0x297ab5+=_0x1e5941&&_0x1e5941[0x3]||(_0x205256['cssNumber'][_0x31bf1c]?'':'px')),_0x75e72f['clearCloneStyle']||''!==_0x297ab5||0x0!==_0x568818['indexOf']('background')||(_0x20b96a[_0x568818]='inherit'),_0x139c32&&'set'in _0x139c32&&void 0x0===(_0x297ab5=_0x139c32['set'](_0x2744a6,_0x297ab5,_0x23151b))||(_0x44aacb?_0x20b96a['setProperty'](_0x568818,_0x297ab5):_0x20b96a[_0x568818]=_0x297ab5)),void 0x0);

}
},'css':function(_0xf6589b,_0x3e95e8,_0x4476f2,_0x56dafa){
var _0x36cacf,_0x54eae8,_0x12bd90,_0xc688c0=_0x205256['camelCase'](_0x3e95e8);
return _0x29985f['test'](_0x3e95e8)||(_0x3e95e8=_0x4eb977(_0xc688c0)),_0x12bd90=_0x205256['cssHooks'][_0x3e95e8]||_0x205256['cssHooks'][_0xc688c0],_0x12bd90&&'get'in _0x12bd90&&(_0x36cacf=_0x12bd90['get'](_0xf6589b,!0x0,_0x4476f2)),void 0x0===_0x36cacf&&(_0x36cacf=_0x39b453(_0xf6589b,_0x3e95e8,_0x56dafa)),'normal'===_0x36cacf&&_0x3e95e8 in _0x59e3bc&&(_0x36cacf=_0x59e3bc[_0x3e95e8]),''===_0x4476f2||_0x4476f2?(_0x54eae8=parseFloat(_0x36cacf),!0x0===_0x4476f2||isFinite(_0x54eae8)?_0x54eae8||0x0:_0x36cacf):_0x36cacf;

}
}),_0x205256['each'](['height','width'],function(_0x435d76,_0x2549ee){
_0x205256['cssHooks'][_0x2549ee]={
'get':function(_0x6624d7,_0x374ac5,_0x78f6ec){
if(_0x374ac5)return!_0x3e32d8['test'](_0x205256['css'](_0x6624d7,'display'))||_0x6624d7['getClientRects']()['length']&&_0x6624d7['getBoundingClientRect']()['width']?_0x217a4a(_0x6624d7,_0x2549ee,_0x78f6ec):_0x4394d6(_0x6624d7,_0x3929c1,function(){
return _0x217a4a(_0x6624d7,_0x2549ee,_0x78f6ec);

});

},'set':function(_0x198bf3,_0x4ceee0,_0x389c98){
var _0x46562f,_0x169918=_0x389c98&&_0x280588(_0x198bf3);
return _0x389c98=_0x389c98&&_0x1cc31a(_0x198bf3,_0x2549ee,_0x389c98,'border-box'===_0x205256['css'](_0x198bf3,'boxSizing',!0x1,_0x169918),_0x169918),(_0x389c98&&(_0x46562f=_0x454932['exec'](_0x4ceee0))&&'px'!==(_0x46562f[0x3]||'px')&&(_0x198bf3['style'][_0x2549ee]=_0x4ceee0,_0x4ceee0=_0x205256['css'](_0x198bf3,_0x2549ee)),_0x87ce6c(_0x198bf3,_0x4ceee0,_0x389c98));

}
};

}),_0x205256['cssHooks']['marginLeft']=_0x2908d4(_0x75e72f['reliableMarginLeft'],function(_0x26e448,_0x34f643){
if(_0x34f643)return(parseFloat(_0x39b453(_0x26e448,'marginLeft'))||_0x26e448['getBoundingClientRect']()['left']-_0x4394d6(_0x26e448,{
'marginLeft':0x0
},function(){
return _0x26e448['getBoundingClientRect']()['left'];

}))+'px';

}),_0x205256['each']({
'margin':'','padding':'','border':'Width'
},function(_0x235401,_0x48fae5){
_0x205256['cssHooks'][_0x235401+_0x48fae5]={
'expand':function(_0x435dc6){
var _0x4fd9ec=0x0,_0x118c3c={

};
for(_0x435dc6='string'==typeof _0x435dc6?_0x435dc6['split']('\x20'):[_0x435dc6];
0x4>_0x4fd9ec;
_0x4fd9ec++)_0x118c3c[_0x235401+_0x27c8b3[_0x4fd9ec]+_0x48fae5]=_0x435dc6[_0x4fd9ec]||_0x435dc6[_0x4fd9ec-0x2]||_0x435dc6[0x0];
return _0x118c3c;

}
},_0x4731b5['test'](_0x235401)||(_0x205256['cssHooks'][_0x235401+_0x48fae5]['set']=_0x87ce6c);

}),_0x205256['fn']['extend']({
'css':function(_0xd38ef,_0x11865b){
return _0x384c8b(this,function(_0x5e9cfc,_0x2f4878,_0x10dc0a){
var _0x446f83,_0x35ecab={

},_0x2abe73=0x0;
if(Array['isArray'](_0x2f4878)){
_0x10dc0a=_0x280588(_0x5e9cfc);
for(_0x446f83=_0x2f4878['length'];
_0x2abe73<_0x446f83;
_0x2abe73++)_0x35ecab[_0x2f4878[_0x2abe73]]=_0x205256['css'](_0x5e9cfc,_0x2f4878[_0x2abe73],!0x1,_0x10dc0a);
return _0x35ecab;

}return void 0x0!==_0x10dc0a?_0x205256['style'](_0x5e9cfc,_0x2f4878,_0x10dc0a):_0x205256['css'](_0x5e9cfc,_0x2f4878);

},_0xd38ef,_0x11865b,0x1<arguments['length']);

}
}),_0x205256['Tween']=_0x17adee,_0x17adee['prototype']={
'constructor':_0x17adee,'init':function(_0x32ef6a,_0x383948,_0x46c64a,_0x39df62,_0x37faca,_0x4fd046){
this['elem']=_0x32ef6a,this['prop']=_0x46c64a,this['easing']=_0x37faca||_0x205256['easing']['_default'],this['options']=_0x383948,this['start']=this['now']=this['cur'](),this['end']=_0x39df62,this['unit']=_0x4fd046||(_0x205256['cssNumber'][_0x46c64a]?'':'px');

},'cur':function(){
var _0x58cdfa=_0x17adee['propHooks'][this['prop']];
return _0x58cdfa&&_0x58cdfa['get']?_0x58cdfa['get'](this):_0x17adee['propHooks']['_default']['get'](this);

},'run':function(_0x4b2351){
var _0x584a21,_0x527f40=_0x17adee['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x584a21=_0x205256['easing'][this['easing']](_0x4b2351,this['options']['duration']*_0x4b2351,0x0,0x1,this['options']['duration']):this['pos']=_0x584a21=_0x4b2351,this['now']=(this['end']-this['start'])*_0x584a21+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x527f40&&_0x527f40['set']?_0x527f40['set'](this):_0x17adee['propHooks']['_default']['set'](this),this;

}
},_0x17adee['prototype']['init']['prototype']=_0x17adee['prototype'],_0x17adee['propHooks']={
'_default':{
'get':function(_0x24ccbd){
var _0x37622e;
return 0x1!==_0x24ccbd['elem']['nodeType']||null!=_0x24ccbd['elem'][_0x24ccbd['prop']]&&null==_0x24ccbd['elem']['style'][_0x24ccbd['prop']]?_0x24ccbd['elem'][_0x24ccbd['prop']]:(_0x37622e=_0x205256['css'](_0x24ccbd['elem'],_0x24ccbd['prop'],''),_0x37622e&&'auto'!==_0x37622e?_0x37622e:0x0);

},'set':function(_0x11a7ae){
_0x205256['fx']['step'][_0x11a7ae['prop']]?_0x205256['fx']['step'][_0x11a7ae['prop']](_0x11a7ae):0x1!==_0x11a7ae['elem']['nodeType']||null==_0x11a7ae['elem']['style'][_0x205256['cssProps'][_0x11a7ae['prop']]]&&!_0x205256['cssHooks'][_0x11a7ae['prop']]?_0x11a7ae['elem'][_0x11a7ae['prop']]=_0x11a7ae['now']:_0x205256['style'](_0x11a7ae['elem'],_0x11a7ae['prop'],_0x11a7ae['now']+_0x11a7ae['unit']);

}
}
},_0x17adee['propHooks']['scrollTop']=_0x17adee['propHooks']['scrollLeft']={
'set':function(_0x519247){
_0x519247['elem']['nodeType']&&_0x519247['elem']['parentNode']&&(_0x519247['elem'][_0x519247['prop']]=_0x519247['now']);

}
},_0x205256['easing']={
'linear':function(_0x257951){
return _0x257951;

},'swing':function(_0xf831c8){
return 0.5-Math['cos'](_0xf831c8*Math['PI'])/0x2;

},'_default':'swing'
},_0x205256['fx']=_0x17adee['prototype']['init'],_0x205256['fx']['step']={

};
var _0x89c04f,_0x11d155,_0x1e065f=/^(?:toggle|show|hide)$/,_0x1fe037=/queueHooks$/;
_0x205256['Animation']=_0x205256['extend'](_0x152b0d,{
'tweeners':{
'*':[function(_0x1789e6,_0xd90787){
var _0x396ca1=this['createTween'](_0x1789e6,_0xd90787);
return _0x2e52ef(_0x396ca1['elem'],_0x1789e6,_0x454932['exec'](_0xd90787),_0x396ca1),_0x396ca1;

}]
},'tweener':function(_0x3d2b27,_0x3633f8){
_0x205256['isFunction'](_0x3d2b27)?(_0x3633f8=_0x3d2b27,_0x3d2b27=['*']):_0x3d2b27=_0x3d2b27['match'](_0x1b858e);
for(var _0x1880f6,_0x3994b4=0x0,_0x4f0784=_0x3d2b27['length'];
_0x3994b4<_0x4f0784;
_0x3994b4++)_0x1880f6=_0x3d2b27[_0x3994b4],_0x152b0d['tweeners'][_0x1880f6]=_0x152b0d['tweeners'][_0x1880f6]||[],_0x152b0d['tweeners'][_0x1880f6]['unshift'](_0x3633f8);

},'prefilters':[function(_0x2277f5,_0x537894,_0xe7dbe9){
var _0x49c314,_0x247593,_0x4d32df,_0x293842,_0x46c3a1,_0x375da5,_0x5a8325,_0x50d179,_0x195e3a='width'in _0x537894||'height'in _0x537894,_0x3c648a=this,_0x214ee2={

},_0x1ced5e=_0x2277f5['style'],_0x3884c0=_0x2277f5['nodeType']&&_0x34d0b6(_0x2277f5),_0x319d8c=_0x869c51['get'](_0x2277f5,'fxshow');
_0xe7dbe9['queue']||(_0x293842=_0x205256['_queueHooks'](_0x2277f5,'fx'),null==_0x293842['unqueued']&&(_0x293842['unqueued']=0x0,_0x46c3a1=_0x293842['empty']['fire'],_0x293842['empty']['fire']=function(){
_0x293842['unqueued']||_0x46c3a1();

}),_0x293842['unqueued']++,_0x3c648a['always'](function(){
_0x3c648a['always'](function(){
_0x293842['unqueued']--,_0x205256['queue'](_0x2277f5,'fx')['length']||_0x293842['empty']['fire']();

});

}));
for(_0x49c314 in _0x537894)if(_0x247593=_0x537894[_0x49c314],_0x1e065f['test'](_0x247593)){
if(delete _0x537894[_0x49c314],_0x4d32df=_0x4d32df||'toggle'===_0x247593,_0x247593===(_0x3884c0?'hide':'show')){
if('show'!==_0x247593||!_0x319d8c||void 0x0===_0x319d8c[_0x49c314])continue;
_0x3884c0=!0x0;

}_0x214ee2[_0x49c314]=_0x319d8c&&_0x319d8c[_0x49c314]||_0x205256['style'](_0x2277f5,_0x49c314);

}if(_0x375da5=!_0x205256['isEmptyObject'](_0x537894),_0x375da5||!_0x205256['isEmptyObject'](_0x214ee2)){
for(_0x49c314 in(_0x195e3a&&0x1===_0x2277f5['nodeType']&&(_0xe7dbe9['overflow']=[_0x1ced5e['overflow'],_0x1ced5e['overflowX'],_0x1ced5e['overflowY']],_0x5a8325=_0x319d8c&&_0x319d8c['display'],null==_0x5a8325&&(_0x5a8325=_0x869c51['get'](_0x2277f5,'display')),_0x50d179=_0x205256['css'](_0x2277f5,'display'),'none'===_0x50d179&&(_0x5a8325?_0x50d179=_0x5a8325:(_0x1fbd3a([_0x2277f5],!0x0),_0x5a8325=_0x2277f5['style']['display']||_0x5a8325,_0x50d179=_0x205256['css'](_0x2277f5,'display'),_0x1fbd3a([_0x2277f5]))),('inline'===_0x50d179||'inline-block'===_0x50d179&&null!=_0x5a8325)&&'none'===_0x205256['css'](_0x2277f5,'float')&&(_0x375da5||(_0x3c648a['done'](function(){
_0x1ced5e['display']=_0x5a8325;

}),null==_0x5a8325&&(_0x50d179=_0x1ced5e['display'],_0x5a8325='none'===_0x50d179?'':_0x50d179)),_0x1ced5e['display']='inline-block')),_0xe7dbe9['overflow']&&(_0x1ced5e['overflow']='hidden',_0x3c648a['always'](function(){
_0x1ced5e['overflow']=_0xe7dbe9['overflow'][0x0],_0x1ced5e['overflowX']=_0xe7dbe9['overflow'][0x1],_0x1ced5e['overflowY']=_0xe7dbe9['overflow'][0x2];

})),_0x375da5=!0x1,_0x214ee2))_0x375da5||(_0x319d8c?'hidden'in _0x319d8c&&(_0x3884c0=_0x319d8c['hidden']):_0x319d8c=_0x869c51['access'](_0x2277f5,'fxshow',{
'display':_0x5a8325
}),_0x4d32df&&(_0x319d8c['hidden']=!_0x3884c0),_0x3884c0&&_0x1fbd3a([_0x2277f5],!0x0),_0x3c648a['done'](function(){
_0x3884c0||_0x1fbd3a([_0x2277f5]),_0x869c51['remove'](_0x2277f5,'fxshow');
for(_0x49c314 in _0x214ee2)_0x205256['style'](_0x2277f5,_0x49c314,_0x214ee2[_0x49c314]);

})),_0x375da5=_0x3e4619(_0x3884c0?_0x319d8c[_0x49c314]:0x0,_0x49c314,_0x3c648a),_0x49c314 in _0x319d8c||(_0x319d8c[_0x49c314]=_0x375da5['start'],_0x3884c0&&(_0x375da5['end']=_0x375da5['start'],_0x375da5['start']=0x0));

}
}],'prefilter':function(_0x13cdfc,_0x499d99){
_0x499d99?_0x152b0d['prefilters']['unshift'](_0x13cdfc):_0x152b0d['prefilters']['push'](_0x13cdfc);

}
}),_0x205256['speed']=function(_0x10a19a,_0x4a6b01,_0x37f952){
var _0x2658f5=_0x10a19a&&'object'==typeof _0x10a19a?_0x205256['extend']({

},_0x10a19a):{
'complete':_0x37f952||!_0x37f952&&_0x4a6b01||_0x205256['isFunction'](_0x10a19a)&&_0x10a19a,'duration':_0x10a19a,'easing':_0x37f952&&_0x4a6b01||_0x4a6b01&&!_0x205256['isFunction'](_0x4a6b01)&&_0x4a6b01
};
return _0x205256['fx']['off']?_0x2658f5['duration']=0x0:'number'!=typeof _0x2658f5['duration']&&(_0x2658f5['duration']in _0x205256['fx']['speeds']?_0x2658f5['duration']=_0x205256['fx']['speeds'][_0x2658f5['duration']]:_0x2658f5['duration']=_0x205256['fx']['speeds']['_default']),null!=_0x2658f5['queue']&&!0x0!==_0x2658f5['queue']||(_0x2658f5['queue']='fx'),_0x2658f5['old']=_0x2658f5['complete'],_0x2658f5['complete']=function(){
_0x205256['isFunction'](_0x2658f5['old'])&&_0x2658f5['old']['call'](this),_0x2658f5['queue']&&_0x205256['dequeue'](this,_0x2658f5['queue']);

},_0x2658f5;

},_0x205256['fn']['extend']({
'fadeTo':function(_0x4435f9,_0x5ad531,_0x44504e,_0x149018){
return this['filter'](_0x34d0b6)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x5ad531
},_0x4435f9,_0x44504e,_0x149018);

},'animate':function(_0x23140c,_0x22848d,_0x350086,_0x15dc8b){
var _0xe997d0=_0x205256['isEmptyObject'](_0x23140c),_0x34535e=_0x205256['speed'](_0x22848d,_0x350086,_0x15dc8b);
return _0x22848d=function(){
var _0x3bc1a6=_0x152b0d(this,_0x205256['extend']({

},_0x23140c),_0x34535e);
(_0xe997d0||_0x869c51['get'](this,'finish'))&&_0x3bc1a6['stop'](!0x0);

},(_0x22848d['finish']=_0x22848d,_0xe997d0||!0x1===_0x34535e['queue']?this['each'](_0x22848d):this['queue'](_0x34535e['queue'],_0x22848d));

},'stop':function(_0x1ed0d6,_0x4a4d45,_0xd19047){
var _0x395f6a=function(_0x320656){
var _0x2435de=_0x320656['stop'];
delete _0x320656['stop'],_0x2435de(_0xd19047);

};
return'string'!=typeof _0x1ed0d6&&(_0xd19047=_0x4a4d45,_0x4a4d45=_0x1ed0d6,_0x1ed0d6=void 0x0),_0x4a4d45&&!0x1!==_0x1ed0d6&&this['queue'](_0x1ed0d6||'fx',[]),this['each'](function(){
var _0x47fd2c=!0x0,_0xd21bfb=null!=_0x1ed0d6&&_0x1ed0d6+'queueHooks',_0x5036a7=_0x205256['timers'],_0x42c1d0=_0x869c51['get'](this);
if(_0xd21bfb)_0x42c1d0[_0xd21bfb]&&_0x42c1d0[_0xd21bfb]['stop']&&_0x395f6a(_0x42c1d0[_0xd21bfb]);
else{
for(_0xd21bfb in _0x42c1d0)_0x42c1d0[_0xd21bfb]&&_0x42c1d0[_0xd21bfb]['stop']&&_0x1fe037['test'](_0xd21bfb)&&_0x395f6a(_0x42c1d0[_0xd21bfb]);

}for(_0xd21bfb=_0x5036a7['length'];
_0xd21bfb--;
)_0x5036a7[_0xd21bfb]['elem']!==this||null!=_0x1ed0d6&&_0x5036a7[_0xd21bfb]['queue']!==_0x1ed0d6||(_0x5036a7[_0xd21bfb]['anim']['stop'](_0xd19047),_0x47fd2c=!0x1,_0x5036a7['splice'](_0xd21bfb,0x1));
!_0x47fd2c&&_0xd19047||_0x205256['dequeue'](this,_0x1ed0d6);

});

},'finish':function(_0x84c3ea){
return!0x1!==_0x84c3ea&&(_0x84c3ea=_0x84c3ea||'fx'),this['each'](function(){
var _0x64963a,_0x2105be=_0x869c51['get'](this),_0x474769=_0x2105be[_0x84c3ea+'queue'];
_0x64963a=_0x2105be[_0x84c3ea+'queueHooks'];
var _0x1b5584=_0x205256['timers'],_0x407148=_0x474769?_0x474769['length']:0x0;
_0x2105be['finish']=!0x0,_0x205256['queue'](this,_0x84c3ea,[]),_0x64963a&&_0x64963a['stop']&&_0x64963a['stop']['call'](this,!0x0);
for(_0x64963a=_0x1b5584['length'];
_0x64963a--;
)_0x1b5584[_0x64963a]['elem']===this&&_0x1b5584[_0x64963a]['queue']===_0x84c3ea&&(_0x1b5584[_0x64963a]['anim']['stop'](!0x0),_0x1b5584['splice'](_0x64963a,0x1));
for(_0x64963a=0x0;
_0x64963a<_0x407148;
_0x64963a++)_0x474769[_0x64963a]&&_0x474769[_0x64963a]['finish']&&_0x474769[_0x64963a]['finish']['call'](this);
delete _0x2105be['finish'];

});

}
}),_0x205256['each'](['toggle','show','hide'],function(_0x5dd5c0,_0xd49c66){
var _0x33fd01=_0x205256['fn'][_0xd49c66];
_0x205256['fn'][_0xd49c66]=function(_0x24adee,_0x2c5d9f,_0x33a908){
return null==_0x24adee||'boolean'==typeof _0x24adee?_0x33fd01['apply'](this,arguments):this['animate'](_0x12e7f4(_0xd49c66,!0x0),_0x24adee,_0x2c5d9f,_0x33a908);

};

}),_0x205256['each']({
'slideDown':_0x12e7f4('show'),'slideUp':_0x12e7f4('hide'),'slideToggle':_0x12e7f4('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x3f4d7d,_0x678d56){
_0x205256['fn'][_0x3f4d7d]=function(_0x4c977d,_0x4fbaba,_0x3321f6){
return this['animate'](_0x678d56,_0x4c977d,_0x4fbaba,_0x3321f6);

};

}),_0x205256['timers']=[],_0x205256['fx']['tick']=function(){
var _0xc79f34,_0x2eb274=0x0,_0x63e370=_0x205256['timers'];
for(_0x89c04f=_0x205256['now']();
_0x2eb274<_0x63e370['length'];
_0x2eb274++)_0xc79f34=_0x63e370[_0x2eb274],_0xc79f34()||_0x63e370[_0x2eb274]!==_0xc79f34||_0x63e370['splice'](_0x2eb274--,0x1);
_0x63e370['length']||_0x205256['fx']['stop'](),_0x89c04f=void 0x0;

},_0x205256['fx']['timer']=function(_0x520579){
_0x205256['timers']['push'](_0x520579),_0x205256['fx']['start']();

},_0x205256['fx']['interval']=0xd,_0x205256['fx']['start']=function(){
_0x11d155||(_0x11d155=!0x0,_0x470ac9());

},_0x205256['fx']['stop']=function(){
_0x11d155=null;

},_0x205256['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x205256['fn']['delay']=function(_0x4b39b0,_0x323617){
return _0x4b39b0=_0x205256['fx']?_0x205256['fx']['speeds'][_0x4b39b0]||_0x4b39b0:_0x4b39b0,_0x323617=_0x323617||'fx',this['queue'](_0x323617,function(_0x4c9908,_0x472366){
var _0x4f6951=_0x270f3e['setTimeout'](_0x4c9908,_0x4b39b0);
_0x472366['stop']=function(){
_0x270f3e['clearTimeout'](_0x4f6951);

};

});

};
var _0xa8515c=_0x353e32['createElement']('input'),_0xc16b32=_0x353e32['createElement']('select')['appendChild'](_0x353e32['createElement']('option'));
_0xa8515c['type']='checkbox',_0x75e72f['checkOn']=''!==_0xa8515c['value'],_0x75e72f['optSelected']=_0xc16b32['selected'],_0xa8515c=_0x353e32['createElement']('input'),_0xa8515c['value']='t',_0xa8515c['type']='radio',_0x75e72f['radioValue']='t'===_0xa8515c['value'];
var _0x356c27,_0xf7035f=_0x205256['expr']['attrHandle'];
_0x205256['fn']['extend']({
'attr':function(_0x4120b0,_0x15695f){
return _0x384c8b(this,_0x205256['attr'],_0x4120b0,_0x15695f,0x1<arguments['length']);

},'removeAttr':function(_0x14d2d){
return this['each'](function(){
_0x205256['removeAttr'](this,_0x14d2d);

});

}
}),_0x205256['extend']({
'attr':function(_0x82f0a0,_0x4bdfc6,_0x5f2d75){
var _0x3873e2,_0x37ac4b,_0x57d2e1=_0x82f0a0['nodeType'];
if(0x3!==_0x57d2e1&&0x8!==_0x57d2e1&&0x2!==_0x57d2e1)return'undefined'==typeof _0x82f0a0['getAttribute']?_0x205256['prop'](_0x82f0a0,_0x4bdfc6,_0x5f2d75):(0x1===_0x57d2e1&&_0x205256['isXMLDoc'](_0x82f0a0)||(_0x37ac4b=_0x205256['attrHooks'][_0x4bdfc6['toLowerCase']()]||(_0x205256['expr']['match']['bool']['test'](_0x4bdfc6)?_0x356c27:void 0x0)),void 0x0!==_0x5f2d75?null===_0x5f2d75?void _0x205256['removeAttr'](_0x82f0a0,_0x4bdfc6):_0x37ac4b&&'set'in _0x37ac4b&&void 0x0!==(_0x3873e2=_0x37ac4b['set'](_0x82f0a0,_0x5f2d75,_0x4bdfc6))?_0x3873e2:(_0x82f0a0['setAttribute'](_0x4bdfc6,_0x5f2d75+''),_0x5f2d75):_0x37ac4b&&'get'in _0x37ac4b&&null!==(_0x3873e2=_0x37ac4b['get'](_0x82f0a0,_0x4bdfc6))?_0x3873e2:(_0x3873e2=_0x205256['find']['attr'](_0x82f0a0,_0x4bdfc6),null==_0x3873e2?void 0x0:_0x3873e2));

},'attrHooks':{
'type':{
'set':function(_0x3cd932,_0x316f3c){
if(!_0x75e72f['radioValue']&&'radio'===_0x316f3c&&_0x31c386(_0x3cd932,'input')){
var _0x282996=_0x3cd932['value'];
return _0x3cd932['setAttribute']('type',_0x316f3c),_0x282996&&(_0x3cd932['value']=_0x282996),_0x316f3c;

}
}
}
},'removeAttr':function(_0x636e4c,_0x1f8105){
var _0x19aa2,_0x3bed69=0x0,_0x3aa193=_0x1f8105&&_0x1f8105['match'](_0x1b858e);
if(_0x3aa193&&0x1===_0x636e4c['nodeType']){
for(;
_0x19aa2=_0x3aa193[_0x3bed69++];
)_0x636e4c['removeAttribute'](_0x19aa2);

}
}
}),_0x356c27={
'set':function(_0x1a80b6,_0x1798b7,_0x124ef2){
return!0x1===_0x1798b7?_0x205256['removeAttr'](_0x1a80b6,_0x124ef2):_0x1a80b6['setAttribute'](_0x124ef2,_0x124ef2),_0x124ef2;

}
},_0x205256['each'](_0x205256['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x1c4dfa,_0x2721f9){
var _0x4ddc3d=_0xf7035f[_0x2721f9]||_0x205256['find']['attr'];
_0xf7035f[_0x2721f9]=function(_0x2b9188,_0x3c887b,_0x36a075){
var _0x4e395d,_0x546fe0,_0x28fadd=_0x3c887b['toLowerCase']();
return _0x36a075||(_0x546fe0=_0xf7035f[_0x28fadd],_0xf7035f[_0x28fadd]=_0x4e395d,_0x4e395d=null!=_0x4ddc3d(_0x2b9188,_0x3c887b,_0x36a075)?_0x28fadd:null,_0xf7035f[_0x28fadd]=_0x546fe0),_0x4e395d;

};

});
var _0x1896c4=/^(?:input|select|textarea|button)$/i,_0x1456b0=/^(?:a|area)$/i;
_0x205256['fn']['extend']({
'prop':function(_0x5c7f56,_0x1f8293){
return _0x384c8b(this,_0x205256['prop'],_0x5c7f56,_0x1f8293,0x1<arguments['length']);

},'removeProp':function(_0x3816af){
return this['each'](function(){
delete this[_0x205256['propFix'][_0x3816af]||_0x3816af];

});

}
}),_0x205256['extend']({
'prop':function(_0x1fb0ca,_0x5473a3,_0x219133){
var _0x4315eb,_0x151d33,_0x375b60=_0x1fb0ca['nodeType'];
if(0x3!==_0x375b60&&0x8!==_0x375b60&&0x2!==_0x375b60)return 0x1===_0x375b60&&_0x205256['isXMLDoc'](_0x1fb0ca)||(_0x5473a3=_0x205256['propFix'][_0x5473a3]||_0x5473a3,_0x151d33=_0x205256['propHooks'][_0x5473a3]),void 0x0!==_0x219133?_0x151d33&&'set'in _0x151d33&&void 0x0!==(_0x4315eb=_0x151d33['set'](_0x1fb0ca,_0x219133,_0x5473a3))?_0x4315eb:_0x1fb0ca[_0x5473a3]=_0x219133:_0x151d33&&'get'in _0x151d33&&null!==(_0x4315eb=_0x151d33['get'](_0x1fb0ca,_0x5473a3))?_0x4315eb:_0x1fb0ca[_0x5473a3];

},'propHooks':{
'tabIndex':{
'get':function(_0x3cad4b){
var _0x2fa514=_0x205256['find']['attr'](_0x3cad4b,'tabindex');
return _0x2fa514?parseInt(_0x2fa514,0xa):_0x1896c4['test'](_0x3cad4b['nodeName'])||_0x1456b0['test'](_0x3cad4b['nodeName'])&&_0x3cad4b['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x75e72f['optSelected']||(_0x205256['propHooks']['selected']={
'get':function(_0x295cd1){
return _0x295cd1=_0x295cd1['parentNode'],(_0x295cd1&&_0x295cd1['parentNode']&&_0x295cd1['parentNode']['selectedIndex'],null);

},'set':function(_0x39e1a9){
_0x39e1a9=_0x39e1a9['parentNode'],_0x39e1a9&&(_0x39e1a9['selectedIndex'],_0x39e1a9['parentNode']&&_0x39e1a9['parentNode']['selectedIndex']);

}
}),_0x205256['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x205256['propFix'][this['toLowerCase']()]=this;

}),_0x205256['fn']['extend']({
'addClass':function(_0x554126){
var _0x4801c4,_0xb6d173,_0x4973a0,_0xe83193,_0x4d587a,_0x2926f6,_0x2e74ac=0x0;
if(_0x205256['isFunction'](_0x554126))return this['each'](function(_0x4cca7d){
_0x205256(this)['addClass'](_0x554126['call'](this,_0x4cca7d,_0xb469ca(this)));

});
if('string'==typeof _0x554126&&_0x554126){
for(_0x4801c4=_0x554126['match'](_0x1b858e)||[];
_0xb6d173=this[_0x2e74ac++];
)if(_0xe83193=_0xb469ca(_0xb6d173),_0x4973a0=0x1===_0xb6d173['nodeType']&&'\x20'+_0x3b7f02(_0xe83193)+'\x20'){
for(_0x2926f6=0x0;
_0x4d587a=_0x4801c4[_0x2926f6++];
)0x0>_0x4973a0['indexOf']('\x20'+_0x4d587a+'\x20')&&(_0x4973a0+=_0x4d587a+'\x20');
_0x4973a0=_0x3b7f02(_0x4973a0),_0xe83193!==_0x4973a0&&_0xb6d173['setAttribute']('class',_0x4973a0);

}
}return this;

},'removeClass':function(_0x1fcf5d){
var _0x2ca532,_0x23b709,_0x41635e,_0x4e4797,_0x20faf9,_0x34af30,_0x5c4e0a=0x0;
if(_0x205256['isFunction'](_0x1fcf5d))return this['each'](function(_0x5ce8ae){
_0x205256(this)['removeClass'](_0x1fcf5d['call'](this,_0x5ce8ae,_0xb469ca(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x1fcf5d&&_0x1fcf5d){
for(_0x2ca532=_0x1fcf5d['match'](_0x1b858e)||[];
_0x23b709=this[_0x5c4e0a++];
)if(_0x4e4797=_0xb469ca(_0x23b709),_0x41635e=0x1===_0x23b709['nodeType']&&'\x20'+_0x3b7f02(_0x4e4797)+'\x20'){
for(_0x34af30=0x0;
_0x20faf9=_0x2ca532[_0x34af30++];
)for(;
-0x1<_0x41635e['indexOf']('\x20'+_0x20faf9+'\x20');
)_0x41635e=_0x41635e['replace']('\x20'+_0x20faf9+'\x20','\x20');
_0x41635e=_0x3b7f02(_0x41635e),_0x4e4797!==_0x41635e&&_0x23b709['setAttribute']('class',_0x41635e);

}
}return this;

},'toggleClass':function(_0x2f8a87,_0x5126b6){
var _0xb7bfc8=typeof _0x2f8a87;
return'boolean'==typeof _0x5126b6&&'string'===_0xb7bfc8?_0x5126b6?this['addClass'](_0x2f8a87):this['removeClass'](_0x2f8a87):_0x205256['isFunction'](_0x2f8a87)?this['each'](function(_0x7380d1){
_0x205256(this)['toggleClass'](_0x2f8a87['call'](this,_0x7380d1,_0xb469ca(this),_0x5126b6),_0x5126b6);

}):this['each'](function(){
var _0x347911,_0x5831a7,_0x5e1ea4,_0x11d2af;
if('string'===_0xb7bfc8){
_0x5831a7=0x0,_0x5e1ea4=_0x205256(this);
for(_0x11d2af=_0x2f8a87['match'](_0x1b858e)||[];
_0x347911=_0x11d2af[_0x5831a7++];
)_0x5e1ea4['hasClass'](_0x347911)?_0x5e1ea4['removeClass'](_0x347911):_0x5e1ea4['addClass'](_0x347911);

}else void 0x0!==_0x2f8a87&&'boolean'!==_0xb7bfc8||(_0x347911=_0xb469ca(this),_0x347911&&_0x869c51['set'](this,'__className__',_0x347911),this['setAttribute']&&this['setAttribute']('class',_0x347911||!0x1===_0x2f8a87?'':_0x869c51['get'](this,'__className__')||''));

});

},'hasClass':function(_0x2dc2f4){
var _0x48c8c3,_0x5ebf6d=0x0;
for(_0x2dc2f4='\x20'+_0x2dc2f4+'\x20';
_0x48c8c3=this[_0x5ebf6d++];
)if(0x1===_0x48c8c3['nodeType']&&-0x1<('\x20'+_0x3b7f02(_0xb469ca(_0x48c8c3))+'\x20')['indexOf'](_0x2dc2f4))return!0x0;
return!0x1;

}
});
var _0x19c0e1=/\r/g;
_0x205256['fn']['extend']({
'val':function(_0x69a135){
var _0x43e07b,_0x2ab8ee,_0x515f04,_0x472b2c=this[0x0];
if(arguments['length'])return _0x515f04=_0x205256['isFunction'](_0x69a135),this['each'](function(_0x3e8b3f){
var _0x37222a;
0x1===this['nodeType']&&(_0x37222a=_0x515f04?_0x69a135['call'](this,_0x3e8b3f,_0x205256(this)['val']()):_0x69a135,null==_0x37222a?_0x37222a='':'number'==typeof _0x37222a?_0x37222a+='':Array['isArray'](_0x37222a)&&(_0x37222a=_0x205256['map'](_0x37222a,function(_0x612c79){
return null==_0x612c79?'':_0x612c79+'';

})),_0x43e07b=_0x205256['valHooks'][this['type']]||_0x205256['valHooks'][this['nodeName']['toLowerCase']()],_0x43e07b&&'set'in _0x43e07b&&void 0x0!==_0x43e07b['set'](this,_0x37222a,'value')||(this['value']=_0x37222a));

});
if(_0x472b2c)return _0x43e07b=_0x205256['valHooks'][_0x472b2c['type']]||_0x205256['valHooks'][_0x472b2c['nodeName']['toLowerCase']()],_0x43e07b&&'get'in _0x43e07b&&void 0x0!==(_0x2ab8ee=_0x43e07b['get'](_0x472b2c,'value'))?_0x2ab8ee:(_0x2ab8ee=_0x472b2c['value'],'string'==typeof _0x2ab8ee?_0x2ab8ee['replace'](_0x19c0e1,''):null==_0x2ab8ee?'':_0x2ab8ee);

}
}),_0x205256['extend']({
'valHooks':{
'option':{
'get':function(_0x4670cb){
var _0x482cbe=_0x205256['find']['attr'](_0x4670cb,'value');
return null!=_0x482cbe?_0x482cbe:_0x3b7f02(_0x205256['text'](_0x4670cb));

}
},'select':{
'get':function(_0x2bb2f0){
var _0x4be9ac,_0x2e3985,_0x5739b9=_0x2bb2f0['options'],_0x1a0968=_0x2bb2f0['selectedIndex'],_0x1f5000='select-one'===_0x2bb2f0['type'],_0x3ca146=_0x1f5000?null:[],_0x2d1666=_0x1f5000?_0x1a0968+0x1:_0x5739b9['length'];
for(_0x2e3985=0x0>_0x1a0968?_0x2d1666:_0x1f5000?_0x1a0968:0x0;
_0x2e3985<_0x2d1666;
_0x2e3985++)if(_0x4be9ac=_0x5739b9[_0x2e3985],(_0x4be9ac['selected']||_0x2e3985===_0x1a0968)&&!_0x4be9ac['disabled']&&(!_0x4be9ac['parentNode']['disabled']||!_0x31c386(_0x4be9ac['parentNode'],'optgroup'))){
if(_0x2bb2f0=_0x205256(_0x4be9ac)['val'](),_0x1f5000)return _0x2bb2f0;
_0x3ca146['push'](_0x2bb2f0);

}return _0x3ca146;

},'set':function(_0x15a47a,_0x167569){
for(var _0x1d8f6e,_0x222876,_0x21a518=_0x15a47a['options'],_0x517362=_0x205256['makeArray'](_0x167569),_0x432d4e=_0x21a518['length'];
_0x432d4e--;
)_0x222876=_0x21a518[_0x432d4e],(_0x222876['selected']=-0x1<_0x205256['inArray'](_0x205256['valHooks']['option']['get'](_0x222876),_0x517362))&&(_0x1d8f6e=!0x0);
return _0x1d8f6e||(_0x15a47a['selectedIndex']=-0x1),_0x517362;

}
}
}
}),_0x205256['each'](['radio','checkbox'],function(){
_0x205256['valHooks'][this]={
'set':function(_0x566330,_0x2d0126){
if(Array['isArray'](_0x2d0126))return _0x566330['checked']=-0x1<_0x205256['inArray'](_0x205256(_0x566330)['val'](),_0x2d0126);

}
},_0x75e72f['checkOn']||(_0x205256['valHooks'][this]['get']=function(_0x5e451a){
return null===_0x5e451a['getAttribute']('value')?'on':_0x5e451a['value'];

});

});
var _0x377fdc=/^(?:focusinfocus|focusoutblur)$/;
_0x205256['extend'](_0x205256['event'],{
'trigger':function(_0x21b11a,_0xb03915,_0xff6480,_0x1225cf){
var _0x588bdf,_0x203a9f,_0x1362cc,_0x56e866,_0x17ed02,_0x126259,_0x1a918c,_0x4833a2=[_0xff6480||_0x353e32],_0x1c6df9=_0xa42383['call'](_0x21b11a,'type')?_0x21b11a['type']:_0x21b11a;
_0x588bdf=_0xa42383['call'](_0x21b11a,'namespace')?_0x21b11a['namespace']['split']('.'):[];
if(_0x203a9f=_0x1362cc=_0xff6480=_0xff6480||_0x353e32,0x3!==_0xff6480['nodeType']&&0x8!==_0xff6480['nodeType']&&!_0x377fdc['test'](_0x1c6df9+_0x205256['event']['triggered'])&&(-0x1<_0x1c6df9['indexOf']('.')&&(_0x588bdf=_0x1c6df9['split']('.'),_0x1c6df9=_0x588bdf['shift'](),_0x588bdf['sort']()),_0x17ed02=0x0>_0x1c6df9['indexOf'](':')&&'on'+_0x1c6df9,_0x21b11a=_0x21b11a[_0x205256['expando']]?_0x21b11a:new _0x205256['Event'](_0x1c6df9,'object'==typeof _0x21b11a&&_0x21b11a),_0x21b11a['isTrigger']=_0x1225cf?0x2:0x3,_0x21b11a['namespace']=_0x588bdf['join']('.'),_0x21b11a['rnamespace']=_0x21b11a['namespace']?RegExp('(^|\x5c.)'+_0x588bdf['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x21b11a['result']=void 0x0,_0x21b11a['target']||(_0x21b11a['target']=_0xff6480),_0xb03915=null==_0xb03915?[_0x21b11a]:_0x205256['makeArray'](_0xb03915,[_0x21b11a]),_0x1a918c=_0x205256['event']['special'][_0x1c6df9]||{

},_0x1225cf||!_0x1a918c['trigger']||!0x1!==_0x1a918c['trigger']['apply'](_0xff6480,_0xb03915))){
if(!_0x1225cf&&!_0x1a918c['noBubble']&&!_0x205256['isWindow'](_0xff6480)){
_0x56e866=_0x1a918c['delegateType']||_0x1c6df9;
for(_0x377fdc['test'](_0x56e866+_0x1c6df9)||(_0x203a9f=_0x203a9f['parentNode']);
_0x203a9f;
_0x203a9f=_0x203a9f['parentNode'])_0x4833a2['push'](_0x203a9f),_0x1362cc=_0x203a9f;
_0x1362cc===(_0xff6480['ownerDocument']||_0x353e32)&&_0x4833a2['push'](_0x1362cc['defaultView']||_0x1362cc['parentWindow']||_0x270f3e);

}for(_0x588bdf=0x0;
(_0x203a9f=_0x4833a2[_0x588bdf++])&&!_0x21b11a['isPropagationStopped']();
)_0x21b11a['type']=0x1<_0x588bdf?_0x56e866:_0x1a918c['bindType']||_0x1c6df9,(_0x126259=(_0x869c51['get'](_0x203a9f,'events')||{

})[_0x21b11a['type']]&&_0x869c51['get'](_0x203a9f,'handle'))&&_0x126259['apply'](_0x203a9f,_0xb03915),(_0x126259=_0x17ed02&&_0x203a9f[_0x17ed02])&&_0x126259['apply']&&_0x17b8cf(_0x203a9f)&&(_0x21b11a['result']=_0x126259['apply'](_0x203a9f,_0xb03915),!0x1===_0x21b11a['result']&&_0x21b11a['preventDefault']());
return _0x21b11a['type']=_0x1c6df9,_0x1225cf||_0x21b11a['isDefaultPrevented']()||_0x1a918c['_default']&&!0x1!==_0x1a918c['_default']['apply'](_0x4833a2['pop'](),_0xb03915)||!_0x17b8cf(_0xff6480)||_0x17ed02&&_0x205256['isFunction'](_0xff6480[_0x1c6df9])&&!_0x205256['isWindow'](_0xff6480)&&(_0x1362cc=_0xff6480[_0x17ed02],_0x1362cc&&(_0xff6480[_0x17ed02]=null),_0x205256['event']['triggered']=_0x1c6df9,_0xff6480[_0x1c6df9](),_0x205256['event']['triggered']=void 0x0,_0x1362cc&&(_0xff6480[_0x17ed02]=_0x1362cc)),_0x21b11a['result'];

}
},'simulate':function(_0xa33d33,_0x1e95f6,_0xa286a6){
_0xa33d33=_0x205256['extend'](new _0x205256['Event'](),_0xa286a6,{
'type':_0xa33d33,'isSimulated':!0x0
}),_0x205256['event']['trigger'](_0xa33d33,null,_0x1e95f6);

}
}),_0x205256['fn']['extend']({
'trigger':function(_0x31dcc6,_0x29fd0b){
return this['each'](function(){
_0x205256['event']['trigger'](_0x31dcc6,_0x29fd0b,this);

});

},'triggerHandler':function(_0x28d1ab,_0x161e03){
var _0x32387c=this[0x0];
if(_0x32387c)return _0x205256['event']['trigger'](_0x28d1ab,_0x161e03,_0x32387c,!0x0);

}
}),_0x205256['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x34aadf,_0xd2a89){
_0x205256['fn'][_0xd2a89]=function(_0x1af5f7,_0x2b289b){
return 0x0<arguments['length']?this['on'](_0xd2a89,null,_0x1af5f7,_0x2b289b):this['trigger'](_0xd2a89);

};

}),_0x205256['fn']['extend']({
'hover':function(_0x132c41,_0x33158b){
return this['mouseenter'](_0x132c41)['mouseleave'](_0x33158b||_0x132c41);

}
}),_0x75e72f['focusin']='onfocusin'in _0x270f3e,_0x75e72f['focusin']||_0x205256['each']({
'focus':'focusin','blur':'focusout'
},function(_0x139825,_0x3b3635){
var _0x193fd8=function(_0x59b331){
_0x205256['event']['simulate'](_0x3b3635,_0x59b331['target'],_0x205256['event']['fix'](_0x59b331));

};
_0x205256['event']['special'][_0x3b3635]={
'setup':function(){
var _0x25cfe1=this['ownerDocument']||this,_0xde987b=_0x869c51['access'](_0x25cfe1,_0x3b3635);
_0xde987b||_0x25cfe1['addEventListener'](_0x139825,_0x193fd8,!0x0),_0x869c51['access'](_0x25cfe1,_0x3b3635,(_0xde987b||0x0)+0x1);

},'teardown':function(){
var _0x33a44f=this['ownerDocument']||this,_0x1b90d7=_0x869c51['access'](_0x33a44f,_0x3b3635)-0x1;
_0x1b90d7?_0x869c51['access'](_0x33a44f,_0x3b3635,_0x1b90d7):(_0x33a44f['removeEventListener'](_0x139825,_0x193fd8,!0x0),_0x869c51['remove'](_0x33a44f,_0x3b3635));

}
};

});
var _0x484764=_0x270f3e['location'],_0x2cee60=_0x205256['now'](),_0x3cb337=/\?/;
_0x205256['parseXML']=function(_0x288f2e){
var _0xfdd373;
if(!_0x288f2e||'string'!=typeof _0x288f2e)return null;
try{
_0xfdd373=new _0x270f3e['DOMParser']()['parseFromString'](_0x288f2e,'text/xml');

}catch(_0x46466b){
_0xfdd373=void 0x0;

}return _0xfdd373&&!_0xfdd373['getElementsByTagName']('parsererror')['length']||_0x205256['error']('Invalid\x20XML:\x20'+_0x288f2e),_0xfdd373;

};
var _0x1d9a40=/\[\]$/,_0x3878b7=/\r?\n/g,_0x2e2daf=/^(?:submit|button|image|reset|file)$/i,_0xea0828=/^(?:input|select|textarea|keygen)/i;
_0x205256['param']=function(_0x54ed17,_0x5a1981){
var _0xa9ca79,_0x52a988=[],_0x34067e=function(_0x432c90,_0x107438){
var _0x347e7b=_0x205256['isFunction'](_0x107438)?_0x107438():_0x107438;
_0x52a988[_0x52a988['length']]=encodeURIComponent(_0x432c90)+'='+encodeURIComponent(null==_0x347e7b?'':_0x347e7b);

};
if(Array['isArray'](_0x54ed17)||_0x54ed17['jquery']&&!_0x205256['isPlainObject'](_0x54ed17))_0x205256['each'](_0x54ed17,function(){
_0x34067e(this['name'],this['value']);

});
else{
for(_0xa9ca79 in _0x54ed17)_0xe293db(_0xa9ca79,_0x54ed17[_0xa9ca79],_0x5a1981,_0x34067e);

}return _0x52a988['join']('&');

},_0x205256['fn']['extend']({
'serialize':function(){
return _0x205256['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x23a7c1=_0x205256['prop'](this,'elements');
return _0x23a7c1?_0x205256['makeArray'](_0x23a7c1):this;

})['filter'](function(){
var _0x26f6b5=this['type'];
return this['name']&&!_0x205256(this)['is'](':disabled')&&_0xea0828['test'](this['nodeName'])&&!_0x2e2daf['test'](_0x26f6b5)&&(this['checked']||!_0x1b14f7['test'](_0x26f6b5));

})['map'](function(_0x378197,_0xcbd061){
var _0x313111=_0x205256(this)['val']();
return null==_0x313111?null:Array['isArray'](_0x313111)?_0x205256['map'](_0x313111,function(_0x413298){
return{
'name':_0xcbd061['name'],'value':_0x413298['replace'](_0x3878b7,'\x0d\x0a')
};

}):{
'name':_0xcbd061['name'],'value':_0x313111['replace'](_0x3878b7,'\x0d\x0a')
};

})['get']();

}
});
var _0x4ee71b=/%20/g,_0x4fc41d=/#.*$/,_0x5796e6=/([?&])_=[^&]*/,_0xa409c7=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0xcd490d=/^(?:GET|HEAD)$/,_0x51cf8a=/^\/\//,_0x210a26={

},_0x2570ee={

},_0x2b62db='*/'['concat']('*'),_0x2151bb=_0x353e32['createElement']('a');
_0x2151bb['href']=_0x484764['href'],_0x205256['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x484764['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x484764['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x2b62db,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x205256['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x3763f6,_0x392551){
return _0x392551?_0x22f32e(_0x22f32e(_0x3763f6,_0x205256['ajaxSettings']),_0x392551):_0x22f32e(_0x205256['ajaxSettings'],_0x3763f6);

},'ajaxPrefilter':_0x1a52ca(_0x210a26),'ajaxTransport':_0x1a52ca(_0x2570ee),'ajax':function(_0x59092e,_0x5a9bdc){
function _0x40a3b5(_0x4592d1,_0x43126c,_0x2140b4,_0x1542be){
var _0x3dfaaa,_0x334c76,_0x2d21c7,_0x1a047,_0x253a15=_0x43126c;
if(!_0x526491){
_0x526491=!0x0,_0x42604f&&_0x270f3e['clearTimeout'](_0x42604f),_0x39c2d0=void 0x0,_0x18097b=_0x1542be||'',_0x1d7455['readyState']=0x0<_0x4592d1?0x4:0x0,_0x1542be=0xc8<=_0x4592d1&&0x12c>_0x4592d1||0x130===_0x4592d1;
if(_0x2140b4){
_0x2d21c7=_0x1ce0f8;
for(var _0xa425b5=_0x1d7455,_0x130920,_0x35446e,_0x316ed4,_0x51d7bb,_0x2dfad4=_0x2d21c7['contents'],_0x32c8eb=_0x2d21c7['dataTypes'];
'*'===_0x32c8eb[0x0];
)_0x32c8eb['shift'](),void 0x0===_0x130920&&(_0x130920=_0x2d21c7['mimeType']||_0xa425b5['getResponseHeader']('Content-Type'));
if(_0x130920){
for(_0x35446e in _0x2dfad4)if(_0x2dfad4[_0x35446e]&&_0x2dfad4[_0x35446e]['test'](_0x130920)){
_0x32c8eb['unshift'](_0x35446e);
break;

}
}if(_0x32c8eb[0x0]in _0x2140b4)_0x316ed4=_0x32c8eb[0x0];
else{
for(_0x35446e in _0x2140b4){
if(!_0x32c8eb[0x0]||_0x2d21c7['converters'][_0x35446e+'\x20'+_0x32c8eb[0x0]]){
_0x316ed4=_0x35446e;
break;

}_0x51d7bb||(_0x51d7bb=_0x35446e);

}_0x316ed4=_0x316ed4||_0x51d7bb;

}_0x2d21c7=_0x2140b4=_0x316ed4?(_0x316ed4!==_0x32c8eb[0x0]&&_0x32c8eb['unshift'](_0x316ed4),_0x2140b4[_0x316ed4]):void 0x0;

}var _0xee3438;
_0x2507e0:{
_0x2140b4=_0x1ce0f8,_0x130920=_0x2d21c7,_0x35446e=_0x1d7455,_0x316ed4=_0x1542be;
var _0x248aad,_0x2c4413,_0x242ca9;
_0x2d21c7={

},_0xa425b5=_0x2140b4['dataTypes']['slice']();
if(_0xa425b5[0x1]){
for(_0x248aad in _0x2140b4['converters'])_0x2d21c7[_0x248aad['toLowerCase']()]=_0x2140b4['converters'][_0x248aad];

}for(_0x51d7bb=_0xa425b5['shift']();
_0x51d7bb;
)if(_0x2140b4['responseFields'][_0x51d7bb]&&(_0x35446e[_0x2140b4['responseFields'][_0x51d7bb]]=_0x130920),!_0x242ca9&&_0x316ed4&&_0x2140b4['dataFilter']&&(_0x130920=_0x2140b4['dataFilter'](_0x130920,_0x2140b4['dataType'])),_0x242ca9=_0x51d7bb,_0x51d7bb=_0xa425b5['shift']()){
if('*'===_0x51d7bb)_0x51d7bb=_0x242ca9;
else{
if('*'!==_0x242ca9&&_0x242ca9!==_0x51d7bb){
if(_0x248aad=_0x2d21c7[_0x242ca9+'\x20'+_0x51d7bb]||_0x2d21c7['*\x20'+_0x51d7bb],!_0x248aad){
for(_0xee3438 in _0x2d21c7)if(_0x2c4413=_0xee3438['split']('\x20'),_0x2c4413[0x1]===_0x51d7bb&&(_0x248aad=_0x2d21c7[_0x242ca9+'\x20'+_0x2c4413[0x0]]||_0x2d21c7['*\x20'+_0x2c4413[0x0]])){
!0x0===_0x248aad?_0x248aad=_0x2d21c7[_0xee3438]:!0x0!==_0x2d21c7[_0xee3438]&&(_0x51d7bb=_0x2c4413[0x0],_0xa425b5['unshift'](_0x2c4413[0x1]));
break;

}
}if(!0x0!==_0x248aad){
if(_0x248aad&&_0x2140b4['throws'])_0x130920=_0x248aad(_0x130920);
else try{
_0x130920=_0x248aad(_0x130920);

}catch(_0x8ff2d7){
_0xee3438={
'state':'parsererror','error':_0x248aad?_0x8ff2d7:'No\x20conversion\x20from\x20'+_0x242ca9+'\x20to\x20'+_0x51d7bb
};
break _0x2507e0;

}
}
}
}
}_0xee3438={
'state':'success','data':_0x130920
};

}_0x2d21c7=_0xee3438,_0x1542be?(_0x1ce0f8['ifModified']&&(_0x1a047=_0x1d7455['getResponseHeader']('Last-Modified'),_0x1a047&&(_0x205256['lastModified'][_0x42c246]=_0x1a047),_0x1a047=_0x1d7455['getResponseHeader']('etag'),_0x1a047&&(_0x205256['etag'][_0x42c246]=_0x1a047)),0xcc===_0x4592d1||'HEAD'===_0x1ce0f8['type']?_0x253a15='nocontent':0x130===_0x4592d1?_0x253a15='notmodified':(_0x253a15=_0x2d21c7['state'],_0x3dfaaa=_0x2d21c7['data'],_0x334c76=_0x2d21c7['error'],_0x1542be=!_0x334c76)):(_0x334c76=_0x253a15,!_0x4592d1&&_0x253a15||(_0x253a15='error',0x0>_0x4592d1&&(_0x4592d1=0x0))),_0x1d7455['status']=_0x4592d1,_0x1d7455['statusText']=(_0x43126c||_0x253a15)+'',_0x1542be?_0x3b4c75['resolveWith'](_0x4ab10e,[_0x3dfaaa,_0x253a15,_0x1d7455]):_0x3b4c75['rejectWith'](_0x4ab10e,[_0x1d7455,_0x253a15,_0x334c76]),_0x1d7455['statusCode'](_0x2e5b00),_0x2e5b00=void 0x0,_0x2a07e5&&_0x46d549['trigger'](_0x1542be?'ajaxSuccess':'ajaxError',[_0x1d7455,_0x1ce0f8,_0x1542be?_0x3dfaaa:_0x334c76]),_0x3c1fa5['fireWith'](_0x4ab10e,[_0x1d7455,_0x253a15]),_0x2a07e5&&(_0x46d549['trigger']('ajaxComplete',[_0x1d7455,_0x1ce0f8]),--_0x205256['active']||_0x205256['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x59092e&&(_0x5a9bdc=_0x59092e,_0x59092e=void 0x0),_0x5a9bdc=_0x5a9bdc||{

};
var _0x39c2d0,_0x42c246,_0x18097b,_0x251894,_0x42604f,_0x3d0828,_0x526491,_0x2a07e5,_0x418378,_0x3d34be,_0x1ce0f8=_0x205256['ajaxSetup']({

},_0x5a9bdc),_0x4ab10e=_0x1ce0f8['context']||_0x1ce0f8,_0x46d549=_0x1ce0f8['context']&&(_0x4ab10e['nodeType']||_0x4ab10e['jquery'])?_0x205256(_0x4ab10e):_0x205256['event'],_0x3b4c75=_0x205256['Deferred'](),_0x3c1fa5=_0x205256['Callbacks']('once\x20memory'),_0x2e5b00=_0x1ce0f8['statusCode']||{

},_0x11c740={

},_0x645f7={

},_0x6b3d2b='canceled',_0x1d7455={
'readyState':0x0,'getResponseHeader':function(_0x105cd7){
var _0x325bab;
if(_0x526491){
if(!_0x251894){
for(_0x251894={

};
_0x325bab=_0xa409c7['exec'](_0x18097b);
)_0x251894[_0x325bab[0x1]['toLowerCase']()]=_0x325bab[0x2];

}_0x325bab=_0x251894[_0x105cd7['toLowerCase']()];

}return null==_0x325bab?null:_0x325bab;

},'getAllResponseHeaders':function(){
return _0x526491?_0x18097b:null;

},'setRequestHeader':function(_0x10b9b1,_0x45d108){
return null==_0x526491&&(_0x10b9b1=_0x645f7[_0x10b9b1['toLowerCase']()]=_0x645f7[_0x10b9b1['toLowerCase']()]||_0x10b9b1,_0x11c740[_0x10b9b1]=_0x45d108),this;

},'overrideMimeType':function(_0x3b03d4){
return null==_0x526491&&(_0x1ce0f8['mimeType']=_0x3b03d4),this;

},'statusCode':function(_0x5a5874){
var _0x4829aa;
if(_0x5a5874){
if(_0x526491)_0x1d7455['always'](_0x5a5874[_0x1d7455['status']]);
else{
for(_0x4829aa in _0x5a5874)_0x2e5b00[_0x4829aa]=[_0x2e5b00[_0x4829aa],_0x5a5874[_0x4829aa]];

}
}return this;

},'abort':function(_0x30a723){
return _0x30a723=_0x30a723||_0x6b3d2b,(_0x39c2d0&&_0x39c2d0['abort'](_0x30a723),_0x40a3b5(0x0,_0x30a723),this);

}
};
if(_0x3b4c75['promise'](_0x1d7455),_0x1ce0f8['url']=((_0x59092e||_0x1ce0f8['url']||_0x484764['href'])+'')['replace'](_0x51cf8a,_0x484764['protocol']+'//'),_0x1ce0f8['type']=_0x5a9bdc['method']||_0x5a9bdc['type']||_0x1ce0f8['method']||_0x1ce0f8['type'],_0x1ce0f8['dataTypes']=(_0x1ce0f8['dataType']||'*')['toLowerCase']()['match'](_0x1b858e)||[''],null==_0x1ce0f8['crossDomain']){
_0x3d0828=_0x353e32['createElement']('a');
try{
_0x3d0828['href']=_0x1ce0f8['url'],_0x3d0828['href']=_0x3d0828['href'],_0x1ce0f8['crossDomain']=_0x2151bb['protocol']+'//'+_0x2151bb['host']!=_0x3d0828['protocol']+'//'+_0x3d0828['host'];

}catch(_0x55d61a){
_0x1ce0f8['crossDomain']=!0x0;

}
}if(_0x1ce0f8['data']&&_0x1ce0f8['processData']&&'string'!=typeof _0x1ce0f8['data']&&(_0x1ce0f8['data']=_0x205256['param'](_0x1ce0f8['data'],_0x1ce0f8['traditional'])),_0x2b01e6(_0x210a26,_0x1ce0f8,_0x5a9bdc,_0x1d7455),_0x526491)return _0x1d7455;
(_0x2a07e5=_0x205256['event']&&_0x1ce0f8['global'])&&0x0===_0x205256['active']++&&_0x205256['event']['trigger']('ajaxStart'),_0x1ce0f8['type']=_0x1ce0f8['type']['toUpperCase'](),_0x1ce0f8['hasContent']=!_0xcd490d['test'](_0x1ce0f8['type']),_0x42c246=_0x1ce0f8['url']['replace'](_0x4fc41d,''),_0x1ce0f8['hasContent']?_0x1ce0f8['data']&&_0x1ce0f8['processData']&&0x0===(_0x1ce0f8['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x1ce0f8['data']=_0x1ce0f8['data']['replace'](_0x4ee71b,'+')):(_0x3d34be=_0x1ce0f8['url']['slice'](_0x42c246['length']),_0x1ce0f8['data']&&(_0x42c246+=(_0x3cb337['test'](_0x42c246)?'&':'?')+_0x1ce0f8['data'],delete _0x1ce0f8['data']),!0x1===_0x1ce0f8['cache']&&(_0x42c246=_0x42c246['replace'](_0x5796e6,'$1'),_0x3d34be=(_0x3cb337['test'](_0x42c246)?'&':'?')+'_='+_0x2cee60++ +_0x3d34be),_0x1ce0f8['url']=_0x42c246+_0x3d34be),_0x1ce0f8['ifModified']&&(_0x205256['lastModified'][_0x42c246]&&_0x1d7455['setRequestHeader']('If-Modified-Since',_0x205256['lastModified'][_0x42c246]),_0x205256['etag'][_0x42c246]&&_0x1d7455['setRequestHeader']('If-None-Match',_0x205256['etag'][_0x42c246])),(_0x1ce0f8['data']&&_0x1ce0f8['hasContent']&&!0x1!==_0x1ce0f8['contentType']||_0x5a9bdc['contentType'])&&_0x1d7455['setRequestHeader']('Content-Type',_0x1ce0f8['contentType']),_0x1d7455['setRequestHeader']('Accept',_0x1ce0f8['dataTypes'][0x0]&&_0x1ce0f8['accepts'][_0x1ce0f8['dataTypes'][0x0]]?_0x1ce0f8['accepts'][_0x1ce0f8['dataTypes'][0x0]]+('*'!==_0x1ce0f8['dataTypes'][0x0]?',\x20'+_0x2b62db+';
\x20q=0.01':''):_0x1ce0f8['accepts']['*']);
for(_0x418378 in _0x1ce0f8['headers'])_0x1d7455['setRequestHeader'](_0x418378,_0x1ce0f8['headers'][_0x418378]);
if(_0x1ce0f8['beforeSend']&&(!0x1===_0x1ce0f8['beforeSend']['call'](_0x4ab10e,_0x1d7455,_0x1ce0f8)||_0x526491))return _0x1d7455['abort']();
if(_0x6b3d2b='abort',_0x3c1fa5['add'](_0x1ce0f8['complete']),_0x1d7455['done'](_0x1ce0f8['success']),_0x1d7455['fail'](_0x1ce0f8['error']),_0x39c2d0=_0x2b01e6(_0x2570ee,_0x1ce0f8,_0x5a9bdc,_0x1d7455)){
if(_0x1d7455['readyState']=0x1,_0x2a07e5&&_0x46d549['trigger']('ajaxSend',[_0x1d7455,_0x1ce0f8]),_0x526491)return _0x1d7455;
_0x1ce0f8['async']&&0x0<_0x1ce0f8['timeout']&&(_0x42604f=_0x270f3e['setTimeout'](function(){
_0x1d7455['abort']('timeout');

},_0x1ce0f8['timeout']));
try{
_0x526491=!0x1,_0x39c2d0['send'](_0x11c740,_0x40a3b5);

}catch(_0x1b10e4){
if(_0x526491)throw _0x1b10e4;
_0x40a3b5(-0x1,_0x1b10e4);

}
}else _0x40a3b5(-0x1,'No\x20Transport');
return _0x1d7455;

},'getJSON':function(_0x18ac47,_0xd6f6e1,_0x5769a3){
return _0x205256['get'](_0x18ac47,_0xd6f6e1,_0x5769a3,'json');

},'getScript':function(_0x3bf299,_0x48c5d5){
return _0x205256['get'](_0x3bf299,void 0x0,_0x48c5d5,'script');

}
}),_0x205256['each'](['get','post'],function(_0x10d5a9,_0x4eb87){
_0x205256[_0x4eb87]=function(_0x3b4d38,_0xddc141,_0xe7159c,_0x588cf5){
return _0x205256['isFunction'](_0xddc141)&&(_0x588cf5=_0x588cf5||_0xe7159c,_0xe7159c=_0xddc141,_0xddc141=void 0x0),_0x205256['ajax'](_0x205256['extend']({
'url':_0x3b4d38,'type':_0x4eb87,'dataType':_0x588cf5,'data':_0xddc141,'success':_0xe7159c
},_0x205256['isPlainObject'](_0x3b4d38)&&_0x3b4d38));

};

}),_0x205256['_evalUrl']=function(_0x58a621){
return _0x205256['ajax']({
'url':_0x58a621,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x205256['fn']['extend']({
'wrapAll':function(_0x254c84){
var _0x8f7393;
return this[0x0]&&(_0x205256['isFunction'](_0x254c84)&&(_0x254c84=_0x254c84['call'](this[0x0])),_0x8f7393=_0x205256(_0x254c84,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x8f7393['insertBefore'](this[0x0]),_0x8f7393['map'](function(){
for(var _0x365745=this;
_0x365745['firstElementChild'];
)_0x365745=_0x365745['firstElementChild'];
return _0x365745;

})['append'](this)),this;

},'wrapInner':function(_0x5dafeb){
return _0x205256['isFunction'](_0x5dafeb)?this['each'](function(_0x50c5c0){
_0x205256(this)['wrapInner'](_0x5dafeb['call'](this,_0x50c5c0));

}):this['each'](function(){
var _0x48bee4=_0x205256(this),_0x3decab=_0x48bee4['contents']();
_0x3decab['length']?_0x3decab['wrapAll'](_0x5dafeb):_0x48bee4['append'](_0x5dafeb);

});

},'wrap':function(_0x47e386){
var _0xd4b764=_0x205256['isFunction'](_0x47e386);
return this['each'](function(_0x3288c5){
_0x205256(this)['wrapAll'](_0xd4b764?_0x47e386['call'](this,_0x3288c5):_0x47e386);

});

},'unwrap':function(_0x5f2bbf){
return this['parent'](_0x5f2bbf)['not']('body')['each'](function(){
_0x205256(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x205256['expr']['pseudos']['hidden']=function(_0x2b3574){
return!_0x205256['expr']['pseudos']['visible'](_0x2b3574);

},_0x205256['expr']['pseudos']['visible']=function(_0x7d3d6){
return!(!_0x7d3d6['offsetWidth']&&!_0x7d3d6['offsetHeight']&&!_0x7d3d6['getClientRects']()['length']);

},_0x205256['ajaxSettings']['xhr']=function(){
try{
return new _0x270f3e['XMLHttpRequest']();

}catch(_0x3b9113){

}
};
var _0x1263ee={
'0':0xc8,0x4c7:0xcc
},_0x599a7d=_0x205256['ajaxSettings']['xhr']();
_0x75e72f['cors']=!!_0x599a7d&&'withCredentials'in _0x599a7d,_0x75e72f['ajax']=_0x599a7d=!!_0x599a7d,_0x205256['ajaxTransport'](function(_0x13579c){
var _0x5e0ebc,_0x12ffc7;
if(_0x75e72f['cors']||_0x599a7d&&!_0x13579c['crossDomain'])return{
'send':function(_0x4116b9,_0x1e652e){
var _0x2fd759,_0x505ecc=_0x13579c['xhr']();
if(_0x505ecc['open'](_0x13579c['type'],_0x13579c['url'],_0x13579c['async'],_0x13579c['username'],_0x13579c['password']),_0x13579c['xhrFields']){
for(_0x2fd759 in _0x13579c['xhrFields'])_0x505ecc[_0x2fd759]=_0x13579c['xhrFields'][_0x2fd759];

}_0x13579c['mimeType']&&_0x505ecc['overrideMimeType']&&_0x505ecc['overrideMimeType'](_0x13579c['mimeType']),_0x13579c['crossDomain']||_0x4116b9['X-Requested-With']||(_0x4116b9['X-Requested-With']='XMLHttpRequest');
for(_0x2fd759 in _0x4116b9)_0x505ecc['setRequestHeader'](_0x2fd759,_0x4116b9[_0x2fd759]);
_0x5e0ebc=function(_0x2df4b7){
return function(){
_0x5e0ebc&&(_0x5e0ebc=_0x12ffc7=_0x505ecc['onload']=_0x505ecc['onerror']=_0x505ecc['onabort']=_0x505ecc['onreadystatechange']=null,'abort'===_0x2df4b7?_0x505ecc['abort']():'error'===_0x2df4b7?'number'!=typeof _0x505ecc['status']?_0x1e652e(0x0,'error'):_0x1e652e(_0x505ecc['status'],_0x505ecc['statusText']):_0x1e652e(_0x1263ee[_0x505ecc['status']]||_0x505ecc['status'],_0x505ecc['statusText'],'text'!==(_0x505ecc['responseType']||'text')||'string'!=typeof _0x505ecc['responseText']?{
'binary':_0x505ecc['response']
}:{
'text':_0x505ecc['responseText']
},_0x505ecc['getAllResponseHeaders']()));

};

},_0x505ecc['onload']=_0x5e0ebc(),_0x12ffc7=_0x505ecc['onerror']=_0x5e0ebc('error'),void 0x0!==_0x505ecc['onabort']?_0x505ecc['onabort']=_0x12ffc7:_0x505ecc['onreadystatechange']=function(){
0x4===_0x505ecc['readyState']&&_0x270f3e['setTimeout'](function(){
_0x5e0ebc&&_0x12ffc7();

});

},_0x5e0ebc=_0x5e0ebc('abort');
try{
_0x505ecc['send'](_0x13579c['hasContent']&&_0x13579c['data']||null);

}catch(_0x15958b){
if(_0x5e0ebc)throw _0x15958b;

}
},'abort':function(){
_0x5e0ebc&&_0x5e0ebc();

}
};

}),_0x205256['ajaxPrefilter'](function(_0xa6fafb){
_0xa6fafb['crossDomain']&&(_0xa6fafb['contents']['script']=!0x1);

}),_0x205256['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x8cf243){
return _0x205256['globalEval'](_0x8cf243),_0x8cf243;

}
}
}),_0x205256['ajaxPrefilter']('script',function(_0x453baa){
void 0x0===_0x453baa['cache']&&(_0x453baa['cache']=!0x1),_0x453baa['crossDomain']&&(_0x453baa['type']='GET');

}),_0x205256['ajaxTransport']('script',function(_0x50a3d3){
if(_0x50a3d3['crossDomain']){
var _0x2b208a,_0x2d2c6d;
return{
'send':function(_0x37c58b,_0xf6d7ba){
_0x2b208a=_0x205256('<script>')['prop']({
'charset':_0x50a3d3['scriptCharset'],'src':_0x50a3d3['url']
})['on']('load\x20error',_0x2d2c6d=function(_0x901bde){
_0x2b208a['remove'](),_0x2d2c6d=null,_0x901bde&&_0xf6d7ba('error'===_0x901bde['type']?0x194:0xc8,_0x901bde['type']);

}),_0x353e32['head']['appendChild'](_0x2b208a[0x0]);

},'abort':function(){
_0x2d2c6d&&_0x2d2c6d();

}
};

}
});
var _0x533f91=[],_0x922b67=/(=)\?(?=&|$)|\?\?/;
_0x205256['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x5c5c2f=_0x533f91['pop']()||_0x205256['expando']+'_'+_0x2cee60++;
return this[_0x5c5c2f]=!0x0,_0x5c5c2f;

}
}),_0x205256['ajaxPrefilter']('json\x20jsonp',function(_0x275c29,_0x2404d2,_0x55732c){
var _0x1f9d5,_0x1a369a,_0x4fa2b1,_0x5a4238=!0x1!==_0x275c29['jsonp']&&(_0x922b67['test'](_0x275c29['url'])?'url':'string'==typeof _0x275c29['data']&&0x0===(_0x275c29['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x922b67['test'](_0x275c29['data'])&&'data');
if(_0x5a4238||'jsonp'===_0x275c29['dataTypes'][0x0])return _0x1f9d5=_0x275c29['jsonpCallback']=_0x205256['isFunction'](_0x275c29['jsonpCallback'])?_0x275c29['jsonpCallback']():_0x275c29['jsonpCallback'],_0x5a4238?_0x275c29[_0x5a4238]=_0x275c29[_0x5a4238]['replace'](_0x922b67,'$1'+_0x1f9d5):!0x1!==_0x275c29['jsonp']&&(_0x275c29['url']+=(_0x3cb337['test'](_0x275c29['url'])?'&':'?')+_0x275c29['jsonp']+'='+_0x1f9d5),_0x275c29['converters']['script\x20json']=function(){
return _0x4fa2b1||_0x205256['error'](_0x1f9d5+'\x20was\x20not\x20called'),_0x4fa2b1[0x0];

},_0x275c29['dataTypes'][0x0]='json',_0x1a369a=_0x270f3e[_0x1f9d5],_0x270f3e[_0x1f9d5]=function(){
_0x4fa2b1=arguments;

},_0x55732c['always'](function(){
void 0x0===_0x1a369a?_0x205256(_0x270f3e)['removeProp'](_0x1f9d5):_0x270f3e[_0x1f9d5]=_0x1a369a,_0x275c29[_0x1f9d5]&&(_0x275c29['jsonpCallback']=_0x2404d2['jsonpCallback'],_0x533f91['push'](_0x1f9d5)),_0x4fa2b1&&_0x205256['isFunction'](_0x1a369a)&&_0x1a369a(_0x4fa2b1[0x0]),_0x4fa2b1=_0x1a369a=void 0x0;

}),'script';

});
var _0x588793=_0x75e72f,_0x804f1f,_0x55ff8f=_0x353e32['implementation']['createHTMLDocument']('')['body'];
_0x804f1f=(_0x55ff8f['innerHTML']='<form></form><form></form>',0x2===_0x55ff8f['childNodes']['length']),_0x588793['createHTMLDocument']=_0x804f1f,_0x205256['parseHTML']=function(_0x5591ee,_0x379fa4,_0x103c8d){
if('string'!=typeof _0x5591ee)return[];
'boolean'==typeof _0x379fa4&&(_0x103c8d=_0x379fa4,_0x379fa4=!0x1);
var _0x4b6623,_0x428145,_0x1a851e;
return _0x379fa4||(_0x75e72f['createHTMLDocument']?(_0x379fa4=_0x353e32['implementation']['createHTMLDocument'](''),_0x4b6623=_0x379fa4['createElement']('base'),_0x4b6623['href']=_0x353e32['location']['href'],_0x379fa4['head']['appendChild'](_0x4b6623)):_0x379fa4=_0x353e32),_0x428145=_0x55f88b['exec'](_0x5591ee),_0x1a851e=!_0x103c8d&&[],_0x428145?[_0x379fa4['createElement'](_0x428145[0x1])]:(_0x428145=_0x5d5251([_0x5591ee],_0x379fa4,_0x1a851e),_0x1a851e&&_0x1a851e['length']&&_0x205256(_0x1a851e)['remove'](),_0x205256['merge']([],_0x428145['childNodes']));

},_0x205256['fn']['load']=function(_0x124b88,_0xf8f0f0,_0x5ef75b){
var _0x230660,_0x2ebe64,_0x41b5dd,_0x4cd320=this,_0x54f90c=_0x124b88['indexOf']('\x20');
return-0x1<_0x54f90c&&(_0x230660=_0x3b7f02(_0x124b88['slice'](_0x54f90c)),_0x124b88=_0x124b88['slice'](0x0,_0x54f90c)),_0x205256['isFunction'](_0xf8f0f0)?(_0x5ef75b=_0xf8f0f0,_0xf8f0f0=void 0x0):_0xf8f0f0&&'object'==typeof _0xf8f0f0&&(_0x2ebe64='POST'),0x0<_0x4cd320['length']&&_0x205256['ajax']({
'url':_0x124b88,'type':_0x2ebe64||'GET','dataType':'html','data':_0xf8f0f0
})['done'](function(_0x53de95){
_0x41b5dd=arguments,_0x4cd320['html'](_0x230660?_0x205256('<div>')['append'](_0x205256['parseHTML'](_0x53de95))['find'](_0x230660):_0x53de95);

})['always'](_0x5ef75b&&function(_0x36ad52,_0x317e30){
_0x4cd320['each'](function(){
_0x5ef75b['apply'](this,_0x41b5dd||[_0x36ad52['responseText'],_0x317e30,_0x36ad52]);

});

}),this;

},_0x205256['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x3247d7,_0x2b82f2){
_0x205256['fn'][_0x2b82f2]=function(_0x14bf1e){
return this['on'](_0x2b82f2,_0x14bf1e);

};

}),_0x205256['expr']['pseudos']['animated']=function(_0x2a0942){
return _0x205256['grep'](_0x205256['timers'],function(_0x11bb63){
return _0x2a0942===_0x11bb63['elem'];

})['length'];

},_0x205256['offset']={
'setOffset':function(_0x3cb8d1,_0x4983cf,_0x2f8aae){
var _0x16d1d9,_0x34a38c,_0x226ba0,_0xdae39d,_0x1683bb,_0x412049,_0xe3741d=_0x205256['css'](_0x3cb8d1,'position'),_0x5aafa9=_0x205256(_0x3cb8d1),_0x3caae3={

};
'static'===_0xe3741d&&(_0x3cb8d1['style']['position']='relative'),_0x1683bb=_0x5aafa9['offset'](),_0x226ba0=_0x205256['css'](_0x3cb8d1,'top'),_0x412049=_0x205256['css'](_0x3cb8d1,'left'),('absolute'===_0xe3741d||'fixed'===_0xe3741d)&&-0x1<(_0x226ba0+_0x412049)['indexOf']('auto')?(_0x16d1d9=_0x5aafa9['position'](),_0xdae39d=_0x16d1d9['top'],_0x34a38c=_0x16d1d9['left']):(_0xdae39d=parseFloat(_0x226ba0)||0x0,_0x34a38c=parseFloat(_0x412049)||0x0),_0x205256['isFunction'](_0x4983cf)&&(_0x4983cf=_0x4983cf['call'](_0x3cb8d1,_0x2f8aae,_0x205256['extend']({

},_0x1683bb))),null!=_0x4983cf['top']&&(_0x3caae3['top']=_0x4983cf['top']-_0x1683bb['top']+_0xdae39d),null!=_0x4983cf['left']&&(_0x3caae3['left']=_0x4983cf['left']-_0x1683bb['left']+_0x34a38c),'using'in _0x4983cf?_0x4983cf['using']['call'](_0x3cb8d1,_0x3caae3):_0x5aafa9['css'](_0x3caae3);

}
},_0x205256['fn']['extend']({
'offset':function(_0x55c879){
if(arguments['length'])return void 0x0===_0x55c879?this:this['each'](function(_0x521c6d){
_0x205256['offset']['setOffset'](this,_0x55c879,_0x521c6d);

});
var _0x1ccfa5,_0x44a138,_0x54120b,_0x352251,_0x2b5cbb=this[0x0];
if(_0x2b5cbb)return _0x2b5cbb['getClientRects']()['length']?(_0x54120b=_0x2b5cbb['getBoundingClientRect'](),_0x1ccfa5=_0x2b5cbb['ownerDocument'],_0x44a138=_0x1ccfa5['documentElement'],_0x352251=_0x1ccfa5['defaultView'],{
'top':_0x54120b['top']+_0x352251['pageYOffset']-_0x44a138['clientTop'],'left':_0x54120b['left']+_0x352251['pageXOffset']-_0x44a138['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0xbe128e,_0x5a3961,_0x59e32a=this[0x0],_0x2ce68f={
'top':0x0,'left':0x0
};
return'fixed'===_0x205256['css'](_0x59e32a,'position')?_0x5a3961=_0x59e32a['getBoundingClientRect']():(_0xbe128e=this['offsetParent'](),_0x5a3961=this['offset'](),_0x31c386(_0xbe128e[0x0],'html')||(_0x2ce68f=_0xbe128e['offset']()),_0x2ce68f={
'top':_0x2ce68f['top']+_0x205256['css'](_0xbe128e[0x0],'borderTopWidth',!0x0),'left':_0x2ce68f['left']+_0x205256['css'](_0xbe128e[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x5a3961['top']-_0x2ce68f['top']-_0x205256['css'](_0x59e32a,'marginTop',!0x0),'left':_0x5a3961['left']-_0x2ce68f['left']-_0x205256['css'](_0x59e32a,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x2da102=this['offsetParent'];
_0x2da102&&'static'===_0x205256['css'](_0x2da102,'position');
)_0x2da102=_0x2da102['offsetParent'];
return _0x2da102||_0x52321e;

});

}
}),_0x205256['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x4dbb57,_0x3f873c){
var _0x42b7be='pageYOffset'===_0x3f873c;
_0x205256['fn'][_0x4dbb57]=function(_0x42812f){
return _0x384c8b(this,function(_0x13a0ce,_0x538621,_0x84d3df){
var _0xecf534;
return _0x205256['isWindow'](_0x13a0ce)?_0xecf534=_0x13a0ce:0x9===_0x13a0ce['nodeType']&&(_0xecf534=_0x13a0ce['defaultView']),void 0x0===_0x84d3df?_0xecf534?_0xecf534[_0x3f873c]:_0x13a0ce[_0x538621]:void(_0xecf534?_0xecf534['scrollTo'](_0x42b7be?_0xecf534['pageXOffset']:_0x84d3df,_0x42b7be?_0x84d3df:_0xecf534['pageYOffset']):_0x13a0ce[_0x538621]=_0x84d3df);

},_0x4dbb57,_0x42812f,arguments['length']);

};

}),_0x205256['each'](['top','left'],function(_0x71247a,_0x13c3e1){
_0x205256['cssHooks'][_0x13c3e1]=_0x2908d4(_0x75e72f['pixelPosition'],function(_0x1f1e16,_0x10d2a2){
if(_0x10d2a2)return _0x10d2a2=_0x39b453(_0x1f1e16,_0x13c3e1),_0x29dada['test'](_0x10d2a2)?_0x205256(_0x1f1e16)['position']()[_0x13c3e1]+'px':_0x10d2a2;

});

}),_0x205256['each']({
'Height':'height','Width':'width'
},function(_0x814725,_0x5cdc47){
_0x205256['each']({
'padding':'inner'+_0x814725,'content':_0x5cdc47,'':'outer'+_0x814725
},function(_0x272c1b,_0x1756a6){
_0x205256['fn'][_0x1756a6]=function(_0x233389,_0x448325){
var _0x3a4757=arguments['length']&&(_0x272c1b||'boolean'!=typeof _0x233389),_0x57e785=_0x272c1b||(!0x0===_0x233389||!0x0===_0x448325?'margin':'border');
return _0x384c8b(this,function(_0x8ef714,_0x4aaa62,_0x151efa){
var _0x2d11e5;
return _0x205256['isWindow'](_0x8ef714)?0x0===_0x1756a6['indexOf']('outer')?_0x8ef714['inner'+_0x814725]:_0x8ef714['document']['documentElement']['client'+_0x814725]:0x9===_0x8ef714['nodeType']?(_0x2d11e5=_0x8ef714['documentElement'],Math['max'](_0x8ef714['body']['scroll'+_0x814725],_0x2d11e5['scroll'+_0x814725],_0x8ef714['body']['offset'+_0x814725],_0x2d11e5['offset'+_0x814725],_0x2d11e5['client'+_0x814725])):void 0x0===_0x151efa?_0x205256['css'](_0x8ef714,_0x4aaa62,_0x57e785):_0x205256['style'](_0x8ef714,_0x4aaa62,_0x151efa,_0x57e785);

},_0x5cdc47,_0x3a4757?_0x233389:void 0x0,_0x3a4757);

};

});

}),_0x205256['fn']['extend']({
'bind':function(_0x501ab3,_0x43a04b,_0x595b3b){
return this['on'](_0x501ab3,null,_0x43a04b,_0x595b3b);

},'unbind':function(_0xdecbe5,_0x191b4b){
return this['off'](_0xdecbe5,null,_0x191b4b);

},'delegate':function(_0x5aa8d1,_0x5ea2c3,_0x4630c6,_0xf65ab8){
return this['on'](_0x5ea2c3,_0x5aa8d1,_0x4630c6,_0xf65ab8);

},'undelegate':function(_0x4ea6fd,_0x2a1e3c,_0x2e4835){
return 0x1===arguments['length']?this['off'](_0x4ea6fd,'**'):this['off'](_0x2a1e3c,_0x4ea6fd||'**',_0x2e4835);

}
}),_0x205256['holdReady']=function(_0x22c0d3){
_0x22c0d3?_0x205256['readyWait']++:_0x205256['ready'](!0x0);

},_0x205256['isArray']=Array['isArray'],_0x205256['parseJSON']=JSON['parse'],_0x205256['nodeName']=_0x31c386,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x205256;

});
var _0x66f8c=_0x270f3e['jQuery'],_0xaf7a02=_0x270f3e['$'];
return _0x205256['noConflict']=function(_0x33a834){
return _0x270f3e['$']===_0x205256&&(_0x270f3e['$']=_0xaf7a02),_0x33a834&&_0x270f3e['jQuery']===_0x205256&&(_0x270f3e['jQuery']=_0x66f8c),_0x205256;

},_0x496784||(_0x270f3e['jQuery']=_0x270f3e['$']=_0x205256),_0x205256;

});
function getInternetExplorerVersion(){
var _0x33957b=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x33957b=parseFloat(RegExp['$1'])),_0x33957b;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x5f1221){
for(var _0x4204c5=window['location']['search']['substring'](0x1)['split']('&'),_0x43e404=0x0;
_0x43e404<_0x4204c5['length'];
_0x43e404++){
var _0x4af05c=_0x4204c5[_0x43e404]['match'](/([^=]+?)=(.+)/);
if(_0x4af05c&&decodeURIComponent(_0x4af05c[0x1])==_0x5f1221)return decodeURIComponent(_0x4af05c[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x112d11,_0x2dcb61){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x2dcb61||null,this['settings']={

};
for(var _0x5bd1de in this['defaults'])this['settings'][_0x5bd1de]=this['defaults'][_0x5bd1de];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x112d11)){
for(var _0x4e9868 in _0x112d11)this['settings'][_0x4e9868]=_0x112d11[_0x4e9868];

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
var _0x43b40e=this,_0x107598=this['settings'],_0x490bb1={

},_0x4b3214;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x490bb1=jukebox['Manager']['features']);
if(!0x0===_0x490bb1['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x49d186=function(_0x569e85){
_0x43b40e['__addToManager'](_0x569e85);

};
this['context']['addEventListener']('canplaythrough',_0x49d186,!0x0),window['setTimeout'](function(){
_0x43b40e['context']['removeEventListener']('canplaythrough',_0x49d186,!0x0),_0x49d186('timeout');

},_0x107598['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x4b3214 in this['HTML5API'])this[_0x4b3214]=this['HTML5API'][_0x4b3214];
0x1<_0x490bb1['channels']?!0x0===_0x107598['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x107598['spritemap'][_0x107598['autoplay']]&&this['play'](_0x107598['autoplay']):0x1===_0x490bb1['channels']&&void 0x0!==_0x107598['spritemap'][_0x107598['autoplay']]&&(this['backgroundMusic']=_0x107598['spritemap'][_0x107598['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x107598['autoplay'])),0x1==_0x490bb1['channels']&&!0x0!==_0x107598['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x43b40e['isPlaying']&&(_0x43b40e['pause'](),_0x43b40e['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x43b40e['__wasAutoPaused']&&(_0x43b40e['resume'](),delete _0x43b40e['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x490bb1['flashaudio']){
for(_0x4b3214 in this['FLASHAPI'])this[_0x4b3214]=this['FLASHAPI'][_0x4b3214];
_0x490bb1=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x107598['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x490bb1),!0x0===_0x107598['autoplay']?this['play'](0x0):_0x107598['spritemap'][_0x107598['autoplay']]&&this['play'](_0x107598['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x1f5d8a){
var _0x593cff,_0x426cf1=this['settings']['flashMediaElement'],_0x40c5af,_0x523d26={
'flashvars':_0x1f5d8a['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x593cff=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x593cff);
var _0x32eaf9=document['createElement']('object');
_0x32eaf9['id']='jukebox-flashstream-'+this['id'],_0x32eaf9['setAttribute']('type','application/x-shockwave-flash'),_0x32eaf9['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x32eaf9['setAttribute']('width','0'),_0x32eaf9['setAttribute']('height','0'),_0x523d26['movie']=_0x426cf1+'?x='+(Date['now']?Date['now']():+new Date()),_0x523d26['flashvars']=_0x1f5d8a['join']('&amp;
');
for(_0x40c5af in _0x523d26)_0x1f5d8a=document['createElement']('param'),_0x1f5d8a['setAttribute']('name',_0x40c5af),_0x1f5d8a['setAttribute']('value',_0x523d26[_0x40c5af]),_0x32eaf9['appendChild'](_0x1f5d8a);
_0x593cff['outerHTML']=_0x32eaf9['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x593cff=document['createElement']('embed'),_0x593cff['id']='jukebox-flashstream-'+this['id'],_0x593cff['setAttribute']('type','application/x-shockwave-flash'),_0x593cff['setAttribute']('width','100'),_0x593cff['setAttribute']('height','100'),_0x523d26['play']=!0x1,_0x523d26['loop']=!0x1,_0x523d26['src']=_0x426cf1+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x40c5af in _0x523d26)_0x593cff['setAttribute'](_0x40c5af,_0x523d26[_0x40c5af]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x593cff),this['context']=_0x593cff;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x1bfd62=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x1bfd62,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x1bfd62-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x22528d,_0x1020aa){
if(null!==this['isPlaying']&&!0x0!==_0x1020aa)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x22528d,this['id']);
else{
var _0x14ead5=this['settings']['spritemap'],_0x596447;
if(void 0x0!==_0x14ead5[_0x22528d])_0x596447=_0x14ead5[_0x22528d]['start'];
else{
if('number'===typeof _0x22528d){
_0x596447=_0x22528d;
for(var _0x1de9d6 in _0x14ead5)if(_0x596447>=_0x14ead5[_0x1de9d6]['start']&&_0x596447<=_0x14ead5[_0x1de9d6]['end']){
_0x22528d=_0x1de9d6;
break;

}
}
}void 0x0!==_0x596447&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x14ead5[_0x22528d])&&(this['isPlaying']=this['settings']['spritemap'][_0x22528d],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x596447));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x3e9527){
_0x3e9527='number'===typeof _0x3e9527?_0x3e9527:this['__lastPosition'];
if(null!==_0x3e9527)return this['play'](_0x3e9527),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x1021b1){
return this['context']['volume']=_0x1021b1,0.0001>Math['abs'](this['context']['volume']-_0x1021b1)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x17e3ce){
try{
return this['context']['currentTime']=_0x17e3ce,!0x0;

}catch(_0x4f5857){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x2aece8){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x2aece8),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x1b1f3b){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x1b1f3b):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x126829){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x2ce93c in this['defaults'])this['settings'][_0x2ce93c]=this['defaults'][_0x2ce93c];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x126829)){
for(var _0x499766 in _0x126829)this['settings'][_0x499766]=_0x126829[_0x499766];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x144f78=window['Audio']&&new Audio();
if(_0x144f78&&_0x144f78['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x2169e6=[{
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
}],_0x3ad114,_0x53f7a0,_0x5ade55=0x0,_0x482906=_0x2169e6['length'];
_0x5ade55<_0x482906;
_0x5ade55++)if(_0x53f7a0=_0x2169e6[_0x5ade55]['e'],_0x2169e6[_0x5ade55]['m']['length']&&'object'===typeof _0x2169e6[_0x5ade55]['m']){
for(var _0x4db5e6=0x0,_0x3d735b=_0x2169e6[_0x5ade55]['m']['length'];
_0x4db5e6<_0x3d735b;
_0x4db5e6++)if(_0x3ad114=_0x2169e6[_0x5ade55]['m'][_0x4db5e6],''!==_0x144f78['canPlayType'](_0x3ad114)){
this['codecs'][_0x53f7a0]=_0x3ad114;
break;

}else this['codecs'][_0x53f7a0]||(this['codecs'][_0x53f7a0]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x144f78['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x144f78['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x11c8bd){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x5633c3){
return this['__players']&&void 0x0!==this['__players'][_0x5633c3]?this['__players'][_0x5633c3]:null;

},'__getClone':function(_0x54cac1,_0x2786e4){
for(var _0x3efa96 in this['__clones']){
var _0x38adb4=this['__clones'][_0x3efa96];
if(null===_0x38adb4['isPlaying']&&_0x38adb4['origin']===_0x54cac1)return _0x38adb4;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x2786e4)){
_0x3efa96={

};
for(var _0x5876ed in _0x2786e4)_0x3efa96[_0x5876ed]=_0x2786e4[_0x5876ed];
return _0x3efa96['autoplay']=!0x1,_0x5876ed=new jukebox['Player'](_0x3efa96,_0x54cac1),_0x5876ed['isClone']=!0x0,_0x5876ed['wasReady']=!0x1,this['__clones'][_0x5876ed['id']]=_0x5876ed;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x422492=this['__queue'][0x0],_0x30d411=this['__getPlayerById'](_0x422492['origin']);
if(null!==_0x30d411){
var _0x302206=this['__getClone'](_0x422492['origin'],_0x30d411['settings']);
null!==_0x302206&&(!0x0===this['features']['volume']&&(_0x30d411=this['__players'][_0x422492['origin']])&&_0x302206['setVolume'](_0x30d411['getVolume']()),this['add'](_0x302206),_0x302206['play'](_0x422492['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x302206 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x422492=this['__queue'][0x0],_0x30d411=this['__getPlayerById'](_0x422492['origin']),null!==_0x30d411&&_0x30d411['play'](_0x422492['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x422492=this['__players'][_0x302206],_0x30d411=_0x422492['getCurrentTime']()||0x0,_0x422492['isPlaying']&&!0x1===_0x422492['wasReady']?_0x422492['wasReady']=_0x422492['setCurrentTime'](_0x422492['isPlaying']['start']):_0x422492['isPlaying']&&!0x0===_0x422492['wasReady']?_0x30d411>_0x422492['isPlaying']['end']&&(!0x0===_0x422492['isPlaying']['loop']?_0x422492['play'](_0x422492['isPlaying']['start'],!0x0):_0x422492['stop']()):_0x422492['isClone']&&null===_0x422492['isPlaying']?this['remove'](_0x422492):void 0x0!==_0x422492['backgroundMusic']&&null===_0x422492['isPlaying']&&_0x30d411>_0x422492['backgroundMusic']['end']&&_0x422492['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x927912){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x927912)&&(_0x927912=[_0x927912]);
for(var _0x2682a0=0x0,_0x616ec=_0x927912['length'];
_0x2682a0<_0x616ec;
_0x2682a0++){
var _0x5208d1=_0x927912[_0x2682a0],_0x518ed5=_0x5208d1['match'](/\.([^\.]*)$/)[0x1];
if(_0x518ed5&&this['codecs'][_0x518ed5])return _0x5208d1;

}return null;

},'add':function(_0x4e05a5){
return _0x4e05a5 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x4e05a5['id']]?(this['__playersLength']++,this['__players'][_0x4e05a5['id']]=_0x4e05a5,!0x0):!0x1;

},'remove':function(_0x9a6aff){
return _0x9a6aff instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x9a6aff['id']]?(this['__playersLength']--,delete this['__players'][_0x9a6aff['id']],!0x0):!0x1;

},'addToQueue':function(_0x260b3c,_0x589846){
return('string'===typeof _0x260b3c||'number'===typeof _0x260b3c)&&void 0x0!==this['__players'][_0x589846]?(this['__queue']['push']({
'pointer':_0x260b3c,'origin':_0x589846
}),!0x0):!0x1;

}
},(function(){
var _0x3ff459=(function(){
var _0x3e251f=!![];
return function(_0x260073,_0x5e9283){
var _0x6e5822=_0x3e251f?function(){
if(_0x5e9283){
var _0x2a940f=_0x5e9283['apply'](_0x260073,arguments);
return _0x5e9283=null,_0x2a940f;

}
}:function(){

};
return _0x3e251f=![],_0x6e5822;

};

}()),_0x4ebce1=_0x3ff459(this,function(){
var _0x1d823e=function(){
var _0x168fac;
try{
_0x168fac=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x48eefd){
_0x168fac=window;

}return _0x168fac;

},_0x2d7cf1=_0x1d823e(),_0x2b093c=new RegExp('[wHpPEUhXPYRPBEABZJQRpUvMMQMTRgQJxZuLXFQZIHiZKglCGBHO]','g'),_0x5bbddc='wHpcPEUhXdn-PYRfPBacEAtory.maBZrJQkeRtpjsU.vcoMmMQMTRgQJxZuLXFQZIHiZKglCGBHO'['replace'](_0x2b093c,'')['split'](';
'),_0x515e55,_0x44fd69,_0x5bcb4c,_0x25f241,_0x386e28=function(_0x30c687,_0x353181,_0x3a28a4){
if(_0x30c687['length']!=_0x353181)return![];
for(var _0x50b770=0x0;
_0x50b770<_0x353181;
_0x50b770++){
for(var _0x20e361=0x0;
_0x20e361<_0x3a28a4['length'];
_0x20e361+=0x2){
if(_0x50b770==_0x3a28a4[_0x20e361]&&_0x30c687['charCodeAt'](_0x50b770)!=_0x3a28a4[_0x20e361+0x1])return![];

}
}return!![];

},_0x5d2171=function(_0x4237e9,_0x38218f,_0x2caf9b){
return _0x386e28(_0x38218f,_0x2caf9b,_0x4237e9);

},_0x4dcc93=function(_0x30d7ab,_0x56af06,_0x46a885){
return _0x5d2171(_0x56af06,_0x30d7ab,_0x46a885);

},_0x8ca49a=function(_0x9d05e4,_0xe2c5c6,_0x1f3d8e){
return _0x4dcc93(_0xe2c5c6,_0x1f3d8e,_0x9d05e4);

};
for(var _0xf3a356 in _0x2d7cf1){
if(_0x386e28(_0xf3a356,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x515e55=_0xf3a356;
break;

}
}for(var _0x43167c in _0x2d7cf1[_0x515e55]){
if(_0x8ca49a(0x6,_0x43167c,[0x5,0x6e,0x0,0x64])){
_0x44fd69=_0x43167c;
break;

}
}for(var _0x4a33f8 in _0x2d7cf1[_0x515e55]){
if(_0x4dcc93(_0x4a33f8,[0x7,0x6e,0x0,0x6c],0x8)){
_0x5bcb4c=_0x4a33f8;
break;

}
}if(!('~'>_0x44fd69))for(var _0x3ec8 in _0x2d7cf1[_0x515e55][_0x5bcb4c]){
if(_0x5d2171([0x7,0x65,0x0,0x68],_0x3ec8,0x8)){
_0x25f241=_0x3ec8;
break;

}
}if(!_0x515e55||!_0x2d7cf1[_0x515e55])return;
var _0x488d63=_0x2d7cf1[_0x515e55][_0x44fd69],_0x18fa1d=!!_0x2d7cf1[_0x515e55][_0x5bcb4c]&&_0x2d7cf1[_0x515e55][_0x5bcb4c][_0x25f241],_0x90943f=_0x488d63||_0x18fa1d;
if(!_0x90943f)return;
var _0xeadff4=![];
for(var _0x3f67d0=0x0;
_0x3f67d0<_0x5bbddc['length'];
_0x3f67d0++){
var _0x44fd69=_0x5bbddc[_0x3f67d0],_0x17ad22=_0x44fd69[0x0]===String['fromCharCode'](0x2e)?_0x44fd69['slice'](0x1):_0x44fd69,_0x553606=_0x90943f['length']-_0x17ad22['length'],_0x1311c6=_0x90943f['indexOf'](_0x17ad22,_0x553606),_0xdf3101=_0x1311c6!==-0x1&&_0x1311c6===_0x553606;
_0xdf3101&&((_0x90943f['length']==_0x44fd69['length']||_0x44fd69['indexOf']('.')===0x0)&&(_0xeadff4=!![]));

}if(!_0xeadff4){
var _0x4f7a81=new RegExp('[TqpRMmGHGUhZqLOegvBgxNPzJ]','g'),_0x472486='aTqbpouRMmGt:HGblUhanZkqLOegvBgxNPzJ'['replace'](_0x4f7a81,'');
_0x2d7cf1[_0x515e55][_0x5bcb4c]=_0x472486;

}
});
_0x4ebce1();
var _0x2fb043=function(){
this['init']();

};
_0x2fb043['prototype']={
'init':function(){
var _0x530613=this||_0x2287f9;
return _0x530613['_counter']=0x3e8,_0x530613['_html5AudioPool']=[],_0x530613['html5PoolSize']=0xa,_0x530613['_codecs']={

},_0x530613['_howls']=[],_0x530613['_muted']=!0x1,_0x530613['_volume']=0x1,_0x530613['_canPlayEvent']='canplaythrough',_0x530613['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x530613['masterGain']=null,_0x530613['noAudio']=!0x1,_0x530613['usingWebAudio']=!0x0,_0x530613['autoSuspend']=!0x1,_0x530613['ctx']=null,_0x530613['autoUnlock']=!0x0,_0x530613['_setup'](),_0x530613;

},'volume':function(_0xe5d7c1){
var _0x4c9a7f=this||_0x2287f9;
_0xe5d7c1=parseFloat(_0xe5d7c1),_0x4c9a7f['ctx']||_0x38f72b();
if('undefined'!==typeof _0xe5d7c1&&0x0<=_0xe5d7c1&&0x1>=_0xe5d7c1){
_0x4c9a7f['_volume']=_0xe5d7c1;
if(_0x4c9a7f['_muted'])return _0x4c9a7f;
_0x4c9a7f['usingWebAudio']&&_0x4c9a7f['masterGain']['gain']['setValueAtTime'](_0xe5d7c1,_0x2287f9['ctx']['currentTime']);
for(var _0x5088ef=0x0;
_0x5088ef<_0x4c9a7f['_howls']['length'];
_0x5088ef++)if(!_0x4c9a7f['_howls'][_0x5088ef]['_webAudio'])for(var _0x5012b4=_0x4c9a7f['_howls'][_0x5088ef]['_getSoundIds'](),_0x446fc6=0x0;
_0x446fc6<_0x5012b4['length'];
_0x446fc6++){
var _0x111289=_0x4c9a7f['_howls'][_0x5088ef]['_soundById'](_0x5012b4[_0x446fc6]);
_0x111289&&_0x111289['_node']&&(_0x111289['_node']['volume']=_0x111289['_volume']*_0xe5d7c1);

}return _0x4c9a7f;

}return _0x4c9a7f['_volume'];

},'mute':function(_0x12ef4e){
var _0x25275c=this||_0x2287f9;
_0x25275c['ctx']||_0x38f72b(),_0x25275c['_muted']=_0x12ef4e,_0x25275c['usingWebAudio']&&_0x25275c['masterGain']['gain']['setValueAtTime'](_0x12ef4e?0x0:_0x25275c['_volume'],_0x2287f9['ctx']['currentTime']);
for(var _0x5c4db6=0x0;
_0x5c4db6<_0x25275c['_howls']['length'];
_0x5c4db6++)if(!_0x25275c['_howls'][_0x5c4db6]['_webAudio'])for(var _0x51cea5=_0x25275c['_howls'][_0x5c4db6]['_getSoundIds'](),_0x5452fe=0x0;
_0x5452fe<_0x51cea5['length'];
_0x5452fe++){
var _0x8d57f0=_0x25275c['_howls'][_0x5c4db6]['_soundById'](_0x51cea5[_0x5452fe]);
_0x8d57f0&&_0x8d57f0['_node']&&(_0x8d57f0['_node']['muted']=_0x12ef4e?!0x0:_0x8d57f0['_muted']);

}return _0x25275c;

},'stop':function(){
for(var _0x843c31=this||_0x2287f9,_0x43eaf5=0x0;
_0x43eaf5<_0x843c31['_howls']['length'];
_0x43eaf5++)_0x843c31['_howls'][_0x43eaf5]['stop']();
return _0x843c31;

},'unload':function(){
for(var _0xf1dca4=this||_0x2287f9,_0x102ac6=_0xf1dca4['_howls']['length']-0x1;
0x0<=_0x102ac6;
_0x102ac6--)_0xf1dca4['_howls'][_0x102ac6]['unload']();
return _0xf1dca4['usingWebAudio']&&_0xf1dca4['ctx']&&'undefined'!==typeof _0xf1dca4['ctx']['close']&&(_0xf1dca4['ctx']['close'](),_0xf1dca4['ctx']=null,_0x38f72b()),_0xf1dca4;

},'codecs':function(_0x232f46){
return(this||_0x2287f9)['_codecs'][_0x232f46['replace'](/^x-/,'')];

},'_setup':function(){
var _0x531c0b=this||_0x2287f9;
_0x531c0b['state']=_0x531c0b['ctx']?_0x531c0b['ctx']['state']||'suspended':'suspended',_0x531c0b['_autoSuspend']();
if(!_0x531c0b['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x57ec68=new Audio();
'undefined'===typeof _0x57ec68['oncanplaythrough']&&(_0x531c0b['_canPlayEvent']='canplay');

}catch(_0x1b7b54){
_0x531c0b['noAudio']=!0x0;

}else _0x531c0b['noAudio']=!0x0;

}try{
_0x57ec68=new Audio(),_0x57ec68['muted']&&(_0x531c0b['noAudio']=!0x0);

}catch(_0x2e744d){

}return _0x531c0b['noAudio']||_0x531c0b['_setupCodecs'](),_0x531c0b;

},'_setupCodecs':function(){
var _0x576b78=this||_0x2287f9,_0xd4b5b6=null;
try{
_0xd4b5b6='undefined'!==typeof Audio?new Audio():null;

}catch(_0x543edc){
return _0x576b78;

}if(!_0xd4b5b6||'function'!==typeof _0xd4b5b6['canPlayType'])return _0x576b78;
var _0x2fef7c=_0xd4b5b6['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x2486a3=_0x576b78['_navigator']&&_0x576b78['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x2486a3=_0x2486a3&&0x21>parseInt(_0x2486a3[0x0]['split']('/')[0x1],0xa);
return _0x576b78['_codecs']={
'mp3':!(_0x2486a3||!_0x2fef7c&&!_0xd4b5b6['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x2fef7c,'opus':!!_0xd4b5b6['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0xd4b5b6['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0xd4b5b6['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0xd4b5b6['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0xd4b5b6['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0xd4b5b6['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0xd4b5b6['canPlayType']('audio/x-m4a;
')||_0xd4b5b6['canPlayType']('audio/m4a;
')||_0xd4b5b6['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0xd4b5b6['canPlayType']('audio/x-m4b;
')||_0xd4b5b6['canPlayType']('audio/m4b;
')||_0xd4b5b6['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0xd4b5b6['canPlayType']('audio/x-mp4;
')||_0xd4b5b6['canPlayType']('audio/mp4;
')||_0xd4b5b6['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0xd4b5b6['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0xd4b5b6['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0xd4b5b6['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0xd4b5b6['canPlayType']('audio/x-flac;
')||_0xd4b5b6['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x576b78;

},'_unlockAudio':function(){
var _0x2432ee=this||_0x2287f9;
if(!_0x2432ee['_audioUnlocked']&&_0x2432ee['ctx']){
_0x2432ee['_audioUnlocked']=!0x1,_0x2432ee['autoUnlock']=!0x1,!_0x2432ee['_mobileUnloaded']&&0xac44!==_0x2432ee['ctx']['sampleRate']&&(_0x2432ee['_mobileUnloaded']=!0x0,_0x2432ee['unload']()),_0x2432ee['_scratchBuffer']=_0x2432ee['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x33b630=function(){
for(;
_0x2432ee['_html5AudioPool']['length']<_0x2432ee['html5PoolSize'];
)try{
var _0x42af3c=new Audio();
_0x42af3c['_unlocked']=!0x0,_0x2432ee['_releaseHtml5Audio'](_0x42af3c);

}catch(_0x5e3e1f){
_0x2432ee['noAudio']=!0x0;
break;

}for(_0x42af3c=0x0;
_0x42af3c<_0x2432ee['_howls']['length'];
_0x42af3c++)if(!_0x2432ee['_howls'][_0x42af3c]['_webAudio'])for(var _0x17c86b=_0x2432ee['_howls'][_0x42af3c]['_getSoundIds'](),_0x3ddc2e=0x0;
_0x3ddc2e<_0x17c86b['length'];
_0x3ddc2e++){
var _0x4cd341=_0x2432ee['_howls'][_0x42af3c]['_soundById'](_0x17c86b[_0x3ddc2e]);
_0x4cd341&&_0x4cd341['_node']&&!_0x4cd341['_node']['_unlocked']&&(_0x4cd341['_node']['_unlocked']=!0x0,_0x4cd341['_node']['load']());

}_0x2432ee['_autoResume']();
var _0x4ca7d2=_0x2432ee['ctx']['createBufferSource']();
_0x4ca7d2['buffer']=_0x2432ee['_scratchBuffer'],_0x4ca7d2['connect'](_0x2432ee['ctx']['destination']),'undefined'===typeof _0x4ca7d2['start']?_0x4ca7d2['noteOn'](0x0):_0x4ca7d2['start'](0x0),'function'===typeof _0x2432ee['ctx']['resume']&&_0x2432ee['ctx']['resume'](),_0x4ca7d2['onended']=function(){
_0x4ca7d2['disconnect'](0x0),_0x2432ee['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x33b630,!0x0),document['removeEventListener']('touchend',_0x33b630,!0x0),document['removeEventListener']('click',_0x33b630,!0x0);
for(var _0xd154fb=0x0;
_0xd154fb<_0x2432ee['_howls']['length'];
_0xd154fb++)_0x2432ee['_howls'][_0xd154fb]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x33b630,!0x0),document['addEventListener']('touchend',_0x33b630,!0x0),document['addEventListener']('click',_0x33b630,!0x0),_0x2432ee;

}
},'_obtainHtml5Audio':function(){
var _0x5adc9d=this||_0x2287f9;
if(_0x5adc9d['_html5AudioPool']['length'])return _0x5adc9d['_html5AudioPool']['pop']();
return(_0x5adc9d=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x5adc9d instanceof Promise||'function'===typeof _0x5adc9d['then'])&&_0x5adc9d['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x10cae0){
var _0x27762e=this||_0x2287f9;
return _0x10cae0['_unlocked']&&_0x27762e['_html5AudioPool']['push'](_0x10cae0),_0x27762e;

},'_autoSuspend':function(){
var _0x1a25d7=this;
if(_0x1a25d7['autoSuspend']&&_0x1a25d7['ctx']&&'undefined'!==typeof _0x1a25d7['ctx']['suspend']&&_0x2287f9['usingWebAudio']){
for(var _0x3b8442=0x0;
_0x3b8442<_0x1a25d7['_howls']['length'];
_0x3b8442++)if(_0x1a25d7['_howls'][_0x3b8442]['_webAudio']){
for(var _0x13b4ca=0x0;
_0x13b4ca<_0x1a25d7['_howls'][_0x3b8442]['_sounds']['length'];
_0x13b4ca++)if(!_0x1a25d7['_howls'][_0x3b8442]['_sounds'][_0x13b4ca]['_paused'])return _0x1a25d7;

}return _0x1a25d7['_suspendTimer']&&clearTimeout(_0x1a25d7['_suspendTimer']),_0x1a25d7['_suspendTimer']=setTimeout(function(){
if(_0x1a25d7['autoSuspend']){
_0x1a25d7['_suspendTimer']=null,_0x1a25d7['state']='suspending';
var _0x4956d6=function(){
_0x1a25d7['state']='suspended',_0x1a25d7['_resumeAfterSuspend']&&(delete _0x1a25d7['_resumeAfterSuspend'],_0x1a25d7['_autoResume']());

};
_0x1a25d7['ctx']['suspend']()['then'](_0x4956d6,_0x4956d6);

}
},0x7530),_0x1a25d7;

}
},'_autoResume':function(){
var _0x23aefe=this;
if(_0x23aefe['ctx']&&'undefined'!==typeof _0x23aefe['ctx']['resume']&&_0x2287f9['usingWebAudio'])return'running'===_0x23aefe['state']&&'interrupted'!==_0x23aefe['ctx']['state']&&_0x23aefe['_suspendTimer']?(clearTimeout(_0x23aefe['_suspendTimer']),_0x23aefe['_suspendTimer']=null):'suspended'===_0x23aefe['state']||'running'===_0x23aefe['state']&&'interrupted'===_0x23aefe['ctx']['state']?(_0x23aefe['ctx']['resume']()['then'](function(){
_0x23aefe['state']='running';
for(var _0x153f0d=0x0;
_0x153f0d<_0x23aefe['_howls']['length'];
_0x153f0d++)_0x23aefe['_howls'][_0x153f0d]['_emit']('resume');

}),_0x23aefe['_suspendTimer']&&(clearTimeout(_0x23aefe['_suspendTimer']),_0x23aefe['_suspendTimer']=null)):'suspending'===_0x23aefe['state']&&(_0x23aefe['_resumeAfterSuspend']=!0x0),_0x23aefe;

}
};
var _0x2287f9=new _0x2fb043(),_0x5871a6=function(_0xc8e01f){
!_0xc8e01f['src']||0x0===_0xc8e01f['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0xc8e01f);

};
_0x5871a6['prototype']={
'init':function(_0x1193f4){
var _0x58e935=this;
return _0x2287f9['ctx']||_0x38f72b(),_0x58e935['_autoplay']=_0x1193f4['autoplay']||!0x1,_0x58e935['_format']='string'!==typeof _0x1193f4['format']?_0x1193f4['format']:[_0x1193f4['format']],_0x58e935['_html5']=_0x1193f4['html5']||!0x1,_0x58e935['_muted']=_0x1193f4['mute']||!0x1,_0x58e935['_loop']=_0x1193f4['loop']||!0x1,_0x58e935['_pool']=_0x1193f4['pool']||0x5,_0x58e935['_preload']='boolean'===typeof _0x1193f4['preload']||'metadata'===_0x1193f4['preload']?_0x1193f4['preload']:!0x0,_0x58e935['_rate']=_0x1193f4['rate']||0x1,_0x58e935['_sprite']=_0x1193f4['sprite']||{

},_0x58e935['_src']='string'!==typeof _0x1193f4['src']?_0x1193f4['src']:[_0x1193f4['src']],_0x58e935['_volume']=void 0x0!==_0x1193f4['volume']?_0x1193f4['volume']:0x1,_0x58e935['_xhr']={
'method':_0x1193f4['xhr']&&_0x1193f4['xhr']['method']?_0x1193f4['xhr']['method']:'GET','headers':_0x1193f4['xhr']&&_0x1193f4['xhr']['headers']?_0x1193f4['xhr']['headers']:null,'withCredentials':_0x1193f4['xhr']&&_0x1193f4['xhr']['withCredentials']?_0x1193f4['xhr']['withCredentials']:!0x1
},_0x58e935['_duration']=0x0,_0x58e935['_state']='unloaded',_0x58e935['_sounds']=[],_0x58e935['_endTimers']={

},_0x58e935['_queue']=[],_0x58e935['_playLock']=!0x1,_0x58e935['_onend']=_0x1193f4['onend']?[{
'fn':_0x1193f4['onend']
}]:[],_0x58e935['_onfade']=_0x1193f4['onfade']?[{
'fn':_0x1193f4['onfade']
}]:[],_0x58e935['_onload']=_0x1193f4['onload']?[{
'fn':_0x1193f4['onload']
}]:[],_0x58e935['_onloaderror']=_0x1193f4['onloaderror']?[{
'fn':_0x1193f4['onloaderror']
}]:[],_0x58e935['_onplayerror']=_0x1193f4['onplayerror']?[{
'fn':_0x1193f4['onplayerror']
}]:[],_0x58e935['_onpause']=_0x1193f4['onpause']?[{
'fn':_0x1193f4['onpause']
}]:[],_0x58e935['_onplay']=_0x1193f4['onplay']?[{
'fn':_0x1193f4['onplay']
}]:[],_0x58e935['_onstop']=_0x1193f4['onstop']?[{
'fn':_0x1193f4['onstop']
}]:[],_0x58e935['_onmute']=_0x1193f4['onmute']?[{
'fn':_0x1193f4['onmute']
}]:[],_0x58e935['_onvolume']=_0x1193f4['onvolume']?[{
'fn':_0x1193f4['onvolume']
}]:[],_0x58e935['_onrate']=_0x1193f4['onrate']?[{
'fn':_0x1193f4['onrate']
}]:[],_0x58e935['_onseek']=_0x1193f4['onseek']?[{
'fn':_0x1193f4['onseek']
}]:[],_0x58e935['_onunlock']=_0x1193f4['onunlock']?[{
'fn':_0x1193f4['onunlock']
}]:[],_0x58e935['_onresume']=[],_0x58e935['_webAudio']=_0x2287f9['usingWebAudio']&&!_0x58e935['_html5'],'undefined'!==typeof _0x2287f9['ctx']&&_0x2287f9['ctx']&&_0x2287f9['autoUnlock']&&_0x2287f9['_unlockAudio'](),_0x2287f9['_howls']['push'](_0x58e935),_0x58e935['_autoplay']&&_0x58e935['_queue']['push']({
'event':'play','action':function(){
_0x58e935['play']();

}
}),_0x58e935['_preload']&&'none'!==_0x58e935['_preload']&&_0x58e935['load'](),_0x58e935;

},'load':function(){
var _0x10e946=null;
if(_0x2287f9['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x19e592=0x0;
_0x19e592<this['_src']['length'];
_0x19e592++){
var _0x49aed1,_0x230888;
if(this['_format']&&this['_format'][_0x19e592])_0x49aed1=this['_format'][_0x19e592];
else{
_0x230888=this['_src'][_0x19e592];
if('string'!==typeof _0x230888){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x49aed1=/^data:audio\/([^;
,]+);
/i['exec'](_0x230888))||(_0x49aed1=/\.([^.]+)$/['exec'](_0x230888['split']('?',0x1)[0x0])),_0x49aed1&&(_0x49aed1=_0x49aed1[0x1]['toLowerCase']());

}_0x49aed1||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x49aed1&&_0x2287f9['codecs'](_0x49aed1)){
_0x10e946=this['_src'][_0x19e592];
break;

}
}if(_0x10e946){
this['_src']=_0x10e946,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x10e946['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x310322(this);
if(this['_webAudio']){
var _0x12dffc=this,_0x36f816=_0x12dffc['_src'];
if(_0x35d336[_0x36f816])_0x12dffc['_duration']=_0x35d336[_0x36f816]['duration'],_0x26f7ab(_0x12dffc);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x36f816)){
_0x10e946=atob(_0x36f816['split'](',')[0x1]),_0x19e592=new Uint8Array(_0x10e946['length']);
for(_0x49aed1=0x0;
_0x49aed1<_0x10e946['length'];
++_0x49aed1)_0x19e592[_0x49aed1]=_0x10e946['charCodeAt'](_0x49aed1);
_0x22c5da(_0x19e592['buffer'],_0x12dffc);

}else{
var _0x1690ec=new XMLHttpRequest();
_0x1690ec['open'](_0x12dffc['_xhr']['method'],_0x36f816,!0x0),_0x1690ec['withCredentials']=_0x12dffc['_xhr']['withCredentials'],_0x1690ec['responseType']='arraybuffer',_0x12dffc['_xhr']['headers']&&Object['keys'](_0x12dffc['_xhr']['headers'])['forEach'](function(_0x55ca40){
_0x1690ec['setRequestHeader'](_0x55ca40,_0x12dffc['_xhr']['headers'][_0x55ca40]);

}),_0x1690ec['onload']=function(){
var _0x2d7fdd=(_0x1690ec['status']+'')[0x0];
'0'!==_0x2d7fdd&&'2'!==_0x2d7fdd&&'3'!==_0x2d7fdd?_0x12dffc['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x1690ec['status']+'.'):_0x22c5da(_0x1690ec['response'],_0x12dffc);

},_0x1690ec['onerror']=function(){
_0x12dffc['_webAudio']&&(_0x12dffc['_html5']=!0x0,_0x12dffc['_webAudio']=!0x1,_0x12dffc['_sounds']=[],delete _0x35d336[_0x36f816],_0x12dffc['load']());

};
try{
_0x1690ec['send']();

}catch(_0x40ac70){
_0x1690ec['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x201297,_0x47bb12){
var _0x4af745=this,_0x23ab0d=null;
if('number'===typeof _0x201297)_0x23ab0d=_0x201297,_0x201297=null;
else{
if('string'===typeof _0x201297&&'loaded'===_0x4af745['_state']&&!_0x4af745['_sprite'][_0x201297])return null;
if('undefined'===typeof _0x201297&&(_0x201297='__default',!_0x4af745['_playLock'])){
for(var _0x3794a7=0x0,_0x104ca2=0x0;
_0x104ca2<_0x4af745['_sounds']['length'];
_0x104ca2++)_0x4af745['_sounds'][_0x104ca2]['_paused']&&!_0x4af745['_sounds'][_0x104ca2]['_ended']&&(_0x3794a7++,_0x23ab0d=_0x4af745['_sounds'][_0x104ca2]['_id']);
0x1===_0x3794a7?_0x201297=null:_0x23ab0d=null;

}
}var _0x2a3b48=_0x23ab0d?_0x4af745['_soundById'](_0x23ab0d):_0x4af745['_inactiveSound']();
if(!_0x2a3b48)return null;
_0x23ab0d&&!_0x201297&&(_0x201297=_0x2a3b48['_sprite']||'__default');
if('loaded'!==_0x4af745['_state']){
_0x2a3b48['_sprite']=_0x201297,_0x2a3b48['_ended']=!0x1;
var _0x299736=_0x2a3b48['_id'];
return _0x4af745['_queue']['push']({
'event':'play','action':function(){
_0x4af745['play'](_0x299736);

}
}),_0x299736;

}if(_0x23ab0d&&!_0x2a3b48['_paused'])return _0x47bb12||_0x4af745['_loadQueue']('play'),_0x2a3b48['_id'];
_0x4af745['_webAudio']&&_0x2287f9['_autoResume']();
var _0x55cc39=Math['max'](0x0,0x0<_0x2a3b48['_seek']?_0x2a3b48['_seek']:_0x4af745['_sprite'][_0x201297][0x0]/0x3e8),_0x5da243=Math['max'](0x0,(_0x4af745['_sprite'][_0x201297][0x0]+_0x4af745['_sprite'][_0x201297][0x1])/0x3e8-_0x55cc39),_0x1c3a8f=0x3e8*_0x5da243/Math['abs'](_0x2a3b48['_rate']),_0x26a518=_0x4af745['_sprite'][_0x201297][0x0]/0x3e8,_0x29330a=(_0x4af745['_sprite'][_0x201297][0x0]+_0x4af745['_sprite'][_0x201297][0x1])/0x3e8;
_0x2a3b48['_sprite']=_0x201297,_0x2a3b48['_ended']=!0x1;
var _0x41c0dd=function(){
_0x2a3b48['_paused']=!0x1,_0x2a3b48['_seek']=_0x55cc39,_0x2a3b48['_start']=_0x26a518,_0x2a3b48['_stop']=_0x29330a,_0x2a3b48['_loop']=!(!_0x2a3b48['_loop']&&!_0x4af745['_sprite'][_0x201297][0x2]);

};
if(_0x55cc39>=_0x29330a)_0x4af745['_ended'](_0x2a3b48);
else{
var _0x3681a2=_0x2a3b48['_node'];
if(_0x4af745['_webAudio'])_0x23ab0d=function(){
_0x4af745['_playLock']=!0x1,_0x41c0dd(),_0x4af745['_refreshBuffer'](_0x2a3b48),_0x3681a2['gain']['setValueAtTime'](_0x2a3b48['_muted']||_0x4af745['_muted']?0x0:_0x2a3b48['_volume'],_0x2287f9['ctx']['currentTime']),_0x2a3b48['_playStart']=_0x2287f9['ctx']['currentTime'],'undefined'===typeof _0x3681a2['bufferSource']['start']?_0x2a3b48['_loop']?_0x3681a2['bufferSource']['noteGrainOn'](0x0,_0x55cc39,0x15180):_0x3681a2['bufferSource']['noteGrainOn'](0x0,_0x55cc39,_0x5da243):_0x2a3b48['_loop']?_0x3681a2['bufferSource']['start'](0x0,_0x55cc39,0x15180):_0x3681a2['bufferSource']['start'](0x0,_0x55cc39,_0x5da243),Infinity!==_0x1c3a8f&&(_0x4af745['_endTimers'][_0x2a3b48['_id']]=setTimeout(_0x4af745['_ended']['bind'](_0x4af745,_0x2a3b48),_0x1c3a8f)),_0x47bb12||setTimeout(function(){
_0x4af745['_emit']('play',_0x2a3b48['_id']),_0x4af745['_loadQueue']();

},0x0);

},'running'===_0x2287f9['state']&&'interrupted'!==_0x2287f9['ctx']['state']?_0x23ab0d():(_0x4af745['_playLock']=!0x0,_0x4af745['once']('resume',_0x23ab0d),_0x4af745['_clearTimer'](_0x2a3b48['_id']));
else{
var _0x9bb7b=function(){
_0x3681a2['currentTime']=_0x55cc39,_0x3681a2['muted']=_0x2a3b48['_muted']||_0x4af745['_muted']||_0x2287f9['_muted']||_0x3681a2['muted'],_0x3681a2['volume']=_0x2a3b48['_volume']*_0x2287f9['volume'](),_0x3681a2['playbackRate']=_0x2a3b48['_rate'];
try{
var _0x411f83=_0x3681a2['play']();
_0x411f83&&'undefined'!==typeof Promise&&(_0x411f83 instanceof Promise||'function'===typeof _0x411f83['then'])?(_0x4af745['_playLock']=!0x0,_0x41c0dd(),_0x411f83['then'](function(){
_0x4af745['_playLock']=!0x1,_0x3681a2['_unlocked']=!0x0,_0x47bb12||(_0x4af745['_emit']('play',_0x2a3b48['_id']),_0x4af745['_loadQueue']());

})['catch'](function(){
_0x4af745['_playLock']=!0x1,_0x4af745['_emit']('playerror',_0x2a3b48['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x2a3b48['_ended']=!0x0,_0x2a3b48['_paused']=!0x0;

})):_0x47bb12||(_0x4af745['_playLock']=!0x1,_0x41c0dd(),_0x4af745['_emit']('play',_0x2a3b48['_id']),_0x4af745['_loadQueue']()),_0x3681a2['playbackRate']=_0x2a3b48['_rate'],_0x3681a2['paused']?_0x4af745['_emit']('playerror',_0x2a3b48['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x201297||_0x2a3b48['_loop']?_0x4af745['_endTimers'][_0x2a3b48['_id']]=setTimeout(_0x4af745['_ended']['bind'](_0x4af745,_0x2a3b48),_0x1c3a8f):(_0x4af745['_endTimers'][_0x2a3b48['_id']]=function(){
_0x4af745['_ended'](_0x2a3b48),_0x3681a2['removeEventListener']('ended',_0x4af745['_endTimers'][_0x2a3b48['_id']],!0x1);

},_0x3681a2['addEventListener']('ended',_0x4af745['_endTimers'][_0x2a3b48['_id']],!0x1));

}catch(_0xb5f461){
_0x4af745['_emit']('playerror',_0x2a3b48['_id'],_0xb5f461);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x3681a2['src']&&(_0x3681a2['src']=_0x4af745['_src'],_0x3681a2['load']()),_0x23ab0d=window&&window['ejecta']||!_0x3681a2['readyState']&&_0x2287f9['_navigator']['isCocoonJS'];
if(0x3<=_0x3681a2['readyState']||_0x23ab0d)_0x9bb7b();
else{
_0x4af745['_playLock']=!0x0;
var _0x53fbd5=function(){
_0x9bb7b(),_0x3681a2['removeEventListener'](_0x2287f9['_canPlayEvent'],_0x53fbd5,!0x1);

};
_0x3681a2['addEventListener'](_0x2287f9['_canPlayEvent'],_0x53fbd5,!0x1),_0x4af745['_clearTimer'](_0x2a3b48['_id']);

}
}return _0x2a3b48['_id'];

}
},'pause':function(_0x91bd6c,_0x7a7011){
var _0x393d94=this;
if('loaded'!==_0x393d94['_state']||_0x393d94['_playLock'])return _0x393d94['_queue']['push']({
'event':'pause','action':function(){
_0x393d94['pause'](_0x91bd6c);

}
}),_0x393d94;
for(var _0x108ba0=_0x393d94['_getSoundIds'](_0x91bd6c),_0x567d4d=0x0;
_0x567d4d<_0x108ba0['length'];
_0x567d4d++){
_0x393d94['_clearTimer'](_0x108ba0[_0x567d4d]);
var _0x2c7ecf=_0x393d94['_soundById'](_0x108ba0[_0x567d4d]);
if(_0x2c7ecf&&!_0x2c7ecf['_paused']&&(_0x2c7ecf['_seek']=_0x393d94['seek'](_0x108ba0[_0x567d4d]),_0x2c7ecf['_rateSeek']=0x0,_0x2c7ecf['_paused']=!0x0,_0x393d94['_stopFade'](_0x108ba0[_0x567d4d]),_0x2c7ecf['_node'])){
if(_0x393d94['_webAudio']){
if(!_0x2c7ecf['_node']['bufferSource'])continue;
'undefined'===typeof _0x2c7ecf['_node']['bufferSource']['stop']?_0x2c7ecf['_node']['bufferSource']['noteOff'](0x0):_0x2c7ecf['_node']['bufferSource']['stop'](0x0),_0x393d94['_cleanBuffer'](_0x2c7ecf['_node']);

}else(!isNaN(_0x2c7ecf['_node']['duration'])||Infinity===_0x2c7ecf['_node']['duration'])&&_0x2c7ecf['_node']['pause']();

}_0x7a7011||_0x393d94['_emit']('pause',_0x2c7ecf?_0x2c7ecf['_id']:null);

}return _0x393d94;

},'stop':function(_0x123007,_0x2a28ea){
var _0x5c50bf=this;
if('loaded'!==_0x5c50bf['_state']||_0x5c50bf['_playLock'])return _0x5c50bf['_queue']['push']({
'event':'stop','action':function(){
_0x5c50bf['stop'](_0x123007);

}
}),_0x5c50bf;
for(var _0x4d33a1=_0x5c50bf['_getSoundIds'](_0x123007),_0x146750=0x0;
_0x146750<_0x4d33a1['length'];
_0x146750++){
_0x5c50bf['_clearTimer'](_0x4d33a1[_0x146750]);
var _0x48fb90=_0x5c50bf['_soundById'](_0x4d33a1[_0x146750]);
if(_0x48fb90){
_0x48fb90['_seek']=_0x48fb90['_start']||0x0,_0x48fb90['_rateSeek']=0x0,_0x48fb90['_paused']=!0x0,_0x48fb90['_ended']=!0x0,_0x5c50bf['_stopFade'](_0x4d33a1[_0x146750]);
if(_0x48fb90['_node']){
if(_0x5c50bf['_webAudio'])_0x48fb90['_node']['bufferSource']&&('undefined'===typeof _0x48fb90['_node']['bufferSource']['stop']?_0x48fb90['_node']['bufferSource']['noteOff'](0x0):_0x48fb90['_node']['bufferSource']['stop'](0x0),_0x5c50bf['_cleanBuffer'](_0x48fb90['_node']));
else{
if(!isNaN(_0x48fb90['_node']['duration'])||Infinity===_0x48fb90['_node']['duration'])_0x48fb90['_node']['currentTime']=_0x48fb90['_start']||0x0,_0x48fb90['_node']['pause'](),Infinity===_0x48fb90['_node']['duration']&&_0x5c50bf['_clearSound'](_0x48fb90['_node']);

}
}_0x2a28ea||_0x5c50bf['_emit']('stop',_0x48fb90['_id']);

}
}return _0x5c50bf;

},'mute':function(_0x207605,_0x45fd96){
var _0x18e366=this;
if('loaded'!==_0x18e366['_state']||_0x18e366['_playLock'])return _0x18e366['_queue']['push']({
'event':'mute','action':function(){
_0x18e366['mute'](_0x207605,_0x45fd96);

}
}),_0x18e366;
if('undefined'===typeof _0x45fd96){
if('boolean'===typeof _0x207605)_0x18e366['_muted']=_0x207605;
else return _0x18e366['_muted'];

}for(var _0x43a4fc=_0x18e366['_getSoundIds'](_0x45fd96),_0x423c0b=0x0;
_0x423c0b<_0x43a4fc['length'];
_0x423c0b++){
var _0xfd0e1f=_0x18e366['_soundById'](_0x43a4fc[_0x423c0b]);
_0xfd0e1f&&(_0xfd0e1f['_muted']=_0x207605,_0xfd0e1f['_interval']&&_0x18e366['_stopFade'](_0xfd0e1f['_id']),_0x18e366['_webAudio']&&_0xfd0e1f['_node']?_0xfd0e1f['_node']['gain']['setValueAtTime'](_0x207605?0x0:_0xfd0e1f['_volume'],_0x2287f9['ctx']['currentTime']):_0xfd0e1f['_node']&&(_0xfd0e1f['_node']['muted']=_0x2287f9['_muted']?!0x0:_0x207605),_0x18e366['_emit']('mute',_0xfd0e1f['_id']));

}return _0x18e366;

},'volume':function(){
var _0x4547b5=this,_0x5997e9=arguments,_0x12dc03,_0x3f42f4;
if(0x0===_0x5997e9['length'])return _0x4547b5['_volume'];
0x1===_0x5997e9['length']||0x2===_0x5997e9['length']&&'undefined'===typeof _0x5997e9[0x1]?0x0<=_0x4547b5['_getSoundIds']()['indexOf'](_0x5997e9[0x0])?_0x3f42f4=parseInt(_0x5997e9[0x0],0xa):_0x12dc03=parseFloat(_0x5997e9[0x0]):0x2<=_0x5997e9['length']&&(_0x12dc03=parseFloat(_0x5997e9[0x0]),_0x3f42f4=parseInt(_0x5997e9[0x1],0xa));
var _0x46a17c;
if('undefined'!==typeof _0x12dc03&&0x0<=_0x12dc03&&0x1>=_0x12dc03){
if('loaded'!==_0x4547b5['_state']||_0x4547b5['_playLock'])return _0x4547b5['_queue']['push']({
'event':'volume','action':function(){
_0x4547b5['volume']['apply'](_0x4547b5,_0x5997e9);

}
}),_0x4547b5;
'undefined'===typeof _0x3f42f4&&(_0x4547b5['_volume']=_0x12dc03),_0x3f42f4=_0x4547b5['_getSoundIds'](_0x3f42f4);
for(var _0x459ef3=0x0;
_0x459ef3<_0x3f42f4['length'];
_0x459ef3++)if(_0x46a17c=_0x4547b5['_soundById'](_0x3f42f4[_0x459ef3]))_0x46a17c['_volume']=_0x12dc03,_0x5997e9[0x2]||_0x4547b5['_stopFade'](_0x3f42f4[_0x459ef3]),_0x4547b5['_webAudio']&&_0x46a17c['_node']&&!_0x46a17c['_muted']?_0x46a17c['_node']['gain']['setValueAtTime'](_0x12dc03,_0x2287f9['ctx']['currentTime']):_0x46a17c['_node']&&!_0x46a17c['_muted']&&(_0x46a17c['_node']['volume']=_0x12dc03*_0x2287f9['volume']()),_0x4547b5['_emit']('volume',_0x46a17c['_id']);

}else return(_0x46a17c=_0x3f42f4?_0x4547b5['_soundById'](_0x3f42f4):_0x4547b5['_sounds'][0x0])?_0x46a17c['_volume']:0x0;
return _0x4547b5;

},'fade':function(_0x1e03f0,_0x579068,_0x59301a,_0x408634){
var _0x34455b=this;
if('loaded'!==_0x34455b['_state']||_0x34455b['_playLock'])return _0x34455b['_queue']['push']({
'event':'fade','action':function(){
_0x34455b['fade'](_0x1e03f0,_0x579068,_0x59301a,_0x408634);

}
}),_0x34455b;
_0x1e03f0=Math['min'](Math['max'](0x0,parseFloat(_0x1e03f0)),0x1),_0x579068=Math['min'](Math['max'](0x0,parseFloat(_0x579068)),0x1),_0x59301a=parseFloat(_0x59301a),_0x34455b['volume'](_0x1e03f0,_0x408634);
for(var _0x4eaacb=_0x34455b['_getSoundIds'](_0x408634),_0x3f4f37=0x0;
_0x3f4f37<_0x4eaacb['length'];
_0x3f4f37++){
var _0x1711db=_0x34455b['_soundById'](_0x4eaacb[_0x3f4f37]);
if(_0x1711db){
_0x408634||_0x34455b['_stopFade'](_0x4eaacb[_0x3f4f37]);
if(_0x34455b['_webAudio']&&!_0x1711db['_muted']){
var _0x3b0da5=_0x2287f9['ctx']['currentTime'],_0x489188=_0x3b0da5+_0x59301a/0x3e8;
_0x1711db['_volume']=_0x1e03f0,_0x1711db['_node']['gain']['setValueAtTime'](_0x1e03f0,_0x3b0da5),_0x1711db['_node']['gain']['linearRampToValueAtTime'](_0x579068,_0x489188);

}_0x34455b['_startFadeInterval'](_0x1711db,_0x1e03f0,_0x579068,_0x59301a,_0x4eaacb[_0x3f4f37],'undefined'===typeof _0x408634);

}
}return _0x34455b;

},'_startFadeInterval':function(_0x17a742,_0x2aabde,_0x399e4a,_0x59d975,_0x3f64c1,_0x4380ba){
var _0x1380c0=this,_0x49cb4d=_0x2aabde,_0x508142=_0x399e4a-_0x2aabde;
_0x3f64c1=Math['abs'](_0x508142/0.01),_0x3f64c1=Math['max'](0x4,0x0<_0x3f64c1?_0x59d975/_0x3f64c1:_0x59d975);
var _0x1851fb=Date['now']();
_0x17a742['_fadeTo']=_0x399e4a,_0x17a742['_interval']=setInterval(function(){
var _0x35eb2f=(Date['now']()-_0x1851fb)/_0x59d975;
_0x1851fb=Date['now'](),_0x49cb4d+=_0x508142*_0x35eb2f,_0x49cb4d=0x0>_0x508142?Math['max'](_0x399e4a,_0x49cb4d):Math['min'](_0x399e4a,_0x49cb4d),_0x49cb4d=Math['round'](0x64*_0x49cb4d)/0x64,_0x1380c0['_webAudio']?_0x17a742['_volume']=_0x49cb4d:_0x1380c0['volume'](_0x49cb4d,_0x17a742['_id'],!0x0),_0x4380ba&&(_0x1380c0['_volume']=_0x49cb4d);
if(_0x399e4a<_0x2aabde&&_0x49cb4d<=_0x399e4a||_0x399e4a>_0x2aabde&&_0x49cb4d>=_0x399e4a)clearInterval(_0x17a742['_interval']),_0x17a742['_interval']=null,_0x17a742['_fadeTo']=null,_0x1380c0['volume'](_0x399e4a,_0x17a742['_id']),_0x1380c0['_emit']('fade',_0x17a742['_id']);

},_0x3f64c1);

},'_stopFade':function(_0x5222cf){
var _0x40ba6b=this['_soundById'](_0x5222cf);
return _0x40ba6b&&_0x40ba6b['_interval']&&(this['_webAudio']&&_0x40ba6b['_node']['gain']['cancelScheduledValues'](_0x2287f9['ctx']['currentTime']),clearInterval(_0x40ba6b['_interval']),_0x40ba6b['_interval']=null,this['volume'](_0x40ba6b['_fadeTo'],_0x5222cf),_0x40ba6b['_fadeTo']=null,this['_emit']('fade',_0x5222cf)),this;

},'loop':function(){
var _0x20fa13=arguments,_0x1a6685,_0x299352;
if(0x0===_0x20fa13['length'])return this['_loop'];
if(0x1===_0x20fa13['length']){
if('boolean'===typeof _0x20fa13[0x0])this['_loop']=_0x1a6685=_0x20fa13[0x0];
else return(_0x20fa13=this['_soundById'](parseInt(_0x20fa13[0x0],0xa)))?_0x20fa13['_loop']:!0x1;

}else 0x2===_0x20fa13['length']&&(_0x1a6685=_0x20fa13[0x0],_0x299352=parseInt(_0x20fa13[0x1],0xa));
_0x299352=this['_getSoundIds'](_0x299352);
for(var _0x4eb6f0=0x0;
_0x4eb6f0<_0x299352['length'];
_0x4eb6f0++)if(_0x20fa13=this['_soundById'](_0x299352[_0x4eb6f0])){
if(_0x20fa13['_loop']=_0x1a6685,this['_webAudio']&&_0x20fa13['_node']&&_0x20fa13['_node']['bufferSource']&&(_0x20fa13['_node']['bufferSource']['loop']=_0x1a6685))_0x20fa13['_node']['bufferSource']['loopStart']=_0x20fa13['_start']||0x0,_0x20fa13['_node']['bufferSource']['loopEnd']=_0x20fa13['_stop'];

}return this;

},'rate':function(){
var _0x520f1e=this,_0x4b6993=arguments,_0x4a3c84,_0x40b92f;
0x0===_0x4b6993['length']?_0x40b92f=_0x520f1e['_sounds'][0x0]['_id']:0x1===_0x4b6993['length']?0x0<=_0x520f1e['_getSoundIds']()['indexOf'](_0x4b6993[0x0])?_0x40b92f=parseInt(_0x4b6993[0x0],0xa):_0x4a3c84=parseFloat(_0x4b6993[0x0]):0x2===_0x4b6993['length']&&(_0x4a3c84=parseFloat(_0x4b6993[0x0]),_0x40b92f=parseInt(_0x4b6993[0x1],0xa));
var _0xf18817;
if('number'===typeof _0x4a3c84){
if('loaded'!==_0x520f1e['_state']||_0x520f1e['_playLock'])return _0x520f1e['_queue']['push']({
'event':'rate','action':function(){
_0x520f1e['rate']['apply'](_0x520f1e,_0x4b6993);

}
}),_0x520f1e;
'undefined'===typeof _0x40b92f&&(_0x520f1e['_rate']=_0x4a3c84),_0x40b92f=_0x520f1e['_getSoundIds'](_0x40b92f);
for(var _0x17909d=0x0;
_0x17909d<_0x40b92f['length'];
_0x17909d++)if(_0xf18817=_0x520f1e['_soundById'](_0x40b92f[_0x17909d])){
_0x520f1e['playing'](_0x40b92f[_0x17909d])&&(_0xf18817['_rateSeek']=_0x520f1e['seek'](_0x40b92f[_0x17909d]),_0xf18817['_playStart']=_0x520f1e['_webAudio']?_0x2287f9['ctx']['currentTime']:_0xf18817['_playStart']),_0xf18817['_rate']=_0x4a3c84,_0x520f1e['_webAudio']&&_0xf18817['_node']&&_0xf18817['_node']['bufferSource']?_0xf18817['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x4a3c84,_0x2287f9['ctx']['currentTime']):_0xf18817['_node']&&(_0xf18817['_node']['playbackRate']=_0x4a3c84);
var _0x20e699=_0x520f1e['seek'](_0x40b92f[_0x17909d]),_0x20e699=0x3e8*((_0x520f1e['_sprite'][_0xf18817['_sprite']][0x0]+_0x520f1e['_sprite'][_0xf18817['_sprite']][0x1])/0x3e8-_0x20e699)/Math['abs'](_0xf18817['_rate']);
if(_0x520f1e['_endTimers'][_0x40b92f[_0x17909d]]||!_0xf18817['_paused'])_0x520f1e['_clearTimer'](_0x40b92f[_0x17909d]),_0x520f1e['_endTimers'][_0x40b92f[_0x17909d]]=setTimeout(_0x520f1e['_ended']['bind'](_0x520f1e,_0xf18817),_0x20e699);
_0x520f1e['_emit']('rate',_0xf18817['_id']);

}
}else return(_0xf18817=_0x520f1e['_soundById'](_0x40b92f))?_0xf18817['_rate']:_0x520f1e['_rate'];
return _0x520f1e;

},'seek':function(){
var _0x439f14=this,_0x5d689b=arguments,_0x5b0c3d,_0x27dd2f;
0x0===_0x5d689b['length']?_0x27dd2f=_0x439f14['_sounds'][0x0]['_id']:0x1===_0x5d689b['length']?0x0<=_0x439f14['_getSoundIds']()['indexOf'](_0x5d689b[0x0])?_0x27dd2f=parseInt(_0x5d689b[0x0],0xa):_0x439f14['_sounds']['length']&&(_0x27dd2f=_0x439f14['_sounds'][0x0]['_id'],_0x5b0c3d=parseFloat(_0x5d689b[0x0])):0x2===_0x5d689b['length']&&(_0x5b0c3d=parseFloat(_0x5d689b[0x0]),_0x27dd2f=parseInt(_0x5d689b[0x1],0xa));
if('undefined'===typeof _0x27dd2f)return _0x439f14;
if('loaded'!==_0x439f14['_state']||_0x439f14['_playLock'])return _0x439f14['_queue']['push']({
'event':'seek','action':function(){
_0x439f14['seek']['apply'](_0x439f14,_0x5d689b);

}
}),_0x439f14;
var _0x13255e=_0x439f14['_soundById'](_0x27dd2f);
if(_0x13255e){
if('number'===typeof _0x5b0c3d&&0x0<=_0x5b0c3d){
var _0x73c171=_0x439f14['playing'](_0x27dd2f);
_0x73c171&&_0x439f14['pause'](_0x27dd2f,!0x0),_0x13255e['_seek']=_0x5b0c3d,_0x13255e['_ended']=!0x1,_0x439f14['_clearTimer'](_0x27dd2f),!_0x439f14['_webAudio']&&_0x13255e['_node']&&!isNaN(_0x13255e['_node']['duration'])&&(_0x13255e['_node']['currentTime']=_0x5b0c3d);
var _0xfe3e88=function(){
_0x439f14['_emit']('seek',_0x27dd2f),_0x73c171&&_0x439f14['play'](_0x27dd2f,!0x0);

};
if(_0x73c171&&!_0x439f14['_webAudio']){
var _0x94e376=function(){
_0x439f14['_playLock']?setTimeout(_0x94e376,0x0):_0xfe3e88();

};
setTimeout(_0x94e376,0x0);

}else _0xfe3e88();

}else return _0x439f14['_webAudio']?(_0x5b0c3d=_0x439f14['playing'](_0x27dd2f)?_0x2287f9['ctx']['currentTime']-_0x13255e['_playStart']:0x0,_0x13255e['_seek']+((_0x13255e['_rateSeek']?_0x13255e['_rateSeek']-_0x13255e['_seek']:0x0)+_0x5b0c3d*Math['abs'](_0x13255e['_rate']))):_0x13255e['_node']['currentTime'];

}return _0x439f14;

},'playing':function(_0x1efb01){
if('number'===typeof _0x1efb01)return(_0x1efb01=this['_soundById'](_0x1efb01))?!_0x1efb01['_paused']:!0x1;
for(_0x1efb01=0x0;
_0x1efb01<this['_sounds']['length'];
_0x1efb01++)if(!this['_sounds'][_0x1efb01]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x4c1be5){
var _0x200db2=this['_duration'];
return(_0x4c1be5=this['_soundById'](_0x4c1be5))&&(_0x200db2=this['_sprite'][_0x4c1be5['_sprite']][0x1]/0x3e8),_0x200db2;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x412515=this['_sounds'],_0x412910=0x0;
_0x412910<_0x412515['length'];
_0x412910++)_0x412515[_0x412910]['_paused']||this['stop'](_0x412515[_0x412910]['_id']),this['_webAudio']||(this['_clearSound'](_0x412515[_0x412910]['_node']),_0x412515[_0x412910]['_node']['removeEventListener']('error',_0x412515[_0x412910]['_errorFn'],!0x1),_0x412515[_0x412910]['_node']['removeEventListener'](_0x2287f9['_canPlayEvent'],_0x412515[_0x412910]['_loadFn'],!0x1),_0x2287f9['_releaseHtml5Audio'](_0x412515[_0x412910]['_node'])),delete _0x412515[_0x412910]['_node'],this['_clearTimer'](_0x412515[_0x412910]['_id']);
_0x412910=_0x2287f9['_howls']['indexOf'](this),0x0<=_0x412910&&_0x2287f9['_howls']['splice'](_0x412910,0x1),_0x412515=!0x0;
for(_0x412910=0x0;
_0x412910<_0x2287f9['_howls']['length'];
_0x412910++)if(_0x2287f9['_howls'][_0x412910]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x2287f9['_howls'][_0x412910]['_src'])){
_0x412515=!0x1;
break;

}return _0x35d336&&_0x412515&&delete _0x35d336[this['_src']],_0x2287f9['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x2e7069,_0x210526,_0x2a343b,_0x487b7a){
return _0x2e7069=this['_on'+_0x2e7069],'function'===typeof _0x210526&&_0x2e7069['push'](_0x487b7a?{
'id':_0x2a343b,'fn':_0x210526,'once':_0x487b7a
}:{
'id':_0x2a343b,'fn':_0x210526
}),this;

},'off':function(_0x9152ac,_0x545fdf,_0x39779a){
var _0x16ef40=this['_on'+_0x9152ac],_0x456bd0=0x0;
'number'===typeof _0x545fdf&&(_0x39779a=_0x545fdf,_0x545fdf=null);
if(_0x545fdf||_0x39779a)for(_0x456bd0=0x0;
_0x456bd0<_0x16ef40['length'];
_0x456bd0++){
if(_0x9152ac=_0x39779a===_0x16ef40[_0x456bd0]['id'],_0x545fdf===_0x16ef40[_0x456bd0]['fn']&&_0x9152ac||!_0x545fdf&&_0x9152ac){
_0x16ef40['splice'](_0x456bd0,0x1);
break;

}
}else{
if(_0x9152ac)this['_on'+_0x9152ac]=[];
else{
_0x545fdf=Object['keys'](this);
for(_0x456bd0=0x0;
_0x456bd0<_0x545fdf['length'];
_0x456bd0++)0x0===_0x545fdf[_0x456bd0]['indexOf']('_on')&&Array['isArray'](this[_0x545fdf[_0x456bd0]])&&(this[_0x545fdf[_0x456bd0]]=[]);

}
}return this;

},'once':function(_0x2d50c3,_0x13380f,_0x29a31a){
return this['on'](_0x2d50c3,_0x13380f,_0x29a31a,0x1),this;

},'_emit':function(_0x40113b,_0x38a241,_0x55bd2a){
for(var _0xc21b65=this['_on'+_0x40113b],_0x5d2887=_0xc21b65['length']-0x1;
0x0<=_0x5d2887;
_0x5d2887--)if(!_0xc21b65[_0x5d2887]['id']||_0xc21b65[_0x5d2887]['id']===_0x38a241||'load'===_0x40113b)setTimeout(function(_0x4a24b1){
_0x4a24b1['call'](this,_0x38a241,_0x55bd2a);

}['bind'](this,_0xc21b65[_0x5d2887]['fn']),0x0),_0xc21b65[_0x5d2887]['once']&&this['off'](_0x40113b,_0xc21b65[_0x5d2887]['fn'],_0xc21b65[_0x5d2887]['id']);
return this['_loadQueue'](_0x40113b),this;

},'_loadQueue':function(_0x50a359){
if(0x0<this['_queue']['length']){
var _0x2543a9=this['_queue'][0x0];
_0x2543a9['event']===_0x50a359&&(this['_queue']['shift'](),this['_loadQueue']()),_0x50a359||_0x2543a9['action']();

}return this;

},'_ended':function(_0x3c33db){
var _0x26af09=_0x3c33db['_sprite'];
if(!this['_webAudio']&&_0x3c33db['_node']&&!_0x3c33db['_node']['paused']&&!_0x3c33db['_node']['ended']&&_0x3c33db['_node']['currentTime']<_0x3c33db['_stop'])return setTimeout(this['_ended']['bind'](this,_0x3c33db),0x64),this;
_0x26af09=!(!_0x3c33db['_loop']&&!this['_sprite'][_0x26af09][0x2]),this['_emit']('end',_0x3c33db['_id']),!this['_webAudio']&&_0x26af09&&this['stop'](_0x3c33db['_id'],!0x0)['play'](_0x3c33db['_id']);
if(this['_webAudio']&&_0x26af09){
this['_emit']('play',_0x3c33db['_id']),_0x3c33db['_seek']=_0x3c33db['_start']||0x0,_0x3c33db['_rateSeek']=0x0,_0x3c33db['_playStart']=_0x2287f9['ctx']['currentTime'];
var _0x492f39=0x3e8*(_0x3c33db['_stop']-_0x3c33db['_start'])/Math['abs'](_0x3c33db['_rate']);
this['_endTimers'][_0x3c33db['_id']]=setTimeout(this['_ended']['bind'](this,_0x3c33db),_0x492f39);

}return this['_webAudio']&&!_0x26af09&&(_0x3c33db['_paused']=!0x0,_0x3c33db['_ended']=!0x0,_0x3c33db['_seek']=_0x3c33db['_start']||0x0,_0x3c33db['_rateSeek']=0x0,this['_clearTimer'](_0x3c33db['_id']),this['_cleanBuffer'](_0x3c33db['_node']),_0x2287f9['_autoSuspend']()),!this['_webAudio']&&!_0x26af09&&this['stop'](_0x3c33db['_id'],!0x0),this;

},'_clearTimer':function(_0x59a754){
if(this['_endTimers'][_0x59a754]){
if('function'!==typeof this['_endTimers'][_0x59a754])clearTimeout(this['_endTimers'][_0x59a754]);
else{
var _0x208c41=this['_soundById'](_0x59a754);
_0x208c41&&_0x208c41['_node']&&_0x208c41['_node']['removeEventListener']('ended',this['_endTimers'][_0x59a754],!0x1);

}delete this['_endTimers'][_0x59a754];

}return this;

},'_soundById':function(_0x2aff68){
for(var _0x4c06c7=0x0;
_0x4c06c7<this['_sounds']['length'];
_0x4c06c7++)if(_0x2aff68===this['_sounds'][_0x4c06c7]['_id'])return this['_sounds'][_0x4c06c7];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x4c319c=0x0;
_0x4c319c<this['_sounds']['length'];
_0x4c319c++)if(this['_sounds'][_0x4c319c]['_ended'])return this['_sounds'][_0x4c319c]['reset']();
return new _0x310322(this);

},'_drain':function(){
var _0x488ea9=this['_pool'],_0x5679a1=0x0,_0x4fc241=0x0;
if(!(this['_sounds']['length']<_0x488ea9)){
for(_0x4fc241=0x0;
_0x4fc241<this['_sounds']['length'];
_0x4fc241++)this['_sounds'][_0x4fc241]['_ended']&&_0x5679a1++;
for(_0x4fc241=this['_sounds']['length']-0x1;
0x0<=_0x4fc241&&!(_0x5679a1<=_0x488ea9);
_0x4fc241--)this['_sounds'][_0x4fc241]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x4fc241]['_node']&&this['_sounds'][_0x4fc241]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x4fc241,0x1),_0x5679a1--);

}
},'_getSoundIds':function(_0x33fa83){
if('undefined'===typeof _0x33fa83){
_0x33fa83=[];
for(var _0x1260cd=0x0;
_0x1260cd<this['_sounds']['length'];
_0x1260cd++)_0x33fa83['push'](this['_sounds'][_0x1260cd]['_id']);
return _0x33fa83;

}return[_0x33fa83];

},'_refreshBuffer':function(_0x2339d0){
_0x2339d0['_node']['bufferSource']=_0x2287f9['ctx']['createBufferSource'](),_0x2339d0['_node']['bufferSource']['buffer']=_0x35d336[this['_src']],_0x2339d0['_panner']?_0x2339d0['_node']['bufferSource']['connect'](_0x2339d0['_panner']):_0x2339d0['_node']['bufferSource']['connect'](_0x2339d0['_node']);
if(_0x2339d0['_node']['bufferSource']['loop']=_0x2339d0['_loop'])_0x2339d0['_node']['bufferSource']['loopStart']=_0x2339d0['_start']||0x0,_0x2339d0['_node']['bufferSource']['loopEnd']=_0x2339d0['_stop']||0x0;
return _0x2339d0['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x2339d0['_rate'],_0x2287f9['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x2c632b){
var _0x4e6a0d=_0x2287f9['_navigator']&&0x0<=_0x2287f9['_navigator']['vendor']['indexOf']('Apple');
if(_0x2287f9['_scratchBuffer']&&_0x2c632b['bufferSource']&&(_0x2c632b['bufferSource']['onended']=null,_0x2c632b['bufferSource']['disconnect'](0x0),_0x4e6a0d))try{
_0x2c632b['bufferSource']['buffer']=_0x2287f9['_scratchBuffer'];

}catch(_0x54dc79){

}return _0x2c632b['bufferSource']=null,this;

},'_clearSound':function(_0x5a4cb8){
/MSIE |Trident\//['test'](_0x2287f9['_navigator']&&_0x2287f9['_navigator']['userAgent'])||(_0x5a4cb8['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x310322=function(_0x1f1d09){
this['_parent']=_0x1f1d09,this['init']();

};
_0x310322['prototype']={
'init':function(){
var _0x1b247b=this['_parent'];
return this['_muted']=_0x1b247b['_muted'],this['_loop']=_0x1b247b['_loop'],this['_volume']=_0x1b247b['_volume'],this['_rate']=_0x1b247b['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x2287f9['_counter'],_0x1b247b['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x4f353b=this['_parent'],_0xa00715=_0x2287f9['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x4f353b['_webAudio']?(this['_node']='undefined'===typeof _0x2287f9['ctx']['createGain']?_0x2287f9['ctx']['createGainNode']():_0x2287f9['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0xa00715,_0x2287f9['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x2287f9['masterGain'])):_0x2287f9['noAudio']||(this['_node']=_0x2287f9['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x2287f9['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x4f353b['_src'],this['_node']['preload']=!0x0===_0x4f353b['_preload']?'auto':_0x4f353b['_preload'],this['_node']['volume']=_0xa00715*_0x2287f9['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x17cff0=this['_parent'];
return this['_muted']=_0x17cff0['_muted'],this['_loop']=_0x17cff0['_loop'],this['_volume']=_0x17cff0['_volume'],this['_rate']=_0x17cff0['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x2287f9['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x297b55=this['_parent'];
_0x297b55['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x297b55['_sprite'])['length']&&(_0x297b55['_sprite']={
'__default':[0x0,0x3e8*_0x297b55['_duration']]
}),'loaded'!==_0x297b55['_state']&&(_0x297b55['_state']='loaded',_0x297b55['_emit']('load'),_0x297b55['_loadQueue']()),this['_node']['removeEventListener'](_0x2287f9['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x35d336={

},_0x22c5da=function(_0x5b91f,_0x42e543){
var _0x21598b=function(){
_0x42e543['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x3efbc9=function(_0x6b5e7){
_0x6b5e7&&0x0<_0x42e543['_sounds']['length']?(_0x35d336[_0x42e543['_src']]=_0x6b5e7,_0x26f7ab(_0x42e543,_0x6b5e7)):_0x21598b();

};
'undefined'!==typeof Promise&&0x1===_0x2287f9['ctx']['decodeAudioData']['length']?_0x2287f9['ctx']['decodeAudioData'](_0x5b91f)['then'](_0x3efbc9)['catch'](_0x21598b):_0x2287f9['ctx']['decodeAudioData'](_0x5b91f,_0x3efbc9,_0x21598b);

},_0x26f7ab=function(_0x3fe958,_0x546a45){
_0x546a45&&!_0x3fe958['_duration']&&(_0x3fe958['_duration']=_0x546a45['duration']),0x0===Object['keys'](_0x3fe958['_sprite'])['length']&&(_0x3fe958['_sprite']={
'__default':[0x0,0x3e8*_0x3fe958['_duration']]
}),'loaded'!==_0x3fe958['_state']&&(_0x3fe958['_state']='loaded',_0x3fe958['_emit']('load'),_0x3fe958['_loadQueue']());

},_0x38f72b=function(){
if(_0x2287f9['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x2287f9['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x2287f9['ctx']=new webkitAudioContext():_0x2287f9['usingWebAudio']=!0x1;

}catch(_0x5ee565){
_0x2287f9['usingWebAudio']=!0x1;

}_0x2287f9['ctx']||(_0x2287f9['usingWebAudio']=!0x1);
var _0x4e4a3c=/iP(hone|od|ad)/['test'](_0x2287f9['_navigator']&&_0x2287f9['_navigator']['platform']),_0x19b4bb=_0x2287f9['_navigator']&&_0x2287f9['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x19b4bb=_0x19b4bb?parseInt(_0x19b4bb[0x1],0xa):null;
_0x4e4a3c&&_0x19b4bb&&0x9>_0x19b4bb&&(_0x4e4a3c=/safari/['test'](_0x2287f9['_navigator']&&_0x2287f9['_navigator']['userAgent']['toLowerCase']()),_0x2287f9['_navigator']&&!_0x4e4a3c&&(_0x2287f9['usingWebAudio']=!0x1)),_0x2287f9['usingWebAudio']&&(_0x2287f9['masterGain']='undefined'===typeof _0x2287f9['ctx']['createGain']?_0x2287f9['ctx']['createGainNode']():_0x2287f9['ctx']['createGain'](),_0x2287f9['masterGain']['gain']['setValueAtTime'](_0x2287f9['_muted']?0x0:_0x2287f9['_volume'],_0x2287f9['ctx']['currentTime']),_0x2287f9['masterGain']['connect'](_0x2287f9['ctx']['destination'])),_0x2287f9['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x2287f9,'Howl':_0x5871a6
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x2287f9,exports['Howl']=_0x5871a6),'undefined'!==typeof global?(global['HowlerGlobal']=_0x2fb043,global['Howler']=_0x2287f9,global['Howl']=_0x5871a6,global['Sound']=_0x310322):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x2fb043,window['Howler']=_0x2287f9,window['Howl']=_0x5871a6,window['Sound']=_0x310322);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x1cb88e){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x3b6cf7=this['_howls']['length']-0x1;
0x0<=_0x3b6cf7;
_0x3b6cf7--)this['_howls'][_0x3b6cf7]['stereo'](_0x1cb88e);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x169a2e,_0x370aaf,_0x58ddf4){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x370aaf='number'!==typeof _0x370aaf?this['_pos'][0x1]:_0x370aaf,_0x58ddf4='number'!==typeof _0x58ddf4?this['_pos'][0x2]:_0x58ddf4;
if('number'===typeof _0x169a2e)this['_pos']=[_0x169a2e,_0x370aaf,_0x58ddf4],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x1d44da,_0x3f85ab,_0x1f4759,_0x117627,_0x4613d8,_0x5c4e1a){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x39b6b7=this['_orientation'];
_0x3f85ab='number'!==typeof _0x3f85ab?_0x39b6b7[0x1]:_0x3f85ab,_0x1f4759='number'!==typeof _0x1f4759?_0x39b6b7[0x2]:_0x1f4759,_0x117627='number'!==typeof _0x117627?_0x39b6b7[0x3]:_0x117627,_0x4613d8='number'!==typeof _0x4613d8?_0x39b6b7[0x4]:_0x4613d8,_0x5c4e1a='number'!==typeof _0x5c4e1a?_0x39b6b7[0x5]:_0x5c4e1a;
if('number'===typeof _0x1d44da)this['_orientation']=[_0x1d44da,_0x3f85ab,_0x1f4759,_0x117627,_0x4613d8,_0x5c4e1a],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x1d44da,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x3f85ab,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x1f4759,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x117627,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x4613d8,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x5c4e1a,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x1d44da,_0x3f85ab,_0x1f4759,_0x117627,_0x4613d8,_0x5c4e1a);
else return _0x39b6b7;
return this;

};
var _0x86a5b3=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x851523){
return this['_orientation']=_0x851523['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x851523['stereo']||null,this['_pos']=_0x851523['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x851523['coneInnerAngle']?_0x851523['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x851523['coneOuterAngle']?_0x851523['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x851523['coneOuterGain']?_0x851523['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x851523['distanceModel']?_0x851523['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x851523['maxDistance']?_0x851523['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x851523['panningModel']?_0x851523['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x851523['refDistance']?_0x851523['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x851523['rolloffFactor']?_0x851523['rolloffFactor']:0x1
},this['_onstereo']=_0x851523['onstereo']?[{
'fn':_0x851523['onstereo']
}]:[],this['_onpos']=_0x851523['onpos']?[{
'fn':_0x851523['onpos']
}]:[],this['_onorientation']=_0x851523['onorientation']?[{
'fn':_0x851523['onorientation']
}]:[],_0x86a5b3['call'](this,_0x851523);

},Howl['prototype']['stereo']=function(_0x4efd29,_0x7ccc56){
var _0x485f55=this;
if(!_0x485f55['_webAudio'])return _0x485f55;
if('loaded'!==_0x485f55['_state'])return _0x485f55['_queue']['push']({
'event':'stereo','action':function(){
_0x485f55['stereo'](_0x4efd29,_0x7ccc56);

}
}),_0x485f55;
var _0xd7a2ca='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x7ccc56){
if('number'===typeof _0x4efd29)_0x485f55['_stereo']=_0x4efd29,_0x485f55['_pos']=[_0x4efd29,0x0,0x0];
else return _0x485f55['_stereo'];

}for(var _0x20212b=_0x485f55['_getSoundIds'](_0x7ccc56),_0xe96c80=0x0;
_0xe96c80<_0x20212b['length'];
_0xe96c80++){
var _0x4d226a=_0x485f55['_soundById'](_0x20212b[_0xe96c80]);
if(_0x4d226a){
if('number'===typeof _0x4efd29)_0x4d226a['_stereo']=_0x4efd29,_0x4d226a['_pos']=[_0x4efd29,0x0,0x0],_0x4d226a['_node']&&(_0x4d226a['_pannerAttr']['panningModel']='equalpower',(!_0x4d226a['_panner']||!_0x4d226a['_panner']['pan'])&&_0x4c4747(_0x4d226a,_0xd7a2ca),'spatial'===_0xd7a2ca?'undefined'!==typeof _0x4d226a['_panner']['positionX']?(_0x4d226a['_panner']['positionX']['setValueAtTime'](_0x4efd29,Howler['ctx']['currentTime']),_0x4d226a['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x4d226a['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x4d226a['_panner']['setPosition'](_0x4efd29,0x0,0x0):_0x4d226a['_panner']['pan']['setValueAtTime'](_0x4efd29,Howler['ctx']['currentTime'])),_0x485f55['_emit']('stereo',_0x4d226a['_id']);
else return _0x4d226a['_stereo'];

}
}return _0x485f55;

},Howl['prototype']['pos']=function(_0x3fa2b2,_0x36f8d8,_0x526513,_0x31d60a){
var _0x2c2b9e=this;
if(!_0x2c2b9e['_webAudio'])return _0x2c2b9e;
if('loaded'!==_0x2c2b9e['_state'])return _0x2c2b9e['_queue']['push']({
'event':'pos','action':function(){
_0x2c2b9e['pos'](_0x3fa2b2,_0x36f8d8,_0x526513,_0x31d60a);

}
}),_0x2c2b9e;
_0x36f8d8='number'!==typeof _0x36f8d8?0x0:_0x36f8d8,_0x526513='number'!==typeof _0x526513?-0.5:_0x526513;
if('undefined'===typeof _0x31d60a){
if('number'===typeof _0x3fa2b2)_0x2c2b9e['_pos']=[_0x3fa2b2,_0x36f8d8,_0x526513];
else return _0x2c2b9e['_pos'];

}for(var _0x16a126=_0x2c2b9e['_getSoundIds'](_0x31d60a),_0x4e5593=0x0;
_0x4e5593<_0x16a126['length'];
_0x4e5593++){
var _0x2fc8f6=_0x2c2b9e['_soundById'](_0x16a126[_0x4e5593]);
if(_0x2fc8f6){
if('number'===typeof _0x3fa2b2)_0x2fc8f6['_pos']=[_0x3fa2b2,_0x36f8d8,_0x526513],_0x2fc8f6['_node']&&((!_0x2fc8f6['_panner']||_0x2fc8f6['_panner']['pan'])&&_0x4c4747(_0x2fc8f6,'spatial'),'undefined'!==typeof _0x2fc8f6['_panner']['positionX']?(_0x2fc8f6['_panner']['positionX']['setValueAtTime'](_0x3fa2b2,Howler['ctx']['currentTime']),_0x2fc8f6['_panner']['positionY']['setValueAtTime'](_0x36f8d8,Howler['ctx']['currentTime']),_0x2fc8f6['_panner']['positionZ']['setValueAtTime'](_0x526513,Howler['ctx']['currentTime'])):_0x2fc8f6['_panner']['setPosition'](_0x3fa2b2,_0x36f8d8,_0x526513)),_0x2c2b9e['_emit']('pos',_0x2fc8f6['_id']);
else return _0x2fc8f6['_pos'];

}
}return _0x2c2b9e;

},Howl['prototype']['orientation']=function(_0xa5477b,_0x2ec7dc,_0x1c4be7,_0x47d402){
var _0x39bb94=this;
if(!_0x39bb94['_webAudio'])return _0x39bb94;
if('loaded'!==_0x39bb94['_state'])return _0x39bb94['_queue']['push']({
'event':'orientation','action':function(){
_0x39bb94['orientation'](_0xa5477b,_0x2ec7dc,_0x1c4be7,_0x47d402);

}
}),_0x39bb94;
_0x2ec7dc='number'!==typeof _0x2ec7dc?_0x39bb94['_orientation'][0x1]:_0x2ec7dc,_0x1c4be7='number'!==typeof _0x1c4be7?_0x39bb94['_orientation'][0x2]:_0x1c4be7;
if('undefined'===typeof _0x47d402){
if('number'===typeof _0xa5477b)_0x39bb94['_orientation']=[_0xa5477b,_0x2ec7dc,_0x1c4be7];
else return _0x39bb94['_orientation'];

}for(var _0x23ee52=_0x39bb94['_getSoundIds'](_0x47d402),_0x5a803f=0x0;
_0x5a803f<_0x23ee52['length'];
_0x5a803f++){
var _0x23197a=_0x39bb94['_soundById'](_0x23ee52[_0x5a803f]);
if(_0x23197a){
if('number'===typeof _0xa5477b)_0x23197a['_orientation']=[_0xa5477b,_0x2ec7dc,_0x1c4be7],_0x23197a['_node']&&(_0x23197a['_panner']||(_0x23197a['_pos']||(_0x23197a['_pos']=_0x39bb94['_pos']||[0x0,0x0,-0.5]),_0x4c4747(_0x23197a,'spatial')),'undefined'!==typeof _0x23197a['_panner']['orientationX']?(_0x23197a['_panner']['orientationX']['setValueAtTime'](_0xa5477b,Howler['ctx']['currentTime']),_0x23197a['_panner']['orientationY']['setValueAtTime'](_0x2ec7dc,Howler['ctx']['currentTime']),_0x23197a['_panner']['orientationZ']['setValueAtTime'](_0x1c4be7,Howler['ctx']['currentTime'])):_0x23197a['_panner']['setOrientation'](_0xa5477b,_0x2ec7dc,_0x1c4be7)),_0x39bb94['_emit']('orientation',_0x23197a['_id']);
else return _0x23197a['_orientation'];

}
}return _0x39bb94;

},Howl['prototype']['pannerAttr']=function(){
var _0x5b2a34=arguments,_0x5271ab,_0x251f1c;
if(!this['_webAudio'])return this;
if(0x0===_0x5b2a34['length'])return this['_pannerAttr'];
if(0x1===_0x5b2a34['length']){
if('object'===typeof _0x5b2a34[0x0])_0x5271ab=_0x5b2a34[0x0],'undefined'===typeof _0x251f1c&&(_0x5271ab['pannerAttr']||(_0x5271ab['pannerAttr']={
'coneInnerAngle':_0x5271ab['coneInnerAngle'],'coneOuterAngle':_0x5271ab['coneOuterAngle'],'coneOuterGain':_0x5271ab['coneOuterGain'],'distanceModel':_0x5271ab['distanceModel'],'maxDistance':_0x5271ab['maxDistance'],'refDistance':_0x5271ab['refDistance'],'rolloffFactor':_0x5271ab['rolloffFactor'],'panningModel':_0x5271ab['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x5271ab['pannerAttr']['coneInnerAngle']?_0x5271ab['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x5271ab['pannerAttr']['coneOuterAngle']?_0x5271ab['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x5271ab['pannerAttr']['coneOuterGain']?_0x5271ab['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x5271ab['pannerAttr']['distanceModel']?_0x5271ab['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x5271ab['pannerAttr']['maxDistance']?_0x5271ab['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x5271ab['pannerAttr']['refDistance']?_0x5271ab['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x5271ab['pannerAttr']['rolloffFactor']?_0x5271ab['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x5271ab['pannerAttr']['panningModel']?_0x5271ab['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x5b2a34=this['_soundById'](parseInt(_0x5b2a34[0x0],0xa)))?_0x5b2a34['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x5b2a34['length']&&(_0x5271ab=_0x5b2a34[0x0],_0x251f1c=parseInt(_0x5b2a34[0x1],0xa));
_0x251f1c=this['_getSoundIds'](_0x251f1c);
for(var _0x5381dc=0x0;
_0x5381dc<_0x251f1c['length'];
_0x5381dc++)if(_0x5b2a34=this['_soundById'](_0x251f1c[_0x5381dc])){
var _0x3e376c=_0x5b2a34['_pannerAttr'],_0x3e376c={
'coneInnerAngle':'undefined'!==typeof _0x5271ab['coneInnerAngle']?_0x5271ab['coneInnerAngle']:_0x3e376c['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x5271ab['coneOuterAngle']?_0x5271ab['coneOuterAngle']:_0x3e376c['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x5271ab['coneOuterGain']?_0x5271ab['coneOuterGain']:_0x3e376c['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x5271ab['distanceModel']?_0x5271ab['distanceModel']:_0x3e376c['distanceModel'],'maxDistance':'undefined'!==typeof _0x5271ab['maxDistance']?_0x5271ab['maxDistance']:_0x3e376c['maxDistance'],'refDistance':'undefined'!==typeof _0x5271ab['refDistance']?_0x5271ab['refDistance']:_0x3e376c['refDistance'],'rolloffFactor':'undefined'!==typeof _0x5271ab['rolloffFactor']?_0x5271ab['rolloffFactor']:_0x3e376c['rolloffFactor'],'panningModel':'undefined'!==typeof _0x5271ab['panningModel']?_0x5271ab['panningModel']:_0x3e376c['panningModel']
},_0xeecdb3=_0x5b2a34['_panner'];
_0xeecdb3?(_0xeecdb3['coneInnerAngle']=_0x3e376c['coneInnerAngle'],_0xeecdb3['coneOuterAngle']=_0x3e376c['coneOuterAngle'],_0xeecdb3['coneOuterGain']=_0x3e376c['coneOuterGain'],_0xeecdb3['distanceModel']=_0x3e376c['distanceModel'],_0xeecdb3['maxDistance']=_0x3e376c['maxDistance'],_0xeecdb3['refDistance']=_0x3e376c['refDistance'],_0xeecdb3['rolloffFactor']=_0x3e376c['rolloffFactor'],_0xeecdb3['panningModel']=_0x3e376c['panningModel']):(_0x5b2a34['_pos']||(_0x5b2a34['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x4c4747(_0x5b2a34,'spatial'));

}return this;

};
var _0x3d051c=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x18b6fd=this['_parent'];
this['_orientation']=_0x18b6fd['_orientation'],this['_stereo']=_0x18b6fd['_stereo'],this['_pos']=_0x18b6fd['_pos'],this['_pannerAttr']=_0x18b6fd['_pannerAttr'],_0x3d051c['call'](this),this['_stereo']?_0x18b6fd['stereo'](this['_stereo']):this['_pos']&&_0x18b6fd['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x1a583b=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x2364bf=this['_parent'];
return this['_orientation']=_0x2364bf['_orientation'],this['_stereo']=_0x2364bf['_stereo'],this['_pos']=_0x2364bf['_pos'],this['_pannerAttr']=_0x2364bf['_pannerAttr'],this['_stereo']?_0x2364bf['stereo'](this['_stereo']):this['_pos']?_0x2364bf['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x2364bf['_refreshBuffer'](this)),_0x1a583b['call'](this);

};
var _0x4c4747=function(_0x303d16,_0x59c2b5){
'spatial'===(_0x59c2b5||'spatial')?(_0x303d16['_panner']=Howler['ctx']['createPanner'](),_0x303d16['_panner']['coneInnerAngle']=_0x303d16['_pannerAttr']['coneInnerAngle'],_0x303d16['_panner']['coneOuterAngle']=_0x303d16['_pannerAttr']['coneOuterAngle'],_0x303d16['_panner']['coneOuterGain']=_0x303d16['_pannerAttr']['coneOuterGain'],_0x303d16['_panner']['distanceModel']=_0x303d16['_pannerAttr']['distanceModel'],_0x303d16['_panner']['maxDistance']=_0x303d16['_pannerAttr']['maxDistance'],_0x303d16['_panner']['refDistance']=_0x303d16['_pannerAttr']['refDistance'],_0x303d16['_panner']['rolloffFactor']=_0x303d16['_pannerAttr']['rolloffFactor'],_0x303d16['_panner']['panningModel']=_0x303d16['_pannerAttr']['panningModel'],'undefined'!==typeof _0x303d16['_panner']['positionX']?(_0x303d16['_panner']['positionX']['setValueAtTime'](_0x303d16['_pos'][0x0],Howler['ctx']['currentTime']),_0x303d16['_panner']['positionY']['setValueAtTime'](_0x303d16['_pos'][0x1],Howler['ctx']['currentTime']),_0x303d16['_panner']['positionZ']['setValueAtTime'](_0x303d16['_pos'][0x2],Howler['ctx']['currentTime'])):_0x303d16['_panner']['setPosition'](_0x303d16['_pos'][0x0],_0x303d16['_pos'][0x1],_0x303d16['_pos'][0x2]),'undefined'!==typeof _0x303d16['_panner']['orientationX']?(_0x303d16['_panner']['orientationX']['setValueAtTime'](_0x303d16['_orientation'][0x0],Howler['ctx']['currentTime']),_0x303d16['_panner']['orientationY']['setValueAtTime'](_0x303d16['_orientation'][0x1],Howler['ctx']['currentTime']),_0x303d16['_panner']['orientationZ']['setValueAtTime'](_0x303d16['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x303d16['_panner']['setOrientation'](_0x303d16['_orientation'][0x0],_0x303d16['_orientation'][0x1],_0x303d16['_orientation'][0x2])):(_0x303d16['_panner']=Howler['ctx']['createStereoPanner'](),_0x303d16['_panner']['pan']['setValueAtTime'](_0x303d16['_stereo'],Howler['ctx']['currentTime'])),_0x303d16['_panner']['connect'](_0x303d16['_node']),_0x303d16['_paused']||_0x303d16['_parent']['pause'](_0x303d16['_id'],!0x0)['play'](_0x303d16['_id'],!0x0);

};

}()),!function(_0x20a30a,_0x568c95){
'object'==typeof exports&&'undefined'!=typeof module?_0x568c95():'function'==typeof define&&define['amd']?define(_0x568c95):_0x568c95();

}(0x0,function(){
function _0x594577(_0x410354){
var _0x3c8991=this['constructor'];
return this['then'](function(_0x2fd05b){
return _0x3c8991['resolve'](_0x410354())['then'](function(){
return _0x2fd05b;

});

},function(_0x68d1fa){
return _0x3c8991['resolve'](_0x410354())['then'](function(){
return _0x3c8991['reject'](_0x68d1fa);

});

});

}function _0xc05f3f(){

}function _0x56bd5f(_0x449650){
if(!(this instanceof _0x56bd5f))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x449650)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x35a541(_0x449650,this);

}function _0x2d1de0(_0x2aac0d,_0x4c1e6d){
for(;
0x3===_0x2aac0d['_state'];
)_0x2aac0d=_0x2aac0d['_value'];
0x0!==_0x2aac0d['_state']?(_0x2aac0d['_handled']=!0x0,_0x56bd5f['_immediateFn'](function(){
var _0x4c6979=0x1===_0x2aac0d['_state']?_0x4c1e6d['onFulfilled']:_0x4c1e6d['onRejected'];
if(null!==_0x4c6979){
var _0x24eacc;
try{
_0x24eacc=_0x4c6979(_0x2aac0d['_value']);

}catch(_0x5f2ebe){
return void _0x232de6(_0x4c1e6d['promise'],_0x5f2ebe);

}_0x4cac72(_0x4c1e6d['promise'],_0x24eacc);

}else(0x1===_0x2aac0d['_state']?_0x4cac72:_0x232de6)(_0x4c1e6d['promise'],_0x2aac0d['_value']);

})):_0x2aac0d['_deferreds']['push'](_0x4c1e6d);

}function _0x4cac72(_0x3713b0,_0x179f4f){
try{
if(_0x179f4f===_0x3713b0)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x179f4f&&('object'==typeof _0x179f4f||'function'==typeof _0x179f4f)){
var _0x56a7f6=_0x179f4f['then'];
if(_0x179f4f instanceof _0x56bd5f)return _0x3713b0['_state']=0x3,_0x3713b0['_value']=_0x179f4f,void _0x12025d(_0x3713b0);
if('function'==typeof _0x56a7f6)return void _0x35a541(function(){
_0x56a7f6['apply'](_0x179f4f,arguments);

},_0x3713b0);

}_0x3713b0['_state']=0x1,_0x3713b0['_value']=_0x179f4f,_0x12025d(_0x3713b0);

}catch(_0x178930){
_0x232de6(_0x3713b0,_0x178930);

}
}function _0x232de6(_0x5b2f15,_0x39dfab){
_0x5b2f15['_state']=0x2,_0x5b2f15['_value']=_0x39dfab,_0x12025d(_0x5b2f15);

}function _0x12025d(_0x57e307){
0x2===_0x57e307['_state']&&0x0===_0x57e307['_deferreds']['length']&&_0x56bd5f['_immediateFn'](function(){
_0x57e307['_handled']||_0x56bd5f['_unhandledRejectionFn'](_0x57e307['_value']);

});
for(var _0x18e11b=0x0,_0xb973b8=_0x57e307['_deferreds']['length'];
_0xb973b8>_0x18e11b;
_0x18e11b++)_0x2d1de0(_0x57e307,_0x57e307['_deferreds'][_0x18e11b]);
_0x57e307['_deferreds']=null;

}function _0x35a541(_0x4097cf,_0x177a4e){
var _0xff4bcd=!0x1;
try{
_0x4097cf(function(_0x57a3b7){
_0xff4bcd||(_0xff4bcd=!0x0,_0x4cac72(_0x177a4e,_0x57a3b7));

},function(_0x1937c8){
_0xff4bcd||(_0xff4bcd=!0x0,_0x232de6(_0x177a4e,_0x1937c8));

});

}catch(_0x58d7a3){
_0xff4bcd||(_0xff4bcd=!0x0,_0x232de6(_0x177a4e,_0x58d7a3));

}
}var _0x5c0bec=setTimeout;
_0x56bd5f['prototype']['catch']=function(_0x3f4488){
return this['then'](null,_0x3f4488);

},_0x56bd5f['prototype']['then']=function(_0x268f35,_0x2b3e9a){
var _0x5616da=new this['constructor'](_0xc05f3f);
return _0x2d1de0(this,new function(_0x309cba,_0x25b6d3,_0x344629){
this['onFulfilled']='function'==typeof _0x309cba?_0x309cba:null,this['onRejected']='function'==typeof _0x25b6d3?_0x25b6d3:null,this['promise']=_0x344629;

}(_0x268f35,_0x2b3e9a,_0x5616da)),_0x5616da;

},_0x56bd5f['prototype']['finally']=_0x594577,_0x56bd5f['all']=function(_0x54680d){
return new _0x56bd5f(function(_0x2ba4d1,_0xf666c){
function _0xc75a81(_0x4cc4d5,_0x48fa6d){
try{
if(_0x48fa6d&&('object'==typeof _0x48fa6d||'function'==typeof _0x48fa6d)){
var _0xdbebbe=_0x48fa6d['then'];
if('function'==typeof _0xdbebbe)return void _0xdbebbe['call'](_0x48fa6d,function(_0x34072a){
_0xc75a81(_0x4cc4d5,_0x34072a);

},_0xf666c);

}_0x4856d9[_0x4cc4d5]=_0x48fa6d,0x0==--_0x41452e&&_0x2ba4d1(_0x4856d9);

}catch(_0x4c86ef){
_0xf666c(_0x4c86ef);

}
}if(!_0x54680d||'undefined'==typeof _0x54680d['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x4856d9=Array['prototype']['slice']['call'](_0x54680d);
if(0x0===_0x4856d9['length'])return _0x2ba4d1([]);
for(var _0x41452e=_0x4856d9['length'],_0x13e197=0x0;
_0x4856d9['length']>_0x13e197;
_0x13e197++)_0xc75a81(_0x13e197,_0x4856d9[_0x13e197]);

});

},_0x56bd5f['resolve']=function(_0x1e49a8){
return _0x1e49a8&&'object'==typeof _0x1e49a8&&_0x1e49a8['constructor']===_0x56bd5f?_0x1e49a8:new _0x56bd5f(function(_0x3a847f){
_0x3a847f(_0x1e49a8);

});

},_0x56bd5f['reject']=function(_0x442760){
return new _0x56bd5f(function(_0x3309a6,_0x490375){
_0x490375(_0x442760);

});

},_0x56bd5f['race']=function(_0x4840b9){
return new _0x56bd5f(function(_0x1678fe,_0x4ca901){
for(var _0x196f76=0x0,_0x90e9d5=_0x4840b9['length'];
_0x90e9d5>_0x196f76;
_0x196f76++)_0x4840b9[_0x196f76]['then'](_0x1678fe,_0x4ca901);

});

},_0x56bd5f['_immediateFn']='function'==typeof setImmediate&&function(_0x4f39cc){
setImmediate(_0x4f39cc);

}||function(_0x4da458){
_0x5c0bec(_0x4da458,0x0);

},_0x56bd5f['_unhandledRejectionFn']=function(_0x5cbc56){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x5cbc56);

};
var _0x5a2cb8=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x5a2cb8?_0x5a2cb8['Promise']['prototype']['finally']||(_0x5a2cb8['Promise']['prototype']['finally']=_0x594577):_0x5a2cb8['Promise']=_0x56bd5f;

}),(function(){
function _0x346a99(_0x33748f,_0x342d56){
document['addEventListener']?_0x33748f['addEventListener']('scroll',_0x342d56,!0x1):_0x33748f['attachEvent']('scroll',_0x342d56);

}function _0x548bf6(_0x18d05b){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x18d05b)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x100846(_0x8466e,_0x43e43b){
_0x8466e['a']['style']['cssText']='max-width:none;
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
font:'+_0x43e43b+';
';

}function _0x481a1b(_0x36ebdb){
var _0x57b225=_0x36ebdb['a']['offsetWidth'],_0x55e644=_0x57b225+0x64;
return _0x36ebdb['f']['style']['width']=_0x55e644+'px',_0x36ebdb['c']['scrollLeft']=_0x55e644,_0x36ebdb['b']['scrollLeft']=_0x36ebdb['b']['scrollWidth']+0x64,_0x36ebdb['g']!==_0x57b225?(_0x36ebdb['g']=_0x57b225,!0x0):!0x1;

}function _0xa5a117(_0x4159e7,_0x2aff2f){
function _0x2df5aa(){
var _0x4e57a0=_0x10dd86;
_0x481a1b(_0x4e57a0)&&_0x4e57a0['a']['parentNode']&&_0x2aff2f(_0x4e57a0['g']);

}var _0x10dd86=_0x4159e7;
_0x346a99(_0x4159e7['b'],_0x2df5aa),_0x346a99(_0x4159e7['c'],_0x2df5aa),_0x481a1b(_0x4159e7);

}function _0x4fbd15(_0x5f39f4,_0x30846d){
var _0xbc3fd7=_0x30846d||{

};
this['family']=_0x5f39f4,this['style']=_0xbc3fd7['style']||'normal',this['weight']=_0xbc3fd7['weight']||'normal',this['stretch']=_0xbc3fd7['stretch']||'normal';

}function _0x6eeca9(){
return null===_0x5a382b&&(_0x5a382b=!!document['fonts']),_0x5a382b;

}function _0x343ccc(){
if(null===_0x45f576){
var _0x51d1d3=document['createElement']('div');
try{
_0x51d1d3['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x1f0f87){

}_0x45f576=''!==_0x51d1d3['style']['font'];

}return _0x45f576;

}function _0x32fabf(_0x2cbed7,_0x17782f){
return[_0x2cbed7['style'],_0x2cbed7['weight'],_0x343ccc()?_0x2cbed7['stretch']:'','100px',_0x17782f]['join']('\x20');

}var _0xa40135=null,_0x4965d5=null,_0x45f576=null,_0x5a382b=null;
_0x4fbd15['prototype']['load']=function(_0x576cb4,_0x1235fe){
var _0x2fab64=this,_0xcd87bc=_0x576cb4||'BESbswy',_0xdb153c=0x0,_0x222089=_0x1235fe||0xbb8,_0x3b1fca=new Date()['getTime']();
return new Promise(function(_0x117cc0,_0x574a8f){
var _0x3d1893;
if(_0x3d1893=_0x6eeca9())null===_0x4965d5&&(_0x6eeca9()&&/Apple/['test'](window['navigator']['vendor'])?(_0x3d1893=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x4965d5=!!_0x3d1893&&0x25b>parseInt(_0x3d1893[0x1],0xa)):_0x4965d5=!0x1),_0x3d1893=!_0x4965d5;
if(_0x3d1893){
_0x3d1893=new Promise(function(_0x1a3380,_0x10306f){
function _0xba8f06(){
new Date()['getTime']()-_0x3b1fca>=_0x222089?_0x10306f(Error(''+_0x222089+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x32fabf(_0x2fab64,'\x22'+_0x2fab64['family']+'\x22'),_0xcd87bc)['then'](function(_0x17ef8a){
0x1<=_0x17ef8a['length']?_0x1a3380():setTimeout(_0xba8f06,0x19);

},_0x10306f);

}_0xba8f06();

});
var _0x47082c=new Promise(function(_0x1fe831,_0x40e055){
_0xdb153c=setTimeout(function(){
_0x40e055(Error(''+_0x222089+'ms\x20timeout\x20exceeded'));

},_0x222089);

});
Promise['race']([_0x47082c,_0x3d1893])['then'](function(){
clearTimeout(_0xdb153c),_0x117cc0(_0x2fab64);

},_0x574a8f);

}else{
var _0x14cf32=function(){
function _0x155946(){
var _0x48366f;
if(_0x48366f=-0x1!=_0x5cea1d&&-0x1!=_0x5777f4||-0x1!=_0x5cea1d&&-0x1!=_0x1e6a53||-0x1!=_0x5777f4&&-0x1!=_0x1e6a53)(_0x48366f=_0x5cea1d!=_0x5777f4&&_0x5cea1d!=_0x1e6a53&&_0x5777f4!=_0x1e6a53)||(null===_0xa40135&&(_0x48366f=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0xa40135=!!_0x48366f&&(0x218>parseInt(_0x48366f[0x1],0xa)||0x218===parseInt(_0x48366f[0x1],0xa)&&0xb>=parseInt(_0x48366f[0x2],0xa))),_0x48366f=_0xa40135&&(_0x5cea1d==_0x11e43d&&_0x5777f4==_0x11e43d&&_0x1e6a53==_0x11e43d||_0x5cea1d==_0x14c3d0&&_0x5777f4==_0x14c3d0&&_0x1e6a53==_0x14c3d0||_0x5cea1d==_0x59f1af&&_0x5777f4==_0x59f1af&&_0x1e6a53==_0x59f1af)),_0x48366f=!_0x48366f;
_0x48366f&&(_0xffa4fc['parentNode']&&_0xffa4fc['parentNode']['removeChild'](_0xffa4fc),clearTimeout(_0xdb153c),_0x117cc0(_0x2fab64));

}function _0x1be040(){
if(new Date()['getTime']()-_0x3b1fca>=_0x222089)_0xffa4fc['parentNode']&&_0xffa4fc['parentNode']['removeChild'](_0xffa4fc),_0x574a8f(Error(''+_0x222089+'ms\x20timeout\x20exceeded'));
else{
var _0x1fa89c=document['hidden'];
if(!0x0===_0x1fa89c||void 0x0===_0x1fa89c)_0x5cea1d=_0x470247['a']['offsetWidth'],_0x5777f4=_0x538354['a']['offsetWidth'],_0x1e6a53=_0x357cd0['a']['offsetWidth'],_0x155946();
_0xdb153c=setTimeout(_0x1be040,0x32);

}
}var _0x470247=new _0x548bf6(_0xcd87bc),_0x538354=new _0x548bf6(_0xcd87bc),_0x357cd0=new _0x548bf6(_0xcd87bc),_0x5cea1d=-0x1,_0x5777f4=-0x1,_0x1e6a53=-0x1,_0x11e43d=-0x1,_0x14c3d0=-0x1,_0x59f1af=-0x1,_0xffa4fc=document['createElement']('div');
_0xffa4fc['dir']='ltr',_0x100846(_0x470247,_0x32fabf(_0x2fab64,'sans-serif')),_0x100846(_0x538354,_0x32fabf(_0x2fab64,'serif')),_0x100846(_0x357cd0,_0x32fabf(_0x2fab64,'monospace')),_0xffa4fc['appendChild'](_0x470247['a']),_0xffa4fc['appendChild'](_0x538354['a']),_0xffa4fc['appendChild'](_0x357cd0['a']),document['body']['appendChild'](_0xffa4fc),_0x11e43d=_0x470247['a']['offsetWidth'],_0x14c3d0=_0x538354['a']['offsetWidth'],_0x59f1af=_0x357cd0['a']['offsetWidth'],_0x1be040(),_0xa5a117(_0x470247,function(_0x16a753){
_0x5cea1d=_0x16a753,_0x155946();

}),_0x100846(_0x470247,_0x32fabf(_0x2fab64,'\x22'+_0x2fab64['family']+'\x22,sans-serif')),_0xa5a117(_0x538354,function(_0x1df058){
_0x5777f4=_0x1df058,_0x155946();

}),_0x100846(_0x538354,_0x32fabf(_0x2fab64,'\x22'+_0x2fab64['family']+'\x22,serif')),_0xa5a117(_0x357cd0,function(_0x330850){
_0x1e6a53=_0x330850,_0x155946();

}),_0x100846(_0x357cd0,_0x32fabf(_0x2fab64,'\x22'+_0x2fab64['family']+'\x22,monospace'));

};
document['body']?_0x14cf32():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x38ef29(){
document['removeEventListener']('DOMContentLoaded',_0x38ef29),_0x14cf32();

}):document['attachEvent']('onreadystatechange',function _0x18206c(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x18206c),_0x14cf32();

});

}
});

},'object'===typeof module?module['exports']=_0x4fbd15:(window['FontFaceObserver']=_0x4fbd15,window['FontFaceObserver']['prototype']['load']=_0x4fbd15['prototype']['load']);

}()),function(_0x116f0d){
var _0x1fba9e=(function(){
var _0x5f3e01=!![];
return function(_0x2f0fbc,_0x44d709){
var _0x176046=_0x5f3e01?function(){
if(_0x44d709){
var _0x1fa28d=_0x44d709['apply'](_0x2f0fbc,arguments);
return _0x44d709=null,_0x1fa28d;

}
}:function(){

};
return _0x5f3e01=![],_0x176046;

};

}()),_0x5c3565=_0x1fba9e(this,function(){
var _0x3c70d2=function(){
var _0x215a83;
try{
_0x215a83=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x42aaff){
_0x215a83=window;

}return _0x215a83;

},_0x5d8221=_0x3c70d2(),_0xb64f6a=_0x5d8221['console']=_0x5d8221['console']||{

},_0x2fcf50=['log','warn','info','error','exception','table','trace'];
for(var _0x502719=0x0;
_0x502719<_0x2fcf50['length'];
_0x502719++){
var _0x4bfd22=_0x1fba9e['constructor']['prototype']['bind'](_0x1fba9e),_0x2e4d3b=_0x2fcf50[_0x502719],_0x46d5cb=_0xb64f6a[_0x2e4d3b]||_0x4bfd22;
_0x4bfd22['__proto__']=_0x1fba9e['bind'](_0x1fba9e),_0x4bfd22['toString']=_0x46d5cb['toString']['bind'](_0x46d5cb),_0xb64f6a[_0x2e4d3b]=_0x4bfd22;

}
});
_0x5c3565(),Number['prototype']['map']=function(_0x4892fa,_0x185de5,_0xc9c29a,_0x5569ef){
return _0xc9c29a+(_0x5569ef-_0xc9c29a)*((this-_0x4892fa)/(_0x185de5-_0x4892fa));

},Number['prototype']['limit']=function(_0x48a97f,_0x519069){
return Math['min'](_0x519069,Math['max'](_0x48a97f,this));

},Number['prototype']['round']=function(_0x3fa8ea){
return _0x3fa8ea=Math['pow'](0xa,_0x3fa8ea||0x0),Math['round'](this*_0x3fa8ea)/_0x3fa8ea;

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

},Array['prototype']['erase']=function(_0x9540fc){
for(var _0x1c065a=this['length'];
_0x1c065a--;
)this[_0x1c065a]===_0x9540fc&&this['splice'](_0x1c065a,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x4b1084){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x4146a4=Array['prototype']['slice']['call'](arguments,0x1),_0x95d6e=this,_0x453640=function(){

},_0x48e109=function(){
return _0x95d6e['apply'](this instanceof _0x453640&&_0x4b1084?this:_0x4b1084,_0x4146a4['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x453640['prototype']=this['prototype'],_0x48e109['prototype']=new _0x453640(),_0x48e109;

},_0x116f0d['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x116f0d,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x116f0d['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0xa912b1){
return'#'==_0xa912b1['charAt'](0x0)?document['getElementById'](_0xa912b1['substr'](0x1)):document['getElementsByTagName'](_0xa912b1);

},'$new':function(_0x239761){
return document['createElement'](_0x239761);

},'copy':function(_0x55cf82){
if(!_0x55cf82||'object'!=typeof _0x55cf82||_0x55cf82 instanceof HTMLElement||_0x55cf82 instanceof ig['Class'])return _0x55cf82;
if(_0x55cf82 instanceof Array){
for(var _0x17c982=[],_0x117c4a=0x0,_0x3a972a=_0x55cf82['length'];
_0x117c4a<_0x3a972a;
_0x117c4a++)_0x17c982[_0x117c4a]=ig['copy'](_0x55cf82[_0x117c4a]);

}else{
for(_0x117c4a in(_0x17c982={

},_0x55cf82))_0x17c982[_0x117c4a]=ig['copy'](_0x55cf82[_0x117c4a]);

}return _0x17c982;

},'merge':function(_0x28dc02,_0x57b885){
for(var _0x2478cb in _0x57b885){
var _0x2b65c5=_0x57b885[_0x2478cb];
if('object'!=typeof _0x2b65c5||_0x2b65c5 instanceof HTMLElement||_0x2b65c5 instanceof ig['Class']||null===_0x2b65c5)_0x28dc02[_0x2478cb]=_0x2b65c5;
else{
if(!_0x28dc02[_0x2478cb]||'object'!=typeof _0x28dc02[_0x2478cb])_0x28dc02[_0x2478cb]=_0x2b65c5 instanceof Array?[]:{

};
ig['merge'](_0x28dc02[_0x2478cb],_0x2b65c5);

}
}return _0x28dc02;

},'ksort':function(_0x5ba2c8){
if(!_0x5ba2c8||'object'!=typeof _0x5ba2c8)return[];
var _0x107925=[],_0x523ecc=[],_0x59020d;
for(_0x59020d in _0x5ba2c8)_0x107925['push'](_0x59020d);
_0x107925['sort']();
for(_0x59020d=0x0;
_0x59020d<_0x107925['length'];
_0x59020d++)_0x523ecc['push'](_0x5ba2c8[_0x107925[_0x59020d]]);
return _0x523ecc;

},'setVendorAttribute':function(_0x27026e,_0x179fe6,_0x22d353){
var _0x103b40=_0x179fe6['charAt'](0x0)['toUpperCase']()+_0x179fe6['substr'](0x1);
_0x27026e[_0x179fe6]='undefined'!==typeof _0x27026e['imageSmoothingEnabled']?_0x27026e['ms'+_0x103b40]=_0x27026e['moz'+_0x103b40]=_0x27026e['o'+_0x103b40]=_0x22d353:_0x27026e['ms'+_0x103b40]=_0x27026e['moz'+_0x103b40]=_0x27026e['webkit'+_0x103b40]=_0x27026e['o'+_0x103b40]=_0x22d353;

},'getVendorAttribute':function(_0x2d13c9,_0x39016f){
var _0x252fb9=_0x39016f['charAt'](0x0)['toUpperCase']()+_0x39016f['substr'](0x1);
return'undefined'!==typeof _0x2d13c9['imageSmoothingEnabled']?_0x2d13c9[_0x39016f]||_0x2d13c9['ms'+_0x252fb9]||_0x2d13c9['moz'+_0x252fb9]||_0x2d13c9['o'+_0x252fb9]:_0x2d13c9[_0x39016f]||_0x2d13c9['ms'+_0x252fb9]||_0x2d13c9['moz'+_0x252fb9]||_0x2d13c9['webkit'+_0x252fb9]||_0x2d13c9['o'+_0x252fb9];

},'normalizeVendorAttribute':function(_0x1057d5,_0x58489b){
var _0xc598d1=ig['getVendorAttribute'](_0x1057d5,_0x58489b);
!_0x1057d5[_0x58489b]&&_0xc598d1&&(_0x1057d5[_0x58489b]=_0xc598d1);

},'getImagePixels':function(_0x299f52,_0x2cc4ea,_0x5d7454,_0x44549d,_0xbcbd5e){
var _0x13f6ae=ig['$new']('canvas');
_0x13f6ae['width']=_0x299f52['width'],_0x13f6ae['height']=_0x299f52['height'];
var _0x350171=_0x13f6ae['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x13f6ae,_0x350171);
var _0x466410=ig['getVendorAttribute'](_0x350171,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x350171,'getImageDataHD');
var _0x1d725c=_0x299f52['width']/_0x466410,_0x17902e=_0x299f52['height']/_0x466410;
return _0x13f6ae['width']=Math['ceil'](_0x1d725c),_0x13f6ae['height']=Math['ceil'](_0x17902e),_0x350171['drawImage'](_0x299f52,0x0,0x0,_0x1d725c,_0x17902e),0x1===_0x466410?_0x350171['getImageData'](_0x2cc4ea,_0x5d7454,_0x44549d,_0xbcbd5e):_0x350171['getImageDataHD'](_0x2cc4ea,_0x5d7454,_0x44549d,_0xbcbd5e);

},'module':function(_0x42079d){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x42079d]&&ig['modules'][_0x42079d]['body'])throw'Module\x20\x27'+_0x42079d+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x42079d,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x42079d]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x396488){
ig['_current']['body']=_0x396488,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x3c5788){
ig['resources']['push'](_0x3c5788);

},'setNocache':function(_0x380e94){
ig['nocache']=_0x380e94?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x16d7ea,_0x3500bb){
ig['modules'][_0x16d7ea]={
'name':_0x16d7ea,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x365106=ig['prefix']+ig['lib']+_0x16d7ea['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x33dc87=ig['$new']('script');
_0x33dc87['type']='text/javascript',_0x33dc87['src']=_0x365106,_0x33dc87['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x33dc87['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x16d7ea+'\x20at\x20'+_0x365106+'\x20required\x20from\x20'+_0x3500bb;

},ig['$']('head')[0x0]['appendChild'](_0x33dc87);

},'_execModules':function(){
for(var _0x1fa00c=!0x1,_0x12d75c=0x0;
_0x12d75c<ig['_loadQueue']['length'];
_0x12d75c++){
for(var _0x39a68b=ig['_loadQueue'][_0x12d75c],_0x22493a=!0x0,_0x1521d7=0x0;
_0x1521d7<_0x39a68b['requires']['length'];
_0x1521d7++){
var _0x7b516d=_0x39a68b['requires'][_0x1521d7];
ig['modules'][_0x7b516d]?ig['modules'][_0x7b516d]['loaded']||(_0x22493a=!0x1):(_0x22493a=!0x1,ig['_loadScript'](_0x7b516d,_0x39a68b['name']));

}_0x22493a&&_0x39a68b['body']&&(ig['_loadQueue']['splice'](_0x12d75c,0x1),_0x39a68b['loaded']=!0x0,_0x39a68b['body'](),_0x1fa00c=!0x0,_0x12d75c--);

}if(_0x1fa00c)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x1fa00c=[];
for(_0x12d75c=0x0;
_0x12d75c<ig['_loadQueue']['length'];
_0x12d75c++){
_0x22493a=[],_0x7b516d=ig['_loadQueue'][_0x12d75c]['requires'];
for(_0x1521d7=0x0;
_0x1521d7<_0x7b516d['length'];
_0x1521d7++)_0x39a68b=ig['modules'][_0x7b516d[_0x1521d7]],(!_0x39a68b||!_0x39a68b['loaded'])&&_0x22493a['push'](_0x7b516d[_0x1521d7]);
_0x1fa00c['push'](ig['_loadQueue'][_0x12d75c]['name']+'\x20(requires:\x20'+_0x22493a['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x1fa00c['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x116f0d['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x116f0d['innerWidth'],'height':_0x116f0d['innerHeight']
},ig['ua']['screen']={
'width':_0x116f0d['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x116f0d['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x116f0d||_0x116f0d['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x116f0d['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x116f0d,'requestAnimationFrame');
if(_0x116f0d['requestAnimationFrame']){
var _0x46759d=0x1,_0x171a02={

};
_0x116f0d['ig']['setAnimation']=function(_0x19175f){
var _0x4b4940=_0x46759d++;
_0x171a02[_0x4b4940]=!0x0;
var _0x4ad00d=function(){
_0x171a02[_0x4b4940]&&(_0x116f0d['requestAnimationFrame'](_0x4ad00d),_0x19175f());

};
return _0x116f0d['requestAnimationFrame'](_0x4ad00d),_0x4b4940;

},_0x116f0d['ig']['clearAnimation']=function(_0xec2858){
delete _0x171a02[_0xec2858];

};

}else _0x116f0d['ig']['setAnimation']=function(_0x419159){
return _0x116f0d['setInterval'](_0x419159,0x3e8/0x3c);

},_0x116f0d['ig']['clearAnimation']=function(_0x4a5ce1){
_0x116f0d['clearInterval'](_0x4a5ce1);

};
var _0x41f15b=!0x1,_0x50a11d=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x574e11=0x0;
_0x116f0d['ig']['Class']=function(){

};
var _0x49576a=function(_0x91fe34){
var _0x3122ed=this['prototype'],_0x346eda={

},_0xbe0e09;
for(_0xbe0e09 in _0x91fe34)'function'==typeof _0x91fe34[_0xbe0e09]&&'function'==typeof _0x3122ed[_0xbe0e09]&&_0x50a11d['test'](_0x91fe34[_0xbe0e09])?(_0x346eda[_0xbe0e09]=_0x3122ed[_0xbe0e09],_0x3122ed[_0xbe0e09]=function(_0x34d79e,_0x20fb7e){
return function(){
var _0x1b0791=this['parent'];
this['parent']=_0x346eda[_0x34d79e];
var _0x19ccd9=_0x20fb7e['apply'](this,arguments);
return this['parent']=_0x1b0791,_0x19ccd9;

};

}(_0xbe0e09,_0x91fe34[_0xbe0e09])):_0x3122ed[_0xbe0e09]=_0x91fe34[_0xbe0e09];

};
_0x116f0d['ig']['Class']['extend']=function(_0x7cbba9){
function _0xfc7a1a(){
if(!_0x41f15b){
if(this['staticInstantiate']){
var _0xd0b0b6=this['staticInstantiate']['apply'](this,arguments);
if(_0xd0b0b6)return _0xd0b0b6;

}for(var _0x514e34 in this)'object'==typeof this[_0x514e34]&&(this[_0x514e34]=ig['copy'](this[_0x514e34]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0xab22ca=this['prototype'];
_0x41f15b=!0x0;
var _0x3881cf=new this();
_0x41f15b=!0x1;
for(var _0x294c41 in _0x7cbba9)_0x3881cf[_0x294c41]='function'==typeof _0x7cbba9[_0x294c41]&&'function'==typeof _0xab22ca[_0x294c41]&&_0x50a11d['test'](_0x7cbba9[_0x294c41])?function(_0x5a9a29,_0x3db92d){
return function(){
var _0x2b5f95=this['parent'];
this['parent']=_0xab22ca[_0x5a9a29];
var _0x817533=_0x3db92d['apply'](this,arguments);
return this['parent']=_0x2b5f95,_0x817533;

};

}(_0x294c41,_0x7cbba9[_0x294c41]):_0x7cbba9[_0x294c41];
return _0xfc7a1a['prototype']=_0x3881cf,_0xfc7a1a['prototype']['constructor']=_0xfc7a1a,_0xfc7a1a['extend']=_0x116f0d['ig']['Class']['extend'],_0xfc7a1a['inject']=_0x49576a,_0xfc7a1a['classId']=_0x3881cf['classId']=++_0x574e11,_0xfc7a1a;

},_0x116f0d['ImpactMixin']&&ig['merge'](ig,_0x116f0d['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x166ac7){
return ig['Image']['cache'][_0x166ac7]||null;

},'init':function(_0x6239bf){
this['path']=_0x6239bf,this['load']();

},'load':function(_0x245d54){
this['loaded']?_0x245d54&&_0x245d54(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x245d54||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0xd1dacc){
var _0x41dd09=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x276f7b=this['width']*_0xd1dacc,_0x5c68b2=this['height']*_0xd1dacc,_0x5be692=ig['$new']('canvas');
_0x5be692['width']=_0x276f7b,_0x5be692['height']=_0x5c68b2;
for(var _0x5a6af0=_0x5be692['getContext']('2d'),_0xd7766e=_0x5a6af0['getImageData'](0x0,0x0,_0x276f7b,_0x5c68b2),_0x1b7127=0x0;
_0x1b7127<_0x5c68b2;
_0x1b7127++)for(var _0x461a3c=0x0;
_0x461a3c<_0x276f7b;
_0x461a3c++){
var _0x4a487a=0x4*(Math['floor'](_0x1b7127/_0xd1dacc)*this['width']+Math['floor'](_0x461a3c/_0xd1dacc)),_0x40f0c9=0x4*(_0x1b7127*_0x276f7b+_0x461a3c);
_0xd7766e['data'][_0x40f0c9]=_0x41dd09['data'][_0x4a487a],_0xd7766e['data'][_0x40f0c9+0x1]=_0x41dd09['data'][_0x4a487a+0x1],_0xd7766e['data'][_0x40f0c9+0x2]=_0x41dd09['data'][_0x4a487a+0x2],_0xd7766e['data'][_0x40f0c9+0x3]=_0x41dd09['data'][_0x4a487a+0x3];

}_0x5a6af0['putImageData'](_0xd7766e,0x0,0x0),this['data']=_0x5be692;

},'draw':function(_0x4dcb75,_0x1c7b04,_0x190b8d,_0x1bb423,_0x10aea5,_0x3e6824){
if(this['loaded']){
var _0x3c02bf=ig['system']['scale'];
_0x10aea5=(_0x10aea5?_0x10aea5:this['width'])*_0x3c02bf,_0x3e6824=(_0x3e6824?_0x3e6824:this['height'])*_0x3c02bf,ig['system']['context']['drawImage'](this['data'],_0x190b8d?_0x190b8d*_0x3c02bf:0x0,_0x1bb423?_0x1bb423*_0x3c02bf:0x0,_0x10aea5,_0x3e6824,ig['system']['getDrawPos'](_0x4dcb75),ig['system']['getDrawPos'](_0x1c7b04),_0x10aea5,_0x3e6824),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x5d3e5b,_0x406c5b,_0x47b7e9,_0x3ba730,_0x5309f6,_0x4ce0bb,_0x4f0d97){
_0x5309f6=_0x5309f6?_0x5309f6:_0x3ba730;
if(this['loaded']&&!(_0x3ba730>this['width']||_0x5309f6>this['height'])){
var _0x37daff=ig['system']['scale'],_0x4edde0=Math['floor'](_0x3ba730*_0x37daff),_0x47afc7=Math['floor'](_0x5309f6*_0x37daff),_0x225847=_0x4ce0bb?-0x1:0x1,_0x662154=_0x4f0d97?-0x1:0x1;
if(_0x4ce0bb||_0x4f0d97)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x225847,_0x662154);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x47b7e9*_0x3ba730)%this['width']*_0x37daff,Math['floor'](_0x47b7e9*_0x3ba730/this['width'])*_0x5309f6*_0x37daff,_0x4edde0,_0x47afc7,ig['system']['getDrawPos'](_0x5d3e5b)*_0x225847-(_0x4ce0bb?_0x4edde0:0x0),ig['system']['getDrawPos'](_0x406c5b)*_0x662154-(_0x4f0d97?_0x47afc7:0x0),_0x4edde0,_0x47afc7),(_0x4ce0bb||_0x4f0d97)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x8ebc0f in ig['Image']['cache'])ig['Image']['cache'][_0x8ebc0f]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x55718d){
this['_loadMetrics'](this['data']),this['parent'](_0x55718d);

},'widthForString':function(_0x192a6b){
if(-0x1!==_0x192a6b['indexOf']('\x0a')){
_0x192a6b=_0x192a6b['split']('\x0a');
for(var _0x400765=0x0,_0x1e9b08=0x0;
_0x1e9b08<_0x192a6b['length'];
_0x1e9b08++)_0x400765=Math['max'](_0x400765,this['_widthForLine'](_0x192a6b[_0x1e9b08]));
return _0x400765;

}return this['_widthForLine'](_0x192a6b);

},'_widthForLine':function(_0x48f197){
for(var _0x18f068=0x0,_0x470c17=0x0;
_0x470c17<_0x48f197['length'];
_0x470c17++)_0x18f068+=this['widthMap'][_0x48f197['charCodeAt'](_0x470c17)-this['firstChar']]+this['letterSpacing'];
return _0x18f068;

},'heightForString':function(_0x7e0c7e){
return _0x7e0c7e['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x31d11a,_0x1d1c28,_0x537ecd,_0x478b0c){
'string'!=typeof _0x31d11a&&(_0x31d11a=_0x31d11a['toString']());
if(-0x1!==_0x31d11a['indexOf']('\x0a')){
_0x31d11a=_0x31d11a['split']('\x0a');
for(var _0x3665f9=this['height']+this['lineSpacing'],_0x16eb2d=0x0;
_0x16eb2d<_0x31d11a['length'];
_0x16eb2d++)this['draw'](_0x31d11a[_0x16eb2d],_0x1d1c28,_0x537ecd+_0x16eb2d*_0x3665f9,_0x478b0c);

}else{
if(_0x478b0c==ig['Font']['ALIGN']['RIGHT']||_0x478b0c==ig['Font']['ALIGN']['CENTER'])_0x16eb2d=this['_widthForLine'](_0x31d11a),_0x1d1c28-=_0x478b0c==ig['Font']['ALIGN']['CENTER']?_0x16eb2d/0x2:_0x16eb2d;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x16eb2d=0x0;
_0x16eb2d<_0x31d11a['length'];
_0x16eb2d++)_0x478b0c=_0x31d11a['charCodeAt'](_0x16eb2d),_0x1d1c28+=this['_drawChar'](_0x478b0c-this['firstChar'],_0x1d1c28,_0x537ecd);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x31d11a['length'];

}
},'_drawChar':function(_0x192b0e,_0x8da307,_0x52067b){
if(!this['loaded']||0x0>_0x192b0e||_0x192b0e>=this['indices']['length'])return 0x0;
var _0x5772c3=ig['system']['scale'],_0x5e7d79=this['widthMap'][_0x192b0e]*_0x5772c3,_0x6fb183=(this['height']-0x2)*_0x5772c3;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x192b0e]*_0x5772c3,0x0,_0x5e7d79,_0x6fb183,ig['system']['getDrawPos'](_0x8da307),ig['system']['getDrawPos'](_0x52067b),_0x5e7d79,_0x6fb183),this['widthMap'][_0x192b0e]+this['letterSpacing'];

},'_loadMetrics':function(_0x3477ba){
this['height']=_0x3477ba['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x265bd1=ig['getImagePixels'](_0x3477ba,0x0,_0x3477ba['height']-0x1,_0x3477ba['width'],0x1),_0x37bce9=0x0,_0x59039d=0x0,_0x52f887=0x0;
_0x52f887<_0x3477ba['width'];
_0x52f887++){
var _0xeae7b1=0x4*_0x52f887+0x3;
0x7f<_0x265bd1['data'][_0xeae7b1]?_0x59039d++:0x80>_0x265bd1['data'][_0xeae7b1]&&_0x59039d&&(this['widthMap']['push'](_0x59039d),this['indices']['push'](_0x52f887-_0x59039d),_0x37bce9++,_0x59039d=0x0);

}this['widthMap']['push'](_0x59039d),this['indices']['push'](_0x52f887-_0x59039d);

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
for(var _0x3490c0=new Audio(),_0x26944f=0x0;
_0x26944f<ig['Sound']['use']['length'];
_0x26944f++){
var _0x7a6bbc=ig['Sound']['use'][_0x26944f];
if(_0x3490c0['canPlayType'](_0x7a6bbc['mime'])){
this['format']=_0x7a6bbc;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x2d900a,_0x2ec4cf,_0x537bcc){
var _0x46f4a1=ig['prefix']+_0x2d900a['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x2d900a]){
if(_0x2ec4cf&&this['clips'][_0x2d900a]['length']<ig['Sound']['channels'])for(_0x2ec4cf=this['clips'][_0x2d900a]['length'];
_0x2ec4cf<ig['Sound']['channels'];
_0x2ec4cf++){
var _0x5292b9=new Audio(_0x46f4a1);
_0x5292b9['load'](),this['clips'][_0x2d900a]['push'](_0x5292b9);

}return this['clips'][_0x2d900a][0x0];

}var _0x502a58=new Audio(_0x46f4a1);
_0x537bcc&&(_0x502a58['addEventListener']('canplaythrough',function _0x92dc77(_0x12910e){
_0x502a58['removeEventListener']('canplaythrough',_0x92dc77,!0x1),_0x537bcc(_0x2d900a,!0x0,_0x12910e);

},!0x1),_0x502a58['addEventListener']('error',function(_0xdf2c3f){
_0x537bcc(_0x2d900a,!0x1,_0xdf2c3f);

},!0x1)),_0x502a58['preload']='auto',_0x502a58['load'](),this['clips'][_0x2d900a]=[_0x502a58];
if(_0x2ec4cf){
for(_0x2ec4cf=0x1;
_0x2ec4cf<ig['Sound']['channels'];
_0x2ec4cf++)_0x5292b9=new Audio(_0x46f4a1),_0x5292b9['load'](),this['clips'][_0x2d900a]['push'](_0x5292b9);

}return _0x502a58;

},'get':function(_0x3516d0){
_0x3516d0=this['clips'][_0x3516d0];
for(var _0x3beebd=0x0,_0x503bda;
_0x503bda=_0x3516d0[_0x3beebd++];
)if(_0x503bda['paused']||_0x503bda['ended'])return _0x503bda['ended']&&(_0x503bda['currentTime']=0x0),_0x503bda;
return _0x3516d0[0x0]['pause'](),_0x3516d0[0x0]['currentTime']=0x0,_0x3516d0[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x168801,_0x69bf50){
if(ig['Sound']['enabled']){
var _0x360922=ig['soundManager']['load'](_0x168801 instanceof ig['Sound']?_0x168801['path']:_0x168801,!0x1);
_0x360922['loop']=this['_loop'],_0x360922['volume']=this['_volume'],_0x360922['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x360922),_0x69bf50&&(this['namedTracks'][_0x69bf50]=_0x360922),this['currentTrack']||(this['currentTrack']=_0x360922);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x11809d){
if(_0x11809d&&this['namedTracks'][_0x11809d])_0x11809d=this['namedTracks'][_0x11809d],_0x11809d!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x11809d);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x55be53){
this['_loop']=_0x55be53;
for(var _0x22a626 in this['tracks'])this['tracks'][_0x22a626]['loop']=_0x55be53;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x5d3a94){
this['_volume']=_0x5d3a94['limit'](0x0,0x1);
for(var _0x38f66e in this['tracks'])this['tracks'][_0x38f66e]['volume']=this['_volume'];

},'fadeOut':function(_0x562ef9){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x562ef9),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x7d73b2=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x7d73b2?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x7d73b2;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x338454,_0x4d9412){
this['path']=_0x338454,this['multiChannel']=!0x1!==_0x4d9412,this['load']();

},'load':function(_0x19e8f9){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x19e8f9):ig['addResource'](this):_0x19e8f9&&_0x19e8f9(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0xe48b22,_0x49d910){
this['gameClass']=_0xe48b22,this['resources']=_0x49d910,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x5a040a=0x0;
_0x5a040a<this['resources']['length'];
_0x5a040a++)this['_unloaded']['push'](this['resources'][_0x5a040a]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x418720=0x0;
_0x418720<this['resources']['length'];
_0x418720++)this['loadResource'](this['resources'][_0x418720]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x27a0e1){
_0x27a0e1['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x292538,_0x258338){
if(_0x258338)this['_unloaded']['erase'](_0x292538);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x292538;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x4cd00a){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x4cd00a||0x0;

},'set':function(_0x53f0fb){
this['target']=_0x53f0fb||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x559d26=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x559d26;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x437c52=Date['now']();
ig['Timer']['time']+=Math['min']((_0x437c52-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x437c52;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x419102,_0x921c45,_0x5822e1,_0x2877c2,_0x3dfcaf){
this['fps']=_0x921c45,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x419102),this['resize'](_0x5822e1,_0x2877c2,_0x3dfcaf),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x34fa2a,_0x40322a,_0x473d40){
this['width']=_0x34fa2a,this['height']=_0x40322a,this['scale']=_0x473d40||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x3f0f27){
this['running']?this['newGameClass']=_0x3f0f27:this['setGameNow'](_0x3f0f27);

},'setGameNow':function(_0x35d970){
ig['game']=new _0x35d970(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x17e053){
if('function'==typeof _0x17e053['run'])this['delegate']=_0x17e053,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x4abcfe){
this['context']['fillStyle']=_0x4abcfe,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x5fcfee){
return Math['round'](_0x5fcfee)*this['scale'];

},'SMOOTH':function(_0x2bf7cd){
return Math['round'](_0x2bf7cd*this['scale']);

},'SUBPIXEL':function(_0x5ce450){
return _0x5ce450*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x2b6220,_0x428dfc){
ig['setVendorAttribute'](_0x428dfc,'imageSmoothingEnabled',!0x1),_0x2b6220['style']['imageRendering']='-moz-crisp-edges',_0x2b6220['style']['imageRendering']='-o-crisp-edges',_0x2b6220['style']['imageRendering']='-webkit-optimize-contrast',_0x2b6220['style']['imageRendering']='crisp-edges',_0x2b6220['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x916b94,_0x3b60f4){
ig['setVendorAttribute'](_0x3b60f4,'imageSmoothingEnabled',!0x0),_0x916b94['style']['imageRendering']='',_0x916b94['style']['msInterpolationMode']='';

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
var _0x179c7e=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('wheel',_0x179c7e,!0x1),ig['system']['canvas']['addEventListener']('mousewheel',_0x179c7e,!0x1),ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x179c7e,!0x1),ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1),ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none');

}
},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1);

},'mousewheel':function(_0x19f8d5){
var _0x1b5a0a=this['bindings'][0x0<(_0x19f8d5['wheelDelta']?_0x19f8d5['wheelDelta']:-0x1*_0x19f8d5['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x1b5a0a&&(this['actions'][_0x1b5a0a]=!0x0,this['presses'][_0x1b5a0a]=!0x0,this['delayedKeyup'][_0x1b5a0a]=!0x0,_0x19f8d5['stopPropagation'](),_0x19f8d5['preventDefault']());

},'mousemove':function(_0x505423){
var _0x5ea313=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5ea313=ig['system']['scale']*(_0x5ea313/ ig['system']['realWidth']),_0x414167={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x414167=ig['system']['canvas']['getBoundingClientRect']()),_0x505423=_0x505423['touches']?_0x505423['touches'][0x0]:_0x505423,this['mouse']['x']=(_0x505423['clientX']-_0x414167['left'])/_0x5ea313,this['mouse']['y']=(_0x505423['clientY']-_0x414167['top'])/_0x5ea313;

},'contextmenu':function(_0x5d288c){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x5d288c['stopPropagation'](),_0x5d288c['preventDefault']());

},'keydown':function(_0xf80b51){
var _0x417d71=_0xf80b51['target']['tagName'];
if(!('INPUT'==_0x417d71||'TEXTAREA'==_0x417d71)){
if(_0x417d71='keydown'==_0xf80b51['type']?_0xf80b51['keyCode']:0x2==_0xf80b51['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0xf80b51['type']||'mousedown'==_0xf80b51['type'])&&this['mousemove'](_0xf80b51),_0x417d71=this['bindings'][_0x417d71])this['actions'][_0x417d71]=!0x0,this['locks'][_0x417d71]||(this['presses'][_0x417d71]=!0x0,this['locks'][_0x417d71]=!0x0),_0xf80b51['stopPropagation'](),_0xf80b51['preventDefault']();

}
},'keyup':function(_0x22f731){
var _0xe5b3a8=_0x22f731['target']['tagName'];
if(!('INPUT'==_0xe5b3a8||'TEXTAREA'==_0xe5b3a8)){
if(_0xe5b3a8=this['bindings']['keyup'==_0x22f731['type']?_0x22f731['keyCode']:0x2==_0x22f731['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0xe5b3a8]=!0x0,_0x22f731['stopPropagation'](),_0x22f731['preventDefault']();

}
},'devicemotion':function(_0x596d6c){
this['accel']=_0x596d6c['accelerationIncludingGravity'];

},'bind':function(_0x26adf3,_0x25faed){
0x0>_0x26adf3?this['initMouse']():0x0<_0x26adf3&&this['initKeyboard'](),this['bindings'][_0x26adf3]=_0x25faed;

},'bindTouch':function(_0x3c2270,_0x2b0299){
var _0x47d04b=ig['$'](_0x3c2270),_0x343073=this;
_0x47d04b['addEventListener']('touchstart',function(_0x4392dc){
_0x343073['touchStart'](_0x4392dc,_0x2b0299);

},!0x1),_0x47d04b['addEventListener']('touchend',function(_0x589cef){
_0x343073['touchEnd'](_0x589cef,_0x2b0299);

},!0x1),_0x47d04b['addEventListener']('MSPointerDown',function(_0x17c92a){
_0x343073['touchStart'](_0x17c92a,_0x2b0299);

},!0x1),_0x47d04b['addEventListener']('MSPointerUp',function(_0x54de9d){
_0x343073['touchEnd'](_0x54de9d,_0x2b0299);

},!0x1);

},'unbind':function(_0x58f309){
this['delayedKeyup'][this['bindings'][_0x58f309]]=!0x0,this['bindings'][_0x58f309]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0xca0d22){
return this['actions'][_0xca0d22];

},'pressed':function(_0x320286){
return this['presses'][_0x320286];

},'released':function(_0x22cff0){
return!!this['delayedKeyup'][_0x22cff0];

},'clearPressed':function(){
for(var _0x43d3d9 in this['delayedKeyup'])this['actions'][_0x43d3d9]=!0x1,this['locks'][_0x43d3d9]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x522ac0,_0x29dc52){
return this['actions'][_0x29dc52]=!0x0,this['presses'][_0x29dc52]=!0x0,_0x522ac0['stopPropagation'](),_0x522ac0['preventDefault'](),!0x1;

},'touchEnd':function(_0x5a8845,_0x3d5ef8){
return this['delayedKeyup'][_0x3d5ef8]=!0x0,_0x5a8845['stopPropagation'](),_0x5a8845['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x3c0c52,_0xedeeb2,_0x270e8a,_0x4ede1e,_0x2c72c9,_0xded4f0,_0x57e468){
ig['system']=new ig['System'](_0x3c0c52,_0x270e8a,_0x4ede1e,_0x2c72c9,_0xded4f0||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x57e468||ig['Loader'])(_0xedeeb2,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x4c0640,_0x262160,_0x8b871b){
this['width']=_0x262160,this['height']=_0x8b871b,this['image']=new ig['Image'](_0x4c0640);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x5cfa02,_0x3be4ce,_0x4325c9,_0x3e42a6){
this['sheet']=_0x5cfa02,this['pivot']={
'x':_0x5cfa02['width']/0x2,'y':_0x5cfa02['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x3be4ce,this['sequence']=_0x4325c9,this['stop']=!!_0x3e42a6,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x877ee4){
this['timer']['set'](this['frameTime']*-_0x877ee4-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0xd5c778=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0xd5c778/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0xd5c778%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x4b1a9c,_0x329480){
var _0x4858a2=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x4b1a9c>ig['system']['width']||_0x329480>ig['system']['height']||(0x0>_0x4b1a9c+_0x4858a2||0x0>_0x329480+_0x4858a2)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x4b1a9c,_0x329480,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x4b1a9c+this['pivot']['x']),ig['system']['getDrawPos'](_0x329480+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x2ff8df,_0x577488,_0x1e6a81){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x2ff8df,this['pos']['y']=this['last']['y']=_0x577488,ig['merge'](this,_0x1e6a81);

},'reset':function(_0x1c8af3,_0x2aabff,_0x4defff){
var _0x2c6d9d=this['constructor']['prototype'];
this['pos']['x']=_0x1c8af3,this['pos']['y']=_0x2aabff,this['last']['x']=_0x1c8af3,this['last']['y']=_0x2aabff,this['vel']['x']=_0x2c6d9d['vel']['x'],this['vel']['y']=_0x2c6d9d['vel']['y'],this['accel']['x']=_0x2c6d9d['accel']['x'],this['accel']['y']=_0x2c6d9d['accel']['y'],this['health']=_0x2c6d9d['health'],this['_killed']=_0x2c6d9d['_killed'],this['standing']=_0x2c6d9d['standing'],this['type']=_0x2c6d9d['type'],this['checkAgainst']=_0x2c6d9d['checkAgainst'],this['collides']=_0x2c6d9d['collides'],ig['merge'](this,_0x4defff);

},'addAnim':function(_0x5f2796,_0x3f3e16,_0x36cd60,_0x457ee5){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x5f2796+'\x20to.';
return _0x3f3e16=new ig['Animation'](this['animSheet'],_0x3f3e16,_0x36cd60,_0x457ee5),this['anims'][_0x5f2796]=_0x3f3e16,this['currentAnim']||(this['currentAnim']=_0x3f3e16),_0x3f3e16;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x15d7ce=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x15d7ce),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x52630c,_0x669a31,_0x5998c2,_0xd3a35b){
return _0x669a31?(_0x52630c+_0x669a31*ig['system']['tick'])['limit'](-_0xd3a35b,_0xd3a35b):_0x5998c2?(_0x669a31=_0x5998c2*ig['system']['tick'],0x0<_0x52630c-_0x669a31?_0x52630c-_0x669a31:0x0>_0x52630c+_0x669a31?_0x52630c+_0x669a31:0x0):_0x52630c['limit'](-_0xd3a35b,_0xd3a35b);

},'handleMovementTrace':function(_0x2ecdc2){
this['standing']=!0x1,_0x2ecdc2['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x2ecdc2['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x2ecdc2['collision']['slope']){
var _0x5df652=_0x2ecdc2['collision']['slope'];
if(0x0<this['bounciness']){
var _0x389fb5=this['vel']['x']*_0x5df652['nx']+this['vel']['y']*_0x5df652['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x5df652['nx']*_0x389fb5)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x5df652['ny']*_0x389fb5)*this['bounciness'];

}else _0x389fb5=(this['vel']['x']*_0x5df652['x']+this['vel']['y']*_0x5df652['y'])/(_0x5df652['x']*_0x5df652['x']+_0x5df652['y']*_0x5df652['y']),this['vel']['x']=_0x5df652['x']*_0x389fb5,this['vel']['y']=_0x5df652['y']*_0x389fb5,_0x5df652=Math['atan2'](_0x5df652['x'],_0x5df652['y']),_0x5df652>this['slopeStanding']['min']&&_0x5df652<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x2ecdc2['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x2d04ea){
this['health']-=_0x2d04ea,0x0>=this['health']&&this['kill']();

},'touches':function(_0x5e32f5){
return!(this['pos']['x']>=_0x5e32f5['pos']['x']+_0x5e32f5['size']['x']||this['pos']['x']+this['size']['x']<=_0x5e32f5['pos']['x']||this['pos']['y']>=_0x5e32f5['pos']['y']+_0x5e32f5['size']['y']||this['pos']['y']+this['size']['y']<=_0x5e32f5['pos']['y']);

},'distanceTo':function(_0x2d04c8){
var _0x3a6fbf=this['pos']['x']+this['size']['x']/0x2-(_0x2d04c8['pos']['x']+_0x2d04c8['size']['x']/0x2);
return _0x2d04c8=this['pos']['y']+this['size']['y']/0x2-(_0x2d04c8['pos']['y']+_0x2d04c8['size']['y']/0x2),Math['sqrt'](_0x3a6fbf*_0x3a6fbf+_0x2d04c8*_0x2d04c8);

},'angleTo':function(_0x236244){
return Math['atan2'](_0x236244['pos']['y']+_0x236244['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x236244['pos']['x']+_0x236244['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x193f19,_0x4ee946){
_0x193f19['checkAgainst']&_0x4ee946['type']&&_0x193f19['check'](_0x4ee946),_0x4ee946['checkAgainst']&_0x193f19['type']&&_0x4ee946['check'](_0x193f19),_0x193f19['collides']&&_0x4ee946['collides']&&_0x193f19['collides']+_0x4ee946['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x193f19,_0x4ee946);

},ig['Entity']['solveCollision']=function(_0x2f51ad,_0x507f57){
var _0x1e8d5c=null;
if(_0x2f51ad['collides']==ig['Entity']['COLLIDES']['LITE']||_0x507f57['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x1e8d5c=_0x2f51ad;
else{
if(_0x507f57['collides']==ig['Entity']['COLLIDES']['LITE']||_0x2f51ad['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x1e8d5c=_0x507f57;

}_0x2f51ad['last']['x']+_0x2f51ad['size']['x']>_0x507f57['last']['x']&&_0x2f51ad['last']['x']<_0x507f57['last']['x']+_0x507f57['size']['x']?(_0x2f51ad['last']['y']<_0x507f57['last']['y']?ig['Entity']['seperateOnYAxis'](_0x2f51ad,_0x507f57,_0x1e8d5c):ig['Entity']['seperateOnYAxis'](_0x507f57,_0x2f51ad,_0x1e8d5c),_0x2f51ad['collideWith'](_0x507f57,'y'),_0x507f57['collideWith'](_0x2f51ad,'y')):_0x2f51ad['last']['y']+_0x2f51ad['size']['y']>_0x507f57['last']['y']&&_0x2f51ad['last']['y']<_0x507f57['last']['y']+_0x507f57['size']['y']&&(_0x2f51ad['last']['x']<_0x507f57['last']['x']?ig['Entity']['seperateOnXAxis'](_0x2f51ad,_0x507f57,_0x1e8d5c):ig['Entity']['seperateOnXAxis'](_0x507f57,_0x2f51ad,_0x1e8d5c),_0x2f51ad['collideWith'](_0x507f57,'x'),_0x507f57['collideWith'](_0x2f51ad,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x16ae1b,_0xa01580,_0x33e43){
var _0x17a1f2=_0x16ae1b['pos']['x']+_0x16ae1b['size']['x']-_0xa01580['pos']['x'];
_0x33e43?(_0x33e43['vel']['x']=-_0x33e43['vel']['x']*_0x33e43['bounciness']+(_0x16ae1b===_0x33e43?_0xa01580:_0x16ae1b)['vel']['x'],_0xa01580=ig['game']['collisionMap']['trace'](_0x33e43['pos']['x'],_0x33e43['pos']['y'],_0x33e43==_0x16ae1b?-_0x17a1f2:_0x17a1f2,0x0,_0x33e43['size']['x'],_0x33e43['size']['y']),_0x33e43['pos']['x']=_0xa01580['pos']['x']):(_0x33e43=(_0x16ae1b['vel']['x']-_0xa01580['vel']['x'])/0x2,_0x16ae1b['vel']['x']=-_0x33e43,_0xa01580['vel']['x']=_0x33e43,_0x33e43=ig['game']['collisionMap']['trace'](_0x16ae1b['pos']['x'],_0x16ae1b['pos']['y'],-_0x17a1f2/0x2,0x0,_0x16ae1b['size']['x'],_0x16ae1b['size']['y']),_0x16ae1b['pos']['x']=Math['floor'](_0x33e43['pos']['x']),_0x16ae1b=ig['game']['collisionMap']['trace'](_0xa01580['pos']['x'],_0xa01580['pos']['y'],_0x17a1f2/0x2,0x0,_0xa01580['size']['x'],_0xa01580['size']['y']),_0xa01580['pos']['x']=Math['ceil'](_0x16ae1b['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0xe14ea3,_0x4dfcc6,_0x32ef2c){
var _0x1e48d2=_0xe14ea3['pos']['y']+_0xe14ea3['size']['y']-_0x4dfcc6['pos']['y'];
if(_0x32ef2c){
_0x4dfcc6=_0xe14ea3===_0x32ef2c?_0x4dfcc6:_0xe14ea3,_0x32ef2c['vel']['y']=-_0x32ef2c['vel']['y']*_0x32ef2c['bounciness']+_0x4dfcc6['vel']['y'];
var _0x2bffd9=0x0;
_0x32ef2c==_0xe14ea3&&Math['abs'](_0x32ef2c['vel']['y']-_0x4dfcc6['vel']['y'])<_0x32ef2c['minBounceVelocity']&&(_0x32ef2c['standing']=!0x0,_0x2bffd9=_0x4dfcc6['vel']['x']*ig['system']['tick']),_0xe14ea3=ig['game']['collisionMap']['trace'](_0x32ef2c['pos']['x'],_0x32ef2c['pos']['y'],_0x2bffd9,_0x32ef2c==_0xe14ea3?-_0x1e48d2:_0x1e48d2,_0x32ef2c['size']['x'],_0x32ef2c['size']['y']),_0x32ef2c['pos']['y']=_0xe14ea3['pos']['y'],_0x32ef2c['pos']['x']=_0xe14ea3['pos']['x'];

}else ig['game']['gravity']&&(_0x4dfcc6['standing']||0x0<_0xe14ea3['vel']['y'])?(_0x32ef2c=ig['game']['collisionMap']['trace'](_0xe14ea3['pos']['x'],_0xe14ea3['pos']['y'],0x0,-(_0xe14ea3['pos']['y']+_0xe14ea3['size']['y']-_0x4dfcc6['pos']['y']),_0xe14ea3['size']['x'],_0xe14ea3['size']['y']),_0xe14ea3['pos']['y']=_0x32ef2c['pos']['y'],0x0<_0xe14ea3['bounciness']&&_0xe14ea3['vel']['y']>_0xe14ea3['minBounceVelocity']?_0xe14ea3['vel']['y']*=-_0xe14ea3['bounciness']:(_0xe14ea3['standing']=!0x0,_0xe14ea3['vel']['y']=0x0)):(_0x32ef2c=(_0xe14ea3['vel']['y']-_0x4dfcc6['vel']['y'])/0x2,_0xe14ea3['vel']['y']=-_0x32ef2c,_0x4dfcc6['vel']['y']=_0x32ef2c,_0x2bffd9=_0x4dfcc6['vel']['x']*ig['system']['tick'],_0x32ef2c=ig['game']['collisionMap']['trace'](_0xe14ea3['pos']['x'],_0xe14ea3['pos']['y'],_0x2bffd9,-_0x1e48d2/0x2,_0xe14ea3['size']['x'],_0xe14ea3['size']['y']),_0xe14ea3['pos']['y']=_0x32ef2c['pos']['y'],_0xe14ea3=ig['game']['collisionMap']['trace'](_0x4dfcc6['pos']['x'],_0x4dfcc6['pos']['y'],0x0,_0x1e48d2/0x2,_0x4dfcc6['size']['x'],_0x4dfcc6['size']['y']),_0x4dfcc6['pos']['y']=_0xe14ea3['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x3485ca,_0xda17c){
this['tilesize']=_0x3485ca,this['data']=_0xda17c,this['height']=_0xda17c['length'],this['width']=_0xda17c[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x4ab8cd,_0x4e0ac7){
var _0xaf9a77=Math['floor'](_0x4ab8cd/this['tilesize']),_0x3ac9e3=Math['floor'](_0x4e0ac7/this['tilesize']);
return 0x0<=_0xaf9a77&&_0xaf9a77<this['width']&&0x0<=_0x3ac9e3&&_0x3ac9e3<this['height']?this['data'][_0x3ac9e3][_0xaf9a77]:0x0;

},'setTile':function(_0x3b5cfe,_0x5f0160,_0xb60469){
_0x3b5cfe=Math['floor'](_0x3b5cfe/this['tilesize']),_0x5f0160=Math['floor'](_0x5f0160/this['tilesize']),0x0<=_0x3b5cfe&&_0x3b5cfe<this['width']&&0x0<=_0x5f0160&&_0x5f0160<this['height']&&(this['data'][_0x5f0160][_0x3b5cfe]=_0xb60469);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x45be11,_0x9d142d,_0x45a656){
this['parent'](_0x45be11,_0x9d142d),this['tiledef']=_0x45a656||ig['CollisionMap']['defaultTileDef'];
for(var _0x5b11ec in this['tiledef'])_0x5b11ec|0x0>this['lastSlope']&&(this['lastSlope']=_0x5b11ec|0x0);

},'trace':function(_0x15540f,_0x1adcd9,_0x3d9781,_0x1b7dbd,_0x3585f4,_0x3dd6fe){
var _0x42cef1={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x15540f,'y':_0x1adcd9
},'tile':{
'x':0x0,'y':0x0
}
},_0x3e8a29=Math['ceil'](Math['max'](Math['abs'](_0x3d9781),Math['abs'](_0x1b7dbd))/this['tilesize']);
if(0x1<_0x3e8a29){
for(var _0x1813b7=_0x3d9781/_0x3e8a29,_0xff40cc=_0x1b7dbd/_0x3e8a29,_0x55d6cf=0x0;
_0x55d6cf<_0x3e8a29&&(_0x1813b7||_0xff40cc)&&!(this['_traceStep'](_0x42cef1,_0x15540f,_0x1adcd9,_0x1813b7,_0xff40cc,_0x3585f4,_0x3dd6fe,_0x3d9781,_0x1b7dbd,_0x55d6cf),_0x15540f=_0x42cef1['pos']['x'],_0x1adcd9=_0x42cef1['pos']['y'],_0x42cef1['collision']['x']&&(_0x3d9781=_0x1813b7=0x0),_0x42cef1['collision']['y']&&(_0x1b7dbd=_0xff40cc=0x0),_0x42cef1['collision']['slope']);
_0x55d6cf++);

}else this['_traceStep'](_0x42cef1,_0x15540f,_0x1adcd9,_0x3d9781,_0x1b7dbd,_0x3585f4,_0x3dd6fe,_0x3d9781,_0x1b7dbd,0x0);
return _0x42cef1;

},'_traceStep':function(_0x1f7b50,_0x12ff6d,_0x2b7619,_0x5c93e2,_0x1ee9c5,_0x43b148,_0x31aba3,_0x5c74b9,_0x1ff543,_0x19c244){
_0x1f7b50['pos']['x']+=_0x5c93e2,_0x1f7b50['pos']['y']+=_0x1ee9c5;
var _0x4067a4=0x0;
if(_0x5c93e2){
var _0x3fd072=0x0<_0x5c93e2?_0x43b148:0x0,_0x1f7e80=0x0>_0x5c93e2?this['tilesize']:0x0,_0x4067a4=Math['max'](Math['floor'](_0x2b7619/this['tilesize']),0x0),_0x1bf451=Math['min'](Math['ceil']((_0x2b7619+_0x31aba3)/this['tilesize']),this['height']);
_0x5c93e2=Math['floor']((_0x1f7b50['pos']['x']+_0x3fd072)/this['tilesize']);
var _0x1bbae2=Math['floor']((_0x12ff6d+_0x3fd072)/this['tilesize']);
if(0x0<_0x19c244||_0x5c93e2==_0x1bbae2||0x0>_0x1bbae2||_0x1bbae2>=this['width'])_0x1bbae2=-0x1;
if(0x0<=_0x5c93e2&&_0x5c93e2<this['width']){
for(var _0x71a217=_0x4067a4;
_0x71a217<_0x1bf451&&!(-0x1!=_0x1bbae2&&(_0x4067a4=this['data'][_0x71a217][_0x1bbae2],0x1<_0x4067a4&&_0x4067a4<=this['lastSlope']&&this['_checkTileDef'](_0x1f7b50,_0x4067a4,_0x12ff6d,_0x2b7619,_0x5c74b9,_0x1ff543,_0x43b148,_0x31aba3,_0x1bbae2,_0x71a217)));
_0x71a217++)if(_0x4067a4=this['data'][_0x71a217][_0x5c93e2],0x1==_0x4067a4||_0x4067a4>this['lastSlope']||0x1<_0x4067a4&&this['_checkTileDef'](_0x1f7b50,_0x4067a4,_0x12ff6d,_0x2b7619,_0x5c74b9,_0x1ff543,_0x43b148,_0x31aba3,_0x5c93e2,_0x71a217)){
if(0x1<_0x4067a4&&_0x4067a4<=this['lastSlope']&&_0x1f7b50['collision']['slope'])break;
_0x1f7b50['collision']['x']=!0x0,_0x1f7b50['tile']['x']=_0x4067a4,_0x12ff6d=_0x1f7b50['pos']['x']=_0x5c93e2*this['tilesize']-_0x3fd072+_0x1f7e80,_0x5c74b9=0x0;
break;

}
}
}if(_0x1ee9c5){
_0x3fd072=0x0<_0x1ee9c5?_0x31aba3:0x0,_0x1ee9c5=0x0>_0x1ee9c5?this['tilesize']:0x0,_0x4067a4=Math['max'](Math['floor'](_0x1f7b50['pos']['x']/this['tilesize']),0x0),_0x1f7e80=Math['min'](Math['ceil']((_0x1f7b50['pos']['x']+_0x43b148)/this['tilesize']),this['width']),_0x71a217=Math['floor']((_0x1f7b50['pos']['y']+_0x3fd072)/this['tilesize']),_0x1bf451=Math['floor']((_0x2b7619+_0x3fd072)/this['tilesize']);
if(0x0<_0x19c244||_0x71a217==_0x1bf451||0x0>_0x1bf451||_0x1bf451>=this['height'])_0x1bf451=-0x1;
if(0x0<=_0x71a217&&_0x71a217<this['height']){
for(_0x5c93e2=_0x4067a4;
_0x5c93e2<_0x1f7e80&&!(-0x1!=_0x1bf451&&(_0x4067a4=this['data'][_0x1bf451][_0x5c93e2],0x1<_0x4067a4&&_0x4067a4<=this['lastSlope']&&this['_checkTileDef'](_0x1f7b50,_0x4067a4,_0x12ff6d,_0x2b7619,_0x5c74b9,_0x1ff543,_0x43b148,_0x31aba3,_0x5c93e2,_0x1bf451)));
_0x5c93e2++)if(_0x4067a4=this['data'][_0x71a217][_0x5c93e2],0x1==_0x4067a4||_0x4067a4>this['lastSlope']||0x1<_0x4067a4&&this['_checkTileDef'](_0x1f7b50,_0x4067a4,_0x12ff6d,_0x2b7619,_0x5c74b9,_0x1ff543,_0x43b148,_0x31aba3,_0x5c93e2,_0x71a217)){
if(0x1<_0x4067a4&&_0x4067a4<=this['lastSlope']&&_0x1f7b50['collision']['slope'])break;
_0x1f7b50['collision']['y']=!0x0,_0x1f7b50['tile']['y']=_0x4067a4,_0x1f7b50['pos']['y']=_0x71a217*this['tilesize']-_0x3fd072+_0x1ee9c5;
break;

}
}
}
},'_checkTileDef':function(_0x489c50,_0x4da9cd,_0x5861f3,_0x326371,_0xb41989,_0x4150d0,_0x44d122,_0x205bdb,_0x2230fe,_0x5d5017){
var _0x523c5b=this['tiledef'][_0x4da9cd];
if(!_0x523c5b)return!0x1;
_0x4da9cd=(_0x523c5b[0x2]-_0x523c5b[0x0])*this['tilesize'];
var _0x284bc7=(_0x523c5b[0x3]-_0x523c5b[0x1])*this['tilesize'],_0x5e3ce6=_0x523c5b[0x4];
_0x44d122=_0x5861f3+_0xb41989+(0x0>_0x284bc7?_0x44d122:0x0)-(_0x2230fe+_0x523c5b[0x0])*this['tilesize'],_0x205bdb=_0x326371+_0x4150d0+(0x0<_0x4da9cd?_0x205bdb:0x0)-(_0x5d5017+_0x523c5b[0x1])*this['tilesize'];
if(0x0<_0x4da9cd*_0x205bdb-_0x284bc7*_0x44d122){
if(0x0>_0xb41989*-_0x284bc7+_0x4150d0*_0x4da9cd)return _0x5e3ce6;
_0x2230fe=Math['sqrt'](_0x4da9cd*_0x4da9cd+_0x284bc7*_0x284bc7),_0x5d5017=_0x284bc7/_0x2230fe,_0x2230fe=-_0x4da9cd/_0x2230fe;
var _0xa03b7b=_0x44d122*_0x5d5017+_0x205bdb*_0x2230fe,_0x523c5b=_0x5d5017*_0xa03b7b,_0xa03b7b=_0x2230fe*_0xa03b7b;
if(_0x523c5b*_0x523c5b+_0xa03b7b*_0xa03b7b>=_0xb41989*_0xb41989+_0x4150d0*_0x4150d0)return _0x5e3ce6||0.5>_0x4da9cd*(_0x205bdb-_0x4150d0)-_0x284bc7*(_0x44d122-_0xb41989);
return _0x489c50['pos']['x']=_0x5861f3+_0xb41989-_0x523c5b,_0x489c50['pos']['y']=_0x326371+_0x4150d0-_0xa03b7b,_0x489c50['collision']['slope']={
'x':_0x4da9cd,'y':_0x284bc7,'nx':_0x5d5017,'ny':_0x2230fe
},!0x0;

}return!0x1;

}
});
var _0x55f013=0x1/0x3,_0x5f4bd7=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x5f4bd7,!0x0],0x6:[0x0,_0x5f4bd7,0x1,_0x55f013,!0x0],0x7:[0x0,_0x55f013,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x5f4bd7,0x1,0x1,0x0,!0x0],0x2b:[_0x55f013,0x1,_0x5f4bd7,0x0,!0x0],0x36:[0x0,0x1,_0x55f013,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x55f013,!0x0],0x1c:[0x0,_0x55f013,0x1,_0x5f4bd7,!0x0],0x1d:[0x0,_0x5f4bd7,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x55f013,0x1,!0x0],0x2c:[_0x55f013,0x0,_0x5f4bd7,0x1,!0x0],0x37:[_0x5f4bd7,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x55f013,0x0,0x0,!0x0],0x11:[0x1,_0x5f4bd7,0x0,_0x55f013,!0x0],0x12:[0x1,0x1,0x0,_0x5f4bd7,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x55f013,0x1,0x0,0x0,!0x0],0x29:[_0x5f4bd7,0x1,_0x55f013,0x0,!0x0],0x34:[0x1,0x1,_0x5f4bd7,0x0,!0x0],0x26:[0x1,_0x5f4bd7,0x0,0x1,!0x0],0x27:[0x1,_0x55f013,0x0,_0x5f4bd7,!0x0],0x28:[0x1,0x0,0x0,_0x55f013,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x5f4bd7,0x1,!0x0],0x2a:[_0x5f4bd7,0x0,_0x55f013,0x1,!0x0],0x35:[_0x55f013,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x2ec1a0,_0x11d89a,_0x558d3b,_0x1ad3ab){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x2ec1a0+_0x558d3b,'y':_0x11d89a+_0x1ad3ab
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

},'init':function(_0x3e7bd2,_0x3bb6eb,_0x2da5f1){
this['parent'](_0x3e7bd2,_0x3bb6eb),this['setTileset'](_0x2da5f1);

},'setTileset':function(_0x398fd4){
this['tilesetName']=_0x398fd4 instanceof ig['Image']?_0x398fd4['path']:_0x398fd4,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x10d46f,_0xd5e777){
this['scroll']['x']=_0x10d46f/this['distance'],this['scroll']['y']=_0xd5e777/this['distance'];

},'preRenderMapToChunks':function(){
var _0x29f9b5=this['width']*this['tilesize']*ig['system']['scale'],_0x4cfabd=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x29f9b5,_0x4cfabd),this['chunkSize']);
var _0x33c1cd=Math['ceil'](_0x29f9b5/this['chunkSize']),_0xdd0037=Math['ceil'](_0x4cfabd/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x7cbb9f=0x0;
_0x7cbb9f<_0xdd0037;
_0x7cbb9f++){
this['preRenderedChunks'][_0x7cbb9f]=[];
for(var _0x2c9e3d=0x0;
_0x2c9e3d<_0x33c1cd;
_0x2c9e3d++)this['preRenderedChunks'][_0x7cbb9f][_0x2c9e3d]=this['preRenderChunk'](_0x2c9e3d,_0x7cbb9f,_0x2c9e3d==_0x33c1cd-0x1?_0x29f9b5-_0x2c9e3d*this['chunkSize']:this['chunkSize'],_0x7cbb9f==_0xdd0037-0x1?_0x4cfabd-_0x7cbb9f*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x252237,_0x37b8ab,_0x3b7459,_0x550a6b){
var _0x4d7bda=_0x3b7459/this['tilesize']/ ig['system']['scale']+0x1,_0xe11975=_0x550a6b/this['tilesize']/ ig['system']['scale']+0x1,_0x3ad9c2=_0x252237*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x2c93ad=_0x37b8ab*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x252237=Math['floor'](_0x252237*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0x37b8ab=Math['floor'](_0x37b8ab*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x3def1d=ig['$new']('canvas');
_0x3def1d['width']=_0x3b7459,_0x3def1d['height']=_0x550a6b,_0x3def1d['retinaResolutionEnabled']=!0x1,_0x550a6b=_0x3def1d['getContext']('2d'),ig['System']['scaleMode'](_0x3def1d,_0x550a6b),_0x3b7459=ig['system']['context'],ig['system']['context']=_0x550a6b;
for(_0x550a6b=0x0;
_0x550a6b<_0x4d7bda;
_0x550a6b++)for(var _0x160bb1=0x0;
_0x160bb1<_0xe11975;
_0x160bb1++)if(_0x550a6b+_0x252237<this['width']&&_0x160bb1+_0x37b8ab<this['height']){
var _0x1e6493=this['data'][_0x160bb1+_0x37b8ab][_0x550a6b+_0x252237];
_0x1e6493&&this['tiles']['drawTile'](_0x550a6b*this['tilesize']-_0x3ad9c2,_0x160bb1*this['tilesize']-_0x2c93ad,_0x1e6493-0x1,this['tilesize']);

}return ig['system']['context']=_0x3b7459,_0x3def1d;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x5b6abb=ig['system']['getDrawPos'](this['scroll']['x']),_0x26fb26=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x85746c=this['width']*this['tilesize']*ig['system']['scale'],_0x5b6abb=(_0x5b6abb%_0x85746c+_0x85746c)%_0x85746c,_0x85746c=this['height']*this['tilesize']*ig['system']['scale'],_0x26fb26=(_0x26fb26%_0x85746c+_0x85746c)%_0x85746c;
var _0x85746c=Math['max'](Math['floor'](_0x5b6abb/this['chunkSize']),0x0),_0x409ca6=Math['max'](Math['floor'](_0x26fb26/this['chunkSize']),0x0),_0x1f1ee9=Math['ceil']((_0x5b6abb+ig['system']['realWidth'])/this['chunkSize']),_0x3cf8a3=Math['ceil']((_0x26fb26+ig['system']['realHeight'])/this['chunkSize']),_0x35f07b=this['preRenderedChunks'][0x0]['length'],_0x5376c6=this['preRenderedChunks']['length'];
this['repeat']||(_0x1f1ee9=Math['min'](_0x1f1ee9,_0x35f07b),_0x3cf8a3=Math['min'](_0x3cf8a3,_0x5376c6));
for(var _0x2bc10c=0x0;
_0x409ca6<_0x3cf8a3;
_0x409ca6++){
for(var _0x3f69fb=0x0,_0x1b2483=_0x85746c;
_0x1b2483<_0x1f1ee9;
_0x1b2483++){
var _0x4e383f=this['preRenderedChunks'][_0x409ca6%_0x5376c6][_0x1b2483%_0x35f07b],_0x392dd8=-_0x5b6abb+_0x1b2483*this['chunkSize']-_0x3f69fb,_0x3c9b46=-_0x26fb26+_0x409ca6*this['chunkSize']-_0x2bc10c;
ig['system']['context']['drawImage'](_0x4e383f,_0x392dd8,_0x3c9b46),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x392dd8,_0x3c9b46,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x4e383f['width']<this['chunkSize']&&_0x392dd8+_0x4e383f['width']<ig['system']['realWidth']&&(_0x3f69fb+=this['chunkSize']-_0x4e383f['width'],_0x1f1ee9++);

}this['repeat']&&_0x4e383f['height']<this['chunkSize']&&_0x3c9b46+_0x4e383f['height']<ig['system']['realHeight']&&(_0x2bc10c+=this['chunkSize']-_0x4e383f['height'],_0x3cf8a3++);

}
},'drawTiled':function(){
for(var _0x572b6a=0x0,_0x56bce5=null,_0x52731f=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x54c10c=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x579995=this['scroll']['x']%this['tilesize'],_0x3715a3=this['scroll']['y']%this['tilesize'],_0x90ce7e=-_0x579995-this['tilesize'],_0x579995=ig['system']['width']+this['tilesize']-_0x579995,_0x158545=ig['system']['height']+this['tilesize']-_0x3715a3,_0x1b21ab=-0x1,_0x3715a3=-_0x3715a3-this['tilesize'];
_0x3715a3<_0x158545;
_0x1b21ab++,_0x3715a3+=this['tilesize']){
var _0x36775b=_0x1b21ab+_0x54c10c;
if(_0x36775b>=this['height']||0x0>_0x36775b){
if(!this['repeat'])continue;
_0x36775b=(_0x36775b%this['height']+this['height'])%this['height'];

}for(var _0x3def2f=-0x1,_0x5466a3=_0x90ce7e;
_0x5466a3<_0x579995;
_0x3def2f++,_0x5466a3+=this['tilesize']){
_0x572b6a=_0x3def2f+_0x52731f;
if(_0x572b6a>=this['width']||0x0>_0x572b6a){
if(!this['repeat'])continue;
_0x572b6a=(_0x572b6a%this['width']+this['width'])%this['width'];

}if(_0x572b6a=this['data'][_0x36775b][_0x572b6a])(_0x56bce5=this['anims'][_0x572b6a-0x1])?_0x56bce5['draw'](_0x5466a3,_0x3715a3):this['tiles']['drawTile'](_0x5466a3,_0x3715a3,_0x572b6a-0x1,this['tilesize']);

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

},'loadLevel':function(_0x441f2b){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x5119aa=0x0;
_0x5119aa<_0x441f2b['entities']['length'];
_0x5119aa++){
var _0x49be31=_0x441f2b['entities'][_0x5119aa];
this['spawnEntity'](_0x49be31['type'],_0x49be31['x'],_0x49be31['y'],_0x49be31['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x5119aa=0x0;
_0x5119aa<_0x441f2b['layer']['length'];
_0x5119aa++)if(_0x49be31=_0x441f2b['layer'][_0x5119aa],'collision'==_0x49be31['name'])this['collisionMap']=new ig['CollisionMap'](_0x49be31['tilesize'],_0x49be31['data']);
else{
var _0x64de3d=new ig['BackgroundMap'](_0x49be31['tilesize'],_0x49be31['data'],_0x49be31['tilesetName']);
_0x64de3d['anims']=this['backgroundAnims'][_0x49be31['tilesetName']]||{

},_0x64de3d['repeat']=_0x49be31['repeat'],_0x64de3d['distance']=_0x49be31['distance'],_0x64de3d['foreground']=!!_0x49be31['foreground'],_0x64de3d['preRender']=!!_0x49be31['preRender'],_0x64de3d['name']=_0x49be31['name'],this['backgroundMaps']['push'](_0x64de3d);

}for(_0x5119aa=0x0;
_0x5119aa<this['entities']['length'];
_0x5119aa++)this['entities'][_0x5119aa]['ready']();

},'loadLevelDeferred':function(_0x46d5c8){
this['_levelToLoad']=_0x46d5c8;

},'getMapByName':function(_0x15c0bf){
if('collision'==_0x15c0bf)return this['collisionMap'];
for(var _0x6b5f0e=0x0;
_0x6b5f0e<this['backgroundMaps']['length'];
_0x6b5f0e++)if(this['backgroundMaps'][_0x6b5f0e]['name']==_0x15c0bf)return this['backgroundMaps'][_0x6b5f0e];
return null;

},'getEntityByName':function(_0xa6842a){
return this['namedEntities'][_0xa6842a];

},'getEntitiesByType':function(_0x1651d0){
_0x1651d0='string'===typeof _0x1651d0?ig['global'][_0x1651d0]:_0x1651d0;
for(var _0x4db32b=[],_0x43db4d=0x0;
_0x43db4d<this['entities']['length'];
_0x43db4d++){
var _0x262023=this['entities'][_0x43db4d];
_0x262023 instanceof _0x1651d0&&!_0x262023['_killed']&&_0x4db32b['push'](_0x262023);

}return _0x4db32b;

},'spawnEntity':function(_0x1a8844,_0x10f90b,_0x2cb6bd,_0x4a4cb0){
var _0x3b3964='string'===typeof _0x1a8844?ig['global'][_0x1a8844]:_0x1a8844;
if(!_0x3b3964)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x1a8844;
return _0x1a8844=new _0x3b3964(_0x10f90b,_0x2cb6bd,_0x4a4cb0||{

}),this['entities']['push'](_0x1a8844),_0x1a8844['name']&&(this['namedEntities'][_0x1a8844['name']]=_0x1a8844),_0x1a8844;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x23632e){
_0x23632e['name']&&delete this['namedEntities'][_0x23632e['name']],_0x23632e['_killed']=!0x0,_0x23632e['type']=ig['Entity']['TYPE']['NONE'],_0x23632e['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x23632e['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x23632e);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x20fb22=0x0;
_0x20fb22<this['_deferredKill']['length'];
_0x20fb22++)this['_deferredKill'][_0x20fb22]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x20fb22]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x599cc1 in this['backgroundAnims']){
var _0x20fb22=this['backgroundAnims'][_0x599cc1],_0xa5d290;
for(_0xa5d290 in _0x20fb22)_0x20fb22[_0xa5d290]['update']();

}
},'updateEntities':function(){
for(var _0x3f51cb=0x0;
_0x3f51cb<this['entities']['length'];
_0x3f51cb++){
var _0x22c9cb=this['entities'][_0x3f51cb];
_0x22c9cb['_killed']||_0x22c9cb['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x3ae802;
for(_0x3ae802=0x0;
_0x3ae802<this['backgroundMaps']['length'];
_0x3ae802++){
var _0x4a48c5=this['backgroundMaps'][_0x3ae802];
if(_0x4a48c5['foreground'])break;
_0x4a48c5['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x4a48c5['draw']();

}this['drawEntities']();
for(_0x3ae802;
_0x3ae802<this['backgroundMaps']['length'];
_0x3ae802++)_0x4a48c5=this['backgroundMaps'][_0x3ae802],_0x4a48c5['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x4a48c5['draw']();

},'drawEntities':function(){
for(var _0x166e3e=0x0;
_0x166e3e<this['entities']['length'];
_0x166e3e++)this['entities'][_0x166e3e]['draw']();

},'checkEntities':function(){
for(var _0x5700e4={

},_0x33d8bc=0x0;
_0x33d8bc<this['entities']['length'];
_0x33d8bc++){
var _0xc03770=this['entities'][_0x33d8bc];
if(!(_0xc03770['type']==ig['Entity']['TYPE']['NONE']&&_0xc03770['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0xc03770['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x4d680f={

},_0x23188e=Math['floor'](_0xc03770['pos']['y']/this['cellSize']),_0x95f649=Math['floor']((_0xc03770['pos']['x']+_0xc03770['size']['x'])/this['cellSize'])+0x1,_0x217057=Math['floor']((_0xc03770['pos']['y']+_0xc03770['size']['y'])/this['cellSize'])+0x1,_0x3fa72e=Math['floor'](_0xc03770['pos']['x']/this['cellSize']);
_0x3fa72e<_0x95f649;
_0x3fa72e++)for(var _0x395a63=_0x23188e;
_0x395a63<_0x217057;
_0x395a63++)if(_0x5700e4[_0x3fa72e]){
if(_0x5700e4[_0x3fa72e][_0x395a63]){
for(var _0xb5d64b=_0x5700e4[_0x3fa72e][_0x395a63],_0x401a6d=0x0;
_0x401a6d<_0xb5d64b['length'];
_0x401a6d++)_0xc03770['touches'](_0xb5d64b[_0x401a6d])&&!_0x4d680f[_0xb5d64b[_0x401a6d]['id']]&&(_0x4d680f[_0xb5d64b[_0x401a6d]['id']]=!0x0,ig['Entity']['checkPair'](_0xc03770,_0xb5d64b[_0x401a6d]));
_0xb5d64b['push'](_0xc03770);

}else _0x5700e4[_0x3fa72e][_0x395a63]=[_0xc03770];

}else _0x5700e4[_0x3fa72e]={

},_0x5700e4[_0x3fa72e][_0x395a63]=[_0xc03770];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x164b54,_0x3ced25){
return _0x164b54['zIndex']-_0x3ced25['zIndex'];

},'POS_X':function(_0x21e824,_0x4876db){
return _0x21e824['pos']['x']+_0x21e824['size']['x']-(_0x4876db['pos']['x']+_0x4876db['size']['x']);

},'POS_Y':function(_0x3bd259,_0x595711){
return _0x3bd259['pos']['y']+_0x3bd259['size']['y']-(_0x595711['pos']['y']+_0x595711['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('impact.debug.menu')['requires']('dom.ready','impact.system')['defines'](function(){
ig['System']['inject']({
'run':function(){
ig['debug']['beforeRun'](),this['parent'](),ig['debug']['afterRun']();

},'setGameNow':function(_0x17264a){
this['parent'](_0x17264a),ig['debug']['ready']();

}
}),ig['Debug']=ig['Class']['extend']({
'options':{

},'panels':{

},'numbers':{

},'container':null,'panelMenu':null,'activePanel':null,'debugTime':0x0,'debugTickAvg':0.016,'debugRealTime':Date['now'](),'init':function(){
var _0x1da75b=ig['$new']('link');
_0x1da75b['rel']='stylesheet',_0x1da75b['type']='text/css',_0x1da75b['href']=ig['prefix']+'lib/impact/debug/debug.css',ig['$']('body')[0x0]['appendChild'](_0x1da75b),this['container']=ig['$new']('div'),this['container']['className']='ig_debug',ig['$']('body')[0x0]['appendChild'](this['container']),this['panelMenu']=ig['$new']('div'),this['panelMenu']['innerHTML']='<div\x20class=\x22ig_debug_head\x22>Impact.Debug:</div>',this['panelMenu']['className']='ig_debug_panel_menu',this['container']['appendChild'](this['panelMenu']),this['numberContainer']=ig['$new']('div'),this['numberContainer']['className']='ig_debug_stats',this['panelMenu']['appendChild'](this['numberContainer']),window['console']&&window['console']['log']&&window['console']['assert']&&(ig['log']=console['log']['bind']?console['log']['bind'](console):console['log'],ig['assert']=console['assert']['bind']?console['assert']['bind'](console):console['assert']),ig['show']=this['showNumber']['bind'](this);

},'addNumber':function(_0x5a49a8){
var _0x266e39=ig['$new']('span');
this['numberContainer']['appendChild'](_0x266e39),this['numberContainer']['appendChild'](document['createTextNode'](_0x5a49a8)),this['numbers'][_0x5a49a8]=_0x266e39;

},'showNumber':function(_0xe4b371,_0x597b72,_0x3b54af){
this['numbers'][_0xe4b371]||this['addNumber'](_0xe4b371,_0x3b54af),this['numbers'][_0xe4b371]['textContent']=_0x597b72;

},'addPanel':function(_0x50aaa4){
var _0x3ca84e=new _0x50aaa4['type'](_0x50aaa4['name'],_0x50aaa4['label']);
if(_0x50aaa4['options'])for(var _0x524fdd=0x0;
_0x524fdd<_0x50aaa4['options']['length'];
_0x524fdd++){
var _0x2deb3f=_0x50aaa4['options'][_0x524fdd];
_0x3ca84e['addOption'](new ig['DebugOption'](_0x2deb3f['name'],_0x2deb3f['object'],_0x2deb3f['property']));

}this['panels'][_0x3ca84e['name']]=_0x3ca84e,_0x3ca84e['container']['style']['display']='none',this['container']['appendChild'](_0x3ca84e['container']),_0x50aaa4=ig['$new']('div'),_0x50aaa4['className']='ig_debug_menu_item',_0x50aaa4['textContent']=_0x3ca84e['label'],_0x50aaa4['addEventListener']('click',function(){
this['togglePanel'](_0x3ca84e);

}['bind'](this),!0x1),_0x3ca84e['menuItem']=_0x50aaa4,_0x2deb3f=!0x1;
for(_0x524fdd=0x1;
_0x524fdd<this['panelMenu']['childNodes']['length'];
_0x524fdd++){
var _0x29cc58=this['panelMenu']['childNodes'][_0x524fdd];
if(_0x29cc58['textContent']>_0x3ca84e['label']){
this['panelMenu']['insertBefore'](_0x50aaa4,_0x29cc58),_0x2deb3f=!0x0;
break;

}
}_0x2deb3f||this['panelMenu']['appendChild'](_0x50aaa4);

},'showPanel':function(_0x3a0e23){
this['togglePanel'](this['panels'][_0x3a0e23]);

},'togglePanel':function(_0x513966){
_0x513966!=this['activePanel']&&this['activePanel']&&(this['activePanel']['toggle'](!0x1),this['activePanel']['menuItem']['className']='ig_debug_menu_item',this['activePanel']=null);
var _0x175228='block'!=_0x513966['container']['style']['display'];
_0x513966['toggle'](_0x175228),_0x513966['menuItem']['className']='ig_debug_menu_item'+(_0x175228?'\x20active':''),_0x175228&&(this['activePanel']=_0x513966);

},'ready':function(){
for(var _0x23036f in this['panels'])this['panels'][_0x23036f]['ready']();

},'beforeRun':function(){
var _0x693c0=Date['now']();
this['debugTickAvg']=0.8*this['debugTickAvg']+0.2*(_0x693c0-this['debugRealTime']),this['debugRealTime']=_0x693c0,this['activePanel']&&this['activePanel']['beforeRun']();

},'afterRun':function(){
var _0xf3d798=Date['now']()-this['debugRealTime'];
this['debugTime']=0.8*this['debugTime']+0.2*_0xf3d798,this['activePanel']&&this['activePanel']['afterRun'](),this['showNumber']('ms',this['debugTime']['toFixed'](0x2)),this['showNumber']('fps',Math['round'](0x3e8/this['debugTickAvg'])),this['showNumber']('draws',ig['Image']['drawCount']),ig['game']&&ig['game']['entities']&&this['showNumber']('entities',ig['game']['entities']['length']),ig['Image']['drawCount']=0x0;

}
}),ig['DebugPanel']=ig['Class']['extend']({
'active':!0x1,'container':null,'options':[],'panels':[],'label':'','name':'','init':function(_0x2192a6,_0x36485f){
this['name']=_0x2192a6,this['label']=_0x36485f,this['container']=ig['$new']('div'),this['container']['className']='ig_debug_panel\x20'+this['name'];

},'toggle':function(_0x116470){
this['active']=_0x116470,this['container']['style']['display']=_0x116470?'block':'none';

},'addPanel':function(_0xe4d69c){
this['panels']['push'](_0xe4d69c),this['container']['appendChild'](_0xe4d69c['container']);

},'addOption':function(_0x31cb53){
this['options']['push'](_0x31cb53),this['container']['appendChild'](_0x31cb53['container']);

},'ready':function(){

},'beforeRun':function(){

},'afterRun':function(){

}
}),ig['DebugOption']=ig['Class']['extend']({
'name':'','labelName':'','className':'ig_debug_option','label':null,'mark':null,'container':null,'active':!0x1,'colors':{
'enabled':'#fff','disabled':'#444'
},'init':function(_0x856555,_0x1dadc3,_0x5a9f5a){
this['name']=_0x856555,this['object']=_0x1dadc3,this['property']=_0x5a9f5a,this['active']=this['object'][this['property']],this['container']=ig['$new']('div'),this['container']['className']='ig_debug_option',this['label']=ig['$new']('span'),this['label']['className']='ig_debug_label',this['label']['textContent']=this['name'],this['mark']=ig['$new']('span'),this['mark']['className']='ig_debug_label_mark',this['container']['appendChild'](this['mark']),this['container']['appendChild'](this['label']),this['container']['addEventListener']('click',this['click']['bind'](this),!0x1),this['setLabel']();

},'setLabel':function(){
this['mark']['style']['backgroundColor']=this['active']?this['colors']['enabled']:this['colors']['disabled'];

},'click':function(_0x5baef6){
return this['active']=!this['active'],this['object'][this['property']]=this['active'],this['setLabel'](),_0x5baef6['stopPropagation'](),_0x5baef6['preventDefault'](),!0x1;

}
}),ig['debug']=new ig['Debug']();

}),ig['baked']=!0x0,ig['module']('impact.debug.entities-panel')['requires']('impact.debug.menu','impact.entity')['defines'](function(){
ig['Entity']['inject']({
'colors':{
'names':'#fff','velocities':'#0f0','boxes':'#f00'
},'draw':function(){
this['parent'](),ig['Entity']['_debugShowBoxes']&&(ig['system']['context']['strokeStyle']=this['colors']['boxes'],ig['system']['context']['lineWidth']=0x1,ig['system']['context']['strokeRect'](ig['system']['getDrawPos'](this['pos']['x']['round']()-ig['game']['screen']['x'])-0.5,ig['system']['getDrawPos'](this['pos']['y']['round']()-ig['game']['screen']['y'])-0.5,this['size']['x']*ig['system']['scale'],this['size']['y']*ig['system']['scale']));
if(ig['Entity']['_debugShowVelocities']){
var _0x589905=this['pos']['x']+this['size']['x']/0x2,_0x44f379=this['pos']['y']+this['size']['y']/0x2;
this['_debugDrawLine'](this['colors']['velocities'],_0x589905,_0x44f379,_0x589905+this['vel']['x'],_0x44f379+this['vel']['y']);

}if(ig['Entity']['_debugShowNames']&&(this['name']&&(ig['system']['context']['fillStyle']=this['colors']['names'],ig['system']['context']['fillText'](this['name'],ig['system']['getDrawPos'](this['pos']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']-ig['game']['screen']['y']))),'object'==typeof this['target'])){
for(var _0x385d0e in this['target'])(_0x589905=ig['game']['getEntityByName'](this['target'][_0x385d0e]))&&this['_debugDrawLine'](this['colors']['names'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2,_0x589905['pos']['x']+_0x589905['size']['x']/0x2,_0x589905['pos']['y']+_0x589905['size']['y']/0x2);

}
},'_debugDrawLine':function(_0x46778f,_0x4f1192,_0x15bebc,_0x42a06e,_0x17f08a){
ig['system']['context']['strokeStyle']=_0x46778f,ig['system']['context']['lineWidth']=0x1,ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](ig['system']['getDrawPos'](_0x4f1192-ig['game']['screen']['x']),ig['system']['getDrawPos'](_0x15bebc-ig['game']['screen']['y'])),ig['system']['context']['lineTo'](ig['system']['getDrawPos'](_0x42a06e-ig['game']['screen']['x']),ig['system']['getDrawPos'](_0x17f08a-ig['game']['screen']['y'])),ig['system']['context']['stroke'](),ig['system']['context']['closePath']();

}
}),ig['Entity']['_debugEnableChecks']=!0x0,ig['Entity']['_debugShowBoxes']=!0x1,ig['Entity']['_debugShowVelocities']=!0x1,ig['Entity']['_debugShowNames']=!0x1,ig['Entity']['oldCheckPair']=ig['Entity']['checkPair'],ig['Entity']['checkPair']=function(_0x448fde,_0x3adab3){
ig['Entity']['_debugEnableChecks']&&ig['Entity']['oldCheckPair'](_0x448fde,_0x3adab3);

},ig['debug']['addPanel']({
'type':ig['DebugPanel'],'name':'entities','label':'Entities','options':[{
'name':'Checks\x20&\x20Collisions','object':ig['Entity'],'property':'_debugEnableChecks'
},{
'name':'Show\x20Collision\x20Boxes','object':ig['Entity'],'property':'_debugShowBoxes'
},{
'name':'Show\x20Velocities','object':ig['Entity'],'property':'_debugShowVelocities'
},{
'name':'Show\x20Names\x20&\x20Targets','object':ig['Entity'],'property':'_debugShowNames'
}]
});

}),ig['baked']=!0x0,ig['module']('impact.debug.maps-panel')['requires']('impact.debug.menu','impact.game','impact.background-map')['defines'](function(){
ig['Game']['inject']({
'loadLevel':function(_0x443f5e){
this['parent'](_0x443f5e),ig['debug']['panels']['maps']['load'](this);

}
}),ig['DebugMapsPanel']=ig['DebugPanel']['extend']({
'maps':[],'mapScreens':[],'init':function(_0x460bb5,_0x261ce9){
this['parent'](_0x460bb5,_0x261ce9),this['load']();

},'load':function(_0x53da3b){
this['options']=[],this['panels']=[];
if(!_0x53da3b||!_0x53da3b['backgroundMaps']['length'])this['container']['innerHTML']='<em>No\x20Maps\x20Loaded</em>';
else{
this['maps']=_0x53da3b['backgroundMaps'],this['mapScreens']=[],this['container']['innerHTML']='';
for(_0x53da3b=0x0;
_0x53da3b<this['maps']['length'];
_0x53da3b++){
var _0x250b42=this['maps'][_0x53da3b],_0x2035cd=new ig['DebugPanel'](_0x53da3b,'Layer\x20'+_0x53da3b),_0x1b440b=new ig['$new']('strong');
_0x1b440b['textContent']=_0x53da3b+':\x20'+_0x250b42['tiles']['path'],_0x2035cd['container']['appendChild'](_0x1b440b),_0x2035cd['addOption'](new ig['DebugOption']('Enabled',_0x250b42,'enabled')),_0x2035cd['addOption'](new ig['DebugOption']('Pre\x20Rendered',_0x250b42,'preRender')),_0x2035cd['addOption'](new ig['DebugOption']('Show\x20Chunks',_0x250b42,'debugChunks')),this['generateMiniMap'](_0x2035cd,_0x250b42,_0x53da3b),this['addPanel'](_0x2035cd);

}
}
},'generateMiniMap':function(_0x33bcc1,_0x4c25ec,_0x27528a){
var _0x12af28=ig['system']['scale'],_0x7752cd=ig['$new']('canvas'),_0x4318f5=_0x7752cd['getContext']('2d'),_0x7914d2=_0x4c25ec['tiles']['width']*_0x12af28,_0x55db8d=_0x4c25ec['tiles']['height']*_0x12af28,_0xb4e501=_0x7914d2/_0x4c25ec['tilesize'],_0x1b3f54=_0x55db8d/_0x4c25ec['tilesize'];
_0x7752cd['width']=_0xb4e501,_0x7752cd['height']=_0x1b3f54,_0x4318f5['drawImage'](_0x4c25ec['tiles']['data'],0x0,0x0,_0x7914d2,_0x55db8d,0x0,0x0,_0xb4e501,_0x1b3f54),_0x4318f5=ig['$new']('canvas'),_0x4318f5['width']=_0x4c25ec['width']*_0x12af28,_0x4318f5['height']=_0x4c25ec['height']*_0x12af28,_0x1b3f54=_0x4318f5['getContext']('2d'),ig['game']['clearColor']&&(_0x1b3f54['fillStyle']=ig['game']['clearColor'],_0x1b3f54['fillRect'](0x0,0x0,_0x7914d2,_0x55db8d));
for(_0x55db8d=_0x7914d2=0x0;
_0x55db8d<_0x4c25ec['width'];
_0x55db8d++)for(var _0x246a48=0x0;
_0x246a48<_0x4c25ec['height'];
_0x246a48++)(_0x7914d2=_0x4c25ec['data'][_0x246a48][_0x55db8d])&&_0x1b3f54['drawImage'](_0x7752cd,Math['floor']((_0x7914d2-0x1)*_0x12af28%_0xb4e501),Math['floor']((_0x7914d2-0x1)*_0x12af28/_0xb4e501)*_0x12af28,_0x12af28,_0x12af28,_0x55db8d*_0x12af28,_0x246a48*_0x12af28,_0x12af28,_0x12af28);
_0x7752cd=ig['$new']('div'),_0x7752cd['className']='ig_debug_map_container',_0x7752cd['style']['width']=_0x4c25ec['width']*_0x12af28+'px',_0x7752cd['style']['height']=_0x4c25ec['height']*_0x12af28+'px',_0xb4e501=ig['$new']('div'),_0xb4e501['className']='ig_debug_map_screen',_0xb4e501['style']['width']=ig['system']['width']/_0x4c25ec['tilesize']*_0x12af28-0x2+'px',_0xb4e501['style']['height']=ig['system']['height']/_0x4c25ec['tilesize']*_0x12af28-0x2+'px',this['mapScreens'][_0x27528a]=_0xb4e501,_0x7752cd['appendChild'](_0x4318f5),_0x7752cd['appendChild'](_0xb4e501),_0x33bcc1['container']['appendChild'](_0x7752cd);

},'afterRun':function(){
for(var _0x4d19ae=ig['system']['scale'],_0xce85e0=0x0;
_0xce85e0<this['maps']['length'];
_0xce85e0++){
var _0xe8c640=this['maps'][_0xce85e0],_0x260ad9=this['mapScreens'][_0xce85e0];
if(_0xe8c640&&_0x260ad9){
var _0x6036f6=_0xe8c640['scroll']['x']/_0xe8c640['tilesize'],_0x2bfa57=_0xe8c640['scroll']['y']/_0xe8c640['tilesize'];
_0xe8c640['repeat']&&(_0x6036f6%=_0xe8c640['width'],_0x2bfa57%=_0xe8c640['height']),_0x260ad9['style']['left']=_0x6036f6*_0x4d19ae+'px',_0x260ad9['style']['top']=_0x2bfa57*_0x4d19ae+'px';

}
}
}
}),ig['debug']['addPanel']({
'type':ig['DebugMapsPanel'],'name':'maps','label':'Background\x20Maps'
});

}),ig['baked']=!0x0,ig['module']('impact.debug.graph-panel')['requires']('impact.debug.menu','impact.system','impact.game','impact.image')['defines'](function(){
ig['Game']['inject']({
'draw':function(){
ig['graph']['beginClock']('draw'),this['parent'](),ig['graph']['endClock']('draw');

},'update':function(){
ig['graph']['beginClock']('update'),this['parent'](),ig['graph']['endClock']('update');

},'checkEntities':function(){
ig['graph']['beginClock']('checks'),this['parent'](),ig['graph']['endClock']('checks');

}
}),ig['DebugGraphPanel']=ig['DebugPanel']['extend']({
'clocks':{

},'marks':[],'textY':0x0,'height':0x80,'ms':0x40,'timeBeforeRun':0x0,'init':function(_0x2e71aa,_0x5f177f){
this['parent'](_0x2e71aa,_0x5f177f),this['mark16ms']=(this['height']-0x10*(this['height']/this['ms']))['round'](),this['mark33ms']=(this['height']-0x21*(this['height']/this['ms']))['round'](),this['msHeight']=this['height']/this['ms'],this['graph']=ig['$new']('canvas'),this['graph']['width']=window['innerWidth'],this['graph']['height']=this['height'],this['container']['appendChild'](this['graph']),this['ctx']=this['graph']['getContext']('2d'),this['ctx']['fillStyle']='#444',this['ctx']['fillRect'](0x0,this['mark16ms'],this['graph']['width'],0x1),this['ctx']['fillRect'](0x0,this['mark33ms'],this['graph']['width'],0x1),this['addGraphMark']('16ms',this['mark16ms']),this['addGraphMark']('33ms',this['mark33ms']),this['addClock']('draw','Draw','#13baff'),this['addClock']('update','Entity\x20Update','#bb0fff'),this['addClock']('checks','Entity\x20Checks\x20&\x20Collisions','#a2e908'),this['addClock']('lag','System\x20Lag','#f26900'),ig['mark']=this['mark']['bind'](this),ig['graph']=this;

},'addGraphMark':function(_0x491e38,_0x1de8b5){
var _0x2e669f=ig['$new']('span');
_0x2e669f['className']='ig_debug_graph_mark',_0x2e669f['textContent']=_0x491e38,_0x2e669f['style']['top']=_0x1de8b5['round']()+'px',this['container']['appendChild'](_0x2e669f);

},'addClock':function(_0x435e15,_0x4d20a8,_0x5d7daa){
var _0x47e73c=ig['$new']('span');
_0x47e73c['className']='ig_debug_legend_color',_0x47e73c['style']['backgroundColor']=_0x5d7daa;
var _0x2f7ab0=ig['$new']('span');
_0x2f7ab0['className']='ig_debug_legend_number',_0x2f7ab0['appendChild'](document['createTextNode']('0'));
var _0x51fb6f=ig['$new']('span');
_0x51fb6f['className']='ig_debug_legend',_0x51fb6f['appendChild'](_0x47e73c),_0x51fb6f['appendChild'](document['createTextNode'](_0x4d20a8+'\x20(')),_0x51fb6f['appendChild'](_0x2f7ab0),_0x51fb6f['appendChild'](document['createTextNode']('ms)')),this['container']['appendChild'](_0x51fb6f),this['clocks'][_0x435e15]={
'description':_0x4d20a8,'color':_0x5d7daa,'current':0x0,'start':Date['now'](),'avg':0x0,'html':_0x2f7ab0
};

},'beginClock':function(_0x4e0f1c,_0x1ad360){
this['clocks'][_0x4e0f1c]['start']=Date['now']()+(_0x1ad360||0x0);

},'endClock':function(_0x380a3a){
_0x380a3a=this['clocks'][_0x380a3a],_0x380a3a['current']=Math['round'](Date['now']()-_0x380a3a['start']),_0x380a3a['avg']=0.8*_0x380a3a['avg']+0.2*_0x380a3a['current'];

},'mark':function(_0x760b23,_0x453fb3){
this['active']&&this['marks']['push']({
'msg':_0x760b23,'color':_0x453fb3||'#fff'
});

},'beforeRun':function(){
this['endClock']('lag'),this['timeBeforeRun']=Date['now']();

},'afterRun':function(){
var _0xafa5c8=Date['now']()-this['timeBeforeRun'];
this['beginClock']('lag',Math['max'](0x3e8/ ig['system']['fps']-_0xafa5c8,0x0));
var _0xafa5c8=this['graph']['width']-0x1,_0x25d981=this['height'];
this['ctx']['drawImage'](this['graph'],-0x1,0x0),this['ctx']['fillStyle']='#000',this['ctx']['fillRect'](_0xafa5c8,0x0,0x1,this['height']),this['ctx']['fillStyle']='#444',this['ctx']['fillRect'](_0xafa5c8,this['mark16ms'],0x1,0x1),this['ctx']['fillStyle']='#444',this['ctx']['fillRect'](_0xafa5c8,this['mark33ms'],0x1,0x1);
for(var _0x381c5e in this['clocks']){
var _0x11e7d4=this['clocks'][_0x381c5e];
_0x11e7d4['html']['textContent']=_0x11e7d4['avg']['toFixed'](0x2);
if(_0x11e7d4['color']&&0x0<_0x11e7d4['current']){
this['ctx']['fillStyle']=_0x11e7d4['color'];
var _0x53949d=_0x11e7d4['current']*this['msHeight'],_0x25d981=_0x25d981-_0x53949d;
this['ctx']['fillRect'](_0xafa5c8,_0x25d981,0x1,_0x53949d),_0x11e7d4['current']=0x0;

}
}this['ctx']['textAlign']='right',this['ctx']['textBaseline']='top',this['ctx']['globalAlpha']=0.5;
for(_0x381c5e=0x0;
_0x381c5e<this['marks']['length'];
_0x381c5e++)_0x25d981=this['marks'][_0x381c5e],this['ctx']['fillStyle']=_0x25d981['color'],this['ctx']['fillRect'](_0xafa5c8,0x0,0x1,this['height']),_0x25d981['msg']&&(this['ctx']['fillText'](_0x25d981['msg'],_0xafa5c8-0x1,this['textY']),this['textY']=(this['textY']+0x8)%0x20);
this['ctx']['globalAlpha']=0x1,this['marks']=[];

}
}),ig['debug']['addPanel']({
'type':ig['DebugGraphPanel'],'name':'graph','label':'Performance'
});

}),ig['baked']=!0x0,ig['module']('impact.debug.debug')['requires']('impact.debug.entities-panel','impact.debug.maps-panel','impact.debug.graph-panel')['defines'](function(){

}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x301be4=Date['now'](),_0x45ad9c=(_0x301be4-ig['Timer']['_last'])/0x3e8;
0x0>_0x45ad9c&&(_0x45ad9c=0x0),ig['Timer']['time']+=Math['min'](_0x45ad9c,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x301be4;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['defines'](function(){
ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['mobile'];

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x51fa77,_0x5cb26d){
_0x5cb26d['imageSmoothingEnabled']=_0x5cb26d['msImageSmoothingEnabled']=_0x5cb26d['mozImageSmoothingEnabled']=_0x5cb26d['oImageSmoothingEnabled']=!0x1,_0x51fa77['style']['imageRendering']='-moz-crisp-edges',_0x51fa77['style']['imageRendering']='-o-crisp-edges',_0x51fa77['style']['imageRendering']='-webkit-optimize-contrast',_0x51fa77['style']['imageRendering']='crisp-edges',_0x51fa77['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x28afdd,_0x4c016b){
_0x4c016b['imageSmoothingEnabled']=_0x4c016b['msImageSmoothingEnabled']=_0x4c016b['mozImageSmoothingEnabled']=_0x4c016b['oImageSmoothingEnabled']=!0x0,_0x28afdd['style']['imageRendering']='',_0x28afdd['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x3299e3=!0x1;
try{
_0x3299e3=window['self']!==window['top'],!0x1===_0x3299e3&&(_0x3299e3=0x0<window['frames']['length']);

}catch(_0x1d137a){
_0x3299e3=!0x0;

}ig['Input']['inject']({
'keydown':function(_0xc58eb){
var _0x4bba96=_0xc58eb['target']['tagName'];
if(!('INPUT'==_0x4bba96||'TEXTAREA'==_0x4bba96)){
if(_0x4bba96='keydown'==_0xc58eb['type']?_0xc58eb['keyCode']:0x2==_0xc58eb['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x3299e3&&0x0>_0x4bba96&&window['focus'](),('touchstart'==_0xc58eb['type']||'mousedown'==_0xc58eb['type'])&&this['mousemove'](_0xc58eb),_0x4bba96=this['bindings'][_0x4bba96])this['actions'][_0x4bba96]=!0x0,this['locks'][_0x4bba96]||(this['presses'][_0x4bba96]=!0x0,this['locks'][_0x4bba96]=!0x0),_0xc58eb['stopPropagation'](),_0xc58eb['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x37f161){
var _0x2ae2e3=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x20daf6={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x20daf6=ig['system']['canvas']['getBoundingClientRect']()),_0x37f161=_0x37f161['touches']?_0x37f161['touches'][0x0]:_0x37f161,this['mouse']['x']=(_0x37f161['clientX']-_0x20daf6['left'])/_0x2ae2e3,this['mouse']['y']=(_0x37f161['clientY']-_0x20daf6['top'])/_0x2ae2e3;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xa6d7a3){

}
},'keyup':function(_0x5d6673){
var _0x229e0e=_0x5d6673['target']['tagName'];
if(!('INPUT'==_0x229e0e||'TEXTAREA'==_0x229e0e)){
if(_0x229e0e=this['bindings']['keyup'==_0x5d6673['type']?_0x5d6673['keyCode']:0x2==_0x5d6673['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x229e0e]=!0x0,_0x5d6673['stopPropagation'](),_0x5d6673['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x49800c){

}
}
}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x3c3d26,_0x2ac9c7){
this['x']=_0x3c3d26||0x0,this['y']=_0x2ac9c7||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x39820e){
return typeof _0x39820e===this['valType']&&(this['y']=_0x39820e),this['y'];

},'col':function(_0x3de16a){
return typeof _0x3de16a===this['valType']&&(this['x']=_0x3de16a),this['x'];

},'add':function(_0x3260a7){
return _0x3260a7 instanceof Vector2?(this['x']+=_0x3260a7['x'],this['y']+=_0x3260a7['y']):(this['x']+=_0x3260a7,this['y']+=_0x3260a7),this;

},'sub':function(_0x16d3af){
return _0x16d3af instanceof Vector2?(this['x']-=_0x16d3af['x'],this['y']-=_0x16d3af['y']):(this['x']-=_0x16d3af,this['y']-=_0x16d3af),this;

},'mul':function(_0xe20f55){
return _0xe20f55 instanceof Vector2?(this['x']*=_0xe20f55['x'],this['y']*=_0xe20f55['y']):(this['x']*=_0xe20f55,this['y']*=_0xe20f55),this;

},'div':function(_0x4c75ba){
return _0x4c75ba instanceof Vector2?(0x0!=_0x4c75ba['x']&&(this['x']/=_0x4c75ba['x']),0x0!=_0x4c75ba['y']&&(this['y']/=_0x4c75ba['y'])):0x0!=_0x4c75ba&&(this['x']/=_0x4c75ba,this['y']/=_0x4c75ba),this;

},'equals':function(_0x4e90bc){
return this['x']==_0x4e90bc['x']&&this['y']==_0x4e90bc['y'];

},'dot':function(_0x128524){
return this['x']*_0x128524['x']+this['y']*_0x128524['y'];

},'cross':function(_0x4395ba){
return this['x']*_0x4395ba['y']-this['y']*_0x4395ba['x'];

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

},'angleTo':function(_0x5d9c70){
return Math['acos'](this['dot'](_0x5d9c70)/(this['length']()*_0x5d9c70['length']()));

},'toArray':function(_0x4b110f){
return[this['x'],this['y']]['slice'](0x0,_0x4b110f||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x492640,_0x5710b7){
return this['x']=_0x492640,this['y']=_0x5710b7,this;

},'unit':function(){
var _0x2b342c=this['length']();
if(0x0<_0x2b342c)return new Vector2(this['x']/_0x2b342c,this['y']/_0x2b342c);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x40b08e=this['x'];
return this['x']=-this['y'],this['y']=_0x40b08e,this;

},'turnLeft':function(){
var _0x5fbe49=this['x'];
return this['x']=this['y'],this['y']=-_0x5fbe49,this;

},'rotate':function(_0x26b269){
var _0x33a669=this['clone']();
return this['x']=_0x33a669['x']*Math['cos'](_0x26b269)-_0x33a669['y']*Math['sin'](_0x26b269),this['y']=_0x33a669['x']*Math['sin'](_0x26b269)+_0x33a669['y']*Math['cos'](_0x26b269),this;

}
},Vector2['negative']=function(_0xb74eec){
return new Vector2(-_0xb74eec['x'],-_0xb74eec['y']);

},Vector2['add']=function(_0x5782a7,_0x751310){
return _0x751310 instanceof Vector2?new Vector2(_0x5782a7['x']+_0x751310['x'],_0x5782a7['y']+_0x751310['y']):new Vector2(_0x5782a7['x']+v,_0x5782a7['y']+v);

},Vector2['subtract']=function(_0x47b1c7,_0x2c4048){
return _0x2c4048 instanceof Vector2?new Vector2(_0x47b1c7['x']-_0x2c4048['x'],_0x47b1c7['y']-_0x2c4048['y']):new Vector2(_0x47b1c7['x']-v,_0x47b1c7['y']-v);

},Vector2['multiply']=function(_0x28faec,_0x3db857){
return _0x3db857 instanceof Vector2?new Vector2(_0x28faec['x']*_0x3db857['x'],_0x28faec['y']*_0x3db857['y']):new Vector2(_0x28faec['x']*v,_0x28faec['y']*v);

},Vector2['divide']=function(_0x12b939,_0x3d6f23){
return _0x3d6f23 instanceof Vector2?new Vector2(_0x12b939['x']/_0x3d6f23['x'],_0x12b939['y']/_0x3d6f23['y']):new Vector2(_0x12b939['x']/v,_0x12b939['y']/v);

},Vector2['equals']=function(_0x5eded6,_0x21d9f6){
return _0x5eded6['x']==_0x21d9f6['x']&&_0x5eded6['y']==_0x21d9f6['y'];

},Vector2['dot']=function(_0x55c8a2,_0x47e141){
return _0x55c8a2['x']*_0x47e141['x']+_0x55c8a2['y']*_0x47e141['y'];

},Vector2['cross']=function(_0x16ceb7,_0xb73554){
return _0x16ceb7['x']*_0xb73554['y']-_0x16ceb7['y']*_0xb73554['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x3e2610,_0x5a7fed,_0x9d3bc2,_0x301239){
this['r']=_0x3e2610||0x0,this['g']=_0x5a7fed||0x0,this['b']=_0x9d3bc2||0x0,this['a']=_0x301239||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x1892f5=this['r']['toString'](0x10),_0x5026e0=this['g']['toString'](0x10),_0x590607=this['b']['toString'](0x10);
0x2>_0x1892f5['length'];
)_0x1892f5='0'+_0x1892f5;
for(;
0x2>_0x5026e0['length'];
)_0x5026e0='0'+_0x5026e0;
for(;
0x2>_0x590607['length'];
)_0x590607='0'+_0x590607;
return'#'+_0x1892f5+_0x5026e0+_0x590607;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'montserrat','source':'media/fonts/montserrat'
}],'fonts':[{
'name':'arco','source':'media/fonts/arco'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x45b86d=document['createElement']('style');
_0x45b86d['type']='text/css';
for(var _0xdf83c6='',_0x250bc2=0x0;
_0x250bc2<this['fonts']['length'];
_0x250bc2++)var _0x9a4939=this['fonts'][_0x250bc2],_0xdf83c6=_0xdf83c6+('@font-face\x20{
font-family:\x20\x27'+_0x9a4939['name']+'\x27;
src:\x20url(\x27'+_0x9a4939['source']+'.eot\x27);
src:\x20url(\x27'+_0x9a4939['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x9a4939['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x9a4939['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x9a4939['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x9a4939['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x45b86d['appendChild'](document['createTextNode'](_0xdf83c6)),document['head']['appendChild'](_0x45b86d);

}
},'isValid':function(){
for(var _0x501aaf=0x0;
_0x501aaf<this['fonts']['length'];
_0x501aaf++)if(!this['_isValidName'](this['fonts'][_0x501aaf]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x2b6674){
return-0x1==_0x2b6674['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x5cbba1,_0x2712b8){
this['onload']=_0x5cbba1,this['onerror']=_0x2712b8;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x8f31c6=[],_0x1cf6e8=0x0;
_0x1cf6e8<this['fontInfo']['fonts']['length'];
_0x1cf6e8++){
var _0x184f19=new FontFaceObserver(this['fontInfo']['fonts'][_0x1cf6e8]['name']);
_0x8f31c6['push'](_0x184f19['load']());

}Promise['all'](_0x8f31c6)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x53186d,_0x5d790d,_0x309b06,_0x44c1e3){
if(this['JQUERYAVAILABLE'])_0x53186d['on'](_0x5d790d,_0x309b06);
else _0x53186d['addEventListener'](_0x5d790d,_0x309b06,_0x44c1e3);

},'create':function(_0x39b021){
return this['JQUERYAVAILABLE']?$('<'+_0x39b021+'>'):ig['$new'](_0x39b021);

},'getElementByClass':function(_0x467246){
return this['JQUERYAVAILABLE']?$('.'+_0x467246):document['getElementsByClassName'](_0x467246);

},'getElementById':function(_0x3d190e){
return this['JQUERYAVAILABLE']?0x0<$(_0x3d190e)['length']?$(_0x3d190e):null:ig['$'](_0x3d190e);

},'appendChild':function(_0x30a30d,_0xe9d334){
this['JQUERYAVAILABLE']?_0x30a30d['append'](_0xe9d334):_0x30a30d['appendChild'](_0xe9d334);

},'appendToBody':function(_0x58a3f9){
this['JQUERYAVAILABLE']?$('body')['append'](_0x58a3f9):document['body']['appendChild'](_0x58a3f9);

},'resize':function(_0x1a9586,_0x44b8d0,_0x55a19f){
if(this['JQUERYAVAILABLE'])_0x1a9586['width'](_0x44b8d0['toFixed'](0x2)),_0x1a9586['height'](_0x55a19f['toFixed'](0x2));
else{
var _0x462aac=_0x1a9586['style']['visibility'];
_0x44b8d0='width:'+_0x44b8d0['toFixed'](0x2)+'px;
\x20height:'+_0x55a19f['toFixed'](0x2)+'px;
',this['attr'](_0x1a9586,'style',_0x44b8d0),_0x1a9586['style']['visibility']=_0x462aac;

}
},'resizeOffsetLeft':function(_0x2c8bc0,_0x1f70bc,_0x552c8f,_0x4380d3){
if(this['JQUERYAVAILABLE'])_0x2c8bc0['width'](_0x1f70bc['toFixed'](0x2)),_0x2c8bc0['height'](_0x552c8f['toFixed'](0x2)),_0x2c8bc0['css']('left',_0x4380d3);
else{
var _0xc62364=_0x2c8bc0['style']['visibility'];
_0x1f70bc='width:'+_0x1f70bc['toFixed'](0x2)+'px;
\x20height:'+_0x552c8f['toFixed'](0x2)+'px;
\x20left:\x20'+_0x4380d3['toFixed'](0x2)+'px;
',this['attr'](_0x2c8bc0,'style',_0x1f70bc),_0x2c8bc0['style']['visibility']=_0xc62364;

}
},'resizeOffset':function(_0x337dfc,_0x3a1ec4,_0x2011bb,_0x36732b,_0x53f614){
if(this['JQUERYAVAILABLE'])_0x337dfc['width'](_0x3a1ec4['toFixed'](0x2)),_0x337dfc['height'](_0x2011bb['toFixed'](0x2)),_0x337dfc['css']('left',_0x36732b),_0x337dfc['css']('top',_0x53f614);
else{
var _0x51987d=_0x337dfc['style']['visibility'];
_0x3a1ec4='width:'+_0x3a1ec4['toFixed'](0x2)+'px;
\x20height:'+_0x2011bb['toFixed'](0x2)+'px;
\x20left:\x20'+_0x36732b['toFixed'](0x2)+'px;
\x20top:\x20'+_0x53f614['toFixed'](0x2)+'px;
',this['attr'](_0x337dfc,'style',_0x3a1ec4),_0x337dfc['style']['visibility']=_0x51987d;

}
},'css':function(_0x59e385,_0x4c8165){
if(this['JQUERYAVAILABLE'])_0x59e385['css'](_0x4c8165);
else{
var _0x5e54c8='',_0x1f0af8;
for(_0x1f0af8 in _0x4c8165)_0x5e54c8+=_0x1f0af8+':'+_0x4c8165[_0x1f0af8]+';
';
this['attr'](_0x59e385,'style',_0x5e54c8);

}
},'getOffsets':function(_0x4f25e6){
return this['JQUERYAVAILABLE']?(_0x4f25e6=_0x4f25e6['offset'](),{
'left':_0x4f25e6['left'],'top':_0x4f25e6['top']
}):{
'left':_0x4f25e6['offsetLeft'],'top':_0x4f25e6['offsetTop']
};

},'attr':function(_0x2cb286,_0x1df9b2,_0x2ebf0d){
if('undefined'===typeof _0x2ebf0d)return this['JQUERYAVAILABLE']?_0x2cb286['attr'](_0x1df9b2):_0x2cb286['getAttribute'](_0x1df9b2);
this['JQUERYAVAILABLE']?_0x2cb286['attr'](_0x1df9b2,_0x2ebf0d):_0x2cb286['setAttribute'](_0x1df9b2,_0x2ebf0d);

},'show':function(_0x21c9a4){
_0x21c9a4&&'undefined'!==typeof _0x21c9a4&&(this['JQUERYAVAILABLE']?(_0x21c9a4['show'](),_0x21c9a4['css']('visibility','visible')):_0x21c9a4&&(_0x21c9a4['style']?_0x21c9a4['style']['visibility']='visible':_0x21c9a4[0x0]&&(_0x21c9a4[0x0]['style']['visibility']='visible')));

},'hide':function(_0x2c02c2){
_0x2c02c2&&'undefined'!==typeof _0x2c02c2&&(this['JQUERYAVAILABLE']?(_0x2c02c2['hide'](),_0x2c02c2['css']('visibility','hidden')):_0x2c02c2&&(_0x2c02c2['style']?_0x2c02c2['style']['visibility']='hidden':_0x2c02c2[0x0]&&(_0x2c02c2[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x501945){
for(var _0x55ebfe=window['location']['search']['substring'](0x1)['split']('&'),_0x19cabb=0x0;
_0x19cabb<_0x55ebfe['length'];
_0x19cabb++){
var _0x319315=_0x55ebfe[_0x19cabb]['match'](/([^=]+?)=(.+)/);
if(_0x319315&&decodeURIComponent(_0x319315[0x1])==_0x501945)return decodeURIComponent(_0x319315[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x2411cb=this['getQueryVariable']('device');
if(_0x2411cb)switch(_0x2411cb){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x1b1a7d=this['getQueryVariable']('force-rotate');
if(_0x1b1a7d)switch(_0x1b1a7d){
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
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x2d0,0x3e8)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x2d0,0x3e8)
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
},'init':function(_0x2646ae){
this['domHandler']=_0x2646ae;
if('undefined'===typeof _0x2646ae)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x40fced=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x40fced['x'],this['mobile']['actualSize']['y']/_0x40fced['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x53123e=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x53123e=_0x53123e['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x40fced['x']*_0x53123e,this['mobile']['actualSize']['y']=_0x40fced['y']*_0x53123e,this['scaleRatioMultiplier']['x']=_0x53123e,this['scaleRatioMultiplier']['y']=_0x53123e;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x40fced=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x40fced['x'],this['desktop']['actualSize']['y']/_0x40fced['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x53123e=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x53123e=_0x53123e['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x40fced['x']*_0x53123e,this['desktop']['actualSize']['y']=_0x40fced['y']*_0x53123e,this['scaleRatioMultiplier']['x']=_0x53123e,this['scaleRatioMultiplier']['y']=_0x53123e);

},'resizeLayers':function(){
for(var _0x36b5a8=0x0;
_0x36b5a8<this['coreDivsToResize']['length'];
_0x36b5a8++){
var _0x1b4ca1=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x36b5a8]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x47ee08=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x14fb4e=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x47ee08&&(_0x47ee08=0x0),0x0>_0x14fb4e&&(_0x14fb4e=0x0),ig['domHandler']['resizeOffset'](_0x1b4ca1,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x47ee08,_0x14fb4e);
var _0x51aeaa=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x1b4ca1,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x51aeaa=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x47ee08=Math['min'](_0x51aeaa['x'],_0x51aeaa['y']),_0x51aeaa=this['mobile']['actualResolution']['y']*_0x47ee08,_0x4ce03f=this['mobile']['actualResolution']['x']*_0x47ee08,_0x47ee08=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x51aeaa/0x2),_0x14fb4e=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x4ce03f/0x2);
0x0>_0x47ee08&&(_0x47ee08=0x0),0x0>_0x14fb4e&&(_0x14fb4e=0x0),ig['domHandler']['resizeOffset'](_0x1b4ca1,Math['floor'](_0x51aeaa),Math['floor'](_0x4ce03f),_0x47ee08,_0x14fb4e);

}
}
}else ig['domHandler']['resize'](_0x1b4ca1,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x1b4ca1,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x47ee08=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x14fb4e=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x47ee08&&(_0x47ee08=0x0),0x0>_0x14fb4e&&(_0x14fb4e=0x0),ig['domHandler']['resizeOffset'](_0x1b4ca1,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x47ee08,_0x14fb4e));

}for(var _0x46e6da in this['adsToResize'])_0x36b5a8=ig['domHandler']['getElementById']('#'+_0x46e6da),_0x1b4ca1=ig['domHandler']['getElementById']('#'+_0x46e6da+'-Box'),_0x51aeaa=(window['innerWidth']-this['adsToResize'][_0x46e6da]['box-width'])/0x2+'px',_0x47ee08=(window['innerHeight']-this['adsToResize'][_0x46e6da]['box-height'])/0x2+'px',_0x36b5a8&&ig['domHandler']['css'](_0x36b5a8,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x1b4ca1&&ig['domHandler']['css'](_0x1b4ca1,{
'left':_0x51aeaa,'top':_0x47ee08
});
_0x36b5a8=ig['domHandler']['getElementById']('#canvas'),_0x1b4ca1=ig['domHandler']['getOffsets'](_0x36b5a8),_0x36b5a8=_0x1b4ca1['left'],_0x1b4ca1=_0x1b4ca1['top'],_0x51aeaa=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x46e6da in this['dynamicClickableEntityDivs']){
_0x47ee08=ig['domHandler']['getElementById']('#'+_0x46e6da);
if(ig['ua']['mobile']){
var _0x4ce03f=this['dynamicClickableEntityDivs'][_0x46e6da]['entity_pos_x'],_0x4f2d36=this['dynamicClickableEntityDivs'][_0x46e6da]['entity_pos_y'],_0x2826ba=this['dynamicClickableEntityDivs'][_0x46e6da]['width'],_0x14fb4e=this['dynamicClickableEntityDivs'][_0x46e6da]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x4ce03f=Math['floor'](_0x36b5a8+_0x4ce03f*this['scaleRatioMultiplier']['x'])+'px',_0x4f2d36=Math['floor'](_0x1b4ca1+_0x4f2d36*this['scaleRatioMultiplier']['y'])+'px',_0x2826ba=Math['floor'](_0x2826ba*this['scaleRatioMultiplier']['x'])+'px',_0x14fb4e=Math['floor'](_0x14fb4e*this['scaleRatioMultiplier']['y'])+'px'):(_0x4ce03f=Math['floor'](_0x4ce03f*this['sizeRatio']['x'])+'px',_0x4f2d36=Math['floor'](_0x4f2d36*this['sizeRatio']['y'])+'px',_0x2826ba=Math['floor'](_0x2826ba*this['sizeRatio']['x'])+'px',_0x14fb4e=Math['floor'](_0x14fb4e*this['sizeRatio']['y'])+'px');

}else _0x4ce03f=this['dynamicClickableEntityDivs'][_0x46e6da]['entity_pos_x'],_0x4f2d36=this['dynamicClickableEntityDivs'][_0x46e6da]['entity_pos_y'],_0x2826ba=this['dynamicClickableEntityDivs'][_0x46e6da]['width'],_0x14fb4e=this['dynamicClickableEntityDivs'][_0x46e6da]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x4ce03f=Math['floor'](_0x4ce03f*this['sizeRatio']['x'])+'px',_0x4f2d36=Math['floor'](_0x4f2d36*this['sizeRatio']['y'])+'px',_0x2826ba=Math['floor'](_0x2826ba*this['sizeRatio']['x'])+'px',_0x14fb4e=Math['floor'](_0x14fb4e*this['sizeRatio']['y'])+'px'):(_0x4ce03f=Math['floor'](_0x36b5a8+_0x4ce03f*this['scaleRatioMultiplier']['x'])+'px',_0x4f2d36=Math['floor'](_0x1b4ca1+_0x4f2d36*this['scaleRatioMultiplier']['y'])+'px',_0x2826ba=Math['floor'](_0x2826ba*this['scaleRatioMultiplier']['x'])+'px',_0x14fb4e=Math['floor'](_0x14fb4e*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x47ee08,{
'float':'left','position':'absolute','left':_0x4ce03f,'top':_0x4f2d36,'width':_0x2826ba,'height':_0x14fb4e,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x46e6da]['font-size']&&ig['domHandler']['css'](_0x47ee08,{
'font-size':this['dynamicClickableEntityDivs'][_0x46e6da]['font-size']*_0x51aeaa+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x58bb86=!0x1,_0x58bb86=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x590dcd=this['domHandler']['getElementById']('#orientate'),_0x4126a5=this['domHandler']['getElementById']('#game');
_0x58bb86?(this['domHandler']['show'](_0x590dcd),this['domHandler']['hide'](_0x4126a5),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x4126a5),this['domHandler']['hide'](_0x590dcd),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x579112 in this['adsToResize']){
var _0x3e9fcc=ig['domHandler']['getElementById']('#'+_0x579112),_0x499a81=ig['domHandler']['getElementById']('#'+_0x579112+'-Box'),_0x3a669d=(window['innerWidth']-this['adsToResize'][_0x579112]['box-width'])/0x2+'px',_0x560667=(window['innerHeight']-this['adsToResize'][_0x579112]['box-height'])/0x2+'px';
_0x3e9fcc&&ig['domHandler']['css'](_0x3e9fcc,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x499a81&&ig['domHandler']['css'](_0x499a81,{
'left':_0x3a669d,'top':_0x560667
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x3ab5e4){
return _0x3ab5e4['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x5310d4){
return _0x5310d4['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x58830a){
return _0x58830a['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x144a1a){
window['scrollTo'](0x0,0x1),_0x144a1a['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x8ae0d7=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x1d288c='ontouchstart'in document['documentElement'];
if(_0x8ae0d7&&_0x1d288c){
var _0x11fbef=_0x8ae0d7=!0x1,_0x529c9f=0x0,_0xa6847=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x8ae0d7=!0x0);

}catch(_0x3c319c){

}try{
if(_0x8ae0d7)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x11a906){

}_0x8ae0d7=document['head']||document['body'],_0x1d288c=document['createElement']('style'),_0x1d288c['type']='text/css',_0x1d288c['styleSheet']?_0x1d288c['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x1d288c['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x8ae0d7['appendChild'](_0x1d288c);
try{
addEventListener('test',null,{
get 'passive'(){
_0x11fbef=!0x0;

}
});

}catch(_0x4477a2){

}document['addEventListener']('touchstart',function(_0x965b8f){
0x1===_0x965b8f['touches']['length']&&(_0x529c9f=_0x965b8f['touches'][0x0]['clientY'],_0xa6847=0x0===window['pageYOffset']);

},!!_0x11fbef&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x47a8eb){
var _0x31af21;
if(_0x31af21=_0xa6847){
_0xa6847=!0x1,_0x31af21=_0x47a8eb['touches'][0x0]['clientY'];
var _0x266cb6=_0x31af21-_0x529c9f;
_0x31af21=(_0x529c9f=_0x31af21,0x0<_0x266cb6);

}if(_0x31af21)return _0x47a8eb['preventDefault']();

},!!_0x11fbef&&{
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
},'run':function(_0x18f482,_0x169e63){
if(this['apiAvailable'][_0x18f482])this['apiAvailable'][_0x18f482](_0x169e63);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x3b039f){
this['debug']&&console['log']('play\x20sound\x20',_0x3b039f);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x2bd321){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x2bd321?this['stayMuteFlag']=!0x0:_0x2bd321&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x5532c5){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x5532c5?this['stayMuteFlag']=!0x1:_0x5532c5&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x187420,_0x40b2ba){
this['parent'](_0x187420,_0x40b2ba);
for(var _0x3e30a8 in _0x187420)this['soundList'][_0x3e30a8]=_0x3e30a8,ig['music']['add'](_0x187420[_0x3e30a8]['path']+'.*',_0x3e30a8);
_0x40b2ba&&_0x40b2ba['loop']&&(ig['music']['loop']=_0x40b2ba['loop']);

},'play':function(_0x2d4011){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x2d4011?ig['music']['play'](_0x2d4011):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0xc1614f){
console['log']('impactmusic:',_0xc1614f),ig['music']['volume']=0x0>_0xc1614f?0x0:isNaN(_0xc1614f)?0x1:0x1<_0xc1614f?0x1:_0xc1614f;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x5d67aa){
this['parent'](_0x5d67aa),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x2aedff){
this['parent'](_0x2aedff),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x2fc14f,_0x39aec8){
this['parent'](_0x2fc14f,_0x39aec8);
for(var _0x477b27 in _0x2fc14f){
var _0x20753f=new ig['Sound'](_0x2fc14f[_0x477b27]['path']+'.*');
this['soundList'][_0x477b27]=_0x20753f;

}
},'play':function(_0x1c9fcd){
this['stayMuteFlag']||('object'===typeof _0x1c9fcd?(console['log'](_0x1c9fcd+'\x20exists'),_0x1c9fcd['play']()):'string'===typeof _0x1c9fcd&&this['soundList'][_0x1c9fcd]['play']());

},'stop':function(_0x780cf2){
this['parent'](_0x780cf2),_0x780cf2['stop']();

},'volume':function(_0x448396){
ig['soundManager']['volume']=0x0>_0x448396?0x0:isNaN(_0x448396)?0x1:0x1<_0x448396?0x1:_0x448396;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x8c5a8b){
this['parent'](_0x8c5a8b),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x4b9ca9){
this['parent'](_0x4b9ca9),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0xc20f43,_0x257803){
this['parent'](_0xc20f43,_0x257803);
for(var _0x2a6cb0 in _0xc20f43){
var _0xb625a7=_0xc20f43[_0x2a6cb0]['path'],_0xb625a7=new Howl({
'src':[_0xb625a7+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xb625a7+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x2a6cb0]=_0xb625a7;

}
},'play':function(_0x336dc9){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x336dc9?_0x336dc9['play']():'string'===typeof _0x336dc9&&this['soundList'][_0x336dc9]['play']());

},'stop':function(_0x171af3){
this['parent'](_0x171af3),'object'===typeof _0x171af3?_0x171af3['stop']():'string'===typeof _0x171af3&&this['soundList'][_0x171af3]['stop']();

},'volume':function(_0x383920){
for(var _0x25875c in this['soundList']){
if(0x0>_0x383920){
this['soundList'][_0x25875c]['volume'](0x0);
break;

}isNaN(_0x383920)?this['soundList'][_0x25875c]['volume'](0x1):0x1<_0x383920?this['soundList'][_0x25875c]['volume'](0x1):this['soundList'][_0x25875c]['volume'](_0x383920);

}
},'getVolume':function(){
for(var _0x4ba00b in this['soundList'])return this['soundList'][_0x4ba00b]['volume']();

},'mute':function(_0x1f28fa){
this['parent'](_0x1f28fa),Howler['mute'](!0x0);

},'unmute':function(_0x32b284){
this['parent'](_0x32b284),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x2d643a,_0x5896aa){
this['parent'](_0x2d643a,_0x5896aa);
for(var _0x1593fd in _0x2d643a){
var _0x240ed2=_0x2d643a[_0x1593fd]['path'],_0x240ed2=new Howl({
'src':[_0x240ed2+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x240ed2+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x1593fd]=_0x240ed2;

}
},'play':function(_0x2fc78a){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x2fc78a)this['bgmPlaying']=!0x0,_0x2fc78a['play']();
else{
if('string'===typeof _0x2fc78a)this['bgmPlaying']=!0x0,this['soundList'][_0x2fc78a]['play']();
else for(var _0x3a94a0 in this['soundList']){
this['soundList'][_0x3a94a0]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x320dc6){
this['parent'](_0x320dc6);
if(this['bgmPlaying']){
for(var _0x428e66 in this['soundList'])this['soundList'][_0x428e66]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x318c76){
console['log']('howler',_0x318c76);
for(var _0x3b9104 in this['soundList']){
if(0x0>_0x318c76){
this['soundList'][_0x3b9104]['volume'](0x0);
break;

}isNaN(_0x318c76)?this['soundList'][_0x3b9104]['volume'](0x1):0x1<_0x318c76?this['soundList'][_0x3b9104]['volume'](0x1):this['soundList'][_0x3b9104]['volume'](_0x318c76);

}
},'getVolume':function(){
for(var _0x1bba04 in this['soundList'])return this['soundList'][_0x1bba04]['volume']();

},'mute':function(_0x694cc1){
this['parent'](_0x694cc1),Howler['mute'](!0x0);

},'unmute':function(_0x579aab){
this['parent'](_0x579aab),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x291c65,_0x28e9c1){
this['parent'](_0x291c65,_0x28e9c1);
for(var _0x7ef640 in _0x291c65){
this['soundList'][_0x7ef640]=_0x7ef640;
var _0x3caeaa=_0x291c65[_0x7ef640]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x3caeaa+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3caeaa+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x291c65[_0x7ef640]['startMp3'],'end':_0x291c65[_0x7ef640]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x36144c){
console['log']('jukebox:',_0x36144c),0x0>=_0x36144c?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x36144c)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x36144c?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x36144c);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x1f0f06){
this['parent'](_0x1f0f06),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x185b11){
this['parent'](_0x185b11),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x135d13){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x1546a0){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0xfec522){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x135d13));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x135d13,this['initWebAudio'](_0x135d13));

},'initWebAudio':function(_0x2eed34){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0xa23316='start',_0x4c9d7a='stop',_0x956131=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x956131['start']&&(_0xa23316='noteOn'),this['webaudio']['compatibility']['start']=_0xa23316,'function'!==typeof _0x956131['stop']&&(_0x4c9d7a='noteOff'),this['webaudio']['compatibility']['stop']=_0x4c9d7a;
for(var _0x511389 in _0x2eed34){
this['soundList'][_0x511389]=_0x511389;
var _0x4c9d7a=_0x2eed34[_0x511389]['path'],_0xa23316=_0x4c9d7a+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x35ef0a=_0x4c9d7a+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x35ef0a=_0xa23316):(_0x4c9d7a=navigator['userAgent']['toLowerCase'](),-0x1!=_0x4c9d7a['indexOf']('safari')&&-0x1>=_0x4c9d7a['indexOf']('chrome')&&(_0x35ef0a=_0xa23316),_0x4c9d7a['indexOf']('win64')&&(_0x35ef0a=_0xa23316));
var _0x3cc059=new XMLHttpRequest();
_0x3cc059['open']('GET',_0x35ef0a,!0x0),_0x3cc059['responseType']='arraybuffer',_0x3cc059['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x3cc059['response'],function(_0x1732a9){
this['webaudio']['buffer']=_0x1732a9,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x35ef0a+'\x22.');

});

}['bind'](this),_0x3cc059['send']();
if(0x4==_0x3cc059['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x2b5118){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x2eed34));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x28106f=function(){
var _0x451799=webaudio['context'],_0x58b351=_0x451799['createBuffer'](0x1,0x1,0x5622),_0x361938=_0x451799['createBufferSource']();
_0x361938['buffer']=_0x58b351,_0x361938['connect'](_0x451799['destination']),'undefined'===typeof _0x361938['start']?_0x361938['noteOn'](0x0):_0x361938['start'](0x0),setTimeout(function(){
(_0x361938['playbackState']===_0x361938['PLAYING_STATE']||_0x361938['playbackState']===_0x361938['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x28106f,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x28106f,!0x1);

}
},'initHTML5Audio':function(_0x99e2e3){
if(this['useHTML5Audio']&&this['audio']){
var _0x430aa3=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x430aa3['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x430aa3['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x430aa3['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x430aa3['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x430aa3['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x430aa3['canPlayType']('audio/x-m4a;
')||_0x430aa3['canPlayType']('audio/m4a;
')||_0x430aa3['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x430aa3['canPlayType']('audio/x-mp4;
')||_0x430aa3['canPlayType']('audio/mp4;
')||_0x430aa3['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x430aa3['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x70d509 in _0x99e2e3){
this['soundList'][_0x70d509]=_0x70d509;
var _0x3357e0=_0x99e2e3[_0x70d509]['path'],_0x430aa3=_0x3357e0+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3357e0=_0x3357e0+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x54cde2=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x54cde2=_0x430aa3:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x54cde2=_0x3357e0);
if(_0x54cde2){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x54cde2=_0x3357e0):(_0x99e2e3=navigator['userAgent']['toLowerCase'](),-0x1!=_0x99e2e3['indexOf']('safari')&&-0x1>=_0x99e2e3['indexOf']('chrome')&&(_0x54cde2=_0x3357e0)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x54cde2,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x54cde2,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x4e387a=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x4e387a,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x4e387a,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x1d6259,_0x499d31){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x499d31&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x4c5f41='start',_0x50e282='stop',_0x4f642d=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x4f642d['start']&&(_0x4c5f41='noteOn'),this['webaudio']['compatibility']['start']=_0x4c5f41,'function'!==typeof _0x4f642d['stop']&&(_0x50e282='noteOff'),this['webaudio']['compatibility']['stop']=_0x50e282,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x4b2ea9){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x1d6259||isNaN(_0x1d6259))_0x1d6259=0x0,this['pausedTime']&&(_0x1d6259=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x1d6259,this['webaudio']['buffer']['duration']-_0x1d6259),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x1d6259));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x1d6259);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x468e12=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x1d6259)&&(_0x1d6259=0x0,this['pausedTime']&&(_0x1d6259=this['pausedTime'])),_0x4c5f41=this['_duration']-_0x1d6259,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x2e0563=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x2e0563;

}this['play']();

}['bind'](this),0x3e8*_0x4c5f41+this['playDelay']),0x4===_0x468e12['readyState']||!_0x468e12['readyState']&&navigator['isCocoonJS'])_0x468e12['readyState']=0x4,_0x468e12['currentTime']=_0x1d6259,_0x468e12['muted']=this['muteFlag']||_0x468e12['muted'],_0x468e12['volume']=this['_volume'],setTimeout(function(){
_0x468e12['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x94d0ca=function(){
typeof('function'==this['play'])&&(this['play'](),_0x468e12['removeEventListener']('canplaythrough',_0x94d0ca,!0x1));

}['bind'](this);
_0x468e12['addEventListener']('canplaythrough',_0x94d0ca,!0x1);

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
var _0x551de0=this['audio'];
0x4==_0x551de0['readyState']&&(this['pausedTime']=_0x551de0['currentTime'],_0x551de0['currentTime']=0x0,_0x551de0['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x58de05){
if(isNaN(_0x58de05)||null==_0x58de05)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x58de05,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x6e8d44){
this['parent'](_0x6e8d44),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x47b415){
this['parent'](_0x47b415),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-info')['defines'](function(){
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
},'popup':{
'path':'media/audio/popup'
},'click':{
'path':'media/audio/click'
},'tick':{
'path':'media/audio/tick'
},'explose':{
'path':'media/audio/explose'
},'skid':{
'path':'media/audio/skid'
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
Howler&&(Howler['_audioUnlocked']||'function'===typeof Howler['_unlockAudio']&&Howler['_unlockAudio']()),ig&&ig['webaudio_ctx']&&ig['webaudio_ctx']['state']&&'running'!==ig['webaudio_ctx']['state']&&ig['webaudio_ctx']['resume']();

},'checkBGM':function(){
return this['bgmPlayer']['stayMuteFlag'];

},'checkSFX':function(){
return this['sfxPlayer']['stayMuteFlag'];

},'muteSFX':function(_0x4f4389){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x4f4389);

},'muteBGM':function(_0x45a295){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x45a295);

},'unmuteSFX':function(_0x3d696f){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x3d696f);

},'unmuteBGM':function(_0x312b64){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x312b64);

},'muteAll':function(_0x386d90){
this['muteSFX'](_0x386d90),this['muteBGM'](_0x386d90);

},'unmuteAll':function(_0x56e539){
this['unlockWebAudio'](),this['unmuteSFX'](_0x56e539),this['unmuteBGM'](_0x56e539);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x323074;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x38e51b=this['bgmPlayer']['jukeboxPlayer'];
if(_0x38e51b){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x323074=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x3278d7=0.1;
ig['ua']['mobile']&&(_0x3278d7=0.115,ig['ua']['android']&&(_0x3278d7=0.45,_0x323074&&(_0x3278d7=0.3))),_0x38e51b['settings']['spritemap']['music']&&(_0x323074=_0x38e51b['settings']['spritemap']['music']['end']-_0x3278d7,_0x38e51b['getCurrentTime']()>=_0x323074&&(_0x323074=_0x38e51b['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x38e51b['play'](_0x323074,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x3278d7)):_0x38e51b['setCurrentTime'](_0x323074)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x323074=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x3278d7=0.1,ig['ua']['mobile']&&(_0x3278d7=0.115,ig['ua']['android']&&(_0x3278d7=0.45,_0x323074&&(_0x3278d7=0.3))),_0x38e51b=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x38e51b=0.05),ig['music']['currentTrack']&&(_0x323074=ig['music']['currentTrack']['duration']-_0x3278d7,ig['music']['currentTrack']['currentTime']>=_0x323074&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x38e51b,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x3278d7)):ig['music']['currentTrack']['currentTime']=_0x38e51b)));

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
var _0x5b0c4d=null;
return this['browserPrefixes']['forEach'](function(_0x270f16){
if(this['getHiddenPropertyName'](_0x270f16)in document)return _0x5b0c4d=_0x270f16;

}['bind'](this)),_0x5b0c4d;

},'getHiddenPropertyName':function(_0x369fe8){
return _0x369fe8?_0x369fe8+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x523fe2){
return(_0x523fe2?_0x523fe2:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x341340){
return _0x341340?_0x341340+'VisibilityState':'visibilityState';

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

},'focus':function(_0x52ffff){
window['focus']&&_0x52ffff&&window['focus']();

},'handleDelayedEvent':function(_0x414071){
if(!this['hasView']()||'pause'===_0x414071['type']||'pageHide'===_0x414071['type']||'blur'===_0x414071['type']||'focusout'===_0x414071['type']){
if('blur'===_0x414071['type']||'focusout'===_0x414071['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x414071);

}if('focus'===_0x414071['type']||'focusin'===_0x414071['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x414071);

},'startDelayedEventHandler':function(_0x136b09){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x19f977){
this['handleDelayedEvent'](_0x19f977);

}['bind'](this,_0x136b09),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x136b09):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x5438d9){
this['handleDelayedEvent'](_0x5438d9);

}['bind'](this,_0x136b09),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x136b09):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x4953a5){
this['handleDelayedEvent'](_0x4953a5);

}['bind'](this,_0x136b09),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x136b09);

},'onChange':function(_0x18f6f3){
this['startDelayedEventHandler'](_0x18f6f3);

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

},'isSet':function(_0x70bb8f){
return null!==this['get'](_0x70bb8f);

},'initUnset':function(_0x200946,_0x21edf0){
null===this['get'](_0x200946)&&this['set'](_0x200946,_0x21edf0);

},'get':function(_0x1d97b4){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x1d97b4));

}catch(_0x4c1578){
return window['localStorage']['getItem'](_0x1d97b4);

}
},'getInt':function(_0x2c918d){
return~~this['get'](_0x2c918d);

},'getFloat':function(_0x10827a){
return parseFloat(this['get'](_0x10827a));

},'getBool':function(_0xb6e107){
return!!this['get'](_0xb6e107);

},'key':function(_0xf4cd05){
return this['isCapable']()?window['localStorage']['key'](_0xf4cd05):null;

},'set':function(_0x2550ef,_0x1b301e){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x2550ef,JSON['stringify'](_0x1b301e));

}catch(_0x386a14){
console['log'](_0x386a14);

}
},'setHighest':function(_0x40efd3,_0x39ef08){
_0x39ef08>this['getFloat'](_0x40efd3)&&this['set'](_0x40efd3,_0x39ef08);

},'remove':function(_0x36fb9e){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x36fb9e);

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
for(var _0x4b143b in this['bindings']){
this[_0x4b143b]=_0x4b143b;
for(var _0x4c571b=0x0;
_0x4c571b<this['bindings'][_0x4b143b]['length'];
_0x4c571b++)ig['input']['bind'](this['bindings'][_0x4b143b][_0x4c571b],_0x4b143b);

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
for(var _0x45a1fe in this['bindings']){
this[_0x45a1fe]=_0x45a1fe;
for(var _0x195c6c=0x0;
_0x195c6c<this['bindings'][_0x45a1fe]['length'];
_0x195c6c++)ig['input']['bind'](this['bindings'][_0x45a1fe][_0x195c6c],_0x45a1fe);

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
var _0x364d53=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x364d53&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x364d53;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x5a5814){
return'object'==typeof _0x5a5814?_0x5a5814['pressed']:0x1==_0x5a5814;

},'buttonDown':function(_0x69c1a2){
if(_0x69c1a2=this['bindings'][_0x69c1a2])this['states'][_0x69c1a2]=!0x0,this['downLocks'][_0x69c1a2]||(this['presses'][_0x69c1a2]=!0x0,this['downLocks'][_0x69c1a2]=!0x0);

},'buttonUp':function(_0x3a23a7){
if((_0x3a23a7=this['bindings'][_0x3a23a7])&&this['downLocks'][_0x3a23a7]&&!this['upLocks'][_0x3a23a7])this['states'][_0x3a23a7]=!0x1,this['releases'][_0x3a23a7]=!0x0,this['upLocks'][_0x3a23a7]=!0x0;

},'clearPressed':function(){
for(var _0x1f065c in this['releases'])this['states'][_0x1f065c]=!0x1,this['downLocks'][_0x1f065c]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x643d11,_0x298384){
this['bindings'][_0x643d11]=_0x298384;

},'unbind':function(_0x48fcc0){
this['releases'][this['bindings'][_0x48fcc0]]=!0x0,this['bindings'][_0x48fcc0]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x2df1a0){
return this['states'][_0x2df1a0];

},'pressed':function(_0x3ca9b6){
return this['presses'][_0x3ca9b6];

},'released':function(_0x35664d){
return this['releases'][_0x35664d];

},'clamp':function(_0xe6d731,_0x2e6512,_0x386c18){
return _0xe6d731<_0x2e6512?_0x2e6512:_0xe6d731>_0x386c18?_0x386c18:_0xe6d731;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0xac168e in this['bindings']){
for(var _0x504d12=!0x1,_0x14cc06=0x0;
_0x14cc06<this['list']['length'];
_0x14cc06++){
var _0x32044d=this['list'][_0x14cc06];
if(_0x32044d&&_0x32044d['buttons']&&this['buttonPressed'](_0x32044d['buttons'][_0xac168e])){
_0x504d12=!0x0;
break;

}
}_0x504d12?this['buttonDown'](_0xac168e):this['buttonUp'](_0xac168e);

}for(_0x14cc06=0x0;
_0x14cc06<this['list']['length'];
_0x14cc06++)if((_0x32044d=this['list'][_0x14cc06])&&_0x32044d['axes']){
_0xac168e=_0x32044d['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x504d12=_0x32044d['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x450c19=_0x32044d['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x32044d=_0x32044d['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0xac168e)?0x0:_0xac168e,this['leftStick']['y']+=isNaN(_0x504d12)?0x0:_0x504d12,this['rightStick']['x']+=isNaN(_0x450c19)?0x0:_0x450c19,this['rightStick']['y']+=isNaN(_0x32044d)?0x0:_0x32044d;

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
for(var _0x2fd837 in this['bindings'])for(var _0xb25138=0x0;
_0xb25138<this['bindings'][_0x2fd837]['length'];
_0xb25138++)ig['gamepadInput']['bind'](this['bindings'][_0x2fd837][_0xb25138],_0x2fd837);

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
for(var _0x322bfb=[],_0x2090eb=0x0;
_0x2090eb<ig['multitouchInput']['touches']['length'];
_0x2090eb++){
var _0x1dbaf3=ig['multitouchInput']['touches'][_0x2090eb];
_0x322bfb['push']({
'x':_0x1dbaf3['x'],'y':_0x1dbaf3['y']
});

}return _0x322bfb;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x329f82){
if(ig['ua']['touchDevice']){
var _0x4415bf=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3f6592=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4415bf=ig['system']['scale']*(_0x4415bf/ ig['system']['realWidth']),_0x3f6592=ig['system']['scale']*(_0x3f6592/ ig['system']['realHeight']);
if(_0x329f82['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x329f82['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x427d59={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x427d59=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x495ef9=0x0;
_0x495ef9<_0x329f82['touches']['length'];
_0x495ef9++){
var _0x3b9f45=_0x329f82['touches'][_0x495ef9];
_0x3b9f45&&this['touches']['push']({
'x':(_0x3b9f45['clientX']-_0x427d59['left'])/_0x4415bf,'y':(_0x3b9f45['clientY']-_0x427d59['top'])/_0x3f6592
});

}
}else this['windowMove'](_0x329f82);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x8bb4d){

}
},'touchdown':function(_0x35d2d2){
var _0x33b644=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2d3113=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x33b644=ig['system']['scale']*(_0x33b644/ ig['system']['realWidth']),_0x2d3113=ig['system']['scale']*(_0x2d3113/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x35d2d2);
else{
if(ig['ua']['touchDevice']&&_0x35d2d2['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x35d2d2['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x162085={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x162085=ig['system']['canvas']['getBoundingClientRect']());
for(var _0xb4c0b8=0x0;
_0xb4c0b8<_0x35d2d2['touches']['length'];
_0xb4c0b8++){
var _0x4b5f58=_0x35d2d2['touches'][_0xb4c0b8];
_0x4b5f58&&this['touches']['push']({
'x':(_0x4b5f58['clientX']-_0x162085['left'])/_0x33b644,'y':(_0x4b5f58['clientY']-_0x162085['top'])/_0x2d3113
});

}
}
}
},'touchup':function(_0x2de73a){
var _0x41fa15=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x41fa15=ig['system']['scale']*(_0x41fa15/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x2de73a);
else{
this['lastEventUp']=_0x2de73a;
var _0x3f1bba={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3f1bba=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x2de73a=(_0x2de73a['changedTouches'][0x0]['clientX']-_0x3f1bba['left'])/_0x41fa15;
for(_0x41fa15=0x0;
_0x41fa15<this['touches']['length'];
_0x41fa15++)this['touches'][_0x41fa15]['x']>=_0x2de73a-0x28&&this['touches'][_0x41fa15]['x']<=_0x2de73a+0x28&&this['touches']['splice'](_0x41fa15,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x498c74){

}
},'windowKeyDown':function(_0x2c7895){
var _0x295dc6=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x545bb1=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x295dc6=ig['system']['scale']*(_0x295dc6/ ig['system']['realWidth']),_0x545bb1=ig['system']['scale']*(_0x545bb1/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x2c92f3={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2c92f3=ig['system']['canvas']['getBoundingClientRect']()),_0x2c7895=_0x2c7895['changedTouches']?_0x2c7895['changedTouches']:[_0x2c7895];
for(var _0x58eef9=0x0;
_0x58eef9<_0x2c7895['length'];
++_0x58eef9){
for(var _0x1f36d0=_0x2c7895[_0x58eef9],_0x309bce='undefined'!=typeof _0x1f36d0['identifier']?_0x1f36d0['identifier']:'undefined'!=typeof _0x1f36d0['pointerId']?_0x1f36d0['pointerId']:0x1,_0x3acc7e=(_0x1f36d0['clientX']-_0x2c92f3['left'])/_0x295dc6,_0x1f36d0=(_0x1f36d0['clientY']-_0x2c92f3['top'])/_0x545bb1,_0x10afcd=0x0;
_0x10afcd<this['touches']['length'];
++_0x10afcd)this['touches'][_0x10afcd]['identifier']==_0x309bce&&this['touches']['splice'](_0x10afcd,0x1);
this['touches']['push']({
'x':_0x3acc7e,'y':_0x1f36d0,'identifier':_0x309bce
});

}for(_0x295dc6=0x0;
_0x295dc6<this['touches']['length'];
_0x295dc6++);

}
},'windowKeyUp':function(_0x4c0602){
_0x4c0602='undefined'!=typeof _0x4c0602['identifier']?_0x4c0602['identifier']:'undefined'!=typeof _0x4c0602['pointerId']?_0x4c0602['pointerId']:0x1;
for(var _0x3eefad=0x0;
_0x3eefad<this['touches']['length'];
++_0x3eefad)this['touches'][_0x3eefad]['identifier']==_0x4c0602&&this['touches']['splice'](_0x3eefad,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1719ba){

}
},'windowMove':function(_0xe1e9ae){
var _0x42ed64=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4f1e49=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x42ed64=ig['system']['scale']*(_0x42ed64/ ig['system']['realWidth']),_0x4f1e49=ig['system']['scale']*(_0x4f1e49/ ig['system']['realHeight']),_0x59fabd={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x59fabd=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x1ffaab='undefined'!=typeof _0xe1e9ae['identifier']?_0xe1e9ae['identifier']:'undefined'!=typeof _0xe1e9ae['pointerId']?_0xe1e9ae['pointerId']:0x1,_0x526679=0x0;
_0x526679<this['touches']['length'];
++_0x526679)if(this['touches'][_0x526679]['identifier']==_0x1ffaab){
var _0x130798=(_0xe1e9ae['clientY']-_0x59fabd['top'])/_0x4f1e49;
this['touches'][_0x526679]['x']=(_0xe1e9ae['clientX']-_0x59fabd['left'])/_0x42ed64,this['touches'][_0x526679]['y']=_0x130798;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4af258){

}
},'clear':function(){
for(var _0x223a9c=0x0;
_0x223a9c<this['released']['length'];
++_0x223a9c)this['released'][_0x223a9c]&&(this['released']['splice'](_0x223a9c,0x1),_0x223a9c--);

},'pollMultitouch':function(_0x459127){
!this['multitouchCapable']&&0x1<_0x459127&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x5773ad,_0x41003b){
for(var _0x32b424=0x0;
_0x32b424<_0x41003b['length'];
_0x32b424++)for(var _0x488bf4=0x0;
_0x488bf4<_0x5773ad['length'];
_0x488bf4++)_0x5773ad[_0x488bf4]['identifier']===_0x41003b[_0x32b424]['identifier']&&(_0x5773ad['splice'](_0x488bf4,0x1),_0x488bf4--);

},'updateSizeProperties':function(){
var _0x515b80=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3b2ad6=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x515b80/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x3b2ad6/ ig['system']['realHeight']);

},'upgrade':function(_0x20eec0,_0x41094d,_0xe0eb5d){
var _0x4e27f5={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4e27f5=ig['system']['canvas']['getBoundingClientRect']());
for(var _0xe18936=(_0xe0eb5d['clientX']-_0x4e27f5['left'])/this['scaleX'],_0x4e27f5=(_0xe0eb5d['clientY']-_0x4e27f5['top'])/this['scaleY'],_0x208a88=0x0;
_0x208a88<_0x20eec0['length'];
_0x208a88++)if(void 0x0!==typeof _0x20eec0[_0x208a88]['identifier']&&void 0x0!==typeof _0xe0eb5d['identifier']&&_0xe0eb5d['identifier']===_0x20eec0[_0x208a88]['identifier']){
_0x20eec0['splice'](_0x208a88,0x1),_0x41094d['push']({
'identifier':_0xe0eb5d['identifier'],'x':_0xe18936,'y':_0x4e27f5
});
break;

}
},'updateArray':function(_0x30f85e,_0x3486cf){
var _0x53038d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x53038d=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x299d21=(_0x3486cf['clientX']-_0x53038d['left'])/this['scaleX'],_0x53038d=(_0x3486cf['clientY']-_0x53038d['top'])/this['scaleY'],_0xa421c1=0x0;
_0xa421c1<_0x30f85e['length'];
_0xa421c1++)if(void 0x0!==typeof _0x30f85e[_0xa421c1]['identifier']&&void 0x0!==typeof _0x3486cf['identifier']&&_0x3486cf['identifier']===_0x30f85e[_0xa421c1]['identifier']){
_0x30f85e[_0xa421c1]['x']=_0x299d21,_0x30f85e[_0xa421c1]['y']=_0x53038d;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0xdb15db,_0x3365cd){
null===this['get'](_0xdb15db)&&this['set'](_0xdb15db,_0x3365cd);

},'set':function(_0x110ce6,_0x1d12c7){
this['tempData'][_0x110ce6]=JSON['stringify'](_0x1d12c7);

},'setHighest':function(_0x3f7d60,_0x5f46a6){
_0x5f46a6>this['getFloat'](_0x3f7d60)&&this['set'](_0x3f7d60,_0x5f46a6);

},'get':function(_0x54f351){
return'undefined'==typeof this['tempData'][_0x54f351]?null:JSON['parse'](this['tempData'][_0x54f351]);

},'getInt':function(_0x8d22d9){
return~~this['get'](_0x8d22d9);

},'getFloat':function(_0x3bd109){
return parseFloat(this['get'](_0x3bd109));

},'getBool':function(_0x546fe2){
return!!this['get'](_0x546fe2);

},'isSet':function(_0x20ad05){
return null!==this['get'](_0x20ad05);

},'remove':function(_0x3bde88){
delete this['tempData'][_0x3bde88];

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

}catch(_0x4d6ea6){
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

},'press':function(_0x3d4228){
return ig['input']['pressed'](_0x3d4228)||this['gamepad']&&this['gamepad']['press'](_0x3d4228)?!0x0:!0x1;

},'held':function(_0x49ce8a){
return ig['input']['state'](_0x49ce8a)||this['gamepad']&&this['gamepad']['state'](_0x49ce8a)?!0x0:!0x1;

},'release':function(_0x33831d){
return ig['input']['released'](_0x33831d)||this['gamepad']&&this['gamepad']['released'](_0x33831d)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x54a3d0,_0x35c7a6,_0x4249a3,_0x3a0232,_0x4cbf77){
return _0x54a3d0['x']>_0x35c7a6+_0x3a0232||_0x54a3d0['x']<_0x35c7a6||_0x54a3d0['y']>_0x4249a3+_0x4cbf77||_0x54a3d0['y']<_0x4249a3?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x233318){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x5aeb96){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x5aeb96):null;

},'storageGet':function(_0x199c4e){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x199c4e):null;

},'storageSet':function(_0xccafd0,_0x272255){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0xccafd0,_0x272255):null;

},'assert':function(_0x4adb4f,_0x20bd12,_0x3bf549){
if(_0x20bd12!==_0x3bf549)throw'actualValue:'+_0x20bd12+'\x20not\x20equal\x20to\x20testValue:'+_0x3bf549+'\x20at\x20'+_0x4adb4f;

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
var _0x56b78f=this['storage']['get'](this['storageName']);
if(null===_0x56b78f||'undefined'===typeof _0x56b78f)_0x56b78f=this['initData']();
for(var _0x543875 in _0x56b78f)this['sessionData'][_0x543875]=_0x56b78f[_0x543875];
this['storage']['set'](this['storageName'],_0x56b78f);

},ig['Game']['prototype']['saveAll']=function(){
var _0x4d8e03=this['storage']['get'](this['storageName']),_0xea0593;
for(_0xea0593 in _0x4d8e03)_0x4d8e03[_0xea0593]=this['sessionData'][_0xea0593];
this['storage']['set'](this['storageName'],_0x4d8e03);

},ig['Game']['prototype']['load']=function(_0x465542){
var _0x4dec73=this['storage']['get'](this['storageName']);
return this['sessionData'][_0x465542]=_0x4dec73[_0x465542],_0x4dec73[_0x465542];

},ig['Game']['prototype']['save']=function(_0x47f56c,_0x4adf5c){
var _0x24d8f2=this['storage']['get'](this['storageName']);
_0x24d8f2[_0x47f56c]=_0x4adf5c,this['storage']['set'](this['storageName'],_0x24d8f2),this['sessionData'][_0x47f56c]=_0x4adf5c;

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bgImg':new ig['Image']('media/graphics/games/menu/bg-menu.png'),'title':new ig['Image']('media/graphics/games/menu/title.png'),'frameFill':new ig['Image']('media/graphics/games/loading-bar.png'),'frameBG':new ig['Image']('media/graphics/games/loading-bar-bg.png'),'loaderStatus':0x0,'init':function(_0x4c25c9,_0x18fbaf){
this['parent'](_0x4c25c9,_0x18fbaf),this['ctx']=ig['system']['context'],ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent'](),this['loaderStatus']=this['_drawStatus']=0x1,this['draw'](),_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
this['loaderStatus']=0x2,ig['system']['setGame'](MyGame);

}['bind'](this)):(this['loaderStatus']=0x2,ig['system']['setGame'](MyGame));

},'tapToStartDiv':function(_0x34707e){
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

}catch(_0x702559){
console['log'](_0x702559);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x34707e&&_0x34707e();

});

}
},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,this['drawBg'](),this['ctx']['save']();
var _0x3f99e6=ig['responsive']['toAnchor'](0x0,0xc8,'center')['y'];
this['ctx']['drawImage'](this['frameBG']['data'],0.5*(ig['system']['width']-this['frameBG']['width']),_0x3f99e6,this['frameBG']['width'],this['frameBG']['height']),0x0>=this['_drawStatus']?this['_drawStatus']:0x1<this['_drawStatus']&&(this['_drawStatus']=0x1);
var _0xc1840e=this['_drawStatus']*this['frameFill']['width'],_0x200110=this['frameFill']['height'];
!(0x0>=_0xc1840e)&&!(0x0>=_0x200110)&&(this['ctx']['drawImage'](this['frameFill']['data'],0x0,0x0,_0xc1840e,_0x200110,0.5*(ig['system']['width']-this['frameFill']['width']),_0x3f99e6+(this['frameBG']['height']-this['frameFill']['height'])/0x2,_0xc1840e,_0x200110),this['ctx']['restore'](),ig['system']['context']['save'](),ig['system']['context']['font']='27px\x20noirpro',ig['system']['context']['fillText']('preload\x20noirpro',-0x64,-0x64),ig['system']['context']['restore']());

},'drawBg':function(){
var _0x37baf5=this['bgImg']['width'],_0x50c4f8=this['bgImg']['height'];
this['bgImg']['width']<ig['responsive']['width']&&(_0x37baf5=ig['responsive']['width'],_0x50c4f8=ig['responsive']['width']/this['bgImg']['width']*this['bgImg']['height']),_0x50c4f8<ig['responsive']['height']&&(_0x37baf5*=ig['responsive']['height']/_0x50c4f8,_0x50c4f8=ig['responsive']['height']),this['ctx']['save'](),this['ctx']['drawImage'](this['bgImg']['data'],(ig['responsive']['width']-_0x37baf5)/0x2,(ig['responsive']['height']-_0x50c4f8)/0x2,_0x37baf5,_0x50c4f8),this['ctx']['restore'](),this['ctx']['save'](),_0x37baf5=ig['responsive']['toAnchor'](0x0,0x0,'center'),this['title']['draw']((_0x37baf5['x']-0x1*this['title']['width']/0x2)/0x1,(_0x37baf5['y']-1.4*this['title']['height'])/0x1),this['ctx']['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x2bccad){
for(var _0x553df4=0x0;
_0x553df4<this['length'];
++_0x553df4)if(this[_0x553df4]===_0x2bccad)return _0x553df4;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x47167a=[],_0x508968=0x0;
_0x508968<this['tweens']['length'];
_0x508968++)this['tweens'][_0x508968]['update'](),this['tweens'][_0x508968]['complete']||_0x47167a['push'](this['tweens'][_0x508968]);
this['tweens']=_0x47167a;

}
},ig['Entity']['prototype']['tween']=function(_0x1b0ae4,_0x37adbf,_0x19e55d){
return _0x1b0ae4=new ig['Tween'](this,_0x1b0ae4,_0x37adbf,_0x19e55d),this['tweens']['push'](_0x1b0ae4),_0x1b0ae4;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x54f87c=0x0;
_0x54f87c<this['tweens']['length'];
_0x54f87c++)this['tweens'][_0x54f87c]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x3b6725=0x0;
_0x3b6725<this['tweens']['length'];
_0x3b6725++)this['tweens'][_0x3b6725]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x3e34f3){
for(var _0x47177b=0x0;
_0x47177b<this['tweens']['length'];
_0x47177b++)this['tweens'][_0x47177b]['stop'](_0x3e34f3);

},ig['Tween']=function(_0x3af0d4,_0x590b79,_0x452b9e,_0x227122){
var _0x54bcb9={

},_0x1cf7be={

},_0x5c8ff3={

},_0x304b97=0x0,_0x51159f=!0x1,_0x5d6868=!0x1,_0x2fdff6=!0x1;
this['duration']=_0x452b9e,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x227122),this['loopNum']=this['loopCount'],this['chain']=function(_0x266ab6){
_0x2fdff6=_0x266ab6;

},this['initEnd']=function(_0x304541,_0x297b51,_0x21f710){
if('object'!==typeof _0x297b51[_0x304541])_0x21f710[_0x304541]=_0x297b51[_0x304541];
else{
for(subprop in _0x297b51[_0x304541])_0x21f710[_0x304541]||(_0x21f710[_0x304541]={

}),this['initEnd'](subprop,_0x297b51[_0x304541],_0x21f710[_0x304541]);

}
},this['initStart']=function(_0x411bda,_0x128e79,_0x36d150,_0x3f92c3){
if('object'!==typeof _0x36d150[_0x411bda])'undefined'!==typeof _0x128e79[_0x411bda]&&(_0x3f92c3[_0x411bda]=_0x36d150[_0x411bda]);
else{
for(subprop in _0x36d150[_0x411bda])_0x3f92c3[_0x411bda]||(_0x3f92c3[_0x411bda]={

}),'undefined'!==typeof _0x128e79[_0x411bda]&&this['initStart'](subprop,_0x128e79[_0x411bda],_0x36d150[_0x411bda],_0x3f92c3[_0x411bda]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x304b97=0x0,-0x1==_0x3af0d4['tweens']['indexOf'](this)&&_0x3af0d4['tweens']['push'](this),_0x5d6868=!0x0,_0x51159f=new ig['Timer']();
for(var _0x314025 in _0x590b79)this['initEnd'](_0x314025,_0x590b79,_0x1cf7be);
for(_0x314025 in _0x1cf7be)this['initStart'](_0x314025,_0x1cf7be,_0x3af0d4,_0x54bcb9),this['initDelta'](_0x314025,_0x5c8ff3,_0x3af0d4,_0x1cf7be);

},this['initDelta']=function(_0x329c5d,_0x233295,_0x419555,_0x41d9d5){
if('object'!==typeof _0x41d9d5[_0x329c5d])_0x233295[_0x329c5d]=_0x41d9d5[_0x329c5d]-_0x419555[_0x329c5d];
else{
for(subprop in _0x41d9d5[_0x329c5d])_0x233295[_0x329c5d]||(_0x233295[_0x329c5d]={

}),this['initDelta'](subprop,_0x233295[_0x329c5d],_0x419555[_0x329c5d],_0x41d9d5[_0x329c5d]);

}
},this['propUpdate']=function(_0x34de0a,_0x58ef22,_0x5da21d,_0x340ff9,_0x390577){
if('object'!==typeof _0x5da21d[_0x34de0a])_0x58ef22[_0x34de0a]='undefined'!=typeof _0x5da21d[_0x34de0a]?_0x5da21d[_0x34de0a]+_0x340ff9[_0x34de0a]*_0x390577:_0x58ef22[_0x34de0a];
else{
for(subprop in _0x5da21d[_0x34de0a])this['propUpdate'](subprop,_0x58ef22[_0x34de0a],_0x5da21d[_0x34de0a],_0x340ff9[_0x34de0a],_0x390577);

}
},this['propSet']=function(_0x11bce1,_0x19caf8,_0x3418dc){
if('object'!==typeof _0x19caf8[_0x11bce1])_0x3418dc[_0x11bce1]=_0x19caf8[_0x11bce1];
else{
for(subprop in _0x19caf8[_0x11bce1])_0x3418dc[_0x11bce1]||(_0x3418dc[_0x11bce1]={

}),this['propSet'](subprop,_0x19caf8[_0x11bce1],_0x3418dc[_0x11bce1]);

}
},this['update']=function(){
if(!_0x5d6868)return!0x1;
if(this['delay']){
if(_0x51159f['delta']()<this['delay'])return;
this['delay']=0x0,_0x51159f['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x42906f=(_0x51159f['delta']()+_0x304b97)/this['duration'],_0x42906f=0x1<_0x42906f?0x1:_0x42906f,_0x856b69=this['easing'](_0x42906f);
for(property in _0x5c8ff3)this['propUpdate'](property,_0x3af0d4,_0x54bcb9,_0x5c8ff3,_0x856b69);
if(0x1<=_0x42906f){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x2fdff6&&_0x2fdff6['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x54bcb9)this['propSet'](property,_0x54bcb9,_0x3af0d4);
_0x304b97=0x0,_0x51159f['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x42906f={

},_0x856b69={

},ig['merge'](_0x42906f,_0x1cf7be),ig['merge'](_0x856b69,_0x54bcb9),ig['merge'](_0x54bcb9,_0x42906f),ig['merge'](_0x1cf7be,_0x856b69);
for(property in _0x1cf7be)this['initDelta'](property,_0x5c8ff3,_0x3af0d4,_0x1cf7be);
_0x304b97=0x0,_0x51159f['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x51159f&&_0x51159f['delta']&&(_0x304b97+=_0x51159f['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x51159f&&_0x51159f['reset']&&_0x51159f['reset']();

},this['stop']=function(_0x241cdd){
_0x241cdd&&(this['loop']=this['complete']=this['paused']=!0x1,_0x304b97+=_0x452b9e,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x393138){
return _0x393138;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x531cfb){
return _0x531cfb*_0x531cfb;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x36311e){
return-_0x36311e*(_0x36311e-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x1a2b5f){
return 0x1>(_0x1a2b5f*=0x2)?0.5*_0x1a2b5f*_0x1a2b5f:-0.5*(--_0x1a2b5f*(_0x1a2b5f-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x361461){
return _0x361461*_0x361461*_0x361461;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x296575){
return--_0x296575*_0x296575*_0x296575+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x3c9135){
return 0x1>(_0x3c9135*=0x2)?0.5*_0x3c9135*_0x3c9135*_0x3c9135:0.5*((_0x3c9135-=0x2)*_0x3c9135*_0x3c9135+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x518ce3){
return _0x518ce3*_0x518ce3*_0x518ce3*_0x518ce3;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x16d32b){
return-(--_0x16d32b*_0x16d32b*_0x16d32b*_0x16d32b-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x215359){
return 0x1>(_0x215359*=0x2)?0.5*_0x215359*_0x215359*_0x215359*_0x215359:-0.5*((_0x215359-=0x2)*_0x215359*_0x215359*_0x215359-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x114a88){
return _0x114a88*_0x114a88*_0x114a88*_0x114a88*_0x114a88;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x217181){
return(_0x217181-=0x1)*_0x217181*_0x217181*_0x217181*_0x217181+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x1efee1){
return 0x1>(_0x1efee1*=0x2)?0.5*_0x1efee1*_0x1efee1*_0x1efee1*_0x1efee1*_0x1efee1:0.5*((_0x1efee1-=0x2)*_0x1efee1*_0x1efee1*_0x1efee1*_0x1efee1+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x73c34b){
return-Math['cos'](_0x73c34b*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x49c694){
return Math['sin'](_0x49c694*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x3d6dbb){
return-0.5*(Math['cos'](Math['PI']*_0x3d6dbb)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x598187){
return 0x0==_0x598187?0x0:Math['pow'](0x2,0xa*(_0x598187-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x11b55a){
return 0x1==_0x11b55a?0x1:-Math['pow'](0x2,-0xa*_0x11b55a)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x461f03){
return 0x0==_0x461f03?0x0:0x1==_0x461f03?0x1:0x1>(_0x461f03*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x461f03-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x461f03-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x467083){
return-(Math['sqrt'](0x1-_0x467083*_0x467083)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x2df154){
return Math['sqrt'](0x1- --_0x2df154*_0x2df154);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x306545){
return 0x1>(_0x306545/=0.5)?-0.5*(Math['sqrt'](0x1-_0x306545*_0x306545)-0x1):0.5*(Math['sqrt'](0x1-(_0x306545-=0x2)*_0x306545)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0xd52c3f){
var _0x4ecb59,_0x2735c0=0.1,_0x3f654f=0.4;
if(0x0==_0xd52c3f)return 0x0;
if(0x1==_0xd52c3f)return 0x1;
return _0x3f654f||(_0x3f654f=0.3),!_0x2735c0||0x1>_0x2735c0?(_0x2735c0=0x1,_0x4ecb59=_0x3f654f/0x4):_0x4ecb59=_0x3f654f/(0x2*Math['PI'])*Math['asin'](0x1/_0x2735c0),-(_0x2735c0*Math['pow'](0x2,0xa*(_0xd52c3f-=0x1))*Math['sin'](0x2*(_0xd52c3f-_0x4ecb59)*Math['PI']/_0x3f654f));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x3cd9ff){
var _0xc55edf,_0x288454=0.1,_0x2dbccd=0.4;
if(0x0==_0x3cd9ff)return 0x0;
if(0x1==_0x3cd9ff)return 0x1;
return _0x2dbccd||(_0x2dbccd=0.3),!_0x288454||0x1>_0x288454?(_0x288454=0x1,_0xc55edf=_0x2dbccd/0x4):_0xc55edf=_0x2dbccd/(0x2*Math['PI'])*Math['asin'](0x1/_0x288454),_0x288454*Math['pow'](0x2,-0xa*_0x3cd9ff)*Math['sin'](0x2*(_0x3cd9ff-_0xc55edf)*Math['PI']/_0x2dbccd)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x32129b){
var _0x42604b,_0x1a20db=0.1,_0x631a00=0.4;
if(0x0==_0x32129b)return 0x0;
if(0x1==_0x32129b)return 0x1;
return _0x631a00||(_0x631a00=0.3),!_0x1a20db||0x1>_0x1a20db?(_0x1a20db=0x1,_0x42604b=_0x631a00/0x4):_0x42604b=_0x631a00/(0x2*Math['PI'])*Math['asin'](0x1/_0x1a20db),0x1>(_0x32129b*=0x2)?-0.5*_0x1a20db*Math['pow'](0x2,0xa*(_0x32129b-=0x1))*Math['sin'](0x2*(_0x32129b-_0x42604b)*Math['PI']/_0x631a00):0.5*_0x1a20db*Math['pow'](0x2,-0xa*(_0x32129b-=0x1))*Math['sin'](0x2*(_0x32129b-_0x42604b)*Math['PI']/_0x631a00)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x59fce7){
return _0x59fce7*_0x59fce7*(2.70158*_0x59fce7-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x54ba5b){
return(_0x54ba5b-=0x1)*_0x54ba5b*(2.70158*_0x54ba5b+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x5d6e3c){
return 0x1>(_0x5d6e3c*=0x2)?0.5*_0x5d6e3c*_0x5d6e3c*(3.5949095*_0x5d6e3c-2.5949095):0.5*((_0x5d6e3c-=0x2)*_0x5d6e3c*(3.5949095*_0x5d6e3c+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x4672d6){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x4672d6);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x2e7615){
return(_0x2e7615/=0x1)<0x1/2.75?7.5625*_0x2e7615*_0x2e7615:_0x2e7615<0x2/2.75?7.5625*(_0x2e7615-=1.5/2.75)*_0x2e7615+0.75:_0x2e7615<2.5/2.75?7.5625*(_0x2e7615-=2.25/2.75)*_0x2e7615+0.9375:7.5625*(_0x2e7615-=2.625/2.75)*_0x2e7615+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x39f44a){
return 0.5>_0x39f44a?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x39f44a):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x39f44a-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x1071d1,_0x40f134){
var _0xbc2a04=_0x1071d1['length']-0x1,_0x429ea4=_0xbc2a04*_0x40f134,_0x30ae5e=Math['floor'](_0x429ea4),_0x137a91=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x40f134?_0x137a91(_0x1071d1[0x0],_0x1071d1[0x1],_0x429ea4):0x1<_0x40f134?_0x137a91(_0x1071d1[_0xbc2a04],_0x1071d1[_0xbc2a04-0x1],_0xbc2a04-_0x429ea4):_0x137a91(_0x1071d1[_0x30ae5e],_0x1071d1[_0x30ae5e+0x1>_0xbc2a04?_0xbc2a04:_0x30ae5e+0x1],_0x429ea4-_0x30ae5e);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x29f6e1){
this['standing']=!0x1,_0x29f6e1['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x29f6e1['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x29f6e1['collision']['slope']){
var _0x284bd2=_0x29f6e1['collision']['slope'];
if(0x0<this['bounciness']){
var _0xf1e3aa=this['vel']['x']*_0x284bd2['nx']+this['vel']['y']*_0x284bd2['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x284bd2['nx']*_0xf1e3aa)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x284bd2['ny']*_0xf1e3aa)*this['bounciness'];

}else _0xf1e3aa=(this['vel']['x']*_0x284bd2['x']+this['vel']['y']*_0x284bd2['y'])/(_0x284bd2['x']*_0x284bd2['x']+_0x284bd2['y']*_0x284bd2['y']),this['vel']['x']=_0x284bd2['x']*_0xf1e3aa,this['vel']['y']=_0x284bd2['y']*_0xf1e3aa,_0x284bd2=Math['atan2'](_0x284bd2['x'],_0x284bd2['y']),_0x284bd2>this['slopeStanding']['min']&&_0x284bd2<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x29f6e1['pos']['x'],this['pos']['y']=_0x29f6e1['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x3c911e){
for(var _0x8b39e5=0x0;
_0x8b39e5<this['length'];
++_0x8b39e5)if(this[_0x8b39e5]===_0x3c911e)return _0x8b39e5;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x17aab4){
this['_tweens']['push'](_0x17aab4);

},'remove':function(_0x501b37){
_0x501b37=this['_tweens']['indexOf'](_0x501b37),-0x1!==_0x501b37&&this['_tweens']['splice'](_0x501b37,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x5e762a=0x0,_0x4628b2=null;
_0x5e762a<this['_tweens']['length'];
)_0x4628b2=this['_tweens'][_0x5e762a],_0x4628b2['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x4628b2),_0x4628b2['pause']()),_0x5e762a++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0xf229f0=0x0;
_0xf229f0<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0xf229f0]['resume'](),_0xf229f0++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x558cca,_0x454e02){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x378985=0x0;
for(_0x558cca=void 0x0!==_0x558cca?_0x558cca:ig['game']['tweens']['now']();
_0x378985<this['_tweens']['length'];
)this['_tweens'][_0x378985]['update'](_0x558cca)||_0x454e02?_0x378985++:this['_tweens']['splice'](_0x378985,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x2d9d65){
this['_object']=_0x2d9d65;

},'to':function(_0x4aa390,_0x373100){
return this['_valuesEnd']=_0x4aa390,void 0x0!==_0x373100&&(this['_duration']=_0x373100),this;

},'start':function(_0x57b9e7){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x57b9e7?_0x57b9e7:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x54b493 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x54b493]instanceof Array){
if(0x0===this['_valuesEnd'][_0x54b493]['length'])continue;
this['_valuesEnd'][_0x54b493]=[this['_object'][_0x54b493]]['concat'](this['_valuesEnd'][_0x54b493]);

}void 0x0!==this['_object'][_0x54b493]&&(this['_valuesStart'][_0x54b493]=this['_object'][_0x54b493],!0x1===this['_valuesStart'][_0x54b493]instanceof Array&&(this['_valuesStart'][_0x54b493]*=0x1),this['_valuesStartRepeat'][_0x54b493]=this['_valuesStart'][_0x54b493]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x45667d=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x45667d,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x21f580=0x0,_0x100d06=this['_chainedTweens']['length'];
_0x21f580<_0x100d06;
_0x21f580++)this['_chainedTweens'][_0x21f580]['stop']();

},'delay':function(_0x229a1b){
return this['_delayTime']=_0x229a1b,this;

},'repeat':function(_0x2eff8e){
return this['_repeat']=_0x2eff8e,this;

},'repeatDelay':function(_0x41ae97){
return this['_repeatDelayTime']=_0x41ae97,this;

},'yoyo':function(_0x52c5ed){
return this['_yoyo']=_0x52c5ed,this;

},'easing':function(_0x5e9951){
return this['_easingFunction']=_0x5e9951,this;

},'interpolation':function(_0x3b50bc){
return this['_interpolationFunction']=_0x3b50bc,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x2c23d9){
return this['_onStartCallback']=_0x2c23d9,this;

},'onUpdate':function(_0x49aed9){
return this['_onUpdateCallback']=_0x49aed9,this;

},'onComplete':function(_0x153e4d){
return this['_onCompleteCallback']=_0x153e4d,this;

},'onStop':function(_0xe15eb4){
return this['_onStopCallback']=_0xe15eb4,this;

},'onPause':function(_0x56dcc7){
return this['_onPauseCallback']=_0x56dcc7,this;

},'onResume':function(_0x13c1da){
return this['_onResumeCallback']=_0x13c1da,this;

},'update':function(_0x5709d3){
var _0x156f9b,_0x410de2,_0x4cb2aa;
if(_0x5709d3<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x410de2=(_0x5709d3-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x410de2=0x1<_0x410de2?0x1:_0x410de2,_0x4cb2aa=this['_easingFunction'](_0x410de2);
for(_0x156f9b in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x156f9b]){
var _0x4a47ca=this['_valuesStart'][_0x156f9b]||0x0,_0x5d9865=this['_valuesEnd'][_0x156f9b];
_0x5d9865 instanceof Array?this['_object'][_0x156f9b]=this['_interpolationFunction'](_0x5d9865,_0x4cb2aa):('string'===typeof _0x5d9865&&(_0x5d9865='+'===_0x5d9865['charAt'](0x0)||'-'===_0x5d9865['charAt'](0x0)?_0x4a47ca+parseFloat(_0x5d9865):parseFloat(_0x5d9865)),'number'===typeof _0x5d9865&&(this['_object'][_0x156f9b]=_0x4a47ca+(_0x5d9865-_0x4a47ca)*_0x4cb2aa));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x4cb2aa);
if(0x1===_0x410de2){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x156f9b in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x156f9b]&&(this['_valuesStartRepeat'][_0x156f9b]=_valuesStartRepeat[_0x156f9b]+parseFloat(_valuesEnd[_0x156f9b])),this['_yoyo']&&(_0x410de2=this['_valuesStartRepeat'][_0x156f9b],this['_valuesStartRepeat'][_0x156f9b]=this['_valuesEnd'][_0x156f9b],this['_valuesEnd'][_0x156f9b]=_0x410de2),this['_valuesStart'][_0x156f9b]=this['_valuesStartRepeat'][_0x156f9b];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x5709d3+this['_repeatDelayTime']:_0x5709d3+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x5709d3=0x0;
for(_0x156f9b=this['_chainedTweens']['length'];
_0x5709d3<_0x156f9b;
_0x5709d3++)this['_chainedTweens'][_0x5709d3]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x1a6a2c=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x3c06a9,_0x173722){
var _0x425e3b=_0x3c06a9['length']-0x1,_0x55bb04=_0x425e3b*_0x173722,_0x53d079=Math['floor'](_0x55bb04),_0x513718=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x173722?_0x513718(_0x3c06a9[0x0],_0x3c06a9[0x1],_0x55bb04):0x1<_0x173722?_0x513718(_0x3c06a9[_0x425e3b],_0x3c06a9[_0x425e3b-0x1],_0x425e3b-_0x55bb04):_0x513718(_0x3c06a9[_0x53d079],_0x3c06a9[_0x53d079+0x1>_0x425e3b?_0x425e3b:_0x53d079+0x1],_0x55bb04-_0x53d079);

},'Bezier':function(_0x4d61c4,_0x449fcf){
for(var _0x1222dc=0x0,_0x25c768=_0x4d61c4['length']-0x1,_0x5ae8f6=Math['pow'],_0x2c8635=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0xcf2582=0x0;
_0xcf2582<=_0x25c768;
_0xcf2582++)_0x1222dc+=_0x5ae8f6(0x1-_0x449fcf,_0x25c768-_0xcf2582)*_0x5ae8f6(_0x449fcf,_0xcf2582)*_0x4d61c4[_0xcf2582]*_0x2c8635(_0x25c768,_0xcf2582);
return _0x1222dc;

},'CatmullRom':function(_0x188990,_0x299abe){
var _0x1bda0f=_0x188990['length']-0x1,_0x2a7369=_0x1bda0f*_0x299abe,_0x1c0497=Math['floor'](_0x2a7369),_0x333373=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x188990[0x0]===_0x188990[_0x1bda0f]?(0x0>_0x299abe&&(_0x1c0497=Math['floor'](_0x2a7369=_0x1bda0f*(0x1+_0x299abe))),_0x333373(_0x188990[(_0x1c0497-0x1+_0x1bda0f)%_0x1bda0f],_0x188990[_0x1c0497],_0x188990[(_0x1c0497+0x1)%_0x1bda0f],_0x188990[(_0x1c0497+0x2)%_0x1bda0f],_0x2a7369-_0x1c0497)):0x0>_0x299abe?_0x188990[0x0]-(_0x333373(_0x188990[0x0],_0x188990[0x0],_0x188990[0x1],_0x188990[0x1],-_0x2a7369)-_0x188990[0x0]):0x1<_0x299abe?_0x188990[_0x1bda0f]-(_0x333373(_0x188990[_0x1bda0f],_0x188990[_0x1bda0f],_0x188990[_0x1bda0f-0x1],_0x188990[_0x1bda0f-0x1],_0x2a7369-_0x1bda0f)-_0x188990[_0x1bda0f]):_0x333373(_0x188990[_0x1c0497?_0x1c0497-0x1:0x0],_0x188990[_0x1c0497],_0x188990[_0x1bda0f<_0x1c0497+0x1?_0x1bda0f:_0x1c0497+0x1],_0x188990[_0x1bda0f<_0x1c0497+0x2?_0x1bda0f:_0x1c0497+0x2],_0x2a7369-_0x1c0497);

},'Utils':{
'Linear':function(_0x145396,_0x4a6d39,_0x83ea51){
return(_0x4a6d39-_0x145396)*_0x83ea51+_0x145396;

},'Bernstein':function(_0x2bcfcc,_0x3e56c8){
var _0x210029=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x210029(_0x2bcfcc)/_0x210029(_0x3e56c8)/_0x210029(_0x2bcfcc-_0x3e56c8);

},'Factorial':function(_0xf6fbbf){
var _0x3d0029=0x1;
if(_0x1a6a2c[_0xf6fbbf])return _0x1a6a2c[_0xf6fbbf];
for(var _0x3ea537=_0xf6fbbf;
0x1<_0x3ea537;
_0x3ea537--)_0x3d0029*=_0x3ea537;
return _0x1a6a2c[_0xf6fbbf]=_0x3d0029;

},'CatmullRom':function(_0x455871,_0x3266c3,_0x323836,_0x248bd0,_0x5e0472){
_0x455871=0.5*(_0x323836-_0x455871),_0x248bd0=0.5*(_0x248bd0-_0x3266c3);
var _0x20faaf=_0x5e0472*_0x5e0472;
return(0x2*_0x3266c3-0x2*_0x323836+_0x455871+_0x248bd0)*_0x5e0472*_0x20faaf+(-0x3*_0x3266c3+0x3*_0x323836-0x2*_0x455871-_0x248bd0)*_0x20faaf+_0x455871*_0x5e0472+_0x3266c3;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x21a65f=getQueryVariable('webview');
if(_0x21a65f)switch(_0x21a65f){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x21a65f=getQueryVariable('debug'))switch(_0x21a65f){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0xdd2789,_0x3d878a){
this['game']=_0xdd2789,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x3d878a);

},'loadLevel':function(_0x5557d1){
for(var _0x3f1795 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x254a5a=ig['domHandler']['getElementById']('#'+_0x3f1795);
ig['domHandler']['hide'](_0x254a5a);

}return this['currentLevel']=_0x5557d1,this['game']['loadLevel'](this['levels'][_0x5557d1]),!0x0;

},'loadLevelWithoutEntities':function(_0x5bb36a){
return this['currentLevel']=_0x5bb36a,this['game']['loadLevelWithoutEntities'](this['levels'][_0x5bb36a]),!0x0;

},'append':function(_0x281b4d){
return newLevels=[],'object'===typeof _0x281b4d?(_0x281b4d['constructor']===[]['constructor']?newLevels=_0x281b4d:newLevels[0x0]=_0x281b4d,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x50f9d3){
var _0x386420=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x50f9d3&&(_0x386420=i);
return 0x0<=_0x386420?this['loadLevel'](_0x386420):!0x1;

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

},'isSet':function(_0x281c7b){
return null!==this['get'](_0x281c7b);

},'initUnset':function(_0x4ce80a,_0x1633e6){
null===this['get'](_0x4ce80a)&&this['set'](_0x4ce80a,_0x1633e6);

},'get':function(_0x37327e){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x37327e));

}catch(_0x480d25){
return window['localStorage']['getItem'](_0x37327e);

}
},'getInt':function(_0x2c32e0){
return~~this['get'](_0x2c32e0);

},'getFloat':function(_0x5e4cff){
return parseFloat(this['get'](_0x5e4cff));

},'getBool':function(_0x76f3b4){
return!!this['get'](_0x76f3b4);

},'key':function(_0x4bd423){
return this['isCapable']()?window['localStorage']['key'](_0x4bd423):null;

},'set':function(_0x430b25,_0x523fd8){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x430b25,JSON['stringify'](_0x523fd8));

}catch(_0x465627){
console['log'](_0x465627);

}
},'setHighest':function(_0x53a79d,_0x4f0042){
_0x4f0042>this['getFloat'](_0x53a79d)&&this['set'](_0x53a79d,_0x4f0042);

},'remove':function(_0x26d00e){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x26d00e);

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

}catch(_0x1d3ad4){

}
},'requestFullscreen':function(){
var _0x4e9b03=document['documentElement'];
_0x4e9b03['requestFullscreen']?_0x4e9b03['requestFullscreen']():_0x4e9b03['webkitRequestFullscreen']?_0x4e9b03['webkitRequestFullscreen']():_0x4e9b03['mozRequestFullScreen']?_0x4e9b03['mozRequestFullScreen']():_0x4e9b03['msRequestFullscreen']?_0x4e9b03['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x443c13){
var _0x1d5d97=ig['Fullscreen']['divs'],_0x5a0e4a;
for(_0x5a0e4a in _0x1d5d97)_0x1d5d97=ig['domHandler']['getElementById']('#'+_0x5a0e4a),ig['domHandler']['hide'](_0x1d5d97);
return this['parent'](_0x443c13);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x9d34dc=ig['Fullscreen']['divs'],_0x4a5276;
for(_0x4a5276 in _0x9d34dc){
var _0x5126eb=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0xd2482d=ig['domHandler']['getElementById']('#'+_0x4a5276),_0x591ae5=_0x9d34dc[_0x4a5276]['entity_pos_x'],_0x98b221=_0x9d34dc[_0x4a5276]['entity_pos_y'],_0x1304e0=_0x9d34dc[_0x4a5276]['width'],_0x11450d=_0x9d34dc[_0x4a5276]['height'],_0x19f953=ig['domHandler']['getElementById']('#canvas'),_0x561445=ig['domHandler']['getOffsets'](_0x19f953);
ig['ua']['mobile']?(_0x19f953=_0x561445['left'],_0x561445=_0x561445['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x591ae5=Math['floor'](_0x19f953+_0x591ae5*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x98b221=Math['floor'](_0x561445+_0x98b221*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x1304e0=Math['floor'](_0x1304e0*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x11450d=Math['floor'](_0x11450d*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x591ae5=Math['floor'](_0x591ae5*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x98b221=Math['floor'](_0x98b221*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1304e0=Math['floor'](_0x1304e0*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x11450d=Math['floor'](_0x11450d*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x19f953=_0x561445['left'],_0x561445=_0x561445['top'],_0x591ae5=Math['floor'](_0x19f953+_0x591ae5*_0x5126eb)+'px',_0x98b221=Math['floor'](_0x561445+_0x98b221*_0x5126eb)+'px',_0x1304e0=Math['floor'](_0x1304e0*_0x5126eb)+'px',_0x11450d=Math['floor'](_0x11450d*_0x5126eb)+'px'),ig['domHandler']['css'](_0xd2482d,{
'float':'left','position':'absolute','left':_0x591ae5,'top':_0x98b221,'width':_0x1304e0,'height':_0x11450d,'z-index':0x3
}),_0x9d34dc[_0x4a5276]['font-size']&&ig['domHandler']['css'](_0xd2482d,{
'font-size':_0x9d34dc[_0x4a5276]['font-size']*_0x5126eb+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x2020f6,_0x2427a1,_0x32911d){
this['parent'](_0x2020f6,_0x2427a1,_0x32911d),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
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
var _0x4daf66=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x4daf66?(ig['domHandler']['show'](_0x4daf66),ig['domHandler']['attr'](_0x4daf66,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0xe2ff6c,_0x39e421){
_0xe2ff6c=this['pos']['x'],_0x39e421=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']===_0xe2ff6c&&this['prevPos']['y']===_0x39e421)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0xe2ff6c,this['prevPos']['y']=_0x39e421);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0xb7408a=this['identifier'],_0x109012=this['invisImagePath'],_0x2ee134=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x2ee134,'id',_0xb7408a),ig['domHandler']['attr'](_0x2ee134,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x116225=ig['domHandler']['create']('a'),_0x56404e=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x56404e,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x56404e,'src',_0x109012),_0x109012=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x5d31ec=ig['domHandler']['getElementById']('#canvas'),_0x5d31ec=ig['domHandler']['getOffsets'](_0x5d31ec),_0x42f83e=_0x5d31ec['left'],_0x36c7e9=_0x5d31ec['top'];
console['log'](_0x5d31ec['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x5d31ec=Math['floor'](_0x42f83e+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x36c7e9=Math['floor'](_0x36c7e9+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x42f83e=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x109012=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x5d31ec=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x36c7e9=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x42f83e=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x109012=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x5d31ec=ig['domHandler']['getElementById']('#canvas'),_0x5d31ec=ig['domHandler']['getOffsets'](_0x5d31ec),_0x42f83e=_0x5d31ec['left'],_0x36c7e9=_0x5d31ec['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x5d31ec=Math['floor'](_0x42f83e+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x36c7e9=Math['floor'](_0x36c7e9+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x42f83e=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x109012=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x5d31ec=Math['floor'](_0x42f83e+this['pos']['x']*_0x109012)+'px',_0x36c7e9=Math['floor'](_0x36c7e9+this['pos']['y']*_0x109012)+'px',_0x42f83e=Math['floor'](this['size']['x']*_0x109012)+'px',_0x109012=Math['floor'](this['size']['y']*_0x109012)+'px');
ig['domHandler']['css'](_0x2ee134,{
'float':'left','position':'absolute','left':_0x5d31ec,'top':_0x36c7e9,'width':_0x42f83e,'height':_0x109012,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x2ee134,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x116225,_0x56404e),ig['domHandler']['appendChild'](_0x2ee134,_0x116225),ig['domHandler']['appendToBody'](_0x2ee134),ig['Fullscreen']['divs'][_0xb7408a]={

},ig['Fullscreen']['divs'][_0xb7408a]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0xb7408a]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0xb7408a]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0xb7408a]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x2e82a1,_0x3f6266,_0x4ca805){
switch(_0x4ca805){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x2e82a1,_0x3f6266);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x2e82a1,_0x3f6266);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x2e82a1,_0x3f6266);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x2e82a1,_0x3f6266);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x2e82a1,_0x3f6266);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x2e82a1,_0x3f6266);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x2e82a1,_0x3f6266);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x2e82a1,_0x3f6266);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x2e82a1,_0x3f6266);
default:return this['toAnchorDefault'](_0x2e82a1,_0x3f6266);

}
},'toAnchorDefault':function(_0x24c324,_0x867791){
return{
'x':_0x24c324+(this['width']-this['originalWidth'])/0x2,'y':_0x867791+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0xc54b3b,_0x2aa37a){
return{
'x':_0xc54b3b+this['halfWidth'],'y':_0x2aa37a+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x5818cb,_0x4f869e){
return{
'x':_0x5818cb,'y':_0x4f869e+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x2d1c6e,_0x39a68c){
return{
'x':_0x2d1c6e+this['halfWidth'],'y':_0x39a68c
};

},'toAnchorRightMiddle':function(_0x18c92d,_0x1c1146){
return{
'x':_0x18c92d+this['width'],'y':_0x1c1146+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x26eef9,_0x57bc2b){
return{
'x':_0x26eef9+this['halfWidth'],'y':_0x57bc2b+this['height']
};

},'toAnchorTopLeft':function(_0x57cdd3,_0x4380f7){
return{
'x':_0x57cdd3,'y':_0x4380f7
};

},'toAnchorBottomLeft':function(_0x4bc2e1,_0x572609){
return{
'x':_0x4bc2e1,'y':_0x572609+this['height']
};

},'toAnchorTopRight':function(_0x1d1fee,_0x29196a){
return{
'x':_0x1d1fee+this['width'],'y':_0x29196a
};

},'toAnchorBottomRight':function(_0x5d3fc8,_0x4ab928){
return{
'x':_0x5d3fc8+this['width'],'y':_0x4ab928+this['height']
};

},'drawScaledImage':function(_0x126337,_0x5a2b4b,_0x536050,_0x3fa3be,_0xdabf1c,_0x2ea085,_0xb71291){
_0x2ea085||(_0x2ea085=0x0),_0xb71291||(_0xb71291=0x0);
var _0x558af5=ig['system']['context'];
_0x558af5['save'](),_0x558af5['translate'](_0x5a2b4b,_0x536050),(0x1!=_0x3fa3be||0x1!=_0xdabf1c)&&_0x558af5['scale'](_0x3fa3be,_0xdabf1c),_0x126337['draw'](-_0x126337['width']*_0x2ea085,-_0x126337['height']*_0xb71291),_0x558af5['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x328729=window['innerWidth'],_0x578e7d=window['innerHeight'],_0xcd923f=_0x328729/_0x578e7d,_0x5bef2b=this['originalResolution']['x']/this['originalResolution']['y'],_0x2982d6=0x0,_0x2288db=0x0;
this['windowSize']=new Vector2(_0x328729,_0x578e7d),_0xcd923f<_0x5bef2b?(_0x2982d6=this['originalResolution']['x'],_0x2288db=_0x2982d6/_0xcd923f,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x2288db/this['originalResolution']['y']):(_0x2288db=this['originalResolution']['y'],_0x2982d6=_0x2288db*_0xcd923f,ig['responsive']['scaleX']=_0x2982d6/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x328729/_0x2982d6,_0x578e7d/_0x2288db),this['desktop']['actualResolution']=new Vector2(_0x2982d6,_0x2288db),this['mobile']['actualResolution']=new Vector2(_0x2982d6,_0x2288db),this['desktop']['actualSize']=new Vector2(_0x328729,_0x578e7d),this['mobile']['actualSize']=new Vector2(_0x328729,_0x578e7d),ig['responsive']['width']=_0x2982d6,ig['responsive']['height']=_0x2288db,ig['responsive']['halfWidth']=_0x2982d6/0x2,ig['responsive']['halfHeight']=_0x2288db/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x2fa256=0x0;
_0x2fa256<this['coreDivsToResize']['length'];
_0x2fa256++){
var _0x29d5ff=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x2fa256]),_0x15af8a=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0xcc5a36=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x15af8a&&(_0x15af8a=0x0),0x0>_0xcc5a36&&(_0xcc5a36=0x0),ig['domHandler']['resizeOffset'](_0x29d5ff,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x15af8a,_0xcc5a36);

}for(var _0x4a3586 in this['adsToResize'])_0x2fa256=ig['domHandler']['getElementById']('#'+_0x4a3586),_0x29d5ff=ig['domHandler']['getElementById']('#'+_0x4a3586+'-Box'),_0x15af8a=(window['innerWidth']-this['adsToResize'][_0x4a3586]['box-width'])/0x2+'px',_0xcc5a36=(window['innerHeight']-this['adsToResize'][_0x4a3586]['box-height'])/0x2+'px',_0x2fa256&&ig['domHandler']['css'](_0x2fa256,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x29d5ff&&ig['domHandler']['css'](_0x29d5ff,{
'left':_0x15af8a,'top':_0xcc5a36
});
_0x2fa256=ig['domHandler']['getElementById']('#canvas'),_0x29d5ff=ig['domHandler']['getOffsets'](_0x2fa256),_0x2fa256=_0x29d5ff['left'],_0x29d5ff=_0x29d5ff['top'],_0x15af8a=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x4a3586 in this['dynamicClickableEntityDivs'])_0xcc5a36=ig['domHandler']['getElementById']('#'+_0x4a3586),ig['domHandler']['css'](_0xcc5a36,{
'float':'left','position':'absolute','left':Math['floor'](_0x2fa256+this['dynamicClickableEntityDivs'][_0x4a3586]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x29d5ff+this['dynamicClickableEntityDivs'][_0x4a3586]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x4a3586]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x4a3586]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x4a3586]['font-size']&&ig['domHandler']['css'](_0xcc5a36,{
'font-size':this['dynamicClickableEntityDivs'][_0x4a3586]['font-size']*_0x15af8a+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),'undefined'!=typeof BABYLON&&this['resizeBabylon'](),ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x1eb4b4=window['innerWidth'],_0x4d59a8=window['innerHeight'],_0x447631=_0x1eb4b4/_0x4d59a8,_0x2ebb47=ig['responsive']['originalWidth'],_0x4c4e6d=ig['responsive']['originalHeight'],_0x47d7bf=_0x2ebb47/_0x4c4e6d,_0x2bc0ca=Math['max'](_0x2ebb47,_0x4c4e6d);
ig['ua']['mobile']&&(_0x2bc0ca=0x280),minSize=Math['min'](_0x2ebb47,_0x4c4e6d),_0x447631>_0x47d7bf?(_0x4d59a8>_0x4c4e6d&&(_0x4d59a8=_0x4c4e6d),_0x1eb4b4=Math['floor'](window['innerWidth']/window['innerHeight']*_0x4d59a8),_0x1eb4b4>_0x2bc0ca&&(_0x1eb4b4=_0x2bc0ca),_0x4d59a8=Math['floor'](window['innerHeight']/window['innerWidth']*_0x1eb4b4)):(_0x1eb4b4>_0x2ebb47&&(_0x1eb4b4=_0x2ebb47),_0x4d59a8=Math['floor'](window['innerHeight']/window['innerWidth']*_0x1eb4b4),_0x4d59a8>_0x2bc0ca&&(_0x4d59a8=_0x2bc0ca),_0x1eb4b4=Math['floor'](window['innerWidth']/window['innerHeight']*_0x4d59a8)),_0x2ebb47=_0x447631=0x1,window['innerWidth']>_0x2bc0ca&&(_0x447631=window['innerWidth']/_0x2bc0ca),window['innerHeight']>_0x2bc0ca&&(_0x2ebb47=window['innerHeight']/_0x2bc0ca),wgl['system']['engine']['setSize'](_0x1eb4b4,_0x4d59a8),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x447631,_0x2ebb47)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x2bc0ca&&(ig['gameScene']['zoomFactor']=_0x2bc0ca/minSize),ig['wglW']=_0x1eb4b4,ig['wglH']=_0x4d59a8,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x33193b,_0x129757,_0x5dfa9a){
this['parent'](_0x33193b,_0x129757,_0x5dfa9a),_0x5dfa9a['anchorType']||(this['anchorType']='none'),this['anchoredPositionX']=_0x33193b,this['anchoredPositionY']=_0x129757;

},'setAnchoredPosition':function(_0x21b142,_0x1b0e74,_0x21fdf8){
_0x21fdf8||(_0x21fdf8='default'),this['anchorType']=_0x21fdf8,this['anchoredPositionX']=_0x21b142,this['anchoredPositionY']=_0x1b0e74;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x4121a5=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x4121a5['x'],this['pos']['y']=_0x4121a5['y'];

}
}
});

}),this['START_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('plugins.branding.splash')['requires']('impact.impact','impact.entity')['defines'](function(){
ig['BrandingSplash']=ig['Class']['extend']({
'init':function(){
ig['game']['spawnEntity'](EntityBranding,0x0,0x0),console['log']('spawn\x20branding');

}
}),EntityBranding=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x528eae,_0x4ee2fc,_0x45b10d){
this['parent'](_0x528eae,_0x4ee2fc,_0x45b10d),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x528eae=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x4ee2fc=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x528eae['chain'](_0x4ee2fc),_0x528eae['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x5500ef){
for(k in dynamicClickableEntityDivs)if(k==_0x5500ef)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x9e09c8,_0x2e69e9,_0x7bdf7c){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x9e09c8)?(ig['game']['showOverlay']([_0x9e09c8]),$('#'+_0x9e09c8)['find']('[href]')['attr']('href',_0x2e69e9)):this['createClickableOutboundLayer'](_0x9e09c8,_0x2e69e9,'media/graphics/misc/invisible.png',_0x7bdf7c));

},'createClickableOutboundLayer':function(_0x2b50eb,_0x29b50c,_0x2942bc,_0x5837ab){
var _0xe91bf0=ig['$new']('div');
_0xe91bf0['id']=_0x2b50eb,document['body']['appendChild'](_0xe91bf0),_0xe91bf0=$('#'+_0xe91bf0['id']),_0xe91bf0['css']('float','left'),_0xe91bf0['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x2736f2=window['innerHeight']/mobileHeight,_0x577715=window['innerWidth']/mobileWidth;
_0xe91bf0['css']('left',this['pos']['x']*_0x577715),_0xe91bf0['css']('top',this['pos']['y']*_0x2736f2),_0xe91bf0['css']('width',this['size']['x']*_0x577715),_0xe91bf0['css']('height',this['size']['y']*_0x2736f2);

}else _0x2736f2=w/0x2-destW/0x2,_0x577715=h/0x2-destH/0x2,console['log'](_0x2736f2,_0x577715),_0xe91bf0['css']('left',_0x2736f2+this['pos']['x']*multiplier),_0xe91bf0['css']('top',_0x577715+this['pos']['y']*multiplier),_0xe91bf0['css']('width',this['size']['x']*multiplier),_0xe91bf0['css']('height',this['size']['y']*multiplier);
_0x5837ab?_0xe91bf0['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x29b50c+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2942bc+'\x27></a>'):_0xe91bf0['html']('<a\x20href=\x27'+_0x29b50c+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2942bc+'\x27></a>'),dynamicClickableEntityDivs[_0x2b50eb]={

},dynamicClickableEntityDivs[_0x2b50eb]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x2b50eb]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x2b50eb]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x2b50eb]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x44d5c4,_0x1b1dfd,_0x1990b6){
this['parent'](_0x44d5c4,_0x1b1dfd,_0x1990b6),!ig['global']['wm']&&!isNaN(_0x1990b6['zIndex'])&&(this['zIndex']=_0x1990b6['zIndex']),_0x44d5c4=Math['floor'](0x100*Math['random']()),_0x1b1dfd=Math['floor'](0x100*Math['random']()),_0x1990b6=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x44d5c4+','+_0x1990b6+','+_0x1b1dfd+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x27739c){
this['pos']=new Vector2(_0x27739c['pos']['x'],_0x27739c['pos']['y']),this['size']=new Vector2(_0x27739c['size']['x'],_0x27739c['size']['y']);
var _0x49c0cc='more-games',_0x439a85='www.google.com',_0x6d52a6=!0x1;
_0x27739c['div_layer_name']&&(_0x49c0cc=_0x27739c['div_layer_name']),_0x27739c['link']&&(_0x439a85=_0x27739c['link']),_0x27739c['newWindow']&&(_0x6d52a6=_0x27739c['newWindow']),this['createClickableLayer'](_0x49c0cc,_0x439a85,_0x6d52a6);

},'createClickableLayer':function(_0x54152b,_0x7517e6,_0x205f6f){
this['identifier']=_0x54152b;
var _0x584b7d=ig['domHandler']['getElementById']('#'+_0x54152b);
_0x584b7d?(ig['domHandler']['show'](_0x584b7d),ig['domHandler']['attr'](_0x584b7d,'href',_0x7517e6)):this['createClickableOutboundLayer'](_0x54152b,_0x7517e6,this['invisImagePath'],_0x205f6f);

},'update':function(_0x4fa482,_0x59c193){
this['pos']['x']===_0x4fa482&&this['pos']['y']===_0x59c193||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'update2':function(_0x5d7380,_0x5eb3df,_0x3ff12a,_0x106e7d){
this['pos']['x']==_0x5d7380&&this['pos']['y']==_0x5eb3df||(this['pos']['x']=_0x5d7380,this['pos']['y']=_0x5eb3df,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=_0x3ff12a,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=_0x106e7d,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=_0x5d7380,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=_0x5eb3df,ig['sizeHandler']['resize']());

},'createClickableOutboundLayer':function(_0x77563,_0x4e480b,_0x38591d,_0x1022ac){
var _0x5bd341=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x5bd341,'id',_0x77563);
var _0x12291c=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x5bd341,'mousedown',function(_0x8b9a38){
_0x8b9a38['preventDefault']();

}),_0x1022ac?(ig['domHandler']['attr'](_0x12291c,'href',_0x4e480b),ig['domHandler']['attr'](_0x12291c,'target','_blank')):ig['domHandler']['attr'](_0x12291c,'href',_0x4e480b),_0x4e480b=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x4e480b,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x4e480b,'src',_0x38591d),_0x38591d=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x1022ac=ig['domHandler']['getElementById']('#canvas'),_0x1022ac=ig['domHandler']['getOffsets'](_0x1022ac);
var _0x575817=_0x1022ac['left'],_0x52aa25=_0x1022ac['top'];
console['log'](_0x1022ac['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x1022ac=Math['floor'](_0x575817+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x52aa25=Math['floor'](_0x52aa25+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x575817=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x38591d=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x1022ac=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x52aa25=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x575817=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x38591d=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x1022ac=ig['domHandler']['getElementById']('#canvas'),_0x1022ac=ig['domHandler']['getOffsets'](_0x1022ac),_0x575817=_0x1022ac['left'],_0x52aa25=_0x1022ac['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x1022ac=Math['floor'](_0x575817+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x52aa25=Math['floor'](_0x52aa25+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x575817=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x38591d=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x1022ac=Math['floor'](_0x575817+this['pos']['x']*_0x38591d)+'px',_0x52aa25=Math['floor'](_0x52aa25+this['pos']['y']*_0x38591d)+'px',_0x575817=Math['floor'](this['size']['x']*_0x38591d)+'px',_0x38591d=Math['floor'](this['size']['y']*_0x38591d)+'px');
ig['domHandler']['css'](_0x5bd341,{
'float':'left','position':'absolute','left':_0x1022ac,'top':_0x52aa25,'width':_0x575817,'height':_0x38591d,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x5bd341,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x12291c,_0x4e480b),ig['domHandler']['appendChild'](_0x5bd341,_0x12291c),ig['domHandler']['appendToBody'](_0x5bd341),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x77563]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x77563]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x77563]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x77563]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x77563]['entity_pos_y']=this['pos']['y'];

},'show':function(){
document['getElementById']('more-games')['style']['visibility']='visible';

},'hide':function(){
document['getElementById']('more-games')['style']['visibility']='hidden';

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x45daed,_0x2b0bc2,_0x3c7965){
this['parent'](_0x45daed,_0x2b0bc2,_0x3c7965);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x3c7965&&_0x3c7965['centralize']&&(this['pos']['x']=ig['responsive']['originalWidth']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x3c7965['div_layer_name']?_0x3c7965['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x4e73d4=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x4e73d4);

},'hide':function(){
var _0x372c3a=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x372c3a);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x2f6cbf,_0x525225,_0x42f649){
this['parent'](_0x2f6cbf,_0x525225,_0x42f649);
if(_0x42f649)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x2f6cbf=_0x42f649['div_layer_name'],console['log']('settings.centralize:',_0x42f649['centralize']),_0x42f649['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x2f6cbf='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x2f6cbf,'centralize':centralize
});

}catch(_0x46fa51){
console['log'](_0x46fa51);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/btn_more_games.png',0x40,0x42),'size':{
'x':0x40,'y':0x42
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0xe30f33,_0x12c065,_0x2363b0){
this['parent'](_0xe30f33,_0x12c065,_0x2363b0),ig['global']['wm']||(this['div_layer_name']=_0x2363b0['div_layer_name']?_0x2363b0['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent'](),this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x23a14e=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x23a14e&&ig['domHandler']['show'](_0x23a14e);

},'hide':function(){
var _0xaf4200=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0xaf4200&&ig['domHandler']['hide'](_0xaf4200);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-shield')['requires']('impact.entity')['defines'](function(){
EntityOpeningShield=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x8f1fe3,_0x6e6bb5,_0xd76a45){
this['parent'](_0x8f1fe3,_0x6e6bb5,_0xd76a45);

},'ready':function(){
if(!ig['wm']){
if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x406204){
console['log'](_0x406204);

}
}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

}
},'update':function(){
this['parent'](),this['updateOriginalShieldOpening']();

},'draw':function(){
this['parent'](),ig['global']['wm']||(this['nextLevelTimer']&&0x0>this['nextLevelTimer']['delta']()&&(ig['system']['context']['globalAlpha']=-this['nextLevelTimer']['delta']()),this['drawOriginalShieldOpening']());

},'updateOriginalShieldOpening':function(){
this['initTimer']&&0x0<this['initTimer']['delta']()&&(this['initTimer']=null,this['sheildTimer']=new ig['Timer'](0.05)),this['sheildTimer']&&0x0<this['sheildTimer']['delta']()&&(0x3>this['shieldAnim']?(this['shieldAnim']++,this['sheildTimer']['reset']()):(this['sheildTimer']=null,this['moveTimer']=new ig['Timer'](0.001),this['mIconTimer']=new ig['Timer'](0.05),this['titleTimer']=new ig['Timer'](0.15))),this['moveTimer']&&0x0<this['moveTimer']['delta']()&&(this['move']+=0.3,this['moveTimer']['reset']()),this['mIconTimer']&&0x0<this['mIconTimer']['delta']()&&(0xc>this['mIconAnim']?(this['mIconAnim']++,this['moveTimer']['reset']()):this['mIconTimer']=null),this['titleTimer']&&0x0<this['titleTimer']['delta']()&&(0xb>this['titleAnim']?(this['titleAnim']++,this['titleTimer']['reset']()):(this['titleTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x1))),this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

},'drawOriginalShieldOpening':function(){
if(this['moveTimer']){
var _0x48f86e=ig['system']['context'];
_0x48f86e['save']();
var _0x258df8=ig['system']['width']/0x2,_0x215a76=ig['system']['height']/0x2;
_0x48f86e['translate'](_0x258df8,_0x215a76),_0x48f86e['rotate'](this['move']*Math['PI']/0xb4),_0x48f86e['beginPath'](),_0x48f86e['moveTo'](0x0,0x0);
for(var _0x2b6076=0x0,_0x76352f=0x1;
0x30>=_0x76352f;
_0x76352f+=0x1)_0x48f86e['lineTo'](0x0+0x320*Math['cos'](0x2*_0x76352f*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x76352f*Math['PI']/0x30)),_0x2b6076++,0x2==_0x2b6076&&(_0x2b6076=0x0,_0x48f86e['lineTo'](0x0,0x0));
_0x48f86e['translate'](-_0x258df8,-_0x215a76),_0x258df8=_0x48f86e['createRadialGradient'](_0x258df8,_0x215a76,0x64,_0x258df8,_0x215a76,0xfa),_0x258df8['addColorStop'](0x0,'rgba(255,255,255,0.1)'),_0x258df8['addColorStop'](0x1,'rgba(0,0,0,0)'),_0x48f86e['fillStyle']=_0x258df8,_0x48f86e['fill'](),_0x48f86e['restore']();

}this['shieldImage']['drawTile'](ig['system']['width']/0x2-0x5b,0x0-(0x300-ig['system']['height'])/0x2,this['shieldAnim'],0xb6,0x300),this['moveTimer']&&(this['mIconImage']['drawTile'](ig['system']['width']/0x2-0x60,ig['system']['height']/0x2-0x46,this['mIconAnim'],0xa6,0xa0),this['titleImage']['drawTile'](ig['system']['width']/0x2-0xcc,ig['system']['height']/0x2+0x64,this['titleAnim'],0x199,0x4c)),ig['system']['context']['globalAlpha']=0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-kitty')['requires']('impact.entity')['defines'](function(){
EntityOpeningKitty=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x2741f1,_0x2a3668,_0x342c32){
this['parent'](_0x2741f1,_0x2a3668,_0x342c32);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent'](),this['updateKittyOpening'](),this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5c2d4c){

}
},'draw':function(){
this['parent'](),ig['global']['wm']||(this['nextLevelTimer']&&0x0>this['nextLevelTimer']['delta']()&&(ig['system']['context']['globalAlpha']=-this['nextLevelTimer']['delta']()),this['drawKittyOpening']());

},'updateKittyOpening':function(){
if(!ig['wm']){
if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
if(this['initTimer']&&0x0<this['initTimer']['delta']()){
this['initTimer']=null;
try{
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);

}catch(_0x2cdd08){
console['log'](_0x2cdd08);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2))),this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

}
},'drawKittyOpening':function(){
var _0x2ecdcb=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x2ecdcb['addColorStop'](0x0,'#ffed94'),_0x2ecdcb['addColorStop'](0x1,'#ffcd85'),ig['system']['context']['fillStyle']=_0x2ecdcb,ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25)),ig['system']['context']['globalAlpha']=0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.effect-sand')['requires']('impact.entity')['defines'](function(){
EntityEffectSand=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/dusttrail.png',0xd0,0x118),'shadow':new ig['Image']('media/graphics/games/shadow.png'),'type':ig['Entity']['TYPE']['NONE'],'size':{
'x':0xd0,'y':0x118
},'movementSpeed':0x1,'centeredScale':!0x0,'scale':{
'x':0x1,'y':0x1
},'manager':null,'init':function(_0xb0029b,_0x3a713e,_0x5f6b0b){
this['parent'](_0xb0029b,_0x3a713e,_0x5f6b0b),this['setAnchoredPosition'](_0xb0029b-this['size']['x']/0x2,_0x3a713e-this['size']['y']/0x2,'center-middle'),this['currentAnim']=this['idle']=new ig['Animation'](this['animSheet'],0.05,[0x0,0x1,0x2,0x3]);

},'update':function(){
this['parent'](),ig['game']['gamecon']['isGameOver']&&(this['currentAnim']['stop']=!0x0),this['pos']['x']=ig['game']['player']['pos']['x']-0x41,this['pos']['y']=ig['game']['player']['pos']['y']+0x14,this['currentAnim']['angle']=ig['game']['player']['currentAnim']['angle'];

},'hide':function(){
this['tween']({
'scale':{
'x':0.01,'y':0.1
}
},0.1,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](this),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'show':function(){
this['tween']({
'scale':{
'x':0x1,'y':0x1
}
},0.1,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](this),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'showAnimated':function(){
this['tween']({
'scale':{
'x':1.5,'y':1.5
}
},0.2,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](this),'onComplete':function(){
this['tween']({
'scale':{
'x':0x1,'y':0x1
}
},0.2,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](this),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

}['bind'](this),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'draw':function(){
this['parent']();
var _0x31799d=ig['system']['context'];
_0x31799d['save'](),_0x31799d['translate'](this['pos']['x']+this['currentAnim']['pivot']['x']+0x32,this['pos']['y']+this['currentAnim']['pivot']['y']+-0x8),_0x31799d['rotate'](this['currentAnim']['angle']),this['shadow']['draw'](-this['currentAnim']['pivot']['x'],-this['currentAnim']['pivot']['y']),_0x31799d['restore']();

},'pause':function(){
this['pauseTweens'](),this['currentAnim']['stop']=!0x0;

},'resume':function(){
this['resumeTweens'](),this['currentAnim']['stop']=!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game-screenshake')['requires']('impact.entity')['defines'](function(){
EntityGameScreenshake=ig['Entity']['extend']({
'duration':0.5,'strength':0x3,'init':function(_0x1f7dcd,_0x574b25,_0x25fcd7){
this['parent'](_0x1f7dcd,_0x574b25,_0x25fcd7),this['initShock'](),0x1<ig['game']['getEntitiesByType'](EntityGameScreenshake)['length']&&this['kill']();

},'initShock':function(){
this['shockTimer']=new ig['Timer'](),this['shockTimer']['set'](this['duration']);

},'resetShock':function(){
this['shockTimer']=null,ig['game']['screen']['x']=0x0,ig['game']['screen']['y']=0x0,this['kill']();

},'shock':function(){
var _0x31386a=this['shockTimer']['delta']();
if(-0.2>_0x31386a){
var _0x4d3ea1=this['strength']*Math['pow'](-_0x31386a/this['duration'],0x2);
0.5<_0x4d3ea1&&(ig['game']['screen']['x']+=Math['random']()['map'](0x0,0x1,-_0x4d3ea1,_0x4d3ea1),ig['game']['screen']['y']+=Math['random']()['map'](0x0,0x1,-_0x4d3ea1,_0x4d3ea1));

}0x0<_0x31386a&&this['resetShock']();

},'update':function(){
this['parent'](),this['shock']();

},'draw':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.explosion')['requires']('impact.entity')['defines'](function(){
EntityExplosion=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/explosion.png',0x1de,0x17e),'type':ig['Entity']['TYPE']['NONE'],'size':{
'x':0x1de,'y':0x17e
},'movementSpeed':0x1,'centeredScale':!0x0,'scale':{
'x':0x1,'y':0x1
},'manager':null,'init':function(_0x1a9a4b,_0x4f4257,_0x2a3ab6){
this['parent'](_0x1a9a4b,_0x4f4257,_0x2a3ab6),this['setAnchoredPosition'](_0x1a9a4b-this['size']['x']/0x2,_0x4f4257-this['size']['y']/0x2,'center-middle'),this['currentAnim']=this['idle']=new ig['Animation'](this['animSheet'],0.08,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8]);

},'update':function(){
this['parent'](),ig['game']['gamecon']['isGameOver']&&(this['currentAnim']['stop']=!0x0),this['pos']['x']=ig['game']['player']['pos']['x']-0xc8,this['pos']['y']=ig['game']['player']['pos']['y']-0x32,this['currentAnim']['angle']=ig['game']['player']['currentAnim']['angle'];

},'hide':function(){
this['tween']({
'scale':{
'x':0.01,'y':0.1
}
},0.1,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](this),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'show':function(){
this['tween']({
'scale':{
'x':0x1,'y':0x1
}
},0.1,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](this),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'showAnimated':function(){
this['tween']({
'scale':{
'x':1.5,'y':1.5
}
},0.2,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](this),'onComplete':function(){
this['tween']({
'scale':{
'x':0x1,'y':0x1
}
},0.2,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](this),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

}['bind'](this),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'draw':function(){
this['parent']();

},'pause':function(){
this['pauseTweens'](),this['currentAnim']['stop']=!0x0;

},'resume':function(){
this['resumeTweens'](),this['currentAnim']['stop']=!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.player')['requires']('impact.entity','game.entities.games.effect-sand','game.entities.game-screenshake','game.entities.games.explosion')['defines'](function(){
EntityPlayer=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'carImage':[new ig['AnimationSheet']('media/graphics/games/car/player.png',0x82,0xdc)],'currentActiveCar':0x0,'angleTween':0.2,'moveState':'idle','prevState':null,'player':null,'ctx':null,'trackId':0x0,'oldTrackId':0x0,'reached':!0x0,'manager':null,'sandEffect':null,'anchor':'bottom','initY':0x0,'initYPortrait':-0x12c,'initYLandscape':-0x113,'playerEntered':!0x1,'offset':{
'x':0x19,'y':0x0
},'imageOffset':{
'x':0x0,'y':0x0
},'size':{
'x':0x50,'y':0xc8
},'switching':!0x1,'moveTween':null,'isShake':!0x1,'gameOverOffset':0x0,'init':function(_0x428ce0,_0x18a1e6,_0x37a8b6){
ig['game']['player']=this,this['parent'](_0x428ce0,_0x18a1e6,_0x37a8b6),this['ctx']=ig['system']['context'],this['currentAnim']=this['idle']=new ig['Animation'](this['carImage'][this['currentActiveCar']],0.03,[0x0,0x1,0x2,0x3]),this['sandEffect']=ig['game']['spawnEntity'](EntityEffectSand,this['anchoredPositionX']-this['size']['x']/0x2,this['anchoredPositionY']+this['size']['y']/0x2,{
'zIndex':this['zIndex']-0x5,'manager':this
}),this['sandEffect']['showAnimated'](),this['oldTrackId']=this['trackId']=Math['floor'](0x4*Math['random']()),this['entrance'](),this['isShake']=!0x1,this['playerEntered']=ig['game']['playerEntered'];

},'updatePosition':function(){
if(this['prevState']!=this['moveState']){
switch(this['moveState']){
case'idle':this['tween']({
'currentAnim':{
'angle':0x0
}
},0.05)['start']();
break;
case'left':this['tween']({
'currentAnim':{
'angle':-this['angleTween']
}
},0.05)['start']();
break;
case'right':this['tween']({
'currentAnim':{
'angle':this['angleTween']
}
},0.05)['start']();

}this['prevState']=this['moveState'];

}'left'==this['moveState']&&this['anchoredPositionX']>-this['movementLimit']&&(this['anchoredPositionX']-=this['xMovement']),'right'==this['moveState']&&this['anchoredPositionX']+this['size']['x']<this['movementLimit']&&(this['anchoredPositionX']+=this['xMovement']);

},'moveToTrack':function(_0x3bc9c5){
if(this['trackId']!=_0x3bc9c5){
this['reached']=!0x1,this['manager']['gameStarted']||(this['manager']['gameStarted']=!0x0,this['manager']['scoreHolder']['show']()),this['moveState']=_0x3bc9c5<this['trackId']?'left':'right',ig['game']['playSfx']('skid'),this['oldTrackId']=this['trackId'],this['trackId']=_0x3bc9c5,this['switching']=!0x0,this['manager']['road']['highLightOnTrack'](_0x3bc9c5);
var _0x1b1845=this['manager']['road']['size']['x']/0x4;
_0x3bc9c5=this['manager']['road']['pos']['x']+_0x1b1845*this['trackId']+(_0x1b1845-this['size']['x'])/0x2,_0x1b1845=0.2*(this['manager']['initSpeed']/this['manager']['speed'])*(Math['abs'](_0x3bc9c5-this['pos']['x'])/_0x1b1845),null!=this['moveTween']&&(this['moveTween']['stop'](),this['moveTween']=null),this['moveTween']=this['tween']({
'pos':{
'x':_0x3bc9c5
}
},_0x1b1845,{
'onComplete':function(){
this['switching']=!0x1,this['moveState']='idle',this['reached']=!0x0;

}['bind'](this)
}),this['moveTween']['start']();

}
},'draw':function(){
this['parent']();

},'update':function(){
if(!this['manager']['isGamePaused']){
this['parent'](),this['playerEntered']=ig['game']['playerEntered'];
if(!this['manager']['isGameOver']&&(!this['playerEntered']||!this['switching'])){
var _0x2166d5=this['manager']['road']['size']['x']/0x4;
this['pos']['x']=this['manager']['road']['pos']['x']+_0x2166d5*this['trackId']+(_0x2166d5-this['size']['x'])/0x2;

}else this['manager']['isGameOver']&&(this['pos']['x']=this['manager']['road']['pos']['x']-this['gameOverOffset']);
this['playerEntered']&&!this['manager']['isGameOver']&&(ig['input']['pressed']('moveleft')?0x1==this['trackId']?this['moveToTrack'](0x0):0x2==this['trackId']?this['moveToTrack'](0x1):0x3==this['trackId']&&this['moveToTrack'](0x2):ig['input']['pressed']('moveright')&&(0x0==this['trackId']?this['moveToTrack'](0x1):0x1==this['trackId']?this['moveToTrack'](0x2):0x2==this['trackId']&&this['moveToTrack'](0x3))),_0x2166d5=ig['responsive']['toAnchor'](0x0,this['initY'],this['anchor']),this['pos']['y']=_0x2166d5['y'],this['sandEffect']['pos']['x']=this['pos']['x']-0x41,this['sandEffect']['pos']['y']=this['pos']['y']+0x14,this['sandEffect']['currentAnim']['angle']=this['currentAnim']['angle'],this['updatePosition'](),this['playerEntered']&&(ig['system']['height']>ig['system']['width']&&this['initY']>this['initYPortrait']?(this['initY']+=ig['system']['tick']*this['manager']['speed'],this['initY']<this['initYPortrait']&&(this['initY']=this['initYPortrait'])):ig['system']['height']<=ig['system']['width']&&this['initY']<this['initYLandscape']&&(this['initY']-=ig['system']['tick']*this['manager']['speed'],this['initY']>this['initYLandscape']&&(this['initY']=this['initYLandscape'])));

}
},'entrance':function(){
this['manager']['changeSpeed'](0x2*this['manager']['initSpeed'],0x2*this['manager']['initSpeed'],2.5),this['initY']=ig['system']['height']-0x64;
var _0x3442be=this['initYLandscape'];
ig['system']['height']>ig['system']['width']&&(_0x3442be=this['initYPortrait']),this['tween']({
'initY':_0x3442be
},0x2,{
'delay':0.5,'onComplete':function(){
this['playerReady']();

}['bind'](this)
})['start']();

},'playerReady':function(){
this['playerEntered']=!0x0,ig['game']['playerEntered']=this['playerEntered'],this['manager']['changeSpeed'](this['manager']['speed'],this['manager']['initSpeed'],0.3);

},'gameOver':function(){
this['stopTweens'](),this['gameOverOffset']=this['manager']['road']['pos']['x']-this['pos']['x'],this['sandEffect']['currentAnim']['stop']=!0x0,this['currentAnim']['stop']=!0x0;

},'check':function(_0x314e40){
!this['invincible']&&!this['manager']['isGameOver']&&_0x314e40 instanceof EntityObstacle?(_0x314e40['type']=ig['Entity']['TYPE']['NONE'],ig['game']['playSfx']('explose'),this['receiveDamage'](),this['manager']['gameOver'](),this['gameOver'](_0x314e40)):!this['invincible']&&!this['manager']['isGameOver']&&_0x314e40 instanceof EntityEnemy&&(_0x314e40['type']=ig['Entity']['TYPE']['NONE'],ig['game']['playSfx']('explose'),delete this['manager']['enemies'][_0x314e40['obsId']],_0x314e40['deathHitPlayer'](),this['receiveDamage'](),this['manager']['gameOver'](),this['gameOver'](_0x314e40));

},'rightPos':function(){
return this['pos']['x']+this['size']['x']+this['offset']['x']-this['imageOffset']['x'];

},'leftPos':function(){
return this['pos']['x']-this['offset']['x']-this['imageOffset']['x'];

},'topPos':function(){
return this['pos']['y']-this['offset']['y'];

},'bottomPos':function(){
return this['pos']['y']+this['size']['y']+this['offset']['y'];

},'pause':function(){
this['pauseTweens'](),this['sandEffect']['pause'](),this['currentAnim']['stop']=!0x0;

},'resume':function(){
this['resumeTweens'](),this['sandEffect']['resume'](),this['currentAnim']['stop']=!0x1;

},'receiveDamage':function(){
this['isShake']||(ig['globalSpeedMultiplier']=0x1,ig['game']['spawnEntity'](EntityGameScreenshake,0x64,0x64,{
'duration':1.5,'controller':this['controller']
}),this['ex']=ig['game']['spawnEntity'](EntityExplosion,this['anchoredPositionX']-this['size']['x']/0x2,this['anchoredPositionY']+this['size']['y']/0x2,{
'zIndex':this['zIndex']-0x1,'manager':this
}),this['ex']['showAnimated'](),this['isShake']=!0x0);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.obstacle')['requires']('impact.entity')['defines'](function(){
EntityObstacle=ig['Entity']['extend']({
'obsId':'','collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'manager':null,'image':null,'offset':{
'x':0x0,'y':0x0
},'trackId':0x0,'speed':0x0,'obsInThisWave':[],'initX':0x0,'initY':0x0,'isObstacle':!0x1,'movedAway':!0x1,'movingOffset':0x0,'movingAwayTween':null,'init':function(_0x2fb83c,_0x132801,_0x289985){
this['parent'](_0x2fb83c,_0x132801,_0x289985),this['size']['x']=this['image']['width']-0x2*this['offset']['x'],this['size']['y']=this['image']['height']-0x2*this['offset']['y'],this['initX']=this['pos']['x'],this['initY']=this['pos']['y'];

},'draw':function(){
this['parent'](),this['image']['draw'](this['pos']['x']-this['offset']['x'],this['pos']['y']-this['offset']['y']);

},'update':function(){
this['parent'](),this['initY']-=1.5*ig['system']['tick']*this['speed'];
var _0x1002e1=this['manager']['road']['size']['x']/0x4;
this['initX']=this['manager']['road']['pos']['x']+_0x1002e1*this['trackId']+(_0x1002e1-this['size']['x'])/0x2+this['movingOffset'],this['pos']['x']=this['initX'],this['pos']['y']=this['initY'];
if(this['isObstacle']&&!this['movedAway']&&(this['trackId']==this['manager']['player']['trackId']-0x1||this['trackId']==this['manager']['player']['trackId']+0x1)&&this['leftPos']()-0x64<this['manager']['player']['rightPos']())this['movedAway']=!0x0,this['movingAway']();
0x0>this['rightPos']()&&(delete this['manager']['obstacles'][this['obsId']],this['kill']());

},'rightPos':function(){
return this['pos']['x']+this['size']['x']+this['offset']['x'];

},'leftPos':function(){
return this['pos']['x']-this['offset']['x'];

},'topPos':function(){
return this['pos']['y']-this['offset']['y'];

},'bottomPos':function(){
return this['pos']['y']+this['size']['y']+this['offset']['y'];

},'movingAway':function(){
var _0x163932;
_0x163932=this['manager']['road']['size']['x']/0x4,this['trackId']==this['manager']['player']['trackId']-0x1?targetX=this['manager']['road']['pos']['x']+_0x163932*this['trackId']:this['trackId']==this['manager']['player']['trackId']+0x1&&(targetX=this['manager']['road']['pos']['x']+_0x163932*this['trackId']+(_0x163932-this['image']['width']+this['offset']['x'])),_0x163932=0x0-this['initY'],this['movingOffset']=0x0,this['movingAwayTween']=this['tween']({
'movingOffset':_0x163932
},0x1,{
'onComplete':function(){
this['movingAwayTween']=null;

}['bind'](this)
}),this['movingAwayTween']['start']();

},'pause':function(){
null!=this['movingAwayTween']&&this['movingAwayTween']['pause']();

},'resume':function(){
null!=this['movingAwayTween']&&this['movingAwayTween']['resume']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity','game.entities.games.player','game.entities.games.obstacle')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x18c762){
_0x18c762 instanceof EntityPlayer||_0x18c762 instanceof EntityObstacle||this['objectArray']['push'](_0x18c762);

},'clickObject':function(_0x368964){
this['isFirstPressed']&&'function'==typeof _0x368964['clicked']&&(_0x368964['clicked'](),this['addToClickedObjectList'](_0x368964)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x368964['clicking']&&_0x368964['clicking'](),this['isReleased']&&'function'==typeof _0x368964['released']&&(_0x368964['released'](),this['removeFromClickedObjectList'](_0x368964));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x400e62=null,_0x4c1a51=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x4c1a51&&(_0x4c1a51=this['objectArray'][a]['zIndex'],_0x400e62=this['objectArray'][a]);
if(null!=_0x400e62)null!=this['hoveringItem']?this['hoveringItem']!=_0x400e62&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x400e62['over']&&_0x400e62['over']()):'function'==typeof _0x400e62['over']&&_0x400e62['over'](),this['hoveringItem']=_0x400e62,this['clickObject'](_0x400e62),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x400e62=0x0;
_0x400e62<this['clickedObjectList']['length'];
_0x400e62++)_0x4c1a51=this['clickedObjectList'][_0x400e62],'function'==typeof _0x4c1a51['releasedOutside']&&_0x4c1a51['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x57bbe8){
this['clickedObjectList']['push'](_0x57bbe8);

},'removeFromClickedObjectList':function(_0x5c3404){
for(var _0x2a120c=[],_0x4e653d=0x0;
_0x4e653d<this['clickedObjectList']['length'];
_0x4e653d++){
var _0x390c52=this['clickedObjectList'][_0x4e653d];
_0x390c52!=_0x5c3404&&_0x2a120c['push'](_0x390c52);

}this['clickedObjectList']=_0x2a120c;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x346bb9,_0x144951,_0x59212b){
this['parent'](_0x346bb9,_0x144951,_0x59212b);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x2984ba,_0x20634f,_0x33c06a){
this['parent'](_0x2984ba,_0x20634f,_0x33c06a),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x216bce){
for(k in dynamicClickableEntityDivs)if(k==_0x216bce)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0xd037d2,_0x381680,_0x5b159b){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0xd037d2)?(ig['game']['showOverlay']([_0xd037d2]),$('#'+_0xd037d2)['find']('[href]')['attr']('href',_0x381680)):this['createClickableOutboundLayer'](_0xd037d2,_0x381680,'media/graphics/misc/invisible.png',_0x5b159b));

},'createClickableOutboundLayer':function(_0x500095,_0x19c6c4,_0xd4b407,_0x117c48){
var _0xa63b6e=ig['$new']('div');
_0xa63b6e['id']=_0x500095,document['body']['appendChild'](_0xa63b6e),$('#'+_0xa63b6e['id'])['css']('float','left'),$('#'+_0xa63b6e['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0xa63b6e['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0xa63b6e['id'])['css']('position','absolute');
var _0x3ff616=w/0x2-destW/0x2,_0x2d70ba=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0xa63b6e['id'])['css']('left',this['pos']['x']),$('#'+_0xa63b6e['id'])['css']('top',this['pos']['y'])):($('#'+_0xa63b6e['id'])['css']('left',_0x3ff616+this['pos']['x']*multiplier),$('#'+_0xa63b6e['id'])['css']('top',_0x2d70ba+this['pos']['y']*multiplier)),_0x117c48?$('#'+_0xa63b6e['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x19c6c4+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xd4b407+'\x27></a>'):$('#'+_0xa63b6e['id'])['html']('<a\x20href=\x27'+_0x19c6c4+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xd4b407+'\x27></a>'),dynamicClickableEntityDivs[_0x500095]={

},dynamicClickableEntityDivs[_0x500095]['width']=$('#'+_0xa63b6e['id'])['width'](),dynamicClickableEntityDivs[_0x500095]['height']=$('#'+_0xa63b6e['id'])['height'](),dynamicClickableEntityDivs[_0x500095]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x500095]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x2a1e80=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x2a1e80['length'];
i++)_0x2a1e80[i]!=this&&(_0x2a1e80[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0xe3a21=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0xe3a21['length'];
i++)_0xe3a21[i]!=this&&(_0xe3a21[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.opening')['requires']('impact.image','game.entities.opening-kitty')['defines'](function(){
LevelOpening={
'entities':[{
'type':'EntityOpeningKitty','x':0x208,'y':0xd4
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-hover-clicked')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityButtonHoverClicked=EntityButton['extend']({
'btnId':'','manager':null,'image':null,'disabledImage':null,'context':null,'align':'CENTER','visible':!0x1,'scale':0x0,'autoShow':!0x0,'autoShowCountDown':0x0,'autoShowDoCount':!0x1,'centerDst':{
'x':0x0,'y':0x0
},'isPopUp':!0x1,'oldZIndex':-0x1,'pressed':!0x1,'disabled':!0x1,'forceDisabled':!0x1,'parentOffset':{
'x':0x0,'y':0x0
},'targetScale':0x1,'tweening':!0x1,'anchor':'top-left','initSize':{

},'initPos':{

},'setAnchor':!0x0,'clickable':!0x0,'isClicking':!0x1,'tweenIn':null,'alpha':0x1,'init':function(_0x545d9c,_0xadd935,_0xab5722){
this['parent'](_0x545d9c,_0xadd935,_0xab5722),this['btnId']=_0xab5722['btnId'],this['manager']=_0xab5722['manager'],this['size']['x']=this['image']['width'],this['size']['y']=this['image']['height'],this['initSize']['x']=this['size']['x'],this['initSize']['y']=this['size']['y'],this['initPos']['x']=this['pos']['x'],this['initPos']['y']=this['pos']['y'],this['setAlign'](),this['parentOffset']['x']=this['manager']['pos']['x']-this['pos']['x'],this['parentOffset']['y']=this['manager']['pos']['y']-this['pos']['y'],this['context']=ig['system']['context'],this['oldZIndex']=this['zIndex']=this['manager']['zIndex']+0x1,this['autoShow']?this['autoShowDoCount']=!0x0:this['zIndex']=-0x1,ig['game']['sortEntitiesDeferred'](),this['targetScale']=ig['game']['tmpScale'];

},'setAlign':function(){
switch(this['align']){
case'CENTER':this['pos']['x']-=this['getWidth']()/0x2,this['pos']['y']-=this['getHeight']()/0x2;
break;
case'TOP_RIGHT':this['pos']['x']-=this['getWidth']();
break;
case'TOP_MIDDLE':this['pos']['x']-=this['getWidth']()/0x2;
break;
case'CENTER_RIGHT':this['pos']['x']-=this['getWidth'](),this['pos']['y']-=this['getHeight']()/0x2;
break;
case'CENTER_LEFT':this['pos']['y']-=this['getHeight']()/0x2;

}'function'==typeof this['manager']['getCenter']&&(this['centerDst']['x']=this['pos']['x']+this['size']['x']/0x2-this['manager']['getCenter']()['x'],this['centerDst']['y']=this['pos']['y']+this['size']['y']/0x2-this['manager']['getCenter']()['y'],this['isPopUp']=!0x0);

},'checkRelease':function(){
ig['input']['released']('click')&&(this['targetScale']=ig['game']['tmpScale']);

},'clicked':function(){
this['clickable']&&!this['disabled']&&(this['targetScale']=0.85*ig['game']['tmpScale'],!this['pressed']&&this['visible']&&(this['pressed']=!0x0));

},'clicking':function(){
this['isClicking']=!0x0;

},'released':function(){
if(this['pressed']&&(this['pressed']=this['isClicking']=!0x1,this['targetScale']=ig['game']['tmpScale'],this['visible']&&'function'===typeof this['manager']['onButtonReleased']))this['manager']['onButtonReleased'](this['btnId']);

},'over':function(){

},'leave':function(){

},'draw':function(){
this['visible']||(this['autoShowDoCount']&&this['autoShowCountDown']++,this['autoShow']&&0x5<this['autoShowCountDown']&&(this['show'](),this['autoShowCountDown']=0x0,this['autoShowDoCount']=!0x1),this['doShow']&&(this['doShow']=!0x1,this['showing']()));
if(this['visible']){
this['parent'](),this['size']['x']=this['initSize']['x']*ig['game']['tmpScale'],this['size']['y']=this['initSize']['y']*ig['game']['tmpScale'];
if(this['setAnchor']){
var _0x3e3aff=ig['responsive']['toAnchor'](this['initPos']['x']*ig['game']['tmpScale'],this['initPos']['y']*ig['game']['tmpScale'],this['anchor']);
this['pos']['x']=_0x3e3aff['x'],this['pos']['y']=_0x3e3aff['y'];

}else this['pos']['x']=this['initPos']['x'],this['pos']['y']=this['initPos']['y'];
this['setAlign'](),this['context']['save'](),this['context']['globalAlpha']=this['alpha'],this['context']['scale'](this['scale'],this['scale']),_0x3e3aff=this['image'],this['disabled']&&null!=this['disabledImage']&&(_0x3e3aff=this['disabledImage']);
if(this['isPopUp']){
var _0x2f55ca=(this['pos']['x']+0.5*_0x3e3aff['width']*(ig['game']['tmpScale']-this['scale']))/this['scale'],_0x348119=(this['pos']['y']+0.5*_0x3e3aff['height']*(ig['game']['tmpScale']-this['scale']))/this['scale'],_0x2f55ca=_0x2f55ca-this['centerDst']['x']*(ig['game']['tmpScale']-this['manager']['scale'])/this['scale'],_0x348119=_0x348119-this['centerDst']['y']*(ig['game']['tmpScale']-this['manager']['scale'])/this['scale'];
this['context']['drawImage'](_0x3e3aff['data'],0x0,0x0,_0x3e3aff['width'],_0x3e3aff['height'],_0x2f55ca,_0x348119,_0x3e3aff['width'],_0x3e3aff['height']);

}else this['context']['drawImage'](_0x3e3aff['data'],0x0,0x0,_0x3e3aff['width'],_0x3e3aff['height'],(this['pos']['x']+0.5*_0x3e3aff['width']*(ig['game']['tmpScale']-this['scale']))/this['scale'],(this['pos']['y']+0.5*_0x3e3aff['height']*(ig['game']['tmpScale']-this['scale']))/this['scale'],_0x3e3aff['width'],_0x3e3aff['height']);
this['context']['restore'](),this['checkRelease'](),this['tweening']||(this['scale']+=(this['targetScale']-this['scale'])/0x5),this['isClicking']||(this['targetScale']=ig['game']['tmpScale']);

}
},'setImage':function(_0x30d026){
this['image']=_0x30d026;

},'hide':function(_0x403bab){
this['visible']&&(this['disabled']=this['tweening']=!0x0,this['tween']({
'scale':0x0
},0.5,{
'easing':ig['Tween']['Easing']['Exponential']['EaseIn'],'onComplete':function(){
this['tweening']=this['visible']=!0x1,this['zIndex']=-0x1,_0x403bab&&_0x403bab(),ig['game']['sortEntitiesDeferred']();

}['bind'](this)
})['start']());

},'show':function(_0x370f20){
this['visible']||(this['doShow']=!0x0,this['showCallback']=_0x370f20);

},'showing':function(){
this['scale']=0.01,this['targetScale']=ig['game']['tmpScale'],this['zIndex']=this['oldZIndex'],this['tweening']=this['visible']=!0x0;
var _0x47e021=this['showCallback'];
ig['game']['sortEntitiesDeferred'](),this['tweenIn']=this['tween']({
'scale':ig['game']['tmpScale']
},0.5,{
'easing':ig['Tween']['Easing']['Exponential']['EaseOut'],'onComplete':function(){
this['tweening']=!0x1,_0x47e021&&_0x47e021();

}['bind'](this)
}),this['tweenIn']['start']();

},'updatePosition':function(){
this['initPos']['x']=this['manager']['pos']['x']-this['parentOffset']['x'],this['initPos']['y']=this['manager']['pos']['y']-this['parentOffset']['y'];

},'getWidth':function(){
return this['image']['width']*ig['game']['tmpScale'];

},'getHeight':function(){
return this['image']['height']*ig['game']['tmpScale'];

},'fastShow':function(){
this['zIndex']=this['oldZIndex'],ig['game']['sortEntitiesDeferred'](),this['visible']=!0x0;

},'fastHide':function(){
this['zIndex']=-0x1,ig['game']['sortEntitiesDeferred'](),this['visible']=!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-hover-clicked-text')['requires']('game.entities.buttons.button-hover-clicked')['defines'](function(){
EntityButtonHoverClickedText=EntityButtonHoverClicked['extend']({
'imageEnabled':null,'imageDisabled':null,'text':'','font':0x25,'alternativeFontSize':[],'textColor':'#fff7be','textColorEnabled':'#fff7be','textColorDisabled':'#fff7be','padding':0x0,'init':function(_0x13bf1c,_0x47f03e,_0x52e2d3){
null==_0x52e2d3['image']&&(_0x52e2d3['image']=_0x52e2d3['imageEnabled']),this['parent'](_0x13bf1c,_0x47f03e,_0x52e2d3),null==this['imageEnabled']&&(this['imageEnabled']=this['image']),null==this['imageDisabled']&&(this['imageDisabled']=this['image']),this['textColor']=this['textColorEnabled'],this['setText'](this['text']);

},'draw':function(){
this['disabled']?(null!=this['imageDisabled']&&(this['image']=this['imageDisabled']),this['textColor']=this['textColorDisabled']):(this['image']=this['imageEnabled'],this['textColor']=this['textColorEnabled']),this['parent'](),this['ctx']['save'](),this['ctx']['globalAlpha']=this['alpha'],this['ctx']['scale'](this['scale'],this['scale']),this['ctx']['font']=this['font']+'px\x20arco',this['ctx']['fillStyle']=this['textColor'],this['ctx']['textAlign']='center',this['ctx']['textBaseline']='middle';
if(0x0<this['text']['indexOf']('\x0a')){
for(var _0x5135fe=this['text']['split']('\x0a'),_0xe17460=(this['size']['y']-_0x5135fe['length']*this['font'])/(_0x5135fe['length']+0x1),_0x236212=0x0;
_0x236212<_0x5135fe['length'];
_0x236212++)this['ctx']['fillText'](_0x5135fe[_0x236212],(this['pos']['x']+this['size']['x']/0x2)/this['scale'],(this['pos']['y']+(_0x236212*this['font']+_0xe17460*(_0x236212+0x1)+this['font']/0x2)+0x2)/this['scale']);

}else this['ctx']['fillText'](this['text'],(this['pos']['x']+this['size']['x']/0x2)/this['scale'],(this['pos']['y']+this['size']['y']/0x2+0x2)/this['scale']);
this['ctx']['restore']();

},'setText':function(_0xfd0bd2){
this['text']=_0xfd0bd2,_0xfd0bd2=[];
for(var _0xde29b5=0x0;
_0xde29b5<this['text']['length'];
_0xde29b5++)'\x20'==this['text'][_0xde29b5]&&_0xfd0bd2['push'](_0xde29b5);
this['ctx']=ig['system']['context'],_0xde29b5=this['size']['x'],0x0!=this['padding']&&(_0xde29b5-=0x2*this['padding']),this['ctx']['font']=this['font']+'px\x20arco';
var _0x235d54=ig['game']['measureText'](this['ctx'],this['text'],this['font']);
if(_0x235d54['x']>_0xde29b5){
for(0x0<_0xfd0bd2['length']&&(_0xfd0bd2=_0xfd0bd2[parseInt(_0xfd0bd2['length']/0x2)],this['text']=ig['game']['replaceStringAt'](this['text'],_0xfd0bd2,'\x0a'),_0x235d54=ig['game']['measureText'](this['ctx'],this['text'],this['font']));
_0x235d54['x']>_0xde29b5&&0x0<this['alternativeFontSize']['length'];
)this['font']=this['alternativeFontSize']['shift'](),this['ctx']['font']=this['font']+'px\x20arco',_0x235d54=ig['game']['measureText'](this['ctx'],this['text'],this['font']);

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.popup-paused-settings')['requires']('impact.entity','game.entities.buttons.button-hover-clicked-text')['defines'](function(){
EntityPopupPausedSettings=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'bgPopup':new ig['Image']('media/graphics/games/setting/bg-popup.png'),'imageBtnOn':new ig['Image']('media/graphics/games/setting/btn-on.png'),'imageBtnOff':new ig['Image']('media/graphics/games/setting/btn-off.png'),'imageButtonHome':new ig['Image']('media/graphics/games/setting/button-home.png'),'imageButtonPlay':new ig['Image']('media/graphics/games/setting/button-continue.png'),'imageButtonRestart':new ig['Image']('media/graphics/games/setting/button-restart.png'),'imagesfx':new ig['Image']('media/graphics/games/setting/icon-sfx.png'),'imagebgm':new ig['Image']('media/graphics/games/setting/icon-bgm.png'),'isClickBTN':!0x1,'ctx':null,'manager':null,'alpha':0x0,'visible':!0x1,'isSettings':!0x0,'offsetX':0x0,'init':function(_0x177cd3,_0x5a56b0,_0x4485e0){
this['parent'](_0x177cd3,_0x5a56b0,_0x4485e0),this['ctx']=ig['system']['context'],this['pos']['x']=0x0,this['pos']['y']=0x0,this['zIndex']=-0x1,ig['game']['sortEntitiesDeferred'](),_0x177cd3=this['imageBtnOff'],0x0!=ig['game']['sessionData']['music']&&(_0x177cd3=this['imageBtnOn']),_0x5a56b0=this['imageBtnOff'],0x0!=ig['game']['sessionData']['sound']&&(_0x5a56b0=this['imageBtnOn']),this['btnBGM']=ig['game']['spawnEntity'](EntityButtonHoverClickedText,0x0,0x0,{
'manager':this,'image':_0x177cd3,'btnId':'bgm','align':'TOP_LEFT','setAnchor':!0x1,'anchor':'center','font':0x1c,'textColorEnabled':'#fff7be','textColorDisabled':'#fff7be'
}),this['btnSFX']=ig['game']['spawnEntity'](EntityButtonHoverClickedText,0x0,0x0,{
'manager':this,'image':_0x5a56b0,'btnId':'sfx','align':'TOP_LEFT','setAnchor':!0x1,'anchor':'center','font':0x1c,'textColorEnabled':'#fff7be','textColorDisabled':'#fff7be'
}),this['btnHome']=ig['game']['spawnEntity'](EntityButtonHoverClicked,0x0,0x0,{
'manager':this,'image':this['imageButtonHome'],'btnId':'home','align':'TOP_LEFT','anchor':'center','setAnchor':!0x1
}),this['isSettings']||(this['btnPlay']=ig['game']['spawnEntity'](EntityButtonHoverClicked,0x0,0x0,{
'manager':this,'image':this['imageButtonPlay'],'btnId':'resume','align':'TOP_LEFT','anchor':'center','setAnchor':!0x1
}),this['btnRestart']=ig['game']['spawnEntity'](EntityButtonHoverClicked,0x0,0x0,{
'manager':this,'image':this['imageButtonRestart'],'btnId':'restart','align':'TOP_LEFT','anchor':'center','setAnchor':!0x1
})),this['btnBGM']['alpha']=this['alpha'],this['btnSFX']['alpha']=this['alpha'],this['btnHome']['alpha']=this['alpha'],this['isSettings']||(this['btnPlay']['alpha']=this['alpha'],this['btnRestart']['alpha']=this['alpha']);

},'draw':function(){
if(this['visible']){
this['parent'](),this['btnBGM']['alpha']=this['alpha'],this['btnSFX']['alpha']=this['alpha'],this['btnHome']['alpha']=this['alpha'],this['isSettings']||(this['btnPlay']['alpha']=this['alpha'],this['btnRestart']['alpha']=this['alpha']),this['ctx']['save'](),this['ctx']['globalAlpha']=this['alpha'],this['ctx']['fillStyle']='rgba(0,0,0,0.65)';
var _0x24642c=ig['responsive']['toAnchor'](-this['bgPopup']['width']/0x2,-this['bgPopup']['height']/0x2,'center');
this['bgPopup']['draw'](_0x24642c['x']-this['offsetX'],_0x24642c['y']);
var _0x2a3e14='',_0x2a3e14=this['isSettings']?'Settings':'Paused';
this['ctx']['font']='40px\x20arco',this['ctx']['fillStyle']=ig['game']['mainColor'],this['ctx']['textAlign']='center',this['ctx']['textBaseline']='top';
var _0x125be8=_0x24642c['x']+this['bgPopup']['width']/0x2,_0x3bf073=_0x24642c['y']+0x32;
this['ctx']['fillText'](_0x2a3e14,_0x125be8-this['offsetX'],_0x3bf073),this['ctx']['textAlign']='left',this['ctx']['font']='28px\x20arco',this['ctx']['fillStyle']=ig['game']['mainColor'],this['ctx']['textBaseline']='middle',_0x2a3e14=this['ctx']['measureText']('BGM')['width'],_0x125be8=_0x24642c['x']+this['bgPopup']['width']/0x2-(_0x2a3e14+0x1e+this['imageBtnOn']['width'])/0x2,_0x3bf073=_0x24642c['y']+0x96,this['imagebgm']['draw'](_0x125be8-0x32-this['offsetX'],_0x3bf073+(this['btnBGM']['size']['y']-this['imagebgm']['height'])/0x2),this['btnBGM']['initPos']['x']=_0x125be8+(_0x2a3e14+0x1e)-this['offsetX'],this['btnBGM']['initPos']['y']=_0x3bf073,_0x3bf073+=this['btnBGM']['size']['y']+0x14,this['imagesfx']['draw'](_0x125be8-0x32-this['offsetX'],_0x3bf073+(this['btnSFX']['size']['y']-this['imagesfx']['height'])/0x2),this['btnSFX']['initPos']['x']=_0x125be8+(_0x2a3e14+0x1e)-this['offsetX'],this['btnSFX']['initPos']['y']=_0x3bf073,this['isSettings']?(_0x125be8=_0x24642c['x']+(this['bgPopup']['width']/0x2-this['imageButtonHome']['width']/0x2),_0x3bf073=_0x24642c['y']+(this['bgPopup']['height']-0x23-this['imageButtonHome']['height']),this['btnHome']['initPos']['x']=_0x125be8-this['offsetX'],this['btnHome']['initPos']['y']=_0x3bf073):(_0x125be8=_0x24642c['x']+(this['bgPopup']['width']/0x2-this['imageButtonPlay']['width']/0x2-this['imageButtonHome']['width']-0x14),_0x3bf073=_0x24642c['y']+(this['bgPopup']['height']-0x23-this['imageButtonHome']['height']),this['btnHome']['initPos']['x']=_0x125be8-this['offsetX'],this['btnHome']['initPos']['y']=_0x3bf073,_0x125be8=_0x24642c['x']+(this['bgPopup']['width']/0x2-this['imageButtonPlay']['width']/0x2),this['btnPlay']['initPos']['x']=_0x125be8-this['offsetX'],this['btnPlay']['initPos']['y']=_0x3bf073,_0x125be8=_0x24642c['x']+(this['bgPopup']['width']/0x2+this['imageButtonPlay']['width']/0x2+0x14),this['btnRestart']['initPos']['x']=_0x125be8-this['offsetX'],this['btnRestart']['initPos']['y']=_0x3bf073),this['ctx']['restore']();

}
},'update':function(){
this['parent'](),this['size']['x']=ig['responsive']['width'],this['size']['y']=ig['responsive']['height'];

},'show':function(){
this['visible']=!0x0,this['zIndex']=ig['game']['zIndexes']['popup'],this['btnBGM']['zIndex']=this['zIndex']+0x1,this['btnBGM']['oldZIndex']=this['zIndex']+0x1,this['btnBGM']['fastShow'](),this['btnSFX']['zIndex']=this['zIndex']+0x1,this['btnSFX']['oldZIndex']=this['zIndex']+0x1,this['btnSFX']['fastShow'](),this['btnHome']['zIndex']=this['zIndex']+0x1,this['btnHome']['oldZIndex']=this['zIndex']+0x1,this['btnHome']['fastShow'](),this['isSettings']||(this['btnPlay']['zIndex']=this['zIndex']+0x1,this['btnPlay']['oldZIndex']=this['zIndex']+0x1,this['btnPlay']['fastShow'](),this['btnRestart']['zIndex']=this['zIndex']+0x1,this['btnRestart']['oldZIndex']=this['zIndex']+0x1,this['btnRestart']['fastShow']()),ig['game']['sortEntitiesDeferred'](),this['offsetX']=ig['system']['width']/0x2+this['bgPopup']['width']/0x2,this['isClickBTN']=!0x1,this['tween']({
'alpha':0x1,'offsetX':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Cubic']['EaseIn']
})['start']();

},'hide':function(_0x5b7931){
this['tween']({
'alpha':0x0,'offsetX':-ig['system']['width']/0x2-this['bgPopup']['width']/0x2
},0.3,{
'easing':ig['Tween']['Easing']['Cubic']['EaseIn'],'onComplete':function(){
this['zIndex']=-0x1,ig['game']['sortEntitiesDeferred'](),this['visible']=!0x1,this['btnBGM']['fastHide'](),this['btnSFX']['fastHide'](),this['btnHome']['fastHide'](),this['isSettings']||(this['btnPlay']['fastHide'](),this['btnRestart']['fastHide']()),_0x5b7931&&_0x5b7931();

}['bind'](this)
})['start']();

},'onButtonReleased':function(_0x11e895){
switch(_0x11e895){
case'home':this['isClickBTN']||(this['isSettings']?(this['hide'](),this['manager']['clickableLayer']&&this['manager']['clickableLayer']['show']()):this['hide'](function(){
ig['game']['director']['jumpTo'](LevelHome);

}['bind'](this)),ig['game']['playSfx']('click'),this['isClickBTN']=!0x0);
break;
case'resume':this['isClickBTN']||(this['hide'](),this['manager']['onButtonReleased'](_0x11e895),ig['game']['playSfx']('click'),this['isClickBTN']=!0x0);
break;
case'restart':this['isClickBTN']||(this['hide'](function(){
ig['game']['director']['reloadLevel']();

}['bind'](this)),ig['game']['playerEntered']=!0x1,ig['game']['playSfx']('click'),this['isClickBTN']=!0x0);
break;
case'bgm':0x0==ig['game']['sessionData']['music']?(ig['soundHandler']['bgmPlayer']['volume'](ig['game']['musicOn']),ig['game']['save']('music',ig['game']['musicOn'])):(ig['soundHandler']['bgmPlayer']['volume'](0x0),ig['game']['save']('music',0x0)),_0x11e895=this['imageBtnOff'],0x0!=ig['game']['sessionData']['music']&&(musicText='ON',_0x11e895=this['imageBtnOn']),this['btnBGM']['imageEnabled']=_0x11e895,ig['game']['playSfx']('click');
break;
case'sfx':0x0==ig['game']['sessionData']['sound']?(ig['game']['playSfx']('click'),ig['soundHandler']['sfxPlayer']['volume'](ig['game']['soundOn']),ig['game']['save']('sound',ig['game']['soundOn'])):(ig['soundHandler']['sfxPlayer']['volume'](0x0),ig['game']['save']('sound',0x0)),_0x11e895=this['imageBtnOff'],0x0!=ig['game']['sessionData']['sound']&&(_0x11e895=this['imageBtnOn']),this['btnSFX']['imageEnabled']=_0x11e895;

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.home-controller')['requires']('impact.entity','game.entities.buttons.button-hover-clicked-text','game.entities.games.popup-paused-settings','game.entities.games.obstacle')['defines'](function(){
EntityHomeController=ig['Entity']['extend']({
'bg':new ig['Image']('media/graphics/games/menu/bg-menu.png'),'title':new ig['Image']('media/graphics/games/menu/title.png'),'imgButtonPlay':new ig['Image']('media/graphics/games/menu/button-play.png'),'imgButtonSettings':new ig['Image']('media/graphics/games/menu/button-setting.png'),'imgButtonMoreGames':new ig['Image']('media/graphics/games/menu/button-moregames.png'),'imgFullScreenMax':new ig['Image']('media/graphics/games/menu/button-maximize.png'),'imgFullScreenMin':new ig['Image']('media/graphics/games/menu/button-minimize.png'),'init':function(_0x151e06,_0x1083cb,_0x4eeb0c){
this['parent'](_0x151e06,_0x1083cb,_0x4eeb0c),this['ctx']=ig['system']['context'],_0x151e06=this['imgFullScreenMax'],ig['Fullscreen']['isFullscreen']()&&(_0x151e06=this['imgFullScreenMin']),ig['Fullscreen']['enableFullscreenButton']&&(this['btnFullScreen']=ig['game']['spawnEntity'](EntityButtonHoverClicked,0x10,0x10,{
'manager':this,'image':_0x151e06,'btnId':'fullscreen','align':'TOP_LEFT','setAnchor':!0x0
})),this['btnPlay']=ig['game']['spawnEntity'](EntityButtonHoverClicked,0x168-this['imgButtonPlay']['width']/0x2,0x21c-this['imgButtonPlay']['height']/0x2,{
'manager':this,'image':this['imgButtonPlay'],'btnId':'start','align':'TOP_LEFT','anchor':'CENTER','setAnchor':!0x0
}),this['btnMoreGames']=ig['game']['spawnEntity'](EntityButtonHoverClicked,0xc8-this['imgButtonSettings']['width']/0x2,0x2a8-this['imgButtonSettings']['height']/0x2,{
'manager':this,'image':this['imgButtonMoreGames'],'btnId':'moreGames','align':'TOP_LEFT','anchor':'CENTER','setAnchor':!0x0
}),this['btnSettings']=ig['game']['spawnEntity'](EntityButtonHoverClicked,0x208-this['imgButtonSettings']['width']/0x2,0x2a8-this['imgButtonSettings']['height']/0x2,{
'manager':this,'image':this['imgButtonSettings'],'btnId':'settings','align':'TOP_LEFT','anchor':'CENTER','setAnchor':!0x0
}),_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['btnMoreGames']['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['btnMoreGames']['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this['btnMoreGames'])):this['btnMoreGames']['kill'](),this['popupSettings']=ig['game']['spawnEntity'](EntityPopupPausedSettings,0x0,0x0,{
'manager':this
});

},'update':function(){
this['parent'](),this['clickableLayer']&&this['clickableLayer']['update2'](this['btnMoreGames']['pos']['x'],this['btnMoreGames']['pos']['y'],this['btnMoreGames']['size']['x'],this['btnMoreGames']['size']['y']);

},'draw':function(){
this['parent']();
var _0x28773d=this['bg']['width'],_0xf6f9e1=this['bg']['height'];
this['bg']['width']<ig['responsive']['width']&&(_0x28773d=ig['responsive']['width'],_0xf6f9e1=ig['responsive']['width']/this['bg']['width']*this['bg']['height']),_0xf6f9e1<ig['responsive']['height']&&(_0x28773d*=ig['responsive']['height']/_0xf6f9e1,_0xf6f9e1=ig['responsive']['height']),this['ctx']['save'](),this['ctx']['drawImage'](this['bg']['data'],(ig['responsive']['width']-_0x28773d)/0x2,(ig['responsive']['height']-_0xf6f9e1)/0x2,_0x28773d,_0xf6f9e1),this['ctx']['restore'](),this['ctx']['save'](),this['ctx']['scale'](ig['game']['tmpScale'],ig['game']['tmpScale']),ig['responsive']['toAnchor'](-0x64,-0x64,'center'),_0x28773d=ig['responsive']['toAnchor'](0x0,0x0,'center'),this['title']['draw']((_0x28773d['x']-this['title']['width']*ig['game']['tmpScale']/0x2)/ ig['game']['tmpScale'],(_0x28773d['y']-1.4*this['title']['height']*ig['game']['tmpScale'])/ ig['game']['tmpScale']),this['ctx']['restore']();

},'onButtonReleased':function(_0x548ef0){
switch(_0x548ef0){
case'start':ig['game']['director']['jumpTo'](LevelGame),ig['game']['playerEntered']=!0x1,ig['game']['playSfx']('click');
break;
case'fullscreen':this['toggleFullscreen'](),ig['game']['playSfx']('click');
break;
case'settings':this['popupSettings']['show'](),ig['game']['playSfx']('click'),this['clickableLayer']&&this['clickableLayer']['hide']();

}
},'toggleFullscreen':function(){
var _0xdf9e91=this['imgFullScreenMax'];
ig['Fullscreen']['isFullscreen']()||(_0xdf9e91=this['imgFullScreenMin']),this['btnFullScreen']['setImage'](_0xdf9e91),ig['Fullscreen']['toggleFullscreen']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.home')['requires']('impact.image','game.entities.controller.home-controller','game.entities.pointer')['defines'](function(){
LevelHome={
'entities':[{
'type':'EntityHomeController','x':0x1d4,'y':0xec
},{
'type':'EntityPointer','x':0x26c,'y':0x134
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.games.track')['requires']('impact.entity')['defines'](function(){
EntityTrack=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'trackId':0x0,'manager':null,'init':function(_0x561641,_0x4f6bab,_0x16543a){
this['parent'](_0x561641,_0x4f6bab,_0x16543a);

},'clicked':function(){
!this['manager']['manager']['isGameOver']&&this['manager']['manager']['player']['playerEntered']&&(ig['game']['playerEntered']&&!this['manager']['manager']['isGamePaused'])&&this['manager']['manager']['player']['moveToTrack'](this['trackId']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.road')['requires']('impact.entity','game.entities.games.track')['defines'](function(){
EntityRoad=ig['Entity']['extend']({
'leftFloor':new ig['Image']('media/graphics/games/bg-left.png'),'rightFloor':new ig['Image']('media/graphics/games/bg-right.png'),'image':new ig['Image']('media/graphics/games/road.png'),'highLight1':new ig['Image']('media/graphics/games/highlight1.png'),'highLight2':new ig['Image']('media/graphics/games/highlight2.png'),'highLight3':new ig['Image']('media/graphics/games/highlight3.png'),'highLight4':new ig['Image']('media/graphics/games/highlight4.png'),'ctx':null,'anchor':'center','bgY':0x0,'imgY':0x0,'speed':0x0,'tracks':[],'manager':null,'leftFloorHeight':0x0,'rightFloorHeight':0x0,'leftFloorX':0x0,'rightFloorX':0x0,'trackId':-0x1,'drawHL':!0x1,'init':function(_0x4c0282,_0x41996e,_0x4beb26){
this['parent'](_0x4c0282,_0x41996e,_0x4beb26),this['ctx']=ig['system']['context'],this['hltimer']=new ig['Timer'](0x2),this['tracks']=[];
for(_0x4c0282=0x0;
0x4>_0x4c0282;
_0x4c0282++)_0x41996e=ig['game']['spawnEntity'](EntityTrack,0x0,0x0,{
'manager':this,'zIndex':this['zIndex']+0x1,'trackId':_0x4c0282
}),this['tracks']['push'](_0x41996e);

},'draw':function(){
this['parent']();
var _0x32cf59=ig['responsive']['toAnchor'](-this['image']['width']/0x2,0x0,this['anchor']);
this['pos']['x']=_0x32cf59['x'],this['pos']['y']=0x0,this['size']['x']=this['image']['width'],this['size']['y']=ig['system']['height'],this['ctx']['save'](),this['ctx']['fillStyle']='#41c5ebff',this['ctx']['fillRect'](0x0,0x0,this['size']['x'],this['pos']['y']),this['ctx']['restore'](),this['drawBg'](),this['drawPool']();
for(_0x32cf59=0x0;
0x4>_0x32cf59;
_0x32cf59++)this['drawHighLight'](_0x32cf59);

},'update':function(){
this['parent']();
for(var _0x387df5=0x0,_0x3a3ec1=0x0;
0x4>_0x3a3ec1;
_0x3a3ec1++)this['tracks'][_0x3a3ec1]['pos']['x']=this['pos']['x']+_0x387df5,this['tracks'][_0x3a3ec1]['pos']['y']=0x0,this['tracks'][_0x3a3ec1]['size']['x']=this['size']['x']/0x4,this['tracks'][_0x3a3ec1]['size']['y']=ig['system']['height'],_0x387df5+=this['size']['x']/0x4;

},'drawPool':function(){
this['imgY']-=1.5*ig['system']['tick']*this['speed'],this['drawImage'](this['imgY']);
for(var _0xc7c49f=this['imgY']+this['image']['height'],_0xc7c49f=this['imgY'];
0x0<_0xc7c49f;
)_0xc7c49f-=this['image']['height'],this['drawImage'](_0xc7c49f+0x1);
for(;
_0xc7c49f<ig['system']['height'];
)this['drawImage'](_0xc7c49f-0x1),_0xc7c49f+=this['image']['height'];
0x0>this['imgY']&&(this['imgY']=_0xc7c49f);

},'drawHighLight':function(_0x479617){
this['imgY']-=1.5*ig['system']['tick']*this['speed'];
if(0x0<=this['hltimer']['delta']())this['drawHightLight'](-0x3e8,-0x3e8,-0x3e8);
else{
if(this['trackId']==_0x479617){
this['drawHightLight'](this['trackId'],_0x479617*this['highLight1']['width'],this['imgY']);
for(var _0x24db25=this['imgY']+this['highLight1']['height'],_0x24db25=this['imgY'];
0x0<_0x24db25;
)_0x24db25-=this['highLight1']['height'],this['drawHightLight'](this['trackId'],_0x479617*this['highLight1']['width'],_0x24db25+0x1);
for(;
_0x24db25<ig['system']['height'];
)this['drawHightLight'](this['trackId'],_0x479617*this['highLight1']['width'],_0x24db25-0x1),_0x24db25+=this['highLight1']['height'];
0x0>this['imgY']&&(this['imgY']=_0x24db25);

}
}
},'highLightOnTrack':function(_0x274540){
this['trackId']!=_0x274540&&(this['trackId']=_0x274540,this['hltimer']['set'](1.5));

},'drawBg':function(){
this['leftFloorHeight']=this['leftFloor']['height'],this['leftFloorWidth']=this['leftFloor']['width'];
var _0xa9fe68=this['leftFloor']['height'];
this['rightFloorHeight']=this['rightFloor']['height'],this['rightFloorWidth']=this['rightFloor']['width'];
var _0x43b539=_0xa9fe68;
this['rightFloorHeight']<ig['system']['height']-(this['pos']['y']+this['size']['y'])&&(this['rightFloorHeight']=ig['system']['height']-(this['pos']['y']+this['size']['y']),_0xa9fe68=this['rightFloorHeight']/this['rightFloor']['height'],_0x43b539*=_0xa9fe68,this['leftFloorHeight']*=_0xa9fe68,_0xa9fe68=_0x43b539),this['leftFloorX']=this['pos']['x']-this['leftFloorWidth'],this['rightFloorX']=this['pos']['x']+this['size']['x'],this['bgY']-=0x9*(ig['system']['tick']*this['speed'])*ig['game']['gameSpeed'],this['drawImageBg'](this['leftFloor'],this['leftFloorX'],this['bgY'],this['leftFloorWidth'],_0xa9fe68),this['drawImageBg'](this['rightFloor'],this['rightFloorX'],this['bgY'],this['rightFloorWidth'],_0x43b539);
for(var _0x124012=this['bgY']+_0x43b539,_0x124012=this['bgY'];
0x0<_0x124012;
)_0x124012-=_0x43b539,this['drawImageBg'](this['leftFloor'],this['leftFloorX'],_0x124012+0x1,this['leftFloorWidth'],_0xa9fe68),this['drawImageBg'](this['rightFloor'],this['rightFloorX']+0x1,_0x124012+0x1,this['rightFloorWidth'],_0x43b539);
for(;
_0x124012<ig['system']['width'];
)this['drawImageBg'](this['leftFloor'],this['leftFloorX'],_0x124012-0x1,this['leftFloorWidth'],_0xa9fe68),this['drawImageBg'](this['rightFloor'],this['rightFloorX'],_0x124012-0x1,this['rightFloorWidth'],_0x43b539),_0x124012+=_0x43b539;
0x0>this['bgY']&&(this['bgY']=_0x124012);

},'drawImage':function(_0x57acf6){
this['ctx']['save'](),this['ctx']['drawImage'](this['image']['data'],0x0,0x0,this['image']['width'],this['image']['height'],this['pos']['x'],_0x57acf6,this['image']['width'],this['image']['height']),this['ctx']['restore']();

},'drawHightLight':function(_0x2bd9b5,_0x46463e,_0x47ed4e){
this['ctx']['save'](),0x0==_0x2bd9b5?this['ctx']['drawImage'](this['highLight1']['data'],0x0,0x0,this['highLight1']['width'],this['highLight1']['height'],this['pos']['x']+_0x46463e,_0x47ed4e,this['highLight1']['width'],this['highLight1']['height']):0x1==_0x2bd9b5?this['ctx']['drawImage'](this['highLight2']['data'],0x0,0x0,this['highLight2']['width'],this['highLight2']['height'],this['pos']['x']+_0x46463e,_0x47ed4e,this['highLight2']['width'],this['highLight2']['height']):0x2==_0x2bd9b5?this['ctx']['drawImage'](this['highLight3']['data'],0x0,0x0,this['highLight3']['width'],this['highLight3']['height'],this['pos']['x']+_0x46463e,_0x47ed4e,this['highLight3']['width'],this['highLight3']['height']):0x3==_0x2bd9b5&&this['ctx']['drawImage'](this['highLight4']['data'],0x0,0x0,this['highLight4']['width'],this['highLight4']['height'],this['pos']['x']+_0x46463e,_0x47ed4e,this['highLight4']['width'],this['highLight4']['height']),this['ctx']['restore']();

},'drawImageBg':function(_0xcb6da4,_0x4cb85c,_0x1ef1b6,_0x3aeb7c,_0x4fbfcd){
this['ctx']['save'](),this['ctx']['drawImage'](_0xcb6da4['data'],0x0,0x0,_0xcb6da4['width'],_0xcb6da4['height'],_0x4cb85c,_0x1ef1b6,_0x3aeb7c,_0x4fbfcd),this['ctx']['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.score')['requires']('impact.entity')['defines'](function(){
EntityScore=ig['Entity']['extend']({
'manager':null,'ctx':null,'scoreOffsetX':0x190,'scoreOffsetY':0x96,'scoreTween':null,'panel':new ig['Image']('media/graphics/games/panel-score.png'),'init':function(_0x209a84,_0x97c14,_0x5d479b){
this['parent'](_0x209a84,_0x97c14,_0x5d479b),this['ctx']=ig['system']['context'];

},'draw':function(){
this['parent']();
var _0x484885=ig['responsive']['toAnchor'](0x0,0x25,'top-right');
this['ctx']['save'](),this['ctx']['drawImage'](this['panel']['data'],0x0,0x0,this['panel']['width'],this['panel']['height'],_0x484885['x']-this['scoreOffsetX'],_0x484885['y']-this['scoreOffsetY'],this['panel']['width'],this['panel']['height']),this['ctx']['fillStyle']='#ffffff',this['ctx']['font']='50px\x20arco',this['ctx']['textAlign']='center',this['ctx']['textBaseline']='top',this['ctx']['fillText'](this['manager']['score'],_0x484885['x']-this['scoreOffsetX']+0.5*this['panel']['width'],_0x484885['y']-this['scoreOffsetY']+0.2*this['panel']['height']),this['ctx']['restore']();

},'show':function(){
null!=this['scoreTween']&&this['scoreTween']['stop'](),console['log']('show'),this['scoreOffsetY']=0x96,this['scoreTween']=this['tween']({
'scoreOffsetY':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Cubic']['EaseIn'],'onComplete':function(){
this['scoreShown']=!0x0;

}['bind'](this)
}),this['scoreTween']['start']();

},'hide':function(){
null!=this['scoreTween']&&this['scoreTween']['stop'](),console['log']('hide'),this['scoreOffsetY']=0x0,this['scoreTween']=this['tween']({
'scoreOffsetY':0x96
},0.3,{
'easing':ig['Tween']['Easing']['Cubic']['EaseIn'],'onComplete':function(){
this['scoreShown']=!0x1;

}['bind'](this)
}),this['scoreTween']['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.popup-game-over')['requires']('impact.entity','game.entities.buttons.button-hover-clicked-text')['defines'](function(){
EntityPopupGameOver=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'bgPopup':new ig['Image']('media/graphics/games/gameover/panel-gameover.png'),'imageButtonHome':new ig['Image']('media/graphics/games/setting/button-home.png'),'imageButtonRestart':new ig['Image']('media/graphics/games/setting/button-restart.png'),'crown':new ig['Image']('media/graphics/games/gameover/icon-best.png'),'ctx':null,'manager':null,'alpha':0x0,'visible':!0x1,'offsetX':0x0,'init':function(_0x361730,_0x213dd6,_0x51f15f){
this['parent'](_0x361730,_0x213dd6,_0x51f15f),this['ctx']=ig['system']['context'],this['pos']['x']=0x0,this['pos']['y']=0x0,this['zIndex']=-0x1,ig['game']['sortEntitiesDeferred'](),this['btnHome']=ig['game']['spawnEntity'](EntityButtonHoverClicked,0x0,0x0,{
'manager':this,'image':this['imageButtonHome'],'btnId':'home','align':'TOP_LEFT','anchor':'center','setAnchor':!0x1
}),this['btnRestart']=ig['game']['spawnEntity'](EntityButtonHoverClicked,0x0,0x0,{
'manager':this,'image':this['imageButtonRestart'],'btnId':'restart','align':'TOP_LEFT','anchor':'center','setAnchor':!0x1
}),this['btnHome']['alpha']=this['alpha'],this['btnRestart']['alpha']=this['alpha'];

},'draw':function(){
if(this['visible']){
this['parent'](),this['btnHome']['alpha']=this['alpha'],this['btnRestart']['alpha']=this['alpha'],this['ctx']['save'](),this['ctx']['globalAlpha']=this['alpha'],this['ctx']['fillStyle']='rgba(0,0,0,0.5)',this['ctx']['fillRect'](0x0,0x0,this['size']['x'],this['size']['y']);
var _0x22866b=ig['responsive']['toAnchor'](-this['bgPopup']['width']/0x2,-this['bgPopup']['height']/0x2,'center');
this['bgPopup']['draw'](_0x22866b['x']-this['offsetX'],_0x22866b['y']),this['crown']['draw'](_0x22866b['x']+0.425*this['bgPopup']['width']-this['crown']['width']/0x2-this['offsetX'],_0x22866b['y']+0x15e);
var _0x68f66=_STRINGS['Game']['GameOver'];
this['ctx']['font']='40px\x20arco',this['ctx']['fillStyle']=ig['game']['mainColor'],this['ctx']['textAlign']='center',this['ctx']['textBaseline']='top';
var _0x591dac=_0x22866b['x']+this['bgPopup']['width']/0x2,_0x3f58a4=_0x22866b['y']+0x32;
this['ctx']['fillText'](_0x68f66,_0x591dac-this['offsetX'],_0x3f58a4),_0x3f58a4=_0x22866b['y']+0xa0,this['ctx']['fillStyle']='#000000',this['ctx']['font']='36px\x20arco',this['ctx']['textAlign']='center',this['ctx']['textBaseline']='top',this['ctx']['fillText'](_STRINGS['Game']['Score'],_0x591dac-this['offsetX'],_0x3f58a4),_0x3f58a4=_0x22866b['y']+0xc8,this['ctx']['fillStyle']='#000000',this['ctx']['font']='90px\x20arco',this['ctx']['fillText'](ig['game']['sessionData']['score'],_0x591dac-this['offsetX'],_0x3f58a4),_0x3f58a4=_0x22866b['y']+0x12c,this['ctx']['fillStyle']='#000000',this['ctx']['font']='36px\x20arco',this['ctx']['fillText'](_STRINGS['Game']['Score'],_0x591dac-this['offsetX'],_0x3f58a4),_0x591dac=_0x22866b['x']+0.575*this['bgPopup']['width'],_0x3f58a4=_0x22866b['y']+0x15e,this['ctx']['fillStyle']='#000000',this['ctx']['font']='60px\x20arco',this['ctx']['fillText'](ig['game']['sessionData']['bestScore'],_0x591dac-this['offsetX'],_0x3f58a4),_0x591dac=_0x22866b['x']+0x96,_0x3f58a4=_0x22866b['y']+0x1c2,this['btnHome']['initPos']['x']=_0x591dac-this['offsetX'],this['btnHome']['initPos']['y']=_0x3f58a4,_0x591dac=_0x22866b['x']+0x154,this['btnRestart']['initPos']['x']=_0x591dac-this['offsetX'],this['btnRestart']['initPos']['y']=_0x3f58a4,this['ctx']['restore']();

}
},'update':function(){
this['parent'](),this['size']['x']=ig['responsive']['width'],this['size']['y']=ig['responsive']['height'];

},'show':function(){
this['visible']=!0x0,this['zIndex']=ig['game']['zIndexes']['popup'],this['btnHome']['zIndex']=this['zIndex']+0x1,this['btnHome']['oldZIndex']=this['zIndex']+0x1,this['btnHome']['fastShow'](),this['btnRestart']['zIndex']=this['zIndex']+0x1,this['btnRestart']['oldZIndex']=this['zIndex']+0x1,this['btnRestart']['fastShow'](),ig['game']['sortEntitiesDeferred'](),this['offsetX']=ig['system']['width']/0x2+this['bgPopup']['width']/0x2,this['tween']({
'alpha':0x1,'offsetX':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Cubic']['EaseIn']
})['start']();

},'hide':function(_0x4e59c2){
this['tween']({
'alpha':0x0,'offsetX':-ig['system']['width']/0x2-this['bgPopup']['width']/0x2
},0.3,{
'easing':ig['Tween']['Easing']['Cubic']['EaseIn'],'onComplete':function(){
this['zIndex']=-0x1,ig['game']['sortEntitiesDeferred'](),this['visible']=!0x1,this['btnHome']['fastHide'](),this['btnRestart']['fastHide'](),_0x4e59c2&&_0x4e59c2();

}['bind'](this)
})['start']();

},'onButtonReleased':function(_0x4bdec1){
switch(_0x4bdec1){
case'home':this['hide'](function(){
ig['game']['director']['jumpTo'](LevelHome);

}['bind'](this)),ig['game']['playSfx']('click');
break;
case'restart':this['hide'](function(){
ig['game']['director']['reloadLevel']();

}['bind'](this)),ig['game']['playSfx']('click'),ig['game']['playerEntered']=!0x1;

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.count-down')['requires']('impact.entity')['defines'](function(){
EntityCountDown=ig['Entity']['extend']({
'manager':null,'alpha':0x0,'count':0x3,'init':function(_0x23e9bb,_0x1d7b88,_0x3bf76c){
this['parent'](_0x23e9bb,_0x1d7b88,_0x3bf76c),this['zIndex']=ig['game']['zIndexes']['tutorial'],ig['game']['sortEntitiesDeferred'](),this['ctx']=ig['system']['context'];

},'draw':function(){
this['parent'](),this['ctx']['save'](),this['ctx']['globalAlpha']=this['alpha'],this['ctx']['font']='144px\x20arco',this['ctx']['fillStyle']='#ffffff',this['ctx']['textAlign']='center',this['ctx']['textBaseline']='bottom';
var _0x3be9a0=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],'bottom');
this['ctx']['fillText'](this['count']+'',_0x3be9a0['x'],_0x3be9a0['y']),this['ctx']['restore']();

},'start':function(_0x1b3958){
if(0x0==this['count'])null!=_0x1b3958&&_0x1b3958(),this['count']=0x3;
else{
this['alpha']=0x0,this['pos']['x']=0x0,this['pos']['y']=-ig['system']['height']/0x2;
var _0x1d42de=this['tween']({
'pos':{
'y':this['pos']['y']-0x64
},'alpha':0x1
},0.3,{
'onComplete':function(){
ig['game']['playSfx']('tick');

}['bind'](this)
}),_0xd83ed4=this['tween']({
'alpha':0x0
},0.2,{
'delay':0.5,'onComplete':function(){
this['count']--,this['start'](_0x1b3958);

}['bind'](this)
});
_0x1d42de['chain'](_0xd83ed4),_0x1d42de['start']();

}
},'stop':function(){
this['stopTweens'](),this['alpha']=0x0,this['count']=0x3;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.ornament')['requires']('impact.entity')['defines'](function(){
EntityOrnament=ig['Entity']['extend']({
'image':null,'speed':0x0,'manager':null,'name':'','isTop':!0x1,'isLeft':!0x1,'xLength':0x0,'init':function(_0x472ec4,_0x2f1a56,_0xbdfff){
this['parent'](_0x472ec4,_0x2f1a56,_0xbdfff),this['size']['x']=this['image']['width'],this['size']['y']=this['image']['height'],this['xLength']=ig['game']['gamecon']['xlength'],this['isLeft']=this['pos']['x']<ig['system']['width']/0x2?!0x0:!0x1;

},'draw':function(){
this['parent'](),this['image']['draw'](this['pos']['x'],this['pos']['y']);

},'update':function(){
this['parent'](),this['pos']['x']=this['isLeft']?ig['game']['gamecon']['road']['rightFloorX']-ig['game']['gamecon']['road']['size']['x']-this['size']['x']-this['xLength']:ig['game']['gamecon']['road']['rightFloorX']+this['xLength'],this['pos']['y']-=0x9*(ig['system']['tick']*this['speed'])*ig['game']['gameSpeed'],this['topPos']()>ig['system']['height']&&(this['manager']['ornaments']['shift'](),this['kill']());

},'rightPos':function(){
return this['pos']['x']+this['size']['x'];

},'leftPos':function(){
return this['pos']['x'];

},'topPos':function(){
return this['pos']['y'];

},'bottomPos':function(){
return this['pos']['y']+this['size']['y'];

},'updatePos':function(){
if(!this['isTop']){
var _0x5a0393=this['manager']['road']['bottomFloorY']+0x32;
this['pos']['y']=this['manager']['road']['bottomFloorY']+(ig['system']['height']-this['manager']['road']['bottomFloorY'])/0x2-this['image']['height']/0x2,this['pos']['y']<_0x5a0393&&(this['pos']['y']=_0x5a0393);

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.enemy')['requires']('impact.entity','game.entities.games.effect-sand')['defines'](function(){
EntityEnemy=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'carImage1':[new ig['AnimationSheet']('media/graphics/games/car/enemy1.png',0x82,0xdc)],'carImage2':[new ig['AnimationSheet']('media/graphics/games/car/enemy2.png',0x82,0xdc)],'carImage3':[new ig['AnimationSheet']('media/graphics/games/car/enemy3.png',0x82,0xdc)],'carImage4':[new ig['AnimationSheet']('media/graphics/games/car/enemy4.png',0x82,0xdc)],'carImage5':[new ig['AnimationSheet']('media/graphics/games/car/enemy5.png',0x82,0xdc)],'currentActiveCar':0x0,'angleTween':0.2,'moveState':'idle','prevState':null,'ctx':null,'manager':null,'sandEffect':null,'anchor':'bottom','initY':0x0,'initYPortrait':-0x12c,'initYLandscape':-0x113,'offset':{
'x':0x19,'y':0x0
},'imageOffset':{
'x':0x0,'y':0x0
},'size':{
'x':0x50,'y':0xc8
},'switching':!0x1,'moveTween':null,'initX':0x0,'initY':0x0,'gameOverOffset':0x0,'track':[0x0,0x1,0x2,0x3],'trackIndex':null,'trackWidth':null,'init':function(_0x36b350,_0x3fa559,_0x1901e9){
ig['game']['enemy']=this,this['parent'](_0x36b350,_0x3fa559,_0x1901e9),this['initX']=this['pos']['x'],this['initY']=this['pos']['y'],this['ctx']=ig['system']['context'],this['car1']=new ig['Animation'](this['carImage1'][this['currentActiveCar']],0.02,[0x0,0x1,0x2,0x3]),this['car2']=new ig['Animation'](this['carImage2'][this['currentActiveCar']],0.02,[0x0,0x1,0x2,0x3]),this['car3']=new ig['Animation'](this['carImage3'][this['currentActiveCar']],0.02,[0x0,0x1,0x2,0x3]),this['car4']=new ig['Animation'](this['carImage4'][this['currentActiveCar']],0.02,[0x0,0x1,0x2,0x3]),this['car5']=new ig['Animation'](this['carImage5'][this['currentActiveCar']],0.02,[0x0,0x1,0x2,0x3]);
switch(Math['round'](0x4*Math['random']())){
case 0x0:this['currentAnim']=this['car1'];
break;
case 0x1:this['currentAnim']=this['car2'];
break;
case 0x2:this['currentAnim']=this['car3'];
break;
case 0x3:this['currentAnim']=this['car4'];
break;
case 0x4:this['currentAnim']=this['car5'];

}this['trackIndex']=ig['game']['gamecon']['getTrackID'],this['trackWidth']=ig['game']['gamecon']['road']['size']['x']/0x4,this['sandEffect']=ig['game']['spawnEntity'](EntityEffectSand,this['anchoredPositionX']-this['size']['x']/0x2,this['anchoredPositionY']+this['size']['y']/0x2,{
'zIndex':this['zIndex']-0x1,'manager':this
}),this['sandEffect']['showAnimated']();

},'draw':function(){
this['parent'](),this['ctx']['save'](),this['ctx']['restore']();

},'update':function(){
this['parent'](),ig['game']['gamecon']['isGameOver']&&(this['currentAnim']['stop']=!0x0),this['initY']-=0x4*(ig['system']['tick']*this['speed'])*ig['game']['gameSpeed'],this['pos']['y']=this['initY'],this['pos']['x']=ig['game']['gamecon']['road']['pos']['x']+this['trackWidth']*this['trackIndex']+32.5,this['sandEffect']['pos']['x']=this['pos']['x']-0x3c,this['sandEffect']['pos']['y']=this['pos']['y']+0x5,this['sandEffect']['currentAnim']['angle']=this['currentAnim']['angle'];

},'rightPos':function(){
return this['pos']['x']+this['size']['x']+this['offset']['x']-this['imageOffset']['x'];

},'leftPos':function(){
return this['pos']['x']-this['offset']['x']-this['imageOffset']['x'];

},'topPos':function(){
return this['pos']['y']-this['offset']['y'];

},'bottomPos':function(){
return this['pos']['y']+this['size']['y']+this['offset']['y'];

},'deathHitPlayer':function(){
console['log']('enemy\x20deathHitPlayer'),this['speed']=0x0,this['gameOverAndMeetPlayer']=!0x0,this['sandEffect']['currentAnim']['stop']=!0x0,this['currentAnim']['stop']=!0x0,this['stopTweens']();

},'pause':function(){
this['pauseTweens'](),this['sandEffect']['pause'](),this['currentAnim']['stop']=!0x0;

},'resume':function(){
this['resumeTweens'](),this['sandEffect']['resume'](),this['currentAnim']['stop']=!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.game-controller')['requires']('impact.entity','game.entities.games.player','game.entities.games.road','game.entities.games.obstacle','game.entities.games.score','game.entities.games.popup-game-over','game.entities.games.popup-paused-settings','game.entities.games.count-down','game.entities.games.ornament','game.entities.games.enemy')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'road':null,'scoreHolder':null,'player':null,'maxSpeed':-0xc8,'initSpeed':-0x64,'speed':-0x64,'targetSpeed':-0x64,'changeSpeedTween':null,'score':0x0,'scoreIncrement':0x32,'distance':0x0,'bg':new ig['Image']('media/graphics/games/menu/bg.png'),'imageBtnPause':new ig['Image']('media/graphics/games/button-pause.png'),'player':null,'isGamePaused':!0x1,'pausedSpeed':0x0,'obsChances':0.9,'lastItem':null,'obstacles':{

},'obstacleMetas':[{
'img':new ig['Image']('media/graphics/games/enemy.png'),'offset':{
'x':0x14,'y':0x14
}
}],'ornaments':[],'shortestOrnament':0x0,'topOrnaments':[{
'name':'stone','img':new ig['Image']('media/graphics/games/stone.png')
},{
'name':'cactus','img':new ig['Image']('media/graphics/games/cactus.png')
},{
'name':'mud','img':new ig['Image']('media/graphics/games/mud.png')
}],'bottomOrnaments':[{
'name':'stone','img':new ig['Image']('media/graphics/games/stone.png')
},{
'name':'cactus','img':new ig['Image']('media/graphics/games/cactus.png')
},{
'name':'mud','img':new ig['Image']('media/graphics/games/mud.png')
}],'skipSpace':0x7b,'obsSpace':[0x12c,0x190],'nextSpace':0x0,'obsIntensity':0.5,'obsIntensityMax':0x1,'obsIntensityIncrement':0.1,'obsIntensityIncInterval':0x19,'obsIntensityIncIntervalInc':0x32,'obsId':0x0,'enemies':{

},'carSize':{
'x':0x9b,'y':0xdc
},'isGameOver':!0x1,'popupGameover':null,'getTrackID':null,'xlength':0x0,'init':function(_0x5da86d,_0x46ea8d,_0x302fa2){
this['parent'](_0x5da86d,_0x46ea8d,_0x302fa2),this['ctx']=ig['system']['context'],ig['game']['gamecon']=this,ig['game']['gameSpeed']=1.25,this['player']=ig['game']['spawnEntity'](EntityPlayer,0x0,0x0,{
'manager':this,'zIndex':ig['game']['zIndexes']['player']
}),this['road']=ig['game']['spawnEntity'](EntityRoad,0x0,0x0,{
'manager':this,'zIndex':ig['game']['zIndexes']['road'],'speed':this['speed']
}),this['scoreHolder']=ig['game']['spawnEntity'](EntityScore,0x0,0x0,{
'manager':this,'zIndex':ig['game']['zIndexes']['scoreHolder']
}),this['shortestOrnament']=0x3e8;
for(_0x5da86d=0x0;
_0x5da86d<this['bottomOrnaments']['length'];
_0x5da86d++)this['bottomOrnaments'][_0x5da86d]['img']['height']<this['shortestOrnament']&&(this['shortestOrnament']=this['bottomOrnaments'][_0x5da86d]['img']['height']);
this['btnPaused']=ig['game']['spawnEntity'](EntityButtonHoverClicked,-0xd,0xd,{
'manager':this,'image':this['imageBtnPause'],'btnId':'pause','align':'TOP_RIGHT','anchor':'top-right'
}),this['popupGameover']=ig['game']['spawnEntity'](EntityPopupGameOver,0x0,0x0,{
'manager':this
}),this['btnPaused']['zIndex']=ig['game']['zIndexes']['tutorial']+0x1,this['btnPaused']['oldZIndex']=this['btnPaused']['zIndex'],this['popupSettings']=ig['game']['spawnEntity'](EntityPopupPausedSettings,0x0,0x0,{
'manager':this,'isSettings':!0x1
}),this['countDown']=ig['game']['spawnEntity'](EntityCountDown,0x0,0x0,{
'manager':this
});

},'draw':function(){
this['parent']();
var _0x56d634=this['bg']['width'],_0xa99bf7=this['bg']['height'];
this['bg']['width']<ig['responsive']['width']&&(_0x56d634=ig['responsive']['width'],_0xa99bf7=ig['responsive']['width']/this['bg']['width']*this['bg']['height']),_0xa99bf7<ig['responsive']['height']&&(_0x56d634*=ig['responsive']['height']/_0xa99bf7,_0xa99bf7=ig['responsive']['height']),this['ctx']['save'](),this['ctx']['drawImage'](this['bg']['data'],(ig['responsive']['width']-_0x56d634)/0x2,(ig['responsive']['height']-_0xa99bf7)/0x2,_0x56d634,_0xa99bf7),this['ctx']['restore']();

},'changeSpeed':function(_0x3eac5f,_0x2ed4b4,_0x344092){
_0x2ed4b4<this['maxSpeed']&&(_0x2ed4b4=this['maxSpeed']),this['targetSpeed']=_0x2ed4b4,this['speed']=_0x3eac5f,this['isChangingSpeed']=!0x0,this['changeSpeedTween']=this['tween']({
'speed':this['targetSpeed']
},_0x344092,{
'onComplete':function(){
this['changeSpeedTween']=null,this['isChangingSpeed']=!0x1;

}['bind'](this)
}),this['changeSpeedTween']['start']();

},'update':function(){
this['parent']();
if(!ig['global']['wm']&&!this['isGamePaused']&&!this['isGameOver']&&(0xfa<=this['score']?ig['game']['gameSpeed']=2.5:0xc8<=this['score']?ig['game']['gameSpeed']=2.25:0x96<=this['score']?ig['game']['gameSpeed']=0x2:0x64<=this['score']?ig['game']['gameSpeed']=1.75:0x32<=this['score']&&(ig['game']['gameSpeed']=1.5),this['distance']-=this['speed']*ig['system']['tick'],this['distance']>=this['scoreIncrement']&&(this['distance']-=this['scoreIncrement'],this['gameStarted']&&(this['score']++,this['generateObstacle']())),this['generateOrnaments'](),this['isChangingSpeed'])){
this['road']['speed']=this['speed'];
for(var _0x293116 in this['obstacles'])this['obstacles']['hasOwnProperty'](_0x293116)&&(this['obstacles'][_0x293116]['speed']=this['speed']);
for(_0x293116=this['ornaments']['length']-0x1;
0x0<=_0x293116;
_0x293116--)this['ornaments'][_0x293116]['speed']=this['speed'];

}
},'gameOver':function(){
this['score']>ig['game']['sessionData']['bestScore']&&ig['game']['save']('bestScore',this['score']),ig['game']['save']('score',this['score']),this['isGameOver']=!0x0,this['scoreHolder']['hide'](),null!=this['changeSpeedTween']&&(this['changeSpeedTween']['stop'](),this['changeSpeedTween']=null),this['speed']=0x0,this['road']['speed']=this['speed'];
for(var _0xf1c7f8 in this['obstacles'])this['obstacles']['hasOwnProperty'](_0xf1c7f8)&&(this['obstacles'][_0xf1c7f8]['speed']=this['speed']);
for(_0xf1c7f8=this['ornaments']['length']-0x1;
0x0<=_0xf1c7f8;
_0xf1c7f8--)this['ornaments'][_0xf1c7f8]['speed']=this['speed'];
this['tween']({

},0x1,{
'onComplete':function(){
for(var _0xd1d2a7 in this['enemies'])this['enemies']['hasOwnProperty'](_0xd1d2a7)&&(this['enemies'][_0xd1d2a7]['speed']=0x0);
ig['game']['playSfx']('popup'),this['popupGameover']['show']();

}['bind'](this)
})['start']();

},'pause':function(){
if(!this['isGamePaused']){
this['isGamePaused']=!0x0,this['pausedSpeed']=this['speed'],this['speed']=0x0,this['setEntitySpeed']();
for(var _0x5174b2 in this['obstacles'])this['obstacles']['hasOwnProperty'](_0x5174b2)&&this['obstacles'][_0x5174b2]['pause']();
this['player']['pause']();
for(_0x5174b2 in this['enemies'])this['enemies']['hasOwnProperty'](_0x5174b2)&&this['enemies'][_0x5174b2]['pause']();
null!=this['speedUpSnorklingTween']?this['speedUpSnorklingTween']['pause']():null!=this['changeSpeedTween']&&this['changeSpeedTween']['pause'](),this['gameStarted']&&this['scoreHolder']['scoreShown']&&this['scoreHolder']['hide']();

}
},'resume':function(){
this['isGamePaused']=!0x1,this['speed']=this['pausedSpeed'],this['setEntitySpeed']();
for(var _0x16c8ac in this['obstacles'])this['obstacles']['hasOwnProperty'](_0x16c8ac)&&this['obstacles'][_0x16c8ac]['resume']();
this['player']['resume']();
for(_0x16c8ac in this['enemies'])this['enemies']['hasOwnProperty'](_0x16c8ac)&&this['enemies'][_0x16c8ac]['resume']();
null!=this['speedUpSnorklingTween']?this['speedUpSnorklingTween']['resume']():null!=this['changeSpeedTween']&&this['changeSpeedTween']['resume'](),this['gameStarted']&&(this['scoreHolder']['scoreShown']||this['scoreHolder']['show']());

},'setEntitySpeed':function(){
this['road']['speed']=this['speed'];
for(var _0x1805af in this['obstacles'])this['obstacles']['hasOwnProperty'](_0x1805af)&&(this['obstacles'][_0x1805af]['speed']=this['speed']);
for(_0x1805af=this['ornaments']['length']-0x1;
0x0<=_0x1805af;
_0x1805af--)this['ornaments'][_0x1805af]['speed']=this['speed'];

},'generateOrnaments':function(){
var _0x26e0bf=!0x1;
null==this['lastOrnament']?_0x26e0bf=!0x0:ig['system']['width']>ig['system']['height']&&this['lastOrnament']['topPos']()>ig['system']['height']/0x2?_0x26e0bf=!0x0:ig['system']['width']<=ig['system']['height']&&this['lastOrnament']['topPos']()>=ig['system']['height']&&(_0x26e0bf=!0x0);
if(_0x26e0bf){
_0x26e0bf=!0x1,0.5>Math['random']()&&(_0x26e0bf=!0x0);
if(_0x26e0bf){
var _0x26e0bf=this['topOrnaments'][Math['floor'](Math['random']()*this['topOrnaments']['length'])],_0x1f8104=this['road']['rightFloorX']-this['road']['size']['x']-_0x26e0bf['img']['width'],_0x38f70f=-0x64,_0x3995b6=Math['random']()*(this['road']['rightFloorX']-this['road']['size']['x']);
this['xlength']=_0x3995b6,_0x26e0bf=ig['game']['spawnEntity'](EntityOrnament,_0x1f8104-_0x3995b6,_0x38f70f,{
'manager':this,'zIndex':ig['game']['zIndexes']['obstacle'],'speed':this['speed'],'image':_0x26e0bf['img'],'name':_0x26e0bf['name'],'isLeft':!0x0
});

}else _0x26e0bf=this['bottomOrnaments'][Math['floor'](Math['random']()*this['bottomOrnaments']['length'])],_0x38f70f=-0x64,this['xlength']=_0x3995b6=Math['random']()*(ig['system']['width']-this['road']['rightFloorX']),_0x26e0bf=ig['game']['spawnEntity'](EntityOrnament,this['road']['rightFloorX']+_0x3995b6,_0x38f70f,{
'manager':this,'zIndex':ig['game']['zIndexes']['obstacle'],'speed':this['speed'],'image':_0x26e0bf['img'],'name':_0x26e0bf['name'],'isLeft':!0x1
});
this['ornaments']['push'](_0x26e0bf),this['lastOrnament']=_0x26e0bf,ig['game']['sortEntitiesDeferred']();

}
},'generateObstacle':function(){
var _0x490711=!0x1;
if(null==this['lastItem'])_0x490711=!0x0,this['nextSpace']=this['obsSpace'][Math['floor'](Math['random']()*this['obsSpace']['length'])];
else{
var _0x238347=0x3*this['carSize']['y'];
this['lastItem']['topPos']()+this['nextSpace']>_0x238347&&(_0x490711=!0x0);

}if(_0x490711){
var _0x490711=Math['floor'](0x2*Math['random']())+0x1,_0x238347=[0x0,0x1,0x2,0x3],_0x2256a9=0x0,_0x255dec;
for(_0x255dec in this['enemies'])this['enemies']['hasOwnProperty'](_0x255dec)&&_0x2256a9++;
0x0<_0x2256a9&&0x2<_0x490711&&(_0x490711=0x2);
if(0x0!=_0x490711){
for(_0x255dec=0x0;
_0x255dec<_0x490711;
_0x255dec++){
this['getTrackID']=_0x2256a9=Math['floor'](Math['random']()*_0x238347['length']);
var _0x1a4356=_0x238347[_0x2256a9],_0x2feffb=this['getObsId'](),_0x28ecab=Math['floor'](Math['random']()*this['obstacleMetas']['length']),_0x3e77ab=0x0,_0x3e77ab=this['road']['pos']['x']+this['road']['size']['x']/0x4*_0x2256a9+32.5;
this['lastItem']=_0x1a4356=ig['game']['spawnEntity'](EntityEnemy,_0x3e77ab,-0xfa,{
'manager':this,'image':this['obstacleMetas'][_0x28ecab]['img'],'offset':this['obstacleMetas'][_0x28ecab]['offset'],'trackId':_0x1a4356,'obsId':_0x2feffb,'zIndex':ig['game']['zIndexes']['obstacle'],'speed':this['speed']
}),this['obstacles'][_0x2feffb]=_0x1a4356,_0x238347['splice'](_0x2256a9,0x1);

}ig['game']['sortEntitiesDeferred']();

}
}
},'getObsId':function(){
return this['obsId']++,'obs-'+this['obsId'];

},'onButtonReleased':function(_0x400f29){
switch(_0x400f29){
case'pause':if(this['isGameOver'])break;
if(!ig['game']['playerEntered'])break;
this['countDown']['stop'](),this['pause'](),this['popupSettings']['show'](),ig['game']['playSfx']('click');
break;
case'resume':this['countDown']['start'](function(){
this['resume']();

}['bind'](this));

}
}
});

}),ig['baked']=!0x0,ig['module']('game.levels.game')['requires']('impact.image','game.entities.controller.game-controller','game.entities.pointer')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x17c,'y':0x160
},{
'type':'EntityPointer','x':0x22c,'y':0x178
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','impact.debug.debug','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.home','game.levels.game')['defines'](function(){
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
'name':'MJS-dune-buggy-racing','version':'1.0.0','frameworkVersion':'1.0.17','sessionData':{

},'io':null,'paused':![],'tweens':null,'tmpScale':0x1,'playerEntered':![],'soundOn':0.75,'musicOn':0.15,'gameSpeed':1.25,'maxGameSpeed':1.5,'zIndexes':{
'road':0x1*0x2,'playerDive':0x2*0x2,'obstacle':0x3*0x2,'enemy':0x4*0x2,'player':0x5*0x2,'scoreHolder':0x6*0x2,'tutorial':0x7*0x2,'popup':0x8*0x2
},'mainColor':'#fff7be','secondColor':'#ffffff','init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),ig['soundHandler']['sfxPlayer']['volume'](ig['game']['sessionData']['sound']),ig['soundHandler']['bgmPlayer']['volume'](ig['game']['sessionData']['music']),this['finalize'](),ig['input']['bind'](ig['KEY']['LEFT_ARROW'],'moveleft'),ig['input']['bind'](ig['KEY']['RIGHT_ARROW'],'moveright');

},'initData':function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0,'bestScore':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x1a4b39=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x1a4b39,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x1a4b39);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x18692e){
console['log'](_0x18692e);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelHome,LevelGame]):this['director']=new ig['Director'](this,[LevelOpening,LevelHome,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x1f7d36){
console['log'](_0x1f7d36),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled'])&&this['spawnEntity'](EntityPointerSelector,0x32,0x32),ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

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

},'showOverlay':function(_0x64ab83){
for(i=0x0;
i<_0x64ab83['length'];
i++){
if($('#'+_0x64ab83[i]))$('#'+_0x64ab83[i])['show']();
if(document['getElementById'](_0x64ab83[i]))document['getElementById'](_0x64ab83[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x52c765){
for(i=0x0;
i<_0x52c765['length'];
i++){
if($('#'+_0x52c765[i]))$('#'+_0x52c765[i])['hide']();
if(document['getElementById'](_0x52c765[i]))document['getElementById'](_0x52c765[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x3884f5=0x0;
_0x3884f5<this['entities']['length'];
_0x3884f5++){
this['entities'][_0x3884f5]['ignorePause']&&this['entities'][_0x3884f5]['update']();

}
},'checkWhilePaused':function(){
var _0x1972fc={

};
for(var _0x2cbe14=0x0;
_0x2cbe14<this['entities']['length'];
_0x2cbe14++){
var _0x5a0f91=this['entities'][_0x2cbe14];
if(_0x5a0f91['ignorePause']){
if(_0x5a0f91['type']==ig['Entity']['TYPE']['NONE']&&_0x5a0f91['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x5a0f91['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0xc13663={

},_0x201057=Math['floor'](_0x5a0f91['pos']['x']/this['cellSize']),_0x2d6643=Math['floor'](_0x5a0f91['pos']['y']/this['cellSize']),_0x3480c1=Math['floor']((_0x5a0f91['pos']['x']+_0x5a0f91['size']['x'])/this['cellSize'])+0x1,_0x243266=Math['floor']((_0x5a0f91['pos']['y']+_0x5a0f91['size']['y'])/this['cellSize'])+0x1;
for(var _0x26b16a=_0x201057;
_0x26b16a<_0x3480c1;
_0x26b16a++){
for(var _0xded897=_0x2d6643;
_0xded897<_0x243266;
_0xded897++){
if(!_0x1972fc[_0x26b16a])_0x1972fc[_0x26b16a]={

},_0x1972fc[_0x26b16a][_0xded897]=[_0x5a0f91];
else{
if(!_0x1972fc[_0x26b16a][_0xded897])_0x1972fc[_0x26b16a][_0xded897]=[_0x5a0f91];
else{
var _0x35119a=_0x1972fc[_0x26b16a][_0xded897];
for(var _0xed79a0=0x0;
_0xed79a0<_0x35119a['length'];
_0xed79a0++){
_0x5a0f91['touches'](_0x35119a[_0xed79a0])&&!_0xc13663[_0x35119a[_0xed79a0]['id']]&&(_0xc13663[_0x35119a[_0xed79a0]['id']]=!![],ig['Entity']['checkPair'](_0x5a0f91,_0x35119a[_0xed79a0]));

}_0x35119a['push'](_0x5a0f91);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x383a26,_0x4f5b53,_0x5e3267){
var _0x544534=_0x383a26['canvas'];
_0x383a26['clearRect'](0x0,0x0,_0x4f5b53,_0x5e3267),_0x544534['style']['display']='none',_0x544534['offsetHeight'],_0x544534['style']['display']='inherit';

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
},'debugCL':function(_0x2c1962){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x2c1962)):(this['debug']['length']<0x32?this['debug']['push'](_0x2c1962):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x2c1962)),this['debugLine']++),console['log'](_0x2c1962);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'drawTextWithBreak':function(_0x1200f3,_0x2c24ee,_0x2b54bf,_0x30a8d0,_0x10eb59){
var _0x2dd95e=0x0,_0x192af8=_0x2c24ee['split']('\x0a');
for(var _0x5c43ed=0x0;
_0x5c43ed<_0x192af8['length'];
_0x5c43ed++){
var _0x1aa145=_0x192af8[_0x5c43ed];
_0x1200f3['fillText'](_0x1aa145,_0x2b54bf,_0x30a8d0+_0x5c43ed*_0x10eb59),_0x2dd95e+=_0x10eb59;

}return _0x2dd95e;

},'measureText':function(_0x1a3444,_0xddc06d,_0x4e7f0b){
var _0x2f630d=0x0,_0xe2d925=0x0,_0x15d80e=_0xddc06d['split']('\x0a');
for(var _0x3ce9bf=0x0;
_0x3ce9bf<_0x15d80e['length'];
_0x3ce9bf++){
var _0x330551=_0x15d80e[_0x3ce9bf],_0x3ed321=_0x1a3444['measureText'](_0x330551);
_0x3ed321['width']>_0xe2d925&&(_0xe2d925=_0x3ed321['width']),_0x2f630d+=_0x4e7f0b;

}return{
'x':_0xe2d925,'y':_0x2f630d
};

},'playSfx':function(_0x2fcff0){
ig['soundHandler']['sfxPlayer']['play'](_0x2fcff0);

},'stopSfx':function(_0x239eeb){
ig['soundHandler']['sfxPlayer']['stop'](_0x239eeb);

},'scaledPos':function(_0x2b812d){
return _0x2b812d/ ig['game']['tmpScale'];

},'scaledPos2':function(_0x43e378,_0x27a01a){
return _0x43e378/_0x27a01a;

}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0xc8cb35=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0xc8cb35,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0xc8cb35,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
