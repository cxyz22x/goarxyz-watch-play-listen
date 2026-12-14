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
'Score':'Score','Time':'Time','Pause':'Game\x20Paused','GameplayGuidance':'Determine\x20which\x20side\x20is\x20greater'
},'Results':{
'Gameover':'Game\x20Over','Level':'Level','Correct':'Correct','Accuracy':'Accuracy','Tip':'Tip:\x20Answer\x20all\x20questions\x20correctly\x20to\x20increase\x20your\x20level'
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
var _0x3224a4=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x215838=_0x3224a4['MobileAdInGamePreroll'],_0x4d2301=_0x215838+_0x3224a4['MobileAdInGamePreroll2'],_0x3224a4=_0x4d2301+_0x3224a4['MobileAdInGamePreroll3'],_0x289973=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x289973);
_0x289973<=_0x215838?this['selectedOverlayName']='MobileAdInGamePreroll':_0x289973<=_0x4d2301?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x289973<=_0x3224a4&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x74b511){
var _0x4d6436=_0x74b511,_0x131551=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x4d6436+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x4d6436--;
0x0>_0x4d6436&&(clearInterval(_0x131551),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x5a2cff=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x283af6=_0x5a2cff['MobileAdInGameHeader'],_0x30ee7d=_0x283af6+_0x5a2cff['MobileAdInGameHeader2'],_0x5a2cff=_0x30ee7d+_0x5a2cff['MobileAdInGameHeader3'],_0x384580=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x384580);
_0x384580<=_0x283af6?this['selectedOverlayName']='MobileAdInGameHeader':_0x384580<=_0x30ee7d?this['selectedOverlayName']='MobileAdInGameHeader2':_0x384580<=_0x5a2cff&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0xc00722){
var _0x368ed2=setInterval(function(){
_0xc00722--;
0x0>_0xc00722&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x368ed2));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x582229=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x5b5906=_0x582229['MobileAdInGameFooter'],_0x3ed90a=_0x5b5906+_0x582229['MobileAdInGameFooter2'],_0x582229=_0x3ed90a+_0x582229['MobileAdInGameFooter3'],_0x25481d=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x25481d);
_0x25481d<=_0x5b5906?this['selectedOverlayName']='MobileAdInGameFooter':_0x25481d<=_0x3ed90a?this['selectedOverlayName']='MobileAdInGameFooter2':_0x25481d<=_0x582229&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x53d442){
var _0x589504=setInterval(function(){
_0x53d442--;
0x0>_0x53d442&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x589504));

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
var _0x3ebe1c=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x163a93=_0x3ebe1c['MobileAdInGameEnd'],_0x278e47=_0x163a93+_0x3ebe1c['MobileAdInGameEnd2'],_0x3ebe1c=_0x278e47+_0x3ebe1c['MobileAdInGameEnd3'],_0x501f6a=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x501f6a);
_0x501f6a<=_0x163a93?this['selectedOverlayName']='MobileAdInGameEnd':_0x501f6a<=_0x278e47?this['selectedOverlayName']='MobileAdInGameEnd2':_0x501f6a<=_0x3ebe1c&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0xfc0d67){
var _0x4fc90f=_0xfc0d67,_0x5354fd=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x4fc90f+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x4fc90f--;
0x0>_0x4fc90f&&(clearInterval(_0x5354fd),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x15f6ba,_0x3fdf35){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x15f6ba['document']?_0x3fdf35(_0x15f6ba,!0x0):function(_0x5870ba){
if(!_0x5870ba['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x3fdf35(_0x5870ba);

}:_0x3fdf35(_0x15f6ba);

}('undefined'!=typeof window?window:this,function(_0x56f4dd,_0x2c7c68){
function _0xe9fd75(_0x500948,_0x29e991){
_0x29e991=_0x29e991||_0x13c32f;
var _0x4863f3=_0x29e991['createElement']('script');
_0x4863f3['text']=_0x500948;
_0x29e991['head']['appendChild'](_0x4863f3)['parentNode']['removeChild'](_0x4863f3);

}function _0x1c3705(_0x5c291a){
var _0x4f664f=!!_0x5c291a&&'length'in _0x5c291a&&_0x5c291a['length'],_0x2d3118=_0xee4e97['type'](_0x5c291a);
return'function'!==_0x2d3118&&!_0xee4e97['isWindow'](_0x5c291a)&&('array'===_0x2d3118||0x0===_0x4f664f||'number'==typeof _0x4f664f&&0x0<_0x4f664f&&_0x4f664f-0x1 in _0x5c291a);

}function _0x17f511(_0x9ee3cd,_0x4bbeff){
return _0x9ee3cd['nodeName']&&_0x9ee3cd['nodeName']['toLowerCase']()===_0x4bbeff['toLowerCase']();

}function _0x2c66d6(_0x321c37,_0x5e8fbf,_0x4e41ad){
return _0xee4e97['isFunction'](_0x5e8fbf)?_0xee4e97['grep'](_0x321c37,function(_0x1d4985,_0x5dfe5d){
return!!_0x5e8fbf['call'](_0x1d4985,_0x5dfe5d,_0x1d4985)!==_0x4e41ad;

}):_0x5e8fbf['nodeType']?_0xee4e97['grep'](_0x321c37,function(_0x2e424f){
return _0x2e424f===_0x5e8fbf!==_0x4e41ad;

}):'string'!=typeof _0x5e8fbf?_0xee4e97['grep'](_0x321c37,function(_0x3db5c9){
return-0x1<_0x3c3df5['call'](_0x5e8fbf,_0x3db5c9)!==_0x4e41ad;

}):_0x21c0a9['test'](_0x5e8fbf)?_0xee4e97['filter'](_0x5e8fbf,_0x321c37,_0x4e41ad):(_0x5e8fbf=_0xee4e97['filter'](_0x5e8fbf,_0x321c37),_0xee4e97['grep'](_0x321c37,function(_0x1debc2){
return-0x1<_0x3c3df5['call'](_0x5e8fbf,_0x1debc2)!==_0x4e41ad&&0x1===_0x1debc2['nodeType'];

}));

}function _0x4e4fb5(_0x152369,_0x5a2d66){
for(;
(_0x152369=_0x152369[_0x5a2d66])&&0x1!==_0x152369['nodeType'];
);
return _0x152369;

}function _0x472ee4(_0x48dbd6){
return _0x48dbd6;

}function _0x39d6a7(_0x25d36b){
throw _0x25d36b;

}function _0x41cbcc(_0x183f07,_0x370f9a,_0x55482f,_0x17cbfa){
var _0x5e05dc;
try{
_0x183f07&&_0xee4e97['isFunction'](_0x5e05dc=_0x183f07['promise'])?_0x5e05dc['call'](_0x183f07)['done'](_0x370f9a)['fail'](_0x55482f):_0x183f07&&_0xee4e97['isFunction'](_0x5e05dc=_0x183f07['then'])?_0x5e05dc['call'](_0x183f07,_0x370f9a,_0x55482f):_0x370f9a['apply'](void 0x0,[_0x183f07]['slice'](_0x17cbfa));

}catch(_0xc403cc){
_0x55482f['apply'](void 0x0,[_0xc403cc]);

}
}function _0x29f8c5(){
_0x13c32f['removeEventListener']('DOMContentLoaded',_0x29f8c5);
_0x56f4dd['removeEventListener']('load',_0x29f8c5);
_0xee4e97['ready']();

}function _0x4e4ff2(){
this['expando']=_0xee4e97['expando']+_0x4e4ff2['uid']++;

}function _0x243af5(_0x48da70,_0x26e0c9,_0x3f17a1){
var _0x3c3410;
if(void 0x0===_0x3f17a1&&0x1===_0x48da70['nodeType'])if(_0x3c3410='data-'+_0x26e0c9['replace'](_0x3fc395,'-$&')['toLowerCase'](),_0x3f17a1=_0x48da70['getAttribute'](_0x3c3410),'string'==typeof _0x3f17a1){
try{
_0x3f17a1='true'===_0x3f17a1||'false'!==_0x3f17a1&&('null'===_0x3f17a1?null:_0x3f17a1===+_0x3f17a1+''?+_0x3f17a1:_0x26ce7d['test'](_0x3f17a1)?JSON['parse'](_0x3f17a1):_0x3f17a1);

}catch(_0x114451){

}_0x297c9a['set'](_0x48da70,_0x26e0c9,_0x3f17a1);

}else _0x3f17a1=void 0x0;
return _0x3f17a1;

}function _0x5ae239(_0x2fd66e,_0x1720e6,_0x205d90,_0x34685a){
var _0x5bdf87,_0x36513e=0x1,_0x73e979=0x14,_0x549f05=_0x34685a?function(){
return _0x34685a['cur']();

}:function(){
return _0xee4e97['css'](_0x2fd66e,_0x1720e6,'');

},_0x1c7e47=_0x549f05(),_0x2b8d31=_0x205d90&&_0x205d90[0x3]||(_0xee4e97['cssNumber'][_0x1720e6]?'':'px'),_0x3aa58b=(_0xee4e97['cssNumber'][_0x1720e6]||'px'!==_0x2b8d31&&+_0x1c7e47)&&_0x4deaa9['exec'](_0xee4e97['css'](_0x2fd66e,_0x1720e6));
if(_0x3aa58b&&_0x3aa58b[0x3]!==_0x2b8d31){
_0x2b8d31=_0x2b8d31||_0x3aa58b[0x3];
_0x205d90=_0x205d90||[];
_0x3aa58b=+_0x1c7e47||0x1;
do _0x36513e=_0x36513e||'.5',_0x3aa58b/=_0x36513e,_0xee4e97['style'](_0x2fd66e,_0x1720e6,_0x3aa58b+_0x2b8d31);
while(_0x36513e!==(_0x36513e=_0x549f05()/_0x1c7e47)&&0x1!==_0x36513e&&--_0x73e979);

}return _0x205d90&&(_0x3aa58b=+_0x3aa58b||+_0x1c7e47||0x0,_0x5bdf87=_0x205d90[0x1]?_0x3aa58b+(_0x205d90[0x1]+0x1)*_0x205d90[0x2]:+_0x205d90[0x2],_0x34685a&&(_0x34685a['unit']=_0x2b8d31,_0x34685a['start']=_0x3aa58b,_0x34685a['end']=_0x5bdf87)),_0x5bdf87;

}function _0x14fba3(_0x55a031,_0x2fd0f7){
for(var _0x25da37,_0x42f297,_0x144668=[],_0x533cac=0x0,_0x12da5f=_0x55a031['length'];
_0x533cac<_0x12da5f;
_0x533cac++)if(_0x42f297=_0x55a031[_0x533cac],_0x42f297['style'])if(_0x25da37=_0x42f297['style']['display'],_0x2fd0f7){
if('none'===_0x25da37&&(_0x144668[_0x533cac]=_0x4db9b3['get'](_0x42f297,'display')||null,_0x144668[_0x533cac]||(_0x42f297['style']['display']='')),''===_0x42f297['style']['display']&&_0x3ed511(_0x42f297)){
_0x25da37=_0x144668;
var _0x54e281=_0x533cac,_0x7f1c2b,_0x1fa19a=void 0x0;
_0x7f1c2b=_0x42f297['ownerDocument'];
var _0x3b288b=_0x42f297['nodeName'];
_0x7f1c2b=(_0x42f297=_0xd5a7d3[_0x3b288b])?_0x42f297:(_0x1fa19a=_0x7f1c2b['body']['appendChild'](_0x7f1c2b['createElement'](_0x3b288b)),_0x42f297=_0xee4e97['css'](_0x1fa19a,'display'),_0x1fa19a['parentNode']['removeChild'](_0x1fa19a),'none'===_0x42f297&&(_0x42f297='block'),_0xd5a7d3[_0x3b288b]=_0x42f297,_0x42f297);
_0x25da37[_0x54e281]=_0x7f1c2b;

}
}else'none'!==_0x25da37&&(_0x144668[_0x533cac]='none',_0x4db9b3['set'](_0x42f297,'display',_0x25da37));
for(_0x533cac=0x0;
_0x533cac<_0x12da5f;
_0x533cac++)null!=_0x144668[_0x533cac]&&(_0x55a031[_0x533cac]['style']['display']=_0x144668[_0x533cac]);
return _0x55a031;

}function _0x542a11(_0x3ab158,_0xb80108){
var _0x35fada;
return _0x35fada='undefined'!=typeof _0x3ab158['getElementsByTagName']?_0x3ab158['getElementsByTagName'](_0xb80108||'*'):'undefined'!=typeof _0x3ab158['querySelectorAll']?_0x3ab158['querySelectorAll'](_0xb80108||'*'):[],void 0x0===_0xb80108||_0xb80108&&_0x17f511(_0x3ab158,_0xb80108)?_0xee4e97['merge']([_0x3ab158],_0x35fada):_0x35fada;

}function _0x34b157(_0xe7a92,_0x45ff7f){
for(var _0x2b4916=0x0,_0xebef10=_0xe7a92['length'];
_0x2b4916<_0xebef10;
_0x2b4916++)_0x4db9b3['set'](_0xe7a92[_0x2b4916],'globalEval',!_0x45ff7f||_0x4db9b3['get'](_0x45ff7f[_0x2b4916],'globalEval'));

}function _0x2162f0(_0x1760e4,_0x78d654,_0x1e9807,_0x4bac99,_0x5d5fd5){
for(var _0x217876,_0x4b77c6,_0x90a697,_0x4f6de1,_0x416ab3=_0x78d654['createDocumentFragment'](),_0x4ff509=[],_0x427e26=0x0,_0x156a06=_0x1760e4['length'];
_0x427e26<_0x156a06;
_0x427e26++)if(_0x217876=_0x1760e4[_0x427e26],_0x217876||0x0===_0x217876)if('object'===_0xee4e97['type'](_0x217876))_0xee4e97['merge'](_0x4ff509,_0x217876['nodeType']?[_0x217876]:_0x217876);
else if(_0x550406['test'](_0x217876)){
_0x4b77c6=_0x4b77c6||_0x416ab3['appendChild'](_0x78d654['createElement']('div'));
_0x90a697=(_0x2e21c3['exec'](_0x217876)||['',''])[0x1]['toLowerCase']();
_0x90a697=_0x3f2b8f[_0x90a697]||_0x3f2b8f['_default'];
_0x4b77c6['innerHTML']=_0x90a697[0x1]+_0xee4e97['htmlPrefilter'](_0x217876)+_0x90a697[0x2];
for(_0x90a697=_0x90a697[0x0];
_0x90a697--;
)_0x4b77c6=_0x4b77c6['lastChild'];
_0xee4e97['merge'](_0x4ff509,_0x4b77c6['childNodes']);
_0x4b77c6=_0x416ab3['firstChild'];
_0x4b77c6['textContent']='';

}else _0x4ff509['push'](_0x78d654['createTextNode'](_0x217876));
_0x416ab3['textContent']='';
for(_0x427e26=0x0;
_0x217876=_0x4ff509[_0x427e26++];
)if(_0x4bac99&&-0x1<_0xee4e97['inArray'](_0x217876,_0x4bac99))_0x5d5fd5&&_0x5d5fd5['push'](_0x217876);
else if(_0x4f6de1=_0xee4e97['contains'](_0x217876['ownerDocument'],_0x217876),_0x4b77c6=_0x542a11(_0x416ab3['appendChild'](_0x217876),'script'),_0x4f6de1&&_0x34b157(_0x4b77c6),_0x1e9807)for(_0x90a697=0x0;
_0x217876=_0x4b77c6[_0x90a697++];
)_0x2702a0['test'](_0x217876['type']||'')&&_0x1e9807['push'](_0x217876);
return _0x416ab3;

}function _0x171ecb(){
return!0x0;

}function _0x37a78f(){
return!0x1;

}function _0x3187c9(){
try{
return _0x13c32f['activeElement'];

}catch(_0x12d509){

}
}function _0x251289(_0x2f1812,_0x39d064,_0x2f5dcc,_0x456d27,_0x1f1fe6,_0x57d6f0){
var _0x215b7,_0x3eaa9d;
if('object'==typeof _0x39d064){
'string'!=typeof _0x2f5dcc&&(_0x456d27=_0x456d27||_0x2f5dcc,_0x2f5dcc=void 0x0);
for(_0x3eaa9d in _0x39d064)_0x251289(_0x2f1812,_0x3eaa9d,_0x2f5dcc,_0x456d27,_0x39d064[_0x3eaa9d],_0x57d6f0);
return _0x2f1812;

}if(null==_0x456d27&&null==_0x1f1fe6?(_0x1f1fe6=_0x2f5dcc,_0x456d27=_0x2f5dcc=void 0x0):null==_0x1f1fe6&&('string'==typeof _0x2f5dcc?(_0x1f1fe6=_0x456d27,_0x456d27=void 0x0):(_0x1f1fe6=_0x456d27,_0x456d27=_0x2f5dcc,_0x2f5dcc=void 0x0)),!0x1===_0x1f1fe6)_0x1f1fe6=_0x37a78f;
else if(!_0x1f1fe6)return _0x2f1812;
return 0x1===_0x57d6f0&&(_0x215b7=_0x1f1fe6,_0x1f1fe6=function(_0x19101d){
return _0xee4e97()['off'](_0x19101d),_0x215b7['apply'](this,arguments);

},_0x1f1fe6['guid']=_0x215b7['guid']||(_0x215b7['guid']=_0xee4e97['guid']++)),_0x2f1812['each'](function(){
_0xee4e97['event']['add'](this,_0x39d064,_0x1f1fe6,_0x456d27,_0x2f5dcc);

});

}function _0x2fef0d(_0x369d7d,_0x26fad4){
return _0x17f511(_0x369d7d,'table')&&_0x17f511(0xb!==_0x26fad4['nodeType']?_0x26fad4:_0x26fad4['firstChild'],'tr')?_0xee4e97('>tbody',_0x369d7d)[0x0]||_0x369d7d:_0x369d7d;

}function _0x5dfd30(_0x18f644){
return _0x18f644['type']=(null!==_0x18f644['getAttribute']('type'))+'/'+_0x18f644['type'],_0x18f644;

}function _0xe9ccaa(_0x23ac59){
var _0x150e66=_0x4cce09['exec'](_0x23ac59['type']);
return _0x150e66?_0x23ac59['type']=_0x150e66[0x1]:_0x23ac59['removeAttribute']('type'),_0x23ac59;

}function _0x16154b(_0x10772e,_0x5dbc7e){
var _0x188b4e,_0x23998d,_0x30e57b,_0x4c2422,_0x48c696,_0xc18bca;
if(0x1===_0x5dbc7e['nodeType']){
if(_0x4db9b3['hasData'](_0x10772e)&&(_0x188b4e=_0x4db9b3['access'](_0x10772e),_0x23998d=_0x4db9b3['set'](_0x5dbc7e,_0x188b4e),_0xc18bca=_0x188b4e['events']))for(_0x30e57b in(delete _0x23998d['handle'],_0x23998d['events']={

},_0xc18bca)){
_0x188b4e=0x0;
for(_0x23998d=_0xc18bca[_0x30e57b]['length'];
_0x188b4e<_0x23998d;
_0x188b4e++)_0xee4e97['event']['add'](_0x5dbc7e,_0x30e57b,_0xc18bca[_0x30e57b][_0x188b4e]);

}_0x297c9a['hasData'](_0x10772e)&&(_0x4c2422=_0x297c9a['access'](_0x10772e),_0x48c696=_0xee4e97['extend']({

},_0x4c2422),_0x297c9a['set'](_0x5dbc7e,_0x48c696));

}
}function _0xcd6081(_0x716e35,_0x5ad967,_0x2965d1,_0x493296){
_0x5ad967=_0x531f54['apply']([],_0x5ad967);
var _0x25d54d,_0x96ca7f,_0xc66161,_0x3890a3,_0x302209=0x0,_0x4cdc9e=_0x716e35['length'],_0xb82e8b=_0x4cdc9e-0x1,_0x196740=_0x5ad967[0x0],_0x59b1c6=_0xee4e97['isFunction'](_0x196740);
if(_0x59b1c6||0x1<_0x4cdc9e&&'string'==typeof _0x196740&&!_0x486570['checkClone']&&_0x37fe44['test'](_0x196740))return _0x716e35['each'](function(_0x1b4ada){
var _0x1e93b0=_0x716e35['eq'](_0x1b4ada);
_0x59b1c6&&(_0x5ad967[0x0]=_0x196740['call'](this,_0x1b4ada,_0x1e93b0['html']()));
_0xcd6081(_0x1e93b0,_0x5ad967,_0x2965d1,_0x493296);

});
if(_0x4cdc9e&&(_0x25d54d=_0x2162f0(_0x5ad967,_0x716e35[0x0]['ownerDocument'],!0x1,_0x716e35,_0x493296),_0x96ca7f=_0x25d54d['firstChild'],0x1===_0x25d54d['childNodes']['length']&&(_0x25d54d=_0x96ca7f),_0x96ca7f||_0x493296)){
_0x96ca7f=_0xee4e97['map'](_0x542a11(_0x25d54d,'script'),_0x5dfd30);
for(_0xc66161=_0x96ca7f['length'];
_0x302209<_0x4cdc9e;
_0x302209++)_0x3890a3=_0x25d54d,_0x302209!==_0xb82e8b&&(_0x3890a3=_0xee4e97['clone'](_0x3890a3,!0x0,!0x0),_0xc66161&&_0xee4e97['merge'](_0x96ca7f,_0x542a11(_0x3890a3,'script'))),_0x2965d1['call'](_0x716e35[_0x302209],_0x3890a3,_0x302209);
if(_0xc66161){
_0x25d54d=_0x96ca7f[_0x96ca7f['length']-0x1]['ownerDocument'];
_0xee4e97['map'](_0x96ca7f,_0xe9ccaa);
for(_0x302209=0x0;
_0x302209<_0xc66161;
_0x302209++)_0x3890a3=_0x96ca7f[_0x302209],_0x2702a0['test'](_0x3890a3['type']||'')&&!_0x4db9b3['access'](_0x3890a3,'globalEval')&&_0xee4e97['contains'](_0x25d54d,_0x3890a3)&&(_0x3890a3['src']?_0xee4e97['_evalUrl']&&_0xee4e97['_evalUrl'](_0x3890a3['src']):_0xe9fd75(_0x3890a3['textContent']['replace'](_0x368d54,''),_0x25d54d));

}
}return _0x716e35;

}function _0x16dabe(_0x396563,_0x3da299,_0x3da6d3){
for(var _0x525572=_0x3da299?_0xee4e97['filter'](_0x3da299,_0x396563):_0x396563,_0x2961b3=0x0;
null!=(_0x3da299=_0x525572[_0x2961b3]);
_0x2961b3++)_0x3da6d3||0x1!==_0x3da299['nodeType']||_0xee4e97['cleanData'](_0x542a11(_0x3da299)),_0x3da299['parentNode']&&(_0x3da6d3&&_0xee4e97['contains'](_0x3da299['ownerDocument'],_0x3da299)&&_0x34b157(_0x542a11(_0x3da299,'script')),_0x3da299['parentNode']['removeChild'](_0x3da299));
return _0x396563;

}function _0x284004(_0x908cc6,_0x343ae4,_0x282192){
var _0x1b13e6,_0x1d4490,_0x4ec8d,_0x4e99e4,_0x28e0ce=_0x908cc6['style'];
return _0x282192=_0x282192||_0x1fa216(_0x908cc6),_0x282192&&(_0x4e99e4=_0x282192['getPropertyValue'](_0x343ae4)||_0x282192[_0x343ae4],''!==_0x4e99e4||_0xee4e97['contains'](_0x908cc6['ownerDocument'],_0x908cc6)||(_0x4e99e4=_0xee4e97['style'](_0x908cc6,_0x343ae4)),!_0x486570['pixelMarginRight']()&&_0x3463f7['test'](_0x4e99e4)&&_0x4564ef['test'](_0x343ae4)&&(_0x1b13e6=_0x28e0ce['width'],_0x1d4490=_0x28e0ce['minWidth'],_0x4ec8d=_0x28e0ce['maxWidth'],_0x28e0ce['minWidth']=_0x28e0ce['maxWidth']=_0x28e0ce['width']=_0x4e99e4,_0x4e99e4=_0x282192['width'],_0x28e0ce['width']=_0x1b13e6,_0x28e0ce['minWidth']=_0x1d4490,_0x28e0ce['maxWidth']=_0x4ec8d)),void 0x0!==_0x4e99e4?_0x4e99e4+'':_0x4e99e4;

}function _0x45db20(_0x454ba7,_0xa60b7f){
return{
'get':function(){
return _0x454ba7()?void delete this['get']:(this['get']=_0xa60b7f)['apply'](this,arguments);

}
};

}function _0x47a545(_0x2b62ca){
var _0x399271=_0xee4e97['cssProps'][_0x2b62ca];
if(!_0x399271){
var _0x399271=_0xee4e97['cssProps'],_0x542a87;
_0xe9c15d:if(_0x542a87=_0x2b62ca,!(_0x542a87 in _0x258078)){
for(var _0x3ea479=_0x542a87[0x0]['toUpperCase']()+_0x542a87['slice'](0x1),_0xefe3db=_0x30c364['length'];
_0xefe3db--;
)if(_0x542a87=_0x30c364[_0xefe3db]+_0x3ea479,_0x542a87 in _0x258078)break _0xe9c15d;
_0x542a87=void 0x0;

}_0x399271=_0x399271[_0x2b62ca]=_0x542a87||_0x2b62ca;

}return _0x399271;

}function _0x3dd733(_0x597758,_0xbfec25,_0x18134b){
return(_0x597758=_0x4deaa9['exec'](_0xbfec25))?Math['max'](0x0,_0x597758[0x2]-(_0x18134b||0x0))+(_0x597758[0x3]||'px'):_0xbfec25;

}function _0x22bb7a(_0x10bcfd,_0x105ce5,_0x19b514,_0x247fa5,_0x3a411f){
var _0x5c7928=0x0;
for(_0x105ce5=_0x19b514===(_0x247fa5?'border':'content')?0x4:'width'===_0x105ce5?0x1:0x0;
0x4>_0x105ce5;
_0x105ce5+=0x2)'margin'===_0x19b514&&(_0x5c7928+=_0xee4e97['css'](_0x10bcfd,_0x19b514+_0x58b69c[_0x105ce5],!0x0,_0x3a411f)),_0x247fa5?('content'===_0x19b514&&(_0x5c7928-=_0xee4e97['css'](_0x10bcfd,'padding'+_0x58b69c[_0x105ce5],!0x0,_0x3a411f)),'margin'!==_0x19b514&&(_0x5c7928-=_0xee4e97['css'](_0x10bcfd,'border'+_0x58b69c[_0x105ce5]+'Width',!0x0,_0x3a411f))):(_0x5c7928+=_0xee4e97['css'](_0x10bcfd,'padding'+_0x58b69c[_0x105ce5],!0x0,_0x3a411f),'padding'!==_0x19b514&&(_0x5c7928+=_0xee4e97['css'](_0x10bcfd,'border'+_0x58b69c[_0x105ce5]+'Width',!0x0,_0x3a411f)));
return _0x5c7928;

}function _0x4a0417(_0x580dee,_0x52bfdc,_0xb61999){
var _0x54aeac,_0xd66db=_0x1fa216(_0x580dee),_0x2a5e50=_0x284004(_0x580dee,_0x52bfdc,_0xd66db),_0x5634b0='border-box'===_0xee4e97['css'](_0x580dee,'boxSizing',!0x1,_0xd66db);
return _0x3463f7['test'](_0x2a5e50)?_0x2a5e50:(_0x54aeac=_0x5634b0&&(_0x486570['boxSizingReliable']()||_0x2a5e50===_0x580dee['style'][_0x52bfdc]),'auto'===_0x2a5e50&&(_0x2a5e50=_0x580dee['offset'+_0x52bfdc[0x0]['toUpperCase']()+_0x52bfdc['slice'](0x1)]),_0x2a5e50=parseFloat(_0x2a5e50)||0x0,_0x2a5e50+_0x22bb7a(_0x580dee,_0x52bfdc,_0xb61999||(_0x5634b0?'border':'content'),_0x54aeac,_0xd66db)+'px');

}function _0x49e727(_0xae6487,_0x4a4547,_0x5baedc,_0x3036f3,_0x224a78){
return new _0x49e727['prototype']['init'](_0xae6487,_0x4a4547,_0x5baedc,_0x3036f3,_0x224a78);

}function _0x414d73(){
_0x503766&&(!0x1===_0x13c32f['hidden']&&_0x56f4dd['requestAnimationFrame']?_0x56f4dd['requestAnimationFrame'](_0x414d73):_0x56f4dd['setTimeout'](_0x414d73,_0xee4e97['fx']['interval']),_0xee4e97['fx']['tick']());

}function _0x37ef1f(){
return _0x56f4dd['setTimeout'](function(){
_0x3c7286=void 0x0;

}),_0x3c7286=_0xee4e97['now']();

}function _0x3c1d15(_0x2ad87d,_0x3e94bc){
var _0xe5d2f8,_0xcc1ea8=0x0,_0x3f96f3={
'height':_0x2ad87d
};
for(_0x3e94bc=_0x3e94bc?0x1:0x0;
0x4>_0xcc1ea8;
_0xcc1ea8+=0x2-_0x3e94bc)_0xe5d2f8=_0x58b69c[_0xcc1ea8],_0x3f96f3['margin'+_0xe5d2f8]=_0x3f96f3['padding'+_0xe5d2f8]=_0x2ad87d;
return _0x3e94bc&&(_0x3f96f3['opacity']=_0x3f96f3['width']=_0x2ad87d),_0x3f96f3;

}function _0x1784cb(_0x1631ea,_0x26d027,_0x328fdf){
for(var _0x35366a,_0x11b153=(_0x395096['tweeners'][_0x26d027]||[])['concat'](_0x395096['tweeners']['*']),_0x3606ce=0x0,_0x5f5436=_0x11b153['length'];
_0x3606ce<_0x5f5436;
_0x3606ce++)if(_0x35366a=_0x11b153[_0x3606ce]['call'](_0x328fdf,_0x26d027,_0x1631ea))return _0x35366a;

}function _0x395096(_0x16ba13,_0x13577d,_0x2fc7b7){
var _0x42d644,_0x2aee4d,_0xe85277=0x0,_0x2453a8=_0x395096['prefilters']['length'],_0xd0f348=_0xee4e97['Deferred']()['always'](function(){
delete _0x1fd1c7['elem'];

}),_0x1fd1c7=function(){
if(_0x2aee4d)return!0x1;
for(var _0x53ff2c=_0x3c7286||_0x37ef1f(),_0x53ff2c=Math['max'](0x0,_0x1bc47c['startTime']+_0x1bc47c['duration']-_0x53ff2c),_0x541fff=0x1-(_0x53ff2c/_0x1bc47c['duration']||0x0),_0x589a25=0x0,_0x3df678=_0x1bc47c['tweens']['length'];
_0x589a25<_0x3df678;
_0x589a25++)_0x1bc47c['tweens'][_0x589a25]['run'](_0x541fff);
return _0xd0f348['notifyWith'](_0x16ba13,[_0x1bc47c,_0x541fff,_0x53ff2c]),0x1>_0x541fff&&_0x3df678?_0x53ff2c:(_0x3df678||_0xd0f348['notifyWith'](_0x16ba13,[_0x1bc47c,0x1,0x0]),_0xd0f348['resolveWith'](_0x16ba13,[_0x1bc47c]),!0x1);

},_0x1bc47c=_0xd0f348['promise']({
'elem':_0x16ba13,'props':_0xee4e97['extend']({

},_0x13577d),'opts':_0xee4e97['extend'](!0x0,{
'specialEasing':{

},'easing':_0xee4e97['easing']['_default']
},_0x2fc7b7),'originalProperties':_0x13577d,'originalOptions':_0x2fc7b7,'startTime':_0x3c7286||_0x37ef1f(),'duration':_0x2fc7b7['duration'],'tweens':[],'createTween':function(_0x5ea629,_0x2cd0d0){
var _0x126ccb=_0xee4e97['Tween'](_0x16ba13,_0x1bc47c['opts'],_0x5ea629,_0x2cd0d0,_0x1bc47c['opts']['specialEasing'][_0x5ea629]||_0x1bc47c['opts']['easing']);
return _0x1bc47c['tweens']['push'](_0x126ccb),_0x126ccb;

},'stop':function(_0x55765b){
var _0x48afb2=0x0,_0x2751a2=_0x55765b?_0x1bc47c['tweens']['length']:0x0;
if(_0x2aee4d)return this;
for(_0x2aee4d=!0x0;
_0x48afb2<_0x2751a2;
_0x48afb2++)_0x1bc47c['tweens'][_0x48afb2]['run'](0x1);
return _0x55765b?(_0xd0f348['notifyWith'](_0x16ba13,[_0x1bc47c,0x1,0x0]),_0xd0f348['resolveWith'](_0x16ba13,[_0x1bc47c,_0x55765b])):_0xd0f348['rejectWith'](_0x16ba13,[_0x1bc47c,_0x55765b]),this;

}
});
_0x13577d=_0x1bc47c['props'];
_0x2fc7b7=_0x1bc47c['opts']['specialEasing'];
var _0x4e8b8c,_0x221a2d,_0x2a7939,_0x26f990;
for(_0x42d644 in _0x13577d)if(_0x4e8b8c=_0xee4e97['camelCase'](_0x42d644),_0x221a2d=_0x2fc7b7[_0x4e8b8c],_0x2a7939=_0x13577d[_0x42d644],Array['isArray'](_0x2a7939)&&(_0x221a2d=_0x2a7939[0x1],_0x2a7939=_0x13577d[_0x42d644]=_0x2a7939[0x0]),_0x42d644!==_0x4e8b8c&&(_0x13577d[_0x4e8b8c]=_0x2a7939,delete _0x13577d[_0x42d644]),_0x26f990=_0xee4e97['cssHooks'][_0x4e8b8c],_0x26f990&&'expand'in _0x26f990)for(_0x42d644 in(_0x2a7939=_0x26f990['expand'](_0x2a7939),delete _0x13577d[_0x4e8b8c],_0x2a7939))_0x42d644 in _0x13577d||(_0x13577d[_0x42d644]=_0x2a7939[_0x42d644],_0x2fc7b7[_0x42d644]=_0x221a2d);
else _0x2fc7b7[_0x4e8b8c]=_0x221a2d;
for(;
_0xe85277<_0x2453a8;
_0xe85277++)if(_0x42d644=_0x395096['prefilters'][_0xe85277]['call'](_0x1bc47c,_0x16ba13,_0x13577d,_0x1bc47c['opts']))return _0xee4e97['isFunction'](_0x42d644['stop'])&&(_0xee4e97['_queueHooks'](_0x1bc47c['elem'],_0x1bc47c['opts']['queue'])['stop']=_0xee4e97['proxy'](_0x42d644['stop'],_0x42d644)),_0x42d644;
return _0xee4e97['map'](_0x13577d,_0x1784cb,_0x1bc47c),_0xee4e97['isFunction'](_0x1bc47c['opts']['start'])&&_0x1bc47c['opts']['start']['call'](_0x16ba13,_0x1bc47c),_0x1bc47c['progress'](_0x1bc47c['opts']['progress'])['done'](_0x1bc47c['opts']['done'],_0x1bc47c['opts']['complete'])['fail'](_0x1bc47c['opts']['fail'])['always'](_0x1bc47c['opts']['always']),_0xee4e97['fx']['timer'](_0xee4e97['extend'](_0x1fd1c7,{
'elem':_0x16ba13,'anim':_0x1bc47c,'queue':_0x1bc47c['opts']['queue']
})),_0x1bc47c;

}function _0x1eed41(_0x3bd078){
return(_0x3bd078['match'](_0x1af325)||[])['join']('\x20');

}function _0x70a3a7(_0x2e6cd4){
return _0x2e6cd4['getAttribute']&&_0x2e6cd4['getAttribute']('class')||'';

}function _0x3f6df2(_0xb5ab0f,_0x4813fb,_0x552f00,_0x1f226e){
var _0x52d981;
if(Array['isArray'](_0x4813fb))_0xee4e97['each'](_0x4813fb,function(_0x190cc3,_0x310d56){
_0x552f00||_0x2e9556['test'](_0xb5ab0f)?_0x1f226e(_0xb5ab0f,_0x310d56):_0x3f6df2(_0xb5ab0f+'['+('object'==typeof _0x310d56&&null!=_0x310d56?_0x190cc3:'')+']',_0x310d56,_0x552f00,_0x1f226e);

});
else if(_0x552f00||'object'!==_0xee4e97['type'](_0x4813fb))_0x1f226e(_0xb5ab0f,_0x4813fb);
else for(_0x52d981 in _0x4813fb)_0x3f6df2(_0xb5ab0f+'['+_0x52d981+']',_0x4813fb[_0x52d981],_0x552f00,_0x1f226e);

}function _0x5d2e6e(_0x4c5c71){
return function(_0x13066a,_0x3124e0){
'string'!=typeof _0x13066a&&(_0x3124e0=_0x13066a,_0x13066a='*');
var _0x2c1072,_0x1cea3e=0x0,_0x258e6d=_0x13066a['toLowerCase']()['match'](_0x1af325)||[];
if(_0xee4e97['isFunction'](_0x3124e0))for(;
_0x2c1072=_0x258e6d[_0x1cea3e++];
)'+'===_0x2c1072[0x0]?(_0x2c1072=_0x2c1072['slice'](0x1)||'*',(_0x4c5c71[_0x2c1072]=_0x4c5c71[_0x2c1072]||[])['unshift'](_0x3124e0)):(_0x4c5c71[_0x2c1072]=_0x4c5c71[_0x2c1072]||[])['push'](_0x3124e0);

};

}function _0x172961(_0x5ba0f9,_0x546d2a,_0x4b6bff,_0x4c8e93){
function _0x4cc579(_0x312018){
var _0x30dcf8;
return _0x5bbd30[_0x312018]=!0x0,_0xee4e97['each'](_0x5ba0f9[_0x312018]||[],function(_0x2e6a10,_0x3d2d5f){
var _0x2d6a90=_0x3d2d5f(_0x546d2a,_0x4b6bff,_0x4c8e93);
return'string'!=typeof _0x2d6a90||_0x15b849||_0x5bbd30[_0x2d6a90]?_0x15b849?!(_0x30dcf8=_0x2d6a90):void 0x0:(_0x546d2a['dataTypes']['unshift'](_0x2d6a90),_0x4cc579(_0x2d6a90),!0x1);

}),_0x30dcf8;

}var _0x5bbd30={

},_0x15b849=_0x5ba0f9===_0x44e5d9;
return _0x4cc579(_0x546d2a['dataTypes'][0x0])||!_0x5bbd30['*']&&_0x4cc579('*');

}function _0x1af0ac(_0x3f0963,_0xfbf9cf){
var _0x249313,_0x4b339b,_0x327074=_0xee4e97['ajaxSettings']['flatOptions']||{

};
for(_0x249313 in _0xfbf9cf)void 0x0!==_0xfbf9cf[_0x249313]&&((_0x327074[_0x249313]?_0x3f0963:_0x4b339b||(_0x4b339b={

}))[_0x249313]=_0xfbf9cf[_0x249313]);
return _0x4b339b&&_0xee4e97['extend'](!0x0,_0x3f0963,_0x4b339b),_0x3f0963;

}var _0xc073e8=[],_0x13c32f=_0x56f4dd['document'],_0x20a7d1=Object['getPrototypeOf'],_0x406843=_0xc073e8['slice'],_0x531f54=_0xc073e8['concat'],_0x1af8fa=_0xc073e8['push'],_0x3c3df5=_0xc073e8['indexOf'],_0x585384={

},_0x4707db=_0x585384['toString'],_0x2d6c47=_0x585384['hasOwnProperty'],_0x57f652=_0x2d6c47['toString'],_0x2ad8b4=_0x57f652['call'](Object),_0x486570={

},_0xee4e97=function(_0x1302ee,_0x4c6a61){
return new _0xee4e97['fn']['init'](_0x1302ee,_0x4c6a61);

},_0x1b7113=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x2cb903=/^-ms-/,_0x4a28a4=/-([a-z])/g,_0x32a64e=function(_0x15bf4e,_0x5c808f){
return _0x5c808f['toUpperCase']();

};
_0xee4e97['fn']=_0xee4e97['prototype']={
'jquery':'3.2.1','constructor':_0xee4e97,'length':0x0,'toArray':function(){
return _0x406843['call'](this);

},'get':function(_0x42991f){
return null==_0x42991f?_0x406843['call'](this):0x0>_0x42991f?this[_0x42991f+this['length']]:this[_0x42991f];

},'pushStack':function(_0x58a085){
_0x58a085=_0xee4e97['merge'](this['constructor'](),_0x58a085);
return _0x58a085['prevObject']=this,_0x58a085;

},'each':function(_0x2345c9){
return _0xee4e97['each'](this,_0x2345c9);

},'map':function(_0x21fa7b){
return this['pushStack'](_0xee4e97['map'](this,function(_0x57b1ae,_0x5c2e86){
return _0x21fa7b['call'](_0x57b1ae,_0x5c2e86,_0x57b1ae);

}));

},'slice':function(){
return this['pushStack'](_0x406843['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x31005f){
var _0x284027=this['length'];
_0x31005f=+_0x31005f+(0x0>_0x31005f?_0x284027:0x0);
return this['pushStack'](0x0<=_0x31005f&&_0x31005f<_0x284027?[this[_0x31005f]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x1af8fa,'sort':_0xc073e8['sort'],'splice':_0xc073e8['splice']
};
_0xee4e97['extend']=_0xee4e97['fn']['extend']=function(){
var _0x7f940e,_0x43dfce,_0x864726,_0x6ce2bb,_0x2f6b29,_0x1877ea,_0x59c55e=arguments[0x0]||{

},_0x1c28d7=0x1,_0x4752dd=arguments['length'],_0x36d99f=!0x1;
'boolean'==typeof _0x59c55e&&(_0x36d99f=_0x59c55e,_0x59c55e=arguments[_0x1c28d7]||{

},_0x1c28d7++);
'object'==typeof _0x59c55e||_0xee4e97['isFunction'](_0x59c55e)||(_0x59c55e={

});
for(_0x1c28d7===_0x4752dd&&(_0x59c55e=this,_0x1c28d7--);
_0x1c28d7<_0x4752dd;
_0x1c28d7++)if(null!=(_0x7f940e=arguments[_0x1c28d7]))for(_0x43dfce in _0x7f940e)_0x864726=_0x59c55e[_0x43dfce],_0x6ce2bb=_0x7f940e[_0x43dfce],_0x59c55e!==_0x6ce2bb&&(_0x36d99f&&_0x6ce2bb&&(_0xee4e97['isPlainObject'](_0x6ce2bb)||(_0x2f6b29=Array['isArray'](_0x6ce2bb)))?(_0x2f6b29?(_0x2f6b29=!0x1,_0x1877ea=_0x864726&&Array['isArray'](_0x864726)?_0x864726:[]):_0x1877ea=_0x864726&&_0xee4e97['isPlainObject'](_0x864726)?_0x864726:{

},_0x59c55e[_0x43dfce]=_0xee4e97['extend'](_0x36d99f,_0x1877ea,_0x6ce2bb)):void 0x0!==_0x6ce2bb&&(_0x59c55e[_0x43dfce]=_0x6ce2bb));
return _0x59c55e;

};
_0xee4e97['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x22dc13){
throw Error(_0x22dc13);

},'noop':function(){

},'isFunction':function(_0x47cfed){
return'function'===_0xee4e97['type'](_0x47cfed);

},'isWindow':function(_0x14a569){
return null!=_0x14a569&&_0x14a569===_0x14a569['window'];

},'isNumeric':function(_0xf0297){
var _0x37bfb7=_0xee4e97['type'](_0xf0297);
return('number'===_0x37bfb7||'string'===_0x37bfb7)&&!isNaN(_0xf0297-parseFloat(_0xf0297));

},'isPlainObject':function(_0x192cd4){
var _0x2821a2,_0x40f561;
return!(!_0x192cd4||'[object\x20Object]'!==_0x4707db['call'](_0x192cd4))&&(!(_0x2821a2=_0x20a7d1(_0x192cd4))||(_0x40f561=_0x2d6c47['call'](_0x2821a2,'constructor')&&_0x2821a2['constructor'],'function'==typeof _0x40f561&&_0x57f652['call'](_0x40f561)===_0x2ad8b4));

},'isEmptyObject':function(_0x52a9ab){
for(var _0x486d67 in _0x52a9ab)return!0x1;
return!0x0;

},'type':function(_0x3ebeee){
return null==_0x3ebeee?_0x3ebeee+'':'object'==typeof _0x3ebeee||'function'==typeof _0x3ebeee?_0x585384[_0x4707db['call'](_0x3ebeee)]||'object':typeof _0x3ebeee;

},'globalEval':function(_0x168edb){
_0xe9fd75(_0x168edb);

},'camelCase':function(_0x5d104c){
return _0x5d104c['replace'](_0x2cb903,'ms-')['replace'](_0x4a28a4,_0x32a64e);

},'each':function(_0x3ac78b,_0x4b8de0){
var _0x48efd8,_0x2a1f79=0x0;
if(_0x1c3705(_0x3ac78b))for(_0x48efd8=_0x3ac78b['length'];
_0x2a1f79<_0x48efd8&&!0x1!==_0x4b8de0['call'](_0x3ac78b[_0x2a1f79],_0x2a1f79,_0x3ac78b[_0x2a1f79]);
_0x2a1f79++);
else for(_0x2a1f79 in _0x3ac78b)if(!0x1===_0x4b8de0['call'](_0x3ac78b[_0x2a1f79],_0x2a1f79,_0x3ac78b[_0x2a1f79]))break;
return _0x3ac78b;

},'trim':function(_0x541266){
return null==_0x541266?'':(_0x541266+'')['replace'](_0x1b7113,'');

},'makeArray':function(_0x474bfc,_0x578ff7){
var _0x60f6c9=_0x578ff7||[];
return null!=_0x474bfc&&(_0x1c3705(Object(_0x474bfc))?_0xee4e97['merge'](_0x60f6c9,'string'==typeof _0x474bfc?[_0x474bfc]:_0x474bfc):_0x1af8fa['call'](_0x60f6c9,_0x474bfc)),_0x60f6c9;

},'inArray':function(_0x24e9ed,_0x5f5360,_0x177c11){
return null==_0x5f5360?-0x1:_0x3c3df5['call'](_0x5f5360,_0x24e9ed,_0x177c11);

},'merge':function(_0x35b534,_0x261095){
for(var _0x2020c7=+_0x261095['length'],_0x844017=0x0,_0x1069ac=_0x35b534['length'];
_0x844017<_0x2020c7;
_0x844017++)_0x35b534[_0x1069ac++]=_0x261095[_0x844017];
return _0x35b534['length']=_0x1069ac,_0x35b534;

},'grep':function(_0x4b6807,_0x154b6a,_0x3fe5c8){
for(var _0x1b23c6=[],_0xb9b7e7=0x0,_0x537d07=_0x4b6807['length'],_0x32b374=!_0x3fe5c8;
_0xb9b7e7<_0x537d07;
_0xb9b7e7++)_0x3fe5c8=!_0x154b6a(_0x4b6807[_0xb9b7e7],_0xb9b7e7),_0x3fe5c8!==_0x32b374&&_0x1b23c6['push'](_0x4b6807[_0xb9b7e7]);
return _0x1b23c6;

},'map':function(_0xd96100,_0x28eb63,_0x4f84f0){
var _0x14a141,_0x5369ac,_0x16ebe0=0x0,_0x3d1f2a=[];
if(_0x1c3705(_0xd96100))for(_0x14a141=_0xd96100['length'];
_0x16ebe0<_0x14a141;
_0x16ebe0++)_0x5369ac=_0x28eb63(_0xd96100[_0x16ebe0],_0x16ebe0,_0x4f84f0),null!=_0x5369ac&&_0x3d1f2a['push'](_0x5369ac);
else for(_0x16ebe0 in _0xd96100)_0x5369ac=_0x28eb63(_0xd96100[_0x16ebe0],_0x16ebe0,_0x4f84f0),null!=_0x5369ac&&_0x3d1f2a['push'](_0x5369ac);
return _0x531f54['apply']([],_0x3d1f2a);

},'guid':0x1,'proxy':function(_0x2deb33,_0x18eadc){
var _0xb01426,_0x5b1df7,_0x2f2a32;
if('string'==typeof _0x18eadc&&(_0xb01426=_0x2deb33[_0x18eadc],_0x18eadc=_0x2deb33,_0x2deb33=_0xb01426),_0xee4e97['isFunction'](_0x2deb33))return _0x5b1df7=_0x406843['call'](arguments,0x2),_0x2f2a32=function(){
return _0x2deb33['apply'](_0x18eadc||this,_0x5b1df7['concat'](_0x406843['call'](arguments)));

},_0x2f2a32['guid']=_0x2deb33['guid']=_0x2deb33['guid']||_0xee4e97['guid']++,_0x2f2a32;

},'now':Date['now'],'support':_0x486570
});
'function'==typeof Symbol&&(_0xee4e97['fn'][Symbol['iterator']]=_0xc073e8[Symbol['iterator']]);
_0xee4e97['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x451023,_0x34c013){
_0x585384['[object\x20'+_0x34c013+']']=_0x34c013['toLowerCase']();

});
var _0xc010fd,_0x2c780e=_0x56f4dd,_0x3d6f55=function(_0x5766ca,_0x1c6b37,_0x27d210,_0xd48da5){
var _0x478a4d,_0x4496fd,_0x1a13f7,_0x74c66f,_0x3d25b9,_0x58f398=_0x1c6b37&&_0x1c6b37['ownerDocument'],_0x32c71c=_0x1c6b37?_0x1c6b37['nodeType']:0x9;
if(_0x27d210=_0x27d210||[],'string'!=typeof _0x5766ca||!_0x5766ca||0x1!==_0x32c71c&&0x9!==_0x32c71c&&0xb!==_0x32c71c)return _0x27d210;
if(!_0xd48da5&&((_0x1c6b37?_0x1c6b37['ownerDocument']||_0x1c6b37:_0x3656db)!==_0x184223&&_0x518d5e(_0x1c6b37),_0x1c6b37=_0x1c6b37||_0x184223,_0x4450bf)){
if(0xb!==_0x32c71c&&(_0x74c66f=_0x544df6['exec'](_0x5766ca)))if(_0x478a4d=_0x74c66f[0x1])if(0x9===_0x32c71c){
if(!(_0x4496fd=_0x1c6b37['getElementById'](_0x478a4d)))return _0x27d210;
if(_0x4496fd['id']===_0x478a4d)return _0x27d210['push'](_0x4496fd),_0x27d210;

}else{
if(_0x58f398&&(_0x4496fd=_0x58f398['getElementById'](_0x478a4d))&&_0x413377(_0x1c6b37,_0x4496fd)&&_0x4496fd['id']===_0x478a4d)return _0x27d210['push'](_0x4496fd),_0x27d210;

}else{
if(_0x74c66f[0x2])return _0xaa771['apply'](_0x27d210,_0x1c6b37['getElementsByTagName'](_0x5766ca)),_0x27d210;
if((_0x478a4d=_0x74c66f[0x3])&&_0x2792ec['getElementsByClassName']&&_0x1c6b37['getElementsByClassName'])return _0xaa771['apply'](_0x27d210,_0x1c6b37['getElementsByClassName'](_0x478a4d)),_0x27d210;

}if(_0x2792ec['qsa']&&!_0x156da3[_0x5766ca+'\x20']&&(!_0x30a255||!_0x30a255['test'](_0x5766ca))){
if(0x1!==_0x32c71c)_0x58f398=_0x1c6b37,_0x3d25b9=_0x5766ca;
else if('object'!==_0x1c6b37['nodeName']['toLowerCase']()){
(_0x1a13f7=_0x1c6b37['getAttribute']('id'))?_0x1a13f7=_0x1a13f7['replace'](_0x44c252,_0x5b03e3):_0x1c6b37['setAttribute']('id',_0x1a13f7=_0x4403d7);
_0x4496fd=_0x4151f7(_0x5766ca);
for(_0x478a4d=_0x4496fd['length'];
_0x478a4d--;
)_0x4496fd[_0x478a4d]='#'+_0x1a13f7+'\x20'+_0x54abf0(_0x4496fd[_0x478a4d]);
_0x3d25b9=_0x4496fd['join'](',');
_0x58f398=_0x148304['test'](_0x5766ca)&&_0x94f058(_0x1c6b37['parentNode'])||_0x1c6b37;

}if(_0x3d25b9)try{
return _0xaa771['apply'](_0x27d210,_0x58f398['querySelectorAll'](_0x3d25b9)),_0x27d210;

}catch(_0x49793f){

}finally{
_0x1a13f7===_0x4403d7&&_0x1c6b37['removeAttribute']('id');

}
}
}return _0x4d7015(_0x5766ca['replace'](_0x1b40ed,'$1'),_0x1c6b37,_0x27d210,_0xd48da5);

},_0x574d2d=function(){
function _0x6c565b(_0x2827b5,_0x8cbd4a){
return _0x7fe367['push'](_0x2827b5+'\x20')>_0x4095df['cacheLength']&&delete _0x6c565b[_0x7fe367['shift']()],_0x6c565b[_0x2827b5+'\x20']=_0x8cbd4a;

}var _0x7fe367=[];
return _0x6c565b;

},_0x1a62e0=function(_0x59f75d){
return _0x59f75d[_0x4403d7]=!0x0,_0x59f75d;

},_0x47a65c=function(_0x4de27c){
var _0x55a15a=_0x184223['createElement']('fieldset');
try{
return!!_0x4de27c(_0x55a15a);

}catch(_0x33686c){
return!0x1;

}finally{
_0x55a15a['parentNode']&&_0x55a15a['parentNode']['removeChild'](_0x55a15a);

}
},_0x5e97ef=function(_0x1cbb29,_0x3ed879){
for(var _0x3e5f6d=_0x1cbb29['split']('|'),_0xfce805=_0x3e5f6d['length'];
_0xfce805--;
)_0x4095df['attrHandle'][_0x3e5f6d[_0xfce805]]=_0x3ed879;

},_0x444894=function(_0x5b3710,_0x974ec5){
var _0xd2a749=_0x974ec5&&_0x5b3710,_0x14a13b=_0xd2a749&&0x1===_0x5b3710['nodeType']&&0x1===_0x974ec5['nodeType']&&_0x5b3710['sourceIndex']-_0x974ec5['sourceIndex'];
if(_0x14a13b)return _0x14a13b;
if(_0xd2a749)for(;
_0xd2a749=_0xd2a749['nextSibling'];
)if(_0xd2a749===_0x974ec5)return-0x1;
return _0x5b3710?0x1:-0x1;

},_0xf13796=function(_0x51800){
return function(_0x40b1b3){
return'input'===_0x40b1b3['nodeName']['toLowerCase']()&&_0x40b1b3['type']===_0x51800;

};

},_0x3b910b=function(_0x3e82e3){
return function(_0x3f0f57){
var _0x13900c=_0x3f0f57['nodeName']['toLowerCase']();
return('input'===_0x13900c||'button'===_0x13900c)&&_0x3f0f57['type']===_0x3e82e3;

};

},_0x3f7c71=function(_0x8273c7){
return function(_0x1d3eef){
return'form'in _0x1d3eef?_0x1d3eef['parentNode']&&!0x1===_0x1d3eef['disabled']?'label'in _0x1d3eef?'label'in _0x1d3eef['parentNode']?_0x1d3eef['parentNode']['disabled']===_0x8273c7:_0x1d3eef['disabled']===_0x8273c7:_0x1d3eef['isDisabled']===_0x8273c7||_0x1d3eef['isDisabled']!==!_0x8273c7&&_0x2ce66(_0x1d3eef)===_0x8273c7:_0x1d3eef['disabled']===_0x8273c7:'label'in _0x1d3eef&&_0x1d3eef['disabled']===_0x8273c7;

};

},_0x5321d5=function(_0x558a03){
return _0x1a62e0(function(_0x227dcf){
return _0x227dcf=+_0x227dcf,_0x1a62e0(function(_0xb814c0,_0x489728){
for(var _0x35a78e,_0x31ff25=_0x558a03([],_0xb814c0['length'],_0x227dcf),_0x2f9361=_0x31ff25['length'];
_0x2f9361--;
)_0xb814c0[_0x35a78e=_0x31ff25[_0x2f9361]]&&(_0xb814c0[_0x35a78e]=!(_0x489728[_0x35a78e]=_0xb814c0[_0x35a78e]));

});

});

},_0x94f058=function(_0x4c55d6){
return _0x4c55d6&&'undefined'!=typeof _0x4c55d6['getElementsByTagName']&&_0x4c55d6;

},_0x3686ee=function(){

},_0x54abf0=function(_0x5b9e96){
for(var _0xed6753=0x0,_0x3f4d76=_0x5b9e96['length'],_0x2e6b0e='';
_0xed6753<_0x3f4d76;
_0xed6753++)_0x2e6b0e+=_0x5b9e96[_0xed6753]['value'];
return _0x2e6b0e;

},_0x776dee=function(_0x443bb4,_0x4b0cfe,_0x1dfbd3){
var _0x2fbaab=_0x4b0cfe['dir'],_0x4685d5=_0x4b0cfe['next'],_0x958ad2=_0x4685d5||_0x2fbaab,_0x299e7c=_0x1dfbd3&&'parentNode'===_0x958ad2,_0x2732b4=_0x9628f++;
return _0x4b0cfe['first']?function(_0x272f85,_0x57272f,_0x26446d){
for(;
_0x272f85=_0x272f85[_0x2fbaab];
)if(0x1===_0x272f85['nodeType']||_0x299e7c)return _0x443bb4(_0x272f85,_0x57272f,_0x26446d);
return!0x1;

}:function(_0x54bc13,_0x4cd0f2,_0xd0c60e){
var _0x14cb69,_0x1659dd,_0x5a500b,_0x42f503=[_0x5a1422,_0x2732b4];
if(_0xd0c60e)for(;
_0x54bc13=_0x54bc13[_0x2fbaab];
){
if((0x1===_0x54bc13['nodeType']||_0x299e7c)&&_0x443bb4(_0x54bc13,_0x4cd0f2,_0xd0c60e))return!0x0;

}else for(;
_0x54bc13=_0x54bc13[_0x2fbaab];
)if(0x1===_0x54bc13['nodeType']||_0x299e7c)if(_0x5a500b=_0x54bc13[_0x4403d7]||(_0x54bc13[_0x4403d7]={

}),_0x1659dd=_0x5a500b[_0x54bc13['uniqueID']]||(_0x5a500b[_0x54bc13['uniqueID']]={

}),_0x4685d5&&_0x4685d5===_0x54bc13['nodeName']['toLowerCase']())_0x54bc13=_0x54bc13[_0x2fbaab]||_0x54bc13;
else{
if((_0x14cb69=_0x1659dd[_0x958ad2])&&_0x14cb69[0x0]===_0x5a1422&&_0x14cb69[0x1]===_0x2732b4)return _0x42f503[0x2]=_0x14cb69[0x2];
if(_0x1659dd[_0x958ad2]=_0x42f503,_0x42f503[0x2]=_0x443bb4(_0x54bc13,_0x4cd0f2,_0xd0c60e))return!0x0;

}return!0x1;

};

},_0x163823=function(_0x3ba222){
return 0x1<_0x3ba222['length']?function(_0x167f12,_0x114a0c,_0x2a20b7){
for(var _0x4679f0=_0x3ba222['length'];
_0x4679f0--;
)if(!_0x3ba222[_0x4679f0](_0x167f12,_0x114a0c,_0x2a20b7))return!0x1;
return!0x0;

}:_0x3ba222[0x0];

},_0x52f2e9=function(_0x23bcac,_0x5ab34e,_0x4e4502,_0x4f4b36,_0x1a7fd9){
for(var _0x5bc4e6,_0x256979=[],_0x2a3949=0x0,_0x72aa39=_0x23bcac['length'],_0x3b36bb=null!=_0x5ab34e;
_0x2a3949<_0x72aa39;
_0x2a3949++)(_0x5bc4e6=_0x23bcac[_0x2a3949])&&(_0x4e4502&&!_0x4e4502(_0x5bc4e6,_0x4f4b36,_0x1a7fd9)||(_0x256979['push'](_0x5bc4e6),_0x3b36bb&&_0x5ab34e['push'](_0x2a3949)));
return _0x256979;

},_0x543204=function(_0x5a4b36,_0x9b67d6,_0x53c276,_0x11c082,_0x28610e,_0x30c527){
return _0x11c082&&!_0x11c082[_0x4403d7]&&(_0x11c082=_0x543204(_0x11c082)),_0x28610e&&!_0x28610e[_0x4403d7]&&(_0x28610e=_0x543204(_0x28610e,_0x30c527)),_0x1a62e0(function(_0x514a24,_0x2968f8,_0x34618c,_0x330e47){
var _0x3897a5,_0x2fa3af,_0x5c69ec=[],_0x581de0=[],_0x3d8710=_0x2968f8['length'],_0x42d57e;
if(!(_0x42d57e=_0x514a24)){
_0x42d57e=_0x9b67d6||'*';
for(var _0x1b4297=_0x34618c['nodeType']?[_0x34618c]:_0x34618c,_0x10bfea=[],_0x185f9c=0x0,_0x15a599=_0x1b4297['length'];
_0x185f9c<_0x15a599;
_0x185f9c++)_0x3d6f55(_0x42d57e,_0x1b4297[_0x185f9c],_0x10bfea);
_0x42d57e=_0x10bfea;

}_0x42d57e=!_0x5a4b36||!_0x514a24&&_0x9b67d6?_0x42d57e:_0x52f2e9(_0x42d57e,_0x5c69ec,_0x5a4b36,_0x34618c,_0x330e47);
_0x1b4297=_0x53c276?_0x28610e||(_0x514a24?_0x5a4b36:_0x3d8710||_0x11c082)?[]:_0x2968f8:_0x42d57e;
if(_0x53c276&&_0x53c276(_0x42d57e,_0x1b4297,_0x34618c,_0x330e47),_0x11c082){
_0x3897a5=_0x52f2e9(_0x1b4297,_0x581de0);
_0x11c082(_0x3897a5,[],_0x34618c,_0x330e47);
for(_0x34618c=_0x3897a5['length'];
_0x34618c--;
)(_0x2fa3af=_0x3897a5[_0x34618c])&&(_0x1b4297[_0x581de0[_0x34618c]]=!(_0x42d57e[_0x581de0[_0x34618c]]=_0x2fa3af));

}if(_0x514a24){
if(_0x28610e||_0x5a4b36){
if(_0x28610e){
_0x3897a5=[];
for(_0x34618c=_0x1b4297['length'];
_0x34618c--;
)(_0x2fa3af=_0x1b4297[_0x34618c])&&_0x3897a5['push'](_0x42d57e[_0x34618c]=_0x2fa3af);
_0x28610e(null,_0x1b4297=[],_0x3897a5,_0x330e47);

}for(_0x34618c=_0x1b4297['length'];
_0x34618c--;
)(_0x2fa3af=_0x1b4297[_0x34618c])&&-0x1<(_0x3897a5=_0x28610e?_0x491e2e(_0x514a24,_0x2fa3af):_0x5c69ec[_0x34618c])&&(_0x514a24[_0x3897a5]=!(_0x2968f8[_0x3897a5]=_0x2fa3af));

}
}else _0x1b4297=_0x52f2e9(_0x1b4297===_0x2968f8?_0x1b4297['splice'](_0x3d8710,_0x1b4297['length']):_0x1b4297),_0x28610e?_0x28610e(null,_0x2968f8,_0x1b4297,_0x330e47):_0xaa771['apply'](_0x2968f8,_0x1b4297);

});

},_0x51c4b7=function(_0x216ee6){
var _0x13d027,_0x3079c4,_0x4e06f2,_0x3ed726=_0x216ee6['length'],_0xd1a741=_0x4095df['relative'][_0x216ee6[0x0]['type']];
_0x3079c4=_0xd1a741||_0x4095df['relative']['\x20'];
for(var _0x215682=_0xd1a741?0x1:0x0,_0x466299=_0x776dee(function(_0x57f43f){
return _0x57f43f===_0x13d027;

},_0x3079c4,!0x0),_0x20db90=_0x776dee(function(_0x4cca4f){
return-0x1<_0x491e2e(_0x13d027,_0x4cca4f);

},_0x3079c4,!0x0),_0x25dfaf=[function(_0x4f3dd5,_0xad410a,_0x14a3de){
_0x4f3dd5=!_0xd1a741&&(_0x14a3de||_0xad410a!==_0x99e6ca)||((_0x13d027=_0xad410a)['nodeType']?_0x466299(_0x4f3dd5,_0xad410a,_0x14a3de):_0x20db90(_0x4f3dd5,_0xad410a,_0x14a3de));
return _0x13d027=null,_0x4f3dd5;

}];
_0x215682<_0x3ed726;
_0x215682++)if(_0x3079c4=_0x4095df['relative'][_0x216ee6[_0x215682]['type']])_0x25dfaf=[_0x776dee(_0x163823(_0x25dfaf),_0x3079c4)];
else{
if(_0x3079c4=_0x4095df['filter'][_0x216ee6[_0x215682]['type']]['apply'](null,_0x216ee6[_0x215682]['matches']),_0x3079c4[_0x4403d7]){
for(_0x4e06f2=++_0x215682;
_0x4e06f2<_0x3ed726&&!_0x4095df['relative'][_0x216ee6[_0x4e06f2]['type']];
_0x4e06f2++);
return _0x543204(0x1<_0x215682&&_0x163823(_0x25dfaf),0x1<_0x215682&&_0x54abf0(_0x216ee6['slice'](0x0,_0x215682-0x1)['concat']({
'value':'\x20'===_0x216ee6[_0x215682-0x2]['type']?'*':''
}))['replace'](_0x1b40ed,'$1'),_0x3079c4,_0x215682<_0x4e06f2&&_0x51c4b7(_0x216ee6['slice'](_0x215682,_0x4e06f2)),_0x4e06f2<_0x3ed726&&_0x51c4b7(_0x216ee6=_0x216ee6['slice'](_0x4e06f2)),_0x4e06f2<_0x3ed726&&_0x54abf0(_0x216ee6));

}_0x25dfaf['push'](_0x3079c4);

}return _0x163823(_0x25dfaf);

},_0x56a384,_0x2792ec,_0x4095df,_0x3b601d,_0x5dca8b,_0x4151f7,_0x3e0db2,_0x4d7015,_0x99e6ca,_0x51f789,_0x341590,_0x518d5e,_0x184223,_0x8613cd,_0x4450bf,_0x30a255,_0x73db14,_0x4de0fe,_0x413377,_0x4403d7='sizzle'+0x1*new Date(),_0x3656db=_0x2c780e['document'],_0x5a1422=0x0,_0x9628f=0x0,_0x1913a9=_0x574d2d(),_0x1cf7bb=_0x574d2d(),_0x156da3=_0x574d2d(),_0x36c93c=function(_0x150ffb,_0x35b65d){
return _0x150ffb===_0x35b65d&&(_0x341590=!0x0),0x0;

},_0xb9f10f={

}['hasOwnProperty'],_0x7dfefb=[],_0x5a0650=_0x7dfefb['pop'],_0x283a79=_0x7dfefb['push'],_0xaa771=_0x7dfefb['push'],_0x2208fc=_0x7dfefb['slice'],_0x491e2e=function(_0x4df6bd,_0x103010){
for(var _0x450fd7=0x0,_0xbea63a=_0x4df6bd['length'];
_0x450fd7<_0xbea63a;
_0x450fd7++)if(_0x4df6bd[_0x450fd7]===_0x103010)return _0x450fd7;
return-0x1;

},_0x30f2b7=/[\x20\t\r\n\f]+/g,_0x1b40ed=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x16688a=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x1a255f=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x2cd3a4=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0xb07655=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x15cbeb=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x4d872e={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x3b697c=/^(?:input|select|textarea|button)$/i,_0x2fa78f=/^h\d$/i,_0x2d762e=/^[^{
]+\{
\s*\[native \w/,_0x544df6=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x148304=/[+~]/,_0x1877b1=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x1021f8=function(_0x45efc7,_0x549a12,_0x55e731){
_0x45efc7='0x'+_0x549a12-0x10000;
return _0x45efc7!==_0x45efc7||_0x55e731?_0x549a12:0x0>_0x45efc7?String['fromCharCode'](_0x45efc7+0x10000):String['fromCharCode'](_0x45efc7>>0xa|0xd800,0x3ff&_0x45efc7|0xdc00);

},_0x44c252=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x5b03e3=function(_0x255c2e,_0x2f3fd6){
return _0x2f3fd6?' '===_0x255c2e?'�':_0x255c2e['slice'](0x0,-0x1)+'\x5c'+_0x255c2e['charCodeAt'](_0x255c2e['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x255c2e;

},_0x4412a5=function(){
_0x518d5e();

},_0x2ce66=_0x776dee(function(_0x6d036b){
return!0x0===_0x6d036b['disabled']&&('form'in _0x6d036b||'label'in _0x6d036b);

},{
'dir':'parentNode','next':'legend'
});
try{
_0xaa771['apply'](_0x7dfefb=_0x2208fc['call'](_0x3656db['childNodes']),_0x3656db['childNodes']),_0x7dfefb[_0x3656db['childNodes']['length']]['nodeType'];

}catch(_0x581e30){
_0xaa771={
'apply':_0x7dfefb['length']?function(_0x42ff66,_0x9a8e46){
_0x283a79['apply'](_0x42ff66,_0x2208fc['call'](_0x9a8e46));

}:function(_0x3b5509,_0xb28ec0){
for(var _0x5c5d03=_0x3b5509['length'],_0x2007cf=0x0;
_0x3b5509[_0x5c5d03++]=_0xb28ec0[_0x2007cf++];
);
_0x3b5509['length']=_0x5c5d03-0x1;

}
};

}_0x2792ec=_0x3d6f55['support']={

};
_0x5dca8b=_0x3d6f55['isXML']=function(_0x1ec993){
_0x1ec993=_0x1ec993&&(_0x1ec993['ownerDocument']||_0x1ec993)['documentElement'];
return!!_0x1ec993&&'HTML'!==_0x1ec993['nodeName'];

};
_0x518d5e=_0x3d6f55['setDocument']=function(_0x233b35){
var _0x457688,_0x4a9c6;
_0x233b35=_0x233b35?_0x233b35['ownerDocument']||_0x233b35:_0x3656db;
return _0x233b35!==_0x184223&&0x9===_0x233b35['nodeType']&&_0x233b35['documentElement']?(_0x184223=_0x233b35,_0x8613cd=_0x184223['documentElement'],_0x4450bf=!_0x5dca8b(_0x184223),_0x3656db!==_0x184223&&(_0x4a9c6=_0x184223['defaultView'])&&_0x4a9c6['top']!==_0x4a9c6&&(_0x4a9c6['addEventListener']?_0x4a9c6['addEventListener']('unload',_0x4412a5,!0x1):_0x4a9c6['attachEvent']&&_0x4a9c6['attachEvent']('onunload',_0x4412a5)),_0x2792ec['attributes']=_0x47a65c(function(_0x3c8378){
return _0x3c8378['className']='i',!_0x3c8378['getAttribute']('className');

}),_0x2792ec['getElementsByTagName']=_0x47a65c(function(_0xabfe32){
return _0xabfe32['appendChild'](_0x184223['createComment']('')),!_0xabfe32['getElementsByTagName']('*')['length'];

}),_0x2792ec['getElementsByClassName']=_0x2d762e['test'](_0x184223['getElementsByClassName']),_0x2792ec['getById']=_0x47a65c(function(_0x21278e){
return _0x8613cd['appendChild'](_0x21278e)['id']=_0x4403d7,!_0x184223['getElementsByName']||!_0x184223['getElementsByName'](_0x4403d7)['length'];

}),_0x2792ec['getById']?(_0x4095df['filter']['ID']=function(_0x5aa05e){
var _0x4178c6=_0x5aa05e['replace'](_0x1877b1,_0x1021f8);
return function(_0xd99818){
return _0xd99818['getAttribute']('id')===_0x4178c6;

};

},_0x4095df['find']['ID']=function(_0x112fa1,_0x2efd84){
if('undefined'!=typeof _0x2efd84['getElementById']&&_0x4450bf){
var _0x59a1e6=_0x2efd84['getElementById'](_0x112fa1);
return _0x59a1e6?[_0x59a1e6]:[];

}
}):(_0x4095df['filter']['ID']=function(_0x1db2fb){
var _0x3be579=_0x1db2fb['replace'](_0x1877b1,_0x1021f8);
return function(_0x2ece1d){
return(_0x2ece1d='undefined'!=typeof _0x2ece1d['getAttributeNode']&&_0x2ece1d['getAttributeNode']('id'))&&_0x2ece1d['value']===_0x3be579;

};

},_0x4095df['find']['ID']=function(_0x5c5ce5,_0x7bdc34){
if('undefined'!=typeof _0x7bdc34['getElementById']&&_0x4450bf){
var _0x36890e,_0x32f986,_0x198d65,_0x64abcb=_0x7bdc34['getElementById'](_0x5c5ce5);
if(_0x64abcb){
if(_0x36890e=_0x64abcb['getAttributeNode']('id'),_0x36890e&&_0x36890e['value']===_0x5c5ce5)return[_0x64abcb];
_0x198d65=_0x7bdc34['getElementsByName'](_0x5c5ce5);
for(_0x32f986=0x0;
_0x64abcb=_0x198d65[_0x32f986++];
)if(_0x36890e=_0x64abcb['getAttributeNode']('id'),_0x36890e&&_0x36890e['value']===_0x5c5ce5)return[_0x64abcb];

}return[];

}
}),_0x4095df['find']['TAG']=_0x2792ec['getElementsByTagName']?function(_0xf7c01c,_0x115f35){
return'undefined'!=typeof _0x115f35['getElementsByTagName']?_0x115f35['getElementsByTagName'](_0xf7c01c):_0x2792ec['qsa']?_0x115f35['querySelectorAll'](_0xf7c01c):void 0x0;

}:function(_0x59982b,_0x28572b){
var _0x5cc4f4,_0x307de6=[],_0x40f687=0x0,_0x2f2f1c=_0x28572b['getElementsByTagName'](_0x59982b);
if('*'===_0x59982b){
for(;
_0x5cc4f4=_0x2f2f1c[_0x40f687++];
)0x1===_0x5cc4f4['nodeType']&&_0x307de6['push'](_0x5cc4f4);
return _0x307de6;

}return _0x2f2f1c;

},_0x4095df['find']['CLASS']=_0x2792ec['getElementsByClassName']&&function(_0x667fcc,_0x14df36){
if('undefined'!=typeof _0x14df36['getElementsByClassName']&&_0x4450bf)return _0x14df36['getElementsByClassName'](_0x667fcc);

},_0x73db14=[],_0x30a255=[],(_0x2792ec['qsa']=_0x2d762e['test'](_0x184223['querySelectorAll']))&&(_0x47a65c(function(_0x3d4916){
_0x8613cd['appendChild'](_0x3d4916)['innerHTML']='<a\x20id=\x27'+_0x4403d7+'\x27></a><select\x20id=\x27'+_0x4403d7+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x3d4916['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x30a255['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x3d4916['querySelectorAll']('[selected]')['length']||_0x30a255['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x3d4916['querySelectorAll']('[id~='+_0x4403d7+'-]')['length']||_0x30a255['push']('~=');
_0x3d4916['querySelectorAll'](':checked')['length']||_0x30a255['push'](':checked');
_0x3d4916['querySelectorAll']('a#'+_0x4403d7+'+*')['length']||_0x30a255['push']('.#.+[+~]');

}),_0x47a65c(function(_0x30c9d5){
_0x30c9d5['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x5616a1=_0x184223['createElement']('input');
_0x5616a1['setAttribute']('type','hidden');
_0x30c9d5['appendChild'](_0x5616a1)['setAttribute']('name','D');
_0x30c9d5['querySelectorAll']('[name=d]')['length']&&_0x30a255['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x30c9d5['querySelectorAll'](':enabled')['length']&&_0x30a255['push'](':enabled',':disabled');
_0x8613cd['appendChild'](_0x30c9d5)['disabled']=!0x0;
0x2!==_0x30c9d5['querySelectorAll'](':disabled')['length']&&_0x30a255['push'](':enabled',':disabled');
_0x30c9d5['querySelectorAll']('*,:x');
_0x30a255['push'](',.*:');

})),(_0x2792ec['matchesSelector']=_0x2d762e['test'](_0x4de0fe=_0x8613cd['matches']||_0x8613cd['webkitMatchesSelector']||_0x8613cd['mozMatchesSelector']||_0x8613cd['oMatchesSelector']||_0x8613cd['msMatchesSelector']))&&_0x47a65c(function(_0x1dd24d){
_0x2792ec['disconnectedMatch']=_0x4de0fe['call'](_0x1dd24d,'*');
_0x4de0fe['call'](_0x1dd24d,'[s!=\x27\x27]:x');
_0x73db14['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x30a255=_0x30a255['length']&&RegExp(_0x30a255['join']('|')),_0x73db14=_0x73db14['length']&&RegExp(_0x73db14['join']('|')),_0x457688=_0x2d762e['test'](_0x8613cd['compareDocumentPosition']),_0x413377=_0x457688||_0x2d762e['test'](_0x8613cd['contains'])?function(_0x37d2b6,_0x52408a){
var _0x3ec9f6=0x9===_0x37d2b6['nodeType']?_0x37d2b6['documentElement']:_0x37d2b6,_0x546d6b=_0x52408a&&_0x52408a['parentNode'];
return _0x37d2b6===_0x546d6b||!(!_0x546d6b||0x1!==_0x546d6b['nodeType']||!(_0x3ec9f6['contains']?_0x3ec9f6['contains'](_0x546d6b):_0x37d2b6['compareDocumentPosition']&&0x10&_0x37d2b6['compareDocumentPosition'](_0x546d6b)));

}:function(_0x38717c,_0x509e84){
if(_0x509e84)for(;
_0x509e84=_0x509e84['parentNode'];
)if(_0x509e84===_0x38717c)return!0x0;
return!0x1;

},_0x36c93c=_0x457688?function(_0x367cf0,_0x3da570){
if(_0x367cf0===_0x3da570)return _0x341590=!0x0,0x0;
var _0x263b47=!_0x367cf0['compareDocumentPosition']-!_0x3da570['compareDocumentPosition'];
return _0x263b47?_0x263b47:(_0x263b47=(_0x367cf0['ownerDocument']||_0x367cf0)===(_0x3da570['ownerDocument']||_0x3da570)?_0x367cf0['compareDocumentPosition'](_0x3da570):0x1,0x1&_0x263b47||!_0x2792ec['sortDetached']&&_0x3da570['compareDocumentPosition'](_0x367cf0)===_0x263b47?_0x367cf0===_0x184223||_0x367cf0['ownerDocument']===_0x3656db&&_0x413377(_0x3656db,_0x367cf0)?-0x1:_0x3da570===_0x184223||_0x3da570['ownerDocument']===_0x3656db&&_0x413377(_0x3656db,_0x3da570)?0x1:_0x51f789?_0x491e2e(_0x51f789,_0x367cf0)-_0x491e2e(_0x51f789,_0x3da570):0x0:0x4&_0x263b47?-0x1:0x1);

}:function(_0x471317,_0x32b51c){
if(_0x471317===_0x32b51c)return _0x341590=!0x0,0x0;
var _0x98e7c1,_0x37b117=0x0;
_0x98e7c1=_0x471317['parentNode'];
var _0x18ca68=_0x32b51c['parentNode'],_0x2d6d32=[_0x471317],_0x2efcc6=[_0x32b51c];
if(!_0x98e7c1||!_0x18ca68)return _0x471317===_0x184223?-0x1:_0x32b51c===_0x184223?0x1:_0x98e7c1?-0x1:_0x18ca68?0x1:_0x51f789?_0x491e2e(_0x51f789,_0x471317)-_0x491e2e(_0x51f789,_0x32b51c):0x0;
if(_0x98e7c1===_0x18ca68)return _0x444894(_0x471317,_0x32b51c);
for(_0x98e7c1=_0x471317;
_0x98e7c1=_0x98e7c1['parentNode'];
)_0x2d6d32['unshift'](_0x98e7c1);
for(_0x98e7c1=_0x32b51c;
_0x98e7c1=_0x98e7c1['parentNode'];
)_0x2efcc6['unshift'](_0x98e7c1);
for(;
_0x2d6d32[_0x37b117]===_0x2efcc6[_0x37b117];
)_0x37b117++;
return _0x37b117?_0x444894(_0x2d6d32[_0x37b117],_0x2efcc6[_0x37b117]):_0x2d6d32[_0x37b117]===_0x3656db?-0x1:_0x2efcc6[_0x37b117]===_0x3656db?0x1:0x0;

},_0x184223):_0x184223;

};
_0x3d6f55['matches']=function(_0x4b9eb9,_0x3a2d00){
return _0x3d6f55(_0x4b9eb9,null,null,_0x3a2d00);

};
_0x3d6f55['matchesSelector']=function(_0x417a78,_0x1a620c){
if((_0x417a78['ownerDocument']||_0x417a78)!==_0x184223&&_0x518d5e(_0x417a78),_0x1a620c=_0x1a620c['replace'](_0x2cd3a4,'=\x27$1\x27]'),_0x2792ec['matchesSelector']&&_0x4450bf&&!_0x156da3[_0x1a620c+'\x20']&&(!_0x73db14||!_0x73db14['test'](_0x1a620c))&&(!_0x30a255||!_0x30a255['test'](_0x1a620c)))try{
var _0x2e9a80=_0x4de0fe['call'](_0x417a78,_0x1a620c);
if(_0x2e9a80||_0x2792ec['disconnectedMatch']||_0x417a78['document']&&0xb!==_0x417a78['document']['nodeType'])return _0x2e9a80;

}catch(_0x17e6f){

}return 0x0<_0x3d6f55(_0x1a620c,_0x184223,null,[_0x417a78])['length'];

};
_0x3d6f55['contains']=function(_0x3311b5,_0x4d8851){
return(_0x3311b5['ownerDocument']||_0x3311b5)!==_0x184223&&_0x518d5e(_0x3311b5),_0x413377(_0x3311b5,_0x4d8851);

};
_0x3d6f55['attr']=function(_0x5be300,_0x1c7327){
(_0x5be300['ownerDocument']||_0x5be300)!==_0x184223&&_0x518d5e(_0x5be300);
var _0x13af4e=_0x4095df['attrHandle'][_0x1c7327['toLowerCase']()],_0x13af4e=_0x13af4e&&_0xb9f10f['call'](_0x4095df['attrHandle'],_0x1c7327['toLowerCase']())?_0x13af4e(_0x5be300,_0x1c7327,!_0x4450bf):void 0x0;
return void 0x0!==_0x13af4e?_0x13af4e:_0x2792ec['attributes']||!_0x4450bf?_0x5be300['getAttribute'](_0x1c7327):(_0x13af4e=_0x5be300['getAttributeNode'](_0x1c7327))&&_0x13af4e['specified']?_0x13af4e['value']:null;

};
_0x3d6f55['escape']=function(_0x2c9721){
return(_0x2c9721+'')['replace'](_0x44c252,_0x5b03e3);

};
_0x3d6f55['error']=function(_0x2d24e0){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x2d24e0);

};
_0x3d6f55['uniqueSort']=function(_0xa56b02){
var _0x347fbb,_0x5c49b1=[],_0x25b472=0x0,_0x330a5f=0x0;
if(_0x341590=!_0x2792ec['detectDuplicates'],_0x51f789=!_0x2792ec['sortStable']&&_0xa56b02['slice'](0x0),_0xa56b02['sort'](_0x36c93c),_0x341590){
for(;
_0x347fbb=_0xa56b02[_0x330a5f++];
)_0x347fbb===_0xa56b02[_0x330a5f]&&(_0x25b472=_0x5c49b1['push'](_0x330a5f));
for(;
_0x25b472--;
)_0xa56b02['splice'](_0x5c49b1[_0x25b472],0x1);

}return _0x51f789=null,_0xa56b02;

};
_0x3b601d=_0x3d6f55['getText']=function(_0x43e3f0){
var _0xc086b1,_0x1d805e='',_0x19ae59=0x0;
if(_0xc086b1=_0x43e3f0['nodeType'])if(0x1===_0xc086b1||0x9===_0xc086b1||0xb===_0xc086b1){
if('string'==typeof _0x43e3f0['textContent'])return _0x43e3f0['textContent'];
for(_0x43e3f0=_0x43e3f0['firstChild'];
_0x43e3f0;
_0x43e3f0=_0x43e3f0['nextSibling'])_0x1d805e+=_0x3b601d(_0x43e3f0);

}else{
if(0x3===_0xc086b1||0x4===_0xc086b1)return _0x43e3f0['nodeValue'];

}else for(;
_0xc086b1=_0x43e3f0[_0x19ae59++];
)_0x1d805e+=_0x3b601d(_0xc086b1);
return _0x1d805e;

};
_0x4095df=_0x3d6f55['selectors']={
'cacheLength':0x32,'createPseudo':_0x1a62e0,'match':_0x4d872e,'attrHandle':{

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
'ATTR':function(_0x22cdea){
return _0x22cdea[0x1]=_0x22cdea[0x1]['replace'](_0x1877b1,_0x1021f8),_0x22cdea[0x3]=(_0x22cdea[0x3]||_0x22cdea[0x4]||_0x22cdea[0x5]||'')['replace'](_0x1877b1,_0x1021f8),'~='===_0x22cdea[0x2]&&(_0x22cdea[0x3]='\x20'+_0x22cdea[0x3]+'\x20'),_0x22cdea['slice'](0x0,0x4);

},'CHILD':function(_0x28226a){
return _0x28226a[0x1]=_0x28226a[0x1]['toLowerCase'](),'nth'===_0x28226a[0x1]['slice'](0x0,0x3)?(_0x28226a[0x3]||_0x3d6f55['error'](_0x28226a[0x0]),_0x28226a[0x4]=+(_0x28226a[0x4]?_0x28226a[0x5]+(_0x28226a[0x6]||0x1):0x2*('even'===_0x28226a[0x3]||'odd'===_0x28226a[0x3])),_0x28226a[0x5]=+(_0x28226a[0x7]+_0x28226a[0x8]||'odd'===_0x28226a[0x3])):_0x28226a[0x3]&&_0x3d6f55['error'](_0x28226a[0x0]),_0x28226a;

},'PSEUDO':function(_0x4250cc){
var _0x536155,_0x17a843=!_0x4250cc[0x6]&&_0x4250cc[0x2];
return _0x4d872e['CHILD']['test'](_0x4250cc[0x0])?null:(_0x4250cc[0x3]?_0x4250cc[0x2]=_0x4250cc[0x4]||_0x4250cc[0x5]||'':_0x17a843&&_0xb07655['test'](_0x17a843)&&(_0x536155=_0x4151f7(_0x17a843,!0x0))&&(_0x536155=_0x17a843['indexOf'](')',_0x17a843['length']-_0x536155)-_0x17a843['length'])&&(_0x4250cc[0x0]=_0x4250cc[0x0]['slice'](0x0,_0x536155),_0x4250cc[0x2]=_0x17a843['slice'](0x0,_0x536155)),_0x4250cc['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x246d29){
var _0x471df3=_0x246d29['replace'](_0x1877b1,_0x1021f8)['toLowerCase']();
return'*'===_0x246d29?function(){
return!0x0;

}:function(_0x3d117e){
return _0x3d117e['nodeName']&&_0x3d117e['nodeName']['toLowerCase']()===_0x471df3;

};

},'CLASS':function(_0x2616ef){
var _0x7081aa=_0x1913a9[_0x2616ef+'\x20'];
return _0x7081aa||(_0x7081aa=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x2616ef+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x1913a9(_0x2616ef,function(_0x594615){
return _0x7081aa['test']('string'==typeof _0x594615['className']&&_0x594615['className']||'undefined'!=typeof _0x594615['getAttribute']&&_0x594615['getAttribute']('class')||'');

});

},'ATTR':function(_0x5cac9f,_0x11bca0,_0x15ff2e){
return function(_0x389e0a){
_0x389e0a=_0x3d6f55['attr'](_0x389e0a,_0x5cac9f);
return null==_0x389e0a?'!='===_0x11bca0:!_0x11bca0||(_0x389e0a+='','='===_0x11bca0?_0x389e0a===_0x15ff2e:'!='===_0x11bca0?_0x389e0a!==_0x15ff2e:'^='===_0x11bca0?_0x15ff2e&&0x0===_0x389e0a['indexOf'](_0x15ff2e):'*='===_0x11bca0?_0x15ff2e&&-0x1<_0x389e0a['indexOf'](_0x15ff2e):'$='===_0x11bca0?_0x15ff2e&&_0x389e0a['slice'](-_0x15ff2e['length'])===_0x15ff2e:'~='===_0x11bca0?-0x1<('\x20'+_0x389e0a['replace'](_0x30f2b7,'\x20')+'\x20')['indexOf'](_0x15ff2e):'|='===_0x11bca0&&(_0x389e0a===_0x15ff2e||_0x389e0a['slice'](0x0,_0x15ff2e['length']+0x1)===_0x15ff2e+'-'));

};

},'CHILD':function(_0x2d73b2,_0x1fc0ee,_0x162f52,_0x299c2d,_0x599f6a){
var _0x5a55c4='nth'!==_0x2d73b2['slice'](0x0,0x3),_0x95ca1b='last'!==_0x2d73b2['slice'](-0x4),_0x23958a='of-type'===_0x1fc0ee;
return 0x1===_0x299c2d&&0x0===_0x599f6a?function(_0x1d9853){
return!!_0x1d9853['parentNode'];

}:function(_0x88e4ad,_0x4377c7,_0x5a2591){
var _0x947774,_0x575f63,_0x2fd6d7,_0x39274e,_0x19083b,_0x3d086f;
_0x4377c7=_0x5a55c4!==_0x95ca1b?'nextSibling':'previousSibling';
var _0x4cfc80=_0x88e4ad['parentNode'],_0x1eca20=_0x23958a&&_0x88e4ad['nodeName']['toLowerCase']();
_0x5a2591=!_0x5a2591&&!_0x23958a;
var _0x4a1c42=!0x1;
if(_0x4cfc80){
if(_0x5a55c4){
for(;
_0x4377c7;
){
for(_0x39274e=_0x88e4ad;
_0x39274e=_0x39274e[_0x4377c7];
)if(_0x23958a?_0x39274e['nodeName']['toLowerCase']()===_0x1eca20:0x1===_0x39274e['nodeType'])return!0x1;
_0x3d086f=_0x4377c7='only'===_0x2d73b2&&!_0x3d086f&&'nextSibling';

}return!0x0;

}if(_0x3d086f=[_0x95ca1b?_0x4cfc80['firstChild']:_0x4cfc80['lastChild']],_0x95ca1b&&_0x5a2591){
_0x39274e=_0x4cfc80;
_0x2fd6d7=_0x39274e[_0x4403d7]||(_0x39274e[_0x4403d7]={

});
_0x575f63=_0x2fd6d7[_0x39274e['uniqueID']]||(_0x2fd6d7[_0x39274e['uniqueID']]={

});
_0x947774=_0x575f63[_0x2d73b2]||[];
_0x4a1c42=(_0x19083b=_0x947774[0x0]===_0x5a1422&&_0x947774[0x1])&&_0x947774[0x2];
for(_0x39274e=_0x19083b&&_0x4cfc80['childNodes'][_0x19083b];
_0x39274e=++_0x19083b&&_0x39274e&&_0x39274e[_0x4377c7]||(_0x4a1c42=_0x19083b=0x0)||_0x3d086f['pop']();
)if(0x1===_0x39274e['nodeType']&&++_0x4a1c42&&_0x39274e===_0x88e4ad){
_0x575f63[_0x2d73b2]=[_0x5a1422,_0x19083b,_0x4a1c42];
break;

}
}else if(_0x5a2591&&(_0x39274e=_0x88e4ad,_0x2fd6d7=_0x39274e[_0x4403d7]||(_0x39274e[_0x4403d7]={

}),_0x575f63=_0x2fd6d7[_0x39274e['uniqueID']]||(_0x2fd6d7[_0x39274e['uniqueID']]={

}),_0x947774=_0x575f63[_0x2d73b2]||[],_0x19083b=_0x947774[0x0]===_0x5a1422&&_0x947774[0x1],_0x4a1c42=_0x19083b),!0x1===_0x4a1c42)for(;
(_0x39274e=++_0x19083b&&_0x39274e&&_0x39274e[_0x4377c7]||(_0x4a1c42=_0x19083b=0x0)||_0x3d086f['pop']())&&(!(_0x23958a?_0x39274e['nodeName']['toLowerCase']()===_0x1eca20:0x1===_0x39274e['nodeType'])||!++_0x4a1c42||!(_0x5a2591&&(_0x2fd6d7=_0x39274e[_0x4403d7]||(_0x39274e[_0x4403d7]={

}),_0x575f63=_0x2fd6d7[_0x39274e['uniqueID']]||(_0x2fd6d7[_0x39274e['uniqueID']]={

}),_0x575f63[_0x2d73b2]=[_0x5a1422,_0x4a1c42]),_0x39274e===_0x88e4ad));
);
return _0x4a1c42-=_0x599f6a,_0x4a1c42===_0x299c2d||0x0===_0x4a1c42%_0x299c2d&&0x0<=_0x4a1c42/_0x299c2d;

}
};

},'PSEUDO':function(_0x4ec95e,_0x321f68){
var _0x3a79a9,_0x396569=_0x4095df['pseudos'][_0x4ec95e]||_0x4095df['setFilters'][_0x4ec95e['toLowerCase']()]||_0x3d6f55['error']('unsupported\x20pseudo:\x20'+_0x4ec95e);
return _0x396569[_0x4403d7]?_0x396569(_0x321f68):0x1<_0x396569['length']?(_0x3a79a9=[_0x4ec95e,_0x4ec95e,'',_0x321f68],_0x4095df['setFilters']['hasOwnProperty'](_0x4ec95e['toLowerCase']())?_0x1a62e0(function(_0x264f90,_0xb535c1){
for(var _0x5812ad,_0x296274=_0x396569(_0x264f90,_0x321f68),_0x3f2689=_0x296274['length'];
_0x3f2689--;
)_0x5812ad=_0x491e2e(_0x264f90,_0x296274[_0x3f2689]),_0x264f90[_0x5812ad]=!(_0xb535c1[_0x5812ad]=_0x296274[_0x3f2689]);

}):function(_0x4d9671){
return _0x396569(_0x4d9671,0x0,_0x3a79a9);

}):_0x396569;

}
},'pseudos':{
'not':_0x1a62e0(function(_0x127fe1){
var _0x412a5a=[],_0x37470e=[],_0x2b30ba=_0x3e0db2(_0x127fe1['replace'](_0x1b40ed,'$1'));
return _0x2b30ba[_0x4403d7]?_0x1a62e0(function(_0x3aca95,_0x3eee08,_0x2cbdb1,_0x1f2043){
var _0x5b357f;
_0x2cbdb1=_0x2b30ba(_0x3aca95,null,_0x1f2043,[]);
for(_0x1f2043=_0x3aca95['length'];
_0x1f2043--;
)(_0x5b357f=_0x2cbdb1[_0x1f2043])&&(_0x3aca95[_0x1f2043]=!(_0x3eee08[_0x1f2043]=_0x5b357f));

}):function(_0x31a208,_0xf3a2c,_0x17d5fc){
return _0x412a5a[0x0]=_0x31a208,_0x2b30ba(_0x412a5a,null,_0x17d5fc,_0x37470e),_0x412a5a[0x0]=null,!_0x37470e['pop']();

};

}),'has':_0x1a62e0(function(_0x5bc958){
return function(_0x417672){
return 0x0<_0x3d6f55(_0x5bc958,_0x417672)['length'];

};

}),'contains':_0x1a62e0(function(_0x28de01){
return _0x28de01=_0x28de01['replace'](_0x1877b1,_0x1021f8),function(_0x59025d){
return-0x1<(_0x59025d['textContent']||_0x59025d['innerText']||_0x3b601d(_0x59025d))['indexOf'](_0x28de01);

};

}),'lang':_0x1a62e0(function(_0x13ae79){
return _0x15cbeb['test'](_0x13ae79||'')||_0x3d6f55['error']('unsupported\x20lang:\x20'+_0x13ae79),_0x13ae79=_0x13ae79['replace'](_0x1877b1,_0x1021f8)['toLowerCase'](),function(_0x5ee24f){
var _0x525faf;
do if(_0x525faf=_0x4450bf?_0x5ee24f['lang']:_0x5ee24f['getAttribute']('xml:lang')||_0x5ee24f['getAttribute']('lang'))return _0x525faf=_0x525faf['toLowerCase'](),_0x525faf===_0x13ae79||0x0===_0x525faf['indexOf'](_0x13ae79+'-');
while((_0x5ee24f=_0x5ee24f['parentNode'])&&0x1===_0x5ee24f['nodeType']);
return!0x1;

};

}),'target':function(_0x631cc4){
var _0x57c7a=_0x2c780e['location']&&_0x2c780e['location']['hash'];
return _0x57c7a&&_0x57c7a['slice'](0x1)===_0x631cc4['id'];

},'root':function(_0x161f88){
return _0x161f88===_0x8613cd;

},'focus':function(_0x5360be){
return _0x5360be===_0x184223['activeElement']&&(!_0x184223['hasFocus']||_0x184223['hasFocus']())&&!(!_0x5360be['type']&&!_0x5360be['href']&&!~_0x5360be['tabIndex']);

},'enabled':_0x3f7c71(!0x1),'disabled':_0x3f7c71(!0x0),'checked':function(_0x2fa3a9){
var _0x43e58b=_0x2fa3a9['nodeName']['toLowerCase']();
return'input'===_0x43e58b&&!!_0x2fa3a9['checked']||'option'===_0x43e58b&&!!_0x2fa3a9['selected'];

},'selected':function(_0x245767){
return _0x245767['parentNode']&&_0x245767['parentNode']['selectedIndex'],!0x0===_0x245767['selected'];

},'empty':function(_0x2a6792){
for(_0x2a6792=_0x2a6792['firstChild'];
_0x2a6792;
_0x2a6792=_0x2a6792['nextSibling'])if(0x6>_0x2a6792['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x34cf38){
return!_0x4095df['pseudos']['empty'](_0x34cf38);

},'header':function(_0x39a484){
return _0x2fa78f['test'](_0x39a484['nodeName']);

},'input':function(_0x17bce9){
return _0x3b697c['test'](_0x17bce9['nodeName']);

},'button':function(_0x27be09){
var _0x2f59d0=_0x27be09['nodeName']['toLowerCase']();
return'input'===_0x2f59d0&&'button'===_0x27be09['type']||'button'===_0x2f59d0;

},'text':function(_0x721846){
var _0x480e68;
return'input'===_0x721846['nodeName']['toLowerCase']()&&'text'===_0x721846['type']&&(null==(_0x480e68=_0x721846['getAttribute']('type'))||'text'===_0x480e68['toLowerCase']());

},'first':_0x5321d5(function(){
return[0x0];

}),'last':_0x5321d5(function(_0xc4f972,_0x37ce2b){
return[_0x37ce2b-0x1];

}),'eq':_0x5321d5(function(_0x9190c1,_0x376500,_0x54990a){
return[0x0>_0x54990a?_0x54990a+_0x376500:_0x54990a];

}),'even':_0x5321d5(function(_0x45a5c2,_0x353deb){
for(var _0x30c32c=0x0;
_0x30c32c<_0x353deb;
_0x30c32c+=0x2)_0x45a5c2['push'](_0x30c32c);
return _0x45a5c2;

}),'odd':_0x5321d5(function(_0x50c653,_0xaab624){
for(var _0x38349b=0x1;
_0x38349b<_0xaab624;
_0x38349b+=0x2)_0x50c653['push'](_0x38349b);
return _0x50c653;

}),'lt':_0x5321d5(function(_0x4cb003,_0x38146e,_0x51f6c8){
for(_0x38146e=0x0>_0x51f6c8?_0x51f6c8+_0x38146e:_0x51f6c8;
0x0<=--_0x38146e;
)_0x4cb003['push'](_0x38146e);
return _0x4cb003;

}),'gt':_0x5321d5(function(_0x41a74c,_0x417e09,_0x14a6e0){
for(_0x14a6e0=0x0>_0x14a6e0?_0x14a6e0+_0x417e09:_0x14a6e0;
++_0x14a6e0<_0x417e09;
)_0x41a74c['push'](_0x14a6e0);
return _0x41a74c;

})
}
};
_0x4095df['pseudos']['nth']=_0x4095df['pseudos']['eq'];
for(_0x56a384 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x4095df['pseudos'][_0x56a384]=_0xf13796(_0x56a384);
for(_0x56a384 in{
'submit':!0x0,'reset':!0x0
})_0x4095df['pseudos'][_0x56a384]=_0x3b910b(_0x56a384);
_0x3686ee['prototype']=_0x4095df['filters']=_0x4095df['pseudos'];
_0x4095df['setFilters']=new _0x3686ee();
_0x4151f7=_0x3d6f55['tokenize']=function(_0x2d6242,_0x3aa771){
var _0x284429,_0x556df6,_0x1c59ea,_0xb1531f,_0x26861d,_0x5986e8,_0x179f3f;
if(_0x26861d=_0x1cf7bb[_0x2d6242+'\x20'])return _0x3aa771?0x0:_0x26861d['slice'](0x0);
_0x26861d=_0x2d6242;
_0x5986e8=[];
for(_0x179f3f=_0x4095df['preFilter'];
_0x26861d;
){
_0x284429&&!(_0x556df6=_0x16688a['exec'](_0x26861d))||(_0x556df6&&(_0x26861d=_0x26861d['slice'](_0x556df6[0x0]['length'])||_0x26861d),_0x5986e8['push'](_0x1c59ea=[]));
_0x284429=!0x1;
(_0x556df6=_0x1a255f['exec'](_0x26861d))&&(_0x284429=_0x556df6['shift'](),_0x1c59ea['push']({
'value':_0x284429,'type':_0x556df6[0x0]['replace'](_0x1b40ed,'\x20')
}),_0x26861d=_0x26861d['slice'](_0x284429['length']));
for(_0xb1531f in _0x4095df['filter'])!(_0x556df6=_0x4d872e[_0xb1531f]['exec'](_0x26861d))||_0x179f3f[_0xb1531f]&&!(_0x556df6=_0x179f3f[_0xb1531f](_0x556df6))||(_0x284429=_0x556df6['shift'](),_0x1c59ea['push']({
'value':_0x284429,'type':_0xb1531f,'matches':_0x556df6
}),_0x26861d=_0x26861d['slice'](_0x284429['length']));
if(!_0x284429)break;

}return _0x3aa771?_0x26861d['length']:_0x26861d?_0x3d6f55['error'](_0x2d6242):_0x1cf7bb(_0x2d6242,_0x5986e8)['slice'](0x0);

};
_0xc010fd=(_0x3e0db2=_0x3d6f55['compile']=function(_0x30afdd,_0x107f09){
var _0x1bf6e5,_0x3c5a98=[],_0x169666=[],_0x4942e1=_0x156da3[_0x30afdd+'\x20'];
if(!_0x4942e1){
_0x107f09||(_0x107f09=_0x4151f7(_0x30afdd));
for(_0x1bf6e5=_0x107f09['length'];
_0x1bf6e5--;
)_0x4942e1=_0x51c4b7(_0x107f09[_0x1bf6e5]),_0x4942e1[_0x4403d7]?_0x3c5a98['push'](_0x4942e1):_0x169666['push'](_0x4942e1);
_0x1bf6e5=_0x156da3;
var _0x564af7=0x0<_0x3c5a98['length'],_0x2f3da2=0x0<_0x169666['length'],_0x4942e1=function(_0x297ab7,_0x43d2e1,_0x436bc2,_0x5ec709,_0x21beae){
var _0x2b68bc,_0x7a6d4d,_0x24a59c,_0x8ddc11=0x0,_0x4b3848='0',_0x2ea535=_0x297ab7&&[],_0x3fe0a3=[],_0xe7aa05=_0x99e6ca,_0x4fd930=_0x297ab7||_0x2f3da2&&_0x4095df['find']['TAG']('*',_0x21beae),_0x54d611=_0x5a1422+=null==_0xe7aa05?0x1:Math['random']()||0.1,_0x4947ce=_0x4fd930['length'];
for(_0x21beae&&(_0x99e6ca=_0x43d2e1===_0x184223||_0x43d2e1||_0x21beae);
_0x4b3848!==_0x4947ce&&null!=(_0x2b68bc=_0x4fd930[_0x4b3848]);
_0x4b3848++){
if(_0x2f3da2&&_0x2b68bc){
_0x7a6d4d=0x0;
for(_0x43d2e1||_0x2b68bc['ownerDocument']===_0x184223||(_0x518d5e(_0x2b68bc),_0x436bc2=!_0x4450bf);
_0x24a59c=_0x169666[_0x7a6d4d++];
)if(_0x24a59c(_0x2b68bc,_0x43d2e1||_0x184223,_0x436bc2)){
_0x5ec709['push'](_0x2b68bc);
break;

}_0x21beae&&(_0x5a1422=_0x54d611);

}_0x564af7&&((_0x2b68bc=!_0x24a59c&&_0x2b68bc)&&_0x8ddc11--,_0x297ab7&&_0x2ea535['push'](_0x2b68bc));

}if(_0x8ddc11+=_0x4b3848,_0x564af7&&_0x4b3848!==_0x8ddc11){
for(_0x7a6d4d=0x0;
_0x24a59c=_0x3c5a98[_0x7a6d4d++];
)_0x24a59c(_0x2ea535,_0x3fe0a3,_0x43d2e1,_0x436bc2);
if(_0x297ab7){
if(0x0<_0x8ddc11)for(;
_0x4b3848--;
)_0x2ea535[_0x4b3848]||_0x3fe0a3[_0x4b3848]||(_0x3fe0a3[_0x4b3848]=_0x5a0650['call'](_0x5ec709));
_0x3fe0a3=_0x52f2e9(_0x3fe0a3);

}_0xaa771['apply'](_0x5ec709,_0x3fe0a3);
_0x21beae&&!_0x297ab7&&0x0<_0x3fe0a3['length']&&0x1<_0x8ddc11+_0x3c5a98['length']&&_0x3d6f55['uniqueSort'](_0x5ec709);

}return _0x21beae&&(_0x5a1422=_0x54d611,_0x99e6ca=_0xe7aa05),_0x2ea535;

},_0x4942e1=_0x564af7?_0x1a62e0(_0x4942e1):_0x4942e1,_0x4942e1=_0x1bf6e5(_0x30afdd,_0x4942e1);
_0x4942e1['selector']=_0x30afdd;

}return _0x4942e1;

},_0x4d7015=_0x3d6f55['select']=function(_0x2201f8,_0x4cbf3a,_0x2bab30,_0xd57db){
var _0x5645aa,_0x348e36,_0x24cd65,_0x4d93e9,_0x51291d,_0x3b4cec='function'==typeof _0x2201f8&&_0x2201f8,_0x1e7ff9=!_0xd57db&&_0x4151f7(_0x2201f8=_0x3b4cec['selector']||_0x2201f8);
if(_0x2bab30=_0x2bab30||[],0x1===_0x1e7ff9['length']){
if(_0x348e36=_0x1e7ff9[0x0]=_0x1e7ff9[0x0]['slice'](0x0),0x2<_0x348e36['length']&&'ID'===(_0x24cd65=_0x348e36[0x0])['type']&&0x9===_0x4cbf3a['nodeType']&&_0x4450bf&&_0x4095df['relative'][_0x348e36[0x1]['type']]){
if(_0x4cbf3a=(_0x4095df['find']['ID'](_0x24cd65['matches'][0x0]['replace'](_0x1877b1,_0x1021f8),_0x4cbf3a)||[])[0x0],!_0x4cbf3a)return _0x2bab30;
_0x3b4cec&&(_0x4cbf3a=_0x4cbf3a['parentNode']);
_0x2201f8=_0x2201f8['slice'](_0x348e36['shift']()['value']['length']);

}for(_0x5645aa=_0x4d872e['needsContext']['test'](_0x2201f8)?0x0:_0x348e36['length'];
_0x5645aa--&&!(_0x24cd65=_0x348e36[_0x5645aa],_0x4095df['relative'][_0x4d93e9=_0x24cd65['type']]);
)if((_0x51291d=_0x4095df['find'][_0x4d93e9])&&(_0xd57db=_0x51291d(_0x24cd65['matches'][0x0]['replace'](_0x1877b1,_0x1021f8),_0x148304['test'](_0x348e36[0x0]['type'])&&_0x94f058(_0x4cbf3a['parentNode'])||_0x4cbf3a))){
if(_0x348e36['splice'](_0x5645aa,0x1),_0x2201f8=_0xd57db['length']&&_0x54abf0(_0x348e36),!_0x2201f8)return _0xaa771['apply'](_0x2bab30,_0xd57db),_0x2bab30;
break;

}
}return(_0x3b4cec||_0x3e0db2(_0x2201f8,_0x1e7ff9))(_0xd57db,_0x4cbf3a,!_0x4450bf,_0x2bab30,!_0x4cbf3a||_0x148304['test'](_0x2201f8)&&_0x94f058(_0x4cbf3a['parentNode'])||_0x4cbf3a),_0x2bab30;

},_0x2792ec['sortStable']=_0x4403d7['split']('')['sort'](_0x36c93c)['join']('')===_0x4403d7,_0x2792ec['detectDuplicates']=!!_0x341590,_0x518d5e(),_0x2792ec['sortDetached']=_0x47a65c(function(_0xc21227){
return 0x1&_0xc21227['compareDocumentPosition'](_0x184223['createElement']('fieldset'));

}),_0x47a65c(function(_0x16deb5){
return _0x16deb5['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x16deb5['firstChild']['getAttribute']('href');

})||_0x5e97ef('type|href|height|width',function(_0x6b0872,_0x3b0876,_0x2730ff){
if(!_0x2730ff)return _0x6b0872['getAttribute'](_0x3b0876,'type'===_0x3b0876['toLowerCase']()?0x1:0x2);

}),_0x2792ec['attributes']&&_0x47a65c(function(_0x37e925){
return _0x37e925['innerHTML']='<input/>',_0x37e925['firstChild']['setAttribute']('value',''),''===_0x37e925['firstChild']['getAttribute']('value');

})||_0x5e97ef('value',function(_0x60ec0c,_0x590419,_0x55e9d1){
if(!_0x55e9d1&&'input'===_0x60ec0c['nodeName']['toLowerCase']())return _0x60ec0c['defaultValue'];

}),_0x47a65c(function(_0x4e49a6){
return null==_0x4e49a6['getAttribute']('disabled');

})||_0x5e97ef('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x11574a,_0x3041da,_0x46c326){
var _0x3f6aa2;
if(!_0x46c326)return!0x0===_0x11574a[_0x3041da]?_0x3041da['toLowerCase']():(_0x3f6aa2=_0x11574a['getAttributeNode'](_0x3041da))&&_0x3f6aa2['specified']?_0x3f6aa2['value']:null;

}),_0x3d6f55);
_0xee4e97['find']=_0xc010fd;
_0xee4e97['expr']=_0xc010fd['selectors'];
_0xee4e97['expr'][':']=_0xee4e97['expr']['pseudos'];
_0xee4e97['uniqueSort']=_0xee4e97['unique']=_0xc010fd['uniqueSort'];
_0xee4e97['text']=_0xc010fd['getText'];
_0xee4e97['isXMLDoc']=_0xc010fd['isXML'];
_0xee4e97['contains']=_0xc010fd['contains'];
_0xee4e97['escapeSelector']=_0xc010fd['escape'];
var _0x47d07b=function(_0x288f13,_0x48ab09,_0x1930b6){
for(var _0x5018d1=[],_0x4db912=void 0x0!==_0x1930b6;
(_0x288f13=_0x288f13[_0x48ab09])&&0x9!==_0x288f13['nodeType'];
)if(0x1===_0x288f13['nodeType']){
if(_0x4db912&&_0xee4e97(_0x288f13)['is'](_0x1930b6))break;
_0x5018d1['push'](_0x288f13);

}return _0x5018d1;

},_0x607a68=function(_0x758da6,_0xc6e1d8){
for(var _0x4848bb=[];
_0x758da6;
_0x758da6=_0x758da6['nextSibling'])0x1===_0x758da6['nodeType']&&_0x758da6!==_0xc6e1d8&&_0x4848bb['push'](_0x758da6);
return _0x4848bb;

},_0x5473c2=_0xee4e97['expr']['match']['needsContext'],_0x56ff09=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x21c0a9=/^.[^:#\[\.,]*$/;
_0xee4e97['filter']=function(_0x5447fc,_0x4bbba6,_0x647a16){
var _0x38c14e=_0x4bbba6[0x0];
return _0x647a16&&(_0x5447fc=':not('+_0x5447fc+')'),0x1===_0x4bbba6['length']&&0x1===_0x38c14e['nodeType']?_0xee4e97['find']['matchesSelector'](_0x38c14e,_0x5447fc)?[_0x38c14e]:[]:_0xee4e97['find']['matches'](_0x5447fc,_0xee4e97['grep'](_0x4bbba6,function(_0x48d0e4){
return 0x1===_0x48d0e4['nodeType'];

}));

};
_0xee4e97['fn']['extend']({
'find':function(_0x1b4676){
var _0x3145c8,_0x47c58b,_0x32347e=this['length'],_0x1fab5a=this;
if('string'!=typeof _0x1b4676)return this['pushStack'](_0xee4e97(_0x1b4676)['filter'](function(){
for(_0x3145c8=0x0;
_0x3145c8<_0x32347e;
_0x3145c8++)if(_0xee4e97['contains'](_0x1fab5a[_0x3145c8],this))return!0x0;

}));
_0x47c58b=this['pushStack']([]);
for(_0x3145c8=0x0;
_0x3145c8<_0x32347e;
_0x3145c8++)_0xee4e97['find'](_0x1b4676,_0x1fab5a[_0x3145c8],_0x47c58b);
return 0x1<_0x32347e?_0xee4e97['uniqueSort'](_0x47c58b):_0x47c58b;

},'filter':function(_0x57db96){
return this['pushStack'](_0x2c66d6(this,_0x57db96||[],!0x1));

},'not':function(_0x5d3e4b){
return this['pushStack'](_0x2c66d6(this,_0x5d3e4b||[],!0x0));

},'is':function(_0x4fdf92){
return!!_0x2c66d6(this,'string'==typeof _0x4fdf92&&_0x5473c2['test'](_0x4fdf92)?_0xee4e97(_0x4fdf92):_0x4fdf92||[],!0x1)['length'];

}
});
var _0xc80bb7,_0x11af5c=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0xee4e97['fn']['init']=function(_0x1cf875,_0x3e3fed,_0x5a878c){
var _0x595607,_0x23c68e;
if(!_0x1cf875)return this;
if(_0x5a878c=_0x5a878c||_0xc80bb7,'string'==typeof _0x1cf875){
if(_0x595607='<'===_0x1cf875[0x0]&&'>'===_0x1cf875[_0x1cf875['length']-0x1]&&0x3<=_0x1cf875['length']?[null,_0x1cf875,null]:_0x11af5c['exec'](_0x1cf875),!_0x595607||!_0x595607[0x1]&&_0x3e3fed)return!_0x3e3fed||_0x3e3fed['jquery']?(_0x3e3fed||_0x5a878c)['find'](_0x1cf875):this['constructor'](_0x3e3fed)['find'](_0x1cf875);
if(_0x595607[0x1]){
if(_0x3e3fed=_0x3e3fed instanceof _0xee4e97?_0x3e3fed[0x0]:_0x3e3fed,_0xee4e97['merge'](this,_0xee4e97['parseHTML'](_0x595607[0x1],_0x3e3fed&&_0x3e3fed['nodeType']?_0x3e3fed['ownerDocument']||_0x3e3fed:_0x13c32f,!0x0)),_0x56ff09['test'](_0x595607[0x1])&&_0xee4e97['isPlainObject'](_0x3e3fed))for(_0x595607 in _0x3e3fed)_0xee4e97['isFunction'](this[_0x595607])?this[_0x595607](_0x3e3fed[_0x595607]):this['attr'](_0x595607,_0x3e3fed[_0x595607]);
return this;

}return _0x23c68e=_0x13c32f['getElementById'](_0x595607[0x2]),_0x23c68e&&(this[0x0]=_0x23c68e,this['length']=0x1),this;

}return _0x1cf875['nodeType']?(this[0x0]=_0x1cf875,this['length']=0x1,this):_0xee4e97['isFunction'](_0x1cf875)?void 0x0!==_0x5a878c['ready']?_0x5a878c['ready'](_0x1cf875):_0x1cf875(_0xee4e97):_0xee4e97['makeArray'](_0x1cf875,this);

})['prototype']=_0xee4e97['fn'];
_0xc80bb7=_0xee4e97(_0x13c32f);
var _0x5eb0f5=/^(?:parents|prev(?:Until|All))/,_0x417c58={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0xee4e97['fn']['extend']({
'has':function(_0x1042d6){
var _0x27087c=_0xee4e97(_0x1042d6,this),_0x36eb53=_0x27087c['length'];
return this['filter'](function(){
for(var _0x1a0ee5=0x0;
_0x1a0ee5<_0x36eb53;
_0x1a0ee5++)if(_0xee4e97['contains'](this,_0x27087c[_0x1a0ee5]))return!0x0;

});

},'closest':function(_0xd7c906,_0x2c0533){
var _0x3eea34,_0x2e505c=0x0,_0x1b7f2c=this['length'],_0x3cc759=[],_0x4944b6='string'!=typeof _0xd7c906&&_0xee4e97(_0xd7c906);
if(!_0x5473c2['test'](_0xd7c906))for(;
_0x2e505c<_0x1b7f2c;
_0x2e505c++)for(_0x3eea34=this[_0x2e505c];
_0x3eea34&&_0x3eea34!==_0x2c0533;
_0x3eea34=_0x3eea34['parentNode'])if(0xb>_0x3eea34['nodeType']&&(_0x4944b6?-0x1<_0x4944b6['index'](_0x3eea34):0x1===_0x3eea34['nodeType']&&_0xee4e97['find']['matchesSelector'](_0x3eea34,_0xd7c906))){
_0x3cc759['push'](_0x3eea34);
break;

}return this['pushStack'](0x1<_0x3cc759['length']?_0xee4e97['uniqueSort'](_0x3cc759):_0x3cc759);

},'index':function(_0xbdc45d){
return _0xbdc45d?'string'==typeof _0xbdc45d?_0x3c3df5['call'](_0xee4e97(_0xbdc45d),this[0x0]):_0x3c3df5['call'](this,_0xbdc45d['jquery']?_0xbdc45d[0x0]:_0xbdc45d):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x58f01f,_0x57fe53){
return this['pushStack'](_0xee4e97['uniqueSort'](_0xee4e97['merge'](this['get'](),_0xee4e97(_0x58f01f,_0x57fe53))));

},'addBack':function(_0x139ce4){
return this['add'](null==_0x139ce4?this['prevObject']:this['prevObject']['filter'](_0x139ce4));

}
});
_0xee4e97['each']({
'parent':function(_0x25fda4){
return(_0x25fda4=_0x25fda4['parentNode'])&&0xb!==_0x25fda4['nodeType']?_0x25fda4:null;

},'parents':function(_0x54c59a){
return _0x47d07b(_0x54c59a,'parentNode');

},'parentsUntil':function(_0x5726a7,_0x2d03b1,_0x254be3){
return _0x47d07b(_0x5726a7,'parentNode',_0x254be3);

},'next':function(_0x1a3034){
return _0x4e4fb5(_0x1a3034,'nextSibling');

},'prev':function(_0x44e5bd){
return _0x4e4fb5(_0x44e5bd,'previousSibling');

},'nextAll':function(_0x53b4bd){
return _0x47d07b(_0x53b4bd,'nextSibling');

},'prevAll':function(_0x58e8b6){
return _0x47d07b(_0x58e8b6,'previousSibling');

},'nextUntil':function(_0x3e5ea0,_0x16be9f,_0x9bb165){
return _0x47d07b(_0x3e5ea0,'nextSibling',_0x9bb165);

},'prevUntil':function(_0xbb13b3,_0x39910c,_0x5de66a){
return _0x47d07b(_0xbb13b3,'previousSibling',_0x5de66a);

},'siblings':function(_0x5922ad){
return _0x607a68((_0x5922ad['parentNode']||{

})['firstChild'],_0x5922ad);

},'children':function(_0x5774c8){
return _0x607a68(_0x5774c8['firstChild']);

},'contents':function(_0x5e1341){
return _0x17f511(_0x5e1341,'iframe')?_0x5e1341['contentDocument']:(_0x17f511(_0x5e1341,'template')&&(_0x5e1341=_0x5e1341['content']||_0x5e1341),_0xee4e97['merge']([],_0x5e1341['childNodes']));

}
},function(_0x3b8847,_0x387c77){
_0xee4e97['fn'][_0x3b8847]=function(_0xce18ba,_0x4d379b){
var _0x6bbd9e=_0xee4e97['map'](this,_0x387c77,_0xce18ba);
return'Until'!==_0x3b8847['slice'](-0x5)&&(_0x4d379b=_0xce18ba),_0x4d379b&&'string'==typeof _0x4d379b&&(_0x6bbd9e=_0xee4e97['filter'](_0x4d379b,_0x6bbd9e)),0x1<this['length']&&(_0x417c58[_0x3b8847]||_0xee4e97['uniqueSort'](_0x6bbd9e),_0x5eb0f5['test'](_0x3b8847)&&_0x6bbd9e['reverse']()),this['pushStack'](_0x6bbd9e);

};

});
var _0x1af325=/[^\x20\t\r\n\f]+/g;
_0xee4e97['Callbacks']=function(_0x3d144e){
var _0x463445;
if('string'==typeof _0x3d144e){
var _0xb7c314={

};
_0x463445=(_0xee4e97['each'](_0x3d144e['match'](_0x1af325)||[],function(_0x191c80,_0xd52b6d){
_0xb7c314[_0xd52b6d]=!0x0;

}),_0xb7c314);

}else _0x463445=_0xee4e97['extend']({

},_0x3d144e);
_0x3d144e=_0x463445;
var _0x31f6f0,_0x2875e6,_0xd7f2af,_0x2bb552,_0x3d74c4=[],_0x504044=[],_0x155bc3=-0x1,_0x76b58e=function(){
_0x2bb552=_0x2bb552||_0x3d144e['once'];
for(_0xd7f2af=_0x31f6f0=!0x0;
_0x504044['length'];
_0x155bc3=-0x1)for(_0x2875e6=_0x504044['shift']();
++_0x155bc3<_0x3d74c4['length'];
)!0x1===_0x3d74c4[_0x155bc3]['apply'](_0x2875e6[0x0],_0x2875e6[0x1])&&_0x3d144e['stopOnFalse']&&(_0x155bc3=_0x3d74c4['length'],_0x2875e6=!0x1);
_0x3d144e['memory']||(_0x2875e6=!0x1);
_0x31f6f0=!0x1;
_0x2bb552&&(_0x3d74c4=_0x2875e6?[]:'');

},_0x1adc93={
'add':function(){
return _0x3d74c4&&(_0x2875e6&&!_0x31f6f0&&(_0x155bc3=_0x3d74c4['length']-0x1,_0x504044['push'](_0x2875e6)),function _0x1e6c44(_0x38767c){
_0xee4e97['each'](_0x38767c,function(_0x54a2a1,_0x497305){
_0xee4e97['isFunction'](_0x497305)?_0x3d144e['unique']&&_0x1adc93['has'](_0x497305)||_0x3d74c4['push'](_0x497305):_0x497305&&_0x497305['length']&&'string'!==_0xee4e97['type'](_0x497305)&&_0x1e6c44(_0x497305);

});

}(arguments),_0x2875e6&&!_0x31f6f0&&_0x76b58e()),this;

},'remove':function(){
return _0xee4e97['each'](arguments,function(_0x2388ba,_0x4ff9fe){
for(var _0x188ad8;
-0x1<(_0x188ad8=_0xee4e97['inArray'](_0x4ff9fe,_0x3d74c4,_0x188ad8));
)_0x3d74c4['splice'](_0x188ad8,0x1),_0x188ad8<=_0x155bc3&&_0x155bc3--;

}),this;

},'has':function(_0x67cc54){
return _0x67cc54?-0x1<_0xee4e97['inArray'](_0x67cc54,_0x3d74c4):0x0<_0x3d74c4['length'];

},'empty':function(){
return _0x3d74c4&&(_0x3d74c4=[]),this;

},'disable':function(){
return _0x2bb552=_0x504044=[],_0x3d74c4=_0x2875e6='',this;

},'disabled':function(){
return!_0x3d74c4;

},'lock':function(){
return _0x2bb552=_0x504044=[],_0x2875e6||_0x31f6f0||(_0x3d74c4=_0x2875e6=''),this;

},'locked':function(){
return!!_0x2bb552;

},'fireWith':function(_0x31a699,_0x1e2d47){
return _0x2bb552||(_0x1e2d47=_0x1e2d47||[],_0x1e2d47=[_0x31a699,_0x1e2d47['slice']?_0x1e2d47['slice']():_0x1e2d47],_0x504044['push'](_0x1e2d47),_0x31f6f0||_0x76b58e()),this;

},'fire':function(){
return _0x1adc93['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0xd7f2af;

}
};
return _0x1adc93;

};
_0xee4e97['extend']({
'Deferred':function(_0x31afbe){
var _0x1dac2d=[['notify','progress',_0xee4e97['Callbacks']('memory'),_0xee4e97['Callbacks']('memory'),0x2],['resolve','done',_0xee4e97['Callbacks']('once\x20memory'),_0xee4e97['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0xee4e97['Callbacks']('once\x20memory'),_0xee4e97['Callbacks']('once\x20memory'),0x1,'rejected']],_0x344162='pending',_0x1d6a82={
'state':function(){
return _0x344162;

},'always':function(){
return _0xc6cbc4['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x40079d){
return _0x1d6a82['then'](null,_0x40079d);

},'pipe':function(){
var _0x289967=arguments;
return _0xee4e97['Deferred'](function(_0x55f0eb){
_0xee4e97['each'](_0x1dac2d,function(_0x6c043d,_0x403c4d){
var _0x32f4b2=_0xee4e97['isFunction'](_0x289967[_0x403c4d[0x4]])&&_0x289967[_0x403c4d[0x4]];
_0xc6cbc4[_0x403c4d[0x1]](function(){
var _0x5b9b13=_0x32f4b2&&_0x32f4b2['apply'](this,arguments);
_0x5b9b13&&_0xee4e97['isFunction'](_0x5b9b13['promise'])?_0x5b9b13['promise']()['progress'](_0x55f0eb['notify'])['done'](_0x55f0eb['resolve'])['fail'](_0x55f0eb['reject']):_0x55f0eb[_0x403c4d[0x0]+'With'](this,_0x32f4b2?[_0x5b9b13]:arguments);

});

});
_0x289967=null;

})['promise']();

},'then':function(_0x12422b,_0x2f8d68,_0x5c02f2){
function _0x5d9145(_0x505652,_0x2ac5be,_0x1a7f9c,_0x4ec34f){
return function(){
var _0x402b37=this,_0x1094fe=arguments,_0x2842d5=function(){
var _0x263f52,_0x3abbb2;
if(!(_0x505652<_0x3dc5ef)){
if(_0x263f52=_0x1a7f9c['apply'](_0x402b37,_0x1094fe),_0x263f52===_0x2ac5be['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x3abbb2=_0x263f52&&('object'==typeof _0x263f52||'function'==typeof _0x263f52)&&_0x263f52['then'];
_0xee4e97['isFunction'](_0x3abbb2)?_0x4ec34f?_0x3abbb2['call'](_0x263f52,_0x5d9145(_0x3dc5ef,_0x2ac5be,_0x472ee4,_0x4ec34f),_0x5d9145(_0x3dc5ef,_0x2ac5be,_0x39d6a7,_0x4ec34f)):(_0x3dc5ef++,_0x3abbb2['call'](_0x263f52,_0x5d9145(_0x3dc5ef,_0x2ac5be,_0x472ee4,_0x4ec34f),_0x5d9145(_0x3dc5ef,_0x2ac5be,_0x39d6a7,_0x4ec34f),_0x5d9145(_0x3dc5ef,_0x2ac5be,_0x472ee4,_0x2ac5be['notifyWith']))):(_0x1a7f9c!==_0x472ee4&&(_0x402b37=void 0x0,_0x1094fe=[_0x263f52]),(_0x4ec34f||_0x2ac5be['resolveWith'])(_0x402b37,_0x1094fe));

}
},_0x8185dc=_0x4ec34f?_0x2842d5:function(){
try{
_0x2842d5();

}catch(_0x5083c9){
_0xee4e97['Deferred']['exceptionHook']&&_0xee4e97['Deferred']['exceptionHook'](_0x5083c9,_0x8185dc['stackTrace']),_0x505652+0x1>=_0x3dc5ef&&(_0x1a7f9c!==_0x39d6a7&&(_0x402b37=void 0x0,_0x1094fe=[_0x5083c9]),_0x2ac5be['rejectWith'](_0x402b37,_0x1094fe));

}
};
_0x505652?_0x8185dc():(_0xee4e97['Deferred']['getStackHook']&&(_0x8185dc['stackTrace']=_0xee4e97['Deferred']['getStackHook']()),_0x56f4dd['setTimeout'](_0x8185dc));

};

}var _0x3dc5ef=0x0;
return _0xee4e97['Deferred'](function(_0x2b879f){
_0x1dac2d[0x0][0x3]['add'](_0x5d9145(0x0,_0x2b879f,_0xee4e97['isFunction'](_0x5c02f2)?_0x5c02f2:_0x472ee4,_0x2b879f['notifyWith']));
_0x1dac2d[0x1][0x3]['add'](_0x5d9145(0x0,_0x2b879f,_0xee4e97['isFunction'](_0x12422b)?_0x12422b:_0x472ee4));
_0x1dac2d[0x2][0x3]['add'](_0x5d9145(0x0,_0x2b879f,_0xee4e97['isFunction'](_0x2f8d68)?_0x2f8d68:_0x39d6a7));

})['promise']();

},'promise':function(_0x314801){
return null!=_0x314801?_0xee4e97['extend'](_0x314801,_0x1d6a82):_0x1d6a82;

}
},_0xc6cbc4={

};
return _0xee4e97['each'](_0x1dac2d,function(_0x2015b1,_0x2df2fd){
var _0x5202c6=_0x2df2fd[0x2],_0x533da1=_0x2df2fd[0x5];
_0x1d6a82[_0x2df2fd[0x1]]=_0x5202c6['add'];
_0x533da1&&_0x5202c6['add'](function(){
_0x344162=_0x533da1;

},_0x1dac2d[0x3-_0x2015b1][0x2]['disable'],_0x1dac2d[0x0][0x2]['lock']);
_0x5202c6['add'](_0x2df2fd[0x3]['fire']);
_0xc6cbc4[_0x2df2fd[0x0]]=function(){
return _0xc6cbc4[_0x2df2fd[0x0]+'With'](this===_0xc6cbc4?void 0x0:this,arguments),this;

};
_0xc6cbc4[_0x2df2fd[0x0]+'With']=_0x5202c6['fireWith'];

}),_0x1d6a82['promise'](_0xc6cbc4),_0x31afbe&&_0x31afbe['call'](_0xc6cbc4,_0xc6cbc4),_0xc6cbc4;

},'when':function(_0x3952f9){
var _0x2eaf97=arguments['length'],_0x288b3a=_0x2eaf97,_0x1cf985=Array(_0x288b3a),_0x3991dc=_0x406843['call'](arguments),_0x1d808d=_0xee4e97['Deferred'](),_0x2b12b3=function(_0x936f3){
return function(_0x193a21){
_0x1cf985[_0x936f3]=this;
_0x3991dc[_0x936f3]=0x1<arguments['length']?_0x406843['call'](arguments):_0x193a21;
--_0x2eaf97||_0x1d808d['resolveWith'](_0x1cf985,_0x3991dc);

};

};
if(0x1>=_0x2eaf97&&(_0x41cbcc(_0x3952f9,_0x1d808d['done'](_0x2b12b3(_0x288b3a))['resolve'],_0x1d808d['reject'],!_0x2eaf97),'pending'===_0x1d808d['state']()||_0xee4e97['isFunction'](_0x3991dc[_0x288b3a]&&_0x3991dc[_0x288b3a]['then'])))return _0x1d808d['then']();
for(;
_0x288b3a--;
)_0x41cbcc(_0x3991dc[_0x288b3a],_0x2b12b3(_0x288b3a),_0x1d808d['reject']);
return _0x1d808d['promise']();

}
});
var _0x338bac=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0xee4e97['Deferred']['exceptionHook']=function(_0x30f82f,_0x5250bb){
_0x56f4dd['console']&&_0x56f4dd['console']['warn']&&_0x30f82f&&_0x338bac['test'](_0x30f82f['name'])&&_0x56f4dd['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x30f82f['message'],_0x30f82f['stack'],_0x5250bb);

};
_0xee4e97['readyException']=function(_0x1253bb){
_0x56f4dd['setTimeout'](function(){
throw _0x1253bb;

});

};
var _0x417255=_0xee4e97['Deferred']();
_0xee4e97['fn']['ready']=function(_0x4c97ee){
return _0x417255['then'](_0x4c97ee)['catch'](function(_0xd053d){
_0xee4e97['readyException'](_0xd053d);

}),this;

};
_0xee4e97['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x1499e5){
(!0x0===_0x1499e5?--_0xee4e97['readyWait']:_0xee4e97['isReady'])||(_0xee4e97['isReady']=!0x0,!0x0!==_0x1499e5&&0x0<--_0xee4e97['readyWait']||_0x417255['resolveWith'](_0x13c32f,[_0xee4e97]));

}
});
_0xee4e97['ready']['then']=_0x417255['then'];
'complete'===_0x13c32f['readyState']||'loading'!==_0x13c32f['readyState']&&!_0x13c32f['documentElement']['doScroll']?_0x56f4dd['setTimeout'](_0xee4e97['ready']):(_0x13c32f['addEventListener']('DOMContentLoaded',_0x29f8c5),_0x56f4dd['addEventListener']('load',_0x29f8c5));
var _0x495a16=function(_0x8a856a,_0x1a388e,_0x564c8e,_0x395db7,_0xcec3f9,_0x995195,_0x3f545f){
var _0xf36a91=0x0,_0x46b05c=_0x8a856a['length'],_0x17d9a4=null==_0x564c8e;
if('object'===_0xee4e97['type'](_0x564c8e))for(_0xf36a91 in(_0xcec3f9=!0x0,_0x564c8e))_0x495a16(_0x8a856a,_0x1a388e,_0xf36a91,_0x564c8e[_0xf36a91],!0x0,_0x995195,_0x3f545f);
else if(void 0x0!==_0x395db7&&(_0xcec3f9=!0x0,_0xee4e97['isFunction'](_0x395db7)||(_0x3f545f=!0x0),_0x17d9a4&&(_0x3f545f?(_0x1a388e['call'](_0x8a856a,_0x395db7),_0x1a388e=null):(_0x17d9a4=_0x1a388e,_0x1a388e=function(_0x1ac810,_0x632349,_0xd8289b){
return _0x17d9a4['call'](_0xee4e97(_0x1ac810),_0xd8289b);

})),_0x1a388e))for(;
_0xf36a91<_0x46b05c;
_0xf36a91++)_0x1a388e(_0x8a856a[_0xf36a91],_0x564c8e,_0x3f545f?_0x395db7:_0x395db7['call'](_0x8a856a[_0xf36a91],_0xf36a91,_0x1a388e(_0x8a856a[_0xf36a91],_0x564c8e)));
return _0xcec3f9?_0x8a856a:_0x17d9a4?_0x1a388e['call'](_0x8a856a):_0x46b05c?_0x1a388e(_0x8a856a[0x0],_0x564c8e):_0x995195;

},_0x2bcc24=function(_0x4d0d56){
return 0x1===_0x4d0d56['nodeType']||0x9===_0x4d0d56['nodeType']||!+_0x4d0d56['nodeType'];

};
_0x4e4ff2['uid']=0x1;
_0x4e4ff2['prototype']={
'cache':function(_0xe1cced){
var _0x50cb36=_0xe1cced[this['expando']];
return _0x50cb36||(_0x50cb36={

},_0x2bcc24(_0xe1cced)&&(_0xe1cced['nodeType']?_0xe1cced[this['expando']]=_0x50cb36:Object['defineProperty'](_0xe1cced,this['expando'],{
'value':_0x50cb36,'configurable':!0x0
}))),_0x50cb36;

},'set':function(_0x4b7c3f,_0x1f2ff9,_0x18591e){
var _0x37a10c;
_0x4b7c3f=this['cache'](_0x4b7c3f);
if('string'==typeof _0x1f2ff9)_0x4b7c3f[_0xee4e97['camelCase'](_0x1f2ff9)]=_0x18591e;
else for(_0x37a10c in _0x1f2ff9)_0x4b7c3f[_0xee4e97['camelCase'](_0x37a10c)]=_0x1f2ff9[_0x37a10c];
return _0x4b7c3f;

},'get':function(_0xa3c10d,_0x6e29d0){
return void 0x0===_0x6e29d0?this['cache'](_0xa3c10d):_0xa3c10d[this['expando']]&&_0xa3c10d[this['expando']][_0xee4e97['camelCase'](_0x6e29d0)];

},'access':function(_0x58e909,_0x93620f,_0x22cb00){
return void 0x0===_0x93620f||_0x93620f&&'string'==typeof _0x93620f&&void 0x0===_0x22cb00?this['get'](_0x58e909,_0x93620f):(this['set'](_0x58e909,_0x93620f,_0x22cb00),void 0x0!==_0x22cb00?_0x22cb00:_0x93620f);

},'remove':function(_0x298b62,_0x325e6e){
var _0x22b3e6,_0x475a1b=_0x298b62[this['expando']];
if(void 0x0!==_0x475a1b){
if(void 0x0!==_0x325e6e){
Array['isArray'](_0x325e6e)?_0x325e6e=_0x325e6e['map'](_0xee4e97['camelCase']):(_0x325e6e=_0xee4e97['camelCase'](_0x325e6e),_0x325e6e=_0x325e6e in _0x475a1b?[_0x325e6e]:_0x325e6e['match'](_0x1af325)||[]);
for(_0x22b3e6=_0x325e6e['length'];
_0x22b3e6--;
)delete _0x475a1b[_0x325e6e[_0x22b3e6]];

}(void 0x0===_0x325e6e||_0xee4e97['isEmptyObject'](_0x475a1b))&&(_0x298b62['nodeType']?_0x298b62[this['expando']]=void 0x0:delete _0x298b62[this['expando']]);

}
},'hasData':function(_0x323a7d){
_0x323a7d=_0x323a7d[this['expando']];
return void 0x0!==_0x323a7d&&!_0xee4e97['isEmptyObject'](_0x323a7d);

}
};
var _0x4db9b3=new _0x4e4ff2(),_0x297c9a=new _0x4e4ff2(),_0x26ce7d=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x3fc395=/[A-Z]/g;
_0xee4e97['extend']({
'hasData':function(_0x50871c){
return _0x297c9a['hasData'](_0x50871c)||_0x4db9b3['hasData'](_0x50871c);

},'data':function(_0x3576f0,_0x4b7f7d,_0x5b56c2){
return _0x297c9a['access'](_0x3576f0,_0x4b7f7d,_0x5b56c2);

},'removeData':function(_0x33a5e2,_0x221538){
_0x297c9a['remove'](_0x33a5e2,_0x221538);

},'_data':function(_0x5c5245,_0x3cbbb3,_0x3c6f8a){
return _0x4db9b3['access'](_0x5c5245,_0x3cbbb3,_0x3c6f8a);

},'_removeData':function(_0x5ab995,_0x5a1825){
_0x4db9b3['remove'](_0x5ab995,_0x5a1825);

}
});
_0xee4e97['fn']['extend']({
'data':function(_0x40af19,_0x33962){
var _0x44b8c7,_0x1adf66,_0x45e802,_0x4f05f2=this[0x0],_0x4c84c2=_0x4f05f2&&_0x4f05f2['attributes'];
if(void 0x0===_0x40af19){
if(this['length']&&(_0x45e802=_0x297c9a['get'](_0x4f05f2),0x1===_0x4f05f2['nodeType']&&!_0x4db9b3['get'](_0x4f05f2,'hasDataAttrs'))){
for(_0x44b8c7=_0x4c84c2['length'];
_0x44b8c7--;
)_0x4c84c2[_0x44b8c7]&&(_0x1adf66=_0x4c84c2[_0x44b8c7]['name'],0x0===_0x1adf66['indexOf']('data-')&&(_0x1adf66=_0xee4e97['camelCase'](_0x1adf66['slice'](0x5)),_0x243af5(_0x4f05f2,_0x1adf66,_0x45e802[_0x1adf66])));
_0x4db9b3['set'](_0x4f05f2,'hasDataAttrs',!0x0);

}return _0x45e802;

}return'object'==typeof _0x40af19?this['each'](function(){
_0x297c9a['set'](this,_0x40af19);

}):_0x495a16(this,function(_0x4665dc){
var _0x380cc1;
if(_0x4f05f2&&void 0x0===_0x4665dc){
if((_0x380cc1=_0x297c9a['get'](_0x4f05f2,_0x40af19),void 0x0!==_0x380cc1)||(_0x380cc1=_0x243af5(_0x4f05f2,_0x40af19),void 0x0!==_0x380cc1))return _0x380cc1;

}else this['each'](function(){
_0x297c9a['set'](this,_0x40af19,_0x4665dc);

});

},null,_0x33962,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x527c10){
return this['each'](function(){
_0x297c9a['remove'](this,_0x527c10);

});

}
});
_0xee4e97['extend']({
'queue':function(_0x4a3e83,_0x194f30,_0x501232){
var _0x237ba2;
if(_0x4a3e83)return _0x194f30=(_0x194f30||'fx')+'queue',_0x237ba2=_0x4db9b3['get'](_0x4a3e83,_0x194f30),_0x501232&&(!_0x237ba2||Array['isArray'](_0x501232)?_0x237ba2=_0x4db9b3['access'](_0x4a3e83,_0x194f30,_0xee4e97['makeArray'](_0x501232)):_0x237ba2['push'](_0x501232)),_0x237ba2||[];

},'dequeue':function(_0x453358,_0x126ade){
_0x126ade=_0x126ade||'fx';
var _0x30e27a=_0xee4e97['queue'](_0x453358,_0x126ade),_0x225e73=_0x30e27a['length'],_0x459aaf=_0x30e27a['shift'](),_0x1b7985=_0xee4e97['_queueHooks'](_0x453358,_0x126ade),_0x2183a5=function(){
_0xee4e97['dequeue'](_0x453358,_0x126ade);

};
'inprogress'===_0x459aaf&&(_0x459aaf=_0x30e27a['shift'](),_0x225e73--);
_0x459aaf&&('fx'===_0x126ade&&_0x30e27a['unshift']('inprogress'),delete _0x1b7985['stop'],_0x459aaf['call'](_0x453358,_0x2183a5,_0x1b7985));
!_0x225e73&&_0x1b7985&&_0x1b7985['empty']['fire']();

},'_queueHooks':function(_0x590982,_0x572d9b){
var _0x20151b=_0x572d9b+'queueHooks';
return _0x4db9b3['get'](_0x590982,_0x20151b)||_0x4db9b3['access'](_0x590982,_0x20151b,{
'empty':_0xee4e97['Callbacks']('once\x20memory')['add'](function(){
_0x4db9b3['remove'](_0x590982,[_0x572d9b+'queue',_0x20151b]);

})
});

}
});
_0xee4e97['fn']['extend']({
'queue':function(_0x47accf,_0x3d235b){
var _0x3be328=0x2;
return'string'!=typeof _0x47accf&&(_0x3d235b=_0x47accf,_0x47accf='fx',_0x3be328--),arguments['length']<_0x3be328?_0xee4e97['queue'](this[0x0],_0x47accf):void 0x0===_0x3d235b?this:this['each'](function(){
var _0x272b4e=_0xee4e97['queue'](this,_0x47accf,_0x3d235b);
_0xee4e97['_queueHooks'](this,_0x47accf);
'fx'===_0x47accf&&'inprogress'!==_0x272b4e[0x0]&&_0xee4e97['dequeue'](this,_0x47accf);

});

},'dequeue':function(_0x496e8a){
return this['each'](function(){
_0xee4e97['dequeue'](this,_0x496e8a);

});

},'clearQueue':function(_0x2e3ccc){
return this['queue'](_0x2e3ccc||'fx',[]);

},'promise':function(_0x5d3b53,_0x598693){
var _0x26dcc2,_0x3b1562=0x1,_0x42ed43=_0xee4e97['Deferred'](),_0x42d78e=this,_0x363d37=this['length'],_0xe34774=function(){
--_0x3b1562||_0x42ed43['resolveWith'](_0x42d78e,[_0x42d78e]);

};
'string'!=typeof _0x5d3b53&&(_0x598693=_0x5d3b53,_0x5d3b53=void 0x0);
for(_0x5d3b53=_0x5d3b53||'fx';
_0x363d37--;
)(_0x26dcc2=_0x4db9b3['get'](_0x42d78e[_0x363d37],_0x5d3b53+'queueHooks'))&&_0x26dcc2['empty']&&(_0x3b1562++,_0x26dcc2['empty']['add'](_0xe34774));
return _0xe34774(),_0x42ed43['promise'](_0x598693);

}
});
var _0x544d84=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x4deaa9=RegExp('^(?:([+-])=|)('+_0x544d84+')([a-z%]*)$','i'),_0x58b69c=['Top','Right','Bottom','Left'],_0x3ed511=function(_0x100096,_0x1bb7b8){
return _0x100096=_0x1bb7b8||_0x100096,'none'===_0x100096['style']['display']||''===_0x100096['style']['display']&&_0xee4e97['contains'](_0x100096['ownerDocument'],_0x100096)&&'none'===_0xee4e97['css'](_0x100096,'display');

},_0x4781f0=function(_0x409734,_0x508305,_0x3504ba,_0x4c5ae7){
var _0x31025d,_0x426556={

};
for(_0x31025d in _0x508305)_0x426556[_0x31025d]=_0x409734['style'][_0x31025d],_0x409734['style'][_0x31025d]=_0x508305[_0x31025d];
_0x3504ba=_0x3504ba['apply'](_0x409734,_0x4c5ae7||[]);
for(_0x31025d in _0x508305)_0x409734['style'][_0x31025d]=_0x426556[_0x31025d];
return _0x3504ba;

},_0xd5a7d3={

};
_0xee4e97['fn']['extend']({
'show':function(){
return _0x14fba3(this,!0x0);

},'hide':function(){
return _0x14fba3(this);

},'toggle':function(_0x1c5808){
return'boolean'==typeof _0x1c5808?_0x1c5808?this['show']():this['hide']():this['each'](function(){
_0x3ed511(this)?_0xee4e97(this)['show']():_0xee4e97(this)['hide']();

});

}
});
var _0x1a532c=/^(?:checkbox|radio)$/i,_0x2e21c3=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x2702a0=/^$|\/(?:java|ecma)script/i,_0x3f2b8f={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x3f2b8f['optgroup']=_0x3f2b8f['option'];
_0x3f2b8f['tbody']=_0x3f2b8f['tfoot']=_0x3f2b8f['colgroup']=_0x3f2b8f['caption']=_0x3f2b8f['thead'];
_0x3f2b8f['th']=_0x3f2b8f['td'];
var _0x550406=/<|&#?\w+;
/,_0x36b42e=_0x13c32f['createDocumentFragment']()['appendChild'](_0x13c32f['createElement']('div')),_0x5b28cb=_0x13c32f['createElement']('input');
_0x5b28cb['setAttribute']('type','radio');
_0x5b28cb['setAttribute']('checked','checked');
_0x5b28cb['setAttribute']('name','t');
_0x36b42e['appendChild'](_0x5b28cb);
_0x486570['checkClone']=_0x36b42e['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x36b42e['innerHTML']='<textarea>x</textarea>';
_0x486570['noCloneChecked']=!!_0x36b42e['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x3061a3=_0x13c32f['documentElement'],_0x299e05=/^key/,_0x417804=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x5d9a1a=/^([^.]*)(?:\.(.+)|)/;
_0xee4e97['event']={
'global':{

},'add':function(_0xffa8d9,_0x3d9099,_0x115f36,_0x26b499,_0x35cc55){
var _0x4108e6,_0x763edc,_0x310754,_0x592f12,_0xf26416,_0x4475ac,_0x41c3f9,_0x540840,_0x4cce1f,_0xb5b7c3;
if(_0xf26416=_0x4db9b3['get'](_0xffa8d9)){
_0x115f36['handler']&&(_0x4108e6=_0x115f36,_0x115f36=_0x4108e6['handler'],_0x35cc55=_0x4108e6['selector']);
_0x35cc55&&_0xee4e97['find']['matchesSelector'](_0x3061a3,_0x35cc55);
_0x115f36['guid']||(_0x115f36['guid']=_0xee4e97['guid']++);
(_0x592f12=_0xf26416['events'])||(_0x592f12=_0xf26416['events']={

});
(_0x763edc=_0xf26416['handle'])||(_0x763edc=_0xf26416['handle']=function(_0x3f0df0){
return'undefined'!=typeof _0xee4e97&&_0xee4e97['event']['triggered']!==_0x3f0df0['type']?_0xee4e97['event']['dispatch']['apply'](_0xffa8d9,arguments):void 0x0;

});
_0x3d9099=(_0x3d9099||'')['match'](_0x1af325)||[''];
for(_0xf26416=_0x3d9099['length'];
_0xf26416--;
)_0x310754=_0x5d9a1a['exec'](_0x3d9099[_0xf26416])||[],_0x4cce1f=_0xb5b7c3=_0x310754[0x1],_0x310754=(_0x310754[0x2]||'')['split']('.')['sort'](),_0x4cce1f&&(_0x41c3f9=_0xee4e97['event']['special'][_0x4cce1f]||{

},_0x4cce1f=(_0x35cc55?_0x41c3f9['delegateType']:_0x41c3f9['bindType'])||_0x4cce1f,_0x41c3f9=_0xee4e97['event']['special'][_0x4cce1f]||{

},_0x4475ac=_0xee4e97['extend']({
'type':_0x4cce1f,'origType':_0xb5b7c3,'data':_0x26b499,'handler':_0x115f36,'guid':_0x115f36['guid'],'selector':_0x35cc55,'needsContext':_0x35cc55&&_0xee4e97['expr']['match']['needsContext']['test'](_0x35cc55),'namespace':_0x310754['join']('.')
},_0x4108e6),(_0x540840=_0x592f12[_0x4cce1f])||(_0x540840=_0x592f12[_0x4cce1f]=[],_0x540840['delegateCount']=0x0,_0x41c3f9['setup']&&!0x1!==_0x41c3f9['setup']['call'](_0xffa8d9,_0x26b499,_0x310754,_0x763edc)||_0xffa8d9['addEventListener']&&_0xffa8d9['addEventListener'](_0x4cce1f,_0x763edc)),_0x41c3f9['add']&&(_0x41c3f9['add']['call'](_0xffa8d9,_0x4475ac),_0x4475ac['handler']['guid']||(_0x4475ac['handler']['guid']=_0x115f36['guid'])),_0x35cc55?_0x540840['splice'](_0x540840['delegateCount']++,0x0,_0x4475ac):_0x540840['push'](_0x4475ac),_0xee4e97['event']['global'][_0x4cce1f]=!0x0);

}
},'remove':function(_0x288bea,_0x493a38,_0x42b5ed,_0x1bc011,_0x27083c){
var _0xe06d51,_0x8b125,_0x1c8cde,_0x2e1e95,_0x5d6d20,_0x56453e,_0x3e0f5f,_0x5fb069,_0x386098,_0x5f2a34,_0x40af2a,_0x4b1ec5=_0x4db9b3['hasData'](_0x288bea)&&_0x4db9b3['get'](_0x288bea);
if(_0x4b1ec5&&(_0x2e1e95=_0x4b1ec5['events'])){
_0x493a38=(_0x493a38||'')['match'](_0x1af325)||[''];
for(_0x5d6d20=_0x493a38['length'];
_0x5d6d20--;
)if(_0x1c8cde=_0x5d9a1a['exec'](_0x493a38[_0x5d6d20])||[],_0x386098=_0x40af2a=_0x1c8cde[0x1],_0x5f2a34=(_0x1c8cde[0x2]||'')['split']('.')['sort'](),_0x386098){
_0x3e0f5f=_0xee4e97['event']['special'][_0x386098]||{

};
_0x386098=(_0x1bc011?_0x3e0f5f['delegateType']:_0x3e0f5f['bindType'])||_0x386098;
_0x5fb069=_0x2e1e95[_0x386098]||[];
_0x1c8cde=_0x1c8cde[0x2]&&RegExp('(^|\x5c.)'+_0x5f2a34['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x8b125=_0xe06d51=_0x5fb069['length'];
_0xe06d51--;
)_0x56453e=_0x5fb069[_0xe06d51],!_0x27083c&&_0x40af2a!==_0x56453e['origType']||_0x42b5ed&&_0x42b5ed['guid']!==_0x56453e['guid']||_0x1c8cde&&!_0x1c8cde['test'](_0x56453e['namespace'])||_0x1bc011&&_0x1bc011!==_0x56453e['selector']&&('**'!==_0x1bc011||!_0x56453e['selector'])||(_0x5fb069['splice'](_0xe06d51,0x1),_0x56453e['selector']&&_0x5fb069['delegateCount']--,_0x3e0f5f['remove']&&_0x3e0f5f['remove']['call'](_0x288bea,_0x56453e));
_0x8b125&&!_0x5fb069['length']&&(_0x3e0f5f['teardown']&&!0x1!==_0x3e0f5f['teardown']['call'](_0x288bea,_0x5f2a34,_0x4b1ec5['handle'])||_0xee4e97['removeEvent'](_0x288bea,_0x386098,_0x4b1ec5['handle']),delete _0x2e1e95[_0x386098]);

}else for(_0x386098 in _0x2e1e95)_0xee4e97['event']['remove'](_0x288bea,_0x386098+_0x493a38[_0x5d6d20],_0x42b5ed,_0x1bc011,!0x0);
_0xee4e97['isEmptyObject'](_0x2e1e95)&&_0x4db9b3['remove'](_0x288bea,'handle\x20events');

}
},'dispatch':function(_0x406c39){
var _0x50ac7c=_0xee4e97['event']['fix'](_0x406c39),_0x5d5de5,_0x3b86c2,_0x11b97a,_0x4e8e8b,_0x262705,_0x1c2e00,_0x1a4795=Array(arguments['length']);
_0x3b86c2=(_0x4db9b3['get'](this,'events')||{

})[_0x50ac7c['type']]||[];
var _0x87bd38=_0xee4e97['event']['special'][_0x50ac7c['type']]||{

};
_0x1a4795[0x0]=_0x50ac7c;
for(_0x5d5de5=0x1;
_0x5d5de5<arguments['length'];
_0x5d5de5++)_0x1a4795[_0x5d5de5]=arguments[_0x5d5de5];
if(_0x50ac7c['delegateTarget']=this,!_0x87bd38['preDispatch']||!0x1!==_0x87bd38['preDispatch']['call'](this,_0x50ac7c)){
_0x1c2e00=_0xee4e97['event']['handlers']['call'](this,_0x50ac7c,_0x3b86c2);
for(_0x5d5de5=0x0;
(_0x4e8e8b=_0x1c2e00[_0x5d5de5++])&&!_0x50ac7c['isPropagationStopped']();
){
_0x50ac7c['currentTarget']=_0x4e8e8b['elem'];
for(_0x3b86c2=0x0;
(_0x262705=_0x4e8e8b['handlers'][_0x3b86c2++])&&!_0x50ac7c['isImmediatePropagationStopped']();
)_0x50ac7c['rnamespace']&&!_0x50ac7c['rnamespace']['test'](_0x262705['namespace'])||(_0x50ac7c['handleObj']=_0x262705,_0x50ac7c['data']=_0x262705['data'],_0x11b97a=((_0xee4e97['event']['special'][_0x262705['origType']]||{

})['handle']||_0x262705['handler'])['apply'](_0x4e8e8b['elem'],_0x1a4795),void 0x0!==_0x11b97a&&!0x1===(_0x50ac7c['result']=_0x11b97a)&&(_0x50ac7c['preventDefault'](),_0x50ac7c['stopPropagation']()));

}return _0x87bd38['postDispatch']&&_0x87bd38['postDispatch']['call'](this,_0x50ac7c),_0x50ac7c['result'];

}
},'handlers':function(_0x42d245,_0x14ad56){
var _0x1fd183,_0x538650,_0x13701d,_0x5a017a,_0x5d89ae,_0x542b5c=[],_0xfe17fe=_0x14ad56['delegateCount'],_0x554b4a=_0x42d245['target'];
if(_0xfe17fe&&_0x554b4a['nodeType']&&!('click'===_0x42d245['type']&&0x1<=_0x42d245['button']))for(;
_0x554b4a!==this;
_0x554b4a=_0x554b4a['parentNode']||this)if(0x1===_0x554b4a['nodeType']&&('click'!==_0x42d245['type']||!0x0!==_0x554b4a['disabled'])){
_0x5a017a=[];
_0x5d89ae={

};
for(_0x1fd183=0x0;
_0x1fd183<_0xfe17fe;
_0x1fd183++)_0x538650=_0x14ad56[_0x1fd183],_0x13701d=_0x538650['selector']+'\x20',void 0x0===_0x5d89ae[_0x13701d]&&(_0x5d89ae[_0x13701d]=_0x538650['needsContext']?-0x1<_0xee4e97(_0x13701d,this)['index'](_0x554b4a):_0xee4e97['find'](_0x13701d,this,null,[_0x554b4a])['length']),_0x5d89ae[_0x13701d]&&_0x5a017a['push'](_0x538650);
_0x5a017a['length']&&_0x542b5c['push']({
'elem':_0x554b4a,'handlers':_0x5a017a
});

}return _0x554b4a=this,_0xfe17fe<_0x14ad56['length']&&_0x542b5c['push']({
'elem':_0x554b4a,'handlers':_0x14ad56['slice'](_0xfe17fe)
}),_0x542b5c;

},'addProp':function(_0xb6b232,_0x1d6728){
Object['defineProperty'](_0xee4e97['Event']['prototype'],_0xb6b232,{
'enumerable':!0x0,'configurable':!0x0,'get':_0xee4e97['isFunction'](_0x1d6728)?function(){
if(this['originalEvent'])return _0x1d6728(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0xb6b232];

},'set':function(_0x45852c){
Object['defineProperty'](this,_0xb6b232,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x45852c
});

}
});

},'fix':function(_0x511352){
return _0x511352[_0xee4e97['expando']]?_0x511352:new _0xee4e97['Event'](_0x511352);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x3187c9()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x3187c9()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x17f511(this,'input'))return this['click'](),!0x1;

},'_default':function(_0xf61922){
return _0x17f511(_0xf61922['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x171bfd){
void 0x0!==_0x171bfd['result']&&_0x171bfd['originalEvent']&&(_0x171bfd['originalEvent']['returnValue']=_0x171bfd['result']);

}
}
}
};
_0xee4e97['removeEvent']=function(_0x5b4b1f,_0x3f7521,_0x4c9da1){
_0x5b4b1f['removeEventListener']&&_0x5b4b1f['removeEventListener'](_0x3f7521,_0x4c9da1);

};
_0xee4e97['Event']=function(_0xc4ee23,_0x4b6945){
return this instanceof _0xee4e97['Event']?(_0xc4ee23&&_0xc4ee23['type']?(this['originalEvent']=_0xc4ee23,this['type']=_0xc4ee23['type'],this['isDefaultPrevented']=_0xc4ee23['defaultPrevented']||void 0x0===_0xc4ee23['defaultPrevented']&&!0x1===_0xc4ee23['returnValue']?_0x171ecb:_0x37a78f,this['target']=_0xc4ee23['target']&&0x3===_0xc4ee23['target']['nodeType']?_0xc4ee23['target']['parentNode']:_0xc4ee23['target'],this['currentTarget']=_0xc4ee23['currentTarget'],this['relatedTarget']=_0xc4ee23['relatedTarget']):this['type']=_0xc4ee23,_0x4b6945&&_0xee4e97['extend'](this,_0x4b6945),this['timeStamp']=_0xc4ee23&&_0xc4ee23['timeStamp']||_0xee4e97['now'](),void(this[_0xee4e97['expando']]=!0x0)):new _0xee4e97['Event'](_0xc4ee23,_0x4b6945);

};
_0xee4e97['Event']['prototype']={
'constructor':_0xee4e97['Event'],'isDefaultPrevented':_0x37a78f,'isPropagationStopped':_0x37a78f,'isImmediatePropagationStopped':_0x37a78f,'isSimulated':!0x1,'preventDefault':function(){
var _0x2997a9=this['originalEvent'];
this['isDefaultPrevented']=_0x171ecb;
_0x2997a9&&!this['isSimulated']&&_0x2997a9['preventDefault']();

},'stopPropagation':function(){
var _0x320ae0=this['originalEvent'];
this['isPropagationStopped']=_0x171ecb;
_0x320ae0&&!this['isSimulated']&&_0x320ae0['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x1dac63=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x171ecb;
_0x1dac63&&!this['isSimulated']&&_0x1dac63['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0xee4e97['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x55134f){
var _0x50797b=_0x55134f['button'];
return null==_0x55134f['which']&&_0x299e05['test'](_0x55134f['type'])?null!=_0x55134f['charCode']?_0x55134f['charCode']:_0x55134f['keyCode']:!_0x55134f['which']&&void 0x0!==_0x50797b&&_0x417804['test'](_0x55134f['type'])?0x1&_0x50797b?0x1:0x2&_0x50797b?0x3:0x4&_0x50797b?0x2:0x0:_0x55134f['which'];

}
},_0xee4e97['event']['addProp']);
_0xee4e97['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x27f8e3,_0x54ae3e){
_0xee4e97['event']['special'][_0x27f8e3]={
'delegateType':_0x54ae3e,'bindType':_0x54ae3e,'handle':function(_0x272d3c){
var _0x55d207,_0x3a1698=_0x272d3c['relatedTarget'],_0x100f87=_0x272d3c['handleObj'];
return _0x3a1698&&(_0x3a1698===this||_0xee4e97['contains'](this,_0x3a1698))||(_0x272d3c['type']=_0x100f87['origType'],_0x55d207=_0x100f87['handler']['apply'](this,arguments),_0x272d3c['type']=_0x54ae3e),_0x55d207;

}
};

});
_0xee4e97['fn']['extend']({
'on':function(_0x470a7d,_0xd3f18c,_0x542544,_0x571548){
return _0x251289(this,_0x470a7d,_0xd3f18c,_0x542544,_0x571548);

},'one':function(_0xd67e7,_0x45776e,_0x8c1fb4,_0x25950d){
return _0x251289(this,_0xd67e7,_0x45776e,_0x8c1fb4,_0x25950d,0x1);

},'off':function(_0x5b92f9,_0x377ec4,_0x1a756e){
var _0x311aeb,_0x270fac;
if(_0x5b92f9&&_0x5b92f9['preventDefault']&&_0x5b92f9['handleObj'])return _0x311aeb=_0x5b92f9['handleObj'],_0xee4e97(_0x5b92f9['delegateTarget'])['off'](_0x311aeb['namespace']?_0x311aeb['origType']+'.'+_0x311aeb['namespace']:_0x311aeb['origType'],_0x311aeb['selector'],_0x311aeb['handler']),this;
if('object'==typeof _0x5b92f9){
for(_0x270fac in _0x5b92f9)this['off'](_0x270fac,_0x377ec4,_0x5b92f9[_0x270fac]);
return this;

}return!0x1!==_0x377ec4&&'function'!=typeof _0x377ec4||(_0x1a756e=_0x377ec4,_0x377ec4=void 0x0),!0x1===_0x1a756e&&(_0x1a756e=_0x37a78f),this['each'](function(){
_0xee4e97['event']['remove'](this,_0x5b92f9,_0x1a756e,_0x377ec4);

});

}
});
var _0x1f77eb=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x2658d7=/<script|<style|<link/i,_0x37fe44=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x4cce09=/^true\/(.*)/,_0x368d54=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0xee4e97['extend']({
'htmlPrefilter':function(_0x55406d){
return _0x55406d['replace'](_0x1f77eb,'<$1></$2>');

},'clone':function(_0x493088,_0x4efa21,_0x50a75d){
var _0x30a907,_0x22fcbb,_0x21c272,_0x11b356,_0xb44591=_0x493088['cloneNode'](!0x0),_0x57815d=_0xee4e97['contains'](_0x493088['ownerDocument'],_0x493088);
if(!_0x486570['noCloneChecked']&&!(0x1!==_0x493088['nodeType']&&0xb!==_0x493088['nodeType']||_0xee4e97['isXMLDoc'](_0x493088))){
_0x11b356=_0x542a11(_0xb44591);
_0x21c272=_0x542a11(_0x493088);
_0x30a907=0x0;
for(_0x22fcbb=_0x21c272['length'];
_0x30a907<_0x22fcbb;
_0x30a907++){
var _0x57fd04=_0x21c272[_0x30a907],_0x20c6d3=_0x11b356[_0x30a907],_0x587df0=_0x20c6d3['nodeName']['toLowerCase']();
'input'===_0x587df0&&_0x1a532c['test'](_0x57fd04['type'])?_0x20c6d3['checked']=_0x57fd04['checked']:'input'!==_0x587df0&&'textarea'!==_0x587df0||(_0x20c6d3['defaultValue']=_0x57fd04['defaultValue']);

}
}if(_0x4efa21)if(_0x50a75d){
_0x21c272=_0x21c272||_0x542a11(_0x493088);
_0x11b356=_0x11b356||_0x542a11(_0xb44591);
_0x30a907=0x0;
for(_0x22fcbb=_0x21c272['length'];
_0x30a907<_0x22fcbb;
_0x30a907++)_0x16154b(_0x21c272[_0x30a907],_0x11b356[_0x30a907]);

}else _0x16154b(_0x493088,_0xb44591);
return _0x11b356=_0x542a11(_0xb44591,'script'),0x0<_0x11b356['length']&&_0x34b157(_0x11b356,!_0x57815d&&_0x542a11(_0x493088,'script')),_0xb44591;

},'cleanData':function(_0x56ebfa){
for(var _0x3f34b3,_0x2ae22d,_0x55d6a2,_0xb5933f=_0xee4e97['event']['special'],_0xf6eaa5=0x0;
void 0x0!==(_0x2ae22d=_0x56ebfa[_0xf6eaa5]);
_0xf6eaa5++)if(_0x2bcc24(_0x2ae22d)){
if(_0x3f34b3=_0x2ae22d[_0x4db9b3['expando']]){
if(_0x3f34b3['events'])for(_0x55d6a2 in _0x3f34b3['events'])_0xb5933f[_0x55d6a2]?_0xee4e97['event']['remove'](_0x2ae22d,_0x55d6a2):_0xee4e97['removeEvent'](_0x2ae22d,_0x55d6a2,_0x3f34b3['handle']);
_0x2ae22d[_0x4db9b3['expando']]=void 0x0;

}_0x2ae22d[_0x297c9a['expando']]&&(_0x2ae22d[_0x297c9a['expando']]=void 0x0);

}
}
});
_0xee4e97['fn']['extend']({
'detach':function(_0x41e4d5){
return _0x16dabe(this,_0x41e4d5,!0x0);

},'remove':function(_0x32653c){
return _0x16dabe(this,_0x32653c);

},'text':function(_0x35bd0d){
return _0x495a16(this,function(_0x1527d5){
return void 0x0===_0x1527d5?_0xee4e97['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x1527d5);

});

},null,_0x35bd0d,arguments['length']);

},'append':function(){
return _0xcd6081(this,arguments,function(_0x7788b0){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x2fef0d(this,_0x7788b0)['appendChild'](_0x7788b0);

});

},'prepend':function(){
return _0xcd6081(this,arguments,function(_0x4923f3){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x27ea41=_0x2fef0d(this,_0x4923f3);
_0x27ea41['insertBefore'](_0x4923f3,_0x27ea41['firstChild']);

}
});

},'before':function(){
return _0xcd6081(this,arguments,function(_0x282c9d){
this['parentNode']&&this['parentNode']['insertBefore'](_0x282c9d,this);

});

},'after':function(){
return _0xcd6081(this,arguments,function(_0x370944){
this['parentNode']&&this['parentNode']['insertBefore'](_0x370944,this['nextSibling']);

});

},'empty':function(){
for(var _0x147015,_0x2ba330=0x0;
null!=(_0x147015=this[_0x2ba330]);
_0x2ba330++)0x1===_0x147015['nodeType']&&(_0xee4e97['cleanData'](_0x542a11(_0x147015,!0x1)),_0x147015['textContent']='');
return this;

},'clone':function(_0x20e23e,_0x3a8a84){
return _0x20e23e=null!=_0x20e23e&&_0x20e23e,_0x3a8a84=null==_0x3a8a84?_0x20e23e:_0x3a8a84,this['map'](function(){
return _0xee4e97['clone'](this,_0x20e23e,_0x3a8a84);

});

},'html':function(_0x4780cf){
return _0x495a16(this,function(_0x417f91){
var _0x176acd=this[0x0]||{

},_0x193ede=0x0,_0x4d7c90=this['length'];
if(void 0x0===_0x417f91&&0x1===_0x176acd['nodeType'])return _0x176acd['innerHTML'];
if('string'==typeof _0x417f91&&!_0x2658d7['test'](_0x417f91)&&!_0x3f2b8f[(_0x2e21c3['exec'](_0x417f91)||['',''])[0x1]['toLowerCase']()]){
_0x417f91=_0xee4e97['htmlPrefilter'](_0x417f91);
try{
for(;
_0x193ede<_0x4d7c90;
_0x193ede++)_0x176acd=this[_0x193ede]||{

},0x1===_0x176acd['nodeType']&&(_0xee4e97['cleanData'](_0x542a11(_0x176acd,!0x1)),_0x176acd['innerHTML']=_0x417f91);
_0x176acd=0x0;

}catch(_0x285c89){

}
}_0x176acd&&this['empty']()['append'](_0x417f91);

},null,_0x4780cf,arguments['length']);

},'replaceWith':function(){
var _0x57b319=[];
return _0xcd6081(this,arguments,function(_0x223d07){
var _0xef6164=this['parentNode'];
0x0>_0xee4e97['inArray'](this,_0x57b319)&&(_0xee4e97['cleanData'](_0x542a11(this)),_0xef6164&&_0xef6164['replaceChild'](_0x223d07,this));

},_0x57b319);

}
});
_0xee4e97['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x43a29c,_0x182dd4){
_0xee4e97['fn'][_0x43a29c]=function(_0x5ae93e){
for(var _0xe5514e=[],_0x507a2d=_0xee4e97(_0x5ae93e),_0x3b0c1c=_0x507a2d['length']-0x1,_0x4cc9eb=0x0;
_0x4cc9eb<=_0x3b0c1c;
_0x4cc9eb++)_0x5ae93e=_0x4cc9eb===_0x3b0c1c?this:this['clone'](!0x0),_0xee4e97(_0x507a2d[_0x4cc9eb])[_0x182dd4](_0x5ae93e),_0x1af8fa['apply'](_0xe5514e,_0x5ae93e['get']());
return this['pushStack'](_0xe5514e);

};

});
var _0x4564ef=/^margin/,_0x3463f7=RegExp('^('+_0x544d84+')(?!px)[a-z%]+$','i'),_0x1fa216=function(_0xef545c){
var _0x2145f8=_0xef545c['ownerDocument']['defaultView'];
return _0x2145f8&&_0x2145f8['opener']||(_0x2145f8=_0x56f4dd),_0x2145f8['getComputedStyle'](_0xef545c);

},_0x868385=function(){
if(_0x6593f){
_0x6593f['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x6593f['innerHTML']='';
_0x3061a3['appendChild'](_0x5f2550);
var _0x120bd1=_0x56f4dd['getComputedStyle'](_0x6593f);
_0x129111='1%'!==_0x120bd1['top'];
_0xa57158='2px'===_0x120bd1['marginLeft'];
_0x44c0f3='4px'===_0x120bd1['width'];
_0x6593f['style']['marginRight']='50%';
_0x4c74d8='4px'===_0x120bd1['marginRight'];
_0x3061a3['removeChild'](_0x5f2550);
_0x6593f=null;

}
},_0x129111,_0x44c0f3,_0x4c74d8,_0xa57158,_0x5f2550=_0x13c32f['createElement']('div'),_0x6593f=_0x13c32f['createElement']('div');
_0x6593f['style']&&(_0x6593f['style']['backgroundClip']='content-box',_0x6593f['cloneNode'](!0x0)['style']['backgroundClip']='',_0x486570['clearCloneStyle']='content-box'===_0x6593f['style']['backgroundClip'],_0x5f2550['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x5f2550['appendChild'](_0x6593f),_0xee4e97['extend'](_0x486570,{
'pixelPosition':function(){
return _0x868385(),_0x129111;

},'boxSizingReliable':function(){
return _0x868385(),_0x44c0f3;

},'pixelMarginRight':function(){
return _0x868385(),_0x4c74d8;

},'reliableMarginLeft':function(){
return _0x868385(),_0xa57158;

}
}));
!0x0;
var _0x42270c=/^(none|table(?!-c[ea]).+)/,_0xfe2c3b=/^--/,_0x104a7a={
'position':'absolute','visibility':'hidden','display':'block'
},_0x2766f8={
'letterSpacing':'0','fontWeight':'400'
},_0x30c364=['Webkit','Moz','ms'],_0x258078=_0x13c32f['createElement']('div')['style'];
_0xee4e97['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x533810,_0x947217){
if(_0x947217){
var _0x45016d=_0x284004(_0x533810,'opacity');
return''===_0x45016d?'1':_0x45016d;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x88340c,_0x240635,_0x738b81,_0x405de6){
if(_0x88340c&&0x3!==_0x88340c['nodeType']&&0x8!==_0x88340c['nodeType']&&_0x88340c['style']){
var _0x479242,_0x2be55e,_0x3e2b2a,_0x15f3cb=_0xee4e97['camelCase'](_0x240635),_0xa6fecc=_0xfe2c3b['test'](_0x240635),_0x53d499=_0x88340c['style'];
return _0xa6fecc||(_0x240635=_0x47a545(_0x15f3cb)),_0x3e2b2a=_0xee4e97['cssHooks'][_0x240635]||_0xee4e97['cssHooks'][_0x15f3cb],void 0x0===_0x738b81?_0x3e2b2a&&'get'in _0x3e2b2a&&void 0x0!==(_0x479242=_0x3e2b2a['get'](_0x88340c,!0x1,_0x405de6))?_0x479242:_0x53d499[_0x240635]:(_0x2be55e=typeof _0x738b81,'string'===_0x2be55e&&(_0x479242=_0x4deaa9['exec'](_0x738b81))&&_0x479242[0x1]&&(_0x738b81=_0x5ae239(_0x88340c,_0x240635,_0x479242),_0x2be55e='number'),null!=_0x738b81&&_0x738b81===_0x738b81&&('number'===_0x2be55e&&(_0x738b81+=_0x479242&&_0x479242[0x3]||(_0xee4e97['cssNumber'][_0x15f3cb]?'':'px')),_0x486570['clearCloneStyle']||''!==_0x738b81||0x0!==_0x240635['indexOf']('background')||(_0x53d499[_0x240635]='inherit'),_0x3e2b2a&&'set'in _0x3e2b2a&&void 0x0===(_0x738b81=_0x3e2b2a['set'](_0x88340c,_0x738b81,_0x405de6))||(_0xa6fecc?_0x53d499['setProperty'](_0x240635,_0x738b81):_0x53d499[_0x240635]=_0x738b81)),void 0x0);

}
},'css':function(_0x361c87,_0x287034,_0x48782f,_0x17a4fb){
var _0x1663ff,_0x57ec18,_0x1d854e,_0x293b82=_0xee4e97['camelCase'](_0x287034);
return _0xfe2c3b['test'](_0x287034)||(_0x287034=_0x47a545(_0x293b82)),_0x1d854e=_0xee4e97['cssHooks'][_0x287034]||_0xee4e97['cssHooks'][_0x293b82],_0x1d854e&&'get'in _0x1d854e&&(_0x1663ff=_0x1d854e['get'](_0x361c87,!0x0,_0x48782f)),void 0x0===_0x1663ff&&(_0x1663ff=_0x284004(_0x361c87,_0x287034,_0x17a4fb)),'normal'===_0x1663ff&&_0x287034 in _0x2766f8&&(_0x1663ff=_0x2766f8[_0x287034]),''===_0x48782f||_0x48782f?(_0x57ec18=parseFloat(_0x1663ff),!0x0===_0x48782f||isFinite(_0x57ec18)?_0x57ec18||0x0:_0x1663ff):_0x1663ff;

}
});
_0xee4e97['each'](['height','width'],function(_0x10d046,_0x2ac72d){
_0xee4e97['cssHooks'][_0x2ac72d]={
'get':function(_0x4ea62f,_0x341ed1,_0x21c179){
if(_0x341ed1)return!_0x42270c['test'](_0xee4e97['css'](_0x4ea62f,'display'))||_0x4ea62f['getClientRects']()['length']&&_0x4ea62f['getBoundingClientRect']()['width']?_0x4a0417(_0x4ea62f,_0x2ac72d,_0x21c179):_0x4781f0(_0x4ea62f,_0x104a7a,function(){
return _0x4a0417(_0x4ea62f,_0x2ac72d,_0x21c179);

});

},'set':function(_0x2379e1,_0x369840,_0x3fae4a){
var _0x4ccbf9,_0x1ac96e=_0x3fae4a&&_0x1fa216(_0x2379e1);
_0x3fae4a=_0x3fae4a&&_0x22bb7a(_0x2379e1,_0x2ac72d,_0x3fae4a,'border-box'===_0xee4e97['css'](_0x2379e1,'boxSizing',!0x1,_0x1ac96e),_0x1ac96e);
return _0x3fae4a&&(_0x4ccbf9=_0x4deaa9['exec'](_0x369840))&&'px'!==(_0x4ccbf9[0x3]||'px')&&(_0x2379e1['style'][_0x2ac72d]=_0x369840,_0x369840=_0xee4e97['css'](_0x2379e1,_0x2ac72d)),_0x3dd733(_0x2379e1,_0x369840,_0x3fae4a);

}
};

});
_0xee4e97['cssHooks']['marginLeft']=_0x45db20(_0x486570['reliableMarginLeft'],function(_0x1c187e,_0x303639){
if(_0x303639)return(parseFloat(_0x284004(_0x1c187e,'marginLeft'))||_0x1c187e['getBoundingClientRect']()['left']-_0x4781f0(_0x1c187e,{
'marginLeft':0x0
},function(){
return _0x1c187e['getBoundingClientRect']()['left'];

}))+'px';

});
_0xee4e97['each']({
'margin':'','padding':'','border':'Width'
},function(_0x4a3061,_0x318c7c){
_0xee4e97['cssHooks'][_0x4a3061+_0x318c7c]={
'expand':function(_0x79f9cc){
var _0x5c10a2=0x0,_0x565abb={

};
for(_0x79f9cc='string'==typeof _0x79f9cc?_0x79f9cc['split']('\x20'):[_0x79f9cc];
0x4>_0x5c10a2;
_0x5c10a2++)_0x565abb[_0x4a3061+_0x58b69c[_0x5c10a2]+_0x318c7c]=_0x79f9cc[_0x5c10a2]||_0x79f9cc[_0x5c10a2-0x2]||_0x79f9cc[0x0];
return _0x565abb;

}
};
_0x4564ef['test'](_0x4a3061)||(_0xee4e97['cssHooks'][_0x4a3061+_0x318c7c]['set']=_0x3dd733);

});
_0xee4e97['fn']['extend']({
'css':function(_0x1f6ae0,_0x337378){
return _0x495a16(this,function(_0x26acef,_0x2c7a49,_0x5c1410){
var _0x17f3aa,_0x1a0251={

},_0x4abfbf=0x0;
if(Array['isArray'](_0x2c7a49)){
_0x5c1410=_0x1fa216(_0x26acef);
for(_0x17f3aa=_0x2c7a49['length'];
_0x4abfbf<_0x17f3aa;
_0x4abfbf++)_0x1a0251[_0x2c7a49[_0x4abfbf]]=_0xee4e97['css'](_0x26acef,_0x2c7a49[_0x4abfbf],!0x1,_0x5c1410);
return _0x1a0251;

}return void 0x0!==_0x5c1410?_0xee4e97['style'](_0x26acef,_0x2c7a49,_0x5c1410):_0xee4e97['css'](_0x26acef,_0x2c7a49);

},_0x1f6ae0,_0x337378,0x1<arguments['length']);

}
});
_0xee4e97['Tween']=_0x49e727;
_0x49e727['prototype']={
'constructor':_0x49e727,'init':function(_0x2662bb,_0x503ff0,_0x423884,_0x2bf146,_0x9c2b31,_0x2c91f2){
this['elem']=_0x2662bb;
this['prop']=_0x423884;
this['easing']=_0x9c2b31||_0xee4e97['easing']['_default'];
this['options']=_0x503ff0;
this['start']=this['now']=this['cur']();
this['end']=_0x2bf146;
this['unit']=_0x2c91f2||(_0xee4e97['cssNumber'][_0x423884]?'':'px');

},'cur':function(){
var _0xa3c874=_0x49e727['propHooks'][this['prop']];
return _0xa3c874&&_0xa3c874['get']?_0xa3c874['get'](this):_0x49e727['propHooks']['_default']['get'](this);

},'run':function(_0x4d05c5){
var _0x3c3896,_0x2f7684=_0x49e727['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x3c3896=_0xee4e97['easing'][this['easing']](_0x4d05c5,this['options']['duration']*_0x4d05c5,0x0,0x1,this['options']['duration']):this['pos']=_0x3c3896=_0x4d05c5,this['now']=(this['end']-this['start'])*_0x3c3896+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x2f7684&&_0x2f7684['set']?_0x2f7684['set'](this):_0x49e727['propHooks']['_default']['set'](this),this;

}
};
_0x49e727['prototype']['init']['prototype']=_0x49e727['prototype'];
_0x49e727['propHooks']={
'_default':{
'get':function(_0x521d16){
var _0x3399be;
return 0x1!==_0x521d16['elem']['nodeType']||null!=_0x521d16['elem'][_0x521d16['prop']]&&null==_0x521d16['elem']['style'][_0x521d16['prop']]?_0x521d16['elem'][_0x521d16['prop']]:(_0x3399be=_0xee4e97['css'](_0x521d16['elem'],_0x521d16['prop'],''),_0x3399be&&'auto'!==_0x3399be?_0x3399be:0x0);

},'set':function(_0x4b658e){
_0xee4e97['fx']['step'][_0x4b658e['prop']]?_0xee4e97['fx']['step'][_0x4b658e['prop']](_0x4b658e):0x1!==_0x4b658e['elem']['nodeType']||null==_0x4b658e['elem']['style'][_0xee4e97['cssProps'][_0x4b658e['prop']]]&&!_0xee4e97['cssHooks'][_0x4b658e['prop']]?_0x4b658e['elem'][_0x4b658e['prop']]=_0x4b658e['now']:_0xee4e97['style'](_0x4b658e['elem'],_0x4b658e['prop'],_0x4b658e['now']+_0x4b658e['unit']);

}
}
};
_0x49e727['propHooks']['scrollTop']=_0x49e727['propHooks']['scrollLeft']={
'set':function(_0x52c61d){
_0x52c61d['elem']['nodeType']&&_0x52c61d['elem']['parentNode']&&(_0x52c61d['elem'][_0x52c61d['prop']]=_0x52c61d['now']);

}
};
_0xee4e97['easing']={
'linear':function(_0x1d40f3){
return _0x1d40f3;

},'swing':function(_0x27d7c7){
return 0.5-Math['cos'](_0x27d7c7*Math['PI'])/0x2;

},'_default':'swing'
};
_0xee4e97['fx']=_0x49e727['prototype']['init'];
_0xee4e97['fx']['step']={

};
var _0x3c7286,_0x503766,_0x88cbe7=/^(?:toggle|show|hide)$/,_0x5f40ec=/queueHooks$/;
_0xee4e97['Animation']=_0xee4e97['extend'](_0x395096,{
'tweeners':{
'*':[function(_0x36513c,_0x505dca){
var _0x11849c=this['createTween'](_0x36513c,_0x505dca);
return _0x5ae239(_0x11849c['elem'],_0x36513c,_0x4deaa9['exec'](_0x505dca),_0x11849c),_0x11849c;

}]
},'tweener':function(_0x53dc2b,_0x346370){
_0xee4e97['isFunction'](_0x53dc2b)?(_0x346370=_0x53dc2b,_0x53dc2b=['*']):_0x53dc2b=_0x53dc2b['match'](_0x1af325);
for(var _0x465a43,_0x2b8cdb=0x0,_0x1bad93=_0x53dc2b['length'];
_0x2b8cdb<_0x1bad93;
_0x2b8cdb++)_0x465a43=_0x53dc2b[_0x2b8cdb],_0x395096['tweeners'][_0x465a43]=_0x395096['tweeners'][_0x465a43]||[],_0x395096['tweeners'][_0x465a43]['unshift'](_0x346370);

},'prefilters':[function(_0xe6f2d5,_0x43c736,_0x5479a9){
var _0x2113b0,_0x25ddb0,_0x46beac,_0x202c74,_0x342418,_0xd53680,_0x41800c,_0x391a9d,_0x1a2328='width'in _0x43c736||'height'in _0x43c736,_0xca6351=this,_0x1f3a89={

},_0x574ae0=_0xe6f2d5['style'],_0x24c832=_0xe6f2d5['nodeType']&&_0x3ed511(_0xe6f2d5),_0x5533db=_0x4db9b3['get'](_0xe6f2d5,'fxshow');
_0x5479a9['queue']||(_0x202c74=_0xee4e97['_queueHooks'](_0xe6f2d5,'fx'),null==_0x202c74['unqueued']&&(_0x202c74['unqueued']=0x0,_0x342418=_0x202c74['empty']['fire'],_0x202c74['empty']['fire']=function(){
_0x202c74['unqueued']||_0x342418();

}),_0x202c74['unqueued']++,_0xca6351['always'](function(){
_0xca6351['always'](function(){
_0x202c74['unqueued']--;
_0xee4e97['queue'](_0xe6f2d5,'fx')['length']||_0x202c74['empty']['fire']();

});

}));
for(_0x2113b0 in _0x43c736)if(_0x25ddb0=_0x43c736[_0x2113b0],_0x88cbe7['test'](_0x25ddb0)){
if(delete _0x43c736[_0x2113b0],_0x46beac=_0x46beac||'toggle'===_0x25ddb0,_0x25ddb0===(_0x24c832?'hide':'show')){
if('show'!==_0x25ddb0||!_0x5533db||void 0x0===_0x5533db[_0x2113b0])continue;
_0x24c832=!0x0;

}_0x1f3a89[_0x2113b0]=_0x5533db&&_0x5533db[_0x2113b0]||_0xee4e97['style'](_0xe6f2d5,_0x2113b0);

}if(_0xd53680=!_0xee4e97['isEmptyObject'](_0x43c736),_0xd53680||!_0xee4e97['isEmptyObject'](_0x1f3a89))for(_0x2113b0 in(_0x1a2328&&0x1===_0xe6f2d5['nodeType']&&(_0x5479a9['overflow']=[_0x574ae0['overflow'],_0x574ae0['overflowX'],_0x574ae0['overflowY']],_0x41800c=_0x5533db&&_0x5533db['display'],null==_0x41800c&&(_0x41800c=_0x4db9b3['get'](_0xe6f2d5,'display')),_0x391a9d=_0xee4e97['css'](_0xe6f2d5,'display'),'none'===_0x391a9d&&(_0x41800c?_0x391a9d=_0x41800c:(_0x14fba3([_0xe6f2d5],!0x0),_0x41800c=_0xe6f2d5['style']['display']||_0x41800c,_0x391a9d=_0xee4e97['css'](_0xe6f2d5,'display'),_0x14fba3([_0xe6f2d5]))),('inline'===_0x391a9d||'inline-block'===_0x391a9d&&null!=_0x41800c)&&'none'===_0xee4e97['css'](_0xe6f2d5,'float')&&(_0xd53680||(_0xca6351['done'](function(){
_0x574ae0['display']=_0x41800c;

}),null==_0x41800c&&(_0x391a9d=_0x574ae0['display'],_0x41800c='none'===_0x391a9d?'':_0x391a9d)),_0x574ae0['display']='inline-block')),_0x5479a9['overflow']&&(_0x574ae0['overflow']='hidden',_0xca6351['always'](function(){
_0x574ae0['overflow']=_0x5479a9['overflow'][0x0];
_0x574ae0['overflowX']=_0x5479a9['overflow'][0x1];
_0x574ae0['overflowY']=_0x5479a9['overflow'][0x2];

})),_0xd53680=!0x1,_0x1f3a89))_0xd53680||(_0x5533db?'hidden'in _0x5533db&&(_0x24c832=_0x5533db['hidden']):_0x5533db=_0x4db9b3['access'](_0xe6f2d5,'fxshow',{
'display':_0x41800c
}),_0x46beac&&(_0x5533db['hidden']=!_0x24c832),_0x24c832&&_0x14fba3([_0xe6f2d5],!0x0),_0xca6351['done'](function(){
_0x24c832||_0x14fba3([_0xe6f2d5]);
_0x4db9b3['remove'](_0xe6f2d5,'fxshow');
for(_0x2113b0 in _0x1f3a89)_0xee4e97['style'](_0xe6f2d5,_0x2113b0,_0x1f3a89[_0x2113b0]);

})),_0xd53680=_0x1784cb(_0x24c832?_0x5533db[_0x2113b0]:0x0,_0x2113b0,_0xca6351),_0x2113b0 in _0x5533db||(_0x5533db[_0x2113b0]=_0xd53680['start'],_0x24c832&&(_0xd53680['end']=_0xd53680['start'],_0xd53680['start']=0x0));

}],'prefilter':function(_0x235fa1,_0x4cdd37){
_0x4cdd37?_0x395096['prefilters']['unshift'](_0x235fa1):_0x395096['prefilters']['push'](_0x235fa1);

}
});
_0xee4e97['speed']=function(_0x14a5ea,_0x361d55,_0x324831){
var _0x9e39cf=_0x14a5ea&&'object'==typeof _0x14a5ea?_0xee4e97['extend']({

},_0x14a5ea):{
'complete':_0x324831||!_0x324831&&_0x361d55||_0xee4e97['isFunction'](_0x14a5ea)&&_0x14a5ea,'duration':_0x14a5ea,'easing':_0x324831&&_0x361d55||_0x361d55&&!_0xee4e97['isFunction'](_0x361d55)&&_0x361d55
};
return _0xee4e97['fx']['off']?_0x9e39cf['duration']=0x0:'number'!=typeof _0x9e39cf['duration']&&(_0x9e39cf['duration']in _0xee4e97['fx']['speeds']?_0x9e39cf['duration']=_0xee4e97['fx']['speeds'][_0x9e39cf['duration']]:_0x9e39cf['duration']=_0xee4e97['fx']['speeds']['_default']),null!=_0x9e39cf['queue']&&!0x0!==_0x9e39cf['queue']||(_0x9e39cf['queue']='fx'),_0x9e39cf['old']=_0x9e39cf['complete'],_0x9e39cf['complete']=function(){
_0xee4e97['isFunction'](_0x9e39cf['old'])&&_0x9e39cf['old']['call'](this);
_0x9e39cf['queue']&&_0xee4e97['dequeue'](this,_0x9e39cf['queue']);

},_0x9e39cf;

};
_0xee4e97['fn']['extend']({
'fadeTo':function(_0x8a3f7e,_0x541564,_0x586b51,_0x1858f7){
return this['filter'](_0x3ed511)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x541564
},_0x8a3f7e,_0x586b51,_0x1858f7);

},'animate':function(_0x4f8ac0,_0x5c7206,_0x394fc1,_0x58ae7d){
var _0x519987=_0xee4e97['isEmptyObject'](_0x4f8ac0),_0x5f4b42=_0xee4e97['speed'](_0x5c7206,_0x394fc1,_0x58ae7d);
_0x5c7206=function(){
var _0x5b4950=_0x395096(this,_0xee4e97['extend']({

},_0x4f8ac0),_0x5f4b42);
(_0x519987||_0x4db9b3['get'](this,'finish'))&&_0x5b4950['stop'](!0x0);

};
return _0x5c7206['finish']=_0x5c7206,_0x519987||!0x1===_0x5f4b42['queue']?this['each'](_0x5c7206):this['queue'](_0x5f4b42['queue'],_0x5c7206);

},'stop':function(_0xfb0352,_0x8a79c6,_0x56f08f){
var _0xce64f8=function(_0x24565c){
var _0x125ead=_0x24565c['stop'];
delete _0x24565c['stop'];
_0x125ead(_0x56f08f);

};
return'string'!=typeof _0xfb0352&&(_0x56f08f=_0x8a79c6,_0x8a79c6=_0xfb0352,_0xfb0352=void 0x0),_0x8a79c6&&!0x1!==_0xfb0352&&this['queue'](_0xfb0352||'fx',[]),this['each'](function(){
var _0x1a1a74=!0x0,_0x18cc0d=null!=_0xfb0352&&_0xfb0352+'queueHooks',_0x265e3a=_0xee4e97['timers'],_0x5d23cf=_0x4db9b3['get'](this);
if(_0x18cc0d)_0x5d23cf[_0x18cc0d]&&_0x5d23cf[_0x18cc0d]['stop']&&_0xce64f8(_0x5d23cf[_0x18cc0d]);
else for(_0x18cc0d in _0x5d23cf)_0x5d23cf[_0x18cc0d]&&_0x5d23cf[_0x18cc0d]['stop']&&_0x5f40ec['test'](_0x18cc0d)&&_0xce64f8(_0x5d23cf[_0x18cc0d]);
for(_0x18cc0d=_0x265e3a['length'];
_0x18cc0d--;
)_0x265e3a[_0x18cc0d]['elem']!==this||null!=_0xfb0352&&_0x265e3a[_0x18cc0d]['queue']!==_0xfb0352||(_0x265e3a[_0x18cc0d]['anim']['stop'](_0x56f08f),_0x1a1a74=!0x1,_0x265e3a['splice'](_0x18cc0d,0x1));
!_0x1a1a74&&_0x56f08f||_0xee4e97['dequeue'](this,_0xfb0352);

});

},'finish':function(_0x58b5c7){
return!0x1!==_0x58b5c7&&(_0x58b5c7=_0x58b5c7||'fx'),this['each'](function(){
var _0x689a9a,_0x54fd32=_0x4db9b3['get'](this),_0x313884=_0x54fd32[_0x58b5c7+'queue'];
_0x689a9a=_0x54fd32[_0x58b5c7+'queueHooks'];
var _0x427f9c=_0xee4e97['timers'],_0x1c66a3=_0x313884?_0x313884['length']:0x0;
_0x54fd32['finish']=!0x0;
_0xee4e97['queue'](this,_0x58b5c7,[]);
_0x689a9a&&_0x689a9a['stop']&&_0x689a9a['stop']['call'](this,!0x0);
for(_0x689a9a=_0x427f9c['length'];
_0x689a9a--;
)_0x427f9c[_0x689a9a]['elem']===this&&_0x427f9c[_0x689a9a]['queue']===_0x58b5c7&&(_0x427f9c[_0x689a9a]['anim']['stop'](!0x0),_0x427f9c['splice'](_0x689a9a,0x1));
for(_0x689a9a=0x0;
_0x689a9a<_0x1c66a3;
_0x689a9a++)_0x313884[_0x689a9a]&&_0x313884[_0x689a9a]['finish']&&_0x313884[_0x689a9a]['finish']['call'](this);
delete _0x54fd32['finish'];

});

}
});
_0xee4e97['each'](['toggle','show','hide'],function(_0xf413b7,_0x3a1d8a){
var _0x514683=_0xee4e97['fn'][_0x3a1d8a];
_0xee4e97['fn'][_0x3a1d8a]=function(_0x340306,_0xae428f,_0x5d4719){
return null==_0x340306||'boolean'==typeof _0x340306?_0x514683['apply'](this,arguments):this['animate'](_0x3c1d15(_0x3a1d8a,!0x0),_0x340306,_0xae428f,_0x5d4719);

};

});
_0xee4e97['each']({
'slideDown':_0x3c1d15('show'),'slideUp':_0x3c1d15('hide'),'slideToggle':_0x3c1d15('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x120409,_0x2c7dae){
_0xee4e97['fn'][_0x120409]=function(_0x53aad5,_0x2278f2,_0x15f3c1){
return this['animate'](_0x2c7dae,_0x53aad5,_0x2278f2,_0x15f3c1);

};

});
_0xee4e97['timers']=[];
_0xee4e97['fx']['tick']=function(){
var _0x19eb34,_0x50a56d=0x0,_0x5d93eb=_0xee4e97['timers'];
for(_0x3c7286=_0xee4e97['now']();
_0x50a56d<_0x5d93eb['length'];
_0x50a56d++)_0x19eb34=_0x5d93eb[_0x50a56d],_0x19eb34()||_0x5d93eb[_0x50a56d]!==_0x19eb34||_0x5d93eb['splice'](_0x50a56d--,0x1);
_0x5d93eb['length']||_0xee4e97['fx']['stop']();
_0x3c7286=void 0x0;

};
_0xee4e97['fx']['timer']=function(_0x21fd5a){
_0xee4e97['timers']['push'](_0x21fd5a);
_0xee4e97['fx']['start']();

};
_0xee4e97['fx']['interval']=0xd;
_0xee4e97['fx']['start']=function(){
_0x503766||(_0x503766=!0x0,_0x414d73());

};
_0xee4e97['fx']['stop']=function(){
_0x503766=null;

};
_0xee4e97['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0xee4e97['fn']['delay']=function(_0x2b80f5,_0x587294){
return _0x2b80f5=_0xee4e97['fx']?_0xee4e97['fx']['speeds'][_0x2b80f5]||_0x2b80f5:_0x2b80f5,_0x587294=_0x587294||'fx',this['queue'](_0x587294,function(_0x4beda7,_0x27874b){
var _0x49a0ad=_0x56f4dd['setTimeout'](_0x4beda7,_0x2b80f5);
_0x27874b['stop']=function(){
_0x56f4dd['clearTimeout'](_0x49a0ad);

};

});

};
var _0x62503e=_0x13c32f['createElement']('input'),_0x4eea14=_0x13c32f['createElement']('select')['appendChild'](_0x13c32f['createElement']('option'));
_0x62503e['type']='checkbox';
_0x486570['checkOn']=''!==_0x62503e['value'];
_0x486570['optSelected']=_0x4eea14['selected'];
_0x62503e=_0x13c32f['createElement']('input');
_0x62503e['value']='t';
_0x62503e['type']='radio';
_0x486570['radioValue']='t'===_0x62503e['value'];
var _0x170a8e,_0x1bea2e=_0xee4e97['expr']['attrHandle'];
_0xee4e97['fn']['extend']({
'attr':function(_0x353e71,_0x10f091){
return _0x495a16(this,_0xee4e97['attr'],_0x353e71,_0x10f091,0x1<arguments['length']);

},'removeAttr':function(_0x792b10){
return this['each'](function(){
_0xee4e97['removeAttr'](this,_0x792b10);

});

}
});
_0xee4e97['extend']({
'attr':function(_0x5060b9,_0x52f6e9,_0x5db6b4){
var _0xdd76b3,_0x553fd7,_0xd609cb=_0x5060b9['nodeType'];
if(0x3!==_0xd609cb&&0x8!==_0xd609cb&&0x2!==_0xd609cb)return'undefined'==typeof _0x5060b9['getAttribute']?_0xee4e97['prop'](_0x5060b9,_0x52f6e9,_0x5db6b4):(0x1===_0xd609cb&&_0xee4e97['isXMLDoc'](_0x5060b9)||(_0x553fd7=_0xee4e97['attrHooks'][_0x52f6e9['toLowerCase']()]||(_0xee4e97['expr']['match']['bool']['test'](_0x52f6e9)?_0x170a8e:void 0x0)),void 0x0!==_0x5db6b4?null===_0x5db6b4?void _0xee4e97['removeAttr'](_0x5060b9,_0x52f6e9):_0x553fd7&&'set'in _0x553fd7&&void 0x0!==(_0xdd76b3=_0x553fd7['set'](_0x5060b9,_0x5db6b4,_0x52f6e9))?_0xdd76b3:(_0x5060b9['setAttribute'](_0x52f6e9,_0x5db6b4+''),_0x5db6b4):_0x553fd7&&'get'in _0x553fd7&&null!==(_0xdd76b3=_0x553fd7['get'](_0x5060b9,_0x52f6e9))?_0xdd76b3:(_0xdd76b3=_0xee4e97['find']['attr'](_0x5060b9,_0x52f6e9),null==_0xdd76b3?void 0x0:_0xdd76b3));

},'attrHooks':{
'type':{
'set':function(_0x1f8825,_0x6403b7){
if(!_0x486570['radioValue']&&'radio'===_0x6403b7&&_0x17f511(_0x1f8825,'input')){
var _0x515f04=_0x1f8825['value'];
return _0x1f8825['setAttribute']('type',_0x6403b7),_0x515f04&&(_0x1f8825['value']=_0x515f04),_0x6403b7;

}
}
}
},'removeAttr':function(_0x242c2a,_0x1a425c){
var _0x5e67ec,_0x38b19c=0x0,_0x3a584d=_0x1a425c&&_0x1a425c['match'](_0x1af325);
if(_0x3a584d&&0x1===_0x242c2a['nodeType'])for(;
_0x5e67ec=_0x3a584d[_0x38b19c++];
)_0x242c2a['removeAttribute'](_0x5e67ec);

}
});
_0x170a8e={
'set':function(_0x4e82e4,_0x4db428,_0x346328){
return!0x1===_0x4db428?_0xee4e97['removeAttr'](_0x4e82e4,_0x346328):_0x4e82e4['setAttribute'](_0x346328,_0x346328),_0x346328;

}
};
_0xee4e97['each'](_0xee4e97['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x1af4da,_0x55cb91){
var _0x211a7c=_0x1bea2e[_0x55cb91]||_0xee4e97['find']['attr'];
_0x1bea2e[_0x55cb91]=function(_0x43867b,_0x1e78d2,_0x242b91){
var _0x350fdd,_0xf65d5,_0x9996e8=_0x1e78d2['toLowerCase']();
return _0x242b91||(_0xf65d5=_0x1bea2e[_0x9996e8],_0x1bea2e[_0x9996e8]=_0x350fdd,_0x350fdd=null!=_0x211a7c(_0x43867b,_0x1e78d2,_0x242b91)?_0x9996e8:null,_0x1bea2e[_0x9996e8]=_0xf65d5),_0x350fdd;

};

});
var _0x2bd219=/^(?:input|select|textarea|button)$/i,_0x56acbf=/^(?:a|area)$/i;
_0xee4e97['fn']['extend']({
'prop':function(_0x2c2f69,_0x5a7cc0){
return _0x495a16(this,_0xee4e97['prop'],_0x2c2f69,_0x5a7cc0,0x1<arguments['length']);

},'removeProp':function(_0x1efab3){
return this['each'](function(){
delete this[_0xee4e97['propFix'][_0x1efab3]||_0x1efab3];

});

}
});
_0xee4e97['extend']({
'prop':function(_0x227664,_0x49cff4,_0x2759a8){
var _0x1a526c,_0x580d78,_0x28a96a=_0x227664['nodeType'];
if(0x3!==_0x28a96a&&0x8!==_0x28a96a&&0x2!==_0x28a96a)return 0x1===_0x28a96a&&_0xee4e97['isXMLDoc'](_0x227664)||(_0x49cff4=_0xee4e97['propFix'][_0x49cff4]||_0x49cff4,_0x580d78=_0xee4e97['propHooks'][_0x49cff4]),void 0x0!==_0x2759a8?_0x580d78&&'set'in _0x580d78&&void 0x0!==(_0x1a526c=_0x580d78['set'](_0x227664,_0x2759a8,_0x49cff4))?_0x1a526c:_0x227664[_0x49cff4]=_0x2759a8:_0x580d78&&'get'in _0x580d78&&null!==(_0x1a526c=_0x580d78['get'](_0x227664,_0x49cff4))?_0x1a526c:_0x227664[_0x49cff4];

},'propHooks':{
'tabIndex':{
'get':function(_0x3c0b86){
var _0x3d50b8=_0xee4e97['find']['attr'](_0x3c0b86,'tabindex');
return _0x3d50b8?parseInt(_0x3d50b8,0xa):_0x2bd219['test'](_0x3c0b86['nodeName'])||_0x56acbf['test'](_0x3c0b86['nodeName'])&&_0x3c0b86['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x486570['optSelected']||(_0xee4e97['propHooks']['selected']={
'get':function(_0x1735af){
_0x1735af=_0x1735af['parentNode'];
return _0x1735af&&_0x1735af['parentNode']&&_0x1735af['parentNode']['selectedIndex'],null;

},'set':function(_0x1dc88a){
_0x1dc88a=_0x1dc88a['parentNode'];
_0x1dc88a&&(_0x1dc88a['selectedIndex'],_0x1dc88a['parentNode']&&_0x1dc88a['parentNode']['selectedIndex']);

}
});
_0xee4e97['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0xee4e97['propFix'][this['toLowerCase']()]=this;

});
_0xee4e97['fn']['extend']({
'addClass':function(_0x1ef3db){
var _0x222773,_0x439ca9,_0x294da9,_0x87c8d2,_0x47b67f,_0x1ca141,_0x16992b=0x0;
if(_0xee4e97['isFunction'](_0x1ef3db))return this['each'](function(_0x4b2aa9){
_0xee4e97(this)['addClass'](_0x1ef3db['call'](this,_0x4b2aa9,_0x70a3a7(this)));

});
if('string'==typeof _0x1ef3db&&_0x1ef3db)for(_0x222773=_0x1ef3db['match'](_0x1af325)||[];
_0x439ca9=this[_0x16992b++];
)if(_0x87c8d2=_0x70a3a7(_0x439ca9),_0x294da9=0x1===_0x439ca9['nodeType']&&'\x20'+_0x1eed41(_0x87c8d2)+'\x20'){
for(_0x1ca141=0x0;
_0x47b67f=_0x222773[_0x1ca141++];
)0x0>_0x294da9['indexOf']('\x20'+_0x47b67f+'\x20')&&(_0x294da9+=_0x47b67f+'\x20');
_0x294da9=_0x1eed41(_0x294da9);
_0x87c8d2!==_0x294da9&&_0x439ca9['setAttribute']('class',_0x294da9);

}return this;

},'removeClass':function(_0x30d582){
var _0x1387fa,_0x5a7102,_0xc4ca4,_0xeed44b,_0x5a88b0,_0x44cc86,_0x16bc3d=0x0;
if(_0xee4e97['isFunction'](_0x30d582))return this['each'](function(_0x38c9da){
_0xee4e97(this)['removeClass'](_0x30d582['call'](this,_0x38c9da,_0x70a3a7(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x30d582&&_0x30d582)for(_0x1387fa=_0x30d582['match'](_0x1af325)||[];
_0x5a7102=this[_0x16bc3d++];
)if(_0xeed44b=_0x70a3a7(_0x5a7102),_0xc4ca4=0x1===_0x5a7102['nodeType']&&'\x20'+_0x1eed41(_0xeed44b)+'\x20'){
for(_0x44cc86=0x0;
_0x5a88b0=_0x1387fa[_0x44cc86++];
)for(;
-0x1<_0xc4ca4['indexOf']('\x20'+_0x5a88b0+'\x20');
)_0xc4ca4=_0xc4ca4['replace']('\x20'+_0x5a88b0+'\x20','\x20');
_0xc4ca4=_0x1eed41(_0xc4ca4);
_0xeed44b!==_0xc4ca4&&_0x5a7102['setAttribute']('class',_0xc4ca4);

}return this;

},'toggleClass':function(_0x1f7597,_0x17a178){
var _0xe8b916=typeof _0x1f7597;
return'boolean'==typeof _0x17a178&&'string'===_0xe8b916?_0x17a178?this['addClass'](_0x1f7597):this['removeClass'](_0x1f7597):_0xee4e97['isFunction'](_0x1f7597)?this['each'](function(_0x35ab30){
_0xee4e97(this)['toggleClass'](_0x1f7597['call'](this,_0x35ab30,_0x70a3a7(this),_0x17a178),_0x17a178);

}):this['each'](function(){
var _0x1475cc,_0xe353ff,_0xa07592,_0x5ee51a;
if('string'===_0xe8b916){
_0xe353ff=0x0;
_0xa07592=_0xee4e97(this);
for(_0x5ee51a=_0x1f7597['match'](_0x1af325)||[];
_0x1475cc=_0x5ee51a[_0xe353ff++];
)_0xa07592['hasClass'](_0x1475cc)?_0xa07592['removeClass'](_0x1475cc):_0xa07592['addClass'](_0x1475cc);

}else void 0x0!==_0x1f7597&&'boolean'!==_0xe8b916||(_0x1475cc=_0x70a3a7(this),_0x1475cc&&_0x4db9b3['set'](this,'__className__',_0x1475cc),this['setAttribute']&&this['setAttribute']('class',_0x1475cc||!0x1===_0x1f7597?'':_0x4db9b3['get'](this,'__className__')||''));

});

},'hasClass':function(_0x218ad4){
var _0x35530d,_0x2ef048=0x0;
for(_0x218ad4='\x20'+_0x218ad4+'\x20';
_0x35530d=this[_0x2ef048++];
)if(0x1===_0x35530d['nodeType']&&-0x1<('\x20'+_0x1eed41(_0x70a3a7(_0x35530d))+'\x20')['indexOf'](_0x218ad4))return!0x0;
return!0x1;

}
});
var _0x14b3aa=/\r/g;
_0xee4e97['fn']['extend']({
'val':function(_0x1e70d3){
var _0x31edfd,_0x5d7317,_0x5301e5,_0x53606c=this[0x0];
if(arguments['length'])return _0x5301e5=_0xee4e97['isFunction'](_0x1e70d3),this['each'](function(_0x47d07f){
var _0x386ff4;
0x1===this['nodeType']&&(_0x386ff4=_0x5301e5?_0x1e70d3['call'](this,_0x47d07f,_0xee4e97(this)['val']()):_0x1e70d3,null==_0x386ff4?_0x386ff4='':'number'==typeof _0x386ff4?_0x386ff4+='':Array['isArray'](_0x386ff4)&&(_0x386ff4=_0xee4e97['map'](_0x386ff4,function(_0x593ba9){
return null==_0x593ba9?'':_0x593ba9+'';

})),_0x31edfd=_0xee4e97['valHooks'][this['type']]||_0xee4e97['valHooks'][this['nodeName']['toLowerCase']()],_0x31edfd&&'set'in _0x31edfd&&void 0x0!==_0x31edfd['set'](this,_0x386ff4,'value')||(this['value']=_0x386ff4));

});
if(_0x53606c)return _0x31edfd=_0xee4e97['valHooks'][_0x53606c['type']]||_0xee4e97['valHooks'][_0x53606c['nodeName']['toLowerCase']()],_0x31edfd&&'get'in _0x31edfd&&void 0x0!==(_0x5d7317=_0x31edfd['get'](_0x53606c,'value'))?_0x5d7317:(_0x5d7317=_0x53606c['value'],'string'==typeof _0x5d7317?_0x5d7317['replace'](_0x14b3aa,''):null==_0x5d7317?'':_0x5d7317);

}
});
_0xee4e97['extend']({
'valHooks':{
'option':{
'get':function(_0x5a7eae){
var _0x52975f=_0xee4e97['find']['attr'](_0x5a7eae,'value');
return null!=_0x52975f?_0x52975f:_0x1eed41(_0xee4e97['text'](_0x5a7eae));

}
},'select':{
'get':function(_0x21af7b){
var _0x259888,_0x1fc359,_0x5134c7=_0x21af7b['options'],_0x274132=_0x21af7b['selectedIndex'],_0x266266='select-one'===_0x21af7b['type'],_0x39cf20=_0x266266?null:[],_0x3c9b53=_0x266266?_0x274132+0x1:_0x5134c7['length'];
for(_0x1fc359=0x0>_0x274132?_0x3c9b53:_0x266266?_0x274132:0x0;
_0x1fc359<_0x3c9b53;
_0x1fc359++)if(_0x259888=_0x5134c7[_0x1fc359],(_0x259888['selected']||_0x1fc359===_0x274132)&&!_0x259888['disabled']&&(!_0x259888['parentNode']['disabled']||!_0x17f511(_0x259888['parentNode'],'optgroup'))){
if(_0x21af7b=_0xee4e97(_0x259888)['val'](),_0x266266)return _0x21af7b;
_0x39cf20['push'](_0x21af7b);

}return _0x39cf20;

},'set':function(_0x4aaebb,_0xf49505){
for(var _0x310e11,_0x468547,_0x322c9b=_0x4aaebb['options'],_0x2f23cc=_0xee4e97['makeArray'](_0xf49505),_0x1058d4=_0x322c9b['length'];
_0x1058d4--;
)_0x468547=_0x322c9b[_0x1058d4],(_0x468547['selected']=-0x1<_0xee4e97['inArray'](_0xee4e97['valHooks']['option']['get'](_0x468547),_0x2f23cc))&&(_0x310e11=!0x0);
return _0x310e11||(_0x4aaebb['selectedIndex']=-0x1),_0x2f23cc;

}
}
}
});
_0xee4e97['each'](['radio','checkbox'],function(){
_0xee4e97['valHooks'][this]={
'set':function(_0x318c8e,_0x5b07b0){
if(Array['isArray'](_0x5b07b0))return _0x318c8e['checked']=-0x1<_0xee4e97['inArray'](_0xee4e97(_0x318c8e)['val'](),_0x5b07b0);

}
};
_0x486570['checkOn']||(_0xee4e97['valHooks'][this]['get']=function(_0x45a32a){
return null===_0x45a32a['getAttribute']('value')?'on':_0x45a32a['value'];

});

});
var _0x4ab0eb=/^(?:focusinfocus|focusoutblur)$/;
_0xee4e97['extend'](_0xee4e97['event'],{
'trigger':function(_0x292a54,_0x3ae5d5,_0x574de2,_0x4b419e){
var _0x2ec6c1,_0xdfd6c8,_0x5f2e83,_0x4c43f4,_0x22d2f5,_0x6fa65d,_0x71a652,_0x3f8897=[_0x574de2||_0x13c32f],_0x4cc85a=_0x2d6c47['call'](_0x292a54,'type')?_0x292a54['type']:_0x292a54;
_0x2ec6c1=_0x2d6c47['call'](_0x292a54,'namespace')?_0x292a54['namespace']['split']('.'):[];
if(_0xdfd6c8=_0x5f2e83=_0x574de2=_0x574de2||_0x13c32f,0x3!==_0x574de2['nodeType']&&0x8!==_0x574de2['nodeType']&&!_0x4ab0eb['test'](_0x4cc85a+_0xee4e97['event']['triggered'])&&(-0x1<_0x4cc85a['indexOf']('.')&&(_0x2ec6c1=_0x4cc85a['split']('.'),_0x4cc85a=_0x2ec6c1['shift'](),_0x2ec6c1['sort']()),_0x22d2f5=0x0>_0x4cc85a['indexOf'](':')&&'on'+_0x4cc85a,_0x292a54=_0x292a54[_0xee4e97['expando']]?_0x292a54:new _0xee4e97['Event'](_0x4cc85a,'object'==typeof _0x292a54&&_0x292a54),_0x292a54['isTrigger']=_0x4b419e?0x2:0x3,_0x292a54['namespace']=_0x2ec6c1['join']('.'),_0x292a54['rnamespace']=_0x292a54['namespace']?RegExp('(^|\x5c.)'+_0x2ec6c1['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x292a54['result']=void 0x0,_0x292a54['target']||(_0x292a54['target']=_0x574de2),_0x3ae5d5=null==_0x3ae5d5?[_0x292a54]:_0xee4e97['makeArray'](_0x3ae5d5,[_0x292a54]),_0x71a652=_0xee4e97['event']['special'][_0x4cc85a]||{

},_0x4b419e||!_0x71a652['trigger']||!0x1!==_0x71a652['trigger']['apply'](_0x574de2,_0x3ae5d5))){
if(!_0x4b419e&&!_0x71a652['noBubble']&&!_0xee4e97['isWindow'](_0x574de2)){
_0x4c43f4=_0x71a652['delegateType']||_0x4cc85a;
for(_0x4ab0eb['test'](_0x4c43f4+_0x4cc85a)||(_0xdfd6c8=_0xdfd6c8['parentNode']);
_0xdfd6c8;
_0xdfd6c8=_0xdfd6c8['parentNode'])_0x3f8897['push'](_0xdfd6c8),_0x5f2e83=_0xdfd6c8;
_0x5f2e83===(_0x574de2['ownerDocument']||_0x13c32f)&&_0x3f8897['push'](_0x5f2e83['defaultView']||_0x5f2e83['parentWindow']||_0x56f4dd);

}for(_0x2ec6c1=0x0;
(_0xdfd6c8=_0x3f8897[_0x2ec6c1++])&&!_0x292a54['isPropagationStopped']();
)_0x292a54['type']=0x1<_0x2ec6c1?_0x4c43f4:_0x71a652['bindType']||_0x4cc85a,(_0x6fa65d=(_0x4db9b3['get'](_0xdfd6c8,'events')||{

})[_0x292a54['type']]&&_0x4db9b3['get'](_0xdfd6c8,'handle'))&&_0x6fa65d['apply'](_0xdfd6c8,_0x3ae5d5),(_0x6fa65d=_0x22d2f5&&_0xdfd6c8[_0x22d2f5])&&_0x6fa65d['apply']&&_0x2bcc24(_0xdfd6c8)&&(_0x292a54['result']=_0x6fa65d['apply'](_0xdfd6c8,_0x3ae5d5),!0x1===_0x292a54['result']&&_0x292a54['preventDefault']());
return _0x292a54['type']=_0x4cc85a,_0x4b419e||_0x292a54['isDefaultPrevented']()||_0x71a652['_default']&&!0x1!==_0x71a652['_default']['apply'](_0x3f8897['pop'](),_0x3ae5d5)||!_0x2bcc24(_0x574de2)||_0x22d2f5&&_0xee4e97['isFunction'](_0x574de2[_0x4cc85a])&&!_0xee4e97['isWindow'](_0x574de2)&&(_0x5f2e83=_0x574de2[_0x22d2f5],_0x5f2e83&&(_0x574de2[_0x22d2f5]=null),_0xee4e97['event']['triggered']=_0x4cc85a,_0x574de2[_0x4cc85a](),_0xee4e97['event']['triggered']=void 0x0,_0x5f2e83&&(_0x574de2[_0x22d2f5]=_0x5f2e83)),_0x292a54['result'];

}
},'simulate':function(_0x552c81,_0x3d53e1,_0x487992){
_0x552c81=_0xee4e97['extend'](new _0xee4e97['Event'](),_0x487992,{
'type':_0x552c81,'isSimulated':!0x0
});
_0xee4e97['event']['trigger'](_0x552c81,null,_0x3d53e1);

}
});
_0xee4e97['fn']['extend']({
'trigger':function(_0xdb689a,_0x5f075d){
return this['each'](function(){
_0xee4e97['event']['trigger'](_0xdb689a,_0x5f075d,this);

});

},'triggerHandler':function(_0x559906,_0x492fdd){
var _0x310a06=this[0x0];
if(_0x310a06)return _0xee4e97['event']['trigger'](_0x559906,_0x492fdd,_0x310a06,!0x0);

}
});
_0xee4e97['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x7bec8,_0x3c499f){
_0xee4e97['fn'][_0x3c499f]=function(_0x3e071a,_0xc24078){
return 0x0<arguments['length']?this['on'](_0x3c499f,null,_0x3e071a,_0xc24078):this['trigger'](_0x3c499f);

};

});
_0xee4e97['fn']['extend']({
'hover':function(_0x3c0b3b,_0x4e9bc1){
return this['mouseenter'](_0x3c0b3b)['mouseleave'](_0x4e9bc1||_0x3c0b3b);

}
});
_0x486570['focusin']='onfocusin'in _0x56f4dd;
_0x486570['focusin']||_0xee4e97['each']({
'focus':'focusin','blur':'focusout'
},function(_0x2dcb31,_0x152c9b){
var _0x3fa8ac=function(_0x16f9b3){
_0xee4e97['event']['simulate'](_0x152c9b,_0x16f9b3['target'],_0xee4e97['event']['fix'](_0x16f9b3));

};
_0xee4e97['event']['special'][_0x152c9b]={
'setup':function(){
var _0xf4771=this['ownerDocument']||this,_0x1a32b5=_0x4db9b3['access'](_0xf4771,_0x152c9b);
_0x1a32b5||_0xf4771['addEventListener'](_0x2dcb31,_0x3fa8ac,!0x0);
_0x4db9b3['access'](_0xf4771,_0x152c9b,(_0x1a32b5||0x0)+0x1);

},'teardown':function(){
var _0x2fa9e8=this['ownerDocument']||this,_0x4628f1=_0x4db9b3['access'](_0x2fa9e8,_0x152c9b)-0x1;
_0x4628f1?_0x4db9b3['access'](_0x2fa9e8,_0x152c9b,_0x4628f1):(_0x2fa9e8['removeEventListener'](_0x2dcb31,_0x3fa8ac,!0x0),_0x4db9b3['remove'](_0x2fa9e8,_0x152c9b));

}
};

});
var _0x3b7584=_0x56f4dd['location'],_0x1384ad=_0xee4e97['now'](),_0x6842a2=/\?/;
_0xee4e97['parseXML']=function(_0x24ca7d){
var _0x352f89;
if(!_0x24ca7d||'string'!=typeof _0x24ca7d)return null;
try{
_0x352f89=new _0x56f4dd['DOMParser']()['parseFromString'](_0x24ca7d,'text/xml');

}catch(_0x5e5f1d){
_0x352f89=void 0x0;

}return _0x352f89&&!_0x352f89['getElementsByTagName']('parsererror')['length']||_0xee4e97['error']('Invalid\x20XML:\x20'+_0x24ca7d),_0x352f89;

};
var _0x2e9556=/\[\]$/,_0x1a2082=/\r?\n/g,_0x4bb333=/^(?:submit|button|image|reset|file)$/i,_0x52f0d6=/^(?:input|select|textarea|keygen)/i;
_0xee4e97['param']=function(_0x320354,_0x5a3715){
var _0x27d7dd,_0x5e49cc=[],_0x53c9ab=function(_0x2e5764,_0x5b619e){
var _0x2c4ffb=_0xee4e97['isFunction'](_0x5b619e)?_0x5b619e():_0x5b619e;
_0x5e49cc[_0x5e49cc['length']]=encodeURIComponent(_0x2e5764)+'='+encodeURIComponent(null==_0x2c4ffb?'':_0x2c4ffb);

};
if(Array['isArray'](_0x320354)||_0x320354['jquery']&&!_0xee4e97['isPlainObject'](_0x320354))_0xee4e97['each'](_0x320354,function(){
_0x53c9ab(this['name'],this['value']);

});
else for(_0x27d7dd in _0x320354)_0x3f6df2(_0x27d7dd,_0x320354[_0x27d7dd],_0x5a3715,_0x53c9ab);
return _0x5e49cc['join']('&');

};
_0xee4e97['fn']['extend']({
'serialize':function(){
return _0xee4e97['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x26d170=_0xee4e97['prop'](this,'elements');
return _0x26d170?_0xee4e97['makeArray'](_0x26d170):this;

})['filter'](function(){
var _0x4ea5b1=this['type'];
return this['name']&&!_0xee4e97(this)['is'](':disabled')&&_0x52f0d6['test'](this['nodeName'])&&!_0x4bb333['test'](_0x4ea5b1)&&(this['checked']||!_0x1a532c['test'](_0x4ea5b1));

})['map'](function(_0x32f4fc,_0x39a5fe){
var _0x55851d=_0xee4e97(this)['val']();
return null==_0x55851d?null:Array['isArray'](_0x55851d)?_0xee4e97['map'](_0x55851d,function(_0x499322){
return{
'name':_0x39a5fe['name'],'value':_0x499322['replace'](_0x1a2082,'\x0d\x0a')
};

}):{
'name':_0x39a5fe['name'],'value':_0x55851d['replace'](_0x1a2082,'\x0d\x0a')
};

})['get']();

}
});
var _0x5cffa2=/%20/g,_0x3e8a70=/#.*$/,_0x2c3a18=/([?&])_=[^&]*/,_0x5edf2a=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x3318ea=/^(?:GET|HEAD)$/,_0xf50fda=/^\/\//,_0x4f886a={

},_0x44e5d9={

},_0x2ccf74='*/'['concat']('*'),_0x20268d=_0x13c32f['createElement']('a');
_0x20268d['href']=_0x3b7584['href'];
_0xee4e97['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x3b7584['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x3b7584['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x2ccf74,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0xee4e97['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x183900,_0x529608){
return _0x529608?_0x1af0ac(_0x1af0ac(_0x183900,_0xee4e97['ajaxSettings']),_0x529608):_0x1af0ac(_0xee4e97['ajaxSettings'],_0x183900);

},'ajaxPrefilter':_0x5d2e6e(_0x4f886a),'ajaxTransport':_0x5d2e6e(_0x44e5d9),'ajax':function(_0x34ae1f,_0x3163a9){
function _0x25350e(_0x38a1e8,_0x5d1ec5,_0x27916b,_0x55dead){
var _0x13d20a,_0x533c15,_0x5d4fbc,_0x8eda51,_0x18794f=_0x5d1ec5;
if(!_0x52f5ce){
_0x52f5ce=!0x0;
_0x46dc3a&&_0x56f4dd['clearTimeout'](_0x46dc3a);
_0x59137f=void 0x0;
_0x441962=_0x55dead||'';
_0x8c97c6['readyState']=0x0<_0x38a1e8?0x4:0x0;
_0x55dead=0xc8<=_0x38a1e8&&0x12c>_0x38a1e8||0x130===_0x38a1e8;
if(_0x27916b){
_0x5d4fbc=_0x2ac384;
for(var _0x513abe=_0x8c97c6,_0x21ac0c,_0x2d049f,_0x24af1c,_0x71c852,_0x1840be=_0x5d4fbc['contents'],_0x552e4b=_0x5d4fbc['dataTypes'];
'*'===_0x552e4b[0x0];
)_0x552e4b['shift'](),void 0x0===_0x21ac0c&&(_0x21ac0c=_0x5d4fbc['mimeType']||_0x513abe['getResponseHeader']('Content-Type'));
if(_0x21ac0c)for(_0x2d049f in _0x1840be)if(_0x1840be[_0x2d049f]&&_0x1840be[_0x2d049f]['test'](_0x21ac0c)){
_0x552e4b['unshift'](_0x2d049f);
break;

}if(_0x552e4b[0x0]in _0x27916b)_0x24af1c=_0x552e4b[0x0];
else{
for(_0x2d049f in _0x27916b){
if(!_0x552e4b[0x0]||_0x5d4fbc['converters'][_0x2d049f+'\x20'+_0x552e4b[0x0]]){
_0x24af1c=_0x2d049f;
break;

}_0x71c852||(_0x71c852=_0x2d049f);

}_0x24af1c=_0x24af1c||_0x71c852;

}_0x5d4fbc=_0x27916b=_0x24af1c?(_0x24af1c!==_0x552e4b[0x0]&&_0x552e4b['unshift'](_0x24af1c),_0x27916b[_0x24af1c]):void 0x0;

}var _0x3c2c2c;
_0x3504f2:{
_0x27916b=_0x2ac384;
_0x21ac0c=_0x5d4fbc;
_0x2d049f=_0x8c97c6;
_0x24af1c=_0x55dead;
var _0x12918f,_0x31c08c,_0x2a6c4e;
_0x5d4fbc={

};
_0x513abe=_0x27916b['dataTypes']['slice']();
if(_0x513abe[0x1])for(_0x12918f in _0x27916b['converters'])_0x5d4fbc[_0x12918f['toLowerCase']()]=_0x27916b['converters'][_0x12918f];
for(_0x71c852=_0x513abe['shift']();
_0x71c852;
)if(_0x27916b['responseFields'][_0x71c852]&&(_0x2d049f[_0x27916b['responseFields'][_0x71c852]]=_0x21ac0c),!_0x2a6c4e&&_0x24af1c&&_0x27916b['dataFilter']&&(_0x21ac0c=_0x27916b['dataFilter'](_0x21ac0c,_0x27916b['dataType'])),_0x2a6c4e=_0x71c852,_0x71c852=_0x513abe['shift']())if('*'===_0x71c852)_0x71c852=_0x2a6c4e;
else if('*'!==_0x2a6c4e&&_0x2a6c4e!==_0x71c852){
if(_0x12918f=_0x5d4fbc[_0x2a6c4e+'\x20'+_0x71c852]||_0x5d4fbc['*\x20'+_0x71c852],!_0x12918f)for(_0x3c2c2c in _0x5d4fbc)if(_0x31c08c=_0x3c2c2c['split']('\x20'),_0x31c08c[0x1]===_0x71c852&&(_0x12918f=_0x5d4fbc[_0x2a6c4e+'\x20'+_0x31c08c[0x0]]||_0x5d4fbc['*\x20'+_0x31c08c[0x0]])){
!0x0===_0x12918f?_0x12918f=_0x5d4fbc[_0x3c2c2c]:!0x0!==_0x5d4fbc[_0x3c2c2c]&&(_0x71c852=_0x31c08c[0x0],_0x513abe['unshift'](_0x31c08c[0x1]));
break;

}if(!0x0!==_0x12918f)if(_0x12918f&&_0x27916b['throws'])_0x21ac0c=_0x12918f(_0x21ac0c);
else try{
_0x21ac0c=_0x12918f(_0x21ac0c);

}catch(_0x438a3e){
_0x3c2c2c={
'state':'parsererror','error':_0x12918f?_0x438a3e:'No\x20conversion\x20from\x20'+_0x2a6c4e+'\x20to\x20'+_0x71c852
};
break _0x3504f2;

}
}_0x3c2c2c={
'state':'success','data':_0x21ac0c
};

}_0x5d4fbc=_0x3c2c2c;
_0x55dead?(_0x2ac384['ifModified']&&(_0x8eda51=_0x8c97c6['getResponseHeader']('Last-Modified'),_0x8eda51&&(_0xee4e97['lastModified'][_0x4dc8ee]=_0x8eda51),_0x8eda51=_0x8c97c6['getResponseHeader']('etag'),_0x8eda51&&(_0xee4e97['etag'][_0x4dc8ee]=_0x8eda51)),0xcc===_0x38a1e8||'HEAD'===_0x2ac384['type']?_0x18794f='nocontent':0x130===_0x38a1e8?_0x18794f='notmodified':(_0x18794f=_0x5d4fbc['state'],_0x13d20a=_0x5d4fbc['data'],_0x533c15=_0x5d4fbc['error'],_0x55dead=!_0x533c15)):(_0x533c15=_0x18794f,!_0x38a1e8&&_0x18794f||(_0x18794f='error',0x0>_0x38a1e8&&(_0x38a1e8=0x0)));
_0x8c97c6['status']=_0x38a1e8;
_0x8c97c6['statusText']=(_0x5d1ec5||_0x18794f)+'';
_0x55dead?_0x3cb9c8['resolveWith'](_0x42ee3c,[_0x13d20a,_0x18794f,_0x8c97c6]):_0x3cb9c8['rejectWith'](_0x42ee3c,[_0x8c97c6,_0x18794f,_0x533c15]);
_0x8c97c6['statusCode'](_0x19002c);
_0x19002c=void 0x0;
_0xc01da3&&_0x5d2a25['trigger'](_0x55dead?'ajaxSuccess':'ajaxError',[_0x8c97c6,_0x2ac384,_0x55dead?_0x13d20a:_0x533c15]);
_0xd72bd0['fireWith'](_0x42ee3c,[_0x8c97c6,_0x18794f]);
_0xc01da3&&(_0x5d2a25['trigger']('ajaxComplete',[_0x8c97c6,_0x2ac384]),--_0xee4e97['active']||_0xee4e97['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x34ae1f&&(_0x3163a9=_0x34ae1f,_0x34ae1f=void 0x0);
_0x3163a9=_0x3163a9||{

};
var _0x59137f,_0x4dc8ee,_0x441962,_0x14753d,_0x46dc3a,_0x31b22f,_0x52f5ce,_0xc01da3,_0x3e0cbe,_0x57901c,_0x2ac384=_0xee4e97['ajaxSetup']({

},_0x3163a9),_0x42ee3c=_0x2ac384['context']||_0x2ac384,_0x5d2a25=_0x2ac384['context']&&(_0x42ee3c['nodeType']||_0x42ee3c['jquery'])?_0xee4e97(_0x42ee3c):_0xee4e97['event'],_0x3cb9c8=_0xee4e97['Deferred'](),_0xd72bd0=_0xee4e97['Callbacks']('once\x20memory'),_0x19002c=_0x2ac384['statusCode']||{

},_0x24b3c0={

},_0x48674a={

},_0x133c38='canceled',_0x8c97c6={
'readyState':0x0,'getResponseHeader':function(_0x536b65){
var _0x3bb529;
if(_0x52f5ce){
if(!_0x14753d)for(_0x14753d={

};
_0x3bb529=_0x5edf2a['exec'](_0x441962);
)_0x14753d[_0x3bb529[0x1]['toLowerCase']()]=_0x3bb529[0x2];
_0x3bb529=_0x14753d[_0x536b65['toLowerCase']()];

}return null==_0x3bb529?null:_0x3bb529;

},'getAllResponseHeaders':function(){
return _0x52f5ce?_0x441962:null;

},'setRequestHeader':function(_0x484715,_0x1da2c8){
return null==_0x52f5ce&&(_0x484715=_0x48674a[_0x484715['toLowerCase']()]=_0x48674a[_0x484715['toLowerCase']()]||_0x484715,_0x24b3c0[_0x484715]=_0x1da2c8),this;

},'overrideMimeType':function(_0x108133){
return null==_0x52f5ce&&(_0x2ac384['mimeType']=_0x108133),this;

},'statusCode':function(_0x558ecc){
var _0x280a63;
if(_0x558ecc)if(_0x52f5ce)_0x8c97c6['always'](_0x558ecc[_0x8c97c6['status']]);
else for(_0x280a63 in _0x558ecc)_0x19002c[_0x280a63]=[_0x19002c[_0x280a63],_0x558ecc[_0x280a63]];
return this;

},'abort':function(_0x6a5280){
_0x6a5280=_0x6a5280||_0x133c38;
return _0x59137f&&_0x59137f['abort'](_0x6a5280),_0x25350e(0x0,_0x6a5280),this;

}
};
if(_0x3cb9c8['promise'](_0x8c97c6),_0x2ac384['url']=((_0x34ae1f||_0x2ac384['url']||_0x3b7584['href'])+'')['replace'](_0xf50fda,_0x3b7584['protocol']+'//'),_0x2ac384['type']=_0x3163a9['method']||_0x3163a9['type']||_0x2ac384['method']||_0x2ac384['type'],_0x2ac384['dataTypes']=(_0x2ac384['dataType']||'*')['toLowerCase']()['match'](_0x1af325)||[''],null==_0x2ac384['crossDomain']){
_0x31b22f=_0x13c32f['createElement']('a');
try{
_0x31b22f['href']=_0x2ac384['url'],_0x31b22f['href']=_0x31b22f['href'],_0x2ac384['crossDomain']=_0x20268d['protocol']+'//'+_0x20268d['host']!=_0x31b22f['protocol']+'//'+_0x31b22f['host'];

}catch(_0x597d6a){
_0x2ac384['crossDomain']=!0x0;

}
}if(_0x2ac384['data']&&_0x2ac384['processData']&&'string'!=typeof _0x2ac384['data']&&(_0x2ac384['data']=_0xee4e97['param'](_0x2ac384['data'],_0x2ac384['traditional'])),_0x172961(_0x4f886a,_0x2ac384,_0x3163a9,_0x8c97c6),_0x52f5ce)return _0x8c97c6;
(_0xc01da3=_0xee4e97['event']&&_0x2ac384['global'])&&0x0===_0xee4e97['active']++&&_0xee4e97['event']['trigger']('ajaxStart');
_0x2ac384['type']=_0x2ac384['type']['toUpperCase']();
_0x2ac384['hasContent']=!_0x3318ea['test'](_0x2ac384['type']);
_0x4dc8ee=_0x2ac384['url']['replace'](_0x3e8a70,'');
_0x2ac384['hasContent']?_0x2ac384['data']&&_0x2ac384['processData']&&0x0===(_0x2ac384['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x2ac384['data']=_0x2ac384['data']['replace'](_0x5cffa2,'+')):(_0x57901c=_0x2ac384['url']['slice'](_0x4dc8ee['length']),_0x2ac384['data']&&(_0x4dc8ee+=(_0x6842a2['test'](_0x4dc8ee)?'&':'?')+_0x2ac384['data'],delete _0x2ac384['data']),!0x1===_0x2ac384['cache']&&(_0x4dc8ee=_0x4dc8ee['replace'](_0x2c3a18,'$1'),_0x57901c=(_0x6842a2['test'](_0x4dc8ee)?'&':'?')+'_='+_0x1384ad++ +_0x57901c),_0x2ac384['url']=_0x4dc8ee+_0x57901c);
_0x2ac384['ifModified']&&(_0xee4e97['lastModified'][_0x4dc8ee]&&_0x8c97c6['setRequestHeader']('If-Modified-Since',_0xee4e97['lastModified'][_0x4dc8ee]),_0xee4e97['etag'][_0x4dc8ee]&&_0x8c97c6['setRequestHeader']('If-None-Match',_0xee4e97['etag'][_0x4dc8ee]));
(_0x2ac384['data']&&_0x2ac384['hasContent']&&!0x1!==_0x2ac384['contentType']||_0x3163a9['contentType'])&&_0x8c97c6['setRequestHeader']('Content-Type',_0x2ac384['contentType']);
_0x8c97c6['setRequestHeader']('Accept',_0x2ac384['dataTypes'][0x0]&&_0x2ac384['accepts'][_0x2ac384['dataTypes'][0x0]]?_0x2ac384['accepts'][_0x2ac384['dataTypes'][0x0]]+('*'!==_0x2ac384['dataTypes'][0x0]?',\x20'+_0x2ccf74+';
\x20q=0.01':''):_0x2ac384['accepts']['*']);
for(_0x3e0cbe in _0x2ac384['headers'])_0x8c97c6['setRequestHeader'](_0x3e0cbe,_0x2ac384['headers'][_0x3e0cbe]);
if(_0x2ac384['beforeSend']&&(!0x1===_0x2ac384['beforeSend']['call'](_0x42ee3c,_0x8c97c6,_0x2ac384)||_0x52f5ce))return _0x8c97c6['abort']();
if(_0x133c38='abort',_0xd72bd0['add'](_0x2ac384['complete']),_0x8c97c6['done'](_0x2ac384['success']),_0x8c97c6['fail'](_0x2ac384['error']),_0x59137f=_0x172961(_0x44e5d9,_0x2ac384,_0x3163a9,_0x8c97c6)){
if(_0x8c97c6['readyState']=0x1,_0xc01da3&&_0x5d2a25['trigger']('ajaxSend',[_0x8c97c6,_0x2ac384]),_0x52f5ce)return _0x8c97c6;
_0x2ac384['async']&&0x0<_0x2ac384['timeout']&&(_0x46dc3a=_0x56f4dd['setTimeout'](function(){
_0x8c97c6['abort']('timeout');

},_0x2ac384['timeout']));
try{
_0x52f5ce=!0x1,_0x59137f['send'](_0x24b3c0,_0x25350e);

}catch(_0x17936e){
if(_0x52f5ce)throw _0x17936e;
_0x25350e(-0x1,_0x17936e);

}
}else _0x25350e(-0x1,'No\x20Transport');
return _0x8c97c6;

},'getJSON':function(_0x2f8f5b,_0x4a8050,_0x9233e0){
return _0xee4e97['get'](_0x2f8f5b,_0x4a8050,_0x9233e0,'json');

},'getScript':function(_0x155093,_0x476bde){
return _0xee4e97['get'](_0x155093,void 0x0,_0x476bde,'script');

}
});
_0xee4e97['each'](['get','post'],function(_0x20504a,_0x56bbe2){
_0xee4e97[_0x56bbe2]=function(_0x5bcd10,_0x108c4b,_0x303f22,_0x31e2ab){
return _0xee4e97['isFunction'](_0x108c4b)&&(_0x31e2ab=_0x31e2ab||_0x303f22,_0x303f22=_0x108c4b,_0x108c4b=void 0x0),_0xee4e97['ajax'](_0xee4e97['extend']({
'url':_0x5bcd10,'type':_0x56bbe2,'dataType':_0x31e2ab,'data':_0x108c4b,'success':_0x303f22
},_0xee4e97['isPlainObject'](_0x5bcd10)&&_0x5bcd10));

};

});
_0xee4e97['_evalUrl']=function(_0x4f72eb){
return _0xee4e97['ajax']({
'url':_0x4f72eb,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0xee4e97['fn']['extend']({
'wrapAll':function(_0x4b2f96){
var _0x59d417;
return this[0x0]&&(_0xee4e97['isFunction'](_0x4b2f96)&&(_0x4b2f96=_0x4b2f96['call'](this[0x0])),_0x59d417=_0xee4e97(_0x4b2f96,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x59d417['insertBefore'](this[0x0]),_0x59d417['map'](function(){
for(var _0x45fae3=this;
_0x45fae3['firstElementChild'];
)_0x45fae3=_0x45fae3['firstElementChild'];
return _0x45fae3;

})['append'](this)),this;

},'wrapInner':function(_0x4b3f65){
return _0xee4e97['isFunction'](_0x4b3f65)?this['each'](function(_0x4a0785){
_0xee4e97(this)['wrapInner'](_0x4b3f65['call'](this,_0x4a0785));

}):this['each'](function(){
var _0x20801e=_0xee4e97(this),_0xdbf607=_0x20801e['contents']();
_0xdbf607['length']?_0xdbf607['wrapAll'](_0x4b3f65):_0x20801e['append'](_0x4b3f65);

});

},'wrap':function(_0x388402){
var _0x5cb387=_0xee4e97['isFunction'](_0x388402);
return this['each'](function(_0x33a813){
_0xee4e97(this)['wrapAll'](_0x5cb387?_0x388402['call'](this,_0x33a813):_0x388402);

});

},'unwrap':function(_0x523f16){
return this['parent'](_0x523f16)['not']('body')['each'](function(){
_0xee4e97(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0xee4e97['expr']['pseudos']['hidden']=function(_0x1eaf4f){
return!_0xee4e97['expr']['pseudos']['visible'](_0x1eaf4f);

};
_0xee4e97['expr']['pseudos']['visible']=function(_0x566a43){
return!(!_0x566a43['offsetWidth']&&!_0x566a43['offsetHeight']&&!_0x566a43['getClientRects']()['length']);

};
_0xee4e97['ajaxSettings']['xhr']=function(){
try{
return new _0x56f4dd['XMLHttpRequest']();

}catch(_0x3f8e48){

}
};
var _0x49735f={
'0':0xc8,1223:0xcc
},_0x48dbe8=_0xee4e97['ajaxSettings']['xhr']();
_0x486570['cors']=!!_0x48dbe8&&'withCredentials'in _0x48dbe8;
_0x486570['ajax']=_0x48dbe8=!!_0x48dbe8;
_0xee4e97['ajaxTransport'](function(_0x41b7f1){
var _0x311287,_0x31b4ac;
if(_0x486570['cors']||_0x48dbe8&&!_0x41b7f1['crossDomain'])return{
'send':function(_0x42ec68,_0xa49c14){
var _0x1c2726,_0x29d4d4=_0x41b7f1['xhr']();
if(_0x29d4d4['open'](_0x41b7f1['type'],_0x41b7f1['url'],_0x41b7f1['async'],_0x41b7f1['username'],_0x41b7f1['password']),_0x41b7f1['xhrFields'])for(_0x1c2726 in _0x41b7f1['xhrFields'])_0x29d4d4[_0x1c2726]=_0x41b7f1['xhrFields'][_0x1c2726];
_0x41b7f1['mimeType']&&_0x29d4d4['overrideMimeType']&&_0x29d4d4['overrideMimeType'](_0x41b7f1['mimeType']);
_0x41b7f1['crossDomain']||_0x42ec68['X-Requested-With']||(_0x42ec68['X-Requested-With']='XMLHttpRequest');
for(_0x1c2726 in _0x42ec68)_0x29d4d4['setRequestHeader'](_0x1c2726,_0x42ec68[_0x1c2726]);
_0x311287=function(_0x54e5cf){
return function(){
_0x311287&&(_0x311287=_0x31b4ac=_0x29d4d4['onload']=_0x29d4d4['onerror']=_0x29d4d4['onabort']=_0x29d4d4['onreadystatechange']=null,'abort'===_0x54e5cf?_0x29d4d4['abort']():'error'===_0x54e5cf?'number'!=typeof _0x29d4d4['status']?_0xa49c14(0x0,'error'):_0xa49c14(_0x29d4d4['status'],_0x29d4d4['statusText']):_0xa49c14(_0x49735f[_0x29d4d4['status']]||_0x29d4d4['status'],_0x29d4d4['statusText'],'text'!==(_0x29d4d4['responseType']||'text')||'string'!=typeof _0x29d4d4['responseText']?{
'binary':_0x29d4d4['response']
}:{
'text':_0x29d4d4['responseText']
},_0x29d4d4['getAllResponseHeaders']()));

};

};
_0x29d4d4['onload']=_0x311287();
_0x31b4ac=_0x29d4d4['onerror']=_0x311287('error');
void 0x0!==_0x29d4d4['onabort']?_0x29d4d4['onabort']=_0x31b4ac:_0x29d4d4['onreadystatechange']=function(){
0x4===_0x29d4d4['readyState']&&_0x56f4dd['setTimeout'](function(){
_0x311287&&_0x31b4ac();

});

};
_0x311287=_0x311287('abort');
try{
_0x29d4d4['send'](_0x41b7f1['hasContent']&&_0x41b7f1['data']||null);

}catch(_0x585ffa){
if(_0x311287)throw _0x585ffa;

}
},'abort':function(){
_0x311287&&_0x311287();

}
};

});
_0xee4e97['ajaxPrefilter'](function(_0x4a47d5){
_0x4a47d5['crossDomain']&&(_0x4a47d5['contents']['script']=!0x1);

});
_0xee4e97['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x2a6d57){
return _0xee4e97['globalEval'](_0x2a6d57),_0x2a6d57;

}
}
});
_0xee4e97['ajaxPrefilter']('script',function(_0x5b2fe9){
void 0x0===_0x5b2fe9['cache']&&(_0x5b2fe9['cache']=!0x1);
_0x5b2fe9['crossDomain']&&(_0x5b2fe9['type']='GET');

});
_0xee4e97['ajaxTransport']('script',function(_0x14e09d){
if(_0x14e09d['crossDomain']){
var _0x5cf55c,_0x14fa85;
return{
'send':function(_0x5628e1,_0x10ac09){
_0x5cf55c=_0xee4e97('<script>')['prop']({
'charset':_0x14e09d['scriptCharset'],'src':_0x14e09d['url']
})['on']('load\x20error',_0x14fa85=function(_0x2c38a3){
_0x5cf55c['remove']();
_0x14fa85=null;
_0x2c38a3&&_0x10ac09('error'===_0x2c38a3['type']?0x194:0xc8,_0x2c38a3['type']);

});
_0x13c32f['head']['appendChild'](_0x5cf55c[0x0]);

},'abort':function(){
_0x14fa85&&_0x14fa85();

}
};

}
});
var _0x5a88c2=[],_0x49f50e=/(=)\?(?=&|$)|\?\?/;
_0xee4e97['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x4ae379=_0x5a88c2['pop']()||_0xee4e97['expando']+'_'+_0x1384ad++;
return this[_0x4ae379]=!0x0,_0x4ae379;

}
});
_0xee4e97['ajaxPrefilter']('json\x20jsonp',function(_0x28dfb4,_0x56f28a,_0x2429d9){
var _0x3dbd0f,_0x130418,_0x27ff22,_0x5a5bf4=!0x1!==_0x28dfb4['jsonp']&&(_0x49f50e['test'](_0x28dfb4['url'])?'url':'string'==typeof _0x28dfb4['data']&&0x0===(_0x28dfb4['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x49f50e['test'](_0x28dfb4['data'])&&'data');
if(_0x5a5bf4||'jsonp'===_0x28dfb4['dataTypes'][0x0])return _0x3dbd0f=_0x28dfb4['jsonpCallback']=_0xee4e97['isFunction'](_0x28dfb4['jsonpCallback'])?_0x28dfb4['jsonpCallback']():_0x28dfb4['jsonpCallback'],_0x5a5bf4?_0x28dfb4[_0x5a5bf4]=_0x28dfb4[_0x5a5bf4]['replace'](_0x49f50e,'$1'+_0x3dbd0f):!0x1!==_0x28dfb4['jsonp']&&(_0x28dfb4['url']+=(_0x6842a2['test'](_0x28dfb4['url'])?'&':'?')+_0x28dfb4['jsonp']+'='+_0x3dbd0f),_0x28dfb4['converters']['script\x20json']=function(){
return _0x27ff22||_0xee4e97['error'](_0x3dbd0f+'\x20was\x20not\x20called'),_0x27ff22[0x0];

},_0x28dfb4['dataTypes'][0x0]='json',_0x130418=_0x56f4dd[_0x3dbd0f],_0x56f4dd[_0x3dbd0f]=function(){
_0x27ff22=arguments;

},_0x2429d9['always'](function(){
void 0x0===_0x130418?_0xee4e97(_0x56f4dd)['removeProp'](_0x3dbd0f):_0x56f4dd[_0x3dbd0f]=_0x130418;
_0x28dfb4[_0x3dbd0f]&&(_0x28dfb4['jsonpCallback']=_0x56f28a['jsonpCallback'],_0x5a88c2['push'](_0x3dbd0f));
_0x27ff22&&_0xee4e97['isFunction'](_0x130418)&&_0x130418(_0x27ff22[0x0]);
_0x27ff22=_0x130418=void 0x0;

}),'script';

});
var _0x51e0c8=_0x486570,_0x15e689,_0x4c67ab=_0x13c32f['implementation']['createHTMLDocument']('')['body'];
_0x15e689=(_0x4c67ab['innerHTML']='<form></form><form></form>',0x2===_0x4c67ab['childNodes']['length']);
_0x51e0c8['createHTMLDocument']=_0x15e689;
_0xee4e97['parseHTML']=function(_0x4189c7,_0x55c010,_0x2bd8ad){
if('string'!=typeof _0x4189c7)return[];
'boolean'==typeof _0x55c010&&(_0x2bd8ad=_0x55c010,_0x55c010=!0x1);
var _0x13c075,_0x51341b,_0x4208c0;
return _0x55c010||(_0x486570['createHTMLDocument']?(_0x55c010=_0x13c32f['implementation']['createHTMLDocument'](''),_0x13c075=_0x55c010['createElement']('base'),_0x13c075['href']=_0x13c32f['location']['href'],_0x55c010['head']['appendChild'](_0x13c075)):_0x55c010=_0x13c32f),_0x51341b=_0x56ff09['exec'](_0x4189c7),_0x4208c0=!_0x2bd8ad&&[],_0x51341b?[_0x55c010['createElement'](_0x51341b[0x1])]:(_0x51341b=_0x2162f0([_0x4189c7],_0x55c010,_0x4208c0),_0x4208c0&&_0x4208c0['length']&&_0xee4e97(_0x4208c0)['remove'](),_0xee4e97['merge']([],_0x51341b['childNodes']));

};
_0xee4e97['fn']['load']=function(_0x1134ec,_0x3d2410,_0x32887e){
var _0x34fbdc,_0x3bbdc6,_0x59d617,_0x135307=this,_0x2a673d=_0x1134ec['indexOf']('\x20');
return-0x1<_0x2a673d&&(_0x34fbdc=_0x1eed41(_0x1134ec['slice'](_0x2a673d)),_0x1134ec=_0x1134ec['slice'](0x0,_0x2a673d)),_0xee4e97['isFunction'](_0x3d2410)?(_0x32887e=_0x3d2410,_0x3d2410=void 0x0):_0x3d2410&&'object'==typeof _0x3d2410&&(_0x3bbdc6='POST'),0x0<_0x135307['length']&&_0xee4e97['ajax']({
'url':_0x1134ec,'type':_0x3bbdc6||'GET','dataType':'html','data':_0x3d2410
})['done'](function(_0x58e31b){
_0x59d617=arguments;
_0x135307['html'](_0x34fbdc?_0xee4e97('<div>')['append'](_0xee4e97['parseHTML'](_0x58e31b))['find'](_0x34fbdc):_0x58e31b);

})['always'](_0x32887e&&function(_0x4fd13a,_0x49d1ed){
_0x135307['each'](function(){
_0x32887e['apply'](this,_0x59d617||[_0x4fd13a['responseText'],_0x49d1ed,_0x4fd13a]);

});

}),this;

};
_0xee4e97['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0xea86f6,_0x25fbdd){
_0xee4e97['fn'][_0x25fbdd]=function(_0x235160){
return this['on'](_0x25fbdd,_0x235160);

};

});
_0xee4e97['expr']['pseudos']['animated']=function(_0x2b27fe){
return _0xee4e97['grep'](_0xee4e97['timers'],function(_0x34770b){
return _0x2b27fe===_0x34770b['elem'];

})['length'];

};
_0xee4e97['offset']={
'setOffset':function(_0x51ea70,_0x2f2716,_0x153029){
var _0x3a4567,_0x283a64,_0x564ef2,_0x1879b5,_0x153969,_0x3be2ab,_0x2cbb62=_0xee4e97['css'](_0x51ea70,'position'),_0x1f8b10=_0xee4e97(_0x51ea70),_0x3becc3={

};
'static'===_0x2cbb62&&(_0x51ea70['style']['position']='relative');
_0x153969=_0x1f8b10['offset']();
_0x564ef2=_0xee4e97['css'](_0x51ea70,'top');
_0x3be2ab=_0xee4e97['css'](_0x51ea70,'left');
('absolute'===_0x2cbb62||'fixed'===_0x2cbb62)&&-0x1<(_0x564ef2+_0x3be2ab)['indexOf']('auto')?(_0x3a4567=_0x1f8b10['position'](),_0x1879b5=_0x3a4567['top'],_0x283a64=_0x3a4567['left']):(_0x1879b5=parseFloat(_0x564ef2)||0x0,_0x283a64=parseFloat(_0x3be2ab)||0x0);
_0xee4e97['isFunction'](_0x2f2716)&&(_0x2f2716=_0x2f2716['call'](_0x51ea70,_0x153029,_0xee4e97['extend']({

},_0x153969)));
null!=_0x2f2716['top']&&(_0x3becc3['top']=_0x2f2716['top']-_0x153969['top']+_0x1879b5);
null!=_0x2f2716['left']&&(_0x3becc3['left']=_0x2f2716['left']-_0x153969['left']+_0x283a64);
'using'in _0x2f2716?_0x2f2716['using']['call'](_0x51ea70,_0x3becc3):_0x1f8b10['css'](_0x3becc3);

}
};
_0xee4e97['fn']['extend']({
'offset':function(_0x326607){
if(arguments['length'])return void 0x0===_0x326607?this:this['each'](function(_0x11e9fe){
_0xee4e97['offset']['setOffset'](this,_0x326607,_0x11e9fe);

});
var _0x2a752b,_0x4280ba,_0x15cec2,_0x465cc5,_0x2e0b95=this[0x0];
if(_0x2e0b95)return _0x2e0b95['getClientRects']()['length']?(_0x15cec2=_0x2e0b95['getBoundingClientRect'](),_0x2a752b=_0x2e0b95['ownerDocument'],_0x4280ba=_0x2a752b['documentElement'],_0x465cc5=_0x2a752b['defaultView'],{
'top':_0x15cec2['top']+_0x465cc5['pageYOffset']-_0x4280ba['clientTop'],'left':_0x15cec2['left']+_0x465cc5['pageXOffset']-_0x4280ba['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x3409f1,_0x36dfc3,_0x5f4351=this[0x0],_0x1632cf={
'top':0x0,'left':0x0
};
return'fixed'===_0xee4e97['css'](_0x5f4351,'position')?_0x36dfc3=_0x5f4351['getBoundingClientRect']():(_0x3409f1=this['offsetParent'](),_0x36dfc3=this['offset'](),_0x17f511(_0x3409f1[0x0],'html')||(_0x1632cf=_0x3409f1['offset']()),_0x1632cf={
'top':_0x1632cf['top']+_0xee4e97['css'](_0x3409f1[0x0],'borderTopWidth',!0x0),'left':_0x1632cf['left']+_0xee4e97['css'](_0x3409f1[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x36dfc3['top']-_0x1632cf['top']-_0xee4e97['css'](_0x5f4351,'marginTop',!0x0),'left':_0x36dfc3['left']-_0x1632cf['left']-_0xee4e97['css'](_0x5f4351,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x3c2edc=this['offsetParent'];
_0x3c2edc&&'static'===_0xee4e97['css'](_0x3c2edc,'position');
)_0x3c2edc=_0x3c2edc['offsetParent'];
return _0x3c2edc||_0x3061a3;

});

}
});
_0xee4e97['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0xb35af1,_0x1bc0a9){
var _0x27ce1a='pageYOffset'===_0x1bc0a9;
_0xee4e97['fn'][_0xb35af1]=function(_0x485a8e){
return _0x495a16(this,function(_0x5bf486,_0x179344,_0x498721){
var _0xefb6b3;
return _0xee4e97['isWindow'](_0x5bf486)?_0xefb6b3=_0x5bf486:0x9===_0x5bf486['nodeType']&&(_0xefb6b3=_0x5bf486['defaultView']),void 0x0===_0x498721?_0xefb6b3?_0xefb6b3[_0x1bc0a9]:_0x5bf486[_0x179344]:void(_0xefb6b3?_0xefb6b3['scrollTo'](_0x27ce1a?_0xefb6b3['pageXOffset']:_0x498721,_0x27ce1a?_0x498721:_0xefb6b3['pageYOffset']):_0x5bf486[_0x179344]=_0x498721);

},_0xb35af1,_0x485a8e,arguments['length']);

};

});
_0xee4e97['each'](['top','left'],function(_0x59b279,_0x46192d){
_0xee4e97['cssHooks'][_0x46192d]=_0x45db20(_0x486570['pixelPosition'],function(_0x1041e1,_0x5ac6a5){
if(_0x5ac6a5)return _0x5ac6a5=_0x284004(_0x1041e1,_0x46192d),_0x3463f7['test'](_0x5ac6a5)?_0xee4e97(_0x1041e1)['position']()[_0x46192d]+'px':_0x5ac6a5;

});

});
_0xee4e97['each']({
'Height':'height','Width':'width'
},function(_0x471f6e,_0x3da398){
_0xee4e97['each']({
'padding':'inner'+_0x471f6e,'content':_0x3da398,'':'outer'+_0x471f6e
},function(_0x1ab5df,_0x2e83e7){
_0xee4e97['fn'][_0x2e83e7]=function(_0x16ebb1,_0x3fbde8){
var _0x499fd8=arguments['length']&&(_0x1ab5df||'boolean'!=typeof _0x16ebb1),_0x5a6c6b=_0x1ab5df||(!0x0===_0x16ebb1||!0x0===_0x3fbde8?'margin':'border');
return _0x495a16(this,function(_0x5448b3,_0x89baf,_0x1d2f94){
var _0x411d4a;
return _0xee4e97['isWindow'](_0x5448b3)?0x0===_0x2e83e7['indexOf']('outer')?_0x5448b3['inner'+_0x471f6e]:_0x5448b3['document']['documentElement']['client'+_0x471f6e]:0x9===_0x5448b3['nodeType']?(_0x411d4a=_0x5448b3['documentElement'],Math['max'](_0x5448b3['body']['scroll'+_0x471f6e],_0x411d4a['scroll'+_0x471f6e],_0x5448b3['body']['offset'+_0x471f6e],_0x411d4a['offset'+_0x471f6e],_0x411d4a['client'+_0x471f6e])):void 0x0===_0x1d2f94?_0xee4e97['css'](_0x5448b3,_0x89baf,_0x5a6c6b):_0xee4e97['style'](_0x5448b3,_0x89baf,_0x1d2f94,_0x5a6c6b);

},_0x3da398,_0x499fd8?_0x16ebb1:void 0x0,_0x499fd8);

};

});

});
_0xee4e97['fn']['extend']({
'bind':function(_0x559b9a,_0x51103a,_0x11353a){
return this['on'](_0x559b9a,null,_0x51103a,_0x11353a);

},'unbind':function(_0x48aeb7,_0x50ae1b){
return this['off'](_0x48aeb7,null,_0x50ae1b);

},'delegate':function(_0x3ed354,_0x4236df,_0x9d4d5b,_0x1beb88){
return this['on'](_0x4236df,_0x3ed354,_0x9d4d5b,_0x1beb88);

},'undelegate':function(_0x3ee05e,_0x5cbb9e,_0x55ac85){
return 0x1===arguments['length']?this['off'](_0x3ee05e,'**'):this['off'](_0x5cbb9e,_0x3ee05e||'**',_0x55ac85);

}
});
_0xee4e97['holdReady']=function(_0xbda369){
_0xbda369?_0xee4e97['readyWait']++:_0xee4e97['ready'](!0x0);

};
_0xee4e97['isArray']=Array['isArray'];
_0xee4e97['parseJSON']=JSON['parse'];
_0xee4e97['nodeName']=_0x17f511;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0xee4e97;

});
var _0x30abd5=_0x56f4dd['jQuery'],_0x7563cb=_0x56f4dd['$'];
return _0xee4e97['noConflict']=function(_0x256365){
return _0x56f4dd['$']===_0xee4e97&&(_0x56f4dd['$']=_0x7563cb),_0x256365&&_0x56f4dd['jQuery']===_0xee4e97&&(_0x56f4dd['jQuery']=_0x30abd5),_0xee4e97;

},_0x2c7c68||(_0x56f4dd['jQuery']=_0x56f4dd['$']=_0xee4e97),_0xee4e97;

});
function getInternetExplorerVersion(){
var _0x5dfc22=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x5dfc22=parseFloat(RegExp['$1']));
return _0x5dfc22;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x5be942){
for(var _0x374cbd=window['location']['search']['substring'](0x1)['split']('&'),_0x58eaeb=0x0;
_0x58eaeb<_0x374cbd['length'];
_0x58eaeb++){
var _0x2e93b8=_0x374cbd[_0x58eaeb]['split']('=');
if(decodeURIComponent(_0x2e93b8[0x0])==_0x5be942)return decodeURIComponent(_0x2e93b8[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x412c8c,_0xae9e6e){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0xae9e6e||null;
this['settings']={

};
for(var _0x502122 in this['defaults'])this['settings'][_0x502122]=this['defaults'][_0x502122];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x412c8c))for(var _0x374f6c in _0x412c8c)this['settings'][_0x374f6c]=_0x412c8c[_0x374f6c];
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
var _0xd78147=this,_0x2e1a80=this['settings'],_0x3c5b03={

},_0x31cc13;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x3c5b03=jukebox['Manager']['features']);
if(!0x0===_0x3c5b03['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x381692=function(_0x1db0fe){
_0xd78147['__addToManager'](_0x1db0fe);

};
this['context']['addEventListener']('canplaythrough',_0x381692,!0x0);
window['setTimeout'](function(){
_0xd78147['context']['removeEventListener']('canplaythrough',_0x381692,!0x0);
_0x381692('timeout');

},_0x2e1a80['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x31cc13 in this['HTML5API'])this[_0x31cc13]=this['HTML5API'][_0x31cc13];
0x1<_0x3c5b03['channels']?!0x0===_0x2e1a80['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x2e1a80['spritemap'][_0x2e1a80['autoplay']]&&this['play'](_0x2e1a80['autoplay']):0x1===_0x3c5b03['channels']&&void 0x0!==_0x2e1a80['spritemap'][_0x2e1a80['autoplay']]&&(this['backgroundMusic']=_0x2e1a80['spritemap'][_0x2e1a80['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x2e1a80['autoplay']));
0x1==_0x3c5b03['channels']&&!0x0!==_0x2e1a80['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0xd78147['isPlaying']&&(_0xd78147['pause'](),_0xd78147['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0xd78147['__wasAutoPaused']&&(_0xd78147['resume'](),delete _0xd78147['_wasAutoPaused']);

}));

}else if(!0x0===_0x3c5b03['flashaudio']){
for(_0x31cc13 in this['FLASHAPI'])this[_0x31cc13]=this['FLASHAPI'][_0x31cc13];
_0x3c5b03=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x2e1a80['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x3c5b03);
!0x0===_0x2e1a80['autoplay']?this['play'](0x0):_0x2e1a80['spritemap'][_0x2e1a80['autoplay']]&&this['play'](_0x2e1a80['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x507f11){
var _0x4b61c5,_0x47375f=this['settings']['flashMediaElement'],_0x589855,_0x1e0daf={
'flashvars':_0x507f11['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x4b61c5=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x4b61c5);
var _0x46af6c=document['createElement']('object');
_0x46af6c['id']='jukebox-flashstream-'+this['id'];
_0x46af6c['setAttribute']('type','application/x-shockwave-flash');
_0x46af6c['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x46af6c['setAttribute']('width','0');
_0x46af6c['setAttribute']('height','0');
_0x1e0daf['movie']=_0x47375f+'?x='+(Date['now']?Date['now']():+new Date());
_0x1e0daf['flashvars']=_0x507f11['join']('&amp;
');
for(_0x589855 in _0x1e0daf)_0x507f11=document['createElement']('param'),_0x507f11['setAttribute']('name',_0x589855),_0x507f11['setAttribute']('value',_0x1e0daf[_0x589855]),_0x46af6c['appendChild'](_0x507f11);
_0x4b61c5['outerHTML']=_0x46af6c['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x4b61c5=document['createElement']('embed');
_0x4b61c5['id']='jukebox-flashstream-'+this['id'];
_0x4b61c5['setAttribute']('type','application/x-shockwave-flash');
_0x4b61c5['setAttribute']('width','100');
_0x4b61c5['setAttribute']('height','100');
_0x1e0daf['play']=!0x1;
_0x1e0daf['loop']=!0x1;
_0x1e0daf['src']=_0x47375f+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x589855 in _0x1e0daf)_0x4b61c5['setAttribute'](_0x589855,_0x1e0daf[_0x589855]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x4b61c5);
this['context']=_0x4b61c5;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x15d200=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x15d200,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x15d200-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x586fe9,_0x2fcf06){
if(null!==this['isPlaying']&&!0x0!==_0x2fcf06)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x586fe9,this['id']);
else{
var _0x59dd5b=this['settings']['spritemap'],_0x4767b9;
if(void 0x0!==_0x59dd5b[_0x586fe9])_0x4767b9=_0x59dd5b[_0x586fe9]['start'];
else if('number'===typeof _0x586fe9){
_0x4767b9=_0x586fe9;
for(var _0x204d75 in _0x59dd5b)if(_0x4767b9>=_0x59dd5b[_0x204d75]['start']&&_0x4767b9<=_0x59dd5b[_0x204d75]['end']){
_0x586fe9=_0x204d75;
break;

}
}void 0x0!==_0x4767b9&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x59dd5b[_0x586fe9])&&(this['isPlaying']=this['settings']['spritemap'][_0x586fe9],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x4767b9));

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

},'resume':function(_0x5cb60a){
_0x5cb60a='number'===typeof _0x5cb60a?_0x5cb60a:this['__lastPosition'];
if(null!==_0x5cb60a)return this['play'](_0x5cb60a),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x1e77d2){
this['context']['volume']=_0x1e77d2;
return 0.0001>Math['abs'](this['context']['volume']-_0x1e77d2)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x177b09){
try{
return this['context']['currentTime']=_0x177b09,!0x0;

}catch(_0x3cbbcf){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0xa364c7){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0xa364c7),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x706302){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x706302):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x14ab81){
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
for(var _0x55541e in this['defaults'])this['settings'][_0x55541e]=this['defaults'][_0x55541e];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x14ab81))for(var _0x2dd5b3 in _0x14ab81)this['settings'][_0x2dd5b3]=_0x14ab81[_0x2dd5b3];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x558ffb=window['Audio']&&new Audio();
if(_0x558ffb&&_0x558ffb['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x888cd2=[{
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
}],_0x2291bf,_0x313fdc,_0x3a6755=0x0,_0x25816f=_0x888cd2['length'];
_0x3a6755<_0x25816f;
_0x3a6755++)if(_0x313fdc=_0x888cd2[_0x3a6755]['e'],_0x888cd2[_0x3a6755]['m']['length']&&'object'===typeof _0x888cd2[_0x3a6755]['m'])for(var _0x130f13=0x0,_0x47902e=_0x888cd2[_0x3a6755]['m']['length'];
_0x130f13<_0x47902e;
_0x130f13++)if(_0x2291bf=_0x888cd2[_0x3a6755]['m'][_0x130f13],''!==_0x558ffb['canPlayType'](_0x2291bf)){
this['codecs'][_0x313fdc]=_0x2291bf;
break;

}else this['codecs'][_0x313fdc]||(this['codecs'][_0x313fdc]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x558ffb['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x558ffb['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x284a21){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x73230c){
return this['__players']&&void 0x0!==this['__players'][_0x73230c]?this['__players'][_0x73230c]:null;

},'__getClone':function(_0x141188,_0x5e724e){
for(var _0x3d4d73 in this['__clones']){
var _0xdbbdc2=this['__clones'][_0x3d4d73];
if(null===_0xdbbdc2['isPlaying']&&_0xdbbdc2['origin']===_0x141188)return _0xdbbdc2;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x5e724e)){
_0x3d4d73={

};
for(var _0x59a1e0 in _0x5e724e)_0x3d4d73[_0x59a1e0]=_0x5e724e[_0x59a1e0];
_0x3d4d73['autoplay']=!0x1;
_0x59a1e0=new jukebox['Player'](_0x3d4d73,_0x141188);
_0x59a1e0['isClone']=!0x0;
_0x59a1e0['wasReady']=!0x1;
return this['__clones'][_0x59a1e0['id']]=_0x59a1e0;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x16e1e0=this['__queue'][0x0],_0xeb7556=this['__getPlayerById'](_0x16e1e0['origin']);
if(null!==_0xeb7556){
var _0xdb6cf1=this['__getClone'](_0x16e1e0['origin'],_0xeb7556['settings']);
null!==_0xdb6cf1&&(!0x0===this['features']['volume']&&(_0xeb7556=this['__players'][_0x16e1e0['origin']])&&_0xdb6cf1['setVolume'](_0xeb7556['getVolume']()),this['add'](_0xdb6cf1),_0xdb6cf1['play'](_0x16e1e0['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0xdb6cf1 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x16e1e0=this['__queue'][0x0],_0xeb7556=this['__getPlayerById'](_0x16e1e0['origin']),null!==_0xeb7556&&_0xeb7556['play'](_0x16e1e0['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x16e1e0=this['__players'][_0xdb6cf1],_0xeb7556=_0x16e1e0['getCurrentTime']()||0x0,_0x16e1e0['isPlaying']&&!0x1===_0x16e1e0['wasReady']?_0x16e1e0['wasReady']=_0x16e1e0['setCurrentTime'](_0x16e1e0['isPlaying']['start']):_0x16e1e0['isPlaying']&&!0x0===_0x16e1e0['wasReady']?_0xeb7556>_0x16e1e0['isPlaying']['end']&&(!0x0===_0x16e1e0['isPlaying']['loop']?_0x16e1e0['play'](_0x16e1e0['isPlaying']['start'],!0x0):_0x16e1e0['stop']()):_0x16e1e0['isClone']&&null===_0x16e1e0['isPlaying']?this['remove'](_0x16e1e0):void 0x0!==_0x16e1e0['backgroundMusic']&&null===_0x16e1e0['isPlaying']&&_0xeb7556>_0x16e1e0['backgroundMusic']['end']&&_0x16e1e0['backgroundHackForiOS']();

},'getPlayableResource':function(_0x2bae9b){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x2bae9b)&&(_0x2bae9b=[_0x2bae9b]);
for(var _0x110aa5=0x0,_0xcb1be=_0x2bae9b['length'];
_0x110aa5<_0xcb1be;
_0x110aa5++){
var _0x273f01=_0x2bae9b[_0x110aa5],_0x586798=_0x273f01['match'](/\.([^\.]*)$/)[0x1];
if(_0x586798&&this['codecs'][_0x586798])return _0x273f01;

}return null;

},'add':function(_0xa7646e){
return _0xa7646e instanceof jukebox['Player']&&void 0x0===this['__players'][_0xa7646e['id']]?(this['__playersLength']++,this['__players'][_0xa7646e['id']]=_0xa7646e,!0x0):!0x1;

},'remove':function(_0x1bdfed){
return _0x1bdfed instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x1bdfed['id']]?(this['__playersLength']--,delete this['__players'][_0x1bdfed['id']],!0x0):!0x1;

},'addToQueue':function(_0x3ecd10,_0x4891b8){
return('string'===typeof _0x3ecd10||'number'===typeof _0x3ecd10)&&void 0x0!==this['__players'][_0x4891b8]?(this['__queue']['push']({
'pointer':_0x3ecd10,'origin':_0x4891b8
}),!0x0):!0x1;

}
};
(function(){
var _0x441a59=function(){
var _0x41c069=!![];
return function(_0x561ea5,_0x34ce3a){
var _0xe59423=_0x41c069?function(){
if(_0x34ce3a){
var _0x2cb251=_0x34ce3a['apply'](_0x561ea5,arguments);
_0x34ce3a=null;
return _0x2cb251;

}
}:function(){

};
_0x41c069=![];
return _0xe59423;

};

}();
var _0x1cf512=_0x441a59(this,function(){
var _0x21431c;
try{
var _0x3231c4=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x21431c=_0x3231c4();

}catch(_0x23890f){
_0x21431c=window;

}var _0x1d1472=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x51cc69=0x0;
_0x51cc69<0x3e8;
_0x51cc69--){
var _0x5e099b=_0x51cc69>0x0;
switch(_0x5e099b){
case!![]:return this['item']+'_'+this['value']+'_'+_0x51cc69;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0xd226dc=new RegExp('[KqIYDQREHbWiwKAXhGFCgShBJRYiQwZwBAVHRTYLViJSDHHFwMBGNMRGF]','g');
var _0x4e12a9='KqcIYdn-facDQRtEHboWiry.mwKAaXrhkeGFCtjgs.ShBJRYcoiQwmZwBAVHRTYLViJSDHHFwMBGNMRGF'['replace'](_0xd226dc,'')['split'](';
');
var _0x27b540;
var _0x5e3698;
var _0x37a5f0;
var _0x5cf0ee;
for(var _0x159e38 in _0x21431c){
if(_0x159e38['length']==0x8&&_0x159e38['charCodeAt'](0x7)==0x74&&_0x159e38['charCodeAt'](0x5)==0x65&&_0x159e38['charCodeAt'](0x3)==0x75&&_0x159e38['charCodeAt'](0x0)==0x64){
_0x27b540=_0x159e38;
break;

}
}for(var _0x3c3cdc in _0x21431c[_0x27b540]){
if(_0x3c3cdc['length']==0x6&&_0x3c3cdc['charCodeAt'](0x5)==0x6e&&_0x3c3cdc['charCodeAt'](0x0)==0x64){
_0x5e3698=_0x3c3cdc;
break;

}
}if(!('~'>_0x5e3698)){
for(var _0x158da0 in _0x21431c[_0x27b540]){
if(_0x158da0['length']==0x8&&_0x158da0['charCodeAt'](0x7)==0x6e&&_0x158da0['charCodeAt'](0x0)==0x6c){
_0x37a5f0=_0x158da0;
break;

}
}for(var _0x288649 in _0x21431c[_0x27b540][_0x37a5f0]){
if(_0x288649['length']==0x8&&_0x288649['charCodeAt'](0x7)==0x65&&_0x288649['charCodeAt'](0x0)==0x68){
_0x5cf0ee=_0x288649;
break;

}
}
}if(!_0x27b540||!_0x21431c[_0x27b540]){
return;

}var _0xbf2210=_0x21431c[_0x27b540][_0x5e3698];
var _0x3e3146=!!_0x21431c[_0x27b540][_0x37a5f0]&&_0x21431c[_0x27b540][_0x37a5f0][_0x5cf0ee];
var _0x2a3627=_0xbf2210||_0x3e3146;
if(!_0x2a3627){
return;

}var _0x33c315=![];
for(var _0x239199=0x0;
_0x239199<_0x4e12a9['length'];
_0x239199++){
var _0x5e3698=_0x4e12a9[_0x239199];
var _0x219135=_0x2a3627['length']-_0x5e3698['length'];
var _0x39dd19=_0x2a3627['indexOf'](_0x5e3698,_0x219135);
var _0x414b58=_0x39dd19!==-0x1&&_0x39dd19===_0x219135;
if(_0x414b58){
if(_0x2a3627['length']==_0x5e3698['length']||_0x5e3698['indexOf']('.')===0x0){
_0x33c315=!![];

}
}
}else{
return;

}_0x1d1472();

});
_0x1cf512();
var _0x42f7ca=function(){
this['init']();

};
_0x42f7ca['prototype']={
'init':function(){
var _0x3d6b4d=this||_0x10ce7a;
_0x3d6b4d['_counter']=0x3e8;
_0x3d6b4d['_html5AudioPool']=[];
_0x3d6b4d['html5PoolSize']=0xa;
_0x3d6b4d['_codecs']={

};
_0x3d6b4d['_howls']=[];
_0x3d6b4d['_muted']=!0x1;
_0x3d6b4d['_volume']=0x1;
_0x3d6b4d['_canPlayEvent']='canplaythrough';
_0x3d6b4d['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x3d6b4d['masterGain']=null;
_0x3d6b4d['noAudio']=!0x1;
_0x3d6b4d['usingWebAudio']=!0x0;
_0x3d6b4d['autoSuspend']=!0x1;
_0x3d6b4d['ctx']=null;
_0x3d6b4d['autoUnlock']=!0x0;
_0x3d6b4d['_setup']();
return _0x3d6b4d;

},'volume':function(_0x53799d){
var _0x384a6f=this||_0x10ce7a;
_0x53799d=parseFloat(_0x53799d);
_0x384a6f['ctx']||_0x1b14eb();
if('undefined'!==typeof _0x53799d&&0x0<=_0x53799d&&0x1>=_0x53799d){
_0x384a6f['_volume']=_0x53799d;
if(_0x384a6f['_muted'])return _0x384a6f;
_0x384a6f['usingWebAudio']&&_0x384a6f['masterGain']['gain']['setValueAtTime'](_0x53799d,_0x10ce7a['ctx']['currentTime']);
for(var _0x64b457=0x0;
_0x64b457<_0x384a6f['_howls']['length'];
_0x64b457++)if(!_0x384a6f['_howls'][_0x64b457]['_webAudio'])for(var _0x2c375f=_0x384a6f['_howls'][_0x64b457]['_getSoundIds'](),_0x3b0cea=0x0;
_0x3b0cea<_0x2c375f['length'];
_0x3b0cea++){
var _0x35b463=_0x384a6f['_howls'][_0x64b457]['_soundById'](_0x2c375f[_0x3b0cea]);
_0x35b463&&_0x35b463['_node']&&(_0x35b463['_node']['volume']=_0x35b463['_volume']*_0x53799d);

}return _0x384a6f;

}return _0x384a6f['_volume'];

},'mute':function(_0x544ba0){
var _0x46ae15=this||_0x10ce7a;
_0x46ae15['ctx']||_0x1b14eb();
_0x46ae15['_muted']=_0x544ba0;
_0x46ae15['usingWebAudio']&&_0x46ae15['masterGain']['gain']['setValueAtTime'](_0x544ba0?0x0:_0x46ae15['_volume'],_0x10ce7a['ctx']['currentTime']);
for(var _0x5ce13a=0x0;
_0x5ce13a<_0x46ae15['_howls']['length'];
_0x5ce13a++)if(!_0x46ae15['_howls'][_0x5ce13a]['_webAudio'])for(var _0xd46e81=_0x46ae15['_howls'][_0x5ce13a]['_getSoundIds'](),_0x5a4ac9=0x0;
_0x5a4ac9<_0xd46e81['length'];
_0x5a4ac9++){
var _0x219d63=_0x46ae15['_howls'][_0x5ce13a]['_soundById'](_0xd46e81[_0x5a4ac9]);
_0x219d63&&_0x219d63['_node']&&(_0x219d63['_node']['muted']=_0x544ba0?!0x0:_0x219d63['_muted']);

}return _0x46ae15;

},'unload':function(){
for(var _0x1237c9=this||_0x10ce7a,_0x166e1d=_0x1237c9['_howls']['length']-0x1;
0x0<=_0x166e1d;
_0x166e1d--)_0x1237c9['_howls'][_0x166e1d]['unload']();
_0x1237c9['usingWebAudio']&&_0x1237c9['ctx']&&'undefined'!==typeof _0x1237c9['ctx']['close']&&(_0x1237c9['ctx']['close'](),_0x1237c9['ctx']=null,_0x1b14eb());
return _0x1237c9;

},'codecs':function(_0x14fee9){
return(this||_0x10ce7a)['_codecs'][_0x14fee9['replace'](/^x-/,'')];

},'_setup':function(){
var _0x1b4752=this||_0x10ce7a;
_0x1b4752['state']=_0x1b4752['ctx']?_0x1b4752['ctx']['state']||'suspended':'suspended';
_0x1b4752['_autoSuspend']();
if(!_0x1b4752['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x3547fd=new Audio();
'undefined'===typeof _0x3547fd['oncanplaythrough']&&(_0x1b4752['_canPlayEvent']='canplay');

}catch(_0x1d1608){
_0x1b4752['noAudio']=!0x0;

}else _0x1b4752['noAudio']=!0x0;
try{
_0x3547fd=new Audio(),_0x3547fd['muted']&&(_0x1b4752['noAudio']=!0x0);

}catch(_0x94fed5){

}_0x1b4752['noAudio']||_0x1b4752['_setupCodecs']();
return _0x1b4752;

},'_setupCodecs':function(){
var _0x2af69e=this||_0x10ce7a,_0x3eab4a=null;
try{
_0x3eab4a='undefined'!==typeof Audio?new Audio():null;

}catch(_0x20c5d5){
return _0x2af69e;

}if(!_0x3eab4a||'function'!==typeof _0x3eab4a['canPlayType'])return _0x2af69e;
var _0x16e244=_0x3eab4a['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x52d6df=_0x2af69e['_navigator']&&_0x2af69e['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x52d6df=_0x52d6df&&0x21>parseInt(_0x52d6df[0x0]['split']('/')[0x1],0xa);
_0x2af69e['_codecs']={
'mp3':!(_0x52d6df||!_0x16e244&&!_0x3eab4a['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x16e244,'opus':!!_0x3eab4a['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x3eab4a['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x3eab4a['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x3eab4a['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x3eab4a['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x3eab4a['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x3eab4a['canPlayType']('audio/x-m4a;
')||_0x3eab4a['canPlayType']('audio/m4a;
')||_0x3eab4a['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x3eab4a['canPlayType']('audio/x-mp4;
')||_0x3eab4a['canPlayType']('audio/mp4;
')||_0x3eab4a['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x3eab4a['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x3eab4a['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x3eab4a['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x3eab4a['canPlayType']('audio/x-flac;
')||_0x3eab4a['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x2af69e;

},'_unlockAudio':function(){
var _0xe3536b=this||_0x10ce7a;
if(!_0xe3536b['_audioUnlocked']&&_0xe3536b['ctx']){
_0xe3536b['_audioUnlocked']=!0x1;
_0xe3536b['autoUnlock']=!0x1;
!_0xe3536b['_mobileUnloaded']&&0xac44!==_0xe3536b['ctx']['sampleRate']&&(_0xe3536b['_mobileUnloaded']=!0x0,_0xe3536b['unload']());
_0xe3536b['ctx']||_0x1b14eb();
_0xe3536b['ctx']&&(_0xe3536b['_scratchBuffer']=_0xe3536b['ctx']['createBuffer'](0x1,0x1,0x5622));
var _0x5cfb25=function(){
for(var _0x5560db=0x0;
_0x5560db<_0xe3536b['html5PoolSize'];
_0x5560db++)try{
var _0x4e8042=new Audio();
_0x4e8042['_unlocked']=!0x0;
_0xe3536b['_releaseHtml5Audio'](_0x4e8042);

}catch(_0x28af7b){
_0xe3536b['noAudio']=!0x0;

}for(_0x5560db=0x0;
_0x5560db<_0xe3536b['_howls']['length'];
_0x5560db++)if(!_0xe3536b['_howls'][_0x5560db]['_webAudio'])for(var _0x4e8042=_0xe3536b['_howls'][_0x5560db]['_getSoundIds'](),_0x4b5e6f=0x0;
_0x4b5e6f<_0x4e8042['length'];
_0x4b5e6f++){
var _0xe2d1d0=_0xe3536b['_howls'][_0x5560db]['_soundById'](_0x4e8042[_0x4b5e6f]);
_0xe2d1d0&&_0xe2d1d0['_node']&&!_0xe2d1d0['_node']['_unlocked']&&(_0xe2d1d0['_node']['_unlocked']=!0x0,_0xe2d1d0['_node']['load']());

}_0xe3536b['_autoResume']();
_0xe3536b['ctx']||_0x1b14eb();
var _0xd5a208=_0xe3536b['ctx']['createBufferSource']();
_0xd5a208['buffer']=_0xe3536b['_scratchBuffer'];
_0xd5a208['connect'](_0xe3536b['ctx']['destination']);
'undefined'===typeof _0xd5a208['start']?_0xd5a208['noteOn'](0x0):_0xd5a208['start'](0x0);
'function'===typeof _0xe3536b['ctx']['resume']&&_0xe3536b['ctx']['resume']();
_0xd5a208['onended']=function(){
_0xd5a208['disconnect'](0x0);
_0xe3536b['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x5cfb25,!0x0);
document['removeEventListener']('touchend',_0x5cfb25,!0x0);
document['removeEventListener']('click',_0x5cfb25,!0x0);
for(var _0x3b7079=0x0;
_0x3b7079<_0xe3536b['_howls']['length'];
_0x3b7079++)_0xe3536b['_howls'][_0x3b7079]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x5cfb25,!0x0);
document['addEventListener']('touchend',_0x5cfb25,!0x0);
document['addEventListener']('click',_0x5cfb25,!0x0);
return _0xe3536b;

}
},'_obtainHtml5Audio':function(){
var _0x576c1f=this||_0x10ce7a;
if(_0x576c1f['_html5AudioPool']['length'])return _0x576c1f['_html5AudioPool']['pop']();
(_0x576c1f=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x576c1f instanceof Promise||'function'===typeof _0x576c1f['then'])&&_0x576c1f['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x3f8da0){
var _0x3f8dab=this||_0x10ce7a;
_0x3f8da0['_unlocked']&&_0x3f8dab['_html5AudioPool']['push'](_0x3f8da0);
return _0x3f8dab;

},'_autoSuspend':function(){
var _0x1e175f=this;
if(_0x1e175f['autoSuspend']&&_0x1e175f['ctx']&&'undefined'!==typeof _0x1e175f['ctx']['suspend']&&_0x10ce7a['usingWebAudio']){
for(var _0x3477ca=0x0;
_0x3477ca<_0x1e175f['_howls']['length'];
_0x3477ca++)if(_0x1e175f['_howls'][_0x3477ca]['_webAudio'])for(var _0x4883f5=0x0;
_0x4883f5<_0x1e175f['_howls'][_0x3477ca]['_sounds']['length'];
_0x4883f5++)if(!_0x1e175f['_howls'][_0x3477ca]['_sounds'][_0x4883f5]['_paused'])return _0x1e175f;
_0x1e175f['_suspendTimer']&&clearTimeout(_0x1e175f['_suspendTimer']);
_0x1e175f['_suspendTimer']=setTimeout(function(){
_0x1e175f['autoSuspend']&&(_0x1e175f['_suspendTimer']=null,_0x1e175f['state']='suspending',_0x1e175f['ctx']['suspend']()['then'](function(){
_0x1e175f['state']='suspended';
_0x1e175f['_resumeAfterSuspend']&&(delete _0x1e175f['_resumeAfterSuspend'],_0x1e175f['_autoResume']());

}));

},0x7530);
return _0x1e175f;

}
},'_autoResume':function(){
var _0xf8a1f8=this;
if(_0xf8a1f8['ctx']&&'undefined'!==typeof _0xf8a1f8['ctx']['resume']&&_0x10ce7a['usingWebAudio'])return'running'===_0xf8a1f8['state']&&_0xf8a1f8['_suspendTimer']?(clearTimeout(_0xf8a1f8['_suspendTimer']),_0xf8a1f8['_suspendTimer']=null):'suspended'===_0xf8a1f8['state']?(_0xf8a1f8['ctx']['resume']()['then'](function(){
_0xf8a1f8['state']='running';
for(var _0x1a6552=0x0;
_0x1a6552<_0xf8a1f8['_howls']['length'];
_0x1a6552++)_0xf8a1f8['_howls'][_0x1a6552]['_emit']('resume');

}),_0xf8a1f8['_suspendTimer']&&(clearTimeout(_0xf8a1f8['_suspendTimer']),_0xf8a1f8['_suspendTimer']=null)):'suspending'===_0xf8a1f8['state']&&(_0xf8a1f8['_resumeAfterSuspend']=!0x0),_0xf8a1f8;

}
};
var _0x10ce7a=new _0x42f7ca(),_0x33f41a=function(_0x41780d){
!_0x41780d['src']||0x0===_0x41780d['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x41780d);

};
_0x33f41a['prototype']={
'init':function(_0x53a467){
var _0x4a1fdb=this;
_0x10ce7a['ctx']||_0x1b14eb();
_0x4a1fdb['_autoplay']=_0x53a467['autoplay']||!0x1;
_0x4a1fdb['_format']='string'!==typeof _0x53a467['format']?_0x53a467['format']:[_0x53a467['format']];
_0x4a1fdb['_html5']=_0x53a467['html5']||!0x1;
_0x4a1fdb['_muted']=_0x53a467['mute']||!0x1;
_0x4a1fdb['_loop']=_0x53a467['loop']||!0x1;
_0x4a1fdb['_pool']=_0x53a467['pool']||0x5;
_0x4a1fdb['_preload']='boolean'===typeof _0x53a467['preload']?_0x53a467['preload']:!0x0;
_0x4a1fdb['_rate']=_0x53a467['rate']||0x1;
_0x4a1fdb['_sprite']=_0x53a467['sprite']||{

};
_0x4a1fdb['_src']='string'!==typeof _0x53a467['src']?_0x53a467['src']:[_0x53a467['src']];
_0x4a1fdb['_volume']=void 0x0!==_0x53a467['volume']?_0x53a467['volume']:0x1;
_0x4a1fdb['_xhrWithCredentials']=_0x53a467['xhrWithCredentials']||!0x1;
_0x4a1fdb['_duration']=0x0;
_0x4a1fdb['_state']='unloaded';
_0x4a1fdb['_sounds']=[];
_0x4a1fdb['_endTimers']={

};
_0x4a1fdb['_queue']=[];
_0x4a1fdb['_playLock']=!0x1;
_0x4a1fdb['_onend']=_0x53a467['onend']?[{
'fn':_0x53a467['onend']
}]:[];
_0x4a1fdb['_onfade']=_0x53a467['onfade']?[{
'fn':_0x53a467['onfade']
}]:[];
_0x4a1fdb['_onload']=_0x53a467['onload']?[{
'fn':_0x53a467['onload']
}]:[];
_0x4a1fdb['_onloaderror']=_0x53a467['onloaderror']?[{
'fn':_0x53a467['onloaderror']
}]:[];
_0x4a1fdb['_onplayerror']=_0x53a467['onplayerror']?[{
'fn':_0x53a467['onplayerror']
}]:[];
_0x4a1fdb['_onpause']=_0x53a467['onpause']?[{
'fn':_0x53a467['onpause']
}]:[];
_0x4a1fdb['_onplay']=_0x53a467['onplay']?[{
'fn':_0x53a467['onplay']
}]:[];
_0x4a1fdb['_onstop']=_0x53a467['onstop']?[{
'fn':_0x53a467['onstop']
}]:[];
_0x4a1fdb['_onmute']=_0x53a467['onmute']?[{
'fn':_0x53a467['onmute']
}]:[];
_0x4a1fdb['_onvolume']=_0x53a467['onvolume']?[{
'fn':_0x53a467['onvolume']
}]:[];
_0x4a1fdb['_onrate']=_0x53a467['onrate']?[{
'fn':_0x53a467['onrate']
}]:[];
_0x4a1fdb['_onseek']=_0x53a467['onseek']?[{
'fn':_0x53a467['onseek']
}]:[];
_0x4a1fdb['_onunlock']=_0x53a467['onunlock']?[{
'fn':_0x53a467['onunlock']
}]:[];
_0x4a1fdb['_onresume']=[];
_0x4a1fdb['_webAudio']=_0x10ce7a['usingWebAudio']&&!_0x4a1fdb['_html5'];
'undefined'!==typeof _0x10ce7a['ctx']&&_0x10ce7a['ctx']&&_0x10ce7a['autoUnlock']&&_0x10ce7a['_unlockAudio']();
_0x10ce7a['_howls']['push'](_0x4a1fdb);
_0x4a1fdb['_autoplay']&&_0x4a1fdb['_queue']['push']({
'event':'play','action':function(){
_0x4a1fdb['play']();

}
});
_0x4a1fdb['_preload']&&_0x4a1fdb['load']();
return _0x4a1fdb;

},'load':function(){
var _0x10b5aa=null;
if(_0x10ce7a['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x42e579=0x0;
_0x42e579<this['_src']['length'];
_0x42e579++){
var _0xa86143,_0x2c02c1;
if(this['_format']&&this['_format'][_0x42e579])_0xa86143=this['_format'][_0x42e579];
else{
_0x2c02c1=this['_src'][_0x42e579];
if('string'!==typeof _0x2c02c1){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0xa86143=/^data:audio\/([^;
,]+);
/i['exec'](_0x2c02c1))||(_0xa86143=/\.([^.]+)$/['exec'](_0x2c02c1['split']('?',0x1)[0x0]));
_0xa86143&&(_0xa86143=_0xa86143[0x1]['toLowerCase']());

}_0xa86143||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0xa86143&&_0x10ce7a['codecs'](_0xa86143)){
_0x10b5aa=this['_src'][_0x42e579];
break;

}
}if(_0x10b5aa){
this['_src']=_0x10b5aa;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x10b5aa['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0xf89f2(this);
if(this['_webAudio']){
var _0x3fcb3d=this,_0xfa9fd0=_0x3fcb3d['_src'];
if(_0x1af0a2[_0xfa9fd0])_0x3fcb3d['_duration']=_0x1af0a2[_0xfa9fd0]['duration'],_0x1db6f1(_0x3fcb3d);
else if(/^data:[^;
]+;
base64,/['test'](_0xfa9fd0)){
_0x10b5aa=atob(_0xfa9fd0['split'](',')[0x1]);
_0x42e579=new Uint8Array(_0x10b5aa['length']);
for(_0xa86143=0x0;
_0xa86143<_0x10b5aa['length'];
++_0xa86143)_0x42e579[_0xa86143]=_0x10b5aa['charCodeAt'](_0xa86143);
_0x5010f7(_0x42e579['buffer'],_0x3fcb3d);

}else{
var _0x193103=new XMLHttpRequest();
_0x193103['open']('GET',_0xfa9fd0,!0x0);
_0x193103['withCredentials']=_0x3fcb3d['_xhrWithCredentials'];
_0x193103['responseType']='arraybuffer';
_0x193103['onload']=function(){
var _0x56e2bd=(_0x193103['status']+'')[0x0];
'0'!==_0x56e2bd&&'2'!==_0x56e2bd&&'3'!==_0x56e2bd?_0x3fcb3d['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x193103['status']+'.'):_0x5010f7(_0x193103['response'],_0x3fcb3d);

};
_0x193103['onerror']=function(){
_0x3fcb3d['_webAudio']&&(_0x3fcb3d['_html5']=!0x0,_0x3fcb3d['_webAudio']=!0x1,_0x3fcb3d['_sounds']=[],delete _0x1af0a2[_0xfa9fd0],_0x3fcb3d['load']());

};
try{
_0x193103['send']();

}catch(_0x3a3c69){
_0x193103['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x112e0e,_0x3a1ec8){
var _0x410939=this,_0xf28452=null;
if('number'===typeof _0x112e0e)_0xf28452=_0x112e0e,_0x112e0e=null;
else{
if('string'===typeof _0x112e0e&&'loaded'===_0x410939['_state']&&!_0x410939['_sprite'][_0x112e0e])return null;
if('undefined'===typeof _0x112e0e&&(_0x112e0e='__default',!_0x410939['_playLock'])){
for(var _0x28a629=0x0,_0x3c9b77=0x0;
_0x3c9b77<_0x410939['_sounds']['length'];
_0x3c9b77++)_0x410939['_sounds'][_0x3c9b77]['_paused']&&!_0x410939['_sounds'][_0x3c9b77]['_ended']&&(_0x28a629++,_0xf28452=_0x410939['_sounds'][_0x3c9b77]['_id']);
0x1===_0x28a629?_0x112e0e=null:_0xf28452=null;

}
}var _0x4f7aee=_0xf28452?_0x410939['_soundById'](_0xf28452):_0x410939['_inactiveSound']();
if(!_0x4f7aee)return null;
_0xf28452&&!_0x112e0e&&(_0x112e0e=_0x4f7aee['_sprite']||'__default');
if('loaded'!==_0x410939['_state']){
_0x4f7aee['_sprite']=_0x112e0e;
_0x4f7aee['_ended']=!0x1;
var _0x4dcff9=_0x4f7aee['_id'];
_0x410939['_queue']['push']({
'event':'play','action':function(){
_0x410939['play'](_0x4dcff9);

}
});
return _0x4dcff9;

}if(_0xf28452&&!_0x4f7aee['_paused'])return _0x3a1ec8||_0x410939['_loadQueue']('play'),_0x4f7aee['_id'];
_0x410939['_webAudio']&&_0x10ce7a['_autoResume']();
var _0x1971bc=Math['max'](0x0,0x0<_0x4f7aee['_seek']?_0x4f7aee['_seek']:_0x410939['_sprite'][_0x112e0e][0x0]/0x3e8),_0x4bab87=Math['max'](0x0,(_0x410939['_sprite'][_0x112e0e][0x0]+_0x410939['_sprite'][_0x112e0e][0x1])/0x3e8-_0x1971bc),_0x42413b=0x3e8*_0x4bab87/Math['abs'](_0x4f7aee['_rate']),_0x4526d2=_0x410939['_sprite'][_0x112e0e][0x0]/0x3e8,_0x203fda=(_0x410939['_sprite'][_0x112e0e][0x0]+_0x410939['_sprite'][_0x112e0e][0x1])/0x3e8,_0x436ebc=!(!_0x4f7aee['_loop']&&!_0x410939['_sprite'][_0x112e0e][0x2]);
_0x4f7aee['_sprite']=_0x112e0e;
_0x4f7aee['_ended']=!0x1;
var _0x60e770=function(){
_0x4f7aee['_paused']=!0x1;
_0x4f7aee['_seek']=_0x1971bc;
_0x4f7aee['_start']=_0x4526d2;
_0x4f7aee['_stop']=_0x203fda;
_0x4f7aee['_loop']=_0x436ebc;

};
if(_0x1971bc>=_0x203fda)_0x410939['_ended'](_0x4f7aee);
else{
var _0x3880a6=_0x4f7aee['_node'];
if(_0x410939['_webAudio'])_0xf28452=function(){
_0x410939['_playLock']=!0x1;
_0x60e770();
_0x410939['_refreshBuffer'](_0x4f7aee);
_0x3880a6['gain']['setValueAtTime'](_0x4f7aee['_muted']||_0x410939['_muted']?0x0:_0x4f7aee['_volume'],_0x10ce7a['ctx']['currentTime']);
_0x4f7aee['_playStart']=_0x10ce7a['ctx']['currentTime'];
'undefined'===typeof _0x3880a6['bufferSource']['start']?_0x4f7aee['_loop']?_0x3880a6['bufferSource']['noteGrainOn'](0x0,_0x1971bc,0x15180):_0x3880a6['bufferSource']['noteGrainOn'](0x0,_0x1971bc,_0x4bab87):_0x4f7aee['_loop']?_0x3880a6['bufferSource']['start'](0x0,_0x1971bc,0x15180):_0x3880a6['bufferSource']['start'](0x0,_0x1971bc,_0x4bab87);
Infinity!==_0x42413b&&(_0x410939['_endTimers'][_0x4f7aee['_id']]=setTimeout(_0x410939['_ended']['bind'](_0x410939,_0x4f7aee),_0x42413b));
_0x3a1ec8||setTimeout(function(){
_0x410939['_emit']('play',_0x4f7aee['_id']);
_0x410939['_loadQueue']();

},0x0);

},'running'===_0x10ce7a['state']?_0xf28452():(_0x410939['_playLock']=!0x0,_0x410939['once']('resume',_0xf28452),_0x410939['_clearTimer'](_0x4f7aee['_id']));
else{
var _0x2fedf2=function(){
_0x3880a6['currentTime']=_0x1971bc;
_0x3880a6['muted']=_0x4f7aee['_muted']||_0x410939['_muted']||_0x10ce7a['_muted']||_0x3880a6['muted'];
_0x3880a6['volume']=_0x4f7aee['_volume']*_0x10ce7a['volume']();
_0x3880a6['playbackRate']=_0x4f7aee['_rate'];
try{
var _0x852555=_0x3880a6['play']();
_0x852555&&'undefined'!==typeof Promise&&(_0x852555 instanceof Promise||'function'===typeof _0x852555['then'])?(_0x410939['_playLock']=!0x0,_0x60e770(),_0x852555['then'](function(){
_0x410939['_playLock']=!0x1;
_0x3880a6['_unlocked']=!0x0;
_0x3a1ec8||(_0x410939['_emit']('play',_0x4f7aee['_id']),_0x410939['_loadQueue']());

})['catch'](function(){
_0x410939['_playLock']=!0x1;
_0x410939['_emit']('playerror',_0x4f7aee['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x4f7aee['_ended']=!0x0;
_0x4f7aee['_paused']=!0x0;

})):_0x3a1ec8||(_0x410939['_playLock']=!0x1,_0x60e770(),_0x410939['_emit']('play',_0x4f7aee['_id']),_0x410939['_loadQueue']());
_0x3880a6['playbackRate']=_0x4f7aee['_rate'];
_0x3880a6['paused']?_0x410939['_emit']('playerror',_0x4f7aee['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x112e0e||_0x4f7aee['_loop']?_0x410939['_endTimers'][_0x4f7aee['_id']]=setTimeout(_0x410939['_ended']['bind'](_0x410939,_0x4f7aee),_0x42413b):(_0x410939['_endTimers'][_0x4f7aee['_id']]=function(){
_0x410939['_ended'](_0x4f7aee);
_0x3880a6['removeEventListener']('ended',_0x410939['_endTimers'][_0x4f7aee['_id']],!0x1);

},_0x3880a6['addEventListener']('ended',_0x410939['_endTimers'][_0x4f7aee['_id']],!0x1));

}catch(_0x30dfdd){
_0x410939['_emit']('playerror',_0x4f7aee['_id'],_0x30dfdd);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x3880a6['src']&&(_0x3880a6['src']=_0x410939['_src'],_0x3880a6['load']());
_0xf28452=window&&window['ejecta']||!_0x3880a6['readyState']&&_0x10ce7a['_navigator']['isCocoonJS'];
if(0x3<=_0x3880a6['readyState']||_0xf28452)_0x2fedf2();
else{
_0x410939['_playLock']=!0x0;
var _0x17d791=function(){
_0x2fedf2();
_0x3880a6['removeEventListener'](_0x10ce7a['_canPlayEvent'],_0x17d791,!0x1);

};
_0x3880a6['addEventListener'](_0x10ce7a['_canPlayEvent'],_0x17d791,!0x1);
_0x410939['_clearTimer'](_0x4f7aee['_id']);

}
}return _0x4f7aee['_id'];

}
},'pause':function(_0x45b8aa,_0x1166b2){
var _0x369d4e=this;
if('loaded'!==_0x369d4e['_state']||_0x369d4e['_playLock'])return _0x369d4e['_queue']['push']({
'event':'pause','action':function(){
_0x369d4e['pause'](_0x45b8aa);

}
}),_0x369d4e;
for(var _0x1516a2=_0x369d4e['_getSoundIds'](_0x45b8aa),_0xbd1b0f=0x0;
_0xbd1b0f<_0x1516a2['length'];
_0xbd1b0f++){
_0x369d4e['_clearTimer'](_0x1516a2[_0xbd1b0f]);
var _0xc17b0f=_0x369d4e['_soundById'](_0x1516a2[_0xbd1b0f]);
if(_0xc17b0f&&!_0xc17b0f['_paused']&&(_0xc17b0f['_seek']=_0x369d4e['seek'](_0x1516a2[_0xbd1b0f]),_0xc17b0f['_rateSeek']=0x0,_0xc17b0f['_paused']=!0x0,_0x369d4e['_stopFade'](_0x1516a2[_0xbd1b0f]),_0xc17b0f['_node']))if(_0x369d4e['_webAudio']){
if(!_0xc17b0f['_node']['bufferSource'])continue;
'undefined'===typeof _0xc17b0f['_node']['bufferSource']['stop']?_0xc17b0f['_node']['bufferSource']['noteOff'](0x0):_0xc17b0f['_node']['bufferSource']['stop'](0x0);
_0x369d4e['_cleanBuffer'](_0xc17b0f['_node']);

}else(!isNaN(_0xc17b0f['_node']['duration'])||Infinity===_0xc17b0f['_node']['duration'])&&_0xc17b0f['_node']['pause']();
_0x1166b2||_0x369d4e['_emit']('pause',_0xc17b0f?_0xc17b0f['_id']:null);

}return _0x369d4e;

},'stop':function(_0x1e02c3,_0x158440){
var _0x13d398=this;
if('loaded'!==_0x13d398['_state']||_0x13d398['_playLock'])return _0x13d398['_queue']['push']({
'event':'stop','action':function(){
_0x13d398['stop'](_0x1e02c3);

}
}),_0x13d398;
for(var _0x2b29e5=_0x13d398['_getSoundIds'](_0x1e02c3),_0x2af4be=0x0;
_0x2af4be<_0x2b29e5['length'];
_0x2af4be++){
_0x13d398['_clearTimer'](_0x2b29e5[_0x2af4be]);
var _0x5bd712=_0x13d398['_soundById'](_0x2b29e5[_0x2af4be]);
if(_0x5bd712){
_0x5bd712['_seek']=_0x5bd712['_start']||0x0;
_0x5bd712['_rateSeek']=0x0;
_0x5bd712['_paused']=!0x0;
_0x5bd712['_ended']=!0x0;
_0x13d398['_stopFade'](_0x2b29e5[_0x2af4be]);
if(_0x5bd712['_node'])if(_0x13d398['_webAudio'])_0x5bd712['_node']['bufferSource']&&('undefined'===typeof _0x5bd712['_node']['bufferSource']['stop']?_0x5bd712['_node']['bufferSource']['noteOff'](0x0):_0x5bd712['_node']['bufferSource']['stop'](0x0),_0x13d398['_cleanBuffer'](_0x5bd712['_node']));
else if(!isNaN(_0x5bd712['_node']['duration'])||Infinity===_0x5bd712['_node']['duration'])_0x5bd712['_node']['currentTime']=_0x5bd712['_start']||0x0,_0x5bd712['_node']['pause'](),Infinity===_0x5bd712['_node']['duration']&&_0x13d398['_clearSound'](_0x5bd712['_node']);
_0x158440||_0x13d398['_emit']('stop',_0x5bd712['_id']);

}
}return _0x13d398;

},'mute':function(_0x150f95,_0x34e138){
var _0x2a89ba=this;
if('loaded'!==_0x2a89ba['_state']||_0x2a89ba['_playLock'])return _0x2a89ba['_queue']['push']({
'event':'mute','action':function(){
_0x2a89ba['mute'](_0x150f95,_0x34e138);

}
}),_0x2a89ba;
if('undefined'===typeof _0x34e138)if('boolean'===typeof _0x150f95)_0x2a89ba['_muted']=_0x150f95;
else return _0x2a89ba['_muted'];
for(var _0x15a86e=_0x2a89ba['_getSoundIds'](_0x34e138),_0x3e825f=0x0;
_0x3e825f<_0x15a86e['length'];
_0x3e825f++){
var _0x104895=_0x2a89ba['_soundById'](_0x15a86e[_0x3e825f]);
_0x104895&&(_0x104895['_muted']=_0x150f95,_0x104895['_interval']&&_0x2a89ba['_stopFade'](_0x104895['_id']),_0x2a89ba['_webAudio']&&_0x104895['_node']?_0x104895['_node']['gain']['setValueAtTime'](_0x150f95?0x0:_0x104895['_volume'],_0x10ce7a['ctx']['currentTime']):_0x104895['_node']&&(_0x104895['_node']['muted']=_0x10ce7a['_muted']?!0x0:_0x150f95),_0x2a89ba['_emit']('mute',_0x104895['_id']));

}return _0x2a89ba;

},'volume':function(){
var _0x345fc0=this,_0x2f8201=arguments,_0x20a42d,_0x21316c;
if(0x0===_0x2f8201['length'])return _0x345fc0['_volume'];
0x1===_0x2f8201['length']||0x2===_0x2f8201['length']&&'undefined'===typeof _0x2f8201[0x1]?0x0<=_0x345fc0['_getSoundIds']()['indexOf'](_0x2f8201[0x0])?_0x21316c=parseInt(_0x2f8201[0x0],0xa):_0x20a42d=parseFloat(_0x2f8201[0x0]):0x2<=_0x2f8201['length']&&(_0x20a42d=parseFloat(_0x2f8201[0x0]),_0x21316c=parseInt(_0x2f8201[0x1],0xa));
var _0x37d9f0;
if('undefined'!==typeof _0x20a42d&&0x0<=_0x20a42d&&0x1>=_0x20a42d){
if('loaded'!==_0x345fc0['_state']||_0x345fc0['_playLock'])return _0x345fc0['_queue']['push']({
'event':'volume','action':function(){
_0x345fc0['volume']['apply'](_0x345fc0,_0x2f8201);

}
}),_0x345fc0;
'undefined'===typeof _0x21316c&&(_0x345fc0['_volume']=_0x20a42d);
_0x21316c=_0x345fc0['_getSoundIds'](_0x21316c);
for(var _0x339050=0x0;
_0x339050<_0x21316c['length'];
_0x339050++)if(_0x37d9f0=_0x345fc0['_soundById'](_0x21316c[_0x339050]))_0x37d9f0['_volume']=_0x20a42d,_0x2f8201[0x2]||_0x345fc0['_stopFade'](_0x21316c[_0x339050]),_0x345fc0['_webAudio']&&_0x37d9f0['_node']&&!_0x37d9f0['_muted']?_0x37d9f0['_node']['gain']['setValueAtTime'](_0x20a42d,_0x10ce7a['ctx']['currentTime']):_0x37d9f0['_node']&&!_0x37d9f0['_muted']&&(_0x37d9f0['_node']['volume']=_0x20a42d*_0x10ce7a['volume']()),_0x345fc0['_emit']('volume',_0x37d9f0['_id']);

}else return(_0x37d9f0=_0x21316c?_0x345fc0['_soundById'](_0x21316c):_0x345fc0['_sounds'][0x0])?_0x37d9f0['_volume']:0x0;
return _0x345fc0;

},'fade':function(_0x448a0e,_0x4d2689,_0x30849f,_0x1fc274){
var _0x2f784d=this;
if('loaded'!==_0x2f784d['_state']||_0x2f784d['_playLock'])return _0x2f784d['_queue']['push']({
'event':'fade','action':function(){
_0x2f784d['fade'](_0x448a0e,_0x4d2689,_0x30849f,_0x1fc274);

}
}),_0x2f784d;
_0x448a0e=parseFloat(_0x448a0e);
_0x4d2689=parseFloat(_0x4d2689);
_0x30849f=parseFloat(_0x30849f);
_0x2f784d['volume'](_0x448a0e,_0x1fc274);
for(var _0x2f424b=_0x2f784d['_getSoundIds'](_0x1fc274),_0x1be41b=0x0;
_0x1be41b<_0x2f424b['length'];
_0x1be41b++){
var _0x1014a7=_0x2f784d['_soundById'](_0x2f424b[_0x1be41b]);
if(_0x1014a7){
_0x1fc274||_0x2f784d['_stopFade'](_0x2f424b[_0x1be41b]);
if(_0x2f784d['_webAudio']&&!_0x1014a7['_muted']){
var _0x38dc89=_0x10ce7a['ctx']['currentTime'],_0x14e519=_0x38dc89+_0x30849f/0x3e8;
_0x1014a7['_volume']=_0x448a0e;
_0x1014a7['_node']['gain']['setValueAtTime'](_0x448a0e,_0x38dc89);
_0x1014a7['_node']['gain']['linearRampToValueAtTime'](_0x4d2689,_0x14e519);

}_0x2f784d['_startFadeInterval'](_0x1014a7,_0x448a0e,_0x4d2689,_0x30849f,_0x2f424b[_0x1be41b],'undefined'===typeof _0x1fc274);

}
}return _0x2f784d;

},'_startFadeInterval':function(_0x359799,_0x3d8995,_0x2fbed7,_0x2a9f86,_0x1d4b9c,_0xc61a4e){
var _0x3736aa=this,_0x3dfd60=_0x3d8995,_0x6f31dd=_0x2fbed7-_0x3d8995;
_0x1d4b9c=Math['abs'](_0x6f31dd/0.01);
_0x1d4b9c=Math['max'](0x4,0x0<_0x1d4b9c?_0x2a9f86/_0x1d4b9c:_0x2a9f86);
var _0x475792=Date['now']();
_0x359799['_fadeTo']=_0x2fbed7;
_0x359799['_interval']=setInterval(function(){
var _0x5b7313=(Date['now']()-_0x475792)/_0x2a9f86;
_0x475792=Date['now']();
_0x3dfd60+=_0x6f31dd*_0x5b7313;
_0x3dfd60=Math['max'](0x0,_0x3dfd60);
_0x3dfd60=Math['min'](0x1,_0x3dfd60);
_0x3dfd60=Math['round'](0x64*_0x3dfd60)/0x64;
_0x3736aa['_webAudio']?_0x359799['_volume']=_0x3dfd60:_0x3736aa['volume'](_0x3dfd60,_0x359799['_id'],!0x0);
_0xc61a4e&&(_0x3736aa['_volume']=_0x3dfd60);
if(_0x2fbed7<_0x3d8995&&_0x3dfd60<=_0x2fbed7||_0x2fbed7>_0x3d8995&&_0x3dfd60>=_0x2fbed7)clearInterval(_0x359799['_interval']),_0x359799['_interval']=null,_0x359799['_fadeTo']=null,_0x3736aa['volume'](_0x2fbed7,_0x359799['_id']),_0x3736aa['_emit']('fade',_0x359799['_id']);

},_0x1d4b9c);

},'_stopFade':function(_0x267067){
var _0x34277c=this['_soundById'](_0x267067);
_0x34277c&&_0x34277c['_interval']&&(this['_webAudio']&&_0x34277c['_node']['gain']['cancelScheduledValues'](_0x10ce7a['ctx']['currentTime']),clearInterval(_0x34277c['_interval']),_0x34277c['_interval']=null,this['volume'](_0x34277c['_fadeTo'],_0x267067),_0x34277c['_fadeTo']=null,this['_emit']('fade',_0x267067));
return this;

},'loop':function(){
var _0x25d24f=arguments,_0x5a2c0a,_0x3eb736;
if(0x0===_0x25d24f['length'])return this['_loop'];
if(0x1===_0x25d24f['length'])if('boolean'===typeof _0x25d24f[0x0])this['_loop']=_0x5a2c0a=_0x25d24f[0x0];
else return(_0x25d24f=this['_soundById'](parseInt(_0x25d24f[0x0],0xa)))?_0x25d24f['_loop']:!0x1;
else 0x2===_0x25d24f['length']&&(_0x5a2c0a=_0x25d24f[0x0],_0x3eb736=parseInt(_0x25d24f[0x1],0xa));
_0x3eb736=this['_getSoundIds'](_0x3eb736);
for(var _0x14edb7=0x0;
_0x14edb7<_0x3eb736['length'];
_0x14edb7++)if(_0x25d24f=this['_soundById'](_0x3eb736[_0x14edb7]))if(_0x25d24f['_loop']=_0x5a2c0a,this['_webAudio']&&_0x25d24f['_node']&&_0x25d24f['_node']['bufferSource']&&(_0x25d24f['_node']['bufferSource']['loop']=_0x5a2c0a))_0x25d24f['_node']['bufferSource']['loopStart']=_0x25d24f['_start']||0x0,_0x25d24f['_node']['bufferSource']['loopEnd']=_0x25d24f['_stop'];
return this;

},'rate':function(){
var _0x50a33f=this,_0x36cf4=arguments,_0x2c17b4,_0x207c78;
0x0===_0x36cf4['length']?_0x207c78=_0x50a33f['_sounds'][0x0]['_id']:0x1===_0x36cf4['length']?0x0<=_0x50a33f['_getSoundIds']()['indexOf'](_0x36cf4[0x0])?_0x207c78=parseInt(_0x36cf4[0x0],0xa):_0x2c17b4=parseFloat(_0x36cf4[0x0]):0x2===_0x36cf4['length']&&(_0x2c17b4=parseFloat(_0x36cf4[0x0]),_0x207c78=parseInt(_0x36cf4[0x1],0xa));
var _0x16aba9;
if('number'===typeof _0x2c17b4){
if('loaded'!==_0x50a33f['_state']||_0x50a33f['_playLock'])return _0x50a33f['_queue']['push']({
'event':'rate','action':function(){
_0x50a33f['rate']['apply'](_0x50a33f,_0x36cf4);

}
}),_0x50a33f;
'undefined'===typeof _0x207c78&&(_0x50a33f['_rate']=_0x2c17b4);
_0x207c78=_0x50a33f['_getSoundIds'](_0x207c78);
for(var _0x33f77a=0x0;
_0x33f77a<_0x207c78['length'];
_0x33f77a++)if(_0x16aba9=_0x50a33f['_soundById'](_0x207c78[_0x33f77a])){
_0x50a33f['playing'](_0x207c78[_0x33f77a])&&(_0x16aba9['_rateSeek']=_0x50a33f['seek'](_0x207c78[_0x33f77a]),_0x16aba9['_playStart']=_0x50a33f['_webAudio']?_0x10ce7a['ctx']['currentTime']:_0x16aba9['_playStart']);
_0x16aba9['_rate']=_0x2c17b4;
_0x50a33f['_webAudio']&&_0x16aba9['_node']&&_0x16aba9['_node']['bufferSource']?_0x16aba9['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x2c17b4,_0x10ce7a['ctx']['currentTime']):_0x16aba9['_node']&&(_0x16aba9['_node']['playbackRate']=_0x2c17b4);
var _0x5b17c2=_0x50a33f['seek'](_0x207c78[_0x33f77a]),_0x5b17c2=0x3e8*((_0x50a33f['_sprite'][_0x16aba9['_sprite']][0x0]+_0x50a33f['_sprite'][_0x16aba9['_sprite']][0x1])/0x3e8-_0x5b17c2)/Math['abs'](_0x16aba9['_rate']);
if(_0x50a33f['_endTimers'][_0x207c78[_0x33f77a]]||!_0x16aba9['_paused'])_0x50a33f['_clearTimer'](_0x207c78[_0x33f77a]),_0x50a33f['_endTimers'][_0x207c78[_0x33f77a]]=setTimeout(_0x50a33f['_ended']['bind'](_0x50a33f,_0x16aba9),_0x5b17c2);
_0x50a33f['_emit']('rate',_0x16aba9['_id']);

}
}else return(_0x16aba9=_0x50a33f['_soundById'](_0x207c78))?_0x16aba9['_rate']:_0x50a33f['_rate'];
return _0x50a33f;

},'seek':function(){
var _0x1c638b=this,_0x4fa926=arguments,_0x74ab1b,_0x5cbbe9;
0x0===_0x4fa926['length']?_0x5cbbe9=_0x1c638b['_sounds'][0x0]['_id']:0x1===_0x4fa926['length']?0x0<=_0x1c638b['_getSoundIds']()['indexOf'](_0x4fa926[0x0])?_0x5cbbe9=parseInt(_0x4fa926[0x0],0xa):_0x1c638b['_sounds']['length']&&(_0x5cbbe9=_0x1c638b['_sounds'][0x0]['_id'],_0x74ab1b=parseFloat(_0x4fa926[0x0])):0x2===_0x4fa926['length']&&(_0x74ab1b=parseFloat(_0x4fa926[0x0]),_0x5cbbe9=parseInt(_0x4fa926[0x1],0xa));
if('undefined'===typeof _0x5cbbe9)return _0x1c638b;
if('loaded'!==_0x1c638b['_state']||_0x1c638b['_playLock'])return _0x1c638b['_queue']['push']({
'event':'seek','action':function(){
_0x1c638b['seek']['apply'](_0x1c638b,_0x4fa926);

}
}),_0x1c638b;
var _0x1b1520=_0x1c638b['_soundById'](_0x5cbbe9);
if(_0x1b1520)if('number'===typeof _0x74ab1b&&0x0<=_0x74ab1b){
var _0x4a7a77=_0x1c638b['playing'](_0x5cbbe9);
_0x4a7a77&&_0x1c638b['pause'](_0x5cbbe9,!0x0);
_0x1b1520['_seek']=_0x74ab1b;
_0x1b1520['_ended']=!0x1;
_0x1c638b['_clearTimer'](_0x5cbbe9);
!_0x1c638b['_webAudio']&&_0x1b1520['_node']&&!isNaN(_0x1b1520['_node']['duration'])&&(_0x1b1520['_node']['currentTime']=_0x74ab1b);
var _0x3a6047=function(){
_0x1c638b['_emit']('seek',_0x5cbbe9);
_0x4a7a77&&_0x1c638b['play'](_0x5cbbe9,!0x0);

};
if(_0x4a7a77&&!_0x1c638b['_webAudio']){
var _0x36bff9=function(){
_0x1c638b['_playLock']?setTimeout(_0x36bff9,0x0):_0x3a6047();

};
setTimeout(_0x36bff9,0x0);

}else _0x3a6047();

}else return _0x1c638b['_webAudio']?(_0x74ab1b=_0x1c638b['playing'](_0x5cbbe9)?_0x10ce7a['ctx']['currentTime']-_0x1b1520['_playStart']:0x0,_0x1b1520['_seek']+((_0x1b1520['_rateSeek']?_0x1b1520['_rateSeek']-_0x1b1520['_seek']:0x0)+_0x74ab1b*Math['abs'](_0x1b1520['_rate']))):_0x1b1520['_node']['currentTime'];
return _0x1c638b;

},'playing':function(_0xa03552){
if('number'===typeof _0xa03552)return(_0xa03552=this['_soundById'](_0xa03552))?!_0xa03552['_paused']:!0x1;
for(_0xa03552=0x0;
_0xa03552<this['_sounds']['length'];
_0xa03552++)if(!this['_sounds'][_0xa03552]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x481d35){
var _0x31bcc2=this['_duration'];
(_0x481d35=this['_soundById'](_0x481d35))&&(_0x31bcc2=this['_sprite'][_0x481d35['_sprite']][0x1]/0x3e8);
return _0x31bcc2;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x5c57a1=this['_sounds'],_0x188d1b=0x0;
_0x188d1b<_0x5c57a1['length'];
_0x188d1b++)_0x5c57a1[_0x188d1b]['_paused']||this['stop'](_0x5c57a1[_0x188d1b]['_id']),this['_webAudio']||(this['_clearSound'](_0x5c57a1[_0x188d1b]['_node']),_0x5c57a1[_0x188d1b]['_node']['removeEventListener']('error',_0x5c57a1[_0x188d1b]['_errorFn'],!0x1),_0x5c57a1[_0x188d1b]['_node']['removeEventListener'](_0x10ce7a['_canPlayEvent'],_0x5c57a1[_0x188d1b]['_loadFn'],!0x1),_0x10ce7a['_releaseHtml5Audio'](_0x5c57a1[_0x188d1b]['_node'])),delete _0x5c57a1[_0x188d1b]['_node'],this['_clearTimer'](_0x5c57a1[_0x188d1b]['_id']);
_0x188d1b=_0x10ce7a['_howls']['indexOf'](this);
0x0<=_0x188d1b&&_0x10ce7a['_howls']['splice'](_0x188d1b,0x1);
_0x5c57a1=!0x0;
for(_0x188d1b=0x0;
_0x188d1b<_0x10ce7a['_howls']['length'];
_0x188d1b++)if(_0x10ce7a['_howls'][_0x188d1b]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x10ce7a['_howls'][_0x188d1b]['_src'])){
_0x5c57a1=!0x1;
break;

}_0x1af0a2&&_0x5c57a1&&delete _0x1af0a2[this['_src']];
_0x10ce7a['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x40630a,_0x4d9756,_0x27b07f,_0x541acd){
_0x40630a=this['_on'+_0x40630a];
'function'===typeof _0x4d9756&&_0x40630a['push'](_0x541acd?{
'id':_0x27b07f,'fn':_0x4d9756,'once':_0x541acd
}:{
'id':_0x27b07f,'fn':_0x4d9756
});
return this;

},'off':function(_0x303263,_0x140fda,_0x334aeb){
var _0x308f41=this['_on'+_0x303263],_0x485db1=0x0;
'number'===typeof _0x140fda&&(_0x334aeb=_0x140fda,_0x140fda=null);
if(_0x140fda||_0x334aeb)for(_0x485db1=0x0;
_0x485db1<_0x308f41['length'];
_0x485db1++){
if(_0x303263=_0x334aeb===_0x308f41[_0x485db1]['id'],_0x140fda===_0x308f41[_0x485db1]['fn']&&_0x303263||!_0x140fda&&_0x303263){
_0x308f41['splice'](_0x485db1,0x1);
break;

}
}else if(_0x303263)this['_on'+_0x303263]=[];
else{
_0x140fda=Object['keys'](this);
for(_0x485db1=0x0;
_0x485db1<_0x140fda['length'];
_0x485db1++)0x0===_0x140fda[_0x485db1]['indexOf']('_on')&&Array['isArray'](this[_0x140fda[_0x485db1]])&&(this[_0x140fda[_0x485db1]]=[]);

}return this;

},'once':function(_0x210423,_0x11982d,_0x59d1f5){
this['on'](_0x210423,_0x11982d,_0x59d1f5,0x1);
return this;

},'_emit':function(_0x161662,_0x45df0f,_0x172d1b){
for(var _0xb76efb=this['_on'+_0x161662],_0x2533a9=_0xb76efb['length']-0x1;
0x0<=_0x2533a9;
_0x2533a9--)if(!_0xb76efb[_0x2533a9]['id']||_0xb76efb[_0x2533a9]['id']===_0x45df0f||'load'===_0x161662)setTimeout(function(_0x2401e1){
_0x2401e1['call'](this,_0x45df0f,_0x172d1b);

}['bind'](this,_0xb76efb[_0x2533a9]['fn']),0x0),_0xb76efb[_0x2533a9]['once']&&this['off'](_0x161662,_0xb76efb[_0x2533a9]['fn'],_0xb76efb[_0x2533a9]['id']);
this['_loadQueue'](_0x161662);
return this;

},'_loadQueue':function(_0x14eef8){
if(0x0<this['_queue']['length']){
var _0x19a643=this['_queue'][0x0];
_0x19a643['event']===_0x14eef8&&(this['_queue']['shift'](),this['_loadQueue']());
_0x14eef8||_0x19a643['action']();

}return this;

},'_ended':function(_0x308727){
var _0xd031a9=_0x308727['_sprite'];
if(!this['_webAudio']&&_0x308727['_node']&&!_0x308727['_node']['paused']&&!_0x308727['_node']['ended']&&_0x308727['_node']['currentTime']<_0x308727['_stop'])return setTimeout(this['_ended']['bind'](this,_0x308727),0x64),this;
_0xd031a9=!(!_0x308727['_loop']&&!this['_sprite'][_0xd031a9][0x2]);
this['_emit']('end',_0x308727['_id']);
!this['_webAudio']&&_0xd031a9&&this['stop'](_0x308727['_id'],!0x0)['play'](_0x308727['_id']);
if(this['_webAudio']&&_0xd031a9){
this['_emit']('play',_0x308727['_id']);
_0x308727['_seek']=_0x308727['_start']||0x0;
_0x308727['_rateSeek']=0x0;
_0x308727['_playStart']=_0x10ce7a['ctx']['currentTime'];
var _0x1dfc9c=0x3e8*(_0x308727['_stop']-_0x308727['_start'])/Math['abs'](_0x308727['_rate']);
this['_endTimers'][_0x308727['_id']]=setTimeout(this['_ended']['bind'](this,_0x308727),_0x1dfc9c);

}this['_webAudio']&&!_0xd031a9&&(_0x308727['_paused']=!0x0,_0x308727['_ended']=!0x0,_0x308727['_seek']=_0x308727['_start']||0x0,_0x308727['_rateSeek']=0x0,this['_clearTimer'](_0x308727['_id']),this['_cleanBuffer'](_0x308727['_node']),_0x10ce7a['_autoSuspend']());
!this['_webAudio']&&!_0xd031a9&&this['stop'](_0x308727['_id'],!0x0);
return this;

},'_clearTimer':function(_0xf02549){
if(this['_endTimers'][_0xf02549]){
if('function'!==typeof this['_endTimers'][_0xf02549])clearTimeout(this['_endTimers'][_0xf02549]);
else{
var _0x233159=this['_soundById'](_0xf02549);
_0x233159&&_0x233159['_node']&&_0x233159['_node']['removeEventListener']('ended',this['_endTimers'][_0xf02549],!0x1);

}delete this['_endTimers'][_0xf02549];

}return this;

},'_soundById':function(_0x415688){
for(var _0x3ce329=0x0;
_0x3ce329<this['_sounds']['length'];
_0x3ce329++)if(_0x415688===this['_sounds'][_0x3ce329]['_id'])return this['_sounds'][_0x3ce329];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x54f653=0x0;
_0x54f653<this['_sounds']['length'];
_0x54f653++)if(this['_sounds'][_0x54f653]['_ended'])return this['_sounds'][_0x54f653]['reset']();
return new _0xf89f2(this);

},'_drain':function(){
var _0x5381de=this['_pool'],_0xf21b80=0x0,_0x58f867=0x0;
if(!(this['_sounds']['length']<_0x5381de)){
for(_0x58f867=0x0;
_0x58f867<this['_sounds']['length'];
_0x58f867++)this['_sounds'][_0x58f867]['_ended']&&_0xf21b80++;
for(_0x58f867=this['_sounds']['length']-0x1;
0x0<=_0x58f867&&!(_0xf21b80<=_0x5381de);
_0x58f867--)this['_sounds'][_0x58f867]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x58f867]['_node']&&this['_sounds'][_0x58f867]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x58f867,0x1),_0xf21b80--);

}
},'_getSoundIds':function(_0x25a4c5){
if('undefined'===typeof _0x25a4c5){
_0x25a4c5=[];
for(var _0x15dfe4=0x0;
_0x15dfe4<this['_sounds']['length'];
_0x15dfe4++)_0x25a4c5['push'](this['_sounds'][_0x15dfe4]['_id']);
return _0x25a4c5;

}return[_0x25a4c5];

},'_refreshBuffer':function(_0x52a469){
_0x10ce7a['ctx']||_0x1b14eb();
_0x52a469['_node']['bufferSource']=_0x10ce7a['ctx']['createBufferSource']();
_0x52a469['_node']['bufferSource']['buffer']=_0x1af0a2[this['_src']];
_0x52a469['_panner']?_0x52a469['_node']['bufferSource']['connect'](_0x52a469['_panner']):_0x52a469['_node']['bufferSource']['connect'](_0x52a469['_node']);
if(_0x52a469['_node']['bufferSource']['loop']=_0x52a469['_loop'])_0x52a469['_node']['bufferSource']['loopStart']=_0x52a469['_start']||0x0,_0x52a469['_node']['bufferSource']['loopEnd']=_0x52a469['_stop']||0x0;
_0x52a469['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x52a469['_rate'],_0x10ce7a['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x32c850){
var _0x3623d7=_0x10ce7a['_navigator']&&0x0<=_0x10ce7a['_navigator']['vendor']['indexOf']('Apple');
if(_0x10ce7a['_scratchBuffer']&&_0x32c850['bufferSource']&&(_0x32c850['bufferSource']['onended']=null,_0x32c850['bufferSource']['disconnect'](0x0),_0x3623d7))try{
_0x32c850['bufferSource']['buffer']=_0x10ce7a['_scratchBuffer'];

}catch(_0x55b31e){

}_0x32c850['bufferSource']=null;
return this;

},'_clearSound':function(_0x2b2d46){
/MSIE |Trident\//['test'](_0x10ce7a['_navigator']&&_0x10ce7a['_navigator']['userAgent'])||(_0x2b2d46['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0xf89f2=function(_0x21e14e){
this['_parent']=_0x21e14e;
this['init']();

};
_0xf89f2['prototype']={
'init':function(){
var _0x194c00=this['_parent'];
this['_muted']=_0x194c00['_muted'];
this['_loop']=_0x194c00['_loop'];
this['_volume']=_0x194c00['_volume'];
this['_rate']=_0x194c00['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x10ce7a['_counter'];
_0x194c00['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x5e038b=this['_parent'],_0x537ba9=_0x10ce7a['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x5e038b['_webAudio']?(_0x10ce7a['ctx']||_0x1b14eb(),this['_node']='undefined'===typeof _0x10ce7a['ctx']['createGain']?_0x10ce7a['ctx']['createGainNode']():_0x10ce7a['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x537ba9,_0x10ce7a['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x10ce7a['masterGain'])):(this['_node']=_0x10ce7a['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x10ce7a['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x5e038b['_src'],this['_node']['preload']='auto',this['_node']['volume']=_0x537ba9*_0x10ce7a['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x151d41=this['_parent'];
this['_muted']=_0x151d41['_muted'];
this['_loop']=_0x151d41['_loop'];
this['_volume']=_0x151d41['_volume'];
this['_rate']=_0x151d41['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x10ce7a['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x98f764=this['_parent'];
_0x98f764['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x98f764['_sprite'])['length']&&(_0x98f764['_sprite']={
'__default':[0x0,0x3e8*_0x98f764['_duration']]
});
'loaded'!==_0x98f764['_state']&&(_0x98f764['_state']='loaded',_0x98f764['_emit']('load'),_0x98f764['_loadQueue']());
this['_node']['removeEventListener'](_0x10ce7a['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x1af0a2={

},_0x5010f7=function(_0x3c422b,_0x366bc4){
var _0x512ab0=function(){
_0x366bc4['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x4de69b=function(_0x114a5a){
_0x114a5a&&0x0<_0x366bc4['_sounds']['length']?(_0x1af0a2[_0x366bc4['_src']]=_0x114a5a,_0x1db6f1(_0x366bc4,_0x114a5a)):_0x512ab0();

};
'undefined'!==typeof Promise&&0x1===_0x10ce7a['ctx']['decodeAudioData']['length']?_0x10ce7a['ctx']['decodeAudioData'](_0x3c422b)['then'](_0x4de69b)['catch'](_0x512ab0):_0x10ce7a['ctx']['decodeAudioData'](_0x3c422b,_0x4de69b,_0x512ab0);

},_0x1db6f1=function(_0x2b2eed,_0x3680ff){
_0x3680ff&&!_0x2b2eed['_duration']&&(_0x2b2eed['_duration']=_0x3680ff['duration']);
0x0===Object['keys'](_0x2b2eed['_sprite'])['length']&&(_0x2b2eed['_sprite']={
'__default':[0x0,0x3e8*_0x2b2eed['_duration']]
});
'loaded'!==_0x2b2eed['_state']&&(_0x2b2eed['_state']='loaded',_0x2b2eed['_emit']('load'),_0x2b2eed['_loadQueue']());

},_0x1b14eb=function(){
if(_0x10ce7a['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x10ce7a['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x10ce7a['ctx']=new webkitAudioContext():_0x10ce7a['usingWebAudio']=!0x1;

}catch(_0x51ba71){
_0x10ce7a['usingWebAudio']=!0x1;

}_0x10ce7a['ctx']||(_0x10ce7a['usingWebAudio']=!0x1);
var _0x585720=/iP(hone|od|ad)/['test'](_0x10ce7a['_navigator']&&_0x10ce7a['_navigator']['platform']),_0x3a3a15=_0x10ce7a['_navigator']&&_0x10ce7a['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x3a3a15=_0x3a3a15?parseInt(_0x3a3a15[0x1],0xa):null;
if(_0x585720&&_0x3a3a15&&0x9>_0x3a3a15&&(_0x585720=/safari/['test'](_0x10ce7a['_navigator']&&_0x10ce7a['_navigator']['userAgent']['toLowerCase']()),_0x10ce7a['_navigator']&&_0x10ce7a['_navigator']['standalone']&&!_0x585720||_0x10ce7a['_navigator']&&!_0x10ce7a['_navigator']['standalone']&&!_0x585720))_0x10ce7a['usingWebAudio']=!0x1;
_0x10ce7a['usingWebAudio']&&(_0x10ce7a['masterGain']='undefined'===typeof _0x10ce7a['ctx']['createGain']?_0x10ce7a['ctx']['createGainNode']():_0x10ce7a['ctx']['createGain'](),_0x10ce7a['masterGain']['gain']['setValueAtTime'](_0x10ce7a['_muted']?0x0:0x1,_0x10ce7a['ctx']['currentTime']),_0x10ce7a['masterGain']['connect'](_0x10ce7a['ctx']['destination']));
_0x10ce7a['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x10ce7a,'Howl':_0x33f41a
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x10ce7a,exports['Howl']=_0x33f41a);
'undefined'!==typeof window?(window['HowlerGlobal']=_0x42f7ca,window['Howler']=_0x10ce7a,window['Howl']=_0x33f41a,window['Sound']=_0xf89f2):'undefined'!==typeof global&&(global['HowlerGlobal']=_0x42f7ca,global['Howler']=_0x10ce7a,global['Howl']=_0x33f41a,global['Sound']=_0xf89f2);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x398fbe){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x10ab0f=this['_howls']['length']-0x1;
0x0<=_0x10ab0f;
_0x10ab0f--)this['_howls'][_0x10ab0f]['stereo'](_0x398fbe);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x30e15e,_0x477abd,_0x5809b9){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x477abd='number'!==typeof _0x477abd?this['_pos'][0x1]:_0x477abd;
_0x5809b9='number'!==typeof _0x5809b9?this['_pos'][0x2]:_0x5809b9;
if('number'===typeof _0x30e15e)this['_pos']=[_0x30e15e,_0x477abd,_0x5809b9],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x21fed1,_0x3d0214,_0x22f3dd,_0x5b7365,_0x46bd67,_0x2b75f7){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x402743=this['_orientation'];
_0x3d0214='number'!==typeof _0x3d0214?_0x402743[0x1]:_0x3d0214;
_0x22f3dd='number'!==typeof _0x22f3dd?_0x402743[0x2]:_0x22f3dd;
_0x5b7365='number'!==typeof _0x5b7365?_0x402743[0x3]:_0x5b7365;
_0x46bd67='number'!==typeof _0x46bd67?_0x402743[0x4]:_0x46bd67;
_0x2b75f7='number'!==typeof _0x2b75f7?_0x402743[0x5]:_0x2b75f7;
if('number'===typeof _0x21fed1)this['_orientation']=[_0x21fed1,_0x3d0214,_0x22f3dd,_0x5b7365,_0x46bd67,_0x2b75f7],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x21fed1,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x3d0214,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x22f3dd,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x21fed1,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x3d0214,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x22f3dd,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x21fed1,_0x3d0214,_0x22f3dd,_0x5b7365,_0x46bd67,_0x2b75f7);
else return _0x402743;
return this;

};
var _0x22e932=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x3360f0){
this['_orientation']=_0x3360f0['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x3360f0['stereo']||null;
this['_pos']=_0x3360f0['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x3360f0['coneInnerAngle']?_0x3360f0['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x3360f0['coneOuterAngle']?_0x3360f0['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x3360f0['coneOuterGain']?_0x3360f0['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x3360f0['distanceModel']?_0x3360f0['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x3360f0['maxDistance']?_0x3360f0['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x3360f0['panningModel']?_0x3360f0['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x3360f0['refDistance']?_0x3360f0['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x3360f0['rolloffFactor']?_0x3360f0['rolloffFactor']:0x1
};
this['_onstereo']=_0x3360f0['onstereo']?[{
'fn':_0x3360f0['onstereo']
}]:[];
this['_onpos']=_0x3360f0['onpos']?[{
'fn':_0x3360f0['onpos']
}]:[];
this['_onorientation']=_0x3360f0['onorientation']?[{
'fn':_0x3360f0['onorientation']
}]:[];
return _0x22e932['call'](this,_0x3360f0);

};
Howl['prototype']['stereo']=function(_0x45f5b4,_0x289d34){
var _0x129a88=this;
if(!_0x129a88['_webAudio'])return _0x129a88;
if('loaded'!==_0x129a88['_state'])return _0x129a88['_queue']['push']({
'event':'stereo','action':function(){
_0x129a88['stereo'](_0x45f5b4,_0x289d34);

}
}),_0x129a88;
var _0x2c5056='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x289d34)if('number'===typeof _0x45f5b4)_0x129a88['_stereo']=_0x45f5b4,_0x129a88['_pos']=[_0x45f5b4,0x0,0x0];
else return _0x129a88['_stereo'];
for(var _0x172f4f=_0x129a88['_getSoundIds'](_0x289d34),_0x886540=0x0;
_0x886540<_0x172f4f['length'];
_0x886540++){
var _0x4383a6=_0x129a88['_soundById'](_0x172f4f[_0x886540]);
if(_0x4383a6)if('number'===typeof _0x45f5b4)_0x4383a6['_stereo']=_0x45f5b4,_0x4383a6['_pos']=[_0x45f5b4,0x0,0x0],_0x4383a6['_node']&&(_0x4383a6['_pannerAttr']['panningModel']='equalpower',(!_0x4383a6['_panner']||!_0x4383a6['_panner']['pan'])&&_0x54326f(_0x4383a6,_0x2c5056),'spatial'===_0x2c5056?'undefined'!==typeof _0x4383a6['_panner']['positionX']?(_0x4383a6['_panner']['positionX']['setValueAtTime'](_0x45f5b4,Howler['ctx']['currentTime']),_0x4383a6['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x4383a6['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x4383a6['_panner']['setPosition'](_0x45f5b4,0x0,0x0):_0x4383a6['_panner']['pan']['setValueAtTime'](_0x45f5b4,Howler['ctx']['currentTime'])),_0x129a88['_emit']('stereo',_0x4383a6['_id']);
else return _0x4383a6['_stereo'];

}return _0x129a88;

};
Howl['prototype']['pos']=function(_0x105828,_0x307e58,_0x30bf56,_0x15f406){
var _0x4491f8=this;
if(!_0x4491f8['_webAudio'])return _0x4491f8;
if('loaded'!==_0x4491f8['_state'])return _0x4491f8['_queue']['push']({
'event':'pos','action':function(){
_0x4491f8['pos'](_0x105828,_0x307e58,_0x30bf56,_0x15f406);

}
}),_0x4491f8;
_0x307e58='number'!==typeof _0x307e58?0x0:_0x307e58;
_0x30bf56='number'!==typeof _0x30bf56?-0.5:_0x30bf56;
if('undefined'===typeof _0x15f406)if('number'===typeof _0x105828)_0x4491f8['_pos']=[_0x105828,_0x307e58,_0x30bf56];
else return _0x4491f8['_pos'];
for(var _0x21db9b=_0x4491f8['_getSoundIds'](_0x15f406),_0xa2875f=0x0;
_0xa2875f<_0x21db9b['length'];
_0xa2875f++){
var _0x30d13b=_0x4491f8['_soundById'](_0x21db9b[_0xa2875f]);
if(_0x30d13b)if('number'===typeof _0x105828)_0x30d13b['_pos']=[_0x105828,_0x307e58,_0x30bf56],_0x30d13b['_node']&&((!_0x30d13b['_panner']||_0x30d13b['_panner']['pan'])&&_0x54326f(_0x30d13b,'spatial'),'undefined'!==typeof _0x30d13b['_panner']['positionX']?(_0x30d13b['_panner']['positionX']['setValueAtTime'](_0x105828,Howler['ctx']['currentTime']),_0x30d13b['_panner']['positionY']['setValueAtTime'](_0x307e58,Howler['ctx']['currentTime']),_0x30d13b['_panner']['positionZ']['setValueAtTime'](_0x30bf56,Howler['ctx']['currentTime'])):_0x30d13b['_panner']['setPosition'](_0x105828,_0x307e58,_0x30bf56)),_0x4491f8['_emit']('pos',_0x30d13b['_id']);
else return _0x30d13b['_pos'];

}return _0x4491f8;

};
Howl['prototype']['orientation']=function(_0x8a1397,_0x23a4d1,_0x4c6fd4,_0x5a27b5){
var _0x3f79fa=this;
if(!_0x3f79fa['_webAudio'])return _0x3f79fa;
if('loaded'!==_0x3f79fa['_state'])return _0x3f79fa['_queue']['push']({
'event':'orientation','action':function(){
_0x3f79fa['orientation'](_0x8a1397,_0x23a4d1,_0x4c6fd4,_0x5a27b5);

}
}),_0x3f79fa;
_0x23a4d1='number'!==typeof _0x23a4d1?_0x3f79fa['_orientation'][0x1]:_0x23a4d1;
_0x4c6fd4='number'!==typeof _0x4c6fd4?_0x3f79fa['_orientation'][0x2]:_0x4c6fd4;
if('undefined'===typeof _0x5a27b5)if('number'===typeof _0x8a1397)_0x3f79fa['_orientation']=[_0x8a1397,_0x23a4d1,_0x4c6fd4];
else return _0x3f79fa['_orientation'];
for(var _0x33b3e8=_0x3f79fa['_getSoundIds'](_0x5a27b5),_0x47c49b=0x0;
_0x47c49b<_0x33b3e8['length'];
_0x47c49b++){
var _0x2818d3=_0x3f79fa['_soundById'](_0x33b3e8[_0x47c49b]);
if(_0x2818d3)if('number'===typeof _0x8a1397)_0x2818d3['_orientation']=[_0x8a1397,_0x23a4d1,_0x4c6fd4],_0x2818d3['_node']&&(_0x2818d3['_panner']||(_0x2818d3['_pos']||(_0x2818d3['_pos']=_0x3f79fa['_pos']||[0x0,0x0,-0.5]),_0x54326f(_0x2818d3,'spatial')),'undefined'!==typeof _0x2818d3['_panner']['orientationX']?(_0x2818d3['_panner']['orientationX']['setValueAtTime'](_0x8a1397,Howler['ctx']['currentTime']),_0x2818d3['_panner']['orientationY']['setValueAtTime'](_0x23a4d1,Howler['ctx']['currentTime']),_0x2818d3['_panner']['orientationZ']['setValueAtTime'](_0x4c6fd4,Howler['ctx']['currentTime'])):_0x2818d3['_panner']['setOrientation'](_0x8a1397,_0x23a4d1,_0x4c6fd4)),_0x3f79fa['_emit']('orientation',_0x2818d3['_id']);
else return _0x2818d3['_orientation'];

}return _0x3f79fa;

};
Howl['prototype']['pannerAttr']=function(){
var _0x3bdcec=arguments,_0x16fc48,_0x84ac8f;
if(!this['_webAudio'])return this;
if(0x0===_0x3bdcec['length'])return this['_pannerAttr'];
if(0x1===_0x3bdcec['length'])if('object'===typeof _0x3bdcec[0x0])_0x16fc48=_0x3bdcec[0x0],'undefined'===typeof _0x84ac8f&&(_0x16fc48['pannerAttr']||(_0x16fc48['pannerAttr']={
'coneInnerAngle':_0x16fc48['coneInnerAngle'],'coneOuterAngle':_0x16fc48['coneOuterAngle'],'coneOuterGain':_0x16fc48['coneOuterGain'],'distanceModel':_0x16fc48['distanceModel'],'maxDistance':_0x16fc48['maxDistance'],'refDistance':_0x16fc48['refDistance'],'rolloffFactor':_0x16fc48['rolloffFactor'],'panningModel':_0x16fc48['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x16fc48['pannerAttr']['coneInnerAngle']?_0x16fc48['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x16fc48['pannerAttr']['coneOuterAngle']?_0x16fc48['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x16fc48['pannerAttr']['coneOuterGain']?_0x16fc48['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x16fc48['pannerAttr']['distanceModel']?_0x16fc48['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x16fc48['pannerAttr']['maxDistance']?_0x16fc48['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x16fc48['pannerAttr']['refDistance']?_0x16fc48['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x16fc48['pannerAttr']['rolloffFactor']?_0x16fc48['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x16fc48['pannerAttr']['panningModel']?_0x16fc48['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x3bdcec=this['_soundById'](parseInt(_0x3bdcec[0x0],0xa)))?_0x3bdcec['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x3bdcec['length']&&(_0x16fc48=_0x3bdcec[0x0],_0x84ac8f=parseInt(_0x3bdcec[0x1],0xa));
_0x84ac8f=this['_getSoundIds'](_0x84ac8f);
for(var _0x50384f=0x0;
_0x50384f<_0x84ac8f['length'];
_0x50384f++)if(_0x3bdcec=this['_soundById'](_0x84ac8f[_0x50384f])){
var _0x32f2ad=_0x3bdcec['_pannerAttr'],_0x32f2ad={
'coneInnerAngle':'undefined'!==typeof _0x16fc48['coneInnerAngle']?_0x16fc48['coneInnerAngle']:_0x32f2ad['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x16fc48['coneOuterAngle']?_0x16fc48['coneOuterAngle']:_0x32f2ad['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x16fc48['coneOuterGain']?_0x16fc48['coneOuterGain']:_0x32f2ad['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x16fc48['distanceModel']?_0x16fc48['distanceModel']:_0x32f2ad['distanceModel'],'maxDistance':'undefined'!==typeof _0x16fc48['maxDistance']?_0x16fc48['maxDistance']:_0x32f2ad['maxDistance'],'refDistance':'undefined'!==typeof _0x16fc48['refDistance']?_0x16fc48['refDistance']:_0x32f2ad['refDistance'],'rolloffFactor':'undefined'!==typeof _0x16fc48['rolloffFactor']?_0x16fc48['rolloffFactor']:_0x32f2ad['rolloffFactor'],'panningModel':'undefined'!==typeof _0x16fc48['panningModel']?_0x16fc48['panningModel']:_0x32f2ad['panningModel']
},_0x4401f9=_0x3bdcec['_panner'];
_0x4401f9?(_0x4401f9['coneInnerAngle']=_0x32f2ad['coneInnerAngle'],_0x4401f9['coneOuterAngle']=_0x32f2ad['coneOuterAngle'],_0x4401f9['coneOuterGain']=_0x32f2ad['coneOuterGain'],_0x4401f9['distanceModel']=_0x32f2ad['distanceModel'],_0x4401f9['maxDistance']=_0x32f2ad['maxDistance'],_0x4401f9['refDistance']=_0x32f2ad['refDistance'],_0x4401f9['rolloffFactor']=_0x32f2ad['rolloffFactor'],_0x4401f9['panningModel']=_0x32f2ad['panningModel']):(_0x3bdcec['_pos']||(_0x3bdcec['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x54326f(_0x3bdcec,'spatial'));

}return this;

};
var _0x19b30d=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x43d4b6=this['_parent'];
this['_orientation']=_0x43d4b6['_orientation'];
this['_stereo']=_0x43d4b6['_stereo'];
this['_pos']=_0x43d4b6['_pos'];
this['_pannerAttr']=_0x43d4b6['_pannerAttr'];
_0x19b30d['call'](this);
this['_stereo']?_0x43d4b6['stereo'](this['_stereo']):this['_pos']&&_0x43d4b6['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x24d5f2=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x386329=this['_parent'];
this['_orientation']=_0x386329['_orientation'];
this['_stereo']=_0x386329['_stereo'];
this['_pos']=_0x386329['_pos'];
this['_pannerAttr']=_0x386329['_pannerAttr'];
this['_stereo']?_0x386329['stereo'](this['_stereo']):this['_pos']?_0x386329['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x386329['_refreshBuffer'](this));
return _0x24d5f2['call'](this);

};
var _0x54326f=function(_0x4853f8,_0x564f30){
'spatial'===(_0x564f30||'spatial')?(_0x4853f8['_panner']=Howler['ctx']['createPanner'](),_0x4853f8['_panner']['coneInnerAngle']=_0x4853f8['_pannerAttr']['coneInnerAngle'],_0x4853f8['_panner']['coneOuterAngle']=_0x4853f8['_pannerAttr']['coneOuterAngle'],_0x4853f8['_panner']['coneOuterGain']=_0x4853f8['_pannerAttr']['coneOuterGain'],_0x4853f8['_panner']['distanceModel']=_0x4853f8['_pannerAttr']['distanceModel'],_0x4853f8['_panner']['maxDistance']=_0x4853f8['_pannerAttr']['maxDistance'],_0x4853f8['_panner']['refDistance']=_0x4853f8['_pannerAttr']['refDistance'],_0x4853f8['_panner']['rolloffFactor']=_0x4853f8['_pannerAttr']['rolloffFactor'],_0x4853f8['_panner']['panningModel']=_0x4853f8['_pannerAttr']['panningModel'],'undefined'!==typeof _0x4853f8['_panner']['positionX']?(_0x4853f8['_panner']['positionX']['setValueAtTime'](_0x4853f8['_pos'][0x0],Howler['ctx']['currentTime']),_0x4853f8['_panner']['positionY']['setValueAtTime'](_0x4853f8['_pos'][0x1],Howler['ctx']['currentTime']),_0x4853f8['_panner']['positionZ']['setValueAtTime'](_0x4853f8['_pos'][0x2],Howler['ctx']['currentTime'])):_0x4853f8['_panner']['setPosition'](_0x4853f8['_pos'][0x0],_0x4853f8['_pos'][0x1],_0x4853f8['_pos'][0x2]),'undefined'!==typeof _0x4853f8['_panner']['orientationX']?(_0x4853f8['_panner']['orientationX']['setValueAtTime'](_0x4853f8['_orientation'][0x0],Howler['ctx']['currentTime']),_0x4853f8['_panner']['orientationY']['setValueAtTime'](_0x4853f8['_orientation'][0x1],Howler['ctx']['currentTime']),_0x4853f8['_panner']['orientationZ']['setValueAtTime'](_0x4853f8['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x4853f8['_panner']['setOrientation'](_0x4853f8['_orientation'][0x0],_0x4853f8['_orientation'][0x1],_0x4853f8['_orientation'][0x2])):(_0x4853f8['_panner']=Howler['ctx']['createStereoPanner'](),_0x4853f8['_panner']['pan']['setValueAtTime'](_0x4853f8['_stereo'],Howler['ctx']['currentTime']));
_0x4853f8['_panner']['connect'](_0x4853f8['_node']);
_0x4853f8['_paused']||_0x4853f8['_parent']['pause'](_0x4853f8['_id'],!0x0)['play'](_0x4853f8['_id'],!0x0);

};

}());
!function(_0x178b72,_0x1a169a){
'object'==typeof exports&&'undefined'!=typeof module?_0x1a169a():'function'==typeof define&&define['amd']?define(_0x1a169a):_0x1a169a();

}(0x0,function(){
function _0x4f6ca4(_0x4cfde4){
var _0x48a29c=this['constructor'];
return this['then'](function(_0x332e43){
return _0x48a29c['resolve'](_0x4cfde4())['then'](function(){
return _0x332e43;

});

},function(_0x541f9f){
return _0x48a29c['resolve'](_0x4cfde4())['then'](function(){
return _0x48a29c['reject'](_0x541f9f);

});

});

}function _0x245dbb(){

}function _0x50eacb(_0x5af777){
if(!(this instanceof _0x50eacb))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x5af777)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x49bcc5(_0x5af777,this);

}function _0x200b7c(_0x5ae346,_0x4d125b){
for(;
0x3===_0x5ae346['_state'];
)_0x5ae346=_0x5ae346['_value'];
0x0!==_0x5ae346['_state']?(_0x5ae346['_handled']=!0x0,_0x50eacb['_immediateFn'](function(){
var _0x37abe9=0x1===_0x5ae346['_state']?_0x4d125b['onFulfilled']:_0x4d125b['onRejected'];
if(null!==_0x37abe9){
var _0x52c784;
try{
_0x52c784=_0x37abe9(_0x5ae346['_value']);

}catch(_0x53166f){
return void _0x22215d(_0x4d125b['promise'],_0x53166f);

}_0x5b1745(_0x4d125b['promise'],_0x52c784);

}else(0x1===_0x5ae346['_state']?_0x5b1745:_0x22215d)(_0x4d125b['promise'],_0x5ae346['_value']);

})):_0x5ae346['_deferreds']['push'](_0x4d125b);

}function _0x5b1745(_0x23d513,_0x3fb466){
try{
if(_0x3fb466===_0x23d513)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x3fb466&&('object'==typeof _0x3fb466||'function'==typeof _0x3fb466)){
var _0x2f6310=_0x3fb466['then'];
if(_0x3fb466 instanceof _0x50eacb)return _0x23d513['_state']=0x3,_0x23d513['_value']=_0x3fb466,void _0x50f3cb(_0x23d513);
if('function'==typeof _0x2f6310)return void _0x49bcc5(function(){
_0x2f6310['apply'](_0x3fb466,arguments);

},_0x23d513);

}_0x23d513['_state']=0x1;
_0x23d513['_value']=_0x3fb466;
_0x50f3cb(_0x23d513);

}catch(_0x10cf6e){
_0x22215d(_0x23d513,_0x10cf6e);

}
}function _0x22215d(_0x1c6cf8,_0x18c4a8){
_0x1c6cf8['_state']=0x2;
_0x1c6cf8['_value']=_0x18c4a8;
_0x50f3cb(_0x1c6cf8);

}function _0x50f3cb(_0x5b83dc){
0x2===_0x5b83dc['_state']&&0x0===_0x5b83dc['_deferreds']['length']&&_0x50eacb['_immediateFn'](function(){
_0x5b83dc['_handled']||_0x50eacb['_unhandledRejectionFn'](_0x5b83dc['_value']);

});
for(var _0x3d4912=0x0,_0x56e9ed=_0x5b83dc['_deferreds']['length'];
_0x56e9ed>_0x3d4912;
_0x3d4912++)_0x200b7c(_0x5b83dc,_0x5b83dc['_deferreds'][_0x3d4912]);
_0x5b83dc['_deferreds']=null;

}function _0x49bcc5(_0x311cce,_0x24860a){
var _0x77b1cc=!0x1;
try{
_0x311cce(function(_0x16ee89){
_0x77b1cc||(_0x77b1cc=!0x0,_0x5b1745(_0x24860a,_0x16ee89));

},function(_0x1a06ed){
_0x77b1cc||(_0x77b1cc=!0x0,_0x22215d(_0x24860a,_0x1a06ed));

});

}catch(_0x3ffcc0){
_0x77b1cc||(_0x77b1cc=!0x0,_0x22215d(_0x24860a,_0x3ffcc0));

}
}var _0x154287=setTimeout;
_0x50eacb['prototype']['catch']=function(_0x3f8674){
return this['then'](null,_0x3f8674);

};
_0x50eacb['prototype']['then']=function(_0x51ffe4,_0x480700){
var _0x471b13=new this['constructor'](_0x245dbb);
return _0x200b7c(this,new function(_0x1ea9df,_0x19acf8,_0x5d41db){
this['onFulfilled']='function'==typeof _0x1ea9df?_0x1ea9df:null;
this['onRejected']='function'==typeof _0x19acf8?_0x19acf8:null;
this['promise']=_0x5d41db;

}(_0x51ffe4,_0x480700,_0x471b13)),_0x471b13;

};
_0x50eacb['prototype']['finally']=_0x4f6ca4;
_0x50eacb['all']=function(_0x2fbfed){
return new _0x50eacb(function(_0x243276,_0x245c09){
function _0x6be18f(_0x4b92d0,_0x3b015a){
try{
if(_0x3b015a&&('object'==typeof _0x3b015a||'function'==typeof _0x3b015a)){
var _0x3198e8=_0x3b015a['then'];
if('function'==typeof _0x3198e8)return void _0x3198e8['call'](_0x3b015a,function(_0x1bf21d){
_0x6be18f(_0x4b92d0,_0x1bf21d);

},_0x245c09);

}_0x11c236[_0x4b92d0]=_0x3b015a;
0x0==--_0x44cc74&&_0x243276(_0x11c236);

}catch(_0x50c8ad){
_0x245c09(_0x50c8ad);

}
}if(!_0x2fbfed||'undefined'==typeof _0x2fbfed['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x11c236=Array['prototype']['slice']['call'](_0x2fbfed);
if(0x0===_0x11c236['length'])return _0x243276([]);
for(var _0x44cc74=_0x11c236['length'],_0x538e5e=0x0;
_0x11c236['length']>_0x538e5e;
_0x538e5e++)_0x6be18f(_0x538e5e,_0x11c236[_0x538e5e]);

});

};
_0x50eacb['resolve']=function(_0x4e7be3){
return _0x4e7be3&&'object'==typeof _0x4e7be3&&_0x4e7be3['constructor']===_0x50eacb?_0x4e7be3:new _0x50eacb(function(_0x5748ef){
_0x5748ef(_0x4e7be3);

});

};
_0x50eacb['reject']=function(_0x2ff1df){
return new _0x50eacb(function(_0x2194fb,_0x28f455){
_0x28f455(_0x2ff1df);

});

};
_0x50eacb['race']=function(_0x2f6f54){
return new _0x50eacb(function(_0x2c54e4,_0x4555c0){
for(var _0x18a8ac=0x0,_0x464388=_0x2f6f54['length'];
_0x464388>_0x18a8ac;
_0x18a8ac++)_0x2f6f54[_0x18a8ac]['then'](_0x2c54e4,_0x4555c0);

});

};
_0x50eacb['_immediateFn']='function'==typeof setImmediate&&function(_0x435370){
setImmediate(_0x435370);

}||function(_0x1bffb6){
_0x154287(_0x1bffb6,0x0);

};
_0x50eacb['_unhandledRejectionFn']=function(_0x369c62){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x369c62);

};
var _0xedb9a1=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0xedb9a1?_0xedb9a1['Promise']['prototype']['finally']||(_0xedb9a1['Promise']['prototype']['finally']=_0x4f6ca4):_0xedb9a1['Promise']=_0x50eacb;

});
(function(){
var _0x2fbb0f=function(){
var _0x596246=!![];
return function(_0x4fa0ca,_0x3bb198){
var _0x578e14=_0x596246?function(){
if(_0x3bb198){
var _0x49d029=_0x3bb198['apply'](_0x4fa0ca,arguments);
_0x3bb198=null;
return _0x49d029;

}
}:function(){

};
_0x596246=![];
return _0x578e14;

};

}();
var _0x4147db=_0x2fbb0f(this,function(){
var _0x2144e9=function(){

};
var _0x317e6d;
try{
var _0xf5af70=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x317e6d=_0xf5af70();

}catch(_0x2701d1){
_0x317e6d=window;

}if(!_0x317e6d['console']){
_0x317e6d['console']=function(_0x5a5615){
var _0x2eb7b3={

};
_0x2eb7b3['log']=_0x5a5615;
_0x2eb7b3['warn']=_0x5a5615;
_0x2eb7b3['debug']=_0x5a5615;
_0x2eb7b3['info']=_0x5a5615;
_0x2eb7b3['error']=_0x5a5615;
_0x2eb7b3['exception']=_0x5a5615;
_0x2eb7b3['table']=_0x5a5615;
_0x2eb7b3['trace']=_0x5a5615;
return _0x2eb7b3;

}(_0x2144e9);

}else{
_0x317e6d['console']['log']=_0x2144e9;
_0x317e6d['console']['warn']=_0x2144e9;
_0x317e6d['console']['debug']=_0x2144e9;
_0x317e6d['console']['info']=_0x2144e9;
_0x317e6d['console']['error']=_0x2144e9;
_0x317e6d['console']['exception']=_0x2144e9;
_0x317e6d['console']['table']=_0x2144e9;
_0x317e6d['console']['trace']=_0x2144e9;

}
});
_0x4147db();
function _0x2cfec9(_0x4e3e15,_0x1d9a55){
document['addEventListener']?_0x4e3e15['addEventListener']('scroll',_0x1d9a55,!0x1):_0x4e3e15['attachEvent']('scroll',_0x1d9a55);

}function _0x2c5c41(_0x1ee4a2){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x1ee4a2));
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

}function _0x16be2f(_0x13d09a,_0xe003a5){
_0x13d09a['a']['style']['cssText']='max-width:none;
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
font:'+_0xe003a5+';
';

}function _0x4b0c2f(_0x299bc6){
var _0x1566f6=_0x299bc6['a']['offsetWidth'],_0x48dc2e=_0x1566f6+0x64;
_0x299bc6['f']['style']['width']=_0x48dc2e+'px';
_0x299bc6['c']['scrollLeft']=_0x48dc2e;
_0x299bc6['b']['scrollLeft']=_0x299bc6['b']['scrollWidth']+0x64;
return _0x299bc6['g']!==_0x1566f6?(_0x299bc6['g']=_0x1566f6,!0x0):!0x1;

}function _0x2b4ad5(_0xae37da,_0xb9524f){
function _0x5c3dab(){
var _0x291523=_0x2b5c69;
_0x4b0c2f(_0x291523)&&_0x291523['a']['parentNode']&&_0xb9524f(_0x291523['g']);

}var _0x2b5c69=_0xae37da;
_0x2cfec9(_0xae37da['b'],_0x5c3dab);
_0x2cfec9(_0xae37da['c'],_0x5c3dab);
_0x4b0c2f(_0xae37da);

}function _0x22c82a(_0x2c7d45,_0x22386b){
var _0x4b8b82=_0x22386b||{

};
this['family']=_0x2c7d45;
this['style']=_0x4b8b82['style']||'normal';
this['weight']=_0x4b8b82['weight']||'normal';
this['stretch']=_0x4b8b82['stretch']||'normal';

}function _0x5571fd(){
null===_0x3f3f42&&(_0x3f3f42=!!document['fonts']);
return _0x3f3f42;

}function _0x36c9f8(){
if(null===_0xaf92f7){
var _0x521e53=document['createElement']('div');
try{
_0x521e53['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x2dfbf7){

}_0xaf92f7=''!==_0x521e53['style']['font'];

}return _0xaf92f7;

}function _0x36b8f5(_0x1017f6,_0x2427ca){
return[_0x1017f6['style'],_0x1017f6['weight'],_0x36c9f8()?_0x1017f6['stretch']:'','100px',_0x2427ca]['join']('\x20');

}var _0x5776a5=null,_0x3a7960=null,_0xaf92f7=null,_0x3f3f42=null;
_0x22c82a['prototype']['load']=function(_0x21a9fb,_0x30be62){
var _0x391530=this,_0x47bf56=_0x21a9fb||'BESbswy',_0x321813=0x0,_0x512b69=_0x30be62||0xbb8,_0x488a8c=new Date()['getTime']();
return new Promise(function(_0x236c47,_0x564e96){
var _0x2492cd;
if(_0x2492cd=_0x5571fd())null===_0x3a7960&&(_0x5571fd()&&/Apple/['test'](window['navigator']['vendor'])?(_0x2492cd=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x3a7960=!!_0x2492cd&&0x25b>parseInt(_0x2492cd[0x1],0xa)):_0x3a7960=!0x1),_0x2492cd=!_0x3a7960;
if(_0x2492cd){
_0x2492cd=new Promise(function(_0x15aaff,_0x502976){
function _0x563d4d(){
new Date()['getTime']()-_0x488a8c>=_0x512b69?_0x502976(Error(''+_0x512b69+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x36b8f5(_0x391530,'\x22'+_0x391530['family']+'\x22'),_0x47bf56)['then'](function(_0x4ac7c6){
0x1<=_0x4ac7c6['length']?_0x15aaff():setTimeout(_0x563d4d,0x19);

},_0x502976);

}_0x563d4d();

});
var _0x9e09b5=new Promise(function(_0x289c30,_0x542424){
_0x321813=setTimeout(function(){
_0x542424(Error(''+_0x512b69+'ms\x20timeout\x20exceeded'));

},_0x512b69);

});
Promise['race']([_0x9e09b5,_0x2492cd])['then'](function(){
clearTimeout(_0x321813);
_0x236c47(_0x391530);

},_0x564e96);

}else{
var _0x33537b=function(){
function _0x4114f4(){
var _0x4cf4f3;
if(_0x4cf4f3=-0x1!=_0x1b04b3&&-0x1!=_0x7ad152||-0x1!=_0x1b04b3&&-0x1!=_0x2130ac||-0x1!=_0x7ad152&&-0x1!=_0x2130ac)(_0x4cf4f3=_0x1b04b3!=_0x7ad152&&_0x1b04b3!=_0x2130ac&&_0x7ad152!=_0x2130ac)||(null===_0x5776a5&&(_0x4cf4f3=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x5776a5=!!_0x4cf4f3&&(0x218>parseInt(_0x4cf4f3[0x1],0xa)||0x218===parseInt(_0x4cf4f3[0x1],0xa)&&0xb>=parseInt(_0x4cf4f3[0x2],0xa))),_0x4cf4f3=_0x5776a5&&(_0x1b04b3==_0x2f4118&&_0x7ad152==_0x2f4118&&_0x2130ac==_0x2f4118||_0x1b04b3==_0x23eda6&&_0x7ad152==_0x23eda6&&_0x2130ac==_0x23eda6||_0x1b04b3==_0x376dab&&_0x7ad152==_0x376dab&&_0x2130ac==_0x376dab)),_0x4cf4f3=!_0x4cf4f3;
_0x4cf4f3&&(_0xc64554['parentNode']&&_0xc64554['parentNode']['removeChild'](_0xc64554),clearTimeout(_0x321813),_0x236c47(_0x391530));

}function _0x135ede(){
if(new Date()['getTime']()-_0x488a8c>=_0x512b69)_0xc64554['parentNode']&&_0xc64554['parentNode']['removeChild'](_0xc64554),_0x564e96(Error(''+_0x512b69+'ms\x20timeout\x20exceeded'));
else{
var _0x14f52e=document['hidden'];
if(!0x0===_0x14f52e||void 0x0===_0x14f52e)_0x1b04b3=_0x3ab175['a']['offsetWidth'],_0x7ad152=_0xbc2ec6['a']['offsetWidth'],_0x2130ac=_0x512eed['a']['offsetWidth'],_0x4114f4();
_0x321813=setTimeout(_0x135ede,0x32);

}
}var _0x3ab175=new _0x2c5c41(_0x47bf56),_0xbc2ec6=new _0x2c5c41(_0x47bf56),_0x512eed=new _0x2c5c41(_0x47bf56),_0x1b04b3=-0x1,_0x7ad152=-0x1,_0x2130ac=-0x1,_0x2f4118=-0x1,_0x23eda6=-0x1,_0x376dab=-0x1,_0xc64554=document['createElement']('div');
_0xc64554['dir']='ltr';
_0x16be2f(_0x3ab175,_0x36b8f5(_0x391530,'sans-serif'));
_0x16be2f(_0xbc2ec6,_0x36b8f5(_0x391530,'serif'));
_0x16be2f(_0x512eed,_0x36b8f5(_0x391530,'monospace'));
_0xc64554['appendChild'](_0x3ab175['a']);
_0xc64554['appendChild'](_0xbc2ec6['a']);
_0xc64554['appendChild'](_0x512eed['a']);
document['body']['appendChild'](_0xc64554);
_0x2f4118=_0x3ab175['a']['offsetWidth'];
_0x23eda6=_0xbc2ec6['a']['offsetWidth'];
_0x376dab=_0x512eed['a']['offsetWidth'];
_0x135ede();
_0x2b4ad5(_0x3ab175,function(_0x301a38){
_0x1b04b3=_0x301a38;
_0x4114f4();

});
_0x16be2f(_0x3ab175,_0x36b8f5(_0x391530,'\x22'+_0x391530['family']+'\x22,sans-serif'));
_0x2b4ad5(_0xbc2ec6,function(_0x2b8560){
_0x7ad152=_0x2b8560;
_0x4114f4();

});
_0x16be2f(_0xbc2ec6,_0x36b8f5(_0x391530,'\x22'+_0x391530['family']+'\x22,serif'));
_0x2b4ad5(_0x512eed,function(_0x8dec5c){
_0x2130ac=_0x8dec5c;
_0x4114f4();

});
_0x16be2f(_0x512eed,_0x36b8f5(_0x391530,'\x22'+_0x391530['family']+'\x22,monospace'));

};
document['body']?_0x33537b():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x394d3f(){
document['removeEventListener']('DOMContentLoaded',_0x394d3f);
_0x33537b();

}):document['attachEvent']('onreadystatechange',function _0x554833(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x554833),_0x33537b();

});

}
});

};
'object'===typeof module?module['exports']=_0x22c82a:(window['FontFaceObserver']=_0x22c82a,window['FontFaceObserver']['prototype']['load']=_0x22c82a['prototype']['load']);

}());
(function(_0xd1611b){
Number['prototype']['map']=function(_0x48d950,_0x150c10,_0x284ef6,_0x5fead2){
return _0x284ef6+(_0x5fead2-_0x284ef6)*((this-_0x48d950)/(_0x150c10-_0x48d950));

};
Number['prototype']['limit']=function(_0x595375,_0xc5af3f){
return Math['min'](_0xc5af3f,Math['max'](_0x595375,this));

};
Number['prototype']['round']=function(_0x136dfc){
_0x136dfc=Math['pow'](0xa,_0x136dfc||0x0);
return Math['round'](this*_0x136dfc)/_0x136dfc;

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
Array['prototype']['erase']=function(_0x437516){
for(var _0x37f367=this['length'];
_0x37f367--;
)this[_0x37f367]===_0x437516&&this['splice'](_0x37f367,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x31e5ab){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x1ae769=Array['prototype']['slice']['call'](arguments,0x1),_0x37c244=this,_0x65bf8c=function(){

},_0x4733b3=function(){
return _0x37c244['apply'](this instanceof _0x65bf8c&&_0x31e5ab?this:_0x31e5ab,_0x1ae769['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x65bf8c['prototype']=this['prototype'];
_0x4733b3['prototype']=new _0x65bf8c();
return _0x4733b3;

};
_0xd1611b['ig']={
'game':null,'debug':null,'version':'1.23','global':_0xd1611b,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0xd1611b['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x4eb62c){
return'#'==_0x4eb62c['charAt'](0x0)?document['getElementById'](_0x4eb62c['substr'](0x1)):document['getElementsByTagName'](_0x4eb62c);

},'$new':function(_0x3548fc){
return document['createElement'](_0x3548fc);

},'copy':function(_0x44ce1b){
if(!_0x44ce1b||'object'!=typeof _0x44ce1b||_0x44ce1b instanceof HTMLElement||_0x44ce1b instanceof ig['Class'])return _0x44ce1b;
if(_0x44ce1b instanceof Array)for(var _0x1b3f3c=[],_0x22ec59=0x0,_0x346481=_0x44ce1b['length'];
_0x22ec59<_0x346481;
_0x22ec59++)_0x1b3f3c[_0x22ec59]=ig['copy'](_0x44ce1b[_0x22ec59]);
else for(_0x22ec59 in(_0x1b3f3c={

},_0x44ce1b))_0x1b3f3c[_0x22ec59]=ig['copy'](_0x44ce1b[_0x22ec59]);
return _0x1b3f3c;

},'merge':function(_0x41e31a,_0x45c8f5){
for(var _0x12d14d in _0x45c8f5){
var _0x2cb2c8=_0x45c8f5[_0x12d14d];
if('object'!=typeof _0x2cb2c8||_0x2cb2c8 instanceof HTMLElement||_0x2cb2c8 instanceof ig['Class']||null===_0x2cb2c8)_0x41e31a[_0x12d14d]=_0x2cb2c8;
else{
if(!_0x41e31a[_0x12d14d]||'object'!=typeof _0x41e31a[_0x12d14d])_0x41e31a[_0x12d14d]=_0x2cb2c8 instanceof Array?[]:{

};
ig['merge'](_0x41e31a[_0x12d14d],_0x2cb2c8);

}
}return _0x41e31a;

},'ksort':function(_0x3aa91e){
if(!_0x3aa91e||'object'!=typeof _0x3aa91e)return[];
var _0x253fb2=[],_0x47d247=[],_0x1d83d9;
for(_0x1d83d9 in _0x3aa91e)_0x253fb2['push'](_0x1d83d9);
_0x253fb2['sort']();
for(_0x1d83d9=0x0;
_0x1d83d9<_0x253fb2['length'];
_0x1d83d9++)_0x47d247['push'](_0x3aa91e[_0x253fb2[_0x1d83d9]]);
return _0x47d247;

},'setVendorAttribute':function(_0x238d55,_0x5e7eb9,_0x5003b4){
var _0x2e6e21=_0x5e7eb9['charAt'](0x0)['toUpperCase']()+_0x5e7eb9['substr'](0x1);
_0x238d55[_0x5e7eb9]='undefined'!==typeof _0x238d55['imageSmoothingEnabled']?_0x238d55['ms'+_0x2e6e21]=_0x238d55['moz'+_0x2e6e21]=_0x238d55['o'+_0x2e6e21]=_0x5003b4:_0x238d55['ms'+_0x2e6e21]=_0x238d55['moz'+_0x2e6e21]=_0x238d55['webkit'+_0x2e6e21]=_0x238d55['o'+_0x2e6e21]=_0x5003b4;

},'getVendorAttribute':function(_0x284a06,_0x38a914){
var _0x32a353=_0x38a914['charAt'](0x0)['toUpperCase']()+_0x38a914['substr'](0x1);
return'undefined'!==typeof _0x284a06['imageSmoothingEnabled']?_0x284a06[_0x38a914]||_0x284a06['ms'+_0x32a353]||_0x284a06['moz'+_0x32a353]||_0x284a06['o'+_0x32a353]:_0x284a06[_0x38a914]||_0x284a06['ms'+_0x32a353]||_0x284a06['moz'+_0x32a353]||_0x284a06['webkit'+_0x32a353]||_0x284a06['o'+_0x32a353];

},'normalizeVendorAttribute':function(_0x401979,_0x485434){
var _0x23d0cb=ig['getVendorAttribute'](_0x401979,_0x485434);
!_0x401979[_0x485434]&&_0x23d0cb&&(_0x401979[_0x485434]=_0x23d0cb);

},'getImagePixels':function(_0x3ecffc,_0xf9ee4f,_0x58cc79,_0x38485e,_0x326730){
var _0x293450=ig['$new']('canvas');
_0x293450['width']=_0x3ecffc['width'];
_0x293450['height']=_0x3ecffc['height'];
var _0x51d4d4=_0x293450['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x293450,_0x51d4d4);
var _0x54bf1a=ig['getVendorAttribute'](_0x51d4d4,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x51d4d4,'getImageDataHD');
var _0x475a46=_0x3ecffc['width']/_0x54bf1a,_0x36dde4=_0x3ecffc['height']/_0x54bf1a;
_0x293450['width']=Math['ceil'](_0x475a46);
_0x293450['height']=Math['ceil'](_0x36dde4);
_0x51d4d4['drawImage'](_0x3ecffc,0x0,0x0,_0x475a46,_0x36dde4);
return 0x1===_0x54bf1a?_0x51d4d4['getImageData'](_0xf9ee4f,_0x58cc79,_0x38485e,_0x326730):_0x51d4d4['getImageDataHD'](_0xf9ee4f,_0x58cc79,_0x38485e,_0x326730);

},'module':function(_0x2d2158){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x2d2158]&&ig['modules'][_0x2d2158]['body'])throw'Module\x20\x27'+_0x2d2158+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x2d2158,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x2d2158]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x1a6d1b){
ig['_current']['body']=_0x1a6d1b;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x503e17){
ig['resources']['push'](_0x503e17);

},'setNocache':function(_0x8985e){
ig['nocache']=_0x8985e?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x40f132,_0xd42ecb){
ig['modules'][_0x40f132]={
'name':_0x40f132,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x5983cb=ig['prefix']+ig['lib']+_0x40f132['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x479c0e=ig['$new']('script');
_0x479c0e['type']='text/javascript';
_0x479c0e['src']=_0x5983cb;
_0x479c0e['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x479c0e['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x40f132+'\x20at\x20'+_0x5983cb+'\x20required\x20from\x20'+_0xd42ecb;

};
ig['$']('head')[0x0]['appendChild'](_0x479c0e);

},'_execModules':function(){
for(var _0x469ad8=!0x1,_0x262a91=0x0;
_0x262a91<ig['_loadQueue']['length'];
_0x262a91++){
for(var _0x2d98f6=ig['_loadQueue'][_0x262a91],_0x161c5a=!0x0,_0x5e6d6b=0x0;
_0x5e6d6b<_0x2d98f6['requires']['length'];
_0x5e6d6b++){
var _0xc28879=_0x2d98f6['requires'][_0x5e6d6b];
ig['modules'][_0xc28879]?ig['modules'][_0xc28879]['loaded']||(_0x161c5a=!0x1):(_0x161c5a=!0x1,ig['_loadScript'](_0xc28879,_0x2d98f6['name']));

}_0x161c5a&&_0x2d98f6['body']&&(ig['_loadQueue']['splice'](_0x262a91,0x1),_0x2d98f6['loaded']=!0x0,_0x2d98f6['body'](),_0x469ad8=!0x0,_0x262a91--);

}if(_0x469ad8)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x469ad8=[];
for(_0x262a91=0x0;
_0x262a91<ig['_loadQueue']['length'];
_0x262a91++){
_0x161c5a=[];
_0xc28879=ig['_loadQueue'][_0x262a91]['requires'];
for(_0x5e6d6b=0x0;
_0x5e6d6b<_0xc28879['length'];
_0x5e6d6b++)_0x2d98f6=ig['modules'][_0xc28879[_0x5e6d6b]],(!_0x2d98f6||!_0x2d98f6['loaded'])&&_0x161c5a['push'](_0xc28879[_0x5e6d6b]);
_0x469ad8['push'](ig['_loadQueue'][_0x262a91]['name']+'\x20(requires:\x20'+_0x161c5a['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x469ad8['join']('\x0a');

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
ig['ua']['pixelRatio']=_0xd1611b['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0xd1611b['innerWidth'],'height':_0xd1611b['innerHeight']
};
ig['ua']['screen']={
'width':_0xd1611b['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0xd1611b['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0xd1611b||_0xd1611b['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0xd1611b['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0xd1611b,'requestAnimationFrame');
if(_0xd1611b['requestAnimationFrame']){
var _0x217a66=0x1,_0x5ad403={

};
_0xd1611b['ig']['setAnimation']=function(_0x96732e,_0x309faa){
var _0x3fae53=_0x217a66++;
_0x5ad403[_0x3fae53]=!0x0;
var _0xc271a=function(){
_0x5ad403[_0x3fae53]&&(_0xd1611b['requestAnimationFrame'](_0xc271a,_0x309faa),_0x96732e());

};
_0xd1611b['requestAnimationFrame'](_0xc271a,_0x309faa);
return _0x3fae53;

};
_0xd1611b['ig']['clearAnimation']=function(_0x20e14e){
delete _0x5ad403[_0x20e14e];

};

}else _0xd1611b['ig']['setAnimation']=function(_0x2223cb){
return _0xd1611b['setInterval'](_0x2223cb,0x3e8/0x3c);

},_0xd1611b['ig']['clearAnimation']=function(_0x333dd5){
_0xd1611b['clearInterval'](_0x333dd5);

};
var _0x3ee886=!0x1,_0x1e90de=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x2c8d3b=0x0;
_0xd1611b['ig']['Class']=function(){

};
var _0xf08789=function(_0x3d43f5){
var _0x143691=this['prototype'],_0x271a77={

},_0x5dbc34;
for(_0x5dbc34 in _0x3d43f5)'function'==typeof _0x3d43f5[_0x5dbc34]&&'function'==typeof _0x143691[_0x5dbc34]&&_0x1e90de['test'](_0x3d43f5[_0x5dbc34])?(_0x271a77[_0x5dbc34]=_0x143691[_0x5dbc34],_0x143691[_0x5dbc34]=function(_0xf3bf72,_0x3ab9c8){
return function(){
var _0x9e7764=this['parent'];
this['parent']=_0x271a77[_0xf3bf72];
var _0x3c7bad=_0x3ab9c8['apply'](this,arguments);
this['parent']=_0x9e7764;
return _0x3c7bad;

};

}(_0x5dbc34,_0x3d43f5[_0x5dbc34])):_0x143691[_0x5dbc34]=_0x3d43f5[_0x5dbc34];

};
_0xd1611b['ig']['Class']['extend']=function(_0x5d8c2d){
function _0x10e980(){
if(!_0x3ee886){
if(this['staticInstantiate']){
var _0x55e1d6=this['staticInstantiate']['apply'](this,arguments);
if(_0x55e1d6)return _0x55e1d6;

}for(var _0x182f02 in this)'object'==typeof this[_0x182f02]&&(this[_0x182f02]=ig['copy'](this[_0x182f02]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x400019=this['prototype'];
_0x3ee886=!0x0;
var _0x30e038=new this();
_0x3ee886=!0x1;
for(var _0x12880b in _0x5d8c2d)_0x30e038[_0x12880b]='function'==typeof _0x5d8c2d[_0x12880b]&&'function'==typeof _0x400019[_0x12880b]&&_0x1e90de['test'](_0x5d8c2d[_0x12880b])?function(_0x1d1ee2,_0x5f5b5a){
return function(){
var _0x26c11e=this['parent'];
this['parent']=_0x400019[_0x1d1ee2];
var _0x33cd76=_0x5f5b5a['apply'](this,arguments);
this['parent']=_0x26c11e;
return _0x33cd76;

};

}(_0x12880b,_0x5d8c2d[_0x12880b]):_0x5d8c2d[_0x12880b];
_0x10e980['prototype']=_0x30e038;
_0x10e980['prototype']['constructor']=_0x10e980;
_0x10e980['extend']=_0xd1611b['ig']['Class']['extend'];
_0x10e980['inject']=_0xf08789;
_0x10e980['classId']=_0x30e038['classId']=++_0x2c8d3b;
return _0x10e980;

};
_0xd1611b['ImpactMixin']&&ig['merge'](ig,_0xd1611b['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x186563){
return ig['Image']['cache'][_0x186563]||null;

},'init':function(_0x4f9b84){
this['path']=_0x4f9b84;
this['load']();

},'load':function(_0x431c28){
this['loaded']?_0x431c28&&_0x431c28(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x431c28||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x4dc539){
var _0x58bac8=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x6ece72=this['width']*_0x4dc539,_0x5c20b3=this['height']*_0x4dc539,_0xa9f36=ig['$new']('canvas');
_0xa9f36['width']=_0x6ece72;
_0xa9f36['height']=_0x5c20b3;
for(var _0x201740=_0xa9f36['getContext']('2d'),_0x331978=_0x201740['getImageData'](0x0,0x0,_0x6ece72,_0x5c20b3),_0x3a7595=0x0;
_0x3a7595<_0x5c20b3;
_0x3a7595++)for(var _0xc2b5fd=0x0;
_0xc2b5fd<_0x6ece72;
_0xc2b5fd++){
var _0x4cf3dd=0x4*(Math['floor'](_0x3a7595/_0x4dc539)*this['width']+Math['floor'](_0xc2b5fd/_0x4dc539)),_0xc56ae7=0x4*(_0x3a7595*_0x6ece72+_0xc2b5fd);
_0x331978['data'][_0xc56ae7]=_0x58bac8['data'][_0x4cf3dd];
_0x331978['data'][_0xc56ae7+0x1]=_0x58bac8['data'][_0x4cf3dd+0x1];
_0x331978['data'][_0xc56ae7+0x2]=_0x58bac8['data'][_0x4cf3dd+0x2];
_0x331978['data'][_0xc56ae7+0x3]=_0x58bac8['data'][_0x4cf3dd+0x3];

}_0x201740['putImageData'](_0x331978,0x0,0x0);
this['data']=_0xa9f36;

},'draw':function(_0xf900c0,_0x4085e2,_0x22bf0b,_0x178acd,_0x1f953a,_0xb65994){
if(this['loaded']){
var _0x3dfd12=ig['system']['scale'];
_0x1f953a=(_0x1f953a?_0x1f953a:this['width'])*_0x3dfd12;
_0xb65994=(_0xb65994?_0xb65994:this['height'])*_0x3dfd12;
ig['system']['context']['drawImage'](this['data'],_0x22bf0b?_0x22bf0b*_0x3dfd12:0x0,_0x178acd?_0x178acd*_0x3dfd12:0x0,_0x1f953a,_0xb65994,ig['system']['getDrawPos'](_0xf900c0),ig['system']['getDrawPos'](_0x4085e2),_0x1f953a,_0xb65994);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x3646eb,_0x410d8b,_0x1e6613,_0x37d162,_0x351570,_0x347c72,_0x280638){
_0x351570=_0x351570?_0x351570:_0x37d162;
if(this['loaded']&&!(_0x37d162>this['width']||_0x351570>this['height'])){
var _0x2f4d7c=ig['system']['scale'],_0x569f3a=Math['floor'](_0x37d162*_0x2f4d7c),_0x38a125=Math['floor'](_0x351570*_0x2f4d7c),_0x518b51=_0x347c72?-0x1:0x1,_0x3e09f5=_0x280638?-0x1:0x1;
if(_0x347c72||_0x280638)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x518b51,_0x3e09f5);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x1e6613*_0x37d162)%this['width']*_0x2f4d7c,Math['floor'](_0x1e6613*_0x37d162/this['width'])*_0x351570*_0x2f4d7c,_0x569f3a,_0x38a125,ig['system']['getDrawPos'](_0x3646eb)*_0x518b51-(_0x347c72?_0x569f3a:0x0),ig['system']['getDrawPos'](_0x410d8b)*_0x3e09f5-(_0x280638?_0x38a125:0x0),_0x569f3a,_0x38a125);
(_0x347c72||_0x280638)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x47ffbc in ig['Image']['cache'])ig['Image']['cache'][_0x47ffbc]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x42c6d2){
this['_loadMetrics'](this['data']);
this['parent'](_0x42c6d2);

},'widthForString':function(_0x569296){
if(-0x1!==_0x569296['indexOf']('\x0a')){
_0x569296=_0x569296['split']('\x0a');
for(var _0x35d9a6=0x0,_0x254e04=0x0;
_0x254e04<_0x569296['length'];
_0x254e04++)_0x35d9a6=Math['max'](_0x35d9a6,this['_widthForLine'](_0x569296[_0x254e04]));
return _0x35d9a6;

}return this['_widthForLine'](_0x569296);

},'_widthForLine':function(_0xd6ef14){
for(var _0x15645b=0x0,_0x3d55e5=0x0;
_0x3d55e5<_0xd6ef14['length'];
_0x3d55e5++)_0x15645b+=this['widthMap'][_0xd6ef14['charCodeAt'](_0x3d55e5)-this['firstChar']]+this['letterSpacing'];
return _0x15645b;

},'heightForString':function(_0x4b6a66){
return _0x4b6a66['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x16e84a,_0x575b05,_0x1c3123,_0xba192c){
'string'!=typeof _0x16e84a&&(_0x16e84a=_0x16e84a['toString']());
if(-0x1!==_0x16e84a['indexOf']('\x0a')){
_0x16e84a=_0x16e84a['split']('\x0a');
for(var _0x85303e=this['height']+this['lineSpacing'],_0x239b90=0x0;
_0x239b90<_0x16e84a['length'];
_0x239b90++)this['draw'](_0x16e84a[_0x239b90],_0x575b05,_0x1c3123+_0x239b90*_0x85303e,_0xba192c);

}else{
if(_0xba192c==ig['Font']['ALIGN']['RIGHT']||_0xba192c==ig['Font']['ALIGN']['CENTER'])_0x239b90=this['_widthForLine'](_0x16e84a),_0x575b05-=_0xba192c==ig['Font']['ALIGN']['CENTER']?_0x239b90/0x2:_0x239b90;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x239b90=0x0;
_0x239b90<_0x16e84a['length'];
_0x239b90++)_0xba192c=_0x16e84a['charCodeAt'](_0x239b90),_0x575b05+=this['_drawChar'](_0xba192c-this['firstChar'],_0x575b05,_0x1c3123);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x16e84a['length'];

}
},'_drawChar':function(_0x269447,_0x3c21b1,_0x303010){
if(!this['loaded']||0x0>_0x269447||_0x269447>=this['indices']['length'])return 0x0;
var _0x3005d4=ig['system']['scale'],_0x14eaa6=this['widthMap'][_0x269447]*_0x3005d4,_0x21b76d=(this['height']-0x2)*_0x3005d4;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x269447]*_0x3005d4,0x0,_0x14eaa6,_0x21b76d,ig['system']['getDrawPos'](_0x3c21b1),ig['system']['getDrawPos'](_0x303010),_0x14eaa6,_0x21b76d);
return this['widthMap'][_0x269447]+this['letterSpacing'];

},'_loadMetrics':function(_0x20dbd2){
this['height']=_0x20dbd2['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x3334f1=ig['getImagePixels'](_0x20dbd2,0x0,_0x20dbd2['height']-0x1,_0x20dbd2['width'],0x1),_0x35bac4=0x0,_0x3c3fcf=0x0,_0x13ccd5=0x0;
_0x13ccd5<_0x20dbd2['width'];
_0x13ccd5++){
var _0x55ad15=0x4*_0x13ccd5+0x3;
0x7f<_0x3334f1['data'][_0x55ad15]?_0x3c3fcf++:0x80>_0x3334f1['data'][_0x55ad15]&&_0x3c3fcf&&(this['widthMap']['push'](_0x3c3fcf),this['indices']['push'](_0x13ccd5-_0x3c3fcf),_0x35bac4++,_0x3c3fcf=0x0);

}this['widthMap']['push'](_0x3c3fcf);
this['indices']['push'](_0x13ccd5-_0x3c3fcf);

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
for(var _0xa208d9=new Audio(),_0x115eaf=0x0;
_0x115eaf<ig['Sound']['use']['length'];
_0x115eaf++){
var _0x1e92af=ig['Sound']['use'][_0x115eaf];
if(_0xa208d9['canPlayType'](_0x1e92af['mime'])){
this['format']=_0x1e92af;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x29f252,_0x5d850f,_0x3ab415){
var _0x55bdd7=ig['prefix']+_0x29f252['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x29f252]){
if(_0x5d850f&&this['clips'][_0x29f252]['length']<ig['Sound']['channels'])for(_0x5d850f=this['clips'][_0x29f252]['length'];
_0x5d850f<ig['Sound']['channels'];
_0x5d850f++){
var _0x2bcb6c=new Audio(_0x55bdd7);
_0x2bcb6c['load']();
this['clips'][_0x29f252]['push'](_0x2bcb6c);

}return this['clips'][_0x29f252][0x0];

}var _0x109911=new Audio(_0x55bdd7);
_0x3ab415&&(_0x109911['addEventListener']('canplaythrough',function _0x16a78f(_0x20134c){
_0x109911['removeEventListener']('canplaythrough',_0x16a78f,!0x1);
_0x3ab415(_0x29f252,!0x0,_0x20134c);

},!0x1),_0x109911['addEventListener']('error',function(_0x3d48eb){
_0x3ab415(_0x29f252,!0x1,_0x3d48eb);

},!0x1));
_0x109911['preload']='auto';
_0x109911['load']();
this['clips'][_0x29f252]=[_0x109911];
if(_0x5d850f)for(_0x5d850f=0x1;
_0x5d850f<ig['Sound']['channels'];
_0x5d850f++)_0x2bcb6c=new Audio(_0x55bdd7),_0x2bcb6c['load'](),this['clips'][_0x29f252]['push'](_0x2bcb6c);
return _0x109911;

},'get':function(_0x283950){
_0x283950=this['clips'][_0x283950];
for(var _0x20e7bb=0x0,_0x3f9ca4;
_0x3f9ca4=_0x283950[_0x20e7bb++];
)if(_0x3f9ca4['paused']||_0x3f9ca4['ended'])return _0x3f9ca4['ended']&&(_0x3f9ca4['currentTime']=0x0),_0x3f9ca4;
_0x283950[0x0]['pause']();
_0x283950[0x0]['currentTime']=0x0;
return _0x283950[0x0];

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

},'add':function(_0x318356,_0xbe5e73){
if(ig['Sound']['enabled']){
var _0x5e3772=ig['soundManager']['load'](_0x318356 instanceof ig['Sound']?_0x318356['path']:_0x318356,!0x1);
_0x5e3772['loop']=this['_loop'];
_0x5e3772['volume']=this['_volume'];
_0x5e3772['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x5e3772);
_0xbe5e73&&(this['namedTracks'][_0xbe5e73]=_0x5e3772);
this['currentTrack']||(this['currentTrack']=_0x5e3772);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x54b478){
if(_0x54b478&&this['namedTracks'][_0x54b478])_0x54b478=this['namedTracks'][_0x54b478],_0x54b478!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x54b478);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x442f72){
this['_loop']=_0x442f72;
for(var _0x295fde in this['tracks'])this['tracks'][_0x295fde]['loop']=_0x442f72;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x4ef851){
this['_volume']=_0x4ef851['limit'](0x0,0x1);
for(var _0x2c179d in this['tracks'])this['tracks'][_0x2c179d]['volume']=this['_volume'];

},'fadeOut':function(_0x1af972){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x1af972),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x4ed9be=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x4ed9be?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x4ed9be;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0xff6cfe,_0x3e3a94){
this['path']=_0xff6cfe;
this['multiChannel']=!0x1!==_0x3e3a94;
this['load']();

},'load':function(_0x59f4b8){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x59f4b8):ig['addResource'](this):_0x59f4b8&&_0x59f4b8(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x1dbe4d,_0x52e491){
this['gameClass']=_0x1dbe4d;
this['resources']=_0x52e491;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x23c2f9=0x0;
_0x23c2f9<this['resources']['length'];
_0x23c2f9++)this['_unloaded']['push'](this['resources'][_0x23c2f9]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x108696=0x0;
_0x108696<this['resources']['length'];
_0x108696++)this['loadResource'](this['resources'][_0x108696]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x3337b2){
_0x3337b2['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x2af6a7,_0x55ffe7){
if(_0x55ffe7)this['_unloaded']['erase'](_0x2af6a7);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x2af6a7;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x56fde3){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x56fde3||0x0;

},'set':function(_0x3a63af){
this['target']=_0x3a63af||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x49b247=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x49b247;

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
var _0x1bcef4=Date['now']();
ig['Timer']['time']+=Math['min']((_0x1bcef4-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x1bcef4;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0xd14b48,_0x4443ce,_0x25fdfe,_0x25a0fe,_0x141f67){
this['fps']=_0x4443ce;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0xd14b48);
this['resize'](_0x25fdfe,_0x25a0fe,_0x141f67);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x56616e,_0x5cae02,_0x37f524){
this['width']=_0x56616e;
this['height']=_0x5cae02;
this['scale']=_0x37f524||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x480c0a){
this['running']?this['newGameClass']=_0x480c0a:this['setGameNow'](_0x480c0a);

},'setGameNow':function(_0x4a578d){
ig['game']=new _0x4a578d();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0xa0608c){
if('function'==typeof _0xa0608c['run'])this['delegate']=_0xa0608c,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x2dcae2){
this['context']['fillStyle']=_0x2dcae2;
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
'AUTHENTIC':function(_0x32b4a1){
return Math['round'](_0x32b4a1)*this['scale'];

},'SMOOTH':function(_0x120439){
return Math['round'](_0x120439*this['scale']);

},'SUBPIXEL':function(_0x39d121){
return _0x39d121*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x4cea8f,_0x1242f7){
ig['setVendorAttribute'](_0x1242f7,'imageSmoothingEnabled',!0x1);
_0x4cea8f['style']['imageRendering']='-moz-crisp-edges';
_0x4cea8f['style']['imageRendering']='-o-crisp-edges';
_0x4cea8f['style']['imageRendering']='-webkit-optimize-contrast';
_0x4cea8f['style']['imageRendering']='crisp-edges';
_0x4cea8f['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x395f81,_0xca6f6d){
ig['setVendorAttribute'](_0xca6f6d,'imageSmoothingEnabled',!0x0);
_0x395f81['style']['imageRendering']='';
_0x395f81['style']['msInterpolationMode']='';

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
var _0xf6d65b=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0xf6d65b,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0xf6d65b,!0x1);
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

},'mousewheel':function(_0x4eb417){
var _0x335019=this['bindings'][0x0<(_0x4eb417['wheelDelta']?_0x4eb417['wheelDelta']:-0x1*_0x4eb417['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x335019&&(this['actions'][_0x335019]=!0x0,this['presses'][_0x335019]=!0x0,this['delayedKeyup'][_0x335019]=!0x0,_0x4eb417['stopPropagation'](),_0x4eb417['preventDefault']());

},'mousemove':function(_0xd5c20){
var _0x4dba4e=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4dba4e=ig['system']['scale']*(_0x4dba4e/ ig['system']['realWidth']),_0x8f389f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x8f389f=ig['system']['canvas']['getBoundingClientRect']());
_0xd5c20=_0xd5c20['touches']?_0xd5c20['touches'][0x0]:_0xd5c20;
this['mouse']['x']=(_0xd5c20['clientX']-_0x8f389f['left'])/_0x4dba4e;
this['mouse']['y']=(_0xd5c20['clientY']-_0x8f389f['top'])/_0x4dba4e;

},'contextmenu':function(_0x38ebbc){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x38ebbc['stopPropagation'](),_0x38ebbc['preventDefault']());

},'keydown':function(_0x1e262d){
var _0x129497=_0x1e262d['target']['tagName'];
if(!('INPUT'==_0x129497||'TEXTAREA'==_0x129497))if(_0x129497='keydown'==_0x1e262d['type']?_0x1e262d['keyCode']:0x2==_0x1e262d['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x1e262d['type']||'mousedown'==_0x1e262d['type'])&&this['mousemove'](_0x1e262d),_0x129497=this['bindings'][_0x129497])this['actions'][_0x129497]=!0x0,this['locks'][_0x129497]||(this['presses'][_0x129497]=!0x0,this['locks'][_0x129497]=!0x0),_0x1e262d['stopPropagation'](),_0x1e262d['preventDefault']();

},'keyup':function(_0xa9a3bf){
var _0x323dae=_0xa9a3bf['target']['tagName'];
if(!('INPUT'==_0x323dae||'TEXTAREA'==_0x323dae))if(_0x323dae=this['bindings']['keyup'==_0xa9a3bf['type']?_0xa9a3bf['keyCode']:0x2==_0xa9a3bf['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x323dae]=!0x0,_0xa9a3bf['stopPropagation'](),_0xa9a3bf['preventDefault']();

},'devicemotion':function(_0x1357b5){
this['accel']=_0x1357b5['accelerationIncludingGravity'];

},'bind':function(_0x627a,_0x12877a){
0x0>_0x627a?this['initMouse']():0x0<_0x627a&&this['initKeyboard']();
this['bindings'][_0x627a]=_0x12877a;

},'bindTouch':function(_0x44be05,_0x894a2f){
var _0x1fd4b4=ig['$'](_0x44be05),_0x4dc058=this;
_0x1fd4b4['addEventListener']('touchstart',function(_0x469a75){
_0x4dc058['touchStart'](_0x469a75,_0x894a2f);

},!0x1);
_0x1fd4b4['addEventListener']('touchend',function(_0x145a47){
_0x4dc058['touchEnd'](_0x145a47,_0x894a2f);

},!0x1);
_0x1fd4b4['addEventListener']('MSPointerDown',function(_0x272a40){
_0x4dc058['touchStart'](_0x272a40,_0x894a2f);

},!0x1);
_0x1fd4b4['addEventListener']('MSPointerUp',function(_0x26c3be){
_0x4dc058['touchEnd'](_0x26c3be,_0x894a2f);

},!0x1);

},'unbind':function(_0x1aa0f6){
this['delayedKeyup'][this['bindings'][_0x1aa0f6]]=!0x0;
this['bindings'][_0x1aa0f6]=null;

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

},'state':function(_0x3c86a8){
return this['actions'][_0x3c86a8];

},'pressed':function(_0x195f66){
return this['presses'][_0x195f66];

},'released':function(_0x435cbf){
return!!this['delayedKeyup'][_0x435cbf];

},'clearPressed':function(){
for(var _0x5b3524 in this['delayedKeyup'])this['actions'][_0x5b3524]=!0x1,this['locks'][_0x5b3524]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x1ce6eb,_0x4ca3cc){
this['actions'][_0x4ca3cc]=!0x0;
this['presses'][_0x4ca3cc]=!0x0;
_0x1ce6eb['stopPropagation']();
_0x1ce6eb['preventDefault']();
return!0x1;

},'touchEnd':function(_0x5a9e69,_0x5cc33b){
this['delayedKeyup'][_0x5cc33b]=!0x0;
_0x5a9e69['stopPropagation']();
_0x5a9e69['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x224b89,_0x12eb8a,_0x556d61,_0x29efb6,_0x54aae6,_0x2284b6,_0x5a49c5){
ig['system']=new ig['System'](_0x224b89,_0x556d61,_0x29efb6,_0x54aae6,_0x2284b6||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
new(_0x5a49c5||ig['Loader'])(_0x12eb8a,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x2a1901,_0x362210,_0xac63a4){
this['width']=_0x362210;
this['height']=_0xac63a4;
this['image']=new ig['Image'](_0x2a1901);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0xdcf3bc,_0x2ca536,_0x546af0,_0x5e2b36){
this['sheet']=_0xdcf3bc;
this['pivot']={
'x':_0xdcf3bc['width']/0x2,'y':_0xdcf3bc['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x2ca536;
this['sequence']=_0x546af0;
this['stop']=!!_0x5e2b36;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x28d0d7){
this['timer']['set'](this['frameTime']*-_0x28d0d7-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x1ce82d=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x1ce82d/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x1ce82d%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x289dbe,_0x16e9bf){
var _0x246b5e=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x289dbe>ig['system']['width']||_0x16e9bf>ig['system']['height']||(0x0>_0x289dbe+_0x246b5e||0x0>_0x16e9bf+_0x246b5e)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x289dbe,_0x16e9bf,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x289dbe+this['pivot']['x']),ig['system']['getDrawPos'](_0x16e9bf+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x3af494,_0x9f0105,_0x53c398){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x3af494;
this['pos']['y']=this['last']['y']=_0x9f0105;
ig['merge'](this,_0x53c398);

},'reset':function(_0x1f4d05,_0x573b50,_0xe9a445){
var _0x2dfde0=this['constructor']['prototype'];
this['pos']['x']=_0x1f4d05;
this['pos']['y']=_0x573b50;
this['last']['x']=_0x1f4d05;
this['last']['y']=_0x573b50;
this['vel']['x']=_0x2dfde0['vel']['x'];
this['vel']['y']=_0x2dfde0['vel']['y'];
this['accel']['x']=_0x2dfde0['accel']['x'];
this['accel']['y']=_0x2dfde0['accel']['y'];
this['health']=_0x2dfde0['health'];
this['_killed']=_0x2dfde0['_killed'];
this['standing']=_0x2dfde0['standing'];
this['type']=_0x2dfde0['type'];
this['checkAgainst']=_0x2dfde0['checkAgainst'];
this['collides']=_0x2dfde0['collides'];
ig['merge'](this,_0xe9a445);

},'addAnim':function(_0x5e6b1c,_0x55f962,_0x3cbf41,_0x34197d){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x5e6b1c+'\x20to.';
_0x55f962=new ig['Animation'](this['animSheet'],_0x55f962,_0x3cbf41,_0x34197d);
this['anims'][_0x5e6b1c]=_0x55f962;
this['currentAnim']||(this['currentAnim']=_0x55f962);
return _0x55f962;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x4d5d99=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x4d5d99);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x5ae2a6,_0x4b07d3,_0x22d427,_0x33250c){
return _0x4b07d3?(_0x5ae2a6+_0x4b07d3*ig['system']['tick'])['limit'](-_0x33250c,_0x33250c):_0x22d427?(_0x4b07d3=_0x22d427*ig['system']['tick'],0x0<_0x5ae2a6-_0x4b07d3?_0x5ae2a6-_0x4b07d3:0x0>_0x5ae2a6+_0x4b07d3?_0x5ae2a6+_0x4b07d3:0x0):_0x5ae2a6['limit'](-_0x33250c,_0x33250c);

},'handleMovementTrace':function(_0x2a9fea){
this['standing']=!0x1;
_0x2a9fea['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x2a9fea['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x2a9fea['collision']['slope']){
var _0x472a5d=_0x2a9fea['collision']['slope'];
if(0x0<this['bounciness']){
var _0x7f32d5=this['vel']['x']*_0x472a5d['nx']+this['vel']['y']*_0x472a5d['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x472a5d['nx']*_0x7f32d5)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x472a5d['ny']*_0x7f32d5)*this['bounciness'];

}else _0x7f32d5=(this['vel']['x']*_0x472a5d['x']+this['vel']['y']*_0x472a5d['y'])/(_0x472a5d['x']*_0x472a5d['x']+_0x472a5d['y']*_0x472a5d['y']),this['vel']['x']=_0x472a5d['x']*_0x7f32d5,this['vel']['y']=_0x472a5d['y']*_0x7f32d5,_0x472a5d=Math['atan2'](_0x472a5d['x'],_0x472a5d['y']),_0x472a5d>this['slopeStanding']['min']&&_0x472a5d<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x2a9fea['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x58c53b){
this['health']-=_0x58c53b;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x46c5eb){
return!(this['pos']['x']>=_0x46c5eb['pos']['x']+_0x46c5eb['size']['x']||this['pos']['x']+this['size']['x']<=_0x46c5eb['pos']['x']||this['pos']['y']>=_0x46c5eb['pos']['y']+_0x46c5eb['size']['y']||this['pos']['y']+this['size']['y']<=_0x46c5eb['pos']['y']);

},'distanceTo':function(_0x1192ec){
var _0x37748d=this['pos']['x']+this['size']['x']/0x2-(_0x1192ec['pos']['x']+_0x1192ec['size']['x']/0x2);
_0x1192ec=this['pos']['y']+this['size']['y']/0x2-(_0x1192ec['pos']['y']+_0x1192ec['size']['y']/0x2);
return Math['sqrt'](_0x37748d*_0x37748d+_0x1192ec*_0x1192ec);

},'angleTo':function(_0x44228a){
return Math['atan2'](_0x44228a['pos']['y']+_0x44228a['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x44228a['pos']['x']+_0x44228a['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x39add8,_0x160e6b){
_0x39add8['checkAgainst']&_0x160e6b['type']&&_0x39add8['check'](_0x160e6b);
_0x160e6b['checkAgainst']&_0x39add8['type']&&_0x160e6b['check'](_0x39add8);
_0x39add8['collides']&&_0x160e6b['collides']&&_0x39add8['collides']+_0x160e6b['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x39add8,_0x160e6b);

};
ig['Entity']['solveCollision']=function(_0x562604,_0x401831){
var _0x1b1895=null;
if(_0x562604['collides']==ig['Entity']['COLLIDES']['LITE']||_0x401831['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x1b1895=_0x562604;
else if(_0x401831['collides']==ig['Entity']['COLLIDES']['LITE']||_0x562604['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x1b1895=_0x401831;
_0x562604['last']['x']+_0x562604['size']['x']>_0x401831['last']['x']&&_0x562604['last']['x']<_0x401831['last']['x']+_0x401831['size']['x']?(_0x562604['last']['y']<_0x401831['last']['y']?ig['Entity']['seperateOnYAxis'](_0x562604,_0x401831,_0x1b1895):ig['Entity']['seperateOnYAxis'](_0x401831,_0x562604,_0x1b1895),_0x562604['collideWith'](_0x401831,'y'),_0x401831['collideWith'](_0x562604,'y')):_0x562604['last']['y']+_0x562604['size']['y']>_0x401831['last']['y']&&_0x562604['last']['y']<_0x401831['last']['y']+_0x401831['size']['y']&&(_0x562604['last']['x']<_0x401831['last']['x']?ig['Entity']['seperateOnXAxis'](_0x562604,_0x401831,_0x1b1895):ig['Entity']['seperateOnXAxis'](_0x401831,_0x562604,_0x1b1895),_0x562604['collideWith'](_0x401831,'x'),_0x401831['collideWith'](_0x562604,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x11b5c9,_0x52060f,_0x3a665c){
var _0x252aea=_0x11b5c9['pos']['x']+_0x11b5c9['size']['x']-_0x52060f['pos']['x'];
_0x3a665c?(_0x3a665c['vel']['x']=-_0x3a665c['vel']['x']*_0x3a665c['bounciness']+(_0x11b5c9===_0x3a665c?_0x52060f:_0x11b5c9)['vel']['x'],_0x52060f=ig['game']['collisionMap']['trace'](_0x3a665c['pos']['x'],_0x3a665c['pos']['y'],_0x3a665c==_0x11b5c9?-_0x252aea:_0x252aea,0x0,_0x3a665c['size']['x'],_0x3a665c['size']['y']),_0x3a665c['pos']['x']=_0x52060f['pos']['x']):(_0x3a665c=(_0x11b5c9['vel']['x']-_0x52060f['vel']['x'])/0x2,_0x11b5c9['vel']['x']=-_0x3a665c,_0x52060f['vel']['x']=_0x3a665c,_0x3a665c=ig['game']['collisionMap']['trace'](_0x11b5c9['pos']['x'],_0x11b5c9['pos']['y'],-_0x252aea/0x2,0x0,_0x11b5c9['size']['x'],_0x11b5c9['size']['y']),_0x11b5c9['pos']['x']=Math['floor'](_0x3a665c['pos']['x']),_0x11b5c9=ig['game']['collisionMap']['trace'](_0x52060f['pos']['x'],_0x52060f['pos']['y'],_0x252aea/0x2,0x0,_0x52060f['size']['x'],_0x52060f['size']['y']),_0x52060f['pos']['x']=Math['ceil'](_0x11b5c9['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x326d19,_0x594523,_0x356dc6){
var _0x29ce7b=_0x326d19['pos']['y']+_0x326d19['size']['y']-_0x594523['pos']['y'];
if(_0x356dc6){
_0x594523=_0x326d19===_0x356dc6?_0x594523:_0x326d19;
_0x356dc6['vel']['y']=-_0x356dc6['vel']['y']*_0x356dc6['bounciness']+_0x594523['vel']['y'];
var _0x512fd6=0x0;
_0x356dc6==_0x326d19&&Math['abs'](_0x356dc6['vel']['y']-_0x594523['vel']['y'])<_0x356dc6['minBounceVelocity']&&(_0x356dc6['standing']=!0x0,_0x512fd6=_0x594523['vel']['x']*ig['system']['tick']);
_0x326d19=ig['game']['collisionMap']['trace'](_0x356dc6['pos']['x'],_0x356dc6['pos']['y'],_0x512fd6,_0x356dc6==_0x326d19?-_0x29ce7b:_0x29ce7b,_0x356dc6['size']['x'],_0x356dc6['size']['y']);
_0x356dc6['pos']['y']=_0x326d19['pos']['y'];
_0x356dc6['pos']['x']=_0x326d19['pos']['x'];

}else ig['game']['gravity']&&(_0x594523['standing']||0x0<_0x326d19['vel']['y'])?(_0x356dc6=ig['game']['collisionMap']['trace'](_0x326d19['pos']['x'],_0x326d19['pos']['y'],0x0,-(_0x326d19['pos']['y']+_0x326d19['size']['y']-_0x594523['pos']['y']),_0x326d19['size']['x'],_0x326d19['size']['y']),_0x326d19['pos']['y']=_0x356dc6['pos']['y'],0x0<_0x326d19['bounciness']&&_0x326d19['vel']['y']>_0x326d19['minBounceVelocity']?_0x326d19['vel']['y']*=-_0x326d19['bounciness']:(_0x326d19['standing']=!0x0,_0x326d19['vel']['y']=0x0)):(_0x356dc6=(_0x326d19['vel']['y']-_0x594523['vel']['y'])/0x2,_0x326d19['vel']['y']=-_0x356dc6,_0x594523['vel']['y']=_0x356dc6,_0x512fd6=_0x594523['vel']['x']*ig['system']['tick'],_0x356dc6=ig['game']['collisionMap']['trace'](_0x326d19['pos']['x'],_0x326d19['pos']['y'],_0x512fd6,-_0x29ce7b/0x2,_0x326d19['size']['x'],_0x326d19['size']['y']),_0x326d19['pos']['y']=_0x356dc6['pos']['y'],_0x326d19=ig['game']['collisionMap']['trace'](_0x594523['pos']['x'],_0x594523['pos']['y'],0x0,_0x29ce7b/0x2,_0x594523['size']['x'],_0x594523['size']['y']),_0x594523['pos']['y']=_0x326d19['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x44fe30,_0x5ac4e2){
this['tilesize']=_0x44fe30;
this['data']=_0x5ac4e2;
this['height']=_0x5ac4e2['length'];
this['width']=_0x5ac4e2[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x426e53,_0x4bd113){
var _0x3f58fa=Math['floor'](_0x426e53/this['tilesize']),_0x1b8d7a=Math['floor'](_0x4bd113/this['tilesize']);
return 0x0<=_0x3f58fa&&_0x3f58fa<this['width']&&0x0<=_0x1b8d7a&&_0x1b8d7a<this['height']?this['data'][_0x1b8d7a][_0x3f58fa]:0x0;

},'setTile':function(_0x256db4,_0x4d4573,_0x3f10a0){
_0x256db4=Math['floor'](_0x256db4/this['tilesize']);
_0x4d4573=Math['floor'](_0x4d4573/this['tilesize']);
0x0<=_0x256db4&&_0x256db4<this['width']&&0x0<=_0x4d4573&&_0x4d4573<this['height']&&(this['data'][_0x4d4573][_0x256db4]=_0x3f10a0);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x21734d,_0x2cdf4e,_0x3a6dab){
this['parent'](_0x21734d,_0x2cdf4e);
this['tiledef']=_0x3a6dab||ig['CollisionMap']['defaultTileDef'];
for(var _0x14d023 in this['tiledef'])_0x14d023|0x0>this['lastSlope']&&(this['lastSlope']=_0x14d023|0x0);

},'trace':function(_0x317e15,_0x5543bb,_0x3200e2,_0x12ad96,_0xa12bb0,_0x3a86e0){
var _0x42cf33={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x317e15,'y':_0x5543bb
},'tile':{
'x':0x0,'y':0x0
}
},_0x5f567e=Math['ceil'](Math['max'](Math['abs'](_0x3200e2),Math['abs'](_0x12ad96))/this['tilesize']);
if(0x1<_0x5f567e)for(var _0x1a50ad=_0x3200e2/_0x5f567e,_0x5ab78e=_0x12ad96/_0x5f567e,_0x432dd9=0x0;
_0x432dd9<_0x5f567e&&(_0x1a50ad||_0x5ab78e)&&!(this['_traceStep'](_0x42cf33,_0x317e15,_0x5543bb,_0x1a50ad,_0x5ab78e,_0xa12bb0,_0x3a86e0,_0x3200e2,_0x12ad96,_0x432dd9),_0x317e15=_0x42cf33['pos']['x'],_0x5543bb=_0x42cf33['pos']['y'],_0x42cf33['collision']['x']&&(_0x3200e2=_0x1a50ad=0x0),_0x42cf33['collision']['y']&&(_0x12ad96=_0x5ab78e=0x0),_0x42cf33['collision']['slope']);
_0x432dd9++);
else this['_traceStep'](_0x42cf33,_0x317e15,_0x5543bb,_0x3200e2,_0x12ad96,_0xa12bb0,_0x3a86e0,_0x3200e2,_0x12ad96,0x0);
return _0x42cf33;

},'_traceStep':function(_0xf98b6e,_0x160c63,_0x33d998,_0x140a37,_0x2c07e0,_0x1154cc,_0x12de13,_0x5de42b,_0x10c65f,_0x346088){
_0xf98b6e['pos']['x']+=_0x140a37;
_0xf98b6e['pos']['y']+=_0x2c07e0;
var _0x90a536=0x0;
if(_0x140a37){
var _0x5982fa=0x0<_0x140a37?_0x1154cc:0x0,_0x401a46=0x0>_0x140a37?this['tilesize']:0x0,_0x90a536=Math['max'](Math['floor'](_0x33d998/this['tilesize']),0x0),_0x3121ae=Math['min'](Math['ceil']((_0x33d998+_0x12de13)/this['tilesize']),this['height']);
_0x140a37=Math['floor']((_0xf98b6e['pos']['x']+_0x5982fa)/this['tilesize']);
var _0x173370=Math['floor']((_0x160c63+_0x5982fa)/this['tilesize']);
if(0x0<_0x346088||_0x140a37==_0x173370||0x0>_0x173370||_0x173370>=this['width'])_0x173370=-0x1;
if(0x0<=_0x140a37&&_0x140a37<this['width'])for(var _0x4ade72=_0x90a536;
_0x4ade72<_0x3121ae&&!(-0x1!=_0x173370&&(_0x90a536=this['data'][_0x4ade72][_0x173370],0x1<_0x90a536&&_0x90a536<=this['lastSlope']&&this['_checkTileDef'](_0xf98b6e,_0x90a536,_0x160c63,_0x33d998,_0x5de42b,_0x10c65f,_0x1154cc,_0x12de13,_0x173370,_0x4ade72)));
_0x4ade72++)if(_0x90a536=this['data'][_0x4ade72][_0x140a37],0x1==_0x90a536||_0x90a536>this['lastSlope']||0x1<_0x90a536&&this['_checkTileDef'](_0xf98b6e,_0x90a536,_0x160c63,_0x33d998,_0x5de42b,_0x10c65f,_0x1154cc,_0x12de13,_0x140a37,_0x4ade72)){
if(0x1<_0x90a536&&_0x90a536<=this['lastSlope']&&_0xf98b6e['collision']['slope'])break;
_0xf98b6e['collision']['x']=!0x0;
_0xf98b6e['tile']['x']=_0x90a536;
_0x160c63=_0xf98b6e['pos']['x']=_0x140a37*this['tilesize']-_0x5982fa+_0x401a46;
_0x5de42b=0x0;
break;

}
}if(_0x2c07e0){
_0x5982fa=0x0<_0x2c07e0?_0x12de13:0x0;
_0x2c07e0=0x0>_0x2c07e0?this['tilesize']:0x0;
_0x90a536=Math['max'](Math['floor'](_0xf98b6e['pos']['x']/this['tilesize']),0x0);
_0x401a46=Math['min'](Math['ceil']((_0xf98b6e['pos']['x']+_0x1154cc)/this['tilesize']),this['width']);
_0x4ade72=Math['floor']((_0xf98b6e['pos']['y']+_0x5982fa)/this['tilesize']);
_0x3121ae=Math['floor']((_0x33d998+_0x5982fa)/this['tilesize']);
if(0x0<_0x346088||_0x4ade72==_0x3121ae||0x0>_0x3121ae||_0x3121ae>=this['height'])_0x3121ae=-0x1;
if(0x0<=_0x4ade72&&_0x4ade72<this['height'])for(_0x140a37=_0x90a536;
_0x140a37<_0x401a46&&!(-0x1!=_0x3121ae&&(_0x90a536=this['data'][_0x3121ae][_0x140a37],0x1<_0x90a536&&_0x90a536<=this['lastSlope']&&this['_checkTileDef'](_0xf98b6e,_0x90a536,_0x160c63,_0x33d998,_0x5de42b,_0x10c65f,_0x1154cc,_0x12de13,_0x140a37,_0x3121ae)));
_0x140a37++)if(_0x90a536=this['data'][_0x4ade72][_0x140a37],0x1==_0x90a536||_0x90a536>this['lastSlope']||0x1<_0x90a536&&this['_checkTileDef'](_0xf98b6e,_0x90a536,_0x160c63,_0x33d998,_0x5de42b,_0x10c65f,_0x1154cc,_0x12de13,_0x140a37,_0x4ade72)){
if(0x1<_0x90a536&&_0x90a536<=this['lastSlope']&&_0xf98b6e['collision']['slope'])break;
_0xf98b6e['collision']['y']=!0x0;
_0xf98b6e['tile']['y']=_0x90a536;
_0xf98b6e['pos']['y']=_0x4ade72*this['tilesize']-_0x5982fa+_0x2c07e0;
break;

}
}
},'_checkTileDef':function(_0x3daeb6,_0x19b5ba,_0x5e98bf,_0x1cd0eb,_0x72a2fc,_0x26f363,_0x3b1281,_0x4f6105,_0x495a54,_0x345e6e){
var _0x54d892=this['tiledef'][_0x19b5ba];
if(!_0x54d892)return!0x1;
_0x19b5ba=(_0x54d892[0x2]-_0x54d892[0x0])*this['tilesize'];
var _0x2a3a8c=(_0x54d892[0x3]-_0x54d892[0x1])*this['tilesize'],_0x3abfda=_0x54d892[0x4];
_0x3b1281=_0x5e98bf+_0x72a2fc+(0x0>_0x2a3a8c?_0x3b1281:0x0)-(_0x495a54+_0x54d892[0x0])*this['tilesize'];
_0x4f6105=_0x1cd0eb+_0x26f363+(0x0<_0x19b5ba?_0x4f6105:0x0)-(_0x345e6e+_0x54d892[0x1])*this['tilesize'];
if(0x0<_0x19b5ba*_0x4f6105-_0x2a3a8c*_0x3b1281){
if(0x0>_0x72a2fc*-_0x2a3a8c+_0x26f363*_0x19b5ba)return _0x3abfda;
_0x495a54=Math['sqrt'](_0x19b5ba*_0x19b5ba+_0x2a3a8c*_0x2a3a8c);
_0x345e6e=_0x2a3a8c/_0x495a54;
_0x495a54=-_0x19b5ba/_0x495a54;
var _0x37903d=_0x3b1281*_0x345e6e+_0x4f6105*_0x495a54,_0x54d892=_0x345e6e*_0x37903d,_0x37903d=_0x495a54*_0x37903d;
if(_0x54d892*_0x54d892+_0x37903d*_0x37903d>=_0x72a2fc*_0x72a2fc+_0x26f363*_0x26f363)return _0x3abfda||0.5>_0x19b5ba*(_0x4f6105-_0x26f363)-_0x2a3a8c*(_0x3b1281-_0x72a2fc);
_0x3daeb6['pos']['x']=_0x5e98bf+_0x72a2fc-_0x54d892;
_0x3daeb6['pos']['y']=_0x1cd0eb+_0x26f363-_0x37903d;
_0x3daeb6['collision']['slope']={
'x':_0x19b5ba,'y':_0x2a3a8c,'nx':_0x345e6e,'ny':_0x495a54
};
return!0x0;

}return!0x1;

}
});
var _0x46d567=0x1/0x3,_0x41f17c=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x41f17c,!0x0],6:[0x0,_0x41f17c,0x1,_0x46d567,!0x0],7:[0x0,_0x46d567,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x41f17c,0x1,0x1,0x0,!0x0],43:[_0x46d567,0x1,_0x41f17c,0x0,!0x0],54:[0x0,0x1,_0x46d567,0x0,!0x0],27:[0x0,0x0,0x1,_0x46d567,!0x0],28:[0x0,_0x46d567,0x1,_0x41f17c,!0x0],29:[0x0,_0x41f17c,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x46d567,0x1,!0x0],44:[_0x46d567,0x0,_0x41f17c,0x1,!0x0],55:[_0x41f17c,0x0,0x1,0x1,!0x0],16:[0x1,_0x46d567,0x0,0x0,!0x0],17:[0x1,_0x41f17c,0x0,_0x46d567,!0x0],18:[0x1,0x1,0x0,_0x41f17c,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x46d567,0x1,0x0,0x0,!0x0],41:[_0x41f17c,0x1,_0x46d567,0x0,!0x0],52:[0x1,0x1,_0x41f17c,0x0,!0x0],38:[0x1,_0x41f17c,0x0,0x1,!0x0],39:[0x1,_0x46d567,0x0,_0x41f17c,!0x0],40:[0x1,0x0,0x0,_0x46d567,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x41f17c,0x1,!0x0],42:[_0x41f17c,0x0,_0x46d567,0x1,!0x0],53:[_0x46d567,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x391a5a,_0x5943a3,_0x26b456,_0x2bc29b){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x391a5a+_0x26b456,'y':_0x5943a3+_0x2bc29b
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

},'init':function(_0x103d85,_0x24eaf0,_0x3855b7){
this['parent'](_0x103d85,_0x24eaf0);
this['setTileset'](_0x3855b7);

},'setTileset':function(_0x2ea5af){
this['tilesetName']=_0x2ea5af instanceof ig['Image']?_0x2ea5af['path']:_0x2ea5af;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x14aafb,_0x5293b7){
this['scroll']['x']=_0x14aafb/this['distance'];
this['scroll']['y']=_0x5293b7/this['distance'];

},'preRenderMapToChunks':function(){
var _0x1de9a1=this['width']*this['tilesize']*ig['system']['scale'],_0x21a009=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x1de9a1,_0x21a009),this['chunkSize']);
var _0x27182e=Math['ceil'](_0x1de9a1/this['chunkSize']),_0x3d673f=Math['ceil'](_0x21a009/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x367a41=0x0;
_0x367a41<_0x3d673f;
_0x367a41++){
this['preRenderedChunks'][_0x367a41]=[];
for(var _0x27712f=0x0;
_0x27712f<_0x27182e;
_0x27712f++)this['preRenderedChunks'][_0x367a41][_0x27712f]=this['preRenderChunk'](_0x27712f,_0x367a41,_0x27712f==_0x27182e-0x1?_0x1de9a1-_0x27712f*this['chunkSize']:this['chunkSize'],_0x367a41==_0x3d673f-0x1?_0x21a009-_0x367a41*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x25456a,_0x1cd876,_0x29a430,_0x19309b){
var _0x53c4bb=_0x29a430/this['tilesize']/ ig['system']['scale']+0x1,_0x177f19=_0x19309b/this['tilesize']/ ig['system']['scale']+0x1,_0x366f99=_0x25456a*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x3506eb=_0x1cd876*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x25456a=Math['floor'](_0x25456a*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x1cd876=Math['floor'](_0x1cd876*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x2121aa=ig['$new']('canvas');
_0x2121aa['width']=_0x29a430;
_0x2121aa['height']=_0x19309b;
_0x2121aa['retinaResolutionEnabled']=!0x1;
_0x19309b=_0x2121aa['getContext']('2d');
ig['System']['scaleMode'](_0x2121aa,_0x19309b);
_0x29a430=ig['system']['context'];
ig['system']['context']=_0x19309b;
for(_0x19309b=0x0;
_0x19309b<_0x53c4bb;
_0x19309b++)for(var _0xb59424=0x0;
_0xb59424<_0x177f19;
_0xb59424++)if(_0x19309b+_0x25456a<this['width']&&_0xb59424+_0x1cd876<this['height']){
var _0x29d9b3=this['data'][_0xb59424+_0x1cd876][_0x19309b+_0x25456a];
_0x29d9b3&&this['tiles']['drawTile'](_0x19309b*this['tilesize']-_0x366f99,_0xb59424*this['tilesize']-_0x3506eb,_0x29d9b3-0x1,this['tilesize']);

}ig['system']['context']=_0x29a430;
return _0x2121aa;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0xb16d2d=ig['system']['getDrawPos'](this['scroll']['x']),_0x3ed05d=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x583974=this['width']*this['tilesize']*ig['system']['scale'],_0xb16d2d=(_0xb16d2d%_0x583974+_0x583974)%_0x583974,_0x583974=this['height']*this['tilesize']*ig['system']['scale'],_0x3ed05d=(_0x3ed05d%_0x583974+_0x583974)%_0x583974;
var _0x583974=Math['max'](Math['floor'](_0xb16d2d/this['chunkSize']),0x0),_0x935a4=Math['max'](Math['floor'](_0x3ed05d/this['chunkSize']),0x0),_0x8f02d3=Math['ceil']((_0xb16d2d+ig['system']['realWidth'])/this['chunkSize']),_0x1d6961=Math['ceil']((_0x3ed05d+ig['system']['realHeight'])/this['chunkSize']),_0x5cb92f=this['preRenderedChunks'][0x0]['length'],_0xb1c988=this['preRenderedChunks']['length'];
this['repeat']||(_0x8f02d3=Math['min'](_0x8f02d3,_0x5cb92f),_0x1d6961=Math['min'](_0x1d6961,_0xb1c988));
for(var _0x3c7983=0x0;
_0x935a4<_0x1d6961;
_0x935a4++){
for(var _0x56af90=0x0,_0x317990=_0x583974;
_0x317990<_0x8f02d3;
_0x317990++){
var _0x393a53=this['preRenderedChunks'][_0x935a4%_0xb1c988][_0x317990%_0x5cb92f],_0xf22b7e=-_0xb16d2d+_0x317990*this['chunkSize']-_0x56af90,_0x5ac73c=-_0x3ed05d+_0x935a4*this['chunkSize']-_0x3c7983;
ig['system']['context']['drawImage'](_0x393a53,_0xf22b7e,_0x5ac73c);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0xf22b7e,_0x5ac73c,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x393a53['width']<this['chunkSize']&&_0xf22b7e+_0x393a53['width']<ig['system']['realWidth']&&(_0x56af90+=this['chunkSize']-_0x393a53['width'],_0x8f02d3++);

}this['repeat']&&_0x393a53['height']<this['chunkSize']&&_0x5ac73c+_0x393a53['height']<ig['system']['realHeight']&&(_0x3c7983+=this['chunkSize']-_0x393a53['height'],_0x1d6961++);

}
},'drawTiled':function(){
for(var _0x1ce9db=0x0,_0x38b708=null,_0x407d1c=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x348c99=(this['scroll']['y']/this['tilesize'])['toInt'](),_0xcff622=this['scroll']['x']%this['tilesize'],_0x5623fd=this['scroll']['y']%this['tilesize'],_0x1f9adb=-_0xcff622-this['tilesize'],_0xcff622=ig['system']['width']+this['tilesize']-_0xcff622,_0x3415c0=ig['system']['height']+this['tilesize']-_0x5623fd,_0x3bd596=-0x1,_0x5623fd=-_0x5623fd-this['tilesize'];
_0x5623fd<_0x3415c0;
_0x3bd596++,_0x5623fd+=this['tilesize']){
var _0x2cf48a=_0x3bd596+_0x348c99;
if(_0x2cf48a>=this['height']||0x0>_0x2cf48a){
if(!this['repeat'])continue;
_0x2cf48a=(_0x2cf48a%this['height']+this['height'])%this['height'];

}for(var _0x390d4c=-0x1,_0x470213=_0x1f9adb;
_0x470213<_0xcff622;
_0x390d4c++,_0x470213+=this['tilesize']){
_0x1ce9db=_0x390d4c+_0x407d1c;
if(_0x1ce9db>=this['width']||0x0>_0x1ce9db){
if(!this['repeat'])continue;
_0x1ce9db=(_0x1ce9db%this['width']+this['width'])%this['width'];

}if(_0x1ce9db=this['data'][_0x2cf48a][_0x1ce9db])(_0x38b708=this['anims'][_0x1ce9db-0x1])?_0x38b708['draw'](_0x470213,_0x5623fd):this['tiles']['drawTile'](_0x470213,_0x5623fd,_0x1ce9db-0x1,this['tilesize']);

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

},'loadLevel':function(_0x59b3e1){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x145f2a=0x0;
_0x145f2a<_0x59b3e1['entities']['length'];
_0x145f2a++){
var _0x28a982=_0x59b3e1['entities'][_0x145f2a];
this['spawnEntity'](_0x28a982['type'],_0x28a982['x'],_0x28a982['y'],_0x28a982['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x145f2a=0x0;
_0x145f2a<_0x59b3e1['layer']['length'];
_0x145f2a++)if(_0x28a982=_0x59b3e1['layer'][_0x145f2a],'collision'==_0x28a982['name'])this['collisionMap']=new ig['CollisionMap'](_0x28a982['tilesize'],_0x28a982['data']);
else{
var _0x34448b=new ig['BackgroundMap'](_0x28a982['tilesize'],_0x28a982['data'],_0x28a982['tilesetName']);
_0x34448b['anims']=this['backgroundAnims'][_0x28a982['tilesetName']]||{

};
_0x34448b['repeat']=_0x28a982['repeat'];
_0x34448b['distance']=_0x28a982['distance'];
_0x34448b['foreground']=!!_0x28a982['foreground'];
_0x34448b['preRender']=!!_0x28a982['preRender'];
_0x34448b['name']=_0x28a982['name'];
this['backgroundMaps']['push'](_0x34448b);

}for(_0x145f2a=0x0;
_0x145f2a<this['entities']['length'];
_0x145f2a++)this['entities'][_0x145f2a]['ready']();

},'loadLevelDeferred':function(_0x2558f3){
this['_levelToLoad']=_0x2558f3;

},'getMapByName':function(_0x400f63){
if('collision'==_0x400f63)return this['collisionMap'];
for(var _0x3d54f2=0x0;
_0x3d54f2<this['backgroundMaps']['length'];
_0x3d54f2++)if(this['backgroundMaps'][_0x3d54f2]['name']==_0x400f63)return this['backgroundMaps'][_0x3d54f2];
return null;

},'getEntityByName':function(_0x2bdb4c){
return this['namedEntities'][_0x2bdb4c];

},'getEntitiesByType':function(_0x1d3a29){
_0x1d3a29='string'===typeof _0x1d3a29?ig['global'][_0x1d3a29]:_0x1d3a29;
for(var _0x3910d9=[],_0x4d6835=0x0;
_0x4d6835<this['entities']['length'];
_0x4d6835++){
var _0xf274b2=this['entities'][_0x4d6835];
_0xf274b2 instanceof _0x1d3a29&&!_0xf274b2['_killed']&&_0x3910d9['push'](_0xf274b2);

}return _0x3910d9;

},'spawnEntity':function(_0x5cfb8e,_0x1ddb8a,_0xd96417,_0xfab91d){
var _0x1c2c90='string'===typeof _0x5cfb8e?ig['global'][_0x5cfb8e]:_0x5cfb8e;
if(!_0x1c2c90)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x5cfb8e;
_0x5cfb8e=new _0x1c2c90(_0x1ddb8a,_0xd96417,_0xfab91d||{

});
this['entities']['push'](_0x5cfb8e);
_0x5cfb8e['name']&&(this['namedEntities'][_0x5cfb8e['name']]=_0x5cfb8e);
return _0x5cfb8e;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x3c9e76){
_0x3c9e76['name']&&delete this['namedEntities'][_0x3c9e76['name']];
_0x3c9e76['_killed']=!0x0;
_0x3c9e76['type']=ig['Entity']['TYPE']['NONE'];
_0x3c9e76['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x3c9e76['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x3c9e76);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x47baa5=0x0;
_0x47baa5<this['_deferredKill']['length'];
_0x47baa5++)this['_deferredKill'][_0x47baa5]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x47baa5]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x4e8635 in this['backgroundAnims']){
var _0x47baa5=this['backgroundAnims'][_0x4e8635],_0x2fb897;
for(_0x2fb897 in _0x47baa5)_0x47baa5[_0x2fb897]['update']();

}
},'updateEntities':function(){
for(var _0x583d82=0x0;
_0x583d82<this['entities']['length'];
_0x583d82++){
var _0x4fad3c=this['entities'][_0x583d82];
_0x4fad3c['_killed']||_0x4fad3c['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x44d991;
for(_0x44d991=0x0;
_0x44d991<this['backgroundMaps']['length'];
_0x44d991++){
var _0xb75870=this['backgroundMaps'][_0x44d991];
if(_0xb75870['foreground'])break;
_0xb75870['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0xb75870['draw']();

}this['drawEntities']();
for(_0x44d991;
_0x44d991<this['backgroundMaps']['length'];
_0x44d991++)_0xb75870=this['backgroundMaps'][_0x44d991],_0xb75870['setScreenPos'](this['screen']['x'],this['screen']['y']),_0xb75870['draw']();

},'drawEntities':function(){
for(var _0x2310bc=0x0;
_0x2310bc<this['entities']['length'];
_0x2310bc++)this['entities'][_0x2310bc]['draw']();

},'checkEntities':function(){
for(var _0x5aa140={

},_0x200de7=0x0;
_0x200de7<this['entities']['length'];
_0x200de7++){
var _0x11642c=this['entities'][_0x200de7];
if(!(_0x11642c['type']==ig['Entity']['TYPE']['NONE']&&_0x11642c['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x11642c['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x3a25a0={

},_0x5c3c03=Math['floor'](_0x11642c['pos']['y']/this['cellSize']),_0x3a50bf=Math['floor']((_0x11642c['pos']['x']+_0x11642c['size']['x'])/this['cellSize'])+0x1,_0x5ef2a9=Math['floor']((_0x11642c['pos']['y']+_0x11642c['size']['y'])/this['cellSize'])+0x1,_0x3d5b03=Math['floor'](_0x11642c['pos']['x']/this['cellSize']);
_0x3d5b03<_0x3a50bf;
_0x3d5b03++)for(var _0x23cd16=_0x5c3c03;
_0x23cd16<_0x5ef2a9;
_0x23cd16++)if(_0x5aa140[_0x3d5b03])if(_0x5aa140[_0x3d5b03][_0x23cd16]){
for(var _0x1bb1bf=_0x5aa140[_0x3d5b03][_0x23cd16],_0x3330c8=0x0;
_0x3330c8<_0x1bb1bf['length'];
_0x3330c8++)_0x11642c['touches'](_0x1bb1bf[_0x3330c8])&&!_0x3a25a0[_0x1bb1bf[_0x3330c8]['id']]&&(_0x3a25a0[_0x1bb1bf[_0x3330c8]['id']]=!0x0,ig['Entity']['checkPair'](_0x11642c,_0x1bb1bf[_0x3330c8]));
_0x1bb1bf['push'](_0x11642c);

}else _0x5aa140[_0x3d5b03][_0x23cd16]=[_0x11642c];
else _0x5aa140[_0x3d5b03]={

},_0x5aa140[_0x3d5b03][_0x23cd16]=[_0x11642c];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x4fe256,_0x8e6e23){
return _0x4fe256['zIndex']-_0x8e6e23['zIndex'];

},'POS_X':function(_0x3b0e0b,_0xe0b259){
return _0x3b0e0b['pos']['x']+_0x3b0e0b['size']['x']-(_0xe0b259['pos']['x']+_0xe0b259['size']['x']);

},'POS_Y':function(_0x1cf969,_0x174350){
return _0x1cf969['pos']['y']+_0x1cf969['size']['y']-(_0x174350['pos']['y']+_0x174350['size']['y']);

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
'CRISP':function(_0x4d0c06,_0x1af5ec){
_0x1af5ec['imageSmoothingEnabled']=_0x1af5ec['msImageSmoothingEnabled']=_0x1af5ec['mozImageSmoothingEnabled']=_0x1af5ec['oImageSmoothingEnabled']=!0x1;
_0x4d0c06['style']['imageRendering']='-moz-crisp-edges';
_0x4d0c06['style']['imageRendering']='-o-crisp-edges';
_0x4d0c06['style']['imageRendering']='-webkit-optimize-contrast';
_0x4d0c06['style']['imageRendering']='crisp-edges';
_0x4d0c06['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x590174,_0x16a2ef){
_0x16a2ef['imageSmoothingEnabled']=_0x16a2ef['msImageSmoothingEnabled']=_0x16a2ef['mozImageSmoothingEnabled']=_0x16a2ef['oImageSmoothingEnabled']=!0x0;
_0x590174['style']['imageRendering']='';
_0x590174['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x2d8189=!0x1;
try{
_0x2d8189=window['self']!==window['top'],!0x1===_0x2d8189&&(_0x2d8189=0x0<window['frames']['length']);

}catch(_0x3a94de){
_0x2d8189=!0x0;

}ig['Input']['inject']({
'keydown':function(_0xf9b9c8){
var _0x2b71ec=_0xf9b9c8['target']['tagName'];
if(!('INPUT'==_0x2b71ec||'TEXTAREA'==_0x2b71ec))if(_0x2b71ec='keydown'==_0xf9b9c8['type']?_0xf9b9c8['keyCode']:0x2==_0xf9b9c8['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x2d8189&&0x0>_0x2b71ec&&window['focus'](),('touchstart'==_0xf9b9c8['type']||'mousedown'==_0xf9b9c8['type'])&&this['mousemove'](_0xf9b9c8),_0x2b71ec=this['bindings'][_0x2b71ec])this['actions'][_0x2b71ec]=!0x0,this['locks'][_0x2b71ec]||(this['presses'][_0x2b71ec]=!0x0,this['locks'][_0x2b71ec]=!0x0),_0xf9b9c8['stopPropagation'](),_0xf9b9c8['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x5e51bc){
var _0x354392=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x753bb5={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x753bb5=ig['system']['canvas']['getBoundingClientRect']());
_0x5e51bc=_0x5e51bc['touches']?_0x5e51bc['touches'][0x0]:_0x5e51bc;
this['mouse']['x']=(_0x5e51bc['clientX']-_0x753bb5['left'])/_0x354392;
this['mouse']['y']=(_0x5e51bc['clientY']-_0x753bb5['top'])/_0x354392;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x273ff8){

}
},'keyup':function(_0x49459){
var _0x5203af=_0x49459['target']['tagName'];
if(!('INPUT'==_0x5203af||'TEXTAREA'==_0x5203af))if(_0x5203af=this['bindings']['keyup'==_0x49459['type']?_0x49459['keyCode']:0x2==_0x49459['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x5203af]=!0x0;
_0x49459['stopPropagation']();
_0x49459['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x43f640){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'montserrat','source':'media/fonts/montserrat'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0xbc0441=document['createElement']('style');
_0xbc0441['type']='text/css';
for(var _0x284c24='',_0x843205=0x0;
_0x843205<this['fonts']['length'];
_0x843205++)var _0x4e60b7=this['fonts'][_0x843205],_0x284c24=_0x284c24+('@font-face\x20{
font-family:\x20\x27'+_0x4e60b7['name']+'\x27;
src:\x20url(\x27'+_0x4e60b7['source']+'.eot\x27);
src:\x20url(\x27'+_0x4e60b7['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x4e60b7['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x4e60b7['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x4e60b7['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x4e60b7['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0xbc0441['appendChild'](document['createTextNode'](_0x284c24));
document['head']['appendChild'](_0xbc0441);

}
},'isValid':function(){
for(var _0x6c651=0x0;
_0x6c651<this['fonts']['length'];
_0x6c651++)if(!this['_isValidName'](this['fonts'][_0x6c651]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x3629d7){
return-0x1==_0x3629d7['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x2dda76,_0x2631ce){
this['onload']=_0x2dda76;
this['onerror']=_0x2631ce;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x168503=[],_0x1954d4=0x0;
_0x1954d4<this['fontInfo']['fonts']['length'];
_0x1954d4++){
var _0x1d8a2c=new FontFaceObserver(this['fontInfo']['fonts'][_0x1954d4]['name']);
_0x168503['push'](_0x1d8a2c['load']());

}Promise['all'](_0x168503)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x460a83,_0x451482,_0x4cf97b,_0x14bdad){
if(this['JQUERYAVAILABLE'])_0x460a83['on'](_0x451482,_0x4cf97b);
else _0x460a83['addEventListener'](_0x451482,_0x4cf97b,_0x14bdad);

},'create':function(_0x5309f0){
return this['JQUERYAVAILABLE']?$('<'+_0x5309f0+'>'):ig['$new'](_0x5309f0);

},'getElementByClass':function(_0x1fc854){
return this['JQUERYAVAILABLE']?$('.'+_0x1fc854):document['getElementsByClassName'](_0x1fc854);

},'getElementById':function(_0x12daf7){
return this['JQUERYAVAILABLE']?0x0<$(_0x12daf7)['length']?$(_0x12daf7):null:ig['$'](_0x12daf7);

},'appendChild':function(_0x4f2921,_0xe35c77){
this['JQUERYAVAILABLE']?_0x4f2921['append'](_0xe35c77):_0x4f2921['appendChild'](_0xe35c77);

},'appendToBody':function(_0x2f1d53){
this['JQUERYAVAILABLE']?$('body')['append'](_0x2f1d53):document['body']['appendChild'](_0x2f1d53);

},'resize':function(_0x4430e4,_0xd7416,_0xb8c9e2){
if(this['JQUERYAVAILABLE'])_0x4430e4['width'](_0xd7416['toFixed'](0x2)),_0x4430e4['height'](_0xb8c9e2['toFixed'](0x2));
else{
var _0x580d1e=_0x4430e4['style']['visibility'];
_0xd7416='width:'+_0xd7416['toFixed'](0x2)+'px;
\x20height:'+_0xb8c9e2['toFixed'](0x2)+'px;
';
this['attr'](_0x4430e4,'style',_0xd7416);
_0x4430e4['style']['visibility']=_0x580d1e;

}
},'resizeOffsetLeft':function(_0x3655bd,_0x10ebff,_0xdeed0e,_0x2b8d12){
if(this['JQUERYAVAILABLE'])_0x3655bd['width'](_0x10ebff['toFixed'](0x2)),_0x3655bd['height'](_0xdeed0e['toFixed'](0x2)),_0x3655bd['css']('left',_0x2b8d12);
else{
var _0x1e592b=_0x3655bd['style']['visibility'];
_0x10ebff='width:'+_0x10ebff['toFixed'](0x2)+'px;
\x20height:'+_0xdeed0e['toFixed'](0x2)+'px;
\x20left:\x20'+_0x2b8d12['toFixed'](0x2)+'px;
';
this['attr'](_0x3655bd,'style',_0x10ebff);
_0x3655bd['style']['visibility']=_0x1e592b;

}
},'resizeOffset':function(_0x4c63d4,_0x354e43,_0xd24fa4,_0x3453af,_0x520114){
if(this['JQUERYAVAILABLE'])_0x4c63d4['width'](_0x354e43['toFixed'](0x2)),_0x4c63d4['height'](_0xd24fa4['toFixed'](0x2)),_0x4c63d4['css']('left',_0x3453af),_0x4c63d4['css']('top',_0x520114);
else{
var _0x117921=_0x4c63d4['style']['visibility'];
_0x354e43='width:'+_0x354e43['toFixed'](0x2)+'px;
\x20height:'+_0xd24fa4['toFixed'](0x2)+'px;
\x20left:\x20'+_0x3453af['toFixed'](0x2)+'px;
\x20top:\x20'+_0x520114['toFixed'](0x2)+'px;
';
this['attr'](_0x4c63d4,'style',_0x354e43);
_0x4c63d4['style']['visibility']=_0x117921;

}
},'css':function(_0x3b4169,_0x175a6b){
if(this['JQUERYAVAILABLE'])_0x3b4169['css'](_0x175a6b);
else{
var _0x1d5b55='',_0x25a8a0;
for(_0x25a8a0 in _0x175a6b)_0x1d5b55+=_0x25a8a0+':'+_0x175a6b[_0x25a8a0]+';
';
this['attr'](_0x3b4169,'style',_0x1d5b55);

}
},'getOffsets':function(_0x5ada85){
return this['JQUERYAVAILABLE']?(_0x5ada85=_0x5ada85['offset'](),{
'left':_0x5ada85['left'],'top':_0x5ada85['top']
}):{
'left':_0x5ada85['offsetLeft'],'top':_0x5ada85['offsetTop']
};

},'attr':function(_0x1da2f0,_0x3b7652,_0x45ebcd){
if('undefined'===typeof _0x45ebcd)return this['JQUERYAVAILABLE']?_0x1da2f0['attr'](_0x3b7652):_0x1da2f0['getAttribute'](_0x3b7652);
this['JQUERYAVAILABLE']?_0x1da2f0['attr'](_0x3b7652,_0x45ebcd):_0x1da2f0['setAttribute'](_0x3b7652,_0x45ebcd);

},'show':function(_0x535b69){
_0x535b69&&'undefined'!==typeof _0x535b69&&(this['JQUERYAVAILABLE']?(_0x535b69['show'](),_0x535b69['css']('visibility','visible')):_0x535b69&&(_0x535b69['style']?_0x535b69['style']['visibility']='visible':_0x535b69[0x0]&&(_0x535b69[0x0]['style']['visibility']='visible')));

},'hide':function(_0x3ab39e){
_0x3ab39e&&'undefined'!==typeof _0x3ab39e&&(this['JQUERYAVAILABLE']?(_0x3ab39e['hide'](),_0x3ab39e['css']('visibility','hidden')):_0x3ab39e&&(_0x3ab39e['style']?_0x3ab39e['style']['visibility']='hidden':_0x3ab39e[0x0]&&(_0x3ab39e[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x3be3ea){
for(var _0x1832df=window['location']['search']['substring'](0x1)['split']('&'),_0x15246b=0x0;
_0x15246b<_0x1832df['length'];
_0x15246b++){
var _0x2847d8=_0x1832df[_0x15246b]['split']('=');
if(decodeURIComponent(_0x2847d8[0x0])==_0x3be3ea)return decodeURIComponent(_0x2847d8[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x203207=this['getQueryVariable']('device');
if(_0x203207)switch(_0x203207){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0xe29a94=this['getQueryVariable']('force-rotate');
if(_0xe29a94)switch(_0xe29a94){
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
Vector2=function(_0x38f18a,_0xd1f0e1){
this['x']=_0x38f18a||0x0;
this['y']=_0xd1f0e1||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x13e855){
typeof _0x13e855===this['valType']&&(this['y']=_0x13e855);
return this['y'];

},'col':function(_0xed0616){
typeof _0xed0616===this['valType']&&(this['x']=_0xed0616);
return this['x'];

},'add':function(_0x1bf0b7){
_0x1bf0b7 instanceof Vector2?(this['x']+=_0x1bf0b7['x'],this['y']+=_0x1bf0b7['y']):(this['x']+=_0x1bf0b7,this['y']+=_0x1bf0b7);
return this;

},'sub':function(_0x53392e){
_0x53392e instanceof Vector2?(this['x']-=_0x53392e['x'],this['y']-=_0x53392e['y']):(this['x']-=_0x53392e,this['y']-=_0x53392e);
return this;

},'mul':function(_0x55e82b){
_0x55e82b instanceof Vector2?(this['x']*=_0x55e82b['x'],this['y']*=_0x55e82b['y']):(this['x']*=_0x55e82b,this['y']*=_0x55e82b);
return this;

},'div':function(_0x257cea){
_0x257cea instanceof Vector2?(0x0!=_0x257cea['x']&&(this['x']/=_0x257cea['x']),0x0!=_0x257cea['y']&&(this['y']/=_0x257cea['y'])):0x0!=_0x257cea&&(this['x']/=_0x257cea,this['y']/=_0x257cea);
return this;

},'equals':function(_0x33c696){
return this['x']==_0x33c696['x']&&this['y']==_0x33c696['y'];

},'dot':function(_0x5dc1d9){
return this['x']*_0x5dc1d9['x']+this['y']*_0x5dc1d9['y'];

},'cross':function(_0x459655){
return this['x']*_0x459655['y']-this['y']*_0x459655['x'];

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

},'angleTo':function(_0x2580b8){
return Math['acos'](this['dot'](_0x2580b8)/(this['length']()*_0x2580b8['length']()));

},'toArray':function(_0x439c9e){
return[this['x'],this['y']]['slice'](0x0,_0x439c9e||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0xcfd3c8,_0x26066e){
this['x']=_0xcfd3c8;
this['y']=_0x26066e;
return this;

},'unit':function(){
var _0x1c4065=this['length']();
if(0x0<_0x1c4065)return new Vector2(this['x']/_0x1c4065,this['y']/_0x1c4065);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x1c0a08=this['x'];
this['x']=-this['y'];
this['y']=_0x1c0a08;
return this;

},'turnLeft':function(){
var _0x5634e0=this['x'];
this['x']=this['y'];
this['y']=-_0x5634e0;
return this;

},'rotate':function(_0x5dcdd9){
var _0x4fe2a1=this['clone']();
this['x']=_0x4fe2a1['x']*Math['cos'](_0x5dcdd9)-_0x4fe2a1['y']*Math['sin'](_0x5dcdd9);
this['y']=_0x4fe2a1['x']*Math['sin'](_0x5dcdd9)+_0x4fe2a1['y']*Math['cos'](_0x5dcdd9);
return this;

}
};
Vector2['negative']=function(_0x26ac84){
return new Vector2(-_0x26ac84['x'],-_0x26ac84['y']);

};
Vector2['add']=function(_0xd3e7cf,_0x14d466){
return _0x14d466 instanceof Vector2?new Vector2(_0xd3e7cf['x']+_0x14d466['x'],_0xd3e7cf['y']+_0x14d466['y']):new Vector2(_0xd3e7cf['x']+v,_0xd3e7cf['y']+v);

};
Vector2['subtract']=function(_0x5abce9,_0x13894e){
return _0x13894e instanceof Vector2?new Vector2(_0x5abce9['x']-_0x13894e['x'],_0x5abce9['y']-_0x13894e['y']):new Vector2(_0x5abce9['x']-v,_0x5abce9['y']-v);

};
Vector2['multiply']=function(_0x1164d0,_0x27fd0c){
return _0x27fd0c instanceof Vector2?new Vector2(_0x1164d0['x']*_0x27fd0c['x'],_0x1164d0['y']*_0x27fd0c['y']):new Vector2(_0x1164d0['x']*v,_0x1164d0['y']*v);

};
Vector2['divide']=function(_0x343647,_0x898ea5){
return _0x898ea5 instanceof Vector2?new Vector2(_0x343647['x']/_0x898ea5['x'],_0x343647['y']/_0x898ea5['y']):new Vector2(_0x343647['x']/v,_0x343647['y']/v);

};
Vector2['equals']=function(_0x4db430,_0x550bf){
return _0x4db430['x']==_0x550bf['x']&&_0x4db430['y']==_0x550bf['y'];

};
Vector2['dot']=function(_0x5852ef,_0x57f30b){
return _0x5852ef['x']*_0x57f30b['x']+_0x5852ef['y']*_0x57f30b['y'];

};
Vector2['cross']=function(_0x329951,_0x2912b5){
return _0x329951['x']*_0x2912b5['y']-_0x329951['y']*_0x2912b5['x'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x1,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x3c0,0x21c)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x3c0,0x21c)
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
},'init':function(_0x545084){
this['domHandler']=_0x545084;
if('undefined'===typeof _0x545084)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x5e2354=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x5e2354['x'],this['mobile']['actualSize']['y']/_0x5e2354['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x25057b=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x25057b=_0x25057b['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x5e2354['x']*_0x25057b;
this['mobile']['actualSize']['y']=_0x5e2354['y']*_0x25057b;
this['scaleRatioMultiplier']['x']=_0x25057b;
this['scaleRatioMultiplier']['y']=_0x25057b;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x5e2354=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x5e2354['x'],this['desktop']['actualSize']['y']/_0x5e2354['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x25057b=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x25057b=_0x25057b['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x5e2354['x']*_0x25057b,this['desktop']['actualSize']['y']=_0x5e2354['y']*_0x25057b,this['scaleRatioMultiplier']['x']=_0x25057b,this['scaleRatioMultiplier']['y']=_0x25057b);

},'resizeLayers':function(){
for(var _0x5f498f=0x0;
_0x5f498f<this['coreDivsToResize']['length'];
_0x5f498f++){
var _0xf1353a=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x5f498f]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x2086c9=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x2cbd2f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x2086c9&&(_0x2086c9=0x0);
0x0>_0x2cbd2f&&(_0x2cbd2f=0x0);
ig['domHandler']['resizeOffset'](_0xf1353a,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x2086c9,_0x2cbd2f);
var _0x58518a=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0xf1353a,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x58518a=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x2086c9=Math['min'](_0x58518a['x'],_0x58518a['y']),_0x58518a=this['mobile']['actualResolution']['y']*_0x2086c9,_0x370f39=this['mobile']['actualResolution']['x']*_0x2086c9,_0x2086c9=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x58518a/0x2),_0x2cbd2f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x370f39/0x2);
0x0>_0x2086c9&&(_0x2086c9=0x0);
0x0>_0x2cbd2f&&(_0x2cbd2f=0x0);
ig['domHandler']['resizeOffset'](_0xf1353a,Math['floor'](_0x58518a),Math['floor'](_0x370f39),_0x2086c9,_0x2cbd2f);

}
}else ig['domHandler']['resize'](_0xf1353a,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0xf1353a,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x2086c9=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x2cbd2f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x2086c9&&(_0x2086c9=0x0),0x0>_0x2cbd2f&&(_0x2cbd2f=0x0),ig['domHandler']['resizeOffset'](_0xf1353a,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x2086c9,_0x2cbd2f));

}for(var _0x33bc61 in this['adsToResize'])_0x5f498f=ig['domHandler']['getElementById']('#'+_0x33bc61),_0xf1353a=ig['domHandler']['getElementById']('#'+_0x33bc61+'-Box'),_0x58518a=(window['innerWidth']-this['adsToResize'][_0x33bc61]['box-width'])/0x2+'px',_0x2086c9=(window['innerHeight']-this['adsToResize'][_0x33bc61]['box-height'])/0x2+'px',_0x5f498f&&ig['domHandler']['css'](_0x5f498f,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0xf1353a&&ig['domHandler']['css'](_0xf1353a,{
'left':_0x58518a,'top':_0x2086c9
});
_0x5f498f=ig['domHandler']['getElementById']('#canvas');
_0xf1353a=ig['domHandler']['getOffsets'](_0x5f498f);
_0x5f498f=_0xf1353a['left'];
_0xf1353a=_0xf1353a['top'];
_0x58518a=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x33bc61 in this['dynamicClickableEntityDivs']){
_0x2086c9=ig['domHandler']['getElementById']('#'+_0x33bc61);
if(ig['ua']['mobile']){
var _0x370f39=this['dynamicClickableEntityDivs'][_0x33bc61]['entity_pos_x'],_0xff76af=this['dynamicClickableEntityDivs'][_0x33bc61]['entity_pos_y'],_0x4fa999=this['dynamicClickableEntityDivs'][_0x33bc61]['width'],_0x2cbd2f=this['dynamicClickableEntityDivs'][_0x33bc61]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x370f39=Math['floor'](_0x5f498f+_0x370f39*this['scaleRatioMultiplier']['x'])+'px',_0xff76af=Math['floor'](_0xf1353a+_0xff76af*this['scaleRatioMultiplier']['y'])+'px',_0x4fa999=Math['floor'](_0x4fa999*this['scaleRatioMultiplier']['x'])+'px',_0x2cbd2f=Math['floor'](_0x2cbd2f*this['scaleRatioMultiplier']['y'])+'px'):(_0x370f39=Math['floor'](_0x370f39*this['sizeRatio']['x'])+'px',_0xff76af=Math['floor'](_0xff76af*this['sizeRatio']['y'])+'px',_0x4fa999=Math['floor'](_0x4fa999*this['sizeRatio']['x'])+'px',_0x2cbd2f=Math['floor'](_0x2cbd2f*this['sizeRatio']['y'])+'px');

}else _0x370f39=this['dynamicClickableEntityDivs'][_0x33bc61]['entity_pos_x'],_0xff76af=this['dynamicClickableEntityDivs'][_0x33bc61]['entity_pos_y'],_0x4fa999=this['dynamicClickableEntityDivs'][_0x33bc61]['width'],_0x2cbd2f=this['dynamicClickableEntityDivs'][_0x33bc61]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x370f39=Math['floor'](_0x370f39*this['sizeRatio']['x'])+'px',_0xff76af=Math['floor'](_0xff76af*this['sizeRatio']['y'])+'px',_0x4fa999=Math['floor'](_0x4fa999*this['sizeRatio']['x'])+'px',_0x2cbd2f=Math['floor'](_0x2cbd2f*this['sizeRatio']['y'])+'px'):(_0x370f39=Math['floor'](_0x5f498f+_0x370f39*this['scaleRatioMultiplier']['x'])+'px',_0xff76af=Math['floor'](_0xf1353a+_0xff76af*this['scaleRatioMultiplier']['y'])+'px',_0x4fa999=Math['floor'](_0x4fa999*this['scaleRatioMultiplier']['x'])+'px',_0x2cbd2f=Math['floor'](_0x2cbd2f*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x2086c9,{
'float':'left','position':'absolute','left':_0x370f39,'top':_0xff76af,'width':_0x4fa999,'height':_0x2cbd2f,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x33bc61]['font-size']&&ig['domHandler']['css'](_0x2086c9,{
'font-size':this['dynamicClickableEntityDivs'][_0x33bc61]['font-size']*_0x58518a+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x426fc2=!0x1,_0x426fc2=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0xd36327=this['domHandler']['getElementById']('#orientate'),_0x23cc55=this['domHandler']['getElementById']('#game');
_0x426fc2?(this['domHandler']['show'](_0xd36327),this['domHandler']['hide'](_0x23cc55),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x23cc55),this['domHandler']['hide'](_0xd36327),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x3361e9 in this['adsToResize']){
var _0x18354b=ig['domHandler']['getElementById']('#'+_0x3361e9),_0x226b85=ig['domHandler']['getElementById']('#'+_0x3361e9+'-Box'),_0xc212b8=(window['innerWidth']-this['adsToResize'][_0x3361e9]['box-width'])/0x2+'px',_0x2618fb=(window['innerHeight']-this['adsToResize'][_0x3361e9]['box-height'])/0x2+'px';
_0x18354b&&ig['domHandler']['css'](_0x18354b,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x226b85&&ig['domHandler']['css'](_0x226b85,{
'left':_0xc212b8,'top':_0x2618fb
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x59f2be){
_0x59f2be['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x5370ce){
_0x5370ce['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x522178){
_0x522178['preventDefault']();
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
document['ontouchmove']=function(_0x4edad3){
window['scrollTo'](0x0,0x1);
_0x4edad3['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x2fe1cc=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x4ac312='ontouchstart'in document['documentElement'];
if(_0x2fe1cc&&_0x4ac312){
var _0x3f40b6=_0x2fe1cc=!0x1,_0x42b1ac=0x0,_0x522a5f=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x2fe1cc=!0x0);

}catch(_0x4ab1f3){

}try{
if(_0x2fe1cc)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x54941d){

}_0x2fe1cc=document['head']||document['body'];
_0x4ac312=document['createElement']('style');
_0x4ac312['type']='text/css';
_0x4ac312['styleSheet']?_0x4ac312['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x4ac312['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x2fe1cc['appendChild'](_0x4ac312);
try{
addEventListener('test',null,{
get 'passive'(){
_0x3f40b6=!0x0;

}
});

}catch(_0x585551){

}document['addEventListener']('touchstart',function(_0x5f4702){
0x1===_0x5f4702['touches']['length']&&(_0x42b1ac=_0x5f4702['touches'][0x0]['clientY'],_0x522a5f=0x0===window['pageYOffset']);

},!!_0x3f40b6&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x28945d){
var _0x13407f;
if(_0x13407f=_0x522a5f){
_0x522a5f=!0x1;
_0x13407f=_0x28945d['touches'][0x0]['clientY'];
var _0x13d986=_0x13407f-_0x42b1ac;
_0x13407f=(_0x42b1ac=_0x13407f,0x0<_0x13d986);

}if(_0x13407f)return _0x28945d['preventDefault']();

},!!_0x3f40b6&&{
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
},'run':function(_0x4c8f2e,_0x29c60f){
if(this['apiAvailable'][_0x4c8f2e])this['apiAvailable'][_0x4c8f2e](_0x29c60f);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x50ad92){
this['debug']&&console['log']('play\x20sound\x20',_0x50ad92);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x34e887){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x34e887?this['stayMuteFlag']=!0x0:_0x34e887&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x568f22){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x568f22?this['stayMuteFlag']=!0x1:_0x568f22&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x334fbc,_0x275bbd){
this['parent'](_0x334fbc,_0x275bbd);
for(var _0x468722 in _0x334fbc)this['soundList'][_0x468722]=_0x468722,ig['music']['add'](_0x334fbc[_0x468722]['path']+'.*',_0x468722);
_0x275bbd&&_0x275bbd['loop']&&(ig['music']['loop']=_0x275bbd['loop']);

},'play':function(_0x372ce8){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x372ce8?ig['music']['play'](_0x372ce8):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x281b02){
console['log']('impactmusic:',_0x281b02);
ig['music']['volume']=0x0>_0x281b02?0x0:isNaN(_0x281b02)?0x1:0x1<_0x281b02?0x1:_0x281b02;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x459ad3){
this['parent'](_0x459ad3);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x254d7c){
this['parent'](_0x254d7c);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x26ff1c,_0x20fa63){
this['parent'](_0x26ff1c,_0x20fa63);
for(var _0x432a19 in _0x26ff1c){
var _0x10785d=new ig['Sound'](_0x26ff1c[_0x432a19]['path']+'.*');
this['soundList'][_0x432a19]=_0x10785d;

}
},'play':function(_0x1db474){
this['stayMuteFlag']||('object'===typeof _0x1db474?(console['log'](_0x1db474+'\x20exists'),_0x1db474['play']()):'string'===typeof _0x1db474&&this['soundList'][_0x1db474]['play']());

},'stop':function(_0x36efeb){
this['parent'](_0x36efeb);
_0x36efeb['stop']();

},'volume':function(_0x2cd3e5){
ig['soundManager']['volume']=0x0>_0x2cd3e5?0x0:isNaN(_0x2cd3e5)?0x1:0x1<_0x2cd3e5?0x1:_0x2cd3e5;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x345959){
this['parent'](_0x345959);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x450c56){
this['parent'](_0x450c56);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x3ce720,_0x347a84){
this['parent'](_0x3ce720,_0x347a84);
for(var _0x1174b7 in _0x3ce720){
var _0x5be269=_0x3ce720[_0x1174b7]['path'],_0x5be269=new Howl({
'src':[_0x5be269+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5be269+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x1174b7]=_0x5be269;

}
},'play':function(_0x4ed6ce){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x4ed6ce?_0x4ed6ce['play']():'string'===typeof _0x4ed6ce&&this['soundList'][_0x4ed6ce]['play']());

},'stop':function(_0x2dfcdf){
this['parent'](_0x2dfcdf);
'object'===typeof _0x2dfcdf?_0x2dfcdf['stop']():'string'===typeof _0x2dfcdf&&this['soundList'][_0x2dfcdf]['stop']();

},'volume':function(_0x463ccc){
for(var _0x12ec6e in this['soundList']){
if(0x0>_0x463ccc){
this['soundList'][_0x12ec6e]['volume'](0x0);
break;

}isNaN(_0x463ccc)?this['soundList'][_0x12ec6e]['volume'](0x1):0x1<_0x463ccc?this['soundList'][_0x12ec6e]['volume'](0x1):this['soundList'][_0x12ec6e]['volume'](_0x463ccc);

}
},'getVolume':function(){
for(var _0x8cb5b3 in this['soundList'])return this['soundList'][_0x8cb5b3]['volume']();

},'mute':function(_0x294c24){
this['parent'](_0x294c24);
Howler['mute'](!0x0);

},'unmute':function(_0x43faf8){
this['parent'](_0x43faf8);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x412fea,_0xb93bbb){
this['parent'](_0x412fea,_0xb93bbb);
for(var _0x44d6cf in _0x412fea){
var _0x2d1240=_0x412fea[_0x44d6cf]['path'],_0x2d1240=new Howl({
'src':[_0x2d1240+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x2d1240+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x44d6cf]=_0x2d1240;

}
},'play':function(_0x5ec9bf){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x5ec9bf)this['bgmPlaying']=!0x0,_0x5ec9bf['play']();
else if('string'===typeof _0x5ec9bf)this['bgmPlaying']=!0x0,this['soundList'][_0x5ec9bf]['play']();
else for(var _0x534db9 in this['soundList']){
this['soundList'][_0x534db9]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x363c69){
this['parent'](_0x363c69);
if(this['bgmPlaying']){
for(var _0x59a612 in this['soundList'])this['soundList'][_0x59a612]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x43675d){
console['log']('howler',_0x43675d);
for(var _0x129844 in this['soundList']){
if(0x0>_0x43675d){
this['soundList'][_0x129844]['volume'](0x0);
break;

}isNaN(_0x43675d)?this['soundList'][_0x129844]['volume'](0x1):0x1<_0x43675d?this['soundList'][_0x129844]['volume'](0x1):this['soundList'][_0x129844]['volume'](_0x43675d);

}
},'getVolume':function(){
for(var _0x3f73ef in this['soundList'])return this['soundList'][_0x3f73ef]['volume']();

},'mute':function(_0x5dd339){
this['parent'](_0x5dd339);
Howler['mute'](!0x0);

},'unmute':function(_0x4031ac){
this['parent'](_0x4031ac);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x350c64,_0x27637c){
this['parent'](_0x350c64,_0x27637c);
for(var _0x4ed7fb in _0x350c64){
this['soundList'][_0x4ed7fb]=_0x4ed7fb;
var _0x4d1764=_0x350c64[_0x4ed7fb]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x4d1764+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x4d1764+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x350c64[_0x4ed7fb]['startMp3'],'end':_0x350c64[_0x4ed7fb]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x28796b){
console['log']('jukebox:',_0x28796b);
0x0>=_0x28796b?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x28796b)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x28796b?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x28796b);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x5bb46a){
this['parent'](_0x5bb46a);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x4c42e6){
this['parent'](_0x4c42e6);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x3be64f){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x39519f){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x427cfc){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x3be64f));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x3be64f,this['initWebAudio'](_0x3be64f));

},'initWebAudio':function(_0x17f542){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x20dbd8='start',_0x26dfcd='stop',_0x13e8ed=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x13e8ed['start']&&(_0x20dbd8='noteOn');
this['webaudio']['compatibility']['start']=_0x20dbd8;
'function'!==typeof _0x13e8ed['stop']&&(_0x26dfcd='noteOff');
this['webaudio']['compatibility']['stop']=_0x26dfcd;
for(var _0x49929a in _0x17f542){
this['soundList'][_0x49929a]=_0x49929a;
var _0x26dfcd=_0x17f542[_0x49929a]['path'],_0x20dbd8=_0x26dfcd+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x43b7f6=_0x26dfcd+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x43b7f6=_0x20dbd8):(_0x26dfcd=navigator['userAgent']['toLowerCase'](),-0x1!=_0x26dfcd['indexOf']('safari')&&-0x1>=_0x26dfcd['indexOf']('chrome')&&(_0x43b7f6=_0x20dbd8),_0x26dfcd['indexOf']('win64')&&(_0x43b7f6=_0x20dbd8));
var _0x172e79=new XMLHttpRequest();
_0x172e79['open']('GET',_0x43b7f6,!0x0);
_0x172e79['responseType']='arraybuffer';
_0x172e79['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x172e79['response'],function(_0x41d088){
this['webaudio']['buffer']=_0x41d088;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x43b7f6+'\x22.');

});

}['bind'](this);
_0x172e79['send']();
if(0x4==_0x172e79['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x55256a){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x17f542));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x44cf00=function(){
var _0x157d6a=webaudio['context'],_0x565481=_0x157d6a['createBuffer'](0x1,0x1,0x5622),_0x4a33c3=_0x157d6a['createBufferSource']();
_0x4a33c3['buffer']=_0x565481;
_0x4a33c3['connect'](_0x157d6a['destination']);
'undefined'===typeof _0x4a33c3['start']?_0x4a33c3['noteOn'](0x0):_0x4a33c3['start'](0x0);
setTimeout(function(){
(_0x4a33c3['playbackState']===_0x4a33c3['PLAYING_STATE']||_0x4a33c3['playbackState']===_0x4a33c3['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x44cf00,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x44cf00,!0x1);

}
},'initHTML5Audio':function(_0x14cb1a){
if(this['useHTML5Audio']&&this['audio']){
var _0x1261da=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x1261da['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x1261da['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x1261da['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x1261da['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x1261da['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x1261da['canPlayType']('audio/x-m4a;
')||_0x1261da['canPlayType']('audio/m4a;
')||_0x1261da['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x1261da['canPlayType']('audio/x-mp4;
')||_0x1261da['canPlayType']('audio/mp4;
')||_0x1261da['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x1261da['canPlayType']('audio/webm;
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
for(var _0x34b566 in _0x14cb1a){
this['soundList'][_0x34b566]=_0x34b566;
var _0x38da64=_0x14cb1a[_0x34b566]['path'],_0x1261da=_0x38da64+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x38da64=_0x38da64+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x4b278c=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x4b278c=_0x1261da:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x4b278c=_0x38da64);
if(_0x4b278c){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x4b278c=_0x38da64):(_0x14cb1a=navigator['userAgent']['toLowerCase'](),-0x1!=_0x14cb1a['indexOf']('safari')&&-0x1>=_0x14cb1a['indexOf']('chrome')&&(_0x4b278c=_0x38da64));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x4b278c;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x4b278c;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x1ec9d7=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x1ec9d7,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x1ec9d7,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x4e5b31,_0x4001a1){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x4001a1&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x882c20='start',_0x66a015='stop',_0x3c7831=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x3c7831['start']&&(_0x882c20='noteOn');
this['webaudio']['compatibility']['start']=_0x882c20;
'function'!==typeof _0x3c7831['stop']&&(_0x66a015='noteOff');
this['webaudio']['compatibility']['stop']=_0x66a015;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0xe2daf3){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x4e5b31||isNaN(_0x4e5b31))_0x4e5b31=0x0,this['pausedTime']&&(_0x4e5b31=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x4e5b31,this['webaudio']['buffer']['duration']-_0x4e5b31),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x4e5b31));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x4e5b31);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x55cac2=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x4e5b31)&&(_0x4e5b31=0x0,this['pausedTime']&&(_0x4e5b31=this['pausedTime'])),_0x882c20=this['_duration']-_0x4e5b31,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x2a69a2=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x2a69a2;

}this['play']();

}['bind'](this),0x3e8*_0x882c20+this['playDelay']),0x4===_0x55cac2['readyState']||!_0x55cac2['readyState']&&navigator['isCocoonJS'])_0x55cac2['readyState']=0x4,_0x55cac2['currentTime']=_0x4e5b31,_0x55cac2['muted']=this['muteFlag']||_0x55cac2['muted'],_0x55cac2['volume']=this['_volume'],setTimeout(function(){
_0x55cac2['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x9e7689=function(){
typeof('function'==this['play'])&&(this['play'](),_0x55cac2['removeEventListener']('canplaythrough',_0x9e7689,!0x1));

}['bind'](this);
_0x55cac2['addEventListener']('canplaythrough',_0x9e7689,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x5b5e13=this['audio'];
0x4==_0x5b5e13['readyState']&&(this['pausedTime']=_0x5b5e13['currentTime'],_0x5b5e13['currentTime']=0x0,_0x5b5e13['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x569742){
if(isNaN(_0x569742)||null==_0x569742)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x569742,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x506a41){
this['parent'](_0x506a41);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x369e99){
this['parent'](_0x369e99);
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
},'btnClickSound':{
'path':'media/audio/game/click'
},'gmpCorrectSound':{
'path':'media/audio/game/correct'
},'gmpInCorrectSound':{
'path':'media/audio/game/incorrect'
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
ig['ua']['mobile']?(this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new JukeboxPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}))):(this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new ImpactMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
})));
this['sfxPlayer']=new HowlerPlayer(this['soundInfo']['sfx']);

},'unlockWebAudio':function(){
Howler&&(Howler['ctx']&&'running'!==Howler['ctx']['state']&&Howler['ctx']['resume'](),Howler['_audioUnlocked']||'function'===typeof Howler['_unlockAudio']&&Howler['_unlockAudio']());
ig&&ig['webaudio_ctx']&&ig['webaudio_ctx']['state']&&'running'!==ig['webaudio_ctx']['state']&&ig['webaudio_ctx']['resume']();
this['bgmPlayer']['webaudio']&&this['bgmPlayer']['webaudio']['context']&&this['bgmPlayer']['webaudio']['context']['state']&&'running'!==this['bgmPlayer']['webaudio']['context']['state']&&this['bgmPlayer']['webaudio']['context']['resume']();

},'checkBGM':function(){
return this['bgmPlayer']['stayMuteFlag'];

},'checkSFX':function(){
return this['sfxPlayer']['stayMuteFlag'];

},'muteSFX':function(_0x4919bb){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x4919bb);

},'muteBGM':function(_0x2aced9){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x2aced9);

},'unmuteSFX':function(_0x20a533){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x20a533);

},'unmuteBGM':function(_0x449905){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x449905);

},'muteAll':function(_0xc28037){
this['muteSFX'](_0xc28037);
this['muteBGM'](_0xc28037);

},'unmuteAll':function(_0x1c2c17){
this['unlockWebAudio']();
this['unmuteSFX'](_0x1c2c17);
this['unmuteBGM'](_0x1c2c17);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x2544a7;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x291d23=this['bgmPlayer']['jukeboxPlayer'];
if(_0x291d23){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x2544a7=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0xa1578e=0.1;
ig['ua']['mobile']&&(_0xa1578e=0.115,ig['ua']['android']&&(_0xa1578e=0.45,_0x2544a7&&(_0xa1578e=0.3)));
_0x291d23['settings']['spritemap']['music']&&(_0x2544a7=_0x291d23['settings']['spritemap']['music']['end']-_0xa1578e,_0x291d23['getCurrentTime']()>=_0x2544a7&&(_0x2544a7=_0x291d23['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x291d23['play'](_0x2544a7,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0xa1578e)):_0x291d23['setCurrentTime'](_0x2544a7)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x2544a7=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0xa1578e=0.1,ig['ua']['mobile']&&(_0xa1578e=0.115,ig['ua']['android']&&(_0xa1578e=0.45,_0x2544a7&&(_0xa1578e=0.3))),_0x291d23=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x291d23=0.05),ig['music']['currentTrack']&&(_0x2544a7=ig['music']['currentTrack']['duration']-_0xa1578e,ig['music']['currentTrack']['currentTime']>=_0x2544a7&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x291d23,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0xa1578e)):ig['music']['currentTrack']['currentTime']=_0x291d23)));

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
var _0x19ca0b=null;
this['browserPrefixes']['forEach'](function(_0x2b479e){
if(this['getHiddenPropertyName'](_0x2b479e)in document)return _0x19ca0b=_0x2b479e;

}['bind'](this));
return _0x19ca0b;

},'getHiddenPropertyName':function(_0x28afe5){
return _0x28afe5?_0x28afe5+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x5e3731){
return(_0x5e3731?_0x5e3731:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x99e6c8){
return _0x99e6c8?_0x99e6c8+'VisibilityState':'visibilityState';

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

},'focus':function(_0x10436d){
window['focus']&&_0x10436d&&window['focus']();

},'handleDelayedEvent':function(_0x15efda){
if(!this['hasView']()||'pause'===_0x15efda['type']||'pageHide'===_0x15efda['type']||'blur'===_0x15efda['type']||'focusout'===_0x15efda['type']){
if('blur'===_0x15efda['type']||'focusout'===_0x15efda['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x15efda);

}if('focus'===_0x15efda['type']||'focusin'===_0x15efda['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x15efda);

},'startDelayedEventHandler':function(_0x32c496){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0xdb14be){
this['handleDelayedEvent'](_0xdb14be);

}['bind'](this,_0x32c496),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x32c496):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x1556c1){
this['handleDelayedEvent'](_0x1556c1);

}['bind'](this,_0x32c496),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x32c496):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x37af97){
this['handleDelayedEvent'](_0x37af97);

}['bind'](this,_0x32c496),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x32c496);

},'onChange':function(_0x1538ad){
this['startDelayedEventHandler'](_0x1538ad);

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

},'isSet':function(_0x213bcf){
return null!==this['get'](_0x213bcf);

},'initUnset':function(_0x5270be,_0xe9fac0){
null===this['get'](_0x5270be)&&this['set'](_0x5270be,_0xe9fac0);

},'get':function(_0x5a3b2f){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x5a3b2f));

}catch(_0x535620){
return window['localStorage']['getItem'](_0x5a3b2f);

}
},'getInt':function(_0x51be31){
return~~this['get'](_0x51be31);

},'getFloat':function(_0x32adca){
return parseFloat(this['get'](_0x32adca));

},'getBool':function(_0x4d9338){
return!!this['get'](_0x4d9338);

},'key':function(_0x40a62b){
return this['isCapable']()?window['localStorage']['key'](_0x40a62b):null;

},'set':function(_0x100a2f,_0x4a0b84){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x100a2f,JSON['stringify'](_0x4a0b84));

}catch(_0x412bcc){
console['log'](_0x412bcc);

}
},'setHighest':function(_0x47c617,_0x1220ac){
_0x1220ac>this['getFloat'](_0x47c617)&&this['set'](_0x47c617,_0x1220ac);

},'remove':function(_0x5cf409){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x5cf409);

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
for(var _0x5df9f6 in this['bindings']){
this[_0x5df9f6]=_0x5df9f6;
for(var _0x5d652c=0x0;
_0x5d652c<this['bindings'][_0x5df9f6]['length'];
_0x5d652c++)ig['input']['bind'](this['bindings'][_0x5df9f6][_0x5d652c],_0x5df9f6);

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
for(var _0x232787 in this['bindings']){
this[_0x232787]=_0x232787;
for(var _0x2549e3=0x0;
_0x2549e3<this['bindings'][_0x232787]['length'];
_0x2549e3++)ig['input']['bind'](this['bindings'][_0x232787][_0x2549e3],_0x232787);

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
var _0x1afde6=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x1afde6&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x1afde6;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x5ea866){
return'object'==typeof _0x5ea866?_0x5ea866['pressed']:0x1==_0x5ea866;

},'buttonDown':function(_0x12c513){
if(_0x12c513=this['bindings'][_0x12c513])this['states'][_0x12c513]=!0x0,this['downLocks'][_0x12c513]||(this['presses'][_0x12c513]=!0x0,this['downLocks'][_0x12c513]=!0x0);

},'buttonUp':function(_0x2f64fd){
if((_0x2f64fd=this['bindings'][_0x2f64fd])&&this['downLocks'][_0x2f64fd]&&!this['upLocks'][_0x2f64fd])this['states'][_0x2f64fd]=!0x1,this['releases'][_0x2f64fd]=!0x0,this['upLocks'][_0x2f64fd]=!0x0;

},'clearPressed':function(){
for(var _0x37195a in this['releases'])this['states'][_0x37195a]=!0x1,this['downLocks'][_0x37195a]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x235b7b,_0x18c5cf){
this['bindings'][_0x235b7b]=_0x18c5cf;

},'unbind':function(_0x2fa1b3){
this['releases'][this['bindings'][_0x2fa1b3]]=!0x0;
this['bindings'][_0x2fa1b3]=null;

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

},'state':function(_0x3c6c1e){
return this['states'][_0x3c6c1e];

},'pressed':function(_0x3eaea2){
return this['presses'][_0x3eaea2];

},'released':function(_0x4b502e){
return this['releases'][_0x4b502e];

},'clamp':function(_0x29170b,_0x3d3619,_0x2ff172){
return _0x29170b<_0x3d3619?_0x3d3619:_0x29170b>_0x2ff172?_0x2ff172:_0x29170b;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x5b4c77 in this['bindings']){
for(var _0x391f55=!0x1,_0x8069b3=0x0;
_0x8069b3<this['list']['length'];
_0x8069b3++){
var _0x5e1d46=this['list'][_0x8069b3];
if(_0x5e1d46&&_0x5e1d46['buttons']&&this['buttonPressed'](_0x5e1d46['buttons'][_0x5b4c77])){
_0x391f55=!0x0;
break;

}
}_0x391f55?this['buttonDown'](_0x5b4c77):this['buttonUp'](_0x5b4c77);

}for(_0x8069b3=0x0;
_0x8069b3<this['list']['length'];
_0x8069b3++)if((_0x5e1d46=this['list'][_0x8069b3])&&_0x5e1d46['axes']){
_0x5b4c77=_0x5e1d46['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x391f55=_0x5e1d46['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x5b0f2b=_0x5e1d46['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x5e1d46=_0x5e1d46['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x5b4c77)?0x0:_0x5b4c77;
this['leftStick']['y']+=isNaN(_0x391f55)?0x0:_0x391f55;
this['rightStick']['x']+=isNaN(_0x5b0f2b)?0x0:_0x5b0f2b;
this['rightStick']['y']+=isNaN(_0x5e1d46)?0x0:_0x5e1d46;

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
for(var _0x5e1efc in this['bindings'])for(var _0x2851b6=0x0;
_0x2851b6<this['bindings'][_0x5e1efc]['length'];
_0x2851b6++)ig['gamepadInput']['bind'](this['bindings'][_0x5e1efc][_0x2851b6],_0x5e1efc);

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
for(var _0x57db5b=[],_0x434ccd=0x0;
_0x434ccd<ig['multitouchInput']['touches']['length'];
_0x434ccd++){
var _0x2ae431=ig['multitouchInput']['touches'][_0x434ccd];
_0x57db5b['push']({
'x':_0x2ae431['x'],'y':_0x2ae431['y']
});

}return _0x57db5b;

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

},'touchmove':function(_0x51856c){
if(ig['ua']['touchDevice']){
var _0x1c8f78=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3d5830=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1c8f78=ig['system']['scale']*(_0x1c8f78/ ig['system']['realWidth']),_0x3d5830=ig['system']['scale']*(_0x3d5830/ ig['system']['realHeight']);
if(_0x51856c['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x51856c['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x3ecc04={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3ecc04=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x37493c=0x0;
_0x37493c<_0x51856c['touches']['length'];
_0x37493c++){
var _0x35158f=_0x51856c['touches'][_0x37493c];
_0x35158f&&this['touches']['push']({
'x':(_0x35158f['clientX']-_0x3ecc04['left'])/_0x1c8f78,'y':(_0x35158f['clientY']-_0x3ecc04['top'])/_0x3d5830
});

}
}else this['windowMove'](_0x51856c);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x292ed1){

}
},'touchdown':function(_0x41970d){
var _0x573c82=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x43adf0=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x573c82=ig['system']['scale']*(_0x573c82/ ig['system']['realWidth']),_0x43adf0=ig['system']['scale']*(_0x43adf0/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x41970d);
else if(ig['ua']['touchDevice']&&_0x41970d['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x41970d['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x453b29={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x453b29=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1891e1=0x0;
_0x1891e1<_0x41970d['touches']['length'];
_0x1891e1++){
var _0x947fbf=_0x41970d['touches'][_0x1891e1];
_0x947fbf&&this['touches']['push']({
'x':(_0x947fbf['clientX']-_0x453b29['left'])/_0x573c82,'y':(_0x947fbf['clientY']-_0x453b29['top'])/_0x43adf0
});

}
}
},'touchup':function(_0x3dfbf7){
var _0x454608=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x454608=ig['system']['scale']*(_0x454608/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x3dfbf7);
else{
this['lastEventUp']=_0x3dfbf7;
var _0x119df8={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x119df8=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x3dfbf7=(_0x3dfbf7['changedTouches'][0x0]['clientX']-_0x119df8['left'])/_0x454608;
for(_0x454608=0x0;
_0x454608<this['touches']['length'];
_0x454608++)this['touches'][_0x454608]['x']>=_0x3dfbf7-0x28&&this['touches'][_0x454608]['x']<=_0x3dfbf7+0x28&&this['touches']['splice'](_0x454608,0x1);

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x432206){

}
},'windowKeyDown':function(_0x1cdecc){
var _0x298ec7=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xa4244f=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x298ec7=ig['system']['scale']*(_0x298ec7/ ig['system']['realWidth']),_0xa4244f=ig['system']['scale']*(_0xa4244f/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x5d1c13={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5d1c13=ig['system']['canvas']['getBoundingClientRect']());
_0x1cdecc=_0x1cdecc['changedTouches']?_0x1cdecc['changedTouches']:[_0x1cdecc];
for(var _0x33804b=0x0;
_0x33804b<_0x1cdecc['length'];
++_0x33804b){
for(var _0x4c2974=_0x1cdecc[_0x33804b],_0x185278='undefined'!=typeof _0x4c2974['identifier']?_0x4c2974['identifier']:'undefined'!=typeof _0x4c2974['pointerId']?_0x4c2974['pointerId']:0x1,_0x36f3f6=(_0x4c2974['clientX']-_0x5d1c13['left'])/_0x298ec7,_0x4c2974=(_0x4c2974['clientY']-_0x5d1c13['top'])/_0xa4244f,_0xc257ff=0x0;
_0xc257ff<this['touches']['length'];
++_0xc257ff)this['touches'][_0xc257ff]['identifier']==_0x185278&&this['touches']['splice'](_0xc257ff,0x1);
this['touches']['push']({
'x':_0x36f3f6,'y':_0x4c2974,'identifier':_0x185278
});

}for(_0x298ec7=0x0;
_0x298ec7<this['touches']['length'];
_0x298ec7++);

}
},'windowKeyUp':function(_0x36e197){
_0x36e197='undefined'!=typeof _0x36e197['identifier']?_0x36e197['identifier']:'undefined'!=typeof _0x36e197['pointerId']?_0x36e197['pointerId']:0x1;
for(var _0x276102=0x0;
_0x276102<this['touches']['length'];
++_0x276102)this['touches'][_0x276102]['identifier']==_0x36e197&&this['touches']['splice'](_0x276102,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5722e6){

}
},'windowMove':function(_0x3ebea6){
var _0x4e313d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x49e36=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4e313d=ig['system']['scale']*(_0x4e313d/ ig['system']['realWidth']),_0x49e36=ig['system']['scale']*(_0x49e36/ ig['system']['realHeight']),_0x273738={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x273738=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x2396c6='undefined'!=typeof _0x3ebea6['identifier']?_0x3ebea6['identifier']:'undefined'!=typeof _0x3ebea6['pointerId']?_0x3ebea6['pointerId']:0x1,_0x4b349d=0x0;
_0x4b349d<this['touches']['length'];
++_0x4b349d)if(this['touches'][_0x4b349d]['identifier']==_0x2396c6){
var _0x3e0cce=(_0x3ebea6['clientY']-_0x273738['top'])/_0x49e36;
this['touches'][_0x4b349d]['x']=(_0x3ebea6['clientX']-_0x273738['left'])/_0x4e313d;
this['touches'][_0x4b349d]['y']=_0x3e0cce;

}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x187606){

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

},'initUnset':function(_0x157817,_0x41f8a0){
null===this['get'](_0x157817)&&this['set'](_0x157817,_0x41f8a0);

},'set':function(_0x17f225,_0x31a4c5){
this['tempData'][_0x17f225]=JSON['stringify'](_0x31a4c5);

},'setHighest':function(_0x18cf00,_0x331125){
_0x331125>this['getFloat'](_0x18cf00)&&this['set'](_0x18cf00,_0x331125);

},'get':function(_0x2816f7){
return'undefined'==typeof this['tempData'][_0x2816f7]?null:JSON['parse'](this['tempData'][_0x2816f7]);

},'getInt':function(_0x1e6b72){
return~~this['get'](_0x1e6b72);

},'getFloat':function(_0x383597){
return parseFloat(this['get'](_0x383597));

},'getBool':function(_0x2c63eb){
return!!this['get'](_0x2c63eb);

},'isSet':function(_0x456193){
return null!==this['get'](_0x456193);

},'remove':function(_0x46db14){
delete this['tempData'][_0x46db14];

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

}catch(_0x456f4c){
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

},'press':function(_0x149244){
return ig['input']['pressed'](_0x149244)||this['gamepad']&&this['gamepad']['press'](_0x149244)?!0x0:!0x1;

},'held':function(_0x3b04d7){
return ig['input']['state'](_0x3b04d7)||this['gamepad']&&this['gamepad']['state'](_0x3b04d7)?!0x0:!0x1;

},'release':function(_0x8b881a){
return ig['input']['released'](_0x8b881a)||this['gamepad']&&this['gamepad']['released'](_0x8b881a)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x32a2a8,_0x5d0aeb,_0x2c8768,_0x251148,_0x1e8330){
return _0x32a2a8['x']>_0x5d0aeb+_0x251148||_0x32a2a8['x']<_0x5d0aeb||_0x32a2a8['y']>_0x2c8768+_0x1e8330||_0x32a2a8['y']<_0x2c8768?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x5b01d8){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x5cdd9b){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x5cdd9b);

},'storageGet':function(_0x10e8fe){
return!this['localStorageSupport']?null:this['storage']['get'](_0x10e8fe);

},'storageSet':function(_0x4bfe7a,_0x2c81df){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x4bfe7a,_0x2c81df);

},'assert':function(_0x56a123,_0x2d7c44,_0xe0e999){
if(_0x2d7c44!==_0xe0e999)throw'actualValue:'+_0x2d7c44+'\x20not\x20equal\x20to\x20testValue:'+_0xe0e999+'\x20at\x20'+_0x56a123;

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
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

};
ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

};
ig['Game']['prototype']['loadAll']=function(){
var _0x4bca28=this['storage']['get'](this['storageName']);
if(null===_0x4bca28||'undefined'===typeof _0x4bca28)_0x4bca28=this['initData']();
for(var _0x1e2516 in _0x4bca28)this['sessionData'][_0x1e2516]=_0x4bca28[_0x1e2516];
this['storage']['set'](this['storageName'],_0x4bca28);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x32c1c8=this['storage']['get'](this['storageName']),_0x47ce5a;
for(_0x47ce5a in _0x32c1c8)_0x32c1c8[_0x47ce5a]=this['sessionData'][_0x47ce5a];
this['storage']['set'](this['storageName'],_0x32c1c8);

};
ig['Game']['prototype']['load']=function(_0x301d5b){
return this['storage']['get'](this['storageName'])[_0x301d5b];

};
ig['Game']['prototype']['save']=function(_0x3e158c,_0x4360b0){
var _0x2b9e3b=this['storage']['get'](this['storageName']);
_0x2b9e3b[_0x3e158c]=_0x4360b0;
this['storage']['set'](this['storageName'],_0x2b9e3b);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bg':new ig['Image']('media/graphics/sprites/bg.png'),'imgTitle':new ig['Image']('media/graphics/sprites/logo.png'),'init':function(_0x114fb6,_0x169c7a){
this['parent'](_0x114fb6,_0x169c7a);
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0x17faab){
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
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x49d321){
console['log'](_0x49d321);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x17faab&&_0x17faab();

});

}
},'animate':function(){
ig['Timer']['step']();

},'createRoundRect':function(_0x66b28c,_0x5ea6a9,_0x3c9bbb,_0x4847a4,_0x16fa9b){
_0x3c9bbb<0x2*_0x16fa9b&&(_0x16fa9b=_0x3c9bbb/0x2);
_0x4847a4<0x2*_0x16fa9b&&(_0x16fa9b=_0x4847a4/0x2);
var _0x1cc2d5=ig['system']['context'];
_0x1cc2d5['beginPath']();
_0x1cc2d5['moveTo'](_0x66b28c+_0x16fa9b,_0x5ea6a9);
_0x1cc2d5['arcTo'](_0x66b28c+_0x3c9bbb,_0x5ea6a9,_0x66b28c+_0x3c9bbb,_0x5ea6a9+_0x4847a4,_0x16fa9b);
_0x1cc2d5['arcTo'](_0x66b28c+_0x3c9bbb,_0x5ea6a9+_0x4847a4,_0x66b28c,_0x5ea6a9+_0x4847a4,_0x16fa9b);
_0x1cc2d5['arcTo'](_0x66b28c,_0x5ea6a9+_0x4847a4,_0x66b28c,_0x5ea6a9,_0x16fa9b);
_0x1cc2d5['arcTo'](_0x66b28c,_0x5ea6a9,_0x66b28c+_0x3c9bbb,_0x5ea6a9,_0x16fa9b);
_0x1cc2d5['closePath']();
return _0x1cc2d5;

},'drawCheck':0x0,'draw':function(){
ig['system']['context']['font']='1px\x20montserrat';
ig['system']['context']['fillText']('montserrat',-0x64,-0x64);
ig['system']['context']['font']='1px\x20bertonroman';
ig['system']['context']['fillText']('bertonroman',-0x64,-0x64);
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop');
0x2>this['drawCheck']&&this['drawCheck']++;
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x202274=ig['system']['scale'],_0x2e6cdb,_0x2af123;
_0x2e6cdb=0.5*ig['system']['width']-214.5;
_0x2af123=0.67*ig['system']['height'];
gap=0x6;
this['bg']['draw'](0x0,0x0);
this['imgTitle']['draw'](0.5*ig['system']['width']-this['imgTitle']['width']/0x2,0.4*ig['system']['height']-this['imgTitle']['height']/0x2);
ig['system']['context']['strokeStyle']='#fff';
ig['system']['context']['lineWidth']=0x4;
ig['system']['context']['fillStyle']='#e49212';
var _0x87413a=this['_drawStatus'];
0.2>_0x87413a&&(_0x87413a=0.2);
this['createRoundRect'](_0x2e6cdb*_0x202274,_0x2af123*_0x202274,0x1ad*_0x202274*_0x87413a,0x43*_0x202274,0xa*_0x202274);
ig['system']['context']['fill']();
this['createRoundRect'](_0x2e6cdb*_0x202274,_0x2af123*_0x202274,0x1ad*_0x202274,0x43*_0x202274,0xa*_0x202274);
ig['system']['context']['stroke']();
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['font']='36px\x20bertonroman';
ig['system']['context']['textBaseline']='middle';
_0x2e6cdb=_STRINGS['Splash']['Loading'];
_0x87413a=ig['system']['width']/0x2-ig['system']['context']['measureText'](_0x2e6cdb)['width']/0x2;
ig['system']['context']['fillText'](_0x2e6cdb,_0x87413a,(_0x2af123+33.5+0x4)*_0x202274);
ig['system']['context']['font']='bold\x2034px\x20bertonroman';
ig['system']['context']['fillStyle']='#000000';

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x1e4bcb){
for(var _0x5082b5=0x0;
_0x5082b5<this['length'];
++_0x5082b5)if(this[_0x5082b5]===_0x1e4bcb)return _0x5082b5;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x6e7196=[],_0x52ab8d=0x0;
_0x52ab8d<this['tweens']['length'];
_0x52ab8d++)this['tweens'][_0x52ab8d]['update'](),this['tweens'][_0x52ab8d]['complete']||_0x6e7196['push'](this['tweens'][_0x52ab8d]);
this['tweens']=_0x6e7196;

}
};
ig['Entity']['prototype']['tween']=function(_0x38d873,_0x5a2348,_0x503466){
_0x38d873=new ig['Tween'](this,_0x38d873,_0x5a2348,_0x503466);
this['tweens']['push'](_0x38d873);
return _0x38d873;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x548fd7=0x0;
_0x548fd7<this['tweens']['length'];
_0x548fd7++)this['tweens'][_0x548fd7]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x5c1d5e=0x0;
_0x5c1d5e<this['tweens']['length'];
_0x5c1d5e++)this['tweens'][_0x5c1d5e]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x41ad0d){
for(var _0x2edb28=0x0;
_0x2edb28<this['tweens']['length'];
_0x2edb28++)this['tweens'][_0x2edb28]['stop'](_0x41ad0d);

};
ig['Tween']=function(_0x403489,_0x5a2d84,_0x916b1d,_0x4674de){
var _0x443bad={

},_0x3da823={

},_0x4e5830={

},_0x42356e=0x0,_0x70cda5=!0x1,_0x37b2c0=!0x1,_0x217495=!0x1;
this['duration']=_0x916b1d;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x4674de);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x32e854){
_0x217495=_0x32e854;

};
this['initEnd']=function(_0x146491,_0x4b7c43,_0x29d357){
if('object'!==typeof _0x4b7c43[_0x146491])_0x29d357[_0x146491]=_0x4b7c43[_0x146491];
else for(subprop in _0x4b7c43[_0x146491])_0x29d357[_0x146491]||(_0x29d357[_0x146491]={

}),this['initEnd'](subprop,_0x4b7c43[_0x146491],_0x29d357[_0x146491]);

};
this['initStart']=function(_0x115a74,_0x48efdb,_0x3749d2,_0x5c44ab){
if('object'!==typeof _0x3749d2[_0x115a74])'undefined'!==typeof _0x48efdb[_0x115a74]&&(_0x5c44ab[_0x115a74]=_0x3749d2[_0x115a74]);
else for(subprop in _0x3749d2[_0x115a74])_0x5c44ab[_0x115a74]||(_0x5c44ab[_0x115a74]={

}),'undefined'!==typeof _0x48efdb[_0x115a74]&&this['initStart'](subprop,_0x48efdb[_0x115a74],_0x3749d2[_0x115a74],_0x5c44ab[_0x115a74]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x42356e=0x0;
-0x1==_0x403489['tweens']['indexOf'](this)&&_0x403489['tweens']['push'](this);
_0x37b2c0=!0x0;
_0x70cda5=new ig['Timer']();
for(var _0x2bb8db in _0x5a2d84)this['initEnd'](_0x2bb8db,_0x5a2d84,_0x3da823);
for(_0x2bb8db in _0x3da823)this['initStart'](_0x2bb8db,_0x3da823,_0x403489,_0x443bad),this['initDelta'](_0x2bb8db,_0x4e5830,_0x403489,_0x3da823);

};
this['initDelta']=function(_0x2cce0f,_0xf6cc0c,_0x50eaec,_0x51510e){
if('object'!==typeof _0x51510e[_0x2cce0f])_0xf6cc0c[_0x2cce0f]=_0x51510e[_0x2cce0f]-_0x50eaec[_0x2cce0f];
else for(subprop in _0x51510e[_0x2cce0f])_0xf6cc0c[_0x2cce0f]||(_0xf6cc0c[_0x2cce0f]={

}),this['initDelta'](subprop,_0xf6cc0c[_0x2cce0f],_0x50eaec[_0x2cce0f],_0x51510e[_0x2cce0f]);

};
this['propUpdate']=function(_0x4df039,_0xdaf27,_0x14fade,_0x2620d6,_0x2c9be0){
if('object'!==typeof _0x14fade[_0x4df039])_0xdaf27[_0x4df039]='undefined'!=typeof _0x14fade[_0x4df039]?_0x14fade[_0x4df039]+_0x2620d6[_0x4df039]*_0x2c9be0:_0xdaf27[_0x4df039];
else for(subprop in _0x14fade[_0x4df039])this['propUpdate'](subprop,_0xdaf27[_0x4df039],_0x14fade[_0x4df039],_0x2620d6[_0x4df039],_0x2c9be0);

};
this['propSet']=function(_0x29c156,_0x1f5896,_0x5578de){
if('object'!==typeof _0x1f5896[_0x29c156])_0x5578de[_0x29c156]=_0x1f5896[_0x29c156];
else for(subprop in _0x1f5896[_0x29c156])_0x5578de[_0x29c156]||(_0x5578de[_0x29c156]={

}),this['propSet'](subprop,_0x1f5896[_0x29c156],_0x5578de[_0x29c156]);

};
this['update']=function(){
if(!_0x37b2c0)return!0x1;
if(this['delay']){
if(_0x70cda5['delta']()<this['delay'])return;
this['delay']=0x0;
_0x70cda5['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x11a951=(_0x70cda5['delta']()+_0x42356e)/this['duration'],_0x11a951=0x1<_0x11a951?0x1:_0x11a951,_0x7fd635=this['easing'](_0x11a951);
for(property in _0x4e5830)this['propUpdate'](property,_0x403489,_0x443bad,_0x4e5830,_0x7fd635);
if(0x1<=_0x11a951){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x217495&&_0x217495['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x443bad)this['propSet'](property,_0x443bad,_0x403489);
_0x42356e=0x0;
_0x70cda5['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x11a951={

};
_0x7fd635={

};
ig['merge'](_0x11a951,_0x3da823);
ig['merge'](_0x7fd635,_0x443bad);
ig['merge'](_0x443bad,_0x11a951);
ig['merge'](_0x3da823,_0x7fd635);
for(property in _0x3da823)this['initDelta'](property,_0x4e5830,_0x403489,_0x3da823);
_0x42356e=0x0;
_0x70cda5['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x70cda5&&_0x70cda5['delta']&&(_0x42356e+=_0x70cda5['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x70cda5&&_0x70cda5['reset']&&_0x70cda5['reset']();

};
this['stop']=function(_0x3e4883){
_0x3e4883&&(this['loop']=this['complete']=this['paused']=!0x1,_0x42356e+=_0x916b1d,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x4dfb2e){
return _0x4dfb2e;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x1e6a7f){
return _0x1e6a7f*_0x1e6a7f;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x24cbf3){
return-_0x24cbf3*(_0x24cbf3-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x4733a1){
return 0x1>(_0x4733a1*=0x2)?0.5*_0x4733a1*_0x4733a1:-0.5*(--_0x4733a1*(_0x4733a1-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x5a182a){
return _0x5a182a*_0x5a182a*_0x5a182a;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0xde0555){
return--_0xde0555*_0xde0555*_0xde0555+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x4cdf55){
return 0x1>(_0x4cdf55*=0x2)?0.5*_0x4cdf55*_0x4cdf55*_0x4cdf55:0.5*((_0x4cdf55-=0x2)*_0x4cdf55*_0x4cdf55+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x3370de){
return _0x3370de*_0x3370de*_0x3370de*_0x3370de;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x4222f1){
return-(--_0x4222f1*_0x4222f1*_0x4222f1*_0x4222f1-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x5907cd){
return 0x1>(_0x5907cd*=0x2)?0.5*_0x5907cd*_0x5907cd*_0x5907cd*_0x5907cd:-0.5*((_0x5907cd-=0x2)*_0x5907cd*_0x5907cd*_0x5907cd-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x189b14){
return _0x189b14*_0x189b14*_0x189b14*_0x189b14*_0x189b14;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x5a6382){
return(_0x5a6382-=0x1)*_0x5a6382*_0x5a6382*_0x5a6382*_0x5a6382+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x1b4b5a){
return 0x1>(_0x1b4b5a*=0x2)?0.5*_0x1b4b5a*_0x1b4b5a*_0x1b4b5a*_0x1b4b5a*_0x1b4b5a:0.5*((_0x1b4b5a-=0x2)*_0x1b4b5a*_0x1b4b5a*_0x1b4b5a*_0x1b4b5a+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x17d2ac){
return-Math['cos'](_0x17d2ac*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x33d9f0){
return Math['sin'](_0x33d9f0*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x48e5b3){
return-0.5*(Math['cos'](Math['PI']*_0x48e5b3)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x6128ef){
return 0x0==_0x6128ef?0x0:Math['pow'](0x2,0xa*(_0x6128ef-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x582985){
return 0x1==_0x582985?0x1:-Math['pow'](0x2,-0xa*_0x582985)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x4e090a){
return 0x0==_0x4e090a?0x0:0x1==_0x4e090a?0x1:0x1>(_0x4e090a*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x4e090a-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x4e090a-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x50c091){
return-(Math['sqrt'](0x1-_0x50c091*_0x50c091)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x5bc5aa){
return Math['sqrt'](0x1- --_0x5bc5aa*_0x5bc5aa);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x358edc){
return 0x1>(_0x358edc/=0.5)?-0.5*(Math['sqrt'](0x1-_0x358edc*_0x358edc)-0x1):0.5*(Math['sqrt'](0x1-(_0x358edc-=0x2)*_0x358edc)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x13d035){
var _0x21b5d5,_0x4ef05c=0.1,_0xccd2d6=0.4;
if(0x0==_0x13d035)return 0x0;
if(0x1==_0x13d035)return 0x1;
_0xccd2d6||(_0xccd2d6=0.3);
!_0x4ef05c||0x1>_0x4ef05c?(_0x4ef05c=0x1,_0x21b5d5=_0xccd2d6/0x4):_0x21b5d5=_0xccd2d6/(0x2*Math['PI'])*Math['asin'](0x1/_0x4ef05c);
return-(_0x4ef05c*Math['pow'](0x2,0xa*(_0x13d035-=0x1))*Math['sin'](0x2*(_0x13d035-_0x21b5d5)*Math['PI']/_0xccd2d6));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x53716c){
var _0x4abbf4,_0x44258d=0.1,_0x3a8178=0.4;
if(0x0==_0x53716c)return 0x0;
if(0x1==_0x53716c)return 0x1;
_0x3a8178||(_0x3a8178=0.3);
!_0x44258d||0x1>_0x44258d?(_0x44258d=0x1,_0x4abbf4=_0x3a8178/0x4):_0x4abbf4=_0x3a8178/(0x2*Math['PI'])*Math['asin'](0x1/_0x44258d);
return _0x44258d*Math['pow'](0x2,-0xa*_0x53716c)*Math['sin'](0x2*(_0x53716c-_0x4abbf4)*Math['PI']/_0x3a8178)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x114d4a){
var _0x157649,_0x38052d=0.1,_0x4033ea=0.4;
if(0x0==_0x114d4a)return 0x0;
if(0x1==_0x114d4a)return 0x1;
_0x4033ea||(_0x4033ea=0.3);
!_0x38052d||0x1>_0x38052d?(_0x38052d=0x1,_0x157649=_0x4033ea/0x4):_0x157649=_0x4033ea/(0x2*Math['PI'])*Math['asin'](0x1/_0x38052d);
return 0x1>(_0x114d4a*=0x2)?-0.5*_0x38052d*Math['pow'](0x2,0xa*(_0x114d4a-=0x1))*Math['sin'](0x2*(_0x114d4a-_0x157649)*Math['PI']/_0x4033ea):0.5*_0x38052d*Math['pow'](0x2,-0xa*(_0x114d4a-=0x1))*Math['sin'](0x2*(_0x114d4a-_0x157649)*Math['PI']/_0x4033ea)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x16874e){
return _0x16874e*_0x16874e*(2.70158*_0x16874e-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x30be1f){
return(_0x30be1f-=0x1)*_0x30be1f*(2.70158*_0x30be1f+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x35b7cd){
return 0x1>(_0x35b7cd*=0x2)?0.5*_0x35b7cd*_0x35b7cd*(3.5949095*_0x35b7cd-2.5949095):0.5*((_0x35b7cd-=0x2)*_0x35b7cd*(3.5949095*_0x35b7cd+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x10afc8){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x10afc8);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x49dae8){
return(_0x49dae8/=0x1)<0x1/2.75?7.5625*_0x49dae8*_0x49dae8:_0x49dae8<0x2/2.75?7.5625*(_0x49dae8-=1.5/2.75)*_0x49dae8+0.75:_0x49dae8<2.5/2.75?7.5625*(_0x49dae8-=2.25/2.75)*_0x49dae8+0.9375:7.5625*(_0x49dae8-=2.625/2.75)*_0x49dae8+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x4a1c64){
return 0.5>_0x4a1c64?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x4a1c64):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x4a1c64-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x1cd494,_0x47df06){
var _0x224b16=_0x1cd494['length']-0x1,_0x106edb=_0x224b16*_0x47df06,_0x19a5ff=Math['floor'](_0x106edb),_0x48d089=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x47df06?_0x48d089(_0x1cd494[0x0],_0x1cd494[0x1],_0x106edb):0x1<_0x47df06?_0x48d089(_0x1cd494[_0x224b16],_0x1cd494[_0x224b16-0x1],_0x224b16-_0x106edb):_0x48d089(_0x1cd494[_0x19a5ff],_0x1cd494[_0x19a5ff+0x1>_0x224b16?_0x224b16:_0x19a5ff+0x1],_0x106edb-_0x19a5ff);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x30efbb){
this['standing']=!0x1;
_0x30efbb['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x30efbb['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x30efbb['collision']['slope']){
var _0x1aea88=_0x30efbb['collision']['slope'];
if(0x0<this['bounciness']){
var _0x4e27b2=this['vel']['x']*_0x1aea88['nx']+this['vel']['y']*_0x1aea88['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x1aea88['nx']*_0x4e27b2)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x1aea88['ny']*_0x4e27b2)*this['bounciness'];

}else _0x4e27b2=(this['vel']['x']*_0x1aea88['x']+this['vel']['y']*_0x1aea88['y'])/(_0x1aea88['x']*_0x1aea88['x']+_0x1aea88['y']*_0x1aea88['y']),this['vel']['x']=_0x1aea88['x']*_0x4e27b2,this['vel']['y']=_0x1aea88['y']*_0x4e27b2,_0x1aea88=Math['atan2'](_0x1aea88['x'],_0x1aea88['y']),_0x1aea88>this['slopeStanding']['min']&&_0x1aea88<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x30efbb['pos']['x'];
this['pos']['y']=_0x30efbb['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x15e38c){
for(var _0x5285ec=0x0;
_0x5285ec<this['length'];
++_0x5285ec)if(this[_0x5285ec]===_0x15e38c)return _0x5285ec;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x5806d9){
this['_tweens']['push'](_0x5806d9);

},'remove':function(_0x33a95c){
_0x33a95c=this['_tweens']['indexOf'](_0x33a95c);
-0x1!==_0x33a95c&&this['_tweens']['splice'](_0x33a95c,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x440bb1=0x0,_0x310fe2=null;
_0x440bb1<this['_tweens']['length'];
)_0x310fe2=this['_tweens'][_0x440bb1],_0x310fe2['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x310fe2),_0x310fe2['pause']()),_0x440bb1++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x157616=0x0;
_0x157616<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x157616]['resume'](),_0x157616++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x53cd09,_0x56970e){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x737eca=0x0;
for(_0x53cd09=void 0x0!==_0x53cd09?_0x53cd09:ig['game']['tweens']['now']();
_0x737eca<this['_tweens']['length'];
)this['_tweens'][_0x737eca]['update'](_0x53cd09)||_0x56970e?_0x737eca++:this['_tweens']['splice'](_0x737eca,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x56b160){
this['_object']=_0x56b160;

},'to':function(_0x2f40c0,_0x36c497){
this['_valuesEnd']=_0x2f40c0;
void 0x0!==_0x36c497&&(this['_duration']=_0x36c497);
return this;

},'start':function(_0x4b3942){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x4b3942?_0x4b3942:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x28317f in this['_valuesEnd']){
if(this['_valuesEnd'][_0x28317f]instanceof Array){
if(0x0===this['_valuesEnd'][_0x28317f]['length'])continue;
this['_valuesEnd'][_0x28317f]=[this['_object'][_0x28317f]]['concat'](this['_valuesEnd'][_0x28317f]);

}void 0x0!==this['_object'][_0x28317f]&&(this['_valuesStart'][_0x28317f]=this['_object'][_0x28317f],!0x1===this['_valuesStart'][_0x28317f]instanceof Array&&(this['_valuesStart'][_0x28317f]*=0x1),this['_valuesStartRepeat'][_0x28317f]=this['_valuesStart'][_0x28317f]||0x0);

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
var _0x60b5e1=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x60b5e1;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x37e454=0x0,_0xf2193f=this['_chainedTweens']['length'];
_0x37e454<_0xf2193f;
_0x37e454++)this['_chainedTweens'][_0x37e454]['stop']();

},'delay':function(_0x4bc7a5){
this['_delayTime']=_0x4bc7a5;
return this;

},'repeat':function(_0x26d763){
this['_repeat']=_0x26d763;
return this;

},'repeatDelay':function(_0x30db2){
this['_repeatDelayTime']=_0x30db2;
return this;

},'yoyo':function(_0x336090){
this['_yoyo']=_0x336090;
return this;

},'easing':function(_0x13a640){
this['_easingFunction']=_0x13a640;
return this;

},'interpolation':function(_0x32f726){
this['_interpolationFunction']=_0x32f726;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x4055d4){
this['_onStartCallback']=_0x4055d4;
return this;

},'onUpdate':function(_0x109e2e){
this['_onUpdateCallback']=_0x109e2e;
return this;

},'onComplete':function(_0x372e1e){
this['_onCompleteCallback']=_0x372e1e;
return this;

},'onStop':function(_0x5cba0b){
this['_onStopCallback']=_0x5cba0b;
return this;

},'onPause':function(_0x942fcc){
this['_onPauseCallback']=_0x942fcc;
return this;

},'onResume':function(_0x4f55d2){
this['_onResumeCallback']=_0x4f55d2;
return this;

},'update':function(_0x21543e){
var _0xac00b5,_0x575522,_0x222119;
if(_0x21543e<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x575522=(_0x21543e-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x575522=0x1<_0x575522?0x1:_0x575522;
_0x222119=this['_easingFunction'](_0x575522);
for(_0xac00b5 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0xac00b5]){
var _0x5eb859=this['_valuesStart'][_0xac00b5]||0x0,_0x4831dc=this['_valuesEnd'][_0xac00b5];
_0x4831dc instanceof Array?this['_object'][_0xac00b5]=this['_interpolationFunction'](_0x4831dc,_0x222119):('string'===typeof _0x4831dc&&(_0x4831dc='+'===_0x4831dc['charAt'](0x0)||'-'===_0x4831dc['charAt'](0x0)?_0x5eb859+parseFloat(_0x4831dc):parseFloat(_0x4831dc)),'number'===typeof _0x4831dc&&(this['_object'][_0xac00b5]=_0x5eb859+(_0x4831dc-_0x5eb859)*_0x222119));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x222119);
if(0x1===_0x575522)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0xac00b5 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0xac00b5]&&(this['_valuesStartRepeat'][_0xac00b5]=_valuesStartRepeat[_0xac00b5]+parseFloat(_valuesEnd[_0xac00b5])),this['_yoyo']&&(_0x575522=this['_valuesStartRepeat'][_0xac00b5],this['_valuesStartRepeat'][_0xac00b5]=this['_valuesEnd'][_0xac00b5],this['_valuesEnd'][_0xac00b5]=_0x575522),this['_valuesStart'][_0xac00b5]=this['_valuesStartRepeat'][_0xac00b5];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x21543e+this['_repeatDelayTime']:_0x21543e+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x21543e=0x0;
for(_0xac00b5=this['_chainedTweens']['length'];
_0x21543e<_0xac00b5;
_0x21543e++)this['_chainedTweens'][_0x21543e]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x38a51d=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x5b0f85,_0x485e54){
var _0xbad4ec=_0x5b0f85['length']-0x1,_0x3ae54a=_0xbad4ec*_0x485e54,_0x2941dc=Math['floor'](_0x3ae54a),_0x3a06aa=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x485e54?_0x3a06aa(_0x5b0f85[0x0],_0x5b0f85[0x1],_0x3ae54a):0x1<_0x485e54?_0x3a06aa(_0x5b0f85[_0xbad4ec],_0x5b0f85[_0xbad4ec-0x1],_0xbad4ec-_0x3ae54a):_0x3a06aa(_0x5b0f85[_0x2941dc],_0x5b0f85[_0x2941dc+0x1>_0xbad4ec?_0xbad4ec:_0x2941dc+0x1],_0x3ae54a-_0x2941dc);

},'Bezier':function(_0x414001,_0x56e80e){
for(var _0x4f2c75=0x0,_0x145a7f=_0x414001['length']-0x1,_0x333537=Math['pow'],_0x3b8113=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x5ceac8=0x0;
_0x5ceac8<=_0x145a7f;
_0x5ceac8++)_0x4f2c75+=_0x333537(0x1-_0x56e80e,_0x145a7f-_0x5ceac8)*_0x333537(_0x56e80e,_0x5ceac8)*_0x414001[_0x5ceac8]*_0x3b8113(_0x145a7f,_0x5ceac8);
return _0x4f2c75;

},'CatmullRom':function(_0x46dc39,_0x428e65){
var _0x4af73a=_0x46dc39['length']-0x1,_0x4f89bf=_0x4af73a*_0x428e65,_0xb51e1b=Math['floor'](_0x4f89bf),_0xe884bc=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x46dc39[0x0]===_0x46dc39[_0x4af73a]?(0x0>_0x428e65&&(_0xb51e1b=Math['floor'](_0x4f89bf=_0x4af73a*(0x1+_0x428e65))),_0xe884bc(_0x46dc39[(_0xb51e1b-0x1+_0x4af73a)%_0x4af73a],_0x46dc39[_0xb51e1b],_0x46dc39[(_0xb51e1b+0x1)%_0x4af73a],_0x46dc39[(_0xb51e1b+0x2)%_0x4af73a],_0x4f89bf-_0xb51e1b)):0x0>_0x428e65?_0x46dc39[0x0]-(_0xe884bc(_0x46dc39[0x0],_0x46dc39[0x0],_0x46dc39[0x1],_0x46dc39[0x1],-_0x4f89bf)-_0x46dc39[0x0]):0x1<_0x428e65?_0x46dc39[_0x4af73a]-(_0xe884bc(_0x46dc39[_0x4af73a],_0x46dc39[_0x4af73a],_0x46dc39[_0x4af73a-0x1],_0x46dc39[_0x4af73a-0x1],_0x4f89bf-_0x4af73a)-_0x46dc39[_0x4af73a]):_0xe884bc(_0x46dc39[_0xb51e1b?_0xb51e1b-0x1:0x0],_0x46dc39[_0xb51e1b],_0x46dc39[_0x4af73a<_0xb51e1b+0x1?_0x4af73a:_0xb51e1b+0x1],_0x46dc39[_0x4af73a<_0xb51e1b+0x2?_0x4af73a:_0xb51e1b+0x2],_0x4f89bf-_0xb51e1b);

},'Utils':{
'Linear':function(_0x3e4296,_0x3e2d45,_0x551ee9){
return(_0x3e2d45-_0x3e4296)*_0x551ee9+_0x3e4296;

},'Bernstein':function(_0x8f8408,_0x409dec){
var _0x13af54=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x13af54(_0x8f8408)/_0x13af54(_0x409dec)/_0x13af54(_0x8f8408-_0x409dec);

},'Factorial':function(_0x1ec2b1){
var _0x2b5460=0x1;
if(_0x38a51d[_0x1ec2b1])return _0x38a51d[_0x1ec2b1];
for(var _0x6fa5b8=_0x1ec2b1;
0x1<_0x6fa5b8;
_0x6fa5b8--)_0x2b5460*=_0x6fa5b8;
return _0x38a51d[_0x1ec2b1]=_0x2b5460;

},'CatmullRom':function(_0x2ab882,_0x4a1e2a,_0x5e16cd,_0x2427b4,_0x24f5e0){
_0x2ab882=0.5*(_0x5e16cd-_0x2ab882);
_0x2427b4=0.5*(_0x2427b4-_0x4a1e2a);
var _0x406b9=_0x24f5e0*_0x24f5e0;
return(0x2*_0x4a1e2a-0x2*_0x5e16cd+_0x2ab882+_0x2427b4)*_0x24f5e0*_0x406b9+(-0x3*_0x4a1e2a+0x3*_0x5e16cd-0x2*_0x2ab882-_0x2427b4)*_0x406b9+_0x2ab882*_0x24f5e0+_0x4a1e2a;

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

}var _0x3c309d=getQueryVariable('webview');
if(_0x3c309d)switch(_0x3c309d){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x3c309d=getQueryVariable('debug'))switch(_0x3c309d){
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
'init':function(_0x2067b3,_0x40aad9){
this['game']=_0x2067b3;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x40aad9);

},'loadLevel':function(_0x1773c9){
for(var _0x35850b in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x1d3e80=ig['domHandler']['getElementById']('#'+_0x35850b);
ig['domHandler']['hide'](_0x1d3e80);

}this['currentLevel']=_0x1773c9;
this['game']['loadLevel'](this['levels'][_0x1773c9]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x579a24){
this['currentLevel']=_0x579a24;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x579a24]);
return!0x0;

},'append':function(_0x18e3bf){
newLevels=[];
return'object'===typeof _0x18e3bf?(_0x18e3bf['constructor']===[]['constructor']?newLevels=_0x18e3bf:newLevels[0x0]=_0x18e3bf,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x1618bc){
var _0x15cf55=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x1618bc&&(_0x15cf55=i);
return 0x0<=_0x15cf55?this['loadLevel'](_0x15cf55):!0x1;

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

},'isSet':function(_0x5a68c6){
return null!==this['get'](_0x5a68c6);

},'initUnset':function(_0x40dc2a,_0x2483dd){
null===this['get'](_0x40dc2a)&&this['set'](_0x40dc2a,_0x2483dd);

},'get':function(_0x27c641){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x27c641));

}catch(_0x15e6aa){
return window['localStorage']['getItem'](_0x27c641);

}
},'getInt':function(_0x338406){
return~~this['get'](_0x338406);

},'getFloat':function(_0x23ccd8){
return parseFloat(this['get'](_0x23ccd8));

},'getBool':function(_0x4d6c5){
return!!this['get'](_0x4d6c5);

},'key':function(_0x2dee35){
return this['isCapable']()?window['localStorage']['key'](_0x2dee35):null;

},'set':function(_0x231ec1,_0x369058){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x231ec1,JSON['stringify'](_0x369058));

}catch(_0xa5b0bf){
console['log'](_0xa5b0bf);

}
},'setHighest':function(_0x3c10fe,_0x5a85e4){
_0x5a85e4>this['getFloat'](_0x3c10fe)&&this['set'](_0x3c10fe,_0x5a85e4);

},'remove':function(_0x179b6c){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x179b6c);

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

}catch(_0x2ac1c5){

}
},'requestFullscreen':function(){
var _0x2ab2b4=document['documentElement'];
_0x2ab2b4['requestFullscreen']?_0x2ab2b4['requestFullscreen']():_0x2ab2b4['webkitRequestFullscreen']?_0x2ab2b4['webkitRequestFullscreen']():_0x2ab2b4['mozRequestFullScreen']?_0x2ab2b4['mozRequestFullScreen']():_0x2ab2b4['msRequestFullscreen']?_0x2ab2b4['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x3c59c9){
var _0x3856ee=ig['Fullscreen']['divs'],_0x575b81;
for(_0x575b81 in _0x3856ee)_0x3856ee=ig['domHandler']['getElementById']('#'+_0x575b81),ig['domHandler']['hide'](_0x3856ee);
return this['parent'](_0x3c59c9);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x1761b2=ig['Fullscreen']['divs'],_0xb14e70;
for(_0xb14e70 in _0x1761b2){
var _0x1281b1=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x2d1e75=ig['domHandler']['getElementById']('#'+_0xb14e70),_0x985b4f=_0x1761b2[_0xb14e70]['entity_pos_x'],_0x2540fc=_0x1761b2[_0xb14e70]['entity_pos_y'],_0x247826=_0x1761b2[_0xb14e70]['width'],_0x5c2409=_0x1761b2[_0xb14e70]['height'],_0x3ba51c=ig['domHandler']['getElementById']('#canvas'),_0x1c3358=ig['domHandler']['getOffsets'](_0x3ba51c);
ig['ua']['mobile']?(_0x3ba51c=_0x1c3358['left'],_0x1c3358=_0x1c3358['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x985b4f=Math['floor'](_0x3ba51c+_0x985b4f*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2540fc=Math['floor'](_0x1c3358+_0x2540fc*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x247826=Math['floor'](_0x247826*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5c2409=Math['floor'](_0x5c2409*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x985b4f=Math['floor'](_0x985b4f*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2540fc=Math['floor'](_0x2540fc*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x247826=Math['floor'](_0x247826*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5c2409=Math['floor'](_0x5c2409*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x3ba51c=_0x1c3358['left'],_0x1c3358=_0x1c3358['top'],_0x985b4f=Math['floor'](_0x3ba51c+_0x985b4f*_0x1281b1)+'px',_0x2540fc=Math['floor'](_0x1c3358+_0x2540fc*_0x1281b1)+'px',_0x247826=Math['floor'](_0x247826*_0x1281b1)+'px',_0x5c2409=Math['floor'](_0x5c2409*_0x1281b1)+'px');
ig['domHandler']['css'](_0x2d1e75,{
'float':'left','position':'absolute','left':_0x985b4f,'top':_0x2540fc,'width':_0x247826,'height':_0x5c2409,'z-index':0x3
});
_0x1761b2[_0xb14e70]['font-size']&&ig['domHandler']['css'](_0x2d1e75,{
'font-size':_0x1761b2[_0xb14e70]['font-size']*_0x1281b1+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x2da993,_0x50a466,_0x411599){
this['parent'](_0x2da993,_0x50a466,_0x411599);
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

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x18beb0=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x18beb0?(ig['domHandler']['show'](_0x18beb0),ig['domHandler']['attr'](_0x18beb0,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x334ad7,_0x47700d){
_0x334ad7=this['pos']['x'];
_0x47700d=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x334ad7&&this['prevPos']['y']===_0x47700d)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x334ad7,this['prevPos']['y']=_0x47700d);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0xf79f46=this['identifier'],_0x29fac9=this['invisImagePath'],_0x286bd9=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x286bd9,'id',_0xf79f46);
ig['domHandler']['attr'](_0x286bd9,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x361148=ig['domHandler']['create']('a'),_0x3f7549=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x3f7549,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x3f7549,'src',_0x29fac9);
_0x29fac9=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x35c45d=ig['domHandler']['getElementById']('#canvas'),_0x35c45d=ig['domHandler']['getOffsets'](_0x35c45d),_0x3897b8=_0x35c45d['left'],_0x5189d9=_0x35c45d['top'];
console['log'](_0x35c45d['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x35c45d=Math['floor'](_0x3897b8+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5189d9=Math['floor'](_0x5189d9+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x3897b8=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x29fac9=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x35c45d=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5189d9=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3897b8=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x29fac9=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x35c45d=ig['domHandler']['getElementById']('#canvas'),_0x35c45d=ig['domHandler']['getOffsets'](_0x35c45d),_0x3897b8=_0x35c45d['left'],_0x5189d9=_0x35c45d['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x35c45d=Math['floor'](_0x3897b8+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5189d9=Math['floor'](_0x5189d9+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3897b8=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x29fac9=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x35c45d=Math['floor'](_0x3897b8+this['pos']['x']*_0x29fac9)+'px',_0x5189d9=Math['floor'](_0x5189d9+this['pos']['y']*_0x29fac9)+'px',_0x3897b8=Math['floor'](this['size']['x']*_0x29fac9)+'px',_0x29fac9=Math['floor'](this['size']['y']*_0x29fac9)+'px');
ig['domHandler']['css'](_0x286bd9,{
'float':'left','position':'absolute','left':_0x35c45d,'top':_0x5189d9,'width':_0x3897b8,'height':_0x29fac9,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x286bd9,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x361148,_0x3f7549);
ig['domHandler']['appendChild'](_0x286bd9,_0x361148);
ig['domHandler']['appendToBody'](_0x286bd9);
ig['Fullscreen']['divs'][_0xf79f46]={

};
ig['Fullscreen']['divs'][_0xf79f46]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0xf79f46]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0xf79f46]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0xf79f46]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0xdf6029,_0x1d2e3e,_0x1bfb9e,_0x27dabf){
this['r']=_0xdf6029||0x0;
this['g']=_0x1d2e3e||0x0;
this['b']=_0x1bfb9e||0x0;
this['a']=_0x27dabf||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x175a83=this['r']['toString'](0x10),_0x431897=this['g']['toString'](0x10),_0x15ee2d=this['b']['toString'](0x10);
0x2>_0x175a83['length'];
)_0x175a83='0'+_0x175a83;
for(;
0x2>_0x431897['length'];
)_0x431897='0'+_0x431897;
for(;
0x2>_0x15ee2d['length'];
)_0x15ee2d='0'+_0x15ee2d;
return'#'+_0x175a83+_0x431897+_0x15ee2d;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x2ba02a,_0x1dde21,_0xa6292c){
this['parent'](_0x2ba02a,_0x1dde21,_0xa6292c);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x2ba02a=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x1dde21=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x2ba02a['chain'](_0x1dde21);
_0x2ba02a['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x247f86){
for(k in dynamicClickableEntityDivs)if(k==_0x247f86)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x6b185c,_0x1a3254,_0x35b935){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x6b185c)?(ig['game']['showOverlay']([_0x6b185c]),$('#'+_0x6b185c)['find']('[href]')['attr']('href',_0x1a3254)):this['createClickableOutboundLayer'](_0x6b185c,_0x1a3254,'media/graphics/misc/invisible.png',_0x35b935));

},'createClickableOutboundLayer':function(_0x90a7fb,_0x4828a1,_0x1b7437,_0x21edee){
var _0x27f344=ig['$new']('div');
_0x27f344['id']=_0x90a7fb;
document['body']['appendChild'](_0x27f344);
_0x27f344=$('#'+_0x27f344['id']);
_0x27f344['css']('float','left');
_0x27f344['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x593321=window['innerHeight']/mobileHeight,_0xaf8cca=window['innerWidth']/mobileWidth;
_0x27f344['css']('left',this['pos']['x']*_0xaf8cca);
_0x27f344['css']('top',this['pos']['y']*_0x593321);
_0x27f344['css']('width',this['size']['x']*_0xaf8cca);
_0x27f344['css']('height',this['size']['y']*_0x593321);

}else _0x593321=w/0x2-destW/0x2,_0xaf8cca=h/0x2-destH/0x2,console['log'](_0x593321,_0xaf8cca),_0x27f344['css']('left',_0x593321+this['pos']['x']*multiplier),_0x27f344['css']('top',_0xaf8cca+this['pos']['y']*multiplier),_0x27f344['css']('width',this['size']['x']*multiplier),_0x27f344['css']('height',this['size']['y']*multiplier);
_0x21edee?_0x27f344['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x4828a1+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1b7437+'\x27></a>'):_0x27f344['html']('<a\x20href=\x27'+_0x4828a1+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1b7437+'\x27></a>');
dynamicClickableEntityDivs[_0x90a7fb]={

};
dynamicClickableEntityDivs[_0x90a7fb]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x90a7fb]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x90a7fb]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x90a7fb]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['font']='12px\x20montserrat';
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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x4d79d4,_0x41348c,_0x5a7da4){
this['parent'](_0x4d79d4,_0x41348c,_0x5a7da4);
!ig['global']['wm']&&!isNaN(_0x5a7da4['zIndex'])&&(this['zIndex']=_0x5a7da4['zIndex']);
_0x4d79d4=Math['floor'](0x100*Math['random']());
_0x41348c=Math['floor'](0x100*Math['random']());
_0x5a7da4=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x4d79d4+','+_0x5a7da4+','+_0x41348c+',1)';

},'clicked':function(){
throw'no\x20implementation\x20on\x20clicked()';

},'clicking':function(){
throw'no\x20implementation\x20on\x20clicking()';

},'released':function(){
throw'no\x20implementation\x20on\x20released()';

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x58035f){
this['pos']=new Vector2(_0x58035f['pos']['x'],_0x58035f['pos']['y']);
this['size']=new Vector2(_0x58035f['size']['x'],_0x58035f['size']['y']);
var _0x38b731='more-games',_0x429707='www.google.com',_0x2fa28b=!0x1;
_0x58035f['div_layer_name']&&(_0x38b731=_0x58035f['div_layer_name']);
_0x58035f['link']&&(_0x429707=_0x58035f['link']);
_0x58035f['newWindow']&&(_0x2fa28b=_0x58035f['newWindow']);
this['createClickableLayer'](_0x38b731,_0x429707,_0x2fa28b);

},'createClickableLayer':function(_0x392e40,_0x9f67ba,_0x322bee){
this['identifier']=_0x392e40;
var _0x5ef192=ig['domHandler']['getElementById']('#'+_0x392e40);
_0x5ef192?(ig['domHandler']['show'](_0x5ef192),ig['domHandler']['attr'](_0x5ef192,'href',_0x9f67ba)):this['createClickableOutboundLayer'](_0x392e40,_0x9f67ba,this['invisImagePath'],_0x322bee);

},'update':function(_0x5c0c13,_0x762d67){
this['pos']['x']===_0x5c0c13&&this['pos']['y']===_0x762d67||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x472d08,_0x169e14,_0xa03162,_0x42df4f){
var _0xe3450a=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0xe3450a,'id',_0x472d08);
var _0xdd0988=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0xe3450a,'mousedown',function(_0x2211ab){
_0x2211ab['preventDefault']();

});
_0x42df4f?(ig['domHandler']['attr'](_0xdd0988,'href',_0x169e14),ig['domHandler']['attr'](_0xdd0988,'target','_blank')):ig['domHandler']['attr'](_0xdd0988,'href',_0x169e14);
_0x169e14=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x169e14,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x169e14,'src',_0xa03162);
_0xa03162=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x42df4f=ig['domHandler']['getElementById']('#canvas');
_0x42df4f=ig['domHandler']['getOffsets'](_0x42df4f);
var _0x3b5650=_0x42df4f['left'],_0x55bd61=_0x42df4f['top'];
console['log'](_0x42df4f['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x42df4f=Math['floor'](_0x3b5650+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x55bd61=Math['floor'](_0x55bd61+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x3b5650=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xa03162=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x42df4f=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x55bd61=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3b5650=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xa03162=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x42df4f=ig['domHandler']['getElementById']('#canvas'),_0x42df4f=ig['domHandler']['getOffsets'](_0x42df4f),_0x3b5650=_0x42df4f['left'],_0x55bd61=_0x42df4f['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x42df4f=Math['floor'](_0x3b5650+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x55bd61=Math['floor'](_0x55bd61+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3b5650=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xa03162=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x42df4f=Math['floor'](_0x3b5650+this['pos']['x']*_0xa03162)+'px',_0x55bd61=Math['floor'](_0x55bd61+this['pos']['y']*_0xa03162)+'px',_0x3b5650=Math['floor'](this['size']['x']*_0xa03162)+'px',_0xa03162=Math['floor'](this['size']['y']*_0xa03162)+'px');
ig['domHandler']['css'](_0xe3450a,{
'float':'left','position':'absolute','left':_0x42df4f,'top':_0x55bd61,'width':_0x3b5650,'height':_0xa03162,'z-index':0x3
});
ig['domHandler']['addEvent'](_0xe3450a,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0xdd0988,_0x169e14);
ig['domHandler']['appendChild'](_0xe3450a,_0xdd0988);
ig['domHandler']['appendToBody'](_0xe3450a);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x472d08]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x472d08]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x472d08]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x472d08]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x472d08]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x186b50,_0x1b656f,_0x2b013f){
this['parent'](_0x186b50,_0x1b656f,_0x2b013f);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x2b013f&&_0x2b013f['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x2b013f['div_layer_name']?_0x2b013f['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x42d235=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x42d235);

},'hide':function(){
var _0x269c37=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x269c37);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x155ed6,_0x447a34,_0x40a156){
this['parent'](_0x155ed6,_0x447a34,_0x40a156);
if(_0x40a156)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x155ed6=_0x40a156['div_layer_name'],console['log']('settings.centralize:',_0x40a156['centralize']),_0x40a156['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x155ed6='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x155ed6,'centralize':centralize
});

}catch(_0x1708f8){
console['log'](_0x1708f8);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/btn-moregames.png',0x50,0x50),'size':{
'x':0x50,'y':0x50
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x476224,_0x489bdd,_0x3b6d3a){
this['parent'](_0x476224,_0x489bdd,_0x3b6d3a);
ig['global']['wm']||(this['div_layer_name']=_0x3b6d3a['div_layer_name']?_0x3b6d3a['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x3db8d5=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x3db8d5&&ig['domHandler']['show'](_0x3db8d5);

},'hide':function(){
var _0x4a897c=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x4a897c&&ig['domHandler']['hide'](_0x4a897c);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.opening-shield')['requires']('impact.entity')['defines'](function(){
EntityOpeningShield=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x3263a6,_0x300eca,_0x518b18){
this['parent'](_0x3263a6,_0x300eca,_0x518b18);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x5ac339){
console['log'](_0x5ac339);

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
var _0x1b34a2=ig['system']['context'];
_0x1b34a2['save']();
var _0x1993cc=ig['system']['width']/0x2,_0x67f622=ig['system']['height']/0x2;
_0x1b34a2['translate'](_0x1993cc,_0x67f622);
_0x1b34a2['rotate'](this['move']*Math['PI']/0xb4);
_0x1b34a2['beginPath']();
_0x1b34a2['moveTo'](0x0,0x0);
for(var _0x5d45ba=0x0,_0xcdb6f1=0x1;
0x30>=_0xcdb6f1;
_0xcdb6f1+=0x1)_0x1b34a2['lineTo'](0x0+0x320*Math['cos'](0x2*_0xcdb6f1*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0xcdb6f1*Math['PI']/0x30)),_0x5d45ba++,0x2==_0x5d45ba&&(_0x5d45ba=0x0,_0x1b34a2['lineTo'](0x0,0x0));
_0x1b34a2['translate'](-_0x1993cc,-_0x67f622);
_0x1993cc=_0x1b34a2['createRadialGradient'](_0x1993cc,_0x67f622,0x64,_0x1993cc,_0x67f622,0xfa);
_0x1993cc['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x1993cc['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x1b34a2['fillStyle']=_0x1993cc;
_0x1b34a2['fill']();
_0x1b34a2['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x31644a,_0x2195d6,_0x48ff13){
this['parent'](_0x31644a,_0x2195d6,_0x48ff13);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x30455d){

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

}catch(_0x364c39){
console['log'](_0x364c39);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0xbb95f7=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0xbb95f7['addColorStop'](0x0,'#ffed94');
_0xbb95f7['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0xbb95f7;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x2feeb0){
this['objectArray']['push'](_0x2feeb0);

},'clickObject':function(_0x4e7641){
this['isFirstPressed']&&'function'==typeof _0x4e7641['clicked']&&(_0x4e7641['clicked'](),this['addToClickedObjectList'](_0x4e7641));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x4e7641['clicking']&&_0x4e7641['clicking']();
this['isReleased']&&'function'==typeof _0x4e7641['released']&&(_0x4e7641['released'](),this['removeFromClickedObjectList'](_0x4e7641));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x1dca1f=null,_0x201675=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x201675&&(_0x201675=this['objectArray'][a]['zIndex'],_0x1dca1f=this['objectArray'][a]);
if(null!=_0x1dca1f)null!=this['hoveringItem']?this['hoveringItem']!=_0x1dca1f&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x1dca1f['over']&&_0x1dca1f['over']()):'function'==typeof _0x1dca1f['over']&&_0x1dca1f['over'](),this['hoveringItem']=_0x1dca1f,this['clickObject'](_0x1dca1f),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x1dca1f=0x0;
_0x1dca1f<this['clickedObjectList']['length'];
_0x1dca1f++)_0x201675=this['clickedObjectList'][_0x1dca1f],'function'==typeof _0x201675['releasedOutside']&&_0x201675['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x4bfe13){
this['clickedObjectList']['push'](_0x4bfe13);

},'removeFromClickedObjectList':function(_0x57630f){
for(var _0x3e1958=[],_0x2c8dad=0x0;
_0x2c8dad<this['clickedObjectList']['length'];
_0x2c8dad++){
var _0x4ade99=this['clickedObjectList'][_0x2c8dad];
_0x4ade99!=_0x57630f&&_0x3e1958['push'](_0x4ade99);

}this['clickedObjectList']=_0x3e1958;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0xce78bf,_0x16f7dd,_0x4b58dc){
this['parent'](_0xce78bf,_0x16f7dd,_0x4b58dc);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x32af70,_0x1de87c,_0x133f7f){
this['parent'](_0x32af70,_0x1de87c,_0x133f7f);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x40fcaa){
for(k in dynamicClickableEntityDivs)if(k==_0x40fcaa)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x74d4b8,_0x382f9f,_0x3330de){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x74d4b8)?(ig['game']['showOverlay']([_0x74d4b8]),$('#'+_0x74d4b8)['find']('[href]')['attr']('href',_0x382f9f)):this['createClickableOutboundLayer'](_0x74d4b8,_0x382f9f,'media/graphics/misc/invisible.png',_0x3330de));

},'createClickableOutboundLayer':function(_0x57c1df,_0xec38d9,_0x56a175,_0x4839bd){
var _0x515d5a=ig['$new']('div');
_0x515d5a['id']=_0x57c1df;
document['body']['appendChild'](_0x515d5a);
$('#'+_0x515d5a['id'])['css']('float','left');
$('#'+_0x515d5a['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x515d5a['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x515d5a['id'])['css']('position','absolute');
var _0x903e5c=w/0x2-destW/0x2,_0xf6a1ef=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x515d5a['id'])['css']('left',this['pos']['x']),$('#'+_0x515d5a['id'])['css']('top',this['pos']['y'])):($('#'+_0x515d5a['id'])['css']('left',_0x903e5c+this['pos']['x']*multiplier),$('#'+_0x515d5a['id'])['css']('top',_0xf6a1ef+this['pos']['y']*multiplier));
_0x4839bd?$('#'+_0x515d5a['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0xec38d9+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x56a175+'\x27></a>'):$('#'+_0x515d5a['id'])['html']('<a\x20href=\x27'+_0xec38d9+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x56a175+'\x27></a>');
dynamicClickableEntityDivs[_0x57c1df]={

};
dynamicClickableEntityDivs[_0x57c1df]['width']=$('#'+_0x515d5a['id'])['width']();
dynamicClickableEntityDivs[_0x57c1df]['height']=$('#'+_0x515d5a['id'])['height']();
dynamicClickableEntityDivs[_0x57c1df]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x57c1df]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x521c12=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x521c12['length'];
i++)_0x521c12[i]!=this&&(_0x521c12[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x3fa9b1=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x3fa9b1['length'];
i++)_0x3fa9b1[i]!=this&&(_0x3fa9b1[i]['isSelected']=!0x1);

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
ig['module']('game.entities.buttons.button-home')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHome=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'zIndex':0x2711,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/btn-home.png',0x4f,0x50),'size':{
'x':0x4f,'y':0x50
},'control':null,'anchor':{
'x':0.5,'y':0.5
},'visible':!0x0,'name':'homebutton','init':function(_0x2699e1,_0xaf8b0d,_0x3d6ce1){
this['parent'](_0x2699e1,_0xaf8b0d,_0x3d6ce1);
this['_POS']={
'x':_0x2699e1,'y':_0xaf8b0d
};
ig['global']['wm']||(this['addAnim']('on',0x1,[0x0]),this['addAnim']('off',0x1,[0x1]),this['currentAnim']=this['anims']['on']);

},'hide':function(){
this['visible']=!0x1;
this['currentAnim']=this['anims']['off'];

},'show':function(){
this['visible']=!0x0;
this['currentAnim']=this['anims']['on'];

},'draw':function(){
this['parent']();

},'clicked':function(){
this['visible']&&(this['pos']['y']=this['_POS']['y']+0x2);

},'clicking':function(){

},'released':function(){
this['visible']&&(this['pos']['y']=this['_POS']['y'],this['hide'](),ig['soundHandler']['sfxPlayer']['play']('btnClickSound'),ig['game']['director']['jumpTo'](LevelHome));

},'releasedOutside':function(){
this['released']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-replay')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonReplay=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'zIndex':0x2711,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/btn-replay.png',0x50,0x50),'size':{
'x':0x50,'y':0x50
},'control':null,'anchor':{
'x':0.5,'y':0.5
},'visible':!0x0,'name':'replaybutton','init':function(_0x5cdb67,_0x2377c8,_0x3e12d5){
this['parent'](_0x5cdb67,_0x2377c8,_0x3e12d5);
this['_POS']={
'x':_0x5cdb67,'y':_0x2377c8
};
ig['global']['wm']||(this['addAnim']('on',0x1,[0x0]),this['addAnim']('off',0x1,[0x1]),this['currentAnim']=this['anims']['on']);

},'hide':function(){
this['visible']=!0x1;
this['currentAnim']=this['anims']['off'];

},'show':function(){
this['visible']=!0x0;
this['currentAnim']=this['anims']['on'];

},'draw':function(){
this['parent']();

},'clicked':function(){
this['visible']&&(this['pos']['y']=this['_POS']['y']+0x2);

},'clicking':function(){

},'released':function(){
this['visible']&&(this['pos']['y']=this['_POS']['y'],this['hide'](),ig['soundHandler']['sfxPlayer']['play']('btnClickSound'),ig['game']['director']['jumpTo'](LevelGameplay));

},'releasedOutside':function(){
this['released']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-sound')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSound=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/btn-sound.png',0x4f,0x50),'zIndex':0x2711,'size':{
'x':0x4f,'y':0x50
},'mutetest':!0x1,'name':'soundtest','init':function(_0x2fa1a8,_0x35db4f,_0x126bdf){
this['parent'](_0x2fa1a8,_0x35db4f,_0x126bdf);
ig['global']['wm']||(this['mutetest']=ig['game']['load']('mute'),this['addAnim']('on',0x1,[0x0]),this['addAnim']('off',0x1,[0x1]),this['mutetest']?(ig['soundHandler']['muteAll'](!0x0),this['currentAnim']=this['anims']['off']):(ig['soundHandler']['unmuteAll'](!0x0),this['currentAnim']=this['anims']['on']),this['visible']=!0x0);

},'draw':function(){
this['visible']&&this['parent']();

},'hide':function(){
this['visible']=!0x1;

},'show':function(){
this['visible']=!0x0;

},'clicked':function(){
this['visible']&&(console['log']('pressed'),this['mutetest']?(console['log']('unmute'),ig['soundHandler']['unmuteAll'](!0x0),this['mutetest']=!0x1,this['currentAnim']=this['anims']['on'],ig['soundHandler']['sfxPlayer']['play']('btnClickSound')):(console['log']('mute'),ig['soundHandler']['muteAll'](!0x0),this['mutetest']=!0x0,this['currentAnim']=this['anims']['off']),ig['game']['save']('mute',this['mutetest']));

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameobjects.random-quiz-gen')['requires']('impact.entity')['defines'](function(){
EntityRandomQuizGen=ig['Entity']['extend']({
'leftnum':0x0,'rightnum':0x0,'questionLeft':'','questionRight':'','init':function(_0x337585,_0x4864c3,_0x47b723){
this['parent'](_0x337585,_0x4864c3,_0x47b723);
this['leftnum']=Math['floor'](0xa*Math['random']());
this['rightnum']=Math['floor'](0xa*Math['random']());
this['leftnum']=0x0==this['leftnum']?0x1:this['leftnum'];
this['rightnum']=0x0==this['rightnum']?0x1:this['rightnum'];
this['generateQuiz'](0x1);

},'generateTutorQuiz':function(){
this['leftnum']=Math['floor'](0xa*Math['random']());
this['rightnum']=this['leftnum']+0x1+Math['floor'](0xa*Math['random']());
this['questionLeft']=this['leftnum'];
this['questionRight']=this['rightnum'];

},'generateQuiz':function(_0x4ce399){
0x7>_0x4ce399?(this['leftnum']=Math['floor'](0xa*Math['random']()),this['rightnum']=Math['floor'](0xa*Math['random']())):(this['leftnum']=Math['floor'](Math['random']()*(0xa+_0x4ce399)),this['rightnum']=Math['floor'](Math['random']()*(0xa+_0x4ce399)));
this['leftnum']=0x0==this['leftnum']?0x1:this['leftnum'];
this['rightnum']=0x0==this['rightnum']?0x1:this['rightnum'];
var _0x163942=0x1,_0x3bf3c0=0x1,_0x2b41a2=0x0,_0x4c4028=0x0,_0x2b41a2=this['levelSetting'](_0x4ce399)['lb'],_0x4c4028=this['levelSetting'](_0x4ce399)['rb'],_0x163942=this['levelSetting'](_0x4ce399)['le'],_0x3bf3c0=this['levelSetting'](_0x4ce399)['re'];
this['questionLeft']=this['generateEquation'](this['leftnum'],_0x163942,_0x2b41a2);
this['questionRight']=this['generateEquation'](this['rightnum'],_0x3bf3c0,_0x4c4028);

},'randomsymbol':function(_0x1e2c08){
return['plus','minus','multiply','divide'][Math['floor'](Math['random']()*_0x1e2c08)];

},'generateEquation':function(_0x2d7c81,_0x3ec255,_0x573a75){
var _0xac9b8f='',_0x2a8c38=[],_0x5b50b9=[],_0x184290=[],_0x4e8560=_0x2d7c81;
for(i=0x0;
i<_0x3ec255;
i++){
if(i>=_0x3ec255-0x1){
_0x2a8c38['push'](_0x4e8560);
_0x5b50b9['push'](_0x4e8560);
break;

}_0x2d7c81=this['getSymbolAndNumber'](_0x4e8560);
_0x4e8560=_0x2d7c81['quiznum'];
_0x2a8c38['push'](this['convertSymbol'](_0x2d7c81['symbol'])+'\x20'+_0x2d7c81['number']);
_0x184290['push'](_0x2d7c81['symbol']);
_0x5b50b9['push'](_0x2d7c81['number']);

}if(_0x184290&&0x0<_0x573a75){
_0x4e8560=[];
for(i=j=0x0;
i<_0x573a75;
i++){
var _0x3c5a06=Math['floor'](Math['random']()*_0x3ec255);
_0x3c5a06>=_0x184290['length']&&(_0x3c5a06=_0x184290['length']-0x1);
-0x1>=_0x3c5a06&&(_0x3c5a06=0x0);
if(0x1>=_0x5b50b9[_0x3c5a06]||-0x1<_0x4e8560['indexOf'](_0x3c5a06))0x5>j?(i--,j++):j=0x0;
else{
_0x4e8560['push'](_0x3c5a06);
_0x2d7c81=this['getSymbolAndNumber'](_0x5b50b9[_0x3c5a06]);
var _0x51e8e8=_0x2d7c81['symbol'],_0xb56ee5=void 0x0===_0x184290[_0x3c5a06]?'':this['convertSymbol'](_0x184290[_0x3c5a06]);
_0x3c5a06==_0x2a8c38['length']-0x1&&(_0xb56ee5='');
_0x2d7c81=_0xb56ee5+'\x20(\x20'+_0x2d7c81['quiznum']+'\x20'+this['convertSymbol'](_0x2d7c81['symbol'])+'\x20'+_0x2d7c81['number']+'\x20)\x20';
_0x2a8c38['splice'](_0x3c5a06,0x1,_0x2d7c81);
_0x184290['splice'](_0x3c5a06,0x0,_0x51e8e8);

}
}
}for(i=0x0;
i<_0x2a8c38['length'];
i++)_0xac9b8f=_0x2a8c38[i]+'\x20'+_0xac9b8f;
return this['finalizeQuiz'](_0xac9b8f);

},'convertSymbol':function(_0x267268){
switch(_0x267268){
case'plus':return'+';
case'minus':return'-';
case'multiply':return'×';
case'divide':return'÷';
default:return'Symbol\x20not\x20in\x20list';

}
},'levelSetting':function(_0x122155){
var _0x542203=0x0,_0x35638b=0x0,_0x4f021a=0x1,_0x341335=0x1;
switch(_0x122155){
case 0x1:_0x35638b=_0x542203=0x0;
_0x341335=_0x4f021a=0x1;
break;
case 0x2:_0x35638b=_0x542203=0x0;
_0x341335=_0x4f021a=0x1;
0.5<Math['random']()?_0x4f021a=0x2:_0x341335=0x2;
break;
case 0x3:_0x341335=_0x4f021a=0x1;
0.5<Math['random']()?(_0x4f021a=0x2,_0x542203=0x1):(_0x341335=0x2,_0x35638b=0x1);
break;
case 0x4:_0x35638b=_0x542203=0x0;
_0x341335=_0x4f021a=0x2;
0.5<Math['random']()?_0x4f021a=0x3:_0x341335=0x3;
break;
case 0x5:0.5<Math['random']()?_0x542203=0x1:_0x35638b=0x1;
_0x341335=_0x4f021a=0x2;
0.5<Math['random']()?_0x4f021a=0x3:_0x341335=0x3;
break;
case 0x6:_0x542203=0x1+Math['floor'](0x2*Math['random']());
_0x35638b=0x1+Math['floor'](0x2*Math['random']());
_0x4f021a=0x2+Math['floor'](0x3*Math['random']());
_0x341335=0x2+Math['floor'](0x3*Math['random']());
break;
case 0x7:_0x542203=0x1+Math['floor'](0x2*Math['random']());
_0x35638b=0x1+Math['floor'](0x2*Math['random']());
_0x4f021a=0x3+Math['floor'](0x3*Math['random']());
_0x341335=0x3+Math['floor'](0x3*Math['random']());
break;
case 0x8:_0x542203=0x2+Math['floor'](0x2*Math['random']());
_0x35638b=0x2+Math['floor'](0x2*Math['random']());
_0x4f021a=0x3+Math['floor'](0x3*Math['random']());
_0x341335=0x3+Math['floor'](0x3*Math['random']());
break;
default:_0x542203=0x2+Math['floor'](0x3*Math['random']()),_0x35638b=0x2+Math['floor'](0x3*Math['random']()),_0x4f021a=0x3+Math['floor'](0x3*Math['random']()),_0x341335=0x3+Math['floor'](0x3*Math['random']());

}return{
'lb':_0x542203,'rb':_0x35638b,'le':_0x341335,'re':_0x4f021a
};

},'getSymbolAndNumber':function(_0xb470c1){
var _0x4cd4ca='',_0x37f3db=this['randomsymbol'](0x4);
0x0==_0xb470c1&&(_0x37f3db=this['randomsymbol'](0x2));
var _0x4b3d3c=0x0;
switch(_0x37f3db){
case'plus':case'minus':_0x4b3d3c=Math['floor'](Math['random']()*_0xb470c1);
_0x4b3d3c=0x0==_0x4b3d3c?0x1:_0x4b3d3c;
break;
case'multiply':case'divide':do _0x4b3d3c=Math['floor'](0xa*Math['random']()),_0x4b3d3c=0x0==_0x4b3d3c?0x1:_0x4b3d3c;
while(0x0!=_0xb470c1%_0x4b3d3c||0x0==_0x4b3d3c);

}switch(_0x37f3db){
case'plus':_0xb470c1-=_0x4b3d3c;
_0x4cd4ca='plus';
break;
case'minus':_0xb470c1+=_0x4b3d3c;
_0x4cd4ca='minus';
break;
case'multiply':_0xb470c1/=_0x4b3d3c;
_0x4cd4ca='multiply';
break;
case'divide':_0xb470c1*=_0x4b3d3c,_0x4cd4ca='divide';

}return{
'symbol':_0x4cd4ca,'number':_0x4b3d3c,'quiznum':_0xb470c1
};

},'finalizeQuiz':function(_0x1d4361){
var _0x53e35d=_0x1d4361['replace'](/\s+/g,'');
-0x1<!_0x53e35d['indexOf']('×')&&-0x1<!_0x53e35d['indexOf']('÷')&&-0x1<!_0x53e35d['indexOf']('-')&&(finalizeQuiz=_0x1d4361['replace'](/"[\\[\\](){

}]"+/g,''));
return _0x1d4361['trim']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameobjects.score-board')['requires']('impact.entity')['defines'](function(){
EntityScoreBoard=ig['Entity']['extend']({
'text':'','zIndex':0x270f,'visible':!0x0,'size':{
'x':0x173,'y':0xcc
},'init':function(_0x328888,_0x3d9ae7,_0x50f0a2){
this['parent'](_0x328888,_0x3d9ae7,_0x50f0a2);
ig['global']['wm']||(this['_POS']={
'x':_0x328888,'y':_0x3d9ae7
},this['score']=0x0,this['control']=_0x50f0a2['control']);

},'update':function(){
this['parent']();

},'setScore':function(_0x5dd58d){
this['score']=_0x5dd58d;

},'hide':function(){
this['visible']=!0x1;

},'show':function(){
this['visible']=!0x0;

},'draw':function(){
this['parent']();
if(this['visible']){
var _0x488079=ig['system']['context'];
_0x488079['save']();
_0x488079['fillStyle']='#FFFFFF';
_0x488079['globalAlpha']=0.2;
_0x488079['fillRect'](this['pos']['x']-0x73,this['pos']['y']-0x19,0xe1,0x32);
_0x488079['globalAlpha']=0x1;
_0x488079['lineWidth']=0x1;
_0x488079['strokeStyle']='#FFFFFF';
_0x488079['strokeRect'](this['pos']['x']-0x73,this['pos']['y']-0x19,0xe1,0x32);
_0x488079['font']='30px\x20montserrat';
_0x488079['fillStyle']='#FFFFFF';
_0x488079['textAlign']='left';
_0x488079['textBaseline']='middle';
_0x488079['fillText'](_STRINGS['Game']['Score']+':\x20'+this['score'],this['pos']['x']-0x64,this['pos']['y']);
_0x488079['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameobjects.score-dot')['requires']('impact.entity')['defines'](function(){
EntityScoreDot=ig['Entity']['extend']({
'text':'','zIndex':0x270f,'visible':!0x0,'size':{
'x':0x1a5,'y':0xcc
},'correctscore':[!0x1,!0x1,!0x1,!0x1,!0x1],'init':function(_0x12b019,_0x461690,_0x666bab){
this['parent'](_0x12b019,_0x461690,_0x666bab);
ig['global']['wm']||(this['_POS']={
'x':_0x12b019,'y':_0x461690
},this['score']=0x0,this['level']=0x1,this['control']=_0x666bab['control']);

},'update':function(){
this['parent']();

},'setScore':function(_0x596cef,_0x4fefd2,_0x4097e8){
0x0==_0x596cef&&(this['correctscore']=[_0x4fefd2,!0x1,!0x1,!0x1,!0x1]);
this['level']=_0x4097e8;
this['score']=0x5<=_0x596cef?0x5:_0x596cef;
this['correctscore'][_0x596cef-0x1]=_0x4fefd2;

},'hide':function(){
this['visible']=!0x1;

},'show':function(){
this['visible']=!0x0;

},'draw':function(){
this['parent']();
if(this['visible']){
for(var _0x4a6640=ig['system']['context'],_0x228e75=0x0;
0x5>_0x228e75;
_0x228e75++)_0x4a6640['save'](),_0x4a6640['beginPath'](),_0x4a6640['arc'](this['pos']['x']+0x23*_0x228e75,this['pos']['y'],0xa,0x0,0x2*Math['PI'],!0x1),_0x228e75<this['score']&&(_0x4a6640['fillStyle']=this['correctscore'][_0x228e75]?'green':'red',_0x4a6640['fill']()),_0x4a6640['lineWidth']=0x3,_0x4a6640['strokeStyle']='white',_0x4a6640['stroke'](),_0x4a6640['closePath'](),_0x4a6640['restore']();
_0x4a6640['save']();
_0x4a6640['fillStyle']='#FFFFFF';
_0x4a6640['globalAlpha']=0.2;
_0x4a6640['fillRect'](this['pos']['x']-0x19,this['pos']['y']-0x19,0x14a,0x32);
_0x4a6640['font']='30px\x20montserrat';
_0x4a6640['fillStyle']='#FFFFFF';
_0x4a6640['globalAlpha']=0x1;
_0x4a6640['lineWidth']=0x1;
_0x4a6640['strokeStyle']='#FFFFFF';
_0x4a6640['strokeRect'](this['pos']['x']-0x19,this['pos']['y']-0x19,0x14a,0x32);
_0x4a6640['textAlign']='center';
_0x4a6640['textBaseline']='middle';
_0x4a6640['fillText'](_STRINGS['Results']['Level']+'\x20'+this['level'],this['pos']['x']+0xaf+0x2d,this['pos']['y']);
_0x4a6640['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameobjects.timer-window')['requires']('impact.entity')['defines'](function(){
EntityTimerWindow=ig['Entity']['extend']({
'text':'','zIndex':0x270f,'visible':!0x0,'timeleft':0x0,'size':{
'x':0x173,'y':0xcc
},'init':function(_0x2af765,_0x1764b3,_0x2850b6){
this['parent'](_0x2af765,_0x1764b3,_0x2850b6);
ig['global']['wm']||(this['_POS']={
'x':_0x2af765,'y':_0x1764b3
},this['control']=_0x2850b6['control']);

},'update':function(){
this['parent']();

},'hide':function(){
this['visible']=!0x1;

},'show':function(){
this['visible']=!0x0;

},'draw':function(){
this['parent']();
if(this['visible']){
var _0x355640=ig['system']['context'];
_0x355640['save']();
_0x355640['fillStyle']='#FFFFFF';
_0x355640['globalAlpha']=0.2;
_0x355640['fillRect'](this['pos']['x']-0x64,this['pos']['y']-0x19,0xc8,0x32);
_0x355640['globalAlpha']=0x1;
_0x355640['lineWidth']=0x1;
_0x355640['strokeStyle']='#FFFFFF';
_0x355640['strokeRect'](this['pos']['x']-0x64,this['pos']['y']-0x19,0xc8,0x32);
_0x355640['font']='30px\x20montserrat';
_0x355640['fillStyle']='#FFFFFF';
_0x355640['textAlign']='center';
_0x355640['textBaseline']='middle';
_0x355640['fillText'](_STRINGS['Game']['Time']+':\x20'+this['timeleft'],this['pos']['x'],this['pos']['y']);
_0x355640['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.text-ctx-addon')['requires']('impact.entity')['defines'](function(){
ig['TextCtxAddon']=ig['Class']['extend']({
'id':'marketjs-impactjs-text-ctx-addon','div':null,'fontSize':0x1,'font':'Arial','result':null,'isIgnoreEnter':!0x1,'init':function(){
this['div']=document['getElementById'](this['id']);
null===this['div']&&(this['div']=document['createElement']('div'),this['div']['id']=this['id'],document['body']['appendChild'](this['div']));
this['div']['style']['visibility']='hidden';
this['div']['style']['position']='absolute';
this['div']['style']['height']='auto';
this['div']['style']['width']='auto';
this['div']['style']['float']='left';
this['div']['style']['whiteSpace']='nowrap';

},'setFont':function(_0x32fea2,_0x14d78a){
this['font']='undefined'!=typeof _0x32fea2?_0x32fea2:this['font'];
this['fontSize']=isNaN(_0x14d78a)?this['size']:_0x14d78a;
this['div']['style']['fontFamily']=this['font'];
this['div']['style']['fontSize']=this['fontSize']+'px';

},'getTextSize':function(_0x5b52c9,_0x267e57,_0x113ed2){
this['setFont'](_0x267e57,_0x113ed2);
this['div']['style']['display']='block';
this['div']['innerHTML']=_0x5b52c9;
_0x5b52c9=Math['ceil'](this['div']['offsetWidth']);
_0x267e57=Math['ceil'](this['div']['offsetHeight']);
this['div']['style']['display']='none';
return{
'width':_0x5b52c9,'height':_0x267e57
};

},'wrapToWidth':function(_0x465cfa,_0x297f9e,_0x6fe182,_0x4684dc){
for(var _0x1b45df={

},_0x26edcb=_0x465cfa['split']('\x20'),_0x39817e=[];
_0x26edcb['length'];
)_0x39817e['push'](_0x26edcb['pop']());
var _0x1192f0=0x0,_0x57ab8f=0x0,_0x5d3f6e='';
if(0x1==_0x39817e['length']){
_0x5d3f6e=_0x465cfa;
_0x465cfa=this['getTextSize'](_0x5d3f6e,_0x297f9e,_0x6fe182);
_0x57ab8f=_0x465cfa['height'];
for(_0x1192f0=_0x465cfa['width'];
_0x1192f0>_0x4684dc;
)_0x6fe182-=0.5,_0x465cfa=this['getTextSize'](_0x5d3f6e,_0x297f9e,_0x6fe182),_0x1192f0=_0x465cfa['width'],_0x57ab8f=_0x465cfa['height'];
_0x1b45df['fontSize']=_0x6fe182;

}else for(var _0x5940c2=0x0;
_0x39817e['length'];
){
var _0x2c0783=_0x39817e[_0x39817e['length']-0x1];
0x0<_0x5d3f6e['length']&&(_0x2c0783='\x20'+_0x2c0783);
var _0x5a08f5=_0x5d3f6e+_0x2c0783;
_0x465cfa=this['getTextSize'](_0x5a08f5,_0x297f9e,_0x6fe182);
if('\x20/n'==_0x2c0783&&!0x1==this['isIgnoreEnter'])_0x5a08f5=_0x5a08f5['substring'](0x0,_0x5a08f5['indexOf']('\x20/n')),_0x26edcb['push'](_0x5a08f5),_0x5d3f6e='',_0x39817e['pop']();
else if(_0x465cfa['width']<_0x4684dc)'\x20/n'!=_0x2c0783&&(_0x5d3f6e+=_0x2c0783),_0x1192f0<_0x465cfa['width']&&(_0x1192f0=_0x465cfa['width']),_0x57ab8f<_0x465cfa['height']&&(_0x57ab8f=_0x465cfa['height']),_0x39817e['pop']();
else{
if(''==_0x5d3f6e){
_0x5d3f6e+=_0x2c0783;
for(_0x465cfa=this['getTextSize'](_0x5d3f6e,_0x297f9e,_0x6fe182);
_0x465cfa['width']>_0x4684dc;
)_0x6fe182-=0.5,_0x465cfa=this['getTextSize'](_0x5d3f6e,_0x297f9e,_0x6fe182);
_0x1b45df['fontSize']=_0x6fe182;

}_0x26edcb['push'](_0x5d3f6e);
_0x5d3f6e='';
_0x5940c2++;

}if(0x32<_0x5940c2)break;

}_0x26edcb['push'](_0x5d3f6e);
_0x1b45df['text']=_0x26edcb;
_0x1b45df['width']=_0x1192f0;
_0x1b45df['height']=_0x57ab8f;
return _0x1b45df;

},'getHighestWidth':function(_0x7af4ca,_0x35fcf0,_0x2337fb){
for(var _0x463b41=0x0,_0x4e7881=0x0;
_0x4e7881<_0x7af4ca['length'];
_0x4e7881++){
var _0x296522=this['getTextSize'](_0x7af4ca[_0x4e7881],_0x35fcf0,_0x2337fb);
_0x296522>_0x463b41&&(_0x463b41=_0x296522);

}return _0x463b41;

},'wrapToBox':function(_0x58d637,_0x1c5ac9,_0x23a53e,_0x3a9abb,_0x160721){
for(var _0x135df1=this['wrapToWidth'](_0x58d637,_0x1c5ac9,_0x23a53e,_0x3a9abb),_0x3dc6d6=_0x135df1['text']['length']*_0x135df1['height'];
_0x3dc6d6>_0x160721;
)_0x23a53e-=0.5,_0x135df1=this['wrapToWidth'](_0x58d637,_0x1c5ac9,_0x23a53e,_0x3a9abb),_0x3dc6d6=_0x135df1['text']['length']*_0x135df1['height'];
_0x135df1['fontSize']||(_0x135df1['fontSize']=_0x23a53e);
return _0x135df1;

},'drawTextList':function(_0x45f84e,_0x33bfb5,_0x2a895f,_0xf33575){
if(_0x45f84e['text']&&_0x45f84e['text']['length']&&!(0x0>=_0x45f84e['text']['length'])){
var _0xbe10b4=ig['system']['context'];
_0xbe10b4['font']=_0x45f84e['fontSize']+'px\x20'+this['font'];
var _0x1779e5=0x0,_0x1f2085=0x0;
ig['game']&&!0x1!=ig['game']['detectIE']()&&(_0x1f2085=0.3*-_0x45f84e['fontSize']);
for(var _0x35a941=0x0;
_0x35a941<_0x45f84e['text']['length'];
_0x35a941++)_0xbe10b4['fillText'](_0x45f84e['text'][_0x35a941],_0x33bfb5,_0x2a895f+_0x1779e5+_0x1f2085),_0x1779e5+=_0x45f84e['height']+_0xf33575;

}
},'getWrappedTextResult':function(_0x596027,_0x5a8de0,_0x2f1558,_0x619c34,_0x2c1850){
return this['wrapToBox'](_0x596027,this['font'],this['fontSize'],_0x5a8de0-_0x619c34,_0x2f1558-_0x2c1850);

},'drawTextWrapToBox':function(_0xb74d5f,_0x4eb425,_0x1f9378){
var _0x43c600=ig['system']['context'];
_0x43c600['textBaseline']='top';
_0x43c600['textAlign']='left';
this['drawTextList'](_0xb74d5f,_0x4eb425,_0x1f9378,0x2);

},'drawTextWrapToBoxMid':function(_0x39d113,_0x3a08b2,_0x5fbeb5){
if(_0x39d113){
var _0x162aa6=ig['system']['context'];
_0x162aa6['textBaseline']='top';
_0x162aa6['textAlign']='center';
this['drawTextList'](_0x39d113,_0x3a08b2,_0x5fbeb5-(_0x39d113['height']*_0x39d113['text']['length']+0x2*(_0x39d113['text']['length']-0x1))/0x2,0x2);

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameobjects.equation-window')['requires']('impact.entity','plugins.text-ctx-addon')['defines'](function(){
EntityEquationWindow=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'window':new ig['Image']('media/graphics/sprites/card-frame.png'),'temptext':'','text':'','_Fontsize':0x3c,'fontsize':0x3c,'font':'montserrat','textAddon':new ig['TextCtxAddon'](),'zIndex':0x270f,'visible':!0x0,'size':{
'x':0x173,'y':0xcc
},'init':function(_0x543970,_0x185b8b,_0x4a8a3b){
this['parent'](_0x543970,_0x185b8b,_0x4a8a3b);
ig['global']['wm']||(this['_POS']={
'x':_0x543970,'y':_0x185b8b
},this['control']=_0x4a8a3b['control'],this['temptext']=this['text']='temp');

},'update':function(){
this['parent']();
this['temptext']!=this['text']&&(this['fontsize']=this['_Fontsize'],this['resizeText']());

},'hide':function(){
this['visible']=!0x1;

},'show':function(){
this['visible']=!0x0;

},'resizeText':function(){
for(var _0x58a65e=this['textAddon']['getTextSize'](this['text'],this['font'],this['fontsize']);
_0x58a65e['width']>this['size']['x']-0x32||_0x58a65e['height']>this['size']['y']-0x32;
)this['fontsize']--,_0x58a65e=this['textAddon']['getTextSize'](this['text'],this['font'],this['fontsize']);

},'draw':function(){
this['parent']();
if(this['visible']){
this['window']['draw'](this['pos']['x'],this['pos']['y']);
var _0x191088=ig['system']['context'];
_0x191088['save']();
_0x191088['font']=this['fontsize']+'px\x20'+this['font'];
_0x191088['fillStyle']='#FFFFFF';
_0x191088['textAlign']='center';
_0x191088['textBaseline']='middle';
_0x191088['fillText'](this['text'],this['pos']['x']+this['size']['x']/0x2+0x6,this['pos']['y']+this['size']['y']/0x2);
_0x191088['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-pause')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPause=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'zIndex':0x2711,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/btn-pause.png',0x30,0x30),'size':{
'x':0x30,'y':0x30
},'control':null,'anchor':{
'x':0.5,'y':0.5
},'visible':!0x0,'name':'pausebutton','init':function(_0x2717bc,_0x16d498,_0x117310){
this['parent'](_0x2717bc,_0x16d498,_0x117310);
this['_POS']={
'x':_0x2717bc,'y':_0x16d498
};
ig['global']['wm']||(this['addAnim']('on',0x1,[0x0]),this['addAnim']('off',0x1,[0x1]),this['currentAnim']=this['anims']['on'],this['control']=_0x117310['control']);

},'hide':function(){
this['visible']=!0x1;
this['currentAnim']=this['anims']['off'];

},'show':function(){
this['visible']=!0x0;
this['currentAnim']=this['anims']['on'];

},'draw':function(){
this['parent']();

},'clicked':function(){
this['visible']&&(this['isClick']=!0x0,this['pos']['y']=this['_POS']['y']+0x2);

},'clicking':function(){

},'released':function(){
this['isClick']=!0x1;
this['visible']&&(this['pos']['y']=this['_POS']['y'],this['hide'](),ig['soundHandler']['sfxPlayer']['play']('btnClickSound'),this['control']['changestate']('pause'));

},'leave':function(){
this['isClick']&&this['released']();

},'releasedOutside':function(){
this['released']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-resume')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonResume=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'zIndex':0x2711,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/btn-play.png',0x50,0x50),'size':{
'x':0x50,'y':0x50
},'control':null,'anchor':{
'x':0.5,'y':0.5
},'visible':!0x0,'name':'resumebutton','init':function(_0x4a65f7,_0x5c797c,_0x4af5e1){
this['parent'](_0x4a65f7,_0x5c797c,_0x4af5e1);
this['_POS']={
'x':_0x4a65f7,'y':_0x5c797c
};
ig['global']['wm']||(this['addAnim']('on',0x1,[0x0]),this['addAnim']('off',0x1,[0x1]),this['currentAnim']=this['anims']['on'],this['control']=_0x4af5e1['control']);

},'hide':function(){
this['visible']=!0x1;
this['currentAnim']=this['anims']['off'];

},'show':function(){
this['visible']=!0x0;
this['currentAnim']=this['anims']['on'];

},'draw':function(){
this['parent']();

},'clicked':function(){
this['visible']&&(this['isClick']=!0x0,this['pos']['y']=this['_POS']['y']+0x2);

},'clicking':function(){

},'released':function(){
this['isClick']=!0x1;
this['visible']&&(this['pos']['y']=this['_POS']['y'],this['hide'](),ig['soundHandler']['sfxPlayer']['play']('btnClickSound'),this['control']['changestate']('gameplay'));

},'leave':function(){
this['isClick']&&this['released']();

},'releasedOutside':function(){
this['released']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-equal')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonEqual=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'zIndex':0x2711,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/equal-sign.png',0x57,0x56),'size':{
'x':0x57,'y':0x56
},'control':null,'anchor':{
'x':0.5,'y':0.5
},'visible':!0x0,'name':'equalbutton','init':function(_0x20208b,_0x33c63e,_0xf251b3){
this['parent'](_0x20208b,_0x33c63e,_0xf251b3);
this['_POS']={
'x':_0x20208b,'y':_0x33c63e
};
this['control']=_0xf251b3['control'];
ig['global']['wm']||(this['addAnim']('on',0x1,[0x0]),this['addAnim']('off',0x1,[0x1]),this['currentAnim']=this['anims']['on']);

},'hide':function(){
this['visible']=!0x1;
this['currentAnim']=this['anims']['off'];

},'show':function(){
this['visible']=!0x0;
this['currentAnim']=this['anims']['on'];

},'draw':function(){
this['parent']();

},'clicked':function(){
this['visible']&&(this['pos']['y']=this['_POS']['y']+0x2);
this['control']['inputEqual']();

},'clicking':function(){

},'released':function(){
this['pos']['y']=this['_POS']['y'];

},'hover':function(){
this['visible']&&(this['pos']['y']=this['_POS']['y']-0x1);

},'leave':function(){
this['released']();

},'releasedOutside':function(){
this['released']();

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-left')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonLeft=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'zIndex':0x2711,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/leftside-sign.png',0x57,0x56),'size':{
'x':0x57,'y':0x56
},'control':null,'anchor':{
'x':0.5,'y':0.5
},'visible':!0x0,'name':'playbutton','init':function(_0x39bccd,_0x426e4f,_0x4d5c94){
this['parent'](_0x39bccd,_0x426e4f,_0x4d5c94);
this['_POS']={
'x':_0x39bccd,'y':_0x426e4f
};
this['control']=_0x4d5c94['control'];
ig['global']['wm']||(this['addAnim']('on',0x1,[0x0]),this['addAnim']('off',0x1,[0x1]),this['currentAnim']=this['anims']['on']);

},'hide':function(){
this['visible']=!0x1;
this['currentAnim']=this['anims']['off'];

},'show':function(){
this['visible']=!0x0;
this['currentAnim']=this['anims']['on'];

},'draw':function(){
this['parent']();

},'clicked':function(){
this['visible']&&(this['pos']['y']=this['_POS']['y']+0x2);
this['control']['inputLeft']();

},'clicking':function(){

},'released':function(){
this['pos']['y']=this['_POS']['y'];

},'hover':function(){
this['visible']&&(this['pos']['y']=this['_POS']['y']-0x1);

},'leave':function(){
this['released']();

},'releasedOutside':function(){
this['released']();

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-right')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonRight=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'zIndex':0x2711,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/rightside-sign.png',0x57,0x56),'size':{
'x':0x57,'y':0x56
},'control':null,'anchor':{
'x':0.5,'y':0.5
},'visible':!0x0,'name':'playbutton','init':function(_0x560e8b,_0x116bff,_0x2a643e){
this['parent'](_0x560e8b,_0x116bff,_0x2a643e);
this['_POS']={
'x':_0x560e8b,'y':_0x116bff
};
this['control']=_0x2a643e['control'];
ig['global']['wm']||(this['addAnim']('on',0x1,[0x0]),this['addAnim']('off',0x1,[0x1]),this['currentAnim']=this['anims']['on'],this['tween1']=this['tween']({
'currentAnim':{
'alpha':0.2
}
},0.8,'Linear'),this['tween2']=this['tween']({
'currentAnim':{
'alpha':0x1
}
},0.8,'Linear'),this['tween2delay']=this['tween']({
'currentAnim':{
'alpha':0x1
}
},0.4,'Linear'),this['tween1']['chain'](this['tween2']),this['tween2']['chain'](this['tween2delay']),this['tween2delay']['chain'](this['tween1']));

},'hide':function(){
this['visible']=!0x1;
this['currentAnim']=this['anims']['off'];

},'show':function(){
this['visible']=!0x0;
this['currentAnim']=this['anims']['on'];

},'tutorialPulse':function(){
this['tween1']['start']();

},'stopPulse':function(){
this['stopTweens']();
this['currentAnim']['alpha']=0x1;

},'draw':function(){
this['parent']();

},'clicked':function(){
this['visible']&&(this['pos']['y']=this['_POS']['y']+0x2);
this['control']['inputRight']();

},'clicking':function(){

},'released':function(){
this['pos']['y']=this['_POS']['y'];

},'hover':function(){
this['visible']&&(this['pos']['y']=this['_POS']['y']-0x1);

},'leave':function(){
this['released']();

},'releasedOutside':function(){
this['released']();

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controls.game-control')['requires']('impact.entity','game.entities.buttons.button-home','game.entities.buttons.button-replay','game.entities.buttons.button-sound','game.entities.gameobjects.random-quiz-gen','game.entities.gameobjects.score-board','game.entities.gameobjects.score-dot','game.entities.gameobjects.timer-window','game.entities.gameobjects.equation-window','game.entities.buttons.button-pause','game.entities.buttons.button-resume','game.entities.buttons.button-equal','game.entities.buttons.button-left','game.entities.buttons.button-right')['defines'](function(){
EntityGameControl=ig['Entity']['extend']({
'zIndex':0x3,'size':new Vector2(0x14,0x14),'testEnt':null,'tween':null,'quizgen':null,'answertext':'','leftwindow':null,'rightwindow':null,'equalwindow':null,'homebutton':null,'replaybutton':null,'soundbutton':null,'textAddon':new ig['TextCtxAddon'](),'level':0x1,'sublevel':0x1,'score':0x0,'correct':0x0,'state':'gameplay','over':!0x1,'bg':new ig['Image']('media/graphics/sprites/bg.png'),'correctImg':new ig['Image']('media/graphics/sprites/correct.png'),'incorrectImg':new ig['Image']('media/graphics/sprites/incorrect.png'),'inputEnable':!0x0,'init':function(_0x5339c1,_0x4ae054,_0x484000){
this['parent'](_0x5339c1,_0x4ae054,_0x484000);
ig['global']['wm']||(this['quizgen']=ig['game']['spawnEntity'](EntityRandomQuizGen,0x0,0x0),ig['input']['bind'](ig['KEY']['RIGHT_ARROW'],'InputRight'),ig['input']['bind'](ig['KEY']['LEFT_ARROW'],'InputLeft'),ig['input']['bind'](ig['KEY']['DOWN_ARROW'],'InputEqual'),this['sublevel']=this['level']=0x1,this['score']=0x0,this['scoredot']=ig['game']['spawnEntity'](EntityScoreDot,0x18,0x22,{
'control':this
}),this['scoreboard']=ig['game']['spawnEntity'](EntityScoreBoard,ig['system']['width']/0x2-0x14,0x22,{
'control':this
}),this['timer']=new ig['Timer'](),this['resetTimer'](),this['timerwindow']=ig['game']['spawnEntity'](EntityTimerWindow,ig['system']['width']/0x2+0xd2,0x22,{
'control':this
}),this['leftwindow']=ig['game']['spawnEntity'](EntityEquationWindow,ig['system']['width']/0x2-0xc8-185.5,ig['system']['height']/0x2-0x66,{
'control':this,'side':'left'
}),this['rightwindow']=ig['game']['spawnEntity'](EntityEquationWindow,ig['system']['width']/0x2+0xc8-185.5,ig['system']['height']/0x2-0x66,{
'control':this,'side':'right'
}),this['equalbtn']=ig['game']['spawnEntity'](EntityButtonEqual,ig['system']['width']/0x2-0x2b,ig['system']['height']/0x2+0x8a,{
'control':this
}),this['leftbtn']=ig['game']['spawnEntity'](EntityButtonLeft,ig['system']['width']/0x2-0x2b-0xc8,ig['system']['height']/0x2+0x8a,{
'control':this
}),this['rightbtn']=ig['game']['spawnEntity'](EntityButtonRight,ig['system']['width']/0x2-0x2b+0xc8,ig['system']['height']/0x2+0x8a,{
'control':this
}),this['pausebtn']=ig['game']['spawnEntity'](EntityButtonPause,ig['system']['width']-0xa-0x30,0xa,{
'control':this
}),this['leftwindow']['text']=this['quizgen']['questionLeft'],this['rightwindow']['text']=this['quizgen']['questionRight'],this['answertext']='Temporaly',this['changestate']('tutorial'));

},'resetTimer':function(){
this['timer']['set'](0x3c);

},'ready':function(){
this['parent']();
console['log']('ready');

},'changestate':function(_0x313ebd){
this['state']=_0x313ebd;
switch(_0x313ebd){
case'tutorial':this['timer']['pause']();
this['quizgen']['generateTutorQuiz'](0x1);
this['leftwindow']['text']=this['quizgen']['questionLeft'];
this['rightwindow']['text']=this['quizgen']['questionRight'];
this['tutorialPulseTimer']=new ig['Timer']();
this['tutorialPulseTimer']['set'](0x5);
this['changestate']('gameplay');
break;
case'gameplay':this['leftwindow']['show']();
this['rightwindow']['show']();
this['scoreboard']['show']();
this['scoredot']['show']();
this['timerwindow']['show']();
this['leftbtn']['show']();
this['rightbtn']['show']();
this['equalbtn']['show']();
this['pausebtn']['show']();
this['pausehomebutton']&&(this['pausehomebutton']['kill'](),this['pausereplaybutton']['kill'](),this['pauseresumebutton']['kill']());
this['timer']['unpause']();
break;
case'over':this['leftwindow']['kill']();
this['rightwindow']['kill']();
this['scoreboard']['kill']();
this['scoredot']['kill']();
this['timerwindow']['kill']();
this['leftbtn']['kill']();
this['rightbtn']['kill']();
this['equalbtn']['kill']();
this['pausebtn']['kill']();
this['gameover']=!0x0;
setTimeout(function(){
this['pausehomebutton']&&this['pausehomebutton']['kill']();
this['pausereplaybutton']&&this['pausereplaybutton']['kill']();
this['pauseresumebutton']&&this['pauseresumebutton']['kill']();
this['homebutton']=ig['game']['spawnEntity'](EntityButtonHome,ig['system']['width']/0x2-0x28-0x78,ig['system']['height']/0x2+0x6e);
this['replaybutton']=ig['game']['spawnEntity'](EntityButtonReplay,ig['system']['width']/0x2-0x28,ig['system']['height']/0x2+0x6e);
this['mutebutton']=ig['game']['spawnEntity'](EntityButtonSound,ig['system']['width']/0x2-0x28+0x78,ig['system']['height']/0x2+0x6e);

}['bind'](this),0x32);
break;
case'pause':this['timer']['pause'](),this['leftwindow']['hide'](),this['rightwindow']['hide'](),this['scoreboard']['hide'](),this['scoredot']['hide'](),this['timerwindow']['hide'](),this['leftbtn']['hide'](),this['rightbtn']['hide'](),this['equalbtn']['hide'](),setTimeout(function(){
this['pausehomebutton']=ig['game']['spawnEntity'](EntityButtonHome,ig['system']['width']/0x2-0x28-0x78,ig['system']['height']/0x2+0x46);
this['pausereplaybutton']=ig['game']['spawnEntity'](EntityButtonReplay,ig['system']['width']/0x2-0x28,ig['system']['height']/0x2+0x46);
this['pauseresumebutton']=ig['game']['spawnEntity'](EntityButtonResume,ig['system']['width']/0x2-0x28+0x78,ig['system']['height']/0x2+0x46,{
'control':this
});

}['bind'](this),0x32);

}
},'update':function(){
this['parent']();
this['timerwindow']['timeleft']=-Math['floor'](this['timer']['delta']());
switch(this['state']){
case'gameplay':!this['rightbuttonpulsed']&&0x0<this['tutorialPulseTimer']['delta']()&&(this['rightbuttonpulsed']=!0x0,this['rightbtn']['tutorialPulse']()),0x0<this['timer']['delta']()&&this['changestate']('over'),ig['input']['pressed']('InputEqual')&&this['inputEqual'](),ig['input']['pressed']('InputLeft')&&this['inputLeft'](),ig['input']['pressed']('InputRight')&&this['inputRight']();

}
},'inputLeft':function(){
this['inputEnable']&&'gameplay'==this['state']&&(this['disabledInput'](),this['quizgen']['leftnum']>this['quizgen']['rightnum']?this['correctAnswerProcess']():this['incorrectAnswerProcess']());

},'inputRight':function(){
this['inputEnable']&&('tutorial'==this['state']?this['tutorialAnswerProcess']():'gameplay'==this['state']&&(this['disabledInput'](),this['quizgen']['leftnum']<this['quizgen']['rightnum']?this['correctAnswerProcess']():this['incorrectAnswerProcess']()));

},'inputEqual':function(){
this['inputEnable']&&('tutorial'==this['state']?this['tutorialWrongAnswerProcess']():'gameplay'==this['state']&&(this['disabledInput'](),this['quizgen']['leftnum']==this['quizgen']['rightnum']?this['correctAnswerProcess']():this['incorrectAnswerProcess']()));

},'tutorialAnswerProcess':function(){
this['rightbuttonpulsed']&&this['rightbtn']['stopPulse']();
this['showTutorCorrect']=!0x0;
ig['soundHandler']['sfxPlayer']['play']('gmpCorrectSound');
setTimeout(function(){
this['showTutorCorrect']=!0x1;
this['enabledInput']();

}['bind'](this),0x1f4);

},'tutorialWrongAnswerProcess':function(){
this['incorrectAnswerProcess']();

},'correctAnswerProcess':function(){
this['rightbuttonpulsed']&&this['rightbtn']['stopPulse']();
this['score']+=this['level'];
this['correct']++;
this['showCorrect']=!0x0;
this['leftwindow']['text']=this['quizgen']['leftnum'];
this['rightwindow']['text']=this['quizgen']['rightnum'];
ig['soundHandler']['sfxPlayer']['play']('gmpCorrectSound');
this['over']&&0x5<=this['sublevel']&&this['pausebtn']['hide']();
setTimeout(function(){
this['showCorrect']=!0x1;
this['enabledInput']();
this['processLevel'](!0x0);

}['bind'](this),0x1f4);

},'incorrectAnswerProcess':function(){
this['rightbuttonpulsed']&&this['rightbtn']['stopPulse']();
this['showInCorrect']=this['over']=!0x0;
this['leftwindow']['text']=this['quizgen']['leftnum'];
this['rightwindow']['text']=this['quizgen']['rightnum'];
ig['soundHandler']['sfxPlayer']['play']('gmpInCorrectSound');
this['over']&&0x5<=this['sublevel']&&this['pausebtn']['hide']();
setTimeout(function(){
this['showInCorrect']=!0x1;
this['enabledInput']();
this['processLevel'](!0x1);

}['bind'](this),0x3e8);

},'enabledInput':function(){
this['inputEnable']=!0x0;

},'disabledInput':function(){
this['inputEnable']=!0x1;

},'processLevel':function(_0x4e968e){
this['scoreboard']['setScore'](0x64*this['score']);
this['scoredot']['setScore'](this['sublevel'],_0x4e968e,this['level']);
this['sublevel']++;
if(0x5<this['sublevel']){
if(this['over']){
this['changestate']('over');
return;

}this['sublevel']=0x1;
this['level']++;
this['scoredot']['setScore'](0x0,!0x1,this['level']);
this['resetTimer']();

}this['quizgen']['generateQuiz'](this['level']);
this['leftwindow']['text']=this['quizgen']['questionLeft'];
this['rightwindow']['text']=this['quizgen']['questionRight'];

},'correctPerAllQuiz':function(){
return this['correct']+'/'+0x5*this['level'];

},'accuracy':function(){
return(0x64*(this['correct']/(0x5*this['level'])))['toFixed'](0x0)+'%';

},'draw':function(){
this['parent']();
ig['global']['wm']?this['bg']['draw'](0x0-ig['editor']['screen']['x'],0x0-ig['editor']['screen']['y']):this['bg']['draw'](0x0,0x0);
var _0x1d4c61=ig['system']['context'];
_0x1d4c61['save']();
switch(this['state']){
case'tutorial':_0x1d4c61['fillStyle']='#FFFFFF';
_0x1d4c61['textAlign']='center';
_0x1d4c61['textBaseline']='middle';
_0x1d4c61['font']='bold\x2020px\x20Arial';
_0x1d4c61['font']='bold\x2028px\x20Arial';
_0x1d4c61['fillText'](_STRINGS['Game']['GameplayGuidance'],ig['system']['width']/0x2,ig['system']['height']/0x2-0x96);
this['showTutorCorrect']&&this['correctImg']['draw'](ig['system']['width']/0x2-this['correctImg']['width']/0x2,ig['system']['height']/0x2-this['correctImg']['height']/0x2);
this['showTutorInCorrect']&&this['incorrectImg']['draw'](ig['system']['width']/0x2-this['incorrectImg']['width']/0x2,ig['system']['height']/0x2-this['incorrectImg']['height']/0x2);
break;
case'gameplay':_0x1d4c61['font']='bold\x2028px\x20Arial';
_0x1d4c61['fillStyle']='#FFFFFF';
_0x1d4c61['textAlign']='center';
_0x1d4c61['textBaseline']='middle';
_0x1d4c61['fillText'](_STRINGS['Game']['GameplayGuidance'],ig['system']['width']/0x2,ig['system']['height']/0x2-0x96);
_0x1d4c61['textAlign']='center';
this['showCorrect']&&this['correctImg']['draw'](ig['system']['width']/0x2-this['correctImg']['width']/0x2,ig['system']['height']/0x2-this['correctImg']['height']/0x2);
this['showInCorrect']&&this['incorrectImg']['draw'](ig['system']['width']/0x2-this['incorrectImg']['width']/0x2,ig['system']['height']/0x2-this['incorrectImg']['height']/0x2);
break;
case'over':_0x1d4c61['fillStyle']='#000000';
_0x1d4c61['globalAlpha']=0.2;
_0x1d4c61['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
_0x1d4c61['globalAlpha']=0x1;
_0x1d4c61['fillStyle']='#FFFFFF';
_0x1d4c61['textAlign']='center';
_0x1d4c61['textBaseline']='middle';
_0x1d4c61['font']='80px\x20bertonroman';
_0x1d4c61['fillText'](_STRINGS['Results']['Gameover'],ig['system']['width']/0x2,ig['system']['height']/0x2-0x8c);
_0x1d4c61['font']='38px\x20montserrat';
_0x1d4c61['textAlign']='right';
_0x1d4c61['fillText'](_STRINGS['Game']['Score']+':',ig['system']['width']/0x2,ig['system']['height']/0x2-0x46);
_0x1d4c61['fillText'](_STRINGS['Results']['Level']+':',ig['system']['width']/0x2,ig['system']['height']/0x2-0x19);
_0x1d4c61['fillText'](_STRINGS['Results']['Correct']+':',ig['system']['width']/0x2,ig['system']['height']/0x2+0x19);
_0x1d4c61['fillText'](_STRINGS['Results']['Accuracy']+':',ig['system']['width']/0x2,ig['system']['height']/0x2+0x46);
_0x1d4c61['textAlign']='left';
_0x1d4c61['fillText'](0x1f4*this['score'],ig['system']['width']/0x2+0x1e,ig['system']['height']/0x2-0x46);
_0x1d4c61['fillText'](this['level'],ig['system']['width']/0x2+0x1e,ig['system']['height']/0x2-0x19);
_0x1d4c61['fillText'](this['correctPerAllQuiz'](),ig['system']['width']/0x2+0x1e,ig['system']['height']/0x2+0x19);
_0x1d4c61['fillText'](this['accuracy'](),ig['system']['width']/0x2+0x1e,ig['system']['height']/0x2+0x46);
_0x1d4c61['font']='18px\x20montserrat';
_0x1d4c61['textAlign']='center';
_0x1d4c61['textBaseline']='middle';
_0x1d4c61['fillText'](_STRINGS['Results']['Tip'],ig['system']['width']/0x2,ig['system']['height']/0x2+0xe1);
break;
case'pause':_0x1d4c61['font']='bold\x2056px\x20montserrat',_0x1d4c61['fillStyle']='#FFFFFF',_0x1d4c61['textAlign']='center',_0x1d4c61['textBaseline']='middle',_0x1d4c61['fillText'](_STRINGS['Game']['Pause'],ig['system']['width']/0x2,ig['system']['height']/0x2-0x32);

}_0x1d4c61['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.gameplay')['requires']('impact.image','game.entities.pointer','game.entities.controls.game-control')['defines'](function(){
LevelGameplay={
'entities':[{
'type':'EntityPointer','x':0x1bc,'y':0xc0
},{
'type':'EntityGameControl','x':0x0,'y':0x0
}],'layer':[]
};
LevelGameplayResources=[];

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-play')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPlay=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'zIndex':0x2711,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/btn-home-play.png',0x6e,0x6e),'size':{
'x':0x6e,'y':0x6e
},'control':null,'anchor':{
'x':0.5,'y':0.5
},'visible':!0x0,'name':'playbutton','init':function(_0x340d7c,_0x4d25,_0x14de65){
this['parent'](_0x340d7c,_0x4d25,_0x14de65);
this['_POS']={
'x':_0x340d7c,'y':_0x4d25
};
ig['global']['wm']||(this['addAnim']('on',0x1,[0x0]),this['addAnim']('off',0x1,[0x1]),this['currentAnim']=this['anims']['on']);

},'hide':function(){
this['visible']=!0x1;
this['currentAnim']=this['anims']['off'];

},'show':function(){
this['visible']=!0x0;
this['currentAnim']=this['anims']['on'];

},'draw':function(){
this['parent']();

},'clicked':function(){
this['visible']&&(this['pos']['y']=this['_POS']['y']+0x2);

},'clicking':function(){

},'released':function(){
this['visible']&&(this['pos']['y']=this['_POS']['y'],this['hide'](),ig['soundHandler']['sfxPlayer']['play']('btnClickSound'),ig['game']['director']['jumpTo'](LevelGameplay));

},'releasedOutside':function(){
this['released']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controls.home-control')['requires']('impact.entity','game.entities.buttons.button-play','game.entities.buttons.button-sound')['defines'](function(){
EntityHomeControl=ig['Entity']['extend']({
'zIndex':0x14,'size':new Vector2(0x14,0x14),'bg':new ig['Image']('media/graphics/sprites/bg.png'),'logo':new ig['Image']('media/graphics/sprites/logo.png'),'testEnt':null,'tween':null,'init':function(_0x1a5f6,_0x52621e,_0x26e014){
this['parent'](_0x1a5f6,_0x52621e,_0x26e014);
ig['global']['wm']||(ig['game']['spawnEntity'](ig['FullscreenButton'],0x23,0x23,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
}),this['logo']['anchor']={
'x':0.5,'y':0.5
},this['spawnButton']());

},'ready':function(){
this['parent']();
console['log']('ready');

},'spawnButton':function(){
this['PlayButton']=ig['game']['spawnEntity'](EntityButtonPlay,ig['system']['width']/0x2-0x37,0.805*ig['system']['height']-0x37,{
'control':this
});
this['MuteButton']=ig['game']['spawnEntity'](EntityButtonSound,ig['system']['width']/0x2+0xa5,0.9*ig['system']['height']-0x37);
this['spawnMoregamesButton']();

},'spawnMoregamesButton':function(){
this['MoregamesButton']=ig['game']['spawnEntity'](EntityButtonMoreGames,0.25*ig['system']['width'],0.8*ig['system']['height']);
ig['game']['showOverlay'](['more-games']);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
ig['global']['wm']?this['bg']['draw'](0x0-ig['editor']['screen']['x'],0x0-ig['editor']['screen']['y']):this['bg']['draw'](0x0,0x0);
this['logo']['draw'](ig['system']['width']/0x2-0xc9,ig['system']['height']/0x2-0x66-0x28);

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.home')['requires']('impact.image','game.entities.pointer','game.entities.controls.home-control')['defines'](function(){
LevelHome={
'entities':[{
'type':'EntityPointer','x':0x260,'y':0x78
},{
'type':'EntityHomeControl','x':0x0,'y':0x0
}],'layer':[]
};
LevelHomeResources=[];

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.gameplay','game.levels.home')['defines'](function(){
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
'name':'Numbers-Challenge','version':'1.0.0','frameworkVersion':'1.0.10','sessionData':{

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
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x40ca8c=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x40ca8c,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x40ca8c);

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

}catch(_0x499c4e){
console['log'](_0x499c4e);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
if(!ig['game']['load']('mute')){
ig['soundHandler']['unmuteAll'](!![]);

}else{
ig['soundHandler']['muteAll'](!![]);

}this['director']=new ig['Director'](this,[LevelOpening,LevelHome,LevelGameplay]);
if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x58cb33){
console['log'](_0x58cb33);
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

},'showOverlay':function(_0x2bcaa2){
for(i=0x0;
i<_0x2bcaa2['length'];
i++){
if($('#'+_0x2bcaa2[i]))$('#'+_0x2bcaa2[i])['show']();
if(document['getElementById'](_0x2bcaa2[i]))document['getElementById'](_0x2bcaa2[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x3e0952){
for(i=0x0;
i<_0x3e0952['length'];
i++){
if($('#'+_0x3e0952[i]))$('#'+_0x3e0952[i])['hide']();
if(document['getElementById'](_0x3e0952[i]))document['getElementById'](_0x3e0952[i])['style']['visibility']='hidden';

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
for(var _0x89d0a8=0x0;
_0x89d0a8<this['entities']['length'];
_0x89d0a8++){
if(this['entities'][_0x89d0a8]['ignorePause']){
this['entities'][_0x89d0a8]['update']();

}
}
},'checkWhilePaused':function(){
var _0x225420={

};
for(var _0x2ac07f=0x0;
_0x2ac07f<this['entities']['length'];
_0x2ac07f++){
var _0x32aec8=this['entities'][_0x2ac07f];
if(_0x32aec8['ignorePause']){
if(_0x32aec8['type']==ig['Entity']['TYPE']['NONE']&&_0x32aec8['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x32aec8['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x31c3d2={

},_0xe398b1=Math['floor'](_0x32aec8['pos']['x']/this['cellSize']),_0x516c60=Math['floor'](_0x32aec8['pos']['y']/this['cellSize']),_0xddb11e=Math['floor']((_0x32aec8['pos']['x']+_0x32aec8['size']['x'])/this['cellSize'])+0x1,_0x510332=Math['floor']((_0x32aec8['pos']['y']+_0x32aec8['size']['y'])/this['cellSize'])+0x1;
for(var _0x33e08f=_0xe398b1;
_0x33e08f<_0xddb11e;
_0x33e08f++){
for(var _0x4b5fdd=_0x516c60;
_0x4b5fdd<_0x510332;
_0x4b5fdd++){
if(!_0x225420[_0x33e08f]){
_0x225420[_0x33e08f]={

};
_0x225420[_0x33e08f][_0x4b5fdd]=[_0x32aec8];

}else if(!_0x225420[_0x33e08f][_0x4b5fdd]){
_0x225420[_0x33e08f][_0x4b5fdd]=[_0x32aec8];

}else{
var _0x4008ec=_0x225420[_0x33e08f][_0x4b5fdd];
for(var _0x15cd06=0x0;
_0x15cd06<_0x4008ec['length'];
_0x15cd06++){
if(_0x32aec8['touches'](_0x4008ec[_0x15cd06])&&!_0x31c3d2[_0x4008ec[_0x15cd06]['id']]){
_0x31c3d2[_0x4008ec[_0x15cd06]['id']]=!![];
ig['Entity']['checkPair'](_0x32aec8,_0x4008ec[_0x15cd06]);

}
}_0x4008ec['push'](_0x32aec8);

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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['__$']+_['$__']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x16613,_0x5a8447,_0x3c62f8){
var _0x415e94=_0x16613['canvas'];
_0x16613['clearRect'](0x0,0x0,_0x5a8447,_0x3c62f8);
_0x415e94['style']['display']='none';
_0x415e94['offsetHeight'];
_0x415e94['style']['display']='inherit';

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
},'debugCL':function(_0x4d2004){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x4d2004);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x4d2004);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x4d2004);

}this['debugLine']++;

}console['log'](_0x4d2004);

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
}
});
ig['domHandler']=null;
ig['domHandler']=new ig['DomHandler']();
ig['domHandler']['forcedDeviceDetection']();
ig['domHandler']['forcedDeviceRotation']();
ig['apiHandler']=new ig['ApiHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x29cfb2=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x29cfb2,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x29cfb2,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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
_=~[];
_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
};
_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'];
_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'];
_['$']=_['___'][_['$_']][_['$_']];
_['$'](_['$'](_['$$']+'\x22'+'!'+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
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

