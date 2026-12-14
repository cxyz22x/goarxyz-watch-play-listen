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
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','Score':'Score','Time':'Time','bgm':'BGM','sfx':'SFX','Pause':'PAUSED','setting':'SETTINGS','Tutorial':{
'idle1':'Tap\x20and\x20Hold\x20to\x20Aim','idle2':'Right\x20or\x20Left\x20Side','onHold':'Release\x20To\x20Shoot'
}
},'Results':{
'Title':'GAME\x20OVER','best':'BEST','score':'SCORE'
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
var _0x56523b=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x4ff99d=_0x56523b['MobileAdInGamePreroll'],_0x3c8636=_0x4ff99d+_0x56523b['MobileAdInGamePreroll2'],_0x56523b=_0x3c8636+_0x56523b['MobileAdInGamePreroll3'],_0x56224f=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x56224f),_0x56224f<=_0x4ff99d?this['selectedOverlayName']='MobileAdInGamePreroll':_0x56224f<=_0x3c8636?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x56224f<=_0x56523b&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x18c650){
var _0x306329=_0x18c650,_0x4ff26e=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x306329+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x306329--,0x0>_0x306329&&(clearInterval(_0x4ff26e),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x35b088=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x16ac16=_0x35b088['MobileAdInGameHeader'],_0x1663b2=_0x16ac16+_0x35b088['MobileAdInGameHeader2'],_0x35b088=_0x1663b2+_0x35b088['MobileAdInGameHeader3'],_0x48cbaa=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x48cbaa),_0x48cbaa<=_0x16ac16?this['selectedOverlayName']='MobileAdInGameHeader':_0x48cbaa<=_0x1663b2?this['selectedOverlayName']='MobileAdInGameHeader2':_0x48cbaa<=_0x35b088&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x2f14a8){
var _0x3880d6=setInterval(function(){
_0x2f14a8--,0x0>_0x2f14a8&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x3880d6));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x11dcb0=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x43ea20=_0x11dcb0['MobileAdInGameFooter'],_0x178515=_0x43ea20+_0x11dcb0['MobileAdInGameFooter2'],_0x11dcb0=_0x178515+_0x11dcb0['MobileAdInGameFooter3'],_0x26c9f5=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x26c9f5),_0x26c9f5<=_0x43ea20?this['selectedOverlayName']='MobileAdInGameFooter':_0x26c9f5<=_0x178515?this['selectedOverlayName']='MobileAdInGameFooter2':_0x26c9f5<=_0x11dcb0&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x15cfbf){
var _0x2a052e=setInterval(function(){
_0x15cfbf--,0x0>_0x15cfbf&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x2a052e));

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
var _0x552d2d=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x22582b=_0x552d2d['MobileAdInGameEnd'],_0x3feab0=_0x22582b+_0x552d2d['MobileAdInGameEnd2'],_0x552d2d=_0x3feab0+_0x552d2d['MobileAdInGameEnd3'],_0x359dd=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x359dd),_0x359dd<=_0x22582b?this['selectedOverlayName']='MobileAdInGameEnd':_0x359dd<=_0x3feab0?this['selectedOverlayName']='MobileAdInGameEnd2':_0x359dd<=_0x552d2d&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x33e003){
var _0xe8e5d0=_0x33e003,_0x75c71f=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0xe8e5d0+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0xe8e5d0--,0x0>_0xe8e5d0&&(clearInterval(_0x75c71f),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x236723,_0x387908){
var _0x4cd705=(function(){
var _0x4249db=!![];
return function(_0x152cb4,_0x2ea29b){
var _0x1ea67=_0x4249db?function(){
if(_0x2ea29b){
var _0x26de45=_0x2ea29b['apply'](_0x152cb4,arguments);
return _0x2ea29b=null,_0x26de45;

}
}:function(){

};
return _0x4249db=![],_0x1ea67;

};

}()),_0x26f265=_0x4cd705(this,function(){
var _0x5aeb5d;
try{
var _0x2d6570=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x5aeb5d=_0x2d6570();

}catch(_0x4413a3){
_0x5aeb5d=window;

}var _0x5cdd3b=new RegExp('[LKNIYIBXNQwMHYUWPABgFZbiAgbNZXLVYEMJTIxVqJPGWTGxZMwqNhWVQBJlC]','g'),_0x2f316f='cLdnK-NfIacYtoIBrXy.NmarQkwetjMsH.cYomUWPABgFZbiAgbNZXLVYEMJTIxVqJPGWTGxZMwqNhWVQBJlC'['replace'](_0x5cdd3b,'')['split'](';
'),_0x182407,_0x495d58,_0x7aa046,_0x5e2f13,_0x46dd38=function(_0x4ccc12,_0x36d660,_0x1ba38d){
if(_0x4ccc12['length']!=_0x36d660)return![];
for(var _0xeca2ce=0x0;
_0xeca2ce<_0x36d660;
_0xeca2ce++){
for(var _0x3eff54=0x0;
_0x3eff54<_0x1ba38d['length'];
_0x3eff54+=0x2){
if(_0xeca2ce==_0x1ba38d[_0x3eff54]&&_0x4ccc12['charCodeAt'](_0xeca2ce)!=_0x1ba38d[_0x3eff54+0x1])return![];

}
}return!![];

},_0x3b5793=function(_0x3bac69,_0x46a260,_0x414366){
return _0x46dd38(_0x46a260,_0x414366,_0x3bac69);

},_0x58949f=function(_0x344f4a,_0x1d39d0,_0xbf0657){
return _0x3b5793(_0x1d39d0,_0x344f4a,_0xbf0657);

},_0x56b9e4=function(_0x3bfc39,_0x4bad30,_0x521916){
return _0x58949f(_0x4bad30,_0x521916,_0x3bfc39);

};
for(var _0x1d2690 in _0x5aeb5d){
if(_0x46dd38(_0x1d2690,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x182407=_0x1d2690;
break;

}
}for(var _0x4262a2 in _0x5aeb5d[_0x182407]){
if(_0x56b9e4(0x6,_0x4262a2,[0x5,0x6e,0x0,0x64])){
_0x495d58=_0x4262a2;
break;

}
}for(var _0xf9c3ba in _0x5aeb5d[_0x182407]){
if(_0x58949f(_0xf9c3ba,[0x7,0x6e,0x0,0x6c],0x8)){
_0x7aa046=_0xf9c3ba;
break;

}
}if(!('~'>_0x495d58))for(var _0x2d30ec in _0x5aeb5d[_0x182407][_0x7aa046]){
if(_0x3b5793([0x7,0x65,0x0,0x68],_0x2d30ec,0x8)){
_0x5e2f13=_0x2d30ec;
break;

}
}if(!_0x182407||!_0x5aeb5d[_0x182407])return;
var _0x4f5dd7=_0x5aeb5d[_0x182407][_0x495d58],_0x321900=!!_0x5aeb5d[_0x182407][_0x7aa046]&&_0x5aeb5d[_0x182407][_0x7aa046][_0x5e2f13],_0x50032d=_0x4f5dd7||_0x321900;
if(!_0x50032d)return;
var _0x296a6d=![];
for(var _0x3f1b46=0x0;
_0x3f1b46<_0x2f316f['length'];
_0x3f1b46++){
var _0x495d58=_0x2f316f[_0x3f1b46],_0xcf052c=_0x495d58[0x0]===String['fromCharCode'](0x2e)?_0x495d58['slice'](0x1):_0x495d58,_0x149410=_0x50032d['length']-_0xcf052c['length'],_0x247797=_0x50032d['indexOf'](_0xcf052c,_0x149410),_0x51bb7b=_0x247797!==-0x1&&_0x247797===_0x149410;
_0x51bb7b&&((_0x50032d['length']==_0x495d58['length']||_0x495d58['indexOf']('.')===0x0)&&(_0x296a6d=!![]));

}if(!_0x296a6d){
var _0x57208d=new RegExp('[qJwcdfypsgRxOGvHPNhWONZYVThUHci]','g'),_0x4da7cd='qabJwcdouft:yblpsangkRxOGvHPNhWONZYVThUHci'['replace'](_0x57208d,'');
_0x5aeb5d[_0x182407][_0x7aa046]=_0x4da7cd;

}
});
_0x26f265(),'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x236723['document']?_0x387908(_0x236723,!0x0):function(_0xc59378){
if(!_0xc59378['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x387908(_0xc59378);

}:_0x387908(_0x236723);

}('undefined'!=typeof window?window:this,function(_0x5b8cbd,_0x23ba2f){
function _0xb335f(_0x100ebb,_0x1e3b01){
_0x1e3b01=_0x1e3b01||_0x5cade8;
var _0xcfe6ee=_0x1e3b01['createElement']('script');
_0xcfe6ee['text']=_0x100ebb,_0x1e3b01['head']['appendChild'](_0xcfe6ee)['parentNode']['removeChild'](_0xcfe6ee);

}function _0x386443(_0xb7fa87){
var _0x33574e=!!_0xb7fa87&&'length'in _0xb7fa87&&_0xb7fa87['length'],_0x463932=_0x12cda8['type'](_0xb7fa87);
return'function'!==_0x463932&&!_0x12cda8['isWindow'](_0xb7fa87)&&('array'===_0x463932||0x0===_0x33574e||'number'==typeof _0x33574e&&0x0<_0x33574e&&_0x33574e-0x1 in _0xb7fa87);

}function _0x55d240(_0x4e7aaa,_0x4351e4){
return _0x4e7aaa['nodeName']&&_0x4e7aaa['nodeName']['toLowerCase']()===_0x4351e4['toLowerCase']();

}function _0x4fa317(_0x133355,_0x2b86af,_0x515f2b){
return _0x12cda8['isFunction'](_0x2b86af)?_0x12cda8['grep'](_0x133355,function(_0x4d860b,_0x1df9fd){
return!!_0x2b86af['call'](_0x4d860b,_0x1df9fd,_0x4d860b)!==_0x515f2b;

}):_0x2b86af['nodeType']?_0x12cda8['grep'](_0x133355,function(_0x3f44a8){
return _0x3f44a8===_0x2b86af!==_0x515f2b;

}):'string'!=typeof _0x2b86af?_0x12cda8['grep'](_0x133355,function(_0xb8a90c){
return-0x1<_0x1beea7['call'](_0x2b86af,_0xb8a90c)!==_0x515f2b;

}):_0x2ff326['test'](_0x2b86af)?_0x12cda8['filter'](_0x2b86af,_0x133355,_0x515f2b):(_0x2b86af=_0x12cda8['filter'](_0x2b86af,_0x133355),_0x12cda8['grep'](_0x133355,function(_0x38a1f4){
return-0x1<_0x1beea7['call'](_0x2b86af,_0x38a1f4)!==_0x515f2b&&0x1===_0x38a1f4['nodeType'];

}));

}function _0x2028e7(_0x57e9e1,_0x2139ce){
for(;
(_0x57e9e1=_0x57e9e1[_0x2139ce])&&0x1!==_0x57e9e1['nodeType'];
);
return _0x57e9e1;

}function _0xee24e1(_0x2da383){
return _0x2da383;

}function _0x3fa6a3(_0x2668c5){
throw _0x2668c5;

}function _0x69531b(_0x4e9bdc,_0x19104a,_0x1d3651,_0x129ff9){
var _0x54aeb2;
try{
_0x4e9bdc&&_0x12cda8['isFunction'](_0x54aeb2=_0x4e9bdc['promise'])?_0x54aeb2['call'](_0x4e9bdc)['done'](_0x19104a)['fail'](_0x1d3651):_0x4e9bdc&&_0x12cda8['isFunction'](_0x54aeb2=_0x4e9bdc['then'])?_0x54aeb2['call'](_0x4e9bdc,_0x19104a,_0x1d3651):_0x19104a['apply'](void 0x0,[_0x4e9bdc]['slice'](_0x129ff9));

}catch(_0x4eeaa3){
_0x1d3651['apply'](void 0x0,[_0x4eeaa3]);

}
}function _0x433141(){
_0x5cade8['removeEventListener']('DOMContentLoaded',_0x433141),_0x5b8cbd['removeEventListener']('load',_0x433141),_0x12cda8['ready']();

}function _0x2e510b(){
this['expando']=_0x12cda8['expando']+_0x2e510b['uid']++;

}function _0x539923(_0x4a3551,_0x26ebcd,_0x14b047){
var _0x56e35b;
if(void 0x0===_0x14b047&&0x1===_0x4a3551['nodeType']){
if(_0x56e35b='data-'+_0x26ebcd['replace'](_0x12d6e3,'-$&')['toLowerCase'](),_0x14b047=_0x4a3551['getAttribute'](_0x56e35b),'string'==typeof _0x14b047){
try{
_0x14b047='true'===_0x14b047||'false'!==_0x14b047&&('null'===_0x14b047?null:_0x14b047===+_0x14b047+''?+_0x14b047:_0x1ada27['test'](_0x14b047)?JSON['parse'](_0x14b047):_0x14b047);

}catch(_0x2d2653){

}_0x3d01a5['set'](_0x4a3551,_0x26ebcd,_0x14b047);

}else _0x14b047=void 0x0;

}return _0x14b047;

}function _0x5d3581(_0x720122,_0x465e77,_0x46ec28,_0x492245){
var _0x5890f6,_0x151f56=0x1,_0x3ec768=0x14,_0x59e627=_0x492245?function(){
return _0x492245['cur']();

}:function(){
return _0x12cda8['css'](_0x720122,_0x465e77,'');

},_0x524bb7=_0x59e627(),_0x723f86=_0x46ec28&&_0x46ec28[0x3]||(_0x12cda8['cssNumber'][_0x465e77]?'':'px'),_0x23303d=(_0x12cda8['cssNumber'][_0x465e77]||'px'!==_0x723f86&&+_0x524bb7)&&_0x5a6ec2['exec'](_0x12cda8['css'](_0x720122,_0x465e77));
if(_0x23303d&&_0x23303d[0x3]!==_0x723f86){
_0x723f86=_0x723f86||_0x23303d[0x3],_0x46ec28=_0x46ec28||[],_0x23303d=+_0x524bb7||0x1;
do _0x151f56=_0x151f56||'.5',_0x23303d/=_0x151f56,_0x12cda8['style'](_0x720122,_0x465e77,_0x23303d+_0x723f86);
while(_0x151f56!==(_0x151f56=_0x59e627()/_0x524bb7)&&0x1!==_0x151f56&&--_0x3ec768);

}return _0x46ec28&&(_0x23303d=+_0x23303d||+_0x524bb7||0x0,_0x5890f6=_0x46ec28[0x1]?_0x23303d+(_0x46ec28[0x1]+0x1)*_0x46ec28[0x2]:+_0x46ec28[0x2],_0x492245&&(_0x492245['unit']=_0x723f86,_0x492245['start']=_0x23303d,_0x492245['end']=_0x5890f6)),_0x5890f6;

}function _0x1461c9(_0x210178,_0x1f450f){
for(var _0x556559,_0xf2ef21,_0x227054=[],_0x43ab17=0x0,_0x17c175=_0x210178['length'];
_0x43ab17<_0x17c175;
_0x43ab17++)if(_0xf2ef21=_0x210178[_0x43ab17],_0xf2ef21['style']){
if(_0x556559=_0xf2ef21['style']['display'],_0x1f450f){
if('none'===_0x556559&&(_0x227054[_0x43ab17]=_0x66fb34['get'](_0xf2ef21,'display')||null,_0x227054[_0x43ab17]||(_0xf2ef21['style']['display']='')),''===_0xf2ef21['style']['display']&&_0x1d648b(_0xf2ef21)){
_0x556559=_0x227054;
var _0x1e0a98=_0x43ab17,_0x3733e2,_0x5a9804=void 0x0;
_0x3733e2=_0xf2ef21['ownerDocument'];
var _0x3c3276=_0xf2ef21['nodeName'];
_0x3733e2=(_0xf2ef21=_0x5cf258[_0x3c3276])?_0xf2ef21:(_0x5a9804=_0x3733e2['body']['appendChild'](_0x3733e2['createElement'](_0x3c3276)),_0xf2ef21=_0x12cda8['css'](_0x5a9804,'display'),_0x5a9804['parentNode']['removeChild'](_0x5a9804),'none'===_0xf2ef21&&(_0xf2ef21='block'),_0x5cf258[_0x3c3276]=_0xf2ef21,_0xf2ef21),_0x556559[_0x1e0a98]=_0x3733e2;

}
}else'none'!==_0x556559&&(_0x227054[_0x43ab17]='none',_0x66fb34['set'](_0xf2ef21,'display',_0x556559));

}for(_0x43ab17=0x0;
_0x43ab17<_0x17c175;
_0x43ab17++)null!=_0x227054[_0x43ab17]&&(_0x210178[_0x43ab17]['style']['display']=_0x227054[_0x43ab17]);
return _0x210178;

}function _0x4f9d18(_0x5d80f3,_0x3de282){
var _0x57934f;
return _0x57934f='undefined'!=typeof _0x5d80f3['getElementsByTagName']?_0x5d80f3['getElementsByTagName'](_0x3de282||'*'):'undefined'!=typeof _0x5d80f3['querySelectorAll']?_0x5d80f3['querySelectorAll'](_0x3de282||'*'):[],void 0x0===_0x3de282||_0x3de282&&_0x55d240(_0x5d80f3,_0x3de282)?_0x12cda8['merge']([_0x5d80f3],_0x57934f):_0x57934f;

}function _0x38d93d(_0x5887aa,_0x764343){
for(var _0x1572a7=0x0,_0x3c12aa=_0x5887aa['length'];
_0x1572a7<_0x3c12aa;
_0x1572a7++)_0x66fb34['set'](_0x5887aa[_0x1572a7],'globalEval',!_0x764343||_0x66fb34['get'](_0x764343[_0x1572a7],'globalEval'));

}function _0x5956b6(_0x1b393e,_0x4e1686,_0x2082a4,_0x46221e,_0x49623e){
for(var _0x17c7a3,_0x48ae33,_0x8dca36,_0x4b74cd,_0x638c77=_0x4e1686['createDocumentFragment'](),_0x4b4567=[],_0xbe2894=0x0,_0xc297a8=_0x1b393e['length'];
_0xbe2894<_0xc297a8;
_0xbe2894++)if(_0x17c7a3=_0x1b393e[_0xbe2894],_0x17c7a3||0x0===_0x17c7a3){
if('object'===_0x12cda8['type'](_0x17c7a3))_0x12cda8['merge'](_0x4b4567,_0x17c7a3['nodeType']?[_0x17c7a3]:_0x17c7a3);
else{
if(_0x1314c1['test'](_0x17c7a3)){
_0x48ae33=_0x48ae33||_0x638c77['appendChild'](_0x4e1686['createElement']('div')),_0x8dca36=(_0x46c408['exec'](_0x17c7a3)||['',''])[0x1]['toLowerCase'](),_0x8dca36=_0x517330[_0x8dca36]||_0x517330['_default'],_0x48ae33['innerHTML']=_0x8dca36[0x1]+_0x12cda8['htmlPrefilter'](_0x17c7a3)+_0x8dca36[0x2];
for(_0x8dca36=_0x8dca36[0x0];
_0x8dca36--;
)_0x48ae33=_0x48ae33['lastChild'];
_0x12cda8['merge'](_0x4b4567,_0x48ae33['childNodes']),_0x48ae33=_0x638c77['firstChild'],_0x48ae33['textContent']='';

}else _0x4b4567['push'](_0x4e1686['createTextNode'](_0x17c7a3));

}
}_0x638c77['textContent']='';
for(_0xbe2894=0x0;
_0x17c7a3=_0x4b4567[_0xbe2894++];
)if(_0x46221e&&-0x1<_0x12cda8['inArray'](_0x17c7a3,_0x46221e))_0x49623e&&_0x49623e['push'](_0x17c7a3);
else{
if(_0x4b74cd=_0x12cda8['contains'](_0x17c7a3['ownerDocument'],_0x17c7a3),_0x48ae33=_0x4f9d18(_0x638c77['appendChild'](_0x17c7a3),'script'),_0x4b74cd&&_0x38d93d(_0x48ae33),_0x2082a4){
for(_0x8dca36=0x0;
_0x17c7a3=_0x48ae33[_0x8dca36++];
)_0x53a0e9['test'](_0x17c7a3['type']||'')&&_0x2082a4['push'](_0x17c7a3);

}
}return _0x638c77;

}function _0x20f4f8(){
return!0x0;

}function _0x5b8df7(){
return!0x1;

}function _0xd28b24(){
try{
return _0x5cade8['activeElement'];

}catch(_0x4572e6){

}
}function _0x47a9f8(_0x53b63b,_0x2480de,_0x169cb9,_0x2bc012,_0x33c7e7,_0x88cbfa){
var _0x1fda1b,_0x535413;
if('object'==typeof _0x2480de){
'string'!=typeof _0x169cb9&&(_0x2bc012=_0x2bc012||_0x169cb9,_0x169cb9=void 0x0);
for(_0x535413 in _0x2480de)_0x47a9f8(_0x53b63b,_0x535413,_0x169cb9,_0x2bc012,_0x2480de[_0x535413],_0x88cbfa);
return _0x53b63b;

}if(null==_0x2bc012&&null==_0x33c7e7?(_0x33c7e7=_0x169cb9,_0x2bc012=_0x169cb9=void 0x0):null==_0x33c7e7&&('string'==typeof _0x169cb9?(_0x33c7e7=_0x2bc012,_0x2bc012=void 0x0):(_0x33c7e7=_0x2bc012,_0x2bc012=_0x169cb9,_0x169cb9=void 0x0)),!0x1===_0x33c7e7)_0x33c7e7=_0x5b8df7;
else{
if(!_0x33c7e7)return _0x53b63b;

}return 0x1===_0x88cbfa&&(_0x1fda1b=_0x33c7e7,_0x33c7e7=function(_0x36452b){
return _0x12cda8()['off'](_0x36452b),_0x1fda1b['apply'](this,arguments);

},_0x33c7e7['guid']=_0x1fda1b['guid']||(_0x1fda1b['guid']=_0x12cda8['guid']++)),_0x53b63b['each'](function(){
_0x12cda8['event']['add'](this,_0x2480de,_0x33c7e7,_0x2bc012,_0x169cb9);

});

}function _0xfd410d(_0x4eac63,_0x454f95){
return _0x55d240(_0x4eac63,'table')&&_0x55d240(0xb!==_0x454f95['nodeType']?_0x454f95:_0x454f95['firstChild'],'tr')?_0x12cda8('>tbody',_0x4eac63)[0x0]||_0x4eac63:_0x4eac63;

}function _0x13a9ed(_0x6b9069){
return _0x6b9069['type']=(null!==_0x6b9069['getAttribute']('type'))+'/'+_0x6b9069['type'],_0x6b9069;

}function _0x30191c(_0x5327dc){
var _0x24cb8b=_0x195a71['exec'](_0x5327dc['type']);
return _0x24cb8b?_0x5327dc['type']=_0x24cb8b[0x1]:_0x5327dc['removeAttribute']('type'),_0x5327dc;

}function _0x19cbb1(_0x2b2cbd,_0x2a6b11){
var _0xb1a056,_0x31dd7d,_0x5e1547,_0x33d430,_0x433610,_0x400951;
if(0x1===_0x2a6b11['nodeType']){
if(_0x66fb34['hasData'](_0x2b2cbd)&&(_0xb1a056=_0x66fb34['access'](_0x2b2cbd),_0x31dd7d=_0x66fb34['set'](_0x2a6b11,_0xb1a056),_0x400951=_0xb1a056['events']))for(_0x5e1547 in(delete _0x31dd7d['handle'],_0x31dd7d['events']={

},_0x400951)){
_0xb1a056=0x0;
for(_0x31dd7d=_0x400951[_0x5e1547]['length'];
_0xb1a056<_0x31dd7d;
_0xb1a056++)_0x12cda8['event']['add'](_0x2a6b11,_0x5e1547,_0x400951[_0x5e1547][_0xb1a056]);

}_0x3d01a5['hasData'](_0x2b2cbd)&&(_0x33d430=_0x3d01a5['access'](_0x2b2cbd),_0x433610=_0x12cda8['extend']({

},_0x33d430),_0x3d01a5['set'](_0x2a6b11,_0x433610));

}
}function _0x442459(_0x37193e,_0x3e982c,_0x3ab38c,_0x746204){
_0x3e982c=_0x356d23['apply']([],_0x3e982c);
var _0x39b371,_0x4224ad,_0x275199,_0x20be0b,_0x29c02e=0x0,_0x21b1e=_0x37193e['length'],_0x39c608=_0x21b1e-0x1,_0x195d39=_0x3e982c[0x0],_0x34d3ff=_0x12cda8['isFunction'](_0x195d39);
if(_0x34d3ff||0x1<_0x21b1e&&'string'==typeof _0x195d39&&!_0x1d2177['checkClone']&&_0x1fb63d['test'](_0x195d39))return _0x37193e['each'](function(_0x5e17d5){
var _0x37c903=_0x37193e['eq'](_0x5e17d5);
_0x34d3ff&&(_0x3e982c[0x0]=_0x195d39['call'](this,_0x5e17d5,_0x37c903['html']())),_0x442459(_0x37c903,_0x3e982c,_0x3ab38c,_0x746204);

});
if(_0x21b1e&&(_0x39b371=_0x5956b6(_0x3e982c,_0x37193e[0x0]['ownerDocument'],!0x1,_0x37193e,_0x746204),_0x4224ad=_0x39b371['firstChild'],0x1===_0x39b371['childNodes']['length']&&(_0x39b371=_0x4224ad),_0x4224ad||_0x746204)){
_0x4224ad=_0x12cda8['map'](_0x4f9d18(_0x39b371,'script'),_0x13a9ed);
for(_0x275199=_0x4224ad['length'];
_0x29c02e<_0x21b1e;
_0x29c02e++)_0x20be0b=_0x39b371,_0x29c02e!==_0x39c608&&(_0x20be0b=_0x12cda8['clone'](_0x20be0b,!0x0,!0x0),_0x275199&&_0x12cda8['merge'](_0x4224ad,_0x4f9d18(_0x20be0b,'script'))),_0x3ab38c['call'](_0x37193e[_0x29c02e],_0x20be0b,_0x29c02e);
if(_0x275199){
_0x39b371=_0x4224ad[_0x4224ad['length']-0x1]['ownerDocument'],_0x12cda8['map'](_0x4224ad,_0x30191c);
for(_0x29c02e=0x0;
_0x29c02e<_0x275199;
_0x29c02e++)_0x20be0b=_0x4224ad[_0x29c02e],_0x53a0e9['test'](_0x20be0b['type']||'')&&!_0x66fb34['access'](_0x20be0b,'globalEval')&&_0x12cda8['contains'](_0x39b371,_0x20be0b)&&(_0x20be0b['src']?_0x12cda8['_evalUrl']&&_0x12cda8['_evalUrl'](_0x20be0b['src']):_0xb335f(_0x20be0b['textContent']['replace'](_0x1e754b,''),_0x39b371));

}
}return _0x37193e;

}function _0x319d8c(_0x55f153,_0x2face9,_0x5e905b){
for(var _0x2470eb=_0x2face9?_0x12cda8['filter'](_0x2face9,_0x55f153):_0x55f153,_0x386d08=0x0;
null!=(_0x2face9=_0x2470eb[_0x386d08]);
_0x386d08++)_0x5e905b||0x1!==_0x2face9['nodeType']||_0x12cda8['cleanData'](_0x4f9d18(_0x2face9)),_0x2face9['parentNode']&&(_0x5e905b&&_0x12cda8['contains'](_0x2face9['ownerDocument'],_0x2face9)&&_0x38d93d(_0x4f9d18(_0x2face9,'script')),_0x2face9['parentNode']['removeChild'](_0x2face9));
return _0x55f153;

}function _0x252d9e(_0x39fd16,_0xf9dc23,_0x4cd24d){
var _0x10f243,_0x1e8ed8,_0x369eb0,_0x2855b8,_0x5f1f1c=_0x39fd16['style'];
return _0x4cd24d=_0x4cd24d||_0x3f4d12(_0x39fd16),_0x4cd24d&&(_0x2855b8=_0x4cd24d['getPropertyValue'](_0xf9dc23)||_0x4cd24d[_0xf9dc23],''!==_0x2855b8||_0x12cda8['contains'](_0x39fd16['ownerDocument'],_0x39fd16)||(_0x2855b8=_0x12cda8['style'](_0x39fd16,_0xf9dc23)),!_0x1d2177['pixelMarginRight']()&&_0x1db93d['test'](_0x2855b8)&&_0x63a8a0['test'](_0xf9dc23)&&(_0x10f243=_0x5f1f1c['width'],_0x1e8ed8=_0x5f1f1c['minWidth'],_0x369eb0=_0x5f1f1c['maxWidth'],_0x5f1f1c['minWidth']=_0x5f1f1c['maxWidth']=_0x5f1f1c['width']=_0x2855b8,_0x2855b8=_0x4cd24d['width'],_0x5f1f1c['width']=_0x10f243,_0x5f1f1c['minWidth']=_0x1e8ed8,_0x5f1f1c['maxWidth']=_0x369eb0)),void 0x0!==_0x2855b8?_0x2855b8+'':_0x2855b8;

}function _0x944b5c(_0x5ab932,_0x40f94e){
return{
'get':function(){
return _0x5ab932()?void delete this['get']:(this['get']=_0x40f94e)['apply'](this,arguments);

}
};

}function _0x200c00(_0x4710d4){
var _0xc38e50=_0x12cda8['cssProps'][_0x4710d4];
if(!_0xc38e50){
var _0xc38e50=_0x12cda8['cssProps'],_0x125f2e;
_0x2d86d4:if(_0x125f2e=_0x4710d4,!(_0x125f2e in _0x8965d)){
for(var _0x5b1660=_0x125f2e[0x0]['toUpperCase']()+_0x125f2e['slice'](0x1),_0x357983=_0x3758d8['length'];
_0x357983--;
)if(_0x125f2e=_0x3758d8[_0x357983]+_0x5b1660,_0x125f2e in _0x8965d)break _0x2d86d4;
_0x125f2e=void 0x0;

}_0xc38e50=_0xc38e50[_0x4710d4]=_0x125f2e||_0x4710d4;

}return _0xc38e50;

}function _0x1d77c2(_0xf69cfa,_0x5cb833,_0x45c958){
return(_0xf69cfa=_0x5a6ec2['exec'](_0x5cb833))?Math['max'](0x0,_0xf69cfa[0x2]-(_0x45c958||0x0))+(_0xf69cfa[0x3]||'px'):_0x5cb833;

}function _0x42d2b1(_0x9c6942,_0x57a5c5,_0x4a81ad,_0x3cbe8d,_0x3ca04e){
var _0x2b0ecd=0x0;
for(_0x57a5c5=_0x4a81ad===(_0x3cbe8d?'border':'content')?0x4:'width'===_0x57a5c5?0x1:0x0;
0x4>_0x57a5c5;
_0x57a5c5+=0x2)'margin'===_0x4a81ad&&(_0x2b0ecd+=_0x12cda8['css'](_0x9c6942,_0x4a81ad+_0x241f1e[_0x57a5c5],!0x0,_0x3ca04e)),_0x3cbe8d?('content'===_0x4a81ad&&(_0x2b0ecd-=_0x12cda8['css'](_0x9c6942,'padding'+_0x241f1e[_0x57a5c5],!0x0,_0x3ca04e)),'margin'!==_0x4a81ad&&(_0x2b0ecd-=_0x12cda8['css'](_0x9c6942,'border'+_0x241f1e[_0x57a5c5]+'Width',!0x0,_0x3ca04e))):(_0x2b0ecd+=_0x12cda8['css'](_0x9c6942,'padding'+_0x241f1e[_0x57a5c5],!0x0,_0x3ca04e),'padding'!==_0x4a81ad&&(_0x2b0ecd+=_0x12cda8['css'](_0x9c6942,'border'+_0x241f1e[_0x57a5c5]+'Width',!0x0,_0x3ca04e)));
return _0x2b0ecd;

}function _0x587653(_0x5e9695,_0x4002b4,_0x1055e0){
var _0x2ce789,_0x1e44b2=_0x3f4d12(_0x5e9695),_0x18f3d7=_0x252d9e(_0x5e9695,_0x4002b4,_0x1e44b2),_0x115aba='border-box'===_0x12cda8['css'](_0x5e9695,'boxSizing',!0x1,_0x1e44b2);
return _0x1db93d['test'](_0x18f3d7)?_0x18f3d7:(_0x2ce789=_0x115aba&&(_0x1d2177['boxSizingReliable']()||_0x18f3d7===_0x5e9695['style'][_0x4002b4]),'auto'===_0x18f3d7&&(_0x18f3d7=_0x5e9695['offset'+_0x4002b4[0x0]['toUpperCase']()+_0x4002b4['slice'](0x1)]),_0x18f3d7=parseFloat(_0x18f3d7)||0x0,_0x18f3d7+_0x42d2b1(_0x5e9695,_0x4002b4,_0x1055e0||(_0x115aba?'border':'content'),_0x2ce789,_0x1e44b2)+'px');

}function _0x9249f(_0x35ea5c,_0x1eab3e,_0x2847d4,_0x374e55,_0x11b77e){
return new _0x9249f['prototype']['init'](_0x35ea5c,_0x1eab3e,_0x2847d4,_0x374e55,_0x11b77e);

}function _0x59389b(){
_0x66e534&&(!0x1===_0x5cade8['hidden']&&_0x5b8cbd['requestAnimationFrame']?_0x5b8cbd['requestAnimationFrame'](_0x59389b):_0x5b8cbd['setTimeout'](_0x59389b,_0x12cda8['fx']['interval']),_0x12cda8['fx']['tick']());

}function _0x5a2933(){
return _0x5b8cbd['setTimeout'](function(){
_0x266885=void 0x0;

}),_0x266885=_0x12cda8['now']();

}function _0x345ac5(_0x3321fb,_0x678f19){
var _0x52225a,_0x32daa9=0x0,_0x494c7f={
'height':_0x3321fb
};
for(_0x678f19=_0x678f19?0x1:0x0;
0x4>_0x32daa9;
_0x32daa9+=0x2-_0x678f19)_0x52225a=_0x241f1e[_0x32daa9],_0x494c7f['margin'+_0x52225a]=_0x494c7f['padding'+_0x52225a]=_0x3321fb;
return _0x678f19&&(_0x494c7f['opacity']=_0x494c7f['width']=_0x3321fb),_0x494c7f;

}function _0x253627(_0xfbf693,_0x46a24a,_0x2cbe58){
for(var _0x286846,_0x496204=(_0x3f1c50['tweeners'][_0x46a24a]||[])['concat'](_0x3f1c50['tweeners']['*']),_0x3a0676=0x0,_0x2348d4=_0x496204['length'];
_0x3a0676<_0x2348d4;
_0x3a0676++)if(_0x286846=_0x496204[_0x3a0676]['call'](_0x2cbe58,_0x46a24a,_0xfbf693))return _0x286846;

}function _0x3f1c50(_0x35b478,_0x33e13a,_0x1ecc18){
var _0x400fc0,_0x375e35,_0x359f07=0x0,_0x2711a2=_0x3f1c50['prefilters']['length'],_0x38eb3d=_0x12cda8['Deferred']()['always'](function(){
delete _0x2f4753['elem'];

}),_0x2f4753=function(){
if(_0x375e35)return!0x1;
for(var _0x1101f8=_0x266885||_0x5a2933(),_0x1101f8=Math['max'](0x0,_0x21ae6d['startTime']+_0x21ae6d['duration']-_0x1101f8),_0x5120ed=0x1-(_0x1101f8/_0x21ae6d['duration']||0x0),_0x161b5d=0x0,_0x53ae5b=_0x21ae6d['tweens']['length'];
_0x161b5d<_0x53ae5b;
_0x161b5d++)_0x21ae6d['tweens'][_0x161b5d]['run'](_0x5120ed);
return _0x38eb3d['notifyWith'](_0x35b478,[_0x21ae6d,_0x5120ed,_0x1101f8]),0x1>_0x5120ed&&_0x53ae5b?_0x1101f8:(_0x53ae5b||_0x38eb3d['notifyWith'](_0x35b478,[_0x21ae6d,0x1,0x0]),_0x38eb3d['resolveWith'](_0x35b478,[_0x21ae6d]),!0x1);

},_0x21ae6d=_0x38eb3d['promise']({
'elem':_0x35b478,'props':_0x12cda8['extend']({

},_0x33e13a),'opts':_0x12cda8['extend'](!0x0,{
'specialEasing':{

},'easing':_0x12cda8['easing']['_default']
},_0x1ecc18),'originalProperties':_0x33e13a,'originalOptions':_0x1ecc18,'startTime':_0x266885||_0x5a2933(),'duration':_0x1ecc18['duration'],'tweens':[],'createTween':function(_0x268b11,_0x5d59f6){
var _0x18de05=_0x12cda8['Tween'](_0x35b478,_0x21ae6d['opts'],_0x268b11,_0x5d59f6,_0x21ae6d['opts']['specialEasing'][_0x268b11]||_0x21ae6d['opts']['easing']);
return _0x21ae6d['tweens']['push'](_0x18de05),_0x18de05;

},'stop':function(_0x4b6811){
var _0x44d848=0x0,_0x8d728a=_0x4b6811?_0x21ae6d['tweens']['length']:0x0;
if(_0x375e35)return this;
for(_0x375e35=!0x0;
_0x44d848<_0x8d728a;
_0x44d848++)_0x21ae6d['tweens'][_0x44d848]['run'](0x1);
return _0x4b6811?(_0x38eb3d['notifyWith'](_0x35b478,[_0x21ae6d,0x1,0x0]),_0x38eb3d['resolveWith'](_0x35b478,[_0x21ae6d,_0x4b6811])):_0x38eb3d['rejectWith'](_0x35b478,[_0x21ae6d,_0x4b6811]),this;

}
});
_0x33e13a=_0x21ae6d['props'],_0x1ecc18=_0x21ae6d['opts']['specialEasing'];
var _0x51ffcb,_0x32b660,_0x33d8f9,_0x381b98;
for(_0x400fc0 in _0x33e13a)if(_0x51ffcb=_0x12cda8['camelCase'](_0x400fc0),_0x32b660=_0x1ecc18[_0x51ffcb],_0x33d8f9=_0x33e13a[_0x400fc0],Array['isArray'](_0x33d8f9)&&(_0x32b660=_0x33d8f9[0x1],_0x33d8f9=_0x33e13a[_0x400fc0]=_0x33d8f9[0x0]),_0x400fc0!==_0x51ffcb&&(_0x33e13a[_0x51ffcb]=_0x33d8f9,delete _0x33e13a[_0x400fc0]),_0x381b98=_0x12cda8['cssHooks'][_0x51ffcb],_0x381b98&&'expand'in _0x381b98){
for(_0x400fc0 in(_0x33d8f9=_0x381b98['expand'](_0x33d8f9),delete _0x33e13a[_0x51ffcb],_0x33d8f9))_0x400fc0 in _0x33e13a||(_0x33e13a[_0x400fc0]=_0x33d8f9[_0x400fc0],_0x1ecc18[_0x400fc0]=_0x32b660);

}else _0x1ecc18[_0x51ffcb]=_0x32b660;
for(;
_0x359f07<_0x2711a2;
_0x359f07++)if(_0x400fc0=_0x3f1c50['prefilters'][_0x359f07]['call'](_0x21ae6d,_0x35b478,_0x33e13a,_0x21ae6d['opts']))return _0x12cda8['isFunction'](_0x400fc0['stop'])&&(_0x12cda8['_queueHooks'](_0x21ae6d['elem'],_0x21ae6d['opts']['queue'])['stop']=_0x12cda8['proxy'](_0x400fc0['stop'],_0x400fc0)),_0x400fc0;
return _0x12cda8['map'](_0x33e13a,_0x253627,_0x21ae6d),_0x12cda8['isFunction'](_0x21ae6d['opts']['start'])&&_0x21ae6d['opts']['start']['call'](_0x35b478,_0x21ae6d),_0x21ae6d['progress'](_0x21ae6d['opts']['progress'])['done'](_0x21ae6d['opts']['done'],_0x21ae6d['opts']['complete'])['fail'](_0x21ae6d['opts']['fail'])['always'](_0x21ae6d['opts']['always']),_0x12cda8['fx']['timer'](_0x12cda8['extend'](_0x2f4753,{
'elem':_0x35b478,'anim':_0x21ae6d,'queue':_0x21ae6d['opts']['queue']
})),_0x21ae6d;

}function _0x3a36f1(_0x339e6d){
return(_0x339e6d['match'](_0x53df13)||[])['join']('\x20');

}function _0x2339b9(_0x180f60){
return _0x180f60['getAttribute']&&_0x180f60['getAttribute']('class')||'';

}function _0xe34bf6(_0x4b8376,_0x10cc00,_0x3519b9,_0x349597){
var _0x2af307;
if(Array['isArray'](_0x10cc00))_0x12cda8['each'](_0x10cc00,function(_0x4d3b95,_0x29867e){
_0x3519b9||_0x54a51a['test'](_0x4b8376)?_0x349597(_0x4b8376,_0x29867e):_0xe34bf6(_0x4b8376+'['+('object'==typeof _0x29867e&&null!=_0x29867e?_0x4d3b95:'')+']',_0x29867e,_0x3519b9,_0x349597);

});
else{
if(_0x3519b9||'object'!==_0x12cda8['type'](_0x10cc00))_0x349597(_0x4b8376,_0x10cc00);
else{
for(_0x2af307 in _0x10cc00)_0xe34bf6(_0x4b8376+'['+_0x2af307+']',_0x10cc00[_0x2af307],_0x3519b9,_0x349597);

}
}
}function _0x302fb0(_0x1f6f39){
return function(_0xfa8c3b,_0x797c63){
'string'!=typeof _0xfa8c3b&&(_0x797c63=_0xfa8c3b,_0xfa8c3b='*');
var _0x173d24,_0x13f707=0x0,_0x148b28=_0xfa8c3b['toLowerCase']()['match'](_0x53df13)||[];
if(_0x12cda8['isFunction'](_0x797c63)){
for(;
_0x173d24=_0x148b28[_0x13f707++];
)'+'===_0x173d24[0x0]?(_0x173d24=_0x173d24['slice'](0x1)||'*',(_0x1f6f39[_0x173d24]=_0x1f6f39[_0x173d24]||[])['unshift'](_0x797c63)):(_0x1f6f39[_0x173d24]=_0x1f6f39[_0x173d24]||[])['push'](_0x797c63);

}
};

}function _0x2bdbba(_0x162a77,_0x529e6e,_0x567418,_0x57cf3f){
function _0x321e76(_0x29ea26){
var _0x57ef50;
return _0x1cabea[_0x29ea26]=!0x0,_0x12cda8['each'](_0x162a77[_0x29ea26]||[],function(_0x3d7f27,_0x500aa5){
var _0x108e53=_0x500aa5(_0x529e6e,_0x567418,_0x57cf3f);
return'string'!=typeof _0x108e53||_0x2c85be||_0x1cabea[_0x108e53]?_0x2c85be?!(_0x57ef50=_0x108e53):void 0x0:(_0x529e6e['dataTypes']['unshift'](_0x108e53),_0x321e76(_0x108e53),!0x1);

}),_0x57ef50;

}var _0x1cabea={

},_0x2c85be=_0x162a77===_0x33d11c;
return _0x321e76(_0x529e6e['dataTypes'][0x0])||!_0x1cabea['*']&&_0x321e76('*');

}function _0x4acc33(_0x24c7d1,_0xfbac5c){
var _0xf38aae,_0x5ed6de,_0x1b63b2=_0x12cda8['ajaxSettings']['flatOptions']||{

};
for(_0xf38aae in _0xfbac5c)void 0x0!==_0xfbac5c[_0xf38aae]&&((_0x1b63b2[_0xf38aae]?_0x24c7d1:_0x5ed6de||(_0x5ed6de={

}))[_0xf38aae]=_0xfbac5c[_0xf38aae]);
return _0x5ed6de&&_0x12cda8['extend'](!0x0,_0x24c7d1,_0x5ed6de),_0x24c7d1;

}var _0x5df5bf=[],_0x5cade8=_0x5b8cbd['document'],_0x45dd47=Object['getPrototypeOf'],_0x44f002=_0x5df5bf['slice'],_0x356d23=_0x5df5bf['concat'],_0x5c056d=_0x5df5bf['push'],_0x1beea7=_0x5df5bf['indexOf'],_0x469275={

},_0x4534de=_0x469275['toString'],_0x1fcc0e=_0x469275['hasOwnProperty'],_0x1a2637=_0x1fcc0e['toString'],_0x507f6a=_0x1a2637['call'](Object),_0x1d2177={

},_0x12cda8=function(_0x5e8142,_0x289767){
return new _0x12cda8['fn']['init'](_0x5e8142,_0x289767);

},_0x1e320b=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x5cb08=/^-ms-/,_0x337cfb=/-([a-z])/g,_0x43cb22=function(_0x4c5bcf,_0xf7bb17){
return _0xf7bb17['toUpperCase']();

};
_0x12cda8['fn']=_0x12cda8['prototype']={
'jquery':'3.2.1','constructor':_0x12cda8,'length':0x0,'toArray':function(){
return _0x44f002['call'](this);

},'get':function(_0x460fab){
return null==_0x460fab?_0x44f002['call'](this):0x0>_0x460fab?this[_0x460fab+this['length']]:this[_0x460fab];

},'pushStack':function(_0x6ff0ce){
return _0x6ff0ce=_0x12cda8['merge'](this['constructor'](),_0x6ff0ce),(_0x6ff0ce['prevObject']=this,_0x6ff0ce);

},'each':function(_0x3f7b79){
return _0x12cda8['each'](this,_0x3f7b79);

},'map':function(_0xd57df5){
return this['pushStack'](_0x12cda8['map'](this,function(_0x385ba1,_0x56c0cb){
return _0xd57df5['call'](_0x385ba1,_0x56c0cb,_0x385ba1);

}));

},'slice':function(){
return this['pushStack'](_0x44f002['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x12cde1){
var _0x19a210=this['length'];
return _0x12cde1=+_0x12cde1+(0x0>_0x12cde1?_0x19a210:0x0),this['pushStack'](0x0<=_0x12cde1&&_0x12cde1<_0x19a210?[this[_0x12cde1]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x5c056d,'sort':_0x5df5bf['sort'],'splice':_0x5df5bf['splice']
},_0x12cda8['extend']=_0x12cda8['fn']['extend']=function(){
var _0x523bc8,_0x3c5b2b,_0x45bb80,_0x23c0d6,_0x7d16fe,_0x4e6c3f,_0x17114c=arguments[0x0]||{

},_0x34f16e=0x1,_0x3f51e0=arguments['length'],_0x32ae3c=!0x1;
'boolean'==typeof _0x17114c&&(_0x32ae3c=_0x17114c,_0x17114c=arguments[_0x34f16e]||{

},_0x34f16e++),'object'==typeof _0x17114c||_0x12cda8['isFunction'](_0x17114c)||(_0x17114c={

});
for(_0x34f16e===_0x3f51e0&&(_0x17114c=this,_0x34f16e--);
_0x34f16e<_0x3f51e0;
_0x34f16e++)if(null!=(_0x523bc8=arguments[_0x34f16e])){
for(_0x3c5b2b in _0x523bc8)_0x45bb80=_0x17114c[_0x3c5b2b],_0x23c0d6=_0x523bc8[_0x3c5b2b],_0x17114c!==_0x23c0d6&&(_0x32ae3c&&_0x23c0d6&&(_0x12cda8['isPlainObject'](_0x23c0d6)||(_0x7d16fe=Array['isArray'](_0x23c0d6)))?(_0x7d16fe?(_0x7d16fe=!0x1,_0x4e6c3f=_0x45bb80&&Array['isArray'](_0x45bb80)?_0x45bb80:[]):_0x4e6c3f=_0x45bb80&&_0x12cda8['isPlainObject'](_0x45bb80)?_0x45bb80:{

},_0x17114c[_0x3c5b2b]=_0x12cda8['extend'](_0x32ae3c,_0x4e6c3f,_0x23c0d6)):void 0x0!==_0x23c0d6&&(_0x17114c[_0x3c5b2b]=_0x23c0d6));

}return _0x17114c;

},_0x12cda8['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x1e4fc5){
throw Error(_0x1e4fc5);

},'noop':function(){

},'isFunction':function(_0x2e3eef){
return'function'===_0x12cda8['type'](_0x2e3eef);

},'isWindow':function(_0x5c2c32){
return null!=_0x5c2c32&&_0x5c2c32===_0x5c2c32['window'];

},'isNumeric':function(_0x553230){
var _0x46b024=_0x12cda8['type'](_0x553230);
return('number'===_0x46b024||'string'===_0x46b024)&&!isNaN(_0x553230-parseFloat(_0x553230));

},'isPlainObject':function(_0x20fa56){
var _0x2cf996,_0x32be47;
return!(!_0x20fa56||'[object\x20Object]'!==_0x4534de['call'](_0x20fa56))&&(!(_0x2cf996=_0x45dd47(_0x20fa56))||(_0x32be47=_0x1fcc0e['call'](_0x2cf996,'constructor')&&_0x2cf996['constructor'],'function'==typeof _0x32be47&&_0x1a2637['call'](_0x32be47)===_0x507f6a));

},'isEmptyObject':function(_0x2e9aa9){
for(var _0x47f4ab in _0x2e9aa9)return!0x1;
return!0x0;

},'type':function(_0x17a9c2){
return null==_0x17a9c2?_0x17a9c2+'':'object'==typeof _0x17a9c2||'function'==typeof _0x17a9c2?_0x469275[_0x4534de['call'](_0x17a9c2)]||'object':typeof _0x17a9c2;

},'globalEval':function(_0x1ed538){
_0xb335f(_0x1ed538);

},'camelCase':function(_0x38a234){
return _0x38a234['replace'](_0x5cb08,'ms-')['replace'](_0x337cfb,_0x43cb22);

},'each':function(_0x4d17f9,_0x596374){
var _0x42a85c,_0x3e590d=0x0;
if(_0x386443(_0x4d17f9)){
for(_0x42a85c=_0x4d17f9['length'];
_0x3e590d<_0x42a85c&&!0x1!==_0x596374['call'](_0x4d17f9[_0x3e590d],_0x3e590d,_0x4d17f9[_0x3e590d]);
_0x3e590d++);

}else{
for(_0x3e590d in _0x4d17f9)if(!0x1===_0x596374['call'](_0x4d17f9[_0x3e590d],_0x3e590d,_0x4d17f9[_0x3e590d]))break;

}return _0x4d17f9;

},'trim':function(_0x22a5b1){
return null==_0x22a5b1?'':(_0x22a5b1+'')['replace'](_0x1e320b,'');

},'makeArray':function(_0xe6e8d3,_0x59c035){
var _0x19d75a=_0x59c035||[];
return null!=_0xe6e8d3&&(_0x386443(Object(_0xe6e8d3))?_0x12cda8['merge'](_0x19d75a,'string'==typeof _0xe6e8d3?[_0xe6e8d3]:_0xe6e8d3):_0x5c056d['call'](_0x19d75a,_0xe6e8d3)),_0x19d75a;

},'inArray':function(_0x348494,_0x4b8fba,_0x3fcc31){
return null==_0x4b8fba?-0x1:_0x1beea7['call'](_0x4b8fba,_0x348494,_0x3fcc31);

},'merge':function(_0x58c895,_0x2e1e9b){
for(var _0x10a329=+_0x2e1e9b['length'],_0x13f727=0x0,_0x397ebc=_0x58c895['length'];
_0x13f727<_0x10a329;
_0x13f727++)_0x58c895[_0x397ebc++]=_0x2e1e9b[_0x13f727];
return _0x58c895['length']=_0x397ebc,_0x58c895;

},'grep':function(_0x5e47af,_0x28fee6,_0x3bd5da){
for(var _0x3e010b=[],_0x117c8f=0x0,_0x10bb62=_0x5e47af['length'],_0x38680c=!_0x3bd5da;
_0x117c8f<_0x10bb62;
_0x117c8f++)_0x3bd5da=!_0x28fee6(_0x5e47af[_0x117c8f],_0x117c8f),_0x3bd5da!==_0x38680c&&_0x3e010b['push'](_0x5e47af[_0x117c8f]);
return _0x3e010b;

},'map':function(_0x3f8f7e,_0x222d66,_0x3dc998){
var _0x92e34f,_0x163667,_0x3de994=0x0,_0x4a4a69=[];
if(_0x386443(_0x3f8f7e)){
for(_0x92e34f=_0x3f8f7e['length'];
_0x3de994<_0x92e34f;
_0x3de994++)_0x163667=_0x222d66(_0x3f8f7e[_0x3de994],_0x3de994,_0x3dc998),null!=_0x163667&&_0x4a4a69['push'](_0x163667);

}else{
for(_0x3de994 in _0x3f8f7e)_0x163667=_0x222d66(_0x3f8f7e[_0x3de994],_0x3de994,_0x3dc998),null!=_0x163667&&_0x4a4a69['push'](_0x163667);

}return _0x356d23['apply']([],_0x4a4a69);

},'guid':0x1,'proxy':function(_0x5f3f5e,_0x4e061b){
var _0xebc877,_0x35b0d2,_0x3bdcfb;
if('string'==typeof _0x4e061b&&(_0xebc877=_0x5f3f5e[_0x4e061b],_0x4e061b=_0x5f3f5e,_0x5f3f5e=_0xebc877),_0x12cda8['isFunction'](_0x5f3f5e))return _0x35b0d2=_0x44f002['call'](arguments,0x2),_0x3bdcfb=function(){
return _0x5f3f5e['apply'](_0x4e061b||this,_0x35b0d2['concat'](_0x44f002['call'](arguments)));

},_0x3bdcfb['guid']=_0x5f3f5e['guid']=_0x5f3f5e['guid']||_0x12cda8['guid']++,_0x3bdcfb;

},'now':Date['now'],'support':_0x1d2177
}),'function'==typeof Symbol&&(_0x12cda8['fn'][Symbol['iterator']]=_0x5df5bf[Symbol['iterator']]),_0x12cda8['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x2188f1,_0x274eb0){
_0x469275['[object\x20'+_0x274eb0+']']=_0x274eb0['toLowerCase']();

});
var _0x5f3186,_0x35270a=_0x5b8cbd,_0x53779c=function(_0x2fa90a,_0x2c72be,_0xb18368,_0x4c37e3){
var _0x2ec8bb,_0x45affc,_0x20fcd9,_0x2a6c98,_0xacf74,_0x540d4e=_0x2c72be&&_0x2c72be['ownerDocument'],_0x2a7679=_0x2c72be?_0x2c72be['nodeType']:0x9;
if(_0xb18368=_0xb18368||[],'string'!=typeof _0x2fa90a||!_0x2fa90a||0x1!==_0x2a7679&&0x9!==_0x2a7679&&0xb!==_0x2a7679)return _0xb18368;
if(!_0x4c37e3&&((_0x2c72be?_0x2c72be['ownerDocument']||_0x2c72be:_0x867194)!==_0x34faea&&_0x36de34(_0x2c72be),_0x2c72be=_0x2c72be||_0x34faea,_0xa2d6f0)){
if(0xb!==_0x2a7679&&(_0x2a6c98=_0x5ee33e['exec'](_0x2fa90a))){
if(_0x2ec8bb=_0x2a6c98[0x1]){
if(0x9===_0x2a7679){
if(!(_0x45affc=_0x2c72be['getElementById'](_0x2ec8bb)))return _0xb18368;
if(_0x45affc['id']===_0x2ec8bb)return _0xb18368['push'](_0x45affc),_0xb18368;

}else{
if(_0x540d4e&&(_0x45affc=_0x540d4e['getElementById'](_0x2ec8bb))&&_0x45fe11(_0x2c72be,_0x45affc)&&_0x45affc['id']===_0x2ec8bb)return _0xb18368['push'](_0x45affc),_0xb18368;

}
}else{
if(_0x2a6c98[0x2])return _0x3b02a2['apply'](_0xb18368,_0x2c72be['getElementsByTagName'](_0x2fa90a)),_0xb18368;
if((_0x2ec8bb=_0x2a6c98[0x3])&&_0x2211ac['getElementsByClassName']&&_0x2c72be['getElementsByClassName'])return _0x3b02a2['apply'](_0xb18368,_0x2c72be['getElementsByClassName'](_0x2ec8bb)),_0xb18368;

}
}if(_0x2211ac['qsa']&&!_0x5e2c1a[_0x2fa90a+'\x20']&&(!_0x91b37||!_0x91b37['test'](_0x2fa90a))){
if(0x1!==_0x2a7679)_0x540d4e=_0x2c72be,_0xacf74=_0x2fa90a;
else{
if('object'!==_0x2c72be['nodeName']['toLowerCase']()){
(_0x20fcd9=_0x2c72be['getAttribute']('id'))?_0x20fcd9=_0x20fcd9['replace'](_0x15a9a9,_0x488d22):_0x2c72be['setAttribute']('id',_0x20fcd9=_0x448874),_0x45affc=_0x1c07af(_0x2fa90a);
for(_0x2ec8bb=_0x45affc['length'];
_0x2ec8bb--;
)_0x45affc[_0x2ec8bb]='#'+_0x20fcd9+'\x20'+_0x2d25f9(_0x45affc[_0x2ec8bb]);
_0xacf74=_0x45affc['join'](','),_0x540d4e=_0x39409b['test'](_0x2fa90a)&&_0x4baacb(_0x2c72be['parentNode'])||_0x2c72be;

}
}if(_0xacf74)try{
return _0x3b02a2['apply'](_0xb18368,_0x540d4e['querySelectorAll'](_0xacf74)),_0xb18368;

}catch(_0x53dcf7){

}finally{
_0x20fcd9===_0x448874&&_0x2c72be['removeAttribute']('id');

}
}
}return _0x3d5680(_0x2fa90a['replace'](_0x1dbb44,'$1'),_0x2c72be,_0xb18368,_0x4c37e3);

},_0x15a218=function(){
function _0x1b7511(_0x30126d,_0x3bb95f){
return _0xb844f6['push'](_0x30126d+'\x20')>_0x3e6597['cacheLength']&&delete _0x1b7511[_0xb844f6['shift']()],_0x1b7511[_0x30126d+'\x20']=_0x3bb95f;

}var _0xb844f6=[];
return _0x1b7511;

},_0x203342=function(_0x4c4c4b){
return _0x4c4c4b[_0x448874]=!0x0,_0x4c4c4b;

},_0x5273f1=function(_0xaa6da4){
var _0x21c148=_0x34faea['createElement']('fieldset');
try{
return!!_0xaa6da4(_0x21c148);

}catch(_0x5691e5){
return!0x1;

}finally{
_0x21c148['parentNode']&&_0x21c148['parentNode']['removeChild'](_0x21c148);

}
},_0x25d2e1=function(_0x47bbb7,_0x2b6c8a){
for(var _0x576a21=_0x47bbb7['split']('|'),_0x538f25=_0x576a21['length'];
_0x538f25--;
)_0x3e6597['attrHandle'][_0x576a21[_0x538f25]]=_0x2b6c8a;

},_0x50fab1=function(_0x33cf24,_0x4936ae){
var _0x4f5ca7=_0x4936ae&&_0x33cf24,_0x5f4982=_0x4f5ca7&&0x1===_0x33cf24['nodeType']&&0x1===_0x4936ae['nodeType']&&_0x33cf24['sourceIndex']-_0x4936ae['sourceIndex'];
if(_0x5f4982)return _0x5f4982;
if(_0x4f5ca7){
for(;
_0x4f5ca7=_0x4f5ca7['nextSibling'];
)if(_0x4f5ca7===_0x4936ae)return-0x1;

}return _0x33cf24?0x1:-0x1;

},_0x17d230=function(_0x3226b9){
return function(_0x103faa){
return'input'===_0x103faa['nodeName']['toLowerCase']()&&_0x103faa['type']===_0x3226b9;

};

},_0x53e13f=function(_0x33faf4){
return function(_0x1fd560){
var _0x554a3d=_0x1fd560['nodeName']['toLowerCase']();
return('input'===_0x554a3d||'button'===_0x554a3d)&&_0x1fd560['type']===_0x33faf4;

};

},_0x4049b4=function(_0x18afce){
return function(_0x577119){
return'form'in _0x577119?_0x577119['parentNode']&&!0x1===_0x577119['disabled']?'label'in _0x577119?'label'in _0x577119['parentNode']?_0x577119['parentNode']['disabled']===_0x18afce:_0x577119['disabled']===_0x18afce:_0x577119['isDisabled']===_0x18afce||_0x577119['isDisabled']!==!_0x18afce&&_0x27106f(_0x577119)===_0x18afce:_0x577119['disabled']===_0x18afce:'label'in _0x577119&&_0x577119['disabled']===_0x18afce;

};

},_0x4b5f06=function(_0x16c909){
return _0x203342(function(_0x418b1b){
return _0x418b1b=+_0x418b1b,_0x203342(function(_0x2ef160,_0x548fbc){
for(var _0x449431,_0x4d6225=_0x16c909([],_0x2ef160['length'],_0x418b1b),_0x1935f1=_0x4d6225['length'];
_0x1935f1--;
)_0x2ef160[_0x449431=_0x4d6225[_0x1935f1]]&&(_0x2ef160[_0x449431]=!(_0x548fbc[_0x449431]=_0x2ef160[_0x449431]));

});

});

},_0x4baacb=function(_0x291ceb){
return _0x291ceb&&'undefined'!=typeof _0x291ceb['getElementsByTagName']&&_0x291ceb;

},_0x1684ed=function(){

},_0x2d25f9=function(_0x1afb50){
for(var _0x458b49=0x0,_0x3a7c54=_0x1afb50['length'],_0x4dc21c='';
_0x458b49<_0x3a7c54;
_0x458b49++)_0x4dc21c+=_0x1afb50[_0x458b49]['value'];
return _0x4dc21c;

},_0x2e110f=function(_0x171bc3,_0x4fa2b0,_0x509c3e){
var _0x144989=_0x4fa2b0['dir'],_0x3eb83b=_0x4fa2b0['next'],_0x2decb0=_0x3eb83b||_0x144989,_0x31f663=_0x509c3e&&'parentNode'===_0x2decb0,_0x337657=_0x13f64e++;
return _0x4fa2b0['first']?function(_0x57b3b2,_0x30d2bb,_0x5cd675){
for(;
_0x57b3b2=_0x57b3b2[_0x144989];
)if(0x1===_0x57b3b2['nodeType']||_0x31f663)return _0x171bc3(_0x57b3b2,_0x30d2bb,_0x5cd675);
return!0x1;

}:function(_0x2214a7,_0x2d63a6,_0x306a42){
var _0x89ab9f,_0x422329,_0x2ca52d,_0x4ceb1d=[_0x3d0abe,_0x337657];
if(_0x306a42)for(;
_0x2214a7=_0x2214a7[_0x144989];
){
if((0x1===_0x2214a7['nodeType']||_0x31f663)&&_0x171bc3(_0x2214a7,_0x2d63a6,_0x306a42))return!0x0;

}else{
for(;
_0x2214a7=_0x2214a7[_0x144989];
)if(0x1===_0x2214a7['nodeType']||_0x31f663){
if(_0x2ca52d=_0x2214a7[_0x448874]||(_0x2214a7[_0x448874]={

}),_0x422329=_0x2ca52d[_0x2214a7['uniqueID']]||(_0x2ca52d[_0x2214a7['uniqueID']]={

}),_0x3eb83b&&_0x3eb83b===_0x2214a7['nodeName']['toLowerCase']())_0x2214a7=_0x2214a7[_0x144989]||_0x2214a7;
else{
if((_0x89ab9f=_0x422329[_0x2decb0])&&_0x89ab9f[0x0]===_0x3d0abe&&_0x89ab9f[0x1]===_0x337657)return _0x4ceb1d[0x2]=_0x89ab9f[0x2];
if(_0x422329[_0x2decb0]=_0x4ceb1d,_0x4ceb1d[0x2]=_0x171bc3(_0x2214a7,_0x2d63a6,_0x306a42))return!0x0;

}
}
}return!0x1;

};

},_0x219b29=function(_0x14fa83){
return 0x1<_0x14fa83['length']?function(_0x2268ea,_0x23f4d6,_0x46f965){
for(var _0x35d53b=_0x14fa83['length'];
_0x35d53b--;
)if(!_0x14fa83[_0x35d53b](_0x2268ea,_0x23f4d6,_0x46f965))return!0x1;
return!0x0;

}:_0x14fa83[0x0];

},_0xd9baaf=function(_0x4208fa,_0x4888af,_0x5d0d63,_0x1f23fe,_0x5f095a){
for(var _0x5bcbdf,_0x4c3a67=[],_0x2ec8cb=0x0,_0x5add00=_0x4208fa['length'],_0x453b36=null!=_0x4888af;
_0x2ec8cb<_0x5add00;
_0x2ec8cb++)(_0x5bcbdf=_0x4208fa[_0x2ec8cb])&&(_0x5d0d63&&!_0x5d0d63(_0x5bcbdf,_0x1f23fe,_0x5f095a)||(_0x4c3a67['push'](_0x5bcbdf),_0x453b36&&_0x4888af['push'](_0x2ec8cb)));
return _0x4c3a67;

},_0x573727=function(_0x123da9,_0x99dbe9,_0x216f09,_0x418c16,_0x17d919,_0x4fa28b){
return _0x418c16&&!_0x418c16[_0x448874]&&(_0x418c16=_0x573727(_0x418c16)),_0x17d919&&!_0x17d919[_0x448874]&&(_0x17d919=_0x573727(_0x17d919,_0x4fa28b)),_0x203342(function(_0x3f3871,_0x31ef66,_0xd53f12,_0x19f86d){
var _0x14d05e,_0x16769f,_0x18d92d=[],_0xa5f465=[],_0x26306d=_0x31ef66['length'],_0x1561b1;
if(!(_0x1561b1=_0x3f3871)){
_0x1561b1=_0x99dbe9||'*';
for(var _0x222d74=_0xd53f12['nodeType']?[_0xd53f12]:_0xd53f12,_0x1387be=[],_0x38b18f=0x0,_0x36dae2=_0x222d74['length'];
_0x38b18f<_0x36dae2;
_0x38b18f++)_0x53779c(_0x1561b1,_0x222d74[_0x38b18f],_0x1387be);
_0x1561b1=_0x1387be;

}_0x1561b1=!_0x123da9||!_0x3f3871&&_0x99dbe9?_0x1561b1:_0xd9baaf(_0x1561b1,_0x18d92d,_0x123da9,_0xd53f12,_0x19f86d),_0x222d74=_0x216f09?_0x17d919||(_0x3f3871?_0x123da9:_0x26306d||_0x418c16)?[]:_0x31ef66:_0x1561b1;
if(_0x216f09&&_0x216f09(_0x1561b1,_0x222d74,_0xd53f12,_0x19f86d),_0x418c16){
_0x14d05e=_0xd9baaf(_0x222d74,_0xa5f465),_0x418c16(_0x14d05e,[],_0xd53f12,_0x19f86d);
for(_0xd53f12=_0x14d05e['length'];
_0xd53f12--;
)(_0x16769f=_0x14d05e[_0xd53f12])&&(_0x222d74[_0xa5f465[_0xd53f12]]=!(_0x1561b1[_0xa5f465[_0xd53f12]]=_0x16769f));

}if(_0x3f3871){
if(_0x17d919||_0x123da9){
if(_0x17d919){
_0x14d05e=[];
for(_0xd53f12=_0x222d74['length'];
_0xd53f12--;
)(_0x16769f=_0x222d74[_0xd53f12])&&_0x14d05e['push'](_0x1561b1[_0xd53f12]=_0x16769f);
_0x17d919(null,_0x222d74=[],_0x14d05e,_0x19f86d);

}for(_0xd53f12=_0x222d74['length'];
_0xd53f12--;
)(_0x16769f=_0x222d74[_0xd53f12])&&-0x1<(_0x14d05e=_0x17d919?_0x2b444e(_0x3f3871,_0x16769f):_0x18d92d[_0xd53f12])&&(_0x3f3871[_0x14d05e]=!(_0x31ef66[_0x14d05e]=_0x16769f));

}
}else _0x222d74=_0xd9baaf(_0x222d74===_0x31ef66?_0x222d74['splice'](_0x26306d,_0x222d74['length']):_0x222d74),_0x17d919?_0x17d919(null,_0x31ef66,_0x222d74,_0x19f86d):_0x3b02a2['apply'](_0x31ef66,_0x222d74);

});

},_0x4f70af=function(_0x31c720){
var _0x2f5d35,_0x58c07f,_0x305017,_0x1866b4=_0x31c720['length'],_0x421105=_0x3e6597['relative'][_0x31c720[0x0]['type']];
_0x58c07f=_0x421105||_0x3e6597['relative']['\x20'];
for(var _0x1b8aa1=_0x421105?0x1:0x0,_0x1a81d0=_0x2e110f(function(_0x437dfb){
return _0x437dfb===_0x2f5d35;

},_0x58c07f,!0x0),_0x149c7c=_0x2e110f(function(_0x59f28b){
return-0x1<_0x2b444e(_0x2f5d35,_0x59f28b);

},_0x58c07f,!0x0),_0x5b0779=[function(_0x5192dc,_0x1db5eb,_0x521656){
return _0x5192dc=!_0x421105&&(_0x521656||_0x1db5eb!==_0x19cc1e)||((_0x2f5d35=_0x1db5eb)['nodeType']?_0x1a81d0(_0x5192dc,_0x1db5eb,_0x521656):_0x149c7c(_0x5192dc,_0x1db5eb,_0x521656)),(_0x2f5d35=null,_0x5192dc);

}];
_0x1b8aa1<_0x1866b4;
_0x1b8aa1++)if(_0x58c07f=_0x3e6597['relative'][_0x31c720[_0x1b8aa1]['type']])_0x5b0779=[_0x2e110f(_0x219b29(_0x5b0779),_0x58c07f)];
else{
if(_0x58c07f=_0x3e6597['filter'][_0x31c720[_0x1b8aa1]['type']]['apply'](null,_0x31c720[_0x1b8aa1]['matches']),_0x58c07f[_0x448874]){
for(_0x305017=++_0x1b8aa1;
_0x305017<_0x1866b4&&!_0x3e6597['relative'][_0x31c720[_0x305017]['type']];
_0x305017++);
return _0x573727(0x1<_0x1b8aa1&&_0x219b29(_0x5b0779),0x1<_0x1b8aa1&&_0x2d25f9(_0x31c720['slice'](0x0,_0x1b8aa1-0x1)['concat']({
'value':'\x20'===_0x31c720[_0x1b8aa1-0x2]['type']?'*':''
}))['replace'](_0x1dbb44,'$1'),_0x58c07f,_0x1b8aa1<_0x305017&&_0x4f70af(_0x31c720['slice'](_0x1b8aa1,_0x305017)),_0x305017<_0x1866b4&&_0x4f70af(_0x31c720=_0x31c720['slice'](_0x305017)),_0x305017<_0x1866b4&&_0x2d25f9(_0x31c720));

}_0x5b0779['push'](_0x58c07f);

}return _0x219b29(_0x5b0779);

},_0xa5e7e2,_0x2211ac,_0x3e6597,_0x10a475,_0x5aaab4,_0x1c07af,_0x6be5c8,_0x3d5680,_0x19cc1e,_0x4a7d71,_0x26bb7a,_0x36de34,_0x34faea,_0x4d6fc9,_0xa2d6f0,_0x91b37,_0x234498,_0x234d75,_0x45fe11,_0x448874='sizzle'+0x1*new Date(),_0x867194=_0x35270a['document'],_0x3d0abe=0x0,_0x13f64e=0x0,_0x2f8910=_0x15a218(),_0x44f137=_0x15a218(),_0x5e2c1a=_0x15a218(),_0x5bde45=function(_0x346429,_0x3c5419){
return _0x346429===_0x3c5419&&(_0x26bb7a=!0x0),0x0;

},_0x58df3c={

}['hasOwnProperty'],_0x4dbcdf=[],_0xf2e748=_0x4dbcdf['pop'],_0x453b80=_0x4dbcdf['push'],_0x3b02a2=_0x4dbcdf['push'],_0x4b6477=_0x4dbcdf['slice'],_0x2b444e=function(_0x1632db,_0x133155){
for(var _0x2c757e=0x0,_0x5308de=_0x1632db['length'];
_0x2c757e<_0x5308de;
_0x2c757e++)if(_0x1632db[_0x2c757e]===_0x133155)return _0x2c757e;
return-0x1;

},_0x316508=/[\x20\t\r\n\f]+/g,_0x1dbb44=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x443deb=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x3dabb9=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x2afe95=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0xe31b64=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x4803db=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x154706={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x31577a=/^(?:input|select|textarea|button)$/i,_0x190cbd=/^h\d$/i,_0x1742ca=/^[^{
]+\{
\s*\[native \w/,_0x5ee33e=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x39409b=/[+~]/,_0x1e150e=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x474ecd=function(_0x46bf95,_0x405364,_0x4ada6b){
return _0x46bf95='0x'+_0x405364-0x10000,_0x46bf95!==_0x46bf95||_0x4ada6b?_0x405364:0x0>_0x46bf95?String['fromCharCode'](_0x46bf95+0x10000):String['fromCharCode'](_0x46bf95>>0xa|0xd800,0x3ff&_0x46bf95|0xdc00);

},_0x15a9a9=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x488d22=function(_0x5c47a2,_0x1b68e6){
return _0x1b68e6?'\x00'===_0x5c47a2?'�':_0x5c47a2['slice'](0x0,-0x1)+'\x5c'+_0x5c47a2['charCodeAt'](_0x5c47a2['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x5c47a2;

},_0x4282e2=function(){
_0x36de34();

},_0x27106f=_0x2e110f(function(_0x493d8a){
return!0x0===_0x493d8a['disabled']&&('form'in _0x493d8a||'label'in _0x493d8a);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x3b02a2['apply'](_0x4dbcdf=_0x4b6477['call'](_0x867194['childNodes']),_0x867194['childNodes']),_0x4dbcdf[_0x867194['childNodes']['length']]['nodeType'];

}catch(_0x30a01b){
_0x3b02a2={
'apply':_0x4dbcdf['length']?function(_0x4114f5,_0x3c0aaf){
_0x453b80['apply'](_0x4114f5,_0x4b6477['call'](_0x3c0aaf));

}:function(_0x387f9a,_0x3e567c){
for(var _0x1821dc=_0x387f9a['length'],_0x2c84ab=0x0;
_0x387f9a[_0x1821dc++]=_0x3e567c[_0x2c84ab++];
);
_0x387f9a['length']=_0x1821dc-0x1;

}
};

}_0x2211ac=_0x53779c['support']={

},_0x5aaab4=_0x53779c['isXML']=function(_0x4bea42){
return _0x4bea42=_0x4bea42&&(_0x4bea42['ownerDocument']||_0x4bea42)['documentElement'],!!_0x4bea42&&'HTML'!==_0x4bea42['nodeName'];

},_0x36de34=_0x53779c['setDocument']=function(_0x568677){
var _0x371e51,_0x5e4633;
return _0x568677=_0x568677?_0x568677['ownerDocument']||_0x568677:_0x867194,_0x568677!==_0x34faea&&0x9===_0x568677['nodeType']&&_0x568677['documentElement']?(_0x34faea=_0x568677,_0x4d6fc9=_0x34faea['documentElement'],_0xa2d6f0=!_0x5aaab4(_0x34faea),_0x867194!==_0x34faea&&(_0x5e4633=_0x34faea['defaultView'])&&_0x5e4633['top']!==_0x5e4633&&(_0x5e4633['addEventListener']?_0x5e4633['addEventListener']('unload',_0x4282e2,!0x1):_0x5e4633['attachEvent']&&_0x5e4633['attachEvent']('onunload',_0x4282e2)),_0x2211ac['attributes']=_0x5273f1(function(_0x398a55){
return _0x398a55['className']='i',!_0x398a55['getAttribute']('className');

}),_0x2211ac['getElementsByTagName']=_0x5273f1(function(_0x4b8a6a){
return _0x4b8a6a['appendChild'](_0x34faea['createComment']('')),!_0x4b8a6a['getElementsByTagName']('*')['length'];

}),_0x2211ac['getElementsByClassName']=_0x1742ca['test'](_0x34faea['getElementsByClassName']),_0x2211ac['getById']=_0x5273f1(function(_0x675bbe){
return _0x4d6fc9['appendChild'](_0x675bbe)['id']=_0x448874,!_0x34faea['getElementsByName']||!_0x34faea['getElementsByName'](_0x448874)['length'];

}),_0x2211ac['getById']?(_0x3e6597['filter']['ID']=function(_0x158da4){
var _0x71919b=_0x158da4['replace'](_0x1e150e,_0x474ecd);
return function(_0xa15190){
return _0xa15190['getAttribute']('id')===_0x71919b;

};

},_0x3e6597['find']['ID']=function(_0x26a7a5,_0x56db9c){
if('undefined'!=typeof _0x56db9c['getElementById']&&_0xa2d6f0){
var _0xeec6f2=_0x56db9c['getElementById'](_0x26a7a5);
return _0xeec6f2?[_0xeec6f2]:[];

}
}):(_0x3e6597['filter']['ID']=function(_0x2d62c4){
var _0x10ff0c=_0x2d62c4['replace'](_0x1e150e,_0x474ecd);
return function(_0x2535c9){
return(_0x2535c9='undefined'!=typeof _0x2535c9['getAttributeNode']&&_0x2535c9['getAttributeNode']('id'))&&_0x2535c9['value']===_0x10ff0c;

};

},_0x3e6597['find']['ID']=function(_0x2e6be2,_0x1e5bac){
if('undefined'!=typeof _0x1e5bac['getElementById']&&_0xa2d6f0){
var _0x96acc2,_0x4ff6cb,_0x29e9dc,_0xa84109=_0x1e5bac['getElementById'](_0x2e6be2);
if(_0xa84109){
if(_0x96acc2=_0xa84109['getAttributeNode']('id'),_0x96acc2&&_0x96acc2['value']===_0x2e6be2)return[_0xa84109];
_0x29e9dc=_0x1e5bac['getElementsByName'](_0x2e6be2);
for(_0x4ff6cb=0x0;
_0xa84109=_0x29e9dc[_0x4ff6cb++];
)if(_0x96acc2=_0xa84109['getAttributeNode']('id'),_0x96acc2&&_0x96acc2['value']===_0x2e6be2)return[_0xa84109];

}return[];

}
}),_0x3e6597['find']['TAG']=_0x2211ac['getElementsByTagName']?function(_0x3cb5db,_0x5766e8){
return'undefined'!=typeof _0x5766e8['getElementsByTagName']?_0x5766e8['getElementsByTagName'](_0x3cb5db):_0x2211ac['qsa']?_0x5766e8['querySelectorAll'](_0x3cb5db):void 0x0;

}:function(_0x2e53b4,_0x11aea4){
var _0x5745a0,_0x4920a3=[],_0x2d5a5f=0x0,_0x4ff2a7=_0x11aea4['getElementsByTagName'](_0x2e53b4);
if('*'===_0x2e53b4){
for(;
_0x5745a0=_0x4ff2a7[_0x2d5a5f++];
)0x1===_0x5745a0['nodeType']&&_0x4920a3['push'](_0x5745a0);
return _0x4920a3;

}return _0x4ff2a7;

},_0x3e6597['find']['CLASS']=_0x2211ac['getElementsByClassName']&&function(_0x11d833,_0x1d9a0f){
if('undefined'!=typeof _0x1d9a0f['getElementsByClassName']&&_0xa2d6f0)return _0x1d9a0f['getElementsByClassName'](_0x11d833);

},_0x234498=[],_0x91b37=[],(_0x2211ac['qsa']=_0x1742ca['test'](_0x34faea['querySelectorAll']))&&(_0x5273f1(function(_0x37440e){
_0x4d6fc9['appendChild'](_0x37440e)['innerHTML']='<a\x20id=\x27'+_0x448874+'\x27></a><select\x20id=\x27'+_0x448874+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x37440e['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x91b37['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x37440e['querySelectorAll']('[selected]')['length']||_0x91b37['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x37440e['querySelectorAll']('[id~='+_0x448874+'-]')['length']||_0x91b37['push']('~='),_0x37440e['querySelectorAll'](':checked')['length']||_0x91b37['push'](':checked'),_0x37440e['querySelectorAll']('a#'+_0x448874+'+*')['length']||_0x91b37['push']('.#.+[+~]');

}),_0x5273f1(function(_0x5484ea){
_0x5484ea['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x3fade6=_0x34faea['createElement']('input');
_0x3fade6['setAttribute']('type','hidden'),_0x5484ea['appendChild'](_0x3fade6)['setAttribute']('name','D'),_0x5484ea['querySelectorAll']('[name=d]')['length']&&_0x91b37['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x5484ea['querySelectorAll'](':enabled')['length']&&_0x91b37['push'](':enabled',':disabled'),_0x4d6fc9['appendChild'](_0x5484ea)['disabled']=!0x0,0x2!==_0x5484ea['querySelectorAll'](':disabled')['length']&&_0x91b37['push'](':enabled',':disabled'),_0x5484ea['querySelectorAll']('*,:x'),_0x91b37['push'](',.*:');

})),(_0x2211ac['matchesSelector']=_0x1742ca['test'](_0x234d75=_0x4d6fc9['matches']||_0x4d6fc9['webkitMatchesSelector']||_0x4d6fc9['mozMatchesSelector']||_0x4d6fc9['oMatchesSelector']||_0x4d6fc9['msMatchesSelector']))&&_0x5273f1(function(_0x178657){
_0x2211ac['disconnectedMatch']=_0x234d75['call'](_0x178657,'*'),_0x234d75['call'](_0x178657,'[s!=\x27\x27]:x'),_0x234498['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x91b37=_0x91b37['length']&&RegExp(_0x91b37['join']('|')),_0x234498=_0x234498['length']&&RegExp(_0x234498['join']('|')),_0x371e51=_0x1742ca['test'](_0x4d6fc9['compareDocumentPosition']),_0x45fe11=_0x371e51||_0x1742ca['test'](_0x4d6fc9['contains'])?function(_0x365546,_0x270279){
var _0x15ed4a=0x9===_0x365546['nodeType']?_0x365546['documentElement']:_0x365546,_0x2f0e3b=_0x270279&&_0x270279['parentNode'];
return _0x365546===_0x2f0e3b||!(!_0x2f0e3b||0x1!==_0x2f0e3b['nodeType']||!(_0x15ed4a['contains']?_0x15ed4a['contains'](_0x2f0e3b):_0x365546['compareDocumentPosition']&&0x10&_0x365546['compareDocumentPosition'](_0x2f0e3b)));

}:function(_0x1fee16,_0x4edf42){
if(_0x4edf42){
for(;
_0x4edf42=_0x4edf42['parentNode'];
)if(_0x4edf42===_0x1fee16)return!0x0;

}return!0x1;

},_0x5bde45=_0x371e51?function(_0x37598c,_0x20c4fc){
if(_0x37598c===_0x20c4fc)return _0x26bb7a=!0x0,0x0;
var _0x1ce834=!_0x37598c['compareDocumentPosition']-!_0x20c4fc['compareDocumentPosition'];
return _0x1ce834?_0x1ce834:(_0x1ce834=(_0x37598c['ownerDocument']||_0x37598c)===(_0x20c4fc['ownerDocument']||_0x20c4fc)?_0x37598c['compareDocumentPosition'](_0x20c4fc):0x1,0x1&_0x1ce834||!_0x2211ac['sortDetached']&&_0x20c4fc['compareDocumentPosition'](_0x37598c)===_0x1ce834?_0x37598c===_0x34faea||_0x37598c['ownerDocument']===_0x867194&&_0x45fe11(_0x867194,_0x37598c)?-0x1:_0x20c4fc===_0x34faea||_0x20c4fc['ownerDocument']===_0x867194&&_0x45fe11(_0x867194,_0x20c4fc)?0x1:_0x4a7d71?_0x2b444e(_0x4a7d71,_0x37598c)-_0x2b444e(_0x4a7d71,_0x20c4fc):0x0:0x4&_0x1ce834?-0x1:0x1);

}:function(_0x5e2ee8,_0x5bc0ab){
if(_0x5e2ee8===_0x5bc0ab)return _0x26bb7a=!0x0,0x0;
var _0xe25a8c,_0x3e13f3=0x0;
_0xe25a8c=_0x5e2ee8['parentNode'];
var _0x5f1242=_0x5bc0ab['parentNode'],_0x263bf3=[_0x5e2ee8],_0x2b3543=[_0x5bc0ab];
if(!_0xe25a8c||!_0x5f1242)return _0x5e2ee8===_0x34faea?-0x1:_0x5bc0ab===_0x34faea?0x1:_0xe25a8c?-0x1:_0x5f1242?0x1:_0x4a7d71?_0x2b444e(_0x4a7d71,_0x5e2ee8)-_0x2b444e(_0x4a7d71,_0x5bc0ab):0x0;
if(_0xe25a8c===_0x5f1242)return _0x50fab1(_0x5e2ee8,_0x5bc0ab);
for(_0xe25a8c=_0x5e2ee8;
_0xe25a8c=_0xe25a8c['parentNode'];
)_0x263bf3['unshift'](_0xe25a8c);
for(_0xe25a8c=_0x5bc0ab;
_0xe25a8c=_0xe25a8c['parentNode'];
)_0x2b3543['unshift'](_0xe25a8c);
for(;
_0x263bf3[_0x3e13f3]===_0x2b3543[_0x3e13f3];
)_0x3e13f3++;
return _0x3e13f3?_0x50fab1(_0x263bf3[_0x3e13f3],_0x2b3543[_0x3e13f3]):_0x263bf3[_0x3e13f3]===_0x867194?-0x1:_0x2b3543[_0x3e13f3]===_0x867194?0x1:0x0;

},_0x34faea):_0x34faea;

},_0x53779c['matches']=function(_0x2445d8,_0x2c8246){
return _0x53779c(_0x2445d8,null,null,_0x2c8246);

},_0x53779c['matchesSelector']=function(_0x164cf5,_0x5f54c6){
if((_0x164cf5['ownerDocument']||_0x164cf5)!==_0x34faea&&_0x36de34(_0x164cf5),_0x5f54c6=_0x5f54c6['replace'](_0x2afe95,'=\x27$1\x27]'),_0x2211ac['matchesSelector']&&_0xa2d6f0&&!_0x5e2c1a[_0x5f54c6+'\x20']&&(!_0x234498||!_0x234498['test'](_0x5f54c6))&&(!_0x91b37||!_0x91b37['test'](_0x5f54c6)))try{
var _0x30d95e=_0x234d75['call'](_0x164cf5,_0x5f54c6);
if(_0x30d95e||_0x2211ac['disconnectedMatch']||_0x164cf5['document']&&0xb!==_0x164cf5['document']['nodeType'])return _0x30d95e;

}catch(_0x28db3a){

}return 0x0<_0x53779c(_0x5f54c6,_0x34faea,null,[_0x164cf5])['length'];

},_0x53779c['contains']=function(_0x3f83d9,_0x3ee457){
return(_0x3f83d9['ownerDocument']||_0x3f83d9)!==_0x34faea&&_0x36de34(_0x3f83d9),_0x45fe11(_0x3f83d9,_0x3ee457);

},_0x53779c['attr']=function(_0x2d519f,_0x3d5872){
(_0x2d519f['ownerDocument']||_0x2d519f)!==_0x34faea&&_0x36de34(_0x2d519f);
var _0x36fff9=_0x3e6597['attrHandle'][_0x3d5872['toLowerCase']()],_0x36fff9=_0x36fff9&&_0x58df3c['call'](_0x3e6597['attrHandle'],_0x3d5872['toLowerCase']())?_0x36fff9(_0x2d519f,_0x3d5872,!_0xa2d6f0):void 0x0;
return void 0x0!==_0x36fff9?_0x36fff9:_0x2211ac['attributes']||!_0xa2d6f0?_0x2d519f['getAttribute'](_0x3d5872):(_0x36fff9=_0x2d519f['getAttributeNode'](_0x3d5872))&&_0x36fff9['specified']?_0x36fff9['value']:null;

},_0x53779c['escape']=function(_0x2c55d0){
return(_0x2c55d0+'')['replace'](_0x15a9a9,_0x488d22);

},_0x53779c['error']=function(_0x46d23c){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x46d23c);

},_0x53779c['uniqueSort']=function(_0x523411){
var _0x5ccd9b,_0xecf53b=[],_0x121785=0x0,_0x371db8=0x0;
if(_0x26bb7a=!_0x2211ac['detectDuplicates'],_0x4a7d71=!_0x2211ac['sortStable']&&_0x523411['slice'](0x0),_0x523411['sort'](_0x5bde45),_0x26bb7a){
for(;
_0x5ccd9b=_0x523411[_0x371db8++];
)_0x5ccd9b===_0x523411[_0x371db8]&&(_0x121785=_0xecf53b['push'](_0x371db8));
for(;
_0x121785--;
)_0x523411['splice'](_0xecf53b[_0x121785],0x1);

}return _0x4a7d71=null,_0x523411;

},_0x10a475=_0x53779c['getText']=function(_0x8f7f24){
var _0x45756c,_0x483fbd='',_0x38040e=0x0;
if(_0x45756c=_0x8f7f24['nodeType']){
if(0x1===_0x45756c||0x9===_0x45756c||0xb===_0x45756c){
if('string'==typeof _0x8f7f24['textContent'])return _0x8f7f24['textContent'];
for(_0x8f7f24=_0x8f7f24['firstChild'];
_0x8f7f24;
_0x8f7f24=_0x8f7f24['nextSibling'])_0x483fbd+=_0x10a475(_0x8f7f24);

}else{
if(0x3===_0x45756c||0x4===_0x45756c)return _0x8f7f24['nodeValue'];

}
}else{
for(;
_0x45756c=_0x8f7f24[_0x38040e++];
)_0x483fbd+=_0x10a475(_0x45756c);

}return _0x483fbd;

},_0x3e6597=_0x53779c['selectors']={
'cacheLength':0x32,'createPseudo':_0x203342,'match':_0x154706,'attrHandle':{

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
'ATTR':function(_0x267d56){
return _0x267d56[0x1]=_0x267d56[0x1]['replace'](_0x1e150e,_0x474ecd),_0x267d56[0x3]=(_0x267d56[0x3]||_0x267d56[0x4]||_0x267d56[0x5]||'')['replace'](_0x1e150e,_0x474ecd),'~='===_0x267d56[0x2]&&(_0x267d56[0x3]='\x20'+_0x267d56[0x3]+'\x20'),_0x267d56['slice'](0x0,0x4);

},'CHILD':function(_0x237c4f){
return _0x237c4f[0x1]=_0x237c4f[0x1]['toLowerCase'](),'nth'===_0x237c4f[0x1]['slice'](0x0,0x3)?(_0x237c4f[0x3]||_0x53779c['error'](_0x237c4f[0x0]),_0x237c4f[0x4]=+(_0x237c4f[0x4]?_0x237c4f[0x5]+(_0x237c4f[0x6]||0x1):0x2*('even'===_0x237c4f[0x3]||'odd'===_0x237c4f[0x3])),_0x237c4f[0x5]=+(_0x237c4f[0x7]+_0x237c4f[0x8]||'odd'===_0x237c4f[0x3])):_0x237c4f[0x3]&&_0x53779c['error'](_0x237c4f[0x0]),_0x237c4f;

},'PSEUDO':function(_0x3bbe93){
var _0x50465f,_0x1c47ea=!_0x3bbe93[0x6]&&_0x3bbe93[0x2];
return _0x154706['CHILD']['test'](_0x3bbe93[0x0])?null:(_0x3bbe93[0x3]?_0x3bbe93[0x2]=_0x3bbe93[0x4]||_0x3bbe93[0x5]||'':_0x1c47ea&&_0xe31b64['test'](_0x1c47ea)&&(_0x50465f=_0x1c07af(_0x1c47ea,!0x0))&&(_0x50465f=_0x1c47ea['indexOf'](')',_0x1c47ea['length']-_0x50465f)-_0x1c47ea['length'])&&(_0x3bbe93[0x0]=_0x3bbe93[0x0]['slice'](0x0,_0x50465f),_0x3bbe93[0x2]=_0x1c47ea['slice'](0x0,_0x50465f)),_0x3bbe93['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x3e5ba9){
var _0x1fcabc=_0x3e5ba9['replace'](_0x1e150e,_0x474ecd)['toLowerCase']();
return'*'===_0x3e5ba9?function(){
return!0x0;

}:function(_0x487e41){
return _0x487e41['nodeName']&&_0x487e41['nodeName']['toLowerCase']()===_0x1fcabc;

};

},'CLASS':function(_0x11552c){
var _0x4e99c7=_0x2f8910[_0x11552c+'\x20'];
return _0x4e99c7||(_0x4e99c7=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x11552c+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x2f8910(_0x11552c,function(_0x2c7a7f){
return _0x4e99c7['test']('string'==typeof _0x2c7a7f['className']&&_0x2c7a7f['className']||'undefined'!=typeof _0x2c7a7f['getAttribute']&&_0x2c7a7f['getAttribute']('class')||'');

});

},'ATTR':function(_0x2b3966,_0x14b50e,_0x3d3d6f){
return function(_0x58d8ec){
return _0x58d8ec=_0x53779c['attr'](_0x58d8ec,_0x2b3966),null==_0x58d8ec?'!='===_0x14b50e:!_0x14b50e||(_0x58d8ec+='','='===_0x14b50e?_0x58d8ec===_0x3d3d6f:'!='===_0x14b50e?_0x58d8ec!==_0x3d3d6f:'^='===_0x14b50e?_0x3d3d6f&&0x0===_0x58d8ec['indexOf'](_0x3d3d6f):'*='===_0x14b50e?_0x3d3d6f&&-0x1<_0x58d8ec['indexOf'](_0x3d3d6f):'$='===_0x14b50e?_0x3d3d6f&&_0x58d8ec['slice'](-_0x3d3d6f['length'])===_0x3d3d6f:'~='===_0x14b50e?-0x1<('\x20'+_0x58d8ec['replace'](_0x316508,'\x20')+'\x20')['indexOf'](_0x3d3d6f):'|='===_0x14b50e&&(_0x58d8ec===_0x3d3d6f||_0x58d8ec['slice'](0x0,_0x3d3d6f['length']+0x1)===_0x3d3d6f+'-'));

};

},'CHILD':function(_0x4721aa,_0x472dda,_0x27ac8a,_0x43754a,_0x3c96b0){
var _0x2e9d76='nth'!==_0x4721aa['slice'](0x0,0x3),_0x541c6b='last'!==_0x4721aa['slice'](-0x4),_0x3e72e6='of-type'===_0x472dda;
return 0x1===_0x43754a&&0x0===_0x3c96b0?function(_0x2c8f9f){
return!!_0x2c8f9f['parentNode'];

}:function(_0x1b3dd7,_0x346c58,_0x270570){
var _0xd0a013,_0x25f701,_0x3265a3,_0x379744,_0x2d4ed4,_0xa73401;
_0x346c58=_0x2e9d76!==_0x541c6b?'nextSibling':'previousSibling';
var _0x344643=_0x1b3dd7['parentNode'],_0x514477=_0x3e72e6&&_0x1b3dd7['nodeName']['toLowerCase']();
_0x270570=!_0x270570&&!_0x3e72e6;
var _0x29b7d6=!0x1;
if(_0x344643){
if(_0x2e9d76){
for(;
_0x346c58;
){
for(_0x379744=_0x1b3dd7;
_0x379744=_0x379744[_0x346c58];
)if(_0x3e72e6?_0x379744['nodeName']['toLowerCase']()===_0x514477:0x1===_0x379744['nodeType'])return!0x1;
_0xa73401=_0x346c58='only'===_0x4721aa&&!_0xa73401&&'nextSibling';

}return!0x0;

}if(_0xa73401=[_0x541c6b?_0x344643['firstChild']:_0x344643['lastChild']],_0x541c6b&&_0x270570){
_0x379744=_0x344643,_0x3265a3=_0x379744[_0x448874]||(_0x379744[_0x448874]={

}),_0x25f701=_0x3265a3[_0x379744['uniqueID']]||(_0x3265a3[_0x379744['uniqueID']]={

}),_0xd0a013=_0x25f701[_0x4721aa]||[],_0x29b7d6=(_0x2d4ed4=_0xd0a013[0x0]===_0x3d0abe&&_0xd0a013[0x1])&&_0xd0a013[0x2];
for(_0x379744=_0x2d4ed4&&_0x344643['childNodes'][_0x2d4ed4];
_0x379744=++_0x2d4ed4&&_0x379744&&_0x379744[_0x346c58]||(_0x29b7d6=_0x2d4ed4=0x0)||_0xa73401['pop']();
)if(0x1===_0x379744['nodeType']&&++_0x29b7d6&&_0x379744===_0x1b3dd7){
_0x25f701[_0x4721aa]=[_0x3d0abe,_0x2d4ed4,_0x29b7d6];
break;

}
}else{
if(_0x270570&&(_0x379744=_0x1b3dd7,_0x3265a3=_0x379744[_0x448874]||(_0x379744[_0x448874]={

}),_0x25f701=_0x3265a3[_0x379744['uniqueID']]||(_0x3265a3[_0x379744['uniqueID']]={

}),_0xd0a013=_0x25f701[_0x4721aa]||[],_0x2d4ed4=_0xd0a013[0x0]===_0x3d0abe&&_0xd0a013[0x1],_0x29b7d6=_0x2d4ed4),!0x1===_0x29b7d6){
for(;
(_0x379744=++_0x2d4ed4&&_0x379744&&_0x379744[_0x346c58]||(_0x29b7d6=_0x2d4ed4=0x0)||_0xa73401['pop']())&&(!(_0x3e72e6?_0x379744['nodeName']['toLowerCase']()===_0x514477:0x1===_0x379744['nodeType'])||!++_0x29b7d6||!(_0x270570&&(_0x3265a3=_0x379744[_0x448874]||(_0x379744[_0x448874]={

}),_0x25f701=_0x3265a3[_0x379744['uniqueID']]||(_0x3265a3[_0x379744['uniqueID']]={

}),_0x25f701[_0x4721aa]=[_0x3d0abe,_0x29b7d6]),_0x379744===_0x1b3dd7));
);

}
}return _0x29b7d6-=_0x3c96b0,_0x29b7d6===_0x43754a||0x0===_0x29b7d6%_0x43754a&&0x0<=_0x29b7d6/_0x43754a;

}
};

},'PSEUDO':function(_0x284cee,_0x23203f){
var _0x1c920b,_0x2ff359=_0x3e6597['pseudos'][_0x284cee]||_0x3e6597['setFilters'][_0x284cee['toLowerCase']()]||_0x53779c['error']('unsupported\x20pseudo:\x20'+_0x284cee);
return _0x2ff359[_0x448874]?_0x2ff359(_0x23203f):0x1<_0x2ff359['length']?(_0x1c920b=[_0x284cee,_0x284cee,'',_0x23203f],_0x3e6597['setFilters']['hasOwnProperty'](_0x284cee['toLowerCase']())?_0x203342(function(_0x3d9f62,_0x428bdd){
for(var _0x8cbdf5,_0x2baf4e=_0x2ff359(_0x3d9f62,_0x23203f),_0x1ef332=_0x2baf4e['length'];
_0x1ef332--;
)_0x8cbdf5=_0x2b444e(_0x3d9f62,_0x2baf4e[_0x1ef332]),_0x3d9f62[_0x8cbdf5]=!(_0x428bdd[_0x8cbdf5]=_0x2baf4e[_0x1ef332]);

}):function(_0x5c8ee5){
return _0x2ff359(_0x5c8ee5,0x0,_0x1c920b);

}):_0x2ff359;

}
},'pseudos':{
'not':_0x203342(function(_0x40ac86){
var _0x256af2=[],_0x3ce862=[],_0x4dcea2=_0x6be5c8(_0x40ac86['replace'](_0x1dbb44,'$1'));
return _0x4dcea2[_0x448874]?_0x203342(function(_0x4db97c,_0x1e6937,_0x5025e7,_0x11529d){
var _0x124f6f;
_0x5025e7=_0x4dcea2(_0x4db97c,null,_0x11529d,[]);
for(_0x11529d=_0x4db97c['length'];
_0x11529d--;
)(_0x124f6f=_0x5025e7[_0x11529d])&&(_0x4db97c[_0x11529d]=!(_0x1e6937[_0x11529d]=_0x124f6f));

}):function(_0x5cf1dc,_0x4e7054,_0x5b9d5f){
return _0x256af2[0x0]=_0x5cf1dc,_0x4dcea2(_0x256af2,null,_0x5b9d5f,_0x3ce862),_0x256af2[0x0]=null,!_0x3ce862['pop']();

};

}),'has':_0x203342(function(_0x11e502){
return function(_0x4d05b4){
return 0x0<_0x53779c(_0x11e502,_0x4d05b4)['length'];

};

}),'contains':_0x203342(function(_0x475d4f){
return _0x475d4f=_0x475d4f['replace'](_0x1e150e,_0x474ecd),function(_0x690073){
return-0x1<(_0x690073['textContent']||_0x690073['innerText']||_0x10a475(_0x690073))['indexOf'](_0x475d4f);

};

}),'lang':_0x203342(function(_0x2132ea){
return _0x4803db['test'](_0x2132ea||'')||_0x53779c['error']('unsupported\x20lang:\x20'+_0x2132ea),_0x2132ea=_0x2132ea['replace'](_0x1e150e,_0x474ecd)['toLowerCase'](),function(_0x55d30f){
var _0x91e08c;
do if(_0x91e08c=_0xa2d6f0?_0x55d30f['lang']:_0x55d30f['getAttribute']('xml:lang')||_0x55d30f['getAttribute']('lang'))return _0x91e08c=_0x91e08c['toLowerCase'](),_0x91e08c===_0x2132ea||0x0===_0x91e08c['indexOf'](_0x2132ea+'-');
while((_0x55d30f=_0x55d30f['parentNode'])&&0x1===_0x55d30f['nodeType']);
return!0x1;

};

}),'target':function(_0x518733){
var _0x1c017c=_0x35270a['location']&&_0x35270a['location']['hash'];
return _0x1c017c&&_0x1c017c['slice'](0x1)===_0x518733['id'];

},'root':function(_0x401339){
return _0x401339===_0x4d6fc9;

},'focus':function(_0xfa950e){
return _0xfa950e===_0x34faea['activeElement']&&(!_0x34faea['hasFocus']||_0x34faea['hasFocus']())&&!(!_0xfa950e['type']&&!_0xfa950e['href']&&!~_0xfa950e['tabIndex']);

},'enabled':_0x4049b4(!0x1),'disabled':_0x4049b4(!0x0),'checked':function(_0x396631){
var _0x312875=_0x396631['nodeName']['toLowerCase']();
return'input'===_0x312875&&!!_0x396631['checked']||'option'===_0x312875&&!!_0x396631['selected'];

},'selected':function(_0x252a80){
return _0x252a80['parentNode']&&_0x252a80['parentNode']['selectedIndex'],!0x0===_0x252a80['selected'];

},'empty':function(_0x50368a){
for(_0x50368a=_0x50368a['firstChild'];
_0x50368a;
_0x50368a=_0x50368a['nextSibling'])if(0x6>_0x50368a['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x5cc86e){
return!_0x3e6597['pseudos']['empty'](_0x5cc86e);

},'header':function(_0x3f4bd9){
return _0x190cbd['test'](_0x3f4bd9['nodeName']);

},'input':function(_0x3f244d){
return _0x31577a['test'](_0x3f244d['nodeName']);

},'button':function(_0xc28e7){
var _0xbde2e0=_0xc28e7['nodeName']['toLowerCase']();
return'input'===_0xbde2e0&&'button'===_0xc28e7['type']||'button'===_0xbde2e0;

},'text':function(_0x42053c){
var _0x1f5411;
return'input'===_0x42053c['nodeName']['toLowerCase']()&&'text'===_0x42053c['type']&&(null==(_0x1f5411=_0x42053c['getAttribute']('type'))||'text'===_0x1f5411['toLowerCase']());

},'first':_0x4b5f06(function(){
return[0x0];

}),'last':_0x4b5f06(function(_0x6d0131,_0xb9fa2a){
return[_0xb9fa2a-0x1];

}),'eq':_0x4b5f06(function(_0x4e7429,_0x58344a,_0x3ab1b7){
return[0x0>_0x3ab1b7?_0x3ab1b7+_0x58344a:_0x3ab1b7];

}),'even':_0x4b5f06(function(_0x2526e6,_0x465ae3){
for(var _0x87891e=0x0;
_0x87891e<_0x465ae3;
_0x87891e+=0x2)_0x2526e6['push'](_0x87891e);
return _0x2526e6;

}),'odd':_0x4b5f06(function(_0x5b9e9d,_0x2b0e43){
for(var _0x336ebd=0x1;
_0x336ebd<_0x2b0e43;
_0x336ebd+=0x2)_0x5b9e9d['push'](_0x336ebd);
return _0x5b9e9d;

}),'lt':_0x4b5f06(function(_0x923be0,_0x50dc70,_0xafc565){
for(_0x50dc70=0x0>_0xafc565?_0xafc565+_0x50dc70:_0xafc565;
0x0<=--_0x50dc70;
)_0x923be0['push'](_0x50dc70);
return _0x923be0;

}),'gt':_0x4b5f06(function(_0x477804,_0x3b0828,_0x44910c){
for(_0x44910c=0x0>_0x44910c?_0x44910c+_0x3b0828:_0x44910c;
++_0x44910c<_0x3b0828;
)_0x477804['push'](_0x44910c);
return _0x477804;

})
}
},_0x3e6597['pseudos']['nth']=_0x3e6597['pseudos']['eq'];
for(_0xa5e7e2 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x3e6597['pseudos'][_0xa5e7e2]=_0x17d230(_0xa5e7e2);
for(_0xa5e7e2 in{
'submit':!0x0,'reset':!0x0
})_0x3e6597['pseudos'][_0xa5e7e2]=_0x53e13f(_0xa5e7e2);
_0x1684ed['prototype']=_0x3e6597['filters']=_0x3e6597['pseudos'],_0x3e6597['setFilters']=new _0x1684ed(),_0x1c07af=_0x53779c['tokenize']=function(_0x12e76e,_0x5668b3){
var _0x26ac17,_0x315ab5,_0x3b9459,_0x349fc3,_0x1af83c,_0x4d08f5,_0xc4e26a;
if(_0x1af83c=_0x44f137[_0x12e76e+'\x20'])return _0x5668b3?0x0:_0x1af83c['slice'](0x0);
_0x1af83c=_0x12e76e,_0x4d08f5=[];
for(_0xc4e26a=_0x3e6597['preFilter'];
_0x1af83c;
){
_0x26ac17&&!(_0x315ab5=_0x443deb['exec'](_0x1af83c))||(_0x315ab5&&(_0x1af83c=_0x1af83c['slice'](_0x315ab5[0x0]['length'])||_0x1af83c),_0x4d08f5['push'](_0x3b9459=[])),_0x26ac17=!0x1,(_0x315ab5=_0x3dabb9['exec'](_0x1af83c))&&(_0x26ac17=_0x315ab5['shift'](),_0x3b9459['push']({
'value':_0x26ac17,'type':_0x315ab5[0x0]['replace'](_0x1dbb44,'\x20')
}),_0x1af83c=_0x1af83c['slice'](_0x26ac17['length']));
for(_0x349fc3 in _0x3e6597['filter'])!(_0x315ab5=_0x154706[_0x349fc3]['exec'](_0x1af83c))||_0xc4e26a[_0x349fc3]&&!(_0x315ab5=_0xc4e26a[_0x349fc3](_0x315ab5))||(_0x26ac17=_0x315ab5['shift'](),_0x3b9459['push']({
'value':_0x26ac17,'type':_0x349fc3,'matches':_0x315ab5
}),_0x1af83c=_0x1af83c['slice'](_0x26ac17['length']));
if(!_0x26ac17)break;

}return _0x5668b3?_0x1af83c['length']:_0x1af83c?_0x53779c['error'](_0x12e76e):_0x44f137(_0x12e76e,_0x4d08f5)['slice'](0x0);

},_0x5f3186=(_0x6be5c8=_0x53779c['compile']=function(_0x43432d,_0x153e95){
var _0x52ac0a,_0x3b7e96=[],_0xb014f7=[],_0x336670=_0x5e2c1a[_0x43432d+'\x20'];
if(!_0x336670){
_0x153e95||(_0x153e95=_0x1c07af(_0x43432d));
for(_0x52ac0a=_0x153e95['length'];
_0x52ac0a--;
)_0x336670=_0x4f70af(_0x153e95[_0x52ac0a]),_0x336670[_0x448874]?_0x3b7e96['push'](_0x336670):_0xb014f7['push'](_0x336670);
_0x52ac0a=_0x5e2c1a;
var _0x2e3a60=0x0<_0x3b7e96['length'],_0x29fec5=0x0<_0xb014f7['length'],_0x336670=function(_0x5304e9,_0x3e8f7d,_0x40773f,_0x469346,_0x53deb6){
var _0x363b59,_0x5bc359,_0x30fa19,_0x5bb44e=0x0,_0x41cf82='0',_0x2ce25c=_0x5304e9&&[],_0x3b45ce=[],_0x5ce414=_0x19cc1e,_0x5b2f8f=_0x5304e9||_0x29fec5&&_0x3e6597['find']['TAG']('*',_0x53deb6),_0x47efe3=_0x3d0abe+=null==_0x5ce414?0x1:Math['random']()||0.1,_0x5a23c9=_0x5b2f8f['length'];
for(_0x53deb6&&(_0x19cc1e=_0x3e8f7d===_0x34faea||_0x3e8f7d||_0x53deb6);
_0x41cf82!==_0x5a23c9&&null!=(_0x363b59=_0x5b2f8f[_0x41cf82]);
_0x41cf82++){
if(_0x29fec5&&_0x363b59){
_0x5bc359=0x0;
for(_0x3e8f7d||_0x363b59['ownerDocument']===_0x34faea||(_0x36de34(_0x363b59),_0x40773f=!_0xa2d6f0);
_0x30fa19=_0xb014f7[_0x5bc359++];
)if(_0x30fa19(_0x363b59,_0x3e8f7d||_0x34faea,_0x40773f)){
_0x469346['push'](_0x363b59);
break;

}_0x53deb6&&(_0x3d0abe=_0x47efe3);

}_0x2e3a60&&((_0x363b59=!_0x30fa19&&_0x363b59)&&_0x5bb44e--,_0x5304e9&&_0x2ce25c['push'](_0x363b59));

}if(_0x5bb44e+=_0x41cf82,_0x2e3a60&&_0x41cf82!==_0x5bb44e){
for(_0x5bc359=0x0;
_0x30fa19=_0x3b7e96[_0x5bc359++];
)_0x30fa19(_0x2ce25c,_0x3b45ce,_0x3e8f7d,_0x40773f);
if(_0x5304e9){
if(0x0<_0x5bb44e){
for(;
_0x41cf82--;
)_0x2ce25c[_0x41cf82]||_0x3b45ce[_0x41cf82]||(_0x3b45ce[_0x41cf82]=_0xf2e748['call'](_0x469346));

}_0x3b45ce=_0xd9baaf(_0x3b45ce);

}_0x3b02a2['apply'](_0x469346,_0x3b45ce),_0x53deb6&&!_0x5304e9&&0x0<_0x3b45ce['length']&&0x1<_0x5bb44e+_0x3b7e96['length']&&_0x53779c['uniqueSort'](_0x469346);

}return _0x53deb6&&(_0x3d0abe=_0x47efe3,_0x19cc1e=_0x5ce414),_0x2ce25c;

},_0x336670=_0x2e3a60?_0x203342(_0x336670):_0x336670,_0x336670=_0x52ac0a(_0x43432d,_0x336670);
_0x336670['selector']=_0x43432d;

}return _0x336670;

},_0x3d5680=_0x53779c['select']=function(_0x1bd39e,_0x2a2c7a,_0x3b5a5f,_0x1db6a9){
var _0x1c4df0,_0xb3499a,_0x1c5b96,_0x5872fb,_0x53422c,_0x61dba2='function'==typeof _0x1bd39e&&_0x1bd39e,_0x4b2927=!_0x1db6a9&&_0x1c07af(_0x1bd39e=_0x61dba2['selector']||_0x1bd39e);
if(_0x3b5a5f=_0x3b5a5f||[],0x1===_0x4b2927['length']){
if(_0xb3499a=_0x4b2927[0x0]=_0x4b2927[0x0]['slice'](0x0),0x2<_0xb3499a['length']&&'ID'===(_0x1c5b96=_0xb3499a[0x0])['type']&&0x9===_0x2a2c7a['nodeType']&&_0xa2d6f0&&_0x3e6597['relative'][_0xb3499a[0x1]['type']]){
if(_0x2a2c7a=(_0x3e6597['find']['ID'](_0x1c5b96['matches'][0x0]['replace'](_0x1e150e,_0x474ecd),_0x2a2c7a)||[])[0x0],!_0x2a2c7a)return _0x3b5a5f;
_0x61dba2&&(_0x2a2c7a=_0x2a2c7a['parentNode']),_0x1bd39e=_0x1bd39e['slice'](_0xb3499a['shift']()['value']['length']);

}for(_0x1c4df0=_0x154706['needsContext']['test'](_0x1bd39e)?0x0:_0xb3499a['length'];
_0x1c4df0--&&!(_0x1c5b96=_0xb3499a[_0x1c4df0],_0x3e6597['relative'][_0x5872fb=_0x1c5b96['type']]);
)if((_0x53422c=_0x3e6597['find'][_0x5872fb])&&(_0x1db6a9=_0x53422c(_0x1c5b96['matches'][0x0]['replace'](_0x1e150e,_0x474ecd),_0x39409b['test'](_0xb3499a[0x0]['type'])&&_0x4baacb(_0x2a2c7a['parentNode'])||_0x2a2c7a))){
if(_0xb3499a['splice'](_0x1c4df0,0x1),_0x1bd39e=_0x1db6a9['length']&&_0x2d25f9(_0xb3499a),!_0x1bd39e)return _0x3b02a2['apply'](_0x3b5a5f,_0x1db6a9),_0x3b5a5f;
break;

}
}return(_0x61dba2||_0x6be5c8(_0x1bd39e,_0x4b2927))(_0x1db6a9,_0x2a2c7a,!_0xa2d6f0,_0x3b5a5f,!_0x2a2c7a||_0x39409b['test'](_0x1bd39e)&&_0x4baacb(_0x2a2c7a['parentNode'])||_0x2a2c7a),_0x3b5a5f;

},_0x2211ac['sortStable']=_0x448874['split']('')['sort'](_0x5bde45)['join']('')===_0x448874,_0x2211ac['detectDuplicates']=!!_0x26bb7a,_0x36de34(),_0x2211ac['sortDetached']=_0x5273f1(function(_0x43e9d6){
return 0x1&_0x43e9d6['compareDocumentPosition'](_0x34faea['createElement']('fieldset'));

}),_0x5273f1(function(_0x12079a){
return _0x12079a['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x12079a['firstChild']['getAttribute']('href');

})||_0x25d2e1('type|href|height|width',function(_0x4187a2,_0x3e43d4,_0x481ca1){
if(!_0x481ca1)return _0x4187a2['getAttribute'](_0x3e43d4,'type'===_0x3e43d4['toLowerCase']()?0x1:0x2);

}),_0x2211ac['attributes']&&_0x5273f1(function(_0x85c40f){
return _0x85c40f['innerHTML']='<input/>',_0x85c40f['firstChild']['setAttribute']('value',''),''===_0x85c40f['firstChild']['getAttribute']('value');

})||_0x25d2e1('value',function(_0x5b2c56,_0x5a3d65,_0x5d2c7e){
if(!_0x5d2c7e&&'input'===_0x5b2c56['nodeName']['toLowerCase']())return _0x5b2c56['defaultValue'];

}),_0x5273f1(function(_0xafea4b){
return null==_0xafea4b['getAttribute']('disabled');

})||_0x25d2e1('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x3f9565,_0x1eeb50,_0x1e1806){
var _0x4c2bef;
if(!_0x1e1806)return!0x0===_0x3f9565[_0x1eeb50]?_0x1eeb50['toLowerCase']():(_0x4c2bef=_0x3f9565['getAttributeNode'](_0x1eeb50))&&_0x4c2bef['specified']?_0x4c2bef['value']:null;

}),_0x53779c),_0x12cda8['find']=_0x5f3186,_0x12cda8['expr']=_0x5f3186['selectors'],_0x12cda8['expr'][':']=_0x12cda8['expr']['pseudos'],_0x12cda8['uniqueSort']=_0x12cda8['unique']=_0x5f3186['uniqueSort'],_0x12cda8['text']=_0x5f3186['getText'],_0x12cda8['isXMLDoc']=_0x5f3186['isXML'],_0x12cda8['contains']=_0x5f3186['contains'],_0x12cda8['escapeSelector']=_0x5f3186['escape'];
var _0x59f07d=function(_0xfe3788,_0x121fc4,_0x3dbfa6){
for(var _0x36cce7=[],_0x229d6a=void 0x0!==_0x3dbfa6;
(_0xfe3788=_0xfe3788[_0x121fc4])&&0x9!==_0xfe3788['nodeType'];
)if(0x1===_0xfe3788['nodeType']){
if(_0x229d6a&&_0x12cda8(_0xfe3788)['is'](_0x3dbfa6))break;
_0x36cce7['push'](_0xfe3788);

}return _0x36cce7;

},_0x2d98ab=function(_0x21b40,_0x3aff9b){
for(var _0x41524d=[];
_0x21b40;
_0x21b40=_0x21b40['nextSibling'])0x1===_0x21b40['nodeType']&&_0x21b40!==_0x3aff9b&&_0x41524d['push'](_0x21b40);
return _0x41524d;

},_0x5a6840=_0x12cda8['expr']['match']['needsContext'],_0x14ac82=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x2ff326=/^.[^:#\[\.,]*$/;
_0x12cda8['filter']=function(_0x41e974,_0x3b5f0b,_0x120b83){
var _0x50f927=_0x3b5f0b[0x0];
return _0x120b83&&(_0x41e974=':not('+_0x41e974+')'),0x1===_0x3b5f0b['length']&&0x1===_0x50f927['nodeType']?_0x12cda8['find']['matchesSelector'](_0x50f927,_0x41e974)?[_0x50f927]:[]:_0x12cda8['find']['matches'](_0x41e974,_0x12cda8['grep'](_0x3b5f0b,function(_0x5849a1){
return 0x1===_0x5849a1['nodeType'];

}));

},_0x12cda8['fn']['extend']({
'find':function(_0x3f2372){
var _0x15ef60,_0x4ba9c2,_0x3547dd=this['length'],_0x5889d4=this;
if('string'!=typeof _0x3f2372)return this['pushStack'](_0x12cda8(_0x3f2372)['filter'](function(){
for(_0x15ef60=0x0;
_0x15ef60<_0x3547dd;
_0x15ef60++)if(_0x12cda8['contains'](_0x5889d4[_0x15ef60],this))return!0x0;

}));
_0x4ba9c2=this['pushStack']([]);
for(_0x15ef60=0x0;
_0x15ef60<_0x3547dd;
_0x15ef60++)_0x12cda8['find'](_0x3f2372,_0x5889d4[_0x15ef60],_0x4ba9c2);
return 0x1<_0x3547dd?_0x12cda8['uniqueSort'](_0x4ba9c2):_0x4ba9c2;

},'filter':function(_0x21b4c9){
return this['pushStack'](_0x4fa317(this,_0x21b4c9||[],!0x1));

},'not':function(_0xa7e5c2){
return this['pushStack'](_0x4fa317(this,_0xa7e5c2||[],!0x0));

},'is':function(_0x48f7d6){
return!!_0x4fa317(this,'string'==typeof _0x48f7d6&&_0x5a6840['test'](_0x48f7d6)?_0x12cda8(_0x48f7d6):_0x48f7d6||[],!0x1)['length'];

}
});
var _0x3a9219,_0x255f01=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x12cda8['fn']['init']=function(_0xad2d09,_0x550af2,_0x247548){
var _0x510913,_0x1bd9a0;
if(!_0xad2d09)return this;
if(_0x247548=_0x247548||_0x3a9219,'string'==typeof _0xad2d09){
if(_0x510913='<'===_0xad2d09[0x0]&&'>'===_0xad2d09[_0xad2d09['length']-0x1]&&0x3<=_0xad2d09['length']?[null,_0xad2d09,null]:_0x255f01['exec'](_0xad2d09),!_0x510913||!_0x510913[0x1]&&_0x550af2)return!_0x550af2||_0x550af2['jquery']?(_0x550af2||_0x247548)['find'](_0xad2d09):this['constructor'](_0x550af2)['find'](_0xad2d09);
if(_0x510913[0x1]){
if(_0x550af2=_0x550af2 instanceof _0x12cda8?_0x550af2[0x0]:_0x550af2,_0x12cda8['merge'](this,_0x12cda8['parseHTML'](_0x510913[0x1],_0x550af2&&_0x550af2['nodeType']?_0x550af2['ownerDocument']||_0x550af2:_0x5cade8,!0x0)),_0x14ac82['test'](_0x510913[0x1])&&_0x12cda8['isPlainObject'](_0x550af2)){
for(_0x510913 in _0x550af2)_0x12cda8['isFunction'](this[_0x510913])?this[_0x510913](_0x550af2[_0x510913]):this['attr'](_0x510913,_0x550af2[_0x510913]);

}return this;

}return _0x1bd9a0=_0x5cade8['getElementById'](_0x510913[0x2]),_0x1bd9a0&&(this[0x0]=_0x1bd9a0,this['length']=0x1),this;

}return _0xad2d09['nodeType']?(this[0x0]=_0xad2d09,this['length']=0x1,this):_0x12cda8['isFunction'](_0xad2d09)?void 0x0!==_0x247548['ready']?_0x247548['ready'](_0xad2d09):_0xad2d09(_0x12cda8):_0x12cda8['makeArray'](_0xad2d09,this);

})['prototype']=_0x12cda8['fn'],_0x3a9219=_0x12cda8(_0x5cade8);
var _0x2307b6=/^(?:parents|prev(?:Until|All))/,_0x53207a={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x12cda8['fn']['extend']({
'has':function(_0x2c39ec){
var _0x31f6b1=_0x12cda8(_0x2c39ec,this),_0x16ab27=_0x31f6b1['length'];
return this['filter'](function(){
for(var _0x1153da=0x0;
_0x1153da<_0x16ab27;
_0x1153da++)if(_0x12cda8['contains'](this,_0x31f6b1[_0x1153da]))return!0x0;

});

},'closest':function(_0x1f556a,_0x1cf08){
var _0x2c9f9c,_0x254a94=0x0,_0x360407=this['length'],_0x25ac79=[],_0x3e7277='string'!=typeof _0x1f556a&&_0x12cda8(_0x1f556a);
if(!_0x5a6840['test'](_0x1f556a)){
for(;
_0x254a94<_0x360407;
_0x254a94++)for(_0x2c9f9c=this[_0x254a94];
_0x2c9f9c&&_0x2c9f9c!==_0x1cf08;
_0x2c9f9c=_0x2c9f9c['parentNode'])if(0xb>_0x2c9f9c['nodeType']&&(_0x3e7277?-0x1<_0x3e7277['index'](_0x2c9f9c):0x1===_0x2c9f9c['nodeType']&&_0x12cda8['find']['matchesSelector'](_0x2c9f9c,_0x1f556a))){
_0x25ac79['push'](_0x2c9f9c);
break;

}
}return this['pushStack'](0x1<_0x25ac79['length']?_0x12cda8['uniqueSort'](_0x25ac79):_0x25ac79);

},'index':function(_0x5b912a){
return _0x5b912a?'string'==typeof _0x5b912a?_0x1beea7['call'](_0x12cda8(_0x5b912a),this[0x0]):_0x1beea7['call'](this,_0x5b912a['jquery']?_0x5b912a[0x0]:_0x5b912a):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x44a22f,_0x4d0f0a){
return this['pushStack'](_0x12cda8['uniqueSort'](_0x12cda8['merge'](this['get'](),_0x12cda8(_0x44a22f,_0x4d0f0a))));

},'addBack':function(_0x578afc){
return this['add'](null==_0x578afc?this['prevObject']:this['prevObject']['filter'](_0x578afc));

}
}),_0x12cda8['each']({
'parent':function(_0x3ce221){
return(_0x3ce221=_0x3ce221['parentNode'])&&0xb!==_0x3ce221['nodeType']?_0x3ce221:null;

},'parents':function(_0x4baf72){
return _0x59f07d(_0x4baf72,'parentNode');

},'parentsUntil':function(_0x39e317,_0x4efb46,_0x361140){
return _0x59f07d(_0x39e317,'parentNode',_0x361140);

},'next':function(_0x1fa8d9){
return _0x2028e7(_0x1fa8d9,'nextSibling');

},'prev':function(_0x621ff8){
return _0x2028e7(_0x621ff8,'previousSibling');

},'nextAll':function(_0x2a5b4b){
return _0x59f07d(_0x2a5b4b,'nextSibling');

},'prevAll':function(_0x5afe44){
return _0x59f07d(_0x5afe44,'previousSibling');

},'nextUntil':function(_0x414cdf,_0x4d392e,_0x135b64){
return _0x59f07d(_0x414cdf,'nextSibling',_0x135b64);

},'prevUntil':function(_0x412546,_0x4b5e5d,_0x409efc){
return _0x59f07d(_0x412546,'previousSibling',_0x409efc);

},'siblings':function(_0xd9b591){
return _0x2d98ab((_0xd9b591['parentNode']||{

})['firstChild'],_0xd9b591);

},'children':function(_0x4f789c){
return _0x2d98ab(_0x4f789c['firstChild']);

},'contents':function(_0x2fa7e5){
return _0x55d240(_0x2fa7e5,'iframe')?_0x2fa7e5['contentDocument']:(_0x55d240(_0x2fa7e5,'template')&&(_0x2fa7e5=_0x2fa7e5['content']||_0x2fa7e5),_0x12cda8['merge']([],_0x2fa7e5['childNodes']));

}
},function(_0x327201,_0x4b4e22){
_0x12cda8['fn'][_0x327201]=function(_0x2d2b06,_0x4cacf8){
var _0x2a16df=_0x12cda8['map'](this,_0x4b4e22,_0x2d2b06);
return'Until'!==_0x327201['slice'](-0x5)&&(_0x4cacf8=_0x2d2b06),_0x4cacf8&&'string'==typeof _0x4cacf8&&(_0x2a16df=_0x12cda8['filter'](_0x4cacf8,_0x2a16df)),0x1<this['length']&&(_0x53207a[_0x327201]||_0x12cda8['uniqueSort'](_0x2a16df),_0x2307b6['test'](_0x327201)&&_0x2a16df['reverse']()),this['pushStack'](_0x2a16df);

};

});
var _0x53df13=/[^\x20\t\r\n\f]+/g;
_0x12cda8['Callbacks']=function(_0x4e0e1c){
var _0x3cf188;
if('string'==typeof _0x4e0e1c){
var _0x4f98cb={

};
_0x3cf188=(_0x12cda8['each'](_0x4e0e1c['match'](_0x53df13)||[],function(_0x405951,_0x3b91de){
_0x4f98cb[_0x3b91de]=!0x0;

}),_0x4f98cb);

}else _0x3cf188=_0x12cda8['extend']({

},_0x4e0e1c);
_0x4e0e1c=_0x3cf188;
var _0x3d403a,_0x31907c,_0x450c59,_0x5e520f,_0x4efeec=[],_0x177461=[],_0x246300=-0x1,_0x388547=function(){
_0x5e520f=_0x5e520f||_0x4e0e1c['once'];
for(_0x450c59=_0x3d403a=!0x0;
_0x177461['length'];
_0x246300=-0x1)for(_0x31907c=_0x177461['shift']();
++_0x246300<_0x4efeec['length'];
)!0x1===_0x4efeec[_0x246300]['apply'](_0x31907c[0x0],_0x31907c[0x1])&&_0x4e0e1c['stopOnFalse']&&(_0x246300=_0x4efeec['length'],_0x31907c=!0x1);
_0x4e0e1c['memory']||(_0x31907c=!0x1),_0x3d403a=!0x1,_0x5e520f&&(_0x4efeec=_0x31907c?[]:'');

},_0x5e2b8d={
'add':function(){
return _0x4efeec&&(_0x31907c&&!_0x3d403a&&(_0x246300=_0x4efeec['length']-0x1,_0x177461['push'](_0x31907c)),function _0x11a217(_0x12d19f){
_0x12cda8['each'](_0x12d19f,function(_0x5eae16,_0x46e07a){
_0x12cda8['isFunction'](_0x46e07a)?_0x4e0e1c['unique']&&_0x5e2b8d['has'](_0x46e07a)||_0x4efeec['push'](_0x46e07a):_0x46e07a&&_0x46e07a['length']&&'string'!==_0x12cda8['type'](_0x46e07a)&&_0x11a217(_0x46e07a);

});

}(arguments),_0x31907c&&!_0x3d403a&&_0x388547()),this;

},'remove':function(){
return _0x12cda8['each'](arguments,function(_0x22cdf7,_0x2217ff){
for(var _0x5e4955;
-0x1<(_0x5e4955=_0x12cda8['inArray'](_0x2217ff,_0x4efeec,_0x5e4955));
)_0x4efeec['splice'](_0x5e4955,0x1),_0x5e4955<=_0x246300&&_0x246300--;

}),this;

},'has':function(_0x4e6871){
return _0x4e6871?-0x1<_0x12cda8['inArray'](_0x4e6871,_0x4efeec):0x0<_0x4efeec['length'];

},'empty':function(){
return _0x4efeec&&(_0x4efeec=[]),this;

},'disable':function(){
return _0x5e520f=_0x177461=[],_0x4efeec=_0x31907c='',this;

},'disabled':function(){
return!_0x4efeec;

},'lock':function(){
return _0x5e520f=_0x177461=[],_0x31907c||_0x3d403a||(_0x4efeec=_0x31907c=''),this;

},'locked':function(){
return!!_0x5e520f;

},'fireWith':function(_0x2d308b,_0x8dfab0){
return _0x5e520f||(_0x8dfab0=_0x8dfab0||[],_0x8dfab0=[_0x2d308b,_0x8dfab0['slice']?_0x8dfab0['slice']():_0x8dfab0],_0x177461['push'](_0x8dfab0),_0x3d403a||_0x388547()),this;

},'fire':function(){
return _0x5e2b8d['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x450c59;

}
};
return _0x5e2b8d;

},_0x12cda8['extend']({
'Deferred':function(_0x7a1d5){
var _0x4c253d=[['notify','progress',_0x12cda8['Callbacks']('memory'),_0x12cda8['Callbacks']('memory'),0x2],['resolve','done',_0x12cda8['Callbacks']('once\x20memory'),_0x12cda8['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x12cda8['Callbacks']('once\x20memory'),_0x12cda8['Callbacks']('once\x20memory'),0x1,'rejected']],_0x70476='pending',_0x3ea202={
'state':function(){
return _0x70476;

},'always':function(){
return _0x9406d7['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x1d86f5){
return _0x3ea202['then'](null,_0x1d86f5);

},'pipe':function(){
var _0x1d0213=arguments;
return _0x12cda8['Deferred'](function(_0x4d6494){
_0x12cda8['each'](_0x4c253d,function(_0x18750e,_0x37b241){
var _0x330ccf=_0x12cda8['isFunction'](_0x1d0213[_0x37b241[0x4]])&&_0x1d0213[_0x37b241[0x4]];
_0x9406d7[_0x37b241[0x1]](function(){
var _0x513d36=_0x330ccf&&_0x330ccf['apply'](this,arguments);
_0x513d36&&_0x12cda8['isFunction'](_0x513d36['promise'])?_0x513d36['promise']()['progress'](_0x4d6494['notify'])['done'](_0x4d6494['resolve'])['fail'](_0x4d6494['reject']):_0x4d6494[_0x37b241[0x0]+'With'](this,_0x330ccf?[_0x513d36]:arguments);

});

}),_0x1d0213=null;

})['promise']();

},'then':function(_0x42ac35,_0x44237b,_0x21afea){
function _0x547b34(_0x40c138,_0x56b9d2,_0x231b66,_0x529c60){
return function(){
var _0x4f449d=this,_0x321204=arguments,_0x15b8b8=function(){
var _0x197d64,_0x589a8d;
if(!(_0x40c138<_0x27d7c3)){
if(_0x197d64=_0x231b66['apply'](_0x4f449d,_0x321204),_0x197d64===_0x56b9d2['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x589a8d=_0x197d64&&('object'==typeof _0x197d64||'function'==typeof _0x197d64)&&_0x197d64['then'],_0x12cda8['isFunction'](_0x589a8d)?_0x529c60?_0x589a8d['call'](_0x197d64,_0x547b34(_0x27d7c3,_0x56b9d2,_0xee24e1,_0x529c60),_0x547b34(_0x27d7c3,_0x56b9d2,_0x3fa6a3,_0x529c60)):(_0x27d7c3++,_0x589a8d['call'](_0x197d64,_0x547b34(_0x27d7c3,_0x56b9d2,_0xee24e1,_0x529c60),_0x547b34(_0x27d7c3,_0x56b9d2,_0x3fa6a3,_0x529c60),_0x547b34(_0x27d7c3,_0x56b9d2,_0xee24e1,_0x56b9d2['notifyWith']))):(_0x231b66!==_0xee24e1&&(_0x4f449d=void 0x0,_0x321204=[_0x197d64]),(_0x529c60||_0x56b9d2['resolveWith'])(_0x4f449d,_0x321204));

}
},_0xc056ed=_0x529c60?_0x15b8b8:function(){
try{
_0x15b8b8();

}catch(_0x4e26b6){
_0x12cda8['Deferred']['exceptionHook']&&_0x12cda8['Deferred']['exceptionHook'](_0x4e26b6,_0xc056ed['stackTrace']),_0x40c138+0x1>=_0x27d7c3&&(_0x231b66!==_0x3fa6a3&&(_0x4f449d=void 0x0,_0x321204=[_0x4e26b6]),_0x56b9d2['rejectWith'](_0x4f449d,_0x321204));

}
};
_0x40c138?_0xc056ed():(_0x12cda8['Deferred']['getStackHook']&&(_0xc056ed['stackTrace']=_0x12cda8['Deferred']['getStackHook']()),_0x5b8cbd['setTimeout'](_0xc056ed));

};

}var _0x27d7c3=0x0;
return _0x12cda8['Deferred'](function(_0x602ac1){
_0x4c253d[0x0][0x3]['add'](_0x547b34(0x0,_0x602ac1,_0x12cda8['isFunction'](_0x21afea)?_0x21afea:_0xee24e1,_0x602ac1['notifyWith'])),_0x4c253d[0x1][0x3]['add'](_0x547b34(0x0,_0x602ac1,_0x12cda8['isFunction'](_0x42ac35)?_0x42ac35:_0xee24e1)),_0x4c253d[0x2][0x3]['add'](_0x547b34(0x0,_0x602ac1,_0x12cda8['isFunction'](_0x44237b)?_0x44237b:_0x3fa6a3));

})['promise']();

},'promise':function(_0x39d0ac){
return null!=_0x39d0ac?_0x12cda8['extend'](_0x39d0ac,_0x3ea202):_0x3ea202;

}
},_0x9406d7={

};
return _0x12cda8['each'](_0x4c253d,function(_0x18b248,_0x4ef6af){
var _0x2890a7=_0x4ef6af[0x2],_0xf0ba64=_0x4ef6af[0x5];
_0x3ea202[_0x4ef6af[0x1]]=_0x2890a7['add'],_0xf0ba64&&_0x2890a7['add'](function(){
_0x70476=_0xf0ba64;

},_0x4c253d[0x3-_0x18b248][0x2]['disable'],_0x4c253d[0x0][0x2]['lock']),_0x2890a7['add'](_0x4ef6af[0x3]['fire']),_0x9406d7[_0x4ef6af[0x0]]=function(){
return _0x9406d7[_0x4ef6af[0x0]+'With'](this===_0x9406d7?void 0x0:this,arguments),this;

},_0x9406d7[_0x4ef6af[0x0]+'With']=_0x2890a7['fireWith'];

}),_0x3ea202['promise'](_0x9406d7),_0x7a1d5&&_0x7a1d5['call'](_0x9406d7,_0x9406d7),_0x9406d7;

},'when':function(_0x1bd927){
var _0x58af86=arguments['length'],_0x51af7b=_0x58af86,_0x32163b=Array(_0x51af7b),_0x2013bb=_0x44f002['call'](arguments),_0x421a9c=_0x12cda8['Deferred'](),_0x54d790=function(_0xe0d29d){
return function(_0x4f8cd1){
_0x32163b[_0xe0d29d]=this,_0x2013bb[_0xe0d29d]=0x1<arguments['length']?_0x44f002['call'](arguments):_0x4f8cd1,--_0x58af86||_0x421a9c['resolveWith'](_0x32163b,_0x2013bb);

};

};
if(0x1>=_0x58af86&&(_0x69531b(_0x1bd927,_0x421a9c['done'](_0x54d790(_0x51af7b))['resolve'],_0x421a9c['reject'],!_0x58af86),'pending'===_0x421a9c['state']()||_0x12cda8['isFunction'](_0x2013bb[_0x51af7b]&&_0x2013bb[_0x51af7b]['then'])))return _0x421a9c['then']();
for(;
_0x51af7b--;
)_0x69531b(_0x2013bb[_0x51af7b],_0x54d790(_0x51af7b),_0x421a9c['reject']);
return _0x421a9c['promise']();

}
});
var _0x108402=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x12cda8['Deferred']['exceptionHook']=function(_0x16b03b,_0x34f0dd){
_0x5b8cbd['console']&&_0x5b8cbd['console']['warn']&&_0x16b03b&&_0x108402['test'](_0x16b03b['name'])&&_0x5b8cbd['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x16b03b['message'],_0x16b03b['stack'],_0x34f0dd);

},_0x12cda8['readyException']=function(_0x5c24f9){
_0x5b8cbd['setTimeout'](function(){
throw _0x5c24f9;

});

};
var _0x229b8f=_0x12cda8['Deferred']();
_0x12cda8['fn']['ready']=function(_0x403090){
return _0x229b8f['then'](_0x403090)['catch'](function(_0xa1c2ad){
_0x12cda8['readyException'](_0xa1c2ad);

}),this;

},_0x12cda8['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x57b617){
(!0x0===_0x57b617?--_0x12cda8['readyWait']:_0x12cda8['isReady'])||(_0x12cda8['isReady']=!0x0,!0x0!==_0x57b617&&0x0<--_0x12cda8['readyWait']||_0x229b8f['resolveWith'](_0x5cade8,[_0x12cda8]));

}
}),_0x12cda8['ready']['then']=_0x229b8f['then'],'complete'===_0x5cade8['readyState']||'loading'!==_0x5cade8['readyState']&&!_0x5cade8['documentElement']['doScroll']?_0x5b8cbd['setTimeout'](_0x12cda8['ready']):(_0x5cade8['addEventListener']('DOMContentLoaded',_0x433141),_0x5b8cbd['addEventListener']('load',_0x433141));
var _0x2dd77e=function(_0x49cbb7,_0x4d6bb0,_0x5d0341,_0x4302df,_0x3e0e34,_0x1670eb,_0x4d1618){
var _0x10eba5=0x0,_0x177abd=_0x49cbb7['length'],_0x29fac3=null==_0x5d0341;
if('object'===_0x12cda8['type'](_0x5d0341)){
for(_0x10eba5 in(_0x3e0e34=!0x0,_0x5d0341))_0x2dd77e(_0x49cbb7,_0x4d6bb0,_0x10eba5,_0x5d0341[_0x10eba5],!0x0,_0x1670eb,_0x4d1618);

}else{
if(void 0x0!==_0x4302df&&(_0x3e0e34=!0x0,_0x12cda8['isFunction'](_0x4302df)||(_0x4d1618=!0x0),_0x29fac3&&(_0x4d1618?(_0x4d6bb0['call'](_0x49cbb7,_0x4302df),_0x4d6bb0=null):(_0x29fac3=_0x4d6bb0,_0x4d6bb0=function(_0x5a72c6,_0x396175,_0x1aa7f5){
return _0x29fac3['call'](_0x12cda8(_0x5a72c6),_0x1aa7f5);

})),_0x4d6bb0)){
for(;
_0x10eba5<_0x177abd;
_0x10eba5++)_0x4d6bb0(_0x49cbb7[_0x10eba5],_0x5d0341,_0x4d1618?_0x4302df:_0x4302df['call'](_0x49cbb7[_0x10eba5],_0x10eba5,_0x4d6bb0(_0x49cbb7[_0x10eba5],_0x5d0341)));

}
}return _0x3e0e34?_0x49cbb7:_0x29fac3?_0x4d6bb0['call'](_0x49cbb7):_0x177abd?_0x4d6bb0(_0x49cbb7[0x0],_0x5d0341):_0x1670eb;

},_0x41de40=function(_0x12b5aa){
return 0x1===_0x12b5aa['nodeType']||0x9===_0x12b5aa['nodeType']||!+_0x12b5aa['nodeType'];

};
_0x2e510b['uid']=0x1,_0x2e510b['prototype']={
'cache':function(_0x12af61){
var _0x5dda26=_0x12af61[this['expando']];
return _0x5dda26||(_0x5dda26={

},_0x41de40(_0x12af61)&&(_0x12af61['nodeType']?_0x12af61[this['expando']]=_0x5dda26:Object['defineProperty'](_0x12af61,this['expando'],{
'value':_0x5dda26,'configurable':!0x0
}))),_0x5dda26;

},'set':function(_0x149664,_0x523cb5,_0x81e1f8){
var _0x1e3d32;
_0x149664=this['cache'](_0x149664);
if('string'==typeof _0x523cb5)_0x149664[_0x12cda8['camelCase'](_0x523cb5)]=_0x81e1f8;
else{
for(_0x1e3d32 in _0x523cb5)_0x149664[_0x12cda8['camelCase'](_0x1e3d32)]=_0x523cb5[_0x1e3d32];

}return _0x149664;

},'get':function(_0x547cc5,_0x5b1029){
return void 0x0===_0x5b1029?this['cache'](_0x547cc5):_0x547cc5[this['expando']]&&_0x547cc5[this['expando']][_0x12cda8['camelCase'](_0x5b1029)];

},'access':function(_0x557cbc,_0x4bda29,_0x59adf9){
return void 0x0===_0x4bda29||_0x4bda29&&'string'==typeof _0x4bda29&&void 0x0===_0x59adf9?this['get'](_0x557cbc,_0x4bda29):(this['set'](_0x557cbc,_0x4bda29,_0x59adf9),void 0x0!==_0x59adf9?_0x59adf9:_0x4bda29);

},'remove':function(_0x2c0b65,_0x745c35){
var _0x390f38,_0x501ef2=_0x2c0b65[this['expando']];
if(void 0x0!==_0x501ef2){
if(void 0x0!==_0x745c35){
Array['isArray'](_0x745c35)?_0x745c35=_0x745c35['map'](_0x12cda8['camelCase']):(_0x745c35=_0x12cda8['camelCase'](_0x745c35),_0x745c35=_0x745c35 in _0x501ef2?[_0x745c35]:_0x745c35['match'](_0x53df13)||[]);
for(_0x390f38=_0x745c35['length'];
_0x390f38--;
)delete _0x501ef2[_0x745c35[_0x390f38]];

}(void 0x0===_0x745c35||_0x12cda8['isEmptyObject'](_0x501ef2))&&(_0x2c0b65['nodeType']?_0x2c0b65[this['expando']]=void 0x0:delete _0x2c0b65[this['expando']]);

}
},'hasData':function(_0x354594){
return _0x354594=_0x354594[this['expando']],void 0x0!==_0x354594&&!_0x12cda8['isEmptyObject'](_0x354594);

}
};
var _0x66fb34=new _0x2e510b(),_0x3d01a5=new _0x2e510b(),_0x1ada27=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x12d6e3=/[A-Z]/g;
_0x12cda8['extend']({
'hasData':function(_0x325854){
return _0x3d01a5['hasData'](_0x325854)||_0x66fb34['hasData'](_0x325854);

},'data':function(_0x27aecf,_0xc87eca,_0x3eb359){
return _0x3d01a5['access'](_0x27aecf,_0xc87eca,_0x3eb359);

},'removeData':function(_0x3e19ee,_0x684083){
_0x3d01a5['remove'](_0x3e19ee,_0x684083);

},'_data':function(_0x54bc08,_0x2ff818,_0x61a673){
return _0x66fb34['access'](_0x54bc08,_0x2ff818,_0x61a673);

},'_removeData':function(_0x2d04c6,_0x1acfcf){
_0x66fb34['remove'](_0x2d04c6,_0x1acfcf);

}
}),_0x12cda8['fn']['extend']({
'data':function(_0x5cad04,_0x5a05d7){
var _0x766edd,_0x1eda01,_0x2c531b,_0x4dbf23=this[0x0],_0x485173=_0x4dbf23&&_0x4dbf23['attributes'];
if(void 0x0===_0x5cad04){
if(this['length']&&(_0x2c531b=_0x3d01a5['get'](_0x4dbf23),0x1===_0x4dbf23['nodeType']&&!_0x66fb34['get'](_0x4dbf23,'hasDataAttrs'))){
for(_0x766edd=_0x485173['length'];
_0x766edd--;
)_0x485173[_0x766edd]&&(_0x1eda01=_0x485173[_0x766edd]['name'],0x0===_0x1eda01['indexOf']('data-')&&(_0x1eda01=_0x12cda8['camelCase'](_0x1eda01['slice'](0x5)),_0x539923(_0x4dbf23,_0x1eda01,_0x2c531b[_0x1eda01])));
_0x66fb34['set'](_0x4dbf23,'hasDataAttrs',!0x0);

}return _0x2c531b;

}return'object'==typeof _0x5cad04?this['each'](function(){
_0x3d01a5['set'](this,_0x5cad04);

}):_0x2dd77e(this,function(_0x2132e9){
var _0x41e7b0;
if(_0x4dbf23&&void 0x0===_0x2132e9){
if((_0x41e7b0=_0x3d01a5['get'](_0x4dbf23,_0x5cad04),void 0x0!==_0x41e7b0)||(_0x41e7b0=_0x539923(_0x4dbf23,_0x5cad04),void 0x0!==_0x41e7b0))return _0x41e7b0;

}else this['each'](function(){
_0x3d01a5['set'](this,_0x5cad04,_0x2132e9);

});

},null,_0x5a05d7,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x25f539){
return this['each'](function(){
_0x3d01a5['remove'](this,_0x25f539);

});

}
}),_0x12cda8['extend']({
'queue':function(_0x3ff22e,_0x20a3e3,_0x2c227d){
var _0x69d59c;
if(_0x3ff22e)return _0x20a3e3=(_0x20a3e3||'fx')+'queue',_0x69d59c=_0x66fb34['get'](_0x3ff22e,_0x20a3e3),_0x2c227d&&(!_0x69d59c||Array['isArray'](_0x2c227d)?_0x69d59c=_0x66fb34['access'](_0x3ff22e,_0x20a3e3,_0x12cda8['makeArray'](_0x2c227d)):_0x69d59c['push'](_0x2c227d)),_0x69d59c||[];

},'dequeue':function(_0x16e927,_0x5461bf){
_0x5461bf=_0x5461bf||'fx';
var _0x380443=_0x12cda8['queue'](_0x16e927,_0x5461bf),_0xc2311=_0x380443['length'],_0x51d0a9=_0x380443['shift'](),_0x2f994b=_0x12cda8['_queueHooks'](_0x16e927,_0x5461bf),_0x5aa338=function(){
_0x12cda8['dequeue'](_0x16e927,_0x5461bf);

};
'inprogress'===_0x51d0a9&&(_0x51d0a9=_0x380443['shift'](),_0xc2311--),_0x51d0a9&&('fx'===_0x5461bf&&_0x380443['unshift']('inprogress'),delete _0x2f994b['stop'],_0x51d0a9['call'](_0x16e927,_0x5aa338,_0x2f994b)),!_0xc2311&&_0x2f994b&&_0x2f994b['empty']['fire']();

},'_queueHooks':function(_0x41d5bd,_0x477dbb){
var _0x38127b=_0x477dbb+'queueHooks';
return _0x66fb34['get'](_0x41d5bd,_0x38127b)||_0x66fb34['access'](_0x41d5bd,_0x38127b,{
'empty':_0x12cda8['Callbacks']('once\x20memory')['add'](function(){
_0x66fb34['remove'](_0x41d5bd,[_0x477dbb+'queue',_0x38127b]);

})
});

}
}),_0x12cda8['fn']['extend']({
'queue':function(_0x3b14aa,_0x5e35c8){
var _0x364e41=0x2;
return'string'!=typeof _0x3b14aa&&(_0x5e35c8=_0x3b14aa,_0x3b14aa='fx',_0x364e41--),arguments['length']<_0x364e41?_0x12cda8['queue'](this[0x0],_0x3b14aa):void 0x0===_0x5e35c8?this:this['each'](function(){
var _0x1b8251=_0x12cda8['queue'](this,_0x3b14aa,_0x5e35c8);
_0x12cda8['_queueHooks'](this,_0x3b14aa),'fx'===_0x3b14aa&&'inprogress'!==_0x1b8251[0x0]&&_0x12cda8['dequeue'](this,_0x3b14aa);

});

},'dequeue':function(_0x539ac4){
return this['each'](function(){
_0x12cda8['dequeue'](this,_0x539ac4);

});

},'clearQueue':function(_0x512d53){
return this['queue'](_0x512d53||'fx',[]);

},'promise':function(_0x24a2ea,_0x13e3bd){
var _0x2e1f77,_0x3c8043=0x1,_0x41ade8=_0x12cda8['Deferred'](),_0x5c8630=this,_0x5e895d=this['length'],_0x3a96e9=function(){
--_0x3c8043||_0x41ade8['resolveWith'](_0x5c8630,[_0x5c8630]);

};
'string'!=typeof _0x24a2ea&&(_0x13e3bd=_0x24a2ea,_0x24a2ea=void 0x0);
for(_0x24a2ea=_0x24a2ea||'fx';
_0x5e895d--;
)(_0x2e1f77=_0x66fb34['get'](_0x5c8630[_0x5e895d],_0x24a2ea+'queueHooks'))&&_0x2e1f77['empty']&&(_0x3c8043++,_0x2e1f77['empty']['add'](_0x3a96e9));
return _0x3a96e9(),_0x41ade8['promise'](_0x13e3bd);

}
});
var _0x1d2f7d=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x5a6ec2=RegExp('^(?:([+-])=|)('+_0x1d2f7d+')([a-z%]*)$','i'),_0x241f1e=['Top','Right','Bottom','Left'],_0x1d648b=function(_0x25544c,_0x4f392a){
return _0x25544c=_0x4f392a||_0x25544c,'none'===_0x25544c['style']['display']||''===_0x25544c['style']['display']&&_0x12cda8['contains'](_0x25544c['ownerDocument'],_0x25544c)&&'none'===_0x12cda8['css'](_0x25544c,'display');

},_0x45a831=function(_0x5d4a7d,_0x316575,_0x1c6e9e,_0x3f4f02){
var _0x4599ec,_0x118d24={

};
for(_0x4599ec in _0x316575)_0x118d24[_0x4599ec]=_0x5d4a7d['style'][_0x4599ec],_0x5d4a7d['style'][_0x4599ec]=_0x316575[_0x4599ec];
_0x1c6e9e=_0x1c6e9e['apply'](_0x5d4a7d,_0x3f4f02||[]);
for(_0x4599ec in _0x316575)_0x5d4a7d['style'][_0x4599ec]=_0x118d24[_0x4599ec];
return _0x1c6e9e;

},_0x5cf258={

};
_0x12cda8['fn']['extend']({
'show':function(){
return _0x1461c9(this,!0x0);

},'hide':function(){
return _0x1461c9(this);

},'toggle':function(_0x16a8c8){
return'boolean'==typeof _0x16a8c8?_0x16a8c8?this['show']():this['hide']():this['each'](function(){
_0x1d648b(this)?_0x12cda8(this)['show']():_0x12cda8(this)['hide']();

});

}
});
var _0x8d10c5=/^(?:checkbox|radio)$/i,_0x46c408=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x53a0e9=/^$|\/(?:java|ecma)script/i,_0x517330={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x517330['optgroup']=_0x517330['option'],_0x517330['tbody']=_0x517330['tfoot']=_0x517330['colgroup']=_0x517330['caption']=_0x517330['thead'],_0x517330['th']=_0x517330['td'];
var _0x1314c1=/<|&#?\w+;
/,_0x4edcc1=_0x5cade8['createDocumentFragment']()['appendChild'](_0x5cade8['createElement']('div')),_0x20e4f9=_0x5cade8['createElement']('input');
_0x20e4f9['setAttribute']('type','radio'),_0x20e4f9['setAttribute']('checked','checked'),_0x20e4f9['setAttribute']('name','t'),_0x4edcc1['appendChild'](_0x20e4f9),_0x1d2177['checkClone']=_0x4edcc1['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x4edcc1['innerHTML']='<textarea>x</textarea>',_0x1d2177['noCloneChecked']=!!_0x4edcc1['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x3b8624=_0x5cade8['documentElement'],_0xb1be7e=/^key/,_0x407443=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x213189=/^([^.]*)(?:\.(.+)|)/;
_0x12cda8['event']={
'global':{

},'add':function(_0x2846df,_0x35f1d2,_0x532dae,_0x297dab,_0xb9fc2a){
var _0x4dc539,_0x39e34e,_0x36f5e2,_0x344933,_0x5bdcd4,_0x3e7a1c,_0x4c8e1e,_0x2d5171,_0x275a2f,_0x3ebb33;
if(_0x5bdcd4=_0x66fb34['get'](_0x2846df)){
_0x532dae['handler']&&(_0x4dc539=_0x532dae,_0x532dae=_0x4dc539['handler'],_0xb9fc2a=_0x4dc539['selector']),_0xb9fc2a&&_0x12cda8['find']['matchesSelector'](_0x3b8624,_0xb9fc2a),_0x532dae['guid']||(_0x532dae['guid']=_0x12cda8['guid']++),(_0x344933=_0x5bdcd4['events'])||(_0x344933=_0x5bdcd4['events']={

}),(_0x39e34e=_0x5bdcd4['handle'])||(_0x39e34e=_0x5bdcd4['handle']=function(_0x23fbc8){
return'undefined'!=typeof _0x12cda8&&_0x12cda8['event']['triggered']!==_0x23fbc8['type']?_0x12cda8['event']['dispatch']['apply'](_0x2846df,arguments):void 0x0;

}),_0x35f1d2=(_0x35f1d2||'')['match'](_0x53df13)||[''];
for(_0x5bdcd4=_0x35f1d2['length'];
_0x5bdcd4--;
)_0x36f5e2=_0x213189['exec'](_0x35f1d2[_0x5bdcd4])||[],_0x275a2f=_0x3ebb33=_0x36f5e2[0x1],_0x36f5e2=(_0x36f5e2[0x2]||'')['split']('.')['sort'](),_0x275a2f&&(_0x4c8e1e=_0x12cda8['event']['special'][_0x275a2f]||{

},_0x275a2f=(_0xb9fc2a?_0x4c8e1e['delegateType']:_0x4c8e1e['bindType'])||_0x275a2f,_0x4c8e1e=_0x12cda8['event']['special'][_0x275a2f]||{

},_0x3e7a1c=_0x12cda8['extend']({
'type':_0x275a2f,'origType':_0x3ebb33,'data':_0x297dab,'handler':_0x532dae,'guid':_0x532dae['guid'],'selector':_0xb9fc2a,'needsContext':_0xb9fc2a&&_0x12cda8['expr']['match']['needsContext']['test'](_0xb9fc2a),'namespace':_0x36f5e2['join']('.')
},_0x4dc539),(_0x2d5171=_0x344933[_0x275a2f])||(_0x2d5171=_0x344933[_0x275a2f]=[],_0x2d5171['delegateCount']=0x0,_0x4c8e1e['setup']&&!0x1!==_0x4c8e1e['setup']['call'](_0x2846df,_0x297dab,_0x36f5e2,_0x39e34e)||_0x2846df['addEventListener']&&_0x2846df['addEventListener'](_0x275a2f,_0x39e34e)),_0x4c8e1e['add']&&(_0x4c8e1e['add']['call'](_0x2846df,_0x3e7a1c),_0x3e7a1c['handler']['guid']||(_0x3e7a1c['handler']['guid']=_0x532dae['guid'])),_0xb9fc2a?_0x2d5171['splice'](_0x2d5171['delegateCount']++,0x0,_0x3e7a1c):_0x2d5171['push'](_0x3e7a1c),_0x12cda8['event']['global'][_0x275a2f]=!0x0);

}
},'remove':function(_0x14f739,_0x385ea3,_0x1fd5a9,_0x1afd70,_0x8dcac4){
var _0x2da8ad,_0x1636e9,_0x520aa4,_0x1ecdef,_0xe9b27e,_0x35c7a5,_0xf4d5ed,_0x1f5a0e,_0x33584e,_0xc35cea,_0x5dd51d,_0x33bfc2=_0x66fb34['hasData'](_0x14f739)&&_0x66fb34['get'](_0x14f739);
if(_0x33bfc2&&(_0x1ecdef=_0x33bfc2['events'])){
_0x385ea3=(_0x385ea3||'')['match'](_0x53df13)||[''];
for(_0xe9b27e=_0x385ea3['length'];
_0xe9b27e--;
)if(_0x520aa4=_0x213189['exec'](_0x385ea3[_0xe9b27e])||[],_0x33584e=_0x5dd51d=_0x520aa4[0x1],_0xc35cea=(_0x520aa4[0x2]||'')['split']('.')['sort'](),_0x33584e){
_0xf4d5ed=_0x12cda8['event']['special'][_0x33584e]||{

},_0x33584e=(_0x1afd70?_0xf4d5ed['delegateType']:_0xf4d5ed['bindType'])||_0x33584e,_0x1f5a0e=_0x1ecdef[_0x33584e]||[],_0x520aa4=_0x520aa4[0x2]&&RegExp('(^|\x5c.)'+_0xc35cea['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x1636e9=_0x2da8ad=_0x1f5a0e['length'];
_0x2da8ad--;
)_0x35c7a5=_0x1f5a0e[_0x2da8ad],!_0x8dcac4&&_0x5dd51d!==_0x35c7a5['origType']||_0x1fd5a9&&_0x1fd5a9['guid']!==_0x35c7a5['guid']||_0x520aa4&&!_0x520aa4['test'](_0x35c7a5['namespace'])||_0x1afd70&&_0x1afd70!==_0x35c7a5['selector']&&('**'!==_0x1afd70||!_0x35c7a5['selector'])||(_0x1f5a0e['splice'](_0x2da8ad,0x1),_0x35c7a5['selector']&&_0x1f5a0e['delegateCount']--,_0xf4d5ed['remove']&&_0xf4d5ed['remove']['call'](_0x14f739,_0x35c7a5));
_0x1636e9&&!_0x1f5a0e['length']&&(_0xf4d5ed['teardown']&&!0x1!==_0xf4d5ed['teardown']['call'](_0x14f739,_0xc35cea,_0x33bfc2['handle'])||_0x12cda8['removeEvent'](_0x14f739,_0x33584e,_0x33bfc2['handle']),delete _0x1ecdef[_0x33584e]);

}else{
for(_0x33584e in _0x1ecdef)_0x12cda8['event']['remove'](_0x14f739,_0x33584e+_0x385ea3[_0xe9b27e],_0x1fd5a9,_0x1afd70,!0x0);

}_0x12cda8['isEmptyObject'](_0x1ecdef)&&_0x66fb34['remove'](_0x14f739,'handle\x20events');

}
},'dispatch':function(_0x1ee9e5){
var _0x3be414=_0x12cda8['event']['fix'](_0x1ee9e5),_0x771f0a,_0x54dd40,_0x378968,_0x2a4c4c,_0x414ee4,_0x43971c,_0x309ec2=Array(arguments['length']);
_0x54dd40=(_0x66fb34['get'](this,'events')||{

})[_0x3be414['type']]||[];
var _0x11bfa5=_0x12cda8['event']['special'][_0x3be414['type']]||{

};
_0x309ec2[0x0]=_0x3be414;
for(_0x771f0a=0x1;
_0x771f0a<arguments['length'];
_0x771f0a++)_0x309ec2[_0x771f0a]=arguments[_0x771f0a];
if(_0x3be414['delegateTarget']=this,!_0x11bfa5['preDispatch']||!0x1!==_0x11bfa5['preDispatch']['call'](this,_0x3be414)){
_0x43971c=_0x12cda8['event']['handlers']['call'](this,_0x3be414,_0x54dd40);
for(_0x771f0a=0x0;
(_0x2a4c4c=_0x43971c[_0x771f0a++])&&!_0x3be414['isPropagationStopped']();
){
_0x3be414['currentTarget']=_0x2a4c4c['elem'];
for(_0x54dd40=0x0;
(_0x414ee4=_0x2a4c4c['handlers'][_0x54dd40++])&&!_0x3be414['isImmediatePropagationStopped']();
)_0x3be414['rnamespace']&&!_0x3be414['rnamespace']['test'](_0x414ee4['namespace'])||(_0x3be414['handleObj']=_0x414ee4,_0x3be414['data']=_0x414ee4['data'],_0x378968=((_0x12cda8['event']['special'][_0x414ee4['origType']]||{

})['handle']||_0x414ee4['handler'])['apply'](_0x2a4c4c['elem'],_0x309ec2),void 0x0!==_0x378968&&!0x1===(_0x3be414['result']=_0x378968)&&(_0x3be414['preventDefault'](),_0x3be414['stopPropagation']()));

}return _0x11bfa5['postDispatch']&&_0x11bfa5['postDispatch']['call'](this,_0x3be414),_0x3be414['result'];

}
},'handlers':function(_0x4a5872,_0xae9cd6){
var _0x296fd1,_0x45f0c3,_0x44fd27,_0x1bb688,_0x321860,_0x4cd0fd=[],_0x4f2c13=_0xae9cd6['delegateCount'],_0xe87356=_0x4a5872['target'];
if(_0x4f2c13&&_0xe87356['nodeType']&&!('click'===_0x4a5872['type']&&0x1<=_0x4a5872['button'])){
for(;
_0xe87356!==this;
_0xe87356=_0xe87356['parentNode']||this)if(0x1===_0xe87356['nodeType']&&('click'!==_0x4a5872['type']||!0x0!==_0xe87356['disabled'])){
_0x1bb688=[],_0x321860={

};
for(_0x296fd1=0x0;
_0x296fd1<_0x4f2c13;
_0x296fd1++)_0x45f0c3=_0xae9cd6[_0x296fd1],_0x44fd27=_0x45f0c3['selector']+'\x20',void 0x0===_0x321860[_0x44fd27]&&(_0x321860[_0x44fd27]=_0x45f0c3['needsContext']?-0x1<_0x12cda8(_0x44fd27,this)['index'](_0xe87356):_0x12cda8['find'](_0x44fd27,this,null,[_0xe87356])['length']),_0x321860[_0x44fd27]&&_0x1bb688['push'](_0x45f0c3);
_0x1bb688['length']&&_0x4cd0fd['push']({
'elem':_0xe87356,'handlers':_0x1bb688
});

}
}return _0xe87356=this,_0x4f2c13<_0xae9cd6['length']&&_0x4cd0fd['push']({
'elem':_0xe87356,'handlers':_0xae9cd6['slice'](_0x4f2c13)
}),_0x4cd0fd;

},'addProp':function(_0x16985e,_0x4425dc){
Object['defineProperty'](_0x12cda8['Event']['prototype'],_0x16985e,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x12cda8['isFunction'](_0x4425dc)?function(){
if(this['originalEvent'])return _0x4425dc(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x16985e];

},'set':function(_0x2c84f5){
Object['defineProperty'](this,_0x16985e,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x2c84f5
});

}
});

},'fix':function(_0x12db3a){
return _0x12db3a[_0x12cda8['expando']]?_0x12db3a:new _0x12cda8['Event'](_0x12db3a);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0xd28b24()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0xd28b24()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x55d240(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x563e06){
return _0x55d240(_0x563e06['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x22025f){
void 0x0!==_0x22025f['result']&&_0x22025f['originalEvent']&&(_0x22025f['originalEvent']['returnValue']=_0x22025f['result']);

}
}
}
},_0x12cda8['removeEvent']=function(_0x333d63,_0x406295,_0x4c372e){
_0x333d63['removeEventListener']&&_0x333d63['removeEventListener'](_0x406295,_0x4c372e);

},_0x12cda8['Event']=function(_0x1647f4,_0x305769){
return this instanceof _0x12cda8['Event']?(_0x1647f4&&_0x1647f4['type']?(this['originalEvent']=_0x1647f4,this['type']=_0x1647f4['type'],this['isDefaultPrevented']=_0x1647f4['defaultPrevented']||void 0x0===_0x1647f4['defaultPrevented']&&!0x1===_0x1647f4['returnValue']?_0x20f4f8:_0x5b8df7,this['target']=_0x1647f4['target']&&0x3===_0x1647f4['target']['nodeType']?_0x1647f4['target']['parentNode']:_0x1647f4['target'],this['currentTarget']=_0x1647f4['currentTarget'],this['relatedTarget']=_0x1647f4['relatedTarget']):this['type']=_0x1647f4,_0x305769&&_0x12cda8['extend'](this,_0x305769),this['timeStamp']=_0x1647f4&&_0x1647f4['timeStamp']||_0x12cda8['now'](),void(this[_0x12cda8['expando']]=!0x0)):new _0x12cda8['Event'](_0x1647f4,_0x305769);

},_0x12cda8['Event']['prototype']={
'constructor':_0x12cda8['Event'],'isDefaultPrevented':_0x5b8df7,'isPropagationStopped':_0x5b8df7,'isImmediatePropagationStopped':_0x5b8df7,'isSimulated':!0x1,'preventDefault':function(){
var _0xbccf9f=this['originalEvent'];
this['isDefaultPrevented']=_0x20f4f8,_0xbccf9f&&!this['isSimulated']&&_0xbccf9f['preventDefault']();

},'stopPropagation':function(){
var _0x93db25=this['originalEvent'];
this['isPropagationStopped']=_0x20f4f8,_0x93db25&&!this['isSimulated']&&_0x93db25['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x3d771f=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x20f4f8,_0x3d771f&&!this['isSimulated']&&_0x3d771f['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x12cda8['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x3661ae){
var _0x160deb=_0x3661ae['button'];
return null==_0x3661ae['which']&&_0xb1be7e['test'](_0x3661ae['type'])?null!=_0x3661ae['charCode']?_0x3661ae['charCode']:_0x3661ae['keyCode']:!_0x3661ae['which']&&void 0x0!==_0x160deb&&_0x407443['test'](_0x3661ae['type'])?0x1&_0x160deb?0x1:0x2&_0x160deb?0x3:0x4&_0x160deb?0x2:0x0:_0x3661ae['which'];

}
},_0x12cda8['event']['addProp']),_0x12cda8['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x3f0a10,_0x2c95da){
_0x12cda8['event']['special'][_0x3f0a10]={
'delegateType':_0x2c95da,'bindType':_0x2c95da,'handle':function(_0x28d143){
var _0x5c7538,_0x21dbe1=_0x28d143['relatedTarget'],_0x3d7409=_0x28d143['handleObj'];
return _0x21dbe1&&(_0x21dbe1===this||_0x12cda8['contains'](this,_0x21dbe1))||(_0x28d143['type']=_0x3d7409['origType'],_0x5c7538=_0x3d7409['handler']['apply'](this,arguments),_0x28d143['type']=_0x2c95da),_0x5c7538;

}
};

}),_0x12cda8['fn']['extend']({
'on':function(_0xb802da,_0x39f1a6,_0xc2a4af,_0x19abc4){
return _0x47a9f8(this,_0xb802da,_0x39f1a6,_0xc2a4af,_0x19abc4);

},'one':function(_0x46d8da,_0x41c420,_0x4da73c,_0x4ef7fb){
return _0x47a9f8(this,_0x46d8da,_0x41c420,_0x4da73c,_0x4ef7fb,0x1);

},'off':function(_0x16b5ca,_0x58df72,_0x3a03f9){
var _0x29f9ed,_0x454406;
if(_0x16b5ca&&_0x16b5ca['preventDefault']&&_0x16b5ca['handleObj'])return _0x29f9ed=_0x16b5ca['handleObj'],_0x12cda8(_0x16b5ca['delegateTarget'])['off'](_0x29f9ed['namespace']?_0x29f9ed['origType']+'.'+_0x29f9ed['namespace']:_0x29f9ed['origType'],_0x29f9ed['selector'],_0x29f9ed['handler']),this;
if('object'==typeof _0x16b5ca){
for(_0x454406 in _0x16b5ca)this['off'](_0x454406,_0x58df72,_0x16b5ca[_0x454406]);
return this;

}return!0x1!==_0x58df72&&'function'!=typeof _0x58df72||(_0x3a03f9=_0x58df72,_0x58df72=void 0x0),!0x1===_0x3a03f9&&(_0x3a03f9=_0x5b8df7),this['each'](function(){
_0x12cda8['event']['remove'](this,_0x16b5ca,_0x3a03f9,_0x58df72);

});

}
});
var _0x2c143a=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x5be1a5=/<script|<style|<link/i,_0x1fb63d=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x195a71=/^true\/(.*)/,_0x1e754b=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x12cda8['extend']({
'htmlPrefilter':function(_0x594945){
return _0x594945['replace'](_0x2c143a,'<$1></$2>');

},'clone':function(_0x3537fd,_0x631e90,_0x197021){
var _0x1dbbfc,_0x1db9c5,_0x3ee111,_0x2875a7,_0x3cb988=_0x3537fd['cloneNode'](!0x0),_0x292940=_0x12cda8['contains'](_0x3537fd['ownerDocument'],_0x3537fd);
if(!_0x1d2177['noCloneChecked']&&!(0x1!==_0x3537fd['nodeType']&&0xb!==_0x3537fd['nodeType']||_0x12cda8['isXMLDoc'](_0x3537fd))){
_0x2875a7=_0x4f9d18(_0x3cb988),_0x3ee111=_0x4f9d18(_0x3537fd),_0x1dbbfc=0x0;
for(_0x1db9c5=_0x3ee111['length'];
_0x1dbbfc<_0x1db9c5;
_0x1dbbfc++){
var _0x5a0de1=_0x3ee111[_0x1dbbfc],_0x58a200=_0x2875a7[_0x1dbbfc],_0x2fc5ae=_0x58a200['nodeName']['toLowerCase']();
'input'===_0x2fc5ae&&_0x8d10c5['test'](_0x5a0de1['type'])?_0x58a200['checked']=_0x5a0de1['checked']:'input'!==_0x2fc5ae&&'textarea'!==_0x2fc5ae||(_0x58a200['defaultValue']=_0x5a0de1['defaultValue']);

}
}if(_0x631e90){
if(_0x197021){
_0x3ee111=_0x3ee111||_0x4f9d18(_0x3537fd),_0x2875a7=_0x2875a7||_0x4f9d18(_0x3cb988),_0x1dbbfc=0x0;
for(_0x1db9c5=_0x3ee111['length'];
_0x1dbbfc<_0x1db9c5;
_0x1dbbfc++)_0x19cbb1(_0x3ee111[_0x1dbbfc],_0x2875a7[_0x1dbbfc]);

}else _0x19cbb1(_0x3537fd,_0x3cb988);

}return _0x2875a7=_0x4f9d18(_0x3cb988,'script'),0x0<_0x2875a7['length']&&_0x38d93d(_0x2875a7,!_0x292940&&_0x4f9d18(_0x3537fd,'script')),_0x3cb988;

},'cleanData':function(_0x590778){
for(var _0x27167f,_0x156309,_0x220512,_0x5ea822=_0x12cda8['event']['special'],_0x2784a1=0x0;
void 0x0!==(_0x156309=_0x590778[_0x2784a1]);
_0x2784a1++)if(_0x41de40(_0x156309)){
if(_0x27167f=_0x156309[_0x66fb34['expando']]){
if(_0x27167f['events']){
for(_0x220512 in _0x27167f['events'])_0x5ea822[_0x220512]?_0x12cda8['event']['remove'](_0x156309,_0x220512):_0x12cda8['removeEvent'](_0x156309,_0x220512,_0x27167f['handle']);

}_0x156309[_0x66fb34['expando']]=void 0x0;

}_0x156309[_0x3d01a5['expando']]&&(_0x156309[_0x3d01a5['expando']]=void 0x0);

}
}
}),_0x12cda8['fn']['extend']({
'detach':function(_0x2e4e29){
return _0x319d8c(this,_0x2e4e29,!0x0);

},'remove':function(_0x11524c){
return _0x319d8c(this,_0x11524c);

},'text':function(_0x3e55b9){
return _0x2dd77e(this,function(_0xf6bc92){
return void 0x0===_0xf6bc92?_0x12cda8['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0xf6bc92);

});

},null,_0x3e55b9,arguments['length']);

},'append':function(){
return _0x442459(this,arguments,function(_0x4b3de0){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0xfd410d(this,_0x4b3de0)['appendChild'](_0x4b3de0);

});

},'prepend':function(){
return _0x442459(this,arguments,function(_0x125101){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x440462=_0xfd410d(this,_0x125101);
_0x440462['insertBefore'](_0x125101,_0x440462['firstChild']);

}
});

},'before':function(){
return _0x442459(this,arguments,function(_0x25552d){
this['parentNode']&&this['parentNode']['insertBefore'](_0x25552d,this);

});

},'after':function(){
return _0x442459(this,arguments,function(_0x37e15a){
this['parentNode']&&this['parentNode']['insertBefore'](_0x37e15a,this['nextSibling']);

});

},'empty':function(){
for(var _0xe614bc,_0x2c3acb=0x0;
null!=(_0xe614bc=this[_0x2c3acb]);
_0x2c3acb++)0x1===_0xe614bc['nodeType']&&(_0x12cda8['cleanData'](_0x4f9d18(_0xe614bc,!0x1)),_0xe614bc['textContent']='');
return this;

},'clone':function(_0x257da1,_0x3a023a){
return _0x257da1=null!=_0x257da1&&_0x257da1,_0x3a023a=null==_0x3a023a?_0x257da1:_0x3a023a,this['map'](function(){
return _0x12cda8['clone'](this,_0x257da1,_0x3a023a);

});

},'html':function(_0x1ecb9){
return _0x2dd77e(this,function(_0x593d34){
var _0x9c43e0=this[0x0]||{

},_0xed8693=0x0,_0x2b2ddd=this['length'];
if(void 0x0===_0x593d34&&0x1===_0x9c43e0['nodeType'])return _0x9c43e0['innerHTML'];
if('string'==typeof _0x593d34&&!_0x5be1a5['test'](_0x593d34)&&!_0x517330[(_0x46c408['exec'](_0x593d34)||['',''])[0x1]['toLowerCase']()]){
_0x593d34=_0x12cda8['htmlPrefilter'](_0x593d34);
try{
for(;
_0xed8693<_0x2b2ddd;
_0xed8693++)_0x9c43e0=this[_0xed8693]||{

},0x1===_0x9c43e0['nodeType']&&(_0x12cda8['cleanData'](_0x4f9d18(_0x9c43e0,!0x1)),_0x9c43e0['innerHTML']=_0x593d34);
_0x9c43e0=0x0;

}catch(_0x5dfd8f){

}
}_0x9c43e0&&this['empty']()['append'](_0x593d34);

},null,_0x1ecb9,arguments['length']);

},'replaceWith':function(){
var _0x363cce=[];
return _0x442459(this,arguments,function(_0x18f957){
var _0x157468=this['parentNode'];
0x0>_0x12cda8['inArray'](this,_0x363cce)&&(_0x12cda8['cleanData'](_0x4f9d18(this)),_0x157468&&_0x157468['replaceChild'](_0x18f957,this));

},_0x363cce);

}
}),_0x12cda8['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x8852d9,_0x466bf4){
_0x12cda8['fn'][_0x8852d9]=function(_0x2899e5){
for(var _0x225564=[],_0x525ffa=_0x12cda8(_0x2899e5),_0x486581=_0x525ffa['length']-0x1,_0x2084fd=0x0;
_0x2084fd<=_0x486581;
_0x2084fd++)_0x2899e5=_0x2084fd===_0x486581?this:this['clone'](!0x0),_0x12cda8(_0x525ffa[_0x2084fd])[_0x466bf4](_0x2899e5),_0x5c056d['apply'](_0x225564,_0x2899e5['get']());
return this['pushStack'](_0x225564);

};

});
var _0x63a8a0=/^margin/,_0x1db93d=RegExp('^('+_0x1d2f7d+')(?!px)[a-z%]+$','i'),_0x3f4d12=function(_0x2b98fd){
var _0x5a1359=_0x2b98fd['ownerDocument']['defaultView'];
return _0x5a1359&&_0x5a1359['opener']||(_0x5a1359=_0x5b8cbd),_0x5a1359['getComputedStyle'](_0x2b98fd);

},_0x11ef98=function(){
if(_0xbb4e75){
_0xbb4e75['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0xbb4e75['innerHTML']='',_0x3b8624['appendChild'](_0x2372c9);
var _0x1e0575=_0x5b8cbd['getComputedStyle'](_0xbb4e75);
_0x550b0c='1%'!==_0x1e0575['top'],_0x54cd7e='2px'===_0x1e0575['marginLeft'],_0x514d9a='4px'===_0x1e0575['width'],_0xbb4e75['style']['marginRight']='50%',_0x349d9e='4px'===_0x1e0575['marginRight'],_0x3b8624['removeChild'](_0x2372c9),_0xbb4e75=null;

}
},_0x550b0c,_0x514d9a,_0x349d9e,_0x54cd7e,_0x2372c9=_0x5cade8['createElement']('div'),_0xbb4e75=_0x5cade8['createElement']('div');
_0xbb4e75['style']&&(_0xbb4e75['style']['backgroundClip']='content-box',_0xbb4e75['cloneNode'](!0x0)['style']['backgroundClip']='',_0x1d2177['clearCloneStyle']='content-box'===_0xbb4e75['style']['backgroundClip'],_0x2372c9['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x2372c9['appendChild'](_0xbb4e75),_0x12cda8['extend'](_0x1d2177,{
'pixelPosition':function(){
return _0x11ef98(),_0x550b0c;

},'boxSizingReliable':function(){
return _0x11ef98(),_0x514d9a;

},'pixelMarginRight':function(){
return _0x11ef98(),_0x349d9e;

},'reliableMarginLeft':function(){
return _0x11ef98(),_0x54cd7e;

}
})),!0x0;
var _0x26301c=/^(none|table(?!-c[ea]).+)/,_0x1ca05a=/^--/,_0x3daa82={
'position':'absolute','visibility':'hidden','display':'block'
},_0x40f41b={
'letterSpacing':'0','fontWeight':'400'
},_0x3758d8=['Webkit','Moz','ms'],_0x8965d=_0x5cade8['createElement']('div')['style'];
_0x12cda8['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x60d02,_0x1207d0){
if(_0x1207d0){
var _0x4bf08b=_0x252d9e(_0x60d02,'opacity');
return''===_0x4bf08b?'1':_0x4bf08b;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x386fc6,_0x375a49,_0x5782f0,_0x44a9bc){
if(_0x386fc6&&0x3!==_0x386fc6['nodeType']&&0x8!==_0x386fc6['nodeType']&&_0x386fc6['style']){
var _0x40ae6f,_0x28678b,_0x48b9d4,_0x42f791=_0x12cda8['camelCase'](_0x375a49),_0x6db944=_0x1ca05a['test'](_0x375a49),_0xe38755=_0x386fc6['style'];
return _0x6db944||(_0x375a49=_0x200c00(_0x42f791)),_0x48b9d4=_0x12cda8['cssHooks'][_0x375a49]||_0x12cda8['cssHooks'][_0x42f791],void 0x0===_0x5782f0?_0x48b9d4&&'get'in _0x48b9d4&&void 0x0!==(_0x40ae6f=_0x48b9d4['get'](_0x386fc6,!0x1,_0x44a9bc))?_0x40ae6f:_0xe38755[_0x375a49]:(_0x28678b=typeof _0x5782f0,'string'===_0x28678b&&(_0x40ae6f=_0x5a6ec2['exec'](_0x5782f0))&&_0x40ae6f[0x1]&&(_0x5782f0=_0x5d3581(_0x386fc6,_0x375a49,_0x40ae6f),_0x28678b='number'),null!=_0x5782f0&&_0x5782f0===_0x5782f0&&('number'===_0x28678b&&(_0x5782f0+=_0x40ae6f&&_0x40ae6f[0x3]||(_0x12cda8['cssNumber'][_0x42f791]?'':'px')),_0x1d2177['clearCloneStyle']||''!==_0x5782f0||0x0!==_0x375a49['indexOf']('background')||(_0xe38755[_0x375a49]='inherit'),_0x48b9d4&&'set'in _0x48b9d4&&void 0x0===(_0x5782f0=_0x48b9d4['set'](_0x386fc6,_0x5782f0,_0x44a9bc))||(_0x6db944?_0xe38755['setProperty'](_0x375a49,_0x5782f0):_0xe38755[_0x375a49]=_0x5782f0)),void 0x0);

}
},'css':function(_0x3bee3e,_0x438cbe,_0x34c1de,_0x267ed4){
var _0x3d7c5c,_0x46d071,_0x5a926f,_0x519f5a=_0x12cda8['camelCase'](_0x438cbe);
return _0x1ca05a['test'](_0x438cbe)||(_0x438cbe=_0x200c00(_0x519f5a)),_0x5a926f=_0x12cda8['cssHooks'][_0x438cbe]||_0x12cda8['cssHooks'][_0x519f5a],_0x5a926f&&'get'in _0x5a926f&&(_0x3d7c5c=_0x5a926f['get'](_0x3bee3e,!0x0,_0x34c1de)),void 0x0===_0x3d7c5c&&(_0x3d7c5c=_0x252d9e(_0x3bee3e,_0x438cbe,_0x267ed4)),'normal'===_0x3d7c5c&&_0x438cbe in _0x40f41b&&(_0x3d7c5c=_0x40f41b[_0x438cbe]),''===_0x34c1de||_0x34c1de?(_0x46d071=parseFloat(_0x3d7c5c),!0x0===_0x34c1de||isFinite(_0x46d071)?_0x46d071||0x0:_0x3d7c5c):_0x3d7c5c;

}
}),_0x12cda8['each'](['height','width'],function(_0x380624,_0x1c40c8){
_0x12cda8['cssHooks'][_0x1c40c8]={
'get':function(_0x54a20a,_0x90fd65,_0x597df0){
if(_0x90fd65)return!_0x26301c['test'](_0x12cda8['css'](_0x54a20a,'display'))||_0x54a20a['getClientRects']()['length']&&_0x54a20a['getBoundingClientRect']()['width']?_0x587653(_0x54a20a,_0x1c40c8,_0x597df0):_0x45a831(_0x54a20a,_0x3daa82,function(){
return _0x587653(_0x54a20a,_0x1c40c8,_0x597df0);

});

},'set':function(_0x234572,_0x2151d1,_0x5f3bd2){
var _0xa48ea7,_0x3f3097=_0x5f3bd2&&_0x3f4d12(_0x234572);
return _0x5f3bd2=_0x5f3bd2&&_0x42d2b1(_0x234572,_0x1c40c8,_0x5f3bd2,'border-box'===_0x12cda8['css'](_0x234572,'boxSizing',!0x1,_0x3f3097),_0x3f3097),(_0x5f3bd2&&(_0xa48ea7=_0x5a6ec2['exec'](_0x2151d1))&&'px'!==(_0xa48ea7[0x3]||'px')&&(_0x234572['style'][_0x1c40c8]=_0x2151d1,_0x2151d1=_0x12cda8['css'](_0x234572,_0x1c40c8)),_0x1d77c2(_0x234572,_0x2151d1,_0x5f3bd2));

}
};

}),_0x12cda8['cssHooks']['marginLeft']=_0x944b5c(_0x1d2177['reliableMarginLeft'],function(_0x45846c,_0x4dccb2){
if(_0x4dccb2)return(parseFloat(_0x252d9e(_0x45846c,'marginLeft'))||_0x45846c['getBoundingClientRect']()['left']-_0x45a831(_0x45846c,{
'marginLeft':0x0
},function(){
return _0x45846c['getBoundingClientRect']()['left'];

}))+'px';

}),_0x12cda8['each']({
'margin':'','padding':'','border':'Width'
},function(_0x29db25,_0x13a8eb){
_0x12cda8['cssHooks'][_0x29db25+_0x13a8eb]={
'expand':function(_0x55ffcd){
var _0x39f357=0x0,_0x5c768f={

};
for(_0x55ffcd='string'==typeof _0x55ffcd?_0x55ffcd['split']('\x20'):[_0x55ffcd];
0x4>_0x39f357;
_0x39f357++)_0x5c768f[_0x29db25+_0x241f1e[_0x39f357]+_0x13a8eb]=_0x55ffcd[_0x39f357]||_0x55ffcd[_0x39f357-0x2]||_0x55ffcd[0x0];
return _0x5c768f;

}
},_0x63a8a0['test'](_0x29db25)||(_0x12cda8['cssHooks'][_0x29db25+_0x13a8eb]['set']=_0x1d77c2);

}),_0x12cda8['fn']['extend']({
'css':function(_0x5e2903,_0x2a2e61){
return _0x2dd77e(this,function(_0x37f292,_0x276363,_0x1d6e36){
var _0x540ddb,_0x2ae570={

},_0x4a60c5=0x0;
if(Array['isArray'](_0x276363)){
_0x1d6e36=_0x3f4d12(_0x37f292);
for(_0x540ddb=_0x276363['length'];
_0x4a60c5<_0x540ddb;
_0x4a60c5++)_0x2ae570[_0x276363[_0x4a60c5]]=_0x12cda8['css'](_0x37f292,_0x276363[_0x4a60c5],!0x1,_0x1d6e36);
return _0x2ae570;

}return void 0x0!==_0x1d6e36?_0x12cda8['style'](_0x37f292,_0x276363,_0x1d6e36):_0x12cda8['css'](_0x37f292,_0x276363);

},_0x5e2903,_0x2a2e61,0x1<arguments['length']);

}
}),_0x12cda8['Tween']=_0x9249f,_0x9249f['prototype']={
'constructor':_0x9249f,'init':function(_0x1dbb2c,_0x4335fa,_0x4c308a,_0x18adc0,_0x8b5ca5,_0x12aec3){
this['elem']=_0x1dbb2c,this['prop']=_0x4c308a,this['easing']=_0x8b5ca5||_0x12cda8['easing']['_default'],this['options']=_0x4335fa,this['start']=this['now']=this['cur'](),this['end']=_0x18adc0,this['unit']=_0x12aec3||(_0x12cda8['cssNumber'][_0x4c308a]?'':'px');

},'cur':function(){
var _0x245fd8=_0x9249f['propHooks'][this['prop']];
return _0x245fd8&&_0x245fd8['get']?_0x245fd8['get'](this):_0x9249f['propHooks']['_default']['get'](this);

},'run':function(_0x21642b){
var _0x1c40f4,_0x14106e=_0x9249f['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x1c40f4=_0x12cda8['easing'][this['easing']](_0x21642b,this['options']['duration']*_0x21642b,0x0,0x1,this['options']['duration']):this['pos']=_0x1c40f4=_0x21642b,this['now']=(this['end']-this['start'])*_0x1c40f4+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x14106e&&_0x14106e['set']?_0x14106e['set'](this):_0x9249f['propHooks']['_default']['set'](this),this;

}
},_0x9249f['prototype']['init']['prototype']=_0x9249f['prototype'],_0x9249f['propHooks']={
'_default':{
'get':function(_0x347662){
var _0x4ad291;
return 0x1!==_0x347662['elem']['nodeType']||null!=_0x347662['elem'][_0x347662['prop']]&&null==_0x347662['elem']['style'][_0x347662['prop']]?_0x347662['elem'][_0x347662['prop']]:(_0x4ad291=_0x12cda8['css'](_0x347662['elem'],_0x347662['prop'],''),_0x4ad291&&'auto'!==_0x4ad291?_0x4ad291:0x0);

},'set':function(_0x22b5cc){
_0x12cda8['fx']['step'][_0x22b5cc['prop']]?_0x12cda8['fx']['step'][_0x22b5cc['prop']](_0x22b5cc):0x1!==_0x22b5cc['elem']['nodeType']||null==_0x22b5cc['elem']['style'][_0x12cda8['cssProps'][_0x22b5cc['prop']]]&&!_0x12cda8['cssHooks'][_0x22b5cc['prop']]?_0x22b5cc['elem'][_0x22b5cc['prop']]=_0x22b5cc['now']:_0x12cda8['style'](_0x22b5cc['elem'],_0x22b5cc['prop'],_0x22b5cc['now']+_0x22b5cc['unit']);

}
}
},_0x9249f['propHooks']['scrollTop']=_0x9249f['propHooks']['scrollLeft']={
'set':function(_0x44a8a6){
_0x44a8a6['elem']['nodeType']&&_0x44a8a6['elem']['parentNode']&&(_0x44a8a6['elem'][_0x44a8a6['prop']]=_0x44a8a6['now']);

}
},_0x12cda8['easing']={
'linear':function(_0x560dd9){
return _0x560dd9;

},'swing':function(_0x174dd3){
return 0.5-Math['cos'](_0x174dd3*Math['PI'])/0x2;

},'_default':'swing'
},_0x12cda8['fx']=_0x9249f['prototype']['init'],_0x12cda8['fx']['step']={

};
var _0x266885,_0x66e534,_0x4831ff=/^(?:toggle|show|hide)$/,_0x5199c1=/queueHooks$/;
_0x12cda8['Animation']=_0x12cda8['extend'](_0x3f1c50,{
'tweeners':{
'*':[function(_0x2385c3,_0x38b004){
var _0x31506e=this['createTween'](_0x2385c3,_0x38b004);
return _0x5d3581(_0x31506e['elem'],_0x2385c3,_0x5a6ec2['exec'](_0x38b004),_0x31506e),_0x31506e;

}]
},'tweener':function(_0xfbf453,_0x132892){
_0x12cda8['isFunction'](_0xfbf453)?(_0x132892=_0xfbf453,_0xfbf453=['*']):_0xfbf453=_0xfbf453['match'](_0x53df13);
for(var _0xf260a7,_0x1be6f7=0x0,_0x473dc6=_0xfbf453['length'];
_0x1be6f7<_0x473dc6;
_0x1be6f7++)_0xf260a7=_0xfbf453[_0x1be6f7],_0x3f1c50['tweeners'][_0xf260a7]=_0x3f1c50['tweeners'][_0xf260a7]||[],_0x3f1c50['tweeners'][_0xf260a7]['unshift'](_0x132892);

},'prefilters':[function(_0x2e5e8c,_0x4b8de9,_0x393dd2){
var _0x4c1104,_0x4f5a1e,_0x568daa,_0x4fb702,_0x557078,_0x310e4d,_0x50e319,_0x2b7881,_0x1d7a1f='width'in _0x4b8de9||'height'in _0x4b8de9,_0x52cb0e=this,_0xc1a0d8={

},_0xa1a22a=_0x2e5e8c['style'],_0x438376=_0x2e5e8c['nodeType']&&_0x1d648b(_0x2e5e8c),_0x27714f=_0x66fb34['get'](_0x2e5e8c,'fxshow');
_0x393dd2['queue']||(_0x4fb702=_0x12cda8['_queueHooks'](_0x2e5e8c,'fx'),null==_0x4fb702['unqueued']&&(_0x4fb702['unqueued']=0x0,_0x557078=_0x4fb702['empty']['fire'],_0x4fb702['empty']['fire']=function(){
_0x4fb702['unqueued']||_0x557078();

}),_0x4fb702['unqueued']++,_0x52cb0e['always'](function(){
_0x52cb0e['always'](function(){
_0x4fb702['unqueued']--,_0x12cda8['queue'](_0x2e5e8c,'fx')['length']||_0x4fb702['empty']['fire']();

});

}));
for(_0x4c1104 in _0x4b8de9)if(_0x4f5a1e=_0x4b8de9[_0x4c1104],_0x4831ff['test'](_0x4f5a1e)){
if(delete _0x4b8de9[_0x4c1104],_0x568daa=_0x568daa||'toggle'===_0x4f5a1e,_0x4f5a1e===(_0x438376?'hide':'show')){
if('show'!==_0x4f5a1e||!_0x27714f||void 0x0===_0x27714f[_0x4c1104])continue;
_0x438376=!0x0;

}_0xc1a0d8[_0x4c1104]=_0x27714f&&_0x27714f[_0x4c1104]||_0x12cda8['style'](_0x2e5e8c,_0x4c1104);

}if(_0x310e4d=!_0x12cda8['isEmptyObject'](_0x4b8de9),_0x310e4d||!_0x12cda8['isEmptyObject'](_0xc1a0d8)){
for(_0x4c1104 in(_0x1d7a1f&&0x1===_0x2e5e8c['nodeType']&&(_0x393dd2['overflow']=[_0xa1a22a['overflow'],_0xa1a22a['overflowX'],_0xa1a22a['overflowY']],_0x50e319=_0x27714f&&_0x27714f['display'],null==_0x50e319&&(_0x50e319=_0x66fb34['get'](_0x2e5e8c,'display')),_0x2b7881=_0x12cda8['css'](_0x2e5e8c,'display'),'none'===_0x2b7881&&(_0x50e319?_0x2b7881=_0x50e319:(_0x1461c9([_0x2e5e8c],!0x0),_0x50e319=_0x2e5e8c['style']['display']||_0x50e319,_0x2b7881=_0x12cda8['css'](_0x2e5e8c,'display'),_0x1461c9([_0x2e5e8c]))),('inline'===_0x2b7881||'inline-block'===_0x2b7881&&null!=_0x50e319)&&'none'===_0x12cda8['css'](_0x2e5e8c,'float')&&(_0x310e4d||(_0x52cb0e['done'](function(){
_0xa1a22a['display']=_0x50e319;

}),null==_0x50e319&&(_0x2b7881=_0xa1a22a['display'],_0x50e319='none'===_0x2b7881?'':_0x2b7881)),_0xa1a22a['display']='inline-block')),_0x393dd2['overflow']&&(_0xa1a22a['overflow']='hidden',_0x52cb0e['always'](function(){
_0xa1a22a['overflow']=_0x393dd2['overflow'][0x0],_0xa1a22a['overflowX']=_0x393dd2['overflow'][0x1],_0xa1a22a['overflowY']=_0x393dd2['overflow'][0x2];

})),_0x310e4d=!0x1,_0xc1a0d8))_0x310e4d||(_0x27714f?'hidden'in _0x27714f&&(_0x438376=_0x27714f['hidden']):_0x27714f=_0x66fb34['access'](_0x2e5e8c,'fxshow',{
'display':_0x50e319
}),_0x568daa&&(_0x27714f['hidden']=!_0x438376),_0x438376&&_0x1461c9([_0x2e5e8c],!0x0),_0x52cb0e['done'](function(){
_0x438376||_0x1461c9([_0x2e5e8c]),_0x66fb34['remove'](_0x2e5e8c,'fxshow');
for(_0x4c1104 in _0xc1a0d8)_0x12cda8['style'](_0x2e5e8c,_0x4c1104,_0xc1a0d8[_0x4c1104]);

})),_0x310e4d=_0x253627(_0x438376?_0x27714f[_0x4c1104]:0x0,_0x4c1104,_0x52cb0e),_0x4c1104 in _0x27714f||(_0x27714f[_0x4c1104]=_0x310e4d['start'],_0x438376&&(_0x310e4d['end']=_0x310e4d['start'],_0x310e4d['start']=0x0));

}
}],'prefilter':function(_0x23046b,_0x397808){
_0x397808?_0x3f1c50['prefilters']['unshift'](_0x23046b):_0x3f1c50['prefilters']['push'](_0x23046b);

}
}),_0x12cda8['speed']=function(_0x497e7f,_0x59ef45,_0x270899){
var _0x24d435=_0x497e7f&&'object'==typeof _0x497e7f?_0x12cda8['extend']({

},_0x497e7f):{
'complete':_0x270899||!_0x270899&&_0x59ef45||_0x12cda8['isFunction'](_0x497e7f)&&_0x497e7f,'duration':_0x497e7f,'easing':_0x270899&&_0x59ef45||_0x59ef45&&!_0x12cda8['isFunction'](_0x59ef45)&&_0x59ef45
};
return _0x12cda8['fx']['off']?_0x24d435['duration']=0x0:'number'!=typeof _0x24d435['duration']&&(_0x24d435['duration']in _0x12cda8['fx']['speeds']?_0x24d435['duration']=_0x12cda8['fx']['speeds'][_0x24d435['duration']]:_0x24d435['duration']=_0x12cda8['fx']['speeds']['_default']),null!=_0x24d435['queue']&&!0x0!==_0x24d435['queue']||(_0x24d435['queue']='fx'),_0x24d435['old']=_0x24d435['complete'],_0x24d435['complete']=function(){
_0x12cda8['isFunction'](_0x24d435['old'])&&_0x24d435['old']['call'](this),_0x24d435['queue']&&_0x12cda8['dequeue'](this,_0x24d435['queue']);

},_0x24d435;

},_0x12cda8['fn']['extend']({
'fadeTo':function(_0x30bcb6,_0x59475e,_0x2b17be,_0x1267e2){
return this['filter'](_0x1d648b)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x59475e
},_0x30bcb6,_0x2b17be,_0x1267e2);

},'animate':function(_0x169e57,_0x2cd97a,_0x2f952e,_0x5af7e7){
var _0x34de04=_0x12cda8['isEmptyObject'](_0x169e57),_0x229284=_0x12cda8['speed'](_0x2cd97a,_0x2f952e,_0x5af7e7);
return _0x2cd97a=function(){
var _0x22c273=_0x3f1c50(this,_0x12cda8['extend']({

},_0x169e57),_0x229284);
(_0x34de04||_0x66fb34['get'](this,'finish'))&&_0x22c273['stop'](!0x0);

},(_0x2cd97a['finish']=_0x2cd97a,_0x34de04||!0x1===_0x229284['queue']?this['each'](_0x2cd97a):this['queue'](_0x229284['queue'],_0x2cd97a));

},'stop':function(_0x28c2e1,_0x2e7843,_0x5399ea){
var _0x3b4f9e=function(_0x5847a4){
var _0x48e4c0=_0x5847a4['stop'];
delete _0x5847a4['stop'],_0x48e4c0(_0x5399ea);

};
return'string'!=typeof _0x28c2e1&&(_0x5399ea=_0x2e7843,_0x2e7843=_0x28c2e1,_0x28c2e1=void 0x0),_0x2e7843&&!0x1!==_0x28c2e1&&this['queue'](_0x28c2e1||'fx',[]),this['each'](function(){
var _0x37bcc2=!0x0,_0x20578b=null!=_0x28c2e1&&_0x28c2e1+'queueHooks',_0x101c57=_0x12cda8['timers'],_0xf5503f=_0x66fb34['get'](this);
if(_0x20578b)_0xf5503f[_0x20578b]&&_0xf5503f[_0x20578b]['stop']&&_0x3b4f9e(_0xf5503f[_0x20578b]);
else{
for(_0x20578b in _0xf5503f)_0xf5503f[_0x20578b]&&_0xf5503f[_0x20578b]['stop']&&_0x5199c1['test'](_0x20578b)&&_0x3b4f9e(_0xf5503f[_0x20578b]);

}for(_0x20578b=_0x101c57['length'];
_0x20578b--;
)_0x101c57[_0x20578b]['elem']!==this||null!=_0x28c2e1&&_0x101c57[_0x20578b]['queue']!==_0x28c2e1||(_0x101c57[_0x20578b]['anim']['stop'](_0x5399ea),_0x37bcc2=!0x1,_0x101c57['splice'](_0x20578b,0x1));
!_0x37bcc2&&_0x5399ea||_0x12cda8['dequeue'](this,_0x28c2e1);

});

},'finish':function(_0x49f87e){
return!0x1!==_0x49f87e&&(_0x49f87e=_0x49f87e||'fx'),this['each'](function(){
var _0x17b500,_0x3e1559=_0x66fb34['get'](this),_0x23802f=_0x3e1559[_0x49f87e+'queue'];
_0x17b500=_0x3e1559[_0x49f87e+'queueHooks'];
var _0x8263ee=_0x12cda8['timers'],_0x46b437=_0x23802f?_0x23802f['length']:0x0;
_0x3e1559['finish']=!0x0,_0x12cda8['queue'](this,_0x49f87e,[]),_0x17b500&&_0x17b500['stop']&&_0x17b500['stop']['call'](this,!0x0);
for(_0x17b500=_0x8263ee['length'];
_0x17b500--;
)_0x8263ee[_0x17b500]['elem']===this&&_0x8263ee[_0x17b500]['queue']===_0x49f87e&&(_0x8263ee[_0x17b500]['anim']['stop'](!0x0),_0x8263ee['splice'](_0x17b500,0x1));
for(_0x17b500=0x0;
_0x17b500<_0x46b437;
_0x17b500++)_0x23802f[_0x17b500]&&_0x23802f[_0x17b500]['finish']&&_0x23802f[_0x17b500]['finish']['call'](this);
delete _0x3e1559['finish'];

});

}
}),_0x12cda8['each'](['toggle','show','hide'],function(_0x5cdd45,_0x24e62c){
var _0x4c0289=_0x12cda8['fn'][_0x24e62c];
_0x12cda8['fn'][_0x24e62c]=function(_0x53852a,_0x46941e,_0x21ebdb){
return null==_0x53852a||'boolean'==typeof _0x53852a?_0x4c0289['apply'](this,arguments):this['animate'](_0x345ac5(_0x24e62c,!0x0),_0x53852a,_0x46941e,_0x21ebdb);

};

}),_0x12cda8['each']({
'slideDown':_0x345ac5('show'),'slideUp':_0x345ac5('hide'),'slideToggle':_0x345ac5('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x487b14,_0xa72997){
_0x12cda8['fn'][_0x487b14]=function(_0x5c61a8,_0x516da6,_0xd58a6){
return this['animate'](_0xa72997,_0x5c61a8,_0x516da6,_0xd58a6);

};

}),_0x12cda8['timers']=[],_0x12cda8['fx']['tick']=function(){
var _0x488652,_0x17bb98=0x0,_0x45487f=_0x12cda8['timers'];
for(_0x266885=_0x12cda8['now']();
_0x17bb98<_0x45487f['length'];
_0x17bb98++)_0x488652=_0x45487f[_0x17bb98],_0x488652()||_0x45487f[_0x17bb98]!==_0x488652||_0x45487f['splice'](_0x17bb98--,0x1);
_0x45487f['length']||_0x12cda8['fx']['stop'](),_0x266885=void 0x0;

},_0x12cda8['fx']['timer']=function(_0x2337b2){
_0x12cda8['timers']['push'](_0x2337b2),_0x12cda8['fx']['start']();

},_0x12cda8['fx']['interval']=0xd,_0x12cda8['fx']['start']=function(){
_0x66e534||(_0x66e534=!0x0,_0x59389b());

},_0x12cda8['fx']['stop']=function(){
_0x66e534=null;

},_0x12cda8['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x12cda8['fn']['delay']=function(_0x2ba869,_0x7d21bf){
return _0x2ba869=_0x12cda8['fx']?_0x12cda8['fx']['speeds'][_0x2ba869]||_0x2ba869:_0x2ba869,_0x7d21bf=_0x7d21bf||'fx',this['queue'](_0x7d21bf,function(_0x59fd6d,_0x455006){
var _0xa960d=_0x5b8cbd['setTimeout'](_0x59fd6d,_0x2ba869);
_0x455006['stop']=function(){
_0x5b8cbd['clearTimeout'](_0xa960d);

};

});

};
var _0x5e40b9=_0x5cade8['createElement']('input'),_0x43d917=_0x5cade8['createElement']('select')['appendChild'](_0x5cade8['createElement']('option'));
_0x5e40b9['type']='checkbox',_0x1d2177['checkOn']=''!==_0x5e40b9['value'],_0x1d2177['optSelected']=_0x43d917['selected'],_0x5e40b9=_0x5cade8['createElement']('input'),_0x5e40b9['value']='t',_0x5e40b9['type']='radio',_0x1d2177['radioValue']='t'===_0x5e40b9['value'];
var _0x2be42e,_0x477fe5=_0x12cda8['expr']['attrHandle'];
_0x12cda8['fn']['extend']({
'attr':function(_0x18707c,_0x18c01c){
return _0x2dd77e(this,_0x12cda8['attr'],_0x18707c,_0x18c01c,0x1<arguments['length']);

},'removeAttr':function(_0x4a9913){
return this['each'](function(){
_0x12cda8['removeAttr'](this,_0x4a9913);

});

}
}),_0x12cda8['extend']({
'attr':function(_0x4d7db7,_0x523ad5,_0x5ef4f6){
var _0x526917,_0x608f22,_0x2a2305=_0x4d7db7['nodeType'];
if(0x3!==_0x2a2305&&0x8!==_0x2a2305&&0x2!==_0x2a2305)return'undefined'==typeof _0x4d7db7['getAttribute']?_0x12cda8['prop'](_0x4d7db7,_0x523ad5,_0x5ef4f6):(0x1===_0x2a2305&&_0x12cda8['isXMLDoc'](_0x4d7db7)||(_0x608f22=_0x12cda8['attrHooks'][_0x523ad5['toLowerCase']()]||(_0x12cda8['expr']['match']['bool']['test'](_0x523ad5)?_0x2be42e:void 0x0)),void 0x0!==_0x5ef4f6?null===_0x5ef4f6?void _0x12cda8['removeAttr'](_0x4d7db7,_0x523ad5):_0x608f22&&'set'in _0x608f22&&void 0x0!==(_0x526917=_0x608f22['set'](_0x4d7db7,_0x5ef4f6,_0x523ad5))?_0x526917:(_0x4d7db7['setAttribute'](_0x523ad5,_0x5ef4f6+''),_0x5ef4f6):_0x608f22&&'get'in _0x608f22&&null!==(_0x526917=_0x608f22['get'](_0x4d7db7,_0x523ad5))?_0x526917:(_0x526917=_0x12cda8['find']['attr'](_0x4d7db7,_0x523ad5),null==_0x526917?void 0x0:_0x526917));

},'attrHooks':{
'type':{
'set':function(_0x3aedd0,_0x2be6e4){
if(!_0x1d2177['radioValue']&&'radio'===_0x2be6e4&&_0x55d240(_0x3aedd0,'input')){
var _0x530c17=_0x3aedd0['value'];
return _0x3aedd0['setAttribute']('type',_0x2be6e4),_0x530c17&&(_0x3aedd0['value']=_0x530c17),_0x2be6e4;

}
}
}
},'removeAttr':function(_0x323cc5,_0xe6ceff){
var _0x5d9d8c,_0x1ef10f=0x0,_0x167f1c=_0xe6ceff&&_0xe6ceff['match'](_0x53df13);
if(_0x167f1c&&0x1===_0x323cc5['nodeType']){
for(;
_0x5d9d8c=_0x167f1c[_0x1ef10f++];
)_0x323cc5['removeAttribute'](_0x5d9d8c);

}
}
}),_0x2be42e={
'set':function(_0x4a9b25,_0x17426d,_0x4a3c32){
return!0x1===_0x17426d?_0x12cda8['removeAttr'](_0x4a9b25,_0x4a3c32):_0x4a9b25['setAttribute'](_0x4a3c32,_0x4a3c32),_0x4a3c32;

}
},_0x12cda8['each'](_0x12cda8['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x348877,_0x282cd2){
var _0x1cd3d8=_0x477fe5[_0x282cd2]||_0x12cda8['find']['attr'];
_0x477fe5[_0x282cd2]=function(_0x1bf22c,_0x1130e2,_0xbb1d8c){
var _0xd0f07c,_0x56b40f,_0x513a28=_0x1130e2['toLowerCase']();
return _0xbb1d8c||(_0x56b40f=_0x477fe5[_0x513a28],_0x477fe5[_0x513a28]=_0xd0f07c,_0xd0f07c=null!=_0x1cd3d8(_0x1bf22c,_0x1130e2,_0xbb1d8c)?_0x513a28:null,_0x477fe5[_0x513a28]=_0x56b40f),_0xd0f07c;

};

});
var _0x24f4a2=/^(?:input|select|textarea|button)$/i,_0x26412a=/^(?:a|area)$/i;
_0x12cda8['fn']['extend']({
'prop':function(_0x4077ca,_0x3af61f){
return _0x2dd77e(this,_0x12cda8['prop'],_0x4077ca,_0x3af61f,0x1<arguments['length']);

},'removeProp':function(_0x414904){
return this['each'](function(){
delete this[_0x12cda8['propFix'][_0x414904]||_0x414904];

});

}
}),_0x12cda8['extend']({
'prop':function(_0xe9b97d,_0x59a119,_0x46fa55){
var _0xdbfca2,_0xff8186,_0x3702ae=_0xe9b97d['nodeType'];
if(0x3!==_0x3702ae&&0x8!==_0x3702ae&&0x2!==_0x3702ae)return 0x1===_0x3702ae&&_0x12cda8['isXMLDoc'](_0xe9b97d)||(_0x59a119=_0x12cda8['propFix'][_0x59a119]||_0x59a119,_0xff8186=_0x12cda8['propHooks'][_0x59a119]),void 0x0!==_0x46fa55?_0xff8186&&'set'in _0xff8186&&void 0x0!==(_0xdbfca2=_0xff8186['set'](_0xe9b97d,_0x46fa55,_0x59a119))?_0xdbfca2:_0xe9b97d[_0x59a119]=_0x46fa55:_0xff8186&&'get'in _0xff8186&&null!==(_0xdbfca2=_0xff8186['get'](_0xe9b97d,_0x59a119))?_0xdbfca2:_0xe9b97d[_0x59a119];

},'propHooks':{
'tabIndex':{
'get':function(_0x30969a){
var _0x1b49a8=_0x12cda8['find']['attr'](_0x30969a,'tabindex');
return _0x1b49a8?parseInt(_0x1b49a8,0xa):_0x24f4a2['test'](_0x30969a['nodeName'])||_0x26412a['test'](_0x30969a['nodeName'])&&_0x30969a['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x1d2177['optSelected']||(_0x12cda8['propHooks']['selected']={
'get':function(_0x295458){
return _0x295458=_0x295458['parentNode'],(_0x295458&&_0x295458['parentNode']&&_0x295458['parentNode']['selectedIndex'],null);

},'set':function(_0x4c4557){
_0x4c4557=_0x4c4557['parentNode'],_0x4c4557&&(_0x4c4557['selectedIndex'],_0x4c4557['parentNode']&&_0x4c4557['parentNode']['selectedIndex']);

}
}),_0x12cda8['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x12cda8['propFix'][this['toLowerCase']()]=this;

}),_0x12cda8['fn']['extend']({
'addClass':function(_0x2de6f7){
var _0x29d688,_0x18cf01,_0x13ed08,_0x2e44d6,_0x375bbc,_0x1dc159,_0x133ed7=0x0;
if(_0x12cda8['isFunction'](_0x2de6f7))return this['each'](function(_0x14e1ba){
_0x12cda8(this)['addClass'](_0x2de6f7['call'](this,_0x14e1ba,_0x2339b9(this)));

});
if('string'==typeof _0x2de6f7&&_0x2de6f7){
for(_0x29d688=_0x2de6f7['match'](_0x53df13)||[];
_0x18cf01=this[_0x133ed7++];
)if(_0x2e44d6=_0x2339b9(_0x18cf01),_0x13ed08=0x1===_0x18cf01['nodeType']&&'\x20'+_0x3a36f1(_0x2e44d6)+'\x20'){
for(_0x1dc159=0x0;
_0x375bbc=_0x29d688[_0x1dc159++];
)0x0>_0x13ed08['indexOf']('\x20'+_0x375bbc+'\x20')&&(_0x13ed08+=_0x375bbc+'\x20');
_0x13ed08=_0x3a36f1(_0x13ed08),_0x2e44d6!==_0x13ed08&&_0x18cf01['setAttribute']('class',_0x13ed08);

}
}return this;

},'removeClass':function(_0x5a3307){
var _0x5c83dd,_0x2eaa65,_0x1a49fd,_0x35d575,_0x366513,_0x5418a7,_0x35a6a4=0x0;
if(_0x12cda8['isFunction'](_0x5a3307))return this['each'](function(_0xb361ce){
_0x12cda8(this)['removeClass'](_0x5a3307['call'](this,_0xb361ce,_0x2339b9(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x5a3307&&_0x5a3307){
for(_0x5c83dd=_0x5a3307['match'](_0x53df13)||[];
_0x2eaa65=this[_0x35a6a4++];
)if(_0x35d575=_0x2339b9(_0x2eaa65),_0x1a49fd=0x1===_0x2eaa65['nodeType']&&'\x20'+_0x3a36f1(_0x35d575)+'\x20'){
for(_0x5418a7=0x0;
_0x366513=_0x5c83dd[_0x5418a7++];
)for(;
-0x1<_0x1a49fd['indexOf']('\x20'+_0x366513+'\x20');
)_0x1a49fd=_0x1a49fd['replace']('\x20'+_0x366513+'\x20','\x20');
_0x1a49fd=_0x3a36f1(_0x1a49fd),_0x35d575!==_0x1a49fd&&_0x2eaa65['setAttribute']('class',_0x1a49fd);

}
}return this;

},'toggleClass':function(_0x3c9bd1,_0x891abe){
var _0x465739=typeof _0x3c9bd1;
return'boolean'==typeof _0x891abe&&'string'===_0x465739?_0x891abe?this['addClass'](_0x3c9bd1):this['removeClass'](_0x3c9bd1):_0x12cda8['isFunction'](_0x3c9bd1)?this['each'](function(_0x35e9f7){
_0x12cda8(this)['toggleClass'](_0x3c9bd1['call'](this,_0x35e9f7,_0x2339b9(this),_0x891abe),_0x891abe);

}):this['each'](function(){
var _0xe5b8cf,_0x3e1d4e,_0x2ec718,_0x16a83e;
if('string'===_0x465739){
_0x3e1d4e=0x0,_0x2ec718=_0x12cda8(this);
for(_0x16a83e=_0x3c9bd1['match'](_0x53df13)||[];
_0xe5b8cf=_0x16a83e[_0x3e1d4e++];
)_0x2ec718['hasClass'](_0xe5b8cf)?_0x2ec718['removeClass'](_0xe5b8cf):_0x2ec718['addClass'](_0xe5b8cf);

}else void 0x0!==_0x3c9bd1&&'boolean'!==_0x465739||(_0xe5b8cf=_0x2339b9(this),_0xe5b8cf&&_0x66fb34['set'](this,'__className__',_0xe5b8cf),this['setAttribute']&&this['setAttribute']('class',_0xe5b8cf||!0x1===_0x3c9bd1?'':_0x66fb34['get'](this,'__className__')||''));

});

},'hasClass':function(_0x5f140f){
var _0x3f062a,_0x33265a=0x0;
for(_0x5f140f='\x20'+_0x5f140f+'\x20';
_0x3f062a=this[_0x33265a++];
)if(0x1===_0x3f062a['nodeType']&&-0x1<('\x20'+_0x3a36f1(_0x2339b9(_0x3f062a))+'\x20')['indexOf'](_0x5f140f))return!0x0;
return!0x1;

}
});
var _0x44e27b=/\r/g;
_0x12cda8['fn']['extend']({
'val':function(_0x3e6dfa){
var _0x3bfc9e,_0x22eff6,_0x594788,_0x3bdf54=this[0x0];
if(arguments['length'])return _0x594788=_0x12cda8['isFunction'](_0x3e6dfa),this['each'](function(_0x162a30){
var _0x2e1145;
0x1===this['nodeType']&&(_0x2e1145=_0x594788?_0x3e6dfa['call'](this,_0x162a30,_0x12cda8(this)['val']()):_0x3e6dfa,null==_0x2e1145?_0x2e1145='':'number'==typeof _0x2e1145?_0x2e1145+='':Array['isArray'](_0x2e1145)&&(_0x2e1145=_0x12cda8['map'](_0x2e1145,function(_0x5e83bf){
return null==_0x5e83bf?'':_0x5e83bf+'';

})),_0x3bfc9e=_0x12cda8['valHooks'][this['type']]||_0x12cda8['valHooks'][this['nodeName']['toLowerCase']()],_0x3bfc9e&&'set'in _0x3bfc9e&&void 0x0!==_0x3bfc9e['set'](this,_0x2e1145,'value')||(this['value']=_0x2e1145));

});
if(_0x3bdf54)return _0x3bfc9e=_0x12cda8['valHooks'][_0x3bdf54['type']]||_0x12cda8['valHooks'][_0x3bdf54['nodeName']['toLowerCase']()],_0x3bfc9e&&'get'in _0x3bfc9e&&void 0x0!==(_0x22eff6=_0x3bfc9e['get'](_0x3bdf54,'value'))?_0x22eff6:(_0x22eff6=_0x3bdf54['value'],'string'==typeof _0x22eff6?_0x22eff6['replace'](_0x44e27b,''):null==_0x22eff6?'':_0x22eff6);

}
}),_0x12cda8['extend']({
'valHooks':{
'option':{
'get':function(_0x1f9685){
var _0x28905d=_0x12cda8['find']['attr'](_0x1f9685,'value');
return null!=_0x28905d?_0x28905d:_0x3a36f1(_0x12cda8['text'](_0x1f9685));

}
},'select':{
'get':function(_0x2526ae){
var _0x1a156c,_0x3a1e72,_0x23aebe=_0x2526ae['options'],_0xe9aa86=_0x2526ae['selectedIndex'],_0x4a1f9a='select-one'===_0x2526ae['type'],_0x191942=_0x4a1f9a?null:[],_0x566b1c=_0x4a1f9a?_0xe9aa86+0x1:_0x23aebe['length'];
for(_0x3a1e72=0x0>_0xe9aa86?_0x566b1c:_0x4a1f9a?_0xe9aa86:0x0;
_0x3a1e72<_0x566b1c;
_0x3a1e72++)if(_0x1a156c=_0x23aebe[_0x3a1e72],(_0x1a156c['selected']||_0x3a1e72===_0xe9aa86)&&!_0x1a156c['disabled']&&(!_0x1a156c['parentNode']['disabled']||!_0x55d240(_0x1a156c['parentNode'],'optgroup'))){
if(_0x2526ae=_0x12cda8(_0x1a156c)['val'](),_0x4a1f9a)return _0x2526ae;
_0x191942['push'](_0x2526ae);

}return _0x191942;

},'set':function(_0x13b2a9,_0x4a8418){
for(var _0x29d425,_0x264c9e,_0x24a0c4=_0x13b2a9['options'],_0x3b5b68=_0x12cda8['makeArray'](_0x4a8418),_0x331e06=_0x24a0c4['length'];
_0x331e06--;
)_0x264c9e=_0x24a0c4[_0x331e06],(_0x264c9e['selected']=-0x1<_0x12cda8['inArray'](_0x12cda8['valHooks']['option']['get'](_0x264c9e),_0x3b5b68))&&(_0x29d425=!0x0);
return _0x29d425||(_0x13b2a9['selectedIndex']=-0x1),_0x3b5b68;

}
}
}
}),_0x12cda8['each'](['radio','checkbox'],function(){
_0x12cda8['valHooks'][this]={
'set':function(_0x3fb016,_0x763831){
if(Array['isArray'](_0x763831))return _0x3fb016['checked']=-0x1<_0x12cda8['inArray'](_0x12cda8(_0x3fb016)['val'](),_0x763831);

}
},_0x1d2177['checkOn']||(_0x12cda8['valHooks'][this]['get']=function(_0x3d7383){
return null===_0x3d7383['getAttribute']('value')?'on':_0x3d7383['value'];

});

});
var _0x527518=/^(?:focusinfocus|focusoutblur)$/;
_0x12cda8['extend'](_0x12cda8['event'],{
'trigger':function(_0x3a0064,_0x193b76,_0x459a7c,_0x3c8f27){
var _0x15038b,_0xd0d8a1,_0x54df24,_0x2aa07,_0x4e9e46,_0x299968,_0x35e25a,_0x1fca78=[_0x459a7c||_0x5cade8],_0x4043e0=_0x1fcc0e['call'](_0x3a0064,'type')?_0x3a0064['type']:_0x3a0064;
_0x15038b=_0x1fcc0e['call'](_0x3a0064,'namespace')?_0x3a0064['namespace']['split']('.'):[];
if(_0xd0d8a1=_0x54df24=_0x459a7c=_0x459a7c||_0x5cade8,0x3!==_0x459a7c['nodeType']&&0x8!==_0x459a7c['nodeType']&&!_0x527518['test'](_0x4043e0+_0x12cda8['event']['triggered'])&&(-0x1<_0x4043e0['indexOf']('.')&&(_0x15038b=_0x4043e0['split']('.'),_0x4043e0=_0x15038b['shift'](),_0x15038b['sort']()),_0x4e9e46=0x0>_0x4043e0['indexOf'](':')&&'on'+_0x4043e0,_0x3a0064=_0x3a0064[_0x12cda8['expando']]?_0x3a0064:new _0x12cda8['Event'](_0x4043e0,'object'==typeof _0x3a0064&&_0x3a0064),_0x3a0064['isTrigger']=_0x3c8f27?0x2:0x3,_0x3a0064['namespace']=_0x15038b['join']('.'),_0x3a0064['rnamespace']=_0x3a0064['namespace']?RegExp('(^|\x5c.)'+_0x15038b['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x3a0064['result']=void 0x0,_0x3a0064['target']||(_0x3a0064['target']=_0x459a7c),_0x193b76=null==_0x193b76?[_0x3a0064]:_0x12cda8['makeArray'](_0x193b76,[_0x3a0064]),_0x35e25a=_0x12cda8['event']['special'][_0x4043e0]||{

},_0x3c8f27||!_0x35e25a['trigger']||!0x1!==_0x35e25a['trigger']['apply'](_0x459a7c,_0x193b76))){
if(!_0x3c8f27&&!_0x35e25a['noBubble']&&!_0x12cda8['isWindow'](_0x459a7c)){
_0x2aa07=_0x35e25a['delegateType']||_0x4043e0;
for(_0x527518['test'](_0x2aa07+_0x4043e0)||(_0xd0d8a1=_0xd0d8a1['parentNode']);
_0xd0d8a1;
_0xd0d8a1=_0xd0d8a1['parentNode'])_0x1fca78['push'](_0xd0d8a1),_0x54df24=_0xd0d8a1;
_0x54df24===(_0x459a7c['ownerDocument']||_0x5cade8)&&_0x1fca78['push'](_0x54df24['defaultView']||_0x54df24['parentWindow']||_0x5b8cbd);

}for(_0x15038b=0x0;
(_0xd0d8a1=_0x1fca78[_0x15038b++])&&!_0x3a0064['isPropagationStopped']();
)_0x3a0064['type']=0x1<_0x15038b?_0x2aa07:_0x35e25a['bindType']||_0x4043e0,(_0x299968=(_0x66fb34['get'](_0xd0d8a1,'events')||{

})[_0x3a0064['type']]&&_0x66fb34['get'](_0xd0d8a1,'handle'))&&_0x299968['apply'](_0xd0d8a1,_0x193b76),(_0x299968=_0x4e9e46&&_0xd0d8a1[_0x4e9e46])&&_0x299968['apply']&&_0x41de40(_0xd0d8a1)&&(_0x3a0064['result']=_0x299968['apply'](_0xd0d8a1,_0x193b76),!0x1===_0x3a0064['result']&&_0x3a0064['preventDefault']());
return _0x3a0064['type']=_0x4043e0,_0x3c8f27||_0x3a0064['isDefaultPrevented']()||_0x35e25a['_default']&&!0x1!==_0x35e25a['_default']['apply'](_0x1fca78['pop'](),_0x193b76)||!_0x41de40(_0x459a7c)||_0x4e9e46&&_0x12cda8['isFunction'](_0x459a7c[_0x4043e0])&&!_0x12cda8['isWindow'](_0x459a7c)&&(_0x54df24=_0x459a7c[_0x4e9e46],_0x54df24&&(_0x459a7c[_0x4e9e46]=null),_0x12cda8['event']['triggered']=_0x4043e0,_0x459a7c[_0x4043e0](),_0x12cda8['event']['triggered']=void 0x0,_0x54df24&&(_0x459a7c[_0x4e9e46]=_0x54df24)),_0x3a0064['result'];

}
},'simulate':function(_0x195217,_0x2087a1,_0x161b50){
_0x195217=_0x12cda8['extend'](new _0x12cda8['Event'](),_0x161b50,{
'type':_0x195217,'isSimulated':!0x0
}),_0x12cda8['event']['trigger'](_0x195217,null,_0x2087a1);

}
}),_0x12cda8['fn']['extend']({
'trigger':function(_0x3650f9,_0x5172ce){
return this['each'](function(){
_0x12cda8['event']['trigger'](_0x3650f9,_0x5172ce,this);

});

},'triggerHandler':function(_0xaef7b2,_0x4bcf93){
var _0x566343=this[0x0];
if(_0x566343)return _0x12cda8['event']['trigger'](_0xaef7b2,_0x4bcf93,_0x566343,!0x0);

}
}),_0x12cda8['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x187d8e,_0x2bb39d){
_0x12cda8['fn'][_0x2bb39d]=function(_0x217a64,_0x346067){
return 0x0<arguments['length']?this['on'](_0x2bb39d,null,_0x217a64,_0x346067):this['trigger'](_0x2bb39d);

};

}),_0x12cda8['fn']['extend']({
'hover':function(_0x2355f3,_0x4cb31d){
return this['mouseenter'](_0x2355f3)['mouseleave'](_0x4cb31d||_0x2355f3);

}
}),_0x1d2177['focusin']='onfocusin'in _0x5b8cbd,_0x1d2177['focusin']||_0x12cda8['each']({
'focus':'focusin','blur':'focusout'
},function(_0x377070,_0x19a53f){
var _0x1315e2=function(_0x5b037f){
_0x12cda8['event']['simulate'](_0x19a53f,_0x5b037f['target'],_0x12cda8['event']['fix'](_0x5b037f));

};
_0x12cda8['event']['special'][_0x19a53f]={
'setup':function(){
var _0x32bfe7=this['ownerDocument']||this,_0x206775=_0x66fb34['access'](_0x32bfe7,_0x19a53f);
_0x206775||_0x32bfe7['addEventListener'](_0x377070,_0x1315e2,!0x0),_0x66fb34['access'](_0x32bfe7,_0x19a53f,(_0x206775||0x0)+0x1);

},'teardown':function(){
var _0x4442fe=this['ownerDocument']||this,_0x39eddc=_0x66fb34['access'](_0x4442fe,_0x19a53f)-0x1;
_0x39eddc?_0x66fb34['access'](_0x4442fe,_0x19a53f,_0x39eddc):(_0x4442fe['removeEventListener'](_0x377070,_0x1315e2,!0x0),_0x66fb34['remove'](_0x4442fe,_0x19a53f));

}
};

});
var _0x13836d=_0x5b8cbd['location'],_0x64383d=_0x12cda8['now'](),_0x98cc5d=/\?/;
_0x12cda8['parseXML']=function(_0x38c0d4){
var _0x149b1d;
if(!_0x38c0d4||'string'!=typeof _0x38c0d4)return null;
try{
_0x149b1d=new _0x5b8cbd['DOMParser']()['parseFromString'](_0x38c0d4,'text/xml');

}catch(_0x52ba2b){
_0x149b1d=void 0x0;

}return _0x149b1d&&!_0x149b1d['getElementsByTagName']('parsererror')['length']||_0x12cda8['error']('Invalid\x20XML:\x20'+_0x38c0d4),_0x149b1d;

};
var _0x54a51a=/\[\]$/,_0x495b17=/\r?\n/g,_0x554b0a=/^(?:submit|button|image|reset|file)$/i,_0x3397ea=/^(?:input|select|textarea|keygen)/i;
_0x12cda8['param']=function(_0x128fac,_0x5ef444){
var _0x2f7450,_0x3e5053=[],_0x40c3f4=function(_0x5b1d88,_0x169fe7){
var _0xb92294=_0x12cda8['isFunction'](_0x169fe7)?_0x169fe7():_0x169fe7;
_0x3e5053[_0x3e5053['length']]=encodeURIComponent(_0x5b1d88)+'='+encodeURIComponent(null==_0xb92294?'':_0xb92294);

};
if(Array['isArray'](_0x128fac)||_0x128fac['jquery']&&!_0x12cda8['isPlainObject'](_0x128fac))_0x12cda8['each'](_0x128fac,function(){
_0x40c3f4(this['name'],this['value']);

});
else{
for(_0x2f7450 in _0x128fac)_0xe34bf6(_0x2f7450,_0x128fac[_0x2f7450],_0x5ef444,_0x40c3f4);

}return _0x3e5053['join']('&');

},_0x12cda8['fn']['extend']({
'serialize':function(){
return _0x12cda8['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x154c7b=_0x12cda8['prop'](this,'elements');
return _0x154c7b?_0x12cda8['makeArray'](_0x154c7b):this;

})['filter'](function(){
var _0x357ce4=this['type'];
return this['name']&&!_0x12cda8(this)['is'](':disabled')&&_0x3397ea['test'](this['nodeName'])&&!_0x554b0a['test'](_0x357ce4)&&(this['checked']||!_0x8d10c5['test'](_0x357ce4));

})['map'](function(_0x20962d,_0x428e25){
var _0x6e0251=_0x12cda8(this)['val']();
return null==_0x6e0251?null:Array['isArray'](_0x6e0251)?_0x12cda8['map'](_0x6e0251,function(_0x59e5d6){
return{
'name':_0x428e25['name'],'value':_0x59e5d6['replace'](_0x495b17,'\x0d\x0a')
};

}):{
'name':_0x428e25['name'],'value':_0x6e0251['replace'](_0x495b17,'\x0d\x0a')
};

})['get']();

}
});
var _0x15f0f3=/%20/g,_0x4a7697=/#.*$/,_0x99707e=/([?&])_=[^&]*/,_0x3a5bac=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x401412=/^(?:GET|HEAD)$/,_0x69ed87=/^\/\//,_0x18bfe2={

},_0x33d11c={

},_0x4ce21a='*/'['concat']('*'),_0x28bbc4=_0x5cade8['createElement']('a');
_0x28bbc4['href']=_0x13836d['href'],_0x12cda8['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x13836d['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x13836d['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x4ce21a,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x12cda8['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x37bf8b,_0x2391f9){
return _0x2391f9?_0x4acc33(_0x4acc33(_0x37bf8b,_0x12cda8['ajaxSettings']),_0x2391f9):_0x4acc33(_0x12cda8['ajaxSettings'],_0x37bf8b);

},'ajaxPrefilter':_0x302fb0(_0x18bfe2),'ajaxTransport':_0x302fb0(_0x33d11c),'ajax':function(_0x3ed683,_0x1bc0ac){
function _0x3696b8(_0x3547fb,_0x1836e4,_0x25a172,_0x335e3f){
var _0x1378d0,_0x460f47,_0x1b611b,_0x19e237,_0x120d88=_0x1836e4;
if(!_0x58d19c){
_0x58d19c=!0x0,_0x219aac&&_0x5b8cbd['clearTimeout'](_0x219aac),_0xf673f7=void 0x0,_0x56b4d1=_0x335e3f||'',_0x39e3d5['readyState']=0x0<_0x3547fb?0x4:0x0,_0x335e3f=0xc8<=_0x3547fb&&0x12c>_0x3547fb||0x130===_0x3547fb;
if(_0x25a172){
_0x1b611b=_0x45ffa9;
for(var _0x475ae3=_0x39e3d5,_0x92c2be,_0xe73db5,_0x48f899,_0x1db74c,_0x29148e=_0x1b611b['contents'],_0x4c635e=_0x1b611b['dataTypes'];
'*'===_0x4c635e[0x0];
)_0x4c635e['shift'](),void 0x0===_0x92c2be&&(_0x92c2be=_0x1b611b['mimeType']||_0x475ae3['getResponseHeader']('Content-Type'));
if(_0x92c2be){
for(_0xe73db5 in _0x29148e)if(_0x29148e[_0xe73db5]&&_0x29148e[_0xe73db5]['test'](_0x92c2be)){
_0x4c635e['unshift'](_0xe73db5);
break;

}
}if(_0x4c635e[0x0]in _0x25a172)_0x48f899=_0x4c635e[0x0];
else{
for(_0xe73db5 in _0x25a172){
if(!_0x4c635e[0x0]||_0x1b611b['converters'][_0xe73db5+'\x20'+_0x4c635e[0x0]]){
_0x48f899=_0xe73db5;
break;

}_0x1db74c||(_0x1db74c=_0xe73db5);

}_0x48f899=_0x48f899||_0x1db74c;

}_0x1b611b=_0x25a172=_0x48f899?(_0x48f899!==_0x4c635e[0x0]&&_0x4c635e['unshift'](_0x48f899),_0x25a172[_0x48f899]):void 0x0;

}var _0x295b24;
_0x60c861:{
_0x25a172=_0x45ffa9,_0x92c2be=_0x1b611b,_0xe73db5=_0x39e3d5,_0x48f899=_0x335e3f;
var _0x48bb88,_0x370828,_0x17500d;
_0x1b611b={

},_0x475ae3=_0x25a172['dataTypes']['slice']();
if(_0x475ae3[0x1]){
for(_0x48bb88 in _0x25a172['converters'])_0x1b611b[_0x48bb88['toLowerCase']()]=_0x25a172['converters'][_0x48bb88];

}for(_0x1db74c=_0x475ae3['shift']();
_0x1db74c;
)if(_0x25a172['responseFields'][_0x1db74c]&&(_0xe73db5[_0x25a172['responseFields'][_0x1db74c]]=_0x92c2be),!_0x17500d&&_0x48f899&&_0x25a172['dataFilter']&&(_0x92c2be=_0x25a172['dataFilter'](_0x92c2be,_0x25a172['dataType'])),_0x17500d=_0x1db74c,_0x1db74c=_0x475ae3['shift']()){
if('*'===_0x1db74c)_0x1db74c=_0x17500d;
else{
if('*'!==_0x17500d&&_0x17500d!==_0x1db74c){
if(_0x48bb88=_0x1b611b[_0x17500d+'\x20'+_0x1db74c]||_0x1b611b['*\x20'+_0x1db74c],!_0x48bb88){
for(_0x295b24 in _0x1b611b)if(_0x370828=_0x295b24['split']('\x20'),_0x370828[0x1]===_0x1db74c&&(_0x48bb88=_0x1b611b[_0x17500d+'\x20'+_0x370828[0x0]]||_0x1b611b['*\x20'+_0x370828[0x0]])){
!0x0===_0x48bb88?_0x48bb88=_0x1b611b[_0x295b24]:!0x0!==_0x1b611b[_0x295b24]&&(_0x1db74c=_0x370828[0x0],_0x475ae3['unshift'](_0x370828[0x1]));
break;

}
}if(!0x0!==_0x48bb88){
if(_0x48bb88&&_0x25a172['throws'])_0x92c2be=_0x48bb88(_0x92c2be);
else try{
_0x92c2be=_0x48bb88(_0x92c2be);

}catch(_0x2f293d){
_0x295b24={
'state':'parsererror','error':_0x48bb88?_0x2f293d:'No\x20conversion\x20from\x20'+_0x17500d+'\x20to\x20'+_0x1db74c
};
break _0x60c861;

}
}
}
}
}_0x295b24={
'state':'success','data':_0x92c2be
};

}_0x1b611b=_0x295b24,_0x335e3f?(_0x45ffa9['ifModified']&&(_0x19e237=_0x39e3d5['getResponseHeader']('Last-Modified'),_0x19e237&&(_0x12cda8['lastModified'][_0x125ab3]=_0x19e237),_0x19e237=_0x39e3d5['getResponseHeader']('etag'),_0x19e237&&(_0x12cda8['etag'][_0x125ab3]=_0x19e237)),0xcc===_0x3547fb||'HEAD'===_0x45ffa9['type']?_0x120d88='nocontent':0x130===_0x3547fb?_0x120d88='notmodified':(_0x120d88=_0x1b611b['state'],_0x1378d0=_0x1b611b['data'],_0x460f47=_0x1b611b['error'],_0x335e3f=!_0x460f47)):(_0x460f47=_0x120d88,!_0x3547fb&&_0x120d88||(_0x120d88='error',0x0>_0x3547fb&&(_0x3547fb=0x0))),_0x39e3d5['status']=_0x3547fb,_0x39e3d5['statusText']=(_0x1836e4||_0x120d88)+'',_0x335e3f?_0x3fc661['resolveWith'](_0x2d58d7,[_0x1378d0,_0x120d88,_0x39e3d5]):_0x3fc661['rejectWith'](_0x2d58d7,[_0x39e3d5,_0x120d88,_0x460f47]),_0x39e3d5['statusCode'](_0x1d4212),_0x1d4212=void 0x0,_0x3884fe&&_0x4411d5['trigger'](_0x335e3f?'ajaxSuccess':'ajaxError',[_0x39e3d5,_0x45ffa9,_0x335e3f?_0x1378d0:_0x460f47]),_0x294ea9['fireWith'](_0x2d58d7,[_0x39e3d5,_0x120d88]),_0x3884fe&&(_0x4411d5['trigger']('ajaxComplete',[_0x39e3d5,_0x45ffa9]),--_0x12cda8['active']||_0x12cda8['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x3ed683&&(_0x1bc0ac=_0x3ed683,_0x3ed683=void 0x0),_0x1bc0ac=_0x1bc0ac||{

};
var _0xf673f7,_0x125ab3,_0x56b4d1,_0x22f246,_0x219aac,_0x355418,_0x58d19c,_0x3884fe,_0x326e20,_0x3f02a7,_0x45ffa9=_0x12cda8['ajaxSetup']({

},_0x1bc0ac),_0x2d58d7=_0x45ffa9['context']||_0x45ffa9,_0x4411d5=_0x45ffa9['context']&&(_0x2d58d7['nodeType']||_0x2d58d7['jquery'])?_0x12cda8(_0x2d58d7):_0x12cda8['event'],_0x3fc661=_0x12cda8['Deferred'](),_0x294ea9=_0x12cda8['Callbacks']('once\x20memory'),_0x1d4212=_0x45ffa9['statusCode']||{

},_0xa27b6e={

},_0x19a894={

},_0x4a9743='canceled',_0x39e3d5={
'readyState':0x0,'getResponseHeader':function(_0x445766){
var _0x38d1aa;
if(_0x58d19c){
if(!_0x22f246){
for(_0x22f246={

};
_0x38d1aa=_0x3a5bac['exec'](_0x56b4d1);
)_0x22f246[_0x38d1aa[0x1]['toLowerCase']()]=_0x38d1aa[0x2];

}_0x38d1aa=_0x22f246[_0x445766['toLowerCase']()];

}return null==_0x38d1aa?null:_0x38d1aa;

},'getAllResponseHeaders':function(){
return _0x58d19c?_0x56b4d1:null;

},'setRequestHeader':function(_0x207dc9,_0x1c5e2c){
return null==_0x58d19c&&(_0x207dc9=_0x19a894[_0x207dc9['toLowerCase']()]=_0x19a894[_0x207dc9['toLowerCase']()]||_0x207dc9,_0xa27b6e[_0x207dc9]=_0x1c5e2c),this;

},'overrideMimeType':function(_0x2d52ea){
return null==_0x58d19c&&(_0x45ffa9['mimeType']=_0x2d52ea),this;

},'statusCode':function(_0x40be2d){
var _0x3752f5;
if(_0x40be2d){
if(_0x58d19c)_0x39e3d5['always'](_0x40be2d[_0x39e3d5['status']]);
else{
for(_0x3752f5 in _0x40be2d)_0x1d4212[_0x3752f5]=[_0x1d4212[_0x3752f5],_0x40be2d[_0x3752f5]];

}
}return this;

},'abort':function(_0x4b01ae){
return _0x4b01ae=_0x4b01ae||_0x4a9743,(_0xf673f7&&_0xf673f7['abort'](_0x4b01ae),_0x3696b8(0x0,_0x4b01ae),this);

}
};
if(_0x3fc661['promise'](_0x39e3d5),_0x45ffa9['url']=((_0x3ed683||_0x45ffa9['url']||_0x13836d['href'])+'')['replace'](_0x69ed87,_0x13836d['protocol']+'//'),_0x45ffa9['type']=_0x1bc0ac['method']||_0x1bc0ac['type']||_0x45ffa9['method']||_0x45ffa9['type'],_0x45ffa9['dataTypes']=(_0x45ffa9['dataType']||'*')['toLowerCase']()['match'](_0x53df13)||[''],null==_0x45ffa9['crossDomain']){
_0x355418=_0x5cade8['createElement']('a');
try{
_0x355418['href']=_0x45ffa9['url'],_0x355418['href']=_0x355418['href'],_0x45ffa9['crossDomain']=_0x28bbc4['protocol']+'//'+_0x28bbc4['host']!=_0x355418['protocol']+'//'+_0x355418['host'];

}catch(_0x51de82){
_0x45ffa9['crossDomain']=!0x0;

}
}if(_0x45ffa9['data']&&_0x45ffa9['processData']&&'string'!=typeof _0x45ffa9['data']&&(_0x45ffa9['data']=_0x12cda8['param'](_0x45ffa9['data'],_0x45ffa9['traditional'])),_0x2bdbba(_0x18bfe2,_0x45ffa9,_0x1bc0ac,_0x39e3d5),_0x58d19c)return _0x39e3d5;
(_0x3884fe=_0x12cda8['event']&&_0x45ffa9['global'])&&0x0===_0x12cda8['active']++&&_0x12cda8['event']['trigger']('ajaxStart'),_0x45ffa9['type']=_0x45ffa9['type']['toUpperCase'](),_0x45ffa9['hasContent']=!_0x401412['test'](_0x45ffa9['type']),_0x125ab3=_0x45ffa9['url']['replace'](_0x4a7697,''),_0x45ffa9['hasContent']?_0x45ffa9['data']&&_0x45ffa9['processData']&&0x0===(_0x45ffa9['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x45ffa9['data']=_0x45ffa9['data']['replace'](_0x15f0f3,'+')):(_0x3f02a7=_0x45ffa9['url']['slice'](_0x125ab3['length']),_0x45ffa9['data']&&(_0x125ab3+=(_0x98cc5d['test'](_0x125ab3)?'&':'?')+_0x45ffa9['data'],delete _0x45ffa9['data']),!0x1===_0x45ffa9['cache']&&(_0x125ab3=_0x125ab3['replace'](_0x99707e,'$1'),_0x3f02a7=(_0x98cc5d['test'](_0x125ab3)?'&':'?')+'_='+_0x64383d++ +_0x3f02a7),_0x45ffa9['url']=_0x125ab3+_0x3f02a7),_0x45ffa9['ifModified']&&(_0x12cda8['lastModified'][_0x125ab3]&&_0x39e3d5['setRequestHeader']('If-Modified-Since',_0x12cda8['lastModified'][_0x125ab3]),_0x12cda8['etag'][_0x125ab3]&&_0x39e3d5['setRequestHeader']('If-None-Match',_0x12cda8['etag'][_0x125ab3])),(_0x45ffa9['data']&&_0x45ffa9['hasContent']&&!0x1!==_0x45ffa9['contentType']||_0x1bc0ac['contentType'])&&_0x39e3d5['setRequestHeader']('Content-Type',_0x45ffa9['contentType']),_0x39e3d5['setRequestHeader']('Accept',_0x45ffa9['dataTypes'][0x0]&&_0x45ffa9['accepts'][_0x45ffa9['dataTypes'][0x0]]?_0x45ffa9['accepts'][_0x45ffa9['dataTypes'][0x0]]+('*'!==_0x45ffa9['dataTypes'][0x0]?',\x20'+_0x4ce21a+';
\x20q=0.01':''):_0x45ffa9['accepts']['*']);
for(_0x326e20 in _0x45ffa9['headers'])_0x39e3d5['setRequestHeader'](_0x326e20,_0x45ffa9['headers'][_0x326e20]);
if(_0x45ffa9['beforeSend']&&(!0x1===_0x45ffa9['beforeSend']['call'](_0x2d58d7,_0x39e3d5,_0x45ffa9)||_0x58d19c))return _0x39e3d5['abort']();
if(_0x4a9743='abort',_0x294ea9['add'](_0x45ffa9['complete']),_0x39e3d5['done'](_0x45ffa9['success']),_0x39e3d5['fail'](_0x45ffa9['error']),_0xf673f7=_0x2bdbba(_0x33d11c,_0x45ffa9,_0x1bc0ac,_0x39e3d5)){
if(_0x39e3d5['readyState']=0x1,_0x3884fe&&_0x4411d5['trigger']('ajaxSend',[_0x39e3d5,_0x45ffa9]),_0x58d19c)return _0x39e3d5;
_0x45ffa9['async']&&0x0<_0x45ffa9['timeout']&&(_0x219aac=_0x5b8cbd['setTimeout'](function(){
_0x39e3d5['abort']('timeout');

},_0x45ffa9['timeout']));
try{
_0x58d19c=!0x1,_0xf673f7['send'](_0xa27b6e,_0x3696b8);

}catch(_0x5bfdef){
if(_0x58d19c)throw _0x5bfdef;
_0x3696b8(-0x1,_0x5bfdef);

}
}else _0x3696b8(-0x1,'No\x20Transport');
return _0x39e3d5;

},'getJSON':function(_0x4098cb,_0x1d2319,_0x2aa79b){
return _0x12cda8['get'](_0x4098cb,_0x1d2319,_0x2aa79b,'json');

},'getScript':function(_0x188466,_0x2b56d3){
return _0x12cda8['get'](_0x188466,void 0x0,_0x2b56d3,'script');

}
}),_0x12cda8['each'](['get','post'],function(_0x3d7d74,_0x115768){
_0x12cda8[_0x115768]=function(_0x14535b,_0x2b1711,_0x391ece,_0xe2abd2){
return _0x12cda8['isFunction'](_0x2b1711)&&(_0xe2abd2=_0xe2abd2||_0x391ece,_0x391ece=_0x2b1711,_0x2b1711=void 0x0),_0x12cda8['ajax'](_0x12cda8['extend']({
'url':_0x14535b,'type':_0x115768,'dataType':_0xe2abd2,'data':_0x2b1711,'success':_0x391ece
},_0x12cda8['isPlainObject'](_0x14535b)&&_0x14535b));

};

}),_0x12cda8['_evalUrl']=function(_0x83ff63){
return _0x12cda8['ajax']({
'url':_0x83ff63,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x12cda8['fn']['extend']({
'wrapAll':function(_0x269120){
var _0x46951d;
return this[0x0]&&(_0x12cda8['isFunction'](_0x269120)&&(_0x269120=_0x269120['call'](this[0x0])),_0x46951d=_0x12cda8(_0x269120,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x46951d['insertBefore'](this[0x0]),_0x46951d['map'](function(){
for(var _0x9abbbb=this;
_0x9abbbb['firstElementChild'];
)_0x9abbbb=_0x9abbbb['firstElementChild'];
return _0x9abbbb;

})['append'](this)),this;

},'wrapInner':function(_0x2bdc6e){
return _0x12cda8['isFunction'](_0x2bdc6e)?this['each'](function(_0xd1f981){
_0x12cda8(this)['wrapInner'](_0x2bdc6e['call'](this,_0xd1f981));

}):this['each'](function(){
var _0x9437f2=_0x12cda8(this),_0x119cf9=_0x9437f2['contents']();
_0x119cf9['length']?_0x119cf9['wrapAll'](_0x2bdc6e):_0x9437f2['append'](_0x2bdc6e);

});

},'wrap':function(_0x1d1df0){
var _0x564b4d=_0x12cda8['isFunction'](_0x1d1df0);
return this['each'](function(_0x270398){
_0x12cda8(this)['wrapAll'](_0x564b4d?_0x1d1df0['call'](this,_0x270398):_0x1d1df0);

});

},'unwrap':function(_0x5bd9f8){
return this['parent'](_0x5bd9f8)['not']('body')['each'](function(){
_0x12cda8(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x12cda8['expr']['pseudos']['hidden']=function(_0x300c0e){
return!_0x12cda8['expr']['pseudos']['visible'](_0x300c0e);

},_0x12cda8['expr']['pseudos']['visible']=function(_0xfd6d5f){
return!(!_0xfd6d5f['offsetWidth']&&!_0xfd6d5f['offsetHeight']&&!_0xfd6d5f['getClientRects']()['length']);

},_0x12cda8['ajaxSettings']['xhr']=function(){
try{
return new _0x5b8cbd['XMLHttpRequest']();

}catch(_0x281a12){

}
};
var _0x1a37cb={
'0':0xc8,0x4c7:0xcc
},_0x41acf3=_0x12cda8['ajaxSettings']['xhr']();
_0x1d2177['cors']=!!_0x41acf3&&'withCredentials'in _0x41acf3,_0x1d2177['ajax']=_0x41acf3=!!_0x41acf3,_0x12cda8['ajaxTransport'](function(_0xfa82d0){
var _0x285ba2,_0x5525b7;
if(_0x1d2177['cors']||_0x41acf3&&!_0xfa82d0['crossDomain'])return{
'send':function(_0x2a7e59,_0x35a36e){
var _0x5eef61,_0x5be9c1=_0xfa82d0['xhr']();
if(_0x5be9c1['open'](_0xfa82d0['type'],_0xfa82d0['url'],_0xfa82d0['async'],_0xfa82d0['username'],_0xfa82d0['password']),_0xfa82d0['xhrFields']){
for(_0x5eef61 in _0xfa82d0['xhrFields'])_0x5be9c1[_0x5eef61]=_0xfa82d0['xhrFields'][_0x5eef61];

}_0xfa82d0['mimeType']&&_0x5be9c1['overrideMimeType']&&_0x5be9c1['overrideMimeType'](_0xfa82d0['mimeType']),_0xfa82d0['crossDomain']||_0x2a7e59['X-Requested-With']||(_0x2a7e59['X-Requested-With']='XMLHttpRequest');
for(_0x5eef61 in _0x2a7e59)_0x5be9c1['setRequestHeader'](_0x5eef61,_0x2a7e59[_0x5eef61]);
_0x285ba2=function(_0x281dfd){
return function(){
_0x285ba2&&(_0x285ba2=_0x5525b7=_0x5be9c1['onload']=_0x5be9c1['onerror']=_0x5be9c1['onabort']=_0x5be9c1['onreadystatechange']=null,'abort'===_0x281dfd?_0x5be9c1['abort']():'error'===_0x281dfd?'number'!=typeof _0x5be9c1['status']?_0x35a36e(0x0,'error'):_0x35a36e(_0x5be9c1['status'],_0x5be9c1['statusText']):_0x35a36e(_0x1a37cb[_0x5be9c1['status']]||_0x5be9c1['status'],_0x5be9c1['statusText'],'text'!==(_0x5be9c1['responseType']||'text')||'string'!=typeof _0x5be9c1['responseText']?{
'binary':_0x5be9c1['response']
}:{
'text':_0x5be9c1['responseText']
},_0x5be9c1['getAllResponseHeaders']()));

};

},_0x5be9c1['onload']=_0x285ba2(),_0x5525b7=_0x5be9c1['onerror']=_0x285ba2('error'),void 0x0!==_0x5be9c1['onabort']?_0x5be9c1['onabort']=_0x5525b7:_0x5be9c1['onreadystatechange']=function(){
0x4===_0x5be9c1['readyState']&&_0x5b8cbd['setTimeout'](function(){
_0x285ba2&&_0x5525b7();

});

},_0x285ba2=_0x285ba2('abort');
try{
_0x5be9c1['send'](_0xfa82d0['hasContent']&&_0xfa82d0['data']||null);

}catch(_0x2f8586){
if(_0x285ba2)throw _0x2f8586;

}
},'abort':function(){
_0x285ba2&&_0x285ba2();

}
};

}),_0x12cda8['ajaxPrefilter'](function(_0x1a2d28){
_0x1a2d28['crossDomain']&&(_0x1a2d28['contents']['script']=!0x1);

}),_0x12cda8['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x308abb){
return _0x12cda8['globalEval'](_0x308abb),_0x308abb;

}
}
}),_0x12cda8['ajaxPrefilter']('script',function(_0x274fa9){
void 0x0===_0x274fa9['cache']&&(_0x274fa9['cache']=!0x1),_0x274fa9['crossDomain']&&(_0x274fa9['type']='GET');

}),_0x12cda8['ajaxTransport']('script',function(_0x5010cd){
if(_0x5010cd['crossDomain']){
var _0x3c1eec,_0x263ff3;
return{
'send':function(_0x2327cd,_0x25aca5){
_0x3c1eec=_0x12cda8('<script>')['prop']({
'charset':_0x5010cd['scriptCharset'],'src':_0x5010cd['url']
})['on']('load\x20error',_0x263ff3=function(_0x481943){
_0x3c1eec['remove'](),_0x263ff3=null,_0x481943&&_0x25aca5('error'===_0x481943['type']?0x194:0xc8,_0x481943['type']);

}),_0x5cade8['head']['appendChild'](_0x3c1eec[0x0]);

},'abort':function(){
_0x263ff3&&_0x263ff3();

}
};

}
});
var _0x44187b=[],_0x4d2f4a=/(=)\?(?=&|$)|\?\?/;
_0x12cda8['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x18291f=_0x44187b['pop']()||_0x12cda8['expando']+'_'+_0x64383d++;
return this[_0x18291f]=!0x0,_0x18291f;

}
}),_0x12cda8['ajaxPrefilter']('json\x20jsonp',function(_0x4f510b,_0x2edc3c,_0x763f31){
var _0x579475,_0x1a84b6,_0x469e7b,_0x58ddb4=!0x1!==_0x4f510b['jsonp']&&(_0x4d2f4a['test'](_0x4f510b['url'])?'url':'string'==typeof _0x4f510b['data']&&0x0===(_0x4f510b['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x4d2f4a['test'](_0x4f510b['data'])&&'data');
if(_0x58ddb4||'jsonp'===_0x4f510b['dataTypes'][0x0])return _0x579475=_0x4f510b['jsonpCallback']=_0x12cda8['isFunction'](_0x4f510b['jsonpCallback'])?_0x4f510b['jsonpCallback']():_0x4f510b['jsonpCallback'],_0x58ddb4?_0x4f510b[_0x58ddb4]=_0x4f510b[_0x58ddb4]['replace'](_0x4d2f4a,'$1'+_0x579475):!0x1!==_0x4f510b['jsonp']&&(_0x4f510b['url']+=(_0x98cc5d['test'](_0x4f510b['url'])?'&':'?')+_0x4f510b['jsonp']+'='+_0x579475),_0x4f510b['converters']['script\x20json']=function(){
return _0x469e7b||_0x12cda8['error'](_0x579475+'\x20was\x20not\x20called'),_0x469e7b[0x0];

},_0x4f510b['dataTypes'][0x0]='json',_0x1a84b6=_0x5b8cbd[_0x579475],_0x5b8cbd[_0x579475]=function(){
_0x469e7b=arguments;

},_0x763f31['always'](function(){
void 0x0===_0x1a84b6?_0x12cda8(_0x5b8cbd)['removeProp'](_0x579475):_0x5b8cbd[_0x579475]=_0x1a84b6,_0x4f510b[_0x579475]&&(_0x4f510b['jsonpCallback']=_0x2edc3c['jsonpCallback'],_0x44187b['push'](_0x579475)),_0x469e7b&&_0x12cda8['isFunction'](_0x1a84b6)&&_0x1a84b6(_0x469e7b[0x0]),_0x469e7b=_0x1a84b6=void 0x0;

}),'script';

});
var _0x32be24=_0x1d2177,_0x5d4f8f,_0x47e5da=_0x5cade8['implementation']['createHTMLDocument']('')['body'];
_0x5d4f8f=(_0x47e5da['innerHTML']='<form></form><form></form>',0x2===_0x47e5da['childNodes']['length']),_0x32be24['createHTMLDocument']=_0x5d4f8f,_0x12cda8['parseHTML']=function(_0x28e317,_0x1905ac,_0x2d2ba2){
if('string'!=typeof _0x28e317)return[];
'boolean'==typeof _0x1905ac&&(_0x2d2ba2=_0x1905ac,_0x1905ac=!0x1);
var _0x2be5c4,_0xc22f2e,_0x582a1e;
return _0x1905ac||(_0x1d2177['createHTMLDocument']?(_0x1905ac=_0x5cade8['implementation']['createHTMLDocument'](''),_0x2be5c4=_0x1905ac['createElement']('base'),_0x2be5c4['href']=_0x5cade8['location']['href'],_0x1905ac['head']['appendChild'](_0x2be5c4)):_0x1905ac=_0x5cade8),_0xc22f2e=_0x14ac82['exec'](_0x28e317),_0x582a1e=!_0x2d2ba2&&[],_0xc22f2e?[_0x1905ac['createElement'](_0xc22f2e[0x1])]:(_0xc22f2e=_0x5956b6([_0x28e317],_0x1905ac,_0x582a1e),_0x582a1e&&_0x582a1e['length']&&_0x12cda8(_0x582a1e)['remove'](),_0x12cda8['merge']([],_0xc22f2e['childNodes']));

},_0x12cda8['fn']['load']=function(_0x2a9842,_0x41a7e9,_0x7a050c){
var _0x57de0e,_0x965597,_0x206b78,_0x310423=this,_0x3fb797=_0x2a9842['indexOf']('\x20');
return-0x1<_0x3fb797&&(_0x57de0e=_0x3a36f1(_0x2a9842['slice'](_0x3fb797)),_0x2a9842=_0x2a9842['slice'](0x0,_0x3fb797)),_0x12cda8['isFunction'](_0x41a7e9)?(_0x7a050c=_0x41a7e9,_0x41a7e9=void 0x0):_0x41a7e9&&'object'==typeof _0x41a7e9&&(_0x965597='POST'),0x0<_0x310423['length']&&_0x12cda8['ajax']({
'url':_0x2a9842,'type':_0x965597||'GET','dataType':'html','data':_0x41a7e9
})['done'](function(_0x40c9ae){
_0x206b78=arguments,_0x310423['html'](_0x57de0e?_0x12cda8('<div>')['append'](_0x12cda8['parseHTML'](_0x40c9ae))['find'](_0x57de0e):_0x40c9ae);

})['always'](_0x7a050c&&function(_0x2de1c5,_0x348108){
_0x310423['each'](function(){
_0x7a050c['apply'](this,_0x206b78||[_0x2de1c5['responseText'],_0x348108,_0x2de1c5]);

});

}),this;

},_0x12cda8['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x1b9c54,_0x1bd707){
_0x12cda8['fn'][_0x1bd707]=function(_0x4351cf){
return this['on'](_0x1bd707,_0x4351cf);

};

}),_0x12cda8['expr']['pseudos']['animated']=function(_0x5bffd8){
return _0x12cda8['grep'](_0x12cda8['timers'],function(_0x426e8b){
return _0x5bffd8===_0x426e8b['elem'];

})['length'];

},_0x12cda8['offset']={
'setOffset':function(_0x121745,_0x409f43,_0xddc8d4){
var _0x49ddd6,_0x42a8a0,_0x3ba4e1,_0xd71975,_0x3c766c,_0x14fe5f,_0x2ccea5=_0x12cda8['css'](_0x121745,'position'),_0xe4654e=_0x12cda8(_0x121745),_0xa6c46a={

};
'static'===_0x2ccea5&&(_0x121745['style']['position']='relative'),_0x3c766c=_0xe4654e['offset'](),_0x3ba4e1=_0x12cda8['css'](_0x121745,'top'),_0x14fe5f=_0x12cda8['css'](_0x121745,'left'),('absolute'===_0x2ccea5||'fixed'===_0x2ccea5)&&-0x1<(_0x3ba4e1+_0x14fe5f)['indexOf']('auto')?(_0x49ddd6=_0xe4654e['position'](),_0xd71975=_0x49ddd6['top'],_0x42a8a0=_0x49ddd6['left']):(_0xd71975=parseFloat(_0x3ba4e1)||0x0,_0x42a8a0=parseFloat(_0x14fe5f)||0x0),_0x12cda8['isFunction'](_0x409f43)&&(_0x409f43=_0x409f43['call'](_0x121745,_0xddc8d4,_0x12cda8['extend']({

},_0x3c766c))),null!=_0x409f43['top']&&(_0xa6c46a['top']=_0x409f43['top']-_0x3c766c['top']+_0xd71975),null!=_0x409f43['left']&&(_0xa6c46a['left']=_0x409f43['left']-_0x3c766c['left']+_0x42a8a0),'using'in _0x409f43?_0x409f43['using']['call'](_0x121745,_0xa6c46a):_0xe4654e['css'](_0xa6c46a);

}
},_0x12cda8['fn']['extend']({
'offset':function(_0x20edf1){
if(arguments['length'])return void 0x0===_0x20edf1?this:this['each'](function(_0x3cbd72){
_0x12cda8['offset']['setOffset'](this,_0x20edf1,_0x3cbd72);

});
var _0x2213ba,_0x14f8c5,_0x4d8b10,_0x4a448f,_0x439f0a=this[0x0];
if(_0x439f0a)return _0x439f0a['getClientRects']()['length']?(_0x4d8b10=_0x439f0a['getBoundingClientRect'](),_0x2213ba=_0x439f0a['ownerDocument'],_0x14f8c5=_0x2213ba['documentElement'],_0x4a448f=_0x2213ba['defaultView'],{
'top':_0x4d8b10['top']+_0x4a448f['pageYOffset']-_0x14f8c5['clientTop'],'left':_0x4d8b10['left']+_0x4a448f['pageXOffset']-_0x14f8c5['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x492d9a,_0x558546,_0x3d7217=this[0x0],_0x97777={
'top':0x0,'left':0x0
};
return'fixed'===_0x12cda8['css'](_0x3d7217,'position')?_0x558546=_0x3d7217['getBoundingClientRect']():(_0x492d9a=this['offsetParent'](),_0x558546=this['offset'](),_0x55d240(_0x492d9a[0x0],'html')||(_0x97777=_0x492d9a['offset']()),_0x97777={
'top':_0x97777['top']+_0x12cda8['css'](_0x492d9a[0x0],'borderTopWidth',!0x0),'left':_0x97777['left']+_0x12cda8['css'](_0x492d9a[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x558546['top']-_0x97777['top']-_0x12cda8['css'](_0x3d7217,'marginTop',!0x0),'left':_0x558546['left']-_0x97777['left']-_0x12cda8['css'](_0x3d7217,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x17a848=this['offsetParent'];
_0x17a848&&'static'===_0x12cda8['css'](_0x17a848,'position');
)_0x17a848=_0x17a848['offsetParent'];
return _0x17a848||_0x3b8624;

});

}
}),_0x12cda8['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0xb9f696,_0x96dc09){
var _0x16a05b='pageYOffset'===_0x96dc09;
_0x12cda8['fn'][_0xb9f696]=function(_0x1b2591){
return _0x2dd77e(this,function(_0x572f60,_0x157023,_0x539bd1){
var _0x39d399;
return _0x12cda8['isWindow'](_0x572f60)?_0x39d399=_0x572f60:0x9===_0x572f60['nodeType']&&(_0x39d399=_0x572f60['defaultView']),void 0x0===_0x539bd1?_0x39d399?_0x39d399[_0x96dc09]:_0x572f60[_0x157023]:void(_0x39d399?_0x39d399['scrollTo'](_0x16a05b?_0x39d399['pageXOffset']:_0x539bd1,_0x16a05b?_0x539bd1:_0x39d399['pageYOffset']):_0x572f60[_0x157023]=_0x539bd1);

},_0xb9f696,_0x1b2591,arguments['length']);

};

}),_0x12cda8['each'](['top','left'],function(_0x5e57bc,_0x212acc){
_0x12cda8['cssHooks'][_0x212acc]=_0x944b5c(_0x1d2177['pixelPosition'],function(_0x35c5c8,_0x4fce79){
if(_0x4fce79)return _0x4fce79=_0x252d9e(_0x35c5c8,_0x212acc),_0x1db93d['test'](_0x4fce79)?_0x12cda8(_0x35c5c8)['position']()[_0x212acc]+'px':_0x4fce79;

});

}),_0x12cda8['each']({
'Height':'height','Width':'width'
},function(_0x157ebd,_0x80df50){
_0x12cda8['each']({
'padding':'inner'+_0x157ebd,'content':_0x80df50,'':'outer'+_0x157ebd
},function(_0x1078bf,_0x10ac87){
_0x12cda8['fn'][_0x10ac87]=function(_0x3a115a,_0x2dd22f){
var _0x6e144b=arguments['length']&&(_0x1078bf||'boolean'!=typeof _0x3a115a),_0x54bcbe=_0x1078bf||(!0x0===_0x3a115a||!0x0===_0x2dd22f?'margin':'border');
return _0x2dd77e(this,function(_0x3c374d,_0x475864,_0x4e128d){
var _0x1c52e7;
return _0x12cda8['isWindow'](_0x3c374d)?0x0===_0x10ac87['indexOf']('outer')?_0x3c374d['inner'+_0x157ebd]:_0x3c374d['document']['documentElement']['client'+_0x157ebd]:0x9===_0x3c374d['nodeType']?(_0x1c52e7=_0x3c374d['documentElement'],Math['max'](_0x3c374d['body']['scroll'+_0x157ebd],_0x1c52e7['scroll'+_0x157ebd],_0x3c374d['body']['offset'+_0x157ebd],_0x1c52e7['offset'+_0x157ebd],_0x1c52e7['client'+_0x157ebd])):void 0x0===_0x4e128d?_0x12cda8['css'](_0x3c374d,_0x475864,_0x54bcbe):_0x12cda8['style'](_0x3c374d,_0x475864,_0x4e128d,_0x54bcbe);

},_0x80df50,_0x6e144b?_0x3a115a:void 0x0,_0x6e144b);

};

});

}),_0x12cda8['fn']['extend']({
'bind':function(_0x5baee8,_0x1ad03b,_0x195367){
return this['on'](_0x5baee8,null,_0x1ad03b,_0x195367);

},'unbind':function(_0x2c6c44,_0x3a5e9f){
return this['off'](_0x2c6c44,null,_0x3a5e9f);

},'delegate':function(_0x1da1df,_0x4f074e,_0x53d304,_0xa32ea){
return this['on'](_0x4f074e,_0x1da1df,_0x53d304,_0xa32ea);

},'undelegate':function(_0xb694ba,_0x390dfe,_0x11659c){
return 0x1===arguments['length']?this['off'](_0xb694ba,'**'):this['off'](_0x390dfe,_0xb694ba||'**',_0x11659c);

}
}),_0x12cda8['holdReady']=function(_0x31c3e0){
_0x31c3e0?_0x12cda8['readyWait']++:_0x12cda8['ready'](!0x0);

},_0x12cda8['isArray']=Array['isArray'],_0x12cda8['parseJSON']=JSON['parse'],_0x12cda8['nodeName']=_0x55d240,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x12cda8;

});
var _0x34a33b=_0x5b8cbd['jQuery'],_0x5014ea=_0x5b8cbd['$'];
return _0x12cda8['noConflict']=function(_0x3f46a6){
return _0x5b8cbd['$']===_0x12cda8&&(_0x5b8cbd['$']=_0x5014ea),_0x3f46a6&&_0x5b8cbd['jQuery']===_0x12cda8&&(_0x5b8cbd['jQuery']=_0x34a33b),_0x12cda8;

},_0x23ba2f||(_0x5b8cbd['jQuery']=_0x5b8cbd['$']=_0x12cda8),_0x12cda8;

});
function getInternetExplorerVersion(){
var _0x3c3889=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x3c3889=parseFloat(RegExp['$1'])),_0x3c3889;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0xcf0bac){
for(var _0x29a2ae=window['location']['search']['substring'](0x1)['split']('&'),_0x1ddff1=0x0;
_0x1ddff1<_0x29a2ae['length'];
_0x1ddff1++){
var _0x19076f=_0x29a2ae[_0x1ddff1]['match'](/([^=]+?)=(.+)/);
if(_0x19076f&&decodeURIComponent(_0x19076f[0x1])==_0xcf0bac)return decodeURIComponent(_0x19076f[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x48ed20,_0x58de84){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x58de84||null,this['settings']={

};
for(var _0x25198c in this['defaults'])this['settings'][_0x25198c]=this['defaults'][_0x25198c];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x48ed20)){
for(var _0x2f560a in _0x48ed20)this['settings'][_0x2f560a]=_0x48ed20[_0x2f560a];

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
var _0x1e402d=this,_0x419545=this['settings'],_0x581fd3={

},_0x31e916;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x581fd3=jukebox['Manager']['features']);
if(!0x0===_0x581fd3['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x33af2e=function(_0x12f1b7){
_0x1e402d['__addToManager'](_0x12f1b7);

};
this['context']['addEventListener']('canplaythrough',_0x33af2e,!0x0),window['setTimeout'](function(){
_0x1e402d['context']['removeEventListener']('canplaythrough',_0x33af2e,!0x0),_0x33af2e('timeout');

},_0x419545['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x31e916 in this['HTML5API'])this[_0x31e916]=this['HTML5API'][_0x31e916];
0x1<_0x581fd3['channels']?!0x0===_0x419545['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x419545['spritemap'][_0x419545['autoplay']]&&this['play'](_0x419545['autoplay']):0x1===_0x581fd3['channels']&&void 0x0!==_0x419545['spritemap'][_0x419545['autoplay']]&&(this['backgroundMusic']=_0x419545['spritemap'][_0x419545['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x419545['autoplay'])),0x1==_0x581fd3['channels']&&!0x0!==_0x419545['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x1e402d['isPlaying']&&(_0x1e402d['pause'](),_0x1e402d['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x1e402d['__wasAutoPaused']&&(_0x1e402d['resume'](),delete _0x1e402d['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x581fd3['flashaudio']){
for(_0x31e916 in this['FLASHAPI'])this[_0x31e916]=this['FLASHAPI'][_0x31e916];
_0x581fd3=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x419545['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x581fd3),!0x0===_0x419545['autoplay']?this['play'](0x0):_0x419545['spritemap'][_0x419545['autoplay']]&&this['play'](_0x419545['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x3ab1cf){
var _0x565cf6,_0xa53db5=this['settings']['flashMediaElement'],_0x2dabab,_0x2a4ac7={
'flashvars':_0x3ab1cf['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x565cf6=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x565cf6);
var _0x47454a=document['createElement']('object');
_0x47454a['id']='jukebox-flashstream-'+this['id'],_0x47454a['setAttribute']('type','application/x-shockwave-flash'),_0x47454a['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x47454a['setAttribute']('width','0'),_0x47454a['setAttribute']('height','0'),_0x2a4ac7['movie']=_0xa53db5+'?x='+(Date['now']?Date['now']():+new Date()),_0x2a4ac7['flashvars']=_0x3ab1cf['join']('&amp;
');
for(_0x2dabab in _0x2a4ac7)_0x3ab1cf=document['createElement']('param'),_0x3ab1cf['setAttribute']('name',_0x2dabab),_0x3ab1cf['setAttribute']('value',_0x2a4ac7[_0x2dabab]),_0x47454a['appendChild'](_0x3ab1cf);
_0x565cf6['outerHTML']=_0x47454a['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x565cf6=document['createElement']('embed'),_0x565cf6['id']='jukebox-flashstream-'+this['id'],_0x565cf6['setAttribute']('type','application/x-shockwave-flash'),_0x565cf6['setAttribute']('width','100'),_0x565cf6['setAttribute']('height','100'),_0x2a4ac7['play']=!0x1,_0x2a4ac7['loop']=!0x1,_0x2a4ac7['src']=_0xa53db5+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x2dabab in _0x2a4ac7)_0x565cf6['setAttribute'](_0x2dabab,_0x2a4ac7[_0x2dabab]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x565cf6),this['context']=_0x565cf6;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x1d101c=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x1d101c,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x1d101c-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x4f0780,_0x4e8928){
if(null!==this['isPlaying']&&!0x0!==_0x4e8928)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x4f0780,this['id']);
else{
var _0x31b45f=this['settings']['spritemap'],_0x57b2dc;
if(void 0x0!==_0x31b45f[_0x4f0780])_0x57b2dc=_0x31b45f[_0x4f0780]['start'];
else{
if('number'===typeof _0x4f0780){
_0x57b2dc=_0x4f0780;
for(var _0x324eec in _0x31b45f)if(_0x57b2dc>=_0x31b45f[_0x324eec]['start']&&_0x57b2dc<=_0x31b45f[_0x324eec]['end']){
_0x4f0780=_0x324eec;
break;

}
}
}void 0x0!==_0x57b2dc&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x31b45f[_0x4f0780])&&(this['isPlaying']=this['settings']['spritemap'][_0x4f0780],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x57b2dc));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x371be8){
_0x371be8='number'===typeof _0x371be8?_0x371be8:this['__lastPosition'];
if(null!==_0x371be8)return this['play'](_0x371be8),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x2cc5c1){
return this['context']['volume']=_0x2cc5c1,0.0001>Math['abs'](this['context']['volume']-_0x2cc5c1)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x2e345d){
try{
return this['context']['currentTime']=_0x2e345d,!0x0;

}catch(_0x160eaa){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x2cb73e){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x2cb73e),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x2dbaee){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x2dbaee):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x965d74){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x4df7be in this['defaults'])this['settings'][_0x4df7be]=this['defaults'][_0x4df7be];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x965d74)){
for(var _0x324c8e in _0x965d74)this['settings'][_0x324c8e]=_0x965d74[_0x324c8e];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x4ada55=window['Audio']&&new Audio();
if(_0x4ada55&&_0x4ada55['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x57021c=[{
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
}],_0x411409,_0x1d0c19,_0x4e9828=0x0,_0x2354b6=_0x57021c['length'];
_0x4e9828<_0x2354b6;
_0x4e9828++)if(_0x1d0c19=_0x57021c[_0x4e9828]['e'],_0x57021c[_0x4e9828]['m']['length']&&'object'===typeof _0x57021c[_0x4e9828]['m']){
for(var _0x32be4a=0x0,_0x481dd8=_0x57021c[_0x4e9828]['m']['length'];
_0x32be4a<_0x481dd8;
_0x32be4a++)if(_0x411409=_0x57021c[_0x4e9828]['m'][_0x32be4a],''!==_0x4ada55['canPlayType'](_0x411409)){
this['codecs'][_0x1d0c19]=_0x411409;
break;

}else this['codecs'][_0x1d0c19]||(this['codecs'][_0x1d0c19]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x4ada55['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x4ada55['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x2bca7a){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x95e7b7){
return this['__players']&&void 0x0!==this['__players'][_0x95e7b7]?this['__players'][_0x95e7b7]:null;

},'__getClone':function(_0x5edd98,_0x42f5c4){
for(var _0x5bb030 in this['__clones']){
var _0x214b51=this['__clones'][_0x5bb030];
if(null===_0x214b51['isPlaying']&&_0x214b51['origin']===_0x5edd98)return _0x214b51;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x42f5c4)){
_0x5bb030={

};
for(var _0xb09a3a in _0x42f5c4)_0x5bb030[_0xb09a3a]=_0x42f5c4[_0xb09a3a];
return _0x5bb030['autoplay']=!0x1,_0xb09a3a=new jukebox['Player'](_0x5bb030,_0x5edd98),_0xb09a3a['isClone']=!0x0,_0xb09a3a['wasReady']=!0x1,this['__clones'][_0xb09a3a['id']]=_0xb09a3a;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x3accb1=this['__queue'][0x0],_0x4ba9b4=this['__getPlayerById'](_0x3accb1['origin']);
if(null!==_0x4ba9b4){
var _0x36bc8f=this['__getClone'](_0x3accb1['origin'],_0x4ba9b4['settings']);
null!==_0x36bc8f&&(!0x0===this['features']['volume']&&(_0x4ba9b4=this['__players'][_0x3accb1['origin']])&&_0x36bc8f['setVolume'](_0x4ba9b4['getVolume']()),this['add'](_0x36bc8f),_0x36bc8f['play'](_0x3accb1['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x36bc8f in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x3accb1=this['__queue'][0x0],_0x4ba9b4=this['__getPlayerById'](_0x3accb1['origin']),null!==_0x4ba9b4&&_0x4ba9b4['play'](_0x3accb1['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x3accb1=this['__players'][_0x36bc8f],_0x4ba9b4=_0x3accb1['getCurrentTime']()||0x0,_0x3accb1['isPlaying']&&!0x1===_0x3accb1['wasReady']?_0x3accb1['wasReady']=_0x3accb1['setCurrentTime'](_0x3accb1['isPlaying']['start']):_0x3accb1['isPlaying']&&!0x0===_0x3accb1['wasReady']?_0x4ba9b4>_0x3accb1['isPlaying']['end']&&(!0x0===_0x3accb1['isPlaying']['loop']?_0x3accb1['play'](_0x3accb1['isPlaying']['start'],!0x0):_0x3accb1['stop']()):_0x3accb1['isClone']&&null===_0x3accb1['isPlaying']?this['remove'](_0x3accb1):void 0x0!==_0x3accb1['backgroundMusic']&&null===_0x3accb1['isPlaying']&&_0x4ba9b4>_0x3accb1['backgroundMusic']['end']&&_0x3accb1['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x21d665){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x21d665)&&(_0x21d665=[_0x21d665]);
for(var _0x1060de=0x0,_0x808d12=_0x21d665['length'];
_0x1060de<_0x808d12;
_0x1060de++){
var _0x4f4d0a=_0x21d665[_0x1060de],_0x1fe196=_0x4f4d0a['match'](/\.([^\.]*)$/)[0x1];
if(_0x1fe196&&this['codecs'][_0x1fe196])return _0x4f4d0a;

}return null;

},'add':function(_0x5c4c70){
return _0x5c4c70 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x5c4c70['id']]?(this['__playersLength']++,this['__players'][_0x5c4c70['id']]=_0x5c4c70,!0x0):!0x1;

},'remove':function(_0x1130a1){
return _0x1130a1 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x1130a1['id']]?(this['__playersLength']--,delete this['__players'][_0x1130a1['id']],!0x0):!0x1;

},'addToQueue':function(_0x5cd831,_0x4a0f0e){
return('string'===typeof _0x5cd831||'number'===typeof _0x5cd831)&&void 0x0!==this['__players'][_0x4a0f0e]?(this['__queue']['push']({
'pointer':_0x5cd831,'origin':_0x4a0f0e
}),!0x0):!0x1;

}
},(function(){
var _0x516977=function(){
this['init']();

};
_0x516977['prototype']={
'init':function(){
var _0x1a812d=this||_0x179b3a;
return _0x1a812d['_counter']=0x3e8,_0x1a812d['_html5AudioPool']=[],_0x1a812d['html5PoolSize']=0xa,_0x1a812d['_codecs']={

},_0x1a812d['_howls']=[],_0x1a812d['_muted']=!0x1,_0x1a812d['_volume']=0x1,_0x1a812d['_canPlayEvent']='canplaythrough',_0x1a812d['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x1a812d['masterGain']=null,_0x1a812d['noAudio']=!0x1,_0x1a812d['usingWebAudio']=!0x0,_0x1a812d['autoSuspend']=!0x1,_0x1a812d['ctx']=null,_0x1a812d['autoUnlock']=!0x0,_0x1a812d['_setup'](),_0x1a812d;

},'volume':function(_0x56421d){
var _0x5e9ea0=this||_0x179b3a;
_0x56421d=parseFloat(_0x56421d),_0x5e9ea0['ctx']||_0x5638c5();
if('undefined'!==typeof _0x56421d&&0x0<=_0x56421d&&0x1>=_0x56421d){
_0x5e9ea0['_volume']=_0x56421d;
if(_0x5e9ea0['_muted'])return _0x5e9ea0;
_0x5e9ea0['usingWebAudio']&&_0x5e9ea0['masterGain']['gain']['setValueAtTime'](_0x56421d,_0x179b3a['ctx']['currentTime']);
for(var _0x304ed8=0x0;
_0x304ed8<_0x5e9ea0['_howls']['length'];
_0x304ed8++)if(!_0x5e9ea0['_howls'][_0x304ed8]['_webAudio'])for(var _0x30a677=_0x5e9ea0['_howls'][_0x304ed8]['_getSoundIds'](),_0x26d654=0x0;
_0x26d654<_0x30a677['length'];
_0x26d654++){
var _0xd2ea77=_0x5e9ea0['_howls'][_0x304ed8]['_soundById'](_0x30a677[_0x26d654]);
_0xd2ea77&&_0xd2ea77['_node']&&(_0xd2ea77['_node']['volume']=_0xd2ea77['_volume']*_0x56421d);

}return _0x5e9ea0;

}return _0x5e9ea0['_volume'];

},'mute':function(_0x4ad533){
var _0x3bf75f=this||_0x179b3a;
_0x3bf75f['ctx']||_0x5638c5(),_0x3bf75f['_muted']=_0x4ad533,_0x3bf75f['usingWebAudio']&&_0x3bf75f['masterGain']['gain']['setValueAtTime'](_0x4ad533?0x0:_0x3bf75f['_volume'],_0x179b3a['ctx']['currentTime']);
for(var _0x5b9b6c=0x0;
_0x5b9b6c<_0x3bf75f['_howls']['length'];
_0x5b9b6c++)if(!_0x3bf75f['_howls'][_0x5b9b6c]['_webAudio'])for(var _0x4355bf=_0x3bf75f['_howls'][_0x5b9b6c]['_getSoundIds'](),_0x2248f3=0x0;
_0x2248f3<_0x4355bf['length'];
_0x2248f3++){
var _0x364ecb=_0x3bf75f['_howls'][_0x5b9b6c]['_soundById'](_0x4355bf[_0x2248f3]);
_0x364ecb&&_0x364ecb['_node']&&(_0x364ecb['_node']['muted']=_0x4ad533?!0x0:_0x364ecb['_muted']);

}return _0x3bf75f;

},'stop':function(){
for(var _0x44680a=this||_0x179b3a,_0x245223=0x0;
_0x245223<_0x44680a['_howls']['length'];
_0x245223++)_0x44680a['_howls'][_0x245223]['stop']();
return _0x44680a;

},'unload':function(){
for(var _0x3f9e33=this||_0x179b3a,_0x5bba85=_0x3f9e33['_howls']['length']-0x1;
0x0<=_0x5bba85;
_0x5bba85--)_0x3f9e33['_howls'][_0x5bba85]['unload']();
return _0x3f9e33['usingWebAudio']&&_0x3f9e33['ctx']&&'undefined'!==typeof _0x3f9e33['ctx']['close']&&(_0x3f9e33['ctx']['close'](),_0x3f9e33['ctx']=null,_0x5638c5()),_0x3f9e33;

},'codecs':function(_0x4f417c){
return(this||_0x179b3a)['_codecs'][_0x4f417c['replace'](/^x-/,'')];

},'_setup':function(){
var _0x2261bc=this||_0x179b3a;
_0x2261bc['state']=_0x2261bc['ctx']?_0x2261bc['ctx']['state']||'suspended':'suspended',_0x2261bc['_autoSuspend']();
if(!_0x2261bc['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x59129c=new Audio();
'undefined'===typeof _0x59129c['oncanplaythrough']&&(_0x2261bc['_canPlayEvent']='canplay');

}catch(_0xfe383d){
_0x2261bc['noAudio']=!0x0;

}else _0x2261bc['noAudio']=!0x0;

}try{
_0x59129c=new Audio(),_0x59129c['muted']&&(_0x2261bc['noAudio']=!0x0);

}catch(_0x10f943){

}return _0x2261bc['noAudio']||_0x2261bc['_setupCodecs'](),_0x2261bc;

},'_setupCodecs':function(){
var _0x2a9c32=this||_0x179b3a,_0x1cbf58=null;
try{
_0x1cbf58='undefined'!==typeof Audio?new Audio():null;

}catch(_0x527aa0){
return _0x2a9c32;

}if(!_0x1cbf58||'function'!==typeof _0x1cbf58['canPlayType'])return _0x2a9c32;
var _0x3b2ba0=_0x1cbf58['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x202020=_0x2a9c32['_navigator']&&_0x2a9c32['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x202020=_0x202020&&0x21>parseInt(_0x202020[0x0]['split']('/')[0x1],0xa);
return _0x2a9c32['_codecs']={
'mp3':!(_0x202020||!_0x3b2ba0&&!_0x1cbf58['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x3b2ba0,'opus':!!_0x1cbf58['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x1cbf58['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x1cbf58['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x1cbf58['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x1cbf58['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x1cbf58['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x1cbf58['canPlayType']('audio/x-m4a;
')||_0x1cbf58['canPlayType']('audio/m4a;
')||_0x1cbf58['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x1cbf58['canPlayType']('audio/x-m4b;
')||_0x1cbf58['canPlayType']('audio/m4b;
')||_0x1cbf58['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x1cbf58['canPlayType']('audio/x-mp4;
')||_0x1cbf58['canPlayType']('audio/mp4;
')||_0x1cbf58['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x1cbf58['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x1cbf58['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x1cbf58['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x1cbf58['canPlayType']('audio/x-flac;
')||_0x1cbf58['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x2a9c32;

},'_unlockAudio':function(){
var _0x33f211=this||_0x179b3a;
if(!_0x33f211['_audioUnlocked']&&_0x33f211['ctx']){
_0x33f211['_audioUnlocked']=!0x1,_0x33f211['autoUnlock']=!0x1,!_0x33f211['_mobileUnloaded']&&0xac44!==_0x33f211['ctx']['sampleRate']&&(_0x33f211['_mobileUnloaded']=!0x0,_0x33f211['unload']()),_0x33f211['_scratchBuffer']=_0x33f211['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x52d7eb=function(){
for(;
_0x33f211['_html5AudioPool']['length']<_0x33f211['html5PoolSize'];
)try{
var _0x47be5a=new Audio();
_0x47be5a['_unlocked']=!0x0,_0x33f211['_releaseHtml5Audio'](_0x47be5a);

}catch(_0x55c365){
_0x33f211['noAudio']=!0x0;
break;

}for(_0x47be5a=0x0;
_0x47be5a<_0x33f211['_howls']['length'];
_0x47be5a++)if(!_0x33f211['_howls'][_0x47be5a]['_webAudio'])for(var _0x306001=_0x33f211['_howls'][_0x47be5a]['_getSoundIds'](),_0x13817a=0x0;
_0x13817a<_0x306001['length'];
_0x13817a++){
var _0x3ff625=_0x33f211['_howls'][_0x47be5a]['_soundById'](_0x306001[_0x13817a]);
_0x3ff625&&_0x3ff625['_node']&&!_0x3ff625['_node']['_unlocked']&&(_0x3ff625['_node']['_unlocked']=!0x0,_0x3ff625['_node']['load']());

}_0x33f211['_autoResume']();
var _0xe9ad9b=_0x33f211['ctx']['createBufferSource']();
_0xe9ad9b['buffer']=_0x33f211['_scratchBuffer'],_0xe9ad9b['connect'](_0x33f211['ctx']['destination']),'undefined'===typeof _0xe9ad9b['start']?_0xe9ad9b['noteOn'](0x0):_0xe9ad9b['start'](0x0),'function'===typeof _0x33f211['ctx']['resume']&&_0x33f211['ctx']['resume'](),_0xe9ad9b['onended']=function(){
_0xe9ad9b['disconnect'](0x0),_0x33f211['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x52d7eb,!0x0),document['removeEventListener']('touchend',_0x52d7eb,!0x0),document['removeEventListener']('click',_0x52d7eb,!0x0);
for(var _0x150c89=0x0;
_0x150c89<_0x33f211['_howls']['length'];
_0x150c89++)_0x33f211['_howls'][_0x150c89]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x52d7eb,!0x0),document['addEventListener']('touchend',_0x52d7eb,!0x0),document['addEventListener']('click',_0x52d7eb,!0x0),_0x33f211;

}
},'_obtainHtml5Audio':function(){
var _0x182e0f=this||_0x179b3a;
if(_0x182e0f['_html5AudioPool']['length'])return _0x182e0f['_html5AudioPool']['pop']();
return(_0x182e0f=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x182e0f instanceof Promise||'function'===typeof _0x182e0f['then'])&&_0x182e0f['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x1119fc){
var _0x3f06a1=this||_0x179b3a;
return _0x1119fc['_unlocked']&&_0x3f06a1['_html5AudioPool']['push'](_0x1119fc),_0x3f06a1;

},'_autoSuspend':function(){
var _0x34af72=this;
if(_0x34af72['autoSuspend']&&_0x34af72['ctx']&&'undefined'!==typeof _0x34af72['ctx']['suspend']&&_0x179b3a['usingWebAudio']){
for(var _0xd97bd3=0x0;
_0xd97bd3<_0x34af72['_howls']['length'];
_0xd97bd3++)if(_0x34af72['_howls'][_0xd97bd3]['_webAudio']){
for(var _0x1fabc2=0x0;
_0x1fabc2<_0x34af72['_howls'][_0xd97bd3]['_sounds']['length'];
_0x1fabc2++)if(!_0x34af72['_howls'][_0xd97bd3]['_sounds'][_0x1fabc2]['_paused'])return _0x34af72;

}return _0x34af72['_suspendTimer']&&clearTimeout(_0x34af72['_suspendTimer']),_0x34af72['_suspendTimer']=setTimeout(function(){
if(_0x34af72['autoSuspend']){
_0x34af72['_suspendTimer']=null,_0x34af72['state']='suspending';
var _0x375921=function(){
_0x34af72['state']='suspended',_0x34af72['_resumeAfterSuspend']&&(delete _0x34af72['_resumeAfterSuspend'],_0x34af72['_autoResume']());

};
_0x34af72['ctx']['suspend']()['then'](_0x375921,_0x375921);

}
},0x7530),_0x34af72;

}
},'_autoResume':function(){
var _0x1baff0=this;
if(_0x1baff0['ctx']&&'undefined'!==typeof _0x1baff0['ctx']['resume']&&_0x179b3a['usingWebAudio'])return'running'===_0x1baff0['state']&&'interrupted'!==_0x1baff0['ctx']['state']&&_0x1baff0['_suspendTimer']?(clearTimeout(_0x1baff0['_suspendTimer']),_0x1baff0['_suspendTimer']=null):'suspended'===_0x1baff0['state']||'running'===_0x1baff0['state']&&'interrupted'===_0x1baff0['ctx']['state']?(_0x1baff0['ctx']['resume']()['then'](function(){
_0x1baff0['state']='running';
for(var _0x4810e3=0x0;
_0x4810e3<_0x1baff0['_howls']['length'];
_0x4810e3++)_0x1baff0['_howls'][_0x4810e3]['_emit']('resume');

}),_0x1baff0['_suspendTimer']&&(clearTimeout(_0x1baff0['_suspendTimer']),_0x1baff0['_suspendTimer']=null)):'suspending'===_0x1baff0['state']&&(_0x1baff0['_resumeAfterSuspend']=!0x0),_0x1baff0;

}
};
var _0x179b3a=new _0x516977(),_0x3e33b0=function(_0x58f212){
!_0x58f212['src']||0x0===_0x58f212['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x58f212);

};
_0x3e33b0['prototype']={
'init':function(_0x14522e){
var _0x5cf405=this;
return _0x179b3a['ctx']||_0x5638c5(),_0x5cf405['_autoplay']=_0x14522e['autoplay']||!0x1,_0x5cf405['_format']='string'!==typeof _0x14522e['format']?_0x14522e['format']:[_0x14522e['format']],_0x5cf405['_html5']=_0x14522e['html5']||!0x1,_0x5cf405['_muted']=_0x14522e['mute']||!0x1,_0x5cf405['_loop']=_0x14522e['loop']||!0x1,_0x5cf405['_pool']=_0x14522e['pool']||0x5,_0x5cf405['_preload']='boolean'===typeof _0x14522e['preload']||'metadata'===_0x14522e['preload']?_0x14522e['preload']:!0x0,_0x5cf405['_rate']=_0x14522e['rate']||0x1,_0x5cf405['_sprite']=_0x14522e['sprite']||{

},_0x5cf405['_src']='string'!==typeof _0x14522e['src']?_0x14522e['src']:[_0x14522e['src']],_0x5cf405['_volume']=void 0x0!==_0x14522e['volume']?_0x14522e['volume']:0x1,_0x5cf405['_xhr']={
'method':_0x14522e['xhr']&&_0x14522e['xhr']['method']?_0x14522e['xhr']['method']:'GET','headers':_0x14522e['xhr']&&_0x14522e['xhr']['headers']?_0x14522e['xhr']['headers']:null,'withCredentials':_0x14522e['xhr']&&_0x14522e['xhr']['withCredentials']?_0x14522e['xhr']['withCredentials']:!0x1
},_0x5cf405['_duration']=0x0,_0x5cf405['_state']='unloaded',_0x5cf405['_sounds']=[],_0x5cf405['_endTimers']={

},_0x5cf405['_queue']=[],_0x5cf405['_playLock']=!0x1,_0x5cf405['_onend']=_0x14522e['onend']?[{
'fn':_0x14522e['onend']
}]:[],_0x5cf405['_onfade']=_0x14522e['onfade']?[{
'fn':_0x14522e['onfade']
}]:[],_0x5cf405['_onload']=_0x14522e['onload']?[{
'fn':_0x14522e['onload']
}]:[],_0x5cf405['_onloaderror']=_0x14522e['onloaderror']?[{
'fn':_0x14522e['onloaderror']
}]:[],_0x5cf405['_onplayerror']=_0x14522e['onplayerror']?[{
'fn':_0x14522e['onplayerror']
}]:[],_0x5cf405['_onpause']=_0x14522e['onpause']?[{
'fn':_0x14522e['onpause']
}]:[],_0x5cf405['_onplay']=_0x14522e['onplay']?[{
'fn':_0x14522e['onplay']
}]:[],_0x5cf405['_onstop']=_0x14522e['onstop']?[{
'fn':_0x14522e['onstop']
}]:[],_0x5cf405['_onmute']=_0x14522e['onmute']?[{
'fn':_0x14522e['onmute']
}]:[],_0x5cf405['_onvolume']=_0x14522e['onvolume']?[{
'fn':_0x14522e['onvolume']
}]:[],_0x5cf405['_onrate']=_0x14522e['onrate']?[{
'fn':_0x14522e['onrate']
}]:[],_0x5cf405['_onseek']=_0x14522e['onseek']?[{
'fn':_0x14522e['onseek']
}]:[],_0x5cf405['_onunlock']=_0x14522e['onunlock']?[{
'fn':_0x14522e['onunlock']
}]:[],_0x5cf405['_onresume']=[],_0x5cf405['_webAudio']=_0x179b3a['usingWebAudio']&&!_0x5cf405['_html5'],'undefined'!==typeof _0x179b3a['ctx']&&_0x179b3a['ctx']&&_0x179b3a['autoUnlock']&&_0x179b3a['_unlockAudio'](),_0x179b3a['_howls']['push'](_0x5cf405),_0x5cf405['_autoplay']&&_0x5cf405['_queue']['push']({
'event':'play','action':function(){
_0x5cf405['play']();

}
}),_0x5cf405['_preload']&&'none'!==_0x5cf405['_preload']&&_0x5cf405['load'](),_0x5cf405;

},'load':function(){
var _0x1b78de=null;
if(_0x179b3a['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x2d4991=0x0;
_0x2d4991<this['_src']['length'];
_0x2d4991++){
var _0x4be338,_0x3a68e1;
if(this['_format']&&this['_format'][_0x2d4991])_0x4be338=this['_format'][_0x2d4991];
else{
_0x3a68e1=this['_src'][_0x2d4991];
if('string'!==typeof _0x3a68e1){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x4be338=/^data:audio\/([^;
,]+);
/i['exec'](_0x3a68e1))||(_0x4be338=/\.([^.]+)$/['exec'](_0x3a68e1['split']('?',0x1)[0x0])),_0x4be338&&(_0x4be338=_0x4be338[0x1]['toLowerCase']());

}_0x4be338||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x4be338&&_0x179b3a['codecs'](_0x4be338)){
_0x1b78de=this['_src'][_0x2d4991];
break;

}
}if(_0x1b78de){
this['_src']=_0x1b78de,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x1b78de['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x290765(this);
if(this['_webAudio']){
var _0x13862f=this,_0x387ab1=_0x13862f['_src'];
if(_0x546c16[_0x387ab1])_0x13862f['_duration']=_0x546c16[_0x387ab1]['duration'],_0x5e172b(_0x13862f);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x387ab1)){
_0x1b78de=atob(_0x387ab1['split'](',')[0x1]),_0x2d4991=new Uint8Array(_0x1b78de['length']);
for(_0x4be338=0x0;
_0x4be338<_0x1b78de['length'];
++_0x4be338)_0x2d4991[_0x4be338]=_0x1b78de['charCodeAt'](_0x4be338);
_0x4d2503(_0x2d4991['buffer'],_0x13862f);

}else{
var _0x33d2ef=new XMLHttpRequest();
_0x33d2ef['open'](_0x13862f['_xhr']['method'],_0x387ab1,!0x0),_0x33d2ef['withCredentials']=_0x13862f['_xhr']['withCredentials'],_0x33d2ef['responseType']='arraybuffer',_0x13862f['_xhr']['headers']&&Object['keys'](_0x13862f['_xhr']['headers'])['forEach'](function(_0x1133fc){
_0x33d2ef['setRequestHeader'](_0x1133fc,_0x13862f['_xhr']['headers'][_0x1133fc]);

}),_0x33d2ef['onload']=function(){
var _0x41838b=(_0x33d2ef['status']+'')[0x0];
'0'!==_0x41838b&&'2'!==_0x41838b&&'3'!==_0x41838b?_0x13862f['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x33d2ef['status']+'.'):_0x4d2503(_0x33d2ef['response'],_0x13862f);

},_0x33d2ef['onerror']=function(){
_0x13862f['_webAudio']&&(_0x13862f['_html5']=!0x0,_0x13862f['_webAudio']=!0x1,_0x13862f['_sounds']=[],delete _0x546c16[_0x387ab1],_0x13862f['load']());

};
try{
_0x33d2ef['send']();

}catch(_0xb18550){
_0x33d2ef['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x45cbb2,_0x43cbd9){
var _0x254df5=this,_0x4cfc49=null;
if('number'===typeof _0x45cbb2)_0x4cfc49=_0x45cbb2,_0x45cbb2=null;
else{
if('string'===typeof _0x45cbb2&&'loaded'===_0x254df5['_state']&&!_0x254df5['_sprite'][_0x45cbb2])return null;
if('undefined'===typeof _0x45cbb2&&(_0x45cbb2='__default',!_0x254df5['_playLock'])){
for(var _0x59e34d=0x0,_0x1bd78d=0x0;
_0x1bd78d<_0x254df5['_sounds']['length'];
_0x1bd78d++)_0x254df5['_sounds'][_0x1bd78d]['_paused']&&!_0x254df5['_sounds'][_0x1bd78d]['_ended']&&(_0x59e34d++,_0x4cfc49=_0x254df5['_sounds'][_0x1bd78d]['_id']);
0x1===_0x59e34d?_0x45cbb2=null:_0x4cfc49=null;

}
}var _0x51baf4=_0x4cfc49?_0x254df5['_soundById'](_0x4cfc49):_0x254df5['_inactiveSound']();
if(!_0x51baf4)return null;
_0x4cfc49&&!_0x45cbb2&&(_0x45cbb2=_0x51baf4['_sprite']||'__default');
if('loaded'!==_0x254df5['_state']){
_0x51baf4['_sprite']=_0x45cbb2,_0x51baf4['_ended']=!0x1;
var _0x3648be=_0x51baf4['_id'];
return _0x254df5['_queue']['push']({
'event':'play','action':function(){
_0x254df5['play'](_0x3648be);

}
}),_0x3648be;

}if(_0x4cfc49&&!_0x51baf4['_paused'])return _0x43cbd9||_0x254df5['_loadQueue']('play'),_0x51baf4['_id'];
_0x254df5['_webAudio']&&_0x179b3a['_autoResume']();
var _0x49d81=Math['max'](0x0,0x0<_0x51baf4['_seek']?_0x51baf4['_seek']:_0x254df5['_sprite'][_0x45cbb2][0x0]/0x3e8),_0x5b4a9b=Math['max'](0x0,(_0x254df5['_sprite'][_0x45cbb2][0x0]+_0x254df5['_sprite'][_0x45cbb2][0x1])/0x3e8-_0x49d81),_0x6b6d3b=0x3e8*_0x5b4a9b/Math['abs'](_0x51baf4['_rate']),_0x3145e8=_0x254df5['_sprite'][_0x45cbb2][0x0]/0x3e8,_0x5d39e4=(_0x254df5['_sprite'][_0x45cbb2][0x0]+_0x254df5['_sprite'][_0x45cbb2][0x1])/0x3e8;
_0x51baf4['_sprite']=_0x45cbb2,_0x51baf4['_ended']=!0x1;
var _0x1fee8a=function(){
_0x51baf4['_paused']=!0x1,_0x51baf4['_seek']=_0x49d81,_0x51baf4['_start']=_0x3145e8,_0x51baf4['_stop']=_0x5d39e4,_0x51baf4['_loop']=!(!_0x51baf4['_loop']&&!_0x254df5['_sprite'][_0x45cbb2][0x2]);

};
if(_0x49d81>=_0x5d39e4)_0x254df5['_ended'](_0x51baf4);
else{
var _0x32b0fb=_0x51baf4['_node'];
if(_0x254df5['_webAudio'])_0x4cfc49=function(){
_0x254df5['_playLock']=!0x1,_0x1fee8a(),_0x254df5['_refreshBuffer'](_0x51baf4),_0x32b0fb['gain']['setValueAtTime'](_0x51baf4['_muted']||_0x254df5['_muted']?0x0:_0x51baf4['_volume'],_0x179b3a['ctx']['currentTime']),_0x51baf4['_playStart']=_0x179b3a['ctx']['currentTime'],'undefined'===typeof _0x32b0fb['bufferSource']['start']?_0x51baf4['_loop']?_0x32b0fb['bufferSource']['noteGrainOn'](0x0,_0x49d81,0x15180):_0x32b0fb['bufferSource']['noteGrainOn'](0x0,_0x49d81,_0x5b4a9b):_0x51baf4['_loop']?_0x32b0fb['bufferSource']['start'](0x0,_0x49d81,0x15180):_0x32b0fb['bufferSource']['start'](0x0,_0x49d81,_0x5b4a9b),Infinity!==_0x6b6d3b&&(_0x254df5['_endTimers'][_0x51baf4['_id']]=setTimeout(_0x254df5['_ended']['bind'](_0x254df5,_0x51baf4),_0x6b6d3b)),_0x43cbd9||setTimeout(function(){
_0x254df5['_emit']('play',_0x51baf4['_id']),_0x254df5['_loadQueue']();

},0x0);

},'running'===_0x179b3a['state']&&'interrupted'!==_0x179b3a['ctx']['state']?_0x4cfc49():(_0x254df5['_playLock']=!0x0,_0x254df5['once']('resume',_0x4cfc49),_0x254df5['_clearTimer'](_0x51baf4['_id']));
else{
var _0x9b8335=function(){
_0x32b0fb['currentTime']=_0x49d81,_0x32b0fb['muted']=_0x51baf4['_muted']||_0x254df5['_muted']||_0x179b3a['_muted']||_0x32b0fb['muted'],_0x32b0fb['volume']=_0x51baf4['_volume']*_0x179b3a['volume'](),_0x32b0fb['playbackRate']=_0x51baf4['_rate'];
try{
var _0x5e2aa6=_0x32b0fb['play']();
_0x5e2aa6&&'undefined'!==typeof Promise&&(_0x5e2aa6 instanceof Promise||'function'===typeof _0x5e2aa6['then'])?(_0x254df5['_playLock']=!0x0,_0x1fee8a(),_0x5e2aa6['then'](function(){
_0x254df5['_playLock']=!0x1,_0x32b0fb['_unlocked']=!0x0,_0x43cbd9||(_0x254df5['_emit']('play',_0x51baf4['_id']),_0x254df5['_loadQueue']());

})['catch'](function(){
_0x254df5['_playLock']=!0x1,_0x254df5['_emit']('playerror',_0x51baf4['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x51baf4['_ended']=!0x0,_0x51baf4['_paused']=!0x0;

})):_0x43cbd9||(_0x254df5['_playLock']=!0x1,_0x1fee8a(),_0x254df5['_emit']('play',_0x51baf4['_id']),_0x254df5['_loadQueue']()),_0x32b0fb['playbackRate']=_0x51baf4['_rate'],_0x32b0fb['paused']?_0x254df5['_emit']('playerror',_0x51baf4['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x45cbb2||_0x51baf4['_loop']?_0x254df5['_endTimers'][_0x51baf4['_id']]=setTimeout(_0x254df5['_ended']['bind'](_0x254df5,_0x51baf4),_0x6b6d3b):(_0x254df5['_endTimers'][_0x51baf4['_id']]=function(){
_0x254df5['_ended'](_0x51baf4),_0x32b0fb['removeEventListener']('ended',_0x254df5['_endTimers'][_0x51baf4['_id']],!0x1);

},_0x32b0fb['addEventListener']('ended',_0x254df5['_endTimers'][_0x51baf4['_id']],!0x1));

}catch(_0x26aae2){
_0x254df5['_emit']('playerror',_0x51baf4['_id'],_0x26aae2);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x32b0fb['src']&&(_0x32b0fb['src']=_0x254df5['_src'],_0x32b0fb['load']()),_0x4cfc49=window&&window['ejecta']||!_0x32b0fb['readyState']&&_0x179b3a['_navigator']['isCocoonJS'];
if(0x3<=_0x32b0fb['readyState']||_0x4cfc49)_0x9b8335();
else{
_0x254df5['_playLock']=!0x0;
var _0xa90e1a=function(){
_0x9b8335(),_0x32b0fb['removeEventListener'](_0x179b3a['_canPlayEvent'],_0xa90e1a,!0x1);

};
_0x32b0fb['addEventListener'](_0x179b3a['_canPlayEvent'],_0xa90e1a,!0x1),_0x254df5['_clearTimer'](_0x51baf4['_id']);

}
}return _0x51baf4['_id'];

}
},'pause':function(_0xc5b411,_0x31ed83){
var _0x493a1d=this;
if('loaded'!==_0x493a1d['_state']||_0x493a1d['_playLock'])return _0x493a1d['_queue']['push']({
'event':'pause','action':function(){
_0x493a1d['pause'](_0xc5b411);

}
}),_0x493a1d;
for(var _0x1eb926=_0x493a1d['_getSoundIds'](_0xc5b411),_0x422aa3=0x0;
_0x422aa3<_0x1eb926['length'];
_0x422aa3++){
_0x493a1d['_clearTimer'](_0x1eb926[_0x422aa3]);
var _0x4eea29=_0x493a1d['_soundById'](_0x1eb926[_0x422aa3]);
if(_0x4eea29&&!_0x4eea29['_paused']&&(_0x4eea29['_seek']=_0x493a1d['seek'](_0x1eb926[_0x422aa3]),_0x4eea29['_rateSeek']=0x0,_0x4eea29['_paused']=!0x0,_0x493a1d['_stopFade'](_0x1eb926[_0x422aa3]),_0x4eea29['_node'])){
if(_0x493a1d['_webAudio']){
if(!_0x4eea29['_node']['bufferSource'])continue;
'undefined'===typeof _0x4eea29['_node']['bufferSource']['stop']?_0x4eea29['_node']['bufferSource']['noteOff'](0x0):_0x4eea29['_node']['bufferSource']['stop'](0x0),_0x493a1d['_cleanBuffer'](_0x4eea29['_node']);

}else(!isNaN(_0x4eea29['_node']['duration'])||Infinity===_0x4eea29['_node']['duration'])&&_0x4eea29['_node']['pause']();

}_0x31ed83||_0x493a1d['_emit']('pause',_0x4eea29?_0x4eea29['_id']:null);

}return _0x493a1d;

},'stop':function(_0x325e67,_0x1ca794){
var _0x10885f=this;
if('loaded'!==_0x10885f['_state']||_0x10885f['_playLock'])return _0x10885f['_queue']['push']({
'event':'stop','action':function(){
_0x10885f['stop'](_0x325e67);

}
}),_0x10885f;
for(var _0x2878e5=_0x10885f['_getSoundIds'](_0x325e67),_0x48c69e=0x0;
_0x48c69e<_0x2878e5['length'];
_0x48c69e++){
_0x10885f['_clearTimer'](_0x2878e5[_0x48c69e]);
var _0x6928c4=_0x10885f['_soundById'](_0x2878e5[_0x48c69e]);
if(_0x6928c4){
_0x6928c4['_seek']=_0x6928c4['_start']||0x0,_0x6928c4['_rateSeek']=0x0,_0x6928c4['_paused']=!0x0,_0x6928c4['_ended']=!0x0,_0x10885f['_stopFade'](_0x2878e5[_0x48c69e]);
if(_0x6928c4['_node']){
if(_0x10885f['_webAudio'])_0x6928c4['_node']['bufferSource']&&('undefined'===typeof _0x6928c4['_node']['bufferSource']['stop']?_0x6928c4['_node']['bufferSource']['noteOff'](0x0):_0x6928c4['_node']['bufferSource']['stop'](0x0),_0x10885f['_cleanBuffer'](_0x6928c4['_node']));
else{
if(!isNaN(_0x6928c4['_node']['duration'])||Infinity===_0x6928c4['_node']['duration'])_0x6928c4['_node']['currentTime']=_0x6928c4['_start']||0x0,_0x6928c4['_node']['pause'](),Infinity===_0x6928c4['_node']['duration']&&_0x10885f['_clearSound'](_0x6928c4['_node']);

}
}_0x1ca794||_0x10885f['_emit']('stop',_0x6928c4['_id']);

}
}return _0x10885f;

},'mute':function(_0x455f80,_0xe555ad){
var _0x13f2f8=this;
if('loaded'!==_0x13f2f8['_state']||_0x13f2f8['_playLock'])return _0x13f2f8['_queue']['push']({
'event':'mute','action':function(){
_0x13f2f8['mute'](_0x455f80,_0xe555ad);

}
}),_0x13f2f8;
if('undefined'===typeof _0xe555ad){
if('boolean'===typeof _0x455f80)_0x13f2f8['_muted']=_0x455f80;
else return _0x13f2f8['_muted'];

}for(var _0x464927=_0x13f2f8['_getSoundIds'](_0xe555ad),_0x5b906a=0x0;
_0x5b906a<_0x464927['length'];
_0x5b906a++){
var _0x64c794=_0x13f2f8['_soundById'](_0x464927[_0x5b906a]);
_0x64c794&&(_0x64c794['_muted']=_0x455f80,_0x64c794['_interval']&&_0x13f2f8['_stopFade'](_0x64c794['_id']),_0x13f2f8['_webAudio']&&_0x64c794['_node']?_0x64c794['_node']['gain']['setValueAtTime'](_0x455f80?0x0:_0x64c794['_volume'],_0x179b3a['ctx']['currentTime']):_0x64c794['_node']&&(_0x64c794['_node']['muted']=_0x179b3a['_muted']?!0x0:_0x455f80),_0x13f2f8['_emit']('mute',_0x64c794['_id']));

}return _0x13f2f8;

},'volume':function(){
var _0x2ab1b0=this,_0x59fa59=arguments,_0x4fee05,_0x118082;
if(0x0===_0x59fa59['length'])return _0x2ab1b0['_volume'];
0x1===_0x59fa59['length']||0x2===_0x59fa59['length']&&'undefined'===typeof _0x59fa59[0x1]?0x0<=_0x2ab1b0['_getSoundIds']()['indexOf'](_0x59fa59[0x0])?_0x118082=parseInt(_0x59fa59[0x0],0xa):_0x4fee05=parseFloat(_0x59fa59[0x0]):0x2<=_0x59fa59['length']&&(_0x4fee05=parseFloat(_0x59fa59[0x0]),_0x118082=parseInt(_0x59fa59[0x1],0xa));
var _0x36a60f;
if('undefined'!==typeof _0x4fee05&&0x0<=_0x4fee05&&0x1>=_0x4fee05){
if('loaded'!==_0x2ab1b0['_state']||_0x2ab1b0['_playLock'])return _0x2ab1b0['_queue']['push']({
'event':'volume','action':function(){
_0x2ab1b0['volume']['apply'](_0x2ab1b0,_0x59fa59);

}
}),_0x2ab1b0;
'undefined'===typeof _0x118082&&(_0x2ab1b0['_volume']=_0x4fee05),_0x118082=_0x2ab1b0['_getSoundIds'](_0x118082);
for(var _0x122db6=0x0;
_0x122db6<_0x118082['length'];
_0x122db6++)if(_0x36a60f=_0x2ab1b0['_soundById'](_0x118082[_0x122db6]))_0x36a60f['_volume']=_0x4fee05,_0x59fa59[0x2]||_0x2ab1b0['_stopFade'](_0x118082[_0x122db6]),_0x2ab1b0['_webAudio']&&_0x36a60f['_node']&&!_0x36a60f['_muted']?_0x36a60f['_node']['gain']['setValueAtTime'](_0x4fee05,_0x179b3a['ctx']['currentTime']):_0x36a60f['_node']&&!_0x36a60f['_muted']&&(_0x36a60f['_node']['volume']=_0x4fee05*_0x179b3a['volume']()),_0x2ab1b0['_emit']('volume',_0x36a60f['_id']);

}else return(_0x36a60f=_0x118082?_0x2ab1b0['_soundById'](_0x118082):_0x2ab1b0['_sounds'][0x0])?_0x36a60f['_volume']:0x0;
return _0x2ab1b0;

},'fade':function(_0x194f57,_0x268094,_0x5806ba,_0x56260f){
var _0x88bde9=this;
if('loaded'!==_0x88bde9['_state']||_0x88bde9['_playLock'])return _0x88bde9['_queue']['push']({
'event':'fade','action':function(){
_0x88bde9['fade'](_0x194f57,_0x268094,_0x5806ba,_0x56260f);

}
}),_0x88bde9;
_0x194f57=Math['min'](Math['max'](0x0,parseFloat(_0x194f57)),0x1),_0x268094=Math['min'](Math['max'](0x0,parseFloat(_0x268094)),0x1),_0x5806ba=parseFloat(_0x5806ba),_0x88bde9['volume'](_0x194f57,_0x56260f);
for(var _0x4ae3d3=_0x88bde9['_getSoundIds'](_0x56260f),_0x5458ca=0x0;
_0x5458ca<_0x4ae3d3['length'];
_0x5458ca++){
var _0x5f4b6f=_0x88bde9['_soundById'](_0x4ae3d3[_0x5458ca]);
if(_0x5f4b6f){
_0x56260f||_0x88bde9['_stopFade'](_0x4ae3d3[_0x5458ca]);
if(_0x88bde9['_webAudio']&&!_0x5f4b6f['_muted']){
var _0x5966d4=_0x179b3a['ctx']['currentTime'],_0x31ec8f=_0x5966d4+_0x5806ba/0x3e8;
_0x5f4b6f['_volume']=_0x194f57,_0x5f4b6f['_node']['gain']['setValueAtTime'](_0x194f57,_0x5966d4),_0x5f4b6f['_node']['gain']['linearRampToValueAtTime'](_0x268094,_0x31ec8f);

}_0x88bde9['_startFadeInterval'](_0x5f4b6f,_0x194f57,_0x268094,_0x5806ba,_0x4ae3d3[_0x5458ca],'undefined'===typeof _0x56260f);

}
}return _0x88bde9;

},'_startFadeInterval':function(_0x2fe0cc,_0x5571d3,_0x20a85f,_0x2e4a51,_0x1f4719,_0x41aa26){
var _0x275314=this,_0x155779=_0x5571d3,_0x4aa4eb=_0x20a85f-_0x5571d3;
_0x1f4719=Math['abs'](_0x4aa4eb/0.01),_0x1f4719=Math['max'](0x4,0x0<_0x1f4719?_0x2e4a51/_0x1f4719:_0x2e4a51);
var _0x44712d=Date['now']();
_0x2fe0cc['_fadeTo']=_0x20a85f,_0x2fe0cc['_interval']=setInterval(function(){
var _0x3bc4c9=(Date['now']()-_0x44712d)/_0x2e4a51;
_0x44712d=Date['now'](),_0x155779+=_0x4aa4eb*_0x3bc4c9,_0x155779=0x0>_0x4aa4eb?Math['max'](_0x20a85f,_0x155779):Math['min'](_0x20a85f,_0x155779),_0x155779=Math['round'](0x64*_0x155779)/0x64,_0x275314['_webAudio']?_0x2fe0cc['_volume']=_0x155779:_0x275314['volume'](_0x155779,_0x2fe0cc['_id'],!0x0),_0x41aa26&&(_0x275314['_volume']=_0x155779);
if(_0x20a85f<_0x5571d3&&_0x155779<=_0x20a85f||_0x20a85f>_0x5571d3&&_0x155779>=_0x20a85f)clearInterval(_0x2fe0cc['_interval']),_0x2fe0cc['_interval']=null,_0x2fe0cc['_fadeTo']=null,_0x275314['volume'](_0x20a85f,_0x2fe0cc['_id']),_0x275314['_emit']('fade',_0x2fe0cc['_id']);

},_0x1f4719);

},'_stopFade':function(_0x5f13ee){
var _0x5f3940=this['_soundById'](_0x5f13ee);
return _0x5f3940&&_0x5f3940['_interval']&&(this['_webAudio']&&_0x5f3940['_node']['gain']['cancelScheduledValues'](_0x179b3a['ctx']['currentTime']),clearInterval(_0x5f3940['_interval']),_0x5f3940['_interval']=null,this['volume'](_0x5f3940['_fadeTo'],_0x5f13ee),_0x5f3940['_fadeTo']=null,this['_emit']('fade',_0x5f13ee)),this;

},'loop':function(){
var _0x582f95=arguments,_0x5d1199,_0x920768;
if(0x0===_0x582f95['length'])return this['_loop'];
if(0x1===_0x582f95['length']){
if('boolean'===typeof _0x582f95[0x0])this['_loop']=_0x5d1199=_0x582f95[0x0];
else return(_0x582f95=this['_soundById'](parseInt(_0x582f95[0x0],0xa)))?_0x582f95['_loop']:!0x1;

}else 0x2===_0x582f95['length']&&(_0x5d1199=_0x582f95[0x0],_0x920768=parseInt(_0x582f95[0x1],0xa));
_0x920768=this['_getSoundIds'](_0x920768);
for(var _0x29a2c6=0x0;
_0x29a2c6<_0x920768['length'];
_0x29a2c6++)if(_0x582f95=this['_soundById'](_0x920768[_0x29a2c6])){
if(_0x582f95['_loop']=_0x5d1199,this['_webAudio']&&_0x582f95['_node']&&_0x582f95['_node']['bufferSource']&&(_0x582f95['_node']['bufferSource']['loop']=_0x5d1199))_0x582f95['_node']['bufferSource']['loopStart']=_0x582f95['_start']||0x0,_0x582f95['_node']['bufferSource']['loopEnd']=_0x582f95['_stop'];

}return this;

},'rate':function(){
var _0x1af6fa=this,_0x583c03=arguments,_0x465f37,_0x4948ce;
0x0===_0x583c03['length']?_0x4948ce=_0x1af6fa['_sounds'][0x0]['_id']:0x1===_0x583c03['length']?0x0<=_0x1af6fa['_getSoundIds']()['indexOf'](_0x583c03[0x0])?_0x4948ce=parseInt(_0x583c03[0x0],0xa):_0x465f37=parseFloat(_0x583c03[0x0]):0x2===_0x583c03['length']&&(_0x465f37=parseFloat(_0x583c03[0x0]),_0x4948ce=parseInt(_0x583c03[0x1],0xa));
var _0x3bf9a9;
if('number'===typeof _0x465f37){
if('loaded'!==_0x1af6fa['_state']||_0x1af6fa['_playLock'])return _0x1af6fa['_queue']['push']({
'event':'rate','action':function(){
_0x1af6fa['rate']['apply'](_0x1af6fa,_0x583c03);

}
}),_0x1af6fa;
'undefined'===typeof _0x4948ce&&(_0x1af6fa['_rate']=_0x465f37),_0x4948ce=_0x1af6fa['_getSoundIds'](_0x4948ce);
for(var _0x343a51=0x0;
_0x343a51<_0x4948ce['length'];
_0x343a51++)if(_0x3bf9a9=_0x1af6fa['_soundById'](_0x4948ce[_0x343a51])){
_0x1af6fa['playing'](_0x4948ce[_0x343a51])&&(_0x3bf9a9['_rateSeek']=_0x1af6fa['seek'](_0x4948ce[_0x343a51]),_0x3bf9a9['_playStart']=_0x1af6fa['_webAudio']?_0x179b3a['ctx']['currentTime']:_0x3bf9a9['_playStart']),_0x3bf9a9['_rate']=_0x465f37,_0x1af6fa['_webAudio']&&_0x3bf9a9['_node']&&_0x3bf9a9['_node']['bufferSource']?_0x3bf9a9['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x465f37,_0x179b3a['ctx']['currentTime']):_0x3bf9a9['_node']&&(_0x3bf9a9['_node']['playbackRate']=_0x465f37);
var _0x24e51b=_0x1af6fa['seek'](_0x4948ce[_0x343a51]),_0x24e51b=0x3e8*((_0x1af6fa['_sprite'][_0x3bf9a9['_sprite']][0x0]+_0x1af6fa['_sprite'][_0x3bf9a9['_sprite']][0x1])/0x3e8-_0x24e51b)/Math['abs'](_0x3bf9a9['_rate']);
if(_0x1af6fa['_endTimers'][_0x4948ce[_0x343a51]]||!_0x3bf9a9['_paused'])_0x1af6fa['_clearTimer'](_0x4948ce[_0x343a51]),_0x1af6fa['_endTimers'][_0x4948ce[_0x343a51]]=setTimeout(_0x1af6fa['_ended']['bind'](_0x1af6fa,_0x3bf9a9),_0x24e51b);
_0x1af6fa['_emit']('rate',_0x3bf9a9['_id']);

}
}else return(_0x3bf9a9=_0x1af6fa['_soundById'](_0x4948ce))?_0x3bf9a9['_rate']:_0x1af6fa['_rate'];
return _0x1af6fa;

},'seek':function(){
var _0x336baf=this,_0x301622=arguments,_0x414bb3,_0x5d9e7a;
0x0===_0x301622['length']?_0x5d9e7a=_0x336baf['_sounds'][0x0]['_id']:0x1===_0x301622['length']?0x0<=_0x336baf['_getSoundIds']()['indexOf'](_0x301622[0x0])?_0x5d9e7a=parseInt(_0x301622[0x0],0xa):_0x336baf['_sounds']['length']&&(_0x5d9e7a=_0x336baf['_sounds'][0x0]['_id'],_0x414bb3=parseFloat(_0x301622[0x0])):0x2===_0x301622['length']&&(_0x414bb3=parseFloat(_0x301622[0x0]),_0x5d9e7a=parseInt(_0x301622[0x1],0xa));
if('undefined'===typeof _0x5d9e7a)return _0x336baf;
if('loaded'!==_0x336baf['_state']||_0x336baf['_playLock'])return _0x336baf['_queue']['push']({
'event':'seek','action':function(){
_0x336baf['seek']['apply'](_0x336baf,_0x301622);

}
}),_0x336baf;
var _0x58a323=_0x336baf['_soundById'](_0x5d9e7a);
if(_0x58a323){
if('number'===typeof _0x414bb3&&0x0<=_0x414bb3){
var _0x4f1b7c=_0x336baf['playing'](_0x5d9e7a);
_0x4f1b7c&&_0x336baf['pause'](_0x5d9e7a,!0x0),_0x58a323['_seek']=_0x414bb3,_0x58a323['_ended']=!0x1,_0x336baf['_clearTimer'](_0x5d9e7a),!_0x336baf['_webAudio']&&_0x58a323['_node']&&!isNaN(_0x58a323['_node']['duration'])&&(_0x58a323['_node']['currentTime']=_0x414bb3);
var _0x1cb772=function(){
_0x336baf['_emit']('seek',_0x5d9e7a),_0x4f1b7c&&_0x336baf['play'](_0x5d9e7a,!0x0);

};
if(_0x4f1b7c&&!_0x336baf['_webAudio']){
var _0x2ba49f=function(){
_0x336baf['_playLock']?setTimeout(_0x2ba49f,0x0):_0x1cb772();

};
setTimeout(_0x2ba49f,0x0);

}else _0x1cb772();

}else return _0x336baf['_webAudio']?(_0x414bb3=_0x336baf['playing'](_0x5d9e7a)?_0x179b3a['ctx']['currentTime']-_0x58a323['_playStart']:0x0,_0x58a323['_seek']+((_0x58a323['_rateSeek']?_0x58a323['_rateSeek']-_0x58a323['_seek']:0x0)+_0x414bb3*Math['abs'](_0x58a323['_rate']))):_0x58a323['_node']['currentTime'];

}return _0x336baf;

},'playing':function(_0x347729){
if('number'===typeof _0x347729)return(_0x347729=this['_soundById'](_0x347729))?!_0x347729['_paused']:!0x1;
for(_0x347729=0x0;
_0x347729<this['_sounds']['length'];
_0x347729++)if(!this['_sounds'][_0x347729]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x48deaf){
var _0x1798bd=this['_duration'];
return(_0x48deaf=this['_soundById'](_0x48deaf))&&(_0x1798bd=this['_sprite'][_0x48deaf['_sprite']][0x1]/0x3e8),_0x1798bd;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x108a92=this['_sounds'],_0x114c48=0x0;
_0x114c48<_0x108a92['length'];
_0x114c48++)_0x108a92[_0x114c48]['_paused']||this['stop'](_0x108a92[_0x114c48]['_id']),this['_webAudio']||(this['_clearSound'](_0x108a92[_0x114c48]['_node']),_0x108a92[_0x114c48]['_node']['removeEventListener']('error',_0x108a92[_0x114c48]['_errorFn'],!0x1),_0x108a92[_0x114c48]['_node']['removeEventListener'](_0x179b3a['_canPlayEvent'],_0x108a92[_0x114c48]['_loadFn'],!0x1),_0x179b3a['_releaseHtml5Audio'](_0x108a92[_0x114c48]['_node'])),delete _0x108a92[_0x114c48]['_node'],this['_clearTimer'](_0x108a92[_0x114c48]['_id']);
_0x114c48=_0x179b3a['_howls']['indexOf'](this),0x0<=_0x114c48&&_0x179b3a['_howls']['splice'](_0x114c48,0x1),_0x108a92=!0x0;
for(_0x114c48=0x0;
_0x114c48<_0x179b3a['_howls']['length'];
_0x114c48++)if(_0x179b3a['_howls'][_0x114c48]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x179b3a['_howls'][_0x114c48]['_src'])){
_0x108a92=!0x1;
break;

}return _0x546c16&&_0x108a92&&delete _0x546c16[this['_src']],_0x179b3a['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x41692f,_0x57ecd6,_0x1a928a,_0x46093e){
return _0x41692f=this['_on'+_0x41692f],'function'===typeof _0x57ecd6&&_0x41692f['push'](_0x46093e?{
'id':_0x1a928a,'fn':_0x57ecd6,'once':_0x46093e
}:{
'id':_0x1a928a,'fn':_0x57ecd6
}),this;

},'off':function(_0x1546ad,_0x483773,_0x285249){
var _0x1f0c61=this['_on'+_0x1546ad],_0x11537a=0x0;
'number'===typeof _0x483773&&(_0x285249=_0x483773,_0x483773=null);
if(_0x483773||_0x285249)for(_0x11537a=0x0;
_0x11537a<_0x1f0c61['length'];
_0x11537a++){
if(_0x1546ad=_0x285249===_0x1f0c61[_0x11537a]['id'],_0x483773===_0x1f0c61[_0x11537a]['fn']&&_0x1546ad||!_0x483773&&_0x1546ad){
_0x1f0c61['splice'](_0x11537a,0x1);
break;

}
}else{
if(_0x1546ad)this['_on'+_0x1546ad]=[];
else{
_0x483773=Object['keys'](this);
for(_0x11537a=0x0;
_0x11537a<_0x483773['length'];
_0x11537a++)0x0===_0x483773[_0x11537a]['indexOf']('_on')&&Array['isArray'](this[_0x483773[_0x11537a]])&&(this[_0x483773[_0x11537a]]=[]);

}
}return this;

},'once':function(_0x5c6340,_0x5b6742,_0x2f3c52){
return this['on'](_0x5c6340,_0x5b6742,_0x2f3c52,0x1),this;

},'_emit':function(_0x32dbaa,_0x3edeef,_0x185a21){
for(var _0x46ab08=this['_on'+_0x32dbaa],_0x2cc612=_0x46ab08['length']-0x1;
0x0<=_0x2cc612;
_0x2cc612--)if(!_0x46ab08[_0x2cc612]['id']||_0x46ab08[_0x2cc612]['id']===_0x3edeef||'load'===_0x32dbaa)setTimeout(function(_0x26f6b4){
_0x26f6b4['call'](this,_0x3edeef,_0x185a21);

}['bind'](this,_0x46ab08[_0x2cc612]['fn']),0x0),_0x46ab08[_0x2cc612]['once']&&this['off'](_0x32dbaa,_0x46ab08[_0x2cc612]['fn'],_0x46ab08[_0x2cc612]['id']);
return this['_loadQueue'](_0x32dbaa),this;

},'_loadQueue':function(_0x29f3b3){
if(0x0<this['_queue']['length']){
var _0x294f41=this['_queue'][0x0];
_0x294f41['event']===_0x29f3b3&&(this['_queue']['shift'](),this['_loadQueue']()),_0x29f3b3||_0x294f41['action']();

}return this;

},'_ended':function(_0x1d4e8a){
var _0x625d15=_0x1d4e8a['_sprite'];
if(!this['_webAudio']&&_0x1d4e8a['_node']&&!_0x1d4e8a['_node']['paused']&&!_0x1d4e8a['_node']['ended']&&_0x1d4e8a['_node']['currentTime']<_0x1d4e8a['_stop'])return setTimeout(this['_ended']['bind'](this,_0x1d4e8a),0x64),this;
_0x625d15=!(!_0x1d4e8a['_loop']&&!this['_sprite'][_0x625d15][0x2]),this['_emit']('end',_0x1d4e8a['_id']),!this['_webAudio']&&_0x625d15&&this['stop'](_0x1d4e8a['_id'],!0x0)['play'](_0x1d4e8a['_id']);
if(this['_webAudio']&&_0x625d15){
this['_emit']('play',_0x1d4e8a['_id']),_0x1d4e8a['_seek']=_0x1d4e8a['_start']||0x0,_0x1d4e8a['_rateSeek']=0x0,_0x1d4e8a['_playStart']=_0x179b3a['ctx']['currentTime'];
var _0x1ab0bd=0x3e8*(_0x1d4e8a['_stop']-_0x1d4e8a['_start'])/Math['abs'](_0x1d4e8a['_rate']);
this['_endTimers'][_0x1d4e8a['_id']]=setTimeout(this['_ended']['bind'](this,_0x1d4e8a),_0x1ab0bd);

}return this['_webAudio']&&!_0x625d15&&(_0x1d4e8a['_paused']=!0x0,_0x1d4e8a['_ended']=!0x0,_0x1d4e8a['_seek']=_0x1d4e8a['_start']||0x0,_0x1d4e8a['_rateSeek']=0x0,this['_clearTimer'](_0x1d4e8a['_id']),this['_cleanBuffer'](_0x1d4e8a['_node']),_0x179b3a['_autoSuspend']()),!this['_webAudio']&&!_0x625d15&&this['stop'](_0x1d4e8a['_id'],!0x0),this;

},'_clearTimer':function(_0x402013){
if(this['_endTimers'][_0x402013]){
if('function'!==typeof this['_endTimers'][_0x402013])clearTimeout(this['_endTimers'][_0x402013]);
else{
var _0x4ece36=this['_soundById'](_0x402013);
_0x4ece36&&_0x4ece36['_node']&&_0x4ece36['_node']['removeEventListener']('ended',this['_endTimers'][_0x402013],!0x1);

}delete this['_endTimers'][_0x402013];

}return this;

},'_soundById':function(_0x3a4a5b){
for(var _0x24d56e=0x0;
_0x24d56e<this['_sounds']['length'];
_0x24d56e++)if(_0x3a4a5b===this['_sounds'][_0x24d56e]['_id'])return this['_sounds'][_0x24d56e];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x2e028f=0x0;
_0x2e028f<this['_sounds']['length'];
_0x2e028f++)if(this['_sounds'][_0x2e028f]['_ended'])return this['_sounds'][_0x2e028f]['reset']();
return new _0x290765(this);

},'_drain':function(){
var _0xc8d0be=this['_pool'],_0x4fdb46=0x0,_0x304a67=0x0;
if(!(this['_sounds']['length']<_0xc8d0be)){
for(_0x304a67=0x0;
_0x304a67<this['_sounds']['length'];
_0x304a67++)this['_sounds'][_0x304a67]['_ended']&&_0x4fdb46++;
for(_0x304a67=this['_sounds']['length']-0x1;
0x0<=_0x304a67&&!(_0x4fdb46<=_0xc8d0be);
_0x304a67--)this['_sounds'][_0x304a67]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x304a67]['_node']&&this['_sounds'][_0x304a67]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x304a67,0x1),_0x4fdb46--);

}
},'_getSoundIds':function(_0x3ed149){
if('undefined'===typeof _0x3ed149){
_0x3ed149=[];
for(var _0x15424b=0x0;
_0x15424b<this['_sounds']['length'];
_0x15424b++)_0x3ed149['push'](this['_sounds'][_0x15424b]['_id']);
return _0x3ed149;

}return[_0x3ed149];

},'_refreshBuffer':function(_0x5e855d){
_0x5e855d['_node']['bufferSource']=_0x179b3a['ctx']['createBufferSource'](),_0x5e855d['_node']['bufferSource']['buffer']=_0x546c16[this['_src']],_0x5e855d['_panner']?_0x5e855d['_node']['bufferSource']['connect'](_0x5e855d['_panner']):_0x5e855d['_node']['bufferSource']['connect'](_0x5e855d['_node']);
if(_0x5e855d['_node']['bufferSource']['loop']=_0x5e855d['_loop'])_0x5e855d['_node']['bufferSource']['loopStart']=_0x5e855d['_start']||0x0,_0x5e855d['_node']['bufferSource']['loopEnd']=_0x5e855d['_stop']||0x0;
return _0x5e855d['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x5e855d['_rate'],_0x179b3a['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x1dff4d){
var _0x34a53f=_0x179b3a['_navigator']&&0x0<=_0x179b3a['_navigator']['vendor']['indexOf']('Apple');
if(_0x179b3a['_scratchBuffer']&&_0x1dff4d['bufferSource']&&(_0x1dff4d['bufferSource']['onended']=null,_0x1dff4d['bufferSource']['disconnect'](0x0),_0x34a53f))try{
_0x1dff4d['bufferSource']['buffer']=_0x179b3a['_scratchBuffer'];

}catch(_0x91fee8){

}return _0x1dff4d['bufferSource']=null,this;

},'_clearSound':function(_0x11832b){
/MSIE |Trident\//['test'](_0x179b3a['_navigator']&&_0x179b3a['_navigator']['userAgent'])||(_0x11832b['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x290765=function(_0x457047){
this['_parent']=_0x457047,this['init']();

};
_0x290765['prototype']={
'init':function(){
var _0x37882f=this['_parent'];
return this['_muted']=_0x37882f['_muted'],this['_loop']=_0x37882f['_loop'],this['_volume']=_0x37882f['_volume'],this['_rate']=_0x37882f['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x179b3a['_counter'],_0x37882f['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x4a7fd9=this['_parent'],_0x2729cd=_0x179b3a['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x4a7fd9['_webAudio']?(this['_node']='undefined'===typeof _0x179b3a['ctx']['createGain']?_0x179b3a['ctx']['createGainNode']():_0x179b3a['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x2729cd,_0x179b3a['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x179b3a['masterGain'])):_0x179b3a['noAudio']||(this['_node']=_0x179b3a['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x179b3a['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x4a7fd9['_src'],this['_node']['preload']=!0x0===_0x4a7fd9['_preload']?'auto':_0x4a7fd9['_preload'],this['_node']['volume']=_0x2729cd*_0x179b3a['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x1c1fe2=this['_parent'];
return this['_muted']=_0x1c1fe2['_muted'],this['_loop']=_0x1c1fe2['_loop'],this['_volume']=_0x1c1fe2['_volume'],this['_rate']=_0x1c1fe2['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x179b3a['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x5b4db7=this['_parent'];
_0x5b4db7['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x5b4db7['_sprite'])['length']&&(_0x5b4db7['_sprite']={
'__default':[0x0,0x3e8*_0x5b4db7['_duration']]
}),'loaded'!==_0x5b4db7['_state']&&(_0x5b4db7['_state']='loaded',_0x5b4db7['_emit']('load'),_0x5b4db7['_loadQueue']()),this['_node']['removeEventListener'](_0x179b3a['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x546c16={

},_0x4d2503=function(_0x8d4d66,_0x1dc2d8){
var _0x565f5f=function(){
_0x1dc2d8['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x54c25f=function(_0x3bd79c){
_0x3bd79c&&0x0<_0x1dc2d8['_sounds']['length']?(_0x546c16[_0x1dc2d8['_src']]=_0x3bd79c,_0x5e172b(_0x1dc2d8,_0x3bd79c)):_0x565f5f();

};
'undefined'!==typeof Promise&&0x1===_0x179b3a['ctx']['decodeAudioData']['length']?_0x179b3a['ctx']['decodeAudioData'](_0x8d4d66)['then'](_0x54c25f)['catch'](_0x565f5f):_0x179b3a['ctx']['decodeAudioData'](_0x8d4d66,_0x54c25f,_0x565f5f);

},_0x5e172b=function(_0x519753,_0x53a946){
_0x53a946&&!_0x519753['_duration']&&(_0x519753['_duration']=_0x53a946['duration']),0x0===Object['keys'](_0x519753['_sprite'])['length']&&(_0x519753['_sprite']={
'__default':[0x0,0x3e8*_0x519753['_duration']]
}),'loaded'!==_0x519753['_state']&&(_0x519753['_state']='loaded',_0x519753['_emit']('load'),_0x519753['_loadQueue']());

},_0x5638c5=function(){
if(_0x179b3a['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x179b3a['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x179b3a['ctx']=new webkitAudioContext():_0x179b3a['usingWebAudio']=!0x1;

}catch(_0x28dbce){
_0x179b3a['usingWebAudio']=!0x1;

}_0x179b3a['ctx']||(_0x179b3a['usingWebAudio']=!0x1);
var _0x5f4463=/iP(hone|od|ad)/['test'](_0x179b3a['_navigator']&&_0x179b3a['_navigator']['platform']),_0x254d1c=_0x179b3a['_navigator']&&_0x179b3a['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x254d1c=_0x254d1c?parseInt(_0x254d1c[0x1],0xa):null;
_0x5f4463&&_0x254d1c&&0x9>_0x254d1c&&(_0x5f4463=/safari/['test'](_0x179b3a['_navigator']&&_0x179b3a['_navigator']['userAgent']['toLowerCase']()),_0x179b3a['_navigator']&&!_0x5f4463&&(_0x179b3a['usingWebAudio']=!0x1)),_0x179b3a['usingWebAudio']&&(_0x179b3a['masterGain']='undefined'===typeof _0x179b3a['ctx']['createGain']?_0x179b3a['ctx']['createGainNode']():_0x179b3a['ctx']['createGain'](),_0x179b3a['masterGain']['gain']['setValueAtTime'](_0x179b3a['_muted']?0x0:_0x179b3a['_volume'],_0x179b3a['ctx']['currentTime']),_0x179b3a['masterGain']['connect'](_0x179b3a['ctx']['destination'])),_0x179b3a['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x179b3a,'Howl':_0x3e33b0
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x179b3a,exports['Howl']=_0x3e33b0),'undefined'!==typeof global?(global['HowlerGlobal']=_0x516977,global['Howler']=_0x179b3a,global['Howl']=_0x3e33b0,global['Sound']=_0x290765):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x516977,window['Howler']=_0x179b3a,window['Howl']=_0x3e33b0,window['Sound']=_0x290765);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x202c25){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x1f5403=this['_howls']['length']-0x1;
0x0<=_0x1f5403;
_0x1f5403--)this['_howls'][_0x1f5403]['stereo'](_0x202c25);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x404afa,_0x31b918,_0x9c69c2){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x31b918='number'!==typeof _0x31b918?this['_pos'][0x1]:_0x31b918,_0x9c69c2='number'!==typeof _0x9c69c2?this['_pos'][0x2]:_0x9c69c2;
if('number'===typeof _0x404afa)this['_pos']=[_0x404afa,_0x31b918,_0x9c69c2],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x55b6ca,_0x181372,_0x8743cc,_0x7759f8,_0x1bb34e,_0x326af3){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x50d3da=this['_orientation'];
_0x181372='number'!==typeof _0x181372?_0x50d3da[0x1]:_0x181372,_0x8743cc='number'!==typeof _0x8743cc?_0x50d3da[0x2]:_0x8743cc,_0x7759f8='number'!==typeof _0x7759f8?_0x50d3da[0x3]:_0x7759f8,_0x1bb34e='number'!==typeof _0x1bb34e?_0x50d3da[0x4]:_0x1bb34e,_0x326af3='number'!==typeof _0x326af3?_0x50d3da[0x5]:_0x326af3;
if('number'===typeof _0x55b6ca)this['_orientation']=[_0x55b6ca,_0x181372,_0x8743cc,_0x7759f8,_0x1bb34e,_0x326af3],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x55b6ca,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x181372,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x8743cc,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x7759f8,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x1bb34e,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x326af3,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x55b6ca,_0x181372,_0x8743cc,_0x7759f8,_0x1bb34e,_0x326af3);
else return _0x50d3da;
return this;

};
var _0x5e1111=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x12220e){
return this['_orientation']=_0x12220e['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x12220e['stereo']||null,this['_pos']=_0x12220e['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x12220e['coneInnerAngle']?_0x12220e['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x12220e['coneOuterAngle']?_0x12220e['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x12220e['coneOuterGain']?_0x12220e['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x12220e['distanceModel']?_0x12220e['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x12220e['maxDistance']?_0x12220e['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x12220e['panningModel']?_0x12220e['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x12220e['refDistance']?_0x12220e['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x12220e['rolloffFactor']?_0x12220e['rolloffFactor']:0x1
},this['_onstereo']=_0x12220e['onstereo']?[{
'fn':_0x12220e['onstereo']
}]:[],this['_onpos']=_0x12220e['onpos']?[{
'fn':_0x12220e['onpos']
}]:[],this['_onorientation']=_0x12220e['onorientation']?[{
'fn':_0x12220e['onorientation']
}]:[],_0x5e1111['call'](this,_0x12220e);

},Howl['prototype']['stereo']=function(_0x23d533,_0x10a78b){
var _0x505c74=this;
if(!_0x505c74['_webAudio'])return _0x505c74;
if('loaded'!==_0x505c74['_state'])return _0x505c74['_queue']['push']({
'event':'stereo','action':function(){
_0x505c74['stereo'](_0x23d533,_0x10a78b);

}
}),_0x505c74;
var _0x27585c='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x10a78b){
if('number'===typeof _0x23d533)_0x505c74['_stereo']=_0x23d533,_0x505c74['_pos']=[_0x23d533,0x0,0x0];
else return _0x505c74['_stereo'];

}for(var _0x4536ea=_0x505c74['_getSoundIds'](_0x10a78b),_0x323dd6=0x0;
_0x323dd6<_0x4536ea['length'];
_0x323dd6++){
var _0x28d390=_0x505c74['_soundById'](_0x4536ea[_0x323dd6]);
if(_0x28d390){
if('number'===typeof _0x23d533)_0x28d390['_stereo']=_0x23d533,_0x28d390['_pos']=[_0x23d533,0x0,0x0],_0x28d390['_node']&&(_0x28d390['_pannerAttr']['panningModel']='equalpower',(!_0x28d390['_panner']||!_0x28d390['_panner']['pan'])&&_0x551138(_0x28d390,_0x27585c),'spatial'===_0x27585c?'undefined'!==typeof _0x28d390['_panner']['positionX']?(_0x28d390['_panner']['positionX']['setValueAtTime'](_0x23d533,Howler['ctx']['currentTime']),_0x28d390['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x28d390['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x28d390['_panner']['setPosition'](_0x23d533,0x0,0x0):_0x28d390['_panner']['pan']['setValueAtTime'](_0x23d533,Howler['ctx']['currentTime'])),_0x505c74['_emit']('stereo',_0x28d390['_id']);
else return _0x28d390['_stereo'];

}
}return _0x505c74;

},Howl['prototype']['pos']=function(_0x54cba4,_0x14deae,_0x3f89e3,_0x159935){
var _0x3d4dcd=this;
if(!_0x3d4dcd['_webAudio'])return _0x3d4dcd;
if('loaded'!==_0x3d4dcd['_state'])return _0x3d4dcd['_queue']['push']({
'event':'pos','action':function(){
_0x3d4dcd['pos'](_0x54cba4,_0x14deae,_0x3f89e3,_0x159935);

}
}),_0x3d4dcd;
_0x14deae='number'!==typeof _0x14deae?0x0:_0x14deae,_0x3f89e3='number'!==typeof _0x3f89e3?-0.5:_0x3f89e3;
if('undefined'===typeof _0x159935){
if('number'===typeof _0x54cba4)_0x3d4dcd['_pos']=[_0x54cba4,_0x14deae,_0x3f89e3];
else return _0x3d4dcd['_pos'];

}for(var _0x322925=_0x3d4dcd['_getSoundIds'](_0x159935),_0x31a0ac=0x0;
_0x31a0ac<_0x322925['length'];
_0x31a0ac++){
var _0xbaaf35=_0x3d4dcd['_soundById'](_0x322925[_0x31a0ac]);
if(_0xbaaf35){
if('number'===typeof _0x54cba4)_0xbaaf35['_pos']=[_0x54cba4,_0x14deae,_0x3f89e3],_0xbaaf35['_node']&&((!_0xbaaf35['_panner']||_0xbaaf35['_panner']['pan'])&&_0x551138(_0xbaaf35,'spatial'),'undefined'!==typeof _0xbaaf35['_panner']['positionX']?(_0xbaaf35['_panner']['positionX']['setValueAtTime'](_0x54cba4,Howler['ctx']['currentTime']),_0xbaaf35['_panner']['positionY']['setValueAtTime'](_0x14deae,Howler['ctx']['currentTime']),_0xbaaf35['_panner']['positionZ']['setValueAtTime'](_0x3f89e3,Howler['ctx']['currentTime'])):_0xbaaf35['_panner']['setPosition'](_0x54cba4,_0x14deae,_0x3f89e3)),_0x3d4dcd['_emit']('pos',_0xbaaf35['_id']);
else return _0xbaaf35['_pos'];

}
}return _0x3d4dcd;

},Howl['prototype']['orientation']=function(_0x526ddf,_0x172ecb,_0xd8f4d9,_0x31638d){
var _0x35545c=this;
if(!_0x35545c['_webAudio'])return _0x35545c;
if('loaded'!==_0x35545c['_state'])return _0x35545c['_queue']['push']({
'event':'orientation','action':function(){
_0x35545c['orientation'](_0x526ddf,_0x172ecb,_0xd8f4d9,_0x31638d);

}
}),_0x35545c;
_0x172ecb='number'!==typeof _0x172ecb?_0x35545c['_orientation'][0x1]:_0x172ecb,_0xd8f4d9='number'!==typeof _0xd8f4d9?_0x35545c['_orientation'][0x2]:_0xd8f4d9;
if('undefined'===typeof _0x31638d){
if('number'===typeof _0x526ddf)_0x35545c['_orientation']=[_0x526ddf,_0x172ecb,_0xd8f4d9];
else return _0x35545c['_orientation'];

}for(var _0x52e363=_0x35545c['_getSoundIds'](_0x31638d),_0x4c8b03=0x0;
_0x4c8b03<_0x52e363['length'];
_0x4c8b03++){
var _0x212c32=_0x35545c['_soundById'](_0x52e363[_0x4c8b03]);
if(_0x212c32){
if('number'===typeof _0x526ddf)_0x212c32['_orientation']=[_0x526ddf,_0x172ecb,_0xd8f4d9],_0x212c32['_node']&&(_0x212c32['_panner']||(_0x212c32['_pos']||(_0x212c32['_pos']=_0x35545c['_pos']||[0x0,0x0,-0.5]),_0x551138(_0x212c32,'spatial')),'undefined'!==typeof _0x212c32['_panner']['orientationX']?(_0x212c32['_panner']['orientationX']['setValueAtTime'](_0x526ddf,Howler['ctx']['currentTime']),_0x212c32['_panner']['orientationY']['setValueAtTime'](_0x172ecb,Howler['ctx']['currentTime']),_0x212c32['_panner']['orientationZ']['setValueAtTime'](_0xd8f4d9,Howler['ctx']['currentTime'])):_0x212c32['_panner']['setOrientation'](_0x526ddf,_0x172ecb,_0xd8f4d9)),_0x35545c['_emit']('orientation',_0x212c32['_id']);
else return _0x212c32['_orientation'];

}
}return _0x35545c;

},Howl['prototype']['pannerAttr']=function(){
var _0x4435e4=arguments,_0x2985ea,_0x171a26;
if(!this['_webAudio'])return this;
if(0x0===_0x4435e4['length'])return this['_pannerAttr'];
if(0x1===_0x4435e4['length']){
if('object'===typeof _0x4435e4[0x0])_0x2985ea=_0x4435e4[0x0],'undefined'===typeof _0x171a26&&(_0x2985ea['pannerAttr']||(_0x2985ea['pannerAttr']={
'coneInnerAngle':_0x2985ea['coneInnerAngle'],'coneOuterAngle':_0x2985ea['coneOuterAngle'],'coneOuterGain':_0x2985ea['coneOuterGain'],'distanceModel':_0x2985ea['distanceModel'],'maxDistance':_0x2985ea['maxDistance'],'refDistance':_0x2985ea['refDistance'],'rolloffFactor':_0x2985ea['rolloffFactor'],'panningModel':_0x2985ea['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x2985ea['pannerAttr']['coneInnerAngle']?_0x2985ea['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x2985ea['pannerAttr']['coneOuterAngle']?_0x2985ea['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x2985ea['pannerAttr']['coneOuterGain']?_0x2985ea['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x2985ea['pannerAttr']['distanceModel']?_0x2985ea['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x2985ea['pannerAttr']['maxDistance']?_0x2985ea['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x2985ea['pannerAttr']['refDistance']?_0x2985ea['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x2985ea['pannerAttr']['rolloffFactor']?_0x2985ea['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x2985ea['pannerAttr']['panningModel']?_0x2985ea['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x4435e4=this['_soundById'](parseInt(_0x4435e4[0x0],0xa)))?_0x4435e4['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x4435e4['length']&&(_0x2985ea=_0x4435e4[0x0],_0x171a26=parseInt(_0x4435e4[0x1],0xa));
_0x171a26=this['_getSoundIds'](_0x171a26);
for(var _0x4bb53f=0x0;
_0x4bb53f<_0x171a26['length'];
_0x4bb53f++)if(_0x4435e4=this['_soundById'](_0x171a26[_0x4bb53f])){
var _0x74988b=_0x4435e4['_pannerAttr'],_0x74988b={
'coneInnerAngle':'undefined'!==typeof _0x2985ea['coneInnerAngle']?_0x2985ea['coneInnerAngle']:_0x74988b['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x2985ea['coneOuterAngle']?_0x2985ea['coneOuterAngle']:_0x74988b['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x2985ea['coneOuterGain']?_0x2985ea['coneOuterGain']:_0x74988b['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x2985ea['distanceModel']?_0x2985ea['distanceModel']:_0x74988b['distanceModel'],'maxDistance':'undefined'!==typeof _0x2985ea['maxDistance']?_0x2985ea['maxDistance']:_0x74988b['maxDistance'],'refDistance':'undefined'!==typeof _0x2985ea['refDistance']?_0x2985ea['refDistance']:_0x74988b['refDistance'],'rolloffFactor':'undefined'!==typeof _0x2985ea['rolloffFactor']?_0x2985ea['rolloffFactor']:_0x74988b['rolloffFactor'],'panningModel':'undefined'!==typeof _0x2985ea['panningModel']?_0x2985ea['panningModel']:_0x74988b['panningModel']
},_0x138594=_0x4435e4['_panner'];
_0x138594?(_0x138594['coneInnerAngle']=_0x74988b['coneInnerAngle'],_0x138594['coneOuterAngle']=_0x74988b['coneOuterAngle'],_0x138594['coneOuterGain']=_0x74988b['coneOuterGain'],_0x138594['distanceModel']=_0x74988b['distanceModel'],_0x138594['maxDistance']=_0x74988b['maxDistance'],_0x138594['refDistance']=_0x74988b['refDistance'],_0x138594['rolloffFactor']=_0x74988b['rolloffFactor'],_0x138594['panningModel']=_0x74988b['panningModel']):(_0x4435e4['_pos']||(_0x4435e4['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x551138(_0x4435e4,'spatial'));

}return this;

};
var _0x3f6bee=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x5b8154=this['_parent'];
this['_orientation']=_0x5b8154['_orientation'],this['_stereo']=_0x5b8154['_stereo'],this['_pos']=_0x5b8154['_pos'],this['_pannerAttr']=_0x5b8154['_pannerAttr'],_0x3f6bee['call'](this),this['_stereo']?_0x5b8154['stereo'](this['_stereo']):this['_pos']&&_0x5b8154['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0xfb68dc=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0xcef496=this['_parent'];
return this['_orientation']=_0xcef496['_orientation'],this['_stereo']=_0xcef496['_stereo'],this['_pos']=_0xcef496['_pos'],this['_pannerAttr']=_0xcef496['_pannerAttr'],this['_stereo']?_0xcef496['stereo'](this['_stereo']):this['_pos']?_0xcef496['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0xcef496['_refreshBuffer'](this)),_0xfb68dc['call'](this);

};
var _0x551138=function(_0x317f4e,_0x3ecd94){
'spatial'===(_0x3ecd94||'spatial')?(_0x317f4e['_panner']=Howler['ctx']['createPanner'](),_0x317f4e['_panner']['coneInnerAngle']=_0x317f4e['_pannerAttr']['coneInnerAngle'],_0x317f4e['_panner']['coneOuterAngle']=_0x317f4e['_pannerAttr']['coneOuterAngle'],_0x317f4e['_panner']['coneOuterGain']=_0x317f4e['_pannerAttr']['coneOuterGain'],_0x317f4e['_panner']['distanceModel']=_0x317f4e['_pannerAttr']['distanceModel'],_0x317f4e['_panner']['maxDistance']=_0x317f4e['_pannerAttr']['maxDistance'],_0x317f4e['_panner']['refDistance']=_0x317f4e['_pannerAttr']['refDistance'],_0x317f4e['_panner']['rolloffFactor']=_0x317f4e['_pannerAttr']['rolloffFactor'],_0x317f4e['_panner']['panningModel']=_0x317f4e['_pannerAttr']['panningModel'],'undefined'!==typeof _0x317f4e['_panner']['positionX']?(_0x317f4e['_panner']['positionX']['setValueAtTime'](_0x317f4e['_pos'][0x0],Howler['ctx']['currentTime']),_0x317f4e['_panner']['positionY']['setValueAtTime'](_0x317f4e['_pos'][0x1],Howler['ctx']['currentTime']),_0x317f4e['_panner']['positionZ']['setValueAtTime'](_0x317f4e['_pos'][0x2],Howler['ctx']['currentTime'])):_0x317f4e['_panner']['setPosition'](_0x317f4e['_pos'][0x0],_0x317f4e['_pos'][0x1],_0x317f4e['_pos'][0x2]),'undefined'!==typeof _0x317f4e['_panner']['orientationX']?(_0x317f4e['_panner']['orientationX']['setValueAtTime'](_0x317f4e['_orientation'][0x0],Howler['ctx']['currentTime']),_0x317f4e['_panner']['orientationY']['setValueAtTime'](_0x317f4e['_orientation'][0x1],Howler['ctx']['currentTime']),_0x317f4e['_panner']['orientationZ']['setValueAtTime'](_0x317f4e['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x317f4e['_panner']['setOrientation'](_0x317f4e['_orientation'][0x0],_0x317f4e['_orientation'][0x1],_0x317f4e['_orientation'][0x2])):(_0x317f4e['_panner']=Howler['ctx']['createStereoPanner'](),_0x317f4e['_panner']['pan']['setValueAtTime'](_0x317f4e['_stereo'],Howler['ctx']['currentTime'])),_0x317f4e['_panner']['connect'](_0x317f4e['_node']),_0x317f4e['_paused']||_0x317f4e['_parent']['pause'](_0x317f4e['_id'],!0x0)['play'](_0x317f4e['_id'],!0x0);

};

}()),!function(_0x3a34cb,_0xb1af63){
'object'==typeof exports&&'undefined'!=typeof module?_0xb1af63():'function'==typeof define&&define['amd']?define(_0xb1af63):_0xb1af63();

}(0x0,function(){
function _0x30ba56(_0x5e1a9f){
var _0x337a9b=this['constructor'];
return this['then'](function(_0x3e8c53){
return _0x337a9b['resolve'](_0x5e1a9f())['then'](function(){
return _0x3e8c53;

});

},function(_0x476aa9){
return _0x337a9b['resolve'](_0x5e1a9f())['then'](function(){
return _0x337a9b['reject'](_0x476aa9);

});

});

}function _0x657ae(){

}function _0xfe9957(_0x570223){
if(!(this instanceof _0xfe9957))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x570223)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x22f584(_0x570223,this);

}function _0x1a67de(_0xb896b5,_0xedd877){
for(;
0x3===_0xb896b5['_state'];
)_0xb896b5=_0xb896b5['_value'];
0x0!==_0xb896b5['_state']?(_0xb896b5['_handled']=!0x0,_0xfe9957['_immediateFn'](function(){
var _0x3b7baf=0x1===_0xb896b5['_state']?_0xedd877['onFulfilled']:_0xedd877['onRejected'];
if(null!==_0x3b7baf){
var _0x5a2377;
try{
_0x5a2377=_0x3b7baf(_0xb896b5['_value']);

}catch(_0x2c5319){
return void _0xac1345(_0xedd877['promise'],_0x2c5319);

}_0x4b3196(_0xedd877['promise'],_0x5a2377);

}else(0x1===_0xb896b5['_state']?_0x4b3196:_0xac1345)(_0xedd877['promise'],_0xb896b5['_value']);

})):_0xb896b5['_deferreds']['push'](_0xedd877);

}function _0x4b3196(_0x46d3ee,_0x41eb48){
try{
if(_0x41eb48===_0x46d3ee)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x41eb48&&('object'==typeof _0x41eb48||'function'==typeof _0x41eb48)){
var _0x1d16ce=_0x41eb48['then'];
if(_0x41eb48 instanceof _0xfe9957)return _0x46d3ee['_state']=0x3,_0x46d3ee['_value']=_0x41eb48,void _0x1ebd08(_0x46d3ee);
if('function'==typeof _0x1d16ce)return void _0x22f584(function(){
_0x1d16ce['apply'](_0x41eb48,arguments);

},_0x46d3ee);

}_0x46d3ee['_state']=0x1,_0x46d3ee['_value']=_0x41eb48,_0x1ebd08(_0x46d3ee);

}catch(_0x2d8fe0){
_0xac1345(_0x46d3ee,_0x2d8fe0);

}
}function _0xac1345(_0x55913d,_0x210243){
_0x55913d['_state']=0x2,_0x55913d['_value']=_0x210243,_0x1ebd08(_0x55913d);

}function _0x1ebd08(_0x479cff){
0x2===_0x479cff['_state']&&0x0===_0x479cff['_deferreds']['length']&&_0xfe9957['_immediateFn'](function(){
_0x479cff['_handled']||_0xfe9957['_unhandledRejectionFn'](_0x479cff['_value']);

});
for(var _0x2fd0e2=0x0,_0x99105e=_0x479cff['_deferreds']['length'];
_0x99105e>_0x2fd0e2;
_0x2fd0e2++)_0x1a67de(_0x479cff,_0x479cff['_deferreds'][_0x2fd0e2]);
_0x479cff['_deferreds']=null;

}function _0x22f584(_0x50ad7d,_0x4c07ff){
var _0x2f0e9f=!0x1;
try{
_0x50ad7d(function(_0x1d3c22){
_0x2f0e9f||(_0x2f0e9f=!0x0,_0x4b3196(_0x4c07ff,_0x1d3c22));

},function(_0x35f597){
_0x2f0e9f||(_0x2f0e9f=!0x0,_0xac1345(_0x4c07ff,_0x35f597));

});

}catch(_0xaa9fc8){
_0x2f0e9f||(_0x2f0e9f=!0x0,_0xac1345(_0x4c07ff,_0xaa9fc8));

}
}var _0x42637b=setTimeout;
_0xfe9957['prototype']['catch']=function(_0x140e13){
return this['then'](null,_0x140e13);

},_0xfe9957['prototype']['then']=function(_0x474161,_0x2f24e0){
var _0x58038d=new this['constructor'](_0x657ae);
return _0x1a67de(this,new function(_0x5c9ee9,_0x3eac70,_0x2d3d3f){
this['onFulfilled']='function'==typeof _0x5c9ee9?_0x5c9ee9:null,this['onRejected']='function'==typeof _0x3eac70?_0x3eac70:null,this['promise']=_0x2d3d3f;

}(_0x474161,_0x2f24e0,_0x58038d)),_0x58038d;

},_0xfe9957['prototype']['finally']=_0x30ba56,_0xfe9957['all']=function(_0x12d8b0){
return new _0xfe9957(function(_0x5e64ff,_0x56f679){
function _0x403b1e(_0x3a8ad2,_0x136c4d){
try{
if(_0x136c4d&&('object'==typeof _0x136c4d||'function'==typeof _0x136c4d)){
var _0x22b57a=_0x136c4d['then'];
if('function'==typeof _0x22b57a)return void _0x22b57a['call'](_0x136c4d,function(_0x4372db){
_0x403b1e(_0x3a8ad2,_0x4372db);

},_0x56f679);

}_0x5b7a43[_0x3a8ad2]=_0x136c4d,0x0==--_0x4de30e&&_0x5e64ff(_0x5b7a43);

}catch(_0x49539f){
_0x56f679(_0x49539f);

}
}if(!_0x12d8b0||'undefined'==typeof _0x12d8b0['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x5b7a43=Array['prototype']['slice']['call'](_0x12d8b0);
if(0x0===_0x5b7a43['length'])return _0x5e64ff([]);
for(var _0x4de30e=_0x5b7a43['length'],_0x9f0d9d=0x0;
_0x5b7a43['length']>_0x9f0d9d;
_0x9f0d9d++)_0x403b1e(_0x9f0d9d,_0x5b7a43[_0x9f0d9d]);

});

},_0xfe9957['resolve']=function(_0x216297){
return _0x216297&&'object'==typeof _0x216297&&_0x216297['constructor']===_0xfe9957?_0x216297:new _0xfe9957(function(_0xc869cd){
_0xc869cd(_0x216297);

});

},_0xfe9957['reject']=function(_0x1174b9){
return new _0xfe9957(function(_0x597d64,_0x155667){
_0x155667(_0x1174b9);

});

},_0xfe9957['race']=function(_0x382e35){
return new _0xfe9957(function(_0x5d4e3a,_0x52722e){
for(var _0x2bd8f1=0x0,_0x4b28ad=_0x382e35['length'];
_0x4b28ad>_0x2bd8f1;
_0x2bd8f1++)_0x382e35[_0x2bd8f1]['then'](_0x5d4e3a,_0x52722e);

});

},_0xfe9957['_immediateFn']='function'==typeof setImmediate&&function(_0x25f3f1){
setImmediate(_0x25f3f1);

}||function(_0x37d82e){
_0x42637b(_0x37d82e,0x0);

},_0xfe9957['_unhandledRejectionFn']=function(_0x21d97d){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x21d97d);

};
var _0x5c73da=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x5c73da?_0x5c73da['Promise']['prototype']['finally']||(_0x5c73da['Promise']['prototype']['finally']=_0x30ba56):_0x5c73da['Promise']=_0xfe9957;

}),(function(){
function _0xb04986(_0x4289e6,_0x4b1ae7){
document['addEventListener']?_0x4289e6['addEventListener']('scroll',_0x4b1ae7,!0x1):_0x4289e6['attachEvent']('scroll',_0x4b1ae7);

}function _0x55f866(_0x395344){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x395344)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x5e4d0e(_0x1f8b00,_0x1598d1){
_0x1f8b00['a']['style']['cssText']='max-width:none;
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
font:'+_0x1598d1+';
';

}function _0x49c8b1(_0xfd0810){
var _0x5a4544=_0xfd0810['a']['offsetWidth'],_0x559b6e=_0x5a4544+0x64;
return _0xfd0810['f']['style']['width']=_0x559b6e+'px',_0xfd0810['c']['scrollLeft']=_0x559b6e,_0xfd0810['b']['scrollLeft']=_0xfd0810['b']['scrollWidth']+0x64,_0xfd0810['g']!==_0x5a4544?(_0xfd0810['g']=_0x5a4544,!0x0):!0x1;

}function _0x48bdb8(_0x5ea169,_0x4529f0){
function _0x18fec6(){
var _0x223428=_0x16c0ca;
_0x49c8b1(_0x223428)&&_0x223428['a']['parentNode']&&_0x4529f0(_0x223428['g']);

}var _0x16c0ca=_0x5ea169;
_0xb04986(_0x5ea169['b'],_0x18fec6),_0xb04986(_0x5ea169['c'],_0x18fec6),_0x49c8b1(_0x5ea169);

}function _0x13ef76(_0x2c71ce,_0x2b9e12){
var _0x55a9d8=_0x2b9e12||{

};
this['family']=_0x2c71ce,this['style']=_0x55a9d8['style']||'normal',this['weight']=_0x55a9d8['weight']||'normal',this['stretch']=_0x55a9d8['stretch']||'normal';

}function _0x38be6e(){
return null===_0x14ba8d&&(_0x14ba8d=!!document['fonts']),_0x14ba8d;

}function _0x1a4235(){
if(null===_0x59422b){
var _0xd9dca2=document['createElement']('div');
try{
_0xd9dca2['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x1eb2ae){

}_0x59422b=''!==_0xd9dca2['style']['font'];

}return _0x59422b;

}function _0x5930eb(_0x4fd68d,_0x33be0f){
return[_0x4fd68d['style'],_0x4fd68d['weight'],_0x1a4235()?_0x4fd68d['stretch']:'','100px',_0x33be0f]['join']('\x20');

}var _0x4d428f=null,_0x4fa6fe=null,_0x59422b=null,_0x14ba8d=null;
_0x13ef76['prototype']['load']=function(_0x44a904,_0x1b9e2e){
var _0xfb1e03=this,_0x23c755=_0x44a904||'BESbswy',_0x28aa40=0x0,_0x55ae3d=_0x1b9e2e||0xbb8,_0x292e69=new Date()['getTime']();
return new Promise(function(_0x167b5d,_0x3781b3){
var _0x5a8752;
if(_0x5a8752=_0x38be6e())null===_0x4fa6fe&&(_0x38be6e()&&/Apple/['test'](window['navigator']['vendor'])?(_0x5a8752=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x4fa6fe=!!_0x5a8752&&0x25b>parseInt(_0x5a8752[0x1],0xa)):_0x4fa6fe=!0x1),_0x5a8752=!_0x4fa6fe;
if(_0x5a8752){
_0x5a8752=new Promise(function(_0x66f2ec,_0x53b416){
function _0x522db6(){
new Date()['getTime']()-_0x292e69>=_0x55ae3d?_0x53b416(Error(''+_0x55ae3d+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x5930eb(_0xfb1e03,'\x22'+_0xfb1e03['family']+'\x22'),_0x23c755)['then'](function(_0x46cc7f){
0x1<=_0x46cc7f['length']?_0x66f2ec():setTimeout(_0x522db6,0x19);

},_0x53b416);

}_0x522db6();

});
var _0x54886e=new Promise(function(_0x2899d5,_0x38ecf3){
_0x28aa40=setTimeout(function(){
_0x38ecf3(Error(''+_0x55ae3d+'ms\x20timeout\x20exceeded'));

},_0x55ae3d);

});
Promise['race']([_0x54886e,_0x5a8752])['then'](function(){
clearTimeout(_0x28aa40),_0x167b5d(_0xfb1e03);

},_0x3781b3);

}else{
var _0x315e97=function(){
function _0x1ff2f2(){
var _0x46d13f;
if(_0x46d13f=-0x1!=_0x154ef5&&-0x1!=_0x5e457f||-0x1!=_0x154ef5&&-0x1!=_0x5e8a0c||-0x1!=_0x5e457f&&-0x1!=_0x5e8a0c)(_0x46d13f=_0x154ef5!=_0x5e457f&&_0x154ef5!=_0x5e8a0c&&_0x5e457f!=_0x5e8a0c)||(null===_0x4d428f&&(_0x46d13f=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x4d428f=!!_0x46d13f&&(0x218>parseInt(_0x46d13f[0x1],0xa)||0x218===parseInt(_0x46d13f[0x1],0xa)&&0xb>=parseInt(_0x46d13f[0x2],0xa))),_0x46d13f=_0x4d428f&&(_0x154ef5==_0x2b0c4b&&_0x5e457f==_0x2b0c4b&&_0x5e8a0c==_0x2b0c4b||_0x154ef5==_0x1fa281&&_0x5e457f==_0x1fa281&&_0x5e8a0c==_0x1fa281||_0x154ef5==_0xf5f7b7&&_0x5e457f==_0xf5f7b7&&_0x5e8a0c==_0xf5f7b7)),_0x46d13f=!_0x46d13f;
_0x46d13f&&(_0x270996['parentNode']&&_0x270996['parentNode']['removeChild'](_0x270996),clearTimeout(_0x28aa40),_0x167b5d(_0xfb1e03));

}function _0xf0e66e(){
if(new Date()['getTime']()-_0x292e69>=_0x55ae3d)_0x270996['parentNode']&&_0x270996['parentNode']['removeChild'](_0x270996),_0x3781b3(Error(''+_0x55ae3d+'ms\x20timeout\x20exceeded'));
else{
var _0x358936=document['hidden'];
if(!0x0===_0x358936||void 0x0===_0x358936)_0x154ef5=_0x7c8633['a']['offsetWidth'],_0x5e457f=_0x5a89ff['a']['offsetWidth'],_0x5e8a0c=_0x175670['a']['offsetWidth'],_0x1ff2f2();
_0x28aa40=setTimeout(_0xf0e66e,0x32);

}
}var _0x7c8633=new _0x55f866(_0x23c755),_0x5a89ff=new _0x55f866(_0x23c755),_0x175670=new _0x55f866(_0x23c755),_0x154ef5=-0x1,_0x5e457f=-0x1,_0x5e8a0c=-0x1,_0x2b0c4b=-0x1,_0x1fa281=-0x1,_0xf5f7b7=-0x1,_0x270996=document['createElement']('div');
_0x270996['dir']='ltr',_0x5e4d0e(_0x7c8633,_0x5930eb(_0xfb1e03,'sans-serif')),_0x5e4d0e(_0x5a89ff,_0x5930eb(_0xfb1e03,'serif')),_0x5e4d0e(_0x175670,_0x5930eb(_0xfb1e03,'monospace')),_0x270996['appendChild'](_0x7c8633['a']),_0x270996['appendChild'](_0x5a89ff['a']),_0x270996['appendChild'](_0x175670['a']),document['body']['appendChild'](_0x270996),_0x2b0c4b=_0x7c8633['a']['offsetWidth'],_0x1fa281=_0x5a89ff['a']['offsetWidth'],_0xf5f7b7=_0x175670['a']['offsetWidth'],_0xf0e66e(),_0x48bdb8(_0x7c8633,function(_0x5a6884){
_0x154ef5=_0x5a6884,_0x1ff2f2();

}),_0x5e4d0e(_0x7c8633,_0x5930eb(_0xfb1e03,'\x22'+_0xfb1e03['family']+'\x22,sans-serif')),_0x48bdb8(_0x5a89ff,function(_0x4ec0f1){
_0x5e457f=_0x4ec0f1,_0x1ff2f2();

}),_0x5e4d0e(_0x5a89ff,_0x5930eb(_0xfb1e03,'\x22'+_0xfb1e03['family']+'\x22,serif')),_0x48bdb8(_0x175670,function(_0x35a533){
_0x5e8a0c=_0x35a533,_0x1ff2f2();

}),_0x5e4d0e(_0x175670,_0x5930eb(_0xfb1e03,'\x22'+_0xfb1e03['family']+'\x22,monospace'));

};
document['body']?_0x315e97():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x342aed(){
document['removeEventListener']('DOMContentLoaded',_0x342aed),_0x315e97();

}):document['attachEvent']('onreadystatechange',function _0x46489c(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x46489c),_0x315e97();

});

}
});

},'object'===typeof module?module['exports']=_0x13ef76:(window['FontFaceObserver']=_0x13ef76,window['FontFaceObserver']['prototype']['load']=_0x13ef76['prototype']['load']);

}()),function(_0x34d81b){
var _0x547089=(function(){
var _0x3a75e6=!![];
return function(_0x4107f3,_0x382ad6){
var _0x116c0e=_0x3a75e6?function(){
if(_0x382ad6){
var _0x1c5723=_0x382ad6['apply'](_0x4107f3,arguments);
return _0x382ad6=null,_0x1c5723;

}
}:function(){

};
return _0x3a75e6=![],_0x116c0e;

};

}()),_0x3eb022=_0x547089(this,function(){
var _0x404c48=function(){
var _0x5e029c;
try{
_0x5e029c=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x5ad069){
_0x5e029c=window;

}return _0x5e029c;

},_0xe98c85=_0x404c48(),_0x154b8b=_0xe98c85['console']=_0xe98c85['console']||{

},_0x48623b=['log','warn','info','error','exception','table','trace'];
for(var _0x2e816=0x0;
_0x2e816<_0x48623b['length'];
_0x2e816++){
var _0xad8bf7=_0x547089['constructor']['prototype']['bind'](_0x547089),_0x17a9a8=_0x48623b[_0x2e816],_0x2f2134=_0x154b8b[_0x17a9a8]||_0xad8bf7;
_0xad8bf7['__proto__']=_0x547089['bind'](_0x547089),_0xad8bf7['toString']=_0x2f2134['toString']['bind'](_0x2f2134),_0x154b8b[_0x17a9a8]=_0xad8bf7;

}
});
_0x3eb022(),Number['prototype']['map']=function(_0x43d1e1,_0x3dad3f,_0x59c0be,_0x266e46){
return _0x59c0be+(_0x266e46-_0x59c0be)*((this-_0x43d1e1)/(_0x3dad3f-_0x43d1e1));

},Number['prototype']['limit']=function(_0x234bc6,_0x468ab8){
return Math['min'](_0x468ab8,Math['max'](_0x234bc6,this));

},Number['prototype']['round']=function(_0x187dc6){
return _0x187dc6=Math['pow'](0xa,_0x187dc6||0x0),Math['round'](this*_0x187dc6)/_0x187dc6;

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

},Array['prototype']['erase']=function(_0x2f7c61){
for(var _0x34b158=this['length'];
_0x34b158--;
)this[_0x34b158]===_0x2f7c61&&this['splice'](_0x34b158,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x65abac){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x3b5e50=Array['prototype']['slice']['call'](arguments,0x1),_0x2197a1=this,_0x310fdf=function(){

},_0x5f5b64=function(){
return _0x2197a1['apply'](this instanceof _0x310fdf&&_0x65abac?this:_0x65abac,_0x3b5e50['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x310fdf['prototype']=this['prototype'],_0x5f5b64['prototype']=new _0x310fdf(),_0x5f5b64;

},_0x34d81b['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x34d81b,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x34d81b['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x5d4176){
return'#'==_0x5d4176['charAt'](0x0)?document['getElementById'](_0x5d4176['substr'](0x1)):document['getElementsByTagName'](_0x5d4176);

},'$new':function(_0x49d737){
return document['createElement'](_0x49d737);

},'copy':function(_0x1bfc01){
if(!_0x1bfc01||'object'!=typeof _0x1bfc01||_0x1bfc01 instanceof HTMLElement||_0x1bfc01 instanceof ig['Class'])return _0x1bfc01;
if(_0x1bfc01 instanceof Array){
for(var _0x362415=[],_0x235f15=0x0,_0x2a2357=_0x1bfc01['length'];
_0x235f15<_0x2a2357;
_0x235f15++)_0x362415[_0x235f15]=ig['copy'](_0x1bfc01[_0x235f15]);

}else{
for(_0x235f15 in(_0x362415={

},_0x1bfc01))_0x362415[_0x235f15]=ig['copy'](_0x1bfc01[_0x235f15]);

}return _0x362415;

},'merge':function(_0x401b32,_0x1408d3){
for(var _0x3c83b5 in _0x1408d3){
var _0x36742a=_0x1408d3[_0x3c83b5];
if('object'!=typeof _0x36742a||_0x36742a instanceof HTMLElement||_0x36742a instanceof ig['Class']||null===_0x36742a)_0x401b32[_0x3c83b5]=_0x36742a;
else{
if(!_0x401b32[_0x3c83b5]||'object'!=typeof _0x401b32[_0x3c83b5])_0x401b32[_0x3c83b5]=_0x36742a instanceof Array?[]:{

};
ig['merge'](_0x401b32[_0x3c83b5],_0x36742a);

}
}return _0x401b32;

},'ksort':function(_0x47690e){
if(!_0x47690e||'object'!=typeof _0x47690e)return[];
var _0x58e28d=[],_0x3fe49c=[],_0x4375c8;
for(_0x4375c8 in _0x47690e)_0x58e28d['push'](_0x4375c8);
_0x58e28d['sort']();
for(_0x4375c8=0x0;
_0x4375c8<_0x58e28d['length'];
_0x4375c8++)_0x3fe49c['push'](_0x47690e[_0x58e28d[_0x4375c8]]);
return _0x3fe49c;

},'setVendorAttribute':function(_0x161e8f,_0x1bd846,_0x51a0f8){
var _0x5c3d70=_0x1bd846['charAt'](0x0)['toUpperCase']()+_0x1bd846['substr'](0x1);
_0x161e8f[_0x1bd846]='undefined'!==typeof _0x161e8f['imageSmoothingEnabled']?_0x161e8f['ms'+_0x5c3d70]=_0x161e8f['moz'+_0x5c3d70]=_0x161e8f['o'+_0x5c3d70]=_0x51a0f8:_0x161e8f['ms'+_0x5c3d70]=_0x161e8f['moz'+_0x5c3d70]=_0x161e8f['webkit'+_0x5c3d70]=_0x161e8f['o'+_0x5c3d70]=_0x51a0f8;

},'getVendorAttribute':function(_0x5a064c,_0x2dc75b){
var _0x259f09=_0x2dc75b['charAt'](0x0)['toUpperCase']()+_0x2dc75b['substr'](0x1);
return'undefined'!==typeof _0x5a064c['imageSmoothingEnabled']?_0x5a064c[_0x2dc75b]||_0x5a064c['ms'+_0x259f09]||_0x5a064c['moz'+_0x259f09]||_0x5a064c['o'+_0x259f09]:_0x5a064c[_0x2dc75b]||_0x5a064c['ms'+_0x259f09]||_0x5a064c['moz'+_0x259f09]||_0x5a064c['webkit'+_0x259f09]||_0x5a064c['o'+_0x259f09];

},'normalizeVendorAttribute':function(_0x3d4f9e,_0x397a75){
var _0x20eb74=ig['getVendorAttribute'](_0x3d4f9e,_0x397a75);
!_0x3d4f9e[_0x397a75]&&_0x20eb74&&(_0x3d4f9e[_0x397a75]=_0x20eb74);

},'getImagePixels':function(_0x159e46,_0x42a6f4,_0x9d847e,_0x4db808,_0x31bb43){
var _0x5e077d=ig['$new']('canvas');
_0x5e077d['width']=_0x159e46['width'],_0x5e077d['height']=_0x159e46['height'];
var _0x1baf5e=_0x5e077d['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x5e077d,_0x1baf5e);
var _0x10809a=ig['getVendorAttribute'](_0x1baf5e,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x1baf5e,'getImageDataHD');
var _0x42f25d=_0x159e46['width']/_0x10809a,_0xd30daf=_0x159e46['height']/_0x10809a;
return _0x5e077d['width']=Math['ceil'](_0x42f25d),_0x5e077d['height']=Math['ceil'](_0xd30daf),_0x1baf5e['drawImage'](_0x159e46,0x0,0x0,_0x42f25d,_0xd30daf),0x1===_0x10809a?_0x1baf5e['getImageData'](_0x42a6f4,_0x9d847e,_0x4db808,_0x31bb43):_0x1baf5e['getImageDataHD'](_0x42a6f4,_0x9d847e,_0x4db808,_0x31bb43);

},'module':function(_0x53fa54){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x53fa54]&&ig['modules'][_0x53fa54]['body'])throw'Module\x20\x27'+_0x53fa54+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x53fa54,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x53fa54]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x14a699){
ig['_current']['body']=_0x14a699,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x4b7cc7){
ig['resources']['push'](_0x4b7cc7);

},'setNocache':function(_0x2b260a){
ig['nocache']=_0x2b260a?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x450ae1,_0x5c29b9){
ig['modules'][_0x450ae1]={
'name':_0x450ae1,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x19ae27=ig['prefix']+ig['lib']+_0x450ae1['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x102781=ig['$new']('script');
_0x102781['type']='text/javascript',_0x102781['src']=_0x19ae27,_0x102781['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x102781['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x450ae1+'\x20at\x20'+_0x19ae27+'\x20required\x20from\x20'+_0x5c29b9;

},ig['$']('head')[0x0]['appendChild'](_0x102781);

},'_execModules':function(){
for(var _0x34f821=!0x1,_0x203ef1=0x0;
_0x203ef1<ig['_loadQueue']['length'];
_0x203ef1++){
for(var _0x5f0e48=ig['_loadQueue'][_0x203ef1],_0x11d3f1=!0x0,_0x10294b=0x0;
_0x10294b<_0x5f0e48['requires']['length'];
_0x10294b++){
var _0x5d4756=_0x5f0e48['requires'][_0x10294b];
ig['modules'][_0x5d4756]?ig['modules'][_0x5d4756]['loaded']||(_0x11d3f1=!0x1):(_0x11d3f1=!0x1,ig['_loadScript'](_0x5d4756,_0x5f0e48['name']));

}_0x11d3f1&&_0x5f0e48['body']&&(ig['_loadQueue']['splice'](_0x203ef1,0x1),_0x5f0e48['loaded']=!0x0,_0x5f0e48['body'](),_0x34f821=!0x0,_0x203ef1--);

}if(_0x34f821)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x34f821=[];
for(_0x203ef1=0x0;
_0x203ef1<ig['_loadQueue']['length'];
_0x203ef1++){
_0x11d3f1=[],_0x5d4756=ig['_loadQueue'][_0x203ef1]['requires'];
for(_0x10294b=0x0;
_0x10294b<_0x5d4756['length'];
_0x10294b++)_0x5f0e48=ig['modules'][_0x5d4756[_0x10294b]],(!_0x5f0e48||!_0x5f0e48['loaded'])&&_0x11d3f1['push'](_0x5d4756[_0x10294b]);
_0x34f821['push'](ig['_loadQueue'][_0x203ef1]['name']+'\x20(requires:\x20'+_0x11d3f1['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x34f821['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x34d81b['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x34d81b['innerWidth'],'height':_0x34d81b['innerHeight']
},ig['ua']['screen']={
'width':_0x34d81b['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x34d81b['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x34d81b||_0x34d81b['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x34d81b['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x34d81b,'requestAnimationFrame');
if(_0x34d81b['requestAnimationFrame']){
var _0x60b86d=0x1,_0x4cc0e0={

};
_0x34d81b['ig']['setAnimation']=function(_0x7a39bc){
var _0x331836=_0x60b86d++;
_0x4cc0e0[_0x331836]=!0x0;
var _0x25679f=function(){
_0x4cc0e0[_0x331836]&&(_0x34d81b['requestAnimationFrame'](_0x25679f),_0x7a39bc());

};
return _0x34d81b['requestAnimationFrame'](_0x25679f),_0x331836;

},_0x34d81b['ig']['clearAnimation']=function(_0x3d6d17){
delete _0x4cc0e0[_0x3d6d17];

};

}else _0x34d81b['ig']['setAnimation']=function(_0x5b134e){
return _0x34d81b['setInterval'](_0x5b134e,0x3e8/0x3c);

},_0x34d81b['ig']['clearAnimation']=function(_0xa7ea40){
_0x34d81b['clearInterval'](_0xa7ea40);

};
var _0x30e9f3=!0x1,_0x4f0688=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0xfdfdf=0x0;
_0x34d81b['ig']['Class']=function(){

};
var _0x36e767=function(_0x42e8f5){
var _0x4cc3ef=this['prototype'],_0x37ef94={

},_0x4d5531;
for(_0x4d5531 in _0x42e8f5)'function'==typeof _0x42e8f5[_0x4d5531]&&'function'==typeof _0x4cc3ef[_0x4d5531]&&_0x4f0688['test'](_0x42e8f5[_0x4d5531])?(_0x37ef94[_0x4d5531]=_0x4cc3ef[_0x4d5531],_0x4cc3ef[_0x4d5531]=function(_0x296acf,_0x5653cb){
return function(){
var _0x359c41=this['parent'];
this['parent']=_0x37ef94[_0x296acf];
var _0x1b1d6d=_0x5653cb['apply'](this,arguments);
return this['parent']=_0x359c41,_0x1b1d6d;

};

}(_0x4d5531,_0x42e8f5[_0x4d5531])):_0x4cc3ef[_0x4d5531]=_0x42e8f5[_0x4d5531];

};
_0x34d81b['ig']['Class']['extend']=function(_0x900d5a){
function _0x529c8d(){
if(!_0x30e9f3){
if(this['staticInstantiate']){
var _0x2ee43f=this['staticInstantiate']['apply'](this,arguments);
if(_0x2ee43f)return _0x2ee43f;

}for(var _0x596679 in this)'object'==typeof this[_0x596679]&&(this[_0x596679]=ig['copy'](this[_0x596679]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x7abf64=this['prototype'];
_0x30e9f3=!0x0;
var _0x25350e=new this();
_0x30e9f3=!0x1;
for(var _0x2b1eba in _0x900d5a)_0x25350e[_0x2b1eba]='function'==typeof _0x900d5a[_0x2b1eba]&&'function'==typeof _0x7abf64[_0x2b1eba]&&_0x4f0688['test'](_0x900d5a[_0x2b1eba])?function(_0x54e1a7,_0x5ca4df){
return function(){
var _0x301c8d=this['parent'];
this['parent']=_0x7abf64[_0x54e1a7];
var _0x1467eb=_0x5ca4df['apply'](this,arguments);
return this['parent']=_0x301c8d,_0x1467eb;

};

}(_0x2b1eba,_0x900d5a[_0x2b1eba]):_0x900d5a[_0x2b1eba];
return _0x529c8d['prototype']=_0x25350e,_0x529c8d['prototype']['constructor']=_0x529c8d,_0x529c8d['extend']=_0x34d81b['ig']['Class']['extend'],_0x529c8d['inject']=_0x36e767,_0x529c8d['classId']=_0x25350e['classId']=++_0xfdfdf,_0x529c8d;

},_0x34d81b['ImpactMixin']&&ig['merge'](ig,_0x34d81b['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x2a874b){
return ig['Image']['cache'][_0x2a874b]||null;

},'init':function(_0x121129){
this['path']=_0x121129,this['load']();

},'load':function(_0xb7800a){
this['loaded']?_0xb7800a&&_0xb7800a(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0xb7800a||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x4b6766){
var _0x4a2811=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x388bdc=this['width']*_0x4b6766,_0x5b5439=this['height']*_0x4b6766,_0xc8fc43=ig['$new']('canvas');
_0xc8fc43['width']=_0x388bdc,_0xc8fc43['height']=_0x5b5439;
for(var _0x14e29b=_0xc8fc43['getContext']('2d'),_0x3ba5bd=_0x14e29b['getImageData'](0x0,0x0,_0x388bdc,_0x5b5439),_0x182da4=0x0;
_0x182da4<_0x5b5439;
_0x182da4++)for(var _0x1b2d72=0x0;
_0x1b2d72<_0x388bdc;
_0x1b2d72++){
var _0x2b4460=0x4*(Math['floor'](_0x182da4/_0x4b6766)*this['width']+Math['floor'](_0x1b2d72/_0x4b6766)),_0x645c05=0x4*(_0x182da4*_0x388bdc+_0x1b2d72);
_0x3ba5bd['data'][_0x645c05]=_0x4a2811['data'][_0x2b4460],_0x3ba5bd['data'][_0x645c05+0x1]=_0x4a2811['data'][_0x2b4460+0x1],_0x3ba5bd['data'][_0x645c05+0x2]=_0x4a2811['data'][_0x2b4460+0x2],_0x3ba5bd['data'][_0x645c05+0x3]=_0x4a2811['data'][_0x2b4460+0x3];

}_0x14e29b['putImageData'](_0x3ba5bd,0x0,0x0),this['data']=_0xc8fc43;

},'draw':function(_0x13557b,_0x587784,_0x4964b2,_0x32830f,_0x398dc5,_0x244337){
if(this['loaded']){
var _0x1a8a43=ig['system']['scale'];
_0x398dc5=(_0x398dc5?_0x398dc5:this['width'])*_0x1a8a43,_0x244337=(_0x244337?_0x244337:this['height'])*_0x1a8a43,ig['system']['context']['drawImage'](this['data'],_0x4964b2?_0x4964b2*_0x1a8a43:0x0,_0x32830f?_0x32830f*_0x1a8a43:0x0,_0x398dc5,_0x244337,ig['system']['getDrawPos'](_0x13557b),ig['system']['getDrawPos'](_0x587784),_0x398dc5,_0x244337),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x2af0a3,_0x3f8a5a,_0x16ab2c,_0xae300e,_0x103037,_0x5e4f35,_0x506aba,_0x2b6acf){
_0x103037=_0x103037?_0x103037:_0xae300e;
if(this['loaded']&&!(_0xae300e>this['width']||_0x103037>this['height'])){
var _0x14e0cc=ig['system']['scale'];
_0x2b6acf=_0x2b6acf?_0x2b6acf:0x1;
var _0x43371a=Math['floor'](_0xae300e*_0x14e0cc),_0x5e1897=Math['floor'](_0x103037*_0x14e0cc),_0x5a9291=_0x5e4f35?-0x1:0x1,_0x196161=_0x506aba?-0x1:0x1;
if(_0x5e4f35||_0x506aba)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x5a9291,_0x196161);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x16ab2c*_0xae300e)%this['width']*_0x14e0cc,Math['floor'](_0x16ab2c*_0xae300e/this['width'])*_0x103037*_0x14e0cc,_0x43371a,_0x5e1897,ig['system']['getDrawPos'](_0x2af0a3)*_0x5a9291-(_0x5e4f35?_0x43371a*_0x2b6acf:0x0),ig['system']['getDrawPos'](_0x3f8a5a)*_0x196161-(_0x506aba?_0x5e1897*_0x2b6acf:0x0),_0x43371a*_0x2b6acf,_0x5e1897*_0x2b6acf),(_0x5e4f35||_0x506aba)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x4d0175 in ig['Image']['cache'])ig['Image']['cache'][_0x4d0175]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x3b8fed){
this['_loadMetrics'](this['data']),this['parent'](_0x3b8fed);

},'widthForString':function(_0x43df4a){
if(-0x1!==_0x43df4a['indexOf']('\x0a')){
_0x43df4a=_0x43df4a['split']('\x0a');
for(var _0x4a7165=0x0,_0x349314=0x0;
_0x349314<_0x43df4a['length'];
_0x349314++)_0x4a7165=Math['max'](_0x4a7165,this['_widthForLine'](_0x43df4a[_0x349314]));
return _0x4a7165;

}return this['_widthForLine'](_0x43df4a);

},'_widthForLine':function(_0x573240){
for(var _0x36c5de=0x0,_0x435671=0x0;
_0x435671<_0x573240['length'];
_0x435671++)_0x36c5de+=this['widthMap'][_0x573240['charCodeAt'](_0x435671)-this['firstChar']]+this['letterSpacing'];
return _0x36c5de;

},'heightForString':function(_0x290ee5){
return _0x290ee5['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x3ff884,_0x1af55e,_0x534d12,_0x474972){
'string'!=typeof _0x3ff884&&(_0x3ff884=_0x3ff884['toString']());
if(-0x1!==_0x3ff884['indexOf']('\x0a')){
_0x3ff884=_0x3ff884['split']('\x0a');
for(var _0x481023=this['height']+this['lineSpacing'],_0xa394e7=0x0;
_0xa394e7<_0x3ff884['length'];
_0xa394e7++)this['draw'](_0x3ff884[_0xa394e7],_0x1af55e,_0x534d12+_0xa394e7*_0x481023,_0x474972);

}else{
if(_0x474972==ig['Font']['ALIGN']['RIGHT']||_0x474972==ig['Font']['ALIGN']['CENTER'])_0xa394e7=this['_widthForLine'](_0x3ff884),_0x1af55e-=_0x474972==ig['Font']['ALIGN']['CENTER']?_0xa394e7/0x2:_0xa394e7;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0xa394e7=0x0;
_0xa394e7<_0x3ff884['length'];
_0xa394e7++)_0x474972=_0x3ff884['charCodeAt'](_0xa394e7),_0x1af55e+=this['_drawChar'](_0x474972-this['firstChar'],_0x1af55e,_0x534d12);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x3ff884['length'];

}
},'_drawChar':function(_0x148a3a,_0x363120,_0x3cfaad){
if(!this['loaded']||0x0>_0x148a3a||_0x148a3a>=this['indices']['length'])return 0x0;
var _0x3f9838=ig['system']['scale'],_0x3e2d8a=this['widthMap'][_0x148a3a]*_0x3f9838,_0x1cc5fd=(this['height']-0x2)*_0x3f9838;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x148a3a]*_0x3f9838,0x0,_0x3e2d8a,_0x1cc5fd,ig['system']['getDrawPos'](_0x363120),ig['system']['getDrawPos'](_0x3cfaad),_0x3e2d8a,_0x1cc5fd),this['widthMap'][_0x148a3a]+this['letterSpacing'];

},'_loadMetrics':function(_0x35b9c9){
this['height']=_0x35b9c9['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x343e2f=ig['getImagePixels'](_0x35b9c9,0x0,_0x35b9c9['height']-0x1,_0x35b9c9['width'],0x1),_0x2b008c=0x0,_0x4f6f70=0x0,_0x1989c8=0x0;
_0x1989c8<_0x35b9c9['width'];
_0x1989c8++){
var _0x33ebfb=0x4*_0x1989c8+0x3;
0x7f<_0x343e2f['data'][_0x33ebfb]?_0x4f6f70++:0x80>_0x343e2f['data'][_0x33ebfb]&&_0x4f6f70&&(this['widthMap']['push'](_0x4f6f70),this['indices']['push'](_0x1989c8-_0x4f6f70),_0x2b008c++,_0x4f6f70=0x0);

}this['widthMap']['push'](_0x4f6f70),this['indices']['push'](_0x1989c8-_0x4f6f70);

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
for(var _0x5cf277=new Audio(),_0x3a63b6=0x0;
_0x3a63b6<ig['Sound']['use']['length'];
_0x3a63b6++){
var _0x1e42ab=ig['Sound']['use'][_0x3a63b6];
if(_0x5cf277['canPlayType'](_0x1e42ab['mime'])){
this['format']=_0x1e42ab;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x32edeb,_0x49be90,_0x6be1ef){
var _0x58d658=ig['prefix']+_0x32edeb['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x32edeb]){
if(_0x49be90&&this['clips'][_0x32edeb]['length']<ig['Sound']['channels'])for(_0x49be90=this['clips'][_0x32edeb]['length'];
_0x49be90<ig['Sound']['channels'];
_0x49be90++){
var _0x419e39=new Audio(_0x58d658);
_0x419e39['load'](),this['clips'][_0x32edeb]['push'](_0x419e39);

}return this['clips'][_0x32edeb][0x0];

}var _0x48427e=new Audio(_0x58d658);
_0x6be1ef&&(_0x48427e['addEventListener']('canplaythrough',function _0x4a2b9c(_0x46ad2f){
_0x48427e['removeEventListener']('canplaythrough',_0x4a2b9c,!0x1),_0x6be1ef(_0x32edeb,!0x0,_0x46ad2f);

},!0x1),_0x48427e['addEventListener']('error',function(_0x39b899){
_0x6be1ef(_0x32edeb,!0x1,_0x39b899);

},!0x1)),_0x48427e['preload']='auto',_0x48427e['load'](),this['clips'][_0x32edeb]=[_0x48427e];
if(_0x49be90){
for(_0x49be90=0x1;
_0x49be90<ig['Sound']['channels'];
_0x49be90++)_0x419e39=new Audio(_0x58d658),_0x419e39['load'](),this['clips'][_0x32edeb]['push'](_0x419e39);

}return _0x48427e;

},'get':function(_0x433b26){
_0x433b26=this['clips'][_0x433b26];
for(var _0x2f8848=0x0,_0x264189;
_0x264189=_0x433b26[_0x2f8848++];
)if(_0x264189['paused']||_0x264189['ended'])return _0x264189['ended']&&(_0x264189['currentTime']=0x0),_0x264189;
return _0x433b26[0x0]['pause'](),_0x433b26[0x0]['currentTime']=0x0,_0x433b26[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x5e4f7a,_0x52a5fb){
if(ig['Sound']['enabled']){
var _0x4d1e76=ig['soundManager']['load'](_0x5e4f7a instanceof ig['Sound']?_0x5e4f7a['path']:_0x5e4f7a,!0x1);
_0x4d1e76['loop']=this['_loop'],_0x4d1e76['volume']=this['_volume'],_0x4d1e76['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x4d1e76),_0x52a5fb&&(this['namedTracks'][_0x52a5fb]=_0x4d1e76),this['currentTrack']||(this['currentTrack']=_0x4d1e76);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x323248){
if(_0x323248&&this['namedTracks'][_0x323248])_0x323248=this['namedTracks'][_0x323248],_0x323248!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x323248);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x4a1029){
this['_loop']=_0x4a1029;
for(var _0x41cfbf in this['tracks'])this['tracks'][_0x41cfbf]['loop']=_0x4a1029;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x4a8d3b){
this['_volume']=_0x4a8d3b['limit'](0x0,0x1);
for(var _0x15ce6a in this['tracks'])this['tracks'][_0x15ce6a]['volume']=this['_volume'];

},'fadeOut':function(_0x36ab17){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x36ab17),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x488fdf=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x488fdf?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x488fdf;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x17d6ce,_0x2ecce6){
this['path']=_0x17d6ce,this['multiChannel']=!0x1!==_0x2ecce6,this['load']();

},'load':function(_0x59e712){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x59e712):ig['addResource'](this):_0x59e712&&_0x59e712(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x19f34c,_0x1f3807){
this['gameClass']=_0x19f34c,this['resources']=_0x1f3807,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x39a145=0x0;
_0x39a145<this['resources']['length'];
_0x39a145++)this['_unloaded']['push'](this['resources'][_0x39a145]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x53f336=0x0;
_0x53f336<this['resources']['length'];
_0x53f336++)this['loadResource'](this['resources'][_0x53f336]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x4281b0){
_0x4281b0['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x5d5bab,_0x5207ab){
if(_0x5207ab)this['_unloaded']['erase'](_0x5d5bab);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x5d5bab;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x164d1e){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x164d1e||0x0;

},'set':function(_0x1828ef){
this['target']=_0x1828ef||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x5b820b=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x5b820b;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0xc86ed3=Date['now']();
ig['Timer']['time']+=Math['min']((_0xc86ed3-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0xc86ed3;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x5ddc66,_0x2eacdc,_0xd3062f,_0x41bb69,_0x54c7ca){
this['fps']=_0x2eacdc,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x5ddc66),this['resize'](_0xd3062f,_0x41bb69,_0x54c7ca),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x1a7e54,_0x8d730c,_0x4ad912){
this['width']=_0x1a7e54,this['height']=_0x8d730c,this['scale']=_0x4ad912||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x25421e){
this['running']?this['newGameClass']=_0x25421e:this['setGameNow'](_0x25421e);

},'setGameNow':function(_0x40d46f){
ig['game']=new _0x40d46f(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x51f5b8){
if('function'==typeof _0x51f5b8['run'])this['delegate']=_0x51f5b8,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x2a4e5e){
this['context']['fillStyle']=_0x2a4e5e,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x484c79){
return Math['round'](_0x484c79)*this['scale'];

},'SMOOTH':function(_0x45bc48){
return Math['round'](_0x45bc48*this['scale']);

},'SUBPIXEL':function(_0x33aa13){
return _0x33aa13*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x37483e,_0x2065c7){
ig['setVendorAttribute'](_0x2065c7,'imageSmoothingEnabled',!0x1),_0x37483e['style']['imageRendering']='-moz-crisp-edges',_0x37483e['style']['imageRendering']='-o-crisp-edges',_0x37483e['style']['imageRendering']='-webkit-optimize-contrast',_0x37483e['style']['imageRendering']='crisp-edges',_0x37483e['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x471421,_0xd398aa){
ig['setVendorAttribute'](_0xd398aa,'imageSmoothingEnabled',!0x0),_0x471421['style']['imageRendering']='',_0x471421['style']['msInterpolationMode']='';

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

},'mousewheel':function(_0x56355a){
var _0x5aeb8b=this['bindings'][0x0>_0x56355a['deltaY']?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x5aeb8b&&(this['actions'][_0x5aeb8b]=!0x0,this['presses'][_0x5aeb8b]=!0x0,this['delayedKeyup'][_0x5aeb8b]=!0x0,_0x56355a['stopPropagation'](),_0x56355a['preventDefault']());

},'mousemove':function(_0x380481){
var _0x9d5a95=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']),_0x22e909={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x22e909=ig['system']['canvas']['getBoundingClientRect']()),_0x380481=_0x380481['touches']?_0x380481['touches'][0x0]:_0x380481,this['mouse']['x']=(_0x380481['clientX']-_0x22e909['left'])/_0x9d5a95,this['mouse']['y']=(_0x380481['clientY']-_0x22e909['top'])/_0x9d5a95;

},'contextmenu':function(_0x39b128){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x39b128['stopPropagation'](),_0x39b128['preventDefault']());

},'keydown':function(_0x4b4449){
var _0x52280e=_0x4b4449['target']['tagName'];
if(!('INPUT'==_0x52280e||'TEXTAREA'==_0x52280e)){
if(_0x52280e='keydown'==_0x4b4449['type']?_0x4b4449['keyCode']:0x2==_0x4b4449['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x52280e&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0x4b4449['type']||'mousedown'==_0x4b4449['type'])&&this['mousemove'](_0x4b4449),_0x52280e=this['bindings'][_0x52280e])this['actions'][_0x52280e]=!0x0,this['locks'][_0x52280e]||(this['presses'][_0x52280e]=!0x0,this['locks'][_0x52280e]=!0x0),_0x4b4449['preventDefault']();

}
},'keyup':function(_0x5325b7){
var _0x832c2=_0x5325b7['target']['tagName'];
if(!('INPUT'==_0x832c2||'TEXTAREA'==_0x832c2)){
if(_0x832c2=this['bindings']['keyup'==_0x5325b7['type']?_0x5325b7['keyCode']:0x2==_0x5325b7['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x832c2]=!0x0,_0x5325b7['preventDefault']();

}
},'devicemotion':function(_0x4d21c6){
this['accel']=_0x4d21c6['accelerationIncludingGravity'];

},'bind':function(_0x2e98f7,_0x46ef84){
0x0>_0x2e98f7?this['initMouse']():0x0<_0x2e98f7&&this['initKeyboard'](),this['bindings'][_0x2e98f7]=_0x46ef84;

},'bindTouch':function(_0x12f50c,_0xbafba7){
var _0x513c7f=ig['$'](_0x12f50c),_0x50e197=this;
_0x513c7f['addEventListener']('touchstart',function(_0x26b881){
_0x50e197['touchStart'](_0x26b881,_0xbafba7);

},!0x1),_0x513c7f['addEventListener']('touchend',function(_0x49640a){
_0x50e197['touchEnd'](_0x49640a,_0xbafba7);

},!0x1),_0x513c7f['addEventListener']('MSPointerDown',function(_0x4ec0fd){
_0x50e197['touchStart'](_0x4ec0fd,_0xbafba7);

},!0x1),_0x513c7f['addEventListener']('MSPointerUp',function(_0x44526c){
_0x50e197['touchEnd'](_0x44526c,_0xbafba7);

},!0x1);

},'unbind':function(_0x2ae0b2){
this['delayedKeyup'][this['bindings'][_0x2ae0b2]]=!0x0,this['bindings'][_0x2ae0b2]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x31a534){
return this['actions'][_0x31a534];

},'pressed':function(_0x548a05){
return this['presses'][_0x548a05];

},'released':function(_0x19026f){
return!!this['delayedKeyup'][_0x19026f];

},'clearPressed':function(){
for(var _0x3c36d5 in this['delayedKeyup'])this['actions'][_0x3c36d5]=!0x1,this['locks'][_0x3c36d5]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x1f826a,_0x805101){
return this['actions'][_0x805101]=!0x0,this['presses'][_0x805101]=!0x0,_0x1f826a['stopPropagation'](),_0x1f826a['preventDefault'](),!0x1;

},'touchEnd':function(_0x3b307f,_0xdb08c7){
return this['delayedKeyup'][_0xdb08c7]=!0x0,_0x3b307f['stopPropagation'](),_0x3b307f['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x2a2805,_0x5c5c02,_0x21e504,_0x234139,_0xa4a936,_0x1bf0d1,_0x537dc9){
ig['system']=new ig['System'](_0x2a2805,_0x21e504,_0x234139,_0xa4a936,_0x1bf0d1||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x537dc9||ig['Loader'])(_0x5c5c02,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x1d3563,_0x41682b,_0x2f4b45){
this['width']=_0x41682b,this['height']=_0x2f4b45,this['image']=new ig['Image'](_0x1d3563);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'scale':0x1,'init':function(_0x443619,_0x117965,_0xc08ffa,_0x5087e7){
this['sheet']=_0x443619,this['pivot']={
'x':_0x443619['width']/0x2,'y':_0x443619['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x117965,this['sequence']=_0xc08ffa,this['stop']=!!_0x5087e7,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x4575d2){
this['timer']['set'](this['frameTime']*-_0x4575d2-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x385ea7=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x385ea7/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x385ea7%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x5143e7,_0xe2ca22){
var _0xdc810d=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x5143e7>ig['system']['width']||_0xe2ca22>ig['system']['height']||(0x0>_0x5143e7+_0xdc810d||0x0>_0xe2ca22+_0xdc810d)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x5143e7,_0xe2ca22,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y'],this['scale']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x5143e7+this['pivot']['x']),ig['system']['getDrawPos'](_0xe2ca22+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y'],this['scale']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x3c2cb6,_0x120e54,_0x3f38bc){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x3c2cb6,this['pos']['y']=this['last']['y']=_0x120e54,ig['merge'](this,_0x3f38bc);

},'reset':function(_0x2fd742,_0x4a657f,_0x15fe4e){
var _0x67fe2=this['constructor']['prototype'];
this['pos']['x']=_0x2fd742,this['pos']['y']=_0x4a657f,this['last']['x']=_0x2fd742,this['last']['y']=_0x4a657f,this['vel']['x']=_0x67fe2['vel']['x'],this['vel']['y']=_0x67fe2['vel']['y'],this['accel']['x']=_0x67fe2['accel']['x'],this['accel']['y']=_0x67fe2['accel']['y'],this['health']=_0x67fe2['health'],this['_killed']=_0x67fe2['_killed'],this['standing']=_0x67fe2['standing'],this['type']=_0x67fe2['type'],this['checkAgainst']=_0x67fe2['checkAgainst'],this['collides']=_0x67fe2['collides'],ig['merge'](this,_0x15fe4e);

},'addAnim':function(_0x1ee5bd,_0x53e27e,_0x1ea5d5,_0x97b593){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x1ee5bd+'\x20to.';
return _0x53e27e=new ig['Animation'](this['animSheet'],_0x53e27e,_0x1ea5d5,_0x97b593),this['anims'][_0x1ee5bd]=_0x53e27e,this['currentAnim']||(this['currentAnim']=_0x53e27e),_0x53e27e;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x36b079=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x36b079),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x500828,_0x40a76c,_0x49aac9,_0x441016){
return _0x40a76c?(_0x500828+_0x40a76c*ig['system']['tick'])['limit'](-_0x441016,_0x441016):_0x49aac9?(_0x40a76c=_0x49aac9*ig['system']['tick'],0x0<_0x500828-_0x40a76c?_0x500828-_0x40a76c:0x0>_0x500828+_0x40a76c?_0x500828+_0x40a76c:0x0):_0x500828['limit'](-_0x441016,_0x441016);

},'handleMovementTrace':function(_0x2973ee){
this['standing']=!0x1,_0x2973ee['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x2973ee['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x2973ee['collision']['slope']){
var _0x48be5a=_0x2973ee['collision']['slope'];
if(0x0<this['bounciness']){
var _0x7eb725=this['vel']['x']*_0x48be5a['nx']+this['vel']['y']*_0x48be5a['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x48be5a['nx']*_0x7eb725)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x48be5a['ny']*_0x7eb725)*this['bounciness'];

}else _0x7eb725=(this['vel']['x']*_0x48be5a['x']+this['vel']['y']*_0x48be5a['y'])/(_0x48be5a['x']*_0x48be5a['x']+_0x48be5a['y']*_0x48be5a['y']),this['vel']['x']=_0x48be5a['x']*_0x7eb725,this['vel']['y']=_0x48be5a['y']*_0x7eb725,_0x48be5a=Math['atan2'](_0x48be5a['x'],_0x48be5a['y']),_0x48be5a>this['slopeStanding']['min']&&_0x48be5a<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x2973ee['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0xa779e2){
this['health']-=_0xa779e2,0x0>=this['health']&&this['kill']();

},'touches':function(_0x544358){
return!(this['pos']['x']>=_0x544358['pos']['x']+_0x544358['size']['x']||this['pos']['x']+this['size']['x']<=_0x544358['pos']['x']||this['pos']['y']>=_0x544358['pos']['y']+_0x544358['size']['y']||this['pos']['y']+this['size']['y']<=_0x544358['pos']['y']);

},'distanceTo':function(_0x293cdb){
var _0x400e01=this['pos']['x']+this['size']['x']/0x2-(_0x293cdb['pos']['x']+_0x293cdb['size']['x']/0x2);
return _0x293cdb=this['pos']['y']+this['size']['y']/0x2-(_0x293cdb['pos']['y']+_0x293cdb['size']['y']/0x2),Math['sqrt'](_0x400e01*_0x400e01+_0x293cdb*_0x293cdb);

},'angleTo':function(_0x2d46ea){
return Math['atan2'](_0x2d46ea['pos']['y']+_0x2d46ea['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x2d46ea['pos']['x']+_0x2d46ea['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x1a8505,_0x48d28f){
_0x1a8505['checkAgainst']&_0x48d28f['type']&&_0x1a8505['check'](_0x48d28f),_0x48d28f['checkAgainst']&_0x1a8505['type']&&_0x48d28f['check'](_0x1a8505),_0x1a8505['collides']&&_0x48d28f['collides']&&_0x1a8505['collides']+_0x48d28f['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x1a8505,_0x48d28f);

},ig['Entity']['solveCollision']=function(_0x47fd7d,_0x4d07a8){
var _0x5d0eeb=null;
if(_0x47fd7d['collides']==ig['Entity']['COLLIDES']['LITE']||_0x4d07a8['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x5d0eeb=_0x47fd7d;
else{
if(_0x4d07a8['collides']==ig['Entity']['COLLIDES']['LITE']||_0x47fd7d['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x5d0eeb=_0x4d07a8;

}_0x47fd7d['last']['x']+_0x47fd7d['size']['x']>_0x4d07a8['last']['x']&&_0x47fd7d['last']['x']<_0x4d07a8['last']['x']+_0x4d07a8['size']['x']?(_0x47fd7d['last']['y']<_0x4d07a8['last']['y']?ig['Entity']['seperateOnYAxis'](_0x47fd7d,_0x4d07a8,_0x5d0eeb):ig['Entity']['seperateOnYAxis'](_0x4d07a8,_0x47fd7d,_0x5d0eeb),_0x47fd7d['collideWith'](_0x4d07a8,'y'),_0x4d07a8['collideWith'](_0x47fd7d,'y')):_0x47fd7d['last']['y']+_0x47fd7d['size']['y']>_0x4d07a8['last']['y']&&_0x47fd7d['last']['y']<_0x4d07a8['last']['y']+_0x4d07a8['size']['y']&&(_0x47fd7d['last']['x']<_0x4d07a8['last']['x']?ig['Entity']['seperateOnXAxis'](_0x47fd7d,_0x4d07a8,_0x5d0eeb):ig['Entity']['seperateOnXAxis'](_0x4d07a8,_0x47fd7d,_0x5d0eeb),_0x47fd7d['collideWith'](_0x4d07a8,'x'),_0x4d07a8['collideWith'](_0x47fd7d,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x3f6ddd,_0x4b1138,_0x5cb0c2){
var _0x439888=_0x3f6ddd['pos']['x']+_0x3f6ddd['size']['x']-_0x4b1138['pos']['x'];
_0x5cb0c2?(_0x5cb0c2['vel']['x']=-_0x5cb0c2['vel']['x']*_0x5cb0c2['bounciness']+(_0x3f6ddd===_0x5cb0c2?_0x4b1138:_0x3f6ddd)['vel']['x'],_0x4b1138=ig['game']['collisionMap']['trace'](_0x5cb0c2['pos']['x'],_0x5cb0c2['pos']['y'],_0x5cb0c2==_0x3f6ddd?-_0x439888:_0x439888,0x0,_0x5cb0c2['size']['x'],_0x5cb0c2['size']['y']),_0x5cb0c2['pos']['x']=_0x4b1138['pos']['x']):(_0x5cb0c2=(_0x3f6ddd['vel']['x']-_0x4b1138['vel']['x'])/0x2,_0x3f6ddd['vel']['x']=-_0x5cb0c2,_0x4b1138['vel']['x']=_0x5cb0c2,_0x5cb0c2=ig['game']['collisionMap']['trace'](_0x3f6ddd['pos']['x'],_0x3f6ddd['pos']['y'],-_0x439888/0x2,0x0,_0x3f6ddd['size']['x'],_0x3f6ddd['size']['y']),_0x3f6ddd['pos']['x']=Math['floor'](_0x5cb0c2['pos']['x']),_0x3f6ddd=ig['game']['collisionMap']['trace'](_0x4b1138['pos']['x'],_0x4b1138['pos']['y'],_0x439888/0x2,0x0,_0x4b1138['size']['x'],_0x4b1138['size']['y']),_0x4b1138['pos']['x']=Math['ceil'](_0x3f6ddd['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x5a83f6,_0x1972c4,_0x5738bd){
var _0x3a46e0=_0x5a83f6['pos']['y']+_0x5a83f6['size']['y']-_0x1972c4['pos']['y'];
if(_0x5738bd){
_0x1972c4=_0x5a83f6===_0x5738bd?_0x1972c4:_0x5a83f6,_0x5738bd['vel']['y']=-_0x5738bd['vel']['y']*_0x5738bd['bounciness']+_0x1972c4['vel']['y'];
var _0x5e10a8=0x0;
_0x5738bd==_0x5a83f6&&Math['abs'](_0x5738bd['vel']['y']-_0x1972c4['vel']['y'])<_0x5738bd['minBounceVelocity']&&(_0x5738bd['standing']=!0x0,_0x5e10a8=_0x1972c4['vel']['x']*ig['system']['tick']),_0x5a83f6=ig['game']['collisionMap']['trace'](_0x5738bd['pos']['x'],_0x5738bd['pos']['y'],_0x5e10a8,_0x5738bd==_0x5a83f6?-_0x3a46e0:_0x3a46e0,_0x5738bd['size']['x'],_0x5738bd['size']['y']),_0x5738bd['pos']['y']=_0x5a83f6['pos']['y'],_0x5738bd['pos']['x']=_0x5a83f6['pos']['x'];

}else ig['game']['gravity']&&(_0x1972c4['standing']||0x0<_0x5a83f6['vel']['y'])?(_0x5738bd=ig['game']['collisionMap']['trace'](_0x5a83f6['pos']['x'],_0x5a83f6['pos']['y'],0x0,-(_0x5a83f6['pos']['y']+_0x5a83f6['size']['y']-_0x1972c4['pos']['y']),_0x5a83f6['size']['x'],_0x5a83f6['size']['y']),_0x5a83f6['pos']['y']=_0x5738bd['pos']['y'],0x0<_0x5a83f6['bounciness']&&_0x5a83f6['vel']['y']>_0x5a83f6['minBounceVelocity']?_0x5a83f6['vel']['y']*=-_0x5a83f6['bounciness']:(_0x5a83f6['standing']=!0x0,_0x5a83f6['vel']['y']=0x0)):(_0x5738bd=(_0x5a83f6['vel']['y']-_0x1972c4['vel']['y'])/0x2,_0x5a83f6['vel']['y']=-_0x5738bd,_0x1972c4['vel']['y']=_0x5738bd,_0x5e10a8=_0x1972c4['vel']['x']*ig['system']['tick'],_0x5738bd=ig['game']['collisionMap']['trace'](_0x5a83f6['pos']['x'],_0x5a83f6['pos']['y'],_0x5e10a8,-_0x3a46e0/0x2,_0x5a83f6['size']['x'],_0x5a83f6['size']['y']),_0x5a83f6['pos']['y']=_0x5738bd['pos']['y'],_0x5a83f6=ig['game']['collisionMap']['trace'](_0x1972c4['pos']['x'],_0x1972c4['pos']['y'],0x0,_0x3a46e0/0x2,_0x1972c4['size']['x'],_0x1972c4['size']['y']),_0x1972c4['pos']['y']=_0x5a83f6['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x2da87b,_0x4e7350){
this['tilesize']=_0x2da87b,this['data']=_0x4e7350,this['height']=_0x4e7350['length'],this['width']=_0x4e7350[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x232af0,_0x7d1e3f){
var _0x2d9bc7=Math['floor'](_0x232af0/this['tilesize']),_0x3a1d43=Math['floor'](_0x7d1e3f/this['tilesize']);
return 0x0<=_0x2d9bc7&&_0x2d9bc7<this['width']&&0x0<=_0x3a1d43&&_0x3a1d43<this['height']?this['data'][_0x3a1d43][_0x2d9bc7]:0x0;

},'setTile':function(_0x3a768d,_0x28c1c0,_0x256cb4){
_0x3a768d=Math['floor'](_0x3a768d/this['tilesize']),_0x28c1c0=Math['floor'](_0x28c1c0/this['tilesize']),0x0<=_0x3a768d&&_0x3a768d<this['width']&&0x0<=_0x28c1c0&&_0x28c1c0<this['height']&&(this['data'][_0x28c1c0][_0x3a768d]=_0x256cb4);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x25314f,_0x41871f,_0x3122ec){
this['parent'](_0x25314f,_0x41871f),this['tiledef']=_0x3122ec||ig['CollisionMap']['defaultTileDef'];
for(var _0x4693ec in this['tiledef'])_0x4693ec|0x0>this['lastSlope']&&(this['lastSlope']=_0x4693ec|0x0);

},'trace':function(_0x262460,_0x3667ab,_0x51354d,_0x3c6269,_0x121740,_0x1760df){
var _0x3e5be7={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x262460,'y':_0x3667ab
},'tile':{
'x':0x0,'y':0x0
}
},_0x63f52e=Math['ceil'](Math['max'](Math['abs'](_0x51354d),Math['abs'](_0x3c6269))/this['tilesize']);
if(0x1<_0x63f52e){
for(var _0x23e13b=_0x51354d/_0x63f52e,_0x9fbda9=_0x3c6269/_0x63f52e,_0x3a73ff=0x0;
_0x3a73ff<_0x63f52e&&(_0x23e13b||_0x9fbda9)&&!(this['_traceStep'](_0x3e5be7,_0x262460,_0x3667ab,_0x23e13b,_0x9fbda9,_0x121740,_0x1760df,_0x51354d,_0x3c6269,_0x3a73ff),_0x262460=_0x3e5be7['pos']['x'],_0x3667ab=_0x3e5be7['pos']['y'],_0x3e5be7['collision']['x']&&(_0x51354d=_0x23e13b=0x0),_0x3e5be7['collision']['y']&&(_0x3c6269=_0x9fbda9=0x0),_0x3e5be7['collision']['slope']);
_0x3a73ff++);

}else this['_traceStep'](_0x3e5be7,_0x262460,_0x3667ab,_0x51354d,_0x3c6269,_0x121740,_0x1760df,_0x51354d,_0x3c6269,0x0);
return _0x3e5be7;

},'_traceStep':function(_0x4e6647,_0x4208cc,_0x5d8bb7,_0x42504f,_0x33bcce,_0x567eaa,_0xe7dee3,_0x239ad6,_0x268595,_0x1acd2c){
_0x4e6647['pos']['x']+=_0x42504f,_0x4e6647['pos']['y']+=_0x33bcce;
var _0x4945d6=0x0;
if(_0x42504f){
var _0x170702=0x0<_0x42504f?_0x567eaa:0x0,_0x3b6e84=0x0>_0x42504f?this['tilesize']:0x0,_0x4945d6=Math['max'](Math['floor'](_0x5d8bb7/this['tilesize']),0x0),_0x41d931=Math['min'](Math['ceil']((_0x5d8bb7+_0xe7dee3)/this['tilesize']),this['height']);
_0x42504f=Math['floor']((_0x4e6647['pos']['x']+_0x170702)/this['tilesize']);
var _0x40cf66=Math['floor']((_0x4208cc+_0x170702)/this['tilesize']);
if(0x0<_0x1acd2c||_0x42504f==_0x40cf66||0x0>_0x40cf66||_0x40cf66>=this['width'])_0x40cf66=-0x1;
if(0x0<=_0x42504f&&_0x42504f<this['width']){
for(var _0x16d3d5=_0x4945d6;
_0x16d3d5<_0x41d931&&!(-0x1!=_0x40cf66&&(_0x4945d6=this['data'][_0x16d3d5][_0x40cf66],0x1<_0x4945d6&&_0x4945d6<=this['lastSlope']&&this['_checkTileDef'](_0x4e6647,_0x4945d6,_0x4208cc,_0x5d8bb7,_0x239ad6,_0x268595,_0x567eaa,_0xe7dee3,_0x40cf66,_0x16d3d5)));
_0x16d3d5++)if(_0x4945d6=this['data'][_0x16d3d5][_0x42504f],0x1==_0x4945d6||_0x4945d6>this['lastSlope']||0x1<_0x4945d6&&this['_checkTileDef'](_0x4e6647,_0x4945d6,_0x4208cc,_0x5d8bb7,_0x239ad6,_0x268595,_0x567eaa,_0xe7dee3,_0x42504f,_0x16d3d5)){
if(0x1<_0x4945d6&&_0x4945d6<=this['lastSlope']&&_0x4e6647['collision']['slope'])break;
_0x4e6647['collision']['x']=!0x0,_0x4e6647['tile']['x']=_0x4945d6,_0x4208cc=_0x4e6647['pos']['x']=_0x42504f*this['tilesize']-_0x170702+_0x3b6e84,_0x239ad6=0x0;
break;

}
}
}if(_0x33bcce){
_0x170702=0x0<_0x33bcce?_0xe7dee3:0x0,_0x33bcce=0x0>_0x33bcce?this['tilesize']:0x0,_0x4945d6=Math['max'](Math['floor'](_0x4e6647['pos']['x']/this['tilesize']),0x0),_0x3b6e84=Math['min'](Math['ceil']((_0x4e6647['pos']['x']+_0x567eaa)/this['tilesize']),this['width']),_0x16d3d5=Math['floor']((_0x4e6647['pos']['y']+_0x170702)/this['tilesize']),_0x41d931=Math['floor']((_0x5d8bb7+_0x170702)/this['tilesize']);
if(0x0<_0x1acd2c||_0x16d3d5==_0x41d931||0x0>_0x41d931||_0x41d931>=this['height'])_0x41d931=-0x1;
if(0x0<=_0x16d3d5&&_0x16d3d5<this['height']){
for(_0x42504f=_0x4945d6;
_0x42504f<_0x3b6e84&&!(-0x1!=_0x41d931&&(_0x4945d6=this['data'][_0x41d931][_0x42504f],0x1<_0x4945d6&&_0x4945d6<=this['lastSlope']&&this['_checkTileDef'](_0x4e6647,_0x4945d6,_0x4208cc,_0x5d8bb7,_0x239ad6,_0x268595,_0x567eaa,_0xe7dee3,_0x42504f,_0x41d931)));
_0x42504f++)if(_0x4945d6=this['data'][_0x16d3d5][_0x42504f],0x1==_0x4945d6||_0x4945d6>this['lastSlope']||0x1<_0x4945d6&&this['_checkTileDef'](_0x4e6647,_0x4945d6,_0x4208cc,_0x5d8bb7,_0x239ad6,_0x268595,_0x567eaa,_0xe7dee3,_0x42504f,_0x16d3d5)){
if(0x1<_0x4945d6&&_0x4945d6<=this['lastSlope']&&_0x4e6647['collision']['slope'])break;
_0x4e6647['collision']['y']=!0x0,_0x4e6647['tile']['y']=_0x4945d6,_0x4e6647['pos']['y']=_0x16d3d5*this['tilesize']-_0x170702+_0x33bcce;
break;

}
}
}
},'_checkTileDef':function(_0x3c4daf,_0x5a4d74,_0x235553,_0x5bb64a,_0x3b6a2f,_0x3b5a01,_0x44b279,_0x225ba0,_0xc73c47,_0x504b46){
var _0x5c2f35=this['tiledef'][_0x5a4d74];
if(!_0x5c2f35)return!0x1;
_0x5a4d74=(_0x5c2f35[0x2]-_0x5c2f35[0x0])*this['tilesize'];
var _0xf6942b=(_0x5c2f35[0x3]-_0x5c2f35[0x1])*this['tilesize'],_0x19013e=_0x5c2f35[0x4];
_0x44b279=_0x235553+_0x3b6a2f+(0x0>_0xf6942b?_0x44b279:0x0)-(_0xc73c47+_0x5c2f35[0x0])*this['tilesize'],_0x225ba0=_0x5bb64a+_0x3b5a01+(0x0<_0x5a4d74?_0x225ba0:0x0)-(_0x504b46+_0x5c2f35[0x1])*this['tilesize'];
if(0x0<_0x5a4d74*_0x225ba0-_0xf6942b*_0x44b279){
if(0x0>_0x3b6a2f*-_0xf6942b+_0x3b5a01*_0x5a4d74)return _0x19013e;
_0xc73c47=Math['sqrt'](_0x5a4d74*_0x5a4d74+_0xf6942b*_0xf6942b),_0x504b46=_0xf6942b/_0xc73c47,_0xc73c47=-_0x5a4d74/_0xc73c47;
var _0x6cc788=_0x44b279*_0x504b46+_0x225ba0*_0xc73c47,_0x5c2f35=_0x504b46*_0x6cc788,_0x6cc788=_0xc73c47*_0x6cc788;
if(_0x5c2f35*_0x5c2f35+_0x6cc788*_0x6cc788>=_0x3b6a2f*_0x3b6a2f+_0x3b5a01*_0x3b5a01)return _0x19013e||0.5>_0x5a4d74*(_0x225ba0-_0x3b5a01)-_0xf6942b*(_0x44b279-_0x3b6a2f);
return _0x3c4daf['pos']['x']=_0x235553+_0x3b6a2f-_0x5c2f35,_0x3c4daf['pos']['y']=_0x5bb64a+_0x3b5a01-_0x6cc788,_0x3c4daf['collision']['slope']={
'x':_0x5a4d74,'y':_0xf6942b,'nx':_0x504b46,'ny':_0xc73c47
},!0x0;

}return!0x1;

}
});
var _0x3f2e46=0x1/0x3,_0x18c917=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x18c917,!0x0],0x6:[0x0,_0x18c917,0x1,_0x3f2e46,!0x0],0x7:[0x0,_0x3f2e46,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x18c917,0x1,0x1,0x0,!0x0],0x2b:[_0x3f2e46,0x1,_0x18c917,0x0,!0x0],0x36:[0x0,0x1,_0x3f2e46,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x3f2e46,!0x0],0x1c:[0x0,_0x3f2e46,0x1,_0x18c917,!0x0],0x1d:[0x0,_0x18c917,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x3f2e46,0x1,!0x0],0x2c:[_0x3f2e46,0x0,_0x18c917,0x1,!0x0],0x37:[_0x18c917,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x3f2e46,0x0,0x0,!0x0],0x11:[0x1,_0x18c917,0x0,_0x3f2e46,!0x0],0x12:[0x1,0x1,0x0,_0x18c917,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x3f2e46,0x1,0x0,0x0,!0x0],0x29:[_0x18c917,0x1,_0x3f2e46,0x0,!0x0],0x34:[0x1,0x1,_0x18c917,0x0,!0x0],0x26:[0x1,_0x18c917,0x0,0x1,!0x0],0x27:[0x1,_0x3f2e46,0x0,_0x18c917,!0x0],0x28:[0x1,0x0,0x0,_0x3f2e46,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x18c917,0x1,!0x0],0x2a:[_0x18c917,0x0,_0x3f2e46,0x1,!0x0],0x35:[_0x3f2e46,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x3ed190,_0x29d20e,_0x242f3c,_0x16e19e){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x3ed190+_0x242f3c,'y':_0x29d20e+_0x16e19e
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

},'init':function(_0x30c3d5,_0x19a23e,_0x29607b){
this['parent'](_0x30c3d5,_0x19a23e),this['setTileset'](_0x29607b);

},'setTileset':function(_0x110ccb){
this['tilesetName']=_0x110ccb instanceof ig['Image']?_0x110ccb['path']:_0x110ccb,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x1a234c,_0x693830){
this['scroll']['x']=_0x1a234c/this['distance'],this['scroll']['y']=_0x693830/this['distance'];

},'preRenderMapToChunks':function(){
var _0x429b71=this['width']*this['tilesize']*ig['system']['scale'],_0x2487eb=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x429b71,_0x2487eb),this['chunkSize']);
var _0x1d2346=Math['ceil'](_0x429b71/this['chunkSize']),_0x1c0484=Math['ceil'](_0x2487eb/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x28ae21=0x0;
_0x28ae21<_0x1c0484;
_0x28ae21++){
this['preRenderedChunks'][_0x28ae21]=[];
for(var _0x23aa97=0x0;
_0x23aa97<_0x1d2346;
_0x23aa97++)this['preRenderedChunks'][_0x28ae21][_0x23aa97]=this['preRenderChunk'](_0x23aa97,_0x28ae21,_0x23aa97==_0x1d2346-0x1?_0x429b71-_0x23aa97*this['chunkSize']:this['chunkSize'],_0x28ae21==_0x1c0484-0x1?_0x2487eb-_0x28ae21*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x4f9b43,_0x282250,_0x16b84d,_0x3c441d){
var _0x55e0cf=_0x16b84d/this['tilesize']/ ig['system']['scale']+0x1,_0xb67ef1=_0x3c441d/this['tilesize']/ ig['system']['scale']+0x1,_0xe71773=_0x4f9b43*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x1ba673=_0x282250*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x4f9b43=Math['floor'](_0x4f9b43*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0x282250=Math['floor'](_0x282250*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x4eb87d=ig['$new']('canvas');
_0x4eb87d['width']=_0x16b84d,_0x4eb87d['height']=_0x3c441d,_0x4eb87d['retinaResolutionEnabled']=!0x1,_0x3c441d=_0x4eb87d['getContext']('2d'),ig['System']['scaleMode'](_0x4eb87d,_0x3c441d),_0x16b84d=ig['system']['context'],ig['system']['context']=_0x3c441d;
for(_0x3c441d=0x0;
_0x3c441d<_0x55e0cf;
_0x3c441d++)for(var _0x412be8=0x0;
_0x412be8<_0xb67ef1;
_0x412be8++)if(_0x3c441d+_0x4f9b43<this['width']&&_0x412be8+_0x282250<this['height']){
var _0xecc6e=this['data'][_0x412be8+_0x282250][_0x3c441d+_0x4f9b43];
_0xecc6e&&this['tiles']['drawTile'](_0x3c441d*this['tilesize']-_0xe71773,_0x412be8*this['tilesize']-_0x1ba673,_0xecc6e-0x1,this['tilesize']);

}return ig['system']['context']=_0x16b84d,_0x4eb87d;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0xf4db5c=ig['system']['getDrawPos'](this['scroll']['x']),_0x4714f3=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x31804d=this['width']*this['tilesize']*ig['system']['scale'],_0xf4db5c=(_0xf4db5c%_0x31804d+_0x31804d)%_0x31804d,_0x31804d=this['height']*this['tilesize']*ig['system']['scale'],_0x4714f3=(_0x4714f3%_0x31804d+_0x31804d)%_0x31804d;
var _0x31804d=Math['max'](Math['floor'](_0xf4db5c/this['chunkSize']),0x0),_0x2a69fd=Math['max'](Math['floor'](_0x4714f3/this['chunkSize']),0x0),_0x42b047=Math['ceil']((_0xf4db5c+ig['system']['realWidth'])/this['chunkSize']),_0x2efb77=Math['ceil']((_0x4714f3+ig['system']['realHeight'])/this['chunkSize']),_0x2b4576=this['preRenderedChunks'][0x0]['length'],_0x57a97d=this['preRenderedChunks']['length'];
this['repeat']||(_0x42b047=Math['min'](_0x42b047,_0x2b4576),_0x2efb77=Math['min'](_0x2efb77,_0x57a97d));
for(var _0x5e6948=0x0;
_0x2a69fd<_0x2efb77;
_0x2a69fd++){
for(var _0x2596ed=0x0,_0x3251a9=_0x31804d;
_0x3251a9<_0x42b047;
_0x3251a9++){
var _0x18ec31=this['preRenderedChunks'][_0x2a69fd%_0x57a97d][_0x3251a9%_0x2b4576],_0x4f781e=-_0xf4db5c+_0x3251a9*this['chunkSize']-_0x2596ed,_0x2bac67=-_0x4714f3+_0x2a69fd*this['chunkSize']-_0x5e6948;
ig['system']['context']['drawImage'](_0x18ec31,_0x4f781e,_0x2bac67),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x4f781e,_0x2bac67,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x18ec31['width']<this['chunkSize']&&_0x4f781e+_0x18ec31['width']<ig['system']['realWidth']&&(_0x2596ed+=this['chunkSize']-_0x18ec31['width'],_0x42b047++);

}this['repeat']&&_0x18ec31['height']<this['chunkSize']&&_0x2bac67+_0x18ec31['height']<ig['system']['realHeight']&&(_0x5e6948+=this['chunkSize']-_0x18ec31['height'],_0x2efb77++);

}
},'drawTiled':function(){
for(var _0x575542=0x0,_0x401c9a=null,_0x16b60f=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x3cea55=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x63fcf6=this['scroll']['x']%this['tilesize'],_0x32cdad=this['scroll']['y']%this['tilesize'],_0x307391=-_0x63fcf6-this['tilesize'],_0x63fcf6=ig['system']['width']+this['tilesize']-_0x63fcf6,_0x3e5271=ig['system']['height']+this['tilesize']-_0x32cdad,_0x344964=-0x1,_0x32cdad=-_0x32cdad-this['tilesize'];
_0x32cdad<_0x3e5271;
_0x344964++,_0x32cdad+=this['tilesize']){
var _0x14196a=_0x344964+_0x3cea55;
if(_0x14196a>=this['height']||0x0>_0x14196a){
if(!this['repeat'])continue;
_0x14196a=(_0x14196a%this['height']+this['height'])%this['height'];

}for(var _0x1779c0=-0x1,_0x2f4401=_0x307391;
_0x2f4401<_0x63fcf6;
_0x1779c0++,_0x2f4401+=this['tilesize']){
_0x575542=_0x1779c0+_0x16b60f;
if(_0x575542>=this['width']||0x0>_0x575542){
if(!this['repeat'])continue;
_0x575542=(_0x575542%this['width']+this['width'])%this['width'];

}if(_0x575542=this['data'][_0x14196a][_0x575542])(_0x401c9a=this['anims'][_0x575542-0x1])?_0x401c9a['draw'](_0x2f4401,_0x32cdad):this['tiles']['drawTile'](_0x2f4401,_0x32cdad,_0x575542-0x1,this['tilesize']);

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

},'loadLevel':function(_0x1903d8){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x32812e=0x0;
_0x32812e<_0x1903d8['entities']['length'];
_0x32812e++){
var _0x4bda00=_0x1903d8['entities'][_0x32812e];
this['spawnEntity'](_0x4bda00['type'],_0x4bda00['x'],_0x4bda00['y'],_0x4bda00['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x32812e=0x0;
_0x32812e<_0x1903d8['layer']['length'];
_0x32812e++)if(_0x4bda00=_0x1903d8['layer'][_0x32812e],'collision'==_0x4bda00['name'])this['collisionMap']=new ig['CollisionMap'](_0x4bda00['tilesize'],_0x4bda00['data']);
else{
var _0x5432f4=new ig['BackgroundMap'](_0x4bda00['tilesize'],_0x4bda00['data'],_0x4bda00['tilesetName']);
_0x5432f4['anims']=this['backgroundAnims'][_0x4bda00['tilesetName']]||{

},_0x5432f4['repeat']=_0x4bda00['repeat'],_0x5432f4['distance']=_0x4bda00['distance'],_0x5432f4['foreground']=!!_0x4bda00['foreground'],_0x5432f4['preRender']=!!_0x4bda00['preRender'],_0x5432f4['name']=_0x4bda00['name'],this['backgroundMaps']['push'](_0x5432f4);

}for(_0x32812e=0x0;
_0x32812e<this['entities']['length'];
_0x32812e++)this['entities'][_0x32812e]['ready']();

},'loadLevelDeferred':function(_0x5cb1ea){
this['_levelToLoad']=_0x5cb1ea;

},'getMapByName':function(_0x424557){
if('collision'==_0x424557)return this['collisionMap'];
for(var _0x2f3185=0x0;
_0x2f3185<this['backgroundMaps']['length'];
_0x2f3185++)if(this['backgroundMaps'][_0x2f3185]['name']==_0x424557)return this['backgroundMaps'][_0x2f3185];
return null;

},'getEntityByName':function(_0xc63764){
return this['namedEntities'][_0xc63764];

},'getEntitiesByType':function(_0x211a59){
_0x211a59='string'===typeof _0x211a59?ig['global'][_0x211a59]:_0x211a59;
for(var _0x548eaf=[],_0x51c167=0x0;
_0x51c167<this['entities']['length'];
_0x51c167++){
var _0x5bf6de=this['entities'][_0x51c167];
_0x5bf6de instanceof _0x211a59&&!_0x5bf6de['_killed']&&_0x548eaf['push'](_0x5bf6de);

}return _0x548eaf;

},'spawnEntity':function(_0x50531b,_0x1798d3,_0x50fd63,_0x1c6318){
var _0x58385c='string'===typeof _0x50531b?ig['global'][_0x50531b]:_0x50531b;
if(!_0x58385c)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x50531b;
return _0x50531b=new _0x58385c(_0x1798d3,_0x50fd63,_0x1c6318||{

}),this['entities']['push'](_0x50531b),_0x50531b['name']&&(this['namedEntities'][_0x50531b['name']]=_0x50531b),_0x50531b;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x34bf80){
_0x34bf80['name']&&delete this['namedEntities'][_0x34bf80['name']],_0x34bf80['_killed']=!0x0,_0x34bf80['type']=ig['Entity']['TYPE']['NONE'],_0x34bf80['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x34bf80['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x34bf80);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x2dc4fd=0x0;
_0x2dc4fd<this['_deferredKill']['length'];
_0x2dc4fd++)this['_deferredKill'][_0x2dc4fd]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x2dc4fd]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x265912 in this['backgroundAnims']){
var _0x2dc4fd=this['backgroundAnims'][_0x265912],_0x4751f1;
for(_0x4751f1 in _0x2dc4fd)_0x2dc4fd[_0x4751f1]['update']();

}
},'updateEntities':function(){
for(var _0x2f4d01=0x0;
_0x2f4d01<this['entities']['length'];
_0x2f4d01++){
var _0x9ef5b=this['entities'][_0x2f4d01];
_0x9ef5b['_killed']||_0x9ef5b['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x78b593;
for(_0x78b593=0x0;
_0x78b593<this['backgroundMaps']['length'];
_0x78b593++){
var _0x42a7c2=this['backgroundMaps'][_0x78b593];
if(_0x42a7c2['foreground'])break;
_0x42a7c2['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x42a7c2['draw']();

}this['drawEntities']();
for(_0x78b593;
_0x78b593<this['backgroundMaps']['length'];
_0x78b593++)_0x42a7c2=this['backgroundMaps'][_0x78b593],_0x42a7c2['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x42a7c2['draw']();

},'drawEntities':function(){
for(var _0x4bafbd=0x0;
_0x4bafbd<this['entities']['length'];
_0x4bafbd++)this['entities'][_0x4bafbd]['draw']();

},'checkEntities':function(){
for(var _0x54a938={

},_0x333a4e=0x0;
_0x333a4e<this['entities']['length'];
_0x333a4e++){
var _0x438c5d=this['entities'][_0x333a4e];
if(!(_0x438c5d['type']==ig['Entity']['TYPE']['NONE']&&_0x438c5d['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x438c5d['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x376aaf={

},_0x5d5fca=Math['floor'](_0x438c5d['pos']['y']/this['cellSize']),_0x1eb709=Math['floor']((_0x438c5d['pos']['x']+_0x438c5d['size']['x'])/this['cellSize'])+0x1,_0xaefaf9=Math['floor']((_0x438c5d['pos']['y']+_0x438c5d['size']['y'])/this['cellSize'])+0x1,_0x132778=Math['floor'](_0x438c5d['pos']['x']/this['cellSize']);
_0x132778<_0x1eb709;
_0x132778++)for(var _0x489086=_0x5d5fca;
_0x489086<_0xaefaf9;
_0x489086++)if(_0x54a938[_0x132778]){
if(_0x54a938[_0x132778][_0x489086]){
for(var _0x2c8b73=_0x54a938[_0x132778][_0x489086],_0x14f07e=0x0;
_0x14f07e<_0x2c8b73['length'];
_0x14f07e++)_0x438c5d['touches'](_0x2c8b73[_0x14f07e])&&!_0x376aaf[_0x2c8b73[_0x14f07e]['id']]&&(_0x376aaf[_0x2c8b73[_0x14f07e]['id']]=!0x0,ig['Entity']['checkPair'](_0x438c5d,_0x2c8b73[_0x14f07e]));
_0x2c8b73['push'](_0x438c5d);

}else _0x54a938[_0x132778][_0x489086]=[_0x438c5d];

}else _0x54a938[_0x132778]={

},_0x54a938[_0x132778][_0x489086]=[_0x438c5d];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x3630bc,_0x56185f){
return _0x3630bc['zIndex']-_0x56185f['zIndex'];

},'POS_X':function(_0x1102f1,_0x405ae0){
return _0x1102f1['pos']['x']+_0x1102f1['size']['x']-(_0x405ae0['pos']['x']+_0x405ae0['size']['x']);

},'POS_Y':function(_0x48038b,_0x21232d){
return _0x48038b['pos']['y']+_0x48038b['size']['y']-(_0x21232d['pos']['y']+_0x21232d['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.system','impact.impact')['defines'](function(){
ig['System']['inject']({
'fps':0x3c
}),ig['system']&&(ig['system']['fps']=0x3c),ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x39c646=0x1,_0x5aebd8={

};
window['ig']['setAnimation']=function(_0x3f214b,_0x5d0ffa){
var _0x250ebd=_0x39c646++;
_0x5aebd8[_0x250ebd]=!0x0;
var _0x29d603=0x3e8/0x3c,_0x5e7c07=0x3c,_0x549763=0x0,_0x3049b0=0x0,_0x50d12c=0x0,_0x5508ab=0x0,_0x423956=function(){
_0x5aebd8[_0x250ebd]&&(timestamp=Date['now'](),_0x3049b0=_0x549763,_0x549763=timestamp,_0x5508ab=_0x549763-_0x3049b0,_0x5e7c07=0.8*_0x5e7c07+0.2*(0x3e8/_0x5508ab),0x3c<_0x5e7c07&&0x3f<=_0x5e7c07?(_0x50d12c=Math['min'](Math['max'](0x2*_0x29d603+_0x3049b0-timestamp,0x0),_0x29d603),setTimeout(function(){
window['requestAnimationFrame'](_0x423956,_0x5d0ffa);

},_0x50d12c),_0x3f214b(timestamp)):(window['requestAnimationFrame'](_0x423956,_0x5d0ffa),_0x3f214b()));

};
return window['requestAnimationFrame'](_0x423956,_0x5d0ffa),_0x250ebd;

},window['ig']['clearAnimation']=function(_0x3f1770){
delete _0x5aebd8[_0x3f1770];

};

}else window['ig']['setAnimation']=function(_0x51b6d4){
return window['setInterval'](_0x51b6d4,0x3e8/0x3c);

},window['ig']['clearAnimation']=function(_0x154579){
window['clearInterval'](_0x154579);

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x24f0fb=Date['now'](),_0x552490=(_0x24f0fb-ig['Timer']['_last'])/0x3e8;
0x0>_0x552490&&(_0x552490=0x0),ig['Timer']['time']+=Math['min'](_0x552490,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x24f0fb;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['requires']('impact.impact')['defines'](function(){
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x57f2b9,_0x1fa7e5){
_0x1fa7e5['imageSmoothingEnabled']=_0x1fa7e5['msImageSmoothingEnabled']=_0x1fa7e5['mozImageSmoothingEnabled']=_0x1fa7e5['oImageSmoothingEnabled']=!0x1,_0x57f2b9['style']['imageRendering']='-moz-crisp-edges',_0x57f2b9['style']['imageRendering']='-o-crisp-edges',_0x57f2b9['style']['imageRendering']='-webkit-optimize-contrast',_0x57f2b9['style']['imageRendering']='crisp-edges',_0x57f2b9['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x243403,_0x1f9cd7){
_0x1f9cd7['imageSmoothingEnabled']=_0x1f9cd7['msImageSmoothingEnabled']=_0x1f9cd7['mozImageSmoothingEnabled']=_0x1f9cd7['oImageSmoothingEnabled']=!0x0,_0x243403['style']['imageRendering']='',_0x243403['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x5b9eb3=!0x1;
try{
_0x5b9eb3=window['self']!==window['top'],!0x1===_0x5b9eb3&&(_0x5b9eb3=0x0<window['frames']['length']);

}catch(_0x8102f9){
_0x5b9eb3=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x14fc07){
var _0x7d597f=_0x14fc07['target']['tagName'];
if(!('INPUT'==_0x7d597f||'TEXTAREA'==_0x7d597f)){
if(_0x7d597f='keydown'==_0x14fc07['type']?_0x14fc07['keyCode']:0x2==_0x14fc07['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x5b9eb3&&0x0>_0x7d597f&&window['focus'](),('touchstart'==_0x14fc07['type']||'mousedown'==_0x14fc07['type'])&&this['mousemove'](_0x14fc07),_0x7d597f=this['bindings'][_0x7d597f])this['actions'][_0x7d597f]=!0x0,this['locks'][_0x7d597f]||(this['presses'][_0x7d597f]=!0x0,this['locks'][_0x7d597f]=!0x0),_0x14fc07['stopPropagation'](),_0x14fc07['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x4f1c42){
this['parent'](_0x4f1c42);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x55c676){

}
},'keyup':function(_0x162fee){
this['parent'](_0x162fee);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x559faf){

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x1623ca){
this['standing']=!0x1,_0x1623ca['collision']['y']&&(console['log']('Y\x20Collision'),0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x1623ca['collision']['x']&&(console['log']('x\x20Collision'),this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x1623ca['collision']['slope']){
console['log']('slope');
var _0x297d35=_0x1623ca['collision']['slope'];
if(0x0<this['bounciness']){
var _0x4f8c4d=this['vel']['x']*_0x297d35['nx']+this['vel']['y']*_0x297d35['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x297d35['nx']*_0x4f8c4d)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x297d35['ny']*_0x4f8c4d)*this['bounciness'];

}else _0x4f8c4d=(this['vel']['x']*_0x297d35['x']+this['vel']['y']*_0x297d35['y'])/(_0x297d35['x']*_0x297d35['x']+_0x297d35['y']*_0x297d35['y']),this['vel']['x']=_0x297d35['x']*_0x4f8c4d,this['vel']['y']=_0x297d35['y']*_0x4f8c4d,_0x297d35=Math['atan2'](_0x297d35['x'],_0x297d35['y']),_0x297d35>this['slopeStanding']['min']&&_0x297d35<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x1623ca['pos']['x'],this['pos']['y']=_0x1623ca['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x281db6,_0x87b549){
this['x']=_0x281db6||0x0,this['y']=_0x87b549||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x373499){
return typeof _0x373499===this['valType']&&(this['y']=_0x373499),this['y'];

},'col':function(_0x5ded87){
return typeof _0x5ded87===this['valType']&&(this['x']=_0x5ded87),this['x'];

},'add':function(_0x191fc9){
return _0x191fc9 instanceof Vector2?(this['x']+=_0x191fc9['x'],this['y']+=_0x191fc9['y']):(this['x']+=_0x191fc9,this['y']+=_0x191fc9),this;

},'sub':function(_0x3c25fb){
return _0x3c25fb instanceof Vector2?(this['x']-=_0x3c25fb['x'],this['y']-=_0x3c25fb['y']):(this['x']-=_0x3c25fb,this['y']-=_0x3c25fb),this;

},'mul':function(_0xda6116){
return _0xda6116 instanceof Vector2?(this['x']*=_0xda6116['x'],this['y']*=_0xda6116['y']):(this['x']*=_0xda6116,this['y']*=_0xda6116),this;

},'div':function(_0x3e479a){
return _0x3e479a instanceof Vector2?(0x0!=_0x3e479a['x']&&(this['x']/=_0x3e479a['x']),0x0!=_0x3e479a['y']&&(this['y']/=_0x3e479a['y'])):0x0!=_0x3e479a&&(this['x']/=_0x3e479a,this['y']/=_0x3e479a),this;

},'equals':function(_0x5e0e9a){
return this['x']==_0x5e0e9a['x']&&this['y']==_0x5e0e9a['y'];

},'dot':function(_0x52d832){
return this['x']*_0x52d832['x']+this['y']*_0x52d832['y'];

},'cross':function(_0x36743b){
return this['x']*_0x36743b['y']-this['y']*_0x36743b['x'];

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

},'angleTo':function(_0x1ac890){
return Math['acos'](this['dot'](_0x1ac890)/(this['length']()*_0x1ac890['length']()));

},'toArray':function(_0x26942a){
return[this['x'],this['y']]['slice'](0x0,_0x26942a||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x24663c,_0x13f849){
return this['x']=_0x24663c,this['y']=_0x13f849,this;

},'unit':function(){
var _0x34c31f=this['length']();
if(0x0<_0x34c31f)return new Vector2(this['x']/_0x34c31f,this['y']/_0x34c31f);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x5e0844=this['x'];
return this['x']=-this['y'],this['y']=_0x5e0844,this;

},'turnLeft':function(){
var _0xf5ed69=this['x'];
return this['x']=this['y'],this['y']=-_0xf5ed69,this;

},'rotate':function(_0x497c26){
var _0x13ef13=this['clone']();
return this['x']=_0x13ef13['x']*Math['cos'](_0x497c26)-_0x13ef13['y']*Math['sin'](_0x497c26),this['y']=_0x13ef13['x']*Math['sin'](_0x497c26)+_0x13ef13['y']*Math['cos'](_0x497c26),this;

}
},Vector2['negative']=function(_0x942c36){
return new Vector2(-_0x942c36['x'],-_0x942c36['y']);

},Vector2['add']=function(_0x216b53,_0x277eb0){
return _0x277eb0 instanceof Vector2?new Vector2(_0x216b53['x']+_0x277eb0['x'],_0x216b53['y']+_0x277eb0['y']):new Vector2(_0x216b53['x']+v,_0x216b53['y']+v);

},Vector2['subtract']=function(_0x215dd4,_0xf99313){
return _0xf99313 instanceof Vector2?new Vector2(_0x215dd4['x']-_0xf99313['x'],_0x215dd4['y']-_0xf99313['y']):new Vector2(_0x215dd4['x']-v,_0x215dd4['y']-v);

},Vector2['multiply']=function(_0xdb0b1e,_0x2bd3b7){
return _0x2bd3b7 instanceof Vector2?new Vector2(_0xdb0b1e['x']*_0x2bd3b7['x'],_0xdb0b1e['y']*_0x2bd3b7['y']):new Vector2(_0xdb0b1e['x']*v,_0xdb0b1e['y']*v);

},Vector2['divide']=function(_0x141f73,_0x133094){
return _0x133094 instanceof Vector2?new Vector2(_0x141f73['x']/_0x133094['x'],_0x141f73['y']/_0x133094['y']):new Vector2(_0x141f73['x']/v,_0x141f73['y']/v);

},Vector2['equals']=function(_0x4e68f7,_0x2a02c9){
return _0x4e68f7['x']==_0x2a02c9['x']&&_0x4e68f7['y']==_0x2a02c9['y'];

},Vector2['dot']=function(_0x42356c,_0x433686){
return _0x42356c['x']*_0x433686['x']+_0x42356c['y']*_0x433686['y'];

},Vector2['cross']=function(_0x2866d9,_0x5f0713){
return _0x2866d9['x']*_0x5f0713['y']-_0x2866d9['y']*_0x5f0713['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x24f831,_0x1427fc,_0x59e15a,_0x125af8){
this['r']=_0x24f831||0x0,this['g']=_0x1427fc||0x0,this['b']=_0x59e15a||0x0,this['a']=_0x125af8||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x59cfa2=this['r']['toString'](0x10),_0x3303b6=this['g']['toString'](0x10),_0x3fcd82=this['b']['toString'](0x10);
0x2>_0x59cfa2['length'];
)_0x59cfa2='0'+_0x59cfa2;
for(;
0x2>_0x3303b6['length'];
)_0x3303b6='0'+_0x3303b6;
for(;
0x2>_0x3fcd82['length'];
)_0x3fcd82='0'+_0x3fcd82;
return'#'+_0x59cfa2+_0x3303b6+_0x3fcd82;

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
'name':'staatliches','source':'media/fonts/staatliches'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x45968a=document['createElement']('style');
_0x45968a['type']='text/css';
for(var _0x338b65='',_0x2eb495=0x0;
_0x2eb495<this['fonts']['length'];
_0x2eb495++)var _0x2a85a0=this['fonts'][_0x2eb495],_0x338b65=_0x338b65+('@font-face\x20{
font-family:\x20\x27'+_0x2a85a0['name']+'\x27;
src:\x20url(\x27'+_0x2a85a0['source']+'.eot\x27);
src:\x20url(\x27'+_0x2a85a0['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x2a85a0['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x2a85a0['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x2a85a0['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x2a85a0['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x45968a['appendChild'](document['createTextNode'](_0x338b65)),document['head']['appendChild'](_0x45968a);

}
},'isValid':function(){
for(var _0x589dbd=0x0;
_0x589dbd<this['fonts']['length'];
_0x589dbd++)if(!this['_isValidName'](this['fonts'][_0x589dbd]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x13929f){
return-0x1==_0x13929f['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x4b466a,_0x1fb77b){
this['onload']=_0x4b466a,this['onerror']=_0x1fb77b;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x41409b=[],_0x11324d=0x0;
_0x11324d<this['fontInfo']['fonts']['length'];
_0x11324d++){
var _0x34aea1=new FontFaceObserver(this['fontInfo']['fonts'][_0x11324d]['name']);
_0x41409b['push'](_0x34aea1['load']());

}Promise['all'](_0x41409b)['then'](this['onload'])['catch'](this['onerror']);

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
'version':'1.1.1','JQUERYAVAILABLE':!0x1,'init':function(){
this['JQUERYAVAILABLE']=this['_jqueryAvailable']();

},'_jqueryAvailable':function(){
return'undefined'!==typeof jQuery;

},'addEvent':function(_0x58cf29,_0x1b9e52,_0x4e2d01,_0x2f3e66){
if(this['JQUERYAVAILABLE'])_0x58cf29['on'](_0x1b9e52,_0x4e2d01);
else _0x58cf29['addEventListener'](_0x1b9e52,_0x4e2d01,_0x2f3e66);

},'create':function(_0x4dcc2c){
return this['JQUERYAVAILABLE']?$('<'+_0x4dcc2c+'>'):ig['$new'](_0x4dcc2c);

},'getElementByClass':function(_0x60771e){
return this['JQUERYAVAILABLE']?$('.'+_0x60771e):document['getElementsByClassName'](_0x60771e);

},'getElementById':function(_0x2a612d){
return this['JQUERYAVAILABLE']?0x0<$(_0x2a612d)['length']?$(_0x2a612d):null:ig['$'](_0x2a612d);

},'appendChild':function(_0x2e4a34,_0x2b42fb){
this['JQUERYAVAILABLE']?_0x2e4a34['append'](_0x2b42fb):_0x2e4a34['appendChild'](_0x2b42fb);

},'appendToBody':function(_0x511a40){
this['JQUERYAVAILABLE']?$('body')['append'](_0x511a40):document['body']['appendChild'](_0x511a40);

},'removeChild':function(_0x2154fd,_0x42c8f5){
this['JQUERYAVAILABLE']?_0x2154fd['remove'](_0x42c8f5):_0x2154fd['removeChild'](_0x42c8f5);

},'removeFromBody':function(_0x184b88){
this['JQUERYAVAILABLE']?$(_0x184b88)['remove']():document['body']['removeChild'](_0x184b88);

},'text':function(_0x1ce45c,_0x205c29){
this['JQUERYAVAILABLE']?_0x1ce45c['text'](_0x205c29):_0x1ce45c['innerText']=_0x205c29;

},'val':function(_0x1e07c3,_0x3750e4){
this['JQUERYAVAILABLE']?_0x1e07c3['val'](_0x3750e4):_0x1e07c3['value']=_0x3750e4;

},'getVal':function(_0x1c2b4c){
return this['JQUERYAVAILABLE']?_0x1c2b4c['val']():_0x1c2b4c['value'];

},'getAttr':function(_0x34c621,_0x290de9){
return this['JQUERYAVAILABLE']?_0x34c621['attr'](_0x290de9):_0x34c621['getAttribute'](_0x290de9);

},'getText':function(_0x18ae5a){
return this['JQUERYAVAILABLE']?_0x18ae5a['text']():_0x18ae5a['innerText'];

},'html':function(_0x318f96,_0x40c646){
this['JQUERYAVAILABLE']?_0x318f96['html'](_0x40c646):_0x318f96['innerHTML']=_0x40c646;

},'resize':function(_0x501d71,_0x417fa9,_0x22dc07){
if(this['JQUERYAVAILABLE'])_0x501d71['width'](_0x417fa9['toFixed'](0x2)),_0x501d71['height'](_0x22dc07['toFixed'](0x2));
else{
var _0xe33f37=_0x501d71['style']['visibility'];
_0x417fa9='width:'+_0x417fa9['toFixed'](0x2)+'px;
\x20height:'+_0x22dc07['toFixed'](0x2)+'px;
',this['attr'](_0x501d71,'style',_0x417fa9),_0x501d71['style']['visibility']=_0xe33f37;

}
},'resizeOffsetLeft':function(_0x3c84cc,_0x4ce00b,_0x4a36d6,_0x21f786){
if(this['JQUERYAVAILABLE'])_0x3c84cc['width'](_0x4ce00b['toFixed'](0x2)),_0x3c84cc['height'](_0x4a36d6['toFixed'](0x2)),_0x3c84cc['css']('left',_0x21f786);
else{
var _0x16ee3b=_0x3c84cc['style']['visibility'];
_0x4ce00b='width:'+_0x4ce00b['toFixed'](0x2)+'px;
\x20height:'+_0x4a36d6['toFixed'](0x2)+'px;
\x20left:\x20'+_0x21f786['toFixed'](0x2)+'px;
',this['attr'](_0x3c84cc,'style',_0x4ce00b),_0x3c84cc['style']['visibility']=_0x16ee3b;

}
},'resizeOffset':function(_0x4d36f3,_0x56fe77,_0x11ef92,_0x53a1d7,_0x16a6af){
if(this['JQUERYAVAILABLE'])_0x4d36f3['width'](_0x56fe77['toFixed'](0x2)),_0x4d36f3['height'](_0x11ef92['toFixed'](0x2)),_0x4d36f3['css']('left',_0x53a1d7),_0x4d36f3['css']('top',_0x16a6af);
else{
var _0xe166c7=_0x4d36f3['style']['visibility'];
_0x56fe77='width:'+_0x56fe77['toFixed'](0x2)+'px;
\x20height:'+_0x11ef92['toFixed'](0x2)+'px;
\x20left:\x20'+_0x53a1d7['toFixed'](0x2)+'px;
\x20top:\x20'+_0x16a6af['toFixed'](0x2)+'px;
',this['attr'](_0x4d36f3,'style',_0x56fe77),_0x4d36f3['style']['visibility']=_0xe166c7;

}
},'css':function(_0x598001,_0x176a8c){
if(this['JQUERYAVAILABLE'])_0x598001['css'](_0x176a8c);
else{
var _0x1f09a9='',_0x724245;
for(_0x724245 in _0x176a8c)_0x1f09a9+=_0x724245+':'+_0x176a8c[_0x724245]+';
';
this['attr'](_0x598001,'style',_0x1f09a9);

}
},'getOffsets':function(_0xbeb4f3){
return this['JQUERYAVAILABLE']?(_0xbeb4f3=_0xbeb4f3['offset'](),{
'left':_0xbeb4f3['left'],'top':_0xbeb4f3['top']
}):{
'left':_0xbeb4f3['offsetLeft'],'top':_0xbeb4f3['offsetTop']
};

},'attr':function(_0xcef127,_0x1ef22d,_0x37f5d1){
if('undefined'===typeof _0x37f5d1)return this['JQUERYAVAILABLE']?_0xcef127['attr'](_0x1ef22d):_0xcef127['getAttribute'](_0x1ef22d);
this['JQUERYAVAILABLE']?_0xcef127['attr'](_0x1ef22d,_0x37f5d1):_0xcef127['setAttribute'](_0x1ef22d,_0x37f5d1);

},'show':function(_0x2effa7){
_0x2effa7&&'undefined'!==typeof _0x2effa7&&(this['JQUERYAVAILABLE']?(_0x2effa7['show'](),_0x2effa7['css']('visibility','visible')):_0x2effa7&&(_0x2effa7['style']?_0x2effa7['style']['visibility']='visible':_0x2effa7[0x0]&&(_0x2effa7[0x0]['style']['visibility']='visible')));

},'hide':function(_0xa02a90){
_0xa02a90&&'undefined'!==typeof _0xa02a90&&(this['JQUERYAVAILABLE']?(_0xa02a90['hide'](),_0xa02a90['css']('visibility','hidden')):_0xa02a90&&(_0xa02a90['style']?_0xa02a90['style']['visibility']='hidden':_0xa02a90[0x0]&&(_0xa02a90[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x108d94){
for(var _0x332963=window['location']['search']['substring'](0x1)['split']('&'),_0x210bc2=0x0;
_0x210bc2<_0x332963['length'];
_0x210bc2++){
var _0x47a479=_0x332963[_0x210bc2]['match'](/([^=]+?)=(.+)/);
if(_0x47a479&&decodeURIComponent(_0x47a479[0x1])==_0x108d94)return decodeURIComponent(_0x47a479[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x589f5c=this['getQueryVariable']('device');
if(_0x589f5c)switch(_0x589f5c){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x3470e1=this['getQueryVariable']('force-rotate');
if(_0x3470e1)switch(_0x3470e1){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
},'setZIndex':function(_0x3ea7b8,_0x50810c){
this['JQUERYAVAILABLE']?_0x3ea7b8['css']('zIndex',_0x50810c):_0x3ea7b8&&(_0x3ea7b8['style']?_0x3ea7b8['style']['zIndex']=_0x50810c:_0x3ea7b8[0x0]&&(_0x3ea7b8[0x0]['style']['zIndex']=_0x50810c));

}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x0,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x0,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x4b0,0x5a0)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x4b0,0x5a0)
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
},'init':function(_0x37804b){
this['domHandler']=_0x37804b;
if('undefined'===typeof _0x37804b)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0xe3e818=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0xe3e818['x'],this['mobile']['actualSize']['y']/_0xe3e818['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0xa82fff=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0xa82fff=_0xa82fff['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0xe3e818['x']*_0xa82fff,this['mobile']['actualSize']['y']=_0xe3e818['y']*_0xa82fff,this['scaleRatioMultiplier']['x']=_0xa82fff,this['scaleRatioMultiplier']['y']=_0xa82fff;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0xe3e818=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0xe3e818['x'],this['desktop']['actualSize']['y']/_0xe3e818['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0xa82fff=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0xa82fff=_0xa82fff['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0xe3e818['x']*_0xa82fff,this['desktop']['actualSize']['y']=_0xe3e818['y']*_0xa82fff,this['scaleRatioMultiplier']['x']=_0xa82fff,this['scaleRatioMultiplier']['y']=_0xa82fff);

},'resizeLayers':function(){
for(var _0x289cd6=0x0;
_0x289cd6<this['coreDivsToResize']['length'];
_0x289cd6++){
var _0x4f1cb2=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x289cd6]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x339d4f=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x3d1cc0=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x339d4f&&(_0x339d4f=0x0),0x0>_0x3d1cc0&&(_0x3d1cc0=0x0),ig['domHandler']['resizeOffset'](_0x4f1cb2,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x339d4f,_0x3d1cc0);
var _0xbbc2f9=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x4f1cb2,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0xbbc2f9=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x339d4f=Math['min'](_0xbbc2f9['x'],_0xbbc2f9['y']),_0xbbc2f9=this['mobile']['actualResolution']['y']*_0x339d4f,_0x440040=this['mobile']['actualResolution']['x']*_0x339d4f,_0x339d4f=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0xbbc2f9/0x2),_0x3d1cc0=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x440040/0x2);
0x0>_0x339d4f&&(_0x339d4f=0x0),0x0>_0x3d1cc0&&(_0x3d1cc0=0x0),ig['domHandler']['resizeOffset'](_0x4f1cb2,Math['floor'](_0xbbc2f9),Math['floor'](_0x440040),_0x339d4f,_0x3d1cc0);

}
}
}else ig['domHandler']['resize'](_0x4f1cb2,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x4f1cb2,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x339d4f=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x3d1cc0=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x339d4f&&(_0x339d4f=0x0),0x0>_0x3d1cc0&&(_0x3d1cc0=0x0),ig['domHandler']['resizeOffset'](_0x4f1cb2,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x339d4f,_0x3d1cc0));

}for(var _0x4654fe in this['adsToResize'])_0x289cd6=ig['domHandler']['getElementById']('#'+_0x4654fe),_0x4f1cb2=ig['domHandler']['getElementById']('#'+_0x4654fe+'-Box'),_0xbbc2f9=(window['innerWidth']-this['adsToResize'][_0x4654fe]['box-width'])/0x2+'px',_0x339d4f=(window['innerHeight']-this['adsToResize'][_0x4654fe]['box-height'])/0x2+'px',_0x289cd6&&ig['domHandler']['css'](_0x289cd6,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x4f1cb2&&ig['domHandler']['css'](_0x4f1cb2,{
'left':_0xbbc2f9,'top':_0x339d4f
});
_0x289cd6=ig['domHandler']['getElementById']('#canvas'),_0x4f1cb2=ig['domHandler']['getOffsets'](_0x289cd6),_0x289cd6=_0x4f1cb2['left'],_0x4f1cb2=_0x4f1cb2['top'],_0xbbc2f9=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x4654fe in this['dynamicClickableEntityDivs']){
_0x339d4f=ig['domHandler']['getElementById']('#'+_0x4654fe);
if(ig['ua']['mobile']){
var _0x440040=this['dynamicClickableEntityDivs'][_0x4654fe]['entity_pos_x'],_0x51a550=this['dynamicClickableEntityDivs'][_0x4654fe]['entity_pos_y'],_0x708614=this['dynamicClickableEntityDivs'][_0x4654fe]['width'],_0x3d1cc0=this['dynamicClickableEntityDivs'][_0x4654fe]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x440040=Math['floor'](_0x289cd6+_0x440040*this['scaleRatioMultiplier']['x'])+'px',_0x51a550=Math['floor'](_0x4f1cb2+_0x51a550*this['scaleRatioMultiplier']['y'])+'px',_0x708614=Math['floor'](_0x708614*this['scaleRatioMultiplier']['x'])+'px',_0x3d1cc0=Math['floor'](_0x3d1cc0*this['scaleRatioMultiplier']['y'])+'px'):(_0x440040=Math['floor'](_0x440040*this['sizeRatio']['x'])+'px',_0x51a550=Math['floor'](_0x51a550*this['sizeRatio']['y'])+'px',_0x708614=Math['floor'](_0x708614*this['sizeRatio']['x'])+'px',_0x3d1cc0=Math['floor'](_0x3d1cc0*this['sizeRatio']['y'])+'px');

}else _0x440040=this['dynamicClickableEntityDivs'][_0x4654fe]['entity_pos_x'],_0x51a550=this['dynamicClickableEntityDivs'][_0x4654fe]['entity_pos_y'],_0x708614=this['dynamicClickableEntityDivs'][_0x4654fe]['width'],_0x3d1cc0=this['dynamicClickableEntityDivs'][_0x4654fe]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x440040=Math['floor'](_0x440040*this['sizeRatio']['x'])+'px',_0x51a550=Math['floor'](_0x51a550*this['sizeRatio']['y'])+'px',_0x708614=Math['floor'](_0x708614*this['sizeRatio']['x'])+'px',_0x3d1cc0=Math['floor'](_0x3d1cc0*this['sizeRatio']['y'])+'px'):(_0x440040=Math['floor'](_0x289cd6+_0x440040*this['scaleRatioMultiplier']['x'])+'px',_0x51a550=Math['floor'](_0x4f1cb2+_0x51a550*this['scaleRatioMultiplier']['y'])+'px',_0x708614=Math['floor'](_0x708614*this['scaleRatioMultiplier']['x'])+'px',_0x3d1cc0=Math['floor'](_0x3d1cc0*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x339d4f,{
'float':'left','position':'absolute','left':_0x440040,'top':_0x51a550,'width':_0x708614,'height':_0x3d1cc0,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x4654fe]['font-size']&&ig['domHandler']['css'](_0x339d4f,{
'font-size':this['dynamicClickableEntityDivs'][_0x4654fe]['font-size']*_0xbbc2f9+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x27eef9=!0x1,_0x27eef9=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x3e1e50=this['domHandler']['getElementById']('#orientate'),_0x2beee7=this['domHandler']['getElementById']('#game');
_0x27eef9?(this['domHandler']['show'](_0x3e1e50),this['domHandler']['hide'](_0x2beee7)):(this['domHandler']['show'](_0x2beee7),this['domHandler']['hide'](_0x3e1e50));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x1c5375 in this['adsToResize']){
var _0x5a95b9=ig['domHandler']['getElementById']('#'+_0x1c5375),_0x514ccc=ig['domHandler']['getElementById']('#'+_0x1c5375+'-Box'),_0x1f7ecc=(window['innerWidth']-this['adsToResize'][_0x1c5375]['box-width'])/0x2+'px',_0x2af4ea=(window['innerHeight']-this['adsToResize'][_0x1c5375]['box-height'])/0x2+'px';
_0x5a95b9&&ig['domHandler']['css'](_0x5a95b9,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x514ccc&&ig['domHandler']['css'](_0x514ccc,{
'left':_0x1f7ecc,'top':_0x2af4ea
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x1a38d9){
return _0x1a38d9['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x524ec5){
return _0x524ec5['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x5ad149){
return _0x5ad149['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x49868b){
window['scrollTo'](0x0,0x1),_0x49868b['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x110d64=window['chrome']||navigator['userAgent']['match']('CriOS'),_0xf4180e='ontouchstart'in document['documentElement'];
if(_0x110d64&&_0xf4180e){
var _0x2c50f4=_0x110d64=!0x1,_0x13e69f=0x0,_0x2b3b63=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x110d64=!0x0);

}catch(_0x4b90c5){

}try{
if(_0x110d64)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x376df5){

}_0x110d64=document['head']||document['body'],_0xf4180e=document['createElement']('style'),_0xf4180e['type']='text/css',_0xf4180e['styleSheet']?_0xf4180e['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0xf4180e['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x110d64['appendChild'](_0xf4180e);
try{
addEventListener('test',null,{
get 'passive'(){
_0x2c50f4=!0x0;

}
});

}catch(_0x536bf7){

}document['addEventListener']('touchstart',function(_0x223356){
0x1===_0x223356['touches']['length']&&(_0x13e69f=_0x223356['touches'][0x0]['clientY'],_0x2b3b63=0x0===window['pageYOffset']);

},!!_0x2c50f4&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x39f5ad){
var _0x49f9c7;
if(_0x49f9c7=_0x2b3b63){
_0x2b3b63=!0x1,_0x49f9c7=_0x39f5ad['touches'][0x0]['clientY'];
var _0x1b928d=_0x49f9c7-_0x13e69f;
_0x49f9c7=(_0x13e69f=_0x49f9c7,0x0<_0x1b928d);

}if(_0x49f9c7)return _0x39f5ad['preventDefault']();

},!!_0x2c50f4&&{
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
},'run':function(_0x412037,_0x3b91dc){
if(this['apiAvailable'][_0x412037])this['apiAvailable'][_0x412037](_0x3b91dc);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x2c5801){
this['debug']&&console['log']('play\x20sound\x20',_0x2c5801);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x462ede){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x462ede?this['stayMuteFlag']=!0x0:_0x462ede&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x422af7){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x422af7?this['stayMuteFlag']=!0x1:_0x422af7&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x4bc2ae,_0x498736){
this['parent'](_0x4bc2ae,_0x498736);
for(var _0x281762 in _0x4bc2ae)this['soundList'][_0x281762]=_0x281762,ig['music']['add'](_0x4bc2ae[_0x281762]['path']+'.*',_0x281762);
_0x498736&&_0x498736['loop']&&(ig['music']['loop']=_0x498736['loop']);

},'play':function(_0x27d7a2){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x27d7a2?ig['music']['play'](_0x27d7a2):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x4f20c9){
console['log']('impactmusic:',_0x4f20c9),ig['music']['volume']=0x0>_0x4f20c9?0x0:isNaN(_0x4f20c9)?0x1:0x1<_0x4f20c9?0x1:_0x4f20c9;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0xc6b524){
this['parent'](_0xc6b524),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x2dfbd8){
this['parent'](_0x2dfbd8),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0xedc4aa,_0x230ddc){
this['parent'](_0xedc4aa,_0x230ddc);
for(var _0x1a03e5 in _0xedc4aa){
var _0xe8fc5f=new ig['Sound'](_0xedc4aa[_0x1a03e5]['path']+'.*');
this['soundList'][_0x1a03e5]=_0xe8fc5f;

}
},'play':function(_0x31b7c6){
this['stayMuteFlag']||('object'===typeof _0x31b7c6?(console['log'](_0x31b7c6+'\x20exists'),_0x31b7c6['play']()):'string'===typeof _0x31b7c6&&this['soundList'][_0x31b7c6]['play']());

},'stop':function(_0x2f842a){
this['parent'](_0x2f842a),_0x2f842a['stop']();

},'volume':function(_0x4c755d){
ig['soundManager']['volume']=0x0>_0x4c755d?0x0:isNaN(_0x4c755d)?0x1:0x1<_0x4c755d?0x1:_0x4c755d;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x589d1d){
this['parent'](_0x589d1d),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x16e8f9){
this['parent'](_0x16e8f9),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x79351e,_0x1dd1fe){
this['parent'](_0x79351e,_0x1dd1fe);
for(var _0x54a2cd in _0x79351e){
var _0x50b03c=_0x79351e[_0x54a2cd]['path'],_0x50b03c=new Howl({
'src':[_0x50b03c+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x50b03c+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x54a2cd]=_0x50b03c;

}
},'play':function(_0x4e81f7){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x4e81f7?_0x4e81f7['play']():'string'===typeof _0x4e81f7&&this['soundList'][_0x4e81f7]['play']());

},'stop':function(_0x8d4c41){
this['parent'](_0x8d4c41),'object'===typeof _0x8d4c41?_0x8d4c41['stop']():'string'===typeof _0x8d4c41&&this['soundList'][_0x8d4c41]['stop']();

},'volume':function(_0x1db684){
for(var _0x2c2839 in this['soundList']){
if(0x0>_0x1db684){
this['soundList'][_0x2c2839]['volume'](0x0);
break;

}isNaN(_0x1db684)?this['soundList'][_0x2c2839]['volume'](0x1):0x1<_0x1db684?this['soundList'][_0x2c2839]['volume'](0x1):this['soundList'][_0x2c2839]['volume'](_0x1db684);

}
},'getVolume':function(){
for(var _0x2db4a6 in this['soundList'])return this['soundList'][_0x2db4a6]['volume']();

},'mute':function(_0x4dfe59){
this['parent'](_0x4dfe59),Howler['mute'](!0x0);

},'unmute':function(_0xe0832f){
this['parent'](_0xe0832f),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x153958,_0xcb1862){
this['parent'](_0x153958,_0xcb1862);
for(var _0x1160b0 in _0x153958){
var _0x1e3e36=_0x153958[_0x1160b0]['path'],_0x1e3e36=new Howl({
'src':[_0x1e3e36+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1e3e36+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x1160b0]=_0x1e3e36;

}
},'play':function(_0x3fefbf){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x3fefbf)this['bgmPlaying']=!0x0,_0x3fefbf['play']();
else{
if('string'===typeof _0x3fefbf)this['bgmPlaying']=!0x0,this['soundList'][_0x3fefbf]['play']();
else for(var _0x2ee907 in this['soundList']){
this['soundList'][_0x2ee907]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x4ce087){
this['parent'](_0x4ce087);
if(this['bgmPlaying']){
for(var _0x4a7616 in this['soundList'])this['soundList'][_0x4a7616]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x1436c7){
console['log']('howler',_0x1436c7);
for(var _0x35217e in this['soundList']){
if(0x0>_0x1436c7){
this['soundList'][_0x35217e]['volume'](0x0);
break;

}isNaN(_0x1436c7)?this['soundList'][_0x35217e]['volume'](0x1):0x1<_0x1436c7?this['soundList'][_0x35217e]['volume'](0x1):this['soundList'][_0x35217e]['volume'](_0x1436c7);

}
},'getVolume':function(){
for(var _0x9aa852 in this['soundList'])return this['soundList'][_0x9aa852]['volume']();

},'mute':function(_0x230f97){
this['parent'](_0x230f97),Howler['mute'](!0x0);

},'unmute':function(_0x22d47b){
this['parent'](_0x22d47b),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x4d66f3,_0x2b0b57){
this['parent'](_0x4d66f3,_0x2b0b57);
for(var _0x432434 in _0x4d66f3){
this['soundList'][_0x432434]=_0x432434;
var _0x3959dc=_0x4d66f3[_0x432434]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x3959dc+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3959dc+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x4d66f3[_0x432434]['startMp3'],'end':_0x4d66f3[_0x432434]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x1685d2){
console['log']('jukebox:',_0x1685d2),0x0>=_0x1685d2?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x1685d2)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x1685d2?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x1685d2);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x30b91a){
this['parent'](_0x30b91a),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x177eb9){
this['parent'](_0x177eb9),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x4b1e27){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x2a3bae){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x1d8d01){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x4b1e27));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x4b1e27,this['initWebAudio'](_0x4b1e27));

},'initWebAudio':function(_0x2af61f){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x64eaf4='start',_0x4b88cb='stop',_0x55d1a5=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x55d1a5['start']&&(_0x64eaf4='noteOn'),this['webaudio']['compatibility']['start']=_0x64eaf4,'function'!==typeof _0x55d1a5['stop']&&(_0x4b88cb='noteOff'),this['webaudio']['compatibility']['stop']=_0x4b88cb;
for(var _0xebe052 in _0x2af61f){
this['soundList'][_0xebe052]=_0xebe052;
var _0x4b88cb=_0x2af61f[_0xebe052]['path'],_0x64eaf4=_0x4b88cb+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x5c9683=_0x4b88cb+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x5c9683=_0x64eaf4):(_0x4b88cb=navigator['userAgent']['toLowerCase'](),-0x1!=_0x4b88cb['indexOf']('safari')&&-0x1>=_0x4b88cb['indexOf']('chrome')&&(_0x5c9683=_0x64eaf4),_0x4b88cb['indexOf']('win64')&&(_0x5c9683=_0x64eaf4));
var _0x448d41=new XMLHttpRequest();
_0x448d41['open']('GET',_0x5c9683,!0x0),_0x448d41['responseType']='arraybuffer',_0x448d41['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x448d41['response'],function(_0x4a40c3){
this['webaudio']['buffer']=_0x4a40c3,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x5c9683+'\x22.');

});

}['bind'](this),_0x448d41['send']();
if(0x4==_0x448d41['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x4e5a73){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x2af61f));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x80e6d4=function(){
var _0x47d400=webaudio['context'],_0x2db226=_0x47d400['createBuffer'](0x1,0x1,0x5622),_0x5192bf=_0x47d400['createBufferSource']();
_0x5192bf['buffer']=_0x2db226,_0x5192bf['connect'](_0x47d400['destination']),'undefined'===typeof _0x5192bf['start']?_0x5192bf['noteOn'](0x0):_0x5192bf['start'](0x0),setTimeout(function(){
(_0x5192bf['playbackState']===_0x5192bf['PLAYING_STATE']||_0x5192bf['playbackState']===_0x5192bf['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x80e6d4,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x80e6d4,!0x1);

}
},'initHTML5Audio':function(_0x2f5f12){
if(this['useHTML5Audio']&&this['audio']){
var _0x1c0b8d=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x1c0b8d['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x1c0b8d['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x1c0b8d['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x1c0b8d['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x1c0b8d['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x1c0b8d['canPlayType']('audio/x-m4a;
')||_0x1c0b8d['canPlayType']('audio/m4a;
')||_0x1c0b8d['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x1c0b8d['canPlayType']('audio/x-mp4;
')||_0x1c0b8d['canPlayType']('audio/mp4;
')||_0x1c0b8d['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x1c0b8d['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x39d324 in _0x2f5f12){
this['soundList'][_0x39d324]=_0x39d324;
var _0xaee923=_0x2f5f12[_0x39d324]['path'],_0x1c0b8d=_0xaee923+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xaee923=_0xaee923+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x3df4bc=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x3df4bc=_0x1c0b8d:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x3df4bc=_0xaee923);
if(_0x3df4bc){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x3df4bc=_0xaee923):(_0x2f5f12=navigator['userAgent']['toLowerCase'](),-0x1!=_0x2f5f12['indexOf']('safari')&&-0x1>=_0x2f5f12['indexOf']('chrome')&&(_0x3df4bc=_0xaee923)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x3df4bc,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x3df4bc,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x56a12a=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x56a12a,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x56a12a,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x138fb4,_0x3123fd){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x3123fd&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x1ec86e='start',_0x10a6c2='stop',_0x15f869=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x15f869['start']&&(_0x1ec86e='noteOn'),this['webaudio']['compatibility']['start']=_0x1ec86e,'function'!==typeof _0x15f869['stop']&&(_0x10a6c2='noteOff'),this['webaudio']['compatibility']['stop']=_0x10a6c2,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0xef9dd5){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x138fb4||isNaN(_0x138fb4))_0x138fb4=0x0,this['pausedTime']&&(_0x138fb4=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x138fb4,this['webaudio']['buffer']['duration']-_0x138fb4),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x138fb4));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x138fb4);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x3115a6=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x138fb4)&&(_0x138fb4=0x0,this['pausedTime']&&(_0x138fb4=this['pausedTime'])),_0x1ec86e=this['_duration']-_0x138fb4,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x41b20f=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x41b20f;

}this['play']();

}['bind'](this),0x3e8*_0x1ec86e+this['playDelay']),0x4===_0x3115a6['readyState']||!_0x3115a6['readyState']&&navigator['isCocoonJS'])_0x3115a6['readyState']=0x4,_0x3115a6['currentTime']=_0x138fb4,_0x3115a6['muted']=this['muteFlag']||_0x3115a6['muted'],_0x3115a6['volume']=this['_volume'],setTimeout(function(){
_0x3115a6['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x4ab21b=function(){
typeof('function'==this['play'])&&(this['play'](),_0x3115a6['removeEventListener']('canplaythrough',_0x4ab21b,!0x1));

}['bind'](this);
_0x3115a6['addEventListener']('canplaythrough',_0x4ab21b,!0x1);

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
var _0x293b7a=this['audio'];
0x4==_0x293b7a['readyState']&&(this['pausedTime']=_0x293b7a['currentTime'],_0x293b7a['currentTime']=0x0,_0x293b7a['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x3d9610){
if(isNaN(_0x3d9610)||null==_0x3d9610)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x3d9610,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x162fb1){
this['parent'](_0x162fb1),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x49584d){
this['parent'](_0x49584d),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-info')['defines'](function(){
SoundInfo=ig['Class']['extend']({
'FORMATS':{
'OGG':'.ogg','MP3':'.mp3'
},'sfx':{
'staticSound':{
'path':'media/audio/play/static'
},'logosplash1':{
'path':'media/audio/opening/logosplash1'
},'logosplash2':{
'path':'media/audio/opening/logosplash2'
},'click':{
'path':'media/audio/play/click'
},'duck':{
'path':'media/audio/play/duck/duck'
},'duck1':{
'path':'media/audio/play/duck/duck1'
},'duck2':{
'path':'media/audio/play/duck/duck2'
},'duck3':{
'path':'media/audio/play/duck/duck3'
},'duck4':{
'path':'media/audio/play/duck/duck4'
},'duck5':{
'path':'media/audio/play/duck/duck5'
},'rifle1':{
'path':'media/audio/play/weapon/rifle1'
},'rifle2':{
'path':'media/audio/play/weapon/rifle2'
},'reload_rifle':{
'path':'media/audio/play/weapon/reload_rifle'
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

},'muteSFX':function(_0x4c1609){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x4c1609);

},'muteBGM':function(_0xa2e199){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0xa2e199);

},'unmuteSFX':function(_0x30104d){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x30104d);

},'unmuteBGM':function(_0x5e1324){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x5e1324);

},'muteAll':function(_0x4aab88){
this['muteSFX'](_0x4aab88),this['muteBGM'](_0x4aab88);

},'unmuteAll':function(_0x414091){
this['unlockWebAudio'](),this['unmuteSFX'](_0x414091),this['unmuteBGM'](_0x414091);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x3dacaf;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x138d15=this['bgmPlayer']['jukeboxPlayer'];
if(_0x138d15){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x3dacaf=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x53286c=0.1;
ig['ua']['mobile']&&(_0x53286c=0.115,ig['ua']['android']&&(_0x53286c=0.45,_0x3dacaf&&(_0x53286c=0.3))),_0x138d15['settings']['spritemap']['music']&&(_0x3dacaf=_0x138d15['settings']['spritemap']['music']['end']-_0x53286c,_0x138d15['getCurrentTime']()>=_0x3dacaf&&(_0x3dacaf=_0x138d15['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x138d15['play'](_0x3dacaf,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x53286c)):_0x138d15['setCurrentTime'](_0x3dacaf)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x3dacaf=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x53286c=0.1,ig['ua']['mobile']&&(_0x53286c=0.115,ig['ua']['android']&&(_0x53286c=0.45,_0x3dacaf&&(_0x53286c=0.3))),_0x138d15=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x138d15=0.05),ig['music']['currentTrack']&&(_0x3dacaf=ig['music']['currentTrack']['duration']-_0x53286c,ig['music']['currentTrack']['currentTime']>=_0x3dacaf&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x138d15,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x53286c)):ig['music']['currentTrack']['currentTime']=_0x138d15)));

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.visibility-handler')['requires']('plugins.audio.sound-handler')['defines'](function(){
ig['VisibilityHandler']=ig['Class']['extend']({
'version':'1.1.1','config':{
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
var _0x1623e8=null;
return this['browserPrefixes']['forEach'](function(_0x42d21e){
if(this['getHiddenPropertyName'](_0x42d21e)in document)return _0x1623e8=_0x42d21e;

}['bind'](this)),_0x1623e8;

},'getHiddenPropertyName':function(_0x1a7a60){
return _0x1a7a60?_0x1a7a60+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x2d7d72){
return(_0x2d7d72?_0x2d7d72:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x36b265){
return _0x36b265?_0x36b265+'VisibilityState':'visibilityState';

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

},'focus':function(_0x348026){
window['focus']&&_0x348026&&window['focus']();

},'handleDelayedEvent':function(_0x4be498){
if(!this['hasView']()||'pause'===_0x4be498['type']||'pageHide'===_0x4be498['type']||'blur'===_0x4be498['type']||'focusout'===_0x4be498['type']){
if('blur'===_0x4be498['type']||'focusout'===_0x4be498['type']){
if(_0x4be498['srcElement']&&('INPUT'===_0x4be498['srcElement']['tagName']||'TEXTAREA'===_0x4be498['srcElement']['tagName']))return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x4be498);

}if('focus'===_0x4be498['type']||'focusin'===_0x4be498['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x4be498);

},'startDelayedEventHandler':function(_0x9875c2){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x188e85){
this['handleDelayedEvent'](_0x188e85);

}['bind'](this,_0x9875c2),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x9875c2):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x4cde39){
this['handleDelayedEvent'](_0x4cde39);

}['bind'](this,_0x9875c2),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x9875c2):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x322499){
this['handleDelayedEvent'](_0x322499);

}['bind'](this,_0x9875c2),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x9875c2);

},'onChange':function(_0x4c0394){
this['startDelayedEventHandler'](_0x4c0394);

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

},'isSet':function(_0x5d0b17){
return null!==this['get'](_0x5d0b17);

},'initUnset':function(_0x4c7a8c,_0x5cb98c){
null===this['get'](_0x4c7a8c)&&this['set'](_0x4c7a8c,_0x5cb98c);

},'get':function(_0x185fab){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x185fab));

}catch(_0x343da8){
return window['localStorage']['getItem'](_0x185fab);

}
},'getInt':function(_0x2469be){
return~~this['get'](_0x2469be);

},'getFloat':function(_0x1a90d5){
return parseFloat(this['get'](_0x1a90d5));

},'getBool':function(_0x11807a){
return!!this['get'](_0x11807a);

},'key':function(_0x54afc1){
return this['isCapable']()?window['localStorage']['key'](_0x54afc1):null;

},'set':function(_0x5ba56e,_0x14542e){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x5ba56e,JSON['stringify'](_0x14542e));

}catch(_0x491579){
console['log'](_0x491579);

}
},'setHighest':function(_0x4e8861,_0x3fad67){
_0x3fad67>this['getFloat'](_0x4e8861)&&this['set'](_0x4e8861,_0x3fad67);

},'remove':function(_0x3efc70){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x3efc70);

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
for(var _0x490413 in this['bindings']){
this[_0x490413]=_0x490413;
for(var _0x2387df=0x0;
_0x2387df<this['bindings'][_0x490413]['length'];
_0x2387df++)ig['input']['bind'](this['bindings'][_0x490413][_0x2387df],_0x490413);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
var _0x16d82f=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']);
return this['pos']['set'](ig['input']['mouse']['x']*_0x16d82f/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']*_0x16d82f/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x2ab3ee in this['bindings']){
this[_0x2ab3ee]=_0x2ab3ee;
for(var _0x9dfa1=0x0;
_0x9dfa1<this['bindings'][_0x2ab3ee]['length'];
_0x9dfa1++)ig['input']['bind'](this['bindings'][_0x2ab3ee][_0x9dfa1],_0x2ab3ee);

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
var _0x2fea91=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x2fea91&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x2fea91;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x236181){
return'object'==typeof _0x236181?_0x236181['pressed']:0x1==_0x236181;

},'buttonDown':function(_0x4b3dc0){
if(_0x4b3dc0=this['bindings'][_0x4b3dc0])this['states'][_0x4b3dc0]=!0x0,this['downLocks'][_0x4b3dc0]||(this['presses'][_0x4b3dc0]=!0x0,this['downLocks'][_0x4b3dc0]=!0x0);

},'buttonUp':function(_0xb80440){
if((_0xb80440=this['bindings'][_0xb80440])&&this['downLocks'][_0xb80440]&&!this['upLocks'][_0xb80440])this['states'][_0xb80440]=!0x1,this['releases'][_0xb80440]=!0x0,this['upLocks'][_0xb80440]=!0x0;

},'clearPressed':function(){
for(var _0x3cd020 in this['releases'])this['states'][_0x3cd020]=!0x1,this['downLocks'][_0x3cd020]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x3745da,_0x514191){
this['bindings'][_0x3745da]=_0x514191;

},'unbind':function(_0x4266f7){
this['releases'][this['bindings'][_0x4266f7]]=!0x0,this['bindings'][_0x4266f7]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x317350){
return this['states'][_0x317350];

},'pressed':function(_0x41b7f9){
return this['presses'][_0x41b7f9];

},'released':function(_0x24c527){
return this['releases'][_0x24c527];

},'clamp':function(_0x237edd,_0x16a9ad,_0x48e7a9){
return _0x237edd<_0x16a9ad?_0x16a9ad:_0x237edd>_0x48e7a9?_0x48e7a9:_0x237edd;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x599037 in this['bindings']){
for(var _0x416047=!0x1,_0x106877=0x0;
_0x106877<this['list']['length'];
_0x106877++){
var _0x18034c=this['list'][_0x106877];
if(_0x18034c&&_0x18034c['buttons']&&this['buttonPressed'](_0x18034c['buttons'][_0x599037])){
_0x416047=!0x0;
break;

}
}_0x416047?this['buttonDown'](_0x599037):this['buttonUp'](_0x599037);

}for(_0x106877=0x0;
_0x106877<this['list']['length'];
_0x106877++)if((_0x18034c=this['list'][_0x106877])&&_0x18034c['axes']){
_0x599037=_0x18034c['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x416047=_0x18034c['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x5a77c4=_0x18034c['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x18034c=_0x18034c['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x599037)?0x0:_0x599037,this['leftStick']['y']+=isNaN(_0x416047)?0x0:_0x416047,this['rightStick']['x']+=isNaN(_0x5a77c4)?0x0:_0x5a77c4,this['rightStick']['y']+=isNaN(_0x18034c)?0x0:_0x18034c;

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
for(var _0x32822d in this['bindings'])for(var _0x5baf5e=0x0;
_0x5baf5e<this['bindings'][_0x32822d]['length'];
_0x5baf5e++)ig['gamepadInput']['bind'](this['bindings'][_0x32822d][_0x5baf5e],_0x32822d);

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
for(var _0x45ee63=[],_0x353c70=0x0;
_0x353c70<ig['multitouchInput']['touches']['length'];
_0x353c70++){
var _0x2b365d=ig['multitouchInput']['touches'][_0x353c70];
_0x45ee63['push']({
'x':_0x2b365d['x'],'y':_0x2b365d['y']
});

}return _0x45ee63;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x58b6a6){
if(ig['ua']['touchDevice']){
var _0x57db7a=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1dd741=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x57db7a=ig['system']['scale']*(_0x57db7a/ ig['system']['realWidth']),_0x1dd741=ig['system']['scale']*(_0x1dd741/ ig['system']['realHeight']);
if(_0x58b6a6['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x58b6a6['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x4478a6={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4478a6=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3c486b=0x0;
_0x3c486b<_0x58b6a6['touches']['length'];
_0x3c486b++){
var _0xedc5c5=_0x58b6a6['touches'][_0x3c486b];
_0xedc5c5&&this['touches']['push']({
'x':(_0xedc5c5['clientX']-_0x4478a6['left'])/_0x57db7a,'y':(_0xedc5c5['clientY']-_0x4478a6['top'])/_0x1dd741
});

}
}else this['windowMove'](_0x58b6a6);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xd83eba){

}
},'touchdown':function(_0x361730){
var _0xa1809a=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x579501=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0xa1809a=ig['system']['scale']*(_0xa1809a/ ig['system']['realWidth']),_0x579501=ig['system']['scale']*(_0x579501/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x361730);
else{
if(ig['ua']['touchDevice']&&_0x361730['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x361730['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x8ffc3b={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x8ffc3b=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x4f1273=0x0;
_0x4f1273<_0x361730['touches']['length'];
_0x4f1273++){
var _0x270664=_0x361730['touches'][_0x4f1273];
_0x270664&&this['touches']['push']({
'x':(_0x270664['clientX']-_0x8ffc3b['left'])/_0xa1809a,'y':(_0x270664['clientY']-_0x8ffc3b['top'])/_0x579501
});

}
}
}
},'touchup':function(_0x3558bc){
var _0x24cccf=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x24cccf=ig['system']['scale']*(_0x24cccf/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x3558bc);
else{
this['lastEventUp']=_0x3558bc;
var _0x30eaee={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x30eaee=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x3558bc=(_0x3558bc['changedTouches'][0x0]['clientX']-_0x30eaee['left'])/_0x24cccf;
for(_0x24cccf=0x0;
_0x24cccf<this['touches']['length'];
_0x24cccf++)this['touches'][_0x24cccf]['x']>=_0x3558bc-0x28&&this['touches'][_0x24cccf]['x']<=_0x3558bc+0x28&&this['touches']['splice'](_0x24cccf,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5232f8){

}
},'windowKeyDown':function(_0x102c1c){
var _0x5def90=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3336e9=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5def90=ig['system']['scale']*(_0x5def90/ ig['system']['realWidth']),_0x3336e9=ig['system']['scale']*(_0x3336e9/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x3ded4a={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3ded4a=ig['system']['canvas']['getBoundingClientRect']()),_0x102c1c=_0x102c1c['changedTouches']?_0x102c1c['changedTouches']:[_0x102c1c];
for(var _0x5ad94c=0x0;
_0x5ad94c<_0x102c1c['length'];
++_0x5ad94c){
for(var _0x1c752b=_0x102c1c[_0x5ad94c],_0x398f20='undefined'!=typeof _0x1c752b['identifier']?_0x1c752b['identifier']:'undefined'!=typeof _0x1c752b['pointerId']?_0x1c752b['pointerId']:0x1,_0x12d128=(_0x1c752b['clientX']-_0x3ded4a['left'])/_0x5def90,_0x1c752b=(_0x1c752b['clientY']-_0x3ded4a['top'])/_0x3336e9,_0x51df25=0x0;
_0x51df25<this['touches']['length'];
++_0x51df25)this['touches'][_0x51df25]['identifier']==_0x398f20&&this['touches']['splice'](_0x51df25,0x1);
this['touches']['push']({
'x':_0x12d128,'y':_0x1c752b,'identifier':_0x398f20
});

}for(_0x5def90=0x0;
_0x5def90<this['touches']['length'];
_0x5def90++);

}
},'windowKeyUp':function(_0xdb7c66){
_0xdb7c66='undefined'!=typeof _0xdb7c66['identifier']?_0xdb7c66['identifier']:'undefined'!=typeof _0xdb7c66['pointerId']?_0xdb7c66['pointerId']:0x1;
for(var _0x445ab6=0x0;
_0x445ab6<this['touches']['length'];
++_0x445ab6)this['touches'][_0x445ab6]['identifier']==_0xdb7c66&&this['touches']['splice'](_0x445ab6,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x45aaa9){

}
},'windowMove':function(_0x50d519){
var _0x4a88a8=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x72a2a9=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4a88a8=ig['system']['scale']*(_0x4a88a8/ ig['system']['realWidth']),_0x72a2a9=ig['system']['scale']*(_0x72a2a9/ ig['system']['realHeight']),_0x2d4315={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2d4315=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x53d963='undefined'!=typeof _0x50d519['identifier']?_0x50d519['identifier']:'undefined'!=typeof _0x50d519['pointerId']?_0x50d519['pointerId']:0x1,_0x3c720b=0x0;
_0x3c720b<this['touches']['length'];
++_0x3c720b)if(this['touches'][_0x3c720b]['identifier']==_0x53d963){
var _0x3b9110=(_0x50d519['clientY']-_0x2d4315['top'])/_0x72a2a9;
this['touches'][_0x3c720b]['x']=(_0x50d519['clientX']-_0x2d4315['left'])/_0x4a88a8,this['touches'][_0x3c720b]['y']=_0x3b9110;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x456120){

}
},'clear':function(){
for(var _0x815236=0x0;
_0x815236<this['released']['length'];
++_0x815236)this['released'][_0x815236]&&(this['released']['splice'](_0x815236,0x1),_0x815236--);

},'pollMultitouch':function(_0x2d726a){
!this['multitouchCapable']&&0x1<_0x2d726a&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x18e3c2,_0x5926e9){
for(var _0x1c5794=0x0;
_0x1c5794<_0x5926e9['length'];
_0x1c5794++)for(var _0x49a095=0x0;
_0x49a095<_0x18e3c2['length'];
_0x49a095++)_0x18e3c2[_0x49a095]['identifier']===_0x5926e9[_0x1c5794]['identifier']&&(_0x18e3c2['splice'](_0x49a095,0x1),_0x49a095--);

},'updateSizeProperties':function(){
var _0x1e20cb=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5771ad=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x1e20cb/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x5771ad/ ig['system']['realHeight']);

},'upgrade':function(_0x5af620,_0x5e51e7,_0x22f12a){
var _0x3454fe={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3454fe=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x289a6e=(_0x22f12a['clientX']-_0x3454fe['left'])/this['scaleX'],_0x3454fe=(_0x22f12a['clientY']-_0x3454fe['top'])/this['scaleY'],_0xb26309=0x0;
_0xb26309<_0x5af620['length'];
_0xb26309++)if(void 0x0!==typeof _0x5af620[_0xb26309]['identifier']&&void 0x0!==typeof _0x22f12a['identifier']&&_0x22f12a['identifier']===_0x5af620[_0xb26309]['identifier']){
_0x5af620['splice'](_0xb26309,0x1),_0x5e51e7['push']({
'identifier':_0x22f12a['identifier'],'x':_0x289a6e,'y':_0x3454fe
});
break;

}
},'updateArray':function(_0x104c7c,_0x22240f){
var _0x3a741e={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3a741e=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x369fb4=(_0x22240f['clientX']-_0x3a741e['left'])/this['scaleX'],_0x3a741e=(_0x22240f['clientY']-_0x3a741e['top'])/this['scaleY'],_0xe16388=0x0;
_0xe16388<_0x104c7c['length'];
_0xe16388++)if(void 0x0!==typeof _0x104c7c[_0xe16388]['identifier']&&void 0x0!==typeof _0x22240f['identifier']&&_0x22240f['identifier']===_0x104c7c[_0xe16388]['identifier']){
_0x104c7c[_0xe16388]['x']=_0x369fb4,_0x104c7c[_0xe16388]['y']=_0x3a741e;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x558453,_0x136aa8){
null===this['get'](_0x558453)&&this['set'](_0x558453,_0x136aa8);

},'set':function(_0x19942e,_0x5c4ee1){
this['tempData'][_0x19942e]=JSON['stringify'](_0x5c4ee1);

},'setHighest':function(_0x3bfe39,_0x29f7d8){
_0x29f7d8>this['getFloat'](_0x3bfe39)&&this['set'](_0x3bfe39,_0x29f7d8);

},'get':function(_0x4f4138){
return'undefined'==typeof this['tempData'][_0x4f4138]?null:JSON['parse'](this['tempData'][_0x4f4138]);

},'getInt':function(_0x38250e){
return~~this['get'](_0x38250e);

},'getFloat':function(_0x5f0220){
return parseFloat(this['get'](_0x5f0220));

},'getBool':function(_0x1b71b5){
return!!this['get'](_0x1b71b5);

},'isSet':function(_0x4af2c0){
return null!==this['get'](_0x4af2c0);

},'remove':function(_0x4c0225){
delete this['tempData'][_0x4c0225];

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

}catch(_0x3392cb){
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

},'press':function(_0x3cabfe){
return ig['input']['pressed'](_0x3cabfe)||this['gamepad']&&this['gamepad']['press'](_0x3cabfe)?!0x0:!0x1;

},'held':function(_0x3c2bee){
return ig['input']['state'](_0x3c2bee)||this['gamepad']&&this['gamepad']['state'](_0x3c2bee)?!0x0:!0x1;

},'release':function(_0x16bfd0){
return ig['input']['released'](_0x16bfd0)||this['gamepad']&&this['gamepad']['released'](_0x16bfd0)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x2e043d,_0x47061e,_0x1e60cf,_0x5ad0e6,_0x3ac6e3){
return _0x2e043d['x']>_0x47061e+_0x5ad0e6||_0x2e043d['x']<_0x47061e||_0x2e043d['y']>_0x1e60cf+_0x3ac6e3||_0x2e043d['y']<_0x1e60cf?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x18dd7d){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x41137c){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x41137c):null;

},'storageGet':function(_0x2e6b7e){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x2e6b7e):null;

},'storageSet':function(_0x2001dd,_0xc75d27){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x2001dd,_0xc75d27):null;

},'assert':function(_0x272a55,_0x1f78d1,_0x5deb60){
if(_0x1f78d1!==_0x5deb60)throw'actualValue:'+_0x1f78d1+'\x20not\x20equal\x20to\x20testValue:'+_0x5deb60+'\x20at\x20'+_0x272a55;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.storage-manager')['requires']('impact.game','plugins.io.io-manager')['defines'](function(){
ig['Game']['prototype']['name']='MJS-Game',ig['Game']['prototype']['version']='1.0.0',ig['Game']['prototype']['sessionData']={

},ig['Game']['prototype']['initData']=function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0,'tutorial':!0x0
};

},ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

},ig['Game']['prototype']['loadAll']=function(){
var _0x538bd7=this['storage']['get'](this['storageName']);
if(null===_0x538bd7||'undefined'===typeof _0x538bd7)_0x538bd7=this['initData']();
for(var _0x5297fc in _0x538bd7)this['sessionData'][_0x5297fc]=_0x538bd7[_0x5297fc];
this['storage']['set'](this['storageName'],_0x538bd7);

},ig['Game']['prototype']['saveAll']=function(){
var _0x5b9e60=this['storage']['get'](this['storageName']),_0x370caa;
for(_0x370caa in _0x5b9e60)_0x5b9e60[_0x370caa]=this['sessionData'][_0x370caa];
this['storage']['set'](this['storageName'],_0x5b9e60);

},ig['Game']['prototype']['load']=function(_0x2dc6ff){
return this['storage']['get'](this['storageName'])[_0x2dc6ff];

},ig['Game']['prototype']['save']=function(_0x53b7d8,_0x1eb504){
var _0x28426a=this['storage']['get'](this['storageName']);
_0x28426a[_0x53b7d8]=_0x1eb504,this['storage']['set'](this['storageName'],_0x28426a);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','background':new ig['Image']('media/graphics/sprites/background.png'),'foreground':new ig['Image']('media/graphics/sprites/foreground.png'),'logo':new ig['Image']('media/graphics/sprites/title.png'),'sliderBG':new ig['Image']('media/graphics/sprites/slider-bg.png'),'sliderFill':new ig['Image']('media/graphics/sprites/slider.png'),'init':function(_0x5bb062,_0x17c79b){
this['parent'](_0x5bb062,_0x17c79b),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent'](),this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame),this['draw']();

},'tapToStartDiv':function(_0xe7d1a5){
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
\x20font-size:30px;
\x20border-radius:\x205px;
\x20position:\x20relative;
\x20float:\x20left;
\x20top:\x2050%;
\x20left:\x2050%;
\x20transform:\x20translate(-50%,\x20-50%);
\x27><div\x20style=\x27padding:20px\x2050px;
\x20font-family:\x20staatliches;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>',(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x9a618f){
console['log'](_0x9a618f);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0xe7d1a5&&_0xe7d1a5();

});

}
},'drawCheck':0x0,'drawForeground':function(){
var _0x2d4fb6=Math['floor'](ig['system']['width']/this['foreground']['width'])+0x2;
if(!(Infinity===_0x2d4fb6||0x1>_0x2d4fb6)){
for(var _0x1a65d4=0x0;
_0x1a65d4<_0x2d4fb6;
_0x1a65d4++)ig['system']['context']['drawImage'](this['foreground']['data'],-0x64+_0x1a65d4*this['foreground']['width']-0x96*_0x1a65d4,ig['system']['height']-this['foreground']['height']+0x64,this['foreground']['width'],this['foreground']['height']);

}
},'drawLogo':function(){
var _0x4dc8f8=ig['system']['context'],_0x2ae846=this['logo']['width']>ig['system']['width']?(ig['system']['width']-0x28)/this['logo']['width']:0x1,_0x2ddf30=this['logo']['width']*_0x2ae846,_0x2ae846=this['logo']['height']*_0x2ae846;
x=ig['system']['width']/0x2-_0x2ddf30/0x2,y=ig['system']['height']/0x2-0x1f4,_0x4dc8f8['drawImage'](this['logo']['data'],x,y,_0x2ddf30,_0x2ae846);

},'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['drawImage'](this['background']['data'],0x0,0x0,ig['system']['width'],ig['system']['height']),this['drawForeground'](),this['drawLogo']();
var _0x26b9f4=0.5*(ig['system']['height']+this['logo']['height'])+0x23;
this['sliderBG']['drawImage']===Function?this['sliderBG']['drawImage'](0.5*(ig['system']['width']-this['sliderBG']['width']),_0x26b9f4,this['sliderBG']['width'],this['sliderBG']['height']):this['sliderBG']['draw'](0.5*(ig['system']['width']-this['sliderBG']['width']),_0x26b9f4);
var _0x377ce2=this['sliderFill']['width']*this['_drawStatus'];
this['sliderFill']['drawImage']===Function?this['sliderFill']['drawImage'](0x0,0x0,_0x377ce2,this['sliderFill']['height'],0.5*(ig['system']['width']-this['sliderFill']['width']),_0x26b9f4+(this['sliderBG']['height']-this['sliderFill']['height'])/0x2,_0x377ce2,this['sliderFill']['height']):ig['system']['context']['drawImage'](this['sliderFill']['data'],0x0,0x0,_0x377ce2,this['sliderFill']['height'],0.5*(ig['system']['width']-this['sliderFill']['width']),_0x26b9f4+(this['sliderBG']['height']-this['sliderFill']['height'])/0x2,_0x377ce2,this['sliderFill']['height']);
var _0x377ce2=_STRINGS['Splash']['Loading'],_0xed226=ig['system']['width']/0x2+0x8,_0x26b9f4=_0x26b9f4+this['sliderBG']['height']/0x2+0x2;
ig['system']['context']['textAlign']='center',ig['system']['context']['textBaseline']='middle',ig['system']['context']['font']='bold\x2044px\x20staatliches',ig['system']['context']['fillStyle']='#603813',ig['system']['context']['fillText'](_0x377ce2,_0xed226,_0x26b9f4),this['drawVersion']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x1ff122=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x1ff122['save'](),_0x1ff122['textBaseline']='bottom',_0x1ff122['textAlign']='left',_0x1ff122['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x1ff122['fillStyle']=fillStyle||'#ffffff',_0x1ff122['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x1ff122['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x4d8b8a){
for(var _0xeabc15=0x0;
_0xeabc15<this['length'];
++_0xeabc15)if(this[_0xeabc15]===_0x4d8b8a)return _0xeabc15;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x5f05b7=[],_0x5cc268=0x0;
_0x5cc268<this['tweens']['length'];
_0x5cc268++)this['tweens'][_0x5cc268]['update'](),this['tweens'][_0x5cc268]['complete']||_0x5f05b7['push'](this['tweens'][_0x5cc268]);
this['tweens']=_0x5f05b7;

}
},ig['Entity']['prototype']['tween']=function(_0x451018,_0x10812e,_0x42e2d2){
return _0x451018=new ig['Tween'](this,_0x451018,_0x10812e,_0x42e2d2),this['tweens']['push'](_0x451018),_0x451018;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x4273ae=0x0;
_0x4273ae<this['tweens']['length'];
_0x4273ae++)this['tweens'][_0x4273ae]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x4239be=0x0;
_0x4239be<this['tweens']['length'];
_0x4239be++)this['tweens'][_0x4239be]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x20f50b){
for(var _0x9fdc0b=0x0;
_0x9fdc0b<this['tweens']['length'];
_0x9fdc0b++)this['tweens'][_0x9fdc0b]['stop'](_0x20f50b);

},ig['Tween']=function(_0x226d51,_0x10d92d,_0x4fb90f,_0x5d02a7){
var _0x1fcf0d={

},_0x51cca3={

},_0x91ceda={

},_0x2c863e=0x0,_0x25a5cd=!0x1,_0x18b799=!0x1,_0x16eb0d=!0x1;
this['duration']=_0x4fb90f,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=this['onUpdate']=this['onAfterDelay']=null,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x5d02a7),this['loopNum']=this['loopCount'],this['chain']=function(_0x32ab27){
_0x16eb0d=_0x32ab27;

},this['initEnd']=function(_0x5e6585,_0x1844a3,_0x31376e){
if('object'!==typeof _0x1844a3[_0x5e6585])_0x31376e[_0x5e6585]=_0x1844a3[_0x5e6585];
else{
for(subprop in _0x1844a3[_0x5e6585])_0x31376e[_0x5e6585]||(_0x31376e[_0x5e6585]={

}),this['initEnd'](subprop,_0x1844a3[_0x5e6585],_0x31376e[_0x5e6585]);

}
},this['initStart']=function(_0x49d3f8,_0x28b172,_0x3604eb,_0x1e8f63){
if('object'!==typeof _0x3604eb[_0x49d3f8])'undefined'!==typeof _0x28b172[_0x49d3f8]&&(_0x1e8f63[_0x49d3f8]=_0x3604eb[_0x49d3f8]);
else{
for(subprop in _0x3604eb[_0x49d3f8])_0x1e8f63[_0x49d3f8]||(_0x1e8f63[_0x49d3f8]={

}),'undefined'!==typeof _0x28b172[_0x49d3f8]&&this['initStart'](subprop,_0x28b172[_0x49d3f8],_0x3604eb[_0x49d3f8],_0x1e8f63[_0x49d3f8]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x2c863e=0x0,-0x1==_0x226d51['tweens']['indexOf'](this)&&_0x226d51['tweens']['push'](this),_0x18b799=!0x0,_0x25a5cd=new ig['Timer']();
for(var _0x316d73 in _0x10d92d)this['initEnd'](_0x316d73,_0x10d92d,_0x51cca3);
for(_0x316d73 in _0x51cca3)this['initStart'](_0x316d73,_0x51cca3,_0x226d51,_0x1fcf0d),this['initDelta'](_0x316d73,_0x91ceda,_0x226d51,_0x51cca3);

},this['initDelta']=function(_0x3b179f,_0x26c2fc,_0x2fe05a,_0x131d0c){
if('object'!==typeof _0x131d0c[_0x3b179f])_0x26c2fc[_0x3b179f]=_0x131d0c[_0x3b179f]-_0x2fe05a[_0x3b179f];
else{
for(subprop in _0x131d0c[_0x3b179f])_0x26c2fc[_0x3b179f]||(_0x26c2fc[_0x3b179f]={

}),this['initDelta'](subprop,_0x26c2fc[_0x3b179f],_0x2fe05a[_0x3b179f],_0x131d0c[_0x3b179f]);

}
},this['propUpdate']=function(_0x332d4c,_0x42358d,_0x5a08ea,_0x20e9c1,_0x5f3a95){
if('object'!==typeof _0x5a08ea[_0x332d4c])_0x42358d[_0x332d4c]='undefined'!=typeof _0x5a08ea[_0x332d4c]?_0x5a08ea[_0x332d4c]+_0x20e9c1[_0x332d4c]*_0x5f3a95:_0x42358d[_0x332d4c];
else{
for(subprop in _0x5a08ea[_0x332d4c])this['propUpdate'](subprop,_0x42358d[_0x332d4c],_0x5a08ea[_0x332d4c],_0x20e9c1[_0x332d4c],_0x5f3a95);

}
},this['propSet']=function(_0x1a5e6d,_0x8659b2,_0x3dfe9f){
if('object'!==typeof _0x8659b2[_0x1a5e6d])_0x3dfe9f[_0x1a5e6d]=_0x8659b2[_0x1a5e6d];
else{
for(subprop in _0x8659b2[_0x1a5e6d])_0x3dfe9f[_0x1a5e6d]||(_0x3dfe9f[_0x1a5e6d]={

}),this['propSet'](subprop,_0x8659b2[_0x1a5e6d],_0x3dfe9f[_0x1a5e6d]);

}
},this['update']=function(){
if(!_0x18b799)return!0x1;
if(this['delay']){
if(_0x25a5cd['delta']()<this['delay'])return;
this['delay']=0x0,_0x25a5cd['reset']();
if(this['onAfterDelay']instanceof Function)this['onAfterDelay']();

}if(this['paused']||this['complete'])return!0x1;
var _0x40fe43=(_0x25a5cd['delta']()+_0x2c863e)/this['duration'],_0x40fe43=0x1<_0x40fe43?0x1:_0x40fe43,_0x35d3af=this['easing'](_0x40fe43);
for(property in _0x91ceda)this['propUpdate'](property,_0x226d51,_0x1fcf0d,_0x91ceda,_0x35d3af);
if(this['onUpdate']instanceof Function)this['onUpdate']();
if(0x1<=_0x40fe43){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete']instanceof Function)this['onComplete']();
return _0x16eb0d&&_0x16eb0d['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x1fcf0d)this['propSet'](property,_0x1fcf0d,_0x226d51);
_0x2c863e=0x0,_0x25a5cd['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x40fe43={

},_0x35d3af={

},ig['merge'](_0x40fe43,_0x51cca3),ig['merge'](_0x35d3af,_0x1fcf0d),ig['merge'](_0x1fcf0d,_0x40fe43),ig['merge'](_0x51cca3,_0x35d3af);
for(property in _0x51cca3)this['initDelta'](property,_0x91ceda,_0x226d51,_0x51cca3);
_0x2c863e=0x0,_0x25a5cd['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x25a5cd&&_0x25a5cd['delta']&&(_0x2c863e+=_0x25a5cd['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x25a5cd&&_0x25a5cd['reset']&&_0x25a5cd['reset']();

},this['stop']=function(_0x4fe6fe){
_0x4fe6fe&&(this['loop']=this['complete']=this['paused']=!0x1,_0x2c863e+=_0x4fb90f,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x57b697){
return _0x57b697;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x59590a){
return _0x59590a*_0x59590a;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x18d0f9){
return-_0x18d0f9*(_0x18d0f9-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x47c297){
return 0x1>(_0x47c297*=0x2)?0.5*_0x47c297*_0x47c297:-0.5*(--_0x47c297*(_0x47c297-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x3eba13){
return _0x3eba13*_0x3eba13*_0x3eba13;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x4f75cc){
return--_0x4f75cc*_0x4f75cc*_0x4f75cc+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x52b4c2){
return 0x1>(_0x52b4c2*=0x2)?0.5*_0x52b4c2*_0x52b4c2*_0x52b4c2:0.5*((_0x52b4c2-=0x2)*_0x52b4c2*_0x52b4c2+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x2ae47c){
return _0x2ae47c*_0x2ae47c*_0x2ae47c*_0x2ae47c;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x1ee680){
return-(--_0x1ee680*_0x1ee680*_0x1ee680*_0x1ee680-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x3ea795){
return 0x1>(_0x3ea795*=0x2)?0.5*_0x3ea795*_0x3ea795*_0x3ea795*_0x3ea795:-0.5*((_0x3ea795-=0x2)*_0x3ea795*_0x3ea795*_0x3ea795-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x36aa28){
return _0x36aa28*_0x36aa28*_0x36aa28*_0x36aa28*_0x36aa28;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x47fb44){
return(_0x47fb44-=0x1)*_0x47fb44*_0x47fb44*_0x47fb44*_0x47fb44+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x2088b0){
return 0x1>(_0x2088b0*=0x2)?0.5*_0x2088b0*_0x2088b0*_0x2088b0*_0x2088b0*_0x2088b0:0.5*((_0x2088b0-=0x2)*_0x2088b0*_0x2088b0*_0x2088b0*_0x2088b0+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x126ebd){
return-Math['cos'](_0x126ebd*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x320a06){
return Math['sin'](_0x320a06*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x41fdf7){
return-0.5*(Math['cos'](Math['PI']*_0x41fdf7)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x2fe56f){
return 0x0==_0x2fe56f?0x0:Math['pow'](0x2,0xa*(_0x2fe56f-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x33f15d){
return 0x1==_0x33f15d?0x1:-Math['pow'](0x2,-0xa*_0x33f15d)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x31ac61){
return 0x0==_0x31ac61?0x0:0x1==_0x31ac61?0x1:0x1>(_0x31ac61*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x31ac61-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x31ac61-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x4478fd){
return-(Math['sqrt'](0x1-_0x4478fd*_0x4478fd)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x38ce0a){
return Math['sqrt'](0x1- --_0x38ce0a*_0x38ce0a);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x3a1004){
return 0x1>(_0x3a1004/=0.5)?-0.5*(Math['sqrt'](0x1-_0x3a1004*_0x3a1004)-0x1):0.5*(Math['sqrt'](0x1-(_0x3a1004-=0x2)*_0x3a1004)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x15fa2a){
var _0x59ace6,_0x3dcb97=0.1,_0x1c7628=0.4;
if(0x0==_0x15fa2a)return 0x0;
if(0x1==_0x15fa2a)return 0x1;
return _0x1c7628||(_0x1c7628=0.3),!_0x3dcb97||0x1>_0x3dcb97?(_0x3dcb97=0x1,_0x59ace6=_0x1c7628/0x4):_0x59ace6=_0x1c7628/(0x2*Math['PI'])*Math['asin'](0x1/_0x3dcb97),-(_0x3dcb97*Math['pow'](0x2,0xa*(_0x15fa2a-=0x1))*Math['sin'](0x2*(_0x15fa2a-_0x59ace6)*Math['PI']/_0x1c7628));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0xa15859){
var _0x112f0a,_0x3f9edd=0.1,_0x262bec=0.4;
if(0x0==_0xa15859)return 0x0;
if(0x1==_0xa15859)return 0x1;
return _0x262bec||(_0x262bec=0.3),!_0x3f9edd||0x1>_0x3f9edd?(_0x3f9edd=0x1,_0x112f0a=_0x262bec/0x4):_0x112f0a=_0x262bec/(0x2*Math['PI'])*Math['asin'](0x1/_0x3f9edd),_0x3f9edd*Math['pow'](0x2,-0xa*_0xa15859)*Math['sin'](0x2*(_0xa15859-_0x112f0a)*Math['PI']/_0x262bec)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x200197){
var _0x3f6b88,_0x4bfeec=0.1,_0x278d48=0.4;
if(0x0==_0x200197)return 0x0;
if(0x1==_0x200197)return 0x1;
return _0x278d48||(_0x278d48=0.3),!_0x4bfeec||0x1>_0x4bfeec?(_0x4bfeec=0x1,_0x3f6b88=_0x278d48/0x4):_0x3f6b88=_0x278d48/(0x2*Math['PI'])*Math['asin'](0x1/_0x4bfeec),0x1>(_0x200197*=0x2)?-0.5*_0x4bfeec*Math['pow'](0x2,0xa*(_0x200197-=0x1))*Math['sin'](0x2*(_0x200197-_0x3f6b88)*Math['PI']/_0x278d48):0.5*_0x4bfeec*Math['pow'](0x2,-0xa*(_0x200197-=0x1))*Math['sin'](0x2*(_0x200197-_0x3f6b88)*Math['PI']/_0x278d48)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x5f4716){
return _0x5f4716*_0x5f4716*(2.70158*_0x5f4716-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x26882a){
return(_0x26882a-=0x1)*_0x26882a*(2.70158*_0x26882a+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x311284){
return 0x1>(_0x311284*=0x2)?0.5*_0x311284*_0x311284*(3.5949095*_0x311284-2.5949095):0.5*((_0x311284-=0x2)*_0x311284*(3.5949095*_0x311284+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x34bfed){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x34bfed);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x29fb68){
return(_0x29fb68/=0x1)<0x1/2.75?7.5625*_0x29fb68*_0x29fb68:_0x29fb68<0x2/2.75?7.5625*(_0x29fb68-=1.5/2.75)*_0x29fb68+0.75:_0x29fb68<2.5/2.75?7.5625*(_0x29fb68-=2.25/2.75)*_0x29fb68+0.9375:7.5625*(_0x29fb68-=2.625/2.75)*_0x29fb68+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x2ac8aa){
return 0.5>_0x2ac8aa?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x2ac8aa):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x2ac8aa-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x102b59,_0x424023){
var _0x41c852=_0x102b59['length']-0x1,_0x4abdee=_0x41c852*_0x424023,_0x5bbf7b=Math['floor'](_0x4abdee),_0x3d9af9=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x424023?_0x3d9af9(_0x102b59[0x0],_0x102b59[0x1],_0x4abdee):0x1<_0x424023?_0x3d9af9(_0x102b59[_0x41c852],_0x102b59[_0x41c852-0x1],_0x41c852-_0x4abdee):_0x3d9af9(_0x102b59[_0x5bbf7b],_0x102b59[_0x5bbf7b+0x1>_0x41c852?_0x41c852:_0x5bbf7b+0x1],_0x4abdee-_0x5bbf7b);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x41f5ce){
for(var _0x4da5c9=0x0;
_0x4da5c9<this['length'];
++_0x4da5c9)if(this[_0x4da5c9]===_0x41f5ce)return _0x4da5c9;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x26eeb6){
this['_tweens']['push'](_0x26eeb6);

},'remove':function(_0x59cdba){
_0x59cdba=this['_tweens']['indexOf'](_0x59cdba),-0x1!==_0x59cdba&&this['_tweens']['splice'](_0x59cdba,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x417fba=0x0,_0x2c97c0=null;
_0x417fba<this['_tweens']['length'];
)_0x2c97c0=this['_tweens'][_0x417fba],_0x2c97c0['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x2c97c0),_0x2c97c0['pause']()),_0x417fba++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x17f361=0x0;
_0x17f361<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x17f361]['resume'](),_0x17f361++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x1d5b3c,_0x6858c6){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x17be30=0x0;
for(_0x1d5b3c=void 0x0!==_0x1d5b3c?_0x1d5b3c:ig['game']['tweens']['now']();
_0x17be30<this['_tweens']['length'];
)this['_tweens'][_0x17be30]['update'](_0x1d5b3c)||_0x6858c6?_0x17be30++:this['_tweens']['splice'](_0x17be30,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x3c85e8){
this['_object']=_0x3c85e8;

},'to':function(_0x32f4e7,_0x315d45){
return this['_valuesEnd']=_0x32f4e7,void 0x0!==_0x315d45&&(this['_duration']=_0x315d45),this;

},'start':function(_0x266c0f){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x266c0f?_0x266c0f:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x5663d8 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x5663d8]instanceof Array){
if(0x0===this['_valuesEnd'][_0x5663d8]['length'])continue;
this['_valuesEnd'][_0x5663d8]=[this['_object'][_0x5663d8]]['concat'](this['_valuesEnd'][_0x5663d8]);

}void 0x0!==this['_object'][_0x5663d8]&&(this['_valuesStart'][_0x5663d8]=this['_object'][_0x5663d8],!0x1===this['_valuesStart'][_0x5663d8]instanceof Array&&(this['_valuesStart'][_0x5663d8]*=0x1),this['_valuesStartRepeat'][_0x5663d8]=this['_valuesStart'][_0x5663d8]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x43ea51=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x43ea51,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x55c62b=0x0,_0x4fc8c3=this['_chainedTweens']['length'];
_0x55c62b<_0x4fc8c3;
_0x55c62b++)this['_chainedTweens'][_0x55c62b]['stop']();

},'delay':function(_0x5209c8){
return this['_delayTime']=_0x5209c8,this;

},'repeat':function(_0x702874){
return this['_repeat']=_0x702874,this;

},'repeatDelay':function(_0x47f294){
return this['_repeatDelayTime']=_0x47f294,this;

},'yoyo':function(_0x5d8dd5){
return this['_yoyo']=_0x5d8dd5,this;

},'easing':function(_0x2e2a2b){
return this['_easingFunction']=_0x2e2a2b,this;

},'interpolation':function(_0x1c4e5){
return this['_interpolationFunction']=_0x1c4e5,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x52ed2c){
return this['_onStartCallback']=_0x52ed2c,this;

},'onUpdate':function(_0x17e88d){
return this['_onUpdateCallback']=_0x17e88d,this;

},'onComplete':function(_0x18c732){
return this['_onCompleteCallback']=_0x18c732,this;

},'onStop':function(_0x50c1cf){
return this['_onStopCallback']=_0x50c1cf,this;

},'onPause':function(_0x51b4de){
return this['_onPauseCallback']=_0x51b4de,this;

},'onResume':function(_0x318dfc){
return this['_onResumeCallback']=_0x318dfc,this;

},'update':function(_0x3287d9){
var _0xbcd4ff,_0x5c4af6,_0x1d1270;
if(_0x3287d9<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x5c4af6=(_0x3287d9-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x5c4af6=0x1<_0x5c4af6?0x1:_0x5c4af6,_0x1d1270=this['_easingFunction'](_0x5c4af6);
for(_0xbcd4ff in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0xbcd4ff]){
var _0x372358=this['_valuesStart'][_0xbcd4ff]||0x0,_0x3ef18b=this['_valuesEnd'][_0xbcd4ff];
_0x3ef18b instanceof Array?this['_object'][_0xbcd4ff]=this['_interpolationFunction'](_0x3ef18b,_0x1d1270):('string'===typeof _0x3ef18b&&(_0x3ef18b='+'===_0x3ef18b['charAt'](0x0)||'-'===_0x3ef18b['charAt'](0x0)?_0x372358+parseFloat(_0x3ef18b):parseFloat(_0x3ef18b)),'number'===typeof _0x3ef18b&&(this['_object'][_0xbcd4ff]=_0x372358+(_0x3ef18b-_0x372358)*_0x1d1270));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x1d1270);
if(0x1===_0x5c4af6){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0xbcd4ff in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0xbcd4ff]&&(this['_valuesStartRepeat'][_0xbcd4ff]=_valuesStartRepeat[_0xbcd4ff]+parseFloat(_valuesEnd[_0xbcd4ff])),this['_yoyo']&&(_0x5c4af6=this['_valuesStartRepeat'][_0xbcd4ff],this['_valuesStartRepeat'][_0xbcd4ff]=this['_valuesEnd'][_0xbcd4ff],this['_valuesEnd'][_0xbcd4ff]=_0x5c4af6),this['_valuesStart'][_0xbcd4ff]=this['_valuesStartRepeat'][_0xbcd4ff];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x3287d9+this['_repeatDelayTime']:_0x3287d9+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x3287d9=0x0;
for(_0xbcd4ff=this['_chainedTweens']['length'];
_0x3287d9<_0xbcd4ff;
_0x3287d9++)this['_chainedTweens'][_0x3287d9]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x4a387b=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0xdbde6a,_0x9223c8){
var _0x79e979=_0xdbde6a['length']-0x1,_0xc70a5b=_0x79e979*_0x9223c8,_0x5a49f8=Math['floor'](_0xc70a5b),_0xda6ad5=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x9223c8?_0xda6ad5(_0xdbde6a[0x0],_0xdbde6a[0x1],_0xc70a5b):0x1<_0x9223c8?_0xda6ad5(_0xdbde6a[_0x79e979],_0xdbde6a[_0x79e979-0x1],_0x79e979-_0xc70a5b):_0xda6ad5(_0xdbde6a[_0x5a49f8],_0xdbde6a[_0x5a49f8+0x1>_0x79e979?_0x79e979:_0x5a49f8+0x1],_0xc70a5b-_0x5a49f8);

},'Bezier':function(_0x12e763,_0x306901){
for(var _0x189bed=0x0,_0x17223f=_0x12e763['length']-0x1,_0x1ae4c6=Math['pow'],_0x383b25=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x15814b=0x0;
_0x15814b<=_0x17223f;
_0x15814b++)_0x189bed+=_0x1ae4c6(0x1-_0x306901,_0x17223f-_0x15814b)*_0x1ae4c6(_0x306901,_0x15814b)*_0x12e763[_0x15814b]*_0x383b25(_0x17223f,_0x15814b);
return _0x189bed;

},'CatmullRom':function(_0x1e24cd,_0x1f2916){
var _0x4a6192=_0x1e24cd['length']-0x1,_0x52d848=_0x4a6192*_0x1f2916,_0x2f6e8b=Math['floor'](_0x52d848),_0xaa6aca=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x1e24cd[0x0]===_0x1e24cd[_0x4a6192]?(0x0>_0x1f2916&&(_0x2f6e8b=Math['floor'](_0x52d848=_0x4a6192*(0x1+_0x1f2916))),_0xaa6aca(_0x1e24cd[(_0x2f6e8b-0x1+_0x4a6192)%_0x4a6192],_0x1e24cd[_0x2f6e8b],_0x1e24cd[(_0x2f6e8b+0x1)%_0x4a6192],_0x1e24cd[(_0x2f6e8b+0x2)%_0x4a6192],_0x52d848-_0x2f6e8b)):0x0>_0x1f2916?_0x1e24cd[0x0]-(_0xaa6aca(_0x1e24cd[0x0],_0x1e24cd[0x0],_0x1e24cd[0x1],_0x1e24cd[0x1],-_0x52d848)-_0x1e24cd[0x0]):0x1<_0x1f2916?_0x1e24cd[_0x4a6192]-(_0xaa6aca(_0x1e24cd[_0x4a6192],_0x1e24cd[_0x4a6192],_0x1e24cd[_0x4a6192-0x1],_0x1e24cd[_0x4a6192-0x1],_0x52d848-_0x4a6192)-_0x1e24cd[_0x4a6192]):_0xaa6aca(_0x1e24cd[_0x2f6e8b?_0x2f6e8b-0x1:0x0],_0x1e24cd[_0x2f6e8b],_0x1e24cd[_0x4a6192<_0x2f6e8b+0x1?_0x4a6192:_0x2f6e8b+0x1],_0x1e24cd[_0x4a6192<_0x2f6e8b+0x2?_0x4a6192:_0x2f6e8b+0x2],_0x52d848-_0x2f6e8b);

},'Utils':{
'Linear':function(_0x880099,_0x1d52c1,_0x59fcd0){
return(_0x1d52c1-_0x880099)*_0x59fcd0+_0x880099;

},'Bernstein':function(_0xabdbb3,_0x2ced12){
var _0x404254=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x404254(_0xabdbb3)/_0x404254(_0x2ced12)/_0x404254(_0xabdbb3-_0x2ced12);

},'Factorial':function(_0x411a92){
var _0x3e3e5c=0x1;
if(_0x4a387b[_0x411a92])return _0x4a387b[_0x411a92];
for(var _0x5df4e8=_0x411a92;
0x1<_0x5df4e8;
_0x5df4e8--)_0x3e3e5c*=_0x5df4e8;
return _0x4a387b[_0x411a92]=_0x3e3e5c;

},'CatmullRom':function(_0x5bdc55,_0x279bc8,_0xac7585,_0x1a211d,_0x2258f5){
_0x5bdc55=0.5*(_0xac7585-_0x5bdc55),_0x1a211d=0.5*(_0x1a211d-_0x279bc8);
var _0x36791f=_0x2258f5*_0x2258f5;
return(0x2*_0x279bc8-0x2*_0xac7585+_0x5bdc55+_0x1a211d)*_0x2258f5*_0x36791f+(-0x3*_0x279bc8+0x3*_0xac7585-0x2*_0x5bdc55-_0x1a211d)*_0x36791f+_0x5bdc55*_0x2258f5+_0x279bc8;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x41653c=getQueryVariable('webview');
if(_0x41653c)switch(_0x41653c){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x41653c=getQueryVariable('debug'))switch(_0x41653c){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x5e50a6,_0x2cc4c0){
this['game']=_0x5e50a6,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x2cc4c0);

},'loadLevel':function(_0x3748ab){
for(var _0x52a6f3 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x1e4cb0=ig['domHandler']['getElementById']('#'+_0x52a6f3);
ig['domHandler']['hide'](_0x1e4cb0);

}return this['currentLevel']=_0x3748ab,this['game']['loadLevel'](this['levels'][_0x3748ab]),!0x0;

},'loadLevelWithoutEntities':function(_0x3bc048){
return this['currentLevel']=_0x3bc048,this['game']['loadLevelWithoutEntities'](this['levels'][_0x3bc048]),!0x0;

},'append':function(_0x431c68){
return newLevels=[],'object'===typeof _0x431c68?(_0x431c68['constructor']===[]['constructor']?newLevels=_0x431c68:newLevels[0x0]=_0x431c68,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x34badf){
var _0x4a2233=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x34badf&&(_0x4a2233=i);
return 0x0<=_0x4a2233?this['loadLevel'](_0x4a2233):!0x1;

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

},'isSet':function(_0x243204){
return null!==this['get'](_0x243204);

},'initUnset':function(_0x5c48c5,_0x44f996){
null===this['get'](_0x5c48c5)&&this['set'](_0x5c48c5,_0x44f996);

},'get':function(_0xe9f4eb){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0xe9f4eb));

}catch(_0x4000c4){
return window['localStorage']['getItem'](_0xe9f4eb);

}
},'getInt':function(_0x27e01f){
return~~this['get'](_0x27e01f);

},'getFloat':function(_0x598ac8){
return parseFloat(this['get'](_0x598ac8));

},'getBool':function(_0x3bb9c3){
return!!this['get'](_0x3bb9c3);

},'key':function(_0x4a86df){
return this['isCapable']()?window['localStorage']['key'](_0x4a86df):null;

},'set':function(_0xcdfc8d,_0x1e2b0f){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0xcdfc8d,JSON['stringify'](_0x1e2b0f));

}catch(_0x518be0){
console['log'](_0x518be0);

}
},'setHighest':function(_0x5ae308,_0x3395e6){
_0x3395e6>this['getFloat'](_0x5ae308)&&this['set'](_0x5ae308,_0x3395e6);

},'remove':function(_0x38de26){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x38de26);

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

}catch(_0x394e38){

}
},'requestFullscreen':function(){
var _0x29c064=document['documentElement'];
_0x29c064['requestFullscreen']?_0x29c064['requestFullscreen']():_0x29c064['webkitRequestFullscreen']?_0x29c064['webkitRequestFullscreen']():_0x29c064['mozRequestFullScreen']?_0x29c064['mozRequestFullScreen']():_0x29c064['msRequestFullscreen']?_0x29c064['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x39d1ea){
var _0x254044=ig['Fullscreen']['divs'],_0x2d69df;
for(_0x2d69df in _0x254044)_0x254044=ig['domHandler']['getElementById']('#'+_0x2d69df),ig['domHandler']['hide'](_0x254044);
return this['parent'](_0x39d1ea);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x4e9faf=ig['Fullscreen']['divs'],_0x39de95;
for(_0x39de95 in _0x4e9faf){
var _0x37685b=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x435ae6=ig['domHandler']['getElementById']('#'+_0x39de95),_0x1d88c8=_0x4e9faf[_0x39de95]['entity_pos_x'],_0x2198b6=_0x4e9faf[_0x39de95]['entity_pos_y'],_0x12ab5d=_0x4e9faf[_0x39de95]['width'],_0xfeb628=_0x4e9faf[_0x39de95]['height'],_0x31b118=ig['domHandler']['getElementById']('#canvas'),_0x265fd8=ig['domHandler']['getOffsets'](_0x31b118);
ig['ua']['mobile']?(_0x31b118=_0x265fd8['left'],_0x265fd8=_0x265fd8['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x1d88c8=Math['floor'](_0x31b118+_0x1d88c8*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2198b6=Math['floor'](_0x265fd8+_0x2198b6*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x12ab5d=Math['floor'](_0x12ab5d*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xfeb628=Math['floor'](_0xfeb628*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x1d88c8=Math['floor'](_0x1d88c8*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2198b6=Math['floor'](_0x2198b6*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x12ab5d=Math['floor'](_0x12ab5d*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xfeb628=Math['floor'](_0xfeb628*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x31b118=_0x265fd8['left'],_0x265fd8=_0x265fd8['top'],_0x1d88c8=Math['floor'](_0x31b118+_0x1d88c8*_0x37685b)+'px',_0x2198b6=Math['floor'](_0x265fd8+_0x2198b6*_0x37685b)+'px',_0x12ab5d=Math['floor'](_0x12ab5d*_0x37685b)+'px',_0xfeb628=Math['floor'](_0xfeb628*_0x37685b)+'px'),ig['domHandler']['css'](_0x435ae6,{
'float':'left','position':'absolute','left':_0x1d88c8,'top':_0x2198b6,'width':_0x12ab5d,'height':_0xfeb628,'z-index':0x3
}),_0x4e9faf[_0x39de95]['font-size']&&ig['domHandler']['css'](_0x435ae6,{
'font-size':_0x4e9faf[_0x39de95]['font-size']*_0x37685b+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x263df6,_0x1321b2,_0x4284cb){
this['parent'](_0x263df6,_0x1321b2,_0x4284cb),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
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
var _0x109685=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x109685?(ig['domHandler']['show'](_0x109685),ig['domHandler']['attr'](_0x109685,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x32d6e4,_0x229c9d){
_0x32d6e4=this['pos']['x'],_0x229c9d=this['pos']['y'];
if(this['isReady']&&!(this['prevPos']['x']===_0x32d6e4&&this['prevPos']['y']===_0x229c9d)){
ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'];
var _0x1114ad=ig['domHandler']['getElementById']('#'+this['identifier']);
this['updateCSS'](_0x1114ad),this['prevPos']['x']=_0x32d6e4,this['prevPos']['y']=_0x229c9d;

}
},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x201e8b=this['identifier'],_0xb4a729=this['invisImagePath'],_0x58aa78=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x58aa78,'id',_0x201e8b),ig['domHandler']['attr'](_0x58aa78,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x4bb69e=ig['domHandler']['create']('a'),_0x2a891c=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x2a891c,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x2a891c,'src',_0xb4a729),ig['domHandler']['addEvent'](_0x58aa78,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x4bb69e,_0x2a891c),ig['domHandler']['appendChild'](_0x58aa78,_0x4bb69e),ig['domHandler']['appendToBody'](_0x58aa78),ig['Fullscreen']['divs'][_0x201e8b]={

},ig['Fullscreen']['divs'][_0x201e8b]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x201e8b]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x201e8b]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x201e8b]['entity_pos_y']=this['pos']['y'],this['updateCSS'](_0x58aa78);

},'updateCSS':function(_0x458456){
var _0x59cc13=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0xdce890=ig['domHandler']['getElementById']('#canvas'),_0xdce890=ig['domHandler']['getOffsets'](_0xdce890),_0x181da5=_0xdce890['left'],_0x365019=_0xdce890['top'];
console['log'](_0xdce890['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0xdce890=Math['floor'](_0x181da5+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x365019=Math['floor'](_0x365019+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x181da5=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x59cc13=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0xdce890=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x365019=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x181da5=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x59cc13=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0xdce890=ig['domHandler']['getElementById']('#canvas'),_0xdce890=ig['domHandler']['getOffsets'](_0xdce890),_0x181da5=_0xdce890['left'],_0x365019=_0xdce890['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0xdce890=Math['floor'](_0x181da5+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x365019=Math['floor'](_0x365019+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x181da5=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x59cc13=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0xdce890=Math['floor'](_0x181da5+this['pos']['x']*_0x59cc13)+'px',_0x365019=Math['floor'](_0x365019+this['pos']['y']*_0x59cc13)+'px',_0x181da5=Math['floor'](this['size']['x']*_0x59cc13)+'px',_0x59cc13=Math['floor'](this['size']['y']*_0x59cc13)+'px');
ig['domHandler']['css'](_0x458456,{
'float':'left','position':'absolute','left':_0xdce890,'top':_0x365019,'width':_0x181da5,'height':_0x59cc13,'z-index':0x3
});

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x40a1fb,_0x5dad8a,_0xde3ed5){
switch(_0xde3ed5){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x40a1fb,_0x5dad8a);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x40a1fb,_0x5dad8a);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x40a1fb,_0x5dad8a);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x40a1fb,_0x5dad8a);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x40a1fb,_0x5dad8a);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x40a1fb,_0x5dad8a);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x40a1fb,_0x5dad8a);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x40a1fb,_0x5dad8a);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x40a1fb,_0x5dad8a);
default:return this['toAnchorDefault'](_0x40a1fb,_0x5dad8a);

}
},'toAnchorDefault':function(_0xe56935,_0x75c391){
return{
'x':_0xe56935+(this['width']-this['originalWidth'])/0x2,'y':_0x75c391+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0xdb1784,_0x43ff9e){
return{
'x':_0xdb1784+this['halfWidth'],'y':_0x43ff9e+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x126bd4,_0x33dac9){
return{
'x':_0x126bd4,'y':_0x33dac9+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x3b8792,_0x3b2c77){
return{
'x':_0x3b8792+this['halfWidth'],'y':_0x3b2c77
};

},'toAnchorRightMiddle':function(_0x50b32d,_0x3cdf3c){
return{
'x':_0x50b32d+this['width'],'y':_0x3cdf3c+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x43913e,_0xba4ff){
return{
'x':_0x43913e+this['halfWidth'],'y':_0xba4ff+this['height']
};

},'toAnchorTopLeft':function(_0x4b8e58,_0x1801b4){
return{
'x':_0x4b8e58,'y':_0x1801b4
};

},'toAnchorBottomLeft':function(_0xca1900,_0x130994){
return{
'x':_0xca1900,'y':_0x130994+this['height']
};

},'toAnchorTopRight':function(_0x3145e3,_0x40b20a){
return{
'x':_0x3145e3+this['width'],'y':_0x40b20a
};

},'toAnchorBottomRight':function(_0x492d17,_0x12dd66){
return{
'x':_0x492d17+this['width'],'y':_0x12dd66+this['height']
};

},'fromPos':function(){

},'fromPosDefault':function(){

},'fromPosCenterMiddle':function(){

},'fromPosLeftMiddle':function(){

},'fromPosTopCenter':function(){

},'fromPosRightMiddle':function(){

},'fromPosBottomCenter':function(){

},'fromPosTopLeft':function(){

},'fromPosBottomLeft':function(){

},'fromPosTopRight':function(){

},'fromPosBottomRight':function(){

},'drawScaledImage':function(_0x5c2000,_0x4c6d58,_0x8bdd95,_0x52f511,_0x327d00,_0x45625d,_0xcb282a){
_0x45625d||(_0x45625d=0x0),_0xcb282a||(_0xcb282a=0x0);
var _0x8ad728=ig['system']['context'];
_0x8ad728['save'](),_0x8ad728['translate'](_0x4c6d58,_0x8bdd95),(0x1!=_0x52f511||0x1!=_0x327d00)&&_0x8ad728['scale'](_0x52f511,_0x327d00),_0x5c2000['draw'](-_0x5c2000['width']*_0x45625d,-_0x5c2000['height']*_0xcb282a),_0x8ad728['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']),ig['ua']['mobile']&&(window['innerWidth']>window['innerHeight']?(costumResolutionX=window['innerWidth'],costumResolutionY=0x4b0):(costumResolutionX=0x3c0,costumResolutionY=window['innerHeight']),this['originalResolution']=new Vector2(costumResolutionX,costumResolutionY),ig['responsive']['originalWidth']=costumResolutionX,ig['responsive']['originalHeight']=costumResolutionY);
var _0x4e6589=window['innerWidth'],_0xea170e=window['innerHeight'],_0x15cf85=_0x4e6589/_0xea170e,_0x45a211=this['originalResolution']['x']/this['originalResolution']['y'],_0x442e52=0x0,_0x3460f1=0x0;
this['windowSize']=new Vector2(_0x4e6589,_0xea170e),_0x15cf85<_0x45a211?(_0x442e52=this['originalResolution']['x'],_0x3460f1=_0x442e52/_0x15cf85,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x3460f1/this['originalResolution']['y']):(_0x3460f1=this['originalResolution']['y'],_0x442e52=_0x3460f1*_0x15cf85,ig['responsive']['scaleX']=_0x442e52/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x4e6589/_0x442e52,_0xea170e/_0x3460f1),this['desktop']['actualResolution']=new Vector2(_0x442e52,_0x3460f1),this['mobile']['actualResolution']=new Vector2(_0x442e52,_0x3460f1),this['desktop']['actualSize']=new Vector2(_0x4e6589,_0xea170e),this['mobile']['actualSize']=new Vector2(_0x4e6589,_0xea170e),ig['responsive']['width']=_0x442e52,ig['responsive']['height']=_0x3460f1,ig['responsive']['halfWidth']=_0x442e52/0x2,ig['responsive']['halfHeight']=_0x3460f1/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x5b1ec0=0x0;
_0x5b1ec0<this['coreDivsToResize']['length'];
_0x5b1ec0++){
var _0x1ed250=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x5b1ec0]),_0x5ea059=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x2101f6=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x5ea059&&(_0x5ea059=0x0),0x0>_0x2101f6&&(_0x2101f6=0x0),ig['domHandler']['resizeOffset'](_0x1ed250,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x5ea059,_0x2101f6);

}for(var _0x2b2651 in this['adsToResize'])_0x5b1ec0=ig['domHandler']['getElementById']('#'+_0x2b2651),_0x1ed250=ig['domHandler']['getElementById']('#'+_0x2b2651+'-Box'),_0x5ea059=(window['innerWidth']-this['adsToResize'][_0x2b2651]['box-width'])/0x2+'px',_0x2101f6=(window['innerHeight']-this['adsToResize'][_0x2b2651]['box-height'])/0x2+'px',_0x5b1ec0&&ig['domHandler']['css'](_0x5b1ec0,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x1ed250&&ig['domHandler']['css'](_0x1ed250,{
'left':_0x5ea059,'top':_0x2101f6
});
_0x5b1ec0=ig['domHandler']['getElementById']('#canvas'),_0x1ed250=ig['domHandler']['getOffsets'](_0x5b1ec0),_0x5b1ec0=_0x1ed250['left'],_0x1ed250=_0x1ed250['top'],_0x5ea059=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x2b2651 in this['dynamicClickableEntityDivs'])_0x2101f6=ig['domHandler']['getElementById']('#'+_0x2b2651),ig['domHandler']['css'](_0x2101f6,{
'float':'left','position':'absolute','left':Math['floor'](_0x5b1ec0+this['dynamicClickableEntityDivs'][_0x2b2651]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x1ed250+this['dynamicClickableEntityDivs'][_0x2b2651]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x2b2651]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x2b2651]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x2b2651]['font-size']&&ig['domHandler']['css'](_0x2101f6,{
'font-size':this['dynamicClickableEntityDivs'][_0x2b2651]['font-size']*_0x5ea059+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),('undefined'!==typeof BABYLON||window['BABYLON'])&&this['resizeBabylon'](),ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x8c902f=window['innerWidth'],_0xecafd8=window['innerHeight'],_0x359b6e=_0x8c902f/_0xecafd8,_0x1e0fdf=ig['responsive']['originalWidth'],_0x77abb7=ig['responsive']['originalHeight'],_0x684e41=_0x1e0fdf/_0x77abb7,_0x57a115=Math['max'](_0x1e0fdf,_0x77abb7);
ig['ua']['mobile']&&(_0x57a115=0x280),minSize=Math['min'](_0x1e0fdf,_0x77abb7),_0x359b6e>_0x684e41?(_0xecafd8>_0x77abb7&&(_0xecafd8=_0x77abb7),_0x8c902f=Math['floor'](window['innerWidth']/window['innerHeight']*_0xecafd8),_0x8c902f>_0x57a115&&(_0x8c902f=_0x57a115),_0xecafd8=Math['floor'](window['innerHeight']/window['innerWidth']*_0x8c902f)):(_0x8c902f>_0x1e0fdf&&(_0x8c902f=_0x1e0fdf),_0xecafd8=Math['floor'](window['innerHeight']/window['innerWidth']*_0x8c902f),_0xecafd8>_0x57a115&&(_0xecafd8=_0x57a115),_0x8c902f=Math['floor'](window['innerWidth']/window['innerHeight']*_0xecafd8)),_0x1e0fdf=_0x359b6e=0x1,window['innerWidth']>_0x57a115&&(_0x359b6e=window['innerWidth']/_0x57a115),window['innerHeight']>_0x57a115&&(_0x1e0fdf=window['innerHeight']/_0x57a115),wgl['system']['engine']['setSize'](_0x8c902f,_0xecafd8),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x359b6e,_0x1e0fdf)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x57a115&&(ig['gameScene']['zoomFactor']=_0x57a115/minSize),ig['wglW']=_0x8c902f,ig['wglH']=_0xecafd8,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0xf5ae,_0x102bde,_0x4c0920){
this['parent'](_0xf5ae,_0x102bde,_0x4c0920),!this['anchorType']&&!_0x4c0920['anchorType']&&(this['anchorType']='none'),this['anchoredPositionX']=_0xf5ae,this['anchoredPositionY']=_0x102bde;

},'setAnchoredPosition':function(_0x46f102,_0x45a781,_0x3f8702){
_0x3f8702||(_0x3f8702='default'),this['anchorType']=_0x3f8702,this['anchoredPositionX']=_0x46f102,this['anchoredPositionY']=_0x45a781;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x35b830=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x35b830['x'],this['pos']['y']=_0x35b830['y'];

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.math.sat')['requires']('impact.impact')['defines'](function(){
ig['SAT']=ig['Class']['extend']({
'debug':!0x1,'init':function(_0x31159f){
this['debug']=_0x31159f;

},'mtvForShapeIntersect':function(_0x2bcbca,_0x1f8ea7){
var _0x255595=0x2710,_0x4baf0b=null,_0x430ed4=[],_0x2bd5e2=[];
if(_0x2bcbca['isCircle']()&&_0x1f8ea7['isCircle']())_0x430ed4['push'](_0x2bcbca['center']['subtract'](_0x1f8ea7['center'])['normalized']());
else{
if(_0x1f8ea7['isCircle']()||_0x2bcbca['isCircle']()){
if(_0x2bcbca['isCircle']()){
var _0x1a2bbe=_0x1f8ea7;
_0x1f8ea7=_0x2bcbca,_0x2bcbca=_0x1a2bbe;

}for(var _0x434414=_0x2bcbca['pointList'][0x0],_0x1ff97c=_0x1f8ea7['center']['manhattanDistance'](_0x434414),_0x1a2bbe=0x1;
_0x1a2bbe<_0x2bcbca['pointList']['length'];
_0x1a2bbe++){
var _0x1074db=_0x2bcbca['pointList'][_0x1a2bbe],_0xcd65cb=_0x1f8ea7['center']['manhattanDistance'](_0x1074db);
_0xcd65cb<_0x1ff97c&&(_0x1ff97c=_0xcd65cb,_0x434414=_0x1074db);

}_0x2bd5e2['push'](_0x1f8ea7['center']['subtract'](_0x434414)['normalized']());

}else _0x430ed4=_0x2bcbca['getNormalizedAxes'](),_0x2bd5e2=_0x1f8ea7['getNormalizedAxes']();

}for(_0x1a2bbe=0x0;
_0x1a2bbe<_0x430ed4['length'];
_0x1a2bbe++){
var _0x434414=_0x430ed4[_0x1a2bbe],_0xcd65cb=_0x2bcbca['project'](_0x434414),_0x163150=_0x1f8ea7['project'](_0x434414);
if(_0xcd65cb['overlap'](_0x163150)){
_0x1ff97c=_0xcd65cb['getOverlap'](_0x163150);
if(_0xcd65cb['contains'](_0x163150)||_0x163150['contains'](_0xcd65cb))_0x1074db=Math['abs'](_0xcd65cb['min']-_0x163150['min']),_0xcd65cb=Math['abs'](_0xcd65cb['max']-_0x163150['max']),_0x1ff97c=_0x1074db<_0xcd65cb?_0x1ff97c+_0x1074db:_0x1ff97c+_0xcd65cb;
_0x1ff97c<_0x255595&&(_0x255595=_0x1ff97c,_0x4baf0b=_0x434414);

}else return null;

}for(_0x1a2bbe=0x0;
_0x1a2bbe<_0x2bd5e2['length'];
_0x1a2bbe++)if(_0x434414=_0x2bd5e2[_0x1a2bbe],_0xcd65cb=_0x2bcbca['project'](_0x434414),_0x163150=_0x1f8ea7['project'](_0x434414),_0xcd65cb['overlap'](_0x163150)){
_0x1ff97c=_0xcd65cb['getOverlap'](_0x163150);
if(_0xcd65cb['contains'](_0x163150)||_0x163150['contains'](_0xcd65cb))_0x1074db=Math['abs'](_0xcd65cb['min']-_0x163150['min']),_0xcd65cb=Math['abs'](_0xcd65cb['max']-_0x163150['max']),_0x1ff97c=_0x1074db<_0xcd65cb?_0x1ff97c+_0x1074db:_0x1ff97c+_0xcd65cb;
_0x1ff97c<_0x255595&&(_0x255595=_0x1ff97c,_0x4baf0b=_0x434414);

}else return null;
return new ig['SAT']['MTV'](_0x4baf0b,_0x255595);

},'simpleShapeIntersect':function(_0x8c2365,_0x59f83f){
var _0x54b3a5=[],_0x21fc78=[];
if(_0x8c2365['isCircle']()&&_0x59f83f['isCircle']())_0x54b3a5['push'](_0x8c2365['center']['subtract'](_0x59f83f['center'])['normalized']());
else{
if(_0x59f83f['isCircle']()||_0x8c2365['isCircle']()){
if(_0x8c2365['isCircle']()){
var _0x16c20f=_0x59f83f;
_0x59f83f=_0x8c2365,_0x8c2365=_0x16c20f;

}for(var _0x5da812=_0x8c2365['pointList'][0x0],_0x148a30=_0x59f83f['center']['manhattanDistance'](_0x5da812),_0x16c20f=0x1;
_0x16c20f<_0x8c2365['pointList']['length'];
_0x16c20f++){
var _0x576367=_0x8c2365['pointList'][_0x16c20f],_0x204184=_0x59f83f['center']['manhattanDistance'](_0x576367);
_0x204184<_0x148a30&&(_0x148a30=_0x204184,_0x5da812=_0x576367);

}_0x21fc78['push'](_0x59f83f['center']['subtract'](_0x5da812)['normalized']());

}else _0x54b3a5=_0x8c2365['getNormalizedAxes'](),_0x21fc78=_0x59f83f['getNormalizedAxes']();

}for(_0x16c20f=0x0;
_0x16c20f<_0x54b3a5['length'];
_0x16c20f++)if(_0x148a30=_0x54b3a5[_0x16c20f],_0x5da812=_0x8c2365['project'](_0x148a30),_0x148a30=_0x59f83f['project'](_0x148a30),!_0x5da812['overlap'](_0x148a30))return!0x1;
for(_0x16c20f=0x0;
_0x16c20f<_0x21fc78['length'];
_0x16c20f++)if(_0x148a30=_0x21fc78[_0x16c20f],_0x5da812=_0x8c2365['project'](_0x148a30),_0x148a30=_0x59f83f['project'](_0x148a30),!_0x148a30['overlap'](_0x5da812))return!0x1;
return!0x0;

}
}),ig['SAT']['Vector2D']=ig['Class']['extend']({
'x':0x0,'y':0x0,'init':function(_0x5038b4,_0x287e35){
this['x']=_0x5038b4,this['y']=_0x287e35;

},'subtract':function(_0x2554cd){
return new ig['SAT']['Vector2D'](this['x']-_0x2554cd['x'],this['y']-_0x2554cd['y']);

},'getNormal':function(){
return new ig['SAT']['Vector2D'](-this['y'],this['x']);

},'getNormalizedNormal':function(){
return new ig['SAT']['Vector2D'](-this['y'],this['x'])['normalized']();

},'normalized':function(){
var _0x390391=Math['sqrt'](this['x']*this['x']+this['y']*this['y']);
return 0x0==_0x390391?new ig['SAT']['Vector2D'](0x0,0x0):new ig['SAT']['Vector2D'](this['x']/_0x390391,this['y']/_0x390391);

},'distance':function(_0x302442){
var _0x3fdd98=_0x302442['x']-this['x'];
return _0x302442=_0x302442['y']-this['y'],Math['sqrt'](_0x3fdd98*_0x3fdd98+_0x302442*_0x302442);

},'manhattanDistance':function(_0x1a9a19){
var _0x23f78f=_0x1a9a19['x']-this['x'];
return _0x1a9a19=_0x1a9a19['y']-this['y'],_0x23f78f*_0x23f78f+_0x1a9a19*_0x1a9a19;

},'dotProduct':function(_0x102115){
return this['x']*_0x102115['x']+this['y']*_0x102115['y'];

},'crossProduct':function(_0x28c4a5){
return this['x']*_0x28c4a5['y']-this['y']*_0x28c4a5['x'];

},'getAngle':function(_0x34ed5){
return Math['atan2'](this['crossProduct'](_0x34ed5),this['dotProduct'](_0x34ed5));

}
}),ig['SAT']['Shape']=ig['Class']['extend']({
'pointList':[],'center':null,'init':function(_0x6e9468){
this['pointList']=[];
for(var _0x3b1942=0x0;
_0x3b1942<_0x6e9468['length'];
_0x3b1942++){
var _0x4a2be8=_0x6e9468[_0x3b1942];
this['pointList']['push'](new ig['SAT']['Vector2D'](_0x4a2be8['x'],_0x4a2be8['y']));

}
},'isCircle':function(){
return!0x1;

},'getAxes':function(){
var _0x3dff83=[];
if(0x1>=this['pointList']['length'])return _0x3dff83;
if(0x2==this['pointList']['length']){
var _0xcd0fd1=this['pointList'][0x0],_0x2528f6=this['pointList'][0x1],_0xcd0fd1=_0xcd0fd1['subtract'](_0x2528f6),_0xcd0fd1=_0xcd0fd1['getNormal']();
return(0x0!=_0xcd0fd1['x']||0x0!=_0xcd0fd1['y'])&&_0x3dff83['push'](_0xcd0fd1),_0x3dff83;

}for(var _0x39b6cd=0x0;
_0x39b6cd<this['pointList']['length'];
_0x39b6cd++)_0xcd0fd1=this['pointList'][_0x39b6cd],_0x2528f6=this['pointList'][_0x39b6cd+0x1==this['pointList']['length']?0x0:_0x39b6cd+0x1],_0xcd0fd1=_0xcd0fd1['subtract'](_0x2528f6),_0xcd0fd1=_0xcd0fd1['getNormal'](),(0x0!=_0xcd0fd1['x']||0x0!=_0xcd0fd1['y'])&&_0x3dff83['push'](_0xcd0fd1);
return _0x3dff83;

},'getNormalizedAxes':function(){
for(var _0x5b5eb3=[],_0xff1e3b=0x0;
_0xff1e3b<this['pointList']['length'];
_0xff1e3b++){
var _0x2ebabf=this['pointList'][_0xff1e3b]['subtract'](this['pointList'][_0xff1e3b+0x1==this['pointList']['length']?0x0:_0xff1e3b+0x1])['getNormalizedNormal']();
(0x0!=_0x2ebabf['x']||0x0!=_0x2ebabf['y'])&&_0x5b5eb3['push'](_0x2ebabf);

}return _0x5b5eb3;

},'project':function(_0x38d120){
return new ig['SAT']['Projection'](this['pointList'],_0x38d120);

}
}),ig['SAT']['Circle']=ig['SAT']['Shape']['extend']({
'center':null,'radius':0x0,'init':function(_0x114e30,_0x41db79){
this['center']=new ig['SAT']['Vector2D'](_0x114e30['x'],_0x114e30['y']),this['radius']=_0x41db79;

},'isCircle':function(){
return!0x0;

},'getAxes':function(){
return[];

},'getNormalizedAxes':function(){
return[];

},'project':function(_0x33273c){
var _0x29f00b=new ig['SAT']['Projection']([],_0x33273c);
return _0x33273c=this['center']['dotProduct'](_0x33273c),_0x29f00b['min']=_0x33273c-this['radius'],_0x29f00b['max']=_0x33273c+this['radius'],_0x29f00b;

}
}),ig['SAT']['Projection']=ig['Class']['extend']({
'min':null,'max':null,'init':function(_0xc5e8a2,_0x518972){
if(!_0xc5e8a2||0x0>=_0xc5e8a2['length'])return this;
this['min']=_0xc5e8a2[0x0]['dotProduct'](_0x518972),this['max']=_0xc5e8a2[0x0]['dotProduct'](_0x518972);
for(var _0x438cce=0x1;
_0x438cce<_0xc5e8a2['length'];
_0x438cce++){
var _0x1f28ad=_0xc5e8a2[_0x438cce]['dotProduct'](_0x518972);
this['min']>_0x1f28ad&&(this['min']=_0x1f28ad),_0x1f28ad>this['max']&&(this['max']=_0x1f28ad);

}
},'overlap':function(_0x210068){
return!(this['max']<_0x210068['min']||_0x210068['max']<this['min']);

},'getOverlap':function(_0x5304a9){
var _0x1d44ba=this['max']-_0x5304a9['min'];
return _0x5304a9=_0x5304a9['max']-this['min'],_0x5304a9<_0x1d44ba&&(_0x1d44ba=_0x5304a9),_0x1d44ba;

},'contains':function(_0x5c44e5){
var _0x49b412=this['max']-this['min'];
if(_0x5c44e5['max']-_0x5c44e5['min']<_0x49b412){
var _0x45048b=this['max']-_0x5c44e5['min'];
0x0>=_0x45048b&&(_0x45048b=_0x5c44e5['max']-this['min']);
if(_0x45048b>=_0x49b412)return!0x0;

}return!0x1;

}
}),ig['SAT']['MTV']=ig['Class']['extend']({
'axis':null,'overlapAmount':0x0,'init':function(_0x4d53a0,_0x4fee34){
this['axis']=_0x4d53a0,this['overlapAmount']=_0x4fee34;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.costum.timer')['requires']('impact.timer','impact.entity','impact.game')['defines'](function(){
ig['Game']['inject']({
'countUp':function(_0x4db24c){
return _0x4db24c=new CountUp(_0x4db24c||{

}),this['entities']['push'](_0x4db24c),_0x4db24c['name']&&(this['namedEntities'][_0x4db24c['name']]=_0x4db24c),_0x4db24c;

},'clock':function(_0x3fe619){
return _0x3fe619=new Clock(_0x3fe619||{

}),this['entities']['push'](_0x3fe619),_0x3fe619['name']&&(this['namedEntities'][_0x3fe619['name']]=_0x3fe619),_0x3fe619;

},'countDown':function(_0x968171,_0x80a153){
var _0x38539d=new CountDown(_0x968171,_0x80a153||{

});
return this['entities']['push'](_0x38539d),_0x38539d['name']&&(this['namedEntities'][_0x38539d['name']]=_0x38539d),_0x38539d;

},'clockDown':function(_0x3e9ebb,_0x253eff,_0x57c15c,_0x38065f,_0x9f52d2){
return _0x3e9ebb=new ClockDown(_0x3e9ebb,_0x253eff,_0x57c15c,_0x38065f,_0x9f52d2||{

}),this['entities']['push'](_0x3e9ebb),_0x3e9ebb['name']&&(this['namedEntities'][_0x3e9ebb['name']]=_0x3e9ebb),_0x3e9ebb;

}
}),EntityCostumTimer=ig['Entity']['extend']({
'timer':null,'onStop':null,'onReset':null,'run':!0x1,'init':function(_0x4ec7eb){
this['id']=++ig['Entity']['_lastId'],ig['merge'](this,_0x4ec7eb);

},'start':function(){
this['timer']||(this['timer']=new ig['Timer']()),this['run']=!0x0,this['timer']['reset']();

},'stop':function(){
this['timer']&&(this['run']=!0x1);
if(this['onStop']instanceof Function)this['onStop']();

},'pause':function(){
this['timer']&&this['timer']['pause']();

},'resume':function(){
this['timer']&&this['timer']['unpause']();

},'reset':function(){
this['timer']&&this['timer']['reset']();
if(this['onReset']instanceof Function)this['onReset']();

}
}),CountDown=EntityCostumTimer['extend']({
'seconds':0x0,'onTimeOut':null,'init':function(_0x50aa0a,_0x448ba9){
this['id']=++ig['Entity']['_lastId'],this['seconds']=_0x50aa0a,ig['merge'](this,_0x448ba9);

},'timeOut':function(){
this['timer']&&(this['run']=!0x1);
if(this['onTimeOut']instanceof Function)this['onTimeOut']();

},'update':function(){
this['run']&&this['timer']&&0x0>this['getTime']()&&this['timeOut']();

},'getTime':function(){
if(!this['run'])return 0x0;
if(this['timer'])return Math['floor'](this['seconds']-this['timer']['delta']());

}
}),CountUp=EntityCostumTimer['extend']({
'seconds':null,'onFinish':null,'finish':function(){
this['timer']&&(this['run']=!0x1);
if(this['onFinish']instanceof Function)this['onFinish']();

},'update':function(){
this['run']&&this['seconds']&&this['timer']['delta']()>seconds&&this['finish']();

},'getTime':function(){
if(!this['run'])return 0x0;
if(this['timer'])return Math['abs'](Math['floor'](this['timer']['delta']()));

}
}),Clock=EntityCostumTimer['extend']({
'days':0x0,'hours':0x0,'minutes':0x0,'seconds':0x0,'update':function(){
if(this['run']&&this['timer']){
var _0x296d30=Math['abs'](Math['floor'](this['timer']['delta']()));
this['days']=Math['floor'](_0x296d30/0x15180),this['hours']=Math['floor'](_0x296d30/0xe10%0x18),this['minutes']=Math['floor'](_0x296d30/0x3c%0x3c),this['seconds']=_0x296d30%0x3c;

}
},'addHours':function(_0x454105){
for(this['hours']+=_0x454105;
0x18<=this['hours'];
)this['hours']-=0x18,this['days']++;

},'addMinutes':function(_0xdfd941){
for(this['minutes']+=_0xdfd941;
0x3c<=this['minutes'];
)this['minutes']-=0x3c,this['hours']++;

},'addSeconds':function(_0x2be90a){
for(this['seconds']+=_0x2be90a;
0x3c<=this['seconds'];
)this['seconds']-=0x3c,this['minutes']++;

},'getClockString':function(){
return{
'd':0x63<this['days']?this['days']:('0'+this['days'])['slice'](-0x2),'h':('0'+this['hours'])['slice'](-0x2),'m':('0'+this['minutes'])['slice'](-0x2),'s':('0'+this['seconds'])['slice'](-0x2)
};

}
}),ClockDown=Clock['extend']({
'deltaStorage':0x0,'init':function(_0x2c4583,_0x48681c,_0x58617a,_0x2920cf,_0x17964d){
this['id']=++ig['Entity']['_lastId'],this['days']=_0x2c4583,this['addSeconds'](_0x2920cf),this['addMinutes'](_0x58617a),this['addHours'](_0x48681c),ig['merge'](this,_0x17964d);

},'timeOut':function(){
this['timer']&&(this['run']=!0x1);
if(this['onTimeOut']instanceof Function)this['onTimeOut']();

},'update':function(){
if(this['run']){
if(this['timer']){
var _0x591e89=Math['abs'](Math['floor'](this['timer']['delta']()));
_0x591e89>this['deltaStorage']&&(this['deltaStorage']=_0x591e89,this['seconds']--,0x0>this['seconds']&&(this['seconds']=0x3b,this['minutes']--,0x0>this['minutes']&&(this['minutes']=0x3b,this['hours']--,0x0>this['hours']&&(this['hours']=0x18,this['days']--))));

}0x0==this['days']&&0x0==this['hours']&&(0x0==this['minutes']&&0x0==this['seconds'])&&this['timeOut']();

}
},'getClockString':function(){
return{
'd':0x63<this['days']?this['days']:('0'+this['days'])['slice'](-0x2),'h':('0'+this['hours'])['slice'](-0x2),'m':('0'+this['minutes'])['slice'](-0x2),'s':('0'+this['seconds'])['slice'](-0x2)
};

}
});

}),ig['baked']=!0x0,ig['module']('plugins.costum.interval')['requires']('impact.timer','impact.entity','impact.game')['defines'](function(){
ig['Game']['inject']({
'interval':function(_0x139451,_0x47baf4,_0x370038,_0x286757){
return _0x139451=new Interval(_0x139451,_0x47baf4,_0x370038,_0x286757||{

}),this['entities']['push'](_0x139451),_0x139451['name']&&(this['namedEntities'][_0x139451['name']]=_0x139451),_0x139451;

}
}),Interval=ig['Entity']['extend']({
'timer':new ig['Timer'](),'onStop':null,'onCall':null,'run':!0x1,'seconds':0x0,'count':0x0,'initCount':0x0,'onTimeOut':null,'init':function(_0x384ede){
this['id']=++ig['Entity']['_lastId'],ig['merge'](this,_0x384ede);

},'start':function(_0x132a3b,_0x295cc4,_0x240d61){
_0x132a3b&&(this['onCall']=_0x132a3b),_0x295cc4&&(this['seconds']=_0x295cc4),_0x240d61&&(this['count']=_0x240d61),this['run']=!0x0,this['timer']['reset']();

},'stop':function(){
this['run']=!0x1;
if(this['onStop']instanceof Function)this['onStop']();

},'pause':function(){
this['timer']['pause']();

},'resume':function(){
this['timer']['unpause']();

},'complete':function(){
this['run']=!0x1;
if(this['onComplete']instanceof Function)this['onComplete']();

},'update':function(){
if(this['run']){
if(0x0>=Math['floor'](this['seconds']-this['timer']['delta']())){
if(this['onCall']instanceof Function)this['onCall']();
this['timer']['reset'](),0x0<this['count']&&this['count']--;

}0x0==this['count']&&this['complete']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.costum.mouse-screen')['requires']('impact.game','impact.input')['defines'](function(){
ig['Game']['inject']({
'listOnMouseLeave':[],'listOnMouseEnter':[],'onMouseLeave':function(_0x54745b){
_0x54745b instanceof Function&&this['listOnMouseLeave']['push'](_0x54745b);

},'onMouseEnter':function(_0x178e2c){
_0x178e2c instanceof Function&&this['listOnMouseEnter']['push'](_0x178e2c);

}
}),ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mouseenter',this['mouseenter']['bind'](this),!0x1);

},'mouseleave':function(){
for(var _0x3ebad1=0x0;
_0x3ebad1<ig['game']['listOnMouseLeave']['length'];
_0x3ebad1++){
var _0x4585e1=ig['game']['listOnMouseLeave'][_0x3ebad1];
_0x4585e1 instanceof Function&&_0x4585e1();

}
},'mouseenter':function(){
for(var _0x4c585a=0x0;
_0x4c585a<ig['game']['listOnMouseEnter']['length'];
_0x4c585a++){
var _0x159647=ig['game']['listOnMouseEnter'][_0x4c585a];
_0x159647 instanceof Function&&_0x159647();

}
},'clearState':function(_0x2487ce){
this['actions'][_0x2487ce]=!0x1;

},'clearAllState':function(){
for(var _0x532a12 in this['actions'])this['clearState'](_0x532a12);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.costum.animation')['requires']('impact.game','impact.entity','impact.animation')['defines'](function(){
ig['AnimationSheet']['inject']({
'splitX':0x1,'splitY':0x1,'init':function(_0xc60684,_0x2e727f,_0x26e158){
this['parent'](_0xc60684,_0x2e727f,_0x26e158),void 0x0==this['width']&&(this['width']=this['image']['width']/this['splitX']),void 0x0==this['height']&&(this['height']=this['image']['height']/this['splitY']);

}
}),ig['Animation']['inject']({
'onComplete':null,'update':function(){
var _0x343d20=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x343d20/this['sequence']['length']);
if(this['stop']&&0x0<this['loopCount']){
if(this['frame']=this['sequence']['length']-0x1,this['onComplete']instanceof Function)this['onComplete']();

}else this['frame']=_0x343d20%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

}
}),ig['newAnimation']=function(_0x416a49,_0x36c154,_0x32308f,_0x29222f,_0x20bbdd,_0x4b61a0,_0x18f2b6,_0x14563b){
return _0x416a49=new ig['AnimationSheet'](_0x416a49['path'],(_0x18f2b6?_0x18f2b6:_0x416a49['width'])/(_0x20bbdd?_0x20bbdd:0x1),(_0x14563b?_0x14563b:_0x416a49['height'])/(_0x4b61a0?_0x4b61a0:0x1)),new ig['Animation'](_0x416a49,_0x36c154,_0x32308f,_0x29222f);

},ig['Entity']['inject']({
'addNewAnim':function(_0x3f1c03,_0x4c936b){
if(_0x4c936b instanceof ig['Animation'])return this['anims'][_0x3f1c03]=_0x4c936b;
throw'No\x20Animation\x20';

}
});

}),ig['baked']=!0x0,ig['module']('plugins.costum.function')['requires']('impact.game')['defines'](function(){
ig['randomInt']=function(_0x1fc0ac,_0x3c9507){
return Math['floor'](Math['random']()*(_0x3c9507-_0x1fc0ac+0x1))+_0x1fc0ac;

};

}),this['START_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('plugins.branding.splash')['requires']('impact.impact','impact.entity')['defines'](function(){
ig['BrandingSplash']=ig['Class']['extend']({
'init':function(){
ig['game']['spawnEntity'](EntityBranding,0x0,0x0),console['log']('spawn\x20branding');

}
}),EntityBranding=ig['Entity']['extend']({
'autoUpdateScale':!0x1,'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x259aa1,_0x48eb80,_0x268eb3){
this['parent'](_0x259aa1,_0x48eb80,_0x268eb3),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x259aa1=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x48eb80=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x259aa1['chain'](_0x48eb80),_0x259aa1['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x906720){
for(k in dynamicClickableEntityDivs)if(k==_0x906720)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x419b32,_0x196746,_0x41e09a){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x419b32)?(ig['game']['showOverlay']([_0x419b32]),$('#'+_0x419b32)['find']('[href]')['attr']('href',_0x196746)):this['createClickableOutboundLayer'](_0x419b32,_0x196746,'media/graphics/misc/invisible.png',_0x41e09a));

},'createClickableOutboundLayer':function(_0x11c5d9,_0xc30c91,_0x155278,_0x1c6faa){
var _0x2914c7=ig['$new']('div');
_0x2914c7['id']=_0x11c5d9,document['body']['appendChild'](_0x2914c7),_0x2914c7=$('#'+_0x2914c7['id']),_0x2914c7['css']('float','left'),_0x2914c7['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x4b9331=window['innerHeight']/mobileHeight,_0x3f29ab=window['innerWidth']/mobileWidth;
_0x2914c7['css']('left',this['pos']['x']*_0x3f29ab),_0x2914c7['css']('top',this['pos']['y']*_0x4b9331),_0x2914c7['css']('width',this['size']['x']*_0x3f29ab),_0x2914c7['css']('height',this['size']['y']*_0x4b9331);

}else _0x4b9331=w/0x2-destW/0x2,_0x3f29ab=h/0x2-destH/0x2,console['log'](_0x4b9331,_0x3f29ab),_0x2914c7['css']('left',_0x4b9331+this['pos']['x']*multiplier),_0x2914c7['css']('top',_0x3f29ab+this['pos']['y']*multiplier),_0x2914c7['css']('width',this['size']['x']*multiplier),_0x2914c7['css']('height',this['size']['y']*multiplier);
_0x1c6faa?_0x2914c7['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0xc30c91+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x155278+'\x27></a>'):_0x2914c7['html']('<a\x20href=\x27'+_0xc30c91+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x155278+'\x27></a>'),dynamicClickableEntityDivs[_0x11c5d9]={

},dynamicClickableEntityDivs[_0x11c5d9]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x11c5d9]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x11c5d9]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x11c5d9]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x22a144,_0x504ccd,_0x597550){
this['parent'](_0x22a144,_0x504ccd,_0x597550),!ig['global']['wm']&&!isNaN(_0x597550['zIndex'])&&(this['zIndex']=_0x597550['zIndex']),_0x22a144=Math['floor'](0x100*Math['random']()),_0x504ccd=Math['floor'](0x100*Math['random']()),_0x597550=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x22a144+','+_0x597550+','+_0x504ccd+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x5b8618){
this['pos']=new Vector2(_0x5b8618['pos']['x'],_0x5b8618['pos']['y']),this['size']=new Vector2(_0x5b8618['size']['x'],_0x5b8618['size']['y']);
var _0x245bd0='more-games',_0x2c0df2='www.google.com',_0x307fc5=!0x1;
_0x5b8618['div_layer_name']&&(_0x245bd0=_0x5b8618['div_layer_name']),_0x5b8618['link']&&(_0x2c0df2=_0x5b8618['link']),_0x5b8618['newWindow']&&(_0x307fc5=_0x5b8618['newWindow']),this['createClickableLayer'](_0x245bd0,_0x2c0df2,_0x307fc5);

},'createClickableLayer':function(_0x2dd268,_0x1f7cf1,_0x1199b7){
this['identifier']=_0x2dd268;
var _0xd35323=ig['domHandler']['getElementById']('#'+_0x2dd268);
_0xd35323?(ig['domHandler']['show'](_0xd35323),ig['domHandler']['attr'](_0xd35323,'href',_0x1f7cf1)):this['createClickableOutboundLayer'](_0x2dd268,_0x1f7cf1,this['invisImagePath'],_0x1199b7);

},'update':function(_0x267fa0,_0x577062){
this['pos']['x']===_0x267fa0&&this['pos']['y']===_0x577062||(this['pos']['x']=_0x267fa0,this['pos']['y']=_0x577062,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x5d32b6,_0x2d895c,_0x3224a1,_0x3fce1c){
var _0x10e5f8=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x10e5f8,'id',_0x5d32b6);
var _0x33c7a2=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x10e5f8,'mousedown',function(_0x558c49){
_0x558c49['preventDefault']();

}),_0x3fce1c?(ig['domHandler']['attr'](_0x33c7a2,'href',_0x2d895c),ig['domHandler']['attr'](_0x33c7a2,'target','_blank')):ig['domHandler']['attr'](_0x33c7a2,'href',_0x2d895c),_0x2d895c=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x2d895c,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x2d895c,'src',_0x3224a1),_0x3224a1=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x3fce1c=ig['domHandler']['getElementById']('#canvas'),_0x3fce1c=ig['domHandler']['getOffsets'](_0x3fce1c);
var _0x1a3e48=_0x3fce1c['left'],_0x48b1cb=_0x3fce1c['top'];
console['log'](_0x3fce1c['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x3fce1c=Math['floor'](_0x1a3e48+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x48b1cb=Math['floor'](_0x48b1cb+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x1a3e48=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3224a1=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x3fce1c=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x48b1cb=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1a3e48=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3224a1=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x3fce1c=ig['domHandler']['getElementById']('#canvas'),_0x3fce1c=ig['domHandler']['getOffsets'](_0x3fce1c),_0x1a3e48=_0x3fce1c['left'],_0x48b1cb=_0x3fce1c['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x3fce1c=Math['floor'](_0x1a3e48+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x48b1cb=Math['floor'](_0x48b1cb+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1a3e48=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3224a1=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x3fce1c=Math['floor'](_0x1a3e48+this['pos']['x']*_0x3224a1)+'px',_0x48b1cb=Math['floor'](_0x48b1cb+this['pos']['y']*_0x3224a1)+'px',_0x1a3e48=Math['floor'](this['size']['x']*_0x3224a1)+'px',_0x3224a1=Math['floor'](this['size']['y']*_0x3224a1)+'px');
ig['domHandler']['css'](_0x10e5f8,{
'float':'left','position':'absolute','left':_0x3fce1c,'top':_0x48b1cb,'width':_0x1a3e48,'height':_0x3224a1,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x10e5f8,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x33c7a2,_0x2d895c),ig['domHandler']['appendChild'](_0x10e5f8,_0x33c7a2),ig['domHandler']['appendToBody'](_0x10e5f8),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5d32b6]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5d32b6]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5d32b6]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5d32b6]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5d32b6]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x2260c2,_0x1fb4c5,_0x4cf883){
this['parent'](_0x2260c2,_0x1fb4c5,_0x4cf883);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x4cf883&&_0x4cf883['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x4cf883['div_layer_name']?_0x4cf883['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x4e8998=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x4e8998);

},'hide':function(){
var _0x62fe58=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x62fe58);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x4d9d83,_0x3852c3,_0x491857){
this['parent'](_0x4d9d83,_0x3852c3,_0x491857);
if(_0x491857)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x4d9d83=_0x491857['div_layer_name'],console['log']('settings.centralize:',_0x491857['centralize']),_0x491857['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x4d9d83='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x4d9d83,'centralize':centralize
});

}catch(_0x17918c){
console['log'](_0x17918c);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/btn-moregames.png',0x40,0x42),'size':{
'x':0x40,'y':0x42
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x9debba,_0x2424a3,_0x14bba0){
this['parent'](_0x9debba,_0x2424a3,_0x14bba0),ig['global']['wm']||(this['div_layer_name']=_0x14bba0['div_layer_name']?_0x14bba0['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent'](),this['clickableLayer']&&this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x3fc264=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x3fc264&&ig['domHandler']['show'](_0x3fc264);

},'hide':function(){
var _0x41df99=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x41df99&&ig['domHandler']['hide'](_0x41df99);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x5b2b41){
this['objectArray']['push'](_0x5b2b41);

},'clickObject':function(_0x2b5ce8){
this['isFirstPressed']&&'function'==typeof _0x2b5ce8['clicked']&&(_0x2b5ce8['clicked'](),this['addToClickedObjectList'](_0x2b5ce8)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x2b5ce8['clicking']&&_0x2b5ce8['clicking'](),this['isReleased']&&'function'==typeof _0x2b5ce8['released']&&(_0x2b5ce8['released'](),this['removeFromClickedObjectList'](_0x2b5ce8));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x132f04=null,_0x208e2c=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x208e2c&&(_0x208e2c=this['objectArray'][a]['zIndex'],_0x132f04=this['objectArray'][a]);
if(null!=_0x132f04)null!=this['hoveringItem']?this['hoveringItem']!=_0x132f04&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x132f04['over']&&_0x132f04['over']()):'function'==typeof _0x132f04['over']&&_0x132f04['over'](),this['hoveringItem']=_0x132f04,this['clickObject'](_0x132f04),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x132f04=0x0;
_0x132f04<this['clickedObjectList']['length'];
_0x132f04++)_0x208e2c=this['clickedObjectList'][_0x132f04],'function'==typeof _0x208e2c['releasedOutside']&&_0x208e2c['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0xd2b6b7){
this['clickedObjectList']['push'](_0xd2b6b7);

},'removeFromClickedObjectList':function(_0x2b8c33){
for(var _0x5343dc=[],_0x544f97=0x0;
_0x544f97<this['clickedObjectList']['length'];
_0x544f97++){
var _0x26debd=this['clickedObjectList'][_0x544f97];
_0x26debd!=_0x2b8c33&&_0x5343dc['push'](_0x26debd);

}this['clickedObjectList']=_0x5343dc;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x54ce88,_0x213623,_0x839076){
this['parent'](_0x54ce88,_0x213623,_0x839076);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x141795,_0x3472b3,_0x3a0829){
this['parent'](_0x141795,_0x3472b3,_0x3a0829),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x34f2e4){
for(k in dynamicClickableEntityDivs)if(k==_0x34f2e4)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x4e31ba,_0x1f256d,_0x33f3cc){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x4e31ba)?(ig['game']['showOverlay']([_0x4e31ba]),$('#'+_0x4e31ba)['find']('[href]')['attr']('href',_0x1f256d)):this['createClickableOutboundLayer'](_0x4e31ba,_0x1f256d,'media/graphics/misc/invisible.png',_0x33f3cc));

},'createClickableOutboundLayer':function(_0x2a51c6,_0x1d2316,_0x5840bc,_0xbb03b2){
var _0x713f6d=ig['$new']('div');
_0x713f6d['id']=_0x2a51c6,document['body']['appendChild'](_0x713f6d),$('#'+_0x713f6d['id'])['css']('float','left'),$('#'+_0x713f6d['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x713f6d['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x713f6d['id'])['css']('position','absolute');
var _0x5dabdc=w/0x2-destW/0x2,_0x88acf0=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x713f6d['id'])['css']('left',this['pos']['x']),$('#'+_0x713f6d['id'])['css']('top',this['pos']['y'])):($('#'+_0x713f6d['id'])['css']('left',_0x5dabdc+this['pos']['x']*multiplier),$('#'+_0x713f6d['id'])['css']('top',_0x88acf0+this['pos']['y']*multiplier)),_0xbb03b2?$('#'+_0x713f6d['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x1d2316+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5840bc+'\x27></a>'):$('#'+_0x713f6d['id'])['html']('<a\x20href=\x27'+_0x1d2316+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5840bc+'\x27></a>'),dynamicClickableEntityDivs[_0x2a51c6]={

},dynamicClickableEntityDivs[_0x2a51c6]['width']=$('#'+_0x713f6d['id'])['width'](),dynamicClickableEntityDivs[_0x2a51c6]['height']=$('#'+_0x713f6d['id'])['height'](),dynamicClickableEntityDivs[_0x2a51c6]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x2a51c6]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x1bcfdb=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x1bcfdb['length'];
i++)_0x1bcfdb[i]!=this&&(_0x1bcfdb[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x36a4ca=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x36a4ca['length'];
i++)_0x36a4ca[i]!=this&&(_0x36a4ca[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.costum-button')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityCostumButton=EntityButton['extend']({
'alpha':0x1,'visible':!0x0,'scale':0x1,'image':null,'text':null,'textColor':null,'textImage':null,'clickable':!0x1,'isHold':!0x1,'isHover':!0x1,'isClick':!0x1,'initSize':{
'x':0x0,'y':0x0
},'responsive':!0x0,'anchor':'center','align':'CENTER','test':!0x1,'scaling':!0x0,'muteSfx':!0x1,'ignorePause':!0x0,'childInherit':!0x0,'init':function(_0xad2248,_0x2546d3,_0x4a8bfc){
this['parent'](_0xad2248,_0x2546d3,_0x4a8bfc),this['image']&&(this['initSize']['x']=this['image']['width'],this['initSize']['y']=this['image']['height']),this['scaling']||(this['scale']=0x1),this['initScale']=this['scale'],this['initPos']={
'x':this['pos']['x'],'y':this['pos']['y']
},'more-games'==this['name']&&(this['type']=ig['Entity']['TYPE']['A'],this['zIndex']=0x2ee,this['div_layer_name']=this['name'],_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']()),this['test']&&(this['testAlpha']=0.3,this['testCases']=null),this['scale']=0.5,this['tween']({
'scale':this['initScale']
},0.3,{
'onComplete':function(){
this['clickable']=!0x0;

}['bind'](this)
})['start']();

},'setAlign':function(){
switch(this['align']){
case'CENTER':this['pos']['x']-=this['size']['x']/0x2,this['pos']['y']-=this['size']['y']/0x2;
break;
case'TOP_RIGHT':this['pos']['x']-=this['size']['x'];
break;
case'TOP_MIDDLE':this['pos']['x']-=this['size']['x']/0x2;
break;
case'CENTER_RIGHT':this['pos']['x']-=this['size']['x'],this['pos']['y']-=this['size']['y']/0x2;
break;
case'CENTER_LEFT':this['pos']['y']-=this['size']['y']/0x2;
break;
case'BOTTOM_RIGHT':this['pos']['x']-=this['size']['x'],this['pos']['y']+=this['size']['y'];

}
},'clicked':function(){
this['clickable']&&(this['muteSfx']||ig['game']['playSfx']('click'),this['isClick']=!0x0,this['onClick']());

},'clicking':function(){
this['clickable']&&(this['scale']>=this['initScale']-0.15&&this['scaling']&&(this['scale']-=0.05),this['isHold']=!0x0,this['onHold']());

},'released':function(){
this['clickable']&&(this['scale']=this['initScale'],this['isHold']=!0x1,this['onReleased'](),this['isClick']=!0x1);

},'onClick':function(){

},'onHold':function(){

},'onReleased':function(){

},'onHover':function(){

},'onHoldToOut':function(){

},'update':function(){
this['parent'](),this['clickableLayer']&&(this['clickableLayer']['size']=this['size'],this['clickableLayer']['update'](this['pos']['x'],this['pos']['y'])),x=ig['game']['io']['mouse']['pos']['x']+ig['game']['screen']['x'],y=ig['game']['io']['mouse']['pos']['y']+ig['game']['screen']['y'];
if(x>=this['pos']['x']&&x<=this['pos']['x']+this['size']['x']&&y>=this['pos']['y']&&y<=this['pos']['y']+this['size']['y']){
if(this['onHover'])this['onHover']();
this['isHover']=!0x0;

}else{
if(this['isHover']=!0x1,this['isHold']&&(this['scale']=this['initScale'],this['isHold']=!0x1,this['onHoldToOut']))this['onHoldToOut']();

}this['size']['x']=this['initSize']['x']*this['scale'],this['size']['y']=this['initSize']['y']*this['scale'],this['setResponsive'](),this['setAlign']();

},'show':function(){
if('more-games'==this['name']){
var _0x12864b=ig['domHandler']['getElementById']('#'+this['name']);
_0x12864b&&ig['domHandler']['show'](_0x12864b);

}this['visible']=!0x0,this['tween']({
'scale':this['initScale']
},0.5,{
'onComplete':function(){
this['clickable']=!0x0;

}['bind'](this)
})['start']();

},'hide':function(){
if('more-games'==this['name']){
var _0x59befe=ig['domHandler']['getElementById']('#'+this['name']);
_0x59befe&&ig['domHandler']['hide'](_0x59befe);

}this['clickable']=!0x1,this['tween']({
'scale':0x0
},0.5,{
'onComplete':function(){
this['visible']=!0x1;

}
})['start']();

},'draw':function(){
if(this['visible']&&(this['parent'](),this['childInherit'])){
var _0x4ecb27=ig['system']['context'];
_0x4ecb27['save'](),0x1!=this['alpha']&&(_0x4ecb27['globalAlpha']=this['alpha']),this['image']&&_0x4ecb27['drawImage'](this['image']['data'],this['pos']['x'],this['pos']['y'],this['image']['width']*this['scale'],this['image']['height']*this['scale']),this['text']&&(_0x4ecb27['fillStyle']=this['textColor']?this['textColor']:'#000',_0x4ecb27['font']=this['image']['height']+'px\x20Arial',_0x4ecb27['textAlign']='center',_0x4ecb27['textBaseline']='middle',_0x4ecb27['fillText'](this['text'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2));
if(this['test'])switch(_0x4ecb27['fillStyle']='rgba(0,0,0,'+this['testAlpha']+')',_0x4ecb27['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']),0x0>=this['testAlpha']?this['testCases']=0x1:0.2<=this['testAlpha']&&(this['testCases']=0x0),this['testCases']){
case 0x0:this['testAlpha']-=0.005;
break;
case 0x1:this['testAlpha']+=0.005;

}_0x4ecb27['restore']();

}
},'setResponsive':function(){
if(this['responsive']&&ig['responsive']){
var _0x5c75b7=ig['responsive']['toAnchor'](this['initPos']['x'],this['initPos']['y'],this['anchor']);
this['pos']['x']=_0x5c75b7['x'],this['pos']['y']=_0x5c75b7['y'];

}else{
if(this['responsive'])switch(this['anchor']){
case'top':this['pos']['x']=ctx['canvas']['width']/0x2+this['initPos']['x'],this['pos']['y']=this['initPos']['y'];
break;
case'top-right':this['pos']['x']=ctx['canvas']['width']+this['initPos']['x'],this['pos']['y']=this['initPos']['y'];
break;
case'top-left':this['pos']['x']=this['initPos']['x'],this['pos']['y']=this['initPos']['y'];
break;
case'center':this['pos']['x']=ctx['canvas']['width']/0x2+this['initPos']['x'],this['pos']['y']=ctx['canvas']['height']/0x2+this['initPos']['y'];
break;
case'left':this['pos']['x']=this['initPos']['x'],this['pos']['y']=ctx['canvas']['height']/0x2+this['initPos']['y'];
break;
case'right':this['pos']['x']=ctx['canvas']['width']+this['initPos']['x'],this['pos']['y']=ctx['canvas']['height']/0x2+this['initPos']['y'];
break;
case'bot':this['pos']['x']=ctx['canvas']['width']/0x2+this['initPos']['x'],this['pos']['y']=ctx['canvas']['height']+this['initPos']['y'];
break;
case'bot-right':this['pos']['x']=ctx['canvas']['width']+this['initPos']['x'],this['pos']['y']=ctx['canvas']['height']+this['initPos']['y'];
break;
case'bot-left':this['pos']['x']=this['initPos']['x'],this['pos']['y']=ctx['canvas']['height']+this['initPos']['y'];
break;
default:this['pos']['x']=this['initPos']['x'],this['pos']['y']=this['initPos']['y'];

}else this['pos']['x']=this['initPos']['x'],this['pos']['y']=this['initPos']['y'];

}
},'setPos':function(_0x28f687,_0x27d68c){
this['initPos']['x']=_0x28f687,this['initPos']['y']=_0x27d68c;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.costum.entity-sat')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntitySAT=ig['Entity']['extend']({
'sat':[],'flipSAT':{
'x':!0x1,'y':!0x1
},'debugColor':'#000','debugger':!0x1,'init':function(_0x582e01,_0x49ff7f,_0x1e3052){
this['parent'](_0x582e01,_0x49ff7f,_0x1e3052);

},'update':function(){
this['parent'](),this['positionSATHandler']();

},'draw':function(){
this['parent'](),(ig['sat']['debug']||this['debugger'])&&this['drawDebug']();

},'positionSATHandler':function(){
for(var _0x5c4415=this['pos']['x']-this['satPos']['x'],_0x24c46f=this['pos']['y']-this['satPos']['y'],_0x1dd53d=0x0;
_0x1dd53d<this['sat']['length'];
_0x1dd53d++)for(var _0x37a148=0x0;
_0x37a148<this['sat'][_0x1dd53d]['pointList']['length'];
_0x37a148++)this['sat'][_0x1dd53d]['pointList'][_0x37a148]['x']+=_0x5c4415,this['sat'][_0x1dd53d]['pointList'][_0x37a148]['y']+=_0x24c46f;
this['satPos']={
'x':this['pos']['x'],'y':this['pos']['y']
};

},'collideWith':function(_0x2f9e2b){
if(!_0x2f9e2b['sat'])return!0x1;
for(var _0x892437=0x0;
_0x892437<_0x2f9e2b['sat']['length'];
_0x892437++){
var _0x4eeee7=_0x2f9e2b['sat'][_0x892437];
if(_0x4eeee7 instanceof ig['SAT']['Shape']||_0x4eeee7 instanceof ig['SAT']['Circle'])for(var _0x3e6a74=0x0;
_0x3e6a74<this['sat']['length'];
_0x3e6a74++){
if(ig['sat']['simpleShapeIntersect'](this['sat'][_0x3e6a74],_0x4eeee7))return!0x0;

}else return console['log']('not\x20SAT-Shape\x20or\x20SAT-Circle\x20Class'),null;

}return!0x1;

},'flipYSAT':function(_0x20590d,_0x3f063f){
if(_0x20590d!=this['flipSAT']['y']){
this['flipSAT']['y']=_0x20590d,this['polygonPositionHandler']();
for(var _0x2c8aae=void 0x0!==_0x3f063f?_0x3f063f+this['pos']['y']+this['size']['y']/0x2:this['pos']['y']+this['size']['y']/0x2,_0x3d492b=0x0;
_0x3d492b<this['sat']['length'];
_0x3d492b++)for(var _0x2a0d5a=0x0;
_0x2a0d5a<this['sat'][_0x3d492b]['pointList']['length'];
_0x2a0d5a++)this['sat'][_0x3d492b]['pointList'][_0x2a0d5a]['y']=_0x2c8aae+(_0x2c8aae-this['sat'][_0x3d492b]['pointList'][_0x2a0d5a]['y']);

}
},'flipXSAT':function(_0x3e8923,_0x36cd13){
if(_0x3e8923!=this['flipSAT']['x']){
this['flipSAT']['x']=_0x3e8923,this['polygonPositionHandler']();
for(var _0x1e6465=void 0x0!==_0x36cd13?_0x36cd13+this['pos']['x']+this['size']['x']/0x2:this['pos']['x']+this['size']['x']/0x2,_0x1d68d1=0x0;
_0x1d68d1<this['sat']['length'];
_0x1d68d1++)for(var _0x2ee9bb=0x0;
_0x2ee9bb<this['sat'][_0x1d68d1]['pointList']['length'];
_0x2ee9bb++)this['sat'][_0x1d68d1]['pointList'][_0x2ee9bb]['x']=_0x1e6465+(_0x1e6465-this['sat'][_0x1d68d1]['pointList'][_0x2ee9bb]['x']);

}
},'addPolygonSAT':function(_0x3edcf3,_0x20ab42,_0x4ca520,_0x38422b){
if(_0x3edcf3 instanceof Array){
_0x3edcf3=new ig['SAT']['Shape'](_0x3edcf3),_0x3edcf3['isMoving']=_0x20ab42?_0x20ab42:!0x0,_0x3edcf3['name']=_0x38422b instanceof String?_0x38422b:void 0x0;
if(_0x4ca520?_0x4ca520:0x1){
for(_0x20ab42=0x0;
_0x20ab42<_0x3edcf3['pointList']['length'];
_0x20ab42++)_0x3edcf3['pointList'][_0x20ab42]['x']=this['pos']['x']+_0x3edcf3['pointList'][_0x20ab42]['x'],_0x3edcf3['pointList'][_0x20ab42]['y']=this['pos']['y']+_0x3edcf3['pointList'][_0x20ab42]['y'];

}this['sat']['push'](_0x3edcf3);

}
},'addCircleSAT':function(_0x250f23,_0x45ba9c,_0x3e12f5,_0x4e9df9,_0xcc00f5,_0x508143){
_0x250f23=new ig['SAT']['Circle']({
'x':_0x250f23,'y':_0x45ba9c
},_0x3e12f5),_0x250f23['isMoving']=_0x4e9df9?_0x4e9df9:!0x0,_0x250f23['name']=_0x508143 instanceof String?_0x508143:void 0x0;
if(_0xcc00f5?_0xcc00f5:0x1)_0x250f23['center']['x']=this['pos']['x']+_0x250f23['center']['x'],_0x250f23['center']['y']=this['pos']['y']+_0x250f23['center']['y'];
this['sat']['push'](_0x250f23);

},'drawDebug':function(){
var _0x1c2434=ig['system']['context'];
_0x1c2434['save'](),_0x1c2434['strokeStyle']=this['debugColor'],_0x1c2434['lineWidth']=0x2;
for(var _0x46dfe5=0x0;
_0x46dfe5<this['sat']['length'];
_0x46dfe5++){
_0x1c2434['beginPath']();
for(var _0x32c6c4=0x0;
_0x32c6c4<this['sat'][_0x46dfe5]['pointList']['length'];
_0x32c6c4++){
var _0x512273=this['sat'][_0x46dfe5]['pointList'][_0x32c6c4]['x'],_0x45b980=this['sat'][_0x46dfe5]['pointList'][_0x32c6c4]['y'];
0x0==_0x32c6c4?_0x1c2434['moveTo'](_0x512273,_0x45b980):_0x1c2434['lineTo'](_0x512273,_0x45b980);

}_0x1c2434['closePath'](),_0x1c2434['stroke']();

}_0x1c2434['restore']();

}
}),EntityPolygonSAT=ig['Entity']['extend']({
'polygons':[],'sat':[],'flipSAT':{
'x':!0x1,'y':!0x1
},'debugColor':'#000','currentDegree':0x0,'debugger':!0x1,'init':function(_0x1cda5b,_0x2cbc38,_0x5230b4){
this['parent'](_0x1cda5b,_0x2cbc38,_0x5230b4),this['setPolygons'](this['polygons']);

},'update':function(){
this['parent'](),this['polygonPositionHandler']();

},'draw':function(){
this['parent'](),(ig['sat']['debug']||this['debugger'])&&this['drawDebug']();

},'polygonPositionHandler':function(){
for(var _0x22db7c=this['pos']['x']-this['satPos']['x'],_0x37768b=this['pos']['y']-this['satPos']['y'],_0x3c5ddc=0x0;
_0x3c5ddc<this['sat']['length'];
_0x3c5ddc++)for(var _0x2d0e22=0x0;
_0x2d0e22<this['sat'][_0x3c5ddc]['pointList']['length'];
_0x2d0e22++)this['sat'][_0x3c5ddc]['pointList'][_0x2d0e22]['x']+=_0x22db7c,this['sat'][_0x3c5ddc]['pointList'][_0x2d0e22]['y']+=_0x37768b;
this['satPos']={
'x':this['pos']['x'],'y':this['pos']['y']
};

},'collideWith':function(_0x3290b7){
if(!_0x3290b7['sat'])return!0x1;
for(var _0x2d1aee=0x0;
_0x2d1aee<_0x3290b7['sat']['length'];
_0x2d1aee++){
var _0x388834=_0x3290b7['sat'][_0x2d1aee];
if(_0x388834 instanceof ig['SAT']['Shape']||_0x388834 instanceof ig['SAT']['Circle'])for(var _0x20b6f9=0x0;
_0x20b6f9<this['sat']['length'];
_0x20b6f9++){
if(ig['sat']['simpleShapeIntersect'](this['sat'][_0x20b6f9],_0x388834))return!0x0;

}else return console['log']('not\x20SAT-Shape\x20or\x20SAT-Circle\x20Class'),null;

}return!0x1;

},'setPolygons':function(_0x51447c){
this['sat']=[],this['polygons']=[];
if(_0x51447c instanceof Array){
if(_0x51447c[0x0]instanceof Array)for(var _0x109c06=0x0;
_0x109c06<_0x51447c['length'];
_0x109c06++){
for(var _0x5b58a5=0x0;
_0x5b58a5<_0x51447c[_0x109c06]['length'];
_0x5b58a5++)_0x51447c[_0x109c06][_0x5b58a5]['x']=this['pos']['x']+_0x51447c[_0x109c06][_0x5b58a5]['x'],_0x51447c[_0x109c06][_0x5b58a5]['y']=this['pos']['y']+_0x51447c[_0x109c06][_0x5b58a5]['y'];
this['sat']['push'](new ig['SAT']['Shape'](_0x51447c[_0x109c06]));

}else _0x51447c[0x0]instanceof Object&&this['sat']['push'](new ig['SAT']['Shape'](_0x51447c));
this['satPos']={
'x':this['pos']['x'],'y':this['pos']['y']
},this['polygons']=_0x51447c;

}else throw'Data\x20Must\x20Be\x20Array\x20that\x20contain\x20polygon';

},'flipYSAT':function(_0x529649,_0x23df13){
if(_0x529649!=this['flipSAT']['y']){
this['flipSAT']['y']=_0x529649,this['polygonPositionHandler']();
for(var _0x454552=void 0x0!==_0x23df13?_0x23df13+this['pos']['y']+this['size']['y']/0x2:this['pos']['y']+this['size']['y']/0x2,_0x279f52=0x0;
_0x279f52<this['sat']['length'];
_0x279f52++)for(var _0x1d0b77=0x0;
_0x1d0b77<this['sat'][_0x279f52]['pointList']['length'];
_0x1d0b77++)this['sat'][_0x279f52]['pointList'][_0x1d0b77]['y']=_0x454552+(_0x454552-this['sat'][_0x279f52]['pointList'][_0x1d0b77]['y']);

}
},'flipXSAT':function(_0x3e99e1,_0x288d82){
if(_0x3e99e1!=this['flipSAT']['x']){
this['flipSAT']['x']=_0x3e99e1,this['polygonPositionHandler']();
for(var _0x3eb230=void 0x0!==_0x288d82?_0x288d82+this['pos']['x']+this['size']['x']/0x2:this['pos']['x']+this['size']['x']/0x2,_0x7ce96e=0x0;
_0x7ce96e<this['sat']['length'];
_0x7ce96e++)for(var _0x52f75c=0x0;
_0x52f75c<this['sat'][_0x7ce96e]['pointList']['length'];
_0x52f75c++)this['sat'][_0x7ce96e]['pointList'][_0x52f75c]['x']=_0x3eb230+(_0x3eb230-this['sat'][_0x7ce96e]['pointList'][_0x52f75c]['x']);
this['currentDegree']=-this['currentDegree'];

}
},'rotateSAT':function(_0x33c47d,_0x198047,_0x1f0538){
if(!(null==_0x33c47d||_0x33c47d==this['currentDegree']||NaN==_0x33c47d)){
_0x198047=_0x198047?_0x198047:this['pos']['x']+this['size']['x']/0x2,_0x1f0538=_0x1f0538?_0x1f0538:this['pos']['y']+this['size']['y']/0x2,this['currentDegree']=_0x33c47d,this['polygonPositionHandler']();
for(var _0x157259=0x0;
_0x157259<this['sat']['length'];
_0x157259++)for(var _0xcb6da0=0x0;
_0xcb6da0<this['sat'][_0x157259]['pointList']['length'];
_0xcb6da0++){
var _0x17e32e=this['sat'][_0x157259]['pointList'][_0xcb6da0],_0x17e32e=this['rotateVertices'](_0x33c47d,_0x17e32e['x'],_0x17e32e['y'],_0x198047,_0x1f0538);
this['sat'][_0x157259]['pointList'][_0xcb6da0]['x']=_0x17e32e['x'],this['sat'][_0x157259]['pointList'][_0xcb6da0]['y']=_0x17e32e['y'];

}
}
},'defaultRotateSAT':function(){
this['rotateSAT'](-this['currentDegree']);

},'rotateVertices':function(_0x30137a,_0x526aa5,_0x2dc33a,_0x4293e5,_0x2e809e){
if(!(null==_0x30137a||null==_0x526aa5||0x0==_0x2dc33a))return _0x4293e5=_0x4293e5?_0x4293e5:this['pos']['x']+this['size']['x']/0x2,_0x2e809e=_0x2e809e?_0x2e809e:this['pos']['y']+this['size']['y']/0x2,_0x30137a*=Math['PI']/0xb4,{
'x':(_0x526aa5-_0x4293e5)*Math['cos'](_0x30137a)-(_0x2dc33a-_0x2e809e)*Math['sin'](_0x30137a)+_0x4293e5,'y':(_0x526aa5-_0x4293e5)*Math['sin'](_0x30137a)+(_0x2dc33a-_0x2e809e)*Math['cos'](_0x30137a)+_0x2e809e
};

},'drawDebug':function(){
var _0x10eeba=ig['system']['context'];
_0x10eeba['save'](),_0x10eeba['strokeStyle']=this['debugColor'],_0x10eeba['lineWidth']=0x2;
for(var _0x149ead=0x0;
_0x149ead<this['sat']['length'];
_0x149ead++){
_0x10eeba['beginPath']();
for(var _0xd04ce7=0x0;
_0xd04ce7<this['sat'][_0x149ead]['pointList']['length'];
_0xd04ce7++){
var _0x476cc2=this['sat'][_0x149ead]['pointList'][_0xd04ce7]['x'],_0x3a45ed=this['sat'][_0x149ead]['pointList'][_0xd04ce7]['y'];
0x0==_0xd04ce7?_0x10eeba['moveTo'](_0x476cc2,_0x3a45ed):_0x10eeba['lineTo'](_0x476cc2,_0x3a45ed);

}_0x10eeba['closePath'](),_0x10eeba['stroke']();

}_0x10eeba['restore']();

}
}),EntityCircleSAT=ig['Entity']['extend']({
'circlePos':null,'radius':0x1e,'sat':[],'flipSAT':{
'x':!0x1,'y':!0x1
},'debugColor':'#000','init':function(_0x1b3501,_0x4696ee,_0x5352ca){
this['parent'](_0x1b3501,_0x4696ee,_0x5352ca),this['setCircle'](this['circlePos']?this['circlePos']:this['pos']);

},'update':function(){
this['parent'](),this['circlePositionHandler']();

},'draw':function(){
this['parent'](),ig['sat']['debug']&&this['drawDebug']();

},'circlePositionHandler':function(){
for(var _0x209d03=0x0;
_0x209d03<this['sat']['length'];
_0x209d03++)this['sat'][_0x209d03]['center']['x']=this['pos']['x']+this['size']['x']/0x2,this['sat'][_0x209d03]['center']['y']=this['pos']['y']+this['size']['y']/0x2;

},'collideWith':function(_0x13ef0b){
if(!_0x13ef0b['sat'])return!0x1;
for(var _0x5e3613=0x0;
_0x5e3613<_0x13ef0b['sat']['length'];
_0x5e3613++){
var _0x3ad1eb=_0x13ef0b['sat'][_0x5e3613];
if(_0x3ad1eb instanceof ig['SAT']['Shape']||_0x3ad1eb instanceof ig['SAT']['Circle'])for(var _0x278b4f=0x0;
_0x278b4f<this['sat']['length'];
_0x278b4f++){
if(ig['sat']['simpleShapeIntersect'](this['sat'][_0x278b4f],_0x3ad1eb))return!0x0;

}else return console['log']('not\x20SAT-Shape\x20or\x20SAT-Circle\x20Class'),null;

}return!0x1;

},'setCircle':function(_0x2799f6,_0xe3fd11){
this['sat']=[],this['sat']['push'](new ig['SAT']['Circle'](_0x2799f6,_0xe3fd11));

},'drawDebug':function(){
var _0x4ad1d5=ig['system']['context'];
_0x4ad1d5['save'](),_0x4ad1d5['strokeStyle']=this['debugColor'],_0x4ad1d5['lineWidth']=0x2;
for(var _0x491d4a=0x0;
_0x491d4a<this['sat']['length'];
_0x491d4a++)_0x4ad1d5['beginPath'](),_0x4ad1d5['arc'](this['sat'][_0x491d4a]['center']['x'],this['sat'][_0x491d4a]['center']['y'],this['radius'],0x0,0x2*Math['PI']),_0x4ad1d5['stroke']();
_0x4ad1d5['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.duck')['requires']('plugins.costum.entity-sat')['defines'](function(){
EntityDuck=EntityPolygonSAT['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'gameArea':!0x1,'timeToTurn':0x5,'second':0x5,'isTimerOn':!0x1,'difficultType':0x0,'maxVel':{
'x':0xdac,'y':0xdac
},'speed':0x1f4,'sideWall':!0x0,'playerRange':!0x1,'debugColor':'green','scoreTweenY':0x0,'deadSfx':'duck','sfx':['duck1','duck2','duck3','duck4','duck5'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/duck-sprite.png',0x8f,0x78),'deadSheet':new ig['Image']('media/graphics/sprites/smoke-sprite.png'),'size':{
'x':0x8f,'y':0x78
},'polygons':[{
'x':0x8,'y':0x48
},{
'x':0x78,'y':0x20
},{
'x':0x90,'y':0x30
},{
'x':0x18,'y':0x68
}],'_size':{
'x':0x0,'y':0x0
},'controller':null,'scale':0x1,'zIndex':0x3,'isDead':!0x1,'isGone':!0x1,'debugger':!0x1,'init':function(_0x3c1226,_0x5361d4,_0xeb765e){
this['parent'](_0x3c1226,_0x5361d4,_0xeb765e),this['timeSpawned']=new ig['Timer'](),this['timeQuack']=new ig['Timer'](),this['delayQuack']=0x3,this['_size']['x']=this['size']['x'],this['_size']['y']=this['size']['y'],this['addAnim']('idle',0.1,[0x0,0x1,0x2,0x3,0x4]),this['deadAnim']=ig['newAnimation'](this['deadSheet'],0.1,[0x0,0x1,0x2,0x3],!0x0,0x4),this['deadAnim']['onComplete']=function(){
this['kill']();

}['bind'](this),this['addNewAnim']('dead',this['deadAnim']),this['currentAnim']=this['anims']['idle'],this['setup']();

},'dead':function(){
ig['game']['playSfx'](this['deadSfx']),this['vel']={
'x':0x0,'y':0x0
},this['isDead']=!0x0,this['debugger']=!0x1,this['currentAnim']=this['anims']['dead']['rewind'](),ig['game']['controller']['spawnDuck']();

},'onGameOver':function(){
ig['game']['controller']['numDucks']--,0x0>=ig['game']['controller']['numDucks']&&ig['game']['controller']['showResult'](),this['isGone']=!0x0;

},'update':function(){
if(!this['isGone']&&(this['parent'](),!this['isDead'])){
var _0x4c8588=ig['system']['context'],_0x497935=ig['game']['player'];
ig['game']['controller']['isGameover']&&(this['vel']['x']*=0x64),this['timeQuack']['delta']()>this['delayQuack']&&(this['delayQuack']=this['randomNumber'](0x2,0x6),this['timeQuack']['reset'](),this['quackSound']()),0x0>=this['getTime']()&&this['isTimerOn']&&(this['gameArea']&&!ig['game']['controller']['isGameover'])&&(this['resetTimer'](),0x0<this['difficultType']&&this['turnTo'](0x1),0x1<this['difficultType']&&this['turnTo'](0x0),0x2<this['difficultType']&&this['turnTo'](this['randomNumber'](0x3,0x4)),0x3<this['difficultType']&&this['turnTo'](0x2));
if(this['gameArea'])!this['isTimerOn']&&0x0<this['difficultType']&&this['startTimer']();
else{
if(!ig['game']['controller']['isGameover']){
if((0x0>=this['pos']['x']||this['pos']['x']+this['size']['x']>=_0x4c8588['canvas']['width'])&&0x0>this['vel']['y']&&this['sideWall'])this['forceTurn'](0x1),this['sideWall']=!0x1;
!this['sideWall']&&0x0<this['pos']['x']&&this['pos']['x']+this['size']['x']<_0x4c8588['canvas']['width']&&(this['sideWall']=!0x0);

}
}this['pos']['x']>this['size']['x']&&this['pos']['x']<_0x4c8588['canvas']['width']-this['size']['x']&&0x0<this['pos']['y']&&(this['gameArea']=this['pos']['y']<=_0x4c8588['canvas']['height']-_0x497935['size']['y']?!0x0:!0x1),0x3<this['timeSpawned']['delta']()&&(this['pos']['x']>_0x4c8588['canvas']['width']||this['pos']['x']<-this['size']['x']||this['pos']['y']<-this['size']['y']||this['pos']['y']+this['size']['y']>_0x4c8588['canvas']['height'])&&this['reSpawn']();
if(this['playerRange']){
if((this['pos']['x']+this['size']['x']<_0x497935['pos']['x']||this['pos']['x']>_0x497935['pos']['x']+_0x497935['size']['x'])&&this['pos']['y']+this['size']['y']<_0x497935['pos']['y'])this['playerRange']=!0x1;

}else this['pos']['x']+this['size']['x']>=_0x497935['pos']['x']&&this['pos']['x']<=_0x497935['pos']['x']+_0x497935['size']['x']&&(this['pos']['y']>=_0x497935['pos']['y']?(this['forceTurn'](0x1),this['playerRange']=!0x0):this['pos']['y']+this['size']['y']>=_0x497935['pos']['y']&&(this['forceTurn'](0x3),this['playerRange']=!0x0));

}
},'setup':function(){
ig['game']['sortEntitiesDeferred'](),this['pos']['x']=0.5>Math['random']()?ig['system']['context']['canvas']['width']+this['size']['x']:-this['size']['x'],this['pos']['y']=Math['floor'](Math['random']()*(ig['system']['context']['canvas']['height']-ig['game']['player']['size']['y'])),0x1<this['timeToTurn']&&(this['second']=this['randomNumber'](this['timeToTurn']-0x1,this['timeToTurn']+0x1)),this['resetTimer'](),0x0>this['pos']['x']?(this['currentAnim']['flip']['x']=!0x1,this['flipXSAT'](!0x1),this['vel']['x']=this['speed']):this['pos']['x']>ig['system']['width']&&(this['vel']['x']=-this['speed'],this['currentAnim']['flip']['x']=!0x0,this['flipXSAT'](!0x0)),0x0!=this['vel']['y']&&(this['vel']['y']=0x0),this['playerRange']=this['gameArea']=!0x1,this['sideWall']=!0x0,this['timeSpawned']['reset'](),0x0<this['difficultType']&&0.41>Math['random']()&&(0.5>Math['random']()?(this['currentAnim']['flip']['x']=!0x1,this['flipXSAT'](!0x1),this['vel']['x']=this['speed']):(this['currentAnim']['flip']['x']=!0x0,this['flipXSAT'](!0x0),this['vel']['x']=-this['speed']),this['pos']['x']=0.5>Math['random']()?this['randomNumber'](0x0,ig['system']['context']['canvas']['width']/0x2-ig['game']['player']['size']['x']/0x2-this['size']['x']):this['randomNumber'](ig['system']['context']['canvas']['width']/0x2+ig['game']['player']['size']['x']/0x2,ig['system']['context']['canvas']['width']),this['pos']['y']=ig['system']['context']['canvas']['height']-0xc8,this['vel']['y']=-(this['speed']-0xc8)),this['setFacingTo']();

},'reSpawn':function(){
if(ig['game']['controller']['isGameover'])this['onGameOver']();
else this['setup']();

},'randomNumber':function(_0x2f9b78,_0x2409b6){
return Math['floor'](Math['random']()*(_0x2409b6-_0x2f9b78))+_0x2f9b78;

},'quackSound':function(){
var _0x1faf32=Math['random'](),_0x29fee0=0x0;
0.81<_0x1faf32?_0x29fee0=0x0:0.61<_0x1faf32?_0x29fee0=0x1:0.41<_0x1faf32?_0x29fee0=0x2:0.21<_0x1faf32?_0x29fee0=0x3:0x0<=_0x1faf32&&(_0x29fee0=0x4),ig['game']['playSfx'](this['sfx'][_0x29fee0]);

},'turnTo':function(_0x57b827){
var _0x13cde7;
switch(this['difficultType']){
case 0x0:break;
case 0x1:_0x13cde7=0.11;
break;
case 0x2:_0x13cde7=0.21;
break;
case 0x3:_0x13cde7=0.31;
break;
case 0x4:_0x13cde7=0.41;
break;
case 0x5:_0x13cde7=0.51;
break;
default:_0x13cde7=0.51;

}Math['random']()>_0x13cde7||this['forceTurn'](_0x57b827);

},'forceTurn':function(_0x2787bf){
switch(_0x2787bf){
case 0x0:0x0!=this['vel']['y']&&(this['vel']['y']=0x0);
break;
case 0x1:this['currentAnim']['flip']['x']?(this['currentAnim']['flip']['x']=!0x1,this['flipXSAT'](!0x1)):(this['currentAnim']['flip']['x']=!0x0,this['flipXSAT'](!0x0)),this['vel']['x']=-this['vel']['x'];
break;
case 0x2:0x0!=this['vel']['y']&&(this['vel']['y']=-this['vel']['y']);
break;
case 0x3:this['vel']['y']=-this['randomNumber'](this['speed']-0xc8,this['speed']);
break;
case 0x4:this['vel']['y']=this['randomNumber'](this['speed']-0xc8,this['speed']);
break;
case 0x5:this['vel']['y']=0x0!=this['vel']['y']?-this['vel']['y']:this['randomNumber'](this['speed']-0xc8,this['speed']);

}this['setFacingTo']();

},'setFacingTo':function(){
this['defaultRotateSAT']();
var _0x56f459=0x0,_0x39d08b=this['currentAnim']['flip']['x'];
0x0<this['vel']['y']?_0x56f459=0x28:0x0==this['vel']['y']&&(_0x56f459=0xa),_0x39d08b&&(_0x56f459=-_0x56f459),this['currentAnim']['angle']=_0x56f459*(Math['PI']/0xb4),this['rotateSAT'](_0x56f459);

},'facingTo':function(_0x3dbb76){
var _0x134583=0x0,_0x134583=this['currentAnim']['flip']['x'];
switch(_0x3dbb76){
case 0x1:_0x134583=_0x134583?0xa:-0xa;
break;
case 0x2:_0x134583=_0x134583?0x1e:-0x1e;
break;
case 0x3:_0x134583=_0x134583?0x32:-0x32;
break;
default:_0x134583=0x0;

}this['currentAnim']['angle']=_0x134583*(Math['PI']/0xb4);

},'draw':function(){
this['parent']();
if(this['isDead']){
var _0x236fe7=this['pos']['y']+this['size']['y']/0x2-this['scoreTweenY'];
ig['system']['context']['textAlign']='center',ig['system']['context']['textBaseline']='middle',ig['system']['context']['font']='80px\x20staatliches',ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillText']('+\x201',this['pos']['x']+this['size']['x']/0x2,_0x236fe7),this['scoreTweenY']+=0x5;

}
},'resetTimer':function(){
this['timer']&&this['timer']['reset']();

},'startTimer':function(){
!this['timer']&&this['timeToTurn']&&(this['timer']=new ig['Timer'](),this['isTimerOn']=!0x0);

},'stopTimer':function(_0xb0b4af){
this['timer']&&(this['timer']=null,this['isTimerOn']=!0x1,_0xb0b4af&&_0xb0b4af());

},'pauseTimer':function(){
this['timer']&&this['timer']['pause']();

},'resumeTimer':function(){
this['timer']&&this['timer']['unpause']();

},'getTime':function(){
return this['timer']?Math['round'](this['second']-this['timer']['delta']()):null;

}
});

}),ig['baked']=!0x0,ig['module']('impact.entity-pool')['requires']('impact.game')['defines'](function(){
ig['EntityPool']={
'pools':{

},'mixin':{
'staticInstantiate':function(_0x53f225,_0x251cd2,_0x4c56e2){
return ig['EntityPool']['getFromPool'](this['classId'],_0x53f225,_0x251cd2,_0x4c56e2);

},'erase':function(){
ig['EntityPool']['putInPool'](this);

}
},'enableFor':function(_0x5a0284){
_0x5a0284['inject'](this['mixin']);

},'getFromPool':function(_0x2948c2,_0x21c05e,_0x2a3256,_0x27aac0){
_0x2948c2=this['pools'][_0x2948c2];
if(!_0x2948c2||!_0x2948c2['length'])return null;
return _0x2948c2=_0x2948c2['pop'](),_0x2948c2['reset'](_0x21c05e,_0x2a3256,_0x27aac0),_0x2948c2;

},'putInPool':function(_0x5d27de){
this['pools'][_0x5d27de['classId']]?this['pools'][_0x5d27de['classId']]['push'](_0x5d27de):this['pools'][_0x5d27de['classId']]=[_0x5d27de];

},'drainPool':function(_0x55bbac){
delete this['pools'][_0x55bbac];

},'drainAllPools':function(){
this['pools']={

};

}
},ig['Game']['inject']({
'loadLevel':function(_0x568c38){
ig['EntityPool']['drainAllPools'](),this['parent'](_0x568c38);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.costum-text')['requires']('impact.entity','game.entities.buttons.costum-button')['defines'](function(){
EntityCostumText=EntityCostumButton['extend']({
'clickable':!0x1,'childInherit':!0x1,'text':'','fontColor':'#000','fontSize':0x64,'fontWeight':'normal','fontStyle':'Arial','align':'center','anchorType':'center','init':function(_0x1fcf2a,_0x5149a3,_0x511f1b){
this['parent'](_0x1fcf2a,_0x5149a3,_0x511f1b),!ig['global']['wm']&&!isNaN(_0x511f1b['zIndex'])&&(this['zIndex']=_0x511f1b['zIndex']),'undefined'==typeof wm&&_0x511f1b&&(this['name']=_0x511f1b['name'],this['useLanguageFile']=_0x511f1b['useLanguageFile'],this['languageFileSectionName']=_0x511f1b['languageFileSectionName'],this['text']=eval(this['useLanguageFile'])?ig['game']['language']['selected'][this['languageFileSectionName']][_0x511f1b['text']]:_0x511f1b['text'],this['fontSize']=_0x511f1b['fontSize'],this['fontSize']||(this['fontSize']='100'),this['size']['y']=parseInt(this['fontSize']),this['fontStyle']=_0x511f1b['fontStyle'],this['fontStyle']||(this['fontStyle']='staatliches'),this['fontWeight']=_0x511f1b['fontWeight'],this['fontWeight']||(this['fontWeight']='normal'),this['fontColor']=_0x511f1b['fontColor'],this['fontColor']||(this['fontColor']='#000'),this['backgroundBorderColor']=_0x511f1b['backgroundBorderColor'],this['backgroundColor']=_0x511f1b['backgroundColor'],this['backgroundHeight']=_0x511f1b['backgroundHeight']);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x3f8e5e=ig['system']['context'];
this['size']['x']=ig['system']['context']['measureText'](this['text'])['width'],this['backgroundBorderColor']&&(ig['system']['context']['fillStyle']=this['backgroundBorderColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa-0x5,ig['system']['width'],this['backgroundHeight']+0xa)),this['backgroundColor']&&(ig['system']['context']['fillStyle']=this['backgroundColor'],ig['system']['context']['fillRect'](this['pos']['x'],this['pos']['y']-this['size']['y']+0xa,this['size']['x'],this['size']['y'])),_0x3f8e5e['fillStyle']=this['fontColor'],_0x3f8e5e['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],_0x3f8e5e['textAlign']=this['align'],_0x3f8e5e['fillText'](this['text'],this['pos']['x'],this['pos']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.popup-pause')['requires']('impact.entity','impact.entity-pool','game.entities.costum-text','game.entities.buttons.costum-button')['defines'](function(){
EntityPopupPause=ig['Entity']['extend']({
'panel':new ig['Image']('media/graphics/sprites/panel.png'),'homeBtnImage':new ig['Image']('media/graphics/sprites/btn-home.png'),'resumeBtnImage':new ig['Image']('media/graphics/sprites/btn-resume.png'),'restartBtnImage':new ig['Image']('media/graphics/sprites/btn-retry.png'),'bgmOffImage':new ig['Image']('media/graphics/sprites/btn-music-off.png'),'bgmOnImage':new ig['Image']('media/graphics/sprites/btn-music-on.png'),'sfxOffImage':new ig['Image']('media/graphics/sprites/btn-sound-off.png'),'sfxOnImage':new ig['Image']('media/graphics/sprites/btn-sound-on.png'),'visible':!0x0,'alpha':0x1,'zIndex':0xa,'size':{
'x':0x0,'y':0x3e8
},'isSetting':!0x1,'initPos':{
'x':0x0,'y':0x0
},'ignorePause':!0x0,'childs':{

},'init':function(_0x1225f4,_0x53f0bf,_0x5e3447){
this['parent'](_0x1225f4,_0x53f0bf,_0x5e3447),this['initPos']={
'x':_0x1225f4,'y':_0x53f0bf
},this['size']['x']=0x0,this['tweenShow']();

},'reInit':function(){
var _0xf02400=this['bgmOnImage'],_0x2fb650=this['sfxOnImage'];
ig['soundHandler']['checkBGM']()&&(_0xf02400=this['bgmOffImage']),ig['soundHandler']['checkSFX']()&&(_0x2fb650=this['sfxOffImage']),this['childs']['sfx']=ig['game']['spawnEntity'](EntityCostumButton,-0xc8,-0x3c,{
'image':_0x2fb650,'zIndex':this['zIndex']+0x2,'scale':0x2
}),this['childs']['sfx']['onReleased']=function(){
this['toggleSFX'](),this['childs']['sfx']['image']=this['sfxOnImage'],ig['soundHandler']['checkSFX']()&&(this['childs']['sfx']['image']=this['sfxOffImage']);

}['bind'](this),this['childs']['bgm']=ig['game']['spawnEntity'](EntityCostumButton,0xc8,-0x3c,{
'image':_0xf02400,'zIndex':this['zIndex']+0x2,'scale':0x2
}),this['childs']['bgm']['onReleased']=function(){
this['toggleBGM'](),this['childs']['bgm']['image']=this['bgmOnImage'],ig['soundHandler']['checkBGM']()&&(this['childs']['bgm']['image']=this['bgmOffImage']);

}['bind'](this),this['isSetting']?(this['childs']['title']=ig['game']['spawnEntity'](EntityCostumText,0x0,-0x10e,{
'fontColor':'#004445','fontSize':0xb4,'anchorType':'center','align':'center','text':_STRINGS['Game']['setting'],'zIndex':this['zIndex']+0x2
}),this['childs']['home']=ig['game']['spawnEntity'](EntityCostumButton,0x0,0xfa,{
'image':this['homeBtnImage'],'scale':0x2,'zIndex':this['zIndex']+0x2
}),this['childs']['home']['onReleased']=function(){
this['kill']();

}['bind'](this)):(this['childs']['title']=ig['game']['spawnEntity'](EntityCostumText,0x0,-0x118,{
'fontColor':'#004445','fontSize':0xb4,'anchorType':'center','align':'center','text':_STRINGS['Game']['Pause'],'zIndex':this['zIndex']+0x2
}),this['childs']['resume']=ig['game']['spawnEntity'](EntityCostumButton,0x0,0x118,{
'image':this['resumeBtnImage'],'scale':1.5,'zIndex':this['zIndex']+0x2
}),this['childs']['resume']['onReleased']=function(){
this['kill']();

}['bind'](this),this['childs']['home']=ig['game']['spawnEntity'](EntityCostumButton,0x104,0xdc,{
'image':this['homeBtnImage'],'scale':1.5,'zIndex':this['zIndex']+0x2
}),this['childs']['home']['onReleased']=function(){
this['kill'](),ig['game']['director']['jumpTo'](LevelMainmenu);

}['bind'](this),this['childs']['restart']=ig['game']['spawnEntity'](EntityCostumButton,-0x104,0xdc,{
'image':this['restartBtnImage'],'scale':1.5,'zIndex':this['zIndex']+0x2
}),this['childs']['restart']['onReleased']=function(){
this['kill'](),ig['game']['director']['jumpTo'](LevelGameplay);

}['bind'](this)),ig['game']['sortEntitiesDeferred']();

},'tweenShow':function(){
ig['game']['paused']=!0x0,this['initPos']['y']=-this['size']['y'],this['tween']({
'initPos':{
'y':0x0
}
},0.5,{
'easing':ig['Tween']['Easing']['Elastic']['EaseOut']
})['start'](),this['tween']({
'size':{
'x':0x3e8
}
},0.3,{
'easing':ig['Tween']['Easing']['Exponential']['EaseIn'],'onComplete':function(){
this['reInit']();

}['bind'](this)
})['start']();

},'update':function(){
this['parent']();
var _0x3936f9=ig['system']['context'];
this['pos']['x']=_0x3936f9['canvas']['width']/0x2-this['size']['x']*(this['size']['x']>ig['system']['width']-0x28?(ig['system']['width']-0x28)/this['size']['x']:0x1)/0x2+this['initPos']['x'],this['pos']['y']=_0x3936f9['canvas']['height']/0x2-this['size']['y']/0x2+this['initPos']['y'];

},'draw':function(){
if(this['visible']){
this['parent']();
var _0x1ff9bf=ig['system']['context'];
0x1!=this['alpha']&&(_0x1ff9bf['globalAlpha']=this['alpha']),_0x1ff9bf['save'](),_0x1ff9bf['fillStyle']='rgba(0,\x200,\x200,\x200.7)',_0x1ff9bf['fillRect'](0x0,0x0,_0x1ff9bf['canvas']['width'],_0x1ff9bf['canvas']['height']),_0x1ff9bf['drawImage'](this['panel']['data'],this['pos']['x'],this['pos']['y'],this['size']['x']*(this['size']['x']>ig['system']['width']-0x28?(ig['system']['width']-0x28)/this['size']['x']:0x1),this['size']['y']),_0x1ff9bf['restore']();

}
},'onKill':function(){

},'toggleBGM':function(){
!0x0==ig['soundHandler']['checkBGM']()?(ig['soundHandler']['unmuteBGM'](!0x0),ig['game']['save']('music',0x1)):(ig['soundHandler']['muteBGM'](!0x0),ig['game']['save']('music',0x0));

},'toggleSFX':function(){
!0x0==ig['soundHandler']['checkSFX']()?(ig['soundHandler']['unmuteSFX'](!0x0),ig['game']['save']('sound',0x1)):(ig['soundHandler']['muteSFX'](!0x0),ig['game']['save']('sound',0x0));

},'reset':function(_0x30887e,_0xe20dc0,_0x323a40){
this['parent'](_0x30887e,_0xe20dc0,_0x323a40),this['initPos']={
'x':_0x30887e,'y':_0xe20dc0
},this['size']['x']=0x0,!ig['global']['wm']&&!isNaN(_0x323a40['zIndex'])&&(this['zIndex']=_0x323a40['zIndex']),this['tweenShow']();

},'kill':function(){
var _0x244660=ig['system']['context']['canvas']['height']/0x2+this['size']['y'];
ig['game']['paused']=!0x1;
for(var _0x2b0fd4 in this['childs'])this['childs'][_0x2b0fd4]['kill']();
this['tween']({
'initPos':{
'y':_0x244660
}
},0.5,{
'easing':ig['Tween']['Easing']['Elastic']['EaseIn'],'onComplete':function(){
ig['game']['removeEntity'](this);
if(this['onKill'])this['onKill']();

}['bind'](this)
})['start'](),this['tween']({
'size':{
'x':0x0
}
},0.5,{
'easing':ig['Tween']['Easing']['Exponential']['EaseOut']
})['start']();

}
}),ig['EntityPool']['enableFor'](EntityPopupPause);

}),ig['baked']=!0x0,ig['module']('game.entities.objects.foreground')['requires']('impact.entity')['defines'](function(){
EntityForeground=ig['Entity']['extend']({
'controller':null,'zIndex':0x6,'image':new ig['Image']('media/graphics/sprites/foreground.png'),'init':function(_0x366501,_0x5a225b,_0x203c3d){
this['parent'](_0x366501,_0x5a225b,_0x203c3d);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
for(var _0x4b0fba=ig['system']['context'],_0x50da5d=this['image']['width']*ig['game']['scale'],_0xf179af=this['image']['height']*ig['game']['scale'],_0x7a182e=Math['floor'](ig['system']['width']/_0x50da5d)+0x2,_0x5ab4a9=0x0;
_0x5ab4a9<_0x7a182e;
_0x5ab4a9++)_0x4b0fba['drawImage'](this['image']['data'],-0x64+_0x5ab4a9*_0x50da5d-0x96*_0x5ab4a9,ig['system']['height']-_0xf179af+0x64,_0x50da5d,_0xf179af);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.power-up-button')['requires']('impact.entity','plugins.data.vector','game.entities.buttons.button')['defines'](function(){
EntityPowerUpButton=EntityButton['extend']({
'size':new Vector2(0x96,0x96),'forceSize':!0x0,'image':null,'scale':0x1,'alpha':0x1,'debug':!0x1,'outline':!0x0,'outlineColor':'#000','outlineWidth':0x2,'glowing':!0x0,'glowColor':'red','glowBlur':0x1,'isHold':!0x1,'isHover':!0x1,'isClick':!0x1,'align':'CENTER','responsive':!0x0,'anchor':'center','visible':!0x0,'clickable':!0x0,'active':!0x1,'cooldownTime':0x5,'isCooldown':!0x1,'cooldownTimer':null,'effectlast':0x5,'isActive':!0x1,'timerText':!0x1,'textColor':'#fff','init':function(_0x334117,_0x5a0a73,_0x3b40ac){
this['parent'](_0x334117,_0x5a0a73,_0x3b40ac),this['initPos']=new Vector2(_0x334117,_0x5a0a73),this['initSize']=this['image']&&!this['forceSize']?new Vector2(this['image']['width'],this['image']['height']):new Vector2(this['size']['x'],this['size']['y']),this['initScale']=this['scale'],this['cooldownTimer']=new ig['Timer'](),this['effectTimer']=ig['game']['countDown'](this['effectlast']),this['effectTimer']['onTimeOut']=this['onEffectOff']['bind'](this);

},'update':function(){
this['parent'](),x=ig['game']['io']['mouse']['pos']['x']+ig['game']['screen']['x'],y=ig['game']['io']['mouse']['pos']['y']+ig['game']['screen']['y'],x>=this['pos']['x']&&x<=this['pos']['x']+this['size']['x']&&y>=this['pos']['y']&&y<=this['pos']['y']+this['size']['y']?this['hovering']():(this['isHover']=!0x1,this['isHold']&&(this['isClick']=this['isHold']=!0x1,ig['input']['clearState']('click'))),this['size']['x']=this['initSize']['x']*this['scale'],this['size']['y']=this['initSize']['y']*this['scale'];
if(this['responsive']&&ig['responsive']){
var _0x5c6347=ig['responsive']['toAnchor'](this['initPos']['x'],this['initPos']['y'],this['anchor']);
this['pos']['x']=_0x5c6347['x'],this['pos']['y']=_0x5c6347['y'];

}else this['responsive']?this['setResponsive']():(this['pos']['x']=this['initPos']['x'],this['pos']['y']=this['initPos']['y']);
this['setAlign']();

},'onEffectOff':function(){
this['cooldownTimer']['reset'](),this['isCooldown']=!0x0,this['isActive']=!0x1;

},'onEffectOn':function(){
this['effectTimer']['start'](),this['clickable']=!0x1,this['isActive']=this['timerText']=!0x0;

},'onCooldownDone':function(){
this['isCooldown']=!0x1,this['cooldownTimer']['pause'](),this['clickable']=!0x0,this['timerText']=!0x1;

},'clicked':function(){
this['clickable']&&(this['isClick']=!0x0,this['onClick'](),this['debug']&&console['log']('Clicked'));

},'clicking':function(){
this['clickable']&&(this['isHold']=!0x0,this['onHold'](),this['debug']&&console['log']('Hold'));

},'released':function(){
this['clickable']&&(this['isHold']=!0x1,this['onReleased'](),this['isClick']=!0x1,this['onEffectOn'](),this['debug']&&console['log']('Released'));

},'hovering':function(){
this['onHover'](),this['isHover']=!0x0,this['debug']&&!this['isClick']&&console['log']('Hover');

},'onClick':function(){

},'onHold':function(){

},'onReleased':function(){

},'onHover':function(){

},'draw':function(){
if(this['visible']){
this['parent']();
var _0xe60564=ig['system']['context'];
_0xe60564['save'](),0x1!=this['alpha']&&(_0xe60564['globalAlpha']=this['alpha']),this['image']?this['forceSize']?_0xe60564['drawImage'](this['image']['data'],this['pos']['x'],this['pos']['y'],this['initSize']['x']*this['scale'],this['initSize']['y']*this['scale']):_0xe60564['drawImage'](this['image']['data'],this['pos']['x'],this['pos']['y'],this['image']['width']*this['scale'],this['image']['height']*this['scale']):(_0xe60564['beginPath'](),_0xe60564['moveTo'](this['pos']['x'],this['pos']['y']),_0xe60564['lineTo'](this['pos']['x']+this['size']['x'],this['pos']['y']),_0xe60564['lineTo'](this['pos']['x']+this['size']['x'],this['pos']['y']+this['size']['y']),_0xe60564['lineTo'](this['pos']['x'],this['pos']['y']+this['size']['y']),_0xe60564['closePath'](),_0xe60564['fillStyle']=this['fillColor']?this['fillColor']:'#000',_0xe60564['fill']()),this['outline']&&this['drawOutline'](),this['isCooldown']&&this['drawCooldownAnim'](),this['timerText']&&this['drawTimerText'](),this['isActive']&&this['drawActiveGlow'](),this['debug']&&this['drawDebug'](),_0xe60564['restore']();

}
},'drawTimerText':function(){
var _0x1209cd=this['isCooldown']?Math['round'](this['cooldownTime']-this['cooldownTimer']['delta']()):this['effectTimer']['getTime']();
ig['system']['context']['save'](),ig['system']['context']['fillStyle']=this['textColor']?this['textColor']:'#000',ig['system']['context']['font']=this['size']['y']/0x2+'px\x20Arial',ig['system']['context']['textAlign']='center',ig['system']['context']['textBaseline']='middle',ig['system']['context']['fillText'](_0x1209cd,this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2),ig['system']['context']['restore']();

},'drawOutline':function(){
ig['system']['context']['save'](),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['pos']['x'],this['pos']['y']),ig['system']['context']['lineTo'](this['pos']['x']+this['size']['x'],this['pos']['y']),ig['system']['context']['lineTo'](this['pos']['x']+this['size']['x'],this['pos']['y']+this['size']['y']),ig['system']['context']['lineTo'](this['pos']['x'],this['pos']['y']+this['size']['y']),ig['system']['context']['closePath'](),ig['system']['context']['lineWidth']=this['outlineWidth'],ig['system']['context']['strokeStyle']=this['outlineColor'],ig['system']['context']['stroke'](),ig['system']['context']['restore']();

},'drawActiveGlow':function(){
for(var _0x19cd31=this['size']['x']/0x2,_0x51f3a5=0x2*(this['size']['x']+this['size']['y']),_0x5dba21=_0x51f3a5/0.5*this['effectTimer']['timer']['delta']();
_0x5dba21>_0x51f3a5;
)_0x5dba21-=_0x51f3a5;
var _0x51f3a5=this['pos']['x']+this['size']['x']/0x2+_0x5dba21,_0x5dba21=this['pos']['y'],_0x1d2c91=_0x51f3a5-_0x19cd31,_0x441753=_0x5dba21;
state=tailLeft=left=0x0,_0x51f3a5>this['pos']['x']+this['size']['x']&&(left=_0x51f3a5-(this['pos']['x']+this['size']['x']),_0x51f3a5=this['pos']['x']+this['size']['x'],_0x5dba21+=left,state=0x1),_0x5dba21>this['pos']['y']+this['size']['y']&&(left=_0x5dba21-(this['pos']['y']+this['size']['y']),_0x5dba21=this['pos']['y']+this['size']['y'],_0x51f3a5-=left,state=0x2),_0x51f3a5<this['pos']['x']&&(left=this['pos']['x']-_0x51f3a5,_0x51f3a5=this['pos']['x'],_0x5dba21-=left,state=0x3),_0x5dba21<this['pos']['y']&&(left=this['pos']['y']-_0x5dba21,_0x5dba21=this['pos']['y'],_0x51f3a5+=left,state=0x4),ig['system']['context']['save'](),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x51f3a5,_0x5dba21);
switch(state){
case 0x1:_0x1d2c91=_0x51f3a5,_0x441753=_0x5dba21-_0x19cd31,_0x441753<this['pos']['y']&&(_0x1d2c91=_0x51f3a5-(this['pos']['y']-_0x441753),_0x441753=this['pos']['y'],ig['system']['context']['lineTo'](this['pos']['x']+this['size']['x'],this['pos']['y']));
break;
case 0x2:_0x1d2c91=_0x51f3a5+_0x19cd31,_0x441753=_0x5dba21,_0x1d2c91>this['pos']['x']+this['size']['x']&&(_0x441753=_0x5dba21-(_0x1d2c91-(this['pos']['x']+this['size']['x'])),_0x1d2c91=this['pos']['x']+this['size']['x'],ig['system']['context']['lineTo'](this['pos']['x']+this['size']['x'],this['pos']['y']+this['size']['y']));
break;
case 0x3:_0x1d2c91=_0x51f3a5,_0x441753=_0x5dba21+_0x19cd31,_0x441753>this['pos']['y']+this['size']['y']&&(_0x1d2c91=_0x51f3a5+(_0x441753-(this['pos']['y']+this['size']['y'])),_0x441753=this['pos']['y']+this['size']['y'],ig['system']['context']['lineTo'](this['pos']['x'],this['pos']['y']+this['size']['y']));
break;
case 0x4:_0x1d2c91=_0x51f3a5-_0x19cd31,_0x441753=_0x5dba21,_0x1d2c91<this['pos']['x']&&(_0x441753=_0x5dba21+(this['pos']['x']-_0x1d2c91),_0x1d2c91=this['pos']['x'],ig['system']['context']['lineTo'](this['pos']['x'],this['pos']['y']));

}ig['system']['context']['lineTo'](_0x1d2c91,_0x441753),ig['system']['context']['lineWidth']=this['outlineWidth']+0x2,ig['system']['context']['shadowColor']=this['glowColor'],ig['system']['context']['shadowBlur']=this['glowBlur'],ig['system']['context']['strokeStyle']='#fff',ig['system']['context']['stroke'](),ig['system']['context']['restore']();

},'drawCooldownAnim':function(){
var _0x11da62=0x2*(this['size']['x']+this['size']['y']),_0x295b67=_0x11da62/this['cooldownTime']*this['cooldownTimer']['delta'](),_0x39ff1c=0x4;
if(_0x295b67>_0x11da62)this['onCooldownDone']();
else{
var _0x11da62=this['pos']['x']+this['size']['x']/0x2,_0x22ee75=this['pos']['y']+this['size']['y']/0x2,_0x295b67=this['pos']['x']+this['size']['x']/0x2+_0x295b67,_0x306d5c=this['pos']['y'],_0x3911d2=0x0;
_0x295b67>this['pos']['x']+this['size']['x']&&(_0x3911d2=_0x295b67-(this['pos']['x']+this['size']['x']),_0x295b67=this['pos']['x']+this['size']['x'],_0x306d5c+=_0x3911d2,_0x39ff1c--),_0x306d5c>this['pos']['y']+this['size']['y']&&(_0x3911d2=_0x306d5c-(this['pos']['y']+this['size']['y']),_0x306d5c=this['pos']['y']+this['size']['y'],_0x295b67-=_0x3911d2,_0x39ff1c--),_0x295b67<this['pos']['x']&&(_0x3911d2=this['pos']['x']-_0x295b67,_0x295b67=this['pos']['x'],_0x306d5c-=_0x3911d2,_0x39ff1c--),_0x306d5c<this['pos']['y']&&(_0x3911d2=this['pos']['y']-_0x306d5c,_0x306d5c=this['pos']['y'],_0x295b67+=_0x3911d2,_0x39ff1c--),ig['system']['context']['save'](),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x11da62,_0x22ee75),ig['system']['context']['lineTo'](_0x11da62,_0x22ee75),ig['system']['context']['lineTo'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']),0x0<_0x39ff1c&&ig['system']['context']['lineTo'](this['pos']['x'],this['pos']['y']),0x1<_0x39ff1c&&ig['system']['context']['lineTo'](this['pos']['x'],this['pos']['y']+this['size']['y']),0x2<_0x39ff1c&&ig['system']['context']['lineTo'](this['pos']['x']+this['size']['x'],this['pos']['y']+this['size']['y']),0x3<_0x39ff1c&&ig['system']['context']['lineTo'](this['pos']['x']+this['size']['x'],this['pos']['y']),ig['system']['context']['lineTo'](_0x295b67,_0x306d5c),ig['system']['context']['closePath'](),ig['system']['context']['fillStyle']='rgba(0,0,0,0.5)',ig['system']['context']['fill'](),ig['system']['context']['restore']();

}
},'drawDebug':function(){
ig['system']['context']['save'](),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['pos']['x'],this['pos']['y']),ig['system']['context']['lineTo'](this['pos']['x']+this['size']['x'],this['pos']['y']),ig['system']['context']['lineTo'](this['pos']['x']+this['size']['x'],this['pos']['y']+this['size']['y']),ig['system']['context']['lineTo'](this['pos']['x'],this['pos']['y']+this['size']['y']),ig['system']['context']['closePath'](),ig['system']['context']['lineWidth']=0x3;
var _0x562160='#000';
this['isHold']?_0x562160='blue':this['isClick']?_0x562160='yellow':this['isHover']?_0x562160='red':this['isHover']||(_0x562160='#000'),ig['system']['context']['strokeStyle']=_0x562160,ig['system']['context']['stroke'](),ig['system']['context']['restore']();

},'setPos':function(_0x469776,_0x3892fc){
this['initPos']['x']=_0x469776,this['initPos']['y']=_0x3892fc;

},'setAlign':function(){
switch(this['align']){
case'CENTER':this['pos']['x']-=this['size']['x']/0x2,this['pos']['y']-=this['size']['y']/0x2;
break;
case'TOP_RIGHT':this['pos']['x']-=this['size']['x'];
break;
case'TOP_MIDDLE':this['pos']['x']-=this['size']['x']/0x2;
break;
case'CENTER_RIGHT':this['pos']['x']-=this['size']['x'],this['pos']['y']-=this['size']['y']/0x2;
break;
case'CENTER_LEFT':this['pos']['y']-=this['size']['y']/0x2;
break;
case'BOTTOM_RIGHT':this['pos']['x']-=this['size']['x'],this['pos']['y']+=this['size']['y'];

}
},'setResponsive':function(){
var _0x5408fd=ig['system']['context'];
switch(this['anchor']){
case'top':this['pos']['x']=_0x5408fd['canvas']['width']/0x2+this['initPos']['x'],this['pos']['y']=this['initPos']['y'];
break;
case'top-right':this['pos']['x']=_0x5408fd['canvas']['width']+this['initPos']['x'],this['pos']['y']=this['initPos']['y'];
break;
case'top-left':this['pos']['x']=this['initPos']['x'],this['pos']['y']=this['initPos']['y'];
break;
case'center':this['pos']['x']=_0x5408fd['canvas']['width']/0x2+this['initPos']['x'],this['pos']['y']=_0x5408fd['canvas']['height']/0x2+this['initPos']['y'];
break;
case'left':this['pos']['x']=this['initPos']['x'],this['pos']['y']=_0x5408fd['canvas']['height']/0x2+this['initPos']['y'];
break;
case'right':this['pos']['x']=_0x5408fd['canvas']['width']+this['initPos']['x'],this['pos']['y']=_0x5408fd['canvas']['height']/0x2+this['initPos']['y'];
break;
case'bottom':this['pos']['x']=_0x5408fd['canvas']['width']/0x2+this['initPos']['x'],this['pos']['y']=_0x5408fd['canvas']['height']+this['initPos']['y'];
break;
case'bottom-right':this['pos']['x']=_0x5408fd['canvas']['width']+this['initPos']['x'],this['pos']['y']=_0x5408fd['canvas']['height']+this['initPos']['y'];
break;
case'bottom-left':this['pos']['x']=this['initPos']['x'],this['pos']['y']=_0x5408fd['canvas']['height']+this['initPos']['y'];
break;
default:this['pos']['x']=this['initPos']['x'],this['pos']['y']=this['initPos']['y'];

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.menu-controller')['requires']('impact.entity','game.entities.buttons.costum-button','game.entities.objects.duck','game.entities.objects.popup-pause','game.entities.objects.foreground','game.entities.buttons.power-up-button')['defines'](function(){
EntityMenuController=ig['Entity']['extend']({
'background':new ig['Image']('media/graphics/sprites/background.png'),'foreground':new ig['Image']('media/graphics/sprites/foreground.png'),'logo':new ig['Image']('media/graphics/sprites/title.png'),'playBtn':new ig['Image']('media/graphics/sprites/btn-play.png'),'settingBtn':new ig['Image']('media/graphics/sprites/btn-settings.png'),'moreGamesBtn':new ig['Image']('media/graphics/sprites/btn-moregames.png'),'alphaOpening':0x1,'fadeOpening':!0x1,'buttons':{

},'init':function(_0x16873f,_0xe2145e,_0x5751e8){
this['parent'](_0x16873f,_0xe2145e,_0x5751e8),_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['fadeOpening']=!0x0),ig['game']['controller']=this,ig['game']['clearColor']='#efefef',this['buttons']['fullscreen']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xa,0xa,{
'enterImage':new ig['Image']('media/graphics/sprites/btn-expand.png'),'exitImage':new ig['Image']('media/graphics/sprites/btn-shrink.png')
}),this['buttons']['play']=ig['game']['spawnEntity'](EntityCostumButton,0x0,0x0,{
'image':this['playBtn']
}),this['buttons']['play']['onReleased']=function(){
ig['game']['director']['jumpTo'](LevelGameplay);

},this['buttons']['setting']=ig['game']['spawnEntity'](EntityCostumButton,0x12c,0xc8,{
'image':this['settingBtn']
}),_SETTINGS['MoreGames']['Enabled']?this['buttons']['moreGames']=ig['game']['spawnEntity'](EntityCostumButton,-0x12c,0xc8,{
'name':'more-games','image':this['moreGamesBtn']
}):(this['buttons']['setting']['setPos'](-0xa,0xa),this['buttons']['setting']['anchor']='top-right',this['buttons']['setting']['align']='TOP_RIGHT'),this['buttons']['setting']['onReleased']=function(){
for(var _0x132ed8 in this['buttons']){
var _0x540a79=this['buttons'][_0x132ed8];
_0x540a79['hide']&&_0x540a79['hide']();

}ig['game']['spawnEntity'](EntityPopupPause,0x0,0x0,{
'isSetting':!0x0
})['onKill']=function(){
for(var _0x2c8d64 in this['buttons']){
var _0x375c85=this['buttons'][_0x2c8d64];
_0x375c85['show']&&_0x375c85['show']();

}
}['bind'](this);

}['bind'](this);

},'draw':function(){
this['parent']();
var _0x45bf82=ig['system']['context'];
_0x45bf82['save'](),_0x45bf82['drawImage'](this['background']['data'],0x0,0x0,ig['system']['width'],ig['system']['height']),this['drawLogo'](),this['drawForeground'](),this['fadeOpening']?(_0x45bf82['globalAlpha']=this['alphaOpening'],_0x45bf82['fillStyle']='#fff',_0x45bf82['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['alphaOpening']-=0x2*ig['system']['tick'],0x0>this['alphaOpening']&&(_0x45bf82['globalAlpha']=0x1,this['fadeOpening']=!0x1)):_0x45bf82['globalAlpha']=0x1,_0x45bf82['restore']();

},'drawLogo':function(){
var _0x40ffbb=ig['system']['context'],_0x5de75f=this['logo']['width']>ig['system']['width']?(ig['system']['width']-0x28)/this['logo']['width']:0x1,_0x128985=this['logo']['width']*_0x5de75f,_0x5de75f=this['logo']['height']*_0x5de75f;
x=ig['system']['width']/0x2-_0x128985/0x2,y=ig['system']['height']/0x2-0x1f4,_0x40ffbb['drawImage'](this['logo']['data'],x,y,_0x128985,_0x5de75f);

},'drawForeground':function(){
for(var _0x37ae9c=Math['floor'](ig['system']['width']/this['foreground']['width'])+0x2,_0x24fc66=0.75*this['foreground']['width'],_0xadb379=0.75*this['foreground']['height'],_0x42e377=0x0;
_0x42e377<_0x37ae9c;
_0x42e377++)ig['system']['context']['drawImage'](this['foreground']['data'],-0x64+_0x42e377*_0x24fc66-0x96*_0x42e377,ig['system']['height']-_0xadb379+0x64,_0x24fc66,_0xadb379);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.mainmenu')['requires']('impact.image','game.entities.controller.menu-controller','game.entities.pointer')['defines'](function(){
LevelMainmenu={
'entities':[{
'type':'EntityMenuController','x':0xcc,'y':0xc0
},{
'type':'EntityPointer','x':0x1d0,'y':0xb4
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.objects.smoke-gun')['requires']('impact.entity')['defines'](function(){
EntitySmoke=ig['Entity']['extend']({
'controller':null,'zIndex':0x5,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/smoke-nofeather.png',0x9c,0x8c),'center':!0x0,'init':function(_0x53336c,_0x2fc490,_0x30e020){
this['size']={
'x':this['animSheet']['width'],'y':this['animSheet']['height']
},this['center']&&(_0x53336c-=this['size']['x']/0x2,_0x2fc490-=this['size']['y']/0x2),this['parent'](_0x53336c,_0x2fc490,_0x30e020),this['addAnim']('idle',0.08,[0x0,0x1,0x2],!0x0),this['currentAnim']['onComplete']=function(){
this['kill']();

}['bind'](this);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.explosion-effect')['requires']('plugins.costum.entity-sat','impact.entity-pool','game.entities.objects.smoke-gun','plugins.data.vector')['defines'](function(){
EntityExplosion=ig['Entity']['extend']({
'speed':0x1388,'maxVel':{
'x':0x2710,'y':0x2710
},'degree':0x0,'angle':0x0,'size':{
'x':0xa,'y':0x3c
},'controller':null,'debugColor':'blue','state':0x0,'zIndex':0x5,'animIndex':0x0,'particles':0x0,'colors':['#fff','#fef986','#ffd85f','#e5943a'],'smokeColors':['#b2b2b2','#c3c3c3','#9b9b9b'],'controller':null,'init':function(_0xfdbb9,_0x5ec4b0,_0x5bff19){
this['parent'](_0xfdbb9,_0x5ec4b0,_0x5bff19),this['setup']();

},'reset':function(_0x1a2da5,_0x2cfd5b,_0x492d28){
this['parent'](_0x1a2da5,_0x2cfd5b,_0x492d28),this['setup']();

},'setup':function(){
this['angle']=(this['degree']-0x5b)*(Math['PI']/0xb4),this['state']=0x1;
for(var _0x443834=0x0;
0x96>_0x443834;
_0x443834++)this['particles']++,this['createSpark']();

},'createSpark':function(){
var _0x4fe425={

},_0x577a58=0.51>Math['random']()?ig['randomInt'](0x0,0x50):-0x1*ig['randomInt'](0x0,0x50);
_0x4fe425['angle']=(this['degree']+_0x577a58-0x5a)*(Math['PI']/0xb4),_0x4fe425['speed']=ig['randomInt'](0x64,0x1f4),_0x4fe425['lifeTime']=0.15,_0x4fe425['controller']=this,0x190<_0x4fe425['speed']?_0x4fe425['color']=this['colors'][0x3]:0x12c<_0x4fe425['speed']?_0x4fe425['color']=this['colors'][0x2]:0xc8<_0x4fe425['speed']?_0x4fe425['color']=this['colors'][0x1]:0x0<_0x4fe425['speed']&&(_0x4fe425['color']=this['colors'][0x0]),_0x4fe425['types']='spark',ig['game']['spawnEntity'](EntityParticle,this['pos']['x'],this['pos']['y'],_0x4fe425);

},'createSmoke':function(_0x3c197a){
var _0x3ca5a2={

};
_0x3ca5a2['speed']=ig['randomInt'](0x32,0x12c),_0x3ca5a2['lifeTime']=0.2,_0x3ca5a2['controller']=this,_0x3ca5a2['types']='smoke',_0x3ca5a2['color']=_0x3c197a?this['smokeColors'][0x0]:this['smokeColors'][Math['floor'](Math['random']()*this['smokeColors']['length'])],ig['game']['spawnEntity'](EntityParticle,this['controller']['bulletPos']['x'],this['controller']['bulletPos']['y'],_0x3ca5a2),this['particles']++;

},'smokeState':function(){
this['state']=0x2;
for(var _0x4a09df=0x0;
0x96>_0x4a09df;
_0x4a09df++)this['createSmoke']();

},'update':function(){
this['parent'](),0x1==this['state']?0x0>=this['particles']&&this['smokeState']():0x2==this['state'],0x0>=this['particles']&&this['kill']();

},'draw':function(){
this['parent']();
var _0x542103=ig['system']['context'];
_0x542103['save'](),_0x542103['restore']();

},'drawEclipse':function(_0x48b939,_0x1dc536,_0x11f7f3,_0x28fd3b,_0x25f808,_0x26365f,_0x29ffc1,_0x5e6a04){
var _0x59400c=ig['system']['context'];
_0x59400c['beginPath'](),_0x59400c['ellipse'](_0x48b939,_0x1dc536,_0x11f7f3,_0x28fd3b,_0x25f808,_0x26365f,_0x29ffc1,_0x5e6a04),_0x59400c['fill']();

},'particleDead':function(){
this['particles']--;

},'kill':function(){
this['parent']();

}
}),EntityParticle=ig['Entity']['extend']({
'controller':null,'alpha':0x1,'angle':0x0,'speed':0x0,'lifeTime':0x0,'radius':0x0,'timer':null,'zIndex':0x4,'rotateAngle':0x0,'size':{
'x':0x5,'y':0x5
},'color':'#fff','smokeColor':['#848884','#c3c3c3','#e4e4e4'],'maxVel':{
'x':0x1388,'y':0x1388
},'smokeState':!0x1,'init':function(_0x424000,_0x5bb13e,_0x52bc82){
this['parent'](_0x424000,_0x5bb13e,_0x52bc82),this['setup']();

},'reset':function(_0x44582b,_0x2b9f2f,_0x273c6c){
this['parent'](_0x44582b,_0x2b9f2f,_0x273c6c),this['setup']();

},'setup':function(){
this['alpha']=0x1,this['timer']=new ig['Timer'](this['lifeTime']),'spark'==this['types']?(this['vel']['x']=Math['cos'](this['angle'])*this['speed'],this['vel']['y']=Math['sin'](this['angle'])*this['speed']):'smoke'==this['types']&&(this['vel']['y']=-this['speed']);

},'update':function(){
this['parent'](),'smoke'==this['types']?(this['vel']['x']=0.51>Math['random']()?ig['randomInt'](0x1e,0x50):-ig['randomInt'](0x1e,0x50),this['alpha']-=ig['system']['tick']):this['alpha']-=2.5*ig['system']['tick'],0x0>=this['alpha']&&this['kill']();

},'activeSmoke':function(){
this['alpha']=0.3,this['smokeState']=!0x0,this['color']=this['smokeColor'][0x0],this['vel']['y']=-ig['randomInt'](0xa,0x14),this['timer']['reset']();

},'draw':function(){
this['parent'](),ig['system']['context']['save'](),0x1!=this['alpha']&&(0x0>=this['alpha']&&(this['alpha']=0x0),ig['system']['context']['globalAlpha']=this['alpha']),ig['system']['context']['beginPath'](),ig['system']['context']['ellipse'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y'],this['angle'],0x0,Math['PI'],!0x0),ig['system']['context']['fillStyle']=this['color'],ig['system']['context']['fill'](),ig['system']['context']['restore']();

},'kill':function(){
this['controller']['particleDead'](),this['parent']();

}
}),ig['EntityPool']['enableFor'](EntityParticle);

}),ig['baked']=!0x0,ig['module']('game.entities.text')['requires']('impact.entity')['defines'](function(){
EntityText=ig['Entity']['extend']({
'text':'','size':{
'x':0x20,'y':0x20
},'initPos':{
'x':0x0,'y':0x0
},'zIndex':0x2710,'responsive':!0x0,'align':'start','anchor':'default','init':function(_0x5b0733,_0x184646,_0x4ccb30){
this['parent'](_0x5b0733,_0x184646,_0x4ccb30),'undefined'==typeof wm&&_0x4ccb30&&(this['name']=_0x4ccb30['name'],this['useLanguageFile']=_0x4ccb30['useLanguageFile'],this['languageFileSectionName']=_0x4ccb30['languageFileSectionName'],this['text']=eval(this['useLanguageFile'])?ig['game']['language']['selected'][this['languageFileSectionName']][_0x4ccb30['text']]:_0x4ccb30['text'],this['fontSize']=_0x4ccb30['fontSize'],this['fontSize']||(this['fontSize']='100'),this['size']['y']=parseInt(this['fontSize']),this['fontStyle']=_0x4ccb30['fontStyle'],this['fontStyle']||(this['fontStyle']='staatliches'),this['fontWeight']=_0x4ccb30['fontWeight'],this['fontWeight']||(this['fontWeight']='normal'),this['fontColor']=_0x4ccb30['fontColor'],this['fontColor']||(this['fontColor']='#000'),this['backgroundBorderColor']=_0x4ccb30['backgroundBorderColor'],this['backgroundColor']=_0x4ccb30['backgroundColor'],this['backgroundHeight']=_0x4ccb30['backgroundHeight']);

},'draw':function(){
this['backgroundBorderColor']&&(ig['system']['context']['fillStyle']=this['backgroundBorderColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa-0x5,ig['system']['width'],this['backgroundHeight']+0xa)),this['backgroundColor']&&(ig['system']['context']['fillStyle']=this['backgroundColor'],ig['system']['context']['fillRect'](this['pos']['x'],this['pos']['y']-this['size']['y']+0xa,this['size']['x'],this['size']['y'])),'undefined'==typeof wm&&(ig['system']['context']['fillStyle']=this['fontColor'],ig['system']['context']['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],ig['system']['context']['textAlign']=this['align'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['fillText'](this['text'],this['pos']['x'],this['pos']['y']));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.bullet')['requires']('plugins.costum.entity-sat','impact.entity-pool')['defines'](function(){
EntityBullet=EntityCircleSAT['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'speed':0xbb8,'maxVel':{
'x':0x2710,'y':0x2710
},'degree':0x0,'angle':0x0,'size':{
'x':0xf,'y':0xf
},'controller':null,'debugColor':'blue','zIndex':0x3,'init':function(_0x5a8484,_0x419ba8,_0x796dc9){
this['parent'](_0x5a8484,_0x419ba8,_0x796dc9),this['angle']=(this['degree']-0x5a)*(Math['PI']/0xb4),this['vel']['x']=Math['cos'](this['angle'])*this['speed'],this['vel']['y']=Math['sin'](this['angle'])*this['speed'],this['radius']=this['size']['x'];

},'check':function(_0x3e8a7a){
this['collideWith'](_0x3e8a7a)&&!_0x3e8a7a['isDead']&&(this['kill'](),_0x3e8a7a['dead'](),ig['game']['controller']['score']++,ig['game']['controller']['scoreUi']['text']=ig['game']['controller']['score']);

},'update':function(){
this['parent']();
if(this['pos']['x']>ig['system']['context']['canvas']['width']+this['size']['x']||this['pos']['x']<-this['size']['x']||this['pos']['y']<-this['size']['y'])ig['game']['controller']['receiveDamage'](0x1),this['kill']();

},'draw':function(){
this['parent']();
var _0x28592b=ig['system']['context'];
_0x28592b['save'](),_0x28592b['beginPath'](),_0x28592b['arc'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['x']/0x2,this['size']['x'],0x0,0x2*Math['PI']),_0x28592b['fillStyle']='black',_0x28592b['fill']();

},'reset':function(_0x263abb,_0x37846a,_0x45f120){
this['parent'](_0x263abb,_0x37846a,_0x45f120),!ig['global']['wm']&&!isNaN(_0x45f120['zIndex'])&&(this['zIndex']=_0x45f120['zIndex']),this['angle']=(this['degree']-0x5a)*(Math['PI']/0xb4),this['vel']['x']=Math['cos'](this['angle'])*this['speed'],this['vel']['y']=Math['sin'](this['angle'])*this['speed'],this['radius']=this['size']['x'];

}
}),ig['EntityPool']['enableFor'](EntityBullet);

}),ig['baked']=!0x0,ig['module']('game.entities.objects.popup-result')['requires']('impact.entity','impact.entity-pool','game.entities.buttons.costum-button','game.entities.text')['defines'](function(){
EntityPopupResult=ig['Entity']['extend']({
'panel':new ig['Image']('media/graphics/sprites/panel.png'),'homeBtnImage':new ig['Image']('media/graphics/sprites/btn-home.png'),'restartBtnImage':new ig['Image']('media/graphics/sprites/btn-retry.png'),'visible':!0x0,'score':0x0,'alpha':0x1,'zIndex':0xa,'initPos':{
'x':0x0,'y':0x0
},'size':{
'x':0x0,'y':0x3e8
},'ignorePause':!0x0,'childs':{

},'init':function(_0x2296d0,_0x39bde3,_0x274a60){
this['parent'](_0x2296d0,_0x39bde3,_0x274a60),this['initPos']={
'x':_0x2296d0,'y':_0x39bde3
},this['size']['x']=0x0,this['tweenShow']();

},'reInit':function(){
ig['game']['paused']=!0x0,this['childs']['title']=ig['game']['spawnEntity'](EntityCostumText,0x0,-0x14a,{
'fontColor':'#004445','fontSize':0xb4,'anchorType':'center','align':'center','text':_STRINGS['Results']['Title'],'zIndex':this['zIndex']+0x2
}),this['childs']['home']=ig['game']['spawnEntity'](EntityCostumButton,-0x96,0x118,{
'image':this['homeBtnImage'],'scale':0x2,'zIndex':this['zIndex']+0x2
}),this['childs']['home']['onReleased']=function(){
this['kill'](),ig['game']['director']['jumpTo'](LevelMainmenu);

}['bind'](this),this['childs']['restart']=ig['game']['spawnEntity'](EntityCostumButton,0x96,0x118,{
'image':this['restartBtnImage'],'scale':0x2,'zIndex':this['zIndex']+0x2
}),this['childs']['restart']['onReleased']=function(){
this['kill'](),ig['game']['director']['jumpTo'](LevelGameplay);

}['bind'](this),this['childs']['scoreText']=ig['game']['spawnEntity'](EntityCostumText,-0x15e,-0x6e,{
'fontColor':'#004445','fontSize':0x8c,'anchorType':'center','align':'left','text':_STRINGS['Results']['score'],'zIndex':this['zIndex']+0x2
}),this['childs']['bestText']=ig['game']['spawnEntity'](EntityCostumText,-0x15e,0x32,{
'fontColor':'#004445','fontSize':0x8c,'anchorType':'center','align':'left','text':_STRINGS['Results']['best'],'zIndex':this['zIndex']+0x2
}),this['childs']['scoreUi']=ig['game']['spawnEntity'](EntityCostumText,0x15e,-0x6e,{
'fontColor':'#004445','fontSize':0x8c,'anchorType':'center','align':'right','text':ig['game']['load']('score'),'zIndex':this['zIndex']+0x2
}),this['childs']['bestUi']=ig['game']['spawnEntity'](EntityCostumText,0x15e,0x32,{
'fontColor':'#004445','fontSize':0x8c,'anchorType':'center','align':'right','text':ig['game']['load']('best'),'zIndex':this['zIndex']+0x2
}),ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();
var _0x57d7f8=ig['system']['context'];
this['pos']['x']=_0x57d7f8['canvas']['width']/0x2-this['size']['x']*(this['size']['x']>ig['system']['width']-0x28?(ig['system']['width']-0x28)/this['size']['x']:0x1)/0x2+this['initPos']['x'],this['pos']['y']=_0x57d7f8['canvas']['height']/0x2-this['size']['y']/0x2+this['initPos']['y'];

},'draw':function(){
if(this['visible']){
this['parent']();
var _0x3352d8=ig['system']['context'];
0x1!=this['alpha']&&(_0x3352d8['globalAlpha']=this['alpha']),_0x3352d8['save'](),_0x3352d8['fillStyle']='rgba(0,\x200,\x200,\x200.7)',_0x3352d8['fillRect'](0x0,0x0,_0x3352d8['canvas']['width'],_0x3352d8['canvas']['height']),_0x3352d8['drawImage'](this['panel']['data'],this['pos']['x'],this['pos']['y'],this['size']['x']*(this['size']['x']>ig['system']['width']-0x28?(ig['system']['width']-0x28)/this['size']['x']:0x1),this['size']['y']),_0x3352d8['restore']();

}
},'tweenShow':function(){
this['initPos']['y']=-this['size']['y'],this['tween']({
'initPos':{
'y':0x0
}
},0.5,{
'easing':ig['Tween']['Easing']['Elastic']['EaseOut']
})['start'](),this['tween']({
'size':{
'x':0x3e8
}
},0.3,{
'easing':ig['Tween']['Easing']['Exponential']['EaseIn'],'onComplete':function(){
this['reInit']();

}['bind'](this)
})['start']();

},'onKill':function(){

},'toggleBGM':function(){
!0x0==ig['soundHandler']['checkBGM']()?(ig['soundHandler']['unmuteBGM'](!0x0),ig['game']['save']('music',0x1)):(ig['soundHandler']['muteBGM'](!0x0),ig['game']['save']('music',0x0));

},'toggleSFX':function(){
!0x0==ig['soundHandler']['checkSFX']()?(ig['soundHandler']['unmuteSFX'](!0x0),ig['game']['save']('sound',0x1)):(ig['soundHandler']['muteSFX'](!0x0),ig['game']['save']('sound',0x0));

},'reset':function(_0x2b327b,_0x1608e0,_0x1f0cd1){
this['parent'](_0x2b327b,_0x1608e0,_0x1f0cd1),this['initPos']={
'x':_0x2b327b,'y':_0x1608e0
},!ig['global']['wm']&&!isNaN(_0x1f0cd1['zIndex'])&&(this['zIndex']=_0x1f0cd1['zIndex']),this['size']['x']=0x0,this['tweenShow']();

},'kill':function(){
ig['game']['paused']=!0x1;
if(this['onKill'])this['onKill']();
for(var _0x4a4e4a in this['childs'])this['childs'][_0x4a4e4a]['kill']();
ig['game']['removeEntity'](this);

}
}),ig['EntityPool']['enableFor'](EntityPopupResult);

}),ig['baked']=!0x0,ig['module']('game.entities.objects.interval')['requires']('impact.entity')['defines'](function(){
EntityInterval=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'timer':null,'second':0x0,'text':null,'stopCallback':null,'timeOutCallback':null,'runFunction':null,'count':0x0,'isPaused':!0x1,'init':function(_0x569749,_0x462937,_0xc0f136){
this['parent'](_0x569749,_0x462937,_0xc0f136);

},'start':function(_0x4dddfc,_0x1def5f,_0x3df40e){
this['timer']||(this['timer']=new ig['Timer']()),this['runFunction']=_0x4dddfc,this['second']=_0x1def5f,this['count']=_0x3df40e;

},'stop':function(){
this['timer']&&(this['timer']=null),this['stopCallback']instanceof Function&&this['stopCallback']();

},'timeOut':function(){
this['timeOutCallback']instanceof Function&&this['timeOutCallback'](),this['timer']&&(this['timer']=null);

},'pause':function(){
this['timer']&&this['timer']['pause'](),this['isPaused']=!0x0;

},'resume':function(){
this['timer']&&this['timer']['unpause'](),this['isPaused']=!0x1;

},'update':function(){
this['timer']&&(0x0>=this['getTime']()&&(this['runFunction']&&this['runFunction'](),this['timer']['reset'](),0x0<this['count']&&this['count']--),0x0==this['count']&&this['timeOut']());

},'getTime':function(){
return this['timer']?Math['round'](this['second']-this['timer']['delta']()):0x0;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.player')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityPlayer=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'degree':0x0,'angle':0x0,'size':{
'x':0x12c,'y':0x3e8
},'_size':{
'x':0x12c,'y':0x3e8
},'controller':null,'zIndex':0x5,'walls':{

},'scale':0x1,'upperBodyImage':new ig['Image']('media/graphics/sprites/character/char-top.png'),'lowerBodyImage':new ig['Image']('media/graphics/sprites/character/char-bottom.png'),'lowerBodyPos':{
'x':0x0,'y':0x0
},'upperBodyPos':{
'x':0x0,'y':0x0
},'lowerBodySize':{
'x':0x0,'y':0x0
},'upperBodySize':{
'x':0x0,'y':0x0
},'pivotRotatePos':{
'x':0x0,'y':0x0
},'ignorePause':!0x0,'init':function(_0x3bf06e,_0x31a9b,_0x5603ad){
this['parent'](_0x3bf06e,_0x31a9b,_0x5603ad),this['_size']=this['size'],ig['game']['player']=this,this['setAnimation']();

},'getAnimation':function(_0x4bfb4c,_0x5e35c9,_0x5215ff,_0x530df5,_0x1c4e1a,_0xb16800){
return _0x1c4e1a=_0x1c4e1a?_0x1c4e1a:_0x4bfb4c['width'],_0xb16800=_0xb16800?_0xb16800:_0x4bfb4c['height'],_0x4bfb4c=new ig['AnimationSheet'](_0x4bfb4c['path'],_0x1c4e1a,_0xb16800),new ig['Animation'](_0x4bfb4c,_0x5e35c9,_0x5215ff,_0x530df5);

},'setAnimation':function(){
this['upperBody']=this['getAnimation'](this['upperBodyImage'],0x1,[0x0]),this['lowerBody']=this['getAnimation'](this['lowerBodyImage'],0x1,[0x0]);

},'drawAnimation':function(){
var _0x29de7f=ig['system']['context'];
_0x29de7f['save'](),this['lowerBody']['draw'](this['lowerBodyPos']['x'],this['lowerBodyPos']['y']),this['upperBody']['draw'](this['upperBodyPos']['x'],this['upperBodyPos']['y']),_0x29de7f['restore']();

},'updateSizeBodyPart':function(){
this['upperBodySize']={
'x':this['upperBodyImage']['width']*this['scale'],'y':this['upperBodyImage']['height']*this['scale']
},this['lowerBodySize']={
'x':this['lowerBodyImage']['width']*this['scale'],'y':this['lowerBodyImage']['height']*this['scale']
};

},'updatePivotBody':function(){
this['upperBody']['pivot']['y']=(this['upperBodyImage']['height']-0x46)*this['scale'],this['upperBody']['pivot']['x']=this['upperBody']['flip']['x']?0xac*this['scale']:this['upperBodySize']['x']-0xac*this['scale'];

},'updateAnimation':function(){
this['upperBody']['update'](),this['lowerBody']['update'](),this['upperBody']['scale']=this['scale'],this['lowerBody']['scale']=this['scale'];

},'updateUpperBodyAngle':function(_0x1419fb){
this['updateBodyBehavior'](_0x1419fb),this['upperBody']['angle']=_0x1419fb*(Math['PI']/0xb4);

},'updateBodyPos':function(){
var _0x406e84=this['upperBody']['flip']['x']?-(0xac*this['scale']):-this['upperBodySize']['x']+0xac*this['scale'],_0x245e3e=ig['system']['height']-0x64-this['lowerBodySize']['y'];
this['lowerBodyPos']={
'x':ig['system']['width']/0x2+(this['lowerBody']['flip']['x']?-(0x54*this['scale']):-this['lowerBodySize']['x']+0x54*this['scale']),'y':_0x245e3e
},this['upperBodyPos']={
'x':ig['system']['width']/0x2+_0x406e84,'y':_0x245e3e-this['upperBodySize']['y']+0x55*this['scale']
},this['pivotRotatePos']={
'x':ig['system']['width']/0x2,'y':this['upperBodyPos']['y']+this['upperBody']['pivot']['y']
};

},'updateBodyBehavior':function(_0x371361){
0x0<_0x371361?(this['upperBody']['flip']['x']=!0x0,this['lowerBody']['flip']['x']=!0x0):0x0>_0x371361&&(this['upperBody']['flip']['x']=!0x1,this['lowerBody']['flip']['x']=!0x1);

},'barrelPos':function(){
return{
'x':this['upperBodyPos']['x']+this['upperBodySize']['x']/0x2+(this['upperBody']['flip']['x']?0x5*this['scale']:-0x5*this['scale']),'y':this['upperBodyPos']['y']
};

},'setGameScale':function(){
var _0x98dfbf=0x71c-this['lowerBodyImage']['height']-this['upperBodyImage']['height']+0x55,_0x5412ed=ig['system']['height']*(_0x98dfbf/0x780);
this['scale']=ig['system']['height']-0x64-this['lowerBodyImage']['height']-this['upperBodyImage']['height']+0x55<_0x5412ed?_0x5412ed/_0x98dfbf:0x1;

},'update':function(){
this['setGameScale'](),ig['game']['scale']=this['scale'],this['parent']();
var _0xf59c98=ig['system']['context'];
this['pos']['x']=_0xf59c98['canvas']['width']/0x2-this['size']['x']/0x2,this['pos']['y']=_0xf59c98['canvas']['height']-this['size']['y'],this['updateSizeBodyPart'](),this['updatePivotBody'](),this['updateAnimation'](),this['updateBodyPos']();

},'draw':function(){
this['drawAnimation'](),this['parent']();
var _0x383ac5=ig['system']['context'];
_0x383ac5['save'](),_0x383ac5['restore']();

},'drawDebugLowerBody':function(){
var _0x15e4ca=ig['system']['context'];
_0x15e4ca['strokeStyle']='blue',_0x15e4ca['strokeRect'](this['lowerBodyPos']['x'],this['lowerBodyPos']['y'],this['lowerBodySize']['x'],this['lowerBodySize']['y']);

},'drawDebugUpperBody':function(){
var _0x368251=ig['system']['context'];
_0x368251['strokeStyle']='red',_0x368251['strokeRect'](this['upperBodyPos']['x'],this['upperBodyPos']['y'],this['upperBodySize']['x'],this['upperBodySize']['y']);

},'drawDebugPivot':function(){
var _0x1dbe09=ig['system']['context'];
_0x1dbe09['beginPath'](),_0x1dbe09['arc'](this['pivotRotatePos']['x'],this['pivotRotatePos']['y'],0x14,0x0,0x2*Math['PI']),_0x1dbe09['fillStyle']='red',_0x1dbe09['fill'](),_0x1dbe09['beginPath'](),_0x1dbe09['arc'](this['pivotRotatePos']['x'],this['pivotRotatePos']['y'],0x8,0x0,0x2*Math['PI']),_0x1dbe09['fillStyle']='black',_0x1dbe09['fill']();

},'drawDebugNearBarrel':function(){
var _0x4a3f44=ig['system']['context'];
_0x4a3f44['beginPath'](),_0x4a3f44['arc'](this['barrelPos']()['x'],this['barrelPos']()['y'],0x14,0x0,0x2*Math['PI']),_0x4a3f44['fillStyle']='red',_0x4a3f44['strokeWidth']=0x2,_0x4a3f44['stroke'](),_0x4a3f44['beginPath'](),_0x4a3f44['arc'](this['barrelPos']()['x'],this['barrelPos']()['y'],0x5,0x0,0x2*Math['PI']),_0x4a3f44['fillStyle']='black',_0x4a3f44['fill']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.game-controller')['requires']('impact.entity','game.entities.objects.duck','game.entities.buttons.costum-button','game.entities.objects.explosion-effect','game.entities.text','game.entities.objects.bullet','game.entities.objects.popup-pause','game.entities.objects.popup-result','game.entities.objects.interval','game.entities.objects.player','game.entities.objects.foreground','game.entities.objects.smoke-gun','plugins.data.vector')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'background':new ig['Image']('media/graphics/sprites/background.png'),'pauseBtnImage':new ig['Image']('media/graphics/sprites/btn-pause.png'),'life':new ig['Image']('media/graphics/sprites/life.png'),'tutorialHand':new ig['Image']('media/graphics/sprites/tutorial-hand.png'),'collides':ig['Entity']['COLLIDES']['NEVER'],'size':new Vector2(0x30,0x30),'zIndex':0x1,'degree':0x0,'cases':-0x1,'shotAngle':0x0,'health':0x3,'round':0x0,'score':0x0,'helper':!0x1,'freeAim':!0x1,'numDucks':0x2,'duckSpeed':0x1f4,'isGameover':!0x1,'isHold':!0x1,'isReload':!0x1,'isMouseLeave':!0x1,'isCheckingReload':!0x1,'reloadTime':0.6,'clickable':!0x0,'speedRotate':0x1,'rifleSfx':['rifle1','rifle2'],'reloadSfx':'reload_rifle','maxDegrees':0x5a,'init':function(_0x951f0e,_0x209f1d,_0xe38435){
this['parent'](_0x951f0e,_0x209f1d,_0xe38435),ig['game']['controller']=this,this['reloadTimer']=new ig['Timer'](),this['helperTimer']=new ig['Timer'](),this['tutorial']=ig['game']['load']('tutorial'),this['buttonInit'](),this['scoreUi']=ig['game']['spawnEntity'](EntityText,0x0,0x6e,{
'fontSize':0x96,'anchorType':'top','align':'center','text':this['score'],'fontColor':'#fff','zIndex':0xa,'ignorePause':!0x0
}),ig['game']['onMouseLeave'](this['onMouseLeave']['bind'](this)),ig['game']['onMouseEnter'](this['onMouseEnter']['bind'](this)),this['spawnIntervalDuck']=ig['game']['interval'](),this['player']=ig['game']['spawnEntity'](EntityPlayer,0x0,0x0),this['foreground']=ig['game']['spawnEntity'](EntityForeground,0x0,0x0),this['spawnIntervalDuck']['start'](function(){
ig['game']['spawnEntity'](EntityDuck,0x0,0x0,{
'speed':this['duckSpeed'],'difficultType':0x0,'timeToTurn':0x5,'controller':this
});

}['bind'](this),1.5,this['numDucks']),ig['game']['sortEntitiesDeferred']();

},'onMouseLeave':function(){
ig['game']['controller']==this&&(ig['input']['clearState']('click'),this['cases']=-0x1,this['degree']=0x0,this['isMouseLeave']=!0x0);

},'onMouseEnter':function(){
ig['game']['controller']==this&&(this['isMouseLeave']=this['isHold']=!0x1);

},'powerUpButtonInit':function(){
this['powerupSpeed']=ig['game']['spawnEntity'](EntityPowerUpSpeed,0x1f4,-0x64,{
'anchor':'bottom'
}),this['powerupAimHelp']=ig['game']['spawnEntity'](EntityPowerUpAim,0x2bc,-0x64,{
'anchor':'bottom'
}),this['powerupFreeAim']=ig['game']['spawnEntity'](EntityPowerUpFreeAim,0x384,-0x64,{
'anchor':'bottom'
});

},'buttonInit':function(){
this['outSideBtn']=ig['game']['spawnEntity'](EntityCostumButton,0x0,0x0,{
'anchor':'top-left','align':'TOP_LEFT','scaling':!0x1,'muteSfx':!0x0,'ignorePause':!0x1
}),this['leftSideBtn']=ig['game']['spawnEntity'](EntityCostumButton,0x0,0x0,{
'anchor':'top-left','align':'TOP_LEFT','scaling':!0x1,'ignorePause':!0x1,'muteSfx':!0x0,'test':this['tutorial']
}),this['rightSideBtn']=ig['game']['spawnEntity'](EntityCostumButton,0x0,0x0,{
'anchor':'top-right','align':'TOP_RIGHT','scaling':!0x1,'ignorePause':!0x1,'muteSfx':!0x0,'test':this['tutorial']
}),this['pauseBtn']=ig['game']['spawnEntity'](EntityCostumButton,-this['pauseBtnImage']['width']-0x28,this['pauseBtnImage']['height']+0x14,{
'anchor':'top-right','image':this['pauseBtnImage'],'scale':1.5
}),this['leftSideBtn']['onHold']=function(){
!this['isHold']&&!this['isReload']&&(0x1>=this['cases']&&(this['cases']=0x0),this['isHold']=!0x0);

}['bind'](this),this['rightSideBtn']['onHold']=function(){
!this['isHold']&&!this['isReload']&&(0x1>=this['cases']&&(this['cases']=0x1),this['isHold']=!0x0);

}['bind'](this),this['leftSideBtn']['onReleased']=this['spawnBullet']['bind'](this),this['rightSideBtn']['onReleased']=this['spawnBullet']['bind'](this),this['outSideBtn']['onReleased']=function(){
this['isHold']&&this['spawnBullet']();

}['bind'](this),this['pauseBtn']['onReleased']=function(){
this['spawnPauseScreen']();

}['bind'](this);

},'tweenReload':function(){
var _0x3be5a0=0x0<this['degree']?this['degree']:-this['degree'];
this['tween']({
'degree':0x0
},0x32<_0x3be5a0?0.3:0x14<_0x3be5a0?0.2:0.1,{
'onUpdate':function(){
for(var _0x30af72=0x0;
0x5>_0x30af72;
_0x30af72++)this['particleEffect']['createSmoke'](!0x0);
this['cases']=0x4;

}['bind'](this),'onComplete':function(){
this['readyState']();

}['bind'](this)
})['start']();

},'readyState':function(){
this['cases']=-0x1,this['isHold']=this['isReload']=!0x1;

},'spawnBullet':function(){
!this['isGameover']&&!this['isReload']&&this['isHold']&&(this['isCheckingReload']=this['isReload']=!0x0,this['reloadTimer']['reset'](),this['cases']=0x4,ig['game']['playSfx'](this['rifleSfx'][ig['randomInt'](0x0,0x1)]),this['particleEffect']=ig['game']['spawnEntity'](EntityExplosion,this['bulletPos']['x'],this['bulletPos']['y'],{
'degree':this['degree'],'controller':this
}),ig['game']['spawnEntity'](EntityBullet,this['bulletPos']['x'],this['bulletPos']['y'],{
'degree':this['degree'],'controller':this
}));

},'showResult':function(){
ig['game']['spawnEntity'](EntityPopupResult,0x0,0x0);

},'spawnPauseScreen':function(){
this['isGameover']||(this['isHold']&&(this['isHold']=!0x1,this['cases']=-0x1),this['pauseBtn']['hide'](),ig['game']['spawnEntity'](EntityPopupPause,0x0,0x0)['onKill']=function(){
this['pauseBtn']['show']();

}['bind'](this));

},'spawnDuck':function(){
this['tutorial']&&(this['leftSideBtn']['test']=!0x1,this['tutorial']=this['rightSideBtn']['test']=!0x1,ig['game']['save']('tutorial',!0x1));
var _0x4f77f7=0x0<=0x5-Math['floor'](this['score']/0xa)&&0x5>=0x5-Math['floor'](this['score']/0xa)?0x5-ig['randomInt'](0x0,Math['floor'](this['score']/0xa)):ig['randomInt'](0x1,0x3),_0x3ab62d=0x6>0x2+Math['floor'](this['score']/0x3)?0x2+Math['floor'](this['score']/0x3):0x6;
0xa<=this['score']&&0x0==this['score']%0xa&&(this['duckSpeed']+=0x64,0xa>this['numDucks']&&(this['numDucks']++,ig['game']['spawnEntity'](EntityDuck,0x0,0x0,{
'speed':this['duckSpeed'],'difficultType':_0x3ab62d,'timeToTurn':_0x4f77f7,'controller':this
}))),ig['game']['spawnEntity'](EntityDuck,0x0,0x0,{
'speed':this['duckSpeed'],'difficultType':_0x3ab62d,'timeToTurn':_0x4f77f7,'controller':this
});

},'checkReloadTimer':function(){
this['isReload']&&this['isCheckingReload']&&(this['cases']=0x4,this['reloadTimer']['delta']()>this['reloadTime']-0.1?(this['tweenReload'](),this['isCheckingReload']=!0x1):this['reloadTimer']['delta']()>this['reloadTime']-0.3&&this['reloadTimer']['delta']());

},'checkDevViewMouse':function(){
if(this['isHold']&&!this['isMouseLeave']){
var _0x536b64=ig['game']['io']['mouse']['pos'];
if(0x0>_0x536b64['x']||_0x536b64['x']>ig['system']['width']||0x0>_0x536b64['y']||_0x536b64['y']>ig['system']['height'])this['onMouseLeave']();

}else{
if(this['isHold']&&this['isMouseLeave'])this['onMouseEnter']();

}
},'update':function(){
this['parent']();
if(this['isGameover'])this['cases']=-0x1;
else{
this['helper']&&0x5<this['helperTimer']['delta']()&&(this['helper']=!0x1),this['setMaxDegree'](),this['isHold']&&(this['degree']>=this['maxDegrees']?this['cases']=0x2:this['degree']<=-this['maxDegrees']&&(this['cases']=0x3)),this['checkReloadTimer']();
var _0x49288b=ig['system']['context'];
this['leftSideBtn']['initSize']={
'x':_0x49288b['canvas']['width']/0x2,'y':_0x49288b['canvas']['height']
},this['rightSideBtn']['initSize']={
'x':_0x49288b['canvas']['width']/0x2,'y':_0x49288b['canvas']['height']
},this['outSideBtn']['initSize']={
'x':_0x49288b['canvas']['width'],'y':_0x49288b['canvas']['height']
},this['tutorial']&&(_0x49288b=0x0<=this['cases']?!0x1:!0x0,this['leftSideBtn']['test']=_0x49288b,this['rightSideBtn']['test']=_0x49288b),this['player']['updateUpperBodyAngle'](this['degree']);

}
},'setMaxDegree':function(){
var _0x27b502=new Vector2(ig['system']['width']+0x190,0x0),_0x5d1cc7=new Vector2(this['player']['barrelPos']()['x'],this['player']['barrelPos']()['y']),_0x3c8ef3=new Vector2(this['player']['barrelPos']()['x'],0x0);
this['maxDegrees']=this['getDegrees3P'](_0x27b502,_0x5d1cc7,_0x3c8ef3),0x5a<this['maxDegrees']?this['maxDegrees']=0x5a:NaN==this['maxDegrees']&&(this['maxDegrees']=0x41);

},'getDegrees3P':function(_0x590970,_0x30604d,_0x5d2cb7){
var _0xe28d3d=Math['sqrt'](Math['pow'](_0x30604d['x']-_0x590970['x'],0x2)+Math['pow'](_0x30604d['y']-_0x590970['y'],0x2));
return _0x30604d=Math['sqrt'](Math['pow'](_0x30604d['x']-_0x5d2cb7['x'],0x2)+Math['pow'](_0x30604d['y']-_0x5d2cb7['y'],0x2)),_0x590970=Math['sqrt'](Math['pow'](_0x5d2cb7['x']-_0x590970['x'],0x2)+Math['pow'](_0x5d2cb7['y']-_0x590970['y'],0x2)),Math['acos']((_0x30604d*_0x30604d+_0xe28d3d*_0xe28d3d-_0x590970*_0x590970)/(0x2*_0x30604d*_0xe28d3d))*(0xb4/Math['PI']);

},'draw':function(){
this['parent']();
var _0x593cdc=ig['system']['context'];
this['checkDevViewMouse'](),_0x593cdc['drawImage'](this['background']['data'],0x0,0x0,ig['system']['width'],ig['system']['height']),_0x593cdc['save']();
var _0x344fed=this['player']['barrelPos']()['x'],_0x35f841=this['player']['barrelPos']()['y'],_0x2cc04f=this['player']['pivotRotatePos']['x'],_0x575276=this['player']['pivotRotatePos']['y'];
_0x593cdc['translate'](_0x2cc04f,_0x575276),this['shotAngle']=this['degree']*(Math['PI']/0xb4),_0x593cdc['rotate'](this['shotAngle']),this['bulletPos']={
'x':(_0x344fed-_0x2cc04f)*Math['cos'](this['shotAngle'])-(_0x35f841-_0x575276)*Math['sin'](this['shotAngle'])+_0x2cc04f,'y':(_0x344fed-_0x2cc04f)*Math['sin'](this['shotAngle'])+(_0x35f841-_0x575276)*Math['cos'](this['shotAngle'])+_0x575276
},_0x593cdc['translate'](-_0x2cc04f,-_0x575276),this['helper']&&!this['isGameover']&&this['drawHelper'](_0x344fed,_0x35f841);
if(!this['isGameover'])switch(this['cases']){
case 0x0:this['degree']-=this['speedRotate'];
break;
case 0x1:this['degree']+=this['speedRotate'];
break;
case 0x2:this['degree']-=this['speedRotate'];
break;
case 0x3:this['degree']+=this['speedRotate'];
break;
case 0x4:break;
default:this['degree']=0x0;

}this['freeAim']&&(xM=ig['game']['io']['mouse']['pos']['x']+ig['game']['screen']['x'],yM=ig['game']['io']['mouse']['pos']['y']+ig['game']['screen']['y'],this['degree']=Math['atan2'](yM-_0x575276,xM-_0x2cc04f)*(0xb4/Math['PI'])+0x5a,0x41<=this['degree']&&(this['degree']=0x41),-0x41>=this['degree']&&(this['degree']=-0x41)),_0x593cdc['restore'](),_0x593cdc['fillStyle']='#FFF',_0x593cdc['font']=0x78*ig['game']['scale']+'px\x20staatliches',_0x593cdc['textAlign']='center',_0x593cdc['textBaseline']='middle',this['tutorial']&&(0x0<=this['cases']?(_0x344fed=_STRINGS['Game']['Tutorial']['onHold'],_0x593cdc['fillText'](_0x344fed,ig['system']['width']/0x2,0xfa)):(_0x344fed=_STRINGS['Game']['Tutorial']['idle1'],_0x593cdc['fillText'](_0x344fed,ig['system']['width']/0x2,0xfa),_0x344fed=_STRINGS['Game']['Tutorial']['idle2'],_0x593cdc['fillText'](_0x344fed,ig['system']['width']/0x2,0x172),ig['game']['paused']||(this['tutorialHand']['draw'](this['leftSideBtn']['pos']['x']+this['leftSideBtn']['size']['x']/0x2-this['tutorialHand']['width']/0x2,this['leftSideBtn']['pos']['y']+this['leftSideBtn']['size']['y']/0x2-this['tutorialHand']['height']/0x2),this['tutorialHand']['draw'](this['rightSideBtn']['pos']['x']+this['rightSideBtn']['size']['x']/0x2-this['tutorialHand']['width']/0x2,this['rightSideBtn']['pos']['y']+this['rightSideBtn']['size']['y']/0x2-this['tutorialHand']['height']/0x2))));
for(_0x344fed=0x0;
_0x344fed<this['health'];
_0x344fed++)_0x593cdc['drawImage'](this['life']['data'],0x14+(0.75*this['life']['width']+0xa)*_0x344fed,0x32,0.75*this['life']['width'],0.75*this['life']['height']);

},'drawHelper':function(_0x3f6133,_0xaa78b5){
var _0x237a65=ig['system']['context'],_0x22dae4=Math['floor'](_0xaa78b5/0x32)+0x1;
if(!(0x1>=_0x22dae4)){
for(var _0x4a7cab=0x0;
_0x4a7cab<_0x22dae4;
_0x4a7cab++)_0xaa78b5-=0x32,_0x237a65['beginPath'](),_0x237a65['arc'](_0x3f6133,_0xaa78b5,0xa,0x0,0x2*Math['PI']),_0x237a65['fillStyle']='#fff',_0x237a65['fill']();

}
},'drawHeart':function(_0x4a0706,_0x24af33,_0x7b3a56,_0x2314d3,_0x1e724b){
var _0x41ec47=ig['system']['context'];
_0x41ec47['save'](),_0x41ec47['beginPath']();
var _0x8ab0d0=0.3*_0x2314d3;
_0x41ec47['moveTo'](_0x4a0706,_0x24af33+_0x8ab0d0),_0x41ec47['bezierCurveTo'](_0x4a0706,_0x24af33,_0x4a0706-_0x7b3a56/0x2,_0x24af33,_0x4a0706-_0x7b3a56/0x2,_0x24af33+_0x8ab0d0),_0x41ec47['bezierCurveTo'](_0x4a0706-_0x7b3a56/0x2,_0x24af33+(_0x2314d3+_0x8ab0d0)/0x2,_0x4a0706,_0x24af33+(_0x2314d3+_0x8ab0d0)/0x2,_0x4a0706,_0x24af33+_0x2314d3),_0x41ec47['bezierCurveTo'](_0x4a0706,_0x24af33+(_0x2314d3+_0x8ab0d0)/0x2,_0x4a0706+_0x7b3a56/0x2,_0x24af33+(_0x2314d3+_0x8ab0d0)/0x2,_0x4a0706+_0x7b3a56/0x2,_0x24af33+_0x8ab0d0),_0x41ec47['bezierCurveTo'](_0x4a0706+_0x7b3a56/0x2,_0x24af33,_0x4a0706,_0x24af33,_0x4a0706,_0x24af33+_0x8ab0d0),_0x41ec47['closePath'](),_0x41ec47['fillStyle']=_0x1e724b,_0x41ec47['fill'](),_0x41ec47['restore']();

},'receiveDamage':function(_0x27e027){
this['health']-=_0x27e027,0x0>=this['health']?(this['tutorial']=!0x1,this['kill']()):this['helperTimer']['reset']();

},'kill':function(){
this['isGameover']||(this['pauseBtn']['hide'](),this['cases']=-0x1,this['score']>ig['game']['load']('best')&&ig['game']['save']('best',this['score']),ig['game']['save']('score',this['score']),this['isGameover']=!0x0);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.gameplay')['requires']('impact.image','game.entities.controller.game-controller','game.entities.pointer')['defines'](function(){
LevelGameplay={
'entities':[{
'type':'EntityGameController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x17c,'y':0x12c
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x295ab0,_0x382c6b,_0x25f5f8){
this['parent'](_0x295ab0,_0x382c6b,_0x25f5f8),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0xe16d2e,_0x52f6a2,_0xb6a7b1,_0x58089a,_0x3d9783){
return _0xe16d2e={
'x':_0x52f6a2,'y':_0xb6a7b1,'width':_0x58089a,'height':_0x3d9783,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0xe16d2e
},this['objects']['push'](_0xe16d2e),_0xe16d2e;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x2e7b4e=ig['system']['tick'];
_0x2e7b4e>0x1/0x3c&&(_0x2e7b4e=0x1/0x3c),this['updateLocalTween'](_0x2e7b4e),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x279163){

}
},'addLocalDelayedCall':function(_0x110f63,_0x4982d5){
this['addLocalTweenTo'](null,{

},_0x110f63,this['easeNone'],0x0,_0x4982d5);

},'addLocalTweenTo':function(_0x395e87,_0x538468,_0x183e1f,_0x95a92,_0x2628d1,_0x58dace){
'undefined'==typeof _0x2628d1&&(_0x2628d1=0x0),'undefined'==typeof _0x95a92&&(_0x95a92=this['easeNone']),'undefined'==typeof _0x58dace&&(_0x58dace=null),_0x183e1f={
'obj':_0x395e87,'endProperties':_0x538468,'duration':_0x183e1f,'easing':_0x95a92,'delay':_0x2628d1,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x58dace
};
for(var _0x5b4a40 in _0x538468)Object['hasOwnProperty']['call'](_0x538468,_0x5b4a40)&&(_0x183e1f['startProperties'][_0x5b4a40]=_0x395e87[_0x5b4a40],_0x183e1f['deltaProperties'][_0x5b4a40]=_0x538468[_0x5b4a40]-_0x395e87[_0x5b4a40]);
this['localTweens']['push'](_0x183e1f);

},'updateLocalTween':function(_0x3ba6e3){
for(var _0x1c23b8=0x0;
_0x1c23b8<this['localTweens']['length'];
_0x1c23b8++){
var _0x794240=this['localTweens'][_0x1c23b8];
if(0x0<_0x794240['delay'])_0x794240['delay']-=_0x3ba6e3;
else{
_0x794240['elapsed']+=_0x3ba6e3;
for(var _0x432618 in _0x794240['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x794240['deltaProperties'],_0x432618)){
var _0x490953=_0x794240['deltaProperties'][_0x432618],_0x49f5be=_0x794240['startProperties'][_0x432618],_0x50de8a=_0x794240['easing'],_0x15e2dc=_0x794240['elapsed']/_0x794240['duration'];
0x1<_0x15e2dc&&(_0x15e2dc=0x1),_0x15e2dc=_0x50de8a(_0x15e2dc),_0x794240['obj'][_0x432618]=_0x49f5be+_0x490953*_0x15e2dc;

}if(_0x794240['elapsed']>=_0x794240['duration']&&(this['localTweens']['splice'](_0x1c23b8,0x1),_0x1c23b8--,_0x794240['onComplete']))_0x794240['onComplete']();

}
}
},'quadOut':function(_0xa0403d){
return-_0xa0403d*(_0xa0403d-0x2);

},'quartOut':function(_0x1d3b0b){
return-(--_0x1d3b0b*_0x1d3b0b*_0x1d3b0b*_0x1d3b0b-0x1);

},'backOut':function(_0x8b4ba6){
return(_0x8b4ba6-=0x1)*_0x8b4ba6*(2.70158*_0x8b4ba6+1.70158)+0x1;

},'easeNone':function(_0x8499c3){
return _0x8499c3;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x261514=ig['system']['context'];
_0x261514['fillStyle']='#ffffff',_0x261514['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x261514=0x0;
_0x261514<this['objects']['length'];
_0x261514++){
var _0x19605c=this['objects'][_0x261514];
0x1<_0x19605c['alpha']&&(_0x19605c['alpha']=0x1);
if(0x0!=_0x19605c['scaleX']&&0x0!=_0x19605c['scaleY']&&0x0<_0x19605c['alpha'])this[_0x19605c['drawFunctionName']](_0x19605c);

}
}
},'drawLogoShield':function(_0x361988){
this['logoCanvas']||(this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=Math['floor'](Math['max'](ig['system']['width'],ig['system']['height']))+0x1,this['logoCanvas']['height']=Math['floor'](Math['max'](ig['system']['width'],ig['system']['height']))+0x1);
var _0x132f57=this['logoCanvas']['getContext']('2d'),_0xe493cf=_0x361988['width']*_0x361988['scaleX'],_0x4b880a=_0x361988['height']*_0x361988['scaleY'],_0x136a36=0x0,_0x5d51b4=0x0;
_0x132f57['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x132f57['save'](),_0x132f57['fillStyle']='#e35026',_0x132f57['beginPath'](),_0x132f57['moveTo'](_0x136a36+0.06*_0xe493cf,_0x5d51b4),_0x132f57['lineTo'](_0x136a36+0.94*_0xe493cf,_0x5d51b4),_0x132f57['lineTo'](_0x136a36+0.86*_0xe493cf,_0x5d51b4+0.89*_0x4b880a),_0x132f57['lineTo'](_0x136a36+0.5*_0xe493cf,_0x5d51b4+_0x4b880a),_0x132f57['lineTo'](_0x136a36+0.14*_0xe493cf,_0x5d51b4+0.89*_0x4b880a),_0x132f57['closePath'](),_0x132f57['fill'](),_0x132f57['fillStyle']='#ee652b',_0x132f57['beginPath'](),_0x132f57['moveTo'](_0x136a36+0.5*_0xe493cf,_0x5d51b4+0.07*_0x4b880a),_0x132f57['lineTo'](_0x136a36+0.86*_0xe493cf,_0x5d51b4+0.07*_0x4b880a),_0x132f57['lineTo'](_0x136a36+0.79*_0xe493cf,_0x5d51b4+0.84*_0x4b880a),_0x132f57['lineTo'](_0x136a36+0.5*_0xe493cf,_0x5d51b4+0.92*_0x4b880a),_0x132f57['closePath'](),_0x132f57['fill'](),_0x132f57['restore'](),_0x136a36=ig['system']['width']/0x2+_0x361988['x']-_0xe493cf/0x2,_0x5d51b4=ig['system']['height']/0x2+_0x361988['y']-_0x4b880a/0x2,_0x132f57=ig['system']['context'],_0x132f57['globalAlpha']=_0x361988['alpha'],_0x132f57['drawImage'](this['logoCanvas'],0x0,0x0,_0xe493cf,_0x4b880a,_0x136a36,_0x5d51b4,_0xe493cf,_0x4b880a),_0x132f57['globalAlpha']=0x1;

},'drawLetterM':function(_0x2f8c11){
var _0x4bf27e=ig['system']['context'],_0x1f62ce=_0x2f8c11['width']*_0x2f8c11['scaleX'],_0x552383=_0x2f8c11['height']*_0x2f8c11['scaleY'],_0x55d3ce=ig['system']['width']/0x2+_0x2f8c11['x']-_0x1f62ce/0x2,_0x5140f9=ig['system']['height']/0x2+_0x2f8c11['y']-_0x552383/0x2;
_0x4bf27e['save'](),_0x4bf27e['globalAlpha']=_0x2f8c11['alpha'],_0x4bf27e['fillStyle']='#ffffff',_0x4bf27e['beginPath'](),_0x4bf27e['moveTo'](_0x55d3ce+0.25*_0x1f62ce,_0x5140f9+0.2*_0x552383),_0x4bf27e['lineTo'](_0x55d3ce+0.4*_0x1f62ce,_0x5140f9+0.2*_0x552383),_0x4bf27e['lineTo'](_0x55d3ce+0.5*_0x1f62ce,_0x5140f9+0.37*_0x552383),_0x4bf27e['lineTo'](_0x55d3ce+0.6*_0x1f62ce,_0x5140f9+0.2*_0x552383),_0x4bf27e['lineTo'](_0x55d3ce+0.75*_0x1f62ce,_0x5140f9+0.2*_0x552383),_0x4bf27e['lineTo'](_0x55d3ce+0.75*_0x1f62ce,_0x5140f9+0.7*_0x552383),_0x4bf27e['lineTo'](_0x55d3ce+0.6*_0x1f62ce,_0x5140f9+0.7*_0x552383),_0x4bf27e['lineTo'](_0x55d3ce+0.6*_0x1f62ce,_0x5140f9+0.45*_0x552383),_0x4bf27e['lineTo'](_0x55d3ce+0.5*_0x1f62ce,_0x5140f9+0.63*_0x552383),_0x4bf27e['lineTo'](_0x55d3ce+0.4*_0x1f62ce,_0x5140f9+0.45*_0x552383),_0x4bf27e['lineTo'](_0x55d3ce+0.4*_0x1f62ce,_0x5140f9+0.7*_0x552383),_0x4bf27e['lineTo'](_0x55d3ce+0.25*_0x1f62ce,_0x5140f9+0.7*_0x552383),_0x4bf27e['closePath'](),_0x4bf27e['fill'](),_0x4bf27e['globalAlpha']=0x1,_0x4bf27e['restore']();

},'drawText':function(_0x15f69b){
if(ig['splashLogoFontLoaded']){
var _0x363f7e=ig['system']['context'],_0x241666=_0x15f69b['height']*_0x15f69b['scaleY'],_0x460b0f=ig['system']['width']/0x2+_0x15f69b['x'],_0x155fae=ig['system']['height']/0x2+_0x15f69b['y'];
_0x363f7e['save'](),_0x363f7e['globalAlpha']=_0x15f69b['alpha'],_0x15f69b=Math['round'](0x73/0x98*_0x241666);
var _0x9892c9=Math['round'](0x3e/0x98*_0x241666);
_0x363f7e['textAlign']='left',_0x363f7e['fillStyle']='#316198',_0x363f7e['font']=_0x15f69b+'px\x20logofont',_0x363f7e_0x363f7e['font']=_0x9892c9+'px\x20logofont',_0x363f7e['fillText']('HTML5\x20gaming\x20solutions',_0x460b0f-0.02*_0x9892c9,_0x155fae+_0x241666-0.1*_0x9892c9),_0x363f7e['globalAlpha']=0x1,_0x363f7e['restore']();

}
},'drawCover':function(_0x4c80d5){
var _0x13a020=ig['system']['context'],_0x3b6800=ig['system']['width']/0x2+_0x4c80d5['x'];
_0x13a020['save'](),_0x13a020['globalAlpha']=_0x4c80d5['alpha'],_0x13a020['fillStyle']='#ffffff',_0x13a020['fillRect'](_0x3b6800-ig['system']['width'],0x0,ig['system']['width'],ig['system']['height']),_0x13a020['globalAlpha']=0x1,_0x13a020['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x5093e8=function(_0x3348a1,_0x1a1dd8){
document['addEventListener']?_0x3348a1['addEventListener']('scroll',_0x1a1dd8,!0x1):_0x3348a1['attachEvent']('scroll',_0x1a1dd8);

},_0x34ff5f=function(_0xba5b97){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0xba5b97)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x65c936=function(_0x1a0fd4,_0x35393b){
_0x1a0fd4['a']['style']['cssText']='max-width:none;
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
font:'+_0x35393b+';
';

},_0x58b1e5=function(_0x55687b){
var _0x570036=_0x55687b['a']['offsetWidth'],_0x1487b3=_0x570036+0x64;
return _0x55687b['f']['style']['width']=_0x1487b3+'px',_0x55687b['c']['scrollLeft']=_0x1487b3,_0x55687b['b']['scrollLeft']=_0x55687b['b']['scrollWidth']+0x64,_0x55687b['g']!==_0x570036?(_0x55687b['g']=_0x570036,!0x0):!0x1;

},_0x1569c0=function(_0x3b2246,_0x1372ee){
function _0x82ce51(){
var _0x4ac9ce=_0x415488;
_0x58b1e5(_0x4ac9ce)&&_0x4ac9ce['a']['parentNode']&&_0x1372ee(_0x4ac9ce['g']);

}var _0x415488=_0x3b2246;
_0x5093e8(_0x3b2246['b'],_0x82ce51),_0x5093e8(_0x3b2246['c'],_0x82ce51),_0x58b1e5(_0x3b2246);

},_0x223b26=function(_0x32d0a0,_0x12c895){
var _0x2ac9e2=_0x12c895||{

};
this['family']=_0x32d0a0,this['style']=_0x2ac9e2['style']||'normal',this['weight']=_0x2ac9e2['weight']||'normal',this['stretch']=_0x2ac9e2['stretch']||'normal';

},_0xf97c93=function(){
return null===_0x32bc94&&(_0x32bc94=!!document['fonts']),_0x32bc94;

},_0x118774=function(){
if(null===_0x47ef1c){
var _0x35b49d=document['createElement']('div');
try{
_0x35b49d['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x10850e){

}_0x47ef1c=''!==_0x35b49d['style']['font'];

}return _0x47ef1c;

},_0x441b56=function(_0x8d6e04,_0x5ad365){
return[_0x8d6e04['style'],_0x8d6e04['weight'],_0x118774()?_0x8d6e04['stretch']:'','100px',_0x5ad365]['join']('\x20');

},_0xf63f87=null,_0x94d9e3=null,_0x47ef1c=null,_0x32bc94=null;
_0x223b26['prototype']['load']=function(_0x51130f,_0x365ddb){
var _0x12a6f2=this,_0x460bb7=_0x51130f||'BESbswy',_0x22db3f=0x0,_0x1ccdb8=_0x365ddb||0xbb8,_0x221693=new Date()['getTime']();
return new Promise(function(_0x43fbef,_0x330fce){
var _0x4a051c;
if(_0x4a051c=_0xf97c93())null===_0x94d9e3&&(_0xf97c93()&&/Apple/['test'](window['navigator']['vendor'])?(_0x4a051c=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x94d9e3=!!_0x4a051c&&0x25b>parseInt(_0x4a051c[0x1],0xa)):_0x94d9e3=!0x1),_0x4a051c=!_0x94d9e3;
if(_0x4a051c){
_0x4a051c=new Promise(function(_0xc26027,_0x1347d5){
function _0x10de1a(){
new Date()['getTime']()-_0x221693>=_0x1ccdb8?_0x1347d5(Error(''+_0x1ccdb8+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x441b56(_0x12a6f2,'\x22'+_0x12a6f2['family']+'\x22'),_0x460bb7)['then'](function(_0x4aff86){
0x1<=_0x4aff86['length']?_0xc26027():setTimeout(_0x10de1a,0x19);

},_0x1347d5);

}_0x10de1a();

});
var _0x63d7ac=new Promise(function(_0x6478d8,_0x1233a6){
_0x22db3f=setTimeout(function(){
_0x1233a6(Error(''+_0x1ccdb8+'ms\x20timeout\x20exceeded'));

},_0x1ccdb8);

});
Promise['race']([_0x63d7ac,_0x4a051c])['then'](function(){
clearTimeout(_0x22db3f),_0x43fbef(_0x12a6f2);

},_0x330fce);

}else{
var _0x422d8c=function(){
function _0x2e894a(){
var _0x2c660b;
if(_0x2c660b=-0x1!=_0x1ea2e4&&-0x1!=_0x52f218||-0x1!=_0x1ea2e4&&-0x1!=_0x44fa1b||-0x1!=_0x52f218&&-0x1!=_0x44fa1b)(_0x2c660b=_0x1ea2e4!=_0x52f218&&_0x1ea2e4!=_0x44fa1b&&_0x52f218!=_0x44fa1b)||(null===_0xf63f87&&(_0x2c660b=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0xf63f87=!!_0x2c660b&&(0x218>parseInt(_0x2c660b[0x1],0xa)||0x218===parseInt(_0x2c660b[0x1],0xa)&&0xb>=parseInt(_0x2c660b[0x2],0xa))),_0x2c660b=_0xf63f87&&(_0x1ea2e4==_0x3ecfaf&&_0x52f218==_0x3ecfaf&&_0x44fa1b==_0x3ecfaf||_0x1ea2e4==_0x5db101&&_0x52f218==_0x5db101&&_0x44fa1b==_0x5db101||_0x1ea2e4==_0x39ba5f&&_0x52f218==_0x39ba5f&&_0x44fa1b==_0x39ba5f)),_0x2c660b=!_0x2c660b;
_0x2c660b&&(_0x13aab3['parentNode']&&_0x13aab3['parentNode']['removeChild'](_0x13aab3),clearTimeout(_0x22db3f),_0x43fbef(_0x12a6f2));

}function _0x507030(){
if(new Date()['getTime']()-_0x221693>=_0x1ccdb8)_0x13aab3['parentNode']&&_0x13aab3['parentNode']['removeChild'](_0x13aab3),_0x330fce(Error(''+_0x1ccdb8+'ms\x20timeout\x20exceeded'));
else{
var _0x3a08c6=document['hidden'];
if(!0x0===_0x3a08c6||void 0x0===_0x3a08c6)_0x1ea2e4=_0x45a465['a']['offsetWidth'],_0x52f218=_0x20126d['a']['offsetWidth'],_0x44fa1b=_0x36e2ba['a']['offsetWidth'],_0x2e894a();
_0x22db3f=setTimeout(_0x507030,0x32);

}
}var _0x45a465=new _0x34ff5f(_0x460bb7),_0x20126d=new _0x34ff5f(_0x460bb7),_0x36e2ba=new _0x34ff5f(_0x460bb7),_0x1ea2e4=-0x1,_0x52f218=-0x1,_0x44fa1b=-0x1,_0x3ecfaf=-0x1,_0x5db101=-0x1,_0x39ba5f=-0x1,_0x13aab3=document['createElement']('div');
_0x13aab3['dir']='ltr',_0x65c936(_0x45a465,_0x441b56(_0x12a6f2,'sans-serif')),_0x65c936(_0x20126d,_0x441b56(_0x12a6f2,'serif')),_0x65c936(_0x36e2ba,_0x441b56(_0x12a6f2,'monospace')),_0x13aab3['appendChild'](_0x45a465['a']),_0x13aab3['appendChild'](_0x20126d['a']),_0x13aab3['appendChild'](_0x36e2ba['a']),document['body']['appendChild'](_0x13aab3),_0x3ecfaf=_0x45a465['a']['offsetWidth'],_0x5db101=_0x20126d['a']['offsetWidth'],_0x39ba5f=_0x36e2ba['a']['offsetWidth'],_0x507030(),_0x1569c0(_0x45a465,function(_0x5ec5cb){
_0x1ea2e4=_0x5ec5cb,_0x2e894a();

}),_0x65c936(_0x45a465,_0x441b56(_0x12a6f2,'\x22'+_0x12a6f2['family']+'\x22,sans-serif')),_0x1569c0(_0x20126d,function(_0x56c904){
_0x52f218=_0x56c904,_0x2e894a();

}),_0x65c936(_0x20126d,_0x441b56(_0x12a6f2,'\x22'+_0x12a6f2['family']+'\x22,serif')),_0x1569c0(_0x36e2ba,function(_0x2a4590){
_0x44fa1b=_0x2a4590,_0x2e894a();

}),_0x65c936(_0x36e2ba,_0x441b56(_0x12a6f2,'\x22'+_0x12a6f2['family']+'\x22,monospace'));

};
document['body']?_0x422d8c():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x17a109(){
document['removeEventListener']('DOMContentLoaded',_0x17a109),_0x422d8c();

}):document['attachEvent']('onreadystatechange',function _0xc76567(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0xc76567),_0x422d8c();

});

}
});

},'object'===typeof module?module['exports']=_0x223b26:(window['FontFaceObserver']=_0x223b26,window['FontFaceObserver']['prototype']['load']=_0x223b26['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x223b26=document['createElement']('style'),_0x223b26['type']='text/css',_0x223b26['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x223b26),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.patches.entity-patch','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.math.sat','plugins.costum.timer','plugins.costum.interval','plugins.costum.mouse-screen','plugins.costum.animation','plugins.costum.function','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.mainmenu','game.levels.gameplay','game.levels.opening')['defines'](function(){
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
'name':'MJS-Duckmeister','version':'1.0.0','frameworkVersion':'1.0.18','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['loadAudio'](),this['finalize']();

},'loadAudio':function(){
!this['sessionData']['sound']&&ig['soundHandler']['sfxPlayer']['mute'](),!this['sessionData']['music']&&ig['soundHandler']['bgmPlayer']['mute']();

},'playSfx':function(_0x3d415b){
ig['soundHandler']['sfxPlayer']['play'](_0x3d415b);

},'stopSfx':function(_0x45bd74){
ig['soundHandler']['sfxPlayer']['stop'](_0x45bd74);

},'initData':function(){
return this['sessionData']={
'sound':0x1,'music':0x1,'level':0x1,'score':0x0,'best':0x0,'tutorial':!![]
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x3d5f10=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x3d5f10,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x3d5f10);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x72ce66){
console['log'](_0x72ce66);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelMainmenu,LevelGameplay]):this['director']=new ig['Director'](this,[LevelOpening,LevelMainmenu,LevelGameplay]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x5d24f3){
console['log'](_0x5d24f3),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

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

},'showOverlay':function(_0x11ebb1){
for(i=0x0;
i<_0x11ebb1['length'];
i++){
if($('#'+_0x11ebb1[i]))$('#'+_0x11ebb1[i])['show']();
if(document['getElementById'](_0x11ebb1[i]))document['getElementById'](_0x11ebb1[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x2df257){
for(i=0x0;
i<_0x2df257['length'];
i++){
if($('#'+_0x2df257[i]))$('#'+_0x2df257[i])['hide']();
if(document['getElementById'](_0x2df257[i]))document['getElementById'](_0x2df257[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x4b865a=0x0;
_0x4b865a<this['entities']['length'];
_0x4b865a++){
this['entities'][_0x4b865a]['ignorePause']&&this['entities'][_0x4b865a]['update']();

}
},'checkWhilePaused':function(){
var _0x50840f={

};
for(var _0x3a0e02=0x0;
_0x3a0e02<this['entities']['length'];
_0x3a0e02++){
var _0x13fabd=this['entities'][_0x3a0e02];
if(_0x13fabd['ignorePause']){
if(_0x13fabd['type']==ig['Entity']['TYPE']['NONE']&&_0x13fabd['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x13fabd['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x477498={

},_0x8f1c69=Math['floor'](_0x13fabd['pos']['x']/this['cellSize']),_0x109ec6=Math['floor'](_0x13fabd['pos']['y']/this['cellSize']),_0xa5d796=Math['floor']((_0x13fabd['pos']['x']+_0x13fabd['size']['x'])/this['cellSize'])+0x1,_0x4b228b=Math['floor']((_0x13fabd['pos']['y']+_0x13fabd['size']['y'])/this['cellSize'])+0x1;
for(var _0x5d8dac=_0x8f1c69;
_0x5d8dac<_0xa5d796;
_0x5d8dac++){
for(var _0x31d664=_0x109ec6;
_0x31d664<_0x4b228b;
_0x31d664++){
if(!_0x50840f[_0x5d8dac])_0x50840f[_0x5d8dac]={

},_0x50840f[_0x5d8dac][_0x31d664]=[_0x13fabd];
else{
if(!_0x50840f[_0x5d8dac][_0x31d664])_0x50840f[_0x5d8dac][_0x31d664]=[_0x13fabd];
else{
var _0x234bda=_0x50840f[_0x5d8dac][_0x31d664];
for(var _0x5498d9=0x0;
_0x5498d9<_0x234bda['length'];
_0x5498d9++){
_0x13fabd['touches'](_0x234bda[_0x5498d9])&&!_0x477498[_0x234bda[_0x5498d9]['id']]&&(_0x477498[_0x234bda[_0x5498d9]['id']]=!![],ig['Entity']['checkPair'](_0x13fabd,_0x234bda[_0x5498d9]));

}_0x234bda['push'](_0x13fabd);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['$__']+_['___']+'=\x5c'+_['$__']+_['___']+'\x5c\x22#'+_['___']+_['___']+_['___']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['$__']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22'+_['$$__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'/'+_['_$_']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x24a7e0,_0x567e4f,_0x20af4a){
var _0xdd2461=_0x24a7e0['canvas'];
_0x24a7e0['clearRect'](0x0,0x0,_0x567e4f,_0x20af4a),_0xdd2461['style']['display']='none',_0xdd2461['offsetHeight'],_0xdd2461['style']['display']='inherit';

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
},'debugCL':function(_0x3511b6){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x3511b6)):(this['debug']['length']<0x32?this['debug']['push'](_0x3511b6):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x3511b6)),this['debugLine']++),console['log'](_0x3511b6);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'drawVersion':function(){
if(typeof _SETTINGS['Versioning']!=='undefined'&&_SETTINGS['Versioning']!==null){
if(_SETTINGS['Versioning']['DrawVersion']){
var _0xc4a025=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0xc4a025['save'](),_0xc4a025['textBaseline']='bottom',_0xc4a025['textAlign']='left',_0xc4a025['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0xc4a025['fillStyle']=fillStyle||'#ffffff',_0xc4a025['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0xc4a025['restore']();

}
}
}
}),ig['sat']=new ig['SAT'](),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x5dcf4f=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x5dcf4f,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x5dcf4f,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
