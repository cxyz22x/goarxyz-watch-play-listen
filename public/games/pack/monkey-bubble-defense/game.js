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
'Settings':'Settings','Pause':'Pause','LevelSelect':'Level','Level':'Level','Tutorial':{
'Device':['Tap','Click'],'Info1':',\x20hold\x20and\x20drag\x20the','Info2':'screen\x20to\x20move\x20the\x20camera'
},'Ready':'Ready','Timer':'secs','Tower':{
'Upgrade':'Upgrade','Sell':'Sell','Priority':'Priority','TargetingSystem':{
'nearest':{
'info1':'Target\x20that','info2':'is\x20nearest','info3':'to\x20myself'
},'farthest':{
'info1':'Target\x20that','info2':'is\x20farthest','info3':'to\x20myself'
},'youngest':{
'info1':'Target\x20that','info2':'has\x20lived','info3':'the\x20shortest'
},'oldest':{
'info1':'Target\x20that','info2':'has\x20lived','info3':'the\x20oldest'
},'unknown':{
'info1':'Unknown','info2':'target','info3':'priority'
}
}
},'GameWin':'Level\x20Complete','GameOver':{
'Title':'Game\x20Over','Info1':'Bubbles\x20are\x20rampaging','Info2':'inside\x20your\x20base.','Score':'Score'
},'Defeated':{
'Title':'Defeat','Info1':'You\x20have\x20no\x20lives\x20left.','Info2':'Get\x20more\x20free\x20lives?'
},'FailedRV':'Ad\x20failed,\x20try\x20again'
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
},'RewardedVideo':{
'Enabled':!0x0,'Revives':0x1,'Recover':0x3
},'Versioning':{
'Version':'1.0.0','Build':'6','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'16px','FontFamily':'Arial','FillStyle':'#000000'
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
var _0x27d723=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x281c51=_0x27d723['MobileAdInGamePreroll'],_0x3b5783=_0x281c51+_0x27d723['MobileAdInGamePreroll2'],_0x27d723=_0x3b5783+_0x27d723['MobileAdInGamePreroll3'],_0x4f2802=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4f2802),_0x4f2802<=_0x281c51?this['selectedOverlayName']='MobileAdInGamePreroll':_0x4f2802<=_0x3b5783?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x4f2802<=_0x27d723&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x26c3da){
var _0x1736ce=_0x26c3da,_0x2aa273=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x1736ce+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x1736ce--,0x0>_0x1736ce&&(clearInterval(_0x2aa273),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x4e07a0=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0xb0b028=_0x4e07a0['MobileAdInGameHeader'],_0x37fe03=_0xb0b028+_0x4e07a0['MobileAdInGameHeader2'],_0x4e07a0=_0x37fe03+_0x4e07a0['MobileAdInGameHeader3'],_0x1228ef=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x1228ef),_0x1228ef<=_0xb0b028?this['selectedOverlayName']='MobileAdInGameHeader':_0x1228ef<=_0x37fe03?this['selectedOverlayName']='MobileAdInGameHeader2':_0x1228ef<=_0x4e07a0&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x42354f){
var _0x42ec39=setInterval(function(){
_0x42354f--,0x0>_0x42354f&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x42ec39));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x540b52=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x33b41f=_0x540b52['MobileAdInGameFooter'],_0x2130ea=_0x33b41f+_0x540b52['MobileAdInGameFooter2'],_0x540b52=_0x2130ea+_0x540b52['MobileAdInGameFooter3'],_0x567006=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x567006),_0x567006<=_0x33b41f?this['selectedOverlayName']='MobileAdInGameFooter':_0x567006<=_0x2130ea?this['selectedOverlayName']='MobileAdInGameFooter2':_0x567006<=_0x540b52&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x2d14d9){
var _0x30e929=setInterval(function(){
_0x2d14d9--,0x0>_0x2d14d9&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x30e929));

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
var _0x3c3a15=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x33d394=_0x3c3a15['MobileAdInGameEnd'],_0x2dc1a6=_0x33d394+_0x3c3a15['MobileAdInGameEnd2'],_0x3c3a15=_0x2dc1a6+_0x3c3a15['MobileAdInGameEnd3'],_0x3f76ce=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x3f76ce),_0x3f76ce<=_0x33d394?this['selectedOverlayName']='MobileAdInGameEnd':_0x3f76ce<=_0x2dc1a6?this['selectedOverlayName']='MobileAdInGameEnd2':_0x3f76ce<=_0x3c3a15&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x2cb7ab){
var _0x2633b9=_0x2cb7ab,_0x15aa60=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x2633b9+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x2633b9--,0x0>_0x2633b9&&(clearInterval(_0x15aa60),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x242597,_0x356f2c){
var _0x551363=(function(){
var _0x20e36d=!![];
return function(_0x4571bb,_0x431b8e){
var _0x539693=_0x20e36d?function(){
if(_0x431b8e){
var _0x4163e6=_0x431b8e['apply'](_0x4571bb,arguments);
return _0x431b8e=null,_0x4163e6;

}
}:function(){

};
return _0x20e36d=![],_0x539693;

};

}()),_0x45be28=_0x551363(this,function(){
var _0x1e2523;
try{
var _0x1a0446=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x1e2523=_0x1a0446();

}catch(_0x51af6a){
_0x1e2523=window;

}var _0x16b6fc=new RegExp('[KlGKDLPHLllAPPYzMUgHvxMiHJWGAMNNHgqBlzpXPNLHwMQIUCLIXAW]','g'),_0x3485a7='Kcdn-lfaGcKDLtorPHLy.lmarlketAPjPs.cYozmMUgHvxMiHJWGAMNNHgqBlzpXPNLHwMQIUCLIXAW'['replace'](_0x16b6fc,'')['split'](';
'),_0x109e85,_0x52fd26,_0x2527e1,_0x3ead1c,_0x1bfd7e=function(_0x18c553,_0x246a91,_0x31432b){
if(_0x18c553['length']!=_0x246a91)return![];
for(var _0x4d0ef6=0x0;
_0x4d0ef6<_0x246a91;
_0x4d0ef6++){
for(var _0x249001=0x0;
_0x249001<_0x31432b['length'];
_0x249001+=0x2){
if(_0x4d0ef6==_0x31432b[_0x249001]&&_0x18c553['charCodeAt'](_0x4d0ef6)!=_0x31432b[_0x249001+0x1])return![];

}
}return!![];

},_0x129657=function(_0x51753c,_0x4f42f2,_0x53d566){
return _0x1bfd7e(_0x4f42f2,_0x53d566,_0x51753c);

},_0x7043f0=function(_0x38ee05,_0x183fae,_0x34e601){
return _0x129657(_0x183fae,_0x38ee05,_0x34e601);

},_0x20f427=function(_0x39f176,_0x47c5e1,_0x48475a){
return _0x7043f0(_0x47c5e1,_0x48475a,_0x39f176);

};
for(var _0x10bf9a in _0x1e2523){
if(_0x1bfd7e(_0x10bf9a,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x109e85=_0x10bf9a;
break;

}
}for(var _0x4e6918 in _0x1e2523[_0x109e85]){
if(_0x20f427(0x6,_0x4e6918,[0x5,0x6e,0x0,0x64])){
_0x52fd26=_0x4e6918;
break;

}
}for(var _0x3544e6 in _0x1e2523[_0x109e85]){
if(_0x7043f0(_0x3544e6,[0x7,0x6e,0x0,0x6c],0x8)){
_0x2527e1=_0x3544e6;
break;

}
}if(!('~'>_0x52fd26))for(var _0x4abf01 in _0x1e2523[_0x109e85][_0x2527e1]){
if(_0x129657([0x7,0x65,0x0,0x68],_0x4abf01,0x8)){
_0x3ead1c=_0x4abf01;
break;

}
}if(!_0x109e85||!_0x1e2523[_0x109e85])return;
var _0x3b4c49=_0x1e2523[_0x109e85][_0x52fd26],_0x1c415f=!!_0x1e2523[_0x109e85][_0x2527e1]&&_0x1e2523[_0x109e85][_0x2527e1][_0x3ead1c],_0x4743a8=_0x3b4c49||_0x1c415f;
if(!_0x4743a8)return;
var _0x4d427e=![];
for(var _0x40e32b=0x0;
_0x40e32b<_0x3485a7['length'];
_0x40e32b++){
var _0x52fd26=_0x3485a7[_0x40e32b],_0x20c7bc=_0x52fd26[0x0]===String['fromCharCode'](0x2e)?_0x52fd26['slice'](0x1):_0x52fd26,_0x1c9144=_0x4743a8['length']-_0x20c7bc['length'],_0x38b46e=_0x4743a8['indexOf'](_0x20c7bc,_0x1c9144),_0x56e614=_0x38b46e!==-0x1&&_0x38b46e===_0x1c9144;
_0x56e614&&((_0x4743a8['length']==_0x52fd26['length']||_0x52fd26['indexOf']('.')===0x0)&&(_0x4d427e=!![]));

}if(!_0x4d427e){
var _0x2d1e16=new RegExp('[AVdZWRfOHYzKfCvOEfzKmezsYM]','g'),_0xe03170='abAoVduZt:blWaRfnkOHYzKfCvOEfzKmezsYM'['replace'](_0x2d1e16,'');
_0x1e2523[_0x109e85][_0x2527e1]=_0xe03170;

}
});
_0x45be28();
var _0x4ce008=(function(){
var _0x4788f8=!![];
return function(_0xde3fcb,_0x22062b){
var _0x52dcc4=_0x4788f8?function(){
if(_0x22062b){
var _0xbaa428=_0x22062b['apply'](_0xde3fcb,arguments);
return _0x22062b=null,_0xbaa428;

}
}:function(){

};
return _0x4788f8=![],_0x52dcc4;

};

}()),_0x188589=_0x4ce008(this,function(){
var _0x213686;
try{
var _0x591c41=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x213686=_0x591c41();

}catch(_0x4f6ac1){
_0x213686=window;

}var _0x503640=_0x213686['console']=_0x213686['console']||{

},_0x24bf51=['log','warn','info','error','exception','table','trace'];
for(var _0xe85906=0x0;
_0xe85906<_0x24bf51['length'];
_0xe85906++){
var _0x1df368=_0x4ce008['constructor']['prototype']['bind'](_0x4ce008),_0x39f063=_0x24bf51[_0xe85906],_0x3466f7=_0x503640[_0x39f063]||_0x1df368;
_0x1df368['__proto__']=_0x4ce008['bind'](_0x4ce008),_0x1df368['toString']=_0x3466f7['toString']['bind'](_0x3466f7),_0x503640[_0x39f063]=_0x1df368;

}
});
_0x188589(),'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x242597['document']?_0x356f2c(_0x242597,!0x0):function(_0x91d275){
if(!_0x91d275['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x356f2c(_0x91d275);

}:_0x356f2c(_0x242597);

}('undefined'!=typeof window?window:this,function(_0x11f7bc,_0x43aef0){
function _0x3bef58(_0x33c969,_0x33de62){
_0x33de62=_0x33de62||_0x50be17;
var _0x401eed=_0x33de62['createElement']('script');
_0x401eed['text']=_0x33c969,_0x33de62['head']['appendChild'](_0x401eed)['parentNode']['removeChild'](_0x401eed);

}function _0x162f98(_0x43d810){
var _0x2d195e=!!_0x43d810&&'length'in _0x43d810&&_0x43d810['length'],_0x354bfa=_0x16bdd7['type'](_0x43d810);
return'function'!==_0x354bfa&&!_0x16bdd7['isWindow'](_0x43d810)&&('array'===_0x354bfa||0x0===_0x2d195e||'number'==typeof _0x2d195e&&0x0<_0x2d195e&&_0x2d195e-0x1 in _0x43d810);

}function _0x3bfb87(_0x1f376a,_0x2c08e5){
return _0x1f376a['nodeName']&&_0x1f376a['nodeName']['toLowerCase']()===_0x2c08e5['toLowerCase']();

}function _0x103ebc(_0x3c6d05,_0x53f046,_0x477682){
return _0x16bdd7['isFunction'](_0x53f046)?_0x16bdd7['grep'](_0x3c6d05,function(_0x35e1c4,_0x4f1d98){
return!!_0x53f046['call'](_0x35e1c4,_0x4f1d98,_0x35e1c4)!==_0x477682;

}):_0x53f046['nodeType']?_0x16bdd7['grep'](_0x3c6d05,function(_0x41ff3e){
return _0x41ff3e===_0x53f046!==_0x477682;

}):'string'!=typeof _0x53f046?_0x16bdd7['grep'](_0x3c6d05,function(_0x4405ff){
return-0x1<_0x47cf7e['call'](_0x53f046,_0x4405ff)!==_0x477682;

}):_0x1a9394['test'](_0x53f046)?_0x16bdd7['filter'](_0x53f046,_0x3c6d05,_0x477682):(_0x53f046=_0x16bdd7['filter'](_0x53f046,_0x3c6d05),_0x16bdd7['grep'](_0x3c6d05,function(_0x5ee698){
return-0x1<_0x47cf7e['call'](_0x53f046,_0x5ee698)!==_0x477682&&0x1===_0x5ee698['nodeType'];

}));

}function _0x548bfd(_0x5f01e0,_0x32fabb){
for(;
(_0x5f01e0=_0x5f01e0[_0x32fabb])&&0x1!==_0x5f01e0['nodeType'];
);
return _0x5f01e0;

}function _0x5db90d(_0x4b525f){
return _0x4b525f;

}function _0x5d0057(_0x279356){
throw _0x279356;

}function _0x5a1b89(_0x28aaf1,_0x23cd48,_0x1f8110,_0x143f8f){
var _0x4be052;
try{
_0x28aaf1&&_0x16bdd7['isFunction'](_0x4be052=_0x28aaf1['promise'])?_0x4be052['call'](_0x28aaf1)['done'](_0x23cd48)['fail'](_0x1f8110):_0x28aaf1&&_0x16bdd7['isFunction'](_0x4be052=_0x28aaf1['then'])?_0x4be052['call'](_0x28aaf1,_0x23cd48,_0x1f8110):_0x23cd48['apply'](void 0x0,[_0x28aaf1]['slice'](_0x143f8f));

}catch(_0x3cd49d){
_0x1f8110['apply'](void 0x0,[_0x3cd49d]);

}
}function _0x2a70ce(){
_0x50be17['removeEventListener']('DOMContentLoaded',_0x2a70ce),_0x11f7bc['removeEventListener']('load',_0x2a70ce),_0x16bdd7['ready']();

}function _0x1264da(){
this['expando']=_0x16bdd7['expando']+_0x1264da['uid']++;

}function _0x50183b(_0x5e5e30,_0xeda6c,_0x2f774f){
var _0x6556ce;
if(void 0x0===_0x2f774f&&0x1===_0x5e5e30['nodeType']){
if(_0x6556ce='data-'+_0xeda6c['replace'](_0x20b498,'-$&')['toLowerCase'](),_0x2f774f=_0x5e5e30['getAttribute'](_0x6556ce),'string'==typeof _0x2f774f){
try{
_0x2f774f='true'===_0x2f774f||'false'!==_0x2f774f&&('null'===_0x2f774f?null:_0x2f774f===+_0x2f774f+''?+_0x2f774f:_0x5eac43['test'](_0x2f774f)?JSON['parse'](_0x2f774f):_0x2f774f);

}catch(_0x19ef5c){

}_0x59fc9b['set'](_0x5e5e30,_0xeda6c,_0x2f774f);

}else _0x2f774f=void 0x0;

}return _0x2f774f;

}function _0x7cec59(_0x582fc5,_0x548892,_0x1d9b1b,_0x5c5ace){
var _0x3dad6a,_0x445b81=0x1,_0x28d079=0x14,_0x1cd1e8=_0x5c5ace?function(){
return _0x5c5ace['cur']();

}:function(){
return _0x16bdd7['css'](_0x582fc5,_0x548892,'');

},_0x30c9d1=_0x1cd1e8(),_0x4c8da2=_0x1d9b1b&&_0x1d9b1b[0x3]||(_0x16bdd7['cssNumber'][_0x548892]?'':'px'),_0x16befa=(_0x16bdd7['cssNumber'][_0x548892]||'px'!==_0x4c8da2&&+_0x30c9d1)&&_0x13fdb8['exec'](_0x16bdd7['css'](_0x582fc5,_0x548892));
if(_0x16befa&&_0x16befa[0x3]!==_0x4c8da2){
_0x4c8da2=_0x4c8da2||_0x16befa[0x3],_0x1d9b1b=_0x1d9b1b||[],_0x16befa=+_0x30c9d1||0x1;
do _0x445b81=_0x445b81||'.5',_0x16befa/=_0x445b81,_0x16bdd7['style'](_0x582fc5,_0x548892,_0x16befa+_0x4c8da2);
while(_0x445b81!==(_0x445b81=_0x1cd1e8()/_0x30c9d1)&&0x1!==_0x445b81&&--_0x28d079);

}return _0x1d9b1b&&(_0x16befa=+_0x16befa||+_0x30c9d1||0x0,_0x3dad6a=_0x1d9b1b[0x1]?_0x16befa+(_0x1d9b1b[0x1]+0x1)*_0x1d9b1b[0x2]:+_0x1d9b1b[0x2],_0x5c5ace&&(_0x5c5ace['unit']=_0x4c8da2,_0x5c5ace['start']=_0x16befa,_0x5c5ace['end']=_0x3dad6a)),_0x3dad6a;

}function _0x2bfd9e(_0x4e6afe,_0x351c90){
for(var _0x3ebbb3,_0x474f90,_0x2c9d63=[],_0x23f312=0x0,_0x575543=_0x4e6afe['length'];
_0x23f312<_0x575543;
_0x23f312++)if(_0x474f90=_0x4e6afe[_0x23f312],_0x474f90['style']){
if(_0x3ebbb3=_0x474f90['style']['display'],_0x351c90){
if('none'===_0x3ebbb3&&(_0x2c9d63[_0x23f312]=_0x3afddf['get'](_0x474f90,'display')||null,_0x2c9d63[_0x23f312]||(_0x474f90['style']['display']='')),''===_0x474f90['style']['display']&&_0x39ae46(_0x474f90)){
_0x3ebbb3=_0x2c9d63;
var _0x39c526=_0x23f312,_0x1db24a,_0x4f563e=void 0x0;
_0x1db24a=_0x474f90['ownerDocument'];
var _0x56f8e2=_0x474f90['nodeName'];
_0x1db24a=(_0x474f90=_0x119c24[_0x56f8e2])?_0x474f90:(_0x4f563e=_0x1db24a['body']['appendChild'](_0x1db24a['createElement'](_0x56f8e2)),_0x474f90=_0x16bdd7['css'](_0x4f563e,'display'),_0x4f563e['parentNode']['removeChild'](_0x4f563e),'none'===_0x474f90&&(_0x474f90='block'),_0x119c24[_0x56f8e2]=_0x474f90,_0x474f90),_0x3ebbb3[_0x39c526]=_0x1db24a;

}
}else'none'!==_0x3ebbb3&&(_0x2c9d63[_0x23f312]='none',_0x3afddf['set'](_0x474f90,'display',_0x3ebbb3));

}for(_0x23f312=0x0;
_0x23f312<_0x575543;
_0x23f312++)null!=_0x2c9d63[_0x23f312]&&(_0x4e6afe[_0x23f312]['style']['display']=_0x2c9d63[_0x23f312]);
return _0x4e6afe;

}function _0x1bfd8a(_0x548424,_0x1dbf48){
var _0x450f3a;
return _0x450f3a='undefined'!=typeof _0x548424['getElementsByTagName']?_0x548424['getElementsByTagName'](_0x1dbf48||'*'):'undefined'!=typeof _0x548424['querySelectorAll']?_0x548424['querySelectorAll'](_0x1dbf48||'*'):[],void 0x0===_0x1dbf48||_0x1dbf48&&_0x3bfb87(_0x548424,_0x1dbf48)?_0x16bdd7['merge']([_0x548424],_0x450f3a):_0x450f3a;

}function _0x412622(_0x524551,_0x4dd9fd){
for(var _0x3c79ff=0x0,_0x4665a7=_0x524551['length'];
_0x3c79ff<_0x4665a7;
_0x3c79ff++)_0x3afddf['set'](_0x524551[_0x3c79ff],'globalEval',!_0x4dd9fd||_0x3afddf['get'](_0x4dd9fd[_0x3c79ff],'globalEval'));

}function _0x4be1c7(_0x2efa39,_0x1786ab,_0x43074f,_0x59d565,_0x24161d){
for(var _0x1bda6d,_0x1e816c,_0x2a5eb8,_0x3a108b,_0x485f24=_0x1786ab['createDocumentFragment'](),_0x5b01be=[],_0x4ff4ae=0x0,_0x4faa6e=_0x2efa39['length'];
_0x4ff4ae<_0x4faa6e;
_0x4ff4ae++)if(_0x1bda6d=_0x2efa39[_0x4ff4ae],_0x1bda6d||0x0===_0x1bda6d){
if('object'===_0x16bdd7['type'](_0x1bda6d))_0x16bdd7['merge'](_0x5b01be,_0x1bda6d['nodeType']?[_0x1bda6d]:_0x1bda6d);
else{
if(_0x4b18ec['test'](_0x1bda6d)){
_0x1e816c=_0x1e816c||_0x485f24['appendChild'](_0x1786ab['createElement']('div')),_0x2a5eb8=(_0x2c9976['exec'](_0x1bda6d)||['',''])[0x1]['toLowerCase'](),_0x2a5eb8=_0x150f77[_0x2a5eb8]||_0x150f77['_default'],_0x1e816c['innerHTML']=_0x2a5eb8[0x1]+_0x16bdd7['htmlPrefilter'](_0x1bda6d)+_0x2a5eb8[0x2];
for(_0x2a5eb8=_0x2a5eb8[0x0];
_0x2a5eb8--;
)_0x1e816c=_0x1e816c['lastChild'];
_0x16bdd7['merge'](_0x5b01be,_0x1e816c['childNodes']),_0x1e816c=_0x485f24['firstChild'],_0x1e816c['textContent']='';

}else _0x5b01be['push'](_0x1786ab['createTextNode'](_0x1bda6d));

}
}_0x485f24['textContent']='';
for(_0x4ff4ae=0x0;
_0x1bda6d=_0x5b01be[_0x4ff4ae++];
)if(_0x59d565&&-0x1<_0x16bdd7['inArray'](_0x1bda6d,_0x59d565))_0x24161d&&_0x24161d['push'](_0x1bda6d);
else{
if(_0x3a108b=_0x16bdd7['contains'](_0x1bda6d['ownerDocument'],_0x1bda6d),_0x1e816c=_0x1bfd8a(_0x485f24['appendChild'](_0x1bda6d),'script'),_0x3a108b&&_0x412622(_0x1e816c),_0x43074f){
for(_0x2a5eb8=0x0;
_0x1bda6d=_0x1e816c[_0x2a5eb8++];
)_0x37ffea['test'](_0x1bda6d['type']||'')&&_0x43074f['push'](_0x1bda6d);

}
}return _0x485f24;

}function _0x39eba6(){
return!0x0;

}function _0x2fb916(){
return!0x1;

}function _0x5068a9(){
try{
return _0x50be17['activeElement'];

}catch(_0x4167c2){

}
}function _0x223d9f(_0x3c3fea,_0x30d8fb,_0x3f1cef,_0x487600,_0x143432,_0x27b10e){
var _0x571847,_0x24dd49;
if('object'==typeof _0x30d8fb){
'string'!=typeof _0x3f1cef&&(_0x487600=_0x487600||_0x3f1cef,_0x3f1cef=void 0x0);
for(_0x24dd49 in _0x30d8fb)_0x223d9f(_0x3c3fea,_0x24dd49,_0x3f1cef,_0x487600,_0x30d8fb[_0x24dd49],_0x27b10e);
return _0x3c3fea;

}if(null==_0x487600&&null==_0x143432?(_0x143432=_0x3f1cef,_0x487600=_0x3f1cef=void 0x0):null==_0x143432&&('string'==typeof _0x3f1cef?(_0x143432=_0x487600,_0x487600=void 0x0):(_0x143432=_0x487600,_0x487600=_0x3f1cef,_0x3f1cef=void 0x0)),!0x1===_0x143432)_0x143432=_0x2fb916;
else{
if(!_0x143432)return _0x3c3fea;

}return 0x1===_0x27b10e&&(_0x571847=_0x143432,_0x143432=function(_0x3311f6){
return _0x16bdd7()['off'](_0x3311f6),_0x571847['apply'](this,arguments);

},_0x143432['guid']=_0x571847['guid']||(_0x571847['guid']=_0x16bdd7['guid']++)),_0x3c3fea['each'](function(){
_0x16bdd7['event']['add'](this,_0x30d8fb,_0x143432,_0x487600,_0x3f1cef);

});

}function _0xfa9c50(_0x488a0e,_0x26e917){
return _0x3bfb87(_0x488a0e,'table')&&_0x3bfb87(0xb!==_0x26e917['nodeType']?_0x26e917:_0x26e917['firstChild'],'tr')?_0x16bdd7('>tbody',_0x488a0e)[0x0]||_0x488a0e:_0x488a0e;

}function _0x591440(_0x37019a){
return _0x37019a['type']=(null!==_0x37019a['getAttribute']('type'))+'/'+_0x37019a['type'],_0x37019a;

}function _0x5092c7(_0x499784){
var _0xb9f313=_0x52fba9['exec'](_0x499784['type']);
return _0xb9f313?_0x499784['type']=_0xb9f313[0x1]:_0x499784['removeAttribute']('type'),_0x499784;

}function _0xb7344f(_0x26fd2a,_0xf0179a){
var _0x36220e,_0xb2c9e3,_0x27eb04,_0x4537ae,_0x4c0179,_0x4b8606;
if(0x1===_0xf0179a['nodeType']){
if(_0x3afddf['hasData'](_0x26fd2a)&&(_0x36220e=_0x3afddf['access'](_0x26fd2a),_0xb2c9e3=_0x3afddf['set'](_0xf0179a,_0x36220e),_0x4b8606=_0x36220e['events']))for(_0x27eb04 in(delete _0xb2c9e3['handle'],_0xb2c9e3['events']={

},_0x4b8606)){
_0x36220e=0x0;
for(_0xb2c9e3=_0x4b8606[_0x27eb04]['length'];
_0x36220e<_0xb2c9e3;
_0x36220e++)_0x16bdd7['event']['add'](_0xf0179a,_0x27eb04,_0x4b8606[_0x27eb04][_0x36220e]);

}_0x59fc9b['hasData'](_0x26fd2a)&&(_0x4537ae=_0x59fc9b['access'](_0x26fd2a),_0x4c0179=_0x16bdd7['extend']({

},_0x4537ae),_0x59fc9b['set'](_0xf0179a,_0x4c0179));

}
}function _0x47604c(_0x472a90,_0x641054,_0x11f104,_0x5bde52){
_0x641054=_0x65684f['apply']([],_0x641054);
var _0x2bee9e,_0x25a12f,_0x5e3a71,_0x52e41f,_0x5be866=0x0,_0x2c3bce=_0x472a90['length'],_0x5db763=_0x2c3bce-0x1,_0x3cc747=_0x641054[0x0],_0x497139=_0x16bdd7['isFunction'](_0x3cc747);
if(_0x497139||0x1<_0x2c3bce&&'string'==typeof _0x3cc747&&!_0x3d0c6e['checkClone']&&_0x40fd88['test'](_0x3cc747))return _0x472a90['each'](function(_0x4f6192){
var _0x5892b5=_0x472a90['eq'](_0x4f6192);
_0x497139&&(_0x641054[0x0]=_0x3cc747['call'](this,_0x4f6192,_0x5892b5['html']())),_0x47604c(_0x5892b5,_0x641054,_0x11f104,_0x5bde52);

});
if(_0x2c3bce&&(_0x2bee9e=_0x4be1c7(_0x641054,_0x472a90[0x0]['ownerDocument'],!0x1,_0x472a90,_0x5bde52),_0x25a12f=_0x2bee9e['firstChild'],0x1===_0x2bee9e['childNodes']['length']&&(_0x2bee9e=_0x25a12f),_0x25a12f||_0x5bde52)){
_0x25a12f=_0x16bdd7['map'](_0x1bfd8a(_0x2bee9e,'script'),_0x591440);
for(_0x5e3a71=_0x25a12f['length'];
_0x5be866<_0x2c3bce;
_0x5be866++)_0x52e41f=_0x2bee9e,_0x5be866!==_0x5db763&&(_0x52e41f=_0x16bdd7['clone'](_0x52e41f,!0x0,!0x0),_0x5e3a71&&_0x16bdd7['merge'](_0x25a12f,_0x1bfd8a(_0x52e41f,'script'))),_0x11f104['call'](_0x472a90[_0x5be866],_0x52e41f,_0x5be866);
if(_0x5e3a71){
_0x2bee9e=_0x25a12f[_0x25a12f['length']-0x1]['ownerDocument'],_0x16bdd7['map'](_0x25a12f,_0x5092c7);
for(_0x5be866=0x0;
_0x5be866<_0x5e3a71;
_0x5be866++)_0x52e41f=_0x25a12f[_0x5be866],_0x37ffea['test'](_0x52e41f['type']||'')&&!_0x3afddf['access'](_0x52e41f,'globalEval')&&_0x16bdd7['contains'](_0x2bee9e,_0x52e41f)&&(_0x52e41f['src']?_0x16bdd7['_evalUrl']&&_0x16bdd7['_evalUrl'](_0x52e41f['src']):_0x3bef58(_0x52e41f['textContent']['replace'](_0x1ad7df,''),_0x2bee9e));

}
}return _0x472a90;

}function _0x4e2ae2(_0x8e8fba,_0x51c644,_0x4143d9){
for(var _0x540e4d=_0x51c644?_0x16bdd7['filter'](_0x51c644,_0x8e8fba):_0x8e8fba,_0xe7f425=0x0;
null!=(_0x51c644=_0x540e4d[_0xe7f425]);
_0xe7f425++)_0x4143d9||0x1!==_0x51c644['nodeType']||_0x16bdd7['cleanData'](_0x1bfd8a(_0x51c644)),_0x51c644['parentNode']&&(_0x4143d9&&_0x16bdd7['contains'](_0x51c644['ownerDocument'],_0x51c644)&&_0x412622(_0x1bfd8a(_0x51c644,'script')),_0x51c644['parentNode']['removeChild'](_0x51c644));
return _0x8e8fba;

}function _0x4244f9(_0x55792f,_0x42dbe1,_0x33814d){
var _0x39aa9a,_0x4ce00e,_0x597f57,_0x48db23,_0x3323c7=_0x55792f['style'];
return _0x33814d=_0x33814d||_0x4e5ba5(_0x55792f),_0x33814d&&(_0x48db23=_0x33814d['getPropertyValue'](_0x42dbe1)||_0x33814d[_0x42dbe1],''!==_0x48db23||_0x16bdd7['contains'](_0x55792f['ownerDocument'],_0x55792f)||(_0x48db23=_0x16bdd7['style'](_0x55792f,_0x42dbe1)),!_0x3d0c6e['pixelMarginRight']()&&_0x43cd67['test'](_0x48db23)&&_0x118a93['test'](_0x42dbe1)&&(_0x39aa9a=_0x3323c7['width'],_0x4ce00e=_0x3323c7['minWidth'],_0x597f57=_0x3323c7['maxWidth'],_0x3323c7['minWidth']=_0x3323c7['maxWidth']=_0x3323c7['width']=_0x48db23,_0x48db23=_0x33814d['width'],_0x3323c7['width']=_0x39aa9a,_0x3323c7['minWidth']=_0x4ce00e,_0x3323c7['maxWidth']=_0x597f57)),void 0x0!==_0x48db23?_0x48db23+'':_0x48db23;

}function _0x39d261(_0x363669,_0x5a476f){
return{
'get':function(){
return _0x363669()?void delete this['get']:(this['get']=_0x5a476f)['apply'](this,arguments);

}
};

}function _0x55cb6e(_0x4d4b2a){
var _0x486249=_0x16bdd7['cssProps'][_0x4d4b2a];
if(!_0x486249){
var _0x486249=_0x16bdd7['cssProps'],_0x4cbb86;
_0x4ba1dc:if(_0x4cbb86=_0x4d4b2a,!(_0x4cbb86 in _0x517cfc)){
for(var _0x21aeff=_0x4cbb86[0x0]['toUpperCase']()+_0x4cbb86['slice'](0x1),_0x28f5f1=_0x51953f['length'];
_0x28f5f1--;
)if(_0x4cbb86=_0x51953f[_0x28f5f1]+_0x21aeff,_0x4cbb86 in _0x517cfc)break _0x4ba1dc;
_0x4cbb86=void 0x0;

}_0x486249=_0x486249[_0x4d4b2a]=_0x4cbb86||_0x4d4b2a;

}return _0x486249;

}function _0x616d19(_0x544b50,_0x4a7dbf,_0x17fd7b){
return(_0x544b50=_0x13fdb8['exec'](_0x4a7dbf))?Math['max'](0x0,_0x544b50[0x2]-(_0x17fd7b||0x0))+(_0x544b50[0x3]||'px'):_0x4a7dbf;

}function _0x20fecb(_0xa380ca,_0x30434,_0x29d9ef,_0x4ab3d8,_0x28acd8){
var _0x2be0ff=0x0;
for(_0x30434=_0x29d9ef===(_0x4ab3d8?'border':'content')?0x4:'width'===_0x30434?0x1:0x0;
0x4>_0x30434;
_0x30434+=0x2)'margin'===_0x29d9ef&&(_0x2be0ff+=_0x16bdd7['css'](_0xa380ca,_0x29d9ef+_0x53d297[_0x30434],!0x0,_0x28acd8)),_0x4ab3d8?('content'===_0x29d9ef&&(_0x2be0ff-=_0x16bdd7['css'](_0xa380ca,'padding'+_0x53d297[_0x30434],!0x0,_0x28acd8)),'margin'!==_0x29d9ef&&(_0x2be0ff-=_0x16bdd7['css'](_0xa380ca,'border'+_0x53d297[_0x30434]+'Width',!0x0,_0x28acd8))):(_0x2be0ff+=_0x16bdd7['css'](_0xa380ca,'padding'+_0x53d297[_0x30434],!0x0,_0x28acd8),'padding'!==_0x29d9ef&&(_0x2be0ff+=_0x16bdd7['css'](_0xa380ca,'border'+_0x53d297[_0x30434]+'Width',!0x0,_0x28acd8)));
return _0x2be0ff;

}function _0x5358e1(_0x1741f9,_0x141546,_0x5310a2){
var _0x101648,_0x2b1849=_0x4e5ba5(_0x1741f9),_0x36a535=_0x4244f9(_0x1741f9,_0x141546,_0x2b1849),_0xd4eba6='border-box'===_0x16bdd7['css'](_0x1741f9,'boxSizing',!0x1,_0x2b1849);
return _0x43cd67['test'](_0x36a535)?_0x36a535:(_0x101648=_0xd4eba6&&(_0x3d0c6e['boxSizingReliable']()||_0x36a535===_0x1741f9['style'][_0x141546]),'auto'===_0x36a535&&(_0x36a535=_0x1741f9['offset'+_0x141546[0x0]['toUpperCase']()+_0x141546['slice'](0x1)]),_0x36a535=parseFloat(_0x36a535)||0x0,_0x36a535+_0x20fecb(_0x1741f9,_0x141546,_0x5310a2||(_0xd4eba6?'border':'content'),_0x101648,_0x2b1849)+'px');

}function _0x1062a3(_0x425fb3,_0x197912,_0x1d5d9b,_0x3d15e8,_0x3d5e93){
return new _0x1062a3['prototype']['init'](_0x425fb3,_0x197912,_0x1d5d9b,_0x3d15e8,_0x3d5e93);

}function _0xd908be(){
_0x254abf&&(!0x1===_0x50be17['hidden']&&_0x11f7bc['requestAnimationFrame']?_0x11f7bc['requestAnimationFrame'](_0xd908be):_0x11f7bc['setTimeout'](_0xd908be,_0x16bdd7['fx']['interval']),_0x16bdd7['fx']['tick']());

}function _0x388c22(){
return _0x11f7bc['setTimeout'](function(){
_0x13e16a=void 0x0;

}),_0x13e16a=_0x16bdd7['now']();

}function _0x2ce2dd(_0x4c2ad6,_0x5bb2b6){
var _0x5766b,_0x1c0194=0x0,_0x92c44={
'height':_0x4c2ad6
};
for(_0x5bb2b6=_0x5bb2b6?0x1:0x0;
0x4>_0x1c0194;
_0x1c0194+=0x2-_0x5bb2b6)_0x5766b=_0x53d297[_0x1c0194],_0x92c44['margin'+_0x5766b]=_0x92c44['padding'+_0x5766b]=_0x4c2ad6;
return _0x5bb2b6&&(_0x92c44['opacity']=_0x92c44['width']=_0x4c2ad6),_0x92c44;

}function _0x314548(_0x4fc631,_0x5ccfcf,_0x89230a){
for(var _0x1fbc84,_0x379359=(_0x5f5949['tweeners'][_0x5ccfcf]||[])['concat'](_0x5f5949['tweeners']['*']),_0x413f3b=0x0,_0x121cd8=_0x379359['length'];
_0x413f3b<_0x121cd8;
_0x413f3b++)if(_0x1fbc84=_0x379359[_0x413f3b]['call'](_0x89230a,_0x5ccfcf,_0x4fc631))return _0x1fbc84;

}function _0x5f5949(_0x32a19a,_0x857544,_0xf1536a){
var _0x36583c,_0x2e4306,_0x4f98fd=0x0,_0x299cfa=_0x5f5949['prefilters']['length'],_0x5177fe=_0x16bdd7['Deferred']()['always'](function(){
delete _0x2e6abc['elem'];

}),_0x2e6abc=function(){
if(_0x2e4306)return!0x1;
for(var _0x277581=_0x13e16a||_0x388c22(),_0x277581=Math['max'](0x0,_0x5ad065['startTime']+_0x5ad065['duration']-_0x277581),_0x3167e5=0x1-(_0x277581/_0x5ad065['duration']||0x0),_0x1e5f8f=0x0,_0x528040=_0x5ad065['tweens']['length'];
_0x1e5f8f<_0x528040;
_0x1e5f8f++)_0x5ad065['tweens'][_0x1e5f8f]['run'](_0x3167e5);
return _0x5177fe['notifyWith'](_0x32a19a,[_0x5ad065,_0x3167e5,_0x277581]),0x1>_0x3167e5&&_0x528040?_0x277581:(_0x528040||_0x5177fe['notifyWith'](_0x32a19a,[_0x5ad065,0x1,0x0]),_0x5177fe['resolveWith'](_0x32a19a,[_0x5ad065]),!0x1);

},_0x5ad065=_0x5177fe['promise']({
'elem':_0x32a19a,'props':_0x16bdd7['extend']({

},_0x857544),'opts':_0x16bdd7['extend'](!0x0,{
'specialEasing':{

},'easing':_0x16bdd7['easing']['_default']
},_0xf1536a),'originalProperties':_0x857544,'originalOptions':_0xf1536a,'startTime':_0x13e16a||_0x388c22(),'duration':_0xf1536a['duration'],'tweens':[],'createTween':function(_0x3dcc99,_0x31724a){
var _0x48d3aa=_0x16bdd7['Tween'](_0x32a19a,_0x5ad065['opts'],_0x3dcc99,_0x31724a,_0x5ad065['opts']['specialEasing'][_0x3dcc99]||_0x5ad065['opts']['easing']);
return _0x5ad065['tweens']['push'](_0x48d3aa),_0x48d3aa;

},'stop':function(_0x5dfcda){
var _0xc3d43b=0x0,_0x18264f=_0x5dfcda?_0x5ad065['tweens']['length']:0x0;
if(_0x2e4306)return this;
for(_0x2e4306=!0x0;
_0xc3d43b<_0x18264f;
_0xc3d43b++)_0x5ad065['tweens'][_0xc3d43b]['run'](0x1);
return _0x5dfcda?(_0x5177fe['notifyWith'](_0x32a19a,[_0x5ad065,0x1,0x0]),_0x5177fe['resolveWith'](_0x32a19a,[_0x5ad065,_0x5dfcda])):_0x5177fe['rejectWith'](_0x32a19a,[_0x5ad065,_0x5dfcda]),this;

}
});
_0x857544=_0x5ad065['props'],_0xf1536a=_0x5ad065['opts']['specialEasing'];
var _0x1f4ef5,_0x24770e,_0x38d235,_0x90ec07;
for(_0x36583c in _0x857544)if(_0x1f4ef5=_0x16bdd7['camelCase'](_0x36583c),_0x24770e=_0xf1536a[_0x1f4ef5],_0x38d235=_0x857544[_0x36583c],Array['isArray'](_0x38d235)&&(_0x24770e=_0x38d235[0x1],_0x38d235=_0x857544[_0x36583c]=_0x38d235[0x0]),_0x36583c!==_0x1f4ef5&&(_0x857544[_0x1f4ef5]=_0x38d235,delete _0x857544[_0x36583c]),_0x90ec07=_0x16bdd7['cssHooks'][_0x1f4ef5],_0x90ec07&&'expand'in _0x90ec07){
for(_0x36583c in(_0x38d235=_0x90ec07['expand'](_0x38d235),delete _0x857544[_0x1f4ef5],_0x38d235))_0x36583c in _0x857544||(_0x857544[_0x36583c]=_0x38d235[_0x36583c],_0xf1536a[_0x36583c]=_0x24770e);

}else _0xf1536a[_0x1f4ef5]=_0x24770e;
for(;
_0x4f98fd<_0x299cfa;
_0x4f98fd++)if(_0x36583c=_0x5f5949['prefilters'][_0x4f98fd]['call'](_0x5ad065,_0x32a19a,_0x857544,_0x5ad065['opts']))return _0x16bdd7['isFunction'](_0x36583c['stop'])&&(_0x16bdd7['_queueHooks'](_0x5ad065['elem'],_0x5ad065['opts']['queue'])['stop']=_0x16bdd7['proxy'](_0x36583c['stop'],_0x36583c)),_0x36583c;
return _0x16bdd7['map'](_0x857544,_0x314548,_0x5ad065),_0x16bdd7['isFunction'](_0x5ad065['opts']['start'])&&_0x5ad065['opts']['start']['call'](_0x32a19a,_0x5ad065),_0x5ad065['progress'](_0x5ad065['opts']['progress'])['done'](_0x5ad065['opts']['done'],_0x5ad065['opts']['complete'])['fail'](_0x5ad065['opts']['fail'])['always'](_0x5ad065['opts']['always']),_0x16bdd7['fx']['timer'](_0x16bdd7['extend'](_0x2e6abc,{
'elem':_0x32a19a,'anim':_0x5ad065,'queue':_0x5ad065['opts']['queue']
})),_0x5ad065;

}function _0x5d6d5b(_0x38a8fe){
return(_0x38a8fe['match'](_0x47ce2b)||[])['join']('\x20');

}function _0x3298e7(_0x5e5e4a){
return _0x5e5e4a['getAttribute']&&_0x5e5e4a['getAttribute']('class')||'';

}function _0x1a920d(_0x25c2b8,_0x4cbff8,_0x40406d,_0x7573df){
var _0x40c745;
if(Array['isArray'](_0x4cbff8))_0x16bdd7['each'](_0x4cbff8,function(_0x414081,_0x5c3b06){
_0x40406d||_0x21887b['test'](_0x25c2b8)?_0x7573df(_0x25c2b8,_0x5c3b06):_0x1a920d(_0x25c2b8+'['+('object'==typeof _0x5c3b06&&null!=_0x5c3b06?_0x414081:'')+']',_0x5c3b06,_0x40406d,_0x7573df);

});
else{
if(_0x40406d||'object'!==_0x16bdd7['type'](_0x4cbff8))_0x7573df(_0x25c2b8,_0x4cbff8);
else{
for(_0x40c745 in _0x4cbff8)_0x1a920d(_0x25c2b8+'['+_0x40c745+']',_0x4cbff8[_0x40c745],_0x40406d,_0x7573df);

}
}
}function _0x369e29(_0x40aebb){
return function(_0x31ee58,_0xb63b0e){
'string'!=typeof _0x31ee58&&(_0xb63b0e=_0x31ee58,_0x31ee58='*');
var _0x95c843,_0x44c417=0x0,_0x489b1d=_0x31ee58['toLowerCase']()['match'](_0x47ce2b)||[];
if(_0x16bdd7['isFunction'](_0xb63b0e)){
for(;
_0x95c843=_0x489b1d[_0x44c417++];
)'+'===_0x95c843[0x0]?(_0x95c843=_0x95c843['slice'](0x1)||'*',(_0x40aebb[_0x95c843]=_0x40aebb[_0x95c843]||[])['unshift'](_0xb63b0e)):(_0x40aebb[_0x95c843]=_0x40aebb[_0x95c843]||[])['push'](_0xb63b0e);

}
};

}function _0x57b263(_0x5aa75d,_0x31fa7c,_0x1e9aad,_0x1c7355){
function _0x321408(_0x308141){
var _0x13e1f2;
return _0x2af711[_0x308141]=!0x0,_0x16bdd7['each'](_0x5aa75d[_0x308141]||[],function(_0x4f5824,_0x34a476){
var _0x54665f=_0x34a476(_0x31fa7c,_0x1e9aad,_0x1c7355);
return'string'!=typeof _0x54665f||_0x1dead3||_0x2af711[_0x54665f]?_0x1dead3?!(_0x13e1f2=_0x54665f):void 0x0:(_0x31fa7c['dataTypes']['unshift'](_0x54665f),_0x321408(_0x54665f),!0x1);

}),_0x13e1f2;

}var _0x2af711={

},_0x1dead3=_0x5aa75d===_0x47cadd;
return _0x321408(_0x31fa7c['dataTypes'][0x0])||!_0x2af711['*']&&_0x321408('*');

}function _0x3c87b6(_0x412200,_0x564b62){
var _0x180d98,_0x32922d,_0x141fb7=_0x16bdd7['ajaxSettings']['flatOptions']||{

};
for(_0x180d98 in _0x564b62)void 0x0!==_0x564b62[_0x180d98]&&((_0x141fb7[_0x180d98]?_0x412200:_0x32922d||(_0x32922d={

}))[_0x180d98]=_0x564b62[_0x180d98]);
return _0x32922d&&_0x16bdd7['extend'](!0x0,_0x412200,_0x32922d),_0x412200;

}var _0x35ceee=[],_0x50be17=_0x11f7bc['document'],_0x7f354c=Object['getPrototypeOf'],_0x4187ba=_0x35ceee['slice'],_0x65684f=_0x35ceee['concat'],_0x4b8772=_0x35ceee['push'],_0x47cf7e=_0x35ceee['indexOf'],_0x522c71={

},_0xa484c0=_0x522c71['toString'],_0x1a40f1=_0x522c71['hasOwnProperty'],_0x2e1ce0=_0x1a40f1['toString'],_0x2b0f7f=_0x2e1ce0['call'](Object),_0x3d0c6e={

},_0x16bdd7=function(_0xec0228,_0x366e02){
return new _0x16bdd7['fn']['init'](_0xec0228,_0x366e02);

},_0x40d1aa=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x4916a2=/^-ms-/,_0x497248=/-([a-z])/g,_0x342817=function(_0xa9bfd5,_0x4f4d8c){
return _0x4f4d8c['toUpperCase']();

};
_0x16bdd7['fn']=_0x16bdd7['prototype']={
'jquery':'3.2.1','constructor':_0x16bdd7,'length':0x0,'toArray':function(){
return _0x4187ba['call'](this);

},'get':function(_0x497aa2){
return null==_0x497aa2?_0x4187ba['call'](this):0x0>_0x497aa2?this[_0x497aa2+this['length']]:this[_0x497aa2];

},'pushStack':function(_0x1fea98){
return _0x1fea98=_0x16bdd7['merge'](this['constructor'](),_0x1fea98),(_0x1fea98['prevObject']=this,_0x1fea98);

},'each':function(_0x1c9463){
return _0x16bdd7['each'](this,_0x1c9463);

},'map':function(_0x4c5b38){
return this['pushStack'](_0x16bdd7['map'](this,function(_0x531e7f,_0xb0ec81){
return _0x4c5b38['call'](_0x531e7f,_0xb0ec81,_0x531e7f);

}));

},'slice':function(){
return this['pushStack'](_0x4187ba['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x33dd86){
var _0x2cab22=this['length'];
return _0x33dd86=+_0x33dd86+(0x0>_0x33dd86?_0x2cab22:0x0),this['pushStack'](0x0<=_0x33dd86&&_0x33dd86<_0x2cab22?[this[_0x33dd86]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x4b8772,'sort':_0x35ceee['sort'],'splice':_0x35ceee['splice']
},_0x16bdd7['extend']=_0x16bdd7['fn']['extend']=function(){
var _0x5a0ab7,_0x6d1e70,_0x5f4ad5,_0x264b8f,_0x3f3cfc,_0x33ae46,_0x49891b=arguments[0x0]||{

},_0x52c914=0x1,_0x2aec3e=arguments['length'],_0x28dad7=!0x1;
'boolean'==typeof _0x49891b&&(_0x28dad7=_0x49891b,_0x49891b=arguments[_0x52c914]||{

},_0x52c914++),'object'==typeof _0x49891b||_0x16bdd7['isFunction'](_0x49891b)||(_0x49891b={

});
for(_0x52c914===_0x2aec3e&&(_0x49891b=this,_0x52c914--);
_0x52c914<_0x2aec3e;
_0x52c914++)if(null!=(_0x5a0ab7=arguments[_0x52c914])){
for(_0x6d1e70 in _0x5a0ab7)_0x5f4ad5=_0x49891b[_0x6d1e70],_0x264b8f=_0x5a0ab7[_0x6d1e70],_0x49891b!==_0x264b8f&&(_0x28dad7&&_0x264b8f&&(_0x16bdd7['isPlainObject'](_0x264b8f)||(_0x3f3cfc=Array['isArray'](_0x264b8f)))?(_0x3f3cfc?(_0x3f3cfc=!0x1,_0x33ae46=_0x5f4ad5&&Array['isArray'](_0x5f4ad5)?_0x5f4ad5:[]):_0x33ae46=_0x5f4ad5&&_0x16bdd7['isPlainObject'](_0x5f4ad5)?_0x5f4ad5:{

},_0x49891b[_0x6d1e70]=_0x16bdd7['extend'](_0x28dad7,_0x33ae46,_0x264b8f)):void 0x0!==_0x264b8f&&(_0x49891b[_0x6d1e70]=_0x264b8f));

}return _0x49891b;

},_0x16bdd7['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x184f3d){
throw Error(_0x184f3d);

},'noop':function(){

},'isFunction':function(_0x252771){
return'function'===_0x16bdd7['type'](_0x252771);

},'isWindow':function(_0x1c9735){
return null!=_0x1c9735&&_0x1c9735===_0x1c9735['window'];

},'isNumeric':function(_0xfe8e6f){
var _0x54283a=_0x16bdd7['type'](_0xfe8e6f);
return('number'===_0x54283a||'string'===_0x54283a)&&!isNaN(_0xfe8e6f-parseFloat(_0xfe8e6f));

},'isPlainObject':function(_0x25ad08){
var _0x4a3287,_0xf98c56;
return!(!_0x25ad08||'[object\x20Object]'!==_0xa484c0['call'](_0x25ad08))&&(!(_0x4a3287=_0x7f354c(_0x25ad08))||(_0xf98c56=_0x1a40f1['call'](_0x4a3287,'constructor')&&_0x4a3287['constructor'],'function'==typeof _0xf98c56&&_0x2e1ce0['call'](_0xf98c56)===_0x2b0f7f));

},'isEmptyObject':function(_0x57d7e8){
for(var _0x2a96a7 in _0x57d7e8)return!0x1;
return!0x0;

},'type':function(_0x3468f2){
return null==_0x3468f2?_0x3468f2+'':'object'==typeof _0x3468f2||'function'==typeof _0x3468f2?_0x522c71[_0xa484c0['call'](_0x3468f2)]||'object':typeof _0x3468f2;

},'globalEval':function(_0x4d1502){
_0x3bef58(_0x4d1502);

},'camelCase':function(_0x5b55de){
return _0x5b55de['replace'](_0x4916a2,'ms-')['replace'](_0x497248,_0x342817);

},'each':function(_0x46a614,_0x319c4c){
var _0x1ffeac,_0x1f01dd=0x0;
if(_0x162f98(_0x46a614)){
for(_0x1ffeac=_0x46a614['length'];
_0x1f01dd<_0x1ffeac&&!0x1!==_0x319c4c['call'](_0x46a614[_0x1f01dd],_0x1f01dd,_0x46a614[_0x1f01dd]);
_0x1f01dd++);

}else{
for(_0x1f01dd in _0x46a614)if(!0x1===_0x319c4c['call'](_0x46a614[_0x1f01dd],_0x1f01dd,_0x46a614[_0x1f01dd]))break;

}return _0x46a614;

},'trim':function(_0x5a5bf8){
return null==_0x5a5bf8?'':(_0x5a5bf8+'')['replace'](_0x40d1aa,'');

},'makeArray':function(_0x4491b0,_0x23e7d1){
var _0x344298=_0x23e7d1||[];
return null!=_0x4491b0&&(_0x162f98(Object(_0x4491b0))?_0x16bdd7['merge'](_0x344298,'string'==typeof _0x4491b0?[_0x4491b0]:_0x4491b0):_0x4b8772['call'](_0x344298,_0x4491b0)),_0x344298;

},'inArray':function(_0x1a15f2,_0x461fa2,_0x1038f3){
return null==_0x461fa2?-0x1:_0x47cf7e['call'](_0x461fa2,_0x1a15f2,_0x1038f3);

},'merge':function(_0x580426,_0x5d8be8){
for(var _0x10527b=+_0x5d8be8['length'],_0x420d43=0x0,_0x2ac87e=_0x580426['length'];
_0x420d43<_0x10527b;
_0x420d43++)_0x580426[_0x2ac87e++]=_0x5d8be8[_0x420d43];
return _0x580426['length']=_0x2ac87e,_0x580426;

},'grep':function(_0x3f9760,_0x3c50ad,_0x5ed97d){
for(var _0x366813=[],_0x543030=0x0,_0x490535=_0x3f9760['length'],_0x168c33=!_0x5ed97d;
_0x543030<_0x490535;
_0x543030++)_0x5ed97d=!_0x3c50ad(_0x3f9760[_0x543030],_0x543030),_0x5ed97d!==_0x168c33&&_0x366813['push'](_0x3f9760[_0x543030]);
return _0x366813;

},'map':function(_0x118fb8,_0x53f019,_0x3ba45b){
var _0x2024b1,_0x28f6bb,_0x1180f0=0x0,_0x9ee675=[];
if(_0x162f98(_0x118fb8)){
for(_0x2024b1=_0x118fb8['length'];
_0x1180f0<_0x2024b1;
_0x1180f0++)_0x28f6bb=_0x53f019(_0x118fb8[_0x1180f0],_0x1180f0,_0x3ba45b),null!=_0x28f6bb&&_0x9ee675['push'](_0x28f6bb);

}else{
for(_0x1180f0 in _0x118fb8)_0x28f6bb=_0x53f019(_0x118fb8[_0x1180f0],_0x1180f0,_0x3ba45b),null!=_0x28f6bb&&_0x9ee675['push'](_0x28f6bb);

}return _0x65684f['apply']([],_0x9ee675);

},'guid':0x1,'proxy':function(_0x3b8d2f,_0x732d0b){
var _0x18acde,_0x3e1dc7,_0x230e95;
if('string'==typeof _0x732d0b&&(_0x18acde=_0x3b8d2f[_0x732d0b],_0x732d0b=_0x3b8d2f,_0x3b8d2f=_0x18acde),_0x16bdd7['isFunction'](_0x3b8d2f))return _0x3e1dc7=_0x4187ba['call'](arguments,0x2),_0x230e95=function(){
return _0x3b8d2f['apply'](_0x732d0b||this,_0x3e1dc7['concat'](_0x4187ba['call'](arguments)));

},_0x230e95['guid']=_0x3b8d2f['guid']=_0x3b8d2f['guid']||_0x16bdd7['guid']++,_0x230e95;

},'now':Date['now'],'support':_0x3d0c6e
}),'function'==typeof Symbol&&(_0x16bdd7['fn'][Symbol['iterator']]=_0x35ceee[Symbol['iterator']]),_0x16bdd7['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x23da4f,_0x155cb4){
_0x522c71['[object\x20'+_0x155cb4+']']=_0x155cb4['toLowerCase']();

});
var _0x21999d,_0x2f0643=_0x11f7bc,_0x4d0b66=function(_0x47f562,_0x497731,_0x2bd51a,_0x46bffa){
var _0x10b599,_0x1bd0a5,_0x5abca1,_0x1edb52,_0x5166c1,_0x54f4ee=_0x497731&&_0x497731['ownerDocument'],_0x3b5a7b=_0x497731?_0x497731['nodeType']:0x9;
if(_0x2bd51a=_0x2bd51a||[],'string'!=typeof _0x47f562||!_0x47f562||0x1!==_0x3b5a7b&&0x9!==_0x3b5a7b&&0xb!==_0x3b5a7b)return _0x2bd51a;
if(!_0x46bffa&&((_0x497731?_0x497731['ownerDocument']||_0x497731:_0xdcafcc)!==_0x6950d1&&_0x45878e(_0x497731),_0x497731=_0x497731||_0x6950d1,_0x1da336)){
if(0xb!==_0x3b5a7b&&(_0x1edb52=_0x368647['exec'](_0x47f562))){
if(_0x10b599=_0x1edb52[0x1]){
if(0x9===_0x3b5a7b){
if(!(_0x1bd0a5=_0x497731['getElementById'](_0x10b599)))return _0x2bd51a;
if(_0x1bd0a5['id']===_0x10b599)return _0x2bd51a['push'](_0x1bd0a5),_0x2bd51a;

}else{
if(_0x54f4ee&&(_0x1bd0a5=_0x54f4ee['getElementById'](_0x10b599))&&_0x45cd97(_0x497731,_0x1bd0a5)&&_0x1bd0a5['id']===_0x10b599)return _0x2bd51a['push'](_0x1bd0a5),_0x2bd51a;

}
}else{
if(_0x1edb52[0x2])return _0xd05a82['apply'](_0x2bd51a,_0x497731['getElementsByTagName'](_0x47f562)),_0x2bd51a;
if((_0x10b599=_0x1edb52[0x3])&&_0x4169d6['getElementsByClassName']&&_0x497731['getElementsByClassName'])return _0xd05a82['apply'](_0x2bd51a,_0x497731['getElementsByClassName'](_0x10b599)),_0x2bd51a;

}
}if(_0x4169d6['qsa']&&!_0x599fab[_0x47f562+'\x20']&&(!_0x33edd7||!_0x33edd7['test'](_0x47f562))){
if(0x1!==_0x3b5a7b)_0x54f4ee=_0x497731,_0x5166c1=_0x47f562;
else{
if('object'!==_0x497731['nodeName']['toLowerCase']()){
(_0x5abca1=_0x497731['getAttribute']('id'))?_0x5abca1=_0x5abca1['replace'](_0x22bde9,_0xb9c08f):_0x497731['setAttribute']('id',_0x5abca1=_0x2df495),_0x1bd0a5=_0x9db573(_0x47f562);
for(_0x10b599=_0x1bd0a5['length'];
_0x10b599--;
)_0x1bd0a5[_0x10b599]='#'+_0x5abca1+'\x20'+_0x5d4535(_0x1bd0a5[_0x10b599]);
_0x5166c1=_0x1bd0a5['join'](','),_0x54f4ee=_0x3ce2c9['test'](_0x47f562)&&_0x2a297d(_0x497731['parentNode'])||_0x497731;

}
}if(_0x5166c1)try{
return _0xd05a82['apply'](_0x2bd51a,_0x54f4ee['querySelectorAll'](_0x5166c1)),_0x2bd51a;

}catch(_0x3c4f69){

}finally{
_0x5abca1===_0x2df495&&_0x497731['removeAttribute']('id');

}
}
}return _0x145cc9(_0x47f562['replace'](_0x5dd211,'$1'),_0x497731,_0x2bd51a,_0x46bffa);

},_0x50a7a0=function(){
function _0x29f13d(_0x350105,_0x12b605){
return _0x5c8e78['push'](_0x350105+'\x20')>_0x2fbcf2['cacheLength']&&delete _0x29f13d[_0x5c8e78['shift']()],_0x29f13d[_0x350105+'\x20']=_0x12b605;

}var _0x5c8e78=[];
return _0x29f13d;

},_0x5bd54f=function(_0x4dcf31){
return _0x4dcf31[_0x2df495]=!0x0,_0x4dcf31;

},_0x1c1c06=function(_0x366978){
var _0x577a61=_0x6950d1['createElement']('fieldset');
try{
return!!_0x366978(_0x577a61);

}catch(_0x815636){
return!0x1;

}finally{
_0x577a61['parentNode']&&_0x577a61['parentNode']['removeChild'](_0x577a61);

}
},_0x3d49cd=function(_0x555de4,_0xa6ece2){
for(var _0x929a0b=_0x555de4['split']('|'),_0x374ce0=_0x929a0b['length'];
_0x374ce0--;
)_0x2fbcf2['attrHandle'][_0x929a0b[_0x374ce0]]=_0xa6ece2;

},_0x479264=function(_0x1a7981,_0x4c895a){
var _0x5a1fd6=_0x4c895a&&_0x1a7981,_0x4ca245=_0x5a1fd6&&0x1===_0x1a7981['nodeType']&&0x1===_0x4c895a['nodeType']&&_0x1a7981['sourceIndex']-_0x4c895a['sourceIndex'];
if(_0x4ca245)return _0x4ca245;
if(_0x5a1fd6){
for(;
_0x5a1fd6=_0x5a1fd6['nextSibling'];
)if(_0x5a1fd6===_0x4c895a)return-0x1;

}return _0x1a7981?0x1:-0x1;

},_0x3814c1=function(_0x3ee15f){
return function(_0x554e01){
return'input'===_0x554e01['nodeName']['toLowerCase']()&&_0x554e01['type']===_0x3ee15f;

};

},_0x1cf424=function(_0x1628bd){
return function(_0x2e7f4c){
var _0x4f6459=_0x2e7f4c['nodeName']['toLowerCase']();
return('input'===_0x4f6459||'button'===_0x4f6459)&&_0x2e7f4c['type']===_0x1628bd;

};

},_0x20c4aa=function(_0x1d1e51){
return function(_0x13282e){
return'form'in _0x13282e?_0x13282e['parentNode']&&!0x1===_0x13282e['disabled']?'label'in _0x13282e?'label'in _0x13282e['parentNode']?_0x13282e['parentNode']['disabled']===_0x1d1e51:_0x13282e['disabled']===_0x1d1e51:_0x13282e['isDisabled']===_0x1d1e51||_0x13282e['isDisabled']!==!_0x1d1e51&&_0x2d5d28(_0x13282e)===_0x1d1e51:_0x13282e['disabled']===_0x1d1e51:'label'in _0x13282e&&_0x13282e['disabled']===_0x1d1e51;

};

},_0x386a7b=function(_0x23e9a5){
return _0x5bd54f(function(_0x989d08){
return _0x989d08=+_0x989d08,_0x5bd54f(function(_0x3eddce,_0x2eebbc){
for(var _0x4e5ef5,_0xce2a56=_0x23e9a5([],_0x3eddce['length'],_0x989d08),_0x2dc687=_0xce2a56['length'];
_0x2dc687--;
)_0x3eddce[_0x4e5ef5=_0xce2a56[_0x2dc687]]&&(_0x3eddce[_0x4e5ef5]=!(_0x2eebbc[_0x4e5ef5]=_0x3eddce[_0x4e5ef5]));

});

});

},_0x2a297d=function(_0xf59c76){
return _0xf59c76&&'undefined'!=typeof _0xf59c76['getElementsByTagName']&&_0xf59c76;

},_0x41210f=function(){

},_0x5d4535=function(_0x49ccee){
for(var _0x47ca7a=0x0,_0x26f5c6=_0x49ccee['length'],_0x41b4d4='';
_0x47ca7a<_0x26f5c6;
_0x47ca7a++)_0x41b4d4+=_0x49ccee[_0x47ca7a]['value'];
return _0x41b4d4;

},_0x59a8be=function(_0x119cd6,_0x39d0c2,_0x113c6a){
var _0x1d1314=_0x39d0c2['dir'],_0x399f80=_0x39d0c2['next'],_0xf9af65=_0x399f80||_0x1d1314,_0x3dfcbb=_0x113c6a&&'parentNode'===_0xf9af65,_0x5a6c4b=_0x107e65++;
return _0x39d0c2['first']?function(_0x3339b2,_0x4379c6,_0x3ee103){
for(;
_0x3339b2=_0x3339b2[_0x1d1314];
)if(0x1===_0x3339b2['nodeType']||_0x3dfcbb)return _0x119cd6(_0x3339b2,_0x4379c6,_0x3ee103);
return!0x1;

}:function(_0x4d746d,_0x2dae6a,_0x21742c){
var _0x207deb,_0x516f27,_0x524cab,_0xf8d84a=[_0x236887,_0x5a6c4b];
if(_0x21742c)for(;
_0x4d746d=_0x4d746d[_0x1d1314];
){
if((0x1===_0x4d746d['nodeType']||_0x3dfcbb)&&_0x119cd6(_0x4d746d,_0x2dae6a,_0x21742c))return!0x0;

}else{
for(;
_0x4d746d=_0x4d746d[_0x1d1314];
)if(0x1===_0x4d746d['nodeType']||_0x3dfcbb){
if(_0x524cab=_0x4d746d[_0x2df495]||(_0x4d746d[_0x2df495]={

}),_0x516f27=_0x524cab[_0x4d746d['uniqueID']]||(_0x524cab[_0x4d746d['uniqueID']]={

}),_0x399f80&&_0x399f80===_0x4d746d['nodeName']['toLowerCase']())_0x4d746d=_0x4d746d[_0x1d1314]||_0x4d746d;
else{
if((_0x207deb=_0x516f27[_0xf9af65])&&_0x207deb[0x0]===_0x236887&&_0x207deb[0x1]===_0x5a6c4b)return _0xf8d84a[0x2]=_0x207deb[0x2];
if(_0x516f27[_0xf9af65]=_0xf8d84a,_0xf8d84a[0x2]=_0x119cd6(_0x4d746d,_0x2dae6a,_0x21742c))return!0x0;

}
}
}return!0x1;

};

},_0x3e2299=function(_0x40c149){
return 0x1<_0x40c149['length']?function(_0x3f455b,_0x32e74,_0x4319b6){
for(var _0x1ad34c=_0x40c149['length'];
_0x1ad34c--;
)if(!_0x40c149[_0x1ad34c](_0x3f455b,_0x32e74,_0x4319b6))return!0x1;
return!0x0;

}:_0x40c149[0x0];

},_0xf5647b=function(_0x3b5888,_0x543798,_0x2b559a,_0x1c909c,_0x502dae){
for(var _0x31ae51,_0x4db85f=[],_0x3ee8bb=0x0,_0x556a4=_0x3b5888['length'],_0x5a99ec=null!=_0x543798;
_0x3ee8bb<_0x556a4;
_0x3ee8bb++)(_0x31ae51=_0x3b5888[_0x3ee8bb])&&(_0x2b559a&&!_0x2b559a(_0x31ae51,_0x1c909c,_0x502dae)||(_0x4db85f['push'](_0x31ae51),_0x5a99ec&&_0x543798['push'](_0x3ee8bb)));
return _0x4db85f;

},_0x4f7e4a=function(_0x297dc0,_0x314e8b,_0x50a6f4,_0x39dae3,_0x2d3ed8,_0x92cd47){
return _0x39dae3&&!_0x39dae3[_0x2df495]&&(_0x39dae3=_0x4f7e4a(_0x39dae3)),_0x2d3ed8&&!_0x2d3ed8[_0x2df495]&&(_0x2d3ed8=_0x4f7e4a(_0x2d3ed8,_0x92cd47)),_0x5bd54f(function(_0x5239ac,_0x2f255e,_0xb2cb8d,_0x286bf2){
var _0x3a87d6,_0x46f7cc,_0x305a83=[],_0x4bfb87=[],_0x4e4151=_0x2f255e['length'],_0x88f6db;
if(!(_0x88f6db=_0x5239ac)){
_0x88f6db=_0x314e8b||'*';
for(var _0x230f91=_0xb2cb8d['nodeType']?[_0xb2cb8d]:_0xb2cb8d,_0x27f797=[],_0x3c6ad8=0x0,_0x35b38b=_0x230f91['length'];
_0x3c6ad8<_0x35b38b;
_0x3c6ad8++)_0x4d0b66(_0x88f6db,_0x230f91[_0x3c6ad8],_0x27f797);
_0x88f6db=_0x27f797;

}_0x88f6db=!_0x297dc0||!_0x5239ac&&_0x314e8b?_0x88f6db:_0xf5647b(_0x88f6db,_0x305a83,_0x297dc0,_0xb2cb8d,_0x286bf2),_0x230f91=_0x50a6f4?_0x2d3ed8||(_0x5239ac?_0x297dc0:_0x4e4151||_0x39dae3)?[]:_0x2f255e:_0x88f6db;
if(_0x50a6f4&&_0x50a6f4(_0x88f6db,_0x230f91,_0xb2cb8d,_0x286bf2),_0x39dae3){
_0x3a87d6=_0xf5647b(_0x230f91,_0x4bfb87),_0x39dae3(_0x3a87d6,[],_0xb2cb8d,_0x286bf2);
for(_0xb2cb8d=_0x3a87d6['length'];
_0xb2cb8d--;
)(_0x46f7cc=_0x3a87d6[_0xb2cb8d])&&(_0x230f91[_0x4bfb87[_0xb2cb8d]]=!(_0x88f6db[_0x4bfb87[_0xb2cb8d]]=_0x46f7cc));

}if(_0x5239ac){
if(_0x2d3ed8||_0x297dc0){
if(_0x2d3ed8){
_0x3a87d6=[];
for(_0xb2cb8d=_0x230f91['length'];
_0xb2cb8d--;
)(_0x46f7cc=_0x230f91[_0xb2cb8d])&&_0x3a87d6['push'](_0x88f6db[_0xb2cb8d]=_0x46f7cc);
_0x2d3ed8(null,_0x230f91=[],_0x3a87d6,_0x286bf2);

}for(_0xb2cb8d=_0x230f91['length'];
_0xb2cb8d--;
)(_0x46f7cc=_0x230f91[_0xb2cb8d])&&-0x1<(_0x3a87d6=_0x2d3ed8?_0x2de8d2(_0x5239ac,_0x46f7cc):_0x305a83[_0xb2cb8d])&&(_0x5239ac[_0x3a87d6]=!(_0x2f255e[_0x3a87d6]=_0x46f7cc));

}
}else _0x230f91=_0xf5647b(_0x230f91===_0x2f255e?_0x230f91['splice'](_0x4e4151,_0x230f91['length']):_0x230f91),_0x2d3ed8?_0x2d3ed8(null,_0x2f255e,_0x230f91,_0x286bf2):_0xd05a82['apply'](_0x2f255e,_0x230f91);

});

},_0x3f35c3=function(_0x4fb843){
var _0x2461d0,_0x1b3a0d,_0x267f0e,_0x463cf9=_0x4fb843['length'],_0x49fe1b=_0x2fbcf2['relative'][_0x4fb843[0x0]['type']];
_0x1b3a0d=_0x49fe1b||_0x2fbcf2['relative']['\x20'];
for(var _0x51d67f=_0x49fe1b?0x1:0x0,_0x1c7375=_0x59a8be(function(_0x1105fa){
return _0x1105fa===_0x2461d0;

},_0x1b3a0d,!0x0),_0x3e5386=_0x59a8be(function(_0x1486a2){
return-0x1<_0x2de8d2(_0x2461d0,_0x1486a2);

},_0x1b3a0d,!0x0),_0x7b74bb=[function(_0x43c3c2,_0x4faaa9,_0x14b38d){
return _0x43c3c2=!_0x49fe1b&&(_0x14b38d||_0x4faaa9!==_0xf2d64b)||((_0x2461d0=_0x4faaa9)['nodeType']?_0x1c7375(_0x43c3c2,_0x4faaa9,_0x14b38d):_0x3e5386(_0x43c3c2,_0x4faaa9,_0x14b38d)),(_0x2461d0=null,_0x43c3c2);

}];
_0x51d67f<_0x463cf9;
_0x51d67f++)if(_0x1b3a0d=_0x2fbcf2['relative'][_0x4fb843[_0x51d67f]['type']])_0x7b74bb=[_0x59a8be(_0x3e2299(_0x7b74bb),_0x1b3a0d)];
else{
if(_0x1b3a0d=_0x2fbcf2['filter'][_0x4fb843[_0x51d67f]['type']]['apply'](null,_0x4fb843[_0x51d67f]['matches']),_0x1b3a0d[_0x2df495]){
for(_0x267f0e=++_0x51d67f;
_0x267f0e<_0x463cf9&&!_0x2fbcf2['relative'][_0x4fb843[_0x267f0e]['type']];
_0x267f0e++);
return _0x4f7e4a(0x1<_0x51d67f&&_0x3e2299(_0x7b74bb),0x1<_0x51d67f&&_0x5d4535(_0x4fb843['slice'](0x0,_0x51d67f-0x1)['concat']({
'value':'\x20'===_0x4fb843[_0x51d67f-0x2]['type']?'*':''
}))['replace'](_0x5dd211,'$1'),_0x1b3a0d,_0x51d67f<_0x267f0e&&_0x3f35c3(_0x4fb843['slice'](_0x51d67f,_0x267f0e)),_0x267f0e<_0x463cf9&&_0x3f35c3(_0x4fb843=_0x4fb843['slice'](_0x267f0e)),_0x267f0e<_0x463cf9&&_0x5d4535(_0x4fb843));

}_0x7b74bb['push'](_0x1b3a0d);

}return _0x3e2299(_0x7b74bb);

},_0x3fb3db,_0x4169d6,_0x2fbcf2,_0x54d962,_0x58fbf1,_0x9db573,_0x4067dd,_0x145cc9,_0xf2d64b,_0x466e18,_0x20ba07,_0x45878e,_0x6950d1,_0x1011ca,_0x1da336,_0x33edd7,_0x1c68d9,_0x10f59f,_0x45cd97,_0x2df495='sizzle'+0x1*new Date(),_0xdcafcc=_0x2f0643['document'],_0x236887=0x0,_0x107e65=0x0,_0x22bc0a=_0x50a7a0(),_0x24b426=_0x50a7a0(),_0x599fab=_0x50a7a0(),_0x2887b8=function(_0x291e43,_0x34dd11){
return _0x291e43===_0x34dd11&&(_0x20ba07=!0x0),0x0;

},_0x3ed733={

}['hasOwnProperty'],_0x447b35=[],_0x4937ee=_0x447b35['pop'],_0x1e066d=_0x447b35['push'],_0xd05a82=_0x447b35['push'],_0x56df72=_0x447b35['slice'],_0x2de8d2=function(_0x5434ef,_0x1b0c4c){
for(var _0xbac419=0x0,_0x8bea45=_0x5434ef['length'];
_0xbac419<_0x8bea45;
_0xbac419++)if(_0x5434ef[_0xbac419]===_0x1b0c4c)return _0xbac419;
return-0x1;

},_0x30ee32=/[\x20\t\r\n\f]+/g,_0x5dd211=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x30521c=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x3efda8=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x24f9b0=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x307715=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0xd82eee=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x1d8bcf={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x1366d9=/^(?:input|select|textarea|button)$/i,_0x44fd73=/^h\d$/i,_0x9b0cce=/^[^{
]+\{
\s*\[native \w/,_0x368647=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x3ce2c9=/[+~]/,_0x454500=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x4216e2=function(_0x590ed1,_0x47c31e,_0x58989e){
return _0x590ed1='0x'+_0x47c31e-0x10000,_0x590ed1!==_0x590ed1||_0x58989e?_0x47c31e:0x0>_0x590ed1?String['fromCharCode'](_0x590ed1+0x10000):String['fromCharCode'](_0x590ed1>>0xa|0xd800,0x3ff&_0x590ed1|0xdc00);

},_0x22bde9=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0xb9c08f=function(_0x498058,_0x3c07d1){
return _0x3c07d1?'\x00'===_0x498058?'�':_0x498058['slice'](0x0,-0x1)+'\x5c'+_0x498058['charCodeAt'](_0x498058['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x498058;

},_0x26f6a7=function(){
_0x45878e();

},_0x2d5d28=_0x59a8be(function(_0x91c149){
return!0x0===_0x91c149['disabled']&&('form'in _0x91c149||'label'in _0x91c149);

},{
'dir':'parentNode','next':'legend'
});
try{
_0xd05a82['apply'](_0x447b35=_0x56df72['call'](_0xdcafcc['childNodes']),_0xdcafcc['childNodes']),_0x447b35[_0xdcafcc['childNodes']['length']]['nodeType'];

}catch(_0x19dcd3){
_0xd05a82={
'apply':_0x447b35['length']?function(_0xc55fcd,_0x21b158){
_0x1e066d['apply'](_0xc55fcd,_0x56df72['call'](_0x21b158));

}:function(_0x4051c,_0x37338a){
for(var _0x31d69e=_0x4051c['length'],_0x40575a=0x0;
_0x4051c[_0x31d69e++]=_0x37338a[_0x40575a++];
);
_0x4051c['length']=_0x31d69e-0x1;

}
};

}_0x4169d6=_0x4d0b66['support']={

},_0x58fbf1=_0x4d0b66['isXML']=function(_0x2ec0c1){
return _0x2ec0c1=_0x2ec0c1&&(_0x2ec0c1['ownerDocument']||_0x2ec0c1)['documentElement'],!!_0x2ec0c1&&'HTML'!==_0x2ec0c1['nodeName'];

},_0x45878e=_0x4d0b66['setDocument']=function(_0x5718a4){
var _0x821022,_0x4fa309;
return _0x5718a4=_0x5718a4?_0x5718a4['ownerDocument']||_0x5718a4:_0xdcafcc,_0x5718a4!==_0x6950d1&&0x9===_0x5718a4['nodeType']&&_0x5718a4['documentElement']?(_0x6950d1=_0x5718a4,_0x1011ca=_0x6950d1['documentElement'],_0x1da336=!_0x58fbf1(_0x6950d1),_0xdcafcc!==_0x6950d1&&(_0x4fa309=_0x6950d1['defaultView'])&&_0x4fa309['top']!==_0x4fa309&&(_0x4fa309['addEventListener']?_0x4fa309['addEventListener']('unload',_0x26f6a7,!0x1):_0x4fa309['attachEvent']&&_0x4fa309['attachEvent']('onunload',_0x26f6a7)),_0x4169d6['attributes']=_0x1c1c06(function(_0x49aeb5){
return _0x49aeb5['className']='i',!_0x49aeb5['getAttribute']('className');

}),_0x4169d6['getElementsByTagName']=_0x1c1c06(function(_0x4d1705){
return _0x4d1705['appendChild'](_0x6950d1['createComment']('')),!_0x4d1705['getElementsByTagName']('*')['length'];

}),_0x4169d6['getElementsByClassName']=_0x9b0cce['test'](_0x6950d1['getElementsByClassName']),_0x4169d6['getById']=_0x1c1c06(function(_0x152121){
return _0x1011ca['appendChild'](_0x152121)['id']=_0x2df495,!_0x6950d1['getElementsByName']||!_0x6950d1['getElementsByName'](_0x2df495)['length'];

}),_0x4169d6['getById']?(_0x2fbcf2['filter']['ID']=function(_0xf75884){
var _0x4b7b69=_0xf75884['replace'](_0x454500,_0x4216e2);
return function(_0x525733){
return _0x525733['getAttribute']('id')===_0x4b7b69;

};

},_0x2fbcf2['find']['ID']=function(_0x43409e,_0x71fdec){
if('undefined'!=typeof _0x71fdec['getElementById']&&_0x1da336){
var _0x389a29=_0x71fdec['getElementById'](_0x43409e);
return _0x389a29?[_0x389a29]:[];

}
}):(_0x2fbcf2['filter']['ID']=function(_0x3dffd8){
var _0xc8b1b8=_0x3dffd8['replace'](_0x454500,_0x4216e2);
return function(_0x51513a){
return(_0x51513a='undefined'!=typeof _0x51513a['getAttributeNode']&&_0x51513a['getAttributeNode']('id'))&&_0x51513a['value']===_0xc8b1b8;

};

},_0x2fbcf2['find']['ID']=function(_0x5b943d,_0x4a17b8){
if('undefined'!=typeof _0x4a17b8['getElementById']&&_0x1da336){
var _0x2c8e2f,_0x146165,_0x111979,_0x4114fc=_0x4a17b8['getElementById'](_0x5b943d);
if(_0x4114fc){
if(_0x2c8e2f=_0x4114fc['getAttributeNode']('id'),_0x2c8e2f&&_0x2c8e2f['value']===_0x5b943d)return[_0x4114fc];
_0x111979=_0x4a17b8['getElementsByName'](_0x5b943d);
for(_0x146165=0x0;
_0x4114fc=_0x111979[_0x146165++];
)if(_0x2c8e2f=_0x4114fc['getAttributeNode']('id'),_0x2c8e2f&&_0x2c8e2f['value']===_0x5b943d)return[_0x4114fc];

}return[];

}
}),_0x2fbcf2['find']['TAG']=_0x4169d6['getElementsByTagName']?function(_0x5e2268,_0x4900ae){
return'undefined'!=typeof _0x4900ae['getElementsByTagName']?_0x4900ae['getElementsByTagName'](_0x5e2268):_0x4169d6['qsa']?_0x4900ae['querySelectorAll'](_0x5e2268):void 0x0;

}:function(_0x3d5b8b,_0x2fd8c5){
var _0xb2546b,_0x5c0a02=[],_0x50569d=0x0,_0x50d4aa=_0x2fd8c5['getElementsByTagName'](_0x3d5b8b);
if('*'===_0x3d5b8b){
for(;
_0xb2546b=_0x50d4aa[_0x50569d++];
)0x1===_0xb2546b['nodeType']&&_0x5c0a02['push'](_0xb2546b);
return _0x5c0a02;

}return _0x50d4aa;

},_0x2fbcf2['find']['CLASS']=_0x4169d6['getElementsByClassName']&&function(_0x5ded74,_0x3f8196){
if('undefined'!=typeof _0x3f8196['getElementsByClassName']&&_0x1da336)return _0x3f8196['getElementsByClassName'](_0x5ded74);

},_0x1c68d9=[],_0x33edd7=[],(_0x4169d6['qsa']=_0x9b0cce['test'](_0x6950d1['querySelectorAll']))&&(_0x1c1c06(function(_0x476556){
_0x1011ca['appendChild'](_0x476556)['innerHTML']='<a\x20id=\x27'+_0x2df495+'\x27></a><select\x20id=\x27'+_0x2df495+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x476556['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x33edd7['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x476556['querySelectorAll']('[selected]')['length']||_0x33edd7['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x476556['querySelectorAll']('[id~='+_0x2df495+'-]')['length']||_0x33edd7['push']('~='),_0x476556['querySelectorAll'](':checked')['length']||_0x33edd7['push'](':checked'),_0x476556['querySelectorAll']('a#'+_0x2df495+'+*')['length']||_0x33edd7['push']('.#.+[+~]');

}),_0x1c1c06(function(_0x30d21e){
_0x30d21e['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x27cfaa=_0x6950d1['createElement']('input');
_0x27cfaa['setAttribute']('type','hidden'),_0x30d21e['appendChild'](_0x27cfaa)['setAttribute']('name','D'),_0x30d21e['querySelectorAll']('[name=d]')['length']&&_0x33edd7['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x30d21e['querySelectorAll'](':enabled')['length']&&_0x33edd7['push'](':enabled',':disabled'),_0x1011ca['appendChild'](_0x30d21e)['disabled']=!0x0,0x2!==_0x30d21e['querySelectorAll'](':disabled')['length']&&_0x33edd7['push'](':enabled',':disabled'),_0x30d21e['querySelectorAll']('*,:x'),_0x33edd7['push'](',.*:');

})),(_0x4169d6['matchesSelector']=_0x9b0cce['test'](_0x10f59f=_0x1011ca['matches']||_0x1011ca['webkitMatchesSelector']||_0x1011ca['mozMatchesSelector']||_0x1011ca['oMatchesSelector']||_0x1011ca['msMatchesSelector']))&&_0x1c1c06(function(_0x3fc75b){
_0x4169d6['disconnectedMatch']=_0x10f59f['call'](_0x3fc75b,'*'),_0x10f59f['call'](_0x3fc75b,'[s!=\x27\x27]:x'),_0x1c68d9['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x33edd7=_0x33edd7['length']&&RegExp(_0x33edd7['join']('|')),_0x1c68d9=_0x1c68d9['length']&&RegExp(_0x1c68d9['join']('|')),_0x821022=_0x9b0cce['test'](_0x1011ca['compareDocumentPosition']),_0x45cd97=_0x821022||_0x9b0cce['test'](_0x1011ca['contains'])?function(_0xd8bcee,_0x8f46f7){
var _0x5a4a21=0x9===_0xd8bcee['nodeType']?_0xd8bcee['documentElement']:_0xd8bcee,_0x2803e6=_0x8f46f7&&_0x8f46f7['parentNode'];
return _0xd8bcee===_0x2803e6||!(!_0x2803e6||0x1!==_0x2803e6['nodeType']||!(_0x5a4a21['contains']?_0x5a4a21['contains'](_0x2803e6):_0xd8bcee['compareDocumentPosition']&&0x10&_0xd8bcee['compareDocumentPosition'](_0x2803e6)));

}:function(_0x2ee33b,_0x520cff){
if(_0x520cff){
for(;
_0x520cff=_0x520cff['parentNode'];
)if(_0x520cff===_0x2ee33b)return!0x0;

}return!0x1;

},_0x2887b8=_0x821022?function(_0x3c014e,_0x4460a6){
if(_0x3c014e===_0x4460a6)return _0x20ba07=!0x0,0x0;
var _0x3eb341=!_0x3c014e['compareDocumentPosition']-!_0x4460a6['compareDocumentPosition'];
return _0x3eb341?_0x3eb341:(_0x3eb341=(_0x3c014e['ownerDocument']||_0x3c014e)===(_0x4460a6['ownerDocument']||_0x4460a6)?_0x3c014e['compareDocumentPosition'](_0x4460a6):0x1,0x1&_0x3eb341||!_0x4169d6['sortDetached']&&_0x4460a6['compareDocumentPosition'](_0x3c014e)===_0x3eb341?_0x3c014e===_0x6950d1||_0x3c014e['ownerDocument']===_0xdcafcc&&_0x45cd97(_0xdcafcc,_0x3c014e)?-0x1:_0x4460a6===_0x6950d1||_0x4460a6['ownerDocument']===_0xdcafcc&&_0x45cd97(_0xdcafcc,_0x4460a6)?0x1:_0x466e18?_0x2de8d2(_0x466e18,_0x3c014e)-_0x2de8d2(_0x466e18,_0x4460a6):0x0:0x4&_0x3eb341?-0x1:0x1);

}:function(_0x14daaa,_0xc8fe08){
if(_0x14daaa===_0xc8fe08)return _0x20ba07=!0x0,0x0;
var _0x266fa5,_0x3596b7=0x0;
_0x266fa5=_0x14daaa['parentNode'];
var _0xc777ed=_0xc8fe08['parentNode'],_0x5338f1=[_0x14daaa],_0x57a877=[_0xc8fe08];
if(!_0x266fa5||!_0xc777ed)return _0x14daaa===_0x6950d1?-0x1:_0xc8fe08===_0x6950d1?0x1:_0x266fa5?-0x1:_0xc777ed?0x1:_0x466e18?_0x2de8d2(_0x466e18,_0x14daaa)-_0x2de8d2(_0x466e18,_0xc8fe08):0x0;
if(_0x266fa5===_0xc777ed)return _0x479264(_0x14daaa,_0xc8fe08);
for(_0x266fa5=_0x14daaa;
_0x266fa5=_0x266fa5['parentNode'];
)_0x5338f1['unshift'](_0x266fa5);
for(_0x266fa5=_0xc8fe08;
_0x266fa5=_0x266fa5['parentNode'];
)_0x57a877['unshift'](_0x266fa5);
for(;
_0x5338f1[_0x3596b7]===_0x57a877[_0x3596b7];
)_0x3596b7++;
return _0x3596b7?_0x479264(_0x5338f1[_0x3596b7],_0x57a877[_0x3596b7]):_0x5338f1[_0x3596b7]===_0xdcafcc?-0x1:_0x57a877[_0x3596b7]===_0xdcafcc?0x1:0x0;

},_0x6950d1):_0x6950d1;

},_0x4d0b66['matches']=function(_0x43c475,_0x4a5c76){
return _0x4d0b66(_0x43c475,null,null,_0x4a5c76);

},_0x4d0b66['matchesSelector']=function(_0x575d9c,_0x14b6a9){
if((_0x575d9c['ownerDocument']||_0x575d9c)!==_0x6950d1&&_0x45878e(_0x575d9c),_0x14b6a9=_0x14b6a9['replace'](_0x24f9b0,'=\x27$1\x27]'),_0x4169d6['matchesSelector']&&_0x1da336&&!_0x599fab[_0x14b6a9+'\x20']&&(!_0x1c68d9||!_0x1c68d9['test'](_0x14b6a9))&&(!_0x33edd7||!_0x33edd7['test'](_0x14b6a9)))try{
var _0x1d555e=_0x10f59f['call'](_0x575d9c,_0x14b6a9);
if(_0x1d555e||_0x4169d6['disconnectedMatch']||_0x575d9c['document']&&0xb!==_0x575d9c['document']['nodeType'])return _0x1d555e;

}catch(_0x55da46){

}return 0x0<_0x4d0b66(_0x14b6a9,_0x6950d1,null,[_0x575d9c])['length'];

},_0x4d0b66['contains']=function(_0x5c36f6,_0x1f4c24){
return(_0x5c36f6['ownerDocument']||_0x5c36f6)!==_0x6950d1&&_0x45878e(_0x5c36f6),_0x45cd97(_0x5c36f6,_0x1f4c24);

},_0x4d0b66['attr']=function(_0x4d60f9,_0x436083){
(_0x4d60f9['ownerDocument']||_0x4d60f9)!==_0x6950d1&&_0x45878e(_0x4d60f9);
var _0x95878b=_0x2fbcf2['attrHandle'][_0x436083['toLowerCase']()],_0x95878b=_0x95878b&&_0x3ed733['call'](_0x2fbcf2['attrHandle'],_0x436083['toLowerCase']())?_0x95878b(_0x4d60f9,_0x436083,!_0x1da336):void 0x0;
return void 0x0!==_0x95878b?_0x95878b:_0x4169d6['attributes']||!_0x1da336?_0x4d60f9['getAttribute'](_0x436083):(_0x95878b=_0x4d60f9['getAttributeNode'](_0x436083))&&_0x95878b['specified']?_0x95878b['value']:null;

},_0x4d0b66['escape']=function(_0x4dfeda){
return(_0x4dfeda+'')['replace'](_0x22bde9,_0xb9c08f);

},_0x4d0b66['error']=function(_0x1ae929){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x1ae929);

},_0x4d0b66['uniqueSort']=function(_0x592f41){
var _0x5357d2,_0xdae7a8=[],_0x4c9920=0x0,_0x6703e5=0x0;
if(_0x20ba07=!_0x4169d6['detectDuplicates'],_0x466e18=!_0x4169d6['sortStable']&&_0x592f41['slice'](0x0),_0x592f41['sort'](_0x2887b8),_0x20ba07){
for(;
_0x5357d2=_0x592f41[_0x6703e5++];
)_0x5357d2===_0x592f41[_0x6703e5]&&(_0x4c9920=_0xdae7a8['push'](_0x6703e5));
for(;
_0x4c9920--;
)_0x592f41['splice'](_0xdae7a8[_0x4c9920],0x1);

}return _0x466e18=null,_0x592f41;

},_0x54d962=_0x4d0b66['getText']=function(_0x4609ea){
var _0x3cb5b2,_0xa579ae='',_0x1c6340=0x0;
if(_0x3cb5b2=_0x4609ea['nodeType']){
if(0x1===_0x3cb5b2||0x9===_0x3cb5b2||0xb===_0x3cb5b2){
if('string'==typeof _0x4609ea['textContent'])return _0x4609ea['textContent'];
for(_0x4609ea=_0x4609ea['firstChild'];
_0x4609ea;
_0x4609ea=_0x4609ea['nextSibling'])_0xa579ae+=_0x54d962(_0x4609ea);

}else{
if(0x3===_0x3cb5b2||0x4===_0x3cb5b2)return _0x4609ea['nodeValue'];

}
}else{
for(;
_0x3cb5b2=_0x4609ea[_0x1c6340++];
)_0xa579ae+=_0x54d962(_0x3cb5b2);

}return _0xa579ae;

},_0x2fbcf2=_0x4d0b66['selectors']={
'cacheLength':0x32,'createPseudo':_0x5bd54f,'match':_0x1d8bcf,'attrHandle':{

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
'ATTR':function(_0x468514){
return _0x468514[0x1]=_0x468514[0x1]['replace'](_0x454500,_0x4216e2),_0x468514[0x3]=(_0x468514[0x3]||_0x468514[0x4]||_0x468514[0x5]||'')['replace'](_0x454500,_0x4216e2),'~='===_0x468514[0x2]&&(_0x468514[0x3]='\x20'+_0x468514[0x3]+'\x20'),_0x468514['slice'](0x0,0x4);

},'CHILD':function(_0x50345b){
return _0x50345b[0x1]=_0x50345b[0x1]['toLowerCase'](),'nth'===_0x50345b[0x1]['slice'](0x0,0x3)?(_0x50345b[0x3]||_0x4d0b66['error'](_0x50345b[0x0]),_0x50345b[0x4]=+(_0x50345b[0x4]?_0x50345b[0x5]+(_0x50345b[0x6]||0x1):0x2*('even'===_0x50345b[0x3]||'odd'===_0x50345b[0x3])),_0x50345b[0x5]=+(_0x50345b[0x7]+_0x50345b[0x8]||'odd'===_0x50345b[0x3])):_0x50345b[0x3]&&_0x4d0b66['error'](_0x50345b[0x0]),_0x50345b;

},'PSEUDO':function(_0x291dc4){
var _0x2f18bd,_0x1fe8ef=!_0x291dc4[0x6]&&_0x291dc4[0x2];
return _0x1d8bcf['CHILD']['test'](_0x291dc4[0x0])?null:(_0x291dc4[0x3]?_0x291dc4[0x2]=_0x291dc4[0x4]||_0x291dc4[0x5]||'':_0x1fe8ef&&_0x307715['test'](_0x1fe8ef)&&(_0x2f18bd=_0x9db573(_0x1fe8ef,!0x0))&&(_0x2f18bd=_0x1fe8ef['indexOf'](')',_0x1fe8ef['length']-_0x2f18bd)-_0x1fe8ef['length'])&&(_0x291dc4[0x0]=_0x291dc4[0x0]['slice'](0x0,_0x2f18bd),_0x291dc4[0x2]=_0x1fe8ef['slice'](0x0,_0x2f18bd)),_0x291dc4['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x189c38){
var _0x57b6a1=_0x189c38['replace'](_0x454500,_0x4216e2)['toLowerCase']();
return'*'===_0x189c38?function(){
return!0x0;

}:function(_0x5209d5){
return _0x5209d5['nodeName']&&_0x5209d5['nodeName']['toLowerCase']()===_0x57b6a1;

};

},'CLASS':function(_0x19fdef){
var _0x131a18=_0x22bc0a[_0x19fdef+'\x20'];
return _0x131a18||(_0x131a18=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x19fdef+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x22bc0a(_0x19fdef,function(_0x804751){
return _0x131a18['test']('string'==typeof _0x804751['className']&&_0x804751['className']||'undefined'!=typeof _0x804751['getAttribute']&&_0x804751['getAttribute']('class')||'');

});

},'ATTR':function(_0x1ce550,_0x37ca15,_0x16b114){
return function(_0x4e6dfa){
return _0x4e6dfa=_0x4d0b66['attr'](_0x4e6dfa,_0x1ce550),null==_0x4e6dfa?'!='===_0x37ca15:!_0x37ca15||(_0x4e6dfa+='','='===_0x37ca15?_0x4e6dfa===_0x16b114:'!='===_0x37ca15?_0x4e6dfa!==_0x16b114:'^='===_0x37ca15?_0x16b114&&0x0===_0x4e6dfa['indexOf'](_0x16b114):'*='===_0x37ca15?_0x16b114&&-0x1<_0x4e6dfa['indexOf'](_0x16b114):'$='===_0x37ca15?_0x16b114&&_0x4e6dfa['slice'](-_0x16b114['length'])===_0x16b114:'~='===_0x37ca15?-0x1<('\x20'+_0x4e6dfa['replace'](_0x30ee32,'\x20')+'\x20')['indexOf'](_0x16b114):'|='===_0x37ca15&&(_0x4e6dfa===_0x16b114||_0x4e6dfa['slice'](0x0,_0x16b114['length']+0x1)===_0x16b114+'-'));

};

},'CHILD':function(_0x258502,_0x3983fa,_0x3cafa0,_0xf41d78,_0x1a5271){
var _0x2aadb1='nth'!==_0x258502['slice'](0x0,0x3),_0x1acd2a='last'!==_0x258502['slice'](-0x4),_0x3f1826='of-type'===_0x3983fa;
return 0x1===_0xf41d78&&0x0===_0x1a5271?function(_0x10817d){
return!!_0x10817d['parentNode'];

}:function(_0x3bb465,_0x39fa01,_0x1ae739){
var _0x1aa0e4,_0x200cd9,_0xce4c5e,_0x2a0def,_0x3f0806,_0x5cd79c;
_0x39fa01=_0x2aadb1!==_0x1acd2a?'nextSibling':'previousSibling';
var _0x28efec=_0x3bb465['parentNode'],_0x315f77=_0x3f1826&&_0x3bb465['nodeName']['toLowerCase']();
_0x1ae739=!_0x1ae739&&!_0x3f1826;
var _0x53adee=!0x1;
if(_0x28efec){
if(_0x2aadb1){
for(;
_0x39fa01;
){
for(_0x2a0def=_0x3bb465;
_0x2a0def=_0x2a0def[_0x39fa01];
)if(_0x3f1826?_0x2a0def['nodeName']['toLowerCase']()===_0x315f77:0x1===_0x2a0def['nodeType'])return!0x1;
_0x5cd79c=_0x39fa01='only'===_0x258502&&!_0x5cd79c&&'nextSibling';

}return!0x0;

}if(_0x5cd79c=[_0x1acd2a?_0x28efec['firstChild']:_0x28efec['lastChild']],_0x1acd2a&&_0x1ae739){
_0x2a0def=_0x28efec,_0xce4c5e=_0x2a0def[_0x2df495]||(_0x2a0def[_0x2df495]={

}),_0x200cd9=_0xce4c5e[_0x2a0def['uniqueID']]||(_0xce4c5e[_0x2a0def['uniqueID']]={

}),_0x1aa0e4=_0x200cd9[_0x258502]||[],_0x53adee=(_0x3f0806=_0x1aa0e4[0x0]===_0x236887&&_0x1aa0e4[0x1])&&_0x1aa0e4[0x2];
for(_0x2a0def=_0x3f0806&&_0x28efec['childNodes'][_0x3f0806];
_0x2a0def=++_0x3f0806&&_0x2a0def&&_0x2a0def[_0x39fa01]||(_0x53adee=_0x3f0806=0x0)||_0x5cd79c['pop']();
)if(0x1===_0x2a0def['nodeType']&&++_0x53adee&&_0x2a0def===_0x3bb465){
_0x200cd9[_0x258502]=[_0x236887,_0x3f0806,_0x53adee];
break;

}
}else{
if(_0x1ae739&&(_0x2a0def=_0x3bb465,_0xce4c5e=_0x2a0def[_0x2df495]||(_0x2a0def[_0x2df495]={

}),_0x200cd9=_0xce4c5e[_0x2a0def['uniqueID']]||(_0xce4c5e[_0x2a0def['uniqueID']]={

}),_0x1aa0e4=_0x200cd9[_0x258502]||[],_0x3f0806=_0x1aa0e4[0x0]===_0x236887&&_0x1aa0e4[0x1],_0x53adee=_0x3f0806),!0x1===_0x53adee){
for(;
(_0x2a0def=++_0x3f0806&&_0x2a0def&&_0x2a0def[_0x39fa01]||(_0x53adee=_0x3f0806=0x0)||_0x5cd79c['pop']())&&(!(_0x3f1826?_0x2a0def['nodeName']['toLowerCase']()===_0x315f77:0x1===_0x2a0def['nodeType'])||!++_0x53adee||!(_0x1ae739&&(_0xce4c5e=_0x2a0def[_0x2df495]||(_0x2a0def[_0x2df495]={

}),_0x200cd9=_0xce4c5e[_0x2a0def['uniqueID']]||(_0xce4c5e[_0x2a0def['uniqueID']]={

}),_0x200cd9[_0x258502]=[_0x236887,_0x53adee]),_0x2a0def===_0x3bb465));
);

}
}return _0x53adee-=_0x1a5271,_0x53adee===_0xf41d78||0x0===_0x53adee%_0xf41d78&&0x0<=_0x53adee/_0xf41d78;

}
};

},'PSEUDO':function(_0x50e593,_0x136b9d){
var _0x30fd91,_0x197695=_0x2fbcf2['pseudos'][_0x50e593]||_0x2fbcf2['setFilters'][_0x50e593['toLowerCase']()]||_0x4d0b66['error']('unsupported\x20pseudo:\x20'+_0x50e593);
return _0x197695[_0x2df495]?_0x197695(_0x136b9d):0x1<_0x197695['length']?(_0x30fd91=[_0x50e593,_0x50e593,'',_0x136b9d],_0x2fbcf2['setFilters']['hasOwnProperty'](_0x50e593['toLowerCase']())?_0x5bd54f(function(_0x2017fc,_0x59629c){
for(var _0x17225e,_0x324872=_0x197695(_0x2017fc,_0x136b9d),_0x14123c=_0x324872['length'];
_0x14123c--;
)_0x17225e=_0x2de8d2(_0x2017fc,_0x324872[_0x14123c]),_0x2017fc[_0x17225e]=!(_0x59629c[_0x17225e]=_0x324872[_0x14123c]);

}):function(_0x5f12ae){
return _0x197695(_0x5f12ae,0x0,_0x30fd91);

}):_0x197695;

}
},'pseudos':{
'not':_0x5bd54f(function(_0x82c816){
var _0x5cc6f5=[],_0x4fd39d=[],_0x268aa9=_0x4067dd(_0x82c816['replace'](_0x5dd211,'$1'));
return _0x268aa9[_0x2df495]?_0x5bd54f(function(_0x486272,_0x4d2c7c,_0x9bda15,_0x1340db){
var _0x2023c9;
_0x9bda15=_0x268aa9(_0x486272,null,_0x1340db,[]);
for(_0x1340db=_0x486272['length'];
_0x1340db--;
)(_0x2023c9=_0x9bda15[_0x1340db])&&(_0x486272[_0x1340db]=!(_0x4d2c7c[_0x1340db]=_0x2023c9));

}):function(_0x15a1d7,_0x3dc1f8,_0x4dc83f){
return _0x5cc6f5[0x0]=_0x15a1d7,_0x268aa9(_0x5cc6f5,null,_0x4dc83f,_0x4fd39d),_0x5cc6f5[0x0]=null,!_0x4fd39d['pop']();

};

}),'has':_0x5bd54f(function(_0x2dacd7){
return function(_0x374a76){
return 0x0<_0x4d0b66(_0x2dacd7,_0x374a76)['length'];

};

}),'contains':_0x5bd54f(function(_0x22fb91){
return _0x22fb91=_0x22fb91['replace'](_0x454500,_0x4216e2),function(_0xb9e1ce){
return-0x1<(_0xb9e1ce['textContent']||_0xb9e1ce['innerText']||_0x54d962(_0xb9e1ce))['indexOf'](_0x22fb91);

};

}),'lang':_0x5bd54f(function(_0x1c3dcb){
return _0xd82eee['test'](_0x1c3dcb||'')||_0x4d0b66['error']('unsupported\x20lang:\x20'+_0x1c3dcb),_0x1c3dcb=_0x1c3dcb['replace'](_0x454500,_0x4216e2)['toLowerCase'](),function(_0x487ce3){
var _0x237543;
do if(_0x237543=_0x1da336?_0x487ce3['lang']:_0x487ce3['getAttribute']('xml:lang')||_0x487ce3['getAttribute']('lang'))return _0x237543=_0x237543['toLowerCase'](),_0x237543===_0x1c3dcb||0x0===_0x237543['indexOf'](_0x1c3dcb+'-');
while((_0x487ce3=_0x487ce3['parentNode'])&&0x1===_0x487ce3['nodeType']);
return!0x1;

};

}),'target':function(_0x3e5a68){
var _0x378f27=_0x2f0643['location']&&_0x2f0643['location']['hash'];
return _0x378f27&&_0x378f27['slice'](0x1)===_0x3e5a68['id'];

},'root':function(_0x43ef69){
return _0x43ef69===_0x1011ca;

},'focus':function(_0x42cdcd){
return _0x42cdcd===_0x6950d1['activeElement']&&(!_0x6950d1['hasFocus']||_0x6950d1['hasFocus']())&&!(!_0x42cdcd['type']&&!_0x42cdcd['href']&&!~_0x42cdcd['tabIndex']);

},'enabled':_0x20c4aa(!0x1),'disabled':_0x20c4aa(!0x0),'checked':function(_0x12779a){
var _0x173d2a=_0x12779a['nodeName']['toLowerCase']();
return'input'===_0x173d2a&&!!_0x12779a['checked']||'option'===_0x173d2a&&!!_0x12779a['selected'];

},'selected':function(_0x56afa4){
return _0x56afa4['parentNode']&&_0x56afa4['parentNode']['selectedIndex'],!0x0===_0x56afa4['selected'];

},'empty':function(_0x503bcd){
for(_0x503bcd=_0x503bcd['firstChild'];
_0x503bcd;
_0x503bcd=_0x503bcd['nextSibling'])if(0x6>_0x503bcd['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x555cb1){
return!_0x2fbcf2['pseudos']['empty'](_0x555cb1);

},'header':function(_0x1a3ae3){
return _0x44fd73['test'](_0x1a3ae3['nodeName']);

},'input':function(_0x22dc34){
return _0x1366d9['test'](_0x22dc34['nodeName']);

},'button':function(_0x2f022d){
var _0x320414=_0x2f022d['nodeName']['toLowerCase']();
return'input'===_0x320414&&'button'===_0x2f022d['type']||'button'===_0x320414;

},'text':function(_0x4b6b4a){
var _0x450512;
return'input'===_0x4b6b4a['nodeName']['toLowerCase']()&&'text'===_0x4b6b4a['type']&&(null==(_0x450512=_0x4b6b4a['getAttribute']('type'))||'text'===_0x450512['toLowerCase']());

},'first':_0x386a7b(function(){
return[0x0];

}),'last':_0x386a7b(function(_0x5c77a4,_0x6fc21b){
return[_0x6fc21b-0x1];

}),'eq':_0x386a7b(function(_0x335a1e,_0x148cf0,_0xbce113){
return[0x0>_0xbce113?_0xbce113+_0x148cf0:_0xbce113];

}),'even':_0x386a7b(function(_0x5dcec0,_0x384bef){
for(var _0xe74af9=0x0;
_0xe74af9<_0x384bef;
_0xe74af9+=0x2)_0x5dcec0['push'](_0xe74af9);
return _0x5dcec0;

}),'odd':_0x386a7b(function(_0x4be940,_0x1cf55c){
for(var _0x7caef1=0x1;
_0x7caef1<_0x1cf55c;
_0x7caef1+=0x2)_0x4be940['push'](_0x7caef1);
return _0x4be940;

}),'lt':_0x386a7b(function(_0x3e5b45,_0x18002c,_0x5585a5){
for(_0x18002c=0x0>_0x5585a5?_0x5585a5+_0x18002c:_0x5585a5;
0x0<=--_0x18002c;
)_0x3e5b45['push'](_0x18002c);
return _0x3e5b45;

}),'gt':_0x386a7b(function(_0x48a0ec,_0x38be13,_0x4bb779){
for(_0x4bb779=0x0>_0x4bb779?_0x4bb779+_0x38be13:_0x4bb779;
++_0x4bb779<_0x38be13;
)_0x48a0ec['push'](_0x4bb779);
return _0x48a0ec;

})
}
},_0x2fbcf2['pseudos']['nth']=_0x2fbcf2['pseudos']['eq'];
for(_0x3fb3db in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x2fbcf2['pseudos'][_0x3fb3db]=_0x3814c1(_0x3fb3db);
for(_0x3fb3db in{
'submit':!0x0,'reset':!0x0
})_0x2fbcf2['pseudos'][_0x3fb3db]=_0x1cf424(_0x3fb3db);
_0x41210f['prototype']=_0x2fbcf2['filters']=_0x2fbcf2['pseudos'],_0x2fbcf2['setFilters']=new _0x41210f(),_0x9db573=_0x4d0b66['tokenize']=function(_0x124ff5,_0x37844f){
var _0x41988f,_0x1e82af,_0x56c4e0,_0x4de8c7,_0x35a5cc,_0x58261e,_0x4fcb30;
if(_0x35a5cc=_0x24b426[_0x124ff5+'\x20'])return _0x37844f?0x0:_0x35a5cc['slice'](0x0);
_0x35a5cc=_0x124ff5,_0x58261e=[];
for(_0x4fcb30=_0x2fbcf2['preFilter'];
_0x35a5cc;
){
_0x41988f&&!(_0x1e82af=_0x30521c['exec'](_0x35a5cc))||(_0x1e82af&&(_0x35a5cc=_0x35a5cc['slice'](_0x1e82af[0x0]['length'])||_0x35a5cc),_0x58261e['push'](_0x56c4e0=[])),_0x41988f=!0x1,(_0x1e82af=_0x3efda8['exec'](_0x35a5cc))&&(_0x41988f=_0x1e82af['shift'](),_0x56c4e0['push']({
'value':_0x41988f,'type':_0x1e82af[0x0]['replace'](_0x5dd211,'\x20')
}),_0x35a5cc=_0x35a5cc['slice'](_0x41988f['length']));
for(_0x4de8c7 in _0x2fbcf2['filter'])!(_0x1e82af=_0x1d8bcf[_0x4de8c7]['exec'](_0x35a5cc))||_0x4fcb30[_0x4de8c7]&&!(_0x1e82af=_0x4fcb30[_0x4de8c7](_0x1e82af))||(_0x41988f=_0x1e82af['shift'](),_0x56c4e0['push']({
'value':_0x41988f,'type':_0x4de8c7,'matches':_0x1e82af
}),_0x35a5cc=_0x35a5cc['slice'](_0x41988f['length']));
if(!_0x41988f)break;

}return _0x37844f?_0x35a5cc['length']:_0x35a5cc?_0x4d0b66['error'](_0x124ff5):_0x24b426(_0x124ff5,_0x58261e)['slice'](0x0);

},_0x21999d=(_0x4067dd=_0x4d0b66['compile']=function(_0x24e6e6,_0x51fb6c){
var _0x2d8f0a,_0x3cf9ce=[],_0x38f197=[],_0x3b1e0b=_0x599fab[_0x24e6e6+'\x20'];
if(!_0x3b1e0b){
_0x51fb6c||(_0x51fb6c=_0x9db573(_0x24e6e6));
for(_0x2d8f0a=_0x51fb6c['length'];
_0x2d8f0a--;
)_0x3b1e0b=_0x3f35c3(_0x51fb6c[_0x2d8f0a]),_0x3b1e0b[_0x2df495]?_0x3cf9ce['push'](_0x3b1e0b):_0x38f197['push'](_0x3b1e0b);
_0x2d8f0a=_0x599fab;
var _0x201043=0x0<_0x3cf9ce['length'],_0x517429=0x0<_0x38f197['length'],_0x3b1e0b=function(_0x34aad8,_0x42f7b3,_0x55e96b,_0x4d4b3f,_0x5b3580){
var _0x384981,_0x1fefcc,_0x10d2fd,_0x38b9f3=0x0,_0x1af4cd='0',_0x56c995=_0x34aad8&&[],_0x19a1b0=[],_0x3497d5=_0xf2d64b,_0x5a2f2a=_0x34aad8||_0x517429&&_0x2fbcf2['find']['TAG']('*',_0x5b3580),_0x5d8ef5=_0x236887+=null==_0x3497d5?0x1:Math['random']()||0.1,_0x3b3d0c=_0x5a2f2a['length'];
for(_0x5b3580&&(_0xf2d64b=_0x42f7b3===_0x6950d1||_0x42f7b3||_0x5b3580);
_0x1af4cd!==_0x3b3d0c&&null!=(_0x384981=_0x5a2f2a[_0x1af4cd]);
_0x1af4cd++){
if(_0x517429&&_0x384981){
_0x1fefcc=0x0;
for(_0x42f7b3||_0x384981['ownerDocument']===_0x6950d1||(_0x45878e(_0x384981),_0x55e96b=!_0x1da336);
_0x10d2fd=_0x38f197[_0x1fefcc++];
)if(_0x10d2fd(_0x384981,_0x42f7b3||_0x6950d1,_0x55e96b)){
_0x4d4b3f['push'](_0x384981);
break;

}_0x5b3580&&(_0x236887=_0x5d8ef5);

}_0x201043&&((_0x384981=!_0x10d2fd&&_0x384981)&&_0x38b9f3--,_0x34aad8&&_0x56c995['push'](_0x384981));

}if(_0x38b9f3+=_0x1af4cd,_0x201043&&_0x1af4cd!==_0x38b9f3){
for(_0x1fefcc=0x0;
_0x10d2fd=_0x3cf9ce[_0x1fefcc++];
)_0x10d2fd(_0x56c995,_0x19a1b0,_0x42f7b3,_0x55e96b);
if(_0x34aad8){
if(0x0<_0x38b9f3){
for(;
_0x1af4cd--;
)_0x56c995[_0x1af4cd]||_0x19a1b0[_0x1af4cd]||(_0x19a1b0[_0x1af4cd]=_0x4937ee['call'](_0x4d4b3f));

}_0x19a1b0=_0xf5647b(_0x19a1b0);

}_0xd05a82['apply'](_0x4d4b3f,_0x19a1b0),_0x5b3580&&!_0x34aad8&&0x0<_0x19a1b0['length']&&0x1<_0x38b9f3+_0x3cf9ce['length']&&_0x4d0b66['uniqueSort'](_0x4d4b3f);

}return _0x5b3580&&(_0x236887=_0x5d8ef5,_0xf2d64b=_0x3497d5),_0x56c995;

},_0x3b1e0b=_0x201043?_0x5bd54f(_0x3b1e0b):_0x3b1e0b,_0x3b1e0b=_0x2d8f0a(_0x24e6e6,_0x3b1e0b);
_0x3b1e0b['selector']=_0x24e6e6;

}return _0x3b1e0b;

},_0x145cc9=_0x4d0b66['select']=function(_0x1c36d2,_0x190901,_0x10fd3b,_0x3bd72d){
var _0x10d1eb,_0x4fcbe3,_0x185ef4,_0x227d9c,_0x33a92d,_0x2db19f='function'==typeof _0x1c36d2&&_0x1c36d2,_0x27c818=!_0x3bd72d&&_0x9db573(_0x1c36d2=_0x2db19f['selector']||_0x1c36d2);
if(_0x10fd3b=_0x10fd3b||[],0x1===_0x27c818['length']){
if(_0x4fcbe3=_0x27c818[0x0]=_0x27c818[0x0]['slice'](0x0),0x2<_0x4fcbe3['length']&&'ID'===(_0x185ef4=_0x4fcbe3[0x0])['type']&&0x9===_0x190901['nodeType']&&_0x1da336&&_0x2fbcf2['relative'][_0x4fcbe3[0x1]['type']]){
if(_0x190901=(_0x2fbcf2['find']['ID'](_0x185ef4['matches'][0x0]['replace'](_0x454500,_0x4216e2),_0x190901)||[])[0x0],!_0x190901)return _0x10fd3b;
_0x2db19f&&(_0x190901=_0x190901['parentNode']),_0x1c36d2=_0x1c36d2['slice'](_0x4fcbe3['shift']()['value']['length']);

}for(_0x10d1eb=_0x1d8bcf['needsContext']['test'](_0x1c36d2)?0x0:_0x4fcbe3['length'];
_0x10d1eb--&&!(_0x185ef4=_0x4fcbe3[_0x10d1eb],_0x2fbcf2['relative'][_0x227d9c=_0x185ef4['type']]);
)if((_0x33a92d=_0x2fbcf2['find'][_0x227d9c])&&(_0x3bd72d=_0x33a92d(_0x185ef4['matches'][0x0]['replace'](_0x454500,_0x4216e2),_0x3ce2c9['test'](_0x4fcbe3[0x0]['type'])&&_0x2a297d(_0x190901['parentNode'])||_0x190901))){
if(_0x4fcbe3['splice'](_0x10d1eb,0x1),_0x1c36d2=_0x3bd72d['length']&&_0x5d4535(_0x4fcbe3),!_0x1c36d2)return _0xd05a82['apply'](_0x10fd3b,_0x3bd72d),_0x10fd3b;
break;

}
}return(_0x2db19f||_0x4067dd(_0x1c36d2,_0x27c818))(_0x3bd72d,_0x190901,!_0x1da336,_0x10fd3b,!_0x190901||_0x3ce2c9['test'](_0x1c36d2)&&_0x2a297d(_0x190901['parentNode'])||_0x190901),_0x10fd3b;

},_0x4169d6['sortStable']=_0x2df495['split']('')['sort'](_0x2887b8)['join']('')===_0x2df495,_0x4169d6['detectDuplicates']=!!_0x20ba07,_0x45878e(),_0x4169d6['sortDetached']=_0x1c1c06(function(_0x25895f){
return 0x1&_0x25895f['compareDocumentPosition'](_0x6950d1['createElement']('fieldset'));

}),_0x1c1c06(function(_0x5e94f1){
return _0x5e94f1['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x5e94f1['firstChild']['getAttribute']('href');

})||_0x3d49cd('type|href|height|width',function(_0x32c06f,_0x14d7d0,_0x4c8231){
if(!_0x4c8231)return _0x32c06f['getAttribute'](_0x14d7d0,'type'===_0x14d7d0['toLowerCase']()?0x1:0x2);

}),_0x4169d6['attributes']&&_0x1c1c06(function(_0x6d94ca){
return _0x6d94ca['innerHTML']='<input/>',_0x6d94ca['firstChild']['setAttribute']('value',''),''===_0x6d94ca['firstChild']['getAttribute']('value');

})||_0x3d49cd('value',function(_0x41f07f,_0xbbcf33,_0x527d78){
if(!_0x527d78&&'input'===_0x41f07f['nodeName']['toLowerCase']())return _0x41f07f['defaultValue'];

}),_0x1c1c06(function(_0x5268ca){
return null==_0x5268ca['getAttribute']('disabled');

})||_0x3d49cd('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x966c8a,_0x35a305,_0x48eb9c){
var _0x29f5c6;
if(!_0x48eb9c)return!0x0===_0x966c8a[_0x35a305]?_0x35a305['toLowerCase']():(_0x29f5c6=_0x966c8a['getAttributeNode'](_0x35a305))&&_0x29f5c6['specified']?_0x29f5c6['value']:null;

}),_0x4d0b66),_0x16bdd7['find']=_0x21999d,_0x16bdd7['expr']=_0x21999d['selectors'],_0x16bdd7['expr'][':']=_0x16bdd7['expr']['pseudos'],_0x16bdd7['uniqueSort']=_0x16bdd7['unique']=_0x21999d['uniqueSort'],_0x16bdd7['text']=_0x21999d['getText'],_0x16bdd7['isXMLDoc']=_0x21999d['isXML'],_0x16bdd7['contains']=_0x21999d['contains'],_0x16bdd7['escapeSelector']=_0x21999d['escape'];
var _0x451eaa=function(_0x39cb02,_0x312f61,_0x6a3d2c){
for(var _0x4c740c=[],_0xc1e3a6=void 0x0!==_0x6a3d2c;
(_0x39cb02=_0x39cb02[_0x312f61])&&0x9!==_0x39cb02['nodeType'];
)if(0x1===_0x39cb02['nodeType']){
if(_0xc1e3a6&&_0x16bdd7(_0x39cb02)['is'](_0x6a3d2c))break;
_0x4c740c['push'](_0x39cb02);

}return _0x4c740c;

},_0x3404f2=function(_0xa6d4f4,_0x1d0bab){
for(var _0x5aa1ea=[];
_0xa6d4f4;
_0xa6d4f4=_0xa6d4f4['nextSibling'])0x1===_0xa6d4f4['nodeType']&&_0xa6d4f4!==_0x1d0bab&&_0x5aa1ea['push'](_0xa6d4f4);
return _0x5aa1ea;

},_0x5ef22d=_0x16bdd7['expr']['match']['needsContext'],_0x571c23=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x1a9394=/^.[^:#\[\.,]*$/;
_0x16bdd7['filter']=function(_0x1fbd17,_0x2cb4c5,_0xb4526b){
var _0x1e08fe=_0x2cb4c5[0x0];
return _0xb4526b&&(_0x1fbd17=':not('+_0x1fbd17+')'),0x1===_0x2cb4c5['length']&&0x1===_0x1e08fe['nodeType']?_0x16bdd7['find']['matchesSelector'](_0x1e08fe,_0x1fbd17)?[_0x1e08fe]:[]:_0x16bdd7['find']['matches'](_0x1fbd17,_0x16bdd7['grep'](_0x2cb4c5,function(_0x1fa9b6){
return 0x1===_0x1fa9b6['nodeType'];

}));

},_0x16bdd7['fn']['extend']({
'find':function(_0x526111){
var _0x10e496,_0xa8e110,_0x55e7cf=this['length'],_0x4179e5=this;
if('string'!=typeof _0x526111)return this['pushStack'](_0x16bdd7(_0x526111)['filter'](function(){
for(_0x10e496=0x0;
_0x10e496<_0x55e7cf;
_0x10e496++)if(_0x16bdd7['contains'](_0x4179e5[_0x10e496],this))return!0x0;

}));
_0xa8e110=this['pushStack']([]);
for(_0x10e496=0x0;
_0x10e496<_0x55e7cf;
_0x10e496++)_0x16bdd7['find'](_0x526111,_0x4179e5[_0x10e496],_0xa8e110);
return 0x1<_0x55e7cf?_0x16bdd7['uniqueSort'](_0xa8e110):_0xa8e110;

},'filter':function(_0x32f4d2){
return this['pushStack'](_0x103ebc(this,_0x32f4d2||[],!0x1));

},'not':function(_0x3da57d){
return this['pushStack'](_0x103ebc(this,_0x3da57d||[],!0x0));

},'is':function(_0x4ce908){
return!!_0x103ebc(this,'string'==typeof _0x4ce908&&_0x5ef22d['test'](_0x4ce908)?_0x16bdd7(_0x4ce908):_0x4ce908||[],!0x1)['length'];

}
});
var _0x364e15,_0x508175=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x16bdd7['fn']['init']=function(_0x1e8443,_0x56698f,_0x56f410){
var _0x52e313,_0xb4a890;
if(!_0x1e8443)return this;
if(_0x56f410=_0x56f410||_0x364e15,'string'==typeof _0x1e8443){
if(_0x52e313='<'===_0x1e8443[0x0]&&'>'===_0x1e8443[_0x1e8443['length']-0x1]&&0x3<=_0x1e8443['length']?[null,_0x1e8443,null]:_0x508175['exec'](_0x1e8443),!_0x52e313||!_0x52e313[0x1]&&_0x56698f)return!_0x56698f||_0x56698f['jquery']?(_0x56698f||_0x56f410)['find'](_0x1e8443):this['constructor'](_0x56698f)['find'](_0x1e8443);
if(_0x52e313[0x1]){
if(_0x56698f=_0x56698f instanceof _0x16bdd7?_0x56698f[0x0]:_0x56698f,_0x16bdd7['merge'](this,_0x16bdd7['parseHTML'](_0x52e313[0x1],_0x56698f&&_0x56698f['nodeType']?_0x56698f['ownerDocument']||_0x56698f:_0x50be17,!0x0)),_0x571c23['test'](_0x52e313[0x1])&&_0x16bdd7['isPlainObject'](_0x56698f)){
for(_0x52e313 in _0x56698f)_0x16bdd7['isFunction'](this[_0x52e313])?this[_0x52e313](_0x56698f[_0x52e313]):this['attr'](_0x52e313,_0x56698f[_0x52e313]);

}return this;

}return _0xb4a890=_0x50be17['getElementById'](_0x52e313[0x2]),_0xb4a890&&(this[0x0]=_0xb4a890,this['length']=0x1),this;

}return _0x1e8443['nodeType']?(this[0x0]=_0x1e8443,this['length']=0x1,this):_0x16bdd7['isFunction'](_0x1e8443)?void 0x0!==_0x56f410['ready']?_0x56f410['ready'](_0x1e8443):_0x1e8443(_0x16bdd7):_0x16bdd7['makeArray'](_0x1e8443,this);

})['prototype']=_0x16bdd7['fn'],_0x364e15=_0x16bdd7(_0x50be17);
var _0x24cae1=/^(?:parents|prev(?:Until|All))/,_0x15db97={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x16bdd7['fn']['extend']({
'has':function(_0x3e5a12){
var _0x2a51d=_0x16bdd7(_0x3e5a12,this),_0x42c4be=_0x2a51d['length'];
return this['filter'](function(){
for(var _0x45df00=0x0;
_0x45df00<_0x42c4be;
_0x45df00++)if(_0x16bdd7['contains'](this,_0x2a51d[_0x45df00]))return!0x0;

});

},'closest':function(_0x275389,_0x8bb617){
var _0x52e2df,_0x20e006=0x0,_0x20fbd1=this['length'],_0xad04f5=[],_0x4d6592='string'!=typeof _0x275389&&_0x16bdd7(_0x275389);
if(!_0x5ef22d['test'](_0x275389)){
for(;
_0x20e006<_0x20fbd1;
_0x20e006++)for(_0x52e2df=this[_0x20e006];
_0x52e2df&&_0x52e2df!==_0x8bb617;
_0x52e2df=_0x52e2df['parentNode'])if(0xb>_0x52e2df['nodeType']&&(_0x4d6592?-0x1<_0x4d6592['index'](_0x52e2df):0x1===_0x52e2df['nodeType']&&_0x16bdd7['find']['matchesSelector'](_0x52e2df,_0x275389))){
_0xad04f5['push'](_0x52e2df);
break;

}
}return this['pushStack'](0x1<_0xad04f5['length']?_0x16bdd7['uniqueSort'](_0xad04f5):_0xad04f5);

},'index':function(_0x34e120){
return _0x34e120?'string'==typeof _0x34e120?_0x47cf7e['call'](_0x16bdd7(_0x34e120),this[0x0]):_0x47cf7e['call'](this,_0x34e120['jquery']?_0x34e120[0x0]:_0x34e120):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x3d04c3,_0x5af79f){
return this['pushStack'](_0x16bdd7['uniqueSort'](_0x16bdd7['merge'](this['get'](),_0x16bdd7(_0x3d04c3,_0x5af79f))));

},'addBack':function(_0x2d1848){
return this['add'](null==_0x2d1848?this['prevObject']:this['prevObject']['filter'](_0x2d1848));

}
}),_0x16bdd7['each']({
'parent':function(_0x3a550b){
return(_0x3a550b=_0x3a550b['parentNode'])&&0xb!==_0x3a550b['nodeType']?_0x3a550b:null;

},'parents':function(_0x233fe7){
return _0x451eaa(_0x233fe7,'parentNode');

},'parentsUntil':function(_0x353286,_0x2ef012,_0x2d16ef){
return _0x451eaa(_0x353286,'parentNode',_0x2d16ef);

},'next':function(_0x3a39f7){
return _0x548bfd(_0x3a39f7,'nextSibling');

},'prev':function(_0x367a45){
return _0x548bfd(_0x367a45,'previousSibling');

},'nextAll':function(_0x2dbd9b){
return _0x451eaa(_0x2dbd9b,'nextSibling');

},'prevAll':function(_0x46d0cd){
return _0x451eaa(_0x46d0cd,'previousSibling');

},'nextUntil':function(_0x51e83c,_0x30cb1c,_0x18a6a9){
return _0x451eaa(_0x51e83c,'nextSibling',_0x18a6a9);

},'prevUntil':function(_0x5e01fc,_0x75542e,_0x4541e5){
return _0x451eaa(_0x5e01fc,'previousSibling',_0x4541e5);

},'siblings':function(_0x10cdf3){
return _0x3404f2((_0x10cdf3['parentNode']||{

})['firstChild'],_0x10cdf3);

},'children':function(_0x2e0279){
return _0x3404f2(_0x2e0279['firstChild']);

},'contents':function(_0xf241a2){
return _0x3bfb87(_0xf241a2,'iframe')?_0xf241a2['contentDocument']:(_0x3bfb87(_0xf241a2,'template')&&(_0xf241a2=_0xf241a2['content']||_0xf241a2),_0x16bdd7['merge']([],_0xf241a2['childNodes']));

}
},function(_0x91736,_0x23c369){
_0x16bdd7['fn'][_0x91736]=function(_0x4ce68b,_0x5f5004){
var _0x2d668f=_0x16bdd7['map'](this,_0x23c369,_0x4ce68b);
return'Until'!==_0x91736['slice'](-0x5)&&(_0x5f5004=_0x4ce68b),_0x5f5004&&'string'==typeof _0x5f5004&&(_0x2d668f=_0x16bdd7['filter'](_0x5f5004,_0x2d668f)),0x1<this['length']&&(_0x15db97[_0x91736]||_0x16bdd7['uniqueSort'](_0x2d668f),_0x24cae1['test'](_0x91736)&&_0x2d668f['reverse']()),this['pushStack'](_0x2d668f);

};

});
var _0x47ce2b=/[^\x20\t\r\n\f]+/g;
_0x16bdd7['Callbacks']=function(_0x298d61){
var _0x3c9a30;
if('string'==typeof _0x298d61){
var _0x18aa0d={

};
_0x3c9a30=(_0x16bdd7['each'](_0x298d61['match'](_0x47ce2b)||[],function(_0x3a0a09,_0x2432ba){
_0x18aa0d[_0x2432ba]=!0x0;

}),_0x18aa0d);

}else _0x3c9a30=_0x16bdd7['extend']({

},_0x298d61);
_0x298d61=_0x3c9a30;
var _0x5219af,_0x404a8f,_0xf9d45a,_0x40cd10,_0x3780c3=[],_0x5ec9bd=[],_0xbd01b7=-0x1,_0x18c90c=function(){
_0x40cd10=_0x40cd10||_0x298d61['once'];
for(_0xf9d45a=_0x5219af=!0x0;
_0x5ec9bd['length'];
_0xbd01b7=-0x1)for(_0x404a8f=_0x5ec9bd['shift']();
++_0xbd01b7<_0x3780c3['length'];
)!0x1===_0x3780c3[_0xbd01b7]['apply'](_0x404a8f[0x0],_0x404a8f[0x1])&&_0x298d61['stopOnFalse']&&(_0xbd01b7=_0x3780c3['length'],_0x404a8f=!0x1);
_0x298d61['memory']||(_0x404a8f=!0x1),_0x5219af=!0x1,_0x40cd10&&(_0x3780c3=_0x404a8f?[]:'');

},_0x10d08d={
'add':function(){
return _0x3780c3&&(_0x404a8f&&!_0x5219af&&(_0xbd01b7=_0x3780c3['length']-0x1,_0x5ec9bd['push'](_0x404a8f)),function _0x135d1b(_0x1b46a9){
_0x16bdd7['each'](_0x1b46a9,function(_0x5135ec,_0x42f1bc){
_0x16bdd7['isFunction'](_0x42f1bc)?_0x298d61['unique']&&_0x10d08d['has'](_0x42f1bc)||_0x3780c3['push'](_0x42f1bc):_0x42f1bc&&_0x42f1bc['length']&&'string'!==_0x16bdd7['type'](_0x42f1bc)&&_0x135d1b(_0x42f1bc);

});

}(arguments),_0x404a8f&&!_0x5219af&&_0x18c90c()),this;

},'remove':function(){
return _0x16bdd7['each'](arguments,function(_0x594e60,_0x42bcd9){
for(var _0x497813;
-0x1<(_0x497813=_0x16bdd7['inArray'](_0x42bcd9,_0x3780c3,_0x497813));
)_0x3780c3['splice'](_0x497813,0x1),_0x497813<=_0xbd01b7&&_0xbd01b7--;

}),this;

},'has':function(_0x3fdc28){
return _0x3fdc28?-0x1<_0x16bdd7['inArray'](_0x3fdc28,_0x3780c3):0x0<_0x3780c3['length'];

},'empty':function(){
return _0x3780c3&&(_0x3780c3=[]),this;

},'disable':function(){
return _0x40cd10=_0x5ec9bd=[],_0x3780c3=_0x404a8f='',this;

},'disabled':function(){
return!_0x3780c3;

},'lock':function(){
return _0x40cd10=_0x5ec9bd=[],_0x404a8f||_0x5219af||(_0x3780c3=_0x404a8f=''),this;

},'locked':function(){
return!!_0x40cd10;

},'fireWith':function(_0x565c78,_0x2cb69a){
return _0x40cd10||(_0x2cb69a=_0x2cb69a||[],_0x2cb69a=[_0x565c78,_0x2cb69a['slice']?_0x2cb69a['slice']():_0x2cb69a],_0x5ec9bd['push'](_0x2cb69a),_0x5219af||_0x18c90c()),this;

},'fire':function(){
return _0x10d08d['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0xf9d45a;

}
};
return _0x10d08d;

},_0x16bdd7['extend']({
'Deferred':function(_0x262e11){
var _0x236288=[['notify','progress',_0x16bdd7['Callbacks']('memory'),_0x16bdd7['Callbacks']('memory'),0x2],['resolve','done',_0x16bdd7['Callbacks']('once\x20memory'),_0x16bdd7['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x16bdd7['Callbacks']('once\x20memory'),_0x16bdd7['Callbacks']('once\x20memory'),0x1,'rejected']],_0x2667c3='pending',_0x516886={
'state':function(){
return _0x2667c3;

},'always':function(){
return _0x1ffbe8['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x451875){
return _0x516886['then'](null,_0x451875);

},'pipe':function(){
var _0x58fa9f=arguments;
return _0x16bdd7['Deferred'](function(_0x4f4e08){
_0x16bdd7['each'](_0x236288,function(_0x50d2a6,_0x5b23b8){
var _0x4cd5fa=_0x16bdd7['isFunction'](_0x58fa9f[_0x5b23b8[0x4]])&&_0x58fa9f[_0x5b23b8[0x4]];
_0x1ffbe8[_0x5b23b8[0x1]](function(){
var _0x19d1f1=_0x4cd5fa&&_0x4cd5fa['apply'](this,arguments);
_0x19d1f1&&_0x16bdd7['isFunction'](_0x19d1f1['promise'])?_0x19d1f1['promise']()['progress'](_0x4f4e08['notify'])['done'](_0x4f4e08['resolve'])['fail'](_0x4f4e08['reject']):_0x4f4e08[_0x5b23b8[0x0]+'With'](this,_0x4cd5fa?[_0x19d1f1]:arguments);

});

}),_0x58fa9f=null;

})['promise']();

},'then':function(_0x54a8e4,_0x4d8809,_0x5322ce){
function _0x1ec3ee(_0x517619,_0x4249dd,_0x974eb9,_0x48e7ca){
return function(){
var _0x50aff1=this,_0x2bdc3b=arguments,_0x4ad159=function(){
var _0x2d3d9c,_0x44b032;
if(!(_0x517619<_0x18173b)){
if(_0x2d3d9c=_0x974eb9['apply'](_0x50aff1,_0x2bdc3b),_0x2d3d9c===_0x4249dd['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x44b032=_0x2d3d9c&&('object'==typeof _0x2d3d9c||'function'==typeof _0x2d3d9c)&&_0x2d3d9c['then'],_0x16bdd7['isFunction'](_0x44b032)?_0x48e7ca?_0x44b032['call'](_0x2d3d9c,_0x1ec3ee(_0x18173b,_0x4249dd,_0x5db90d,_0x48e7ca),_0x1ec3ee(_0x18173b,_0x4249dd,_0x5d0057,_0x48e7ca)):(_0x18173b++,_0x44b032['call'](_0x2d3d9c,_0x1ec3ee(_0x18173b,_0x4249dd,_0x5db90d,_0x48e7ca),_0x1ec3ee(_0x18173b,_0x4249dd,_0x5d0057,_0x48e7ca),_0x1ec3ee(_0x18173b,_0x4249dd,_0x5db90d,_0x4249dd['notifyWith']))):(_0x974eb9!==_0x5db90d&&(_0x50aff1=void 0x0,_0x2bdc3b=[_0x2d3d9c]),(_0x48e7ca||_0x4249dd['resolveWith'])(_0x50aff1,_0x2bdc3b));

}
},_0x17ba45=_0x48e7ca?_0x4ad159:function(){
try{
_0x4ad159();

}catch(_0x4045c4){
_0x16bdd7['Deferred']['exceptionHook']&&_0x16bdd7['Deferred']['exceptionHook'](_0x4045c4,_0x17ba45['stackTrace']),_0x517619+0x1>=_0x18173b&&(_0x974eb9!==_0x5d0057&&(_0x50aff1=void 0x0,_0x2bdc3b=[_0x4045c4]),_0x4249dd['rejectWith'](_0x50aff1,_0x2bdc3b));

}
};
_0x517619?_0x17ba45():(_0x16bdd7['Deferred']['getStackHook']&&(_0x17ba45['stackTrace']=_0x16bdd7['Deferred']['getStackHook']()),_0x11f7bc['setTimeout'](_0x17ba45));

};

}var _0x18173b=0x0;
return _0x16bdd7['Deferred'](function(_0x27e377){
_0x236288[0x0][0x3]['add'](_0x1ec3ee(0x0,_0x27e377,_0x16bdd7['isFunction'](_0x5322ce)?_0x5322ce:_0x5db90d,_0x27e377['notifyWith'])),_0x236288[0x1][0x3]['add'](_0x1ec3ee(0x0,_0x27e377,_0x16bdd7['isFunction'](_0x54a8e4)?_0x54a8e4:_0x5db90d)),_0x236288[0x2][0x3]['add'](_0x1ec3ee(0x0,_0x27e377,_0x16bdd7['isFunction'](_0x4d8809)?_0x4d8809:_0x5d0057));

})['promise']();

},'promise':function(_0x29b864){
return null!=_0x29b864?_0x16bdd7['extend'](_0x29b864,_0x516886):_0x516886;

}
},_0x1ffbe8={

};
return _0x16bdd7['each'](_0x236288,function(_0x592ce4,_0x19afa3){
var _0x5229e5=_0x19afa3[0x2],_0x202a31=_0x19afa3[0x5];
_0x516886[_0x19afa3[0x1]]=_0x5229e5['add'],_0x202a31&&_0x5229e5['add'](function(){
_0x2667c3=_0x202a31;

},_0x236288[0x3-_0x592ce4][0x2]['disable'],_0x236288[0x0][0x2]['lock']),_0x5229e5['add'](_0x19afa3[0x3]['fire']),_0x1ffbe8[_0x19afa3[0x0]]=function(){
return _0x1ffbe8[_0x19afa3[0x0]+'With'](this===_0x1ffbe8?void 0x0:this,arguments),this;

},_0x1ffbe8[_0x19afa3[0x0]+'With']=_0x5229e5['fireWith'];

}),_0x516886['promise'](_0x1ffbe8),_0x262e11&&_0x262e11['call'](_0x1ffbe8,_0x1ffbe8),_0x1ffbe8;

},'when':function(_0xee9dd6){
var _0x2a2d62=arguments['length'],_0x5f2529=_0x2a2d62,_0xc201a1=Array(_0x5f2529),_0x337882=_0x4187ba['call'](arguments),_0x1358d7=_0x16bdd7['Deferred'](),_0x20b43b=function(_0x326cee){
return function(_0x36f817){
_0xc201a1[_0x326cee]=this,_0x337882[_0x326cee]=0x1<arguments['length']?_0x4187ba['call'](arguments):_0x36f817,--_0x2a2d62||_0x1358d7['resolveWith'](_0xc201a1,_0x337882);

};

};
if(0x1>=_0x2a2d62&&(_0x5a1b89(_0xee9dd6,_0x1358d7['done'](_0x20b43b(_0x5f2529))['resolve'],_0x1358d7['reject'],!_0x2a2d62),'pending'===_0x1358d7['state']()||_0x16bdd7['isFunction'](_0x337882[_0x5f2529]&&_0x337882[_0x5f2529]['then'])))return _0x1358d7['then']();
for(;
_0x5f2529--;
)_0x5a1b89(_0x337882[_0x5f2529],_0x20b43b(_0x5f2529),_0x1358d7['reject']);
return _0x1358d7['promise']();

}
});
var _0x48e6dd=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x16bdd7['Deferred']['exceptionHook']=function(_0x10e733,_0x520963){
_0x11f7bc['console']&&_0x11f7bc['console']['warn']&&_0x10e733&&_0x48e6dd['test'](_0x10e733['name'])&&_0x11f7bc['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x10e733['message'],_0x10e733['stack'],_0x520963);

},_0x16bdd7['readyException']=function(_0x5830ed){
_0x11f7bc['setTimeout'](function(){
throw _0x5830ed;

});

};
var _0x256d3a=_0x16bdd7['Deferred']();
_0x16bdd7['fn']['ready']=function(_0x2b06ef){
return _0x256d3a['then'](_0x2b06ef)['catch'](function(_0x1877e0){
_0x16bdd7['readyException'](_0x1877e0);

}),this;

},_0x16bdd7['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x48b205){
(!0x0===_0x48b205?--_0x16bdd7['readyWait']:_0x16bdd7['isReady'])||(_0x16bdd7['isReady']=!0x0,!0x0!==_0x48b205&&0x0<--_0x16bdd7['readyWait']||_0x256d3a['resolveWith'](_0x50be17,[_0x16bdd7]));

}
}),_0x16bdd7['ready']['then']=_0x256d3a['then'],'complete'===_0x50be17['readyState']||'loading'!==_0x50be17['readyState']&&!_0x50be17['documentElement']['doScroll']?_0x11f7bc['setTimeout'](_0x16bdd7['ready']):(_0x50be17['addEventListener']('DOMContentLoaded',_0x2a70ce),_0x11f7bc['addEventListener']('load',_0x2a70ce));
var _0x54757e=function(_0x9482bf,_0x5022cc,_0x59f84e,_0x49eb37,_0x4ecf27,_0x37ed19,_0x55c829){
var _0x3b85a4=0x0,_0x10da0f=_0x9482bf['length'],_0x4ccc88=null==_0x59f84e;
if('object'===_0x16bdd7['type'](_0x59f84e)){
for(_0x3b85a4 in(_0x4ecf27=!0x0,_0x59f84e))_0x54757e(_0x9482bf,_0x5022cc,_0x3b85a4,_0x59f84e[_0x3b85a4],!0x0,_0x37ed19,_0x55c829);

}else{
if(void 0x0!==_0x49eb37&&(_0x4ecf27=!0x0,_0x16bdd7['isFunction'](_0x49eb37)||(_0x55c829=!0x0),_0x4ccc88&&(_0x55c829?(_0x5022cc['call'](_0x9482bf,_0x49eb37),_0x5022cc=null):(_0x4ccc88=_0x5022cc,_0x5022cc=function(_0x48f645,_0x2fd312,_0x201308){
return _0x4ccc88['call'](_0x16bdd7(_0x48f645),_0x201308);

})),_0x5022cc)){
for(;
_0x3b85a4<_0x10da0f;
_0x3b85a4++)_0x5022cc(_0x9482bf[_0x3b85a4],_0x59f84e,_0x55c829?_0x49eb37:_0x49eb37['call'](_0x9482bf[_0x3b85a4],_0x3b85a4,_0x5022cc(_0x9482bf[_0x3b85a4],_0x59f84e)));

}
}return _0x4ecf27?_0x9482bf:_0x4ccc88?_0x5022cc['call'](_0x9482bf):_0x10da0f?_0x5022cc(_0x9482bf[0x0],_0x59f84e):_0x37ed19;

},_0x3f47d4=function(_0x1183d5){
return 0x1===_0x1183d5['nodeType']||0x9===_0x1183d5['nodeType']||!+_0x1183d5['nodeType'];

};
_0x1264da['uid']=0x1,_0x1264da['prototype']={
'cache':function(_0x22fbf4){
var _0x24852f=_0x22fbf4[this['expando']];
return _0x24852f||(_0x24852f={

},_0x3f47d4(_0x22fbf4)&&(_0x22fbf4['nodeType']?_0x22fbf4[this['expando']]=_0x24852f:Object['defineProperty'](_0x22fbf4,this['expando'],{
'value':_0x24852f,'configurable':!0x0
}))),_0x24852f;

},'set':function(_0x20881a,_0x316f59,_0x550717){
var _0x2e54ec;
_0x20881a=this['cache'](_0x20881a);
if('string'==typeof _0x316f59)_0x20881a[_0x16bdd7['camelCase'](_0x316f59)]=_0x550717;
else{
for(_0x2e54ec in _0x316f59)_0x20881a[_0x16bdd7['camelCase'](_0x2e54ec)]=_0x316f59[_0x2e54ec];

}return _0x20881a;

},'get':function(_0x9cf4ed,_0x327f3b){
return void 0x0===_0x327f3b?this['cache'](_0x9cf4ed):_0x9cf4ed[this['expando']]&&_0x9cf4ed[this['expando']][_0x16bdd7['camelCase'](_0x327f3b)];

},'access':function(_0x2148d2,_0x3f0e5a,_0x1bc645){
return void 0x0===_0x3f0e5a||_0x3f0e5a&&'string'==typeof _0x3f0e5a&&void 0x0===_0x1bc645?this['get'](_0x2148d2,_0x3f0e5a):(this['set'](_0x2148d2,_0x3f0e5a,_0x1bc645),void 0x0!==_0x1bc645?_0x1bc645:_0x3f0e5a);

},'remove':function(_0x1f9702,_0x3d76b1){
var _0x527362,_0x12c184=_0x1f9702[this['expando']];
if(void 0x0!==_0x12c184){
if(void 0x0!==_0x3d76b1){
Array['isArray'](_0x3d76b1)?_0x3d76b1=_0x3d76b1['map'](_0x16bdd7['camelCase']):(_0x3d76b1=_0x16bdd7['camelCase'](_0x3d76b1),_0x3d76b1=_0x3d76b1 in _0x12c184?[_0x3d76b1]:_0x3d76b1['match'](_0x47ce2b)||[]);
for(_0x527362=_0x3d76b1['length'];
_0x527362--;
)delete _0x12c184[_0x3d76b1[_0x527362]];

}(void 0x0===_0x3d76b1||_0x16bdd7['isEmptyObject'](_0x12c184))&&(_0x1f9702['nodeType']?_0x1f9702[this['expando']]=void 0x0:delete _0x1f9702[this['expando']]);

}
},'hasData':function(_0x17a9f2){
return _0x17a9f2=_0x17a9f2[this['expando']],void 0x0!==_0x17a9f2&&!_0x16bdd7['isEmptyObject'](_0x17a9f2);

}
};
var _0x3afddf=new _0x1264da(),_0x59fc9b=new _0x1264da(),_0x5eac43=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x20b498=/[A-Z]/g;
_0x16bdd7['extend']({
'hasData':function(_0x173829){
return _0x59fc9b['hasData'](_0x173829)||_0x3afddf['hasData'](_0x173829);

},'data':function(_0x12fd73,_0x410dd6,_0x5f1ee1){
return _0x59fc9b['access'](_0x12fd73,_0x410dd6,_0x5f1ee1);

},'removeData':function(_0x18b915,_0x50789a){
_0x59fc9b['remove'](_0x18b915,_0x50789a);

},'_data':function(_0x336a1c,_0x26a093,_0x3c5385){
return _0x3afddf['access'](_0x336a1c,_0x26a093,_0x3c5385);

},'_removeData':function(_0x29295d,_0x25f9ba){
_0x3afddf['remove'](_0x29295d,_0x25f9ba);

}
}),_0x16bdd7['fn']['extend']({
'data':function(_0xfe5f73,_0x1c69ce){
var _0x5591ac,_0x2cc6bb,_0xfd74e2,_0x346951=this[0x0],_0x44553f=_0x346951&&_0x346951['attributes'];
if(void 0x0===_0xfe5f73){
if(this['length']&&(_0xfd74e2=_0x59fc9b['get'](_0x346951),0x1===_0x346951['nodeType']&&!_0x3afddf['get'](_0x346951,'hasDataAttrs'))){
for(_0x5591ac=_0x44553f['length'];
_0x5591ac--;
)_0x44553f[_0x5591ac]&&(_0x2cc6bb=_0x44553f[_0x5591ac]['name'],0x0===_0x2cc6bb['indexOf']('data-')&&(_0x2cc6bb=_0x16bdd7['camelCase'](_0x2cc6bb['slice'](0x5)),_0x50183b(_0x346951,_0x2cc6bb,_0xfd74e2[_0x2cc6bb])));
_0x3afddf['set'](_0x346951,'hasDataAttrs',!0x0);

}return _0xfd74e2;

}return'object'==typeof _0xfe5f73?this['each'](function(){
_0x59fc9b['set'](this,_0xfe5f73);

}):_0x54757e(this,function(_0x3d20a2){
var _0x19eedd;
if(_0x346951&&void 0x0===_0x3d20a2){
if((_0x19eedd=_0x59fc9b['get'](_0x346951,_0xfe5f73),void 0x0!==_0x19eedd)||(_0x19eedd=_0x50183b(_0x346951,_0xfe5f73),void 0x0!==_0x19eedd))return _0x19eedd;

}else this['each'](function(){
_0x59fc9b['set'](this,_0xfe5f73,_0x3d20a2);

});

},null,_0x1c69ce,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x4bd9ed){
return this['each'](function(){
_0x59fc9b['remove'](this,_0x4bd9ed);

});

}
}),_0x16bdd7['extend']({
'queue':function(_0x57718a,_0x4dbec8,_0x346e45){
var _0x45cc4b;
if(_0x57718a)return _0x4dbec8=(_0x4dbec8||'fx')+'queue',_0x45cc4b=_0x3afddf['get'](_0x57718a,_0x4dbec8),_0x346e45&&(!_0x45cc4b||Array['isArray'](_0x346e45)?_0x45cc4b=_0x3afddf['access'](_0x57718a,_0x4dbec8,_0x16bdd7['makeArray'](_0x346e45)):_0x45cc4b['push'](_0x346e45)),_0x45cc4b||[];

},'dequeue':function(_0x311139,_0x5190ae){
_0x5190ae=_0x5190ae||'fx';
var _0x72834a=_0x16bdd7['queue'](_0x311139,_0x5190ae),_0x3810d3=_0x72834a['length'],_0x3893ec=_0x72834a['shift'](),_0x5d3720=_0x16bdd7['_queueHooks'](_0x311139,_0x5190ae),_0x54f7c7=function(){
_0x16bdd7['dequeue'](_0x311139,_0x5190ae);

};
'inprogress'===_0x3893ec&&(_0x3893ec=_0x72834a['shift'](),_0x3810d3--),_0x3893ec&&('fx'===_0x5190ae&&_0x72834a['unshift']('inprogress'),delete _0x5d3720['stop'],_0x3893ec['call'](_0x311139,_0x54f7c7,_0x5d3720)),!_0x3810d3&&_0x5d3720&&_0x5d3720['empty']['fire']();

},'_queueHooks':function(_0x5dcb9b,_0x24308a){
var _0x1dacdc=_0x24308a+'queueHooks';
return _0x3afddf['get'](_0x5dcb9b,_0x1dacdc)||_0x3afddf['access'](_0x5dcb9b,_0x1dacdc,{
'empty':_0x16bdd7['Callbacks']('once\x20memory')['add'](function(){
_0x3afddf['remove'](_0x5dcb9b,[_0x24308a+'queue',_0x1dacdc]);

})
});

}
}),_0x16bdd7['fn']['extend']({
'queue':function(_0x44e451,_0x5bfca7){
var _0x374c5c=0x2;
return'string'!=typeof _0x44e451&&(_0x5bfca7=_0x44e451,_0x44e451='fx',_0x374c5c--),arguments['length']<_0x374c5c?_0x16bdd7['queue'](this[0x0],_0x44e451):void 0x0===_0x5bfca7?this:this['each'](function(){
var _0x558d5d=_0x16bdd7['queue'](this,_0x44e451,_0x5bfca7);
_0x16bdd7['_queueHooks'](this,_0x44e451),'fx'===_0x44e451&&'inprogress'!==_0x558d5d[0x0]&&_0x16bdd7['dequeue'](this,_0x44e451);

});

},'dequeue':function(_0x30841c){
return this['each'](function(){
_0x16bdd7['dequeue'](this,_0x30841c);

});

},'clearQueue':function(_0x35b8df){
return this['queue'](_0x35b8df||'fx',[]);

},'promise':function(_0x239d2d,_0x4174d6){
var _0x312d33,_0x16b195=0x1,_0x5284fa=_0x16bdd7['Deferred'](),_0x59c6cd=this,_0xb365cd=this['length'],_0x1887f3=function(){
--_0x16b195||_0x5284fa['resolveWith'](_0x59c6cd,[_0x59c6cd]);

};
'string'!=typeof _0x239d2d&&(_0x4174d6=_0x239d2d,_0x239d2d=void 0x0);
for(_0x239d2d=_0x239d2d||'fx';
_0xb365cd--;
)(_0x312d33=_0x3afddf['get'](_0x59c6cd[_0xb365cd],_0x239d2d+'queueHooks'))&&_0x312d33['empty']&&(_0x16b195++,_0x312d33['empty']['add'](_0x1887f3));
return _0x1887f3(),_0x5284fa['promise'](_0x4174d6);

}
});
var _0x59ac03=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x13fdb8=RegExp('^(?:([+-])=|)('+_0x59ac03+')([a-z%]*)$','i'),_0x53d297=['Top','Right','Bottom','Left'],_0x39ae46=function(_0x2f98e0,_0x4930ef){
return _0x2f98e0=_0x4930ef||_0x2f98e0,'none'===_0x2f98e0['style']['display']||''===_0x2f98e0['style']['display']&&_0x16bdd7['contains'](_0x2f98e0['ownerDocument'],_0x2f98e0)&&'none'===_0x16bdd7['css'](_0x2f98e0,'display');

},_0x454051=function(_0x33a2ae,_0x3c5804,_0x4f6e7b,_0x1f7d85){
var _0xec7468,_0x3674c7={

};
for(_0xec7468 in _0x3c5804)_0x3674c7[_0xec7468]=_0x33a2ae['style'][_0xec7468],_0x33a2ae['style'][_0xec7468]=_0x3c5804[_0xec7468];
_0x4f6e7b=_0x4f6e7b['apply'](_0x33a2ae,_0x1f7d85||[]);
for(_0xec7468 in _0x3c5804)_0x33a2ae['style'][_0xec7468]=_0x3674c7[_0xec7468];
return _0x4f6e7b;

},_0x119c24={

};
_0x16bdd7['fn']['extend']({
'show':function(){
return _0x2bfd9e(this,!0x0);

},'hide':function(){
return _0x2bfd9e(this);

},'toggle':function(_0x1f32c4){
return'boolean'==typeof _0x1f32c4?_0x1f32c4?this['show']():this['hide']():this['each'](function(){
_0x39ae46(this)?_0x16bdd7(this)['show']():_0x16bdd7(this)['hide']();

});

}
});
var _0x3d90f7=/^(?:checkbox|radio)$/i,_0x2c9976=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x37ffea=/^$|\/(?:java|ecma)script/i,_0x150f77={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x150f77['optgroup']=_0x150f77['option'],_0x150f77['tbody']=_0x150f77['tfoot']=_0x150f77['colgroup']=_0x150f77['caption']=_0x150f77['thead'],_0x150f77['th']=_0x150f77['td'];
var _0x4b18ec=/<|&#?\w+;
/,_0x1cb8e0=_0x50be17['createDocumentFragment']()['appendChild'](_0x50be17['createElement']('div')),_0x191f28=_0x50be17['createElement']('input');
_0x191f28['setAttribute']('type','radio'),_0x191f28['setAttribute']('checked','checked'),_0x191f28['setAttribute']('name','t'),_0x1cb8e0['appendChild'](_0x191f28),_0x3d0c6e['checkClone']=_0x1cb8e0['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x1cb8e0['innerHTML']='<textarea>x</textarea>',_0x3d0c6e['noCloneChecked']=!!_0x1cb8e0['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x1cedde=_0x50be17['documentElement'],_0x42d208=/^key/,_0x7d48c7=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x1e01cc=/^([^.]*)(?:\.(.+)|)/;
_0x16bdd7['event']={
'global':{

},'add':function(_0x337f10,_0x2dd2ff,_0x3ab4c8,_0x288d7b,_0x5cd3b0){
var _0x3d3ea3,_0x3dc30d,_0x3e6801,_0x51a8af,_0x23a823,_0x3d05d0,_0x4d5e8b,_0x1ee41d,_0x2f3131,_0xc1941a;
if(_0x23a823=_0x3afddf['get'](_0x337f10)){
_0x3ab4c8['handler']&&(_0x3d3ea3=_0x3ab4c8,_0x3ab4c8=_0x3d3ea3['handler'],_0x5cd3b0=_0x3d3ea3['selector']),_0x5cd3b0&&_0x16bdd7['find']['matchesSelector'](_0x1cedde,_0x5cd3b0),_0x3ab4c8['guid']||(_0x3ab4c8['guid']=_0x16bdd7['guid']++),(_0x51a8af=_0x23a823['events'])||(_0x51a8af=_0x23a823['events']={

}),(_0x3dc30d=_0x23a823['handle'])||(_0x3dc30d=_0x23a823['handle']=function(_0x3547bc){
return'undefined'!=typeof _0x16bdd7&&_0x16bdd7['event']['triggered']!==_0x3547bc['type']?_0x16bdd7['event']['dispatch']['apply'](_0x337f10,arguments):void 0x0;

}),_0x2dd2ff=(_0x2dd2ff||'')['match'](_0x47ce2b)||[''];
for(_0x23a823=_0x2dd2ff['length'];
_0x23a823--;
)_0x3e6801=_0x1e01cc['exec'](_0x2dd2ff[_0x23a823])||[],_0x2f3131=_0xc1941a=_0x3e6801[0x1],_0x3e6801=(_0x3e6801[0x2]||'')['split']('.')['sort'](),_0x2f3131&&(_0x4d5e8b=_0x16bdd7['event']['special'][_0x2f3131]||{

},_0x2f3131=(_0x5cd3b0?_0x4d5e8b['delegateType']:_0x4d5e8b['bindType'])||_0x2f3131,_0x4d5e8b=_0x16bdd7['event']['special'][_0x2f3131]||{

},_0x3d05d0=_0x16bdd7['extend']({
'type':_0x2f3131,'origType':_0xc1941a,'data':_0x288d7b,'handler':_0x3ab4c8,'guid':_0x3ab4c8['guid'],'selector':_0x5cd3b0,'needsContext':_0x5cd3b0&&_0x16bdd7['expr']['match']['needsContext']['test'](_0x5cd3b0),'namespace':_0x3e6801['join']('.')
},_0x3d3ea3),(_0x1ee41d=_0x51a8af[_0x2f3131])||(_0x1ee41d=_0x51a8af[_0x2f3131]=[],_0x1ee41d['delegateCount']=0x0,_0x4d5e8b['setup']&&!0x1!==_0x4d5e8b['setup']['call'](_0x337f10,_0x288d7b,_0x3e6801,_0x3dc30d)||_0x337f10['addEventListener']&&_0x337f10['addEventListener'](_0x2f3131,_0x3dc30d)),_0x4d5e8b['add']&&(_0x4d5e8b['add']['call'](_0x337f10,_0x3d05d0),_0x3d05d0['handler']['guid']||(_0x3d05d0['handler']['guid']=_0x3ab4c8['guid'])),_0x5cd3b0?_0x1ee41d['splice'](_0x1ee41d['delegateCount']++,0x0,_0x3d05d0):_0x1ee41d['push'](_0x3d05d0),_0x16bdd7['event']['global'][_0x2f3131]=!0x0);

}
},'remove':function(_0x4d0cb5,_0x4795fa,_0xab3106,_0x56550d,_0x7734d8){
var _0x24a196,_0x352b26,_0x20c355,_0xeb65e3,_0x4234d7,_0xe0a7e6,_0xdb80d,_0x4d69a7,_0x4471e4,_0x537b3e,_0x565de2,_0x2040f3=_0x3afddf['hasData'](_0x4d0cb5)&&_0x3afddf['get'](_0x4d0cb5);
if(_0x2040f3&&(_0xeb65e3=_0x2040f3['events'])){
_0x4795fa=(_0x4795fa||'')['match'](_0x47ce2b)||[''];
for(_0x4234d7=_0x4795fa['length'];
_0x4234d7--;
)if(_0x20c355=_0x1e01cc['exec'](_0x4795fa[_0x4234d7])||[],_0x4471e4=_0x565de2=_0x20c355[0x1],_0x537b3e=(_0x20c355[0x2]||'')['split']('.')['sort'](),_0x4471e4){
_0xdb80d=_0x16bdd7['event']['special'][_0x4471e4]||{

},_0x4471e4=(_0x56550d?_0xdb80d['delegateType']:_0xdb80d['bindType'])||_0x4471e4,_0x4d69a7=_0xeb65e3[_0x4471e4]||[],_0x20c355=_0x20c355[0x2]&&RegExp('(^|\x5c.)'+_0x537b3e['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x352b26=_0x24a196=_0x4d69a7['length'];
_0x24a196--;
)_0xe0a7e6=_0x4d69a7[_0x24a196],!_0x7734d8&&_0x565de2!==_0xe0a7e6['origType']||_0xab3106&&_0xab3106['guid']!==_0xe0a7e6['guid']||_0x20c355&&!_0x20c355['test'](_0xe0a7e6['namespace'])||_0x56550d&&_0x56550d!==_0xe0a7e6['selector']&&('**'!==_0x56550d||!_0xe0a7e6['selector'])||(_0x4d69a7['splice'](_0x24a196,0x1),_0xe0a7e6['selector']&&_0x4d69a7['delegateCount']--,_0xdb80d['remove']&&_0xdb80d['remove']['call'](_0x4d0cb5,_0xe0a7e6));
_0x352b26&&!_0x4d69a7['length']&&(_0xdb80d['teardown']&&!0x1!==_0xdb80d['teardown']['call'](_0x4d0cb5,_0x537b3e,_0x2040f3['handle'])||_0x16bdd7['removeEvent'](_0x4d0cb5,_0x4471e4,_0x2040f3['handle']),delete _0xeb65e3[_0x4471e4]);

}else{
for(_0x4471e4 in _0xeb65e3)_0x16bdd7['event']['remove'](_0x4d0cb5,_0x4471e4+_0x4795fa[_0x4234d7],_0xab3106,_0x56550d,!0x0);

}_0x16bdd7['isEmptyObject'](_0xeb65e3)&&_0x3afddf['remove'](_0x4d0cb5,'handle\x20events');

}
},'dispatch':function(_0x202a9d){
var _0x65fde6=_0x16bdd7['event']['fix'](_0x202a9d),_0x5aae89,_0x5030c4,_0x135e4c,_0x394840,_0x5bfc19,_0x39d55a,_0x57d6f5=Array(arguments['length']);
_0x5030c4=(_0x3afddf['get'](this,'events')||{

})[_0x65fde6['type']]||[];
var _0x58f9e9=_0x16bdd7['event']['special'][_0x65fde6['type']]||{

};
_0x57d6f5[0x0]=_0x65fde6;
for(_0x5aae89=0x1;
_0x5aae89<arguments['length'];
_0x5aae89++)_0x57d6f5[_0x5aae89]=arguments[_0x5aae89];
if(_0x65fde6['delegateTarget']=this,!_0x58f9e9['preDispatch']||!0x1!==_0x58f9e9['preDispatch']['call'](this,_0x65fde6)){
_0x39d55a=_0x16bdd7['event']['handlers']['call'](this,_0x65fde6,_0x5030c4);
for(_0x5aae89=0x0;
(_0x394840=_0x39d55a[_0x5aae89++])&&!_0x65fde6['isPropagationStopped']();
){
_0x65fde6['currentTarget']=_0x394840['elem'];
for(_0x5030c4=0x0;
(_0x5bfc19=_0x394840['handlers'][_0x5030c4++])&&!_0x65fde6['isImmediatePropagationStopped']();
)_0x65fde6['rnamespace']&&!_0x65fde6['rnamespace']['test'](_0x5bfc19['namespace'])||(_0x65fde6['handleObj']=_0x5bfc19,_0x65fde6['data']=_0x5bfc19['data'],_0x135e4c=((_0x16bdd7['event']['special'][_0x5bfc19['origType']]||{

})['handle']||_0x5bfc19['handler'])['apply'](_0x394840['elem'],_0x57d6f5),void 0x0!==_0x135e4c&&!0x1===(_0x65fde6['result']=_0x135e4c)&&(_0x65fde6['preventDefault'](),_0x65fde6['stopPropagation']()));

}return _0x58f9e9['postDispatch']&&_0x58f9e9['postDispatch']['call'](this,_0x65fde6),_0x65fde6['result'];

}
},'handlers':function(_0x10d96b,_0x3b3301){
var _0x4ec175,_0xf83052,_0x1af97f,_0x310cc1,_0xd70f1,_0xacb79f=[],_0x54c113=_0x3b3301['delegateCount'],_0x3f3445=_0x10d96b['target'];
if(_0x54c113&&_0x3f3445['nodeType']&&!('click'===_0x10d96b['type']&&0x1<=_0x10d96b['button'])){
for(;
_0x3f3445!==this;
_0x3f3445=_0x3f3445['parentNode']||this)if(0x1===_0x3f3445['nodeType']&&('click'!==_0x10d96b['type']||!0x0!==_0x3f3445['disabled'])){
_0x310cc1=[],_0xd70f1={

};
for(_0x4ec175=0x0;
_0x4ec175<_0x54c113;
_0x4ec175++)_0xf83052=_0x3b3301[_0x4ec175],_0x1af97f=_0xf83052['selector']+'\x20',void 0x0===_0xd70f1[_0x1af97f]&&(_0xd70f1[_0x1af97f]=_0xf83052['needsContext']?-0x1<_0x16bdd7(_0x1af97f,this)['index'](_0x3f3445):_0x16bdd7['find'](_0x1af97f,this,null,[_0x3f3445])['length']),_0xd70f1[_0x1af97f]&&_0x310cc1['push'](_0xf83052);
_0x310cc1['length']&&_0xacb79f['push']({
'elem':_0x3f3445,'handlers':_0x310cc1
});

}
}return _0x3f3445=this,_0x54c113<_0x3b3301['length']&&_0xacb79f['push']({
'elem':_0x3f3445,'handlers':_0x3b3301['slice'](_0x54c113)
}),_0xacb79f;

},'addProp':function(_0x2ae1ee,_0x53f061){
Object['defineProperty'](_0x16bdd7['Event']['prototype'],_0x2ae1ee,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x16bdd7['isFunction'](_0x53f061)?function(){
if(this['originalEvent'])return _0x53f061(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x2ae1ee];

},'set':function(_0x2bc37f){
Object['defineProperty'](this,_0x2ae1ee,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x2bc37f
});

}
});

},'fix':function(_0x4a8b7f){
return _0x4a8b7f[_0x16bdd7['expando']]?_0x4a8b7f:new _0x16bdd7['Event'](_0x4a8b7f);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x5068a9()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x5068a9()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x3bfb87(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x48f14b){
return _0x3bfb87(_0x48f14b['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x1dae69){
void 0x0!==_0x1dae69['result']&&_0x1dae69['originalEvent']&&(_0x1dae69['originalEvent']['returnValue']=_0x1dae69['result']);

}
}
}
},_0x16bdd7['removeEvent']=function(_0x3ba669,_0x37c58c,_0x152878){
_0x3ba669['removeEventListener']&&_0x3ba669['removeEventListener'](_0x37c58c,_0x152878);

},_0x16bdd7['Event']=function(_0x463e4,_0x2dfe72){
return this instanceof _0x16bdd7['Event']?(_0x463e4&&_0x463e4['type']?(this['originalEvent']=_0x463e4,this['type']=_0x463e4['type'],this['isDefaultPrevented']=_0x463e4['defaultPrevented']||void 0x0===_0x463e4['defaultPrevented']&&!0x1===_0x463e4['returnValue']?_0x39eba6:_0x2fb916,this['target']=_0x463e4['target']&&0x3===_0x463e4['target']['nodeType']?_0x463e4['target']['parentNode']:_0x463e4['target'],this['currentTarget']=_0x463e4['currentTarget'],this['relatedTarget']=_0x463e4['relatedTarget']):this['type']=_0x463e4,_0x2dfe72&&_0x16bdd7['extend'](this,_0x2dfe72),this['timeStamp']=_0x463e4&&_0x463e4['timeStamp']||_0x16bdd7['now'](),void(this[_0x16bdd7['expando']]=!0x0)):new _0x16bdd7['Event'](_0x463e4,_0x2dfe72);

},_0x16bdd7['Event']['prototype']={
'constructor':_0x16bdd7['Event'],'isDefaultPrevented':_0x2fb916,'isPropagationStopped':_0x2fb916,'isImmediatePropagationStopped':_0x2fb916,'isSimulated':!0x1,'preventDefault':function(){
var _0x19b5e4=this['originalEvent'];
this['isDefaultPrevented']=_0x39eba6,_0x19b5e4&&!this['isSimulated']&&_0x19b5e4['preventDefault']();

},'stopPropagation':function(){
var _0xf08f34=this['originalEvent'];
this['isPropagationStopped']=_0x39eba6,_0xf08f34&&!this['isSimulated']&&_0xf08f34['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x3ee64d=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x39eba6,_0x3ee64d&&!this['isSimulated']&&_0x3ee64d['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x16bdd7['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x160fa5){
var _0x43f62b=_0x160fa5['button'];
return null==_0x160fa5['which']&&_0x42d208['test'](_0x160fa5['type'])?null!=_0x160fa5['charCode']?_0x160fa5['charCode']:_0x160fa5['keyCode']:!_0x160fa5['which']&&void 0x0!==_0x43f62b&&_0x7d48c7['test'](_0x160fa5['type'])?0x1&_0x43f62b?0x1:0x2&_0x43f62b?0x3:0x4&_0x43f62b?0x2:0x0:_0x160fa5['which'];

}
},_0x16bdd7['event']['addProp']),_0x16bdd7['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x1d673b,_0x123bdb){
_0x16bdd7['event']['special'][_0x1d673b]={
'delegateType':_0x123bdb,'bindType':_0x123bdb,'handle':function(_0x2e4af7){
var _0x365b40,_0x442bb0=_0x2e4af7['relatedTarget'],_0x36dcaa=_0x2e4af7['handleObj'];
return _0x442bb0&&(_0x442bb0===this||_0x16bdd7['contains'](this,_0x442bb0))||(_0x2e4af7['type']=_0x36dcaa['origType'],_0x365b40=_0x36dcaa['handler']['apply'](this,arguments),_0x2e4af7['type']=_0x123bdb),_0x365b40;

}
};

}),_0x16bdd7['fn']['extend']({
'on':function(_0x152776,_0x53ff4c,_0xfa68e0,_0xb07af3){
return _0x223d9f(this,_0x152776,_0x53ff4c,_0xfa68e0,_0xb07af3);

},'one':function(_0x499fea,_0x12ab47,_0xf42f8,_0x36ab70){
return _0x223d9f(this,_0x499fea,_0x12ab47,_0xf42f8,_0x36ab70,0x1);

},'off':function(_0x5a7c5a,_0x4e0cbe,_0x41b754){
var _0x35e95f,_0x215647;
if(_0x5a7c5a&&_0x5a7c5a['preventDefault']&&_0x5a7c5a['handleObj'])return _0x35e95f=_0x5a7c5a['handleObj'],_0x16bdd7(_0x5a7c5a['delegateTarget'])['off'](_0x35e95f['namespace']?_0x35e95f['origType']+'.'+_0x35e95f['namespace']:_0x35e95f['origType'],_0x35e95f['selector'],_0x35e95f['handler']),this;
if('object'==typeof _0x5a7c5a){
for(_0x215647 in _0x5a7c5a)this['off'](_0x215647,_0x4e0cbe,_0x5a7c5a[_0x215647]);
return this;

}return!0x1!==_0x4e0cbe&&'function'!=typeof _0x4e0cbe||(_0x41b754=_0x4e0cbe,_0x4e0cbe=void 0x0),!0x1===_0x41b754&&(_0x41b754=_0x2fb916),this['each'](function(){
_0x16bdd7['event']['remove'](this,_0x5a7c5a,_0x41b754,_0x4e0cbe);

});

}
});
var _0x372fe3=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x3a28ab=/<script|<style|<link/i,_0x40fd88=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x52fba9=/^true\/(.*)/,_0x1ad7df=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x16bdd7['extend']({
'htmlPrefilter':function(_0x17ea02){
return _0x17ea02['replace'](_0x372fe3,'<$1></$2>');

},'clone':function(_0x54391b,_0x4f1641,_0x25001a){
var _0x549b97,_0xbee99b,_0x2846ca,_0x30411f,_0x51b0a6=_0x54391b['cloneNode'](!0x0),_0xb30565=_0x16bdd7['contains'](_0x54391b['ownerDocument'],_0x54391b);
if(!_0x3d0c6e['noCloneChecked']&&!(0x1!==_0x54391b['nodeType']&&0xb!==_0x54391b['nodeType']||_0x16bdd7['isXMLDoc'](_0x54391b))){
_0x30411f=_0x1bfd8a(_0x51b0a6),_0x2846ca=_0x1bfd8a(_0x54391b),_0x549b97=0x0;
for(_0xbee99b=_0x2846ca['length'];
_0x549b97<_0xbee99b;
_0x549b97++){
var _0x41e058=_0x2846ca[_0x549b97],_0x4a74a4=_0x30411f[_0x549b97],_0xb1ccfd=_0x4a74a4['nodeName']['toLowerCase']();
'input'===_0xb1ccfd&&_0x3d90f7['test'](_0x41e058['type'])?_0x4a74a4['checked']=_0x41e058['checked']:'input'!==_0xb1ccfd&&'textarea'!==_0xb1ccfd||(_0x4a74a4['defaultValue']=_0x41e058['defaultValue']);

}
}if(_0x4f1641){
if(_0x25001a){
_0x2846ca=_0x2846ca||_0x1bfd8a(_0x54391b),_0x30411f=_0x30411f||_0x1bfd8a(_0x51b0a6),_0x549b97=0x0;
for(_0xbee99b=_0x2846ca['length'];
_0x549b97<_0xbee99b;
_0x549b97++)_0xb7344f(_0x2846ca[_0x549b97],_0x30411f[_0x549b97]);

}else _0xb7344f(_0x54391b,_0x51b0a6);

}return _0x30411f=_0x1bfd8a(_0x51b0a6,'script'),0x0<_0x30411f['length']&&_0x412622(_0x30411f,!_0xb30565&&_0x1bfd8a(_0x54391b,'script')),_0x51b0a6;

},'cleanData':function(_0x1fd6ed){
for(var _0x230dec,_0x294f1d,_0x2dc323,_0x57def6=_0x16bdd7['event']['special'],_0x325d89=0x0;
void 0x0!==(_0x294f1d=_0x1fd6ed[_0x325d89]);
_0x325d89++)if(_0x3f47d4(_0x294f1d)){
if(_0x230dec=_0x294f1d[_0x3afddf['expando']]){
if(_0x230dec['events']){
for(_0x2dc323 in _0x230dec['events'])_0x57def6[_0x2dc323]?_0x16bdd7['event']['remove'](_0x294f1d,_0x2dc323):_0x16bdd7['removeEvent'](_0x294f1d,_0x2dc323,_0x230dec['handle']);

}_0x294f1d[_0x3afddf['expando']]=void 0x0;

}_0x294f1d[_0x59fc9b['expando']]&&(_0x294f1d[_0x59fc9b['expando']]=void 0x0);

}
}
}),_0x16bdd7['fn']['extend']({
'detach':function(_0x32a401){
return _0x4e2ae2(this,_0x32a401,!0x0);

},'remove':function(_0x3c45d7){
return _0x4e2ae2(this,_0x3c45d7);

},'text':function(_0x31cfe3){
return _0x54757e(this,function(_0x5792c5){
return void 0x0===_0x5792c5?_0x16bdd7['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x5792c5);

});

},null,_0x31cfe3,arguments['length']);

},'append':function(){
return _0x47604c(this,arguments,function(_0x127b69){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0xfa9c50(this,_0x127b69)['appendChild'](_0x127b69);

});

},'prepend':function(){
return _0x47604c(this,arguments,function(_0x4a5cd5){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x1181d1=_0xfa9c50(this,_0x4a5cd5);
_0x1181d1['insertBefore'](_0x4a5cd5,_0x1181d1['firstChild']);

}
});

},'before':function(){
return _0x47604c(this,arguments,function(_0x3aef7b){
this['parentNode']&&this['parentNode']['insertBefore'](_0x3aef7b,this);

});

},'after':function(){
return _0x47604c(this,arguments,function(_0x4a7902){
this['parentNode']&&this['parentNode']['insertBefore'](_0x4a7902,this['nextSibling']);

});

},'empty':function(){
for(var _0x3f5bb5,_0x2fb642=0x0;
null!=(_0x3f5bb5=this[_0x2fb642]);
_0x2fb642++)0x1===_0x3f5bb5['nodeType']&&(_0x16bdd7['cleanData'](_0x1bfd8a(_0x3f5bb5,!0x1)),_0x3f5bb5['textContent']='');
return this;

},'clone':function(_0x271fc0,_0x1a15c9){
return _0x271fc0=null!=_0x271fc0&&_0x271fc0,_0x1a15c9=null==_0x1a15c9?_0x271fc0:_0x1a15c9,this['map'](function(){
return _0x16bdd7['clone'](this,_0x271fc0,_0x1a15c9);

});

},'html':function(_0x4d1be0){
return _0x54757e(this,function(_0x48d8e4){
var _0x273f78=this[0x0]||{

},_0x448f73=0x0,_0x492aa8=this['length'];
if(void 0x0===_0x48d8e4&&0x1===_0x273f78['nodeType'])return _0x273f78['innerHTML'];
if('string'==typeof _0x48d8e4&&!_0x3a28ab['test'](_0x48d8e4)&&!_0x150f77[(_0x2c9976['exec'](_0x48d8e4)||['',''])[0x1]['toLowerCase']()]){
_0x48d8e4=_0x16bdd7['htmlPrefilter'](_0x48d8e4);
try{
for(;
_0x448f73<_0x492aa8;
_0x448f73++)_0x273f78=this[_0x448f73]||{

},0x1===_0x273f78['nodeType']&&(_0x16bdd7['cleanData'](_0x1bfd8a(_0x273f78,!0x1)),_0x273f78['innerHTML']=_0x48d8e4);
_0x273f78=0x0;

}catch(_0x1c60ce){

}
}_0x273f78&&this['empty']()['append'](_0x48d8e4);

},null,_0x4d1be0,arguments['length']);

},'replaceWith':function(){
var _0x18f57e=[];
return _0x47604c(this,arguments,function(_0x2d0387){
var _0x3f1cce=this['parentNode'];
0x0>_0x16bdd7['inArray'](this,_0x18f57e)&&(_0x16bdd7['cleanData'](_0x1bfd8a(this)),_0x3f1cce&&_0x3f1cce['replaceChild'](_0x2d0387,this));

},_0x18f57e);

}
}),_0x16bdd7['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x3c4809,_0x134ae8){
_0x16bdd7['fn'][_0x3c4809]=function(_0x268626){
for(var _0x3d847c=[],_0x5574d0=_0x16bdd7(_0x268626),_0x5717f7=_0x5574d0['length']-0x1,_0xd1b58a=0x0;
_0xd1b58a<=_0x5717f7;
_0xd1b58a++)_0x268626=_0xd1b58a===_0x5717f7?this:this['clone'](!0x0),_0x16bdd7(_0x5574d0[_0xd1b58a])[_0x134ae8](_0x268626),_0x4b8772['apply'](_0x3d847c,_0x268626['get']());
return this['pushStack'](_0x3d847c);

};

});
var _0x118a93=/^margin/,_0x43cd67=RegExp('^('+_0x59ac03+')(?!px)[a-z%]+$','i'),_0x4e5ba5=function(_0x1da5f0){
var _0x44548e=_0x1da5f0['ownerDocument']['defaultView'];
return _0x44548e&&_0x44548e['opener']||(_0x44548e=_0x11f7bc),_0x44548e['getComputedStyle'](_0x1da5f0);

},_0xccedc9=function(){
if(_0x3dc859){
_0x3dc859['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x3dc859['innerHTML']='',_0x1cedde['appendChild'](_0x2af728);
var _0x2289a1=_0x11f7bc['getComputedStyle'](_0x3dc859);
_0x248090='1%'!==_0x2289a1['top'],_0x415bc0='2px'===_0x2289a1['marginLeft'],_0x4a2d5d='4px'===_0x2289a1['width'],_0x3dc859['style']['marginRight']='50%',_0x4729e1='4px'===_0x2289a1['marginRight'],_0x1cedde['removeChild'](_0x2af728),_0x3dc859=null;

}
},_0x248090,_0x4a2d5d,_0x4729e1,_0x415bc0,_0x2af728=_0x50be17['createElement']('div'),_0x3dc859=_0x50be17['createElement']('div');
_0x3dc859['style']&&(_0x3dc859['style']['backgroundClip']='content-box',_0x3dc859['cloneNode'](!0x0)['style']['backgroundClip']='',_0x3d0c6e['clearCloneStyle']='content-box'===_0x3dc859['style']['backgroundClip'],_0x2af728['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x2af728['appendChild'](_0x3dc859),_0x16bdd7['extend'](_0x3d0c6e,{
'pixelPosition':function(){
return _0xccedc9(),_0x248090;

},'boxSizingReliable':function(){
return _0xccedc9(),_0x4a2d5d;

},'pixelMarginRight':function(){
return _0xccedc9(),_0x4729e1;

},'reliableMarginLeft':function(){
return _0xccedc9(),_0x415bc0;

}
})),!0x0;
var _0x4ccf14=/^(none|table(?!-c[ea]).+)/,_0x4df61e=/^--/,_0x45a699={
'position':'absolute','visibility':'hidden','display':'block'
},_0x34c880={
'letterSpacing':'0','fontWeight':'400'
},_0x51953f=['Webkit','Moz','ms'],_0x517cfc=_0x50be17['createElement']('div')['style'];
_0x16bdd7['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x44f23c,_0x588c65){
if(_0x588c65){
var _0x44a2ae=_0x4244f9(_0x44f23c,'opacity');
return''===_0x44a2ae?'1':_0x44a2ae;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x5eca88,_0x4cb4b2,_0x5d4c33,_0x4c79dc){
if(_0x5eca88&&0x3!==_0x5eca88['nodeType']&&0x8!==_0x5eca88['nodeType']&&_0x5eca88['style']){
var _0x3fff4,_0x4e613c,_0xb39960,_0x3f5c36=_0x16bdd7['camelCase'](_0x4cb4b2),_0xc314fa=_0x4df61e['test'](_0x4cb4b2),_0x524fef=_0x5eca88['style'];
return _0xc314fa||(_0x4cb4b2=_0x55cb6e(_0x3f5c36)),_0xb39960=_0x16bdd7['cssHooks'][_0x4cb4b2]||_0x16bdd7['cssHooks'][_0x3f5c36],void 0x0===_0x5d4c33?_0xb39960&&'get'in _0xb39960&&void 0x0!==(_0x3fff4=_0xb39960['get'](_0x5eca88,!0x1,_0x4c79dc))?_0x3fff4:_0x524fef[_0x4cb4b2]:(_0x4e613c=typeof _0x5d4c33,'string'===_0x4e613c&&(_0x3fff4=_0x13fdb8['exec'](_0x5d4c33))&&_0x3fff4[0x1]&&(_0x5d4c33=_0x7cec59(_0x5eca88,_0x4cb4b2,_0x3fff4),_0x4e613c='number'),null!=_0x5d4c33&&_0x5d4c33===_0x5d4c33&&('number'===_0x4e613c&&(_0x5d4c33+=_0x3fff4&&_0x3fff4[0x3]||(_0x16bdd7['cssNumber'][_0x3f5c36]?'':'px')),_0x3d0c6e['clearCloneStyle']||''!==_0x5d4c33||0x0!==_0x4cb4b2['indexOf']('background')||(_0x524fef[_0x4cb4b2]='inherit'),_0xb39960&&'set'in _0xb39960&&void 0x0===(_0x5d4c33=_0xb39960['set'](_0x5eca88,_0x5d4c33,_0x4c79dc))||(_0xc314fa?_0x524fef['setProperty'](_0x4cb4b2,_0x5d4c33):_0x524fef[_0x4cb4b2]=_0x5d4c33)),void 0x0);

}
},'css':function(_0x1d68b0,_0x2f56af,_0x530597,_0x2d3a9f){
var _0x5cd77a,_0x4cccf5,_0x343e6b,_0x100730=_0x16bdd7['camelCase'](_0x2f56af);
return _0x4df61e['test'](_0x2f56af)||(_0x2f56af=_0x55cb6e(_0x100730)),_0x343e6b=_0x16bdd7['cssHooks'][_0x2f56af]||_0x16bdd7['cssHooks'][_0x100730],_0x343e6b&&'get'in _0x343e6b&&(_0x5cd77a=_0x343e6b['get'](_0x1d68b0,!0x0,_0x530597)),void 0x0===_0x5cd77a&&(_0x5cd77a=_0x4244f9(_0x1d68b0,_0x2f56af,_0x2d3a9f)),'normal'===_0x5cd77a&&_0x2f56af in _0x34c880&&(_0x5cd77a=_0x34c880[_0x2f56af]),''===_0x530597||_0x530597?(_0x4cccf5=parseFloat(_0x5cd77a),!0x0===_0x530597||isFinite(_0x4cccf5)?_0x4cccf5||0x0:_0x5cd77a):_0x5cd77a;

}
}),_0x16bdd7['each'](['height','width'],function(_0xcf0875,_0x422787){
_0x16bdd7['cssHooks'][_0x422787]={
'get':function(_0x1cb178,_0x46a937,_0x641dc9){
if(_0x46a937)return!_0x4ccf14['test'](_0x16bdd7['css'](_0x1cb178,'display'))||_0x1cb178['getClientRects']()['length']&&_0x1cb178['getBoundingClientRect']()['width']?_0x5358e1(_0x1cb178,_0x422787,_0x641dc9):_0x454051(_0x1cb178,_0x45a699,function(){
return _0x5358e1(_0x1cb178,_0x422787,_0x641dc9);

});

},'set':function(_0x1f4a36,_0x31bcd5,_0x2fe826){
var _0x28f4c9,_0x2c1245=_0x2fe826&&_0x4e5ba5(_0x1f4a36);
return _0x2fe826=_0x2fe826&&_0x20fecb(_0x1f4a36,_0x422787,_0x2fe826,'border-box'===_0x16bdd7['css'](_0x1f4a36,'boxSizing',!0x1,_0x2c1245),_0x2c1245),(_0x2fe826&&(_0x28f4c9=_0x13fdb8['exec'](_0x31bcd5))&&'px'!==(_0x28f4c9[0x3]||'px')&&(_0x1f4a36['style'][_0x422787]=_0x31bcd5,_0x31bcd5=_0x16bdd7['css'](_0x1f4a36,_0x422787)),_0x616d19(_0x1f4a36,_0x31bcd5,_0x2fe826));

}
};

}),_0x16bdd7['cssHooks']['marginLeft']=_0x39d261(_0x3d0c6e['reliableMarginLeft'],function(_0x2b7f1a,_0x1610de){
if(_0x1610de)return(parseFloat(_0x4244f9(_0x2b7f1a,'marginLeft'))||_0x2b7f1a['getBoundingClientRect']()['left']-_0x454051(_0x2b7f1a,{
'marginLeft':0x0
},function(){
return _0x2b7f1a['getBoundingClientRect']()['left'];

}))+'px';

}),_0x16bdd7['each']({
'margin':'','padding':'','border':'Width'
},function(_0x22983b,_0x3a4e31){
_0x16bdd7['cssHooks'][_0x22983b+_0x3a4e31]={
'expand':function(_0x489795){
var _0x53ec2e=0x0,_0x5f51b8={

};
for(_0x489795='string'==typeof _0x489795?_0x489795['split']('\x20'):[_0x489795];
0x4>_0x53ec2e;
_0x53ec2e++)_0x5f51b8[_0x22983b+_0x53d297[_0x53ec2e]+_0x3a4e31]=_0x489795[_0x53ec2e]||_0x489795[_0x53ec2e-0x2]||_0x489795[0x0];
return _0x5f51b8;

}
},_0x118a93['test'](_0x22983b)||(_0x16bdd7['cssHooks'][_0x22983b+_0x3a4e31]['set']=_0x616d19);

}),_0x16bdd7['fn']['extend']({
'css':function(_0x3b8c89,_0x15a4da){
return _0x54757e(this,function(_0x4c42e8,_0x5e1d2b,_0x86716f){
var _0x5351ae,_0x5d8089={

},_0x7fee03=0x0;
if(Array['isArray'](_0x5e1d2b)){
_0x86716f=_0x4e5ba5(_0x4c42e8);
for(_0x5351ae=_0x5e1d2b['length'];
_0x7fee03<_0x5351ae;
_0x7fee03++)_0x5d8089[_0x5e1d2b[_0x7fee03]]=_0x16bdd7['css'](_0x4c42e8,_0x5e1d2b[_0x7fee03],!0x1,_0x86716f);
return _0x5d8089;

}return void 0x0!==_0x86716f?_0x16bdd7['style'](_0x4c42e8,_0x5e1d2b,_0x86716f):_0x16bdd7['css'](_0x4c42e8,_0x5e1d2b);

},_0x3b8c89,_0x15a4da,0x1<arguments['length']);

}
}),_0x16bdd7['Tween']=_0x1062a3,_0x1062a3['prototype']={
'constructor':_0x1062a3,'init':function(_0x20ae65,_0x2784fc,_0x37298d,_0x39f239,_0x1c9596,_0x5ba46b){
this['elem']=_0x20ae65,this['prop']=_0x37298d,this['easing']=_0x1c9596||_0x16bdd7['easing']['_default'],this['options']=_0x2784fc,this['start']=this['now']=this['cur'](),this['end']=_0x39f239,this['unit']=_0x5ba46b||(_0x16bdd7['cssNumber'][_0x37298d]?'':'px');

},'cur':function(){
var _0x5c62ad=_0x1062a3['propHooks'][this['prop']];
return _0x5c62ad&&_0x5c62ad['get']?_0x5c62ad['get'](this):_0x1062a3['propHooks']['_default']['get'](this);

},'run':function(_0x174693){
var _0x5029e4,_0x1dddb7=_0x1062a3['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x5029e4=_0x16bdd7['easing'][this['easing']](_0x174693,this['options']['duration']*_0x174693,0x0,0x1,this['options']['duration']):this['pos']=_0x5029e4=_0x174693,this['now']=(this['end']-this['start'])*_0x5029e4+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x1dddb7&&_0x1dddb7['set']?_0x1dddb7['set'](this):_0x1062a3['propHooks']['_default']['set'](this),this;

}
},_0x1062a3['prototype']['init']['prototype']=_0x1062a3['prototype'],_0x1062a3['propHooks']={
'_default':{
'get':function(_0x9f7ceb){
var _0x89af0e;
return 0x1!==_0x9f7ceb['elem']['nodeType']||null!=_0x9f7ceb['elem'][_0x9f7ceb['prop']]&&null==_0x9f7ceb['elem']['style'][_0x9f7ceb['prop']]?_0x9f7ceb['elem'][_0x9f7ceb['prop']]:(_0x89af0e=_0x16bdd7['css'](_0x9f7ceb['elem'],_0x9f7ceb['prop'],''),_0x89af0e&&'auto'!==_0x89af0e?_0x89af0e:0x0);

},'set':function(_0x58a612){
_0x16bdd7['fx']['step'][_0x58a612['prop']]?_0x16bdd7['fx']['step'][_0x58a612['prop']](_0x58a612):0x1!==_0x58a612['elem']['nodeType']||null==_0x58a612['elem']['style'][_0x16bdd7['cssProps'][_0x58a612['prop']]]&&!_0x16bdd7['cssHooks'][_0x58a612['prop']]?_0x58a612['elem'][_0x58a612['prop']]=_0x58a612['now']:_0x16bdd7['style'](_0x58a612['elem'],_0x58a612['prop'],_0x58a612['now']+_0x58a612['unit']);

}
}
},_0x1062a3['propHooks']['scrollTop']=_0x1062a3['propHooks']['scrollLeft']={
'set':function(_0x55be92){
_0x55be92['elem']['nodeType']&&_0x55be92['elem']['parentNode']&&(_0x55be92['elem'][_0x55be92['prop']]=_0x55be92['now']);

}
},_0x16bdd7['easing']={
'linear':function(_0x5f4370){
return _0x5f4370;

},'swing':function(_0xdeaca6){
return 0.5-Math['cos'](_0xdeaca6*Math['PI'])/0x2;

},'_default':'swing'
},_0x16bdd7['fx']=_0x1062a3['prototype']['init'],_0x16bdd7['fx']['step']={

};
var _0x13e16a,_0x254abf,_0x242b9c=/^(?:toggle|show|hide)$/,_0x1f76b8=/queueHooks$/;
_0x16bdd7['Animation']=_0x16bdd7['extend'](_0x5f5949,{
'tweeners':{
'*':[function(_0x412ad1,_0x3d0bec){
var _0x4842da=this['createTween'](_0x412ad1,_0x3d0bec);
return _0x7cec59(_0x4842da['elem'],_0x412ad1,_0x13fdb8['exec'](_0x3d0bec),_0x4842da),_0x4842da;

}]
},'tweener':function(_0xac2de8,_0x22c1a5){
_0x16bdd7['isFunction'](_0xac2de8)?(_0x22c1a5=_0xac2de8,_0xac2de8=['*']):_0xac2de8=_0xac2de8['match'](_0x47ce2b);
for(var _0x3e0df8,_0x306beb=0x0,_0x15bcd3=_0xac2de8['length'];
_0x306beb<_0x15bcd3;
_0x306beb++)_0x3e0df8=_0xac2de8[_0x306beb],_0x5f5949['tweeners'][_0x3e0df8]=_0x5f5949['tweeners'][_0x3e0df8]||[],_0x5f5949['tweeners'][_0x3e0df8]['unshift'](_0x22c1a5);

},'prefilters':[function(_0x5aed5e,_0x4d6e93,_0x31370e){
var _0x34fd5c,_0xcc5de0,_0x4796c2,_0x223909,_0x1524db,_0x4edc3a,_0x1a672a,_0x33bec5,_0x3df620='width'in _0x4d6e93||'height'in _0x4d6e93,_0x2ec207=this,_0x2857d7={

},_0xce8dc4=_0x5aed5e['style'],_0x1e1a80=_0x5aed5e['nodeType']&&_0x39ae46(_0x5aed5e),_0x287142=_0x3afddf['get'](_0x5aed5e,'fxshow');
_0x31370e['queue']||(_0x223909=_0x16bdd7['_queueHooks'](_0x5aed5e,'fx'),null==_0x223909['unqueued']&&(_0x223909['unqueued']=0x0,_0x1524db=_0x223909['empty']['fire'],_0x223909['empty']['fire']=function(){
_0x223909['unqueued']||_0x1524db();

}),_0x223909['unqueued']++,_0x2ec207['always'](function(){
_0x2ec207['always'](function(){
_0x223909['unqueued']--,_0x16bdd7['queue'](_0x5aed5e,'fx')['length']||_0x223909['empty']['fire']();

});

}));
for(_0x34fd5c in _0x4d6e93)if(_0xcc5de0=_0x4d6e93[_0x34fd5c],_0x242b9c['test'](_0xcc5de0)){
if(delete _0x4d6e93[_0x34fd5c],_0x4796c2=_0x4796c2||'toggle'===_0xcc5de0,_0xcc5de0===(_0x1e1a80?'hide':'show')){
if('show'!==_0xcc5de0||!_0x287142||void 0x0===_0x287142[_0x34fd5c])continue;
_0x1e1a80=!0x0;

}_0x2857d7[_0x34fd5c]=_0x287142&&_0x287142[_0x34fd5c]||_0x16bdd7['style'](_0x5aed5e,_0x34fd5c);

}if(_0x4edc3a=!_0x16bdd7['isEmptyObject'](_0x4d6e93),_0x4edc3a||!_0x16bdd7['isEmptyObject'](_0x2857d7)){
for(_0x34fd5c in(_0x3df620&&0x1===_0x5aed5e['nodeType']&&(_0x31370e['overflow']=[_0xce8dc4['overflow'],_0xce8dc4['overflowX'],_0xce8dc4['overflowY']],_0x1a672a=_0x287142&&_0x287142['display'],null==_0x1a672a&&(_0x1a672a=_0x3afddf['get'](_0x5aed5e,'display')),_0x33bec5=_0x16bdd7['css'](_0x5aed5e,'display'),'none'===_0x33bec5&&(_0x1a672a?_0x33bec5=_0x1a672a:(_0x2bfd9e([_0x5aed5e],!0x0),_0x1a672a=_0x5aed5e['style']['display']||_0x1a672a,_0x33bec5=_0x16bdd7['css'](_0x5aed5e,'display'),_0x2bfd9e([_0x5aed5e]))),('inline'===_0x33bec5||'inline-block'===_0x33bec5&&null!=_0x1a672a)&&'none'===_0x16bdd7['css'](_0x5aed5e,'float')&&(_0x4edc3a||(_0x2ec207['done'](function(){
_0xce8dc4['display']=_0x1a672a;

}),null==_0x1a672a&&(_0x33bec5=_0xce8dc4['display'],_0x1a672a='none'===_0x33bec5?'':_0x33bec5)),_0xce8dc4['display']='inline-block')),_0x31370e['overflow']&&(_0xce8dc4['overflow']='hidden',_0x2ec207['always'](function(){
_0xce8dc4['overflow']=_0x31370e['overflow'][0x0],_0xce8dc4['overflowX']=_0x31370e['overflow'][0x1],_0xce8dc4['overflowY']=_0x31370e['overflow'][0x2];

})),_0x4edc3a=!0x1,_0x2857d7))_0x4edc3a||(_0x287142?'hidden'in _0x287142&&(_0x1e1a80=_0x287142['hidden']):_0x287142=_0x3afddf['access'](_0x5aed5e,'fxshow',{
'display':_0x1a672a
}),_0x4796c2&&(_0x287142['hidden']=!_0x1e1a80),_0x1e1a80&&_0x2bfd9e([_0x5aed5e],!0x0),_0x2ec207['done'](function(){
_0x1e1a80||_0x2bfd9e([_0x5aed5e]),_0x3afddf['remove'](_0x5aed5e,'fxshow');
for(_0x34fd5c in _0x2857d7)_0x16bdd7['style'](_0x5aed5e,_0x34fd5c,_0x2857d7[_0x34fd5c]);

})),_0x4edc3a=_0x314548(_0x1e1a80?_0x287142[_0x34fd5c]:0x0,_0x34fd5c,_0x2ec207),_0x34fd5c in _0x287142||(_0x287142[_0x34fd5c]=_0x4edc3a['start'],_0x1e1a80&&(_0x4edc3a['end']=_0x4edc3a['start'],_0x4edc3a['start']=0x0));

}
}],'prefilter':function(_0x2be5bc,_0x5937f8){
_0x5937f8?_0x5f5949['prefilters']['unshift'](_0x2be5bc):_0x5f5949['prefilters']['push'](_0x2be5bc);

}
}),_0x16bdd7['speed']=function(_0x2362db,_0x9ed713,_0x3ce407){
var _0x52c6f1=_0x2362db&&'object'==typeof _0x2362db?_0x16bdd7['extend']({

},_0x2362db):{
'complete':_0x3ce407||!_0x3ce407&&_0x9ed713||_0x16bdd7['isFunction'](_0x2362db)&&_0x2362db,'duration':_0x2362db,'easing':_0x3ce407&&_0x9ed713||_0x9ed713&&!_0x16bdd7['isFunction'](_0x9ed713)&&_0x9ed713
};
return _0x16bdd7['fx']['off']?_0x52c6f1['duration']=0x0:'number'!=typeof _0x52c6f1['duration']&&(_0x52c6f1['duration']in _0x16bdd7['fx']['speeds']?_0x52c6f1['duration']=_0x16bdd7['fx']['speeds'][_0x52c6f1['duration']]:_0x52c6f1['duration']=_0x16bdd7['fx']['speeds']['_default']),null!=_0x52c6f1['queue']&&!0x0!==_0x52c6f1['queue']||(_0x52c6f1['queue']='fx'),_0x52c6f1['old']=_0x52c6f1['complete'],_0x52c6f1['complete']=function(){
_0x16bdd7['isFunction'](_0x52c6f1['old'])&&_0x52c6f1['old']['call'](this),_0x52c6f1['queue']&&_0x16bdd7['dequeue'](this,_0x52c6f1['queue']);

},_0x52c6f1;

},_0x16bdd7['fn']['extend']({
'fadeTo':function(_0x4f31b9,_0x23cab0,_0x55efa4,_0x25690a){
return this['filter'](_0x39ae46)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x23cab0
},_0x4f31b9,_0x55efa4,_0x25690a);

},'animate':function(_0x1614c2,_0x232408,_0x4a6bdb,_0x53a218){
var _0x27ba72=_0x16bdd7['isEmptyObject'](_0x1614c2),_0x56bd8e=_0x16bdd7['speed'](_0x232408,_0x4a6bdb,_0x53a218);
return _0x232408=function(){
var _0x1cccc3=_0x5f5949(this,_0x16bdd7['extend']({

},_0x1614c2),_0x56bd8e);
(_0x27ba72||_0x3afddf['get'](this,'finish'))&&_0x1cccc3['stop'](!0x0);

},(_0x232408['finish']=_0x232408,_0x27ba72||!0x1===_0x56bd8e['queue']?this['each'](_0x232408):this['queue'](_0x56bd8e['queue'],_0x232408));

},'stop':function(_0x4c001f,_0x46ea25,_0xe1759e){
var _0x3f80ef=function(_0x35943a){
var _0x2cf52e=_0x35943a['stop'];
delete _0x35943a['stop'],_0x2cf52e(_0xe1759e);

};
return'string'!=typeof _0x4c001f&&(_0xe1759e=_0x46ea25,_0x46ea25=_0x4c001f,_0x4c001f=void 0x0),_0x46ea25&&!0x1!==_0x4c001f&&this['queue'](_0x4c001f||'fx',[]),this['each'](function(){
var _0x9890da=!0x0,_0xb4aa0c=null!=_0x4c001f&&_0x4c001f+'queueHooks',_0x582d0f=_0x16bdd7['timers'],_0x406ff0=_0x3afddf['get'](this);
if(_0xb4aa0c)_0x406ff0[_0xb4aa0c]&&_0x406ff0[_0xb4aa0c]['stop']&&_0x3f80ef(_0x406ff0[_0xb4aa0c]);
else{
for(_0xb4aa0c in _0x406ff0)_0x406ff0[_0xb4aa0c]&&_0x406ff0[_0xb4aa0c]['stop']&&_0x1f76b8['test'](_0xb4aa0c)&&_0x3f80ef(_0x406ff0[_0xb4aa0c]);

}for(_0xb4aa0c=_0x582d0f['length'];
_0xb4aa0c--;
)_0x582d0f[_0xb4aa0c]['elem']!==this||null!=_0x4c001f&&_0x582d0f[_0xb4aa0c]['queue']!==_0x4c001f||(_0x582d0f[_0xb4aa0c]['anim']['stop'](_0xe1759e),_0x9890da=!0x1,_0x582d0f['splice'](_0xb4aa0c,0x1));
!_0x9890da&&_0xe1759e||_0x16bdd7['dequeue'](this,_0x4c001f);

});

},'finish':function(_0x59a89b){
return!0x1!==_0x59a89b&&(_0x59a89b=_0x59a89b||'fx'),this['each'](function(){
var _0x5e1b5e,_0x4559f9=_0x3afddf['get'](this),_0x4046cb=_0x4559f9[_0x59a89b+'queue'];
_0x5e1b5e=_0x4559f9[_0x59a89b+'queueHooks'];
var _0x2c4d12=_0x16bdd7['timers'],_0x51a55d=_0x4046cb?_0x4046cb['length']:0x0;
_0x4559f9['finish']=!0x0,_0x16bdd7['queue'](this,_0x59a89b,[]),_0x5e1b5e&&_0x5e1b5e['stop']&&_0x5e1b5e['stop']['call'](this,!0x0);
for(_0x5e1b5e=_0x2c4d12['length'];
_0x5e1b5e--;
)_0x2c4d12[_0x5e1b5e]['elem']===this&&_0x2c4d12[_0x5e1b5e]['queue']===_0x59a89b&&(_0x2c4d12[_0x5e1b5e]['anim']['stop'](!0x0),_0x2c4d12['splice'](_0x5e1b5e,0x1));
for(_0x5e1b5e=0x0;
_0x5e1b5e<_0x51a55d;
_0x5e1b5e++)_0x4046cb[_0x5e1b5e]&&_0x4046cb[_0x5e1b5e]['finish']&&_0x4046cb[_0x5e1b5e]['finish']['call'](this);
delete _0x4559f9['finish'];

});

}
}),_0x16bdd7['each'](['toggle','show','hide'],function(_0x53c640,_0x5d7bf1){
var _0x4a5a88=_0x16bdd7['fn'][_0x5d7bf1];
_0x16bdd7['fn'][_0x5d7bf1]=function(_0x517e77,_0x1271a2,_0xc343b1){
return null==_0x517e77||'boolean'==typeof _0x517e77?_0x4a5a88['apply'](this,arguments):this['animate'](_0x2ce2dd(_0x5d7bf1,!0x0),_0x517e77,_0x1271a2,_0xc343b1);

};

}),_0x16bdd7['each']({
'slideDown':_0x2ce2dd('show'),'slideUp':_0x2ce2dd('hide'),'slideToggle':_0x2ce2dd('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x3ae4df,_0x319de1){
_0x16bdd7['fn'][_0x3ae4df]=function(_0x3e0598,_0xd0d545,_0x3f29ba){
return this['animate'](_0x319de1,_0x3e0598,_0xd0d545,_0x3f29ba);

};

}),_0x16bdd7['timers']=[],_0x16bdd7['fx']['tick']=function(){
var _0x356c6a,_0x43b3bc=0x0,_0x2605ba=_0x16bdd7['timers'];
for(_0x13e16a=_0x16bdd7['now']();
_0x43b3bc<_0x2605ba['length'];
_0x43b3bc++)_0x356c6a=_0x2605ba[_0x43b3bc],_0x356c6a()||_0x2605ba[_0x43b3bc]!==_0x356c6a||_0x2605ba['splice'](_0x43b3bc--,0x1);
_0x2605ba['length']||_0x16bdd7['fx']['stop'](),_0x13e16a=void 0x0;

},_0x16bdd7['fx']['timer']=function(_0x270de6){
_0x16bdd7['timers']['push'](_0x270de6),_0x16bdd7['fx']['start']();

},_0x16bdd7['fx']['interval']=0xd,_0x16bdd7['fx']['start']=function(){
_0x254abf||(_0x254abf=!0x0,_0xd908be());

},_0x16bdd7['fx']['stop']=function(){
_0x254abf=null;

},_0x16bdd7['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x16bdd7['fn']['delay']=function(_0x407d9f,_0x5a8a20){
return _0x407d9f=_0x16bdd7['fx']?_0x16bdd7['fx']['speeds'][_0x407d9f]||_0x407d9f:_0x407d9f,_0x5a8a20=_0x5a8a20||'fx',this['queue'](_0x5a8a20,function(_0x2af1bd,_0x3cb4e5){
var _0x19d110=_0x11f7bc['setTimeout'](_0x2af1bd,_0x407d9f);
_0x3cb4e5['stop']=function(){
_0x11f7bc['clearTimeout'](_0x19d110);

};

});

};
var _0x205fb6=_0x50be17['createElement']('input'),_0x2f3071=_0x50be17['createElement']('select')['appendChild'](_0x50be17['createElement']('option'));
_0x205fb6['type']='checkbox',_0x3d0c6e['checkOn']=''!==_0x205fb6['value'],_0x3d0c6e['optSelected']=_0x2f3071['selected'],_0x205fb6=_0x50be17['createElement']('input'),_0x205fb6['value']='t',_0x205fb6['type']='radio',_0x3d0c6e['radioValue']='t'===_0x205fb6['value'];
var _0x582826,_0x30cf92=_0x16bdd7['expr']['attrHandle'];
_0x16bdd7['fn']['extend']({
'attr':function(_0x3d77e5,_0x4cfc68){
return _0x54757e(this,_0x16bdd7['attr'],_0x3d77e5,_0x4cfc68,0x1<arguments['length']);

},'removeAttr':function(_0x385164){
return this['each'](function(){
_0x16bdd7['removeAttr'](this,_0x385164);

});

}
}),_0x16bdd7['extend']({
'attr':function(_0x5cbf7e,_0x265de0,_0x11e27c){
var _0x290c29,_0x3ebcc0,_0xb0ddb5=_0x5cbf7e['nodeType'];
if(0x3!==_0xb0ddb5&&0x8!==_0xb0ddb5&&0x2!==_0xb0ddb5)return'undefined'==typeof _0x5cbf7e['getAttribute']?_0x16bdd7['prop'](_0x5cbf7e,_0x265de0,_0x11e27c):(0x1===_0xb0ddb5&&_0x16bdd7['isXMLDoc'](_0x5cbf7e)||(_0x3ebcc0=_0x16bdd7['attrHooks'][_0x265de0['toLowerCase']()]||(_0x16bdd7['expr']['match']['bool']['test'](_0x265de0)?_0x582826:void 0x0)),void 0x0!==_0x11e27c?null===_0x11e27c?void _0x16bdd7['removeAttr'](_0x5cbf7e,_0x265de0):_0x3ebcc0&&'set'in _0x3ebcc0&&void 0x0!==(_0x290c29=_0x3ebcc0['set'](_0x5cbf7e,_0x11e27c,_0x265de0))?_0x290c29:(_0x5cbf7e['setAttribute'](_0x265de0,_0x11e27c+''),_0x11e27c):_0x3ebcc0&&'get'in _0x3ebcc0&&null!==(_0x290c29=_0x3ebcc0['get'](_0x5cbf7e,_0x265de0))?_0x290c29:(_0x290c29=_0x16bdd7['find']['attr'](_0x5cbf7e,_0x265de0),null==_0x290c29?void 0x0:_0x290c29));

},'attrHooks':{
'type':{
'set':function(_0x12a78e,_0x207aa9){
if(!_0x3d0c6e['radioValue']&&'radio'===_0x207aa9&&_0x3bfb87(_0x12a78e,'input')){
var _0x8faba2=_0x12a78e['value'];
return _0x12a78e['setAttribute']('type',_0x207aa9),_0x8faba2&&(_0x12a78e['value']=_0x8faba2),_0x207aa9;

}
}
}
},'removeAttr':function(_0x38ed40,_0x14fa28){
var _0x28360a,_0x424ab7=0x0,_0x415c6f=_0x14fa28&&_0x14fa28['match'](_0x47ce2b);
if(_0x415c6f&&0x1===_0x38ed40['nodeType']){
for(;
_0x28360a=_0x415c6f[_0x424ab7++];
)_0x38ed40['removeAttribute'](_0x28360a);

}
}
}),_0x582826={
'set':function(_0x20111d,_0x5d86d7,_0x17d1b3){
return!0x1===_0x5d86d7?_0x16bdd7['removeAttr'](_0x20111d,_0x17d1b3):_0x20111d['setAttribute'](_0x17d1b3,_0x17d1b3),_0x17d1b3;

}
},_0x16bdd7['each'](_0x16bdd7['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x2a4660,_0x59cfda){
var _0x596b59=_0x30cf92[_0x59cfda]||_0x16bdd7['find']['attr'];
_0x30cf92[_0x59cfda]=function(_0x4b87cd,_0x5bbcc0,_0x557db6){
var _0xed17ba,_0x20769e,_0x166d2a=_0x5bbcc0['toLowerCase']();
return _0x557db6||(_0x20769e=_0x30cf92[_0x166d2a],_0x30cf92[_0x166d2a]=_0xed17ba,_0xed17ba=null!=_0x596b59(_0x4b87cd,_0x5bbcc0,_0x557db6)?_0x166d2a:null,_0x30cf92[_0x166d2a]=_0x20769e),_0xed17ba;

};

});
var _0x54f2c5=/^(?:input|select|textarea|button)$/i,_0x1e8816=/^(?:a|area)$/i;
_0x16bdd7['fn']['extend']({
'prop':function(_0x541dc5,_0x3d6a9e){
return _0x54757e(this,_0x16bdd7['prop'],_0x541dc5,_0x3d6a9e,0x1<arguments['length']);

},'removeProp':function(_0x124a2b){
return this['each'](function(){
delete this[_0x16bdd7['propFix'][_0x124a2b]||_0x124a2b];

});

}
}),_0x16bdd7['extend']({
'prop':function(_0x538bd8,_0x1b1d50,_0x410d86){
var _0x1c13f7,_0x468c88,_0x2b5d40=_0x538bd8['nodeType'];
if(0x3!==_0x2b5d40&&0x8!==_0x2b5d40&&0x2!==_0x2b5d40)return 0x1===_0x2b5d40&&_0x16bdd7['isXMLDoc'](_0x538bd8)||(_0x1b1d50=_0x16bdd7['propFix'][_0x1b1d50]||_0x1b1d50,_0x468c88=_0x16bdd7['propHooks'][_0x1b1d50]),void 0x0!==_0x410d86?_0x468c88&&'set'in _0x468c88&&void 0x0!==(_0x1c13f7=_0x468c88['set'](_0x538bd8,_0x410d86,_0x1b1d50))?_0x1c13f7:_0x538bd8[_0x1b1d50]=_0x410d86:_0x468c88&&'get'in _0x468c88&&null!==(_0x1c13f7=_0x468c88['get'](_0x538bd8,_0x1b1d50))?_0x1c13f7:_0x538bd8[_0x1b1d50];

},'propHooks':{
'tabIndex':{
'get':function(_0x369ec8){
var _0x157aa9=_0x16bdd7['find']['attr'](_0x369ec8,'tabindex');
return _0x157aa9?parseInt(_0x157aa9,0xa):_0x54f2c5['test'](_0x369ec8['nodeName'])||_0x1e8816['test'](_0x369ec8['nodeName'])&&_0x369ec8['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x3d0c6e['optSelected']||(_0x16bdd7['propHooks']['selected']={
'get':function(_0x1efebb){
return _0x1efebb=_0x1efebb['parentNode'],(_0x1efebb&&_0x1efebb['parentNode']&&_0x1efebb['parentNode']['selectedIndex'],null);

},'set':function(_0x239271){
_0x239271=_0x239271['parentNode'],_0x239271&&(_0x239271['selectedIndex'],_0x239271['parentNode']&&_0x239271['parentNode']['selectedIndex']);

}
}),_0x16bdd7['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x16bdd7['propFix'][this['toLowerCase']()]=this;

}),_0x16bdd7['fn']['extend']({
'addClass':function(_0x42e4b1){
var _0x5d28d7,_0x59342e,_0x523150,_0x55e740,_0xa0d71c,_0x321108,_0x55e749=0x0;
if(_0x16bdd7['isFunction'](_0x42e4b1))return this['each'](function(_0x8024a4){
_0x16bdd7(this)['addClass'](_0x42e4b1['call'](this,_0x8024a4,_0x3298e7(this)));

});
if('string'==typeof _0x42e4b1&&_0x42e4b1){
for(_0x5d28d7=_0x42e4b1['match'](_0x47ce2b)||[];
_0x59342e=this[_0x55e749++];
)if(_0x55e740=_0x3298e7(_0x59342e),_0x523150=0x1===_0x59342e['nodeType']&&'\x20'+_0x5d6d5b(_0x55e740)+'\x20'){
for(_0x321108=0x0;
_0xa0d71c=_0x5d28d7[_0x321108++];
)0x0>_0x523150['indexOf']('\x20'+_0xa0d71c+'\x20')&&(_0x523150+=_0xa0d71c+'\x20');
_0x523150=_0x5d6d5b(_0x523150),_0x55e740!==_0x523150&&_0x59342e['setAttribute']('class',_0x523150);

}
}return this;

},'removeClass':function(_0xa272e6){
var _0x35d0d1,_0xeeead0,_0x1053e3,_0x1cb0b0,_0x39e15c,_0x1af855,_0x5ededb=0x0;
if(_0x16bdd7['isFunction'](_0xa272e6))return this['each'](function(_0x1e9f9f){
_0x16bdd7(this)['removeClass'](_0xa272e6['call'](this,_0x1e9f9f,_0x3298e7(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0xa272e6&&_0xa272e6){
for(_0x35d0d1=_0xa272e6['match'](_0x47ce2b)||[];
_0xeeead0=this[_0x5ededb++];
)if(_0x1cb0b0=_0x3298e7(_0xeeead0),_0x1053e3=0x1===_0xeeead0['nodeType']&&'\x20'+_0x5d6d5b(_0x1cb0b0)+'\x20'){
for(_0x1af855=0x0;
_0x39e15c=_0x35d0d1[_0x1af855++];
)for(;
-0x1<_0x1053e3['indexOf']('\x20'+_0x39e15c+'\x20');
)_0x1053e3=_0x1053e3['replace']('\x20'+_0x39e15c+'\x20','\x20');
_0x1053e3=_0x5d6d5b(_0x1053e3),_0x1cb0b0!==_0x1053e3&&_0xeeead0['setAttribute']('class',_0x1053e3);

}
}return this;

},'toggleClass':function(_0x42baa9,_0x3e0dee){
var _0x173d73=typeof _0x42baa9;
return'boolean'==typeof _0x3e0dee&&'string'===_0x173d73?_0x3e0dee?this['addClass'](_0x42baa9):this['removeClass'](_0x42baa9):_0x16bdd7['isFunction'](_0x42baa9)?this['each'](function(_0x2fa258){
_0x16bdd7(this)['toggleClass'](_0x42baa9['call'](this,_0x2fa258,_0x3298e7(this),_0x3e0dee),_0x3e0dee);

}):this['each'](function(){
var _0x1f28b9,_0x3e6826,_0x16ebd2,_0x40e451;
if('string'===_0x173d73){
_0x3e6826=0x0,_0x16ebd2=_0x16bdd7(this);
for(_0x40e451=_0x42baa9['match'](_0x47ce2b)||[];
_0x1f28b9=_0x40e451[_0x3e6826++];
)_0x16ebd2['hasClass'](_0x1f28b9)?_0x16ebd2['removeClass'](_0x1f28b9):_0x16ebd2['addClass'](_0x1f28b9);

}else void 0x0!==_0x42baa9&&'boolean'!==_0x173d73||(_0x1f28b9=_0x3298e7(this),_0x1f28b9&&_0x3afddf['set'](this,'__className__',_0x1f28b9),this['setAttribute']&&this['setAttribute']('class',_0x1f28b9||!0x1===_0x42baa9?'':_0x3afddf['get'](this,'__className__')||''));

});

},'hasClass':function(_0x3986ea){
var _0xd8f96c,_0x5dd972=0x0;
for(_0x3986ea='\x20'+_0x3986ea+'\x20';
_0xd8f96c=this[_0x5dd972++];
)if(0x1===_0xd8f96c['nodeType']&&-0x1<('\x20'+_0x5d6d5b(_0x3298e7(_0xd8f96c))+'\x20')['indexOf'](_0x3986ea))return!0x0;
return!0x1;

}
});
var _0x49bc45=/\r/g;
_0x16bdd7['fn']['extend']({
'val':function(_0x40a028){
var _0x4b68c3,_0x418f11,_0x353c63,_0x312245=this[0x0];
if(arguments['length'])return _0x353c63=_0x16bdd7['isFunction'](_0x40a028),this['each'](function(_0xe2848c){
var _0x467bea;
0x1===this['nodeType']&&(_0x467bea=_0x353c63?_0x40a028['call'](this,_0xe2848c,_0x16bdd7(this)['val']()):_0x40a028,null==_0x467bea?_0x467bea='':'number'==typeof _0x467bea?_0x467bea+='':Array['isArray'](_0x467bea)&&(_0x467bea=_0x16bdd7['map'](_0x467bea,function(_0x39c668){
return null==_0x39c668?'':_0x39c668+'';

})),_0x4b68c3=_0x16bdd7['valHooks'][this['type']]||_0x16bdd7['valHooks'][this['nodeName']['toLowerCase']()],_0x4b68c3&&'set'in _0x4b68c3&&void 0x0!==_0x4b68c3['set'](this,_0x467bea,'value')||(this['value']=_0x467bea));

});
if(_0x312245)return _0x4b68c3=_0x16bdd7['valHooks'][_0x312245['type']]||_0x16bdd7['valHooks'][_0x312245['nodeName']['toLowerCase']()],_0x4b68c3&&'get'in _0x4b68c3&&void 0x0!==(_0x418f11=_0x4b68c3['get'](_0x312245,'value'))?_0x418f11:(_0x418f11=_0x312245['value'],'string'==typeof _0x418f11?_0x418f11['replace'](_0x49bc45,''):null==_0x418f11?'':_0x418f11);

}
}),_0x16bdd7['extend']({
'valHooks':{
'option':{
'get':function(_0x7de7d5){
var _0x38c114=_0x16bdd7['find']['attr'](_0x7de7d5,'value');
return null!=_0x38c114?_0x38c114:_0x5d6d5b(_0x16bdd7['text'](_0x7de7d5));

}
},'select':{
'get':function(_0x5c6b2d){
var _0x4ceaaf,_0x27320f,_0x270236=_0x5c6b2d['options'],_0x5bca67=_0x5c6b2d['selectedIndex'],_0x296c58='select-one'===_0x5c6b2d['type'],_0x275103=_0x296c58?null:[],_0x1504a6=_0x296c58?_0x5bca67+0x1:_0x270236['length'];
for(_0x27320f=0x0>_0x5bca67?_0x1504a6:_0x296c58?_0x5bca67:0x0;
_0x27320f<_0x1504a6;
_0x27320f++)if(_0x4ceaaf=_0x270236[_0x27320f],(_0x4ceaaf['selected']||_0x27320f===_0x5bca67)&&!_0x4ceaaf['disabled']&&(!_0x4ceaaf['parentNode']['disabled']||!_0x3bfb87(_0x4ceaaf['parentNode'],'optgroup'))){
if(_0x5c6b2d=_0x16bdd7(_0x4ceaaf)['val'](),_0x296c58)return _0x5c6b2d;
_0x275103['push'](_0x5c6b2d);

}return _0x275103;

},'set':function(_0x60e636,_0x47e58c){
for(var _0xef9763,_0x5a2125,_0x5da48c=_0x60e636['options'],_0x2f27c0=_0x16bdd7['makeArray'](_0x47e58c),_0xfb2e28=_0x5da48c['length'];
_0xfb2e28--;
)_0x5a2125=_0x5da48c[_0xfb2e28],(_0x5a2125['selected']=-0x1<_0x16bdd7['inArray'](_0x16bdd7['valHooks']['option']['get'](_0x5a2125),_0x2f27c0))&&(_0xef9763=!0x0);
return _0xef9763||(_0x60e636['selectedIndex']=-0x1),_0x2f27c0;

}
}
}
}),_0x16bdd7['each'](['radio','checkbox'],function(){
_0x16bdd7['valHooks'][this]={
'set':function(_0x138989,_0xc71b5e){
if(Array['isArray'](_0xc71b5e))return _0x138989['checked']=-0x1<_0x16bdd7['inArray'](_0x16bdd7(_0x138989)['val'](),_0xc71b5e);

}
},_0x3d0c6e['checkOn']||(_0x16bdd7['valHooks'][this]['get']=function(_0x51a69c){
return null===_0x51a69c['getAttribute']('value')?'on':_0x51a69c['value'];

});

});
var _0x32cb50=/^(?:focusinfocus|focusoutblur)$/;
_0x16bdd7['extend'](_0x16bdd7['event'],{
'trigger':function(_0x38855d,_0x4a708d,_0x130e65,_0x455169){
var _0x3f12b1,_0x485ab7,_0x507b8e,_0x94a7a5,_0x5543ce,_0x13a5be,_0x49b8b1,_0x15322b=[_0x130e65||_0x50be17],_0x2cda93=_0x1a40f1['call'](_0x38855d,'type')?_0x38855d['type']:_0x38855d;
_0x3f12b1=_0x1a40f1['call'](_0x38855d,'namespace')?_0x38855d['namespace']['split']('.'):[];
if(_0x485ab7=_0x507b8e=_0x130e65=_0x130e65||_0x50be17,0x3!==_0x130e65['nodeType']&&0x8!==_0x130e65['nodeType']&&!_0x32cb50['test'](_0x2cda93+_0x16bdd7['event']['triggered'])&&(-0x1<_0x2cda93['indexOf']('.')&&(_0x3f12b1=_0x2cda93['split']('.'),_0x2cda93=_0x3f12b1['shift'](),_0x3f12b1['sort']()),_0x5543ce=0x0>_0x2cda93['indexOf'](':')&&'on'+_0x2cda93,_0x38855d=_0x38855d[_0x16bdd7['expando']]?_0x38855d:new _0x16bdd7['Event'](_0x2cda93,'object'==typeof _0x38855d&&_0x38855d),_0x38855d['isTrigger']=_0x455169?0x2:0x3,_0x38855d['namespace']=_0x3f12b1['join']('.'),_0x38855d['rnamespace']=_0x38855d['namespace']?RegExp('(^|\x5c.)'+_0x3f12b1['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x38855d['result']=void 0x0,_0x38855d['target']||(_0x38855d['target']=_0x130e65),_0x4a708d=null==_0x4a708d?[_0x38855d]:_0x16bdd7['makeArray'](_0x4a708d,[_0x38855d]),_0x49b8b1=_0x16bdd7['event']['special'][_0x2cda93]||{

},_0x455169||!_0x49b8b1['trigger']||!0x1!==_0x49b8b1['trigger']['apply'](_0x130e65,_0x4a708d))){
if(!_0x455169&&!_0x49b8b1['noBubble']&&!_0x16bdd7['isWindow'](_0x130e65)){
_0x94a7a5=_0x49b8b1['delegateType']||_0x2cda93;
for(_0x32cb50['test'](_0x94a7a5+_0x2cda93)||(_0x485ab7=_0x485ab7['parentNode']);
_0x485ab7;
_0x485ab7=_0x485ab7['parentNode'])_0x15322b['push'](_0x485ab7),_0x507b8e=_0x485ab7;
_0x507b8e===(_0x130e65['ownerDocument']||_0x50be17)&&_0x15322b['push'](_0x507b8e['defaultView']||_0x507b8e['parentWindow']||_0x11f7bc);

}for(_0x3f12b1=0x0;
(_0x485ab7=_0x15322b[_0x3f12b1++])&&!_0x38855d['isPropagationStopped']();
)_0x38855d['type']=0x1<_0x3f12b1?_0x94a7a5:_0x49b8b1['bindType']||_0x2cda93,(_0x13a5be=(_0x3afddf['get'](_0x485ab7,'events')||{

})[_0x38855d['type']]&&_0x3afddf['get'](_0x485ab7,'handle'))&&_0x13a5be['apply'](_0x485ab7,_0x4a708d),(_0x13a5be=_0x5543ce&&_0x485ab7[_0x5543ce])&&_0x13a5be['apply']&&_0x3f47d4(_0x485ab7)&&(_0x38855d['result']=_0x13a5be['apply'](_0x485ab7,_0x4a708d),!0x1===_0x38855d['result']&&_0x38855d['preventDefault']());
return _0x38855d['type']=_0x2cda93,_0x455169||_0x38855d['isDefaultPrevented']()||_0x49b8b1['_default']&&!0x1!==_0x49b8b1['_default']['apply'](_0x15322b['pop'](),_0x4a708d)||!_0x3f47d4(_0x130e65)||_0x5543ce&&_0x16bdd7['isFunction'](_0x130e65[_0x2cda93])&&!_0x16bdd7['isWindow'](_0x130e65)&&(_0x507b8e=_0x130e65[_0x5543ce],_0x507b8e&&(_0x130e65[_0x5543ce]=null),_0x16bdd7['event']['triggered']=_0x2cda93,_0x130e65[_0x2cda93](),_0x16bdd7['event']['triggered']=void 0x0,_0x507b8e&&(_0x130e65[_0x5543ce]=_0x507b8e)),_0x38855d['result'];

}
},'simulate':function(_0x5437a4,_0x132b11,_0x2b4731){
_0x5437a4=_0x16bdd7['extend'](new _0x16bdd7['Event'](),_0x2b4731,{
'type':_0x5437a4,'isSimulated':!0x0
}),_0x16bdd7['event']['trigger'](_0x5437a4,null,_0x132b11);

}
}),_0x16bdd7['fn']['extend']({
'trigger':function(_0x2df3bc,_0x1cb1ff){
return this['each'](function(){
_0x16bdd7['event']['trigger'](_0x2df3bc,_0x1cb1ff,this);

});

},'triggerHandler':function(_0x5d6af1,_0x5d75df){
var _0x3b0d65=this[0x0];
if(_0x3b0d65)return _0x16bdd7['event']['trigger'](_0x5d6af1,_0x5d75df,_0x3b0d65,!0x0);

}
}),_0x16bdd7['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x3d2aea,_0x12807e){
_0x16bdd7['fn'][_0x12807e]=function(_0x4dec1e,_0x249015){
return 0x0<arguments['length']?this['on'](_0x12807e,null,_0x4dec1e,_0x249015):this['trigger'](_0x12807e);

};

}),_0x16bdd7['fn']['extend']({
'hover':function(_0x518c3b,_0x452b6c){
return this['mouseenter'](_0x518c3b)['mouseleave'](_0x452b6c||_0x518c3b);

}
}),_0x3d0c6e['focusin']='onfocusin'in _0x11f7bc,_0x3d0c6e['focusin']||_0x16bdd7['each']({
'focus':'focusin','blur':'focusout'
},function(_0x94f88b,_0x51b3e8){
var _0x53de5d=function(_0x7978a8){
_0x16bdd7['event']['simulate'](_0x51b3e8,_0x7978a8['target'],_0x16bdd7['event']['fix'](_0x7978a8));

};
_0x16bdd7['event']['special'][_0x51b3e8]={
'setup':function(){
var _0x4bd182=this['ownerDocument']||this,_0x437c20=_0x3afddf['access'](_0x4bd182,_0x51b3e8);
_0x437c20||_0x4bd182['addEventListener'](_0x94f88b,_0x53de5d,!0x0),_0x3afddf['access'](_0x4bd182,_0x51b3e8,(_0x437c20||0x0)+0x1);

},'teardown':function(){
var _0x2be06c=this['ownerDocument']||this,_0x31bced=_0x3afddf['access'](_0x2be06c,_0x51b3e8)-0x1;
_0x31bced?_0x3afddf['access'](_0x2be06c,_0x51b3e8,_0x31bced):(_0x2be06c['removeEventListener'](_0x94f88b,_0x53de5d,!0x0),_0x3afddf['remove'](_0x2be06c,_0x51b3e8));

}
};

});
var _0x5e9017=_0x11f7bc['location'],_0x2d55ea=_0x16bdd7['now'](),_0x2f9f90=/\?/;
_0x16bdd7['parseXML']=function(_0x2e07a2){
var _0x46f2dd;
if(!_0x2e07a2||'string'!=typeof _0x2e07a2)return null;
try{
_0x46f2dd=new _0x11f7bc['DOMParser']()['parseFromString'](_0x2e07a2,'text/xml');

}catch(_0x51de47){
_0x46f2dd=void 0x0;

}return _0x46f2dd&&!_0x46f2dd['getElementsByTagName']('parsererror')['length']||_0x16bdd7['error']('Invalid\x20XML:\x20'+_0x2e07a2),_0x46f2dd;

};
var _0x21887b=/\[\]$/,_0x2ee632=/\r?\n/g,_0x522a65=/^(?:submit|button|image|reset|file)$/i,_0x47553a=/^(?:input|select|textarea|keygen)/i;
_0x16bdd7['param']=function(_0xddbd3b,_0x87046){
var _0x167204,_0x2c9d57=[],_0x218311=function(_0x3e4886,_0x2a1b7d){
var _0x369239=_0x16bdd7['isFunction'](_0x2a1b7d)?_0x2a1b7d():_0x2a1b7d;
_0x2c9d57[_0x2c9d57['length']]=encodeURIComponent(_0x3e4886)+'='+encodeURIComponent(null==_0x369239?'':_0x369239);

};
if(Array['isArray'](_0xddbd3b)||_0xddbd3b['jquery']&&!_0x16bdd7['isPlainObject'](_0xddbd3b))_0x16bdd7['each'](_0xddbd3b,function(){
_0x218311(this['name'],this['value']);

});
else{
for(_0x167204 in _0xddbd3b)_0x1a920d(_0x167204,_0xddbd3b[_0x167204],_0x87046,_0x218311);

}return _0x2c9d57['join']('&');

},_0x16bdd7['fn']['extend']({
'serialize':function(){
return _0x16bdd7['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x34e488=_0x16bdd7['prop'](this,'elements');
return _0x34e488?_0x16bdd7['makeArray'](_0x34e488):this;

})['filter'](function(){
var _0x10c45c=this['type'];
return this['name']&&!_0x16bdd7(this)['is'](':disabled')&&_0x47553a['test'](this['nodeName'])&&!_0x522a65['test'](_0x10c45c)&&(this['checked']||!_0x3d90f7['test'](_0x10c45c));

})['map'](function(_0x270c98,_0x206d5a){
var _0x344948=_0x16bdd7(this)['val']();
return null==_0x344948?null:Array['isArray'](_0x344948)?_0x16bdd7['map'](_0x344948,function(_0x4afdc2){
return{
'name':_0x206d5a['name'],'value':_0x4afdc2['replace'](_0x2ee632,'\x0d\x0a')
};

}):{
'name':_0x206d5a['name'],'value':_0x344948['replace'](_0x2ee632,'\x0d\x0a')
};

})['get']();

}
});
var _0x33dc50=/%20/g,_0x36ec4f=/#.*$/,_0x375362=/([?&])_=[^&]*/,_0x161f3f=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x4d124e=/^(?:GET|HEAD)$/,_0x2d5850=/^\/\//,_0x47e91f={

},_0x47cadd={

},_0x1c01a0='*/'['concat']('*'),_0x1aa21a=_0x50be17['createElement']('a');
_0x1aa21a['href']=_0x5e9017['href'],_0x16bdd7['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x5e9017['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x5e9017['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x1c01a0,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x16bdd7['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x5c083a,_0x3404f1){
return _0x3404f1?_0x3c87b6(_0x3c87b6(_0x5c083a,_0x16bdd7['ajaxSettings']),_0x3404f1):_0x3c87b6(_0x16bdd7['ajaxSettings'],_0x5c083a);

},'ajaxPrefilter':_0x369e29(_0x47e91f),'ajaxTransport':_0x369e29(_0x47cadd),'ajax':function(_0x54c29c,_0x452c8f){
function _0x1fe15f(_0xdf5c35,_0x1e1a78,_0x2f9395,_0x2c1d49){
var _0x16bebb,_0x138625,_0x243ea9,_0x132c31,_0x3092eb=_0x1e1a78;
if(!_0x3ff317){
_0x3ff317=!0x0,_0x53c7c6&&_0x11f7bc['clearTimeout'](_0x53c7c6),_0x2b8723=void 0x0,_0x17e5b8=_0x2c1d49||'',_0x41ae98['readyState']=0x0<_0xdf5c35?0x4:0x0,_0x2c1d49=0xc8<=_0xdf5c35&&0x12c>_0xdf5c35||0x130===_0xdf5c35;
if(_0x2f9395){
_0x243ea9=_0x52af8b;
for(var _0x232f7a=_0x41ae98,_0x1cbc23,_0x9bde38,_0x42a72d,_0x1079ca,_0x4202e6=_0x243ea9['contents'],_0x36e4f6=_0x243ea9['dataTypes'];
'*'===_0x36e4f6[0x0];
)_0x36e4f6['shift'](),void 0x0===_0x1cbc23&&(_0x1cbc23=_0x243ea9['mimeType']||_0x232f7a['getResponseHeader']('Content-Type'));
if(_0x1cbc23){
for(_0x9bde38 in _0x4202e6)if(_0x4202e6[_0x9bde38]&&_0x4202e6[_0x9bde38]['test'](_0x1cbc23)){
_0x36e4f6['unshift'](_0x9bde38);
break;

}
}if(_0x36e4f6[0x0]in _0x2f9395)_0x42a72d=_0x36e4f6[0x0];
else{
for(_0x9bde38 in _0x2f9395){
if(!_0x36e4f6[0x0]||_0x243ea9['converters'][_0x9bde38+'\x20'+_0x36e4f6[0x0]]){
_0x42a72d=_0x9bde38;
break;

}_0x1079ca||(_0x1079ca=_0x9bde38);

}_0x42a72d=_0x42a72d||_0x1079ca;

}_0x243ea9=_0x2f9395=_0x42a72d?(_0x42a72d!==_0x36e4f6[0x0]&&_0x36e4f6['unshift'](_0x42a72d),_0x2f9395[_0x42a72d]):void 0x0;

}var _0x3d380c;
_0x30ef89:{
_0x2f9395=_0x52af8b,_0x1cbc23=_0x243ea9,_0x9bde38=_0x41ae98,_0x42a72d=_0x2c1d49;
var _0x561aef,_0x3306fb,_0x1e5b7d;
_0x243ea9={

},_0x232f7a=_0x2f9395['dataTypes']['slice']();
if(_0x232f7a[0x1]){
for(_0x561aef in _0x2f9395['converters'])_0x243ea9[_0x561aef['toLowerCase']()]=_0x2f9395['converters'][_0x561aef];

}for(_0x1079ca=_0x232f7a['shift']();
_0x1079ca;
)if(_0x2f9395['responseFields'][_0x1079ca]&&(_0x9bde38[_0x2f9395['responseFields'][_0x1079ca]]=_0x1cbc23),!_0x1e5b7d&&_0x42a72d&&_0x2f9395['dataFilter']&&(_0x1cbc23=_0x2f9395['dataFilter'](_0x1cbc23,_0x2f9395['dataType'])),_0x1e5b7d=_0x1079ca,_0x1079ca=_0x232f7a['shift']()){
if('*'===_0x1079ca)_0x1079ca=_0x1e5b7d;
else{
if('*'!==_0x1e5b7d&&_0x1e5b7d!==_0x1079ca){
if(_0x561aef=_0x243ea9[_0x1e5b7d+'\x20'+_0x1079ca]||_0x243ea9['*\x20'+_0x1079ca],!_0x561aef){
for(_0x3d380c in _0x243ea9)if(_0x3306fb=_0x3d380c['split']('\x20'),_0x3306fb[0x1]===_0x1079ca&&(_0x561aef=_0x243ea9[_0x1e5b7d+'\x20'+_0x3306fb[0x0]]||_0x243ea9['*\x20'+_0x3306fb[0x0]])){
!0x0===_0x561aef?_0x561aef=_0x243ea9[_0x3d380c]:!0x0!==_0x243ea9[_0x3d380c]&&(_0x1079ca=_0x3306fb[0x0],_0x232f7a['unshift'](_0x3306fb[0x1]));
break;

}
}if(!0x0!==_0x561aef){
if(_0x561aef&&_0x2f9395['throws'])_0x1cbc23=_0x561aef(_0x1cbc23);
else try{
_0x1cbc23=_0x561aef(_0x1cbc23);

}catch(_0x36794b){
_0x3d380c={
'state':'parsererror','error':_0x561aef?_0x36794b:'No\x20conversion\x20from\x20'+_0x1e5b7d+'\x20to\x20'+_0x1079ca
};
break _0x30ef89;

}
}
}
}
}_0x3d380c={
'state':'success','data':_0x1cbc23
};

}_0x243ea9=_0x3d380c,_0x2c1d49?(_0x52af8b['ifModified']&&(_0x132c31=_0x41ae98['getResponseHeader']('Last-Modified'),_0x132c31&&(_0x16bdd7['lastModified'][_0x98a175]=_0x132c31),_0x132c31=_0x41ae98['getResponseHeader']('etag'),_0x132c31&&(_0x16bdd7['etag'][_0x98a175]=_0x132c31)),0xcc===_0xdf5c35||'HEAD'===_0x52af8b['type']?_0x3092eb='nocontent':0x130===_0xdf5c35?_0x3092eb='notmodified':(_0x3092eb=_0x243ea9['state'],_0x16bebb=_0x243ea9['data'],_0x138625=_0x243ea9['error'],_0x2c1d49=!_0x138625)):(_0x138625=_0x3092eb,!_0xdf5c35&&_0x3092eb||(_0x3092eb='error',0x0>_0xdf5c35&&(_0xdf5c35=0x0))),_0x41ae98['status']=_0xdf5c35,_0x41ae98['statusText']=(_0x1e1a78||_0x3092eb)+'',_0x2c1d49?_0x4dfa91['resolveWith'](_0x39ad65,[_0x16bebb,_0x3092eb,_0x41ae98]):_0x4dfa91['rejectWith'](_0x39ad65,[_0x41ae98,_0x3092eb,_0x138625]),_0x41ae98['statusCode'](_0x30fc4b),_0x30fc4b=void 0x0,_0x8438a5&&_0x1e2889['trigger'](_0x2c1d49?'ajaxSuccess':'ajaxError',[_0x41ae98,_0x52af8b,_0x2c1d49?_0x16bebb:_0x138625]),_0x2ce7d6['fireWith'](_0x39ad65,[_0x41ae98,_0x3092eb]),_0x8438a5&&(_0x1e2889['trigger']('ajaxComplete',[_0x41ae98,_0x52af8b]),--_0x16bdd7['active']||_0x16bdd7['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x54c29c&&(_0x452c8f=_0x54c29c,_0x54c29c=void 0x0),_0x452c8f=_0x452c8f||{

};
var _0x2b8723,_0x98a175,_0x17e5b8,_0x1fe949,_0x53c7c6,_0x290f07,_0x3ff317,_0x8438a5,_0x17013d,_0x1b6f05,_0x52af8b=_0x16bdd7['ajaxSetup']({

},_0x452c8f),_0x39ad65=_0x52af8b['context']||_0x52af8b,_0x1e2889=_0x52af8b['context']&&(_0x39ad65['nodeType']||_0x39ad65['jquery'])?_0x16bdd7(_0x39ad65):_0x16bdd7['event'],_0x4dfa91=_0x16bdd7['Deferred'](),_0x2ce7d6=_0x16bdd7['Callbacks']('once\x20memory'),_0x30fc4b=_0x52af8b['statusCode']||{

},_0x289ad1={

},_0x3cb266={

},_0x39a8a8='canceled',_0x41ae98={
'readyState':0x0,'getResponseHeader':function(_0xb86b52){
var _0x148fe5;
if(_0x3ff317){
if(!_0x1fe949){
for(_0x1fe949={

};
_0x148fe5=_0x161f3f['exec'](_0x17e5b8);
)_0x1fe949[_0x148fe5[0x1]['toLowerCase']()]=_0x148fe5[0x2];

}_0x148fe5=_0x1fe949[_0xb86b52['toLowerCase']()];

}return null==_0x148fe5?null:_0x148fe5;

},'getAllResponseHeaders':function(){
return _0x3ff317?_0x17e5b8:null;

},'setRequestHeader':function(_0x50b580,_0xa63636){
return null==_0x3ff317&&(_0x50b580=_0x3cb266[_0x50b580['toLowerCase']()]=_0x3cb266[_0x50b580['toLowerCase']()]||_0x50b580,_0x289ad1[_0x50b580]=_0xa63636),this;

},'overrideMimeType':function(_0x4ccf54){
return null==_0x3ff317&&(_0x52af8b['mimeType']=_0x4ccf54),this;

},'statusCode':function(_0x57613c){
var _0x47de90;
if(_0x57613c){
if(_0x3ff317)_0x41ae98['always'](_0x57613c[_0x41ae98['status']]);
else{
for(_0x47de90 in _0x57613c)_0x30fc4b[_0x47de90]=[_0x30fc4b[_0x47de90],_0x57613c[_0x47de90]];

}
}return this;

},'abort':function(_0x3ef0d6){
return _0x3ef0d6=_0x3ef0d6||_0x39a8a8,(_0x2b8723&&_0x2b8723['abort'](_0x3ef0d6),_0x1fe15f(0x0,_0x3ef0d6),this);

}
};
if(_0x4dfa91['promise'](_0x41ae98),_0x52af8b['url']=((_0x54c29c||_0x52af8b['url']||_0x5e9017['href'])+'')['replace'](_0x2d5850,_0x5e9017['protocol']+'//'),_0x52af8b['type']=_0x452c8f['method']||_0x452c8f['type']||_0x52af8b['method']||_0x52af8b['type'],_0x52af8b['dataTypes']=(_0x52af8b['dataType']||'*')['toLowerCase']()['match'](_0x47ce2b)||[''],null==_0x52af8b['crossDomain']){
_0x290f07=_0x50be17['createElement']('a');
try{
_0x290f07['href']=_0x52af8b['url'],_0x290f07['href']=_0x290f07['href'],_0x52af8b['crossDomain']=_0x1aa21a['protocol']+'//'+_0x1aa21a['host']!=_0x290f07['protocol']+'//'+_0x290f07['host'];

}catch(_0x51534b){
_0x52af8b['crossDomain']=!0x0;

}
}if(_0x52af8b['data']&&_0x52af8b['processData']&&'string'!=typeof _0x52af8b['data']&&(_0x52af8b['data']=_0x16bdd7['param'](_0x52af8b['data'],_0x52af8b['traditional'])),_0x57b263(_0x47e91f,_0x52af8b,_0x452c8f,_0x41ae98),_0x3ff317)return _0x41ae98;
(_0x8438a5=_0x16bdd7['event']&&_0x52af8b['global'])&&0x0===_0x16bdd7['active']++&&_0x16bdd7['event']['trigger']('ajaxStart'),_0x52af8b['type']=_0x52af8b['type']['toUpperCase'](),_0x52af8b['hasContent']=!_0x4d124e['test'](_0x52af8b['type']),_0x98a175=_0x52af8b['url']['replace'](_0x36ec4f,''),_0x52af8b['hasContent']?_0x52af8b['data']&&_0x52af8b['processData']&&0x0===(_0x52af8b['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x52af8b['data']=_0x52af8b['data']['replace'](_0x33dc50,'+')):(_0x1b6f05=_0x52af8b['url']['slice'](_0x98a175['length']),_0x52af8b['data']&&(_0x98a175+=(_0x2f9f90['test'](_0x98a175)?'&':'?')+_0x52af8b['data'],delete _0x52af8b['data']),!0x1===_0x52af8b['cache']&&(_0x98a175=_0x98a175['replace'](_0x375362,'$1'),_0x1b6f05=(_0x2f9f90['test'](_0x98a175)?'&':'?')+'_='+_0x2d55ea++ +_0x1b6f05),_0x52af8b['url']=_0x98a175+_0x1b6f05),_0x52af8b['ifModified']&&(_0x16bdd7['lastModified'][_0x98a175]&&_0x41ae98['setRequestHeader']('If-Modified-Since',_0x16bdd7['lastModified'][_0x98a175]),_0x16bdd7['etag'][_0x98a175]&&_0x41ae98['setRequestHeader']('If-None-Match',_0x16bdd7['etag'][_0x98a175])),(_0x52af8b['data']&&_0x52af8b['hasContent']&&!0x1!==_0x52af8b['contentType']||_0x452c8f['contentType'])&&_0x41ae98['setRequestHeader']('Content-Type',_0x52af8b['contentType']),_0x41ae98['setRequestHeader']('Accept',_0x52af8b['dataTypes'][0x0]&&_0x52af8b['accepts'][_0x52af8b['dataTypes'][0x0]]?_0x52af8b['accepts'][_0x52af8b['dataTypes'][0x0]]+('*'!==_0x52af8b['dataTypes'][0x0]?',\x20'+_0x1c01a0+';
\x20q=0.01':''):_0x52af8b['accepts']['*']);
for(_0x17013d in _0x52af8b['headers'])_0x41ae98['setRequestHeader'](_0x17013d,_0x52af8b['headers'][_0x17013d]);
if(_0x52af8b['beforeSend']&&(!0x1===_0x52af8b['beforeSend']['call'](_0x39ad65,_0x41ae98,_0x52af8b)||_0x3ff317))return _0x41ae98['abort']();
if(_0x39a8a8='abort',_0x2ce7d6['add'](_0x52af8b['complete']),_0x41ae98['done'](_0x52af8b['success']),_0x41ae98['fail'](_0x52af8b['error']),_0x2b8723=_0x57b263(_0x47cadd,_0x52af8b,_0x452c8f,_0x41ae98)){
if(_0x41ae98['readyState']=0x1,_0x8438a5&&_0x1e2889['trigger']('ajaxSend',[_0x41ae98,_0x52af8b]),_0x3ff317)return _0x41ae98;
_0x52af8b['async']&&0x0<_0x52af8b['timeout']&&(_0x53c7c6=_0x11f7bc['setTimeout'](function(){
_0x41ae98['abort']('timeout');

},_0x52af8b['timeout']));
try{
_0x3ff317=!0x1,_0x2b8723['send'](_0x289ad1,_0x1fe15f);

}catch(_0x3473f4){
if(_0x3ff317)throw _0x3473f4;
_0x1fe15f(-0x1,_0x3473f4);

}
}else _0x1fe15f(-0x1,'No\x20Transport');
return _0x41ae98;

},'getJSON':function(_0x5af0e9,_0x171981,_0x40a456){
return _0x16bdd7['get'](_0x5af0e9,_0x171981,_0x40a456,'json');

},'getScript':function(_0x5ef19c,_0x4a09c3){
return _0x16bdd7['get'](_0x5ef19c,void 0x0,_0x4a09c3,'script');

}
}),_0x16bdd7['each'](['get','post'],function(_0x634efe,_0x4bb06d){
_0x16bdd7[_0x4bb06d]=function(_0x3de9e0,_0x2a24ca,_0xed9782,_0x32543d){
return _0x16bdd7['isFunction'](_0x2a24ca)&&(_0x32543d=_0x32543d||_0xed9782,_0xed9782=_0x2a24ca,_0x2a24ca=void 0x0),_0x16bdd7['ajax'](_0x16bdd7['extend']({
'url':_0x3de9e0,'type':_0x4bb06d,'dataType':_0x32543d,'data':_0x2a24ca,'success':_0xed9782
},_0x16bdd7['isPlainObject'](_0x3de9e0)&&_0x3de9e0));

};

}),_0x16bdd7['_evalUrl']=function(_0x1ff19a){
return _0x16bdd7['ajax']({
'url':_0x1ff19a,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x16bdd7['fn']['extend']({
'wrapAll':function(_0x41fc2c){
var _0x365482;
return this[0x0]&&(_0x16bdd7['isFunction'](_0x41fc2c)&&(_0x41fc2c=_0x41fc2c['call'](this[0x0])),_0x365482=_0x16bdd7(_0x41fc2c,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x365482['insertBefore'](this[0x0]),_0x365482['map'](function(){
for(var _0x1c5047=this;
_0x1c5047['firstElementChild'];
)_0x1c5047=_0x1c5047['firstElementChild'];
return _0x1c5047;

})['append'](this)),this;

},'wrapInner':function(_0x3709f6){
return _0x16bdd7['isFunction'](_0x3709f6)?this['each'](function(_0x2a8b35){
_0x16bdd7(this)['wrapInner'](_0x3709f6['call'](this,_0x2a8b35));

}):this['each'](function(){
var _0x59daa6=_0x16bdd7(this),_0x21c508=_0x59daa6['contents']();
_0x21c508['length']?_0x21c508['wrapAll'](_0x3709f6):_0x59daa6['append'](_0x3709f6);

});

},'wrap':function(_0x1ec739){
var _0x2b3cc7=_0x16bdd7['isFunction'](_0x1ec739);
return this['each'](function(_0x13c448){
_0x16bdd7(this)['wrapAll'](_0x2b3cc7?_0x1ec739['call'](this,_0x13c448):_0x1ec739);

});

},'unwrap':function(_0xa95479){
return this['parent'](_0xa95479)['not']('body')['each'](function(){
_0x16bdd7(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x16bdd7['expr']['pseudos']['hidden']=function(_0x15bf36){
return!_0x16bdd7['expr']['pseudos']['visible'](_0x15bf36);

},_0x16bdd7['expr']['pseudos']['visible']=function(_0x4429cf){
return!(!_0x4429cf['offsetWidth']&&!_0x4429cf['offsetHeight']&&!_0x4429cf['getClientRects']()['length']);

},_0x16bdd7['ajaxSettings']['xhr']=function(){
try{
return new _0x11f7bc['XMLHttpRequest']();

}catch(_0x192c85){

}
};
var _0x58fa88={
'0':0xc8,0x4c7:0xcc
},_0x5077a1=_0x16bdd7['ajaxSettings']['xhr']();
_0x3d0c6e['cors']=!!_0x5077a1&&'withCredentials'in _0x5077a1,_0x3d0c6e['ajax']=_0x5077a1=!!_0x5077a1,_0x16bdd7['ajaxTransport'](function(_0x24aa89){
var _0x206c23,_0x20caaa;
if(_0x3d0c6e['cors']||_0x5077a1&&!_0x24aa89['crossDomain'])return{
'send':function(_0x33d9fa,_0x230f55){
var _0x523101,_0x5b63db=_0x24aa89['xhr']();
if(_0x5b63db['open'](_0x24aa89['type'],_0x24aa89['url'],_0x24aa89['async'],_0x24aa89['username'],_0x24aa89['password']),_0x24aa89['xhrFields']){
for(_0x523101 in _0x24aa89['xhrFields'])_0x5b63db[_0x523101]=_0x24aa89['xhrFields'][_0x523101];

}_0x24aa89['mimeType']&&_0x5b63db['overrideMimeType']&&_0x5b63db['overrideMimeType'](_0x24aa89['mimeType']),_0x24aa89['crossDomain']||_0x33d9fa['X-Requested-With']||(_0x33d9fa['X-Requested-With']='XMLHttpRequest');
for(_0x523101 in _0x33d9fa)_0x5b63db['setRequestHeader'](_0x523101,_0x33d9fa[_0x523101]);
_0x206c23=function(_0x38917e){
return function(){
_0x206c23&&(_0x206c23=_0x20caaa=_0x5b63db['onload']=_0x5b63db['onerror']=_0x5b63db['onabort']=_0x5b63db['onreadystatechange']=null,'abort'===_0x38917e?_0x5b63db['abort']():'error'===_0x38917e?'number'!=typeof _0x5b63db['status']?_0x230f55(0x0,'error'):_0x230f55(_0x5b63db['status'],_0x5b63db['statusText']):_0x230f55(_0x58fa88[_0x5b63db['status']]||_0x5b63db['status'],_0x5b63db['statusText'],'text'!==(_0x5b63db['responseType']||'text')||'string'!=typeof _0x5b63db['responseText']?{
'binary':_0x5b63db['response']
}:{
'text':_0x5b63db['responseText']
},_0x5b63db['getAllResponseHeaders']()));

};

},_0x5b63db['onload']=_0x206c23(),_0x20caaa=_0x5b63db['onerror']=_0x206c23('error'),void 0x0!==_0x5b63db['onabort']?_0x5b63db['onabort']=_0x20caaa:_0x5b63db['onreadystatechange']=function(){
0x4===_0x5b63db['readyState']&&_0x11f7bc['setTimeout'](function(){
_0x206c23&&_0x20caaa();

});

},_0x206c23=_0x206c23('abort');
try{
_0x5b63db['send'](_0x24aa89['hasContent']&&_0x24aa89['data']||null);

}catch(_0x4c7e1f){
if(_0x206c23)throw _0x4c7e1f;

}
},'abort':function(){
_0x206c23&&_0x206c23();

}
};

}),_0x16bdd7['ajaxPrefilter'](function(_0x1730a9){
_0x1730a9['crossDomain']&&(_0x1730a9['contents']['script']=!0x1);

}),_0x16bdd7['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x15d7f8){
return _0x16bdd7['globalEval'](_0x15d7f8),_0x15d7f8;

}
}
}),_0x16bdd7['ajaxPrefilter']('script',function(_0x3823e4){
void 0x0===_0x3823e4['cache']&&(_0x3823e4['cache']=!0x1),_0x3823e4['crossDomain']&&(_0x3823e4['type']='GET');

}),_0x16bdd7['ajaxTransport']('script',function(_0x364c8f){
if(_0x364c8f['crossDomain']){
var _0x28ad10,_0x57e7d7;
return{
'send':function(_0x1d65bb,_0x1c6cbc){
_0x28ad10=_0x16bdd7('<script>')['prop']({
'charset':_0x364c8f['scriptCharset'],'src':_0x364c8f['url']
})['on']('load\x20error',_0x57e7d7=function(_0x22d26a){
_0x28ad10['remove'](),_0x57e7d7=null,_0x22d26a&&_0x1c6cbc('error'===_0x22d26a['type']?0x194:0xc8,_0x22d26a['type']);

}),_0x50be17['head']['appendChild'](_0x28ad10[0x0]);

},'abort':function(){
_0x57e7d7&&_0x57e7d7();

}
};

}
});
var _0x190f19=[],_0x8c6801=/(=)\?(?=&|$)|\?\?/;
_0x16bdd7['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x2f6968=_0x190f19['pop']()||_0x16bdd7['expando']+'_'+_0x2d55ea++;
return this[_0x2f6968]=!0x0,_0x2f6968;

}
}),_0x16bdd7['ajaxPrefilter']('json\x20jsonp',function(_0x3336d3,_0x4a841c,_0x178123){
var _0x596df2,_0x2ac5e9,_0x5a1be8,_0x48d648=!0x1!==_0x3336d3['jsonp']&&(_0x8c6801['test'](_0x3336d3['url'])?'url':'string'==typeof _0x3336d3['data']&&0x0===(_0x3336d3['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x8c6801['test'](_0x3336d3['data'])&&'data');
if(_0x48d648||'jsonp'===_0x3336d3['dataTypes'][0x0])return _0x596df2=_0x3336d3['jsonpCallback']=_0x16bdd7['isFunction'](_0x3336d3['jsonpCallback'])?_0x3336d3['jsonpCallback']():_0x3336d3['jsonpCallback'],_0x48d648?_0x3336d3[_0x48d648]=_0x3336d3[_0x48d648]['replace'](_0x8c6801,'$1'+_0x596df2):!0x1!==_0x3336d3['jsonp']&&(_0x3336d3['url']+=(_0x2f9f90['test'](_0x3336d3['url'])?'&':'?')+_0x3336d3['jsonp']+'='+_0x596df2),_0x3336d3['converters']['script\x20json']=function(){
return _0x5a1be8||_0x16bdd7['error'](_0x596df2+'\x20was\x20not\x20called'),_0x5a1be8[0x0];

},_0x3336d3['dataTypes'][0x0]='json',_0x2ac5e9=_0x11f7bc[_0x596df2],_0x11f7bc[_0x596df2]=function(){
_0x5a1be8=arguments;

},_0x178123['always'](function(){
void 0x0===_0x2ac5e9?_0x16bdd7(_0x11f7bc)['removeProp'](_0x596df2):_0x11f7bc[_0x596df2]=_0x2ac5e9,_0x3336d3[_0x596df2]&&(_0x3336d3['jsonpCallback']=_0x4a841c['jsonpCallback'],_0x190f19['push'](_0x596df2)),_0x5a1be8&&_0x16bdd7['isFunction'](_0x2ac5e9)&&_0x2ac5e9(_0x5a1be8[0x0]),_0x5a1be8=_0x2ac5e9=void 0x0;

}),'script';

});
var _0x3b5253=_0x3d0c6e,_0x4a9d3a,_0xd8b0e4=_0x50be17['implementation']['createHTMLDocument']('')['body'];
_0x4a9d3a=(_0xd8b0e4['innerHTML']='<form></form><form></form>',0x2===_0xd8b0e4['childNodes']['length']),_0x3b5253['createHTMLDocument']=_0x4a9d3a,_0x16bdd7['parseHTML']=function(_0xae7e45,_0x5eea8a,_0x28f129){
if('string'!=typeof _0xae7e45)return[];
'boolean'==typeof _0x5eea8a&&(_0x28f129=_0x5eea8a,_0x5eea8a=!0x1);
var _0x268cce,_0x2f3f7d,_0x1bc7dd;
return _0x5eea8a||(_0x3d0c6e['createHTMLDocument']?(_0x5eea8a=_0x50be17['implementation']['createHTMLDocument'](''),_0x268cce=_0x5eea8a['createElement']('base'),_0x268cce['href']=_0x50be17['location']['href'],_0x5eea8a['head']['appendChild'](_0x268cce)):_0x5eea8a=_0x50be17),_0x2f3f7d=_0x571c23['exec'](_0xae7e45),_0x1bc7dd=!_0x28f129&&[],_0x2f3f7d?[_0x5eea8a['createElement'](_0x2f3f7d[0x1])]:(_0x2f3f7d=_0x4be1c7([_0xae7e45],_0x5eea8a,_0x1bc7dd),_0x1bc7dd&&_0x1bc7dd['length']&&_0x16bdd7(_0x1bc7dd)['remove'](),_0x16bdd7['merge']([],_0x2f3f7d['childNodes']));

},_0x16bdd7['fn']['load']=function(_0x3b7158,_0x35fa34,_0x721fc6){
var _0x2162d5,_0x1ebc59,_0x239c7b,_0x169b3e=this,_0x2428cf=_0x3b7158['indexOf']('\x20');
return-0x1<_0x2428cf&&(_0x2162d5=_0x5d6d5b(_0x3b7158['slice'](_0x2428cf)),_0x3b7158=_0x3b7158['slice'](0x0,_0x2428cf)),_0x16bdd7['isFunction'](_0x35fa34)?(_0x721fc6=_0x35fa34,_0x35fa34=void 0x0):_0x35fa34&&'object'==typeof _0x35fa34&&(_0x1ebc59='POST'),0x0<_0x169b3e['length']&&_0x16bdd7['ajax']({
'url':_0x3b7158,'type':_0x1ebc59||'GET','dataType':'html','data':_0x35fa34
})['done'](function(_0x18f84f){
_0x239c7b=arguments,_0x169b3e['html'](_0x2162d5?_0x16bdd7('<div>')['append'](_0x16bdd7['parseHTML'](_0x18f84f))['find'](_0x2162d5):_0x18f84f);

})['always'](_0x721fc6&&function(_0x31e1d1,_0x2b1110){
_0x169b3e['each'](function(){
_0x721fc6['apply'](this,_0x239c7b||[_0x31e1d1['responseText'],_0x2b1110,_0x31e1d1]);

});

}),this;

},_0x16bdd7['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x2bfae7,_0x8bda8c){
_0x16bdd7['fn'][_0x8bda8c]=function(_0x1a6978){
return this['on'](_0x8bda8c,_0x1a6978);

};

}),_0x16bdd7['expr']['pseudos']['animated']=function(_0x54672d){
return _0x16bdd7['grep'](_0x16bdd7['timers'],function(_0x1db1e9){
return _0x54672d===_0x1db1e9['elem'];

})['length'];

},_0x16bdd7['offset']={
'setOffset':function(_0x184ab2,_0xdc837e,_0x5469c7){
var _0x44557f,_0x387618,_0x438e14,_0x2652ec,_0x2b050f,_0x49f583,_0x32d0dc=_0x16bdd7['css'](_0x184ab2,'position'),_0x282029=_0x16bdd7(_0x184ab2),_0x181045={

};
'static'===_0x32d0dc&&(_0x184ab2['style']['position']='relative'),_0x2b050f=_0x282029['offset'](),_0x438e14=_0x16bdd7['css'](_0x184ab2,'top'),_0x49f583=_0x16bdd7['css'](_0x184ab2,'left'),('absolute'===_0x32d0dc||'fixed'===_0x32d0dc)&&-0x1<(_0x438e14+_0x49f583)['indexOf']('auto')?(_0x44557f=_0x282029['position'](),_0x2652ec=_0x44557f['top'],_0x387618=_0x44557f['left']):(_0x2652ec=parseFloat(_0x438e14)||0x0,_0x387618=parseFloat(_0x49f583)||0x0),_0x16bdd7['isFunction'](_0xdc837e)&&(_0xdc837e=_0xdc837e['call'](_0x184ab2,_0x5469c7,_0x16bdd7['extend']({

},_0x2b050f))),null!=_0xdc837e['top']&&(_0x181045['top']=_0xdc837e['top']-_0x2b050f['top']+_0x2652ec),null!=_0xdc837e['left']&&(_0x181045['left']=_0xdc837e['left']-_0x2b050f['left']+_0x387618),'using'in _0xdc837e?_0xdc837e['using']['call'](_0x184ab2,_0x181045):_0x282029['css'](_0x181045);

}
},_0x16bdd7['fn']['extend']({
'offset':function(_0x18e808){
if(arguments['length'])return void 0x0===_0x18e808?this:this['each'](function(_0xf6c6a){
_0x16bdd7['offset']['setOffset'](this,_0x18e808,_0xf6c6a);

});
var _0x44a3ea,_0x8184fc,_0x12780d,_0x1aeaf6,_0x1ea7dd=this[0x0];
if(_0x1ea7dd)return _0x1ea7dd['getClientRects']()['length']?(_0x12780d=_0x1ea7dd['getBoundingClientRect'](),_0x44a3ea=_0x1ea7dd['ownerDocument'],_0x8184fc=_0x44a3ea['documentElement'],_0x1aeaf6=_0x44a3ea['defaultView'],{
'top':_0x12780d['top']+_0x1aeaf6['pageYOffset']-_0x8184fc['clientTop'],'left':_0x12780d['left']+_0x1aeaf6['pageXOffset']-_0x8184fc['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x272edd,_0x2e25b8,_0x2139c1=this[0x0],_0x2d05cc={
'top':0x0,'left':0x0
};
return'fixed'===_0x16bdd7['css'](_0x2139c1,'position')?_0x2e25b8=_0x2139c1['getBoundingClientRect']():(_0x272edd=this['offsetParent'](),_0x2e25b8=this['offset'](),_0x3bfb87(_0x272edd[0x0],'html')||(_0x2d05cc=_0x272edd['offset']()),_0x2d05cc={
'top':_0x2d05cc['top']+_0x16bdd7['css'](_0x272edd[0x0],'borderTopWidth',!0x0),'left':_0x2d05cc['left']+_0x16bdd7['css'](_0x272edd[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x2e25b8['top']-_0x2d05cc['top']-_0x16bdd7['css'](_0x2139c1,'marginTop',!0x0),'left':_0x2e25b8['left']-_0x2d05cc['left']-_0x16bdd7['css'](_0x2139c1,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x4852de=this['offsetParent'];
_0x4852de&&'static'===_0x16bdd7['css'](_0x4852de,'position');
)_0x4852de=_0x4852de['offsetParent'];
return _0x4852de||_0x1cedde;

});

}
}),_0x16bdd7['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x52d208,_0x59d6bb){
var _0x28104c='pageYOffset'===_0x59d6bb;
_0x16bdd7['fn'][_0x52d208]=function(_0x2c1139){
return _0x54757e(this,function(_0x570ca0,_0x336817,_0x4ce8d6){
var _0x1420ef;
return _0x16bdd7['isWindow'](_0x570ca0)?_0x1420ef=_0x570ca0:0x9===_0x570ca0['nodeType']&&(_0x1420ef=_0x570ca0['defaultView']),void 0x0===_0x4ce8d6?_0x1420ef?_0x1420ef[_0x59d6bb]:_0x570ca0[_0x336817]:void(_0x1420ef?_0x1420ef['scrollTo'](_0x28104c?_0x1420ef['pageXOffset']:_0x4ce8d6,_0x28104c?_0x4ce8d6:_0x1420ef['pageYOffset']):_0x570ca0[_0x336817]=_0x4ce8d6);

},_0x52d208,_0x2c1139,arguments['length']);

};

}),_0x16bdd7['each'](['top','left'],function(_0x423bac,_0x40d9e1){
_0x16bdd7['cssHooks'][_0x40d9e1]=_0x39d261(_0x3d0c6e['pixelPosition'],function(_0x2c29ae,_0x4fbab5){
if(_0x4fbab5)return _0x4fbab5=_0x4244f9(_0x2c29ae,_0x40d9e1),_0x43cd67['test'](_0x4fbab5)?_0x16bdd7(_0x2c29ae)['position']()[_0x40d9e1]+'px':_0x4fbab5;

});

}),_0x16bdd7['each']({
'Height':'height','Width':'width'
},function(_0x2ddf49,_0xfbf14a){
_0x16bdd7['each']({
'padding':'inner'+_0x2ddf49,'content':_0xfbf14a,'':'outer'+_0x2ddf49
},function(_0x43d14c,_0x5c3ddb){
_0x16bdd7['fn'][_0x5c3ddb]=function(_0x490ecc,_0x4cc3aa){
var _0x4a2169=arguments['length']&&(_0x43d14c||'boolean'!=typeof _0x490ecc),_0x53f71e=_0x43d14c||(!0x0===_0x490ecc||!0x0===_0x4cc3aa?'margin':'border');
return _0x54757e(this,function(_0x1cb5f9,_0x46e9a2,_0x4b902a){
var _0x20ea4a;
return _0x16bdd7['isWindow'](_0x1cb5f9)?0x0===_0x5c3ddb['indexOf']('outer')?_0x1cb5f9['inner'+_0x2ddf49]:_0x1cb5f9['document']['documentElement']['client'+_0x2ddf49]:0x9===_0x1cb5f9['nodeType']?(_0x20ea4a=_0x1cb5f9['documentElement'],Math['max'](_0x1cb5f9['body']['scroll'+_0x2ddf49],_0x20ea4a['scroll'+_0x2ddf49],_0x1cb5f9['body']['offset'+_0x2ddf49],_0x20ea4a['offset'+_0x2ddf49],_0x20ea4a['client'+_0x2ddf49])):void 0x0===_0x4b902a?_0x16bdd7['css'](_0x1cb5f9,_0x46e9a2,_0x53f71e):_0x16bdd7['style'](_0x1cb5f9,_0x46e9a2,_0x4b902a,_0x53f71e);

},_0xfbf14a,_0x4a2169?_0x490ecc:void 0x0,_0x4a2169);

};

});

}),_0x16bdd7['fn']['extend']({
'bind':function(_0xfeacd4,_0x1b176b,_0x2b531c){
return this['on'](_0xfeacd4,null,_0x1b176b,_0x2b531c);

},'unbind':function(_0xd30114,_0x5dc2a5){
return this['off'](_0xd30114,null,_0x5dc2a5);

},'delegate':function(_0x43462,_0x587c37,_0x4a9641,_0x4b40a1){
return this['on'](_0x587c37,_0x43462,_0x4a9641,_0x4b40a1);

},'undelegate':function(_0x434e95,_0x3d5a45,_0x50c058){
return 0x1===arguments['length']?this['off'](_0x434e95,'**'):this['off'](_0x3d5a45,_0x434e95||'**',_0x50c058);

}
}),_0x16bdd7['holdReady']=function(_0x1a03a2){
_0x1a03a2?_0x16bdd7['readyWait']++:_0x16bdd7['ready'](!0x0);

},_0x16bdd7['isArray']=Array['isArray'],_0x16bdd7['parseJSON']=JSON['parse'],_0x16bdd7['nodeName']=_0x3bfb87,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x16bdd7;

});
var _0xccd6de=_0x11f7bc['jQuery'],_0x542cd2=_0x11f7bc['$'];
return _0x16bdd7['noConflict']=function(_0x44c678){
return _0x11f7bc['$']===_0x16bdd7&&(_0x11f7bc['$']=_0x542cd2),_0x44c678&&_0x11f7bc['jQuery']===_0x16bdd7&&(_0x11f7bc['jQuery']=_0xccd6de),_0x16bdd7;

},_0x43aef0||(_0x11f7bc['jQuery']=_0x11f7bc['$']=_0x16bdd7),_0x16bdd7;

});
function getInternetExplorerVersion(){
var _0x53ac19=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x53ac19=parseFloat(RegExp['$1'])),_0x53ac19;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x3fd523){
for(var _0x14f023=window['location']['search']['substring'](0x1)['split']('&'),_0x2bd9a2=0x0;
_0x2bd9a2<_0x14f023['length'];
_0x2bd9a2++){
var _0x30e568=_0x14f023[_0x2bd9a2]['match'](/([^=]+?)=(.+)/);
if(_0x30e568&&decodeURIComponent(_0x30e568[0x1])==_0x3fd523)return decodeURIComponent(_0x30e568[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x125c29,_0x302196){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x302196||null,this['settings']={

};
for(var _0x218fe3 in this['defaults'])this['settings'][_0x218fe3]=this['defaults'][_0x218fe3];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x125c29)){
for(var _0x5608cd in _0x125c29)this['settings'][_0x5608cd]=_0x125c29[_0x5608cd];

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
var _0x3b3adf=this,_0x5a0d41=this['settings'],_0x19e237={

},_0x5c4e40;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x19e237=jukebox['Manager']['features']);
if(!0x0===_0x19e237['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x5d5664=function(_0x533271){
_0x3b3adf['__addToManager'](_0x533271);

};
this['context']['addEventListener']('canplaythrough',_0x5d5664,!0x0),window['setTimeout'](function(){
_0x3b3adf['context']['removeEventListener']('canplaythrough',_0x5d5664,!0x0),_0x5d5664('timeout');

},_0x5a0d41['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x5c4e40 in this['HTML5API'])this[_0x5c4e40]=this['HTML5API'][_0x5c4e40];
0x1<_0x19e237['channels']?!0x0===_0x5a0d41['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x5a0d41['spritemap'][_0x5a0d41['autoplay']]&&this['play'](_0x5a0d41['autoplay']):0x1===_0x19e237['channels']&&void 0x0!==_0x5a0d41['spritemap'][_0x5a0d41['autoplay']]&&(this['backgroundMusic']=_0x5a0d41['spritemap'][_0x5a0d41['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x5a0d41['autoplay'])),0x1==_0x19e237['channels']&&!0x0!==_0x5a0d41['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x3b3adf['isPlaying']&&(_0x3b3adf['pause'](),_0x3b3adf['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x3b3adf['__wasAutoPaused']&&(_0x3b3adf['resume'](),delete _0x3b3adf['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x19e237['flashaudio']){
for(_0x5c4e40 in this['FLASHAPI'])this[_0x5c4e40]=this['FLASHAPI'][_0x5c4e40];
_0x19e237=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x5a0d41['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x19e237),!0x0===_0x5a0d41['autoplay']?this['play'](0x0):_0x5a0d41['spritemap'][_0x5a0d41['autoplay']]&&this['play'](_0x5a0d41['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x191780){
var _0x1f12bc,_0x57af47=this['settings']['flashMediaElement'],_0x5d09b4,_0xc5db51={
'flashvars':_0x191780['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x1f12bc=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x1f12bc);
var _0x22bbaf=document['createElement']('object');
_0x22bbaf['id']='jukebox-flashstream-'+this['id'],_0x22bbaf['setAttribute']('type','application/x-shockwave-flash'),_0x22bbaf['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x22bbaf['setAttribute']('width','0'),_0x22bbaf['setAttribute']('height','0'),_0xc5db51['movie']=_0x57af47+'?x='+(Date['now']?Date['now']():+new Date()),_0xc5db51['flashvars']=_0x191780['join']('&amp;
');
for(_0x5d09b4 in _0xc5db51)_0x191780=document['createElement']('param'),_0x191780['setAttribute']('name',_0x5d09b4),_0x191780['setAttribute']('value',_0xc5db51[_0x5d09b4]),_0x22bbaf['appendChild'](_0x191780);
_0x1f12bc['outerHTML']=_0x22bbaf['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x1f12bc=document['createElement']('embed'),_0x1f12bc['id']='jukebox-flashstream-'+this['id'],_0x1f12bc['setAttribute']('type','application/x-shockwave-flash'),_0x1f12bc['setAttribute']('width','100'),_0x1f12bc['setAttribute']('height','100'),_0xc5db51['play']=!0x1,_0xc5db51['loop']=!0x1,_0xc5db51['src']=_0x57af47+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x5d09b4 in _0xc5db51)_0x1f12bc['setAttribute'](_0x5d09b4,_0xc5db51[_0x5d09b4]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x1f12bc),this['context']=_0x1f12bc;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x29acee=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x29acee,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x29acee-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x28b29e,_0x20210e){
if(null!==this['isPlaying']&&!0x0!==_0x20210e)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x28b29e,this['id']);
else{
var _0x517fdb=this['settings']['spritemap'],_0x46b7f1;
if(void 0x0!==_0x517fdb[_0x28b29e])_0x46b7f1=_0x517fdb[_0x28b29e]['start'];
else{
if('number'===typeof _0x28b29e){
_0x46b7f1=_0x28b29e;
for(var _0x228341 in _0x517fdb)if(_0x46b7f1>=_0x517fdb[_0x228341]['start']&&_0x46b7f1<=_0x517fdb[_0x228341]['end']){
_0x28b29e=_0x228341;
break;

}
}
}void 0x0!==_0x46b7f1&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x517fdb[_0x28b29e])&&(this['isPlaying']=this['settings']['spritemap'][_0x28b29e],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x46b7f1));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x270b68){
_0x270b68='number'===typeof _0x270b68?_0x270b68:this['__lastPosition'];
if(null!==_0x270b68)return this['play'](_0x270b68),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x144cb9){
return this['context']['volume']=_0x144cb9,0.0001>Math['abs'](this['context']['volume']-_0x144cb9)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x571e03){
try{
return this['context']['currentTime']=_0x571e03,!0x0;

}catch(_0x6a4e3d){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x42b123){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x42b123),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x42df85){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x42df85):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x3eeaed){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x4a2644 in this['defaults'])this['settings'][_0x4a2644]=this['defaults'][_0x4a2644];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x3eeaed)){
for(var _0x64aec2 in _0x3eeaed)this['settings'][_0x64aec2]=_0x3eeaed[_0x64aec2];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x431d12=window['Audio']&&new Audio();
if(_0x431d12&&_0x431d12['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x90ae=[{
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
}],_0x25a3da,_0x3ffbbb,_0x5b8d24=0x0,_0x2088a7=_0x90ae['length'];
_0x5b8d24<_0x2088a7;
_0x5b8d24++)if(_0x3ffbbb=_0x90ae[_0x5b8d24]['e'],_0x90ae[_0x5b8d24]['m']['length']&&'object'===typeof _0x90ae[_0x5b8d24]['m']){
for(var _0x47b3a9=0x0,_0xe931e5=_0x90ae[_0x5b8d24]['m']['length'];
_0x47b3a9<_0xe931e5;
_0x47b3a9++)if(_0x25a3da=_0x90ae[_0x5b8d24]['m'][_0x47b3a9],''!==_0x431d12['canPlayType'](_0x25a3da)){
this['codecs'][_0x3ffbbb]=_0x25a3da;
break;

}else this['codecs'][_0x3ffbbb]||(this['codecs'][_0x3ffbbb]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x431d12['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x431d12['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x75406c){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x3e40ad){
return this['__players']&&void 0x0!==this['__players'][_0x3e40ad]?this['__players'][_0x3e40ad]:null;

},'__getClone':function(_0x7b6d70,_0x81762e){
for(var _0x10b384 in this['__clones']){
var _0x545437=this['__clones'][_0x10b384];
if(null===_0x545437['isPlaying']&&_0x545437['origin']===_0x7b6d70)return _0x545437;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x81762e)){
_0x10b384={

};
for(var _0x293819 in _0x81762e)_0x10b384[_0x293819]=_0x81762e[_0x293819];
return _0x10b384['autoplay']=!0x1,_0x293819=new jukebox['Player'](_0x10b384,_0x7b6d70),_0x293819['isClone']=!0x0,_0x293819['wasReady']=!0x1,this['__clones'][_0x293819['id']]=_0x293819;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0xc2065a=this['__queue'][0x0],_0x2cb791=this['__getPlayerById'](_0xc2065a['origin']);
if(null!==_0x2cb791){
var _0x2645b6=this['__getClone'](_0xc2065a['origin'],_0x2cb791['settings']);
null!==_0x2645b6&&(!0x0===this['features']['volume']&&(_0x2cb791=this['__players'][_0xc2065a['origin']])&&_0x2645b6['setVolume'](_0x2cb791['getVolume']()),this['add'](_0x2645b6),_0x2645b6['play'](_0xc2065a['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x2645b6 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0xc2065a=this['__queue'][0x0],_0x2cb791=this['__getPlayerById'](_0xc2065a['origin']),null!==_0x2cb791&&_0x2cb791['play'](_0xc2065a['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0xc2065a=this['__players'][_0x2645b6],_0x2cb791=_0xc2065a['getCurrentTime']()||0x0,_0xc2065a['isPlaying']&&!0x1===_0xc2065a['wasReady']?_0xc2065a['wasReady']=_0xc2065a['setCurrentTime'](_0xc2065a['isPlaying']['start']):_0xc2065a['isPlaying']&&!0x0===_0xc2065a['wasReady']?_0x2cb791>_0xc2065a['isPlaying']['end']&&(!0x0===_0xc2065a['isPlaying']['loop']?_0xc2065a['play'](_0xc2065a['isPlaying']['start'],!0x0):_0xc2065a['stop']()):_0xc2065a['isClone']&&null===_0xc2065a['isPlaying']?this['remove'](_0xc2065a):void 0x0!==_0xc2065a['backgroundMusic']&&null===_0xc2065a['isPlaying']&&_0x2cb791>_0xc2065a['backgroundMusic']['end']&&_0xc2065a['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x19cf0f){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x19cf0f)&&(_0x19cf0f=[_0x19cf0f]);
for(var _0x392c4a=0x0,_0x427f22=_0x19cf0f['length'];
_0x392c4a<_0x427f22;
_0x392c4a++){
var _0x3e867d=_0x19cf0f[_0x392c4a],_0x1fb6d8=_0x3e867d['match'](/\.([^\.]*)$/)[0x1];
if(_0x1fb6d8&&this['codecs'][_0x1fb6d8])return _0x3e867d;

}return null;

},'add':function(_0x12f981){
return _0x12f981 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x12f981['id']]?(this['__playersLength']++,this['__players'][_0x12f981['id']]=_0x12f981,!0x0):!0x1;

},'remove':function(_0x1602e3){
return _0x1602e3 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x1602e3['id']]?(this['__playersLength']--,delete this['__players'][_0x1602e3['id']],!0x0):!0x1;

},'addToQueue':function(_0xcdbf00,_0x2356ce){
return('string'===typeof _0xcdbf00||'number'===typeof _0xcdbf00)&&void 0x0!==this['__players'][_0x2356ce]?(this['__queue']['push']({
'pointer':_0xcdbf00,'origin':_0x2356ce
}),!0x0):!0x1;

}
},(function(){
var _0x5da4be=function(){
this['init']();

};
_0x5da4be['prototype']={
'init':function(){
var _0x2c72f6=this||_0x55f9b3;
return _0x2c72f6['_counter']=0x3e8,_0x2c72f6['_html5AudioPool']=[],_0x2c72f6['html5PoolSize']=0xa,_0x2c72f6['_codecs']={

},_0x2c72f6['_howls']=[],_0x2c72f6['_muted']=!0x1,_0x2c72f6['_volume']=0x1,_0x2c72f6['_canPlayEvent']='canplaythrough',_0x2c72f6['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x2c72f6['masterGain']=null,_0x2c72f6['noAudio']=!0x1,_0x2c72f6['usingWebAudio']=!0x0,_0x2c72f6['autoSuspend']=!0x1,_0x2c72f6['ctx']=null,_0x2c72f6['autoUnlock']=!0x0,_0x2c72f6['_setup'](),_0x2c72f6;

},'volume':function(_0x1ffdc6){
var _0x5b13f3=this||_0x55f9b3;
_0x1ffdc6=parseFloat(_0x1ffdc6),_0x5b13f3['ctx']||_0x3504b9();
if('undefined'!==typeof _0x1ffdc6&&0x0<=_0x1ffdc6&&0x1>=_0x1ffdc6){
_0x5b13f3['_volume']=_0x1ffdc6;
if(_0x5b13f3['_muted'])return _0x5b13f3;
_0x5b13f3['usingWebAudio']&&_0x5b13f3['masterGain']['gain']['setValueAtTime'](_0x1ffdc6,_0x55f9b3['ctx']['currentTime']);
for(var _0x8bc1e3=0x0;
_0x8bc1e3<_0x5b13f3['_howls']['length'];
_0x8bc1e3++)if(!_0x5b13f3['_howls'][_0x8bc1e3]['_webAudio'])for(var _0x1615ed=_0x5b13f3['_howls'][_0x8bc1e3]['_getSoundIds'](),_0x264526=0x0;
_0x264526<_0x1615ed['length'];
_0x264526++){
var _0x123524=_0x5b13f3['_howls'][_0x8bc1e3]['_soundById'](_0x1615ed[_0x264526]);
_0x123524&&_0x123524['_node']&&(_0x123524['_node']['volume']=_0x123524['_volume']*_0x1ffdc6);

}return _0x5b13f3;

}return _0x5b13f3['_volume'];

},'mute':function(_0xec0614){
var _0x16c71e=this||_0x55f9b3;
_0x16c71e['ctx']||_0x3504b9(),_0x16c71e['_muted']=_0xec0614,_0x16c71e['usingWebAudio']&&_0x16c71e['masterGain']['gain']['setValueAtTime'](_0xec0614?0x0:_0x16c71e['_volume'],_0x55f9b3['ctx']['currentTime']);
for(var _0x1cf908=0x0;
_0x1cf908<_0x16c71e['_howls']['length'];
_0x1cf908++)if(!_0x16c71e['_howls'][_0x1cf908]['_webAudio'])for(var _0x548e51=_0x16c71e['_howls'][_0x1cf908]['_getSoundIds'](),_0x1ab295=0x0;
_0x1ab295<_0x548e51['length'];
_0x1ab295++){
var _0x1fb322=_0x16c71e['_howls'][_0x1cf908]['_soundById'](_0x548e51[_0x1ab295]);
_0x1fb322&&_0x1fb322['_node']&&(_0x1fb322['_node']['muted']=_0xec0614?!0x0:_0x1fb322['_muted']);

}return _0x16c71e;

},'stop':function(){
for(var _0x200c32=this||_0x55f9b3,_0x113205=0x0;
_0x113205<_0x200c32['_howls']['length'];
_0x113205++)_0x200c32['_howls'][_0x113205]['stop']();
return _0x200c32;

},'unload':function(){
for(var _0x2b3917=this||_0x55f9b3,_0x59dc99=_0x2b3917['_howls']['length']-0x1;
0x0<=_0x59dc99;
_0x59dc99--)_0x2b3917['_howls'][_0x59dc99]['unload']();
return _0x2b3917['usingWebAudio']&&_0x2b3917['ctx']&&'undefined'!==typeof _0x2b3917['ctx']['close']&&(_0x2b3917['ctx']['close'](),_0x2b3917['ctx']=null,_0x3504b9()),_0x2b3917;

},'codecs':function(_0x303720){
return(this||_0x55f9b3)['_codecs'][_0x303720['replace'](/^x-/,'')];

},'_setup':function(){
var _0x20edd6=this||_0x55f9b3;
_0x20edd6['state']=_0x20edd6['ctx']?_0x20edd6['ctx']['state']||'suspended':'suspended',_0x20edd6['_autoSuspend']();
if(!_0x20edd6['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x54a91d=new Audio();
'undefined'===typeof _0x54a91d['oncanplaythrough']&&(_0x20edd6['_canPlayEvent']='canplay');

}catch(_0x496985){
_0x20edd6['noAudio']=!0x0;

}else _0x20edd6['noAudio']=!0x0;

}try{
_0x54a91d=new Audio(),_0x54a91d['muted']&&(_0x20edd6['noAudio']=!0x0);

}catch(_0x3e4aa0){

}return _0x20edd6['noAudio']||_0x20edd6['_setupCodecs'](),_0x20edd6;

},'_setupCodecs':function(){
var _0x1ff809=this||_0x55f9b3,_0x329bf5=null;
try{
_0x329bf5='undefined'!==typeof Audio?new Audio():null;

}catch(_0x1611f3){
return _0x1ff809;

}if(!_0x329bf5||'function'!==typeof _0x329bf5['canPlayType'])return _0x1ff809;
var _0x328932=_0x329bf5['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x27d202=_0x1ff809['_navigator']&&_0x1ff809['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x27d202=_0x27d202&&0x21>parseInt(_0x27d202[0x0]['split']('/')[0x1],0xa);
return _0x1ff809['_codecs']={
'mp3':!(_0x27d202||!_0x328932&&!_0x329bf5['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x328932,'opus':!!_0x329bf5['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x329bf5['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x329bf5['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x329bf5['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x329bf5['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x329bf5['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x329bf5['canPlayType']('audio/x-m4a;
')||_0x329bf5['canPlayType']('audio/m4a;
')||_0x329bf5['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x329bf5['canPlayType']('audio/x-m4b;
')||_0x329bf5['canPlayType']('audio/m4b;
')||_0x329bf5['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x329bf5['canPlayType']('audio/x-mp4;
')||_0x329bf5['canPlayType']('audio/mp4;
')||_0x329bf5['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x329bf5['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x329bf5['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x329bf5['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x329bf5['canPlayType']('audio/x-flac;
')||_0x329bf5['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x1ff809;

},'_unlockAudio':function(){
var _0x2a9e97=this||_0x55f9b3;
if(!_0x2a9e97['_audioUnlocked']&&_0x2a9e97['ctx']){
_0x2a9e97['_audioUnlocked']=!0x1,_0x2a9e97['autoUnlock']=!0x1,!_0x2a9e97['_mobileUnloaded']&&0xac44!==_0x2a9e97['ctx']['sampleRate']&&(_0x2a9e97['_mobileUnloaded']=!0x0,_0x2a9e97['unload']()),_0x2a9e97['_scratchBuffer']=_0x2a9e97['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x1c6e44=function(){
for(;
_0x2a9e97['_html5AudioPool']['length']<_0x2a9e97['html5PoolSize'];
)try{
var _0x3adf53=new Audio();
_0x3adf53['_unlocked']=!0x0,_0x2a9e97['_releaseHtml5Audio'](_0x3adf53);

}catch(_0xc97886){
_0x2a9e97['noAudio']=!0x0;
break;

}for(_0x3adf53=0x0;
_0x3adf53<_0x2a9e97['_howls']['length'];
_0x3adf53++)if(!_0x2a9e97['_howls'][_0x3adf53]['_webAudio'])for(var _0x333054=_0x2a9e97['_howls'][_0x3adf53]['_getSoundIds'](),_0x41b797=0x0;
_0x41b797<_0x333054['length'];
_0x41b797++){
var _0x2f472b=_0x2a9e97['_howls'][_0x3adf53]['_soundById'](_0x333054[_0x41b797]);
_0x2f472b&&_0x2f472b['_node']&&!_0x2f472b['_node']['_unlocked']&&(_0x2f472b['_node']['_unlocked']=!0x0,_0x2f472b['_node']['load']());

}_0x2a9e97['_autoResume']();
var _0x573a6d=_0x2a9e97['ctx']['createBufferSource']();
_0x573a6d['buffer']=_0x2a9e97['_scratchBuffer'],_0x573a6d['connect'](_0x2a9e97['ctx']['destination']),'undefined'===typeof _0x573a6d['start']?_0x573a6d['noteOn'](0x0):_0x573a6d['start'](0x0),'function'===typeof _0x2a9e97['ctx']['resume']&&_0x2a9e97['ctx']['resume'](),_0x573a6d['onended']=function(){
_0x573a6d['disconnect'](0x0),_0x2a9e97['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x1c6e44,!0x0),document['removeEventListener']('touchend',_0x1c6e44,!0x0),document['removeEventListener']('click',_0x1c6e44,!0x0);
for(var _0xcc997b=0x0;
_0xcc997b<_0x2a9e97['_howls']['length'];
_0xcc997b++)_0x2a9e97['_howls'][_0xcc997b]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x1c6e44,!0x0),document['addEventListener']('touchend',_0x1c6e44,!0x0),document['addEventListener']('click',_0x1c6e44,!0x0),_0x2a9e97;

}
},'_obtainHtml5Audio':function(){
var _0x141daf=this||_0x55f9b3;
if(_0x141daf['_html5AudioPool']['length'])return _0x141daf['_html5AudioPool']['pop']();
return(_0x141daf=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x141daf instanceof Promise||'function'===typeof _0x141daf['then'])&&_0x141daf['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x368606){
var _0x48dc55=this||_0x55f9b3;
return _0x368606['_unlocked']&&_0x48dc55['_html5AudioPool']['push'](_0x368606),_0x48dc55;

},'_autoSuspend':function(){
var _0x40ad8b=this;
if(_0x40ad8b['autoSuspend']&&_0x40ad8b['ctx']&&'undefined'!==typeof _0x40ad8b['ctx']['suspend']&&_0x55f9b3['usingWebAudio']){
for(var _0x2dcc37=0x0;
_0x2dcc37<_0x40ad8b['_howls']['length'];
_0x2dcc37++)if(_0x40ad8b['_howls'][_0x2dcc37]['_webAudio']){
for(var _0xc79cd7=0x0;
_0xc79cd7<_0x40ad8b['_howls'][_0x2dcc37]['_sounds']['length'];
_0xc79cd7++)if(!_0x40ad8b['_howls'][_0x2dcc37]['_sounds'][_0xc79cd7]['_paused'])return _0x40ad8b;

}return _0x40ad8b['_suspendTimer']&&clearTimeout(_0x40ad8b['_suspendTimer']),_0x40ad8b['_suspendTimer']=setTimeout(function(){
if(_0x40ad8b['autoSuspend']){
_0x40ad8b['_suspendTimer']=null,_0x40ad8b['state']='suspending';
var _0x1e8938=function(){
_0x40ad8b['state']='suspended',_0x40ad8b['_resumeAfterSuspend']&&(delete _0x40ad8b['_resumeAfterSuspend'],_0x40ad8b['_autoResume']());

};
_0x40ad8b['ctx']['suspend']()['then'](_0x1e8938,_0x1e8938);

}
},0x7530),_0x40ad8b;

}
},'_autoResume':function(){
var _0x255114=this;
if(_0x255114['ctx']&&'undefined'!==typeof _0x255114['ctx']['resume']&&_0x55f9b3['usingWebAudio'])return'running'===_0x255114['state']&&'interrupted'!==_0x255114['ctx']['state']&&_0x255114['_suspendTimer']?(clearTimeout(_0x255114['_suspendTimer']),_0x255114['_suspendTimer']=null):'suspended'===_0x255114['state']||'running'===_0x255114['state']&&'interrupted'===_0x255114['ctx']['state']?(_0x255114['ctx']['resume']()['then'](function(){
_0x255114['state']='running';
for(var _0x31257d=0x0;
_0x31257d<_0x255114['_howls']['length'];
_0x31257d++)_0x255114['_howls'][_0x31257d]['_emit']('resume');

}),_0x255114['_suspendTimer']&&(clearTimeout(_0x255114['_suspendTimer']),_0x255114['_suspendTimer']=null)):'suspending'===_0x255114['state']&&(_0x255114['_resumeAfterSuspend']=!0x0),_0x255114;

}
};
var _0x55f9b3=new _0x5da4be(),_0x2d3933=function(_0x355625){
!_0x355625['src']||0x0===_0x355625['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x355625);

};
_0x2d3933['prototype']={
'init':function(_0x518d1b){
var _0x405cf7=this;
return _0x55f9b3['ctx']||_0x3504b9(),_0x405cf7['_autoplay']=_0x518d1b['autoplay']||!0x1,_0x405cf7['_format']='string'!==typeof _0x518d1b['format']?_0x518d1b['format']:[_0x518d1b['format']],_0x405cf7['_html5']=_0x518d1b['html5']||!0x1,_0x405cf7['_muted']=_0x518d1b['mute']||!0x1,_0x405cf7['_loop']=_0x518d1b['loop']||!0x1,_0x405cf7['_pool']=_0x518d1b['pool']||0x5,_0x405cf7['_preload']='boolean'===typeof _0x518d1b['preload']||'metadata'===_0x518d1b['preload']?_0x518d1b['preload']:!0x0,_0x405cf7['_rate']=_0x518d1b['rate']||0x1,_0x405cf7['_sprite']=_0x518d1b['sprite']||{

},_0x405cf7['_src']='string'!==typeof _0x518d1b['src']?_0x518d1b['src']:[_0x518d1b['src']],_0x405cf7['_volume']=void 0x0!==_0x518d1b['volume']?_0x518d1b['volume']:0x1,_0x405cf7['_xhr']={
'method':_0x518d1b['xhr']&&_0x518d1b['xhr']['method']?_0x518d1b['xhr']['method']:'GET','headers':_0x518d1b['xhr']&&_0x518d1b['xhr']['headers']?_0x518d1b['xhr']['headers']:null,'withCredentials':_0x518d1b['xhr']&&_0x518d1b['xhr']['withCredentials']?_0x518d1b['xhr']['withCredentials']:!0x1
},_0x405cf7['_duration']=0x0,_0x405cf7['_state']='unloaded',_0x405cf7['_sounds']=[],_0x405cf7['_endTimers']={

},_0x405cf7['_queue']=[],_0x405cf7['_playLock']=!0x1,_0x405cf7['_onend']=_0x518d1b['onend']?[{
'fn':_0x518d1b['onend']
}]:[],_0x405cf7['_onfade']=_0x518d1b['onfade']?[{
'fn':_0x518d1b['onfade']
}]:[],_0x405cf7['_onload']=_0x518d1b['onload']?[{
'fn':_0x518d1b['onload']
}]:[],_0x405cf7['_onloaderror']=_0x518d1b['onloaderror']?[{
'fn':_0x518d1b['onloaderror']
}]:[],_0x405cf7['_onplayerror']=_0x518d1b['onplayerror']?[{
'fn':_0x518d1b['onplayerror']
}]:[],_0x405cf7['_onpause']=_0x518d1b['onpause']?[{
'fn':_0x518d1b['onpause']
}]:[],_0x405cf7['_onplay']=_0x518d1b['onplay']?[{
'fn':_0x518d1b['onplay']
}]:[],_0x405cf7['_onstop']=_0x518d1b['onstop']?[{
'fn':_0x518d1b['onstop']
}]:[],_0x405cf7['_onmute']=_0x518d1b['onmute']?[{
'fn':_0x518d1b['onmute']
}]:[],_0x405cf7['_onvolume']=_0x518d1b['onvolume']?[{
'fn':_0x518d1b['onvolume']
}]:[],_0x405cf7['_onrate']=_0x518d1b['onrate']?[{
'fn':_0x518d1b['onrate']
}]:[],_0x405cf7['_onseek']=_0x518d1b['onseek']?[{
'fn':_0x518d1b['onseek']
}]:[],_0x405cf7['_onunlock']=_0x518d1b['onunlock']?[{
'fn':_0x518d1b['onunlock']
}]:[],_0x405cf7['_onresume']=[],_0x405cf7['_webAudio']=_0x55f9b3['usingWebAudio']&&!_0x405cf7['_html5'],'undefined'!==typeof _0x55f9b3['ctx']&&_0x55f9b3['ctx']&&_0x55f9b3['autoUnlock']&&_0x55f9b3['_unlockAudio'](),_0x55f9b3['_howls']['push'](_0x405cf7),_0x405cf7['_autoplay']&&_0x405cf7['_queue']['push']({
'event':'play','action':function(){
_0x405cf7['play']();

}
}),_0x405cf7['_preload']&&'none'!==_0x405cf7['_preload']&&_0x405cf7['load'](),_0x405cf7;

},'load':function(){
var _0x4741c0=null;
if(_0x55f9b3['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x5cb6f8=0x0;
_0x5cb6f8<this['_src']['length'];
_0x5cb6f8++){
var _0x271095,_0x4e4baa;
if(this['_format']&&this['_format'][_0x5cb6f8])_0x271095=this['_format'][_0x5cb6f8];
else{
_0x4e4baa=this['_src'][_0x5cb6f8];
if('string'!==typeof _0x4e4baa){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x271095=/^data:audio\/([^;
,]+);
/i['exec'](_0x4e4baa))||(_0x271095=/\.([^.]+)$/['exec'](_0x4e4baa['split']('?',0x1)[0x0])),_0x271095&&(_0x271095=_0x271095[0x1]['toLowerCase']());

}_0x271095||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x271095&&_0x55f9b3['codecs'](_0x271095)){
_0x4741c0=this['_src'][_0x5cb6f8];
break;

}
}if(_0x4741c0){
this['_src']=_0x4741c0,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x4741c0['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x22e3fb(this);
if(this['_webAudio']){
var _0x5bed32=this,_0x56c3cb=_0x5bed32['_src'];
if(_0x176295[_0x56c3cb])_0x5bed32['_duration']=_0x176295[_0x56c3cb]['duration'],_0x147676(_0x5bed32);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x56c3cb)){
_0x4741c0=atob(_0x56c3cb['split'](',')[0x1]),_0x5cb6f8=new Uint8Array(_0x4741c0['length']);
for(_0x271095=0x0;
_0x271095<_0x4741c0['length'];
++_0x271095)_0x5cb6f8[_0x271095]=_0x4741c0['charCodeAt'](_0x271095);
_0x3dbd05(_0x5cb6f8['buffer'],_0x5bed32);

}else{
var _0x2cd7ec=new XMLHttpRequest();
_0x2cd7ec['open'](_0x5bed32['_xhr']['method'],_0x56c3cb,!0x0),_0x2cd7ec['withCredentials']=_0x5bed32['_xhr']['withCredentials'],_0x2cd7ec['responseType']='arraybuffer',_0x5bed32['_xhr']['headers']&&Object['keys'](_0x5bed32['_xhr']['headers'])['forEach'](function(_0x5d5e28){
_0x2cd7ec['setRequestHeader'](_0x5d5e28,_0x5bed32['_xhr']['headers'][_0x5d5e28]);

}),_0x2cd7ec['onload']=function(){
var _0x3437b0=(_0x2cd7ec['status']+'')[0x0];
'0'!==_0x3437b0&&'2'!==_0x3437b0&&'3'!==_0x3437b0?_0x5bed32['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x2cd7ec['status']+'.'):_0x3dbd05(_0x2cd7ec['response'],_0x5bed32);

},_0x2cd7ec['onerror']=function(){
_0x5bed32['_webAudio']&&(_0x5bed32['_html5']=!0x0,_0x5bed32['_webAudio']=!0x1,_0x5bed32['_sounds']=[],delete _0x176295[_0x56c3cb],_0x5bed32['load']());

};
try{
_0x2cd7ec['send']();

}catch(_0x428539){
_0x2cd7ec['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x6333cb,_0x5e7df6){
var _0x58106e=this,_0x48a96a=null;
if('number'===typeof _0x6333cb)_0x48a96a=_0x6333cb,_0x6333cb=null;
else{
if('string'===typeof _0x6333cb&&'loaded'===_0x58106e['_state']&&!_0x58106e['_sprite'][_0x6333cb])return null;
if('undefined'===typeof _0x6333cb&&(_0x6333cb='__default',!_0x58106e['_playLock'])){
for(var _0x2cc478=0x0,_0x35e909=0x0;
_0x35e909<_0x58106e['_sounds']['length'];
_0x35e909++)_0x58106e['_sounds'][_0x35e909]['_paused']&&!_0x58106e['_sounds'][_0x35e909]['_ended']&&(_0x2cc478++,_0x48a96a=_0x58106e['_sounds'][_0x35e909]['_id']);
0x1===_0x2cc478?_0x6333cb=null:_0x48a96a=null;

}
}var _0x19f6fc=_0x48a96a?_0x58106e['_soundById'](_0x48a96a):_0x58106e['_inactiveSound']();
if(!_0x19f6fc)return null;
_0x48a96a&&!_0x6333cb&&(_0x6333cb=_0x19f6fc['_sprite']||'__default');
if('loaded'!==_0x58106e['_state']){
_0x19f6fc['_sprite']=_0x6333cb,_0x19f6fc['_ended']=!0x1;
var _0x5a016a=_0x19f6fc['_id'];
return _0x58106e['_queue']['push']({
'event':'play','action':function(){
_0x58106e['play'](_0x5a016a);

}
}),_0x5a016a;

}if(_0x48a96a&&!_0x19f6fc['_paused'])return _0x5e7df6||_0x58106e['_loadQueue']('play'),_0x19f6fc['_id'];
_0x58106e['_webAudio']&&_0x55f9b3['_autoResume']();
var _0x2f3e12=Math['max'](0x0,0x0<_0x19f6fc['_seek']?_0x19f6fc['_seek']:_0x58106e['_sprite'][_0x6333cb][0x0]/0x3e8),_0x3d62ca=Math['max'](0x0,(_0x58106e['_sprite'][_0x6333cb][0x0]+_0x58106e['_sprite'][_0x6333cb][0x1])/0x3e8-_0x2f3e12),_0x558098=0x3e8*_0x3d62ca/Math['abs'](_0x19f6fc['_rate']),_0x29099f=_0x58106e['_sprite'][_0x6333cb][0x0]/0x3e8,_0x476564=(_0x58106e['_sprite'][_0x6333cb][0x0]+_0x58106e['_sprite'][_0x6333cb][0x1])/0x3e8;
_0x19f6fc['_sprite']=_0x6333cb,_0x19f6fc['_ended']=!0x1;
var _0x1f198b=function(){
_0x19f6fc['_paused']=!0x1,_0x19f6fc['_seek']=_0x2f3e12,_0x19f6fc['_start']=_0x29099f,_0x19f6fc['_stop']=_0x476564,_0x19f6fc['_loop']=!(!_0x19f6fc['_loop']&&!_0x58106e['_sprite'][_0x6333cb][0x2]);

};
if(_0x2f3e12>=_0x476564)_0x58106e['_ended'](_0x19f6fc);
else{
var _0x3e209d=_0x19f6fc['_node'];
if(_0x58106e['_webAudio'])_0x48a96a=function(){
_0x58106e['_playLock']=!0x1,_0x1f198b(),_0x58106e['_refreshBuffer'](_0x19f6fc),_0x3e209d['gain']['setValueAtTime'](_0x19f6fc['_muted']||_0x58106e['_muted']?0x0:_0x19f6fc['_volume'],_0x55f9b3['ctx']['currentTime']),_0x19f6fc['_playStart']=_0x55f9b3['ctx']['currentTime'],'undefined'===typeof _0x3e209d['bufferSource']['start']?_0x19f6fc['_loop']?_0x3e209d['bufferSource']['noteGrainOn'](0x0,_0x2f3e12,0x15180):_0x3e209d['bufferSource']['noteGrainOn'](0x0,_0x2f3e12,_0x3d62ca):_0x19f6fc['_loop']?_0x3e209d['bufferSource']['start'](0x0,_0x2f3e12,0x15180):_0x3e209d['bufferSource']['start'](0x0,_0x2f3e12,_0x3d62ca),Infinity!==_0x558098&&(_0x58106e['_endTimers'][_0x19f6fc['_id']]=setTimeout(_0x58106e['_ended']['bind'](_0x58106e,_0x19f6fc),_0x558098)),_0x5e7df6||setTimeout(function(){
_0x58106e['_emit']('play',_0x19f6fc['_id']),_0x58106e['_loadQueue']();

},0x0);

},'running'===_0x55f9b3['state']&&'interrupted'!==_0x55f9b3['ctx']['state']?_0x48a96a():(_0x58106e['_playLock']=!0x0,_0x58106e['once']('resume',_0x48a96a),_0x58106e['_clearTimer'](_0x19f6fc['_id']));
else{
var _0x263683=function(){
_0x3e209d['currentTime']=_0x2f3e12,_0x3e209d['muted']=_0x19f6fc['_muted']||_0x58106e['_muted']||_0x55f9b3['_muted']||_0x3e209d['muted'],_0x3e209d['volume']=_0x19f6fc['_volume']*_0x55f9b3['volume'](),_0x3e209d['playbackRate']=_0x19f6fc['_rate'];
try{
var _0x3ecb9f=_0x3e209d['play']();
_0x3ecb9f&&'undefined'!==typeof Promise&&(_0x3ecb9f instanceof Promise||'function'===typeof _0x3ecb9f['then'])?(_0x58106e['_playLock']=!0x0,_0x1f198b(),_0x3ecb9f['then'](function(){
_0x58106e['_playLock']=!0x1,_0x3e209d['_unlocked']=!0x0,_0x5e7df6||(_0x58106e['_emit']('play',_0x19f6fc['_id']),_0x58106e['_loadQueue']());

})['catch'](function(){
_0x58106e['_playLock']=!0x1,_0x58106e['_emit']('playerror',_0x19f6fc['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x19f6fc['_ended']=!0x0,_0x19f6fc['_paused']=!0x0;

})):_0x5e7df6||(_0x58106e['_playLock']=!0x1,_0x1f198b(),_0x58106e['_emit']('play',_0x19f6fc['_id']),_0x58106e['_loadQueue']()),_0x3e209d['playbackRate']=_0x19f6fc['_rate'],_0x3e209d['paused']?_0x58106e['_emit']('playerror',_0x19f6fc['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x6333cb||_0x19f6fc['_loop']?_0x58106e['_endTimers'][_0x19f6fc['_id']]=setTimeout(_0x58106e['_ended']['bind'](_0x58106e,_0x19f6fc),_0x558098):(_0x58106e['_endTimers'][_0x19f6fc['_id']]=function(){
_0x58106e['_ended'](_0x19f6fc),_0x3e209d['removeEventListener']('ended',_0x58106e['_endTimers'][_0x19f6fc['_id']],!0x1);

},_0x3e209d['addEventListener']('ended',_0x58106e['_endTimers'][_0x19f6fc['_id']],!0x1));

}catch(_0x2b5643){
_0x58106e['_emit']('playerror',_0x19f6fc['_id'],_0x2b5643);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x3e209d['src']&&(_0x3e209d['src']=_0x58106e['_src'],_0x3e209d['load']()),_0x48a96a=window&&window['ejecta']||!_0x3e209d['readyState']&&_0x55f9b3['_navigator']['isCocoonJS'];
if(0x3<=_0x3e209d['readyState']||_0x48a96a)_0x263683();
else{
_0x58106e['_playLock']=!0x0;
var _0x3d428b=function(){
_0x263683(),_0x3e209d['removeEventListener'](_0x55f9b3['_canPlayEvent'],_0x3d428b,!0x1);

};
_0x3e209d['addEventListener'](_0x55f9b3['_canPlayEvent'],_0x3d428b,!0x1),_0x58106e['_clearTimer'](_0x19f6fc['_id']);

}
}return _0x19f6fc['_id'];

}
},'pause':function(_0x1a278b,_0x26751a){
var _0x2ae84f=this;
if('loaded'!==_0x2ae84f['_state']||_0x2ae84f['_playLock'])return _0x2ae84f['_queue']['push']({
'event':'pause','action':function(){
_0x2ae84f['pause'](_0x1a278b);

}
}),_0x2ae84f;
for(var _0x445bb3=_0x2ae84f['_getSoundIds'](_0x1a278b),_0x217b66=0x0;
_0x217b66<_0x445bb3['length'];
_0x217b66++){
_0x2ae84f['_clearTimer'](_0x445bb3[_0x217b66]);
var _0x1ebd1f=_0x2ae84f['_soundById'](_0x445bb3[_0x217b66]);
if(_0x1ebd1f&&!_0x1ebd1f['_paused']&&(_0x1ebd1f['_seek']=_0x2ae84f['seek'](_0x445bb3[_0x217b66]),_0x1ebd1f['_rateSeek']=0x0,_0x1ebd1f['_paused']=!0x0,_0x2ae84f['_stopFade'](_0x445bb3[_0x217b66]),_0x1ebd1f['_node'])){
if(_0x2ae84f['_webAudio']){
if(!_0x1ebd1f['_node']['bufferSource'])continue;
'undefined'===typeof _0x1ebd1f['_node']['bufferSource']['stop']?_0x1ebd1f['_node']['bufferSource']['noteOff'](0x0):_0x1ebd1f['_node']['bufferSource']['stop'](0x0),_0x2ae84f['_cleanBuffer'](_0x1ebd1f['_node']);

}else(!isNaN(_0x1ebd1f['_node']['duration'])||Infinity===_0x1ebd1f['_node']['duration'])&&_0x1ebd1f['_node']['pause']();

}_0x26751a||_0x2ae84f['_emit']('pause',_0x1ebd1f?_0x1ebd1f['_id']:null);

}return _0x2ae84f;

},'stop':function(_0x415872,_0x64d874){
var _0x5d18f7=this;
if('loaded'!==_0x5d18f7['_state']||_0x5d18f7['_playLock'])return _0x5d18f7['_queue']['push']({
'event':'stop','action':function(){
_0x5d18f7['stop'](_0x415872);

}
}),_0x5d18f7;
for(var _0x4181cc=_0x5d18f7['_getSoundIds'](_0x415872),_0x44db38=0x0;
_0x44db38<_0x4181cc['length'];
_0x44db38++){
_0x5d18f7['_clearTimer'](_0x4181cc[_0x44db38]);
var _0x54b04a=_0x5d18f7['_soundById'](_0x4181cc[_0x44db38]);
if(_0x54b04a){
_0x54b04a['_seek']=_0x54b04a['_start']||0x0,_0x54b04a['_rateSeek']=0x0,_0x54b04a['_paused']=!0x0,_0x54b04a['_ended']=!0x0,_0x5d18f7['_stopFade'](_0x4181cc[_0x44db38]);
if(_0x54b04a['_node']){
if(_0x5d18f7['_webAudio'])_0x54b04a['_node']['bufferSource']&&('undefined'===typeof _0x54b04a['_node']['bufferSource']['stop']?_0x54b04a['_node']['bufferSource']['noteOff'](0x0):_0x54b04a['_node']['bufferSource']['stop'](0x0),_0x5d18f7['_cleanBuffer'](_0x54b04a['_node']));
else{
if(!isNaN(_0x54b04a['_node']['duration'])||Infinity===_0x54b04a['_node']['duration'])_0x54b04a['_node']['currentTime']=_0x54b04a['_start']||0x0,_0x54b04a['_node']['pause'](),Infinity===_0x54b04a['_node']['duration']&&_0x5d18f7['_clearSound'](_0x54b04a['_node']);

}
}_0x64d874||_0x5d18f7['_emit']('stop',_0x54b04a['_id']);

}
}return _0x5d18f7;

},'mute':function(_0x5cc4fe,_0x180dba){
var _0x5c05aa=this;
if('loaded'!==_0x5c05aa['_state']||_0x5c05aa['_playLock'])return _0x5c05aa['_queue']['push']({
'event':'mute','action':function(){
_0x5c05aa['mute'](_0x5cc4fe,_0x180dba);

}
}),_0x5c05aa;
if('undefined'===typeof _0x180dba){
if('boolean'===typeof _0x5cc4fe)_0x5c05aa['_muted']=_0x5cc4fe;
else return _0x5c05aa['_muted'];

}for(var _0x957417=_0x5c05aa['_getSoundIds'](_0x180dba),_0x301562=0x0;
_0x301562<_0x957417['length'];
_0x301562++){
var _0x50722e=_0x5c05aa['_soundById'](_0x957417[_0x301562]);
_0x50722e&&(_0x50722e['_muted']=_0x5cc4fe,_0x50722e['_interval']&&_0x5c05aa['_stopFade'](_0x50722e['_id']),_0x5c05aa['_webAudio']&&_0x50722e['_node']?_0x50722e['_node']['gain']['setValueAtTime'](_0x5cc4fe?0x0:_0x50722e['_volume'],_0x55f9b3['ctx']['currentTime']):_0x50722e['_node']&&(_0x50722e['_node']['muted']=_0x55f9b3['_muted']?!0x0:_0x5cc4fe),_0x5c05aa['_emit']('mute',_0x50722e['_id']));

}return _0x5c05aa;

},'volume':function(){
var _0x153ce0=this,_0x5f5be9=arguments,_0x1bdbc2,_0x8116ae;
if(0x0===_0x5f5be9['length'])return _0x153ce0['_volume'];
0x1===_0x5f5be9['length']||0x2===_0x5f5be9['length']&&'undefined'===typeof _0x5f5be9[0x1]?0x0<=_0x153ce0['_getSoundIds']()['indexOf'](_0x5f5be9[0x0])?_0x8116ae=parseInt(_0x5f5be9[0x0],0xa):_0x1bdbc2=parseFloat(_0x5f5be9[0x0]):0x2<=_0x5f5be9['length']&&(_0x1bdbc2=parseFloat(_0x5f5be9[0x0]),_0x8116ae=parseInt(_0x5f5be9[0x1],0xa));
var _0x2a5e60;
if('undefined'!==typeof _0x1bdbc2&&0x0<=_0x1bdbc2&&0x1>=_0x1bdbc2){
if('loaded'!==_0x153ce0['_state']||_0x153ce0['_playLock'])return _0x153ce0['_queue']['push']({
'event':'volume','action':function(){
_0x153ce0['volume']['apply'](_0x153ce0,_0x5f5be9);

}
}),_0x153ce0;
'undefined'===typeof _0x8116ae&&(_0x153ce0['_volume']=_0x1bdbc2),_0x8116ae=_0x153ce0['_getSoundIds'](_0x8116ae);
for(var _0x58bd4f=0x0;
_0x58bd4f<_0x8116ae['length'];
_0x58bd4f++)if(_0x2a5e60=_0x153ce0['_soundById'](_0x8116ae[_0x58bd4f]))_0x2a5e60['_volume']=_0x1bdbc2,_0x5f5be9[0x2]||_0x153ce0['_stopFade'](_0x8116ae[_0x58bd4f]),_0x153ce0['_webAudio']&&_0x2a5e60['_node']&&!_0x2a5e60['_muted']?_0x2a5e60['_node']['gain']['setValueAtTime'](_0x1bdbc2,_0x55f9b3['ctx']['currentTime']):_0x2a5e60['_node']&&!_0x2a5e60['_muted']&&(_0x2a5e60['_node']['volume']=_0x1bdbc2*_0x55f9b3['volume']()),_0x153ce0['_emit']('volume',_0x2a5e60['_id']);

}else return(_0x2a5e60=_0x8116ae?_0x153ce0['_soundById'](_0x8116ae):_0x153ce0['_sounds'][0x0])?_0x2a5e60['_volume']:0x0;
return _0x153ce0;

},'fade':function(_0x53ce1b,_0x16b98c,_0x209fa8,_0xb19b06){
var _0x322567=this;
if('loaded'!==_0x322567['_state']||_0x322567['_playLock'])return _0x322567['_queue']['push']({
'event':'fade','action':function(){
_0x322567['fade'](_0x53ce1b,_0x16b98c,_0x209fa8,_0xb19b06);

}
}),_0x322567;
_0x53ce1b=Math['min'](Math['max'](0x0,parseFloat(_0x53ce1b)),0x1),_0x16b98c=Math['min'](Math['max'](0x0,parseFloat(_0x16b98c)),0x1),_0x209fa8=parseFloat(_0x209fa8),_0x322567['volume'](_0x53ce1b,_0xb19b06);
for(var _0x3fb075=_0x322567['_getSoundIds'](_0xb19b06),_0x130b4b=0x0;
_0x130b4b<_0x3fb075['length'];
_0x130b4b++){
var _0x1e11fb=_0x322567['_soundById'](_0x3fb075[_0x130b4b]);
if(_0x1e11fb){
_0xb19b06||_0x322567['_stopFade'](_0x3fb075[_0x130b4b]);
if(_0x322567['_webAudio']&&!_0x1e11fb['_muted']){
var _0x3fb504=_0x55f9b3['ctx']['currentTime'],_0x43bf88=_0x3fb504+_0x209fa8/0x3e8;
_0x1e11fb['_volume']=_0x53ce1b,_0x1e11fb['_node']['gain']['setValueAtTime'](_0x53ce1b,_0x3fb504),_0x1e11fb['_node']['gain']['linearRampToValueAtTime'](_0x16b98c,_0x43bf88);

}_0x322567['_startFadeInterval'](_0x1e11fb,_0x53ce1b,_0x16b98c,_0x209fa8,_0x3fb075[_0x130b4b],'undefined'===typeof _0xb19b06);

}
}return _0x322567;

},'_startFadeInterval':function(_0x14b4b8,_0xd6383e,_0x54cbe1,_0x568948,_0x12ce5a,_0x4384e3){
var _0x1d8caf=this,_0x2021ed=_0xd6383e,_0xf4f19d=_0x54cbe1-_0xd6383e;
_0x12ce5a=Math['abs'](_0xf4f19d/0.01),_0x12ce5a=Math['max'](0x4,0x0<_0x12ce5a?_0x568948/_0x12ce5a:_0x568948);
var _0x3a4ee1=Date['now']();
_0x14b4b8['_fadeTo']=_0x54cbe1,_0x14b4b8['_interval']=setInterval(function(){
var _0x567df7=(Date['now']()-_0x3a4ee1)/_0x568948;
_0x3a4ee1=Date['now'](),_0x2021ed+=_0xf4f19d*_0x567df7,_0x2021ed=0x0>_0xf4f19d?Math['max'](_0x54cbe1,_0x2021ed):Math['min'](_0x54cbe1,_0x2021ed),_0x2021ed=Math['round'](0x64*_0x2021ed)/0x64,_0x1d8caf['_webAudio']?_0x14b4b8['_volume']=_0x2021ed:_0x1d8caf['volume'](_0x2021ed,_0x14b4b8['_id'],!0x0),_0x4384e3&&(_0x1d8caf['_volume']=_0x2021ed);
if(_0x54cbe1<_0xd6383e&&_0x2021ed<=_0x54cbe1||_0x54cbe1>_0xd6383e&&_0x2021ed>=_0x54cbe1)clearInterval(_0x14b4b8['_interval']),_0x14b4b8['_interval']=null,_0x14b4b8['_fadeTo']=null,_0x1d8caf['volume'](_0x54cbe1,_0x14b4b8['_id']),_0x1d8caf['_emit']('fade',_0x14b4b8['_id']);

},_0x12ce5a);

},'_stopFade':function(_0x355cc0){
var _0x474ec8=this['_soundById'](_0x355cc0);
return _0x474ec8&&_0x474ec8['_interval']&&(this['_webAudio']&&_0x474ec8['_node']['gain']['cancelScheduledValues'](_0x55f9b3['ctx']['currentTime']),clearInterval(_0x474ec8['_interval']),_0x474ec8['_interval']=null,this['volume'](_0x474ec8['_fadeTo'],_0x355cc0),_0x474ec8['_fadeTo']=null,this['_emit']('fade',_0x355cc0)),this;

},'loop':function(){
var _0x3ba7e4=arguments,_0x58bd68,_0x23f64f;
if(0x0===_0x3ba7e4['length'])return this['_loop'];
if(0x1===_0x3ba7e4['length']){
if('boolean'===typeof _0x3ba7e4[0x0])this['_loop']=_0x58bd68=_0x3ba7e4[0x0];
else return(_0x3ba7e4=this['_soundById'](parseInt(_0x3ba7e4[0x0],0xa)))?_0x3ba7e4['_loop']:!0x1;

}else 0x2===_0x3ba7e4['length']&&(_0x58bd68=_0x3ba7e4[0x0],_0x23f64f=parseInt(_0x3ba7e4[0x1],0xa));
_0x23f64f=this['_getSoundIds'](_0x23f64f);
for(var _0x5227ab=0x0;
_0x5227ab<_0x23f64f['length'];
_0x5227ab++)if(_0x3ba7e4=this['_soundById'](_0x23f64f[_0x5227ab])){
if(_0x3ba7e4['_loop']=_0x58bd68,this['_webAudio']&&_0x3ba7e4['_node']&&_0x3ba7e4['_node']['bufferSource']&&(_0x3ba7e4['_node']['bufferSource']['loop']=_0x58bd68))_0x3ba7e4['_node']['bufferSource']['loopStart']=_0x3ba7e4['_start']||0x0,_0x3ba7e4['_node']['bufferSource']['loopEnd']=_0x3ba7e4['_stop'];

}return this;

},'rate':function(){
var _0xc00c96=this,_0x51cea0=arguments,_0xb5bd91,_0x5b856e;
0x0===_0x51cea0['length']?_0x5b856e=_0xc00c96['_sounds'][0x0]['_id']:0x1===_0x51cea0['length']?0x0<=_0xc00c96['_getSoundIds']()['indexOf'](_0x51cea0[0x0])?_0x5b856e=parseInt(_0x51cea0[0x0],0xa):_0xb5bd91=parseFloat(_0x51cea0[0x0]):0x2===_0x51cea0['length']&&(_0xb5bd91=parseFloat(_0x51cea0[0x0]),_0x5b856e=parseInt(_0x51cea0[0x1],0xa));
var _0x7436f1;
if('number'===typeof _0xb5bd91){
if('loaded'!==_0xc00c96['_state']||_0xc00c96['_playLock'])return _0xc00c96['_queue']['push']({
'event':'rate','action':function(){
_0xc00c96['rate']['apply'](_0xc00c96,_0x51cea0);

}
}),_0xc00c96;
'undefined'===typeof _0x5b856e&&(_0xc00c96['_rate']=_0xb5bd91),_0x5b856e=_0xc00c96['_getSoundIds'](_0x5b856e);
for(var _0x378b99=0x0;
_0x378b99<_0x5b856e['length'];
_0x378b99++)if(_0x7436f1=_0xc00c96['_soundById'](_0x5b856e[_0x378b99])){
_0xc00c96['playing'](_0x5b856e[_0x378b99])&&(_0x7436f1['_rateSeek']=_0xc00c96['seek'](_0x5b856e[_0x378b99]),_0x7436f1['_playStart']=_0xc00c96['_webAudio']?_0x55f9b3['ctx']['currentTime']:_0x7436f1['_playStart']),_0x7436f1['_rate']=_0xb5bd91,_0xc00c96['_webAudio']&&_0x7436f1['_node']&&_0x7436f1['_node']['bufferSource']?_0x7436f1['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0xb5bd91,_0x55f9b3['ctx']['currentTime']):_0x7436f1['_node']&&(_0x7436f1['_node']['playbackRate']=_0xb5bd91);
var _0x1de55d=_0xc00c96['seek'](_0x5b856e[_0x378b99]),_0x1de55d=0x3e8*((_0xc00c96['_sprite'][_0x7436f1['_sprite']][0x0]+_0xc00c96['_sprite'][_0x7436f1['_sprite']][0x1])/0x3e8-_0x1de55d)/Math['abs'](_0x7436f1['_rate']);
if(_0xc00c96['_endTimers'][_0x5b856e[_0x378b99]]||!_0x7436f1['_paused'])_0xc00c96['_clearTimer'](_0x5b856e[_0x378b99]),_0xc00c96['_endTimers'][_0x5b856e[_0x378b99]]=setTimeout(_0xc00c96['_ended']['bind'](_0xc00c96,_0x7436f1),_0x1de55d);
_0xc00c96['_emit']('rate',_0x7436f1['_id']);

}
}else return(_0x7436f1=_0xc00c96['_soundById'](_0x5b856e))?_0x7436f1['_rate']:_0xc00c96['_rate'];
return _0xc00c96;

},'seek':function(){
var _0xaa5f73=this,_0x13297f=arguments,_0x122645,_0x26c8e1;
0x0===_0x13297f['length']?_0x26c8e1=_0xaa5f73['_sounds'][0x0]['_id']:0x1===_0x13297f['length']?0x0<=_0xaa5f73['_getSoundIds']()['indexOf'](_0x13297f[0x0])?_0x26c8e1=parseInt(_0x13297f[0x0],0xa):_0xaa5f73['_sounds']['length']&&(_0x26c8e1=_0xaa5f73['_sounds'][0x0]['_id'],_0x122645=parseFloat(_0x13297f[0x0])):0x2===_0x13297f['length']&&(_0x122645=parseFloat(_0x13297f[0x0]),_0x26c8e1=parseInt(_0x13297f[0x1],0xa));
if('undefined'===typeof _0x26c8e1)return _0xaa5f73;
if('loaded'!==_0xaa5f73['_state']||_0xaa5f73['_playLock'])return _0xaa5f73['_queue']['push']({
'event':'seek','action':function(){
_0xaa5f73['seek']['apply'](_0xaa5f73,_0x13297f);

}
}),_0xaa5f73;
var _0xd5efad=_0xaa5f73['_soundById'](_0x26c8e1);
if(_0xd5efad){
if('number'===typeof _0x122645&&0x0<=_0x122645){
var _0x1bdfaf=_0xaa5f73['playing'](_0x26c8e1);
_0x1bdfaf&&_0xaa5f73['pause'](_0x26c8e1,!0x0),_0xd5efad['_seek']=_0x122645,_0xd5efad['_ended']=!0x1,_0xaa5f73['_clearTimer'](_0x26c8e1),!_0xaa5f73['_webAudio']&&_0xd5efad['_node']&&!isNaN(_0xd5efad['_node']['duration'])&&(_0xd5efad['_node']['currentTime']=_0x122645);
var _0x50f26d=function(){
_0xaa5f73['_emit']('seek',_0x26c8e1),_0x1bdfaf&&_0xaa5f73['play'](_0x26c8e1,!0x0);

};
if(_0x1bdfaf&&!_0xaa5f73['_webAudio']){
var _0x7e74a6=function(){
_0xaa5f73['_playLock']?setTimeout(_0x7e74a6,0x0):_0x50f26d();

};
setTimeout(_0x7e74a6,0x0);

}else _0x50f26d();

}else return _0xaa5f73['_webAudio']?(_0x122645=_0xaa5f73['playing'](_0x26c8e1)?_0x55f9b3['ctx']['currentTime']-_0xd5efad['_playStart']:0x0,_0xd5efad['_seek']+((_0xd5efad['_rateSeek']?_0xd5efad['_rateSeek']-_0xd5efad['_seek']:0x0)+_0x122645*Math['abs'](_0xd5efad['_rate']))):_0xd5efad['_node']['currentTime'];

}return _0xaa5f73;

},'playing':function(_0x508baf){
if('number'===typeof _0x508baf)return(_0x508baf=this['_soundById'](_0x508baf))?!_0x508baf['_paused']:!0x1;
for(_0x508baf=0x0;
_0x508baf<this['_sounds']['length'];
_0x508baf++)if(!this['_sounds'][_0x508baf]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x133fe3){
var _0x3a9c60=this['_duration'];
return(_0x133fe3=this['_soundById'](_0x133fe3))&&(_0x3a9c60=this['_sprite'][_0x133fe3['_sprite']][0x1]/0x3e8),_0x3a9c60;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x75f7b0=this['_sounds'],_0x1ac960=0x0;
_0x1ac960<_0x75f7b0['length'];
_0x1ac960++)_0x75f7b0[_0x1ac960]['_paused']||this['stop'](_0x75f7b0[_0x1ac960]['_id']),this['_webAudio']||(this['_clearSound'](_0x75f7b0[_0x1ac960]['_node']),_0x75f7b0[_0x1ac960]['_node']['removeEventListener']('error',_0x75f7b0[_0x1ac960]['_errorFn'],!0x1),_0x75f7b0[_0x1ac960]['_node']['removeEventListener'](_0x55f9b3['_canPlayEvent'],_0x75f7b0[_0x1ac960]['_loadFn'],!0x1),_0x55f9b3['_releaseHtml5Audio'](_0x75f7b0[_0x1ac960]['_node'])),delete _0x75f7b0[_0x1ac960]['_node'],this['_clearTimer'](_0x75f7b0[_0x1ac960]['_id']);
_0x1ac960=_0x55f9b3['_howls']['indexOf'](this),0x0<=_0x1ac960&&_0x55f9b3['_howls']['splice'](_0x1ac960,0x1),_0x75f7b0=!0x0;
for(_0x1ac960=0x0;
_0x1ac960<_0x55f9b3['_howls']['length'];
_0x1ac960++)if(_0x55f9b3['_howls'][_0x1ac960]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x55f9b3['_howls'][_0x1ac960]['_src'])){
_0x75f7b0=!0x1;
break;

}return _0x176295&&_0x75f7b0&&delete _0x176295[this['_src']],_0x55f9b3['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x4929a7,_0x5afebb,_0xde5143,_0x362c74){
return _0x4929a7=this['_on'+_0x4929a7],'function'===typeof _0x5afebb&&_0x4929a7['push'](_0x362c74?{
'id':_0xde5143,'fn':_0x5afebb,'once':_0x362c74
}:{
'id':_0xde5143,'fn':_0x5afebb
}),this;

},'off':function(_0x348b42,_0x42ceb4,_0x16778d){
var _0x14e528=this['_on'+_0x348b42],_0x2ceb24=0x0;
'number'===typeof _0x42ceb4&&(_0x16778d=_0x42ceb4,_0x42ceb4=null);
if(_0x42ceb4||_0x16778d)for(_0x2ceb24=0x0;
_0x2ceb24<_0x14e528['length'];
_0x2ceb24++){
if(_0x348b42=_0x16778d===_0x14e528[_0x2ceb24]['id'],_0x42ceb4===_0x14e528[_0x2ceb24]['fn']&&_0x348b42||!_0x42ceb4&&_0x348b42){
_0x14e528['splice'](_0x2ceb24,0x1);
break;

}
}else{
if(_0x348b42)this['_on'+_0x348b42]=[];
else{
_0x42ceb4=Object['keys'](this);
for(_0x2ceb24=0x0;
_0x2ceb24<_0x42ceb4['length'];
_0x2ceb24++)0x0===_0x42ceb4[_0x2ceb24]['indexOf']('_on')&&Array['isArray'](this[_0x42ceb4[_0x2ceb24]])&&(this[_0x42ceb4[_0x2ceb24]]=[]);

}
}return this;

},'once':function(_0x50f4ea,_0x3e33e8,_0x6e55b9){
return this['on'](_0x50f4ea,_0x3e33e8,_0x6e55b9,0x1),this;

},'_emit':function(_0x3f31f5,_0x574a47,_0x1cab8a){
for(var _0x583dca=this['_on'+_0x3f31f5],_0xb7dd00=_0x583dca['length']-0x1;
0x0<=_0xb7dd00;
_0xb7dd00--)if(!_0x583dca[_0xb7dd00]['id']||_0x583dca[_0xb7dd00]['id']===_0x574a47||'load'===_0x3f31f5)setTimeout(function(_0x19df3e){
_0x19df3e['call'](this,_0x574a47,_0x1cab8a);

}['bind'](this,_0x583dca[_0xb7dd00]['fn']),0x0),_0x583dca[_0xb7dd00]['once']&&this['off'](_0x3f31f5,_0x583dca[_0xb7dd00]['fn'],_0x583dca[_0xb7dd00]['id']);
return this['_loadQueue'](_0x3f31f5),this;

},'_loadQueue':function(_0x4e20f5){
if(0x0<this['_queue']['length']){
var _0x3c9a79=this['_queue'][0x0];
_0x3c9a79['event']===_0x4e20f5&&(this['_queue']['shift'](),this['_loadQueue']()),_0x4e20f5||_0x3c9a79['action']();

}return this;

},'_ended':function(_0x4fafbc){
var _0xb29f50=_0x4fafbc['_sprite'];
if(!this['_webAudio']&&_0x4fafbc['_node']&&!_0x4fafbc['_node']['paused']&&!_0x4fafbc['_node']['ended']&&_0x4fafbc['_node']['currentTime']<_0x4fafbc['_stop'])return setTimeout(this['_ended']['bind'](this,_0x4fafbc),0x64),this;
_0xb29f50=!(!_0x4fafbc['_loop']&&!this['_sprite'][_0xb29f50][0x2]),this['_emit']('end',_0x4fafbc['_id']),!this['_webAudio']&&_0xb29f50&&this['stop'](_0x4fafbc['_id'],!0x0)['play'](_0x4fafbc['_id']);
if(this['_webAudio']&&_0xb29f50){
this['_emit']('play',_0x4fafbc['_id']),_0x4fafbc['_seek']=_0x4fafbc['_start']||0x0,_0x4fafbc['_rateSeek']=0x0,_0x4fafbc['_playStart']=_0x55f9b3['ctx']['currentTime'];
var _0x1e46be=0x3e8*(_0x4fafbc['_stop']-_0x4fafbc['_start'])/Math['abs'](_0x4fafbc['_rate']);
this['_endTimers'][_0x4fafbc['_id']]=setTimeout(this['_ended']['bind'](this,_0x4fafbc),_0x1e46be);

}return this['_webAudio']&&!_0xb29f50&&(_0x4fafbc['_paused']=!0x0,_0x4fafbc['_ended']=!0x0,_0x4fafbc['_seek']=_0x4fafbc['_start']||0x0,_0x4fafbc['_rateSeek']=0x0,this['_clearTimer'](_0x4fafbc['_id']),this['_cleanBuffer'](_0x4fafbc['_node']),_0x55f9b3['_autoSuspend']()),!this['_webAudio']&&!_0xb29f50&&this['stop'](_0x4fafbc['_id'],!0x0),this;

},'_clearTimer':function(_0x3ef487){
if(this['_endTimers'][_0x3ef487]){
if('function'!==typeof this['_endTimers'][_0x3ef487])clearTimeout(this['_endTimers'][_0x3ef487]);
else{
var _0x565a8b=this['_soundById'](_0x3ef487);
_0x565a8b&&_0x565a8b['_node']&&_0x565a8b['_node']['removeEventListener']('ended',this['_endTimers'][_0x3ef487],!0x1);

}delete this['_endTimers'][_0x3ef487];

}return this;

},'_soundById':function(_0x482d7f){
for(var _0x1a5935=0x0;
_0x1a5935<this['_sounds']['length'];
_0x1a5935++)if(_0x482d7f===this['_sounds'][_0x1a5935]['_id'])return this['_sounds'][_0x1a5935];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x31c4cb=0x0;
_0x31c4cb<this['_sounds']['length'];
_0x31c4cb++)if(this['_sounds'][_0x31c4cb]['_ended'])return this['_sounds'][_0x31c4cb]['reset']();
return new _0x22e3fb(this);

},'_drain':function(){
var _0x160505=this['_pool'],_0xbf2bc2=0x0,_0x3671f3=0x0;
if(!(this['_sounds']['length']<_0x160505)){
for(_0x3671f3=0x0;
_0x3671f3<this['_sounds']['length'];
_0x3671f3++)this['_sounds'][_0x3671f3]['_ended']&&_0xbf2bc2++;
for(_0x3671f3=this['_sounds']['length']-0x1;
0x0<=_0x3671f3&&!(_0xbf2bc2<=_0x160505);
_0x3671f3--)this['_sounds'][_0x3671f3]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x3671f3]['_node']&&this['_sounds'][_0x3671f3]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x3671f3,0x1),_0xbf2bc2--);

}
},'_getSoundIds':function(_0x51baa6){
if('undefined'===typeof _0x51baa6){
_0x51baa6=[];
for(var _0x37c807=0x0;
_0x37c807<this['_sounds']['length'];
_0x37c807++)_0x51baa6['push'](this['_sounds'][_0x37c807]['_id']);
return _0x51baa6;

}return[_0x51baa6];

},'_refreshBuffer':function(_0x61c424){
_0x61c424['_node']['bufferSource']=_0x55f9b3['ctx']['createBufferSource'](),_0x61c424['_node']['bufferSource']['buffer']=_0x176295[this['_src']],_0x61c424['_panner']?_0x61c424['_node']['bufferSource']['connect'](_0x61c424['_panner']):_0x61c424['_node']['bufferSource']['connect'](_0x61c424['_node']);
if(_0x61c424['_node']['bufferSource']['loop']=_0x61c424['_loop'])_0x61c424['_node']['bufferSource']['loopStart']=_0x61c424['_start']||0x0,_0x61c424['_node']['bufferSource']['loopEnd']=_0x61c424['_stop']||0x0;
return _0x61c424['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x61c424['_rate'],_0x55f9b3['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x2ead53){
var _0x4b5569=_0x55f9b3['_navigator']&&0x0<=_0x55f9b3['_navigator']['vendor']['indexOf']('Apple');
if(_0x55f9b3['_scratchBuffer']&&_0x2ead53['bufferSource']&&(_0x2ead53['bufferSource']['onended']=null,_0x2ead53['bufferSource']['disconnect'](0x0),_0x4b5569))try{
_0x2ead53['bufferSource']['buffer']=_0x55f9b3['_scratchBuffer'];

}catch(_0x3d755b){

}return _0x2ead53['bufferSource']=null,this;

},'_clearSound':function(_0x8a244b){
/MSIE |Trident\//['test'](_0x55f9b3['_navigator']&&_0x55f9b3['_navigator']['userAgent'])||(_0x8a244b['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x22e3fb=function(_0x30d928){
this['_parent']=_0x30d928,this['init']();

};
_0x22e3fb['prototype']={
'init':function(){
var _0x3e5016=this['_parent'];
return this['_muted']=_0x3e5016['_muted'],this['_loop']=_0x3e5016['_loop'],this['_volume']=_0x3e5016['_volume'],this['_rate']=_0x3e5016['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x55f9b3['_counter'],_0x3e5016['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x4bbbb0=this['_parent'],_0x2a07cc=_0x55f9b3['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x4bbbb0['_webAudio']?(this['_node']='undefined'===typeof _0x55f9b3['ctx']['createGain']?_0x55f9b3['ctx']['createGainNode']():_0x55f9b3['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x2a07cc,_0x55f9b3['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x55f9b3['masterGain'])):_0x55f9b3['noAudio']||(this['_node']=_0x55f9b3['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x55f9b3['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x4bbbb0['_src'],this['_node']['preload']=!0x0===_0x4bbbb0['_preload']?'auto':_0x4bbbb0['_preload'],this['_node']['volume']=_0x2a07cc*_0x55f9b3['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0xa00f8c=this['_parent'];
return this['_muted']=_0xa00f8c['_muted'],this['_loop']=_0xa00f8c['_loop'],this['_volume']=_0xa00f8c['_volume'],this['_rate']=_0xa00f8c['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x55f9b3['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x6d8a49=this['_parent'];
_0x6d8a49['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x6d8a49['_sprite'])['length']&&(_0x6d8a49['_sprite']={
'__default':[0x0,0x3e8*_0x6d8a49['_duration']]
}),'loaded'!==_0x6d8a49['_state']&&(_0x6d8a49['_state']='loaded',_0x6d8a49['_emit']('load'),_0x6d8a49['_loadQueue']()),this['_node']['removeEventListener'](_0x55f9b3['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x176295={

},_0x3dbd05=function(_0x55070d,_0x2ca325){
var _0x265047=function(){
_0x2ca325['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x595d56=function(_0x5dc5f4){
_0x5dc5f4&&0x0<_0x2ca325['_sounds']['length']?(_0x176295[_0x2ca325['_src']]=_0x5dc5f4,_0x147676(_0x2ca325,_0x5dc5f4)):_0x265047();

};
'undefined'!==typeof Promise&&0x1===_0x55f9b3['ctx']['decodeAudioData']['length']?_0x55f9b3['ctx']['decodeAudioData'](_0x55070d)['then'](_0x595d56)['catch'](_0x265047):_0x55f9b3['ctx']['decodeAudioData'](_0x55070d,_0x595d56,_0x265047);

},_0x147676=function(_0x1ba12f,_0x2d15cd){
_0x2d15cd&&!_0x1ba12f['_duration']&&(_0x1ba12f['_duration']=_0x2d15cd['duration']),0x0===Object['keys'](_0x1ba12f['_sprite'])['length']&&(_0x1ba12f['_sprite']={
'__default':[0x0,0x3e8*_0x1ba12f['_duration']]
}),'loaded'!==_0x1ba12f['_state']&&(_0x1ba12f['_state']='loaded',_0x1ba12f['_emit']('load'),_0x1ba12f['_loadQueue']());

},_0x3504b9=function(){
if(_0x55f9b3['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x55f9b3['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x55f9b3['ctx']=new webkitAudioContext():_0x55f9b3['usingWebAudio']=!0x1;

}catch(_0x3e50fe){
_0x55f9b3['usingWebAudio']=!0x1;

}_0x55f9b3['ctx']||(_0x55f9b3['usingWebAudio']=!0x1);
var _0x3666de=/iP(hone|od|ad)/['test'](_0x55f9b3['_navigator']&&_0x55f9b3['_navigator']['platform']),_0x33203a=_0x55f9b3['_navigator']&&_0x55f9b3['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x33203a=_0x33203a?parseInt(_0x33203a[0x1],0xa):null;
_0x3666de&&_0x33203a&&0x9>_0x33203a&&(_0x3666de=/safari/['test'](_0x55f9b3['_navigator']&&_0x55f9b3['_navigator']['userAgent']['toLowerCase']()),_0x55f9b3['_navigator']&&!_0x3666de&&(_0x55f9b3['usingWebAudio']=!0x1)),_0x55f9b3['usingWebAudio']&&(_0x55f9b3['masterGain']='undefined'===typeof _0x55f9b3['ctx']['createGain']?_0x55f9b3['ctx']['createGainNode']():_0x55f9b3['ctx']['createGain'](),_0x55f9b3['masterGain']['gain']['setValueAtTime'](_0x55f9b3['_muted']?0x0:_0x55f9b3['_volume'],_0x55f9b3['ctx']['currentTime']),_0x55f9b3['masterGain']['connect'](_0x55f9b3['ctx']['destination'])),_0x55f9b3['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x55f9b3,'Howl':_0x2d3933
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x55f9b3,exports['Howl']=_0x2d3933),'undefined'!==typeof global?(global['HowlerGlobal']=_0x5da4be,global['Howler']=_0x55f9b3,global['Howl']=_0x2d3933,global['Sound']=_0x22e3fb):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x5da4be,window['Howler']=_0x55f9b3,window['Howl']=_0x2d3933,window['Sound']=_0x22e3fb);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x556dfb){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x55d747=this['_howls']['length']-0x1;
0x0<=_0x55d747;
_0x55d747--)this['_howls'][_0x55d747]['stereo'](_0x556dfb);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x476bcb,_0x2c98bd,_0x4d0af9){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x2c98bd='number'!==typeof _0x2c98bd?this['_pos'][0x1]:_0x2c98bd,_0x4d0af9='number'!==typeof _0x4d0af9?this['_pos'][0x2]:_0x4d0af9;
if('number'===typeof _0x476bcb)this['_pos']=[_0x476bcb,_0x2c98bd,_0x4d0af9],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x5ebb6b,_0x1611cf,_0xdf3de4,_0x232836,_0x302234,_0x4d13c3){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x20b83e=this['_orientation'];
_0x1611cf='number'!==typeof _0x1611cf?_0x20b83e[0x1]:_0x1611cf,_0xdf3de4='number'!==typeof _0xdf3de4?_0x20b83e[0x2]:_0xdf3de4,_0x232836='number'!==typeof _0x232836?_0x20b83e[0x3]:_0x232836,_0x302234='number'!==typeof _0x302234?_0x20b83e[0x4]:_0x302234,_0x4d13c3='number'!==typeof _0x4d13c3?_0x20b83e[0x5]:_0x4d13c3;
if('number'===typeof _0x5ebb6b)this['_orientation']=[_0x5ebb6b,_0x1611cf,_0xdf3de4,_0x232836,_0x302234,_0x4d13c3],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x5ebb6b,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x1611cf,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0xdf3de4,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x232836,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x302234,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x4d13c3,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x5ebb6b,_0x1611cf,_0xdf3de4,_0x232836,_0x302234,_0x4d13c3);
else return _0x20b83e;
return this;

};
var _0x483abb=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x578375){
return this['_orientation']=_0x578375['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x578375['stereo']||null,this['_pos']=_0x578375['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x578375['coneInnerAngle']?_0x578375['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x578375['coneOuterAngle']?_0x578375['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x578375['coneOuterGain']?_0x578375['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x578375['distanceModel']?_0x578375['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x578375['maxDistance']?_0x578375['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x578375['panningModel']?_0x578375['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x578375['refDistance']?_0x578375['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x578375['rolloffFactor']?_0x578375['rolloffFactor']:0x1
},this['_onstereo']=_0x578375['onstereo']?[{
'fn':_0x578375['onstereo']
}]:[],this['_onpos']=_0x578375['onpos']?[{
'fn':_0x578375['onpos']
}]:[],this['_onorientation']=_0x578375['onorientation']?[{
'fn':_0x578375['onorientation']
}]:[],_0x483abb['call'](this,_0x578375);

},Howl['prototype']['stereo']=function(_0x58773e,_0x1cf481){
var _0x34e370=this;
if(!_0x34e370['_webAudio'])return _0x34e370;
if('loaded'!==_0x34e370['_state'])return _0x34e370['_queue']['push']({
'event':'stereo','action':function(){
_0x34e370['stereo'](_0x58773e,_0x1cf481);

}
}),_0x34e370;
var _0x5286c7='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x1cf481){
if('number'===typeof _0x58773e)_0x34e370['_stereo']=_0x58773e,_0x34e370['_pos']=[_0x58773e,0x0,0x0];
else return _0x34e370['_stereo'];

}for(var _0xe335a3=_0x34e370['_getSoundIds'](_0x1cf481),_0x2fe4f6=0x0;
_0x2fe4f6<_0xe335a3['length'];
_0x2fe4f6++){
var _0x26c325=_0x34e370['_soundById'](_0xe335a3[_0x2fe4f6]);
if(_0x26c325){
if('number'===typeof _0x58773e)_0x26c325['_stereo']=_0x58773e,_0x26c325['_pos']=[_0x58773e,0x0,0x0],_0x26c325['_node']&&(_0x26c325['_pannerAttr']['panningModel']='equalpower',(!_0x26c325['_panner']||!_0x26c325['_panner']['pan'])&&_0x223424(_0x26c325,_0x5286c7),'spatial'===_0x5286c7?'undefined'!==typeof _0x26c325['_panner']['positionX']?(_0x26c325['_panner']['positionX']['setValueAtTime'](_0x58773e,Howler['ctx']['currentTime']),_0x26c325['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x26c325['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x26c325['_panner']['setPosition'](_0x58773e,0x0,0x0):_0x26c325['_panner']['pan']['setValueAtTime'](_0x58773e,Howler['ctx']['currentTime'])),_0x34e370['_emit']('stereo',_0x26c325['_id']);
else return _0x26c325['_stereo'];

}
}return _0x34e370;

},Howl['prototype']['pos']=function(_0xe1cf11,_0x16091b,_0x21f499,_0x3196d7){
var _0x380d93=this;
if(!_0x380d93['_webAudio'])return _0x380d93;
if('loaded'!==_0x380d93['_state'])return _0x380d93['_queue']['push']({
'event':'pos','action':function(){
_0x380d93['pos'](_0xe1cf11,_0x16091b,_0x21f499,_0x3196d7);

}
}),_0x380d93;
_0x16091b='number'!==typeof _0x16091b?0x0:_0x16091b,_0x21f499='number'!==typeof _0x21f499?-0.5:_0x21f499;
if('undefined'===typeof _0x3196d7){
if('number'===typeof _0xe1cf11)_0x380d93['_pos']=[_0xe1cf11,_0x16091b,_0x21f499];
else return _0x380d93['_pos'];

}for(var _0xb5caea=_0x380d93['_getSoundIds'](_0x3196d7),_0x45e988=0x0;
_0x45e988<_0xb5caea['length'];
_0x45e988++){
var _0x501f68=_0x380d93['_soundById'](_0xb5caea[_0x45e988]);
if(_0x501f68){
if('number'===typeof _0xe1cf11)_0x501f68['_pos']=[_0xe1cf11,_0x16091b,_0x21f499],_0x501f68['_node']&&((!_0x501f68['_panner']||_0x501f68['_panner']['pan'])&&_0x223424(_0x501f68,'spatial'),'undefined'!==typeof _0x501f68['_panner']['positionX']?(_0x501f68['_panner']['positionX']['setValueAtTime'](_0xe1cf11,Howler['ctx']['currentTime']),_0x501f68['_panner']['positionY']['setValueAtTime'](_0x16091b,Howler['ctx']['currentTime']),_0x501f68['_panner']['positionZ']['setValueAtTime'](_0x21f499,Howler['ctx']['currentTime'])):_0x501f68['_panner']['setPosition'](_0xe1cf11,_0x16091b,_0x21f499)),_0x380d93['_emit']('pos',_0x501f68['_id']);
else return _0x501f68['_pos'];

}
}return _0x380d93;

},Howl['prototype']['orientation']=function(_0x31f10a,_0x363f9f,_0x448c70,_0x4376fd){
var _0x28a017=this;
if(!_0x28a017['_webAudio'])return _0x28a017;
if('loaded'!==_0x28a017['_state'])return _0x28a017['_queue']['push']({
'event':'orientation','action':function(){
_0x28a017['orientation'](_0x31f10a,_0x363f9f,_0x448c70,_0x4376fd);

}
}),_0x28a017;
_0x363f9f='number'!==typeof _0x363f9f?_0x28a017['_orientation'][0x1]:_0x363f9f,_0x448c70='number'!==typeof _0x448c70?_0x28a017['_orientation'][0x2]:_0x448c70;
if('undefined'===typeof _0x4376fd){
if('number'===typeof _0x31f10a)_0x28a017['_orientation']=[_0x31f10a,_0x363f9f,_0x448c70];
else return _0x28a017['_orientation'];

}for(var _0x4cffab=_0x28a017['_getSoundIds'](_0x4376fd),_0x19a5f4=0x0;
_0x19a5f4<_0x4cffab['length'];
_0x19a5f4++){
var _0x4227cb=_0x28a017['_soundById'](_0x4cffab[_0x19a5f4]);
if(_0x4227cb){
if('number'===typeof _0x31f10a)_0x4227cb['_orientation']=[_0x31f10a,_0x363f9f,_0x448c70],_0x4227cb['_node']&&(_0x4227cb['_panner']||(_0x4227cb['_pos']||(_0x4227cb['_pos']=_0x28a017['_pos']||[0x0,0x0,-0.5]),_0x223424(_0x4227cb,'spatial')),'undefined'!==typeof _0x4227cb['_panner']['orientationX']?(_0x4227cb['_panner']['orientationX']['setValueAtTime'](_0x31f10a,Howler['ctx']['currentTime']),_0x4227cb['_panner']['orientationY']['setValueAtTime'](_0x363f9f,Howler['ctx']['currentTime']),_0x4227cb['_panner']['orientationZ']['setValueAtTime'](_0x448c70,Howler['ctx']['currentTime'])):_0x4227cb['_panner']['setOrientation'](_0x31f10a,_0x363f9f,_0x448c70)),_0x28a017['_emit']('orientation',_0x4227cb['_id']);
else return _0x4227cb['_orientation'];

}
}return _0x28a017;

},Howl['prototype']['pannerAttr']=function(){
var _0x13ccd5=arguments,_0x2015ec,_0x3bbc92;
if(!this['_webAudio'])return this;
if(0x0===_0x13ccd5['length'])return this['_pannerAttr'];
if(0x1===_0x13ccd5['length']){
if('object'===typeof _0x13ccd5[0x0])_0x2015ec=_0x13ccd5[0x0],'undefined'===typeof _0x3bbc92&&(_0x2015ec['pannerAttr']||(_0x2015ec['pannerAttr']={
'coneInnerAngle':_0x2015ec['coneInnerAngle'],'coneOuterAngle':_0x2015ec['coneOuterAngle'],'coneOuterGain':_0x2015ec['coneOuterGain'],'distanceModel':_0x2015ec['distanceModel'],'maxDistance':_0x2015ec['maxDistance'],'refDistance':_0x2015ec['refDistance'],'rolloffFactor':_0x2015ec['rolloffFactor'],'panningModel':_0x2015ec['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x2015ec['pannerAttr']['coneInnerAngle']?_0x2015ec['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x2015ec['pannerAttr']['coneOuterAngle']?_0x2015ec['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x2015ec['pannerAttr']['coneOuterGain']?_0x2015ec['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x2015ec['pannerAttr']['distanceModel']?_0x2015ec['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x2015ec['pannerAttr']['maxDistance']?_0x2015ec['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x2015ec['pannerAttr']['refDistance']?_0x2015ec['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x2015ec['pannerAttr']['rolloffFactor']?_0x2015ec['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x2015ec['pannerAttr']['panningModel']?_0x2015ec['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x13ccd5=this['_soundById'](parseInt(_0x13ccd5[0x0],0xa)))?_0x13ccd5['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x13ccd5['length']&&(_0x2015ec=_0x13ccd5[0x0],_0x3bbc92=parseInt(_0x13ccd5[0x1],0xa));
_0x3bbc92=this['_getSoundIds'](_0x3bbc92);
for(var _0xc1becf=0x0;
_0xc1becf<_0x3bbc92['length'];
_0xc1becf++)if(_0x13ccd5=this['_soundById'](_0x3bbc92[_0xc1becf])){
var _0x1eca7d=_0x13ccd5['_pannerAttr'],_0x1eca7d={
'coneInnerAngle':'undefined'!==typeof _0x2015ec['coneInnerAngle']?_0x2015ec['coneInnerAngle']:_0x1eca7d['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x2015ec['coneOuterAngle']?_0x2015ec['coneOuterAngle']:_0x1eca7d['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x2015ec['coneOuterGain']?_0x2015ec['coneOuterGain']:_0x1eca7d['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x2015ec['distanceModel']?_0x2015ec['distanceModel']:_0x1eca7d['distanceModel'],'maxDistance':'undefined'!==typeof _0x2015ec['maxDistance']?_0x2015ec['maxDistance']:_0x1eca7d['maxDistance'],'refDistance':'undefined'!==typeof _0x2015ec['refDistance']?_0x2015ec['refDistance']:_0x1eca7d['refDistance'],'rolloffFactor':'undefined'!==typeof _0x2015ec['rolloffFactor']?_0x2015ec['rolloffFactor']:_0x1eca7d['rolloffFactor'],'panningModel':'undefined'!==typeof _0x2015ec['panningModel']?_0x2015ec['panningModel']:_0x1eca7d['panningModel']
},_0x184b25=_0x13ccd5['_panner'];
_0x184b25?(_0x184b25['coneInnerAngle']=_0x1eca7d['coneInnerAngle'],_0x184b25['coneOuterAngle']=_0x1eca7d['coneOuterAngle'],_0x184b25['coneOuterGain']=_0x1eca7d['coneOuterGain'],_0x184b25['distanceModel']=_0x1eca7d['distanceModel'],_0x184b25['maxDistance']=_0x1eca7d['maxDistance'],_0x184b25['refDistance']=_0x1eca7d['refDistance'],_0x184b25['rolloffFactor']=_0x1eca7d['rolloffFactor'],_0x184b25['panningModel']=_0x1eca7d['panningModel']):(_0x13ccd5['_pos']||(_0x13ccd5['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x223424(_0x13ccd5,'spatial'));

}return this;

};
var _0x46c9a8=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x598129=this['_parent'];
this['_orientation']=_0x598129['_orientation'],this['_stereo']=_0x598129['_stereo'],this['_pos']=_0x598129['_pos'],this['_pannerAttr']=_0x598129['_pannerAttr'],_0x46c9a8['call'](this),this['_stereo']?_0x598129['stereo'](this['_stereo']):this['_pos']&&_0x598129['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x2d776b=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x16f3d8=this['_parent'];
return this['_orientation']=_0x16f3d8['_orientation'],this['_stereo']=_0x16f3d8['_stereo'],this['_pos']=_0x16f3d8['_pos'],this['_pannerAttr']=_0x16f3d8['_pannerAttr'],this['_stereo']?_0x16f3d8['stereo'](this['_stereo']):this['_pos']?_0x16f3d8['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x16f3d8['_refreshBuffer'](this)),_0x2d776b['call'](this);

};
var _0x223424=function(_0x3053f9,_0x487f75){
'spatial'===(_0x487f75||'spatial')?(_0x3053f9['_panner']=Howler['ctx']['createPanner'](),_0x3053f9['_panner']['coneInnerAngle']=_0x3053f9['_pannerAttr']['coneInnerAngle'],_0x3053f9['_panner']['coneOuterAngle']=_0x3053f9['_pannerAttr']['coneOuterAngle'],_0x3053f9['_panner']['coneOuterGain']=_0x3053f9['_pannerAttr']['coneOuterGain'],_0x3053f9['_panner']['distanceModel']=_0x3053f9['_pannerAttr']['distanceModel'],_0x3053f9['_panner']['maxDistance']=_0x3053f9['_pannerAttr']['maxDistance'],_0x3053f9['_panner']['refDistance']=_0x3053f9['_pannerAttr']['refDistance'],_0x3053f9['_panner']['rolloffFactor']=_0x3053f9['_pannerAttr']['rolloffFactor'],_0x3053f9['_panner']['panningModel']=_0x3053f9['_pannerAttr']['panningModel'],'undefined'!==typeof _0x3053f9['_panner']['positionX']?(_0x3053f9['_panner']['positionX']['setValueAtTime'](_0x3053f9['_pos'][0x0],Howler['ctx']['currentTime']),_0x3053f9['_panner']['positionY']['setValueAtTime'](_0x3053f9['_pos'][0x1],Howler['ctx']['currentTime']),_0x3053f9['_panner']['positionZ']['setValueAtTime'](_0x3053f9['_pos'][0x2],Howler['ctx']['currentTime'])):_0x3053f9['_panner']['setPosition'](_0x3053f9['_pos'][0x0],_0x3053f9['_pos'][0x1],_0x3053f9['_pos'][0x2]),'undefined'!==typeof _0x3053f9['_panner']['orientationX']?(_0x3053f9['_panner']['orientationX']['setValueAtTime'](_0x3053f9['_orientation'][0x0],Howler['ctx']['currentTime']),_0x3053f9['_panner']['orientationY']['setValueAtTime'](_0x3053f9['_orientation'][0x1],Howler['ctx']['currentTime']),_0x3053f9['_panner']['orientationZ']['setValueAtTime'](_0x3053f9['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x3053f9['_panner']['setOrientation'](_0x3053f9['_orientation'][0x0],_0x3053f9['_orientation'][0x1],_0x3053f9['_orientation'][0x2])):(_0x3053f9['_panner']=Howler['ctx']['createStereoPanner'](),_0x3053f9['_panner']['pan']['setValueAtTime'](_0x3053f9['_stereo'],Howler['ctx']['currentTime'])),_0x3053f9['_panner']['connect'](_0x3053f9['_node']),_0x3053f9['_paused']||_0x3053f9['_parent']['pause'](_0x3053f9['_id'],!0x0)['play'](_0x3053f9['_id'],!0x0);

};

}()),!function(_0x13e295,_0x3895b6){
'object'==typeof exports&&'undefined'!=typeof module?_0x3895b6():'function'==typeof define&&define['amd']?define(_0x3895b6):_0x3895b6();

}(0x0,function(){
function _0x5a5797(_0x4d89f0){
var _0x45870d=this['constructor'];
return this['then'](function(_0x33dd62){
return _0x45870d['resolve'](_0x4d89f0())['then'](function(){
return _0x33dd62;

});

},function(_0x23df1e){
return _0x45870d['resolve'](_0x4d89f0())['then'](function(){
return _0x45870d['reject'](_0x23df1e);

});

});

}function _0xc368f7(){

}function _0x3541e8(_0x1d53f0){
if(!(this instanceof _0x3541e8))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x1d53f0)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x491dcc(_0x1d53f0,this);

}function _0x4ce4fd(_0x5400ec,_0x463e2d){
for(;
0x3===_0x5400ec['_state'];
)_0x5400ec=_0x5400ec['_value'];
0x0!==_0x5400ec['_state']?(_0x5400ec['_handled']=!0x0,_0x3541e8['_immediateFn'](function(){
var _0x398f70=0x1===_0x5400ec['_state']?_0x463e2d['onFulfilled']:_0x463e2d['onRejected'];
if(null!==_0x398f70){
var _0x47d752;
try{
_0x47d752=_0x398f70(_0x5400ec['_value']);

}catch(_0x1b6ed0){
return void _0x4d071f(_0x463e2d['promise'],_0x1b6ed0);

}_0x483ccc(_0x463e2d['promise'],_0x47d752);

}else(0x1===_0x5400ec['_state']?_0x483ccc:_0x4d071f)(_0x463e2d['promise'],_0x5400ec['_value']);

})):_0x5400ec['_deferreds']['push'](_0x463e2d);

}function _0x483ccc(_0x471c07,_0x2d7809){
try{
if(_0x2d7809===_0x471c07)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x2d7809&&('object'==typeof _0x2d7809||'function'==typeof _0x2d7809)){
var _0x3ba3ad=_0x2d7809['then'];
if(_0x2d7809 instanceof _0x3541e8)return _0x471c07['_state']=0x3,_0x471c07['_value']=_0x2d7809,void _0x46da2c(_0x471c07);
if('function'==typeof _0x3ba3ad)return void _0x491dcc(function(){
_0x3ba3ad['apply'](_0x2d7809,arguments);

},_0x471c07);

}_0x471c07['_state']=0x1,_0x471c07['_value']=_0x2d7809,_0x46da2c(_0x471c07);

}catch(_0x5ed48a){
_0x4d071f(_0x471c07,_0x5ed48a);

}
}function _0x4d071f(_0x2a491a,_0x50d5ee){
_0x2a491a['_state']=0x2,_0x2a491a['_value']=_0x50d5ee,_0x46da2c(_0x2a491a);

}function _0x46da2c(_0x3a7595){
0x2===_0x3a7595['_state']&&0x0===_0x3a7595['_deferreds']['length']&&_0x3541e8['_immediateFn'](function(){
_0x3a7595['_handled']||_0x3541e8['_unhandledRejectionFn'](_0x3a7595['_value']);

});
for(var _0x22e266=0x0,_0x3c0253=_0x3a7595['_deferreds']['length'];
_0x3c0253>_0x22e266;
_0x22e266++)_0x4ce4fd(_0x3a7595,_0x3a7595['_deferreds'][_0x22e266]);
_0x3a7595['_deferreds']=null;

}function _0x491dcc(_0x33fc3d,_0x58ea9e){
var _0x392605=!0x1;
try{
_0x33fc3d(function(_0x1814bf){
_0x392605||(_0x392605=!0x0,_0x483ccc(_0x58ea9e,_0x1814bf));

},function(_0x22bdec){
_0x392605||(_0x392605=!0x0,_0x4d071f(_0x58ea9e,_0x22bdec));

});

}catch(_0x4a551e){
_0x392605||(_0x392605=!0x0,_0x4d071f(_0x58ea9e,_0x4a551e));

}
}var _0xfc231e=setTimeout;
_0x3541e8['prototype']['catch']=function(_0x5b8e8a){
return this['then'](null,_0x5b8e8a);

},_0x3541e8['prototype']['then']=function(_0x208589,_0xd609ea){
var _0x3c8b46=new this['constructor'](_0xc368f7);
return _0x4ce4fd(this,new function(_0x4a348c,_0x25ab2b,_0x170b88){
this['onFulfilled']='function'==typeof _0x4a348c?_0x4a348c:null,this['onRejected']='function'==typeof _0x25ab2b?_0x25ab2b:null,this['promise']=_0x170b88;

}(_0x208589,_0xd609ea,_0x3c8b46)),_0x3c8b46;

},_0x3541e8['prototype']['finally']=_0x5a5797,_0x3541e8['all']=function(_0x3fbf8a){
return new _0x3541e8(function(_0x342267,_0xd9814){
function _0xcf1c70(_0x11bacd,_0x570a12){
try{
if(_0x570a12&&('object'==typeof _0x570a12||'function'==typeof _0x570a12)){
var _0x539f84=_0x570a12['then'];
if('function'==typeof _0x539f84)return void _0x539f84['call'](_0x570a12,function(_0x4400f9){
_0xcf1c70(_0x11bacd,_0x4400f9);

},_0xd9814);

}_0x2031b0[_0x11bacd]=_0x570a12,0x0==--_0x476b5e&&_0x342267(_0x2031b0);

}catch(_0x4fbca3){
_0xd9814(_0x4fbca3);

}
}if(!_0x3fbf8a||'undefined'==typeof _0x3fbf8a['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x2031b0=Array['prototype']['slice']['call'](_0x3fbf8a);
if(0x0===_0x2031b0['length'])return _0x342267([]);
for(var _0x476b5e=_0x2031b0['length'],_0x16fb14=0x0;
_0x2031b0['length']>_0x16fb14;
_0x16fb14++)_0xcf1c70(_0x16fb14,_0x2031b0[_0x16fb14]);

});

},_0x3541e8['resolve']=function(_0x58a3bb){
return _0x58a3bb&&'object'==typeof _0x58a3bb&&_0x58a3bb['constructor']===_0x3541e8?_0x58a3bb:new _0x3541e8(function(_0x3107a7){
_0x3107a7(_0x58a3bb);

});

},_0x3541e8['reject']=function(_0x185f11){
return new _0x3541e8(function(_0x45b90c,_0x42cea7){
_0x42cea7(_0x185f11);

});

},_0x3541e8['race']=function(_0x1df012){
return new _0x3541e8(function(_0x5175ed,_0x2a9353){
for(var _0x594af4=0x0,_0x35a6bb=_0x1df012['length'];
_0x35a6bb>_0x594af4;
_0x594af4++)_0x1df012[_0x594af4]['then'](_0x5175ed,_0x2a9353);

});

},_0x3541e8['_immediateFn']='function'==typeof setImmediate&&function(_0x294d93){
setImmediate(_0x294d93);

}||function(_0x3f1a0f){
_0xfc231e(_0x3f1a0f,0x0);

},_0x3541e8['_unhandledRejectionFn']=function(_0x4e0f56){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x4e0f56);

};
var _0x824148=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x824148?_0x824148['Promise']['prototype']['finally']||(_0x824148['Promise']['prototype']['finally']=_0x5a5797):_0x824148['Promise']=_0x3541e8;

}),(function(){
function _0x2ab443(_0x36c4f3,_0x54aa1c){
document['addEventListener']?_0x36c4f3['addEventListener']('scroll',_0x54aa1c,!0x1):_0x36c4f3['attachEvent']('scroll',_0x54aa1c);

}function _0x100990(_0x6f3039){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x6f3039)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x1295b8(_0x544732,_0x35a781){
_0x544732['a']['style']['cssText']='max-width:none;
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
font:'+_0x35a781+';
';

}function _0x41f5c3(_0x401324){
var _0x2f7a58=_0x401324['a']['offsetWidth'],_0x5e8299=_0x2f7a58+0x64;
return _0x401324['f']['style']['width']=_0x5e8299+'px',_0x401324['c']['scrollLeft']=_0x5e8299,_0x401324['b']['scrollLeft']=_0x401324['b']['scrollWidth']+0x64,_0x401324['g']!==_0x2f7a58?(_0x401324['g']=_0x2f7a58,!0x0):!0x1;

}function _0x392f76(_0x2ba1fa,_0xa249b8){
function _0x5ef326(){
var _0x36cafc=_0xbcb688;
_0x41f5c3(_0x36cafc)&&_0x36cafc['a']['parentNode']&&_0xa249b8(_0x36cafc['g']);

}var _0xbcb688=_0x2ba1fa;
_0x2ab443(_0x2ba1fa['b'],_0x5ef326),_0x2ab443(_0x2ba1fa['c'],_0x5ef326),_0x41f5c3(_0x2ba1fa);

}function _0x17ae5c(_0x427944,_0x4c09f6){
var _0x4afb7b=_0x4c09f6||{

};
this['family']=_0x427944,this['style']=_0x4afb7b['style']||'normal',this['weight']=_0x4afb7b['weight']||'normal',this['stretch']=_0x4afb7b['stretch']||'normal';

}function _0x4aaffb(){
return null===_0xf293e0&&(_0xf293e0=!!document['fonts']),_0xf293e0;

}function _0x26da66(){
if(null===_0x5c1e77){
var _0x40bcde=document['createElement']('div');
try{
_0x40bcde['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x5f1c5a){

}_0x5c1e77=''!==_0x40bcde['style']['font'];

}return _0x5c1e77;

}function _0x1e9be4(_0x5bd573,_0x2deb43){
return[_0x5bd573['style'],_0x5bd573['weight'],_0x26da66()?_0x5bd573['stretch']:'','100px',_0x2deb43]['join']('\x20');

}var _0x3eef33=null,_0x549f7b=null,_0x5c1e77=null,_0xf293e0=null;
_0x17ae5c['prototype']['load']=function(_0x11b6bc,_0x583171){
var _0x44241c=this,_0x458929=_0x11b6bc||'BESbswy',_0x5909e8=0x0,_0x4f4e84=_0x583171||0xbb8,_0x42e926=new Date()['getTime']();
return new Promise(function(_0x5e2bbf,_0x2f51ae){
var _0xccd4ea;
if(_0xccd4ea=_0x4aaffb())null===_0x549f7b&&(_0x4aaffb()&&/Apple/['test'](window['navigator']['vendor'])?(_0xccd4ea=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x549f7b=!!_0xccd4ea&&0x25b>parseInt(_0xccd4ea[0x1],0xa)):_0x549f7b=!0x1),_0xccd4ea=!_0x549f7b;
if(_0xccd4ea){
_0xccd4ea=new Promise(function(_0x409c5d,_0x5bc543){
function _0x459539(){
new Date()['getTime']()-_0x42e926>=_0x4f4e84?_0x5bc543(Error(''+_0x4f4e84+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x1e9be4(_0x44241c,'\x22'+_0x44241c['family']+'\x22'),_0x458929)['then'](function(_0x13aa01){
0x1<=_0x13aa01['length']?_0x409c5d():setTimeout(_0x459539,0x19);

},_0x5bc543);

}_0x459539();

});
var _0x599be2=new Promise(function(_0x3ae50a,_0x14973d){
_0x5909e8=setTimeout(function(){
_0x14973d(Error(''+_0x4f4e84+'ms\x20timeout\x20exceeded'));

},_0x4f4e84);

});
Promise['race']([_0x599be2,_0xccd4ea])['then'](function(){
clearTimeout(_0x5909e8),_0x5e2bbf(_0x44241c);

},_0x2f51ae);

}else{
var _0x5c18ee=function(){
function _0x383c24(){
var _0x6ed581;
if(_0x6ed581=-0x1!=_0x485109&&-0x1!=_0x578926||-0x1!=_0x485109&&-0x1!=_0x1c652b||-0x1!=_0x578926&&-0x1!=_0x1c652b)(_0x6ed581=_0x485109!=_0x578926&&_0x485109!=_0x1c652b&&_0x578926!=_0x1c652b)||(null===_0x3eef33&&(_0x6ed581=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x3eef33=!!_0x6ed581&&(0x218>parseInt(_0x6ed581[0x1],0xa)||0x218===parseInt(_0x6ed581[0x1],0xa)&&0xb>=parseInt(_0x6ed581[0x2],0xa))),_0x6ed581=_0x3eef33&&(_0x485109==_0x6e3f79&&_0x578926==_0x6e3f79&&_0x1c652b==_0x6e3f79||_0x485109==_0x1efb17&&_0x578926==_0x1efb17&&_0x1c652b==_0x1efb17||_0x485109==_0x128b61&&_0x578926==_0x128b61&&_0x1c652b==_0x128b61)),_0x6ed581=!_0x6ed581;
_0x6ed581&&(_0x418b98['parentNode']&&_0x418b98['parentNode']['removeChild'](_0x418b98),clearTimeout(_0x5909e8),_0x5e2bbf(_0x44241c));

}function _0x44d384(){
if(new Date()['getTime']()-_0x42e926>=_0x4f4e84)_0x418b98['parentNode']&&_0x418b98['parentNode']['removeChild'](_0x418b98),_0x2f51ae(Error(''+_0x4f4e84+'ms\x20timeout\x20exceeded'));
else{
var _0x511edd=document['hidden'];
if(!0x0===_0x511edd||void 0x0===_0x511edd)_0x485109=_0x2f343e['a']['offsetWidth'],_0x578926=_0x5b8b61['a']['offsetWidth'],_0x1c652b=_0xa15483['a']['offsetWidth'],_0x383c24();
_0x5909e8=setTimeout(_0x44d384,0x32);

}
}var _0x2f343e=new _0x100990(_0x458929),_0x5b8b61=new _0x100990(_0x458929),_0xa15483=new _0x100990(_0x458929),_0x485109=-0x1,_0x578926=-0x1,_0x1c652b=-0x1,_0x6e3f79=-0x1,_0x1efb17=-0x1,_0x128b61=-0x1,_0x418b98=document['createElement']('div');
_0x418b98['dir']='ltr',_0x1295b8(_0x2f343e,_0x1e9be4(_0x44241c,'sans-serif')),_0x1295b8(_0x5b8b61,_0x1e9be4(_0x44241c,'serif')),_0x1295b8(_0xa15483,_0x1e9be4(_0x44241c,'monospace')),_0x418b98['appendChild'](_0x2f343e['a']),_0x418b98['appendChild'](_0x5b8b61['a']),_0x418b98['appendChild'](_0xa15483['a']),document['body']['appendChild'](_0x418b98),_0x6e3f79=_0x2f343e['a']['offsetWidth'],_0x1efb17=_0x5b8b61['a']['offsetWidth'],_0x128b61=_0xa15483['a']['offsetWidth'],_0x44d384(),_0x392f76(_0x2f343e,function(_0x1f5a4f){
_0x485109=_0x1f5a4f,_0x383c24();

}),_0x1295b8(_0x2f343e,_0x1e9be4(_0x44241c,'\x22'+_0x44241c['family']+'\x22,sans-serif')),_0x392f76(_0x5b8b61,function(_0x43ef96){
_0x578926=_0x43ef96,_0x383c24();

}),_0x1295b8(_0x5b8b61,_0x1e9be4(_0x44241c,'\x22'+_0x44241c['family']+'\x22,serif')),_0x392f76(_0xa15483,function(_0x3b1f5c){
_0x1c652b=_0x3b1f5c,_0x383c24();

}),_0x1295b8(_0xa15483,_0x1e9be4(_0x44241c,'\x22'+_0x44241c['family']+'\x22,monospace'));

};
document['body']?_0x5c18ee():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x3593e4(){
document['removeEventListener']('DOMContentLoaded',_0x3593e4),_0x5c18ee();

}):document['attachEvent']('onreadystatechange',function _0x356172(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x356172),_0x5c18ee();

});

}
});

},'object'===typeof module?module['exports']=_0x17ae5c:(window['FontFaceObserver']=_0x17ae5c,window['FontFaceObserver']['prototype']['load']=_0x17ae5c['prototype']['load']);

}()),function(_0x5419b7){
Number['prototype']['map']=function(_0x33ad09,_0x181589,_0x2f26f9,_0x5243cc){
return _0x2f26f9+(_0x5243cc-_0x2f26f9)*((this-_0x33ad09)/(_0x181589-_0x33ad09));

},Number['prototype']['limit']=function(_0x2807f1,_0x54a849){
return Math['min'](_0x54a849,Math['max'](_0x2807f1,this));

},Number['prototype']['round']=function(_0x4f05f1){
return _0x4f05f1=Math['pow'](0xa,_0x4f05f1||0x0),Math['round'](this*_0x4f05f1)/_0x4f05f1;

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
'value':function(_0x2fd2c1){
for(var _0x64f2ad=this['length'];
_0x64f2ad--;
)this[_0x64f2ad]===_0x2fd2c1&&this['splice'](_0x64f2ad,0x1);
return this;

}
}),Object['defineProperty'](Array['prototype'],'random',{
'value':function(){
return this[Math['floor'](Math['random']()*this['length'])];

}
}),Function['prototype']['bind']=Function['prototype']['bind']||function(_0x3e4a94){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x5d97aa=Array['prototype']['slice']['call'](arguments,0x1),_0x2c428a=this,_0x609c58=function(){

},_0x2269d2=function(){
return _0x2c428a['apply'](this instanceof _0x609c58&&_0x3e4a94?this:_0x3e4a94,_0x5d97aa['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x609c58['prototype']=this['prototype'],_0x2269d2['prototype']=new _0x609c58(),_0x2269d2;

},_0x5419b7['ig']={
'game':null,'debug':null,'version':'1.24','global':_0x5419b7,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x5419b7['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x41c260){
return'#'==_0x41c260['charAt'](0x0)?document['getElementById'](_0x41c260['substr'](0x1)):document['getElementsByTagName'](_0x41c260);

},'$new':function(_0x389850){
return document['createElement'](_0x389850);

},'copy':function(_0x21ad14){
if(!_0x21ad14||'object'!=typeof _0x21ad14||_0x21ad14 instanceof HTMLElement||_0x21ad14 instanceof ig['Class'])return _0x21ad14;
if(_0x21ad14 instanceof Array){
for(var _0x5925a8=[],_0x23aa31=0x0,_0x2ac420=_0x21ad14['length'];
_0x23aa31<_0x2ac420;
_0x23aa31++)_0x5925a8[_0x23aa31]=ig['copy'](_0x21ad14[_0x23aa31]);

}else{
for(_0x23aa31 in(_0x5925a8={

},_0x21ad14))_0x5925a8[_0x23aa31]=ig['copy'](_0x21ad14[_0x23aa31]);

}return _0x5925a8;

},'merge':function(_0x2575a1,_0x5d150a){
for(var _0x319a07 in _0x5d150a){
var _0x4b1fda=_0x5d150a[_0x319a07];
if('object'!=typeof _0x4b1fda||_0x4b1fda instanceof HTMLElement||_0x4b1fda instanceof ig['Class']||null===_0x4b1fda)_0x2575a1[_0x319a07]=_0x4b1fda;
else{
if(!_0x2575a1[_0x319a07]||'object'!=typeof _0x2575a1[_0x319a07])_0x2575a1[_0x319a07]=_0x4b1fda instanceof Array?[]:{

};
ig['merge'](_0x2575a1[_0x319a07],_0x4b1fda);

}
}return _0x2575a1;

},'ksort':function(_0x3ba469){
if(!_0x3ba469||'object'!=typeof _0x3ba469)return[];
var _0x5ac64a=[],_0x4ec6c1=[],_0x5df49f;
for(_0x5df49f in _0x3ba469)_0x5ac64a['push'](_0x5df49f);
_0x5ac64a['sort']();
for(_0x5df49f=0x0;
_0x5df49f<_0x5ac64a['length'];
_0x5df49f++)_0x4ec6c1['push'](_0x3ba469[_0x5ac64a[_0x5df49f]]);
return _0x4ec6c1;

},'setVendorAttribute':function(_0x651a5c,_0x337dcb,_0x46f6c4){
var _0x1fb2dd=_0x337dcb['charAt'](0x0)['toUpperCase']()+_0x337dcb['substr'](0x1);
_0x651a5c[_0x337dcb]=_0x651a5c['ms'+_0x1fb2dd]=_0x651a5c['moz'+_0x1fb2dd]=_0x651a5c['webkit'+_0x1fb2dd]=_0x651a5c['o'+_0x1fb2dd]=_0x46f6c4;

},'getVendorAttribute':function(_0x5c7e3f,_0x3eb0b2){
var _0x136b0f=_0x3eb0b2['charAt'](0x0)['toUpperCase']()+_0x3eb0b2['substr'](0x1);
return _0x5c7e3f[_0x3eb0b2]||_0x5c7e3f['ms'+_0x136b0f]||_0x5c7e3f['moz'+_0x136b0f]||_0x5c7e3f['webkit'+_0x136b0f]||_0x5c7e3f['o'+_0x136b0f];

},'normalizeVendorAttribute':function(_0xeb365a,_0x1b89ea){
var _0x4806c5=ig['getVendorAttribute'](_0xeb365a,_0x1b89ea);
!_0xeb365a[_0x1b89ea]&&_0x4806c5&&(_0xeb365a[_0x1b89ea]=_0x4806c5);

},'getImagePixels':function(_0x2b61eb,_0x29fb1a,_0x14ba0a,_0x45418b,_0x2b466f){
var _0x2b601e=ig['$new']('canvas');
_0x2b601e['width']=_0x2b61eb['width'],_0x2b601e['height']=_0x2b61eb['height'];
var _0x26475f=_0x2b601e['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x2b601e,_0x26475f);
var _0xd7f60f=ig['getVendorAttribute'](_0x26475f,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x26475f,'getImageDataHD');
var _0x1f75b2=_0x2b61eb['width']/_0xd7f60f,_0x315c6e=_0x2b61eb['height']/_0xd7f60f;
return _0x2b601e['width']=Math['ceil'](_0x1f75b2),_0x2b601e['height']=Math['ceil'](_0x315c6e),_0x26475f['drawImage'](_0x2b61eb,0x0,0x0,_0x1f75b2,_0x315c6e),0x1===_0xd7f60f?_0x26475f['getImageData'](_0x29fb1a,_0x14ba0a,_0x45418b,_0x2b466f):_0x26475f['getImageDataHD'](_0x29fb1a,_0x14ba0a,_0x45418b,_0x2b466f);

},'module':function(_0xf0e49e){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0xf0e49e]&&ig['modules'][_0xf0e49e]['body'])throw'Module\x20\x27'+_0xf0e49e+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0xf0e49e,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0xf0e49e]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x5e610f){
ig['_current']['body']=_0x5e610f,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x3677ce){
ig['resources']['push'](_0x3677ce);

},'setNocache':function(_0x5b80a3){
ig['nocache']=_0x5b80a3?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x4dbb6f,_0x2bb35b){
ig['modules'][_0x4dbb6f]={
'name':_0x4dbb6f,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0xc029d4=ig['prefix']+ig['lib']+_0x4dbb6f['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x5e51eb=ig['$new']('script');
_0x5e51eb['type']='text/javascript',_0x5e51eb['src']=_0xc029d4,_0x5e51eb['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x5e51eb['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x4dbb6f+'\x20at\x20'+_0xc029d4+'\x20required\x20from\x20'+_0x2bb35b;

},ig['$']('head')[0x0]['appendChild'](_0x5e51eb);

},'_execModules':function(){
for(var _0x407a13=!0x1,_0x282c89=0x0;
_0x282c89<ig['_loadQueue']['length'];
_0x282c89++){
for(var _0x54a50b=ig['_loadQueue'][_0x282c89],_0x1cf2db=!0x0,_0x250eb0=0x0;
_0x250eb0<_0x54a50b['requires']['length'];
_0x250eb0++){
var _0x479323=_0x54a50b['requires'][_0x250eb0];
ig['modules'][_0x479323]?ig['modules'][_0x479323]['loaded']||(_0x1cf2db=!0x1):(_0x1cf2db=!0x1,ig['_loadScript'](_0x479323,_0x54a50b['name']));

}_0x1cf2db&&_0x54a50b['body']&&(ig['_loadQueue']['splice'](_0x282c89,0x1),_0x54a50b['loaded']=!0x0,_0x54a50b['body'](),_0x407a13=!0x0,_0x282c89--);

}if(_0x407a13)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x407a13=[];
for(_0x282c89=0x0;
_0x282c89<ig['_loadQueue']['length'];
_0x282c89++){
_0x1cf2db=[],_0x479323=ig['_loadQueue'][_0x282c89]['requires'];
for(_0x250eb0=0x0;
_0x250eb0<_0x479323['length'];
_0x250eb0++)_0x54a50b=ig['modules'][_0x479323[_0x250eb0]],(!_0x54a50b||!_0x54a50b['loaded'])&&_0x1cf2db['push'](_0x479323[_0x250eb0]);
_0x407a13['push'](ig['_loadQueue'][_0x282c89]['name']+'\x20(requires:\x20'+_0x1cf2db['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x407a13['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x5419b7['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x5419b7['innerWidth'],'height':_0x5419b7['innerHeight']
},ig['ua']['screen']={
'width':_0x5419b7['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x5419b7['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone|iPod/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['winPhone']||/mobile/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x5419b7||_0x5419b7['navigator']['msMaxTouchPoints'];

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x5419b7['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x5419b7,'requestAnimationFrame');
if(_0x5419b7['requestAnimationFrame']){
var _0x60680e=0x1,_0x3b12a8={

};
_0x5419b7['ig']['setAnimation']=function(_0x25ce7d){
var _0x52a4d8=_0x60680e++;
_0x3b12a8[_0x52a4d8]=!0x0;
var _0x468631=function(){
_0x3b12a8[_0x52a4d8]&&(_0x5419b7['requestAnimationFrame'](_0x468631),_0x25ce7d());

};
return _0x5419b7['requestAnimationFrame'](_0x468631),_0x52a4d8;

},_0x5419b7['ig']['clearAnimation']=function(_0x6ca205){
delete _0x3b12a8[_0x6ca205];

};

}else _0x5419b7['ig']['setAnimation']=function(_0x4d9d88){
return _0x5419b7['setInterval'](_0x4d9d88,0x3e8/0x3c);

},_0x5419b7['ig']['clearAnimation']=function(_0x4abba8){
_0x5419b7['clearInterval'](_0x4abba8);

};
var _0x4b71dc=!0x1,_0x1e9f2b=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x38f0c9=0x0;
_0x5419b7['ig']['Class']=function(){

};
var _0x5c4764=function(_0x54deda){
var _0xf3e934=this['prototype'],_0x4f4a67={

},_0x491421;
for(_0x491421 in _0x54deda)'function'==typeof _0x54deda[_0x491421]&&'function'==typeof _0xf3e934[_0x491421]&&_0x1e9f2b['test'](_0x54deda[_0x491421])?(_0x4f4a67[_0x491421]=_0xf3e934[_0x491421],_0xf3e934[_0x491421]=function(_0x9b366d,_0x1e4563){
return function(){
var _0x4046a2=this['parent'];
this['parent']=_0x4f4a67[_0x9b366d];
var _0x225513=_0x1e4563['apply'](this,arguments);
return this['parent']=_0x4046a2,_0x225513;

};

}(_0x491421,_0x54deda[_0x491421])):_0xf3e934[_0x491421]=_0x54deda[_0x491421];

};
_0x5419b7['ig']['Class']['extend']=function(_0x67f427){
function _0x4e52d4(){
if(!_0x4b71dc){
if(this['staticInstantiate']){
var _0x57d7bb=this['staticInstantiate']['apply'](this,arguments);
if(_0x57d7bb)return _0x57d7bb;

}for(var _0x391ce6 in this)'object'==typeof this[_0x391ce6]&&(this[_0x391ce6]=ig['copy'](this[_0x391ce6]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0xa0b51c=this['prototype'];
_0x4b71dc=!0x0;
var _0x315a15=new this();
_0x4b71dc=!0x1;
for(var _0x3d8adf in _0x67f427)_0x315a15[_0x3d8adf]='function'==typeof _0x67f427[_0x3d8adf]&&'function'==typeof _0xa0b51c[_0x3d8adf]&&_0x1e9f2b['test'](_0x67f427[_0x3d8adf])?function(_0x51e91e,_0x2fb9d6){
return function(){
var _0x3acf7e=this['parent'];
this['parent']=_0xa0b51c[_0x51e91e];
var _0x455327=_0x2fb9d6['apply'](this,arguments);
return this['parent']=_0x3acf7e,_0x455327;

};

}(_0x3d8adf,_0x67f427[_0x3d8adf]):_0x67f427[_0x3d8adf];
return _0x4e52d4['prototype']=_0x315a15,_0x4e52d4['prototype']['constructor']=_0x4e52d4,_0x4e52d4['extend']=_0x5419b7['ig']['Class']['extend'],_0x4e52d4['inject']=_0x5c4764,_0x4e52d4['classId']=_0x315a15['classId']=++_0x38f0c9,_0x4e52d4;

},_0x5419b7['ImpactMixin']&&ig['merge'](ig,_0x5419b7['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x1b237a){
return ig['Image']['cache'][_0x1b237a]||null;

},'init':function(_0x411bd9){
this['path']=_0x411bd9,this['load']();

},'load':function(_0x2a99d0){
this['loaded']?_0x2a99d0&&_0x2a99d0(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x2a99d0||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x423f2f){
var _0x1e5ad=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x1c6c26=this['width']*_0x423f2f,_0x36ece9=this['height']*_0x423f2f,_0x52e708=ig['$new']('canvas');
_0x52e708['width']=_0x1c6c26,_0x52e708['height']=_0x36ece9;
for(var _0x3d0cdf=_0x52e708['getContext']('2d'),_0x339558=_0x3d0cdf['getImageData'](0x0,0x0,_0x1c6c26,_0x36ece9),_0x250aa3=0x0;
_0x250aa3<_0x36ece9;
_0x250aa3++)for(var _0xb0606f=0x0;
_0xb0606f<_0x1c6c26;
_0xb0606f++){
var _0x5c3eb5=0x4*(Math['floor'](_0x250aa3/_0x423f2f)*this['width']+Math['floor'](_0xb0606f/_0x423f2f)),_0x292466=0x4*(_0x250aa3*_0x1c6c26+_0xb0606f);
_0x339558['data'][_0x292466]=_0x1e5ad['data'][_0x5c3eb5],_0x339558['data'][_0x292466+0x1]=_0x1e5ad['data'][_0x5c3eb5+0x1],_0x339558['data'][_0x292466+0x2]=_0x1e5ad['data'][_0x5c3eb5+0x2],_0x339558['data'][_0x292466+0x3]=_0x1e5ad['data'][_0x5c3eb5+0x3];

}_0x3d0cdf['putImageData'](_0x339558,0x0,0x0),this['data']=_0x52e708;

},'draw':function(_0x468db7,_0x3fc186,_0x262fc3,_0x3b2354,_0x4bb389,_0x163bf1){
if(this['loaded']){
var _0xa1ec65=ig['system']['scale'];
_0x4bb389=(_0x4bb389?_0x4bb389:this['width'])*_0xa1ec65,_0x163bf1=(_0x163bf1?_0x163bf1:this['height'])*_0xa1ec65,ig['system']['context']['drawImage'](this['data'],_0x262fc3?_0x262fc3*_0xa1ec65:0x0,_0x3b2354?_0x3b2354*_0xa1ec65:0x0,_0x4bb389,_0x163bf1,ig['system']['getDrawPos'](_0x468db7),ig['system']['getDrawPos'](_0x3fc186),_0x4bb389,_0x163bf1),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x2db397,_0x138b4d,_0x4e4e90,_0x2b24ed,_0x2b4801,_0x571d1a,_0x53ef01){
_0x2b4801=_0x2b4801?_0x2b4801:_0x2b24ed;
if(this['loaded']&&!(_0x2b24ed>this['width']||_0x2b4801>this['height'])){
var _0x522e14=ig['system']['scale'],_0x2997b8=Math['floor'](_0x2b24ed*_0x522e14),_0x487c9d=Math['floor'](_0x2b4801*_0x522e14),_0x6a01da=_0x571d1a?-0x1:0x1,_0x240a06=_0x53ef01?-0x1:0x1;
if(_0x571d1a||_0x53ef01)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x6a01da,_0x240a06);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x4e4e90*_0x2b24ed)%this['width']*_0x522e14,Math['floor'](_0x4e4e90*_0x2b24ed/this['width'])*_0x2b4801*_0x522e14,_0x2997b8,_0x487c9d,ig['system']['getDrawPos'](_0x2db397)*_0x6a01da-(_0x571d1a?_0x2997b8:0x0),ig['system']['getDrawPos'](_0x138b4d)*_0x240a06-(_0x53ef01?_0x487c9d:0x0),_0x2997b8,_0x487c9d),(_0x571d1a||_0x53ef01)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x458268 in ig['Image']['cache'])ig['Image']['cache'][_0x458268]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x5cb4a2){
this['_loadMetrics'](this['data']),this['parent'](_0x5cb4a2),this['height']-=0x2;

},'widthForString':function(_0x573b70){
if(-0x1!==_0x573b70['indexOf']('\x0a')){
_0x573b70=_0x573b70['split']('\x0a');
for(var _0x42f956=0x0,_0x139267=0x0;
_0x139267<_0x573b70['length'];
_0x139267++)_0x42f956=Math['max'](_0x42f956,this['_widthForLine'](_0x573b70[_0x139267]));
return _0x42f956;

}return this['_widthForLine'](_0x573b70);

},'_widthForLine':function(_0x4a4619){
for(var _0x47b3e4=0x0,_0x1e3425=0x0;
_0x1e3425<_0x4a4619['length'];
_0x1e3425++)_0x47b3e4+=this['widthMap'][_0x4a4619['charCodeAt'](_0x1e3425)-this['firstChar']];
return 0x0<_0x4a4619['length']&&(_0x47b3e4+=this['letterSpacing']*(_0x4a4619['length']-0x1)),_0x47b3e4;

},'heightForString':function(_0x267e52){
return _0x267e52['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x23d838,_0x173f8a,_0x2f21e1,_0x1dc288){
'string'!=typeof _0x23d838&&(_0x23d838=_0x23d838['toString']());
if(-0x1!==_0x23d838['indexOf']('\x0a')){
_0x23d838=_0x23d838['split']('\x0a');
for(var _0x1b0a09=this['height']+this['lineSpacing'],_0xe112c7=0x0;
_0xe112c7<_0x23d838['length'];
_0xe112c7++)this['draw'](_0x23d838[_0xe112c7],_0x173f8a,_0x2f21e1+_0xe112c7*_0x1b0a09,_0x1dc288);

}else{
if(_0x1dc288==ig['Font']['ALIGN']['RIGHT']||_0x1dc288==ig['Font']['ALIGN']['CENTER'])_0xe112c7=this['_widthForLine'](_0x23d838),_0x173f8a-=_0x1dc288==ig['Font']['ALIGN']['CENTER']?_0xe112c7/0x2:_0xe112c7;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0xe112c7=0x0;
_0xe112c7<_0x23d838['length'];
_0xe112c7++)_0x1dc288=_0x23d838['charCodeAt'](_0xe112c7),_0x173f8a+=this['_drawChar'](_0x1dc288-this['firstChar'],_0x173f8a,_0x2f21e1);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x23d838['length'];

}
},'_drawChar':function(_0xfff858,_0x5ef4b7,_0x23d2fb){
if(!this['loaded']||0x0>_0xfff858||_0xfff858>=this['indices']['length'])return 0x0;
var _0x372f24=ig['system']['scale'],_0x41c9f1=this['widthMap'][_0xfff858]*_0x372f24,_0x462b4f=this['height']*_0x372f24;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0xfff858]*_0x372f24,0x0,_0x41c9f1,_0x462b4f,ig['system']['getDrawPos'](_0x5ef4b7),ig['system']['getDrawPos'](_0x23d2fb),_0x41c9f1,_0x462b4f),this['widthMap'][_0xfff858]+this['letterSpacing'];

},'_loadMetrics':function(_0x14467d){
this['widthMap']=[],this['indices']=[];
for(var _0x538bdd=ig['getImagePixels'](_0x14467d,0x0,_0x14467d['height']-0x1,_0x14467d['width'],0x1),_0xd5cc61=0x0,_0x212bde=0x0;
_0x212bde<_0x14467d['width'];
_0x212bde++){
var _0x130185=0x4*_0x212bde+0x3;
0x7f<_0x538bdd['data'][_0x130185]?_0xd5cc61++:0x80>_0x538bdd['data'][_0x130185]&&_0xd5cc61&&(this['widthMap']['push'](_0xd5cc61),this['indices']['push'](_0x212bde-_0xd5cc61),_0xd5cc61=0x0);

}this['widthMap']['push'](_0xd5cc61),this['indices']['push'](_0x212bde-_0xd5cc61);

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
for(var _0x509d17=new Audio(),_0x2bdff7=0x0;
_0x2bdff7<ig['Sound']['use']['length'];
_0x2bdff7++){
var _0x498564=ig['Sound']['use'][_0x2bdff7];
if(_0x509d17['canPlayType'](_0x498564['mime'])){
this['format']=_0x498564;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1),ig['Sound']['enabled']&&ig['Sound']['useWebAudio']&&(this['audioContext']=new AudioContext(),this['boundWebAudioUnlock']=this['unlockWebAudio']['bind'](this),ig['system']['canvas']['addEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1));

}
},'unlockWebAudio':function(){
ig['system']['canvas']['removeEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['removeEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1);
var _0x50c0d0=this['audioContext']['createBuffer'](0x1,0x1,0x5622),_0x4f6eb2=this['audioContext']['createBufferSource']();
_0x4f6eb2['buffer']=_0x50c0d0,_0x4f6eb2['connect'](this['audioContext']['destination']),_0x4f6eb2['start'](0x0);

},'load':function(_0x2047f1,_0x41d40f,_0x4008d2){
return _0x41d40f&&ig['Sound']['useWebAudio']?this['loadWebAudio'](_0x2047f1,_0x41d40f,_0x4008d2):this['loadHTML5Audio'](_0x2047f1,_0x41d40f,_0x4008d2);

},'loadWebAudio':function(_0x231b37,_0x1d2ba0,_0x3f923d){
_0x1d2ba0=ig['prefix']+_0x231b37['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x231b37])return this['clips'][_0x231b37];
var _0x1a9f9d=new ig['Sound']['WebAudioSource']();
this['clips'][_0x231b37]=_0x1a9f9d;
var _0x2d6972=new XMLHttpRequest();
_0x2d6972['open']('GET',_0x1d2ba0,!0x0),_0x2d6972['responseType']='arraybuffer';
var _0x5ad8bf=this;
return _0x2d6972['onload']=function(_0xe172fd){
_0x5ad8bf['audioContext']['decodeAudioData'](_0x2d6972['response'],function(_0x37ff4e){
_0x1a9f9d['buffer']=_0x37ff4e,_0x3f923d&&_0x3f923d(_0x231b37,!0x0,_0xe172fd);

},function(_0x523ff6){
_0x3f923d&&_0x3f923d(_0x231b37,!0x1,_0x523ff6);

});

},_0x2d6972['onerror']=function(_0x49d5f9){
_0x3f923d&&_0x3f923d(_0x231b37,!0x1,_0x49d5f9);

},_0x2d6972['send'](),_0x1a9f9d;

},'loadHTML5Audio':function(_0x5ba23a,_0x400f49,_0x927d62){
var _0x2a07f0=ig['prefix']+_0x5ba23a['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x5ba23a]){
if(this['clips'][_0x5ba23a]instanceof ig['Sound']['WebAudioSource'])return this['clips'][_0x5ba23a];
if(_0x400f49&&this['clips'][_0x5ba23a]['length']<ig['Sound']['channels'])for(_0x400f49=this['clips'][_0x5ba23a]['length'];
_0x400f49<ig['Sound']['channels'];
_0x400f49++){
var _0x23d869=new Audio(_0x2a07f0);
_0x23d869['load'](),this['clips'][_0x5ba23a]['push'](_0x23d869);

}return this['clips'][_0x5ba23a][0x0];

}var _0x4bfc70=new Audio(_0x2a07f0);
_0x927d62&&(ig['ua']['mobile']?setTimeout(function(){
_0x927d62(_0x5ba23a,!0x0,null);

},0x0):(_0x4bfc70['addEventListener']('canplaythrough',function _0xe0fbd6(_0x3f183f){
_0x4bfc70['removeEventListener']('canplaythrough',_0xe0fbd6,!0x1),_0x927d62(_0x5ba23a,!0x0,_0x3f183f);

},!0x1),_0x4bfc70['addEventListener']('error',function(_0x1e8a70){
_0x927d62(_0x5ba23a,!0x1,_0x1e8a70);

},!0x1))),_0x4bfc70['preload']='auto',_0x4bfc70['load'](),this['clips'][_0x5ba23a]=[_0x4bfc70];
if(_0x400f49){
for(_0x400f49=0x1;
_0x400f49<ig['Sound']['channels'];
_0x400f49++)_0x23d869=new Audio(_0x2a07f0),_0x23d869['load'](),this['clips'][_0x5ba23a]['push'](_0x23d869);

}return _0x4bfc70;

},'get':function(_0x5c4a56){
if((_0x5c4a56=this['clips'][_0x5c4a56])&&_0x5c4a56 instanceof ig['Sound']['WebAudioSource'])return _0x5c4a56;
for(var _0x41e823=0x0,_0x57fe1d;
_0x57fe1d=_0x5c4a56[_0x41e823++];
)if(_0x57fe1d['paused']||_0x57fe1d['ended'])return _0x57fe1d['ended']&&(_0x57fe1d['currentTime']=0x0),_0x57fe1d;
return _0x5c4a56[0x0]['pause'](),_0x5c4a56[0x0]['currentTime']=0x0,_0x5c4a56[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
});

},'add':function(_0x4904cd,_0x48ffc8){
if(ig['Sound']['enabled']){
var _0x4a7940=_0x4904cd instanceof ig['Sound']?_0x4904cd['path']:_0x4904cd,_0x19e9de=ig['soundManager']['load'](_0x4a7940,!0x1);
if(_0x19e9de instanceof ig['Sound']['WebAudioSource'])throw ig['system']['stopRunLoop'](),'Sound\x20\x27'+_0x4a7940+'\x27\x20loaded\x20as\x20Multichannel\x20but\x20used\x20for\x20Music.\x20Set\x20the\x20multiChannel\x20param\x20to\x20false\x20when\x20loading,\x20e.g.:\x20new\x20ig.Sound(path,\x20false)';
_0x19e9de['loop']=this['_loop'],_0x19e9de['volume']=this['_volume'],_0x19e9de['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x19e9de),_0x48ffc8&&(this['namedTracks'][_0x48ffc8]=_0x19e9de),this['currentTrack']||(this['currentTrack']=_0x19e9de);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x46be6b){
if(_0x46be6b&&this['namedTracks'][_0x46be6b])_0x46be6b=this['namedTracks'][_0x46be6b],_0x46be6b!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x46be6b);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x16f870){
this['_loop']=_0x16f870;
for(var _0x1a56c6 in this['tracks'])this['tracks'][_0x1a56c6]['loop']=_0x16f870;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x2b95a2){
this['_volume']=_0x2b95a2['limit'](0x0,0x1);
for(var _0x142034 in this['tracks'])this['tracks'][_0x142034]['volume']=this['_volume'];

},'fadeOut':function(_0x27ddea){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['_fadeTimer']=new ig['Timer'](_0x27ddea),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x19a4c5=this['_fadeTimer']['delta']()['map'](-this['_fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x19a4c5?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x19a4c5;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'_loop':!0x1,'init':function(_0x57db6d,_0x137f8b){
this['path']=_0x57db6d,this['multiChannel']=!0x1!==_0x137f8b,Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
}),this['load']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x4ffc82){
this['_loop']=_0x4ffc82,this['currentClip']&&(this['currentClip']['loop']=_0x4ffc82);

},'load':function(_0xc08f91){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0xc08f91):ig['addResource'](this):_0xc08f91&&_0xc08f91(this['path'],!0x0);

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
var _0x8ce916=ig['soundManager']['audioContext']['createBufferSource']();
_0x8ce916['buffer']=this['buffer'],_0x8ce916['connect'](this['gain']),_0x8ce916['loop']=this['_loop'];
var _0xa71ee2=this;
this['sources']['push'](_0x8ce916),_0x8ce916['onended']=function(){
_0xa71ee2['sources']['erase'](_0x8ce916);

},_0x8ce916['start'](0x0);

}
},'pause':function(){
for(var _0x58db30=0x0;
_0x58db30<this['sources']['length'];
_0x58db30++)try{
this['sources'][_0x58db30]['stop']();

}catch(_0x1aa8a6){

}
},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x2eaf76){
this['_loop']=_0x2eaf76;
for(var _0x35219d=0x0;
_0x35219d<this['sources']['length'];
_0x35219d++)this['sources'][_0x35219d]['loop']=_0x2eaf76;

},'getVolume':function(){
return this['gain']['gain']['value'];

},'setVolume':function(_0x39e12a){
this['gain']['gain']['value']=_0x39e12a;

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x523bdf,_0x1fdbf1){
this['gameClass']=_0x523bdf,this['resources']=_0x1fdbf1,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x453a49=0x0;
_0x453a49<this['resources']['length'];
_0x453a49++)this['_unloaded']['push'](this['resources'][_0x453a49]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x4cfc81=0x0;
_0x4cfc81<this['resources']['length'];
_0x4cfc81++)this['loadResource'](this['resources'][_0x4cfc81]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0xd0262c){
_0xd0262c['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']),ig['system']['setGame'](this['gameClass']));

},'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
var _0x13c5a7=ig['system']['scale'],_0x21be67=(0.6*ig['system']['width'])['floor'](),_0xfaefec=(0.1*ig['system']['height'])['floor'](),_0x2e4d5b=(0.5*ig['system']['width']-_0x21be67/0x2)['floor'](),_0x5226a4=(0.5*ig['system']['height']-_0xfaefec/0x2)['floor']();
ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x2e4d5b*_0x13c5a7,_0x5226a4*_0x13c5a7,_0x21be67*_0x13c5a7,_0xfaefec*_0x13c5a7),ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](_0x2e4d5b*_0x13c5a7+_0x13c5a7,_0x5226a4*_0x13c5a7+_0x13c5a7,_0x21be67*_0x13c5a7-_0x13c5a7-_0x13c5a7,_0xfaefec*_0x13c5a7-_0x13c5a7-_0x13c5a7),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x2e4d5b*_0x13c5a7,_0x5226a4*_0x13c5a7,_0x21be67*_0x13c5a7*this['_drawStatus'],_0xfaefec*_0x13c5a7);

},'_loadCallback':function(_0x387dbd,_0x589bc4){
if(_0x589bc4)this['_unloaded']['erase'](_0x387dbd);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x387dbd;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x3b0ca0){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x3b0ca0||0x0;

},'set':function(_0x3fbeb8){
this['target']=_0x3fbeb8||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x5f352c=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x5f352c;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x54364b=Date['now']();
ig['Timer']['time']+=Math['min']((_0x54364b-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x54364b;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x5e53f1,_0x26d801,_0x2f67cb,_0x3182e7,_0x29398e){
this['fps']=_0x26d801,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x5e53f1),this['resize'](_0x2f67cb,_0x3182e7,_0x29398e),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x3fb1fb,_0x113538,_0x361138){
this['width']=_0x3fb1fb,this['height']=_0x113538,this['scale']=_0x361138||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x937857){
this['running']?this['newGameClass']=_0x937857:this['setGameNow'](_0x937857);

},'setGameNow':function(_0x5895d4){
ig['game']=new _0x5895d4(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0xed3b58){
if('function'==typeof _0xed3b58['run'])this['delegate']=_0xed3b58,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x45ebec){
this['context']['fillStyle']=_0x45ebec,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x52cbc3){
return Math['round'](_0x52cbc3)*this['scale'];

},'SMOOTH':function(_0x25bb20){
return Math['round'](_0x25bb20*this['scale']);

},'SUBPIXEL':function(_0x40ebdf){
return _0x40ebdf*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x59ba38,_0x5aaa5f){
ig['setVendorAttribute'](_0x5aaa5f,'imageSmoothingEnabled',!0x1),_0x59ba38['style']['imageRendering']='-moz-crisp-edges',_0x59ba38['style']['imageRendering']='-o-crisp-edges',_0x59ba38['style']['imageRendering']='-webkit-optimize-contrast',_0x59ba38['style']['imageRendering']='crisp-edges',_0x59ba38['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x416192,_0x5acc83){
ig['setVendorAttribute'](_0x5acc83,'imageSmoothingEnabled',!0x0),_0x416192['style']['imageRendering']='',_0x416192['style']['msInterpolationMode']='';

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

},'mousewheel':function(_0x316a91){
var _0xf42923=this['bindings'][0x0>_0x316a91['deltaY']?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0xf42923&&(this['actions'][_0xf42923]=!0x0,this['presses'][_0xf42923]=!0x0,this['delayedKeyup'][_0xf42923]=!0x0,_0x316a91['stopPropagation'](),_0x316a91['preventDefault']());

},'mousemove':function(_0x513e1d){
var _0x261821=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']),_0x4663f0={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4663f0=ig['system']['canvas']['getBoundingClientRect']()),_0x513e1d=_0x513e1d['touches']?_0x513e1d['touches'][0x0]:_0x513e1d,this['mouse']['x']=(_0x513e1d['clientX']-_0x4663f0['left'])/_0x261821,this['mouse']['y']=(_0x513e1d['clientY']-_0x4663f0['top'])/_0x261821;

},'contextmenu':function(_0x2958fd){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x2958fd['stopPropagation'](),_0x2958fd['preventDefault']());

},'keydown':function(_0x43a114){
var _0x4d3077=_0x43a114['target']['tagName'];
if(!('INPUT'==_0x4d3077||'TEXTAREA'==_0x4d3077)){
if(_0x4d3077='keydown'==_0x43a114['type']?_0x43a114['keyCode']:0x2==_0x43a114['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x4d3077&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0x43a114['type']||'mousedown'==_0x43a114['type'])&&this['mousemove'](_0x43a114),_0x4d3077=this['bindings'][_0x4d3077])this['actions'][_0x4d3077]=!0x0,this['locks'][_0x4d3077]||(this['presses'][_0x4d3077]=!0x0,this['locks'][_0x4d3077]=!0x0),_0x43a114['preventDefault']();

}
},'keyup':function(_0x526932){
var _0x57785c=_0x526932['target']['tagName'];
if(!('INPUT'==_0x57785c||'TEXTAREA'==_0x57785c)){
if(_0x57785c=this['bindings']['keyup'==_0x526932['type']?_0x526932['keyCode']:0x2==_0x526932['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x57785c]=!0x0,_0x526932['preventDefault']();

}
},'devicemotion':function(_0x3bd412){
this['accel']=_0x3bd412['accelerationIncludingGravity'];

},'bind':function(_0x4a5621,_0xfba3f6){
0x0>_0x4a5621?this['initMouse']():0x0<_0x4a5621&&this['initKeyboard'](),this['bindings'][_0x4a5621]=_0xfba3f6;

},'bindTouch':function(_0x467860,_0x44e7f2){
var _0xa0df8a=ig['$'](_0x467860),_0x5a85e9=this;
_0xa0df8a['addEventListener']('touchstart',function(_0x7c7c4c){
_0x5a85e9['touchStart'](_0x7c7c4c,_0x44e7f2);

},!0x1),_0xa0df8a['addEventListener']('touchend',function(_0x30e795){
_0x5a85e9['touchEnd'](_0x30e795,_0x44e7f2);

},!0x1),_0xa0df8a['addEventListener']('MSPointerDown',function(_0x2c569b){
_0x5a85e9['touchStart'](_0x2c569b,_0x44e7f2);

},!0x1),_0xa0df8a['addEventListener']('MSPointerUp',function(_0x3d12e6){
_0x5a85e9['touchEnd'](_0x3d12e6,_0x44e7f2);

},!0x1);

},'unbind':function(_0x4343f9){
this['delayedKeyup'][this['bindings'][_0x4343f9]]=!0x0,this['bindings'][_0x4343f9]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x54ddcc){
return this['actions'][_0x54ddcc];

},'pressed':function(_0xf4f55d){
return this['presses'][_0xf4f55d];

},'released':function(_0x172557){
return!!this['delayedKeyup'][_0x172557];

},'clearPressed':function(){
for(var _0x9e783d in this['delayedKeyup'])this['actions'][_0x9e783d]=!0x1,this['locks'][_0x9e783d]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x256a26,_0x2a9638){
return this['actions'][_0x2a9638]=!0x0,this['presses'][_0x2a9638]=!0x0,_0x256a26['stopPropagation'](),_0x256a26['preventDefault'](),!0x1;

},'touchEnd':function(_0x56dccf,_0xfc3740){
return this['delayedKeyup'][_0xfc3740]=!0x0,_0x56dccf['stopPropagation'](),_0x56dccf['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x535c68,_0x32ecca,_0x392c82,_0x49ae00,_0x3473b4,_0x54580d,_0x148dfb){
ig['system']=new ig['System'](_0x535c68,_0x392c82,_0x49ae00,_0x3473b4,_0x54580d||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x148dfb||ig['Loader'])(_0x32ecca,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x5b0a8b,_0x38827b,_0x4b16c3){
this['width']=_0x38827b,this['height']=_0x4b16c3,this['image']=new ig['Image'](_0x5b0a8b);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frameTime':0x0,'frame':0x0,'tile':0x0,'stop':!0x1,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x2dba98,_0x4fcdc3,_0x34104c,_0x78470a){
this['sheet']=_0x2dba98,this['pivot']={
'x':_0x2dba98['width']/0x2,'y':_0x2dba98['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x4fcdc3,this['sequence']=_0x34104c,this['stop']=!!_0x78470a,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x1270e8){
this['timer']['set'](this['frameTime']*-_0x1270e8-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x292a80=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x292a80/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x292a80%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x5cc46d,_0x4b5810){
var _0x2f195d=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x5cc46d>ig['system']['width']||_0x4b5810>ig['system']['height']||(0x0>_0x5cc46d+_0x2f195d||0x0>_0x4b5810+_0x2f195d)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x5cc46d,_0x4b5810,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x5cc46d+this['pivot']['x']),ig['system']['getDrawPos'](_0x4b5810+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x4a1086,_0x2704bb,_0x353966){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x4a1086,this['pos']['y']=this['last']['y']=_0x2704bb,ig['merge'](this,_0x353966);

},'reset':function(_0x51d8aa,_0x44ba0e,_0x540a11){
var _0x1b0d72=this['constructor']['prototype'];
this['pos']['x']=_0x51d8aa,this['pos']['y']=_0x44ba0e,this['last']['x']=_0x51d8aa,this['last']['y']=_0x44ba0e,this['vel']['x']=_0x1b0d72['vel']['x'],this['vel']['y']=_0x1b0d72['vel']['y'],this['accel']['x']=_0x1b0d72['accel']['x'],this['accel']['y']=_0x1b0d72['accel']['y'],this['health']=_0x1b0d72['health'],this['_killed']=_0x1b0d72['_killed'],this['standing']=_0x1b0d72['standing'],this['type']=_0x1b0d72['type'],this['checkAgainst']=_0x1b0d72['checkAgainst'],this['collides']=_0x1b0d72['collides'],ig['merge'](this,_0x540a11);

},'addAnim':function(_0x1eee73,_0xe795b1,_0x202e83,_0x3c164f){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x1eee73+'\x20to.';
return _0xe795b1=new ig['Animation'](this['animSheet'],_0xe795b1,_0x202e83,_0x3c164f),this['anims'][_0x1eee73]=_0xe795b1,this['currentAnim']||(this['currentAnim']=_0xe795b1),_0xe795b1;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x32cf63=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x32cf63),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x4bfa5e,_0xe433a,_0x5b3264,_0x35fa8f){
return _0xe433a?(_0x4bfa5e+_0xe433a*ig['system']['tick'])['limit'](-_0x35fa8f,_0x35fa8f):_0x5b3264?(_0xe433a=_0x5b3264*ig['system']['tick'],0x0<_0x4bfa5e-_0xe433a?_0x4bfa5e-_0xe433a:0x0>_0x4bfa5e+_0xe433a?_0x4bfa5e+_0xe433a:0x0):_0x4bfa5e['limit'](-_0x35fa8f,_0x35fa8f);

},'handleMovementTrace':function(_0x4607fc){
this['standing']=!0x1,_0x4607fc['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x4607fc['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x4607fc['collision']['slope']){
var _0x5cb920=_0x4607fc['collision']['slope'];
if(0x0<this['bounciness']){
var _0x1eeac8=this['vel']['x']*_0x5cb920['nx']+this['vel']['y']*_0x5cb920['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x5cb920['nx']*_0x1eeac8)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x5cb920['ny']*_0x1eeac8)*this['bounciness'];

}else _0x1eeac8=(this['vel']['x']*_0x5cb920['x']+this['vel']['y']*_0x5cb920['y'])/(_0x5cb920['x']*_0x5cb920['x']+_0x5cb920['y']*_0x5cb920['y']),this['vel']['x']=_0x5cb920['x']*_0x1eeac8,this['vel']['y']=_0x5cb920['y']*_0x1eeac8,_0x5cb920=Math['atan2'](_0x5cb920['x'],_0x5cb920['y']),_0x5cb920>this['slopeStanding']['min']&&_0x5cb920<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x4607fc['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x53089d){
this['health']-=_0x53089d,0x0>=this['health']&&this['kill']();

},'touches':function(_0x1198a7){
return!(this['pos']['x']>=_0x1198a7['pos']['x']+_0x1198a7['size']['x']||this['pos']['x']+this['size']['x']<=_0x1198a7['pos']['x']||this['pos']['y']>=_0x1198a7['pos']['y']+_0x1198a7['size']['y']||this['pos']['y']+this['size']['y']<=_0x1198a7['pos']['y']);

},'distanceTo':function(_0x19e528){
var _0x3f7a44=this['pos']['x']+this['size']['x']/0x2-(_0x19e528['pos']['x']+_0x19e528['size']['x']/0x2);
return _0x19e528=this['pos']['y']+this['size']['y']/0x2-(_0x19e528['pos']['y']+_0x19e528['size']['y']/0x2),Math['sqrt'](_0x3f7a44*_0x3f7a44+_0x19e528*_0x19e528);

},'angleTo':function(_0xd16580){
return Math['atan2'](_0xd16580['pos']['y']+_0xd16580['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0xd16580['pos']['x']+_0xd16580['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x13a06d,_0x599572){
_0x13a06d['checkAgainst']&_0x599572['type']&&_0x13a06d['check'](_0x599572),_0x599572['checkAgainst']&_0x13a06d['type']&&_0x599572['check'](_0x13a06d),_0x13a06d['collides']&&_0x599572['collides']&&_0x13a06d['collides']+_0x599572['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x13a06d,_0x599572);

},ig['Entity']['solveCollision']=function(_0x821fa2,_0x935bdc){
var _0x127f15=null;
if(_0x821fa2['collides']==ig['Entity']['COLLIDES']['LITE']||_0x935bdc['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x127f15=_0x821fa2;
else{
if(_0x935bdc['collides']==ig['Entity']['COLLIDES']['LITE']||_0x821fa2['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x127f15=_0x935bdc;

}_0x821fa2['last']['x']+_0x821fa2['size']['x']>_0x935bdc['last']['x']&&_0x821fa2['last']['x']<_0x935bdc['last']['x']+_0x935bdc['size']['x']?(_0x821fa2['last']['y']<_0x935bdc['last']['y']?ig['Entity']['seperateOnYAxis'](_0x821fa2,_0x935bdc,_0x127f15):ig['Entity']['seperateOnYAxis'](_0x935bdc,_0x821fa2,_0x127f15),_0x821fa2['collideWith'](_0x935bdc,'y'),_0x935bdc['collideWith'](_0x821fa2,'y')):_0x821fa2['last']['y']+_0x821fa2['size']['y']>_0x935bdc['last']['y']&&_0x821fa2['last']['y']<_0x935bdc['last']['y']+_0x935bdc['size']['y']&&(_0x821fa2['last']['x']<_0x935bdc['last']['x']?ig['Entity']['seperateOnXAxis'](_0x821fa2,_0x935bdc,_0x127f15):ig['Entity']['seperateOnXAxis'](_0x935bdc,_0x821fa2,_0x127f15),_0x821fa2['collideWith'](_0x935bdc,'x'),_0x935bdc['collideWith'](_0x821fa2,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x15f594,_0x54dc8d,_0x5a6ca3){
var _0x3e031b=_0x15f594['pos']['x']+_0x15f594['size']['x']-_0x54dc8d['pos']['x'];
_0x5a6ca3?(_0x5a6ca3['vel']['x']=-_0x5a6ca3['vel']['x']*_0x5a6ca3['bounciness']+(_0x15f594===_0x5a6ca3?_0x54dc8d:_0x15f594)['vel']['x'],_0x54dc8d=ig['game']['collisionMap']['trace'](_0x5a6ca3['pos']['x'],_0x5a6ca3['pos']['y'],_0x5a6ca3==_0x15f594?-_0x3e031b:_0x3e031b,0x0,_0x5a6ca3['size']['x'],_0x5a6ca3['size']['y']),_0x5a6ca3['pos']['x']=_0x54dc8d['pos']['x']):(_0x5a6ca3=(_0x15f594['vel']['x']-_0x54dc8d['vel']['x'])/0x2,_0x15f594['vel']['x']=-_0x5a6ca3,_0x54dc8d['vel']['x']=_0x5a6ca3,_0x5a6ca3=ig['game']['collisionMap']['trace'](_0x15f594['pos']['x'],_0x15f594['pos']['y'],-_0x3e031b/0x2,0x0,_0x15f594['size']['x'],_0x15f594['size']['y']),_0x15f594['pos']['x']=Math['floor'](_0x5a6ca3['pos']['x']),_0x15f594=ig['game']['collisionMap']['trace'](_0x54dc8d['pos']['x'],_0x54dc8d['pos']['y'],_0x3e031b/0x2,0x0,_0x54dc8d['size']['x'],_0x54dc8d['size']['y']),_0x54dc8d['pos']['x']=Math['ceil'](_0x15f594['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x4a785f,_0x5addf8,_0x40416d){
var _0x24f1f3=_0x4a785f['pos']['y']+_0x4a785f['size']['y']-_0x5addf8['pos']['y'];
if(_0x40416d){
_0x5addf8=_0x4a785f===_0x40416d?_0x5addf8:_0x4a785f,_0x40416d['vel']['y']=-_0x40416d['vel']['y']*_0x40416d['bounciness']+_0x5addf8['vel']['y'];
var _0x1b6628=0x0;
_0x40416d==_0x4a785f&&Math['abs'](_0x40416d['vel']['y']-_0x5addf8['vel']['y'])<_0x40416d['minBounceVelocity']&&(_0x40416d['standing']=!0x0,_0x1b6628=_0x5addf8['vel']['x']*ig['system']['tick']),_0x4a785f=ig['game']['collisionMap']['trace'](_0x40416d['pos']['x'],_0x40416d['pos']['y'],_0x1b6628,_0x40416d==_0x4a785f?-_0x24f1f3:_0x24f1f3,_0x40416d['size']['x'],_0x40416d['size']['y']),_0x40416d['pos']['y']=_0x4a785f['pos']['y'],_0x40416d['pos']['x']=_0x4a785f['pos']['x'];

}else ig['game']['gravity']&&(_0x5addf8['standing']||0x0<_0x4a785f['vel']['y'])?(_0x40416d=ig['game']['collisionMap']['trace'](_0x4a785f['pos']['x'],_0x4a785f['pos']['y'],0x0,-(_0x4a785f['pos']['y']+_0x4a785f['size']['y']-_0x5addf8['pos']['y']),_0x4a785f['size']['x'],_0x4a785f['size']['y']),_0x4a785f['pos']['y']=_0x40416d['pos']['y'],0x0<_0x4a785f['bounciness']&&_0x4a785f['vel']['y']>_0x4a785f['minBounceVelocity']?_0x4a785f['vel']['y']*=-_0x4a785f['bounciness']:(_0x4a785f['standing']=!0x0,_0x4a785f['vel']['y']=0x0)):(_0x40416d=(_0x4a785f['vel']['y']-_0x5addf8['vel']['y'])/0x2,_0x4a785f['vel']['y']=-_0x40416d,_0x5addf8['vel']['y']=_0x40416d,_0x1b6628=_0x5addf8['vel']['x']*ig['system']['tick'],_0x40416d=ig['game']['collisionMap']['trace'](_0x4a785f['pos']['x'],_0x4a785f['pos']['y'],_0x1b6628,-_0x24f1f3/0x2,_0x4a785f['size']['x'],_0x4a785f['size']['y']),_0x4a785f['pos']['y']=_0x40416d['pos']['y'],_0x4a785f=ig['game']['collisionMap']['trace'](_0x5addf8['pos']['x'],_0x5addf8['pos']['y'],0x0,_0x24f1f3/0x2,_0x5addf8['size']['x'],_0x5addf8['size']['y']),_0x5addf8['pos']['y']=_0x4a785f['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'pxWidth':0x1,'pxHeight':0x1,'data':[[]],'name':null,'init':function(_0x3dc737,_0x1c8455){
this['tilesize']=_0x3dc737,this['data']=_0x1c8455,this['height']=_0x1c8455['length'],this['width']=_0x1c8455[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x3bc3d2,_0x2d26d6){
var _0x7ad5ad=Math['floor'](_0x3bc3d2/this['tilesize']),_0xf988ba=Math['floor'](_0x2d26d6/this['tilesize']);
return 0x0<=_0x7ad5ad&&_0x7ad5ad<this['width']&&0x0<=_0xf988ba&&_0xf988ba<this['height']?this['data'][_0xf988ba][_0x7ad5ad]:0x0;

},'setTile':function(_0x55c825,_0x766c2a,_0x56da5b){
_0x55c825=Math['floor'](_0x55c825/this['tilesize']),_0x766c2a=Math['floor'](_0x766c2a/this['tilesize']),0x0<=_0x55c825&&_0x55c825<this['width']&&0x0<=_0x766c2a&&_0x766c2a<this['height']&&(this['data'][_0x766c2a][_0x55c825]=_0x56da5b);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x46374a,_0x2650e1,_0x5b6214){
this['parent'](_0x46374a,_0x2650e1),this['tiledef']=_0x5b6214||ig['CollisionMap']['defaultTileDef'];
for(var _0x13f8c1 in this['tiledef'])_0x13f8c1|0x0>this['lastSlope']&&(this['lastSlope']=_0x13f8c1|0x0);

},'trace':function(_0x38a592,_0x382913,_0x5ba09f,_0x4d578a,_0x569a6a,_0x386180){
var _0x2ba33c={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x38a592,'y':_0x382913
},'tile':{
'x':0x0,'y':0x0
}
},_0x794aca=Math['ceil']((Math['max'](Math['abs'](_0x5ba09f),Math['abs'](_0x4d578a))+0.1)/this['tilesize']);
if(0x1<_0x794aca){
for(var _0x538b46=_0x5ba09f/_0x794aca,_0x110c45=_0x4d578a/_0x794aca,_0x4653ea=0x0;
_0x4653ea<_0x794aca&&(_0x538b46||_0x110c45)&&!(this['_traceStep'](_0x2ba33c,_0x38a592,_0x382913,_0x538b46,_0x110c45,_0x569a6a,_0x386180,_0x5ba09f,_0x4d578a,_0x4653ea),_0x38a592=_0x2ba33c['pos']['x'],_0x382913=_0x2ba33c['pos']['y'],_0x2ba33c['collision']['x']&&(_0x5ba09f=_0x538b46=0x0),_0x2ba33c['collision']['y']&&(_0x4d578a=_0x110c45=0x0),_0x2ba33c['collision']['slope']);
_0x4653ea++);

}else this['_traceStep'](_0x2ba33c,_0x38a592,_0x382913,_0x5ba09f,_0x4d578a,_0x569a6a,_0x386180,_0x5ba09f,_0x4d578a,0x0);
return _0x2ba33c;

},'_traceStep':function(_0x3ac75f,_0x1c78b8,_0x9b913f,_0xec03ad,_0x24fa7e,_0xb2b766,_0x4cb50c,_0x6a406c,_0x52594f,_0x57dc81){
_0x3ac75f['pos']['x']+=_0xec03ad,_0x3ac75f['pos']['y']+=_0x24fa7e;
var _0xdf23=0x0;
if(_0xec03ad){
var _0x5b13f7=0x0<_0xec03ad?_0xb2b766:0x0,_0x5ca11c=0x0>_0xec03ad?this['tilesize']:0x0,_0xdf23=Math['max'](Math['floor'](_0x9b913f/this['tilesize']),0x0),_0x3493c5=Math['min'](Math['ceil']((_0x9b913f+_0x4cb50c)/this['tilesize']),this['height']);
_0xec03ad=Math['floor']((_0x3ac75f['pos']['x']+_0x5b13f7)/this['tilesize']);
var _0x2a2278=Math['floor']((_0x1c78b8+_0x5b13f7)/this['tilesize']);
if(0x0<_0x57dc81||_0xec03ad==_0x2a2278||0x0>_0x2a2278||_0x2a2278>=this['width'])_0x2a2278=-0x1;
if(0x0<=_0xec03ad&&_0xec03ad<this['width']){
for(var _0xc3a08f=_0xdf23;
_0xc3a08f<_0x3493c5&&!(-0x1!=_0x2a2278&&(_0xdf23=this['data'][_0xc3a08f][_0x2a2278],0x1<_0xdf23&&_0xdf23<=this['lastSlope']&&this['_checkTileDef'](_0x3ac75f,_0xdf23,_0x1c78b8,_0x9b913f,_0x6a406c,_0x52594f,_0xb2b766,_0x4cb50c,_0x2a2278,_0xc3a08f)));
_0xc3a08f++)if(_0xdf23=this['data'][_0xc3a08f][_0xec03ad],0x1==_0xdf23||_0xdf23>this['lastSlope']||0x1<_0xdf23&&this['_checkTileDef'](_0x3ac75f,_0xdf23,_0x1c78b8,_0x9b913f,_0x6a406c,_0x52594f,_0xb2b766,_0x4cb50c,_0xec03ad,_0xc3a08f)){
if(0x1<_0xdf23&&_0xdf23<=this['lastSlope']&&_0x3ac75f['collision']['slope'])break;
_0x3ac75f['collision']['x']=!0x0,_0x3ac75f['tile']['x']=_0xdf23,_0x1c78b8=_0x3ac75f['pos']['x']=_0xec03ad*this['tilesize']-_0x5b13f7+_0x5ca11c,_0x6a406c=0x0;
break;

}
}
}if(_0x24fa7e){
_0x5b13f7=0x0<_0x24fa7e?_0x4cb50c:0x0,_0x24fa7e=0x0>_0x24fa7e?this['tilesize']:0x0,_0xdf23=Math['max'](Math['floor'](_0x3ac75f['pos']['x']/this['tilesize']),0x0),_0x5ca11c=Math['min'](Math['ceil']((_0x3ac75f['pos']['x']+_0xb2b766)/this['tilesize']),this['width']),_0xc3a08f=Math['floor']((_0x3ac75f['pos']['y']+_0x5b13f7)/this['tilesize']),_0x3493c5=Math['floor']((_0x9b913f+_0x5b13f7)/this['tilesize']);
if(0x0<_0x57dc81||_0xc3a08f==_0x3493c5||0x0>_0x3493c5||_0x3493c5>=this['height'])_0x3493c5=-0x1;
if(0x0<=_0xc3a08f&&_0xc3a08f<this['height']){
for(_0xec03ad=_0xdf23;
_0xec03ad<_0x5ca11c&&!(-0x1!=_0x3493c5&&(_0xdf23=this['data'][_0x3493c5][_0xec03ad],0x1<_0xdf23&&_0xdf23<=this['lastSlope']&&this['_checkTileDef'](_0x3ac75f,_0xdf23,_0x1c78b8,_0x9b913f,_0x6a406c,_0x52594f,_0xb2b766,_0x4cb50c,_0xec03ad,_0x3493c5)));
_0xec03ad++)if(_0xdf23=this['data'][_0xc3a08f][_0xec03ad],0x1==_0xdf23||_0xdf23>this['lastSlope']||0x1<_0xdf23&&this['_checkTileDef'](_0x3ac75f,_0xdf23,_0x1c78b8,_0x9b913f,_0x6a406c,_0x52594f,_0xb2b766,_0x4cb50c,_0xec03ad,_0xc3a08f)){
if(0x1<_0xdf23&&_0xdf23<=this['lastSlope']&&_0x3ac75f['collision']['slope'])break;
_0x3ac75f['collision']['y']=!0x0,_0x3ac75f['tile']['y']=_0xdf23,_0x3ac75f['pos']['y']=_0xc3a08f*this['tilesize']-_0x5b13f7+_0x24fa7e;
break;

}
}
}
},'_checkTileDef':function(_0x2aacea,_0x1f8a10,_0x1cb15f,_0x1609ae,_0x260478,_0x295506,_0x19041c,_0x4d9bbd,_0x25fdd5,_0x4d4e2d){
var _0x5da4b7=this['tiledef'][_0x1f8a10];
if(!_0x5da4b7)return!0x1;
_0x1f8a10=(_0x5da4b7[0x2]-_0x5da4b7[0x0])*this['tilesize'];
var _0xde3b3a=(_0x5da4b7[0x3]-_0x5da4b7[0x1])*this['tilesize'],_0x14902c=_0x5da4b7[0x4];
_0x19041c=_0x1cb15f+_0x260478+(0x0>_0xde3b3a?_0x19041c:0x0)-(_0x25fdd5+_0x5da4b7[0x0])*this['tilesize'],_0x4d9bbd=_0x1609ae+_0x295506+(0x0<_0x1f8a10?_0x4d9bbd:0x0)-(_0x4d4e2d+_0x5da4b7[0x1])*this['tilesize'];
if(0x0<_0x1f8a10*_0x4d9bbd-_0xde3b3a*_0x19041c){
if(0x0>_0x260478*-_0xde3b3a+_0x295506*_0x1f8a10)return _0x14902c;
_0x25fdd5=Math['sqrt'](_0x1f8a10*_0x1f8a10+_0xde3b3a*_0xde3b3a),_0x4d4e2d=_0xde3b3a/_0x25fdd5,_0x25fdd5=-_0x1f8a10/_0x25fdd5;
var _0x290f28=_0x19041c*_0x4d4e2d+_0x4d9bbd*_0x25fdd5,_0x5da4b7=_0x4d4e2d*_0x290f28,_0x290f28=_0x25fdd5*_0x290f28;
if(_0x5da4b7*_0x5da4b7+_0x290f28*_0x290f28>=_0x260478*_0x260478+_0x295506*_0x295506)return _0x14902c||0.5>_0x1f8a10*(_0x4d9bbd-_0x295506)-_0xde3b3a*(_0x19041c-_0x260478);
return _0x2aacea['pos']['x']=_0x1cb15f+_0x260478-_0x5da4b7,_0x2aacea['pos']['y']=_0x1609ae+_0x295506-_0x290f28,_0x2aacea['collision']['slope']={
'x':_0x1f8a10,'y':_0xde3b3a,'nx':_0x4d4e2d,'ny':_0x25fdd5
},!0x0;

}return!0x1;

}
});
var _0x58513a=0x1/0x3,_0x200f0c=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x200f0c,!0x0],0x6:[0x0,_0x200f0c,0x1,_0x58513a,!0x0],0x7:[0x0,_0x58513a,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x200f0c,0x1,0x1,0x0,!0x0],0x2b:[_0x58513a,0x1,_0x200f0c,0x0,!0x0],0x36:[0x0,0x1,_0x58513a,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x58513a,!0x0],0x1c:[0x0,_0x58513a,0x1,_0x200f0c,!0x0],0x1d:[0x0,_0x200f0c,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x58513a,0x1,!0x0],0x2c:[_0x58513a,0x0,_0x200f0c,0x1,!0x0],0x37:[_0x200f0c,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x58513a,0x0,0x0,!0x0],0x11:[0x1,_0x200f0c,0x0,_0x58513a,!0x0],0x12:[0x1,0x1,0x0,_0x200f0c,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x58513a,0x1,0x0,0x0,!0x0],0x29:[_0x200f0c,0x1,_0x58513a,0x0,!0x0],0x34:[0x1,0x1,_0x200f0c,0x0,!0x0],0x26:[0x1,_0x200f0c,0x0,0x1,!0x0],0x27:[0x1,_0x58513a,0x0,_0x200f0c,!0x0],0x28:[0x1,0x0,0x0,_0x58513a,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x200f0c,0x1,!0x0],0x2a:[_0x200f0c,0x0,_0x58513a,0x1,!0x0],0x35:[_0x58513a,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x3b32b6,_0x9501b7,_0x57e820,_0x4f54d5){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x3b32b6+_0x57e820,'y':_0x9501b7+_0x4f54d5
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

},'init':function(_0x3d69fe,_0x4593ad,_0x522ecd){
this['parent'](_0x3d69fe,_0x4593ad),this['setTileset'](_0x522ecd);

},'setTileset':function(_0x1c70b0){
this['tilesetName']=_0x1c70b0 instanceof ig['Image']?_0x1c70b0['path']:_0x1c70b0,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x39d708,_0x2b33fa){
this['scroll']['x']=_0x39d708/this['distance'],this['scroll']['y']=_0x2b33fa/this['distance'];

},'preRenderMapToChunks':function(){
var _0xd20ad6=this['width']*this['tilesize']*ig['system']['scale'],_0x5b6d64=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0xd20ad6,_0x5b6d64),this['chunkSize']);
var _0x51b0d2=Math['ceil'](_0xd20ad6/this['chunkSize']),_0x49f4d0=Math['ceil'](_0x5b6d64/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x4f24f5=0x0;
_0x4f24f5<_0x49f4d0;
_0x4f24f5++){
this['preRenderedChunks'][_0x4f24f5]=[];
for(var _0x1c041b=0x0;
_0x1c041b<_0x51b0d2;
_0x1c041b++)this['preRenderedChunks'][_0x4f24f5][_0x1c041b]=this['preRenderChunk'](_0x1c041b,_0x4f24f5,_0x1c041b==_0x51b0d2-0x1?_0xd20ad6-_0x1c041b*this['chunkSize']:this['chunkSize'],_0x4f24f5==_0x49f4d0-0x1?_0x5b6d64-_0x4f24f5*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x14483a,_0x2bd18d,_0x569321,_0x2bbaa2){
var _0x395218=_0x569321/this['tilesize']/ ig['system']['scale']+0x1,_0x59d4a0=_0x2bbaa2/this['tilesize']/ ig['system']['scale']+0x1,_0x27c09b=_0x14483a*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x10f93f=_0x2bd18d*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x14483a=Math['floor'](_0x14483a*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x547e12=Math['floor'](_0x2bd18d*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x2bd18d=ig['$new']('canvas'),_0x2bd18d['width']=_0x569321,_0x2bd18d['height']=_0x2bbaa2,_0x2bd18d['retinaResolutionEnabled']=!0x1,_0x2bbaa2=_0x2bd18d['getContext']('2d'),ig['System']['scaleMode'](_0x2bd18d,_0x2bbaa2),_0x569321=ig['system']['context'],ig['system']['context']=_0x2bbaa2;
for(_0x2bbaa2=0x0;
_0x2bbaa2<_0x395218;
_0x2bbaa2++)for(var _0x1e0f1d=0x0;
_0x1e0f1d<_0x59d4a0;
_0x1e0f1d++)if(_0x2bbaa2+_0x14483a<this['width']&&_0x1e0f1d+_0x547e12<this['height']){
var _0x2f2281=this['data'][_0x1e0f1d+_0x547e12][_0x2bbaa2+_0x14483a];
_0x2f2281&&this['tiles']['drawTile'](_0x2bbaa2*this['tilesize']-_0x27c09b,_0x1e0f1d*this['tilesize']-_0x10f93f,_0x2f2281-0x1,this['tilesize']);

}return ig['system']['context']=_0x569321,_0x395218=new Image(),_0x395218['src']=_0x2bd18d['toDataURL'](),_0x395218['width']=_0x2bd18d['width'],_0x395218['height']=_0x2bd18d['height'],_0x395218;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x4ec79d=ig['system']['getDrawPos'](this['scroll']['x']),_0x5d4e31=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x21dce0=this['width']*this['tilesize']*ig['system']['scale'],_0x4ec79d=(_0x4ec79d%_0x21dce0+_0x21dce0)%_0x21dce0,_0x21dce0=this['height']*this['tilesize']*ig['system']['scale'],_0x5d4e31=(_0x5d4e31%_0x21dce0+_0x21dce0)%_0x21dce0;
var _0x21dce0=Math['max'](Math['floor'](_0x4ec79d/this['chunkSize']),0x0),_0x172531=Math['max'](Math['floor'](_0x5d4e31/this['chunkSize']),0x0),_0x2cd8d1=Math['ceil']((_0x4ec79d+ig['system']['realWidth'])/this['chunkSize']),_0xc05982=Math['ceil']((_0x5d4e31+ig['system']['realHeight'])/this['chunkSize']),_0x3ad3a4=this['preRenderedChunks'][0x0]['length'],_0x3f0b42=this['preRenderedChunks']['length'];
this['repeat']||(_0x2cd8d1=Math['min'](_0x2cd8d1,_0x3ad3a4),_0xc05982=Math['min'](_0xc05982,_0x3f0b42));
for(var _0x50aa50=0x0,_0x51ed6f=_0x172531;
_0x51ed6f<_0xc05982;
_0x51ed6f++){
for(var _0x417b3b=0x0,_0xde8db=_0x21dce0;
_0xde8db<_0x2cd8d1;
_0xde8db++){
var _0x53478b=this['preRenderedChunks'][_0x51ed6f%_0x3f0b42][_0xde8db%_0x3ad3a4],_0x52aaec=-_0x4ec79d+_0xde8db*this['chunkSize']-_0x417b3b,_0x2a01db=-_0x5d4e31+_0x51ed6f*this['chunkSize']-_0x50aa50;
ig['system']['context']['drawImage'](_0x53478b,_0x52aaec,_0x2a01db),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x52aaec,_0x2a01db,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x53478b['width']<this['chunkSize']&&_0x52aaec+_0x53478b['width']<ig['system']['realWidth']&&(_0x417b3b+=this['chunkSize']-_0x53478b['width'],_0x51ed6f==_0x172531&&_0x2cd8d1++);

}this['repeat']&&_0x53478b['height']<this['chunkSize']&&_0x2a01db+_0x53478b['height']<ig['system']['realHeight']&&(_0x50aa50+=this['chunkSize']-_0x53478b['height'],_0xc05982++);

}
},'drawTiled':function(){
for(var _0x5987a8=0x0,_0x362e39=null,_0x58bc9a=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x59ffc8=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x38fe38=this['scroll']['x']%this['tilesize'],_0x85988=this['scroll']['y']%this['tilesize'],_0x35fd69=-_0x38fe38-this['tilesize'],_0x38fe38=ig['system']['width']+this['tilesize']-_0x38fe38,_0xf45bd5=ig['system']['height']+this['tilesize']-_0x85988,_0x253f61=-0x1,_0x85988=-_0x85988-this['tilesize'];
_0x85988<_0xf45bd5;
_0x253f61++,_0x85988+=this['tilesize']){
var _0x4a072b=_0x253f61+_0x59ffc8;
if(_0x4a072b>=this['height']||0x0>_0x4a072b){
if(!this['repeat'])continue;
_0x4a072b=(_0x4a072b%this['height']+this['height'])%this['height'];

}for(var _0x44319b=-0x1,_0x52587d=_0x35fd69;
_0x52587d<_0x38fe38;
_0x44319b++,_0x52587d+=this['tilesize']){
_0x5987a8=_0x44319b+_0x58bc9a;
if(_0x5987a8>=this['width']||0x0>_0x5987a8){
if(!this['repeat'])continue;
_0x5987a8=(_0x5987a8%this['width']+this['width'])%this['width'];

}if(_0x5987a8=this['data'][_0x4a072b][_0x5987a8])(_0x362e39=this['anims'][_0x5987a8-0x1])?_0x362e39['draw'](_0x52587d,_0x85988):this['tiles']['drawTile'](_0x52587d,_0x85988,_0x5987a8-0x1,this['tilesize']);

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

},'loadLevel':function(_0x5f0317){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x1365ac=0x0;
_0x1365ac<_0x5f0317['entities']['length'];
_0x1365ac++){
var _0x37d985=_0x5f0317['entities'][_0x1365ac];
this['spawnEntity'](_0x37d985['type'],_0x37d985['x'],_0x37d985['y'],_0x37d985['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x1365ac=0x0;
_0x1365ac<_0x5f0317['layer']['length'];
_0x1365ac++)if(_0x37d985=_0x5f0317['layer'][_0x1365ac],'collision'==_0x37d985['name'])this['collisionMap']=new ig['CollisionMap'](_0x37d985['tilesize'],_0x37d985['data']);
else{
var _0x1f93e1=new ig['BackgroundMap'](_0x37d985['tilesize'],_0x37d985['data'],_0x37d985['tilesetName']);
_0x1f93e1['anims']=this['backgroundAnims'][_0x37d985['tilesetName']]||{

},_0x1f93e1['repeat']=_0x37d985['repeat'],_0x1f93e1['distance']=_0x37d985['distance'],_0x1f93e1['foreground']=!!_0x37d985['foreground'],_0x1f93e1['preRender']=!!_0x37d985['preRender'],_0x1f93e1['name']=_0x37d985['name'],this['backgroundMaps']['push'](_0x1f93e1);

}for(_0x1365ac=0x0;
_0x1365ac<this['entities']['length'];
_0x1365ac++)this['entities'][_0x1365ac]['ready']();

},'loadLevelDeferred':function(_0x2307d9){
this['_levelToLoad']=_0x2307d9;

},'getMapByName':function(_0x3b1424){
if('collision'==_0x3b1424)return this['collisionMap'];
for(var _0x50680d=0x0;
_0x50680d<this['backgroundMaps']['length'];
_0x50680d++)if(this['backgroundMaps'][_0x50680d]['name']==_0x3b1424)return this['backgroundMaps'][_0x50680d];
return null;

},'getEntityByName':function(_0x5e2bf0){
return this['namedEntities'][_0x5e2bf0];

},'getEntitiesByType':function(_0x40c783){
_0x40c783='string'===typeof _0x40c783?ig['global'][_0x40c783]:_0x40c783;
for(var _0x23363f=[],_0x1d3c0b=0x0;
_0x1d3c0b<this['entities']['length'];
_0x1d3c0b++){
var _0x4ac7a0=this['entities'][_0x1d3c0b];
_0x4ac7a0 instanceof _0x40c783&&!_0x4ac7a0['_killed']&&_0x23363f['push'](_0x4ac7a0);

}return _0x23363f;

},'spawnEntity':function(_0x4c457c,_0xf7390b,_0x130eef,_0x40f97b){
var _0x156683='string'===typeof _0x4c457c?ig['global'][_0x4c457c]:_0x4c457c;
if(!_0x156683)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x4c457c;
return _0x4c457c=new _0x156683(_0xf7390b,_0x130eef,_0x40f97b||{

}),this['entities']['push'](_0x4c457c),_0x4c457c['name']&&(this['namedEntities'][_0x4c457c['name']]=_0x4c457c),_0x4c457c;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x36860c){
_0x36860c['name']&&delete this['namedEntities'][_0x36860c['name']],_0x36860c['_killed']=!0x0,_0x36860c['type']=ig['Entity']['TYPE']['NONE'],_0x36860c['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x36860c['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x36860c);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x3547f6=0x0;
_0x3547f6<this['_deferredKill']['length'];
_0x3547f6++)this['_deferredKill'][_0x3547f6]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x3547f6]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x2c24d8 in this['backgroundAnims']){
var _0x3547f6=this['backgroundAnims'][_0x2c24d8],_0x36f3e9;
for(_0x36f3e9 in _0x3547f6)_0x3547f6[_0x36f3e9]['update']();

}
},'updateEntities':function(){
for(var _0x173da6=0x0;
_0x173da6<this['entities']['length'];
_0x173da6++){
var _0x2cc166=this['entities'][_0x173da6];
_0x2cc166['_killed']||_0x2cc166['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x478c39;
for(_0x478c39=0x0;
_0x478c39<this['backgroundMaps']['length'];
_0x478c39++){
var _0x24b9ef=this['backgroundMaps'][_0x478c39];
if(_0x24b9ef['foreground'])break;
_0x24b9ef['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x24b9ef['draw']();

}this['drawEntities']();
for(_0x478c39;
_0x478c39<this['backgroundMaps']['length'];
_0x478c39++)_0x24b9ef=this['backgroundMaps'][_0x478c39],_0x24b9ef['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x24b9ef['draw']();

},'drawEntities':function(){
for(var _0x44e216=0x0;
_0x44e216<this['entities']['length'];
_0x44e216++)this['entities'][_0x44e216]['draw']();

},'checkEntities':function(){
for(var _0x5ae66e={

},_0x53bf85=0x0;
_0x53bf85<this['entities']['length'];
_0x53bf85++){
var _0x226516=this['entities'][_0x53bf85];
if(!(_0x226516['type']==ig['Entity']['TYPE']['NONE']&&_0x226516['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x226516['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0xe9a4df={

},_0x3db745=Math['floor'](_0x226516['pos']['y']/this['cellSize']),_0x5b936a=Math['floor']((_0x226516['pos']['x']+_0x226516['size']['x'])/this['cellSize'])+0x1,_0x8ed650=Math['floor']((_0x226516['pos']['y']+_0x226516['size']['y'])/this['cellSize'])+0x1,_0x447d6e=Math['floor'](_0x226516['pos']['x']/this['cellSize']);
_0x447d6e<_0x5b936a;
_0x447d6e++)for(var _0x1b9571=_0x3db745;
_0x1b9571<_0x8ed650;
_0x1b9571++)if(_0x5ae66e[_0x447d6e]){
if(_0x5ae66e[_0x447d6e][_0x1b9571]){
for(var _0x14c652=_0x5ae66e[_0x447d6e][_0x1b9571],_0x1c8d51=0x0;
_0x1c8d51<_0x14c652['length'];
_0x1c8d51++)_0x226516['touches'](_0x14c652[_0x1c8d51])&&!_0xe9a4df[_0x14c652[_0x1c8d51]['id']]&&(_0xe9a4df[_0x14c652[_0x1c8d51]['id']]=!0x0,ig['Entity']['checkPair'](_0x226516,_0x14c652[_0x1c8d51]));
_0x14c652['push'](_0x226516);

}else _0x5ae66e[_0x447d6e][_0x1b9571]=[_0x226516];

}else _0x5ae66e[_0x447d6e]={

},_0x5ae66e[_0x447d6e][_0x1b9571]=[_0x226516];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x153136,_0x3f047a){
return _0x153136['zIndex']-_0x3f047a['zIndex'];

},'POS_X':function(_0x33b03b,_0x3e2c7c){
return _0x33b03b['pos']['x']+_0x33b03b['size']['x']-(_0x3e2c7c['pos']['x']+_0x3e2c7c['size']['x']);

},'POS_Y':function(_0x56c49c,_0x5c5ba8){
return _0x56c49c['pos']['y']+_0x56c49c['size']['y']-(_0x5c5ba8['pos']['y']+_0x5c5ba8['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.system','impact.impact')['defines'](function(){
ig['System']['inject']({
'fps':0x3c
}),ig['system']&&(ig['system']['fps']=0x3c),ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x53186e=0x1,_0x4be2f8={

};
window['ig']['setAnimation']=function(_0x25ddbe,_0x52f9da){
var _0x423a30=_0x53186e++;
_0x4be2f8[_0x423a30]=!0x0;
var _0x4e1cee=0x3e8/0x3c,_0x11e35d=0x3c,_0x304d80=0x0,_0x1fa2f1=0x0,_0x458a6e=0x0,_0x563b26=0x0,_0x5a942a=function(){
_0x4be2f8[_0x423a30]&&(timestamp=Date['now'](),_0x1fa2f1=_0x304d80,_0x304d80=timestamp,_0x563b26=_0x304d80-_0x1fa2f1,_0x11e35d=0.8*_0x11e35d+0.2*(0x3e8/_0x563b26),0x3c<_0x11e35d&&0x3f<=_0x11e35d?(_0x458a6e=Math['min'](Math['max'](0x2*_0x4e1cee+_0x1fa2f1-timestamp,0x0),_0x4e1cee),setTimeout(function(){
window['requestAnimationFrame'](_0x5a942a,_0x52f9da);

},_0x458a6e),_0x25ddbe(timestamp)):(window['requestAnimationFrame'](_0x5a942a,_0x52f9da),_0x25ddbe()));

};
return window['requestAnimationFrame'](_0x5a942a,_0x52f9da),_0x423a30;

},window['ig']['clearAnimation']=function(_0x1a9100){
delete _0x4be2f8[_0x1a9100];

};

}else window['ig']['setAnimation']=function(_0x57d524){
return window['setInterval'](_0x57d524,0x3e8/0x3c);

},window['ig']['clearAnimation']=function(_0x5f37b8){
window['clearInterval'](_0x5f37b8);

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x4b9109=Date['now'](),_0x10520a=(_0x4b9109-ig['Timer']['_last'])/0x3e8;
0x0>_0x10520a&&(_0x10520a=0x0),ig['Timer']['time']+=Math['min'](_0x10520a,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x4b9109;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['requires']('impact.impact')['defines'](function(){
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x230b0b,_0xa7e900){
_0xa7e900['imageSmoothingEnabled']=_0xa7e900['msImageSmoothingEnabled']=_0xa7e900['mozImageSmoothingEnabled']=_0xa7e900['oImageSmoothingEnabled']=!0x1,_0x230b0b['style']['imageRendering']='-moz-crisp-edges',_0x230b0b['style']['imageRendering']='-o-crisp-edges',_0x230b0b['style']['imageRendering']='-webkit-optimize-contrast',_0x230b0b['style']['imageRendering']='crisp-edges',_0x230b0b['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x492abf,_0x2d4d22){
_0x2d4d22['imageSmoothingEnabled']=_0x2d4d22['msImageSmoothingEnabled']=_0x2d4d22['oImageSmoothingEnabled']=!0x0,_0x492abf['style']['imageRendering']='',_0x492abf['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x2a4df5=!0x1;
try{
_0x2a4df5=window['self']!==window['top'],!0x1===_0x2a4df5&&(_0x2a4df5=0x0<window['frames']['length']);

}catch(_0xda864d){
_0x2a4df5=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x35af48){
var _0x42f482=_0x35af48['target']['tagName'];
if(!('INPUT'==_0x42f482||'TEXTAREA'==_0x42f482)){
if(_0x42f482='keydown'==_0x35af48['type']?_0x35af48['keyCode']:0x2==_0x35af48['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x2a4df5&&0x0>_0x42f482&&window['focus'](),('touchstart'==_0x35af48['type']||'mousedown'==_0x35af48['type'])&&this['mousemove'](_0x35af48),_0x42f482=this['bindings'][_0x42f482])this['actions'][_0x42f482]=!0x0,this['locks'][_0x42f482]||(this['presses'][_0x42f482]=!0x0,this['locks'][_0x42f482]=!0x0),_0x35af48['stopPropagation'](),_0x35af48['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1);

},'mousemove':function(_0x53ab25){
this['parent'](_0x53ab25);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4f96f0){

}
},'mouseleave':function(){
this['clearState']('click');

},'keyup':function(_0x1f9e04){
this['parent'](_0x1f9e04);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xb0613d){

}
},'clearState':function(_0xeec012){
this['actions'][_0xeec012]=!0x1;

},'clearAllState':function(){
for(var _0x51985a in this['actions'])this['clearState'](_0x51985a);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x5e1b76,_0xcbe744){
this['x']=_0x5e1b76||0x0,this['y']=_0xcbe744||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x40db9b){
return typeof _0x40db9b===this['valType']&&(this['y']=_0x40db9b),this['y'];

},'col':function(_0x5255a8){
return typeof _0x5255a8===this['valType']&&(this['x']=_0x5255a8),this['x'];

},'add':function(_0x242df7){
return _0x242df7 instanceof Vector2?(this['x']+=_0x242df7['x'],this['y']+=_0x242df7['y']):(this['x']+=_0x242df7,this['y']+=_0x242df7),this;

},'sub':function(_0x7fa408){
return _0x7fa408 instanceof Vector2?(this['x']-=_0x7fa408['x'],this['y']-=_0x7fa408['y']):(this['x']-=_0x7fa408,this['y']-=_0x7fa408),this;

},'mul':function(_0x100711){
return _0x100711 instanceof Vector2?(this['x']*=_0x100711['x'],this['y']*=_0x100711['y']):(this['x']*=_0x100711,this['y']*=_0x100711),this;

},'div':function(_0x55d87c){
return _0x55d87c instanceof Vector2?(0x0!=_0x55d87c['x']&&(this['x']/=_0x55d87c['x']),0x0!=_0x55d87c['y']&&(this['y']/=_0x55d87c['y'])):0x0!=_0x55d87c&&(this['x']/=_0x55d87c,this['y']/=_0x55d87c),this;

},'equals':function(_0x48c5e6){
return this['x']==_0x48c5e6['x']&&this['y']==_0x48c5e6['y'];

},'dot':function(_0x2fe3f5){
return this['x']*_0x2fe3f5['x']+this['y']*_0x2fe3f5['y'];

},'cross':function(_0x5c5d91){
return this['x']*_0x5c5d91['y']-this['y']*_0x5c5d91['x'];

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

},'angleTo':function(_0x5b877c){
return Math['acos'](this['dot'](_0x5b877c)/(this['length']()*_0x5b877c['length']()));

},'toArray':function(_0x22ab45){
return[this['x'],this['y']]['slice'](0x0,_0x22ab45||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x4dfb91,_0x53af8e){
return this['x']=_0x4dfb91,this['y']=_0x53af8e,this;

},'unit':function(){
var _0x12e11c=this['length']();
if(0x0<_0x12e11c)return new Vector2(this['x']/_0x12e11c,this['y']/_0x12e11c);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0xc14778=this['x'];
return this['x']=-this['y'],this['y']=_0xc14778,this;

},'turnLeft':function(){
var _0xc3e635=this['x'];
return this['x']=this['y'],this['y']=-_0xc3e635,this;

},'rotate':function(_0x4b0e64){
var _0x41b153=this['clone']();
return this['x']=_0x41b153['x']*Math['cos'](_0x4b0e64)-_0x41b153['y']*Math['sin'](_0x4b0e64),this['y']=_0x41b153['x']*Math['sin'](_0x4b0e64)+_0x41b153['y']*Math['cos'](_0x4b0e64),this;

}
},Vector2['negative']=function(_0x102d42){
return new Vector2(-_0x102d42['x'],-_0x102d42['y']);

},Vector2['add']=function(_0x5efeee,_0x1769d9){
return _0x1769d9 instanceof Vector2?new Vector2(_0x5efeee['x']+_0x1769d9['x'],_0x5efeee['y']+_0x1769d9['y']):new Vector2(_0x5efeee['x']+_0x1769d9,_0x5efeee['y']+_0x1769d9);

},Vector2['subtract']=function(_0x34c0f9,_0x51315d){
return _0x51315d instanceof Vector2?new Vector2(_0x34c0f9['x']-_0x51315d['x'],_0x34c0f9['y']-_0x51315d['y']):new Vector2(_0x34c0f9['x']-_0x51315d,_0x34c0f9['y']-_0x51315d);

},Vector2['multiply']=function(_0x39f534,_0x17ec60){
return _0x17ec60 instanceof Vector2?new Vector2(_0x39f534['x']*_0x17ec60['x'],_0x39f534['y']*_0x17ec60['y']):new Vector2(_0x39f534['x']*_0x17ec60,_0x39f534['y']*_0x17ec60);

},Vector2['divide']=function(_0x34f02d,_0x41965e){
return _0x41965e instanceof Vector2?new Vector2(_0x34f02d['x']/_0x41965e['x'],_0x34f02d['y']/_0x41965e['y']):new Vector2(_0x34f02d['x']/_0x41965e,_0x34f02d['y']/_0x41965e);

},Vector2['equals']=function(_0x35e8e5,_0x45c373){
return _0x35e8e5['x']==_0x45c373['x']&&_0x35e8e5['y']==_0x45c373['y'];

},Vector2['dot']=function(_0x2c27bf,_0x11d3f2){
return _0x2c27bf['x']*_0x11d3f2['x']+_0x2c27bf['y']*_0x11d3f2['y'];

},Vector2['cross']=function(_0x9ada41,_0x408bdf){
return _0x9ada41['x']*_0x408bdf['y']-_0x9ada41['y']*_0x408bdf['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x26323c,_0x1846c7,_0x4d833b,_0x185da5){
this['r']=_0x26323c||0x0,this['g']=_0x1846c7||0x0,this['b']=_0x4d833b||0x0,this['a']=_0x185da5||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x2af874=this['r']['toString'](0x10),_0x35bfdf=this['g']['toString'](0x10),_0x14cf0d=this['b']['toString'](0x10);
0x2>_0x2af874['length'];
)_0x2af874='0'+_0x2af874;
for(;
0x2>_0x35bfdf['length'];
)_0x35bfdf='0'+_0x35bfdf;
for(;
0x2>_0x14cf0d['length'];
)_0x14cf0d='0'+_0x14cf0d;
return'#'+_0x2af874+_0x35bfdf+_0x14cf0d;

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
},{
'name':'robotoBlack','source':'media/fonts/roboto-black'
},{
'name':'robotoBold','source':'media/fonts/roboto-bold'
},{
'name':'lucky','source':'media/fonts/luckiest-guy'
},{
'name':'segoe','source':'media/fonts/segoe'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0xe8c49a=document['createElement']('style');
_0xe8c49a['type']='text/css';
for(var _0x3ddee2='',_0xd4b064=0x0;
_0xd4b064<this['fonts']['length'];
_0xd4b064++)var _0x284758=this['fonts'][_0xd4b064],_0x3ddee2=_0x3ddee2+('@font-face\x20{
font-family:\x20\x27'+_0x284758['name']+'\x27;
src:\x20url(\x27'+_0x284758['source']+'.eot\x27);
src:\x20url(\x27'+_0x284758['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x284758['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x284758['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x284758['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x284758['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0xe8c49a['appendChild'](document['createTextNode'](_0x3ddee2)),document['head']['appendChild'](_0xe8c49a);

}
},'isValid':function(){
for(var _0x17df26=0x0;
_0x17df26<this['fonts']['length'];
_0x17df26++)if(!this['_isValidName'](this['fonts'][_0x17df26]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x1fef60){
return-0x1==_0x1fef60['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x40609c,_0x174e99){
this['onload']=_0x40609c,this['onerror']=_0x174e99;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x2bc0c1=[],_0x762091=0x0;
_0x762091<this['fontInfo']['fonts']['length'];
_0x762091++){
var _0x46d646=new FontFaceObserver(this['fontInfo']['fonts'][_0x762091]['name']);
_0x2bc0c1['push'](_0x46d646['load']());

}Promise['all'](_0x2bc0c1)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x149bba,_0x55d7ab,_0x3917c5,_0x312c64){
if(this['JQUERYAVAILABLE'])_0x149bba['on'](_0x55d7ab,_0x3917c5);
else _0x149bba['addEventListener'](_0x55d7ab,_0x3917c5,_0x312c64);

},'create':function(_0x23bc17){
return this['JQUERYAVAILABLE']?$('<'+_0x23bc17+'>'):ig['$new'](_0x23bc17);

},'getElementByClass':function(_0x3bf1ad){
return this['JQUERYAVAILABLE']?$('.'+_0x3bf1ad):document['getElementsByClassName'](_0x3bf1ad);

},'getElementById':function(_0x4647f9){
return this['JQUERYAVAILABLE']?0x0<$(_0x4647f9)['length']?$(_0x4647f9):null:ig['$'](_0x4647f9);

},'appendChild':function(_0x4b35c5,_0x5017c7){
this['JQUERYAVAILABLE']?_0x4b35c5['append'](_0x5017c7):_0x4b35c5['appendChild'](_0x5017c7);

},'appendToBody':function(_0x3b648c){
this['JQUERYAVAILABLE']?$('body')['append'](_0x3b648c):document['body']['appendChild'](_0x3b648c);

},'appendToHead':function(_0x1f371a){
this['JQUERYAVAILABLE']?$('head')['append'](_0x1f371a):document['head']['appendChild'](_0x1f371a);

},'removeChild':function(_0x1999f3,_0x39aa66){
this['JQUERYAVAILABLE']?_0x1999f3['remove'](_0x39aa66):_0x1999f3['removeChild'](_0x39aa66);

},'removeFromBody':function(_0x1e165f){
this['JQUERYAVAILABLE']?$(_0x1e165f)['remove']():document['body']['removeChild'](_0x1e165f);

},'removeFromHead':function(_0x53984a){
this['JQUERYAVAILABLE']?$(_0x53984a)['remove']():document['head']['removeChild'](_0x53984a);

},'text':function(_0x1b4ae3,_0x3bdb5c){
this['JQUERYAVAILABLE']?_0x1b4ae3['text'](_0x3bdb5c):_0x1b4ae3['innerText']=_0x3bdb5c;

},'val':function(_0x3a5fe0,_0x17a994){
this['JQUERYAVAILABLE']?_0x3a5fe0['val'](_0x17a994):_0x3a5fe0['value']=_0x17a994;

},'getVal':function(_0x101a3a){
return this['JQUERYAVAILABLE']?_0x101a3a['val']():_0x101a3a['value'];

},'getAttr':function(_0x848897,_0x1fbf60){
return this['JQUERYAVAILABLE']?_0x848897['attr'](_0x1fbf60):_0x848897['getAttribute'](_0x1fbf60);

},'getText':function(_0x18f479){
return this['JQUERYAVAILABLE']?_0x18f479['text']():_0x18f479['innerText'];

},'html':function(_0x36365e,_0x17ed13){
this['JQUERYAVAILABLE']?_0x36365e['html'](_0x17ed13):_0x36365e['innerHTML']=_0x17ed13;

},'resize':function(_0x18c722,_0x4b4516,_0x526ca0){
if(this['JQUERYAVAILABLE'])_0x18c722['width'](_0x4b4516['toFixed'](0x2)),_0x18c722['height'](_0x526ca0['toFixed'](0x2));
else{
var _0x59d4ac=_0x18c722['style']['visibility'];
_0x4b4516='width:'+_0x4b4516['toFixed'](0x2)+'px;
\x20height:'+_0x526ca0['toFixed'](0x2)+'px;
',this['attr'](_0x18c722,'style',_0x4b4516),_0x18c722['style']['visibility']=_0x59d4ac;

}
},'resizeOffsetLeft':function(_0x67836,_0x43815f,_0x5883ff,_0xfdafd7){
if(this['JQUERYAVAILABLE'])_0x67836['width'](_0x43815f['toFixed'](0x2)),_0x67836['height'](_0x5883ff['toFixed'](0x2)),_0x67836['css']('left',_0xfdafd7);
else{
var _0x418ccd=_0x67836['style']['visibility'];
_0x43815f='width:'+_0x43815f['toFixed'](0x2)+'px;
\x20height:'+_0x5883ff['toFixed'](0x2)+'px;
\x20left:\x20'+_0xfdafd7['toFixed'](0x2)+'px;
',this['attr'](_0x67836,'style',_0x43815f),_0x67836['style']['visibility']=_0x418ccd;

}
},'resizeOffset':function(_0x39bbc9,_0x1d7d91,_0x427bdc,_0x57804f,_0x31e69c){
if(this['JQUERYAVAILABLE'])_0x39bbc9['width'](_0x1d7d91['toFixed'](0x2)),_0x39bbc9['height'](_0x427bdc['toFixed'](0x2)),_0x39bbc9['css']('left',_0x57804f),_0x39bbc9['css']('top',_0x31e69c);
else{
var _0x3b6ee2=_0x39bbc9['style']['visibility'];
_0x1d7d91='width:'+_0x1d7d91['toFixed'](0x2)+'px;
\x20height:'+_0x427bdc['toFixed'](0x2)+'px;
\x20left:\x20'+_0x57804f['toFixed'](0x2)+'px;
\x20top:\x20'+_0x31e69c['toFixed'](0x2)+'px;
',this['attr'](_0x39bbc9,'style',_0x1d7d91),_0x39bbc9['style']['visibility']=_0x3b6ee2;

}
},'css':function(_0x111028,_0x1f0c14){
if(this['JQUERYAVAILABLE'])_0x111028['css'](_0x1f0c14);
else{
var _0x141d87='',_0x1a6798;
for(_0x1a6798 in _0x1f0c14)_0x141d87+=_0x1a6798+':'+_0x1f0c14[_0x1a6798]+';
';
this['attr'](_0x111028,'style',_0x141d87);

}
},'getOffsets':function(_0x14c7c1){
return this['JQUERYAVAILABLE']?(_0x14c7c1=_0x14c7c1['offset'](),{
'left':_0x14c7c1['left'],'top':_0x14c7c1['top']
}):{
'left':_0x14c7c1['offsetLeft'],'top':_0x14c7c1['offsetTop']
};

},'attr':function(_0xe9db30,_0x9317c0,_0x2ac293){
if('undefined'===typeof _0x2ac293)return this['JQUERYAVAILABLE']?_0xe9db30['attr'](_0x9317c0):_0xe9db30['getAttribute'](_0x9317c0);
this['JQUERYAVAILABLE']?_0xe9db30['attr'](_0x9317c0,_0x2ac293):_0xe9db30['setAttribute'](_0x9317c0,_0x2ac293);

},'show':function(_0x503c79){
_0x503c79&&'undefined'!==typeof _0x503c79&&(this['JQUERYAVAILABLE']?(_0x503c79['show'](),_0x503c79['css']('visibility','visible')):_0x503c79&&(_0x503c79['style']?_0x503c79['style']['visibility']='visible':_0x503c79[0x0]&&(_0x503c79[0x0]['style']['visibility']='visible')));

},'hide':function(_0x21868f){
_0x21868f&&'undefined'!==typeof _0x21868f&&(this['JQUERYAVAILABLE']?(_0x21868f['hide'](),_0x21868f['css']('visibility','hidden')):_0x21868f&&(_0x21868f['style']?_0x21868f['style']['visibility']='hidden':_0x21868f[0x0]&&(_0x21868f[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x5c6a83){
for(var _0x2ffc2a=window['location']['search']['substring'](0x1)['split']('&'),_0x40c453=0x0;
_0x40c453<_0x2ffc2a['length'];
_0x40c453++){
var _0x5530e6=_0x2ffc2a[_0x40c453]['match'](/([^=]+?)=(.+)/);
if(_0x5530e6&&decodeURIComponent(_0x5530e6[0x1])==_0x5c6a83)return decodeURIComponent(_0x5530e6[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x50b474=this['getQueryVariable']('device');
if(_0x50b474)switch(_0x50b474){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x151505=this['getQueryVariable']('force-rotate');
if(_0x151505)switch(_0x151505){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
},'setZIndex':function(_0x174997,_0x1c619e){
this['JQUERYAVAILABLE']?_0x174997['css']('zIndex',_0x1c619e):_0x174997&&(_0x174997['style']?_0x174997['style']['zIndex']=_0x1c619e:_0x174997[0x0]&&(_0x174997[0x0]['style']['zIndex']=_0x1c619e));

}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x0,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x640,0x640)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x640,0x640)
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
},'init':function(_0x5bc7ee){
this['domHandler']=_0x5bc7ee;
if('undefined'===typeof _0x5bc7ee)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x2334a4=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x2334a4['x'],this['mobile']['actualSize']['y']/_0x2334a4['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x1448a1=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x1448a1=_0x1448a1['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x2334a4['x']*_0x1448a1,this['mobile']['actualSize']['y']=_0x2334a4['y']*_0x1448a1,this['scaleRatioMultiplier']['x']=_0x1448a1,this['scaleRatioMultiplier']['y']=_0x1448a1;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x2334a4=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x2334a4['x'],this['desktop']['actualSize']['y']/_0x2334a4['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x1448a1=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x1448a1=_0x1448a1['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x2334a4['x']*_0x1448a1,this['desktop']['actualSize']['y']=_0x2334a4['y']*_0x1448a1,this['scaleRatioMultiplier']['x']=_0x1448a1,this['scaleRatioMultiplier']['y']=_0x1448a1);

},'resizeLayers':function(){
for(var _0x477cc5=0x0;
_0x477cc5<this['coreDivsToResize']['length'];
_0x477cc5++){
var _0x5f2070=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x477cc5]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x9f94=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x50dd43=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x9f94&&(_0x9f94=0x0),0x0>_0x50dd43&&(_0x50dd43=0x0),ig['domHandler']['resizeOffset'](_0x5f2070,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x9f94,_0x50dd43);
var _0x1c5d21=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x5f2070,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x1c5d21=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x9f94=Math['min'](_0x1c5d21['x'],_0x1c5d21['y']),_0x1c5d21=this['mobile']['actualResolution']['y']*_0x9f94,_0x3f9e24=this['mobile']['actualResolution']['x']*_0x9f94,_0x9f94=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x1c5d21/0x2),_0x50dd43=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x3f9e24/0x2);
0x0>_0x9f94&&(_0x9f94=0x0),0x0>_0x50dd43&&(_0x50dd43=0x0),ig['domHandler']['resizeOffset'](_0x5f2070,Math['floor'](_0x1c5d21),Math['floor'](_0x3f9e24),_0x9f94,_0x50dd43);

}
}
}else ig['domHandler']['resize'](_0x5f2070,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x5f2070,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x9f94=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x50dd43=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x9f94&&(_0x9f94=0x0),0x0>_0x50dd43&&(_0x50dd43=0x0),ig['domHandler']['resizeOffset'](_0x5f2070,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x9f94,_0x50dd43));

}for(var _0x456b81 in this['adsToResize'])_0x477cc5=ig['domHandler']['getElementById']('#'+_0x456b81),_0x5f2070=ig['domHandler']['getElementById']('#'+_0x456b81+'-Box'),_0x1c5d21=(window['innerWidth']-this['adsToResize'][_0x456b81]['box-width'])/0x2+'px',_0x9f94=(window['innerHeight']-this['adsToResize'][_0x456b81]['box-height'])/0x2+'px',_0x477cc5&&ig['domHandler']['css'](_0x477cc5,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x5f2070&&ig['domHandler']['css'](_0x5f2070,{
'left':_0x1c5d21,'top':_0x9f94
});
_0x477cc5=ig['domHandler']['getElementById']('#canvas'),_0x5f2070=ig['domHandler']['getOffsets'](_0x477cc5),_0x477cc5=_0x5f2070['left'],_0x5f2070=_0x5f2070['top'],_0x1c5d21=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x456b81 in this['dynamicClickableEntityDivs']){
_0x9f94=ig['domHandler']['getElementById']('#'+_0x456b81);
if(ig['ua']['mobile']){
var _0x3f9e24=this['dynamicClickableEntityDivs'][_0x456b81]['entity_pos_x'],_0x1f2bb9=this['dynamicClickableEntityDivs'][_0x456b81]['entity_pos_y'],_0x4756c4=this['dynamicClickableEntityDivs'][_0x456b81]['width'],_0x50dd43=this['dynamicClickableEntityDivs'][_0x456b81]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x3f9e24=Math['floor'](_0x477cc5+_0x3f9e24*this['scaleRatioMultiplier']['x'])+'px',_0x1f2bb9=Math['floor'](_0x5f2070+_0x1f2bb9*this['scaleRatioMultiplier']['y'])+'px',_0x4756c4=Math['floor'](_0x4756c4*this['scaleRatioMultiplier']['x'])+'px',_0x50dd43=Math['floor'](_0x50dd43*this['scaleRatioMultiplier']['y'])+'px'):(_0x3f9e24=Math['floor'](_0x3f9e24*this['sizeRatio']['x'])+'px',_0x1f2bb9=Math['floor'](_0x1f2bb9*this['sizeRatio']['y'])+'px',_0x4756c4=Math['floor'](_0x4756c4*this['sizeRatio']['x'])+'px',_0x50dd43=Math['floor'](_0x50dd43*this['sizeRatio']['y'])+'px');

}else _0x3f9e24=this['dynamicClickableEntityDivs'][_0x456b81]['entity_pos_x'],_0x1f2bb9=this['dynamicClickableEntityDivs'][_0x456b81]['entity_pos_y'],_0x4756c4=this['dynamicClickableEntityDivs'][_0x456b81]['width'],_0x50dd43=this['dynamicClickableEntityDivs'][_0x456b81]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x3f9e24=Math['floor'](_0x3f9e24*this['sizeRatio']['x'])+'px',_0x1f2bb9=Math['floor'](_0x1f2bb9*this['sizeRatio']['y'])+'px',_0x4756c4=Math['floor'](_0x4756c4*this['sizeRatio']['x'])+'px',_0x50dd43=Math['floor'](_0x50dd43*this['sizeRatio']['y'])+'px'):(_0x3f9e24=Math['floor'](_0x477cc5+_0x3f9e24*this['scaleRatioMultiplier']['x'])+'px',_0x1f2bb9=Math['floor'](_0x5f2070+_0x1f2bb9*this['scaleRatioMultiplier']['y'])+'px',_0x4756c4=Math['floor'](_0x4756c4*this['scaleRatioMultiplier']['x'])+'px',_0x50dd43=Math['floor'](_0x50dd43*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x9f94,{
'float':'left','position':'absolute','left':_0x3f9e24,'top':_0x1f2bb9,'width':_0x4756c4,'height':_0x50dd43,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x456b81]['font-size']&&ig['domHandler']['css'](_0x9f94,{
'font-size':this['dynamicClickableEntityDivs'][_0x456b81]['font-size']*_0x1c5d21+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x49ceab=!0x1,_0x49ceab=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0xd9ffa5=this['domHandler']['getElementById']('#orientate'),_0x4ed77c=this['domHandler']['getElementById']('#game');
_0x49ceab?(this['domHandler']['show'](_0xd9ffa5),this['domHandler']['hide'](_0x4ed77c),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x4ed77c),this['domHandler']['hide'](_0xd9ffa5),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x31b162 in this['adsToResize']){
var _0x28cd74=ig['domHandler']['getElementById']('#'+_0x31b162),_0xa05be7=ig['domHandler']['getElementById']('#'+_0x31b162+'-Box'),_0x2fe257=(window['innerWidth']-this['adsToResize'][_0x31b162]['box-width'])/0x2+'px',_0xfc0d83=(window['innerHeight']-this['adsToResize'][_0x31b162]['box-height'])/0x2+'px';
_0x28cd74&&ig['domHandler']['css'](_0x28cd74,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0xa05be7&&ig['domHandler']['css'](_0xa05be7,{
'left':_0x2fe257,'top':_0xfc0d83
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x4f6584){
return _0x4f6584['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x144bba){
return _0x144bba['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0xc1046b){
return _0xc1046b['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x3ccf08){
window['scrollTo'](0x0,0x1),_0x3ccf08['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x40bd0e=window['chrome']||navigator['userAgent']['match']('CriOS'),_0xf90562='ontouchstart'in document['documentElement'];
if(_0x40bd0e&&_0xf90562){
var _0x53b9f2=_0x40bd0e=!0x1,_0x46defb=0x0,_0x56d602=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x40bd0e=!0x0);

}catch(_0x3c785e){

}try{
if(_0x40bd0e)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0xb3a98){

}_0x40bd0e=document['head']||document['body'],_0xf90562=document['createElement']('style'),_0xf90562['type']='text/css',_0xf90562['styleSheet']?_0xf90562['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0xf90562['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x40bd0e['appendChild'](_0xf90562);
try{
addEventListener('test',null,{
get 'passive'(){
_0x53b9f2=!0x0;

}
});

}catch(_0x2f45f8){

}document['addEventListener']('touchstart',function(_0x283fa1){
0x1===_0x283fa1['touches']['length']&&(_0x46defb=_0x283fa1['touches'][0x0]['clientY'],_0x56d602=0x0===window['pageYOffset']);

},!!_0x53b9f2&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x441f52){
var _0x8e8f2;
if(_0x8e8f2=_0x56d602){
_0x56d602=!0x1,_0x8e8f2=_0x441f52['touches'][0x0]['clientY'];
var _0x53abbb=_0x8e8f2-_0x46defb;
_0x8e8f2=(_0x46defb=_0x8e8f2,0x0<_0x53abbb);

}if(_0x8e8f2)return _0x441f52['preventDefault']();

},!!_0x53b9f2&&{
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
},'run':function(_0x450c2f,_0x281801){
if(this['apiAvailable'][_0x450c2f])this['apiAvailable'][_0x450c2f](_0x281801);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x34e778){
this['debug']&&console['log']('play\x20sound\x20',_0x34e778);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x1a0c12){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x1a0c12?this['stayMuteFlag']=!0x0:_0x1a0c12&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x37c531){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x37c531?this['stayMuteFlag']=!0x1:_0x37c531&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x145df4,_0x181008){
this['parent'](_0x145df4,_0x181008);
for(var _0x1d88a3 in _0x145df4)this['soundList'][_0x1d88a3]=_0x1d88a3,ig['music']['add'](_0x145df4[_0x1d88a3]['path']+'.*',_0x1d88a3);
_0x181008&&_0x181008['loop']&&(ig['music']['loop']=_0x181008['loop']);

},'play':function(_0x36bb97){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x36bb97?ig['music']['play'](_0x36bb97):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x504226){
console['log']('impactmusic:',_0x504226),ig['music']['volume']=0x0>_0x504226?0x0:isNaN(_0x504226)?0x1:0x1<_0x504226?0x1:_0x504226;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x16b6ec){
this['parent'](_0x16b6ec),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0xd155c6){
this['parent'](_0xd155c6),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x3522c6,_0x342ce2){
this['parent'](_0x3522c6,_0x342ce2);
for(var _0x9243bb in _0x3522c6){
var _0x1f75cf=new ig['Sound'](_0x3522c6[_0x9243bb]['path']+'.*');
this['soundList'][_0x9243bb]=_0x1f75cf;

}
},'play':function(_0x1ec5b1){
this['stayMuteFlag']||('object'===typeof _0x1ec5b1?(console['log'](_0x1ec5b1+'\x20exists'),_0x1ec5b1['play']()):'string'===typeof _0x1ec5b1&&this['soundList'][_0x1ec5b1]['play']());

},'stop':function(_0x50120f){
this['parent'](_0x50120f),_0x50120f['stop']();

},'volume':function(_0x37d075){
ig['soundManager']['volume']=0x0>_0x37d075?0x0:isNaN(_0x37d075)?0x1:0x1<_0x37d075?0x1:_0x37d075;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x4bfe8e){
this['parent'](_0x4bfe8e),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x26a9d0){
this['parent'](_0x26a9d0),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x2a9c1d,_0x53ab9e){
this['parent'](_0x2a9c1d,_0x53ab9e);
for(var _0x125506 in _0x2a9c1d){
var _0x71f673=_0x2a9c1d[_0x125506]['path'],_0x71f673=new Howl({
'src':[_0x71f673+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x71f673+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x125506]=_0x71f673;

}
},'play':function(_0x3c41bc){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x3c41bc?_0x3c41bc['play']():'string'===typeof _0x3c41bc&&this['soundList'][_0x3c41bc]['play']());

},'stop':function(_0x3b8e5a){
this['parent'](_0x3b8e5a),'object'===typeof _0x3b8e5a?_0x3b8e5a['stop']():'string'===typeof _0x3b8e5a&&this['soundList'][_0x3b8e5a]['stop']();

},'volume':function(_0x4bcf42){
for(var _0x2345b8 in this['soundList']){
if(0x0>_0x4bcf42){
this['soundList'][_0x2345b8]['volume'](0x0);
break;

}isNaN(_0x4bcf42)?this['soundList'][_0x2345b8]['volume'](0x1):0x1<_0x4bcf42?this['soundList'][_0x2345b8]['volume'](0x1):this['soundList'][_0x2345b8]['volume'](_0x4bcf42);

}
},'getVolume':function(){
for(var _0x2b6cfc in this['soundList'])return this['soundList'][_0x2b6cfc]['volume']();

},'mute':function(_0x2cbb39){
this['parent'](_0x2cbb39),Howler['mute'](!0x0);

},'unmute':function(_0x5bd1af){
this['parent'](_0x5bd1af),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x7b99d1,_0x28999a){
this['parent'](_0x7b99d1,_0x28999a);
for(var _0x4cc14b in _0x7b99d1){
var _0x3a539a=_0x7b99d1[_0x4cc14b]['path'],_0x3a539a=new Howl({
'src':[_0x3a539a+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3a539a+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x4cc14b]=_0x3a539a;

}
},'play':function(_0xc22b10){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0xc22b10)this['bgmPlaying']=!0x0,_0xc22b10['play']();
else{
if('string'===typeof _0xc22b10)this['bgmPlaying']=!0x0,this['soundList'][_0xc22b10]['play']();
else for(var _0x1954f5 in this['soundList']){
this['soundList'][_0x1954f5]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x349691){
this['parent'](_0x349691);
if(this['bgmPlaying']){
for(var _0x5634be in this['soundList'])this['soundList'][_0x5634be]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x215a2f){
console['log']('howler',_0x215a2f);
for(var _0x231da9 in this['soundList']){
if(0x0>_0x215a2f){
this['soundList'][_0x231da9]['volume'](0x0);
break;

}isNaN(_0x215a2f)?this['soundList'][_0x231da9]['volume'](0x1):0x1<_0x215a2f?this['soundList'][_0x231da9]['volume'](0x1):this['soundList'][_0x231da9]['volume'](_0x215a2f);

}
},'getVolume':function(){
for(var _0x33f87c in this['soundList'])return this['soundList'][_0x33f87c]['volume']();

},'mute':function(_0x4a3a4d){
this['parent'](_0x4a3a4d),Howler['mute'](!0x0);

},'unmute':function(_0x48672e){
this['parent'](_0x48672e),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x18ebe8,_0x3d56bc){
this['parent'](_0x18ebe8,_0x3d56bc);
for(var _0x5f05c0 in _0x18ebe8){
this['soundList'][_0x5f05c0]=_0x5f05c0;
var _0xaa9cdb=_0x18ebe8[_0x5f05c0]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0xaa9cdb+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xaa9cdb+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x18ebe8[_0x5f05c0]['startMp3'],'end':_0x18ebe8[_0x5f05c0]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x3d2be5){
console['log']('jukebox:',_0x3d2be5),0x0>=_0x3d2be5?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x3d2be5)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x3d2be5?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x3d2be5);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0xa0fceb){
this['parent'](_0xa0fceb),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x12f3d8){
this['parent'](_0x12f3d8),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x30ca89){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x108b85){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x556ac5){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x30ca89));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x30ca89,this['initWebAudio'](_0x30ca89));

},'initWebAudio':function(_0x409983){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x216e2e='start',_0x33ba57='stop',_0x4df0dd=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x4df0dd['start']&&(_0x216e2e='noteOn'),this['webaudio']['compatibility']['start']=_0x216e2e,'function'!==typeof _0x4df0dd['stop']&&(_0x33ba57='noteOff'),this['webaudio']['compatibility']['stop']=_0x33ba57;
for(var _0x22c051 in _0x409983){
this['soundList'][_0x22c051]=_0x22c051;
var _0x33ba57=_0x409983[_0x22c051]['path'],_0x216e2e=_0x33ba57+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x2f089c=_0x33ba57+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x2f089c=_0x216e2e):(_0x33ba57=navigator['userAgent']['toLowerCase'](),-0x1!=_0x33ba57['indexOf']('safari')&&-0x1>=_0x33ba57['indexOf']('chrome')&&(_0x2f089c=_0x216e2e),_0x33ba57['indexOf']('win64')&&(_0x2f089c=_0x216e2e));
var _0x16cede=new XMLHttpRequest();
_0x16cede['open']('GET',_0x2f089c,!0x0),_0x16cede['responseType']='arraybuffer',_0x16cede['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x16cede['response'],function(_0xfacd7){
this['webaudio']['buffer']=_0xfacd7,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x2f089c+'\x22.');

});

}['bind'](this),_0x16cede['send']();
if(0x4==_0x16cede['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x1cb615){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x409983));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x690762=function(){
var _0x379b80=webaudio['context'],_0x5a10d5=_0x379b80['createBuffer'](0x1,0x1,0x5622),_0x52b586=_0x379b80['createBufferSource']();
_0x52b586['buffer']=_0x5a10d5,_0x52b586['connect'](_0x379b80['destination']),'undefined'===typeof _0x52b586['start']?_0x52b586['noteOn'](0x0):_0x52b586['start'](0x0),setTimeout(function(){
(_0x52b586['playbackState']===_0x52b586['PLAYING_STATE']||_0x52b586['playbackState']===_0x52b586['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x690762,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x690762,!0x1);

}
},'initHTML5Audio':function(_0x5d893d){
if(this['useHTML5Audio']&&this['audio']){
var _0x54e1ae=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x54e1ae['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x54e1ae['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x54e1ae['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x54e1ae['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x54e1ae['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x54e1ae['canPlayType']('audio/x-m4a;
')||_0x54e1ae['canPlayType']('audio/m4a;
')||_0x54e1ae['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x54e1ae['canPlayType']('audio/x-mp4;
')||_0x54e1ae['canPlayType']('audio/mp4;
')||_0x54e1ae['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x54e1ae['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x3c39d4 in _0x5d893d){
this['soundList'][_0x3c39d4]=_0x3c39d4;
var _0x55161b=_0x5d893d[_0x3c39d4]['path'],_0x54e1ae=_0x55161b+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x55161b=_0x55161b+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x22dd99=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x22dd99=_0x54e1ae:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x22dd99=_0x55161b);
if(_0x22dd99){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x22dd99=_0x55161b):(_0x5d893d=navigator['userAgent']['toLowerCase'](),-0x1!=_0x5d893d['indexOf']('safari')&&-0x1>=_0x5d893d['indexOf']('chrome')&&(_0x22dd99=_0x55161b)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x22dd99,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x22dd99,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x1641f4=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x1641f4,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x1641f4,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0xfa152,_0x21df0b){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x21df0b&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x42e520='start',_0x430661='stop',_0x214a71=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x214a71['start']&&(_0x42e520='noteOn'),this['webaudio']['compatibility']['start']=_0x42e520,'function'!==typeof _0x214a71['stop']&&(_0x430661='noteOff'),this['webaudio']['compatibility']['stop']=_0x430661,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x459160){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0xfa152||isNaN(_0xfa152))_0xfa152=0x0,this['pausedTime']&&(_0xfa152=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0xfa152,this['webaudio']['buffer']['duration']-_0xfa152),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0xfa152));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0xfa152);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x3e664f=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0xfa152)&&(_0xfa152=0x0,this['pausedTime']&&(_0xfa152=this['pausedTime'])),_0x42e520=this['_duration']-_0xfa152,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x3ebe96=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x3ebe96;

}this['play']();

}['bind'](this),0x3e8*_0x42e520+this['playDelay']),0x4===_0x3e664f['readyState']||!_0x3e664f['readyState']&&navigator['isCocoonJS'])_0x3e664f['readyState']=0x4,_0x3e664f['currentTime']=_0xfa152,_0x3e664f['muted']=this['muteFlag']||_0x3e664f['muted'],_0x3e664f['volume']=this['_volume'],setTimeout(function(){
_0x3e664f['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x2f6b2b=function(){
typeof('function'==this['play'])&&(this['play'](),_0x3e664f['removeEventListener']('canplaythrough',_0x2f6b2b,!0x1));

}['bind'](this);
_0x3e664f['addEventListener']('canplaythrough',_0x2f6b2b,!0x1);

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
var _0x3ec835=this['audio'];
0x4==_0x3ec835['readyState']&&(this['pausedTime']=_0x3ec835['currentTime'],_0x3ec835['currentTime']=0x0,_0x3ec835['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x4d3e19){
if(isNaN(_0x4d3e19)||null==_0x4d3e19)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x4d3e19,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x194baa){
this['parent'](_0x194baa),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x2ff37c){
this['parent'](_0x2ff37c),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-info')['defines'](function(){
SoundInfo=ig['Class']['extend']({
'FORMATS':{
'OGG':'.ogg','MP3':'.mp3'
},'sfx':{
'click':{
'path':'media/audio/play/ui/click'
},'error':{
'path':'media/audio/play/ui/error'
},'sold':{
'path':'media/audio/play/ui/sold'
},'consumables':{
'path':'media/audio/play/ui/sold'
},'construct':{
'path':'media/audio/play/ui/construct'
},'upgrade':{
'path':'media/audio/play/ui/upgrade'
},'flip':{
'path':'media/audio/play/ui/flip'
},'gameOver':{
'path':'media/audio/play/ui/gameover'
},'gameWin':{
'path':'media/audio/play/ui/gamewin'
},'bulletBasic':{
'path':'media/audio/play/tower/bullet-basic'
},'bulletSnipe':{
'path':'media/audio/play/tower/bullet-snipe'
},'bulletLightning':{
'path':'media/audio/play/tower/bullet-lightning'
},'bulletMGun':{
'path':'media/audio/play/tower/bullet-machinegun'
},'bulletLaser':{
'path':'media/audio/play/tower/bullet-laser3'
},'bulletBoom':{
'path':'media/audio/play/tower/bullet-boom'
},'bulletShotgun':{
'path':'media/audio/play/tower/bullet-shotgun'
},'pulse':{
'path':'media/audio/play/tower/explode'
},'explode':{
'path':'media/audio/play/tower/explode'
},'zombieDie1':{
'path':'media/audio/play/zombie/die-1'
},'logosplash1':{
'path':'media/audio/opening/logosplash1'
},'logosplash2':{
'path':'media/audio/opening/logosplash2'
},'staticSound':{
'path':'media/audio/play/static'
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

},'muteSFX':function(_0x131041){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x131041);

},'muteBGM':function(_0x526998){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x526998);

},'unmuteSFX':function(_0x1060b1){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x1060b1);

},'unmuteBGM':function(_0x10a082){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x10a082);

},'muteAll':function(_0x4902a5){
this['muteSFX'](_0x4902a5),this['muteBGM'](_0x4902a5);

},'unmuteAll':function(_0x5dc1f2){
this['unlockWebAudio'](),this['unmuteSFX'](_0x5dc1f2),this['unmuteBGM'](_0x5dc1f2);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x2b29f3;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x37a2f5=this['bgmPlayer']['jukeboxPlayer'];
if(_0x37a2f5){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x2b29f3=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x34c3d6=0.1;
ig['ua']['mobile']&&(_0x34c3d6=0.115,ig['ua']['android']&&(_0x34c3d6=0.45,_0x2b29f3&&(_0x34c3d6=0.3))),_0x37a2f5['settings']['spritemap']['music']&&(_0x2b29f3=_0x37a2f5['settings']['spritemap']['music']['end']-_0x34c3d6,_0x37a2f5['getCurrentTime']()>=_0x2b29f3&&(_0x2b29f3=_0x37a2f5['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x37a2f5['play'](_0x2b29f3,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x34c3d6)):_0x37a2f5['setCurrentTime'](_0x2b29f3)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x2b29f3=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x34c3d6=0.1,ig['ua']['mobile']&&(_0x34c3d6=0.115,ig['ua']['android']&&(_0x34c3d6=0.45,_0x2b29f3&&(_0x34c3d6=0.3))),_0x37a2f5=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x37a2f5=0.05),ig['music']['currentTrack']&&(_0x2b29f3=ig['music']['currentTrack']['duration']-_0x34c3d6,ig['music']['currentTrack']['currentTime']>=_0x2b29f3&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x37a2f5,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x34c3d6)):ig['music']['currentTrack']['currentTime']=_0x37a2f5)));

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
var _0x3b981f=null;
return this['browserPrefixes']['forEach'](function(_0x21233a){
if(this['getHiddenPropertyName'](_0x21233a)in document)return _0x3b981f=_0x21233a;

}['bind'](this)),_0x3b981f;

},'getHiddenPropertyName':function(_0x14821a){
return _0x14821a?_0x14821a+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x2c1cd3){
return(_0x2c1cd3?_0x2c1cd3:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x5ce8d1){
return _0x5ce8d1?_0x5ce8d1+'VisibilityState':'visibilityState';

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

},'focus':function(_0x582a59){
window['focus']&&_0x582a59&&(document['activeElement']&&'function'===typeof document['activeElement']['blur']&&document['activeElement']['blur'](),window['focus']());

},'handleDelayedEvent':function(_0x562b31){
if(!this['hasView']()||'pause'===_0x562b31['type']||'pageHide'===_0x562b31['type']||'blur'===_0x562b31['type']||'focusout'===_0x562b31['type']){
if('blur'===_0x562b31['type']||'focusout'===_0x562b31['type']){
var _0x2485d9=_0x562b31['path']||_0x562b31['composedPath']&&_0x562b31['composedPath']();
if(_0x2485d9&&0x2<_0x2485d9['length']||_0x562b31['srcElement']&&('INPUT'===_0x562b31['srcElement']['tagName']||'TEXTAREA'===_0x562b31['srcElement']['tagName']))return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x562b31);

}if('focus'===_0x562b31['type']||'focusin'===_0x562b31['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x562b31);

},'startDelayedEventHandler':function(_0xd2caf4){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x523a55){
this['handleDelayedEvent'](_0x523a55);

}['bind'](this,_0xd2caf4),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0xd2caf4):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x5175a8){
this['handleDelayedEvent'](_0x5175a8);

}['bind'](this,_0xd2caf4),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0xd2caf4):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x57264b){
this['handleDelayedEvent'](_0x57264b);

}['bind'](this,_0xd2caf4),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0xd2caf4);

},'onChange':function(_0x1a72b7){
this['startDelayedEventHandler'](_0x1a72b7);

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

},'isSet':function(_0x2ae28b){
return null!==this['get'](_0x2ae28b);

},'initUnset':function(_0x1c3c07,_0x57c182){
null===this['get'](_0x1c3c07)&&this['set'](_0x1c3c07,_0x57c182);

},'get':function(_0x11cfb0){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x11cfb0));

}catch(_0x402901){
return window['localStorage']['getItem'](_0x11cfb0);

}
},'getInt':function(_0x316dc2){
return~~this['get'](_0x316dc2);

},'getFloat':function(_0x2f8d7b){
return parseFloat(this['get'](_0x2f8d7b));

},'getBool':function(_0xdf19f1){
return!!this['get'](_0xdf19f1);

},'key':function(_0xe4c5d0){
return this['isCapable']()?window['localStorage']['key'](_0xe4c5d0):null;

},'set':function(_0x7eb748,_0xfdb50){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x7eb748,JSON['stringify'](_0xfdb50));

}catch(_0x50ee06){
console['log'](_0x50ee06);

}
},'setHighest':function(_0x1f7829,_0x1215cb){
_0x1215cb>this['getFloat'](_0x1f7829)&&this['set'](_0x1f7829,_0x1215cb);

},'remove':function(_0x54b503){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x54b503);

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
for(var _0x26227e in this['bindings']){
this[_0x26227e]=_0x26227e;
for(var _0x176365=0x0;
_0x176365<this['bindings'][_0x26227e]['length'];
_0x176365++)ig['input']['bind'](this['bindings'][_0x26227e][_0x176365],_0x26227e);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
var _0x384689=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']);
return this['pos']['set'](ig['input']['mouse']['x']*_0x384689/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']*_0x384689/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'PREVENT_PAGE_SCROLLING_OVER_IFRAME':[ig['KEY']['UP_ARROW'],ig['KEY']['DOWN_ARROW'],ig['KEY']['LEFT_ARROW'],ig['KEY']['RIGHT_ARROW'],ig['KEY']['PAGE_UP'],ig['KEY']['PAGE_DOWN']],'up':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'right':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'left':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'down':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW']]
},'init':function(){
for(var _0x143aab in this['bindings']){
this[_0x143aab]=_0x143aab;
for(var _0x2858d2=0x0;
_0x2858d2<this['bindings'][_0x143aab]['length'];
_0x2858d2++)ig['input']['bind'](this['bindings'][_0x143aab][_0x2858d2],_0x143aab);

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
var _0x5ec6eb=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x5ec6eb&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x5ec6eb;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x451da5){
return'object'==typeof _0x451da5?_0x451da5['pressed']:0x1==_0x451da5;

},'buttonDown':function(_0x43966b){
if(_0x43966b=this['bindings'][_0x43966b])this['states'][_0x43966b]=!0x0,this['downLocks'][_0x43966b]||(this['presses'][_0x43966b]=!0x0,this['downLocks'][_0x43966b]=!0x0);

},'buttonUp':function(_0x4cf5fb){
if((_0x4cf5fb=this['bindings'][_0x4cf5fb])&&this['downLocks'][_0x4cf5fb]&&!this['upLocks'][_0x4cf5fb])this['states'][_0x4cf5fb]=!0x1,this['releases'][_0x4cf5fb]=!0x0,this['upLocks'][_0x4cf5fb]=!0x0;

},'clearPressed':function(){
for(var _0x1ee288 in this['releases'])this['states'][_0x1ee288]=!0x1,this['downLocks'][_0x1ee288]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x228839,_0x1fb5ca){
this['bindings'][_0x228839]=_0x1fb5ca;

},'unbind':function(_0x37d3ce){
this['releases'][this['bindings'][_0x37d3ce]]=!0x0,this['bindings'][_0x37d3ce]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x489368){
return this['states'][_0x489368];

},'pressed':function(_0x40dcfb){
return this['presses'][_0x40dcfb];

},'released':function(_0x282bad){
return this['releases'][_0x282bad];

},'clamp':function(_0x226e2e,_0x40c237,_0x456e95){
return _0x226e2e<_0x40c237?_0x40c237:_0x226e2e>_0x456e95?_0x456e95:_0x226e2e;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x407d6b in this['bindings']){
for(var _0x3ddf78=!0x1,_0x10b523=0x0;
_0x10b523<this['list']['length'];
_0x10b523++){
var _0x176a1a=this['list'][_0x10b523];
if(_0x176a1a&&_0x176a1a['buttons']&&this['buttonPressed'](_0x176a1a['buttons'][_0x407d6b])){
_0x3ddf78=!0x0;
break;

}
}_0x3ddf78?this['buttonDown'](_0x407d6b):this['buttonUp'](_0x407d6b);

}for(_0x10b523=0x0;
_0x10b523<this['list']['length'];
_0x10b523++)if((_0x176a1a=this['list'][_0x10b523])&&_0x176a1a['axes']){
_0x407d6b=_0x176a1a['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x3ddf78=_0x176a1a['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x4f47b6=_0x176a1a['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x176a1a=_0x176a1a['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x407d6b)?0x0:_0x407d6b,this['leftStick']['y']+=isNaN(_0x3ddf78)?0x0:_0x3ddf78,this['rightStick']['x']+=isNaN(_0x4f47b6)?0x0:_0x4f47b6,this['rightStick']['y']+=isNaN(_0x176a1a)?0x0:_0x176a1a;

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
for(var _0x59d4c6 in this['bindings'])for(var _0x78b8cc=0x0;
_0x78b8cc<this['bindings'][_0x59d4c6]['length'];
_0x78b8cc++)ig['gamepadInput']['bind'](this['bindings'][_0x59d4c6][_0x78b8cc],_0x59d4c6);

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
for(var _0x96f40e=[],_0xfe6875=0x0;
_0xfe6875<ig['multitouchInput']['touches']['length'];
_0xfe6875++){
var _0x58de69=ig['multitouchInput']['touches'][_0xfe6875];
_0x96f40e['push']({
'x':_0x58de69['x'],'y':_0x58de69['y']
});

}return _0x96f40e;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x164ad4){
if(ig['ua']['touchDevice']){
var _0x4bb9e6=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x36090c=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4bb9e6=ig['system']['scale']*(_0x4bb9e6/ ig['system']['realWidth']),_0x36090c=ig['system']['scale']*(_0x36090c/ ig['system']['realHeight']);
if(_0x164ad4['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x164ad4['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x19e80d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x19e80d=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x48bfb4=0x0;
_0x48bfb4<_0x164ad4['touches']['length'];
_0x48bfb4++){
var _0x3dfa13=_0x164ad4['touches'][_0x48bfb4];
_0x3dfa13&&this['touches']['push']({
'x':(_0x3dfa13['clientX']-_0x19e80d['left'])/_0x4bb9e6,'y':(_0x3dfa13['clientY']-_0x19e80d['top'])/_0x36090c
});

}
}else this['windowMove'](_0x164ad4);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x532aa1){

}
},'touchdown':function(_0x4b5bbb){
var _0xd08742=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5d6ef3=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0xd08742=ig['system']['scale']*(_0xd08742/ ig['system']['realWidth']),_0x5d6ef3=ig['system']['scale']*(_0x5d6ef3/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x4b5bbb);
else{
if(ig['ua']['touchDevice']&&_0x4b5bbb['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x4b5bbb['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x4cbef2={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4cbef2=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x5e1072=0x0;
_0x5e1072<_0x4b5bbb['touches']['length'];
_0x5e1072++){
var _0x14320d=_0x4b5bbb['touches'][_0x5e1072];
_0x14320d&&this['touches']['push']({
'x':(_0x14320d['clientX']-_0x4cbef2['left'])/_0xd08742,'y':(_0x14320d['clientY']-_0x4cbef2['top'])/_0x5d6ef3
});

}
}
}
},'touchup':function(_0x1c2f64){
var _0x58d01e=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x58d01e=ig['system']['scale']*(_0x58d01e/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x1c2f64);
else{
this['lastEventUp']=_0x1c2f64;
var _0x1c546b={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1c546b=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x1c2f64=(_0x1c2f64['changedTouches'][0x0]['clientX']-_0x1c546b['left'])/_0x58d01e;
for(_0x58d01e=0x0;
_0x58d01e<this['touches']['length'];
_0x58d01e++)this['touches'][_0x58d01e]['x']>=_0x1c2f64-0x28&&this['touches'][_0x58d01e]['x']<=_0x1c2f64+0x28&&this['touches']['splice'](_0x58d01e,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x36f2e5){

}
},'windowKeyDown':function(_0x4e1661){
var _0x1eaf27=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2fe9a1=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1eaf27=ig['system']['scale']*(_0x1eaf27/ ig['system']['realWidth']),_0x2fe9a1=ig['system']['scale']*(_0x2fe9a1/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0xd5da12={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xd5da12=ig['system']['canvas']['getBoundingClientRect']()),_0x4e1661=_0x4e1661['changedTouches']?_0x4e1661['changedTouches']:[_0x4e1661];
for(var _0x3e53dc=0x0;
_0x3e53dc<_0x4e1661['length'];
++_0x3e53dc){
for(var _0x100820=_0x4e1661[_0x3e53dc],_0x3d9821='undefined'!=typeof _0x100820['identifier']?_0x100820['identifier']:'undefined'!=typeof _0x100820['pointerId']?_0x100820['pointerId']:0x1,_0x2c17fc=(_0x100820['clientX']-_0xd5da12['left'])/_0x1eaf27,_0x100820=(_0x100820['clientY']-_0xd5da12['top'])/_0x2fe9a1,_0x345bf0=0x0;
_0x345bf0<this['touches']['length'];
++_0x345bf0)this['touches'][_0x345bf0]['identifier']==_0x3d9821&&this['touches']['splice'](_0x345bf0,0x1);
this['touches']['push']({
'x':_0x2c17fc,'y':_0x100820,'identifier':_0x3d9821
});

}for(_0x1eaf27=0x0;
_0x1eaf27<this['touches']['length'];
_0x1eaf27++);

}
},'windowKeyUp':function(_0x49996d){
_0x49996d='undefined'!=typeof _0x49996d['identifier']?_0x49996d['identifier']:'undefined'!=typeof _0x49996d['pointerId']?_0x49996d['pointerId']:0x1;
for(var _0x5b00f5=0x0;
_0x5b00f5<this['touches']['length'];
++_0x5b00f5)this['touches'][_0x5b00f5]['identifier']==_0x49996d&&this['touches']['splice'](_0x5b00f5,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4ac755){

}
},'windowMove':function(_0x59ec1d){
var _0x5ceef1=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5ed072=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5ceef1=ig['system']['scale']*(_0x5ceef1/ ig['system']['realWidth']),_0x5ed072=ig['system']['scale']*(_0x5ed072/ ig['system']['realHeight']),_0x4f1c60={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4f1c60=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x51eb3f='undefined'!=typeof _0x59ec1d['identifier']?_0x59ec1d['identifier']:'undefined'!=typeof _0x59ec1d['pointerId']?_0x59ec1d['pointerId']:0x1,_0x26ac08=0x0;
_0x26ac08<this['touches']['length'];
++_0x26ac08)if(this['touches'][_0x26ac08]['identifier']==_0x51eb3f){
var _0x44204c=(_0x59ec1d['clientY']-_0x4f1c60['top'])/_0x5ed072;
this['touches'][_0x26ac08]['x']=(_0x59ec1d['clientX']-_0x4f1c60['left'])/_0x5ceef1,this['touches'][_0x26ac08]['y']=_0x44204c;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x283be6){

}
},'clear':function(){
for(var _0x5b7419=0x0;
_0x5b7419<this['released']['length'];
++_0x5b7419)this['released'][_0x5b7419]&&(this['released']['splice'](_0x5b7419,0x1),_0x5b7419--);

},'pollMultitouch':function(_0x3cd466){
!this['multitouchCapable']&&0x1<_0x3cd466&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x46a23c,_0x2d2958){
for(var _0x5f10e5=0x0;
_0x5f10e5<_0x2d2958['length'];
_0x5f10e5++)for(var _0x264408=0x0;
_0x264408<_0x46a23c['length'];
_0x264408++)_0x46a23c[_0x264408]['identifier']===_0x2d2958[_0x5f10e5]['identifier']&&(_0x46a23c['splice'](_0x264408,0x1),_0x264408--);

},'updateSizeProperties':function(){
var _0x4fac0c=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x58c89e=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x4fac0c/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x58c89e/ ig['system']['realHeight']);

},'upgrade':function(_0x495764,_0x34e05c,_0x1ff93c){
var _0x3fd87b={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3fd87b=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3fa68d=(_0x1ff93c['clientX']-_0x3fd87b['left'])/this['scaleX'],_0x3fd87b=(_0x1ff93c['clientY']-_0x3fd87b['top'])/this['scaleY'],_0x3fad6c=0x0;
_0x3fad6c<_0x495764['length'];
_0x3fad6c++)if(void 0x0!==typeof _0x495764[_0x3fad6c]['identifier']&&void 0x0!==typeof _0x1ff93c['identifier']&&_0x1ff93c['identifier']===_0x495764[_0x3fad6c]['identifier']){
_0x495764['splice'](_0x3fad6c,0x1),_0x34e05c['push']({
'identifier':_0x1ff93c['identifier'],'x':_0x3fa68d,'y':_0x3fd87b
});
break;

}
},'updateArray':function(_0x393e63,_0x4484e5){
var _0x2d3d77={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2d3d77=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x2fbadd=(_0x4484e5['clientX']-_0x2d3d77['left'])/this['scaleX'],_0x2d3d77=(_0x4484e5['clientY']-_0x2d3d77['top'])/this['scaleY'],_0xd420cf=0x0;
_0xd420cf<_0x393e63['length'];
_0xd420cf++)if(void 0x0!==typeof _0x393e63[_0xd420cf]['identifier']&&void 0x0!==typeof _0x4484e5['identifier']&&_0x4484e5['identifier']===_0x393e63[_0xd420cf]['identifier']){
_0x393e63[_0xd420cf]['x']=_0x2fbadd,_0x393e63[_0xd420cf]['y']=_0x2d3d77;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x33ba3c,_0x50e990){
null===this['get'](_0x33ba3c)&&this['set'](_0x33ba3c,_0x50e990);

},'set':function(_0x4c5e41,_0x2c7bb0){
this['tempData'][_0x4c5e41]=JSON['stringify'](_0x2c7bb0);

},'setHighest':function(_0x303dbb,_0x1970d6){
_0x1970d6>this['getFloat'](_0x303dbb)&&this['set'](_0x303dbb,_0x1970d6);

},'get':function(_0x353c13){
return'undefined'==typeof this['tempData'][_0x353c13]?null:JSON['parse'](this['tempData'][_0x353c13]);

},'getInt':function(_0x1d25c3){
return~~this['get'](_0x1d25c3);

},'getFloat':function(_0x5523e2){
return parseFloat(this['get'](_0x5523e2));

},'getBool':function(_0x1a6152){
return!!this['get'](_0x1a6152);

},'isSet':function(_0x4338a7){
return null!==this['get'](_0x4338a7);

},'remove':function(_0x19d409){
delete this['tempData'][_0x19d409];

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

}catch(_0xc4c6f2){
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

},'press':function(_0x178adc){
return ig['input']['pressed'](_0x178adc)||this['gamepad']&&this['gamepad']['press'](_0x178adc)?!0x0:!0x1;

},'held':function(_0x1e7508){
return ig['input']['state'](_0x1e7508)||this['gamepad']&&this['gamepad']['state'](_0x1e7508)?!0x0:!0x1;

},'release':function(_0x5f40bf){
return ig['input']['released'](_0x5f40bf)||this['gamepad']&&this['gamepad']['released'](_0x5f40bf)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x38fc80,_0x29caed,_0x2bc9ae,_0x1f0afb,_0x5a4394){
return _0x38fc80['x']>_0x29caed+_0x1f0afb||_0x38fc80['x']<_0x29caed||_0x38fc80['y']>_0x2bc9ae+_0x5a4394||_0x38fc80['y']<_0x2bc9ae?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x4e5796){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x48df5c){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x48df5c):null;

},'storageGet':function(_0x4e64d7){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x4e64d7):null;

},'storageSet':function(_0x73b488,_0x221688){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x73b488,_0x221688):null;

},'assert':function(_0x208690,_0x1ff347,_0x440d5a){
if(_0x1ff347!==_0x440d5a)throw'actualValue:'+_0x1ff347+'\x20not\x20equal\x20to\x20testValue:'+_0x440d5a+'\x20at\x20'+_0x208690;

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
var _0x1f8746=this['storage']['get'](this['storageName']);
if(null===_0x1f8746||'undefined'===typeof _0x1f8746)_0x1f8746=this['initData']();
for(var _0x2a9aaf in _0x1f8746)this['sessionData'][_0x2a9aaf]=_0x1f8746[_0x2a9aaf];
this['storage']['set'](this['storageName'],_0x1f8746);

},ig['Game']['prototype']['saveAll']=function(){
var _0x22a371=this['storage']['get'](this['storageName']),_0x28f5dd;
for(_0x28f5dd in _0x22a371)_0x22a371[_0x28f5dd]=this['sessionData'][_0x28f5dd];
this['storage']['set'](this['storageName'],_0x22a371);

},ig['Game']['prototype']['load']=function(_0x4b513a){
return this['storage']['get'](this['storageName'])[_0x4b513a];

},ig['Game']['prototype']['save']=function(_0x1e3088,_0x5abfa3){
var _0x33da4e=this['storage']['get'](this['storageName']);
_0x33da4e[_0x1e3088]=_0x5abfa3,this['storage']['set'](this['storageName'],_0x33da4e);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bg':new ig['Image']('media/graphics/sprites/interface/background.png'),'sizeBg':{
'x':0x640,'y':0x640
},'splashDesktop':new ig['Image']('media/graphics/sprites/interface/title.png'),'splashMobile':new ig['Image']('media/graphics/sprites/interface/title.png'),'loadingFrameImage':new ig['Image']('media/graphics/sprites/loading/loading_frame.png'),'loadingBarImage':new ig['Image']('media/graphics/sprites/loading/loading_bar.png'),'init':function(_0x4e0ae2,_0x5460e4){
this['parent'](_0x4e0ae2,_0x5460e4),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent'](),this['_drawStatus']=0x1,this['draw'](),_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0x249a19){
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
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x17473c){
console['log'](_0x17473c);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x249a19&&_0x249a19();

});

}
},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'],this['animWidth']=this['customAnim']['width'],this['customAnim']=new ig['Animation'](this['customAnim'],0.025,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);

},'animate':function(){
ig['Timer']['step'](),this['customAnim']['update']();

},'drawCheck':0x0,'draw':function(){
var _0xd036d4;
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0xf,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),this['scaleX']=ig['system']['width']/this['sizeBg']['x'],this['scaleY']=ig['system']['height']/this['sizeBg']['y'],_0xd036d4=ig['system']['width']<ig['system']['height']?ig['system']['height']/this['bg']['height']:ig['system']['width']/this['bg']['width'],ig['responsive']['drawScaledImage'](this['bg'],ig['system']['width']/0x2,ig['system']['height']/0x2,_0xd036d4,_0xd036d4,0.5,0.5),this['splashDesktop']['draw'](ig['system']['width']/0x2-this['splashDesktop']['width']/0x2,ig['system']['height']/0x2-0.75*this['splashDesktop']['height']),_0xd036d4=(this['loadingFrameImage']['height']-this['loadingBarImage']['height'])/0x2,this['loadingFrameImage']['draw'](ig['system']['width']/0x2-this['loadingFrameImage']['width']/0x2,ig['system']['height']/0x2+0x113,0x0,0x0,this['loadingFrameImage']['width'],this['loadingFrameImage']['height']),this['loadingBarImage']['draw'](ig['system']['width']/0x2-this['loadingBarImage']['width']/0x2,ig['system']['height']/0x2+0x7d+_0xd036d4+0x96,0x0,0x0,this['loadingBarImage']['width']*this['_drawStatus'],this['loadingBarImage']['height']);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x37e396){
for(var _0x42c0e6=0x0;
_0x42c0e6<this['length'];
++_0x42c0e6)if(this[_0x42c0e6]===_0x37e396)return _0x42c0e6;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x4e62c9=[],_0x513b47=0x0;
_0x513b47<this['tweens']['length'];
_0x513b47++)this['tweens'][_0x513b47]['update'](),this['tweens'][_0x513b47]['complete']||_0x4e62c9['push'](this['tweens'][_0x513b47]);
this['tweens']=_0x4e62c9;

}
},ig['Entity']['prototype']['tween']=function(_0xba6ef4,_0x247392,_0x64350d){
return _0xba6ef4=new ig['Tween'](this,_0xba6ef4,_0x247392,_0x64350d),this['tweens']['push'](_0xba6ef4),_0xba6ef4;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x32c40a=0x0;
_0x32c40a<this['tweens']['length'];
_0x32c40a++)this['tweens'][_0x32c40a]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x856487=0x0;
_0x856487<this['tweens']['length'];
_0x856487++)this['tweens'][_0x856487]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x2941ab){
for(var _0x350fd5=0x0;
_0x350fd5<this['tweens']['length'];
_0x350fd5++)this['tweens'][_0x350fd5]['stop'](_0x2941ab);

},ig['Tween']=function(_0x351bf1,_0x5a8134,_0x584588,_0x1cf429){
var _0x2891c0={

},_0x2f3763={

},_0xd4f79a={

},_0x27038a=0x0,_0x427008=!0x1,_0x4532d5=!0x1,_0x58de75=!0x1;
this['duration']=_0x584588,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x1cf429),this['loopNum']=this['loopCount'],this['chain']=function(_0x35f637){
_0x58de75=_0x35f637;

},this['initEnd']=function(_0x1d95a0,_0x5f105c,_0x29dfd1){
if('object'!==typeof _0x5f105c[_0x1d95a0])_0x29dfd1[_0x1d95a0]=_0x5f105c[_0x1d95a0];
else{
for(subprop in _0x5f105c[_0x1d95a0])_0x29dfd1[_0x1d95a0]||(_0x29dfd1[_0x1d95a0]={

}),this['initEnd'](subprop,_0x5f105c[_0x1d95a0],_0x29dfd1[_0x1d95a0]);

}
},this['initStart']=function(_0x5324bc,_0x3daa57,_0x56e13c,_0x1fc481){
if('object'!==typeof _0x56e13c[_0x5324bc])'undefined'!==typeof _0x3daa57[_0x5324bc]&&(_0x1fc481[_0x5324bc]=_0x56e13c[_0x5324bc]);
else{
for(subprop in _0x56e13c[_0x5324bc])_0x1fc481[_0x5324bc]||(_0x1fc481[_0x5324bc]={

}),'undefined'!==typeof _0x3daa57[_0x5324bc]&&this['initStart'](subprop,_0x3daa57[_0x5324bc],_0x56e13c[_0x5324bc],_0x1fc481[_0x5324bc]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x27038a=0x0,-0x1==_0x351bf1['tweens']['indexOf'](this)&&_0x351bf1['tweens']['push'](this),_0x4532d5=!0x0,_0x427008=new ig['Timer']();
for(var _0x50bb6f in _0x5a8134)this['initEnd'](_0x50bb6f,_0x5a8134,_0x2f3763);
for(_0x50bb6f in _0x2f3763)this['initStart'](_0x50bb6f,_0x2f3763,_0x351bf1,_0x2891c0),this['initDelta'](_0x50bb6f,_0xd4f79a,_0x351bf1,_0x2f3763);

},this['initDelta']=function(_0x33aad5,_0x404d0a,_0x5ef614,_0x301116){
if('object'!==typeof _0x301116[_0x33aad5])_0x404d0a[_0x33aad5]=_0x301116[_0x33aad5]-_0x5ef614[_0x33aad5];
else{
for(subprop in _0x301116[_0x33aad5])_0x404d0a[_0x33aad5]||(_0x404d0a[_0x33aad5]={

}),this['initDelta'](subprop,_0x404d0a[_0x33aad5],_0x5ef614[_0x33aad5],_0x301116[_0x33aad5]);

}
},this['propUpdate']=function(_0x160a78,_0x3072a4,_0x29bf6e,_0x53d09a,_0x2b4533){
if('object'!==typeof _0x29bf6e[_0x160a78])_0x3072a4[_0x160a78]='undefined'!=typeof _0x29bf6e[_0x160a78]?_0x29bf6e[_0x160a78]+_0x53d09a[_0x160a78]*_0x2b4533:_0x3072a4[_0x160a78];
else{
for(subprop in _0x29bf6e[_0x160a78])this['propUpdate'](subprop,_0x3072a4[_0x160a78],_0x29bf6e[_0x160a78],_0x53d09a[_0x160a78],_0x2b4533);

}
},this['propSet']=function(_0xeca498,_0xa01163,_0x2e6998){
if('object'!==typeof _0xa01163[_0xeca498])_0x2e6998[_0xeca498]=_0xa01163[_0xeca498];
else{
for(subprop in _0xa01163[_0xeca498])_0x2e6998[_0xeca498]||(_0x2e6998[_0xeca498]={

}),this['propSet'](subprop,_0xa01163[_0xeca498],_0x2e6998[_0xeca498]);

}
},this['update']=function(){
if(!_0x4532d5)return!0x1;
if(this['delay']){
if(_0x427008['delta']()<this['delay'])return;
this['delay']=0x0,_0x427008['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x47ee02=(_0x427008['delta']()+_0x27038a)/this['duration'],_0x47ee02=0x1<_0x47ee02?0x1:_0x47ee02,_0x46dda6=this['easing'](_0x47ee02);
for(property in _0xd4f79a)this['propUpdate'](property,_0x351bf1,_0x2891c0,_0xd4f79a,_0x46dda6);
if(0x1<=_0x47ee02){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x58de75&&_0x58de75['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x2891c0)this['propSet'](property,_0x2891c0,_0x351bf1);
_0x27038a=0x0,_0x427008['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x47ee02={

},_0x46dda6={

},ig['merge'](_0x47ee02,_0x2f3763),ig['merge'](_0x46dda6,_0x2891c0),ig['merge'](_0x2891c0,_0x47ee02),ig['merge'](_0x2f3763,_0x46dda6);
for(property in _0x2f3763)this['initDelta'](property,_0xd4f79a,_0x351bf1,_0x2f3763);
_0x27038a=0x0,_0x427008['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x427008&&_0x427008['delta']&&(_0x27038a+=_0x427008['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x427008&&_0x427008['reset']&&_0x427008['reset']();

},this['stop']=function(_0x2840d9){
_0x2840d9&&(this['loop']=this['complete']=this['paused']=!0x1,_0x27038a+=_0x584588,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x593e58){
return _0x593e58;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x381c18){
return _0x381c18*_0x381c18;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x414702){
return-_0x414702*(_0x414702-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x17439d){
return 0x1>(_0x17439d*=0x2)?0.5*_0x17439d*_0x17439d:-0.5*(--_0x17439d*(_0x17439d-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x5f54fa){
return _0x5f54fa*_0x5f54fa*_0x5f54fa;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x456bc2){
return--_0x456bc2*_0x456bc2*_0x456bc2+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x59dfdb){
return 0x1>(_0x59dfdb*=0x2)?0.5*_0x59dfdb*_0x59dfdb*_0x59dfdb:0.5*((_0x59dfdb-=0x2)*_0x59dfdb*_0x59dfdb+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x205c58){
return _0x205c58*_0x205c58*_0x205c58*_0x205c58;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x595d38){
return-(--_0x595d38*_0x595d38*_0x595d38*_0x595d38-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x10fbbc){
return 0x1>(_0x10fbbc*=0x2)?0.5*_0x10fbbc*_0x10fbbc*_0x10fbbc*_0x10fbbc:-0.5*((_0x10fbbc-=0x2)*_0x10fbbc*_0x10fbbc*_0x10fbbc-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x4d389f){
return _0x4d389f*_0x4d389f*_0x4d389f*_0x4d389f*_0x4d389f;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x50d75b){
return(_0x50d75b-=0x1)*_0x50d75b*_0x50d75b*_0x50d75b*_0x50d75b+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x4263b3){
return 0x1>(_0x4263b3*=0x2)?0.5*_0x4263b3*_0x4263b3*_0x4263b3*_0x4263b3*_0x4263b3:0.5*((_0x4263b3-=0x2)*_0x4263b3*_0x4263b3*_0x4263b3*_0x4263b3+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x1c37c8){
return-Math['cos'](_0x1c37c8*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0xd05e74){
return Math['sin'](_0xd05e74*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x282662){
return-0.5*(Math['cos'](Math['PI']*_0x282662)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x17550d){
return 0x0==_0x17550d?0x0:Math['pow'](0x2,0xa*(_0x17550d-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x26b6bf){
return 0x1==_0x26b6bf?0x1:-Math['pow'](0x2,-0xa*_0x26b6bf)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x1897ad){
return 0x0==_0x1897ad?0x0:0x1==_0x1897ad?0x1:0x1>(_0x1897ad*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x1897ad-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x1897ad-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x2aeb89){
return-(Math['sqrt'](0x1-_0x2aeb89*_0x2aeb89)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x23a1b8){
return Math['sqrt'](0x1- --_0x23a1b8*_0x23a1b8);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x325a58){
return 0x1>(_0x325a58/=0.5)?-0.5*(Math['sqrt'](0x1-_0x325a58*_0x325a58)-0x1):0.5*(Math['sqrt'](0x1-(_0x325a58-=0x2)*_0x325a58)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x33b2c8){
var _0x2afcf2,_0x3eee2d=0.1,_0x527d67=0.4;
if(0x0==_0x33b2c8)return 0x0;
if(0x1==_0x33b2c8)return 0x1;
return _0x527d67||(_0x527d67=0.3),!_0x3eee2d||0x1>_0x3eee2d?(_0x3eee2d=0x1,_0x2afcf2=_0x527d67/0x4):_0x2afcf2=_0x527d67/(0x2*Math['PI'])*Math['asin'](0x1/_0x3eee2d),-(_0x3eee2d*Math['pow'](0x2,0xa*(_0x33b2c8-=0x1))*Math['sin'](0x2*(_0x33b2c8-_0x2afcf2)*Math['PI']/_0x527d67));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0xe7c6ac){
var _0x527e1c,_0x1ae292=0.1,_0x3861b8=0.4;
if(0x0==_0xe7c6ac)return 0x0;
if(0x1==_0xe7c6ac)return 0x1;
return _0x3861b8||(_0x3861b8=0.3),!_0x1ae292||0x1>_0x1ae292?(_0x1ae292=0x1,_0x527e1c=_0x3861b8/0x4):_0x527e1c=_0x3861b8/(0x2*Math['PI'])*Math['asin'](0x1/_0x1ae292),_0x1ae292*Math['pow'](0x2,-0xa*_0xe7c6ac)*Math['sin'](0x2*(_0xe7c6ac-_0x527e1c)*Math['PI']/_0x3861b8)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x4ab2e7){
var _0x40a01c,_0x345484=0.1,_0x246215=0.4;
if(0x0==_0x4ab2e7)return 0x0;
if(0x1==_0x4ab2e7)return 0x1;
return _0x246215||(_0x246215=0.3),!_0x345484||0x1>_0x345484?(_0x345484=0x1,_0x40a01c=_0x246215/0x4):_0x40a01c=_0x246215/(0x2*Math['PI'])*Math['asin'](0x1/_0x345484),0x1>(_0x4ab2e7*=0x2)?-0.5*_0x345484*Math['pow'](0x2,0xa*(_0x4ab2e7-=0x1))*Math['sin'](0x2*(_0x4ab2e7-_0x40a01c)*Math['PI']/_0x246215):0.5*_0x345484*Math['pow'](0x2,-0xa*(_0x4ab2e7-=0x1))*Math['sin'](0x2*(_0x4ab2e7-_0x40a01c)*Math['PI']/_0x246215)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x2ccb68){
return _0x2ccb68*_0x2ccb68*(2.70158*_0x2ccb68-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x46f439){
return(_0x46f439-=0x1)*_0x46f439*(2.70158*_0x46f439+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x24f1f4){
return 0x1>(_0x24f1f4*=0x2)?0.5*_0x24f1f4*_0x24f1f4*(3.5949095*_0x24f1f4-2.5949095):0.5*((_0x24f1f4-=0x2)*_0x24f1f4*(3.5949095*_0x24f1f4+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x43b3bb){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x43b3bb);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x59cef2){
return(_0x59cef2/=0x1)<0x1/2.75?7.5625*_0x59cef2*_0x59cef2:_0x59cef2<0x2/2.75?7.5625*(_0x59cef2-=1.5/2.75)*_0x59cef2+0.75:_0x59cef2<2.5/2.75?7.5625*(_0x59cef2-=2.25/2.75)*_0x59cef2+0.9375:7.5625*(_0x59cef2-=2.625/2.75)*_0x59cef2+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x576efa){
return 0.5>_0x576efa?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x576efa):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x576efa-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x3c55f7,_0x4d0f82){
var _0x45d81e=_0x3c55f7['length']-0x1,_0x596d3e=_0x45d81e*_0x4d0f82,_0xd57e63=Math['floor'](_0x596d3e),_0x1b0b1b=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x4d0f82?_0x1b0b1b(_0x3c55f7[0x0],_0x3c55f7[0x1],_0x596d3e):0x1<_0x4d0f82?_0x1b0b1b(_0x3c55f7[_0x45d81e],_0x3c55f7[_0x45d81e-0x1],_0x45d81e-_0x596d3e):_0x1b0b1b(_0x3c55f7[_0xd57e63],_0x3c55f7[_0xd57e63+0x1>_0x45d81e?_0x45d81e:_0xd57e63+0x1],_0x596d3e-_0xd57e63);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x285be0){
this['standing']=!0x1,_0x285be0['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x285be0['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x285be0['collision']['slope']){
var _0x55a0be=_0x285be0['collision']['slope'];
if(0x0<this['bounciness']){
var _0x59c9d2=this['vel']['x']*_0x55a0be['nx']+this['vel']['y']*_0x55a0be['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x55a0be['nx']*_0x59c9d2)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x55a0be['ny']*_0x59c9d2)*this['bounciness'];

}else _0x59c9d2=(this['vel']['x']*_0x55a0be['x']+this['vel']['y']*_0x55a0be['y'])/(_0x55a0be['x']*_0x55a0be['x']+_0x55a0be['y']*_0x55a0be['y']),this['vel']['x']=_0x55a0be['x']*_0x59c9d2,this['vel']['y']=_0x55a0be['y']*_0x59c9d2,_0x55a0be=Math['atan2'](_0x55a0be['x'],_0x55a0be['y']),_0x55a0be>this['slopeStanding']['min']&&_0x55a0be<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x285be0['pos']['x'],this['pos']['y']=_0x285be0['pos']['y'];

},'update':function(){
this['parent'](),null!==this['clickableLayer']&&'undefined'!==typeof this['clickableLayer']&&null!==this['clickableLayer']['update']&&'function'===typeof this['clickableLayer']['update']&&this['clickableLayer']['update'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x44f96d){
for(var _0x2a0166=0x0;
_0x2a0166<this['length'];
++_0x2a0166)if(this[_0x2a0166]===_0x44f96d)return _0x2a0166;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x21dcff){
this['_tweens']['push'](_0x21dcff);

},'remove':function(_0x254487){
_0x254487=this['_tweens']['indexOf'](_0x254487),-0x1!==_0x254487&&this['_tweens']['splice'](_0x254487,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x8b6525=0x0,_0x58b841=null;
_0x8b6525<this['_tweens']['length'];
)_0x58b841=this['_tweens'][_0x8b6525],_0x58b841['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x58b841),_0x58b841['pause']()),_0x8b6525++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x27a5c7=0x0;
_0x27a5c7<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x27a5c7]['resume'](),_0x27a5c7++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x2f0dac,_0x1c5074){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x35dae7=0x0;
for(_0x2f0dac=void 0x0!==_0x2f0dac?_0x2f0dac:ig['game']['tweens']['now']();
_0x35dae7<this['_tweens']['length'];
)this['_tweens'][_0x35dae7]['update'](_0x2f0dac)||_0x1c5074?_0x35dae7++:this['_tweens']['splice'](_0x35dae7,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x5edc9c){
this['_object']=_0x5edc9c;

},'to':function(_0x220cff,_0x36e2d5){
return this['_valuesEnd']=_0x220cff,void 0x0!==_0x36e2d5&&(this['_duration']=_0x36e2d5),this;

},'start':function(_0x2f9924){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x2f9924?_0x2f9924:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x18bf68 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x18bf68]instanceof Array){
if(0x0===this['_valuesEnd'][_0x18bf68]['length'])continue;
this['_valuesEnd'][_0x18bf68]=[this['_object'][_0x18bf68]]['concat'](this['_valuesEnd'][_0x18bf68]);

}void 0x0!==this['_object'][_0x18bf68]&&(this['_valuesStart'][_0x18bf68]=this['_object'][_0x18bf68],!0x1===this['_valuesStart'][_0x18bf68]instanceof Array&&(this['_valuesStart'][_0x18bf68]*=0x1),this['_valuesStartRepeat'][_0x18bf68]=this['_valuesStart'][_0x18bf68]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x22ca44=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x22ca44,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x221826=0x0,_0x18461b=this['_chainedTweens']['length'];
_0x221826<_0x18461b;
_0x221826++)this['_chainedTweens'][_0x221826]['stop']();

},'delay':function(_0xbebee6){
return this['_delayTime']=_0xbebee6,this;

},'repeat':function(_0x490417){
return this['_repeat']=_0x490417,this;

},'repeatDelay':function(_0x4f9c33){
return this['_repeatDelayTime']=_0x4f9c33,this;

},'yoyo':function(_0x3236ec){
return this['_yoyo']=_0x3236ec,this;

},'easing':function(_0x565a2e){
return this['_easingFunction']=_0x565a2e,this;

},'interpolation':function(_0x45ef4c){
return this['_interpolationFunction']=_0x45ef4c,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x26e67d){
return this['_onStartCallback']=_0x26e67d,this;

},'onUpdate':function(_0x276bd1){
return this['_onUpdateCallback']=_0x276bd1,this;

},'onComplete':function(_0x4efb4c){
return this['_onCompleteCallback']=_0x4efb4c,this;

},'onStop':function(_0x430993){
return this['_onStopCallback']=_0x430993,this;

},'onPause':function(_0x23945a){
return this['_onPauseCallback']=_0x23945a,this;

},'onResume':function(_0x482563){
return this['_onResumeCallback']=_0x482563,this;

},'update':function(_0x44b6bb){
var _0x465b0d,_0x4f7b9a,_0x37802f;
if(_0x44b6bb<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x4f7b9a=(_0x44b6bb-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x4f7b9a=0x1<_0x4f7b9a?0x1:_0x4f7b9a,_0x37802f=this['_easingFunction'](_0x4f7b9a);
for(_0x465b0d in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x465b0d]){
var _0x2640fd=this['_valuesStart'][_0x465b0d]||0x0,_0x2b10da=this['_valuesEnd'][_0x465b0d];
_0x2b10da instanceof Array?this['_object'][_0x465b0d]=this['_interpolationFunction'](_0x2b10da,_0x37802f):('string'===typeof _0x2b10da&&(_0x2b10da='+'===_0x2b10da['charAt'](0x0)||'-'===_0x2b10da['charAt'](0x0)?_0x2640fd+parseFloat(_0x2b10da):parseFloat(_0x2b10da)),'number'===typeof _0x2b10da&&(this['_object'][_0x465b0d]=_0x2640fd+(_0x2b10da-_0x2640fd)*_0x37802f));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x37802f);
if(0x1===_0x4f7b9a){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x465b0d in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x465b0d]&&(this['_valuesStartRepeat'][_0x465b0d]=_valuesStartRepeat[_0x465b0d]+parseFloat(_valuesEnd[_0x465b0d])),this['_yoyo']&&(_0x4f7b9a=this['_valuesStartRepeat'][_0x465b0d],this['_valuesStartRepeat'][_0x465b0d]=this['_valuesEnd'][_0x465b0d],this['_valuesEnd'][_0x465b0d]=_0x4f7b9a),this['_valuesStart'][_0x465b0d]=this['_valuesStartRepeat'][_0x465b0d];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x44b6bb+this['_repeatDelayTime']:_0x44b6bb+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x44b6bb=0x0;
for(_0x465b0d=this['_chainedTweens']['length'];
_0x44b6bb<_0x465b0d;
_0x44b6bb++)this['_chainedTweens'][_0x44b6bb]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x1b56b3=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x170cf7,_0xa5c225){
var _0x378183=_0x170cf7['length']-0x1,_0x251816=_0x378183*_0xa5c225,_0x1397f3=Math['floor'](_0x251816),_0xb46342=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0xa5c225?_0xb46342(_0x170cf7[0x0],_0x170cf7[0x1],_0x251816):0x1<_0xa5c225?_0xb46342(_0x170cf7[_0x378183],_0x170cf7[_0x378183-0x1],_0x378183-_0x251816):_0xb46342(_0x170cf7[_0x1397f3],_0x170cf7[_0x1397f3+0x1>_0x378183?_0x378183:_0x1397f3+0x1],_0x251816-_0x1397f3);

},'Bezier':function(_0xff2560,_0x135a29){
for(var _0x2d58b3=0x0,_0x145215=_0xff2560['length']-0x1,_0x447aeb=Math['pow'],_0xa6aaec=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x55fdba=0x0;
_0x55fdba<=_0x145215;
_0x55fdba++)_0x2d58b3+=_0x447aeb(0x1-_0x135a29,_0x145215-_0x55fdba)*_0x447aeb(_0x135a29,_0x55fdba)*_0xff2560[_0x55fdba]*_0xa6aaec(_0x145215,_0x55fdba);
return _0x2d58b3;

},'CatmullRom':function(_0x1ad797,_0x17e03b){
var _0x2595e1=_0x1ad797['length']-0x1,_0x56aa6f=_0x2595e1*_0x17e03b,_0x5ed90a=Math['floor'](_0x56aa6f),_0x243a76=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x1ad797[0x0]===_0x1ad797[_0x2595e1]?(0x0>_0x17e03b&&(_0x5ed90a=Math['floor'](_0x56aa6f=_0x2595e1*(0x1+_0x17e03b))),_0x243a76(_0x1ad797[(_0x5ed90a-0x1+_0x2595e1)%_0x2595e1],_0x1ad797[_0x5ed90a],_0x1ad797[(_0x5ed90a+0x1)%_0x2595e1],_0x1ad797[(_0x5ed90a+0x2)%_0x2595e1],_0x56aa6f-_0x5ed90a)):0x0>_0x17e03b?_0x1ad797[0x0]-(_0x243a76(_0x1ad797[0x0],_0x1ad797[0x0],_0x1ad797[0x1],_0x1ad797[0x1],-_0x56aa6f)-_0x1ad797[0x0]):0x1<_0x17e03b?_0x1ad797[_0x2595e1]-(_0x243a76(_0x1ad797[_0x2595e1],_0x1ad797[_0x2595e1],_0x1ad797[_0x2595e1-0x1],_0x1ad797[_0x2595e1-0x1],_0x56aa6f-_0x2595e1)-_0x1ad797[_0x2595e1]):_0x243a76(_0x1ad797[_0x5ed90a?_0x5ed90a-0x1:0x0],_0x1ad797[_0x5ed90a],_0x1ad797[_0x2595e1<_0x5ed90a+0x1?_0x2595e1:_0x5ed90a+0x1],_0x1ad797[_0x2595e1<_0x5ed90a+0x2?_0x2595e1:_0x5ed90a+0x2],_0x56aa6f-_0x5ed90a);

},'Utils':{
'Linear':function(_0x1cd504,_0x40c753,_0x3d9c09){
return(_0x40c753-_0x1cd504)*_0x3d9c09+_0x1cd504;

},'Bernstein':function(_0x377853,_0x34a5b4){
var _0x15379e=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x15379e(_0x377853)/_0x15379e(_0x34a5b4)/_0x15379e(_0x377853-_0x34a5b4);

},'Factorial':function(_0x3f1fa3){
var _0x445be3=0x1;
if(_0x1b56b3[_0x3f1fa3])return _0x1b56b3[_0x3f1fa3];
for(var _0x1141c5=_0x3f1fa3;
0x1<_0x1141c5;
_0x1141c5--)_0x445be3*=_0x1141c5;
return _0x1b56b3[_0x3f1fa3]=_0x445be3;

},'CatmullRom':function(_0x18a6ea,_0x5dbb85,_0x1d6ee6,_0x78123b,_0x384372){
_0x18a6ea=0.5*(_0x1d6ee6-_0x18a6ea),_0x78123b=0.5*(_0x78123b-_0x5dbb85);
var _0x5da7de=_0x384372*_0x384372;
return(0x2*_0x5dbb85-0x2*_0x1d6ee6+_0x18a6ea+_0x78123b)*_0x384372*_0x5da7de+(-0x3*_0x5dbb85+0x3*_0x1d6ee6-0x2*_0x18a6ea-_0x78123b)*_0x5da7de+_0x18a6ea*_0x384372+_0x5dbb85;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x8f4b22=getQueryVariable('webview');
if(_0x8f4b22)switch(_0x8f4b22){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x8f4b22=getQueryVariable('debug'))switch(_0x8f4b22){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x23e328,_0x275a10){
this['game']=_0x23e328,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x275a10);

},'loadLevel':function(_0x5f57ca){
for(var _0x3712b3 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0xe3c41a=ig['domHandler']['getElementById']('#'+_0x3712b3);
ig['domHandler']['hide'](_0xe3c41a);

}return this['currentLevel']=_0x5f57ca,this['game']['loadLevel'](this['levels'][_0x5f57ca]),!0x0;

},'loadLevelWithoutEntities':function(_0x20e04f){
return this['currentLevel']=_0x20e04f,this['game']['loadLevelWithoutEntities'](this['levels'][_0x20e04f]),!0x0;

},'append':function(_0xfb73f5){
return newLevels=[],'object'===typeof _0xfb73f5?(_0xfb73f5['constructor']===[]['constructor']?newLevels=_0xfb73f5:newLevels[0x0]=_0xfb73f5,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0xdb3491){
var _0xb00dfc=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0xdb3491&&(_0xb00dfc=i);
return 0x0<=_0xb00dfc?this['loadLevel'](_0xb00dfc):!0x1;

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

},'isSet':function(_0x1a46ba){
return null!==this['get'](_0x1a46ba);

},'initUnset':function(_0x482ad2,_0x4381c5){
null===this['get'](_0x482ad2)&&this['set'](_0x482ad2,_0x4381c5);

},'get':function(_0x25f47e){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x25f47e));

}catch(_0x5129b9){
return window['localStorage']['getItem'](_0x25f47e);

}
},'getInt':function(_0x2d87f5){
return~~this['get'](_0x2d87f5);

},'getFloat':function(_0x3e4c15){
return parseFloat(this['get'](_0x3e4c15));

},'getBool':function(_0x1599a8){
return!!this['get'](_0x1599a8);

},'key':function(_0x49e464){
return this['isCapable']()?window['localStorage']['key'](_0x49e464):null;

},'set':function(_0x2b097c,_0x47be1a){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x2b097c,JSON['stringify'](_0x47be1a));

}catch(_0x37ab87){
console['log'](_0x37ab87);

}
},'setHighest':function(_0x225e0a,_0x1f9ecc){
_0x1f9ecc>this['getFloat'](_0x225e0a)&&this['set'](_0x225e0a,_0x1f9ecc);

},'remove':function(_0x29d789){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x29d789);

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

}catch(_0x5105bb){

}
},'requestFullscreen':function(){
var _0x110362=document['documentElement'];
_0x110362['requestFullscreen']?_0x110362['requestFullscreen']():_0x110362['webkitRequestFullscreen']?_0x110362['webkitRequestFullscreen']():_0x110362['mozRequestFullScreen']?_0x110362['mozRequestFullScreen']():_0x110362['msRequestFullscreen']?_0x110362['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x231755){
var _0x885be0=ig['Fullscreen']['divs'],_0x1337e2;
for(_0x1337e2 in _0x885be0)_0x885be0=ig['domHandler']['getElementById']('#'+_0x1337e2),ig['domHandler']['hide'](_0x885be0);
return this['parent'](_0x231755);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x736b1d=ig['Fullscreen']['divs'],_0x598ab4;
for(_0x598ab4 in _0x736b1d){
var _0xa9c158=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x2c9d1f=ig['domHandler']['getElementById']('#'+_0x598ab4),_0x458c85=_0x736b1d[_0x598ab4]['entity_pos_x'],_0xebc371=_0x736b1d[_0x598ab4]['entity_pos_y'],_0x3be2e1=_0x736b1d[_0x598ab4]['width'],_0x15be66=_0x736b1d[_0x598ab4]['height'],_0x697f80=ig['domHandler']['getElementById']('#canvas'),_0x393d40=ig['domHandler']['getOffsets'](_0x697f80);
ig['ua']['mobile']?(_0x697f80=_0x393d40['left'],_0x393d40=_0x393d40['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x458c85=Math['floor'](_0x697f80+_0x458c85*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xebc371=Math['floor'](_0x393d40+_0xebc371*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x3be2e1=Math['floor'](_0x3be2e1*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x15be66=Math['floor'](_0x15be66*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x458c85=Math['floor'](_0x458c85*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xebc371=Math['floor'](_0xebc371*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3be2e1=Math['floor'](_0x3be2e1*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x15be66=Math['floor'](_0x15be66*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x697f80=_0x393d40['left'],_0x393d40=_0x393d40['top'],_0x458c85=Math['floor'](_0x697f80+_0x458c85*_0xa9c158)+'px',_0xebc371=Math['floor'](_0x393d40+_0xebc371*_0xa9c158)+'px',_0x3be2e1=Math['floor'](_0x3be2e1*_0xa9c158)+'px',_0x15be66=Math['floor'](_0x15be66*_0xa9c158)+'px'),ig['domHandler']['css'](_0x2c9d1f,{
'float':'left','position':'absolute','left':_0x458c85,'top':_0xebc371,'width':_0x3be2e1,'height':_0x15be66,'z-index':0x3
}),_0x736b1d[_0x598ab4]['font-size']&&ig['domHandler']['css'](_0x2c9d1f,{
'font-size':_0x736b1d[_0x598ab4]['font-size']*_0xa9c158+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x9cb010,_0x3dbcd6,_0x393ccc){
this['parent'](_0x9cb010,_0x3dbcd6,_0x393ccc),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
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
var _0x5b1d26=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x5b1d26?(ig['domHandler']['show'](_0x5b1d26),ig['domHandler']['attr'](_0x5b1d26,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x3655cd,_0xcf0d85){
_0x3655cd=this['pos']['x'],_0xcf0d85=this['pos']['y'];
if(this['isReady']&&!(this['prevPos']['x']===_0x3655cd&&this['prevPos']['y']===_0xcf0d85)){
ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'];
var _0x465fca=ig['domHandler']['getElementById']('#'+this['identifier']);
this['updateCSS'](_0x465fca),this['prevPos']['x']=_0x3655cd,this['prevPos']['y']=_0xcf0d85;

}
},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x30c242=this['identifier'],_0xcce794=this['invisImagePath'],_0x1d897c=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x1d897c,'id',_0x30c242),ig['domHandler']['attr'](_0x1d897c,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x11ff15=ig['domHandler']['create']('a'),_0x1e5128=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x1e5128,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x1e5128,'src',_0xcce794),ig['domHandler']['addEvent'](_0x1d897c,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x11ff15,_0x1e5128),ig['domHandler']['appendChild'](_0x1d897c,_0x11ff15),ig['domHandler']['appendToBody'](_0x1d897c),ig['Fullscreen']['divs'][_0x30c242]={

},ig['Fullscreen']['divs'][_0x30c242]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x30c242]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x30c242]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x30c242]['entity_pos_y']=this['pos']['y'],this['updateCSS'](_0x1d897c);

},'updateCSS':function(_0x5c9cca){
var _0x55876c=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x2f81da=ig['domHandler']['getElementById']('#canvas'),_0x2f81da=ig['domHandler']['getOffsets'](_0x2f81da),_0x37b32f=_0x2f81da['left'],_0xabaec3=_0x2f81da['top'];
console['log'](_0x2f81da['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x2f81da=Math['floor'](_0x37b32f+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xabaec3=Math['floor'](_0xabaec3+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x37b32f=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x55876c=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x2f81da=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xabaec3=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x37b32f=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x55876c=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x2f81da=ig['domHandler']['getElementById']('#canvas'),_0x2f81da=ig['domHandler']['getOffsets'](_0x2f81da),_0x37b32f=_0x2f81da['left'],_0xabaec3=_0x2f81da['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x2f81da=Math['floor'](_0x37b32f+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xabaec3=Math['floor'](_0xabaec3+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x37b32f=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x55876c=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x2f81da=Math['floor'](_0x37b32f+this['pos']['x']*_0x55876c)+'px',_0xabaec3=Math['floor'](_0xabaec3+this['pos']['y']*_0x55876c)+'px',_0x37b32f=Math['floor'](this['size']['x']*_0x55876c)+'px',_0x55876c=Math['floor'](this['size']['y']*_0x55876c)+'px');
ig['domHandler']['css'](_0x5c9cca,{
'float':'left','position':'absolute','left':_0x2f81da,'top':_0xabaec3,'width':_0x37b32f,'height':_0x55876c,'z-index':0x3
});

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x262ec3,_0x535bde,_0x181244){
switch(_0x181244){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x262ec3,_0x535bde);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x262ec3,_0x535bde);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x262ec3,_0x535bde);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x262ec3,_0x535bde);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x262ec3,_0x535bde);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x262ec3,_0x535bde);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x262ec3,_0x535bde);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x262ec3,_0x535bde);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x262ec3,_0x535bde);
default:return this['toAnchorDefault'](_0x262ec3,_0x535bde);

}
},'toAnchorDefault':function(_0x2b10ff,_0xff4b30){
return{
'x':_0x2b10ff+(this['width']-this['originalWidth'])/0x2,'y':_0xff4b30+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x240d47,_0x42d413){
return{
'x':_0x240d47+this['halfWidth'],'y':_0x42d413+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x16739d,_0x2ab159){
return{
'x':_0x16739d,'y':_0x2ab159+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x1836eb,_0x498ddd){
return{
'x':_0x1836eb+this['halfWidth'],'y':_0x498ddd
};

},'toAnchorRightMiddle':function(_0x33d7bc,_0x353949){
return{
'x':_0x33d7bc+this['width'],'y':_0x353949+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x4f1289,_0x5abc0a){
return{
'x':_0x4f1289+this['halfWidth'],'y':_0x5abc0a+this['height']
};

},'toAnchorTopLeft':function(_0x784e2c,_0x52e9a4){
return{
'x':_0x784e2c,'y':_0x52e9a4
};

},'toAnchorBottomLeft':function(_0x4696ba,_0x5da19a){
return{
'x':_0x4696ba,'y':_0x5da19a+this['height']
};

},'toAnchorTopRight':function(_0x485984,_0x3a06ef){
return{
'x':_0x485984+this['width'],'y':_0x3a06ef
};

},'toAnchorBottomRight':function(_0x58b554,_0x444ffc){
return{
'x':_0x58b554+this['width'],'y':_0x444ffc+this['height']
};

},'drawScaledImage':function(_0x41c0cc,_0x563e53,_0x293a53,_0x2d16f5,_0x485cd4,_0x13bbc2,_0x95a507){
_0x13bbc2||(_0x13bbc2=0x0),_0x95a507||(_0x95a507=0x0);
var _0xee18f0=ig['system']['context'];
_0xee18f0['save'](),_0xee18f0['translate'](_0x563e53,_0x293a53),(0x1!=_0x2d16f5||0x1!=_0x485cd4)&&_0xee18f0['scale'](_0x2d16f5,_0x485cd4),_0x41c0cc['draw'](-_0x41c0cc['width']*_0x13bbc2,-_0x41c0cc['height']*_0x95a507),_0xee18f0['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x3d5320=window['innerWidth'],_0x3fc410=window['innerHeight'],_0x51bb21=_0x3d5320/_0x3fc410,_0x4e42d2=this['originalResolution']['x']/this['originalResolution']['y'],_0x123720=0x0,_0x3c2e47=0x0;
this['windowSize']=new Vector2(_0x3d5320,_0x3fc410),_0x51bb21<_0x4e42d2?(_0x123720=this['originalResolution']['x'],_0x3c2e47=_0x123720/_0x51bb21,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x3c2e47/this['originalResolution']['y']):(_0x3c2e47=this['originalResolution']['y'],_0x123720=_0x3c2e47*_0x51bb21,ig['responsive']['scaleX']=_0x123720/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x3d5320/_0x123720,_0x3fc410/_0x3c2e47),this['desktop']['actualResolution']=new Vector2(_0x123720,_0x3c2e47),this['mobile']['actualResolution']=new Vector2(_0x123720,_0x3c2e47),this['desktop']['actualSize']=new Vector2(_0x3d5320,_0x3fc410),this['mobile']['actualSize']=new Vector2(_0x3d5320,_0x3fc410),ig['responsive']['width']=_0x123720,ig['responsive']['height']=_0x3c2e47,ig['responsive']['halfWidth']=_0x123720/0x2,ig['responsive']['halfHeight']=_0x3c2e47/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x4fbce9=0x0;
_0x4fbce9<this['coreDivsToResize']['length'];
_0x4fbce9++){
var _0x4ab0e7=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x4fbce9]),_0x4095a7=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x221468=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x4095a7&&(_0x4095a7=0x0),0x0>_0x221468&&(_0x221468=0x0),ig['domHandler']['resizeOffset'](_0x4ab0e7,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x4095a7,_0x221468);

}for(var _0x5e631f in this['adsToResize'])_0x4fbce9=ig['domHandler']['getElementById']('#'+_0x5e631f),_0x4ab0e7=ig['domHandler']['getElementById']('#'+_0x5e631f+'-Box'),_0x4095a7=(window['innerWidth']-this['adsToResize'][_0x5e631f]['box-width'])/0x2+'px',_0x221468=(window['innerHeight']-this['adsToResize'][_0x5e631f]['box-height'])/0x2+'px',_0x4fbce9&&ig['domHandler']['css'](_0x4fbce9,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x4ab0e7&&ig['domHandler']['css'](_0x4ab0e7,{
'left':_0x4095a7,'top':_0x221468
});
_0x4fbce9=ig['domHandler']['getElementById']('#canvas'),_0x4ab0e7=ig['domHandler']['getOffsets'](_0x4fbce9),_0x4fbce9=_0x4ab0e7['left'],_0x4ab0e7=_0x4ab0e7['top'],_0x4095a7=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x5e631f in this['dynamicClickableEntityDivs'])_0x221468=ig['domHandler']['getElementById']('#'+_0x5e631f),ig['domHandler']['css'](_0x221468,{
'float':'left','position':'absolute','left':Math['floor'](_0x4fbce9+this['dynamicClickableEntityDivs'][_0x5e631f]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x4ab0e7+this['dynamicClickableEntityDivs'][_0x5e631f]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x5e631f]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x5e631f]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x5e631f]['font-size']&&ig['domHandler']['css'](_0x221468,{
'font-size':this['dynamicClickableEntityDivs'][_0x5e631f]['font-size']*_0x4095a7+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x483275=window['innerWidth'],_0xfd2f4=window['innerHeight'],_0x491389=_0x483275/_0xfd2f4,_0x41e08a=ig['responsive']['originalWidth'],_0x426f40=ig['responsive']['originalHeight'],_0x6ad62c=_0x41e08a/_0x426f40,_0x21fba7=Math['max'](_0x41e08a,_0x426f40);
ig['ua']['mobile']&&(_0x21fba7=0x280),minSize=Math['min'](_0x41e08a,_0x426f40),_0x491389>_0x6ad62c?(_0xfd2f4>_0x426f40&&(_0xfd2f4=_0x426f40),_0x483275=Math['floor'](window['innerWidth']/window['innerHeight']*_0xfd2f4),_0x483275>_0x21fba7&&(_0x483275=_0x21fba7),_0xfd2f4=Math['floor'](window['innerHeight']/window['innerWidth']*_0x483275)):(_0x483275>_0x41e08a&&(_0x483275=_0x41e08a),_0xfd2f4=Math['floor'](window['innerHeight']/window['innerWidth']*_0x483275),_0xfd2f4>_0x21fba7&&(_0xfd2f4=_0x21fba7),_0x483275=Math['floor'](window['innerWidth']/window['innerHeight']*_0xfd2f4)),_0x41e08a=_0x491389=0x1,window['innerWidth']>_0x21fba7&&(_0x491389=window['innerWidth']/_0x21fba7),window['innerHeight']>_0x21fba7&&(_0x41e08a=window['innerHeight']/_0x21fba7),wgl['system']['engine']['setSize'](_0x483275,_0xfd2f4),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x491389,_0x41e08a)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x21fba7&&(ig['gameScene']['zoomFactor']=_0x21fba7/minSize),ig['wglW']=_0x483275,ig['wglH']=_0xfd2f4,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'isEntity':!0x0,'isVisible':!0x0,'init':function(_0xd4cbf9,_0x33816a,_0x3498c5){
this['parent'](_0xd4cbf9,_0x33816a,_0x3498c5),_0x3498c5['anchorType']||(this['anchorType']='none'),this['anchoredPositionX']=_0xd4cbf9,this['anchoredPositionY']=_0x33816a;

},'setAnchoredPosition':function(_0x32d864,_0x438f8f,_0x47ebaa){
_0x47ebaa||(_0x47ebaa='default'),this['anchorType']=_0x47ebaa,this['anchoredPositionX']=_0x32d864,this['anchoredPositionY']=_0x438f8f;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x8f9e9b=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
!0x0==this['isEntity']?(this['pos']['x']=_0x8f9e9b['x'],this['pos']['y']=_0x8f9e9b['y']):(this['pos']['x']=_0x8f9e9b['x']+ig['game']['screen']['x'],this['pos']['y']=_0x8f9e9b['y']+ig['game']['screen']['y']);

}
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
},'init':function(_0x273753,_0x305c1f,_0x8e2e14){
this['parent'](_0x273753,_0x305c1f,_0x8e2e14),this['_offset']['x']=this['offset']['x'],this['_offset']['y']=this['offset']['y'],this['_size']['x']=this['size']['x'],this['_size']['y']=this['size']['y'],this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x58da09=ig['system']['context'];
_0x58da09['save'](),_0x58da09['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x58da09['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0),_0x58da09['restore']();

},'setScale':function(_0x3de6ee,_0x4b9206){
var _0x57412c=this['size']['x'],_0x100e2b=this['size']['y'];
this['scale']['x']=_0x3de6ee||this['scale']['x'],this['scale']['y']=_0x4b9206||this['scale']['y'],this['_scale']['x']=this['scale']['x']/ ig['system']['scale'],this['_scale']['y']=this['scale']['y']/ ig['system']['scale'],this['offset']['x']=this['_offset']['x']*this['_scale']['x'],this['offset']['y']=this['_offset']['y']*this['_scale']['y'],this['size']['x']=this['_size']['x']*this['_scale']['x'],this['size']['y']=this['_size']['y']*this['_scale']['y'],this['pos']['x']+=(_0x57412c-this['size']['x'])/0x2,this['pos']['y']+=(_0x100e2b-this['size']['y'])/0x2;

}
});

}),this['START_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('plugins.branding.splash')['requires']('impact.impact','impact.entity')['defines'](function(){
ig['BrandingSplash']=ig['Class']['extend']({
'init':function(){
ig['game']['spawnEntity'](EntityBranding,0x0,0x0),console['log']('spawn\x20branding');

}
}),EntityBranding=ig['Entity']['extend']({
'autoUpdateScale':!0x1,'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x1743f6,_0x1e772c,_0x4dfbb7){
this['parent'](_0x1743f6,_0x1e772c,_0x4dfbb7),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x1743f6=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x1e772c=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x1743f6['chain'](_0x1e772c),_0x1743f6['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0xfce04c){
for(k in dynamicClickableEntityDivs)if(k==_0xfce04c)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x48aa76,_0x3a0669,_0x19cb2f){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x48aa76)?(ig['game']['showOverlay']([_0x48aa76]),$('#'+_0x48aa76)['find']('[href]')['attr']('href',_0x3a0669)):this['createClickableOutboundLayer'](_0x48aa76,_0x3a0669,'media/graphics/misc/invisible.png',_0x19cb2f));

},'createClickableOutboundLayer':function(_0x2fc32d,_0x1cfbd1,_0x3c071b,_0x550c02){
var _0x1bf0ff=ig['$new']('div');
_0x1bf0ff['id']=_0x2fc32d,document['body']['appendChild'](_0x1bf0ff),_0x1bf0ff=$('#'+_0x1bf0ff['id']),_0x1bf0ff['css']('float','left'),_0x1bf0ff['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x1ca59a=window['innerHeight']/mobileHeight,_0x463521=window['innerWidth']/mobileWidth;
_0x1bf0ff['css']('left',this['pos']['x']*_0x463521),_0x1bf0ff['css']('top',this['pos']['y']*_0x1ca59a),_0x1bf0ff['css']('width',this['size']['x']*_0x463521),_0x1bf0ff['css']('height',this['size']['y']*_0x1ca59a);

}else _0x1ca59a=w/0x2-destW/0x2,_0x463521=h/0x2-destH/0x2,console['log'](_0x1ca59a,_0x463521),_0x1bf0ff['css']('left',_0x1ca59a+this['pos']['x']*multiplier),_0x1bf0ff['css']('top',_0x463521+this['pos']['y']*multiplier),_0x1bf0ff['css']('width',this['size']['x']*multiplier),_0x1bf0ff['css']('height',this['size']['y']*multiplier);
_0x550c02?_0x1bf0ff['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x1cfbd1+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x3c071b+'\x27></a>'):_0x1bf0ff['html']('<a\x20href=\x27'+_0x1cfbd1+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x3c071b+'\x27></a>'),dynamicClickableEntityDivs[_0x2fc32d]={

},dynamicClickableEntityDivs[_0x2fc32d]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x2fc32d]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x2fc32d]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x2fc32d]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.primary')['requires']('impact.entity')['defines'](function(){
EntityPrimary=ig['Entity']['extend']({
'name':'primary','vertices':[],'sat':[],'drawShape':!0x0,'soundCheck':function(_0xfe6a94){
return ig['soundHandler']['sfxPlayer']['soundList'][_0xfe6a94]['_sounds'][0x0]['_ended'];

},'bitwiseRound':function(_0x14fac5){
return 0.5+_0x14fac5<<0x0;

},'randomInteger':function(_0xd2776,_0x274385){
return Math['floor'](Math['random']()*(_0x274385-_0xd2776+0x1))+_0xd2776;

},'randomFloat':function(_0x5f59b0,_0x5754a3){
return Math['random']()*(_0x5754a3-_0x5f59b0+0x1)+_0x5f59b0;

},'shuffleArray2':function(_0x480f69){
for(var _0xd8dfd9=_0x480f69['length'],_0x9a4857,_0x52dbbd;
0x0!==_0xd8dfd9;
)_0x52dbbd=Math['floor'](Math['random']()*_0xd8dfd9),_0xd8dfd9-=0x1,_0x9a4857=_0x480f69[_0xd8dfd9],_0x480f69[_0xd8dfd9]=_0x480f69[_0x52dbbd],_0x480f69[_0x52dbbd]=_0x9a4857;
return _0x480f69;

},'shuffleArray':function(_0x698da4){
for(var _0xc09b71=_0x698da4['length'],_0x137cf4,_0x1c8326;
0x0<_0xc09b71;
)_0x1c8326=Math['floor'](Math['random']()*_0xc09b71),_0xc09b71--,_0x137cf4=_0x698da4[_0xc09b71],_0x698da4[_0xc09b71]=_0x698da4[_0x1c8326],_0x698da4[_0x1c8326]=_0x137cf4;
return _0x698da4;

},'fnGetAngleRad':function(_0x2f6f2a,_0x17814c){
return Math['atan2'](_0x2f6f2a,_0x17814c);

},'fnGetDistance':function(_0x35b9b2,_0x26a513){
var _0x13d607=_0x35b9b2['x']-_0x26a513['x'],_0x12f631=_0x35b9b2['y']-_0x26a513['y'];
return Math['sqrt'](_0x13d607*_0x13d607+_0x12f631*_0x12f631);

},'fnGetQuadrantContext':function(){
var _0x38d74f=0.5*Math['PI'];
return{
'right':0x0,'bottom':_0x38d74f,'left':0x2*_0x38d74f,'top':-0x1*_0x38d74f
};

},'fnGetQuadrantAnimation':function(){
var _0x20d227=0.5*Math['PI'];
return{
'right':_0x20d227,'bottom':0x2*_0x20d227,'left':0x3*_0x20d227,'top':0x0
};

},'fnCtxDot':function(_0x1ac8b4,_0x1da8cf,_0x12bf62,_0xa0f0c5,_0x108105){
_0x108105=_0x108105||0x2,_0x1ac8b4['fillStyle']=_0xa0f0c5||'black',_0x1ac8b4['fillRect'](_0x1da8cf-_0x108105/0x2,_0x12bf62-_0x108105/0x2,_0x108105,_0x108105),_0x1ac8b4['restore']();

},'fnDrawText':function(_0xf2f718,_0x649838,_0x2fb26a,_0x533984,_0x54bcc8,_0x413090,_0x3fecad,_0x3f53bd,_0x108522){
ig['system']['context']['save'](),ig['system']['context']['font']=_0x54bcc8,ig['system']['context']['textAlign']=_0x413090||'center',ig['system']['context']['fillStyle']=_0x533984,ig['system']['context']['globalAlpha']=_0x108522||0x1,ig['system']['context']['fillText'](_0xf2f718,_0x649838,_0x2fb26a),ig['system']['context']['restore']();

},'fnDrawTextWithShadow':function(_0x1e2650,_0x4b66f5,_0x2f218e,_0x37dfa3,_0x48d947,_0x29eb13,_0x310f84,_0x4affe9,_0x2e1689,_0x90dfd7){
ig['system']['context']['save'](),ig['system']['context']['font']=_0x48d947,ig['system']['context']['textAlign']=_0x29eb13||'center',ig['system']['context']['fillStyle']=_0x37dfa3,ig['system']['context']['globalAlpha']=_0x2e1689||0x1,_0x90dfd7&&(ig['system']['context']['shadowBlur']=0xa,ig['system']['context']['shadowColor']='black'),ig['system']['context']['fillText'](_0x1e2650,_0x4b66f5,_0x2f218e),ig['system']['context']['restore']();

},'fnDrawGradientText':function(_0x181dd2,_0x1ba25a,_0x2c3e1a,_0x4945af,_0x11c947,_0x46ef0d,_0x2e5523,_0xfa6abc,_0x241c53,_0x10b5e4,_0x43007b,_0x35f57b,_0x3577d2,_0x55481c){
ig['system']['context']['save'](),_0x11c947=ig['system']['context']['createLinearGradient'](_0x11c947,_0x46ef0d,_0x2e5523,_0xfa6abc),_0x11c947['addColorStop'](_0x241c53,_0x35f57b),_0x11c947['addColorStop'](_0x10b5e4,_0x3577d2),_0x11c947['addColorStop'](_0x43007b,_0x55481c),ig['system']['context']['textAlign']='center',ig['system']['context']['font']=_0x181dd2,ig['system']['context']['fillStyle']=_0x11c947,ig['system']['context']['fillText'](_0x1ba25a,_0x2c3e1a,_0x4945af),ig['system']['context']['restore']();

},'fnDrawStrokeText':function(_0x25cb04,_0x4223cb,_0x385295,_0x695b2f,_0x27a9ba,_0x108b0c,_0x2b10aa,_0x5554ab){
ig['system']['context']['save'](),ig['system']['context']['font']=_0x108b0c,ig['system']['context']['lineWidth']=_0x27a9ba,ig['system']['context']['strokeStyle']=_0x695b2f,ig['system']['context']['textAlign']=_0x2b10aa||'center',ig['system']['context']['globalAlpha']=_0x5554ab||0x1,ig['system']['context']['strokeText'](_0x25cb04,_0x4223cb,_0x385295),ig['system']['context']['restore']();

},'fnDrawRectangle':function(_0x4e9bf9,_0x3faec9,_0x129a14,_0x405314,_0x3b355c,_0x403e46){
ig['system']['context']['save'](),ig['system']['context']['fillStyle']=_0x4e9bf9,ig['system']['context']['globalAlpha']=_0x403e46,ig['system']['context']['fillRect'](_0x405314,_0x3b355c,_0x3faec9,_0x129a14),ig['system']['context']['restore']();

},'roundRectTwo':function(_0x45a027,_0x974aa8,_0x114a31,_0x132774,_0x4ca59d,_0x5cbaa2,_0x193ea6,_0x54fb05,_0x12ad93,_0x146d4b,_0x132ffa){
'undefined'===typeof _0x54fb05&&(_0x54fb05=!0x0),'undefined'===typeof _0x5cbaa2&&(_0x5cbaa2=0x5);
if('number'===typeof _0x5cbaa2)_0x5cbaa2={
'tl':_0x5cbaa2,'tr':_0x5cbaa2,'br':_0x5cbaa2,'bl':_0x5cbaa2
};
else{
var _0x473491={
'tl':0x0,'tr':0x0,'br':0x0,'bl':0x0
},_0x9a1a86;
for(_0x9a1a86 in _0x473491)_0x5cbaa2[_0x9a1a86]=_0x5cbaa2[_0x9a1a86]||_0x473491[_0x9a1a86];

}_0x45a027['save'](),_0x45a027['globalAlpha']=_0x132ffa||0x1,_0x45a027['lineWidth']=0x5,_0x45a027['fillStyle']=_0x12ad93||'black',_0x45a027['strokeStyle']=_0x146d4b||'white',_0x45a027['beginPath'](),_0x45a027['moveTo'](_0x974aa8+_0x5cbaa2['tl'],_0x114a31),_0x45a027['lineTo'](_0x974aa8+_0x132774-_0x5cbaa2['tr'],_0x114a31),_0x45a027['quadraticCurveTo'](_0x974aa8+_0x132774,_0x114a31,_0x974aa8+_0x132774,_0x114a31+_0x5cbaa2['tr']),_0x45a027['lineTo'](_0x974aa8+_0x132774,_0x114a31+_0x4ca59d-_0x5cbaa2['br']),_0x45a027['quadraticCurveTo'](_0x974aa8+_0x132774,_0x114a31+_0x4ca59d,_0x974aa8+_0x132774-_0x5cbaa2['br'],_0x114a31+_0x4ca59d),_0x45a027['lineTo'](_0x974aa8+_0x5cbaa2['bl'],_0x114a31+_0x4ca59d),_0x45a027['quadraticCurveTo'](_0x974aa8,_0x114a31+_0x4ca59d,_0x974aa8,_0x114a31+_0x4ca59d-_0x5cbaa2['bl']),_0x45a027['lineTo'](_0x974aa8,_0x114a31+_0x5cbaa2['tl']),_0x45a027['quadraticCurveTo'](_0x974aa8,_0x114a31,_0x974aa8+_0x5cbaa2['tl'],_0x114a31),_0x45a027['closePath'](),_0x193ea6&&_0x45a027['fill'](),_0x54fb05&&_0x45a027['stroke'](),_0x45a027['restore']();

},'totalDaysinMonth':function(){
new Date()['getMonth']();

},'daysInMonth':function(_0x1ae6f6,_0x28d440){
return new Date(_0x28d440,_0x1ae6f6,0x0)['getDate']();

},'weekAndDay':function(){
for(var _0x24a94e=new Date(),_0x4e4618=0x0,_0x3d4682=_0x24a94e['getTime'](),_0x288776=_0x24a94e=_0x24a94e['getMonth']();
_0x288776==_0x24a94e;
)_0x4e4618++,_0x288776=new Date(_0x3d4682-0x240c8400*_0x4e4618)['getMonth']();
return _0x4e4618;

},'getMonthString':function(){
return this['month']=new Date()['getMonth'](),0x0==this['month']?this['month']='January':0x1==this['month']?this['month']='February':0x2==this['month']?this['month']='March':0x3==this['month']?this['month']='April':0x4==this['month']?this['month']='May':0x5==this['month']?this['month']='June':0x6==this['month']?this['month']='July':0x7==this['month']?this['month']='August':0x8==this['month']?this['month']='September':0x9==this['month']?this['month']='October':0xa==this['month']?this['month']='November':0xb==this['month']&&(this['month']='December'),this['month'];

},'getFullToday':function(){
this['objToday']=new Date(),weekday='Sunday\x20Monday\x20Tuesday\x20Wednesday\x20Thursday\x20Friday\x20Saturday'['split']('\x20'),dayOfWeek=weekday[this['objToday']['getDay']()],domEnder=(function(){
var _0x1c70f0=this['objToday'];
if(/1/['test'](parseInt((_0x1c70f0+'')['charAt'](0x0))))return'th';
return _0x1c70f0=parseInt((_0x1c70f0+'')['charAt'](0x1)),0x1==_0x1c70f0?'st':0x2==_0x1c70f0?'nd':0x3==_0x1c70f0?'rd':'th';

}()),dayOfMonth=this['today']+(0xa>this['objToday']['getDate']())?'0'+this['objToday']['getDate']()+domEnder:this['objToday']['getDate']()+domEnder,months='January\x20February\x20March\x20April\x20May\x20June\x20July\x20August\x20September\x20October\x20November\x20December'['split']('\x20'),curMonth=months[this['objToday']['getMonth']()],curYear=this['objToday']['getFullYear'](),curHour=0xc<this['objToday']['getHours']()?this['objToday']['getHours']()-0xc:0xa>this['objToday']['getHours']()?'0'+this['objToday']['getHours']():this['objToday']['getHours'](),curMinute=0xa>this['objToday']['getMinutes']()?'0'+this['objToday']['getMinutes']():this['objToday']['getMinutes'](),curSeconds=0xa>this['objToday']['getSeconds']()?'0'+this['objToday']['getSeconds']():this['objToday']['getSeconds'](),curMeridiem=0xc<this['objToday']['getHours']()?'PM':'AM',this['today']=curHour+':'+curMinute+'.'+curSeconds+curMeridiem+'\x20'+dayOfWeek+'\x20'+dayOfMonth+'\x20of\x20'+curMonth+',\x20'+curYear;

},'checkHighScoreWeek':function(){
this['high']=Math['max'](ig['game']['firstweek'][0x0],ig['game']['firstweek'][0x1],ig['game']['firstweek'][0x2],ig['game']['firstweek'][0x3],ig['game']['firstweek'][0x4],ig['game']['firstweek'][0x5],ig['game']['firstweek'][0x6]),ig['game']['allweek'][0x0]=this['high'],ig['game']['storage']['set']('plane-allweek',ig['game']['allweek']),this['high']=Math['max'](ig['game']['secondweek'][0x0],ig['game']['secondweek'][0x1],ig['game']['secondweek'][0x2],ig['game']['secondweek'][0x3],ig['game']['secondweek'][0x4],ig['game']['secondweek'][0x5],ig['game']['secondweek'][0x6]),ig['game']['allweek'][0x1]=this['high'],ig['game']['storage']['set']('plane-allweek',ig['game']['allweek']),this['high']=Math['max'](ig['game']['thirdweek'][0x0],ig['game']['thirdweek'][0x1],ig['game']['thirdweek'][0x2],ig['game']['thirdweek'][0x3],ig['game']['thirdweek'][0x4],ig['game']['thirdweek'][0x5],ig['game']['thirdweek'][0x6]),ig['game']['allweek'][0x2]=this['high'],ig['game']['storage']['set']('plane-allweek',ig['game']['allweek']),this['high']=Math['max'](ig['game']['fourthweek'][0x0],ig['game']['fourthweek'][0x1],ig['game']['fourthweek'][0x2],ig['game']['fourthweek'][0x3],ig['game']['fourthweek'][0x4],ig['game']['fourthweek'][0x5],ig['game']['fourthweek'][0x6]),ig['game']['allweek'][0x3]=this['high'],ig['game']['storage']['set']('plane-allweek',ig['game']['allweek']),this['high']=Math['max'](ig['game']['fifthweek'][0x0],ig['game']['fifthweek'][0x1],ig['game']['fifthweek'][0x2],ig['game']['fifthweek'][0x3],ig['game']['fifthweek'][0x4],ig['game']['fifthweek'][0x5],ig['game']['fifthweek'][0x6]),ig['game']['allweek'][0x4]=this['high'],ig['game']['storage']['set']('plane-allweek',ig['game']['allweek']);

},'dateSet':function(_0x22d932,_0x5da28d){
this['date']=new Date()['getDate'](),this['month']=new Date()['getMonth'](),this['week']&&(ig['game']['dateweek1'][_0x5da28d]=this['date'],ig['game']['storage']['set']('plane-dateweek1',ig['game']['dateweek1'])),this['week']&&(ig['game']['dateweek2'][_0x5da28d]=this['date'],ig['game']['storage']['set']('plane-dateweek2',ig['game']['dateweek2'])),this['week']&&(ig['game']['dateweek3'][_0x5da28d]=this['date'],ig['game']['storage']['set']('plane-dateweek3',ig['game']['dateweek3'])),this['week']&&(ig['game']['dateweek4'][_0x5da28d]=this['date'],ig['game']['storage']['set']('plane-dateweek4',ig['game']['dateweek4'])),this['week']&&(ig['game']['dateweek5'][_0x5da28d]=this['date'],ig['game']['storage']['set']('plane-dateweek5',ig['game']['dateweek5']));

},'wrapText':function(_0x50d0df,_0x13a4ed,_0x351d2c,_0x2138c7,_0x3551dc,_0x61015d){
_0x13a4ed=_0x13a4ed['split']('\x0a');
for(var _0x5ce483='',_0x39ce44=0x0;
_0x39ce44<_0x13a4ed['length'];
_0x39ce44++)_0x5ce483=_0x5ce483+_0x13a4ed[_0x39ce44]+'\x20breakLine\x20';
_0x13a4ed=_0x5ce483['split']('\x20'),_0x5ce483='';
for(_0x39ce44=0x0;
_0x39ce44<_0x13a4ed['length'];
_0x39ce44++)if('breakLine'!=_0x13a4ed[_0x39ce44]){
var _0xb9928d=_0x5ce483+_0x13a4ed[_0x39ce44]+'\x20';
_0x50d0df['measureText'](_0xb9928d)['width']>_0x3551dc&&0x0<_0x39ce44?(_0x50d0df['fillText'](_0x5ce483,_0x351d2c,_0x2138c7),_0x5ce483=_0x13a4ed[_0x39ce44]+'\x20',_0x2138c7+=_0x61015d):_0x5ce483=_0xb9928d;

}else _0x50d0df['fillText'](_0x5ce483,_0x351d2c,_0x2138c7),_0x5ce483='',_0x2138c7+=_0x61015d;
_0x50d0df['fillText'](_0x5ce483,_0x351d2c,_0x2138c7);

},'setSAT':function(_0x8dc2da){
this['sat']=[],this['vertices']=[_0x8dc2da];
for(_0x8dc2da=0x0;
_0x8dc2da<this['vertices']['length'];
_0x8dc2da++)for(var _0x5e3983=0x0;
_0x5e3983<this['vertices'][_0x8dc2da]['length'];
_0x5e3983++)this['vertices'][_0x8dc2da][_0x5e3983]['x']+=this['pos']['x']+0.5*this['size']['x'],this['vertices'][_0x8dc2da][_0x5e3983]['y']+=this['pos']['y']+0.5*this['size']['y'];
for(_0x8dc2da=0x0;
_0x8dc2da<this['vertices']['length'];
_0x8dc2da++)this['sat']['push'](new ig['SAT']['Shape'](this['vertices'][_0x8dc2da]));

},'showSAT':function(){
if(!0x0==ig['Entity']['_debugShowBoxes']){
var _0x375013=ig['system']['context'];
_0x375013['lineWidth']=0x2,_0x375013['strokeStyle']='rgb(0,255,188)';
for(var _0x1015b7=0x0;
_0x1015b7<this['vertices']['length'];
_0x1015b7++){
for(var _0x45f2f1=0x0;
_0x45f2f1<this['vertices'][_0x1015b7]['length'];
_0x45f2f1++){
var _0x33a592=this['vertices'][_0x1015b7][_0x45f2f1]['x'],_0x2cb373=this['vertices'][_0x1015b7][_0x45f2f1]['y'];
0x0==_0x45f2f1?(_0x375013['beginPath'](),_0x375013['moveTo'](_0x33a592,_0x2cb373)):_0x375013['lineTo'](_0x33a592,_0x2cb373);

}_0x375013['closePath'](),_0x375013['stroke']();

}
}
},'checkSAT':function(_0xf59b5e,_0x2fcc94){
for(var _0x2d1e9a=!0x1,_0x52cc54=0x0;
_0x52cc54<this['sat']['length'];
_0x52cc54++)if(ig['game']['sat']['simpleShapeIntersect'](this['getPointerSAT'](_0xf59b5e,_0x2fcc94),this['sat'][_0x52cc54])){
_0x2d1e9a=!0x0;
break;

}return _0x2d1e9a;

},'getPointerSAT':function(_0x2a159b,_0x50a563){
return new ig['SAT']['Shape']([{
'x':_0x2a159b,'y':_0x50a563
}]);

}
});

}),particle={
'velocity':null,'position':null,'create':function(_0xfe14ce,_0x1627ba,_0x404b47,_0x30174c){
var _0x2ca682=Object['create'](this);
return _0x2ca682['velocity']=vector['create'](0x0,0x0),_0x2ca682['velocity']['setLength'](_0x404b47),_0x2ca682['velocity']['setAngle'](_0x30174c),_0x2ca682['position']=vector['create'](_0xfe14ce,_0x1627ba),_0x2ca682;

},'update':function(){
this['position']['addTo'](this['velocity']);

}
},vector={
'_x':0x0,'_y':0x0,'create':function(_0x53a2ba,_0x574067){
var _0x803fee=Object['create'](this);
return _0x803fee['_y']=_0x574067,_0x803fee['_x']=_0x53a2ba,_0x803fee;

},'getX':function(){
return this['_x'];

},'getY':function(){
return this['_y'];

},'setX':function(_0x30a181){
this['_x']=_0x30a181;

},'setY':function(_0x38f365){
this['_y']=_0x38f365;

},'getLength':function(){
return Math['sqrt'](this['_x']*this['_x']+this['_y']*this['_y']);

},'getAngle':function(){
return Math['atan2'](this['_y'],this['_x']);

},'setAngle':function(_0x144723){
length=this['getLength'](),this['_y']=Math['cos'](_0x144723)*length,this['_x']=Math['sin'](_0x144723)*length;

},'setLength':function(_0xb7ad6b){
angle=this['getAngle'](),this['_y']=Math['cos'](angle)*_0xb7ad6b,this['_x']=Math['sin'](angle)*_0xb7ad6b;

},'add':function(_0x3219e1){
return vect=this['create'](this['_x']+_0x3219e1['_x'],this['_y']+_0x3219e1['_y']);

},'subtract':function(_0x5a9d5b){
return vect=this['create'](this['_x']-_0x5a9d5b['_x'],this['_y']-_0x5a9d5b['_y']);

},'multiply':function(_0xe87158){
return vector['create'](this['_x']*_0xe87158,this['_y']*_0xe87158);

},'divide':function(_0x37e47e){
return vector['create'](this['_x']/_0x37e47e,this['_y']/_0x37e47e);

},'scale':function(_0x4af7a6){
this['_x']*=_0x4af7a6,this['_y']*=_0x4af7a6;

},'addTo':function(_0x23aa07){
this['_x']+=_0x23aa07['_x'],this['_y']+=_0x23aa07['_y'];

},'subtractFrom':function(_0x5a7ebe){
this['_x']-=_0x5a7ebe['_x'],this['_y']-=_0x5a7ebe['_y'];

}
},ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector','game.entities.primary')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'disable':!0x1,'enableEffect':!0x0,'isEntity':!0x1,'isVisible':!0x0,'init':function(_0x51a0a6,_0x38b40d,_0x403412){
this['parent'](_0x51a0a6,_0x38b40d,_0x403412),this['_parent']&&(this['zIndex']=this['_parent']['zIndex']+0xa),this['zIndex']=this['btnZIndex']||this['zIndex'],this['btnImage']&&(this['size']={
'x':this['btnImage']['width'],'y':this['btnImage']['height']
},this['animSheet']=new ig['AnimationSheet'](this['btnImage']['path'],this['size']['x'],this['size']['y']),this['addAnim']('idle',0x1,[0x0],!0x0));

},'clicked':function(){
!this['_isTweening']&&!this['disable']&&(this['pressEffect'](),this['onClicked']?this['onClicked']():'');

},'clicking':function(){
this['_isTweening']||this['disable']||(this['onClicking']?this['onClicking']():'');

},'released':function(){
this['_isTweening']||this['disable']||(this['onReleased']?this['onReleased']():'');

},'pressEffect':function(){
this['enableEffect']?this['setPosTween'](this,this['anchoredPositionX'],this['anchoredPositionY']+0xa,0.07,0x0,this['returnPos']):this['handleClick']();

},'handleClick':function(){

},'quickHandleClick':function(){

},'enableClick':function(){
this['disable']=!0x1,'moregames'==this['name']&&this['show']();

},'disableClick':function(){
this['disable']=!0x0,'moregames'==this['name']&&this['hide']();

},'releasedOutside':function(){
this['_isTweening']||this['disable']||(this['onReleasedOutside']?this['onReleasedOutside']():'');

},'setPosTween':function(_0x551643,_0x2144d5,_0x2b35b2,_0x316d83,_0x45bfa0,_0x4a91a8){
'function'==typeof this['quickHandleClick']&&this['quickHandleClick'](),this['_isTweening']=!0x0,_0x551643['tween']({
'anchoredPositionY':_0x2b35b2
},_0x316d83,{
'onComplete':function(){
_0x4a91a8(_0x551643);

}['bind'](_0x551643),'delay':_0x45bfa0,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'returnPos':function(_0x3dc201){
_0x3dc201['tween']({
'anchoredPositionY':_0x3dc201['anchoredPositionY']-0xa
},0.3,{
'onComplete':function(){
_0x3dc201['_isTweening']=!0x1,_0x3dc201['handleClick']();

}['bind'](_0x3dc201),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'version':'1.0.0','pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x49f846){
this['pos']=new Vector2(_0x49f846['pos']['x'],_0x49f846['pos']['y']),this['size']=new Vector2(_0x49f846['size']['x'],_0x49f846['size']['y']);
var _0x2137eb='more-games',_0x54261c='https://example.invalid',_0x138cf4=!0x1;
_0x49f846['div_layer_name']&&(_0x2137eb=_0x49f846['div_layer_name']),_0x49f846['link']&&(_0x54261c=_0x49f846['link']),_0x49f846['newWindow']&&(_0x138cf4=_0x49f846['newWindow']),this['createClickableLayer'](_0x2137eb,_0x54261c,_0x138cf4);

},'createClickableLayer':function(_0x2f8d79,_0x2d4125,_0x48bf3f){
this['identifier']=_0x2f8d79;
var _0x22f1a4=ig['domHandler']['getElementById']('#'+_0x2f8d79);
_0x22f1a4?(ig['domHandler']['show'](_0x22f1a4),ig['domHandler']['attr'](_0x22f1a4,'href',_0x2d4125)):this['createClickableOutboundLayer'](_0x2f8d79,_0x2d4125,this['invisImagePath'],_0x48bf3f);

},'update':function(_0xb8ec3f,_0x1fd12d,_0x4eda8f,_0x2988d3){
this['pos']['x']===_0xb8ec3f&&this['pos']['y']===_0x1fd12d&&this['size']['x']===_0x4eda8f&&this['size']['y']===_0x2988d3||(this['pos']['x']=_0xb8ec3f,this['pos']['y']=_0x1fd12d,this['size']['x']=_0x4eda8f,this['size']['y']=_0x2988d3,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],_0xb8ec3f=ig['domHandler']['getElementById']('#'+this['identifier']),this['updateCSS'](_0xb8ec3f));

},'createClickableOutboundLayer':function(_0x317e06,_0x4b4d0e,_0x10d2cb,_0x2ece84){
var _0x18a940=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x18a940,'id',_0x317e06);
var _0x52c885=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x18a940,'mousedown',function(_0x2beca3){
_0x2beca3['preventDefault']();

}),_0x2ece84?(ig['domHandler']['attr'](_0x52c885,'href',_0x4b4d0e),ig['domHandler']['attr'](_0x52c885,'target','_blank')):ig['domHandler']['attr'](_0x52c885,'href',_0x4b4d0e),_0x4b4d0e=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x4b4d0e,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x4b4d0e,'src',_0x10d2cb),ig['domHandler']['addEvent'](_0x18a940,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x52c885,_0x4b4d0e),ig['domHandler']['appendChild'](_0x18a940,_0x52c885),ig['domHandler']['appendToBody'](_0x18a940),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x317e06]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x317e06]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x317e06]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x317e06]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x317e06]['entity_pos_y']=this['pos']['y'],this['updateCSS'](_0x18a940);

},'updateCSS':function(_0x3d2ffc){
var _0x1be903=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x5aa903=ig['domHandler']['getElementById']('#canvas'),_0x530e4b=ig['domHandler']['getOffsets'](_0x5aa903),_0x5aa903=_0x530e4b['left'],_0x530e4b=_0x530e4b['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x5aa903=Math['floor'](_0x5aa903+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x530e4b=Math['floor'](_0x530e4b+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x29091e=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1be903=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x5aa903=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x530e4b=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x29091e=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1be903=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x5aa903=ig['domHandler']['getElementById']('#canvas'),_0x530e4b=ig['domHandler']['getOffsets'](_0x5aa903),_0x5aa903=_0x530e4b['left'],_0x530e4b=_0x530e4b['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x5aa903=Math['floor'](_0x5aa903+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x530e4b=Math['floor'](_0x530e4b+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x29091e=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1be903=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x5aa903=Math['floor'](_0x5aa903+this['pos']['x']*_0x1be903)+'px',_0x530e4b=Math['floor'](_0x530e4b+this['pos']['y']*_0x1be903)+'px',_0x29091e=Math['floor'](this['size']['x']*_0x1be903)+'px',_0x1be903=Math['floor'](this['size']['y']*_0x1be903)+'px');
ig['domHandler']['css'](_0x3d2ffc,{
'float':'left','position':'absolute','left':_0x5aa903,'top':_0x530e4b,'width':_0x29091e,'height':_0x1be903,'z-index':0x3
});

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x4f602e,_0x47ac3f,_0x342e0d){
this['parent'](_0x4f602e,_0x47ac3f,_0x342e0d);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x342e0d&&_0x342e0d['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x342e0d['div_layer_name']?_0x342e0d['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x5bc227=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x5bc227);

},'hide':function(){
var _0x4ec94a=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x4ec94a);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x472cd0,_0x542814,_0x59e9eb){
this['parent'](_0x472cd0,_0x542814,_0x59e9eb);
if(_0x59e9eb)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x472cd0=_0x59e9eb['div_layer_name'],console['log']('settings.centralize:',_0x59e9eb['centralize']),_0x59e9eb['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x472cd0='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x472cd0,'centralize':centralize
});

}catch(_0x28f9ad){
console['log'](_0x28f9ad);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x186a0,'check':function(_0x4d65bd){
this['objectArray']['push'](_0x4d65bd);

},'clickObject':function(_0xa83786){
this['isFirstPressed']&&'function'==typeof _0xa83786['clicked']&&(_0xa83786['clicked'](),this['addToClickedObjectList'](_0xa83786)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0xa83786['clicking']&&_0xa83786['clicking'](),this['isReleased']&&'function'==typeof _0xa83786['released']&&(_0xa83786['released'](),this['removeFromClickedObjectList'](_0xa83786));

},'refreshPos':function(){
this['pos']['x']=ig['game']['io']['getClickPos']()['x']+ig['game']['screen']['x'],this['pos']['y']=ig['game']['io']['getClickPos']()['y']+ig['game']['screen']['y'];

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x3cc24e=null,_0x186640=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x186640&&(_0x186640=this['objectArray'][a]['zIndex'],_0x3cc24e=this['objectArray'][a]);
if(null!=_0x3cc24e)null!=this['hoveringItem']?this['hoveringItem']!=_0x3cc24e&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x3cc24e['over']&&_0x3cc24e['over']()):'function'==typeof _0x3cc24e['over']&&_0x3cc24e['over'](),this['hoveringItem']=_0x3cc24e,this['clickObject'](_0x3cc24e),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x3cc24e=0x0;
_0x3cc24e<this['clickedObjectList']['length'];
_0x3cc24e++)_0x186640=this['clickedObjectList'][_0x3cc24e],'function'==typeof _0x186640['releasedOutside']&&_0x186640['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x58c035){
this['clickedObjectList']['push'](_0x58c035);

},'removeFromClickedObjectList':function(_0x540074){
for(var _0x46d237=[],_0x34f2d2=0x0;
_0x34f2d2<this['clickedObjectList']['length'];
_0x34f2d2++){
var _0x559de1=this['clickedObjectList'][_0x34f2d2];
_0x559de1!=_0x540074&&_0x46d237['push'](_0x559de1);

}this['clickedObjectList']=_0x46d237;

},'draw':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x51c373,_0x109441,_0x2e7077){
this['parent'](_0x51c373,_0x109441,_0x2e7077);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x41de6e,_0x2e0c21,_0x371c84){
this['parent'](_0x41de6e,_0x2e0c21,_0x371c84),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x3ebc53){
for(k in dynamicClickableEntityDivs)if(k==_0x3ebc53)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x54acc3,_0x50b01a,_0x22c311){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x54acc3)?(ig['game']['showOverlay']([_0x54acc3]),$('#'+_0x54acc3)['find']('[href]')['attr']('href',_0x50b01a)):this['createClickableOutboundLayer'](_0x54acc3,_0x50b01a,'media/graphics/misc/invisible.png',_0x22c311));

},'createClickableOutboundLayer':function(_0x4e8512,_0x33d792,_0x3ef9a0,_0x5f1ca9){
var _0x5db77a=ig['$new']('div');
_0x5db77a['id']=_0x4e8512,document['body']['appendChild'](_0x5db77a),$('#'+_0x5db77a['id'])['css']('float','left'),$('#'+_0x5db77a['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x5db77a['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x5db77a['id'])['css']('position','absolute');
var _0xb126b9=w/0x2-destW/0x2,_0x4970f1=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x5db77a['id'])['css']('left',this['pos']['x']),$('#'+_0x5db77a['id'])['css']('top',this['pos']['y'])):($('#'+_0x5db77a['id'])['css']('left',_0xb126b9+this['pos']['x']*multiplier),$('#'+_0x5db77a['id'])['css']('top',_0x4970f1+this['pos']['y']*multiplier)),_0x5f1ca9?$('#'+_0x5db77a['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x33d792+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x3ef9a0+'\x27></a>'):$('#'+_0x5db77a['id'])['html']('<a\x20href=\x27'+_0x33d792+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x3ef9a0+'\x27></a>'),dynamicClickableEntityDivs[_0x4e8512]={

},dynamicClickableEntityDivs[_0x4e8512]['width']=$('#'+_0x5db77a['id'])['width'](),dynamicClickableEntityDivs[_0x4e8512]['height']=$('#'+_0x5db77a['id'])['height'](),dynamicClickableEntityDivs[_0x4e8512]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x4e8512]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x4266c3=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x4266c3['length'];
i++)_0x4266c3[i]!=this&&(_0x4266c3[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x1f96f6=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x1f96f6['length'];
i++)_0x1f96f6[i]!=this&&(_0x1f96f6[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.plugins.camera')['requires']('impact.entity')['defines'](function(){
EntityCameraControl=ig['Entity']['extend']({
'zIndex':0x2710,'init':function(_0x2eaa77,_0x1aadb4,_0x3c0aee){
this['endPos']=this['startPos']=null,this['trueClick']=this['dragging']=!0x1,ig['game']['screen']={
'x':0x0,'y':0x0
},ig['game']['camera']={
'x':0x0,'y':0x0
},ig['game']['shakes']={
'x':0x0,'y':0x0,'duration':0x0
},this['doubleClick']={
'elapsed':null,'active':!0x1
},this['default']={
'sensitivity':{
'drag':0xf,'keys':0x14
},'keybinds':{
'up':'up','down':'down','left':'left','right':'right'
},'boundary':{
'active':!0x0,'x1':0x190,'y1':0x190,'x2':0x190,'y2':0x190
}
},this['sensitivity']=JSON['parse'](JSON['stringify'](this['default']['sensitivity'])),this['keybinds']=JSON['parse'](JSON['stringify'](this['default']['keybinds'])),this['boundary']=JSON['parse'](JSON['stringify'](this['default']['boundary'])),this['updateCheck']=_0x3c0aee['updateCheck']?_0x3c0aee['updateCheck']:function(){
return!0x0;

};

},'update':function(){
this['updateCheck']()||(this['shakeCamera'](),this['cameraDrag']());

},'lifted':function(){
this['endPos']=this['startPos']=null,this['trueClick']=this['dragging']=!0x1,this['sensitivity']=JSON['parse'](JSON['stringify'](this['default']['sensitivity']));

},'cameraDrag':function(){
var _0x4109b2=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
if(_0x4109b2){
if(_0x4109b2['isFirstPressed'])this['startPos']=ig['game']['io']['getClickPos'](),this['trueClick']=!0x0;
else{
if(_0x4109b2['isPressed']&&0x0!=_0x4109b2['clickedObjectList']['length']){
for(var _0x5eb450=0x0;
_0x5eb450<_0x4109b2['clickedObjectList']['length'];
_0x5eb450++)(_0x4109b2['clickedObjectList'][_0x5eb450]['isVisible']||!_0x4109b2['clickedObjectList'][_0x5eb450]['isEntity'])&&this['lifted']();

}
}if(!0x0==this['trueClick']){
if(_0x4109b2['isReleased']||ig['ua']['mobile']&&'up'==_0x4109b2['state'])this['lifted']();
else{
if(null!=this['startPos']){
if(this['doubleClick']['active'])return;
this['dragging']=!0x0,this['endPos']=ig['game']['io']['getClickPos']();

}
}
}this['boundary']['active']&&(ig['game']['camera']['x']<=-this['boundary']['x1']&&(ig['game']['camera']['x']=-this['boundary']['x1']),ig['game']['camera']['y']<=-this['boundary']['y1']&&(ig['game']['camera']['y']=-this['boundary']['y1']),ig['game']['camera']['x']>=this['boundary']['x2']&&(ig['game']['camera']['x']=this['boundary']['x2']),ig['game']['camera']['y']>=this['boundary']['y2']&&(ig['game']['camera']['y']=this['boundary']['y2']));

}else this['pointer']=ig['game']['spawnEntity'](EntityPointer,0x0,0x0,{

});
if(null!=this['startPos']&&null!=this['endPos']){
if(this['doubleClick']['active'])return;
_0x4109b2=this['endPos'],_0x5eb450=0x0>=this['sensitivity']['drag']?0x0:0x64<=this['sensitivity']['drag']?0x64:this['sensitivity']['drag'],this['startPos']['x']-=(this['startPos']['x']-_0x4109b2['x'])/0x5,this['startPos']['y']-=(this['startPos']['y']-_0x4109b2['y'])/0x5,ig['game']['camera']['x']+=(this['startPos']['x']-_0x4109b2['x'])*(_0x5eb450/0x64),ig['game']['camera']['y']+=(this['startPos']['y']-_0x4109b2['y'])*(_0x5eb450/0x64),!0x1==this['trueClick']&&(_0x4109b2=ig['util']['distanceBetween'](this['startPos']['x'],this['startPos']['y'],this['endPos']['x'],this['endPos']['y']),0x0!=_0x4109b2&&0x1>=_0x4109b2&&this['lifted']());

}ig['game']['screen']['x']=ig['game']['camera']['x']+ig['game']['shakes']['x'],ig['game']['screen']['y']=ig['game']['camera']['y']+ig['game']['shakes']['y'];

},'shakeCamera':function(){
0x0<ig['game']['shakes']['duration']?(ig['game']['shakes']['duration']-=ig['system']['tick'],ig['game']['shakes']['x']=Math['floor'](0xa*Math['random']())-0x5,ig['game']['shakes']['y']=Math['floor'](0xa*Math['random']())-0x5):(ig['game']['shakes']['x']=0x0,ig['game']['shakes']['y']=0x0);

},'fnc_shakeCamera':function(_0x280e3f){
ig['game']['shakes']['duration']=_0x280e3f?_0x280e3f:0x1;

},'fnc_centerPos':function(_0x5b89dc,_0x5ebd37){
var _0x44e8f0=_0x5b89dc&&_0x5ebd37?!0x0:!0x1;
_0x5b89dc=_0x5b89dc?_0x5b89dc:ig['system']['width']/0x2,_0x5ebd37=_0x5ebd37?_0x5ebd37:ig['system']['height']/0x2,this['startPos']={
'x':ig['system']['width']/0x2-ig['game']['screen']['x'],'y':ig['system']['height']/0x2-ig['game']['screen']['y']
},this['endPos']={
'x':ig['system']['width']-_0x5b89dc,'y':ig['system']['height']-_0x5ebd37
},this['sensitivity']['drag']=this['default']['sensitivity']['drag']*(0x64+(0x64-this['default']['sensitivity']['drag']))/0x64,_0x44e8f0||(ig['game']['getEntitiesByType'](EntityPointer)[0x0]['isReleased']=!0x0,this['trueClick']=!0x1);

},'fnc_doubleClick':function(_0x18efa3){
_0x18efa3=_0x18efa3||{
'reset1st':function(){
console['log']('No\x20resets\x20for\x20double\x20click');

},'callback':function(){
console['log']('No\x20function\x20when\x20double\x20click\x20is\x20triggered');

},'updating':function(){
console['log']('Comment\x20this\x20out');

}
};
var _0xbf391e=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
if(_0xbf391e){
_0xbf391e['isFirstPressed']&&(this['doubleClick']['elapsed']>Date['now']()&&(this['doubleClick']['active']=!0x0,_0x18efa3['reset1st']()),this['doubleClick']['elapsed']=Date['now']()+0x12c);
if(this['doubleClick']['active']&&(_0xbf391e['isReleased']||ig['ua']['mobile']&&'up'==_0xbf391e['state']))this['doubleClick']['active']=!0x1,_0x18efa3['callback']();
_0x18efa3['updating']();

}
},'fnc_inputs':function(){
ig['input']['actions'][this['keybinds']['up']]&&(ig['game']['camera']['y']-=this['sensitivity']['keys']),ig['input']['actions'][this['keybinds']['down']]&&(ig['game']['camera']['y']+=this['sensitivity']['keys']),ig['input']['actions'][this['keybinds']['left']]&&(ig['game']['camera']['x']-=this['sensitivity']['keys']),ig['input']['actions'][this['keybinds']['right']]&&(ig['game']['camera']['x']+=this['sensitivity']['keys']);

},'updateCheck':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.plugins.text')['defines'](function(){
ig['ModText']={
'drawTextAndImage':function(_0x57c9f5,_0x2bbdc7,_0x444c9b,_0x1d251d){
var _0x18905c,_0x23a7f6;
_0x57c9f5['push']('\x0a');
var _0x509c70=ig['system']['context'],_0x2818be=0x0,_0xc07bb5=0x0,_0x17d5e2=_0x509c70['fillStyle'],_0x18ea92=_0x509c70['textAlign'],_0x5e38c6=0x0,_0x3a0938=0x0,_0x98b41f=0x0,_0x149f39=0x0,_0x575b6c=[],_0x5bef81=0x0,_0x84c4e4=0x0,_0x3c0261={
'color':{
'front':null,'back':null
},'width':0.2
},_0xec371=parseInt(_0x1d251d['spacing'])||0x0==_0x1d251d['spacing']?_0x1d251d['spacing']:0x5,_0x55a16e=_0x1d251d['alignParagraph'];
_0x3c0261['width']=parseInt(_0x1d251d['outlineWidth'])?_0x1d251d['outlineWidth']:0.2,_0x509c70['textBaseline']='center';
var _0x3ab85b=0x0;
for(_0x1d251d=0x0;
_0x1d251d<_0x57c9f5['length'];
_0x1d251d++)if('object'==typeof _0x57c9f5[_0x1d251d]){
if((!_0x57c9f5[_0x1d251d]['back']||!_0x57c9f5[_0x1d251d]['front'])&&_0x57c9f5[_0x1d251d]['image']['data']instanceof HTMLImageElement){
var _0x27c294=_0x57c9f5[_0x1d251d];
_0x18905c=_0x27c294['image']['width']*(_0x27c294['scale']['x']/_0x27c294['image']['width']),_0x23a7f6=_0x27c294['image']['height']*(_0x27c294['scale']['y']/_0x27c294['image']['height']),_0x3ab85b+=_0x18905c,_0x23a7f6>=_0x5e38c6&&(_0x5e38c6=_0x23a7f6),_0x23a7f6>=_0x98b41f&&(_0x98b41f=_0x23a7f6),_0x5bef81=0x1;

}
}else'string'==typeof _0x57c9f5[_0x1d251d]&&(ig['ModText']['checkHexColor'](_0x57c9f5[_0x1d251d])||('\x0a'==_0x57c9f5[_0x1d251d]?(_0x575b6c['push'](_0x3ab85b),_0x3a0938<=_0x3ab85b&&(_0x3a0938=_0x3ab85b),_0x3ab85b=0x0):(_0x3ab85b+=_0x509c70['measureText'](_0x57c9f5[_0x1d251d])['width'],_0x509c70['measureText']('M')['fontBoundingBoxAscent']>=_0x5e38c6&&(_0x5e38c6=_0x509c70['measureText']('M')['fontBoundingBoxAscent']),_0x509c70['measureText']('M')['fontBoundingBoxAscent']>=_0x149f39&&(_0x149f39=_0x509c70['measureText']('M')['fontBoundingBoxAscent']))),_0x84c4e4=0x1);
switch(_0x509c70['textAlign']){
case'center':_0x3ab85b=_0x3a0938/0x2;
break;
case'right':_0x3ab85b=_0x3a0938;
break;
default:_0x3ab85b=0x0;

}_0x509c70['textAlign']='left';
var _0x1efec5=0x0,_0x5d3cc8=0x0;
for(_0x1d251d=0x0;
_0x1d251d<_0x57c9f5['length'];
_0x1d251d++){
switch(_0x55a16e){
case'center':_0x5d3cc8=(_0x3a0938-_0x575b6c[_0x1efec5])/0x2;
break;
case'right':_0x5d3cc8=_0x3a0938-_0x575b6c[_0x1efec5];
break;
default:_0x5d3cc8=0x0;

}if('object'==typeof _0x57c9f5[_0x1d251d]){
if(_0x57c9f5[_0x1d251d]['back']&&_0x57c9f5[_0x1d251d]['front'])_0x3c0261['color']['back']=_0x57c9f5[_0x1d251d]['back'],_0x3c0261['color']['front']=_0x57c9f5[_0x1d251d]['front'],parseInt(_0x57c9f5[_0x1d251d]['width'])&&(_0x3c0261['width']=_0x57c9f5[_0x1d251d]['width']);
else{
if(_0x57c9f5[_0x1d251d]['image']['data']instanceof HTMLImageElement){
_0x27c294=_0x57c9f5[_0x1d251d],_0x18905c=_0x27c294['image']['width']*(_0x27c294['scale']['x']/_0x27c294['image']['width']),_0x23a7f6=_0x27c294['image']['height']*(_0x27c294['scale']['y']/_0x27c294['image']['height']);
var _0x4e3444=0x0;
_0x5e38c6>=_0x23a7f6&&(_0x4e3444=(_0x5e38c6-_0x23a7f6)/0x2),_0x509c70['save'](),_0x98b41f>=_0x149f39||!_0x84c4e4?_0x509c70['translate'](_0x2bbdc7+_0x2818be-_0x3ab85b+_0x5d3cc8,_0x444c9b+_0x4e3444+_0xc07bb5-_0x98b41f/0x2):_0x509c70['translate'](_0x2bbdc7+_0x2818be-_0x3ab85b+_0x5d3cc8,_0x444c9b+_0x4e3444+_0xc07bb5+0.75*(_0x149f39-_0x98b41f)),_0x509c70['scale'](_0x27c294['scale']['x']/_0x27c294['image']['width'],_0x27c294['scale']['y']/_0x27c294['image']['height']),_0x27c294['image']['draw'](0x0,0x0),_0x509c70['restore'](),_0x2818be+=_0x18905c;

}
}
}else'string'==typeof _0x57c9f5[_0x1d251d]&&(ig['ModText']['checkHexColor'](_0x57c9f5[_0x1d251d])?_0x509c70['fillStyle']=_0x57c9f5[_0x1d251d]:'\x0a'==_0x57c9f5[_0x1d251d]?(_0x2818be=0x0,_0xc07bb5+=_0x5e38c6+_0xec371,_0x1efec5+=0x1):(_0x23a7f6=_0x57c9f5[_0x1d251d],_0x18905c=_0x509c70['measureText'](_0x23a7f6)['width'],_0x4e3444=0x0,_0x5e38c6<=_0x509c70['measureText']('M')['fontBoundingBoxAscent']&&(_0x4e3444=(_0x509c70['measureText']('M')['fontBoundingBoxAscent']-_0x5e38c6)/0x2),_0x27c294=!0x1,_0x3c0261['color']&&_0x3c0261['color']['back']&&_0x3c0261['color']['front']&&(_0x27c294=!0x0),_0x27c294?_0x98b41f>=_0x149f39||!_0x5bef81?ig['ModText']['drawOutlineText'](_0x23a7f6,_0x2bbdc7+_0x2818be-_0x3ab85b+_0x5d3cc8,_0x444c9b+_0x4e3444+_0xc07bb5+_0x149f39/0x3,_0x3c0261):ig['ModText']['drawOutlineText'](_0x23a7f6,_0x2bbdc7+_0x2818be-_0x3ab85b+_0x5d3cc8,_0x444c9b+_0x4e3444+_0xc07bb5+_0x98b41f-(_0x98b41f-_0x149f39),_0x3c0261):_0x98b41f>=_0x149f39||!_0x5bef81?_0x509c70['fillText'](_0x23a7f6,_0x2bbdc7+_0x2818be-_0x3ab85b+_0x5d3cc8,_0x444c9b+_0x4e3444+_0xc07bb5+_0x149f39/0x3):_0x509c70['fillText'](_0x23a7f6,_0x2bbdc7+_0x2818be-_0x3ab85b+_0x5d3cc8,_0x444c9b+_0x4e3444+_0xc07bb5+_0x98b41f-(_0x98b41f-_0x149f39)),_0x2818be+=_0x18905c));

}_0x509c70['fillStyle']=_0x17d5e2,_0x509c70['textAlign']=_0x18ea92;

},'drawOutlineText':function(_0x3ddf38,_0x281511,_0x532a1f,_0x2a22a6){
var _0x5a1332=ig['system']['context'],_0x1f028b=parseInt(_0x5a1332['font']['replace'](/\D/g,''));
_0x5a1332['strokeStyle']=_0x2a22a6['color']['back'],_0x5a1332['fillStyle']=_0x2a22a6['color']['front'],_0x5a1332['miterLimit']=0x2,_0x5a1332['lineJoin']='circle',_0x5a1332['lineWidth']=_0x1f028b*_0x2a22a6['width'],_0x5a1332['strokeText'](_0x3ddf38,_0x281511,_0x532a1f),_0x5a1332['lineWidth']=0x2,_0x5a1332['fillText'](_0x3ddf38,_0x281511,_0x532a1f);

},'checkHexColor':function(_0x130fe5){
return/^#([0-9A-F]{
3
}){
1,2
}$/i['test'](_0x130fe5);

}
};

}),ig['baked']=!0x0,ig['module']('game.plugins.thunder')['defines'](function(){
VectorLightning=function(_0x133388,_0x221a41,_0x4b8f70,_0x452572){
this['X']=_0x133388,this['Y']=_0x221a41,this['X1']=_0x4b8f70,this['Y1']=_0x452572;

},VectorLightning['prototype']={
'dX':function(){
return this['X1']-this['X'];

},'dY':function(){
return this['Y1']-this['Y'];

},'Normalized':function(){
var _0x5aae3b=this['Length']();
return new VectorLightning(this['X'],this['Y'],this['X']+this['dX']()/_0x5aae3b,this['Y']+this['dY']()/_0x5aae3b);

},'Length':function(){
return Math['sqrt'](Math['pow'](this['dX'](),0x2)+Math['pow'](this['dY'](),0x2));

},'Multiply':function(_0x2fd3ec){
return new VectorLightning(this['X'],this['Y'],this['X']+this['dX']()*_0x2fd3ec,this['Y']+this['dY']()*_0x2fd3ec);

},'Clone':function(){
return new VectorLightning(this['x'],this['y'],this['X1'],this['Y1']);

}
},Lightning=function(){
this['config']={
'enabled':!0x0,'Threshold':0x1,'Segments':0x5,'GlowColor':'#FF0000','GlowWidth':0x14,'GlowBlur':0x28,'GlowAlpha':0x1e,'Color':'#FFD100','Width':0x5,'Blur':0x1e,'BlurColor':'#00D100','Alpha':0x1
};

},Lightning['prototype']={
'Cast':function(_0x17d6c9,_0x1953d9,_0x2e7b57){
_0x17d6c9['save']();
if(_0x1953d9&&_0x2e7b57&&(_0x2e7b57=new VectorLightning(_0x1953d9['X1'],_0x1953d9['Y1'],_0x2e7b57['X1'],_0x2e7b57['Y1']),!(this['config']['Threshold']&&_0x2e7b57['Length']()>_0x17d6c9['canvas']['width']*this['config']['Threshold']))){
var _0x161b88=_0x2e7b57['Length'](),_0x5d4f3b=_0x1953d9;
_0x1953d9=_0x161b88/_0x17d6c9['canvas']['width'];
var _0x207d64=Math['floor'](this['config']['Segments']*_0x1953d9),_0x161b88=_0x161b88/_0x207d64;
if(this['config']['enabled'])for(var _0x5441ca=0x1;
_0x5441ca<=_0x207d64;
_0x5441ca++){
var _0x20443a=_0x2e7b57['Multiply'](0x1/_0x207d64*_0x5441ca);
_0x5441ca!=_0x207d64&&(_0x20443a['Y1']+=0.5*_0x161b88*Math['random']()*(0.5>Math['random']()?-0x1:0x1),_0x20443a['X1']+=0.5*_0x161b88*Math['random']()*(0.5>Math['random']()?-0x1:0x1)),_0x5d4f3b=new VectorLightning(_0x5d4f3b['X1'],_0x5d4f3b['Y1'],_0x20443a['X1'],_0x20443a['Y1']),this['Line'](_0x17d6c9,_0x5d4f3b,{
'Color':this['config']['GlowColor'],'With':this['config']['GlowWidth']*_0x1953d9,'Blur':this['config']['GlowBlur']*_0x1953d9,'BlurColor':this['config']['GlowColor'],'Alpha':this['Random'](this['config']['GlowAlpha'],0x2*this['config']['GlowAlpha'])/0x64
}),this['Line'](_0x17d6c9,_0x5d4f3b,{
'Color':this['config']['Color'],'With':this['config']['Width'],'Blur':this['config']['Blur'],'BlurColor':this['config']['BlurColor'],'Alpha':this['config']['Alpha']
});

}_0x17d6c9['restore']();

}
},'Circle':function(_0x2f1777,_0x380dd7){
_0x2f1777['beginPath'](),_0x2f1777['arc'](_0x380dd7['X1'],_0x380dd7['Y1'],0x14,0x0,0x2*Math['PI'],!0x1),_0x2f1777['fillStyle']='white',_0x2f1777['shadowBlur']=0x64,_0x2f1777['shadowColor']='#2319FF',_0x2f1777['fill']();

},'Line':function(_0x55bb5d,_0x4a9c5f,_0x537e66){
_0x55bb5d['beginPath'](),_0x55bb5d['strokeStyle']=_0x537e66['Color'],_0x55bb5d['lineWidth']=_0x537e66['With'],_0x55bb5d['moveTo'](_0x4a9c5f['X'],_0x4a9c5f['Y']),_0x55bb5d['lineTo'](_0x4a9c5f['X1'],_0x4a9c5f['Y1']),_0x55bb5d['globalAlpha']=_0x537e66['Alpha'],_0x55bb5d['shadowBlur']=_0x537e66['Blur'],_0x55bb5d['shadowColor']=_0x537e66['BlurColor'],_0x55bb5d['stroke']();

},'Random':function(_0x5180e0,_0x4a39b7){
return Math['floor'](Math['random']()*(_0x4a39b7-_0x5180e0))+_0x5180e0;

}
};

}),ig['baked']=!0x0,ig['module']('game.plugin')['requires']('impact.image')['defines'](function(){
ig['Image']['inject']({
'drawScale':function(_0x37b596,_0x3fed42,_0x1a8977,_0x4a4187){
this['loaded']&&(ig['system']['context']['drawImage'](this['data'],0x0,0x0,this['width'],this['height'],_0x37b596,_0x3fed42,_0x1a8977,_0x4a4187),ig['Image']['drawCount']++);

}
}),ig['util']={
'pi2':0x2*Math['PI'],'pio2':Math['PI']/0x2,'lerp':function(_0x368622,_0x55d679,_0x518c79){
return _0x518c79=0x0>_0x518c79?0x0:_0x518c79,_0x368622+(_0x55d679-_0x368622)*(0x1<_0x518c79?0x1:_0x518c79);

},'clamp':function(_0x579a76,_0x2581e5,_0x44acad){
return Math['max'](_0x2581e5,Math['min'](_0x44acad,_0x579a76));

},'distanceBetweenPoints':function(_0x39f692,_0x11c49d){
return Math['sqrt'](Math['pow'](_0x39f692['x']-_0x11c49d['x'],0x2)+Math['pow'](_0x39f692['y']-_0x11c49d['y'],0x2));

},'distanceBetween':function(_0x505d92,_0x2aa039,_0x14563e,_0x57efcf){
return Math['sqrt'](Math['pow'](_0x14563e-_0x505d92,0x2)+Math['pow'](_0x57efcf-_0x2aa039,0x2));

},'angleBetweenPoints':function(_0x1c4c37,_0x313906){
return Math['atan2'](_0x313906['y']-_0x1c4c37['y'],_0x313906['x']-_0x1c4c37['x']);

},'angleBetween':function(_0x24b18c,_0x15b286,_0x24b049,_0x503cb4){
return Math['atan2'](_0x503cb4-_0x15b286,_0x24b049-_0x24b18c);

},'toRad':function(_0x49054e){
return _0x49054e/0xb4*Math['PI'];

},'toDeg':function(_0x34965a){
return 0xb4*(_0x34965a/Math['PI']);

},'rBetween':function(_0x1c37da,_0x1e36c6){
return _0x1c37da+Math['random']()*(_0x1e36c6-_0x1c37da);

},'iBetween':function(_0x75f9da,_0xe1e198){
return _0x75f9da+Math['floor'](Math['random']()*(_0xe1e198-_0x75f9da+0x1));

},'containPoint':function(_0x3d9677,_0x354c8c){
for(var _0x2932f9,_0xa905af=0x0;
_0xa905af<_0x3d9677['length'];
_0xa905af++){
var _0x22aaeb=_0xa905af+0x1;
_0x22aaeb==_0x3d9677['length']&&(_0x22aaeb=0x0);
var _0x1e3677=_0x3d9677[_0xa905af],_0x22aaeb=_0x3d9677[_0x22aaeb],_0x1e3677=(_0x354c8c['y']-_0x1e3677['y'])*(_0x22aaeb['x']-_0x1e3677['x'])-(_0x354c8c['x']-_0x1e3677['x'])*(_0x22aaeb['y']-_0x1e3677['y']);
if(0x0==_0x1e3677)break;
if(0x0===_0xa905af)_0x2932f9=_0x1e3677;
else{
if(0x0>_0x2932f9*_0x1e3677)return!0x1;

}
}return!0x0;

},'pick':function(_0x416da4){
var _0x1bb29d=Math['floor'](Math['random']()*_0x416da4['length']);
return _0x416da4['splice'](_0x1bb29d,0x1)[0x0];

},'randomIn':function(_0x5a1f3c){
var _0x24d2bc=Math['floor'](Math['random']()*_0x5a1f3c['length']);
return _0x5a1f3c[_0x24d2bc];

}
},ig['drawUtil']={
'fontStyle':function(_0x14dce2,_0x2d8a7b,_0x1aaff2){
var _0x51db10=ig['system']['context'];
_0x51db10['font']=_0x14dce2,_0x51db10['fillStyle']=_0x2d8a7b,_0x51db10['textAlign']=_0x1aaff2;

},'strokeStyle':function(_0x31698d,_0x5b098e){
var _0x4d179d=ig['system']['context'];
_0x4d179d['strokeStyle']=_0x31698d,_0x4d179d['lineWidth']=_0x5b098e;

},'fillTextStroke':function(_0x31a3f2,_0xbbe675,_0x582183){
var _0x420fca=ig['system']['context'];
_0x420fca['strokeText'](_0x31a3f2,_0xbbe675,_0x582183),_0x420fca['fillText'](_0x31a3f2,_0xbbe675,_0x582183);

},'clearScreen':function(_0x3b663b){
var _0x11312b=ig['system']['context'];
_0x11312b['fillStyle']=_0x3b663b,_0x11312b['clearRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'fillScreen':function(_0x30e9da){
var _0x3f4d7b=ig['system']['context'];
_0x3f4d7b['fillStyle']=_0x30e9da,_0x3f4d7b['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'roundRect':function(_0x33eb12,_0x4059e5,_0x32c8dd,_0x5da67b,_0x21cd74){
var _0x9c37fe=ig['system']['context'];
return _0x9c37fe['beginPath'](),_0x9c37fe['moveTo'](_0x33eb12+_0x21cd74,_0x4059e5),_0x9c37fe['arcTo'](_0x33eb12+_0x32c8dd,_0x4059e5,_0x33eb12+_0x32c8dd,_0x4059e5+_0x5da67b,_0x21cd74),_0x9c37fe['arcTo'](_0x33eb12+_0x32c8dd,_0x4059e5+_0x5da67b,_0x33eb12,_0x4059e5+_0x5da67b,_0x21cd74),_0x9c37fe['arcTo'](_0x33eb12,_0x4059e5+_0x5da67b,_0x33eb12,_0x4059e5,_0x21cd74),_0x9c37fe['arcTo'](_0x33eb12,_0x4059e5,_0x33eb12+_0x32c8dd,_0x4059e5,_0x21cd74),_0x9c37fe['closePath'](),_0x9c37fe;

}
};

}),ig['baked']=!0x0,ig['module']('game.data.configurations')['defines'](function(){
ig['SaveData']={
'maxedLevels':0x3,'unlockAllLevels':!0x1,'unlocks':0x1,'player':{
'premiums':0x0
}
},ig['GameConfig']={
'computeShopPurchase':function(_0x34ea5e){
return _0x34ea5e;

},'computeBuy':function(_0x52dc7a){
return _0x52dc7a;

},'computeUpgrade':function(_0x56343b){
return Math['floor'](0.25*_0x56343b['towerCost']*_0x56343b['stats']['info']['level']);

},'computeSelling':function(_0x596c04){
return Math['floor'](0.25*_0x596c04['towerCost']+0x5*_0x596c04['stats']['info']['level']);

},'bullet':{
'normal-1':new ig['Image']('media/graphics/sprites/game/projectiles/projectile-1.png'),'normal-2':new ig['Image']('media/graphics/sprites/game/projectiles/projectile-2.png'),'normal-3':new ig['Image']('media/graphics/sprites/game/projectiles/projectile-3.png')
},'targetingSystemProcesses':['nearest','farthest','youngest','oldest'],'tower':{
'Basic':{
'cost':0x14,'targetingSystem':{
'process':'nearest','locking':!0x0
},'stats':{
'name':'Basic\x20Tower','description':'A\x20simple\x20tower;
\x0a;
for\x20shooting;
\x0a;
down\x20enemies;
\x0a;
in\x20its\x20range.'['split'](';
'),'targeting':['any'],'bullet':{
'type':'normal-2','speed':0x32,'effect':null,'sfx':'basic','offset':[-0x1,0x1]
},'range':{
'max':0x1c2,'min':0x0
},'attack':{
'speed':0x46,'damage':0x32,'draw':!0x1
},'ammo':{
'reload':0xa,'capacity':0x1,'draw':!0x1
}
},'rotating':!0x1,'passive':{

},'upgradePath':[],'levelsPerTier':0x1,'tier':[{
'base':new ig['Image']('media/graphics/sprites/game/tower/basic/tower-base-1.png'),'head':new ig['Image']('media/graphics/sprites/game/tower/basic/tower-head-1.png'),'upgrade':{
'attack':{
'damage':0x1,'speed':0x2
}
}
},{
'base':new ig['Image']('media/graphics/sprites/game/tower/basic/tower-base-2.png'),'head':new ig['Image']('media/graphics/sprites/game/tower/basic/tower-head-2.png'),'upgrade':{
'attack':{
'damage':0x1,'speed':0x2
}
}
},{
'base':new ig['Image']('media/graphics/sprites/game/tower/basic/tower-base-3.png'),'head':new ig['Image']('media/graphics/sprites/game/tower/basic/tower-head-3.png'),'upgrade':{
'attack':{
'damage':0x3
}
}
}]
},'Shock':{
'cost':0x19,'targetingSystem':{
'process':'oldest','locking':!0x1
},'stats':{
'name':'Shock\x20Tower','description':'Shoots\x20bolts\x20of;
\x0a;
electricity\x20that;
\x0a;
slows\x20enemies;
\x0a;
it\x20shoots.'['split'](';
'),'targeting':['any'],'bullet':{
'type':'shock','speed':0x32,'effect':'slow','sfx':'shock','offset':[0x0]
},'range':{
'max':0x1c2,'min':0x0
},'attack':{
'speed':0x64,'damage':0x28,'draw':!0x1
},'ammo':{
'reload':0xa,'capacity':0x1,'draw':!0x1
}
},'rotating':!0x1,'passive':{

},'upgradePath':[],'levelsPerTier':0x1,'tier':[{
'base':new ig['Image']('media/graphics/sprites/game/tower/shock/tower-base-1.png'),'head':new ig['Image']('media/graphics/sprites/game/tower/shock/tower-head-1.png'),'upgrade':{
'attack':{
'speed':0x4
}
}
},{
'base':new ig['Image']('media/graphics/sprites/game/tower/shock/tower-base-2.png'),'head':new ig['Image']('media/graphics/sprites/game/tower/shock/tower-head-2.png'),'upgrade':{
'attack':{
'damage':0x4
}
}
},{
'base':new ig['Image']('media/graphics/sprites/game/tower/shock/tower-base-3.png'),'head':new ig['Image']('media/graphics/sprites/game/tower/shock/tower-head-3.png'),'upgrade':{
'attack':{
'damage':0x4
}
}
}]
},'Sniper':{
'cost':0x19,'targetingSystem':{
'process':'oldest','locking':!0x0
},'stats':{
'name':'Sniper\x20Tower','description':'Big\x20damage\x20at;
\x0a;
long\x20range\x20but;
\x0a;
has\x20a\x20very;
\x0a;
slow\x20reload.'['split'](';
'),'targeting':['any'],'bullet':{
'type':'normal-1','speed':0x50,'effect':null,'sfx':'snipe','offset':[0x0]
},'range':{
'max':0x320,'min':0x0
},'attack':{
'speed':0x320,'damage':0x12c,'draw':!0x0
},'ammo':{
'reload':0xa,'capacity':0x1,'draw':!0x1
}
},'rotating':!0x1,'passive':{

},'upgradePath':[],'levelsPerTier':0x1,'tier':[{
'base':new ig['Image']('media/graphics/sprites/game/tower/sniper/tower-base-1.png'),'head':new ig['Image']('media/graphics/sprites/game/tower/sniper/tower-head-1.png'),'upgrade':{
'attack':{
'speed':0x5
},'range':{
'max':0x32
}
}
},{
'base':new ig['Image']('media/graphics/sprites/game/tower/sniper/tower-base-2.png'),'head':new ig['Image']('media/graphics/sprites/game/tower/sniper/tower-head-2.png'),'upgrade':{
'attack':{
'speed':0x5
},'range':{
'max':0x32
}
}
},{
'base':new ig['Image']('media/graphics/sprites/game/tower/sniper/tower-base-3.png'),'head':new ig['Image']('media/graphics/sprites/game/tower/sniper/tower-head-3.png'),'upgrade':{
'attack':{
'damage':0x5
}
}
}]
},'Burst':{
'cost':0x14,'targetingSystem':{
'process':'nearest','locking':!0x0
},'stats':{
'name':'Burst\x20Tower','description':'Shoots\x20fast\x20all;
\x0a;
stored\x20bullets.;
\x0a;
Reloads\x20bullets;
\x0a;
any\x20time.'['split'](';
'),'targeting':['any'],'bullet':{
'type':'normal-2','speed':0x64,'effect':null,'sfx':'m-gun','offset':[-0x1,0x0,0x1]
},'range':{
'max':0x1c2,'min':0x0
},'attack':{
'speed':0xc,'damage':0x23,'draw':!0x0
},'ammo':{
'reload':0x78,'capacity':0x32,'draw':!0x0
}
},'rotating':!0x1,'passive':{

},'upgradePath':[],'levelsPerTier':0x1,'tier':[{
'base':new ig['Image']('media/graphics/sprites/game/tower/burst/tower-base-1.png'),'head':new ig['Image']('media/graphics/sprites/game/tower/burst/tower-head-1.png'),'upgrade':{
'attack':{
'damage':0x2
}
}
},{
'base':new ig['Image']('media/graphics/sprites/game/tower/burst/tower-base-2.png'),'head':new ig['Image']('media/graphics/sprites/game/tower/burst/tower-head-2.png'),'upgrade':{
'attack':{
'damage':0x2
}
}
},{
'base':new ig['Image']('media/graphics/sprites/game/tower/burst/tower-base-3.png'),'head':new ig['Image']('media/graphics/sprites/game/tower/burst/tower-head-3.png'),'upgrade':{
'attack':{
'damage':0x2
}
}
}]
},'Laser':{
'cost':0x1e,'targetingSystem':{
'process':'youngest','locking':!0x0
},'stats':{
'name':'Laser\x20Tower','description':'Shoots\x20a\x20laser.;
\x0a;
Burns\x20enemies;
\x0a;
based\x20on\x20their;
\x0a;
max\x20health.'['split'](';
'),'targeting':['any'],'bullet':{
'type':'laser','speed':0x64,'effect':'burn','sfx':'laser','offset':[0x0]
},'range':{
'max':0x1c2,'min':0x0
},'attack':{
'speed':0x4,'damage':0x1,'draw':!0x1
},'ammo':{
'reload':0xa,'capacity':0x1,'draw':!0x1
}
},'rotating':!0x1,'passive':{

},'upgradePath':[],'levelsPerTier':0x1,'tier':[{
'base':new ig['Image']('media/graphics/sprites/game/tower/laser/tower-base-1.png'),'head':new ig['Image']('media/graphics/sprites/game/tower/laser/tower-head-1.png'),'upgrade':{
'attack':{
'damage':0.1
}
}
},{
'base':new ig['Image']('media/graphics/sprites/game/tower/laser/tower-base-2.png'),'head':new ig['Image']('media/graphics/sprites/game/tower/laser/tower-head-2.png'),'upgrade':{
'attack':{
'damage':0.1
}
}
},{
'base':new ig['Image']('media/graphics/sprites/game/tower/laser/tower-base-3.png'),'head':new ig['Image']('media/graphics/sprites/game/tower/laser/tower-head-3.png'),'upgrade':{
'attack':{
'damage':0.1
}
}
}]
},'Rocket':{
'cost':0x1e,'targetingSystem':{
'process':'nearest','locking':!0x0
},'stats':{
'name':'Rocket\x20Tower','description':'A\x20tower\x20that;
\x0a;
shoots\x20rockets;
\x0a;
which\x20hits\x20all;
\x0a;
in\x20explosion.'['split'](';
'),'targeting':['any'],'bullet':{
'type':'normal-3','speed':0x32,'effect':null,'sfx':'booms','offset':[0x0]
},'range':{
'max':0x1c2,'min':0x0
},'attack':{
'speed':0xc8,'damage':0x3c,'draw':!0x1
},'ammo':{
'reload':0xa,'capacity':0x1,'draw':!0x1
}
},'rotating':!0x1,'passive':{

},'upgradePath':[],'levelsPerTier':0x1,'tier':[{
'base':new ig['Image']('media/graphics/sprites/game/tower/rocket/tower-base-1.png'),'head':new ig['Image']('media/graphics/sprites/game/tower/rocket/tower-head-1.png'),'upgrade':{
'attack':{
'damage':0x5,'speed':0x2
}
}
},{
'base':new ig['Image']('media/graphics/sprites/game/tower/rocket/tower-base-2.png'),'head':new ig['Image']('media/graphics/sprites/game/tower/rocket/tower-head-2.png'),'upgrade':{
'attack':{
'damage':0x5,'speed':0x2
}
}
},{
'base':new ig['Image']('media/graphics/sprites/game/tower/rocket/tower-base-3.png'),'head':new ig['Image']('media/graphics/sprites/game/tower/rocket/tower-head-3.png'),'upgrade':{
'attack':{
'damage':0x5
}
}
}]
}
},'enemy':{
'normal-1':{
'image':new ig['Image']('media/graphics/sprites/game/enemy/enemy-1.png'),'targeting':['any'],'health':0x15e,'speed':0x96,'reward':{
'gold':0x5,'score':0xa
}
},'normal-2':{
'image':new ig['Image']('media/graphics/sprites/game/enemy/enemy-2.png'),'targeting':['any'],'health':0x15e,'speed':0x96,'reward':{
'gold':0x5,'score':0xa
}
},'runner':{
'image':new ig['Image']('media/graphics/sprites/game/enemy/enemy-3.png'),'targeting':['any','runner'],'health':0x140,'speed':0xfa,'reward':{
'gold':0x8,'score':0x14
}
},'big-guy':{
'image':new ig['Image']('media/graphics/sprites/game/enemy/enemy-4.png'),'targeting':['any','boss'],'health':0xfa0,'speed':0x4b,'reward':{
'gold':0x14,'score':0x32
}
},'quarterback':{
'image':new ig['Image']('media/graphics/sprites/game/enemy/enemy-5.png'),'targeting':['any'],'health':0x258,'speed':0xaf,'reward':{
'gold':0xf,'score':0x28
}
}
}
};

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.game-marble')['requires']('game.data.configurations','impact.entity')['defines'](function(){
EntityGameMarble=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'zIndex':0x6a4,'offset':{
'x':0x0,'y':0x0
},'maxVel':{
'x':0x270f,'y':0x270f
},'num':null,'pos':{
'x':0x0,'y':0x0
},'counter':0x63,'isKill':!0x1,'path':[],'init':function(_0x354f80,_0x36c85f,_0x3a34a9){
this['parent'](_0x354f80,_0x36c85f,_0x3a34a9),_0x354f80=JSON['parse'](JSON['stringify'](ig['GameConfig']['enemy'][this['enemyType']])),this['stats']={
'targeting':_0x354f80['targeting'],'health':{
'current':_0x354f80['health'],'max':_0x354f80['health'],'temp':_0x354f80['health']
},'speed':{
'current':_0x354f80['speed'],'max':_0x354f80['speed'],'multiplier':0x1
},'reward':_0x354f80['reward'],'buff':[]
},this['size']={
'x':_0x354f80['image']['width']/0x2/0x4,'y':_0x354f80['image']['height']/0x2
},this['healthWidth']=0x64,this['animSheet']=new ig['AnimationSheet'](_0x354f80['image']['path'],0x2*this['size']['x'],0x2*this['size']['y']),this['setAnimations'](this['animSheet']),this['lastPos']={
'x':this['pos']['x'],'y':this['pos']['y']
},this['rotation']=0x0,this['currentAnim']=this['anims']['walk'],this['progress']=0x0,this['healthLast']=this['stats']['health']['current'],this['healthAlpha']=0x0,this['tutorialPaused']={
'movement':!0x1,'animation':-0x1
},Math['random'](),this['_zIndex']=this['zIndex'],ig['game']['sortEntitiesDeferred']();

},'setAnimations':function(_0x2efcb6){
this['t']=0x0,this['anims']['walk']=new ig['Animation'](_0x2efcb6,0x1,[0x0]),this['anims']['die']=new ig['Animation'](_0x2efcb6,0.1,[0x0,0x1,0x2,0x3]);

},'update':function(){
this['control']['isGameOver']||(ig['game']['checkPauseGame']?this['currentAnim']['gotoFrame'](this['currentAnim']['frame']):(this['processStatus'](),this['processMovement']()));

},'processStatus':function(){
0x0>=this['stats']['health']['current']?this['killedByTower']():(this['stats']['health']['current']!=this['healthLast']&&(this['healthLast']=this['stats']['health']['current'],this['healthAlpha']=0x3),this['processBuffs']());

},'processMovement':function(){
var _0x11a720=this['t']-this['t']%0x1;
if(_0x11a720<this['path']['length']){
curPathLenght=this['control']['glZakky'](this['control']['pointArray'][this['path'][_0x11a720]]);
for(var _0x22c056=this['stats']['speed']['current']/curPathLenght*this['stats']['speed']['multiplier'],_0x13e5c2=this['t'];
0x1<=_0x13e5c2;
)_0x13e5c2-=0x1;
_0x22c056=(this['tutorialPaused']['movement']?0x0:0x1)*_0x22c056*ig['system']['tick']*ig['game']['GameController']['speedMultiplier'](),this['t']+=_0x22c056,this['progress']+=_0x22c056,this['control']['getArcLength'](this['control']['pointArray'][this['path'][_0x11a720]]),_0x22c056=this['control']['getMx'](_0x13e5c2,this['control']['pointArray'][this['path'][_0x11a720]]),_0x11a720=this['control']['getMy'](_0x13e5c2,this['control']['pointArray'][this['path'][_0x11a720]]),_0x13e5c2=Math['atan2'](_0x11a720-this['lastPos']['y'],_0x22c056-this['lastPos']['x'])*(0xb4/Math['PI']),this['tutorialPaused']['movement']||(this['rotation']=_0x13e5c2),0x0==ig['game']['GameController']['speedMultiplier']()||-0x1!=this['tutorialPaused']['animation']?this['currentAnim']['gotoFrame'](this['tutorialPaused']['animation']):this['lastPos']={
'x':_0x22c056,'y':_0x11a720
},this['updatePos'](_0x22c056,_0x11a720,!0x1);

}else this['reachedEnd']();
_0x11a720=0x0,'big-guy'==this['enemyType']&&(_0x11a720=0x46),this['zIndex']=this['_zIndex']+(this['pos']['y']+_0x11a720-this['size']['y']/0x2)/ ig['system']['height'],ig['game']['sortEntitiesDeferred']();

},'processBuffs':function(){
this['stats']['speed']['current']=this['stats']['speed']['max'],this['stats']['speed']['multiplier']=0x1;
if(0x0<this['stats']['buff']['length']){
for(var _0x485e0a=!0x0,_0x4a17e8=0x0;
_0x485e0a;
)if(0x0<this['stats']['buff']['length']){
switch(this['stats']['buff'][_0x4a17e8]['effect']){
case'slow':this['stats']['speed']['current']=0.75*this['stats']['speed']['max'];
break;
case'freeze':this['stats']['speed']['multiplier']=0.0001;

}this['stats']['buff'][_0x4a17e8]['timer']-=0x1*ig['game']['optimizer']*ig['game']['GameController']['speedMultiplier'](),0x0>=this['stats']['buff'][_0x4a17e8]['timer']?this['stats']['buff']['splice'](_0x4a17e8,0x1):(_0x4a17e8++,_0x4a17e8==this['stats']['buff']['length']&&(_0x485e0a=!0x1));

}else _0x485e0a=!0x1;

}
},'reachedEnd':function(){
this['kill'](),ig['game']['GameController']['bloodEffect']=0x1,ig['game']['cameraControl']['fnc_shakeCamera'](0.25),Math['random'](),this['control']['isLevelEditor']||(ig['game']['playerData']['health']['current']--,0x0>=ig['game']['playerData']['health']['current']&&!this['control']['isGameOver']&&(this['control']['baseDestroyed'](),this['control']['isGameOver']=!0x0));

},'killedByTower':function(){
this['currentAnim']==this['anims']['walk']?(this['currentAnim']=this['anims']['die'],this['currentAnim']['gotoFrame'](0x0)):this['currentAnim']['frame']<this['currentAnim']['sequence']['length']-0x1?(this['stats']['speed']['current']=0x0,this['stats']['speed']['max']=0x0,!0x0!=this['rewardReceived']&&(this['giveReward'](),this['rewardReceived']=!0x0)):this['kill']();

},'giveReward':function(){
ig['game']['tutorial']&&(ig['game']['trigger']=!0x1),ig['game']['playerData']['currency']['gold']+=this['stats']['reward']['gold'],ig['game']['GameController']['_currentScore']+=this['stats']['reward']['score'],ig['game']['spawnEntity'](EntityDrops,this['pos']['x'],this['pos']['y'],{
'zIndex':this['zIndex']+0x1,'size':this['size'],'value':{
'amount':this['stats']['reward']['gold'],'image':ig['game']['GameController']['drawValues']['currency']
}
});
var _0xdcb4fd=Math['floor'](0x1*Math['random']())+0x1;
ig['soundHandler']['sfxPlayer']['play'](String('zombieDie'+_0xdcb4fd));

},'draw':function(){
var _0x4187a3=ig['system']['context'];
_0x4187a3['save']();
var _0x2b8499=this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],_0x39b015=this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y'];
this['drawX']||(this['drawX']=_0x2b8499,this['drawY']=_0x39b015),this['drawX']+=(_0x2b8499-this['drawX'])/0x1,this['drawY']+=(_0x39b015-this['drawY'])/0x1,this['currentAnim']&&(_0x4187a3['translate'](this['size']['x']/0x2*this['scale']['x'],this['size']['y']/0x2*this['scale']['x']),_0x4187a3['translate'](-ig['game']['screen']['x']+this['pos']['x'],-ig['game']['screen']['y']+this['pos']['y']),this['currentAnim']['update'](),this['currentAnim']['draw'](-this['size']['x'],-this['size']['y']),_0x4187a3['translate'](-this['drawX'],-this['drawY']));
if(0x0<this['healthAlpha']&&this['currentAnim']==this['anims']['walk']){
_0x4187a3['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']),this['healthAlpha']-=0x1*ig['system']['tick'],_0x4187a3['globalAlpha']=0x1<=this['healthAlpha']?0x1:0x0>=this['healthAlpha']?0x0:this['healthAlpha'],_0x2b8499=this['pos']['x']-this['healthWidth']/0x2,_0x39b015=this['pos']['y']-this['size']['y']-0x14,_0x4187a3['beginPath'](),_0x4187a3['fillStyle']='#7f6267',_0x4187a3['roundRect'](_0x2b8499+0x5,_0x39b015+0x5,this['healthWidth']-0xa,0xa,0x64),_0x4187a3['fill'](),_0x4187a3['beginPath'](),_0x4187a3['fillStyle']='#fe8764';
var _0xf66365=this['stats']['health']['current']/this['stats']['health']['max'];
_0x4187a3['roundRect'](_0x2b8499+0x5,_0x39b015+0x5,this['healthWidth']*(0.05>=_0xf66365?0.05:_0xf66365)-0xa,0xa,0x64),_0x4187a3['fill'](),_0x4187a3['beginPath'](),_0x4187a3['strokeStyle']='#7f6267',_0x4187a3['lineWidth']=0x5,_0x4187a3['roundRect'](_0x2b8499,_0x39b015,this['healthWidth'],0x14,0x64),_0x4187a3['stroke'](),_0x4187a3['globalAlpha']=0x1;

}_0x4187a3['restore']();

},'drawValueT':function(){
var _0x39d1d6=ig['system']['context'];
_0x39d1d6['save'](),_0x39d1d6['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']),_0x39d1d6['font']='20px\x20arial',_0x39d1d6['fillStyle']='white';
var _0x1340e8=this['t']['toFixed'](0x2);
_0x39d1d6['fillText'](_0x1340e8,this['pos']['x'],this['pos']['y']),_0x39d1d6['restore']();

},'drawBox':function(){
var _0x3d505a=ig['system']['context'];
this['isKill']||(_0x3d505a['save'](),_0x3d505a['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']),this['debugdrawSqaureX']&&(_0x3d505a['fillStyle']='black',_0x3d505a['beginPath'](),_0x3d505a['rect'](this['debugdrawSqaureX'],this['debugdrawSqaureY'],this['size']['x'],this['size']['y']),_0x3d505a['stroke']()),_0x3d505a['beginPath'](),_0x3d505a['arc'](this['getCenter']()['x'],this['getCenter']()['y'],0x15,0x0,0x2*Math['PI']),_0x3d505a['stroke'](),0x0==this['num']&&(_0x3d505a['fillStyle']='black',_0x3d505a['font']='20px',_0x3d505a['textAlign']='center',_0x3d505a['fillText'](this['control']['lineConfig'][0x0]['t'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2-0x32)),_0x3d505a['restore']());

},'originPos':{
'x':0x0,'y':0x0
},'updatePos':function(_0x1b2470,_0x3b3309,_0x395d80){
this['originPos']['x']=this['pos']['x'],this['originPos']['y']=this['pos']['y'],this['pos']['x']=_0x1b2470-this['size']['x']/0x2,this['pos']['y']=_0x3b3309-this['size']['y']/0x2,this['pos']['x']=Math['round'](this['pos']['x']),this['pos']['y']=Math['round'](this['pos']['y']);
if(!_0x395d80){
var _0x3bbb6c;
this['originPos']?0x5<this['counter']&&(_0x1b2470=this['originPos']['x']-this['pos']['x'],_0x3b3309=this['originPos']['y']-this['pos']['y'],_0x395d80=Math['abs'](_0x1b2470),_0x3bbb6c=Math['abs'](_0x3b3309),_0x395d80>_0x3bbb6c?(0x0<_0x1b2470?this['directionVertical']='left':0x0>=_0x1b2470&&(this['directionVertical']='right'),this['directionHorizon']=!0x1):_0x3bbb6c>=_0x395d80&&(0x0<_0x3b3309?this['directionHorizon']='up':0x0>=_0x3b3309&&(this['directionHorizon']='down'),this['directionVertical']=!0x1)):this['directionVertical']=this['directionHorizon']=!0x1,this['counter']++,0x14<this['counter']&&(this['counter']=0x0,this['originPos']={
'x':this['pos']['x'],'y':this['pos']['y']
});

}
},'isFirstCheck':!0x1,'directionVertical':!0x1,'directionHorizon':!0x1,'check':function(_0x166bda){
this['isProjectile']&&!this['isfakeInTween']&&this['checkHit'](_0x166bda);

},'centerPoint':function(_0x1e7c1f,_0x4c9efd,_0x1ecc9b,_0x6c61ae){
return{
'x':(_0x1e7c1f+_0x1ecc9b)/0x2,'y':(_0x4c9efd+_0x6c61ae)/0x2
};

},'checkHit':function(){

},'getCenter':function(){
return{
'x':this['pos']['x']+this['size']['x']/0x2,'y':this['pos']['y']+this['size']['y']/0x2
};

},'kill':function(){
this['parent']();

}
}),EntitySplatter=ig['Entity']['extend']({
'splatter':[new ig['Image']('media/graphics/sprites/game/enemy/splatter-1.png'),new ig['Image']('media/graphics/sprites/game/enemy/splatter-2.png')],'init':function(_0x562e76,_0x3604b0,_0x2a750a){
this['parent'](_0x562e76,_0x3604b0,_0x2a750a),this['splatImage']=this['splatter'][Math['floor'](Math['random']()*this['splatter']['length'])],this['deathAlpha']=0x3,this['setAnchoredPosition'](this['pos']['x']-ig['system']['width']/0x2,this['pos']['y']-ig['system']['height']/0x2,'center');

},'draw':function(){
if(0x0<this['deathAlpha']){
if(this['deathAlpha']-=0x1*ig['system']['tick'],!(0x0>=this['deathAlpha'])){
var _0x48f0d7=ig['system']['context'];
_0x48f0d7['save'](),_0x48f0d7['translate'](-ig['game']['screen']['x']+this['pos']['x']+this['size']['x']/0x2,-ig['game']['screen']['y']+this['pos']['y']+this['size']['y']/0x2),_0x48f0d7['globalAlpha']=0x1<=this['deathAlpha']?0x1:this['deathAlpha'],this['splatImage']['draw'](-this['splatImage']['width']/0x2,-this['splatImage']['width']/0x2),_0x48f0d7['globalAlpha']=0x1,_0x48f0d7['restore']();

}
}else this['kill']();

}
});

}),ig['baked']=!0x0,ig['module']('game.plugins.effects')['requires']('plugins.responsive.responsive-utils')['defines'](function(){
ig['Effects']={
'currentID':0x0,'optimizer':0x1,'particle':null,'particles':{
'layer':[{

},{

},{

}]
},'test':!0x1,'testing':function(){
if(ig['input']['pressed']('down')){
var _0x3fe41c={
'type':'line','effect':'disperse','color':'#f5bc42','anchorPos':{
'x':0x0,'y':0x0
},'anchorType':'center-middle','duration':0x2,'misc':{
'length':0xc,'width':0x6,'speed':ig['Effects']['random'](-0x1e,0x1e),'friction':0xa,'arc':0x168,'direction':0x0
}
},_0x48dcff={
'amount':0x1,'type':'line','effect':'disperse','color':'#f5bc42','anchorPos':{
'x':0x0,'y':0x0
},'anchorType':'center-middle','duration':1.5,'misc':{
'length':0x32,'width':0xa,'speed':0xc8,'arc':0x1,'direction':0x0
},'callback':{
'finish':function(){
_0x3fe41c['anchorPos']=ig['Effects']['particle']['anchor'],ig['Effects']['create'](_0x3fe41c);

}['bind'](this)
}
};
this['create'](_0x48dcff);

}
},'optimizerTick':function(){
return 0x5*ig['system']['tick'];

},'optimizerFunc':function(){
return ig['game']['GameController']['speedMultiplier']();

},'update':function(_0x1a62d2){
this['test']&&this['testing'](),_0x1a62d2=_0x1a62d2?_0x1a62d2:0x0;
if(!(0x0>=this['particles']['layer'][_0x1a62d2]['length'])){
this['optimizer']=this['optimizerTick']();
for(var _0x29c567 in this['particles']['layer'][_0x1a62d2]){
this['particle']=this['particles']['layer'][_0x1a62d2][_0x29c567];
for(var _0x235030=0x0;
_0x235030<this['optimizerFunc']();
_0x235030++){
var _0x3f495f=this['draw_'+this['particle']['type']];
'function'==typeof _0x3f495f&&_0x3f495f(this['particle']),this['particle']['callback']['update'](this['particle']),this['particle']['duration']-=this['optimizer'];

}0x0>=this['particle']['duration']&&(this['particle']['callback']['finish'](),delete this['particles']['layer'][_0x1a62d2][this['particle']['id']]);

}
}
},'create':function(_0x5a88ae){
_0x5a88ae=_0x5a88ae?_0x5a88ae:{

};
for(var _0x466beb=_0x5a88ae['layer']?_0x5a88ae['layer']:0x0,_0x5dfd7f=_0x5a88ae['amount']?_0x5a88ae['amount']:0xa,_0x277b0e=0x0;
_0x277b0e<_0x5dfd7f;
_0x277b0e++){
this['currentID']++;
var _0x5719de=String('id_'+this['currentID']),_0x1c18dd=_0x5a88ae['type']?_0x5a88ae['type']:'line',_0x3c9cae=_0x5a88ae['effect']?_0x5a88ae['effect']:'disperse',_0x2e3701=_0x5a88ae['color']?_0x5a88ae['color']:'#FFFFFF',_0x7a5d3a=_0x5a88ae['duration']?_0x5a88ae['duration']:0x1,_0x334082=_0x5a88ae['alpha']?_0x5a88ae['alpha']:0x1,_0x33c121=_0x5a88ae['anchorPos']?_0x5a88ae['anchorPos']:{
'x':0x0,'y':0x0
},_0x1227dd=_0x5a88ae['anchorType']?_0x5a88ae['anchorType']:'center-middle',_0x42f9ed=this['miscellaneous'](_0x1c18dd,_0x3c9cae,_0x5a88ae['misc']),_0x343c00={
'update':function(){

},'finish':function(){

}
};
_0x5a88ae['callback']&&('function'==typeof _0x5a88ae['callback']['update']&&(_0x343c00['update']=_0x5a88ae['callback']['update']),'function'==typeof _0x5a88ae['callback']['finish']&&(_0x343c00['finish']=_0x5a88ae['callback']['finish'])),this['particles']['layer'][_0x466beb][_0x5719de]={
'layer':_0x466beb,'id':_0x5719de,'type':_0x1c18dd,'effect':_0x3c9cae,'color':_0x2e3701,'duration':_0x7a5d3a,'alpha':_0x334082,'anchor':{
'x':_0x33c121['x'],'y':_0x33c121['y'],'type':_0x1227dd
},'pos':{
'x':0x0,'y':0x0
},'misc':_0x42f9ed,'callback':_0x343c00
};

}
},'miscellaneous':function(_0x2c12c5,_0x1c38e2,_0x5c73d9){
var _0x4e751={

};
_0x5c73d9='object'==typeof _0x5c73d9?JSON['parse'](JSON['stringify'](_0x5c73d9)):{

},'object'==typeof _0x5c73d9['gravity']&&(_0x4e751['gravity']={
'limit':{
'x':0x0,'y':0x0
},'amount':{
'x':0x0,'y':0x0
},'velocity':{
'x':0x0,'y':0x0
}
},_0x4e751['gravity']['limit']['x']=!isNaN(_0x5c73d9['gravity']['limit']['x'])?_0x5c73d9['gravity']['limit']['x']:0x0,_0x4e751['gravity']['limit']['y']=!isNaN(_0x5c73d9['gravity']['limit']['y'])?_0x5c73d9['gravity']['limit']['y']:0x0,_0x4e751['gravity']['amount']['x']=!isNaN(_0x5c73d9['gravity']['amount']['x'])?_0x5c73d9['gravity']['amount']['x']:0x0,_0x4e751['gravity']['amount']['y']=!isNaN(_0x5c73d9['gravity']['amount']['y'])?_0x5c73d9['gravity']['amount']['y']:0x0,_0x4e751['gravity']['velocity']['x']=!isNaN(_0x5c73d9['gravity']['velocity']['x'])?_0x5c73d9['gravity']['velocity']['x']:0x0,_0x4e751['gravity']['velocity']['y']=!isNaN(_0x5c73d9['gravity']['velocity']['y'])?_0x5c73d9['gravity']['velocity']['y']:0x0);
switch(_0x2c12c5){
case'line':_0x4e751['rotate']=isNaN(_0x5c73d9['rotate'])?this['random'](0x0,0x168):_0x5c73d9['rotate'],_0x4e751['length']=isNaN(_0x5c73d9['length'])?0x1:0x0>=_0x5c73d9['length']?0x1:_0x5c73d9['length'],_0x4e751['width']=isNaN(_0x5c73d9['width'])?0x3:0x0>=_0x5c73d9['width']?0x3:_0x5c73d9['width'];
break;
case'circle':_0x2c12c5=isNaN(_0x5c73d9['difference'])?0x0:0x0>=_0x5c73d9['difference']?0x0:_0x5c73d9['difference'];
var _0x3c342a=isNaN(_0x5c73d9['radius'])?0x14:0x0>=_0x5c73d9['radius']?0x14:_0x5c73d9['radius'];
_0x4e751['radius']=this['random'](_0x3c342a-_0x2c12c5/0x2,_0x3c342a+_0x2c12c5/0x2),_0x4e751['radius']=0x1>=_0x4e751['radius']?0x1:_0x4e751['radius'],_0x4e751['sizeIncrease']=0x0,_0x4e751['growth_rate']=isNaN(_0x5c73d9['growth_rate'])?0x0:0x0>=_0x5c73d9['growth_rate']?0x0:_0x5c73d9['growth_rate'],_0x4e751['growth_max']=isNaN(_0x5c73d9['growth_max'])?0x0:0x0>=_0x5c73d9['growth_max']?0x0:_0x5c73d9['growth_max'],_0x4e751['drawStyle']=_0x5c73d9['drawStyle']?_0x5c73d9['drawStyle']:'fill','stroke'==_0x4e751['drawStyle']&&(_0x4e751['drawWidth']=isNaN(_0x5c73d9['drawWidth'])?0x1:0x1>=_0x5c73d9['drawWidth']?0x1:_0x5c73d9['drawWidth']);

}switch(_0x1c38e2){
case'disperse':_0x1c38e2=isNaN(_0x5c73d9['friction'])?0x2:0x0>=_0x5c73d9['friction']?0x2:_0x5c73d9['friction'],_0x2c12c5=this['checkInt'](_0x5c73d9['speed'],0x14),_0x4e751['speed']=this['random'](_0x2c12c5-_0x1c38e2/0x2,_0x2c12c5+_0x1c38e2/0x2),_0x1c38e2=this['checkInt'](_0x5c73d9['arc'],0x168),_0x5c73d9=this['checkInt'](_0x5c73d9['direction'],0x0)-0x5a,_0x4e751['direction']=this['random'](_0x5c73d9-_0x1c38e2/0x2,_0x5c73d9+_0x1c38e2/0x2),!isNaN(_0x4e751['rotate'])&&!0x1!=_0x4e751['dontAlign']&&(_0x4e751['rotate']=_0x4e751['direction']);

}return _0x4e751;

},'updatePos':function(_0x19a320){
switch(_0x19a320['effect']){
case'disperse':_0x19a320['anchor']['x']+=_0x19a320['misc']['speed']*this['optimizer']*Math['cos'](_0x19a320['misc']['direction']*Math['PI']/0xb4),_0x19a320['anchor']['y']+=_0x19a320['misc']['speed']*this['optimizer']*Math['sin'](_0x19a320['misc']['direction']*Math['PI']/0xb4);

}return _0x19a320['misc']['gravity']&&(_0x19a320['misc']['gravity']['amount']['x']+=_0x19a320['misc']['gravity']['velocity']['x'],_0x19a320['misc']['gravity']['amount']['y']+=_0x19a320['misc']['gravity']['velocity']['y'],_0x19a320['misc']['gravity']['amount']['x']>=_0x19a320['misc']['gravity']['limit']['x']&&(_0x19a320['misc']['gravity']['amount']['x']=_0x19a320['misc']['gravity']['limit']['x']),_0x19a320['misc']['gravity']['amount']['x']<=-_0x19a320['misc']['gravity']['limit']['x']&&(_0x19a320['misc']['gravity']['amount']['x']=-_0x19a320['misc']['gravity']['limit']['x']),_0x19a320['misc']['gravity']['amount']['y']>=_0x19a320['misc']['gravity']['limit']['y']&&(_0x19a320['misc']['gravity']['amount']['y']=_0x19a320['misc']['gravity']['limit']['y']),_0x19a320['misc']['gravity']['amount']['y']<=-_0x19a320['misc']['gravity']['limit']['y']&&(_0x19a320['misc']['gravity']['amount']['y']=-_0x19a320['misc']['gravity']['limit']['y']),_0x19a320['anchor']['x']+=_0x19a320['gravity']['amount']['x'],_0x19a320['anchor']['y']+=_0x19a320['gravity']['amount']['y']),_0x19a320['pos']=ig['responsive']['toAnchor'](_0x19a320['anchor']['x']-ig['game']['screen']['x'],_0x19a320['anchor']['y']-ig['game']['screen']['y'],_0x19a320['anchor']['type']),_0x19a320;

},'draw_line':function(_0x4ffc31){
_0x4ffc31=ig['Effects']['updatePos'](_0x4ffc31);
var _0x2d6be0=ig['system']['context'];
_0x2d6be0['save'](),_0x2d6be0['translate'](_0x4ffc31['pos']['x'],_0x4ffc31['pos']['y']),_0x2d6be0['scale'](0x1,0x1),_0x2d6be0['rotate'](_0x4ffc31['misc']['rotate']*Math['PI']/0xb4),_0x2d6be0['globalAlpha']=(0x1<=_0x4ffc31['duration']?0x1:0x0>=_0x4ffc31['duration']?0x0:_0x4ffc31['duration'])*_0x4ffc31['alpha'],_0x2d6be0['strokeStyle']=_0x4ffc31['color'],_0x2d6be0['lineWidth']=_0x4ffc31['misc']['width'],_0x2d6be0['beginPath'](),_0x2d6be0['moveTo'](-_0x4ffc31['misc']['length']/0x2,0x0),_0x2d6be0['lineTo'](_0x4ffc31['misc']['length']/0x2,0x0),_0x2d6be0['closePath'](),_0x2d6be0['stroke'](),_0x2d6be0['globalAlpha']=0x1,_0x2d6be0['restore']();

},'draw_circle':function(_0x2a9318){
_0x2a9318=ig['Effects']['updatePos'](_0x2a9318);
var _0x52a179=ig['system']['context'];
_0x52a179['save'](),_0x52a179['translate'](_0x2a9318['pos']['x'],_0x2a9318['pos']['y']),_0x52a179['scale'](0x1,0x1),_0x2a9318['misc']['sizeIncrease']+=_0x2a9318['misc']['growth_rate']*ig['Effects']['optimizerTick']();
if(_0x2a9318['misc']['sizeIncrease']>=_0x2a9318['misc']['growth_max']||0x0>=_0x2a9318['misc']['growth_max'])_0x2a9318['misc']['sizeIncrease']=_0x2a9318['misc']['growth_max'];
_0x52a179['globalAlpha']=(0x1<=_0x2a9318['duration']?0x1:0x0>=_0x2a9318['duration']?0x0:_0x2a9318['duration'])*_0x2a9318['alpha'],_0x52a179['beginPath'](),_0x52a179['arc'](0x0,0x0,_0x2a9318['misc']['radius']+_0x2a9318['misc']['sizeIncrease'],0x0,0x2*Math['PI']),_0x52a179['closePath']();
switch(_0x2a9318['misc']['drawStyle']){
case'stroke':_0x52a179['lineWidth']=_0x2a9318['misc']['drawWidth'],_0x52a179['strokeStyle']=_0x2a9318['color'],_0x52a179['stroke']();
break;
default:_0x52a179['fillStyle']=_0x2a9318['color'],_0x52a179['fill']();

}_0x52a179['globalAlpha']=0x1,_0x52a179['restore']();

},'reset':function(){
ig['Effects']['currentID']=0x0,ig['Effects']['particle']=null,ig['Effects']['particles']={
'layer':[{

},{

},{

}]
};

},'random':function(_0x321bef,_0x55c926){
return Math['floor'](Math['random']()*(_0x55c926-_0x321bef+0x1))+_0x321bef;

},'checkInt':function(_0x447580,_0x2a76fd){
return!isNaN(_0x447580)?_0x447580:_0x2a76fd;

}
};

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.game-tower-place')['requires']('game.data.configurations','impact.entity')['defines'](function(){
EntityTowerPlace=ig['Entity']['extend']({
'zIndex':0x7d0,'size':{
'x':0xfa,'y':0xfa
},'spot':new ig['Image']('media/graphics/sprites/game/tower/tower-placement.png'),'type':ig['Entity']['TYPE']['A'],'area':{
'elevated':0x0,'boosted':0x0
},'isClicked':!0x1,'init':function(_0x5b4e1f,_0x5c7869,_0x583eaf){
this['parent'](_0x5b4e1f,_0x5c7869,_0x583eaf),this['_size']=JSON['parse'](JSON['stringify'](this['size'])),this['scale']={
'x':this['_size']['x'],'y':this['_size']['y']
};

},'update':function(){
this['parent'](),this['checkDrop']();

},'draw':function(){
var _0x42fa74=ig['system']['context'];
_0x42fa74['save'](),_0x42fa74['translate'](-ig['game']['screen']['x']+this['pos']['x'],-ig['game']['screen']['y']+this['pos']['y']),this['control']['isLevelEditor']&&(_0x42fa74['beginPath'](),_0x42fa74['fillStyle']=ig['game']['getEntitiesByType'](EntityTowerPlace)[0x0]==this?'yellow':'green',_0x42fa74['arc'](this['_size']['x']/0x2,this['_size']['y']/0x2,(this['_size']['x']+this['_size']['y'])/0x4,0x0,0x2*Math['PI']),_0x42fa74['fill']()),_0x42fa74['drawImage'](this['spot']['data'],0x0,0x0,this['spot']['width'],this['spot']['height'],(this['_size']['x']-this['spot']['width'])/0x2+this['_size']['x']/0x2*(0x1-this['scale']['x']/this['_size']['x']),(this['_size']['y']-this['spot']['height'])/0x2+this['_size']['y']/0x2*(0x1-this['scale']['y']/this['_size']['y']),this['scale']['x']/this['_size']['x']*this['spot']['width'],this['scale']['y']/this['_size']['y']*this['spot']['height']),_0x42fa74['restore']();

},'checkDrop':function(){
if(this['control']['isLevelEditor']){
if(!this['dropped']){
var _0x2b18f4=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
if(_0x2b18f4){
var _0x581df3=new Vector2(_0x2b18f4['pos']['x'],_0x2b18f4['pos']['y']);
this['pos']['x']=_0x581df3['x']-this['size']['x']/0x2,this['pos']['y']=_0x581df3['y']-this['size']['y']/0x2,this['setAnchoredPosition'](this['pos']['x']-ig['system']['width']/0x2,this['pos']['y']-ig['system']['height']/0x2,'center-middle');
if(_0x2b18f4['isReleased']||ig['ua']['mobile']&&'up'==_0x2b18f4['state'])this['dropped']=!0x0,ig['game']['sortEntitiesDeferred'](),this['control']['updateBuildPlaces']();

}
}
}else{
if(this['isClicked']&&(_0x2b18f4=ig['game']['getEntitiesByType'](EntityPointer)[0x0])&&!(_0x2b18f4['pos']['x']>=this['pos']['x']&&_0x2b18f4['pos']['x']<=this['pos']['x']+this['_size']['x']&&_0x2b18f4['pos']['y']>=this['pos']['y']&&_0x2b18f4['pos']['y']<=this['pos']['y']+this['_size']['y']))this['isClicked']=!0x1,this['clickResize']();

}
},'clicked':function(){
if(this['dropped']&&this['control']['isLevelEditor'])this['dropped']=!0x1;
else{
if((!ig['game']['allow']||!ig['game']['tutorial']||ig['game']['allow']['clickPlace']&&this==ig['game']['getEntitiesByType'](EntityTowerPlace)[0x0])&&!ig['game']['checkPauseGame'])this['isClicked']=!0x0,ig['soundHandler']['sfxPlayer']['play']('click'),this['clickResize']();

}
},'released':function(){
this['isClicked']&&(this['isClicked']=!0x1,this['clickResize'](),this['openPopup']());

},'clickResize':function(){
this['isClicked']?(this['scale']['x']=0.9*this['_size']['x'],this['scale']['y']=0.9*this['_size']['y']):(this['scale']['x']=0x1*this['_size']['x'],this['scale']['y']=0x1*this['_size']['y']);

},'openPopup':function(){
ig['game']['cameraControl']['fnc_centerPos'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2);
for(var _0x2404bc=ig['game']['getEntitiesByType'](EntityPopupOption),_0x10086d=0x0;
_0x10086d<_0x2404bc['length'];
_0x10086d++)_0x2404bc[_0x10086d]['kill']();
_0x2404bc=ig['game']['spawnEntity'](EntityPopupOption,0x0,0x0,{
'tower':this,'_option':[],'size':this['size'],'area':this['area']
}),_0x2404bc['setAnchoredPosition'](this['anchoredPositionX']+(this['_size']['x']-_0x2404bc['size']['x'])/0x2,this['anchoredPositionY']+(this['_size']['y']-_0x2404bc['size']['y'])/0x2,'center-middle');
var _0x50e9fe=[],_0x10086d=ig['GameConfig']['tower'];
if(ig['game']['tutorial'])_0x50e9fe=[{
'name':'Basic','cost':ig['GameConfig']['computeBuy'](_0x10086d['Basic']['cost'])
}],ig['game']['trigger']=!0x1;
else{
for(var _0x4a3ce9=ig['game']['GameController']['marblePathEditor']['towerAvailable'],_0x2cca67=0x0;
_0x2cca67<_0x4a3ce9['length'];
_0x2cca67++)_0x50e9fe['push']({
'name':_0x4a3ce9[_0x2cca67],'cost':ig['GameConfig']['computeBuy'](_0x10086d[_0x4a3ce9[_0x2cca67]]['cost'])
});

}for(_0x10086d=0x0;
_0x10086d<_0x50e9fe['length'];
_0x10086d++){
_0x4a3ce9=ig['game']['spawnEntity'](EntityPopupOptionButton,0x0,0x0,{
'control':_0x2404bc,'isEntity':!0x0,'buttonType':'Tower','towerType':_0x50e9fe[_0x10086d]['name'],'towerCost':_0x50e9fe[_0x10086d]['cost']
}),_0x4a3ce9['setAnchoredPosition'](this['pos']['x']+this['_size']['x']/0x2-_0x4a3ce9['size']['x']/0x2-ig['system']['width']/0x2,this['pos']['y']+this['_size']['y']/0x2-_0x4a3ce9['size']['y']/0x2-ig['system']['height']/0x2,'center-middle'),_0x2404bc['_option']['push'](_0x4a3ce9);
var _0x2cca67=0x168/_0x50e9fe['length']*(_0x10086d+0x1)-0x5a,_0x2d676f=0x0;
0x0==_0x50e9fe['length']%0x2&&(_0x2cca67+=0xb4/_0x50e9fe['length']);
if(!(0x3==_0x50e9fe['length']||0x4==_0x50e9fe['length'])){
if(0x2==_0x50e9fe['length']||0x5==_0x50e9fe['length']||0x6==_0x50e9fe['length'])_0x2cca67+=0x168/_0x50e9fe['length'];
else var _0x49d262=Math['ceil']((_0x50e9fe['length']-0x6)/0x2)+0x1,_0x2cca67=_0x2cca67+0x168/_0x50e9fe['length']*_0x49d262,_0x2d676f=0.25*_0x49d262;

}_0x2cca67=0x168/_0x50e9fe['length']*(_0x10086d+0x1)-0x5a,0x0==_0x50e9fe['length']%0x2&&(_0x2cca67+=0xb4/_0x50e9fe['length']),_0x49d262=(this['size']['x']+this['size']['y'])*(0.875+_0x2d676f)*Math['cos'](_0x2cca67*Math['PI']/0xb4),_0x2cca67=(this['size']['x']+this['size']['y'])*(0.875+_0x2d676f)*Math['sin'](_0x2cca67*Math['PI']/0xb4),new ig['TweenDef'](_0x4a3ce9)['to']({
'anchoredPositionX':_0x4a3ce9['anchoredPositionX']+_0x49d262,'anchoredPositionY':_0x4a3ce9['anchoredPositionY']+_0x2cca67
},0x64)['onComplete'](function(){

}['bind'](_0x4a3ce9))['start']();

}ig['game']['sortEntitiesDeferred']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.game-tower-bullet')['requires']('game.data.configurations','impact.entity')['defines'](function(){
EntityBullet=ig['Entity']['extend']({
'zIndex':0x64,'size':{
'x':0xa,'y':0xa
},'scale':{
'x':0x1,'y':0x1
},'sideOffset':0x0,'init':function(_0x1ce681,_0x2972f5,_0x4d51df){
this['parent'](_0x1ce681,_0x2972f5,_0x4d51df),this['setAnchoredPosition'](this['pos']['x']-ig['system']['width']/0x2,this['pos']['y']-ig['system']['height']/0x2,'center-middle'),this['rotation']=0x0,this['showDelay']=0x1,this['distanceReached']=null,ig['game']['sortEntitiesDeferred'](),this['pointRotate']=Math['atan2'](this['lockedOn']['pos']['y']+this['lockedOn']['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),this['lockedOn']['pos']['x']+this['lockedOn']['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2))*(0xb4/Math['PI'])-0x5a;

},'kill':function(){
this['parent'](),'normal-3'==this['bulletType']&&(ig['soundHandler']['sfxPlayer']['play']('explode'),ig['game']['spawnEntity'](EntityExplosion,this['pos']['x'],this['pos']['y'],{
'zIndex':this['zIndex']-0x1,'maxRadii':0x12c,'damage':this['damage']
}));

},'update':function(){
if(!ig['game']['checkPauseGame']){
if(this['parent'](),this['lockedOn']['_killed'])this['kill']();
else{
var _0x1bbbcd=Math['atan2'](this['lockedOn']['pos']['y']+this['lockedOn']['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),this['lockedOn']['pos']['x']+this['lockedOn']['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2))*(0xb4/Math['PI']);
this['rotation']=_0x1bbbcd+0x5a,this['anchoredPositionX']+=this['speed']*Math['cos'](_0x1bbbcd*Math['PI']/0xb4),this['anchoredPositionY']+=this['speed']*Math['sin'](_0x1bbbcd*Math['PI']/0xb4),_0x1bbbcd=ig['util']['distanceBetweenPoints'](this['pos'],this['lockedOn']['pos']);
if(_0x1bbbcd<=(this['lockedOn']['size']['x']+this['lockedOn']['size']['y'])/0x3||this['distanceReached']<=_0x1bbbcd&&null!=this['distanceReached'])this['lockedOn']['stats']['health']['current']=this['instantDeath']?0x0:this['lockedOn']['stats']['health']['current']-this['damage'],this['tower']['applyBuff'](this['effect']),this['kill']();
this['distanceReached']=_0x1bbbcd;

}
}
},'draw':function(){
if(0x0<this['showDelay'])this['showDelay']--;
else{
var _0x53b68d=ig['system']['context'];
_0x53b68d['save'](),_0x53b68d['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']);
var _0x573aaa=ig['GameConfig']['bullet'][this['bulletType']];
_0x53b68d['translate'](this['pos']['x'],this['pos']['y']),_0x53b68d['scale'](this['scale']['x'],this['scale']['y']),_0x53b68d['rotate'](this['rotation']*Math['PI']/0xb4),_0x53b68d['translate'](this['sideOffset'],0x0);
var _0x23c0c1=[{
'x':_0x573aaa['width']/0x2,'y':0x0
},{
'x':-_0x573aaa['width']/0x2,'y':0x0
},{
'x':0x0,'y':0x2*this['speed']
}],_0x4d7edd=_0x53b68d['createLinearGradient'](-_0x23c0c1[0x1]['x'],0x0,0x2*_0x23c0c1[0x0]['x'],_0x23c0c1[0x2]['y']);
_0x4d7edd['addColorStop'](0x0,'#ffffff'),_0x4d7edd['addColorStop'](0x1,'#bfbfbf'),_0x53b68d['fillStyle']=_0x4d7edd,_0x53b68d['beginPath'](),_0x53b68d['moveTo'](_0x23c0c1[0x0]['x'],_0x23c0c1[0x0]['y']),_0x53b68d['lineTo'](_0x23c0c1[0x1]['x'],_0x23c0c1[0x1]['y']),_0x53b68d['lineTo'](_0x23c0c1[0x2]['x'],_0x23c0c1[0x2]['y']),_0x53b68d['closePath'](),_0x53b68d['globalAlpha']=0.5,_0x53b68d['fill'](),_0x53b68d['globalAlpha']=0x1,_0x53b68d['drawImage'](_0x573aaa['data'],-_0x573aaa['width']/0x2,-_0x573aaa['height']/0x2),_0x53b68d['restore']();

}
}
}),EntityExplosion=ig['Entity']['extend']({
'init':function(_0x583cab,_0xd73503,_0x3451aa){
this['parent'](_0x583cab,_0xd73503,_0x3451aa),this['deathAlpha']=0x1,this['spread']={
'speed':0x4,'max':this['deathAlpha'],'value':0x0
},this['setAnchoredPosition'](this['pos']['x']-ig['system']['width']/0x2,this['pos']['y']-ig['system']['height']/0x2,'center'),_0x583cab=ig['game']['getEntitiesByType'](EntityGameMarble);
for(_0xd73503=0x0;
_0xd73503<_0x583cab['length'];
_0xd73503++)_0x3451aa=_0x583cab[_0xd73503],ig['util']['distanceBetween'](this['pos']['x'],this['pos']['y'],_0x3451aa['pos']['x']+_0x3451aa['size']['x']/0x2,_0x3451aa['pos']['y']+_0x3451aa['size']['y']/0x2)<=this['maxRadii']&&(_0x3451aa['stats']['health']['current']-=this['damage'],_0x3451aa['stats']['health']['temp']-=this['damage'],this['tower']&&this['effect']&&this['tower']['applyBuff'](this['effect'],_0x3451aa));

},'draw':function(){
if(!ig['game']['checkPauseGame']){
if(0x0<this['deathAlpha']){
this['deathAlpha']-=this['spread']['speed']*ig['system']['tick'],this['spread']['value']=this['spread']['value']>=this['spread']['max']?this['spread']['max']:this['spread']['value']+ig['system']['tick']*this['spread']['speed'];
var _0x1e97a8=ig['system']['context'];
_0x1e97a8['save'](),_0x1e97a8['translate'](-ig['game']['screen']['x']+this['pos']['x']+this['size']['x']/0x2,-ig['game']['screen']['y']+this['pos']['y']+this['size']['y']/0x2),_0x1e97a8['globalAlpha']=0x1<=this['deathAlpha']?0x1:0x0>=this['deathAlpha']?0x0:this['deathAlpha'];
var _0xa3b9c3=0x0,_0xa3b9c3=_0x1e97a8['createRadialGradient'](0x0,0x0,0x0>=_0xa3b9c3?0x0:_0xa3b9c3,0x0,0x0,0.8*this['spread']['value']*this['maxRadii']);
_0xa3b9c3['addColorStop'](0.5,'rgba(255,\x20255,\x20153,\x200)'),_0xa3b9c3['addColorStop'](0x1,'rgba(255,\x20153,\x2051,\x201)'),_0xa3b9c3['addColorStop'](0x1,'rgba(255,\x20102,\x200,\x200)'),_0x1e97a8['fillStyle']=_0xa3b9c3,_0x1e97a8['beginPath'](),_0x1e97a8['arc'](0x0,0x0,this['maxRadii'],0x0,0x2*Math['PI']),_0x1e97a8['fill'](),_0x1e97a8['globalAlpha']=0x1,_0x1e97a8['restore']();

}else this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.game-tower')['requires']('game.plugins.effects','game.data.configurations','game.entities.gameplay.game-tower-place','game.entities.gameplay.game-tower-bullet','impact.entity')['defines'](function(){
EntityTower=ig['Entity']['extend']({
'zIndex':0xbb8,'size':{
'x':0xfa,'y':0xfa
},'type':ig['Entity']['TYPE']['A'],'dropped':!0x1,'area':{
'elevated':0x0,'boosted':0x0
},'isClicked':!0x1,'notification':new ig['Image']('media/graphics/sprites/interface/notification.png'),'options':{

},'init':function(_0xf20a08,_0x4986f0,_0x1b987f){
this['parent'](_0xf20a08,_0x4986f0,_0x1b987f),this['lockedOn']=null,this['towerConnections']=[],this['damageMult']=0x1,_0xf20a08=JSON['parse'](JSON['stringify'](ig['GameConfig']['tower'][this['towerType']])),this['stats']={
'info':{
'level':0x1,'name':_0xf20a08['stats']['name']
},'targeting':_0xf20a08['stats']['targeting'],'ammo':{
'loaded':_0xf20a08['stats']['ammo']['capacity'],'cd':0x0,'capacity':_0xf20a08['stats']['ammo']['capacity'],'reload':_0xf20a08['stats']['ammo']['reload'],'draw':_0xf20a08['stats']['ammo']['draw']
},'bullet':_0xf20a08['stats']['bullet'],'range':{
'max':_0xf20a08['stats']['range']['max'],'min':_0xf20a08['stats']['range']['min']
},'attack':{
'cd':0x0,'draw':_0xf20a08['stats']['attack']['draw'],'speed':_0xf20a08['stats']['attack']['speed'],'damage':_0xf20a08['stats']['attack']['damage']
}
},this['currentBulletOffset']=0x0,this['targetingSystem']=_0xf20a08['targetingSystem'],this['upgradePath']=_0xf20a08['upgradePath'],this['rotating']=_0xf20a08['rotating'],this['passive']=_0xf20a08['passive'],_0xf20a08=ig['GameConfig']['tower'][this['towerType']]['tier'][0x0],this['head']=_0xf20a08['head'],this['base']=_0xf20a08['base'],this['deathAlpha']=this['drawEffectAmount']=this['rotation']=this['angle']=0x0,this['spread']={
'speed':0x5,'max':0x1,'value':0x0
},this['animUpgrade']={
'repetition':0x2,'current':0x0
},this['maxRadii']=(this['size']['x']+this['size']['y'])/0x4,this['soundCooldown']={
'current':0x0,'max':0x0
},this['anims']['idle']=new ig['Animation'](this['head'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],this['setAnchoredPosition'](this['pos']['x']-ig['system']['width']/0x2,this['pos']['y']-ig['system']['height']/0x2,'center-middle'),ig['game']['sortEntitiesDeferred'](),this['lightning']=new Lightning(),this['lightning']['config']['enabled']=!0x0,this['lightning']['config']['Segments']=0x32,this['drawScale']=0x1,this['tween1']=this['tween']({
'drawScale':1.1
},0.1,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut']
}),this['tween2']=this['tween']({
'drawScale':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut']
}),this['tween1']['chain'](this['tween2']),this['tween1']['start']();

},'update':function(){
this['parent']();

},'draw':function(){
ig['game']['checkPauseGame']||(this['updateOptions'](),null!=this['stats']['bullet']['type']&&!ig['game']['GameController']['marblePathEditor']['isGameOver']&&this['towerTargeting']());
var _0x4795a6=ig['system']['context'];
_0x4795a6['save'](),_0x4795a6['translate'](this['size']['x']/0x2*this['scale']['x'],this['size']['y']/0x2*this['scale']['x']),_0x4795a6['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']),this['lockedOn']&&(this['control']['isLevelEditor']&&(_0x4795a6['beginPath'](),_0x4795a6['strokeStyle']='blue',_0x4795a6['lineWidth']=0x1,_0x4795a6['moveTo'](this['pos']['x'],this['pos']['y']),_0x4795a6['lineTo'](-this['size']['x']/0x2+this['lockedOn']['pos']['x']+this['lockedOn']['size']['x']/0x2,-this['size']['y']/0x2+this['lockedOn']['pos']['y']+this['lockedOn']['size']['y']/0x2),_0x4795a6['stroke']()),this['rotating']||(this['rotation']=Math['atan2'](this['lockedOn']['pos']['y']+this['lockedOn']['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),this['lockedOn']['pos']['x']+this['lockedOn']['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2))*(0xb4/Math['PI'])+0x5a)),ig['game']['checkPauseGame']||(this['rotating']&&(this['rotation']+=0x2*ig['game']['optimizer']*ig['game']['GameController']['speedMultiplier'](),0x168<=this['rotation']&&(this['rotation']-=0x168)),null!=this['stats']['bullet']['type']&&!ig['game']['GameController']['marblePathEditor']['isGameOver']&&this['towerReloading'](),null!=this['stats']['bullet']['type']&&!ig['game']['GameController']['marblePathEditor']['isGameOver']&&this['towerAttacking']());
if(!ig['game']['viewRanges']){
var _0xef7102=this['updateRange'](),_0x143c82=_0xef7102-0x4b,_0x143c82=0x0>=_0x143c82?0x0:_0x143c82;
_0x4795a6['globalAlpha']=0.3;
var _0x295d7b=_0x4795a6['createRadialGradient'](this['pos']['x'],this['pos']['y'],_0x143c82,this['pos']['x'],this['pos']['y'],_0xef7102);
_0x295d7b['addColorStop'](0x0,'rgba(255,\x20255,\x20255,\x200)'),_0x295d7b['addColorStop'](0x1,'rgba(255,\x20255,\x20255,\x201)'),_0x4795a6['fillStyle']=_0x295d7b,_0x4795a6['beginPath'](),_0x4795a6['arc'](this['pos']['x'],this['pos']['y'],_0xef7102,0x0,0x2*Math['PI']),_0x4795a6['fill'](),0x0<this['stats']['range']['min']&&(_0x143c82=_0x4795a6['createRadialGradient'](this['pos']['x'],this['pos']['y'],this['stats']['range']['min'],this['pos']['x'],this['pos']['y'],_0x143c82+0x4b),_0x143c82['addColorStop'](0x0,'rgba(255,\x20255,\x20255,\x200)'),_0x143c82['addColorStop'](0x0,'rgba(255,\x20255,\x20255,\x201)'),_0x143c82['addColorStop'](0x1,'rgba(255,\x20255,\x20255,\x200)'),_0x4795a6['fillStyle']=_0x143c82,_0x4795a6['beginPath'](),_0x4795a6['arc'](this['pos']['x'],this['pos']['y'],_0xef7102['min']+0.1*_0xef7102,0x0,0x2*Math['PI']),_0x4795a6['fill']()),_0x4795a6['globalAlpha']=0x1;

}this['checkUpgrades']()&&(_0xef7102=Math['abs'](ig['system']['fps']/0x2-ig['game']['fpsCounter']%ig['system']['fps'])/(ig['system']['fps']/0x2),_0x4795a6['globalAlpha']=_0xef7102,this['notification']['draw'](this['pos']['x']-0x32+this['size']['x']/0x2,this['pos']['y']+0x4b-this['size']['y']/0x2-this['notification']['height']),_0x4795a6['globalAlpha']=0x1),0x0<this['deathAlpha']?(this['maxRadii']=(this['size']['x']+this['size']['y'])/0x3,this['deathAlpha']-=this['spread']['speed']*ig['system']['tick'],this['spread']['value']=this['spread']['value']>=this['spread']['max']?this['spread']['max']:this['spread']['value']+ig['system']['tick']*this['spread']['speed'],_0x4795a6['globalAlpha']=0x1<=this['deathAlpha']?0x1:0x0>=this['deathAlpha']?0x0:this['deathAlpha'],_0xef7102=this['pos']['x'],_0x143c82=this['pos']['y'],_0x295d7b=0x0,_0x295d7b=_0x4795a6['createRadialGradient'](_0xef7102,_0x143c82,0x0>=_0x295d7b?0x0:_0x295d7b,this['pos']['x'],this['pos']['y'],0.8*this['spread']['value']*this['maxRadii']),_0x295d7b['addColorStop'](0.5,'rgba(255,\x20255,\x20255,\x200)'),_0x295d7b['addColorStop'](0x1,'rgba(255,\x20255,\x20255,\x201)'),_0x295d7b['addColorStop'](0x1,'rgba(255,\x20255,\x20255,\x200)'),_0x4795a6['fillStyle']=_0x295d7b,_0x4795a6['beginPath'](),_0x4795a6['arc'](_0xef7102,_0x143c82,this['maxRadii'],0x0,0x2*Math['PI']),_0x4795a6['fill'](),_0x4795a6['globalAlpha']=0x1):0x0<this['animUpgrade']['current']&&(this['deathAlpha']=0x1,this['spread']['value']=0x0,this['animUpgrade']['current']--),_0x4795a6['translate'](this['pos']['x'],this['pos']['y']),_0x4795a6['scale'](this['drawScale'],this['drawScale']),_0x4795a6['drawImage'](this['base']['data'],-this['size']['x']/0x2,-this['size']['y']/0x2),_0x4795a6['rotate'](this['rotation']*Math['PI']/0xb4),_0x4795a6['drawImage'](this['head']['data'],-this['size']['x']/0x2,-this['size']['y']/0x2),_0x4795a6['restore'](),_0xef7102=this['pos']['x'],_0x143c82=this['pos']['y']+0x14,_0x4795a6['save'](),_0x4795a6['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']),_0x4795a6['globalAlpha']=0.7,0x0<this['stats']['attack']['cd']&&this['stats']['attack']['draw']&&(_0x4795a6['beginPath'](),_0x4795a6['fillStyle']='#8a3a3a',_0x4795a6['roundRect'](_0xef7102+0x5+this['size']['x']/0x4*this['scale']['x'],_0x143c82,this['size']['x']/0x2*this['scale']['x']-0xa,0x19,0x64),_0x4795a6['fill'](),_0x4795a6['beginPath'](),_0x4795a6['fillStyle']='#4fd353',_0x295d7b=(this['stats']['attack']['speed']-this['stats']['attack']['cd'])/this['stats']['attack']['speed'],_0x4795a6['roundRect'](_0xef7102+0x5+this['size']['x']/0x4*this['scale']['x'],_0x143c82,this['size']['x']/0x2*this['scale']['x']*(0.05>=_0x295d7b?0.05:_0x295d7b)-0xa,0x19,0x64),_0x4795a6['fill'](),_0x4795a6['beginPath'](),_0x4795a6['strokeStyle']='#191e1e',_0x4795a6['lineWidth']=0x9,_0x4795a6['roundRect'](_0xef7102+0x5+this['size']['x']/0x4*this['scale']['x'],_0x143c82,this['size']['x']/0x2*this['scale']['x']-0xa,0x19,0x64),_0x4795a6['stroke']()),0x1<this['stats']['ammo']['capacity']&&this['stats']['ammo']['loaded']<this['stats']['ammo']['capacity']&&this['stats']['ammo']['draw']&&(0x0<this['stats']['ammo']['cd']&&(_0x4795a6['beginPath'](),_0x4795a6['fillStyle']='#8a3a3a',_0x4795a6['roundRect'](_0xef7102+0x5+this['size']['x']/0x4*this['scale']['x'],_0x143c82+0x19,this['size']['x']/0x2*this['scale']['x']-0xa,0x19,0x64),_0x4795a6['fill'](),_0x4795a6['beginPath'](),_0x4795a6['fillStyle']='#eafa05',_0x295d7b=(this['stats']['ammo']['reload']-this['stats']['ammo']['cd'])/this['stats']['ammo']['reload'],_0x295d7b=0.05>=_0x295d7b?0.05:_0x295d7b,_0x4795a6['roundRect'](_0xef7102+0x5+this['size']['x']/0x4*this['scale']['x'],_0x143c82+0x19,this['size']['x']/0x2*this['scale']['x']*_0x295d7b-0xa,0x19,0x64),_0x4795a6['fill'](),_0x4795a6['beginPath'](),_0x4795a6['strokeStyle']='#191e1e',_0x4795a6['lineWidth']=0x9,_0x4795a6['roundRect'](_0xef7102+0x5+this['size']['x']/0x4*this['scale']['x'],_0x143c82+0x19,this['size']['x']/0x2*this['scale']['x']-0xa,0x19,0x64),_0x4795a6['stroke']()),_0x4795a6['globalAlpha']=0x1,_0x4795a6['textAlign']='center',_0x4795a6['textBaseAlign']='center',_0x4795a6['fillStyle']='white',_0x4795a6['font']='35px\x20lucky',_0x295d7b=[{
'front':'white','back':'black'
}],_0x295d7b['push'](String('\x20'+this['stats']['ammo']['loaded']+'/'+this['stats']['ammo']['capacity'])),ig['ModText']['drawTextAndImage'](_0x295d7b,_0xef7102+this['size']['x']/0x2*this['scale']['x'],_0x143c82+0x19,{
'alignParagraph':'center'
})),_0x4795a6['globalAlpha']=0x1,_0x4795a6['restore']();

},'upgradeAnim':function(){
this['tween1']['start'](),this['deathAlpha']=0x1,this['spread']['value']=0x0,this['animUpgrade']['current']=this['animUpgrade']['repetition'];

},'checkUpgrades':function(){
var _0x1342ce=!0x1;
if(ig['game']['playerData']['currency']['gold']>=ig['GameConfig']['computeUpgrade'](this))_0x1342ce=!0x0;
else{
for(var _0x37e822=0x0;
_0x37e822<this['upgradePath']['length'];
_0x37e822++)if(ig['game']['playerData']['currency']['gold']>=this['upgradePath'][_0x37e822]['cost']){
_0x1342ce=!0x0;
break;

}
}return _0x1342ce;

},'updateRange':function(){
return parseInt(this['stats']['range']['max']+(0x0==this['stats']['targeting']['length']?0x0:this['area']['elevated']));

},'updateDamage':function(){
return this['stats']['attack']['damage']*this['damageMult'];

},'updateOptions':function(){
for(var _0x2cd90b in this['options']){
var _0x32fffa=this['options'][_0x2cd90b];
0x0<_0x32fffa['timer']['cd']&&(_0x32fffa['timer']['cd']-=0.034*ig['game']['optimizer']*ig['game']['GameController']['speedMultiplier']());

}
},'towerTargeting':function(){
var _0x48e8cc=this['updateRange']();
if(this['lockedOn']){
var _0x709844=ig['util']['distanceBetween'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2,this['lockedOn']['pos']['x']+this['lockedOn']['size']['x']/0x2,this['lockedOn']['pos']['y']+this['lockedOn']['size']['y']/0x2);
if(0x0>=this['lockedOn']['stats']['health']['temp']||this['lockedOn']['_killed']||_0x709844>_0x48e8cc||_0x709844<this['stats']['range']['min']||!this['targetingSystem']['locking'])this['lockedOn']=null,this['damageMult']=0x1;

}else{
for(var _0x143043=this['lockedOn']=null,_0x3d6165=ig['game']['getEntitiesByType'](EntityGameMarble),_0x709844=[],_0x409787=0x0;
_0x409787<_0x3d6165['length'];
_0x409787++)0x0<_0x3d6165[_0x409787]['stats']['health']['temp']&&_0x709844['push'](_0x3d6165[_0x409787]);
_0x3d6165=_0x709844,_0x709844=[];
for(_0x409787=0x0;
_0x409787<_0x3d6165['length'];
_0x409787++)for(var _0x173126=0x0;
_0x173126<this['stats']['targeting']['length'];
_0x173126++)for(var _0x55eb6c=0x0;
_0x55eb6c<_0x3d6165[_0x409787]['stats']['targeting']['length'];
_0x55eb6c++)this['stats']['targeting'][_0x173126]==_0x3d6165[_0x409787]['stats']['targeting'][_0x55eb6c]&&_0x709844['push'](_0x3d6165[_0x409787]);
_0x3d6165=_0x709844;
for(_0x409787=0x0;
_0x409787<_0x3d6165['length'];
_0x409787++)if(_0x709844=ig['util']['distanceBetween'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2,_0x3d6165[_0x409787]['pos']['x']+_0x3d6165[_0x409787]['size']['x']/0x2,_0x3d6165[_0x409787]['pos']['y']+_0x3d6165[_0x409787]['size']['y']/0x2),this['lockedOn']){
switch(this['targetingSystem']['process']){
case'youngest':checking=this['lockedOn']['progress']>=_0x3d6165[_0x409787]['progress']&&_0x709844<=_0x48e8cc;
break;
case'oldest':checking=this['lockedOn']['progress']<=_0x3d6165[_0x409787]['progress']&&_0x709844<=_0x48e8cc;
break;
case'farthest':checking=_0x709844>=_0x143043&&_0x709844<=_0x48e8cc;
break;
default:checking=_0x709844<=_0x143043;

}checking&&_0x709844>=this['stats']['range']['min']&&(this['lockedOn']=_0x3d6165[_0x409787],_0x143043=_0x709844,this['damageMult']=0x1);

}else _0x709844<=_0x48e8cc&&_0x709844>=this['stats']['range']['min']&&0x0<_0x3d6165[_0x409787]['stats']['health']['temp']&&(this['lockedOn']=_0x3d6165[_0x409787],_0x143043=_0x709844,this['damageMult']=0x1);

}
},'towerReloading':function(){
0x0<this['stats']['ammo']['cd']?(this['stats']['ammo']['cd']-=0x64*ig['system']['tick']*ig['game']['GameController']['speedMultiplier'](),0x0>this['stats']['ammo']['cd']&&(this['stats']['ammo']['cd']=0x0)):0x0>=this['stats']['ammo']['cd']&&this['stats']['ammo']['loaded']<this['stats']['ammo']['capacity']&&(this['stats']['ammo']['loaded']+=0x1,this['stats']['ammo']['cd']=this['stats']['ammo']['reload']);

},'towerAttacking':function(){
this['attackDrawEffect']();
if(0x0<this['stats']['attack']['cd'])this['stats']['attack']['cd']-=0x64*ig['system']['tick']*ig['game']['GameController']['speedMultiplier'](),0x0>this['stats']['attack']['cd']&&(this['stats']['attack']['cd']=0x0);
else{
if(this['lockedOn']&&0x0<this['stats']['ammo']['loaded']){
this['stats']['ammo']['loaded']-=0x1,this['stats']['attack']['cd']=this['stats']['attack']['speed'];
var _0xc6ad0f=this['pos']['x']+this['size']['x']/0x2+Math['cos']((this['rotation']-0x5a)*Math['PI']/0xb4)*(this['head']['width']/0x2-0x28),_0x502db2=this['pos']['y']+this['size']['y']/0x2+Math['sin']((this['rotation']-0x5a)*Math['PI']/0xb4)*(this['head']['width']/0x2-0x28);
switch(this['stats']['bullet']['type']){
case'shock':case'laser':var _0x1df17d=this['updateDamage']();
this['lockedOn']['stats']['health']['current']-=_0x1df17d,this['attackGameEffect']();
break;
default:_0x1df17d=this['updateDamage'](),this['lockedOn']['stats']['health']['temp']-=_0x1df17d;
var _0x29366c={
'x':this['drawScale'],'y':this['drawScale']
},_0x10bbf7=0x0;
0x1<this['stats']['bullet']['offset']['length']&&(this['currentBulletOffset']>=this['stats']['bullet']['offset']['length']-0x1?this['currentBulletOffset']=0x0:this['currentBulletOffset']++,_0x10bbf7=0xf*this['stats']['bullet']['offset'][this['currentBulletOffset']],_0x29366c={
'x':0.75*this['drawScale'],'y':0.75*this['drawScale']
});
var _0x5f2648=this['updateRange'](),_0x29dd8f=ig['util']['distanceBetween'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2,this['lockedOn']['pos']['x']+this['lockedOn']['size']['x']/0x2,this['lockedOn']['pos']['y']+this['lockedOn']['size']['y']/0x2);
ig['game']['spawnEntity'](EntityBullet,_0xc6ad0f,_0x502db2,{
'tower':this,'zIndex':this['zIndex']-0x1,'lockedOn':this['lockedOn'],'damage':_0x1df17d,'speed':this['stats']['bullet']['speed']*(_0x29dd8f/_0x5f2648),'bulletType':this['stats']['bullet']['type'],'effect':this['stats']['bullet']['effect'],'scale':_0x29366c,'sideOffset':_0x10bbf7
}),ig['game']['sortEntitiesDeferred'](),this['attackPlaySound']();

}
}
}
},'attackPlaySound':function(){
switch(this['stats']['bullet']['sfx']){
case'm-gun':ig['soundHandler']['sfxPlayer']['play']('bulletMGun');
break;
case'booms':ig['soundHandler']['sfxPlayer']['play']('bulletBoom');
break;
case'snipe':ig['soundHandler']['sfxPlayer']['play']('bulletSnipe');
break;
case'shock':ig['soundHandler']['sfxPlayer']['play']('bulletLightning');
break;
case'laser':ig['soundHandler']['sfxPlayer']['play']('bulletLaser');
break;
case'shotg':ig['soundHandler']['sfxPlayer']['play']('bulletShotgun');
break;
default:ig['soundHandler']['sfxPlayer']['play']('bulletBasic');

}
},'attackDrawEffect':function(){
if(this['lockedOn']&&!(0x0>=this['drawEffectAmount'])){
this['drawEffectAmount']-=0x1*ig['system']['tick']*ig['game']['GameController']['speedMultiplier']();
var _0x37c694=ig['system']['context'];
_0x37c694['save'](),_0x37c694['translate'](-this['size']['x']/0x2,-this['size']['y']/0x2);
switch(this['stats']['bullet']['type']){
case'laser':var _0x577b45=0x3>=this['updateDamage']()?0x3:0xf<=this['updateDamage']()?0xf:this['updateDamage']();
_0x37c694['lineCap']='round',_0x37c694['shadowBlur']=0x3*_0x577b45,_0x37c694['shadowColor']='#ff5050',_0x37c694['strokeStyle']='#ff3300',_0x37c694['lineWidth']=0x1*_0x577b45,_0x37c694['beginPath'](),_0x37c694['moveTo'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2),_0x37c694['lineTo'](this['lockedOn']['pos']['x']+this['lockedOn']['size']['x']/0x2,this['lockedOn']['pos']['y']+this['lockedOn']['size']['y']/0x2),_0x37c694['stroke']();
break;
case'shock':this['lightning']['config']['GlowWidth']=0x64,this['lightning']['config']['GlowColor']='#ffffff',this['lightning']['config']['BlurColor']='#ffffcc',this['lightning']['config']['Color']='#ffff99';
var _0x577b45=this['pos']['x']+this['size']['x']/0x2+Math['cos']((this['rotation']-0x5a)*Math['PI']/0xb4)*(this['head']['width']/0x2-0x28),_0x15ab0b=this['pos']['y']+this['size']['y']/0x2+Math['sin']((this['rotation']-0x5a)*Math['PI']/0xb4)*(this['head']['width']/0x2-0x28);
this['lightning']['Cast'](_0x37c694,new VectorLightning(0x0,0x0,_0x577b45,_0x15ab0b),new VectorLightning(0x0,0x0,this['lockedOn']['pos']['x']+this['lockedOn']['size']['x']/0x2,this['lockedOn']['pos']['y']+this['lockedOn']['size']['y']/0x2));

}_0x37c694['restore']();

}
},'attackGameEffect':function(){
switch(this['stats']['bullet']['effect']){
case'burn':this['drawEffectAmount']=0x1,0x0>=this['soundCooldown']['current']?(this['attackPlaySound'](),this['soundCooldown']['current']=this['soundCooldown']['max']):this['soundCooldown']['current']-=ig['system']['tick'],this['damageMult']+=0.75*ig['system']['tick']*(this['lockedOn']['stats']['health']['max']/0x64);
break;
case'slow':this['drawEffectAmount']=0.2,this['attackPlaySound'](),this['applyBuff'](this['stats']['bullet']['effect']);

}
},'applyBuff':function(_0x248226){
var _0x2db411=this['lockedOn'];
if(_0x248226&&!_0x2db411['_killed']){
for(var _0x3170a7=!0x0,_0x2ea76c=0x0;
_0x2ea76c<_0x2db411['stats']['buff']['length'];
_0x2ea76c++)if(_0x2db411['stats']['buff'][_0x2ea76c]==_0x248226){
_0x2db411['stats']['buff'][_0x2ea76c]['timer']=0x5a,_0x3170a7=!0x1;
break;

}_0x3170a7&&_0x2db411['stats']['buff']['push']({
'effect':_0x248226,'timer':0x5a
});

}
},'clicked':function(){
this['isClicked']=!0x0;

},'released':function(){
if(this['isClicked']){
this['isClicked']=!0x1;
if(ig['game']['allow']&&ig['game']['tutorial']){
if(!ig['game']['allow']['upgradeTower']||this!=ig['game']['getEntitiesByType'](EntityTower)[0x0])return;
ig['game']['tutorial']&&(ig['game']['trigger']=!0x1);

}if(!ig['game']['checkPauseGame']){
ig['soundHandler']['sfxPlayer']['play']('click'),ig['game']['cameraControl']['fnc_centerPos'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2);
for(var _0x565663=ig['game']['getEntitiesByType'](EntityPopupOption),_0x3dd312=0x0;
_0x3dd312<_0x565663['length'];
_0x3dd312++)_0x565663[_0x3dd312]['kill']();
_0x565663=ig['game']['spawnEntity'](EntityPopupOption,0x0,0x0,{
'tower':this,'_option':[],'size':this['size'],'area':this['area']
}),_0x565663['setAnchoredPosition'](this['anchoredPositionX']+(this['size']['x']-_0x565663['size']['x'])/0x2,this['anchoredPositionY']+(this['size']['y']-_0x565663['size']['y'])/0x2,'center-middle');
var _0x37163c=[{
'option':'Upgrade','cost':this['towerCost']
},{
'option':'Sell','cost':this['towerCost']/0x2
}];
this['rotating']||_0x37163c['push']({
'option':'Priority','cost':0x0
});
if(0x0<this['upgradePath']['length']){
for(_0x3dd312=0x0;
_0x3dd312<this['upgradePath']['length'];
_0x3dd312++)_0x37163c['push'](this['upgradePath'][_0x3dd312]);

}for(_0x3dd312=0x0;
_0x3dd312<_0x37163c['length'];
_0x3dd312++){
switch(_0x37163c[_0x3dd312]['option']){
case'Upgrade':case'Sell':case'Priority':var _0xd0e0ff=ig['game']['spawnEntity'](EntityPopupOptionButton,0x0,0x0,{
'control':_0x565663,'isEntity':!0x0,'buttonType':_0x37163c[_0x3dd312]['option'],'towerCost':_0x37163c[_0x3dd312]['cost']
});
break;
case'Consumable':_0xd0e0ff=ig['game']['spawnEntity'](EntityPopupOptionButton,0x0,0x0,{
'control':_0x565663,'isEntity':!0x0,'timer':{
'cd':0x0,'max':0xa
},'effect':_0x37163c[_0x3dd312]['effect'],'consumable':_0x37163c[_0x3dd312]['image'],'description':_0x37163c[_0x3dd312]['description'],'buttonType':_0x37163c[_0x3dd312]['option'],'towerCost':_0x37163c[_0x3dd312]['cost']
});
break;
default:_0xd0e0ff=_0x37163c[_0x3dd312]['name']?_0x37163c[_0x3dd312]['name']:'Basic',_0xd0e0ff=ig['game']['spawnEntity'](EntityPopupOptionButton,0x0,0x0,{
'control':_0x565663,'isEntity':!0x0,'buttonType':'Tower','removal':this,'towerType':_0xd0e0ff,'towerCost':ig['GameConfig']['tower'][_0xd0e0ff]['cost'],'description':ig['GameConfig']['tower'][_0xd0e0ff]['stats']['description']
});

}_0xd0e0ff['setAnchoredPosition'](this['pos']['x']+this['size']['x']/0x2-_0xd0e0ff['size']['x']/0x2-ig['system']['width']/0x2,this['pos']['y']+this['size']['y']/0x2-_0xd0e0ff['size']['y']/0x2-ig['system']['height']/0x2,'center-middle'),_0x565663['_option']['push'](_0xd0e0ff);
var _0x2238e1=0x168/_0x37163c['length']*(_0x3dd312+0x1)-0x5a,_0x521853=0x0;
0x0==_0x37163c['length']%0x2&&(_0x2238e1+=0xb4/_0x37163c['length']);
if(!(0x3==_0x37163c['length']||0x4==_0x37163c['length'])){
if(0x2==_0x37163c['length']||0x5==_0x37163c['length']||0x6==_0x37163c['length'])_0x2238e1+=0x168/_0x37163c['length'];
else var _0x27b277=Math['ceil']((_0x37163c['length']-0x6)/0x2)+0x1,_0x2238e1=_0x2238e1+0x168/_0x37163c['length']*_0x27b277,_0x521853=0.25*_0x27b277;

}_0x27b277=(this['size']['x']+this['size']['y'])*(0.875+_0x521853)*Math['cos'](_0x2238e1*Math['PI']/0xb4),_0x2238e1=(this['size']['x']+this['size']['y'])*(0.875+_0x521853)*Math['sin'](_0x2238e1*Math['PI']/0xb4),new ig['TweenDef'](_0xd0e0ff)['to']({
'anchoredPositionX':_0xd0e0ff['anchoredPositionX']+_0x27b277,'anchoredPositionY':_0xd0e0ff['anchoredPositionY']+_0x2238e1
},0x64)['onComplete'](function(){

}['bind'](_0xd0e0ff))['start']();

}ig['game']['sortEntitiesDeferred']();

}
}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.game-tower-popup')['requires']('impact.entity')['defines'](function(){
EntityPopupOption=ig['Entity']['extend']({
'zIndex':0xfa0,'type':ig['Entity']['TYPE']['A'],'close':new ig['Image']('media/graphics/sprites/buttons/button-close.png'),'isClicked':!0x1,'init':function(_0x224ff4,_0x4577a6,_0x3e1e56){
this['parent'](_0x224ff4,_0x4577a6,_0x3e1e56),this['animSheet']=new ig['AnimationSheet'](this['close']['path'],this['close']['width'],this['close']['height']),this['anims']['idle']=new ig['Animation'](this['animSheet'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],this['offset']={
'x':-(this['size']['x']/0x2-this['close']['width']/0x2),'y':-(this['size']['y']/0x2-this['close']['height']/0x2)
};

},'update':function(){
this['parent']();

},'draw':function(){
var _0x4fa818=ig['system']['context'];
_0x4fa818['save'](),_0x4fa818['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']);
if(this['tower']['stats']){
var _0x26455e=[{
'fontSize':0x32,'value':String(_STRINGS['Game']['Level']+':\x20'+this['tower']['stats']['info']['level']),'x':this['tower']['pos']['x']+this['tower']['size']['x']/0x2,'y':this['tower']['pos']['y']+this['tower']['size']['y']
},{
'fontSize':0x28,'value':String(this['tower']['stats']['info']['name']),'x':this['tower']['pos']['x']+this['tower']['size']['x']/0x2,'y':this['tower']['pos']['y']
}];
_0x4fa818['textAlign']='center',_0x4fa818['strokeStyle']='black',_0x4fa818['fillStyle']='white',_0x4fa818['miterLimit']=0x2,_0x4fa818['lineJoin']='circle';
for(var _0x141171=0x0;
_0x141171<_0x26455e['length'];
_0x141171++){
var _0x190617=_0x26455e[_0x141171]['fontSize'];
_0x4fa818['font']=_0x190617+'px\x20lucky',_0x4fa818['lineWidth']=0.2*_0x190617,_0x4fa818['strokeText'](_0x26455e[_0x141171]['value'],_0x26455e[_0x141171]['x'],_0x26455e[_0x141171]['y']),_0x4fa818['lineWidth']=0x1,_0x4fa818['fillText'](_0x26455e[_0x141171]['value'],_0x26455e[_0x141171]['x'],_0x26455e[_0x141171]['y']);

}
}_0x4fa818['restore'](),this['parent']();

},'kill':function(){
this['closePopup'](),this['parent']();

},'closePopup':function(){
for(var _0x51f592=0x0;
_0x51f592<this['_option']['length'];
_0x51f592++)this['_option'][_0x51f592]['kill']();

},'clicked':function(){
this['isClicked']=!0x0,ig['soundHandler']['sfxPlayer']['play']('click');

},'released':function(){
this['isClicked']&&(this['isClicked']=!0x1,ig['game']['tutorial']||this['kill']());

}
}),EntityPopupOptionButton=ig['Entity']['extend']({
'zIndex':0x22c4,'type':ig['Entity']['TYPE']['A'],'images':{
'panel':new ig['Image']('media/graphics/sprites/buttons/button-option.png'),'info':new ig['Image']('media/graphics/sprites/interface/button-info.png'),'upgrade':new ig['Image']('media/graphics/sprites/interface/ui-upgrade.png'),'cost':new ig['Image']('media/graphics/sprites/interface/ui-purchase.png'),'sell':new ig['Image']('media/graphics/sprites/interface/ui-sell.png'),'upgrade_atk':new ig['Image']('media/graphics/sprites/interface/ui-atk-damage.png'),'upgrade_spd':new ig['Image']('media/graphics/sprites/interface/ui-atk-speed.png'),'upgrade_rng':new ig['Image']('media/graphics/sprites/interface/ui-atk-range.png')
},'isClicked':!0x1,'init':function(_0x323b24,_0x27671a,_0x297a14){
this['parent'](_0x323b24,_0x27671a,_0x297a14),this['animSheet']=new ig['AnimationSheet'](this['images']['panel']['path'],this['images']['panel']['width'],this['images']['panel']['height']),this['anims']['idle']=new ig['Animation'](this['animSheet'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],this['size']={
'x':this['images']['panel']['width'],'y':this['images']['panel']['height']
},this['shake']={
'range':0xa,'current':0x0,'amount':0x0
},this['info']={
'x':0x0,'y':0x0,'width':this['size']['x']/0x5,'height':this['size']['y']/0x5,'img':this['images']['info']
},this['state']=!0x0,this['buttonDown']=0x0,this['isUsable']=!0x1;

},'draw':function(){
var _0x1c41e2=0x0>=this['shake']['amount']?0x0:Math['abs'](this['shake']['range']/0x2-this['shake']['current']);
this['shake']['current']=0x0>=this['shake']['current']?this['shake']['range']:this['shake']['current']-0x1,this['shake']['amount']-=0x1*ig['system']['tick'];
var _0x185f6f=ig['system']['context'];
_0x185f6f['save'](),_0x185f6f['translate'](-ig['game']['screen']['x']+_0x1c41e2,-ig['game']['screen']['y']+this['buttonDown']),_0x185f6f['drawImage'](this['images']['panel']['data'],this['pos']['x'],this['pos']['y']);
switch(this['buttonType']){
case'Consumable':case'Tower':this['info']['x']=this['pos']['x']+this['size']['x']-this['info']['width'],this['info']['y']=this['pos']['y'];
var _0x1c41e2=this['info']['x']+(this['info']['width']-1.25*this['info']['img']['width'])/0x2,_0x2cdacd=this['info']['y']+(this['info']['height']-1.25*this['info']['img']['height'])/0x2;
_0x185f6f['translate'](_0x1c41e2,_0x2cdacd),_0x185f6f['scale'](1.25,1.25),_0x185f6f['drawImage'](this['info']['img']['data'],0x0,0x0),_0x185f6f['scale'](0.8,0.8),_0x185f6f['translate'](-_0x1c41e2,-_0x2cdacd),_0x185f6f['fillStyle']='#bf8253',_0x185f6f['textAlign']='right',_0x1c41e2=0x22,_0x185f6f['font']=_0x1c41e2+'px\x20lucky',_0x185f6f['fillText'](this['effect']?this['effect']:ig['GameConfig']['tower'][this['towerType']]['stats']['name'],this['pos']['x']+this['size']['x']-this['info']['width']-0x5,this['pos']['y']+1.5*_0x1c41e2);
if(this['state']){
_0x1c41e2='Cost',this['timer']&&0x0<this['timer']['cd']&&(_0x1c41e2='Cooldown');
switch(_0x1c41e2){
case'Cooldown':_0x1c41e2={
'front':'white','back':'black'
},_0x2cdacd=[_0x1c41e2,this['timer']['cd']['toFixed'](0x0),'\x20',_STRINGS['Game']['Timer']];
break;
default:_0x1c41e2=ig['game']['playerData']['currency']['gold']>=this['towerCost']?{
'front':'white','back':'black'
}:{
'front':'#c05353','back':'black'
},_0x2cdacd=[_0x1c41e2,{
'image':this['images']['cost'],'scale':{
'x':this['images']['cost']['width'],'y':this['images']['cost']['height']
}
},String(this['towerCost'])];

}_0x185f6f['textAlign']='center',_0x185f6f['font']='42px\x20lucky',_0x185f6f['translate'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2),ig['ModText']['drawTextAndImage'](_0x2cdacd,0x0,this['size']['y']/0x2-0x3c,{
'alignParagraph':'center'
}),this['towerType']?(_0x185f6f['scale'](0.8,0.8),_0x1c41e2=ig['GameConfig']['tower'][this['towerType']]['tier'][0x0],_0x1c41e2['base']['draw'](-_0x1c41e2['base']['width']/0x2,-_0x1c41e2['base']['width']/0x2-0x14),_0x185f6f['rotate'](0xb4*Math['PI']/0xb4),_0x1c41e2['head']['draw'](-_0x1c41e2['head']['height']/0x2,-_0x1c41e2['head']['height']/0x2+0x14)):(_0x185f6f['scale'](0x2,0x2),_0x1c41e2=ig['GameConfig']['consumable'][this['consumable']],_0x1c41e2['draw'](-_0x1c41e2['width']/0x2,-0x5-_0x1c41e2['height']/0x2));

}else _0x185f6f['fillStyle']='#2c5ec4',_0x185f6f['textAlign']='center',_0x185f6f['font']='35px\x20lucky',_0x185f6f['translate'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x3),ig['ModText']['drawTextAndImage'](this['description']?this['description']:ig['GameConfig']['tower'][this['towerType']]['stats']['description'],0x0,0x0,{
'alignParagraph':'center'
});
_0x185f6f['restore']();
break;
case'Upgrade':_0x185f6f['textAlign']='center',_0x185f6f['fillStyle']='#bf8253',_0x1c41e2=0x28,_0x185f6f['font']=_0x1c41e2+'px\x20lucky',ig['ModText']['drawTextAndImage']([String(_STRINGS['Game']['Tower']['Upgrade']+'\x20'),{
'image':this['images']['upgrade'],'scale':{
'x':this['images']['upgrade']['width'],'y':this['images']['upgrade']['height']
}
}],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+_0x1c41e2,{
'alignParagraph':'center'
}),_0x2cdacd=ig['GameConfig']['computeUpgrade'](this['control']['tower']),_0x1c41e2=ig['game']['playerData']['currency']['gold']>=_0x2cdacd?{
'front':'white','back':'black'
}:{
'front':'#c05353','back':'black'
},_0x185f6f['textAlign']='center',_0x185f6f['font']='42px\x20lucky',_0x185f6f['translate'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2),ig['ModText']['drawTextAndImage']([_0x1c41e2,{
'image':this['images']['cost'],'scale':{
'x':this['images']['cost']['width'],'y':this['images']['cost']['height']
}
},String(_0x2cdacd)],0x0,this['size']['y']/0x2-0x3c,{
'alignParagraph':'center'
});
var _0x1c41e2='',_0x2cdacd=String(this['control']['tower']['stats']['attack']['damage']['toFixed'](0x2)),_0x5d7dfd='',_0x192c3e=String((ig['system']['fps']/this['control']['tower']['stats']['attack']['speed'])['toFixed'](0x2)),_0x507572='',_0x1bdc1b=String(this['control']['tower']['stats']['range']['max']);
(ig['system']['fps']/this['control']['tower']['stats']['ammo']['reload'])['toFixed'](0x2);
var _0x3d3e66=Math['floor'](this['control']['tower']['stats']['info']['level']/ ig['GameConfig']['tower'][this['control']['tower']['towerType']]['levelsPerTier'])-0x1,_0x20efb8=ig['GameConfig']['tower'][this['control']['tower']['towerType']]['tier']['length'],_0x3d3e66=ig['GameConfig']['tower'][this['control']['tower']['towerType']]['tier'][_0x3d3e66>_0x20efb8-0x1?_0x20efb8-0x1:_0x3d3e66];
_0x3d3e66['upgrade']['range']&&_0x3d3e66['upgrade']['range']['max']&&(_0x507572=String('\x20+\x20'+_0x3d3e66['upgrade']['range']['max'])),_0x3d3e66['upgrade']['attack']&&(_0x3d3e66['upgrade']['attack']['damage']&&(_0x1c41e2=String('\x20+\x20'+_0x3d3e66['upgrade']['attack']['damage'])),_0x3d3e66['upgrade']['attack']['speed']&&(_0x20efb8=this['control']['tower']['stats']['attack']['speed'],_0x20efb8=ig['system']['fps']/(_0x20efb8-_0x20efb8/0x64*_0x3d3e66['upgrade']['attack']['speed'])-ig['system']['fps']/_0x20efb8,_0x5d7dfd=_0x20efb8==Number['POSITIVE_INFINITY']||_0x20efb8==Number['NEGATIVE_INFINITY']?'':'\x20+\x20'+String(_0x20efb8['toFixed'](0x2)))),_0x3d3e66['upgrade']['ammo']&&_0x3d3e66['upgrade']['ammo']['reload']&&(_0x20efb8=this['control']['tower']['stats']['ammo']['reload'],_0x20efb8=ig['system']['fps']/(_0x20efb8-_0x20efb8/0x64*_0x3d3e66['upgrade']['ammo']['reload'])-ig['system']['fps']/_0x20efb8,_0x20efb8==Number['POSITIVE_INFINITY']||_0x20efb8==Number['NEGATIVE_INFINITY']||_0x20efb8['toFixed'](0x2)),_0x3d3e66={
'front':'#c2fef8','back':'black'
},_0x20efb8={
'front':'#b9fecf','back':'black'
},_0x185f6f['font']='37px\x20lucky',_0x185f6f['fillStyle']='white',_0x185f6f['textAlign']='left';
var _0x1ec5e3=[];
_0x1ec5e3['push']({
'image':this['images']['upgrade_atk'],'scale':{
'x':0x1*this['images']['upgrade_atk']['width'],'y':0x1*this['images']['upgrade_atk']['height']
}
},'\x20\x20',_0x3d3e66,_0x2cdacd,_0x20efb8,_0x1c41e2,'\x0a',{
'image':this['images']['upgrade_spd'],'scale':{
'x':0x1*this['images']['upgrade_spd']['width'],'y':0x1*this['images']['upgrade_spd']['height']
}
},'\x20\x20',_0x3d3e66,_0x192c3e,_0x20efb8,_0x5d7dfd,'\x0a',{
'image':this['images']['upgrade_rng'],'scale':{
'x':0x1*this['images']['upgrade_rng']['width'],'y':0x1*this['images']['upgrade_rng']['height']
}
},'\x20\x20',_0x3d3e66,_0x1bdc1b,_0x20efb8,_0x507572),ig['ModText']['drawTextAndImage'](_0x1ec5e3,-0x76,-0x46,{
'alignParagraph':'left','spacing':0x14,'outlineWidth':0.15
});
break;
case'Sell':_0x185f6f['textAlign']='center',_0x185f6f['fillStyle']='#bf8253',_0x1c41e2=0x28,_0x185f6f['font']=_0x1c41e2+'px\x20lucky',_0x185f6f['fillText'](String(_STRINGS['Game']['Tower']['Sell']),this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+1.5*_0x1c41e2),_0x185f6f['fillStyle']='black',_0x185f6f['font']='42px\x20lucky',_0x185f6f['translate'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2),_0x1c41e2={
'front':'white','back':'black'
},ig['ModText']['drawTextAndImage']([_0x1c41e2,{
'image':this['images']['cost'],'scale':{
'x':this['images']['cost']['width'],'y':this['images']['cost']['height']
}
},String(ig['GameConfig']['computeSelling'](this['control']['tower']))],0x0,this['size']['y']/0x2-0x3c,{
'alignParagraph':'center'
}),_0x185f6f['scale'](1.5,1.5),this['images']['sell']['draw'](-this['images']['sell']['width']/0x2,-0x5-this['images']['sell']['width']/0x2);
break;
case'Priority':_0x185f6f['textAlign']='center',_0x185f6f['fillStyle']='#bf8253',_0x1c41e2=0x28,_0x185f6f['font']=_0x1c41e2+'px\x20lucky',_0x185f6f['fillText'](String(_STRINGS['Game']['Tower']['Priority']),this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+1.5*_0x1c41e2),_0x2cdacd=[];
switch(this['control']['tower']['targetingSystem']['process']){
case'nearest':_0x2cdacd['push'](_STRINGS['Game']['Tower']['TargetingSystem']['nearest']['info1'],'\x0a',_STRINGS['Game']['Tower']['TargetingSystem']['nearest']['info2'],'\x0a',_STRINGS['Game']['Tower']['TargetingSystem']['nearest']['info3']);
break;
case'farthest':_0x2cdacd['push'](_STRINGS['Game']['Tower']['TargetingSystem']['farthest']['info1'],'\x0a',_STRINGS['Game']['Tower']['TargetingSystem']['farthest']['info2'],'\x0a',_STRINGS['Game']['Tower']['TargetingSystem']['farthest']['info3']);
break;
case'youngest':_0x2cdacd['push'](_STRINGS['Game']['Tower']['TargetingSystem']['youngest']['info1'],'\x0a',_STRINGS['Game']['Tower']['TargetingSystem']['youngest']['info2'],'\x0a',_STRINGS['Game']['Tower']['TargetingSystem']['youngest']['info3']);
break;
case'oldest':_0x2cdacd['push'](_STRINGS['Game']['Tower']['TargetingSystem']['oldest']['info1'],'\x0a',_STRINGS['Game']['Tower']['TargetingSystem']['oldest']['info2'],'\x0a',_STRINGS['Game']['Tower']['TargetingSystem']['oldest']['info3']);
break;
default:_0x2cdacd['push'](_STRINGS['Game']['Tower']['TargetingSystem']['unknown']['info1'],'\x0a',_STRINGS['Game']['Tower']['TargetingSystem']['unknown']['info2'],'\x0a',_STRINGS['Game']['Tower']['TargetingSystem']['unknown']['info3']);

}_0x185f6f['translate'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2),_0x185f6f['fillStyle']='#2c5ec4',_0x1c41e2=0x28,_0x185f6f['font']=_0x1c41e2+'px\x20lucky',ig['ModText']['drawTextAndImage'](_0x2cdacd,0x0,-_0x1c41e2,{
'alignParagraph':'center'
});

}_0x185f6f['restore']();

},'clicked':function(){
if(!ig['game']['checkPauseGame']){
this['isClicked']=!0x0,this['isUsable']=!0x1;
var _0x157343=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
_0x157343&&('Tower'==this['buttonType']||'Consumable'==this['buttonType'])?_0x157343['pos']['x']>=this['info']['x']&&_0x157343['pos']['x']<=this['info']['x']+this['info']['width']&&_0x157343['pos']['y']>=this['info']['y']&&_0x157343['pos']['y']<=this['info']['y']+this['info']['height']?(this['state']=!this['state'],ig['soundHandler']['sfxPlayer']['play']('flip')):this['buttonClicked']():this['buttonClicked']();

}
},'released':function(){
this['isClicked']&&(this['isClicked']=!0x1,this['isUsable']&&this['buttonEffect'](),this['buttonDown']=0x0,this['isUsable']=!0x1);

},'update':function(){
this['parent'](),this['control']['tower']&&'Consumable'==this['buttonType']&&this['control']['tower']['options'][this['effect']]&&(this['timer']=this['control']['tower']['options'][this['effect']]['timer']);

},'buttonClicked':function(){
if(ig['game']['tutorial']){
if(this!=ig['game']['getEntitiesByType'](EntityPopupOptionButton)[0x0])return;
ig['game']['trigger']=!0x1;

}switch(this['buttonType']){
case'Consumable':0x0<this['timer']['cd']?(console['log']('Option\x20is\x20still\x20on\x20cooldown'),this['buttonError']()):ig['game']['playerData']['currency']['gold']<this['towerCost']?(console['log']('Not\x20enough\x20money'),this['buttonError']()):(ig['game']['playerData']['currency']['gold']-=this['towerCost'],this['timer']['cd']=this['timer']['max'],this['buttonAnim']());
break;
case'Tower':ig['game']['playerData']['currency']['gold']>=this['towerCost']?this['buttonAnim']():(console['log']('Not\x20enough\x20money'),this['buttonError']());
break;
case'Upgrade':var _0x2901a2=ig['GameConfig']['computeUpgrade'](this['control']['tower']);
ig['game']['playerData']['currency']['gold']>=_0x2901a2?this['buttonAnim']():(console['log']('Not\x20enough\x20money'),this['buttonError']());
break;
case'Sell':this['buttonAnim']();
break;
case'Priority':this['buttonAnim']();
break;
default:console['log']('No\x20trigger\x20after\x20click\x20check');

}
},'buttonEffect':function(){
switch(this['buttonType']){
case'Tower':ig['game']['playerData']['currency']['gold']-=this['towerCost'];
var _0xdec41c=ig['game']['spawnEntity'](EntityTower,0x0,0x0,{
'control':this['control'],'towerType':this['towerType'],'towerCost':this['towerCost'],'area':this['control']['area']
}),_0x143697=this['control']['tower'];
_0xdec41c['setAnchoredPosition'](_0x143697['anchoredPositionX'],_0x143697['anchoredPositionY'],'center-middle'),this['removal']&&(console['log']('Tower\x20changed'),this['removal']['kill']());
for(var _0x35d5bd=ig['GameConfig']['tower'][this['towerType']]['upgradePath'],_0x143697=0x0;
_0x143697<_0x35d5bd['length'];
_0x143697++){
var _0xa412b9=_0x35d5bd[_0x143697];
'Consumable'==_0xa412b9['option']&&(_0xdec41c['options'][String(_0xa412b9['effect'])]={
'timer':{
'max':_0xa412b9['timer'],'cd':0x0
},'adLock':!0x1
});

}this['control']['kill'](),ig['soundHandler']['sfxPlayer']['play']('construct');
break;
case'Upgrade':_0x143697=ig['GameConfig']['computeUpgrade'](this['control']['tower']),ig['game']['playerData']['currency']['gold']-=_0x143697,_0x143697=ig['GameConfig']['tower'][this['control']['tower']['towerType']],_0xa412b9=Math['floor'](this['control']['tower']['stats']['info']['level']/ ig['GameConfig']['tower'][this['control']['tower']['towerType']]['levelsPerTier'])-0x1,_0xdec41c=ig['GameConfig']['tower'][this['control']['tower']['towerType']]['tier']['length'],_0x35d5bd=_0xa412b9>_0xdec41c-0x1?_0xdec41c-0x1:_0xa412b9,_0xa412b9=_0x143697['tier'][_0x35d5bd],_0xa412b9['upgrade']['range']&&(0x0<_0xa412b9['upgrade']['range']['max']&&(this['control']['tower']['stats']['range']['max']+=_0xa412b9['upgrade']['range']['max']),0x0<_0xa412b9['upgrade']['range']['min']&&(this['control']['tower']['stats']['range']['min']+=_0xa412b9['upgrade']['range']['min']));
if(_0xa412b9['upgrade']['attack']&&(0x0<_0xa412b9['upgrade']['attack']['damage']&&(this['control']['tower']['stats']['attack']['damage']+=_0xa412b9['upgrade']['attack']['damage']),0x0<_0xa412b9['upgrade']['attack']['speed'])){
var _0x4da355=this['control']['tower']['stats']['attack']['speed']/0x64*_0xa412b9['upgrade']['attack']['speed'];
0x0<this['control']['tower']['stats']['attack']['speed']-_0x4da355&&(this['control']['tower']['stats']['attack']['speed']-=_0x4da355);

}_0xa412b9['upgrade']['ammo']&&(0x0<_0xa412b9['upgrade']['ammo']['capacity']&&(this['control']['tower']['stats']['ammo']['capacity']+=_0xa412b9['upgrade']['ammo']['capacity']),0x0<_0xa412b9['upgrade']['ammo']['speed']&&(_0x4da355=this['control']['tower']['stats']['ammo']['reload']/0x64*_0xa412b9['upgrade']['ammo']['reload'],0x0<this['control']['tower']['stats']['ammo']['speed']-_0x4da355&&(this['control']['tower']['stats']['ammo']['speed']-=reload))),this['control']['tower']['stats']['info']['level']++,_0xdec41c=_0x35d5bd+0x1>_0xdec41c-0x1?_0xdec41c-0x1:_0x35d5bd+0x1,this['control']['tower']['head']=_0x143697['tier'][_0xdec41c]['head'],this['control']['tower']['base']=_0x143697['tier'][_0xdec41c]['base'],this['control']['tower']['upgradeAnim'](),ig['soundHandler']['sfxPlayer']['play']('upgrade');
break;
case'Sell':ig['soundHandler']['sfxPlayer']['play']('sold'),_0x143697=ig['GameConfig']['computeSelling'](this['control']['tower']),ig['game']['playerData']['currency']['gold']+=_0x143697,ig['game']['spawnEntity'](EntityDrops,this['control']['tower']['pos']['x'],this['control']['tower']['pos']['y'],{
'zIndex':this['zIndex']+0x1,'size':this['control']['tower']['size'],'value':{
'amount':_0x143697,'image':ig['game']['GameController']['drawValues']['currency']
}
}),this['control']['kill'](),this['control']['tower']['kill']();
break;
case'Consumable':ig['GameConfig']['towerConsumables'](this['control']['tower'],this['effect']),this['control']['kill'](),ig['soundHandler']['sfxPlayer']['play']('consumables');
break;
case'Priority':_0xdec41c=0x0,_0x35d5bd=ig['GameConfig']['targetingSystemProcesses'];
for(_0x143697=0x0;
_0x143697<_0x35d5bd['length'];
_0x143697++)if(_0x35d5bd[_0x143697]==this['control']['tower']['targetingSystem']['process']){
_0xdec41c=_0x143697+0x1;
break;

}_0xdec41c>=_0x35d5bd['length']&&(_0xdec41c=0x0),this['control']['tower']['targetingSystem']['process']=String(_0x35d5bd[_0xdec41c]);
break;
default:console['log']('No\x20implemented\x20function');

}
},'buttonAnim':function(){
this['isUsable']=!0x0,this['buttonDown']=0xa;

},'buttonError':function(){
this['shake']['amount']=0.3,ig['soundHandler']['sfxPlayer']['play']('error');

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.game-marble-path-main')['requires']('game.entities.gameplay.game-marble','game.entities.gameplay.game-tower','game.entities.gameplay.game-tower-popup','impact.entity')['defines'](function(){
EntityGameMarblePathMain=ig['Entity']['extend']({
'zIndex':0x64,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'marbleArray':[],'lineArray':[],'lineConfig':[],'lengthArray':[],'killCount':0x0,'isEndMarble':!0x1,'pathImage':null,'isCapture':!0x1,'isStartBoost':!0x0,'boostSpeed':0.018,'init':function(_0x4fc014,_0x326e75,_0x130128){
this['parent'](_0x4fc014,_0x326e75,_0x130128),this['pos']=new Vector2(0x0,0x0),this['isLevelEditor']=!0x1,this['button_Toggle']=[],this['button_Test']=[],this['buttonSpacing']=0x10,this['gridSnap']=0x5,ig['game']['optimizer']=0x0,this['isAdjusting']=!0x1,this['isSpawnMarble']=!0x0,this['isGameOver']=!0x1,this['towerAvailable']=['Basic'],ig['game']['playerData']={
'controller':this,'health':{
'max':0xa,'current':0xa
},'currency':{
'gold':0x64
}
},this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0],this['currentLayout']=ig['game']['director']['currentLevel']-0x3,ig['game']['cameraControl']=ig['game']['spawnEntity'](EntityCameraControl,0x0,0x0,{
'updateCheck':function(){
return ig['game']['checkPauseGame']||!ig['game']['allow']['camera']&&ig['game']['tutorial']?!0x0:!0x1;

}
}),0x0<=this['currentLayout']?(_0x4fc014=this['control']['levelLayout']['background'][this['currentLayout']],ig['game']['cameraControl']['boundary']={
'active':!0x0,'x1':_0x4fc014['width']/0x4,'x2':_0x4fc014['width']/0x4,'y1':_0x4fc014['height']/0x4,'y2':_0x4fc014['height']/0x4
}):ig['game']['cameraControl']['boundary']['active']=!0x1,this['initCurve'](),ig['SizeHandler']['inject']({
'reorient':function(){
this['parent']();

}
});

},'isTestReady':!0x0,'spawnFakeMarble':function(_0x35731d,_0x4d9ff8){
this['spawnMarble'](_0x35731d,_0x4d9ff8),this['isTestReady']=!0x1;

},'spawnMarble':function(_0x2be5d9,_0x346ab6){
this['isSpawnMarble']=!0x0,this['lineArray']=[],this['lineConfig']=[],this['isEndMarble']=!0x1,this['killCount']=0x0,this['isStartBoost']=!0x1,this['lineArray']['push']([]),this['lineConfig']['push']({
'num':0x0,'t':0x0,'isStop':!0x1,'isEffect':!0x1
});
for(var _0x139fdc=0x0;
0x1>_0x139fdc;
_0x139fdc++)this['lineArray'][0x0]['push'](ig['game']['spawnEntity'](EntityGameMarble,0x2*-ig['system']['width'],0x2*-ig['system']['width'],{
'control':this,'line':0x0,'num':_0x139fdc,'isProjectile':!0x1,'enemyType':_0x346ab6,'path':_0x2be5d9
}));

},'colorGenerator':function(_0x6fc5c1){
switch(this['level']){
case 0x1:case 0x2:case 0x3:case 0x4:this['setColor']=['red','blue','green'];
break;
case 0x5:case 0x6:case 0x7:case 0x8:this['setColor']=['red','blue','green','purple'];
break;
case 0x9:case 0xa:case 0xb:case 0xc:this['setColor']=['red','blue','green','purple','yellow'];
break;
case 0xd:case 0xe:case 0xf:case 0x10:this['setColor']=['red','blue','green','purple','yellow'];
break;
default:this['setColor']=['red','blue','green','purple','yellow'];

}for(var _0x1a1a71=[],_0x490f73=0x0;
_0x490f73<_0x6fc5c1;
_0x490f73++){
var _0x3557ec=this['setColor']['length'],_0x3557ec=Math['floor'](Math['random']()*_0x3557ec)+0x0;
0x1<_0x490f73?this['setColor'][_0x3557ec]==_0x1a1a71[_0x490f73-0x1]&&this['setColor'][_0x3557ec]==_0x1a1a71[_0x490f73-0x2]?_0x490f73--:_0x1a1a71['push'](this['setColor'][_0x3557ec]):_0x1a1a71['push'](this['setColor'][_0x3557ec]);

}return getColorArray2='green\x20green\x20red\x20blue\x20red\x20blue\x20yellow\x20red\x20blue\x20green\x20green\x20yellow\x20red\x20green\x20blue'['split']('\x20'),getColorArray3='red\x20blue\x20blue\x20blue\x20red\x20blue\x20blue\x20blue\x20blue\x20red\x20blue\x20blue\x20blue\x20red\x20blue\x20blue\x20blue\x20red\x20blue\x20blue\x20blue'['split']('\x20'),_0x1a1a71;

},'update':function(){
this['parent'](),ig['game']['optimizer']=0x1e*ig['system']['tick'],ig['game']['cameraControl']['fnc_inputs']();

},'draw':function(){
this['parent']();
var _0x5c4aa6=ig['system']['context'];
_0x5c4aa6['save'](),_0x5c4aa6['fillStyle']='#376f0e',_0x5c4aa6['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x5c4aa6['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']);
var _0x2e9ad0=this['control']['levelLayout']['background'][this['currentLayout']]?this['control']['levelLayout']['background'][this['currentLayout']]:this['control']['levelLayoutDefault']['background'];
_0x5c4aa6['drawImage'](_0x2e9ad0['data'],ig['system']['width']/0x2-_0x2e9ad0['width']/0x2,ig['system']['height']/0x2-_0x2e9ad0['height']/0x2),_0x5c4aa6['restore']();
if(this['isLevelEditor']){
_0x5c4aa6['save'](),_0x5c4aa6['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']),this['drawQuadPath']();
if(0x0<this['circleAdjustArray']['length'])for(_0x2e9ad0=0x0;
_0x2e9ad0<this['circleAdjustArray']['length'];
_0x2e9ad0++){
for(var _0x2030b6=0x0;
_0x2030b6<this['circleAdjustArray'][_0x2e9ad0]['length'];
_0x2030b6++)this['circleAdjustArray'][_0x2e9ad0][_0x2030b6]['isVisible']&&(0x0==_0x2030b6?(_0x5c4aa6['beginPath'](),_0x5c4aa6['lineWidth']=0x5,_0x5c4aa6['strokeStyle']='green',_0x5c4aa6['moveTo'](this['circleAdjustArray'][_0x2e9ad0][_0x2030b6]['pos']['x']+this['circleAdjustArray'][_0x2e9ad0][_0x2030b6]['size']['x']/0x2,this['circleAdjustArray'][_0x2e9ad0][_0x2030b6]['pos']['y']+this['circleAdjustArray'][_0x2e9ad0][_0x2030b6]['size']['y']/0x2)):_0x5c4aa6['lineTo'](this['circleAdjustArray'][_0x2e9ad0][_0x2030b6]['pos']['x']+this['circleAdjustArray'][_0x2e9ad0][_0x2030b6]['size']['x']/0x2,this['circleAdjustArray'][_0x2e9ad0][_0x2030b6]['pos']['y']+this['circleAdjustArray'][_0x2e9ad0][_0x2030b6]['size']['y']/0x2));
_0x5c4aa6['stroke']();

}_0x5c4aa6['restore']();

}
},'bezier':function(_0x20d9a7,_0x5cf9d3,_0x2b67ad,_0x2ebcc0){
return[_0x20d9a7,_0x5cf9d3,_0x2b67ad,_0x2ebcc0];

},'getArcLengthReturn':function(_0xc4eb0d){
this['len']=0x64,this['arcLengths']=Array(this['len']+0x1),this['arcLengths'][0x0]=0x0;
for(var _0x3c8717=this['getX'](0x0,_0xc4eb0d),_0x3e4b48=this['getY'](0x0,_0xc4eb0d),_0x18a3d8=0x0,_0xae45cc=0x1;
_0xae45cc<=this['len'];
_0xae45cc+=0x1){
var _0x277a39=this['getX'](0.01*_0xae45cc,_0xc4eb0d),_0x3e28e4=this['getY'](0.01*_0xae45cc,_0xc4eb0d),_0x3c8717=_0x3c8717-_0x277a39,_0x3e4b48=_0x3e4b48-_0x3e28e4,_0x18a3d8=_0x18a3d8+Math['sqrt'](_0x3c8717*_0x3c8717+_0x3e4b48*_0x3e4b48);
this['arcLengths'][_0xae45cc]=_0x18a3d8,_0x3c8717=_0x277a39,_0x3e4b48=_0x3e28e4;

}return _0x18a3d8;

},'glZakky':function(_0xeeabc2){
var _0x829a4a,_0x6bac59=this['getX'](0x0,_0xeeabc2),_0x3500dd=this['getY'](0x0,_0xeeabc2);
_0x829a4a=0x0;
for(var _0x312ab3=0x1;
0x64>=_0x312ab3;
_0x312ab3+=0x1){
var _0x419033=this['getX'](0.01*_0x312ab3,_0xeeabc2),_0x1ada84=this['getY'](0.01*_0x312ab3,_0xeeabc2),_0x6bac59=_0x6bac59-_0x419033,_0x3500dd=_0x3500dd-_0x1ada84;
_0x829a4a+=Math['sqrt'](_0x6bac59*_0x6bac59+_0x3500dd*_0x3500dd),_0x6bac59=_0x419033,_0x3500dd=_0x1ada84;

}return _0x829a4a;

},'getArcLength':function(_0x161d0b){
this['len']=0x64,this['arcLengths']=Array(this['len']+0x1),this['arcLengths'][0x0]=0x0;
for(var _0x17d1fb=this['getX'](0x0,_0x161d0b),_0x1c79f8=this['getY'](0x0,_0x161d0b),_0x586284=0x0,_0x1d4dd2=0x1;
_0x1d4dd2<=this['len'];
_0x1d4dd2+=0x1){
var _0x5239c1=this['getX'](0.01*_0x1d4dd2,_0x161d0b),_0x49038a=this['getY'](0.01*_0x1d4dd2,_0x161d0b),_0x17d1fb=_0x17d1fb-_0x5239c1,_0x1c79f8=_0x1c79f8-_0x49038a,_0x586284=_0x586284+Math['sqrt'](_0x17d1fb*_0x17d1fb+_0x1c79f8*_0x1c79f8);
this['arcLengths'][_0x1d4dd2]=_0x586284,_0x17d1fb=_0x5239c1,_0x1c79f8=_0x49038a;

}
},'initCurve':function(){
this['pointArray']=[];

},'map':function(_0x3f4156){
_0x3f4156*=this['arcLengths'][this['len']];
for(var _0x500073=0x0,_0x6ed369=this['len'],_0x4dde7b=0x0;
_0x500073<_0x6ed369;
)_0x4dde7b=_0x500073+((_0x6ed369-_0x500073)/0x2|0x0),this['arcLengths'][_0x4dde7b]<_0x3f4156?_0x500073=_0x4dde7b+0x1:_0x6ed369=_0x4dde7b;
return this['arcLengths'][_0x4dde7b]>_0x3f4156&&_0x4dde7b--,_0x500073=this['arcLengths'][_0x4dde7b],_0x500073===_0x3f4156?_0x4dde7b/this['len']:(_0x4dde7b+(_0x3f4156-_0x500073)/(this['arcLengths'][_0x4dde7b+0x1]-_0x500073))/this['len'];

},'getMx':function(_0x151821,_0x59e039){
return this['getX'](this['map'](_0x151821),_0x59e039);

},'getMy':function(_0x5a22f2,_0xc8eece){
return this['getY'](this['map'](_0x5a22f2),_0xc8eece);

},'getX':function(_0xb851bf,_0x1af785){
return(0x1-_0xb851bf)*(0x1-_0xb851bf)*(0x1-_0xb851bf)*_0x1af785[0x0]['x']+0x3*((0x1-_0xb851bf)*(0x1-_0xb851bf))*_0xb851bf*_0x1af785[0x1]['x']+0x3*(0x1-_0xb851bf)*(_0xb851bf*_0xb851bf)*_0x1af785[0x2]['x']+_0xb851bf*_0xb851bf*_0xb851bf*_0x1af785[0x3]['x'];

},'getY':function(_0x30384c,_0x111064){
return(0x1-_0x30384c)*(0x1-_0x30384c)*(0x1-_0x30384c)*_0x111064[0x0]['y']+0x3*((0x1-_0x30384c)*(0x1-_0x30384c))*_0x30384c*_0x111064[0x1]['y']+0x3*(0x1-_0x30384c)*(_0x30384c*_0x30384c)*_0x111064[0x2]['y']+_0x30384c*_0x30384c*_0x30384c*_0x111064[0x3]['y'];

},'firstClear':!0x1,'drawGradient':function(_0x54c3c7){
var _0x9ddbfd=ig['game']['hidCtx'];
_0x9ddbfd['restore'](),this['firstClear']||(this['firstClear']=!0x0);
var _0x558a13={
'x':_0x54c3c7[0x0]['x'],'y':_0x54c3c7[0x0]['y']
},_0x13fe58={
'x':_0x54c3c7[0x1]['x'],'y':_0x54c3c7[0x1]['y']
},_0x179418={
'x':_0x54c3c7[0x2]['x'],'y':_0x54c3c7[0x2]['y']
},_0x3ab31a={
'x':_0x54c3c7[0x3]['x'],'y':_0x54c3c7[0x3]['y']
};
_0x54c3c7=[];
for(var _0x508fe7=Math['PI'],_0xb0a39e=0x0;
0xa>=_0xb0a39e;
_0xb0a39e+=0.25){
var _0x53a634=_0xb0a39e/0xa,_0x5effcc=this['getCubicBezierXYatT'](_0x558a13,_0x13fe58,_0x179418,_0x3ab31a,_0x53a634),_0x1af5d9=this['bezierTangent'](_0x558a13['x'],_0x13fe58['x'],_0x179418['x'],_0x3ab31a['x'],_0x53a634),_0x53a634=this['bezierTangent'](_0x558a13['y'],_0x13fe58['y'],_0x179418['y'],_0x3ab31a['y'],_0x53a634),_0x1af5d9=Math['atan2'](_0x53a634,_0x1af5d9)-_0x508fe7/0x2;
_0x54c3c7['push']({
'x':_0x5effcc['x'],'y':_0x5effcc['y'],'angle':_0x1af5d9
});

}_0x9ddbfd['lineWidth']=0xa;
for(_0x558a13=0x0;
_0x558a13<_0x54c3c7['length'];
_0x558a13++)_0x13fe58=_0x54c3c7[_0x558a13]['x']+0x16*Math['cos'](_0x54c3c7[_0x558a13]['angle']),_0x179418=_0x54c3c7[_0x558a13]['y']+0x16*Math['sin'](_0x54c3c7[_0x558a13]['angle']),_0x3ab31a=_0x54c3c7[_0x558a13]['x']+0x16*Math['cos'](_0x54c3c7[_0x558a13]['angle']-_0x508fe7),_0xb0a39e=_0x54c3c7[_0x558a13]['y']+0x16*Math['sin'](_0x54c3c7[_0x558a13]['angle']-_0x508fe7),_0x5effcc=_0x9ddbfd['createLinearGradient'](_0x13fe58,_0x179418,_0x3ab31a,_0xb0a39e),_0x5effcc['addColorStop'](0x0,'#3f3010'),_0x5effcc['addColorStop'](0.2,'#4e3c16'),_0x5effcc['addColorStop'](0.8,'#4e3c16'),_0x5effcc['addColorStop'](0x1,'#4e3c16'),_0x9ddbfd['strokeStyle']=_0x5effcc,_0x9ddbfd['beginPath'](),_0x9ddbfd['moveTo'](_0x13fe58,_0x179418),_0x9ddbfd['lineTo'](_0x3ab31a,_0xb0a39e),_0x9ddbfd['stroke']();
_0x13fe58=_0x54c3c7[0x0]['x']+0x16*Math['cos'](_0x54c3c7[0x0]['angle']),_0x179418=_0x54c3c7[0x0]['y']+0x16*Math['sin'](_0x54c3c7[0x0]['angle']),_0x9ddbfd['strokeStyle']='#3f3010',_0x9ddbfd['lineWidth']=1.5,_0x9ddbfd['beginPath'](),_0x9ddbfd['moveTo'](_0x13fe58,_0x179418);
for(_0x558a13=0x1;
_0x558a13<_0x54c3c7['length'];
_0x558a13++)_0x13fe58=_0x54c3c7[_0x558a13]['x']+0x16*Math['cos'](_0x54c3c7[_0x558a13]['angle']),_0x179418=_0x54c3c7[_0x558a13]['y']+0x16*Math['sin'](_0x54c3c7[_0x558a13]['angle']),_0x9ddbfd['lineTo'](_0x13fe58,_0x179418);
_0x9ddbfd['stroke'](),_0x3ab31a=_0x54c3c7[0x0]['x']+0x16*Math['cos'](_0x54c3c7[0x0]['angle']+_0x508fe7),_0xb0a39e=_0x54c3c7[0x0]['y']+0x16*Math['sin'](_0x54c3c7[0x0]['angle']+_0x508fe7),_0x9ddbfd['strokeStyle']='#3f3010',_0x9ddbfd['lineWidth']=1.5,_0x9ddbfd['beginPath'](),_0x9ddbfd['moveTo'](_0x3ab31a,_0xb0a39e);
for(_0x558a13=0x0;
_0x558a13<_0x54c3c7['length'];
_0x558a13++)_0x3ab31a=_0x54c3c7[_0x558a13]['x']+0x16*Math['cos'](_0x54c3c7[_0x558a13]['angle']+_0x508fe7),_0xb0a39e=_0x54c3c7[_0x558a13]['y']+0x16*Math['sin'](_0x54c3c7[_0x558a13]['angle']+_0x508fe7),_0x9ddbfd['lineTo'](_0x3ab31a,_0xb0a39e);
_0x9ddbfd['stroke'](),_0x9ddbfd['restore']();

},'drawGradient2':function(_0x148d70){
var _0x4a31f5=ig['system']['context'],_0x4fe3ae={
'x':_0x148d70[0x0]['x'],'y':_0x148d70[0x0]['y']
},_0x3af236={
'x':_0x148d70[0x1]['x'],'y':_0x148d70[0x1]['y']
},_0x330eb5={
'x':_0x148d70[0x2]['x'],'y':_0x148d70[0x2]['y']
},_0x55cb73={
'x':_0x148d70[0x3]['x'],'y':_0x148d70[0x3]['y']
};
_0x148d70=[];
for(var _0x53052c=Math['PI'],_0x3f4494=0x0;
0xa>=_0x3f4494;
_0x3f4494+=0.25){
var _0x598f07=_0x3f4494/0xa,_0x2cc4d5=this['getCubicBezierXYatT'](_0x4fe3ae,_0x3af236,_0x330eb5,_0x55cb73,_0x598f07),_0x48a66f=this['bezierTangent'](_0x4fe3ae['x'],_0x3af236['x'],_0x330eb5['x'],_0x55cb73['x'],_0x598f07),_0x598f07=this['bezierTangent'](_0x4fe3ae['y'],_0x3af236['y'],_0x330eb5['y'],_0x55cb73['y'],_0x598f07),_0x48a66f=Math['atan2'](_0x598f07,_0x48a66f)-_0x53052c/0x2;
_0x148d70['push']({
'x':_0x2cc4d5['x'],'y':_0x2cc4d5['y'],'angle':_0x48a66f
});

}_0x4a31f5['lineWidth']=0xa;
for(_0x4fe3ae=0x0;
_0x4fe3ae<_0x148d70['length'];
_0x4fe3ae++)_0x3af236=_0x148d70[_0x4fe3ae]['x']+0x16*Math['cos'](_0x148d70[_0x4fe3ae]['angle']),_0x330eb5=_0x148d70[_0x4fe3ae]['y']+0x16*Math['sin'](_0x148d70[_0x4fe3ae]['angle']),_0x55cb73=_0x148d70[_0x4fe3ae]['x']+0x16*Math['cos'](_0x148d70[_0x4fe3ae]['angle']-_0x53052c),_0x3f4494=_0x148d70[_0x4fe3ae]['y']+0x16*Math['sin'](_0x148d70[_0x4fe3ae]['angle']-_0x53052c),_0x2cc4d5=_0x4a31f5['createLinearGradient'](_0x3af236,_0x330eb5,_0x55cb73,_0x3f4494),_0x2cc4d5['addColorStop'](0x0,'#3f3010'),_0x2cc4d5['addColorStop'](0.2,'#4e3c16'),_0x2cc4d5['addColorStop'](0.8,'#4e3c16'),_0x2cc4d5['addColorStop'](0x1,'#4e3c16'),_0x4a31f5['strokeStyle']=_0x2cc4d5,_0x4a31f5['beginPath'](),_0x4a31f5['moveTo'](_0x3af236,_0x330eb5),_0x4a31f5['lineTo'](_0x55cb73,_0x3f4494),_0x4a31f5['stroke']();
_0x3af236=_0x148d70[0x0]['x']+0x16*Math['cos'](_0x148d70[0x0]['angle']),_0x330eb5=_0x148d70[0x0]['y']+0x16*Math['sin'](_0x148d70[0x0]['angle']),_0x4a31f5['strokeStyle']='#3f3010',_0x4a31f5['lineWidth']=1.5,_0x4a31f5['beginPath'](),_0x4a31f5['moveTo'](_0x3af236,_0x330eb5);
for(_0x4fe3ae=0x1;
_0x4fe3ae<_0x148d70['length'];
_0x4fe3ae++)_0x3af236=_0x148d70[_0x4fe3ae]['x']+0x16*Math['cos'](_0x148d70[_0x4fe3ae]['angle']),_0x330eb5=_0x148d70[_0x4fe3ae]['y']+0x16*Math['sin'](_0x148d70[_0x4fe3ae]['angle']),_0x4a31f5['lineTo'](_0x3af236,_0x330eb5);
_0x4a31f5['stroke'](),_0x55cb73=_0x148d70[0x0]['x']+0x16*Math['cos'](_0x148d70[0x0]['angle']+_0x53052c),_0x3f4494=_0x148d70[0x0]['y']+0x16*Math['sin'](_0x148d70[0x0]['angle']+_0x53052c),_0x4a31f5['strokeStyle']='#3f3010',_0x4a31f5['lineWidth']=1.5,_0x4a31f5['beginPath'](),_0x4a31f5['moveTo'](_0x55cb73,_0x3f4494);
for(_0x4fe3ae=0x0;
_0x4fe3ae<_0x148d70['length'];
_0x4fe3ae++)_0x55cb73=_0x148d70[_0x4fe3ae]['x']+0x16*Math['cos'](_0x148d70[_0x4fe3ae]['angle']+_0x53052c),_0x3f4494=_0x148d70[_0x4fe3ae]['y']+0x16*Math['sin'](_0x148d70[_0x4fe3ae]['angle']+_0x53052c),_0x4a31f5['lineTo'](_0x55cb73,_0x3f4494);
_0x4a31f5['stroke']();

},'getCubicBezierXYatT':function(_0x4e82dc,_0x1af8aa,_0x4c2ee6,_0x322f9c,_0x1ec267){
var _0x347841=this['CubicN'](_0x1ec267,_0x4e82dc['x'],_0x1af8aa['x'],_0x4c2ee6['x'],_0x322f9c['x']);
return _0x4e82dc=this['CubicN'](_0x1ec267,_0x4e82dc['y'],_0x1af8aa['y'],_0x4c2ee6['y'],_0x322f9c['y']),{
'x':_0x347841,'y':_0x4e82dc
};

},'CubicN':function(_0x52504b,_0x15c835,_0x1c8c6d,_0x1eb183,_0x4d2d88){
var _0x5a5d9a=_0x52504b*_0x52504b;
return _0x15c835+(0x3*-_0x15c835+_0x52504b*(0x3*_0x15c835-_0x15c835*_0x52504b))*_0x52504b+(0x3*_0x1c8c6d+_0x52504b*(-0x6*_0x1c8c6d+0x3*_0x1c8c6d*_0x52504b))*_0x52504b+(0x3*_0x1eb183-0x3*_0x1eb183*_0x52504b)*_0x5a5d9a+_0x4d2d88*_0x5a5d9a*_0x52504b;

},'bezierTangent':function(_0x12e2d0,_0x33ebc0,_0x31cea1,_0x54e111,_0x3d81a1){
return 0x3*_0x3d81a1*_0x3d81a1*(-_0x12e2d0+0x3*_0x33ebc0-0x3*_0x31cea1+_0x54e111)+0x6*_0x3d81a1*(_0x12e2d0-0x2*_0x33ebc0+_0x31cea1)+0x3*(-_0x12e2d0+_0x33ebc0);

},'drawQuadPath':function(){
var _0x26d80b=ig['system']['context'];
_0x26d80b['save'](),this['pathImage']=null;
for(var _0x4963ae=0x0;
_0x4963ae<this['pointArray']['length'];
_0x4963ae++)this['drawGradient2'](this['pointArray'][_0x4963ae],_0x4963ae);
if(!this['isCapture']){
this['firstClear']=!0x1,ig['game']['resetCanvas']();
for(_0x4963ae=0x0;
_0x4963ae<this['pointArray']['length'];
_0x4963ae++)this['drawGradient'](this['pointArray'][_0x4963ae],_0x4963ae);
this['pathImage']=null,this['pathImage']=new Image(),this['pathImage']['src']=ig['game']['hidEle']['toDataURL'](),this['isCapture']=!0x0;

}_0x26d80b['restore']();

},'circleAdjustArray':[],'manualAddLine':function(_0x3f01c6){
_0x3f01c6=this['bezier'](_0x3f01c6[0x0],_0x3f01c6[0x1],_0x3f01c6[0x2],_0x3f01c6[0x3]),this['pointArray']['push'](_0x3f01c6);
var _0x503194=[];
_0x3f01c6=this['pointArray']['length']-0x1;
for(var _0x624fe2=this['randomRgba'](),_0x470d17=0x0;
_0x470d17<this['pointArray'][_0x3f01c6]['length'];
_0x470d17++){
var _0x2ded0e=this['pointArray'][_0x3f01c6][_0x470d17];
_0x2ded0e['x']+=ig['system']['width']/0x2,_0x2ded0e['y']+=ig['system']['height']/0x2,_0x2ded0e=ig['game']['spawnEntity'](EntityCircleAdjust,0x0,0x0,{
'control':this,'num':_0x3f01c6,'num2':_0x470d17,'touchPoint':_0x2ded0e,'color':_0x624fe2,'isEntity':!0x0
}),_0x503194['push'](_0x2ded0e);

}this['circleAdjustArray']['push'](_0x503194),!0x1!=this['isLevelEditor']&&(_0x503194=ig['game']['spawnEntity'](EntityAddButton,0x0,0x0,{
'control':this,'num':this['pointArray']['length'],'isEntity':!0x1,'buttonType':'toggle'
}),_0x503194['setAnchoredPosition'](this['buttonSpacing']*(_0x3f01c6+0x2)+_0x503194['size']['x']*(_0x3f01c6+0x1),-(this['buttonSpacing']+_0x503194['size']['y']),'bottom-left'),this['button_Toggle']['push'](_0x503194));

},'randomRgba':function(){
var _0xe4bbfe=Math['round'],_0x2effd2=Math['random'];
return'rgba('+_0xe4bbfe(0xff*_0x2effd2())+','+_0xe4bbfe(0xff*_0x2effd2())+','+_0xe4bbfe(0xff*_0x2effd2())+',1)';

},'toggleAdjust':function(_0x1bbd39){
for(var _0x2f1202=0x0;
_0x2f1202<this['circleAdjustArray'][_0x1bbd39]['length'];
_0x2f1202++)this['circleAdjustArray'][_0x1bbd39][_0x2f1202]['visibleToggle']();

},'updatePath':function(){
for(var _0x5adfce=this['button_Test'],_0x55d359=0x0;
_0x55d359<_0x5adfce['length'];
_0x55d359++){
var _0xe60385=_0x5adfce[_0x55d359];
_0xe60385['path']=this['pathFinder'](_0x5adfce,[],[],this['circleAdjustArray'][_0xe60385['num']][this['circleAdjustArray'][_0xe60385['num']]['length']-0x1]);

}
},'pathFinder':function(_0x48b6f2,_0x4d6146,_0x57553e,_0x3a3228){
_0x4d6146['push'](_0x3a3228['num']);
if(0x0==_0x3a3228['connections']['length'])_0x57553e['push'](_0x4d6146);
else for(var _0x5d0e9e=0x0;
_0x5d0e9e<_0x3a3228['connections']['length'];
_0x5d0e9e++){
for(var _0x26716c=this['circleAdjustArray'][_0x3a3228['connections'][_0x5d0e9e]][this['circleAdjustArray'][_0x3a3228['connections'][_0x5d0e9e]]['length']-0x1],_0x41a48c=!0x1,_0x29ea9c=0x0;
_0x29ea9c<_0x48b6f2['length'];
_0x29ea9c++)_0x48b6f2[_0x29ea9c]['num']==_0x26716c['num']&&(_0x41a48c=!0x0);
!0x1==_0x41a48c?_0x57553e=this['pathFinder'](_0x48b6f2,JSON['parse'](JSON['stringify'](_0x4d6146)),_0x57553e,_0x26716c):(JSON['parse'](JSON['stringify'](_0x4d6146))['push'](_0x26716c['num']),_0x57553e['push'](_0x4d6146));

}return _0x57553e;

},'updateSpawns':function(){
for(var _0x3ddad4=[],_0x284836=this['button_Test'],_0x1b4180=0x0;
_0x1b4180<_0x284836['length'];
_0x1b4180++){
for(var _0x3585c3=_0x284836[_0x1b4180],_0x2b0b92=[],_0x46fe76=0x0;
_0x46fe76<_0x3585c3['path']['length'];
_0x46fe76++)_0x2b0b92['push'](_0x3585c3['path'][_0x46fe76]);
_0x3ddad4['push'](_0x2b0b92);

}this['pathArray']=_0x3ddad4;

},'updateBuildPlaces':function(){
this['buildAreas']=[];
for(var _0xa7f6eb=ig['game']['getEntitiesByType'](EntityTowerPlace),_0x481422=0x0;
_0x481422<_0xa7f6eb['length'];
_0x481422++){
var _0x2ee3d5=_0xa7f6eb[_0x481422];
this['buildAreas']['push']({
'x':_0x2ee3d5['pos']['x']+_0x2ee3d5['size']['x']/0x2,'y':_0x2ee3d5['pos']['y']+_0x2ee3d5['size']['y']/0x2,'r':(_0x2ee3d5['size']['x']+_0x2ee3d5['size']['y'])/0x2
});

}console['log']('Build\x20places\x20updated');

},'baseDestroyed':function(){
console['log']('No\x20more\x20health'),_SETTINGS['RewardedVideo']['Enabled']&&(-0x1==this['control']['activeReward']['health']||0x0<this['control']['activeReward']['health'])?ig['game']['GameController']['showRewardPopup']():ig['game']['GameController']['showGameOverPopup']();

},'levelCompleted':function(){
ig['game']['sessionData']['tutorial']=!0x1,ig['game']['save']('tutorial',ig['game']['sessionData']['tutorial']),ig['SaveData']['player']['premiums']+=0x1,ig['SaveData']['unlocks']=ig['game']['director']['currentLevel']-0x1,console['log']('Level\x20completed'),this['control']['saveSessionData'](),setTimeout(function(){
this['control']['showGameWinPopup']();

}['bind'](this),0x3e8);

}
}),EntityCircleAdjust=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'zIndex':0x1770,'size':{
'x':0x64,'y':0x64
},'ignorePause':!0x0,'isClicked':!0x1,'init':function(_0x363464,_0x273df7,_0x50361e){
this['parent'](_0x363464,_0x273df7,_0x50361e),this['pos']['x']=this['touchPoint']['x'],this['pos']['y']=this['touchPoint']['y'],this['anchoredPositionX']=this['touchPoint']['x'],this['anchoredPositionY']=this['touchPoint']['y'],this['anchorType']='center-middle',this['isVisible']=this['control']['isLevelEditor'],this['connections']=[],this['griding'](),this['updatePathWay']();

},'update':function(){
this['parent'](),this['updatePathWay']();

},'draw':function(){
if(this['isVisible']){
this['parent']();
var _0x1f859f=ig['system']['context'];
_0x1f859f['save'](),_0x1f859f['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']),_0x1f859f['beginPath'](),_0x1f859f['fillStyle']=this['color'];
var _0x2bdbf5=(this['size']['x']+this['size']['y'])/0x4;
_0x1f859f['arc'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2,_0x2bdbf5,0x0,0x2*Math['PI']),_0x1f859f['fill'](),_0x1f859f['font']='bold\x20'+0.75*_0x2bdbf5+'px\x20montserrat',_0x1f859f['fillStyle']='#ffffff',_0x1f859f['textAlign']='center',_0x1f859f['fillText'](''+this['num'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+0.4*this['size']['y']),_0x1f859f['fillText']('P:'+(0x0==this['num2']?'start':0x1==this['num2']?'p1':0x2==this['num2']?'p2':'end'),this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+0.8*this['size']['y']),_0x1f859f['restore']();

}
},'clicked':function(){
this['isVisible']&&!this['isAdjustMarble']&&(this['isAdjustMarble']=!0x0,this['zIndex']=0x270f,ig['game']['sortEntitiesDeferred']());

},'released':function(){
this['isVisible']&&this['isAdjustMarble']&&(this['control']['isCapture']=!0x1,this['isAdjustMarble']=this['control']['isAdjusting']=!0x1,this['zIndex']=0x1770,ig['game']['sortEntitiesDeferred'](),this['griding'](),this['updatePathWay'](),this['connectsCheck'](!0x0),this['control']['updatePath'](),this['control']['updateSpawns']());

},'clicking':function(){
this['isVisible']&&this['isAdjustMarble']&&(this['pointer']?(this['anchoredPositionX']=this['pointer']['pos']['x']-this['size']['x']/0x2-ig['system']['width']/0x2,this['anchoredPositionY']=this['pointer']['pos']['y']-this['size']['y']/0x2-ig['system']['height']/0x2):this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0],this['control']['isAdjusting']=!0x0,this['updatePathWay'](),this['control']['updatePath'](),this['control']['updateSpawns']());

},'leave':function(){

},'visibleToggle':function(){
this['isVisible']?(this['isVisible']=!0x1,this['type']=ig['Entity']['TYPE']['NONE']):(this['isVisible']=!0x0,this['type']=ig['Entity']['TYPE']['A']);

},'griding':function(){
if(this['control']['gridSnap']){
var _0x54ec43=new Vector2(Math['floor'](this['pos']['x']/this['control']['gridSnap'])*this['control']['gridSnap'],Math['floor'](this['pos']['y']/this['control']['gridSnap'])*this['control']['gridSnap']),_0x26a41b=Math['floor'](_0x54ec43['x']-ig['system']['width']/0x2),_0x54ec43=Math['floor'](_0x54ec43['y']-ig['system']['height']/0x2),_0x5afaae=_0x26a41b%this['control']['gridSnap'],_0x5898b3=_0x54ec43%this['control']['gridSnap'];
this['anchoredPositionX']=-0x1==Math['sign'](_0x5afaae)?_0x26a41b-_0x5afaae:_0x26a41b-_0x5afaae+this['control']['gridSnap'],this['anchoredPositionY']=(Math['sign'](_0x5898b3),_0x54ec43-_0x5898b3);

}
},'updatePathWay':function(){
this['control']['pointArray'][this['num']][this['num2']]['x']=Math['floor'](this['pos']['x']+this['size']['x']/0x2),this['control']['pointArray'][this['num']][this['num2']]['y']=Math['floor'](this['pos']['y']+this['size']['y']/0x2);

},'connectsCheck':function(_0x1a1121){
this['num2']==this['control']['circleAdjustArray'][this['num']]['length']-0x1?this['connectsLogic'](_0x1a1121,0x0):0x0==this['num2']&&this['connectsLogic'](_0x1a1121,this['control']['circleAdjustArray'][this['num']]['length']-0x1);

},'connectsLogic':function(_0x484359,_0x2e6969){
for(var _0x1429e4=[],_0x3ed302=0x0;
_0x3ed302<this['control']['circleAdjustArray']['length'];
_0x3ed302++)this['num']!=this['control']['circleAdjustArray'][_0x3ed302][_0x2e6969]['num']&&_0x1429e4['push'](this['control']['circleAdjustArray'][_0x3ed302][_0x2e6969]);
for(var _0x3ed302=[],_0x5cff3f=0x0;
_0x5cff3f<_0x1429e4['length'];
_0x5cff3f++)0xa>ig['util']['distanceBetweenPoints'](this['pos'],_0x1429e4[_0x5cff3f]['pos'])&&_0x3ed302['push'](_0x1429e4[_0x5cff3f]['num']);
this['connections']=_0x3ed302;
if(!0x0==_0x484359){
_0x1429e4=ig['game']['getEntitiesByType'](EntityCircleAdjust);
for(_0x3ed302=0x0;
_0x3ed302<_0x1429e4['length'];
_0x3ed302++)_0x1429e4[_0x3ed302]['connectsCheck'](!0x1);

}
}
}),EntityAddButton=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'zIndex':0x2328,'size':{
'x':0x80,'y':0x80
},'knob':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-blank.png',0x80,0x80),'ignorePause':!0x0,'isClicked':!0x1,'init':function(_0x404c13,_0x1f9053,_0x23dd62){
this['parent'](_0x404c13,_0x1f9053,_0x23dd62),this['anims']['idle']=new ig['Animation'](this['knob'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'];

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x3b3f44=ig['system']['context'];
_0x3b3f44['save'](),_0x3b3f44['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']),_0x3b3f44['beginPath']();
var _0x280faf=['???'];
switch(this['buttonType']){
case'map':_0x280faf=['Change','Map'];
break;
case'back':_0x280faf=['Back'];
break;
case'newPath':_0x280faf=['New','Path'];
break;
case'deletePath':_0x280faf=['Delete','Path'];
break;
case'newSpawn':_0x280faf=['New','Spawn'];
break;
case'deleteSpawn':_0x280faf=['Delete','Spawn'];
break;
case'check':_0x280faf=['Check','Paths'];
break;
case'resetCamera':_0x280faf=['Reset','Camera'];
break;
case'createPlace':_0x280faf=['Create','Place'];
break;
case'deletePlace':_0x280faf=['Delete','Place'];
break;
case'wave':_0x280faf=['Next','Wave'],_0x3b3f44['beginPath'](),_0x3b3f44['fillStyle']=0x0<this['control']['wave']['timer']?'lime':'red',_0x3b3f44['rect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']),_0x3b3f44['fill']();
break;
case'tower':_0x280faf=[this['towerType'],'Tower'],_0x3b3f44['font']='bold\x2040px\x20montserrat',_0x3b3f44['fillStyle']=ig['game']['playerData']['currency']['gold']>=this['towerCost']?'lime':'red',_0x3b3f44['textAlign']='center',_0x3b3f44['fillText']('$'+this['towerCost'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']-0x28+0x14);
break;
case'toggle':_0x280faf=[String(this['num']-0x1),this['toggle']?'OFF':'ON'],_0x3b3f44['beginPath'](),_0x3b3f44['fillStyle']=this['control']['circleAdjustArray'][this['num']-0x1][0x0]['color'],_0x3b3f44['rect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']),_0x3b3f44['fill']();
break;
case'test':_0x280faf=[String(this['num']),'Test'],_0x3b3f44['beginPath'](),_0x3b3f44['strokeStyle']='red',_0x3b3f44['lineWidth']=0x5,_0x3b3f44['moveTo'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']);
var _0x1caf10=this['control']['circleAdjustArray'][this['num']][0x0];
_0x3b3f44['lineTo'](_0x1caf10['pos']['x']+_0x1caf10['size']['x']/0x2,_0x1caf10['pos']['y']+_0x1caf10['size']['y']/0x2),_0x3b3f44['stroke'](),_0x3b3f44['beginPath'](),_0x3b3f44['fillStyle']=this['control']['circleAdjustArray'][this['num']][0x0]['color'],_0x3b3f44['rect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']),_0x3b3f44['fill']();
break;
default:_0x280faf=['???'];

}_0x3b3f44['font']='bold\x2040px\x20montserrat',_0x3b3f44['fillStyle']='#ffffff',_0x3b3f44['textAlign']='center',0x2==_0x280faf['length']?(_0x3b3f44['fillText'](_0x280faf[0x0],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+0.45*this['size']['y']),_0x3b3f44['fillText'](_0x280faf[0x1],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+0.75*this['size']['y'])):_0x3b3f44['fillText'](_0x280faf[0x0],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+0.6*this['size']['y']),_0x3b3f44['restore']();

},'clicked':function(){
if(!ig['game']['tutorial']&&!ig['game']['checkPauseGame']){
for(var _0x4fc8d7=ig['game']['getEntitiesByType'](EntityPopupOption),_0x4ddc5a=0x0;
_0x4ddc5a<_0x4fc8d7['length'];
_0x4ddc5a++)_0x4fc8d7[_0x4ddc5a]['kill']();
switch(this['buttonType']){
case'newPath':_0x4ddc5a=[{
'x':ig['game']['screen']['x'],'y':ig['game']['screen']['y']-0x96
},{
'x':ig['game']['screen']['x'],'y':ig['game']['screen']['y']-0x32
},{
'x':ig['game']['screen']['x'],'y':ig['game']['screen']['y']+0x32
},{
'x':ig['game']['screen']['x'],'y':ig['game']['screen']['y']+0x96
}],this['control']['isAdjusting']=!0x0,this['control']['manualAddLine'](_0x4ddc5a),this['control']['updatePath'](),this['control']['updateSpawns'](),ig['game']['sortEntitiesDeferred']();
break;
case'newSpawn':var _0x7011a6=ig['game']['getEntitiesByType'](EntityAddButton),_0x4ddc5a=this['control']['pathArray']['length'];
_0x4ddc5a<this['control']['button_Toggle']['length']&&(_0x4fc8d7=ig['game']['spawnEntity'](EntityAddButton,0x0,0x0,{
'control':this['control'],'num':_0x4ddc5a,'path':[[_0x4ddc5a]],'isEntity':!0x1,'buttonType':'test'
}),_0x4fc8d7['setAnchoredPosition'](this['control']['buttonSpacing']*(_0x4ddc5a+0x2)+_0x4fc8d7['size']['x']*(_0x4ddc5a+0x1),0x2*-(this['control']['buttonSpacing']+_0x4fc8d7['size']['y']),'bottom-left'),this['control']['button_Test']['push'](_0x4fc8d7),this['control']['updatePath'](),this['control']['updateSpawns']());
break;
case'deleteSpawn':_0x4fc8d7=this['control']['button_Test']['length'];
if(0x1>=_0x4fc8d7)break;
this['control']['button_Test'][_0x4fc8d7-0x1]['kill'](),this['control']['button_Test']['pop']();
break;
case'deletePath':_0x4fc8d7=this['control']['button_Toggle']['length'];
if(0x1>=_0x4fc8d7)break;
this['control']['button_Toggle'][_0x4fc8d7-0x1]['kill'](),this['control']['button_Toggle']['pop']();
for(var _0xb1850d=this['control']['circleAdjustArray'],_0x4ddc5a=0x0;
_0x4ddc5a<_0xb1850d[_0xb1850d['length']-0x1]['length'];
_0x4ddc5a++)_0xb1850d[_0xb1850d['length']-0x1][_0x4ddc5a]['kill']();
this['control']['circleAdjustArray']['pop'](),this['control']['pointArray']['pop'](),_0x4ddc5a=this['control']['button_Test']['length'],_0x4fc8d7<=_0x4ddc5a&&(this['control']['button_Test'][_0x4ddc5a-0x1]['kill'](),this['control']['button_Test']['pop']()),_0x4ddc5a=ig['game']['getEntitiesByType'](EntityCircleAdjust);
for(_0x4fc8d7=0x0;
_0x4fc8d7<_0x4ddc5a['length'];
_0x4fc8d7++)_0x4ddc5a[_0x4fc8d7]['connectsCheck'](!0x1);
this['control']['updatePath'](),this['control']['updateSpawns']();
break;
case'deletePlace':_0x4fc8d7=this['control']['buildAreas'];
if(0x1>=_0x4fc8d7['length'])break;
_0x4fc8d7['pop'](),_0x4ddc5a=ig['game']['getEntitiesByType'](EntityTowerPlace),_0x4fc8d7<=_0x4ddc5a&&_0x4ddc5a[_0x4ddc5a['length']-0x1]['kill'](),this['control']['updateBuildPlaces']();
break;
case'resetCamera':ig['game']['cameraControl']['fnc_centerPos']();
break;
case'createPlace':ig['game']['spawnEntity'](EntityTowerPlace,0x0,0x0,{
'control':this['control'],'dropped':!0x1
});
break;
case'toggle':this['toggle']=!this['toggle'],this['control']['toggleAdjust'](this['num']-0x1);
break;
case'test':_0x4ddc5a=this['path'][Math['floor'](Math['random']()*this['path']['length'])],_0x4fc8d7=['normal-1','normal-2','runner','big-guy','quarterback'],_0x4fc8d7=_0x4fc8d7[Math['floor'](Math['random']()*_0x4fc8d7['length'])],this['control']['spawnFakeMarble'](_0x4ddc5a,_0x4fc8d7);
break;
case'check':console['log']('Current\x20updated\x20bezier\x20array'),_0x4fc8d7='[\x0a';
for(_0x4ddc5a=0x0;
_0x4ddc5a<this['control']['circleAdjustArray']['length'];
_0x4ddc5a++){
_0x4fc8d7+='[\x20';
for(_0xb1850d=0x0;
_0xb1850d<this['control']['circleAdjustArray'][_0x4ddc5a]['length'];
_0xb1850d++)_0x7011a6=this['control']['circleAdjustArray'][_0x4ddc5a][_0xb1850d],_0x4fc8d7=_0x4fc8d7+'{
x:\x20'+parseInt(_0x7011a6['anchoredPositionX']-0x5)+',\x20y:\x20'+parseInt(_0x7011a6['anchoredPositionY'])+'
},\x20';
_0x4fc8d7+='],\x0a';

}console['log'](_0x4fc8d7+'];
'),_0x7011a6=this['control']['button_Test'],console['log']('Current\x20updated\x20enemy\x20paths'),_0x4fc8d7='[\x0a';
for(_0x4ddc5a=0x0;
_0x4ddc5a<_0x7011a6['length'];
_0x4ddc5a++){
for(var _0x204144=_0x7011a6[_0x4ddc5a],_0x4fc8d7=_0x4fc8d7+'[\x20',_0xb1850d=0x0;
_0xb1850d<_0x204144['path']['length'];
_0xb1850d++)_0x4fc8d7=_0x4fc8d7+'[\x20'+_0x204144['path'][_0xb1850d]+'\x20],\x20';
_0x4fc8d7+='],\x0a';

}console['log'](_0x4fc8d7+'];
'),console['log']('Current\x20build\x20places'),_0xb1850d=this['control']['buildAreas'],_0x4fc8d7='[\x0a';
for(_0x4ddc5a=0x0;
_0x4ddc5a<_0xb1850d['length'];
_0x4ddc5a++)_0x7011a6=_0xb1850d[_0x4ddc5a],_0x4fc8d7=_0x4fc8d7+'{
\x20x:\x20'+parseInt(_0x7011a6['x']-ig['system']['width']/0x2)+',\x20',_0x4fc8d7=_0x4fc8d7+'y:\x20'+parseInt(_0x7011a6['y']-ig['system']['height']/0x2)+',\x20',_0x4fc8d7=_0x4fc8d7+'r:\x20'+_0x7011a6['r']+'\x20
},\x0a';
_0x4fc8d7+=']',console['log'](_0x4fc8d7);
break;
case'map':_0x4ddc5a=this['control']['control'],-0x1==this['control']['currentLayout']&&(this['control']['currentLayout']=0x0),this['control']['currentLayout']=_0x4ddc5a['levelLayout']['length']>this['control']['currentLayout']+0x1?this['control']['currentLayout']+0x1:0x0,console['log']('Changed\x20background\x20map:\x20'+String(this['control']['currentLayout']+0x1));
break;
case'back':ig['game']['director']['jumpTo'](LevelMenu);
break;
case'wave':0x0<this['control']['wave']['timer']?(console['log']('Wave\x20started'),this['control']['wave']['timer']=0x0):console['log']('Wave\x20is\x20currently\x20attacking');
break;
default:console['log']('No\x20implemented\x20function');

}
}
},'released':function(){
switch(this['buttonType']){
case'newPath':this['control']['isAdjusting']=!0x1,this['control']['isCapture']=!0x1;

}
},'clicking':function(){

},'leave':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.game-marble-path-editor')['requires']('game.entities.gameplay.game-marble-path-main','impact.entity')['defines'](function(){
EntityGameMarblePathEditor=EntityGameMarblePathMain['extend']({
'init':function(_0x24db96,_0x477919,_0x4a89d8){
this['parent'](_0x24db96,_0x477919,_0x4a89d8),this['gridSnap']=0x5,this['isLevelEditor']=!0x0,this['isGameOver']=!0x1,this['waveSpawnLocations']=[],this['spawnCooldown']={
'max':0xa,'current':0x0
},this['wave']={
'current':0x0,'amount':[],'composition':[],'timer':0xa,'spacing':[]
},this['editor']={
'buttons':[],'waves':[],'locations':{
'spawns':[],'bases':[]
}
},this['multiSelectRegion']=this['lastClickedSaved']=null,this['selectedEntities']=[],this['showBuildAreas']=!0x1,this['levelVariables'](),this['levelEditor'](),this['levelCreate']();

},'levelVariables':function(){
this['buttonSpacing']=0x10,this['button_Toggle']=[],this['button_Test']=[],this['button_newPath']=ig['game']['spawnEntity'](EntityAddButton,0x0,0x0,{
'control':this,'isEntity':!0x1,'buttonType':'newPath'
}),this['button_newPath']['setAnchoredPosition'](this['buttonSpacing'],-(this['buttonSpacing']+this['button_newPath']['size']['y']),'bottom-left'),this['button_spawnPath']=ig['game']['spawnEntity'](EntityAddButton,0x0,0x0,{
'control':this,'isEntity':!0x1,'buttonType':'newSpawn'
}),this['button_spawnPath']['setAnchoredPosition'](this['buttonSpacing'],0x2*-(this['buttonSpacing']+this['button_spawnPath']['size']['y']),'bottom-left');
for(var _0x2750bf='deletePath\x20deleteSpawn\x20deletePlace\x20createPlace\x20check\x20map\x20resetCamera'['split']('\x20'),_0x4c0981=0x0;
_0x4c0981<_0x2750bf['length'];
_0x4c0981++)this['button_'+_0x2750bf[_0x4c0981]]=ig['game']['spawnEntity'](EntityAddButton,0x0,0x0,{
'control':this,'isEntity':!0x1,'buttonType':_0x2750bf[_0x4c0981]
}),this['button_'+_0x2750bf[_0x4c0981]]['setAnchoredPosition'](this['buttonSpacing']*(_0x4c0981+0x1)+this['button_'+_0x2750bf[_0x4c0981]]['size']['x']*_0x4c0981,0x3*-(this['buttonSpacing']+this['button_'+_0x2750bf[_0x4c0981]]['size']['y']),'bottom-left');

},'levelEditor':function(){
this['bezierArray']=null!=ig['game']['bezierArray']?ig['game']['bezierArray']:[[{
'x':-0x2fd,'y':-0x140
},{
'x':-0x320,'y':-0x217
},{
'x':-0x29e,'y':-0x2cb
},{
'x':-0x17c,'y':-0x28f
}],[{
'x':-0x17c,'y':-0x28f
},{
'x':-0x4b,'y':-0x217
},{
'x':-0xeb,'y':-0xeb
},{
'x':-0x64,'y':-0x9b
}],[{
'x':-0x64,'y':-0x9b
},{
'x':0xeb,'y':0x4b
},{
'x':0x9b,'y':-0x13b
},{
'x':0x1ef,'y':-0x122
}],[{
'x':0x1f4,'y':-0x122
},{
'x':0x334,'y':-0x82
},{
'x':0x294,'y':0xf5
},{
'x':0x1d6,'y':0x28a
}]],this['pathArray']=null!=ig['game']['pathArray']?ig['game']['pathArray']:[[[0x0,0x1,0x2,0x3]]],this['buildAreas']=null!=ig['game']['buildAreas']?ig['game']['buildAreas']:[{
'x':-0x1b3,'y':-0x132,'r':0xfa
},{
'x':0x7c,'y':-0x157,'r':0xfa
},{
'x':0x1c9,'y':0x48,'r':0xfa
},{
'x':0x10f,'y':-0x242,'r':0xfa
}],this['showBuildAreas']=!0x1;
for(var _0x4af7a7=0x0;
_0x4af7a7<this['buildAreas']['length'];
_0x4af7a7++){
var _0x4cfaa4=this['buildAreas'][_0x4af7a7]['x']-this['buildAreas'][_0x4af7a7]['r']/0x2,_0x56fbaa=this['buildAreas'][_0x4af7a7]['y']-this['buildAreas'][_0x4af7a7]['r']/0x2;
ig['game']['spawnEntity'](EntityTowerPlace,_0x4cfaa4,_0x56fbaa,{
'control':this,'dropped':!0x0
})['setAnchoredPosition'](_0x4cfaa4,_0x56fbaa,'center-middle');

}
},'levelCreate':function(){
for(var _0x56b905=0x0;
_0x56b905<this['bezierArray']['length'];
_0x56b905++)this['manualAddLine'](this['bezierArray'][_0x56b905]);
for(var _0x56b905=ig['game']['getEntitiesByType'](EntityCircleAdjust),_0x5c5641=0x0;
_0x5c5641<_0x56b905['length'];
_0x5c5641++)_0x56b905[_0x5c5641]['connectsCheck'](!0x1);
for(_0x56b905=0x0;
_0x56b905<this['pathArray']['length'];
_0x56b905++)_0x5c5641=ig['game']['spawnEntity'](EntityAddButton,0x0,0x0,{
'control':this,'num':_0x56b905,'path':this['pathArray'][_0x56b905],'isEntity':!0x1,'buttonType':'test'
}),_0x5c5641['setAnchoredPosition'](this['buttonSpacing']*(_0x56b905+0x2)+_0x5c5641['size']['x']*(_0x56b905+0x1),0x2*-(this['buttonSpacing']+_0x5c5641['size']['y']),'bottom-left'),this['button_Test']['push'](_0x5c5641);

},'draw':function(){
this['parent'](),ig['game']['cameraControl']&&ig['game']['cameraControl']['fnc_doubleClick']({
'reset1st':this['resetSelection']['bind'](this),'callback':this['getRegion']['bind'](this),'updating':this['multiselect']['bind'](this)
}),this['drawRegion']();

},'drawRegion':function(){
var _0x10efd8=ig['game']['cameraControl'];
if(_0x10efd8){
var _0x3af471=ig['system']['context'];
_0x3af471['save'](),_0x3af471['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']),this['multiSelectRegion']&&_0x10efd8['doubleClick']['active']&&(_0x3af471['beginPath'](),_0x3af471['strokeStyle']='red',_0x3af471['lineWidth']=0x5,_0x3af471['rect'](this['multiSelectRegion']['x1'],this['multiSelectRegion']['y1'],this['multiSelectRegion']['x2']-this['multiSelectRegion']['x1'],this['multiSelectRegion']['y2']-this['multiSelectRegion']['y1']),_0x3af471['stroke']());
if(0x0<this['selectedEntities']['length'])for(var _0x10efd8=this['selectedEntities'],_0x3d678b=0x0;
_0x3d678b<_0x10efd8['length'];
_0x3d678b++){
var _0x2ab2be=_0x10efd8[_0x3d678b];
_0x3af471['beginPath'](),_0x3af471['strokeStyle']='lime',_0x3af471['lineWidth']=0x5,_0x3af471['arc'](_0x2ab2be['pos']['x']+_0x2ab2be['size']['x']/0x2,_0x2ab2be['pos']['y']+_0x2ab2be['size']['y']/0x2,(_0x2ab2be['size']['x']+_0x2ab2be['size']['y'])/0x4+0x14,0x0,0x2*Math['PI']),_0x3af471['stroke']();

}_0x3af471['restore']();

}
},'resetSelection':function(){
this['multiSelectRegion']=null;
for(var _0x3d6cbd=this['selectedEntities'],_0x447b3e=0x0;
_0x447b3e<_0x3d6cbd['length'];
_0x447b3e++){
var _0x3ace9a=_0x3d6cbd[_0x447b3e];
_0x3ace9a['isAdjustMarble']=!0x1,_0x3ace9a['lastPoint']=null,_0x3ace9a['griding'](),_0x3ace9a['updatePathWay'](),_0x3ace9a['connectsCheck'](!0x0);

}this['updatePath'](),this['updateSpawns'](),this['selectedEntities']=[];

},'getRegion':function(){
if(this['multiSelectRegion']&&!this['isAdjusting']){
var _0x4c6b42=0x0,_0x5aa368=0x0,_0x117708=0x0,_0x414e7c=0x0;
this['multiSelectRegion']['x1']<=this['multiSelectRegion']['x2']?(_0x4c6b42=this['multiSelectRegion']['x1'],_0x117708=this['multiSelectRegion']['x2']):(_0x4c6b42=this['multiSelectRegion']['x2'],_0x117708=this['multiSelectRegion']['x1']),this['multiSelectRegion']['y1']<=this['multiSelectRegion']['y2']?(_0x5aa368=this['multiSelectRegion']['y1'],_0x414e7c=this['multiSelectRegion']['y2']):(_0x5aa368=this['multiSelectRegion']['y2'],_0x414e7c=this['multiSelectRegion']['y1']);
for(var _0x1a8413=ig['game']['getEntitiesByType'](EntityCircleAdjust),_0x1320d9=0x0;
_0x1320d9<_0x1a8413['length'];
_0x1320d9++){
var _0x58d914=_0x1a8413[_0x1320d9];
_0x58d914['pos']['x']+_0x58d914['size']['x']/0x2>=_0x4c6b42&&_0x58d914['pos']['y']+_0x58d914['size']['y']/0x2>=_0x5aa368&&(_0x58d914['pos']['x']+_0x58d914['size']['x']/0x2<=_0x117708&&_0x58d914['pos']['y']+_0x58d914['size']['y']/0x2<=_0x414e7c)&&this['selectedEntities']['push'](_0x58d914);

}
}
},'multiselect':function(){
var _0x3125a9=ig['game']['cameraControl'],_0x30991f=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
if(_0x3125a9&&_0x30991f){
if(this['lastClickedSaved']){
var _0x301db1=this['lastClickedSaved'],_0x30991f=new Vector2(_0x30991f['pos']['x'],_0x30991f['pos']['y']);
this['multiSelectRegion']={
'x1':_0x301db1['x'],'y1':_0x301db1['y'],'x2':_0x30991f['x'],'y2':_0x30991f['y']
};

}else _0x3125a9['startPos']&&_0x3125a9['doubleClick']['active']&&(this['lastClickedSaved']=new Vector2(_0x30991f['pos']['x'],_0x30991f['pos']['y']),_0x3125a9['startPos']=null);
_0x3125a9['doubleClick']['active']||(this['lastClickedSaved']=null);

}
}
}),EntityCircleAdjust['inject']({
'clicking':function(){
this['parent']();
if(this['isVisible']&&this['isAdjustMarble']&&this['control']['isLevelEditor']&&this['control']['selectedEntities']&&0x0<this['control']['selectedEntities']['length']){
for(var _0x27834d=this['control']['selectedEntities'],_0x14dc8a=!0x1,_0x163e33=0x0;
_0x163e33<_0x27834d['length'];
_0x163e33++)_0x27834d[_0x163e33]==this&&(_0x14dc8a=!0x0);
if(_0x14dc8a){
this['pointer']||(this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0]),_0x14dc8a=new Vector2(this['pointer']['pos']['x'],this['pointer']['pos']['y']);
for(_0x163e33=0x0;
_0x163e33<_0x27834d['length'];
_0x163e33++){
var _0x133cd7=_0x27834d[_0x163e33];
_0x133cd7['isAdjustMarble']=!0x0,_0x133cd7['lastPoint']||(_0x133cd7['lastPoint']={
'x':_0x133cd7['pos']['x']-_0x14dc8a['x'],'y':_0x133cd7['pos']['y']-_0x14dc8a['y']
}),_0x133cd7['anchoredPositionX']=_0x14dc8a['x']+_0x133cd7['lastPoint']['x']-ig['system']['width']/0x2,_0x133cd7['anchoredPositionY']=_0x14dc8a['y']+_0x133cd7['lastPoint']['y']-ig['system']['height']/0x2,_0x133cd7['updatePathWay']();

}
}else this['control']['resetSelection']();

}
},'released':function(){
this['parent'](),'function'==typeof this['control']['resetSelection']&&this['control']['resetSelection']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.controller-tutorial')['requires']('impact.entity')['defines'](function(){
EntityControllerTutorial=ig['Entity']['extend']({
'tutorialPanel':new ig['Image']('media/graphics/sprites/interface/panel-tutorial.png'),'tutorialPointer':new ig['Image']('media/graphics/sprites/interface/pointer.png'),'tutorialDrag':new ig['Image']('media/graphics/sprites/interface/camera-drag.png'),'zIndex':0x2710,'init':function(_0x23ac45,_0x1ad1e5,_0x8bed6a){
this['parent'](_0x23ac45,_0x1ad1e5,_0x8bed6a),this['tutorial']={
'step':0x0,'wait':!0x1,'pointer':!0x1
},this['pointerDistance']=this['pointerRotation']=this['pointerLocY']=this['pointerLocX']=this['tutorialSpawner']=this['tutorialTimer']=0x0,this['cameraDrag']={
'active':!0x1,'setTo':0.5,'waiting':0x0,'progress':0x0,'draw':!0x1,'state':'popOut','scale':0x1,'distance':0x190,'timer':0x0,'moved':0x0
},ig['game']['allow']={
'camera':!0x0,'clickPlace':!0x1,'upgradeTower':!0x0,'optionClick':!0x0
},ig['game']['trigger']=!0x1,ig['game']['tutorialDisable']||!ig['game']['load']('tutorial')||ig['game']['GameController']['marblePathEditor']['isLevelEditor']?(console['log']('Tutorial\x20removed'),ig['game']['tutorial']=!0x1,this['allowEverything'](),this['kill']()):(console['log']('Tutorial\x20active'),ig['game']['tutorial']=!0x0);

},'update':function(){

},'allowEverything':function(){
ig['game']['tutorial']=!0x1,ig['game']['allow']['camera']=!0x0,ig['game']['allow']['clickPlace']=!0x0,ig['game']['allow']['upgradeTower']=!0x0,ig['game']['allow']['optionClick']=!0x0,ig['game']['trigger']=!0x0;

},'stepByStep':function(){
if(!0x0!=this['tutorial']['wait'])switch(ig['game']['trigger']=!0x1,this['tutorial']['pointer']=!0x1,this['tutorial']['wait']=!0x0,this['tutorial']['step']){
case 0x0:this['cameraDrag']['waiting']=this['cameraDrag']['setTo'],this['cameraDrag']['progress']=this['cameraDrag']['setTo'],this['cameraDrag']['draw']=!0x1;
case 0x1:ig['game']['trigger']=!0x0,this['tutorialSpawner']=0x2,this['tutorialTimer']=0x1;
var _0x27af2f=ig['game']['GameController'];
_0x27af2f['readyButton']&&(_0x27af2f['readyButton']['disable']=!0x0);
break;
case 0x2:ig['game']['trigger']=!0x0,ig['game']['allow']['clickPlace']=!0x0,this['tutorial']['pointer']=!0x0;
break;
case 0x3:ig['game']['allow']['clickPlace']=!0x1,ig['game']['trigger']=!0x0,this['tutorial']['pointer']=!0x0;
break;
default:ig['game']['tutorialDisable']=!0x0,this['allowEverything']();
for(var _0x27af2f=ig['game']['getEntitiesByType'](EntityGameMarble),_0x5d103d=0x0;
_0x5d103d<_0x27af2f['length'];
_0x5d103d++)_0x27af2f[_0x5d103d]['tutorialPaused']['movement']=!0x1,_0x27af2f[_0x5d103d]['tutorialPaused']['animation']=-0x1;

}
},'continueTutorial':function(){
switch(this['tutorial']['step']){
case 0x0:var _0x156dfe=ig['game']['cameraControl'];
_0x156dfe?0x0>=this['cameraDrag']['progress']?(ig['game']['trigger']=!0x1,this['cameraDrag']['draw']=!0x1,this['tutorial']['wait']=!0x1,this['tutorial']['step']++):_0x156dfe['dragging']&&0x0!=ig['game']['screen']['x']&&0x0!=ig['game']['screen']['y']?(this['cameraDrag']['waiting']=this['cameraDrag']['setTo'],this['cameraDrag']['draw']=!0x1,this['cameraDrag']['progress']-=0.034*ig['game']['optimizer'],this['cameraDrag']['progress']=0x0):this['cameraDrag']['draw']||(0x0>=this['cameraDrag']['waiting']?(this['cameraDrag']['draw']=!0x0,this['cameraDrag']['waiting']=0x0,this['cameraDrag']['scale']=0x1,this['cameraDrag']['moved']=0x0,this['cameraDrag']['state']='popOut'):this['cameraDrag']['waiting']-=0.034*ig['game']['optimizer']):(ig['game']['trigger']=!0x1,this['tutorial']['wait']=!0x1,this['tutorial']['step']++);
break;
case 0x1:if(ig['game']['trigger']){
if(0x0<this['tutorialTimer'])this['tutorialTimer']-=0x1*ig['system']['tick'];
else{
if(0x0>=this['tutorialSpawner']){
ig['game']['trigger']=!0x1,this['tutorial']['wait']=!0x1,this['tutorial']['step']++;
for(var _0x38f19e=ig['game']['getEntitiesByType'](EntityGameMarble),_0x156dfe=0x0;
_0x156dfe<_0x38f19e['length'];
_0x156dfe++)_0x38f19e[_0x156dfe]['tutorialPaused']['movement']=!0x0,_0x38f19e[_0x156dfe]['tutorialPaused']['animation']=_0x38f19e[_0x156dfe]['currentAnim']['frame'];

}else this['tutorialSpawner']-=0x1,this['tutorialTimer']=0x0<this['tutorialSpawner']?0x1:0.1,ig['game']['getEntitiesByType'](EntityGameMarblePathLevel)[0x0]['enemySpawning'](null,'normal-1');

}
}break;
case 0x2:(_0x156dfe=ig['game']['getEntitiesByType'](EntityTowerPlace)[0x0])&&this['setPointer'](_0x156dfe,{
'distance':0x64
}),ig['game']['trigger']||(this['tutorial']['wait']=!0x1,this['tutorial']['step']++);
break;
case 0x3:(_0x156dfe=ig['game']['getEntitiesByType'](EntityPopupOptionButton)[0x0])&&this['setPointer'](_0x156dfe,{
'distance':0x82
}),ig['game']['trigger']||(this['tutorial']['wait']=!0x1,this['tutorial']['step']++);
break;
default:if(0x0<ig['game']['getEntitiesByType'](EntityGameMarble)['length'])break;
ig['game']['trigger']&&(ig['game']['playerData']['currency']['gold']+=0x64,ig['game']['trigger']=!0x1,this['tutorialTimer']=0x4,this['pointReady']=null,ig['game']['GameController']['readyButton']['disable']=!0x1);
if(0x0<this['tutorialTimer'])this['tutorialTimer']-=0x1*ig['system']['tick'];
else{
_0x38f19e=ig['game']['getEntitiesByType'](EntityButtonText);
for(_0x156dfe=0x0;
_0x156dfe<_0x38f19e['length'];
_0x156dfe++)_0x38f19e[_0x156dfe]['text']==_STRINGS['Game']['Ready']&&(this['pointReady']=_0x38f19e[_0x156dfe]);
this['tutorial']['pointer']=!0x0;

}this['pointReady']&&this['setPointer'](this['pointReady'],{
'rotation':-0x5a,'distance':0x64
});

}
},'setPointer':function(_0x4d4c51,_0x278cc8){
this['POINT']=_0x4d4c51,settings=_0x278cc8?_0x278cc8:{

},this['pointerLocX']=_0x4d4c51['pos']['x']+_0x4d4c51['size']['x']/0x2,this['pointerLocY']=_0x4d4c51['pos']['y']+_0x4d4c51['size']['y']/0x2,this['pointerRotation']='undefined'!=typeof settings['rotation']?settings['rotation']+0x5a:Math['atan2'](ig['system']['height']/0x2-(_0x4d4c51['pos']['y']+_0x4d4c51['size']['y']/0x2-ig['game']['screen']['y']),ig['system']['width']/0x2-(_0x4d4c51['pos']['x']+_0x4d4c51['size']['x']/0x2-ig['game']['screen']['x']))*(0xb4/Math['PI'])+0x5a,this['pointerDistance']='undefined'!=typeof settings['distance']?settings['distance']:Math['sqrt'](Math['pow'](_0x4d4c51['size']['x'],0x2)+Math['pow'](_0x4d4c51['size']['y'],0x2))/0x2,this['pointerDistance']+=0x0;

},'drawPointer':function(_0x1559e9,_0x7f8025){
var _0x40fddc=ig['system']['context'];
_0x40fddc['save'](),_0x40fddc['translate'](_0x1559e9-ig['game']['screen']['x'],_0x7f8025-ig['game']['screen']['y']),_0x40fddc['rotate'](this['pointerRotation']*Math['PI']/0xb4);
var _0x376c74=Math['abs'](ig['system']['fps']/0x2-ig['game']['fpsCounter']%ig['system']['fps'])/(ig['system']['fps']/0x2);
this['tutorialPointer']['draw'](-this['tutorialPointer']['width']/0x2,-this['tutorialPointer']['height']-0xa*_0x376c74-this['pointerDistance']),_0x40fddc['restore']();

},'drawCameraDrag':function(){
var _0x43859c=ig['system']['context'];
_0x43859c['save'](),_0x43859c['translate'](ig['system']['width']/0x2,ig['system']['height']/0x2+0xc8),_0x43859c['fillStyle']='white',_0x43859c['textAlign']='center',_0x43859c['textBaseAlign']='center',_0x43859c['font']='60px\x20lucky',ig['ModText']['drawTextAndImage']([{
'front':'white','back':'black'
},String(ig['ua']['mobile']?_STRINGS['Game']['Tutorial']['Device'][0x0]:_STRINGS['Game']['Tutorial']['Device'][0x1])+_STRINGS['Game']['Tutorial']['Info1'],'\x0a',_STRINGS['Game']['Tutorial']['Info2']],0x0,1.5*this['tutorialDrag']['height'],{
'alignParagraph':'center'
});
var _0x1b156f=-this['cameraDrag']['distance']/0x2+this['cameraDrag']['moved']-this['tutorialDrag']['width']*this['cameraDrag']['scale']/0x4-this['tutorialDrag']['width']/0x4,_0x5d6ff5=-(this['tutorialDrag']['height']*this['cameraDrag']['scale'])/0x4,_0x2b5bcf=0x1;
switch(this['cameraDrag']['state']){
case'popOut':var _0x5d8f55=1.1;
this['cameraDrag']['scale']<_0x5d8f55?this['cameraDrag']['scale']+=0.015*ig['game']['optimizer']:(this['cameraDrag']['state']='popIn',this['cameraDrag']['scale']=_0x5d8f55),_0x2b5bcf=0x1-0xa*(_0x5d8f55-this['cameraDrag']['scale']),_0x2b5bcf=0x1<=_0x2b5bcf?0x1:_0x2b5bcf;
break;
case'popIn':0x1<this['cameraDrag']['scale']?this['cameraDrag']['scale']-=0.03*ig['game']['optimizer']:(this['cameraDrag']['state']='wait',this['cameraDrag']['scale']=0x1);
break;
case'wait':0x1>=this['cameraDrag']['timer']?this['cameraDrag']['timer']+=0.07*ig['game']['optimizer']:(this['cameraDrag']['state']='move',this['cameraDrag']['timer']=0x0);
break;
case'move':_0x5d8f55=0x8*ig['game']['optimizer'],this['cameraDrag']['moved']<this['cameraDrag']['distance']?this['cameraDrag']['moved']=this['cameraDrag']['moved']+_0x5d8f55>=this['cameraDrag']['distance']?this['cameraDrag']['distance']:this['cameraDrag']['moved']+_0x5d8f55:(this['cameraDrag']['state']='fadeOut',this['cameraDrag']['timer']=this['cameraDrag']['distance']);
break;
case'fadeOut':0x0<this['cameraDrag']['timer']?this['cameraDrag']['timer']-=0x1e*ig['game']['optimizer']:(this['cameraDrag']['state']='popOut',this['cameraDrag']['timer']=0x0,this['cameraDrag']['moved']=0x0,this['cameraDrag']['scale']=0x1),_0x2b5bcf=this['cameraDrag']['timer']/this['cameraDrag']['distance'],_0x2b5bcf=0x0>=_0x2b5bcf?0x0:_0x2b5bcf;

}_0x43859c['globalAlpha']=_0x2b5bcf,_0x5d8f55=0xc8<=this['cameraDrag']['moved']?0xc8:this['cameraDrag']['moved'],'fadeOut'==this['cameraDrag']['state']&&(_0x5d8f55=0xc8*_0x2b5bcf),_0x2b5bcf=_0x43859c['createLinearGradient'](_0x1b156f-_0x5d8f55,-0x14,_0x1b156f,-0x14),_0x2b5bcf['addColorStop'](0x0,'rgba(255,\x20255,\x20255,\x200)'),_0x2b5bcf['addColorStop'](0x1,'rgba(255,\x20255,\x20255,\x201)'),_0x43859c['lineWidth']=0x32,_0x43859c['lineCap']='round',_0x43859c['beginPath'](),_0x43859c['moveTo'](_0x1b156f+_0x43859c['lineWidth']/0x2,-0x14),_0x43859c['lineTo'](_0x1b156f-_0x5d8f55+_0x43859c['lineWidth']/0x2,-0x14),_0x43859c['strokeStyle']=_0x2b5bcf,_0x43859c['stroke'](),_0x43859c['scale'](this['cameraDrag']['scale'],this['cameraDrag']['scale']),_0x43859c['drawImage'](this['tutorialDrag']['data'],_0x1b156f,_0x5d6ff5),_0x43859c['globalAlpha']=0x1,_0x43859c['restore']();

},'draw':function(){
this['stepByStep'](),this['continueTutorial'](),this['cameraDrag']['draw']&&this['drawCameraDrag'](),this['tutorial']['pointer']&&this['drawPointer'](this['pointerLocX'],this['pointerLocY']);

}
}),EntityControllerTutorial_old=ig['Entity']['extend']({
'tutorialPanel':new ig['Image']('media/graphics/sprites/interface/panel-tutorial.png'),'tutorialPointer':new ig['Image']('media/graphics/sprites/interface/pointer.png'),'zIndex':0x2710,'init':function(_0x2f60ab,_0x9e113b,_0x579a81){
this['parent'](_0x2f60ab,_0x9e113b,_0x579a81),ig['game']['sessionData']['tutorial']&&(ig['SaveData']['tutorial']=ig['game']['sessionData']['tutorial']),ig['game']['tutorial']=!0x1,ig['game']['trigger']=!0x1,ig['game']['allow']={
'camera':!0x1,'clickPlace':!0x1,'upgradeTower':!0x1,'optionClick':!0x1
},this['tutorial']={
'step':0x0,'wait':!0x1,'delay':0x0,'panel':!0x1,'overlay':!0x1,'pointer':!0x1
};

},'update':function(){

},'stepByStep':function(){
if(!0x0!=this['tutorial']['wait']){
this['tutorial']['delay']=0x3,ig['game']['trigger']=!0x1,this['tutorial']['panel']=!0x1,this['tutorial']['overlay']=!0x1,this['tutorial']['pointer']=!0x1;
var _0x39fd30=ig['game']['GameController'];
this['tutorial']['wait']=!0x0;
switch(this['tutorial']['step']){
case 0x0:this['tutorial']['panel']=!0x0,this['tutorial']['overlay']=!0x0,_0x39fd30&&(_0x39fd30['readyButton']['anchoredPositionY']=ig['system']['height'],_0x39fd30['cameraButton']['anchoredPositionY']=ig['system']['height'],_0x39fd30['readyButton']['disable']=!0x0,_0x39fd30['cameraButton']['disable']=!0x0);
break;
case 0x1:this['tutorial']['panel']=!0x0,this['tutorial']['overlay']=!0x0;
break;
case 0x2:ig['game']['trigger']=!0x0,ig['game']['allow']['camera']=!0x0;
break;
case 0x3:ig['game']['allow']['camera']=!0x1,this['tutorial']['panel']=!0x0,this['tutorial']['overlay']=!0x0,_0x39fd30&&(_0x39fd30['cameraButton']['anchoredPositionY']=_0x39fd30['buttonPlace']['center']['y']);
break;
case 0x4:this['tutorial']['panel']=!0x0,this['tutorial']['overlay']=!0x0;
break;
case 0x5:ig['game']['trigger']=!0x0,ig['game']['allow']['clickPlace']=!0x0,this['tutorial']['panel']=!0x0,this['tutorial']['pointer']=!0x0;
if(_0x39fd30=ig['game']['getEntitiesByType'](EntityTowerPlace)[0x0])ig['game']['screen']['x']=_0x39fd30['pos']['x']+_0x39fd30['size']['x']/0x2-ig['system']['width']/0x2,ig['game']['screen']['y']=_0x39fd30['pos']['y']+_0x39fd30['size']['y']/0x2-ig['system']['height']/0x2;
break;
case 0x6:ig['game']['allow']['clickPlace']=!0x1,ig['game']['trigger']=!0x0,this['tutorial']['panel']=!0x0,this['tutorial']['pointer']=!0x0,ig['game']['screen']['y']-=0x12c;
break;
case 0x7:this['tutorial']['panel']=!0x0,this['tutorial']['overlay']=!0x0;
break;
case 0x8:ig['game']['trigger']=!0x0,ig['game']['getEntitiesByType'](EntityGameMarblePathLevel)[0x0]['enemySpawning'](null,'normal-1');
var _0x39fd30=ig['game']['getEntitiesByType'](EntityGameMarble)[0x0],_0x48c8c7=ig['game']['getEntitiesByType'](EntityTower)[0x0];
_0x39fd30['stats']['reward']=ig['GameConfig']['computeUpgrade'](_0x48c8c7);
break;
case 0x9:this['tutorial']['panel']=!0x0,this['tutorial']['overlay']=!0x0,ig['game']['screen']['y']+=0x12c;
break;
case 0xa:ig['game']['allow']['upgradeTower']=!0x0,ig['game']['trigger']=!0x0,this['tutorial']['panel']=!0x0,this['tutorial']['pointer']=!0x0;
if(_0x39fd30=ig['game']['getEntitiesByType'](EntityTower)[0x0])ig['game']['screen']['x']=_0x39fd30['pos']['x']+_0x39fd30['size']['x']/0x2-ig['system']['width']/0x2,ig['game']['screen']['y']=_0x39fd30['pos']['y']+_0x39fd30['size']['y']/0x2-ig['system']['height']/0x2;
break;
case 0xb:ig['game']['allow']['upgradeTower']=!0x1,ig['game']['allow']['optionClick']=!0x0,ig['game']['trigger']=!0x0,this['tutorial']['panel']=!0x0,this['tutorial']['pointer']=!0x0,ig['game']['screen']['x']+=0xdc,ig['game']['screen']['y']+=0xc8;
break;
case 0xc:ig['game']['playerData']['currency']['gold']+=0x64,this['tutorial']['panel']=!0x0,this['tutorial']['overlay']=!0x0;
break;
case 0xd:this['tutorial']['panel']=!0x0,this['tutorial']['overlay']=!0x0,_0x39fd30&&(_0x39fd30['readyButton']['anchoredPositionY']=_0x39fd30['buttonPlace']['ready']['y']);
break;
default:ig['SaveData']['tutorial']=!0x1,ig['game']['tutorial']=!0x1,ig['game']['allow']['camera']=!0x0,this['kill'](),_0x39fd30['readyButton']['disable']=!0x1,_0x39fd30['cameraButton']['disable']=!0x1;

}
}
},'continueTutorial':function(){
switch(this['tutorial']['step']){
case 0x2:ig['game']['trigger']&&ig['game']['cameraControl']['dragging']&&(ig['game']['trigger']=!0x1,setTimeout(function(){
this['tutorial']['wait']=!0x1,this['tutorial']['step']++;

}['bind'](this),0xbb8));
break;
case 0x5:case 0x6:case 0x8:case 0xa:case 0xb:ig['game']['trigger']||(this['tutorial']['wait']=!0x1,this['tutorial']['step']++);

}!ig['game']['trigger']&&this['tutorial']['panel']&&(0x0<this['tutorial']['delay']?this['tutorial']['delay']-=0x3*ig['system']['tick']:(ig['input']['pressed']('click')&&(this['tutorial']['wait']=!0x1,this['tutorial']['step']++),this['drawPanelContinue']()));

},'drawPanel':function(){
if(_STRINGS['Tutorial']['Information'][this['tutorial']['step']]){
this['tutorialPanel']['draw'](ig['system']['width']/0x2-this['tutorialPanel']['width']/0x2,0.75*ig['system']['height']-this['tutorialPanel']['height']/0x2);
var _0x2d84c6=ig['system']['context'];
_0x2d84c6['font']='bold\x2055px\x20montserrat',_0x2d84c6['fillStyle']='#000000',_0x2d84c6['textAlign']='center',_0x2d84c6=_STRINGS['Tutorial']['Information'][this['tutorial']['step']],_0x2d84c6['unshift']({
'back':'black','front':'white'
}),ig['ModText']['drawTextAndImage'](_0x2d84c6,ig['system']['width']/0x2,0.75*ig['system']['height']-this['tutorialPanel']['height']/0x2+0x37,{
'alignParagraph':'center'
});

}
},'drawPanelContinue':function(){
var _0x24dc40=ig['system']['context'];
_0x24dc40['font']='bold\x2030px\x20montserrat',_0x24dc40['fillStyle']='#000000',_0x24dc40['textAlign']='right',ig['ModText']['drawTextAndImage']([_STRINGS['Tutorial']['Continue']],ig['system']['width']/0x2+this['tutorialPanel']['width']/0x2-0xf-0x14,0.75*ig['system']['height']+this['tutorialPanel']['height']/0x2-0x1e-0xa,{
'alignParagraph':'center'
});

},'drawOverlay':function(){
var _0x108248=ig['system']['context'];
_0x108248['fillStyle']='black',_0x108248['globalAlpha']=0.5,_0x108248['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x108248['globalAlpha']=0x1;

},'drawPointer':function(){
var _0xae32b6=Math['abs'](ig['system']['fps']/0x2-ig['game']['fpsCounter']%ig['system']['fps'])/(ig['system']['fps']/0x2);
this['tutorialPointer']['draw'](ig['system']['width']/0x2-this['tutorialPointer']['width']/0x2,ig['system']['height']/0x2-0x2*this['tutorialPointer']['height']-0x3*_0xae32b6);

},'draw':function(){
ig['game']['tutorial']&&(this['tutorial']['overlay']&&this['drawOverlay'](),this['tutorial']['pointer']&&this['drawPointer'](),this['tutorial']['panel']&&this['drawPanel'](),this['stepByStep'](),this['continueTutorial']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.game-marble-path-level')['requires']('game.entities.gameplay.game-marble-path-main','game.entities.gameplay.game-marble-path-editor','game.entities.controllers.controller-tutorial','impact.entity')['defines'](function(){
EntityGameMarblePathLevel=EntityGameMarblePathMain['extend']({
'drawLoc':{
'spawn':new ig['Image']('media/graphics/sprites/interface/level-spawner.png'),'base':new ig['Image']('media/graphics/sprites/interface/level-base.png')
},'init':function(_0x368abc,_0x2599d1,_0x3fc703){
this['parent'](_0x368abc,_0x2599d1,_0x3fc703),this['gridSnap']=0x5,this['isGameOver']=this['isLevelEditor']=!0x1,this['drawEndPoints']=!0x0,this['waveSpawnLocations']=[],this['spawnCooldown']={
'max':0x1e,'current':0x0
},this['wave']={
'max':[],'current':0x0,'amount':[],'composition':[],'timer':0xa,'spacing':[]
},this['editor']={
'buttons':[],'waves':[],'locations':{
'spawns':[],'bases':[]
}
},this['editor']['buttons']=[],this['towerAvailable']='Sniper\x20Laser\x20Basic\x20Shock\x20Rocket\x20Burst'['split']('\x20'),this['levelVariables'](),this['levelEditor'](),this['levelCreate']();

},'levelVariables':function(){

},'levelEditor':function(){

},'levelCreate':function(){
ig['game']['playerData']['health']['max']=ig['game']['playerData']['health']['current'];
for(var _0x5075c7=0x0;
_0x5075c7<this['editor']['buttons']['length'];
_0x5075c7++)this['button_'+this['editor']['buttons'][_0x5075c7]]=ig['game']['spawnEntity'](EntityAddButton,0x0,0x0,{
'control':this,'isEntity':!0x1,'buttonType':this['editor']['buttons'][_0x5075c7]
}),this['button_'+this['editor']['buttons'][_0x5075c7]]['setAnchoredPosition'](this['buttonSpacing']*(_0x5075c7+0x1)+this['button_'+this['editor']['buttons'][_0x5075c7]]['size']['x']*_0x5075c7,-(this['buttonSpacing']+this['button_'+this['editor']['buttons'][_0x5075c7]]['size']['y']),'bottom-left');
for(_0x5075c7=0x0;
_0x5075c7<this['bezierArray']['length'];
_0x5075c7++)this['manualAddLine'](this['bezierArray'][_0x5075c7]);
for(var _0x2d5acf=ig['game']['getEntitiesByType'](EntityCircleAdjust),_0x5075c7=0x0;
_0x5075c7<_0x2d5acf['length'];
_0x5075c7++)_0x2d5acf[_0x5075c7]['connectsCheck'](!0x1);
for(var _0x51f323=0x0;
_0x51f323<this['pathArray']['length'];
_0x51f323++)for(_0x5075c7=0x0;
_0x5075c7<this['pathArray'][_0x51f323]['length'];
_0x5075c7++){
for(var _0x34ade6=this['pathArray'][_0x51f323][_0x5075c7],_0xf0788f=!0x0,_0x416ffc=!0x0,_0x5a08b2=this['editor']['locations'],_0x2d5acf=0x0;
_0x2d5acf<_0x5a08b2['spawns']['length'];
_0x2d5acf++)this['circleAdjustArray'][_0x34ade6[0x0]][0x0]==_0x5a08b2['spawns'][_0x2d5acf]&&(_0xf0788f=!0x1);
for(_0x2d5acf=0x0;
_0x2d5acf<_0x5a08b2['bases']['length'];
_0x2d5acf++)this['circleAdjustArray'][_0x34ade6[_0x34ade6['length']-0x1]][0x3]==_0x5a08b2['bases'][_0x2d5acf]&&(_0x416ffc=!0x1);
_0xf0788f&&_0x5a08b2['spawns']['push'](this['circleAdjustArray'][_0x34ade6[0x0]][0x0]),_0x416ffc&&_0x5a08b2['bases']['push'](this['circleAdjustArray'][_0x34ade6[_0x34ade6['length']-0x1]][0x3]);

}this['showBuildAreas']=!0x1;
for(_0x5075c7=0x0;
_0x5075c7<this['buildAreas']['length'];
_0x5075c7++)_0x2d5acf=this['buildAreas'][_0x5075c7],_0x51f323=_0x2d5acf['x']-_0x2d5acf['r']/0x2,_0x34ade6=_0x2d5acf['y']-_0x2d5acf['r']/0x2,_0xf0788f=ig['game']['spawnEntity'](EntityTowerPlace,_0x51f323,_0x34ade6,{
'control':this,'dropped':!0x0
}),_0x2d5acf['area']?(isNaN(_0x2d5acf['area']['elevated'])||(_0xf0788f['area']['elevated']=_0x2d5acf['area']['elevated']),isNaN(_0x2d5acf['area']['boosted'])||(_0xf0788f['area']['boosted']=_0x2d5acf['area']['boosted'])):_0x2d5acf['area']={
'elevated':0x0,'boosted':0x0
},_0xf0788f['setAnchoredPosition'](_0x51f323,_0x34ade6,'center-middle');
this['flagSpacing']=[];
for(_0x2d5acf=_0x51f323=0x0;
_0x2d5acf<this['editor']['waves']['length'];
_0x2d5acf++){
_0x34ade6=[];
for(_0x5075c7=_0xf0788f=0x0;
_0x5075c7<this['editor']['waves'][_0x2d5acf]['comp']['length'];
_0x5075c7++)_0x34ade6['push'](this['editor']['waves'][_0x2d5acf]['comp'][_0x5075c7]),_0xf0788f++;
this['wave']['composition']['push'](this['editor']['waves'][_0x2d5acf]['comp']),this['wave']['amount']['push'](this['editor']['waves'][_0x2d5acf]['amount']),this['wave']['spacing']['push'](this['editor']['waves'][_0x2d5acf]['spacing']),this['wave']['max']['push'](_0xf0788f),_0x51f323+=_0xf0788f,this['flagSpacing']['push'](_0x51f323);

}this['getSpawnLocations'](),console['log']('Wave\x20'+this['wave']['current']+'\x20Queueing');

},'enemySpawning':function(_0x277aff,_0x5217ae){
_0x5217ae=!_0x5217ae?'normal-1':_0x5217ae;
if('empty'!=_0x5217ae){
if(_0x277aff)this['spawnFakeMarble'](_0x277aff,_0x5217ae);
else{
if(this['pathArray']){
var _0x55ccf9=this['pathArray'][Math['floor'](Math['random']()*this['pathArray']['length'])],_0x55ccf9=_0x55ccf9[Math['floor'](Math['random']()*_0x55ccf9['length'])];
this['spawnFakeMarble'](_0x55ccf9,_0x5217ae);

}
}
}
},'playGame':function(){
if(0x0>=this['spawnCooldown']['current']){
if(0x0<this['wave']['timer']){
var _0x91d120=ig['game']['readyRemoved'];
ig['game']['checkPauseGame']||(this['wave']['timer']-=0.034*ig['game']['optimizer']*ig['game']['GameController']['speedMultiplier']()*_0x91d120);

}else{
if(0x0<this['wave']['composition'][this['wave']['current']]['length']){
this['spawnCooldown']['current']=this['spawnCooldown']['max'];
for(_0x91d120=0x0;
_0x91d120<this['wave']['amount'][this['wave']['current']];
_0x91d120++){
var _0x36fdef=this['wave']['composition'][this['wave']['current']]['shift']();
_0x36fdef&&this['enemySpawning'](_0x36fdef['path'],_0x36fdef['type']);

}
}else 0x0==ig['game']['getEntitiesByType'](EntityGameMarble)['length']&&(this['wave']['active']=!0x1,this['wave']['timer']=this['wave']['spacing'][this['wave']['current']],console['log']('Wave\x20'+this['wave']['current']+'\x20Ended'),this['wave']['current']++,this['wave']['composition'][this['wave']['current']]?(console['log']('Wave\x20'+this['wave']['current']+'\x20Queueing'),this['getSpawnLocations']()):(this['isGameOver']=!0x0,this['levelCompleted']()));

}
}else!0x0!=ig['game']['checkPauseGame']&&(this['spawnCooldown']['current']-=0x1*ig['game']['optimizer']*ig['game']['GameController']['speedMultiplier']());

},'getSpawnLocations':function(){
this['waveSpawnLocations']=[];
var _0x1223a7=this['wave']['composition'][this['wave']['current']];
this['waveSpawnLocations']['push'](this['circleAdjustArray'][_0x1223a7[0x0]['path'][0x0]][0x0]);
for(var _0xe4765=0x0;
_0xe4765<_0x1223a7['length'];
_0xe4765++){
for(var _0x27bf62=_0x1223a7[_0xe4765],_0x3e68a1=null,_0x1d3b2a=0x0;
_0x1d3b2a<this['waveSpawnLocations']['length']&&null!=_0x27bf62['path'];
_0x1d3b2a++)if(this['circleAdjustArray'][_0x27bf62['path'][0x0]][0x0]==this['waveSpawnLocations'][_0x1d3b2a]){
_0x3e68a1=_0x27bf62['path'][0x0];
break;

}null!=_0x3e68a1&&this['waveSpawnLocations']['push'](this['circleAdjustArray'][_0x3e68a1][0x0]);

}
},'playTutorial':function(){

},'update':function(){
this['parent'](),ig['game']['tutorial']?this['playTutorial']():this['isLevelEditor']||this['playGame']();

}
}),EntityGameMarblePathLevelN=EntityGameMarblePathLevel['extend']({
'levelVariables':function(){
for(var _0x4c1e7e=[],_0x4a816b=0x0;
0x5>_0x4a816b;
_0x4a816b++)_0x4c1e7e['push']({
'type':'normal-2','path':[0x0,0x1,0x2,0x3]
});
this['editor']['waves']['push']({
'amount':0x1,'comp':_0x4c1e7e,'spacing':0x8
});

},'levelEditor':function(){
this['bezierArray']=[[{
'x':-0x523,'y':0x145
},{
'x':-0x3fc,'y':0x25d
},{
'x':-0x2a3,'y':0x2a8
},{
'x':-0x1b3,'y':0x1d1
}],[{
'x':-0x1b3,'y':0x1d1
},{
'x':-0xa0,'y':0xff
},{
'x':-0x159,'y':-0x4b
},{
'x':0x46,'y':-0x55
}],[{
'x':0x46,'y':-0x55
},{
'x':0x190,'y':-0x4b
},{
'x':0x145,'y':0xd7
},{
'x':0x2e4,'y':0xe6
}],[{
'x':0x2e4,'y':0xe6
},{
'x':0x393,'y':0xc3
},{
'x':0x433,'y':0xa5
},{
'x':0x4dd,'y':0x69
}]],this['pathArray']=[[[0x0,0x1,0x2,0x3]]],this['buildAreas']=[{
'x':-0x265,'y':0x142,'r':0xfa
},{
'x':0x75,'y':0x115,'r':0xfa
},{
'x':0x2f3,'y':-0xb,'r':0xfa
}];

}
}),EntityGameMarblePathLevel1=EntityGameMarblePathLevel['extend']({
'levelVariables':function(){
ig['game']['playerData']['health']['current']=0xa,ig['game']['playerData']['currency']['gold']=0x64;
var _0x345894=[];
_0x345894['push']({
'type':'normal-1','path':[0x0,0x1,0x2,0x3]
}),_0x345894['push']({
'type':'normal-2','path':[0x0,0x1,0x2,0x3]
}),_0x345894['push']({
'type':'normal-1','path':[0x0,0x1,0x2,0x3]
}),_0x345894['push']({
'type':'normal-1','path':[0x0,0x1,0x2,0x3]
}),_0x345894['push']({
'type':'normal-2','path':[0x0,0x1,0x2,0x3]
}),this['editor']['waves']['push']({
'amount':0x1,'comp':_0x345894,'spacing':0x8
});
for(var _0x345894=[],_0x3d28dc=0x0;
0x2>_0x3d28dc;
_0x3d28dc++)_0x345894['push']({
'type':'runner','path':[0x0,0x1,0x2,0x3]
});
for(_0x3d28dc=0x0;
0x4>_0x3d28dc;
_0x3d28dc++)_0x345894['push']({
'type':'normal-2','path':[0x0,0x1,0x2,0x3]
}),_0x345894['push']({
'type':'normal-1','path':[0x0,0x1,0x2,0x3]
});
this['editor']['waves']['push']({
'amount':0x1,'comp':_0x345894,'spacing':0x8
}),_0x345894=[];
for(_0x3d28dc=0x0;
0x3>_0x3d28dc;
_0x3d28dc++)_0x345894['push']({
'type':'runner','path':[0x0,0x1,0x2,0x3]
});
for(_0x3d28dc=0x0;
0x3>_0x3d28dc;
_0x3d28dc++)_0x345894['push']({
'type':'normal-2','path':[0x0,0x1,0x2,0x3]
}),_0x345894['push']({
'type':'normal-1','path':[0x0,0x1,0x2,0x3]
});
for(_0x3d28dc=0x0;
0x1>_0x3d28dc;
_0x3d28dc++)_0x345894['push']({
'type':'big-guy','path':[0x0,0x1,0x2,0x3]
});
this['editor']['waves']['push']({
'amount':0x1,'comp':_0x345894,'spacing':0x8
});

},'levelEditor':function(){
this['bezierArray']=[[{
'x':-0x307,'y':-0x131
},{
'x':-0x31b,'y':-0x217
},{
'x':-0x299,'y':-0x2cb
},{
'x':-0x181,'y':-0x280
}],[{
'x':-0x181,'y':-0x280
},{
'x':-0xa,'y':-0x208
},{
'x':-0x17c,'y':-0x127
},{
'x':-0x6e,'y':-0x7d
}],[{
'x':-0x6e,'y':-0x7d
},{
'x':0x109,'y':0x6e
},{
'x':0x104,'y':-0x1cc
},{
'x':0x217,'y':-0x113
}],[{
'x':0x217,'y':-0x113
},{
'x':0x30c,'y':-0x64
},{
'x':0x299,'y':0xf0
},{
'x':0x1db,'y':0x28f
}]],this['pathArray']=[[[0x0,0x1,0x2,0x3]]],this['buildAreas']=[{
'x':-0x1b3,'y':-0x132,'r':0xfa
},{
'x':0x7c,'y':-0x157,'r':0xfa
},{
'x':0x1c9,'y':0x48,'r':0xfa
},{
'x':0x10f,'y':-0x242,'r':0xfa
}];

}
}),EntityGameMarblePathLevel2=EntityGameMarblePathLevel['extend']({
'levelVariables':function(){
ig['game']['playerData']['health']['current']=0xa,ig['game']['playerData']['currency']['gold']=0x96;
for(var _0x47f824=[],_0x42cb34=0x0;
0x2>_0x42cb34;
_0x42cb34++)_0x47f824['push']({
'type':'normal-1','path':[0x0,0x2,0x3,0x4,0x8]
}),_0x47f824['push']({
'type':'normal-2','path':[0x0,0x2,0x3,0x4,0x8]
});
this['editor']['waves']['push']({
'amount':0x1,'comp':_0x47f824,'spacing':0x8
}),_0x47f824=[];
for(_0x42cb34=0x0;
0x2>_0x42cb34;
_0x42cb34++)_0x47f824['push']({
'type':'normal-1','path':[0x1,0x5,0x6,0x7,0x8]
}),_0x47f824['push']({
'type':'normal-2','path':[0x1,0x5,0x6,0x7,0x8]
});
this['editor']['waves']['push']({
'amount':0x1,'comp':_0x47f824,'spacing':0x8
}),_0x47f824=[];
for(_0x42cb34=0x0;
0x2>_0x42cb34;
_0x42cb34++)_0x47f824['push']({
'type':'runner','path':[0x0,0x2,0x3,0x4,0x8]
}),_0x47f824['push']({
'type':'runner','path':[0x1,0x5,0x6,0x7,0x8]
});
for(_0x42cb34=0x0;
0x2>_0x42cb34;
_0x42cb34++)_0x47f824['push']({
'type':'normal-1','path':[0x0,0x2,0x3,0x4,0x8]
}),_0x47f824['push']({
'type':'normal-1','path':[0x1,0x5,0x6,0x7,0x8]
}),_0x47f824['push']({
'type':'normal-2','path':[0x0,0x2,0x3,0x4,0x8]
}),_0x47f824['push']({
'type':'normal-2','path':[0x1,0x5,0x6,0x7,0x8]
});
this['editor']['waves']['push']({
'amount':0x2,'comp':_0x47f824,'spacing':0x8
}),_0x47f824=[],_0x47f824['push']({
'type':'runner','path':[0x1,0x5,0x6,0x7,0x8]
}),_0x47f824['push']({
'type':'big-guy','path':[0x0,0x2,0x3,0x4,0x8]
}),_0x47f824['push']({
'type':'runner','path':[0x1,0x5,0x6,0x7,0x8]
}),_0x47f824['push']({
'type':'empty','path':null
}),_0x47f824['push']({
'type':'runner','path':[0x1,0x5,0x6,0x7,0x8]
}),_0x47f824['push']({
'type':'big-guy','path':[0x0,0x2,0x3,0x4,0x8]
});
for(_0x42cb34=0x0;
0x4>_0x42cb34;
_0x42cb34++)_0x47f824['push']({
'type':'runner','path':[0x1,0x5,0x6,0x7,0x8]
}),_0x47f824['push']({
'type':'empty','path':null
});
this['editor']['waves']['push']({
'amount':0x2,'comp':_0x47f824,'spacing':0x8
});

},'levelEditor':function(){
this['bezierArray']=[[{
'x':-0x5fa,'y':-0x4ba
},{
'x':-0x5f5,'y':-0x3b1
},{
'x':-0x5a0,'y':-0x258
},{
'x':-0x366,'y':-0x294
}],[{
'x':0x41f,'y':-0x456
},{
'x':0x4ba,'y':-0x3de
},{
'x':0x578,'y':-0x36b
},{
'x':0x45b,'y':-0x2f3
}],[{
'x':-0x366,'y':-0x294
},{
'x':-0x23a,'y':-0x2a8
},{
'x':-0x113,'y':-0x258
},{
'x':-0xc3,'y':-0x1b3
}],[{
'x':-0xc3,'y':-0x1b3
},{
'x':-0x5f,'y':-0xeb
},{
'x':-0x1b8,'y':0xf
},{
'x':-0x168,'y':0x11d
}],[{
'x':-0x168,'y':0x11d
},{
'x':-0xc8,'y':0x23a
},{
'x':0x159,'y':0x20d
},{
'x':0x29e,'y':0x2cb
}],[{
'x':0x45b,'y':-0x2f3
},{
'x':0x361,'y':-0x23f
},{
'x':0x37f,'y':-0x154
},{
'x':0x460,'y':-0x104
}],[{
'x':0x460,'y':-0x104
},{
'x':0x500,'y':-0xaa
},{
'x':0x578,'y':0x55
},{
'x':0x47e,'y':0x113
}],[{
'x':0x47e,'y':0x113
},{
'x':0x3e3,'y':0x1cc
},{
'x':0x33e,'y':0x22b
},{
'x':0x29e,'y':0x2cb
}],[{
'x':0x29e,'y':0x2cb
},{
'x':0x3ca,'y':0x393
},{
'x':0x2fd,'y':0x4a6
},{
'x':0x17c,'y':0x532
}]],this['pathArray']=[[[0x0,0x2,0x3,0x4,0x8]],[[0x1,0x5,0x6,0x7,0x8]]],this['buildAreas']=[{
'x':-0x38c,'y':-0x374,'r':0xfa
},{
'x':-0x1c4,'y':-0x124,'r':0xfa
},{
'x':0x1f4,'y':0x38,'r':0xfa,'area':{
'elevated':0x96,'boosted':0x0
}
},{
'x':0x50d,'y':-0x1de,'r':0xfa
},{
'x':-0x28,'y':0xd4,'r':0xfa
},{
'x':0x400,'y':0x4b,'r':0xfa
},{
'x':0x37e,'y':0x58d,'r':0xfa
}];

}
}),EntityGameMarblePathLevel3=EntityGameMarblePathLevel['extend']({
'levelVariables':function(){
ig['game']['playerData']['health']['current']=0xa,ig['game']['playerData']['currency']['gold']=0xc8;
for(var _0x364645=[],_0x1ef865=0x0;
0x5>_0x1ef865;
_0x1ef865++)_0x364645['push']({
'type':'normal-1','path':[0x0,0x3,0x4,0x6,0x7]
}),_0x364645['push']({
'type':'normal-2','path':[0x0,0x3,0x4,0x6,0x7]
});
this['editor']['waves']['push']({
'amount':0x1,'comp':_0x364645,'spacing':0x8
}),_0x364645=[];
for(_0x1ef865=0x0;
0x5>_0x1ef865;
_0x1ef865++)_0x364645['push']({
'type':'normal-1','path':[0x1,0x8]
}),_0x364645['push']({
'type':'normal-2','path':[0x1,0x8]
});
this['editor']['waves']['push']({
'amount':0x1,'comp':_0x364645,'spacing':0x8
}),_0x364645=[];
for(_0x1ef865=0x0;
0x5>_0x1ef865;
_0x1ef865++)_0x364645['push']({
'type':'normal-1','path':[0x2,0x5,0x6,0x7]
}),_0x364645['push']({
'type':'normal-2','path':[0x2,0x5,0x6,0x7]
});
this['editor']['waves']['push']({
'amount':0x1,'comp':_0x364645,'spacing':0x8
}),_0x364645=[],_0x364645['push']({
'type':'big-guy','path':[0x0,0x3,0x4,0x6,0x7]
}),_0x364645['push']({
'type':'big-guy','path':[0x1,0x8]
}),_0x364645['push']({
'type':'big-guy','path':[0x2,0x5,0x6,0x7]
});
for(_0x1ef865=0x0;
0x1>_0x1ef865;
_0x1ef865++)_0x364645['push']({
'type':'empty','path':null
}),_0x364645['push']({
'type':'empty','path':null
}),_0x364645['push']({
'type':'empty','path':null
}),_0x364645['push']({
'type':'big-guy','path':[0x0,0x3,0x4,0x6,0x7]
}),_0x364645['push']({
'type':'big-guy','path':[0x1,0x8]
}),_0x364645['push']({
'type':'big-guy','path':[0x2,0x5,0x6,0x7]
});
this['editor']['waves']['push']({
'amount':0x3,'comp':_0x364645,'spacing':0x8
});

},'levelEditor':function(){
this['bezierArray']=[[{
'x':-0x46a,'y':-0x375
},{
'x':-0x334,'y':-0x3e8
},{
'x':-0x1bd,'y':-0x479
},{
'x':-0x82,'y':-0x438
}],[{
'x':-0x5af,'y':0x18b
},{
'x':-0x4dd,'y':0x212
},{
'x':-0x3e3,'y':0x285
},{
'x':-0x2b2,'y':0x2f8
}],[{
'x':0x424,'y':-0x50f
},{
'x':0x573,'y':-0x46a
},{
'x':0x582,'y':-0x32f
},{
'x':0x4e7,'y':-0x23a
}],[{
'x':-0x82,'y':-0x438
},{
'x':-0x104,'y':-0x2f3
},{
'x':-0x1ea,'y':-0x221
},{
'x':-0xd7,'y':-0xe6
}],[{
'x':-0xd7,'y':-0xe6
},{
'x':-0x19,'y':-0x5
},{
'x':0x7d,'y':0x64
},{
'x':0x172,'y':0xa5
}],[{
'x':0x4e7,'y':-0x23a
},{
'x':0x415,'y':-0xdc
},{
'x':0x172,'y':-0x212
},{
'x':0x172,'y':0xa5
}],[{
'x':0x172,'y':0xa5
},{
'x':0x2df,'y':0xd7
},{
'x':0x48d,'y':0x96
},{
'x':0x578,'y':0x159
}],[{
'x':0x578,'y':0x159
},{
'x':0x50f,'y':0x299
},{
'x':0x37a,'y':0x33e
},{
'x':0x22b,'y':0x3fc
}],[{
'x':-0x2b2,'y':0x2f8
},{
'x':-0x12c,'y':0x384
},{
'x':-0xf,'y':0x3cf
},{
'x':0x22b,'y':0x3fc
}]],this['pathArray']=[[[0x0,0x3,0x4,0x6,0x7]],[[0x1,0x8]],[[0x2,0x5,0x6,0x7]]],this['buildAreas']=[{
'x':-0x20b,'y':-0x2e8,'r':0xfa
},{
'x':0x130,'y':-0x139,'r':0xfa
},{
'x':0x317,'y':-0xa,'r':0xfa
},{
'x':0x3da,'y':-0x281,'r':0xfa
},{
'x':0x375,'y':0x226,'r':0xfa
},{
'x':-0x282,'y':0x1f8,'r':0xfa
},{
'x':-0x161,'y':0x258,'r':0xfa
},{
'x':-0x183,'y':0x1a,'r':0xfa
},{
'x':-0x395,'y':0x16b,'r':0xfa
}];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.controller')['requires']('impact.entity')['defines'](function(){
EntityController=ig['Entity']['extend']({
'levelToDraw':'preview','levelLayoutDefault':{
'background':new ig['Image']('media/graphics/sprites/interface/levels/level-1-background.jpg'),'background':new ig['Image']('media/graphics/sprites/interface/levels/level-1-preview.png')
},'levelLayout':{
'background':[new ig['Image']('media/graphics/sprites/interface/levels/level-1-background.jpg'),new ig['Image']('media/graphics/sprites/interface/levels/level-2-background.jpg'),new ig['Image']('media/graphics/sprites/interface/levels/level-3-background.jpg')],'preview':[new ig['Image']('media/graphics/sprites/interface/levels/level-1-preview.png'),new ig['Image']('media/graphics/sprites/interface/levels/level-2-preview.png'),new ig['Image']('media/graphics/sprites/interface/levels/level-3-preview.png')]
},'_arrayButtons':[],'init':function(_0x561e21,_0x1a1774,_0x96aea3){
this['parent'](_0x561e21,_0x1a1774,_0x96aea3),this['popupActive']=null;

},'update':function(){
this['parent']();

},'spawnElements':function(){

},'addButtonToArray':function(_0x1b039e){
this['_arrayButtons']['push'](_0x1b039e);

},'removeAllButtonFromArray':function(){
for(;
0x0<this['_arrayButtons']['length'];
)this['_arrayButtons']['pop']()['kill']();

},'enableAllbuttons':function(){
for(var _0x47e094=0x0;
_0x47e094<this['_arrayButtons']['length'];
_0x47e094++)this['_arrayButtons'][_0x47e094]['text']!=_STRINGS['Game']['Ready']&&this['_arrayButtons'][_0x47e094]['enableClick']();

},'disableAllButtons':function(){
for(var _0x3813be=0x0;
_0x3813be<this['_arrayButtons']['length'];
_0x3813be++)this['_arrayButtons'][_0x3813be]['disableClick']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.controller-layer')['requires']('game.plugins.effects','game.entities.controllers.controller')['defines'](function(){
EntityDrawLocation=ig['Entity']['extend']({
'flag':new ig['AnimationSheet']('media/graphics/sprites/interface/base-flag.png',0x62,0x83),'zIndex':0x6a4,'size':{
'x':0x1,'y':0x1
},'init':function(_0x5847da,_0x4de269,_0x50dd48){
this['parent'](_0x5847da,_0x4de269,_0x50dd48),this['anims']['flag']=new ig['Animation'](this['flag'],0.1,[0x0,0x1,0x2,0x3,0x4]),this['currentAnim']=this['anims']['flag'],this['_zIndex']=this['zIndex'];

},'draw':function(){
var _0x571e26=ig['system']['context'],_0x30095d=ig['game']['GameController']['marblePathEditor'],_0x3ce737=_0x30095d['drawLoc'][this['image']];
_0x571e26['save'](),_0x571e26['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']),this['zIndex']=this['_zIndex']+(this['pos']['y']+-0x78+_0x3ce737['height']/0x2)/ ig['system']['height'],_0x30095d['drawLoc'][this['image']]['draw'](this['pos']['x']+0x0,this['pos']['y']+-0x78),'base'==this['image']&&(this['currentAnim']['update'](),this['currentAnim']['draw'](this['pos']['x']+_0x3ce737['width']/0x2-0x1b,this['pos']['y']-_0x3ce737['height']/0x2+0x53)),_0x571e26['restore'](),ig['game']['sortEntitiesDeferred']();

}
}),EntityControllerForeground=EntityController['extend']({
'warning':new ig['Image']('media/graphics/sprites/interface/enemy-indicator.png'),'zIndex':0x1f40,'init':function(_0x31aecd,_0x279011,_0x1ba749){
this['parent'](_0x31aecd,_0x279011,_0x1ba749),this['drawLoc']={
'settings':{
'spawn':!0x1,'base':!0x0
},'spawn':[],'base':[]
};

},'ready':function(){
var _0x833e8f=ig['game']['GameController']['marblePathEditor'];
if(0x0<_0x833e8f['editor']['locations']['spawns']['length']&&_0x833e8f['drawEndPoints']){
if(this['drawLoc']['settings']['spawn'])for(var _0xa5cf7b=0x0;
_0xa5cf7b<_0x833e8f['editor']['locations']['spawns']['length'];
_0xa5cf7b++){
var _0x553675=_0x833e8f['editor']['locations']['spawns'][_0xa5cf7b],_0x553675={
'x':_0x553675['pos']['x']+_0x553675['size']['x']/0x2-_0x833e8f['drawLoc']['spawn']['width']/0x2,'y':_0x553675['pos']['y']+_0x553675['size']['y']/0x2-_0x833e8f['drawLoc']['spawn']['height']/0x2
};
this['drawLoc']['spawn']['push'](_0x553675),ig['game']['spawnEntity'](EntityDrawLocation,_0x553675['x'],_0x553675['y'],{
'image':'spawn'
});

}if(this['drawLoc']['settings']['base']){
for(_0xa5cf7b=0x0;
_0xa5cf7b<_0x833e8f['editor']['locations']['bases']['length'];
_0xa5cf7b++)_0x553675=_0x833e8f['editor']['locations']['bases'][_0xa5cf7b],_0x553675={
'x':_0x553675['pos']['x']+_0x553675['size']['x']/0x2-_0x833e8f['drawLoc']['base']['width']/0x2,'y':_0x553675['pos']['y']+_0x553675['size']['y']/0x2-_0x833e8f['drawLoc']['base']['height']/0x2
},this['drawLoc']['spawn']['push'](_0x553675),ig['game']['spawnEntity'](EntityDrawLocation,_0x553675['x'],_0x553675['y'],{
'image':'base'
});

}
}
},'draw':function(){
var _0xa65bbe=ig['system']['context'],_0x3c23f1=ig['game']['GameController']['marblePathEditor'];
if(_0x3c23f1['drawEndPoints']){
_0xa65bbe['save'](),_0xa65bbe['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']);
if(this['drawLoc']['settings']['spawns']){
for(var _0x51116c=0x0;
_0x51116c<this['drawLoc']['spawn']['length'];
_0x51116c++);

}if(this['drawLoc']['settings']['base']){
for(_0x51116c=0x0;
_0x51116c<this['drawLoc']['base']['length'];
_0x51116c++);

}_0xa65bbe['restore']();

}if(0x0<_0x3c23f1['waveSpawnLocations']['length']&&_0x3c23f1['wave']['composition'][_0x3c23f1['wave']['current']]&&0x0==ig['game']['getEntitiesByType'](EntityGameMarble)['length'])for(_0x51116c=0x0;
_0x51116c<_0x3c23f1['waveSpawnLocations']['length'];
_0x51116c++){
var _0x127b0a=_0x3c23f1['waveSpawnLocations'][_0x51116c],_0x209a34=_0x127b0a['pos']['x']+_0x127b0a['size']['x']/0x2,_0x127b0a=_0x127b0a['pos']['y']+_0x127b0a['size']['y']/0x2,_0xa16eca=-ig['game']['screen']['x'],_0x2a4c45=-ig['game']['screen']['y'];
ig['game']['screen']['x']+0xc8>=_0x209a34&&(_0xa16eca=-_0x209a34+0xc8),ig['game']['screen']['x']-0xc8+ig['system']['width']<=_0x209a34&&(_0xa16eca=-_0x209a34-0xc8+ig['system']['width']),ig['game']['screen']['y']+0xc8>=_0x127b0a&&(_0x2a4c45=-_0x127b0a+0xc8),ig['game']['screen']['y']-0xc8+ig['system']['height']<=_0x127b0a&&(_0x2a4c45=-_0x127b0a-0xc8+ig['system']['height']);
var _0x14db38=this['warning'],_0x2b01cc=Math['abs'](ig['system']['fps']/0x2-ig['game']['fpsCounter']%ig['system']['fps'])/(ig['system']['fps']/0x2),_0x2b01cc=0x1<=_0x2b01cc?0x1:_0x2b01cc+0.25;
_0xa65bbe['save'](),_0xa65bbe['translate'](_0xa16eca+_0x209a34,_0x2a4c45+_0x127b0a),_0xa65bbe['fillStyle']='red',_0xa65bbe['beginPath'](),_0xa65bbe['arc'](0x0,0x0,(_0x14db38['width']+_0x14db38['height'])/0x3,0x0,0x2*Math['PI']),_0xa65bbe['closePath'](),_0xa65bbe['globalAlpha']=_0x2b01cc,_0x14db38['draw'](-_0x14db38['width']/0x2,-_0x14db38['height']/0x2),_0xa65bbe['globalAlpha']=0x1,_0xa65bbe['restore']();

}
}
}),EntityControllerMidground=EntityController['extend']({
'zIndex':0x9c4,'init':function(_0x5785a9,_0x4c4342,_0x524029){
this['parent'](_0x5785a9,_0x4c4342,_0x524029),ig['Effects']['reset']();

},'draw':function(){
ig['Effects']['update'](0x0);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.panel')['requires']('impact.entity')['defines'](function(){
EntityPanel=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/interface/panel-back.png',0x3c0,0x434),'lockImage':new ig['Image']('media/graphics/sprites/interface/lock.png'),'size':{
'x':0x3c0,'y':0x434
},'zIndex':0x2af8,'isEntity':!0x1,'isVisible':!0x0,'image':{
'revive':new ig['Image']('media/graphics/sprites/interface/preview-revive.png'),'reward':new ig['Image']('media/graphics/sprites/interface/preview-reward.png'),'score':new ig['Image']('media/graphics/sprites/interface/preview-score.png')
},'init':function(_0x2e5e8c,_0x4904b5,_0x18bda0){
this['parent'](_0x2e5e8c,_0x4904b5,_0x18bda0),this['addAnim']('idle',0x1,[0x0]);

},'drawAdditions':function(){

},'draw':function(){
var _0x4e0057=ig['system']['context'];
_0x4e0057['fillStyle']='#0C6796',_0x4e0057['globalAlpha']=0.5,_0x4e0057['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x4e0057['globalAlpha']=0x1,this['parent'](),this['drawAdditions']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.text')['requires']('impact.entity')['defines'](function(){
EntityText=ig['Entity']['extend']({
'text':'','size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(255,\x20255,\x20255,\x200.5)','zIndex':0x2710,'init':function(_0x5c091c,_0x10be7b,_0x4de0ef){
this['parent'](_0x5c091c,_0x10be7b,_0x4de0ef),'undefined'==typeof wm&&_0x4de0ef&&(this['name']=_0x4de0ef['name'],this['useLanguageFile']=_0x4de0ef['useLanguageFile'],this['languageFileSectionName']=_0x4de0ef['languageFileSectionName'],this['text']=eval(this['useLanguageFile'])?ig['game']['language']['selected'][this['languageFileSectionName']][_0x4de0ef['text']]:_0x4de0ef['text'],this['fontSize']=_0x4de0ef['fontSize'],this['fontSize']||(this['fontSize']='24'),this['fontStyle']=_0x4de0ef['fontStyle'],this['fontStyle']||(this['fontStyle']='Arial'),this['fontWeight']=_0x4de0ef['fontWeight'],this['fontWeight']||(this['fontWeight']='bold'),this['fontColor']=_0x4de0ef['fontColor'],this['fontColor']||(this['fontColor']='#fff'),this['backgroundBorderColor']=_0x4de0ef['backgroundBorderColor'],this['backgroundColor']=_0x4de0ef['backgroundColor'],this['backgroundHeight']=_0x4de0ef['backgroundHeight']);

},'draw':function(){
this['parent'](),this['backgroundBorderColor']&&(ig['system']['context']['fillStyle']=this['backgroundBorderColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa-0x5,ig['system']['width'],this['backgroundHeight']+0xa)),this['backgroundColor']&&(ig['system']['context']['fillStyle']=this['backgroundColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa,ig['system']['width'],this['backgroundHeight'])),'undefined'==typeof wm&&(ig['system']['context']['fillStyle']=this['fontColor'],ig['system']['context']['textAlign']='left',ig['system']['context']['font']=this['fontSize']+'px\x20'+this['fontStyle'],ig['system']['context']['fillText'](this['text'],this['pos']['x']-ig['system']['context']['measureText'](this['text'])['width']/0x2,this['pos']['y']+this['size']['y']));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.interface.icon-sound')['requires']('impact.entity')['defines'](function(){
EntityIconSound=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/interface/icon-sound.png',0xa0,0xa0),'size':{
'x':0xa0,'y':0xa0
},'zIndex':0x2af9,'isEntity':!0x1,'isVisible':!0x0,'init':function(_0x428d33,_0x4cd1f0,_0x4fd628){
this['parent'](_0x428d33,_0x4cd1f0,_0x4fd628),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.interface.icon-music')['requires']('impact.entity')['defines'](function(){
EntityIconMusic=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/interface/icon-music.png',0xa0,0xa0),'size':{
'x':0xa0,'y':0xa0
},'zIndex':0x2af9,'isEntity':!0x1,'isVisible':!0x0,'init':function(_0x90a617,_0x2301ac,_0x21f08a){
this['parent'](_0x90a617,_0x2301ac,_0x21f08a),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-onoff')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonOnoff=EntityButton['extend']({
'toggle':{
'bgm':new ig['Image']('media/graphics/sprites/buttons/toggle-music.png'),'sfx':new ig['Image']('media/graphics/sprites/buttons/toggle-sound.png')
},'size':{
'x':0xa2,'y':0x4a
},'_mode':null,'enableEffect':!0x1,'init':function(_0x430cb6,_0xd4bab8,_0x51fab2){
this['parent'](_0x430cb6,_0xd4bab8,_0x51fab2),'bgm'==this['name']?(this['animSheet']=new ig['AnimationSheet'](this['toggle']['bgm']['path'],this['size']['x'],this['size']['y']),this['_mode']=0x0<ig['soundHandler']['bgmPlayer']['getVolume']()?'on':'off'):(this['animSheet']=new ig['AnimationSheet'](this['toggle']['sfx']['path'],this['size']['x'],this['size']['y']),this['_mode']=0x0<ig['soundHandler']['sfxPlayer']['getVolume']()?'on':'off'),this['addAnim']('on',0x1,[0x0]),this['addAnim']('off',0x1,[0x1]),this['currentAnim']='on'==this['_mode']?this['anims']['on']:this['anims']['off'];

},'update':function(){
this['parent']();

},'handleClick':function(){
this['parent'](),this['disable']=!0x1,ig['soundHandler']['sfxPlayer']['play']('click'),'on'==this['_mode']?(this['_mode']='off',this['currentAnim']=this['anims']['off'],'bgm'==this['name']?ig['game']['setMusicVolume'](0x0):ig['game']['setSoundVolume'](0x0)):(this['_mode']='on',this['currentAnim']=this['anims']['on'],'bgm'==this['name']?ig['game']['setMusicVolume'](ig['game']['currentBGMVolume']):ig['game']['setSoundVolume'](ig['game']['currentBGMVolume']));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-home')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHome=EntityButton['extend']({
'btnImage':new ig['Image']('media/graphics/sprites/buttons/button-home.png'),'init':function(_0x4f998e,_0x2ef70a,_0xe17938){
this['parent'](_0x4f998e,_0x2ef70a,_0xe17938);

},'update':function(){
this['parent']();

},'pressEffect':function(){
this['locked']||(ig['soundHandler']['sfxPlayer']['play']('click'),this['parent']());

},'handleClick':function(){
this['parent']();
switch(this['controller']['popupActive']){
case'settings':this['controller']['hideSettingsPopup']&&this['controller']['hideSettingsPopup']();
break;
case'levelSelect':this['controller']['hideLevelSelectPopup']&&this['controller']['hideLevelSelectPopup']();
break;
case'reward':this['controller']['hideRewardPopup']&&this['controller']['hideRewardPopup']();
break;
case'gameOver':this['controller']['hideGameOverPopup']&&(this['controller']['hideGameOverPopup'](),setTimeout(ig['game']['director']['jumpTo'](LevelMenu),0x2710));
break;
case'gameWin':this['controller']['hideGameWinPopup']&&(this['controller']['hideGameWinPopup'](),setTimeout(ig['game']['director']['jumpTo'](LevelMenu),0x2710));
break;
case'pause':this['controller']['hidePausePopup']&&(this['controller']['hidePausePopup'](),setTimeout(ig['game']['director']['jumpTo'](LevelMenu),0x2710));
break;
case'result':this['controller']['hideResultPopup']&&(this['controller']['hideResultPopup'](),setTimeout(ig['game']['director']['jumpTo'](LevelMenu),0x2710));

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-next')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonNext=EntityButton['extend']({
'btnImage':new ig['Image']('media/graphics/sprites/buttons/button-continue.png'),'init':function(_0x4bfc06,_0x2e3076,_0x234a10){
this['parent'](_0x4bfc06,_0x2e3076,_0x234a10);

},'update':function(){
this['parent']();

},'pressEffect':function(){
ig['soundHandler']['sfxPlayer']['play']('click'),this['parent']();

},'handleClick':function(){
ig['game']['director']['nextLevel']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-replay')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonReplay=EntityButton['extend']({
'btnImage':new ig['Image']('media/graphics/sprites/buttons/button-replay.png'),'init':function(_0x419223,_0x258f8e,_0x3dcc31){
this['parent'](_0x419223,_0x258f8e,_0x3dcc31);

},'update':function(){
this['parent']();

},'pressEffect':function(){
ig['soundHandler']['sfxPlayer']['play']('click'),this['parent']();

},'handleClick':function(){
ig['game']['director']['reloadLevel']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-continue')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonContinue=EntityButton['extend']({
'btnImage':new ig['Image']('media/graphics/sprites/buttons/button-continue.png'),'init':function(_0xee5b4a,_0xf2f2fa,_0x3f1b09){
this['parent'](_0xee5b4a,_0xf2f2fa,_0x3f1b09),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'pressEffect':function(){
this['locked']||(ig['soundHandler']['sfxPlayer']['play']('click'),this['parent']());

},'handleClick':function(){
ig['game']['cameraControl']['startPos']=null,this['controller']['hidePausePopup'](),this['controller']['resumeGame']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-text')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonText=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-text.png',0x15a,0x83),'size':{
'x':0x15e,'y':0xb1
},'applyAnimSheet':null,'appliedAnimSheet':{
'camera':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-center.png',0xb8,0xbb),'double':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-double.png',0x154,0x87),'left':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-level-left.png',0x6c,0x89),'right':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-level-right.png',0x6c,0x89),'claim':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-claim.png',0x154,0x87),'cancel':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-cancel.png',0xb7,0xbd)
},'init':function(_0x2c0ba2,_0x37b730,_0x39747c){
this['parent'](_0x2c0ba2,_0x37b730,_0x39747c),null!=this['applyAnimSheet']&&(this['animSheet']=this['appliedAnimSheet'][this['applyAnimSheet']]),this['size']={
'x':this['animSheet']['width'],'y':this['animSheet']['height']
},this['addAnim']('idle',0x1,[0x0]),this['currentAlpha']=0x1;

},'update':function(){
this['parent'](),this['updateExtra']();

},'updateExtra':function(){

},'pressEffect':function(){
ig['soundHandler']['sfxPlayer']['play']('click'),this['parent']();

},'handleClick':function(){
this['parent'](),this['callback']?'function'==typeof this['callback']&&this['callback']():console['log']('No\x20callback\x20function');

},'draw':function(){
var _0x1a8e43=ig['system']['context'];
_0x1a8e43['globalAlpha']=!isNaN(this['currentAlpha'])?this['currentAlpha']:this['disable']?0.5:0x1,_0x1a8e43['globalAlpha']=this['text']!=_STRINGS['Game']['Ready']?_0x1a8e43['globalAlpha']:this['disable']?0x0:0x1,this['parent'](),_0x1a8e43['globalAlpha']=0x1,null==this['applyAnimSheet']&&(_0x1a8e43=ig['system']['context'],_0x1a8e43['save'](),_0x1a8e43['globalAlpha']=this['disable']?0.5:0x1,_0x1a8e43['globalAlpha']=this['text']!=_STRINGS['Game']['Ready']?_0x1a8e43['globalAlpha']:this['disable']?0x0:0x1,_0x1a8e43['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']),_0x1a8e43['strokeStyle']='black',_0x1a8e43['fillStyle']='#bf8253',_0x1a8e43['miterLimit']=0x3,_0x1a8e43['lineJoin']='circle',_0x1a8e43['textAlign']='center',_0x1a8e43['font']='70px\x20lucky',_0x1a8e43['lineWidth']=0xe,_0x1a8e43['lineWidth']=0x1,_0x1a8e43['fillText'](this['text'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2+17.5),_0x1a8e43['globalAlpha']=0x1,_0x1a8e43['restore']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.popup')['requires']('impact.entity','game.entities.popups.panel','game.entities.text','game.entities.interface.icon-sound','game.entities.interface.icon-music','game.entities.buttons.button-onoff','game.entities.buttons.button-home','game.entities.buttons.button-next','game.entities.buttons.button-replay','game.entities.buttons.button-continue','game.entities.buttons.button-text')['defines'](function(){
EntityPopup=ig['Entity']['extend']({
'_arrayButtons':[],'_arrayElements':[],'_posYBegin':0x2bc,'zIndex':0x2af8,'isEntity':!0x1,'isVisible':!0x0,'init':function(_0xfc7fec,_0x86412d,_0x3372db){
this['parent'](_0xfc7fec,_0x86412d,_0x3372db);

},'update':function(){
this['parent']();

},'spawnElements':function(){

},'showPopup':function(){
for(var _0x23957f=0x0;
_0x23957f<this['_arrayElements']['length'];
_0x23957f++)this['goto'](this['_arrayElements'][_0x23957f],this['_arrayElements'][_0x23957f]['anchoredPositionX'],this['_arrayElements'][_0x23957f]['anchoredPositionY']+this['_posYBegin'],0.2,0x0,'show',null);

},'hidePopup':function(){
this['goto'](this['_arrayElements'][0x0],this['_arrayElements'][0x0]['anchoredPositionX'],this['_arrayElements'][0x0]['anchoredPositionY']-this['_posYBegin'],0.2,0x0,'hide',this['removeAllElementFromArray']['bind'](this));
for(var _0x122693=0x1;
_0x122693<this['_arrayElements']['length'];
_0x122693++)this['goto'](this['_arrayElements'][_0x122693],this['_arrayElements'][_0x122693]['anchoredPositionX'],this['_arrayElements'][_0x122693]['anchoredPositionY']-this['_posYBegin'],0.2,0x0,'hide',null);

},'addElementToArray':function(_0x4e5e14){
this['_arrayElements']['push'](_0x4e5e14);

},'removeAllElementFromArray':function(){
for(;
0x0<this['_arrayElements']['length'];
)this['_arrayElements']['pop']()['kill']();

},'addButtonToArray':function(_0x18c034){
this['_arrayButtons']['push'](_0x18c034);

},'removeAllButtonFromArray':function(){
for(;
0x0<this['_arrayButtons']['length'];
)this['_arrayButtons']['pop']()['kill']();

},'enableAllbuttons':function(){
for(var _0x24e0c2=0x0;
_0x24e0c2<this['_arrayButtons']['length'];
_0x24e0c2++)this['_arrayButtons'][_0x24e0c2]['enableClick']();

},'disableAllButtons':function(){
for(var _0x3219cd=0x0;
_0x3219cd<this['_arrayButtons']['length'];
_0x3219cd++)this['_arrayButtons'][_0x3219cd]['disableClick']();

},'goto':function(_0x5a51e9,_0x2ce4cb,_0x4983e7,_0x28a8af,_0x22c788,_0x4cc237,_0x4bfbe3){
_0x5a51e9['tween']({
'anchoredPositionY':_0x4983e7-0x82
},_0x28a8af,{
'onComplete':function(){
'hide'==_0x4cc237&&_0x4bfbe3&&_0x4bfbe3();

}['bind'](_0x5a51e9),'delay':_0x22c788,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'gotoScale':function(_0x31dcea,_0x1b19fa,_0x5a1a65,_0x56ce14){
_0x31dcea['tween']({
'scale':{
'x':_0x1b19fa,'y':_0x1b19fa
}
},_0x5a1a65,{
'onUpdate':function(){
_0x31dcea['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x31dcea),'onComplete':function(){

}['bind'](_0x31dcea),'delay':_0x56ce14,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.popup-reward')['requires']('game.entities.popups.popup')['defines'](function(){
EntityPopupReward=EntityPopup['extend']({
'init':function(_0x35b159,_0x5ba8cf,_0x4a5ffe){
this['parent'](_0x35b159,_0x5ba8cf,_0x4a5ffe),this['spawnElements']();

},'update':function(){
this['parent']();

},'spawnElements':function(){
this['panel']=ig['game']['spawnEntity'](EntityPanel,this['x'],this['y'],{
'control':this,'drawAdditions':function(){
var _0x4a1390=ig['system']['context'],_0x323f42=this['anchoredPositionX']+this['size']['x']/0x2+ig['system']['width']/0x2,_0x3e2430=this['anchoredPositionY']+this['size']['y']/0x2+ig['system']['height']/0x2;
_0x4a1390['save'](),_0x4a1390['translate'](_0x323f42,_0x3e2430-0x28),_0x4a1390['drawImage'](this['image']['revive']['data'],-this['image']['revive']['width']/0x2,-this['image']['revive']['height']/0x2),_0x4a1390['font']='50px\x20lucky',_0x4a1390['strokeStyle']='black',_0x4a1390['fillStyle']='white',_0x4a1390['textAlign']='center',_0x4a1390['miterLimit']=0x2,_0x4a1390['lineJoin']='circle',_0x4a1390['lineWidth']=0xa,_0x4a1390['strokeText'](_STRINGS['Game']['Defeated']['Info1'],0x0,-0x96),_0x4a1390['strokeText'](_STRINGS['Game']['Defeated']['Info2'],0x0,-0x5a),_0x4a1390['lineWidth']=0x1,_0x4a1390['fillText'](_STRINGS['Game']['Defeated']['Info1'],0x0,-0x96),_0x4a1390['fillText'](_STRINGS['Game']['Defeated']['Info2'],0x0,-0x5a),_0x4a1390['restore']();

}
}),this['title']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'fontSize':0x91,'fontColor':'#bf8253','text':_STRINGS['Game']['Defeated']['Title'],'zIndex':this['zIndex']+0x5,'fontStyle':'lucky'
}),this['acceptButton']=ig['game']['spawnEntity'](EntityButtonText,this['x'],this['y'],{
'applyAnimSheet':'claim','controller':this['controller'],'text':'Accept','callback':function(){
this['controller']['showRewardedVideoAd']({
'type':'health','amount':_SETTINGS['RewardedVideo']['Recover']
});

}['bind'](this)
}),this['cancelButton']=ig['game']['spawnEntity'](EntityButtonText,this['x'],this['y'],{
'applyAnimSheet':'cancel','controller':this['controller'],'text':'Cancel','callback':function(){
console['log']('Reward\x20failed'),this['controller']['hideRewardPopup'](),this['controller']['showGameOverPopup']();

}['bind'](this)
}),this['panel']['setAnchoredPosition'](-this['panel']['size']['x']/0x2,-this['panel']['size']['y'],'center-middle'),this['title']['setAnchoredPosition'](0x0,this['panel']['anchoredPositionY']+0.75*this['title']['fontSize']+0x50,'center-middle'),this['acceptButton']['setAnchoredPosition'](-this['acceptButton']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-this['cancelButton']['size']['y']-this['acceptButton']['size']['y']-0xaa,'center-middle'),this['cancelButton']['setAnchoredPosition'](-this['cancelButton']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-this['cancelButton']['size']['y']-0x64,'center-middle'),this['addElementToArray'](this['panel']),this['addElementToArray'](this['title']),this['addElementToArray'](this['acceptButton']),this['addElementToArray'](this['cancelButton']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.popup-game-over')['requires']('game.entities.popups.popup')['defines'](function(){
EntityPopupGameOver=EntityPopup['extend']({
'init':function(_0x10b6c7,_0x2fa089,_0xad68c3){
this['parent'](_0x10b6c7,_0x2fa089,_0xad68c3),this['spawnElements'](),this['removeEntities']();

},'update':function(){
this['parent']();

},'removeEntities':function(){

},'spawnElements':function(){
this['panel']=ig['game']['spawnEntity'](EntityPanel,this['x'],this['y'],{
'control':this,'drawAdditions':function(){
var _0x544aef=ig['system']['context'],_0x187cfb=this['anchoredPositionX']+this['size']['x']/0x2+ig['system']['width']/0x2,_0x51b80a=this['anchoredPositionY']+this['size']['y']/0x2+ig['system']['height']/0x2;
_0x544aef['save'](),_0x544aef['translate'](_0x187cfb,_0x51b80a-0x28),_0x544aef['drawImage'](this['image']['score']['data'],-this['image']['score']['width']/0x2,-this['image']['score']['height']/0x2),_0x187cfb=0x37,_0x544aef['font']=_0x187cfb+'px\x20lucky',_0x544aef['strokeStyle']='black',_0x544aef['fillStyle']='white',_0x544aef['textAlign']='center',_0x544aef['miterLimit']=0x2,_0x544aef['lineJoin']='circle',_0x544aef['lineWidth']=0.2*_0x187cfb,_0x544aef['strokeText'](_STRINGS['Game']['GameOver']['Info1'],0x0,0.6*-_0x187cfb-0x32),_0x544aef['strokeText'](_STRINGS['Game']['GameOver']['Info2'],0x0,0.6*_0x187cfb-0x32),_0x544aef['lineWidth']=0x1,_0x544aef['fillText'](_STRINGS['Game']['GameOver']['Info1'],0x0,0.6*-_0x187cfb-0x32),_0x544aef['fillText'](_STRINGS['Game']['GameOver']['Info2'],0x0,0.6*_0x187cfb-0x32),_0x187cfb=0x50,_0x544aef['font']=_0x187cfb+'px\x20lucky',_0x544aef['strokeStyle']='black',_0x544aef['fillStyle']='yellow',_0x544aef['textAlign']='center',_0x544aef['miterLimit']=0x2,_0x544aef['lineJoin']='circle',_0x544aef['lineWidth']=0.2*_0x187cfb,_0x544aef['strokeText'](_STRINGS['Game']['GameOver']['Score']+':\x20'+ig['game']['GameController']['_currentScore'],0x0,0.6*-_0x187cfb+0x91),_0x544aef['lineWidth']=0x1,_0x544aef['fillText'](_STRINGS['Game']['GameOver']['Score']+':\x20'+ig['game']['GameController']['_currentScore'],0x0,0.6*-_0x187cfb+0x91),_0x544aef['restore']();

}
}),this['title']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'fontSize':0x64,'fontColor':'#bf8253','text':_STRINGS['Game']['GameOver']['Title'],'zIndex':this['zIndex']+0x5,'fontStyle':'lucky'
}),this['homeButton']=ig['game']['spawnEntity'](EntityButtonHome,this['x'],this['y'],{
'controller':this['controller']
}),this['replayButton']=ig['game']['spawnEntity'](EntityButtonReplay,this['x'],this['y'],{
'controller':this['controller']
}),this['panel']['setAnchoredPosition'](-this['panel']['size']['x']/0x2,-this['panel']['size']['y'],'center-middle'),this['title']['setAnchoredPosition'](0x0,this['panel']['anchoredPositionY']+0.75*this['title']['fontSize']+0x50,'center-middle'),this['homeButton']['setAnchoredPosition'](-this['homeButton']['size']['x']/0x2-this['homeButton']['size']['x']/0x2-0xf,this['panel']['anchoredPositionY']+this['panel']['size']['y']-this['homeButton']['size']['y']-0x64,'center-middle'),this['replayButton']['setAnchoredPosition'](-this['replayButton']['size']['x']/0x2+this['replayButton']['size']['x']/0x2+0xf,this['panel']['anchoredPositionY']+this['panel']['size']['y']-this['replayButton']['size']['y']-0x64,'center-middle'),this['addElementToArray'](this['panel']),this['addElementToArray'](this['title']),this['addElementToArray'](this['homeButton']),this['addElementToArray'](this['replayButton']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.popup-game-win')['requires']('game.entities.popups.popup')['defines'](function(){
EntityPopupGameWin=EntityPopup['extend']({
'init':function(_0xd5fe93,_0x518ad3,_0x598e76){
this['parent'](_0xd5fe93,_0x518ad3,_0x598e76),this['endLevelReward']={
'current':0x1,'addition':0x1
},this['spawnElements']();

},'update':function(){
this['parent']();

},'spawnElements':function(){
this['panel']=ig['game']['spawnEntity'](EntityPanel,this['x'],this['y'],{
'control':this,'drawAdditions':function(){
var _0x19e973=ig['system']['context'],_0xd1f721=this['anchoredPositionX']+this['size']['x']/0x2+ig['system']['width']/0x2,_0x103c67=this['anchoredPositionY']+this['size']['y']/0x2+ig['system']['height']/0x2;
_0x19e973['save'](),_0x19e973['translate'](_0xd1f721,_0x103c67-0x28),_0x19e973['drawImage'](this['image']['reward']['data'],-this['image']['reward']['width']/0x2,-this['image']['reward']['height']/0x2),_0x19e973['font']='100px\x20lucky',_0x19e973['strokeStyle']='black',_0x19e973['fillStyle']='white',_0x19e973['textAlign']='center',_0x19e973['miterLimit']=0x1,_0x19e973['lineJoin']='circle',_0x19e973['lineWidth']=0xa,_0x19e973['strokeText']('x'+this['control']['endLevelReward']['current'],0x64,0xa),_0x19e973['lineWidth']=0x1,_0x19e973['fillText']('x'+this['control']['endLevelReward']['current'],0x64,0xa),_0x19e973['restore']();

}
}),this['title']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'fontSize':0x64,'fontColor':'#bf8253','text':_STRINGS['Game']['GameWin'],'zIndex':this['zIndex']+0x5,'fontStyle':'lucky'
}),this['homeButton']=ig['game']['spawnEntity'](EntityButtonHome,this['x'],this['y'],{
'controller':this['controller']
}),_SETTINGS['RewardedVideo']['Enabled']&&(this['acceptButton']=ig['game']['spawnEntity'](EntityButtonText,this['x'],this['y'],{
'controller':this['controller'],'applyAnimSheet':'double','text':'Accept','callback':function(){
this['controller']['showRewardedVideoAd']({
'type':'premium','amount':this['endLevelReward']['addition']
});

}['bind'](this),'updateExtra':function(){
this['updateAlphaOfAccept'](this['controller']['activeReward']['premium']);

}['bind'](this)
}),this['addElementToArray'](this['acceptButton'])),this['panel']['setAnchoredPosition'](-this['panel']['size']['x']/0x2,-this['panel']['size']['y'],'center-middle'),this['title']['setAnchoredPosition'](0x0,this['panel']['anchoredPositionY']+0.75*this['title']['fontSize']+0x50,'center-middle'),this['addElementToArray'](this['panel']),this['addElementToArray'](this['title']),this['addElementToArray'](this['homeButton']);
if(ig['game']['director']['currentLevel']>=ig['SaveData']['maxedLevels']+0x2){
var _0x166639=0x1e,_0x179e23=this['homeButton']['size']['x'];
this['homeButton']['setAnchoredPosition'](-this['homeButton']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-this['homeButton']['size']['y']-0x64,'center-middle');

}else this['nextButton']=ig['game']['spawnEntity'](EntityButtonNext,this['x'],this['y'],{
'controller':this['controller']
}),this['addElementToArray'](this['nextButton']),_0x166639=0x1e,_0x179e23=this['homeButton']['size']['x']+this['nextButton']['size']['x']+_0x166639,this['nextButton']['setAnchoredPosition'](-_0x179e23/0x2+_0x166639+this['nextButton']['size']['x'],this['panel']['anchoredPositionY']+this['panel']['size']['y']-this['nextButton']['size']['y']-0x64,'center-middle'),this['homeButton']['setAnchoredPosition'](-_0x179e23/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-this['homeButton']['size']['y']-0x64,'center-middle');
this['acceptButton']&&this['acceptButton']['setAnchoredPosition'](-this['acceptButton']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-this['homeButton']['size']['y']-this['acceptButton']['size']['y']-0xaa,'center-middle'),this['updateAlphaOfAccept'](this['controller']['activeReward']['premium']);

},'updateAlphaOfAccept':function(_0xb9c66){
this['acceptButton']&&(this['acceptButton']['currentAlpha']=!_0xb9c66?0.5:0x1,this['acceptButton']['disable']=!_0xb9c66?!0x0:!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.popup-pause')['requires']('game.entities.popups.popup')['defines'](function(){
EntityPopupPause=EntityPopup['extend']({
'init':function(_0x62ba6b,_0x2b0673,_0x3d7bea){
this['parent'](_0x62ba6b,_0x2b0673,_0x3d7bea),this['spawnElements']();

},'update':function(){
this['parent']();

},'spawnElements':function(){
this['panel']=ig['game']['spawnEntity'](EntityPanel,this['x'],this['y'],{

}),this['title']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'fontSize':0x87,'fontColor':'#bf8253','text':_STRINGS['Game']['Pause'],'zIndex':this['zIndex']+0x5,'fontStyle':'lucky'
}),this['iconBgm']=ig['game']['spawnEntity'](EntityIconMusic,this['x'],this['y'],{

}),this['iconSfx']=ig['game']['spawnEntity'](EntityIconSound,this['x'],this['y'],{

}),this['onoffButtonBgm']=ig['game']['spawnEntity'](EntityButtonOnoff,this['x'],this['y'],{
'controller':this['controller'],'name':'bgm'
}),this['onoffButtonSfx']=ig['game']['spawnEntity'](EntityButtonOnoff,this['x'],this['y'],{
'controller':this['controller'],'name':'sfx'
}),this['homeButton']=ig['game']['spawnEntity'](EntityButtonHome,this['x'],this['y'],{
'controller':this['controller']
}),this['continueButton']=ig['game']['spawnEntity'](EntityButtonContinue,this['x'],this['y'],{
'controller':this['controller']
}),this['replayButton']=ig['game']['spawnEntity'](EntityButtonReplay,this['x'],this['y'],{
'controller':this['controller']
}),this['panel']['setAnchoredPosition'](-this['panel']['size']['x']/0x2,-this['panel']['size']['y'],'center-middle'),this['title']['setAnchoredPosition'](0x0,this['panel']['anchoredPositionY']+0.75*this['title']['fontSize']+0x50,'center-middle'),this['iconBgm']['setAnchoredPosition'](-0x1e-this['iconBgm']['size']['x'],-0x2d-this['_posYBegin'],'center-middle'),this['iconSfx']['setAnchoredPosition'](-0x1e-this['iconSfx']['size']['x'],0x87-this['_posYBegin'],'center-middle'),this['onoffButtonBgm']['setAnchoredPosition'](0x1e,0x1e-this['onoffButtonBgm']['size']['y']/0x2-this['_posYBegin'],'center-middle'),this['onoffButtonSfx']['setAnchoredPosition'](0x1e,0x87+this['onoffButtonSfx']['size']['y']/0x2-this['_posYBegin'],'center-middle');
var _0x50ca33=this['homeButton']['size']['x']+this['continueButton']['size']['x']+this['replayButton']['size']['x']+0x3c;
this['continueButton']['setAnchoredPosition'](-_0x50ca33/0x2+0x3c+this['replayButton']['size']['x']+this['homeButton']['size']['x'],this['panel']['anchoredPositionY']+this['panel']['size']['y']-this['continueButton']['size']['y']-0x64,'center-middle'),this['homeButton']['setAnchoredPosition'](-_0x50ca33/0x2+0x1e+this['continueButton']['size']['x'],this['panel']['anchoredPositionY']+this['panel']['size']['y']-this['homeButton']['size']['y']-0x64,'center-middle'),this['replayButton']['setAnchoredPosition'](-_0x50ca33/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-this['replayButton']['size']['y']-0x64,'center-middle'),this['addElementToArray'](this['panel']),this['addElementToArray'](this['title']),this['addElementToArray'](this['iconBgm']),this['addElementToArray'](this['iconSfx']),this['addElementToArray'](this['onoffButtonBgm']),this['addElementToArray'](this['onoffButtonSfx']),this['addElementToArray'](this['homeButton']),this['addElementToArray'](this['continueButton']),this['addElementToArray'](this['replayButton']),this['controller']['pauseGame']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-pause')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPause=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-pause.png',0xb8,0xbb),'size':{
'x':0xb8,'y':0xbb
},'zIndex':0x2710,'init':function(_0x1d3e2b,_0x218c09,_0x12bdef){
this['parent'](_0x1d3e2b,_0x218c09,_0x12bdef),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'pressEffect':function(){
!ig['game']['tutorial']&&!ig['game']['GameController']['marblePathEditor']['isGameOver']&&(ig['soundHandler']['sfxPlayer']['play']('click'),this['parent']());

},'quickHandleClick':function(){
ig['game']['checkPauseGame']=!0x0,this['controller']['showPausePopup']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-speed')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSpeed=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-speed-1x.png',0xb8,0xbb),'size':{
'x':0xb8,'y':0xbb
},'zIndex':0x2710,'speedMult':{
'x1':new ig['Image']('media/graphics/sprites/buttons/button-speed-1x.png'),'x2':new ig['Image']('media/graphics/sprites/buttons/button-speed-2x.png'),'x4':new ig['Image']('media/graphics/sprites/buttons/button-speed-4x.png')
},'init':function(_0x39a1dd,_0xf6eda6,_0x43f9f3){
this['parent'](_0x39a1dd,_0xf6eda6,_0x43f9f3),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'pressEffect':function(){
ig['game']['tutorial']||(ig['soundHandler']['sfxPlayer']['play']('click'),this['parent']());

},'quickHandleClick':function(){
this['controller']['gameSpeed']['current']++,this['controller']['gameSpeed']['current']>=this['controller']['gameSpeed']['multipliers']['length']&&(this['controller']['gameSpeed']['current']=0x0);

},'draw':function(){
var _0x57ef1d=ig['system']['context'];
_0x57ef1d['save'](),_0x57ef1d['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']),_0x57ef1d['drawImage'](this['speedMult'][String('x'+this['controller']['gameSpeed']['multipliers'][this['controller']['gameSpeed']['current']])]['data'],this['pos']['x'],this['pos']['y']),_0x57ef1d['restore']();

}
}),EntityButtonSpeedPause=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-speed-pause.png',0xa5,0xb1),'size':{
'x':0xa5,'y':0xb1
},'zIndex':0x2710,'init':function(_0x178c1e,_0x68873f,_0x473f37){
this['parent'](_0x178c1e,_0x68873f,_0x473f37),this['addAnim']('on',0x1,[0x0]),this['addAnim']('off',0x1,[0x1]),this['updateImage']();

},'update':function(){
this['parent']();

},'pressEffect':function(){
ig['soundHandler']['sfxPlayer']['play']('click'),ig['game']['tutorial']||this['parent']();

},'quickHandleClick':function(){
this['controller']['gameSpeed']['unpaused']=!this['controller']['gameSpeed']['unpaused'],this['updateImage']();

},'updateImage':function(){
this['currentAnim']=this['controller']['gameSpeed']['unpaused']?this['anims']['on']:this['anims']['off'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-view')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonView=EntityButton['extend']({
'animImage':new ig['Image']('media/graphics/sprites/buttons/button-view.png'),'size':{
'x':0xb8,'y':0xbb
},'_mode':null,'init':function(_0x487ae4,_0x597ad1,_0xfe8e6){
this['parent'](_0x487ae4,_0x597ad1,_0xfe8e6),this['animSheet']=new ig['AnimationSheet'](this['animImage']['path'],this['size']['x'],this['size']['y']),this['_mode']=ig['game']['viewRanges']?'on':'off',this['addAnim']('on',0x1,[0x1]),this['addAnim']('off',0x1,[0x0]),this['currentAnim']='on'==this['_mode']?this['anims']['on']:this['anims']['off'];

},'update':function(){
this['parent']();

},'pressEffect':function(){
ig['game']['tutorial']||(ig['soundHandler']['sfxPlayer']['play']('click'),this['parent']());

},'quickHandleClick':function(){
this['parent'](),'on'==this['_mode']?(this['_mode']='off',this['currentAnim']=this['anims']['off'],ig['game']['viewRanges']=!0x1):(this['_mode']='on',this['currentAnim']=this['anims']['on'],ig['game']['viewRanges']=!0x0);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.interface.background')['requires']('impact.entity')['defines'](function(){
EntityBackground=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/interface/background.png',0x640,0x640),'size':{
'x':0x640,'y':0x640
},'sizeori':{
'x':0x640,'y':0x640
},'isEntity':!0x1,'isVisible':!0x0,'currentScaleWidAndHei':null,'_alpha':0x0,'init':function(_0x1b0337,_0x279ed7,_0x56acc8){
this['parent'](_0x1b0337,_0x279ed7,_0x56acc8),this['addAnim']('idle',0x1,[0x0]),this['initData']();

},'initData':function(){
ig['system']['width']<ig['system']['height']?this['setScale'](ig['system']['height']/this['sizeori']['y'],ig['system']['height']/this['sizeori']['y']):this['setScale'](ig['system']['width']/this['sizeori']['x'],ig['system']['width']/this['sizeori']['x']),this['currentScaleWidAndHei']=ig['system']['width']/ ig['system']['height'];

},'update':function(){
this['parent'](),ig['system']['width']/ ig['system']['height']!=this['currentScaleWidAndHei']&&(this['currentScaleWidAndHei']=ig['system']['width']/ ig['system']['height'],this['adjustAnchoredPositionButton']());

},'adjustAnchoredPositionButton':function(){
ig['system']['width']<ig['system']['height']?this['setScale'](ig['system']['height']/this['sizeori']['y'],ig['system']['height']/this['sizeori']['y']):this['setScale'](ig['system']['width']/this['sizeori']['x'],ig['system']['width']/this['sizeori']['x']),this['anchoredPositionX']=-this['size']['x']/0x2,this['anchoredPositionY']=-this['size']['y']/0x2;

},'draw':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.controller-game')['requires']('game.entities.gameplay.game-marble-path-level','game.entities.controllers.controller-layer','game.entities.controllers.controller','game.entities.popups.popup-reward','game.entities.popups.popup-game-over','game.entities.popups.popup-game-win','game.entities.popups.popup-pause','game.entities.buttons.button-pause','game.entities.buttons.button-speed','game.entities.buttons.button-view','game.entities.buttons.button-text','game.entities.text','game.entities.interface.background')['defines'](function(){
EntityControllerGame=EntityController['extend']({
'zIndex':0x2710,'_currentScore':0x0,'_isPauseGame':!0x1,'pointer':null,'startTime':0x0,'timeRemain':0x0,'drawProgress':{
'back':new ig['Image']('media/graphics/sprites/interface/progress-back.png'),'fill':new ig['Image']('media/graphics/sprites/interface/progress-fill.png'),'icon':new ig['Image']('media/graphics/sprites/interface/progress-icon.png'),'flag':new ig['Image']('media/graphics/sprites/interface/progress-flag.png')
},'drawValues':{
'health':new ig['Image']('media/graphics/sprites/interface/ui-values-health.png'),'currency':new ig['Image']('media/graphics/sprites/interface/ui-values-currency.png'),'premiums':new ig['Image']('media/graphics/sprites/interface/ui-values-premiums.png')
},'init':function(_0x4dc361,_0x3c186a,_0x36d730){
this['parent'](_0x4dc361,_0x3c186a,_0x36d730),ig['game']['GameController']=this,ig['game']['checkPauseGame']=!0x1,ig['game']['oneReady']=!0x0,ig['game']['readyRemoved']=0x0,this['initData']();

},'initData':function(){
this['loadSessionData'](),this['spawnElements'](),this['startGame']();

},'setTimeOutStartGame':function(){
0x0<this['timeRemain']&&(this['startTime']=Date['now'](),this['prepStartGame']=setTimeout(this['startGame']['bind'](this),this['timeRemain']));

},'clearTimeOutStartGame':function(){
0x0<this['timeRemain']&&(this['timeRemain']-=Date['now']()-this['startTime'],window['clearTimeout'](this['prepStartGame']));

},'startGame':function(){

},'update':function(){
this['parent']();

},'reset':function(){

},'draw':function(){
var _0x29aff2=ig['system']['context'];
_0x29aff2['save'](),_0x29aff2['translate'](0x0,0x0);
if(0x0<this['bloodEffect']){
var _0x58485e=0x0,_0x2526ec=0x0,_0x510ed1=0x0,_0x5be25e=0x0,_0x58485e=ig['system']['height']<=ig['system']['width']?0x0:-(ig['system']['height']-ig['system']['width'])/0x2,_0x2526ec=ig['system']['width']<=ig['system']['height']?0x0:-(ig['system']['width']-ig['system']['height'])/0x2,_0x510ed1=ig['system']['height']<=ig['system']['width']?ig['system']['width']:ig['system']['width']+(ig['system']['height']-ig['system']['width']),_0x5be25e=ig['system']['width']<=ig['system']['height']?ig['system']['height']:ig['system']['height']+(ig['system']['width']-ig['system']['height']),_0x1708a8=0.65*Math['sqrt']((ig['system']['width']/0x2^0x2)+(ig['system']['height']/0x2^0x2)),_0x1708a8=_0x29aff2['createRadialGradient'](ig['system']['width']/0x2,ig['system']['height']/0x2,0x0,ig['system']['width']/0x2,ig['system']['height']/0x2,0x28*_0x1708a8);
_0x1708a8['addColorStop'](0x1,'rgb(235,\x2064,\x2052,\x201)'),_0x1708a8['addColorStop'](0.3,'rgb(235,\x2064,\x2052,\x200)'),_0x29aff2['fillStyle']=_0x1708a8,_0x29aff2['globalAlpha']=0.8*(0x1<=this['bloodEffect']?0x1:0x0>=this['bloodEffect']?0x0:this['bloodEffect']),this['bloodEffect']-=0x1*ig['system']['tick'],_0x29aff2['fillRect'](_0x58485e,_0x2526ec,_0x510ed1,_0x5be25e),_0x29aff2['globalAlpha']=0x1;

}_0x29aff2['globalAlpha']=0.4,_0x29aff2['fillStyle']='black',_0x29aff2['beginPath'](),_0x29aff2['roundRect'](0x14+this['drawValues']['health']['width']/0x2-0x14,0x14+this['drawValues']['health']['height']/0x2-0x28+0x0,0x12c,0x50,0x64),_0x29aff2['fill'](),_0x29aff2['beginPath'](),_0x29aff2['roundRect'](0x14+this['drawValues']['currency']['width']/0x2-0x14,0x28+this['drawValues']['currency']['height']+this['drawValues']['currency']['height']/0x2-0x28+0x0,0x12c,0x50,0x64),_0x29aff2['fill'](),_0x29aff2['beginPath'](),_0x29aff2['roundRect'](0x14+this['drawValues']['premiums']['width']/0x2-0x14,0x28+this['drawValues']['currency']['height']+this['drawValues']['premiums']['height']+this['drawValues']['premiums']['height']/0x2-0x28+0x0,0x12c,0x50,0x64),_0x29aff2['fill'](),_0x29aff2['strokeStyle']='black',_0x29aff2['lineWidth']=0x5,_0x29aff2['beginPath'](),_0x29aff2['roundRect'](0x14+this['drawValues']['health']['width']/0x2-0x14,0x14+this['drawValues']['health']['height']/0x2-0x28+0x0,0x12c,0x50,0x64),_0x29aff2['stroke'](),_0x29aff2['beginPath'](),_0x29aff2['roundRect'](0x14+this['drawValues']['currency']['width']/0x2-0x14,0x28+this['drawValues']['currency']['height']+this['drawValues']['currency']['height']/0x2-0x28+0x0,0x12c,0x50,0x64),_0x29aff2['stroke'](),_0x29aff2['beginPath'](),_0x29aff2['roundRect'](0x14+this['drawValues']['premiums']['width']/0x2-0x14,0x28+this['drawValues']['currency']['height']+this['drawValues']['premiums']['height']+this['drawValues']['premiums']['height']/0x2-0x28+0x0,0x12c,0x50,0x64),_0x29aff2['stroke'](),_0x29aff2['globalAlpha']=0x1,this['drawValues']['health']['draw'](0x14,0x14),this['drawValues']['currency']['draw'](0x14,0x28+this['drawValues']['currency']['height']),this['drawValues']['premiums']['draw'](0x14,0x28+this['drawValues']['currency']['height']+this['drawValues']['premiums']['height']),_0x29aff2['textAlign']='center',_0x29aff2['textBaseAlign']='center',_0x1708a8=0x32,_0x29aff2['font']=_0x1708a8+'px\x20lucky',this['drawTextShadow']('\x20'+ig['game']['playerData']['health']['current']+'/'+ig['game']['playerData']['health']['max'],{
'x':this['drawValues']['health']['width']+0x14+0x8c-0x32,'y':0x14+_0x1708a8/0x3+this['drawValues']['health']['height']/0x2
},{
'back':'black','fill':'white'
},0.2*_0x1708a8,0x3),_0x1708a8=0x32,_0x29aff2['font']=_0x1708a8+'px\x20lucky',this['drawTextShadow']('\x20'+ig['game']['playerData']['currency']['gold'],{
'x':this['drawValues']['currency']['width']+0x14+0x8c-0x32,'y':0x2d+_0x1708a8/0x3+this['drawValues']['currency']['height']/0x2+this['drawValues']['health']['height']
},{
'back':'black','fill':'white'
},0.2*_0x1708a8,0x3),this['drawTextShadow']('\x20'+ig['game']['SaveData']['player']['premiums'],{
'x':this['drawValues']['currency']['width']+0x14+0x8c-0x32,'y':0x41+_0x1708a8/0x3+this['drawValues']['premiums']['height']/0x2+this['drawValues']['health']['height']+this['drawValues']['currency']['height']
},{
'back':'black','fill':'white'
},0.2*_0x1708a8,0x3),_0x1708a8=0x50,_0x29aff2['font']=_0x1708a8+'px\x20lucky',_0x29aff2['fillStyle']='#FFFFFF',_0x29aff2['textAlign']='center';
if(this['marblePathEditor']['isLevelEditor'])this['drawTextShadow']('Editor',{
'x':ig['system']['width']/0x2,'y':1.3*_0x1708a8
},{
'back':'black','fill':'white'
},0.15*_0x1708a8,0x3);
else{
_0x1708a8=0x50,_0x29aff2['font']=_0x1708a8+'px\x20lucky',_0x29aff2['fillStyle']='#FFFFFF',_0x29aff2['textAlign']='center',this['drawTextShadow'](_STRINGS['Game']['Level']+'\x20'+String(ig['game']['director']['currentLevel']-0x2),{
'x':ig['system']['width']/0x2,'y':1.3*_0x1708a8
},{
'back':'black','fill':'white'
},0.15*_0x1708a8,0x3);
for(_0x58485e=_0x5be25e=0x0;
_0x58485e<this['marblePathEditor']['wave']['max']['length'];
_0x58485e++)_0x5be25e+=this['marblePathEditor']['wave']['max'][_0x58485e];
_0x2526ec=0x0,_0x510ed1=_0x5be25e;
for(_0x58485e=0x0;
_0x58485e<this['marblePathEditor']['editor']['waves']['length'];
_0x58485e++)_0x2526ec+=this['marblePathEditor']['editor']['waves'][_0x58485e]['comp']['length'];
this['progression']['prev']=this['progression']['real'],this['progression']['real']=0x0<_0x2526ec/_0x510ed1?0x64-0x64*(_0x2526ec/_0x510ed1):0x0==_0x2526ec?0x64:0x0,this['progression']['remn']+=this['progression']['real']-this['progression']['prev'],!0x0!=ig['game']['checkPauseGame']&&(0.1<=this['progression']['remn']?(this['progression']['curr']+=this['progression']['remn']/0x32,this['progression']['remn']-=this['progression']['remn']/0x32):(this['progression']['curr']+=this['progression']['remn'],this['progression']['remn']=0x0));
var _0x2526ec=this['progression']['curr'],_0x510ed1=ig['system']['width']/0x2,_0x1708a8=0x96+_0x1708a8,_0x58485e=this['drawProgress']['back'],_0x81142b=this['drawProgress']['fill'],_0xe1eebb=this['drawProgress']['icon'],_0x5817f7=this['drawProgress']['flag'];
_0x58485e['draw'](_0x510ed1-_0x58485e['width']/0x2,_0x1708a8-_0x58485e['height']/0x2),0x0<_0x2526ec&&_0x81142b['draw'](_0x510ed1-_0x81142b['width']/0x2,_0x1708a8-_0x81142b['height']/0x2,0x0,0x0,_0x2526ec*(_0x81142b['width']/0x64),_0x81142b['height']);
for(var _0x25e287=this['marblePathEditor']['flagSpacing'],_0x5be25e=_0x81142b['width']/_0x5be25e,_0x4071cb=-_0x5817f7['width']/0x2,_0x21245b=-(0x4+_0x5817f7['height']-_0x81142b['height']/0x2),_0x58485e=0x0;
_0x58485e<_0x25e287['length'];
_0x58485e++)_0x5817f7['draw'](_0x510ed1-0x5+_0x4071cb+_0x25e287[_0x58485e]*_0x5be25e-_0x81142b['width']/0x2,_0x1708a8+_0x21245b);
_0xe1eebb['draw'](_0x510ed1-_0xe1eebb['width']/0x2-_0x81142b['width']/0x2+_0x2526ec*(_0x81142b['width']/0x64),_0x1708a8-_0xe1eebb['height']/0x2);

}_0x58485e=null==this['popupActive'],!0x0==ig['game']['oneReady']&&0x1==ig['game']['readyRemoved']&&_0x58485e&&!0x1==this['marblePathEditor']['isGameOver']&&0x0<this['marblePathEditor']['wave']['timer']&&(_0x58485e=Math['ceil'](this['marblePathEditor']['wave']['timer'])+'\x20'+_STRINGS['Game']['Timer'],_0x1708a8=0x32,_0x29aff2['textAlign']='center',_0x29aff2['fontStyle']=_0x1708a8+'px\x20lucky',_0x29aff2['strokeStyle']='black',_0x29aff2['fillStyle']='white',_0x29aff2['miterLimit']=0x2,_0x29aff2['lineJoin']='circle',_0x29aff2['lineWidth']=0.2*_0x1708a8,_0x2526ec=ig['system']['width']-_0x29aff2['measureText'](_0x58485e)['width']/0x2-0x1e,_0x510ed1=ig['system']['height']-1.1*_0x1708a8-this['readyButton']['size']['y'],_0x29aff2['strokeText'](_0x58485e,_0x2526ec,_0x510ed1),_0x29aff2['lineWidth']=0x1,_0x29aff2['fillText'](_0x58485e,_0x2526ec,_0x510ed1)),_0x29aff2['restore']();

},'drawTextShadow':function(_0x89b0b,_0x426c20,_0x2f1c04,_0x329127,_0x2850a0){
var _0x295984=ig['system']['context'];
_0x295984['strokeStyle']=_0x2f1c04['back'],_0x295984['fillStyle']=_0x2f1c04['fill'],_0x295984['miterLimit']=_0x2850a0,_0x295984['lineJoin']='circle',_0x295984['lineWidth']=_0x329127,_0x295984['strokeText'](_0x89b0b,_0x426c20['x'],_0x426c20['y']),_0x295984['lineWidth']=0x1,_0x295984['fillText'](_0x89b0b,_0x426c20['x'],_0x426c20['y']);

},'spawnElements':function(){
this['bloodEffect']=0x0,this['activeReward']={
'health':!0x0,'premium':!0x0
},this['gameSpeed']={
'unpaused':0x1,'current':0x0,'multipliers':[0x1,0x2,0x4]
},this['progression']={
'real':0x0,'prev':0x0,'remn':0x0,'curr':0x0
},this['foreground']=ig['game']['spawnEntity'](EntityControllerForeground,0x0,0x0,{
'control':this
}),this['midground']=ig['game']['spawnEntity'](EntityControllerMidground,0x0,0x0,{
'control':this
}),0x2==ig['game']['director']['currentLevel']?this['marblePathEditor']=ig['game']['spawnEntity']('EntityGameMarblePathEditor',0x0,0x0,{
'control':this
}):(this['marblePathEditor']=ig['game']['spawnEntity']('EntityGameMarblePathLevel'+String(ig['game']['director']['currentLevel']-0x2),0x0,0x0,{
'control':this
}),ig['game']['tutorialDisable']=0x3>=ig['game']['director']['currentLevel']?!0x1:!0x0,this['cameraButton']=ig['game']['spawnEntity'](EntityButtonText,this['x'],this['y'],{
'controller':this,'applyAnimSheet':'camera','zIndex':this['zIndex']+0xa,'isEntity':!0x1,'handleClick':function(){

},'quickHandleClick':function(){
ig['game']['cameraControl']['fnc_centerPos']();

}
})),this['tutorialControl']=ig['game']['spawnEntity'](EntityControllerTutorial,0x0,0x0,{

}),this['pauseButton']=ig['game']['spawnEntity'](EntityButtonPause,-ig['system']['width'],-ig['system']['height'],{
'controller':this,'zIndex':this['zIndex']+0xa,'isEntity':!0x1
}),this['speedButton']=ig['game']['spawnEntity'](EntityButtonSpeed,-ig['system']['width'],-ig['system']['height'],{
'controller':this,'zIndex':this['zIndex']+0xa,'isEntity':!0x1
}),this['rangeButton']=ig['game']['spawnEntity'](EntityButtonView,-ig['system']['width'],-ig['system']['height'],{
'controller':this,'zIndex':this['zIndex']+0xa,'isEntity':!0x1
}),this['readyButton']=ig['game']['spawnEntity'](EntityButtonText,-ig['system']['width'],-ig['system']['height'],{
'controller':this,'zIndex':this['zIndex']+0xa,'isEntity':!0x1,'text':_STRINGS['Game']['Ready'],'callback':function(){
if(!ig['game']['GameController']['marblePathEditor']['isGameOver']){
var _0x494d5e=ig['game']['getEntitiesByType'](EntityControllerTutorial)[0x0];
_0x494d5e&&_0x494d5e['kill'](),0x0<this['controller']['marblePathEditor']['wave']['timer']?(this['disable']=!0x0,console['log']('Wave\x20started'),this['controller']['marblePathEditor']['wave']['timer']=0x0):console['log']('Wave\x20is\x20currently\x20attacking'),!0x0==ig['game']['oneReady']&&0x0==ig['game']['readyRemoved']&&(ig['game']['readyRemoved']=0x1);

}
},'updateExtra':function(){
ig['game']['GameController']['marblePathEditor']['isGameOver']||(0x0<ig['game']['getEntitiesByType'](EntityGameMarble)['length']||null!=ig['game']['GameController']['popupActive']?this['disable']=!0x0:!0x1==ig['game']['tutorial']&&(this['disable']=!0x1));

}
}),this['buttonPlace']={
'ready':{
'x':0x0,'y':0x0
},'center':{
'x':0x0,'y':0x0
}
},this['buttonPlace']['ready']={
'x':-(this['readyButton']['size']['x']+0x14),'y':-(this['readyButton']['size']['y']+0x14)
},this['readyButton']['setAnchoredPosition'](this['buttonPlace']['ready']['x'],this['buttonPlace']['ready']['y'],'bottom-right'),this['pauseButton']['setAnchoredPosition'](-(this['pauseButton']['size']['x']+0x14),0x14,'top-right'),this['pauseButton']['setScale'](0x1,0x1),this['speedButton']['setAnchoredPosition'](0x14,-(this['speedButton']['size']['y']+0x14),'bottom-left'),this['speedButton']['setScale'](0x1,0x1),this['rangeButton']['setAnchoredPosition'](0x14+this['speedButton']['size']['x']+0x14,-(this['rangeButton']['size']['y']+0x14),'bottom-left'),this['rangeButton']['setScale'](0x1,0x1),this['cameraButton']&&(this['buttonPlace']['center']={
'x':0x14+this['speedButton']['size']['x']+0x14+this['rangeButton']['size']['x']+0x14,'y':-(this['cameraButton']['size']['y']+0x14)
},this['cameraButton']['setAnchoredPosition'](this['buttonPlace']['center']['x'],this['buttonPlace']['center']['y'],'bottom-left'),this['addButtonToArray'](this['cameraButton'])),this['addButtonToArray'](this['pauseButton']),this['addButtonToArray'](this['speedButton']),this['addButtonToArray'](this['rangeButton']),this['addButtonToArray'](this['readyButton']),ig['game']['sortEntitiesDeferred']();

},'speedMultiplier':function(){
return this['gameSpeed']['multipliers'][this['gameSpeed']['current']]*this['gameSpeed']['unpaused'];

},'tweenShow':function(_0x49e1d5){
_0x49e1d5['tween']({
'fontSize':0x64
},0.35,{
'onComplete':function(){
_0x49e1d5['tween']({
'fontSize':0x1
},0.5,{
'onComplete':function(){
_0x49e1d5['kill']();

}['bind'](_0x49e1d5),'delay':0x1,'easing':ig['Tween']['Easing']['Back']['EaseIn']
})['start']();

}['bind'](_0x49e1d5),'delay':0x0,'easing':ig['Tween']['Easing']['Back']['EaseIn']
})['start']();

},'makeBlur':function(_0x1c28b1,_0x33b63c,_0x35e2b6){
_0x1c28b1['tween']({
'globalAlpha':0x0
},_0x33b63c,{
'onUpdate':function(){
_0x1c28b1['globalAlpha']=this['globalAlpha'];

}['bind'](_0x1c28b1),'onComplete':function(){
_0x1c28b1['kill']();

}['bind'](_0x1c28b1),'delay':_0x35e2b6,'easing':ig['Tween']['Easing']['Back']['EaseIn']
})['start']();

},'gameOver':function(){
ig['game']['score']=this['_currentScore'];

},'saveSessionData':function(){
console['log']('Game\x20saved'),ig['game']['sessionData']['unlocks']=ig['SaveData']['unlocks'],ig['game']['save']('unlocks',ig['game']['sessionData']['unlocks']),ig['game']['sessionData']['premiums']=ig['SaveData']['player']['premiums'],ig['game']['save']('premiums',ig['game']['sessionData']['premiums']);

},'loadSessionData':function(){
console['log']('Game\x20loaded'),ig['game']['sessionData']['unlocks']&&(ig['SaveData']['unlocks']=ig['game']['sessionData']['unlocks']),ig['game']['sessionData']['premiums']&&(ig['SaveData']['player']['premiums']=ig['game']['sessionData']['premiums']);

},'showPausePopup':function(){
this['pausePopup']=ig['game']['spawnEntity'](EntityPopupPause,0x64,0x64,{
'controller':this,'zIndex':0xf423f
}),this['popupActive']='pause',this['pausePopup']['showPopup'](),this['disableAllButtons'](),this['clearTimeOutStartGame']();

},'hidePausePopup':function(){
ig['game']['checkPauseGame']=!0x1,this['enableAllbuttons'](),this['pausePopup']&&(this['pausePopup']['hidePopup'](),this['popupActive']=null),this['setTimeOutStartGame']();

},'showRewardPopup':function(){
ig['game']['checkPauseGame']=!0x0,this['rewardPopup']=ig['game']['spawnEntity'](EntityPopupReward,0x64,0x64,{
'controller':this,'zIndex':0xf423f
}),this['popupActive']='reward',this['rewardPopup']['showPopup'](),this['disableAllButtons'](),this['clearTimeOutStartGame']();

},'hideRewardPopup':function(){
ig['game']['checkPauseGame']=!0x1,this['enableAllbuttons'](),this['rewardPopup']&&(this['rewardPopup']['hidePopup'](),this['popupActive']=null),this['setTimeOutStartGame']();

},'showGameOverPopup':function(){
ig['game']['checkPauseGame']=!0x0,ig['soundHandler']['sfxPlayer']['play']('gameOver'),this['gameOverPopup']=ig['game']['spawnEntity'](EntityPopupGameOver,0x64,0x64,{
'controller':this,'zIndex':0xf423f
}),this['popupActive']='gameOver',this['gameOverPopup']['showPopup'](),this['disableAllButtons'](),this['clearTimeOutStartGame']();

},'hideGameOverPopup':function(){
ig['game']['checkPauseGame']=!0x1,this['enableAllbuttons'](),this['gameOverPopup']&&(this['gameOverPopup']['hidePopup'](),this['popupActive']=null),this['setTimeOutStartGame']();

},'showGameWinPopup':function(){
ig['game']['checkPauseGame']=!0x0,ig['soundHandler']['sfxPlayer']['play']('gameWin'),this['gameOverPopup']=ig['game']['spawnEntity'](EntityPopupGameWin,0x64,0x64,{
'controller':this,'zIndex':0xf423f
}),this['popupActive']='gameWin',this['gameOverPopup']['showPopup'](),this['disableAllButtons'](),this['clearTimeOutStartGame']();

},'hideGameWinPopup':function(){
ig['game']['checkPauseGame']=!0x1,this['enableAllbuttons'](),this['gameOverPopup']&&(this['gameOverPopup']['hidePopup'](),this['popupActive']=null),this['setTimeOutStartGame']();

},'pauseGame':function(){

},'resumeGame':function(){

},'showRewardedVideoAd':function(_0x3b9662){
this['itemReward']=_0x3b9662,this['successCallback']();

},'successCallback':function(){
var _0x1a7641=this['itemReward'];
console['log']('Ad\x20playback\x20success');
switch(_0x1a7641['type']){
case'health':this['hideRewardPopup'](),this['activeReward']['health']-=0x1,-0x1==_SETTINGS['RewardedVideo']['Revives']&&(this['activeReward']['health']=-0x1),this['marblePathEditor']['isGameOver']=!0x1,ig['game']['playerData']['health']['current']+=_0x1a7641['amount'];
break;
case'premium':if(this['activeReward']['premium']=!0x1,ig['SaveData']['player']['premiums']+=_0x1a7641['amount'],this['saveSessionData'](),_0x1a7641=ig['game']['getEntitiesByType'](EntityPopupGameWin)[0x0])_0x1a7641['endLevelReward']['current']+=_0x1a7641['endLevelReward']['addition'];

}
},'failedCallback':function(){
console['log']('Ad\x20playback\x20failed');

}
}),EntityDrops=ig['Entity']['extend']({
'init':function(_0x128f88,_0x35aa0f,_0xe3849b){
this['parent'](_0x128f88,_0x35aa0f,_0xe3849b),this['deathAlpha']=0x1,this['setAnchoredPosition'](this['pos']['x']-ig['system']['width']/0x2,this['pos']['y']-ig['system']['height']/0x2,'center');

},'draw':function(){
if(0x0<this['deathAlpha']){
if(this['anchoredPositionY']-=0x64*ig['system']['tick'],this['deathAlpha']-=0x1*ig['system']['tick'],!(0x0>=this['deathAlpha'])){
var _0x8584d8=ig['system']['context'];
_0x8584d8['save'](),_0x8584d8['translate'](-ig['game']['screen']['x']+this['pos']['x']+this['size']['x']/0x2,-ig['game']['screen']['y']+this['pos']['y']+this['size']['y']/0x2),_0x8584d8['globalAlpha']=0x1<=this['deathAlpha']?0x1:this['deathAlpha'],_0x8584d8['fillStyle']='white',_0x8584d8['textAlign']='center',_0x8584d8['textBaseAlign']='center',_0x8584d8['font']='80px\x20lucky',ig['ModText']['drawTextAndImage']([{
'front':'white','back':'black'
},String('+'+this['value']['amount']),{
'image':this['value']['image'],'scale':{
'x':this['value']['image']['width'],'y':this['value']['image']['height']
}
}],0x0,0x0,{
'alignParagraph':'center'
}),_0x8584d8['globalAlpha']=0x1,_0x8584d8['restore']();

}
}else this['kill']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.level1')['requires']('impact.image','game.entities.controllers.controller-game')['defines'](function(){
Level1={
'entities':[{
'type':'EntityControllerGame','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.levels.level2')['requires']('impact.image','game.entities.controllers.controller-game')['defines'](function(){
Level2={
'entities':[{
'type':'EntityControllerGame','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.levels.level3')['requires']('impact.image','game.entities.controllers.controller-game')['defines'](function(){
Level3={
'entities':[{
'type':'EntityControllerGame','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x29baa,_0x19a50e,_0x3ed3a3){
this['parent'](_0x29baa,_0x19a50e,_0x3ed3a3),console['log']('Opening\x20v1.0.4'),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['logoCacheSize']=Math['round'](0x2*logoSize),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x37860a,_0x3e22e0,_0x965464,_0x2a9657,_0x3f5bac){
return _0x37860a={
'x':_0x3e22e0,'y':_0x965464,'width':_0x2a9657,'height':_0x3f5bac,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x37860a
},this['objects']['push'](_0x37860a),_0x37860a;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x1c90f9=ig['system']['tick'];
_0x1c90f9>0x1/0x3c&&(_0x1c90f9=0x1/0x3c),this['updateLocalTween'](_0x1c90f9),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x576009){

}
},'addLocalDelayedCall':function(_0xaf541c,_0x2e5622){
this['addLocalTweenTo'](null,{

},_0xaf541c,this['easeNone'],0x0,_0x2e5622);

},'addLocalTweenTo':function(_0x1a88a3,_0x1b40a5,_0x1ba3b2,_0x32aa3a,_0xb477c6,_0x295714){
'undefined'==typeof _0xb477c6&&(_0xb477c6=0x0),'undefined'==typeof _0x32aa3a&&(_0x32aa3a=this['easeNone']),'undefined'==typeof _0x295714&&(_0x295714=null),_0x1ba3b2={
'obj':_0x1a88a3,'endProperties':_0x1b40a5,'duration':_0x1ba3b2,'easing':_0x32aa3a,'delay':_0xb477c6,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x295714
};
for(var _0x584861 in _0x1b40a5)Object['hasOwnProperty']['call'](_0x1b40a5,_0x584861)&&(_0x1ba3b2['startProperties'][_0x584861]=_0x1a88a3[_0x584861],_0x1ba3b2['deltaProperties'][_0x584861]=_0x1b40a5[_0x584861]-_0x1a88a3[_0x584861]);
this['localTweens']['push'](_0x1ba3b2);

},'updateLocalTween':function(_0x223bbd){
for(var _0xdbb91e=0x0;
_0xdbb91e<this['localTweens']['length'];
_0xdbb91e++){
var _0x3c6c88=this['localTweens'][_0xdbb91e];
if(0x0<_0x3c6c88['delay'])_0x3c6c88['delay']-=_0x223bbd;
else{
_0x3c6c88['elapsed']+=_0x223bbd;
for(var _0x491d56 in _0x3c6c88['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x3c6c88['deltaProperties'],_0x491d56)){
var _0x3915b4=_0x3c6c88['deltaProperties'][_0x491d56],_0x3f097a=_0x3c6c88['startProperties'][_0x491d56],_0x565487=_0x3c6c88['easing'],_0x5be48d=_0x3c6c88['elapsed']/_0x3c6c88['duration'];
0x1<_0x5be48d&&(_0x5be48d=0x1),_0x5be48d=_0x565487(_0x5be48d),_0x3c6c88['obj'][_0x491d56]=_0x3f097a+_0x3915b4*_0x5be48d;

}if(_0x3c6c88['elapsed']>=_0x3c6c88['duration']&&(this['localTweens']['splice'](_0xdbb91e,0x1),_0xdbb91e--,_0x3c6c88['onComplete']))_0x3c6c88['onComplete']();

}
}
},'quadOut':function(_0x6b4442){
return-_0x6b4442*(_0x6b4442-0x2);

},'quartOut':function(_0x3f718d){
return-(--_0x3f718d*_0x3f718d*_0x3f718d*_0x3f718d-0x1);

},'backOut':function(_0x16e06c){
return(_0x16e06c-=0x1)*_0x16e06c*(2.70158*_0x16e06c+1.70158)+0x1;

},'easeNone':function(_0x2d86e2){
return _0x2d86e2;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x4e6255=ig['system']['context'];
_0x4e6255['fillStyle']='#ffffff',_0x4e6255['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x4e6255=0x0;
_0x4e6255<this['objects']['length'];
_0x4e6255++){
var _0x171e1c=this['objects'][_0x4e6255];
0x1<_0x171e1c['alpha']&&(_0x171e1c['alpha']=0x1);
if(0x0!=_0x171e1c['scaleX']&&0x0!=_0x171e1c['scaleY']&&0x0<_0x171e1c['alpha'])this[_0x171e1c['drawFunctionName']](_0x171e1c);

}
}
},'drawLogoShield':function(_0x444409){
if(!this['logoCanvas']){
this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=this['logoCacheSize'],this['logoCanvas']['height']=this['logoCacheSize'];
var _0xacf4fa=this['logoCanvas']['getContext']('2d'),_0x549251=this['logoCacheSize'],_0x5e5d9d=this['logoCacheSize'],_0x1bf204=0x0,_0x3561b8=0x0;
_0xacf4fa['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0xacf4fa['save'](),_0xacf4fa['fillStyle']='#e35026',_0xacf4fa['beginPath'](),_0xacf4fa['moveTo'](_0x1bf204+0.06*_0x549251,_0x3561b8),_0xacf4fa['lineTo'](_0x1bf204+0.94*_0x549251,_0x3561b8),_0xacf4fa['lineTo'](_0x1bf204+0.86*_0x549251,_0x3561b8+0.89*_0x5e5d9d),_0xacf4fa['lineTo'](_0x1bf204+0.5*_0x549251,_0x3561b8+_0x5e5d9d),_0xacf4fa['lineTo'](_0x1bf204+0.14*_0x549251,_0x3561b8+0.89*_0x5e5d9d),_0xacf4fa['closePath'](),_0xacf4fa['fill'](),_0xacf4fa['fillStyle']='#ee652b',_0xacf4fa['beginPath'](),_0xacf4fa['moveTo'](_0x1bf204+0.5*_0x549251,_0x3561b8+0.07*_0x5e5d9d),_0xacf4fa['lineTo'](_0x1bf204+0.86*_0x549251,_0x3561b8+0.07*_0x5e5d9d),_0xacf4fa['lineTo'](_0x1bf204+0.79*_0x549251,_0x3561b8+0.84*_0x5e5d9d),_0xacf4fa['lineTo'](_0x1bf204+0.5*_0x549251,_0x3561b8+0.92*_0x5e5d9d),_0xacf4fa['closePath'](),_0xacf4fa['fill'](),_0xacf4fa['restore']();

}_0x549251=_0x444409['width']*_0x444409['scaleX'],_0x5e5d9d=_0x444409['height']*_0x444409['scaleY'],_0x1bf204=ig['system']['width']/0x2+_0x444409['x']-_0x549251/0x2,_0x3561b8=ig['system']['height']/0x2+_0x444409['y']-_0x5e5d9d/0x2,_0xacf4fa=ig['system']['context'],_0xacf4fa['globalAlpha']=_0x444409['alpha'],_0xacf4fa['drawImage'](this['logoCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0x1bf204,_0x3561b8,_0x549251,_0x5e5d9d),_0xacf4fa['globalAlpha']=0x1;

},'drawLetterM':function(_0x1d0a9c){
if(!this['mCanvas']){
this['mCanvas']=ig['$new']('canvas'),this['mCanvas']['width']=this['logoCacheSize'],this['mCanvas']['height']=this['logoCacheSize'];
var _0x22932d=this['mCanvas']['getContext']('2d'),_0x774593=this['logoCacheSize'],_0x522048=this['logoCacheSize'],_0x4aace7=0x0,_0x5230cd=0x0;
_0x22932d['save'](),_0x22932d['fillStyle']='#ffffff',_0x22932d['beginPath'](),_0x22932d['moveTo'](_0x4aace7+0.25*_0x774593,_0x5230cd+0.2*_0x522048),_0x22932d['lineTo'](_0x4aace7+0.4*_0x774593,_0x5230cd+0.2*_0x522048),_0x22932d['lineTo'](_0x4aace7+0.5*_0x774593,_0x5230cd+0.37*_0x522048),_0x22932d['lineTo'](_0x4aace7+0.6*_0x774593,_0x5230cd+0.2*_0x522048),_0x22932d['lineTo'](_0x4aace7+0.75*_0x774593,_0x5230cd+0.2*_0x522048),_0x22932d['lineTo'](_0x4aace7+0.75*_0x774593,_0x5230cd+0.7*_0x522048),_0x22932d['lineTo'](_0x4aace7+0.6*_0x774593,_0x5230cd+0.7*_0x522048),_0x22932d['lineTo'](_0x4aace7+0.6*_0x774593,_0x5230cd+0.45*_0x522048),_0x22932d['lineTo'](_0x4aace7+0.5*_0x774593,_0x5230cd+0.63*_0x522048),_0x22932d['lineTo'](_0x4aace7+0.4*_0x774593,_0x5230cd+0.45*_0x522048),_0x22932d['lineTo'](_0x4aace7+0.4*_0x774593,_0x5230cd+0.7*_0x522048),_0x22932d['lineTo'](_0x4aace7+0.25*_0x774593,_0x5230cd+0.7*_0x522048),_0x22932d['closePath'](),_0x22932d['fill'](),_0x22932d['restore']();

}_0x22932d=ig['system']['context'],_0x774593=_0x1d0a9c['width']*_0x1d0a9c['scaleX'],_0x522048=_0x1d0a9c['height']*_0x1d0a9c['scaleY'],_0x4aace7=ig['system']['width']/0x2+_0x1d0a9c['x']-_0x774593/0x2,_0x5230cd=ig['system']['height']/0x2+_0x1d0a9c['y']-_0x522048/0x2,_0x22932d['globalAlpha']=_0x1d0a9c['alpha'],_0x22932d['drawImage'](this['mCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0x4aace7,_0x5230cd,_0x774593,_0x522048),_0x22932d['globalAlpha']=0x1;

},'drawText':function(_0x1f3f8b){
if(ig['splashLogoFontLoaded']){
var _0x552669=ig['system']['context'],_0x4963d0=_0x1f3f8b['height']*_0x1f3f8b['scaleY'],_0x870cdd=ig['system']['width']/0x2+_0x1f3f8b['x'],_0x5bbc32=ig['system']['height']/0x2+_0x1f3f8b['y'];
_0x552669['save'](),_0x552669['globalAlpha']=_0x1f3f8b['alpha'],_0x1f3f8b=Math['round'](0x73/0x98*_0x4963d0);
var _0x3fa11b=Math['round'](0x3e/0x98*_0x4963d0);
_0x552669['textAlign']='left',_0x552669['fillStyle']='#316198',_0x552669['font']=_0x1f3f8b+'px\x20logofont',_0x552669_0x552669['font']=_0x3fa11b+'px\x20logofont',_0x552669['fillText']('HTML5\x20gaming\x20solutions',_0x870cdd-0.02*_0x3fa11b,_0x5bbc32+_0x4963d0-0.1*_0x3fa11b),_0x552669['globalAlpha']=0x1,_0x552669['restore']();

}
},'drawCover':function(_0x47d6b0){
var _0x83b9f3=ig['system']['context'],_0x560c8e=ig['system']['width']/0x2+_0x47d6b0['x'],_0x105209=ig['system']['height']/0x2+_0x47d6b0['y'];
_0x83b9f3['save'](),_0x83b9f3['globalAlpha']=_0x47d6b0['alpha'],_0x83b9f3['fillStyle']='#ffffff',_0x83b9f3['fillRect'](_0x560c8e-ig['system']['width']/0x2,_0x105209-this['logoCacheSize']/0x2,ig['system']['width']/0x2,this['logoCacheSize']),_0x83b9f3['globalAlpha']=0x1,_0x83b9f3['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x4f141d=function(_0x406c43,_0x55b991){
document['addEventListener']?_0x406c43['addEventListener']('scroll',_0x55b991,!0x1):_0x406c43['attachEvent']('scroll',_0x55b991);

},_0x2919d4=function(_0xf6247f){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0xf6247f)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x4bcaa=function(_0x4f468e,_0x2885cf){
_0x4f468e['a']['style']['cssText']='max-width:none;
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
font:'+_0x2885cf+';
';

},_0x34369e=function(_0x523474){
var _0x1d234b=_0x523474['a']['offsetWidth'],_0xc05803=_0x1d234b+0x64;
return _0x523474['f']['style']['width']=_0xc05803+'px',_0x523474['c']['scrollLeft']=_0xc05803,_0x523474['b']['scrollLeft']=_0x523474['b']['scrollWidth']+0x64,_0x523474['g']!==_0x1d234b?(_0x523474['g']=_0x1d234b,!0x0):!0x1;

},_0x4f9a04=function(_0x2156c1,_0x1b3659){
function _0x114bfc(){
var _0x47956f=_0x1925cf;
_0x34369e(_0x47956f)&&_0x47956f['a']['parentNode']&&_0x1b3659(_0x47956f['g']);

}var _0x1925cf=_0x2156c1;
_0x4f141d(_0x2156c1['b'],_0x114bfc),_0x4f141d(_0x2156c1['c'],_0x114bfc),_0x34369e(_0x2156c1);

},_0x4e2a43=function(_0x1b87ec,_0x4c9269){
var _0x250485=_0x4c9269||{

};
this['family']=_0x1b87ec,this['style']=_0x250485['style']||'normal',this['weight']=_0x250485['weight']||'normal',this['stretch']=_0x250485['stretch']||'normal';

},_0x393acd=function(){
return null===_0x35f2d7&&(_0x35f2d7=!!document['fonts']),_0x35f2d7;

},_0x20f13a=function(){
if(null===_0x31a72d){
var _0x1e04ca=document['createElement']('div');
try{
_0x1e04ca['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x1d4ffc){

}_0x31a72d=''!==_0x1e04ca['style']['font'];

}return _0x31a72d;

},_0x1f2618=function(_0x48a321,_0x13aa72){
return[_0x48a321['style'],_0x48a321['weight'],_0x20f13a()?_0x48a321['stretch']:'','100px',_0x13aa72]['join']('\x20');

},_0x255cb7=null,_0xa51264=null,_0x31a72d=null,_0x35f2d7=null;
_0x4e2a43['prototype']['load']=function(_0x32c094,_0x522bab){
var _0x563e71=this,_0x3f8e09=_0x32c094||'BESbswy',_0x2f73e8=0x0,_0x4b40ae=_0x522bab||0xbb8,_0x5b6fe4=new Date()['getTime']();
return new Promise(function(_0x2c7e2b,_0x28ce22){
var _0x28000c;
if(_0x28000c=_0x393acd())null===_0xa51264&&(_0x393acd()&&/Apple/['test'](window['navigator']['vendor'])?(_0x28000c=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0xa51264=!!_0x28000c&&0x25b>parseInt(_0x28000c[0x1],0xa)):_0xa51264=!0x1),_0x28000c=!_0xa51264;
if(_0x28000c){
_0x28000c=new Promise(function(_0x963b25,_0x417f92){
function _0x67db37(){
new Date()['getTime']()-_0x5b6fe4>=_0x4b40ae?_0x417f92(Error(''+_0x4b40ae+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x1f2618(_0x563e71,'\x22'+_0x563e71['family']+'\x22'),_0x3f8e09)['then'](function(_0x501c16){
0x1<=_0x501c16['length']?_0x963b25():setTimeout(_0x67db37,0x19);

},_0x417f92);

}_0x67db37();

});
var _0x375410=new Promise(function(_0xc01ba5,_0x42550a){
_0x2f73e8=setTimeout(function(){
_0x42550a(Error(''+_0x4b40ae+'ms\x20timeout\x20exceeded'));

},_0x4b40ae);

});
Promise['race']([_0x375410,_0x28000c])['then'](function(){
clearTimeout(_0x2f73e8),_0x2c7e2b(_0x563e71);

},_0x28ce22);

}else{
var _0x5d6f30=function(){
function _0x49fd60(){
var _0x215b29;
if(_0x215b29=-0x1!=_0x3bf249&&-0x1!=_0x4f7e3c||-0x1!=_0x3bf249&&-0x1!=_0x398cf9||-0x1!=_0x4f7e3c&&-0x1!=_0x398cf9)(_0x215b29=_0x3bf249!=_0x4f7e3c&&_0x3bf249!=_0x398cf9&&_0x4f7e3c!=_0x398cf9)||(null===_0x255cb7&&(_0x215b29=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x255cb7=!!_0x215b29&&(0x218>parseInt(_0x215b29[0x1],0xa)||0x218===parseInt(_0x215b29[0x1],0xa)&&0xb>=parseInt(_0x215b29[0x2],0xa))),_0x215b29=_0x255cb7&&(_0x3bf249==_0xedf0f&&_0x4f7e3c==_0xedf0f&&_0x398cf9==_0xedf0f||_0x3bf249==_0xe58003&&_0x4f7e3c==_0xe58003&&_0x398cf9==_0xe58003||_0x3bf249==_0x1ac34c&&_0x4f7e3c==_0x1ac34c&&_0x398cf9==_0x1ac34c)),_0x215b29=!_0x215b29;
_0x215b29&&(_0x19fb3c['parentNode']&&_0x19fb3c['parentNode']['removeChild'](_0x19fb3c),clearTimeout(_0x2f73e8),_0x2c7e2b(_0x563e71));

}function _0x291e88(){
if(new Date()['getTime']()-_0x5b6fe4>=_0x4b40ae)_0x19fb3c['parentNode']&&_0x19fb3c['parentNode']['removeChild'](_0x19fb3c),_0x28ce22(Error(''+_0x4b40ae+'ms\x20timeout\x20exceeded'));
else{
var _0xff1e89=document['hidden'];
if(!0x0===_0xff1e89||void 0x0===_0xff1e89)_0x3bf249=_0x22ee51['a']['offsetWidth'],_0x4f7e3c=_0x448ac4['a']['offsetWidth'],_0x398cf9=_0x703874['a']['offsetWidth'],_0x49fd60();
_0x2f73e8=setTimeout(_0x291e88,0x32);

}
}var _0x22ee51=new _0x2919d4(_0x3f8e09),_0x448ac4=new _0x2919d4(_0x3f8e09),_0x703874=new _0x2919d4(_0x3f8e09),_0x3bf249=-0x1,_0x4f7e3c=-0x1,_0x398cf9=-0x1,_0xedf0f=-0x1,_0xe58003=-0x1,_0x1ac34c=-0x1,_0x19fb3c=document['createElement']('div');
_0x19fb3c['dir']='ltr',_0x4bcaa(_0x22ee51,_0x1f2618(_0x563e71,'sans-serif')),_0x4bcaa(_0x448ac4,_0x1f2618(_0x563e71,'serif')),_0x4bcaa(_0x703874,_0x1f2618(_0x563e71,'monospace')),_0x19fb3c['appendChild'](_0x22ee51['a']),_0x19fb3c['appendChild'](_0x448ac4['a']),_0x19fb3c['appendChild'](_0x703874['a']),document['body']['appendChild'](_0x19fb3c),_0xedf0f=_0x22ee51['a']['offsetWidth'],_0xe58003=_0x448ac4['a']['offsetWidth'],_0x1ac34c=_0x703874['a']['offsetWidth'],_0x291e88(),_0x4f9a04(_0x22ee51,function(_0x25c7d1){
_0x3bf249=_0x25c7d1,_0x49fd60();

}),_0x4bcaa(_0x22ee51,_0x1f2618(_0x563e71,'\x22'+_0x563e71['family']+'\x22,sans-serif')),_0x4f9a04(_0x448ac4,function(_0x232968){
_0x4f7e3c=_0x232968,_0x49fd60();

}),_0x4bcaa(_0x448ac4,_0x1f2618(_0x563e71,'\x22'+_0x563e71['family']+'\x22,serif')),_0x4f9a04(_0x703874,function(_0x4dce74){
_0x398cf9=_0x4dce74,_0x49fd60();

}),_0x4bcaa(_0x703874,_0x1f2618(_0x563e71,'\x22'+_0x563e71['family']+'\x22,monospace'));

};
document['body']?_0x5d6f30():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x341c55(){
document['removeEventListener']('DOMContentLoaded',_0x341c55),_0x5d6f30();

}):document['attachEvent']('onreadystatechange',function _0x15435a(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x15435a),_0x5d6f30();

});

}
});

},'object'===typeof module?module['exports']=_0x4e2a43:(window['FontFaceObserver']=_0x4e2a43,window['FontFaceObserver']['prototype']['load']=_0x4e2a43['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x4e2a43=document['createElement']('style'),_0x4e2a43['type']='text/css',_0x4e2a43['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x4e2a43),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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
'btnImage':new ig['Image']('media/graphics/sprites/buttons/button-play.png'),'init':function(_0x5d0a9d,_0x344441,_0xcbd72d){
this['parent'](_0x5d0a9d,_0x344441,_0xcbd72d);

},'update':function(){
this['parent']();

},'pressEffect':function(){
ig['soundHandler']['sfxPlayer']['play']('click'),this['parent']();

},'handleClick':function(){
this['controller']['showLevelSelectPopup']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-settings')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSettings=EntityButton['extend']({
'btnImage':new ig['Image']('media/graphics/sprites/buttons/button-settings.png'),'init':function(_0x5b35ee,_0xd3f030,_0x4b9606){
this['parent'](_0x5b35ee,_0xd3f030,_0x4b9606);

},'update':function(){
this['parent']();

},'pressEffect':function(){
ig['soundHandler']['sfxPlayer']['play']('click'),this['parent']();

},'handleClick':function(){
this['controller']['showSettingsPopup']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-moregames')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-moregames.png',0xb8,0xbb),'size':{
'x':0xb8,'y':0xbb
},'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x3ba115,_0x5914b0,_0x48b737){
this['parent'](_0x3ba115,_0x5914b0,_0x48b737),ig['global']['wm']||(this['div_layer_name']=_0x48b737['div_layer_name']?_0x48b737['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['animSheet'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x319067=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x319067&&ig['domHandler']['show'](_0x319067);

},'hide':function(){
var _0x474d7e=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x474d7e&&ig['domHandler']['hide'](_0x474d7e);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.popup-settings')['requires']('game.entities.popups.popup')['defines'](function(){
EntityPopupSettings=EntityPopup['extend']({
'init':function(_0x410ae0,_0x26832b,_0x4d55c6){
this['parent'](_0x410ae0,_0x26832b,_0x4d55c6),this['spawnElements']();

},'update':function(){
this['parent']();

},'spawnElements':function(){
this['panel']=ig['game']['spawnEntity'](EntityPanel,this['x'],this['y'],{

}),this['title']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'fontSize':0x87,'fontColor':'#bf8253','text':_STRINGS['Game']['Settings'],'zIndex':this['zIndex']+0x5,'fontStyle':'lucky'
}),this['iconBgm']=ig['game']['spawnEntity'](EntityIconMusic,this['x'],this['y'],{

}),this['iconSfx']=ig['game']['spawnEntity'](EntityIconSound,this['x'],this['y'],{

}),this['onoffButtonBgm']=ig['game']['spawnEntity'](EntityButtonOnoff,this['x'],this['y'],{
'controller':this['controller'],'name':'bgm'
}),this['onoffButtonSfx']=ig['game']['spawnEntity'](EntityButtonOnoff,this['x'],this['y'],{
'controller':this['controller'],'name':'sfx'
}),this['homeButton']=ig['game']['spawnEntity'](EntityButtonHome,this['x'],this['y'],{
'controller':this['controller']
}),this['panel']['setAnchoredPosition'](-this['panel']['size']['x']/0x2,-this['panel']['size']['y'],'center-middle'),this['title']['setAnchoredPosition'](0x0,this['panel']['anchoredPositionY']+0.75*this['title']['fontSize']+0x50,'center-middle'),this['iconBgm']['setAnchoredPosition'](-0x1e-this['iconBgm']['size']['x'],-0x2d-this['_posYBegin'],'center-middle'),this['iconSfx']['setAnchoredPosition'](-0x1e-this['iconSfx']['size']['x'],0x87-this['_posYBegin'],'center-middle'),this['onoffButtonBgm']['setAnchoredPosition'](0x1e,0x1e-this['onoffButtonBgm']['size']['y']/0x2-this['_posYBegin'],'center-middle'),this['onoffButtonSfx']['setAnchoredPosition'](0x1e,0x87+this['onoffButtonSfx']['size']['y']/0x2-this['_posYBegin'],'center-middle'),this['homeButton']['setAnchoredPosition'](-this['homeButton']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-this['homeButton']['size']['y']-0x64,'center-middle'),this['addElementToArray'](this['panel']),this['addElementToArray'](this['title']),this['addElementToArray'](this['iconBgm']),this['addElementToArray'](this['iconSfx']),this['addElementToArray'](this['onoffButtonBgm']),this['addElementToArray'](this['onoffButtonSfx']),this['addElementToArray'](this['homeButton']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-level')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonLevel=EntityButton['extend']({
'btnImage':new ig['Image']('media/graphics/sprites/buttons/button-blank2.png'),'init':function(_0x35d35f,_0x4d80f8,_0x146840){
this['parent'](_0x35d35f,_0x4d80f8,_0x146840);

},'update':function(){
this['parent']();

},'pressEffect':function(){
this['locked']||(ig['soundHandler']['sfxPlayer']['play']('click'),this['parent']());

},'handleClick':function(){
ig['game']['director']['jumpTo'](ig['game']['director']['levels'][this['buttonLevel']+0x3]);

},'draw':function(){
this['parent']();
var _0x443b5b=ig['system']['context'];
_0x443b5b['fillStyle']='black',_0x443b5b['textAlign']='center',_0x443b5b['font']='40px\x20robotoBlack;
';
var _0x29088c='X';
this['locked']||(_0x29088c=String(this['buttonLevel']+0x1)),_0x443b5b['fillText'](_0x29088c,this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2+0x28);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-close')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonClose=EntityButton['extend']({
'btnImage':new ig['Image']('media/graphics/sprites/buttons/button-close.png'),'init':function(_0x25ab6f,_0x23b0a6,_0x4c0001){
this['parent'](_0x25ab6f,_0x23b0a6,_0x4c0001);

},'update':function(){
this['parent']();

},'pressEffect':function(){
this['locked']||(ig['soundHandler']['sfxPlayer']['play']('click'),this['parent']());

},'handleClick':function(){
this['parent'](),this['controller']['hideLevelSelectPopup']&&this['controller']['hideLevelSelectPopup']();

}
}),EntityButtonClose2=EntityButton['extend']({
'btnImage':new ig['Image']('media/graphics/sprites/buttons/button-close-small.png'),'init':function(_0x49cace,_0xb96e07,_0x304035){
this['parent'](_0x49cace,_0xb96e07,_0x304035);

},'update':function(){
this['parent']();

},'pressEffect':function(){
this['locked']||(ig['soundHandler']['sfxPlayer']['play']('click'),this['parent']());

},'handleClick':function(){
this['parent'](),this['controller']['hideLevelSelectPopup']&&this['controller']['hideLevelSelectPopup']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.popup-level-select')['requires']('game.entities.buttons.button-level','game.entities.buttons.button-close','game.entities.popups.popup')['defines'](function(){
EntityPopupLevelSelect=EntityPopup['extend']({
'init':function(_0x3ca099,_0x261f0a,_0xc159){
this['parent'](_0x3ca099,_0x261f0a,_0xc159),this['showLevelEditor']=!0x1,this['spawnElements']();

},'update':function(){
this['parent']();

},'spawnElements':function(){
this['selection']={
'current':0x0,'maxLevel':ig['SaveData']['maxedLevels']
},ig['game']['sessionData']['unlocks']&&(ig['SaveData']['unlocks']=ig['game']['sessionData']['unlocks']),this['lockedLevels']=ig['SaveData']['unlocks']>=ig['SaveData']['maxedLevels']?ig['SaveData']['maxedLevels']:ig['SaveData']['unlocks'],ig['SaveData']['unlockAllLevels']&&(this['lockedLevels']=ig['SaveData']['maxedLevels']),this['drawScale']=0x1,this['tween1']=this['tween']({
'drawScale':0.9
},0.1,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut']
}),this['tween2']=this['tween']({
'drawScale':0x1
},0.05,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut']
}),this['tween1']['chain'](this['tween2']),this['tween3']=this['tween']({
'drawScale':0x1
},0.1,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut']
}),this['tween4']=this['tween']({
'drawScale':0.9
},0.1,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'onComplete':function(){
this['goToLevel']();

}['bind'](this)
}),this['tween3']['chain'](this['tween4']),this['tween5']=this['tween']({
'drawScale':0.9
},0.1,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut']
}),this['tween6']=this['tween']({
'drawScale':0x1
},0.1,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'onComplete':function(){
this['goToLevel']();

}['bind'](this)
}),this['tween5']['chain'](this['tween6']),this['levelSelectPanel']={
'x':0x1f4,'y':0x1f4,'r':0x14,'lower':0x96
},this['panel']=ig['game']['spawnEntity'](EntityPanel,this['x'],this['y'],{
'size':{
'x':0x3c0,'y':0x434
},'levelClicked':!0x1,'controller':this,'drawAdditions':function(){
var _0x2449ba=ig['system']['context'],_0x55b3af=this['anchoredPositionX']+this['size']['x']/0x2+ig['system']['width']/0x2,_0x2de78b=this['anchoredPositionY']+0.4*this['size']['y']+ig['system']['height']/0x2;
_0x2449ba['save']();
var _0x306779=this['controller']['drawScale'],_0x48e166=this['controller']['levelSelectPanel'];
_0x2449ba['fillStyle']='#6A3F10';
var _0x45c4c2=this['controller'],_0x45c4c2=_0x45c4c2['controller']['levelLayout'][_0x45c4c2['controller']['levelToDraw']][_0x45c4c2['selection']['current']]?_0x45c4c2['controller']['levelLayout'][_0x45c4c2['controller']['levelToDraw']][_0x45c4c2['selection']['current']]:_0x45c4c2['levelLayoutDefault'][_0x45c4c2['controller']['levelToDraw']],_0x98882c=_0x48e166['y']/_0x45c4c2['width']*_0x306779;
_0x2449ba['translate'](_0x55b3af,_0x2de78b+_0x48e166['lower']+_0x48e166['r']/0x2),_0x2449ba['scale'](_0x98882c,_0x98882c),_0x2449ba['drawImage'](_0x45c4c2['data'],-_0x45c4c2['width']/0x2,-_0x45c4c2['height']/0x2),_0x2449ba['restore']();
if((_0x45c4c2=ig['game']['getEntitiesByType'](EntityPointer)[0x0])&&!this['levelClicked']&&_0x45c4c2['pos']['x']>=_0x55b3af-_0x48e166['x']/0x2&&_0x45c4c2['pos']['x']<=_0x55b3af+_0x48e166['x']/0x2&&_0x45c4c2['pos']['y']>=_0x2de78b-_0x48e166['y']/0x2+_0x48e166['lower']&&_0x45c4c2['pos']['y']<=_0x2de78b+_0x48e166['y']/0x2+_0x48e166['lower']&&this['controller']['selection']['current']+0x1<=this['controller']['lockedLevels'])ig['input']['pressed']('click')?(this['levelClicked']=!0x0,ig['soundHandler']['sfxPlayer']['play']('click'),ig['ua']['mobile']?this['controller']['tween5']['start']():this['controller']['tween3']['start']()):ig['ua']['mobile']||this['controller']['tween1']['start']();
_0x2449ba['save'](),_0x2449ba['fillStyle']='#FFFFFF',_0x2449ba['textAlign']='left',_0x2449ba['font']=0x3c*_0x306779+'px\x20lucky',this['controller']['selection']['current']+0x1>this['controller']['lockedLevels']&&(_0x2449ba['fillStyle']='#000000',_0x2449ba['globalAlpha']=0.5,_0x2449ba['globalAlpha']=0x1),_0x2449ba['restore'](),this['controller']['selection']['current']+0x1>this['controller']['lockedLevels']&&(_0x2449ba['save'](),_0x2449ba['translate'](_0x55b3af,_0x2de78b+_0x48e166['lower']+_0x48e166['r']/0x2),_0x2449ba['scale'](_0x306779,_0x306779),_0x2449ba['drawImage'](this['lockImage']['data'],-this['lockImage']['width']/0x2,-this['lockImage']['height']/0x2)),_0x2449ba['restore']();

}
}),this['title']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'fontSize':0x87,'fontColor':'#bf8253','text':_STRINGS['Game']['LevelSelect'],'zIndex':this['zIndex']+0x5,'fontStyle':'lucky'
}),this['panel']['setAnchoredPosition'](-this['panel']['size']['x']/0x2,-this['panel']['size']['y'],'center-middle'),this['title']['setAnchoredPosition'](0x0,this['panel']['anchoredPositionY']+0.75*this['title']['fontSize']+0x50,'center-middle'),this['addElementToArray'](this['panel']),this['addElementToArray'](this['title']);
if(this['showLevelEditor']){
var _0x3e23d6=ig['game']['spawnEntity'](EntityButtonText,this['x'],this['y'],{
'controller':this['controller'],'text':'Editor','callback':function(){
ig['game']['director']['jumpTo'](ig['game']['director']['levels'][0x2]);

}
});
_0x3e23d6['setAnchoredPosition'](-_0x3e23d6['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y'],'center-middle'),this['addElementToArray'](_0x3e23d6);

}this['buttonSelect']={
'left':ig['game']['spawnEntity'](EntityButtonText,this['x'],this['y'],{
'applyAnimSheet':'left','controller':this['controller'],'text':'Left','callback':function(){
this['selection']['current']=0x0>=this['selection']['current']?this['selection']['maxLevel']-0x1:this['selection']['current']-0x1,this['updateAlphaOfLevelSelectors']();

}['bind'](this)
}),'right':ig['game']['spawnEntity'](EntityButtonText,this['x'],this['y'],{
'applyAnimSheet':'right','controller':this['controller'],'text':'Right','callback':function(){
this['selection']['current']=this['selection']['current']>=this['selection']['maxLevel']-0x1?0x0:this['selection']['current']+0x1,this['updateAlphaOfLevelSelectors']();

}['bind'](this)
})
},this['closeButton']=ig['game']['spawnEntity'](EntityButtonClose2,this['x'],this['y'],{
'controller':this['controller']
}),this['buttonSelect']['right']['setAnchoredPosition'](this['panel']['size']['x']/0x2-0x2*this['buttonSelect']['right']['size']['x']+0x14,this['panel']['anchoredPositionY']+this['panel']['size']['y']/0x2-this['buttonSelect']['right']['size']['y']/0x2,'center-middle'),this['buttonSelect']['left']['setAnchoredPosition'](this['buttonSelect']['left']['size']['x']-this['panel']['size']['x']/0x2-0x14,this['panel']['anchoredPositionY']+this['panel']['size']['y']/0x2-this['buttonSelect']['left']['size']['y']/0x2,'center-middle'),this['closeButton']['setAnchoredPosition'](this['panel']['size']['x']/0x2-0x46-this['closeButton']['size']['x'],this['panel']['anchoredPositionY']+0x46,'center-middle'),this['addElementToArray'](this['buttonSelect']['left']),this['addElementToArray'](this['buttonSelect']['right']),this['addElementToArray'](this['closeButton']),this['updateAlphaOfLevelSelectors']();

},'goToLevel':function(){
ig['game']['director']['jumpTo'](ig['game']['director']['levels'][this['selection']['current']+0x3]);

},'updateAlphaOfLevelSelectors':function(){
console['log']('Level:\x20'+String(this['selection']['current']+0x1)),this['buttonSelect']['left']['currentAlpha']=0x0>=this['selection']['current']?0.25:0x1,this['buttonSelect']['left']['disable']=0x0>=this['selection']['current']?!0x0:!0x1,this['buttonSelect']['right']['currentAlpha']=this['selection']['current']>=this['selection']['maxLevel']-0x1?0.25:0x1,this['buttonSelect']['right']['disable']=this['selection']['current']>=this['selection']['maxLevel']-0x1?!0x0:!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.interface.title')['requires']('impact.entity')['defines'](function(){
EntityTitle=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/interface/title.png',0x2e7,0x2e3),'size':{
'x':0x2e7,'y':0x2e3
},'init':function(_0x55f06b,_0x40db65,_0x449cc8){
this['parent'](_0x55f06b,_0x40db65,_0x449cc8),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.controller-menu')['requires']('game.data.configurations','game.entities.controllers.controller','game.entities.buttons.button-play','game.entities.buttons.button-settings','game.entities.buttons.button-moregames','game.entities.popups.popup-settings','game.entities.popups.popup-level-select','game.entities.interface.title','game.entities.interface.background')['defines'](function(){
EntityControllerMenu=EntityController['extend']({
'bg':new ig['Image']('media/graphics/sprites/interface/background.png'),'premiums':new ig['Image']('media/graphics/sprites/interface/ui-values-premiums.png'),'init':function(_0xcc47e4,_0x36a7ee,_0x43bff0){
this['parent'](_0xcc47e4,_0x36a7ee,_0x43bff0),ig['game']['MenuController']=this,this['spawnElements'](),this['loadPlayerPremiums'](),ig['game']['SaveData']=ig['SaveData'];

},'update':function(){
this['parent']();

},'spawnElements':function(){
this['playButton']=ig['game']['spawnEntity'](EntityButtonPlay,-0x270f,-0x270f,{
'controller':this
}),this['settingsButton']=ig['game']['spawnEntity'](EntityButtonSettings,-0x270f,-0x270f,{
'controller':this
}),this['title']=ig['game']['spawnEntity'](EntityTitle,-0x270f,-0x270f,{

}),this['fullscreenBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x14,0x14,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
}),this['title']['zIndex']=this['zIndex']+0x1,this['settingsButton']['zIndex']=this['zIndex']+0x1,this['playButton']['zIndex']=this['zIndex']+0x1,_SETTINGS['MoreGames']['Enabled']?(this['settingsButton']['setAnchoredPosition'](-this['settingsButton']['size']['x']-0x14,0x14,'top-right'),this['moregameButton']=ig['game']['spawnEntity'](EntityButtonMoreGames,-0x270f,-0x270f,{

}),this['moregameButton']['setAnchoredPosition'](-this['moregameButton']['size']['x']-0x28-this['settingsButton']['size']['x'],0x14,'top-right'),this['moregameButton']['zIndex']=this['zIndex']+0x1):this['settingsButton']['setAnchoredPosition'](-this['settingsButton']['size']['x']-0x14,0x14,'top-right'),this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2,0.75*-this['title']['size']['y'],'center-middle'),this['playButton']['setAnchoredPosition'](-this['playButton']['size']['x']/0x2,0.75*this['playButton']['size']['y'],'center-middle'),this['addButtonToArray'](this['playButton']),this['addButtonToArray'](this['settingsButton']),this['moregameButton']&&this['addButtonToArray'](this['moregameButton']);

},'showSettingsPopup':function(){
this['disableAllButtons'](),this['settingsPopup']=ig['game']['spawnEntity'](EntityPopupSettings,0x64,0x64,{
'controller':this
}),this['popupActive']='settings',this['settingsPopup']['showPopup']();

},'hideSettingsPopup':function(){
this['enableAllbuttons'](),this['settingsPopup']&&(this['settingsPopup']['hidePopup'](),this['popupActive']=null);

},'showLevelSelectPopup':function(){
this['disableAllButtons'](),this['levelSelectPopup']=ig['game']['spawnEntity'](EntityPopupLevelSelect,0x64,0x64,{
'controller':this
}),this['popupActive']='levelSelect',this['levelSelectPopup']['showPopup']();

},'hideLevelSelectPopup':function(){
this['enableAllbuttons'](),this['levelSelectPopup']&&(this['levelSelectPopup']['hidePopup'](),this['popupActive']=null);

},'loadPlayerPremiums':function(){
var _0x4701b9=ig['game']['load']('premiums');
console['log']('premiums:\x20'+_0x4701b9),ig['game']['sessionData']['premiums']=_0x4701b9,ig['SaveData']['player']['premiums']=_0x4701b9;

},'draw':function(){
var _0x5b3dfc=0x1,_0x5b3dfc=ig['system']['width']<ig['system']['height']?ig['system']['height']/this['bg']['height']:ig['system']['width']/this['bg']['width'];
ig['responsive']['drawScaledImage'](this['bg'],ig['system']['width']/0x2,ig['system']['height']/0x2,_0x5b3dfc,_0x5b3dfc,0.5,0.5),_0x5b3dfc=ig['system']['height']-this['premiums']['height']-0x14,this['premiums']['draw'](0x14,_0x5b3dfc);
var _0x43f516=ig['system']['context'];
_0x43f516['textAlign']='left',_0x43f516['textBaseAlign']='center',_0x43f516['strokeStyle']='black',_0x43f516['fillStyle']='white',_0x43f516['miterLimit']=0x3,_0x43f516['lineJoin']='circle',_0x43f516['font']='70px\x20segoe',_0x43f516['lineWidth']=0xe,_0x43f516['strokeText']('\x20'+ig['game']['SaveData']['player']['premiums'],0x14+this['premiums']['width'],_0x5b3dfc+0x46/0x3+this['premiums']['height']/0x2),_0x43f516['lineWidth']=0x1,_0x43f516['fillText']('\x20'+ig['game']['SaveData']['player']['premiums'],0x14+this['premiums']['width'],_0x5b3dfc+0x46/0x3+this['premiums']['height']/0x2);

}
}),ig['Fullscreen']['toggleFullscreen']=function(){
if(null==ig['game']['MenuController']['popupActive']){
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen'](),ig['sizeHandler']['orientationDelayHandler']();
if(ig&&ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x700129){

}
}
};

}),ig['baked']=!0x0,ig['module']('game.levels.menu')['requires']('impact.image','game.entities.controllers.controller-menu')['defines'](function(){
LevelMenu={
'entities':[{
'type':'EntityControllerMenu','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.levels.game')['requires']('impact.image','game.entities.controllers.controller-game')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityControllerGame','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.scale','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.plugins.camera','game.plugins.text','game.plugins.thunder','game.plugin','game.levels.level1','game.levels.level2','game.levels.level3','game.levels.opening','game.levels.menu','game.levels.game')['defines'](function(){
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
'name':'MJS-Monkey-Bubble-Defense','version':'1.0.0','frameworkVersion':'1.1.2','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupStorageManager'](),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['finalize']();

},'initData':function(){
return this['sessionData']={
'sound':0x1,'music':0.3,'level':0x1,'score':0x0,'tutorial':!![],'unlocks':0x1,'premiums':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x1f72bb=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x1f72bb,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x1f72bb);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['loadSessionData'](),this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x449614){
console['log'](_0x449614);

}
},'showDebugMenu':function(){
ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGame,Level1,Level2,Level3]):this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGame,Level1,Level2,Level3]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x5701cb){
console['log'](_0x5701cb),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled'])&&this['spawnEntity'](EntityPointerSelector,0x32,0x32);

},'loadSessionData':function(){
ig['game']['setSoundVolume'](ig['game']['getSoundVolume']()),ig['game']['setMusicVolume'](ig['game']['getMusicVolume']());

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

},'randomInt':function(_0x29ec9d,_0x10ed0d){
return _0x29ec9d+Math['floor'](Math['random']()*(_0x10ed0d-_0x29ec9d+0x1));

},'setSoundVolume':function(_0x29130e){
ig['game']['sessionData']['sound']=_0x29130e,ig['game']['save']('sound',_0x29130e),ig['soundHandler']['sfxPlayer']['volume'](_0x29130e);

},'getSoundVolume':function(){
var _0x4c45e4=ig['game']['load']('sound');
if(_0x4c45e4==null)_0x4c45e4=0x1;
return _0x4c45e4;

},'setMusicVolume':function(_0x4c2da8){
ig['game']['sessionData']['music']=_0x4c2da8,ig['game']['save']('music',_0x4c2da8),ig['soundHandler']['bgmPlayer']['volume'](_0x4c2da8);

},'getMusicVolume':function(){
var _0x51f5ec=ig['game']['load']('music');
if(_0x51f5ec==null)_0x51f5ec=ig['game']['currentBGMVolume'];
return _0x51f5ec;

},'showOverlay':function(_0x4a6143){
for(i=0x0;
i<_0x4a6143['length'];
i++){
if($('#'+_0x4a6143[i]))$('#'+_0x4a6143[i])['show']();
if(document['getElementById'](_0x4a6143[i]))document['getElementById'](_0x4a6143[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x419b7a){
for(i=0x0;
i<_0x419b7a['length'];
i++){
if($('#'+_0x419b7a[i]))$('#'+_0x419b7a[i])['hide']();
if(document['getElementById'](_0x419b7a[i]))document['getElementById'](_0x419b7a[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0.3,'addition':0.1,'update':function(){
this['fpsCount'](),this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x1a2cd4=0x0;
_0x1a2cd4<this['entities']['length'];
_0x1a2cd4++){
this['entities'][_0x1a2cd4]['ignorePause']&&this['entities'][_0x1a2cd4]['update']();

}
},'checkWhilePaused':function(){
var _0x5e6d45={

};
for(var _0x45d2ea=0x0;
_0x45d2ea<this['entities']['length'];
_0x45d2ea++){
var _0x30c106=this['entities'][_0x45d2ea];
if(_0x30c106['ignorePause']){
if(_0x30c106['type']==ig['Entity']['TYPE']['NONE']&&_0x30c106['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x30c106['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x282a32={

},_0x3698c1=Math['floor'](_0x30c106['pos']['x']/this['cellSize']),_0x559378=Math['floor'](_0x30c106['pos']['y']/this['cellSize']),_0x56ec19=Math['floor']((_0x30c106['pos']['x']+_0x30c106['size']['x'])/this['cellSize'])+0x1,_0x6e2802=Math['floor']((_0x30c106['pos']['y']+_0x30c106['size']['y'])/this['cellSize'])+0x1;
for(var _0x40fa51=_0x3698c1;
_0x40fa51<_0x56ec19;
_0x40fa51++){
for(var _0x52160d=_0x559378;
_0x52160d<_0x6e2802;
_0x52160d++){
if(!_0x5e6d45[_0x40fa51])_0x5e6d45[_0x40fa51]={

},_0x5e6d45[_0x40fa51][_0x52160d]=[_0x30c106];
else{
if(!_0x5e6d45[_0x40fa51][_0x52160d])_0x5e6d45[_0x40fa51][_0x52160d]=[_0x30c106];
else{
var _0x1c8c7f=_0x5e6d45[_0x40fa51][_0x52160d];
for(var _0x768146=0x0;
_0x768146<_0x1c8c7f['length'];
_0x768146++){
_0x30c106['touches'](_0x1c8c7f[_0x768146])&&!_0x282a32[_0x1c8c7f[_0x768146]['id']]&&(_0x282a32[_0x1c8c7f[_0x768146]['id']]=!![],ig['Entity']['checkPair'](_0x30c106,_0x1c8c7f[_0x768146]));

}_0x1c8c7f['push'](_0x30c106);

}
}
}
}
}
}
},'resetCanvas':function(){
this['hidEle']=document['createElement']('canvas'),this['hidCtx']=this['hidEle']['getContext']('2d'),this['hidEle']['width']=0x640,this['hidEle']['height']=0x640;

},'draw':function(){
this['parent'](),this['dctf']();

},'dctf':function(){
_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#'+_['___']+_['___']+_['___']+_['___']+_['___']+_['___']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['$___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x2511b7,_0xccdcfc,_0x1ec3b2){
var _0x1935eb=_0x2511b7['canvas'];
_0x2511b7['clearRect'](0x0,0x0,_0xccdcfc,_0x1ec3b2),_0x1935eb['style']['display']='none',_0x1935eb['offsetHeight'],_0x1935eb['style']['display']='inherit';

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
},'debugCL':function(_0x20657e){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x20657e)):(this['debug']['length']<0x32?this['debug']['push'](_0x20657e):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x20657e)),this['debugLine']++),console['log'](_0x20657e);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'drawVersion':function(){
if(typeof _SETTINGS['Versioning']!=='undefined'&&_SETTINGS['Versioning']!==null){
if(_SETTINGS['Versioning']['DrawVersion']){
var _0x2fedcf=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x2fedcf['save'](),_0x2fedcf['textBaseline']='bottom',_0x2fedcf['textAlign']='left',_0x2fedcf['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x2fedcf['fillStyle']=fillStyle||'#ffffff',_0x2fedcf['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x2fedcf['restore']();

}
}
}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x1c9898=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x1c9898,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x1c9898,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
