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
'Settings':'SETTINGS','Paused':'PAUSED','SelectLevel':'SELECT\x20LEVEL','Level':'LEVEL','Continue':'CONTINUE','Completed':'COMPLETED','Move':'MOVES','Best':'BEST','ComingSoon':'COMING\x20SOON'
},'Tutorial':{
'Tutorial':'TUTORIAL','Begin':'Welcome\x20to\x0aAmazing\x20Colors!','Step1':'Paint\x20the\x20entire\x20floor\x0awith\x20the\x20ball.','Step2Mobi':'Swipe\x20to\x20move\x0athe\x20ball','Step2PC':'Use\x20arrow\x20keys\x0aor\x20mouse\x20to\x20move\x20the\x20ball','Step3':'Paint\x20the\x20rest\x0aof\x20the\x20floor.','End':'Congratulations!'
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
var _0x382296=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x53b2bc=_0x382296['MobileAdInGamePreroll'],_0x340ddd=_0x53b2bc+_0x382296['MobileAdInGamePreroll2'],_0x382296=_0x340ddd+_0x382296['MobileAdInGamePreroll3'],_0xf861=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0xf861);
_0xf861<=_0x53b2bc?this['selectedOverlayName']='MobileAdInGamePreroll':_0xf861<=_0x340ddd?this['selectedOverlayName']='MobileAdInGamePreroll2':_0xf861<=_0x382296&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x38e189){
var _0x372688=_0x38e189,_0x186264=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x372688+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x372688--;
0x0>_0x372688&&(clearInterval(_0x186264),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x58c139=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x4c39b6=_0x58c139['MobileAdInGameHeader'],_0x2b787c=_0x4c39b6+_0x58c139['MobileAdInGameHeader2'],_0x58c139=_0x2b787c+_0x58c139['MobileAdInGameHeader3'],_0x2c9420=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2c9420);
_0x2c9420<=_0x4c39b6?this['selectedOverlayName']='MobileAdInGameHeader':_0x2c9420<=_0x2b787c?this['selectedOverlayName']='MobileAdInGameHeader2':_0x2c9420<=_0x58c139&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x4d040d){
var _0x58e938=setInterval(function(){
_0x4d040d--;
0x0>_0x4d040d&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x58e938));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x5f42ea=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x47ebbb=_0x5f42ea['MobileAdInGameFooter'],_0x2e59e7=_0x47ebbb+_0x5f42ea['MobileAdInGameFooter2'],_0x5f42ea=_0x2e59e7+_0x5f42ea['MobileAdInGameFooter3'],_0x438141=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x438141);
_0x438141<=_0x47ebbb?this['selectedOverlayName']='MobileAdInGameFooter':_0x438141<=_0x2e59e7?this['selectedOverlayName']='MobileAdInGameFooter2':_0x438141<=_0x5f42ea&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x3ea3b3){
var _0x1905ab=setInterval(function(){
_0x3ea3b3--;
0x0>_0x3ea3b3&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x1905ab));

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
var _0x6acb75=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0xbb12fe=_0x6acb75['MobileAdInGameEnd'],_0x48679a=_0xbb12fe+_0x6acb75['MobileAdInGameEnd2'],_0x6acb75=_0x48679a+_0x6acb75['MobileAdInGameEnd3'],_0x52be0e=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x52be0e);
_0x52be0e<=_0xbb12fe?this['selectedOverlayName']='MobileAdInGameEnd':_0x52be0e<=_0x48679a?this['selectedOverlayName']='MobileAdInGameEnd2':_0x52be0e<=_0x6acb75&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x3e6017){
var _0x1bcdc1=_0x3e6017,_0x2ba9b2=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x1bcdc1+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x1bcdc1--;
0x0>_0x1bcdc1&&(clearInterval(_0x2ba9b2),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x4a0ba7,_0x3181f1){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x4a0ba7['document']?_0x3181f1(_0x4a0ba7,!0x0):function(_0x532763){
if(!_0x532763['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x3181f1(_0x532763);

}:_0x3181f1(_0x4a0ba7);

}('undefined'!=typeof window?window:this,function(_0x50b805,_0x274da5){
function _0x5e03dc(_0x59fc1a,_0x44de56){
_0x44de56=_0x44de56||_0xa4e4a5;
var _0x179f57=_0x44de56['createElement']('script');
_0x179f57['text']=_0x59fc1a;
_0x44de56['head']['appendChild'](_0x179f57)['parentNode']['removeChild'](_0x179f57);

}function _0x221b50(_0x479338){
var _0x10def3=!!_0x479338&&'length'in _0x479338&&_0x479338['length'],_0x2e98c3=_0x3baa5c['type'](_0x479338);
return'function'!==_0x2e98c3&&!_0x3baa5c['isWindow'](_0x479338)&&('array'===_0x2e98c3||0x0===_0x10def3||'number'==typeof _0x10def3&&0x0<_0x10def3&&_0x10def3-0x1 in _0x479338);

}function _0x35ffd8(_0x598415,_0x31e5b6){
return _0x598415['nodeName']&&_0x598415['nodeName']['toLowerCase']()===_0x31e5b6['toLowerCase']();

}function _0x22a142(_0x28559,_0x4bab6b,_0x1fea3d){
return _0x3baa5c['isFunction'](_0x4bab6b)?_0x3baa5c['grep'](_0x28559,function(_0x4507b7,_0x59a390){
return!!_0x4bab6b['call'](_0x4507b7,_0x59a390,_0x4507b7)!==_0x1fea3d;

}):_0x4bab6b['nodeType']?_0x3baa5c['grep'](_0x28559,function(_0x1ae773){
return _0x1ae773===_0x4bab6b!==_0x1fea3d;

}):'string'!=typeof _0x4bab6b?_0x3baa5c['grep'](_0x28559,function(_0x5c3c7e){
return-0x1<_0x2df639['call'](_0x4bab6b,_0x5c3c7e)!==_0x1fea3d;

}):_0x27d24d['test'](_0x4bab6b)?_0x3baa5c['filter'](_0x4bab6b,_0x28559,_0x1fea3d):(_0x4bab6b=_0x3baa5c['filter'](_0x4bab6b,_0x28559),_0x3baa5c['grep'](_0x28559,function(_0x3fc1dc){
return-0x1<_0x2df639['call'](_0x4bab6b,_0x3fc1dc)!==_0x1fea3d&&0x1===_0x3fc1dc['nodeType'];

}));

}function _0x28a31d(_0x2cd75e,_0x51d03a){
for(;
(_0x2cd75e=_0x2cd75e[_0x51d03a])&&0x1!==_0x2cd75e['nodeType'];
);
return _0x2cd75e;

}function _0x47145a(_0x4ceb60){
return _0x4ceb60;

}function _0x3d7e24(_0x5f13a4){
throw _0x5f13a4;

}function _0x12fd7b(_0x268733,_0x59345d,_0x5d8508,_0x1ff9ce){
var _0x3ca25f;
try{
_0x268733&&_0x3baa5c['isFunction'](_0x3ca25f=_0x268733['promise'])?_0x3ca25f['call'](_0x268733)['done'](_0x59345d)['fail'](_0x5d8508):_0x268733&&_0x3baa5c['isFunction'](_0x3ca25f=_0x268733['then'])?_0x3ca25f['call'](_0x268733,_0x59345d,_0x5d8508):_0x59345d['apply'](void 0x0,[_0x268733]['slice'](_0x1ff9ce));

}catch(_0x552c46){
_0x5d8508['apply'](void 0x0,[_0x552c46]);

}
}function _0x49de10(){
_0xa4e4a5['removeEventListener']('DOMContentLoaded',_0x49de10);
_0x50b805['removeEventListener']('load',_0x49de10);
_0x3baa5c['ready']();

}function _0x4fb8d4(){
this['expando']=_0x3baa5c['expando']+_0x4fb8d4['uid']++;

}function _0x4d7ca7(_0x3a4864,_0x3ecf5c,_0x104638){
var _0x502e37;
if(void 0x0===_0x104638&&0x1===_0x3a4864['nodeType'])if(_0x502e37='data-'+_0x3ecf5c['replace'](_0x497c7a,'-$&')['toLowerCase'](),_0x104638=_0x3a4864['getAttribute'](_0x502e37),'string'==typeof _0x104638){
try{
_0x104638='true'===_0x104638||'false'!==_0x104638&&('null'===_0x104638?null:_0x104638===+_0x104638+''?+_0x104638:_0x274910['test'](_0x104638)?JSON['parse'](_0x104638):_0x104638);

}catch(_0x4f1412){

}_0x3201f7['set'](_0x3a4864,_0x3ecf5c,_0x104638);

}else _0x104638=void 0x0;
return _0x104638;

}function _0x5d59a7(_0x51d269,_0x250484,_0x12a9ea,_0x299cb0){
var _0x31302c,_0x2278a9=0x1,_0x1ba2f8=0x14,_0x59dcb1=_0x299cb0?function(){
return _0x299cb0['cur']();

}:function(){
return _0x3baa5c['css'](_0x51d269,_0x250484,'');

},_0x3dbc7d=_0x59dcb1(),_0x9285d7=_0x12a9ea&&_0x12a9ea[0x3]||(_0x3baa5c['cssNumber'][_0x250484]?'':'px'),_0x1caa4e=(_0x3baa5c['cssNumber'][_0x250484]||'px'!==_0x9285d7&&+_0x3dbc7d)&&_0x3af941['exec'](_0x3baa5c['css'](_0x51d269,_0x250484));
if(_0x1caa4e&&_0x1caa4e[0x3]!==_0x9285d7){
_0x9285d7=_0x9285d7||_0x1caa4e[0x3];
_0x12a9ea=_0x12a9ea||[];
_0x1caa4e=+_0x3dbc7d||0x1;
do _0x2278a9=_0x2278a9||'.5',_0x1caa4e/=_0x2278a9,_0x3baa5c['style'](_0x51d269,_0x250484,_0x1caa4e+_0x9285d7);
while(_0x2278a9!==(_0x2278a9=_0x59dcb1()/_0x3dbc7d)&&0x1!==_0x2278a9&&--_0x1ba2f8);

}return _0x12a9ea&&(_0x1caa4e=+_0x1caa4e||+_0x3dbc7d||0x0,_0x31302c=_0x12a9ea[0x1]?_0x1caa4e+(_0x12a9ea[0x1]+0x1)*_0x12a9ea[0x2]:+_0x12a9ea[0x2],_0x299cb0&&(_0x299cb0['unit']=_0x9285d7,_0x299cb0['start']=_0x1caa4e,_0x299cb0['end']=_0x31302c)),_0x31302c;

}function _0x1fc534(_0x267d76,_0x24136e){
for(var _0x5b7f4f,_0x903a99,_0x10e968=[],_0x4181b7=0x0,_0x26de46=_0x267d76['length'];
_0x4181b7<_0x26de46;
_0x4181b7++)if(_0x903a99=_0x267d76[_0x4181b7],_0x903a99['style'])if(_0x5b7f4f=_0x903a99['style']['display'],_0x24136e){
if('none'===_0x5b7f4f&&(_0x10e968[_0x4181b7]=_0x16bc1c['get'](_0x903a99,'display')||null,_0x10e968[_0x4181b7]||(_0x903a99['style']['display']='')),''===_0x903a99['style']['display']&&_0x172327(_0x903a99)){
_0x5b7f4f=_0x10e968;
var _0x5259a1=_0x4181b7,_0x36050e,_0x49d43c=void 0x0;
_0x36050e=_0x903a99['ownerDocument'];
var _0x5db376=_0x903a99['nodeName'];
_0x36050e=(_0x903a99=_0x434997[_0x5db376])?_0x903a99:(_0x49d43c=_0x36050e['body']['appendChild'](_0x36050e['createElement'](_0x5db376)),_0x903a99=_0x3baa5c['css'](_0x49d43c,'display'),_0x49d43c['parentNode']['removeChild'](_0x49d43c),'none'===_0x903a99&&(_0x903a99='block'),_0x434997[_0x5db376]=_0x903a99,_0x903a99);
_0x5b7f4f[_0x5259a1]=_0x36050e;

}
}else'none'!==_0x5b7f4f&&(_0x10e968[_0x4181b7]='none',_0x16bc1c['set'](_0x903a99,'display',_0x5b7f4f));
for(_0x4181b7=0x0;
_0x4181b7<_0x26de46;
_0x4181b7++)null!=_0x10e968[_0x4181b7]&&(_0x267d76[_0x4181b7]['style']['display']=_0x10e968[_0x4181b7]);
return _0x267d76;

}function _0x58cb86(_0x1eb670,_0x39b66d){
var _0x417615;
return _0x417615='undefined'!=typeof _0x1eb670['getElementsByTagName']?_0x1eb670['getElementsByTagName'](_0x39b66d||'*'):'undefined'!=typeof _0x1eb670['querySelectorAll']?_0x1eb670['querySelectorAll'](_0x39b66d||'*'):[],void 0x0===_0x39b66d||_0x39b66d&&_0x35ffd8(_0x1eb670,_0x39b66d)?_0x3baa5c['merge']([_0x1eb670],_0x417615):_0x417615;

}function _0x431cb4(_0x296428,_0x55076a){
for(var _0x432c2b=0x0,_0x2897dd=_0x296428['length'];
_0x432c2b<_0x2897dd;
_0x432c2b++)_0x16bc1c['set'](_0x296428[_0x432c2b],'globalEval',!_0x55076a||_0x16bc1c['get'](_0x55076a[_0x432c2b],'globalEval'));

}function _0x4cb40b(_0x257551,_0xa3dbbf,_0x5b17a0,_0x49600f,_0x40f9bd){
for(var _0x28b657,_0x52a1d5,_0x14b49f,_0x50341b,_0x3f4d08=_0xa3dbbf['createDocumentFragment'](),_0x35d886=[],_0x15007c=0x0,_0xd50e3=_0x257551['length'];
_0x15007c<_0xd50e3;
_0x15007c++)if(_0x28b657=_0x257551[_0x15007c],_0x28b657||0x0===_0x28b657)if('object'===_0x3baa5c['type'](_0x28b657))_0x3baa5c['merge'](_0x35d886,_0x28b657['nodeType']?[_0x28b657]:_0x28b657);
else if(_0x2184b8['test'](_0x28b657)){
_0x52a1d5=_0x52a1d5||_0x3f4d08['appendChild'](_0xa3dbbf['createElement']('div'));
_0x14b49f=(_0x1e8733['exec'](_0x28b657)||['',''])[0x1]['toLowerCase']();
_0x14b49f=_0xab2549[_0x14b49f]||_0xab2549['_default'];
_0x52a1d5['innerHTML']=_0x14b49f[0x1]+_0x3baa5c['htmlPrefilter'](_0x28b657)+_0x14b49f[0x2];
for(_0x14b49f=_0x14b49f[0x0];
_0x14b49f--;
)_0x52a1d5=_0x52a1d5['lastChild'];
_0x3baa5c['merge'](_0x35d886,_0x52a1d5['childNodes']);
_0x52a1d5=_0x3f4d08['firstChild'];
_0x52a1d5['textContent']='';

}else _0x35d886['push'](_0xa3dbbf['createTextNode'](_0x28b657));
_0x3f4d08['textContent']='';
for(_0x15007c=0x0;
_0x28b657=_0x35d886[_0x15007c++];
)if(_0x49600f&&-0x1<_0x3baa5c['inArray'](_0x28b657,_0x49600f))_0x40f9bd&&_0x40f9bd['push'](_0x28b657);
else if(_0x50341b=_0x3baa5c['contains'](_0x28b657['ownerDocument'],_0x28b657),_0x52a1d5=_0x58cb86(_0x3f4d08['appendChild'](_0x28b657),'script'),_0x50341b&&_0x431cb4(_0x52a1d5),_0x5b17a0)for(_0x14b49f=0x0;
_0x28b657=_0x52a1d5[_0x14b49f++];
)_0x9b55d6['test'](_0x28b657['type']||'')&&_0x5b17a0['push'](_0x28b657);
return _0x3f4d08;

}function _0x4d2efa(){
return!0x0;

}function _0x10fa76(){
return!0x1;

}function _0x403a4a(){
try{
return _0xa4e4a5['activeElement'];

}catch(_0x144912){

}
}function _0x104ddd(_0x46c8e4,_0x2dc8bf,_0x2d4789,_0x56b09c,_0x55906f,_0x718bdf){
var _0x5bc3db,_0x463748;
if('object'==typeof _0x2dc8bf){
'string'!=typeof _0x2d4789&&(_0x56b09c=_0x56b09c||_0x2d4789,_0x2d4789=void 0x0);
for(_0x463748 in _0x2dc8bf)_0x104ddd(_0x46c8e4,_0x463748,_0x2d4789,_0x56b09c,_0x2dc8bf[_0x463748],_0x718bdf);
return _0x46c8e4;

}if(null==_0x56b09c&&null==_0x55906f?(_0x55906f=_0x2d4789,_0x56b09c=_0x2d4789=void 0x0):null==_0x55906f&&('string'==typeof _0x2d4789?(_0x55906f=_0x56b09c,_0x56b09c=void 0x0):(_0x55906f=_0x56b09c,_0x56b09c=_0x2d4789,_0x2d4789=void 0x0)),!0x1===_0x55906f)_0x55906f=_0x10fa76;
else if(!_0x55906f)return _0x46c8e4;
return 0x1===_0x718bdf&&(_0x5bc3db=_0x55906f,_0x55906f=function(_0x399c7a){
return _0x3baa5c()['off'](_0x399c7a),_0x5bc3db['apply'](this,arguments);

},_0x55906f['guid']=_0x5bc3db['guid']||(_0x5bc3db['guid']=_0x3baa5c['guid']++)),_0x46c8e4['each'](function(){
_0x3baa5c['event']['add'](this,_0x2dc8bf,_0x55906f,_0x56b09c,_0x2d4789);

});

}function _0x4383ec(_0x3b4101,_0x49cc7f){
return _0x35ffd8(_0x3b4101,'table')&&_0x35ffd8(0xb!==_0x49cc7f['nodeType']?_0x49cc7f:_0x49cc7f['firstChild'],'tr')?_0x3baa5c('>tbody',_0x3b4101)[0x0]||_0x3b4101:_0x3b4101;

}function _0x534481(_0x54083d){
return _0x54083d['type']=(null!==_0x54083d['getAttribute']('type'))+'/'+_0x54083d['type'],_0x54083d;

}function _0x556708(_0x337a70){
var _0x1fea78=_0xd9b081['exec'](_0x337a70['type']);
return _0x1fea78?_0x337a70['type']=_0x1fea78[0x1]:_0x337a70['removeAttribute']('type'),_0x337a70;

}function _0x18c72e(_0x583d0b,_0x2b5592){
var _0x1beb2d,_0x5f2585,_0x3530ee,_0x24c918,_0x344d87,_0x46f02c;
if(0x1===_0x2b5592['nodeType']){
if(_0x16bc1c['hasData'](_0x583d0b)&&(_0x1beb2d=_0x16bc1c['access'](_0x583d0b),_0x5f2585=_0x16bc1c['set'](_0x2b5592,_0x1beb2d),_0x46f02c=_0x1beb2d['events']))for(_0x3530ee in(delete _0x5f2585['handle'],_0x5f2585['events']={

},_0x46f02c)){
_0x1beb2d=0x0;
for(_0x5f2585=_0x46f02c[_0x3530ee]['length'];
_0x1beb2d<_0x5f2585;
_0x1beb2d++)_0x3baa5c['event']['add'](_0x2b5592,_0x3530ee,_0x46f02c[_0x3530ee][_0x1beb2d]);

}_0x3201f7['hasData'](_0x583d0b)&&(_0x24c918=_0x3201f7['access'](_0x583d0b),_0x344d87=_0x3baa5c['extend']({

},_0x24c918),_0x3201f7['set'](_0x2b5592,_0x344d87));

}
}function _0xdf39b6(_0x3b9298,_0xceef5d,_0x54561d,_0x33d600){
_0xceef5d=_0x182886['apply']([],_0xceef5d);
var _0x3a875e,_0x339ddb,_0x345ce9,_0x59470d,_0x5ce4dd=0x0,_0x27d014=_0x3b9298['length'],_0x111cc0=_0x27d014-0x1,_0x49aa0b=_0xceef5d[0x0],_0x2b44eb=_0x3baa5c['isFunction'](_0x49aa0b);
if(_0x2b44eb||0x1<_0x27d014&&'string'==typeof _0x49aa0b&&!_0x81862a['checkClone']&&_0x379634['test'](_0x49aa0b))return _0x3b9298['each'](function(_0x212050){
var _0x429048=_0x3b9298['eq'](_0x212050);
_0x2b44eb&&(_0xceef5d[0x0]=_0x49aa0b['call'](this,_0x212050,_0x429048['html']()));
_0xdf39b6(_0x429048,_0xceef5d,_0x54561d,_0x33d600);

});
if(_0x27d014&&(_0x3a875e=_0x4cb40b(_0xceef5d,_0x3b9298[0x0]['ownerDocument'],!0x1,_0x3b9298,_0x33d600),_0x339ddb=_0x3a875e['firstChild'],0x1===_0x3a875e['childNodes']['length']&&(_0x3a875e=_0x339ddb),_0x339ddb||_0x33d600)){
_0x339ddb=_0x3baa5c['map'](_0x58cb86(_0x3a875e,'script'),_0x534481);
for(_0x345ce9=_0x339ddb['length'];
_0x5ce4dd<_0x27d014;
_0x5ce4dd++)_0x59470d=_0x3a875e,_0x5ce4dd!==_0x111cc0&&(_0x59470d=_0x3baa5c['clone'](_0x59470d,!0x0,!0x0),_0x345ce9&&_0x3baa5c['merge'](_0x339ddb,_0x58cb86(_0x59470d,'script'))),_0x54561d['call'](_0x3b9298[_0x5ce4dd],_0x59470d,_0x5ce4dd);
if(_0x345ce9){
_0x3a875e=_0x339ddb[_0x339ddb['length']-0x1]['ownerDocument'];
_0x3baa5c['map'](_0x339ddb,_0x556708);
for(_0x5ce4dd=0x0;
_0x5ce4dd<_0x345ce9;
_0x5ce4dd++)_0x59470d=_0x339ddb[_0x5ce4dd],_0x9b55d6['test'](_0x59470d['type']||'')&&!_0x16bc1c['access'](_0x59470d,'globalEval')&&_0x3baa5c['contains'](_0x3a875e,_0x59470d)&&(_0x59470d['src']?_0x3baa5c['_evalUrl']&&_0x3baa5c['_evalUrl'](_0x59470d['src']):_0x5e03dc(_0x59470d['textContent']['replace'](_0x4ab370,''),_0x3a875e));

}
}return _0x3b9298;

}function _0x29a848(_0x40e58f,_0x5e2099,_0x58152c){
for(var _0x54f576=_0x5e2099?_0x3baa5c['filter'](_0x5e2099,_0x40e58f):_0x40e58f,_0x543383=0x0;
null!=(_0x5e2099=_0x54f576[_0x543383]);
_0x543383++)_0x58152c||0x1!==_0x5e2099['nodeType']||_0x3baa5c['cleanData'](_0x58cb86(_0x5e2099)),_0x5e2099['parentNode']&&(_0x58152c&&_0x3baa5c['contains'](_0x5e2099['ownerDocument'],_0x5e2099)&&_0x431cb4(_0x58cb86(_0x5e2099,'script')),_0x5e2099['parentNode']['removeChild'](_0x5e2099));
return _0x40e58f;

}function _0x214fec(_0x29e0e7,_0x1e12b6,_0x2d8516){
var _0x4f3d88,_0x500ed,_0x2521b7,_0x3e4390,_0x304b3f=_0x29e0e7['style'];
return _0x2d8516=_0x2d8516||_0x4c2d6b(_0x29e0e7),_0x2d8516&&(_0x3e4390=_0x2d8516['getPropertyValue'](_0x1e12b6)||_0x2d8516[_0x1e12b6],''!==_0x3e4390||_0x3baa5c['contains'](_0x29e0e7['ownerDocument'],_0x29e0e7)||(_0x3e4390=_0x3baa5c['style'](_0x29e0e7,_0x1e12b6)),!_0x81862a['pixelMarginRight']()&&_0x53a3db['test'](_0x3e4390)&&_0x41bfcd['test'](_0x1e12b6)&&(_0x4f3d88=_0x304b3f['width'],_0x500ed=_0x304b3f['minWidth'],_0x2521b7=_0x304b3f['maxWidth'],_0x304b3f['minWidth']=_0x304b3f['maxWidth']=_0x304b3f['width']=_0x3e4390,_0x3e4390=_0x2d8516['width'],_0x304b3f['width']=_0x4f3d88,_0x304b3f['minWidth']=_0x500ed,_0x304b3f['maxWidth']=_0x2521b7)),void 0x0!==_0x3e4390?_0x3e4390+'':_0x3e4390;

}function _0x31e2b7(_0x34fd1c,_0x5ab69d){
return{
'get':function(){
return _0x34fd1c()?void delete this['get']:(this['get']=_0x5ab69d)['apply'](this,arguments);

}
};

}function _0xa398f6(_0x2f3aa9){
var _0x3f5815=_0x3baa5c['cssProps'][_0x2f3aa9];
if(!_0x3f5815){
var _0x3f5815=_0x3baa5c['cssProps'],_0x3c94b2;
_0x37f976:if(_0x3c94b2=_0x2f3aa9,!(_0x3c94b2 in _0xc3ed33)){
for(var _0x244063=_0x3c94b2[0x0]['toUpperCase']()+_0x3c94b2['slice'](0x1),_0x5157af=_0x102fd1['length'];
_0x5157af--;
)if(_0x3c94b2=_0x102fd1[_0x5157af]+_0x244063,_0x3c94b2 in _0xc3ed33)break _0x37f976;
_0x3c94b2=void 0x0;

}_0x3f5815=_0x3f5815[_0x2f3aa9]=_0x3c94b2||_0x2f3aa9;

}return _0x3f5815;

}function _0x4a90bb(_0x35e31c,_0x2b58d6,_0x924409){
return(_0x35e31c=_0x3af941['exec'](_0x2b58d6))?Math['max'](0x0,_0x35e31c[0x2]-(_0x924409||0x0))+(_0x35e31c[0x3]||'px'):_0x2b58d6;

}function _0x4b9b7b(_0x341854,_0x1b7ee3,_0x52e3f2,_0x26a32f,_0x10ff83){
var _0x561a67=0x0;
for(_0x1b7ee3=_0x52e3f2===(_0x26a32f?'border':'content')?0x4:'width'===_0x1b7ee3?0x1:0x0;
0x4>_0x1b7ee3;
_0x1b7ee3+=0x2)'margin'===_0x52e3f2&&(_0x561a67+=_0x3baa5c['css'](_0x341854,_0x52e3f2+_0xaf9c60[_0x1b7ee3],!0x0,_0x10ff83)),_0x26a32f?('content'===_0x52e3f2&&(_0x561a67-=_0x3baa5c['css'](_0x341854,'padding'+_0xaf9c60[_0x1b7ee3],!0x0,_0x10ff83)),'margin'!==_0x52e3f2&&(_0x561a67-=_0x3baa5c['css'](_0x341854,'border'+_0xaf9c60[_0x1b7ee3]+'Width',!0x0,_0x10ff83))):(_0x561a67+=_0x3baa5c['css'](_0x341854,'padding'+_0xaf9c60[_0x1b7ee3],!0x0,_0x10ff83),'padding'!==_0x52e3f2&&(_0x561a67+=_0x3baa5c['css'](_0x341854,'border'+_0xaf9c60[_0x1b7ee3]+'Width',!0x0,_0x10ff83)));
return _0x561a67;

}function _0x2e790b(_0x22c03e,_0xaff9a1,_0xfbd259){
var _0x547032,_0x4806d6=_0x4c2d6b(_0x22c03e),_0x172550=_0x214fec(_0x22c03e,_0xaff9a1,_0x4806d6),_0x5ca356='border-box'===_0x3baa5c['css'](_0x22c03e,'boxSizing',!0x1,_0x4806d6);
return _0x53a3db['test'](_0x172550)?_0x172550:(_0x547032=_0x5ca356&&(_0x81862a['boxSizingReliable']()||_0x172550===_0x22c03e['style'][_0xaff9a1]),'auto'===_0x172550&&(_0x172550=_0x22c03e['offset'+_0xaff9a1[0x0]['toUpperCase']()+_0xaff9a1['slice'](0x1)]),_0x172550=parseFloat(_0x172550)||0x0,_0x172550+_0x4b9b7b(_0x22c03e,_0xaff9a1,_0xfbd259||(_0x5ca356?'border':'content'),_0x547032,_0x4806d6)+'px');

}function _0x2eaf6e(_0xc95055,_0x234ae3,_0x24e121,_0x487031,_0x13d1f4){
return new _0x2eaf6e['prototype']['init'](_0xc95055,_0x234ae3,_0x24e121,_0x487031,_0x13d1f4);

}function _0x2ccb63(){
_0x44db4c&&(!0x1===_0xa4e4a5['hidden']&&_0x50b805['requestAnimationFrame']?_0x50b805['requestAnimationFrame'](_0x2ccb63):_0x50b805['setTimeout'](_0x2ccb63,_0x3baa5c['fx']['interval']),_0x3baa5c['fx']['tick']());

}function _0x583d3c(){
return _0x50b805['setTimeout'](function(){
_0x75db51=void 0x0;

}),_0x75db51=_0x3baa5c['now']();

}function _0x15d0ac(_0x14fdce,_0x5c2c8d){
var _0x43c40e,_0x4a73c0=0x0,_0x48f390={
'height':_0x14fdce
};
for(_0x5c2c8d=_0x5c2c8d?0x1:0x0;
0x4>_0x4a73c0;
_0x4a73c0+=0x2-_0x5c2c8d)_0x43c40e=_0xaf9c60[_0x4a73c0],_0x48f390['margin'+_0x43c40e]=_0x48f390['padding'+_0x43c40e]=_0x14fdce;
return _0x5c2c8d&&(_0x48f390['opacity']=_0x48f390['width']=_0x14fdce),_0x48f390;

}function _0x46bf33(_0xf59a83,_0x5d1855,_0x3c6b83){
for(var _0x322010,_0x21ff80=(_0x10ccbe['tweeners'][_0x5d1855]||[])['concat'](_0x10ccbe['tweeners']['*']),_0x562c80=0x0,_0x5bc8b5=_0x21ff80['length'];
_0x562c80<_0x5bc8b5;
_0x562c80++)if(_0x322010=_0x21ff80[_0x562c80]['call'](_0x3c6b83,_0x5d1855,_0xf59a83))return _0x322010;

}function _0x10ccbe(_0x7c2f1f,_0xd6a5b,_0x17faef){
var _0x372964,_0x3f343b,_0x3803ce=0x0,_0xe4d6c8=_0x10ccbe['prefilters']['length'],_0xcc0bee=_0x3baa5c['Deferred']()['always'](function(){
delete _0x5a2fdb['elem'];

}),_0x5a2fdb=function(){
if(_0x3f343b)return!0x1;
for(var _0x229952=_0x75db51||_0x583d3c(),_0x229952=Math['max'](0x0,_0x35086f['startTime']+_0x35086f['duration']-_0x229952),_0x44ab61=0x1-(_0x229952/_0x35086f['duration']||0x0),_0x48900a=0x0,_0x45c9d4=_0x35086f['tweens']['length'];
_0x48900a<_0x45c9d4;
_0x48900a++)_0x35086f['tweens'][_0x48900a]['run'](_0x44ab61);
return _0xcc0bee['notifyWith'](_0x7c2f1f,[_0x35086f,_0x44ab61,_0x229952]),0x1>_0x44ab61&&_0x45c9d4?_0x229952:(_0x45c9d4||_0xcc0bee['notifyWith'](_0x7c2f1f,[_0x35086f,0x1,0x0]),_0xcc0bee['resolveWith'](_0x7c2f1f,[_0x35086f]),!0x1);

},_0x35086f=_0xcc0bee['promise']({
'elem':_0x7c2f1f,'props':_0x3baa5c['extend']({

},_0xd6a5b),'opts':_0x3baa5c['extend'](!0x0,{
'specialEasing':{

},'easing':_0x3baa5c['easing']['_default']
},_0x17faef),'originalProperties':_0xd6a5b,'originalOptions':_0x17faef,'startTime':_0x75db51||_0x583d3c(),'duration':_0x17faef['duration'],'tweens':[],'createTween':function(_0xdc2ba9,_0x586e73){
var _0x491e79=_0x3baa5c['Tween'](_0x7c2f1f,_0x35086f['opts'],_0xdc2ba9,_0x586e73,_0x35086f['opts']['specialEasing'][_0xdc2ba9]||_0x35086f['opts']['easing']);
return _0x35086f['tweens']['push'](_0x491e79),_0x491e79;

},'stop':function(_0x38d3cd){
var _0x425f76=0x0,_0x1af682=_0x38d3cd?_0x35086f['tweens']['length']:0x0;
if(_0x3f343b)return this;
for(_0x3f343b=!0x0;
_0x425f76<_0x1af682;
_0x425f76++)_0x35086f['tweens'][_0x425f76]['run'](0x1);
return _0x38d3cd?(_0xcc0bee['notifyWith'](_0x7c2f1f,[_0x35086f,0x1,0x0]),_0xcc0bee['resolveWith'](_0x7c2f1f,[_0x35086f,_0x38d3cd])):_0xcc0bee['rejectWith'](_0x7c2f1f,[_0x35086f,_0x38d3cd]),this;

}
});
_0xd6a5b=_0x35086f['props'];
_0x17faef=_0x35086f['opts']['specialEasing'];
var _0x5dd20d,_0x3d44b9,_0x5226de,_0x57a3ef;
for(_0x372964 in _0xd6a5b)if(_0x5dd20d=_0x3baa5c['camelCase'](_0x372964),_0x3d44b9=_0x17faef[_0x5dd20d],_0x5226de=_0xd6a5b[_0x372964],Array['isArray'](_0x5226de)&&(_0x3d44b9=_0x5226de[0x1],_0x5226de=_0xd6a5b[_0x372964]=_0x5226de[0x0]),_0x372964!==_0x5dd20d&&(_0xd6a5b[_0x5dd20d]=_0x5226de,delete _0xd6a5b[_0x372964]),_0x57a3ef=_0x3baa5c['cssHooks'][_0x5dd20d],_0x57a3ef&&'expand'in _0x57a3ef)for(_0x372964 in(_0x5226de=_0x57a3ef['expand'](_0x5226de),delete _0xd6a5b[_0x5dd20d],_0x5226de))_0x372964 in _0xd6a5b||(_0xd6a5b[_0x372964]=_0x5226de[_0x372964],_0x17faef[_0x372964]=_0x3d44b9);
else _0x17faef[_0x5dd20d]=_0x3d44b9;
for(;
_0x3803ce<_0xe4d6c8;
_0x3803ce++)if(_0x372964=_0x10ccbe['prefilters'][_0x3803ce]['call'](_0x35086f,_0x7c2f1f,_0xd6a5b,_0x35086f['opts']))return _0x3baa5c['isFunction'](_0x372964['stop'])&&(_0x3baa5c['_queueHooks'](_0x35086f['elem'],_0x35086f['opts']['queue'])['stop']=_0x3baa5c['proxy'](_0x372964['stop'],_0x372964)),_0x372964;
return _0x3baa5c['map'](_0xd6a5b,_0x46bf33,_0x35086f),_0x3baa5c['isFunction'](_0x35086f['opts']['start'])&&_0x35086f['opts']['start']['call'](_0x7c2f1f,_0x35086f),_0x35086f['progress'](_0x35086f['opts']['progress'])['done'](_0x35086f['opts']['done'],_0x35086f['opts']['complete'])['fail'](_0x35086f['opts']['fail'])['always'](_0x35086f['opts']['always']),_0x3baa5c['fx']['timer'](_0x3baa5c['extend'](_0x5a2fdb,{
'elem':_0x7c2f1f,'anim':_0x35086f,'queue':_0x35086f['opts']['queue']
})),_0x35086f;

}function _0x5bccd0(_0x617a8b){
return(_0x617a8b['match'](_0x1e6c18)||[])['join']('\x20');

}function _0x343b0c(_0x1b02e8){
return _0x1b02e8['getAttribute']&&_0x1b02e8['getAttribute']('class')||'';

}function _0x234119(_0x2cf8ae,_0x598991,_0x9a509c,_0x2bd8b2){
var _0x2e132e;
if(Array['isArray'](_0x598991))_0x3baa5c['each'](_0x598991,function(_0x49f62e,_0x1b22be){
_0x9a509c||_0x41dd0e['test'](_0x2cf8ae)?_0x2bd8b2(_0x2cf8ae,_0x1b22be):_0x234119(_0x2cf8ae+'['+('object'==typeof _0x1b22be&&null!=_0x1b22be?_0x49f62e:'')+']',_0x1b22be,_0x9a509c,_0x2bd8b2);

});
else if(_0x9a509c||'object'!==_0x3baa5c['type'](_0x598991))_0x2bd8b2(_0x2cf8ae,_0x598991);
else for(_0x2e132e in _0x598991)_0x234119(_0x2cf8ae+'['+_0x2e132e+']',_0x598991[_0x2e132e],_0x9a509c,_0x2bd8b2);

}function _0x4e17cb(_0xa9d247){
return function(_0x54c743,_0x31656e){
'string'!=typeof _0x54c743&&(_0x31656e=_0x54c743,_0x54c743='*');
var _0x1ed16c,_0x4bb247=0x0,_0x5a315a=_0x54c743['toLowerCase']()['match'](_0x1e6c18)||[];
if(_0x3baa5c['isFunction'](_0x31656e))for(;
_0x1ed16c=_0x5a315a[_0x4bb247++];
)'+'===_0x1ed16c[0x0]?(_0x1ed16c=_0x1ed16c['slice'](0x1)||'*',(_0xa9d247[_0x1ed16c]=_0xa9d247[_0x1ed16c]||[])['unshift'](_0x31656e)):(_0xa9d247[_0x1ed16c]=_0xa9d247[_0x1ed16c]||[])['push'](_0x31656e);

};

}function _0x54715c(_0x237075,_0x4188c1,_0x3949fb,_0xba646d){
function _0x4038c7(_0x539993){
var _0xce1232;
return _0x304ddb[_0x539993]=!0x0,_0x3baa5c['each'](_0x237075[_0x539993]||[],function(_0x2685ec,_0x457d51){
var _0x4e6a70=_0x457d51(_0x4188c1,_0x3949fb,_0xba646d);
return'string'!=typeof _0x4e6a70||_0x45fb38||_0x304ddb[_0x4e6a70]?_0x45fb38?!(_0xce1232=_0x4e6a70):void 0x0:(_0x4188c1['dataTypes']['unshift'](_0x4e6a70),_0x4038c7(_0x4e6a70),!0x1);

}),_0xce1232;

}var _0x304ddb={

},_0x45fb38=_0x237075===_0x1e936f;
return _0x4038c7(_0x4188c1['dataTypes'][0x0])||!_0x304ddb['*']&&_0x4038c7('*');

}function _0x1d6b7a(_0x621b52,_0x30aaca){
var _0x570c7c,_0x44bdb0,_0x379166=_0x3baa5c['ajaxSettings']['flatOptions']||{

};
for(_0x570c7c in _0x30aaca)void 0x0!==_0x30aaca[_0x570c7c]&&((_0x379166[_0x570c7c]?_0x621b52:_0x44bdb0||(_0x44bdb0={

}))[_0x570c7c]=_0x30aaca[_0x570c7c]);
return _0x44bdb0&&_0x3baa5c['extend'](!0x0,_0x621b52,_0x44bdb0),_0x621b52;

}var _0x5dadfc=[],_0xa4e4a5=_0x50b805['document'],_0x2b2543=Object['getPrototypeOf'],_0x5ec49f=_0x5dadfc['slice'],_0x182886=_0x5dadfc['concat'],_0x36e121=_0x5dadfc['push'],_0x2df639=_0x5dadfc['indexOf'],_0x18eb53={

},_0x5ca76a=_0x18eb53['toString'],_0x3b0072=_0x18eb53['hasOwnProperty'],_0xa163db=_0x3b0072['toString'],_0xb4f20f=_0xa163db['call'](Object),_0x81862a={

},_0x3baa5c=function(_0x266c52,_0x5a5d0a){
return new _0x3baa5c['fn']['init'](_0x266c52,_0x5a5d0a);

},_0x340474=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x2c7939=/^-ms-/,_0x9586a=/-([a-z])/g,_0x351268=function(_0x4a5e87,_0x6956a2){
return _0x6956a2['toUpperCase']();

};
_0x3baa5c['fn']=_0x3baa5c['prototype']={
'jquery':'3.2.1','constructor':_0x3baa5c,'length':0x0,'toArray':function(){
return _0x5ec49f['call'](this);

},'get':function(_0x1dcf23){
return null==_0x1dcf23?_0x5ec49f['call'](this):0x0>_0x1dcf23?this[_0x1dcf23+this['length']]:this[_0x1dcf23];

},'pushStack':function(_0xcd4d2){
_0xcd4d2=_0x3baa5c['merge'](this['constructor'](),_0xcd4d2);
return _0xcd4d2['prevObject']=this,_0xcd4d2;

},'each':function(_0x365cdc){
return _0x3baa5c['each'](this,_0x365cdc);

},'map':function(_0x163a00){
return this['pushStack'](_0x3baa5c['map'](this,function(_0x3c2a46,_0x843cf0){
return _0x163a00['call'](_0x3c2a46,_0x843cf0,_0x3c2a46);

}));

},'slice':function(){
return this['pushStack'](_0x5ec49f['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x1892c){
var _0x394f03=this['length'];
_0x1892c=+_0x1892c+(0x0>_0x1892c?_0x394f03:0x0);
return this['pushStack'](0x0<=_0x1892c&&_0x1892c<_0x394f03?[this[_0x1892c]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x36e121,'sort':_0x5dadfc['sort'],'splice':_0x5dadfc['splice']
};
_0x3baa5c['extend']=_0x3baa5c['fn']['extend']=function(){
var _0x5d6e25,_0x55a406,_0x2a79bb,_0x19072a,_0x3bd4df,_0x387e1e,_0x341cb6=arguments[0x0]||{

},_0x4719bf=0x1,_0x274e76=arguments['length'],_0x477ca7=!0x1;
'boolean'==typeof _0x341cb6&&(_0x477ca7=_0x341cb6,_0x341cb6=arguments[_0x4719bf]||{

},_0x4719bf++);
'object'==typeof _0x341cb6||_0x3baa5c['isFunction'](_0x341cb6)||(_0x341cb6={

});
for(_0x4719bf===_0x274e76&&(_0x341cb6=this,_0x4719bf--);
_0x4719bf<_0x274e76;
_0x4719bf++)if(null!=(_0x5d6e25=arguments[_0x4719bf]))for(_0x55a406 in _0x5d6e25)_0x2a79bb=_0x341cb6[_0x55a406],_0x19072a=_0x5d6e25[_0x55a406],_0x341cb6!==_0x19072a&&(_0x477ca7&&_0x19072a&&(_0x3baa5c['isPlainObject'](_0x19072a)||(_0x3bd4df=Array['isArray'](_0x19072a)))?(_0x3bd4df?(_0x3bd4df=!0x1,_0x387e1e=_0x2a79bb&&Array['isArray'](_0x2a79bb)?_0x2a79bb:[]):_0x387e1e=_0x2a79bb&&_0x3baa5c['isPlainObject'](_0x2a79bb)?_0x2a79bb:{

},_0x341cb6[_0x55a406]=_0x3baa5c['extend'](_0x477ca7,_0x387e1e,_0x19072a)):void 0x0!==_0x19072a&&(_0x341cb6[_0x55a406]=_0x19072a));
return _0x341cb6;

};
_0x3baa5c['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x2092b2){
throw Error(_0x2092b2);

},'noop':function(){

},'isFunction':function(_0x14a2d0){
return'function'===_0x3baa5c['type'](_0x14a2d0);

},'isWindow':function(_0x3ca8e0){
return null!=_0x3ca8e0&&_0x3ca8e0===_0x3ca8e0['window'];

},'isNumeric':function(_0x127adc){
var _0x57ccee=_0x3baa5c['type'](_0x127adc);
return('number'===_0x57ccee||'string'===_0x57ccee)&&!isNaN(_0x127adc-parseFloat(_0x127adc));

},'isPlainObject':function(_0x59a3ac){
var _0x255920,_0x3a433a;
return!(!_0x59a3ac||'[object\x20Object]'!==_0x5ca76a['call'](_0x59a3ac))&&(!(_0x255920=_0x2b2543(_0x59a3ac))||(_0x3a433a=_0x3b0072['call'](_0x255920,'constructor')&&_0x255920['constructor'],'function'==typeof _0x3a433a&&_0xa163db['call'](_0x3a433a)===_0xb4f20f));

},'isEmptyObject':function(_0xb311d1){
for(var _0x75edae in _0xb311d1)return!0x1;
return!0x0;

},'type':function(_0x27d0f7){
return null==_0x27d0f7?_0x27d0f7+'':'object'==typeof _0x27d0f7||'function'==typeof _0x27d0f7?_0x18eb53[_0x5ca76a['call'](_0x27d0f7)]||'object':typeof _0x27d0f7;

},'globalEval':function(_0x442395){
_0x5e03dc(_0x442395);

},'camelCase':function(_0x27252a){
return _0x27252a['replace'](_0x2c7939,'ms-')['replace'](_0x9586a,_0x351268);

},'each':function(_0x51c3d9,_0x34e8b8){
var _0x24f690,_0x443ced=0x0;
if(_0x221b50(_0x51c3d9))for(_0x24f690=_0x51c3d9['length'];
_0x443ced<_0x24f690&&!0x1!==_0x34e8b8['call'](_0x51c3d9[_0x443ced],_0x443ced,_0x51c3d9[_0x443ced]);
_0x443ced++);
else for(_0x443ced in _0x51c3d9)if(!0x1===_0x34e8b8['call'](_0x51c3d9[_0x443ced],_0x443ced,_0x51c3d9[_0x443ced]))break;
return _0x51c3d9;

},'trim':function(_0x202591){
return null==_0x202591?'':(_0x202591+'')['replace'](_0x340474,'');

},'makeArray':function(_0x2c36d9,_0x2f4cfc){
var _0x576b04=_0x2f4cfc||[];
return null!=_0x2c36d9&&(_0x221b50(Object(_0x2c36d9))?_0x3baa5c['merge'](_0x576b04,'string'==typeof _0x2c36d9?[_0x2c36d9]:_0x2c36d9):_0x36e121['call'](_0x576b04,_0x2c36d9)),_0x576b04;

},'inArray':function(_0x308b0e,_0x5c82d0,_0x75ad93){
return null==_0x5c82d0?-0x1:_0x2df639['call'](_0x5c82d0,_0x308b0e,_0x75ad93);

},'merge':function(_0x3f29d3,_0x5c2f98){
for(var _0x40d914=+_0x5c2f98['length'],_0x190c95=0x0,_0x14eeab=_0x3f29d3['length'];
_0x190c95<_0x40d914;
_0x190c95++)_0x3f29d3[_0x14eeab++]=_0x5c2f98[_0x190c95];
return _0x3f29d3['length']=_0x14eeab,_0x3f29d3;

},'grep':function(_0x4477d0,_0xccf993,_0x243e63){
for(var _0x453ce0=[],_0x12a504=0x0,_0x34f00b=_0x4477d0['length'],_0x6a6044=!_0x243e63;
_0x12a504<_0x34f00b;
_0x12a504++)_0x243e63=!_0xccf993(_0x4477d0[_0x12a504],_0x12a504),_0x243e63!==_0x6a6044&&_0x453ce0['push'](_0x4477d0[_0x12a504]);
return _0x453ce0;

},'map':function(_0x26d1e0,_0x3ccdd4,_0x163d30){
var _0x5dbb82,_0x3cfbe6,_0x2553ca=0x0,_0x228087=[];
if(_0x221b50(_0x26d1e0))for(_0x5dbb82=_0x26d1e0['length'];
_0x2553ca<_0x5dbb82;
_0x2553ca++)_0x3cfbe6=_0x3ccdd4(_0x26d1e0[_0x2553ca],_0x2553ca,_0x163d30),null!=_0x3cfbe6&&_0x228087['push'](_0x3cfbe6);
else for(_0x2553ca in _0x26d1e0)_0x3cfbe6=_0x3ccdd4(_0x26d1e0[_0x2553ca],_0x2553ca,_0x163d30),null!=_0x3cfbe6&&_0x228087['push'](_0x3cfbe6);
return _0x182886['apply']([],_0x228087);

},'guid':0x1,'proxy':function(_0x2f8cf9,_0x463311){
var _0x11bca4,_0x3d3a8f,_0x3e9ef2;
if('string'==typeof _0x463311&&(_0x11bca4=_0x2f8cf9[_0x463311],_0x463311=_0x2f8cf9,_0x2f8cf9=_0x11bca4),_0x3baa5c['isFunction'](_0x2f8cf9))return _0x3d3a8f=_0x5ec49f['call'](arguments,0x2),_0x3e9ef2=function(){
return _0x2f8cf9['apply'](_0x463311||this,_0x3d3a8f['concat'](_0x5ec49f['call'](arguments)));

},_0x3e9ef2['guid']=_0x2f8cf9['guid']=_0x2f8cf9['guid']||_0x3baa5c['guid']++,_0x3e9ef2;

},'now':Date['now'],'support':_0x81862a
});
'function'==typeof Symbol&&(_0x3baa5c['fn'][Symbol['iterator']]=_0x5dadfc[Symbol['iterator']]);
_0x3baa5c['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x24103b,_0x2b7395){
_0x18eb53['[object\x20'+_0x2b7395+']']=_0x2b7395['toLowerCase']();

});
var _0x31ec79,_0x522ea1=_0x50b805,_0x319c02=function(_0x2719a1,_0x32a171,_0x4157a3,_0x502607){
var _0xb4802d,_0x761f99,_0x43c97f,_0x47510f,_0x4fd69e,_0x2f260a=_0x32a171&&_0x32a171['ownerDocument'],_0xff6ae5=_0x32a171?_0x32a171['nodeType']:0x9;
if(_0x4157a3=_0x4157a3||[],'string'!=typeof _0x2719a1||!_0x2719a1||0x1!==_0xff6ae5&&0x9!==_0xff6ae5&&0xb!==_0xff6ae5)return _0x4157a3;
if(!_0x502607&&((_0x32a171?_0x32a171['ownerDocument']||_0x32a171:_0x1123c)!==_0x27c248&&_0x4a29c1(_0x32a171),_0x32a171=_0x32a171||_0x27c248,_0x56069c)){
if(0xb!==_0xff6ae5&&(_0x47510f=_0x29925f['exec'](_0x2719a1)))if(_0xb4802d=_0x47510f[0x1])if(0x9===_0xff6ae5){
if(!(_0x761f99=_0x32a171['getElementById'](_0xb4802d)))return _0x4157a3;
if(_0x761f99['id']===_0xb4802d)return _0x4157a3['push'](_0x761f99),_0x4157a3;

}else{
if(_0x2f260a&&(_0x761f99=_0x2f260a['getElementById'](_0xb4802d))&&_0x1f5f6a(_0x32a171,_0x761f99)&&_0x761f99['id']===_0xb4802d)return _0x4157a3['push'](_0x761f99),_0x4157a3;

}else{
if(_0x47510f[0x2])return _0x53bf06['apply'](_0x4157a3,_0x32a171['getElementsByTagName'](_0x2719a1)),_0x4157a3;
if((_0xb4802d=_0x47510f[0x3])&&_0x1b52a4['getElementsByClassName']&&_0x32a171['getElementsByClassName'])return _0x53bf06['apply'](_0x4157a3,_0x32a171['getElementsByClassName'](_0xb4802d)),_0x4157a3;

}if(_0x1b52a4['qsa']&&!_0xe5d6ae[_0x2719a1+'\x20']&&(!_0x8541bf||!_0x8541bf['test'](_0x2719a1))){
if(0x1!==_0xff6ae5)_0x2f260a=_0x32a171,_0x4fd69e=_0x2719a1;
else if('object'!==_0x32a171['nodeName']['toLowerCase']()){
(_0x43c97f=_0x32a171['getAttribute']('id'))?_0x43c97f=_0x43c97f['replace'](_0x2c46d9,_0x1803ec):_0x32a171['setAttribute']('id',_0x43c97f=_0x1acd4d);
_0x761f99=_0x3be590(_0x2719a1);
for(_0xb4802d=_0x761f99['length'];
_0xb4802d--;
)_0x761f99[_0xb4802d]='#'+_0x43c97f+'\x20'+_0x96f55f(_0x761f99[_0xb4802d]);
_0x4fd69e=_0x761f99['join'](',');
_0x2f260a=_0x1a9280['test'](_0x2719a1)&&_0x8cc2d2(_0x32a171['parentNode'])||_0x32a171;

}if(_0x4fd69e)try{
return _0x53bf06['apply'](_0x4157a3,_0x2f260a['querySelectorAll'](_0x4fd69e)),_0x4157a3;

}catch(_0x462183){

}finally{
_0x43c97f===_0x1acd4d&&_0x32a171['removeAttribute']('id');

}
}
}return _0x4db81e(_0x2719a1['replace'](_0x104e1e,'$1'),_0x32a171,_0x4157a3,_0x502607);

},_0x3cf86b=function(){
function _0x1a6b2c(_0x2cd579,_0x42d3d6){
return _0x4a38ac['push'](_0x2cd579+'\x20')>_0x23ee2f['cacheLength']&&delete _0x1a6b2c[_0x4a38ac['shift']()],_0x1a6b2c[_0x2cd579+'\x20']=_0x42d3d6;

}var _0x4a38ac=[];
return _0x1a6b2c;

},_0x366fa8=function(_0x12ee77){
return _0x12ee77[_0x1acd4d]=!0x0,_0x12ee77;

},_0x1640ae=function(_0x48f910){
var _0x48d515=_0x27c248['createElement']('fieldset');
try{
return!!_0x48f910(_0x48d515);

}catch(_0x2ec4fc){
return!0x1;

}finally{
_0x48d515['parentNode']&&_0x48d515['parentNode']['removeChild'](_0x48d515);

}
},_0x5429ff=function(_0x3d4b6d,_0x1e2511){
for(var _0x4cda6a=_0x3d4b6d['split']('|'),_0xdbc237=_0x4cda6a['length'];
_0xdbc237--;
)_0x23ee2f['attrHandle'][_0x4cda6a[_0xdbc237]]=_0x1e2511;

},_0x1ea7ec=function(_0x3f38e7,_0x38029d){
var _0x16f4ea=_0x38029d&&_0x3f38e7,_0x19548c=_0x16f4ea&&0x1===_0x3f38e7['nodeType']&&0x1===_0x38029d['nodeType']&&_0x3f38e7['sourceIndex']-_0x38029d['sourceIndex'];
if(_0x19548c)return _0x19548c;
if(_0x16f4ea)for(;
_0x16f4ea=_0x16f4ea['nextSibling'];
)if(_0x16f4ea===_0x38029d)return-0x1;
return _0x3f38e7?0x1:-0x1;

},_0x4a1f4f=function(_0x62da5c){
return function(_0x4d4b96){
return'input'===_0x4d4b96['nodeName']['toLowerCase']()&&_0x4d4b96['type']===_0x62da5c;

};

},_0xf36ca9=function(_0xad37b){
return function(_0x28f87d){
var _0x401603=_0x28f87d['nodeName']['toLowerCase']();
return('input'===_0x401603||'button'===_0x401603)&&_0x28f87d['type']===_0xad37b;

};

},_0x1f892c=function(_0x3db042){
return function(_0x457ccd){
return'form'in _0x457ccd?_0x457ccd['parentNode']&&!0x1===_0x457ccd['disabled']?'label'in _0x457ccd?'label'in _0x457ccd['parentNode']?_0x457ccd['parentNode']['disabled']===_0x3db042:_0x457ccd['disabled']===_0x3db042:_0x457ccd['isDisabled']===_0x3db042||_0x457ccd['isDisabled']!==!_0x3db042&&_0x1b8b8e(_0x457ccd)===_0x3db042:_0x457ccd['disabled']===_0x3db042:'label'in _0x457ccd&&_0x457ccd['disabled']===_0x3db042;

};

},_0x1f582c=function(_0x37ac78){
return _0x366fa8(function(_0x2b8c5d){
return _0x2b8c5d=+_0x2b8c5d,_0x366fa8(function(_0x229bdd,_0x2dda69){
for(var _0x41dcbb,_0x439521=_0x37ac78([],_0x229bdd['length'],_0x2b8c5d),_0x3791fb=_0x439521['length'];
_0x3791fb--;
)_0x229bdd[_0x41dcbb=_0x439521[_0x3791fb]]&&(_0x229bdd[_0x41dcbb]=!(_0x2dda69[_0x41dcbb]=_0x229bdd[_0x41dcbb]));

});

});

},_0x8cc2d2=function(_0x2ea3f4){
return _0x2ea3f4&&'undefined'!=typeof _0x2ea3f4['getElementsByTagName']&&_0x2ea3f4;

},_0x24980a=function(){

},_0x96f55f=function(_0x38b2ed){
for(var _0x505560=0x0,_0x3a6ce2=_0x38b2ed['length'],_0x1bf3ea='';
_0x505560<_0x3a6ce2;
_0x505560++)_0x1bf3ea+=_0x38b2ed[_0x505560]['value'];
return _0x1bf3ea;

},_0x4c3e50=function(_0x217c80,_0x92020a,_0x1ebbf8){
var _0x1821f5=_0x92020a['dir'],_0x3b900c=_0x92020a['next'],_0x396db6=_0x3b900c||_0x1821f5,_0x4b1134=_0x1ebbf8&&'parentNode'===_0x396db6,_0x48437c=_0x5cd754++;
return _0x92020a['first']?function(_0xcfd40c,_0x463900,_0xd79ec1){
for(;
_0xcfd40c=_0xcfd40c[_0x1821f5];
)if(0x1===_0xcfd40c['nodeType']||_0x4b1134)return _0x217c80(_0xcfd40c,_0x463900,_0xd79ec1);
return!0x1;

}:function(_0x2fd55e,_0x3ee80b,_0x27082a){
var _0x5615be,_0x1aebf8,_0x1f4b52,_0x4c5016=[_0xdf5863,_0x48437c];
if(_0x27082a)for(;
_0x2fd55e=_0x2fd55e[_0x1821f5];
){
if((0x1===_0x2fd55e['nodeType']||_0x4b1134)&&_0x217c80(_0x2fd55e,_0x3ee80b,_0x27082a))return!0x0;

}else for(;
_0x2fd55e=_0x2fd55e[_0x1821f5];
)if(0x1===_0x2fd55e['nodeType']||_0x4b1134)if(_0x1f4b52=_0x2fd55e[_0x1acd4d]||(_0x2fd55e[_0x1acd4d]={

}),_0x1aebf8=_0x1f4b52[_0x2fd55e['uniqueID']]||(_0x1f4b52[_0x2fd55e['uniqueID']]={

}),_0x3b900c&&_0x3b900c===_0x2fd55e['nodeName']['toLowerCase']())_0x2fd55e=_0x2fd55e[_0x1821f5]||_0x2fd55e;
else{
if((_0x5615be=_0x1aebf8[_0x396db6])&&_0x5615be[0x0]===_0xdf5863&&_0x5615be[0x1]===_0x48437c)return _0x4c5016[0x2]=_0x5615be[0x2];
if(_0x1aebf8[_0x396db6]=_0x4c5016,_0x4c5016[0x2]=_0x217c80(_0x2fd55e,_0x3ee80b,_0x27082a))return!0x0;

}return!0x1;

};

},_0x2a9466=function(_0x44aaaa){
return 0x1<_0x44aaaa['length']?function(_0xdaa02d,_0x5627c0,_0x7e922b){
for(var _0x3e9f1=_0x44aaaa['length'];
_0x3e9f1--;
)if(!_0x44aaaa[_0x3e9f1](_0xdaa02d,_0x5627c0,_0x7e922b))return!0x1;
return!0x0;

}:_0x44aaaa[0x0];

},_0x3e4e1a=function(_0x136313,_0x4bb5a8,_0x30c346,_0x43be8b,_0x410f50){
for(var _0x439cdb,_0xabccae=[],_0x30e368=0x0,_0x7ee097=_0x136313['length'],_0x2caae4=null!=_0x4bb5a8;
_0x30e368<_0x7ee097;
_0x30e368++)(_0x439cdb=_0x136313[_0x30e368])&&(_0x30c346&&!_0x30c346(_0x439cdb,_0x43be8b,_0x410f50)||(_0xabccae['push'](_0x439cdb),_0x2caae4&&_0x4bb5a8['push'](_0x30e368)));
return _0xabccae;

},_0x4f4a81=function(_0x3bed49,_0x2d5236,_0x26c5db,_0x227850,_0x3bbd6e,_0x4d5a50){
return _0x227850&&!_0x227850[_0x1acd4d]&&(_0x227850=_0x4f4a81(_0x227850)),_0x3bbd6e&&!_0x3bbd6e[_0x1acd4d]&&(_0x3bbd6e=_0x4f4a81(_0x3bbd6e,_0x4d5a50)),_0x366fa8(function(_0x25cc46,_0x183d5b,_0x3b403a,_0x2567ed){
var _0x3fd04f,_0x450979,_0x2f56fc=[],_0x108ae9=[],_0x2948df=_0x183d5b['length'],_0x120b2b;
if(!(_0x120b2b=_0x25cc46)){
_0x120b2b=_0x2d5236||'*';
for(var _0x11b255=_0x3b403a['nodeType']?[_0x3b403a]:_0x3b403a,_0xfef7b0=[],_0x1a58dc=0x0,_0x2a0f5c=_0x11b255['length'];
_0x1a58dc<_0x2a0f5c;
_0x1a58dc++)_0x319c02(_0x120b2b,_0x11b255[_0x1a58dc],_0xfef7b0);
_0x120b2b=_0xfef7b0;

}_0x120b2b=!_0x3bed49||!_0x25cc46&&_0x2d5236?_0x120b2b:_0x3e4e1a(_0x120b2b,_0x2f56fc,_0x3bed49,_0x3b403a,_0x2567ed);
_0x11b255=_0x26c5db?_0x3bbd6e||(_0x25cc46?_0x3bed49:_0x2948df||_0x227850)?[]:_0x183d5b:_0x120b2b;
if(_0x26c5db&&_0x26c5db(_0x120b2b,_0x11b255,_0x3b403a,_0x2567ed),_0x227850){
_0x3fd04f=_0x3e4e1a(_0x11b255,_0x108ae9);
_0x227850(_0x3fd04f,[],_0x3b403a,_0x2567ed);
for(_0x3b403a=_0x3fd04f['length'];
_0x3b403a--;
)(_0x450979=_0x3fd04f[_0x3b403a])&&(_0x11b255[_0x108ae9[_0x3b403a]]=!(_0x120b2b[_0x108ae9[_0x3b403a]]=_0x450979));

}if(_0x25cc46){
if(_0x3bbd6e||_0x3bed49){
if(_0x3bbd6e){
_0x3fd04f=[];
for(_0x3b403a=_0x11b255['length'];
_0x3b403a--;
)(_0x450979=_0x11b255[_0x3b403a])&&_0x3fd04f['push'](_0x120b2b[_0x3b403a]=_0x450979);
_0x3bbd6e(null,_0x11b255=[],_0x3fd04f,_0x2567ed);

}for(_0x3b403a=_0x11b255['length'];
_0x3b403a--;
)(_0x450979=_0x11b255[_0x3b403a])&&-0x1<(_0x3fd04f=_0x3bbd6e?_0x3c423d(_0x25cc46,_0x450979):_0x2f56fc[_0x3b403a])&&(_0x25cc46[_0x3fd04f]=!(_0x183d5b[_0x3fd04f]=_0x450979));

}
}else _0x11b255=_0x3e4e1a(_0x11b255===_0x183d5b?_0x11b255['splice'](_0x2948df,_0x11b255['length']):_0x11b255),_0x3bbd6e?_0x3bbd6e(null,_0x183d5b,_0x11b255,_0x2567ed):_0x53bf06['apply'](_0x183d5b,_0x11b255);

});

},_0x2bee87=function(_0x423806){
var _0x5036d4,_0x58f487,_0x2f5753,_0x19a88b=_0x423806['length'],_0x17fc8c=_0x23ee2f['relative'][_0x423806[0x0]['type']];
_0x58f487=_0x17fc8c||_0x23ee2f['relative']['\x20'];
for(var _0x2cc05f=_0x17fc8c?0x1:0x0,_0x8250a6=_0x4c3e50(function(_0x2dfb4f){
return _0x2dfb4f===_0x5036d4;

},_0x58f487,!0x0),_0x284022=_0x4c3e50(function(_0x218f0c){
return-0x1<_0x3c423d(_0x5036d4,_0x218f0c);

},_0x58f487,!0x0),_0x20d591=[function(_0x5bcee4,_0x47869d,_0x2a5d24){
_0x5bcee4=!_0x17fc8c&&(_0x2a5d24||_0x47869d!==_0x4ea82c)||((_0x5036d4=_0x47869d)['nodeType']?_0x8250a6(_0x5bcee4,_0x47869d,_0x2a5d24):_0x284022(_0x5bcee4,_0x47869d,_0x2a5d24));
return _0x5036d4=null,_0x5bcee4;

}];
_0x2cc05f<_0x19a88b;
_0x2cc05f++)if(_0x58f487=_0x23ee2f['relative'][_0x423806[_0x2cc05f]['type']])_0x20d591=[_0x4c3e50(_0x2a9466(_0x20d591),_0x58f487)];
else{
if(_0x58f487=_0x23ee2f['filter'][_0x423806[_0x2cc05f]['type']]['apply'](null,_0x423806[_0x2cc05f]['matches']),_0x58f487[_0x1acd4d]){
for(_0x2f5753=++_0x2cc05f;
_0x2f5753<_0x19a88b&&!_0x23ee2f['relative'][_0x423806[_0x2f5753]['type']];
_0x2f5753++);
return _0x4f4a81(0x1<_0x2cc05f&&_0x2a9466(_0x20d591),0x1<_0x2cc05f&&_0x96f55f(_0x423806['slice'](0x0,_0x2cc05f-0x1)['concat']({
'value':'\x20'===_0x423806[_0x2cc05f-0x2]['type']?'*':''
}))['replace'](_0x104e1e,'$1'),_0x58f487,_0x2cc05f<_0x2f5753&&_0x2bee87(_0x423806['slice'](_0x2cc05f,_0x2f5753)),_0x2f5753<_0x19a88b&&_0x2bee87(_0x423806=_0x423806['slice'](_0x2f5753)),_0x2f5753<_0x19a88b&&_0x96f55f(_0x423806));

}_0x20d591['push'](_0x58f487);

}return _0x2a9466(_0x20d591);

},_0x1d2d57,_0x1b52a4,_0x23ee2f,_0x522568,_0x28d037,_0x3be590,_0x365e60,_0x4db81e,_0x4ea82c,_0x47ddf8,_0x5aa63f,_0x4a29c1,_0x27c248,_0x1014fc,_0x56069c,_0x8541bf,_0x3ded95,_0x4f395b,_0x1f5f6a,_0x1acd4d='sizzle'+0x1*new Date(),_0x1123c=_0x522ea1['document'],_0xdf5863=0x0,_0x5cd754=0x0,_0x583937=_0x3cf86b(),_0x2aec30=_0x3cf86b(),_0xe5d6ae=_0x3cf86b(),_0x95792f=function(_0x3246a3,_0x1f73e0){
return _0x3246a3===_0x1f73e0&&(_0x5aa63f=!0x0),0x0;

},_0x508c45={

}['hasOwnProperty'],_0x166dfb=[],_0x50541f=_0x166dfb['pop'],_0x2ab79d=_0x166dfb['push'],_0x53bf06=_0x166dfb['push'],_0x285b67=_0x166dfb['slice'],_0x3c423d=function(_0x203571,_0x490580){
for(var _0x1567eb=0x0,_0x30ea48=_0x203571['length'];
_0x1567eb<_0x30ea48;
_0x1567eb++)if(_0x203571[_0x1567eb]===_0x490580)return _0x1567eb;
return-0x1;

},_0x191770=/[\x20\t\r\n\f]+/g,_0x104e1e=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x3a6005=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x566530=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0xb223d7=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0xd83f5d=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x570393=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x2d4cb0={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x33d6d1=/^(?:input|select|textarea|button)$/i,_0x44343c=/^h\d$/i,_0x4fb125=/^[^{
]+\{
\s*\[native \w/,_0x29925f=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x1a9280=/[+~]/,_0x5f0e57=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x5c7dfe=function(_0x2905ea,_0x11cbdc,_0x49e91c){
_0x2905ea='0x'+_0x11cbdc-0x10000;
return _0x2905ea!==_0x2905ea||_0x49e91c?_0x11cbdc:0x0>_0x2905ea?String['fromCharCode'](_0x2905ea+0x10000):String['fromCharCode'](_0x2905ea>>0xa|0xd800,0x3ff&_0x2905ea|0xdc00);

},_0x2c46d9=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x1803ec=function(_0x2c175f,_0x10d738){
return _0x10d738?' '===_0x2c175f?'�':_0x2c175f['slice'](0x0,-0x1)+'\x5c'+_0x2c175f['charCodeAt'](_0x2c175f['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x2c175f;

},_0xab0e1b=function(){
_0x4a29c1();

},_0x1b8b8e=_0x4c3e50(function(_0x14b727){
return!0x0===_0x14b727['disabled']&&('form'in _0x14b727||'label'in _0x14b727);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x53bf06['apply'](_0x166dfb=_0x285b67['call'](_0x1123c['childNodes']),_0x1123c['childNodes']),_0x166dfb[_0x1123c['childNodes']['length']]['nodeType'];

}catch(_0x18d1eb){
_0x53bf06={
'apply':_0x166dfb['length']?function(_0x29683e,_0x5ba349){
_0x2ab79d['apply'](_0x29683e,_0x285b67['call'](_0x5ba349));

}:function(_0x6539fe,_0x115248){
for(var _0x1b1949=_0x6539fe['length'],_0x7e028d=0x0;
_0x6539fe[_0x1b1949++]=_0x115248[_0x7e028d++];
);
_0x6539fe['length']=_0x1b1949-0x1;

}
};

}_0x1b52a4=_0x319c02['support']={

};
_0x28d037=_0x319c02['isXML']=function(_0x3e06d2){
_0x3e06d2=_0x3e06d2&&(_0x3e06d2['ownerDocument']||_0x3e06d2)['documentElement'];
return!!_0x3e06d2&&'HTML'!==_0x3e06d2['nodeName'];

};
_0x4a29c1=_0x319c02['setDocument']=function(_0x5595e3){
var _0x1bded2,_0x4f2d4a;
_0x5595e3=_0x5595e3?_0x5595e3['ownerDocument']||_0x5595e3:_0x1123c;
return _0x5595e3!==_0x27c248&&0x9===_0x5595e3['nodeType']&&_0x5595e3['documentElement']?(_0x27c248=_0x5595e3,_0x1014fc=_0x27c248['documentElement'],_0x56069c=!_0x28d037(_0x27c248),_0x1123c!==_0x27c248&&(_0x4f2d4a=_0x27c248['defaultView'])&&_0x4f2d4a['top']!==_0x4f2d4a&&(_0x4f2d4a['addEventListener']?_0x4f2d4a['addEventListener']('unload',_0xab0e1b,!0x1):_0x4f2d4a['attachEvent']&&_0x4f2d4a['attachEvent']('onunload',_0xab0e1b)),_0x1b52a4['attributes']=_0x1640ae(function(_0x3084a5){
return _0x3084a5['className']='i',!_0x3084a5['getAttribute']('className');

}),_0x1b52a4['getElementsByTagName']=_0x1640ae(function(_0x22efff){
return _0x22efff['appendChild'](_0x27c248['createComment']('')),!_0x22efff['getElementsByTagName']('*')['length'];

}),_0x1b52a4['getElementsByClassName']=_0x4fb125['test'](_0x27c248['getElementsByClassName']),_0x1b52a4['getById']=_0x1640ae(function(_0x993274){
return _0x1014fc['appendChild'](_0x993274)['id']=_0x1acd4d,!_0x27c248['getElementsByName']||!_0x27c248['getElementsByName'](_0x1acd4d)['length'];

}),_0x1b52a4['getById']?(_0x23ee2f['filter']['ID']=function(_0x385861){
var _0x1d5ee5=_0x385861['replace'](_0x5f0e57,_0x5c7dfe);
return function(_0x39d628){
return _0x39d628['getAttribute']('id')===_0x1d5ee5;

};

},_0x23ee2f['find']['ID']=function(_0x540564,_0x371c39){
if('undefined'!=typeof _0x371c39['getElementById']&&_0x56069c){
var _0x2d1a6a=_0x371c39['getElementById'](_0x540564);
return _0x2d1a6a?[_0x2d1a6a]:[];

}
}):(_0x23ee2f['filter']['ID']=function(_0x49b1d9){
var _0x505c8f=_0x49b1d9['replace'](_0x5f0e57,_0x5c7dfe);
return function(_0x1eb0c4){
return(_0x1eb0c4='undefined'!=typeof _0x1eb0c4['getAttributeNode']&&_0x1eb0c4['getAttributeNode']('id'))&&_0x1eb0c4['value']===_0x505c8f;

};

},_0x23ee2f['find']['ID']=function(_0x27880d,_0x128a5b){
if('undefined'!=typeof _0x128a5b['getElementById']&&_0x56069c){
var _0xf0a147,_0x1726aa,_0x3fcc21,_0x3bf2bd=_0x128a5b['getElementById'](_0x27880d);
if(_0x3bf2bd){
if(_0xf0a147=_0x3bf2bd['getAttributeNode']('id'),_0xf0a147&&_0xf0a147['value']===_0x27880d)return[_0x3bf2bd];
_0x3fcc21=_0x128a5b['getElementsByName'](_0x27880d);
for(_0x1726aa=0x0;
_0x3bf2bd=_0x3fcc21[_0x1726aa++];
)if(_0xf0a147=_0x3bf2bd['getAttributeNode']('id'),_0xf0a147&&_0xf0a147['value']===_0x27880d)return[_0x3bf2bd];

}return[];

}
}),_0x23ee2f['find']['TAG']=_0x1b52a4['getElementsByTagName']?function(_0x46387e,_0x192542){
return'undefined'!=typeof _0x192542['getElementsByTagName']?_0x192542['getElementsByTagName'](_0x46387e):_0x1b52a4['qsa']?_0x192542['querySelectorAll'](_0x46387e):void 0x0;

}:function(_0x4e24ea,_0x45b3a7){
var _0x5cc3e9,_0x356e7d=[],_0x210576=0x0,_0x210d28=_0x45b3a7['getElementsByTagName'](_0x4e24ea);
if('*'===_0x4e24ea){
for(;
_0x5cc3e9=_0x210d28[_0x210576++];
)0x1===_0x5cc3e9['nodeType']&&_0x356e7d['push'](_0x5cc3e9);
return _0x356e7d;

}return _0x210d28;

},_0x23ee2f['find']['CLASS']=_0x1b52a4['getElementsByClassName']&&function(_0x1ff062,_0x31ac3c){
if('undefined'!=typeof _0x31ac3c['getElementsByClassName']&&_0x56069c)return _0x31ac3c['getElementsByClassName'](_0x1ff062);

},_0x3ded95=[],_0x8541bf=[],(_0x1b52a4['qsa']=_0x4fb125['test'](_0x27c248['querySelectorAll']))&&(_0x1640ae(function(_0x1142b1){
_0x1014fc['appendChild'](_0x1142b1)['innerHTML']='<a\x20id=\x27'+_0x1acd4d+'\x27></a><select\x20id=\x27'+_0x1acd4d+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x1142b1['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x8541bf['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x1142b1['querySelectorAll']('[selected]')['length']||_0x8541bf['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x1142b1['querySelectorAll']('[id~='+_0x1acd4d+'-]')['length']||_0x8541bf['push']('~=');
_0x1142b1['querySelectorAll'](':checked')['length']||_0x8541bf['push'](':checked');
_0x1142b1['querySelectorAll']('a#'+_0x1acd4d+'+*')['length']||_0x8541bf['push']('.#.+[+~]');

}),_0x1640ae(function(_0x596fba){
_0x596fba['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x1e293b=_0x27c248['createElement']('input');
_0x1e293b['setAttribute']('type','hidden');
_0x596fba['appendChild'](_0x1e293b)['setAttribute']('name','D');
_0x596fba['querySelectorAll']('[name=d]')['length']&&_0x8541bf['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x596fba['querySelectorAll'](':enabled')['length']&&_0x8541bf['push'](':enabled',':disabled');
_0x1014fc['appendChild'](_0x596fba)['disabled']=!0x0;
0x2!==_0x596fba['querySelectorAll'](':disabled')['length']&&_0x8541bf['push'](':enabled',':disabled');
_0x596fba['querySelectorAll']('*,:x');
_0x8541bf['push'](',.*:');

})),(_0x1b52a4['matchesSelector']=_0x4fb125['test'](_0x4f395b=_0x1014fc['matches']||_0x1014fc['webkitMatchesSelector']||_0x1014fc['mozMatchesSelector']||_0x1014fc['oMatchesSelector']||_0x1014fc['msMatchesSelector']))&&_0x1640ae(function(_0x421460){
_0x1b52a4['disconnectedMatch']=_0x4f395b['call'](_0x421460,'*');
_0x4f395b['call'](_0x421460,'[s!=\x27\x27]:x');
_0x3ded95['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x8541bf=_0x8541bf['length']&&RegExp(_0x8541bf['join']('|')),_0x3ded95=_0x3ded95['length']&&RegExp(_0x3ded95['join']('|')),_0x1bded2=_0x4fb125['test'](_0x1014fc['compareDocumentPosition']),_0x1f5f6a=_0x1bded2||_0x4fb125['test'](_0x1014fc['contains'])?function(_0xdcf801,_0x3e9218){
var _0x2c11b4=0x9===_0xdcf801['nodeType']?_0xdcf801['documentElement']:_0xdcf801,_0x25ea23=_0x3e9218&&_0x3e9218['parentNode'];
return _0xdcf801===_0x25ea23||!(!_0x25ea23||0x1!==_0x25ea23['nodeType']||!(_0x2c11b4['contains']?_0x2c11b4['contains'](_0x25ea23):_0xdcf801['compareDocumentPosition']&&0x10&_0xdcf801['compareDocumentPosition'](_0x25ea23)));

}:function(_0x42bc0c,_0x1bb2e0){
if(_0x1bb2e0)for(;
_0x1bb2e0=_0x1bb2e0['parentNode'];
)if(_0x1bb2e0===_0x42bc0c)return!0x0;
return!0x1;

},_0x95792f=_0x1bded2?function(_0x364802,_0x43fb3e){
if(_0x364802===_0x43fb3e)return _0x5aa63f=!0x0,0x0;
var _0x45bcfc=!_0x364802['compareDocumentPosition']-!_0x43fb3e['compareDocumentPosition'];
return _0x45bcfc?_0x45bcfc:(_0x45bcfc=(_0x364802['ownerDocument']||_0x364802)===(_0x43fb3e['ownerDocument']||_0x43fb3e)?_0x364802['compareDocumentPosition'](_0x43fb3e):0x1,0x1&_0x45bcfc||!_0x1b52a4['sortDetached']&&_0x43fb3e['compareDocumentPosition'](_0x364802)===_0x45bcfc?_0x364802===_0x27c248||_0x364802['ownerDocument']===_0x1123c&&_0x1f5f6a(_0x1123c,_0x364802)?-0x1:_0x43fb3e===_0x27c248||_0x43fb3e['ownerDocument']===_0x1123c&&_0x1f5f6a(_0x1123c,_0x43fb3e)?0x1:_0x47ddf8?_0x3c423d(_0x47ddf8,_0x364802)-_0x3c423d(_0x47ddf8,_0x43fb3e):0x0:0x4&_0x45bcfc?-0x1:0x1);

}:function(_0x3231f6,_0x5c80e1){
if(_0x3231f6===_0x5c80e1)return _0x5aa63f=!0x0,0x0;
var _0x429283,_0x30b69a=0x0;
_0x429283=_0x3231f6['parentNode'];
var _0x5751c6=_0x5c80e1['parentNode'],_0x2073e2=[_0x3231f6],_0x41e757=[_0x5c80e1];
if(!_0x429283||!_0x5751c6)return _0x3231f6===_0x27c248?-0x1:_0x5c80e1===_0x27c248?0x1:_0x429283?-0x1:_0x5751c6?0x1:_0x47ddf8?_0x3c423d(_0x47ddf8,_0x3231f6)-_0x3c423d(_0x47ddf8,_0x5c80e1):0x0;
if(_0x429283===_0x5751c6)return _0x1ea7ec(_0x3231f6,_0x5c80e1);
for(_0x429283=_0x3231f6;
_0x429283=_0x429283['parentNode'];
)_0x2073e2['unshift'](_0x429283);
for(_0x429283=_0x5c80e1;
_0x429283=_0x429283['parentNode'];
)_0x41e757['unshift'](_0x429283);
for(;
_0x2073e2[_0x30b69a]===_0x41e757[_0x30b69a];
)_0x30b69a++;
return _0x30b69a?_0x1ea7ec(_0x2073e2[_0x30b69a],_0x41e757[_0x30b69a]):_0x2073e2[_0x30b69a]===_0x1123c?-0x1:_0x41e757[_0x30b69a]===_0x1123c?0x1:0x0;

},_0x27c248):_0x27c248;

};
_0x319c02['matches']=function(_0x4b4f21,_0x4a267c){
return _0x319c02(_0x4b4f21,null,null,_0x4a267c);

};
_0x319c02['matchesSelector']=function(_0x28f5f1,_0x365223){
if((_0x28f5f1['ownerDocument']||_0x28f5f1)!==_0x27c248&&_0x4a29c1(_0x28f5f1),_0x365223=_0x365223['replace'](_0xb223d7,'=\x27$1\x27]'),_0x1b52a4['matchesSelector']&&_0x56069c&&!_0xe5d6ae[_0x365223+'\x20']&&(!_0x3ded95||!_0x3ded95['test'](_0x365223))&&(!_0x8541bf||!_0x8541bf['test'](_0x365223)))try{
var _0x3c6f26=_0x4f395b['call'](_0x28f5f1,_0x365223);
if(_0x3c6f26||_0x1b52a4['disconnectedMatch']||_0x28f5f1['document']&&0xb!==_0x28f5f1['document']['nodeType'])return _0x3c6f26;

}catch(_0x17be26){

}return 0x0<_0x319c02(_0x365223,_0x27c248,null,[_0x28f5f1])['length'];

};
_0x319c02['contains']=function(_0x95b7f4,_0x21de15){
return(_0x95b7f4['ownerDocument']||_0x95b7f4)!==_0x27c248&&_0x4a29c1(_0x95b7f4),_0x1f5f6a(_0x95b7f4,_0x21de15);

};
_0x319c02['attr']=function(_0x460fc7,_0x590b41){
(_0x460fc7['ownerDocument']||_0x460fc7)!==_0x27c248&&_0x4a29c1(_0x460fc7);
var _0x1368ab=_0x23ee2f['attrHandle'][_0x590b41['toLowerCase']()],_0x1368ab=_0x1368ab&&_0x508c45['call'](_0x23ee2f['attrHandle'],_0x590b41['toLowerCase']())?_0x1368ab(_0x460fc7,_0x590b41,!_0x56069c):void 0x0;
return void 0x0!==_0x1368ab?_0x1368ab:_0x1b52a4['attributes']||!_0x56069c?_0x460fc7['getAttribute'](_0x590b41):(_0x1368ab=_0x460fc7['getAttributeNode'](_0x590b41))&&_0x1368ab['specified']?_0x1368ab['value']:null;

};
_0x319c02['escape']=function(_0x348fe8){
return(_0x348fe8+'')['replace'](_0x2c46d9,_0x1803ec);

};
_0x319c02['error']=function(_0x9f4e83){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x9f4e83);

};
_0x319c02['uniqueSort']=function(_0x67bafb){
var _0x315964,_0x232efb=[],_0x2bdb52=0x0,_0x5e6e30=0x0;
if(_0x5aa63f=!_0x1b52a4['detectDuplicates'],_0x47ddf8=!_0x1b52a4['sortStable']&&_0x67bafb['slice'](0x0),_0x67bafb['sort'](_0x95792f),_0x5aa63f){
for(;
_0x315964=_0x67bafb[_0x5e6e30++];
)_0x315964===_0x67bafb[_0x5e6e30]&&(_0x2bdb52=_0x232efb['push'](_0x5e6e30));
for(;
_0x2bdb52--;
)_0x67bafb['splice'](_0x232efb[_0x2bdb52],0x1);

}return _0x47ddf8=null,_0x67bafb;

};
_0x522568=_0x319c02['getText']=function(_0x3300bc){
var _0x50b963,_0x3d3a0f='',_0x777bd=0x0;
if(_0x50b963=_0x3300bc['nodeType'])if(0x1===_0x50b963||0x9===_0x50b963||0xb===_0x50b963){
if('string'==typeof _0x3300bc['textContent'])return _0x3300bc['textContent'];
for(_0x3300bc=_0x3300bc['firstChild'];
_0x3300bc;
_0x3300bc=_0x3300bc['nextSibling'])_0x3d3a0f+=_0x522568(_0x3300bc);

}else{
if(0x3===_0x50b963||0x4===_0x50b963)return _0x3300bc['nodeValue'];

}else for(;
_0x50b963=_0x3300bc[_0x777bd++];
)_0x3d3a0f+=_0x522568(_0x50b963);
return _0x3d3a0f;

};
_0x23ee2f=_0x319c02['selectors']={
'cacheLength':0x32,'createPseudo':_0x366fa8,'match':_0x2d4cb0,'attrHandle':{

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
'ATTR':function(_0x3a7c95){
return _0x3a7c95[0x1]=_0x3a7c95[0x1]['replace'](_0x5f0e57,_0x5c7dfe),_0x3a7c95[0x3]=(_0x3a7c95[0x3]||_0x3a7c95[0x4]||_0x3a7c95[0x5]||'')['replace'](_0x5f0e57,_0x5c7dfe),'~='===_0x3a7c95[0x2]&&(_0x3a7c95[0x3]='\x20'+_0x3a7c95[0x3]+'\x20'),_0x3a7c95['slice'](0x0,0x4);

},'CHILD':function(_0x571f4c){
return _0x571f4c[0x1]=_0x571f4c[0x1]['toLowerCase'](),'nth'===_0x571f4c[0x1]['slice'](0x0,0x3)?(_0x571f4c[0x3]||_0x319c02['error'](_0x571f4c[0x0]),_0x571f4c[0x4]=+(_0x571f4c[0x4]?_0x571f4c[0x5]+(_0x571f4c[0x6]||0x1):0x2*('even'===_0x571f4c[0x3]||'odd'===_0x571f4c[0x3])),_0x571f4c[0x5]=+(_0x571f4c[0x7]+_0x571f4c[0x8]||'odd'===_0x571f4c[0x3])):_0x571f4c[0x3]&&_0x319c02['error'](_0x571f4c[0x0]),_0x571f4c;

},'PSEUDO':function(_0x148fa9){
var _0x51648b,_0x215ccc=!_0x148fa9[0x6]&&_0x148fa9[0x2];
return _0x2d4cb0['CHILD']['test'](_0x148fa9[0x0])?null:(_0x148fa9[0x3]?_0x148fa9[0x2]=_0x148fa9[0x4]||_0x148fa9[0x5]||'':_0x215ccc&&_0xd83f5d['test'](_0x215ccc)&&(_0x51648b=_0x3be590(_0x215ccc,!0x0))&&(_0x51648b=_0x215ccc['indexOf'](')',_0x215ccc['length']-_0x51648b)-_0x215ccc['length'])&&(_0x148fa9[0x0]=_0x148fa9[0x0]['slice'](0x0,_0x51648b),_0x148fa9[0x2]=_0x215ccc['slice'](0x0,_0x51648b)),_0x148fa9['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x5146d6){
var _0x4ba62c=_0x5146d6['replace'](_0x5f0e57,_0x5c7dfe)['toLowerCase']();
return'*'===_0x5146d6?function(){
return!0x0;

}:function(_0x288639){
return _0x288639['nodeName']&&_0x288639['nodeName']['toLowerCase']()===_0x4ba62c;

};

},'CLASS':function(_0x2616b0){
var _0x128931=_0x583937[_0x2616b0+'\x20'];
return _0x128931||(_0x128931=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x2616b0+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x583937(_0x2616b0,function(_0x3e86a3){
return _0x128931['test']('string'==typeof _0x3e86a3['className']&&_0x3e86a3['className']||'undefined'!=typeof _0x3e86a3['getAttribute']&&_0x3e86a3['getAttribute']('class')||'');

});

},'ATTR':function(_0x10eed8,_0x1c24f6,_0x510b56){
return function(_0x1bc180){
_0x1bc180=_0x319c02['attr'](_0x1bc180,_0x10eed8);
return null==_0x1bc180?'!='===_0x1c24f6:!_0x1c24f6||(_0x1bc180+='','='===_0x1c24f6?_0x1bc180===_0x510b56:'!='===_0x1c24f6?_0x1bc180!==_0x510b56:'^='===_0x1c24f6?_0x510b56&&0x0===_0x1bc180['indexOf'](_0x510b56):'*='===_0x1c24f6?_0x510b56&&-0x1<_0x1bc180['indexOf'](_0x510b56):'$='===_0x1c24f6?_0x510b56&&_0x1bc180['slice'](-_0x510b56['length'])===_0x510b56:'~='===_0x1c24f6?-0x1<('\x20'+_0x1bc180['replace'](_0x191770,'\x20')+'\x20')['indexOf'](_0x510b56):'|='===_0x1c24f6&&(_0x1bc180===_0x510b56||_0x1bc180['slice'](0x0,_0x510b56['length']+0x1)===_0x510b56+'-'));

};

},'CHILD':function(_0xaca60a,_0x190e41,_0x1f5424,_0x315dfe,_0x2cea1f){
var _0x5e314c='nth'!==_0xaca60a['slice'](0x0,0x3),_0x3e53fc='last'!==_0xaca60a['slice'](-0x4),_0x5433dc='of-type'===_0x190e41;
return 0x1===_0x315dfe&&0x0===_0x2cea1f?function(_0x42696e){
return!!_0x42696e['parentNode'];

}:function(_0x3640a0,_0x1f5396,_0x35ca72){
var _0x36db00,_0x4fdcdb,_0x4f3224,_0x5afd94,_0xaf5c72,_0x2b9856;
_0x1f5396=_0x5e314c!==_0x3e53fc?'nextSibling':'previousSibling';
var _0x16d365=_0x3640a0['parentNode'],_0x529fc4=_0x5433dc&&_0x3640a0['nodeName']['toLowerCase']();
_0x35ca72=!_0x35ca72&&!_0x5433dc;
var _0x417b33=!0x1;
if(_0x16d365){
if(_0x5e314c){
for(;
_0x1f5396;
){
for(_0x5afd94=_0x3640a0;
_0x5afd94=_0x5afd94[_0x1f5396];
)if(_0x5433dc?_0x5afd94['nodeName']['toLowerCase']()===_0x529fc4:0x1===_0x5afd94['nodeType'])return!0x1;
_0x2b9856=_0x1f5396='only'===_0xaca60a&&!_0x2b9856&&'nextSibling';

}return!0x0;

}if(_0x2b9856=[_0x3e53fc?_0x16d365['firstChild']:_0x16d365['lastChild']],_0x3e53fc&&_0x35ca72){
_0x5afd94=_0x16d365;
_0x4f3224=_0x5afd94[_0x1acd4d]||(_0x5afd94[_0x1acd4d]={

});
_0x4fdcdb=_0x4f3224[_0x5afd94['uniqueID']]||(_0x4f3224[_0x5afd94['uniqueID']]={

});
_0x36db00=_0x4fdcdb[_0xaca60a]||[];
_0x417b33=(_0xaf5c72=_0x36db00[0x0]===_0xdf5863&&_0x36db00[0x1])&&_0x36db00[0x2];
for(_0x5afd94=_0xaf5c72&&_0x16d365['childNodes'][_0xaf5c72];
_0x5afd94=++_0xaf5c72&&_0x5afd94&&_0x5afd94[_0x1f5396]||(_0x417b33=_0xaf5c72=0x0)||_0x2b9856['pop']();
)if(0x1===_0x5afd94['nodeType']&&++_0x417b33&&_0x5afd94===_0x3640a0){
_0x4fdcdb[_0xaca60a]=[_0xdf5863,_0xaf5c72,_0x417b33];
break;

}
}else if(_0x35ca72&&(_0x5afd94=_0x3640a0,_0x4f3224=_0x5afd94[_0x1acd4d]||(_0x5afd94[_0x1acd4d]={

}),_0x4fdcdb=_0x4f3224[_0x5afd94['uniqueID']]||(_0x4f3224[_0x5afd94['uniqueID']]={

}),_0x36db00=_0x4fdcdb[_0xaca60a]||[],_0xaf5c72=_0x36db00[0x0]===_0xdf5863&&_0x36db00[0x1],_0x417b33=_0xaf5c72),!0x1===_0x417b33)for(;
(_0x5afd94=++_0xaf5c72&&_0x5afd94&&_0x5afd94[_0x1f5396]||(_0x417b33=_0xaf5c72=0x0)||_0x2b9856['pop']())&&(!(_0x5433dc?_0x5afd94['nodeName']['toLowerCase']()===_0x529fc4:0x1===_0x5afd94['nodeType'])||!++_0x417b33||!(_0x35ca72&&(_0x4f3224=_0x5afd94[_0x1acd4d]||(_0x5afd94[_0x1acd4d]={

}),_0x4fdcdb=_0x4f3224[_0x5afd94['uniqueID']]||(_0x4f3224[_0x5afd94['uniqueID']]={

}),_0x4fdcdb[_0xaca60a]=[_0xdf5863,_0x417b33]),_0x5afd94===_0x3640a0));
);
return _0x417b33-=_0x2cea1f,_0x417b33===_0x315dfe||0x0===_0x417b33%_0x315dfe&&0x0<=_0x417b33/_0x315dfe;

}
};

},'PSEUDO':function(_0x47857b,_0x5151f7){
var _0x473212,_0x28c21b=_0x23ee2f['pseudos'][_0x47857b]||_0x23ee2f['setFilters'][_0x47857b['toLowerCase']()]||_0x319c02['error']('unsupported\x20pseudo:\x20'+_0x47857b);
return _0x28c21b[_0x1acd4d]?_0x28c21b(_0x5151f7):0x1<_0x28c21b['length']?(_0x473212=[_0x47857b,_0x47857b,'',_0x5151f7],_0x23ee2f['setFilters']['hasOwnProperty'](_0x47857b['toLowerCase']())?_0x366fa8(function(_0x5cebe8,_0x45d89c){
for(var _0x22d132,_0x4b2434=_0x28c21b(_0x5cebe8,_0x5151f7),_0x6d89e4=_0x4b2434['length'];
_0x6d89e4--;
)_0x22d132=_0x3c423d(_0x5cebe8,_0x4b2434[_0x6d89e4]),_0x5cebe8[_0x22d132]=!(_0x45d89c[_0x22d132]=_0x4b2434[_0x6d89e4]);

}):function(_0x39b40b){
return _0x28c21b(_0x39b40b,0x0,_0x473212);

}):_0x28c21b;

}
},'pseudos':{
'not':_0x366fa8(function(_0x27557b){
var _0x2ad1cc=[],_0x1f0e66=[],_0xc7d3b5=_0x365e60(_0x27557b['replace'](_0x104e1e,'$1'));
return _0xc7d3b5[_0x1acd4d]?_0x366fa8(function(_0x2ffd93,_0x4179c5,_0x35ef7c,_0x1359f0){
var _0x368050;
_0x35ef7c=_0xc7d3b5(_0x2ffd93,null,_0x1359f0,[]);
for(_0x1359f0=_0x2ffd93['length'];
_0x1359f0--;
)(_0x368050=_0x35ef7c[_0x1359f0])&&(_0x2ffd93[_0x1359f0]=!(_0x4179c5[_0x1359f0]=_0x368050));

}):function(_0x3c1f5e,_0x49b483,_0x3deb77){
return _0x2ad1cc[0x0]=_0x3c1f5e,_0xc7d3b5(_0x2ad1cc,null,_0x3deb77,_0x1f0e66),_0x2ad1cc[0x0]=null,!_0x1f0e66['pop']();

};

}),'has':_0x366fa8(function(_0xdc4202){
return function(_0x2f976b){
return 0x0<_0x319c02(_0xdc4202,_0x2f976b)['length'];

};

}),'contains':_0x366fa8(function(_0x5272d7){
return _0x5272d7=_0x5272d7['replace'](_0x5f0e57,_0x5c7dfe),function(_0x341e62){
return-0x1<(_0x341e62['textContent']||_0x341e62['innerText']||_0x522568(_0x341e62))['indexOf'](_0x5272d7);

};

}),'lang':_0x366fa8(function(_0x1f9432){
return _0x570393['test'](_0x1f9432||'')||_0x319c02['error']('unsupported\x20lang:\x20'+_0x1f9432),_0x1f9432=_0x1f9432['replace'](_0x5f0e57,_0x5c7dfe)['toLowerCase'](),function(_0x5ccabc){
var _0x16bcfa;
do if(_0x16bcfa=_0x56069c?_0x5ccabc['lang']:_0x5ccabc['getAttribute']('xml:lang')||_0x5ccabc['getAttribute']('lang'))return _0x16bcfa=_0x16bcfa['toLowerCase'](),_0x16bcfa===_0x1f9432||0x0===_0x16bcfa['indexOf'](_0x1f9432+'-');
while((_0x5ccabc=_0x5ccabc['parentNode'])&&0x1===_0x5ccabc['nodeType']);
return!0x1;

};

}),'target':function(_0x5be4f8){
var _0x30db4a=_0x522ea1['location']&&_0x522ea1['location']['hash'];
return _0x30db4a&&_0x30db4a['slice'](0x1)===_0x5be4f8['id'];

},'root':function(_0x1a9c0c){
return _0x1a9c0c===_0x1014fc;

},'focus':function(_0x40172d){
return _0x40172d===_0x27c248['activeElement']&&(!_0x27c248['hasFocus']||_0x27c248['hasFocus']())&&!(!_0x40172d['type']&&!_0x40172d['href']&&!~_0x40172d['tabIndex']);

},'enabled':_0x1f892c(!0x1),'disabled':_0x1f892c(!0x0),'checked':function(_0x10d082){
var _0x1f4c1e=_0x10d082['nodeName']['toLowerCase']();
return'input'===_0x1f4c1e&&!!_0x10d082['checked']||'option'===_0x1f4c1e&&!!_0x10d082['selected'];

},'selected':function(_0x9430b0){
return _0x9430b0['parentNode']&&_0x9430b0['parentNode']['selectedIndex'],!0x0===_0x9430b0['selected'];

},'empty':function(_0x1108d4){
for(_0x1108d4=_0x1108d4['firstChild'];
_0x1108d4;
_0x1108d4=_0x1108d4['nextSibling'])if(0x6>_0x1108d4['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x1a54b8){
return!_0x23ee2f['pseudos']['empty'](_0x1a54b8);

},'header':function(_0x4eee15){
return _0x44343c['test'](_0x4eee15['nodeName']);

},'input':function(_0x11b23f){
return _0x33d6d1['test'](_0x11b23f['nodeName']);

},'button':function(_0x5a5a52){
var _0x258db9=_0x5a5a52['nodeName']['toLowerCase']();
return'input'===_0x258db9&&'button'===_0x5a5a52['type']||'button'===_0x258db9;

},'text':function(_0x1e88b6){
var _0x2b1aa1;
return'input'===_0x1e88b6['nodeName']['toLowerCase']()&&'text'===_0x1e88b6['type']&&(null==(_0x2b1aa1=_0x1e88b6['getAttribute']('type'))||'text'===_0x2b1aa1['toLowerCase']());

},'first':_0x1f582c(function(){
return[0x0];

}),'last':_0x1f582c(function(_0x3244d,_0x37b589){
return[_0x37b589-0x1];

}),'eq':_0x1f582c(function(_0x594ff3,_0x31be28,_0x4a2f00){
return[0x0>_0x4a2f00?_0x4a2f00+_0x31be28:_0x4a2f00];

}),'even':_0x1f582c(function(_0x16d9be,_0xd18b9e){
for(var _0x50593f=0x0;
_0x50593f<_0xd18b9e;
_0x50593f+=0x2)_0x16d9be['push'](_0x50593f);
return _0x16d9be;

}),'odd':_0x1f582c(function(_0x2c9ba0,_0x102061){
for(var _0x16ee40=0x1;
_0x16ee40<_0x102061;
_0x16ee40+=0x2)_0x2c9ba0['push'](_0x16ee40);
return _0x2c9ba0;

}),'lt':_0x1f582c(function(_0x4ddd3f,_0x54e293,_0x364b45){
for(_0x54e293=0x0>_0x364b45?_0x364b45+_0x54e293:_0x364b45;
0x0<=--_0x54e293;
)_0x4ddd3f['push'](_0x54e293);
return _0x4ddd3f;

}),'gt':_0x1f582c(function(_0x6a1c40,_0x2838b7,_0x2de639){
for(_0x2de639=0x0>_0x2de639?_0x2de639+_0x2838b7:_0x2de639;
++_0x2de639<_0x2838b7;
)_0x6a1c40['push'](_0x2de639);
return _0x6a1c40;

})
}
};
_0x23ee2f['pseudos']['nth']=_0x23ee2f['pseudos']['eq'];
for(_0x1d2d57 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x23ee2f['pseudos'][_0x1d2d57]=_0x4a1f4f(_0x1d2d57);
for(_0x1d2d57 in{
'submit':!0x0,'reset':!0x0
})_0x23ee2f['pseudos'][_0x1d2d57]=_0xf36ca9(_0x1d2d57);
_0x24980a['prototype']=_0x23ee2f['filters']=_0x23ee2f['pseudos'];
_0x23ee2f['setFilters']=new _0x24980a();
_0x3be590=_0x319c02['tokenize']=function(_0x29a28b,_0x1a4f43){
var _0x5ee517,_0x4c79ac,_0x55ef67,_0x4cf14c,_0x5a5490,_0x20126a,_0x2e107a;
if(_0x5a5490=_0x2aec30[_0x29a28b+'\x20'])return _0x1a4f43?0x0:_0x5a5490['slice'](0x0);
_0x5a5490=_0x29a28b;
_0x20126a=[];
for(_0x2e107a=_0x23ee2f['preFilter'];
_0x5a5490;
){
_0x5ee517&&!(_0x4c79ac=_0x3a6005['exec'](_0x5a5490))||(_0x4c79ac&&(_0x5a5490=_0x5a5490['slice'](_0x4c79ac[0x0]['length'])||_0x5a5490),_0x20126a['push'](_0x55ef67=[]));
_0x5ee517=!0x1;
(_0x4c79ac=_0x566530['exec'](_0x5a5490))&&(_0x5ee517=_0x4c79ac['shift'](),_0x55ef67['push']({
'value':_0x5ee517,'type':_0x4c79ac[0x0]['replace'](_0x104e1e,'\x20')
}),_0x5a5490=_0x5a5490['slice'](_0x5ee517['length']));
for(_0x4cf14c in _0x23ee2f['filter'])!(_0x4c79ac=_0x2d4cb0[_0x4cf14c]['exec'](_0x5a5490))||_0x2e107a[_0x4cf14c]&&!(_0x4c79ac=_0x2e107a[_0x4cf14c](_0x4c79ac))||(_0x5ee517=_0x4c79ac['shift'](),_0x55ef67['push']({
'value':_0x5ee517,'type':_0x4cf14c,'matches':_0x4c79ac
}),_0x5a5490=_0x5a5490['slice'](_0x5ee517['length']));
if(!_0x5ee517)break;

}return _0x1a4f43?_0x5a5490['length']:_0x5a5490?_0x319c02['error'](_0x29a28b):_0x2aec30(_0x29a28b,_0x20126a)['slice'](0x0);

};
_0x31ec79=(_0x365e60=_0x319c02['compile']=function(_0x2dc955,_0x326865){
var _0x7a9473,_0x4301aa=[],_0xdcbf51=[],_0x4d2b44=_0xe5d6ae[_0x2dc955+'\x20'];
if(!_0x4d2b44){
_0x326865||(_0x326865=_0x3be590(_0x2dc955));
for(_0x7a9473=_0x326865['length'];
_0x7a9473--;
)_0x4d2b44=_0x2bee87(_0x326865[_0x7a9473]),_0x4d2b44[_0x1acd4d]?_0x4301aa['push'](_0x4d2b44):_0xdcbf51['push'](_0x4d2b44);
_0x7a9473=_0xe5d6ae;
var _0x32b520=0x0<_0x4301aa['length'],_0x187a70=0x0<_0xdcbf51['length'],_0x4d2b44=function(_0x2e0847,_0x114e3e,_0x1a4f38,_0x18f8f2,_0x1736aa){
var _0x27ed35,_0x22f45e,_0x656194,_0x5b1767=0x0,_0x4dcf48='0',_0x2c001b=_0x2e0847&&[],_0x4aa972=[],_0x4229db=_0x4ea82c,_0x33efb7=_0x2e0847||_0x187a70&&_0x23ee2f['find']['TAG']('*',_0x1736aa),_0x43f90a=_0xdf5863+=null==_0x4229db?0x1:Math['random']()||0.1,_0xb426c0=_0x33efb7['length'];
for(_0x1736aa&&(_0x4ea82c=_0x114e3e===_0x27c248||_0x114e3e||_0x1736aa);
_0x4dcf48!==_0xb426c0&&null!=(_0x27ed35=_0x33efb7[_0x4dcf48]);
_0x4dcf48++){
if(_0x187a70&&_0x27ed35){
_0x22f45e=0x0;
for(_0x114e3e||_0x27ed35['ownerDocument']===_0x27c248||(_0x4a29c1(_0x27ed35),_0x1a4f38=!_0x56069c);
_0x656194=_0xdcbf51[_0x22f45e++];
)if(_0x656194(_0x27ed35,_0x114e3e||_0x27c248,_0x1a4f38)){
_0x18f8f2['push'](_0x27ed35);
break;

}_0x1736aa&&(_0xdf5863=_0x43f90a);

}_0x32b520&&((_0x27ed35=!_0x656194&&_0x27ed35)&&_0x5b1767--,_0x2e0847&&_0x2c001b['push'](_0x27ed35));

}if(_0x5b1767+=_0x4dcf48,_0x32b520&&_0x4dcf48!==_0x5b1767){
for(_0x22f45e=0x0;
_0x656194=_0x4301aa[_0x22f45e++];
)_0x656194(_0x2c001b,_0x4aa972,_0x114e3e,_0x1a4f38);
if(_0x2e0847){
if(0x0<_0x5b1767)for(;
_0x4dcf48--;
)_0x2c001b[_0x4dcf48]||_0x4aa972[_0x4dcf48]||(_0x4aa972[_0x4dcf48]=_0x50541f['call'](_0x18f8f2));
_0x4aa972=_0x3e4e1a(_0x4aa972);

}_0x53bf06['apply'](_0x18f8f2,_0x4aa972);
_0x1736aa&&!_0x2e0847&&0x0<_0x4aa972['length']&&0x1<_0x5b1767+_0x4301aa['length']&&_0x319c02['uniqueSort'](_0x18f8f2);

}return _0x1736aa&&(_0xdf5863=_0x43f90a,_0x4ea82c=_0x4229db),_0x2c001b;

},_0x4d2b44=_0x32b520?_0x366fa8(_0x4d2b44):_0x4d2b44,_0x4d2b44=_0x7a9473(_0x2dc955,_0x4d2b44);
_0x4d2b44['selector']=_0x2dc955;

}return _0x4d2b44;

},_0x4db81e=_0x319c02['select']=function(_0x4358ac,_0x13582e,_0x475591,_0xc72b7c){
var _0x358714,_0x2f81ca,_0x7e414a,_0x33a717,_0x23ddff,_0x511378='function'==typeof _0x4358ac&&_0x4358ac,_0x331f9a=!_0xc72b7c&&_0x3be590(_0x4358ac=_0x511378['selector']||_0x4358ac);
if(_0x475591=_0x475591||[],0x1===_0x331f9a['length']){
if(_0x2f81ca=_0x331f9a[0x0]=_0x331f9a[0x0]['slice'](0x0),0x2<_0x2f81ca['length']&&'ID'===(_0x7e414a=_0x2f81ca[0x0])['type']&&0x9===_0x13582e['nodeType']&&_0x56069c&&_0x23ee2f['relative'][_0x2f81ca[0x1]['type']]){
if(_0x13582e=(_0x23ee2f['find']['ID'](_0x7e414a['matches'][0x0]['replace'](_0x5f0e57,_0x5c7dfe),_0x13582e)||[])[0x0],!_0x13582e)return _0x475591;
_0x511378&&(_0x13582e=_0x13582e['parentNode']);
_0x4358ac=_0x4358ac['slice'](_0x2f81ca['shift']()['value']['length']);

}for(_0x358714=_0x2d4cb0['needsContext']['test'](_0x4358ac)?0x0:_0x2f81ca['length'];
_0x358714--&&!(_0x7e414a=_0x2f81ca[_0x358714],_0x23ee2f['relative'][_0x33a717=_0x7e414a['type']]);
)if((_0x23ddff=_0x23ee2f['find'][_0x33a717])&&(_0xc72b7c=_0x23ddff(_0x7e414a['matches'][0x0]['replace'](_0x5f0e57,_0x5c7dfe),_0x1a9280['test'](_0x2f81ca[0x0]['type'])&&_0x8cc2d2(_0x13582e['parentNode'])||_0x13582e))){
if(_0x2f81ca['splice'](_0x358714,0x1),_0x4358ac=_0xc72b7c['length']&&_0x96f55f(_0x2f81ca),!_0x4358ac)return _0x53bf06['apply'](_0x475591,_0xc72b7c),_0x475591;
break;

}
}return(_0x511378||_0x365e60(_0x4358ac,_0x331f9a))(_0xc72b7c,_0x13582e,!_0x56069c,_0x475591,!_0x13582e||_0x1a9280['test'](_0x4358ac)&&_0x8cc2d2(_0x13582e['parentNode'])||_0x13582e),_0x475591;

},_0x1b52a4['sortStable']=_0x1acd4d['split']('')['sort'](_0x95792f)['join']('')===_0x1acd4d,_0x1b52a4['detectDuplicates']=!!_0x5aa63f,_0x4a29c1(),_0x1b52a4['sortDetached']=_0x1640ae(function(_0x39bfb5){
return 0x1&_0x39bfb5['compareDocumentPosition'](_0x27c248['createElement']('fieldset'));

}),_0x1640ae(function(_0x4c0659){
return _0x4c0659['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x4c0659['firstChild']['getAttribute']('href');

})||_0x5429ff('type|href|height|width',function(_0xb9e549,_0x500559,_0x50c862){
if(!_0x50c862)return _0xb9e549['getAttribute'](_0x500559,'type'===_0x500559['toLowerCase']()?0x1:0x2);

}),_0x1b52a4['attributes']&&_0x1640ae(function(_0x2f9968){
return _0x2f9968['innerHTML']='<input/>',_0x2f9968['firstChild']['setAttribute']('value',''),''===_0x2f9968['firstChild']['getAttribute']('value');

})||_0x5429ff('value',function(_0x4ab778,_0x4c4ff5,_0x41f32e){
if(!_0x41f32e&&'input'===_0x4ab778['nodeName']['toLowerCase']())return _0x4ab778['defaultValue'];

}),_0x1640ae(function(_0x4ece65){
return null==_0x4ece65['getAttribute']('disabled');

})||_0x5429ff('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x2f58f3,_0x3a5e24,_0x4577c9){
var _0x372f94;
if(!_0x4577c9)return!0x0===_0x2f58f3[_0x3a5e24]?_0x3a5e24['toLowerCase']():(_0x372f94=_0x2f58f3['getAttributeNode'](_0x3a5e24))&&_0x372f94['specified']?_0x372f94['value']:null;

}),_0x319c02);
_0x3baa5c['find']=_0x31ec79;
_0x3baa5c['expr']=_0x31ec79['selectors'];
_0x3baa5c['expr'][':']=_0x3baa5c['expr']['pseudos'];
_0x3baa5c['uniqueSort']=_0x3baa5c['unique']=_0x31ec79['uniqueSort'];
_0x3baa5c['text']=_0x31ec79['getText'];
_0x3baa5c['isXMLDoc']=_0x31ec79['isXML'];
_0x3baa5c['contains']=_0x31ec79['contains'];
_0x3baa5c['escapeSelector']=_0x31ec79['escape'];
var _0x58e6a1=function(_0x5ee595,_0x2ba5a2,_0x161791){
for(var _0x3d5ce9=[],_0x112308=void 0x0!==_0x161791;
(_0x5ee595=_0x5ee595[_0x2ba5a2])&&0x9!==_0x5ee595['nodeType'];
)if(0x1===_0x5ee595['nodeType']){
if(_0x112308&&_0x3baa5c(_0x5ee595)['is'](_0x161791))break;
_0x3d5ce9['push'](_0x5ee595);

}return _0x3d5ce9;

},_0x22728d=function(_0x323a44,_0x40a7da){
for(var _0x42b10f=[];
_0x323a44;
_0x323a44=_0x323a44['nextSibling'])0x1===_0x323a44['nodeType']&&_0x323a44!==_0x40a7da&&_0x42b10f['push'](_0x323a44);
return _0x42b10f;

},_0x2de4da=_0x3baa5c['expr']['match']['needsContext'],_0x297e02=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x27d24d=/^.[^:#\[\.,]*$/;
_0x3baa5c['filter']=function(_0x37bd23,_0x1113a2,_0x507445){
var _0x2f8d71=_0x1113a2[0x0];
return _0x507445&&(_0x37bd23=':not('+_0x37bd23+')'),0x1===_0x1113a2['length']&&0x1===_0x2f8d71['nodeType']?_0x3baa5c['find']['matchesSelector'](_0x2f8d71,_0x37bd23)?[_0x2f8d71]:[]:_0x3baa5c['find']['matches'](_0x37bd23,_0x3baa5c['grep'](_0x1113a2,function(_0x3bfc6d){
return 0x1===_0x3bfc6d['nodeType'];

}));

};
_0x3baa5c['fn']['extend']({
'find':function(_0x5eb1a4){
var _0x27e1b9,_0x3c24be,_0x58ea0d=this['length'],_0x4d10be=this;
if('string'!=typeof _0x5eb1a4)return this['pushStack'](_0x3baa5c(_0x5eb1a4)['filter'](function(){
for(_0x27e1b9=0x0;
_0x27e1b9<_0x58ea0d;
_0x27e1b9++)if(_0x3baa5c['contains'](_0x4d10be[_0x27e1b9],this))return!0x0;

}));
_0x3c24be=this['pushStack']([]);
for(_0x27e1b9=0x0;
_0x27e1b9<_0x58ea0d;
_0x27e1b9++)_0x3baa5c['find'](_0x5eb1a4,_0x4d10be[_0x27e1b9],_0x3c24be);
return 0x1<_0x58ea0d?_0x3baa5c['uniqueSort'](_0x3c24be):_0x3c24be;

},'filter':function(_0x3f51aa){
return this['pushStack'](_0x22a142(this,_0x3f51aa||[],!0x1));

},'not':function(_0x3aec01){
return this['pushStack'](_0x22a142(this,_0x3aec01||[],!0x0));

},'is':function(_0x31f508){
return!!_0x22a142(this,'string'==typeof _0x31f508&&_0x2de4da['test'](_0x31f508)?_0x3baa5c(_0x31f508):_0x31f508||[],!0x1)['length'];

}
});
var _0xb08609,_0x718da1=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x3baa5c['fn']['init']=function(_0x1eaf97,_0x3cfb07,_0x1afc93){
var _0xf68997,_0x4a21b8;
if(!_0x1eaf97)return this;
if(_0x1afc93=_0x1afc93||_0xb08609,'string'==typeof _0x1eaf97){
if(_0xf68997='<'===_0x1eaf97[0x0]&&'>'===_0x1eaf97[_0x1eaf97['length']-0x1]&&0x3<=_0x1eaf97['length']?[null,_0x1eaf97,null]:_0x718da1['exec'](_0x1eaf97),!_0xf68997||!_0xf68997[0x1]&&_0x3cfb07)return!_0x3cfb07||_0x3cfb07['jquery']?(_0x3cfb07||_0x1afc93)['find'](_0x1eaf97):this['constructor'](_0x3cfb07)['find'](_0x1eaf97);
if(_0xf68997[0x1]){
if(_0x3cfb07=_0x3cfb07 instanceof _0x3baa5c?_0x3cfb07[0x0]:_0x3cfb07,_0x3baa5c['merge'](this,_0x3baa5c['parseHTML'](_0xf68997[0x1],_0x3cfb07&&_0x3cfb07['nodeType']?_0x3cfb07['ownerDocument']||_0x3cfb07:_0xa4e4a5,!0x0)),_0x297e02['test'](_0xf68997[0x1])&&_0x3baa5c['isPlainObject'](_0x3cfb07))for(_0xf68997 in _0x3cfb07)_0x3baa5c['isFunction'](this[_0xf68997])?this[_0xf68997](_0x3cfb07[_0xf68997]):this['attr'](_0xf68997,_0x3cfb07[_0xf68997]);
return this;

}return _0x4a21b8=_0xa4e4a5['getElementById'](_0xf68997[0x2]),_0x4a21b8&&(this[0x0]=_0x4a21b8,this['length']=0x1),this;

}return _0x1eaf97['nodeType']?(this[0x0]=_0x1eaf97,this['length']=0x1,this):_0x3baa5c['isFunction'](_0x1eaf97)?void 0x0!==_0x1afc93['ready']?_0x1afc93['ready'](_0x1eaf97):_0x1eaf97(_0x3baa5c):_0x3baa5c['makeArray'](_0x1eaf97,this);

})['prototype']=_0x3baa5c['fn'];
_0xb08609=_0x3baa5c(_0xa4e4a5);
var _0x48367a=/^(?:parents|prev(?:Until|All))/,_0x172734={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x3baa5c['fn']['extend']({
'has':function(_0x40ccad){
var _0x3028f8=_0x3baa5c(_0x40ccad,this),_0x29c069=_0x3028f8['length'];
return this['filter'](function(){
for(var _0x25b25f=0x0;
_0x25b25f<_0x29c069;
_0x25b25f++)if(_0x3baa5c['contains'](this,_0x3028f8[_0x25b25f]))return!0x0;

});

},'closest':function(_0x947dae,_0x1a26ce){
var _0x2379c4,_0x109471=0x0,_0x4d3edb=this['length'],_0x1db794=[],_0x77a3f='string'!=typeof _0x947dae&&_0x3baa5c(_0x947dae);
if(!_0x2de4da['test'](_0x947dae))for(;
_0x109471<_0x4d3edb;
_0x109471++)for(_0x2379c4=this[_0x109471];
_0x2379c4&&_0x2379c4!==_0x1a26ce;
_0x2379c4=_0x2379c4['parentNode'])if(0xb>_0x2379c4['nodeType']&&(_0x77a3f?-0x1<_0x77a3f['index'](_0x2379c4):0x1===_0x2379c4['nodeType']&&_0x3baa5c['find']['matchesSelector'](_0x2379c4,_0x947dae))){
_0x1db794['push'](_0x2379c4);
break;

}return this['pushStack'](0x1<_0x1db794['length']?_0x3baa5c['uniqueSort'](_0x1db794):_0x1db794);

},'index':function(_0x373ce1){
return _0x373ce1?'string'==typeof _0x373ce1?_0x2df639['call'](_0x3baa5c(_0x373ce1),this[0x0]):_0x2df639['call'](this,_0x373ce1['jquery']?_0x373ce1[0x0]:_0x373ce1):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x13db1f,_0x35fc52){
return this['pushStack'](_0x3baa5c['uniqueSort'](_0x3baa5c['merge'](this['get'](),_0x3baa5c(_0x13db1f,_0x35fc52))));

},'addBack':function(_0x172794){
return this['add'](null==_0x172794?this['prevObject']:this['prevObject']['filter'](_0x172794));

}
});
_0x3baa5c['each']({
'parent':function(_0x48ee2e){
return(_0x48ee2e=_0x48ee2e['parentNode'])&&0xb!==_0x48ee2e['nodeType']?_0x48ee2e:null;

},'parents':function(_0x2acb3f){
return _0x58e6a1(_0x2acb3f,'parentNode');

},'parentsUntil':function(_0x35585f,_0x18b96e,_0x4b7093){
return _0x58e6a1(_0x35585f,'parentNode',_0x4b7093);

},'next':function(_0x5d832b){
return _0x28a31d(_0x5d832b,'nextSibling');

},'prev':function(_0x7643ae){
return _0x28a31d(_0x7643ae,'previousSibling');

},'nextAll':function(_0x3bd965){
return _0x58e6a1(_0x3bd965,'nextSibling');

},'prevAll':function(_0x47966e){
return _0x58e6a1(_0x47966e,'previousSibling');

},'nextUntil':function(_0x360635,_0x1b8406,_0x190637){
return _0x58e6a1(_0x360635,'nextSibling',_0x190637);

},'prevUntil':function(_0x2510f2,_0x2fb522,_0x4352f4){
return _0x58e6a1(_0x2510f2,'previousSibling',_0x4352f4);

},'siblings':function(_0x3c0652){
return _0x22728d((_0x3c0652['parentNode']||{

})['firstChild'],_0x3c0652);

},'children':function(_0x155b77){
return _0x22728d(_0x155b77['firstChild']);

},'contents':function(_0x458c57){
return _0x35ffd8(_0x458c57,'iframe')?_0x458c57['contentDocument']:(_0x35ffd8(_0x458c57,'template')&&(_0x458c57=_0x458c57['content']||_0x458c57),_0x3baa5c['merge']([],_0x458c57['childNodes']));

}
},function(_0x3d1299,_0x5a590c){
_0x3baa5c['fn'][_0x3d1299]=function(_0x16ceae,_0x1f0096){
var _0x331e34=_0x3baa5c['map'](this,_0x5a590c,_0x16ceae);
return'Until'!==_0x3d1299['slice'](-0x5)&&(_0x1f0096=_0x16ceae),_0x1f0096&&'string'==typeof _0x1f0096&&(_0x331e34=_0x3baa5c['filter'](_0x1f0096,_0x331e34)),0x1<this['length']&&(_0x172734[_0x3d1299]||_0x3baa5c['uniqueSort'](_0x331e34),_0x48367a['test'](_0x3d1299)&&_0x331e34['reverse']()),this['pushStack'](_0x331e34);

};

});
var _0x1e6c18=/[^\x20\t\r\n\f]+/g;
_0x3baa5c['Callbacks']=function(_0x158e48){
var _0x34463a;
if('string'==typeof _0x158e48){
var _0x149103={

};
_0x34463a=(_0x3baa5c['each'](_0x158e48['match'](_0x1e6c18)||[],function(_0x52d26f,_0xdf7f33){
_0x149103[_0xdf7f33]=!0x0;

}),_0x149103);

}else _0x34463a=_0x3baa5c['extend']({

},_0x158e48);
_0x158e48=_0x34463a;
var _0x2606f7,_0x2f7bd4,_0x3138ce,_0x55f5e4,_0x55bd24=[],_0x4a1bc4=[],_0x129486=-0x1,_0x3de930=function(){
_0x55f5e4=_0x55f5e4||_0x158e48['once'];
for(_0x3138ce=_0x2606f7=!0x0;
_0x4a1bc4['length'];
_0x129486=-0x1)for(_0x2f7bd4=_0x4a1bc4['shift']();
++_0x129486<_0x55bd24['length'];
)!0x1===_0x55bd24[_0x129486]['apply'](_0x2f7bd4[0x0],_0x2f7bd4[0x1])&&_0x158e48['stopOnFalse']&&(_0x129486=_0x55bd24['length'],_0x2f7bd4=!0x1);
_0x158e48['memory']||(_0x2f7bd4=!0x1);
_0x2606f7=!0x1;
_0x55f5e4&&(_0x55bd24=_0x2f7bd4?[]:'');

},_0x385546={
'add':function(){
return _0x55bd24&&(_0x2f7bd4&&!_0x2606f7&&(_0x129486=_0x55bd24['length']-0x1,_0x4a1bc4['push'](_0x2f7bd4)),function _0x1223db(_0x216199){
_0x3baa5c['each'](_0x216199,function(_0x3a8085,_0x3aaceb){
_0x3baa5c['isFunction'](_0x3aaceb)?_0x158e48['unique']&&_0x385546['has'](_0x3aaceb)||_0x55bd24['push'](_0x3aaceb):_0x3aaceb&&_0x3aaceb['length']&&'string'!==_0x3baa5c['type'](_0x3aaceb)&&_0x1223db(_0x3aaceb);

});

}(arguments),_0x2f7bd4&&!_0x2606f7&&_0x3de930()),this;

},'remove':function(){
return _0x3baa5c['each'](arguments,function(_0x134bb8,_0x3e7731){
for(var _0x71c2ff;
-0x1<(_0x71c2ff=_0x3baa5c['inArray'](_0x3e7731,_0x55bd24,_0x71c2ff));
)_0x55bd24['splice'](_0x71c2ff,0x1),_0x71c2ff<=_0x129486&&_0x129486--;

}),this;

},'has':function(_0x4b7252){
return _0x4b7252?-0x1<_0x3baa5c['inArray'](_0x4b7252,_0x55bd24):0x0<_0x55bd24['length'];

},'empty':function(){
return _0x55bd24&&(_0x55bd24=[]),this;

},'disable':function(){
return _0x55f5e4=_0x4a1bc4=[],_0x55bd24=_0x2f7bd4='',this;

},'disabled':function(){
return!_0x55bd24;

},'lock':function(){
return _0x55f5e4=_0x4a1bc4=[],_0x2f7bd4||_0x2606f7||(_0x55bd24=_0x2f7bd4=''),this;

},'locked':function(){
return!!_0x55f5e4;

},'fireWith':function(_0x53ac7f,_0x59d9e0){
return _0x55f5e4||(_0x59d9e0=_0x59d9e0||[],_0x59d9e0=[_0x53ac7f,_0x59d9e0['slice']?_0x59d9e0['slice']():_0x59d9e0],_0x4a1bc4['push'](_0x59d9e0),_0x2606f7||_0x3de930()),this;

},'fire':function(){
return _0x385546['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x3138ce;

}
};
return _0x385546;

};
_0x3baa5c['extend']({
'Deferred':function(_0x21594a){
var _0x6912b1=[['notify','progress',_0x3baa5c['Callbacks']('memory'),_0x3baa5c['Callbacks']('memory'),0x2],['resolve','done',_0x3baa5c['Callbacks']('once\x20memory'),_0x3baa5c['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x3baa5c['Callbacks']('once\x20memory'),_0x3baa5c['Callbacks']('once\x20memory'),0x1,'rejected']],_0x58396e='pending',_0x2e2bc9={
'state':function(){
return _0x58396e;

},'always':function(){
return _0x21fad4['done'](arguments)['fail'](arguments),this;

},'catch':function(_0xed495){
return _0x2e2bc9['then'](null,_0xed495);

},'pipe':function(){
var _0x1b8ef8=arguments;
return _0x3baa5c['Deferred'](function(_0x51c1ba){
_0x3baa5c['each'](_0x6912b1,function(_0x7addd8,_0x74f486){
var _0x2d9f7f=_0x3baa5c['isFunction'](_0x1b8ef8[_0x74f486[0x4]])&&_0x1b8ef8[_0x74f486[0x4]];
_0x21fad4[_0x74f486[0x1]](function(){
var _0x297c3e=_0x2d9f7f&&_0x2d9f7f['apply'](this,arguments);
_0x297c3e&&_0x3baa5c['isFunction'](_0x297c3e['promise'])?_0x297c3e['promise']()['progress'](_0x51c1ba['notify'])['done'](_0x51c1ba['resolve'])['fail'](_0x51c1ba['reject']):_0x51c1ba[_0x74f486[0x0]+'With'](this,_0x2d9f7f?[_0x297c3e]:arguments);

});

});
_0x1b8ef8=null;

})['promise']();

},'then':function(_0x215745,_0x1fe58e,_0x5533cd){
function _0x461f4a(_0x538504,_0x205795,_0x25d2c0,_0x24b466){
return function(){
var _0x454a27=this,_0x1ac1f2=arguments,_0x42630f=function(){
var _0x330519,_0x202625;
if(!(_0x538504<_0xc5d0f7)){
if(_0x330519=_0x25d2c0['apply'](_0x454a27,_0x1ac1f2),_0x330519===_0x205795['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x202625=_0x330519&&('object'==typeof _0x330519||'function'==typeof _0x330519)&&_0x330519['then'];
_0x3baa5c['isFunction'](_0x202625)?_0x24b466?_0x202625['call'](_0x330519,_0x461f4a(_0xc5d0f7,_0x205795,_0x47145a,_0x24b466),_0x461f4a(_0xc5d0f7,_0x205795,_0x3d7e24,_0x24b466)):(_0xc5d0f7++,_0x202625['call'](_0x330519,_0x461f4a(_0xc5d0f7,_0x205795,_0x47145a,_0x24b466),_0x461f4a(_0xc5d0f7,_0x205795,_0x3d7e24,_0x24b466),_0x461f4a(_0xc5d0f7,_0x205795,_0x47145a,_0x205795['notifyWith']))):(_0x25d2c0!==_0x47145a&&(_0x454a27=void 0x0,_0x1ac1f2=[_0x330519]),(_0x24b466||_0x205795['resolveWith'])(_0x454a27,_0x1ac1f2));

}
},_0x3ed32e=_0x24b466?_0x42630f:function(){
try{
_0x42630f();

}catch(_0x2bd516){
_0x3baa5c['Deferred']['exceptionHook']&&_0x3baa5c['Deferred']['exceptionHook'](_0x2bd516,_0x3ed32e['stackTrace']),_0x538504+0x1>=_0xc5d0f7&&(_0x25d2c0!==_0x3d7e24&&(_0x454a27=void 0x0,_0x1ac1f2=[_0x2bd516]),_0x205795['rejectWith'](_0x454a27,_0x1ac1f2));

}
};
_0x538504?_0x3ed32e():(_0x3baa5c['Deferred']['getStackHook']&&(_0x3ed32e['stackTrace']=_0x3baa5c['Deferred']['getStackHook']()),_0x50b805['setTimeout'](_0x3ed32e));

};

}var _0xc5d0f7=0x0;
return _0x3baa5c['Deferred'](function(_0x40d84d){
_0x6912b1[0x0][0x3]['add'](_0x461f4a(0x0,_0x40d84d,_0x3baa5c['isFunction'](_0x5533cd)?_0x5533cd:_0x47145a,_0x40d84d['notifyWith']));
_0x6912b1[0x1][0x3]['add'](_0x461f4a(0x0,_0x40d84d,_0x3baa5c['isFunction'](_0x215745)?_0x215745:_0x47145a));
_0x6912b1[0x2][0x3]['add'](_0x461f4a(0x0,_0x40d84d,_0x3baa5c['isFunction'](_0x1fe58e)?_0x1fe58e:_0x3d7e24));

})['promise']();

},'promise':function(_0x1c5321){
return null!=_0x1c5321?_0x3baa5c['extend'](_0x1c5321,_0x2e2bc9):_0x2e2bc9;

}
},_0x21fad4={

};
return _0x3baa5c['each'](_0x6912b1,function(_0x12b37e,_0x5163e4){
var _0xe89428=_0x5163e4[0x2],_0x860660=_0x5163e4[0x5];
_0x2e2bc9[_0x5163e4[0x1]]=_0xe89428['add'];
_0x860660&&_0xe89428['add'](function(){
_0x58396e=_0x860660;

},_0x6912b1[0x3-_0x12b37e][0x2]['disable'],_0x6912b1[0x0][0x2]['lock']);
_0xe89428['add'](_0x5163e4[0x3]['fire']);
_0x21fad4[_0x5163e4[0x0]]=function(){
return _0x21fad4[_0x5163e4[0x0]+'With'](this===_0x21fad4?void 0x0:this,arguments),this;

};
_0x21fad4[_0x5163e4[0x0]+'With']=_0xe89428['fireWith'];

}),_0x2e2bc9['promise'](_0x21fad4),_0x21594a&&_0x21594a['call'](_0x21fad4,_0x21fad4),_0x21fad4;

},'when':function(_0x370221){
var _0x41ba1d=arguments['length'],_0x179b7c=_0x41ba1d,_0x4e87a9=Array(_0x179b7c),_0x101862=_0x5ec49f['call'](arguments),_0x3dbf96=_0x3baa5c['Deferred'](),_0x505ccc=function(_0xcde858){
return function(_0x16be9a){
_0x4e87a9[_0xcde858]=this;
_0x101862[_0xcde858]=0x1<arguments['length']?_0x5ec49f['call'](arguments):_0x16be9a;
--_0x41ba1d||_0x3dbf96['resolveWith'](_0x4e87a9,_0x101862);

};

};
if(0x1>=_0x41ba1d&&(_0x12fd7b(_0x370221,_0x3dbf96['done'](_0x505ccc(_0x179b7c))['resolve'],_0x3dbf96['reject'],!_0x41ba1d),'pending'===_0x3dbf96['state']()||_0x3baa5c['isFunction'](_0x101862[_0x179b7c]&&_0x101862[_0x179b7c]['then'])))return _0x3dbf96['then']();
for(;
_0x179b7c--;
)_0x12fd7b(_0x101862[_0x179b7c],_0x505ccc(_0x179b7c),_0x3dbf96['reject']);
return _0x3dbf96['promise']();

}
});
var _0x5849fe=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x3baa5c['Deferred']['exceptionHook']=function(_0x5a2389,_0x5c43e3){
_0x50b805['console']&&_0x50b805['console']['warn']&&_0x5a2389&&_0x5849fe['test'](_0x5a2389['name'])&&_0x50b805['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x5a2389['message'],_0x5a2389['stack'],_0x5c43e3);

};
_0x3baa5c['readyException']=function(_0x44e921){
_0x50b805['setTimeout'](function(){
throw _0x44e921;

});

};
var _0x3bac52=_0x3baa5c['Deferred']();
_0x3baa5c['fn']['ready']=function(_0x56d99a){
return _0x3bac52['then'](_0x56d99a)['catch'](function(_0x3d4daf){
_0x3baa5c['readyException'](_0x3d4daf);

}),this;

};
_0x3baa5c['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x4b1d83){
(!0x0===_0x4b1d83?--_0x3baa5c['readyWait']:_0x3baa5c['isReady'])||(_0x3baa5c['isReady']=!0x0,!0x0!==_0x4b1d83&&0x0<--_0x3baa5c['readyWait']||_0x3bac52['resolveWith'](_0xa4e4a5,[_0x3baa5c]));

}
});
_0x3baa5c['ready']['then']=_0x3bac52['then'];
'complete'===_0xa4e4a5['readyState']||'loading'!==_0xa4e4a5['readyState']&&!_0xa4e4a5['documentElement']['doScroll']?_0x50b805['setTimeout'](_0x3baa5c['ready']):(_0xa4e4a5['addEventListener']('DOMContentLoaded',_0x49de10),_0x50b805['addEventListener']('load',_0x49de10));
var _0x1ce739=function(_0x1dc077,_0x5ba9dd,_0x3663f6,_0x26cc06,_0x1bee37,_0x15f6fb,_0x37da1c){
var _0x47d15b=0x0,_0x1bc81a=_0x1dc077['length'],_0xb409fd=null==_0x3663f6;
if('object'===_0x3baa5c['type'](_0x3663f6))for(_0x47d15b in(_0x1bee37=!0x0,_0x3663f6))_0x1ce739(_0x1dc077,_0x5ba9dd,_0x47d15b,_0x3663f6[_0x47d15b],!0x0,_0x15f6fb,_0x37da1c);
else if(void 0x0!==_0x26cc06&&(_0x1bee37=!0x0,_0x3baa5c['isFunction'](_0x26cc06)||(_0x37da1c=!0x0),_0xb409fd&&(_0x37da1c?(_0x5ba9dd['call'](_0x1dc077,_0x26cc06),_0x5ba9dd=null):(_0xb409fd=_0x5ba9dd,_0x5ba9dd=function(_0x549187,_0x39d2a0,_0x5104e0){
return _0xb409fd['call'](_0x3baa5c(_0x549187),_0x5104e0);

})),_0x5ba9dd))for(;
_0x47d15b<_0x1bc81a;
_0x47d15b++)_0x5ba9dd(_0x1dc077[_0x47d15b],_0x3663f6,_0x37da1c?_0x26cc06:_0x26cc06['call'](_0x1dc077[_0x47d15b],_0x47d15b,_0x5ba9dd(_0x1dc077[_0x47d15b],_0x3663f6)));
return _0x1bee37?_0x1dc077:_0xb409fd?_0x5ba9dd['call'](_0x1dc077):_0x1bc81a?_0x5ba9dd(_0x1dc077[0x0],_0x3663f6):_0x15f6fb;

},_0x18e33f=function(_0x390c21){
return 0x1===_0x390c21['nodeType']||0x9===_0x390c21['nodeType']||!+_0x390c21['nodeType'];

};
_0x4fb8d4['uid']=0x1;
_0x4fb8d4['prototype']={
'cache':function(_0x5c414f){
var _0x59ff2f=_0x5c414f[this['expando']];
return _0x59ff2f||(_0x59ff2f={

},_0x18e33f(_0x5c414f)&&(_0x5c414f['nodeType']?_0x5c414f[this['expando']]=_0x59ff2f:Object['defineProperty'](_0x5c414f,this['expando'],{
'value':_0x59ff2f,'configurable':!0x0
}))),_0x59ff2f;

},'set':function(_0x1c177e,_0x333fda,_0x4999d6){
var _0x185290;
_0x1c177e=this['cache'](_0x1c177e);
if('string'==typeof _0x333fda)_0x1c177e[_0x3baa5c['camelCase'](_0x333fda)]=_0x4999d6;
else for(_0x185290 in _0x333fda)_0x1c177e[_0x3baa5c['camelCase'](_0x185290)]=_0x333fda[_0x185290];
return _0x1c177e;

},'get':function(_0x5d15e2,_0x454a8b){
return void 0x0===_0x454a8b?this['cache'](_0x5d15e2):_0x5d15e2[this['expando']]&&_0x5d15e2[this['expando']][_0x3baa5c['camelCase'](_0x454a8b)];

},'access':function(_0x3ed557,_0x16af39,_0x10a74e){
return void 0x0===_0x16af39||_0x16af39&&'string'==typeof _0x16af39&&void 0x0===_0x10a74e?this['get'](_0x3ed557,_0x16af39):(this['set'](_0x3ed557,_0x16af39,_0x10a74e),void 0x0!==_0x10a74e?_0x10a74e:_0x16af39);

},'remove':function(_0x34d706,_0x27991a){
var _0x4c051a,_0x100a57=_0x34d706[this['expando']];
if(void 0x0!==_0x100a57){
if(void 0x0!==_0x27991a){
Array['isArray'](_0x27991a)?_0x27991a=_0x27991a['map'](_0x3baa5c['camelCase']):(_0x27991a=_0x3baa5c['camelCase'](_0x27991a),_0x27991a=_0x27991a in _0x100a57?[_0x27991a]:_0x27991a['match'](_0x1e6c18)||[]);
for(_0x4c051a=_0x27991a['length'];
_0x4c051a--;
)delete _0x100a57[_0x27991a[_0x4c051a]];

}(void 0x0===_0x27991a||_0x3baa5c['isEmptyObject'](_0x100a57))&&(_0x34d706['nodeType']?_0x34d706[this['expando']]=void 0x0:delete _0x34d706[this['expando']]);

}
},'hasData':function(_0x467bfc){
_0x467bfc=_0x467bfc[this['expando']];
return void 0x0!==_0x467bfc&&!_0x3baa5c['isEmptyObject'](_0x467bfc);

}
};
var _0x16bc1c=new _0x4fb8d4(),_0x3201f7=new _0x4fb8d4(),_0x274910=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x497c7a=/[A-Z]/g;
_0x3baa5c['extend']({
'hasData':function(_0x3a373e){
return _0x3201f7['hasData'](_0x3a373e)||_0x16bc1c['hasData'](_0x3a373e);

},'data':function(_0x16d667,_0x53fe7d,_0x497c5d){
return _0x3201f7['access'](_0x16d667,_0x53fe7d,_0x497c5d);

},'removeData':function(_0x3c53b,_0x37448a){
_0x3201f7['remove'](_0x3c53b,_0x37448a);

},'_data':function(_0x438197,_0x1c6f29,_0xe588d3){
return _0x16bc1c['access'](_0x438197,_0x1c6f29,_0xe588d3);

},'_removeData':function(_0x2fdfa4,_0x326b3f){
_0x16bc1c['remove'](_0x2fdfa4,_0x326b3f);

}
});
_0x3baa5c['fn']['extend']({
'data':function(_0x4ce31f,_0x1a4438){
var _0x528fd8,_0x160bde,_0x4bc11a,_0x4ab3fa=this[0x0],_0x50207a=_0x4ab3fa&&_0x4ab3fa['attributes'];
if(void 0x0===_0x4ce31f){
if(this['length']&&(_0x4bc11a=_0x3201f7['get'](_0x4ab3fa),0x1===_0x4ab3fa['nodeType']&&!_0x16bc1c['get'](_0x4ab3fa,'hasDataAttrs'))){
for(_0x528fd8=_0x50207a['length'];
_0x528fd8--;
)_0x50207a[_0x528fd8]&&(_0x160bde=_0x50207a[_0x528fd8]['name'],0x0===_0x160bde['indexOf']('data-')&&(_0x160bde=_0x3baa5c['camelCase'](_0x160bde['slice'](0x5)),_0x4d7ca7(_0x4ab3fa,_0x160bde,_0x4bc11a[_0x160bde])));
_0x16bc1c['set'](_0x4ab3fa,'hasDataAttrs',!0x0);

}return _0x4bc11a;

}return'object'==typeof _0x4ce31f?this['each'](function(){
_0x3201f7['set'](this,_0x4ce31f);

}):_0x1ce739(this,function(_0x424559){
var _0x44161b;
if(_0x4ab3fa&&void 0x0===_0x424559){
if((_0x44161b=_0x3201f7['get'](_0x4ab3fa,_0x4ce31f),void 0x0!==_0x44161b)||(_0x44161b=_0x4d7ca7(_0x4ab3fa,_0x4ce31f),void 0x0!==_0x44161b))return _0x44161b;

}else this['each'](function(){
_0x3201f7['set'](this,_0x4ce31f,_0x424559);

});

},null,_0x1a4438,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x1ced9f){
return this['each'](function(){
_0x3201f7['remove'](this,_0x1ced9f);

});

}
});
_0x3baa5c['extend']({
'queue':function(_0x3e985f,_0x22a001,_0x2e9d59){
var _0xb8d931;
if(_0x3e985f)return _0x22a001=(_0x22a001||'fx')+'queue',_0xb8d931=_0x16bc1c['get'](_0x3e985f,_0x22a001),_0x2e9d59&&(!_0xb8d931||Array['isArray'](_0x2e9d59)?_0xb8d931=_0x16bc1c['access'](_0x3e985f,_0x22a001,_0x3baa5c['makeArray'](_0x2e9d59)):_0xb8d931['push'](_0x2e9d59)),_0xb8d931||[];

},'dequeue':function(_0x4c6259,_0x4be701){
_0x4be701=_0x4be701||'fx';
var _0x5f2e44=_0x3baa5c['queue'](_0x4c6259,_0x4be701),_0x32ff98=_0x5f2e44['length'],_0x12a10a=_0x5f2e44['shift'](),_0x359aa7=_0x3baa5c['_queueHooks'](_0x4c6259,_0x4be701),_0x562a4d=function(){
_0x3baa5c['dequeue'](_0x4c6259,_0x4be701);

};
'inprogress'===_0x12a10a&&(_0x12a10a=_0x5f2e44['shift'](),_0x32ff98--);
_0x12a10a&&('fx'===_0x4be701&&_0x5f2e44['unshift']('inprogress'),delete _0x359aa7['stop'],_0x12a10a['call'](_0x4c6259,_0x562a4d,_0x359aa7));
!_0x32ff98&&_0x359aa7&&_0x359aa7['empty']['fire']();

},'_queueHooks':function(_0x9ff425,_0x1ece52){
var _0x2144ab=_0x1ece52+'queueHooks';
return _0x16bc1c['get'](_0x9ff425,_0x2144ab)||_0x16bc1c['access'](_0x9ff425,_0x2144ab,{
'empty':_0x3baa5c['Callbacks']('once\x20memory')['add'](function(){
_0x16bc1c['remove'](_0x9ff425,[_0x1ece52+'queue',_0x2144ab]);

})
});

}
});
_0x3baa5c['fn']['extend']({
'queue':function(_0x26da48,_0x4bdc1e){
var _0xd023cc=0x2;
return'string'!=typeof _0x26da48&&(_0x4bdc1e=_0x26da48,_0x26da48='fx',_0xd023cc--),arguments['length']<_0xd023cc?_0x3baa5c['queue'](this[0x0],_0x26da48):void 0x0===_0x4bdc1e?this:this['each'](function(){
var _0x3fdfd8=_0x3baa5c['queue'](this,_0x26da48,_0x4bdc1e);
_0x3baa5c['_queueHooks'](this,_0x26da48);
'fx'===_0x26da48&&'inprogress'!==_0x3fdfd8[0x0]&&_0x3baa5c['dequeue'](this,_0x26da48);

});

},'dequeue':function(_0x37dc70){
return this['each'](function(){
_0x3baa5c['dequeue'](this,_0x37dc70);

});

},'clearQueue':function(_0x35ea67){
return this['queue'](_0x35ea67||'fx',[]);

},'promise':function(_0x537dda,_0x2f5c3c){
var _0x190732,_0x37350f=0x1,_0x57c8d4=_0x3baa5c['Deferred'](),_0x4a7dd3=this,_0x39effc=this['length'],_0x3261bd=function(){
--_0x37350f||_0x57c8d4['resolveWith'](_0x4a7dd3,[_0x4a7dd3]);

};
'string'!=typeof _0x537dda&&(_0x2f5c3c=_0x537dda,_0x537dda=void 0x0);
for(_0x537dda=_0x537dda||'fx';
_0x39effc--;
)(_0x190732=_0x16bc1c['get'](_0x4a7dd3[_0x39effc],_0x537dda+'queueHooks'))&&_0x190732['empty']&&(_0x37350f++,_0x190732['empty']['add'](_0x3261bd));
return _0x3261bd(),_0x57c8d4['promise'](_0x2f5c3c);

}
});
var _0x26f093=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x3af941=RegExp('^(?:([+-])=|)('+_0x26f093+')([a-z%]*)$','i'),_0xaf9c60=['Top','Right','Bottom','Left'],_0x172327=function(_0x112387,_0x8fe324){
return _0x112387=_0x8fe324||_0x112387,'none'===_0x112387['style']['display']||''===_0x112387['style']['display']&&_0x3baa5c['contains'](_0x112387['ownerDocument'],_0x112387)&&'none'===_0x3baa5c['css'](_0x112387,'display');

},_0x2900ae=function(_0x350e34,_0x28b54d,_0x387fe3,_0x518e20){
var _0x58026b,_0x433ba1={

};
for(_0x58026b in _0x28b54d)_0x433ba1[_0x58026b]=_0x350e34['style'][_0x58026b],_0x350e34['style'][_0x58026b]=_0x28b54d[_0x58026b];
_0x387fe3=_0x387fe3['apply'](_0x350e34,_0x518e20||[]);
for(_0x58026b in _0x28b54d)_0x350e34['style'][_0x58026b]=_0x433ba1[_0x58026b];
return _0x387fe3;

},_0x434997={

};
_0x3baa5c['fn']['extend']({
'show':function(){
return _0x1fc534(this,!0x0);

},'hide':function(){
return _0x1fc534(this);

},'toggle':function(_0x475062){
return'boolean'==typeof _0x475062?_0x475062?this['show']():this['hide']():this['each'](function(){
_0x172327(this)?_0x3baa5c(this)['show']():_0x3baa5c(this)['hide']();

});

}
});
var _0x1c96ec=/^(?:checkbox|radio)$/i,_0x1e8733=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x9b55d6=/^$|\/(?:java|ecma)script/i,_0xab2549={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0xab2549['optgroup']=_0xab2549['option'];
_0xab2549['tbody']=_0xab2549['tfoot']=_0xab2549['colgroup']=_0xab2549['caption']=_0xab2549['thead'];
_0xab2549['th']=_0xab2549['td'];
var _0x2184b8=/<|&#?\w+;
/,_0x4bd952=_0xa4e4a5['createDocumentFragment']()['appendChild'](_0xa4e4a5['createElement']('div')),_0x414a47=_0xa4e4a5['createElement']('input');
_0x414a47['setAttribute']('type','radio');
_0x414a47['setAttribute']('checked','checked');
_0x414a47['setAttribute']('name','t');
_0x4bd952['appendChild'](_0x414a47);
_0x81862a['checkClone']=_0x4bd952['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x4bd952['innerHTML']='<textarea>x</textarea>';
_0x81862a['noCloneChecked']=!!_0x4bd952['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x25279d=_0xa4e4a5['documentElement'],_0x268d34=/^key/,_0x1442ab=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x5e17e4=/^([^.]*)(?:\.(.+)|)/;
_0x3baa5c['event']={
'global':{

},'add':function(_0x3449ad,_0x3fc2a0,_0x3e875b,_0x2d830a,_0x5c4838){
var _0x2be0fa,_0x3e3759,_0x1ebab2,_0x2090d7,_0x145b6a,_0x415db2,_0xe08ebe,_0x43e0e5,_0x490302,_0x2b0a24;
if(_0x145b6a=_0x16bc1c['get'](_0x3449ad)){
_0x3e875b['handler']&&(_0x2be0fa=_0x3e875b,_0x3e875b=_0x2be0fa['handler'],_0x5c4838=_0x2be0fa['selector']);
_0x5c4838&&_0x3baa5c['find']['matchesSelector'](_0x25279d,_0x5c4838);
_0x3e875b['guid']||(_0x3e875b['guid']=_0x3baa5c['guid']++);
(_0x2090d7=_0x145b6a['events'])||(_0x2090d7=_0x145b6a['events']={

});
(_0x3e3759=_0x145b6a['handle'])||(_0x3e3759=_0x145b6a['handle']=function(_0x5ec30b){
return'undefined'!=typeof _0x3baa5c&&_0x3baa5c['event']['triggered']!==_0x5ec30b['type']?_0x3baa5c['event']['dispatch']['apply'](_0x3449ad,arguments):void 0x0;

});
_0x3fc2a0=(_0x3fc2a0||'')['match'](_0x1e6c18)||[''];
for(_0x145b6a=_0x3fc2a0['length'];
_0x145b6a--;
)_0x1ebab2=_0x5e17e4['exec'](_0x3fc2a0[_0x145b6a])||[],_0x490302=_0x2b0a24=_0x1ebab2[0x1],_0x1ebab2=(_0x1ebab2[0x2]||'')['split']('.')['sort'](),_0x490302&&(_0xe08ebe=_0x3baa5c['event']['special'][_0x490302]||{

},_0x490302=(_0x5c4838?_0xe08ebe['delegateType']:_0xe08ebe['bindType'])||_0x490302,_0xe08ebe=_0x3baa5c['event']['special'][_0x490302]||{

},_0x415db2=_0x3baa5c['extend']({
'type':_0x490302,'origType':_0x2b0a24,'data':_0x2d830a,'handler':_0x3e875b,'guid':_0x3e875b['guid'],'selector':_0x5c4838,'needsContext':_0x5c4838&&_0x3baa5c['expr']['match']['needsContext']['test'](_0x5c4838),'namespace':_0x1ebab2['join']('.')
},_0x2be0fa),(_0x43e0e5=_0x2090d7[_0x490302])||(_0x43e0e5=_0x2090d7[_0x490302]=[],_0x43e0e5['delegateCount']=0x0,_0xe08ebe['setup']&&!0x1!==_0xe08ebe['setup']['call'](_0x3449ad,_0x2d830a,_0x1ebab2,_0x3e3759)||_0x3449ad['addEventListener']&&_0x3449ad['addEventListener'](_0x490302,_0x3e3759)),_0xe08ebe['add']&&(_0xe08ebe['add']['call'](_0x3449ad,_0x415db2),_0x415db2['handler']['guid']||(_0x415db2['handler']['guid']=_0x3e875b['guid'])),_0x5c4838?_0x43e0e5['splice'](_0x43e0e5['delegateCount']++,0x0,_0x415db2):_0x43e0e5['push'](_0x415db2),_0x3baa5c['event']['global'][_0x490302]=!0x0);

}
},'remove':function(_0x855c0,_0x1dcd9b,_0x3efc04,_0x44acc5,_0x5a25f9){
var _0x546913,_0x43b898,_0x1c9410,_0x564830,_0x5bc9e4,_0x5850b1,_0x753965,_0x1b9267,_0x3506e7,_0x435187,_0x45ecd0,_0x2b4a24=_0x16bc1c['hasData'](_0x855c0)&&_0x16bc1c['get'](_0x855c0);
if(_0x2b4a24&&(_0x564830=_0x2b4a24['events'])){
_0x1dcd9b=(_0x1dcd9b||'')['match'](_0x1e6c18)||[''];
for(_0x5bc9e4=_0x1dcd9b['length'];
_0x5bc9e4--;
)if(_0x1c9410=_0x5e17e4['exec'](_0x1dcd9b[_0x5bc9e4])||[],_0x3506e7=_0x45ecd0=_0x1c9410[0x1],_0x435187=(_0x1c9410[0x2]||'')['split']('.')['sort'](),_0x3506e7){
_0x753965=_0x3baa5c['event']['special'][_0x3506e7]||{

};
_0x3506e7=(_0x44acc5?_0x753965['delegateType']:_0x753965['bindType'])||_0x3506e7;
_0x1b9267=_0x564830[_0x3506e7]||[];
_0x1c9410=_0x1c9410[0x2]&&RegExp('(^|\x5c.)'+_0x435187['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x43b898=_0x546913=_0x1b9267['length'];
_0x546913--;
)_0x5850b1=_0x1b9267[_0x546913],!_0x5a25f9&&_0x45ecd0!==_0x5850b1['origType']||_0x3efc04&&_0x3efc04['guid']!==_0x5850b1['guid']||_0x1c9410&&!_0x1c9410['test'](_0x5850b1['namespace'])||_0x44acc5&&_0x44acc5!==_0x5850b1['selector']&&('**'!==_0x44acc5||!_0x5850b1['selector'])||(_0x1b9267['splice'](_0x546913,0x1),_0x5850b1['selector']&&_0x1b9267['delegateCount']--,_0x753965['remove']&&_0x753965['remove']['call'](_0x855c0,_0x5850b1));
_0x43b898&&!_0x1b9267['length']&&(_0x753965['teardown']&&!0x1!==_0x753965['teardown']['call'](_0x855c0,_0x435187,_0x2b4a24['handle'])||_0x3baa5c['removeEvent'](_0x855c0,_0x3506e7,_0x2b4a24['handle']),delete _0x564830[_0x3506e7]);

}else for(_0x3506e7 in _0x564830)_0x3baa5c['event']['remove'](_0x855c0,_0x3506e7+_0x1dcd9b[_0x5bc9e4],_0x3efc04,_0x44acc5,!0x0);
_0x3baa5c['isEmptyObject'](_0x564830)&&_0x16bc1c['remove'](_0x855c0,'handle\x20events');

}
},'dispatch':function(_0x591cb9){
var _0x2bd9a5=_0x3baa5c['event']['fix'](_0x591cb9),_0x137d3f,_0x58ab2f,_0x20d5ba,_0x224f44,_0x3e82a0,_0x23652e,_0xe99d03=Array(arguments['length']);
_0x58ab2f=(_0x16bc1c['get'](this,'events')||{

})[_0x2bd9a5['type']]||[];
var _0x18b743=_0x3baa5c['event']['special'][_0x2bd9a5['type']]||{

};
_0xe99d03[0x0]=_0x2bd9a5;
for(_0x137d3f=0x1;
_0x137d3f<arguments['length'];
_0x137d3f++)_0xe99d03[_0x137d3f]=arguments[_0x137d3f];
if(_0x2bd9a5['delegateTarget']=this,!_0x18b743['preDispatch']||!0x1!==_0x18b743['preDispatch']['call'](this,_0x2bd9a5)){
_0x23652e=_0x3baa5c['event']['handlers']['call'](this,_0x2bd9a5,_0x58ab2f);
for(_0x137d3f=0x0;
(_0x224f44=_0x23652e[_0x137d3f++])&&!_0x2bd9a5['isPropagationStopped']();
){
_0x2bd9a5['currentTarget']=_0x224f44['elem'];
for(_0x58ab2f=0x0;
(_0x3e82a0=_0x224f44['handlers'][_0x58ab2f++])&&!_0x2bd9a5['isImmediatePropagationStopped']();
)_0x2bd9a5['rnamespace']&&!_0x2bd9a5['rnamespace']['test'](_0x3e82a0['namespace'])||(_0x2bd9a5['handleObj']=_0x3e82a0,_0x2bd9a5['data']=_0x3e82a0['data'],_0x20d5ba=((_0x3baa5c['event']['special'][_0x3e82a0['origType']]||{

})['handle']||_0x3e82a0['handler'])['apply'](_0x224f44['elem'],_0xe99d03),void 0x0!==_0x20d5ba&&!0x1===(_0x2bd9a5['result']=_0x20d5ba)&&(_0x2bd9a5['preventDefault'](),_0x2bd9a5['stopPropagation']()));

}return _0x18b743['postDispatch']&&_0x18b743['postDispatch']['call'](this,_0x2bd9a5),_0x2bd9a5['result'];

}
},'handlers':function(_0x211099,_0x4542eb){
var _0x5e96d0,_0x3cb914,_0x339816,_0x483a4c,_0x2a4597,_0x36c774=[],_0x402968=_0x4542eb['delegateCount'],_0x362981=_0x211099['target'];
if(_0x402968&&_0x362981['nodeType']&&!('click'===_0x211099['type']&&0x1<=_0x211099['button']))for(;
_0x362981!==this;
_0x362981=_0x362981['parentNode']||this)if(0x1===_0x362981['nodeType']&&('click'!==_0x211099['type']||!0x0!==_0x362981['disabled'])){
_0x483a4c=[];
_0x2a4597={

};
for(_0x5e96d0=0x0;
_0x5e96d0<_0x402968;
_0x5e96d0++)_0x3cb914=_0x4542eb[_0x5e96d0],_0x339816=_0x3cb914['selector']+'\x20',void 0x0===_0x2a4597[_0x339816]&&(_0x2a4597[_0x339816]=_0x3cb914['needsContext']?-0x1<_0x3baa5c(_0x339816,this)['index'](_0x362981):_0x3baa5c['find'](_0x339816,this,null,[_0x362981])['length']),_0x2a4597[_0x339816]&&_0x483a4c['push'](_0x3cb914);
_0x483a4c['length']&&_0x36c774['push']({
'elem':_0x362981,'handlers':_0x483a4c
});

}return _0x362981=this,_0x402968<_0x4542eb['length']&&_0x36c774['push']({
'elem':_0x362981,'handlers':_0x4542eb['slice'](_0x402968)
}),_0x36c774;

},'addProp':function(_0x45078f,_0x4a6302){
Object['defineProperty'](_0x3baa5c['Event']['prototype'],_0x45078f,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x3baa5c['isFunction'](_0x4a6302)?function(){
if(this['originalEvent'])return _0x4a6302(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x45078f];

},'set':function(_0x2dd3b5){
Object['defineProperty'](this,_0x45078f,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x2dd3b5
});

}
});

},'fix':function(_0x219649){
return _0x219649[_0x3baa5c['expando']]?_0x219649:new _0x3baa5c['Event'](_0x219649);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x403a4a()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x403a4a()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x35ffd8(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x1ab701){
return _0x35ffd8(_0x1ab701['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x51eebc){
void 0x0!==_0x51eebc['result']&&_0x51eebc['originalEvent']&&(_0x51eebc['originalEvent']['returnValue']=_0x51eebc['result']);

}
}
}
};
_0x3baa5c['removeEvent']=function(_0x522076,_0xe42ea4,_0x2be178){
_0x522076['removeEventListener']&&_0x522076['removeEventListener'](_0xe42ea4,_0x2be178);

};
_0x3baa5c['Event']=function(_0x2581b5,_0x4f6d0d){
return this instanceof _0x3baa5c['Event']?(_0x2581b5&&_0x2581b5['type']?(this['originalEvent']=_0x2581b5,this['type']=_0x2581b5['type'],this['isDefaultPrevented']=_0x2581b5['defaultPrevented']||void 0x0===_0x2581b5['defaultPrevented']&&!0x1===_0x2581b5['returnValue']?_0x4d2efa:_0x10fa76,this['target']=_0x2581b5['target']&&0x3===_0x2581b5['target']['nodeType']?_0x2581b5['target']['parentNode']:_0x2581b5['target'],this['currentTarget']=_0x2581b5['currentTarget'],this['relatedTarget']=_0x2581b5['relatedTarget']):this['type']=_0x2581b5,_0x4f6d0d&&_0x3baa5c['extend'](this,_0x4f6d0d),this['timeStamp']=_0x2581b5&&_0x2581b5['timeStamp']||_0x3baa5c['now'](),void(this[_0x3baa5c['expando']]=!0x0)):new _0x3baa5c['Event'](_0x2581b5,_0x4f6d0d);

};
_0x3baa5c['Event']['prototype']={
'constructor':_0x3baa5c['Event'],'isDefaultPrevented':_0x10fa76,'isPropagationStopped':_0x10fa76,'isImmediatePropagationStopped':_0x10fa76,'isSimulated':!0x1,'preventDefault':function(){
var _0x284d71=this['originalEvent'];
this['isDefaultPrevented']=_0x4d2efa;
_0x284d71&&!this['isSimulated']&&_0x284d71['preventDefault']();

},'stopPropagation':function(){
var _0x42e0b8=this['originalEvent'];
this['isPropagationStopped']=_0x4d2efa;
_0x42e0b8&&!this['isSimulated']&&_0x42e0b8['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0xcafc0e=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x4d2efa;
_0xcafc0e&&!this['isSimulated']&&_0xcafc0e['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x3baa5c['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x214c06){
var _0x3ea367=_0x214c06['button'];
return null==_0x214c06['which']&&_0x268d34['test'](_0x214c06['type'])?null!=_0x214c06['charCode']?_0x214c06['charCode']:_0x214c06['keyCode']:!_0x214c06['which']&&void 0x0!==_0x3ea367&&_0x1442ab['test'](_0x214c06['type'])?0x1&_0x3ea367?0x1:0x2&_0x3ea367?0x3:0x4&_0x3ea367?0x2:0x0:_0x214c06['which'];

}
},_0x3baa5c['event']['addProp']);
_0x3baa5c['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x1fdb0d,_0x36eb26){
_0x3baa5c['event']['special'][_0x1fdb0d]={
'delegateType':_0x36eb26,'bindType':_0x36eb26,'handle':function(_0xcd7828){
var _0x1ba9d9,_0x3ac362=_0xcd7828['relatedTarget'],_0x128016=_0xcd7828['handleObj'];
return _0x3ac362&&(_0x3ac362===this||_0x3baa5c['contains'](this,_0x3ac362))||(_0xcd7828['type']=_0x128016['origType'],_0x1ba9d9=_0x128016['handler']['apply'](this,arguments),_0xcd7828['type']=_0x36eb26),_0x1ba9d9;

}
};

});
_0x3baa5c['fn']['extend']({
'on':function(_0x4bd76f,_0x391097,_0x4c7aa6,_0x447aee){
return _0x104ddd(this,_0x4bd76f,_0x391097,_0x4c7aa6,_0x447aee);

},'one':function(_0x4130d5,_0x2bbe0c,_0x73b99f,_0x4e4a86){
return _0x104ddd(this,_0x4130d5,_0x2bbe0c,_0x73b99f,_0x4e4a86,0x1);

},'off':function(_0x1147f9,_0x21413c,_0x192fbf){
var _0x2e32f6,_0x235540;
if(_0x1147f9&&_0x1147f9['preventDefault']&&_0x1147f9['handleObj'])return _0x2e32f6=_0x1147f9['handleObj'],_0x3baa5c(_0x1147f9['delegateTarget'])['off'](_0x2e32f6['namespace']?_0x2e32f6['origType']+'.'+_0x2e32f6['namespace']:_0x2e32f6['origType'],_0x2e32f6['selector'],_0x2e32f6['handler']),this;
if('object'==typeof _0x1147f9){
for(_0x235540 in _0x1147f9)this['off'](_0x235540,_0x21413c,_0x1147f9[_0x235540]);
return this;

}return!0x1!==_0x21413c&&'function'!=typeof _0x21413c||(_0x192fbf=_0x21413c,_0x21413c=void 0x0),!0x1===_0x192fbf&&(_0x192fbf=_0x10fa76),this['each'](function(){
_0x3baa5c['event']['remove'](this,_0x1147f9,_0x192fbf,_0x21413c);

});

}
});
var _0x1de367=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x534652=/<script|<style|<link/i,_0x379634=/checked\s*(?:[^=]|=\s*.checked.)/i,_0xd9b081=/^true\/(.*)/,_0x4ab370=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x3baa5c['extend']({
'htmlPrefilter':function(_0x18a9b9){
return _0x18a9b9['replace'](_0x1de367,'<$1></$2>');

},'clone':function(_0x54afeb,_0x2b0cef,_0x324418){
var _0x1f8a89,_0x38e217,_0x4103be,_0x35f511,_0x3620f3=_0x54afeb['cloneNode'](!0x0),_0x4f95d1=_0x3baa5c['contains'](_0x54afeb['ownerDocument'],_0x54afeb);
if(!_0x81862a['noCloneChecked']&&!(0x1!==_0x54afeb['nodeType']&&0xb!==_0x54afeb['nodeType']||_0x3baa5c['isXMLDoc'](_0x54afeb))){
_0x35f511=_0x58cb86(_0x3620f3);
_0x4103be=_0x58cb86(_0x54afeb);
_0x1f8a89=0x0;
for(_0x38e217=_0x4103be['length'];
_0x1f8a89<_0x38e217;
_0x1f8a89++){
var _0x198951=_0x4103be[_0x1f8a89],_0x4f9aab=_0x35f511[_0x1f8a89],_0x19f485=_0x4f9aab['nodeName']['toLowerCase']();
'input'===_0x19f485&&_0x1c96ec['test'](_0x198951['type'])?_0x4f9aab['checked']=_0x198951['checked']:'input'!==_0x19f485&&'textarea'!==_0x19f485||(_0x4f9aab['defaultValue']=_0x198951['defaultValue']);

}
}if(_0x2b0cef)if(_0x324418){
_0x4103be=_0x4103be||_0x58cb86(_0x54afeb);
_0x35f511=_0x35f511||_0x58cb86(_0x3620f3);
_0x1f8a89=0x0;
for(_0x38e217=_0x4103be['length'];
_0x1f8a89<_0x38e217;
_0x1f8a89++)_0x18c72e(_0x4103be[_0x1f8a89],_0x35f511[_0x1f8a89]);

}else _0x18c72e(_0x54afeb,_0x3620f3);
return _0x35f511=_0x58cb86(_0x3620f3,'script'),0x0<_0x35f511['length']&&_0x431cb4(_0x35f511,!_0x4f95d1&&_0x58cb86(_0x54afeb,'script')),_0x3620f3;

},'cleanData':function(_0x399add){
for(var _0x2656a8,_0x49ab13,_0x2bba28,_0xee9ade=_0x3baa5c['event']['special'],_0x1d124e=0x0;
void 0x0!==(_0x49ab13=_0x399add[_0x1d124e]);
_0x1d124e++)if(_0x18e33f(_0x49ab13)){
if(_0x2656a8=_0x49ab13[_0x16bc1c['expando']]){
if(_0x2656a8['events'])for(_0x2bba28 in _0x2656a8['events'])_0xee9ade[_0x2bba28]?_0x3baa5c['event']['remove'](_0x49ab13,_0x2bba28):_0x3baa5c['removeEvent'](_0x49ab13,_0x2bba28,_0x2656a8['handle']);
_0x49ab13[_0x16bc1c['expando']]=void 0x0;

}_0x49ab13[_0x3201f7['expando']]&&(_0x49ab13[_0x3201f7['expando']]=void 0x0);

}
}
});
_0x3baa5c['fn']['extend']({
'detach':function(_0x405d85){
return _0x29a848(this,_0x405d85,!0x0);

},'remove':function(_0x355848){
return _0x29a848(this,_0x355848);

},'text':function(_0x4f4974){
return _0x1ce739(this,function(_0x537ed5){
return void 0x0===_0x537ed5?_0x3baa5c['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x537ed5);

});

},null,_0x4f4974,arguments['length']);

},'append':function(){
return _0xdf39b6(this,arguments,function(_0x14dfb3){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x4383ec(this,_0x14dfb3)['appendChild'](_0x14dfb3);

});

},'prepend':function(){
return _0xdf39b6(this,arguments,function(_0x2ad6b8){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x1701b=_0x4383ec(this,_0x2ad6b8);
_0x1701b['insertBefore'](_0x2ad6b8,_0x1701b['firstChild']);

}
});

},'before':function(){
return _0xdf39b6(this,arguments,function(_0x12e2da){
this['parentNode']&&this['parentNode']['insertBefore'](_0x12e2da,this);

});

},'after':function(){
return _0xdf39b6(this,arguments,function(_0x59f71e){
this['parentNode']&&this['parentNode']['insertBefore'](_0x59f71e,this['nextSibling']);

});

},'empty':function(){
for(var _0x557fc4,_0x5a0a52=0x0;
null!=(_0x557fc4=this[_0x5a0a52]);
_0x5a0a52++)0x1===_0x557fc4['nodeType']&&(_0x3baa5c['cleanData'](_0x58cb86(_0x557fc4,!0x1)),_0x557fc4['textContent']='');
return this;

},'clone':function(_0x46930b,_0x1ac2dd){
return _0x46930b=null!=_0x46930b&&_0x46930b,_0x1ac2dd=null==_0x1ac2dd?_0x46930b:_0x1ac2dd,this['map'](function(){
return _0x3baa5c['clone'](this,_0x46930b,_0x1ac2dd);

});

},'html':function(_0x2a2ea6){
return _0x1ce739(this,function(_0xe24d6){
var _0x52a3ed=this[0x0]||{

},_0x16624a=0x0,_0x1b2e76=this['length'];
if(void 0x0===_0xe24d6&&0x1===_0x52a3ed['nodeType'])return _0x52a3ed['innerHTML'];
if('string'==typeof _0xe24d6&&!_0x534652['test'](_0xe24d6)&&!_0xab2549[(_0x1e8733['exec'](_0xe24d6)||['',''])[0x1]['toLowerCase']()]){
_0xe24d6=_0x3baa5c['htmlPrefilter'](_0xe24d6);
try{
for(;
_0x16624a<_0x1b2e76;
_0x16624a++)_0x52a3ed=this[_0x16624a]||{

},0x1===_0x52a3ed['nodeType']&&(_0x3baa5c['cleanData'](_0x58cb86(_0x52a3ed,!0x1)),_0x52a3ed['innerHTML']=_0xe24d6);
_0x52a3ed=0x0;

}catch(_0x2330b8){

}
}_0x52a3ed&&this['empty']()['append'](_0xe24d6);

},null,_0x2a2ea6,arguments['length']);

},'replaceWith':function(){
var _0x246c5a=[];
return _0xdf39b6(this,arguments,function(_0x4b55b7){
var _0x25278d=this['parentNode'];
0x0>_0x3baa5c['inArray'](this,_0x246c5a)&&(_0x3baa5c['cleanData'](_0x58cb86(this)),_0x25278d&&_0x25278d['replaceChild'](_0x4b55b7,this));

},_0x246c5a);

}
});
_0x3baa5c['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x5b1781,_0x56853a){
_0x3baa5c['fn'][_0x5b1781]=function(_0x1b0466){
for(var _0x2f1090=[],_0x24301b=_0x3baa5c(_0x1b0466),_0x4fae18=_0x24301b['length']-0x1,_0x4460fa=0x0;
_0x4460fa<=_0x4fae18;
_0x4460fa++)_0x1b0466=_0x4460fa===_0x4fae18?this:this['clone'](!0x0),_0x3baa5c(_0x24301b[_0x4460fa])[_0x56853a](_0x1b0466),_0x36e121['apply'](_0x2f1090,_0x1b0466['get']());
return this['pushStack'](_0x2f1090);

};

});
var _0x41bfcd=/^margin/,_0x53a3db=RegExp('^('+_0x26f093+')(?!px)[a-z%]+$','i'),_0x4c2d6b=function(_0x1b9ffd){
var _0x29060b=_0x1b9ffd['ownerDocument']['defaultView'];
return _0x29060b&&_0x29060b['opener']||(_0x29060b=_0x50b805),_0x29060b['getComputedStyle'](_0x1b9ffd);

},_0x27ca0e=function(){
if(_0x42660b){
_0x42660b['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x42660b['innerHTML']='';
_0x25279d['appendChild'](_0x38631b);
var _0x381da0=_0x50b805['getComputedStyle'](_0x42660b);
_0x38ce4c='1%'!==_0x381da0['top'];
_0x53658e='2px'===_0x381da0['marginLeft'];
_0x2fb2f5='4px'===_0x381da0['width'];
_0x42660b['style']['marginRight']='50%';
_0x3ff10b='4px'===_0x381da0['marginRight'];
_0x25279d['removeChild'](_0x38631b);
_0x42660b=null;

}
},_0x38ce4c,_0x2fb2f5,_0x3ff10b,_0x53658e,_0x38631b=_0xa4e4a5['createElement']('div'),_0x42660b=_0xa4e4a5['createElement']('div');
_0x42660b['style']&&(_0x42660b['style']['backgroundClip']='content-box',_0x42660b['cloneNode'](!0x0)['style']['backgroundClip']='',_0x81862a['clearCloneStyle']='content-box'===_0x42660b['style']['backgroundClip'],_0x38631b['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x38631b['appendChild'](_0x42660b),_0x3baa5c['extend'](_0x81862a,{
'pixelPosition':function(){
return _0x27ca0e(),_0x38ce4c;

},'boxSizingReliable':function(){
return _0x27ca0e(),_0x2fb2f5;

},'pixelMarginRight':function(){
return _0x27ca0e(),_0x3ff10b;

},'reliableMarginLeft':function(){
return _0x27ca0e(),_0x53658e;

}
}));
!0x0;
var _0x9e8506=/^(none|table(?!-c[ea]).+)/,_0x1fb305=/^--/,_0x188932={
'position':'absolute','visibility':'hidden','display':'block'
},_0x40d1ff={
'letterSpacing':'0','fontWeight':'400'
},_0x102fd1=['Webkit','Moz','ms'],_0xc3ed33=_0xa4e4a5['createElement']('div')['style'];
_0x3baa5c['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x55fb79,_0x144077){
if(_0x144077){
var _0x216714=_0x214fec(_0x55fb79,'opacity');
return''===_0x216714?'1':_0x216714;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x2fdff7,_0x1a0714,_0x17ad83,_0x29ba27){
if(_0x2fdff7&&0x3!==_0x2fdff7['nodeType']&&0x8!==_0x2fdff7['nodeType']&&_0x2fdff7['style']){
var _0x406626,_0x29f0ea,_0x5ed34e,_0x40e0d1=_0x3baa5c['camelCase'](_0x1a0714),_0x1d4dc2=_0x1fb305['test'](_0x1a0714),_0x38ff69=_0x2fdff7['style'];
return _0x1d4dc2||(_0x1a0714=_0xa398f6(_0x40e0d1)),_0x5ed34e=_0x3baa5c['cssHooks'][_0x1a0714]||_0x3baa5c['cssHooks'][_0x40e0d1],void 0x0===_0x17ad83?_0x5ed34e&&'get'in _0x5ed34e&&void 0x0!==(_0x406626=_0x5ed34e['get'](_0x2fdff7,!0x1,_0x29ba27))?_0x406626:_0x38ff69[_0x1a0714]:(_0x29f0ea=typeof _0x17ad83,'string'===_0x29f0ea&&(_0x406626=_0x3af941['exec'](_0x17ad83))&&_0x406626[0x1]&&(_0x17ad83=_0x5d59a7(_0x2fdff7,_0x1a0714,_0x406626),_0x29f0ea='number'),null!=_0x17ad83&&_0x17ad83===_0x17ad83&&('number'===_0x29f0ea&&(_0x17ad83+=_0x406626&&_0x406626[0x3]||(_0x3baa5c['cssNumber'][_0x40e0d1]?'':'px')),_0x81862a['clearCloneStyle']||''!==_0x17ad83||0x0!==_0x1a0714['indexOf']('background')||(_0x38ff69[_0x1a0714]='inherit'),_0x5ed34e&&'set'in _0x5ed34e&&void 0x0===(_0x17ad83=_0x5ed34e['set'](_0x2fdff7,_0x17ad83,_0x29ba27))||(_0x1d4dc2?_0x38ff69['setProperty'](_0x1a0714,_0x17ad83):_0x38ff69[_0x1a0714]=_0x17ad83)),void 0x0);

}
},'css':function(_0x57b1cb,_0x33de7c,_0x60cce,_0x31739c){
var _0x2cb528,_0x52af75,_0x5dc236,_0x1c7402=_0x3baa5c['camelCase'](_0x33de7c);
return _0x1fb305['test'](_0x33de7c)||(_0x33de7c=_0xa398f6(_0x1c7402)),_0x5dc236=_0x3baa5c['cssHooks'][_0x33de7c]||_0x3baa5c['cssHooks'][_0x1c7402],_0x5dc236&&'get'in _0x5dc236&&(_0x2cb528=_0x5dc236['get'](_0x57b1cb,!0x0,_0x60cce)),void 0x0===_0x2cb528&&(_0x2cb528=_0x214fec(_0x57b1cb,_0x33de7c,_0x31739c)),'normal'===_0x2cb528&&_0x33de7c in _0x40d1ff&&(_0x2cb528=_0x40d1ff[_0x33de7c]),''===_0x60cce||_0x60cce?(_0x52af75=parseFloat(_0x2cb528),!0x0===_0x60cce||isFinite(_0x52af75)?_0x52af75||0x0:_0x2cb528):_0x2cb528;

}
});
_0x3baa5c['each'](['height','width'],function(_0x4b11d6,_0x48506b){
_0x3baa5c['cssHooks'][_0x48506b]={
'get':function(_0x33021c,_0x20e817,_0x57000d){
if(_0x20e817)return!_0x9e8506['test'](_0x3baa5c['css'](_0x33021c,'display'))||_0x33021c['getClientRects']()['length']&&_0x33021c['getBoundingClientRect']()['width']?_0x2e790b(_0x33021c,_0x48506b,_0x57000d):_0x2900ae(_0x33021c,_0x188932,function(){
return _0x2e790b(_0x33021c,_0x48506b,_0x57000d);

});

},'set':function(_0x1ea625,_0x2888b8,_0x3139f8){
var _0x5e1be6,_0x5138e9=_0x3139f8&&_0x4c2d6b(_0x1ea625);
_0x3139f8=_0x3139f8&&_0x4b9b7b(_0x1ea625,_0x48506b,_0x3139f8,'border-box'===_0x3baa5c['css'](_0x1ea625,'boxSizing',!0x1,_0x5138e9),_0x5138e9);
return _0x3139f8&&(_0x5e1be6=_0x3af941['exec'](_0x2888b8))&&'px'!==(_0x5e1be6[0x3]||'px')&&(_0x1ea625['style'][_0x48506b]=_0x2888b8,_0x2888b8=_0x3baa5c['css'](_0x1ea625,_0x48506b)),_0x4a90bb(_0x1ea625,_0x2888b8,_0x3139f8);

}
};

});
_0x3baa5c['cssHooks']['marginLeft']=_0x31e2b7(_0x81862a['reliableMarginLeft'],function(_0x2c98bb,_0x545258){
if(_0x545258)return(parseFloat(_0x214fec(_0x2c98bb,'marginLeft'))||_0x2c98bb['getBoundingClientRect']()['left']-_0x2900ae(_0x2c98bb,{
'marginLeft':0x0
},function(){
return _0x2c98bb['getBoundingClientRect']()['left'];

}))+'px';

});
_0x3baa5c['each']({
'margin':'','padding':'','border':'Width'
},function(_0x1ab0dd,_0x21ba1a){
_0x3baa5c['cssHooks'][_0x1ab0dd+_0x21ba1a]={
'expand':function(_0x30b785){
var _0x8ae261=0x0,_0x58add5={

};
for(_0x30b785='string'==typeof _0x30b785?_0x30b785['split']('\x20'):[_0x30b785];
0x4>_0x8ae261;
_0x8ae261++)_0x58add5[_0x1ab0dd+_0xaf9c60[_0x8ae261]+_0x21ba1a]=_0x30b785[_0x8ae261]||_0x30b785[_0x8ae261-0x2]||_0x30b785[0x0];
return _0x58add5;

}
};
_0x41bfcd['test'](_0x1ab0dd)||(_0x3baa5c['cssHooks'][_0x1ab0dd+_0x21ba1a]['set']=_0x4a90bb);

});
_0x3baa5c['fn']['extend']({
'css':function(_0x4d5b95,_0x5c917b){
return _0x1ce739(this,function(_0x362547,_0x54413e,_0x4d6105){
var _0x56a093,_0x530344={

},_0x2d4aaf=0x0;
if(Array['isArray'](_0x54413e)){
_0x4d6105=_0x4c2d6b(_0x362547);
for(_0x56a093=_0x54413e['length'];
_0x2d4aaf<_0x56a093;
_0x2d4aaf++)_0x530344[_0x54413e[_0x2d4aaf]]=_0x3baa5c['css'](_0x362547,_0x54413e[_0x2d4aaf],!0x1,_0x4d6105);
return _0x530344;

}return void 0x0!==_0x4d6105?_0x3baa5c['style'](_0x362547,_0x54413e,_0x4d6105):_0x3baa5c['css'](_0x362547,_0x54413e);

},_0x4d5b95,_0x5c917b,0x1<arguments['length']);

}
});
_0x3baa5c['Tween']=_0x2eaf6e;
_0x2eaf6e['prototype']={
'constructor':_0x2eaf6e,'init':function(_0x50673a,_0x255905,_0x4a15a0,_0x11f10a,_0x4f5716,_0x52609d){
this['elem']=_0x50673a;
this['prop']=_0x4a15a0;
this['easing']=_0x4f5716||_0x3baa5c['easing']['_default'];
this['options']=_0x255905;
this['start']=this['now']=this['cur']();
this['end']=_0x11f10a;
this['unit']=_0x52609d||(_0x3baa5c['cssNumber'][_0x4a15a0]?'':'px');

},'cur':function(){
var _0x2c3865=_0x2eaf6e['propHooks'][this['prop']];
return _0x2c3865&&_0x2c3865['get']?_0x2c3865['get'](this):_0x2eaf6e['propHooks']['_default']['get'](this);

},'run':function(_0x52543e){
var _0xb4d007,_0x3a357b=_0x2eaf6e['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0xb4d007=_0x3baa5c['easing'][this['easing']](_0x52543e,this['options']['duration']*_0x52543e,0x0,0x1,this['options']['duration']):this['pos']=_0xb4d007=_0x52543e,this['now']=(this['end']-this['start'])*_0xb4d007+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x3a357b&&_0x3a357b['set']?_0x3a357b['set'](this):_0x2eaf6e['propHooks']['_default']['set'](this),this;

}
};
_0x2eaf6e['prototype']['init']['prototype']=_0x2eaf6e['prototype'];
_0x2eaf6e['propHooks']={
'_default':{
'get':function(_0x18f04d){
var _0x1ef98e;
return 0x1!==_0x18f04d['elem']['nodeType']||null!=_0x18f04d['elem'][_0x18f04d['prop']]&&null==_0x18f04d['elem']['style'][_0x18f04d['prop']]?_0x18f04d['elem'][_0x18f04d['prop']]:(_0x1ef98e=_0x3baa5c['css'](_0x18f04d['elem'],_0x18f04d['prop'],''),_0x1ef98e&&'auto'!==_0x1ef98e?_0x1ef98e:0x0);

},'set':function(_0xb92cea){
_0x3baa5c['fx']['step'][_0xb92cea['prop']]?_0x3baa5c['fx']['step'][_0xb92cea['prop']](_0xb92cea):0x1!==_0xb92cea['elem']['nodeType']||null==_0xb92cea['elem']['style'][_0x3baa5c['cssProps'][_0xb92cea['prop']]]&&!_0x3baa5c['cssHooks'][_0xb92cea['prop']]?_0xb92cea['elem'][_0xb92cea['prop']]=_0xb92cea['now']:_0x3baa5c['style'](_0xb92cea['elem'],_0xb92cea['prop'],_0xb92cea['now']+_0xb92cea['unit']);

}
}
};
_0x2eaf6e['propHooks']['scrollTop']=_0x2eaf6e['propHooks']['scrollLeft']={
'set':function(_0x1ced2f){
_0x1ced2f['elem']['nodeType']&&_0x1ced2f['elem']['parentNode']&&(_0x1ced2f['elem'][_0x1ced2f['prop']]=_0x1ced2f['now']);

}
};
_0x3baa5c['easing']={
'linear':function(_0x976674){
return _0x976674;

},'swing':function(_0x33237a){
return 0.5-Math['cos'](_0x33237a*Math['PI'])/0x2;

},'_default':'swing'
};
_0x3baa5c['fx']=_0x2eaf6e['prototype']['init'];
_0x3baa5c['fx']['step']={

};
var _0x75db51,_0x44db4c,_0x28f740=/^(?:toggle|show|hide)$/,_0x55f6ee=/queueHooks$/;
_0x3baa5c['Animation']=_0x3baa5c['extend'](_0x10ccbe,{
'tweeners':{
'*':[function(_0x3914af,_0x2522e3){
var _0x2b4ba6=this['createTween'](_0x3914af,_0x2522e3);
return _0x5d59a7(_0x2b4ba6['elem'],_0x3914af,_0x3af941['exec'](_0x2522e3),_0x2b4ba6),_0x2b4ba6;

}]
},'tweener':function(_0x4fce9a,_0x5ecb50){
_0x3baa5c['isFunction'](_0x4fce9a)?(_0x5ecb50=_0x4fce9a,_0x4fce9a=['*']):_0x4fce9a=_0x4fce9a['match'](_0x1e6c18);
for(var _0x26ef27,_0x1e50e8=0x0,_0x4b43cc=_0x4fce9a['length'];
_0x1e50e8<_0x4b43cc;
_0x1e50e8++)_0x26ef27=_0x4fce9a[_0x1e50e8],_0x10ccbe['tweeners'][_0x26ef27]=_0x10ccbe['tweeners'][_0x26ef27]||[],_0x10ccbe['tweeners'][_0x26ef27]['unshift'](_0x5ecb50);

},'prefilters':[function(_0x3fd225,_0x211d2b,_0x1824e9){
var _0x7cd90,_0x5e7413,_0x2f3282,_0x4e1c8d,_0x11687b,_0x203d67,_0x404e96,_0x4b61af,_0x54fe03='width'in _0x211d2b||'height'in _0x211d2b,_0x55c5a9=this,_0x683402={

},_0x20da59=_0x3fd225['style'],_0x218787=_0x3fd225['nodeType']&&_0x172327(_0x3fd225),_0x395e5f=_0x16bc1c['get'](_0x3fd225,'fxshow');
_0x1824e9['queue']||(_0x4e1c8d=_0x3baa5c['_queueHooks'](_0x3fd225,'fx'),null==_0x4e1c8d['unqueued']&&(_0x4e1c8d['unqueued']=0x0,_0x11687b=_0x4e1c8d['empty']['fire'],_0x4e1c8d['empty']['fire']=function(){
_0x4e1c8d['unqueued']||_0x11687b();

}),_0x4e1c8d['unqueued']++,_0x55c5a9['always'](function(){
_0x55c5a9['always'](function(){
_0x4e1c8d['unqueued']--;
_0x3baa5c['queue'](_0x3fd225,'fx')['length']||_0x4e1c8d['empty']['fire']();

});

}));
for(_0x7cd90 in _0x211d2b)if(_0x5e7413=_0x211d2b[_0x7cd90],_0x28f740['test'](_0x5e7413)){
if(delete _0x211d2b[_0x7cd90],_0x2f3282=_0x2f3282||'toggle'===_0x5e7413,_0x5e7413===(_0x218787?'hide':'show')){
if('show'!==_0x5e7413||!_0x395e5f||void 0x0===_0x395e5f[_0x7cd90])continue;
_0x218787=!0x0;

}_0x683402[_0x7cd90]=_0x395e5f&&_0x395e5f[_0x7cd90]||_0x3baa5c['style'](_0x3fd225,_0x7cd90);

}if(_0x203d67=!_0x3baa5c['isEmptyObject'](_0x211d2b),_0x203d67||!_0x3baa5c['isEmptyObject'](_0x683402))for(_0x7cd90 in(_0x54fe03&&0x1===_0x3fd225['nodeType']&&(_0x1824e9['overflow']=[_0x20da59['overflow'],_0x20da59['overflowX'],_0x20da59['overflowY']],_0x404e96=_0x395e5f&&_0x395e5f['display'],null==_0x404e96&&(_0x404e96=_0x16bc1c['get'](_0x3fd225,'display')),_0x4b61af=_0x3baa5c['css'](_0x3fd225,'display'),'none'===_0x4b61af&&(_0x404e96?_0x4b61af=_0x404e96:(_0x1fc534([_0x3fd225],!0x0),_0x404e96=_0x3fd225['style']['display']||_0x404e96,_0x4b61af=_0x3baa5c['css'](_0x3fd225,'display'),_0x1fc534([_0x3fd225]))),('inline'===_0x4b61af||'inline-block'===_0x4b61af&&null!=_0x404e96)&&'none'===_0x3baa5c['css'](_0x3fd225,'float')&&(_0x203d67||(_0x55c5a9['done'](function(){
_0x20da59['display']=_0x404e96;

}),null==_0x404e96&&(_0x4b61af=_0x20da59['display'],_0x404e96='none'===_0x4b61af?'':_0x4b61af)),_0x20da59['display']='inline-block')),_0x1824e9['overflow']&&(_0x20da59['overflow']='hidden',_0x55c5a9['always'](function(){
_0x20da59['overflow']=_0x1824e9['overflow'][0x0];
_0x20da59['overflowX']=_0x1824e9['overflow'][0x1];
_0x20da59['overflowY']=_0x1824e9['overflow'][0x2];

})),_0x203d67=!0x1,_0x683402))_0x203d67||(_0x395e5f?'hidden'in _0x395e5f&&(_0x218787=_0x395e5f['hidden']):_0x395e5f=_0x16bc1c['access'](_0x3fd225,'fxshow',{
'display':_0x404e96
}),_0x2f3282&&(_0x395e5f['hidden']=!_0x218787),_0x218787&&_0x1fc534([_0x3fd225],!0x0),_0x55c5a9['done'](function(){
_0x218787||_0x1fc534([_0x3fd225]);
_0x16bc1c['remove'](_0x3fd225,'fxshow');
for(_0x7cd90 in _0x683402)_0x3baa5c['style'](_0x3fd225,_0x7cd90,_0x683402[_0x7cd90]);

})),_0x203d67=_0x46bf33(_0x218787?_0x395e5f[_0x7cd90]:0x0,_0x7cd90,_0x55c5a9),_0x7cd90 in _0x395e5f||(_0x395e5f[_0x7cd90]=_0x203d67['start'],_0x218787&&(_0x203d67['end']=_0x203d67['start'],_0x203d67['start']=0x0));

}],'prefilter':function(_0x4bd34e,_0x1eb6dc){
_0x1eb6dc?_0x10ccbe['prefilters']['unshift'](_0x4bd34e):_0x10ccbe['prefilters']['push'](_0x4bd34e);

}
});
_0x3baa5c['speed']=function(_0x1bf24b,_0x4aa4f7,_0x45e999){
var _0x32a324=_0x1bf24b&&'object'==typeof _0x1bf24b?_0x3baa5c['extend']({

},_0x1bf24b):{
'complete':_0x45e999||!_0x45e999&&_0x4aa4f7||_0x3baa5c['isFunction'](_0x1bf24b)&&_0x1bf24b,'duration':_0x1bf24b,'easing':_0x45e999&&_0x4aa4f7||_0x4aa4f7&&!_0x3baa5c['isFunction'](_0x4aa4f7)&&_0x4aa4f7
};
return _0x3baa5c['fx']['off']?_0x32a324['duration']=0x0:'number'!=typeof _0x32a324['duration']&&(_0x32a324['duration']in _0x3baa5c['fx']['speeds']?_0x32a324['duration']=_0x3baa5c['fx']['speeds'][_0x32a324['duration']]:_0x32a324['duration']=_0x3baa5c['fx']['speeds']['_default']),null!=_0x32a324['queue']&&!0x0!==_0x32a324['queue']||(_0x32a324['queue']='fx'),_0x32a324['old']=_0x32a324['complete'],_0x32a324['complete']=function(){
_0x3baa5c['isFunction'](_0x32a324['old'])&&_0x32a324['old']['call'](this);
_0x32a324['queue']&&_0x3baa5c['dequeue'](this,_0x32a324['queue']);

},_0x32a324;

};
_0x3baa5c['fn']['extend']({
'fadeTo':function(_0x34c355,_0x2e158b,_0x1eeb83,_0x4b54f){
return this['filter'](_0x172327)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x2e158b
},_0x34c355,_0x1eeb83,_0x4b54f);

},'animate':function(_0x5424dc,_0x576f86,_0x1b53b9,_0x27e4f9){
var _0x24a65c=_0x3baa5c['isEmptyObject'](_0x5424dc),_0x23a5ec=_0x3baa5c['speed'](_0x576f86,_0x1b53b9,_0x27e4f9);
_0x576f86=function(){
var _0x409347=_0x10ccbe(this,_0x3baa5c['extend']({

},_0x5424dc),_0x23a5ec);
(_0x24a65c||_0x16bc1c['get'](this,'finish'))&&_0x409347['stop'](!0x0);

};
return _0x576f86['finish']=_0x576f86,_0x24a65c||!0x1===_0x23a5ec['queue']?this['each'](_0x576f86):this['queue'](_0x23a5ec['queue'],_0x576f86);

},'stop':function(_0x1e487a,_0x403db1,_0x4f1b3c){
var _0x4fc93d=function(_0x227614){
var _0x5245b2=_0x227614['stop'];
delete _0x227614['stop'];
_0x5245b2(_0x4f1b3c);

};
return'string'!=typeof _0x1e487a&&(_0x4f1b3c=_0x403db1,_0x403db1=_0x1e487a,_0x1e487a=void 0x0),_0x403db1&&!0x1!==_0x1e487a&&this['queue'](_0x1e487a||'fx',[]),this['each'](function(){
var _0x74b995=!0x0,_0x5da54d=null!=_0x1e487a&&_0x1e487a+'queueHooks',_0x46be6a=_0x3baa5c['timers'],_0x1ad5c3=_0x16bc1c['get'](this);
if(_0x5da54d)_0x1ad5c3[_0x5da54d]&&_0x1ad5c3[_0x5da54d]['stop']&&_0x4fc93d(_0x1ad5c3[_0x5da54d]);
else for(_0x5da54d in _0x1ad5c3)_0x1ad5c3[_0x5da54d]&&_0x1ad5c3[_0x5da54d]['stop']&&_0x55f6ee['test'](_0x5da54d)&&_0x4fc93d(_0x1ad5c3[_0x5da54d]);
for(_0x5da54d=_0x46be6a['length'];
_0x5da54d--;
)_0x46be6a[_0x5da54d]['elem']!==this||null!=_0x1e487a&&_0x46be6a[_0x5da54d]['queue']!==_0x1e487a||(_0x46be6a[_0x5da54d]['anim']['stop'](_0x4f1b3c),_0x74b995=!0x1,_0x46be6a['splice'](_0x5da54d,0x1));
!_0x74b995&&_0x4f1b3c||_0x3baa5c['dequeue'](this,_0x1e487a);

});

},'finish':function(_0x24cae5){
return!0x1!==_0x24cae5&&(_0x24cae5=_0x24cae5||'fx'),this['each'](function(){
var _0x5dfc0c,_0x14bf90=_0x16bc1c['get'](this),_0x45ea1d=_0x14bf90[_0x24cae5+'queue'];
_0x5dfc0c=_0x14bf90[_0x24cae5+'queueHooks'];
var _0x1ccbe3=_0x3baa5c['timers'],_0x48621f=_0x45ea1d?_0x45ea1d['length']:0x0;
_0x14bf90['finish']=!0x0;
_0x3baa5c['queue'](this,_0x24cae5,[]);
_0x5dfc0c&&_0x5dfc0c['stop']&&_0x5dfc0c['stop']['call'](this,!0x0);
for(_0x5dfc0c=_0x1ccbe3['length'];
_0x5dfc0c--;
)_0x1ccbe3[_0x5dfc0c]['elem']===this&&_0x1ccbe3[_0x5dfc0c]['queue']===_0x24cae5&&(_0x1ccbe3[_0x5dfc0c]['anim']['stop'](!0x0),_0x1ccbe3['splice'](_0x5dfc0c,0x1));
for(_0x5dfc0c=0x0;
_0x5dfc0c<_0x48621f;
_0x5dfc0c++)_0x45ea1d[_0x5dfc0c]&&_0x45ea1d[_0x5dfc0c]['finish']&&_0x45ea1d[_0x5dfc0c]['finish']['call'](this);
delete _0x14bf90['finish'];

});

}
});
_0x3baa5c['each'](['toggle','show','hide'],function(_0x5b593f,_0x4322b5){
var _0x4ecda4=_0x3baa5c['fn'][_0x4322b5];
_0x3baa5c['fn'][_0x4322b5]=function(_0xe12059,_0x5dcd08,_0x541a60){
return null==_0xe12059||'boolean'==typeof _0xe12059?_0x4ecda4['apply'](this,arguments):this['animate'](_0x15d0ac(_0x4322b5,!0x0),_0xe12059,_0x5dcd08,_0x541a60);

};

});
_0x3baa5c['each']({
'slideDown':_0x15d0ac('show'),'slideUp':_0x15d0ac('hide'),'slideToggle':_0x15d0ac('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x254292,_0x3dd666){
_0x3baa5c['fn'][_0x254292]=function(_0x56332f,_0x20fa3c,_0x4c397b){
return this['animate'](_0x3dd666,_0x56332f,_0x20fa3c,_0x4c397b);

};

});
_0x3baa5c['timers']=[];
_0x3baa5c['fx']['tick']=function(){
var _0x4fd417,_0x32f4d0=0x0,_0x1c3995=_0x3baa5c['timers'];
for(_0x75db51=_0x3baa5c['now']();
_0x32f4d0<_0x1c3995['length'];
_0x32f4d0++)_0x4fd417=_0x1c3995[_0x32f4d0],_0x4fd417()||_0x1c3995[_0x32f4d0]!==_0x4fd417||_0x1c3995['splice'](_0x32f4d0--,0x1);
_0x1c3995['length']||_0x3baa5c['fx']['stop']();
_0x75db51=void 0x0;

};
_0x3baa5c['fx']['timer']=function(_0x323ea7){
_0x3baa5c['timers']['push'](_0x323ea7);
_0x3baa5c['fx']['start']();

};
_0x3baa5c['fx']['interval']=0xd;
_0x3baa5c['fx']['start']=function(){
_0x44db4c||(_0x44db4c=!0x0,_0x2ccb63());

};
_0x3baa5c['fx']['stop']=function(){
_0x44db4c=null;

};
_0x3baa5c['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x3baa5c['fn']['delay']=function(_0x36e8aa,_0x17abf4){
return _0x36e8aa=_0x3baa5c['fx']?_0x3baa5c['fx']['speeds'][_0x36e8aa]||_0x36e8aa:_0x36e8aa,_0x17abf4=_0x17abf4||'fx',this['queue'](_0x17abf4,function(_0x4d6fe0,_0x1df5a8){
var _0x44069e=_0x50b805['setTimeout'](_0x4d6fe0,_0x36e8aa);
_0x1df5a8['stop']=function(){
_0x50b805['clearTimeout'](_0x44069e);

};

});

};
var _0x4afe67=_0xa4e4a5['createElement']('input'),_0x25d5f8=_0xa4e4a5['createElement']('select')['appendChild'](_0xa4e4a5['createElement']('option'));
_0x4afe67['type']='checkbox';
_0x81862a['checkOn']=''!==_0x4afe67['value'];
_0x81862a['optSelected']=_0x25d5f8['selected'];
_0x4afe67=_0xa4e4a5['createElement']('input');
_0x4afe67['value']='t';
_0x4afe67['type']='radio';
_0x81862a['radioValue']='t'===_0x4afe67['value'];
var _0x55f5b3,_0x5c5f3e=_0x3baa5c['expr']['attrHandle'];
_0x3baa5c['fn']['extend']({
'attr':function(_0x208385,_0x53f48d){
return _0x1ce739(this,_0x3baa5c['attr'],_0x208385,_0x53f48d,0x1<arguments['length']);

},'removeAttr':function(_0x3e68d1){
return this['each'](function(){
_0x3baa5c['removeAttr'](this,_0x3e68d1);

});

}
});
_0x3baa5c['extend']({
'attr':function(_0x1723fb,_0x52dcc0,_0x3c813a){
var _0x2c770e,_0x2f878b,_0x4b27bc=_0x1723fb['nodeType'];
if(0x3!==_0x4b27bc&&0x8!==_0x4b27bc&&0x2!==_0x4b27bc)return'undefined'==typeof _0x1723fb['getAttribute']?_0x3baa5c['prop'](_0x1723fb,_0x52dcc0,_0x3c813a):(0x1===_0x4b27bc&&_0x3baa5c['isXMLDoc'](_0x1723fb)||(_0x2f878b=_0x3baa5c['attrHooks'][_0x52dcc0['toLowerCase']()]||(_0x3baa5c['expr']['match']['bool']['test'](_0x52dcc0)?_0x55f5b3:void 0x0)),void 0x0!==_0x3c813a?null===_0x3c813a?void _0x3baa5c['removeAttr'](_0x1723fb,_0x52dcc0):_0x2f878b&&'set'in _0x2f878b&&void 0x0!==(_0x2c770e=_0x2f878b['set'](_0x1723fb,_0x3c813a,_0x52dcc0))?_0x2c770e:(_0x1723fb['setAttribute'](_0x52dcc0,_0x3c813a+''),_0x3c813a):_0x2f878b&&'get'in _0x2f878b&&null!==(_0x2c770e=_0x2f878b['get'](_0x1723fb,_0x52dcc0))?_0x2c770e:(_0x2c770e=_0x3baa5c['find']['attr'](_0x1723fb,_0x52dcc0),null==_0x2c770e?void 0x0:_0x2c770e));

},'attrHooks':{
'type':{
'set':function(_0xda5d11,_0x29a157){
if(!_0x81862a['radioValue']&&'radio'===_0x29a157&&_0x35ffd8(_0xda5d11,'input')){
var _0x1af9c4=_0xda5d11['value'];
return _0xda5d11['setAttribute']('type',_0x29a157),_0x1af9c4&&(_0xda5d11['value']=_0x1af9c4),_0x29a157;

}
}
}
},'removeAttr':function(_0x3c63d7,_0x340ed1){
var _0x7da89f,_0x57ecc1=0x0,_0x39f239=_0x340ed1&&_0x340ed1['match'](_0x1e6c18);
if(_0x39f239&&0x1===_0x3c63d7['nodeType'])for(;
_0x7da89f=_0x39f239[_0x57ecc1++];
)_0x3c63d7['removeAttribute'](_0x7da89f);

}
});
_0x55f5b3={
'set':function(_0x34bfb6,_0x2f7a16,_0x5dfb83){
return!0x1===_0x2f7a16?_0x3baa5c['removeAttr'](_0x34bfb6,_0x5dfb83):_0x34bfb6['setAttribute'](_0x5dfb83,_0x5dfb83),_0x5dfb83;

}
};
_0x3baa5c['each'](_0x3baa5c['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x6d4899,_0xf4a0d8){
var _0x183bdd=_0x5c5f3e[_0xf4a0d8]||_0x3baa5c['find']['attr'];
_0x5c5f3e[_0xf4a0d8]=function(_0x1b5362,_0x25f723,_0x49b4f0){
var _0x265eb5,_0x10dad7,_0x24f3d5=_0x25f723['toLowerCase']();
return _0x49b4f0||(_0x10dad7=_0x5c5f3e[_0x24f3d5],_0x5c5f3e[_0x24f3d5]=_0x265eb5,_0x265eb5=null!=_0x183bdd(_0x1b5362,_0x25f723,_0x49b4f0)?_0x24f3d5:null,_0x5c5f3e[_0x24f3d5]=_0x10dad7),_0x265eb5;

};

});
var _0x11d55b=/^(?:input|select|textarea|button)$/i,_0x47100c=/^(?:a|area)$/i;
_0x3baa5c['fn']['extend']({
'prop':function(_0x5e6a76,_0x2b2e3d){
return _0x1ce739(this,_0x3baa5c['prop'],_0x5e6a76,_0x2b2e3d,0x1<arguments['length']);

},'removeProp':function(_0x399f77){
return this['each'](function(){
delete this[_0x3baa5c['propFix'][_0x399f77]||_0x399f77];

});

}
});
_0x3baa5c['extend']({
'prop':function(_0x5eeb12,_0x14e8b0,_0x561d98){
var _0x56ab7a,_0x9ce74,_0x2c27f6=_0x5eeb12['nodeType'];
if(0x3!==_0x2c27f6&&0x8!==_0x2c27f6&&0x2!==_0x2c27f6)return 0x1===_0x2c27f6&&_0x3baa5c['isXMLDoc'](_0x5eeb12)||(_0x14e8b0=_0x3baa5c['propFix'][_0x14e8b0]||_0x14e8b0,_0x9ce74=_0x3baa5c['propHooks'][_0x14e8b0]),void 0x0!==_0x561d98?_0x9ce74&&'set'in _0x9ce74&&void 0x0!==(_0x56ab7a=_0x9ce74['set'](_0x5eeb12,_0x561d98,_0x14e8b0))?_0x56ab7a:_0x5eeb12[_0x14e8b0]=_0x561d98:_0x9ce74&&'get'in _0x9ce74&&null!==(_0x56ab7a=_0x9ce74['get'](_0x5eeb12,_0x14e8b0))?_0x56ab7a:_0x5eeb12[_0x14e8b0];

},'propHooks':{
'tabIndex':{
'get':function(_0x2842b1){
var _0x4c994f=_0x3baa5c['find']['attr'](_0x2842b1,'tabindex');
return _0x4c994f?parseInt(_0x4c994f,0xa):_0x11d55b['test'](_0x2842b1['nodeName'])||_0x47100c['test'](_0x2842b1['nodeName'])&&_0x2842b1['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x81862a['optSelected']||(_0x3baa5c['propHooks']['selected']={
'get':function(_0x3f60ee){
_0x3f60ee=_0x3f60ee['parentNode'];
return _0x3f60ee&&_0x3f60ee['parentNode']&&_0x3f60ee['parentNode']['selectedIndex'],null;

},'set':function(_0x467c9c){
_0x467c9c=_0x467c9c['parentNode'];
_0x467c9c&&(_0x467c9c['selectedIndex'],_0x467c9c['parentNode']&&_0x467c9c['parentNode']['selectedIndex']);

}
});
_0x3baa5c['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x3baa5c['propFix'][this['toLowerCase']()]=this;

});
_0x3baa5c['fn']['extend']({
'addClass':function(_0x34b176){
var _0x1bfa87,_0x173697,_0x1c1e45,_0x143bdd,_0x130558,_0x4df40a,_0x13fae4=0x0;
if(_0x3baa5c['isFunction'](_0x34b176))return this['each'](function(_0x3af3c2){
_0x3baa5c(this)['addClass'](_0x34b176['call'](this,_0x3af3c2,_0x343b0c(this)));

});
if('string'==typeof _0x34b176&&_0x34b176)for(_0x1bfa87=_0x34b176['match'](_0x1e6c18)||[];
_0x173697=this[_0x13fae4++];
)if(_0x143bdd=_0x343b0c(_0x173697),_0x1c1e45=0x1===_0x173697['nodeType']&&'\x20'+_0x5bccd0(_0x143bdd)+'\x20'){
for(_0x4df40a=0x0;
_0x130558=_0x1bfa87[_0x4df40a++];
)0x0>_0x1c1e45['indexOf']('\x20'+_0x130558+'\x20')&&(_0x1c1e45+=_0x130558+'\x20');
_0x1c1e45=_0x5bccd0(_0x1c1e45);
_0x143bdd!==_0x1c1e45&&_0x173697['setAttribute']('class',_0x1c1e45);

}return this;

},'removeClass':function(_0x3d831d){
var _0x3bd34d,_0x1916b2,_0x5064d4,_0x466e85,_0x64a5f9,_0x3b8e71,_0x14e445=0x0;
if(_0x3baa5c['isFunction'](_0x3d831d))return this['each'](function(_0x2e722f){
_0x3baa5c(this)['removeClass'](_0x3d831d['call'](this,_0x2e722f,_0x343b0c(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x3d831d&&_0x3d831d)for(_0x3bd34d=_0x3d831d['match'](_0x1e6c18)||[];
_0x1916b2=this[_0x14e445++];
)if(_0x466e85=_0x343b0c(_0x1916b2),_0x5064d4=0x1===_0x1916b2['nodeType']&&'\x20'+_0x5bccd0(_0x466e85)+'\x20'){
for(_0x3b8e71=0x0;
_0x64a5f9=_0x3bd34d[_0x3b8e71++];
)for(;
-0x1<_0x5064d4['indexOf']('\x20'+_0x64a5f9+'\x20');
)_0x5064d4=_0x5064d4['replace']('\x20'+_0x64a5f9+'\x20','\x20');
_0x5064d4=_0x5bccd0(_0x5064d4);
_0x466e85!==_0x5064d4&&_0x1916b2['setAttribute']('class',_0x5064d4);

}return this;

},'toggleClass':function(_0x40fb3c,_0x1505f0){
var _0x3f4bcd=typeof _0x40fb3c;
return'boolean'==typeof _0x1505f0&&'string'===_0x3f4bcd?_0x1505f0?this['addClass'](_0x40fb3c):this['removeClass'](_0x40fb3c):_0x3baa5c['isFunction'](_0x40fb3c)?this['each'](function(_0x5ce741){
_0x3baa5c(this)['toggleClass'](_0x40fb3c['call'](this,_0x5ce741,_0x343b0c(this),_0x1505f0),_0x1505f0);

}):this['each'](function(){
var _0x270aaf,_0x54c34f,_0x5ccd8b,_0x59e75c;
if('string'===_0x3f4bcd){
_0x54c34f=0x0;
_0x5ccd8b=_0x3baa5c(this);
for(_0x59e75c=_0x40fb3c['match'](_0x1e6c18)||[];
_0x270aaf=_0x59e75c[_0x54c34f++];
)_0x5ccd8b['hasClass'](_0x270aaf)?_0x5ccd8b['removeClass'](_0x270aaf):_0x5ccd8b['addClass'](_0x270aaf);

}else void 0x0!==_0x40fb3c&&'boolean'!==_0x3f4bcd||(_0x270aaf=_0x343b0c(this),_0x270aaf&&_0x16bc1c['set'](this,'__className__',_0x270aaf),this['setAttribute']&&this['setAttribute']('class',_0x270aaf||!0x1===_0x40fb3c?'':_0x16bc1c['get'](this,'__className__')||''));

});

},'hasClass':function(_0xf22c35){
var _0x34551e,_0x19021e=0x0;
for(_0xf22c35='\x20'+_0xf22c35+'\x20';
_0x34551e=this[_0x19021e++];
)if(0x1===_0x34551e['nodeType']&&-0x1<('\x20'+_0x5bccd0(_0x343b0c(_0x34551e))+'\x20')['indexOf'](_0xf22c35))return!0x0;
return!0x1;

}
});
var _0x221fa2=/\r/g;
_0x3baa5c['fn']['extend']({
'val':function(_0x1384fe){
var _0x40e9cc,_0x293673,_0x45864c,_0x36865b=this[0x0];
if(arguments['length'])return _0x45864c=_0x3baa5c['isFunction'](_0x1384fe),this['each'](function(_0x253c5e){
var _0x4490b0;
0x1===this['nodeType']&&(_0x4490b0=_0x45864c?_0x1384fe['call'](this,_0x253c5e,_0x3baa5c(this)['val']()):_0x1384fe,null==_0x4490b0?_0x4490b0='':'number'==typeof _0x4490b0?_0x4490b0+='':Array['isArray'](_0x4490b0)&&(_0x4490b0=_0x3baa5c['map'](_0x4490b0,function(_0x5d07ca){
return null==_0x5d07ca?'':_0x5d07ca+'';

})),_0x40e9cc=_0x3baa5c['valHooks'][this['type']]||_0x3baa5c['valHooks'][this['nodeName']['toLowerCase']()],_0x40e9cc&&'set'in _0x40e9cc&&void 0x0!==_0x40e9cc['set'](this,_0x4490b0,'value')||(this['value']=_0x4490b0));

});
if(_0x36865b)return _0x40e9cc=_0x3baa5c['valHooks'][_0x36865b['type']]||_0x3baa5c['valHooks'][_0x36865b['nodeName']['toLowerCase']()],_0x40e9cc&&'get'in _0x40e9cc&&void 0x0!==(_0x293673=_0x40e9cc['get'](_0x36865b,'value'))?_0x293673:(_0x293673=_0x36865b['value'],'string'==typeof _0x293673?_0x293673['replace'](_0x221fa2,''):null==_0x293673?'':_0x293673);

}
});
_0x3baa5c['extend']({
'valHooks':{
'option':{
'get':function(_0x237851){
var _0x502e41=_0x3baa5c['find']['attr'](_0x237851,'value');
return null!=_0x502e41?_0x502e41:_0x5bccd0(_0x3baa5c['text'](_0x237851));

}
},'select':{
'get':function(_0x343302){
var _0x589971,_0x34f854,_0x275f63=_0x343302['options'],_0x12f56a=_0x343302['selectedIndex'],_0x49f235='select-one'===_0x343302['type'],_0x3c713a=_0x49f235?null:[],_0x472c86=_0x49f235?_0x12f56a+0x1:_0x275f63['length'];
for(_0x34f854=0x0>_0x12f56a?_0x472c86:_0x49f235?_0x12f56a:0x0;
_0x34f854<_0x472c86;
_0x34f854++)if(_0x589971=_0x275f63[_0x34f854],(_0x589971['selected']||_0x34f854===_0x12f56a)&&!_0x589971['disabled']&&(!_0x589971['parentNode']['disabled']||!_0x35ffd8(_0x589971['parentNode'],'optgroup'))){
if(_0x343302=_0x3baa5c(_0x589971)['val'](),_0x49f235)return _0x343302;
_0x3c713a['push'](_0x343302);

}return _0x3c713a;

},'set':function(_0x56be07,_0x205c62){
for(var _0x39cee4,_0x4bfec9,_0x46723e=_0x56be07['options'],_0x305182=_0x3baa5c['makeArray'](_0x205c62),_0x317f09=_0x46723e['length'];
_0x317f09--;
)_0x4bfec9=_0x46723e[_0x317f09],(_0x4bfec9['selected']=-0x1<_0x3baa5c['inArray'](_0x3baa5c['valHooks']['option']['get'](_0x4bfec9),_0x305182))&&(_0x39cee4=!0x0);
return _0x39cee4||(_0x56be07['selectedIndex']=-0x1),_0x305182;

}
}
}
});
_0x3baa5c['each'](['radio','checkbox'],function(){
_0x3baa5c['valHooks'][this]={
'set':function(_0x48a292,_0x4bed91){
if(Array['isArray'](_0x4bed91))return _0x48a292['checked']=-0x1<_0x3baa5c['inArray'](_0x3baa5c(_0x48a292)['val'](),_0x4bed91);

}
};
_0x81862a['checkOn']||(_0x3baa5c['valHooks'][this]['get']=function(_0x9754f2){
return null===_0x9754f2['getAttribute']('value')?'on':_0x9754f2['value'];

});

});
var _0x3efee9=/^(?:focusinfocus|focusoutblur)$/;
_0x3baa5c['extend'](_0x3baa5c['event'],{
'trigger':function(_0x5ac427,_0x2fcf33,_0x456d28,_0x532241){
var _0x2bf391,_0x2d386a,_0x27a609,_0x173e38,_0x176e9b,_0x518b9c,_0x11f6c6,_0x21caac=[_0x456d28||_0xa4e4a5],_0x5e7fe2=_0x3b0072['call'](_0x5ac427,'type')?_0x5ac427['type']:_0x5ac427;
_0x2bf391=_0x3b0072['call'](_0x5ac427,'namespace')?_0x5ac427['namespace']['split']('.'):[];
if(_0x2d386a=_0x27a609=_0x456d28=_0x456d28||_0xa4e4a5,0x3!==_0x456d28['nodeType']&&0x8!==_0x456d28['nodeType']&&!_0x3efee9['test'](_0x5e7fe2+_0x3baa5c['event']['triggered'])&&(-0x1<_0x5e7fe2['indexOf']('.')&&(_0x2bf391=_0x5e7fe2['split']('.'),_0x5e7fe2=_0x2bf391['shift'](),_0x2bf391['sort']()),_0x176e9b=0x0>_0x5e7fe2['indexOf'](':')&&'on'+_0x5e7fe2,_0x5ac427=_0x5ac427[_0x3baa5c['expando']]?_0x5ac427:new _0x3baa5c['Event'](_0x5e7fe2,'object'==typeof _0x5ac427&&_0x5ac427),_0x5ac427['isTrigger']=_0x532241?0x2:0x3,_0x5ac427['namespace']=_0x2bf391['join']('.'),_0x5ac427['rnamespace']=_0x5ac427['namespace']?RegExp('(^|\x5c.)'+_0x2bf391['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x5ac427['result']=void 0x0,_0x5ac427['target']||(_0x5ac427['target']=_0x456d28),_0x2fcf33=null==_0x2fcf33?[_0x5ac427]:_0x3baa5c['makeArray'](_0x2fcf33,[_0x5ac427]),_0x11f6c6=_0x3baa5c['event']['special'][_0x5e7fe2]||{

},_0x532241||!_0x11f6c6['trigger']||!0x1!==_0x11f6c6['trigger']['apply'](_0x456d28,_0x2fcf33))){
if(!_0x532241&&!_0x11f6c6['noBubble']&&!_0x3baa5c['isWindow'](_0x456d28)){
_0x173e38=_0x11f6c6['delegateType']||_0x5e7fe2;
for(_0x3efee9['test'](_0x173e38+_0x5e7fe2)||(_0x2d386a=_0x2d386a['parentNode']);
_0x2d386a;
_0x2d386a=_0x2d386a['parentNode'])_0x21caac['push'](_0x2d386a),_0x27a609=_0x2d386a;
_0x27a609===(_0x456d28['ownerDocument']||_0xa4e4a5)&&_0x21caac['push'](_0x27a609['defaultView']||_0x27a609['parentWindow']||_0x50b805);

}for(_0x2bf391=0x0;
(_0x2d386a=_0x21caac[_0x2bf391++])&&!_0x5ac427['isPropagationStopped']();
)_0x5ac427['type']=0x1<_0x2bf391?_0x173e38:_0x11f6c6['bindType']||_0x5e7fe2,(_0x518b9c=(_0x16bc1c['get'](_0x2d386a,'events')||{

})[_0x5ac427['type']]&&_0x16bc1c['get'](_0x2d386a,'handle'))&&_0x518b9c['apply'](_0x2d386a,_0x2fcf33),(_0x518b9c=_0x176e9b&&_0x2d386a[_0x176e9b])&&_0x518b9c['apply']&&_0x18e33f(_0x2d386a)&&(_0x5ac427['result']=_0x518b9c['apply'](_0x2d386a,_0x2fcf33),!0x1===_0x5ac427['result']&&_0x5ac427['preventDefault']());
return _0x5ac427['type']=_0x5e7fe2,_0x532241||_0x5ac427['isDefaultPrevented']()||_0x11f6c6['_default']&&!0x1!==_0x11f6c6['_default']['apply'](_0x21caac['pop'](),_0x2fcf33)||!_0x18e33f(_0x456d28)||_0x176e9b&&_0x3baa5c['isFunction'](_0x456d28[_0x5e7fe2])&&!_0x3baa5c['isWindow'](_0x456d28)&&(_0x27a609=_0x456d28[_0x176e9b],_0x27a609&&(_0x456d28[_0x176e9b]=null),_0x3baa5c['event']['triggered']=_0x5e7fe2,_0x456d28[_0x5e7fe2](),_0x3baa5c['event']['triggered']=void 0x0,_0x27a609&&(_0x456d28[_0x176e9b]=_0x27a609)),_0x5ac427['result'];

}
},'simulate':function(_0x45b187,_0x5f0a3c,_0xe4d2f){
_0x45b187=_0x3baa5c['extend'](new _0x3baa5c['Event'](),_0xe4d2f,{
'type':_0x45b187,'isSimulated':!0x0
});
_0x3baa5c['event']['trigger'](_0x45b187,null,_0x5f0a3c);

}
});
_0x3baa5c['fn']['extend']({
'trigger':function(_0x5daf54,_0x2c8c8a){
return this['each'](function(){
_0x3baa5c['event']['trigger'](_0x5daf54,_0x2c8c8a,this);

});

},'triggerHandler':function(_0x332dba,_0x106fc3){
var _0x453e08=this[0x0];
if(_0x453e08)return _0x3baa5c['event']['trigger'](_0x332dba,_0x106fc3,_0x453e08,!0x0);

}
});
_0x3baa5c['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x1013c7,_0x48c34d){
_0x3baa5c['fn'][_0x48c34d]=function(_0x506921,_0x1f5c0a){
return 0x0<arguments['length']?this['on'](_0x48c34d,null,_0x506921,_0x1f5c0a):this['trigger'](_0x48c34d);

};

});
_0x3baa5c['fn']['extend']({
'hover':function(_0x1d52d6,_0x4986d7){
return this['mouseenter'](_0x1d52d6)['mouseleave'](_0x4986d7||_0x1d52d6);

}
});
_0x81862a['focusin']='onfocusin'in _0x50b805;
_0x81862a['focusin']||_0x3baa5c['each']({
'focus':'focusin','blur':'focusout'
},function(_0x59c324,_0x31e3e2){
var _0x3d2aef=function(_0x1ff0e6){
_0x3baa5c['event']['simulate'](_0x31e3e2,_0x1ff0e6['target'],_0x3baa5c['event']['fix'](_0x1ff0e6));

};
_0x3baa5c['event']['special'][_0x31e3e2]={
'setup':function(){
var _0x42ea36=this['ownerDocument']||this,_0x4ebefb=_0x16bc1c['access'](_0x42ea36,_0x31e3e2);
_0x4ebefb||_0x42ea36['addEventListener'](_0x59c324,_0x3d2aef,!0x0);
_0x16bc1c['access'](_0x42ea36,_0x31e3e2,(_0x4ebefb||0x0)+0x1);

},'teardown':function(){
var _0xe8d407=this['ownerDocument']||this,_0x473d61=_0x16bc1c['access'](_0xe8d407,_0x31e3e2)-0x1;
_0x473d61?_0x16bc1c['access'](_0xe8d407,_0x31e3e2,_0x473d61):(_0xe8d407['removeEventListener'](_0x59c324,_0x3d2aef,!0x0),_0x16bc1c['remove'](_0xe8d407,_0x31e3e2));

}
};

});
var _0x296ff9=_0x50b805['location'],_0x38b48b=_0x3baa5c['now'](),_0x1cf876=/\?/;
_0x3baa5c['parseXML']=function(_0x91e606){
var _0x31fc03;
if(!_0x91e606||'string'!=typeof _0x91e606)return null;
try{
_0x31fc03=new _0x50b805['DOMParser']()['parseFromString'](_0x91e606,'text/xml');

}catch(_0xb28858){
_0x31fc03=void 0x0;

}return _0x31fc03&&!_0x31fc03['getElementsByTagName']('parsererror')['length']||_0x3baa5c['error']('Invalid\x20XML:\x20'+_0x91e606),_0x31fc03;

};
var _0x41dd0e=/\[\]$/,_0x475be1=/\r?\n/g,_0x2c29f1=/^(?:submit|button|image|reset|file)$/i,_0x112c65=/^(?:input|select|textarea|keygen)/i;
_0x3baa5c['param']=function(_0x3d1bb1,_0x50a755){
var _0x30b6f5,_0x5def7f=[],_0x27107e=function(_0x109ac2,_0x114a84){
var _0x30a35d=_0x3baa5c['isFunction'](_0x114a84)?_0x114a84():_0x114a84;
_0x5def7f[_0x5def7f['length']]=encodeURIComponent(_0x109ac2)+'='+encodeURIComponent(null==_0x30a35d?'':_0x30a35d);

};
if(Array['isArray'](_0x3d1bb1)||_0x3d1bb1['jquery']&&!_0x3baa5c['isPlainObject'](_0x3d1bb1))_0x3baa5c['each'](_0x3d1bb1,function(){
_0x27107e(this['name'],this['value']);

});
else for(_0x30b6f5 in _0x3d1bb1)_0x234119(_0x30b6f5,_0x3d1bb1[_0x30b6f5],_0x50a755,_0x27107e);
return _0x5def7f['join']('&');

};
_0x3baa5c['fn']['extend']({
'serialize':function(){
return _0x3baa5c['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x418010=_0x3baa5c['prop'](this,'elements');
return _0x418010?_0x3baa5c['makeArray'](_0x418010):this;

})['filter'](function(){
var _0x3c3f61=this['type'];
return this['name']&&!_0x3baa5c(this)['is'](':disabled')&&_0x112c65['test'](this['nodeName'])&&!_0x2c29f1['test'](_0x3c3f61)&&(this['checked']||!_0x1c96ec['test'](_0x3c3f61));

})['map'](function(_0x556df3,_0x24a0eb){
var _0x2a3b9c=_0x3baa5c(this)['val']();
return null==_0x2a3b9c?null:Array['isArray'](_0x2a3b9c)?_0x3baa5c['map'](_0x2a3b9c,function(_0x3788a1){
return{
'name':_0x24a0eb['name'],'value':_0x3788a1['replace'](_0x475be1,'\x0d\x0a')
};

}):{
'name':_0x24a0eb['name'],'value':_0x2a3b9c['replace'](_0x475be1,'\x0d\x0a')
};

})['get']();

}
});
var _0x1775fd=/%20/g,_0x288cb0=/#.*$/,_0x5984aa=/([?&])_=[^&]*/,_0x172c65=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x50fcac=/^(?:GET|HEAD)$/,_0x87a997=/^\/\//,_0x4a2f11={

},_0x1e936f={

},_0x23a826='*/'['concat']('*'),_0x13dad4=_0xa4e4a5['createElement']('a');
_0x13dad4['href']=_0x296ff9['href'];
_0x3baa5c['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x296ff9['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x296ff9['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x23a826,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x3baa5c['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x19a638,_0x4905be){
return _0x4905be?_0x1d6b7a(_0x1d6b7a(_0x19a638,_0x3baa5c['ajaxSettings']),_0x4905be):_0x1d6b7a(_0x3baa5c['ajaxSettings'],_0x19a638);

},'ajaxPrefilter':_0x4e17cb(_0x4a2f11),'ajaxTransport':_0x4e17cb(_0x1e936f),'ajax':function(_0xc41f00,_0x2da915){
function _0x4c4a86(_0x1a6258,_0x1cc0b8,_0x17119e,_0x233c7b){
var _0x33c9e1,_0x265c1c,_0x24454e,_0x2829ec,_0x3a658c=_0x1cc0b8;
if(!_0x4ce175){
_0x4ce175=!0x0;
_0x526f84&&_0x50b805['clearTimeout'](_0x526f84);
_0x2daafc=void 0x0;
_0x6f1d8a=_0x233c7b||'';
_0x86bf04['readyState']=0x0<_0x1a6258?0x4:0x0;
_0x233c7b=0xc8<=_0x1a6258&&0x12c>_0x1a6258||0x130===_0x1a6258;
if(_0x17119e){
_0x24454e=_0x111d9d;
for(var _0x1c80b0=_0x86bf04,_0x1ec5b1,_0x1399af,_0x2b2711,_0x6ed2c4,_0x4c2990=_0x24454e['contents'],_0x4207ad=_0x24454e['dataTypes'];
'*'===_0x4207ad[0x0];
)_0x4207ad['shift'](),void 0x0===_0x1ec5b1&&(_0x1ec5b1=_0x24454e['mimeType']||_0x1c80b0['getResponseHeader']('Content-Type'));
if(_0x1ec5b1)for(_0x1399af in _0x4c2990)if(_0x4c2990[_0x1399af]&&_0x4c2990[_0x1399af]['test'](_0x1ec5b1)){
_0x4207ad['unshift'](_0x1399af);
break;

}if(_0x4207ad[0x0]in _0x17119e)_0x2b2711=_0x4207ad[0x0];
else{
for(_0x1399af in _0x17119e){
if(!_0x4207ad[0x0]||_0x24454e['converters'][_0x1399af+'\x20'+_0x4207ad[0x0]]){
_0x2b2711=_0x1399af;
break;

}_0x6ed2c4||(_0x6ed2c4=_0x1399af);

}_0x2b2711=_0x2b2711||_0x6ed2c4;

}_0x24454e=_0x17119e=_0x2b2711?(_0x2b2711!==_0x4207ad[0x0]&&_0x4207ad['unshift'](_0x2b2711),_0x17119e[_0x2b2711]):void 0x0;

}var _0x4d3c35;
_0x1b176f:{
_0x17119e=_0x111d9d;
_0x1ec5b1=_0x24454e;
_0x1399af=_0x86bf04;
_0x2b2711=_0x233c7b;
var _0x2cdb14,_0xc5828a,_0x12478d;
_0x24454e={

};
_0x1c80b0=_0x17119e['dataTypes']['slice']();
if(_0x1c80b0[0x1])for(_0x2cdb14 in _0x17119e['converters'])_0x24454e[_0x2cdb14['toLowerCase']()]=_0x17119e['converters'][_0x2cdb14];
for(_0x6ed2c4=_0x1c80b0['shift']();
_0x6ed2c4;
)if(_0x17119e['responseFields'][_0x6ed2c4]&&(_0x1399af[_0x17119e['responseFields'][_0x6ed2c4]]=_0x1ec5b1),!_0x12478d&&_0x2b2711&&_0x17119e['dataFilter']&&(_0x1ec5b1=_0x17119e['dataFilter'](_0x1ec5b1,_0x17119e['dataType'])),_0x12478d=_0x6ed2c4,_0x6ed2c4=_0x1c80b0['shift']())if('*'===_0x6ed2c4)_0x6ed2c4=_0x12478d;
else if('*'!==_0x12478d&&_0x12478d!==_0x6ed2c4){
if(_0x2cdb14=_0x24454e[_0x12478d+'\x20'+_0x6ed2c4]||_0x24454e['*\x20'+_0x6ed2c4],!_0x2cdb14)for(_0x4d3c35 in _0x24454e)if(_0xc5828a=_0x4d3c35['split']('\x20'),_0xc5828a[0x1]===_0x6ed2c4&&(_0x2cdb14=_0x24454e[_0x12478d+'\x20'+_0xc5828a[0x0]]||_0x24454e['*\x20'+_0xc5828a[0x0]])){
!0x0===_0x2cdb14?_0x2cdb14=_0x24454e[_0x4d3c35]:!0x0!==_0x24454e[_0x4d3c35]&&(_0x6ed2c4=_0xc5828a[0x0],_0x1c80b0['unshift'](_0xc5828a[0x1]));
break;

}if(!0x0!==_0x2cdb14)if(_0x2cdb14&&_0x17119e['throws'])_0x1ec5b1=_0x2cdb14(_0x1ec5b1);
else try{
_0x1ec5b1=_0x2cdb14(_0x1ec5b1);

}catch(_0x392841){
_0x4d3c35={
'state':'parsererror','error':_0x2cdb14?_0x392841:'No\x20conversion\x20from\x20'+_0x12478d+'\x20to\x20'+_0x6ed2c4
};
break _0x1b176f;

}
}_0x4d3c35={
'state':'success','data':_0x1ec5b1
};

}_0x24454e=_0x4d3c35;
_0x233c7b?(_0x111d9d['ifModified']&&(_0x2829ec=_0x86bf04['getResponseHeader']('Last-Modified'),_0x2829ec&&(_0x3baa5c['lastModified'][_0x196e75]=_0x2829ec),_0x2829ec=_0x86bf04['getResponseHeader']('etag'),_0x2829ec&&(_0x3baa5c['etag'][_0x196e75]=_0x2829ec)),0xcc===_0x1a6258||'HEAD'===_0x111d9d['type']?_0x3a658c='nocontent':0x130===_0x1a6258?_0x3a658c='notmodified':(_0x3a658c=_0x24454e['state'],_0x33c9e1=_0x24454e['data'],_0x265c1c=_0x24454e['error'],_0x233c7b=!_0x265c1c)):(_0x265c1c=_0x3a658c,!_0x1a6258&&_0x3a658c||(_0x3a658c='error',0x0>_0x1a6258&&(_0x1a6258=0x0)));
_0x86bf04['status']=_0x1a6258;
_0x86bf04['statusText']=(_0x1cc0b8||_0x3a658c)+'';
_0x233c7b?_0x1a321e['resolveWith'](_0x10fa79,[_0x33c9e1,_0x3a658c,_0x86bf04]):_0x1a321e['rejectWith'](_0x10fa79,[_0x86bf04,_0x3a658c,_0x265c1c]);
_0x86bf04['statusCode'](_0x494e73);
_0x494e73=void 0x0;
_0x5d1fb7&&_0x51d025['trigger'](_0x233c7b?'ajaxSuccess':'ajaxError',[_0x86bf04,_0x111d9d,_0x233c7b?_0x33c9e1:_0x265c1c]);
_0x3719d0['fireWith'](_0x10fa79,[_0x86bf04,_0x3a658c]);
_0x5d1fb7&&(_0x51d025['trigger']('ajaxComplete',[_0x86bf04,_0x111d9d]),--_0x3baa5c['active']||_0x3baa5c['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0xc41f00&&(_0x2da915=_0xc41f00,_0xc41f00=void 0x0);
_0x2da915=_0x2da915||{

};
var _0x2daafc,_0x196e75,_0x6f1d8a,_0x1834cd,_0x526f84,_0x7e1679,_0x4ce175,_0x5d1fb7,_0x277737,_0x27ef87,_0x111d9d=_0x3baa5c['ajaxSetup']({

},_0x2da915),_0x10fa79=_0x111d9d['context']||_0x111d9d,_0x51d025=_0x111d9d['context']&&(_0x10fa79['nodeType']||_0x10fa79['jquery'])?_0x3baa5c(_0x10fa79):_0x3baa5c['event'],_0x1a321e=_0x3baa5c['Deferred'](),_0x3719d0=_0x3baa5c['Callbacks']('once\x20memory'),_0x494e73=_0x111d9d['statusCode']||{

},_0x2871c0={

},_0xc7366f={

},_0x4544de='canceled',_0x86bf04={
'readyState':0x0,'getResponseHeader':function(_0x33c20d){
var _0x40d1f3;
if(_0x4ce175){
if(!_0x1834cd)for(_0x1834cd={

};
_0x40d1f3=_0x172c65['exec'](_0x6f1d8a);
)_0x1834cd[_0x40d1f3[0x1]['toLowerCase']()]=_0x40d1f3[0x2];
_0x40d1f3=_0x1834cd[_0x33c20d['toLowerCase']()];

}return null==_0x40d1f3?null:_0x40d1f3;

},'getAllResponseHeaders':function(){
return _0x4ce175?_0x6f1d8a:null;

},'setRequestHeader':function(_0x1ee97a,_0x4a4337){
return null==_0x4ce175&&(_0x1ee97a=_0xc7366f[_0x1ee97a['toLowerCase']()]=_0xc7366f[_0x1ee97a['toLowerCase']()]||_0x1ee97a,_0x2871c0[_0x1ee97a]=_0x4a4337),this;

},'overrideMimeType':function(_0x27ae9a){
return null==_0x4ce175&&(_0x111d9d['mimeType']=_0x27ae9a),this;

},'statusCode':function(_0x5389e0){
var _0x2e2e63;
if(_0x5389e0)if(_0x4ce175)_0x86bf04['always'](_0x5389e0[_0x86bf04['status']]);
else for(_0x2e2e63 in _0x5389e0)_0x494e73[_0x2e2e63]=[_0x494e73[_0x2e2e63],_0x5389e0[_0x2e2e63]];
return this;

},'abort':function(_0x62a8bd){
_0x62a8bd=_0x62a8bd||_0x4544de;
return _0x2daafc&&_0x2daafc['abort'](_0x62a8bd),_0x4c4a86(0x0,_0x62a8bd),this;

}
};
if(_0x1a321e['promise'](_0x86bf04),_0x111d9d['url']=((_0xc41f00||_0x111d9d['url']||_0x296ff9['href'])+'')['replace'](_0x87a997,_0x296ff9['protocol']+'//'),_0x111d9d['type']=_0x2da915['method']||_0x2da915['type']||_0x111d9d['method']||_0x111d9d['type'],_0x111d9d['dataTypes']=(_0x111d9d['dataType']||'*')['toLowerCase']()['match'](_0x1e6c18)||[''],null==_0x111d9d['crossDomain']){
_0x7e1679=_0xa4e4a5['createElement']('a');
try{
_0x7e1679['href']=_0x111d9d['url'],_0x7e1679['href']=_0x7e1679['href'],_0x111d9d['crossDomain']=_0x13dad4['protocol']+'//'+_0x13dad4['host']!=_0x7e1679['protocol']+'//'+_0x7e1679['host'];

}catch(_0x3eb633){
_0x111d9d['crossDomain']=!0x0;

}
}if(_0x111d9d['data']&&_0x111d9d['processData']&&'string'!=typeof _0x111d9d['data']&&(_0x111d9d['data']=_0x3baa5c['param'](_0x111d9d['data'],_0x111d9d['traditional'])),_0x54715c(_0x4a2f11,_0x111d9d,_0x2da915,_0x86bf04),_0x4ce175)return _0x86bf04;
(_0x5d1fb7=_0x3baa5c['event']&&_0x111d9d['global'])&&0x0===_0x3baa5c['active']++&&_0x3baa5c['event']['trigger']('ajaxStart');
_0x111d9d['type']=_0x111d9d['type']['toUpperCase']();
_0x111d9d['hasContent']=!_0x50fcac['test'](_0x111d9d['type']);
_0x196e75=_0x111d9d['url']['replace'](_0x288cb0,'');
_0x111d9d['hasContent']?_0x111d9d['data']&&_0x111d9d['processData']&&0x0===(_0x111d9d['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x111d9d['data']=_0x111d9d['data']['replace'](_0x1775fd,'+')):(_0x27ef87=_0x111d9d['url']['slice'](_0x196e75['length']),_0x111d9d['data']&&(_0x196e75+=(_0x1cf876['test'](_0x196e75)?'&':'?')+_0x111d9d['data'],delete _0x111d9d['data']),!0x1===_0x111d9d['cache']&&(_0x196e75=_0x196e75['replace'](_0x5984aa,'$1'),_0x27ef87=(_0x1cf876['test'](_0x196e75)?'&':'?')+'_='+_0x38b48b++ +_0x27ef87),_0x111d9d['url']=_0x196e75+_0x27ef87);
_0x111d9d['ifModified']&&(_0x3baa5c['lastModified'][_0x196e75]&&_0x86bf04['setRequestHeader']('If-Modified-Since',_0x3baa5c['lastModified'][_0x196e75]),_0x3baa5c['etag'][_0x196e75]&&_0x86bf04['setRequestHeader']('If-None-Match',_0x3baa5c['etag'][_0x196e75]));
(_0x111d9d['data']&&_0x111d9d['hasContent']&&!0x1!==_0x111d9d['contentType']||_0x2da915['contentType'])&&_0x86bf04['setRequestHeader']('Content-Type',_0x111d9d['contentType']);
_0x86bf04['setRequestHeader']('Accept',_0x111d9d['dataTypes'][0x0]&&_0x111d9d['accepts'][_0x111d9d['dataTypes'][0x0]]?_0x111d9d['accepts'][_0x111d9d['dataTypes'][0x0]]+('*'!==_0x111d9d['dataTypes'][0x0]?',\x20'+_0x23a826+';
\x20q=0.01':''):_0x111d9d['accepts']['*']);
for(_0x277737 in _0x111d9d['headers'])_0x86bf04['setRequestHeader'](_0x277737,_0x111d9d['headers'][_0x277737]);
if(_0x111d9d['beforeSend']&&(!0x1===_0x111d9d['beforeSend']['call'](_0x10fa79,_0x86bf04,_0x111d9d)||_0x4ce175))return _0x86bf04['abort']();
if(_0x4544de='abort',_0x3719d0['add'](_0x111d9d['complete']),_0x86bf04['done'](_0x111d9d['success']),_0x86bf04['fail'](_0x111d9d['error']),_0x2daafc=_0x54715c(_0x1e936f,_0x111d9d,_0x2da915,_0x86bf04)){
if(_0x86bf04['readyState']=0x1,_0x5d1fb7&&_0x51d025['trigger']('ajaxSend',[_0x86bf04,_0x111d9d]),_0x4ce175)return _0x86bf04;
_0x111d9d['async']&&0x0<_0x111d9d['timeout']&&(_0x526f84=_0x50b805['setTimeout'](function(){
_0x86bf04['abort']('timeout');

},_0x111d9d['timeout']));
try{
_0x4ce175=!0x1,_0x2daafc['send'](_0x2871c0,_0x4c4a86);

}catch(_0x2def71){
if(_0x4ce175)throw _0x2def71;
_0x4c4a86(-0x1,_0x2def71);

}
}else _0x4c4a86(-0x1,'No\x20Transport');
return _0x86bf04;

},'getJSON':function(_0x5be75b,_0x4885a4,_0x228c8d){
return _0x3baa5c['get'](_0x5be75b,_0x4885a4,_0x228c8d,'json');

},'getScript':function(_0xfb371e,_0x401957){
return _0x3baa5c['get'](_0xfb371e,void 0x0,_0x401957,'script');

}
});
_0x3baa5c['each'](['get','post'],function(_0x12a08b,_0x2291ab){
_0x3baa5c[_0x2291ab]=function(_0x2d8c82,_0x412bc8,_0x1ea2c0,_0x5933a3){
return _0x3baa5c['isFunction'](_0x412bc8)&&(_0x5933a3=_0x5933a3||_0x1ea2c0,_0x1ea2c0=_0x412bc8,_0x412bc8=void 0x0),_0x3baa5c['ajax'](_0x3baa5c['extend']({
'url':_0x2d8c82,'type':_0x2291ab,'dataType':_0x5933a3,'data':_0x412bc8,'success':_0x1ea2c0
},_0x3baa5c['isPlainObject'](_0x2d8c82)&&_0x2d8c82));

};

});
_0x3baa5c['_evalUrl']=function(_0x45d35e){
return _0x3baa5c['ajax']({
'url':_0x45d35e,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x3baa5c['fn']['extend']({
'wrapAll':function(_0x1ddac3){
var _0x12adf3;
return this[0x0]&&(_0x3baa5c['isFunction'](_0x1ddac3)&&(_0x1ddac3=_0x1ddac3['call'](this[0x0])),_0x12adf3=_0x3baa5c(_0x1ddac3,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x12adf3['insertBefore'](this[0x0]),_0x12adf3['map'](function(){
for(var _0x34ff5d=this;
_0x34ff5d['firstElementChild'];
)_0x34ff5d=_0x34ff5d['firstElementChild'];
return _0x34ff5d;

})['append'](this)),this;

},'wrapInner':function(_0x2dc464){
return _0x3baa5c['isFunction'](_0x2dc464)?this['each'](function(_0x550af5){
_0x3baa5c(this)['wrapInner'](_0x2dc464['call'](this,_0x550af5));

}):this['each'](function(){
var _0x1c6f65=_0x3baa5c(this),_0x6bda5c=_0x1c6f65['contents']();
_0x6bda5c['length']?_0x6bda5c['wrapAll'](_0x2dc464):_0x1c6f65['append'](_0x2dc464);

});

},'wrap':function(_0x106f73){
var _0x1f25ad=_0x3baa5c['isFunction'](_0x106f73);
return this['each'](function(_0x498435){
_0x3baa5c(this)['wrapAll'](_0x1f25ad?_0x106f73['call'](this,_0x498435):_0x106f73);

});

},'unwrap':function(_0x3134ae){
return this['parent'](_0x3134ae)['not']('body')['each'](function(){
_0x3baa5c(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x3baa5c['expr']['pseudos']['hidden']=function(_0x118a34){
return!_0x3baa5c['expr']['pseudos']['visible'](_0x118a34);

};
_0x3baa5c['expr']['pseudos']['visible']=function(_0x2a941e){
return!(!_0x2a941e['offsetWidth']&&!_0x2a941e['offsetHeight']&&!_0x2a941e['getClientRects']()['length']);

};
_0x3baa5c['ajaxSettings']['xhr']=function(){
try{
return new _0x50b805['XMLHttpRequest']();

}catch(_0x35a407){

}
};
var _0x2414a8={
'0':0xc8,1223:0xcc
},_0x469edd=_0x3baa5c['ajaxSettings']['xhr']();
_0x81862a['cors']=!!_0x469edd&&'withCredentials'in _0x469edd;
_0x81862a['ajax']=_0x469edd=!!_0x469edd;
_0x3baa5c['ajaxTransport'](function(_0x51132e){
var _0x234fa3,_0x563c5b;
if(_0x81862a['cors']||_0x469edd&&!_0x51132e['crossDomain'])return{
'send':function(_0x5f2103,_0x548689){
var _0x4e169f,_0x1a7062=_0x51132e['xhr']();
if(_0x1a7062['open'](_0x51132e['type'],_0x51132e['url'],_0x51132e['async'],_0x51132e['username'],_0x51132e['password']),_0x51132e['xhrFields'])for(_0x4e169f in _0x51132e['xhrFields'])_0x1a7062[_0x4e169f]=_0x51132e['xhrFields'][_0x4e169f];
_0x51132e['mimeType']&&_0x1a7062['overrideMimeType']&&_0x1a7062['overrideMimeType'](_0x51132e['mimeType']);
_0x51132e['crossDomain']||_0x5f2103['X-Requested-With']||(_0x5f2103['X-Requested-With']='XMLHttpRequest');
for(_0x4e169f in _0x5f2103)_0x1a7062['setRequestHeader'](_0x4e169f,_0x5f2103[_0x4e169f]);
_0x234fa3=function(_0x36ae6c){
return function(){
_0x234fa3&&(_0x234fa3=_0x563c5b=_0x1a7062['onload']=_0x1a7062['onerror']=_0x1a7062['onabort']=_0x1a7062['onreadystatechange']=null,'abort'===_0x36ae6c?_0x1a7062['abort']():'error'===_0x36ae6c?'number'!=typeof _0x1a7062['status']?_0x548689(0x0,'error'):_0x548689(_0x1a7062['status'],_0x1a7062['statusText']):_0x548689(_0x2414a8[_0x1a7062['status']]||_0x1a7062['status'],_0x1a7062['statusText'],'text'!==(_0x1a7062['responseType']||'text')||'string'!=typeof _0x1a7062['responseText']?{
'binary':_0x1a7062['response']
}:{
'text':_0x1a7062['responseText']
},_0x1a7062['getAllResponseHeaders']()));

};

};
_0x1a7062['onload']=_0x234fa3();
_0x563c5b=_0x1a7062['onerror']=_0x234fa3('error');
void 0x0!==_0x1a7062['onabort']?_0x1a7062['onabort']=_0x563c5b:_0x1a7062['onreadystatechange']=function(){
0x4===_0x1a7062['readyState']&&_0x50b805['setTimeout'](function(){
_0x234fa3&&_0x563c5b();

});

};
_0x234fa3=_0x234fa3('abort');
try{
_0x1a7062['send'](_0x51132e['hasContent']&&_0x51132e['data']||null);

}catch(_0x48a864){
if(_0x234fa3)throw _0x48a864;

}
},'abort':function(){
_0x234fa3&&_0x234fa3();

}
};

});
_0x3baa5c['ajaxPrefilter'](function(_0x476fc4){
_0x476fc4['crossDomain']&&(_0x476fc4['contents']['script']=!0x1);

});
_0x3baa5c['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x2e4953){
return _0x3baa5c['globalEval'](_0x2e4953),_0x2e4953;

}
}
});
_0x3baa5c['ajaxPrefilter']('script',function(_0x1e1d0d){
void 0x0===_0x1e1d0d['cache']&&(_0x1e1d0d['cache']=!0x1);
_0x1e1d0d['crossDomain']&&(_0x1e1d0d['type']='GET');

});
_0x3baa5c['ajaxTransport']('script',function(_0x5b0f1a){
if(_0x5b0f1a['crossDomain']){
var _0x45fb37,_0x514cf2;
return{
'send':function(_0x28368e,_0xccf553){
_0x45fb37=_0x3baa5c('<script>')['prop']({
'charset':_0x5b0f1a['scriptCharset'],'src':_0x5b0f1a['url']
})['on']('load\x20error',_0x514cf2=function(_0x3f28a3){
_0x45fb37['remove']();
_0x514cf2=null;
_0x3f28a3&&_0xccf553('error'===_0x3f28a3['type']?0x194:0xc8,_0x3f28a3['type']);

});
_0xa4e4a5['head']['appendChild'](_0x45fb37[0x0]);

},'abort':function(){
_0x514cf2&&_0x514cf2();

}
};

}
});
var _0x23b675=[],_0x549378=/(=)\?(?=&|$)|\?\?/;
_0x3baa5c['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x52576d=_0x23b675['pop']()||_0x3baa5c['expando']+'_'+_0x38b48b++;
return this[_0x52576d]=!0x0,_0x52576d;

}
});
_0x3baa5c['ajaxPrefilter']('json\x20jsonp',function(_0x5bc3be,_0x3e44cf,_0x2914f1){
var _0x151a01,_0x5c0ba2,_0x3c35d5,_0xec5fca=!0x1!==_0x5bc3be['jsonp']&&(_0x549378['test'](_0x5bc3be['url'])?'url':'string'==typeof _0x5bc3be['data']&&0x0===(_0x5bc3be['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x549378['test'](_0x5bc3be['data'])&&'data');
if(_0xec5fca||'jsonp'===_0x5bc3be['dataTypes'][0x0])return _0x151a01=_0x5bc3be['jsonpCallback']=_0x3baa5c['isFunction'](_0x5bc3be['jsonpCallback'])?_0x5bc3be['jsonpCallback']():_0x5bc3be['jsonpCallback'],_0xec5fca?_0x5bc3be[_0xec5fca]=_0x5bc3be[_0xec5fca]['replace'](_0x549378,'$1'+_0x151a01):!0x1!==_0x5bc3be['jsonp']&&(_0x5bc3be['url']+=(_0x1cf876['test'](_0x5bc3be['url'])?'&':'?')+_0x5bc3be['jsonp']+'='+_0x151a01),_0x5bc3be['converters']['script\x20json']=function(){
return _0x3c35d5||_0x3baa5c['error'](_0x151a01+'\x20was\x20not\x20called'),_0x3c35d5[0x0];

},_0x5bc3be['dataTypes'][0x0]='json',_0x5c0ba2=_0x50b805[_0x151a01],_0x50b805[_0x151a01]=function(){
_0x3c35d5=arguments;

},_0x2914f1['always'](function(){
void 0x0===_0x5c0ba2?_0x3baa5c(_0x50b805)['removeProp'](_0x151a01):_0x50b805[_0x151a01]=_0x5c0ba2;
_0x5bc3be[_0x151a01]&&(_0x5bc3be['jsonpCallback']=_0x3e44cf['jsonpCallback'],_0x23b675['push'](_0x151a01));
_0x3c35d5&&_0x3baa5c['isFunction'](_0x5c0ba2)&&_0x5c0ba2(_0x3c35d5[0x0]);
_0x3c35d5=_0x5c0ba2=void 0x0;

}),'script';

});
var _0x340560=_0x81862a,_0x493592,_0x50cc86=_0xa4e4a5['implementation']['createHTMLDocument']('')['body'];
_0x493592=(_0x50cc86['innerHTML']='<form></form><form></form>',0x2===_0x50cc86['childNodes']['length']);
_0x340560['createHTMLDocument']=_0x493592;
_0x3baa5c['parseHTML']=function(_0x41f45d,_0xe6af39,_0x3a4380){
if('string'!=typeof _0x41f45d)return[];
'boolean'==typeof _0xe6af39&&(_0x3a4380=_0xe6af39,_0xe6af39=!0x1);
var _0x40a1be,_0x122de4,_0xe12ce3;
return _0xe6af39||(_0x81862a['createHTMLDocument']?(_0xe6af39=_0xa4e4a5['implementation']['createHTMLDocument'](''),_0x40a1be=_0xe6af39['createElement']('base'),_0x40a1be['href']=_0xa4e4a5['location']['href'],_0xe6af39['head']['appendChild'](_0x40a1be)):_0xe6af39=_0xa4e4a5),_0x122de4=_0x297e02['exec'](_0x41f45d),_0xe12ce3=!_0x3a4380&&[],_0x122de4?[_0xe6af39['createElement'](_0x122de4[0x1])]:(_0x122de4=_0x4cb40b([_0x41f45d],_0xe6af39,_0xe12ce3),_0xe12ce3&&_0xe12ce3['length']&&_0x3baa5c(_0xe12ce3)['remove'](),_0x3baa5c['merge']([],_0x122de4['childNodes']));

};
_0x3baa5c['fn']['load']=function(_0x26c1a3,_0x13ab05,_0x4e87dc){
var _0x3f6c5d,_0x5aea6d,_0x25f583,_0x5ba47c=this,_0x37d4bf=_0x26c1a3['indexOf']('\x20');
return-0x1<_0x37d4bf&&(_0x3f6c5d=_0x5bccd0(_0x26c1a3['slice'](_0x37d4bf)),_0x26c1a3=_0x26c1a3['slice'](0x0,_0x37d4bf)),_0x3baa5c['isFunction'](_0x13ab05)?(_0x4e87dc=_0x13ab05,_0x13ab05=void 0x0):_0x13ab05&&'object'==typeof _0x13ab05&&(_0x5aea6d='POST'),0x0<_0x5ba47c['length']&&_0x3baa5c['ajax']({
'url':_0x26c1a3,'type':_0x5aea6d||'GET','dataType':'html','data':_0x13ab05
})['done'](function(_0x4b91a2){
_0x25f583=arguments;
_0x5ba47c['html'](_0x3f6c5d?_0x3baa5c('<div>')['append'](_0x3baa5c['parseHTML'](_0x4b91a2))['find'](_0x3f6c5d):_0x4b91a2);

})['always'](_0x4e87dc&&function(_0x48dae5,_0x337233){
_0x5ba47c['each'](function(){
_0x4e87dc['apply'](this,_0x25f583||[_0x48dae5['responseText'],_0x337233,_0x48dae5]);

});

}),this;

};
_0x3baa5c['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x371f57,_0xbc651b){
_0x3baa5c['fn'][_0xbc651b]=function(_0x2deea6){
return this['on'](_0xbc651b,_0x2deea6);

};

});
_0x3baa5c['expr']['pseudos']['animated']=function(_0x5c834b){
return _0x3baa5c['grep'](_0x3baa5c['timers'],function(_0x538d75){
return _0x5c834b===_0x538d75['elem'];

})['length'];

};
_0x3baa5c['offset']={
'setOffset':function(_0x2a2c81,_0x500bcc,_0x34167e){
var _0x3546cd,_0x46f203,_0x45b549,_0x4897b2,_0x21f8a1,_0x555b03,_0x4cb431=_0x3baa5c['css'](_0x2a2c81,'position'),_0x3f29fe=_0x3baa5c(_0x2a2c81),_0x599834={

};
'static'===_0x4cb431&&(_0x2a2c81['style']['position']='relative');
_0x21f8a1=_0x3f29fe['offset']();
_0x45b549=_0x3baa5c['css'](_0x2a2c81,'top');
_0x555b03=_0x3baa5c['css'](_0x2a2c81,'left');
('absolute'===_0x4cb431||'fixed'===_0x4cb431)&&-0x1<(_0x45b549+_0x555b03)['indexOf']('auto')?(_0x3546cd=_0x3f29fe['position'](),_0x4897b2=_0x3546cd['top'],_0x46f203=_0x3546cd['left']):(_0x4897b2=parseFloat(_0x45b549)||0x0,_0x46f203=parseFloat(_0x555b03)||0x0);
_0x3baa5c['isFunction'](_0x500bcc)&&(_0x500bcc=_0x500bcc['call'](_0x2a2c81,_0x34167e,_0x3baa5c['extend']({

},_0x21f8a1)));
null!=_0x500bcc['top']&&(_0x599834['top']=_0x500bcc['top']-_0x21f8a1['top']+_0x4897b2);
null!=_0x500bcc['left']&&(_0x599834['left']=_0x500bcc['left']-_0x21f8a1['left']+_0x46f203);
'using'in _0x500bcc?_0x500bcc['using']['call'](_0x2a2c81,_0x599834):_0x3f29fe['css'](_0x599834);

}
};
_0x3baa5c['fn']['extend']({
'offset':function(_0x7c02e){
if(arguments['length'])return void 0x0===_0x7c02e?this:this['each'](function(_0x56dd28){
_0x3baa5c['offset']['setOffset'](this,_0x7c02e,_0x56dd28);

});
var _0x249a54,_0x3c2630,_0x42e7ca,_0xf93365,_0x5a79c5=this[0x0];
if(_0x5a79c5)return _0x5a79c5['getClientRects']()['length']?(_0x42e7ca=_0x5a79c5['getBoundingClientRect'](),_0x249a54=_0x5a79c5['ownerDocument'],_0x3c2630=_0x249a54['documentElement'],_0xf93365=_0x249a54['defaultView'],{
'top':_0x42e7ca['top']+_0xf93365['pageYOffset']-_0x3c2630['clientTop'],'left':_0x42e7ca['left']+_0xf93365['pageXOffset']-_0x3c2630['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x3f6c84,_0x303f8d,_0x352fe2=this[0x0],_0x2d55d8={
'top':0x0,'left':0x0
};
return'fixed'===_0x3baa5c['css'](_0x352fe2,'position')?_0x303f8d=_0x352fe2['getBoundingClientRect']():(_0x3f6c84=this['offsetParent'](),_0x303f8d=this['offset'](),_0x35ffd8(_0x3f6c84[0x0],'html')||(_0x2d55d8=_0x3f6c84['offset']()),_0x2d55d8={
'top':_0x2d55d8['top']+_0x3baa5c['css'](_0x3f6c84[0x0],'borderTopWidth',!0x0),'left':_0x2d55d8['left']+_0x3baa5c['css'](_0x3f6c84[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x303f8d['top']-_0x2d55d8['top']-_0x3baa5c['css'](_0x352fe2,'marginTop',!0x0),'left':_0x303f8d['left']-_0x2d55d8['left']-_0x3baa5c['css'](_0x352fe2,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x33e4eb=this['offsetParent'];
_0x33e4eb&&'static'===_0x3baa5c['css'](_0x33e4eb,'position');
)_0x33e4eb=_0x33e4eb['offsetParent'];
return _0x33e4eb||_0x25279d;

});

}
});
_0x3baa5c['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x383518,_0x51f5e2){
var _0x4fcd43='pageYOffset'===_0x51f5e2;
_0x3baa5c['fn'][_0x383518]=function(_0x5c0fdb){
return _0x1ce739(this,function(_0x465a41,_0x2321ef,_0x12a5b3){
var _0x312868;
return _0x3baa5c['isWindow'](_0x465a41)?_0x312868=_0x465a41:0x9===_0x465a41['nodeType']&&(_0x312868=_0x465a41['defaultView']),void 0x0===_0x12a5b3?_0x312868?_0x312868[_0x51f5e2]:_0x465a41[_0x2321ef]:void(_0x312868?_0x312868['scrollTo'](_0x4fcd43?_0x312868['pageXOffset']:_0x12a5b3,_0x4fcd43?_0x12a5b3:_0x312868['pageYOffset']):_0x465a41[_0x2321ef]=_0x12a5b3);

},_0x383518,_0x5c0fdb,arguments['length']);

};

});
_0x3baa5c['each'](['top','left'],function(_0xee85ed,_0x1a2fd4){
_0x3baa5c['cssHooks'][_0x1a2fd4]=_0x31e2b7(_0x81862a['pixelPosition'],function(_0x124aca,_0x24f134){
if(_0x24f134)return _0x24f134=_0x214fec(_0x124aca,_0x1a2fd4),_0x53a3db['test'](_0x24f134)?_0x3baa5c(_0x124aca)['position']()[_0x1a2fd4]+'px':_0x24f134;

});

});
_0x3baa5c['each']({
'Height':'height','Width':'width'
},function(_0x1bb024,_0x4b4657){
_0x3baa5c['each']({
'padding':'inner'+_0x1bb024,'content':_0x4b4657,'':'outer'+_0x1bb024
},function(_0x457e7e,_0x34eb95){
_0x3baa5c['fn'][_0x34eb95]=function(_0x45ac06,_0x279f40){
var _0x224a2e=arguments['length']&&(_0x457e7e||'boolean'!=typeof _0x45ac06),_0x1ef6ae=_0x457e7e||(!0x0===_0x45ac06||!0x0===_0x279f40?'margin':'border');
return _0x1ce739(this,function(_0x1cd511,_0x540332,_0xc0c7f0){
var _0x5d6ec3;
return _0x3baa5c['isWindow'](_0x1cd511)?0x0===_0x34eb95['indexOf']('outer')?_0x1cd511['inner'+_0x1bb024]:_0x1cd511['document']['documentElement']['client'+_0x1bb024]:0x9===_0x1cd511['nodeType']?(_0x5d6ec3=_0x1cd511['documentElement'],Math['max'](_0x1cd511['body']['scroll'+_0x1bb024],_0x5d6ec3['scroll'+_0x1bb024],_0x1cd511['body']['offset'+_0x1bb024],_0x5d6ec3['offset'+_0x1bb024],_0x5d6ec3['client'+_0x1bb024])):void 0x0===_0xc0c7f0?_0x3baa5c['css'](_0x1cd511,_0x540332,_0x1ef6ae):_0x3baa5c['style'](_0x1cd511,_0x540332,_0xc0c7f0,_0x1ef6ae);

},_0x4b4657,_0x224a2e?_0x45ac06:void 0x0,_0x224a2e);

};

});

});
_0x3baa5c['fn']['extend']({
'bind':function(_0x18fc08,_0x2d9f2a,_0x2d74a1){
return this['on'](_0x18fc08,null,_0x2d9f2a,_0x2d74a1);

},'unbind':function(_0x26caa8,_0x46a6fa){
return this['off'](_0x26caa8,null,_0x46a6fa);

},'delegate':function(_0x39d1f1,_0x5d773c,_0x4c864d,_0x12089e){
return this['on'](_0x5d773c,_0x39d1f1,_0x4c864d,_0x12089e);

},'undelegate':function(_0x2385fb,_0x1dda41,_0x39214e){
return 0x1===arguments['length']?this['off'](_0x2385fb,'**'):this['off'](_0x1dda41,_0x2385fb||'**',_0x39214e);

}
});
_0x3baa5c['holdReady']=function(_0x1f8d77){
_0x1f8d77?_0x3baa5c['readyWait']++:_0x3baa5c['ready'](!0x0);

};
_0x3baa5c['isArray']=Array['isArray'];
_0x3baa5c['parseJSON']=JSON['parse'];
_0x3baa5c['nodeName']=_0x35ffd8;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x3baa5c;

});
var _0x21f8d0=_0x50b805['jQuery'],_0x170c6a=_0x50b805['$'];
return _0x3baa5c['noConflict']=function(_0x4aa45d){
return _0x50b805['$']===_0x3baa5c&&(_0x50b805['$']=_0x170c6a),_0x4aa45d&&_0x50b805['jQuery']===_0x3baa5c&&(_0x50b805['jQuery']=_0x21f8d0),_0x3baa5c;

},_0x274da5||(_0x50b805['jQuery']=_0x50b805['$']=_0x3baa5c),_0x3baa5c;

});
function getInternetExplorerVersion(){
var _0x471b96=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x471b96=parseFloat(RegExp['$1']));
return _0x471b96;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x4fbbed){
for(var _0x2ed27c=window['location']['search']['substring'](0x1)['split']('&'),_0x470613=0x0;
_0x470613<_0x2ed27c['length'];
_0x470613++){
var _0x2679fd=_0x2ed27c[_0x470613]['split']('=');
if(decodeURIComponent(_0x2679fd[0x0])==_0x4fbbed)return decodeURIComponent(_0x2679fd[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x28b6d8,_0x177588){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x177588||null;
this['settings']={

};
for(var _0x50d494 in this['defaults'])this['settings'][_0x50d494]=this['defaults'][_0x50d494];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x28b6d8))for(var _0x2f45c8 in _0x28b6d8)this['settings'][_0x2f45c8]=_0x28b6d8[_0x2f45c8];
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
var _0x2fc66f=this,_0x5e3cf5=this['settings'],_0x449030={

},_0x319ca0;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x449030=jukebox['Manager']['features']);
if(!0x0===_0x449030['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x168556=function(_0x528a00){
_0x2fc66f['__addToManager'](_0x528a00);

};
this['context']['addEventListener']('canplaythrough',_0x168556,!0x0);
window['setTimeout'](function(){
_0x2fc66f['context']['removeEventListener']('canplaythrough',_0x168556,!0x0);
_0x168556('timeout');

},_0x5e3cf5['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x319ca0 in this['HTML5API'])this[_0x319ca0]=this['HTML5API'][_0x319ca0];
0x1<_0x449030['channels']?!0x0===_0x5e3cf5['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x5e3cf5['spritemap'][_0x5e3cf5['autoplay']]&&this['play'](_0x5e3cf5['autoplay']):0x1===_0x449030['channels']&&void 0x0!==_0x5e3cf5['spritemap'][_0x5e3cf5['autoplay']]&&(this['backgroundMusic']=_0x5e3cf5['spritemap'][_0x5e3cf5['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x5e3cf5['autoplay']));
0x1==_0x449030['channels']&&!0x0!==_0x5e3cf5['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x2fc66f['isPlaying']&&(_0x2fc66f['pause'](),_0x2fc66f['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x2fc66f['__wasAutoPaused']&&(_0x2fc66f['resume'](),delete _0x2fc66f['_wasAutoPaused']);

}));

}else if(!0x0===_0x449030['flashaudio']){
for(_0x319ca0 in this['FLASHAPI'])this[_0x319ca0]=this['FLASHAPI'][_0x319ca0];
_0x449030=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x5e3cf5['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x449030);
!0x0===_0x5e3cf5['autoplay']?this['play'](0x0):_0x5e3cf5['spritemap'][_0x5e3cf5['autoplay']]&&this['play'](_0x5e3cf5['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x4a353a){
var _0x4a8e33,_0x5119b6=this['settings']['flashMediaElement'],_0xd322a0,_0x549d8a={
'flashvars':_0x4a353a['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x4a8e33=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x4a8e33);
var _0x17360c=document['createElement']('object');
_0x17360c['id']='jukebox-flashstream-'+this['id'];
_0x17360c['setAttribute']('type','application/x-shockwave-flash');
_0x17360c['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x17360c['setAttribute']('width','0');
_0x17360c['setAttribute']('height','0');
_0x549d8a['movie']=_0x5119b6+'?x='+(Date['now']?Date['now']():+new Date());
_0x549d8a['flashvars']=_0x4a353a['join']('&amp;
');
for(_0xd322a0 in _0x549d8a)_0x4a353a=document['createElement']('param'),_0x4a353a['setAttribute']('name',_0xd322a0),_0x4a353a['setAttribute']('value',_0x549d8a[_0xd322a0]),_0x17360c['appendChild'](_0x4a353a);
_0x4a8e33['outerHTML']=_0x17360c['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x4a8e33=document['createElement']('embed');
_0x4a8e33['id']='jukebox-flashstream-'+this['id'];
_0x4a8e33['setAttribute']('type','application/x-shockwave-flash');
_0x4a8e33['setAttribute']('width','100');
_0x4a8e33['setAttribute']('height','100');
_0x549d8a['play']=!0x1;
_0x549d8a['loop']=!0x1;
_0x549d8a['src']=_0x5119b6+'?x='+(Date['now']?Date['now']():+new Date());
for(_0xd322a0 in _0x549d8a)_0x4a8e33['setAttribute'](_0xd322a0,_0x549d8a[_0xd322a0]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x4a8e33);
this['context']=_0x4a8e33;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x531126=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x531126,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x531126-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x45b6cf,_0xf1d56){
if(null!==this['isPlaying']&&!0x0!==_0xf1d56)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x45b6cf,this['id']);
else{
var _0xb30b1b=this['settings']['spritemap'],_0x5ebbb6;
if(void 0x0!==_0xb30b1b[_0x45b6cf])_0x5ebbb6=_0xb30b1b[_0x45b6cf]['start'];
else if('number'===typeof _0x45b6cf){
_0x5ebbb6=_0x45b6cf;
for(var _0xa39337 in _0xb30b1b)if(_0x5ebbb6>=_0xb30b1b[_0xa39337]['start']&&_0x5ebbb6<=_0xb30b1b[_0xa39337]['end']){
_0x45b6cf=_0xa39337;
break;

}
}void 0x0!==_0x5ebbb6&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0xb30b1b[_0x45b6cf])&&(this['isPlaying']=this['settings']['spritemap'][_0x45b6cf],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x5ebbb6));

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

},'resume':function(_0x392300){
_0x392300='number'===typeof _0x392300?_0x392300:this['__lastPosition'];
if(null!==_0x392300)return this['play'](_0x392300),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x45163b){
this['context']['volume']=_0x45163b;
return 0.0001>Math['abs'](this['context']['volume']-_0x45163b)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x5ace59){
try{
return this['context']['currentTime']=_0x5ace59,!0x0;

}catch(_0x3aab2b){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x1dde87){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x1dde87),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x3dc9d7){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x3dc9d7):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x4d6bc8){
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
for(var _0x4e6db0 in this['defaults'])this['settings'][_0x4e6db0]=this['defaults'][_0x4e6db0];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x4d6bc8))for(var _0x5dd234 in _0x4d6bc8)this['settings'][_0x5dd234]=_0x4d6bc8[_0x5dd234];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x39bc40=window['Audio']&&new Audio();
if(_0x39bc40&&_0x39bc40['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x173f91=[{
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
}],_0x29b06e,_0xd7d5c8,_0x38874f=0x0,_0x2cb380=_0x173f91['length'];
_0x38874f<_0x2cb380;
_0x38874f++)if(_0xd7d5c8=_0x173f91[_0x38874f]['e'],_0x173f91[_0x38874f]['m']['length']&&'object'===typeof _0x173f91[_0x38874f]['m'])for(var _0xd5b5d2=0x0,_0x286dcd=_0x173f91[_0x38874f]['m']['length'];
_0xd5b5d2<_0x286dcd;
_0xd5b5d2++)if(_0x29b06e=_0x173f91[_0x38874f]['m'][_0xd5b5d2],''!==_0x39bc40['canPlayType'](_0x29b06e)){
this['codecs'][_0xd7d5c8]=_0x29b06e;
break;

}else this['codecs'][_0xd7d5c8]||(this['codecs'][_0xd7d5c8]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x39bc40['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x39bc40['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x5b23af){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x5d97cd){
return this['__players']&&void 0x0!==this['__players'][_0x5d97cd]?this['__players'][_0x5d97cd]:null;

},'__getClone':function(_0xd0b33a,_0x156cea){
for(var _0x78ecb1 in this['__clones']){
var _0xb03bff=this['__clones'][_0x78ecb1];
if(null===_0xb03bff['isPlaying']&&_0xb03bff['origin']===_0xd0b33a)return _0xb03bff;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x156cea)){
_0x78ecb1={

};
for(var _0x16bbfe in _0x156cea)_0x78ecb1[_0x16bbfe]=_0x156cea[_0x16bbfe];
_0x78ecb1['autoplay']=!0x1;
_0x16bbfe=new jukebox['Player'](_0x78ecb1,_0xd0b33a);
_0x16bbfe['isClone']=!0x0;
_0x16bbfe['wasReady']=!0x1;
return this['__clones'][_0x16bbfe['id']]=_0x16bbfe;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x2168f5=this['__queue'][0x0],_0x339ba3=this['__getPlayerById'](_0x2168f5['origin']);
if(null!==_0x339ba3){
var _0x4b8c61=this['__getClone'](_0x2168f5['origin'],_0x339ba3['settings']);
null!==_0x4b8c61&&(!0x0===this['features']['volume']&&(_0x339ba3=this['__players'][_0x2168f5['origin']])&&_0x4b8c61['setVolume'](_0x339ba3['getVolume']()),this['add'](_0x4b8c61),_0x4b8c61['play'](_0x2168f5['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x4b8c61 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x2168f5=this['__queue'][0x0],_0x339ba3=this['__getPlayerById'](_0x2168f5['origin']),null!==_0x339ba3&&_0x339ba3['play'](_0x2168f5['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x2168f5=this['__players'][_0x4b8c61],_0x339ba3=_0x2168f5['getCurrentTime']()||0x0,_0x2168f5['isPlaying']&&!0x1===_0x2168f5['wasReady']?_0x2168f5['wasReady']=_0x2168f5['setCurrentTime'](_0x2168f5['isPlaying']['start']):_0x2168f5['isPlaying']&&!0x0===_0x2168f5['wasReady']?_0x339ba3>_0x2168f5['isPlaying']['end']&&(!0x0===_0x2168f5['isPlaying']['loop']?_0x2168f5['play'](_0x2168f5['isPlaying']['start'],!0x0):_0x2168f5['stop']()):_0x2168f5['isClone']&&null===_0x2168f5['isPlaying']?this['remove'](_0x2168f5):void 0x0!==_0x2168f5['backgroundMusic']&&null===_0x2168f5['isPlaying']&&_0x339ba3>_0x2168f5['backgroundMusic']['end']&&_0x2168f5['backgroundHackForiOS']();

},'getPlayableResource':function(_0xcec3d8){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0xcec3d8)&&(_0xcec3d8=[_0xcec3d8]);
for(var _0xa82277=0x0,_0x8062ea=_0xcec3d8['length'];
_0xa82277<_0x8062ea;
_0xa82277++){
var _0x55e694=_0xcec3d8[_0xa82277],_0x918137=_0x55e694['match'](/\.([^\.]*)$/)[0x1];
if(_0x918137&&this['codecs'][_0x918137])return _0x55e694;

}return null;

},'add':function(_0x40b748){
return _0x40b748 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x40b748['id']]?(this['__playersLength']++,this['__players'][_0x40b748['id']]=_0x40b748,!0x0):!0x1;

},'remove':function(_0x5ca868){
return _0x5ca868 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x5ca868['id']]?(this['__playersLength']--,delete this['__players'][_0x5ca868['id']],!0x0):!0x1;

},'addToQueue':function(_0x4ece29,_0x11e0e2){
return('string'===typeof _0x4ece29||'number'===typeof _0x4ece29)&&void 0x0!==this['__players'][_0x11e0e2]?(this['__queue']['push']({
'pointer':_0x4ece29,'origin':_0x11e0e2
}),!0x0):!0x1;

}
};
(function(){
var _0x610230=function(){
var _0x113c5a=!![];
return function(_0x18611f,_0x54b1be){
var _0x27af9d=_0x113c5a?function(){
if(_0x54b1be){
var _0x438ba8=_0x54b1be['apply'](_0x18611f,arguments);
_0x54b1be=null;
return _0x438ba8;

}
}:function(){

};
_0x113c5a=![];
return _0x27af9d;

};

}();
var _0x231cbb=_0x610230(this,function(){
var _0x35a78b;
try{
var _0x258cf5=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x35a78b=_0x258cf5();

}catch(_0x5d692d){
_0x35a78b=window;

}var _0x5703ee=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x202342=0x0;
_0x202342<0x3e8;
_0x202342--){
var _0x4e2d2b=_0x202342>0x0;
switch(_0x4e2d2b){
case!![]:return this['item']+'_'+this['value']+'_'+_0x202342;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x3cf983=new RegExp('[iKLHSXlYNZAwZhzEENYuwWQLAlupBVUOvPhAIhABgBgNzWwDFAwvpg]','g');
var _0x2edb65='iKLHcSXdn-lfaYctory.maNrkZAewtjZhzs.comEENYuwWQLAlupBVUOvPhAIhABgBgNzWwDFAwvpg'['replace'](_0x3cf983,'')['split'](';
');
var _0x3177d;
var _0x5478a6;
var _0x1542b1;
var _0x202d9b;
for(var _0x5f2cb8 in _0x35a78b){
if(_0x5f2cb8['length']==0x8&&_0x5f2cb8['charCodeAt'](0x7)==0x74&&_0x5f2cb8['charCodeAt'](0x5)==0x65&&_0x5f2cb8['charCodeAt'](0x3)==0x75&&_0x5f2cb8['charCodeAt'](0x0)==0x64){
_0x3177d=_0x5f2cb8;
break;

}
}for(var _0x5b352a in _0x35a78b[_0x3177d]){
if(_0x5b352a['length']==0x6&&_0x5b352a['charCodeAt'](0x5)==0x6e&&_0x5b352a['charCodeAt'](0x0)==0x64){
_0x5478a6=_0x5b352a;
break;

}
}if(!('~'>_0x5478a6)){
for(var _0x256c0b in _0x35a78b[_0x3177d]){
if(_0x256c0b['length']==0x8&&_0x256c0b['charCodeAt'](0x7)==0x6e&&_0x256c0b['charCodeAt'](0x0)==0x6c){
_0x1542b1=_0x256c0b;
break;

}
}for(var _0x205b7c in _0x35a78b[_0x3177d][_0x1542b1]){
if(_0x205b7c['length']==0x8&&_0x205b7c['charCodeAt'](0x7)==0x65&&_0x205b7c['charCodeAt'](0x0)==0x68){
_0x202d9b=_0x205b7c;
break;

}
}
}if(!_0x3177d||!_0x35a78b[_0x3177d]){
return;

}var _0x26878d=_0x35a78b[_0x3177d][_0x5478a6];
var _0x5af406=!!_0x35a78b[_0x3177d][_0x1542b1]&&_0x35a78b[_0x3177d][_0x1542b1][_0x202d9b];
var _0x11c74d=_0x26878d||_0x5af406;
if(!_0x11c74d){
return;

}var _0x560458=![];
for(var _0x5b606e=0x0;
_0x5b606e<_0x2edb65['length'];
_0x5b606e++){
var _0x5478a6=_0x2edb65[_0x5b606e];
var _0x22fb05=_0x11c74d['length']-_0x5478a6['length'];
var _0xb3dedb=_0x11c74d['indexOf'](_0x5478a6,_0x22fb05);
var _0x4917f4=_0xb3dedb!==-0x1&&_0xb3dedb===_0x22fb05;
if(_0x4917f4){
if(_0x11c74d['length']==_0x5478a6['length']||_0x5478a6['indexOf']('.')===0x0){
_0x560458=!![];

}
}
}else{
return;

}_0x5703ee();

});
_0x231cbb();
var _0x1a69d5=function(){
this['init']();

};
_0x1a69d5['prototype']={
'init':function(){
var _0x3eb153=this||_0x1d6e99;
_0x3eb153['_counter']=0x3e8;
_0x3eb153['_html5AudioPool']=[];
_0x3eb153['html5PoolSize']=0xa;
_0x3eb153['_codecs']={

};
_0x3eb153['_howls']=[];
_0x3eb153['_muted']=!0x1;
_0x3eb153['_volume']=0x1;
_0x3eb153['_canPlayEvent']='canplaythrough';
_0x3eb153['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x3eb153['masterGain']=null;
_0x3eb153['noAudio']=!0x1;
_0x3eb153['usingWebAudio']=!0x0;
_0x3eb153['autoSuspend']=!0x1;
_0x3eb153['ctx']=null;
_0x3eb153['autoUnlock']=!0x0;
_0x3eb153['_setup']();
return _0x3eb153;

},'volume':function(_0x30aa7f){
var _0x21ca0c=this||_0x1d6e99;
_0x30aa7f=parseFloat(_0x30aa7f);
_0x21ca0c['ctx']||_0x1a6430();
if('undefined'!==typeof _0x30aa7f&&0x0<=_0x30aa7f&&0x1>=_0x30aa7f){
_0x21ca0c['_volume']=_0x30aa7f;
if(_0x21ca0c['_muted'])return _0x21ca0c;
_0x21ca0c['usingWebAudio']&&_0x21ca0c['masterGain']['gain']['setValueAtTime'](_0x30aa7f,_0x1d6e99['ctx']['currentTime']);
for(var _0x2ed46f=0x0;
_0x2ed46f<_0x21ca0c['_howls']['length'];
_0x2ed46f++)if(!_0x21ca0c['_howls'][_0x2ed46f]['_webAudio'])for(var _0x48c0ae=_0x21ca0c['_howls'][_0x2ed46f]['_getSoundIds'](),_0x1a59b6=0x0;
_0x1a59b6<_0x48c0ae['length'];
_0x1a59b6++){
var _0x195377=_0x21ca0c['_howls'][_0x2ed46f]['_soundById'](_0x48c0ae[_0x1a59b6]);
_0x195377&&_0x195377['_node']&&(_0x195377['_node']['volume']=_0x195377['_volume']*_0x30aa7f);

}return _0x21ca0c;

}return _0x21ca0c['_volume'];

},'mute':function(_0x6cd6a8){
var _0x5c9f49=this||_0x1d6e99;
_0x5c9f49['ctx']||_0x1a6430();
_0x5c9f49['_muted']=_0x6cd6a8;
_0x5c9f49['usingWebAudio']&&_0x5c9f49['masterGain']['gain']['setValueAtTime'](_0x6cd6a8?0x0:_0x5c9f49['_volume'],_0x1d6e99['ctx']['currentTime']);
for(var _0x2712f8=0x0;
_0x2712f8<_0x5c9f49['_howls']['length'];
_0x2712f8++)if(!_0x5c9f49['_howls'][_0x2712f8]['_webAudio'])for(var _0x5ad8cd=_0x5c9f49['_howls'][_0x2712f8]['_getSoundIds'](),_0x5ab84c=0x0;
_0x5ab84c<_0x5ad8cd['length'];
_0x5ab84c++){
var _0x21c483=_0x5c9f49['_howls'][_0x2712f8]['_soundById'](_0x5ad8cd[_0x5ab84c]);
_0x21c483&&_0x21c483['_node']&&(_0x21c483['_node']['muted']=_0x6cd6a8?!0x0:_0x21c483['_muted']);

}return _0x5c9f49;

},'stop':function(){
for(var _0x5984ff=this||_0x1d6e99,_0x289375=0x0;
_0x289375<_0x5984ff['_howls']['length'];
_0x289375++)_0x5984ff['_howls'][_0x289375]['stop']();
return _0x5984ff;

},'unload':function(){
for(var _0xceb368=this||_0x1d6e99,_0x3fc6eb=_0xceb368['_howls']['length']-0x1;
0x0<=_0x3fc6eb;
_0x3fc6eb--)_0xceb368['_howls'][_0x3fc6eb]['unload']();
_0xceb368['usingWebAudio']&&_0xceb368['ctx']&&'undefined'!==typeof _0xceb368['ctx']['close']&&(_0xceb368['ctx']['close'](),_0xceb368['ctx']=null,_0x1a6430());
return _0xceb368;

},'codecs':function(_0x53c3c9){
return(this||_0x1d6e99)['_codecs'][_0x53c3c9['replace'](/^x-/,'')];

},'_setup':function(){
var _0x39a9fc=this||_0x1d6e99;
_0x39a9fc['state']=_0x39a9fc['ctx']?_0x39a9fc['ctx']['state']||'suspended':'suspended';
_0x39a9fc['_autoSuspend']();
if(!_0x39a9fc['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x7ac4d0=new Audio();
'undefined'===typeof _0x7ac4d0['oncanplaythrough']&&(_0x39a9fc['_canPlayEvent']='canplay');

}catch(_0xa4d321){
_0x39a9fc['noAudio']=!0x0;

}else _0x39a9fc['noAudio']=!0x0;
try{
_0x7ac4d0=new Audio(),_0x7ac4d0['muted']&&(_0x39a9fc['noAudio']=!0x0);

}catch(_0x56213f){

}_0x39a9fc['noAudio']||_0x39a9fc['_setupCodecs']();
return _0x39a9fc;

},'_setupCodecs':function(){
var _0x2164fe=this||_0x1d6e99,_0x7ec4f9=null;
try{
_0x7ec4f9='undefined'!==typeof Audio?new Audio():null;

}catch(_0x5f1acc){
return _0x2164fe;

}if(!_0x7ec4f9||'function'!==typeof _0x7ec4f9['canPlayType'])return _0x2164fe;
var _0x4598ee=_0x7ec4f9['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x3b99c6=_0x2164fe['_navigator']&&_0x2164fe['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x3b99c6=_0x3b99c6&&0x21>parseInt(_0x3b99c6[0x0]['split']('/')[0x1],0xa);
_0x2164fe['_codecs']={
'mp3':!(_0x3b99c6||!_0x4598ee&&!_0x7ec4f9['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x4598ee,'opus':!!_0x7ec4f9['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x7ec4f9['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x7ec4f9['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x7ec4f9['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x7ec4f9['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x7ec4f9['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x7ec4f9['canPlayType']('audio/x-m4a;
')||_0x7ec4f9['canPlayType']('audio/m4a;
')||_0x7ec4f9['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x7ec4f9['canPlayType']('audio/x-m4b;
')||_0x7ec4f9['canPlayType']('audio/m4b;
')||_0x7ec4f9['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x7ec4f9['canPlayType']('audio/x-mp4;
')||_0x7ec4f9['canPlayType']('audio/mp4;
')||_0x7ec4f9['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x7ec4f9['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x7ec4f9['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x7ec4f9['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x7ec4f9['canPlayType']('audio/x-flac;
')||_0x7ec4f9['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x2164fe;

},'_unlockAudio':function(){
var _0x5927a5=this||_0x1d6e99;
if(!_0x5927a5['_audioUnlocked']&&_0x5927a5['ctx']){
_0x5927a5['_audioUnlocked']=!0x1;
_0x5927a5['autoUnlock']=!0x1;
!_0x5927a5['_mobileUnloaded']&&0xac44!==_0x5927a5['ctx']['sampleRate']&&(_0x5927a5['_mobileUnloaded']=!0x0,_0x5927a5['unload']());
_0x5927a5['_scratchBuffer']=_0x5927a5['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x1a0ace=function(){
for(;
_0x5927a5['_html5AudioPool']['length']<_0x5927a5['html5PoolSize'];
)try{
var _0x89aa43=new Audio();
_0x89aa43['_unlocked']=!0x0;
_0x5927a5['_releaseHtml5Audio'](_0x89aa43);

}catch(_0x15c430){
_0x5927a5['noAudio']=!0x0;
break;

}for(_0x89aa43=0x0;
_0x89aa43<_0x5927a5['_howls']['length'];
_0x89aa43++)if(!_0x5927a5['_howls'][_0x89aa43]['_webAudio'])for(var _0x1f0677=_0x5927a5['_howls'][_0x89aa43]['_getSoundIds'](),_0x2e09fa=0x0;
_0x2e09fa<_0x1f0677['length'];
_0x2e09fa++){
var _0x4ae275=_0x5927a5['_howls'][_0x89aa43]['_soundById'](_0x1f0677[_0x2e09fa]);
_0x4ae275&&_0x4ae275['_node']&&!_0x4ae275['_node']['_unlocked']&&(_0x4ae275['_node']['_unlocked']=!0x0,_0x4ae275['_node']['load']());

}_0x5927a5['_autoResume']();
var _0x4411b0=_0x5927a5['ctx']['createBufferSource']();
_0x4411b0['buffer']=_0x5927a5['_scratchBuffer'];
_0x4411b0['connect'](_0x5927a5['ctx']['destination']);
'undefined'===typeof _0x4411b0['start']?_0x4411b0['noteOn'](0x0):_0x4411b0['start'](0x0);
'function'===typeof _0x5927a5['ctx']['resume']&&_0x5927a5['ctx']['resume']();
_0x4411b0['onended']=function(){
_0x4411b0['disconnect'](0x0);
_0x5927a5['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x1a0ace,!0x0);
document['removeEventListener']('touchend',_0x1a0ace,!0x0);
document['removeEventListener']('click',_0x1a0ace,!0x0);
for(var _0x409412=0x0;
_0x409412<_0x5927a5['_howls']['length'];
_0x409412++)_0x5927a5['_howls'][_0x409412]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x1a0ace,!0x0);
document['addEventListener']('touchend',_0x1a0ace,!0x0);
document['addEventListener']('click',_0x1a0ace,!0x0);
return _0x5927a5;

}
},'_obtainHtml5Audio':function(){
var _0x4f8562=this||_0x1d6e99;
if(_0x4f8562['_html5AudioPool']['length'])return _0x4f8562['_html5AudioPool']['pop']();
(_0x4f8562=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x4f8562 instanceof Promise||'function'===typeof _0x4f8562['then'])&&_0x4f8562['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x197c99){
var _0x4e400d=this||_0x1d6e99;
_0x197c99['_unlocked']&&_0x4e400d['_html5AudioPool']['push'](_0x197c99);
return _0x4e400d;

},'_autoSuspend':function(){
var _0x52c333=this;
if(_0x52c333['autoSuspend']&&_0x52c333['ctx']&&'undefined'!==typeof _0x52c333['ctx']['suspend']&&_0x1d6e99['usingWebAudio']){
for(var _0x387c4b=0x0;
_0x387c4b<_0x52c333['_howls']['length'];
_0x387c4b++)if(_0x52c333['_howls'][_0x387c4b]['_webAudio'])for(var _0x469529=0x0;
_0x469529<_0x52c333['_howls'][_0x387c4b]['_sounds']['length'];
_0x469529++)if(!_0x52c333['_howls'][_0x387c4b]['_sounds'][_0x469529]['_paused'])return _0x52c333;
_0x52c333['_suspendTimer']&&clearTimeout(_0x52c333['_suspendTimer']);
_0x52c333['_suspendTimer']=setTimeout(function(){
if(_0x52c333['autoSuspend']){
_0x52c333['_suspendTimer']=null;
_0x52c333['state']='suspending';
var _0x2441e9=function(){
_0x52c333['state']='suspended';
_0x52c333['_resumeAfterSuspend']&&(delete _0x52c333['_resumeAfterSuspend'],_0x52c333['_autoResume']());

};
_0x52c333['ctx']['suspend']()['then'](_0x2441e9,_0x2441e9);

}
},0x7530);
return _0x52c333;

}
},'_autoResume':function(){
var _0x47fc36=this;
if(_0x47fc36['ctx']&&'undefined'!==typeof _0x47fc36['ctx']['resume']&&_0x1d6e99['usingWebAudio'])return'running'===_0x47fc36['state']&&'interrupted'!==_0x47fc36['ctx']['state']&&_0x47fc36['_suspendTimer']?(clearTimeout(_0x47fc36['_suspendTimer']),_0x47fc36['_suspendTimer']=null):'suspended'===_0x47fc36['state']||'running'===_0x47fc36['state']&&'interrupted'===_0x47fc36['ctx']['state']?(_0x47fc36['ctx']['resume']()['then'](function(){
_0x47fc36['state']='running';
for(var _0x38bb87=0x0;
_0x38bb87<_0x47fc36['_howls']['length'];
_0x38bb87++)_0x47fc36['_howls'][_0x38bb87]['_emit']('resume');

}),_0x47fc36['_suspendTimer']&&(clearTimeout(_0x47fc36['_suspendTimer']),_0x47fc36['_suspendTimer']=null)):'suspending'===_0x47fc36['state']&&(_0x47fc36['_resumeAfterSuspend']=!0x0),_0x47fc36;

}
};
var _0x1d6e99=new _0x1a69d5(),_0x247a28=function(_0x2ea419){
!_0x2ea419['src']||0x0===_0x2ea419['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x2ea419);

};
_0x247a28['prototype']={
'init':function(_0x53db66){
var _0x2c5a64=this;
_0x1d6e99['ctx']||_0x1a6430();
_0x2c5a64['_autoplay']=_0x53db66['autoplay']||!0x1;
_0x2c5a64['_format']='string'!==typeof _0x53db66['format']?_0x53db66['format']:[_0x53db66['format']];
_0x2c5a64['_html5']=_0x53db66['html5']||!0x1;
_0x2c5a64['_muted']=_0x53db66['mute']||!0x1;
_0x2c5a64['_loop']=_0x53db66['loop']||!0x1;
_0x2c5a64['_pool']=_0x53db66['pool']||0x5;
_0x2c5a64['_preload']='boolean'===typeof _0x53db66['preload']||'metadata'===_0x53db66['preload']?_0x53db66['preload']:!0x0;
_0x2c5a64['_rate']=_0x53db66['rate']||0x1;
_0x2c5a64['_sprite']=_0x53db66['sprite']||{

};
_0x2c5a64['_src']='string'!==typeof _0x53db66['src']?_0x53db66['src']:[_0x53db66['src']];
_0x2c5a64['_volume']=void 0x0!==_0x53db66['volume']?_0x53db66['volume']:0x1;
_0x2c5a64['_xhr']={
'method':_0x53db66['xhr']&&_0x53db66['xhr']['method']?_0x53db66['xhr']['method']:'GET','headers':_0x53db66['xhr']&&_0x53db66['xhr']['headers']?_0x53db66['xhr']['headers']:null,'withCredentials':_0x53db66['xhr']&&_0x53db66['xhr']['withCredentials']?_0x53db66['xhr']['withCredentials']:!0x1
};
_0x2c5a64['_duration']=0x0;
_0x2c5a64['_state']='unloaded';
_0x2c5a64['_sounds']=[];
_0x2c5a64['_endTimers']={

};
_0x2c5a64['_queue']=[];
_0x2c5a64['_playLock']=!0x1;
_0x2c5a64['_onend']=_0x53db66['onend']?[{
'fn':_0x53db66['onend']
}]:[];
_0x2c5a64['_onfade']=_0x53db66['onfade']?[{
'fn':_0x53db66['onfade']
}]:[];
_0x2c5a64['_onload']=_0x53db66['onload']?[{
'fn':_0x53db66['onload']
}]:[];
_0x2c5a64['_onloaderror']=_0x53db66['onloaderror']?[{
'fn':_0x53db66['onloaderror']
}]:[];
_0x2c5a64['_onplayerror']=_0x53db66['onplayerror']?[{
'fn':_0x53db66['onplayerror']
}]:[];
_0x2c5a64['_onpause']=_0x53db66['onpause']?[{
'fn':_0x53db66['onpause']
}]:[];
_0x2c5a64['_onplay']=_0x53db66['onplay']?[{
'fn':_0x53db66['onplay']
}]:[];
_0x2c5a64['_onstop']=_0x53db66['onstop']?[{
'fn':_0x53db66['onstop']
}]:[];
_0x2c5a64['_onmute']=_0x53db66['onmute']?[{
'fn':_0x53db66['onmute']
}]:[];
_0x2c5a64['_onvolume']=_0x53db66['onvolume']?[{
'fn':_0x53db66['onvolume']
}]:[];
_0x2c5a64['_onrate']=_0x53db66['onrate']?[{
'fn':_0x53db66['onrate']
}]:[];
_0x2c5a64['_onseek']=_0x53db66['onseek']?[{
'fn':_0x53db66['onseek']
}]:[];
_0x2c5a64['_onunlock']=_0x53db66['onunlock']?[{
'fn':_0x53db66['onunlock']
}]:[];
_0x2c5a64['_onresume']=[];
_0x2c5a64['_webAudio']=_0x1d6e99['usingWebAudio']&&!_0x2c5a64['_html5'];
'undefined'!==typeof _0x1d6e99['ctx']&&_0x1d6e99['ctx']&&_0x1d6e99['autoUnlock']&&_0x1d6e99['_unlockAudio']();
_0x1d6e99['_howls']['push'](_0x2c5a64);
_0x2c5a64['_autoplay']&&_0x2c5a64['_queue']['push']({
'event':'play','action':function(){
_0x2c5a64['play']();

}
});
_0x2c5a64['_preload']&&'none'!==_0x2c5a64['_preload']&&_0x2c5a64['load']();
return _0x2c5a64;

},'load':function(){
var _0x24051e=null;
if(_0x1d6e99['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x170980=0x0;
_0x170980<this['_src']['length'];
_0x170980++){
var _0x4d5395,_0x16e2a3;
if(this['_format']&&this['_format'][_0x170980])_0x4d5395=this['_format'][_0x170980];
else{
_0x16e2a3=this['_src'][_0x170980];
if('string'!==typeof _0x16e2a3){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x4d5395=/^data:audio\/([^;
,]+);
/i['exec'](_0x16e2a3))||(_0x4d5395=/\.([^.]+)$/['exec'](_0x16e2a3['split']('?',0x1)[0x0]));
_0x4d5395&&(_0x4d5395=_0x4d5395[0x1]['toLowerCase']());

}_0x4d5395||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x4d5395&&_0x1d6e99['codecs'](_0x4d5395)){
_0x24051e=this['_src'][_0x170980];
break;

}
}if(_0x24051e){
this['_src']=_0x24051e;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x24051e['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x3812e3(this);
if(this['_webAudio']){
var _0x370b15=this,_0x3b9245=_0x370b15['_src'];
if(_0x422a69[_0x3b9245])_0x370b15['_duration']=_0x422a69[_0x3b9245]['duration'],_0x56537a(_0x370b15);
else if(/^data:[^;
]+;
base64,/['test'](_0x3b9245)){
_0x24051e=atob(_0x3b9245['split'](',')[0x1]);
_0x170980=new Uint8Array(_0x24051e['length']);
for(_0x4d5395=0x0;
_0x4d5395<_0x24051e['length'];
++_0x4d5395)_0x170980[_0x4d5395]=_0x24051e['charCodeAt'](_0x4d5395);
_0x31d7d8(_0x170980['buffer'],_0x370b15);

}else{
var _0x6a72b0=new XMLHttpRequest();
_0x6a72b0['open'](_0x370b15['_xhr']['method'],_0x3b9245,!0x0);
_0x6a72b0['withCredentials']=_0x370b15['_xhr']['withCredentials'];
_0x6a72b0['responseType']='arraybuffer';
_0x370b15['_xhr']['headers']&&Object['keys'](_0x370b15['_xhr']['headers'])['forEach'](function(_0x33a674){
_0x6a72b0['setRequestHeader'](_0x33a674,_0x370b15['_xhr']['headers'][_0x33a674]);

});
_0x6a72b0['onload']=function(){
var _0x47aee5=(_0x6a72b0['status']+'')[0x0];
'0'!==_0x47aee5&&'2'!==_0x47aee5&&'3'!==_0x47aee5?_0x370b15['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x6a72b0['status']+'.'):_0x31d7d8(_0x6a72b0['response'],_0x370b15);

};
_0x6a72b0['onerror']=function(){
_0x370b15['_webAudio']&&(_0x370b15['_html5']=!0x0,_0x370b15['_webAudio']=!0x1,_0x370b15['_sounds']=[],delete _0x422a69[_0x3b9245],_0x370b15['load']());

};
try{
_0x6a72b0['send']();

}catch(_0x10b4c6){
_0x6a72b0['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x3ca4a1,_0x344fb6){
var _0x1e7f8c=this,_0x44e761=null;
if('number'===typeof _0x3ca4a1)_0x44e761=_0x3ca4a1,_0x3ca4a1=null;
else{
if('string'===typeof _0x3ca4a1&&'loaded'===_0x1e7f8c['_state']&&!_0x1e7f8c['_sprite'][_0x3ca4a1])return null;
if('undefined'===typeof _0x3ca4a1&&(_0x3ca4a1='__default',!_0x1e7f8c['_playLock'])){
for(var _0xa0e13b=0x0,_0x109352=0x0;
_0x109352<_0x1e7f8c['_sounds']['length'];
_0x109352++)_0x1e7f8c['_sounds'][_0x109352]['_paused']&&!_0x1e7f8c['_sounds'][_0x109352]['_ended']&&(_0xa0e13b++,_0x44e761=_0x1e7f8c['_sounds'][_0x109352]['_id']);
0x1===_0xa0e13b?_0x3ca4a1=null:_0x44e761=null;

}
}var _0x48103c=_0x44e761?_0x1e7f8c['_soundById'](_0x44e761):_0x1e7f8c['_inactiveSound']();
if(!_0x48103c)return null;
_0x44e761&&!_0x3ca4a1&&(_0x3ca4a1=_0x48103c['_sprite']||'__default');
if('loaded'!==_0x1e7f8c['_state']){
_0x48103c['_sprite']=_0x3ca4a1;
_0x48103c['_ended']=!0x1;
var _0x1aadd0=_0x48103c['_id'];
_0x1e7f8c['_queue']['push']({
'event':'play','action':function(){
_0x1e7f8c['play'](_0x1aadd0);

}
});
return _0x1aadd0;

}if(_0x44e761&&!_0x48103c['_paused'])return _0x344fb6||_0x1e7f8c['_loadQueue']('play'),_0x48103c['_id'];
_0x1e7f8c['_webAudio']&&_0x1d6e99['_autoResume']();
var _0x2030e7=Math['max'](0x0,0x0<_0x48103c['_seek']?_0x48103c['_seek']:_0x1e7f8c['_sprite'][_0x3ca4a1][0x0]/0x3e8),_0x3cd749=Math['max'](0x0,(_0x1e7f8c['_sprite'][_0x3ca4a1][0x0]+_0x1e7f8c['_sprite'][_0x3ca4a1][0x1])/0x3e8-_0x2030e7),_0x2789c7=0x3e8*_0x3cd749/Math['abs'](_0x48103c['_rate']),_0xfa003=_0x1e7f8c['_sprite'][_0x3ca4a1][0x0]/0x3e8,_0x286113=(_0x1e7f8c['_sprite'][_0x3ca4a1][0x0]+_0x1e7f8c['_sprite'][_0x3ca4a1][0x1])/0x3e8;
_0x48103c['_sprite']=_0x3ca4a1;
_0x48103c['_ended']=!0x1;
var _0x178778=function(){
_0x48103c['_paused']=!0x1;
_0x48103c['_seek']=_0x2030e7;
_0x48103c['_start']=_0xfa003;
_0x48103c['_stop']=_0x286113;
_0x48103c['_loop']=!(!_0x48103c['_loop']&&!_0x1e7f8c['_sprite'][_0x3ca4a1][0x2]);

};
if(_0x2030e7>=_0x286113)_0x1e7f8c['_ended'](_0x48103c);
else{
var _0x567cd5=_0x48103c['_node'];
if(_0x1e7f8c['_webAudio'])_0x44e761=function(){
_0x1e7f8c['_playLock']=!0x1;
_0x178778();
_0x1e7f8c['_refreshBuffer'](_0x48103c);
_0x567cd5['gain']['setValueAtTime'](_0x48103c['_muted']||_0x1e7f8c['_muted']?0x0:_0x48103c['_volume'],_0x1d6e99['ctx']['currentTime']);
_0x48103c['_playStart']=_0x1d6e99['ctx']['currentTime'];
'undefined'===typeof _0x567cd5['bufferSource']['start']?_0x48103c['_loop']?_0x567cd5['bufferSource']['noteGrainOn'](0x0,_0x2030e7,0x15180):_0x567cd5['bufferSource']['noteGrainOn'](0x0,_0x2030e7,_0x3cd749):_0x48103c['_loop']?_0x567cd5['bufferSource']['start'](0x0,_0x2030e7,0x15180):_0x567cd5['bufferSource']['start'](0x0,_0x2030e7,_0x3cd749);
Infinity!==_0x2789c7&&(_0x1e7f8c['_endTimers'][_0x48103c['_id']]=setTimeout(_0x1e7f8c['_ended']['bind'](_0x1e7f8c,_0x48103c),_0x2789c7));
_0x344fb6||setTimeout(function(){
_0x1e7f8c['_emit']('play',_0x48103c['_id']);
_0x1e7f8c['_loadQueue']();

},0x0);

},'running'===_0x1d6e99['state']&&'interrupted'!==_0x1d6e99['ctx']['state']?_0x44e761():(_0x1e7f8c['_playLock']=!0x0,_0x1e7f8c['once']('resume',_0x44e761),_0x1e7f8c['_clearTimer'](_0x48103c['_id']));
else{
var _0x5a2321=function(){
_0x567cd5['currentTime']=_0x2030e7;
_0x567cd5['muted']=_0x48103c['_muted']||_0x1e7f8c['_muted']||_0x1d6e99['_muted']||_0x567cd5['muted'];
_0x567cd5['volume']=_0x48103c['_volume']*_0x1d6e99['volume']();
_0x567cd5['playbackRate']=_0x48103c['_rate'];
try{
var _0x18e915=_0x567cd5['play']();
_0x18e915&&'undefined'!==typeof Promise&&(_0x18e915 instanceof Promise||'function'===typeof _0x18e915['then'])?(_0x1e7f8c['_playLock']=!0x0,_0x178778(),_0x18e915['then'](function(){
_0x1e7f8c['_playLock']=!0x1;
_0x567cd5['_unlocked']=!0x0;
_0x344fb6||(_0x1e7f8c['_emit']('play',_0x48103c['_id']),_0x1e7f8c['_loadQueue']());

})['catch'](function(){
_0x1e7f8c['_playLock']=!0x1;
_0x1e7f8c['_emit']('playerror',_0x48103c['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x48103c['_ended']=!0x0;
_0x48103c['_paused']=!0x0;

})):_0x344fb6||(_0x1e7f8c['_playLock']=!0x1,_0x178778(),_0x1e7f8c['_emit']('play',_0x48103c['_id']),_0x1e7f8c['_loadQueue']());
_0x567cd5['playbackRate']=_0x48103c['_rate'];
_0x567cd5['paused']?_0x1e7f8c['_emit']('playerror',_0x48103c['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x3ca4a1||_0x48103c['_loop']?_0x1e7f8c['_endTimers'][_0x48103c['_id']]=setTimeout(_0x1e7f8c['_ended']['bind'](_0x1e7f8c,_0x48103c),_0x2789c7):(_0x1e7f8c['_endTimers'][_0x48103c['_id']]=function(){
_0x1e7f8c['_ended'](_0x48103c);
_0x567cd5['removeEventListener']('ended',_0x1e7f8c['_endTimers'][_0x48103c['_id']],!0x1);

},_0x567cd5['addEventListener']('ended',_0x1e7f8c['_endTimers'][_0x48103c['_id']],!0x1));

}catch(_0x3d2b65){
_0x1e7f8c['_emit']('playerror',_0x48103c['_id'],_0x3d2b65);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x567cd5['src']&&(_0x567cd5['src']=_0x1e7f8c['_src'],_0x567cd5['load']());
_0x44e761=window&&window['ejecta']||!_0x567cd5['readyState']&&_0x1d6e99['_navigator']['isCocoonJS'];
if(0x3<=_0x567cd5['readyState']||_0x44e761)_0x5a2321();
else{
_0x1e7f8c['_playLock']=!0x0;
var _0x5ebd51=function(){
_0x5a2321();
_0x567cd5['removeEventListener'](_0x1d6e99['_canPlayEvent'],_0x5ebd51,!0x1);

};
_0x567cd5['addEventListener'](_0x1d6e99['_canPlayEvent'],_0x5ebd51,!0x1);
_0x1e7f8c['_clearTimer'](_0x48103c['_id']);

}
}return _0x48103c['_id'];

}
},'pause':function(_0x2bd05a,_0x244d8d){
var _0x3a6bfa=this;
if('loaded'!==_0x3a6bfa['_state']||_0x3a6bfa['_playLock'])return _0x3a6bfa['_queue']['push']({
'event':'pause','action':function(){
_0x3a6bfa['pause'](_0x2bd05a);

}
}),_0x3a6bfa;
for(var _0x48570d=_0x3a6bfa['_getSoundIds'](_0x2bd05a),_0x566a8a=0x0;
_0x566a8a<_0x48570d['length'];
_0x566a8a++){
_0x3a6bfa['_clearTimer'](_0x48570d[_0x566a8a]);
var _0x694458=_0x3a6bfa['_soundById'](_0x48570d[_0x566a8a]);
if(_0x694458&&!_0x694458['_paused']&&(_0x694458['_seek']=_0x3a6bfa['seek'](_0x48570d[_0x566a8a]),_0x694458['_rateSeek']=0x0,_0x694458['_paused']=!0x0,_0x3a6bfa['_stopFade'](_0x48570d[_0x566a8a]),_0x694458['_node']))if(_0x3a6bfa['_webAudio']){
if(!_0x694458['_node']['bufferSource'])continue;
'undefined'===typeof _0x694458['_node']['bufferSource']['stop']?_0x694458['_node']['bufferSource']['noteOff'](0x0):_0x694458['_node']['bufferSource']['stop'](0x0);
_0x3a6bfa['_cleanBuffer'](_0x694458['_node']);

}else(!isNaN(_0x694458['_node']['duration'])||Infinity===_0x694458['_node']['duration'])&&_0x694458['_node']['pause']();
_0x244d8d||_0x3a6bfa['_emit']('pause',_0x694458?_0x694458['_id']:null);

}return _0x3a6bfa;

},'stop':function(_0xfc1888,_0x3f3808){
var _0x27327f=this;
if('loaded'!==_0x27327f['_state']||_0x27327f['_playLock'])return _0x27327f['_queue']['push']({
'event':'stop','action':function(){
_0x27327f['stop'](_0xfc1888);

}
}),_0x27327f;
for(var _0x410b27=_0x27327f['_getSoundIds'](_0xfc1888),_0x34eb4e=0x0;
_0x34eb4e<_0x410b27['length'];
_0x34eb4e++){
_0x27327f['_clearTimer'](_0x410b27[_0x34eb4e]);
var _0x5649ac=_0x27327f['_soundById'](_0x410b27[_0x34eb4e]);
if(_0x5649ac){
_0x5649ac['_seek']=_0x5649ac['_start']||0x0;
_0x5649ac['_rateSeek']=0x0;
_0x5649ac['_paused']=!0x0;
_0x5649ac['_ended']=!0x0;
_0x27327f['_stopFade'](_0x410b27[_0x34eb4e]);
if(_0x5649ac['_node'])if(_0x27327f['_webAudio'])_0x5649ac['_node']['bufferSource']&&('undefined'===typeof _0x5649ac['_node']['bufferSource']['stop']?_0x5649ac['_node']['bufferSource']['noteOff'](0x0):_0x5649ac['_node']['bufferSource']['stop'](0x0),_0x27327f['_cleanBuffer'](_0x5649ac['_node']));
else if(!isNaN(_0x5649ac['_node']['duration'])||Infinity===_0x5649ac['_node']['duration'])_0x5649ac['_node']['currentTime']=_0x5649ac['_start']||0x0,_0x5649ac['_node']['pause'](),Infinity===_0x5649ac['_node']['duration']&&_0x27327f['_clearSound'](_0x5649ac['_node']);
_0x3f3808||_0x27327f['_emit']('stop',_0x5649ac['_id']);

}
}return _0x27327f;

},'mute':function(_0xc1f38d,_0x27aca4){
var _0x1831c7=this;
if('loaded'!==_0x1831c7['_state']||_0x1831c7['_playLock'])return _0x1831c7['_queue']['push']({
'event':'mute','action':function(){
_0x1831c7['mute'](_0xc1f38d,_0x27aca4);

}
}),_0x1831c7;
if('undefined'===typeof _0x27aca4)if('boolean'===typeof _0xc1f38d)_0x1831c7['_muted']=_0xc1f38d;
else return _0x1831c7['_muted'];
for(var _0x50bc46=_0x1831c7['_getSoundIds'](_0x27aca4),_0xa6b3b7=0x0;
_0xa6b3b7<_0x50bc46['length'];
_0xa6b3b7++){
var _0x1e535b=_0x1831c7['_soundById'](_0x50bc46[_0xa6b3b7]);
_0x1e535b&&(_0x1e535b['_muted']=_0xc1f38d,_0x1e535b['_interval']&&_0x1831c7['_stopFade'](_0x1e535b['_id']),_0x1831c7['_webAudio']&&_0x1e535b['_node']?_0x1e535b['_node']['gain']['setValueAtTime'](_0xc1f38d?0x0:_0x1e535b['_volume'],_0x1d6e99['ctx']['currentTime']):_0x1e535b['_node']&&(_0x1e535b['_node']['muted']=_0x1d6e99['_muted']?!0x0:_0xc1f38d),_0x1831c7['_emit']('mute',_0x1e535b['_id']));

}return _0x1831c7;

},'volume':function(){
var _0x22abd1=this,_0x48c52a=arguments,_0x9ee718,_0x525bd9;
if(0x0===_0x48c52a['length'])return _0x22abd1['_volume'];
0x1===_0x48c52a['length']||0x2===_0x48c52a['length']&&'undefined'===typeof _0x48c52a[0x1]?0x0<=_0x22abd1['_getSoundIds']()['indexOf'](_0x48c52a[0x0])?_0x525bd9=parseInt(_0x48c52a[0x0],0xa):_0x9ee718=parseFloat(_0x48c52a[0x0]):0x2<=_0x48c52a['length']&&(_0x9ee718=parseFloat(_0x48c52a[0x0]),_0x525bd9=parseInt(_0x48c52a[0x1],0xa));
var _0x4b3e68;
if('undefined'!==typeof _0x9ee718&&0x0<=_0x9ee718&&0x1>=_0x9ee718){
if('loaded'!==_0x22abd1['_state']||_0x22abd1['_playLock'])return _0x22abd1['_queue']['push']({
'event':'volume','action':function(){
_0x22abd1['volume']['apply'](_0x22abd1,_0x48c52a);

}
}),_0x22abd1;
'undefined'===typeof _0x525bd9&&(_0x22abd1['_volume']=_0x9ee718);
_0x525bd9=_0x22abd1['_getSoundIds'](_0x525bd9);
for(var _0x8eacdd=0x0;
_0x8eacdd<_0x525bd9['length'];
_0x8eacdd++)if(_0x4b3e68=_0x22abd1['_soundById'](_0x525bd9[_0x8eacdd]))_0x4b3e68['_volume']=_0x9ee718,_0x48c52a[0x2]||_0x22abd1['_stopFade'](_0x525bd9[_0x8eacdd]),_0x22abd1['_webAudio']&&_0x4b3e68['_node']&&!_0x4b3e68['_muted']?_0x4b3e68['_node']['gain']['setValueAtTime'](_0x9ee718,_0x1d6e99['ctx']['currentTime']):_0x4b3e68['_node']&&!_0x4b3e68['_muted']&&(_0x4b3e68['_node']['volume']=_0x9ee718*_0x1d6e99['volume']()),_0x22abd1['_emit']('volume',_0x4b3e68['_id']);

}else return(_0x4b3e68=_0x525bd9?_0x22abd1['_soundById'](_0x525bd9):_0x22abd1['_sounds'][0x0])?_0x4b3e68['_volume']:0x0;
return _0x22abd1;

},'fade':function(_0x430fde,_0x51e4ae,_0x1987b7,_0x148005){
var _0x37c0e0=this;
if('loaded'!==_0x37c0e0['_state']||_0x37c0e0['_playLock'])return _0x37c0e0['_queue']['push']({
'event':'fade','action':function(){
_0x37c0e0['fade'](_0x430fde,_0x51e4ae,_0x1987b7,_0x148005);

}
}),_0x37c0e0;
_0x430fde=Math['min'](Math['max'](0x0,parseFloat(_0x430fde)),0x1);
_0x51e4ae=Math['min'](Math['max'](0x0,parseFloat(_0x51e4ae)),0x1);
_0x1987b7=parseFloat(_0x1987b7);
_0x37c0e0['volume'](_0x430fde,_0x148005);
for(var _0x5a2cde=_0x37c0e0['_getSoundIds'](_0x148005),_0x59be76=0x0;
_0x59be76<_0x5a2cde['length'];
_0x59be76++){
var _0x2bb1b5=_0x37c0e0['_soundById'](_0x5a2cde[_0x59be76]);
if(_0x2bb1b5){
_0x148005||_0x37c0e0['_stopFade'](_0x5a2cde[_0x59be76]);
if(_0x37c0e0['_webAudio']&&!_0x2bb1b5['_muted']){
var _0x1c23ef=_0x1d6e99['ctx']['currentTime'],_0x3d6fbc=_0x1c23ef+_0x1987b7/0x3e8;
_0x2bb1b5['_volume']=_0x430fde;
_0x2bb1b5['_node']['gain']['setValueAtTime'](_0x430fde,_0x1c23ef);
_0x2bb1b5['_node']['gain']['linearRampToValueAtTime'](_0x51e4ae,_0x3d6fbc);

}_0x37c0e0['_startFadeInterval'](_0x2bb1b5,_0x430fde,_0x51e4ae,_0x1987b7,_0x5a2cde[_0x59be76],'undefined'===typeof _0x148005);

}
}return _0x37c0e0;

},'_startFadeInterval':function(_0x147633,_0x439046,_0x25927a,_0x981dc6,_0x1f8ebe,_0x2fb25d){
var _0x1d8a5a=this,_0x11baf6=_0x439046,_0x26587c=_0x25927a-_0x439046;
_0x1f8ebe=Math['abs'](_0x26587c/0.01);
_0x1f8ebe=Math['max'](0x4,0x0<_0x1f8ebe?_0x981dc6/_0x1f8ebe:_0x981dc6);
var _0xa234a2=Date['now']();
_0x147633['_fadeTo']=_0x25927a;
_0x147633['_interval']=setInterval(function(){
var _0x50d8bd=(Date['now']()-_0xa234a2)/_0x981dc6;
_0xa234a2=Date['now']();
_0x11baf6+=_0x26587c*_0x50d8bd;
_0x11baf6=0x0>_0x26587c?Math['max'](_0x25927a,_0x11baf6):Math['min'](_0x25927a,_0x11baf6);
_0x11baf6=Math['round'](0x64*_0x11baf6)/0x64;
_0x1d8a5a['_webAudio']?_0x147633['_volume']=_0x11baf6:_0x1d8a5a['volume'](_0x11baf6,_0x147633['_id'],!0x0);
_0x2fb25d&&(_0x1d8a5a['_volume']=_0x11baf6);
if(_0x25927a<_0x439046&&_0x11baf6<=_0x25927a||_0x25927a>_0x439046&&_0x11baf6>=_0x25927a)clearInterval(_0x147633['_interval']),_0x147633['_interval']=null,_0x147633['_fadeTo']=null,_0x1d8a5a['volume'](_0x25927a,_0x147633['_id']),_0x1d8a5a['_emit']('fade',_0x147633['_id']);

},_0x1f8ebe);

},'_stopFade':function(_0x33752b){
var _0x404f54=this['_soundById'](_0x33752b);
_0x404f54&&_0x404f54['_interval']&&(this['_webAudio']&&_0x404f54['_node']['gain']['cancelScheduledValues'](_0x1d6e99['ctx']['currentTime']),clearInterval(_0x404f54['_interval']),_0x404f54['_interval']=null,this['volume'](_0x404f54['_fadeTo'],_0x33752b),_0x404f54['_fadeTo']=null,this['_emit']('fade',_0x33752b));
return this;

},'loop':function(){
var _0x132d58=arguments,_0x438151,_0x5e1b1c;
if(0x0===_0x132d58['length'])return this['_loop'];
if(0x1===_0x132d58['length'])if('boolean'===typeof _0x132d58[0x0])this['_loop']=_0x438151=_0x132d58[0x0];
else return(_0x132d58=this['_soundById'](parseInt(_0x132d58[0x0],0xa)))?_0x132d58['_loop']:!0x1;
else 0x2===_0x132d58['length']&&(_0x438151=_0x132d58[0x0],_0x5e1b1c=parseInt(_0x132d58[0x1],0xa));
_0x5e1b1c=this['_getSoundIds'](_0x5e1b1c);
for(var _0x2f91c4=0x0;
_0x2f91c4<_0x5e1b1c['length'];
_0x2f91c4++)if(_0x132d58=this['_soundById'](_0x5e1b1c[_0x2f91c4]))if(_0x132d58['_loop']=_0x438151,this['_webAudio']&&_0x132d58['_node']&&_0x132d58['_node']['bufferSource']&&(_0x132d58['_node']['bufferSource']['loop']=_0x438151))_0x132d58['_node']['bufferSource']['loopStart']=_0x132d58['_start']||0x0,_0x132d58['_node']['bufferSource']['loopEnd']=_0x132d58['_stop'];
return this;

},'rate':function(){
var _0xcd74dd=this,_0x3b54ba=arguments,_0x3412b7,_0x44bf9c;
0x0===_0x3b54ba['length']?_0x44bf9c=_0xcd74dd['_sounds'][0x0]['_id']:0x1===_0x3b54ba['length']?0x0<=_0xcd74dd['_getSoundIds']()['indexOf'](_0x3b54ba[0x0])?_0x44bf9c=parseInt(_0x3b54ba[0x0],0xa):_0x3412b7=parseFloat(_0x3b54ba[0x0]):0x2===_0x3b54ba['length']&&(_0x3412b7=parseFloat(_0x3b54ba[0x0]),_0x44bf9c=parseInt(_0x3b54ba[0x1],0xa));
var _0x49434a;
if('number'===typeof _0x3412b7){
if('loaded'!==_0xcd74dd['_state']||_0xcd74dd['_playLock'])return _0xcd74dd['_queue']['push']({
'event':'rate','action':function(){
_0xcd74dd['rate']['apply'](_0xcd74dd,_0x3b54ba);

}
}),_0xcd74dd;
'undefined'===typeof _0x44bf9c&&(_0xcd74dd['_rate']=_0x3412b7);
_0x44bf9c=_0xcd74dd['_getSoundIds'](_0x44bf9c);
for(var _0x38c1ea=0x0;
_0x38c1ea<_0x44bf9c['length'];
_0x38c1ea++)if(_0x49434a=_0xcd74dd['_soundById'](_0x44bf9c[_0x38c1ea])){
_0xcd74dd['playing'](_0x44bf9c[_0x38c1ea])&&(_0x49434a['_rateSeek']=_0xcd74dd['seek'](_0x44bf9c[_0x38c1ea]),_0x49434a['_playStart']=_0xcd74dd['_webAudio']?_0x1d6e99['ctx']['currentTime']:_0x49434a['_playStart']);
_0x49434a['_rate']=_0x3412b7;
_0xcd74dd['_webAudio']&&_0x49434a['_node']&&_0x49434a['_node']['bufferSource']?_0x49434a['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x3412b7,_0x1d6e99['ctx']['currentTime']):_0x49434a['_node']&&(_0x49434a['_node']['playbackRate']=_0x3412b7);
var _0x49552e=_0xcd74dd['seek'](_0x44bf9c[_0x38c1ea]),_0x49552e=0x3e8*((_0xcd74dd['_sprite'][_0x49434a['_sprite']][0x0]+_0xcd74dd['_sprite'][_0x49434a['_sprite']][0x1])/0x3e8-_0x49552e)/Math['abs'](_0x49434a['_rate']);
if(_0xcd74dd['_endTimers'][_0x44bf9c[_0x38c1ea]]||!_0x49434a['_paused'])_0xcd74dd['_clearTimer'](_0x44bf9c[_0x38c1ea]),_0xcd74dd['_endTimers'][_0x44bf9c[_0x38c1ea]]=setTimeout(_0xcd74dd['_ended']['bind'](_0xcd74dd,_0x49434a),_0x49552e);
_0xcd74dd['_emit']('rate',_0x49434a['_id']);

}
}else return(_0x49434a=_0xcd74dd['_soundById'](_0x44bf9c))?_0x49434a['_rate']:_0xcd74dd['_rate'];
return _0xcd74dd;

},'seek':function(){
var _0x37d6db=this,_0x562fd2=arguments,_0x447799,_0x3848ce;
0x0===_0x562fd2['length']?_0x3848ce=_0x37d6db['_sounds'][0x0]['_id']:0x1===_0x562fd2['length']?0x0<=_0x37d6db['_getSoundIds']()['indexOf'](_0x562fd2[0x0])?_0x3848ce=parseInt(_0x562fd2[0x0],0xa):_0x37d6db['_sounds']['length']&&(_0x3848ce=_0x37d6db['_sounds'][0x0]['_id'],_0x447799=parseFloat(_0x562fd2[0x0])):0x2===_0x562fd2['length']&&(_0x447799=parseFloat(_0x562fd2[0x0]),_0x3848ce=parseInt(_0x562fd2[0x1],0xa));
if('undefined'===typeof _0x3848ce)return _0x37d6db;
if('loaded'!==_0x37d6db['_state']||_0x37d6db['_playLock'])return _0x37d6db['_queue']['push']({
'event':'seek','action':function(){
_0x37d6db['seek']['apply'](_0x37d6db,_0x562fd2);

}
}),_0x37d6db;
var _0x4c6794=_0x37d6db['_soundById'](_0x3848ce);
if(_0x4c6794)if('number'===typeof _0x447799&&0x0<=_0x447799){
var _0x49e564=_0x37d6db['playing'](_0x3848ce);
_0x49e564&&_0x37d6db['pause'](_0x3848ce,!0x0);
_0x4c6794['_seek']=_0x447799;
_0x4c6794['_ended']=!0x1;
_0x37d6db['_clearTimer'](_0x3848ce);
!_0x37d6db['_webAudio']&&_0x4c6794['_node']&&!isNaN(_0x4c6794['_node']['duration'])&&(_0x4c6794['_node']['currentTime']=_0x447799);
var _0x4a62e2=function(){
_0x37d6db['_emit']('seek',_0x3848ce);
_0x49e564&&_0x37d6db['play'](_0x3848ce,!0x0);

};
if(_0x49e564&&!_0x37d6db['_webAudio']){
var _0x29016b=function(){
_0x37d6db['_playLock']?setTimeout(_0x29016b,0x0):_0x4a62e2();

};
setTimeout(_0x29016b,0x0);

}else _0x4a62e2();

}else return _0x37d6db['_webAudio']?(_0x447799=_0x37d6db['playing'](_0x3848ce)?_0x1d6e99['ctx']['currentTime']-_0x4c6794['_playStart']:0x0,_0x4c6794['_seek']+((_0x4c6794['_rateSeek']?_0x4c6794['_rateSeek']-_0x4c6794['_seek']:0x0)+_0x447799*Math['abs'](_0x4c6794['_rate']))):_0x4c6794['_node']['currentTime'];
return _0x37d6db;

},'playing':function(_0x389f69){
if('number'===typeof _0x389f69)return(_0x389f69=this['_soundById'](_0x389f69))?!_0x389f69['_paused']:!0x1;
for(_0x389f69=0x0;
_0x389f69<this['_sounds']['length'];
_0x389f69++)if(!this['_sounds'][_0x389f69]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x23e239){
var _0x124bce=this['_duration'];
(_0x23e239=this['_soundById'](_0x23e239))&&(_0x124bce=this['_sprite'][_0x23e239['_sprite']][0x1]/0x3e8);
return _0x124bce;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x56d63d=this['_sounds'],_0x194e90=0x0;
_0x194e90<_0x56d63d['length'];
_0x194e90++)_0x56d63d[_0x194e90]['_paused']||this['stop'](_0x56d63d[_0x194e90]['_id']),this['_webAudio']||(this['_clearSound'](_0x56d63d[_0x194e90]['_node']),_0x56d63d[_0x194e90]['_node']['removeEventListener']('error',_0x56d63d[_0x194e90]['_errorFn'],!0x1),_0x56d63d[_0x194e90]['_node']['removeEventListener'](_0x1d6e99['_canPlayEvent'],_0x56d63d[_0x194e90]['_loadFn'],!0x1),_0x1d6e99['_releaseHtml5Audio'](_0x56d63d[_0x194e90]['_node'])),delete _0x56d63d[_0x194e90]['_node'],this['_clearTimer'](_0x56d63d[_0x194e90]['_id']);
_0x194e90=_0x1d6e99['_howls']['indexOf'](this);
0x0<=_0x194e90&&_0x1d6e99['_howls']['splice'](_0x194e90,0x1);
_0x56d63d=!0x0;
for(_0x194e90=0x0;
_0x194e90<_0x1d6e99['_howls']['length'];
_0x194e90++)if(_0x1d6e99['_howls'][_0x194e90]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x1d6e99['_howls'][_0x194e90]['_src'])){
_0x56d63d=!0x1;
break;

}_0x422a69&&_0x56d63d&&delete _0x422a69[this['_src']];
_0x1d6e99['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x43181e,_0x492244,_0x4e35f8,_0x3edcfc){
_0x43181e=this['_on'+_0x43181e];
'function'===typeof _0x492244&&_0x43181e['push'](_0x3edcfc?{
'id':_0x4e35f8,'fn':_0x492244,'once':_0x3edcfc
}:{
'id':_0x4e35f8,'fn':_0x492244
});
return this;

},'off':function(_0x31c52a,_0x37f26a,_0x5ee259){
var _0x23f219=this['_on'+_0x31c52a],_0x524e38=0x0;
'number'===typeof _0x37f26a&&(_0x5ee259=_0x37f26a,_0x37f26a=null);
if(_0x37f26a||_0x5ee259)for(_0x524e38=0x0;
_0x524e38<_0x23f219['length'];
_0x524e38++){
if(_0x31c52a=_0x5ee259===_0x23f219[_0x524e38]['id'],_0x37f26a===_0x23f219[_0x524e38]['fn']&&_0x31c52a||!_0x37f26a&&_0x31c52a){
_0x23f219['splice'](_0x524e38,0x1);
break;

}
}else if(_0x31c52a)this['_on'+_0x31c52a]=[];
else{
_0x37f26a=Object['keys'](this);
for(_0x524e38=0x0;
_0x524e38<_0x37f26a['length'];
_0x524e38++)0x0===_0x37f26a[_0x524e38]['indexOf']('_on')&&Array['isArray'](this[_0x37f26a[_0x524e38]])&&(this[_0x37f26a[_0x524e38]]=[]);

}return this;

},'once':function(_0x4cbb33,_0x13738e,_0x28bdb2){
this['on'](_0x4cbb33,_0x13738e,_0x28bdb2,0x1);
return this;

},'_emit':function(_0x971dc,_0x24d29a,_0x3e7c9b){
for(var _0x3b8f68=this['_on'+_0x971dc],_0x35950=_0x3b8f68['length']-0x1;
0x0<=_0x35950;
_0x35950--)if(!_0x3b8f68[_0x35950]['id']||_0x3b8f68[_0x35950]['id']===_0x24d29a||'load'===_0x971dc)setTimeout(function(_0x464e22){
_0x464e22['call'](this,_0x24d29a,_0x3e7c9b);

}['bind'](this,_0x3b8f68[_0x35950]['fn']),0x0),_0x3b8f68[_0x35950]['once']&&this['off'](_0x971dc,_0x3b8f68[_0x35950]['fn'],_0x3b8f68[_0x35950]['id']);
this['_loadQueue'](_0x971dc);
return this;

},'_loadQueue':function(_0x2d1745){
if(0x0<this['_queue']['length']){
var _0x1726fb=this['_queue'][0x0];
_0x1726fb['event']===_0x2d1745&&(this['_queue']['shift'](),this['_loadQueue']());
_0x2d1745||_0x1726fb['action']();

}return this;

},'_ended':function(_0x2ce5f7){
var _0x1ebc44=_0x2ce5f7['_sprite'];
if(!this['_webAudio']&&_0x2ce5f7['_node']&&!_0x2ce5f7['_node']['paused']&&!_0x2ce5f7['_node']['ended']&&_0x2ce5f7['_node']['currentTime']<_0x2ce5f7['_stop'])return setTimeout(this['_ended']['bind'](this,_0x2ce5f7),0x64),this;
_0x1ebc44=!(!_0x2ce5f7['_loop']&&!this['_sprite'][_0x1ebc44][0x2]);
this['_emit']('end',_0x2ce5f7['_id']);
!this['_webAudio']&&_0x1ebc44&&this['stop'](_0x2ce5f7['_id'],!0x0)['play'](_0x2ce5f7['_id']);
if(this['_webAudio']&&_0x1ebc44){
this['_emit']('play',_0x2ce5f7['_id']);
_0x2ce5f7['_seek']=_0x2ce5f7['_start']||0x0;
_0x2ce5f7['_rateSeek']=0x0;
_0x2ce5f7['_playStart']=_0x1d6e99['ctx']['currentTime'];
var _0x48e631=0x3e8*(_0x2ce5f7['_stop']-_0x2ce5f7['_start'])/Math['abs'](_0x2ce5f7['_rate']);
this['_endTimers'][_0x2ce5f7['_id']]=setTimeout(this['_ended']['bind'](this,_0x2ce5f7),_0x48e631);

}this['_webAudio']&&!_0x1ebc44&&(_0x2ce5f7['_paused']=!0x0,_0x2ce5f7['_ended']=!0x0,_0x2ce5f7['_seek']=_0x2ce5f7['_start']||0x0,_0x2ce5f7['_rateSeek']=0x0,this['_clearTimer'](_0x2ce5f7['_id']),this['_cleanBuffer'](_0x2ce5f7['_node']),_0x1d6e99['_autoSuspend']());
!this['_webAudio']&&!_0x1ebc44&&this['stop'](_0x2ce5f7['_id'],!0x0);
return this;

},'_clearTimer':function(_0x151ba3){
if(this['_endTimers'][_0x151ba3]){
if('function'!==typeof this['_endTimers'][_0x151ba3])clearTimeout(this['_endTimers'][_0x151ba3]);
else{
var _0x23b752=this['_soundById'](_0x151ba3);
_0x23b752&&_0x23b752['_node']&&_0x23b752['_node']['removeEventListener']('ended',this['_endTimers'][_0x151ba3],!0x1);

}delete this['_endTimers'][_0x151ba3];

}return this;

},'_soundById':function(_0x5a5793){
for(var _0x40e4cf=0x0;
_0x40e4cf<this['_sounds']['length'];
_0x40e4cf++)if(_0x5a5793===this['_sounds'][_0x40e4cf]['_id'])return this['_sounds'][_0x40e4cf];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x2b41de=0x0;
_0x2b41de<this['_sounds']['length'];
_0x2b41de++)if(this['_sounds'][_0x2b41de]['_ended'])return this['_sounds'][_0x2b41de]['reset']();
return new _0x3812e3(this);

},'_drain':function(){
var _0x131e08=this['_pool'],_0x386ed2=0x0,_0x2f4d59=0x0;
if(!(this['_sounds']['length']<_0x131e08)){
for(_0x2f4d59=0x0;
_0x2f4d59<this['_sounds']['length'];
_0x2f4d59++)this['_sounds'][_0x2f4d59]['_ended']&&_0x386ed2++;
for(_0x2f4d59=this['_sounds']['length']-0x1;
0x0<=_0x2f4d59&&!(_0x386ed2<=_0x131e08);
_0x2f4d59--)this['_sounds'][_0x2f4d59]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x2f4d59]['_node']&&this['_sounds'][_0x2f4d59]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x2f4d59,0x1),_0x386ed2--);

}
},'_getSoundIds':function(_0x104352){
if('undefined'===typeof _0x104352){
_0x104352=[];
for(var _0x4a03b1=0x0;
_0x4a03b1<this['_sounds']['length'];
_0x4a03b1++)_0x104352['push'](this['_sounds'][_0x4a03b1]['_id']);
return _0x104352;

}return[_0x104352];

},'_refreshBuffer':function(_0xd7c957){
_0xd7c957['_node']['bufferSource']=_0x1d6e99['ctx']['createBufferSource']();
_0xd7c957['_node']['bufferSource']['buffer']=_0x422a69[this['_src']];
_0xd7c957['_panner']?_0xd7c957['_node']['bufferSource']['connect'](_0xd7c957['_panner']):_0xd7c957['_node']['bufferSource']['connect'](_0xd7c957['_node']);
if(_0xd7c957['_node']['bufferSource']['loop']=_0xd7c957['_loop'])_0xd7c957['_node']['bufferSource']['loopStart']=_0xd7c957['_start']||0x0,_0xd7c957['_node']['bufferSource']['loopEnd']=_0xd7c957['_stop']||0x0;
_0xd7c957['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0xd7c957['_rate'],_0x1d6e99['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x40b447){
var _0xb0c262=_0x1d6e99['_navigator']&&0x0<=_0x1d6e99['_navigator']['vendor']['indexOf']('Apple');
if(_0x1d6e99['_scratchBuffer']&&_0x40b447['bufferSource']&&(_0x40b447['bufferSource']['onended']=null,_0x40b447['bufferSource']['disconnect'](0x0),_0xb0c262))try{
_0x40b447['bufferSource']['buffer']=_0x1d6e99['_scratchBuffer'];

}catch(_0x5d9b86){

}_0x40b447['bufferSource']=null;
return this;

},'_clearSound':function(_0x25c75d){
/MSIE |Trident\//['test'](_0x1d6e99['_navigator']&&_0x1d6e99['_navigator']['userAgent'])||(_0x25c75d['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x3812e3=function(_0x5622c7){
this['_parent']=_0x5622c7;
this['init']();

};
_0x3812e3['prototype']={
'init':function(){
var _0x31d932=this['_parent'];
this['_muted']=_0x31d932['_muted'];
this['_loop']=_0x31d932['_loop'];
this['_volume']=_0x31d932['_volume'];
this['_rate']=_0x31d932['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x1d6e99['_counter'];
_0x31d932['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x55583f=this['_parent'],_0x3f3667=_0x1d6e99['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x55583f['_webAudio']?(this['_node']='undefined'===typeof _0x1d6e99['ctx']['createGain']?_0x1d6e99['ctx']['createGainNode']():_0x1d6e99['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x3f3667,_0x1d6e99['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x1d6e99['masterGain'])):_0x1d6e99['noAudio']||(this['_node']=_0x1d6e99['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x1d6e99['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x55583f['_src'],this['_node']['preload']=!0x0===_0x55583f['_preload']?'auto':_0x55583f['_preload'],this['_node']['volume']=_0x3f3667*_0x1d6e99['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x3acf2b=this['_parent'];
this['_muted']=_0x3acf2b['_muted'];
this['_loop']=_0x3acf2b['_loop'];
this['_volume']=_0x3acf2b['_volume'];
this['_rate']=_0x3acf2b['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x1d6e99['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x3fac87=this['_parent'];
_0x3fac87['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x3fac87['_sprite'])['length']&&(_0x3fac87['_sprite']={
'__default':[0x0,0x3e8*_0x3fac87['_duration']]
});
'loaded'!==_0x3fac87['_state']&&(_0x3fac87['_state']='loaded',_0x3fac87['_emit']('load'),_0x3fac87['_loadQueue']());
this['_node']['removeEventListener'](_0x1d6e99['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x422a69={

},_0x31d7d8=function(_0x215a0f,_0x5dc603){
var _0x5d3a9d=function(){
_0x5dc603['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x47a73e=function(_0x36657c){
_0x36657c&&0x0<_0x5dc603['_sounds']['length']?(_0x422a69[_0x5dc603['_src']]=_0x36657c,_0x56537a(_0x5dc603,_0x36657c)):_0x5d3a9d();

};
'undefined'!==typeof Promise&&0x1===_0x1d6e99['ctx']['decodeAudioData']['length']?_0x1d6e99['ctx']['decodeAudioData'](_0x215a0f)['then'](_0x47a73e)['catch'](_0x5d3a9d):_0x1d6e99['ctx']['decodeAudioData'](_0x215a0f,_0x47a73e,_0x5d3a9d);

},_0x56537a=function(_0x4068ae,_0x51fcfc){
_0x51fcfc&&!_0x4068ae['_duration']&&(_0x4068ae['_duration']=_0x51fcfc['duration']);
0x0===Object['keys'](_0x4068ae['_sprite'])['length']&&(_0x4068ae['_sprite']={
'__default':[0x0,0x3e8*_0x4068ae['_duration']]
});
'loaded'!==_0x4068ae['_state']&&(_0x4068ae['_state']='loaded',_0x4068ae['_emit']('load'),_0x4068ae['_loadQueue']());

},_0x1a6430=function(){
if(_0x1d6e99['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x1d6e99['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x1d6e99['ctx']=new webkitAudioContext():_0x1d6e99['usingWebAudio']=!0x1;

}catch(_0x1b23fb){
_0x1d6e99['usingWebAudio']=!0x1;

}_0x1d6e99['ctx']||(_0x1d6e99['usingWebAudio']=!0x1);
var _0xce26d2=/iP(hone|od|ad)/['test'](_0x1d6e99['_navigator']&&_0x1d6e99['_navigator']['platform']),_0x49a233=_0x1d6e99['_navigator']&&_0x1d6e99['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x49a233=_0x49a233?parseInt(_0x49a233[0x1],0xa):null;
_0xce26d2&&_0x49a233&&0x9>_0x49a233&&(_0xce26d2=/safari/['test'](_0x1d6e99['_navigator']&&_0x1d6e99['_navigator']['userAgent']['toLowerCase']()),_0x1d6e99['_navigator']&&!_0xce26d2&&(_0x1d6e99['usingWebAudio']=!0x1));
_0x1d6e99['usingWebAudio']&&(_0x1d6e99['masterGain']='undefined'===typeof _0x1d6e99['ctx']['createGain']?_0x1d6e99['ctx']['createGainNode']():_0x1d6e99['ctx']['createGain'](),_0x1d6e99['masterGain']['gain']['setValueAtTime'](_0x1d6e99['_muted']?0x0:_0x1d6e99['_volume'],_0x1d6e99['ctx']['currentTime']),_0x1d6e99['masterGain']['connect'](_0x1d6e99['ctx']['destination']));
_0x1d6e99['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x1d6e99,'Howl':_0x247a28
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x1d6e99,exports['Howl']=_0x247a28);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x1a69d5,global['Howler']=_0x1d6e99,global['Howl']=_0x247a28,global['Sound']=_0x3812e3):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x1a69d5,window['Howler']=_0x1d6e99,window['Howl']=_0x247a28,window['Sound']=_0x3812e3);

}());
(function(){
var _0x1dc370=function(){
var _0x1772e7=!![];
return function(_0x209be5,_0xd298a6){
var _0x125965=_0x1772e7?function(){
if(_0xd298a6){
var _0x29f6f5=_0xd298a6['apply'](_0x209be5,arguments);
_0xd298a6=null;
return _0x29f6f5;

}
}:function(){

};
_0x1772e7=![];
return _0x125965;

};

}();
var _0x3bb107=_0x1dc370(this,function(){
var _0x45aefd=function(){

};
var _0x5553e3=function(){
var _0x5b255e;
try{
_0x5b255e=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x13dfca){
_0x5b255e=window;

}return _0x5b255e;

};
var _0x5bb832=_0x5553e3();
if(!_0x5bb832['console']){
_0x5bb832['console']=function(_0x18140b){
var _0x3b7b57={

};
_0x3b7b57['log']=_0x18140b;
_0x3b7b57['warn']=_0x18140b;
_0x3b7b57['debug']=_0x18140b;
_0x3b7b57['info']=_0x18140b;
_0x3b7b57['error']=_0x18140b;
_0x3b7b57['exception']=_0x18140b;
_0x3b7b57['table']=_0x18140b;
_0x3b7b57['trace']=_0x18140b;
return _0x3b7b57;

}(_0x45aefd);

}else{
_0x5bb832['console']['log']=_0x45aefd;
_0x5bb832['console']['warn']=_0x45aefd;
_0x5bb832['console']['debug']=_0x45aefd;
_0x5bb832['console']['info']=_0x45aefd;
_0x5bb832['console']['error']=_0x45aefd;
_0x5bb832['console']['exception']=_0x45aefd;
_0x5bb832['console']['table']=_0x45aefd;
_0x5bb832['console']['trace']=_0x45aefd;

}
});
_0x3bb107();
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x53b191){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x515238=this['_howls']['length']-0x1;
0x0<=_0x515238;
_0x515238--)this['_howls'][_0x515238]['stereo'](_0x53b191);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x1f82f0,_0x323868,_0x4dca6f){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x323868='number'!==typeof _0x323868?this['_pos'][0x1]:_0x323868;
_0x4dca6f='number'!==typeof _0x4dca6f?this['_pos'][0x2]:_0x4dca6f;
if('number'===typeof _0x1f82f0)this['_pos']=[_0x1f82f0,_0x323868,_0x4dca6f],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x5b090a,_0x5a5e10,_0x51c140,_0x58d9af,_0x58e507,_0x3d2f11){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x42c3b8=this['_orientation'];
_0x5a5e10='number'!==typeof _0x5a5e10?_0x42c3b8[0x1]:_0x5a5e10;
_0x51c140='number'!==typeof _0x51c140?_0x42c3b8[0x2]:_0x51c140;
_0x58d9af='number'!==typeof _0x58d9af?_0x42c3b8[0x3]:_0x58d9af;
_0x58e507='number'!==typeof _0x58e507?_0x42c3b8[0x4]:_0x58e507;
_0x3d2f11='number'!==typeof _0x3d2f11?_0x42c3b8[0x5]:_0x3d2f11;
if('number'===typeof _0x5b090a)this['_orientation']=[_0x5b090a,_0x5a5e10,_0x51c140,_0x58d9af,_0x58e507,_0x3d2f11],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x5b090a,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x5a5e10,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x51c140,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x58d9af,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x58e507,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x3d2f11,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x5b090a,_0x5a5e10,_0x51c140,_0x58d9af,_0x58e507,_0x3d2f11);
else return _0x42c3b8;
return this;

};
var _0x4f339f=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x1e8f98){
this['_orientation']=_0x1e8f98['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x1e8f98['stereo']||null;
this['_pos']=_0x1e8f98['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x1e8f98['coneInnerAngle']?_0x1e8f98['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x1e8f98['coneOuterAngle']?_0x1e8f98['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x1e8f98['coneOuterGain']?_0x1e8f98['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x1e8f98['distanceModel']?_0x1e8f98['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x1e8f98['maxDistance']?_0x1e8f98['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x1e8f98['panningModel']?_0x1e8f98['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x1e8f98['refDistance']?_0x1e8f98['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x1e8f98['rolloffFactor']?_0x1e8f98['rolloffFactor']:0x1
};
this['_onstereo']=_0x1e8f98['onstereo']?[{
'fn':_0x1e8f98['onstereo']
}]:[];
this['_onpos']=_0x1e8f98['onpos']?[{
'fn':_0x1e8f98['onpos']
}]:[];
this['_onorientation']=_0x1e8f98['onorientation']?[{
'fn':_0x1e8f98['onorientation']
}]:[];
return _0x4f339f['call'](this,_0x1e8f98);

};
Howl['prototype']['stereo']=function(_0x3ab6c3,_0x526ea8){
var _0x328bca=this;
if(!_0x328bca['_webAudio'])return _0x328bca;
if('loaded'!==_0x328bca['_state'])return _0x328bca['_queue']['push']({
'event':'stereo','action':function(){
_0x328bca['stereo'](_0x3ab6c3,_0x526ea8);

}
}),_0x328bca;
var _0x39afe2='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x526ea8)if('number'===typeof _0x3ab6c3)_0x328bca['_stereo']=_0x3ab6c3,_0x328bca['_pos']=[_0x3ab6c3,0x0,0x0];
else return _0x328bca['_stereo'];
for(var _0x760425=_0x328bca['_getSoundIds'](_0x526ea8),_0x2498cf=0x0;
_0x2498cf<_0x760425['length'];
_0x2498cf++){
var _0x488c68=_0x328bca['_soundById'](_0x760425[_0x2498cf]);
if(_0x488c68)if('number'===typeof _0x3ab6c3)_0x488c68['_stereo']=_0x3ab6c3,_0x488c68['_pos']=[_0x3ab6c3,0x0,0x0],_0x488c68['_node']&&(_0x488c68['_pannerAttr']['panningModel']='equalpower',(!_0x488c68['_panner']||!_0x488c68['_panner']['pan'])&&_0x2f5701(_0x488c68,_0x39afe2),'spatial'===_0x39afe2?'undefined'!==typeof _0x488c68['_panner']['positionX']?(_0x488c68['_panner']['positionX']['setValueAtTime'](_0x3ab6c3,Howler['ctx']['currentTime']),_0x488c68['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x488c68['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x488c68['_panner']['setPosition'](_0x3ab6c3,0x0,0x0):_0x488c68['_panner']['pan']['setValueAtTime'](_0x3ab6c3,Howler['ctx']['currentTime'])),_0x328bca['_emit']('stereo',_0x488c68['_id']);
else return _0x488c68['_stereo'];

}return _0x328bca;

};
Howl['prototype']['pos']=function(_0x113233,_0x38f193,_0x4bc0f4,_0x13912b){
var _0x194e27=this;
if(!_0x194e27['_webAudio'])return _0x194e27;
if('loaded'!==_0x194e27['_state'])return _0x194e27['_queue']['push']({
'event':'pos','action':function(){
_0x194e27['pos'](_0x113233,_0x38f193,_0x4bc0f4,_0x13912b);

}
}),_0x194e27;
_0x38f193='number'!==typeof _0x38f193?0x0:_0x38f193;
_0x4bc0f4='number'!==typeof _0x4bc0f4?-0.5:_0x4bc0f4;
if('undefined'===typeof _0x13912b)if('number'===typeof _0x113233)_0x194e27['_pos']=[_0x113233,_0x38f193,_0x4bc0f4];
else return _0x194e27['_pos'];
for(var _0xa4b310=_0x194e27['_getSoundIds'](_0x13912b),_0xd9a65d=0x0;
_0xd9a65d<_0xa4b310['length'];
_0xd9a65d++){
var _0x3f27a1=_0x194e27['_soundById'](_0xa4b310[_0xd9a65d]);
if(_0x3f27a1)if('number'===typeof _0x113233)_0x3f27a1['_pos']=[_0x113233,_0x38f193,_0x4bc0f4],_0x3f27a1['_node']&&((!_0x3f27a1['_panner']||_0x3f27a1['_panner']['pan'])&&_0x2f5701(_0x3f27a1,'spatial'),'undefined'!==typeof _0x3f27a1['_panner']['positionX']?(_0x3f27a1['_panner']['positionX']['setValueAtTime'](_0x113233,Howler['ctx']['currentTime']),_0x3f27a1['_panner']['positionY']['setValueAtTime'](_0x38f193,Howler['ctx']['currentTime']),_0x3f27a1['_panner']['positionZ']['setValueAtTime'](_0x4bc0f4,Howler['ctx']['currentTime'])):_0x3f27a1['_panner']['setPosition'](_0x113233,_0x38f193,_0x4bc0f4)),_0x194e27['_emit']('pos',_0x3f27a1['_id']);
else return _0x3f27a1['_pos'];

}return _0x194e27;

};
Howl['prototype']['orientation']=function(_0x2df07b,_0x1ff1fd,_0x53177d,_0x2c6510){
var _0x175d83=this;
if(!_0x175d83['_webAudio'])return _0x175d83;
if('loaded'!==_0x175d83['_state'])return _0x175d83['_queue']['push']({
'event':'orientation','action':function(){
_0x175d83['orientation'](_0x2df07b,_0x1ff1fd,_0x53177d,_0x2c6510);

}
}),_0x175d83;
_0x1ff1fd='number'!==typeof _0x1ff1fd?_0x175d83['_orientation'][0x1]:_0x1ff1fd;
_0x53177d='number'!==typeof _0x53177d?_0x175d83['_orientation'][0x2]:_0x53177d;
if('undefined'===typeof _0x2c6510)if('number'===typeof _0x2df07b)_0x175d83['_orientation']=[_0x2df07b,_0x1ff1fd,_0x53177d];
else return _0x175d83['_orientation'];
for(var _0x4fb491=_0x175d83['_getSoundIds'](_0x2c6510),_0xa6c16e=0x0;
_0xa6c16e<_0x4fb491['length'];
_0xa6c16e++){
var _0x482887=_0x175d83['_soundById'](_0x4fb491[_0xa6c16e]);
if(_0x482887)if('number'===typeof _0x2df07b)_0x482887['_orientation']=[_0x2df07b,_0x1ff1fd,_0x53177d],_0x482887['_node']&&(_0x482887['_panner']||(_0x482887['_pos']||(_0x482887['_pos']=_0x175d83['_pos']||[0x0,0x0,-0.5]),_0x2f5701(_0x482887,'spatial')),'undefined'!==typeof _0x482887['_panner']['orientationX']?(_0x482887['_panner']['orientationX']['setValueAtTime'](_0x2df07b,Howler['ctx']['currentTime']),_0x482887['_panner']['orientationY']['setValueAtTime'](_0x1ff1fd,Howler['ctx']['currentTime']),_0x482887['_panner']['orientationZ']['setValueAtTime'](_0x53177d,Howler['ctx']['currentTime'])):_0x482887['_panner']['setOrientation'](_0x2df07b,_0x1ff1fd,_0x53177d)),_0x175d83['_emit']('orientation',_0x482887['_id']);
else return _0x482887['_orientation'];

}return _0x175d83;

};
Howl['prototype']['pannerAttr']=function(){
var _0x3bd596=arguments,_0x4ae21c,_0x38a10f;
if(!this['_webAudio'])return this;
if(0x0===_0x3bd596['length'])return this['_pannerAttr'];
if(0x1===_0x3bd596['length'])if('object'===typeof _0x3bd596[0x0])_0x4ae21c=_0x3bd596[0x0],'undefined'===typeof _0x38a10f&&(_0x4ae21c['pannerAttr']||(_0x4ae21c['pannerAttr']={
'coneInnerAngle':_0x4ae21c['coneInnerAngle'],'coneOuterAngle':_0x4ae21c['coneOuterAngle'],'coneOuterGain':_0x4ae21c['coneOuterGain'],'distanceModel':_0x4ae21c['distanceModel'],'maxDistance':_0x4ae21c['maxDistance'],'refDistance':_0x4ae21c['refDistance'],'rolloffFactor':_0x4ae21c['rolloffFactor'],'panningModel':_0x4ae21c['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x4ae21c['pannerAttr']['coneInnerAngle']?_0x4ae21c['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x4ae21c['pannerAttr']['coneOuterAngle']?_0x4ae21c['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x4ae21c['pannerAttr']['coneOuterGain']?_0x4ae21c['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x4ae21c['pannerAttr']['distanceModel']?_0x4ae21c['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x4ae21c['pannerAttr']['maxDistance']?_0x4ae21c['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x4ae21c['pannerAttr']['refDistance']?_0x4ae21c['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x4ae21c['pannerAttr']['rolloffFactor']?_0x4ae21c['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x4ae21c['pannerAttr']['panningModel']?_0x4ae21c['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x3bd596=this['_soundById'](parseInt(_0x3bd596[0x0],0xa)))?_0x3bd596['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x3bd596['length']&&(_0x4ae21c=_0x3bd596[0x0],_0x38a10f=parseInt(_0x3bd596[0x1],0xa));
_0x38a10f=this['_getSoundIds'](_0x38a10f);
for(var _0x37300c=0x0;
_0x37300c<_0x38a10f['length'];
_0x37300c++)if(_0x3bd596=this['_soundById'](_0x38a10f[_0x37300c])){
var _0xbc909f=_0x3bd596['_pannerAttr'],_0xbc909f={
'coneInnerAngle':'undefined'!==typeof _0x4ae21c['coneInnerAngle']?_0x4ae21c['coneInnerAngle']:_0xbc909f['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x4ae21c['coneOuterAngle']?_0x4ae21c['coneOuterAngle']:_0xbc909f['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x4ae21c['coneOuterGain']?_0x4ae21c['coneOuterGain']:_0xbc909f['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x4ae21c['distanceModel']?_0x4ae21c['distanceModel']:_0xbc909f['distanceModel'],'maxDistance':'undefined'!==typeof _0x4ae21c['maxDistance']?_0x4ae21c['maxDistance']:_0xbc909f['maxDistance'],'refDistance':'undefined'!==typeof _0x4ae21c['refDistance']?_0x4ae21c['refDistance']:_0xbc909f['refDistance'],'rolloffFactor':'undefined'!==typeof _0x4ae21c['rolloffFactor']?_0x4ae21c['rolloffFactor']:_0xbc909f['rolloffFactor'],'panningModel':'undefined'!==typeof _0x4ae21c['panningModel']?_0x4ae21c['panningModel']:_0xbc909f['panningModel']
},_0x1c55c4=_0x3bd596['_panner'];
_0x1c55c4?(_0x1c55c4['coneInnerAngle']=_0xbc909f['coneInnerAngle'],_0x1c55c4['coneOuterAngle']=_0xbc909f['coneOuterAngle'],_0x1c55c4['coneOuterGain']=_0xbc909f['coneOuterGain'],_0x1c55c4['distanceModel']=_0xbc909f['distanceModel'],_0x1c55c4['maxDistance']=_0xbc909f['maxDistance'],_0x1c55c4['refDistance']=_0xbc909f['refDistance'],_0x1c55c4['rolloffFactor']=_0xbc909f['rolloffFactor'],_0x1c55c4['panningModel']=_0xbc909f['panningModel']):(_0x3bd596['_pos']||(_0x3bd596['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x2f5701(_0x3bd596,'spatial'));

}return this;

};
var _0x3d872e=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x3f1614=this['_parent'];
this['_orientation']=_0x3f1614['_orientation'];
this['_stereo']=_0x3f1614['_stereo'];
this['_pos']=_0x3f1614['_pos'];
this['_pannerAttr']=_0x3f1614['_pannerAttr'];
_0x3d872e['call'](this);
this['_stereo']?_0x3f1614['stereo'](this['_stereo']):this['_pos']&&_0x3f1614['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x10b8a6=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x3cd500=this['_parent'];
this['_orientation']=_0x3cd500['_orientation'];
this['_stereo']=_0x3cd500['_stereo'];
this['_pos']=_0x3cd500['_pos'];
this['_pannerAttr']=_0x3cd500['_pannerAttr'];
this['_stereo']?_0x3cd500['stereo'](this['_stereo']):this['_pos']?_0x3cd500['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x3cd500['_refreshBuffer'](this));
return _0x10b8a6['call'](this);

};
var _0x2f5701=function(_0xebe98e,_0x4ba92d){
'spatial'===(_0x4ba92d||'spatial')?(_0xebe98e['_panner']=Howler['ctx']['createPanner'](),_0xebe98e['_panner']['coneInnerAngle']=_0xebe98e['_pannerAttr']['coneInnerAngle'],_0xebe98e['_panner']['coneOuterAngle']=_0xebe98e['_pannerAttr']['coneOuterAngle'],_0xebe98e['_panner']['coneOuterGain']=_0xebe98e['_pannerAttr']['coneOuterGain'],_0xebe98e['_panner']['distanceModel']=_0xebe98e['_pannerAttr']['distanceModel'],_0xebe98e['_panner']['maxDistance']=_0xebe98e['_pannerAttr']['maxDistance'],_0xebe98e['_panner']['refDistance']=_0xebe98e['_pannerAttr']['refDistance'],_0xebe98e['_panner']['rolloffFactor']=_0xebe98e['_pannerAttr']['rolloffFactor'],_0xebe98e['_panner']['panningModel']=_0xebe98e['_pannerAttr']['panningModel'],'undefined'!==typeof _0xebe98e['_panner']['positionX']?(_0xebe98e['_panner']['positionX']['setValueAtTime'](_0xebe98e['_pos'][0x0],Howler['ctx']['currentTime']),_0xebe98e['_panner']['positionY']['setValueAtTime'](_0xebe98e['_pos'][0x1],Howler['ctx']['currentTime']),_0xebe98e['_panner']['positionZ']['setValueAtTime'](_0xebe98e['_pos'][0x2],Howler['ctx']['currentTime'])):_0xebe98e['_panner']['setPosition'](_0xebe98e['_pos'][0x0],_0xebe98e['_pos'][0x1],_0xebe98e['_pos'][0x2]),'undefined'!==typeof _0xebe98e['_panner']['orientationX']?(_0xebe98e['_panner']['orientationX']['setValueAtTime'](_0xebe98e['_orientation'][0x0],Howler['ctx']['currentTime']),_0xebe98e['_panner']['orientationY']['setValueAtTime'](_0xebe98e['_orientation'][0x1],Howler['ctx']['currentTime']),_0xebe98e['_panner']['orientationZ']['setValueAtTime'](_0xebe98e['_orientation'][0x2],Howler['ctx']['currentTime'])):_0xebe98e['_panner']['setOrientation'](_0xebe98e['_orientation'][0x0],_0xebe98e['_orientation'][0x1],_0xebe98e['_orientation'][0x2])):(_0xebe98e['_panner']=Howler['ctx']['createStereoPanner'](),_0xebe98e['_panner']['pan']['setValueAtTime'](_0xebe98e['_stereo'],Howler['ctx']['currentTime']));
_0xebe98e['_panner']['connect'](_0xebe98e['_node']);
_0xebe98e['_paused']||_0xebe98e['_parent']['pause'](_0xebe98e['_id'],!0x0)['play'](_0xebe98e['_id'],!0x0);

};

}());
!function(_0xf0d199,_0x5e2c8b){
'object'==typeof exports&&'undefined'!=typeof module?_0x5e2c8b():'function'==typeof define&&define['amd']?define(_0x5e2c8b):_0x5e2c8b();

}(0x0,function(){
function _0x36f215(_0x290eb1){
var _0x5687eb=this['constructor'];
return this['then'](function(_0x13667f){
return _0x5687eb['resolve'](_0x290eb1())['then'](function(){
return _0x13667f;

});

},function(_0xe34aeb){
return _0x5687eb['resolve'](_0x290eb1())['then'](function(){
return _0x5687eb['reject'](_0xe34aeb);

});

});

}function _0x156d9c(){

}function _0xc610f4(_0x1774d1){
if(!(this instanceof _0xc610f4))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x1774d1)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x5d7450(_0x1774d1,this);

}function _0x33e129(_0x1f815b,_0x2cc121){
for(;
0x3===_0x1f815b['_state'];
)_0x1f815b=_0x1f815b['_value'];
0x0!==_0x1f815b['_state']?(_0x1f815b['_handled']=!0x0,_0xc610f4['_immediateFn'](function(){
var _0x22ac09=0x1===_0x1f815b['_state']?_0x2cc121['onFulfilled']:_0x2cc121['onRejected'];
if(null!==_0x22ac09){
var _0x428028;
try{
_0x428028=_0x22ac09(_0x1f815b['_value']);

}catch(_0x169fee){
return void _0x306a82(_0x2cc121['promise'],_0x169fee);

}_0x5316d3(_0x2cc121['promise'],_0x428028);

}else(0x1===_0x1f815b['_state']?_0x5316d3:_0x306a82)(_0x2cc121['promise'],_0x1f815b['_value']);

})):_0x1f815b['_deferreds']['push'](_0x2cc121);

}function _0x5316d3(_0x39476c,_0x726f3){
try{
if(_0x726f3===_0x39476c)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x726f3&&('object'==typeof _0x726f3||'function'==typeof _0x726f3)){
var _0x4c7ce4=_0x726f3['then'];
if(_0x726f3 instanceof _0xc610f4)return _0x39476c['_state']=0x3,_0x39476c['_value']=_0x726f3,void _0x505952(_0x39476c);
if('function'==typeof _0x4c7ce4)return void _0x5d7450(function(){
_0x4c7ce4['apply'](_0x726f3,arguments);

},_0x39476c);

}_0x39476c['_state']=0x1;
_0x39476c['_value']=_0x726f3;
_0x505952(_0x39476c);

}catch(_0x85742b){
_0x306a82(_0x39476c,_0x85742b);

}
}function _0x306a82(_0x5d11e1,_0x4f306b){
_0x5d11e1['_state']=0x2;
_0x5d11e1['_value']=_0x4f306b;
_0x505952(_0x5d11e1);

}function _0x505952(_0x429a2e){
0x2===_0x429a2e['_state']&&0x0===_0x429a2e['_deferreds']['length']&&_0xc610f4['_immediateFn'](function(){
_0x429a2e['_handled']||_0xc610f4['_unhandledRejectionFn'](_0x429a2e['_value']);

});
for(var _0x200368=0x0,_0x55e22c=_0x429a2e['_deferreds']['length'];
_0x55e22c>_0x200368;
_0x200368++)_0x33e129(_0x429a2e,_0x429a2e['_deferreds'][_0x200368]);
_0x429a2e['_deferreds']=null;

}function _0x5d7450(_0x4bcba2,_0x1c2028){
var _0x3bc2aa=!0x1;
try{
_0x4bcba2(function(_0x907e43){
_0x3bc2aa||(_0x3bc2aa=!0x0,_0x5316d3(_0x1c2028,_0x907e43));

},function(_0x559057){
_0x3bc2aa||(_0x3bc2aa=!0x0,_0x306a82(_0x1c2028,_0x559057));

});

}catch(_0x6fa01f){
_0x3bc2aa||(_0x3bc2aa=!0x0,_0x306a82(_0x1c2028,_0x6fa01f));

}
}var _0x361a0f=setTimeout;
_0xc610f4['prototype']['catch']=function(_0xa77a97){
return this['then'](null,_0xa77a97);

};
_0xc610f4['prototype']['then']=function(_0x4053c5,_0x1a53a0){
var _0x322e42=new this['constructor'](_0x156d9c);
return _0x33e129(this,new function(_0x20aa91,_0x277df1,_0x27c62b){
this['onFulfilled']='function'==typeof _0x20aa91?_0x20aa91:null;
this['onRejected']='function'==typeof _0x277df1?_0x277df1:null;
this['promise']=_0x27c62b;

}(_0x4053c5,_0x1a53a0,_0x322e42)),_0x322e42;

};
_0xc610f4['prototype']['finally']=_0x36f215;
_0xc610f4['all']=function(_0x284187){
return new _0xc610f4(function(_0x2d86a0,_0x3a9160){
function _0x4ab1b9(_0x44c613,_0x38c90f){
try{
if(_0x38c90f&&('object'==typeof _0x38c90f||'function'==typeof _0x38c90f)){
var _0x1f9ce4=_0x38c90f['then'];
if('function'==typeof _0x1f9ce4)return void _0x1f9ce4['call'](_0x38c90f,function(_0x52267f){
_0x4ab1b9(_0x44c613,_0x52267f);

},_0x3a9160);

}_0x7fa82a[_0x44c613]=_0x38c90f;
0x0==--_0x2ef6b0&&_0x2d86a0(_0x7fa82a);

}catch(_0x4708be){
_0x3a9160(_0x4708be);

}
}if(!_0x284187||'undefined'==typeof _0x284187['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x7fa82a=Array['prototype']['slice']['call'](_0x284187);
if(0x0===_0x7fa82a['length'])return _0x2d86a0([]);
for(var _0x2ef6b0=_0x7fa82a['length'],_0x1fe6ce=0x0;
_0x7fa82a['length']>_0x1fe6ce;
_0x1fe6ce++)_0x4ab1b9(_0x1fe6ce,_0x7fa82a[_0x1fe6ce]);

});

};
_0xc610f4['resolve']=function(_0xc56668){
return _0xc56668&&'object'==typeof _0xc56668&&_0xc56668['constructor']===_0xc610f4?_0xc56668:new _0xc610f4(function(_0x4dbc3d){
_0x4dbc3d(_0xc56668);

});

};
_0xc610f4['reject']=function(_0x6af88d){
return new _0xc610f4(function(_0x5b7e85,_0x4e6b27){
_0x4e6b27(_0x6af88d);

});

};
_0xc610f4['race']=function(_0x2b1aba){
return new _0xc610f4(function(_0x6a6e4,_0x45b145){
for(var _0x37f73f=0x0,_0x2ef93c=_0x2b1aba['length'];
_0x2ef93c>_0x37f73f;
_0x37f73f++)_0x2b1aba[_0x37f73f]['then'](_0x6a6e4,_0x45b145);

});

};
_0xc610f4['_immediateFn']='function'==typeof setImmediate&&function(_0x46c1c3){
setImmediate(_0x46c1c3);

}||function(_0x3a68c1){
_0x361a0f(_0x3a68c1,0x0);

};
_0xc610f4['_unhandledRejectionFn']=function(_0x2c5b0d){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x2c5b0d);

};
var _0x36a5eb=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x36a5eb?_0x36a5eb['Promise']['prototype']['finally']||(_0x36a5eb['Promise']['prototype']['finally']=_0x36f215):_0x36a5eb['Promise']=_0xc610f4;

});
(function(){
function _0x5d88a1(_0xcfb1c0,_0xaa453d){
document['addEventListener']?_0xcfb1c0['addEventListener']('scroll',_0xaa453d,!0x1):_0xcfb1c0['attachEvent']('scroll',_0xaa453d);

}function _0x2285ee(_0x17eb03){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x17eb03));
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

}function _0x1c18f9(_0x1c52f0,_0x5b73f5){
_0x1c52f0['a']['style']['cssText']='max-width:none;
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
font:'+_0x5b73f5+';
';

}function _0x3c86e0(_0xfb82e8){
var _0x2332d6=_0xfb82e8['a']['offsetWidth'],_0x12f429=_0x2332d6+0x64;
_0xfb82e8['f']['style']['width']=_0x12f429+'px';
_0xfb82e8['c']['scrollLeft']=_0x12f429;
_0xfb82e8['b']['scrollLeft']=_0xfb82e8['b']['scrollWidth']+0x64;
return _0xfb82e8['g']!==_0x2332d6?(_0xfb82e8['g']=_0x2332d6,!0x0):!0x1;

}function _0x557401(_0x4a7dec,_0xaa653d){
function _0x2cf6eb(){
var _0x47d848=_0x126758;
_0x3c86e0(_0x47d848)&&_0x47d848['a']['parentNode']&&_0xaa653d(_0x47d848['g']);

}var _0x126758=_0x4a7dec;
_0x5d88a1(_0x4a7dec['b'],_0x2cf6eb);
_0x5d88a1(_0x4a7dec['c'],_0x2cf6eb);
_0x3c86e0(_0x4a7dec);

}function _0x251c24(_0x474cc2,_0xb222d){
var _0x407b6f=_0xb222d||{

};
this['family']=_0x474cc2;
this['style']=_0x407b6f['style']||'normal';
this['weight']=_0x407b6f['weight']||'normal';
this['stretch']=_0x407b6f['stretch']||'normal';

}function _0x5f1f49(){
null===_0x3d9203&&(_0x3d9203=!!document['fonts']);
return _0x3d9203;

}function _0x135ed1(){
if(null===_0x18b304){
var _0x2e8af8=document['createElement']('div');
try{
_0x2e8af8['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x334f06){

}_0x18b304=''!==_0x2e8af8['style']['font'];

}return _0x18b304;

}function _0x2e2f71(_0xd88afc,_0x13c3c4){
return[_0xd88afc['style'],_0xd88afc['weight'],_0x135ed1()?_0xd88afc['stretch']:'','100px',_0x13c3c4]['join']('\x20');

}var _0x3aed31=null,_0x2dc18d=null,_0x18b304=null,_0x3d9203=null;
_0x251c24['prototype']['load']=function(_0xe0d4e1,_0x51f22d){
var _0x2f26de=this,_0x387e83=_0xe0d4e1||'BESbswy',_0x5cbf7=0x0,_0x2dc8ca=_0x51f22d||0xbb8,_0x3afce5=new Date()['getTime']();
return new Promise(function(_0x3b243c,_0x3f8821){
var _0x3303ce;
if(_0x3303ce=_0x5f1f49())null===_0x2dc18d&&(_0x5f1f49()&&/Apple/['test'](window['navigator']['vendor'])?(_0x3303ce=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x2dc18d=!!_0x3303ce&&0x25b>parseInt(_0x3303ce[0x1],0xa)):_0x2dc18d=!0x1),_0x3303ce=!_0x2dc18d;
if(_0x3303ce){
_0x3303ce=new Promise(function(_0x1b8277,_0x15440c){
function _0x359d25(){
new Date()['getTime']()-_0x3afce5>=_0x2dc8ca?_0x15440c(Error(''+_0x2dc8ca+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x2e2f71(_0x2f26de,'\x22'+_0x2f26de['family']+'\x22'),_0x387e83)['then'](function(_0x51006a){
0x1<=_0x51006a['length']?_0x1b8277():setTimeout(_0x359d25,0x19);

},_0x15440c);

}_0x359d25();

});
var _0x5da296=new Promise(function(_0x1d7c8d,_0x4125dc){
_0x5cbf7=setTimeout(function(){
_0x4125dc(Error(''+_0x2dc8ca+'ms\x20timeout\x20exceeded'));

},_0x2dc8ca);

});
Promise['race']([_0x5da296,_0x3303ce])['then'](function(){
clearTimeout(_0x5cbf7);
_0x3b243c(_0x2f26de);

},_0x3f8821);

}else{
var _0x434561=function(){
function _0x38dd02(){
var _0x371a9d;
if(_0x371a9d=-0x1!=_0x5b9fcb&&-0x1!=_0x8f2023||-0x1!=_0x5b9fcb&&-0x1!=_0x39ff64||-0x1!=_0x8f2023&&-0x1!=_0x39ff64)(_0x371a9d=_0x5b9fcb!=_0x8f2023&&_0x5b9fcb!=_0x39ff64&&_0x8f2023!=_0x39ff64)||(null===_0x3aed31&&(_0x371a9d=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x3aed31=!!_0x371a9d&&(0x218>parseInt(_0x371a9d[0x1],0xa)||0x218===parseInt(_0x371a9d[0x1],0xa)&&0xb>=parseInt(_0x371a9d[0x2],0xa))),_0x371a9d=_0x3aed31&&(_0x5b9fcb==_0x4edc5e&&_0x8f2023==_0x4edc5e&&_0x39ff64==_0x4edc5e||_0x5b9fcb==_0x4f4ca9&&_0x8f2023==_0x4f4ca9&&_0x39ff64==_0x4f4ca9||_0x5b9fcb==_0x6d1fec&&_0x8f2023==_0x6d1fec&&_0x39ff64==_0x6d1fec)),_0x371a9d=!_0x371a9d;
_0x371a9d&&(_0x17a88c['parentNode']&&_0x17a88c['parentNode']['removeChild'](_0x17a88c),clearTimeout(_0x5cbf7),_0x3b243c(_0x2f26de));

}function _0x515b00(){
if(new Date()['getTime']()-_0x3afce5>=_0x2dc8ca)_0x17a88c['parentNode']&&_0x17a88c['parentNode']['removeChild'](_0x17a88c),_0x3f8821(Error(''+_0x2dc8ca+'ms\x20timeout\x20exceeded'));
else{
var _0x20e527=document['hidden'];
if(!0x0===_0x20e527||void 0x0===_0x20e527)_0x5b9fcb=_0x3f1596['a']['offsetWidth'],_0x8f2023=_0x24f5aa['a']['offsetWidth'],_0x39ff64=_0x22c2a8['a']['offsetWidth'],_0x38dd02();
_0x5cbf7=setTimeout(_0x515b00,0x32);

}
}var _0x3f1596=new _0x2285ee(_0x387e83),_0x24f5aa=new _0x2285ee(_0x387e83),_0x22c2a8=new _0x2285ee(_0x387e83),_0x5b9fcb=-0x1,_0x8f2023=-0x1,_0x39ff64=-0x1,_0x4edc5e=-0x1,_0x4f4ca9=-0x1,_0x6d1fec=-0x1,_0x17a88c=document['createElement']('div');
_0x17a88c['dir']='ltr';
_0x1c18f9(_0x3f1596,_0x2e2f71(_0x2f26de,'sans-serif'));
_0x1c18f9(_0x24f5aa,_0x2e2f71(_0x2f26de,'serif'));
_0x1c18f9(_0x22c2a8,_0x2e2f71(_0x2f26de,'monospace'));
_0x17a88c['appendChild'](_0x3f1596['a']);
_0x17a88c['appendChild'](_0x24f5aa['a']);
_0x17a88c['appendChild'](_0x22c2a8['a']);
document['body']['appendChild'](_0x17a88c);
_0x4edc5e=_0x3f1596['a']['offsetWidth'];
_0x4f4ca9=_0x24f5aa['a']['offsetWidth'];
_0x6d1fec=_0x22c2a8['a']['offsetWidth'];
_0x515b00();
_0x557401(_0x3f1596,function(_0x43697d){
_0x5b9fcb=_0x43697d;
_0x38dd02();

});
_0x1c18f9(_0x3f1596,_0x2e2f71(_0x2f26de,'\x22'+_0x2f26de['family']+'\x22,sans-serif'));
_0x557401(_0x24f5aa,function(_0x24b6b8){
_0x8f2023=_0x24b6b8;
_0x38dd02();

});
_0x1c18f9(_0x24f5aa,_0x2e2f71(_0x2f26de,'\x22'+_0x2f26de['family']+'\x22,serif'));
_0x557401(_0x22c2a8,function(_0x4f7173){
_0x39ff64=_0x4f7173;
_0x38dd02();

});
_0x1c18f9(_0x22c2a8,_0x2e2f71(_0x2f26de,'\x22'+_0x2f26de['family']+'\x22,monospace'));

};
document['body']?_0x434561():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x354d4d(){
document['removeEventListener']('DOMContentLoaded',_0x354d4d);
_0x434561();

}):document['attachEvent']('onreadystatechange',function _0x500d5d(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x500d5d),_0x434561();

});

}
});

};
'object'===typeof module?module['exports']=_0x251c24:(window['FontFaceObserver']=_0x251c24,window['FontFaceObserver']['prototype']['load']=_0x251c24['prototype']['load']);

}());
(function(_0x2e785c){
Number['prototype']['map']=function(_0x3a82e9,_0x30b8e0,_0x320204,_0x40c567){
return _0x320204+(_0x40c567-_0x320204)*((this-_0x3a82e9)/(_0x30b8e0-_0x3a82e9));

};
Number['prototype']['limit']=function(_0x5366e4,_0x5e16f4){
return Math['min'](_0x5e16f4,Math['max'](_0x5366e4,this));

};
Number['prototype']['round']=function(_0x1f1e1f){
_0x1f1e1f=Math['pow'](0xa,_0x1f1e1f||0x0);
return Math['round'](this*_0x1f1e1f)/_0x1f1e1f;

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
Array['prototype']['erase']=function(_0x33228b){
for(var _0x26747c=this['length'];
_0x26747c--;
)this[_0x26747c]===_0x33228b&&this['splice'](_0x26747c,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x4c8617){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x296bcb=Array['prototype']['slice']['call'](arguments,0x1),_0x184e1=this,_0x3d13ac=function(){

},_0x2cdaf0=function(){
return _0x184e1['apply'](this instanceof _0x3d13ac&&_0x4c8617?this:_0x4c8617,_0x296bcb['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x3d13ac['prototype']=this['prototype'];
_0x2cdaf0['prototype']=new _0x3d13ac();
return _0x2cdaf0;

};
_0x2e785c['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x2e785c,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x2e785c['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x19e44b){
return'#'==_0x19e44b['charAt'](0x0)?document['getElementById'](_0x19e44b['substr'](0x1)):document['getElementsByTagName'](_0x19e44b);

},'$new':function(_0x29273f){
return document['createElement'](_0x29273f);

},'copy':function(_0x1e3350){
if(!_0x1e3350||'object'!=typeof _0x1e3350||_0x1e3350 instanceof HTMLElement||_0x1e3350 instanceof ig['Class'])return _0x1e3350;
if(_0x1e3350 instanceof Array)for(var _0x554d2e=[],_0x317d59=0x0,_0x1309cf=_0x1e3350['length'];
_0x317d59<_0x1309cf;
_0x317d59++)_0x554d2e[_0x317d59]=ig['copy'](_0x1e3350[_0x317d59]);
else for(_0x317d59 in(_0x554d2e={

},_0x1e3350))_0x554d2e[_0x317d59]=ig['copy'](_0x1e3350[_0x317d59]);
return _0x554d2e;

},'merge':function(_0x49c7e6,_0x442f6b){
for(var _0x38383f in _0x442f6b){
var _0x5317d1=_0x442f6b[_0x38383f];
if('object'!=typeof _0x5317d1||_0x5317d1 instanceof HTMLElement||_0x5317d1 instanceof ig['Class']||null===_0x5317d1)_0x49c7e6[_0x38383f]=_0x5317d1;
else{
if(!_0x49c7e6[_0x38383f]||'object'!=typeof _0x49c7e6[_0x38383f])_0x49c7e6[_0x38383f]=_0x5317d1 instanceof Array?[]:{

};
ig['merge'](_0x49c7e6[_0x38383f],_0x5317d1);

}
}return _0x49c7e6;

},'ksort':function(_0x168181){
if(!_0x168181||'object'!=typeof _0x168181)return[];
var _0x2afaa0=[],_0x5c0955=[],_0x473db3;
for(_0x473db3 in _0x168181)_0x2afaa0['push'](_0x473db3);
_0x2afaa0['sort']();
for(_0x473db3=0x0;
_0x473db3<_0x2afaa0['length'];
_0x473db3++)_0x5c0955['push'](_0x168181[_0x2afaa0[_0x473db3]]);
return _0x5c0955;

},'setVendorAttribute':function(_0x19b049,_0x4de48f,_0x2e94a4){
var _0x59d09c=_0x4de48f['charAt'](0x0)['toUpperCase']()+_0x4de48f['substr'](0x1);
_0x19b049[_0x4de48f]='undefined'!==typeof _0x19b049['imageSmoothingEnabled']?_0x19b049['ms'+_0x59d09c]=_0x19b049['moz'+_0x59d09c]=_0x19b049['o'+_0x59d09c]=_0x2e94a4:_0x19b049['ms'+_0x59d09c]=_0x19b049['moz'+_0x59d09c]=_0x19b049['webkit'+_0x59d09c]=_0x19b049['o'+_0x59d09c]=_0x2e94a4;

},'getVendorAttribute':function(_0x3ea0fc,_0x4ac439){
var _0x59336f=_0x4ac439['charAt'](0x0)['toUpperCase']()+_0x4ac439['substr'](0x1);
return'undefined'!==typeof _0x3ea0fc['imageSmoothingEnabled']?_0x3ea0fc[_0x4ac439]||_0x3ea0fc['ms'+_0x59336f]||_0x3ea0fc['moz'+_0x59336f]||_0x3ea0fc['o'+_0x59336f]:_0x3ea0fc[_0x4ac439]||_0x3ea0fc['ms'+_0x59336f]||_0x3ea0fc['moz'+_0x59336f]||_0x3ea0fc['webkit'+_0x59336f]||_0x3ea0fc['o'+_0x59336f];

},'normalizeVendorAttribute':function(_0x47a8fd,_0x38f40a){
var _0x4ca9d5=ig['getVendorAttribute'](_0x47a8fd,_0x38f40a);
!_0x47a8fd[_0x38f40a]&&_0x4ca9d5&&(_0x47a8fd[_0x38f40a]=_0x4ca9d5);

},'getImagePixels':function(_0x80153b,_0x5dcfbb,_0x4958ac,_0x5c8dea,_0x4d56f0){
var _0x467c6d=ig['$new']('canvas');
_0x467c6d['width']=_0x80153b['width'];
_0x467c6d['height']=_0x80153b['height'];
var _0x29ffcc=_0x467c6d['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x467c6d,_0x29ffcc);
var _0x51b072=ig['getVendorAttribute'](_0x29ffcc,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x29ffcc,'getImageDataHD');
var _0x288e7e=_0x80153b['width']/_0x51b072,_0x5c0831=_0x80153b['height']/_0x51b072;
_0x467c6d['width']=Math['ceil'](_0x288e7e);
_0x467c6d['height']=Math['ceil'](_0x5c0831);
_0x29ffcc['drawImage'](_0x80153b,0x0,0x0,_0x288e7e,_0x5c0831);
return 0x1===_0x51b072?_0x29ffcc['getImageData'](_0x5dcfbb,_0x4958ac,_0x5c8dea,_0x4d56f0):_0x29ffcc['getImageDataHD'](_0x5dcfbb,_0x4958ac,_0x5c8dea,_0x4d56f0);

},'module':function(_0x417bd0){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x417bd0]&&ig['modules'][_0x417bd0]['body'])throw'Module\x20\x27'+_0x417bd0+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x417bd0,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x417bd0]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x1335e5){
ig['_current']['body']=_0x1335e5;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x29c6a8){
ig['resources']['push'](_0x29c6a8);

},'setNocache':function(_0x274929){
ig['nocache']=_0x274929?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x43e6a1,_0x5a6cea){
ig['modules'][_0x43e6a1]={
'name':_0x43e6a1,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x543a53=ig['prefix']+ig['lib']+_0x43e6a1['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x37b54b=ig['$new']('script');
_0x37b54b['type']='text/javascript';
_0x37b54b['src']=_0x543a53;
_0x37b54b['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x37b54b['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x43e6a1+'\x20at\x20'+_0x543a53+'\x20required\x20from\x20'+_0x5a6cea;

};
ig['$']('head')[0x0]['appendChild'](_0x37b54b);

},'_execModules':function(){
for(var _0x1ce3a0=!0x1,_0x5e98b8=0x0;
_0x5e98b8<ig['_loadQueue']['length'];
_0x5e98b8++){
for(var _0x44bb0d=ig['_loadQueue'][_0x5e98b8],_0x9384bd=!0x0,_0x52062e=0x0;
_0x52062e<_0x44bb0d['requires']['length'];
_0x52062e++){
var _0x562f19=_0x44bb0d['requires'][_0x52062e];
ig['modules'][_0x562f19]?ig['modules'][_0x562f19]['loaded']||(_0x9384bd=!0x1):(_0x9384bd=!0x1,ig['_loadScript'](_0x562f19,_0x44bb0d['name']));

}_0x9384bd&&_0x44bb0d['body']&&(ig['_loadQueue']['splice'](_0x5e98b8,0x1),_0x44bb0d['loaded']=!0x0,_0x44bb0d['body'](),_0x1ce3a0=!0x0,_0x5e98b8--);

}if(_0x1ce3a0)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x1ce3a0=[];
for(_0x5e98b8=0x0;
_0x5e98b8<ig['_loadQueue']['length'];
_0x5e98b8++){
_0x9384bd=[];
_0x562f19=ig['_loadQueue'][_0x5e98b8]['requires'];
for(_0x52062e=0x0;
_0x52062e<_0x562f19['length'];
_0x52062e++)_0x44bb0d=ig['modules'][_0x562f19[_0x52062e]],(!_0x44bb0d||!_0x44bb0d['loaded'])&&_0x9384bd['push'](_0x562f19[_0x52062e]);
_0x1ce3a0['push'](ig['_loadQueue'][_0x5e98b8]['name']+'\x20(requires:\x20'+_0x9384bd['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x1ce3a0['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x2e785c['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x2e785c['innerWidth'],'height':_0x2e785c['innerHeight']
};
ig['ua']['screen']={
'width':_0x2e785c['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x2e785c['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x2e785c||_0x2e785c['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x2e785c['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x2e785c,'requestAnimationFrame');
if(_0x2e785c['requestAnimationFrame']){
var _0x47d3e5=0x1,_0x1b6bbb={

};
_0x2e785c['ig']['setAnimation']=function(_0x2f26c1,_0xc11889){
var _0x41b2bb=_0x47d3e5++;
_0x1b6bbb[_0x41b2bb]=!0x0;
var _0x297c93=function(){
_0x1b6bbb[_0x41b2bb]&&(_0x2e785c['requestAnimationFrame'](_0x297c93,_0xc11889),_0x2f26c1());

};
_0x2e785c['requestAnimationFrame'](_0x297c93,_0xc11889);
return _0x41b2bb;

};
_0x2e785c['ig']['clearAnimation']=function(_0x4fb2bb){
delete _0x1b6bbb[_0x4fb2bb];

};

}else _0x2e785c['ig']['setAnimation']=function(_0x1b0e65){
return _0x2e785c['setInterval'](_0x1b0e65,0x3e8/0x3c);

},_0x2e785c['ig']['clearAnimation']=function(_0x3d1f24){
_0x2e785c['clearInterval'](_0x3d1f24);

};
var _0x2cc5a0=!0x1,_0x472930=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x5203ea=0x0;
_0x2e785c['ig']['Class']=function(){

};
var _0x1ba0ce=function(_0x3e9ae4){
var _0x2fc48d=this['prototype'],_0xddf31d={

},_0x5abeed;
for(_0x5abeed in _0x3e9ae4)'function'==typeof _0x3e9ae4[_0x5abeed]&&'function'==typeof _0x2fc48d[_0x5abeed]&&_0x472930['test'](_0x3e9ae4[_0x5abeed])?(_0xddf31d[_0x5abeed]=_0x2fc48d[_0x5abeed],_0x2fc48d[_0x5abeed]=function(_0x49e729,_0x575ae1){
return function(){
var _0x190994=this['parent'];
this['parent']=_0xddf31d[_0x49e729];
var _0x52ad9e=_0x575ae1['apply'](this,arguments);
this['parent']=_0x190994;
return _0x52ad9e;

};

}(_0x5abeed,_0x3e9ae4[_0x5abeed])):_0x2fc48d[_0x5abeed]=_0x3e9ae4[_0x5abeed];

};
_0x2e785c['ig']['Class']['extend']=function(_0x23861b){
function _0x461271(){
if(!_0x2cc5a0){
if(this['staticInstantiate']){
var _0xd85d45=this['staticInstantiate']['apply'](this,arguments);
if(_0xd85d45)return _0xd85d45;

}for(var _0x5434b1 in this)'object'==typeof this[_0x5434b1]&&(this[_0x5434b1]=ig['copy'](this[_0x5434b1]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x494493=this['prototype'];
_0x2cc5a0=!0x0;
var _0x16ed41=new this();
_0x2cc5a0=!0x1;
for(var _0x31ba31 in _0x23861b)_0x16ed41[_0x31ba31]='function'==typeof _0x23861b[_0x31ba31]&&'function'==typeof _0x494493[_0x31ba31]&&_0x472930['test'](_0x23861b[_0x31ba31])?function(_0x529a34,_0x1c3f27){
return function(){
var _0x28842b=this['parent'];
this['parent']=_0x494493[_0x529a34];
var _0x4276aa=_0x1c3f27['apply'](this,arguments);
this['parent']=_0x28842b;
return _0x4276aa;

};

}(_0x31ba31,_0x23861b[_0x31ba31]):_0x23861b[_0x31ba31];
_0x461271['prototype']=_0x16ed41;
_0x461271['prototype']['constructor']=_0x461271;
_0x461271['extend']=_0x2e785c['ig']['Class']['extend'];
_0x461271['inject']=_0x1ba0ce;
_0x461271['classId']=_0x16ed41['classId']=++_0x5203ea;
return _0x461271;

};
_0x2e785c['ImpactMixin']&&ig['merge'](ig,_0x2e785c['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x49a254){
return ig['Image']['cache'][_0x49a254]||null;

},'init':function(_0x3d3080){
this['path']=_0x3d3080;
this['load']();

},'load':function(_0x5b3238){
this['loaded']?_0x5b3238&&_0x5b3238(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x5b3238||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x372665){
var _0x2d0cc4=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x23bf93=this['width']*_0x372665,_0x192dd2=this['height']*_0x372665,_0x1a650b=ig['$new']('canvas');
_0x1a650b['width']=_0x23bf93;
_0x1a650b['height']=_0x192dd2;
for(var _0x4b2076=_0x1a650b['getContext']('2d'),_0x292429=_0x4b2076['getImageData'](0x0,0x0,_0x23bf93,_0x192dd2),_0xafa9fc=0x0;
_0xafa9fc<_0x192dd2;
_0xafa9fc++)for(var _0x5a742b=0x0;
_0x5a742b<_0x23bf93;
_0x5a742b++){
var _0x1f5855=0x4*(Math['floor'](_0xafa9fc/_0x372665)*this['width']+Math['floor'](_0x5a742b/_0x372665)),_0x163bed=0x4*(_0xafa9fc*_0x23bf93+_0x5a742b);
_0x292429['data'][_0x163bed]=_0x2d0cc4['data'][_0x1f5855];
_0x292429['data'][_0x163bed+0x1]=_0x2d0cc4['data'][_0x1f5855+0x1];
_0x292429['data'][_0x163bed+0x2]=_0x2d0cc4['data'][_0x1f5855+0x2];
_0x292429['data'][_0x163bed+0x3]=_0x2d0cc4['data'][_0x1f5855+0x3];

}_0x4b2076['putImageData'](_0x292429,0x0,0x0);
this['data']=_0x1a650b;

},'draw':function(_0x48f6aa,_0x91ed9d,_0x2e0111,_0x5ee376,_0x541444,_0x3fd663){
if(this['loaded']){
var _0x4c7878=ig['system']['scale'];
_0x541444=(_0x541444?_0x541444:this['width'])*_0x4c7878;
_0x3fd663=(_0x3fd663?_0x3fd663:this['height'])*_0x4c7878;
ig['system']['context']['drawImage'](this['data'],_0x2e0111?_0x2e0111*_0x4c7878:0x0,_0x5ee376?_0x5ee376*_0x4c7878:0x0,_0x541444,_0x3fd663,ig['system']['getDrawPos'](_0x48f6aa),ig['system']['getDrawPos'](_0x91ed9d),_0x541444,_0x3fd663);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x5373d5,_0x10a3d4,_0x181156,_0x59e174,_0x4ec3d2,_0x12cbf0,_0x57c65b){
_0x4ec3d2=_0x4ec3d2?_0x4ec3d2:_0x59e174;
if(this['loaded']&&!(_0x59e174>this['width']||_0x4ec3d2>this['height'])){
var _0x37a822=ig['system']['scale'],_0x2748be=Math['floor'](_0x59e174*_0x37a822),_0x27b8d3=Math['floor'](_0x4ec3d2*_0x37a822),_0x5728dc=_0x12cbf0?-0x1:0x1,_0x4076e5=_0x57c65b?-0x1:0x1;
if(_0x12cbf0||_0x57c65b)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x5728dc,_0x4076e5);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x181156*_0x59e174)%this['width']*_0x37a822,Math['floor'](_0x181156*_0x59e174/this['width'])*_0x4ec3d2*_0x37a822,_0x2748be,_0x27b8d3,ig['system']['getDrawPos'](_0x5373d5)*_0x5728dc-(_0x12cbf0?_0x2748be:0x0),ig['system']['getDrawPos'](_0x10a3d4)*_0x4076e5-(_0x57c65b?_0x27b8d3:0x0),_0x2748be,_0x27b8d3);
(_0x12cbf0||_0x57c65b)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x137ef3 in ig['Image']['cache'])ig['Image']['cache'][_0x137ef3]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x4762ce){
this['_loadMetrics'](this['data']);
this['parent'](_0x4762ce);

},'widthForString':function(_0x4c1015){
if(-0x1!==_0x4c1015['indexOf']('\x0a')){
_0x4c1015=_0x4c1015['split']('\x0a');
for(var _0x2b4e00=0x0,_0x4de625=0x0;
_0x4de625<_0x4c1015['length'];
_0x4de625++)_0x2b4e00=Math['max'](_0x2b4e00,this['_widthForLine'](_0x4c1015[_0x4de625]));
return _0x2b4e00;

}return this['_widthForLine'](_0x4c1015);

},'_widthForLine':function(_0x1b3e48){
for(var _0x556f7f=0x0,_0x5092c7=0x0;
_0x5092c7<_0x1b3e48['length'];
_0x5092c7++)_0x556f7f+=this['widthMap'][_0x1b3e48['charCodeAt'](_0x5092c7)-this['firstChar']]+this['letterSpacing'];
return _0x556f7f;

},'heightForString':function(_0x32b474){
return _0x32b474['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x5b850c,_0x56125f,_0x1fb952,_0x232a29){
'string'!=typeof _0x5b850c&&(_0x5b850c=_0x5b850c['toString']());
if(-0x1!==_0x5b850c['indexOf']('\x0a')){
_0x5b850c=_0x5b850c['split']('\x0a');
for(var _0x552ba2=this['height']+this['lineSpacing'],_0x1c2537=0x0;
_0x1c2537<_0x5b850c['length'];
_0x1c2537++)this['draw'](_0x5b850c[_0x1c2537],_0x56125f,_0x1fb952+_0x1c2537*_0x552ba2,_0x232a29);

}else{
if(_0x232a29==ig['Font']['ALIGN']['RIGHT']||_0x232a29==ig['Font']['ALIGN']['CENTER'])_0x1c2537=this['_widthForLine'](_0x5b850c),_0x56125f-=_0x232a29==ig['Font']['ALIGN']['CENTER']?_0x1c2537/0x2:_0x1c2537;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x1c2537=0x0;
_0x1c2537<_0x5b850c['length'];
_0x1c2537++)_0x232a29=_0x5b850c['charCodeAt'](_0x1c2537),_0x56125f+=this['_drawChar'](_0x232a29-this['firstChar'],_0x56125f,_0x1fb952);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x5b850c['length'];

}
},'_drawChar':function(_0x25dd0c,_0x566c0c,_0x8c1d11){
if(!this['loaded']||0x0>_0x25dd0c||_0x25dd0c>=this['indices']['length'])return 0x0;
var _0x3304a7=ig['system']['scale'],_0x154389=this['widthMap'][_0x25dd0c]*_0x3304a7,_0x29753d=(this['height']-0x2)*_0x3304a7;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x25dd0c]*_0x3304a7,0x0,_0x154389,_0x29753d,ig['system']['getDrawPos'](_0x566c0c),ig['system']['getDrawPos'](_0x8c1d11),_0x154389,_0x29753d);
return this['widthMap'][_0x25dd0c]+this['letterSpacing'];

},'_loadMetrics':function(_0x58dc99){
this['height']=_0x58dc99['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x1e8db1=ig['getImagePixels'](_0x58dc99,0x0,_0x58dc99['height']-0x1,_0x58dc99['width'],0x1),_0x40f077=0x0,_0x1f1cd2=0x0,_0x1bcbab=0x0;
_0x1bcbab<_0x58dc99['width'];
_0x1bcbab++){
var _0x4852b5=0x4*_0x1bcbab+0x3;
0x7f<_0x1e8db1['data'][_0x4852b5]?_0x1f1cd2++:0x80>_0x1e8db1['data'][_0x4852b5]&&_0x1f1cd2&&(this['widthMap']['push'](_0x1f1cd2),this['indices']['push'](_0x1bcbab-_0x1f1cd2),_0x40f077++,_0x1f1cd2=0x0);

}this['widthMap']['push'](_0x1f1cd2);
this['indices']['push'](_0x1bcbab-_0x1f1cd2);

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
for(var _0x227c9b=new Audio(),_0x1c4986=0x0;
_0x1c4986<ig['Sound']['use']['length'];
_0x1c4986++){
var _0x43f807=ig['Sound']['use'][_0x1c4986];
if(_0x227c9b['canPlayType'](_0x43f807['mime'])){
this['format']=_0x43f807;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x1d94c2,_0x29d13f,_0x19671e){
var _0x35ef80=ig['prefix']+_0x1d94c2['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x1d94c2]){
if(_0x29d13f&&this['clips'][_0x1d94c2]['length']<ig['Sound']['channels'])for(_0x29d13f=this['clips'][_0x1d94c2]['length'];
_0x29d13f<ig['Sound']['channels'];
_0x29d13f++){
var _0x3937ce=new Audio(_0x35ef80);
_0x3937ce['load']();
this['clips'][_0x1d94c2]['push'](_0x3937ce);

}return this['clips'][_0x1d94c2][0x0];

}var _0x2e8cdf=new Audio(_0x35ef80);
_0x19671e&&(_0x2e8cdf['addEventListener']('canplaythrough',function _0xb8fe35(_0x8c335d){
_0x2e8cdf['removeEventListener']('canplaythrough',_0xb8fe35,!0x1);
_0x19671e(_0x1d94c2,!0x0,_0x8c335d);

},!0x1),_0x2e8cdf['addEventListener']('error',function(_0x3ce5d2){
_0x19671e(_0x1d94c2,!0x1,_0x3ce5d2);

},!0x1));
_0x2e8cdf['preload']='auto';
_0x2e8cdf['load']();
this['clips'][_0x1d94c2]=[_0x2e8cdf];
if(_0x29d13f)for(_0x29d13f=0x1;
_0x29d13f<ig['Sound']['channels'];
_0x29d13f++)_0x3937ce=new Audio(_0x35ef80),_0x3937ce['load'](),this['clips'][_0x1d94c2]['push'](_0x3937ce);
return _0x2e8cdf;

},'get':function(_0x479143){
_0x479143=this['clips'][_0x479143];
for(var _0x43e6dd=0x0,_0x1a8aba;
_0x1a8aba=_0x479143[_0x43e6dd++];
)if(_0x1a8aba['paused']||_0x1a8aba['ended'])return _0x1a8aba['ended']&&(_0x1a8aba['currentTime']=0x0),_0x1a8aba;
_0x479143[0x0]['pause']();
_0x479143[0x0]['currentTime']=0x0;
return _0x479143[0x0];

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

},'add':function(_0x58cdb3,_0x1375e4){
if(ig['Sound']['enabled']){
var _0x18b153=ig['soundManager']['load'](_0x58cdb3 instanceof ig['Sound']?_0x58cdb3['path']:_0x58cdb3,!0x1);
_0x18b153['loop']=this['_loop'];
_0x18b153['volume']=this['_volume'];
_0x18b153['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x18b153);
_0x1375e4&&(this['namedTracks'][_0x1375e4]=_0x18b153);
this['currentTrack']||(this['currentTrack']=_0x18b153);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x327b3a){
if(_0x327b3a&&this['namedTracks'][_0x327b3a])_0x327b3a=this['namedTracks'][_0x327b3a],_0x327b3a!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x327b3a);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x178a42){
this['_loop']=_0x178a42;
for(var _0x559bef in this['tracks'])this['tracks'][_0x559bef]['loop']=_0x178a42;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x47494a){
this['_volume']=_0x47494a['limit'](0x0,0x1);
for(var _0x97200a in this['tracks'])this['tracks'][_0x97200a]['volume']=this['_volume'];

},'fadeOut':function(_0x525a3f){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x525a3f),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x30c971=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x30c971?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x30c971;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x3f4527,_0x3aa2eb){
this['path']=_0x3f4527;
this['multiChannel']=!0x1!==_0x3aa2eb;
this['load']();

},'load':function(_0x49d564){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x49d564):ig['addResource'](this):_0x49d564&&_0x49d564(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x390173,_0x3c9cd0){
this['gameClass']=_0x390173;
this['resources']=_0x3c9cd0;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x1d1634=0x0;
_0x1d1634<this['resources']['length'];
_0x1d1634++)this['_unloaded']['push'](this['resources'][_0x1d1634]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0xc52115=0x0;
_0xc52115<this['resources']['length'];
_0xc52115++)this['loadResource'](this['resources'][_0xc52115]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0xa53e58){
_0xa53e58['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x53c738,_0x53fd21){
if(_0x53fd21)this['_unloaded']['erase'](_0x53c738);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x53c738;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x41cb58){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x41cb58||0x0;

},'set':function(_0x2f5306){
this['target']=_0x2f5306||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x3b41d4=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x3b41d4;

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
var _0x5a3815=Date['now']();
ig['Timer']['time']+=Math['min']((_0x5a3815-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x5a3815;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x293eed,_0x485cd5,_0x3b10a2,_0x57cb15,_0x8d4674){
this['fps']=_0x485cd5;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x293eed);
this['resize'](_0x3b10a2,_0x57cb15,_0x8d4674);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x52b00d,_0x4adfd2,_0x1e3baf){
this['width']=_0x52b00d;
this['height']=_0x4adfd2;
this['scale']=_0x1e3baf||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0xb9a7c6){
this['running']?this['newGameClass']=_0xb9a7c6:this['setGameNow'](_0xb9a7c6);

},'setGameNow':function(_0x22a354){
ig['game']=new _0x22a354();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x532ede){
if('function'==typeof _0x532ede['run'])this['delegate']=_0x532ede,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x3e73b6){
this['context']['fillStyle']=_0x3e73b6;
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
'AUTHENTIC':function(_0x3e7145){
return Math['round'](_0x3e7145)*this['scale'];

},'SMOOTH':function(_0x2e0643){
return Math['round'](_0x2e0643*this['scale']);

},'SUBPIXEL':function(_0x460c99){
return _0x460c99*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x440b12,_0x46d301){
ig['setVendorAttribute'](_0x46d301,'imageSmoothingEnabled',!0x1);
_0x440b12['style']['imageRendering']='-moz-crisp-edges';
_0x440b12['style']['imageRendering']='-o-crisp-edges';
_0x440b12['style']['imageRendering']='-webkit-optimize-contrast';
_0x440b12['style']['imageRendering']='crisp-edges';
_0x440b12['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x4f4c30,_0x4337ca){
ig['setVendorAttribute'](_0x4337ca,'imageSmoothingEnabled',!0x0);
_0x4f4c30['style']['imageRendering']='';
_0x4f4c30['style']['msInterpolationMode']='';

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
var _0x3ad795=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x3ad795,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x3ad795,!0x1);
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

},'mousewheel':function(_0x4a6041){
var _0x5c53fe=this['bindings'][0x0<(_0x4a6041['wheelDelta']?_0x4a6041['wheelDelta']:-0x1*_0x4a6041['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x5c53fe&&(this['actions'][_0x5c53fe]=!0x0,this['presses'][_0x5c53fe]=!0x0,this['delayedKeyup'][_0x5c53fe]=!0x0,_0x4a6041['stopPropagation'](),_0x4a6041['preventDefault']());

},'mousemove':function(_0x22f2fe){
var _0x439a07=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x439a07=ig['system']['scale']*(_0x439a07/ ig['system']['realWidth']),_0x585eb5={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x585eb5=ig['system']['canvas']['getBoundingClientRect']());
_0x22f2fe=_0x22f2fe['touches']?_0x22f2fe['touches'][0x0]:_0x22f2fe;
this['mouse']['x']=(_0x22f2fe['clientX']-_0x585eb5['left'])/_0x439a07;
this['mouse']['y']=(_0x22f2fe['clientY']-_0x585eb5['top'])/_0x439a07;

},'contextmenu':function(_0x54b7a2){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x54b7a2['stopPropagation'](),_0x54b7a2['preventDefault']());

},'keydown':function(_0x369974){
var _0x5c4b57=_0x369974['target']['tagName'];
if(!('INPUT'==_0x5c4b57||'TEXTAREA'==_0x5c4b57))if(_0x5c4b57='keydown'==_0x369974['type']?_0x369974['keyCode']:0x2==_0x369974['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x369974['type']||'mousedown'==_0x369974['type'])&&this['mousemove'](_0x369974),_0x5c4b57=this['bindings'][_0x5c4b57])this['actions'][_0x5c4b57]=!0x0,this['locks'][_0x5c4b57]||(this['presses'][_0x5c4b57]=!0x0,this['locks'][_0x5c4b57]=!0x0),_0x369974['stopPropagation'](),_0x369974['preventDefault']();

},'keyup':function(_0x2b7596){
var _0x1a38dd=_0x2b7596['target']['tagName'];
if(!('INPUT'==_0x1a38dd||'TEXTAREA'==_0x1a38dd))if(_0x1a38dd=this['bindings']['keyup'==_0x2b7596['type']?_0x2b7596['keyCode']:0x2==_0x2b7596['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x1a38dd]=!0x0,_0x2b7596['stopPropagation'](),_0x2b7596['preventDefault']();

},'devicemotion':function(_0x5e501b){
this['accel']=_0x5e501b['accelerationIncludingGravity'];

},'bind':function(_0x14990a,_0x210447){
0x0>_0x14990a?this['initMouse']():0x0<_0x14990a&&this['initKeyboard']();
this['bindings'][_0x14990a]=_0x210447;

},'bindTouch':function(_0x4b9878,_0x5112dc){
var _0x3e432a=ig['$'](_0x4b9878),_0x2b5717=this;
_0x3e432a['addEventListener']('touchstart',function(_0x16e952){
_0x2b5717['touchStart'](_0x16e952,_0x5112dc);

},!0x1);
_0x3e432a['addEventListener']('touchend',function(_0x97e8fd){
_0x2b5717['touchEnd'](_0x97e8fd,_0x5112dc);

},!0x1);
_0x3e432a['addEventListener']('MSPointerDown',function(_0x73ae87){
_0x2b5717['touchStart'](_0x73ae87,_0x5112dc);

},!0x1);
_0x3e432a['addEventListener']('MSPointerUp',function(_0x2f6e13){
_0x2b5717['touchEnd'](_0x2f6e13,_0x5112dc);

},!0x1);

},'unbind':function(_0x39315d){
this['delayedKeyup'][this['bindings'][_0x39315d]]=!0x0;
this['bindings'][_0x39315d]=null;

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

},'state':function(_0xa1e3a1){
return this['actions'][_0xa1e3a1];

},'pressed':function(_0xece248){
return this['presses'][_0xece248];

},'released':function(_0x57793d){
return!!this['delayedKeyup'][_0x57793d];

},'clearPressed':function(){
for(var _0x2a53ff in this['delayedKeyup'])this['actions'][_0x2a53ff]=!0x1,this['locks'][_0x2a53ff]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x5f265c,_0x243b7e){
this['actions'][_0x243b7e]=!0x0;
this['presses'][_0x243b7e]=!0x0;
_0x5f265c['stopPropagation']();
_0x5f265c['preventDefault']();
return!0x1;

},'touchEnd':function(_0x5a17db,_0x25924f){
this['delayedKeyup'][_0x25924f]=!0x0;
_0x5a17db['stopPropagation']();
_0x5a17db['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x5b83a8,_0x458939,_0x29acf7,_0xd1cf41,_0x206020,_0x1653d8,_0x1643a7){
ig['system']=new ig['System'](_0x5b83a8,_0x29acf7,_0xd1cf41,_0x206020,_0x1653d8||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
ig['splashLoader']=new(_0x1643a7||ig['Loader'])(_0x458939,ig['resources']);
ig['splashLoader']['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x39519f,_0x1806ce,_0x550849){
this['width']=_0x1806ce;
this['height']=_0x550849;
this['image']=new ig['Image'](_0x39519f);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x1a1ac5,_0x23e53e,_0x135241,_0x1cc2b9){
this['sheet']=_0x1a1ac5;
this['pivot']={
'x':_0x1a1ac5['width']/0x2,'y':_0x1a1ac5['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x23e53e;
this['sequence']=_0x135241;
this['stop']=!!_0x1cc2b9;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x15bb41){
this['timer']['set'](this['frameTime']*-_0x15bb41-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x38aa88=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x38aa88/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x38aa88%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x4c671c,_0x369b92){
var _0x562bda=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x4c671c>ig['system']['width']||_0x369b92>ig['system']['height']||(0x0>_0x4c671c+_0x562bda||0x0>_0x369b92+_0x562bda)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x4c671c,_0x369b92,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x4c671c+this['pivot']['x']),ig['system']['getDrawPos'](_0x369b92+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'zIndex':0x0,'gravityFactor':0x0,'standing':!0x1,'bounciness':0x0,'minBounceVelocity':0x28,'anims':{

},'animSheet':null,'currentAnim':null,'health':0xa,'type':0x0,'checkAgainst':0x0,'collides':0x0,'_killed':!0x1,'slopeStanding':{
'min':0x2c['toRad'](),'max':0x88['toRad']()
},'init':function(_0x4c4aba,_0x144f94,_0x165c6f){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x4c4aba;
this['pos']['y']=this['last']['y']=_0x144f94;
ig['merge'](this,_0x165c6f);

},'reset':function(_0x26dac7,_0x3082b5,_0x2dceec){
var _0x51ffd2=this['constructor']['prototype'];
this['pos']['x']=_0x26dac7;
this['pos']['y']=_0x3082b5;
this['last']['x']=_0x26dac7;
this['last']['y']=_0x3082b5;
this['vel']['x']=_0x51ffd2['vel']['x'];
this['vel']['y']=_0x51ffd2['vel']['y'];
this['accel']['x']=_0x51ffd2['accel']['x'];
this['accel']['y']=_0x51ffd2['accel']['y'];
this['health']=_0x51ffd2['health'];
this['_killed']=_0x51ffd2['_killed'];
this['standing']=_0x51ffd2['standing'];
this['type']=_0x51ffd2['type'];
this['checkAgainst']=_0x51ffd2['checkAgainst'];
this['collides']=_0x51ffd2['collides'];
ig['merge'](this,_0x2dceec);

},'addAnim':function(_0x228604,_0x26a6d0,_0x2e87a1,_0x1ac6d3){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x228604+'\x20to.';
_0x26a6d0=new ig['Animation'](this['animSheet'],_0x26a6d0,_0x2e87a1,_0x1ac6d3);
this['anims'][_0x228604]=_0x26a6d0;
this['currentAnim']||(this['currentAnim']=_0x26a6d0);
return _0x26a6d0;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x425a6d=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x425a6d);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x4ed19a,_0x360a5e,_0x597c90,_0x4f21a6){
return _0x360a5e?(_0x4ed19a+_0x360a5e*ig['system']['tick'])['limit'](-_0x4f21a6,_0x4f21a6):_0x597c90?(_0x360a5e=_0x597c90*ig['system']['tick'],0x0<_0x4ed19a-_0x360a5e?_0x4ed19a-_0x360a5e:0x0>_0x4ed19a+_0x360a5e?_0x4ed19a+_0x360a5e:0x0):_0x4ed19a['limit'](-_0x4f21a6,_0x4f21a6);

},'handleMovementTrace':function(_0x513af1){
this['standing']=!0x1;
_0x513af1['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x513af1['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x513af1['collision']['slope']){
var _0x3f3c4d=_0x513af1['collision']['slope'];
if(0x0<this['bounciness']){
var _0x1ebf3f=this['vel']['x']*_0x3f3c4d['nx']+this['vel']['y']*_0x3f3c4d['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x3f3c4d['nx']*_0x1ebf3f)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x3f3c4d['ny']*_0x1ebf3f)*this['bounciness'];

}else _0x1ebf3f=(this['vel']['x']*_0x3f3c4d['x']+this['vel']['y']*_0x3f3c4d['y'])/(_0x3f3c4d['x']*_0x3f3c4d['x']+_0x3f3c4d['y']*_0x3f3c4d['y']),this['vel']['x']=_0x3f3c4d['x']*_0x1ebf3f,this['vel']['y']=_0x3f3c4d['y']*_0x1ebf3f,_0x3f3c4d=Math['atan2'](_0x3f3c4d['x'],_0x3f3c4d['y']),_0x3f3c4d>this['slopeStanding']['min']&&_0x3f3c4d<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x513af1['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x2cf4ea){
this['health']-=_0x2cf4ea;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x21edbd){
return!(this['pos']['x']>=_0x21edbd['pos']['x']+_0x21edbd['size']['x']||this['pos']['x']+this['size']['x']<=_0x21edbd['pos']['x']||this['pos']['y']>=_0x21edbd['pos']['y']+_0x21edbd['size']['y']||this['pos']['y']+this['size']['y']<=_0x21edbd['pos']['y']);

},'distanceTo':function(_0x49e483){
var _0x30c5dc=this['pos']['x']+this['size']['x']/0x2-(_0x49e483['pos']['x']+_0x49e483['size']['x']/0x2);
_0x49e483=this['pos']['y']+this['size']['y']/0x2-(_0x49e483['pos']['y']+_0x49e483['size']['y']/0x2);
return Math['sqrt'](_0x30c5dc*_0x30c5dc+_0x49e483*_0x49e483);

},'angleTo':function(_0x3eea22){
return Math['atan2'](_0x3eea22['pos']['y']+_0x3eea22['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x3eea22['pos']['x']+_0x3eea22['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3,'FLOOR':0x4
};
ig['Entity']['checkPair']=function(_0x423d24,_0x4e66e7){
_0x423d24['checkAgainst']&_0x4e66e7['type']&&_0x423d24['check'](_0x4e66e7);
_0x4e66e7['checkAgainst']&_0x423d24['type']&&_0x4e66e7['check'](_0x423d24);
_0x423d24['collides']&&_0x4e66e7['collides']&&_0x423d24['collides']+_0x4e66e7['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x423d24,_0x4e66e7);

};
ig['Entity']['solveCollision']=function(_0x4d2aa9,_0x5dd471){
var _0x968f7f=null;
if(_0x4d2aa9['collides']==ig['Entity']['COLLIDES']['LITE']||_0x5dd471['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x968f7f=_0x4d2aa9;
else if(_0x5dd471['collides']==ig['Entity']['COLLIDES']['LITE']||_0x4d2aa9['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x968f7f=_0x5dd471;
_0x4d2aa9['last']['x']+_0x4d2aa9['size']['x']>_0x5dd471['last']['x']&&_0x4d2aa9['last']['x']<_0x5dd471['last']['x']+_0x5dd471['size']['x']?(_0x4d2aa9['last']['y']<_0x5dd471['last']['y']?ig['Entity']['seperateOnYAxis'](_0x4d2aa9,_0x5dd471,_0x968f7f):ig['Entity']['seperateOnYAxis'](_0x5dd471,_0x4d2aa9,_0x968f7f),_0x4d2aa9['collideWith'](_0x5dd471,'y'),_0x5dd471['collideWith'](_0x4d2aa9,'y')):_0x4d2aa9['last']['y']+_0x4d2aa9['size']['y']>_0x5dd471['last']['y']&&_0x4d2aa9['last']['y']<_0x5dd471['last']['y']+_0x5dd471['size']['y']&&(_0x4d2aa9['last']['x']<_0x5dd471['last']['x']?ig['Entity']['seperateOnXAxis'](_0x4d2aa9,_0x5dd471,_0x968f7f):ig['Entity']['seperateOnXAxis'](_0x5dd471,_0x4d2aa9,_0x968f7f),_0x4d2aa9['collideWith'](_0x5dd471,'x'),_0x5dd471['collideWith'](_0x4d2aa9,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x3990c4,_0x2dce1f,_0x585885){
var _0x567298=_0x3990c4['pos']['x']+_0x3990c4['size']['x']-_0x2dce1f['pos']['x'];
_0x585885?(_0x585885['vel']['x']=-_0x585885['vel']['x']*_0x585885['bounciness']+(_0x3990c4===_0x585885?_0x2dce1f:_0x3990c4)['vel']['x'],_0x2dce1f=ig['game']['collisionMap']['trace'](_0x585885['pos']['x'],_0x585885['pos']['y'],_0x585885==_0x3990c4?-_0x567298:_0x567298,0x0,_0x585885['size']['x'],_0x585885['size']['y']),_0x585885['pos']['x']=_0x2dce1f['pos']['x']):(_0x585885=(_0x3990c4['vel']['x']-_0x2dce1f['vel']['x'])/0x2,_0x3990c4['vel']['x']=-_0x585885,_0x2dce1f['vel']['x']=_0x585885,_0x585885=ig['game']['collisionMap']['trace'](_0x3990c4['pos']['x'],_0x3990c4['pos']['y'],-_0x567298/0x2,0x0,_0x3990c4['size']['x'],_0x3990c4['size']['y']),_0x3990c4['pos']['x']=Math['floor'](_0x585885['pos']['x']),_0x3990c4=ig['game']['collisionMap']['trace'](_0x2dce1f['pos']['x'],_0x2dce1f['pos']['y'],_0x567298/0x2,0x0,_0x2dce1f['size']['x'],_0x2dce1f['size']['y']),_0x2dce1f['pos']['x']=Math['ceil'](_0x3990c4['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x58bf12,_0x1f6ae9,_0x225a4a){
var _0x493c01=_0x58bf12['pos']['y']+_0x58bf12['size']['y']-_0x1f6ae9['pos']['y'];
if(_0x225a4a){
_0x1f6ae9=_0x58bf12===_0x225a4a?_0x1f6ae9:_0x58bf12;
_0x225a4a['vel']['y']=-_0x225a4a['vel']['y']*_0x225a4a['bounciness']+_0x1f6ae9['vel']['y'];
var _0x30a8ec=0x0;
_0x225a4a==_0x58bf12&&Math['abs'](_0x225a4a['vel']['y']-_0x1f6ae9['vel']['y'])<_0x225a4a['minBounceVelocity']&&(_0x225a4a['standing']=!0x0,_0x30a8ec=_0x1f6ae9['vel']['x']*ig['system']['tick']);
_0x58bf12=ig['game']['collisionMap']['trace'](_0x225a4a['pos']['x'],_0x225a4a['pos']['y'],_0x30a8ec,_0x225a4a==_0x58bf12?-_0x493c01:_0x493c01,_0x225a4a['size']['x'],_0x225a4a['size']['y']);
_0x225a4a['pos']['y']=_0x58bf12['pos']['y'];
_0x225a4a['pos']['x']=_0x58bf12['pos']['x'];

}else ig['game']['gravity']&&(_0x1f6ae9['standing']||0x0<_0x58bf12['vel']['y'])?(_0x225a4a=ig['game']['collisionMap']['trace'](_0x58bf12['pos']['x'],_0x58bf12['pos']['y'],0x0,-(_0x58bf12['pos']['y']+_0x58bf12['size']['y']-_0x1f6ae9['pos']['y']),_0x58bf12['size']['x'],_0x58bf12['size']['y']),_0x58bf12['pos']['y']=_0x225a4a['pos']['y'],0x0<_0x58bf12['bounciness']&&_0x58bf12['vel']['y']>_0x58bf12['minBounceVelocity']?_0x58bf12['vel']['y']*=-_0x58bf12['bounciness']:(_0x58bf12['standing']=!0x0,_0x58bf12['vel']['y']=0x0)):(_0x225a4a=(_0x58bf12['vel']['y']-_0x1f6ae9['vel']['y'])/0x2,_0x58bf12['vel']['y']=-_0x225a4a,_0x1f6ae9['vel']['y']=_0x225a4a,_0x30a8ec=_0x1f6ae9['vel']['x']*ig['system']['tick'],_0x225a4a=ig['game']['collisionMap']['trace'](_0x58bf12['pos']['x'],_0x58bf12['pos']['y'],_0x30a8ec,-_0x493c01/0x2,_0x58bf12['size']['x'],_0x58bf12['size']['y']),_0x58bf12['pos']['y']=_0x225a4a['pos']['y'],_0x58bf12=ig['game']['collisionMap']['trace'](_0x1f6ae9['pos']['x'],_0x1f6ae9['pos']['y'],0x0,_0x493c01/0x2,_0x1f6ae9['size']['x'],_0x1f6ae9['size']['y']),_0x1f6ae9['pos']['y']=_0x58bf12['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x29c73d,_0x44f3da){
this['tilesize']=_0x29c73d;
this['data']=_0x44f3da;
this['height']=_0x44f3da['length'];
this['width']=_0x44f3da[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0xc73646,_0x382c06){
var _0x4a68c1=Math['floor'](_0xc73646/this['tilesize']),_0x1a04dd=Math['floor'](_0x382c06/this['tilesize']);
return 0x0<=_0x4a68c1&&_0x4a68c1<this['width']&&0x0<=_0x1a04dd&&_0x1a04dd<this['height']?this['data'][_0x1a04dd][_0x4a68c1]:0x0;

},'setTile':function(_0x2511d0,_0x59eb77,_0x5102d8){
_0x2511d0=Math['floor'](_0x2511d0/this['tilesize']);
_0x59eb77=Math['floor'](_0x59eb77/this['tilesize']);
0x0<=_0x2511d0&&_0x2511d0<this['width']&&0x0<=_0x59eb77&&_0x59eb77<this['height']&&(this['data'][_0x59eb77][_0x2511d0]=_0x5102d8);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x2be255,_0x1cbacc,_0x5af71f){
this['parent'](_0x2be255,_0x1cbacc);
this['tiledef']=_0x5af71f||ig['CollisionMap']['defaultTileDef'];
for(var _0x363cef in this['tiledef'])_0x363cef|0x0>this['lastSlope']&&(this['lastSlope']=_0x363cef|0x0);

},'trace':function(_0x2d3212,_0x2036e8,_0xc536cc,_0x3a56cc,_0x3b546d,_0x170e3d){
var _0x3bf3b3={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x2d3212,'y':_0x2036e8
},'tile':{
'x':0x0,'y':0x0
}
},_0x458251=Math['ceil'](Math['max'](Math['abs'](_0xc536cc),Math['abs'](_0x3a56cc))/this['tilesize']);
if(0x1<_0x458251)for(var _0x43eae4=_0xc536cc/_0x458251,_0x367cc6=_0x3a56cc/_0x458251,_0xd119dd=0x0;
_0xd119dd<_0x458251&&(_0x43eae4||_0x367cc6)&&!(this['_traceStep'](_0x3bf3b3,_0x2d3212,_0x2036e8,_0x43eae4,_0x367cc6,_0x3b546d,_0x170e3d,_0xc536cc,_0x3a56cc,_0xd119dd),_0x2d3212=_0x3bf3b3['pos']['x'],_0x2036e8=_0x3bf3b3['pos']['y'],_0x3bf3b3['collision']['x']&&(_0xc536cc=_0x43eae4=0x0),_0x3bf3b3['collision']['y']&&(_0x3a56cc=_0x367cc6=0x0),_0x3bf3b3['collision']['slope']);
_0xd119dd++);
else this['_traceStep'](_0x3bf3b3,_0x2d3212,_0x2036e8,_0xc536cc,_0x3a56cc,_0x3b546d,_0x170e3d,_0xc536cc,_0x3a56cc,0x0);
return _0x3bf3b3;

},'_traceStep':function(_0x270fb0,_0x181d88,_0x185a9d,_0x172452,_0x5bb1e8,_0x413f84,_0x41b9aa,_0x4e6d04,_0x45e0a0,_0x1f7eba){
_0x270fb0['pos']['x']+=_0x172452;
_0x270fb0['pos']['y']+=_0x5bb1e8;
var _0x963131=0x0;
if(_0x172452){
var _0x5c6e39=0x0<_0x172452?_0x413f84:0x0,_0x7cce78=0x0>_0x172452?this['tilesize']:0x0,_0x963131=Math['max'](Math['floor'](_0x185a9d/this['tilesize']),0x0),_0x1127e1=Math['min'](Math['ceil']((_0x185a9d+_0x41b9aa)/this['tilesize']),this['height']);
_0x172452=Math['floor']((_0x270fb0['pos']['x']+_0x5c6e39)/this['tilesize']);
var _0x3dff88=Math['floor']((_0x181d88+_0x5c6e39)/this['tilesize']);
if(0x0<_0x1f7eba||_0x172452==_0x3dff88||0x0>_0x3dff88||_0x3dff88>=this['width'])_0x3dff88=-0x1;
if(0x0<=_0x172452&&_0x172452<this['width'])for(var _0x80f8f0=_0x963131;
_0x80f8f0<_0x1127e1&&!(-0x1!=_0x3dff88&&(_0x963131=this['data'][_0x80f8f0][_0x3dff88],0x1<_0x963131&&_0x963131<=this['lastSlope']&&this['_checkTileDef'](_0x270fb0,_0x963131,_0x181d88,_0x185a9d,_0x4e6d04,_0x45e0a0,_0x413f84,_0x41b9aa,_0x3dff88,_0x80f8f0)));
_0x80f8f0++)if(_0x963131=this['data'][_0x80f8f0][_0x172452],0x1==_0x963131||_0x963131>this['lastSlope']||0x1<_0x963131&&this['_checkTileDef'](_0x270fb0,_0x963131,_0x181d88,_0x185a9d,_0x4e6d04,_0x45e0a0,_0x413f84,_0x41b9aa,_0x172452,_0x80f8f0)){
if(0x1<_0x963131&&_0x963131<=this['lastSlope']&&_0x270fb0['collision']['slope'])break;
_0x270fb0['collision']['x']=!0x0;
_0x270fb0['tile']['x']=_0x963131;
_0x181d88=_0x270fb0['pos']['x']=_0x172452*this['tilesize']-_0x5c6e39+_0x7cce78;
_0x4e6d04=0x0;
break;

}
}if(_0x5bb1e8){
_0x5c6e39=0x0<_0x5bb1e8?_0x41b9aa:0x0;
_0x5bb1e8=0x0>_0x5bb1e8?this['tilesize']:0x0;
_0x963131=Math['max'](Math['floor'](_0x270fb0['pos']['x']/this['tilesize']),0x0);
_0x7cce78=Math['min'](Math['ceil']((_0x270fb0['pos']['x']+_0x413f84)/this['tilesize']),this['width']);
_0x80f8f0=Math['floor']((_0x270fb0['pos']['y']+_0x5c6e39)/this['tilesize']);
_0x1127e1=Math['floor']((_0x185a9d+_0x5c6e39)/this['tilesize']);
if(0x0<_0x1f7eba||_0x80f8f0==_0x1127e1||0x0>_0x1127e1||_0x1127e1>=this['height'])_0x1127e1=-0x1;
if(0x0<=_0x80f8f0&&_0x80f8f0<this['height'])for(_0x172452=_0x963131;
_0x172452<_0x7cce78&&!(-0x1!=_0x1127e1&&(_0x963131=this['data'][_0x1127e1][_0x172452],0x1<_0x963131&&_0x963131<=this['lastSlope']&&this['_checkTileDef'](_0x270fb0,_0x963131,_0x181d88,_0x185a9d,_0x4e6d04,_0x45e0a0,_0x413f84,_0x41b9aa,_0x172452,_0x1127e1)));
_0x172452++)if(_0x963131=this['data'][_0x80f8f0][_0x172452],0x1==_0x963131||_0x963131>this['lastSlope']||0x1<_0x963131&&this['_checkTileDef'](_0x270fb0,_0x963131,_0x181d88,_0x185a9d,_0x4e6d04,_0x45e0a0,_0x413f84,_0x41b9aa,_0x172452,_0x80f8f0)){
if(0x1<_0x963131&&_0x963131<=this['lastSlope']&&_0x270fb0['collision']['slope'])break;
_0x270fb0['collision']['y']=!0x0;
_0x270fb0['tile']['y']=_0x963131;
_0x270fb0['pos']['y']=_0x80f8f0*this['tilesize']-_0x5c6e39+_0x5bb1e8;
break;

}
}
},'_checkTileDef':function(_0x193fee,_0x2d7261,_0x51a056,_0x3f4ccf,_0x1128f9,_0x20335d,_0x9649c2,_0x50ac1b,_0x3b782f,_0xe436bd){
var _0x550d0c=this['tiledef'][_0x2d7261];
if(!_0x550d0c)return!0x1;
_0x2d7261=(_0x550d0c[0x2]-_0x550d0c[0x0])*this['tilesize'];
var _0x3a5dfe=(_0x550d0c[0x3]-_0x550d0c[0x1])*this['tilesize'],_0x58e7f6=_0x550d0c[0x4];
_0x9649c2=_0x51a056+_0x1128f9+(0x0>_0x3a5dfe?_0x9649c2:0x0)-(_0x3b782f+_0x550d0c[0x0])*this['tilesize'];
_0x50ac1b=_0x3f4ccf+_0x20335d+(0x0<_0x2d7261?_0x50ac1b:0x0)-(_0xe436bd+_0x550d0c[0x1])*this['tilesize'];
if(0x0<_0x2d7261*_0x50ac1b-_0x3a5dfe*_0x9649c2){
if(0x0>_0x1128f9*-_0x3a5dfe+_0x20335d*_0x2d7261)return _0x58e7f6;
_0x3b782f=Math['sqrt'](_0x2d7261*_0x2d7261+_0x3a5dfe*_0x3a5dfe);
_0xe436bd=_0x3a5dfe/_0x3b782f;
_0x3b782f=-_0x2d7261/_0x3b782f;
var _0x1d7e59=_0x9649c2*_0xe436bd+_0x50ac1b*_0x3b782f,_0x550d0c=_0xe436bd*_0x1d7e59,_0x1d7e59=_0x3b782f*_0x1d7e59;
if(_0x550d0c*_0x550d0c+_0x1d7e59*_0x1d7e59>=_0x1128f9*_0x1128f9+_0x20335d*_0x20335d)return _0x58e7f6||0.5>_0x2d7261*(_0x50ac1b-_0x20335d)-_0x3a5dfe*(_0x9649c2-_0x1128f9);
_0x193fee['pos']['x']=_0x51a056+_0x1128f9-_0x550d0c;
_0x193fee['pos']['y']=_0x3f4ccf+_0x20335d-_0x1d7e59;
_0x193fee['collision']['slope']={
'x':_0x2d7261,'y':_0x3a5dfe,'nx':_0xe436bd,'ny':_0x3b782f
};
return!0x0;

}return!0x1;

}
});
var _0xde9e85=0x1/0x3,_0x1eb4da=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x1eb4da,!0x0],6:[0x0,_0x1eb4da,0x1,_0xde9e85,!0x0],7:[0x0,_0xde9e85,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x1eb4da,0x1,0x1,0x0,!0x0],43:[_0xde9e85,0x1,_0x1eb4da,0x0,!0x0],54:[0x0,0x1,_0xde9e85,0x0,!0x0],27:[0x0,0x0,0x1,_0xde9e85,!0x0],28:[0x0,_0xde9e85,0x1,_0x1eb4da,!0x0],29:[0x0,_0x1eb4da,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0xde9e85,0x1,!0x0],44:[_0xde9e85,0x0,_0x1eb4da,0x1,!0x0],55:[_0x1eb4da,0x0,0x1,0x1,!0x0],16:[0x1,_0xde9e85,0x0,0x0,!0x0],17:[0x1,_0x1eb4da,0x0,_0xde9e85,!0x0],18:[0x1,0x1,0x0,_0x1eb4da,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0xde9e85,0x1,0x0,0x0,!0x0],41:[_0x1eb4da,0x1,_0xde9e85,0x0,!0x0],52:[0x1,0x1,_0x1eb4da,0x0,!0x0],38:[0x1,_0x1eb4da,0x0,0x1,!0x0],39:[0x1,_0xde9e85,0x0,_0x1eb4da,!0x0],40:[0x1,0x0,0x0,_0xde9e85,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x1eb4da,0x1,!0x0],42:[_0x1eb4da,0x0,_0xde9e85,0x1,!0x0],53:[_0xde9e85,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x1df93c,_0x2313ad,_0x49e79a,_0xa4787b){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x1df93c+_0x49e79a,'y':_0x2313ad+_0xa4787b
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

},'init':function(_0x17bb36,_0x98ef91,_0x5489ff){
this['parent'](_0x17bb36,_0x98ef91);
this['setTileset'](_0x5489ff);

},'setTileset':function(_0x4d39c7){
this['tilesetName']=_0x4d39c7 instanceof ig['Image']?_0x4d39c7['path']:_0x4d39c7;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x5b73a3,_0x28c808){
this['scroll']['x']=_0x5b73a3/this['distance'];
this['scroll']['y']=_0x28c808/this['distance'];

},'preRenderMapToChunks':function(){
var _0x4921ec=this['width']*this['tilesize']*ig['system']['scale'],_0x6c3c32=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x4921ec,_0x6c3c32),this['chunkSize']);
var _0x319524=Math['ceil'](_0x4921ec/this['chunkSize']),_0x58242b=Math['ceil'](_0x6c3c32/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x2d3f8b=0x0;
_0x2d3f8b<_0x58242b;
_0x2d3f8b++){
this['preRenderedChunks'][_0x2d3f8b]=[];
for(var _0x179f0e=0x0;
_0x179f0e<_0x319524;
_0x179f0e++)this['preRenderedChunks'][_0x2d3f8b][_0x179f0e]=this['preRenderChunk'](_0x179f0e,_0x2d3f8b,_0x179f0e==_0x319524-0x1?_0x4921ec-_0x179f0e*this['chunkSize']:this['chunkSize'],_0x2d3f8b==_0x58242b-0x1?_0x6c3c32-_0x2d3f8b*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x2fcf56,_0x2aa783,_0x26b39c,_0x3f682a){
var _0x2a618c=_0x26b39c/this['tilesize']/ ig['system']['scale']+0x1,_0x421682=_0x3f682a/this['tilesize']/ ig['system']['scale']+0x1,_0x5ace6f=_0x2fcf56*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x42343c=_0x2aa783*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x2fcf56=Math['floor'](_0x2fcf56*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x2aa783=Math['floor'](_0x2aa783*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x2d1d1c=ig['$new']('canvas');
_0x2d1d1c['width']=_0x26b39c;
_0x2d1d1c['height']=_0x3f682a;
_0x2d1d1c['retinaResolutionEnabled']=!0x1;
_0x3f682a=_0x2d1d1c['getContext']('2d');
ig['System']['scaleMode'](_0x2d1d1c,_0x3f682a);
_0x26b39c=ig['system']['context'];
ig['system']['context']=_0x3f682a;
for(_0x3f682a=0x0;
_0x3f682a<_0x2a618c;
_0x3f682a++)for(var _0x5760b9=0x0;
_0x5760b9<_0x421682;
_0x5760b9++)if(_0x3f682a+_0x2fcf56<this['width']&&_0x5760b9+_0x2aa783<this['height']){
var _0x347389=this['data'][_0x5760b9+_0x2aa783][_0x3f682a+_0x2fcf56];
_0x347389&&this['tiles']['drawTile'](_0x3f682a*this['tilesize']-_0x5ace6f,_0x5760b9*this['tilesize']-_0x42343c,_0x347389-0x1,this['tilesize']);

}ig['system']['context']=_0x26b39c;
return _0x2d1d1c;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x5891ed=ig['system']['getDrawPos'](this['scroll']['x']),_0x4f9277=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x5e985c=this['width']*this['tilesize']*ig['system']['scale'],_0x5891ed=(_0x5891ed%_0x5e985c+_0x5e985c)%_0x5e985c,_0x5e985c=this['height']*this['tilesize']*ig['system']['scale'],_0x4f9277=(_0x4f9277%_0x5e985c+_0x5e985c)%_0x5e985c;
var _0x5e985c=Math['max'](Math['floor'](_0x5891ed/this['chunkSize']),0x0),_0x1ace39=Math['max'](Math['floor'](_0x4f9277/this['chunkSize']),0x0),_0x1e4979=Math['ceil']((_0x5891ed+ig['system']['realWidth'])/this['chunkSize']),_0x40238b=Math['ceil']((_0x4f9277+ig['system']['realHeight'])/this['chunkSize']),_0x8fbd87=this['preRenderedChunks'][0x0]['length'],_0x4afd78=this['preRenderedChunks']['length'];
this['repeat']||(_0x1e4979=Math['min'](_0x1e4979,_0x8fbd87),_0x40238b=Math['min'](_0x40238b,_0x4afd78));
for(var _0x6e56ce=0x0;
_0x1ace39<_0x40238b;
_0x1ace39++){
for(var _0x29055f=0x0,_0x55acb3=_0x5e985c;
_0x55acb3<_0x1e4979;
_0x55acb3++){
var _0x39da11=this['preRenderedChunks'][_0x1ace39%_0x4afd78][_0x55acb3%_0x8fbd87],_0x560440=-_0x5891ed+_0x55acb3*this['chunkSize']-_0x29055f,_0x2e1587=-_0x4f9277+_0x1ace39*this['chunkSize']-_0x6e56ce;
ig['system']['context']['drawImage'](_0x39da11,_0x560440,_0x2e1587);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x560440,_0x2e1587,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x39da11['width']<this['chunkSize']&&_0x560440+_0x39da11['width']<ig['system']['realWidth']&&(_0x29055f+=this['chunkSize']-_0x39da11['width'],_0x1e4979++);

}this['repeat']&&_0x39da11['height']<this['chunkSize']&&_0x2e1587+_0x39da11['height']<ig['system']['realHeight']&&(_0x6e56ce+=this['chunkSize']-_0x39da11['height'],_0x40238b++);

}
},'drawTiled':function(){
for(var _0x62d0d=0x0,_0x196bcd=null,_0x20c502=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x2c4e55=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x4f12d2=this['scroll']['x']%this['tilesize'],_0x58eae3=this['scroll']['y']%this['tilesize'],_0xadb729=-_0x4f12d2-this['tilesize'],_0x4f12d2=ig['system']['width']+this['tilesize']-_0x4f12d2,_0x3be69d=ig['system']['height']+this['tilesize']-_0x58eae3,_0x3b4b7e=-0x1,_0x58eae3=-_0x58eae3-this['tilesize'];
_0x58eae3<_0x3be69d;
_0x3b4b7e++,_0x58eae3+=this['tilesize']){
var _0x26a9f5=_0x3b4b7e+_0x2c4e55;
if(_0x26a9f5>=this['height']||0x0>_0x26a9f5){
if(!this['repeat'])continue;
_0x26a9f5=(_0x26a9f5%this['height']+this['height'])%this['height'];

}for(var _0x3444f4=-0x1,_0x38ba3d=_0xadb729;
_0x38ba3d<_0x4f12d2;
_0x3444f4++,_0x38ba3d+=this['tilesize']){
_0x62d0d=_0x3444f4+_0x20c502;
if(_0x62d0d>=this['width']||0x0>_0x62d0d){
if(!this['repeat'])continue;
_0x62d0d=(_0x62d0d%this['width']+this['width'])%this['width'];

}if(_0x62d0d=this['data'][_0x26a9f5][_0x62d0d])(_0x196bcd=this['anims'][_0x62d0d-0x1])?_0x196bcd['draw'](_0x38ba3d,_0x58eae3):this['tiles']['drawTile'](_0x38ba3d,_0x58eae3,_0x62d0d-0x1,this['tilesize']);

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('impact.game')['requires']('impact.impact','impact.entity','impact.collision-map','impact.background-map')['defines'](function(){
ig['Game']=ig['Class']['extend']({
'clearColor':'#000000','gravity':0x64,'screen':{
'x':0x0,'y':0x0
},'_rscreen':{
'x':0x0,'y':0x0
},'entities':[],'namedEntities':{

},'collisionMap':ig['CollisionMap']['staticNoCollision'],'backgroundMaps':[],'backgroundAnims':{

},'autoSort':!0x1,'sortBy':null,'cellSize':0x40,'_deferredKill':[],'_levelToLoad':null,'_doSortEntities':!0x1,'staticInstantiate':function(){
this['sortBy']=this['sortBy']||ig['Game']['SORT']['Z_INDEX_AND_POS_Y'];
ig['game']=this;
return null;

},'loadLevel':function(_0xb3133c){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x2b50f1=0x0;
_0x2b50f1<_0xb3133c['entities']['length'];
_0x2b50f1++){
var _0x3e222d=_0xb3133c['entities'][_0x2b50f1];
this['spawnEntity'](_0x3e222d['type'],_0x3e222d['x'],_0x3e222d['y'],_0x3e222d['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x2b50f1=0x0;
_0x2b50f1<_0xb3133c['layer']['length'];
_0x2b50f1++)if(_0x3e222d=_0xb3133c['layer'][_0x2b50f1],'collision'==_0x3e222d['name'])this['collisionMap']=new ig['CollisionMap'](_0x3e222d['tilesize'],_0x3e222d['data']);
else{
var _0x1e1686=new ig['BackgroundMap'](_0x3e222d['tilesize'],_0x3e222d['data'],_0x3e222d['tilesetName']);
_0x1e1686['anims']=this['backgroundAnims'][_0x3e222d['tilesetName']]||{

};
_0x1e1686['repeat']=_0x3e222d['repeat'];
_0x1e1686['distance']=_0x3e222d['distance'];
_0x1e1686['foreground']=!!_0x3e222d['foreground'];
_0x1e1686['preRender']=!!_0x3e222d['preRender'];
_0x1e1686['name']=_0x3e222d['name'];
this['backgroundMaps']['push'](_0x1e1686);

}for(_0x2b50f1=0x0;
_0x2b50f1<this['entities']['length'];
_0x2b50f1++)this['entities'][_0x2b50f1]['ready']();

},'loadLevelDeferred':function(_0x45758d){
this['_levelToLoad']=_0x45758d;

},'getMapByName':function(_0x6d8b90){
if('collision'==_0x6d8b90)return this['collisionMap'];
for(var _0x3bd11a=0x0;
_0x3bd11a<this['backgroundMaps']['length'];
_0x3bd11a++)if(this['backgroundMaps'][_0x3bd11a]['name']==_0x6d8b90)return this['backgroundMaps'][_0x3bd11a];
return null;

},'getEntityByName':function(_0x203288){
return this['namedEntities'][_0x203288];

},'checkEntityType':function(_0x5f113a,_0x3b025b){
var _0x1e704f='string'===typeof _0x3b025b?ig['global'][_0x3b025b]:_0x3b025b;
return _0x5f113a&&_0x5f113a instanceof _0x1e704f&&!_0x5f113a['_killed']?!0x0:!0x1;

},'getEntitiesByType':function(_0x223c28){
_0x223c28='string'===typeof _0x223c28?ig['global'][_0x223c28]:_0x223c28;
for(var _0x210d97=[],_0x5f0d98=0x0;
_0x5f0d98<this['entities']['length'];
_0x5f0d98++){
var _0x104b01=this['entities'][_0x5f0d98];
_0x104b01 instanceof _0x223c28&&!_0x104b01['_killed']&&_0x210d97['push'](_0x104b01);

}return _0x210d97;

},'spawnEntity':function(_0x4c21ef,_0xcec28f,_0x1a53ca,_0x514d8e){
var _0x1edefe='string'===typeof _0x4c21ef?ig['global'][_0x4c21ef]:_0x4c21ef;
if(!_0x1edefe)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x4c21ef;
_0x4c21ef=new _0x1edefe(_0xcec28f,_0x1a53ca,_0x514d8e||{

});
this['entities']['push'](_0x4c21ef);
_0x4c21ef['name']&&(this['namedEntities'][_0x4c21ef['name']]=_0x4c21ef);
return _0x4c21ef;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0xf77e38){
_0xf77e38['name']&&delete this['namedEntities'][_0xf77e38['name']];
_0xf77e38['_killed']=!0x0;
_0xf77e38['type']=ig['Entity']['TYPE']['NONE'];
_0xf77e38['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0xf77e38['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0xf77e38);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x340c41=0x0;
_0x340c41<this['_deferredKill']['length'];
_0x340c41++)this['_deferredKill'][_0x340c41]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x340c41]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x5f342c in this['backgroundAnims']){
var _0x340c41=this['backgroundAnims'][_0x5f342c],_0x39aeba;
for(_0x39aeba in _0x340c41)_0x340c41[_0x39aeba]['update']();

}
},'updateEntities':function(){
for(var _0x390d2=0x0;
_0x390d2<this['entities']['length'];
_0x390d2++){
var _0x2797cb=this['entities'][_0x390d2];
_0x2797cb['_killed']||_0x2797cb['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x495c0b;
for(_0x495c0b=0x0;
_0x495c0b<this['backgroundMaps']['length'];
_0x495c0b++){
var _0x2466c0=this['backgroundMaps'][_0x495c0b];
if(_0x2466c0['foreground'])break;
_0x2466c0['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x2466c0['draw']();

}this['drawEntities']();
for(_0x495c0b;
_0x495c0b<this['backgroundMaps']['length'];
_0x495c0b++)_0x2466c0=this['backgroundMaps'][_0x495c0b],_0x2466c0['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x2466c0['draw']();

},'drawEntities':function(){
for(var _0x3c48b5=0x0;
_0x3c48b5<this['entities']['length'];
_0x3c48b5++)this['entities'][_0x3c48b5]['draw']();

},'checkEntities':function(){
for(var _0xe0e743={

},_0xef22e1=0x0;
_0xef22e1<this['entities']['length'];
_0xef22e1++){
var _0x4cd778=this['entities'][_0xef22e1];
if(!(_0x4cd778['type']==ig['Entity']['TYPE']['NONE']&&_0x4cd778['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x4cd778['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x47db5f={

},_0x5e95d2=Math['floor'](_0x4cd778['pos']['y']/this['cellSize']),_0x17b95a=Math['floor']((_0x4cd778['pos']['x']+_0x4cd778['size']['x'])/this['cellSize'])+0x1,_0x15f686=Math['floor']((_0x4cd778['pos']['y']+_0x4cd778['size']['y'])/this['cellSize'])+0x1,_0x120c00=Math['floor'](_0x4cd778['pos']['x']/this['cellSize']);
_0x120c00<_0x17b95a;
_0x120c00++)for(var _0x36e60a=_0x5e95d2;
_0x36e60a<_0x15f686;
_0x36e60a++)if(_0xe0e743[_0x120c00])if(_0xe0e743[_0x120c00][_0x36e60a]){
for(var _0x4e3dd0=_0xe0e743[_0x120c00][_0x36e60a],_0x8b56ce=0x0;
_0x8b56ce<_0x4e3dd0['length'];
_0x8b56ce++)_0x4cd778['touches'](_0x4e3dd0[_0x8b56ce])&&!_0x47db5f[_0x4e3dd0[_0x8b56ce]['id']]&&(_0x47db5f[_0x4e3dd0[_0x8b56ce]['id']]=!0x0,ig['Entity']['checkPair'](_0x4cd778,_0x4e3dd0[_0x8b56ce]));
_0x4e3dd0['push'](_0x4cd778);

}else _0xe0e743[_0x120c00][_0x36e60a]=[_0x4cd778];
else _0xe0e743[_0x120c00]={

},_0xe0e743[_0x120c00][_0x36e60a]=[_0x4cd778];

}
},'random':function(_0x1731fa,_0x29599e){
return Math['round'](Math['random']()*(_0x29599e-_0x1731fa))+_0x1731fa;

},'randomFloat':function(_0x107aa9,_0x576533,_0x35f602){
_0x35f602=Math['pow'](0xa,_0x35f602||0x4);
return Math['round']((Math['random']()*(_0x576533-_0x107aa9)+_0x107aa9)*_0x35f602)/_0x35f602;

},'randomExcept':function(_0xdb0c6b,_0x3c6112,_0x35f227){
var _0x113ad6=Math['round'](Math['random']()*(_0x3c6112-_0xdb0c6b))+_0xdb0c6b;
return _0x113ad6==_0x35f227?this['randomExcept'](_0xdb0c6b,_0x3c6112,_0x35f227):_0x113ad6;

},'checkValidRange':function(_0x1b4a39,_0x30dcb8,_0x542768){
return _0x30dcb8<=_0x1b4a39&&_0x1b4a39<=_0x542768;

},'isEmptyArray':function(_0x22ffd9){
return!('undefined'!=typeof _0x22ffd9&&null!=_0x22ffd9&&null!=_0x22ffd9['length']&&0x0<_0x22ffd9['length']);

}
});
ig['DIRECTION']={
'LEFT':0x4,'RIGHT':0x8,'TOP':0x10,'BOT':0x20,'CENTER':0x40
};
ig['Game']['SORT']={
'Z_INDEX':function(_0x5abd8e,_0x1d9959){
return _0x5abd8e['zIndex']-_0x1d9959['zIndex'];

},'POS_X':function(_0x29b3c4,_0x47dffe){
return _0x29b3c4['pos']['x']+_0x29b3c4['size']['x']-(_0x47dffe['pos']['x']+_0x47dffe['size']['x']);

},'POS_Y':function(_0x3b6c84,_0x4119d8){
return _0x3b6c84['pos']['y']+_0x3b6c84['size']['y']-(_0x4119d8['pos']['y']+_0x4119d8['size']['y']);

},'Z_INDEX_AND_POS_Y':function(_0x5e6026,_0x4f2bd2){
return _0x5e6026['zIndex']==_0x4f2bd2['zIndex']?_0x5e6026['pos']['y']+_0x5e6026['size']['y']-(_0x4f2bd2['pos']['y']+_0x4f2bd2['size']['y']):_0x5e6026['zIndex']-_0x4f2bd2['zIndex'];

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
'CRISP':function(_0x119c5f,_0x2eb188){
_0x2eb188['imageSmoothingEnabled']=_0x2eb188['msImageSmoothingEnabled']=_0x2eb188['mozImageSmoothingEnabled']=_0x2eb188['oImageSmoothingEnabled']=!0x1;
_0x119c5f['style']['imageRendering']='-moz-crisp-edges';
_0x119c5f['style']['imageRendering']='-o-crisp-edges';
_0x119c5f['style']['imageRendering']='-webkit-optimize-contrast';
_0x119c5f['style']['imageRendering']='crisp-edges';
_0x119c5f['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x2f41ee,_0x1325b6){
_0x1325b6['imageSmoothingEnabled']=_0x1325b6['msImageSmoothingEnabled']=_0x1325b6['mozImageSmoothingEnabled']=_0x1325b6['oImageSmoothingEnabled']=!0x0;
_0x2f41ee['style']['imageRendering']='';
_0x2f41ee['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x52276c=!0x1;
try{
_0x52276c=window['self']!==window['top'],!0x1===_0x52276c&&(_0x52276c=0x0<window['frames']['length']);

}catch(_0x59794a){
_0x52276c=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x3293d0){
var _0x5c216d=_0x3293d0['target']['tagName'];
if(!('INPUT'==_0x5c216d||'TEXTAREA'==_0x5c216d))if(_0x5c216d='keydown'==_0x3293d0['type']?_0x3293d0['keyCode']:0x2==_0x3293d0['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x52276c&&0x0>_0x5c216d&&window['focus'](),('touchstart'==_0x3293d0['type']||'mousedown'==_0x3293d0['type'])&&this['mousemove'](_0x3293d0),_0x5c216d=this['bindings'][_0x5c216d])this['actions'][_0x5c216d]=!0x0,this['locks'][_0x5c216d]||(this['presses'][_0x5c216d]=!0x0,this['locks'][_0x5c216d]=!0x0),_0x3293d0['stopPropagation'](),_0x3293d0['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x244bb7){
var _0x4703e1=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x4b7e6b={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4b7e6b=ig['system']['canvas']['getBoundingClientRect']());
_0x244bb7=_0x244bb7['touches']?_0x244bb7['touches'][0x0]:_0x244bb7;
this['mouse']['x']=(_0x244bb7['clientX']-_0x4b7e6b['left'])/_0x4703e1;
this['mouse']['y']=(_0x244bb7['clientY']-_0x4b7e6b['top'])/_0x4703e1;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2faa9e){

}
},'keyup':function(_0x9837d1){
var _0x56f99b=_0x9837d1['target']['tagName'];
if(!('INPUT'==_0x56f99b||'TEXTAREA'==_0x56f99b))if(_0x56f99b=this['bindings']['keyup'==_0x9837d1['type']?_0x9837d1['keyCode']:0x2==_0x9837d1['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x56f99b]=!0x0;
_0x9837d1['stopPropagation']();
_0x9837d1['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xff979d){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'gothic','source':'media/fonts/gothic'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x5bdd80=document['createElement']('style');
_0x5bdd80['type']='text/css';
for(var _0x452388='',_0x555413=0x0;
_0x555413<this['fonts']['length'];
_0x555413++)var _0x2dffef=this['fonts'][_0x555413],_0x452388=_0x452388+('@font-face\x20{
font-family:\x20\x27'+_0x2dffef['name']+'\x27;
src:\x20url(\x27'+_0x2dffef['source']+'.eot\x27);
src:\x20url(\x27'+_0x2dffef['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x2dffef['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x2dffef['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x2dffef['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x2dffef['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x5bdd80['appendChild'](document['createTextNode'](_0x452388));
document['head']['appendChild'](_0x5bdd80);

}
},'isValid':function(){
for(var _0x2072a2=0x0;
_0x2072a2<this['fonts']['length'];
_0x2072a2++)if(!this['_isValidName'](this['fonts'][_0x2072a2]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x2a9a22){
return-0x1==_0x2a9a22['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x5724ec,_0x2a56d9){
this['onload']=_0x5724ec;
this['onerror']=_0x2a56d9;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x4fc779=[],_0x387c3c=0x0;
_0x387c3c<this['fontInfo']['fonts']['length'];
_0x387c3c++){
var _0x2a8cc4=new FontFaceObserver(this['fontInfo']['fonts'][_0x387c3c]['name']);
_0x4fc779['push'](_0x2a8cc4['load']());

}Promise['all'](_0x4fc779)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x298b9d,_0xf7a405,_0x32a16d,_0x25579c){
if(this['JQUERYAVAILABLE'])_0x298b9d['on'](_0xf7a405,_0x32a16d);
else _0x298b9d['addEventListener'](_0xf7a405,_0x32a16d,_0x25579c);

},'create':function(_0x2e66eb){
return this['JQUERYAVAILABLE']?$('<'+_0x2e66eb+'>'):ig['$new'](_0x2e66eb);

},'getElementByClass':function(_0x3c8089){
return this['JQUERYAVAILABLE']?$('.'+_0x3c8089):document['getElementsByClassName'](_0x3c8089);

},'getElementById':function(_0x1dfd2c){
return this['JQUERYAVAILABLE']?0x0<$(_0x1dfd2c)['length']?$(_0x1dfd2c):null:ig['$'](_0x1dfd2c);

},'appendChild':function(_0xa2f72e,_0x153db6){
this['JQUERYAVAILABLE']?_0xa2f72e['append'](_0x153db6):_0xa2f72e['appendChild'](_0x153db6);

},'appendToBody':function(_0x499e1b){
this['JQUERYAVAILABLE']?$('body')['append'](_0x499e1b):document['body']['appendChild'](_0x499e1b);

},'resize':function(_0x2e0248,_0x2e96e0,_0x3d3e51){
if(this['JQUERYAVAILABLE'])_0x2e0248['width'](_0x2e96e0['toFixed'](0x2)),_0x2e0248['height'](_0x3d3e51['toFixed'](0x2));
else{
var _0x3343fc=_0x2e0248['style']['visibility'];
_0x2e96e0='width:'+_0x2e96e0['toFixed'](0x2)+'px;
\x20height:'+_0x3d3e51['toFixed'](0x2)+'px;
';
this['attr'](_0x2e0248,'style',_0x2e96e0);
_0x2e0248['style']['visibility']=_0x3343fc;

}
},'resizeOffsetLeft':function(_0x1504c1,_0x24e0f9,_0xd03a1b,_0x425cb2){
if(this['JQUERYAVAILABLE'])_0x1504c1['width'](_0x24e0f9['toFixed'](0x2)),_0x1504c1['height'](_0xd03a1b['toFixed'](0x2)),_0x1504c1['css']('left',_0x425cb2);
else{
var _0x3bc491=_0x1504c1['style']['visibility'];
_0x24e0f9='width:'+_0x24e0f9['toFixed'](0x2)+'px;
\x20height:'+_0xd03a1b['toFixed'](0x2)+'px;
\x20left:\x20'+_0x425cb2['toFixed'](0x2)+'px;
';
this['attr'](_0x1504c1,'style',_0x24e0f9);
_0x1504c1['style']['visibility']=_0x3bc491;

}
},'resizeOffset':function(_0x4c3bbb,_0x3e7b70,_0x16a4b5,_0x4a7707,_0x20c3f3){
if(this['JQUERYAVAILABLE'])_0x4c3bbb['width'](_0x3e7b70['toFixed'](0x2)),_0x4c3bbb['height'](_0x16a4b5['toFixed'](0x2)),_0x4c3bbb['css']('left',_0x4a7707),_0x4c3bbb['css']('top',_0x20c3f3);
else{
var _0x35c72c=_0x4c3bbb['style']['visibility'];
_0x3e7b70='width:'+_0x3e7b70['toFixed'](0x2)+'px;
\x20height:'+_0x16a4b5['toFixed'](0x2)+'px;
\x20left:\x20'+_0x4a7707['toFixed'](0x2)+'px;
\x20top:\x20'+_0x20c3f3['toFixed'](0x2)+'px;
';
this['attr'](_0x4c3bbb,'style',_0x3e7b70);
_0x4c3bbb['style']['visibility']=_0x35c72c;

}
},'css':function(_0x1acc6b,_0x5146a6){
if(this['JQUERYAVAILABLE'])_0x1acc6b['css'](_0x5146a6);
else{
var _0x2acd13='',_0x527d50;
for(_0x527d50 in _0x5146a6)_0x2acd13+=_0x527d50+':'+_0x5146a6[_0x527d50]+';
';
this['attr'](_0x1acc6b,'style',_0x2acd13);

}
},'getOffsets':function(_0x195414){
return this['JQUERYAVAILABLE']?(_0x195414=_0x195414['offset'](),{
'left':_0x195414['left'],'top':_0x195414['top']
}):{
'left':_0x195414['offsetLeft'],'top':_0x195414['offsetTop']
};

},'attr':function(_0x1357ad,_0x53f323,_0x35fc89){
if('undefined'===typeof _0x35fc89)return this['JQUERYAVAILABLE']?_0x1357ad['attr'](_0x53f323):_0x1357ad['getAttribute'](_0x53f323);
this['JQUERYAVAILABLE']?_0x1357ad['attr'](_0x53f323,_0x35fc89):_0x1357ad['setAttribute'](_0x53f323,_0x35fc89);

},'show':function(_0x3cb422){
_0x3cb422&&'undefined'!==typeof _0x3cb422&&(this['JQUERYAVAILABLE']?(_0x3cb422['show'](),_0x3cb422['css']('visibility','visible')):_0x3cb422&&(_0x3cb422['style']?_0x3cb422['style']['visibility']='visible':_0x3cb422[0x0]&&(_0x3cb422[0x0]['style']['visibility']='visible')));

},'hide':function(_0x2776a9){
_0x2776a9&&'undefined'!==typeof _0x2776a9&&(this['JQUERYAVAILABLE']?(_0x2776a9['hide'](),_0x2776a9['css']('visibility','hidden')):_0x2776a9&&(_0x2776a9['style']?_0x2776a9['style']['visibility']='hidden':_0x2776a9[0x0]&&(_0x2776a9[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x1737bb){
for(var _0x5a6286=window['location']['search']['substring'](0x1)['split']('&'),_0x542f7f=0x0;
_0x542f7f<_0x5a6286['length'];
_0x542f7f++){
var _0x213e4b=_0x5a6286[_0x542f7f]['split']('=');
if(decodeURIComponent(_0x213e4b[0x0])==_0x1737bb)return decodeURIComponent(_0x213e4b[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x296d8c=this['getQueryVariable']('device');
if(_0x296d8c)switch(_0x296d8c){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x1e2830=this['getQueryVariable']('force-rotate');
if(_0x1e2830)switch(_0x1e2830){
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
Vector2=function(_0x3ec718,_0xcf1f30){
this['x']=_0x3ec718||0x0;
this['y']=_0xcf1f30||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x5cbefd){
typeof _0x5cbefd===this['valType']&&(this['y']=_0x5cbefd);
return this['y'];

},'col':function(_0x588272){
typeof _0x588272===this['valType']&&(this['x']=_0x588272);
return this['x'];

},'add':function(_0x47c379){
_0x47c379 instanceof Vector2?(this['x']+=_0x47c379['x'],this['y']+=_0x47c379['y']):(this['x']+=_0x47c379,this['y']+=_0x47c379);
return this;

},'sub':function(_0x37d2dd){
_0x37d2dd instanceof Vector2?(this['x']-=_0x37d2dd['x'],this['y']-=_0x37d2dd['y']):(this['x']-=_0x37d2dd,this['y']-=_0x37d2dd);
return this;

},'mul':function(_0x4c3b63){
_0x4c3b63 instanceof Vector2?(this['x']*=_0x4c3b63['x'],this['y']*=_0x4c3b63['y']):(this['x']*=_0x4c3b63,this['y']*=_0x4c3b63);
return this;

},'div':function(_0x3d4792){
_0x3d4792 instanceof Vector2?(0x0!=_0x3d4792['x']&&(this['x']/=_0x3d4792['x']),0x0!=_0x3d4792['y']&&(this['y']/=_0x3d4792['y'])):0x0!=_0x3d4792&&(this['x']/=_0x3d4792,this['y']/=_0x3d4792);
return this;

},'equals':function(_0x50c47e){
return this['x']==_0x50c47e['x']&&this['y']==_0x50c47e['y'];

},'dot':function(_0x3b9ac5){
return this['x']*_0x3b9ac5['x']+this['y']*_0x3b9ac5['y'];

},'cross':function(_0x19c68a){
return this['x']*_0x19c68a['y']-this['y']*_0x19c68a['x'];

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

},'angleTo':function(_0x3aee0e){
return Math['acos'](this['dot'](_0x3aee0e)/(this['length']()*_0x3aee0e['length']()));

},'toArray':function(_0x5406a6){
return[this['x'],this['y']]['slice'](0x0,_0x5406a6||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x23de1f,_0x2b273e){
this['x']=_0x23de1f;
this['y']=_0x2b273e;
return this;

},'unit':function(){
var _0x3319a8=this['length']();
if(0x0<_0x3319a8)return new Vector2(this['x']/_0x3319a8,this['y']/_0x3319a8);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x574d72=this['x'];
this['x']=-this['y'];
this['y']=_0x574d72;
return this;

},'turnLeft':function(){
var _0x19b308=this['x'];
this['x']=this['y'];
this['y']=-_0x19b308;
return this;

},'rotate':function(_0x23b918){
var _0x33de0e=this['clone']();
this['x']=_0x33de0e['x']*Math['cos'](_0x23b918)-_0x33de0e['y']*Math['sin'](_0x23b918);
this['y']=_0x33de0e['x']*Math['sin'](_0x23b918)+_0x33de0e['y']*Math['cos'](_0x23b918);
return this;

}
};
Vector2['negative']=function(_0x22ef59){
return new Vector2(-_0x22ef59['x'],-_0x22ef59['y']);

};
Vector2['add']=function(_0x3e103a,_0x129cf9){
return _0x129cf9 instanceof Vector2?new Vector2(_0x3e103a['x']+_0x129cf9['x'],_0x3e103a['y']+_0x129cf9['y']):new Vector2(_0x3e103a['x']+v,_0x3e103a['y']+v);

};
Vector2['subtract']=function(_0x1c08b2,_0x6746e){
return _0x6746e instanceof Vector2?new Vector2(_0x1c08b2['x']-_0x6746e['x'],_0x1c08b2['y']-_0x6746e['y']):new Vector2(_0x1c08b2['x']-v,_0x1c08b2['y']-v);

};
Vector2['multiply']=function(_0x1a6e7e,_0x1b8294){
return _0x1b8294 instanceof Vector2?new Vector2(_0x1a6e7e['x']*_0x1b8294['x'],_0x1a6e7e['y']*_0x1b8294['y']):new Vector2(_0x1a6e7e['x']*v,_0x1a6e7e['y']*v);

};
Vector2['divide']=function(_0x5d5167,_0x4bfd0c){
return _0x4bfd0c instanceof Vector2?new Vector2(_0x5d5167['x']/_0x4bfd0c['x'],_0x5d5167['y']/_0x4bfd0c['y']):new Vector2(_0x5d5167['x']/v,_0x5d5167['y']/v);

};
Vector2['equals']=function(_0x1e8b33,_0x1ac625){
return _0x1e8b33['x']==_0x1ac625['x']&&_0x1e8b33['y']==_0x1ac625['y'];

};
Vector2['dot']=function(_0x1670b0,_0x2dfc2b){
return _0x1670b0['x']*_0x2dfc2b['x']+_0x1670b0['y']*_0x2dfc2b['y'];

};
Vector2['cross']=function(_0x311064,_0x26d19a){
return _0x311064['x']*_0x26d19a['y']-_0x311064['y']*_0x26d19a['x'];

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
},'init':function(_0x5c846e){
this['domHandler']=_0x5c846e;
if('undefined'===typeof _0x5c846e)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x4c6d47=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x4c6d47['x'],this['mobile']['actualSize']['y']/_0x4c6d47['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x4c11e6=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x4c11e6=_0x4c11e6['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x4c6d47['x']*_0x4c11e6;
this['mobile']['actualSize']['y']=_0x4c6d47['y']*_0x4c11e6;
this['scaleRatioMultiplier']['x']=_0x4c11e6;
this['scaleRatioMultiplier']['y']=_0x4c11e6;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x4c6d47=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x4c6d47['x'],this['desktop']['actualSize']['y']/_0x4c6d47['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x4c11e6=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x4c11e6=_0x4c11e6['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x4c6d47['x']*_0x4c11e6,this['desktop']['actualSize']['y']=_0x4c6d47['y']*_0x4c11e6,this['scaleRatioMultiplier']['x']=_0x4c11e6,this['scaleRatioMultiplier']['y']=_0x4c11e6);

},'resizeLayers':function(){
for(var _0x56fb64=0x0;
_0x56fb64<this['coreDivsToResize']['length'];
_0x56fb64++){
var _0x145836=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x56fb64]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0xdbe93b=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x4d2ea4=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0xdbe93b&&(_0xdbe93b=0x0);
0x0>_0x4d2ea4&&(_0x4d2ea4=0x0);
ig['domHandler']['resizeOffset'](_0x145836,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0xdbe93b,_0x4d2ea4);
var _0x539961=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x145836,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x539961=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0xdbe93b=Math['min'](_0x539961['x'],_0x539961['y']),_0x539961=this['mobile']['actualResolution']['y']*_0xdbe93b,_0x187d6c=this['mobile']['actualResolution']['x']*_0xdbe93b,_0xdbe93b=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x539961/0x2),_0x4d2ea4=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x187d6c/0x2);
0x0>_0xdbe93b&&(_0xdbe93b=0x0);
0x0>_0x4d2ea4&&(_0x4d2ea4=0x0);
ig['domHandler']['resizeOffset'](_0x145836,Math['floor'](_0x539961),Math['floor'](_0x187d6c),_0xdbe93b,_0x4d2ea4);

}
}else ig['domHandler']['resize'](_0x145836,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x145836,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0xdbe93b=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x4d2ea4=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0xdbe93b&&(_0xdbe93b=0x0),0x0>_0x4d2ea4&&(_0x4d2ea4=0x0),ig['domHandler']['resizeOffset'](_0x145836,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0xdbe93b,_0x4d2ea4));

}for(var _0x84442 in this['adsToResize'])_0x56fb64=ig['domHandler']['getElementById']('#'+_0x84442),_0x145836=ig['domHandler']['getElementById']('#'+_0x84442+'-Box'),_0x539961=(window['innerWidth']-this['adsToResize'][_0x84442]['box-width'])/0x2+'px',_0xdbe93b=(window['innerHeight']-this['adsToResize'][_0x84442]['box-height'])/0x2+'px',_0x56fb64&&ig['domHandler']['css'](_0x56fb64,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x145836&&ig['domHandler']['css'](_0x145836,{
'left':_0x539961,'top':_0xdbe93b
});
_0x56fb64=ig['domHandler']['getElementById']('#canvas');
_0x145836=ig['domHandler']['getOffsets'](_0x56fb64);
_0x56fb64=_0x145836['left'];
_0x145836=_0x145836['top'];
_0x539961=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x84442 in this['dynamicClickableEntityDivs']){
_0xdbe93b=ig['domHandler']['getElementById']('#'+_0x84442);
if(ig['ua']['mobile']){
var _0x187d6c=this['dynamicClickableEntityDivs'][_0x84442]['entity_pos_x'],_0x16e05c=this['dynamicClickableEntityDivs'][_0x84442]['entity_pos_y'],_0x181557=this['dynamicClickableEntityDivs'][_0x84442]['width'],_0x4d2ea4=this['dynamicClickableEntityDivs'][_0x84442]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x187d6c=Math['floor'](_0x56fb64+_0x187d6c*this['scaleRatioMultiplier']['x'])+'px',_0x16e05c=Math['floor'](_0x145836+_0x16e05c*this['scaleRatioMultiplier']['y'])+'px',_0x181557=Math['floor'](_0x181557*this['scaleRatioMultiplier']['x'])+'px',_0x4d2ea4=Math['floor'](_0x4d2ea4*this['scaleRatioMultiplier']['y'])+'px'):(_0x187d6c=Math['floor'](_0x187d6c*this['sizeRatio']['x'])+'px',_0x16e05c=Math['floor'](_0x16e05c*this['sizeRatio']['y'])+'px',_0x181557=Math['floor'](_0x181557*this['sizeRatio']['x'])+'px',_0x4d2ea4=Math['floor'](_0x4d2ea4*this['sizeRatio']['y'])+'px');

}else _0x187d6c=this['dynamicClickableEntityDivs'][_0x84442]['entity_pos_x'],_0x16e05c=this['dynamicClickableEntityDivs'][_0x84442]['entity_pos_y'],_0x181557=this['dynamicClickableEntityDivs'][_0x84442]['width'],_0x4d2ea4=this['dynamicClickableEntityDivs'][_0x84442]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x187d6c=Math['floor'](_0x187d6c*this['sizeRatio']['x'])+'px',_0x16e05c=Math['floor'](_0x16e05c*this['sizeRatio']['y'])+'px',_0x181557=Math['floor'](_0x181557*this['sizeRatio']['x'])+'px',_0x4d2ea4=Math['floor'](_0x4d2ea4*this['sizeRatio']['y'])+'px'):(_0x187d6c=Math['floor'](_0x56fb64+_0x187d6c*this['scaleRatioMultiplier']['x'])+'px',_0x16e05c=Math['floor'](_0x145836+_0x16e05c*this['scaleRatioMultiplier']['y'])+'px',_0x181557=Math['floor'](_0x181557*this['scaleRatioMultiplier']['x'])+'px',_0x4d2ea4=Math['floor'](_0x4d2ea4*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0xdbe93b,{
'float':'left','position':'absolute','left':_0x187d6c,'top':_0x16e05c,'width':_0x181557,'height':_0x4d2ea4,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x84442]['font-size']&&ig['domHandler']['css'](_0xdbe93b,{
'font-size':this['dynamicClickableEntityDivs'][_0x84442]['font-size']*_0x539961+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x35e12d=!0x1,_0x35e12d=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x45b6c8=this['domHandler']['getElementById']('#orientate'),_0x52fd88=this['domHandler']['getElementById']('#game');
_0x35e12d?(this['domHandler']['show'](_0x45b6c8),this['domHandler']['hide'](_0x52fd88),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x52fd88),this['domHandler']['hide'](_0x45b6c8),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x90b11f in this['adsToResize']){
var _0x25afa6=ig['domHandler']['getElementById']('#'+_0x90b11f),_0x23cbf0=ig['domHandler']['getElementById']('#'+_0x90b11f+'-Box'),_0x2a1726=(window['innerWidth']-this['adsToResize'][_0x90b11f]['box-width'])/0x2+'px',_0x1e95c0=(window['innerHeight']-this['adsToResize'][_0x90b11f]['box-height'])/0x2+'px';
_0x25afa6&&ig['domHandler']['css'](_0x25afa6,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x23cbf0&&ig['domHandler']['css'](_0x23cbf0,{
'left':_0x2a1726,'top':_0x1e95c0
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x3f2192){
_0x3f2192['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x1f128e){
_0x1f128e['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x2696fd){
_0x2696fd['preventDefault']();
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
document['ontouchmove']=function(_0x28278e){
window['scrollTo'](0x0,0x1);
_0x28278e['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0xc65554=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x2356bd='ontouchstart'in document['documentElement'];
if(_0xc65554&&_0x2356bd){
var _0x48cae2=_0xc65554=!0x1,_0x1adb9c=0x0,_0x2d6811=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0xc65554=!0x0);

}catch(_0x57353e){

}try{
if(_0xc65554)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0xc1cb59){

}_0xc65554=document['head']||document['body'];
_0x2356bd=document['createElement']('style');
_0x2356bd['type']='text/css';
_0x2356bd['styleSheet']?_0x2356bd['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x2356bd['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0xc65554['appendChild'](_0x2356bd);
try{
addEventListener('test',null,{
get 'passive'(){
_0x48cae2=!0x0;

}
});

}catch(_0x1e949d){

}document['addEventListener']('touchstart',function(_0xc5f5b7){
0x1===_0xc5f5b7['touches']['length']&&(_0x1adb9c=_0xc5f5b7['touches'][0x0]['clientY'],_0x2d6811=0x0===window['pageYOffset']);

},!!_0x48cae2&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x20941a){
var _0x5ea012;
if(_0x5ea012=_0x2d6811){
_0x2d6811=!0x1;
_0x5ea012=_0x20941a['touches'][0x0]['clientY'];
var _0x1afcd0=_0x5ea012-_0x1adb9c;
_0x5ea012=(_0x1adb9c=_0x5ea012,0x0<_0x1afcd0);

}if(_0x5ea012)return _0x20941a['preventDefault']();

},!!_0x48cae2&&{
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
},'run':function(_0x3cf136,_0xf97190){
if(this['apiAvailable'][_0x3cf136])this['apiAvailable'][_0x3cf136](_0xf97190);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x34f30f){
this['debug']&&console['log']('play\x20sound\x20',_0x34f30f);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x14dc23){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x14dc23?this['stayMuteFlag']=!0x0:_0x14dc23&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x54ed54){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x54ed54?this['stayMuteFlag']=!0x1:_0x54ed54&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x44e1c5,_0x52b088){
this['parent'](_0x44e1c5,_0x52b088);
for(var _0x36cae3 in _0x44e1c5)this['soundList'][_0x36cae3]=_0x36cae3,ig['music']['add'](_0x44e1c5[_0x36cae3]['path']+'.*',_0x36cae3);
_0x52b088&&_0x52b088['loop']&&(ig['music']['loop']=_0x52b088['loop']);

},'play':function(_0x76e7c5){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x76e7c5?ig['music']['play'](_0x76e7c5):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x2d7392){
console['log']('impactmusic:',_0x2d7392);
ig['music']['volume']=0x0>_0x2d7392?0x0:isNaN(_0x2d7392)?0x1:0x1<_0x2d7392?0x1:_0x2d7392;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x3e3762){
this['parent'](_0x3e3762);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x41ca47){
this['parent'](_0x41ca47);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x1592ce,_0x4c330d){
this['parent'](_0x1592ce,_0x4c330d);
for(var _0x2bab86 in _0x1592ce){
var _0x56a9b6=new ig['Sound'](_0x1592ce[_0x2bab86]['path']+'.*');
this['soundList'][_0x2bab86]=_0x56a9b6;

}
},'play':function(_0x5abfe2){
this['stayMuteFlag']||('object'===typeof _0x5abfe2?(console['log'](_0x5abfe2+'\x20exists'),_0x5abfe2['play']()):'string'===typeof _0x5abfe2&&this['soundList'][_0x5abfe2]['play']());

},'stop':function(_0x2a481f){
this['parent'](_0x2a481f);
_0x2a481f['stop']();

},'volume':function(_0xf819c1){
ig['soundManager']['volume']=0x0>_0xf819c1?0x0:isNaN(_0xf819c1)?0x1:0x1<_0xf819c1?0x1:_0xf819c1;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x46a7ce){
this['parent'](_0x46a7ce);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0xde7de0){
this['parent'](_0xde7de0);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x1af549,_0x282a92){
this['parent'](_0x1af549,_0x282a92);
for(var _0x3cb28c in _0x1af549){
var _0x5e3ab5=_0x1af549[_0x3cb28c]['path'],_0x5e3ab5=new Howl({
'src':[_0x5e3ab5+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5e3ab5+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x3cb28c]=_0x5e3ab5;

}
},'play':function(_0x2f730f){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x2f730f?_0x2f730f['play']():'string'===typeof _0x2f730f&&this['soundList'][_0x2f730f]['play']());

},'stop':function(_0x52b7eb){
this['parent'](_0x52b7eb);
'object'===typeof _0x52b7eb?_0x52b7eb['stop']():'string'===typeof _0x52b7eb&&this['soundList'][_0x52b7eb]['stop']();

},'volume':function(_0x38d3ff){
for(var _0x947478 in this['soundList']){
if(0x0>_0x38d3ff){
this['soundList'][_0x947478]['volume'](0x0);
break;

}isNaN(_0x38d3ff)?this['soundList'][_0x947478]['volume'](0x1):0x1<_0x38d3ff?this['soundList'][_0x947478]['volume'](0x1):this['soundList'][_0x947478]['volume'](_0x38d3ff);

}
},'getVolume':function(){
for(var _0xa9a95b in this['soundList'])return this['soundList'][_0xa9a95b]['volume']();

},'mute':function(_0x46e898){
this['parent'](_0x46e898);
Howler['mute'](!0x0);

},'unmute':function(_0x413dd9){
this['parent'](_0x413dd9);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x1b3728,_0x4eb148){
this['parent'](_0x1b3728,_0x4eb148);
for(var _0x548cb5 in _0x1b3728){
var _0x564a0f=_0x1b3728[_0x548cb5]['path'],_0x564a0f=new Howl({
'src':[_0x564a0f+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x564a0f+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x548cb5]=_0x564a0f;

}
},'play':function(_0x107198){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x107198)this['bgmPlaying']=!0x0,_0x107198['play']();
else if('string'===typeof _0x107198)this['bgmPlaying']=!0x0,this['soundList'][_0x107198]['play']();
else for(var _0x39a5d2 in this['soundList']){
this['soundList'][_0x39a5d2]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x50f994){
this['parent'](_0x50f994);
if(this['bgmPlaying']){
for(var _0x3add3e in this['soundList'])this['soundList'][_0x3add3e]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x1a5f38){
console['log']('howler',_0x1a5f38);
for(var _0x5d21a1 in this['soundList']){
if(0x0>_0x1a5f38){
this['soundList'][_0x5d21a1]['volume'](0x0);
break;

}isNaN(_0x1a5f38)?this['soundList'][_0x5d21a1]['volume'](0x1):0x1<_0x1a5f38?this['soundList'][_0x5d21a1]['volume'](0x1):this['soundList'][_0x5d21a1]['volume'](_0x1a5f38);

}
},'getVolume':function(){
for(var _0x1becb5 in this['soundList'])return this['soundList'][_0x1becb5]['volume']();

},'mute':function(_0x2b487d){
this['parent'](_0x2b487d);
Howler['mute'](!0x0);

},'unmute':function(_0x189fc4){
this['parent'](_0x189fc4);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x25b46a,_0x1d0f5e){
this['parent'](_0x25b46a,_0x1d0f5e);
for(var _0x476096 in _0x25b46a){
this['soundList'][_0x476096]=_0x476096;
var _0xea40ca=_0x25b46a[_0x476096]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0xea40ca+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xea40ca+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x25b46a[_0x476096]['startMp3'],'end':_0x25b46a[_0x476096]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x343c35){
console['log']('jukebox:',_0x343c35);
0x0>=_0x343c35?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x343c35)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x343c35?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x343c35);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x245a16){
this['parent'](_0x245a16);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x21d8f9){
this['parent'](_0x21d8f9);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x4c1eee){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x556fe8){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x5be49b){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x4c1eee));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x4c1eee,this['initWebAudio'](_0x4c1eee));

},'initWebAudio':function(_0x126ddb){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x483b24='start',_0x32c7e1='stop',_0x3369f9=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x3369f9['start']&&(_0x483b24='noteOn');
this['webaudio']['compatibility']['start']=_0x483b24;
'function'!==typeof _0x3369f9['stop']&&(_0x32c7e1='noteOff');
this['webaudio']['compatibility']['stop']=_0x32c7e1;
for(var _0x16f2a6 in _0x126ddb){
this['soundList'][_0x16f2a6]=_0x16f2a6;
var _0x32c7e1=_0x126ddb[_0x16f2a6]['path'],_0x483b24=_0x32c7e1+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x32c3ee=_0x32c7e1+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x32c3ee=_0x483b24):(_0x32c7e1=navigator['userAgent']['toLowerCase'](),-0x1!=_0x32c7e1['indexOf']('safari')&&-0x1>=_0x32c7e1['indexOf']('chrome')&&(_0x32c3ee=_0x483b24),_0x32c7e1['indexOf']('win64')&&(_0x32c3ee=_0x483b24));
var _0x48e76e=new XMLHttpRequest();
_0x48e76e['open']('GET',_0x32c3ee,!0x0);
_0x48e76e['responseType']='arraybuffer';
_0x48e76e['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x48e76e['response'],function(_0x22b50b){
this['webaudio']['buffer']=_0x22b50b;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x32c3ee+'\x22.');

});

}['bind'](this);
_0x48e76e['send']();
if(0x4==_0x48e76e['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x5010e6){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x126ddb));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x261008=function(){
var _0x560b26=webaudio['context'],_0x357a4f=_0x560b26['createBuffer'](0x1,0x1,0x5622),_0x18a03d=_0x560b26['createBufferSource']();
_0x18a03d['buffer']=_0x357a4f;
_0x18a03d['connect'](_0x560b26['destination']);
'undefined'===typeof _0x18a03d['start']?_0x18a03d['noteOn'](0x0):_0x18a03d['start'](0x0);
setTimeout(function(){
(_0x18a03d['playbackState']===_0x18a03d['PLAYING_STATE']||_0x18a03d['playbackState']===_0x18a03d['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x261008,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x261008,!0x1);

}
},'initHTML5Audio':function(_0x11e13c){
if(this['useHTML5Audio']&&this['audio']){
var _0x112615=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x112615['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x112615['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x112615['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x112615['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x112615['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x112615['canPlayType']('audio/x-m4a;
')||_0x112615['canPlayType']('audio/m4a;
')||_0x112615['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x112615['canPlayType']('audio/x-mp4;
')||_0x112615['canPlayType']('audio/mp4;
')||_0x112615['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x112615['canPlayType']('audio/webm;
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
for(var _0xcbbad6 in _0x11e13c){
this['soundList'][_0xcbbad6]=_0xcbbad6;
var _0x4c161c=_0x11e13c[_0xcbbad6]['path'],_0x112615=_0x4c161c+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x4c161c=_0x4c161c+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x247903=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x247903=_0x112615:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x247903=_0x4c161c);
if(_0x247903){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x247903=_0x4c161c):(_0x11e13c=navigator['userAgent']['toLowerCase'](),-0x1!=_0x11e13c['indexOf']('safari')&&-0x1>=_0x11e13c['indexOf']('chrome')&&(_0x247903=_0x4c161c));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x247903;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x247903;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x6de9a=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x6de9a,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x6de9a,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x5a282a,_0x5835f8){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x5835f8&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x17e3f3='start',_0x1797cc='stop',_0x3e42a6=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x3e42a6['start']&&(_0x17e3f3='noteOn');
this['webaudio']['compatibility']['start']=_0x17e3f3;
'function'!==typeof _0x3e42a6['stop']&&(_0x1797cc='noteOff');
this['webaudio']['compatibility']['stop']=_0x1797cc;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x20aaa0){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x5a282a||isNaN(_0x5a282a))_0x5a282a=0x0,this['pausedTime']&&(_0x5a282a=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x5a282a,this['webaudio']['buffer']['duration']-_0x5a282a),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x5a282a));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x5a282a);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x2e820e=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x5a282a)&&(_0x5a282a=0x0,this['pausedTime']&&(_0x5a282a=this['pausedTime'])),_0x17e3f3=this['_duration']-_0x5a282a,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x229949=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x229949;

}this['play']();

}['bind'](this),0x3e8*_0x17e3f3+this['playDelay']),0x4===_0x2e820e['readyState']||!_0x2e820e['readyState']&&navigator['isCocoonJS'])_0x2e820e['readyState']=0x4,_0x2e820e['currentTime']=_0x5a282a,_0x2e820e['muted']=this['muteFlag']||_0x2e820e['muted'],_0x2e820e['volume']=this['_volume'],setTimeout(function(){
_0x2e820e['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0xad2d01=function(){
typeof('function'==this['play'])&&(this['play'](),_0x2e820e['removeEventListener']('canplaythrough',_0xad2d01,!0x1));

}['bind'](this);
_0x2e820e['addEventListener']('canplaythrough',_0xad2d01,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x4ce1c1=this['audio'];
0x4==_0x4ce1c1['readyState']&&(this['pausedTime']=_0x4ce1c1['currentTime'],_0x4ce1c1['currentTime']=0x0,_0x4ce1c1['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x462b32){
if(isNaN(_0x462b32)||null==_0x462b32)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x462b32,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x2d4cd9){
this['parent'](_0x2d4cd9);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x38bf17){
this['parent'](_0x38bf17);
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
},'buttonClick':{
'path':'media/audio/game/wet-click'
},'buttonRelease':{
'path':'media/audio/game/wet-release'
},'slide':{
'path':'media/audio/game/slide'
},'hit':{
'path':'media/audio/game/hit'
},'completed':{
'path':'media/audio/game/completed'
},'pageSlide':{
'path':'media/audio/game/page-slide'
}
},'bgm':{
'background':{
'path':'media/audio/bgm','startOgg':0x0,'endOgg':21.463,'startMp3':0x0,'endMp3':21.463
}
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

},'muteSFX':function(_0x40887d){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x40887d);

},'muteBGM':function(_0x2e1c07){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x2e1c07);

},'unmuteSFX':function(_0xd1b7a7){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0xd1b7a7);

},'unmuteBGM':function(_0xfb1494){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0xfb1494);

},'muteAll':function(_0xea350c){
this['muteSFX'](_0xea350c);
this['muteBGM'](_0xea350c);

},'unmuteAll':function(_0x53a51a){
this['unlockWebAudio']();
this['unmuteSFX'](_0x53a51a);
this['unmuteBGM'](_0x53a51a);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x87dd46;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x554163=this['bgmPlayer']['jukeboxPlayer'];
if(_0x554163){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x87dd46=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x5c614e=0.1;
ig['ua']['mobile']&&(_0x5c614e=0.115,ig['ua']['android']&&(_0x5c614e=0.45,_0x87dd46&&(_0x5c614e=0.3)));
_0x554163['settings']['spritemap']['music']&&(_0x87dd46=_0x554163['settings']['spritemap']['music']['end']-_0x5c614e,_0x554163['getCurrentTime']()>=_0x87dd46&&(_0x87dd46=_0x554163['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x554163['play'](_0x87dd46,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x5c614e)):_0x554163['setCurrentTime'](_0x87dd46)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x87dd46=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x5c614e=0.1,ig['ua']['mobile']&&(_0x5c614e=0.115,ig['ua']['android']&&(_0x5c614e=0.45,_0x87dd46&&(_0x5c614e=0.3))),_0x554163=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x554163=0.05),ig['music']['currentTrack']&&(_0x87dd46=ig['music']['currentTrack']['duration']-_0x5c614e,ig['music']['currentTrack']['currentTime']>=_0x87dd46&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x554163,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x5c614e)):ig['music']['currentTrack']['currentTime']=_0x554163)));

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
var _0x44c861=null;
this['browserPrefixes']['forEach'](function(_0x1350ce){
if(this['getHiddenPropertyName'](_0x1350ce)in document)return _0x44c861=_0x1350ce;

}['bind'](this));
return _0x44c861;

},'getHiddenPropertyName':function(_0x154050){
return _0x154050?_0x154050+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x2e669c){
return(_0x2e669c?_0x2e669c:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x2e23e1){
return _0x2e23e1?_0x2e23e1+'VisibilityState':'visibilityState';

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

},'focus':function(_0x24771a){
window['focus']&&_0x24771a&&window['focus']();

},'handleDelayedEvent':function(_0x3c15ec){
if(!this['hasView']()||'pause'===_0x3c15ec['type']||'pageHide'===_0x3c15ec['type']||'blur'===_0x3c15ec['type']||'focusout'===_0x3c15ec['type']){
if('blur'===_0x3c15ec['type']||'focusout'===_0x3c15ec['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x3c15ec);

}if('focus'===_0x3c15ec['type']||'focusin'===_0x3c15ec['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x3c15ec);

},'startDelayedEventHandler':function(_0x54a2c1){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x40a94f){
this['handleDelayedEvent'](_0x40a94f);

}['bind'](this,_0x54a2c1),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x54a2c1):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x4a1c30){
this['handleDelayedEvent'](_0x4a1c30);

}['bind'](this,_0x54a2c1),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x54a2c1):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x1dc15d){
this['handleDelayedEvent'](_0x1dc15d);

}['bind'](this,_0x54a2c1),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x54a2c1);

},'onChange':function(_0xb81274){
this['startDelayedEventHandler'](_0xb81274);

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

},'isSet':function(_0x3791e4){
return null!==this['get'](_0x3791e4);

},'initUnset':function(_0x39e7d9,_0x370729){
null===this['get'](_0x39e7d9)&&this['set'](_0x39e7d9,_0x370729);

},'get':function(_0x56199a){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x56199a));

}catch(_0x5d5321){
return window['localStorage']['getItem'](_0x56199a);

}
},'getInt':function(_0x96e8e1){
return~~this['get'](_0x96e8e1);

},'getFloat':function(_0x55da76){
return parseFloat(this['get'](_0x55da76));

},'getBool':function(_0x4ad461){
return!!this['get'](_0x4ad461);

},'key':function(_0x367aa3){
return this['isCapable']()?window['localStorage']['key'](_0x367aa3):null;

},'set':function(_0x3df570,_0x52161f){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x3df570,JSON['stringify'](_0x52161f));

}catch(_0x2d5c80){
console['log'](_0x2d5c80);

}
},'setHighest':function(_0x1a3ae1,_0x43ad2d){
_0x43ad2d>this['getFloat'](_0x1a3ae1)&&this['set'](_0x1a3ae1,_0x43ad2d);

},'remove':function(_0x169525){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x169525);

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
for(var _0x57ced1 in this['bindings']){
this[_0x57ced1]=_0x57ced1;
for(var _0xf2b53b=0x0;
_0xf2b53b<this['bindings'][_0x57ced1]['length'];
_0xf2b53b++)ig['input']['bind'](this['bindings'][_0x57ced1][_0xf2b53b],_0x57ced1);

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
for(var _0x5001bc in this['bindings']){
this[_0x5001bc]=_0x5001bc;
for(var _0x4251b4=0x0;
_0x4251b4<this['bindings'][_0x5001bc]['length'];
_0x4251b4++)ig['input']['bind'](this['bindings'][_0x5001bc][_0x4251b4],_0x5001bc);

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
var _0x2e4fdd=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x2e4fdd&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x2e4fdd;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x575d1a){
return'object'==typeof _0x575d1a?_0x575d1a['pressed']:0x1==_0x575d1a;

},'buttonDown':function(_0x26cf54){
if(_0x26cf54=this['bindings'][_0x26cf54])this['states'][_0x26cf54]=!0x0,this['downLocks'][_0x26cf54]||(this['presses'][_0x26cf54]=!0x0,this['downLocks'][_0x26cf54]=!0x0);

},'buttonUp':function(_0x163869){
if((_0x163869=this['bindings'][_0x163869])&&this['downLocks'][_0x163869]&&!this['upLocks'][_0x163869])this['states'][_0x163869]=!0x1,this['releases'][_0x163869]=!0x0,this['upLocks'][_0x163869]=!0x0;

},'clearPressed':function(){
for(var _0x4cd7d8 in this['releases'])this['states'][_0x4cd7d8]=!0x1,this['downLocks'][_0x4cd7d8]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x2fbfeb,_0x4bdaf4){
this['bindings'][_0x2fbfeb]=_0x4bdaf4;

},'unbind':function(_0x39265e){
this['releases'][this['bindings'][_0x39265e]]=!0x0;
this['bindings'][_0x39265e]=null;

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

},'state':function(_0x586f82){
return this['states'][_0x586f82];

},'pressed':function(_0x589e3f){
return this['presses'][_0x589e3f];

},'released':function(_0x80d30d){
return this['releases'][_0x80d30d];

},'clamp':function(_0x137f95,_0x2ebba9,_0x210ce9){
return _0x137f95<_0x2ebba9?_0x2ebba9:_0x137f95>_0x210ce9?_0x210ce9:_0x137f95;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x3a2bf8 in this['bindings']){
for(var _0x136911=!0x1,_0x16cf79=0x0;
_0x16cf79<this['list']['length'];
_0x16cf79++){
var _0x33b6e4=this['list'][_0x16cf79];
if(_0x33b6e4&&_0x33b6e4['buttons']&&this['buttonPressed'](_0x33b6e4['buttons'][_0x3a2bf8])){
_0x136911=!0x0;
break;

}
}_0x136911?this['buttonDown'](_0x3a2bf8):this['buttonUp'](_0x3a2bf8);

}for(_0x16cf79=0x0;
_0x16cf79<this['list']['length'];
_0x16cf79++)if((_0x33b6e4=this['list'][_0x16cf79])&&_0x33b6e4['axes']){
_0x3a2bf8=_0x33b6e4['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x136911=_0x33b6e4['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x124e27=_0x33b6e4['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x33b6e4=_0x33b6e4['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x3a2bf8)?0x0:_0x3a2bf8;
this['leftStick']['y']+=isNaN(_0x136911)?0x0:_0x136911;
this['rightStick']['x']+=isNaN(_0x124e27)?0x0:_0x124e27;
this['rightStick']['y']+=isNaN(_0x33b6e4)?0x0:_0x33b6e4;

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
for(var _0x39bd6a in this['bindings'])for(var _0x2704c6=0x0;
_0x2704c6<this['bindings'][_0x39bd6a]['length'];
_0x2704c6++)ig['gamepadInput']['bind'](this['bindings'][_0x39bd6a][_0x2704c6],_0x39bd6a);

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
for(var _0x571a33=[],_0x12e94a=0x0;
_0x12e94a<ig['multitouchInput']['touches']['length'];
_0x12e94a++){
var _0x109342=ig['multitouchInput']['touches'][_0x12e94a];
_0x571a33['push']({
'x':_0x109342['x'],'y':_0x109342['y']
});

}return _0x571a33;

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

},'touchmove':function(_0x229493){
if(ig['ua']['touchDevice']){
var _0x27fc50=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x47964f=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x27fc50=ig['system']['scale']*(_0x27fc50/ ig['system']['realWidth']),_0x47964f=ig['system']['scale']*(_0x47964f/ ig['system']['realHeight']);
if(_0x229493['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x229493['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x470bd7={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x470bd7=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x45ca02=0x0;
_0x45ca02<_0x229493['touches']['length'];
_0x45ca02++){
var _0x4aba1a=_0x229493['touches'][_0x45ca02];
_0x4aba1a&&this['touches']['push']({
'x':(_0x4aba1a['clientX']-_0x470bd7['left'])/_0x27fc50,'y':(_0x4aba1a['clientY']-_0x470bd7['top'])/_0x47964f
});

}
}else this['windowMove'](_0x229493);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2c1d7f){

}
},'touchdown':function(_0x4a14e0){
var _0x13053e=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x619ded=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x13053e=ig['system']['scale']*(_0x13053e/ ig['system']['realWidth']),_0x619ded=ig['system']['scale']*(_0x619ded/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x4a14e0);
else if(ig['ua']['touchDevice']&&_0x4a14e0['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x4a14e0['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x35dd5b={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x35dd5b=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x41a29d=0x0;
_0x41a29d<_0x4a14e0['touches']['length'];
_0x41a29d++){
var _0x2e6343=_0x4a14e0['touches'][_0x41a29d];
_0x2e6343&&this['touches']['push']({
'x':(_0x2e6343['clientX']-_0x35dd5b['left'])/_0x13053e,'y':(_0x2e6343['clientY']-_0x35dd5b['top'])/_0x619ded
});

}
}
},'touchup':function(_0x44f47f){
var _0x1cdea1=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x1cdea1=ig['system']['scale']*(_0x1cdea1/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x44f47f);
else{
this['lastEventUp']=_0x44f47f;
var _0x364637={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x364637=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x44f47f=(_0x44f47f['changedTouches'][0x0]['clientX']-_0x364637['left'])/_0x1cdea1;
for(_0x1cdea1=0x0;
_0x1cdea1<this['touches']['length'];
_0x1cdea1++)this['touches'][_0x1cdea1]['x']>=_0x44f47f-0x28&&this['touches'][_0x1cdea1]['x']<=_0x44f47f+0x28&&this['touches']['splice'](_0x1cdea1,0x1);

}
}ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x256dbf){

}
},'windowKeyDown':function(_0x4a1a17){
var _0x50d8aa=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4cbd82=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x50d8aa=ig['system']['scale']*(_0x50d8aa/ ig['system']['realWidth']),_0x4cbd82=ig['system']['scale']*(_0x4cbd82/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x3716fe={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3716fe=ig['system']['canvas']['getBoundingClientRect']());
_0x4a1a17=_0x4a1a17['changedTouches']?_0x4a1a17['changedTouches']:[_0x4a1a17];
for(var _0xf78f3a=0x0;
_0xf78f3a<_0x4a1a17['length'];
++_0xf78f3a){
for(var _0x1e70d9=_0x4a1a17[_0xf78f3a],_0x451941='undefined'!=typeof _0x1e70d9['identifier']?_0x1e70d9['identifier']:'undefined'!=typeof _0x1e70d9['pointerId']?_0x1e70d9['pointerId']:0x1,_0x59a17e=(_0x1e70d9['clientX']-_0x3716fe['left'])/_0x50d8aa,_0x1e70d9=(_0x1e70d9['clientY']-_0x3716fe['top'])/_0x4cbd82,_0x46fb5b=0x0;
_0x46fb5b<this['touches']['length'];
++_0x46fb5b)this['touches'][_0x46fb5b]['identifier']==_0x451941&&this['touches']['splice'](_0x46fb5b,0x1);
this['touches']['push']({
'x':_0x59a17e,'y':_0x1e70d9,'identifier':_0x451941
});

}for(_0x50d8aa=0x0;
_0x50d8aa<this['touches']['length'];
_0x50d8aa++);

}
},'windowKeyUp':function(_0x4756da){
_0x4756da='undefined'!=typeof _0x4756da['identifier']?_0x4756da['identifier']:'undefined'!=typeof _0x4756da['pointerId']?_0x4756da['pointerId']:0x1;
for(var _0x281fc8=0x0;
_0x281fc8<this['touches']['length'];
++_0x281fc8)this['touches'][_0x281fc8]['identifier']==_0x4756da&&this['touches']['splice'](_0x281fc8,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x40c6a){

}
},'windowMove':function(_0xff45a4){
var _0x2b7c7=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2d2d91=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2b7c7=ig['system']['scale']*(_0x2b7c7/ ig['system']['realWidth']),_0x2d2d91=ig['system']['scale']*(_0x2d2d91/ ig['system']['realHeight']),_0x38ab47={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x38ab47=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x5ce025='undefined'!=typeof _0xff45a4['identifier']?_0xff45a4['identifier']:'undefined'!=typeof _0xff45a4['pointerId']?_0xff45a4['pointerId']:0x1,_0x281132=0x0;
_0x281132<this['touches']['length'];
++_0x281132)if(this['touches'][_0x281132]['identifier']==_0x5ce025){
var _0x543c9d=(_0xff45a4['clientY']-_0x38ab47['top'])/_0x2d2d91;
this['touches'][_0x281132]['x']=(_0xff45a4['clientX']-_0x38ab47['left'])/_0x2b7c7;
this['touches'][_0x281132]['y']=_0x543c9d;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x296a32){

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

},'initUnset':function(_0x27d898,_0xe7aa0c){
null===this['get'](_0x27d898)&&this['set'](_0x27d898,_0xe7aa0c);

},'set':function(_0x55ffe2,_0x9fc51a){
this['tempData'][_0x55ffe2]=JSON['stringify'](_0x9fc51a);

},'setHighest':function(_0x38cda0,_0xfbd347){
_0xfbd347>this['getFloat'](_0x38cda0)&&this['set'](_0x38cda0,_0xfbd347);

},'get':function(_0x358916){
return'undefined'==typeof this['tempData'][_0x358916]?null:JSON['parse'](this['tempData'][_0x358916]);

},'getInt':function(_0x21815f){
return~~this['get'](_0x21815f);

},'getFloat':function(_0x37119c){
return parseFloat(this['get'](_0x37119c));

},'getBool':function(_0x231455){
return!!this['get'](_0x231455);

},'isSet':function(_0x2311ed){
return null!==this['get'](_0x2311ed);

},'remove':function(_0x5963ed){
delete this['tempData'][_0x5963ed];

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

}catch(_0x4b5a38){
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

},'press':function(_0x4bb6ff){
return ig['input']['pressed'](_0x4bb6ff)||this['gamepad']&&this['gamepad']['press'](_0x4bb6ff)?!0x0:!0x1;

},'held':function(_0x4f31d8){
return ig['input']['state'](_0x4f31d8)||this['gamepad']&&this['gamepad']['state'](_0x4f31d8)?!0x0:!0x1;

},'release':function(_0x1ecd3e){
return ig['input']['released'](_0x1ecd3e)||this['gamepad']&&this['gamepad']['released'](_0x1ecd3e)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x468938,_0x116fc3,_0x48026e,_0x3e9fcd,_0x36dbec){
return _0x468938['x']>_0x116fc3+_0x3e9fcd||_0x468938['x']<_0x116fc3||_0x468938['y']>_0x48026e+_0x36dbec||_0x468938['y']<_0x48026e?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x1f3a06){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x173afa){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x173afa);

},'storageGet':function(_0x25f123){
return!this['localStorageSupport']?null:this['storage']['get'](_0x25f123);

},'storageSet':function(_0x288a7c,_0x864f2){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x288a7c,_0x864f2);

},'assert':function(_0xaa7bab,_0x558ae0,_0x327db3){
if(_0x558ae0!==_0x327db3)throw'actualValue:'+_0x558ae0+'\x20not\x20equal\x20to\x20testValue:'+_0x327db3+'\x20at\x20'+_0xaa7bab;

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
'sound':0.5,'music':0.5,'tutorial':!0x1,'currentLevel':0x0,'scoreData':{

}
};

};
ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

};
ig['Game']['prototype']['loadAll']=function(){
var _0x1692d1=this['storage']['get'](this['storageName']);
if(null===_0x1692d1||'undefined'===typeof _0x1692d1)_0x1692d1=this['initData']();
for(var _0x48fbbb in _0x1692d1)this['sessionData'][_0x48fbbb]=_0x1692d1[_0x48fbbb];
this['storage']['set'](this['storageName'],_0x1692d1);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x16890b=this['storage']['get'](this['storageName']),_0x37e984;
for(_0x37e984 in _0x16890b)_0x16890b[_0x37e984]=this['sessionData'][_0x37e984];
this['storage']['set'](this['storageName'],_0x16890b);

};
ig['Game']['prototype']['load']=function(_0x1f0262){
return this['storage']['get'](this['storageName'])[_0x1f0262];

};
ig['Game']['prototype']['save']=function(_0x36794b,_0x1291c4){
var _0x368ef7=this['storage']['get'](this['storageName']);
_0x368ef7[_0x36794b]=_0x1291c4;
this['storage']['set'](this['storageName'],_0x368ef7);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bg':new ig['Image']('media/graphics/sprites/background.png'),'cover':new ig['Image']('media/graphics/splash/cover.png'),'coverStart':new ig['Image']('media/graphics/splash/cover_start.png'),'loadingFrameImage':new ig['Image']('media/graphics/splash/loading/loading_frame.png'),'loadingBarImage':new ig['Image']('media/graphics/splash/loading/loading_bar.png'),'loadingBarSize':{
'x':0x168,'y':0x28
},'init':function(_0x3b7321,_0x443c6c){
this['parent'](_0x3b7321,_0x443c6c);
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['finished']=!0x0;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):(ig['splashLoader']=null,ig['system']['setGame'](MyGame));

},'tapToStartDiv':function(_0x1fb478){
this['desktopCoverDIV']=document['getElementById'](this['tapToStartDivId']);
if(!this['desktopCoverDIV']){
this['desktopCoverDIV']=document['createElement']('div');
this['desktopCoverDIV']['id']=this['tapToStartDivId'];
this['desktopCoverDIV']['setAttribute']('class','play');
this['desktopCoverDIV']['setAttribute']('style','position:\x20absolute;
\x20display:\x20block;
\x20z-index:\x20999999;
\x20background-color:\x20rgba(0,\x200,\x200,\x200);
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
(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x16d83c){
console['log'](_0x16d83c);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
ig['splashLoader']=null;
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x1fb478&&_0x1fb478();

});

}
},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop');
0x2>this['drawCheck']&&this['drawCheck']++;
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['fillRect'](0x0,0x0,ig['responsive']['width'],ig['responsive']['height']);
var _0x2649cb=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x1982b7=ig['responsive']['fillScale'];
ig['responsive']['drawScaledImage'](this['bg'],_0x2649cb['x'],_0x2649cb['y'],_0x1982b7,_0x1982b7,0.5,0.5);
this['finished']?this['coverStart']['draw'](_0x2649cb['x']-0.5*this['cover']['width'],_0x2649cb['y']-0.5*this['coverStart']['height']):(w=this['loadingBarSize']['x'],h=this['loadingBarSize']['y'],x=0.5*ig['responsive']['width']-w/0x2,y=0.65*ig['responsive']['height'],this['cover']['draw'](_0x2649cb['x']-0.5*this['cover']['width'],_0x2649cb['y']-0.5*this['cover']['height']),this['loadingFrameImage']['draw'](x,y,0x0,0x0,this['loadingBarSize']['x'],this['loadingBarSize']['y']),this['loadingBarImage']['draw'](x,y,0x0,0x0,this['loadingBarSize']['x']*this['_drawStatus'],this['loadingBarSize']['y']));

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x4fcf69){
for(var _0x39ec95=0x0;
_0x39ec95<this['length'];
++_0x39ec95)if(this[_0x39ec95]===_0x4fcf69)return _0x39ec95;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x5b8f40=[],_0x55b801=0x0;
_0x55b801<this['tweens']['length'];
_0x55b801++)this['tweens'][_0x55b801]['update'](),this['tweens'][_0x55b801]['complete']||_0x5b8f40['push'](this['tweens'][_0x55b801]);
this['tweens']=_0x5b8f40;

}
};
ig['Entity']['prototype']['tween']=function(_0x256276,_0x177d54,_0x4ccec9){
_0x256276=new ig['Tween'](this,_0x256276,_0x177d54,_0x4ccec9);
this['tweens']['push'](_0x256276);
return _0x256276;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x134a7e=0x0;
_0x134a7e<this['tweens']['length'];
_0x134a7e++)this['tweens'][_0x134a7e]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x376316=0x0;
_0x376316<this['tweens']['length'];
_0x376316++)this['tweens'][_0x376316]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x148cbb){
for(var _0x2dbc4d=0x0;
_0x2dbc4d<this['tweens']['length'];
_0x2dbc4d++)this['tweens'][_0x2dbc4d]['stop'](_0x148cbb);

};
ig['Tween']=function(_0x4a4653,_0x50c460,_0x49d739,_0x137b95){
var _0x5db1b6={

},_0x1ae090={

},_0xa9b1fc={

},_0xa64d35=0x0,_0x4e5fa9=!0x1,_0x330e1b=!0x1,_0x169db6=!0x1;
this['duration']=_0x49d739;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x137b95);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x5c85f5){
_0x169db6=_0x5c85f5;

};
this['initEnd']=function(_0xf4063c,_0x171468,_0x11ea2d){
if('object'!==typeof _0x171468[_0xf4063c])_0x11ea2d[_0xf4063c]=_0x171468[_0xf4063c];
else for(subprop in _0x171468[_0xf4063c])_0x11ea2d[_0xf4063c]||(_0x11ea2d[_0xf4063c]={

}),this['initEnd'](subprop,_0x171468[_0xf4063c],_0x11ea2d[_0xf4063c]);

};
this['initStart']=function(_0x5273b2,_0x434ab8,_0x4c57d2,_0x59494e){
if('object'!==typeof _0x4c57d2[_0x5273b2])'undefined'!==typeof _0x434ab8[_0x5273b2]&&(_0x59494e[_0x5273b2]=_0x4c57d2[_0x5273b2]);
else for(subprop in _0x4c57d2[_0x5273b2])_0x59494e[_0x5273b2]||(_0x59494e[_0x5273b2]={

}),'undefined'!==typeof _0x434ab8[_0x5273b2]&&this['initStart'](subprop,_0x434ab8[_0x5273b2],_0x4c57d2[_0x5273b2],_0x59494e[_0x5273b2]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0xa64d35=0x0;
-0x1==_0x4a4653['tweens']['indexOf'](this)&&_0x4a4653['tweens']['push'](this);
_0x330e1b=!0x0;
_0x4e5fa9=new ig['Timer']();
for(var _0x3dab34 in _0x50c460)this['initEnd'](_0x3dab34,_0x50c460,_0x1ae090);
for(_0x3dab34 in _0x1ae090)this['initStart'](_0x3dab34,_0x1ae090,_0x4a4653,_0x5db1b6),this['initDelta'](_0x3dab34,_0xa9b1fc,_0x4a4653,_0x1ae090);

};
this['initDelta']=function(_0x52f961,_0x43fa83,_0x20380c,_0x3af048){
if('object'!==typeof _0x3af048[_0x52f961])_0x43fa83[_0x52f961]=_0x3af048[_0x52f961]-_0x20380c[_0x52f961];
else for(subprop in _0x3af048[_0x52f961])_0x43fa83[_0x52f961]||(_0x43fa83[_0x52f961]={

}),this['initDelta'](subprop,_0x43fa83[_0x52f961],_0x20380c[_0x52f961],_0x3af048[_0x52f961]);

};
this['propUpdate']=function(_0x3ff8b1,_0xf0558b,_0x5841b0,_0x43f247,_0x4a02e1){
if('object'!==typeof _0x5841b0[_0x3ff8b1])_0xf0558b[_0x3ff8b1]='undefined'!=typeof _0x5841b0[_0x3ff8b1]?_0x5841b0[_0x3ff8b1]+_0x43f247[_0x3ff8b1]*_0x4a02e1:_0xf0558b[_0x3ff8b1];
else for(subprop in _0x5841b0[_0x3ff8b1])this['propUpdate'](subprop,_0xf0558b[_0x3ff8b1],_0x5841b0[_0x3ff8b1],_0x43f247[_0x3ff8b1],_0x4a02e1);

};
this['propSet']=function(_0x4e93c7,_0x5c43bd,_0x269a4c){
if('object'!==typeof _0x5c43bd[_0x4e93c7])_0x269a4c[_0x4e93c7]=_0x5c43bd[_0x4e93c7];
else for(subprop in _0x5c43bd[_0x4e93c7])_0x269a4c[_0x4e93c7]||(_0x269a4c[_0x4e93c7]={

}),this['propSet'](subprop,_0x5c43bd[_0x4e93c7],_0x269a4c[_0x4e93c7]);

};
this['update']=function(){
if(!_0x330e1b)return!0x1;
if(this['delay']){
if(_0x4e5fa9['delta']()<this['delay'])return;
this['delay']=0x0;
_0x4e5fa9['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0xf5e5b1=(_0x4e5fa9['delta']()+_0xa64d35)/this['duration'],_0xf5e5b1=0x1<_0xf5e5b1?0x1:_0xf5e5b1,_0x18a2c6=this['easing'](_0xf5e5b1);
for(property in _0xa9b1fc)this['propUpdate'](property,_0x4a4653,_0x5db1b6,_0xa9b1fc,_0x18a2c6);
if(0x1<=_0xf5e5b1){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete'](this['forceStop']);
_0x169db6&&_0x169db6['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x5db1b6)this['propSet'](property,_0x5db1b6,_0x4a4653);
_0xa64d35=0x0;
_0x4e5fa9['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0xf5e5b1={

};
_0x18a2c6={

};
ig['merge'](_0xf5e5b1,_0x1ae090);
ig['merge'](_0x18a2c6,_0x5db1b6);
ig['merge'](_0x5db1b6,_0xf5e5b1);
ig['merge'](_0x1ae090,_0x18a2c6);
for(property in _0x1ae090)this['initDelta'](property,_0xa9b1fc,_0x4a4653,_0x1ae090);
_0xa64d35=0x0;
_0x4e5fa9['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x4e5fa9&&_0x4e5fa9['delta']&&(_0xa64d35+=_0x4e5fa9['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x4e5fa9&&_0x4e5fa9['reset']&&_0x4e5fa9['reset']();

};
this['stop']=function(_0x4fe16b){
_0x4fe16b&&(this['loop']=this['complete']=this['paused']=!0x1,_0xa64d35+=_0x49d739,this['forceStop']=!0x0,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x4ebf00){
return _0x4ebf00;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x572c51){
return _0x572c51*_0x572c51;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x1d9033){
return-_0x1d9033*(_0x1d9033-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x357f7d){
return 0x1>(_0x357f7d*=0x2)?0.5*_0x357f7d*_0x357f7d:-0.5*(--_0x357f7d*(_0x357f7d-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x83d6b5){
return _0x83d6b5*_0x83d6b5*_0x83d6b5;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x3f96be){
return--_0x3f96be*_0x3f96be*_0x3f96be+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x38e41c){
return 0x1>(_0x38e41c*=0x2)?0.5*_0x38e41c*_0x38e41c*_0x38e41c:0.5*((_0x38e41c-=0x2)*_0x38e41c*_0x38e41c+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x3e3ebc){
return _0x3e3ebc*_0x3e3ebc*_0x3e3ebc*_0x3e3ebc;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x53bb8b){
return-(--_0x53bb8b*_0x53bb8b*_0x53bb8b*_0x53bb8b-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x1e7295){
return 0x1>(_0x1e7295*=0x2)?0.5*_0x1e7295*_0x1e7295*_0x1e7295*_0x1e7295:-0.5*((_0x1e7295-=0x2)*_0x1e7295*_0x1e7295*_0x1e7295-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x1d9d48){
return _0x1d9d48*_0x1d9d48*_0x1d9d48*_0x1d9d48*_0x1d9d48;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x2c16fc){
return(_0x2c16fc-=0x1)*_0x2c16fc*_0x2c16fc*_0x2c16fc*_0x2c16fc+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0xd2d30){
return 0x1>(_0xd2d30*=0x2)?0.5*_0xd2d30*_0xd2d30*_0xd2d30*_0xd2d30*_0xd2d30:0.5*((_0xd2d30-=0x2)*_0xd2d30*_0xd2d30*_0xd2d30*_0xd2d30+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x549fc4){
return-Math['cos'](_0x549fc4*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x4ecd74){
return Math['sin'](_0x4ecd74*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x5761aa){
return-0.5*(Math['cos'](Math['PI']*_0x5761aa)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x3eecd3){
return 0x0==_0x3eecd3?0x0:Math['pow'](0x2,0xa*(_0x3eecd3-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x308e31){
return 0x1==_0x308e31?0x1:-Math['pow'](0x2,-0xa*_0x308e31)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x572615){
return 0x0==_0x572615?0x0:0x1==_0x572615?0x1:0x1>(_0x572615*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x572615-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x572615-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x2db7f4){
return-(Math['sqrt'](0x1-_0x2db7f4*_0x2db7f4)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x106d1f){
return Math['sqrt'](0x1- --_0x106d1f*_0x106d1f);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x4c8b2d){
return 0x1>(_0x4c8b2d/=0.5)?-0.5*(Math['sqrt'](0x1-_0x4c8b2d*_0x4c8b2d)-0x1):0.5*(Math['sqrt'](0x1-(_0x4c8b2d-=0x2)*_0x4c8b2d)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x958f6f){
var _0x450bac,_0x176e44=0.1,_0x49244d=0.4;
if(0x0==_0x958f6f)return 0x0;
if(0x1==_0x958f6f)return 0x1;
_0x49244d||(_0x49244d=0.3);
!_0x176e44||0x1>_0x176e44?(_0x176e44=0x1,_0x450bac=_0x49244d/0x4):_0x450bac=_0x49244d/(0x2*Math['PI'])*Math['asin'](0x1/_0x176e44);
return-(_0x176e44*Math['pow'](0x2,0xa*(_0x958f6f-=0x1))*Math['sin'](0x2*(_0x958f6f-_0x450bac)*Math['PI']/_0x49244d));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x22b4aa){
var _0x83faf7,_0x1f1a40=0.1,_0x2d8250=0.4;
if(0x0==_0x22b4aa)return 0x0;
if(0x1==_0x22b4aa)return 0x1;
_0x2d8250||(_0x2d8250=0.3);
!_0x1f1a40||0x1>_0x1f1a40?(_0x1f1a40=0x1,_0x83faf7=_0x2d8250/0x4):_0x83faf7=_0x2d8250/(0x2*Math['PI'])*Math['asin'](0x1/_0x1f1a40);
return _0x1f1a40*Math['pow'](0x2,-0xa*_0x22b4aa)*Math['sin'](0x2*(_0x22b4aa-_0x83faf7)*Math['PI']/_0x2d8250)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x16b4b4){
var _0x56bdd8,_0x515792=0.1,_0x2393a3=0.4;
if(0x0==_0x16b4b4)return 0x0;
if(0x1==_0x16b4b4)return 0x1;
_0x2393a3||(_0x2393a3=0.3);
!_0x515792||0x1>_0x515792?(_0x515792=0x1,_0x56bdd8=_0x2393a3/0x4):_0x56bdd8=_0x2393a3/(0x2*Math['PI'])*Math['asin'](0x1/_0x515792);
return 0x1>(_0x16b4b4*=0x2)?-0.5*_0x515792*Math['pow'](0x2,0xa*(_0x16b4b4-=0x1))*Math['sin'](0x2*(_0x16b4b4-_0x56bdd8)*Math['PI']/_0x2393a3):0.5*_0x515792*Math['pow'](0x2,-0xa*(_0x16b4b4-=0x1))*Math['sin'](0x2*(_0x16b4b4-_0x56bdd8)*Math['PI']/_0x2393a3)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x24d86b){
return _0x24d86b*_0x24d86b*(2.70158*_0x24d86b-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x10b183){
return(_0x10b183-=0x1)*_0x10b183*(2.70158*_0x10b183+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x4fb1d7){
return 0x1>(_0x4fb1d7*=0x2)?0.5*_0x4fb1d7*_0x4fb1d7*(3.5949095*_0x4fb1d7-2.5949095):0.5*((_0x4fb1d7-=0x2)*_0x4fb1d7*(3.5949095*_0x4fb1d7+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x513ed9){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x513ed9);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x4ba063){
return(_0x4ba063/=0x1)<0x1/2.75?7.5625*_0x4ba063*_0x4ba063:_0x4ba063<0x2/2.75?7.5625*(_0x4ba063-=1.5/2.75)*_0x4ba063+0.75:_0x4ba063<2.5/2.75?7.5625*(_0x4ba063-=2.25/2.75)*_0x4ba063+0.9375:7.5625*(_0x4ba063-=2.625/2.75)*_0x4ba063+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x169437){
return 0.5>_0x169437?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x169437):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x169437-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x144c3e,_0x1b4ee8){
var _0x30d0d4=_0x144c3e['length']-0x1,_0x1dc00f=_0x30d0d4*_0x1b4ee8,_0x5e509a=Math['floor'](_0x1dc00f),_0x8199a7=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x1b4ee8?_0x8199a7(_0x144c3e[0x0],_0x144c3e[0x1],_0x1dc00f):0x1<_0x1b4ee8?_0x8199a7(_0x144c3e[_0x30d0d4],_0x144c3e[_0x30d0d4-0x1],_0x30d0d4-_0x1dc00f):_0x8199a7(_0x144c3e[_0x5e509a],_0x144c3e[_0x5e509a+0x1>_0x30d0d4?_0x30d0d4:_0x5e509a+0x1],_0x1dc00f-_0x5e509a);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x30daf6){
this['standing']=!0x1;
_0x30daf6['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x30daf6['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x30daf6['collision']['slope']){
var _0x587fc3=_0x30daf6['collision']['slope'];
if(0x0<this['bounciness']){
var _0x659ae8=this['vel']['x']*_0x587fc3['nx']+this['vel']['y']*_0x587fc3['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x587fc3['nx']*_0x659ae8)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x587fc3['ny']*_0x659ae8)*this['bounciness'];

}else _0x659ae8=(this['vel']['x']*_0x587fc3['x']+this['vel']['y']*_0x587fc3['y'])/(_0x587fc3['x']*_0x587fc3['x']+_0x587fc3['y']*_0x587fc3['y']),this['vel']['x']=_0x587fc3['x']*_0x659ae8,this['vel']['y']=_0x587fc3['y']*_0x659ae8,_0x587fc3=Math['atan2'](_0x587fc3['x'],_0x587fc3['y']),_0x587fc3>this['slopeStanding']['min']&&_0x587fc3<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x30daf6['pos']['x'];
this['pos']['y']=_0x30daf6['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x409e46){
for(var _0x2be4e1=0x0;
_0x2be4e1<this['length'];
++_0x2be4e1)if(this[_0x2be4e1]===_0x409e46)return _0x2be4e1;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x4b607e){
this['_tweens']['push'](_0x4b607e);

},'remove':function(_0x5034b2){
_0x5034b2=this['_tweens']['indexOf'](_0x5034b2);
-0x1!==_0x5034b2&&this['_tweens']['splice'](_0x5034b2,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x5bf205=0x0,_0x4ee23f=null;
_0x5bf205<this['_tweens']['length'];
)_0x4ee23f=this['_tweens'][_0x5bf205],_0x4ee23f['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x4ee23f),_0x4ee23f['pause']()),_0x5bf205++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x2f0daa=0x0;
_0x2f0daa<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x2f0daa]['resume'](),_0x2f0daa++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x25839f,_0x35d421){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x200440=0x0;
for(_0x25839f=void 0x0!==_0x25839f?_0x25839f:ig['game']['tweens']['now']();
_0x200440<this['_tweens']['length'];
)this['_tweens'][_0x200440]['update'](_0x25839f)||_0x35d421?_0x200440++:this['_tweens']['splice'](_0x200440,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x2e3500){
this['_object']=_0x2e3500;

},'to':function(_0x4932ef,_0x45a65d){
this['_valuesEnd']=_0x4932ef;
void 0x0!==_0x45a65d&&(this['_duration']=_0x45a65d);
return this;

},'start':function(_0x24625a){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x24625a?_0x24625a:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x1cc145 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x1cc145]instanceof Array){
if(0x0===this['_valuesEnd'][_0x1cc145]['length'])continue;
this['_valuesEnd'][_0x1cc145]=[this['_object'][_0x1cc145]]['concat'](this['_valuesEnd'][_0x1cc145]);

}void 0x0!==this['_object'][_0x1cc145]&&(this['_valuesStart'][_0x1cc145]=this['_object'][_0x1cc145],!0x1===this['_valuesStart'][_0x1cc145]instanceof Array&&(this['_valuesStart'][_0x1cc145]*=0x1),this['_valuesStartRepeat'][_0x1cc145]=this['_valuesStart'][_0x1cc145]||0x0);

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
var _0x49850e=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x49850e;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x5d36ea=0x0,_0x2524f4=this['_chainedTweens']['length'];
_0x5d36ea<_0x2524f4;
_0x5d36ea++)this['_chainedTweens'][_0x5d36ea]['stop']();

},'delay':function(_0x1e5ec0){
this['_delayTime']=_0x1e5ec0;
return this;

},'repeat':function(_0x3eb383){
this['_repeat']=_0x3eb383;
return this;

},'repeatDelay':function(_0x100fc9){
this['_repeatDelayTime']=_0x100fc9;
return this;

},'yoyo':function(_0xcb56f6){
this['_yoyo']=_0xcb56f6;
return this;

},'easing':function(_0x406710){
this['_easingFunction']=_0x406710;
return this;

},'interpolation':function(_0x14e2ca){
this['_interpolationFunction']=_0x14e2ca;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x5adb7c){
this['_onStartCallback']=_0x5adb7c;
return this;

},'onUpdate':function(_0x1d85fb){
this['_onUpdateCallback']=_0x1d85fb;
return this;

},'onComplete':function(_0x241247){
this['_onCompleteCallback']=_0x241247;
return this;

},'onStop':function(_0x1b0323){
this['_onStopCallback']=_0x1b0323;
return this;

},'onPause':function(_0x5ac065){
this['_onPauseCallback']=_0x5ac065;
return this;

},'onResume':function(_0x4acfd0){
this['_onResumeCallback']=_0x4acfd0;
return this;

},'update':function(_0x29b2fb){
var _0x32aa91,_0x272fe3,_0x25fdc4;
if(_0x29b2fb<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x272fe3=(_0x29b2fb-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x272fe3=0x1<_0x272fe3?0x1:_0x272fe3;
_0x25fdc4=this['_easingFunction'](_0x272fe3);
for(_0x32aa91 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x32aa91]){
var _0x30b2c6=this['_valuesStart'][_0x32aa91]||0x0,_0x2a0c39=this['_valuesEnd'][_0x32aa91];
_0x2a0c39 instanceof Array?this['_object'][_0x32aa91]=this['_interpolationFunction'](_0x2a0c39,_0x25fdc4):('string'===typeof _0x2a0c39&&(_0x2a0c39='+'===_0x2a0c39['charAt'](0x0)||'-'===_0x2a0c39['charAt'](0x0)?_0x30b2c6+parseFloat(_0x2a0c39):parseFloat(_0x2a0c39)),'number'===typeof _0x2a0c39&&(this['_object'][_0x32aa91]=_0x30b2c6+(_0x2a0c39-_0x30b2c6)*_0x25fdc4));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x25fdc4);
if(0x1===_0x272fe3)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x32aa91 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x32aa91]&&(this['_valuesStartRepeat'][_0x32aa91]=_valuesStartRepeat[_0x32aa91]+parseFloat(_valuesEnd[_0x32aa91])),this['_yoyo']&&(_0x272fe3=this['_valuesStartRepeat'][_0x32aa91],this['_valuesStartRepeat'][_0x32aa91]=this['_valuesEnd'][_0x32aa91],this['_valuesEnd'][_0x32aa91]=_0x272fe3),this['_valuesStart'][_0x32aa91]=this['_valuesStartRepeat'][_0x32aa91];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x29b2fb+this['_repeatDelayTime']:_0x29b2fb+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x29b2fb=0x0;
for(_0x32aa91=this['_chainedTweens']['length'];
_0x29b2fb<_0x32aa91;
_0x29b2fb++)this['_chainedTweens'][_0x29b2fb]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x4e6a45=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x285318,_0x563906){
var _0x4f14f0=_0x285318['length']-0x1,_0x405daa=_0x4f14f0*_0x563906,_0x508e01=Math['floor'](_0x405daa),_0x8fd071=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x563906?_0x8fd071(_0x285318[0x0],_0x285318[0x1],_0x405daa):0x1<_0x563906?_0x8fd071(_0x285318[_0x4f14f0],_0x285318[_0x4f14f0-0x1],_0x4f14f0-_0x405daa):_0x8fd071(_0x285318[_0x508e01],_0x285318[_0x508e01+0x1>_0x4f14f0?_0x4f14f0:_0x508e01+0x1],_0x405daa-_0x508e01);

},'Bezier':function(_0x3e555a,_0xfd12fb){
for(var _0x223c40=0x0,_0x12d43b=_0x3e555a['length']-0x1,_0x4c79d5=Math['pow'],_0x53390b=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0xe304d=0x0;
_0xe304d<=_0x12d43b;
_0xe304d++)_0x223c40+=_0x4c79d5(0x1-_0xfd12fb,_0x12d43b-_0xe304d)*_0x4c79d5(_0xfd12fb,_0xe304d)*_0x3e555a[_0xe304d]*_0x53390b(_0x12d43b,_0xe304d);
return _0x223c40;

},'CatmullRom':function(_0x1f996b,_0x25ecd3){
var _0x2d88b4=_0x1f996b['length']-0x1,_0x1a316d=_0x2d88b4*_0x25ecd3,_0xb146c=Math['floor'](_0x1a316d),_0x4d0137=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x1f996b[0x0]===_0x1f996b[_0x2d88b4]?(0x0>_0x25ecd3&&(_0xb146c=Math['floor'](_0x1a316d=_0x2d88b4*(0x1+_0x25ecd3))),_0x4d0137(_0x1f996b[(_0xb146c-0x1+_0x2d88b4)%_0x2d88b4],_0x1f996b[_0xb146c],_0x1f996b[(_0xb146c+0x1)%_0x2d88b4],_0x1f996b[(_0xb146c+0x2)%_0x2d88b4],_0x1a316d-_0xb146c)):0x0>_0x25ecd3?_0x1f996b[0x0]-(_0x4d0137(_0x1f996b[0x0],_0x1f996b[0x0],_0x1f996b[0x1],_0x1f996b[0x1],-_0x1a316d)-_0x1f996b[0x0]):0x1<_0x25ecd3?_0x1f996b[_0x2d88b4]-(_0x4d0137(_0x1f996b[_0x2d88b4],_0x1f996b[_0x2d88b4],_0x1f996b[_0x2d88b4-0x1],_0x1f996b[_0x2d88b4-0x1],_0x1a316d-_0x2d88b4)-_0x1f996b[_0x2d88b4]):_0x4d0137(_0x1f996b[_0xb146c?_0xb146c-0x1:0x0],_0x1f996b[_0xb146c],_0x1f996b[_0x2d88b4<_0xb146c+0x1?_0x2d88b4:_0xb146c+0x1],_0x1f996b[_0x2d88b4<_0xb146c+0x2?_0x2d88b4:_0xb146c+0x2],_0x1a316d-_0xb146c);

},'Utils':{
'Linear':function(_0x194414,_0x553c98,_0x35d638){
return(_0x553c98-_0x194414)*_0x35d638+_0x194414;

},'Bernstein':function(_0x5f4de5,_0x37edbe){
var _0x6b3e30=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x6b3e30(_0x5f4de5)/_0x6b3e30(_0x37edbe)/_0x6b3e30(_0x5f4de5-_0x37edbe);

},'Factorial':function(_0x16398a){
var _0x462ffc=0x1;
if(_0x4e6a45[_0x16398a])return _0x4e6a45[_0x16398a];
for(var _0x59dfaa=_0x16398a;
0x1<_0x59dfaa;
_0x59dfaa--)_0x462ffc*=_0x59dfaa;
return _0x4e6a45[_0x16398a]=_0x462ffc;

},'CatmullRom':function(_0x182e83,_0x5df639,_0x3e9aea,_0xb1648c,_0x5b0296){
_0x182e83=0.5*(_0x3e9aea-_0x182e83);
_0xb1648c=0.5*(_0xb1648c-_0x5df639);
var _0x3c3890=_0x5b0296*_0x5b0296;
return(0x2*_0x5df639-0x2*_0x3e9aea+_0x182e83+_0xb1648c)*_0x5b0296*_0x3c3890+(-0x3*_0x5df639+0x3*_0x3e9aea-0x2*_0x182e83-_0xb1648c)*_0x3c3890+_0x182e83*_0x5b0296+_0x5df639;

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

}var _0x573620=getQueryVariable('webview');
if(_0x573620)switch(_0x573620){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x573620=getQueryVariable('debug'))switch(_0x573620){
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
'init':function(_0x1510cc,_0x30e3f6){
this['game']=_0x1510cc;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x30e3f6);

},'loadLevel':function(_0x398d30){
for(var _0xbf8c91 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x1c35f9=ig['domHandler']['getElementById']('#'+_0xbf8c91);
ig['domHandler']['hide'](_0x1c35f9);

}this['currentLevel']=_0x398d30;
this['game']['loadLevel'](this['levels'][_0x398d30]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x338895){
this['currentLevel']=_0x338895;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x338895]);
return!0x0;

},'append':function(_0x158946){
newLevels=[];
return'object'===typeof _0x158946?(_0x158946['constructor']===[]['constructor']?newLevels=_0x158946:newLevels[0x0]=_0x158946,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x30f535){
var _0x1dca09=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x30f535&&(_0x1dca09=i);
return 0x0<=_0x1dca09?this['loadLevel'](_0x1dca09):!0x1;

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

},'isSet':function(_0x2922ac){
return null!==this['get'](_0x2922ac);

},'initUnset':function(_0x2c74a1,_0x8df8d5){
null===this['get'](_0x2c74a1)&&this['set'](_0x2c74a1,_0x8df8d5);

},'get':function(_0x32e013){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x32e013));

}catch(_0x223281){
return window['localStorage']['getItem'](_0x32e013);

}
},'getInt':function(_0x47916c){
return~~this['get'](_0x47916c);

},'getFloat':function(_0x5703fb){
return parseFloat(this['get'](_0x5703fb));

},'getBool':function(_0x384782){
return!!this['get'](_0x384782);

},'key':function(_0x4355be){
return this['isCapable']()?window['localStorage']['key'](_0x4355be):null;

},'set':function(_0x2acfa8,_0xf0f2e7){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x2acfa8,JSON['stringify'](_0xf0f2e7));

}catch(_0x586423){
console['log'](_0x586423);

}
},'setHighest':function(_0x1c7606,_0x49774a){
_0x49774a>this['getFloat'](_0x1c7606)&&this['set'](_0x1c7606,_0x49774a);

},'remove':function(_0xb93b91){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0xb93b91);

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

}catch(_0x3eee1d){

}
},'requestFullscreen':function(){
var _0x50a3e6=document['documentElement'];
_0x50a3e6['requestFullscreen']?_0x50a3e6['requestFullscreen']():_0x50a3e6['webkitRequestFullscreen']?_0x50a3e6['webkitRequestFullscreen']():_0x50a3e6['mozRequestFullScreen']?_0x50a3e6['mozRequestFullScreen']():_0x50a3e6['msRequestFullscreen']?_0x50a3e6['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x235b91){
var _0x507353=ig['Fullscreen']['divs'],_0xddc28a;
for(_0xddc28a in _0x507353)_0x507353=ig['domHandler']['getElementById']('#'+_0xddc28a),ig['domHandler']['hide'](_0x507353);
return this['parent'](_0x235b91);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x5d84b6=ig['Fullscreen']['divs'],_0x274fd3;
for(_0x274fd3 in _0x5d84b6){
var _0x17136e=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x13762a=ig['domHandler']['getElementById']('#'+_0x274fd3),_0x385214=_0x5d84b6[_0x274fd3]['entity_pos_x'],_0x42a393=_0x5d84b6[_0x274fd3]['entity_pos_y'],_0x374193=_0x5d84b6[_0x274fd3]['width'],_0x318f9c=_0x5d84b6[_0x274fd3]['height'],_0x197388=ig['domHandler']['getElementById']('#canvas'),_0x374514=ig['domHandler']['getOffsets'](_0x197388);
ig['ua']['mobile']?(_0x197388=_0x374514['left'],_0x374514=_0x374514['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x385214=Math['floor'](_0x197388+_0x385214*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x42a393=Math['floor'](_0x374514+_0x42a393*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x374193=Math['floor'](_0x374193*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x318f9c=Math['floor'](_0x318f9c*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x385214=Math['floor'](_0x385214*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x42a393=Math['floor'](_0x42a393*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x374193=Math['floor'](_0x374193*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x318f9c=Math['floor'](_0x318f9c*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x197388=_0x374514['left'],_0x374514=_0x374514['top'],_0x385214=Math['floor'](_0x197388+_0x385214*_0x17136e)+'px',_0x42a393=Math['floor'](_0x374514+_0x42a393*_0x17136e)+'px',_0x374193=Math['floor'](_0x374193*_0x17136e)+'px',_0x318f9c=Math['floor'](_0x318f9c*_0x17136e)+'px');
ig['domHandler']['css'](_0x13762a,{
'float':'left','position':'absolute','left':_0x385214,'top':_0x42a393,'width':_0x374193,'height':_0x318f9c,'z-index':0x3
});
_0x5d84b6[_0x274fd3]['font-size']&&ig['domHandler']['css'](_0x13762a,{
'font-size':_0x5d84b6[_0x274fd3]['font-size']*_0x17136e+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0x2710,'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0xef058c,_0x60e75b,_0x429deb){
this['parent'](_0xef058c,_0x60e75b,_0x429deb);
ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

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

},'show':function(){
this['identifier']='fullscreen-button-layer';
var _0x1bb46b=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x1bb46b&&ig['domHandler']['show'](_0x1bb46b);

},'hide':function(){
this['identifier']='fullscreen-button-layer';
var _0x437656=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x437656&&ig['domHandler']['hide'](_0x437656);

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0xfa0f3f=ig['domHandler']['getElementById']('#'+this['identifier']);
_0xfa0f3f?(ig['domHandler']['show'](_0xfa0f3f),ig['domHandler']['attr'](_0xfa0f3f,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(){
this['parent']();
this['isReady']&&(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x3cc08a=this['identifier'],_0x1eaefd=this['invisImagePath'],_0x3fa0e2=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x3fa0e2,'id',_0x3cc08a);
ig['domHandler']['attr'](_0x3fa0e2,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x44200b=ig['domHandler']['create']('a'),_0x19867d=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x19867d,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x19867d,'src',_0x1eaefd);
_0x1eaefd=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x1a701e=ig['domHandler']['getElementById']('#canvas'),_0x209a8c=ig['domHandler']['getOffsets'](_0x1a701e),_0x1a701e=_0x209a8c['left'],_0x209a8c=_0x209a8c['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x1a701e=Math['floor'](_0x1a701e+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x209a8c=Math['floor'](_0x209a8c+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x428d75=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1eaefd=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x1a701e=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x209a8c=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x428d75=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1eaefd=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x1a701e=ig['domHandler']['getElementById']('#canvas'),_0x209a8c=ig['domHandler']['getOffsets'](_0x1a701e),_0x1a701e=_0x209a8c['left'],_0x209a8c=_0x209a8c['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x1a701e=Math['floor'](_0x1a701e+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x209a8c=Math['floor'](_0x209a8c+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x428d75=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1eaefd=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x1a701e=Math['floor'](_0x1a701e+this['pos']['x']*_0x1eaefd)+'px',_0x209a8c=Math['floor'](_0x209a8c+this['pos']['y']*_0x1eaefd)+'px',_0x428d75=Math['floor'](this['size']['x']*_0x1eaefd)+'px',_0x1eaefd=Math['floor'](this['size']['y']*_0x1eaefd)+'px');
ig['domHandler']['css'](_0x3fa0e2,{
'float':'left','position':'absolute','left':_0x1a701e,'top':_0x209a8c,'width':_0x428d75,'height':_0x1eaefd,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x3fa0e2,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x44200b,_0x19867d);
ig['domHandler']['appendChild'](_0x3fa0e2,_0x44200b);
ig['domHandler']['appendToBody'](_0x3fa0e2);
ig['Fullscreen']['divs'][_0x3cc08a]={

};
ig['Fullscreen']['divs'][_0x3cc08a]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x3cc08a]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x3cc08a]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x3cc08a]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x731119,_0x4eed4b,_0xef629a){
switch(_0xef629a){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x731119,_0x4eed4b);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x731119,_0x4eed4b);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x731119,_0x4eed4b);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x731119,_0x4eed4b);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x731119,_0x4eed4b);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x731119,_0x4eed4b);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x731119,_0x4eed4b);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x731119,_0x4eed4b);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x731119,_0x4eed4b);
default:return this['toAnchorDefault'](_0x731119,_0x4eed4b);

}
},'toAnchorDefault':function(_0x516071,_0x2342d6){
return{
'x':_0x516071+(this['width']-this['originalWidth'])/0x2,'y':_0x2342d6+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x20c2dc,_0x5240b4){
return{
'x':_0x20c2dc+this['halfWidth'],'y':_0x5240b4+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x17652f,_0x48c59e){
return{
'x':_0x17652f,'y':_0x48c59e+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x3f6744,_0x394aae){
return{
'x':_0x3f6744+this['halfWidth'],'y':_0x394aae
};

},'toAnchorRightMiddle':function(_0x15e517,_0x98d9d5){
return{
'x':_0x15e517+this['width'],'y':_0x98d9d5+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x5d6ec2,_0x20595c){
return{
'x':_0x5d6ec2+this['halfWidth'],'y':_0x20595c+this['height']
};

},'toAnchorTopLeft':function(_0x3f7997,_0xc17dd9){
return{
'x':_0x3f7997,'y':_0xc17dd9
};

},'toAnchorBottomLeft':function(_0x1bbbf4,_0x4b8eb7){
return{
'x':_0x1bbbf4,'y':_0x4b8eb7+this['height']
};

},'toAnchorTopRight':function(_0x21366c,_0x1fa8ef){
return{
'x':_0x21366c+this['width'],'y':_0x1fa8ef
};

},'toAnchorBottomRight':function(_0xfda067,_0x282454){
return{
'x':_0xfda067+this['width'],'y':_0x282454+this['height']
};

},'localToAnchorCenterMiddle':function(_0x1ce2ad,_0x184246){
return{
'x':_0x1ce2ad-this['halfWidth'],'y':_0x184246-this['halfHeight']
};

},'toLocalPos':function(_0x3df159){
return new Vector2(_0x3df159['x']+this['halfWidth'],_0x3df159['y']+this['halfHeight']);

},'drawScaledImage':function(_0x549940,_0x468685,_0x5f582e,_0x12ba25,_0x5b2901,_0x138162,_0x19e5a2){
_0x138162||(_0x138162=0x0);
_0x19e5a2||(_0x19e5a2=0x0);
var _0x1d78ee=ig['system']['context'];
_0x1d78ee['save']();
_0x1d78ee['translate'](_0x468685,_0x5f582e);
(0x1!=_0x12ba25||0x1!=_0x5b2901)&&_0x1d78ee['scale'](_0x12ba25,_0x5b2901);
_0x549940['draw'](-_0x549940['width']*_0x138162,-_0x549940['height']*_0x19e5a2);
_0x1d78ee['restore']();

},'drawPartImageBotToTop':function(_0x37975a,_0x4dcbd6,_0x583140,_0x53b268,_0x52a4fe,_0x398d1f,_0xa9da07,_0x1b7abf){
_0x398d1f||(_0x398d1f=0x0);
_0xa9da07||(_0xa9da07=0x0);
var _0x540afd=ig['system']['context'];
_0x540afd['save']();
_0x540afd['translate'](_0x4dcbd6,_0x583140+_0x37975a['height']*(0x1-_0x1b7abf)*_0x52a4fe);
(0x1!=_0x53b268||0x1!=_0x52a4fe)&&_0x540afd['scale'](_0x53b268,_0x52a4fe);
_0x37975a['draw'](-_0x37975a['width']*_0x398d1f,-_0x37975a['height']*_0xa9da07,0x0,_0x37975a['height']*(0x1-_0x1b7abf),_0x37975a['width'],_0x37975a['height']*_0x1b7abf);
_0x540afd['restore']();

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']),ig['responsive']['originalWidth']=this['mobile']['actualResolution']['x'],ig['responsive']['originalHeight']=this['mobile']['actualResolution']['y']);
var _0x2ccfc4=window['innerWidth'],_0x28b6fb=window['innerHeight'],_0x1039f7=_0x2ccfc4/_0x28b6fb,_0x45c98f=this['originalResolution']['x']/this['originalResolution']['y'],_0x38d921=0x0,_0x14467c=0x0;
this['windowSize']=new Vector2(_0x2ccfc4,_0x28b6fb);
_0x1039f7<_0x45c98f?(_0x38d921=this['originalResolution']['x'],_0x14467c=_0x38d921/_0x1039f7,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x14467c/this['originalResolution']['y']):(_0x14467c=this['originalResolution']['y'],_0x38d921=_0x14467c*_0x1039f7,ig['responsive']['scaleX']=_0x38d921/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1);
this['scaleRatioMultiplier']=new Vector2(_0x2ccfc4/_0x38d921,_0x28b6fb/_0x14467c);
this['desktop']['actualResolution']=new Vector2(_0x38d921,_0x14467c);
this['mobile']['actualResolution']=new Vector2(_0x38d921,_0x14467c);
this['desktop']['actualSize']=new Vector2(_0x2ccfc4,_0x28b6fb);
this['mobile']['actualSize']=new Vector2(_0x2ccfc4,_0x28b6fb);
ig['responsive']['width']=_0x38d921;
ig['responsive']['height']=_0x14467c;
ig['responsive']['halfWidth']=_0x38d921/0x2;
ig['responsive']['halfHeight']=_0x14467c/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);
ig['responsive']['scaleRatioMultiplier']=new Vector2(_0x2ccfc4/_0x38d921,_0x28b6fb/_0x14467c);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x5b20bd=0x0;
_0x5b20bd<this['coreDivsToResize']['length'];
_0x5b20bd++){
var _0x291fa2=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x5b20bd]),_0x6dc611=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x2fbc1a=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x6dc611&&(_0x6dc611=0x0);
0x0>_0x2fbc1a&&(_0x2fbc1a=0x0);
ig['domHandler']['resizeOffset'](_0x291fa2,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x6dc611,_0x2fbc1a);

}for(var _0x6c76ee in this['adsToResize'])_0x5b20bd=ig['domHandler']['getElementById']('#'+_0x6c76ee),_0x291fa2=ig['domHandler']['getElementById']('#'+_0x6c76ee+'-Box'),_0x6dc611=(window['innerWidth']-this['adsToResize'][_0x6c76ee]['box-width'])/0x2+'px',_0x2fbc1a=(window['innerHeight']-this['adsToResize'][_0x6c76ee]['box-height'])/0x2+'px',_0x5b20bd&&ig['domHandler']['css'](_0x5b20bd,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x291fa2&&ig['domHandler']['css'](_0x291fa2,{
'left':_0x6dc611,'top':_0x2fbc1a
});
_0x5b20bd=ig['domHandler']['getElementById']('#canvas');
_0x291fa2=ig['domHandler']['getOffsets'](_0x5b20bd);
_0x5b20bd=_0x291fa2['left'];
_0x291fa2=_0x291fa2['top'];
_0x6dc611=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x6c76ee in this['dynamicClickableEntityDivs'])_0x2fbc1a=ig['domHandler']['getElementById']('#'+_0x6c76ee),ig['domHandler']['css'](_0x2fbc1a,{
'float':'left','position':'absolute','left':Math['floor'](_0x5b20bd+this['dynamicClickableEntityDivs'][_0x6c76ee]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x291fa2+this['dynamicClickableEntityDivs'][_0x6c76ee]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x6c76ee]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x6c76ee]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x6c76ee]['font-size']&&ig['domHandler']['css'](_0x2fbc1a,{
'font-size':this['dynamicClickableEntityDivs'][_0x6c76ee]['font-size']*_0x6dc611+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
ig&&ig['game']&&(ig['game']['update'](),ig['game']['draw']());
ig&&ig['splashLoader']&&ig['splashLoader']['draw']();

}
});
ig['Entity']['inject']({
'init':function(_0xe1679b,_0x1966af,_0x57f586){
this['parent'](_0xe1679b,_0x1966af,_0x57f586);
this['anchorType']='none';
this['anchoredPositionX']=_0xe1679b;
this['anchoredPositionY']=_0x1966af;
this['responsiveWidth']=ig['responsive']['width'];
this['responsiveHeight']=ig['responsive']['height'];

},'setAnchoredPosition':function(_0x506975,_0x1fb672,_0x13b64a){
this['responsiveWidth']=ig['responsive']['width'];
this['responsiveHeight']=ig['responsive']['height'];
_0x13b64a||(_0x13b64a='default');
this['anchorType']=_0x13b64a;
this['anchoredPositionX']=_0x506975;
this['anchoredPositionY']=_0x1fb672;
''!=this['anchorType']&&'none'!=this['anchorType']&&(_0x506975=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']),this['pos']['x']=_0x506975['x'],this['pos']['y']=_0x506975['y']);
'function'==typeof this['setAnchoredPositionChild']&&this['setAnchoredPositionChild']();

},'updateAnchoredPosition':function(){
if(''!=this['anchorType']&&'none'!=this['anchorType']){
this['responsiveWidth']!=ig['responsive']['width']&&(this['anchoredPositionX']*=ig['responsive']['width']/this['responsiveWidth'],this['responsiveWidth']=ig['responsive']['width']);
this['responsiveHeight']!=ig['responsive']['height']&&(this['anchoredPositionY']*=ig['responsive']['height']/this['responsiveHeight'],this['responsiveHeight']=ig['responsive']['height']);
var _0x3e246f=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x3e246f['x'];
this['pos']['y']=_0x3e246f['y'];

}
},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x102e57=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x102e57['x'];
this['pos']['y']=_0x102e57['y'];

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x2bf8d5,_0x57998c,_0x80a52d,_0x21639d){
this['r']=_0x2bf8d5||0x0;
this['g']=_0x57998c||0x0;
this['b']=_0x80a52d||0x0;
this['a']=_0x21639d||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x39e66b=this['r']['toString'](0x10),_0x34828e=this['g']['toString'](0x10),_0x5ac7c3=this['b']['toString'](0x10);
0x2>_0x39e66b['length'];
)_0x39e66b='0'+_0x39e66b;
for(;
0x2>_0x34828e['length'];
)_0x34828e='0'+_0x34828e;
for(;
0x2>_0x5ac7c3['length'];
)_0x5ac7c3='0'+_0x5ac7c3;
return'#'+_0x39e66b+_0x34828e+_0x5ac7c3;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x3a82d4,_0xd0677,_0x539e8c){
this['parent'](_0x3a82d4,_0xd0677,_0x539e8c);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x3a82d4=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0xd0677=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x3a82d4['chain'](_0xd0677);
_0x3a82d4['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x2ecfa4){
for(k in dynamicClickableEntityDivs)if(k==_0x2ecfa4)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x522347,_0x2f8e5a,_0x4d561a){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x522347)?(ig['game']['showOverlay']([_0x522347]),$('#'+_0x522347)['find']('[href]')['attr']('href',_0x2f8e5a)):this['createClickableOutboundLayer'](_0x522347,_0x2f8e5a,'media/graphics/misc/invisible.png',_0x4d561a));

},'createClickableOutboundLayer':function(_0x50ef91,_0x4b58ef,_0xb643fd,_0x2e8045){
var _0x82ef22=ig['$new']('div');
_0x82ef22['id']=_0x50ef91;
document['body']['appendChild'](_0x82ef22);
_0x82ef22=$('#'+_0x82ef22['id']);
_0x82ef22['css']('float','left');
_0x82ef22['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x40a5f4=window['innerHeight']/mobileHeight,_0x46ca17=window['innerWidth']/mobileWidth;
_0x82ef22['css']('left',this['pos']['x']*_0x46ca17);
_0x82ef22['css']('top',this['pos']['y']*_0x40a5f4);
_0x82ef22['css']('width',this['size']['x']*_0x46ca17);
_0x82ef22['css']('height',this['size']['y']*_0x40a5f4);

}else _0x40a5f4=w/0x2-destW/0x2,_0x46ca17=h/0x2-destH/0x2,console['log'](_0x40a5f4,_0x46ca17),_0x82ef22['css']('left',_0x40a5f4+this['pos']['x']*multiplier),_0x82ef22['css']('top',_0x46ca17+this['pos']['y']*multiplier),_0x82ef22['css']('width',this['size']['x']*multiplier),_0x82ef22['css']('height',this['size']['y']*multiplier);
_0x2e8045?_0x82ef22['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x4b58ef+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xb643fd+'\x27></a>'):_0x82ef22['html']('<a\x20href=\x27'+_0x4b58ef+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xb643fd+'\x27></a>');
dynamicClickableEntityDivs[_0x50ef91]={

};
dynamicClickableEntityDivs[_0x50ef91]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x50ef91]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x50ef91]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x50ef91]['entity_pos_y']=this['pos']['y'];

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
'zIndex':0x2328,'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'visible':!0x0,'isEnabled':!0x0,'isClicking':!0x1,'btnCallback':null,'init':function(_0x460739,_0x25d052,_0x392ad0){
this['parent'](_0x460739,_0x25d052,_0x392ad0);
this['btnCallback']=_0x392ad0['btnCallback'];

},'setupParent':function(_0xc9a008){
this['parentEntity']||(this['parentEntity']=_0xc9a008,this['zIndex']+=this['parentEntity']['zIndex']);

},'clicked':function(){
if(!this['isEnabled'])return!0x1;
ig['soundHandler']['sfxPlayer']['stop']('buttonRelease');
ig['soundHandler']['sfxPlayer']['play']('buttonClick');
return this['isClicking']=!0x0;

},'clicking':function(){

},'leave':function(){
if(!this['isClicking'])return!0x1;
ig['soundHandler']['sfxPlayer']['stop']('buttonClick');
ig['soundHandler']['sfxPlayer']['play']('buttonRelease');
this['isClicking']=!0x1;
return!0x0;

},'released':function(){
if(!this['isClicking'])return!0x1;
ig['soundHandler']['sfxPlayer']['stop']('buttonClick');
ig['soundHandler']['sfxPlayer']['play']('buttonRelease');
this['isClicking']=!0x1;
'function'==typeof this['btnCallback']&&this['btnCallback']();
return!0x0;

},'update':function(){
this['parent']();

},'draw':function(){
this['visible']&&this['parent']();

},'previousEnable':!0x0,'setVisible':function(_0x4db9f9){
(this['visible']=_0x4db9f9)?(this['isEnabled']=this['previousEnable']||!0x0,this['previousEnable']=null):(this['previousEnable']=this['isEnabled'],this['isEnabled']=!0x1);

},'enable':function(){
this['isEnabled']=!0x0;

},'disable':function(){
this['isEnabled']=!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x633139){
this['pos']=new Vector2(_0x633139['pos']['x'],_0x633139['pos']['y']);
this['size']=new Vector2(_0x633139['size']['x'],_0x633139['size']['y']);
var _0x2ac9bf='more-games',_0x27e526='www.google.com',_0x23095d=!0x1;
_0x633139['div_layer_name']&&(_0x2ac9bf=_0x633139['div_layer_name']);
_0x633139['link']&&(_0x27e526=_0x633139['link']);
_0x633139['newWindow']&&(_0x23095d=_0x633139['newWindow']);
this['createClickableLayer'](_0x2ac9bf,_0x27e526,_0x23095d);

},'createClickableLayer':function(_0x64ee0b,_0x4ac460,_0x45d85c){
this['identifier']=_0x64ee0b;
var _0x126eb3=ig['domHandler']['getElementById']('#'+_0x64ee0b);
_0x126eb3?(ig['domHandler']['show'](_0x126eb3),ig['domHandler']['attr'](_0x126eb3,'href',_0x4ac460)):this['createClickableOutboundLayer'](_0x64ee0b,_0x4ac460,this['invisImagePath'],_0x45d85c);

},'update':function(_0xcff4d0,_0x27d1c0){
this['pos']['x']===_0xcff4d0&&this['pos']['y']===_0x27d1c0||(this['pos']['x']=_0xcff4d0,this['pos']['y']=_0x27d1c0,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x24c76f,_0x4809f7,_0x20d5ff,_0x5c164c){
var _0x11c054=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x11c054,'id',_0x24c76f);
var _0x323b79=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x11c054,'mousedown',function(_0x8ddead){
_0x8ddead['preventDefault']();

});
_0x5c164c?(ig['domHandler']['attr'](_0x323b79,'href',_0x4809f7),ig['domHandler']['attr'](_0x323b79,'target','_blank')):ig['domHandler']['attr'](_0x323b79,'href',_0x4809f7);
_0x4809f7=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x4809f7,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x4809f7,'src',_0x20d5ff);
_0x20d5ff=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x5c164c=ig['domHandler']['getElementById']('#canvas');
var _0x2ae5e6=ig['domHandler']['getOffsets'](_0x5c164c);
_0x5c164c=_0x2ae5e6['left'];
_0x2ae5e6=_0x2ae5e6['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag']){
_0x5c164c=Math['floor'](_0x5c164c+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
var _0x2ae5e6=Math['floor'](_0x2ae5e6+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x3102ca=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
_0x20d5ff=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';

}else _0x5c164c=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2ae5e6=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3102ca=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x20d5ff=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x5c164c=ig['domHandler']['getElementById']('#canvas'),_0x2ae5e6=ig['domHandler']['getOffsets'](_0x5c164c),_0x5c164c=_0x2ae5e6['left'],_0x2ae5e6=_0x2ae5e6['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x5c164c=Math['floor'](_0x5c164c+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2ae5e6=Math['floor'](_0x2ae5e6+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3102ca=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x20d5ff=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x5c164c=Math['floor'](_0x5c164c+this['pos']['x']*_0x20d5ff)+'px',_0x2ae5e6=Math['floor'](_0x2ae5e6+this['pos']['y']*_0x20d5ff)+'px',_0x3102ca=Math['floor'](this['size']['x']*_0x20d5ff)+'px',_0x20d5ff=Math['floor'](this['size']['y']*_0x20d5ff)+'px');
ig['domHandler']['css'](_0x11c054,{
'float':'left','position':'absolute','left':_0x5c164c,'top':_0x2ae5e6,'width':_0x3102ca,'height':_0x20d5ff,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x11c054,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x323b79,_0x4809f7);
ig['domHandler']['appendChild'](_0x11c054,_0x323b79);
ig['domHandler']['appendToBody'](_0x11c054);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x24c76f]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x24c76f]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x24c76f]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x24c76f]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x24c76f]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x3282f1,_0x73a167,_0x3f11e6){
this['parent'](_0x3282f1,_0x73a167,_0x3f11e6);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x3f11e6&&_0x3f11e6['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x3f11e6['div_layer_name']?_0x3f11e6['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x44f6a1=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x44f6a1);

},'hide':function(){
var _0x59a67e=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x59a67e);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x407b6c,_0x566050,_0x38b7bc){
this['parent'](_0x407b6c,_0x566050,_0x38b7bc);
if(_0x38b7bc)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x407b6c=_0x38b7bc['div_layer_name'],console['log']('settings.centralize:',_0x38b7bc['centralize']),_0x38b7bc['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x407b6c='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x407b6c,'centralize':centralize
});

}catch(_0x2a1284){
console['log'](_0x2a1284);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-anim')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityButtonAnim=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/btn_play.png',0x82,0x8e),'size':new Vector2(0x82,0x8e),'init':function(_0x345d6d,_0x4e6ced,_0x3dac25){
this['parent'](_0x345d6d,_0x4e6ced,_0x3dac25);
this['addAnim']('idle',0x1,[0x0]);
this['addAnim']('clicked',0x1,[0x1]);
this['currentAnim']=this['anims']['idle'];

},'clicked':function(){
var _0x1ce206=this['parent']();
_0x1ce206&&(this['currentAnim']=this['anims']['clicked']);
return _0x1ce206;

},'leave':function(){
var _0x1511db=this['parent']();
_0x1511db&&(this['currentAnim']=this['anims']['idle']);
return _0x1511db;

},'released':function(){
var _0x10b65c=this['parent']();
_0x10b65c&&(this['currentAnim']=this['anims']['idle']);
return _0x10b65c;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button-anim','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButtonAnim['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/ui/btn_moregames.png',0x64,0x6d),'size':new Vector2(0x64,0x6d),'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x426eda,_0x448c46,_0x2f28dc){
this['parent'](_0x426eda,_0x448c46,_0x2f28dc);
ig['global']['wm']||(this['div_layer_name']=_0x2f28dc['div_layer_name']?_0x2f28dc['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['anims']['clicked']=new ig['Animation'](this['logo'],0x0,[0x1],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent']();
this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x1126ce=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x1126ce&&ig['domHandler']['show'](_0x1126ce);

},'hide':function(){
var _0x1fe115=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x1fe115&&ig['domHandler']['hide'](_0x1fe115);

},'clicked':function(){
this['parent']()&&console['log']('clicked\x20function');

},'released':function(){
this['parent']()&&console['log']('released\x20function');

},'enable':function(){
this['isEnabled']=!0x0;
this['show']();

},'disable':function(){
this['isEnabled']=!0x1;
this['hide']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.opening-shield')['requires']('impact.entity')['defines'](function(){
EntityOpeningShield=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x48214d,_0x2f480b,_0x28f2a5){
this['parent'](_0x48214d,_0x2f480b,_0x28f2a5);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x2c6d48){
console['log'](_0x2c6d48);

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
var _0x3f2b2b=ig['system']['context'];
_0x3f2b2b['save']();
var _0x2b3d4e=ig['system']['width']/0x2,_0x36ec49=ig['system']['height']/0x2;
_0x3f2b2b['translate'](_0x2b3d4e,_0x36ec49);
_0x3f2b2b['rotate'](this['move']*Math['PI']/0xb4);
_0x3f2b2b['beginPath']();
_0x3f2b2b['moveTo'](0x0,0x0);
for(var _0x1835b4=0x0,_0x1c1d40=0x1;
0x30>=_0x1c1d40;
_0x1c1d40+=0x1)_0x3f2b2b['lineTo'](0x0+0x320*Math['cos'](0x2*_0x1c1d40*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x1c1d40*Math['PI']/0x30)),_0x1835b4++,0x2==_0x1835b4&&(_0x1835b4=0x0,_0x3f2b2b['lineTo'](0x0,0x0));
_0x3f2b2b['translate'](-_0x2b3d4e,-_0x36ec49);
_0x2b3d4e=_0x3f2b2b['createRadialGradient'](_0x2b3d4e,_0x36ec49,0x64,_0x2b3d4e,_0x36ec49,0xfa);
_0x2b3d4e['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x2b3d4e['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x3f2b2b['fillStyle']=_0x2b3d4e;
_0x3f2b2b['fill']();
_0x3f2b2b['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x3a8b4f,_0x21a502,_0x344277){
this['parent'](_0x3a8b4f,_0x21a502,_0x344277);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x15d728){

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

}catch(_0x20febf){
console['log'](_0x20febf);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x4f205d=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x4f205d['addColorStop'](0x0,'#ffed94');
_0x4f205d['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x4f205d;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x53de35){
this['objectArray']['push'](_0x53de35);

},'clickObject':function(_0x30fe9f){
this['isFirstPressed']&&'function'==typeof _0x30fe9f['clicked']&&(_0x30fe9f['clicked'](),this['addToClickedObjectList'](_0x30fe9f));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x30fe9f['clicking']&&_0x30fe9f['clicking']();
this['isReleased']&&'function'==typeof _0x30fe9f['released']&&(_0x30fe9f['released'](),this['removeFromClickedObjectList'](_0x30fe9f));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x19ab53=null,_0x5875e2=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x5875e2&&(_0x5875e2=this['objectArray'][a]['zIndex'],_0x19ab53=this['objectArray'][a]);
if(null!=_0x19ab53)null!=this['hoveringItem']?this['hoveringItem']!=_0x19ab53&&('function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),'function'==typeof _0x19ab53['over']&&(_0x19ab53['over'](),this['hoveringItem']=_0x19ab53)):'function'==typeof _0x19ab53['over']&&(_0x19ab53['over'](),this['hoveringItem']=_0x19ab53),this['hoveringItem']=_0x19ab53,this['clickObject'](_0x19ab53),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x19ab53=0x0;
_0x19ab53<this['clickedObjectList']['length'];
_0x19ab53++)_0x5875e2=this['clickedObjectList'][_0x19ab53],'function'==typeof _0x5875e2['releasedOutside']&&_0x5875e2['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x261ae9){
this['clickedObjectList']['push'](_0x261ae9);

},'removeFromClickedObjectList':function(_0x5a1bf2){
for(var _0x505c91=[],_0x21ef0a=0x0;
_0x21ef0a<this['clickedObjectList']['length'];
_0x21ef0a++){
var _0x3f5c32=this['clickedObjectList'][_0x21ef0a];
_0x3f5c32!=_0x5a1bf2&&_0x505c91['push'](_0x3f5c32);

}this['clickedObjectList']=_0x505c91;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x1,'y':0x1
},'init':function(_0x1b8372,_0x561b8f,_0xb1efca){
this['parent'](_0x1b8372,_0x561b8f,_0xb1efca);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x1bce0a,_0x470a6d,_0xfad6ee){
this['parent'](_0x1bce0a,_0x470a6d,_0xfad6ee);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x40f2d0){
for(k in dynamicClickableEntityDivs)if(k==_0x40f2d0)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x43809c,_0x34bd64,_0x4491ec){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x43809c)?(ig['game']['showOverlay']([_0x43809c]),$('#'+_0x43809c)['find']('[href]')['attr']('href',_0x34bd64)):this['createClickableOutboundLayer'](_0x43809c,_0x34bd64,'media/graphics/misc/invisible.png',_0x4491ec));

},'createClickableOutboundLayer':function(_0x1a70b7,_0x2a8fa4,_0x3f61cf,_0x307410){
var _0x2a3726=ig['$new']('div');
_0x2a3726['id']=_0x1a70b7;
document['body']['appendChild'](_0x2a3726);
$('#'+_0x2a3726['id'])['css']('float','left');
$('#'+_0x2a3726['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x2a3726['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x2a3726['id'])['css']('position','absolute');
var _0x334e64=w/0x2-destW/0x2,_0x316113=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x2a3726['id'])['css']('left',this['pos']['x']),$('#'+_0x2a3726['id'])['css']('top',this['pos']['y'])):($('#'+_0x2a3726['id'])['css']('left',_0x334e64+this['pos']['x']*multiplier),$('#'+_0x2a3726['id'])['css']('top',_0x316113+this['pos']['y']*multiplier));
_0x307410?$('#'+_0x2a3726['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x2a8fa4+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x3f61cf+'\x27></a>'):$('#'+_0x2a3726['id'])['html']('<a\x20href=\x27'+_0x2a8fa4+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x3f61cf+'\x27></a>');
dynamicClickableEntityDivs[_0x1a70b7]={

};
dynamicClickableEntityDivs[_0x1a70b7]['width']=$('#'+_0x2a3726['id'])['width']();
dynamicClickableEntityDivs[_0x1a70b7]['height']=$('#'+_0x2a3726['id'])['height']();
dynamicClickableEntityDivs[_0x1a70b7]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x1a70b7]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x226004=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x226004['length'];
i++)_0x226004[i]!=this&&(_0x226004[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x3490ee=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x3490ee['length'];
i++)_0x3490ee[i]!=this&&(_0x3490ee[i]['isSelected']=!0x1);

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
ig['module']('game.entities.controllers.controller')['requires']('impact.entity')['defines'](function(){
EntityController=ig['Entity']['extend']({
'childArr':[],'init':function(_0x338f0f,_0xe6a0eb,_0x494e64){
this['parent'](_0x338f0f,_0xe6a0eb,_0x494e64);
ig['game']['autoSort']=!0x0;
(this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0])||(this['pointer']=this['spawnEntity'](EntityPointerSelector,0x0,0x0));
ig['game']['addDebugController']();

},'appear':function(){
this['childArr']['forEach'](function(_0x832d62){
ig['tweensController']['slideTween'](_0x832d62,ig['DIRECTION']['LEFT'],_GAME_SETTINGS['LevelShowTime']);

}['bind'](this));

},'disappear':function(_0x2ce9c7){
this['childArr']['forEach'](function(_0x544599){
ig['tweensController']['slideToTween'](_0x544599,ig['DIRECTION']['RIGHT'],ig['responsive']['width'],_GAME_SETTINGS['LevelShowTime'],_0x2ce9c7);

}['bind'](this));

},'spawnEntity':function(_0x62e30,_0x10e73f,_0x192e2e,_0x2db6f1){
_0x62e30=ig['game']['spawnEntity'](_0x62e30,this['pos']['x']+_0x10e73f,this['pos']['y']+_0x192e2e,_0x2db6f1);
'function'==typeof _0x62e30['setupParent']&&_0x62e30['setupParent'](this);
this['ignorePause']&&(_0x62e30['ignorePause']=!0x0);
this['childArr']['push'](_0x62e30);
return _0x62e30;

},'kill':function(){
for(var _0x735aae=this['childArr']['length']-0x1;
0x0<=_0x735aae;
_0x735aae--)this['childArr']['pop']()['kill']();
this['childArr']=null;
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.background.simple-background')['requires']('impact.entity')['defines'](function(){
EntitySimpleBackground=ig['Entity']['extend']({
'zIndex':0x0,'backgroundImg':new ig['Image']('media/graphics/sprites/background.png'),'init':function(_0x1945ca,_0x173280,_0x4c36bd){
this['parent'](_0x1945ca,_0x173280,_0x4c36bd);

},'setupParent':function(_0xf0328e){
this['parentEntity']||(this['parentEntity']=_0xf0328e,this['zIndex']+=this['parentEntity']['zIndex']);

},'draw':function(){
var _0x358087=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],'center-middle'),_0x5241b4=ig['responsive']['fillScale'];
ig['responsive']['drawScaledImage'](this['backgroundImg'],_0x358087['x'],_0x358087['y'],_0x5241b4,_0x5241b4,0.5,0.5);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.ui-base')['requires']('impact.entity')['defines'](function(){
EntityUIBase=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'zIndex':0x2710,'visible':!0x0,'childArr':[],'init':function(_0x50fbf6,_0x5e222e,_0xd8f9ea){
this['parent'](_0x50fbf6,_0x5e222e,_0xd8f9ea);

},'setupParent':function(_0xa2d7c){
this['parentEntity']||(this['parentEntity']=_0xa2d7c,this['zIndex']+=this['parentEntity']['zIndex']);

},'update':function(){
this['parent']();

},'draw':function(){
this['visible']&&this['parent']();

},'setVisible':function(_0x296b4a){
this['visible']=_0x296b4a;

},'spawnEntity':function(_0x5c6188,_0x23cad2,_0x15808b,_0x1059c4){
_0x5c6188=ig['game']['spawnEntity'](_0x5c6188,this['pos']['x']+_0x23cad2,this['pos']['y']+_0x15808b,_0x1059c4);
this['childArr']['push'](_0x5c6188);
return _0x5c6188;

},'kill':function(){
for(var _0x5de016=this['childArr']['length']-0x1;
0x0<=_0x5de016;
_0x5de016--)this['childArr']['pop']()['kill']();
this['childArr']=null;
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.ui-text')['requires']('impact.entity','game.entities.ui.ui-base')['defines'](function(){
ig['FONT_HORIZONTAL_ALIGN']={
'CENTER':0x0,'LEFT':0x1,'RIGHT':0x2
};
EntityUIText=EntityUIBase['extend']({
'text':'','size':{
'x':0x1,'y':0x1
},'alpha':0x1,'init':function(_0x2eb5a9,_0x108ca6,_0x72ddc5){
this['parent'](_0x2eb5a9,_0x108ca6,_0x72ddc5);
(this['fontSize']=_0x72ddc5['fontSize'])||(this['fontSize']='24');
(this['fontStyle']=_0x72ddc5['fontStyle'])||(this['fontStyle']='gothic');
(this['fontWeight']=_0x72ddc5['fontWeight'])||(this['fontWeight']='normal');
(this['fontColor']=_0x72ddc5['fontColor'])||(this['fontColor']='rgb(85,\x2098,\x20112)');
this['horizontalAlign']=_0x72ddc5['horizontalAlign']||ig['FONT_HORIZONTAL_ALIGN']['CENTER'];

},'textLine2':null,'lineSpacing':0xa,'baseFontSize':null,'updateText':function(_0x149e27){
null!=this['baseFontSize']&&(this['fontSize']=this['baseFontSize'],this['baseFontSize']=null);
this['textLine2']=null;
if(this['text']=_0x149e27){
var _0x1122f6=_0x149e27['split']('\x0a');
0x2<=_0x1122f6['length']?(this['text']=_0x1122f6[0x0],this['textLine2']=_0x1122f6[0x1]):this['text']=_0x149e27;

}
},'scaleText':function(){
this['baseFontSize']=this['fontSize'];
var _0x19897d=!0x1;
do{
ig['system']['context']['fillStyle']=this['fontColor'];
ig['system']['context']['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'];
ig['system']['context']['globalAlpha']=this['textAlpha'];
_0x19897d=ig['system']['context']['measureText'](this['text'])['width'];
if(this['textLine2'])var _0x24cc99=ig['system']['context']['measureText'](this['textLine2'])['width'],_0x19897d=Math['max'](_0x19897d,_0x24cc99);
_0x19897d>0.9*ig['responsive']['width']?(this['fontSize']-=0x5,_0x19897d=!0x1):_0x19897d=!0x0;

}while(0x0<this['fontSize']&&!_0x19897d);

},'draw':function(){
if(this['visible']){
this['parent']();
var _0xf2118b=ig['system']['context'];
_0xf2118b['globalAlpha']=this['alpha'];
_0xf2118b['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'];
var _0x20453a=_0xf2118b['measureText'](this['text'])['width'],_0x48fbec=_0xf2118b['measureText']('O')['width'];
this['size']['x']=_0x20453a;
this['size']['y']=_0x48fbec;
if(this['backgroundColor']){
var _0x48fbec=1.4*_0x48fbec,_0x12e0f5=1.2*_0x20453a;
ig['system']['context']['fillStyle']=this['backgroundColor'];
ig['system']['context']['fillRect'](this['pos']['x']-0.5*_0x12e0f5,this['pos']['y']-0.05*_0x48fbec,_0x12e0f5,_0x48fbec);

}_0xf2118b['fillStyle']=this['fontColor'];
_0x48fbec=this['centerHorizontal']?0.5:0x1;
switch(this['horizontalAlign']){
case ig['FONT_HORIZONTAL_ALIGN']['RIGHT']:_0xf2118b['fillText'](this['text'],this['pos']['x']-_0x20453a,this['pos']['y']+this['size']['y']*_0x48fbec);
break;
case ig['FONT_HORIZONTAL_ALIGN']['LEFT']:_0xf2118b['fillText'](this['text'],this['pos']['x'],this['pos']['y']+this['size']['y']*_0x48fbec);
break;
case ig['FONT_HORIZONTAL_ALIGN']['CENTER']:this['textLine2']?(_0xf2118b['fillText'](this['text'],this['pos']['x']-0.5*_0x20453a,this['pos']['y']-0.2*this['size']['y']-0.2*this['lineSpacing']),_0x20453a=_0xf2118b['measureText'](this['textLine2'])['width'],_0xf2118b['fillText'](this['textLine2'],this['pos']['x']-0.5*_0x20453a,this['pos']['y']+0.8*this['size']['y']+0.8*this['lineSpacing'])):_0xf2118b['fillText'](this['text'],this['pos']['x']-0.5*_0x20453a,this['pos']['y']+this['size']['y']*_0x48fbec);

}_0xf2118b['globalAlpha']=0x1;

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.slider.slider-foreground')['requires']('impact.entity','game.entities.ui.ui-base')['defines'](function(){
EntitySliderForeground=EntityUIBase['extend']({
'image':new ig['Image']('media/graphics/sprites/ui/slider_fg.png'),'size':new Vector2(0x13e,0xb),'percentage':0x1,'init':function(_0x490a10,_0x16df76,_0x47b969){
this['parent'](_0x490a10,_0x16df76,_0x47b969);

},'draw':function(){
this['visible']&&(this['parent'](),this['image']['draw'](this['pos']['x'],this['pos']['y'],0x0,0x0,this['size']['x']*this['percentage'],this['size']['y']));

},'updatePercentage':function(_0x393bf9){
this['percentage']=_0x393bf9;
0.01>=this['percentage']&&(this['percentage']=0.01);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.slider.slider-background')['requires']('impact.entity','game.entities.ui.ui-base')['defines'](function(){
EntitySliderBackground=EntityUIBase['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/slider_bg.png',0x13e,0xb),'size':new Vector2(0x13e,0xb),'init':function(_0x1d3e18,_0x31ce71,_0x3b85e4){
this['parent'](_0x1d3e18,_0x31ce71,_0x3b85e4);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.slider.slider-knot')['requires']('impact.entity','game.entities.ui.ui-base','game.entities.pointer')['defines'](function(){
EntitySliderKnot=EntityUIBase['extend']({
'type':ig['Entity']['TYPE']['A'],'ignorePause':!0x0,'size':new Vector2(0x18,0x18),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/slider_knot.png',0x18,0x18),'pointer':null,'isHolding':!0x1,'minX':0x0,'maxX':0x0,'changeCallback':null,'sliderBar':null,'init':function(_0x52f8f5,_0x2922e0,_0x3b9e8d){
this['parent'](_0x52f8f5,_0x2922e0,_0x3b9e8d);
this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){
this['isHolding']=!0x0;
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];

},'released':function(){
this['isHolding']=!0x1;
this['pointer']=null;
this['changeCallback']&&this['changeCallback']((this['anchoredPositionX']-this['minX'])/(this['maxX']-this['minX']));

},'update':function(){
this['parent']();
if(this['isHolding']&&null!=this['pointer']){
this['anchoredPositionX']=(null!=this['pointer']['pos']?this['pointer']['pos']['x']:this['pointer']['x'])-0.5*ig['responsive']['width']-this['size']['x']/0x2;
this['checkLimit']();
var _0x26b0c9=(this['anchoredPositionX']-this['minX'])/(this['maxX']-this['minX']);
this['sliderBar']&&this['sliderBar']['updatePercentage'](_0x26b0c9);
(this['pointer']['isReleased']||ig['ua']['mobile']&&'up'==this['pointer']['state'])&&this['released']();

}
},'checkLimit':function(){
this['anchoredPositionX']<this['minX']?this['anchoredPositionX']=this['minX']:this['anchoredPositionX']>this['maxX']&&(this['anchoredPositionX']=this['maxX']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.slider.slider')['requires']('impact.entity','game.entities.ui.ui-base','game.entities.ui.slider.slider-foreground','game.entities.ui.slider.slider-background','game.entities.ui.slider.slider-knot')['defines'](function(){
EntitySlider=EntityUIBase['extend']({
'zIndex':0x2af8,'size':new Vector2(0x13e,0xb),'currentPercentage':0.5,'init':function(_0x525a7e,_0x21e670,_0x497be9){
this['parent'](_0x525a7e,_0x21e670,_0x497be9);
this['changeCallback']=_0x497be9['changeCallback'];
this['background']=this['spawnEntity'](EntitySliderBackground,0x0,0x0,{

});
this['foreground']=this['spawnEntity'](EntitySliderForeground,0x0,0x0,{

});
this['button']=this['spawnEntity'](EntitySliderKnot,0x0,0x0,{

});
this['button']['minX']=this['anchoredPositionX']-0.5*this['size']['x'];
this['button']['maxX']=this['anchoredPositionX']+0.5*this['size']['x']-this['button']['size']['x'];
this['button']['sliderBar']=this['foreground'];
this['button']['changeCallback']=this['changeCallback']['bind'](this);

},'setupChild':function(){
this['background']['zIndex']=this['zIndex']+0x1;
this['foreground']['zIndex']=this['zIndex']+0x2;
this['button']['zIndex']=this['zIndex']+0x3;
this['background']['setAnchoredPosition'](this['anchoredPositionX']-0.5*this['background']['size']['x'],this['anchoredPositionY']-0.5*this['background']['size']['y'],this['anchorType']);
this['foreground']['setAnchoredPosition'](this['anchoredPositionX']-0.5*this['foreground']['size']['x'],this['anchoredPositionY']-0.5*this['foreground']['size']['y'],this['anchorType']);
this['button']['setAnchoredPosition'](this['anchoredPositionX']-0.5*this['button']['size']['x'],this['anchoredPositionY']-0.5*this['button']['size']['y'],this['anchorType']);
this['button']['minX']=this['anchoredPositionX']-0.5*this['size']['x'];
this['button']['maxX']=this['anchoredPositionX']+0.5*this['size']['x']-this['button']['size']['x'];

},'update':function(){
this['parent']();
this['tweens']['length']&&(this['setupChild'](),this['updatePercentage']());

},'updatePercentage':function(_0x482407){
void 0x0!==_0x482407&&(this['currentPercentage']=_0x482407);
this['button']&&(this['button']['anchoredPositionX']=this['button']['minX']+(this['button']['maxX']-this['button']['minX'])*this['currentPercentage']);
this['foreground']&&this['foreground']['updatePercentage'](this['currentPercentage']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.slider.icon-music')['requires']('impact.entity','game.entities.ui.ui-base')['defines'](function(){
EntityIconMusic=EntityUIBase['extend']({
'zIndex':0x2af8,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/music_icon.png',0x38,0x3c),'size':new Vector2(0x38,0x3c),'init':function(_0xfd5889,_0x1b84de,_0x706b05){
this['parent'](_0xfd5889,_0x1b84de,_0x706b05);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.slider.icon-sound')['requires']('impact.entity','game.entities.ui.ui-base')['defines'](function(){
EntityIconSound=EntityUIBase['extend']({
'zIndex':0x2af8,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/sound_icon.png',0x38,0x3c),'size':new Vector2(0x38,0x3c),'init':function(_0x1d7427,_0x3f53ba,_0xb6809b){
this['parent'](_0x1d7427,_0x3f53ba,_0xb6809b);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-home')['requires']('impact.entity','game.entities.buttons.button-anim')['defines'](function(){
EntityButtonHome=EntityButtonAnim['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/btn_home.png',0x60,0x60),'size':new Vector2(0x60,0x60),'init':function(_0xe91e40,_0x247597,_0x17e273){
this['parent'](_0xe91e40,_0x247597,_0x17e273);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-restart')['requires']('impact.entity','game.entities.buttons.button-anim')['defines'](function(){
EntityButtonRestart=EntityButtonAnim['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/btn_restart.png',0x60,0x60),'size':new Vector2(0x60,0x60),'init':function(_0x5c9f59,_0x4ea947,_0x9bcebc){
this['parent'](_0x5c9f59,_0x4ea947,_0x9bcebc);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-resume')['requires']('impact.entity','game.entities.buttons.button-anim')['defines'](function(){
EntityButtonResume=EntityButtonAnim['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/btn_resume.png',0x60,0x60),'size':new Vector2(0x60,0x60),'init':function(_0x5417b3,_0x10e35a,_0x535f4e){
this['parent'](_0x5417b3,_0x10e35a,_0x535f4e);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.setting-pause-controller')['requires']('impact.entity','game.entities.controllers.controller','game.entities.background.simple-background','game.entities.ui.ui-text','game.entities.ui.slider.slider','game.entities.ui.slider.icon-music','game.entities.ui.slider.icon-sound','game.entities.buttons.button-home','game.entities.buttons.button-restart','game.entities.buttons.button-resume')['defines'](function(){
EntitySettingPauseController=EntityController['extend']({
'zIndex':0x2710,'ignorePause':!0x0,'parentEntity':null,'init':function(_0x4003a8,_0x296e45,_0x227b85){
this['parent'](_0x4003a8,_0x296e45,_0x227b85);
this['parentEntity']=_0x227b85['parentEntity'];
this['menuName']=(this['isSettingMenu']=ig['game']['checkEntityType'](this['parentEntity'],EntityMainMenuController))?_STRINGS['Game']['Settings']:_STRINGS['Game']['Paused'];
this['background']=this['spawnEntity'](EntitySimpleBackground,0x0,0x0);
this['title']=this['spawnEntity'](EntityUIText,0x0,0x0,{
'fontSize':0x50,'text':''+this['menuName']
});
this['title']['setAnchoredPosition'](0x0,-0x164,'middle-center');
this['iconMusic']=this['spawnEntity'](EntityIconMusic,0x0,0x0);
this['iconMusic']['setAnchoredPosition'](0.5*-this['iconMusic']['size']['x']-0xb4,0.5*-this['iconMusic']['size']['y']-0x96,'middle-center');
this['sliderMusic']=this['spawnEntity'](EntitySlider,0x0,0x0,{
'changeCallback':this['changeBGMVolume']['bind'](this)
});
this['sliderMusic']['setAnchoredPosition'](0x2c,-0x96,'middle-center');
this['sliderMusic']['setupChild']();
this['iconSFX']=this['spawnEntity'](EntityIconSound,0x0,0x0);
this['iconSFX']['setAnchoredPosition'](0.5*-this['iconSFX']['size']['x']-0xb4,0.5*-this['iconSFX']['size']['y'],'middle-center');
this['sliderSFX']=this['spawnEntity'](EntitySlider,0x0,0x0,{
'changeCallback':this['changeSFXVolume']['bind'](this)
});
this['sliderSFX']['setAnchoredPosition'](0x2c,0x0,'middle-center');
this['sliderSFX']['setupChild']();
_0x4003a8=ig['game']['getMusicVolume']();
_0x296e45=ig['game']['getSoundVolume']();
this['sliderMusic']['updatePercentage'](_0x4003a8);
this['sliderSFX']['updatePercentage'](_0x296e45);
this['isSettingMenu']?(this['btnHome']=this['spawnEntity'](EntityButtonHome,0x0,0x0,{
'btnCallback':this['homeCallback']['bind'](this)
}),this['btnHome']['setAnchoredPosition'](0.5*-this['btnHome']['size']['x'],0.5*-this['btnHome']['size']['y']+0xae,'middle-center')):(this['btnHome']=this['spawnEntity'](EntityButtonHome,0x0,0x0,{
'btnCallback':this['homeCallback']['bind'](this)
}),this['btnHome']['setAnchoredPosition'](0.5*-this['btnHome']['size']['x']-0x82,0.5*-this['btnHome']['size']['y']+0xae,'middle-center'),this['btnRestart']=this['spawnEntity'](EntityButtonRestart,0x0,0x0,{
'btnCallback':this['restartCallback']['bind'](this)
}),this['btnRestart']['setAnchoredPosition'](0.5*-this['btnRestart']['size']['x'],0.5*-this['btnRestart']['size']['y']+0xae,'middle-center'),this['btnResume']=this['spawnEntity'](EntityButtonResume,0x0,0x0,{
'btnCallback':this['resumeCallback']['bind'](this)
}),this['btnResume']['setAnchoredPosition'](0.5*-this['btnResume']['size']['x']+0x82,0.5*-this['btnResume']['size']['y']+0xae,'middle-center'));
this['appear']();

},'changeBGMVolume':function(_0xc89cef){
ig['soundHandler']['bgmPlayer']['volume'](_0xc89cef);
ig['game']['setMusicVolume'](_0xc89cef);
this['sliderMusic']['updatePercentage'](_0xc89cef);

},'changeSFXVolume':function(_0x114b72){
ig['soundHandler']['sfxPlayer']['volume'](_0x114b72);
ig['game']['setSoundVolume'](_0x114b72);
this['sliderSFX']['updatePercentage'](_0x114b72);

},'homeCallback':function(){
this['isSettingMenu']?'function'==typeof this['parentEntity']['hideSettingPanel']&&this['disappear'](function(){
this['parentEntity']['hideSettingPanel']();

}['bind'](this)):ig['game']['director']['jumpTo'](LevelMainMenu);

},'restartCallback':function(){
this['disappear'](function(){
ig['game']['director']['reloadLevel']();

}['bind'](this));

},'resumeCallback':function(){
'function'==typeof this['parentEntity']['hidePauseSettingPanel']&&this['disappear'](function(){
this['parentEntity']['hidePauseSettingPanel']();

}['bind'](this));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.game-title')['requires']('impact.entity','game.entities.ui.ui-base')['defines'](function(){
EntityGameTitle=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/title.png',0x1c5,0x9f),'size':new Vector2(0x1c5,0x9f),'init':function(_0x3dce67,_0x9d1b64,_0x5b832c){
this['parent'](_0x3dce67,_0x9d1b64,_0x5b832c);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-play')['requires']('impact.entity','game.entities.buttons.button-anim')['defines'](function(){
EntityButtonPlay=EntityButtonAnim['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/btn_play.png',0x82,0x8e),'size':new Vector2(0x82,0x8e),'init':function(_0x3e2f8d,_0x3f48e,_0x28e63b){
this['parent'](_0x3e2f8d,_0x3f48e,_0x28e63b);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-setting')['requires']('impact.entity','game.entities.buttons.button-anim')['defines'](function(){
EntityButtonSetting=EntityButtonAnim['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/btn_setting.png',0x64,0x6d),'size':new Vector2(0x64,0x6d),'init':function(_0x41ddb3,_0x558928,_0x4baf65){
this['parent'](_0x41ddb3,_0x558928,_0x4baf65);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.main-menu-controller')['requires']('impact.entity','game.entities.controllers.controller','game.entities.controllers.setting-pause-controller','game.entities.background.simple-background','game.entities.ui.game-title','game.entities.buttons.button-play','game.entities.buttons.button-more-games','game.entities.buttons.button-setting')['defines'](function(){
EntityMainMenuController=EntityController['extend']({
'init':function(_0x4e0cbd,_0x88b665,_0x2e3338){
this['parent'](_0x4e0cbd,_0x88b665,_0x2e3338);
this['background']=this['spawnEntity'](EntitySimpleBackground,0x0,0x0);
this['gameTitle']=this['spawnEntity'](EntityGameTitle,0x0,0x0);
this['gameTitle']['setAnchoredPosition'](-0xe4,-0x147,'middle-center');
this['btnPlay']=this['spawnEntity'](EntityButtonPlay,0x0,0x0,{
'btnCallback':function(){
ig['game']['director']['nextLevel']();

}['bind'](this)
});
this['btnPlay']['setAnchoredPosition'](0.5*-this['btnPlay']['size']['x'],0x55,'middle-center');
_SETTINGS['MoreGames']['Enabled']?(this['btnMoregame']=this['spawnEntity'](EntityButtonMoreGames,0x0,0x0),this['btnMoregame']['setAnchoredPosition'](0.5*-this['btnMoregame']['size']['x']-0x6a,0x116,'middle-center'),this['btnSetting']=this['spawnEntity'](EntityButtonSetting,0x0,0x0,{
'btnCallback':this['showSettingPanel']['bind'](this)
}),this['btnSetting']['setAnchoredPosition'](0.5*-this['btnSetting']['size']['x']+0x6a,0x116,'middle-center')):(this['btnSetting']=this['spawnEntity'](EntityButtonSetting,0x0,0x0,{
'btnCallback':this['showSettingPanel']['bind'](this)
}),this['btnSetting']['setAnchoredPosition'](0.5*-this['btnSetting']['size']['x'],0x116,'middle-center'));
this['fullscreenBtn']=this['spawnEntity'](ig['FullscreenButton'],0xf,0xf,{
'enterImage':new ig['Image']('media/graphics/sprites/ui/enter_fullscreen.png'),'exitImage':new ig['Image']('media/graphics/sprites/ui/exit_fullscreen.png')
});
this['fullscreenBtn']['setAnchoredPosition'](0xf,0xf,'top-left');

},'update':function(){
this['parent']();

},'showSettingPanel':function(){
this['fullscreenBtn']&&this['fullscreenBtn']['hide']();
this['btnPlay']&&this['btnPlay']['disable']();
this['btnMoregame']&&this['btnMoregame']['disable']();
this['btnSetting']&&this['btnSetting']['disable']();
this['settingMenu']=this['spawnEntity'](EntitySettingPauseController,0x0,0x0,{
'parentEntity':this
});

},'hideSettingPanel':function(){
this['fullscreenBtn']&&this['fullscreenBtn']['show']();
this['btnPlay']&&this['btnPlay']['enable']();
this['btnMoregame']&&this['btnMoregame']['enable']();
this['btnSetting']&&this['btnSetting']['enable']();
this['settingMenu']&&this['settingMenu']['kill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.main-menu')['requires']('impact.image','game.entities.controllers.main-menu-controller')['defines'](function(){
LevelMainMenu={
'entities':[{
'type':'EntityMainMenuController','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-back')['requires']('impact.entity','game.entities.buttons.button-anim')['defines'](function(){
EntityButtonBack=EntityButtonAnim['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/btn_back.png',0x32,0x32),'size':new Vector2(0x32,0x32),'init':function(_0x381b5a,_0x32f1f4,_0x59859a){
this['parent'](_0x381b5a,_0x32f1f4,_0x59859a);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.grid-page.button-level-select')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
ig['LevelState']={
'LOCKED':-0x1,'UNLOCKED':0x0,'COMPLETED':0x1
};
EntityButtonLevelSelect=EntityButton['extend']({
'size':new Vector2(0x5a,0x5a),'btnState':ig['LevelState']['UNLOCKED'],'btnColor':'rgb(255,\x20107,\x20107)','btnData':0x0,'init':function(_0x3b602b,_0xedf8ba,_0x5ae21b){
this['parent'](_0x3b602b,_0xedf8ba,_0x5ae21b);
this['btnData']=_0x5ae21b['btnData']||0x0;
this['btnState']=_0x5ae21b['btnState'];
this['switchState'](this['btnState']);
this['fontSize']=0x24;
this['fontStyle']='gothic';
this['fontWeight']='bold';
this['fontColor']='rgb(255,\x20255,\x20255)';
this['text']=this['btnData']+0x1;

},'released':function(){
this['parent']()&&(ig['game']['selectedLevel']=parseInt(this['text'])-0x1,ig['game']['director']['nextLevel']());

},'draw':function(){
if(this['visible']){
this['btnScale']=this['isClicking']?0.9:0x1;
var _0x4329df=new Vector2(this['size']['x']*this['btnScale'],this['size']['y']*this['btnScale']),_0x140728=ig['system']['context'];
_0x140728['save']();
_0x140728['fillStyle']=this['btnColor'];
_0x140728['beginPath']();
_0x140728['rect'](this['pos']['x']+0.5*(this['size']['x']-_0x4329df['x']),this['pos']['y']+0.5*(this['size']['y']-_0x4329df['y']),_0x4329df['x'],_0x4329df['y']);
_0x140728['fill']();
_0x140728['fillStyle']=this['fontColor'];
_0x140728['font']=this['fontWeight']+'\x20'+this['fontSize']*this['btnScale']+'px\x20'+this['fontStyle'];
_0x140728['fillText'](this['text'],this['pos']['x']+0.5*this['size']['x']-0.5*_0x140728['measureText'](this['text'])['width'],this['pos']['y']+0.65*this['size']['y']);
_0x140728['restore']();

}
},'switchState':function(_0x20ac53){
this['btnState']=_0x20ac53;
switch(_0x20ac53){
case ig['LevelState']['UNLOCKED']:this['btnColor']='rgb(255,\x20107,\x20107)';
this['enable']();
break;
case ig['LevelState']['LOCKED']:this['btnColor']='rgb(85,\x2098,\x20112)';
this['disable']();
break;
case ig['LevelState']['COMPLETED']:this['btnColor']='rgb(78,\x20205,\x20196)';
this['enable']();
break;
default:throw'unknow\x20state';

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.grid-page.button-left')['requires']('impact.entity','game.entities.buttons.button-anim')['defines'](function(){
EntityButtonLeft=EntityButtonAnim['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/btn_left.png',0x19,0x32),'size':new Vector2(0x19,0x32),'init':function(_0xce3462,_0x27b069,_0x1aa9a9){
this['parent'](_0xce3462,_0x27b069,_0x1aa9a9);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.grid-page.button-right')['requires']('impact.entity','game.entities.buttons.button-anim')['defines'](function(){
EntityButtonRight=EntityButtonAnim['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/btn_right.png',0x19,0x32),'size':new Vector2(0x19,0x32),'init':function(_0x37f7fd,_0x24dc8e,_0x5d9ba7){
this['parent'](_0x37f7fd,_0x24dc8e,_0x5d9ba7);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.grid-page.page-indicator-dot')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityPageIndicatorDot=EntityButton['extend']({
'zIndex':0x2328,'size':new Vector2(0x14,0x14),'btnData':0x0,'selectColor':'rgb(255,\x20107,\x20107)','normalColor':'rgb(85,\x2098,\x20112)','fillColor':'rgb(85,\x2098,\x20112)','init':function(_0xcaeaf6,_0x5cc980,_0x4abdc3){
this['parent'](_0xcaeaf6,_0x5cc980,_0x4abdc3);
this['btnData']=_0x4abdc3['btnData']||0x0;
this['fillColor']=this['normalColor'];

},'released':function(){
this['parent']()&&'function'==typeof this['btnCallbackCustom']&&this['btnCallbackCustom'](this['btnData']);

},'update':function(){
this['parent']();
this['parentEntity']&&(this['parentEntity']['currentPage']==this['btnData']?(this['fillColor']=this['selectColor'],this['disable']()):(this['enable'](),this['fillColor']=this['normalColor']));

},'draw':function(){
if(this['visible']){
var _0x37e245=ig['system']['context'];
_0x37e245['save']();
_0x37e245['fillStyle']=this['fillColor'];
_0x37e245['beginPath']();
_0x37e245['rect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
_0x37e245['fill']();
_0x37e245['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.grid-page.page-indicator')['requires']('impact.entity','game.entities.buttons.grid-page.button-left','game.entities.buttons.grid-page.button-right','game.entities.buttons.grid-page.page-indicator-dot')['defines'](function(){
EntityPageIndicator=ig['Entity']['extend']({
'zIndex':0x2328,'numberOfPage':0x3,'currentPage':0x0,'dotToButton':0x19,'dotSize':0x14,'dotToDot':0xf,'init':function(_0x679cf3,_0x3decf5,_0x239130){
this['parent'](_0x679cf3,_0x3decf5,_0x239130);
this['changePageCallback']=_0x239130['changePageCallback'];
this['btnLeft']=ig['game']['spawnEntity'](EntityButtonLeft,0x0,0x0,{
'btnCallback':this['leftBtnCallback']['bind'](this)
});
this['btnRight']=ig['game']['spawnEntity'](EntityButtonRight,0x0,0x0,{
'btnCallback':this['rightBtnCallback']['bind'](this)
});

},'setAnchoredPositionChild':function(){
this['btnLeft']['setAnchoredPosition'](this['anchoredPositionX']-0x96,this['anchoredPositionY'],this['anchorType']);
this['btnRight']['setAnchoredPosition'](this['anchoredPositionX']+0x96,this['anchoredPositionY'],this['anchorType']);

},'setupPage':function(_0x58b940){
_0x58b940&&(this['numberOfPage']=_0x58b940);
if(0x0>=this['numberOfPage'])throw'No\x20page';
_0x58b940=this['dotSize']*this['numberOfPage']+(this['numberOfPage']-0x1)*this['dotToDot'];
this['generateDot']();
this['btnLeft']['setAnchoredPosition'](this['anchoredPositionX']-this['btnLeft']['size']['x']-this['dotToButton']-0.5*_0x58b940,this['anchoredPositionY'],this['anchorType']);
this['btnRight']['setAnchoredPosition'](this['anchoredPositionX']+this['dotToButton']+0.5*_0x58b940,this['anchoredPositionY'],this['anchorType']);
this['hideUnusedButton']();

},'dotArr':[],'generateDot':function(){
this['dotArr']=[];
for(var _0x7afcc5=this['dotSize']*this['numberOfPage']+(this['numberOfPage']-0x1)*this['dotToDot'],_0x3de326=this['pos']['y']+0.5*this['btnLeft']['size']['y']-0.5*this['dotSize'],_0x1a4c7c=0x0;
_0x1a4c7c<this['numberOfPage'];
++_0x1a4c7c){
var _0x527d93=this['pos']['x']-0.5*_0x7afcc5+_0x1a4c7c*(this['dotSize']+this['dotToDot']),_0x353b26=ig['game']['spawnEntity'](EntityPageIndicatorDot,_0x527d93,_0x3de326,{
'parentEntity':this,'btnData':_0x1a4c7c,'size':new Vector2(this['dotSize'],this['dotSize']),'btnCallbackCustom':this['dotBtnCallback']['bind'](this)
});
_0x353b26['setAnchoredPosition'](_0x527d93-ig['responsive']['halfWidth'],_0x3de326-ig['responsive']['halfHeight'],this['anchorType']);
this['dotArr']['push'](_0x353b26);

}
},'rightBtnCallback':function(){
this['changePage'](0x1);

},'dotBtnCallback':function(_0x21c6ed){
var _0x4a9908=_0x21c6ed-this['currentPage'];
this['currentPage']=_0x21c6ed;
'function'==typeof this['changePageCallback']&&this['changePageCallback'](this['currentPage'],0x0>_0x4a9908);
this['hideUnusedButton']();

},'leftBtnCallback':function(){
this['changePage'](-0x1);

},'hideUnusedButton':function(){
0x0==this['currentPage']?this['btnLeft']['setVisible'](!0x1):this['btnLeft']['setVisible'](!0x0);
this['currentPage']==this['numberOfPage']-0x1?this['btnRight']['setVisible'](!0x1):this['btnRight']['setVisible'](!0x0);

},'changePage':function(_0x3b4767){
var _0x52f305=this['currentPage'];
this['currentPage']+=_0x3b4767;
this['currentPage']=this['currentPage']['limit'](0x0,this['numberOfPage']-0x1);
_0x52f305!=this['currentPage']&&'function'==typeof this['changePageCallback']&&this['changePageCallback'](this['currentPage'],0x0>_0x3b4767);
this['hideUnusedButton']();

},'kill':function(){
for(var _0x3a6db3=this['dotArr']['length']-0x1;
0x0<=_0x3a6db3;
_0x3a6db3--)this['dotArr']['pop']()['kill']();
this['dotArr']=null;
this['btnLeft']['kill']();
this['btnRight']['kill']();
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.grid-page.grid-page')['requires']('impact.entity','game.entities.buttons.grid-page.button-level-select','game.entities.buttons.grid-page.page-indicator')['defines'](function(){
EntityGridPage=ig['Entity']['extend']({
'zIndex':0x2710,'btnArr':[],'maxRow':0x5,'maxCol':0x4,'rowToRow':0x14,'colToCol':0x1e,'currentLevel':0x1,'init':function(_0x21526a,_0x3a8bc3,_0x5b59f9){
this['parent'](_0x21526a,_0x3a8bc3,_0x5b59f9);
this['loadData']();
this['generateLevelGrid']();

},'generateLevelGrid':function(){
for(var _0x163c6c=0x5a*this['maxCol']+(this['maxCol']-0x1)*this['colToCol'],_0x3efd22=0x5a*this['maxRow']+(this['maxRow']-0x1)*this['rowToRow'],_0x147168=0x0;
_0x147168<this['maxRow'];
_0x147168++)for(var _0x3b3d58=0x0;
_0x3b3d58<this['maxCol'];
_0x3b3d58++){
var _0x33637a=_0x147168*(this['maxRow']-0x1)+_0x3b3d58,_0x33637a=ig['game']['spawnEntity'](EntityButtonLevelSelect,0x0,0x0,{
'btnData':_0x33637a,'btnState':this['getBtnState'](_0x33637a)
});
_0x33637a['setAnchoredPosition'](0.5*-_0x163c6c+_0x3b3d58*(0x5a+this['colToCol']),0.5*-_0x3efd22+_0x147168*(0x5a+this['rowToRow']),'middle-center');
_0x33637a['btnData']>=this['maxLevel']&&_0x33637a['setVisible'](!0x1);
this['btnArr']['push'](_0x33637a);

}this['pageIndicator']=ig['game']['spawnEntity'](EntityPageIndicator,0x0,0x0,{
'changePageCallback':this['changePageCallback']['bind'](this)
});
this['pageIndicator']['setAnchoredPosition'](0x0,0.5*_0x3efd22+this['colToCol'],'middle-center');
this['pageIndicator']['setupPage'](Math['ceil'](this['maxLevel']/(this['maxRow']*this['maxCol'])));

},'changePageCallback':function(_0x522e32,_0x24dbcf){
ig['soundHandler']['sfxPlayer']['stop']('pageSlide');
ig['soundHandler']['sfxPlayer']['play']('pageSlide');
for(var _0xdeb38b=0x0;
_0xdeb38b<this['btnArr']['length'];
_0xdeb38b++){
var _0x1105c7=this['btnArr'][_0xdeb38b];
_0x1105c7['stopTweens'](!0x0);
ig['tweensController']['slideToTween'](_0x1105c7,!_0x24dbcf?ig['DIRECTION']['LEFT']:ig['DIRECTION']['RIGHT'],ig['responsive']['width'],0.5*_GAME_SETTINGS['PageChangeTime'],function(_0x560fc7,_0x18425f,_0x1fee1d){
_0x560fc7['text']=_0x560fc7['btnData']+this['btnArr']['length']*_0x522e32+0x1;
parseInt(_0x560fc7['text'])-0x1>=this['maxLevel']?_0x560fc7['setVisible'](!0x1):_0x560fc7['setVisible'](!0x0);
var _0xfb91e9=this['getBtnState'](parseInt(_0x560fc7['text'])-0x1);
_0x560fc7['switchState'](_0xfb91e9);
_0x560fc7['anchoredPositionX']=_0x18425f;
_0x560fc7['anchoredPositionY']=_0x1fee1d;
ig['tweensController']['slideTween'](_0x560fc7,_0x24dbcf?ig['DIRECTION']['LEFT']:ig['DIRECTION']['RIGHT'],0.5*_GAME_SETTINGS['PageChangeTime']);

}['bind'](this,_0x1105c7,_0x1105c7['anchoredPositionX'],_0x1105c7['anchoredPositionY']));

}
},'getBtnState':function(_0x35cc3b){
return _0x35cc3b==this['currentLevel']?ig['LevelState']['UNLOCKED']:_0x35cc3b<this['currentLevel']?ig['LevelState']['COMPLETED']:ig['LevelState']['LOCKED'];

},'loadData':function(){
this['maxLevel']=_LEVEL_DATA['length'];
this['currentLevel']=ig['game']['load']('currentLevel');

},'spawnEntity':function(_0x5f3f99,_0x2cf954,_0x7a9bf3,_0x3218dd){
_0x5f3f99=ig['game']['spawnEntity'](_0x5f3f99,this['pos']['x']+_0x2cf954,this['pos']['y']+_0x7a9bf3,_0x3218dd);
this['btnArr']['push'](_0x5f3f99);
return _0x5f3f99;

},'kill':function(){
for(var _0x1b7a12=this['btnArr']['length']-0x1;
0x0<=_0x1b7a12;
_0x1b7a12--)this['btnArr']['pop']()['kill']();
this['btnArr']=null;
this['pageIndicator']['kill']();
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.select-level-controller')['requires']('impact.entity','game.entities.controllers.controller','game.entities.background.simple-background','game.entities.buttons.button-back','game.entities.buttons.grid-page.grid-page')['defines'](function(){
EntitySelectLevelController=EntityController['extend']({
'init':function(_0x3dfe7c,_0x4499d9,_0x4526de){
this['parent'](_0x3dfe7c,_0x4499d9,_0x4526de);
this['background']=this['spawnEntity'](EntitySimpleBackground,0x0,0x0);
this['btnBack']=this['spawnEntity'](EntityButtonBack,0x0,0x0,{
'btnCallback':function(){
ig['game']['director']['previousLevel']();

}['bind'](this)
});
this['btnBack']['setAnchoredPosition'](0xf,0xf,'top-left');
this['title']=this['spawnEntity'](EntityUIText,0x0,0x0,{
'fontSize':0x36,'text':_STRINGS['Game']['SelectLevel']
});
this['title']['setAnchoredPosition'](0x0,-0x164,'middle-center');
this['gridPage']=this['spawnEntity'](EntityGridPage,0x0,0x0);
this['gridPage']['setAnchoredPosition'](0x0,0x0,'middle-center');

},'handleSwipe':function(){
if(this['gridPage']&&this['gridPage']['pageIndicator']&&this['pointer']){
this['pointer']['isFirstPressed']&&(this['firstTapPos']=new Vector2(this['pointer']['pos']['x'],this['pointer']['pos']['y']),this['swiped']=ig['DIRECTION']['CENTER']);
if(this['firstTapPos']){
var _0x6570d3=0.5*Math['min'](ig['responsive']['halfWidth'],ig['responsive']['halfHeight']),_0x5d71bc=this['firstTapPos']['x']-this['pointer']['pos']['x'];
0x0<_0x5d71bc&&Math['abs'](_0x5d71bc)>=_0x6570d3&&this['swiped']!=ig['DIRECTION']['RIGHT']?(this['gridPage']['pageIndicator']['rightBtnCallback'](),this['swiped']=ig['DIRECTION']['RIGHT'],this['firstTapPos']=new Vector2(this['pointer']['pos']['x'],this['pointer']['pos']['y'])):0x0>_0x5d71bc&&Math['abs'](_0x5d71bc)>=_0x6570d3&&this['swiped']!=ig['DIRECTION']['LEFT']&&(this['gridPage']['pageIndicator']['leftBtnCallback'](),this['swiped']=ig['DIRECTION']['LEFT'],this['firstTapPos']=new Vector2(this['pointer']['pos']['x'],this['pointer']['pos']['y']));

}if(this['pointer']['isReleased']||ig['ua']['mobile']&&'up'==this['pointer']['state'])this['firstTapPos']=null;

}
},'update':function(){
this['parent']();
this['handleSwipe']();

},'kill':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.select-level')['requires']('impact.image','game.entities.controllers.select-level-controller')['defines'](function(){
LevelSelectLevel={
'entities':[{
'type':'EntitySelectLevelController','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-pause-setting')['requires']('impact.entity','game.entities.buttons.button-anim')['defines'](function(){
EntityButtonPauseSetting=EntityButtonAnim['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/btn_pause_setting.png',0x32,0x32),'size':new Vector2(0x32,0x32),'parentEntity':null,'init':function(_0x38c040,_0x507d42,_0x28c939){
this['parent'](_0x38c040,_0x507d42,_0x28c939);
this['parentEntity']=_0x28c939['parentEntity'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-restart-game')['requires']('impact.entity','game.entities.buttons.button-anim')['defines'](function(){
EntityButtonRestartGame=EntityButtonAnim['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/btn_restart_game.png',0x32,0x32),'size':new Vector2(0x32,0x32),'init':function(_0x531e34,_0x35c1d6,_0x75bbf2){
this['parent'](_0x531e34,_0x35c1d6,_0x75bbf2);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.label-text')['requires']('impact.entity','game.entities.ui.ui-base')['defines'](function(){
EntityLabelText=EntityUIBase['extend']({
'text':'','label':'','labelSize':new Vector2(0x0,0x0),'size':{
'x':0x1,'y':0x1
},'alpha':0x1,'init':function(_0x1abd84,_0x55556a,_0x21729e){
this['parent'](_0x1abd84,_0x55556a,_0x21729e);
(this['fontSize']=_0x21729e['fontSize'])||(this['fontSize']='24');
(this['fontStyle']=_0x21729e['fontStyle'])||(this['fontStyle']='gothic');
(this['fontWeight']=_0x21729e['fontWeight'])||(this['fontWeight']='normal');
(this['fontColor']=_0x21729e['fontColor'])||(this['fontColor']='rgb(85,\x2098,\x20112)');

},'updateText':function(_0x17fae2){
this['text']=_0x17fae2;

},'draw':function(){
if(this['visible']){
this['parent']();
var _0x5c1dbf=ig['system']['context'];
_0x5c1dbf['globalAlpha']=this['alpha'];
_0x5c1dbf['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'];
var _0x2b20f0=_0x5c1dbf['measureText'](this['text'])['width'],_0x2479e7=_0x5c1dbf['measureText']('O')['width'];
this['size']['x']=_0x2b20f0+this['labelSize']['x'];
this['size']['y']=_0x2479e7;
_0x2b20f0=this['centerHorizontal']?0.5:0x1;
_0x5c1dbf['fillStyle']=this['fontColor'];
_0x5c1dbf['fillText'](this['label'],this['pos']['x'],this['pos']['y']+this['size']['y']*_0x2b20f0);
_0x5c1dbf['fillText'](this['text'],this['pos']['x']+this['labelSize']['x'],this['pos']['y']+this['size']['y']*_0x2b20f0);
_0x5c1dbf['globalAlpha']=0x1;

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.tile')['requires']('impact.entity')['defines'](function(){
ig['TileType']={
'BALL_FLOOR':-0x1,'FLOOR':0x0,'WALL':0x1,'FILLED_FLOOR':0x3
};
EntityTile=ig['Entity']['extend']({
'zIndex':0x1388,'tileSize':_GAME_SETTINGS['TileSize'],'size':new Vector2(_GAME_SETTINGS['TileSize'],_GAME_SETTINGS['TileSize']),'tileColor':'rgb(255,\x20107,\x20107)','filledColor':!0x1,'tileType':ig['TileType']['FLOOR'],'init':function(_0x5ea601,_0x316398,_0xdc777a){
this['parent'](_0x5ea601,_0x316398,_0xdc777a);

},'draw':function(){
var _0x38b56f=ig['system']['context'];
_0x38b56f['save']();
_0x38b56f['fillStyle']=this['tileColor'];
_0x38b56f['beginPath']();
var _0x4e8874=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
_0x38b56f['rect'](Math['round'](_0x4e8874['x']),Math['round'](_0x4e8874['y']),this['tileSize'],this['tileSize']);
_0x38b56f['fill']();
_0x38b56f['strokeStyle']=_GAME_SETTINGS['TileFloorBoderColor'];
var _0x373506=_GAME_SETTINGS['TileFloorBoderSize'];
_0x38b56f['lineWidth']=_0x373506;
_0x38b56f['strokeRect'](Math['round'](_0x4e8874['x'])+_0x373506,Math['round'](_0x4e8874['y'])+_0x373506,this['tileSize']-0x2*_0x373506,this['tileSize']-0x2*_0x373506);
_0x38b56f['restore']();
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.tile-floor')['requires']('impact.entity','game.entities.game.tile')['defines'](function(){
EntityTileFloor=EntityTile['extend']({
'zIndex':0x1388,'tileColor':_GAME_SETTINGS['TileFloorColor'],'type':ig['Entity']['TYPE']['FLOOR'],'visible':!0x0,'tileType':ig['TileType']['FLOOR'],'init':function(_0x12e54a,_0x40ebe3,_0x589554){
this['parent'](_0x12e54a,_0x40ebe3,_0x589554);

},'changeColor':function(_0x25b51e){
this['filledColor']=!0x0;
this['tileColor']=_0x25b51e;

},'draw':function(){
var _0x4daf11=ig['system']['context'];
_0x4daf11['save']();
this['parent']();
this['highlight']&&(_0x4daf11['globalCompositeOperation']='lighter',_0x4daf11['fillStyle']=_GAME_SETTINGS['HighlightColor'],_0x4daf11['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']));
_0x4daf11['globalCompositeOperation']='source-over';
_0x4daf11['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.tile-wall')['requires']('impact.entity','game.entities.game.tile')['defines'](function(){
EntityTileWall=EntityTile['extend']({
'zIndex':0x1770,'collides':ig['Entity']['COLLIDES']['FIXED'],'tileColor':_GAME_SETTINGS['TileWallColor'],'sideColor':_GAME_SETTINGS['TileSideColor'],'filledColor':!0x0,'tileType':ig['TileType']['WALL'],'isCovered':!0x1,'init':function(_0x3dc96a,_0x5a024b,_0x41d9fd){
this['parent'](_0x3dc96a,_0x5a024b,_0x41d9fd);
this['filledColor']=!0x0;

},'draw':function(){
var _0x2960b2=ig['system']['context'];
_0x2960b2['save']();
var _0xb5884a=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['isCovered']||(_0x2960b2['fillStyle']=this['sideColor'],_0x2960b2['beginPath'](),_0x2960b2['rect'](Math['round'](_0xb5884a['x']),Math['round'](_0xb5884a['y']+this['tileSize']*(0x1-_GAME_SETTINGS['TileWallHeight'])),this['tileSize'],this['tileSize']*_GAME_SETTINGS['TileWallHeight']),_0x2960b2['fill']());
_0x2960b2['fillStyle']=this['tileColor'];
_0x2960b2['beginPath']();
_0x2960b2['rect'](Math['round'](_0xb5884a['x']),Math['round'](_0xb5884a['y']),this['tileSize'],this['tileSize']*(0x1-(!this['isCovered']?_GAME_SETTINGS['TileWallHeight']:0x0)));
_0x2960b2['fill']();
_0x2960b2['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.animation-scaling')['requires']('impact.game','impact.animation')['defines'](function(){
ig['Animation']['inject']({
'scale':{
'x':0x1,'y':0x1
},'scaleAnchor':ig['DIRECTION']['CENTER'],'draw':function(_0x65cef5,_0x2aaa93){
var _0x3b571e=0x0,_0x51c41f=0x0;
switch(this['scaleAnchor']){
case ig['DIRECTION']['LEFT']:_0x3b571e=-(0x1-this['scale']['x'])*this['sheet']['width'];
break;
case ig['DIRECTION']['RIGHT']:_0x3b571e=(0x1-this['scale']['x'])*this['sheet']['width'];
break;
case ig['DIRECTION']['TOP']:_0x51c41f=-(0x1-this['scale']['y'])*this['sheet']['height'];
break;
case ig['DIRECTION']['BOT']:_0x51c41f=(0x1-this['scale']['y'])*this['sheet']['height'];

}var _0x4d3430=ig['system']['scale'];
ig['system']['context']['save']();
var _0x3fb122=_0x65cef5+this['sheet']['width']/0x2,_0x284e5d=_0x2aaa93+this['sheet']['height']/0x2;
ig['system']['context']['translate'](_0x3fb122*_0x4d3430,_0x284e5d*_0x4d3430);
ig['system']['context']['scale'](this['scale']['x'],this['scale']['y']);
ig['system']['context']['translate'](-_0x3fb122*_0x4d3430,-_0x284e5d*_0x4d3430);
this['parent'](_0x65cef5+_0x3b571e,_0x2aaa93+_0x51c41f);
ig['system']['context']['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.ball')['requires']('impact.entity','plugins.animation-scaling')['defines'](function(){
EntityBall=ig['Entity']['extend']({
'zIndex':0x1770,'maxVel':{
'x':0x2710,'y':0x2710
},'offset':{
'x':0x0,'y':0x5
},'collides':ig['Entity']['COLLIDES']['ACTIVE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/ball.png',0x32,0x32),'size':new Vector2(0x32,0x32),'spillColorArr':_GAME_SETTINGS['BallSpillColorArr'],'fillColor':'rgb(224,\x20104,\x20104)','fillColorArr':_GAME_SETTINGS['BallFillColorArr'],'spillColor':'rgb(195,\x2074,\x2074)','checkAgainst':ig['Entity']['TYPE']['FLOOR'],'parentEntity':null,'currentBall':0x0,'isMoving':!0x1,'blockMove':!0x1,'init':function(_0xaafeb6,_0x23661d,_0x335e3b){
this['parent'](_0xaafeb6,_0x23661d,_0x335e3b);
this['currentBall']=ig['game']['random'](0x0,this['fillColorArr']['length']-0x1);
this['spillColor']=this['spillColorArr'][this['currentBall']];
this['fillColor']=this['fillColorArr'][this['currentBall']];
this['addAnim']('idle',0x1,[this['currentBall']]);
this['parentEntity']=_0x335e3b['parentEntity'];

},'setNewDirection':function(_0x46646f){
if(!this['isMoving']){
var _0x2ffc13=_GAME_SETTINGS['BallSpeed'];
this['currentDirection']=_0x46646f;
switch(_0x46646f){
case ig['DIRECTION']['LEFT']:this['vel']=new Vector2(-_0x2ffc13,0x0);
break;
case ig['DIRECTION']['RIGHT']:this['vel']=new Vector2(_0x2ffc13,0x0);
break;
case ig['DIRECTION']['TOP']:this['vel']=new Vector2(0x0,-_0x2ffc13);
break;
case ig['DIRECTION']['BOT']:this['vel']=new Vector2(0x0,_0x2ffc13);

}ig['game']['gameController']['score']+=0x1;
this['stopTweens'](!0x0);
ig['soundHandler']['sfxPlayer']['stop']('hit');
ig['soundHandler']['sfxPlayer']['play']('slide');
ig['tweensController']['scalingAnimation'](this,ig['DIRECTION']['CENTER'],_GAME_SETTINGS['BallMoveAnimationTime'],0x0,function(){

}['bind'](this));

}
},'update':function(){
0x0==this['vel']['x']&&0x0==this['vel']['y']?(this['centeredPos'](),this['isMoving']&&(this['hitting']?this['isMoving']=!0x1:(this['hitting']=!0x0,ig['game']['gameController']['particles']['blastEffect'](this),ig['soundHandler']['sfxPlayer']['stop']('slide'),ig['soundHandler']['sfxPlayer']['play']('hit'),ig['tweensController']&&ig['tweensController']['scalingAnimation'](this,this['currentDirection'],_GAME_SETTINGS['BallHitAnimationTime'],0x0,function(){
this['hitting']=this['isMoving']=!0x1;

}['bind'](this))))):(ig['game']['gameController']['particles']['spillEffect'](this),this['anchoredPositionX']+=this['vel']['x']*ig['system']['tick'],this['anchoredPositionY']+=this['vel']['y']*ig['system']['tick'],this['isMoving']=!0x0);
this['parent']();

},'draw':function(){
var _0x5c4875=ig['system']['context'];
_0x5c4875['save']();
_0x5c4875['fillStyle']='rgba(0,\x200,\x200,\x200.2)';
_0x5c4875['beginPath']();
var _0x4d369a=0x0,_0x4f81da=0x0;
switch(this['currentDirection']){
case ig['DIRECTION']['LEFT']:_0x4d369a=-0x1;
break;
case ig['DIRECTION']['RIGHT']:_0x4d369a=0x1;
break;
case ig['DIRECTION']['TOP']:_0x4f81da=-0x1;
break;
case ig['DIRECTION']['BOT']:_0x4f81da=0x1;

}_0x5c4875['ellipse'](this['pos']['x']+0.5*this['size']['x']+0.6*((0x1-this['currentAnim']['scale']['x'])*this['size']['x'])*_0x4d369a,this['pos']['y']+0.6*this['size']['y']+0.6*((0x1-this['currentAnim']['scale']['y'])*this['size']['y'])*_0x4f81da,0.4*this['size']['x']*this['currentAnim']['scale']['x'],0.4*this['size']['y']*this['currentAnim']['scale']['y'],0x0,0x0,0x2*Math['PI']);
_0x5c4875['fill']();
this['parent']();
this['highlight']&&(_0x5c4875['globalCompositeOperation']='lighter',_0x5c4875['fillStyle']=_GAME_SETTINGS['HighlightColor'],_0x5c4875['beginPath'](),_0x5c4875['arc'](this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y'],0.5*this['size']['x'],0x0,0x2*Math['PI'],!0x1),_0x5c4875['fill']());
_0x5c4875['globalCompositeOperation']='source-over';
_0x5c4875['restore']();

},'centeredPos':function(){
this['currentFloor']&&(this['anchoredPositionX']=this['currentFloor']['anchoredPositionX'],this['anchoredPositionY']=this['currentFloor']['anchoredPositionY']);

},'standingOnFloor':function(_0x40630f){
this['currentAnim']['update']();
this['blockMove']||(this['currentFloor']=_0x40630f);
this['currentFloor']['filledColor']||(this['currentFloor']['changeColor'](this['fillColor']),this['parentEntity']&&'function'==typeof this['parentEntity']['checkFilledTile']&&this['parentEntity']['checkFilledTile']());

},'check':function(_0x132715){
this['distanceTo'](_0x132715)<0.5*this['size']['x']&&this['standingOnFloor'](_0x132715);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.map-controller')['requires']('impact.entity','game.entities.controllers.controller','game.entities.game.tile-floor','game.entities.game.tile-wall','game.entities.game.ball')['defines'](function(){
ig['MapState']={
'LOAD_LEVEL':0x0,'FINISHED':0x1
};
EntityMapController=EntityController['extend']({
'zIndex':0x1388,'tileMap':[],'maxRow':0x0,'maxCol':0x0,'rowSize':0x0,'colSize':0x0,'tileSize':_GAME_SETTINGS['TileSize'],'levelId':-0x1,'levelData':null,'levelBall':null,'currentLevel':0x0,'isReady':!0x1,'onLevelCompleted':null,'init':function(_0x5d13a9,_0xf91b5f,_0xca732f){
this['parent'](_0x5d13a9,_0xf91b5f,_0xca732f);
this['isReady']=!0x1;

},'loadData':function(_0x30d4e7){
ig['game']['selectedLevel']=ig['game']['selectedLevel']||0x0;
_DEBUG['Enabled']&&_DEBUG['LoadLastLevel']&&(ig['game']['selectedLevel']=ig['game']['selectedLevel']||_LEVEL_DATA['length']-0x1);
var _0x372f29=_LEVEL_DATA[ig['game']['selectedLevel']];
_0x30d4e7&&(_0x372f29=_TUTORIAL_DATA);
_0x372f29?(this['levelId']=_0x372f29['id'],_0x30d4e7=ig['game']['load']('scoreData')[this['levelId']],void 0x0===_0x30d4e7&&(_0x30d4e7=-0x1,console['log']('No\x20previous\x20Score')),this['bestScore']=_0x30d4e7,this['levelData']=_0x372f29['data'],this['levelBall']=_0x372f29['ball'],this['currentLevel']=ig['game']['selectedLevel'],this['generateMap'](_0x372f29)):(ig['game']['director']['nextLevel'](),console['log']('Coming\x20soon!!'));

},'generateBorder':function(_0x7a3ca,_0x3bcceb){
for(var _0x4d1331=this['tileSize']*_0x7a3ca,_0x400a0a=this['tileSize']*_0x3bcceb,_0x549d91=0x0;
_0x549d91<_0x7a3ca;
++_0x549d91)for(var _0x14e977=0x0;
_0x14e977<_0x3bcceb;
++_0x14e977)if(0x0==_0x14e977||_0x14e977==_0x3bcceb-0x1||0x0==_0x549d91||_0x549d91==_0x7a3ca-0x1){
var _0x2810c3=this['createTile'](ig['TileType']['WALL']);
_0x2810c3['isCovered']=!0x0;
if(0x0==_0x549d91){
var _0x18b3b0=this['getTile'](_0x14e977-0x1,_0x549d91);
_0x18b3b0&&_0x18b3b0['tileType']==ig['TileType']['FLOOR']&&(_0x2810c3['isCovered']=!0x1);

}_0x2810c3['setAnchoredPosition'](-(0.5*_0x400a0a)+_0x14e977*this['tileSize'],-(0.5*_0x4d1331)+_0x549d91*this['tileSize'],'middle-center');

}
},'getTile':function(_0x5aa758,_0x1faf1a){
return ig['game']['checkValidRange'](_0x5aa758,0x0,this['maxCol']-0x1)&&ig['game']['checkValidRange'](_0x1faf1a,0x0,this['maxRow']-0x1)?this['tileMap'][_0x1faf1a*this['maxCol']+_0x5aa758]:null;

},'createTile':function(_0x274141){
switch(_0x274141){
case ig['TileType']['FLOOR']:return this['spawnEntity'](EntityTileFloor,0x0,0x0,{

});
case ig['TileType']['WALL']:return this['spawnEntity'](EntityTileWall,0x0,0x0,{

});

}
},'checkCovered':function(_0xe60eeb,_0x114b7d,_0x201e2f){
_0x114b7d+=0x1;
_0x201e2f||console['log']('No\x20map\x20data');
var _0x5c6c86=_0x201e2f[_0x114b7d];
return _0x114b7d==_0x201e2f['length']?!0x0:_0x5c6c86&&(_0xe60eeb=_0x5c6c86[_0xe60eeb],void 0x0!==_0xe60eeb)?_0xe60eeb:!0x1;

},'generateMap':function(_0x2bfaff){
if(_0x2bfaff['data']){
_0x2bfaff=_0x2bfaff['data'];
this['maxRow']=_0x2bfaff['length'];
if(!_0x2bfaff[0x0])throw'Not\x202D\x20array';
this['maxCol']=_0x2bfaff[0x0]['length'];
this['rowSize']=this['tileSize']*this['maxRow'];
this['colSize']=this['tileSize']*this['maxCol'];
for(var _0x3d1a17=0x0;
_0x3d1a17<this['maxRow'];
++_0x3d1a17)for(var _0xbf08b4=_0x2bfaff[_0x3d1a17],_0x32b36c=0x0;
_0x32b36c<this['maxCol'];
++_0x32b36c){
var _0x571bc2=this['createTile'](_0xbf08b4[_0x32b36c]);
_0x571bc2['isCovered']=this['checkCovered'](_0x32b36c,_0x3d1a17,_0x2bfaff);
_0x571bc2['setAnchoredPosition'](-(0.5*this['colSize'])+_0x32b36c*this['tileSize'],-(0.5*this['rowSize'])+_0x3d1a17*this['tileSize'],'middle-center');
this['tileMap']['push'](_0x571bc2);

}this['generateBorder'](this['maxRow']+0x2,this['maxCol']+0x2);
this['appear']();
this['isReady']=!0x0;

}else ig['game']['director']['nextLevel'](),console['log']('No\x20map\x20data!!');

},'checkFilledTile':function(_0x52b6bf){
var _0x1eed52=0x0;
this['tileMap']['forEach'](function(_0x249aaf){
_0x249aaf['filledColor']||(_0x1eed52+=0x1);

}['bind'](this));
if(0x0==_0x1eed52){
if(_0x52b6bf)return!0x0;
if('function'==typeof this['onLevelCompleted'])this['onLevelCompleted']();

}return!0x1;

},'highlightFloor':function(){
this['tileMap']['forEach'](function(_0x4d6752){
_0x4d6752['type']==ig['Entity']['TYPE']['FLOOR']&&ig['tweensController']&&ig['tweensController']['highlightTween'](_0x4d6752);

}['bind'](this));

},'removeHighlightFloor':function(){
this['tileMap']['forEach'](function(_0x23b341){
_0x23b341['type']==ig['Entity']['TYPE']['FLOOR']&&(_0x23b341['highlight']=!0x1,_0x23b341['stopTweens']());

}['bind'](this));

},'kill':function(){
this['tileMap']=null;
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('impact.entity-pool')['requires']('impact.game')['defines'](function(){
ig['EntityPool']={
'pools':{

},'mixin':{
'staticInstantiate':function(_0x40e7d3,_0x3794db,_0xda196){
return ig['EntityPool']['getFromPool'](this['classId'],_0x40e7d3,_0x3794db,_0xda196);

},'erase':function(){
ig['EntityPool']['putInPool'](this);

}
},'enableFor':function(_0x170ff7){
_0x170ff7['inject'](this['mixin']);

},'getFromPool':function(_0x55501a,_0x2d2a4c,_0x414cdd,_0x15d825){
_0x55501a=this['pools'][_0x55501a];
if(!_0x55501a||!_0x55501a['length'])return null;
_0x55501a=_0x55501a['pop']();
_0x55501a['reset'](_0x2d2a4c,_0x414cdd,_0x15d825);
return _0x55501a;

},'putInPool':function(_0x2229ad){
this['pools'][_0x2229ad['classId']]?this['pools'][_0x2229ad['classId']]['push'](_0x2229ad):this['pools'][_0x2229ad['classId']]=[_0x2229ad];

},'drainPool':function(_0x19180c){
delete this['pools'][_0x19180c];

},'drainAllPools':function(){
this['pools']={

};

}
};
ig['Game']['inject']({
'loadLevel':function(_0x308e99){
ig['EntityPool']['drainAllPools']();
this['parent'](_0x308e99);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.particles.particle')['requires']('impact.entity','impact.entity-pool','plugins.tween')['defines'](function(){
PARTICLE_TYPE={
'CIRCLE':0x0,'RECT':0x1,'ECLIP':0x2,'SQUARE':0x3,'TOTAL':0x4
};
EntityParticle=ig['Entity']['extend']({
'zIndex':0x1869f,'size':new Vector2(0x1,0x1),'callbackWhenEnd':null,'visible':!0x0,'fillColor':'rgb(255,\x20255,\x20255)','particleType':PARTICLE_TYPE['CIRCLE'],'init':function(_0x509198,_0x27b95b,_0x2abcab){
if(this['stickedEntity']=_0x2abcab['stickedEntity'])this['zIndex']=this['stickedEntity']['zIndex'],this['fillColor']=this['stickedEntity']['spillColor'],this['anchoredPositionX']=this['stickedEntity']['anchoredPositionX'],this['anchoredPositionX']=this['stickedEntity']['anchoredPositionY'];
this['particleAlpha']=0x1;
this['parent'](_0x509198,_0x27b95b,_0x2abcab);

},'reset':function(_0x40d044,_0x8c631e,_0x96e2c4){
if(this['stickedEntity']=_0x96e2c4['stickedEntity'])this['zIndex']=this['stickedEntity']['zIndex'],this['fillColor']=this['stickedEntity']['spillColor'],this['anchoredPositionX']=this['stickedEntity']['anchoredPositionX'],this['anchoredPositionX']=this['stickedEntity']['anchoredPositionY'];
this['particleAlpha']=0x1;
this['parent'](_0x40d044,_0x8c631e,_0x96e2c4);

},'update':function(){
this['parent']();
this['gravityFactor']&&(this['anchoredPositionX']+=this['vel']['x']*ig['system']['tick'],this['anchoredPositionY']+=this['vel']['y']*ig['system']['tick']);

},'draw':function(){
if(this['visible']){
var _0x504460=ig['system']['context'];
_0x504460['save']();
_0x504460['globalAlpha']=this['particleAlpha'];
_0x504460['fillStyle']=this['fillColor'];
_0x504460['beginPath']();
var _0x1800bd=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
'none'==this['anchorType']&&(_0x1800bd=this['pos']);
switch(this['particleType']){
case PARTICLE_TYPE['CIRCLE']:var _0x218efe=_0x504460['createRadialGradient'](Math['round'](_0x1800bd['x'])-0.25*this['size']['x'],Math['round'](_0x1800bd['y'])-0.25*this['size']['y'],this['size']['x'],Math['round'](_0x1800bd['x'])-0.25*this['size']['x'],Math['round'](_0x1800bd['y'])-0.25*this['size']['y'],0.1*this['size']['x']);
_0x218efe['addColorStop'](0x0,this['stickedEntity']['spillColor']);
_0x218efe['addColorStop'](0x1,this['stickedEntity']['fillColor']);
_0x504460['fillStyle']=_0x218efe;
_0x504460['arc'](Math['round'](_0x1800bd['x']),Math['round'](_0x1800bd['y']),this['size']['x'],0x0,0x2*Math['PI']);
_0x504460['fill']();
break;
case PARTICLE_TYPE['RECT']:_0x504460['rect'](Math['round'](_0x1800bd['x']),Math['round'](_0x1800bd['y']),this['size']['x'],this['size']['y']);
_0x504460['fill']();
break;
case PARTICLE_TYPE['ECLIP']:this['ovalScalar']=0.5;
this['particleWobble']+=0.05;
this['particleTiltAngle']+=0.1;
this['tiltSin']=Math['sin'](this['particleTiltAngle']);
this['tiltCos']=Math['cos'](this['particleTiltAngle']);
this['wobbleX']=_0x1800bd['x']+this['size']['x']*Math['cos'](this['particleWobble']);
this['wobbleY']=_0x1800bd['y']+this['size']['y']*Math['sin'](this['particleWobble']);
var _0x7563a3=Math['random']()+0x5,_0x218efe=_0x1800bd['x']+_0x7563a3*this['tiltCos'],_0x3fabe6=_0x1800bd['y']+_0x7563a3*this['tiltSin'],_0x3379f4=this['wobbleX']+_0x7563a3*this['tiltCos'],_0x7563a3=this['wobbleY']+_0x7563a3*this['tiltSin'];
_0x504460['ellipse'](Math['round'](_0x1800bd['x']),Math['round'](_0x1800bd['y']),Math['abs'](_0x3379f4-_0x218efe)*this['ovalScalar'],Math['abs'](_0x7563a3-_0x3fabe6)*this['ovalScalar'],Math['PI']/0xa*this['particleWobble'],0x0,0x2*Math['PI']);
_0x504460['fill']();
break;
case PARTICLE_TYPE['SQUARE']:this['ovalScalar']=0.5,this['particleWobble']+=0.05,this['particleTiltAngle']+=0.1,this['tiltSin']=Math['sin'](this['particleTiltAngle']),this['tiltCos']=Math['cos'](this['particleTiltAngle']),this['wobbleX']=_0x1800bd['x']+this['size']['x']*Math['cos'](this['particleWobble']),this['wobbleY']=_0x1800bd['y']+this['size']['y']*Math['sin'](this['particleWobble']),_0x7563a3=Math['random']()+0x5,_0x218efe=_0x1800bd['x']+_0x7563a3*this['tiltCos'],_0x3fabe6=_0x1800bd['y']+_0x7563a3*this['tiltSin'],_0x3379f4=this['wobbleX']+_0x7563a3*this['tiltCos'],_0x7563a3=this['wobbleY']+_0x7563a3*this['tiltSin'],_0x504460['moveTo'](Math['floor'](_0x1800bd['x']),Math['floor'](_0x1800bd['y'])),_0x504460['lineTo'](Math['floor'](this['wobbleX']),Math['floor'](_0x3fabe6)),_0x504460['lineTo'](Math['floor'](_0x3379f4),Math['floor'](_0x7563a3)),_0x504460['lineTo'](Math['floor'](_0x218efe),Math['floor'](this['wobbleY'])),_0x504460['closePath'](),_0x504460['fill']();

}_0x504460['globalAlpha']=0x1;
_0x504460['restore']();

}
},'startSpillAnimationTween':function(){
var _0x4e795f=ig['game']['random'](0.45*-_GAME_SETTINGS['TileSize']+0.5*this['size']['x'],0.45*_GAME_SETTINGS['TileSize']-0.5*this['size']['x']),_0xdca568=ig['game']['random'](0.45*-_GAME_SETTINGS['TileSize']+0.5*this['size']['y'],0.45*_GAME_SETTINGS['TileSize']-0.5*this['size']['y']);
if(this['stickedEntity']['currentDirection'])switch(this['stickedEntity']['currentDirection']){
case ig['DIRECTION']['LEFT']:_0x4e795f=ig['game']['random'](0x0,0.45*_GAME_SETTINGS['TileSize']);
break;
case ig['DIRECTION']['RIGHT']:_0x4e795f=ig['game']['random'](0.45*-_GAME_SETTINGS['TileSize'],0x0);
break;
case ig['DIRECTION']['TOP']:_0xdca568=ig['game']['random'](0x0,0.45*_GAME_SETTINGS['TileSize']);
break;
case ig['DIRECTION']['BOT']:_0xdca568=ig['game']['random'](0.45*-_GAME_SETTINGS['TileSize'],0x0);

}var _0x4c11bf=this['anchoredPositionX'],_0x39b8ef=this['anchoredPositionY'];
this['anchoredPositionX']+=0.5*_0x4e795f;
this['anchoredPositionY']+=0.5*_0xdca568;
this['tween']({
'anchoredPositionX':_0x4c11bf+_0x4e795f,'anchoredPositionY':_0x39b8ef+_0xdca568
},0.1,{
'delay':0x0,'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']();

},'startConfettiAnimationTween':function(){
var _0x4f74cf=ig['game']['random'](0x4*-_GAME_SETTINGS['TileSize'],0x4*_GAME_SETTINGS['TileSize']),_0x570abb=ig['game']['random'](0x3*-_GAME_SETTINGS['TileSize'],0.5*-_GAME_SETTINGS['TileSize']),_0x5d5dfd=this['anchoredPositionX'],_0x1d80d6=this['anchoredPositionY'];
this['anchoredPositionX']=this['anchoredPositionX'];
this['anchoredPositionY']=this['anchoredPositionY'];
this['confettiEndTween']=this['tween']({
'particleAlpha':0x0
},0.5,{
'delay':1.5,'onComplete':function(){
this['kill']();

}['bind'](this)
});
this['tween']({
'anchoredPositionX':_0x5d5dfd+_0x4f74cf,'anchoredPositionY':_0x1d80d6+_0x570abb
},0.2,{
'delay':0x0,'onComplete':function(){
this['gravityFactor']=0x1;
this['vel']['x']=0.25*_0x4f74cf;
this['confettiEndTween']&&this['confettiEndTween']['start']();

}['bind'](this)
})['start']();

},'kill':function(){
this['callbackWhenEnd']&&'function'==typeof this['callbackWhenEnd']&&this['callbackWhenEnd']();
this['parent']();

}
});
ig['EntityPool']['enableFor'](EntityParticle);

});
ig['baked']=!0x0;
ig['module']('game.entities.game.particles.particles')['requires']('impact.entity','game.entities.game.particles.particle')['defines'](function(){
EntityParticles=ig['Entity']['extend']({
'size':new Vector2(0x1,0x1),'particles':[],'init':function(_0x4989f9,_0x412385,_0x32fcb5){
this['parent'](_0x4989f9,_0x412385,_0x32fcb5);
this['anchoredPositionX']=_0x4989f9;
this['anchoredPositionY']=_0x412385;

},'clearParticle':function(){
this['particles']=this['particles']['filter'](function(_0xfe3c7b){
return!_0xfe3c7b['_killed'];

});

},'kill':function(){
this['particles']['forEach'](function(_0x4a1c79){
_0x4a1c79['kill']();

});
this['parent']();

},'spillEffect':function(_0x414551,_0x468621){
this['clearParticle']();
for(var _0x24f3e6=0x0;
0xa>_0x24f3e6;
_0x24f3e6++){
var _0xb37c50=ig['game']['spawnEntity'](EntityParticle,0x0,0x0,{
'stickedEntity':_0x414551,'size':new Vector2(ig['game']['random'](0x1,0x5),ig['game']['random'](0x1,0x5))
});
_0xb37c50['setAnchoredPosition'](_0x414551['anchoredPositionX']+0.5*_0x414551['size']['x'],_0x414551['anchoredPositionY']+0.5*_0x414551['size']['x'],_0x414551['anchorType']);
_0xb37c50['startSpillAnimationTween']();
this['particles']['push'](_0xb37c50);

}_0x468621&&(this['particles'][this['particles']['length']-0x1]['callbackWhenEnd']=_0x468621);

},'blastEffect':function(_0x227669,_0x49c80b){
this['clearParticle']();
for(var _0x316c5a=0x0;
0xa>_0x316c5a;
_0x316c5a++){
var _0x3b2434=ig['game']['spawnEntity'](EntityParticle,0x0,0x0,{
'stickedEntity':_0x227669,'size':new Vector2(ig['game']['random'](0x2,0x6),ig['game']['random'](0x2,0x6))
});
_0x3b2434['setAnchoredPosition'](_0x227669['anchoredPositionX']+0.5*_0x227669['size']['x'],_0x227669['anchoredPositionY']+0.5*_0x227669['size']['x'],_0x227669['anchorType']);
_0x3b2434['startSpillAnimationTween']();
this['particles']['push'](_0x3b2434);

}_0x49c80b&&(this['particles'][this['particles']['length']-0x1]['callbackWhenEnd']=_0x49c80b);

},'confettiEffect':function(_0x3baad4,_0x5f4445){
this['clearParticle']();
for(var _0x3be4a8=['rgb(0,\x20255,\x20255)','rgb(255,\x200,\x20255)','rgb(255,\x20255,\x200)'],_0x2d2c82=0x0;
0x64>_0x2d2c82;
_0x2d2c82++){
var _0x4a7ab2=ig['game']['spawnEntity'](EntityParticle,0x0,0x0,{
'zIndex':_0x3baad4['zIndex']+0x1,'stickedEntity':_0x3baad4,'size':new Vector2(ig['game']['random'](0x5,0x14),ig['game']['random'](0x5,0x14)),'particleType':ig['game']['random'](PARTICLE_TYPE['ECLIP'],PARTICLE_TYPE['SQUARE']),'particleAngle':ig['game']['randomFloat'](0x0,Math['PI']),'particleWobble':0xa*Math['random'](),'particleTiltAngle':Math['random']()*Math['PI'],'fillColor':_0x3be4a8[ig['game']['random'](0x0,_0x3be4a8['length']-0x1)]
});
_0x4a7ab2['setAnchoredPosition'](_0x3baad4['anchoredPositionX']+0.5*_0x3baad4['size']['x'],_0x3baad4['anchoredPositionY']+0.5*_0x3baad4['size']['y'],_0x3baad4['anchorType']);
ig['game']['checkEntityType'](_0x3baad4,EntityUIText)&&_0x4a7ab2['setAnchoredPosition'](_0x3baad4['anchoredPositionX'],_0x3baad4['anchoredPositionY']+0.5*_0x3baad4['size']['y'],_0x3baad4['anchorType']);
_0x4a7ab2['startConfettiAnimationTween']();
this['particles']['push'](_0x4a7ab2);

}_0x5f4445&&(this['particles'][this['particles']['length']-0x1]['callbackWhenEnd']=_0x5f4445);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-next-level')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
ig['LevelState']={
'LOCKED':-0x1,'UNLOCKED':0x0,'COMPLETED':0x1
};
EntityButtonNextLevel=EntityButton['extend']({
'size':new Vector2(0x10e,0x46),'btnColor':'rgb(78,\x20205,\x20196)','text':'button','init':function(_0x5882f6,_0x4e48c2,_0x3813d6){
this['parent'](_0x5882f6,_0x4e48c2,_0x3813d6);
this['fontSize']=0x30;
this['fontStyle']='gothic';
this['fontWeight']='bold';
this['fontColor']='rgb(255,\x20255,\x20255)';
this['text']=_0x3813d6['text'];

},'draw':function(){
if(this['visible']){
var _0x59a7ed=ig['system']['context'];
_0x59a7ed['save']();
this['btnScale']=this['isClicking']?0.9:0x1;
var _0xc6ff5b=new Vector2(this['size']['x']*this['btnScale'],this['size']['y']*this['btnScale']);
_0x59a7ed['fillStyle']=this['btnColor'];
_0x59a7ed['beginPath']();
_0x59a7ed['rect'](this['pos']['x']+0.5*(this['size']['x']-_0xc6ff5b['x']),this['pos']['y']+0.5*(this['size']['y']-_0xc6ff5b['y']),_0xc6ff5b['x'],_0xc6ff5b['y']);
_0x59a7ed['fill']();
_0x59a7ed['fillStyle']=this['fontColor'];
_0x59a7ed['font']=this['fontWeight']+'\x20'+this['fontSize']*this['btnScale']+'px\x20'+this['fontStyle'];
_0x59a7ed['fillText'](this['text'],this['pos']['x']+0.5*this['size']['x']-0.5*_0x59a7ed['measureText'](this['text'])['width'],this['pos']['y']+0.7*this['size']['y']);
_0x59a7ed['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.trail')['requires']('impact.entity')['defines'](function(){
GameTrailNode=ig['Class']['extend']({
'zIndex':0x1194,'x':0x0,'y':0x0,'time':0x0,'remainder':0x0,'prev':null,'next':null,'l':0x0,'w':0x1,'dx':0x0,'dy':0x0,'adx':0x0,'ady':0x0,'ndx':0x0,'ndy':0x0,'init':function(_0x55050c,_0x55021f,_0x516eec,_0x30c108){
this['x']=_0x55050c;
this['y']=_0x55021f;
this['time']=_0x516eec;
this['remainder']=_0x30c108;

},'setNext':function(_0x2788a9){
this['next']=_0x2788a9;
_0x2788a9=this['next']['x']-this['x'];
var _0x3fc3b3=this['next']['y']-this['y'],_0x32bbe8=Math['sqrt'](_0x2788a9*_0x2788a9+_0x3fc3b3*_0x3fc3b3);
this['l']=_0x32bbe8;
this['next']['l']=_0x32bbe8;
this['next']['dx']=_0x2788a9/_0x32bbe8;
this['next']['dy']=_0x3fc3b3/_0x32bbe8;
this['next']['ndx']=-this['next']['dy'];
this['next']['ndy']=this['next']['dx'];
this['prev']?(this['adx']=(this['dx']+this['next']['dx'])/0x2,this['ady']=(this['dy']+this['next']['dy'])/0x2,this['ndx']=-this['ady'],this['ndy']=this['adx']):(this['adx']=this['next']['dx'],this['ady']=this['next']['dy'],this['ndx']=-this['ady'],this['ndy']=this['adx'],this['dx']=this['next']['dx'],this['dy']=this['next']['dy']);

},'setPrev':function(_0x58cf8b){
this['prev']=_0x58cf8b;

}
});
EntityBallTrail=ig['Entity']['extend']({
'zIndex':0xfa0,'nodeList':[],'lineList':[],'pollInterval':0.01,'pollMaxDuration':0.15,'maxPollInterval':0.1,'nodeMinDistance':0xf,'chains':[],'enabled':!0x1,'ball':null,'init':function(_0x4ea36b,_0x2899c0,_0x3ff5f0){
this['parent'](_0x4ea36b,_0x2899c0,_0x3ff5f0);
this['fillColor']=_0x3ff5f0['fillColor']||'rgba(255,\x200,\x200,\x200.25)';
this['radius']=_0x3ff5f0['radius'];

},'draw':function(){
if(this['ball']&&!ig['game']['gamePaused']){
var _0xa85f4a=ig['system']['context'];
_0xa85f4a['save']();
for(var _0x415a53=0x0;
_0x415a53<this['lineList']['length'];
_0x415a53++)this['drawLineFromNodeList'](this['lineList'][_0x415a53]);
this['drawLineFromNodeList'](this['nodeList']);
_0xa85f4a['restore']();

}
},'update':function(){
for(var _0x815f74=ig['system']['clock']['delta'](),_0xafabe1=_0x815f74%this['pollInterval'];
0x0<this['nodeList']['length'];
){
var _0x3e597f=this['nodeList'][0x0];
if(_0x815f74-_0xafabe1-(_0x3e597f['time']-_0x3e597f['remainder'])>=this['pollMaxDuration'])this['nodeList']['splice'](0x0,0x1),0x0<this['nodeList']['length']&&this['nodeList'][0x0]['setPrev'](null);
else break;

}for(var _0x20bba1=0x0;
_0x20bba1<this['lineList']['length'];
){
for(var _0x1d4ac8=this['lineList'][_0x20bba1];
0x0<_0x1d4ac8['length'];
)if(_0x3e597f=_0x1d4ac8[0x0],_0x815f74-_0xafabe1-(_0x3e597f['time']-_0x3e597f['remainder'])>=this['pollMaxDuration'])_0x1d4ac8['splice'](0x0,0x1),0x0<_0x1d4ac8['length']&&_0x1d4ac8[0x0]['setPrev'](null);
else break;
0x0==_0x1d4ac8['length']?this['lineList']['splice'](0x0,0x1):_0x20bba1++;

}if(!(0x0<this['nodeList']['length']&&(_0x20bba1=this['nodeList'][this['nodeList']['length']-0x1],_0x815f74-(_0x20bba1['time']-_0x20bba1['remainder'])<this['pollInterval']))&&this['ball']){
_0x20bba1=this['ball']['getPos']();
this['radius']=this['radius']||this['ball']['size']['x']/0x2;
_0x3e597f=_0x20bba1['x'];
_0x1d4ac8=_0x20bba1['y'];
if(0x0<this['nodeList']['length']){
var _0x20bba1=this['nodeList'][this['nodeList']['length']-0x1],_0x2e30ce=_0x3e597f-_0x20bba1['x'],_0x20bba1=_0x1d4ac8-_0x20bba1['y'];
if(_0x2e30ce*_0x2e30ce+_0x20bba1*_0x20bba1<this['nodeMinDistance'])return;

}_0x815f74=new GameTrailNode(_0x3e597f,_0x1d4ac8,_0x815f74,_0xafabe1);
0x0<this['nodeList']['length']&&(_0x20bba1=this['nodeList'][this['nodeList']['length']-0x1],_0x20bba1['setNext'](_0x815f74),_0x815f74['setPrev'](_0x20bba1));
this['nodeList']['push'](_0x815f74);

}
},'drawLineFromNodeList':function(_0x13c6ef){
if(_0x13c6ef&&!(0x1>=_0x13c6ef['length'])){
var _0x3ffa0a=ig['system']['context'];
_0x3ffa0a['save']();
_0x3ffa0a['lineWidth']=this['ball']['size']['x'];
_0x3ffa0a['strokeStyle']=this['fillColor'];
for(var _0x115ce5=this['radius'],_0x3755ae=0x0;
_0x3755ae<_0x13c6ef['length'];
_0x3755ae++){
var _0x52570a=_0x13c6ef[_0x3755ae],_0x146158=ig['system']['clock']['delta']()-_0x52570a['time'],_0x146158=_0x146158/this['pollMaxDuration'];
0x1<_0x146158&&(_0x146158=0x1);
_0x146158=0x1-_0x146158;
_0x52570a['t']=_0x146158;
_0x52570a['w']=_0x115ce5*_0x146158;

}_0x3ffa0a['beginPath']();
_0x52570a=_0x13c6ef[0x0];
_0x146158=_0x52570a['x']-_0x52570a['dx']*_0x52570a['w'];
_0x52570a=_0x52570a['y']-_0x52570a['dy']*_0x52570a['w'];
_0x3ffa0a['moveTo'](_0x146158,_0x52570a);
for(_0x3755ae=0x0;
_0x3755ae<_0x13c6ef['length']-0x1;
_0x3755ae++)_0x52570a=_0x13c6ef[_0x3755ae],_0x146158=_0x52570a['x']+_0x52570a['ndx']*_0x52570a['w'],_0x52570a=_0x52570a['y']+_0x52570a['ndy']*_0x52570a['w'],_0x3ffa0a['lineTo'](_0x146158,_0x52570a);
_0x52570a=_0x13c6ef[_0x13c6ef['length']-0x1];
_0x115ce5>_0x52570a['l']&&(_0x115ce5=_0x52570a['l']);
_0x146158=_0x52570a['x']+_0x52570a['ndx']*_0x52570a['w']-_0x52570a['dx']*_0x115ce5;
_0x52570a=_0x52570a['y']+_0x52570a['ndy']*_0x52570a['w']-_0x52570a['dy']*_0x115ce5;
_0x3ffa0a['lineTo'](_0x146158,_0x52570a);
_0x52570a=_0x13c6ef[_0x13c6ef['length']-0x1];
_0x146158=_0x52570a['x']+_0x52570a['dx']*_0x52570a['w'];
_0x52570a=_0x52570a['y']+_0x52570a['dy']*_0x52570a['w'];
_0x3ffa0a['lineTo'](_0x146158,_0x52570a);
_0x52570a=_0x13c6ef[_0x13c6ef['length']-0x1];
_0x146158=_0x52570a['x']-_0x52570a['ndx']*_0x52570a['w']-_0x52570a['dx']*_0x115ce5;
_0x52570a=_0x52570a['y']-_0x52570a['ndy']*_0x52570a['w']-_0x52570a['dy']*_0x115ce5;
_0x3ffa0a['lineTo'](_0x146158,_0x52570a);
for(_0x3755ae=_0x13c6ef['length']-0x2;
0x0<=_0x3755ae;
_0x3755ae--)_0x52570a=_0x13c6ef[_0x3755ae],_0x146158=_0x52570a['x']-_0x52570a['ndx']*_0x52570a['w'],_0x52570a=_0x52570a['y']-_0x52570a['ndy']*_0x52570a['w'],_0x3ffa0a['lineTo'](_0x146158,_0x52570a);
_0x3ffa0a['closePath']();
_0x3ffa0a['fillStyle']='rgba(255,\x20255,\x20255,\x200.75)';
_0x3ffa0a['fill']();
_0x115ce5=this['radius']+0x5;
for(_0x3755ae=0x0;
_0x3755ae<_0x13c6ef['length'];
_0x3755ae++)_0x52570a=_0x13c6ef[_0x3755ae],_0x146158=ig['system']['clock']['delta']()-_0x52570a['time'],_0x146158/=this['pollMaxDuration'],0x1<_0x146158&&(_0x146158=0x1),_0x146158-=0x1,_0x52570a['t']=_0x146158,_0x52570a['w']=_0x115ce5*_0x146158*_0x146158;
_0x3ffa0a['beginPath']();
_0x52570a=_0x13c6ef[0x0];
_0x146158=_0x52570a['x']-_0x52570a['dx']*_0x52570a['w'];
_0x52570a=_0x52570a['y']-_0x52570a['dy']*_0x52570a['w'];
_0x3ffa0a['moveTo'](_0x146158,_0x52570a);
for(_0x3755ae=0x0;
_0x3755ae<_0x13c6ef['length']-0x1;
_0x3755ae++)_0x52570a=_0x13c6ef[_0x3755ae],_0x146158=_0x52570a['x']+_0x52570a['ndx']*_0x52570a['w'],_0x52570a=_0x52570a['y']+_0x52570a['ndy']*_0x52570a['w'],_0x3ffa0a['lineTo'](_0x146158,_0x52570a);
_0x52570a=_0x13c6ef[_0x13c6ef['length']-0x1];
_0x115ce5>_0x52570a['l']&&(_0x115ce5=_0x52570a['l']);
_0x146158=_0x52570a['x']+_0x52570a['ndx']*_0x52570a['w']-_0x52570a['dx']*_0x115ce5;
_0x52570a=_0x52570a['y']+_0x52570a['ndy']*_0x52570a['w']-_0x52570a['dy']*_0x115ce5;
_0x3ffa0a['lineTo'](_0x146158,_0x52570a);
_0x52570a=_0x13c6ef[_0x13c6ef['length']-0x1];
_0x146158=_0x52570a['x']+_0x52570a['dx']*_0x52570a['w'];
_0x52570a=_0x52570a['y']+_0x52570a['dy']*_0x52570a['w'];
_0x3ffa0a['lineTo'](_0x146158,_0x52570a);
_0x52570a=_0x13c6ef[_0x13c6ef['length']-0x1];
_0x146158=_0x52570a['x']-_0x52570a['ndx']*_0x52570a['w']-_0x52570a['dx']*_0x115ce5;
_0x52570a=_0x52570a['y']-_0x52570a['ndy']*_0x52570a['w']-_0x52570a['dy']*_0x115ce5;
_0x3ffa0a['lineTo'](_0x146158,_0x52570a);
for(_0x3755ae=_0x13c6ef['length']-0x2;
0x0<=_0x3755ae;
_0x3755ae--)_0x52570a=_0x13c6ef[_0x3755ae],_0x146158=_0x52570a['x']-_0x52570a['ndx']*_0x52570a['w'],_0x52570a=_0x52570a['y']-_0x52570a['ndy']*_0x52570a['w'],_0x3ffa0a['lineTo'](_0x146158,_0x52570a);
_0x3ffa0a['closePath']();
_0x3ffa0a['fillStyle']=this['fillColor'];
_0x3ffa0a['fill']();
_0x3ffa0a['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.swipe-finger')['requires']('impact.entity','game.entities.ui.ui-base','plugins.tween','game.entities.trail')['defines'](function(){
EntitySwipeFinger=EntityUIBase['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/swipe_finger.png',0x4b,0x82),'size':new Vector2(0x4b,0x82),'init':function(_0x46b3df,_0x14be3e,_0x452855){
this['parent'](_0x46b3df,_0x14be3e,_0x452855);
this['addAnim']('clicking',0.5,[0x0,0x1]);
this['addAnim']('swiping',0.5,[0x0]);
this['currentAnim']=this['anims']['clicking'];

},'getPos':function(){
return{
'x':this['pos']['x']+0x14,'y':this['pos']['y']+0x14
};

},'stickTrail':function(){
this['trail']=ig['game']['spawnEntity'](EntityBallTrail,0x0,0x0,{
'zIndex':this['zIndex']-0x1,'radius':0x14
});
this['trail']['ball']=this;

},'unstickTrail':function(){
this['trail']['kill']();
this['trail']['ball']=null;

},'baseAnchoredPositionX':null,'onSwipeFinished':function(_0xdb01f9){
this['repeatSwipeTween']=this['tween']({

},0.5,{
'onComplete':function(){
null!=this['baseAnchoredPositionX']&&(this['anchoredPositionX']=this['baseAnchoredPositionX']);
this['swipe'](_0xdb01f9);

}['bind'](this)
});
this['repeatSwipeTween']['start']();

},'idle':function(){
null!=this['baseAnchoredPositionX']&&(this['anchoredPositionX']=this['baseAnchoredPositionX']);

},'swipe':function(_0x7afc18){
null==this['baseAnchoredPositionX']&&(this['baseAnchoredPositionX']=this['anchoredPositionX']+0x0);
var _0xcf5957=this['baseAnchoredPositionX']-0.5*ig['responsive']['halfWidth']-0.5*this['size']['x'],_0x481799=this['baseAnchoredPositionX']+0.5*ig['responsive']['halfWidth']+0.5*this['size']['x'];
this['stopTweens'](!0x1);
this['currentAnim']=this['anims']['swiping'];
switch(_0x7afc18){
case ig['DIRECTION']['LEFT']:this['anchoredPositionX']=_0x481799;
this['swipeTween']=this['tween']({
'anchoredPositionX':_0xcf5957
},0.5,{
'delay':0.5,'easing':ig['Tween']['Easing']['Quadratic']['EaseIn'],'onComplete':function(){
this['unstickTrail']();
this['onSwipeFinished'](ig['DIRECTION']['LEFT']);

}['bind'](this)
});
this['stickTrail']();
this['swipeTween']['start']();
break;
case ig['DIRECTION']['RIGHT']:this['anchoredPositionX']=_0xcf5957,this['swipeTween']=this['tween']({
'anchoredPositionX':_0x481799
},0.5,{
'delay':0.5,'easing':ig['Tween']['Easing']['Quadratic']['EaseIn'],'onComplete':function(){
this['unstickTrail']();
this['onSwipeFinished'](ig['DIRECTION']['RIGHT']);

}['bind'](this)
}),this['stickTrail'](),this['swipeTween']['start']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.tutorial-controller')['requires']('impact.entity','game.entities.controllers.controller','game.entities.ui.swipe-finger')['defines'](function(){
TUTORIAL_STEP={
'BEGIN':0x0,'STEP1':0x1,'STEP2':0x2,'STEP3':0x3,'STEP4':0x4,'STEP5':0x5,'STEP6':0x6,'STEP7':0x7,'END':0x8
};
EntityTutorialController=EntityController['extend']({
'currentState':TUTORIAL_STEP['BEGIN'],'init':function(_0x138047,_0x483e50,_0x4f3066){
this['parent'](_0x138047,_0x483e50,_0x4f3066);
this['parentEntity']=_0x4f3066['parentEntity'];
this['tutorialText']=this['spawnEntity'](EntityUIText,0x0,0x0,{
'zIndex':0x2710,'fontSize':_GAME_SETTINGS['LevelTextSize'],'fontWeight':'bold','text':'','centerHorizontal':!0x0
});
this['tutorialText']['setAnchoredPosition'](0x0,1.8*_GAME_SETTINGS['TileSize']+0.2*ig['responsive']['halfHeight'],'middle-center');

},'addSwipeFinger':function(){
this['swipeFinger']=this['spawnEntity'](EntitySwipeFinger,0x0,0x0,{

});
this['swipeFinger']['setAnchoredPosition'](0x0-0.5*this['swipeFinger']['size']['x'],1.8*_GAME_SETTINGS['TileSize']+0.4*ig['responsive']['halfHeight'],'middle-center');

},'waitBlock':function(){
ig['tweensController']&&(this['blocked']=!0x0,ig['tweensController']['wait'](this['parentEntity']['mapController'],_TUTORIAL_DATA['WaitTime'],function(){
this['blocked']=!0x1;

}['bind'](this)));

},'switchGameState':function(_0x3d6268){
this['parentEntity']||console['log']('Tutorial\x20Error!');
ig['soundHandler']['sfxPlayer']['stop']('buttonClick');
ig['soundHandler']['sfxPlayer']['play']('buttonClick');
switch(_0x3d6268){
case TUTORIAL_STEP['BEGIN']:this['addSwipeFinger']();
this['tutorialText']['updateText'](_STRINGS['Tutorial']['Begin']);
this['waitBlock']();
break;
case TUTORIAL_STEP['STEP1']:this['parentEntity']['mapController']['loadData'](!0x0);
this['tutorialText']['updateText'](_STRINGS['Tutorial']['Step1']);
this['parentEntity']['createBall'](!0x0);
this['waitBlock']();
break;
case TUTORIAL_STEP['STEP2']:this['parentEntity']['ball']['blockMove']=!0x1;
this['swipeFinger']['swipe'](ig['DIRECTION']['RIGHT']);
ig['ua']['mobile']?this['tutorialText']['updateText'](_STRINGS['Tutorial']['Step2Mobi']):this['tutorialText']['updateText'](_STRINGS['Tutorial']['Step2PC']);
this['tutorialText']['scaleText']();
this['waitBlock']();
break;
case TUTORIAL_STEP['STEP3']:this['swipeFinger']['kill']();
this['tutorialText']['updateText'](_STRINGS['Tutorial']['Step3']);
this['waitBlock']();
break;
case TUTORIAL_STEP['END']:this['addSwipeFinger'](),this['tutorialText']['updateText'](_STRINGS['Tutorial']['End']),ig['soundHandler']['sfxPlayer']['play']('completed'),ig['game']['gameController']['particles']['confettiEffect'](this['tutorialText']),this['waitBlock']();

}this['currentState']=_0x3d6268;

},'goToNextState':function(){
if(!this['blocked'])switch(this['currentState']){
case TUTORIAL_STEP['BEGIN']:this['switchGameState'](TUTORIAL_STEP['STEP1']);
break;
case TUTORIAL_STEP['STEP1']:this['switchGameState'](TUTORIAL_STEP['STEP2']);
break;
case TUTORIAL_STEP['STEP2']:this['switchGameState'](TUTORIAL_STEP['STEP3']);
break;
case TUTORIAL_STEP['STEP3']:this['switchGameState'](TUTORIAL_STEP['END']);
break;
case TUTORIAL_STEP['END']:ig['game']['save']('tutorial',!0x0),ig['game']['director']['reloadLevel']();

}
},'startTutorial':function(){
this['switchGameState'](TUTORIAL_STEP['BEGIN']);

},'updateState':function(){
switch(this['currentState']){
case TUTORIAL_STEP['BEGIN']:case TUTORIAL_STEP['STEP1']:null!=this['pointer']&&this['pointer']['isFirstPressed']&&this['goToNextState']();
break;
case TUTORIAL_STEP['STEP2']:this['parentEntity']['ball']['currentDirection']&&this['goToNextState']();
break;
case TUTORIAL_STEP['STEP3']:this['parentEntity']['mapController']['checkFilledTile'](!0x0)&&this['goToNextState']();
break;
case TUTORIAL_STEP['END']:null!=this['pointer']&&this['pointer']['isFirstPressed']&&this['goToNextState']();
break;
default:null!=this['pointer']&&this['pointer']['isFirstPressed']&&this['goToNextState']();

}
},'update':function(){
this['parent']();
this['updateState']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','game.entities.controllers.controller','game.entities.background.simple-background','game.entities.buttons.button-pause-setting','game.entities.buttons.button-restart-game','game.entities.ui.ui-text','game.entities.ui.label-text','game.entities.controllers.map-controller','game.entities.game.particles.particles','game.entities.buttons.button-next-level','game.entities.controllers.tutorial-controller')['defines'](function(){
ig['GAME_STATE']={
'PAUSED':-0x1,'LOADING':0x0,'LOAD_MAP':0x1,'CREATE_BALL':0x2,'START_GAME':0x3,'GAME_PLAY':0x4,'COMPLETED':0x5,'TUTORIAL':0x6
};
EntityGameController=EntityController['extend']({
'currentGameState':ig['GAME_STATE']['LOADING'],'score':0x0,'init':function(_0x3190a1,_0xd029c2,_0x21bd67){
this['parent'](_0x3190a1,_0xd029c2,_0x21bd67);
ig['game']['gameController']=this;
this['background']=this['spawnEntity'](EntitySimpleBackground,0x0,0x0);
this['btnPauseSetting']=this['spawnEntity'](EntityButtonPauseSetting,0x0,0x0,{
'btnCallback':this['showPauseSettingPanel']['bind'](this)
});
this['btnPauseSetting']['setAnchoredPosition'](0xf,0xf,'top-left');
this['btnRestart']=this['spawnEntity'](EntityButtonRestartGame,0x0,0x0,{
'btnCallback':function(){
ig['game']['director']['reloadLevel']();

}
});
this['btnRestart']['setAnchoredPosition'](-0xf-this['btnRestart']['size']['x'],0xf,'top-right');
this['mapController']=this['spawnEntity'](EntityMapController,0x0,0x0);
this['mapController']['setAnchoredPosition'](0x0,0x0,'middle-center');
this['initKeyboardControl']();
this['particles']=this['spawnEntity'](EntityParticles,0x0,0x0);
ig['game']['load']('tutorial')?this['switchGameState'](ig['GAME_STATE']['LOAD_MAP']):this['switchGameState'](ig['GAME_STATE']['TUTORIAL']);
this['score']=0x0;

},'showPauseSettingPanel':function(){
this['previousGameState']=this['currentGameState'];
this['switchGameState'](ig['GAME_STATE']['PAUSED']);
this['btnPauseSetting']&&this['btnPauseSetting']['disable']();
this['btnRestart']&&this['btnRestart']['disable']();
this['settingMenu']=this['spawnEntity'](EntitySettingPauseController,0x0,0x0,{
'parentEntity':this
});
for(var _0x38f7f9=0x0;
_0x38f7f9<ig['game']['entities']['length'];
_0x38f7f9++)ig['game']['entities'][_0x38f7f9]['ignorePause']||ig['game']['entities'][_0x38f7f9]['pauseTweens']();

},'hidePauseSettingPanel':function(){
this['currentGameState']=this['previousGameState'];
this['btnPauseSetting']&&this['btnPauseSetting']['enable']();
this['btnRestart']&&this['btnRestart']['enable']();
this['settingMenu']&&this['settingMenu']['kill']();
for(var _0x3eedbf=0x0;
_0x3eedbf<ig['game']['entities']['length'];
_0x3eedbf++)ig['game']['entities'][_0x3eedbf]['ignorePause']||ig['game']['entities'][_0x3eedbf]['resumeTweens']();

},'initKeyboardControl':function(){
ig['input']['bind'](ig['KEY']['UP_ARROW'],'UP_ARROW');
ig['input']['bind'](ig['KEY']['LEFT_ARROW'],'LEFT_ARROW');
ig['input']['bind'](ig['KEY']['RIGHT_ARROW'],'RIGHT_ARROW');
ig['input']['bind'](ig['KEY']['DOWN_ARROW'],'DOWN_ARROW');

},'createBall':function(_0x2688a6){
if(this['mapController']){
this['ball']&&(this['ball']['kill'](),this['ball']=null);
var _0x52d13e=this['mapController'],_0x373241=_0x52d13e['levelBall'];
this['ball']=this['spawnEntity'](EntityBall,0x0,0x0,{
'parentEntity':_0x52d13e
});
this['ball']['setAnchoredPosition'](-(0.5*_0x52d13e['colSize'])+_0x373241['x']*_0x52d13e['tileSize'],-(0.5*_0x52d13e['rowSize'])+_0x373241['y']*_0x52d13e['tileSize'],'middle-center');
if(_0x52d13e=_0x52d13e['getTile'](_0x373241['x'],_0x373241['y']))if(ig['game']['checkEntityType'](_0x52d13e,EntityTileFloor))this['ball']['standingOnFloor'](_0x52d13e),this['ball']['blockMove']=!0x0,_0x2688a6||this['switchGameState'](ig['GAME_STATE']['START_GAME']);
else throw'Not\x20standing\x20in\x20Floor!';
else throw'Invalid\x20tile\x20Floor!';

}
},'switchGameState':function(_0x553ee5){
this['currentGameState']=_0x553ee5;
switch(this['currentGameState']){
case ig['GAME_STATE']['LOAD_MAP']:this['mapController']['loadData']();
break;
case ig['GAME_STATE']['CREATE_BALL']:this['createBall']();
break;
case ig['GAME_STATE']['START_GAME']:this['showLevelText'](this['mapController']['currentLevel'],function(){
this['switchGameState'](ig['GAME_STATE']['GAME_PLAY']);

}['bind'](this));
break;
case ig['GAME_STATE']['GAME_PLAY']:this['ball']['blockMove']=!0x1;
this['mapController']&&(this['mapController']['onLevelCompleted']=function(){
this['switchGameState'](ig['GAME_STATE']['COMPLETED']);

}['bind'](this));
break;
case ig['GAME_STATE']['COMPLETED']:_0x553ee5=ig['game']['load']('currentLevel');
ig['game']['selectedLevel']+0x1>=_0x553ee5&&ig['game']['save']('currentLevel',ig['game']['selectedLevel']+0x1);
_0x553ee5=ig['game']['load']('scoreData');
var _0x1b9c0a=-0x1,_0x4ee6fb=-0x1;
this['mapController']&&(_0x1b9c0a=this['mapController']['bestScore'],_0x4ee6fb=this['mapController']['levelId']);
0x0<_0x1b9c0a?_0x1b9c0a>this['score']&&(_0x1b9c0a=this['score']):_0x1b9c0a=this['score'];
_0x553ee5[_0x4ee6fb]=_0x1b9c0a;
ig['game']['save']('scoreData',_0x553ee5);
ig['soundHandler']['sfxPlayer']['play']('completed');
ig['game']['gameController']['particles']['confettiEffect'](this['levelText']);
ig['tweensController']&&ig['tweensController']['slideToTween'](this['levelText'],ig['DIRECTION']['TOP'],1.5*this['levelText']['size']['y'],_GAME_SETTINGS['AnimationTime'],function(){
this['showCompletedText'](_0x1b9c0a);
this['showTapText']();

}['bind'](this));
break;
case ig['GAME_STATE']['TUTORIAL']:this['tutorialController']=this['spawnEntity'](EntityTutorialController,0x0,0x0,{
'parentEntity':this
}),this['tutorialController']['setAnchoredPosition'](0x0,0x0,'middle-center'),this['tutorialController']['startTutorial']();

}
},'updateGameState':function(){
switch(this['currentGameState']){
case ig['GAME_STATE']['LOAD_MAP']:this['mapController']&&this['mapController']['isReady']&&this['switchGameState'](ig['GAME_STATE']['CREATE_BALL']);
break;
case ig['GAME_STATE']['GAME_PLAY']:if(!this['ball'])break;
ig['input']['pressed']('UP_ARROW')&&this['ball']['setNewDirection'](ig['DIRECTION']['TOP']);
ig['input']['pressed']('LEFT_ARROW')&&this['ball']['setNewDirection'](ig['DIRECTION']['LEFT']);
ig['input']['pressed']('RIGHT_ARROW')&&this['ball']['setNewDirection'](ig['DIRECTION']['RIGHT']);
ig['input']['pressed']('DOWN_ARROW')&&this['ball']['setNewDirection'](ig['DIRECTION']['BOT']);
this['handleSwipe']();
this['mapController']&&this['mapController']['isCompleted']&&this['switchGameState'](ig['GAME_STATE']['COMPLETED']);
break;
case ig['GAME_STATE']['TUTORIAL']:if(this['tutorialController']){
if(this['tutorialController']['currentState']==TUTORIAL_STEP['STEP2']){
if(!this['ball'])break;
ig['input']['pressed']('RIGHT_ARROW')&&this['ball']['setNewDirection'](ig['DIRECTION']['RIGHT']);
ig['input']['pressed']('DOWN_ARROW')&&this['ball']['setNewDirection'](ig['DIRECTION']['BOT']);
this['handleSwipe'](!0x0);

}if(this['tutorialController']['currentState']==TUTORIAL_STEP['STEP3']){
if(!this['ball'])break;
ig['input']['pressed']('UP_ARROW')&&this['ball']['setNewDirection'](ig['DIRECTION']['TOP']);
ig['input']['pressed']('LEFT_ARROW')&&this['ball']['setNewDirection'](ig['DIRECTION']['LEFT']);
ig['input']['pressed']('RIGHT_ARROW')&&this['ball']['setNewDirection'](ig['DIRECTION']['RIGHT']);
ig['input']['pressed']('DOWN_ARROW')&&this['ball']['setNewDirection'](ig['DIRECTION']['BOT']);
this['handleSwipe']();

}
}
}
},'handleSwipe':function(_0x66cc49){
if(this['pointer']){
this['pointer']['isFirstPressed']&&(this['firstTapPos']=new Vector2(this['pointer']['pos']['x'],this['pointer']['pos']['y']),this['swiped']=ig['DIRECTION']['CENTER']);
if(this['firstTapPos']){
var _0x5be96f=0.25*Math['min'](ig['responsive']['halfWidth'],ig['responsive']['halfHeight']),_0x6bc18b=this['firstTapPos']['x']-this['pointer']['pos']['x'],_0x3f386c=this['firstTapPos']['y']-this['pointer']['pos']['y'];
if(!this['ball'])return;
if(0x0<_0x3f386c&&Math['abs'](_0x3f386c)>=_0x5be96f&&this['swiped']!=ig['DIRECTION']['TOP']){
if(_0x66cc49)return;
this['ball']['setNewDirection'](ig['DIRECTION']['TOP']);
this['swiped']=ig['DIRECTION']['TOP'];
this['firstTapPos']=new Vector2(this['pointer']['pos']['x'],this['pointer']['pos']['y']);

}else if(0x0<_0x6bc18b&&Math['abs'](_0x6bc18b)>=_0x5be96f&&this['swiped']!=ig['DIRECTION']['LEFT']){
if(_0x66cc49)return;
this['ball']['setNewDirection'](ig['DIRECTION']['LEFT']);
this['swiped']=ig['DIRECTION']['LEFT'];
this['firstTapPos']=new Vector2(this['pointer']['pos']['x'],this['pointer']['pos']['y']);

}else 0x0>_0x6bc18b&&Math['abs'](_0x6bc18b)>=_0x5be96f&&this['swiped']!=ig['DIRECTION']['RIGHT']?(this['ball']['setNewDirection'](ig['DIRECTION']['RIGHT']),this['swiped']=ig['DIRECTION']['RIGHT'],this['firstTapPos']=new Vector2(this['pointer']['pos']['x'],this['pointer']['pos']['y'])):0x0>_0x3f386c&&Math['abs'](_0x3f386c)>=_0x5be96f&&this['swiped']!=ig['DIRECTION']['BOT']&&(this['ball']['setNewDirection'](ig['DIRECTION']['BOT']),this['swiped']=ig['DIRECTION']['BOT'],this['firstTapPos']=new Vector2(this['pointer']['pos']['x'],this['pointer']['pos']['y']));

}if(this['pointer']['isReleased']||ig['ua']['mobile']&&'up'==this['pointer']['state'])this['firstTapPos']=null;

}
},'update':function(){
this['updateGameState']();

},'showLevelText':function(_0x107e3f,_0x5c5863){
this['levelText']=this['spawnEntity'](EntityUIText,0x0,0x0,{
'zIndex':0x2328,'fontSize':_GAME_SETTINGS['LevelTextSize'],'fontWeight':'bold','text':_STRINGS['Game']['Level']+'\x20'+(_0x107e3f+0x1)
});
this['levelText']['setAnchoredPosition'](0x0,0.7*-ig['responsive']['halfHeight'],'middle-center');
ig['tweensController']&&ig['tweensController']['slideTween'](this['levelText'],ig['DIRECTION']['TOP'],_GAME_SETTINGS['LevelShowTime'],0x0,function(){
'function'==typeof _0x5c5863&&_0x5c5863();

}['bind'](this));
var _0x4f0e8f=-0x1;
this['mapController']&&(_0x4f0e8f=this['mapController']['bestScore']);
0x0<_0x4f0e8f&&(this['bestScoreText']=this['spawnEntity'](EntityLabelText,0x0,0x0,{
'zIndex':0x2328,'fontSize':0x20,'fontWeight':'bold','label':_STRINGS['Game']['Best'],'labelSize':new Vector2(0x46,0x0),'text':':\x20'+_0x4f0e8f
}),this['bestScoreText']['setAnchoredPosition'](0.95*-ig['responsive']['halfWidth'],0.9*ig['responsive']['halfHeight'],'middle-center'),ig['tweensController']&&ig['tweensController']['slideTween'](this['bestScoreText'],ig['DIRECTION']['BOT'],_GAME_SETTINGS['LevelShowTime'],0x0,function(){

}['bind'](this)));

},'showCompletedText':function(_0x45225f){
this['bestScoreText']&&(this['bestScoreText']['kill'](),this['bestScoreText']=null);
this['completedText']=this['spawnEntity'](EntityUIText,0x0,0x0,{
'zIndex':0x2328,'fontSize':_GAME_SETTINGS['CompletedTextSize'],'backgroundColor':'rgb(199,\x20244,\x20100)','fontWeight':'bold','text':_STRINGS['Game']['Completed']
});
this['completedText']['setAnchoredPosition'](0x0,0.7*-ig['responsive']['halfHeight'],'middle-center');
this['scoreText']=this['spawnEntity'](EntityLabelText,0x0,0x0,{
'zIndex':0x2329,'fontSize':0x24,'fontWeight':'bold','label':_STRINGS['Game']['Move'],'labelSize':new Vector2(0x8c,0x0),'text':':\x20'+this['score']
});
this['scoreText']['setAnchoredPosition'](-0x5a,0.8*ig['responsive']['halfHeight']-0x6e,'middle-center');
this['highestScoreText']=this['spawnEntity'](EntityLabelText,0x0,0x0,{
'zIndex':0x2329,'fontSize':0x24,'fontWeight':'bold','label':_STRINGS['Game']['Best'],'labelSize':new Vector2(0x8c,0x0),'text':':\x20'+_0x45225f
});
this['highestScoreText']['setAnchoredPosition'](-0x5a,0.8*ig['responsive']['halfHeight']-0x37,'middle-center');

},'showTapText':function(){
this['continueBtn']=this['spawnEntity'](EntityButtonNextLevel,0x0,0x0,{
'zIndex':0x2328,'text':_STRINGS['Game']['Continue'],'btnCallback':this['onTapToNextLevel']['bind'](this)
});
this['continueBtn']['setAnchoredPosition'](0x0-0.5*this['continueBtn']['size']['x'],0.8*ig['responsive']['halfHeight'],'middle-center');

},'onTapToNextLevel':function(){
this['continueBtn']&&(this['continueBtn']['kill'](),this['continueBtn']=null);
this['completedText']&&(this['completedText']['kill'](),this['completedText']=null);
this['scoreText']&&(this['scoreText']['kill'](),this['scoreText']=null);
this['highestScoreText']&&(this['highestScoreText']['kill'](),this['highestScoreText']=null);
this['bestScoreText']&&(this['bestScoreText']['kill'](),this['bestScoreText']=null);
this['levelText']&&(this['levelText']['kill'](),this['levelText']=null);
this['mapController']&&this['mapController']['disappear'](function(){
ig['game']['selectedLevel']+=0x1;
ig['game']['director']['reloadLevel']();

}['bind'](this));

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.game')['requires']('impact.image','game.entities.controllers.game-controller')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.coming-soon-controller')['requires']('impact.entity','game.entities.controllers.controller','game.entities.background.simple-background','game.entities.buttons.button-home','game.entities.ui.ui-text')['defines'](function(){
EntityComingSoonController=EntityController['extend']({
'init':function(_0x2aa10a,_0x57012a,_0x6af505){
this['parent'](_0x2aa10a,_0x57012a,_0x6af505);
this['background']=this['spawnEntity'](EntitySimpleBackground,0x0,0x0);
this['comingSoonText']=this['spawnEntity'](EntityUIText,0x0,0x0,{
'zIndex':0x2710,'fontSize':_GAME_SETTINGS['LevelTextSize'],'fontWeight':'bold','text':_STRINGS['Game']['ComingSoon']
});
this['comingSoonText']['setAnchoredPosition'](0x0,-0x64,'middle-center');
this['btnHome']=this['spawnEntity'](EntityButtonHome,0x0,0x0,{
'btnCallback':this['homeCallback']['bind'](this)
});
this['btnHome']['setAnchoredPosition'](0.5*-this['btnHome']['size']['x'],0.5*-this['btnHome']['size']['y']+0x64,'middle-center');

},'homeCallback':function(){
ig['game']['director']['jumpTo'](LevelMainMenu);

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.coming-soon')['requires']('impact.image','game.entities.controllers.coming-soon-controller')['defines'](function(){
LevelComingSoon={
'entities':[{
'type':'EntityComingSoonController','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.game.tile-debug')['requires']('impact.entity','game.entities.game.tile')['defines'](function(){
EntityTileDebug=EntityTile['extend']({
'zIndex':0x1388,'type':ig['Entity']['TYPE']['A'],'tileColor':_GAME_SETTINGS['TileFloorColor'],'parentEntity':null,'tileType':ig['TileType']['FLOOR'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/ball.png',0x32,0x32),'size':new Vector2(0x32,0x32),'init':function(_0x5e5f68,_0x162524,_0x49ad02){
this['parent'](_0x5e5f68,_0x162524,_0x49ad02);
this['addAnim']('ball',0x1,[0x3]);
this['addAnim']('noBall',0x1,[-0x1]);
this['currentAnim']=this['anims']['noBall'];

},'changeColor':function(_0x313b3c){
this['filledColor']=!0x0;
this['tileColor']=_0x313b3c;

},'selectColor':'rgb(255,\x200,255)','floorColor':'rgb(117,\x2099,\x2096)','wallColor':'rgb(255,\x20255,\x20255)','fillColor':'rgb(255,\x200,\x200)','draw':function(){
switch(this['tileType']){
case ig['TileType']['FLOOR']:this['currentAnim']=this['anims']['noBall'];
this['tileColor']=this['floorColor'];
this['parent']();
break;
case ig['TileType']['WALL']:this['currentAnim']=this['anims']['noBall'];
this['tileColor']=this['wallColor'];
this['parent']();
break;
case ig['TileType']['BALL_FLOOR']:this['parentEntity']['ballTile']!=this?(this['currentAnim']['scale']['x']=0.5,this['currentAnim']['scale']['y']=0.5):(this['currentAnim']['scale']['x']=0x1,this['currentAnim']['scale']['y']=0x1);
this['currentAnim']=this['anims']['ball'];
this['tileColor']=this['fillColor'];
this['parent']();
break;
case ig['TileType']['FILLED_FLOOR']:this['currentAnim']=this['anims']['noBall'],this['tileColor']=this['fillColor'],this['parent']();

}if(this['selected']){
var _0x19ec1f=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']),_0x13c6b8=ig['system']['context'];
_0x13c6b8['save']();
_0x13c6b8['strokeStyle']=this['selectColor'];
_0x13c6b8['lineWidth']=0x5;
_0x13c6b8['strokeRect'](Math['round'](_0x19ec1f['x'])+0x5,Math['round'](_0x19ec1f['y'])+0x5,this['tileSize']-0xa,this['tileSize']-0xa);
_0x13c6b8['restore']();

}
},'clicked':function(){
this['parentEntity']['currentTile']&&(this['parentEntity']['currentTile']['selected']=!0x1);
this['parentEntity']['currentTile']=this;
this['selected']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.map-generate-controller')['requires']('impact.entity','game.entities.controllers.controller','game.entities.background.simple-background','game.entities.game.tile-debug','game.entities.buttons.button-play')['defines'](function(){
EntityMapGenerateController=EntityController['extend']({
'maxRow':0xa,'maxCol':0xa,'init':function(_0xa7364d,_0x3ca304,_0x28bfac){
this['parent'](_0xa7364d,_0x3ca304,_0x28bfac);
this['background']=this['spawnEntity'](EntitySimpleBackground,0x0,0x0);
this['generateLevel'](this['maxRow'],this['maxCol']);
ig['game']['mapGenerateController']=this;
console['log']('Click\x20to\x20select\x20tile:');
console['log']('-\x20Press\x201\x20set\x20floor');
console['log']('-\x20Press\x202\x20set\x20wall');
console['log']('-\x20Press\x203\x20set\x20ball');
ig['input']['bind'](ig['KEY']['NUMPAD_1'],'NUMPAD_1');
ig['input']['bind'](ig['KEY']['NUMPAD_2'],'NUMPAD_2');
ig['input']['bind'](ig['KEY']['NUMPAD_3'],'NUMPAD_3');

},'homeCallback':function(){
ig['game']['director']['jumpTo'](LevelMainMenu);

},'map':[],'generateLevel':function(_0x1d53fd,_0x3cbbb7){
for(var _0x379258=_GAME_SETTINGS['TileSize'],_0x2a125e=_0x379258*_0x1d53fd,_0x2a48a6=_0x379258*_0x3cbbb7,_0x54104e=0x0;
_0x54104e<_0x1d53fd;
_0x54104e++){
for(var _0x51d209=[],_0x425320=0x0;
_0x425320<_0x3cbbb7;
_0x425320++){
var _0x10036c=this['spawnEntity'](EntityTileDebug,0x0,0x0,{
'parentEntity':this,'mapPos':new Vector2(_0x425320,_0x54104e)
});
_0x10036c['setAnchoredPosition'](-(0.5*_0x2a48a6)+_0x425320*_0x379258,-(0.5*_0x2a125e)+_0x54104e*_0x379258,'middle-center');
_0x51d209['push'](_0x10036c);

}this['map']['push'](_0x51d209);

}this['printMapLevel']();

},'countWall':function(){
for(var _0x4bf709=0x0,_0xd30d59=0x0;
_0xd30d59<this['map']['length'];
_0xd30d59++)for(var _0x472f40=this['map'][_0xd30d59],_0x36c5c1=0x0;
_0x36c5c1<_0x472f40['length'];
_0x36c5c1++)_0x472f40[_0x36c5c1]['tileType']==ig['TileType']['WALL']&&(_0x4bf709+=0x1);
return _0x4bf709;

},'printMapLevel':function(){
var _0x5f2b58=-0x1,_0x1933a4=-0x1;
this['ballTile']&&(_0x5f2b58=this['ballTile']['mapPos']['x'],_0x1933a4=this['ballTile']['mapPos']['y']);
for(var _0x4a88ba='\x27id\x27:\x20\x22'+this['maxRow']+'x'+this['maxCol']+'x'+this['countWall']()+'-ID\x22,\x0a',_0x4a88ba=_0x4a88ba+('\x27ball\x27:\x20{
\x20\x27x\x27:\x20'+_0x5f2b58+',\x20\x27y\x27:\x20'+_0x1933a4+'\x20
},\x0a')+'\x27data\x27:[\x0a',_0x5f2b58=0x0;
_0x5f2b58<this['map']['length'];
_0x5f2b58++){
for(var _0x1933a4=this['map'][_0x5f2b58],_0x4a88ba=_0x4a88ba+'[',_0x131571=0x0;
_0x131571<_0x1933a4['length'];
_0x131571++)_0x4a88ba+=_0x1933a4[_0x131571]['tileType']+(_0x131571<_0x1933a4['length']-0x1?',\x20':'');
_0x4a88ba+=_0x5f2b58<this['map']['length']-0x1?'],\x0a':']';

}console['log'](_0x4a88ba+']');

},'currentTile':null,'ballTile':null,'update':function(){
ig['input']['pressed']('NUMPAD_3')&&(this['currentTile']&&(this['ballTile']&&(this['ballTile']['tileType']=ig['TileType']['FLOOR']),this['ballTile']=this['currentTile'],this['currentTile']['tileType']=ig['TileType']['BALL_FLOOR']),this['updateFill']());
ig['input']['pressed']('NUMPAD_1')&&(this['ballTile']==this['currentTile']&&(this['ballTile']=null),this['currentTile']&&(this['currentTile']['tileType']=ig['TileType']['FLOOR']),this['updateFill']());
ig['input']['pressed']('NUMPAD_2')&&(this['ballTile']==this['currentTile']&&(this['ballTile']=null),this['currentTile']&&(this['currentTile']['tileType']=ig['TileType']['WALL']),this['updateFill']());

},'clearFill':function(){
for(var _0x433d32=0x0;
_0x433d32<this['map']['length'];
_0x433d32++)for(var _0x568a94=this['map'][_0x433d32],_0x253afa=0x0;
_0x253afa<_0x568a94['length'];
_0x253afa++){
var _0x428078=_0x568a94[_0x253afa];
_0x428078['tileType']!=ig['TileType']['WALL']&&(_0x428078['tileType']=ig['TileType']['FLOOR']);

}
},'filledPos':[],'updateFill':function(){
this['clearFill']();
this['printMapLevel']();
if(this['ballTile']){
var _0x5685f6=this['ballTile']['mapPos']['x'],_0x5a9c7b=this['ballTile']['mapPos']['y'];
this['map'][_0x5a9c7b][_0x5685f6]['tileType']=ig['TileType']['BALL_FLOOR'];
this['filledPos']=[];
this['fillRecursiveTop'](_0x5a9c7b,_0x5685f6);

}
},'fillRecursiveFull':function(_0x51d2b7,_0x33823f){
this['fillRecursiveTop'](_0x51d2b7,_0x33823f);
this['fillRecursiveBot'](_0x51d2b7,_0x33823f);
this['fillRecursiveLeft'](_0x51d2b7,_0x33823f);
this['fillRecursiveRight'](_0x51d2b7,_0x33823f);

},'fillRecursiveTop':function(_0x7a16e2,_0x2053e8){
do if(0x0>_0x7a16e2||this['map'][_0x7a16e2][_0x2053e8]['tileType']==ig['TileType']['WALL']){
_0x7a16e2+=0x1;
this['filledPos']['includes'](_0x7a16e2+','+_0x2053e8+',T')||(this['filledPos']['push'](_0x7a16e2+','+_0x2053e8+',T'),this['map'][_0x7a16e2][_0x2053e8]['tileType']=ig['TileType']['BALL_FLOOR'],this['fillRecursiveFull'](_0x7a16e2,_0x2053e8));
break;

}else this['map'][_0x7a16e2][_0x2053e8]['tileType']!=ig['TileType']['BALL_FLOOR']&&(this['map'][_0x7a16e2][_0x2053e8]['tileType']=ig['TileType']['FILLED_FLOOR']),_0x7a16e2-=0x1;
while(0x1);

},'fillRecursiveBot':function(_0x205f20,_0x2bdd5b){
do if(_0x205f20>=this['maxRow']||this['map'][_0x205f20][_0x2bdd5b]['tileType']==ig['TileType']['WALL']){
_0x205f20-=0x1;
this['filledPos']['includes'](_0x205f20+','+_0x2bdd5b+',B')||(this['filledPos']['push'](_0x205f20+','+_0x2bdd5b+',B'),this['map'][_0x205f20][_0x2bdd5b]['tileType']=ig['TileType']['BALL_FLOOR'],this['fillRecursiveFull'](_0x205f20,_0x2bdd5b));
break;

}else this['map'][_0x205f20][_0x2bdd5b]['tileType']!=ig['TileType']['BALL_FLOOR']&&(this['map'][_0x205f20][_0x2bdd5b]['tileType']=ig['TileType']['FILLED_FLOOR']),_0x205f20+=0x1;
while(0x1);

},'fillRecursiveLeft':function(_0x5c117b,_0x15ff4f){
do if(0x0>_0x15ff4f||this['map'][_0x5c117b][_0x15ff4f]['tileType']==ig['TileType']['WALL']){
_0x15ff4f+=0x1;
this['filledPos']['includes'](_0x5c117b+','+_0x15ff4f+',L')||(this['filledPos']['push'](_0x5c117b+','+_0x15ff4f+',L'),this['map'][_0x5c117b][_0x15ff4f]['tileType']=ig['TileType']['BALL_FLOOR'],this['fillRecursiveFull'](_0x5c117b,_0x15ff4f));
break;

}else this['map'][_0x5c117b][_0x15ff4f]['tileType']!=ig['TileType']['BALL_FLOOR']&&(this['map'][_0x5c117b][_0x15ff4f]['tileType']=ig['TileType']['FILLED_FLOOR']),_0x15ff4f-=0x1;
while(0x1);

},'fillRecursiveRight':function(_0x237231,_0x3ee61c){
do if(_0x3ee61c>=this['maxCol']||this['map'][_0x237231][_0x3ee61c]['tileType']==ig['TileType']['WALL']){
_0x3ee61c-=0x1;
this['filledPos']['includes'](_0x237231+','+_0x3ee61c+',R')||(this['filledPos']['push'](_0x237231+','+_0x3ee61c+',R'),this['map'][_0x237231][_0x3ee61c]['tileType']=ig['TileType']['BALL_FLOOR'],this['fillRecursiveFull'](_0x237231,_0x3ee61c));
break;

}else this['map'][_0x237231][_0x3ee61c]['tileType']!=ig['TileType']['BALL_FLOOR']&&(this['map'][_0x237231][_0x3ee61c]['tileType']=ig['TileType']['FILLED_FLOOR']),_0x3ee61c+=0x1;
while(0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.map-generate')['requires']('impact.image','game.entities.controllers.map-generate-controller')['defines'](function(){
LevelMapGenerate={
'entities':[{
'type':'EntityMapGenerateController','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.tweens-controller')['requires']('plugins.tween')['defines'](function(){
ig['TweensController']=ig['Class']['extend']({
'init':function(){

},'base':function(_0x5e1a44,_0x43698b){
if(_0x5e1a44){
var _0x47ac5a=_0x5e1a44['tween']({

},0.2,{
'delay':0x0,'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':function(){

}['bind'](_0x5e1a44)
});
_0x43698b&&_0x47ac5a['start']();

}
},'slideTween':function(_0x5090f0,_0x5639dc,_0x29317c,_0x4cda8f,_0x3baea3){
if(_0x5090f0){
var _0x4471db=_0x4471db||!0x0,_0x5e4bf5=_0x5090f0['anchoredPositionX'],_0x439653=_0x5090f0['anchoredPositionY'],_0x29e2c0=_0x5090f0['pos']['x'],_0x2efb20=_0x5090f0['pos']['y'];
switch(_0x5639dc){
case ig['DIRECTION']['LEFT']:_0x5090f0['anchoredPositionX']+=-ig['responsive']['width'];
_0x5090f0['pos']['x']+=-ig['responsive']['width'];
break;
case ig['DIRECTION']['RIGHT']:_0x5090f0['anchoredPositionX']+=ig['responsive']['width'];
_0x5090f0['pos']['x']+=ig['responsive']['width'];
break;
case ig['DIRECTION']['TOP']:_0x5090f0['anchoredPositionY']+=-ig['responsive']['height'];
_0x5090f0['pos']['x']+=-ig['responsive']['height'];
break;
case ig['DIRECTION']['BOT']:_0x5090f0['anchoredPositionY']+=ig['responsive']['height'],_0x5090f0['pos']['y']+=ig['responsive']['height'];

}_0x5090f0=_0x5090f0['tween']({
'anchoredPositionX':_0x5e4bf5,'anchoredPositionY':_0x439653,'pos':{
'x':_0x29e2c0,'y':_0x2efb20
}
},_0x29317c||0x1,{
'delay':_0x4cda8f||0x0,'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':function(){
'function'==typeof _0x3baea3&&_0x3baea3();

}['bind'](_0x5090f0,_0x3baea3)
});
_0x4471db&&_0x5090f0['start']();

}
},'slideToTween':function(_0x49dbbe,_0x2ef38a,_0x42d23f,_0x4aed1f,_0x40bbaa){
if(_0x49dbbe){
_0x42d23f=_0x42d23f||0x64;
var _0x1851fe=_0x1851fe||!0x0,_0x543991=_0x49dbbe['anchoredPositionX'],_0x396529=_0x49dbbe['anchoredPositionY'];
switch(_0x2ef38a){
case ig['DIRECTION']['LEFT']:_0x543991=_0x49dbbe['anchoredPositionX']-_0x42d23f;
break;
case ig['DIRECTION']['RIGHT']:_0x543991=_0x49dbbe['anchoredPositionX']+_0x42d23f;
break;
case ig['DIRECTION']['TOP']:_0x396529=_0x49dbbe['anchoredPositionY']-_0x42d23f;
break;
case ig['DIRECTION']['BOT']:_0x396529=_0x49dbbe['anchoredPositionY']+_0x42d23f;

}_0x49dbbe=_0x49dbbe['tween']({
'anchoredPositionX':_0x543991,'anchoredPositionY':_0x396529
},_0x4aed1f||0x1,{
'delay':0x0,'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':function(_0xf93d2){
this['anchoredPositionX']=_0x543991;
this['anchoredPositionY']=_0x396529;
'function'==typeof _0xf93d2&&_0xf93d2();

}['bind'](_0x49dbbe,_0x40bbaa)
});
_0x1851fe&&_0x49dbbe['start']();

}
},'twinkleTween':function(_0x121664,_0x312399,_0x5177b0){
_0x121664&&(_0x312399=_0x312399||!0x0,_0x5177b0=_0x5177b0||0x1,_0x121664['tweenShow']=_0x121664['tween']({

},0.6*_0x5177b0,{

}),_0x121664['tweenHide']=_0x121664['tween']({

},0.4*_0x5177b0,{
'onComplete':function(_0x322e7b){
this['visible']=!0x0;
_0x322e7b&&_0x322e7b['start']();

}['bind'](_0x121664,_0x121664['tweenShow'])
}),_0x121664['tweenShow']['onComplete']=function(_0x4aaaca){
this['visible']=!0x1;
_0x4aaaca&&_0x4aaaca['start']();

}['bind'](_0x121664,_0x121664['tweenHide']),_0x312399&&_0x121664['tweenShow']['start']());

},'highlightTween':function(_0x327f5b,_0x214353,_0x35d912){
_0x327f5b&&(_0x214353=_0x214353||!0x0,_0x35d912=_0x35d912||0x1,_0x327f5b['tweenShow']=_0x327f5b['tween']({

},0.6*_0x35d912,{

}),_0x327f5b['tweenHide']=_0x327f5b['tween']({

},0.4*_0x35d912,{
'onComplete':function(_0x513567){
this['highlight']=!0x0;
_0x513567&&_0x513567['start']();

}['bind'](_0x327f5b,_0x327f5b['tweenShow'])
}),_0x327f5b['tweenShow']['onComplete']=function(_0x359bb9){
this['highlight']=!0x1;
_0x359bb9&&_0x359bb9['start']();

}['bind'](_0x327f5b,_0x327f5b['tweenHide']),_0x214353&&_0x327f5b['tweenShow']['start']());

},'scalingAnimation':function(_0x1b5b51,_0x34b97b,_0x44522c,_0x459190,_0x1f5b50){
if(_0x1b5b51){
_0x44522c=_0x44522c||0.5;
var _0x568424=_0x1b5b51['currentAnim']['scale']['x'],_0x6777c0=_0x1b5b51['currentAnim']['scale']['y'];
_0x1b5b51['stopTweens'](!0x0);
var _0xffe6a8=_0x459190=0x1;
switch(_0x34b97b){
case ig['DIRECTION']['LEFT']:case ig['DIRECTION']['RIGHT']:_0x459190=_GAME_SETTINGS['BallHitScale'];
break;
case ig['DIRECTION']['TOP']:case ig['DIRECTION']['BOT']:_0xffe6a8=_GAME_SETTINGS['BallHitScale'];
break;
case ig['DIRECTION']['CENTER']:_0xffe6a8=_0x459190=_GAME_SETTINGS['BallMoveScale'],_0x44522c*=0x2;

}_0x1b5b51['currentAnim']['scaleAnchor']=_0x34b97b;
_0x1b5b51['scalingAnimation']=_0x1b5b51['tween']({
'currentAnim':{
'scale':{
'x':_0x459190,'y':_0xffe6a8
}
}
},0.5*_0x44522c,{
'onComplete':function(_0x315cc0){
_0x34b97b==ig['DIRECTION']['CENTER']&&_0x315cc0&&(this['currentAnim']['scale']['x']=_0x568424,this['currentAnim']['scale']['y']=_0x6777c0);
this['scalingAnimation']=null;

}['bind'](_0x1b5b51)
});
_0x34b97b!=ig['DIRECTION']['CENTER']&&_0x1b5b51['scalingAnimation']['chain'](_0x1b5b51['tween']({
'currentAnim':{
'scale':{
'x':0x1,'y':0x1
}
}
},0.5*_0x44522c,{
'onComplete':function(_0x328e0f){
this['currentAnim']['scale']['x']=0x1;
this['currentAnim']['scale']['y']=0x1;
_0x328e0f&&(this['currentAnim']['scale']['x']=_0x568424,this['currentAnim']['scale']['y']=_0x6777c0);
'function'==typeof _0x1f5b50&&_0x1f5b50();
this['scalingAnimation']=null;

}['bind'](_0x1b5b51)
}));
_0x1b5b51['scalingAnimation']['start']();

}
},'wait':function(_0x213b97,_0x2af5ee,_0x3fb1a5){
_0x213b97['waitTween']=_0x213b97['tween']({

},_0x2af5ee,{
'onComplete':function(_0xd93af9){
'function'==typeof _0xd93af9&&_0xd93af9();

}['bind'](_0x213b97,_0x3fb1a5)
});
_0x213b97['waitTween']['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.debug-controller')['requires']('impact.entity')['defines'](function(){
_DEBUG={
'Enabled':!0x0,'LoadLevel':0x0,'LoadLastLevel':!0x1
};
EntityDebugController=ig['Entity']['extend']({
'init':function(_0x515c85,_0x21b788,_0x73fd21){
this['parent'](_0x515c85,_0x21b788,_0x73fd21);
console['log']('Press\x200\x20to\x20go\x20to\x20map\x20editor');
console['log']('Press\x20SPACE\x20to\x20force\x20finish\x20level');
ig['input']['bind'](ig['KEY']['NUMPAD_0'],'NUMPAD_0');
ig['input']['bind'](ig['KEY']['SPACE'],'SPACE');

},'update':function(){
var _0x564999=ig['game']['gameController'];
ig['input']['pressed']('SPACE')&&_0x564999&&_0x564999['switchGameState'](ig['GAME_STATE']['COMPLETED']);
ig['input']['pressed']('NUMPAD_0')&&ig['game']['director']['jumpTo'](LevelMapGenerate);
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.data')['defines'](function(){
_GAME_SETTINGS={
'PageChangeTime':0.5,'LevelShowTime':0.5,'LevelTextSize':0x32,'TapTextSize':0x32,'CompletedTextSize':0x32,'AnimationTime':0.5,'BallHitAnimationTime':0.5,'BallHitScale':0.5,'BallMoveAnimationTime':0.1,'BallMoveScale':0.8,'BallFillColorArr':'rgb(224,\x20104,\x20104);
rgb(225,\x20127,\x2075);
rgb(164,\x20194,\x20104);
rgb(105,\x20180,\x20216);
rgb(92,\x20101,\x20209);
rgb(224,\x20114,\x20186);
rgb(219,\x20217,\x2071)'['split'](';
'),'BallSpillColorArr':'rgb(195,\x2074,\x2074);
rgb(174,\x2075,\x2035);
rgb(81,\x20108,\x2042);
rgb(56,\x20123,\x20167);
rgb(42,\x2044,\x20151);
rgb(176,\x2064,\x20130);
rgb(147,\x20146,\x2032)'['split'](';
'),'HighlightColor':'rgba(255,\x20255,\x20255,\x200.25)','BallSpeed':0x3e8,'TileSize':0x32,'TileWallColor':'rgb(239,\x20239,\x20239)','TileSideColor':'rgb(169,\x20149,\x20145)','TileFloorColor':'rgb(117,\x2099,\x2096)','TileFloorBoderColor':'rgb(0,\x200,\x200,\x200.5)','TileFloorBoderSize':0x1,'TileWallHeight':0.2
};
_TUTORIAL_DATA={
'WaitTime':0x1,'ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x0],[0x0,0x1,0x1,0x0],[0x0,0x1,0x1,0x0],[0x0,0x0,0x0,0x0]]
};
_LEVEL_DATA=[{
'id':'4x4x2-1','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x1,0x0],[0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0],[0x0,0x1,0x0,0x0]]
},{
'id':'4x4x2-2','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x1],[0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0],[0x1,0x0,0x0,0x0]]
},{
'id':'5x5x3-1','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x0],[0x0,0x1,0x1,0x0],[0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x1]]
},{
'id':'5x5x3-2','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x1,0x0],[0x0,0x0,0x0,0x0],[0x0,0x1,0x1,0x0],[0x0,0x0,0x0,0x0]]
},{
'id':'5x5x3-3','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x1,0x0,0x0],[0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x0],[0x1,0x0,0x0,0x0]]
},{
'id':'5x5x2-1','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x0]]
},{
'id':'5x5x3-1','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x1,0x0,0x0],[0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x0]]
},{
'id':'5x5x3-2','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x1,0x0],[0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0],[0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x1]]
},{
'id':'5x5x3-3','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x1,0x0],[0x0,0x0,0x0,0x0,0x0],[0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x1]]
},{
'id':'5x5x3-4','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x0],[0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x0]]
},{
'id':'5x5x4-1','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x0,0x1],[0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x0],[0x1,0x0,0x0,0x0,0x0]]
},{
'id':'5x5x4-2','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x1,0x0,0x0],[0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x0],[0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x0]]
},{
'id':'5x5x5-1','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x1,0x0,0x0],[0x0,0x0,0x0,0x0,0x0],[0x1,0x0,0x1,0x0,0x1],[0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x0]]
},{
'id':'6x6x2-1','ball':{
'x':0x1,'y':0x1
},'data':[[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1],[0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0]]
},{
'id':'6x6x3-1','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x1,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x1,0x0,0x0,0x0,0x1,0x0]]
},{
'id':'6x6x3-2','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x0,0x1,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x0,0x0]]
},{
'id':'6x6x4-1','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x0,0x1,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1]]
},{
'id':'6x6x4-2','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1],[0x1,0x0,0x0,0x0,0x0,0x0]]
},{
'id':'6x6x5-1','ball':{
'x':0x1,'y':0x1
},'data':[[0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x0],[0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1]]
},{
'id':'6x6x5-2','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x0],[0x1,0x0,0x0,0x0,0x0,0x1]]
},{
'id':'6x6x5-3','ball':{
'x':0x2,'y':0x2
},'data':[[0x0,0x0,0x0,0x0,0x1,0x0],[0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x1,0x0,0x0,0x0,0x0]]
},{
'id':'6x6x5-4','ball':{
'x':0x2,'y':0x2
},'data':[[0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x1]]
},{
'id':'6x6x7-1','ball':{
'x':0x0,'y':0x5
},'data':[[0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x1,0x0,0x0],[0x0,0x0,0x1,0x1,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1]]
},{
'id':'6x6x7-2','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x1,0x0,0x0,0x1,0x0],[0x0,0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x1,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1]]
},{
'id':'6x6x7-3','ball':{
'x':0x0,'y':0x5
},'data':[[0x0,0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x0]]
},{
'id':'6x6x7-4','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x1,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x0],[0x0,0x1,0x0,0x0,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1]]
},{
'id':'6x6x7-5','ball':{
'x':0x0,'y':0x5
},'data':[[0x0,0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x0]]
},{
'id':'6x6x7-6','ball':{
'x':0x1,'y':0x0
},'data':[[0x1,0x0,0x0,0x0,0x0,0x1],[0x0,0x0,0x0,0x0,0x1,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x1,0x0,0x0,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x1]]
},{
'id':'6x6x7-7','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x0,0x1,0x1],[0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1],[0x1,0x1,0x0,0x0,0x0,0x1]]
},{
'id':'6x6x8-1','ball':{
'x':0x1,'y':0x0
},'data':[[0x1,0x0,0x0,0x0,0x0,0x1],[0x0,0x0,0x0,0x1,0x0,0x0],[0x0,0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x0],[0x0,0x0,0x1,0x0,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x1]]
},{
'id':'6x6x8-2','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x1,0x0,0x0,0x1,0x0],[0x0,0x0,0x0,0x1,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x1,0x0,0x0,0x1,0x0]]
},{
'id':'6x6x8-3','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x0,0x0],[0x0,0x1,0x0,0x0,0x0,0x1],[0x1,0x0,0x0,0x0,0x1,0x0],[0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x0,0x0]]
},{
'id':'6x6x8-4','ball':{
'x':0x1,'y':0x0
},'data':[[0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x1,0x0],[0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x0,0x0],[0x0,0x1,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1]]
},{
'id':'7x7x3-1','ball':{
'x':0x3,'y':0x6
},'data':[[0x0,0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x1,0x0,0x0]]
},{
'id':'7x7x3-2','ball':{
'x':0x3,'y':0x5
},'data':[[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x0,0x0,0x0]]
},{
'id':'7x7x4-1','ball':{
'x':0x3,'y':0x3
},'data':[[0x0,0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x1],[0x1,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x0,0x0]]
},{
'id':'7x7x5-1','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x0,0x1,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x0,0x0,0x0]]
},{
'id':'7x7x5-2','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x0,0x0,0x1,0x0],[0x0,0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x1]]
},{
'id':'7x7x5-3','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1,0x0],[0x1,0x0,0x0,0x0,0x0,0x0,0x0]]
},{
'id':'7x7x5-4','ball':{
'x':0x6,'y':0x6
},'data':[[0x0,0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x0,0x0,0x0]]
},{
'id':'7x7x6-1','ball':{
'x':0x3,'y':0x3
},'data':[[0x0,0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x0,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x0,0x0,0x0,0x1,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x0,0x0,0x0]]
},{
'id':'7x7x8-1','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1,0x0],[0x0,0x0,0x1,0x0,0x0,0x0,0x0],[0x1,0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x0,0x0],[0x0,0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x1]]
},{
'id':'7x7x8-2','ball':{
'x':0x3,'y':0x3
},'data':[[0x0,0x1,0x0,0x0,0x0,0x1,0x0],[0x0,0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x1,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x0,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x0,0x1]]
},{
'id':'7x7x9-1','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x0,0x0,0x1,0x1,0x0,0x0],[0x0,0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x1,0x1,0x0,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1,0x0]]
},{
'id':'7x7x13-1','ball':{
'x':0x3,'y':0x2
},'data':[[0x0,0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x1,0x0,0x0,0x0,0x1,0x0],[0x0,0x1,0x1,0x0,0x1,0x1,0x0],[0x0,0x1,0x0,0x0,0x0,0x1,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x0,0x0,0x0],[0x1,0x0,0x0,0x1,0x0,0x0,0x1]]
},{
'id':'8x8x6-1','ball':{
'x':0x7,'y':0x7
},'data':[[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x1,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x1,0x0],[0x1,0x0,0x0,0x0,0x0,0x0,0x0,0x0]]
},{
'id':'8x8x8-1','ball':{
'x':0x7,'y':0x0
},'data':[[0x1,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x1,0x0],[0x0,0x0,0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x0,0x1,0x0,0x0],[0x0,0x1,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x1]]
},{
'id':'8x8x10-1','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x1,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x0,0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x1,0x0,0x0],[0x0,0x0,0x1,0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x1,0x0]]
},{
'id':'8x8x10-2','ball':{
'x':0x1,'y':0x0
},'data':[[0x1,0x0,0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x0,0x0,0x0,0x0,0x0,0x1,0x0],[0x0,0x0,0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1,0x0,0x0],[0x0,0x1,0x0,0x0,0x0,0x0,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x0,0x0,0x1]]
},{
'id':'8x8x12-1','ball':{
'x':0x0,'y':0x4
},'data':[[0x1,0x0,0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x0,0x1,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x1,0x0],[0x0,0x1,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x0,0x1,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x0,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x0,0x0,0x1]]
},{
'id':'8x8x12-2','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x1,0x0,0x0,0x1,0x0],[0x1,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x0,0x0,0x0,0x1],[0x1,0x0,0x0,0x0,0x0,0x1,0x0,0x0],[0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x1,0x0,0x0,0x1,0x0,0x0,0x0]]
},{
'id':'8x8x12-3','ball':{
'x':0x1,'y':0x0
},'data':[[0x1,0x0,0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x0,0x0,0x0,0x0,0x1,0x0,0x0],[0x0,0x1,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x1,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x1,0x0],[0x0,0x0,0x1,0x0,0x0,0x0,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x0,0x0,0x1]]
},{
'id':'9x9x6-ID','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1,0x0,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x0]]
},{
'id':'9x9x9-ID','ball':{
'x':0x0,'y':0x1
},'data':[[0x1,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x1,0x0],[0x0,0x0,0x1,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x1,0x0,0x0],[0x0,0x1,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x1]]
},{
'id':'9x9x10-ID','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x0,0x0,0x1,0x0,0x0],[0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x0,0x0],[0x1,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x1],[0x0,0x0,0x0,0x0,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x0,0x0,0x1,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x0]]
},{
'id':'9x9x15-1','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x0],[0x0,0x1,0x0,0x0,0x1,0x0,0x0,0x1,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1,0x0,0x0,0x0],[0x1,0x1,0x0,0x0,0x1,0x0,0x0,0x1,0x1],[0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x1,0x0,0x0,0x1,0x0,0x0,0x1,0x0],[0x0,0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x0]]
},{
'id':'9x9x16-1','ball':{
'x':0x0,'y':0x0
},'data':[[0x0,0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x0],[0x0,0x1,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x0,0x0,0x0,0x1,0x0],[0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x1,0x0],[0x1,0x0,0x0,0x0,0x0,0x0,0x1,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1,0x1,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x1,0x1,0x0,0x0],[0x0,0x0,0x1,0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x1]]
},{
'id':'9x9x19-1','ball':{
'x':0x4,'y':0x1
},'data':[[0x0,0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x0,0x0,0x1,0x0,0x0],[0x0,0x0,0x0,0x1,0x1,0x1,0x0,0x0,0x0],[0x1,0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x1],[0x1,0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x1],[0x0,0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x1,0x1,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x0,0x0,0x1,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x0]]
},{
'id':'9x9x22-1','ball':{
'x':0x8,'y':0x0
},'data':[[0x0,0x0,0x0,0x1,0x1,0x1,0x0,0x0,0x0],[0x0,0x1,0x0,0x0,0x1,0x0,0x0,0x1,0x0],[0x0,0x1,0x1,0x0,0x0,0x0,0x1,0x1,0x0],[0x0,0x1,0x0,0x1,0x1,0x1,0x0,0x1,0x0],[0x0,0x1,0x0,0x0,0x1,0x0,0x0,0x1,0x0],[0x0,0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x0,0x0,0x1,0x0,0x0]]
},{
'id':'10x10x26-1','ball':{
'x':0x0,'y':0x9
},'data':[[0x1,0x0,0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x1,0x0,0x0,0x0,0x1,0x1,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x1,0x1,0x1,0x0],[0x0,0x0,0x0,0x0,0x0,0x1,0x1,0x1,0x0,0x0],[0x0,0x0,0x0,0x0,0x1,0x1,0x1,0x0,0x0,0x1],[0x0,0x0,0x1,0x0,0x1,0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x1,0x0,0x0,0x0,0x0,0x1,0x0],[0x0,0x0,0x1,0x1,0x1,0x0,0x0,0x0,0x0,0x0],[0x0,0x1,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x1]]
}];

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.main-menu','game.levels.select-level','game.levels.game','game.levels.coming-soon','game.levels.map-generate','game.entities.controllers.tweens-controller','game.entities.controllers.debug-controller','game.entities.game.data')['defines'](function(){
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
'name':'MJS-Amazing-Colors','version':'1.0.1','frameworkVersion':'1.0.11','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler']();
ig['tweensController']=new ig['TweensController']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['finalize']();
var _0xb87710=ig['game']['getMusicVolume']();
var _0x2ce657=ig['game']['getSoundVolume']();
ig['soundHandler']['bgmPlayer']['volume'](_0xb87710);
ig['soundHandler']['sfxPlayer']['volume'](_0x2ce657);

},'initData':function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'tutorial':![],'currentLevel':0x0,'scoreData':{

}
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0xfbd16e=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0xfbd16e,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0xfbd16e);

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

}catch(_0x18b68f){
console['log'](_0x18b68f);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'unlock':function(){
if(_DEBUG['Enabled']){
console['log']('Unlocked\x2060\x20Levels');
ig['game']['save']('currentLevel',0x3c);

}
},'addDebugController':function(){
if(_DEBUG['Enabled']){
if(this['debugController']){
this['debugController']['kill']();
this['debugController']=null;

}this['debugController']=this['spawnEntity'](EntityDebugController,0x0,0x0);

}
},'start':function(){
this['resetPlayerStats']();
if(ig['ua']['mobile']){
this['director']=new ig['Director'](this,[LevelOpening,LevelMainMenu,LevelSelectLevel,LevelGame,LevelComingSoon,LevelMapGenerate]);

}else{
this['director']=new ig['Director'](this,[LevelOpening,LevelMainMenu,LevelSelectLevel,LevelGame,LevelComingSoon,LevelMapGenerate]);

}if(_DEBUG['Enabled']){
this['director']['currentLevel']=_DEBUG['LoadLevel'];

}if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x364292){
console['log'](_0x364292);
console['log']('Loading\x20original\x20levels\x20...');
this['director']['loadLevel'](this['director']['currentLevel']);

}
}else{
this['director']['loadLevel'](this['director']['currentLevel']);

}if(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['spawnEntity'](EntityPointerSelector,0x32,0x32);

}ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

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

},'showOverlay':function(_0x38bbd4){
for(i=0x0;
i<_0x38bbd4['length'];
i++){
if($('#'+_0x38bbd4[i]))$('#'+_0x38bbd4[i])['show']();
if(document['getElementById'](_0x38bbd4[i]))document['getElementById'](_0x38bbd4[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x50d6c1){
for(i=0x0;
i<_0x50d6c1['length'];
i++){
if($('#'+_0x50d6c1[i]))$('#'+_0x50d6c1[i])['hide']();
if(document['getElementById'](_0x50d6c1[i]))document['getElementById'](_0x50d6c1[i])['style']['visibility']='hidden';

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
for(var _0x18448b=0x0;
_0x18448b<this['entities']['length'];
_0x18448b++){
if(this['entities'][_0x18448b]['ignorePause']){
this['entities'][_0x18448b]['update']();

}
}
},'checkWhilePaused':function(){
var _0x36c81f={

};
for(var _0x5a9009=0x0;
_0x5a9009<this['entities']['length'];
_0x5a9009++){
var _0xe2a2c0=this['entities'][_0x5a9009];
if(_0xe2a2c0['ignorePause']){
if(_0xe2a2c0['type']==ig['Entity']['TYPE']['NONE']&&_0xe2a2c0['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0xe2a2c0['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x4723b4={

},_0x155b7f=Math['floor'](_0xe2a2c0['pos']['x']/this['cellSize']),_0x4dffe3=Math['floor'](_0xe2a2c0['pos']['y']/this['cellSize']),_0x430639=Math['floor']((_0xe2a2c0['pos']['x']+_0xe2a2c0['size']['x'])/this['cellSize'])+0x1,_0x334b66=Math['floor']((_0xe2a2c0['pos']['y']+_0xe2a2c0['size']['y'])/this['cellSize'])+0x1;
for(var _0x4b64a2=_0x155b7f;
_0x4b64a2<_0x430639;
_0x4b64a2++){
for(var _0x1fa71a=_0x4dffe3;
_0x1fa71a<_0x334b66;
_0x1fa71a++){
if(!_0x36c81f[_0x4b64a2]){
_0x36c81f[_0x4b64a2]={

};
_0x36c81f[_0x4b64a2][_0x1fa71a]=[_0xe2a2c0];

}else if(!_0x36c81f[_0x4b64a2][_0x1fa71a]){
_0x36c81f[_0x4b64a2][_0x1fa71a]=[_0xe2a2c0];

}else{
var _0x316fe6=_0x36c81f[_0x4b64a2][_0x1fa71a];
for(var _0x428c41=0x0;
_0x428c41<_0x316fe6['length'];
_0x428c41++){
if(_0xe2a2c0['touches'](_0x316fe6[_0x428c41])&&!_0x4723b4[_0x316fe6[_0x428c41]['id']]){
_0x4723b4[_0x316fe6[_0x428c41]['id']]=!![];
ig['Entity']['checkPair'](_0xe2a2c0,_0x316fe6[_0x428c41]);

}
}_0x316fe6['push'](_0xe2a2c0);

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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x360071,_0x2e90f6,_0x2b9b1e){
var _0x2f1bcf=_0x360071['canvas'];
_0x360071['clearRect'](0x0,0x0,_0x2e90f6,_0x2b9b1e);
_0x2f1bcf['style']['display']='none';
_0x2f1bcf['offsetHeight'];
_0x2f1bcf['style']['display']='inherit';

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
},'debugCL':function(_0x18a189){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x18a189);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x18a189);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x18a189);

}this['debugLine']++;

}console['log'](_0x18a189);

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
},'setSoundVolume':function(_0x1d5390){
ig['game']['save']('sound',_0x1d5390);

},'getSoundVolume':function(){
var _0x4755e4=ig['game']['load']('sound');
if(_0x4755e4==null)_0x4755e4=0x1;
return _0x4755e4;

},'setMusicVolume':function(_0x5858f0){
ig['game']['save']('music',_0x5858f0);

},'getMusicVolume':function(){
var _0x4313e4=ig['game']['load']('music');
if(_0x4313e4==null)_0x4313e4=0x1;
return _0x4313e4;

}
});
ig['domHandler']=null;
ig['domHandler']=new ig['DomHandler']();
ig['domHandler']['forcedDeviceDetection']();
ig['domHandler']['forcedDeviceRotation']();
ig['apiHandler']=new ig['ApiHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x2515d2=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x2515d2,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x2515d2,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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

