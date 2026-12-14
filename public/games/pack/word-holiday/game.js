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
'Level':'LEVEL','Setting':'SETTING','Pause':'PAUSED','LevelSelect':'LEVEL\x20SELECT','Score':'SCORE','Bonus':'BONUS','Best':'BEST','Total':'TOTAL'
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
var _0x21aaf5=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x4de2eb=_0x21aaf5['MobileAdInGamePreroll'],_0x5161c2=_0x4de2eb+_0x21aaf5['MobileAdInGamePreroll2'],_0x21aaf5=_0x5161c2+_0x21aaf5['MobileAdInGamePreroll3'],_0x4a0214=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4a0214),_0x4a0214<=_0x4de2eb?this['selectedOverlayName']='MobileAdInGamePreroll':_0x4a0214<=_0x5161c2?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x4a0214<=_0x21aaf5&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x245b1f){
var _0x3904a7=_0x245b1f,_0x4047cc=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x3904a7+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x3904a7--,0x0>_0x3904a7&&(clearInterval(_0x4047cc),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x59bd03=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x256811=_0x59bd03['MobileAdInGameHeader'],_0x58d1ae=_0x256811+_0x59bd03['MobileAdInGameHeader2'],_0x59bd03=_0x58d1ae+_0x59bd03['MobileAdInGameHeader3'],_0x3c1b66=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x3c1b66),_0x3c1b66<=_0x256811?this['selectedOverlayName']='MobileAdInGameHeader':_0x3c1b66<=_0x58d1ae?this['selectedOverlayName']='MobileAdInGameHeader2':_0x3c1b66<=_0x59bd03&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x55dddd){
var _0x5e83d0=setInterval(function(){
_0x55dddd--,0x0>_0x55dddd&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x5e83d0));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x353727=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x108ac4=_0x353727['MobileAdInGameFooter'],_0x42767d=_0x108ac4+_0x353727['MobileAdInGameFooter2'],_0x353727=_0x42767d+_0x353727['MobileAdInGameFooter3'],_0x2523e4=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2523e4),_0x2523e4<=_0x108ac4?this['selectedOverlayName']='MobileAdInGameFooter':_0x2523e4<=_0x42767d?this['selectedOverlayName']='MobileAdInGameFooter2':_0x2523e4<=_0x353727&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x4f02a4){
var _0x2255ad=setInterval(function(){
_0x4f02a4--,0x0>_0x4f02a4&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x2255ad));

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
var _0xefd6f0=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x252735=_0xefd6f0['MobileAdInGameEnd'],_0x5340d6=_0x252735+_0xefd6f0['MobileAdInGameEnd2'],_0xefd6f0=_0x5340d6+_0xefd6f0['MobileAdInGameEnd3'],_0x343679=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x343679),_0x343679<=_0x252735?this['selectedOverlayName']='MobileAdInGameEnd':_0x343679<=_0x5340d6?this['selectedOverlayName']='MobileAdInGameEnd2':_0x343679<=_0xefd6f0&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x25738d){
var _0xac2e67=_0x25738d,_0x563fae=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0xac2e67+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0xac2e67--,0x0>_0xac2e67&&(clearInterval(_0x563fae),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x29c7ef,_0x2baec2){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x29c7ef['document']?_0x2baec2(_0x29c7ef,!0x0):function(_0x1d321a){
if(!_0x1d321a['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x2baec2(_0x1d321a);

}:_0x2baec2(_0x29c7ef);

}('undefined'!=typeof window?window:this,function(_0x57e7ef,_0x1a03d9){
function _0x43889(_0x56f34a,_0xa0243){
_0xa0243=_0xa0243||_0x184a9c;
var _0x4ee389=_0xa0243['createElement']('script');
_0x4ee389['text']=_0x56f34a,_0xa0243['head']['appendChild'](_0x4ee389)['parentNode']['removeChild'](_0x4ee389);

}function _0x1502e1(_0x261800){
var _0x306138=!!_0x261800&&'length'in _0x261800&&_0x261800['length'],_0x178616=_0x278dde['type'](_0x261800);
return'function'!==_0x178616&&!_0x278dde['isWindow'](_0x261800)&&('array'===_0x178616||0x0===_0x306138||'number'==typeof _0x306138&&0x0<_0x306138&&_0x306138-0x1 in _0x261800);

}function _0x547f5e(_0xf29a3a,_0x4c657d){
return _0xf29a3a['nodeName']&&_0xf29a3a['nodeName']['toLowerCase']()===_0x4c657d['toLowerCase']();

}function _0x34e62a(_0x1e3cf4,_0x293229,_0x399266){
return _0x278dde['isFunction'](_0x293229)?_0x278dde['grep'](_0x1e3cf4,function(_0x44aacc,_0x4c9e92){
return!!_0x293229['call'](_0x44aacc,_0x4c9e92,_0x44aacc)!==_0x399266;

}):_0x293229['nodeType']?_0x278dde['grep'](_0x1e3cf4,function(_0x15548){
return _0x15548===_0x293229!==_0x399266;

}):'string'!=typeof _0x293229?_0x278dde['grep'](_0x1e3cf4,function(_0x46978c){
return-0x1<_0x435dc8['call'](_0x293229,_0x46978c)!==_0x399266;

}):_0x2a0761['test'](_0x293229)?_0x278dde['filter'](_0x293229,_0x1e3cf4,_0x399266):(_0x293229=_0x278dde['filter'](_0x293229,_0x1e3cf4),_0x278dde['grep'](_0x1e3cf4,function(_0x4e63bb){
return-0x1<_0x435dc8['call'](_0x293229,_0x4e63bb)!==_0x399266&&0x1===_0x4e63bb['nodeType'];

}));

}function _0x1799f0(_0x2e6bb4,_0x71e12d){
for(;
(_0x2e6bb4=_0x2e6bb4[_0x71e12d])&&0x1!==_0x2e6bb4['nodeType'];
);
return _0x2e6bb4;

}function _0x1d213c(_0x88a6b5){
return _0x88a6b5;

}function _0xa5b48b(_0x283046){
throw _0x283046;

}function _0x216bb3(_0x15f4a3,_0x4099f6,_0x2088de,_0xd4fb1){
var _0x172cde;
try{
_0x15f4a3&&_0x278dde['isFunction'](_0x172cde=_0x15f4a3['promise'])?_0x172cde['call'](_0x15f4a3)['done'](_0x4099f6)['fail'](_0x2088de):_0x15f4a3&&_0x278dde['isFunction'](_0x172cde=_0x15f4a3['then'])?_0x172cde['call'](_0x15f4a3,_0x4099f6,_0x2088de):_0x4099f6['apply'](void 0x0,[_0x15f4a3]['slice'](_0xd4fb1));

}catch(_0x43f059){
_0x2088de['apply'](void 0x0,[_0x43f059]);

}
}function _0x3c5333(){
_0x184a9c['removeEventListener']('DOMContentLoaded',_0x3c5333),_0x57e7ef['removeEventListener']('load',_0x3c5333),_0x278dde['ready']();

}function _0x38387c(){
this['expando']=_0x278dde['expando']+_0x38387c['uid']++;

}function _0x19f4f6(_0x5564b8,_0x5778a5,_0x3a62ee){
var _0x5a1473;
if(void 0x0===_0x3a62ee&&0x1===_0x5564b8['nodeType']){
if(_0x5a1473='data-'+_0x5778a5['replace'](_0x4701bb,'-$&')['toLowerCase'](),_0x3a62ee=_0x5564b8['getAttribute'](_0x5a1473),'string'==typeof _0x3a62ee){
try{
_0x3a62ee='true'===_0x3a62ee||'false'!==_0x3a62ee&&('null'===_0x3a62ee?null:_0x3a62ee===+_0x3a62ee+''?+_0x3a62ee:_0x1fc014['test'](_0x3a62ee)?JSON['parse'](_0x3a62ee):_0x3a62ee);

}catch(_0x5ab565){

}_0x11d00b['set'](_0x5564b8,_0x5778a5,_0x3a62ee);

}else _0x3a62ee=void 0x0;

}return _0x3a62ee;

}function _0x5911ec(_0x419e66,_0x3d65f3,_0x2847d4,_0x6d30ff){
var _0x2d0d5a,_0x297b5d=0x1,_0xff8658=0x14,_0x49dc1f=_0x6d30ff?function(){
return _0x6d30ff['cur']();

}:function(){
return _0x278dde['css'](_0x419e66,_0x3d65f3,'');

},_0x346d0a=_0x49dc1f(),_0x2f02a1=_0x2847d4&&_0x2847d4[0x3]||(_0x278dde['cssNumber'][_0x3d65f3]?'':'px'),_0x7edacf=(_0x278dde['cssNumber'][_0x3d65f3]||'px'!==_0x2f02a1&&+_0x346d0a)&&_0x42452b['exec'](_0x278dde['css'](_0x419e66,_0x3d65f3));
if(_0x7edacf&&_0x7edacf[0x3]!==_0x2f02a1){
_0x2f02a1=_0x2f02a1||_0x7edacf[0x3],_0x2847d4=_0x2847d4||[],_0x7edacf=+_0x346d0a||0x1;
do _0x297b5d=_0x297b5d||'.5',_0x7edacf/=_0x297b5d,_0x278dde['style'](_0x419e66,_0x3d65f3,_0x7edacf+_0x2f02a1);
while(_0x297b5d!==(_0x297b5d=_0x49dc1f()/_0x346d0a)&&0x1!==_0x297b5d&&--_0xff8658);

}return _0x2847d4&&(_0x7edacf=+_0x7edacf||+_0x346d0a||0x0,_0x2d0d5a=_0x2847d4[0x1]?_0x7edacf+(_0x2847d4[0x1]+0x1)*_0x2847d4[0x2]:+_0x2847d4[0x2],_0x6d30ff&&(_0x6d30ff['unit']=_0x2f02a1,_0x6d30ff['start']=_0x7edacf,_0x6d30ff['end']=_0x2d0d5a)),_0x2d0d5a;

}function _0x174796(_0x59442d,_0x119ade){
for(var _0x351066,_0x13edf1,_0x46925e=[],_0x2b1bfc=0x0,_0x2dff49=_0x59442d['length'];
_0x2b1bfc<_0x2dff49;
_0x2b1bfc++)if(_0x13edf1=_0x59442d[_0x2b1bfc],_0x13edf1['style']){
if(_0x351066=_0x13edf1['style']['display'],_0x119ade){
if('none'===_0x351066&&(_0x46925e[_0x2b1bfc]=_0x47622b['get'](_0x13edf1,'display')||null,_0x46925e[_0x2b1bfc]||(_0x13edf1['style']['display']='')),''===_0x13edf1['style']['display']&&_0x111b97(_0x13edf1)){
_0x351066=_0x46925e;
var _0xa74b2e=_0x2b1bfc,_0x4fd39e,_0x241390=void 0x0;
_0x4fd39e=_0x13edf1['ownerDocument'];
var _0x209002=_0x13edf1['nodeName'];
_0x4fd39e=(_0x13edf1=_0x5edf55[_0x209002])?_0x13edf1:(_0x241390=_0x4fd39e['body']['appendChild'](_0x4fd39e['createElement'](_0x209002)),_0x13edf1=_0x278dde['css'](_0x241390,'display'),_0x241390['parentNode']['removeChild'](_0x241390),'none'===_0x13edf1&&(_0x13edf1='block'),_0x5edf55[_0x209002]=_0x13edf1,_0x13edf1),_0x351066[_0xa74b2e]=_0x4fd39e;

}
}else'none'!==_0x351066&&(_0x46925e[_0x2b1bfc]='none',_0x47622b['set'](_0x13edf1,'display',_0x351066));

}for(_0x2b1bfc=0x0;
_0x2b1bfc<_0x2dff49;
_0x2b1bfc++)null!=_0x46925e[_0x2b1bfc]&&(_0x59442d[_0x2b1bfc]['style']['display']=_0x46925e[_0x2b1bfc]);
return _0x59442d;

}function _0xac07da(_0x280187,_0x476dbb){
var _0x454089;
return _0x454089='undefined'!=typeof _0x280187['getElementsByTagName']?_0x280187['getElementsByTagName'](_0x476dbb||'*'):'undefined'!=typeof _0x280187['querySelectorAll']?_0x280187['querySelectorAll'](_0x476dbb||'*'):[],void 0x0===_0x476dbb||_0x476dbb&&_0x547f5e(_0x280187,_0x476dbb)?_0x278dde['merge']([_0x280187],_0x454089):_0x454089;

}function _0x31c24b(_0x35c4b2,_0x314d7c){
for(var _0x36b2e2=0x0,_0x5d731f=_0x35c4b2['length'];
_0x36b2e2<_0x5d731f;
_0x36b2e2++)_0x47622b['set'](_0x35c4b2[_0x36b2e2],'globalEval',!_0x314d7c||_0x47622b['get'](_0x314d7c[_0x36b2e2],'globalEval'));

}function _0x42ff9c(_0x4ccbda,_0x8c2286,_0x1d6897,_0x304f0c,_0x2dd2b1){
for(var _0x32e303,_0x1ca5ab,_0x5e579e,_0x34d57b,_0x472200=_0x8c2286['createDocumentFragment'](),_0xaef650=[],_0x1d829b=0x0,_0x559ccb=_0x4ccbda['length'];
_0x1d829b<_0x559ccb;
_0x1d829b++)if(_0x32e303=_0x4ccbda[_0x1d829b],_0x32e303||0x0===_0x32e303){
if('object'===_0x278dde['type'](_0x32e303))_0x278dde['merge'](_0xaef650,_0x32e303['nodeType']?[_0x32e303]:_0x32e303);
else{
if(_0x5912b1['test'](_0x32e303)){
_0x1ca5ab=_0x1ca5ab||_0x472200['appendChild'](_0x8c2286['createElement']('div')),_0x5e579e=(_0x10b8d8['exec'](_0x32e303)||['',''])[0x1]['toLowerCase'](),_0x5e579e=_0x465905[_0x5e579e]||_0x465905['_default'],_0x1ca5ab['innerHTML']=_0x5e579e[0x1]+_0x278dde['htmlPrefilter'](_0x32e303)+_0x5e579e[0x2];
for(_0x5e579e=_0x5e579e[0x0];
_0x5e579e--;
)_0x1ca5ab=_0x1ca5ab['lastChild'];
_0x278dde['merge'](_0xaef650,_0x1ca5ab['childNodes']),_0x1ca5ab=_0x472200['firstChild'],_0x1ca5ab['textContent']='';

}else _0xaef650['push'](_0x8c2286['createTextNode'](_0x32e303));

}
}_0x472200['textContent']='';
for(_0x1d829b=0x0;
_0x32e303=_0xaef650[_0x1d829b++];
)if(_0x304f0c&&-0x1<_0x278dde['inArray'](_0x32e303,_0x304f0c))_0x2dd2b1&&_0x2dd2b1['push'](_0x32e303);
else{
if(_0x34d57b=_0x278dde['contains'](_0x32e303['ownerDocument'],_0x32e303),_0x1ca5ab=_0xac07da(_0x472200['appendChild'](_0x32e303),'script'),_0x34d57b&&_0x31c24b(_0x1ca5ab),_0x1d6897){
for(_0x5e579e=0x0;
_0x32e303=_0x1ca5ab[_0x5e579e++];
)_0x1afb65['test'](_0x32e303['type']||'')&&_0x1d6897['push'](_0x32e303);

}
}return _0x472200;

}function _0x516dd6(){
return!0x0;

}function _0x319521(){
return!0x1;

}function _0x1d57e1(){
try{
return _0x184a9c['activeElement'];

}catch(_0x3e05aa){

}
}function _0x5b654b(_0x393009,_0x2bfa8e,_0x234ac6,_0x55301a,_0xc8bde6,_0x2779cd){
var _0x4158e3,_0x2dea0d;
if('object'==typeof _0x2bfa8e){
'string'!=typeof _0x234ac6&&(_0x55301a=_0x55301a||_0x234ac6,_0x234ac6=void 0x0);
for(_0x2dea0d in _0x2bfa8e)_0x5b654b(_0x393009,_0x2dea0d,_0x234ac6,_0x55301a,_0x2bfa8e[_0x2dea0d],_0x2779cd);
return _0x393009;

}if(null==_0x55301a&&null==_0xc8bde6?(_0xc8bde6=_0x234ac6,_0x55301a=_0x234ac6=void 0x0):null==_0xc8bde6&&('string'==typeof _0x234ac6?(_0xc8bde6=_0x55301a,_0x55301a=void 0x0):(_0xc8bde6=_0x55301a,_0x55301a=_0x234ac6,_0x234ac6=void 0x0)),!0x1===_0xc8bde6)_0xc8bde6=_0x319521;
else{
if(!_0xc8bde6)return _0x393009;

}return 0x1===_0x2779cd&&(_0x4158e3=_0xc8bde6,_0xc8bde6=function(_0x1d411e){
return _0x278dde()['off'](_0x1d411e),_0x4158e3['apply'](this,arguments);

},_0xc8bde6['guid']=_0x4158e3['guid']||(_0x4158e3['guid']=_0x278dde['guid']++)),_0x393009['each'](function(){
_0x278dde['event']['add'](this,_0x2bfa8e,_0xc8bde6,_0x55301a,_0x234ac6);

});

}function _0xd724a7(_0x540042,_0x1c6f76){
return _0x547f5e(_0x540042,'table')&&_0x547f5e(0xb!==_0x1c6f76['nodeType']?_0x1c6f76:_0x1c6f76['firstChild'],'tr')?_0x278dde('>tbody',_0x540042)[0x0]||_0x540042:_0x540042;

}function _0x37bed8(_0x5b822b){
return _0x5b822b['type']=(null!==_0x5b822b['getAttribute']('type'))+'/'+_0x5b822b['type'],_0x5b822b;

}function _0x49981f(_0x6a70e9){
var _0x412b44=_0x248979['exec'](_0x6a70e9['type']);
return _0x412b44?_0x6a70e9['type']=_0x412b44[0x1]:_0x6a70e9['removeAttribute']('type'),_0x6a70e9;

}function _0x389858(_0x49a335,_0x25eaf3){
var _0x5f4091,_0x553e98,_0x3d2ea6,_0x431faf,_0x16ccfb,_0x14a813;
if(0x1===_0x25eaf3['nodeType']){
if(_0x47622b['hasData'](_0x49a335)&&(_0x5f4091=_0x47622b['access'](_0x49a335),_0x553e98=_0x47622b['set'](_0x25eaf3,_0x5f4091),_0x14a813=_0x5f4091['events']))for(_0x3d2ea6 in(delete _0x553e98['handle'],_0x553e98['events']={

},_0x14a813)){
_0x5f4091=0x0;
for(_0x553e98=_0x14a813[_0x3d2ea6]['length'];
_0x5f4091<_0x553e98;
_0x5f4091++)_0x278dde['event']['add'](_0x25eaf3,_0x3d2ea6,_0x14a813[_0x3d2ea6][_0x5f4091]);

}_0x11d00b['hasData'](_0x49a335)&&(_0x431faf=_0x11d00b['access'](_0x49a335),_0x16ccfb=_0x278dde['extend']({

},_0x431faf),_0x11d00b['set'](_0x25eaf3,_0x16ccfb));

}
}function _0x4ec866(_0x5d9a05,_0x39fbd0,_0x3a43b7,_0x778e3a){
_0x39fbd0=_0x582e2d['apply']([],_0x39fbd0);
var _0x392082,_0x1a67df,_0x2dab6f,_0x37189b,_0x373c89=0x0,_0x4785fa=_0x5d9a05['length'],_0x6dfdda=_0x4785fa-0x1,_0x5b0533=_0x39fbd0[0x0],_0x17b4d3=_0x278dde['isFunction'](_0x5b0533);
if(_0x17b4d3||0x1<_0x4785fa&&'string'==typeof _0x5b0533&&!_0x2374ae['checkClone']&&_0x491958['test'](_0x5b0533))return _0x5d9a05['each'](function(_0x38fcba){
var _0x4c90aa=_0x5d9a05['eq'](_0x38fcba);
_0x17b4d3&&(_0x39fbd0[0x0]=_0x5b0533['call'](this,_0x38fcba,_0x4c90aa['html']())),_0x4ec866(_0x4c90aa,_0x39fbd0,_0x3a43b7,_0x778e3a);

});
if(_0x4785fa&&(_0x392082=_0x42ff9c(_0x39fbd0,_0x5d9a05[0x0]['ownerDocument'],!0x1,_0x5d9a05,_0x778e3a),_0x1a67df=_0x392082['firstChild'],0x1===_0x392082['childNodes']['length']&&(_0x392082=_0x1a67df),_0x1a67df||_0x778e3a)){
_0x1a67df=_0x278dde['map'](_0xac07da(_0x392082,'script'),_0x37bed8);
for(_0x2dab6f=_0x1a67df['length'];
_0x373c89<_0x4785fa;
_0x373c89++)_0x37189b=_0x392082,_0x373c89!==_0x6dfdda&&(_0x37189b=_0x278dde['clone'](_0x37189b,!0x0,!0x0),_0x2dab6f&&_0x278dde['merge'](_0x1a67df,_0xac07da(_0x37189b,'script'))),_0x3a43b7['call'](_0x5d9a05[_0x373c89],_0x37189b,_0x373c89);
if(_0x2dab6f){
_0x392082=_0x1a67df[_0x1a67df['length']-0x1]['ownerDocument'],_0x278dde['map'](_0x1a67df,_0x49981f);
for(_0x373c89=0x0;
_0x373c89<_0x2dab6f;
_0x373c89++)_0x37189b=_0x1a67df[_0x373c89],_0x1afb65['test'](_0x37189b['type']||'')&&!_0x47622b['access'](_0x37189b,'globalEval')&&_0x278dde['contains'](_0x392082,_0x37189b)&&(_0x37189b['src']?_0x278dde['_evalUrl']&&_0x278dde['_evalUrl'](_0x37189b['src']):_0x43889(_0x37189b['textContent']['replace'](_0x54a4c8,''),_0x392082));

}
}return _0x5d9a05;

}function _0x24881a(_0x13ac1c,_0x244aa1,_0x10cb02){
for(var _0x1e1740=_0x244aa1?_0x278dde['filter'](_0x244aa1,_0x13ac1c):_0x13ac1c,_0x1326f5=0x0;
null!=(_0x244aa1=_0x1e1740[_0x1326f5]);
_0x1326f5++)_0x10cb02||0x1!==_0x244aa1['nodeType']||_0x278dde['cleanData'](_0xac07da(_0x244aa1)),_0x244aa1['parentNode']&&(_0x10cb02&&_0x278dde['contains'](_0x244aa1['ownerDocument'],_0x244aa1)&&_0x31c24b(_0xac07da(_0x244aa1,'script')),_0x244aa1['parentNode']['removeChild'](_0x244aa1));
return _0x13ac1c;

}function _0x3ac804(_0x5e593a,_0x153e71,_0x53b8c3){
var _0x5d37f7,_0x3d6305,_0x24a80f,_0x1affbe,_0x1c1ea2=_0x5e593a['style'];
return _0x53b8c3=_0x53b8c3||_0x58f225(_0x5e593a),_0x53b8c3&&(_0x1affbe=_0x53b8c3['getPropertyValue'](_0x153e71)||_0x53b8c3[_0x153e71],''!==_0x1affbe||_0x278dde['contains'](_0x5e593a['ownerDocument'],_0x5e593a)||(_0x1affbe=_0x278dde['style'](_0x5e593a,_0x153e71)),!_0x2374ae['pixelMarginRight']()&&_0x4f29fb['test'](_0x1affbe)&&_0x1e11ae['test'](_0x153e71)&&(_0x5d37f7=_0x1c1ea2['width'],_0x3d6305=_0x1c1ea2['minWidth'],_0x24a80f=_0x1c1ea2['maxWidth'],_0x1c1ea2['minWidth']=_0x1c1ea2['maxWidth']=_0x1c1ea2['width']=_0x1affbe,_0x1affbe=_0x53b8c3['width'],_0x1c1ea2['width']=_0x5d37f7,_0x1c1ea2['minWidth']=_0x3d6305,_0x1c1ea2['maxWidth']=_0x24a80f)),void 0x0!==_0x1affbe?_0x1affbe+'':_0x1affbe;

}function _0x218884(_0x2e4cc7,_0x17e5f3){
return{
'get':function(){
return _0x2e4cc7()?void delete this['get']:(this['get']=_0x17e5f3)['apply'](this,arguments);

}
};

}function _0x5358d1(_0x10d9b6){
var _0x1f6d15=_0x278dde['cssProps'][_0x10d9b6];
if(!_0x1f6d15){
var _0x1f6d15=_0x278dde['cssProps'],_0x5463b8;
_0x284628:if(_0x5463b8=_0x10d9b6,!(_0x5463b8 in _0x5d06ab)){
for(var _0x331527=_0x5463b8[0x0]['toUpperCase']()+_0x5463b8['slice'](0x1),_0x38e30d=_0x4148e9['length'];
_0x38e30d--;
)if(_0x5463b8=_0x4148e9[_0x38e30d]+_0x331527,_0x5463b8 in _0x5d06ab)break _0x284628;
_0x5463b8=void 0x0;

}_0x1f6d15=_0x1f6d15[_0x10d9b6]=_0x5463b8||_0x10d9b6;

}return _0x1f6d15;

}function _0x41a833(_0x25a28b,_0x278096,_0xf001b1){
return(_0x25a28b=_0x42452b['exec'](_0x278096))?Math['max'](0x0,_0x25a28b[0x2]-(_0xf001b1||0x0))+(_0x25a28b[0x3]||'px'):_0x278096;

}function _0x57c02d(_0x4e28cd,_0x7ef736,_0x546013,_0x1a2683,_0x192eb2){
var _0x17cf6a=0x0;
for(_0x7ef736=_0x546013===(_0x1a2683?'border':'content')?0x4:'width'===_0x7ef736?0x1:0x0;
0x4>_0x7ef736;
_0x7ef736+=0x2)'margin'===_0x546013&&(_0x17cf6a+=_0x278dde['css'](_0x4e28cd,_0x546013+_0x76a5c6[_0x7ef736],!0x0,_0x192eb2)),_0x1a2683?('content'===_0x546013&&(_0x17cf6a-=_0x278dde['css'](_0x4e28cd,'padding'+_0x76a5c6[_0x7ef736],!0x0,_0x192eb2)),'margin'!==_0x546013&&(_0x17cf6a-=_0x278dde['css'](_0x4e28cd,'border'+_0x76a5c6[_0x7ef736]+'Width',!0x0,_0x192eb2))):(_0x17cf6a+=_0x278dde['css'](_0x4e28cd,'padding'+_0x76a5c6[_0x7ef736],!0x0,_0x192eb2),'padding'!==_0x546013&&(_0x17cf6a+=_0x278dde['css'](_0x4e28cd,'border'+_0x76a5c6[_0x7ef736]+'Width',!0x0,_0x192eb2)));
return _0x17cf6a;

}function _0x481cc5(_0x175681,_0x560d71,_0x45dcbd){
var _0x16ea44,_0x1b3cfa=_0x58f225(_0x175681),_0x4bdd77=_0x3ac804(_0x175681,_0x560d71,_0x1b3cfa),_0x184d50='border-box'===_0x278dde['css'](_0x175681,'boxSizing',!0x1,_0x1b3cfa);
return _0x4f29fb['test'](_0x4bdd77)?_0x4bdd77:(_0x16ea44=_0x184d50&&(_0x2374ae['boxSizingReliable']()||_0x4bdd77===_0x175681['style'][_0x560d71]),'auto'===_0x4bdd77&&(_0x4bdd77=_0x175681['offset'+_0x560d71[0x0]['toUpperCase']()+_0x560d71['slice'](0x1)]),_0x4bdd77=parseFloat(_0x4bdd77)||0x0,_0x4bdd77+_0x57c02d(_0x175681,_0x560d71,_0x45dcbd||(_0x184d50?'border':'content'),_0x16ea44,_0x1b3cfa)+'px');

}function _0xf1c49e(_0x5b9e3a,_0x1c55ca,_0x20f084,_0x22a3cb,_0x15e2ce){
return new _0xf1c49e['prototype']['init'](_0x5b9e3a,_0x1c55ca,_0x20f084,_0x22a3cb,_0x15e2ce);

}function _0x5050be(){
_0x263770&&(!0x1===_0x184a9c['hidden']&&_0x57e7ef['requestAnimationFrame']?_0x57e7ef['requestAnimationFrame'](_0x5050be):_0x57e7ef['setTimeout'](_0x5050be,_0x278dde['fx']['interval']),_0x278dde['fx']['tick']());

}function _0x3b7577(){
return _0x57e7ef['setTimeout'](function(){
_0x150caa=void 0x0;

}),_0x150caa=_0x278dde['now']();

}function _0x281da3(_0x4ffa20,_0x5f5610){
var _0x18890e,_0xac7823=0x0,_0x10472b={
'height':_0x4ffa20
};
for(_0x5f5610=_0x5f5610?0x1:0x0;
0x4>_0xac7823;
_0xac7823+=0x2-_0x5f5610)_0x18890e=_0x76a5c6[_0xac7823],_0x10472b['margin'+_0x18890e]=_0x10472b['padding'+_0x18890e]=_0x4ffa20;
return _0x5f5610&&(_0x10472b['opacity']=_0x10472b['width']=_0x4ffa20),_0x10472b;

}function _0x433dd4(_0x29a05f,_0x5c274f,_0x1b0bec){
for(var _0x3ee9e6,_0x15cbcf=(_0x592cba['tweeners'][_0x5c274f]||[])['concat'](_0x592cba['tweeners']['*']),_0x1adeec=0x0,_0x3d7725=_0x15cbcf['length'];
_0x1adeec<_0x3d7725;
_0x1adeec++)if(_0x3ee9e6=_0x15cbcf[_0x1adeec]['call'](_0x1b0bec,_0x5c274f,_0x29a05f))return _0x3ee9e6;

}function _0x592cba(_0x3ec060,_0x3ed711,_0x309a7c){
var _0x3b24b0,_0x1d0417,_0x239fa3=0x0,_0x538880=_0x592cba['prefilters']['length'],_0x1017d6=_0x278dde['Deferred']()['always'](function(){
delete _0x5693fe['elem'];

}),_0x5693fe=function(){
if(_0x1d0417)return!0x1;
for(var _0x14520c=_0x150caa||_0x3b7577(),_0x14520c=Math['max'](0x0,_0xec583f['startTime']+_0xec583f['duration']-_0x14520c),_0x4331bd=0x1-(_0x14520c/_0xec583f['duration']||0x0),_0x16cee3=0x0,_0xe0759e=_0xec583f['tweens']['length'];
_0x16cee3<_0xe0759e;
_0x16cee3++)_0xec583f['tweens'][_0x16cee3]['run'](_0x4331bd);
return _0x1017d6['notifyWith'](_0x3ec060,[_0xec583f,_0x4331bd,_0x14520c]),0x1>_0x4331bd&&_0xe0759e?_0x14520c:(_0xe0759e||_0x1017d6['notifyWith'](_0x3ec060,[_0xec583f,0x1,0x0]),_0x1017d6['resolveWith'](_0x3ec060,[_0xec583f]),!0x1);

},_0xec583f=_0x1017d6['promise']({
'elem':_0x3ec060,'props':_0x278dde['extend']({

},_0x3ed711),'opts':_0x278dde['extend'](!0x0,{
'specialEasing':{

},'easing':_0x278dde['easing']['_default']
},_0x309a7c),'originalProperties':_0x3ed711,'originalOptions':_0x309a7c,'startTime':_0x150caa||_0x3b7577(),'duration':_0x309a7c['duration'],'tweens':[],'createTween':function(_0x5df080,_0x16d388){
var _0x275c93=_0x278dde['Tween'](_0x3ec060,_0xec583f['opts'],_0x5df080,_0x16d388,_0xec583f['opts']['specialEasing'][_0x5df080]||_0xec583f['opts']['easing']);
return _0xec583f['tweens']['push'](_0x275c93),_0x275c93;

},'stop':function(_0x2b9713){
var _0x2dc03d=0x0,_0x13e5d2=_0x2b9713?_0xec583f['tweens']['length']:0x0;
if(_0x1d0417)return this;
for(_0x1d0417=!0x0;
_0x2dc03d<_0x13e5d2;
_0x2dc03d++)_0xec583f['tweens'][_0x2dc03d]['run'](0x1);
return _0x2b9713?(_0x1017d6['notifyWith'](_0x3ec060,[_0xec583f,0x1,0x0]),_0x1017d6['resolveWith'](_0x3ec060,[_0xec583f,_0x2b9713])):_0x1017d6['rejectWith'](_0x3ec060,[_0xec583f,_0x2b9713]),this;

}
});
_0x3ed711=_0xec583f['props'],_0x309a7c=_0xec583f['opts']['specialEasing'];
var _0x441b31,_0x48a73c,_0x26fabe,_0x5adf64;
for(_0x3b24b0 in _0x3ed711)if(_0x441b31=_0x278dde['camelCase'](_0x3b24b0),_0x48a73c=_0x309a7c[_0x441b31],_0x26fabe=_0x3ed711[_0x3b24b0],Array['isArray'](_0x26fabe)&&(_0x48a73c=_0x26fabe[0x1],_0x26fabe=_0x3ed711[_0x3b24b0]=_0x26fabe[0x0]),_0x3b24b0!==_0x441b31&&(_0x3ed711[_0x441b31]=_0x26fabe,delete _0x3ed711[_0x3b24b0]),_0x5adf64=_0x278dde['cssHooks'][_0x441b31],_0x5adf64&&'expand'in _0x5adf64){
for(_0x3b24b0 in(_0x26fabe=_0x5adf64['expand'](_0x26fabe),delete _0x3ed711[_0x441b31],_0x26fabe))_0x3b24b0 in _0x3ed711||(_0x3ed711[_0x3b24b0]=_0x26fabe[_0x3b24b0],_0x309a7c[_0x3b24b0]=_0x48a73c);

}else _0x309a7c[_0x441b31]=_0x48a73c;
for(;
_0x239fa3<_0x538880;
_0x239fa3++)if(_0x3b24b0=_0x592cba['prefilters'][_0x239fa3]['call'](_0xec583f,_0x3ec060,_0x3ed711,_0xec583f['opts']))return _0x278dde['isFunction'](_0x3b24b0['stop'])&&(_0x278dde['_queueHooks'](_0xec583f['elem'],_0xec583f['opts']['queue'])['stop']=_0x278dde['proxy'](_0x3b24b0['stop'],_0x3b24b0)),_0x3b24b0;
return _0x278dde['map'](_0x3ed711,_0x433dd4,_0xec583f),_0x278dde['isFunction'](_0xec583f['opts']['start'])&&_0xec583f['opts']['start']['call'](_0x3ec060,_0xec583f),_0xec583f['progress'](_0xec583f['opts']['progress'])['done'](_0xec583f['opts']['done'],_0xec583f['opts']['complete'])['fail'](_0xec583f['opts']['fail'])['always'](_0xec583f['opts']['always']),_0x278dde['fx']['timer'](_0x278dde['extend'](_0x5693fe,{
'elem':_0x3ec060,'anim':_0xec583f,'queue':_0xec583f['opts']['queue']
})),_0xec583f;

}function _0x5bdfa9(_0x4a7ce6){
return(_0x4a7ce6['match'](_0x418f95)||[])['join']('\x20');

}function _0x649a0e(_0x206217){
return _0x206217['getAttribute']&&_0x206217['getAttribute']('class')||'';

}function _0x31f718(_0x153ae7,_0x3fed0f,_0x35c9c7,_0x1bb47b){
var _0x3f3175;
if(Array['isArray'](_0x3fed0f))_0x278dde['each'](_0x3fed0f,function(_0xfe8abf,_0x54d55b){
_0x35c9c7||_0x4e4abe['test'](_0x153ae7)?_0x1bb47b(_0x153ae7,_0x54d55b):_0x31f718(_0x153ae7+'['+('object'==typeof _0x54d55b&&null!=_0x54d55b?_0xfe8abf:'')+']',_0x54d55b,_0x35c9c7,_0x1bb47b);

});
else{
if(_0x35c9c7||'object'!==_0x278dde['type'](_0x3fed0f))_0x1bb47b(_0x153ae7,_0x3fed0f);
else{
for(_0x3f3175 in _0x3fed0f)_0x31f718(_0x153ae7+'['+_0x3f3175+']',_0x3fed0f[_0x3f3175],_0x35c9c7,_0x1bb47b);

}
}
}function _0x2b7275(_0x379b89){
return function(_0x2d675d,_0x2b6ad8){
'string'!=typeof _0x2d675d&&(_0x2b6ad8=_0x2d675d,_0x2d675d='*');
var _0x5a2872,_0xc9be42=0x0,_0x2a21f7=_0x2d675d['toLowerCase']()['match'](_0x418f95)||[];
if(_0x278dde['isFunction'](_0x2b6ad8)){
for(;
_0x5a2872=_0x2a21f7[_0xc9be42++];
)'+'===_0x5a2872[0x0]?(_0x5a2872=_0x5a2872['slice'](0x1)||'*',(_0x379b89[_0x5a2872]=_0x379b89[_0x5a2872]||[])['unshift'](_0x2b6ad8)):(_0x379b89[_0x5a2872]=_0x379b89[_0x5a2872]||[])['push'](_0x2b6ad8);

}
};

}function _0x4bc81d(_0x2ecc83,_0x29cb6d,_0x6e1b23,_0x306dd2){
function _0x3e39e6(_0x21a23a){
var _0x316284;
return _0x5186c5[_0x21a23a]=!0x0,_0x278dde['each'](_0x2ecc83[_0x21a23a]||[],function(_0xa64ffd,_0x40c300){
var _0x1e51ef=_0x40c300(_0x29cb6d,_0x6e1b23,_0x306dd2);
return'string'!=typeof _0x1e51ef||_0x346596||_0x5186c5[_0x1e51ef]?_0x346596?!(_0x316284=_0x1e51ef):void 0x0:(_0x29cb6d['dataTypes']['unshift'](_0x1e51ef),_0x3e39e6(_0x1e51ef),!0x1);

}),_0x316284;

}var _0x5186c5={

},_0x346596=_0x2ecc83===_0x22726d;
return _0x3e39e6(_0x29cb6d['dataTypes'][0x0])||!_0x5186c5['*']&&_0x3e39e6('*');

}function _0x147ed1(_0x164dc9,_0x5f6771){
var _0x3e24af,_0x465eb0,_0x170a75=_0x278dde['ajaxSettings']['flatOptions']||{

};
for(_0x3e24af in _0x5f6771)void 0x0!==_0x5f6771[_0x3e24af]&&((_0x170a75[_0x3e24af]?_0x164dc9:_0x465eb0||(_0x465eb0={

}))[_0x3e24af]=_0x5f6771[_0x3e24af]);
return _0x465eb0&&_0x278dde['extend'](!0x0,_0x164dc9,_0x465eb0),_0x164dc9;

}var _0x3afcc5=[],_0x184a9c=_0x57e7ef['document'],_0x220e47=Object['getPrototypeOf'],_0x2e9436=_0x3afcc5['slice'],_0x582e2d=_0x3afcc5['concat'],_0x1160ba=_0x3afcc5['push'],_0x435dc8=_0x3afcc5['indexOf'],_0x1f32f3={

},_0x15418f=_0x1f32f3['toString'],_0x2e9fa9=_0x1f32f3['hasOwnProperty'],_0x4913c4=_0x2e9fa9['toString'],_0x22280b=_0x4913c4['call'](Object),_0x2374ae={

},_0x278dde=function(_0x2baee3,_0x599576){
return new _0x278dde['fn']['init'](_0x2baee3,_0x599576);

},_0x301fb8=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x346460=/^-ms-/,_0x4f30e0=/-([a-z])/g,_0x79c5fa=function(_0x42ba12,_0x801dcc){
return _0x801dcc['toUpperCase']();

};
_0x278dde['fn']=_0x278dde['prototype']={
'jquery':'3.2.1','constructor':_0x278dde,'length':0x0,'toArray':function(){
return _0x2e9436['call'](this);

},'get':function(_0xf2cbe4){
return null==_0xf2cbe4?_0x2e9436['call'](this):0x0>_0xf2cbe4?this[_0xf2cbe4+this['length']]:this[_0xf2cbe4];

},'pushStack':function(_0xfecfc7){
return _0xfecfc7=_0x278dde['merge'](this['constructor'](),_0xfecfc7),(_0xfecfc7['prevObject']=this,_0xfecfc7);

},'each':function(_0x260030){
return _0x278dde['each'](this,_0x260030);

},'map':function(_0x4647d6){
return this['pushStack'](_0x278dde['map'](this,function(_0x9e7b81,_0x4d36f5){
return _0x4647d6['call'](_0x9e7b81,_0x4d36f5,_0x9e7b81);

}));

},'slice':function(){
return this['pushStack'](_0x2e9436['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x770731){
var _0x3e16c3=this['length'];
return _0x770731=+_0x770731+(0x0>_0x770731?_0x3e16c3:0x0),this['pushStack'](0x0<=_0x770731&&_0x770731<_0x3e16c3?[this[_0x770731]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x1160ba,'sort':_0x3afcc5['sort'],'splice':_0x3afcc5['splice']
},_0x278dde['extend']=_0x278dde['fn']['extend']=function(){
var _0x35c07c,_0x128853,_0x429d16,_0x56f05e,_0x5d13c0,_0x2be266,_0x3110ec=arguments[0x0]||{

},_0x322874=0x1,_0xf08dea=arguments['length'],_0x106694=!0x1;
'boolean'==typeof _0x3110ec&&(_0x106694=_0x3110ec,_0x3110ec=arguments[_0x322874]||{

},_0x322874++),'object'==typeof _0x3110ec||_0x278dde['isFunction'](_0x3110ec)||(_0x3110ec={

});
for(_0x322874===_0xf08dea&&(_0x3110ec=this,_0x322874--);
_0x322874<_0xf08dea;
_0x322874++)if(null!=(_0x35c07c=arguments[_0x322874])){
for(_0x128853 in _0x35c07c)_0x429d16=_0x3110ec[_0x128853],_0x56f05e=_0x35c07c[_0x128853],_0x3110ec!==_0x56f05e&&(_0x106694&&_0x56f05e&&(_0x278dde['isPlainObject'](_0x56f05e)||(_0x5d13c0=Array['isArray'](_0x56f05e)))?(_0x5d13c0?(_0x5d13c0=!0x1,_0x2be266=_0x429d16&&Array['isArray'](_0x429d16)?_0x429d16:[]):_0x2be266=_0x429d16&&_0x278dde['isPlainObject'](_0x429d16)?_0x429d16:{

},_0x3110ec[_0x128853]=_0x278dde['extend'](_0x106694,_0x2be266,_0x56f05e)):void 0x0!==_0x56f05e&&(_0x3110ec[_0x128853]=_0x56f05e));

}return _0x3110ec;

},_0x278dde['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x132f5b){
throw Error(_0x132f5b);

},'noop':function(){

},'isFunction':function(_0x1bbf3a){
return'function'===_0x278dde['type'](_0x1bbf3a);

},'isWindow':function(_0x36906f){
return null!=_0x36906f&&_0x36906f===_0x36906f['window'];

},'isNumeric':function(_0x164019){
var _0x3eb66e=_0x278dde['type'](_0x164019);
return('number'===_0x3eb66e||'string'===_0x3eb66e)&&!isNaN(_0x164019-parseFloat(_0x164019));

},'isPlainObject':function(_0x538020){
var _0x4e1656,_0xe5caae;
return!(!_0x538020||'[object\x20Object]'!==_0x15418f['call'](_0x538020))&&(!(_0x4e1656=_0x220e47(_0x538020))||(_0xe5caae=_0x2e9fa9['call'](_0x4e1656,'constructor')&&_0x4e1656['constructor'],'function'==typeof _0xe5caae&&_0x4913c4['call'](_0xe5caae)===_0x22280b));

},'isEmptyObject':function(_0x28a2e8){
for(var _0x292b2e in _0x28a2e8)return!0x1;
return!0x0;

},'type':function(_0x1ca469){
return null==_0x1ca469?_0x1ca469+'':'object'==typeof _0x1ca469||'function'==typeof _0x1ca469?_0x1f32f3[_0x15418f['call'](_0x1ca469)]||'object':typeof _0x1ca469;

},'globalEval':function(_0x4cf061){
_0x43889(_0x4cf061);

},'camelCase':function(_0x145cdc){
return _0x145cdc['replace'](_0x346460,'ms-')['replace'](_0x4f30e0,_0x79c5fa);

},'each':function(_0xf0515e,_0x142fc2){
var _0x1908b5,_0x22a979=0x0;
if(_0x1502e1(_0xf0515e)){
for(_0x1908b5=_0xf0515e['length'];
_0x22a979<_0x1908b5&&!0x1!==_0x142fc2['call'](_0xf0515e[_0x22a979],_0x22a979,_0xf0515e[_0x22a979]);
_0x22a979++);

}else{
for(_0x22a979 in _0xf0515e)if(!0x1===_0x142fc2['call'](_0xf0515e[_0x22a979],_0x22a979,_0xf0515e[_0x22a979]))break;

}return _0xf0515e;

},'trim':function(_0x55ec80){
return null==_0x55ec80?'':(_0x55ec80+'')['replace'](_0x301fb8,'');

},'makeArray':function(_0x43beb8,_0x5f3b84){
var _0x4d117e=_0x5f3b84||[];
return null!=_0x43beb8&&(_0x1502e1(Object(_0x43beb8))?_0x278dde['merge'](_0x4d117e,'string'==typeof _0x43beb8?[_0x43beb8]:_0x43beb8):_0x1160ba['call'](_0x4d117e,_0x43beb8)),_0x4d117e;

},'inArray':function(_0x45940b,_0x17cecb,_0xb22b45){
return null==_0x17cecb?-0x1:_0x435dc8['call'](_0x17cecb,_0x45940b,_0xb22b45);

},'merge':function(_0x7bf3e,_0x2d5d73){
for(var _0x5d0ba9=+_0x2d5d73['length'],_0x5780d8=0x0,_0x469c64=_0x7bf3e['length'];
_0x5780d8<_0x5d0ba9;
_0x5780d8++)_0x7bf3e[_0x469c64++]=_0x2d5d73[_0x5780d8];
return _0x7bf3e['length']=_0x469c64,_0x7bf3e;

},'grep':function(_0x321512,_0x375fbc,_0x1da874){
for(var _0x4a79b3=[],_0x4e7350=0x0,_0x3d07c4=_0x321512['length'],_0x332233=!_0x1da874;
_0x4e7350<_0x3d07c4;
_0x4e7350++)_0x1da874=!_0x375fbc(_0x321512[_0x4e7350],_0x4e7350),_0x1da874!==_0x332233&&_0x4a79b3['push'](_0x321512[_0x4e7350]);
return _0x4a79b3;

},'map':function(_0x5a8a24,_0x2f9e4f,_0x2c4412){
var _0x3511ac,_0x54165e,_0x1c09c7=0x0,_0x3717c6=[];
if(_0x1502e1(_0x5a8a24)){
for(_0x3511ac=_0x5a8a24['length'];
_0x1c09c7<_0x3511ac;
_0x1c09c7++)_0x54165e=_0x2f9e4f(_0x5a8a24[_0x1c09c7],_0x1c09c7,_0x2c4412),null!=_0x54165e&&_0x3717c6['push'](_0x54165e);

}else{
for(_0x1c09c7 in _0x5a8a24)_0x54165e=_0x2f9e4f(_0x5a8a24[_0x1c09c7],_0x1c09c7,_0x2c4412),null!=_0x54165e&&_0x3717c6['push'](_0x54165e);

}return _0x582e2d['apply']([],_0x3717c6);

},'guid':0x1,'proxy':function(_0x962b97,_0x2c5511){
var _0x8abc14,_0x2fde13,_0x326837;
if('string'==typeof _0x2c5511&&(_0x8abc14=_0x962b97[_0x2c5511],_0x2c5511=_0x962b97,_0x962b97=_0x8abc14),_0x278dde['isFunction'](_0x962b97))return _0x2fde13=_0x2e9436['call'](arguments,0x2),_0x326837=function(){
return _0x962b97['apply'](_0x2c5511||this,_0x2fde13['concat'](_0x2e9436['call'](arguments)));

},_0x326837['guid']=_0x962b97['guid']=_0x962b97['guid']||_0x278dde['guid']++,_0x326837;

},'now':Date['now'],'support':_0x2374ae
}),'function'==typeof Symbol&&(_0x278dde['fn'][Symbol['iterator']]=_0x3afcc5[Symbol['iterator']]),_0x278dde['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x53cd66,_0x138068){
_0x1f32f3['[object\x20'+_0x138068+']']=_0x138068['toLowerCase']();

});
var _0x52b5e5,_0x1667c0=_0x57e7ef,_0x2ecc2e=function(_0x2a524c,_0x82c430,_0x491dc6,_0x19d57a){
var _0x1eb950,_0x42dbb3,_0x599749,_0x5b573f,_0x33d5f1,_0x8fb9f9=_0x82c430&&_0x82c430['ownerDocument'],_0x53ccb1=_0x82c430?_0x82c430['nodeType']:0x9;
if(_0x491dc6=_0x491dc6||[],'string'!=typeof _0x2a524c||!_0x2a524c||0x1!==_0x53ccb1&&0x9!==_0x53ccb1&&0xb!==_0x53ccb1)return _0x491dc6;
if(!_0x19d57a&&((_0x82c430?_0x82c430['ownerDocument']||_0x82c430:_0x5aa19d)!==_0x510e9c&&_0x2f7f61(_0x82c430),_0x82c430=_0x82c430||_0x510e9c,_0x52dd24)){
if(0xb!==_0x53ccb1&&(_0x5b573f=_0x1cb176['exec'](_0x2a524c))){
if(_0x1eb950=_0x5b573f[0x1]){
if(0x9===_0x53ccb1){
if(!(_0x42dbb3=_0x82c430['getElementById'](_0x1eb950)))return _0x491dc6;
if(_0x42dbb3['id']===_0x1eb950)return _0x491dc6['push'](_0x42dbb3),_0x491dc6;

}else{
if(_0x8fb9f9&&(_0x42dbb3=_0x8fb9f9['getElementById'](_0x1eb950))&&_0x3e8c21(_0x82c430,_0x42dbb3)&&_0x42dbb3['id']===_0x1eb950)return _0x491dc6['push'](_0x42dbb3),_0x491dc6;

}
}else{
if(_0x5b573f[0x2])return _0x50f422['apply'](_0x491dc6,_0x82c430['getElementsByTagName'](_0x2a524c)),_0x491dc6;
if((_0x1eb950=_0x5b573f[0x3])&&_0x2787af['getElementsByClassName']&&_0x82c430['getElementsByClassName'])return _0x50f422['apply'](_0x491dc6,_0x82c430['getElementsByClassName'](_0x1eb950)),_0x491dc6;

}
}if(_0x2787af['qsa']&&!_0x593053[_0x2a524c+'\x20']&&(!_0x56430c||!_0x56430c['test'](_0x2a524c))){
if(0x1!==_0x53ccb1)_0x8fb9f9=_0x82c430,_0x33d5f1=_0x2a524c;
else{
if('object'!==_0x82c430['nodeName']['toLowerCase']()){
(_0x599749=_0x82c430['getAttribute']('id'))?_0x599749=_0x599749['replace'](_0x867b04,_0x5a24f4):_0x82c430['setAttribute']('id',_0x599749=_0x544091),_0x42dbb3=_0x3f5a29(_0x2a524c);
for(_0x1eb950=_0x42dbb3['length'];
_0x1eb950--;
)_0x42dbb3[_0x1eb950]='#'+_0x599749+'\x20'+_0x182012(_0x42dbb3[_0x1eb950]);
_0x33d5f1=_0x42dbb3['join'](','),_0x8fb9f9=_0x4c4a09['test'](_0x2a524c)&&_0x458a6b(_0x82c430['parentNode'])||_0x82c430;

}
}if(_0x33d5f1)try{
return _0x50f422['apply'](_0x491dc6,_0x8fb9f9['querySelectorAll'](_0x33d5f1)),_0x491dc6;

}catch(_0x25a268){

}finally{
_0x599749===_0x544091&&_0x82c430['removeAttribute']('id');

}
}
}return _0xb29faa(_0x2a524c['replace'](_0x113b2e,'$1'),_0x82c430,_0x491dc6,_0x19d57a);

},_0x3992e1=function(){
function _0x5db9eb(_0x59d07e,_0x3af7dc){
return _0x6c3132['push'](_0x59d07e+'\x20')>_0x3170ef['cacheLength']&&delete _0x5db9eb[_0x6c3132['shift']()],_0x5db9eb[_0x59d07e+'\x20']=_0x3af7dc;

}var _0x6c3132=[];
return _0x5db9eb;

},_0x313ca9=function(_0x5a1177){
return _0x5a1177[_0x544091]=!0x0,_0x5a1177;

},_0x2d6e34=function(_0x2c71f7){
var _0x592764=_0x510e9c['createElement']('fieldset');
try{
return!!_0x2c71f7(_0x592764);

}catch(_0x452448){
return!0x1;

}finally{
_0x592764['parentNode']&&_0x592764['parentNode']['removeChild'](_0x592764);

}
},_0x562b43=function(_0x2e5bd8,_0x47fc93){
for(var _0x94bddc=_0x2e5bd8['split']('|'),_0x2516c2=_0x94bddc['length'];
_0x2516c2--;
)_0x3170ef['attrHandle'][_0x94bddc[_0x2516c2]]=_0x47fc93;

},_0x4911b1=function(_0x1a24bd,_0x2e9a0e){
var _0x5d8694=_0x2e9a0e&&_0x1a24bd,_0x24906a=_0x5d8694&&0x1===_0x1a24bd['nodeType']&&0x1===_0x2e9a0e['nodeType']&&_0x1a24bd['sourceIndex']-_0x2e9a0e['sourceIndex'];
if(_0x24906a)return _0x24906a;
if(_0x5d8694){
for(;
_0x5d8694=_0x5d8694['nextSibling'];
)if(_0x5d8694===_0x2e9a0e)return-0x1;

}return _0x1a24bd?0x1:-0x1;

},_0x3faba5=function(_0x2b96fe){
return function(_0xa5a968){
return'input'===_0xa5a968['nodeName']['toLowerCase']()&&_0xa5a968['type']===_0x2b96fe;

};

},_0x4dc8c5=function(_0x1b4bca){
return function(_0x215b88){
var _0x2ebff4=_0x215b88['nodeName']['toLowerCase']();
return('input'===_0x2ebff4||'button'===_0x2ebff4)&&_0x215b88['type']===_0x1b4bca;

};

},_0x57bf67=function(_0x5d2af9){
return function(_0x55b16a){
return'form'in _0x55b16a?_0x55b16a['parentNode']&&!0x1===_0x55b16a['disabled']?'label'in _0x55b16a?'label'in _0x55b16a['parentNode']?_0x55b16a['parentNode']['disabled']===_0x5d2af9:_0x55b16a['disabled']===_0x5d2af9:_0x55b16a['isDisabled']===_0x5d2af9||_0x55b16a['isDisabled']!==!_0x5d2af9&&_0x3ccbf0(_0x55b16a)===_0x5d2af9:_0x55b16a['disabled']===_0x5d2af9:'label'in _0x55b16a&&_0x55b16a['disabled']===_0x5d2af9;

};

},_0x4b3518=function(_0x514700){
return _0x313ca9(function(_0x3f44e9){
return _0x3f44e9=+_0x3f44e9,_0x313ca9(function(_0x269d97,_0x468496){
for(var _0x4ee895,_0x3ffb9c=_0x514700([],_0x269d97['length'],_0x3f44e9),_0xfd360a=_0x3ffb9c['length'];
_0xfd360a--;
)_0x269d97[_0x4ee895=_0x3ffb9c[_0xfd360a]]&&(_0x269d97[_0x4ee895]=!(_0x468496[_0x4ee895]=_0x269d97[_0x4ee895]));

});

});

},_0x458a6b=function(_0x5c5756){
return _0x5c5756&&'undefined'!=typeof _0x5c5756['getElementsByTagName']&&_0x5c5756;

},_0x16161f=function(){

},_0x182012=function(_0x50670a){
for(var _0x21c1ca=0x0,_0x5602fd=_0x50670a['length'],_0x8c6b29='';
_0x21c1ca<_0x5602fd;
_0x21c1ca++)_0x8c6b29+=_0x50670a[_0x21c1ca]['value'];
return _0x8c6b29;

},_0x4315b4=function(_0x211be1,_0x3e9e6e,_0x88496c){
var _0x55f9fd=_0x3e9e6e['dir'],_0x2898fb=_0x3e9e6e['next'],_0x39ac0c=_0x2898fb||_0x55f9fd,_0xdf486e=_0x88496c&&'parentNode'===_0x39ac0c,_0x428d55=_0x2983ad++;
return _0x3e9e6e['first']?function(_0x56aac6,_0x1ec731,_0x3cbebb){
for(;
_0x56aac6=_0x56aac6[_0x55f9fd];
)if(0x1===_0x56aac6['nodeType']||_0xdf486e)return _0x211be1(_0x56aac6,_0x1ec731,_0x3cbebb);
return!0x1;

}:function(_0x476aee,_0x3df620,_0x37d671){
var _0x45c2e7,_0x231660,_0x1bcdf8,_0x48e447=[_0x29021b,_0x428d55];
if(_0x37d671)for(;
_0x476aee=_0x476aee[_0x55f9fd];
){
if((0x1===_0x476aee['nodeType']||_0xdf486e)&&_0x211be1(_0x476aee,_0x3df620,_0x37d671))return!0x0;

}else{
for(;
_0x476aee=_0x476aee[_0x55f9fd];
)if(0x1===_0x476aee['nodeType']||_0xdf486e){
if(_0x1bcdf8=_0x476aee[_0x544091]||(_0x476aee[_0x544091]={

}),_0x231660=_0x1bcdf8[_0x476aee['uniqueID']]||(_0x1bcdf8[_0x476aee['uniqueID']]={

}),_0x2898fb&&_0x2898fb===_0x476aee['nodeName']['toLowerCase']())_0x476aee=_0x476aee[_0x55f9fd]||_0x476aee;
else{
if((_0x45c2e7=_0x231660[_0x39ac0c])&&_0x45c2e7[0x0]===_0x29021b&&_0x45c2e7[0x1]===_0x428d55)return _0x48e447[0x2]=_0x45c2e7[0x2];
if(_0x231660[_0x39ac0c]=_0x48e447,_0x48e447[0x2]=_0x211be1(_0x476aee,_0x3df620,_0x37d671))return!0x0;

}
}
}return!0x1;

};

},_0x576d11=function(_0xafee1c){
return 0x1<_0xafee1c['length']?function(_0x26ed55,_0x37c220,_0x4af5cc){
for(var _0x4f56d9=_0xafee1c['length'];
_0x4f56d9--;
)if(!_0xafee1c[_0x4f56d9](_0x26ed55,_0x37c220,_0x4af5cc))return!0x1;
return!0x0;

}:_0xafee1c[0x0];

},_0x5b1cd1=function(_0x29d36d,_0x426e9d,_0x39702f,_0x7f296d,_0x7ae98b){
for(var _0x9d1677,_0xcc4f3f=[],_0x2039c6=0x0,_0x22a272=_0x29d36d['length'],_0x132903=null!=_0x426e9d;
_0x2039c6<_0x22a272;
_0x2039c6++)(_0x9d1677=_0x29d36d[_0x2039c6])&&(_0x39702f&&!_0x39702f(_0x9d1677,_0x7f296d,_0x7ae98b)||(_0xcc4f3f['push'](_0x9d1677),_0x132903&&_0x426e9d['push'](_0x2039c6)));
return _0xcc4f3f;

},_0x69d56c=function(_0x338f42,_0x2a69f,_0x15e684,_0x36c100,_0x35e8a6,_0x3f85b2){
return _0x36c100&&!_0x36c100[_0x544091]&&(_0x36c100=_0x69d56c(_0x36c100)),_0x35e8a6&&!_0x35e8a6[_0x544091]&&(_0x35e8a6=_0x69d56c(_0x35e8a6,_0x3f85b2)),_0x313ca9(function(_0x37e6f5,_0x4b18d2,_0x1e2581,_0x50368c){
var _0x599a74,_0xbdf156,_0xbe41ff=[],_0x1fc176=[],_0x54b47f=_0x4b18d2['length'],_0x27d354;
if(!(_0x27d354=_0x37e6f5)){
_0x27d354=_0x2a69f||'*';
for(var _0x134985=_0x1e2581['nodeType']?[_0x1e2581]:_0x1e2581,_0x472f87=[],_0x9a1f2=0x0,_0xdf141c=_0x134985['length'];
_0x9a1f2<_0xdf141c;
_0x9a1f2++)_0x2ecc2e(_0x27d354,_0x134985[_0x9a1f2],_0x472f87);
_0x27d354=_0x472f87;

}_0x27d354=!_0x338f42||!_0x37e6f5&&_0x2a69f?_0x27d354:_0x5b1cd1(_0x27d354,_0xbe41ff,_0x338f42,_0x1e2581,_0x50368c),_0x134985=_0x15e684?_0x35e8a6||(_0x37e6f5?_0x338f42:_0x54b47f||_0x36c100)?[]:_0x4b18d2:_0x27d354;
if(_0x15e684&&_0x15e684(_0x27d354,_0x134985,_0x1e2581,_0x50368c),_0x36c100){
_0x599a74=_0x5b1cd1(_0x134985,_0x1fc176),_0x36c100(_0x599a74,[],_0x1e2581,_0x50368c);
for(_0x1e2581=_0x599a74['length'];
_0x1e2581--;
)(_0xbdf156=_0x599a74[_0x1e2581])&&(_0x134985[_0x1fc176[_0x1e2581]]=!(_0x27d354[_0x1fc176[_0x1e2581]]=_0xbdf156));

}if(_0x37e6f5){
if(_0x35e8a6||_0x338f42){
if(_0x35e8a6){
_0x599a74=[];
for(_0x1e2581=_0x134985['length'];
_0x1e2581--;
)(_0xbdf156=_0x134985[_0x1e2581])&&_0x599a74['push'](_0x27d354[_0x1e2581]=_0xbdf156);
_0x35e8a6(null,_0x134985=[],_0x599a74,_0x50368c);

}for(_0x1e2581=_0x134985['length'];
_0x1e2581--;
)(_0xbdf156=_0x134985[_0x1e2581])&&-0x1<(_0x599a74=_0x35e8a6?_0x8b2890(_0x37e6f5,_0xbdf156):_0xbe41ff[_0x1e2581])&&(_0x37e6f5[_0x599a74]=!(_0x4b18d2[_0x599a74]=_0xbdf156));

}
}else _0x134985=_0x5b1cd1(_0x134985===_0x4b18d2?_0x134985['splice'](_0x54b47f,_0x134985['length']):_0x134985),_0x35e8a6?_0x35e8a6(null,_0x4b18d2,_0x134985,_0x50368c):_0x50f422['apply'](_0x4b18d2,_0x134985);

});

},_0x3b3b37=function(_0x2ca6d3){
var _0x290a6a,_0x3c17d7,_0x567bab,_0xd2d40b=_0x2ca6d3['length'],_0x85cc39=_0x3170ef['relative'][_0x2ca6d3[0x0]['type']];
_0x3c17d7=_0x85cc39||_0x3170ef['relative']['\x20'];
for(var _0x46ae2a=_0x85cc39?0x1:0x0,_0x7bd91=_0x4315b4(function(_0x5f5303){
return _0x5f5303===_0x290a6a;

},_0x3c17d7,!0x0),_0x33d3ff=_0x4315b4(function(_0x388e68){
return-0x1<_0x8b2890(_0x290a6a,_0x388e68);

},_0x3c17d7,!0x0),_0x51ff2a=[function(_0x3355c3,_0x5ba1a1,_0x460cab){
return _0x3355c3=!_0x85cc39&&(_0x460cab||_0x5ba1a1!==_0x26d706)||((_0x290a6a=_0x5ba1a1)['nodeType']?_0x7bd91(_0x3355c3,_0x5ba1a1,_0x460cab):_0x33d3ff(_0x3355c3,_0x5ba1a1,_0x460cab)),(_0x290a6a=null,_0x3355c3);

}];
_0x46ae2a<_0xd2d40b;
_0x46ae2a++)if(_0x3c17d7=_0x3170ef['relative'][_0x2ca6d3[_0x46ae2a]['type']])_0x51ff2a=[_0x4315b4(_0x576d11(_0x51ff2a),_0x3c17d7)];
else{
if(_0x3c17d7=_0x3170ef['filter'][_0x2ca6d3[_0x46ae2a]['type']]['apply'](null,_0x2ca6d3[_0x46ae2a]['matches']),_0x3c17d7[_0x544091]){
for(_0x567bab=++_0x46ae2a;
_0x567bab<_0xd2d40b&&!_0x3170ef['relative'][_0x2ca6d3[_0x567bab]['type']];
_0x567bab++);
return _0x69d56c(0x1<_0x46ae2a&&_0x576d11(_0x51ff2a),0x1<_0x46ae2a&&_0x182012(_0x2ca6d3['slice'](0x0,_0x46ae2a-0x1)['concat']({
'value':'\x20'===_0x2ca6d3[_0x46ae2a-0x2]['type']?'*':''
}))['replace'](_0x113b2e,'$1'),_0x3c17d7,_0x46ae2a<_0x567bab&&_0x3b3b37(_0x2ca6d3['slice'](_0x46ae2a,_0x567bab)),_0x567bab<_0xd2d40b&&_0x3b3b37(_0x2ca6d3=_0x2ca6d3['slice'](_0x567bab)),_0x567bab<_0xd2d40b&&_0x182012(_0x2ca6d3));

}_0x51ff2a['push'](_0x3c17d7);

}return _0x576d11(_0x51ff2a);

},_0x4a76dc,_0x2787af,_0x3170ef,_0x259815,_0x4f31f4,_0x3f5a29,_0x5ceb5d,_0xb29faa,_0x26d706,_0x1a479e,_0x24f2a2,_0x2f7f61,_0x510e9c,_0x18e7d0,_0x52dd24,_0x56430c,_0x34a310,_0x3fbcc6,_0x3e8c21,_0x544091='sizzle'+0x1*new Date(),_0x5aa19d=_0x1667c0['document'],_0x29021b=0x0,_0x2983ad=0x0,_0x132663=_0x3992e1(),_0x228d3d=_0x3992e1(),_0x593053=_0x3992e1(),_0x3222ba=function(_0x5e0aca,_0x34a995){
return _0x5e0aca===_0x34a995&&(_0x24f2a2=!0x0),0x0;

},_0x35acb6={

}['hasOwnProperty'],_0x16e24c=[],_0x308454=_0x16e24c['pop'],_0x579705=_0x16e24c['push'],_0x50f422=_0x16e24c['push'],_0x6c4217=_0x16e24c['slice'],_0x8b2890=function(_0x443353,_0x1dfdc0){
for(var _0xcef4d9=0x0,_0x1ecbca=_0x443353['length'];
_0xcef4d9<_0x1ecbca;
_0xcef4d9++)if(_0x443353[_0xcef4d9]===_0x1dfdc0)return _0xcef4d9;
return-0x1;

},_0x5b4309=/[\x20\t\r\n\f]+/g,_0x113b2e=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x253133=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x21f5b6=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x558762=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x5507c2=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x3f6914=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x34bc41={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x38814e=/^(?:input|select|textarea|button)$/i,_0x1c4ecd=/^h\d$/i,_0x36b908=/^[^{
]+\{
\s*\[native \w/,_0x1cb176=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x4c4a09=/[+~]/,_0x1ebf8d=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x10aaa4=function(_0x59ed8e,_0x366006,_0x16816d){
return _0x59ed8e='0x'+_0x366006-0x10000,_0x59ed8e!==_0x59ed8e||_0x16816d?_0x366006:0x0>_0x59ed8e?String['fromCharCode'](_0x59ed8e+0x10000):String['fromCharCode'](_0x59ed8e>>0xa|0xd800,0x3ff&_0x59ed8e|0xdc00);

},_0x867b04=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x5a24f4=function(_0x482278,_0x1892f5){
return _0x1892f5?'\x00'===_0x482278?'�':_0x482278['slice'](0x0,-0x1)+'\x5c'+_0x482278['charCodeAt'](_0x482278['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x482278;

},_0x103ed4=function(){
_0x2f7f61();

},_0x3ccbf0=_0x4315b4(function(_0x31ea3f){
return!0x0===_0x31ea3f['disabled']&&('form'in _0x31ea3f||'label'in _0x31ea3f);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x50f422['apply'](_0x16e24c=_0x6c4217['call'](_0x5aa19d['childNodes']),_0x5aa19d['childNodes']),_0x16e24c[_0x5aa19d['childNodes']['length']]['nodeType'];

}catch(_0x4f8062){
_0x50f422={
'apply':_0x16e24c['length']?function(_0x8f6bcf,_0x1314ac){
_0x579705['apply'](_0x8f6bcf,_0x6c4217['call'](_0x1314ac));

}:function(_0x4ecd00,_0x24b11f){
for(var _0x42271b=_0x4ecd00['length'],_0x4db6d7=0x0;
_0x4ecd00[_0x42271b++]=_0x24b11f[_0x4db6d7++];
);
_0x4ecd00['length']=_0x42271b-0x1;

}
};

}_0x2787af=_0x2ecc2e['support']={

},_0x4f31f4=_0x2ecc2e['isXML']=function(_0x2d6a18){
return _0x2d6a18=_0x2d6a18&&(_0x2d6a18['ownerDocument']||_0x2d6a18)['documentElement'],!!_0x2d6a18&&'HTML'!==_0x2d6a18['nodeName'];

},_0x2f7f61=_0x2ecc2e['setDocument']=function(_0x324e7b){
var _0x406a39,_0x393ce5;
return _0x324e7b=_0x324e7b?_0x324e7b['ownerDocument']||_0x324e7b:_0x5aa19d,_0x324e7b!==_0x510e9c&&0x9===_0x324e7b['nodeType']&&_0x324e7b['documentElement']?(_0x510e9c=_0x324e7b,_0x18e7d0=_0x510e9c['documentElement'],_0x52dd24=!_0x4f31f4(_0x510e9c),_0x5aa19d!==_0x510e9c&&(_0x393ce5=_0x510e9c['defaultView'])&&_0x393ce5['top']!==_0x393ce5&&(_0x393ce5['addEventListener']?_0x393ce5['addEventListener']('unload',_0x103ed4,!0x1):_0x393ce5['attachEvent']&&_0x393ce5['attachEvent']('onunload',_0x103ed4)),_0x2787af['attributes']=_0x2d6e34(function(_0x535c00){
return _0x535c00['className']='i',!_0x535c00['getAttribute']('className');

}),_0x2787af['getElementsByTagName']=_0x2d6e34(function(_0x4568ba){
return _0x4568ba['appendChild'](_0x510e9c['createComment']('')),!_0x4568ba['getElementsByTagName']('*')['length'];

}),_0x2787af['getElementsByClassName']=_0x36b908['test'](_0x510e9c['getElementsByClassName']),_0x2787af['getById']=_0x2d6e34(function(_0x504ce2){
return _0x18e7d0['appendChild'](_0x504ce2)['id']=_0x544091,!_0x510e9c['getElementsByName']||!_0x510e9c['getElementsByName'](_0x544091)['length'];

}),_0x2787af['getById']?(_0x3170ef['filter']['ID']=function(_0x2ac31c){
var _0x1399a6=_0x2ac31c['replace'](_0x1ebf8d,_0x10aaa4);
return function(_0x550da0){
return _0x550da0['getAttribute']('id')===_0x1399a6;

};

},_0x3170ef['find']['ID']=function(_0x1bc1b1,_0xa4d76b){
if('undefined'!=typeof _0xa4d76b['getElementById']&&_0x52dd24){
var _0x162502=_0xa4d76b['getElementById'](_0x1bc1b1);
return _0x162502?[_0x162502]:[];

}
}):(_0x3170ef['filter']['ID']=function(_0x2ee56f){
var _0x3b8412=_0x2ee56f['replace'](_0x1ebf8d,_0x10aaa4);
return function(_0x38ca90){
return(_0x38ca90='undefined'!=typeof _0x38ca90['getAttributeNode']&&_0x38ca90['getAttributeNode']('id'))&&_0x38ca90['value']===_0x3b8412;

};

},_0x3170ef['find']['ID']=function(_0x37ac67,_0x3dda11){
if('undefined'!=typeof _0x3dda11['getElementById']&&_0x52dd24){
var _0x34ac21,_0x242986,_0xf41b30,_0x4dd016=_0x3dda11['getElementById'](_0x37ac67);
if(_0x4dd016){
if(_0x34ac21=_0x4dd016['getAttributeNode']('id'),_0x34ac21&&_0x34ac21['value']===_0x37ac67)return[_0x4dd016];
_0xf41b30=_0x3dda11['getElementsByName'](_0x37ac67);
for(_0x242986=0x0;
_0x4dd016=_0xf41b30[_0x242986++];
)if(_0x34ac21=_0x4dd016['getAttributeNode']('id'),_0x34ac21&&_0x34ac21['value']===_0x37ac67)return[_0x4dd016];

}return[];

}
}),_0x3170ef['find']['TAG']=_0x2787af['getElementsByTagName']?function(_0x33f6bd,_0x186a47){
return'undefined'!=typeof _0x186a47['getElementsByTagName']?_0x186a47['getElementsByTagName'](_0x33f6bd):_0x2787af['qsa']?_0x186a47['querySelectorAll'](_0x33f6bd):void 0x0;

}:function(_0x193abb,_0x9e904d){
var _0x2a9a40,_0x2873ad=[],_0x15ff4a=0x0,_0x25970e=_0x9e904d['getElementsByTagName'](_0x193abb);
if('*'===_0x193abb){
for(;
_0x2a9a40=_0x25970e[_0x15ff4a++];
)0x1===_0x2a9a40['nodeType']&&_0x2873ad['push'](_0x2a9a40);
return _0x2873ad;

}return _0x25970e;

},_0x3170ef['find']['CLASS']=_0x2787af['getElementsByClassName']&&function(_0x40a44e,_0x2ef884){
if('undefined'!=typeof _0x2ef884['getElementsByClassName']&&_0x52dd24)return _0x2ef884['getElementsByClassName'](_0x40a44e);

},_0x34a310=[],_0x56430c=[],(_0x2787af['qsa']=_0x36b908['test'](_0x510e9c['querySelectorAll']))&&(_0x2d6e34(function(_0x2a4442){
_0x18e7d0['appendChild'](_0x2a4442)['innerHTML']='<a\x20id=\x27'+_0x544091+'\x27></a><select\x20id=\x27'+_0x544091+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x2a4442['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x56430c['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x2a4442['querySelectorAll']('[selected]')['length']||_0x56430c['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x2a4442['querySelectorAll']('[id~='+_0x544091+'-]')['length']||_0x56430c['push']('~='),_0x2a4442['querySelectorAll'](':checked')['length']||_0x56430c['push'](':checked'),_0x2a4442['querySelectorAll']('a#'+_0x544091+'+*')['length']||_0x56430c['push']('.#.+[+~]');

}),_0x2d6e34(function(_0x2cd070){
_0x2cd070['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x1d9421=_0x510e9c['createElement']('input');
_0x1d9421['setAttribute']('type','hidden'),_0x2cd070['appendChild'](_0x1d9421)['setAttribute']('name','D'),_0x2cd070['querySelectorAll']('[name=d]')['length']&&_0x56430c['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x2cd070['querySelectorAll'](':enabled')['length']&&_0x56430c['push'](':enabled',':disabled'),_0x18e7d0['appendChild'](_0x2cd070)['disabled']=!0x0,0x2!==_0x2cd070['querySelectorAll'](':disabled')['length']&&_0x56430c['push'](':enabled',':disabled'),_0x2cd070['querySelectorAll']('*,:x'),_0x56430c['push'](',.*:');

})),(_0x2787af['matchesSelector']=_0x36b908['test'](_0x3fbcc6=_0x18e7d0['matches']||_0x18e7d0['webkitMatchesSelector']||_0x18e7d0['mozMatchesSelector']||_0x18e7d0['oMatchesSelector']||_0x18e7d0['msMatchesSelector']))&&_0x2d6e34(function(_0x3c5376){
_0x2787af['disconnectedMatch']=_0x3fbcc6['call'](_0x3c5376,'*'),_0x3fbcc6['call'](_0x3c5376,'[s!=\x27\x27]:x'),_0x34a310['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x56430c=_0x56430c['length']&&RegExp(_0x56430c['join']('|')),_0x34a310=_0x34a310['length']&&RegExp(_0x34a310['join']('|')),_0x406a39=_0x36b908['test'](_0x18e7d0['compareDocumentPosition']),_0x3e8c21=_0x406a39||_0x36b908['test'](_0x18e7d0['contains'])?function(_0x4ecdfb,_0x89c6b9){
var _0xb08b59=0x9===_0x4ecdfb['nodeType']?_0x4ecdfb['documentElement']:_0x4ecdfb,_0x13531c=_0x89c6b9&&_0x89c6b9['parentNode'];
return _0x4ecdfb===_0x13531c||!(!_0x13531c||0x1!==_0x13531c['nodeType']||!(_0xb08b59['contains']?_0xb08b59['contains'](_0x13531c):_0x4ecdfb['compareDocumentPosition']&&0x10&_0x4ecdfb['compareDocumentPosition'](_0x13531c)));

}:function(_0x464593,_0x12661f){
if(_0x12661f){
for(;
_0x12661f=_0x12661f['parentNode'];
)if(_0x12661f===_0x464593)return!0x0;

}return!0x1;

},_0x3222ba=_0x406a39?function(_0x5cf1ae,_0x41fa35){
if(_0x5cf1ae===_0x41fa35)return _0x24f2a2=!0x0,0x0;
var _0x57756f=!_0x5cf1ae['compareDocumentPosition']-!_0x41fa35['compareDocumentPosition'];
return _0x57756f?_0x57756f:(_0x57756f=(_0x5cf1ae['ownerDocument']||_0x5cf1ae)===(_0x41fa35['ownerDocument']||_0x41fa35)?_0x5cf1ae['compareDocumentPosition'](_0x41fa35):0x1,0x1&_0x57756f||!_0x2787af['sortDetached']&&_0x41fa35['compareDocumentPosition'](_0x5cf1ae)===_0x57756f?_0x5cf1ae===_0x510e9c||_0x5cf1ae['ownerDocument']===_0x5aa19d&&_0x3e8c21(_0x5aa19d,_0x5cf1ae)?-0x1:_0x41fa35===_0x510e9c||_0x41fa35['ownerDocument']===_0x5aa19d&&_0x3e8c21(_0x5aa19d,_0x41fa35)?0x1:_0x1a479e?_0x8b2890(_0x1a479e,_0x5cf1ae)-_0x8b2890(_0x1a479e,_0x41fa35):0x0:0x4&_0x57756f?-0x1:0x1);

}:function(_0x8385b3,_0x379e7d){
if(_0x8385b3===_0x379e7d)return _0x24f2a2=!0x0,0x0;
var _0x405423,_0x168b97=0x0;
_0x405423=_0x8385b3['parentNode'];
var _0x225777=_0x379e7d['parentNode'],_0x5d47f5=[_0x8385b3],_0x339efa=[_0x379e7d];
if(!_0x405423||!_0x225777)return _0x8385b3===_0x510e9c?-0x1:_0x379e7d===_0x510e9c?0x1:_0x405423?-0x1:_0x225777?0x1:_0x1a479e?_0x8b2890(_0x1a479e,_0x8385b3)-_0x8b2890(_0x1a479e,_0x379e7d):0x0;
if(_0x405423===_0x225777)return _0x4911b1(_0x8385b3,_0x379e7d);
for(_0x405423=_0x8385b3;
_0x405423=_0x405423['parentNode'];
)_0x5d47f5['unshift'](_0x405423);
for(_0x405423=_0x379e7d;
_0x405423=_0x405423['parentNode'];
)_0x339efa['unshift'](_0x405423);
for(;
_0x5d47f5[_0x168b97]===_0x339efa[_0x168b97];
)_0x168b97++;
return _0x168b97?_0x4911b1(_0x5d47f5[_0x168b97],_0x339efa[_0x168b97]):_0x5d47f5[_0x168b97]===_0x5aa19d?-0x1:_0x339efa[_0x168b97]===_0x5aa19d?0x1:0x0;

},_0x510e9c):_0x510e9c;

},_0x2ecc2e['matches']=function(_0x246a8c,_0x437f02){
return _0x2ecc2e(_0x246a8c,null,null,_0x437f02);

},_0x2ecc2e['matchesSelector']=function(_0x128bcb,_0x46126d){
if((_0x128bcb['ownerDocument']||_0x128bcb)!==_0x510e9c&&_0x2f7f61(_0x128bcb),_0x46126d=_0x46126d['replace'](_0x558762,'=\x27$1\x27]'),_0x2787af['matchesSelector']&&_0x52dd24&&!_0x593053[_0x46126d+'\x20']&&(!_0x34a310||!_0x34a310['test'](_0x46126d))&&(!_0x56430c||!_0x56430c['test'](_0x46126d)))try{
var _0x10d2fe=_0x3fbcc6['call'](_0x128bcb,_0x46126d);
if(_0x10d2fe||_0x2787af['disconnectedMatch']||_0x128bcb['document']&&0xb!==_0x128bcb['document']['nodeType'])return _0x10d2fe;

}catch(_0x26a610){

}return 0x0<_0x2ecc2e(_0x46126d,_0x510e9c,null,[_0x128bcb])['length'];

},_0x2ecc2e['contains']=function(_0x1fd69f,_0x1c9dc9){
return(_0x1fd69f['ownerDocument']||_0x1fd69f)!==_0x510e9c&&_0x2f7f61(_0x1fd69f),_0x3e8c21(_0x1fd69f,_0x1c9dc9);

},_0x2ecc2e['attr']=function(_0x561424,_0x45f69f){
(_0x561424['ownerDocument']||_0x561424)!==_0x510e9c&&_0x2f7f61(_0x561424);
var _0x5b5d17=_0x3170ef['attrHandle'][_0x45f69f['toLowerCase']()],_0x5b5d17=_0x5b5d17&&_0x35acb6['call'](_0x3170ef['attrHandle'],_0x45f69f['toLowerCase']())?_0x5b5d17(_0x561424,_0x45f69f,!_0x52dd24):void 0x0;
return void 0x0!==_0x5b5d17?_0x5b5d17:_0x2787af['attributes']||!_0x52dd24?_0x561424['getAttribute'](_0x45f69f):(_0x5b5d17=_0x561424['getAttributeNode'](_0x45f69f))&&_0x5b5d17['specified']?_0x5b5d17['value']:null;

},_0x2ecc2e['escape']=function(_0x6cea9c){
return(_0x6cea9c+'')['replace'](_0x867b04,_0x5a24f4);

},_0x2ecc2e['error']=function(_0x1e7fec){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x1e7fec);

},_0x2ecc2e['uniqueSort']=function(_0x2e7c8d){
var _0x282788,_0x4b5c19=[],_0x159cd1=0x0,_0xac7473=0x0;
if(_0x24f2a2=!_0x2787af['detectDuplicates'],_0x1a479e=!_0x2787af['sortStable']&&_0x2e7c8d['slice'](0x0),_0x2e7c8d['sort'](_0x3222ba),_0x24f2a2){
for(;
_0x282788=_0x2e7c8d[_0xac7473++];
)_0x282788===_0x2e7c8d[_0xac7473]&&(_0x159cd1=_0x4b5c19['push'](_0xac7473));
for(;
_0x159cd1--;
)_0x2e7c8d['splice'](_0x4b5c19[_0x159cd1],0x1);

}return _0x1a479e=null,_0x2e7c8d;

},_0x259815=_0x2ecc2e['getText']=function(_0x156b7e){
var _0x316347,_0x5b7923='',_0x7750ac=0x0;
if(_0x316347=_0x156b7e['nodeType']){
if(0x1===_0x316347||0x9===_0x316347||0xb===_0x316347){
if('string'==typeof _0x156b7e['textContent'])return _0x156b7e['textContent'];
for(_0x156b7e=_0x156b7e['firstChild'];
_0x156b7e;
_0x156b7e=_0x156b7e['nextSibling'])_0x5b7923+=_0x259815(_0x156b7e);

}else{
if(0x3===_0x316347||0x4===_0x316347)return _0x156b7e['nodeValue'];

}
}else{
for(;
_0x316347=_0x156b7e[_0x7750ac++];
)_0x5b7923+=_0x259815(_0x316347);

}return _0x5b7923;

},_0x3170ef=_0x2ecc2e['selectors']={
'cacheLength':0x32,'createPseudo':_0x313ca9,'match':_0x34bc41,'attrHandle':{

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
'ATTR':function(_0x3df51e){
return _0x3df51e[0x1]=_0x3df51e[0x1]['replace'](_0x1ebf8d,_0x10aaa4),_0x3df51e[0x3]=(_0x3df51e[0x3]||_0x3df51e[0x4]||_0x3df51e[0x5]||'')['replace'](_0x1ebf8d,_0x10aaa4),'~='===_0x3df51e[0x2]&&(_0x3df51e[0x3]='\x20'+_0x3df51e[0x3]+'\x20'),_0x3df51e['slice'](0x0,0x4);

},'CHILD':function(_0x250f4d){
return _0x250f4d[0x1]=_0x250f4d[0x1]['toLowerCase'](),'nth'===_0x250f4d[0x1]['slice'](0x0,0x3)?(_0x250f4d[0x3]||_0x2ecc2e['error'](_0x250f4d[0x0]),_0x250f4d[0x4]=+(_0x250f4d[0x4]?_0x250f4d[0x5]+(_0x250f4d[0x6]||0x1):0x2*('even'===_0x250f4d[0x3]||'odd'===_0x250f4d[0x3])),_0x250f4d[0x5]=+(_0x250f4d[0x7]+_0x250f4d[0x8]||'odd'===_0x250f4d[0x3])):_0x250f4d[0x3]&&_0x2ecc2e['error'](_0x250f4d[0x0]),_0x250f4d;

},'PSEUDO':function(_0x17cad0){
var _0x4f492e,_0x45901c=!_0x17cad0[0x6]&&_0x17cad0[0x2];
return _0x34bc41['CHILD']['test'](_0x17cad0[0x0])?null:(_0x17cad0[0x3]?_0x17cad0[0x2]=_0x17cad0[0x4]||_0x17cad0[0x5]||'':_0x45901c&&_0x5507c2['test'](_0x45901c)&&(_0x4f492e=_0x3f5a29(_0x45901c,!0x0))&&(_0x4f492e=_0x45901c['indexOf'](')',_0x45901c['length']-_0x4f492e)-_0x45901c['length'])&&(_0x17cad0[0x0]=_0x17cad0[0x0]['slice'](0x0,_0x4f492e),_0x17cad0[0x2]=_0x45901c['slice'](0x0,_0x4f492e)),_0x17cad0['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0xdd0ea2){
var _0x2d1eee=_0xdd0ea2['replace'](_0x1ebf8d,_0x10aaa4)['toLowerCase']();
return'*'===_0xdd0ea2?function(){
return!0x0;

}:function(_0x94e841){
return _0x94e841['nodeName']&&_0x94e841['nodeName']['toLowerCase']()===_0x2d1eee;

};

},'CLASS':function(_0x223b89){
var _0x1a6930=_0x132663[_0x223b89+'\x20'];
return _0x1a6930||(_0x1a6930=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x223b89+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x132663(_0x223b89,function(_0x3c417a){
return _0x1a6930['test']('string'==typeof _0x3c417a['className']&&_0x3c417a['className']||'undefined'!=typeof _0x3c417a['getAttribute']&&_0x3c417a['getAttribute']('class')||'');

});

},'ATTR':function(_0x196615,_0x5d59ee,_0x233fb7){
return function(_0x27aa89){
return _0x27aa89=_0x2ecc2e['attr'](_0x27aa89,_0x196615),null==_0x27aa89?'!='===_0x5d59ee:!_0x5d59ee||(_0x27aa89+='','='===_0x5d59ee?_0x27aa89===_0x233fb7:'!='===_0x5d59ee?_0x27aa89!==_0x233fb7:'^='===_0x5d59ee?_0x233fb7&&0x0===_0x27aa89['indexOf'](_0x233fb7):'*='===_0x5d59ee?_0x233fb7&&-0x1<_0x27aa89['indexOf'](_0x233fb7):'$='===_0x5d59ee?_0x233fb7&&_0x27aa89['slice'](-_0x233fb7['length'])===_0x233fb7:'~='===_0x5d59ee?-0x1<('\x20'+_0x27aa89['replace'](_0x5b4309,'\x20')+'\x20')['indexOf'](_0x233fb7):'|='===_0x5d59ee&&(_0x27aa89===_0x233fb7||_0x27aa89['slice'](0x0,_0x233fb7['length']+0x1)===_0x233fb7+'-'));

};

},'CHILD':function(_0x1a1825,_0xd7ad5a,_0x27974f,_0x455d21,_0x4e02bc){
var _0x5d19f3='nth'!==_0x1a1825['slice'](0x0,0x3),_0x4ac916='last'!==_0x1a1825['slice'](-0x4),_0x54f89d='of-type'===_0xd7ad5a;
return 0x1===_0x455d21&&0x0===_0x4e02bc?function(_0x460b9c){
return!!_0x460b9c['parentNode'];

}:function(_0x342c1c,_0x4202f7,_0x57efb7){
var _0x1d21de,_0x153ed8,_0x4b27eb,_0x58a270,_0x1f8151,_0x40560e;
_0x4202f7=_0x5d19f3!==_0x4ac916?'nextSibling':'previousSibling';
var _0x242920=_0x342c1c['parentNode'],_0x2267c0=_0x54f89d&&_0x342c1c['nodeName']['toLowerCase']();
_0x57efb7=!_0x57efb7&&!_0x54f89d;
var _0x3eff30=!0x1;
if(_0x242920){
if(_0x5d19f3){
for(;
_0x4202f7;
){
for(_0x58a270=_0x342c1c;
_0x58a270=_0x58a270[_0x4202f7];
)if(_0x54f89d?_0x58a270['nodeName']['toLowerCase']()===_0x2267c0:0x1===_0x58a270['nodeType'])return!0x1;
_0x40560e=_0x4202f7='only'===_0x1a1825&&!_0x40560e&&'nextSibling';

}return!0x0;

}if(_0x40560e=[_0x4ac916?_0x242920['firstChild']:_0x242920['lastChild']],_0x4ac916&&_0x57efb7){
_0x58a270=_0x242920,_0x4b27eb=_0x58a270[_0x544091]||(_0x58a270[_0x544091]={

}),_0x153ed8=_0x4b27eb[_0x58a270['uniqueID']]||(_0x4b27eb[_0x58a270['uniqueID']]={

}),_0x1d21de=_0x153ed8[_0x1a1825]||[],_0x3eff30=(_0x1f8151=_0x1d21de[0x0]===_0x29021b&&_0x1d21de[0x1])&&_0x1d21de[0x2];
for(_0x58a270=_0x1f8151&&_0x242920['childNodes'][_0x1f8151];
_0x58a270=++_0x1f8151&&_0x58a270&&_0x58a270[_0x4202f7]||(_0x3eff30=_0x1f8151=0x0)||_0x40560e['pop']();
)if(0x1===_0x58a270['nodeType']&&++_0x3eff30&&_0x58a270===_0x342c1c){
_0x153ed8[_0x1a1825]=[_0x29021b,_0x1f8151,_0x3eff30];
break;

}
}else{
if(_0x57efb7&&(_0x58a270=_0x342c1c,_0x4b27eb=_0x58a270[_0x544091]||(_0x58a270[_0x544091]={

}),_0x153ed8=_0x4b27eb[_0x58a270['uniqueID']]||(_0x4b27eb[_0x58a270['uniqueID']]={

}),_0x1d21de=_0x153ed8[_0x1a1825]||[],_0x1f8151=_0x1d21de[0x0]===_0x29021b&&_0x1d21de[0x1],_0x3eff30=_0x1f8151),!0x1===_0x3eff30){
for(;
(_0x58a270=++_0x1f8151&&_0x58a270&&_0x58a270[_0x4202f7]||(_0x3eff30=_0x1f8151=0x0)||_0x40560e['pop']())&&(!(_0x54f89d?_0x58a270['nodeName']['toLowerCase']()===_0x2267c0:0x1===_0x58a270['nodeType'])||!++_0x3eff30||!(_0x57efb7&&(_0x4b27eb=_0x58a270[_0x544091]||(_0x58a270[_0x544091]={

}),_0x153ed8=_0x4b27eb[_0x58a270['uniqueID']]||(_0x4b27eb[_0x58a270['uniqueID']]={

}),_0x153ed8[_0x1a1825]=[_0x29021b,_0x3eff30]),_0x58a270===_0x342c1c));
);

}
}return _0x3eff30-=_0x4e02bc,_0x3eff30===_0x455d21||0x0===_0x3eff30%_0x455d21&&0x0<=_0x3eff30/_0x455d21;

}
};

},'PSEUDO':function(_0x10cfe1,_0x22c7c2){
var _0x3c952b,_0xdd5e48=_0x3170ef['pseudos'][_0x10cfe1]||_0x3170ef['setFilters'][_0x10cfe1['toLowerCase']()]||_0x2ecc2e['error']('unsupported\x20pseudo:\x20'+_0x10cfe1);
return _0xdd5e48[_0x544091]?_0xdd5e48(_0x22c7c2):0x1<_0xdd5e48['length']?(_0x3c952b=[_0x10cfe1,_0x10cfe1,'',_0x22c7c2],_0x3170ef['setFilters']['hasOwnProperty'](_0x10cfe1['toLowerCase']())?_0x313ca9(function(_0x1487a5,_0x331330){
for(var _0x2dbe07,_0x352af3=_0xdd5e48(_0x1487a5,_0x22c7c2),_0x47f3eb=_0x352af3['length'];
_0x47f3eb--;
)_0x2dbe07=_0x8b2890(_0x1487a5,_0x352af3[_0x47f3eb]),_0x1487a5[_0x2dbe07]=!(_0x331330[_0x2dbe07]=_0x352af3[_0x47f3eb]);

}):function(_0x4a3a88){
return _0xdd5e48(_0x4a3a88,0x0,_0x3c952b);

}):_0xdd5e48;

}
},'pseudos':{
'not':_0x313ca9(function(_0x22809b){
var _0x13f864=[],_0x297ef4=[],_0x274993=_0x5ceb5d(_0x22809b['replace'](_0x113b2e,'$1'));
return _0x274993[_0x544091]?_0x313ca9(function(_0x167c7b,_0x4a982c,_0x423728,_0x1474da){
var _0x25bdc6;
_0x423728=_0x274993(_0x167c7b,null,_0x1474da,[]);
for(_0x1474da=_0x167c7b['length'];
_0x1474da--;
)(_0x25bdc6=_0x423728[_0x1474da])&&(_0x167c7b[_0x1474da]=!(_0x4a982c[_0x1474da]=_0x25bdc6));

}):function(_0x3108b4,_0x831f67,_0x13faf0){
return _0x13f864[0x0]=_0x3108b4,_0x274993(_0x13f864,null,_0x13faf0,_0x297ef4),_0x13f864[0x0]=null,!_0x297ef4['pop']();

};

}),'has':_0x313ca9(function(_0x26f234){
return function(_0x3dd4ab){
return 0x0<_0x2ecc2e(_0x26f234,_0x3dd4ab)['length'];

};

}),'contains':_0x313ca9(function(_0x148451){
return _0x148451=_0x148451['replace'](_0x1ebf8d,_0x10aaa4),function(_0x41edec){
return-0x1<(_0x41edec['textContent']||_0x41edec['innerText']||_0x259815(_0x41edec))['indexOf'](_0x148451);

};

}),'lang':_0x313ca9(function(_0x12c763){
return _0x3f6914['test'](_0x12c763||'')||_0x2ecc2e['error']('unsupported\x20lang:\x20'+_0x12c763),_0x12c763=_0x12c763['replace'](_0x1ebf8d,_0x10aaa4)['toLowerCase'](),function(_0xe4dfde){
var _0x17fb31;
do if(_0x17fb31=_0x52dd24?_0xe4dfde['lang']:_0xe4dfde['getAttribute']('xml:lang')||_0xe4dfde['getAttribute']('lang'))return _0x17fb31=_0x17fb31['toLowerCase'](),_0x17fb31===_0x12c763||0x0===_0x17fb31['indexOf'](_0x12c763+'-');
while((_0xe4dfde=_0xe4dfde['parentNode'])&&0x1===_0xe4dfde['nodeType']);
return!0x1;

};

}),'target':function(_0x45c096){
var _0x307a4f=_0x1667c0['location']&&_0x1667c0['location']['hash'];
return _0x307a4f&&_0x307a4f['slice'](0x1)===_0x45c096['id'];

},'root':function(_0x200c67){
return _0x200c67===_0x18e7d0;

},'focus':function(_0x4d5acd){
return _0x4d5acd===_0x510e9c['activeElement']&&(!_0x510e9c['hasFocus']||_0x510e9c['hasFocus']())&&!(!_0x4d5acd['type']&&!_0x4d5acd['href']&&!~_0x4d5acd['tabIndex']);

},'enabled':_0x57bf67(!0x1),'disabled':_0x57bf67(!0x0),'checked':function(_0x4e610d){
var _0x4bede3=_0x4e610d['nodeName']['toLowerCase']();
return'input'===_0x4bede3&&!!_0x4e610d['checked']||'option'===_0x4bede3&&!!_0x4e610d['selected'];

},'selected':function(_0x428f55){
return _0x428f55['parentNode']&&_0x428f55['parentNode']['selectedIndex'],!0x0===_0x428f55['selected'];

},'empty':function(_0x23b5a1){
for(_0x23b5a1=_0x23b5a1['firstChild'];
_0x23b5a1;
_0x23b5a1=_0x23b5a1['nextSibling'])if(0x6>_0x23b5a1['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x45ff88){
return!_0x3170ef['pseudos']['empty'](_0x45ff88);

},'header':function(_0x1149fd){
return _0x1c4ecd['test'](_0x1149fd['nodeName']);

},'input':function(_0xc760ee){
return _0x38814e['test'](_0xc760ee['nodeName']);

},'button':function(_0x264f32){
var _0x22a8b5=_0x264f32['nodeName']['toLowerCase']();
return'input'===_0x22a8b5&&'button'===_0x264f32['type']||'button'===_0x22a8b5;

},'text':function(_0x2779e7){
var _0x1aa53d;
return'input'===_0x2779e7['nodeName']['toLowerCase']()&&'text'===_0x2779e7['type']&&(null==(_0x1aa53d=_0x2779e7['getAttribute']('type'))||'text'===_0x1aa53d['toLowerCase']());

},'first':_0x4b3518(function(){
return[0x0];

}),'last':_0x4b3518(function(_0x12d0e0,_0x792d57){
return[_0x792d57-0x1];

}),'eq':_0x4b3518(function(_0x11c318,_0x1ef2f3,_0x2d1318){
return[0x0>_0x2d1318?_0x2d1318+_0x1ef2f3:_0x2d1318];

}),'even':_0x4b3518(function(_0xad6ce,_0x4b9c4d){
for(var _0x3a57bd=0x0;
_0x3a57bd<_0x4b9c4d;
_0x3a57bd+=0x2)_0xad6ce['push'](_0x3a57bd);
return _0xad6ce;

}),'odd':_0x4b3518(function(_0xcc23b7,_0x3dea1d){
for(var _0x2ade0c=0x1;
_0x2ade0c<_0x3dea1d;
_0x2ade0c+=0x2)_0xcc23b7['push'](_0x2ade0c);
return _0xcc23b7;

}),'lt':_0x4b3518(function(_0x4e1a2e,_0x1808a6,_0x4638da){
for(_0x1808a6=0x0>_0x4638da?_0x4638da+_0x1808a6:_0x4638da;
0x0<=--_0x1808a6;
)_0x4e1a2e['push'](_0x1808a6);
return _0x4e1a2e;

}),'gt':_0x4b3518(function(_0x1de9e7,_0x80b5a7,_0x55a75d){
for(_0x55a75d=0x0>_0x55a75d?_0x55a75d+_0x80b5a7:_0x55a75d;
++_0x55a75d<_0x80b5a7;
)_0x1de9e7['push'](_0x55a75d);
return _0x1de9e7;

})
}
},_0x3170ef['pseudos']['nth']=_0x3170ef['pseudos']['eq'];
for(_0x4a76dc in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x3170ef['pseudos'][_0x4a76dc]=_0x3faba5(_0x4a76dc);
for(_0x4a76dc in{
'submit':!0x0,'reset':!0x0
})_0x3170ef['pseudos'][_0x4a76dc]=_0x4dc8c5(_0x4a76dc);
_0x16161f['prototype']=_0x3170ef['filters']=_0x3170ef['pseudos'],_0x3170ef['setFilters']=new _0x16161f(),_0x3f5a29=_0x2ecc2e['tokenize']=function(_0x662878,_0x599f1c){
var _0x2b617c,_0x583f5a,_0x1731d7,_0x25e783,_0x475df1,_0xb5f371,_0xd20bf8;
if(_0x475df1=_0x228d3d[_0x662878+'\x20'])return _0x599f1c?0x0:_0x475df1['slice'](0x0);
_0x475df1=_0x662878,_0xb5f371=[];
for(_0xd20bf8=_0x3170ef['preFilter'];
_0x475df1;
){
_0x2b617c&&!(_0x583f5a=_0x253133['exec'](_0x475df1))||(_0x583f5a&&(_0x475df1=_0x475df1['slice'](_0x583f5a[0x0]['length'])||_0x475df1),_0xb5f371['push'](_0x1731d7=[])),_0x2b617c=!0x1,(_0x583f5a=_0x21f5b6['exec'](_0x475df1))&&(_0x2b617c=_0x583f5a['shift'](),_0x1731d7['push']({
'value':_0x2b617c,'type':_0x583f5a[0x0]['replace'](_0x113b2e,'\x20')
}),_0x475df1=_0x475df1['slice'](_0x2b617c['length']));
for(_0x25e783 in _0x3170ef['filter'])!(_0x583f5a=_0x34bc41[_0x25e783]['exec'](_0x475df1))||_0xd20bf8[_0x25e783]&&!(_0x583f5a=_0xd20bf8[_0x25e783](_0x583f5a))||(_0x2b617c=_0x583f5a['shift'](),_0x1731d7['push']({
'value':_0x2b617c,'type':_0x25e783,'matches':_0x583f5a
}),_0x475df1=_0x475df1['slice'](_0x2b617c['length']));
if(!_0x2b617c)break;

}return _0x599f1c?_0x475df1['length']:_0x475df1?_0x2ecc2e['error'](_0x662878):_0x228d3d(_0x662878,_0xb5f371)['slice'](0x0);

},_0x52b5e5=(_0x5ceb5d=_0x2ecc2e['compile']=function(_0x2864a5,_0x3c1bd6){
var _0x552a1c,_0x5c13af=[],_0x20f6e8=[],_0x916297=_0x593053[_0x2864a5+'\x20'];
if(!_0x916297){
_0x3c1bd6||(_0x3c1bd6=_0x3f5a29(_0x2864a5));
for(_0x552a1c=_0x3c1bd6['length'];
_0x552a1c--;
)_0x916297=_0x3b3b37(_0x3c1bd6[_0x552a1c]),_0x916297[_0x544091]?_0x5c13af['push'](_0x916297):_0x20f6e8['push'](_0x916297);
_0x552a1c=_0x593053;
var _0x3a3295=0x0<_0x5c13af['length'],_0x106a85=0x0<_0x20f6e8['length'],_0x916297=function(_0x1241fc,_0x5426f3,_0x9aeda,_0x5a66b4,_0x34d3d1){
var _0x25f884,_0x389cb9,_0x21f56b,_0x2525e6=0x0,_0x25120c='0',_0x999c84=_0x1241fc&&[],_0x5ce646=[],_0x38c1c2=_0x26d706,_0x5e063d=_0x1241fc||_0x106a85&&_0x3170ef['find']['TAG']('*',_0x34d3d1),_0x18fde8=_0x29021b+=null==_0x38c1c2?0x1:Math['random']()||0.1,_0x1f2aed=_0x5e063d['length'];
for(_0x34d3d1&&(_0x26d706=_0x5426f3===_0x510e9c||_0x5426f3||_0x34d3d1);
_0x25120c!==_0x1f2aed&&null!=(_0x25f884=_0x5e063d[_0x25120c]);
_0x25120c++){
if(_0x106a85&&_0x25f884){
_0x389cb9=0x0;
for(_0x5426f3||_0x25f884['ownerDocument']===_0x510e9c||(_0x2f7f61(_0x25f884),_0x9aeda=!_0x52dd24);
_0x21f56b=_0x20f6e8[_0x389cb9++];
)if(_0x21f56b(_0x25f884,_0x5426f3||_0x510e9c,_0x9aeda)){
_0x5a66b4['push'](_0x25f884);
break;

}_0x34d3d1&&(_0x29021b=_0x18fde8);

}_0x3a3295&&((_0x25f884=!_0x21f56b&&_0x25f884)&&_0x2525e6--,_0x1241fc&&_0x999c84['push'](_0x25f884));

}if(_0x2525e6+=_0x25120c,_0x3a3295&&_0x25120c!==_0x2525e6){
for(_0x389cb9=0x0;
_0x21f56b=_0x5c13af[_0x389cb9++];
)_0x21f56b(_0x999c84,_0x5ce646,_0x5426f3,_0x9aeda);
if(_0x1241fc){
if(0x0<_0x2525e6){
for(;
_0x25120c--;
)_0x999c84[_0x25120c]||_0x5ce646[_0x25120c]||(_0x5ce646[_0x25120c]=_0x308454['call'](_0x5a66b4));

}_0x5ce646=_0x5b1cd1(_0x5ce646);

}_0x50f422['apply'](_0x5a66b4,_0x5ce646),_0x34d3d1&&!_0x1241fc&&0x0<_0x5ce646['length']&&0x1<_0x2525e6+_0x5c13af['length']&&_0x2ecc2e['uniqueSort'](_0x5a66b4);

}return _0x34d3d1&&(_0x29021b=_0x18fde8,_0x26d706=_0x38c1c2),_0x999c84;

},_0x916297=_0x3a3295?_0x313ca9(_0x916297):_0x916297,_0x916297=_0x552a1c(_0x2864a5,_0x916297);
_0x916297['selector']=_0x2864a5;

}return _0x916297;

},_0xb29faa=_0x2ecc2e['select']=function(_0x6ad643,_0x4063e0,_0x295c0d,_0x4699a1){
var _0x4068b6,_0x27db9e,_0x4196ec,_0x523904,_0x2859a1,_0x13a423='function'==typeof _0x6ad643&&_0x6ad643,_0x313e5e=!_0x4699a1&&_0x3f5a29(_0x6ad643=_0x13a423['selector']||_0x6ad643);
if(_0x295c0d=_0x295c0d||[],0x1===_0x313e5e['length']){
if(_0x27db9e=_0x313e5e[0x0]=_0x313e5e[0x0]['slice'](0x0),0x2<_0x27db9e['length']&&'ID'===(_0x4196ec=_0x27db9e[0x0])['type']&&0x9===_0x4063e0['nodeType']&&_0x52dd24&&_0x3170ef['relative'][_0x27db9e[0x1]['type']]){
if(_0x4063e0=(_0x3170ef['find']['ID'](_0x4196ec['matches'][0x0]['replace'](_0x1ebf8d,_0x10aaa4),_0x4063e0)||[])[0x0],!_0x4063e0)return _0x295c0d;
_0x13a423&&(_0x4063e0=_0x4063e0['parentNode']),_0x6ad643=_0x6ad643['slice'](_0x27db9e['shift']()['value']['length']);

}for(_0x4068b6=_0x34bc41['needsContext']['test'](_0x6ad643)?0x0:_0x27db9e['length'];
_0x4068b6--&&!(_0x4196ec=_0x27db9e[_0x4068b6],_0x3170ef['relative'][_0x523904=_0x4196ec['type']]);
)if((_0x2859a1=_0x3170ef['find'][_0x523904])&&(_0x4699a1=_0x2859a1(_0x4196ec['matches'][0x0]['replace'](_0x1ebf8d,_0x10aaa4),_0x4c4a09['test'](_0x27db9e[0x0]['type'])&&_0x458a6b(_0x4063e0['parentNode'])||_0x4063e0))){
if(_0x27db9e['splice'](_0x4068b6,0x1),_0x6ad643=_0x4699a1['length']&&_0x182012(_0x27db9e),!_0x6ad643)return _0x50f422['apply'](_0x295c0d,_0x4699a1),_0x295c0d;
break;

}
}return(_0x13a423||_0x5ceb5d(_0x6ad643,_0x313e5e))(_0x4699a1,_0x4063e0,!_0x52dd24,_0x295c0d,!_0x4063e0||_0x4c4a09['test'](_0x6ad643)&&_0x458a6b(_0x4063e0['parentNode'])||_0x4063e0),_0x295c0d;

},_0x2787af['sortStable']=_0x544091['split']('')['sort'](_0x3222ba)['join']('')===_0x544091,_0x2787af['detectDuplicates']=!!_0x24f2a2,_0x2f7f61(),_0x2787af['sortDetached']=_0x2d6e34(function(_0x469136){
return 0x1&_0x469136['compareDocumentPosition'](_0x510e9c['createElement']('fieldset'));

}),_0x2d6e34(function(_0x26702a){
return _0x26702a['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x26702a['firstChild']['getAttribute']('href');

})||_0x562b43('type|href|height|width',function(_0x2ab72e,_0x422195,_0x5a5346){
if(!_0x5a5346)return _0x2ab72e['getAttribute'](_0x422195,'type'===_0x422195['toLowerCase']()?0x1:0x2);

}),_0x2787af['attributes']&&_0x2d6e34(function(_0x3c1c1c){
return _0x3c1c1c['innerHTML']='<input/>',_0x3c1c1c['firstChild']['setAttribute']('value',''),''===_0x3c1c1c['firstChild']['getAttribute']('value');

})||_0x562b43('value',function(_0x254c3e,_0xae63f5,_0x3a9258){
if(!_0x3a9258&&'input'===_0x254c3e['nodeName']['toLowerCase']())return _0x254c3e['defaultValue'];

}),_0x2d6e34(function(_0x26ecfd){
return null==_0x26ecfd['getAttribute']('disabled');

})||_0x562b43('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x2e1a28,_0x45c4d1,_0x4b872b){
var _0x2ff353;
if(!_0x4b872b)return!0x0===_0x2e1a28[_0x45c4d1]?_0x45c4d1['toLowerCase']():(_0x2ff353=_0x2e1a28['getAttributeNode'](_0x45c4d1))&&_0x2ff353['specified']?_0x2ff353['value']:null;

}),_0x2ecc2e),_0x278dde['find']=_0x52b5e5,_0x278dde['expr']=_0x52b5e5['selectors'],_0x278dde['expr'][':']=_0x278dde['expr']['pseudos'],_0x278dde['uniqueSort']=_0x278dde['unique']=_0x52b5e5['uniqueSort'],_0x278dde['text']=_0x52b5e5['getText'],_0x278dde['isXMLDoc']=_0x52b5e5['isXML'],_0x278dde['contains']=_0x52b5e5['contains'],_0x278dde['escapeSelector']=_0x52b5e5['escape'];
var _0x272c3b=function(_0x328517,_0x5acef1,_0x36eec8){
for(var _0x3db4d7=[],_0x4f1f95=void 0x0!==_0x36eec8;
(_0x328517=_0x328517[_0x5acef1])&&0x9!==_0x328517['nodeType'];
)if(0x1===_0x328517['nodeType']){
if(_0x4f1f95&&_0x278dde(_0x328517)['is'](_0x36eec8))break;
_0x3db4d7['push'](_0x328517);

}return _0x3db4d7;

},_0x48988c=function(_0x366011,_0x168233){
for(var _0x16cfb5=[];
_0x366011;
_0x366011=_0x366011['nextSibling'])0x1===_0x366011['nodeType']&&_0x366011!==_0x168233&&_0x16cfb5['push'](_0x366011);
return _0x16cfb5;

},_0x183df7=_0x278dde['expr']['match']['needsContext'],_0x2c163b=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x2a0761=/^.[^:#\[\.,]*$/;
_0x278dde['filter']=function(_0x4ac370,_0x5d5c7e,_0x4f18a8){
var _0x4abb13=_0x5d5c7e[0x0];
return _0x4f18a8&&(_0x4ac370=':not('+_0x4ac370+')'),0x1===_0x5d5c7e['length']&&0x1===_0x4abb13['nodeType']?_0x278dde['find']['matchesSelector'](_0x4abb13,_0x4ac370)?[_0x4abb13]:[]:_0x278dde['find']['matches'](_0x4ac370,_0x278dde['grep'](_0x5d5c7e,function(_0x203405){
return 0x1===_0x203405['nodeType'];

}));

},_0x278dde['fn']['extend']({
'find':function(_0x33de1f){
var _0x53fa2c,_0x128b91,_0x5ad3ce=this['length'],_0x57dfa4=this;
if('string'!=typeof _0x33de1f)return this['pushStack'](_0x278dde(_0x33de1f)['filter'](function(){
for(_0x53fa2c=0x0;
_0x53fa2c<_0x5ad3ce;
_0x53fa2c++)if(_0x278dde['contains'](_0x57dfa4[_0x53fa2c],this))return!0x0;

}));
_0x128b91=this['pushStack']([]);
for(_0x53fa2c=0x0;
_0x53fa2c<_0x5ad3ce;
_0x53fa2c++)_0x278dde['find'](_0x33de1f,_0x57dfa4[_0x53fa2c],_0x128b91);
return 0x1<_0x5ad3ce?_0x278dde['uniqueSort'](_0x128b91):_0x128b91;

},'filter':function(_0x3a6bae){
return this['pushStack'](_0x34e62a(this,_0x3a6bae||[],!0x1));

},'not':function(_0x2b31cd){
return this['pushStack'](_0x34e62a(this,_0x2b31cd||[],!0x0));

},'is':function(_0x2d923e){
return!!_0x34e62a(this,'string'==typeof _0x2d923e&&_0x183df7['test'](_0x2d923e)?_0x278dde(_0x2d923e):_0x2d923e||[],!0x1)['length'];

}
});
var _0x5b0414,_0x4fc934=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x278dde['fn']['init']=function(_0x4dfaf5,_0x26649b,_0x6bec36){
var _0x4eaf45,_0x293edd;
if(!_0x4dfaf5)return this;
if(_0x6bec36=_0x6bec36||_0x5b0414,'string'==typeof _0x4dfaf5){
if(_0x4eaf45='<'===_0x4dfaf5[0x0]&&'>'===_0x4dfaf5[_0x4dfaf5['length']-0x1]&&0x3<=_0x4dfaf5['length']?[null,_0x4dfaf5,null]:_0x4fc934['exec'](_0x4dfaf5),!_0x4eaf45||!_0x4eaf45[0x1]&&_0x26649b)return!_0x26649b||_0x26649b['jquery']?(_0x26649b||_0x6bec36)['find'](_0x4dfaf5):this['constructor'](_0x26649b)['find'](_0x4dfaf5);
if(_0x4eaf45[0x1]){
if(_0x26649b=_0x26649b instanceof _0x278dde?_0x26649b[0x0]:_0x26649b,_0x278dde['merge'](this,_0x278dde['parseHTML'](_0x4eaf45[0x1],_0x26649b&&_0x26649b['nodeType']?_0x26649b['ownerDocument']||_0x26649b:_0x184a9c,!0x0)),_0x2c163b['test'](_0x4eaf45[0x1])&&_0x278dde['isPlainObject'](_0x26649b)){
for(_0x4eaf45 in _0x26649b)_0x278dde['isFunction'](this[_0x4eaf45])?this[_0x4eaf45](_0x26649b[_0x4eaf45]):this['attr'](_0x4eaf45,_0x26649b[_0x4eaf45]);

}return this;

}return _0x293edd=_0x184a9c['getElementById'](_0x4eaf45[0x2]),_0x293edd&&(this[0x0]=_0x293edd,this['length']=0x1),this;

}return _0x4dfaf5['nodeType']?(this[0x0]=_0x4dfaf5,this['length']=0x1,this):_0x278dde['isFunction'](_0x4dfaf5)?void 0x0!==_0x6bec36['ready']?_0x6bec36['ready'](_0x4dfaf5):_0x4dfaf5(_0x278dde):_0x278dde['makeArray'](_0x4dfaf5,this);

})['prototype']=_0x278dde['fn'],_0x5b0414=_0x278dde(_0x184a9c);
var _0x3d4634=/^(?:parents|prev(?:Until|All))/,_0x23c9ce={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x278dde['fn']['extend']({
'has':function(_0x4de3f8){
var _0x457387=_0x278dde(_0x4de3f8,this),_0xd056d1=_0x457387['length'];
return this['filter'](function(){
for(var _0x3d179a=0x0;
_0x3d179a<_0xd056d1;
_0x3d179a++)if(_0x278dde['contains'](this,_0x457387[_0x3d179a]))return!0x0;

});

},'closest':function(_0x30edd3,_0x961f1c){
var _0x6ecdfb,_0x3579e7=0x0,_0x5edfcc=this['length'],_0x21070a=[],_0x367842='string'!=typeof _0x30edd3&&_0x278dde(_0x30edd3);
if(!_0x183df7['test'](_0x30edd3)){
for(;
_0x3579e7<_0x5edfcc;
_0x3579e7++)for(_0x6ecdfb=this[_0x3579e7];
_0x6ecdfb&&_0x6ecdfb!==_0x961f1c;
_0x6ecdfb=_0x6ecdfb['parentNode'])if(0xb>_0x6ecdfb['nodeType']&&(_0x367842?-0x1<_0x367842['index'](_0x6ecdfb):0x1===_0x6ecdfb['nodeType']&&_0x278dde['find']['matchesSelector'](_0x6ecdfb,_0x30edd3))){
_0x21070a['push'](_0x6ecdfb);
break;

}
}return this['pushStack'](0x1<_0x21070a['length']?_0x278dde['uniqueSort'](_0x21070a):_0x21070a);

},'index':function(_0x52ea30){
return _0x52ea30?'string'==typeof _0x52ea30?_0x435dc8['call'](_0x278dde(_0x52ea30),this[0x0]):_0x435dc8['call'](this,_0x52ea30['jquery']?_0x52ea30[0x0]:_0x52ea30):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x3aca05,_0x5386fe){
return this['pushStack'](_0x278dde['uniqueSort'](_0x278dde['merge'](this['get'](),_0x278dde(_0x3aca05,_0x5386fe))));

},'addBack':function(_0x2d550f){
return this['add'](null==_0x2d550f?this['prevObject']:this['prevObject']['filter'](_0x2d550f));

}
}),_0x278dde['each']({
'parent':function(_0x1b7b3c){
return(_0x1b7b3c=_0x1b7b3c['parentNode'])&&0xb!==_0x1b7b3c['nodeType']?_0x1b7b3c:null;

},'parents':function(_0x47d33e){
return _0x272c3b(_0x47d33e,'parentNode');

},'parentsUntil':function(_0x455d2,_0x49d651,_0x26060e){
return _0x272c3b(_0x455d2,'parentNode',_0x26060e);

},'next':function(_0x3cb061){
return _0x1799f0(_0x3cb061,'nextSibling');

},'prev':function(_0x99a4a6){
return _0x1799f0(_0x99a4a6,'previousSibling');

},'nextAll':function(_0x3f390d){
return _0x272c3b(_0x3f390d,'nextSibling');

},'prevAll':function(_0x35edef){
return _0x272c3b(_0x35edef,'previousSibling');

},'nextUntil':function(_0x1342ab,_0x2002a8,_0x314b77){
return _0x272c3b(_0x1342ab,'nextSibling',_0x314b77);

},'prevUntil':function(_0x1f9350,_0x395d86,_0x259ed8){
return _0x272c3b(_0x1f9350,'previousSibling',_0x259ed8);

},'siblings':function(_0x3ec08a){
return _0x48988c((_0x3ec08a['parentNode']||{

})['firstChild'],_0x3ec08a);

},'children':function(_0x5bade1){
return _0x48988c(_0x5bade1['firstChild']);

},'contents':function(_0x1d780a){
return _0x547f5e(_0x1d780a,'iframe')?_0x1d780a['contentDocument']:(_0x547f5e(_0x1d780a,'template')&&(_0x1d780a=_0x1d780a['content']||_0x1d780a),_0x278dde['merge']([],_0x1d780a['childNodes']));

}
},function(_0x401cc8,_0x980b0){
_0x278dde['fn'][_0x401cc8]=function(_0x18e529,_0x3911ec){
var _0x50e62a=_0x278dde['map'](this,_0x980b0,_0x18e529);
return'Until'!==_0x401cc8['slice'](-0x5)&&(_0x3911ec=_0x18e529),_0x3911ec&&'string'==typeof _0x3911ec&&(_0x50e62a=_0x278dde['filter'](_0x3911ec,_0x50e62a)),0x1<this['length']&&(_0x23c9ce[_0x401cc8]||_0x278dde['uniqueSort'](_0x50e62a),_0x3d4634['test'](_0x401cc8)&&_0x50e62a['reverse']()),this['pushStack'](_0x50e62a);

};

});
var _0x418f95=/[^\x20\t\r\n\f]+/g;
_0x278dde['Callbacks']=function(_0x8ee9e5){
var _0x29d9a8;
if('string'==typeof _0x8ee9e5){
var _0x2ec202={

};
_0x29d9a8=(_0x278dde['each'](_0x8ee9e5['match'](_0x418f95)||[],function(_0x18d087,_0x2d9a36){
_0x2ec202[_0x2d9a36]=!0x0;

}),_0x2ec202);

}else _0x29d9a8=_0x278dde['extend']({

},_0x8ee9e5);
_0x8ee9e5=_0x29d9a8;
var _0x5ccc81,_0x234aaf,_0x260d98,_0x1cf159,_0x470fb1=[],_0x3aa1be=[],_0x29a5e3=-0x1,_0x160583=function(){
_0x1cf159=_0x1cf159||_0x8ee9e5['once'];
for(_0x260d98=_0x5ccc81=!0x0;
_0x3aa1be['length'];
_0x29a5e3=-0x1)for(_0x234aaf=_0x3aa1be['shift']();
++_0x29a5e3<_0x470fb1['length'];
)!0x1===_0x470fb1[_0x29a5e3]['apply'](_0x234aaf[0x0],_0x234aaf[0x1])&&_0x8ee9e5['stopOnFalse']&&(_0x29a5e3=_0x470fb1['length'],_0x234aaf=!0x1);
_0x8ee9e5['memory']||(_0x234aaf=!0x1),_0x5ccc81=!0x1,_0x1cf159&&(_0x470fb1=_0x234aaf?[]:'');

},_0x3f94cc={
'add':function(){
return _0x470fb1&&(_0x234aaf&&!_0x5ccc81&&(_0x29a5e3=_0x470fb1['length']-0x1,_0x3aa1be['push'](_0x234aaf)),function _0x1c9784(_0x30e55f){
_0x278dde['each'](_0x30e55f,function(_0x199079,_0x1e015a){
_0x278dde['isFunction'](_0x1e015a)?_0x8ee9e5['unique']&&_0x3f94cc['has'](_0x1e015a)||_0x470fb1['push'](_0x1e015a):_0x1e015a&&_0x1e015a['length']&&'string'!==_0x278dde['type'](_0x1e015a)&&_0x1c9784(_0x1e015a);

});

}(arguments),_0x234aaf&&!_0x5ccc81&&_0x160583()),this;

},'remove':function(){
return _0x278dde['each'](arguments,function(_0xb681f8,_0x1a8454){
for(var _0x13c5bf;
-0x1<(_0x13c5bf=_0x278dde['inArray'](_0x1a8454,_0x470fb1,_0x13c5bf));
)_0x470fb1['splice'](_0x13c5bf,0x1),_0x13c5bf<=_0x29a5e3&&_0x29a5e3--;

}),this;

},'has':function(_0x325434){
return _0x325434?-0x1<_0x278dde['inArray'](_0x325434,_0x470fb1):0x0<_0x470fb1['length'];

},'empty':function(){
return _0x470fb1&&(_0x470fb1=[]),this;

},'disable':function(){
return _0x1cf159=_0x3aa1be=[],_0x470fb1=_0x234aaf='',this;

},'disabled':function(){
return!_0x470fb1;

},'lock':function(){
return _0x1cf159=_0x3aa1be=[],_0x234aaf||_0x5ccc81||(_0x470fb1=_0x234aaf=''),this;

},'locked':function(){
return!!_0x1cf159;

},'fireWith':function(_0x32dc54,_0x5c746b){
return _0x1cf159||(_0x5c746b=_0x5c746b||[],_0x5c746b=[_0x32dc54,_0x5c746b['slice']?_0x5c746b['slice']():_0x5c746b],_0x3aa1be['push'](_0x5c746b),_0x5ccc81||_0x160583()),this;

},'fire':function(){
return _0x3f94cc['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x260d98;

}
};
return _0x3f94cc;

},_0x278dde['extend']({
'Deferred':function(_0x54f19c){
var _0x43d9e3=[['notify','progress',_0x278dde['Callbacks']('memory'),_0x278dde['Callbacks']('memory'),0x2],['resolve','done',_0x278dde['Callbacks']('once\x20memory'),_0x278dde['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x278dde['Callbacks']('once\x20memory'),_0x278dde['Callbacks']('once\x20memory'),0x1,'rejected']],_0x3d96e5='pending',_0x2c7d73={
'state':function(){
return _0x3d96e5;

},'always':function(){
return _0x143eef['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x4ed583){
return _0x2c7d73['then'](null,_0x4ed583);

},'pipe':function(){
var _0x55ffca=arguments;
return _0x278dde['Deferred'](function(_0x413e8a){
_0x278dde['each'](_0x43d9e3,function(_0x36cec3,_0x5ee77a){
var _0x5dca2d=_0x278dde['isFunction'](_0x55ffca[_0x5ee77a[0x4]])&&_0x55ffca[_0x5ee77a[0x4]];
_0x143eef[_0x5ee77a[0x1]](function(){
var _0x59578b=_0x5dca2d&&_0x5dca2d['apply'](this,arguments);
_0x59578b&&_0x278dde['isFunction'](_0x59578b['promise'])?_0x59578b['promise']()['progress'](_0x413e8a['notify'])['done'](_0x413e8a['resolve'])['fail'](_0x413e8a['reject']):_0x413e8a[_0x5ee77a[0x0]+'With'](this,_0x5dca2d?[_0x59578b]:arguments);

});

}),_0x55ffca=null;

})['promise']();

},'then':function(_0x4d3ed3,_0x17ce2b,_0x215022){
function _0x5e567f(_0x5c6a9a,_0x321faf,_0x357327,_0x3585a0){
return function(){
var _0x50cb79=this,_0x528fe8=arguments,_0xc610e0=function(){
var _0x20d2cf,_0x234557;
if(!(_0x5c6a9a<_0x5a1401)){
if(_0x20d2cf=_0x357327['apply'](_0x50cb79,_0x528fe8),_0x20d2cf===_0x321faf['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x234557=_0x20d2cf&&('object'==typeof _0x20d2cf||'function'==typeof _0x20d2cf)&&_0x20d2cf['then'],_0x278dde['isFunction'](_0x234557)?_0x3585a0?_0x234557['call'](_0x20d2cf,_0x5e567f(_0x5a1401,_0x321faf,_0x1d213c,_0x3585a0),_0x5e567f(_0x5a1401,_0x321faf,_0xa5b48b,_0x3585a0)):(_0x5a1401++,_0x234557['call'](_0x20d2cf,_0x5e567f(_0x5a1401,_0x321faf,_0x1d213c,_0x3585a0),_0x5e567f(_0x5a1401,_0x321faf,_0xa5b48b,_0x3585a0),_0x5e567f(_0x5a1401,_0x321faf,_0x1d213c,_0x321faf['notifyWith']))):(_0x357327!==_0x1d213c&&(_0x50cb79=void 0x0,_0x528fe8=[_0x20d2cf]),(_0x3585a0||_0x321faf['resolveWith'])(_0x50cb79,_0x528fe8));

}
},_0x152f8f=_0x3585a0?_0xc610e0:function(){
try{
_0xc610e0();

}catch(_0x59310d){
_0x278dde['Deferred']['exceptionHook']&&_0x278dde['Deferred']['exceptionHook'](_0x59310d,_0x152f8f['stackTrace']),_0x5c6a9a+0x1>=_0x5a1401&&(_0x357327!==_0xa5b48b&&(_0x50cb79=void 0x0,_0x528fe8=[_0x59310d]),_0x321faf['rejectWith'](_0x50cb79,_0x528fe8));

}
};
_0x5c6a9a?_0x152f8f():(_0x278dde['Deferred']['getStackHook']&&(_0x152f8f['stackTrace']=_0x278dde['Deferred']['getStackHook']()),_0x57e7ef['setTimeout'](_0x152f8f));

};

}var _0x5a1401=0x0;
return _0x278dde['Deferred'](function(_0x46864e){
_0x43d9e3[0x0][0x3]['add'](_0x5e567f(0x0,_0x46864e,_0x278dde['isFunction'](_0x215022)?_0x215022:_0x1d213c,_0x46864e['notifyWith'])),_0x43d9e3[0x1][0x3]['add'](_0x5e567f(0x0,_0x46864e,_0x278dde['isFunction'](_0x4d3ed3)?_0x4d3ed3:_0x1d213c)),_0x43d9e3[0x2][0x3]['add'](_0x5e567f(0x0,_0x46864e,_0x278dde['isFunction'](_0x17ce2b)?_0x17ce2b:_0xa5b48b));

})['promise']();

},'promise':function(_0x33ecc9){
return null!=_0x33ecc9?_0x278dde['extend'](_0x33ecc9,_0x2c7d73):_0x2c7d73;

}
},_0x143eef={

};
return _0x278dde['each'](_0x43d9e3,function(_0xb7e6d1,_0x8c1a8f){
var _0x43da1e=_0x8c1a8f[0x2],_0x29fa6e=_0x8c1a8f[0x5];
_0x2c7d73[_0x8c1a8f[0x1]]=_0x43da1e['add'],_0x29fa6e&&_0x43da1e['add'](function(){
_0x3d96e5=_0x29fa6e;

},_0x43d9e3[0x3-_0xb7e6d1][0x2]['disable'],_0x43d9e3[0x0][0x2]['lock']),_0x43da1e['add'](_0x8c1a8f[0x3]['fire']),_0x143eef[_0x8c1a8f[0x0]]=function(){
return _0x143eef[_0x8c1a8f[0x0]+'With'](this===_0x143eef?void 0x0:this,arguments),this;

},_0x143eef[_0x8c1a8f[0x0]+'With']=_0x43da1e['fireWith'];

}),_0x2c7d73['promise'](_0x143eef),_0x54f19c&&_0x54f19c['call'](_0x143eef,_0x143eef),_0x143eef;

},'when':function(_0x18ec4c){
var _0x4c1967=arguments['length'],_0x341e9e=_0x4c1967,_0x1421eb=Array(_0x341e9e),_0x38b40d=_0x2e9436['call'](arguments),_0x317487=_0x278dde['Deferred'](),_0x3cf593=function(_0x5e10b3){
return function(_0x5cbcdf){
_0x1421eb[_0x5e10b3]=this,_0x38b40d[_0x5e10b3]=0x1<arguments['length']?_0x2e9436['call'](arguments):_0x5cbcdf,--_0x4c1967||_0x317487['resolveWith'](_0x1421eb,_0x38b40d);

};

};
if(0x1>=_0x4c1967&&(_0x216bb3(_0x18ec4c,_0x317487['done'](_0x3cf593(_0x341e9e))['resolve'],_0x317487['reject'],!_0x4c1967),'pending'===_0x317487['state']()||_0x278dde['isFunction'](_0x38b40d[_0x341e9e]&&_0x38b40d[_0x341e9e]['then'])))return _0x317487['then']();
for(;
_0x341e9e--;
)_0x216bb3(_0x38b40d[_0x341e9e],_0x3cf593(_0x341e9e),_0x317487['reject']);
return _0x317487['promise']();

}
});
var _0x42b662=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x278dde['Deferred']['exceptionHook']=function(_0x15b3d5,_0x4da2be){
_0x57e7ef['console']&&_0x57e7ef['console']['warn']&&_0x15b3d5&&_0x42b662['test'](_0x15b3d5['name'])&&_0x57e7ef['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x15b3d5['message'],_0x15b3d5['stack'],_0x4da2be);

},_0x278dde['readyException']=function(_0x375ca4){
_0x57e7ef['setTimeout'](function(){
throw _0x375ca4;

});

};
var _0x373aad=_0x278dde['Deferred']();
_0x278dde['fn']['ready']=function(_0x4cc8ba){
return _0x373aad['then'](_0x4cc8ba)['catch'](function(_0x239b33){
_0x278dde['readyException'](_0x239b33);

}),this;

},_0x278dde['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x36d10f){
(!0x0===_0x36d10f?--_0x278dde['readyWait']:_0x278dde['isReady'])||(_0x278dde['isReady']=!0x0,!0x0!==_0x36d10f&&0x0<--_0x278dde['readyWait']||_0x373aad['resolveWith'](_0x184a9c,[_0x278dde]));

}
}),_0x278dde['ready']['then']=_0x373aad['then'],'complete'===_0x184a9c['readyState']||'loading'!==_0x184a9c['readyState']&&!_0x184a9c['documentElement']['doScroll']?_0x57e7ef['setTimeout'](_0x278dde['ready']):(_0x184a9c['addEventListener']('DOMContentLoaded',_0x3c5333),_0x57e7ef['addEventListener']('load',_0x3c5333));
var _0xb96008=function(_0x519a5a,_0x2547ae,_0x346c43,_0x3cf2a3,_0x88e8b6,_0x27abd5,_0x34d723){
var _0x1d0287=0x0,_0x4201fc=_0x519a5a['length'],_0x3c5c7c=null==_0x346c43;
if('object'===_0x278dde['type'](_0x346c43)){
for(_0x1d0287 in(_0x88e8b6=!0x0,_0x346c43))_0xb96008(_0x519a5a,_0x2547ae,_0x1d0287,_0x346c43[_0x1d0287],!0x0,_0x27abd5,_0x34d723);

}else{
if(void 0x0!==_0x3cf2a3&&(_0x88e8b6=!0x0,_0x278dde['isFunction'](_0x3cf2a3)||(_0x34d723=!0x0),_0x3c5c7c&&(_0x34d723?(_0x2547ae['call'](_0x519a5a,_0x3cf2a3),_0x2547ae=null):(_0x3c5c7c=_0x2547ae,_0x2547ae=function(_0x585837,_0x378f57,_0x3ba0ac){
return _0x3c5c7c['call'](_0x278dde(_0x585837),_0x3ba0ac);

})),_0x2547ae)){
for(;
_0x1d0287<_0x4201fc;
_0x1d0287++)_0x2547ae(_0x519a5a[_0x1d0287],_0x346c43,_0x34d723?_0x3cf2a3:_0x3cf2a3['call'](_0x519a5a[_0x1d0287],_0x1d0287,_0x2547ae(_0x519a5a[_0x1d0287],_0x346c43)));

}
}return _0x88e8b6?_0x519a5a:_0x3c5c7c?_0x2547ae['call'](_0x519a5a):_0x4201fc?_0x2547ae(_0x519a5a[0x0],_0x346c43):_0x27abd5;

},_0x18bf03=function(_0x316067){
return 0x1===_0x316067['nodeType']||0x9===_0x316067['nodeType']||!+_0x316067['nodeType'];

};
_0x38387c['uid']=0x1,_0x38387c['prototype']={
'cache':function(_0x350dc1){
var _0xd5806e=_0x350dc1[this['expando']];
return _0xd5806e||(_0xd5806e={

},_0x18bf03(_0x350dc1)&&(_0x350dc1['nodeType']?_0x350dc1[this['expando']]=_0xd5806e:Object['defineProperty'](_0x350dc1,this['expando'],{
'value':_0xd5806e,'configurable':!0x0
}))),_0xd5806e;

},'set':function(_0x46a384,_0x4d6360,_0xce992d){
var _0x355ed9;
_0x46a384=this['cache'](_0x46a384);
if('string'==typeof _0x4d6360)_0x46a384[_0x278dde['camelCase'](_0x4d6360)]=_0xce992d;
else{
for(_0x355ed9 in _0x4d6360)_0x46a384[_0x278dde['camelCase'](_0x355ed9)]=_0x4d6360[_0x355ed9];

}return _0x46a384;

},'get':function(_0x153467,_0x334c23){
return void 0x0===_0x334c23?this['cache'](_0x153467):_0x153467[this['expando']]&&_0x153467[this['expando']][_0x278dde['camelCase'](_0x334c23)];

},'access':function(_0x12cf6f,_0x5e436b,_0x521eba){
return void 0x0===_0x5e436b||_0x5e436b&&'string'==typeof _0x5e436b&&void 0x0===_0x521eba?this['get'](_0x12cf6f,_0x5e436b):(this['set'](_0x12cf6f,_0x5e436b,_0x521eba),void 0x0!==_0x521eba?_0x521eba:_0x5e436b);

},'remove':function(_0xbb497a,_0x46b049){
var _0x1a5c7b,_0xe515ab=_0xbb497a[this['expando']];
if(void 0x0!==_0xe515ab){
if(void 0x0!==_0x46b049){
Array['isArray'](_0x46b049)?_0x46b049=_0x46b049['map'](_0x278dde['camelCase']):(_0x46b049=_0x278dde['camelCase'](_0x46b049),_0x46b049=_0x46b049 in _0xe515ab?[_0x46b049]:_0x46b049['match'](_0x418f95)||[]);
for(_0x1a5c7b=_0x46b049['length'];
_0x1a5c7b--;
)delete _0xe515ab[_0x46b049[_0x1a5c7b]];

}(void 0x0===_0x46b049||_0x278dde['isEmptyObject'](_0xe515ab))&&(_0xbb497a['nodeType']?_0xbb497a[this['expando']]=void 0x0:delete _0xbb497a[this['expando']]);

}
},'hasData':function(_0x31bf93){
return _0x31bf93=_0x31bf93[this['expando']],void 0x0!==_0x31bf93&&!_0x278dde['isEmptyObject'](_0x31bf93);

}
};
var _0x47622b=new _0x38387c(),_0x11d00b=new _0x38387c(),_0x1fc014=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x4701bb=/[A-Z]/g;
_0x278dde['extend']({
'hasData':function(_0x4da8aa){
return _0x11d00b['hasData'](_0x4da8aa)||_0x47622b['hasData'](_0x4da8aa);

},'data':function(_0x35cc51,_0x399515,_0xdff413){
return _0x11d00b['access'](_0x35cc51,_0x399515,_0xdff413);

},'removeData':function(_0x4a0fad,_0xd731e4){
_0x11d00b['remove'](_0x4a0fad,_0xd731e4);

},'_data':function(_0xbd51ad,_0x82fe82,_0x35c6ce){
return _0x47622b['access'](_0xbd51ad,_0x82fe82,_0x35c6ce);

},'_removeData':function(_0x314a7b,_0x144781){
_0x47622b['remove'](_0x314a7b,_0x144781);

}
}),_0x278dde['fn']['extend']({
'data':function(_0x2199f3,_0x3bff8f){
var _0x11d8ce,_0x46f56d,_0x16ba60,_0x45d8fb=this[0x0],_0x57c6b7=_0x45d8fb&&_0x45d8fb['attributes'];
if(void 0x0===_0x2199f3){
if(this['length']&&(_0x16ba60=_0x11d00b['get'](_0x45d8fb),0x1===_0x45d8fb['nodeType']&&!_0x47622b['get'](_0x45d8fb,'hasDataAttrs'))){
for(_0x11d8ce=_0x57c6b7['length'];
_0x11d8ce--;
)_0x57c6b7[_0x11d8ce]&&(_0x46f56d=_0x57c6b7[_0x11d8ce]['name'],0x0===_0x46f56d['indexOf']('data-')&&(_0x46f56d=_0x278dde['camelCase'](_0x46f56d['slice'](0x5)),_0x19f4f6(_0x45d8fb,_0x46f56d,_0x16ba60[_0x46f56d])));
_0x47622b['set'](_0x45d8fb,'hasDataAttrs',!0x0);

}return _0x16ba60;

}return'object'==typeof _0x2199f3?this['each'](function(){
_0x11d00b['set'](this,_0x2199f3);

}):_0xb96008(this,function(_0x5141d0){
var _0x350731;
if(_0x45d8fb&&void 0x0===_0x5141d0){
if((_0x350731=_0x11d00b['get'](_0x45d8fb,_0x2199f3),void 0x0!==_0x350731)||(_0x350731=_0x19f4f6(_0x45d8fb,_0x2199f3),void 0x0!==_0x350731))return _0x350731;

}else this['each'](function(){
_0x11d00b['set'](this,_0x2199f3,_0x5141d0);

});

},null,_0x3bff8f,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x2c500e){
return this['each'](function(){
_0x11d00b['remove'](this,_0x2c500e);

});

}
}),_0x278dde['extend']({
'queue':function(_0x3c9470,_0x477559,_0x3f77d0){
var _0x25aba8;
if(_0x3c9470)return _0x477559=(_0x477559||'fx')+'queue',_0x25aba8=_0x47622b['get'](_0x3c9470,_0x477559),_0x3f77d0&&(!_0x25aba8||Array['isArray'](_0x3f77d0)?_0x25aba8=_0x47622b['access'](_0x3c9470,_0x477559,_0x278dde['makeArray'](_0x3f77d0)):_0x25aba8['push'](_0x3f77d0)),_0x25aba8||[];

},'dequeue':function(_0x424406,_0x509898){
_0x509898=_0x509898||'fx';
var _0x68a013=_0x278dde['queue'](_0x424406,_0x509898),_0xe7c417=_0x68a013['length'],_0x59c025=_0x68a013['shift'](),_0x1e92c3=_0x278dde['_queueHooks'](_0x424406,_0x509898),_0x2a5a28=function(){
_0x278dde['dequeue'](_0x424406,_0x509898);

};
'inprogress'===_0x59c025&&(_0x59c025=_0x68a013['shift'](),_0xe7c417--),_0x59c025&&('fx'===_0x509898&&_0x68a013['unshift']('inprogress'),delete _0x1e92c3['stop'],_0x59c025['call'](_0x424406,_0x2a5a28,_0x1e92c3)),!_0xe7c417&&_0x1e92c3&&_0x1e92c3['empty']['fire']();

},'_queueHooks':function(_0x42ac90,_0x83f974){
var _0x4e27c0=_0x83f974+'queueHooks';
return _0x47622b['get'](_0x42ac90,_0x4e27c0)||_0x47622b['access'](_0x42ac90,_0x4e27c0,{
'empty':_0x278dde['Callbacks']('once\x20memory')['add'](function(){
_0x47622b['remove'](_0x42ac90,[_0x83f974+'queue',_0x4e27c0]);

})
});

}
}),_0x278dde['fn']['extend']({
'queue':function(_0x4e6719,_0x53109d){
var _0x5bbc2=0x2;
return'string'!=typeof _0x4e6719&&(_0x53109d=_0x4e6719,_0x4e6719='fx',_0x5bbc2--),arguments['length']<_0x5bbc2?_0x278dde['queue'](this[0x0],_0x4e6719):void 0x0===_0x53109d?this:this['each'](function(){
var _0x1c194b=_0x278dde['queue'](this,_0x4e6719,_0x53109d);
_0x278dde['_queueHooks'](this,_0x4e6719),'fx'===_0x4e6719&&'inprogress'!==_0x1c194b[0x0]&&_0x278dde['dequeue'](this,_0x4e6719);

});

},'dequeue':function(_0x2cb5b0){
return this['each'](function(){
_0x278dde['dequeue'](this,_0x2cb5b0);

});

},'clearQueue':function(_0x49a72f){
return this['queue'](_0x49a72f||'fx',[]);

},'promise':function(_0x5f1890,_0x166de3){
var _0xc86cd,_0x2f6752=0x1,_0x2c61f5=_0x278dde['Deferred'](),_0x431865=this,_0x347768=this['length'],_0x44f000=function(){
--_0x2f6752||_0x2c61f5['resolveWith'](_0x431865,[_0x431865]);

};
'string'!=typeof _0x5f1890&&(_0x166de3=_0x5f1890,_0x5f1890=void 0x0);
for(_0x5f1890=_0x5f1890||'fx';
_0x347768--;
)(_0xc86cd=_0x47622b['get'](_0x431865[_0x347768],_0x5f1890+'queueHooks'))&&_0xc86cd['empty']&&(_0x2f6752++,_0xc86cd['empty']['add'](_0x44f000));
return _0x44f000(),_0x2c61f5['promise'](_0x166de3);

}
});
var _0x3ab401=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x42452b=RegExp('^(?:([+-])=|)('+_0x3ab401+')([a-z%]*)$','i'),_0x76a5c6=['Top','Right','Bottom','Left'],_0x111b97=function(_0x433a68,_0x960c16){
return _0x433a68=_0x960c16||_0x433a68,'none'===_0x433a68['style']['display']||''===_0x433a68['style']['display']&&_0x278dde['contains'](_0x433a68['ownerDocument'],_0x433a68)&&'none'===_0x278dde['css'](_0x433a68,'display');

},_0x455a99=function(_0x50b867,_0x403497,_0x5d3cee,_0x34d9b4){
var _0x10be20,_0x99ae89={

};
for(_0x10be20 in _0x403497)_0x99ae89[_0x10be20]=_0x50b867['style'][_0x10be20],_0x50b867['style'][_0x10be20]=_0x403497[_0x10be20];
_0x5d3cee=_0x5d3cee['apply'](_0x50b867,_0x34d9b4||[]);
for(_0x10be20 in _0x403497)_0x50b867['style'][_0x10be20]=_0x99ae89[_0x10be20];
return _0x5d3cee;

},_0x5edf55={

};
_0x278dde['fn']['extend']({
'show':function(){
return _0x174796(this,!0x0);

},'hide':function(){
return _0x174796(this);

},'toggle':function(_0x430556){
return'boolean'==typeof _0x430556?_0x430556?this['show']():this['hide']():this['each'](function(){
_0x111b97(this)?_0x278dde(this)['show']():_0x278dde(this)['hide']();

});

}
});
var _0x461c8b=/^(?:checkbox|radio)$/i,_0x10b8d8=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x1afb65=/^$|\/(?:java|ecma)script/i,_0x465905={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x465905['optgroup']=_0x465905['option'],_0x465905['tbody']=_0x465905['tfoot']=_0x465905['colgroup']=_0x465905['caption']=_0x465905['thead'],_0x465905['th']=_0x465905['td'];
var _0x5912b1=/<|&#?\w+;
/,_0x34548a=_0x184a9c['createDocumentFragment']()['appendChild'](_0x184a9c['createElement']('div')),_0x26cf12=_0x184a9c['createElement']('input');
_0x26cf12['setAttribute']('type','radio'),_0x26cf12['setAttribute']('checked','checked'),_0x26cf12['setAttribute']('name','t'),_0x34548a['appendChild'](_0x26cf12),_0x2374ae['checkClone']=_0x34548a['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x34548a['innerHTML']='<textarea>x</textarea>',_0x2374ae['noCloneChecked']=!!_0x34548a['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x1fdc92=_0x184a9c['documentElement'],_0x5e6031=/^key/,_0x1897fa=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x1089b3=/^([^.]*)(?:\.(.+)|)/;
_0x278dde['event']={
'global':{

},'add':function(_0x53f6b8,_0x37bfd0,_0x529db0,_0x508da9,_0x2fb363){
var _0x401d37,_0x131e87,_0x4cd8da,_0x36c079,_0x50c18e,_0x51f4f2,_0x5695c9,_0x4642e3,_0xfb09a0,_0x10c7ec;
if(_0x50c18e=_0x47622b['get'](_0x53f6b8)){
_0x529db0['handler']&&(_0x401d37=_0x529db0,_0x529db0=_0x401d37['handler'],_0x2fb363=_0x401d37['selector']),_0x2fb363&&_0x278dde['find']['matchesSelector'](_0x1fdc92,_0x2fb363),_0x529db0['guid']||(_0x529db0['guid']=_0x278dde['guid']++),(_0x36c079=_0x50c18e['events'])||(_0x36c079=_0x50c18e['events']={

}),(_0x131e87=_0x50c18e['handle'])||(_0x131e87=_0x50c18e['handle']=function(_0x3a85bf){
return'undefined'!=typeof _0x278dde&&_0x278dde['event']['triggered']!==_0x3a85bf['type']?_0x278dde['event']['dispatch']['apply'](_0x53f6b8,arguments):void 0x0;

}),_0x37bfd0=(_0x37bfd0||'')['match'](_0x418f95)||[''];
for(_0x50c18e=_0x37bfd0['length'];
_0x50c18e--;
)_0x4cd8da=_0x1089b3['exec'](_0x37bfd0[_0x50c18e])||[],_0xfb09a0=_0x10c7ec=_0x4cd8da[0x1],_0x4cd8da=(_0x4cd8da[0x2]||'')['split']('.')['sort'](),_0xfb09a0&&(_0x5695c9=_0x278dde['event']['special'][_0xfb09a0]||{

},_0xfb09a0=(_0x2fb363?_0x5695c9['delegateType']:_0x5695c9['bindType'])||_0xfb09a0,_0x5695c9=_0x278dde['event']['special'][_0xfb09a0]||{

},_0x51f4f2=_0x278dde['extend']({
'type':_0xfb09a0,'origType':_0x10c7ec,'data':_0x508da9,'handler':_0x529db0,'guid':_0x529db0['guid'],'selector':_0x2fb363,'needsContext':_0x2fb363&&_0x278dde['expr']['match']['needsContext']['test'](_0x2fb363),'namespace':_0x4cd8da['join']('.')
},_0x401d37),(_0x4642e3=_0x36c079[_0xfb09a0])||(_0x4642e3=_0x36c079[_0xfb09a0]=[],_0x4642e3['delegateCount']=0x0,_0x5695c9['setup']&&!0x1!==_0x5695c9['setup']['call'](_0x53f6b8,_0x508da9,_0x4cd8da,_0x131e87)||_0x53f6b8['addEventListener']&&_0x53f6b8['addEventListener'](_0xfb09a0,_0x131e87)),_0x5695c9['add']&&(_0x5695c9['add']['call'](_0x53f6b8,_0x51f4f2),_0x51f4f2['handler']['guid']||(_0x51f4f2['handler']['guid']=_0x529db0['guid'])),_0x2fb363?_0x4642e3['splice'](_0x4642e3['delegateCount']++,0x0,_0x51f4f2):_0x4642e3['push'](_0x51f4f2),_0x278dde['event']['global'][_0xfb09a0]=!0x0);

}
},'remove':function(_0x3535e9,_0x17a43f,_0x23433d,_0x8f7975,_0xb14715){
var _0x4382ea,_0x53b50f,_0x4c8969,_0x3443bd,_0x3adc47,_0x404d16,_0x35a611,_0x55814f,_0x42a0d9,_0x28f7f3,_0x2bb963,_0x4cd728=_0x47622b['hasData'](_0x3535e9)&&_0x47622b['get'](_0x3535e9);
if(_0x4cd728&&(_0x3443bd=_0x4cd728['events'])){
_0x17a43f=(_0x17a43f||'')['match'](_0x418f95)||[''];
for(_0x3adc47=_0x17a43f['length'];
_0x3adc47--;
)if(_0x4c8969=_0x1089b3['exec'](_0x17a43f[_0x3adc47])||[],_0x42a0d9=_0x2bb963=_0x4c8969[0x1],_0x28f7f3=(_0x4c8969[0x2]||'')['split']('.')['sort'](),_0x42a0d9){
_0x35a611=_0x278dde['event']['special'][_0x42a0d9]||{

},_0x42a0d9=(_0x8f7975?_0x35a611['delegateType']:_0x35a611['bindType'])||_0x42a0d9,_0x55814f=_0x3443bd[_0x42a0d9]||[],_0x4c8969=_0x4c8969[0x2]&&RegExp('(^|\x5c.)'+_0x28f7f3['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x53b50f=_0x4382ea=_0x55814f['length'];
_0x4382ea--;
)_0x404d16=_0x55814f[_0x4382ea],!_0xb14715&&_0x2bb963!==_0x404d16['origType']||_0x23433d&&_0x23433d['guid']!==_0x404d16['guid']||_0x4c8969&&!_0x4c8969['test'](_0x404d16['namespace'])||_0x8f7975&&_0x8f7975!==_0x404d16['selector']&&('**'!==_0x8f7975||!_0x404d16['selector'])||(_0x55814f['splice'](_0x4382ea,0x1),_0x404d16['selector']&&_0x55814f['delegateCount']--,_0x35a611['remove']&&_0x35a611['remove']['call'](_0x3535e9,_0x404d16));
_0x53b50f&&!_0x55814f['length']&&(_0x35a611['teardown']&&!0x1!==_0x35a611['teardown']['call'](_0x3535e9,_0x28f7f3,_0x4cd728['handle'])||_0x278dde['removeEvent'](_0x3535e9,_0x42a0d9,_0x4cd728['handle']),delete _0x3443bd[_0x42a0d9]);

}else{
for(_0x42a0d9 in _0x3443bd)_0x278dde['event']['remove'](_0x3535e9,_0x42a0d9+_0x17a43f[_0x3adc47],_0x23433d,_0x8f7975,!0x0);

}_0x278dde['isEmptyObject'](_0x3443bd)&&_0x47622b['remove'](_0x3535e9,'handle\x20events');

}
},'dispatch':function(_0x47cf26){
var _0x3c8cf4=_0x278dde['event']['fix'](_0x47cf26),_0x6baf44,_0x2a6d3a,_0x22fc14,_0x15a1bf,_0x25a04e,_0x5d511b,_0x36477e=Array(arguments['length']);
_0x2a6d3a=(_0x47622b['get'](this,'events')||{

})[_0x3c8cf4['type']]||[];
var _0x9db01c=_0x278dde['event']['special'][_0x3c8cf4['type']]||{

};
_0x36477e[0x0]=_0x3c8cf4;
for(_0x6baf44=0x1;
_0x6baf44<arguments['length'];
_0x6baf44++)_0x36477e[_0x6baf44]=arguments[_0x6baf44];
if(_0x3c8cf4['delegateTarget']=this,!_0x9db01c['preDispatch']||!0x1!==_0x9db01c['preDispatch']['call'](this,_0x3c8cf4)){
_0x5d511b=_0x278dde['event']['handlers']['call'](this,_0x3c8cf4,_0x2a6d3a);
for(_0x6baf44=0x0;
(_0x15a1bf=_0x5d511b[_0x6baf44++])&&!_0x3c8cf4['isPropagationStopped']();
){
_0x3c8cf4['currentTarget']=_0x15a1bf['elem'];
for(_0x2a6d3a=0x0;
(_0x25a04e=_0x15a1bf['handlers'][_0x2a6d3a++])&&!_0x3c8cf4['isImmediatePropagationStopped']();
)_0x3c8cf4['rnamespace']&&!_0x3c8cf4['rnamespace']['test'](_0x25a04e['namespace'])||(_0x3c8cf4['handleObj']=_0x25a04e,_0x3c8cf4['data']=_0x25a04e['data'],_0x22fc14=((_0x278dde['event']['special'][_0x25a04e['origType']]||{

})['handle']||_0x25a04e['handler'])['apply'](_0x15a1bf['elem'],_0x36477e),void 0x0!==_0x22fc14&&!0x1===(_0x3c8cf4['result']=_0x22fc14)&&(_0x3c8cf4['preventDefault'](),_0x3c8cf4['stopPropagation']()));

}return _0x9db01c['postDispatch']&&_0x9db01c['postDispatch']['call'](this,_0x3c8cf4),_0x3c8cf4['result'];

}
},'handlers':function(_0x4a6ff2,_0x24e858){
var _0x308229,_0x5b0d71,_0x31155f,_0xa16da2,_0x1f63a4,_0x2fe58d=[],_0x20dbaf=_0x24e858['delegateCount'],_0x2be019=_0x4a6ff2['target'];
if(_0x20dbaf&&_0x2be019['nodeType']&&!('click'===_0x4a6ff2['type']&&0x1<=_0x4a6ff2['button'])){
for(;
_0x2be019!==this;
_0x2be019=_0x2be019['parentNode']||this)if(0x1===_0x2be019['nodeType']&&('click'!==_0x4a6ff2['type']||!0x0!==_0x2be019['disabled'])){
_0xa16da2=[],_0x1f63a4={

};
for(_0x308229=0x0;
_0x308229<_0x20dbaf;
_0x308229++)_0x5b0d71=_0x24e858[_0x308229],_0x31155f=_0x5b0d71['selector']+'\x20',void 0x0===_0x1f63a4[_0x31155f]&&(_0x1f63a4[_0x31155f]=_0x5b0d71['needsContext']?-0x1<_0x278dde(_0x31155f,this)['index'](_0x2be019):_0x278dde['find'](_0x31155f,this,null,[_0x2be019])['length']),_0x1f63a4[_0x31155f]&&_0xa16da2['push'](_0x5b0d71);
_0xa16da2['length']&&_0x2fe58d['push']({
'elem':_0x2be019,'handlers':_0xa16da2
});

}
}return _0x2be019=this,_0x20dbaf<_0x24e858['length']&&_0x2fe58d['push']({
'elem':_0x2be019,'handlers':_0x24e858['slice'](_0x20dbaf)
}),_0x2fe58d;

},'addProp':function(_0x117bda,_0xb1a41b){
Object['defineProperty'](_0x278dde['Event']['prototype'],_0x117bda,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x278dde['isFunction'](_0xb1a41b)?function(){
if(this['originalEvent'])return _0xb1a41b(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x117bda];

},'set':function(_0x1c3726){
Object['defineProperty'](this,_0x117bda,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x1c3726
});

}
});

},'fix':function(_0x1ce0a8){
return _0x1ce0a8[_0x278dde['expando']]?_0x1ce0a8:new _0x278dde['Event'](_0x1ce0a8);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x1d57e1()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x1d57e1()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x547f5e(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x121a0f){
return _0x547f5e(_0x121a0f['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x298211){
void 0x0!==_0x298211['result']&&_0x298211['originalEvent']&&(_0x298211['originalEvent']['returnValue']=_0x298211['result']);

}
}
}
},_0x278dde['removeEvent']=function(_0x569f34,_0x3ba5b2,_0x1cdfd4){
_0x569f34['removeEventListener']&&_0x569f34['removeEventListener'](_0x3ba5b2,_0x1cdfd4);

},_0x278dde['Event']=function(_0x5d581b,_0x29dc95){
return this instanceof _0x278dde['Event']?(_0x5d581b&&_0x5d581b['type']?(this['originalEvent']=_0x5d581b,this['type']=_0x5d581b['type'],this['isDefaultPrevented']=_0x5d581b['defaultPrevented']||void 0x0===_0x5d581b['defaultPrevented']&&!0x1===_0x5d581b['returnValue']?_0x516dd6:_0x319521,this['target']=_0x5d581b['target']&&0x3===_0x5d581b['target']['nodeType']?_0x5d581b['target']['parentNode']:_0x5d581b['target'],this['currentTarget']=_0x5d581b['currentTarget'],this['relatedTarget']=_0x5d581b['relatedTarget']):this['type']=_0x5d581b,_0x29dc95&&_0x278dde['extend'](this,_0x29dc95),this['timeStamp']=_0x5d581b&&_0x5d581b['timeStamp']||_0x278dde['now'](),void(this[_0x278dde['expando']]=!0x0)):new _0x278dde['Event'](_0x5d581b,_0x29dc95);

},_0x278dde['Event']['prototype']={
'constructor':_0x278dde['Event'],'isDefaultPrevented':_0x319521,'isPropagationStopped':_0x319521,'isImmediatePropagationStopped':_0x319521,'isSimulated':!0x1,'preventDefault':function(){
var _0xbc024c=this['originalEvent'];
this['isDefaultPrevented']=_0x516dd6,_0xbc024c&&!this['isSimulated']&&_0xbc024c['preventDefault']();

},'stopPropagation':function(){
var _0x172b79=this['originalEvent'];
this['isPropagationStopped']=_0x516dd6,_0x172b79&&!this['isSimulated']&&_0x172b79['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x1c0521=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x516dd6,_0x1c0521&&!this['isSimulated']&&_0x1c0521['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x278dde['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x17f8fb){
var _0x26fc13=_0x17f8fb['button'];
return null==_0x17f8fb['which']&&_0x5e6031['test'](_0x17f8fb['type'])?null!=_0x17f8fb['charCode']?_0x17f8fb['charCode']:_0x17f8fb['keyCode']:!_0x17f8fb['which']&&void 0x0!==_0x26fc13&&_0x1897fa['test'](_0x17f8fb['type'])?0x1&_0x26fc13?0x1:0x2&_0x26fc13?0x3:0x4&_0x26fc13?0x2:0x0:_0x17f8fb['which'];

}
},_0x278dde['event']['addProp']),_0x278dde['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x47083b,_0x502116){
_0x278dde['event']['special'][_0x47083b]={
'delegateType':_0x502116,'bindType':_0x502116,'handle':function(_0x423549){
var _0x5071ea,_0x5cc32b=_0x423549['relatedTarget'],_0x2c07f7=_0x423549['handleObj'];
return _0x5cc32b&&(_0x5cc32b===this||_0x278dde['contains'](this,_0x5cc32b))||(_0x423549['type']=_0x2c07f7['origType'],_0x5071ea=_0x2c07f7['handler']['apply'](this,arguments),_0x423549['type']=_0x502116),_0x5071ea;

}
};

}),_0x278dde['fn']['extend']({
'on':function(_0x282fa2,_0x5ec610,_0x102196,_0x180ce5){
return _0x5b654b(this,_0x282fa2,_0x5ec610,_0x102196,_0x180ce5);

},'one':function(_0x410b61,_0x9fa28d,_0x1833bf,_0x5748ef){
return _0x5b654b(this,_0x410b61,_0x9fa28d,_0x1833bf,_0x5748ef,0x1);

},'off':function(_0x1807b6,_0xe65f97,_0x52e668){
var _0x1a0cfe,_0x28f63e;
if(_0x1807b6&&_0x1807b6['preventDefault']&&_0x1807b6['handleObj'])return _0x1a0cfe=_0x1807b6['handleObj'],_0x278dde(_0x1807b6['delegateTarget'])['off'](_0x1a0cfe['namespace']?_0x1a0cfe['origType']+'.'+_0x1a0cfe['namespace']:_0x1a0cfe['origType'],_0x1a0cfe['selector'],_0x1a0cfe['handler']),this;
if('object'==typeof _0x1807b6){
for(_0x28f63e in _0x1807b6)this['off'](_0x28f63e,_0xe65f97,_0x1807b6[_0x28f63e]);
return this;

}return!0x1!==_0xe65f97&&'function'!=typeof _0xe65f97||(_0x52e668=_0xe65f97,_0xe65f97=void 0x0),!0x1===_0x52e668&&(_0x52e668=_0x319521),this['each'](function(){
_0x278dde['event']['remove'](this,_0x1807b6,_0x52e668,_0xe65f97);

});

}
});
var _0x43b426=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x1001e0=/<script|<style|<link/i,_0x491958=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x248979=/^true\/(.*)/,_0x54a4c8=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x278dde['extend']({
'htmlPrefilter':function(_0x3c3a4d){
return _0x3c3a4d['replace'](_0x43b426,'<$1></$2>');

},'clone':function(_0x4e8b42,_0x3c12ec,_0x21a838){
var _0x4f12d1,_0x59059b,_0x3d0ad7,_0x3736e8,_0x5acd8a=_0x4e8b42['cloneNode'](!0x0),_0x2ffbb9=_0x278dde['contains'](_0x4e8b42['ownerDocument'],_0x4e8b42);
if(!_0x2374ae['noCloneChecked']&&!(0x1!==_0x4e8b42['nodeType']&&0xb!==_0x4e8b42['nodeType']||_0x278dde['isXMLDoc'](_0x4e8b42))){
_0x3736e8=_0xac07da(_0x5acd8a),_0x3d0ad7=_0xac07da(_0x4e8b42),_0x4f12d1=0x0;
for(_0x59059b=_0x3d0ad7['length'];
_0x4f12d1<_0x59059b;
_0x4f12d1++){
var _0x40ffdd=_0x3d0ad7[_0x4f12d1],_0x31a663=_0x3736e8[_0x4f12d1],_0x1fcd8f=_0x31a663['nodeName']['toLowerCase']();
'input'===_0x1fcd8f&&_0x461c8b['test'](_0x40ffdd['type'])?_0x31a663['checked']=_0x40ffdd['checked']:'input'!==_0x1fcd8f&&'textarea'!==_0x1fcd8f||(_0x31a663['defaultValue']=_0x40ffdd['defaultValue']);

}
}if(_0x3c12ec){
if(_0x21a838){
_0x3d0ad7=_0x3d0ad7||_0xac07da(_0x4e8b42),_0x3736e8=_0x3736e8||_0xac07da(_0x5acd8a),_0x4f12d1=0x0;
for(_0x59059b=_0x3d0ad7['length'];
_0x4f12d1<_0x59059b;
_0x4f12d1++)_0x389858(_0x3d0ad7[_0x4f12d1],_0x3736e8[_0x4f12d1]);

}else _0x389858(_0x4e8b42,_0x5acd8a);

}return _0x3736e8=_0xac07da(_0x5acd8a,'script'),0x0<_0x3736e8['length']&&_0x31c24b(_0x3736e8,!_0x2ffbb9&&_0xac07da(_0x4e8b42,'script')),_0x5acd8a;

},'cleanData':function(_0x455f6d){
for(var _0x520c94,_0x276aeb,_0x3820f8,_0x256417=_0x278dde['event']['special'],_0x5522b5=0x0;
void 0x0!==(_0x276aeb=_0x455f6d[_0x5522b5]);
_0x5522b5++)if(_0x18bf03(_0x276aeb)){
if(_0x520c94=_0x276aeb[_0x47622b['expando']]){
if(_0x520c94['events']){
for(_0x3820f8 in _0x520c94['events'])_0x256417[_0x3820f8]?_0x278dde['event']['remove'](_0x276aeb,_0x3820f8):_0x278dde['removeEvent'](_0x276aeb,_0x3820f8,_0x520c94['handle']);

}_0x276aeb[_0x47622b['expando']]=void 0x0;

}_0x276aeb[_0x11d00b['expando']]&&(_0x276aeb[_0x11d00b['expando']]=void 0x0);

}
}
}),_0x278dde['fn']['extend']({
'detach':function(_0x59fcf9){
return _0x24881a(this,_0x59fcf9,!0x0);

},'remove':function(_0x367209){
return _0x24881a(this,_0x367209);

},'text':function(_0x21102c){
return _0xb96008(this,function(_0x320fc1){
return void 0x0===_0x320fc1?_0x278dde['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x320fc1);

});

},null,_0x21102c,arguments['length']);

},'append':function(){
return _0x4ec866(this,arguments,function(_0xc71f4b){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0xd724a7(this,_0xc71f4b)['appendChild'](_0xc71f4b);

});

},'prepend':function(){
return _0x4ec866(this,arguments,function(_0x52dfd3){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x10cca5=_0xd724a7(this,_0x52dfd3);
_0x10cca5['insertBefore'](_0x52dfd3,_0x10cca5['firstChild']);

}
});

},'before':function(){
return _0x4ec866(this,arguments,function(_0x47c623){
this['parentNode']&&this['parentNode']['insertBefore'](_0x47c623,this);

});

},'after':function(){
return _0x4ec866(this,arguments,function(_0x47f080){
this['parentNode']&&this['parentNode']['insertBefore'](_0x47f080,this['nextSibling']);

});

},'empty':function(){
for(var _0x5693e0,_0x2621ad=0x0;
null!=(_0x5693e0=this[_0x2621ad]);
_0x2621ad++)0x1===_0x5693e0['nodeType']&&(_0x278dde['cleanData'](_0xac07da(_0x5693e0,!0x1)),_0x5693e0['textContent']='');
return this;

},'clone':function(_0x3cfd18,_0x64d764){
return _0x3cfd18=null!=_0x3cfd18&&_0x3cfd18,_0x64d764=null==_0x64d764?_0x3cfd18:_0x64d764,this['map'](function(){
return _0x278dde['clone'](this,_0x3cfd18,_0x64d764);

});

},'html':function(_0x5f553f){
return _0xb96008(this,function(_0x2e45f9){
var _0x1a26cf=this[0x0]||{

},_0x27a905=0x0,_0x36d0a8=this['length'];
if(void 0x0===_0x2e45f9&&0x1===_0x1a26cf['nodeType'])return _0x1a26cf['innerHTML'];
if('string'==typeof _0x2e45f9&&!_0x1001e0['test'](_0x2e45f9)&&!_0x465905[(_0x10b8d8['exec'](_0x2e45f9)||['',''])[0x1]['toLowerCase']()]){
_0x2e45f9=_0x278dde['htmlPrefilter'](_0x2e45f9);
try{
for(;
_0x27a905<_0x36d0a8;
_0x27a905++)_0x1a26cf=this[_0x27a905]||{

},0x1===_0x1a26cf['nodeType']&&(_0x278dde['cleanData'](_0xac07da(_0x1a26cf,!0x1)),_0x1a26cf['innerHTML']=_0x2e45f9);
_0x1a26cf=0x0;

}catch(_0x4d432d){

}
}_0x1a26cf&&this['empty']()['append'](_0x2e45f9);

},null,_0x5f553f,arguments['length']);

},'replaceWith':function(){
var _0x2ad038=[];
return _0x4ec866(this,arguments,function(_0x2ea74e){
var _0x3c1308=this['parentNode'];
0x0>_0x278dde['inArray'](this,_0x2ad038)&&(_0x278dde['cleanData'](_0xac07da(this)),_0x3c1308&&_0x3c1308['replaceChild'](_0x2ea74e,this));

},_0x2ad038);

}
}),_0x278dde['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x5c2c1e,_0x192ed1){
_0x278dde['fn'][_0x5c2c1e]=function(_0x3b8267){
for(var _0xfe2dda=[],_0x4d7a1d=_0x278dde(_0x3b8267),_0x59897=_0x4d7a1d['length']-0x1,_0x120d55=0x0;
_0x120d55<=_0x59897;
_0x120d55++)_0x3b8267=_0x120d55===_0x59897?this:this['clone'](!0x0),_0x278dde(_0x4d7a1d[_0x120d55])[_0x192ed1](_0x3b8267),_0x1160ba['apply'](_0xfe2dda,_0x3b8267['get']());
return this['pushStack'](_0xfe2dda);

};

});
var _0x1e11ae=/^margin/,_0x4f29fb=RegExp('^('+_0x3ab401+')(?!px)[a-z%]+$','i'),_0x58f225=function(_0x3950e6){
var _0x23d274=_0x3950e6['ownerDocument']['defaultView'];
return _0x23d274&&_0x23d274['opener']||(_0x23d274=_0x57e7ef),_0x23d274['getComputedStyle'](_0x3950e6);

},_0x5c1b56=function(){
if(_0x5b3c63){
_0x5b3c63['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x5b3c63['innerHTML']='',_0x1fdc92['appendChild'](_0x17d7dc);
var _0x2b6414=_0x57e7ef['getComputedStyle'](_0x5b3c63);
_0x2d48ef='1%'!==_0x2b6414['top'],_0x3cd19a='2px'===_0x2b6414['marginLeft'],_0x6798c1='4px'===_0x2b6414['width'],_0x5b3c63['style']['marginRight']='50%',_0x4c68aa='4px'===_0x2b6414['marginRight'],_0x1fdc92['removeChild'](_0x17d7dc),_0x5b3c63=null;

}
},_0x2d48ef,_0x6798c1,_0x4c68aa,_0x3cd19a,_0x17d7dc=_0x184a9c['createElement']('div'),_0x5b3c63=_0x184a9c['createElement']('div');
_0x5b3c63['style']&&(_0x5b3c63['style']['backgroundClip']='content-box',_0x5b3c63['cloneNode'](!0x0)['style']['backgroundClip']='',_0x2374ae['clearCloneStyle']='content-box'===_0x5b3c63['style']['backgroundClip'],_0x17d7dc['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x17d7dc['appendChild'](_0x5b3c63),_0x278dde['extend'](_0x2374ae,{
'pixelPosition':function(){
return _0x5c1b56(),_0x2d48ef;

},'boxSizingReliable':function(){
return _0x5c1b56(),_0x6798c1;

},'pixelMarginRight':function(){
return _0x5c1b56(),_0x4c68aa;

},'reliableMarginLeft':function(){
return _0x5c1b56(),_0x3cd19a;

}
})),!0x0;
var _0x2b9944=/^(none|table(?!-c[ea]).+)/,_0x50c9ab=/^--/,_0x57b863={
'position':'absolute','visibility':'hidden','display':'block'
},_0x5e5a15={
'letterSpacing':'0','fontWeight':'400'
},_0x4148e9=['Webkit','Moz','ms'],_0x5d06ab=_0x184a9c['createElement']('div')['style'];
_0x278dde['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x38c5c1,_0x409bf5){
if(_0x409bf5){
var _0x5cba39=_0x3ac804(_0x38c5c1,'opacity');
return''===_0x5cba39?'1':_0x5cba39;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x3fb99e,_0x1b3b4b,_0x39d3ae,_0x2b7efa){
if(_0x3fb99e&&0x3!==_0x3fb99e['nodeType']&&0x8!==_0x3fb99e['nodeType']&&_0x3fb99e['style']){
var _0x2c1e4e,_0x313480,_0x204abb,_0x365fc7=_0x278dde['camelCase'](_0x1b3b4b),_0x1eae41=_0x50c9ab['test'](_0x1b3b4b),_0x3d096e=_0x3fb99e['style'];
return _0x1eae41||(_0x1b3b4b=_0x5358d1(_0x365fc7)),_0x204abb=_0x278dde['cssHooks'][_0x1b3b4b]||_0x278dde['cssHooks'][_0x365fc7],void 0x0===_0x39d3ae?_0x204abb&&'get'in _0x204abb&&void 0x0!==(_0x2c1e4e=_0x204abb['get'](_0x3fb99e,!0x1,_0x2b7efa))?_0x2c1e4e:_0x3d096e[_0x1b3b4b]:(_0x313480=typeof _0x39d3ae,'string'===_0x313480&&(_0x2c1e4e=_0x42452b['exec'](_0x39d3ae))&&_0x2c1e4e[0x1]&&(_0x39d3ae=_0x5911ec(_0x3fb99e,_0x1b3b4b,_0x2c1e4e),_0x313480='number'),null!=_0x39d3ae&&_0x39d3ae===_0x39d3ae&&('number'===_0x313480&&(_0x39d3ae+=_0x2c1e4e&&_0x2c1e4e[0x3]||(_0x278dde['cssNumber'][_0x365fc7]?'':'px')),_0x2374ae['clearCloneStyle']||''!==_0x39d3ae||0x0!==_0x1b3b4b['indexOf']('background')||(_0x3d096e[_0x1b3b4b]='inherit'),_0x204abb&&'set'in _0x204abb&&void 0x0===(_0x39d3ae=_0x204abb['set'](_0x3fb99e,_0x39d3ae,_0x2b7efa))||(_0x1eae41?_0x3d096e['setProperty'](_0x1b3b4b,_0x39d3ae):_0x3d096e[_0x1b3b4b]=_0x39d3ae)),void 0x0);

}
},'css':function(_0x91014,_0x346ae7,_0x263ab3,_0x4ca081){
var _0xf5310,_0x50f061,_0x210217,_0x19d3d9=_0x278dde['camelCase'](_0x346ae7);
return _0x50c9ab['test'](_0x346ae7)||(_0x346ae7=_0x5358d1(_0x19d3d9)),_0x210217=_0x278dde['cssHooks'][_0x346ae7]||_0x278dde['cssHooks'][_0x19d3d9],_0x210217&&'get'in _0x210217&&(_0xf5310=_0x210217['get'](_0x91014,!0x0,_0x263ab3)),void 0x0===_0xf5310&&(_0xf5310=_0x3ac804(_0x91014,_0x346ae7,_0x4ca081)),'normal'===_0xf5310&&_0x346ae7 in _0x5e5a15&&(_0xf5310=_0x5e5a15[_0x346ae7]),''===_0x263ab3||_0x263ab3?(_0x50f061=parseFloat(_0xf5310),!0x0===_0x263ab3||isFinite(_0x50f061)?_0x50f061||0x0:_0xf5310):_0xf5310;

}
}),_0x278dde['each'](['height','width'],function(_0x4581b2,_0x29ca8c){
_0x278dde['cssHooks'][_0x29ca8c]={
'get':function(_0x332eea,_0x5a9c10,_0x5e8287){
if(_0x5a9c10)return!_0x2b9944['test'](_0x278dde['css'](_0x332eea,'display'))||_0x332eea['getClientRects']()['length']&&_0x332eea['getBoundingClientRect']()['width']?_0x481cc5(_0x332eea,_0x29ca8c,_0x5e8287):_0x455a99(_0x332eea,_0x57b863,function(){
return _0x481cc5(_0x332eea,_0x29ca8c,_0x5e8287);

});

},'set':function(_0x45e2ca,_0x3c42f7,_0x2744a2){
var _0x5d8a55,_0x36ed5c=_0x2744a2&&_0x58f225(_0x45e2ca);
return _0x2744a2=_0x2744a2&&_0x57c02d(_0x45e2ca,_0x29ca8c,_0x2744a2,'border-box'===_0x278dde['css'](_0x45e2ca,'boxSizing',!0x1,_0x36ed5c),_0x36ed5c),(_0x2744a2&&(_0x5d8a55=_0x42452b['exec'](_0x3c42f7))&&'px'!==(_0x5d8a55[0x3]||'px')&&(_0x45e2ca['style'][_0x29ca8c]=_0x3c42f7,_0x3c42f7=_0x278dde['css'](_0x45e2ca,_0x29ca8c)),_0x41a833(_0x45e2ca,_0x3c42f7,_0x2744a2));

}
};

}),_0x278dde['cssHooks']['marginLeft']=_0x218884(_0x2374ae['reliableMarginLeft'],function(_0x30db22,_0xbce74f){
if(_0xbce74f)return(parseFloat(_0x3ac804(_0x30db22,'marginLeft'))||_0x30db22['getBoundingClientRect']()['left']-_0x455a99(_0x30db22,{
'marginLeft':0x0
},function(){
return _0x30db22['getBoundingClientRect']()['left'];

}))+'px';

}),_0x278dde['each']({
'margin':'','padding':'','border':'Width'
},function(_0x33a5a,_0xdd58c2){
_0x278dde['cssHooks'][_0x33a5a+_0xdd58c2]={
'expand':function(_0x11f3e5){
var _0x7e9ffe=0x0,_0x26478e={

};
for(_0x11f3e5='string'==typeof _0x11f3e5?_0x11f3e5['split']('\x20'):[_0x11f3e5];
0x4>_0x7e9ffe;
_0x7e9ffe++)_0x26478e[_0x33a5a+_0x76a5c6[_0x7e9ffe]+_0xdd58c2]=_0x11f3e5[_0x7e9ffe]||_0x11f3e5[_0x7e9ffe-0x2]||_0x11f3e5[0x0];
return _0x26478e;

}
},_0x1e11ae['test'](_0x33a5a)||(_0x278dde['cssHooks'][_0x33a5a+_0xdd58c2]['set']=_0x41a833);

}),_0x278dde['fn']['extend']({
'css':function(_0x44d172,_0x3dfbea){
return _0xb96008(this,function(_0x5b9f29,_0x55a8a2,_0x4ab27e){
var _0x437e15,_0x508d22={

},_0x4f575c=0x0;
if(Array['isArray'](_0x55a8a2)){
_0x4ab27e=_0x58f225(_0x5b9f29);
for(_0x437e15=_0x55a8a2['length'];
_0x4f575c<_0x437e15;
_0x4f575c++)_0x508d22[_0x55a8a2[_0x4f575c]]=_0x278dde['css'](_0x5b9f29,_0x55a8a2[_0x4f575c],!0x1,_0x4ab27e);
return _0x508d22;

}return void 0x0!==_0x4ab27e?_0x278dde['style'](_0x5b9f29,_0x55a8a2,_0x4ab27e):_0x278dde['css'](_0x5b9f29,_0x55a8a2);

},_0x44d172,_0x3dfbea,0x1<arguments['length']);

}
}),_0x278dde['Tween']=_0xf1c49e,_0xf1c49e['prototype']={
'constructor':_0xf1c49e,'init':function(_0x1d507a,_0x5a3b08,_0x5e7280,_0x2399b1,_0x56dc75,_0x20285e){
this['elem']=_0x1d507a,this['prop']=_0x5e7280,this['easing']=_0x56dc75||_0x278dde['easing']['_default'],this['options']=_0x5a3b08,this['start']=this['now']=this['cur'](),this['end']=_0x2399b1,this['unit']=_0x20285e||(_0x278dde['cssNumber'][_0x5e7280]?'':'px');

},'cur':function(){
var _0x39ba33=_0xf1c49e['propHooks'][this['prop']];
return _0x39ba33&&_0x39ba33['get']?_0x39ba33['get'](this):_0xf1c49e['propHooks']['_default']['get'](this);

},'run':function(_0x44a53a){
var _0x7a8c2a,_0x24cfae=_0xf1c49e['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x7a8c2a=_0x278dde['easing'][this['easing']](_0x44a53a,this['options']['duration']*_0x44a53a,0x0,0x1,this['options']['duration']):this['pos']=_0x7a8c2a=_0x44a53a,this['now']=(this['end']-this['start'])*_0x7a8c2a+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x24cfae&&_0x24cfae['set']?_0x24cfae['set'](this):_0xf1c49e['propHooks']['_default']['set'](this),this;

}
},_0xf1c49e['prototype']['init']['prototype']=_0xf1c49e['prototype'],_0xf1c49e['propHooks']={
'_default':{
'get':function(_0x44a918){
var _0x1794c2;
return 0x1!==_0x44a918['elem']['nodeType']||null!=_0x44a918['elem'][_0x44a918['prop']]&&null==_0x44a918['elem']['style'][_0x44a918['prop']]?_0x44a918['elem'][_0x44a918['prop']]:(_0x1794c2=_0x278dde['css'](_0x44a918['elem'],_0x44a918['prop'],''),_0x1794c2&&'auto'!==_0x1794c2?_0x1794c2:0x0);

},'set':function(_0x31666a){
_0x278dde['fx']['step'][_0x31666a['prop']]?_0x278dde['fx']['step'][_0x31666a['prop']](_0x31666a):0x1!==_0x31666a['elem']['nodeType']||null==_0x31666a['elem']['style'][_0x278dde['cssProps'][_0x31666a['prop']]]&&!_0x278dde['cssHooks'][_0x31666a['prop']]?_0x31666a['elem'][_0x31666a['prop']]=_0x31666a['now']:_0x278dde['style'](_0x31666a['elem'],_0x31666a['prop'],_0x31666a['now']+_0x31666a['unit']);

}
}
},_0xf1c49e['propHooks']['scrollTop']=_0xf1c49e['propHooks']['scrollLeft']={
'set':function(_0x497d08){
_0x497d08['elem']['nodeType']&&_0x497d08['elem']['parentNode']&&(_0x497d08['elem'][_0x497d08['prop']]=_0x497d08['now']);

}
},_0x278dde['easing']={
'linear':function(_0x16423e){
return _0x16423e;

},'swing':function(_0x40ead1){
return 0.5-Math['cos'](_0x40ead1*Math['PI'])/0x2;

},'_default':'swing'
},_0x278dde['fx']=_0xf1c49e['prototype']['init'],_0x278dde['fx']['step']={

};
var _0x150caa,_0x263770,_0x404233=/^(?:toggle|show|hide)$/,_0x5127d5=/queueHooks$/;
_0x278dde['Animation']=_0x278dde['extend'](_0x592cba,{
'tweeners':{
'*':[function(_0x4c8649,_0x2ee8d3){
var _0x49b67c=this['createTween'](_0x4c8649,_0x2ee8d3);
return _0x5911ec(_0x49b67c['elem'],_0x4c8649,_0x42452b['exec'](_0x2ee8d3),_0x49b67c),_0x49b67c;

}]
},'tweener':function(_0x43c931,_0x3d9bc5){
_0x278dde['isFunction'](_0x43c931)?(_0x3d9bc5=_0x43c931,_0x43c931=['*']):_0x43c931=_0x43c931['match'](_0x418f95);
for(var _0x39fcc9,_0x51f4c5=0x0,_0x7f3c66=_0x43c931['length'];
_0x51f4c5<_0x7f3c66;
_0x51f4c5++)_0x39fcc9=_0x43c931[_0x51f4c5],_0x592cba['tweeners'][_0x39fcc9]=_0x592cba['tweeners'][_0x39fcc9]||[],_0x592cba['tweeners'][_0x39fcc9]['unshift'](_0x3d9bc5);

},'prefilters':[function(_0x162117,_0x5179a7,_0x2f3a83){
var _0x24cbf0,_0x4eaecf,_0x1c75a5,_0x25a766,_0x5a78f1,_0x5f4540,_0x222ef7,_0x18ff05,_0x2f128a='width'in _0x5179a7||'height'in _0x5179a7,_0x3c5991=this,_0x3a3a82={

},_0x5f58fb=_0x162117['style'],_0x3ad78f=_0x162117['nodeType']&&_0x111b97(_0x162117),_0x59943d=_0x47622b['get'](_0x162117,'fxshow');
_0x2f3a83['queue']||(_0x25a766=_0x278dde['_queueHooks'](_0x162117,'fx'),null==_0x25a766['unqueued']&&(_0x25a766['unqueued']=0x0,_0x5a78f1=_0x25a766['empty']['fire'],_0x25a766['empty']['fire']=function(){
_0x25a766['unqueued']||_0x5a78f1();

}),_0x25a766['unqueued']++,_0x3c5991['always'](function(){
_0x3c5991['always'](function(){
_0x25a766['unqueued']--,_0x278dde['queue'](_0x162117,'fx')['length']||_0x25a766['empty']['fire']();

});

}));
for(_0x24cbf0 in _0x5179a7)if(_0x4eaecf=_0x5179a7[_0x24cbf0],_0x404233['test'](_0x4eaecf)){
if(delete _0x5179a7[_0x24cbf0],_0x1c75a5=_0x1c75a5||'toggle'===_0x4eaecf,_0x4eaecf===(_0x3ad78f?'hide':'show')){
if('show'!==_0x4eaecf||!_0x59943d||void 0x0===_0x59943d[_0x24cbf0])continue;
_0x3ad78f=!0x0;

}_0x3a3a82[_0x24cbf0]=_0x59943d&&_0x59943d[_0x24cbf0]||_0x278dde['style'](_0x162117,_0x24cbf0);

}if(_0x5f4540=!_0x278dde['isEmptyObject'](_0x5179a7),_0x5f4540||!_0x278dde['isEmptyObject'](_0x3a3a82)){
for(_0x24cbf0 in(_0x2f128a&&0x1===_0x162117['nodeType']&&(_0x2f3a83['overflow']=[_0x5f58fb['overflow'],_0x5f58fb['overflowX'],_0x5f58fb['overflowY']],_0x222ef7=_0x59943d&&_0x59943d['display'],null==_0x222ef7&&(_0x222ef7=_0x47622b['get'](_0x162117,'display')),_0x18ff05=_0x278dde['css'](_0x162117,'display'),'none'===_0x18ff05&&(_0x222ef7?_0x18ff05=_0x222ef7:(_0x174796([_0x162117],!0x0),_0x222ef7=_0x162117['style']['display']||_0x222ef7,_0x18ff05=_0x278dde['css'](_0x162117,'display'),_0x174796([_0x162117]))),('inline'===_0x18ff05||'inline-block'===_0x18ff05&&null!=_0x222ef7)&&'none'===_0x278dde['css'](_0x162117,'float')&&(_0x5f4540||(_0x3c5991['done'](function(){
_0x5f58fb['display']=_0x222ef7;

}),null==_0x222ef7&&(_0x18ff05=_0x5f58fb['display'],_0x222ef7='none'===_0x18ff05?'':_0x18ff05)),_0x5f58fb['display']='inline-block')),_0x2f3a83['overflow']&&(_0x5f58fb['overflow']='hidden',_0x3c5991['always'](function(){
_0x5f58fb['overflow']=_0x2f3a83['overflow'][0x0],_0x5f58fb['overflowX']=_0x2f3a83['overflow'][0x1],_0x5f58fb['overflowY']=_0x2f3a83['overflow'][0x2];

})),_0x5f4540=!0x1,_0x3a3a82))_0x5f4540||(_0x59943d?'hidden'in _0x59943d&&(_0x3ad78f=_0x59943d['hidden']):_0x59943d=_0x47622b['access'](_0x162117,'fxshow',{
'display':_0x222ef7
}),_0x1c75a5&&(_0x59943d['hidden']=!_0x3ad78f),_0x3ad78f&&_0x174796([_0x162117],!0x0),_0x3c5991['done'](function(){
_0x3ad78f||_0x174796([_0x162117]),_0x47622b['remove'](_0x162117,'fxshow');
for(_0x24cbf0 in _0x3a3a82)_0x278dde['style'](_0x162117,_0x24cbf0,_0x3a3a82[_0x24cbf0]);

})),_0x5f4540=_0x433dd4(_0x3ad78f?_0x59943d[_0x24cbf0]:0x0,_0x24cbf0,_0x3c5991),_0x24cbf0 in _0x59943d||(_0x59943d[_0x24cbf0]=_0x5f4540['start'],_0x3ad78f&&(_0x5f4540['end']=_0x5f4540['start'],_0x5f4540['start']=0x0));

}
}],'prefilter':function(_0x551c09,_0x339d67){
_0x339d67?_0x592cba['prefilters']['unshift'](_0x551c09):_0x592cba['prefilters']['push'](_0x551c09);

}
}),_0x278dde['speed']=function(_0x2b05cd,_0x5025df,_0x12e4f8){
var _0x2f32a5=_0x2b05cd&&'object'==typeof _0x2b05cd?_0x278dde['extend']({

},_0x2b05cd):{
'complete':_0x12e4f8||!_0x12e4f8&&_0x5025df||_0x278dde['isFunction'](_0x2b05cd)&&_0x2b05cd,'duration':_0x2b05cd,'easing':_0x12e4f8&&_0x5025df||_0x5025df&&!_0x278dde['isFunction'](_0x5025df)&&_0x5025df
};
return _0x278dde['fx']['off']?_0x2f32a5['duration']=0x0:'number'!=typeof _0x2f32a5['duration']&&(_0x2f32a5['duration']in _0x278dde['fx']['speeds']?_0x2f32a5['duration']=_0x278dde['fx']['speeds'][_0x2f32a5['duration']]:_0x2f32a5['duration']=_0x278dde['fx']['speeds']['_default']),null!=_0x2f32a5['queue']&&!0x0!==_0x2f32a5['queue']||(_0x2f32a5['queue']='fx'),_0x2f32a5['old']=_0x2f32a5['complete'],_0x2f32a5['complete']=function(){
_0x278dde['isFunction'](_0x2f32a5['old'])&&_0x2f32a5['old']['call'](this),_0x2f32a5['queue']&&_0x278dde['dequeue'](this,_0x2f32a5['queue']);

},_0x2f32a5;

},_0x278dde['fn']['extend']({
'fadeTo':function(_0x476a94,_0x37da30,_0x181adf,_0x5c9478){
return this['filter'](_0x111b97)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x37da30
},_0x476a94,_0x181adf,_0x5c9478);

},'animate':function(_0xa75780,_0x4944b8,_0x1c9b82,_0x199b7a){
var _0x4c34be=_0x278dde['isEmptyObject'](_0xa75780),_0x118113=_0x278dde['speed'](_0x4944b8,_0x1c9b82,_0x199b7a);
return _0x4944b8=function(){
var _0x494987=_0x592cba(this,_0x278dde['extend']({

},_0xa75780),_0x118113);
(_0x4c34be||_0x47622b['get'](this,'finish'))&&_0x494987['stop'](!0x0);

},(_0x4944b8['finish']=_0x4944b8,_0x4c34be||!0x1===_0x118113['queue']?this['each'](_0x4944b8):this['queue'](_0x118113['queue'],_0x4944b8));

},'stop':function(_0x576f75,_0x6cc6a8,_0x1f9913){
var _0x276801=function(_0x2f9667){
var _0x33ba1f=_0x2f9667['stop'];
delete _0x2f9667['stop'],_0x33ba1f(_0x1f9913);

};
return'string'!=typeof _0x576f75&&(_0x1f9913=_0x6cc6a8,_0x6cc6a8=_0x576f75,_0x576f75=void 0x0),_0x6cc6a8&&!0x1!==_0x576f75&&this['queue'](_0x576f75||'fx',[]),this['each'](function(){
var _0x52c262=!0x0,_0x225743=null!=_0x576f75&&_0x576f75+'queueHooks',_0x23c493=_0x278dde['timers'],_0x10376c=_0x47622b['get'](this);
if(_0x225743)_0x10376c[_0x225743]&&_0x10376c[_0x225743]['stop']&&_0x276801(_0x10376c[_0x225743]);
else{
for(_0x225743 in _0x10376c)_0x10376c[_0x225743]&&_0x10376c[_0x225743]['stop']&&_0x5127d5['test'](_0x225743)&&_0x276801(_0x10376c[_0x225743]);

}for(_0x225743=_0x23c493['length'];
_0x225743--;
)_0x23c493[_0x225743]['elem']!==this||null!=_0x576f75&&_0x23c493[_0x225743]['queue']!==_0x576f75||(_0x23c493[_0x225743]['anim']['stop'](_0x1f9913),_0x52c262=!0x1,_0x23c493['splice'](_0x225743,0x1));
!_0x52c262&&_0x1f9913||_0x278dde['dequeue'](this,_0x576f75);

});

},'finish':function(_0x3cea02){
return!0x1!==_0x3cea02&&(_0x3cea02=_0x3cea02||'fx'),this['each'](function(){
var _0x53c5ad,_0x30ad4d=_0x47622b['get'](this),_0x53e9ca=_0x30ad4d[_0x3cea02+'queue'];
_0x53c5ad=_0x30ad4d[_0x3cea02+'queueHooks'];
var _0x180f87=_0x278dde['timers'],_0x202f86=_0x53e9ca?_0x53e9ca['length']:0x0;
_0x30ad4d['finish']=!0x0,_0x278dde['queue'](this,_0x3cea02,[]),_0x53c5ad&&_0x53c5ad['stop']&&_0x53c5ad['stop']['call'](this,!0x0);
for(_0x53c5ad=_0x180f87['length'];
_0x53c5ad--;
)_0x180f87[_0x53c5ad]['elem']===this&&_0x180f87[_0x53c5ad]['queue']===_0x3cea02&&(_0x180f87[_0x53c5ad]['anim']['stop'](!0x0),_0x180f87['splice'](_0x53c5ad,0x1));
for(_0x53c5ad=0x0;
_0x53c5ad<_0x202f86;
_0x53c5ad++)_0x53e9ca[_0x53c5ad]&&_0x53e9ca[_0x53c5ad]['finish']&&_0x53e9ca[_0x53c5ad]['finish']['call'](this);
delete _0x30ad4d['finish'];

});

}
}),_0x278dde['each'](['toggle','show','hide'],function(_0x86665d,_0x5f0215){
var _0x4667f3=_0x278dde['fn'][_0x5f0215];
_0x278dde['fn'][_0x5f0215]=function(_0x226c44,_0x373651,_0x445b3a){
return null==_0x226c44||'boolean'==typeof _0x226c44?_0x4667f3['apply'](this,arguments):this['animate'](_0x281da3(_0x5f0215,!0x0),_0x226c44,_0x373651,_0x445b3a);

};

}),_0x278dde['each']({
'slideDown':_0x281da3('show'),'slideUp':_0x281da3('hide'),'slideToggle':_0x281da3('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x13831b,_0x40bdc2){
_0x278dde['fn'][_0x13831b]=function(_0x33dbe0,_0x4ee23b,_0x57b758){
return this['animate'](_0x40bdc2,_0x33dbe0,_0x4ee23b,_0x57b758);

};

}),_0x278dde['timers']=[],_0x278dde['fx']['tick']=function(){
var _0x59043b,_0x8bdfc0=0x0,_0x2206e2=_0x278dde['timers'];
for(_0x150caa=_0x278dde['now']();
_0x8bdfc0<_0x2206e2['length'];
_0x8bdfc0++)_0x59043b=_0x2206e2[_0x8bdfc0],_0x59043b()||_0x2206e2[_0x8bdfc0]!==_0x59043b||_0x2206e2['splice'](_0x8bdfc0--,0x1);
_0x2206e2['length']||_0x278dde['fx']['stop'](),_0x150caa=void 0x0;

},_0x278dde['fx']['timer']=function(_0x1d4b90){
_0x278dde['timers']['push'](_0x1d4b90),_0x278dde['fx']['start']();

},_0x278dde['fx']['interval']=0xd,_0x278dde['fx']['start']=function(){
_0x263770||(_0x263770=!0x0,_0x5050be());

},_0x278dde['fx']['stop']=function(){
_0x263770=null;

},_0x278dde['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x278dde['fn']['delay']=function(_0x16aa0e,_0x140735){
return _0x16aa0e=_0x278dde['fx']?_0x278dde['fx']['speeds'][_0x16aa0e]||_0x16aa0e:_0x16aa0e,_0x140735=_0x140735||'fx',this['queue'](_0x140735,function(_0x1176b2,_0x190c69){
var _0x4389f3=_0x57e7ef['setTimeout'](_0x1176b2,_0x16aa0e);
_0x190c69['stop']=function(){
_0x57e7ef['clearTimeout'](_0x4389f3);

};

});

};
var _0x1be24c=_0x184a9c['createElement']('input'),_0x5d43d9=_0x184a9c['createElement']('select')['appendChild'](_0x184a9c['createElement']('option'));
_0x1be24c['type']='checkbox',_0x2374ae['checkOn']=''!==_0x1be24c['value'],_0x2374ae['optSelected']=_0x5d43d9['selected'],_0x1be24c=_0x184a9c['createElement']('input'),_0x1be24c['value']='t',_0x1be24c['type']='radio',_0x2374ae['radioValue']='t'===_0x1be24c['value'];
var _0xf30923,_0x1909d9=_0x278dde['expr']['attrHandle'];
_0x278dde['fn']['extend']({
'attr':function(_0x3b621e,_0x4f7fb6){
return _0xb96008(this,_0x278dde['attr'],_0x3b621e,_0x4f7fb6,0x1<arguments['length']);

},'removeAttr':function(_0x326b4b){
return this['each'](function(){
_0x278dde['removeAttr'](this,_0x326b4b);

});

}
}),_0x278dde['extend']({
'attr':function(_0x5e423a,_0x4feb59,_0x4c836c){
var _0x1130b8,_0x42bf72,_0x528896=_0x5e423a['nodeType'];
if(0x3!==_0x528896&&0x8!==_0x528896&&0x2!==_0x528896)return'undefined'==typeof _0x5e423a['getAttribute']?_0x278dde['prop'](_0x5e423a,_0x4feb59,_0x4c836c):(0x1===_0x528896&&_0x278dde['isXMLDoc'](_0x5e423a)||(_0x42bf72=_0x278dde['attrHooks'][_0x4feb59['toLowerCase']()]||(_0x278dde['expr']['match']['bool']['test'](_0x4feb59)?_0xf30923:void 0x0)),void 0x0!==_0x4c836c?null===_0x4c836c?void _0x278dde['removeAttr'](_0x5e423a,_0x4feb59):_0x42bf72&&'set'in _0x42bf72&&void 0x0!==(_0x1130b8=_0x42bf72['set'](_0x5e423a,_0x4c836c,_0x4feb59))?_0x1130b8:(_0x5e423a['setAttribute'](_0x4feb59,_0x4c836c+''),_0x4c836c):_0x42bf72&&'get'in _0x42bf72&&null!==(_0x1130b8=_0x42bf72['get'](_0x5e423a,_0x4feb59))?_0x1130b8:(_0x1130b8=_0x278dde['find']['attr'](_0x5e423a,_0x4feb59),null==_0x1130b8?void 0x0:_0x1130b8));

},'attrHooks':{
'type':{
'set':function(_0x492043,_0x448167){
if(!_0x2374ae['radioValue']&&'radio'===_0x448167&&_0x547f5e(_0x492043,'input')){
var _0x4eb2e0=_0x492043['value'];
return _0x492043['setAttribute']('type',_0x448167),_0x4eb2e0&&(_0x492043['value']=_0x4eb2e0),_0x448167;

}
}
}
},'removeAttr':function(_0x1e61a3,_0x18fea9){
var _0x4b9a8d,_0x5c363c=0x0,_0x4fc800=_0x18fea9&&_0x18fea9['match'](_0x418f95);
if(_0x4fc800&&0x1===_0x1e61a3['nodeType']){
for(;
_0x4b9a8d=_0x4fc800[_0x5c363c++];
)_0x1e61a3['removeAttribute'](_0x4b9a8d);

}
}
}),_0xf30923={
'set':function(_0xc3d038,_0xa2d5b7,_0x13c1c5){
return!0x1===_0xa2d5b7?_0x278dde['removeAttr'](_0xc3d038,_0x13c1c5):_0xc3d038['setAttribute'](_0x13c1c5,_0x13c1c5),_0x13c1c5;

}
},_0x278dde['each'](_0x278dde['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x1a9cf2,_0x173019){
var _0x54c946=_0x1909d9[_0x173019]||_0x278dde['find']['attr'];
_0x1909d9[_0x173019]=function(_0x46d396,_0x23dfe3,_0x5d1321){
var _0x53f418,_0x41d2cd,_0x19ee9f=_0x23dfe3['toLowerCase']();
return _0x5d1321||(_0x41d2cd=_0x1909d9[_0x19ee9f],_0x1909d9[_0x19ee9f]=_0x53f418,_0x53f418=null!=_0x54c946(_0x46d396,_0x23dfe3,_0x5d1321)?_0x19ee9f:null,_0x1909d9[_0x19ee9f]=_0x41d2cd),_0x53f418;

};

});
var _0x5a5671=/^(?:input|select|textarea|button)$/i,_0x16c78d=/^(?:a|area)$/i;
_0x278dde['fn']['extend']({
'prop':function(_0x3d37e7,_0x1a1503){
return _0xb96008(this,_0x278dde['prop'],_0x3d37e7,_0x1a1503,0x1<arguments['length']);

},'removeProp':function(_0x5e70c4){
return this['each'](function(){
delete this[_0x278dde['propFix'][_0x5e70c4]||_0x5e70c4];

});

}
}),_0x278dde['extend']({
'prop':function(_0x121cb4,_0x40efb8,_0x5e245e){
var _0x44dc4b,_0x1e6ccc,_0x76bf45=_0x121cb4['nodeType'];
if(0x3!==_0x76bf45&&0x8!==_0x76bf45&&0x2!==_0x76bf45)return 0x1===_0x76bf45&&_0x278dde['isXMLDoc'](_0x121cb4)||(_0x40efb8=_0x278dde['propFix'][_0x40efb8]||_0x40efb8,_0x1e6ccc=_0x278dde['propHooks'][_0x40efb8]),void 0x0!==_0x5e245e?_0x1e6ccc&&'set'in _0x1e6ccc&&void 0x0!==(_0x44dc4b=_0x1e6ccc['set'](_0x121cb4,_0x5e245e,_0x40efb8))?_0x44dc4b:_0x121cb4[_0x40efb8]=_0x5e245e:_0x1e6ccc&&'get'in _0x1e6ccc&&null!==(_0x44dc4b=_0x1e6ccc['get'](_0x121cb4,_0x40efb8))?_0x44dc4b:_0x121cb4[_0x40efb8];

},'propHooks':{
'tabIndex':{
'get':function(_0xeff3e1){
var _0x161383=_0x278dde['find']['attr'](_0xeff3e1,'tabindex');
return _0x161383?parseInt(_0x161383,0xa):_0x5a5671['test'](_0xeff3e1['nodeName'])||_0x16c78d['test'](_0xeff3e1['nodeName'])&&_0xeff3e1['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x2374ae['optSelected']||(_0x278dde['propHooks']['selected']={
'get':function(_0x30f3a9){
return _0x30f3a9=_0x30f3a9['parentNode'],(_0x30f3a9&&_0x30f3a9['parentNode']&&_0x30f3a9['parentNode']['selectedIndex'],null);

},'set':function(_0x3363de){
_0x3363de=_0x3363de['parentNode'],_0x3363de&&(_0x3363de['selectedIndex'],_0x3363de['parentNode']&&_0x3363de['parentNode']['selectedIndex']);

}
}),_0x278dde['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x278dde['propFix'][this['toLowerCase']()]=this;

}),_0x278dde['fn']['extend']({
'addClass':function(_0x4dc78e){
var _0x49f4cc,_0x2c0a6c,_0x39c7be,_0x497d21,_0x12c918,_0x5546a8,_0x168bf2=0x0;
if(_0x278dde['isFunction'](_0x4dc78e))return this['each'](function(_0x51c9c6){
_0x278dde(this)['addClass'](_0x4dc78e['call'](this,_0x51c9c6,_0x649a0e(this)));

});
if('string'==typeof _0x4dc78e&&_0x4dc78e){
for(_0x49f4cc=_0x4dc78e['match'](_0x418f95)||[];
_0x2c0a6c=this[_0x168bf2++];
)if(_0x497d21=_0x649a0e(_0x2c0a6c),_0x39c7be=0x1===_0x2c0a6c['nodeType']&&'\x20'+_0x5bdfa9(_0x497d21)+'\x20'){
for(_0x5546a8=0x0;
_0x12c918=_0x49f4cc[_0x5546a8++];
)0x0>_0x39c7be['indexOf']('\x20'+_0x12c918+'\x20')&&(_0x39c7be+=_0x12c918+'\x20');
_0x39c7be=_0x5bdfa9(_0x39c7be),_0x497d21!==_0x39c7be&&_0x2c0a6c['setAttribute']('class',_0x39c7be);

}
}return this;

},'removeClass':function(_0x292880){
var _0x3bd3b6,_0x2df5dd,_0x5c0dbf,_0x59af3f,_0x18cd9f,_0x16ebbf,_0x1f1242=0x0;
if(_0x278dde['isFunction'](_0x292880))return this['each'](function(_0x85753e){
_0x278dde(this)['removeClass'](_0x292880['call'](this,_0x85753e,_0x649a0e(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x292880&&_0x292880){
for(_0x3bd3b6=_0x292880['match'](_0x418f95)||[];
_0x2df5dd=this[_0x1f1242++];
)if(_0x59af3f=_0x649a0e(_0x2df5dd),_0x5c0dbf=0x1===_0x2df5dd['nodeType']&&'\x20'+_0x5bdfa9(_0x59af3f)+'\x20'){
for(_0x16ebbf=0x0;
_0x18cd9f=_0x3bd3b6[_0x16ebbf++];
)for(;
-0x1<_0x5c0dbf['indexOf']('\x20'+_0x18cd9f+'\x20');
)_0x5c0dbf=_0x5c0dbf['replace']('\x20'+_0x18cd9f+'\x20','\x20');
_0x5c0dbf=_0x5bdfa9(_0x5c0dbf),_0x59af3f!==_0x5c0dbf&&_0x2df5dd['setAttribute']('class',_0x5c0dbf);

}
}return this;

},'toggleClass':function(_0x396f36,_0xeddeb8){
var _0x4d5be6=typeof _0x396f36;
return'boolean'==typeof _0xeddeb8&&'string'===_0x4d5be6?_0xeddeb8?this['addClass'](_0x396f36):this['removeClass'](_0x396f36):_0x278dde['isFunction'](_0x396f36)?this['each'](function(_0x3e29a5){
_0x278dde(this)['toggleClass'](_0x396f36['call'](this,_0x3e29a5,_0x649a0e(this),_0xeddeb8),_0xeddeb8);

}):this['each'](function(){
var _0x17a767,_0x5a4a96,_0x2487db,_0x3ca1c2;
if('string'===_0x4d5be6){
_0x5a4a96=0x0,_0x2487db=_0x278dde(this);
for(_0x3ca1c2=_0x396f36['match'](_0x418f95)||[];
_0x17a767=_0x3ca1c2[_0x5a4a96++];
)_0x2487db['hasClass'](_0x17a767)?_0x2487db['removeClass'](_0x17a767):_0x2487db['addClass'](_0x17a767);

}else void 0x0!==_0x396f36&&'boolean'!==_0x4d5be6||(_0x17a767=_0x649a0e(this),_0x17a767&&_0x47622b['set'](this,'__className__',_0x17a767),this['setAttribute']&&this['setAttribute']('class',_0x17a767||!0x1===_0x396f36?'':_0x47622b['get'](this,'__className__')||''));

});

},'hasClass':function(_0x2209de){
var _0x36e58c,_0x30dee6=0x0;
for(_0x2209de='\x20'+_0x2209de+'\x20';
_0x36e58c=this[_0x30dee6++];
)if(0x1===_0x36e58c['nodeType']&&-0x1<('\x20'+_0x5bdfa9(_0x649a0e(_0x36e58c))+'\x20')['indexOf'](_0x2209de))return!0x0;
return!0x1;

}
});
var _0x98aaba=/\r/g;
_0x278dde['fn']['extend']({
'val':function(_0x153191){
var _0x12d4b3,_0x63da69,_0x392a68,_0x170e99=this[0x0];
if(arguments['length'])return _0x392a68=_0x278dde['isFunction'](_0x153191),this['each'](function(_0x54378e){
var _0x1d3a7c;
0x1===this['nodeType']&&(_0x1d3a7c=_0x392a68?_0x153191['call'](this,_0x54378e,_0x278dde(this)['val']()):_0x153191,null==_0x1d3a7c?_0x1d3a7c='':'number'==typeof _0x1d3a7c?_0x1d3a7c+='':Array['isArray'](_0x1d3a7c)&&(_0x1d3a7c=_0x278dde['map'](_0x1d3a7c,function(_0x201523){
return null==_0x201523?'':_0x201523+'';

})),_0x12d4b3=_0x278dde['valHooks'][this['type']]||_0x278dde['valHooks'][this['nodeName']['toLowerCase']()],_0x12d4b3&&'set'in _0x12d4b3&&void 0x0!==_0x12d4b3['set'](this,_0x1d3a7c,'value')||(this['value']=_0x1d3a7c));

});
if(_0x170e99)return _0x12d4b3=_0x278dde['valHooks'][_0x170e99['type']]||_0x278dde['valHooks'][_0x170e99['nodeName']['toLowerCase']()],_0x12d4b3&&'get'in _0x12d4b3&&void 0x0!==(_0x63da69=_0x12d4b3['get'](_0x170e99,'value'))?_0x63da69:(_0x63da69=_0x170e99['value'],'string'==typeof _0x63da69?_0x63da69['replace'](_0x98aaba,''):null==_0x63da69?'':_0x63da69);

}
}),_0x278dde['extend']({
'valHooks':{
'option':{
'get':function(_0x518cd6){
var _0x50d6c9=_0x278dde['find']['attr'](_0x518cd6,'value');
return null!=_0x50d6c9?_0x50d6c9:_0x5bdfa9(_0x278dde['text'](_0x518cd6));

}
},'select':{
'get':function(_0x42df57){
var _0x358dc8,_0x4a5b01,_0x26e937=_0x42df57['options'],_0x138005=_0x42df57['selectedIndex'],_0x3f85e1='select-one'===_0x42df57['type'],_0x15146c=_0x3f85e1?null:[],_0xd6ce80=_0x3f85e1?_0x138005+0x1:_0x26e937['length'];
for(_0x4a5b01=0x0>_0x138005?_0xd6ce80:_0x3f85e1?_0x138005:0x0;
_0x4a5b01<_0xd6ce80;
_0x4a5b01++)if(_0x358dc8=_0x26e937[_0x4a5b01],(_0x358dc8['selected']||_0x4a5b01===_0x138005)&&!_0x358dc8['disabled']&&(!_0x358dc8['parentNode']['disabled']||!_0x547f5e(_0x358dc8['parentNode'],'optgroup'))){
if(_0x42df57=_0x278dde(_0x358dc8)['val'](),_0x3f85e1)return _0x42df57;
_0x15146c['push'](_0x42df57);

}return _0x15146c;

},'set':function(_0x354122,_0x58fc44){
for(var _0xed7c7d,_0x682933,_0x1a952b=_0x354122['options'],_0x12a6cf=_0x278dde['makeArray'](_0x58fc44),_0x309600=_0x1a952b['length'];
_0x309600--;
)_0x682933=_0x1a952b[_0x309600],(_0x682933['selected']=-0x1<_0x278dde['inArray'](_0x278dde['valHooks']['option']['get'](_0x682933),_0x12a6cf))&&(_0xed7c7d=!0x0);
return _0xed7c7d||(_0x354122['selectedIndex']=-0x1),_0x12a6cf;

}
}
}
}),_0x278dde['each'](['radio','checkbox'],function(){
_0x278dde['valHooks'][this]={
'set':function(_0xbcc476,_0x1264e9){
if(Array['isArray'](_0x1264e9))return _0xbcc476['checked']=-0x1<_0x278dde['inArray'](_0x278dde(_0xbcc476)['val'](),_0x1264e9);

}
},_0x2374ae['checkOn']||(_0x278dde['valHooks'][this]['get']=function(_0x10ed21){
return null===_0x10ed21['getAttribute']('value')?'on':_0x10ed21['value'];

});

});
var _0x2c39f8=/^(?:focusinfocus|focusoutblur)$/;
_0x278dde['extend'](_0x278dde['event'],{
'trigger':function(_0x235715,_0x359825,_0xb89422,_0x5019da){
var _0x10d626,_0x5755fb,_0x1aa4cc,_0x178e24,_0x2fd64d,_0x96c3ff,_0x5d275f,_0x4edf4a=[_0xb89422||_0x184a9c],_0x3ab4e8=_0x2e9fa9['call'](_0x235715,'type')?_0x235715['type']:_0x235715;
_0x10d626=_0x2e9fa9['call'](_0x235715,'namespace')?_0x235715['namespace']['split']('.'):[];
if(_0x5755fb=_0x1aa4cc=_0xb89422=_0xb89422||_0x184a9c,0x3!==_0xb89422['nodeType']&&0x8!==_0xb89422['nodeType']&&!_0x2c39f8['test'](_0x3ab4e8+_0x278dde['event']['triggered'])&&(-0x1<_0x3ab4e8['indexOf']('.')&&(_0x10d626=_0x3ab4e8['split']('.'),_0x3ab4e8=_0x10d626['shift'](),_0x10d626['sort']()),_0x2fd64d=0x0>_0x3ab4e8['indexOf'](':')&&'on'+_0x3ab4e8,_0x235715=_0x235715[_0x278dde['expando']]?_0x235715:new _0x278dde['Event'](_0x3ab4e8,'object'==typeof _0x235715&&_0x235715),_0x235715['isTrigger']=_0x5019da?0x2:0x3,_0x235715['namespace']=_0x10d626['join']('.'),_0x235715['rnamespace']=_0x235715['namespace']?RegExp('(^|\x5c.)'+_0x10d626['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x235715['result']=void 0x0,_0x235715['target']||(_0x235715['target']=_0xb89422),_0x359825=null==_0x359825?[_0x235715]:_0x278dde['makeArray'](_0x359825,[_0x235715]),_0x5d275f=_0x278dde['event']['special'][_0x3ab4e8]||{

},_0x5019da||!_0x5d275f['trigger']||!0x1!==_0x5d275f['trigger']['apply'](_0xb89422,_0x359825))){
if(!_0x5019da&&!_0x5d275f['noBubble']&&!_0x278dde['isWindow'](_0xb89422)){
_0x178e24=_0x5d275f['delegateType']||_0x3ab4e8;
for(_0x2c39f8['test'](_0x178e24+_0x3ab4e8)||(_0x5755fb=_0x5755fb['parentNode']);
_0x5755fb;
_0x5755fb=_0x5755fb['parentNode'])_0x4edf4a['push'](_0x5755fb),_0x1aa4cc=_0x5755fb;
_0x1aa4cc===(_0xb89422['ownerDocument']||_0x184a9c)&&_0x4edf4a['push'](_0x1aa4cc['defaultView']||_0x1aa4cc['parentWindow']||_0x57e7ef);

}for(_0x10d626=0x0;
(_0x5755fb=_0x4edf4a[_0x10d626++])&&!_0x235715['isPropagationStopped']();
)_0x235715['type']=0x1<_0x10d626?_0x178e24:_0x5d275f['bindType']||_0x3ab4e8,(_0x96c3ff=(_0x47622b['get'](_0x5755fb,'events')||{

})[_0x235715['type']]&&_0x47622b['get'](_0x5755fb,'handle'))&&_0x96c3ff['apply'](_0x5755fb,_0x359825),(_0x96c3ff=_0x2fd64d&&_0x5755fb[_0x2fd64d])&&_0x96c3ff['apply']&&_0x18bf03(_0x5755fb)&&(_0x235715['result']=_0x96c3ff['apply'](_0x5755fb,_0x359825),!0x1===_0x235715['result']&&_0x235715['preventDefault']());
return _0x235715['type']=_0x3ab4e8,_0x5019da||_0x235715['isDefaultPrevented']()||_0x5d275f['_default']&&!0x1!==_0x5d275f['_default']['apply'](_0x4edf4a['pop'](),_0x359825)||!_0x18bf03(_0xb89422)||_0x2fd64d&&_0x278dde['isFunction'](_0xb89422[_0x3ab4e8])&&!_0x278dde['isWindow'](_0xb89422)&&(_0x1aa4cc=_0xb89422[_0x2fd64d],_0x1aa4cc&&(_0xb89422[_0x2fd64d]=null),_0x278dde['event']['triggered']=_0x3ab4e8,_0xb89422[_0x3ab4e8](),_0x278dde['event']['triggered']=void 0x0,_0x1aa4cc&&(_0xb89422[_0x2fd64d]=_0x1aa4cc)),_0x235715['result'];

}
},'simulate':function(_0x1d497f,_0xc5f2a3,_0x4d7a9a){
_0x1d497f=_0x278dde['extend'](new _0x278dde['Event'](),_0x4d7a9a,{
'type':_0x1d497f,'isSimulated':!0x0
}),_0x278dde['event']['trigger'](_0x1d497f,null,_0xc5f2a3);

}
}),_0x278dde['fn']['extend']({
'trigger':function(_0x22a7d4,_0x48ff75){
return this['each'](function(){
_0x278dde['event']['trigger'](_0x22a7d4,_0x48ff75,this);

});

},'triggerHandler':function(_0x1049db,_0x3827b2){
var _0x1eb687=this[0x0];
if(_0x1eb687)return _0x278dde['event']['trigger'](_0x1049db,_0x3827b2,_0x1eb687,!0x0);

}
}),_0x278dde['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x14861d,_0x3881d2){
_0x278dde['fn'][_0x3881d2]=function(_0x55fb82,_0x29154b){
return 0x0<arguments['length']?this['on'](_0x3881d2,null,_0x55fb82,_0x29154b):this['trigger'](_0x3881d2);

};

}),_0x278dde['fn']['extend']({
'hover':function(_0x281860,_0x476800){
return this['mouseenter'](_0x281860)['mouseleave'](_0x476800||_0x281860);

}
}),_0x2374ae['focusin']='onfocusin'in _0x57e7ef,_0x2374ae['focusin']||_0x278dde['each']({
'focus':'focusin','blur':'focusout'
},function(_0x5aaca9,_0x4ddbd9){
var _0xaa0ef4=function(_0x4d46d7){
_0x278dde['event']['simulate'](_0x4ddbd9,_0x4d46d7['target'],_0x278dde['event']['fix'](_0x4d46d7));

};
_0x278dde['event']['special'][_0x4ddbd9]={
'setup':function(){
var _0x9ec82c=this['ownerDocument']||this,_0x69885d=_0x47622b['access'](_0x9ec82c,_0x4ddbd9);
_0x69885d||_0x9ec82c['addEventListener'](_0x5aaca9,_0xaa0ef4,!0x0),_0x47622b['access'](_0x9ec82c,_0x4ddbd9,(_0x69885d||0x0)+0x1);

},'teardown':function(){
var _0x26fc69=this['ownerDocument']||this,_0x49faa7=_0x47622b['access'](_0x26fc69,_0x4ddbd9)-0x1;
_0x49faa7?_0x47622b['access'](_0x26fc69,_0x4ddbd9,_0x49faa7):(_0x26fc69['removeEventListener'](_0x5aaca9,_0xaa0ef4,!0x0),_0x47622b['remove'](_0x26fc69,_0x4ddbd9));

}
};

});
var _0x411355=_0x57e7ef['location'],_0x5e0f02=_0x278dde['now'](),_0x24bf1f=/\?/;
_0x278dde['parseXML']=function(_0x32dae2){
var _0x3157b4;
if(!_0x32dae2||'string'!=typeof _0x32dae2)return null;
try{
_0x3157b4=new _0x57e7ef['DOMParser']()['parseFromString'](_0x32dae2,'text/xml');

}catch(_0x4822ab){
_0x3157b4=void 0x0;

}return _0x3157b4&&!_0x3157b4['getElementsByTagName']('parsererror')['length']||_0x278dde['error']('Invalid\x20XML:\x20'+_0x32dae2),_0x3157b4;

};
var _0x4e4abe=/\[\]$/,_0x204f98=/\r?\n/g,_0x5a9f4b=/^(?:submit|button|image|reset|file)$/i,_0x2aca94=/^(?:input|select|textarea|keygen)/i;
_0x278dde['param']=function(_0x4967dc,_0x115b75){
var _0x106dd4,_0x5daa82=[],_0x5bb2a7=function(_0x311b45,_0x2b16bf){
var _0x3c3b32=_0x278dde['isFunction'](_0x2b16bf)?_0x2b16bf():_0x2b16bf;
_0x5daa82[_0x5daa82['length']]=encodeURIComponent(_0x311b45)+'='+encodeURIComponent(null==_0x3c3b32?'':_0x3c3b32);

};
if(Array['isArray'](_0x4967dc)||_0x4967dc['jquery']&&!_0x278dde['isPlainObject'](_0x4967dc))_0x278dde['each'](_0x4967dc,function(){
_0x5bb2a7(this['name'],this['value']);

});
else{
for(_0x106dd4 in _0x4967dc)_0x31f718(_0x106dd4,_0x4967dc[_0x106dd4],_0x115b75,_0x5bb2a7);

}return _0x5daa82['join']('&');

},_0x278dde['fn']['extend']({
'serialize':function(){
return _0x278dde['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x5c734a=_0x278dde['prop'](this,'elements');
return _0x5c734a?_0x278dde['makeArray'](_0x5c734a):this;

})['filter'](function(){
var _0x5bebf6=this['type'];
return this['name']&&!_0x278dde(this)['is'](':disabled')&&_0x2aca94['test'](this['nodeName'])&&!_0x5a9f4b['test'](_0x5bebf6)&&(this['checked']||!_0x461c8b['test'](_0x5bebf6));

})['map'](function(_0x2f1c0d,_0x2ac262){
var _0x3b3d2b=_0x278dde(this)['val']();
return null==_0x3b3d2b?null:Array['isArray'](_0x3b3d2b)?_0x278dde['map'](_0x3b3d2b,function(_0x1beaaa){
return{
'name':_0x2ac262['name'],'value':_0x1beaaa['replace'](_0x204f98,'\x0d\x0a')
};

}):{
'name':_0x2ac262['name'],'value':_0x3b3d2b['replace'](_0x204f98,'\x0d\x0a')
};

})['get']();

}
});
var _0x6b734=/%20/g,_0x3b6b90=/#.*$/,_0x4dbb52=/([?&])_=[^&]*/,_0x2fb365=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x491866=/^(?:GET|HEAD)$/,_0x3344bc=/^\/\//,_0x174e7e={

},_0x22726d={

},_0x5a6b38='*/'['concat']('*'),_0x3d34e0=_0x184a9c['createElement']('a');
_0x3d34e0['href']=_0x411355['href'],_0x278dde['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x411355['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x411355['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x5a6b38,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x278dde['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x32b9be,_0x4437b5){
return _0x4437b5?_0x147ed1(_0x147ed1(_0x32b9be,_0x278dde['ajaxSettings']),_0x4437b5):_0x147ed1(_0x278dde['ajaxSettings'],_0x32b9be);

},'ajaxPrefilter':_0x2b7275(_0x174e7e),'ajaxTransport':_0x2b7275(_0x22726d),'ajax':function(_0x4a9803,_0xfcb7cf){
function _0x1cb34f(_0x21aa46,_0x21b806,_0xa39146,_0x2b05a1){
var _0x3a47ad,_0x1a7260,_0x3c1d9c,_0x3d27d7,_0x231579=_0x21b806;
if(!_0x111251){
_0x111251=!0x0,_0x5d7ca9&&_0x57e7ef['clearTimeout'](_0x5d7ca9),_0x7b16e8=void 0x0,_0x234e52=_0x2b05a1||'',_0x42ef4e['readyState']=0x0<_0x21aa46?0x4:0x0,_0x2b05a1=0xc8<=_0x21aa46&&0x12c>_0x21aa46||0x130===_0x21aa46;
if(_0xa39146){
_0x3c1d9c=_0x46ed96;
for(var _0x5aeb11=_0x42ef4e,_0x32228a,_0x9dd38b,_0x41394b,_0x575907,_0x529af6=_0x3c1d9c['contents'],_0x3ca4b0=_0x3c1d9c['dataTypes'];
'*'===_0x3ca4b0[0x0];
)_0x3ca4b0['shift'](),void 0x0===_0x32228a&&(_0x32228a=_0x3c1d9c['mimeType']||_0x5aeb11['getResponseHeader']('Content-Type'));
if(_0x32228a){
for(_0x9dd38b in _0x529af6)if(_0x529af6[_0x9dd38b]&&_0x529af6[_0x9dd38b]['test'](_0x32228a)){
_0x3ca4b0['unshift'](_0x9dd38b);
break;

}
}if(_0x3ca4b0[0x0]in _0xa39146)_0x41394b=_0x3ca4b0[0x0];
else{
for(_0x9dd38b in _0xa39146){
if(!_0x3ca4b0[0x0]||_0x3c1d9c['converters'][_0x9dd38b+'\x20'+_0x3ca4b0[0x0]]){
_0x41394b=_0x9dd38b;
break;

}_0x575907||(_0x575907=_0x9dd38b);

}_0x41394b=_0x41394b||_0x575907;

}_0x3c1d9c=_0xa39146=_0x41394b?(_0x41394b!==_0x3ca4b0[0x0]&&_0x3ca4b0['unshift'](_0x41394b),_0xa39146[_0x41394b]):void 0x0;

}var _0x480d0c;
_0x50a3d0:{
_0xa39146=_0x46ed96,_0x32228a=_0x3c1d9c,_0x9dd38b=_0x42ef4e,_0x41394b=_0x2b05a1;
var _0x2e7e3b,_0x365116,_0x27caf5;
_0x3c1d9c={

},_0x5aeb11=_0xa39146['dataTypes']['slice']();
if(_0x5aeb11[0x1]){
for(_0x2e7e3b in _0xa39146['converters'])_0x3c1d9c[_0x2e7e3b['toLowerCase']()]=_0xa39146['converters'][_0x2e7e3b];

}for(_0x575907=_0x5aeb11['shift']();
_0x575907;
)if(_0xa39146['responseFields'][_0x575907]&&(_0x9dd38b[_0xa39146['responseFields'][_0x575907]]=_0x32228a),!_0x27caf5&&_0x41394b&&_0xa39146['dataFilter']&&(_0x32228a=_0xa39146['dataFilter'](_0x32228a,_0xa39146['dataType'])),_0x27caf5=_0x575907,_0x575907=_0x5aeb11['shift']()){
if('*'===_0x575907)_0x575907=_0x27caf5;
else{
if('*'!==_0x27caf5&&_0x27caf5!==_0x575907){
if(_0x2e7e3b=_0x3c1d9c[_0x27caf5+'\x20'+_0x575907]||_0x3c1d9c['*\x20'+_0x575907],!_0x2e7e3b){
for(_0x480d0c in _0x3c1d9c)if(_0x365116=_0x480d0c['split']('\x20'),_0x365116[0x1]===_0x575907&&(_0x2e7e3b=_0x3c1d9c[_0x27caf5+'\x20'+_0x365116[0x0]]||_0x3c1d9c['*\x20'+_0x365116[0x0]])){
!0x0===_0x2e7e3b?_0x2e7e3b=_0x3c1d9c[_0x480d0c]:!0x0!==_0x3c1d9c[_0x480d0c]&&(_0x575907=_0x365116[0x0],_0x5aeb11['unshift'](_0x365116[0x1]));
break;

}
}if(!0x0!==_0x2e7e3b){
if(_0x2e7e3b&&_0xa39146['throws'])_0x32228a=_0x2e7e3b(_0x32228a);
else try{
_0x32228a=_0x2e7e3b(_0x32228a);

}catch(_0x457b86){
_0x480d0c={
'state':'parsererror','error':_0x2e7e3b?_0x457b86:'No\x20conversion\x20from\x20'+_0x27caf5+'\x20to\x20'+_0x575907
};
break _0x50a3d0;

}
}
}
}
}_0x480d0c={
'state':'success','data':_0x32228a
};

}_0x3c1d9c=_0x480d0c,_0x2b05a1?(_0x46ed96['ifModified']&&(_0x3d27d7=_0x42ef4e['getResponseHeader']('Last-Modified'),_0x3d27d7&&(_0x278dde['lastModified'][_0x1249b6]=_0x3d27d7),_0x3d27d7=_0x42ef4e['getResponseHeader']('etag'),_0x3d27d7&&(_0x278dde['etag'][_0x1249b6]=_0x3d27d7)),0xcc===_0x21aa46||'HEAD'===_0x46ed96['type']?_0x231579='nocontent':0x130===_0x21aa46?_0x231579='notmodified':(_0x231579=_0x3c1d9c['state'],_0x3a47ad=_0x3c1d9c['data'],_0x1a7260=_0x3c1d9c['error'],_0x2b05a1=!_0x1a7260)):(_0x1a7260=_0x231579,!_0x21aa46&&_0x231579||(_0x231579='error',0x0>_0x21aa46&&(_0x21aa46=0x0))),_0x42ef4e['status']=_0x21aa46,_0x42ef4e['statusText']=(_0x21b806||_0x231579)+'',_0x2b05a1?_0x332cea['resolveWith'](_0xfa364b,[_0x3a47ad,_0x231579,_0x42ef4e]):_0x332cea['rejectWith'](_0xfa364b,[_0x42ef4e,_0x231579,_0x1a7260]),_0x42ef4e['statusCode'](_0x34a958),_0x34a958=void 0x0,_0x3a06bf&&_0x38a993['trigger'](_0x2b05a1?'ajaxSuccess':'ajaxError',[_0x42ef4e,_0x46ed96,_0x2b05a1?_0x3a47ad:_0x1a7260]),_0xbf138d['fireWith'](_0xfa364b,[_0x42ef4e,_0x231579]),_0x3a06bf&&(_0x38a993['trigger']('ajaxComplete',[_0x42ef4e,_0x46ed96]),--_0x278dde['active']||_0x278dde['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x4a9803&&(_0xfcb7cf=_0x4a9803,_0x4a9803=void 0x0),_0xfcb7cf=_0xfcb7cf||{

};
var _0x7b16e8,_0x1249b6,_0x234e52,_0x202ac2,_0x5d7ca9,_0x4b10b5,_0x111251,_0x3a06bf,_0x15adf5,_0xb71cb6,_0x46ed96=_0x278dde['ajaxSetup']({

},_0xfcb7cf),_0xfa364b=_0x46ed96['context']||_0x46ed96,_0x38a993=_0x46ed96['context']&&(_0xfa364b['nodeType']||_0xfa364b['jquery'])?_0x278dde(_0xfa364b):_0x278dde['event'],_0x332cea=_0x278dde['Deferred'](),_0xbf138d=_0x278dde['Callbacks']('once\x20memory'),_0x34a958=_0x46ed96['statusCode']||{

},_0x22edf6={

},_0x210786={

},_0x11951b='canceled',_0x42ef4e={
'readyState':0x0,'getResponseHeader':function(_0x30f143){
var _0x32762d;
if(_0x111251){
if(!_0x202ac2){
for(_0x202ac2={

};
_0x32762d=_0x2fb365['exec'](_0x234e52);
)_0x202ac2[_0x32762d[0x1]['toLowerCase']()]=_0x32762d[0x2];

}_0x32762d=_0x202ac2[_0x30f143['toLowerCase']()];

}return null==_0x32762d?null:_0x32762d;

},'getAllResponseHeaders':function(){
return _0x111251?_0x234e52:null;

},'setRequestHeader':function(_0x867ae4,_0xcc25a9){
return null==_0x111251&&(_0x867ae4=_0x210786[_0x867ae4['toLowerCase']()]=_0x210786[_0x867ae4['toLowerCase']()]||_0x867ae4,_0x22edf6[_0x867ae4]=_0xcc25a9),this;

},'overrideMimeType':function(_0x2d37f2){
return null==_0x111251&&(_0x46ed96['mimeType']=_0x2d37f2),this;

},'statusCode':function(_0x1eaeda){
var _0x2e7e20;
if(_0x1eaeda){
if(_0x111251)_0x42ef4e['always'](_0x1eaeda[_0x42ef4e['status']]);
else{
for(_0x2e7e20 in _0x1eaeda)_0x34a958[_0x2e7e20]=[_0x34a958[_0x2e7e20],_0x1eaeda[_0x2e7e20]];

}
}return this;

},'abort':function(_0x23d174){
return _0x23d174=_0x23d174||_0x11951b,(_0x7b16e8&&_0x7b16e8['abort'](_0x23d174),_0x1cb34f(0x0,_0x23d174),this);

}
};
if(_0x332cea['promise'](_0x42ef4e),_0x46ed96['url']=((_0x4a9803||_0x46ed96['url']||_0x411355['href'])+'')['replace'](_0x3344bc,_0x411355['protocol']+'//'),_0x46ed96['type']=_0xfcb7cf['method']||_0xfcb7cf['type']||_0x46ed96['method']||_0x46ed96['type'],_0x46ed96['dataTypes']=(_0x46ed96['dataType']||'*')['toLowerCase']()['match'](_0x418f95)||[''],null==_0x46ed96['crossDomain']){
_0x4b10b5=_0x184a9c['createElement']('a');
try{
_0x4b10b5['href']=_0x46ed96['url'],_0x4b10b5['href']=_0x4b10b5['href'],_0x46ed96['crossDomain']=_0x3d34e0['protocol']+'//'+_0x3d34e0['host']!=_0x4b10b5['protocol']+'//'+_0x4b10b5['host'];

}catch(_0x21a490){
_0x46ed96['crossDomain']=!0x0;

}
}if(_0x46ed96['data']&&_0x46ed96['processData']&&'string'!=typeof _0x46ed96['data']&&(_0x46ed96['data']=_0x278dde['param'](_0x46ed96['data'],_0x46ed96['traditional'])),_0x4bc81d(_0x174e7e,_0x46ed96,_0xfcb7cf,_0x42ef4e),_0x111251)return _0x42ef4e;
(_0x3a06bf=_0x278dde['event']&&_0x46ed96['global'])&&0x0===_0x278dde['active']++&&_0x278dde['event']['trigger']('ajaxStart'),_0x46ed96['type']=_0x46ed96['type']['toUpperCase'](),_0x46ed96['hasContent']=!_0x491866['test'](_0x46ed96['type']),_0x1249b6=_0x46ed96['url']['replace'](_0x3b6b90,''),_0x46ed96['hasContent']?_0x46ed96['data']&&_0x46ed96['processData']&&0x0===(_0x46ed96['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x46ed96['data']=_0x46ed96['data']['replace'](_0x6b734,'+')):(_0xb71cb6=_0x46ed96['url']['slice'](_0x1249b6['length']),_0x46ed96['data']&&(_0x1249b6+=(_0x24bf1f['test'](_0x1249b6)?'&':'?')+_0x46ed96['data'],delete _0x46ed96['data']),!0x1===_0x46ed96['cache']&&(_0x1249b6=_0x1249b6['replace'](_0x4dbb52,'$1'),_0xb71cb6=(_0x24bf1f['test'](_0x1249b6)?'&':'?')+'_='+_0x5e0f02++ +_0xb71cb6),_0x46ed96['url']=_0x1249b6+_0xb71cb6),_0x46ed96['ifModified']&&(_0x278dde['lastModified'][_0x1249b6]&&_0x42ef4e['setRequestHeader']('If-Modified-Since',_0x278dde['lastModified'][_0x1249b6]),_0x278dde['etag'][_0x1249b6]&&_0x42ef4e['setRequestHeader']('If-None-Match',_0x278dde['etag'][_0x1249b6])),(_0x46ed96['data']&&_0x46ed96['hasContent']&&!0x1!==_0x46ed96['contentType']||_0xfcb7cf['contentType'])&&_0x42ef4e['setRequestHeader']('Content-Type',_0x46ed96['contentType']),_0x42ef4e['setRequestHeader']('Accept',_0x46ed96['dataTypes'][0x0]&&_0x46ed96['accepts'][_0x46ed96['dataTypes'][0x0]]?_0x46ed96['accepts'][_0x46ed96['dataTypes'][0x0]]+('*'!==_0x46ed96['dataTypes'][0x0]?',\x20'+_0x5a6b38+';
\x20q=0.01':''):_0x46ed96['accepts']['*']);
for(_0x15adf5 in _0x46ed96['headers'])_0x42ef4e['setRequestHeader'](_0x15adf5,_0x46ed96['headers'][_0x15adf5]);
if(_0x46ed96['beforeSend']&&(!0x1===_0x46ed96['beforeSend']['call'](_0xfa364b,_0x42ef4e,_0x46ed96)||_0x111251))return _0x42ef4e['abort']();
if(_0x11951b='abort',_0xbf138d['add'](_0x46ed96['complete']),_0x42ef4e['done'](_0x46ed96['success']),_0x42ef4e['fail'](_0x46ed96['error']),_0x7b16e8=_0x4bc81d(_0x22726d,_0x46ed96,_0xfcb7cf,_0x42ef4e)){
if(_0x42ef4e['readyState']=0x1,_0x3a06bf&&_0x38a993['trigger']('ajaxSend',[_0x42ef4e,_0x46ed96]),_0x111251)return _0x42ef4e;
_0x46ed96['async']&&0x0<_0x46ed96['timeout']&&(_0x5d7ca9=_0x57e7ef['setTimeout'](function(){
_0x42ef4e['abort']('timeout');

},_0x46ed96['timeout']));
try{
_0x111251=!0x1,_0x7b16e8['send'](_0x22edf6,_0x1cb34f);

}catch(_0x402db2){
if(_0x111251)throw _0x402db2;
_0x1cb34f(-0x1,_0x402db2);

}
}else _0x1cb34f(-0x1,'No\x20Transport');
return _0x42ef4e;

},'getJSON':function(_0x4cd33d,_0x5af83b,_0x56c9b4){
return _0x278dde['get'](_0x4cd33d,_0x5af83b,_0x56c9b4,'json');

},'getScript':function(_0x3123d4,_0x12ba8a){
return _0x278dde['get'](_0x3123d4,void 0x0,_0x12ba8a,'script');

}
}),_0x278dde['each'](['get','post'],function(_0xc17a3f,_0x288081){
_0x278dde[_0x288081]=function(_0x9d5cf4,_0x4075db,_0x3d304d,_0x46a783){
return _0x278dde['isFunction'](_0x4075db)&&(_0x46a783=_0x46a783||_0x3d304d,_0x3d304d=_0x4075db,_0x4075db=void 0x0),_0x278dde['ajax'](_0x278dde['extend']({
'url':_0x9d5cf4,'type':_0x288081,'dataType':_0x46a783,'data':_0x4075db,'success':_0x3d304d
},_0x278dde['isPlainObject'](_0x9d5cf4)&&_0x9d5cf4));

};

}),_0x278dde['_evalUrl']=function(_0x22eff1){
return _0x278dde['ajax']({
'url':_0x22eff1,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x278dde['fn']['extend']({
'wrapAll':function(_0x247df2){
var _0x37e6db;
return this[0x0]&&(_0x278dde['isFunction'](_0x247df2)&&(_0x247df2=_0x247df2['call'](this[0x0])),_0x37e6db=_0x278dde(_0x247df2,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x37e6db['insertBefore'](this[0x0]),_0x37e6db['map'](function(){
for(var _0x5be21f=this;
_0x5be21f['firstElementChild'];
)_0x5be21f=_0x5be21f['firstElementChild'];
return _0x5be21f;

})['append'](this)),this;

},'wrapInner':function(_0xa380e1){
return _0x278dde['isFunction'](_0xa380e1)?this['each'](function(_0x161be3){
_0x278dde(this)['wrapInner'](_0xa380e1['call'](this,_0x161be3));

}):this['each'](function(){
var _0x447153=_0x278dde(this),_0x53435b=_0x447153['contents']();
_0x53435b['length']?_0x53435b['wrapAll'](_0xa380e1):_0x447153['append'](_0xa380e1);

});

},'wrap':function(_0x10e626){
var _0x258fe6=_0x278dde['isFunction'](_0x10e626);
return this['each'](function(_0x2ce361){
_0x278dde(this)['wrapAll'](_0x258fe6?_0x10e626['call'](this,_0x2ce361):_0x10e626);

});

},'unwrap':function(_0x42ed3c){
return this['parent'](_0x42ed3c)['not']('body')['each'](function(){
_0x278dde(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x278dde['expr']['pseudos']['hidden']=function(_0x1fefa5){
return!_0x278dde['expr']['pseudos']['visible'](_0x1fefa5);

},_0x278dde['expr']['pseudos']['visible']=function(_0x3a4032){
return!(!_0x3a4032['offsetWidth']&&!_0x3a4032['offsetHeight']&&!_0x3a4032['getClientRects']()['length']);

},_0x278dde['ajaxSettings']['xhr']=function(){
try{
return new _0x57e7ef['XMLHttpRequest']();

}catch(_0x2a0b2e){

}
};
var _0x25d945={
'0':0xc8,0x4c7:0xcc
},_0x3fe8cf=_0x278dde['ajaxSettings']['xhr']();
_0x2374ae['cors']=!!_0x3fe8cf&&'withCredentials'in _0x3fe8cf,_0x2374ae['ajax']=_0x3fe8cf=!!_0x3fe8cf,_0x278dde['ajaxTransport'](function(_0x59b8fd){
var _0x33eb7d,_0x326e74;
if(_0x2374ae['cors']||_0x3fe8cf&&!_0x59b8fd['crossDomain'])return{
'send':function(_0x1b835c,_0x420973){
var _0x480e3c,_0x394b29=_0x59b8fd['xhr']();
if(_0x394b29['open'](_0x59b8fd['type'],_0x59b8fd['url'],_0x59b8fd['async'],_0x59b8fd['username'],_0x59b8fd['password']),_0x59b8fd['xhrFields']){
for(_0x480e3c in _0x59b8fd['xhrFields'])_0x394b29[_0x480e3c]=_0x59b8fd['xhrFields'][_0x480e3c];

}_0x59b8fd['mimeType']&&_0x394b29['overrideMimeType']&&_0x394b29['overrideMimeType'](_0x59b8fd['mimeType']),_0x59b8fd['crossDomain']||_0x1b835c['X-Requested-With']||(_0x1b835c['X-Requested-With']='XMLHttpRequest');
for(_0x480e3c in _0x1b835c)_0x394b29['setRequestHeader'](_0x480e3c,_0x1b835c[_0x480e3c]);
_0x33eb7d=function(_0x1c448d){
return function(){
_0x33eb7d&&(_0x33eb7d=_0x326e74=_0x394b29['onload']=_0x394b29['onerror']=_0x394b29['onabort']=_0x394b29['onreadystatechange']=null,'abort'===_0x1c448d?_0x394b29['abort']():'error'===_0x1c448d?'number'!=typeof _0x394b29['status']?_0x420973(0x0,'error'):_0x420973(_0x394b29['status'],_0x394b29['statusText']):_0x420973(_0x25d945[_0x394b29['status']]||_0x394b29['status'],_0x394b29['statusText'],'text'!==(_0x394b29['responseType']||'text')||'string'!=typeof _0x394b29['responseText']?{
'binary':_0x394b29['response']
}:{
'text':_0x394b29['responseText']
},_0x394b29['getAllResponseHeaders']()));

};

},_0x394b29['onload']=_0x33eb7d(),_0x326e74=_0x394b29['onerror']=_0x33eb7d('error'),void 0x0!==_0x394b29['onabort']?_0x394b29['onabort']=_0x326e74:_0x394b29['onreadystatechange']=function(){
0x4===_0x394b29['readyState']&&_0x57e7ef['setTimeout'](function(){
_0x33eb7d&&_0x326e74();

});

},_0x33eb7d=_0x33eb7d('abort');
try{
_0x394b29['send'](_0x59b8fd['hasContent']&&_0x59b8fd['data']||null);

}catch(_0x4a975c){
if(_0x33eb7d)throw _0x4a975c;

}
},'abort':function(){
_0x33eb7d&&_0x33eb7d();

}
};

}),_0x278dde['ajaxPrefilter'](function(_0x2d2e96){
_0x2d2e96['crossDomain']&&(_0x2d2e96['contents']['script']=!0x1);

}),_0x278dde['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x59d7e1){
return _0x278dde['globalEval'](_0x59d7e1),_0x59d7e1;

}
}
}),_0x278dde['ajaxPrefilter']('script',function(_0x1c5d53){
void 0x0===_0x1c5d53['cache']&&(_0x1c5d53['cache']=!0x1),_0x1c5d53['crossDomain']&&(_0x1c5d53['type']='GET');

}),_0x278dde['ajaxTransport']('script',function(_0x182e75){
if(_0x182e75['crossDomain']){
var _0x363b45,_0x549715;
return{
'send':function(_0x1e1ad7,_0x5c8482){
_0x363b45=_0x278dde('<script>')['prop']({
'charset':_0x182e75['scriptCharset'],'src':_0x182e75['url']
})['on']('load\x20error',_0x549715=function(_0x2f5d01){
_0x363b45['remove'](),_0x549715=null,_0x2f5d01&&_0x5c8482('error'===_0x2f5d01['type']?0x194:0xc8,_0x2f5d01['type']);

}),_0x184a9c['head']['appendChild'](_0x363b45[0x0]);

},'abort':function(){
_0x549715&&_0x549715();

}
};

}
});
var _0x1b3ed0=[],_0x2e9a45=/(=)\?(?=&|$)|\?\?/;
_0x278dde['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x2b5268=_0x1b3ed0['pop']()||_0x278dde['expando']+'_'+_0x5e0f02++;
return this[_0x2b5268]=!0x0,_0x2b5268;

}
}),_0x278dde['ajaxPrefilter']('json\x20jsonp',function(_0x1aebc9,_0x5d1c18,_0x29957a){
var _0x3b94f3,_0x5e5aeb,_0x1ac015,_0x9ed126=!0x1!==_0x1aebc9['jsonp']&&(_0x2e9a45['test'](_0x1aebc9['url'])?'url':'string'==typeof _0x1aebc9['data']&&0x0===(_0x1aebc9['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x2e9a45['test'](_0x1aebc9['data'])&&'data');
if(_0x9ed126||'jsonp'===_0x1aebc9['dataTypes'][0x0])return _0x3b94f3=_0x1aebc9['jsonpCallback']=_0x278dde['isFunction'](_0x1aebc9['jsonpCallback'])?_0x1aebc9['jsonpCallback']():_0x1aebc9['jsonpCallback'],_0x9ed126?_0x1aebc9[_0x9ed126]=_0x1aebc9[_0x9ed126]['replace'](_0x2e9a45,'$1'+_0x3b94f3):!0x1!==_0x1aebc9['jsonp']&&(_0x1aebc9['url']+=(_0x24bf1f['test'](_0x1aebc9['url'])?'&':'?')+_0x1aebc9['jsonp']+'='+_0x3b94f3),_0x1aebc9['converters']['script\x20json']=function(){
return _0x1ac015||_0x278dde['error'](_0x3b94f3+'\x20was\x20not\x20called'),_0x1ac015[0x0];

},_0x1aebc9['dataTypes'][0x0]='json',_0x5e5aeb=_0x57e7ef[_0x3b94f3],_0x57e7ef[_0x3b94f3]=function(){
_0x1ac015=arguments;

},_0x29957a['always'](function(){
void 0x0===_0x5e5aeb?_0x278dde(_0x57e7ef)['removeProp'](_0x3b94f3):_0x57e7ef[_0x3b94f3]=_0x5e5aeb,_0x1aebc9[_0x3b94f3]&&(_0x1aebc9['jsonpCallback']=_0x5d1c18['jsonpCallback'],_0x1b3ed0['push'](_0x3b94f3)),_0x1ac015&&_0x278dde['isFunction'](_0x5e5aeb)&&_0x5e5aeb(_0x1ac015[0x0]),_0x1ac015=_0x5e5aeb=void 0x0;

}),'script';

});
var _0x51a964=_0x2374ae,_0x222857,_0x5901c4=_0x184a9c['implementation']['createHTMLDocument']('')['body'];
_0x222857=(_0x5901c4['innerHTML']='<form></form><form></form>',0x2===_0x5901c4['childNodes']['length']),_0x51a964['createHTMLDocument']=_0x222857,_0x278dde['parseHTML']=function(_0x5d8502,_0x2582ea,_0x5017c2){
if('string'!=typeof _0x5d8502)return[];
'boolean'==typeof _0x2582ea&&(_0x5017c2=_0x2582ea,_0x2582ea=!0x1);
var _0x176cf3,_0x280217,_0x5e7747;
return _0x2582ea||(_0x2374ae['createHTMLDocument']?(_0x2582ea=_0x184a9c['implementation']['createHTMLDocument'](''),_0x176cf3=_0x2582ea['createElement']('base'),_0x176cf3['href']=_0x184a9c['location']['href'],_0x2582ea['head']['appendChild'](_0x176cf3)):_0x2582ea=_0x184a9c),_0x280217=_0x2c163b['exec'](_0x5d8502),_0x5e7747=!_0x5017c2&&[],_0x280217?[_0x2582ea['createElement'](_0x280217[0x1])]:(_0x280217=_0x42ff9c([_0x5d8502],_0x2582ea,_0x5e7747),_0x5e7747&&_0x5e7747['length']&&_0x278dde(_0x5e7747)['remove'](),_0x278dde['merge']([],_0x280217['childNodes']));

},_0x278dde['fn']['load']=function(_0x2874a9,_0x286365,_0x26b401){
var _0x23750e,_0x2d4b8e,_0x4064a6,_0x17c8f6=this,_0x3530f1=_0x2874a9['indexOf']('\x20');
return-0x1<_0x3530f1&&(_0x23750e=_0x5bdfa9(_0x2874a9['slice'](_0x3530f1)),_0x2874a9=_0x2874a9['slice'](0x0,_0x3530f1)),_0x278dde['isFunction'](_0x286365)?(_0x26b401=_0x286365,_0x286365=void 0x0):_0x286365&&'object'==typeof _0x286365&&(_0x2d4b8e='POST'),0x0<_0x17c8f6['length']&&_0x278dde['ajax']({
'url':_0x2874a9,'type':_0x2d4b8e||'GET','dataType':'html','data':_0x286365
})['done'](function(_0x9b655d){
_0x4064a6=arguments,_0x17c8f6['html'](_0x23750e?_0x278dde('<div>')['append'](_0x278dde['parseHTML'](_0x9b655d))['find'](_0x23750e):_0x9b655d);

})['always'](_0x26b401&&function(_0x309c69,_0x1ba021){
_0x17c8f6['each'](function(){
_0x26b401['apply'](this,_0x4064a6||[_0x309c69['responseText'],_0x1ba021,_0x309c69]);

});

}),this;

},_0x278dde['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x448069,_0x2cffa2){
_0x278dde['fn'][_0x2cffa2]=function(_0x4a7b93){
return this['on'](_0x2cffa2,_0x4a7b93);

};

}),_0x278dde['expr']['pseudos']['animated']=function(_0x551887){
return _0x278dde['grep'](_0x278dde['timers'],function(_0x15b951){
return _0x551887===_0x15b951['elem'];

})['length'];

},_0x278dde['offset']={
'setOffset':function(_0x46bc96,_0x4f258b,_0x44877b){
var _0x18d7f5,_0x3a7c6f,_0x2e3ecc,_0x9cecc8,_0x2d5eb6,_0x32a5b2,_0x395ab4=_0x278dde['css'](_0x46bc96,'position'),_0xe51843=_0x278dde(_0x46bc96),_0x1461a8={

};
'static'===_0x395ab4&&(_0x46bc96['style']['position']='relative'),_0x2d5eb6=_0xe51843['offset'](),_0x2e3ecc=_0x278dde['css'](_0x46bc96,'top'),_0x32a5b2=_0x278dde['css'](_0x46bc96,'left'),('absolute'===_0x395ab4||'fixed'===_0x395ab4)&&-0x1<(_0x2e3ecc+_0x32a5b2)['indexOf']('auto')?(_0x18d7f5=_0xe51843['position'](),_0x9cecc8=_0x18d7f5['top'],_0x3a7c6f=_0x18d7f5['left']):(_0x9cecc8=parseFloat(_0x2e3ecc)||0x0,_0x3a7c6f=parseFloat(_0x32a5b2)||0x0),_0x278dde['isFunction'](_0x4f258b)&&(_0x4f258b=_0x4f258b['call'](_0x46bc96,_0x44877b,_0x278dde['extend']({

},_0x2d5eb6))),null!=_0x4f258b['top']&&(_0x1461a8['top']=_0x4f258b['top']-_0x2d5eb6['top']+_0x9cecc8),null!=_0x4f258b['left']&&(_0x1461a8['left']=_0x4f258b['left']-_0x2d5eb6['left']+_0x3a7c6f),'using'in _0x4f258b?_0x4f258b['using']['call'](_0x46bc96,_0x1461a8):_0xe51843['css'](_0x1461a8);

}
},_0x278dde['fn']['extend']({
'offset':function(_0x8d94cb){
if(arguments['length'])return void 0x0===_0x8d94cb?this:this['each'](function(_0x2d5bb1){
_0x278dde['offset']['setOffset'](this,_0x8d94cb,_0x2d5bb1);

});
var _0xaf891a,_0x4e7434,_0x522430,_0x50568d,_0x3229d9=this[0x0];
if(_0x3229d9)return _0x3229d9['getClientRects']()['length']?(_0x522430=_0x3229d9['getBoundingClientRect'](),_0xaf891a=_0x3229d9['ownerDocument'],_0x4e7434=_0xaf891a['documentElement'],_0x50568d=_0xaf891a['defaultView'],{
'top':_0x522430['top']+_0x50568d['pageYOffset']-_0x4e7434['clientTop'],'left':_0x522430['left']+_0x50568d['pageXOffset']-_0x4e7434['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0xb46bfa,_0x11441e,_0x5201f7=this[0x0],_0x24f2cb={
'top':0x0,'left':0x0
};
return'fixed'===_0x278dde['css'](_0x5201f7,'position')?_0x11441e=_0x5201f7['getBoundingClientRect']():(_0xb46bfa=this['offsetParent'](),_0x11441e=this['offset'](),_0x547f5e(_0xb46bfa[0x0],'html')||(_0x24f2cb=_0xb46bfa['offset']()),_0x24f2cb={
'top':_0x24f2cb['top']+_0x278dde['css'](_0xb46bfa[0x0],'borderTopWidth',!0x0),'left':_0x24f2cb['left']+_0x278dde['css'](_0xb46bfa[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x11441e['top']-_0x24f2cb['top']-_0x278dde['css'](_0x5201f7,'marginTop',!0x0),'left':_0x11441e['left']-_0x24f2cb['left']-_0x278dde['css'](_0x5201f7,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x3b90ac=this['offsetParent'];
_0x3b90ac&&'static'===_0x278dde['css'](_0x3b90ac,'position');
)_0x3b90ac=_0x3b90ac['offsetParent'];
return _0x3b90ac||_0x1fdc92;

});

}
}),_0x278dde['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x34f10e,_0x410420){
var _0x4dda23='pageYOffset'===_0x410420;
_0x278dde['fn'][_0x34f10e]=function(_0x2713d7){
return _0xb96008(this,function(_0xd8c508,_0xe66569,_0x2a2104){
var _0x526d93;
return _0x278dde['isWindow'](_0xd8c508)?_0x526d93=_0xd8c508:0x9===_0xd8c508['nodeType']&&(_0x526d93=_0xd8c508['defaultView']),void 0x0===_0x2a2104?_0x526d93?_0x526d93[_0x410420]:_0xd8c508[_0xe66569]:void(_0x526d93?_0x526d93['scrollTo'](_0x4dda23?_0x526d93['pageXOffset']:_0x2a2104,_0x4dda23?_0x2a2104:_0x526d93['pageYOffset']):_0xd8c508[_0xe66569]=_0x2a2104);

},_0x34f10e,_0x2713d7,arguments['length']);

};

}),_0x278dde['each'](['top','left'],function(_0x540f4b,_0x55b8d8){
_0x278dde['cssHooks'][_0x55b8d8]=_0x218884(_0x2374ae['pixelPosition'],function(_0x4b6a30,_0x3c1130){
if(_0x3c1130)return _0x3c1130=_0x3ac804(_0x4b6a30,_0x55b8d8),_0x4f29fb['test'](_0x3c1130)?_0x278dde(_0x4b6a30)['position']()[_0x55b8d8]+'px':_0x3c1130;

});

}),_0x278dde['each']({
'Height':'height','Width':'width'
},function(_0x338778,_0x547428){
_0x278dde['each']({
'padding':'inner'+_0x338778,'content':_0x547428,'':'outer'+_0x338778
},function(_0x1f9747,_0x368267){
_0x278dde['fn'][_0x368267]=function(_0x589327,_0x13b492){
var _0x5b2b5a=arguments['length']&&(_0x1f9747||'boolean'!=typeof _0x589327),_0x5ac26d=_0x1f9747||(!0x0===_0x589327||!0x0===_0x13b492?'margin':'border');
return _0xb96008(this,function(_0xdca27a,_0x39264c,_0x22bbac){
var _0x169cec;
return _0x278dde['isWindow'](_0xdca27a)?0x0===_0x368267['indexOf']('outer')?_0xdca27a['inner'+_0x338778]:_0xdca27a['document']['documentElement']['client'+_0x338778]:0x9===_0xdca27a['nodeType']?(_0x169cec=_0xdca27a['documentElement'],Math['max'](_0xdca27a['body']['scroll'+_0x338778],_0x169cec['scroll'+_0x338778],_0xdca27a['body']['offset'+_0x338778],_0x169cec['offset'+_0x338778],_0x169cec['client'+_0x338778])):void 0x0===_0x22bbac?_0x278dde['css'](_0xdca27a,_0x39264c,_0x5ac26d):_0x278dde['style'](_0xdca27a,_0x39264c,_0x22bbac,_0x5ac26d);

},_0x547428,_0x5b2b5a?_0x589327:void 0x0,_0x5b2b5a);

};

});

}),_0x278dde['fn']['extend']({
'bind':function(_0x54ff3c,_0x4de182,_0x1c28b9){
return this['on'](_0x54ff3c,null,_0x4de182,_0x1c28b9);

},'unbind':function(_0xd3f177,_0x17669d){
return this['off'](_0xd3f177,null,_0x17669d);

},'delegate':function(_0x3379ce,_0x85b702,_0x127987,_0x12b390){
return this['on'](_0x85b702,_0x3379ce,_0x127987,_0x12b390);

},'undelegate':function(_0x40fcc3,_0x18562c,_0x2d4f06){
return 0x1===arguments['length']?this['off'](_0x40fcc3,'**'):this['off'](_0x18562c,_0x40fcc3||'**',_0x2d4f06);

}
}),_0x278dde['holdReady']=function(_0x16023a){
_0x16023a?_0x278dde['readyWait']++:_0x278dde['ready'](!0x0);

},_0x278dde['isArray']=Array['isArray'],_0x278dde['parseJSON']=JSON['parse'],_0x278dde['nodeName']=_0x547f5e,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x278dde;

});
var _0x4540ee=_0x57e7ef['jQuery'],_0x5f453f=_0x57e7ef['$'];
return _0x278dde['noConflict']=function(_0x39f567){
return _0x57e7ef['$']===_0x278dde&&(_0x57e7ef['$']=_0x5f453f),_0x39f567&&_0x57e7ef['jQuery']===_0x278dde&&(_0x57e7ef['jQuery']=_0x4540ee),_0x278dde;

},_0x1a03d9||(_0x57e7ef['jQuery']=_0x57e7ef['$']=_0x278dde),_0x278dde;

});
function getInternetExplorerVersion(){
var _0x22ee46=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x22ee46=parseFloat(RegExp['$1'])),_0x22ee46;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x3f506f){
for(var _0x222d56=window['location']['search']['substring'](0x1)['split']('&'),_0x31a578=0x0;
_0x31a578<_0x222d56['length'];
_0x31a578++){
var _0x3c7a43=_0x222d56[_0x31a578]['match'](/([^=]+?)=(.+)/);
if(_0x3c7a43&&decodeURIComponent(_0x3c7a43[0x1])==_0x3f506f)return decodeURIComponent(_0x3c7a43[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x85a04f,_0x419522){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x419522||null,this['settings']={

};
for(var _0x2caf06 in this['defaults'])this['settings'][_0x2caf06]=this['defaults'][_0x2caf06];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x85a04f)){
for(var _0x40271f in _0x85a04f)this['settings'][_0x40271f]=_0x85a04f[_0x40271f];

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
var _0x575ba1=this,_0x4cf881=this['settings'],_0x2bcbf3={

},_0x2746c6;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x2bcbf3=jukebox['Manager']['features']);
if(!0x0===_0x2bcbf3['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x1e4b39=function(_0x3d1320){
_0x575ba1['__addToManager'](_0x3d1320);

};
this['context']['addEventListener']('canplaythrough',_0x1e4b39,!0x0),window['setTimeout'](function(){
_0x575ba1['context']['removeEventListener']('canplaythrough',_0x1e4b39,!0x0),_0x1e4b39('timeout');

},_0x4cf881['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x2746c6 in this['HTML5API'])this[_0x2746c6]=this['HTML5API'][_0x2746c6];
0x1<_0x2bcbf3['channels']?!0x0===_0x4cf881['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x4cf881['spritemap'][_0x4cf881['autoplay']]&&this['play'](_0x4cf881['autoplay']):0x1===_0x2bcbf3['channels']&&void 0x0!==_0x4cf881['spritemap'][_0x4cf881['autoplay']]&&(this['backgroundMusic']=_0x4cf881['spritemap'][_0x4cf881['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x4cf881['autoplay'])),0x1==_0x2bcbf3['channels']&&!0x0!==_0x4cf881['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x575ba1['isPlaying']&&(_0x575ba1['pause'](),_0x575ba1['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x575ba1['__wasAutoPaused']&&(_0x575ba1['resume'](),delete _0x575ba1['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x2bcbf3['flashaudio']){
for(_0x2746c6 in this['FLASHAPI'])this[_0x2746c6]=this['FLASHAPI'][_0x2746c6];
_0x2bcbf3=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x4cf881['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x2bcbf3),!0x0===_0x4cf881['autoplay']?this['play'](0x0):_0x4cf881['spritemap'][_0x4cf881['autoplay']]&&this['play'](_0x4cf881['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x2fd4bf){
var _0x2908c1,_0x475a05=this['settings']['flashMediaElement'],_0x1c5780,_0x1e4deb={
'flashvars':_0x2fd4bf['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x2908c1=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x2908c1);
var _0x14f5c8=document['createElement']('object');
_0x14f5c8['id']='jukebox-flashstream-'+this['id'],_0x14f5c8['setAttribute']('type','application/x-shockwave-flash'),_0x14f5c8['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x14f5c8['setAttribute']('width','0'),_0x14f5c8['setAttribute']('height','0'),_0x1e4deb['movie']=_0x475a05+'?x='+(Date['now']?Date['now']():+new Date()),_0x1e4deb['flashvars']=_0x2fd4bf['join']('&amp;
');
for(_0x1c5780 in _0x1e4deb)_0x2fd4bf=document['createElement']('param'),_0x2fd4bf['setAttribute']('name',_0x1c5780),_0x2fd4bf['setAttribute']('value',_0x1e4deb[_0x1c5780]),_0x14f5c8['appendChild'](_0x2fd4bf);
_0x2908c1['outerHTML']=_0x14f5c8['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x2908c1=document['createElement']('embed'),_0x2908c1['id']='jukebox-flashstream-'+this['id'],_0x2908c1['setAttribute']('type','application/x-shockwave-flash'),_0x2908c1['setAttribute']('width','100'),_0x2908c1['setAttribute']('height','100'),_0x1e4deb['play']=!0x1,_0x1e4deb['loop']=!0x1,_0x1e4deb['src']=_0x475a05+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x1c5780 in _0x1e4deb)_0x2908c1['setAttribute'](_0x1c5780,_0x1e4deb[_0x1c5780]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x2908c1),this['context']=_0x2908c1;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x52f19a=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x52f19a,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x52f19a-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x69efa0,_0x2c8558){
if(null!==this['isPlaying']&&!0x0!==_0x2c8558)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x69efa0,this['id']);
else{
var _0x1a3e3a=this['settings']['spritemap'],_0x2eccbf;
if(void 0x0!==_0x1a3e3a[_0x69efa0])_0x2eccbf=_0x1a3e3a[_0x69efa0]['start'];
else{
if('number'===typeof _0x69efa0){
_0x2eccbf=_0x69efa0;
for(var _0x55da80 in _0x1a3e3a)if(_0x2eccbf>=_0x1a3e3a[_0x55da80]['start']&&_0x2eccbf<=_0x1a3e3a[_0x55da80]['end']){
_0x69efa0=_0x55da80;
break;

}
}
}void 0x0!==_0x2eccbf&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x1a3e3a[_0x69efa0])&&(this['isPlaying']=this['settings']['spritemap'][_0x69efa0],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x2eccbf));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x3f671b){
_0x3f671b='number'===typeof _0x3f671b?_0x3f671b:this['__lastPosition'];
if(null!==_0x3f671b)return this['play'](_0x3f671b),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x1397e1){
return this['context']['volume']=_0x1397e1,0.0001>Math['abs'](this['context']['volume']-_0x1397e1)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x3d7f4a){
try{
return this['context']['currentTime']=_0x3d7f4a,!0x0;

}catch(_0x2e873f){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x8727ed){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x8727ed),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0xa65041){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0xa65041):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x22f5a7){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x42cc64 in this['defaults'])this['settings'][_0x42cc64]=this['defaults'][_0x42cc64];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x22f5a7)){
for(var _0x5410d3 in _0x22f5a7)this['settings'][_0x5410d3]=_0x22f5a7[_0x5410d3];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x3028b5=window['Audio']&&new Audio();
if(_0x3028b5&&_0x3028b5['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x2d1967=[{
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
}],_0x4c588a,_0x58bde1,_0x569e39=0x0,_0x556c4f=_0x2d1967['length'];
_0x569e39<_0x556c4f;
_0x569e39++)if(_0x58bde1=_0x2d1967[_0x569e39]['e'],_0x2d1967[_0x569e39]['m']['length']&&'object'===typeof _0x2d1967[_0x569e39]['m']){
for(var _0x456fa8=0x0,_0xe8cc62=_0x2d1967[_0x569e39]['m']['length'];
_0x456fa8<_0xe8cc62;
_0x456fa8++)if(_0x4c588a=_0x2d1967[_0x569e39]['m'][_0x456fa8],''!==_0x3028b5['canPlayType'](_0x4c588a)){
this['codecs'][_0x58bde1]=_0x4c588a;
break;

}else this['codecs'][_0x58bde1]||(this['codecs'][_0x58bde1]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x3028b5['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x3028b5['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0xc68ce0){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x157a24){
return this['__players']&&void 0x0!==this['__players'][_0x157a24]?this['__players'][_0x157a24]:null;

},'__getClone':function(_0x5d45a2,_0x456b9d){
for(var _0x43070a in this['__clones']){
var _0x41518f=this['__clones'][_0x43070a];
if(null===_0x41518f['isPlaying']&&_0x41518f['origin']===_0x5d45a2)return _0x41518f;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x456b9d)){
_0x43070a={

};
for(var _0x34f518 in _0x456b9d)_0x43070a[_0x34f518]=_0x456b9d[_0x34f518];
return _0x43070a['autoplay']=!0x1,_0x34f518=new jukebox['Player'](_0x43070a,_0x5d45a2),_0x34f518['isClone']=!0x0,_0x34f518['wasReady']=!0x1,this['__clones'][_0x34f518['id']]=_0x34f518;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x204ffd=this['__queue'][0x0],_0x51dee2=this['__getPlayerById'](_0x204ffd['origin']);
if(null!==_0x51dee2){
var _0x18b141=this['__getClone'](_0x204ffd['origin'],_0x51dee2['settings']);
null!==_0x18b141&&(!0x0===this['features']['volume']&&(_0x51dee2=this['__players'][_0x204ffd['origin']])&&_0x18b141['setVolume'](_0x51dee2['getVolume']()),this['add'](_0x18b141),_0x18b141['play'](_0x204ffd['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x18b141 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x204ffd=this['__queue'][0x0],_0x51dee2=this['__getPlayerById'](_0x204ffd['origin']),null!==_0x51dee2&&_0x51dee2['play'](_0x204ffd['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x204ffd=this['__players'][_0x18b141],_0x51dee2=_0x204ffd['getCurrentTime']()||0x0,_0x204ffd['isPlaying']&&!0x1===_0x204ffd['wasReady']?_0x204ffd['wasReady']=_0x204ffd['setCurrentTime'](_0x204ffd['isPlaying']['start']):_0x204ffd['isPlaying']&&!0x0===_0x204ffd['wasReady']?_0x51dee2>_0x204ffd['isPlaying']['end']&&(!0x0===_0x204ffd['isPlaying']['loop']?_0x204ffd['play'](_0x204ffd['isPlaying']['start'],!0x0):_0x204ffd['stop']()):_0x204ffd['isClone']&&null===_0x204ffd['isPlaying']?this['remove'](_0x204ffd):void 0x0!==_0x204ffd['backgroundMusic']&&null===_0x204ffd['isPlaying']&&_0x51dee2>_0x204ffd['backgroundMusic']['end']&&_0x204ffd['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x110ca5){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x110ca5)&&(_0x110ca5=[_0x110ca5]);
for(var _0x307a87=0x0,_0xc26c=_0x110ca5['length'];
_0x307a87<_0xc26c;
_0x307a87++){
var _0x3c8724=_0x110ca5[_0x307a87],_0x5b6322=_0x3c8724['match'](/\.([^\.]*)$/)[0x1];
if(_0x5b6322&&this['codecs'][_0x5b6322])return _0x3c8724;

}return null;

},'add':function(_0x5c292d){
return _0x5c292d instanceof jukebox['Player']&&void 0x0===this['__players'][_0x5c292d['id']]?(this['__playersLength']++,this['__players'][_0x5c292d['id']]=_0x5c292d,!0x0):!0x1;

},'remove':function(_0x2f0b53){
return _0x2f0b53 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x2f0b53['id']]?(this['__playersLength']--,delete this['__players'][_0x2f0b53['id']],!0x0):!0x1;

},'addToQueue':function(_0x248ee6,_0x221240){
return('string'===typeof _0x248ee6||'number'===typeof _0x248ee6)&&void 0x0!==this['__players'][_0x221240]?(this['__queue']['push']({
'pointer':_0x248ee6,'origin':_0x221240
}),!0x0):!0x1;

}
},(function(){
var _0x7b2053=function(){
this['init']();

};
_0x7b2053['prototype']={
'init':function(){
var _0x304b31=this||_0x29211e;
return _0x304b31['_counter']=0x3e8,_0x304b31['_html5AudioPool']=[],_0x304b31['html5PoolSize']=0xa,_0x304b31['_codecs']={

},_0x304b31['_howls']=[],_0x304b31['_muted']=!0x1,_0x304b31['_volume']=0x1,_0x304b31['_canPlayEvent']='canplaythrough',_0x304b31['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x304b31['masterGain']=null,_0x304b31['noAudio']=!0x1,_0x304b31['usingWebAudio']=!0x0,_0x304b31['autoSuspend']=!0x1,_0x304b31['ctx']=null,_0x304b31['autoUnlock']=!0x0,_0x304b31['_setup'](),_0x304b31;

},'volume':function(_0x1e8685){
var _0x479dd5=this||_0x29211e;
_0x1e8685=parseFloat(_0x1e8685),_0x479dd5['ctx']||_0x5ab806();
if('undefined'!==typeof _0x1e8685&&0x0<=_0x1e8685&&0x1>=_0x1e8685){
_0x479dd5['_volume']=_0x1e8685;
if(_0x479dd5['_muted'])return _0x479dd5;
_0x479dd5['usingWebAudio']&&_0x479dd5['masterGain']['gain']['setValueAtTime'](_0x1e8685,_0x29211e['ctx']['currentTime']);
for(var _0x5568b7=0x0;
_0x5568b7<_0x479dd5['_howls']['length'];
_0x5568b7++)if(!_0x479dd5['_howls'][_0x5568b7]['_webAudio'])for(var _0x30e64b=_0x479dd5['_howls'][_0x5568b7]['_getSoundIds'](),_0x13346a=0x0;
_0x13346a<_0x30e64b['length'];
_0x13346a++){
var _0x34c3e6=_0x479dd5['_howls'][_0x5568b7]['_soundById'](_0x30e64b[_0x13346a]);
_0x34c3e6&&_0x34c3e6['_node']&&(_0x34c3e6['_node']['volume']=_0x34c3e6['_volume']*_0x1e8685);

}return _0x479dd5;

}return _0x479dd5['_volume'];

},'mute':function(_0x3a9ecc){
var _0x3345bf=this||_0x29211e;
_0x3345bf['ctx']||_0x5ab806(),_0x3345bf['_muted']=_0x3a9ecc,_0x3345bf['usingWebAudio']&&_0x3345bf['masterGain']['gain']['setValueAtTime'](_0x3a9ecc?0x0:_0x3345bf['_volume'],_0x29211e['ctx']['currentTime']);
for(var _0x22a269=0x0;
_0x22a269<_0x3345bf['_howls']['length'];
_0x22a269++)if(!_0x3345bf['_howls'][_0x22a269]['_webAudio'])for(var _0x5dad4c=_0x3345bf['_howls'][_0x22a269]['_getSoundIds'](),_0x2a221d=0x0;
_0x2a221d<_0x5dad4c['length'];
_0x2a221d++){
var _0x511c72=_0x3345bf['_howls'][_0x22a269]['_soundById'](_0x5dad4c[_0x2a221d]);
_0x511c72&&_0x511c72['_node']&&(_0x511c72['_node']['muted']=_0x3a9ecc?!0x0:_0x511c72['_muted']);

}return _0x3345bf;

},'stop':function(){
for(var _0x2a52b1=this||_0x29211e,_0x316a6a=0x0;
_0x316a6a<_0x2a52b1['_howls']['length'];
_0x316a6a++)_0x2a52b1['_howls'][_0x316a6a]['stop']();
return _0x2a52b1;

},'unload':function(){
for(var _0x48cbf4=this||_0x29211e,_0x495460=_0x48cbf4['_howls']['length']-0x1;
0x0<=_0x495460;
_0x495460--)_0x48cbf4['_howls'][_0x495460]['unload']();
return _0x48cbf4['usingWebAudio']&&_0x48cbf4['ctx']&&'undefined'!==typeof _0x48cbf4['ctx']['close']&&(_0x48cbf4['ctx']['close'](),_0x48cbf4['ctx']=null,_0x5ab806()),_0x48cbf4;

},'codecs':function(_0x404719){
return(this||_0x29211e)['_codecs'][_0x404719['replace'](/^x-/,'')];

},'_setup':function(){
var _0x38e3ed=this||_0x29211e;
_0x38e3ed['state']=_0x38e3ed['ctx']?_0x38e3ed['ctx']['state']||'suspended':'suspended',_0x38e3ed['_autoSuspend']();
if(!_0x38e3ed['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x3a2bb6=new Audio();
'undefined'===typeof _0x3a2bb6['oncanplaythrough']&&(_0x38e3ed['_canPlayEvent']='canplay');

}catch(_0x10384a){
_0x38e3ed['noAudio']=!0x0;

}else _0x38e3ed['noAudio']=!0x0;

}try{
_0x3a2bb6=new Audio(),_0x3a2bb6['muted']&&(_0x38e3ed['noAudio']=!0x0);

}catch(_0xc7c17b){

}return _0x38e3ed['noAudio']||_0x38e3ed['_setupCodecs'](),_0x38e3ed;

},'_setupCodecs':function(){
var _0x3a56a5=this||_0x29211e,_0x491d0e=null;
try{
_0x491d0e='undefined'!==typeof Audio?new Audio():null;

}catch(_0x239318){
return _0x3a56a5;

}if(!_0x491d0e||'function'!==typeof _0x491d0e['canPlayType'])return _0x3a56a5;
var _0x5b7710=_0x491d0e['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x38334d=_0x3a56a5['_navigator']&&_0x3a56a5['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x38334d=_0x38334d&&0x21>parseInt(_0x38334d[0x0]['split']('/')[0x1],0xa);
return _0x3a56a5['_codecs']={
'mp3':!(_0x38334d||!_0x5b7710&&!_0x491d0e['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x5b7710,'opus':!!_0x491d0e['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x491d0e['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x491d0e['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x491d0e['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x491d0e['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x491d0e['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x491d0e['canPlayType']('audio/x-m4a;
')||_0x491d0e['canPlayType']('audio/m4a;
')||_0x491d0e['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x491d0e['canPlayType']('audio/x-m4b;
')||_0x491d0e['canPlayType']('audio/m4b;
')||_0x491d0e['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x491d0e['canPlayType']('audio/x-mp4;
')||_0x491d0e['canPlayType']('audio/mp4;
')||_0x491d0e['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x491d0e['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x491d0e['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x491d0e['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x491d0e['canPlayType']('audio/x-flac;
')||_0x491d0e['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x3a56a5;

},'_unlockAudio':function(){
var _0x1e9ba8=this||_0x29211e;
if(!_0x1e9ba8['_audioUnlocked']&&_0x1e9ba8['ctx']){
_0x1e9ba8['_audioUnlocked']=!0x1,_0x1e9ba8['autoUnlock']=!0x1,!_0x1e9ba8['_mobileUnloaded']&&0xac44!==_0x1e9ba8['ctx']['sampleRate']&&(_0x1e9ba8['_mobileUnloaded']=!0x0,_0x1e9ba8['unload']()),_0x1e9ba8['_scratchBuffer']=_0x1e9ba8['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x1c4135=function(){
for(;
_0x1e9ba8['_html5AudioPool']['length']<_0x1e9ba8['html5PoolSize'];
)try{
var _0x2aee15=new Audio();
_0x2aee15['_unlocked']=!0x0,_0x1e9ba8['_releaseHtml5Audio'](_0x2aee15);

}catch(_0x4a890c){
_0x1e9ba8['noAudio']=!0x0;
break;

}for(_0x2aee15=0x0;
_0x2aee15<_0x1e9ba8['_howls']['length'];
_0x2aee15++)if(!_0x1e9ba8['_howls'][_0x2aee15]['_webAudio'])for(var _0x4e280b=_0x1e9ba8['_howls'][_0x2aee15]['_getSoundIds'](),_0x4c47b6=0x0;
_0x4c47b6<_0x4e280b['length'];
_0x4c47b6++){
var _0x3ae035=_0x1e9ba8['_howls'][_0x2aee15]['_soundById'](_0x4e280b[_0x4c47b6]);
_0x3ae035&&_0x3ae035['_node']&&!_0x3ae035['_node']['_unlocked']&&(_0x3ae035['_node']['_unlocked']=!0x0,_0x3ae035['_node']['load']());

}_0x1e9ba8['_autoResume']();
var _0x340afe=_0x1e9ba8['ctx']['createBufferSource']();
_0x340afe['buffer']=_0x1e9ba8['_scratchBuffer'],_0x340afe['connect'](_0x1e9ba8['ctx']['destination']),'undefined'===typeof _0x340afe['start']?_0x340afe['noteOn'](0x0):_0x340afe['start'](0x0),'function'===typeof _0x1e9ba8['ctx']['resume']&&_0x1e9ba8['ctx']['resume'](),_0x340afe['onended']=function(){
_0x340afe['disconnect'](0x0),_0x1e9ba8['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x1c4135,!0x0),document['removeEventListener']('touchend',_0x1c4135,!0x0),document['removeEventListener']('click',_0x1c4135,!0x0);
for(var _0x7a42e5=0x0;
_0x7a42e5<_0x1e9ba8['_howls']['length'];
_0x7a42e5++)_0x1e9ba8['_howls'][_0x7a42e5]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x1c4135,!0x0),document['addEventListener']('touchend',_0x1c4135,!0x0),document['addEventListener']('click',_0x1c4135,!0x0),_0x1e9ba8;

}
},'_obtainHtml5Audio':function(){
var _0x4846a5=this||_0x29211e;
if(_0x4846a5['_html5AudioPool']['length'])return _0x4846a5['_html5AudioPool']['pop']();
return(_0x4846a5=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x4846a5 instanceof Promise||'function'===typeof _0x4846a5['then'])&&_0x4846a5['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x23557b){
var _0x22c067=this||_0x29211e;
return _0x23557b['_unlocked']&&_0x22c067['_html5AudioPool']['push'](_0x23557b),_0x22c067;

},'_autoSuspend':function(){
var _0x1b69ad=this;
if(_0x1b69ad['autoSuspend']&&_0x1b69ad['ctx']&&'undefined'!==typeof _0x1b69ad['ctx']['suspend']&&_0x29211e['usingWebAudio']){
for(var _0x9c25f6=0x0;
_0x9c25f6<_0x1b69ad['_howls']['length'];
_0x9c25f6++)if(_0x1b69ad['_howls'][_0x9c25f6]['_webAudio']){
for(var _0x566c2f=0x0;
_0x566c2f<_0x1b69ad['_howls'][_0x9c25f6]['_sounds']['length'];
_0x566c2f++)if(!_0x1b69ad['_howls'][_0x9c25f6]['_sounds'][_0x566c2f]['_paused'])return _0x1b69ad;

}return _0x1b69ad['_suspendTimer']&&clearTimeout(_0x1b69ad['_suspendTimer']),_0x1b69ad['_suspendTimer']=setTimeout(function(){
if(_0x1b69ad['autoSuspend']){
_0x1b69ad['_suspendTimer']=null,_0x1b69ad['state']='suspending';
var _0x53fc45=function(){
_0x1b69ad['state']='suspended',_0x1b69ad['_resumeAfterSuspend']&&(delete _0x1b69ad['_resumeAfterSuspend'],_0x1b69ad['_autoResume']());

};
_0x1b69ad['ctx']['suspend']()['then'](_0x53fc45,_0x53fc45);

}
},0x7530),_0x1b69ad;

}
},'_autoResume':function(){
var _0x549984=this;
if(_0x549984['ctx']&&'undefined'!==typeof _0x549984['ctx']['resume']&&_0x29211e['usingWebAudio'])return'running'===_0x549984['state']&&'interrupted'!==_0x549984['ctx']['state']&&_0x549984['_suspendTimer']?(clearTimeout(_0x549984['_suspendTimer']),_0x549984['_suspendTimer']=null):'suspended'===_0x549984['state']||'running'===_0x549984['state']&&'interrupted'===_0x549984['ctx']['state']?(_0x549984['ctx']['resume']()['then'](function(){
_0x549984['state']='running';
for(var _0x518d0b=0x0;
_0x518d0b<_0x549984['_howls']['length'];
_0x518d0b++)_0x549984['_howls'][_0x518d0b]['_emit']('resume');

}),_0x549984['_suspendTimer']&&(clearTimeout(_0x549984['_suspendTimer']),_0x549984['_suspendTimer']=null)):'suspending'===_0x549984['state']&&(_0x549984['_resumeAfterSuspend']=!0x0),_0x549984;

}
};
var _0x29211e=new _0x7b2053(),_0x2bd826=function(_0x137361){
!_0x137361['src']||0x0===_0x137361['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x137361);

};
_0x2bd826['prototype']={
'init':function(_0x1750fd){
var _0x248cf4=this;
return _0x29211e['ctx']||_0x5ab806(),_0x248cf4['_autoplay']=_0x1750fd['autoplay']||!0x1,_0x248cf4['_format']='string'!==typeof _0x1750fd['format']?_0x1750fd['format']:[_0x1750fd['format']],_0x248cf4['_html5']=_0x1750fd['html5']||!0x1,_0x248cf4['_muted']=_0x1750fd['mute']||!0x1,_0x248cf4['_loop']=_0x1750fd['loop']||!0x1,_0x248cf4['_pool']=_0x1750fd['pool']||0x5,_0x248cf4['_preload']='boolean'===typeof _0x1750fd['preload']||'metadata'===_0x1750fd['preload']?_0x1750fd['preload']:!0x0,_0x248cf4['_rate']=_0x1750fd['rate']||0x1,_0x248cf4['_sprite']=_0x1750fd['sprite']||{

},_0x248cf4['_src']='string'!==typeof _0x1750fd['src']?_0x1750fd['src']:[_0x1750fd['src']],_0x248cf4['_volume']=void 0x0!==_0x1750fd['volume']?_0x1750fd['volume']:0x1,_0x248cf4['_xhr']={
'method':_0x1750fd['xhr']&&_0x1750fd['xhr']['method']?_0x1750fd['xhr']['method']:'GET','headers':_0x1750fd['xhr']&&_0x1750fd['xhr']['headers']?_0x1750fd['xhr']['headers']:null,'withCredentials':_0x1750fd['xhr']&&_0x1750fd['xhr']['withCredentials']?_0x1750fd['xhr']['withCredentials']:!0x1
},_0x248cf4['_duration']=0x0,_0x248cf4['_state']='unloaded',_0x248cf4['_sounds']=[],_0x248cf4['_endTimers']={

},_0x248cf4['_queue']=[],_0x248cf4['_playLock']=!0x1,_0x248cf4['_onend']=_0x1750fd['onend']?[{
'fn':_0x1750fd['onend']
}]:[],_0x248cf4['_onfade']=_0x1750fd['onfade']?[{
'fn':_0x1750fd['onfade']
}]:[],_0x248cf4['_onload']=_0x1750fd['onload']?[{
'fn':_0x1750fd['onload']
}]:[],_0x248cf4['_onloaderror']=_0x1750fd['onloaderror']?[{
'fn':_0x1750fd['onloaderror']
}]:[],_0x248cf4['_onplayerror']=_0x1750fd['onplayerror']?[{
'fn':_0x1750fd['onplayerror']
}]:[],_0x248cf4['_onpause']=_0x1750fd['onpause']?[{
'fn':_0x1750fd['onpause']
}]:[],_0x248cf4['_onplay']=_0x1750fd['onplay']?[{
'fn':_0x1750fd['onplay']
}]:[],_0x248cf4['_onstop']=_0x1750fd['onstop']?[{
'fn':_0x1750fd['onstop']
}]:[],_0x248cf4['_onmute']=_0x1750fd['onmute']?[{
'fn':_0x1750fd['onmute']
}]:[],_0x248cf4['_onvolume']=_0x1750fd['onvolume']?[{
'fn':_0x1750fd['onvolume']
}]:[],_0x248cf4['_onrate']=_0x1750fd['onrate']?[{
'fn':_0x1750fd['onrate']
}]:[],_0x248cf4['_onseek']=_0x1750fd['onseek']?[{
'fn':_0x1750fd['onseek']
}]:[],_0x248cf4['_onunlock']=_0x1750fd['onunlock']?[{
'fn':_0x1750fd['onunlock']
}]:[],_0x248cf4['_onresume']=[],_0x248cf4['_webAudio']=_0x29211e['usingWebAudio']&&!_0x248cf4['_html5'],'undefined'!==typeof _0x29211e['ctx']&&_0x29211e['ctx']&&_0x29211e['autoUnlock']&&_0x29211e['_unlockAudio'](),_0x29211e['_howls']['push'](_0x248cf4),_0x248cf4['_autoplay']&&_0x248cf4['_queue']['push']({
'event':'play','action':function(){
_0x248cf4['play']();

}
}),_0x248cf4['_preload']&&'none'!==_0x248cf4['_preload']&&_0x248cf4['load'](),_0x248cf4;

},'load':function(){
var _0x5f0064=null;
if(_0x29211e['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x5e22fb=0x0;
_0x5e22fb<this['_src']['length'];
_0x5e22fb++){
var _0x108092,_0x23befb;
if(this['_format']&&this['_format'][_0x5e22fb])_0x108092=this['_format'][_0x5e22fb];
else{
_0x23befb=this['_src'][_0x5e22fb];
if('string'!==typeof _0x23befb){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x108092=/^data:audio\/([^;
,]+);
/i['exec'](_0x23befb))||(_0x108092=/\.([^.]+)$/['exec'](_0x23befb['split']('?',0x1)[0x0])),_0x108092&&(_0x108092=_0x108092[0x1]['toLowerCase']());

}_0x108092||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x108092&&_0x29211e['codecs'](_0x108092)){
_0x5f0064=this['_src'][_0x5e22fb];
break;

}
}if(_0x5f0064){
this['_src']=_0x5f0064,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x5f0064['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x283aba(this);
if(this['_webAudio']){
var _0x847c84=this,_0x3a66ee=_0x847c84['_src'];
if(_0x394a2f[_0x3a66ee])_0x847c84['_duration']=_0x394a2f[_0x3a66ee]['duration'],_0xa1569e(_0x847c84);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x3a66ee)){
_0x5f0064=atob(_0x3a66ee['split'](',')[0x1]),_0x5e22fb=new Uint8Array(_0x5f0064['length']);
for(_0x108092=0x0;
_0x108092<_0x5f0064['length'];
++_0x108092)_0x5e22fb[_0x108092]=_0x5f0064['charCodeAt'](_0x108092);
_0x393a48(_0x5e22fb['buffer'],_0x847c84);

}else{
var _0x53c8f3=new XMLHttpRequest();
_0x53c8f3['open'](_0x847c84['_xhr']['method'],_0x3a66ee,!0x0),_0x53c8f3['withCredentials']=_0x847c84['_xhr']['withCredentials'],_0x53c8f3['responseType']='arraybuffer',_0x847c84['_xhr']['headers']&&Object['keys'](_0x847c84['_xhr']['headers'])['forEach'](function(_0x42050d){
_0x53c8f3['setRequestHeader'](_0x42050d,_0x847c84['_xhr']['headers'][_0x42050d]);

}),_0x53c8f3['onload']=function(){
var _0x2ebdb3=(_0x53c8f3['status']+'')[0x0];
'0'!==_0x2ebdb3&&'2'!==_0x2ebdb3&&'3'!==_0x2ebdb3?_0x847c84['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x53c8f3['status']+'.'):_0x393a48(_0x53c8f3['response'],_0x847c84);

},_0x53c8f3['onerror']=function(){
_0x847c84['_webAudio']&&(_0x847c84['_html5']=!0x0,_0x847c84['_webAudio']=!0x1,_0x847c84['_sounds']=[],delete _0x394a2f[_0x3a66ee],_0x847c84['load']());

};
try{
_0x53c8f3['send']();

}catch(_0x1c9a04){
_0x53c8f3['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x4a326c,_0x273798){
var _0x15e528=this,_0x23630a=null;
if('number'===typeof _0x4a326c)_0x23630a=_0x4a326c,_0x4a326c=null;
else{
if('string'===typeof _0x4a326c&&'loaded'===_0x15e528['_state']&&!_0x15e528['_sprite'][_0x4a326c])return null;
if('undefined'===typeof _0x4a326c&&(_0x4a326c='__default',!_0x15e528['_playLock'])){
for(var _0x1d7b51=0x0,_0x36e8b2=0x0;
_0x36e8b2<_0x15e528['_sounds']['length'];
_0x36e8b2++)_0x15e528['_sounds'][_0x36e8b2]['_paused']&&!_0x15e528['_sounds'][_0x36e8b2]['_ended']&&(_0x1d7b51++,_0x23630a=_0x15e528['_sounds'][_0x36e8b2]['_id']);
0x1===_0x1d7b51?_0x4a326c=null:_0x23630a=null;

}
}var _0x197902=_0x23630a?_0x15e528['_soundById'](_0x23630a):_0x15e528['_inactiveSound']();
if(!_0x197902)return null;
_0x23630a&&!_0x4a326c&&(_0x4a326c=_0x197902['_sprite']||'__default');
if('loaded'!==_0x15e528['_state']){
_0x197902['_sprite']=_0x4a326c,_0x197902['_ended']=!0x1;
var _0x2cf14e=_0x197902['_id'];
return _0x15e528['_queue']['push']({
'event':'play','action':function(){
_0x15e528['play'](_0x2cf14e);

}
}),_0x2cf14e;

}if(_0x23630a&&!_0x197902['_paused'])return _0x273798||_0x15e528['_loadQueue']('play'),_0x197902['_id'];
_0x15e528['_webAudio']&&_0x29211e['_autoResume']();
var _0x361d50=Math['max'](0x0,0x0<_0x197902['_seek']?_0x197902['_seek']:_0x15e528['_sprite'][_0x4a326c][0x0]/0x3e8),_0x5d79b0=Math['max'](0x0,(_0x15e528['_sprite'][_0x4a326c][0x0]+_0x15e528['_sprite'][_0x4a326c][0x1])/0x3e8-_0x361d50),_0x3756d8=0x3e8*_0x5d79b0/Math['abs'](_0x197902['_rate']),_0x289c0f=_0x15e528['_sprite'][_0x4a326c][0x0]/0x3e8,_0x4f1c6e=(_0x15e528['_sprite'][_0x4a326c][0x0]+_0x15e528['_sprite'][_0x4a326c][0x1])/0x3e8;
_0x197902['_sprite']=_0x4a326c,_0x197902['_ended']=!0x1;
var _0x53c9ac=function(){
_0x197902['_paused']=!0x1,_0x197902['_seek']=_0x361d50,_0x197902['_start']=_0x289c0f,_0x197902['_stop']=_0x4f1c6e,_0x197902['_loop']=!(!_0x197902['_loop']&&!_0x15e528['_sprite'][_0x4a326c][0x2]);

};
if(_0x361d50>=_0x4f1c6e)_0x15e528['_ended'](_0x197902);
else{
var _0x502b23=_0x197902['_node'];
if(_0x15e528['_webAudio'])_0x23630a=function(){
_0x15e528['_playLock']=!0x1,_0x53c9ac(),_0x15e528['_refreshBuffer'](_0x197902),_0x502b23['gain']['setValueAtTime'](_0x197902['_muted']||_0x15e528['_muted']?0x0:_0x197902['_volume'],_0x29211e['ctx']['currentTime']),_0x197902['_playStart']=_0x29211e['ctx']['currentTime'],'undefined'===typeof _0x502b23['bufferSource']['start']?_0x197902['_loop']?_0x502b23['bufferSource']['noteGrainOn'](0x0,_0x361d50,0x15180):_0x502b23['bufferSource']['noteGrainOn'](0x0,_0x361d50,_0x5d79b0):_0x197902['_loop']?_0x502b23['bufferSource']['start'](0x0,_0x361d50,0x15180):_0x502b23['bufferSource']['start'](0x0,_0x361d50,_0x5d79b0),Infinity!==_0x3756d8&&(_0x15e528['_endTimers'][_0x197902['_id']]=setTimeout(_0x15e528['_ended']['bind'](_0x15e528,_0x197902),_0x3756d8)),_0x273798||setTimeout(function(){
_0x15e528['_emit']('play',_0x197902['_id']),_0x15e528['_loadQueue']();

},0x0);

},'running'===_0x29211e['state']&&'interrupted'!==_0x29211e['ctx']['state']?_0x23630a():(_0x15e528['_playLock']=!0x0,_0x15e528['once']('resume',_0x23630a),_0x15e528['_clearTimer'](_0x197902['_id']));
else{
var _0x2ccb8a=function(){
_0x502b23['currentTime']=_0x361d50,_0x502b23['muted']=_0x197902['_muted']||_0x15e528['_muted']||_0x29211e['_muted']||_0x502b23['muted'],_0x502b23['volume']=_0x197902['_volume']*_0x29211e['volume'](),_0x502b23['playbackRate']=_0x197902['_rate'];
try{
var _0x23a2de=_0x502b23['play']();
_0x23a2de&&'undefined'!==typeof Promise&&(_0x23a2de instanceof Promise||'function'===typeof _0x23a2de['then'])?(_0x15e528['_playLock']=!0x0,_0x53c9ac(),_0x23a2de['then'](function(){
_0x15e528['_playLock']=!0x1,_0x502b23['_unlocked']=!0x0,_0x273798||(_0x15e528['_emit']('play',_0x197902['_id']),_0x15e528['_loadQueue']());

})['catch'](function(){
_0x15e528['_playLock']=!0x1,_0x15e528['_emit']('playerror',_0x197902['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x197902['_ended']=!0x0,_0x197902['_paused']=!0x0;

})):_0x273798||(_0x15e528['_playLock']=!0x1,_0x53c9ac(),_0x15e528['_emit']('play',_0x197902['_id']),_0x15e528['_loadQueue']()),_0x502b23['playbackRate']=_0x197902['_rate'],_0x502b23['paused']?_0x15e528['_emit']('playerror',_0x197902['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x4a326c||_0x197902['_loop']?_0x15e528['_endTimers'][_0x197902['_id']]=setTimeout(_0x15e528['_ended']['bind'](_0x15e528,_0x197902),_0x3756d8):(_0x15e528['_endTimers'][_0x197902['_id']]=function(){
_0x15e528['_ended'](_0x197902),_0x502b23['removeEventListener']('ended',_0x15e528['_endTimers'][_0x197902['_id']],!0x1);

},_0x502b23['addEventListener']('ended',_0x15e528['_endTimers'][_0x197902['_id']],!0x1));

}catch(_0x11de58){
_0x15e528['_emit']('playerror',_0x197902['_id'],_0x11de58);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x502b23['src']&&(_0x502b23['src']=_0x15e528['_src'],_0x502b23['load']()),_0x23630a=window&&window['ejecta']||!_0x502b23['readyState']&&_0x29211e['_navigator']['isCocoonJS'];
if(0x3<=_0x502b23['readyState']||_0x23630a)_0x2ccb8a();
else{
_0x15e528['_playLock']=!0x0;
var _0x5ddb03=function(){
_0x2ccb8a(),_0x502b23['removeEventListener'](_0x29211e['_canPlayEvent'],_0x5ddb03,!0x1);

};
_0x502b23['addEventListener'](_0x29211e['_canPlayEvent'],_0x5ddb03,!0x1),_0x15e528['_clearTimer'](_0x197902['_id']);

}
}return _0x197902['_id'];

}
},'pause':function(_0x526c10,_0x4bd0e3){
var _0x5e9910=this;
if('loaded'!==_0x5e9910['_state']||_0x5e9910['_playLock'])return _0x5e9910['_queue']['push']({
'event':'pause','action':function(){
_0x5e9910['pause'](_0x526c10);

}
}),_0x5e9910;
for(var _0x2d6db4=_0x5e9910['_getSoundIds'](_0x526c10),_0x4a68c2=0x0;
_0x4a68c2<_0x2d6db4['length'];
_0x4a68c2++){
_0x5e9910['_clearTimer'](_0x2d6db4[_0x4a68c2]);
var _0x1c5f9d=_0x5e9910['_soundById'](_0x2d6db4[_0x4a68c2]);
if(_0x1c5f9d&&!_0x1c5f9d['_paused']&&(_0x1c5f9d['_seek']=_0x5e9910['seek'](_0x2d6db4[_0x4a68c2]),_0x1c5f9d['_rateSeek']=0x0,_0x1c5f9d['_paused']=!0x0,_0x5e9910['_stopFade'](_0x2d6db4[_0x4a68c2]),_0x1c5f9d['_node'])){
if(_0x5e9910['_webAudio']){
if(!_0x1c5f9d['_node']['bufferSource'])continue;
'undefined'===typeof _0x1c5f9d['_node']['bufferSource']['stop']?_0x1c5f9d['_node']['bufferSource']['noteOff'](0x0):_0x1c5f9d['_node']['bufferSource']['stop'](0x0),_0x5e9910['_cleanBuffer'](_0x1c5f9d['_node']);

}else(!isNaN(_0x1c5f9d['_node']['duration'])||Infinity===_0x1c5f9d['_node']['duration'])&&_0x1c5f9d['_node']['pause']();

}_0x4bd0e3||_0x5e9910['_emit']('pause',_0x1c5f9d?_0x1c5f9d['_id']:null);

}return _0x5e9910;

},'stop':function(_0x41de9d,_0x2d3eca){
var _0x38e273=this;
if('loaded'!==_0x38e273['_state']||_0x38e273['_playLock'])return _0x38e273['_queue']['push']({
'event':'stop','action':function(){
_0x38e273['stop'](_0x41de9d);

}
}),_0x38e273;
for(var _0x40440b=_0x38e273['_getSoundIds'](_0x41de9d),_0x37e73f=0x0;
_0x37e73f<_0x40440b['length'];
_0x37e73f++){
_0x38e273['_clearTimer'](_0x40440b[_0x37e73f]);
var _0x18dcb9=_0x38e273['_soundById'](_0x40440b[_0x37e73f]);
if(_0x18dcb9){
_0x18dcb9['_seek']=_0x18dcb9['_start']||0x0,_0x18dcb9['_rateSeek']=0x0,_0x18dcb9['_paused']=!0x0,_0x18dcb9['_ended']=!0x0,_0x38e273['_stopFade'](_0x40440b[_0x37e73f]);
if(_0x18dcb9['_node']){
if(_0x38e273['_webAudio'])_0x18dcb9['_node']['bufferSource']&&('undefined'===typeof _0x18dcb9['_node']['bufferSource']['stop']?_0x18dcb9['_node']['bufferSource']['noteOff'](0x0):_0x18dcb9['_node']['bufferSource']['stop'](0x0),_0x38e273['_cleanBuffer'](_0x18dcb9['_node']));
else{
if(!isNaN(_0x18dcb9['_node']['duration'])||Infinity===_0x18dcb9['_node']['duration'])_0x18dcb9['_node']['currentTime']=_0x18dcb9['_start']||0x0,_0x18dcb9['_node']['pause'](),Infinity===_0x18dcb9['_node']['duration']&&_0x38e273['_clearSound'](_0x18dcb9['_node']);

}
}_0x2d3eca||_0x38e273['_emit']('stop',_0x18dcb9['_id']);

}
}return _0x38e273;

},'mute':function(_0x32b90f,_0x2cdb04){
var _0xc5cae=this;
if('loaded'!==_0xc5cae['_state']||_0xc5cae['_playLock'])return _0xc5cae['_queue']['push']({
'event':'mute','action':function(){
_0xc5cae['mute'](_0x32b90f,_0x2cdb04);

}
}),_0xc5cae;
if('undefined'===typeof _0x2cdb04){
if('boolean'===typeof _0x32b90f)_0xc5cae['_muted']=_0x32b90f;
else return _0xc5cae['_muted'];

}for(var _0xe272c1=_0xc5cae['_getSoundIds'](_0x2cdb04),_0x68bab9=0x0;
_0x68bab9<_0xe272c1['length'];
_0x68bab9++){
var _0x2567b3=_0xc5cae['_soundById'](_0xe272c1[_0x68bab9]);
_0x2567b3&&(_0x2567b3['_muted']=_0x32b90f,_0x2567b3['_interval']&&_0xc5cae['_stopFade'](_0x2567b3['_id']),_0xc5cae['_webAudio']&&_0x2567b3['_node']?_0x2567b3['_node']['gain']['setValueAtTime'](_0x32b90f?0x0:_0x2567b3['_volume'],_0x29211e['ctx']['currentTime']):_0x2567b3['_node']&&(_0x2567b3['_node']['muted']=_0x29211e['_muted']?!0x0:_0x32b90f),_0xc5cae['_emit']('mute',_0x2567b3['_id']));

}return _0xc5cae;

},'volume':function(){
var _0x4d01fb=this,_0x5d3b23=arguments,_0x337304,_0x28e2f3;
if(0x0===_0x5d3b23['length'])return _0x4d01fb['_volume'];
0x1===_0x5d3b23['length']||0x2===_0x5d3b23['length']&&'undefined'===typeof _0x5d3b23[0x1]?0x0<=_0x4d01fb['_getSoundIds']()['indexOf'](_0x5d3b23[0x0])?_0x28e2f3=parseInt(_0x5d3b23[0x0],0xa):_0x337304=parseFloat(_0x5d3b23[0x0]):0x2<=_0x5d3b23['length']&&(_0x337304=parseFloat(_0x5d3b23[0x0]),_0x28e2f3=parseInt(_0x5d3b23[0x1],0xa));
var _0x2e5dd2;
if('undefined'!==typeof _0x337304&&0x0<=_0x337304&&0x1>=_0x337304){
if('loaded'!==_0x4d01fb['_state']||_0x4d01fb['_playLock'])return _0x4d01fb['_queue']['push']({
'event':'volume','action':function(){
_0x4d01fb['volume']['apply'](_0x4d01fb,_0x5d3b23);

}
}),_0x4d01fb;
'undefined'===typeof _0x28e2f3&&(_0x4d01fb['_volume']=_0x337304),_0x28e2f3=_0x4d01fb['_getSoundIds'](_0x28e2f3);
for(var _0x21d291=0x0;
_0x21d291<_0x28e2f3['length'];
_0x21d291++)if(_0x2e5dd2=_0x4d01fb['_soundById'](_0x28e2f3[_0x21d291]))_0x2e5dd2['_volume']=_0x337304,_0x5d3b23[0x2]||_0x4d01fb['_stopFade'](_0x28e2f3[_0x21d291]),_0x4d01fb['_webAudio']&&_0x2e5dd2['_node']&&!_0x2e5dd2['_muted']?_0x2e5dd2['_node']['gain']['setValueAtTime'](_0x337304,_0x29211e['ctx']['currentTime']):_0x2e5dd2['_node']&&!_0x2e5dd2['_muted']&&(_0x2e5dd2['_node']['volume']=_0x337304*_0x29211e['volume']()),_0x4d01fb['_emit']('volume',_0x2e5dd2['_id']);

}else return(_0x2e5dd2=_0x28e2f3?_0x4d01fb['_soundById'](_0x28e2f3):_0x4d01fb['_sounds'][0x0])?_0x2e5dd2['_volume']:0x0;
return _0x4d01fb;

},'fade':function(_0x48eea8,_0x5947f8,_0x267417,_0x2b0d85){
var _0x2dede4=this;
if('loaded'!==_0x2dede4['_state']||_0x2dede4['_playLock'])return _0x2dede4['_queue']['push']({
'event':'fade','action':function(){
_0x2dede4['fade'](_0x48eea8,_0x5947f8,_0x267417,_0x2b0d85);

}
}),_0x2dede4;
_0x48eea8=Math['min'](Math['max'](0x0,parseFloat(_0x48eea8)),0x1),_0x5947f8=Math['min'](Math['max'](0x0,parseFloat(_0x5947f8)),0x1),_0x267417=parseFloat(_0x267417),_0x2dede4['volume'](_0x48eea8,_0x2b0d85);
for(var _0x17729c=_0x2dede4['_getSoundIds'](_0x2b0d85),_0x54a9a3=0x0;
_0x54a9a3<_0x17729c['length'];
_0x54a9a3++){
var _0x3f6991=_0x2dede4['_soundById'](_0x17729c[_0x54a9a3]);
if(_0x3f6991){
_0x2b0d85||_0x2dede4['_stopFade'](_0x17729c[_0x54a9a3]);
if(_0x2dede4['_webAudio']&&!_0x3f6991['_muted']){
var _0x3ae23a=_0x29211e['ctx']['currentTime'],_0x591f8b=_0x3ae23a+_0x267417/0x3e8;
_0x3f6991['_volume']=_0x48eea8,_0x3f6991['_node']['gain']['setValueAtTime'](_0x48eea8,_0x3ae23a),_0x3f6991['_node']['gain']['linearRampToValueAtTime'](_0x5947f8,_0x591f8b);

}_0x2dede4['_startFadeInterval'](_0x3f6991,_0x48eea8,_0x5947f8,_0x267417,_0x17729c[_0x54a9a3],'undefined'===typeof _0x2b0d85);

}
}return _0x2dede4;

},'_startFadeInterval':function(_0x2db3fa,_0x179355,_0x17b67f,_0x285ce8,_0xa61061,_0x6ae4fa){
var _0x2048fe=this,_0x4d5fd4=_0x179355,_0x2ba584=_0x17b67f-_0x179355;
_0xa61061=Math['abs'](_0x2ba584/0.01),_0xa61061=Math['max'](0x4,0x0<_0xa61061?_0x285ce8/_0xa61061:_0x285ce8);
var _0x2348fd=Date['now']();
_0x2db3fa['_fadeTo']=_0x17b67f,_0x2db3fa['_interval']=setInterval(function(){
var _0x11f538=(Date['now']()-_0x2348fd)/_0x285ce8;
_0x2348fd=Date['now'](),_0x4d5fd4+=_0x2ba584*_0x11f538,_0x4d5fd4=0x0>_0x2ba584?Math['max'](_0x17b67f,_0x4d5fd4):Math['min'](_0x17b67f,_0x4d5fd4),_0x4d5fd4=Math['round'](0x64*_0x4d5fd4)/0x64,_0x2048fe['_webAudio']?_0x2db3fa['_volume']=_0x4d5fd4:_0x2048fe['volume'](_0x4d5fd4,_0x2db3fa['_id'],!0x0),_0x6ae4fa&&(_0x2048fe['_volume']=_0x4d5fd4);
if(_0x17b67f<_0x179355&&_0x4d5fd4<=_0x17b67f||_0x17b67f>_0x179355&&_0x4d5fd4>=_0x17b67f)clearInterval(_0x2db3fa['_interval']),_0x2db3fa['_interval']=null,_0x2db3fa['_fadeTo']=null,_0x2048fe['volume'](_0x17b67f,_0x2db3fa['_id']),_0x2048fe['_emit']('fade',_0x2db3fa['_id']);

},_0xa61061);

},'_stopFade':function(_0x2a0800){
var _0x46bf4d=this['_soundById'](_0x2a0800);
return _0x46bf4d&&_0x46bf4d['_interval']&&(this['_webAudio']&&_0x46bf4d['_node']['gain']['cancelScheduledValues'](_0x29211e['ctx']['currentTime']),clearInterval(_0x46bf4d['_interval']),_0x46bf4d['_interval']=null,this['volume'](_0x46bf4d['_fadeTo'],_0x2a0800),_0x46bf4d['_fadeTo']=null,this['_emit']('fade',_0x2a0800)),this;

},'loop':function(){
var _0x1a508c=arguments,_0x109c53,_0x497078;
if(0x0===_0x1a508c['length'])return this['_loop'];
if(0x1===_0x1a508c['length']){
if('boolean'===typeof _0x1a508c[0x0])this['_loop']=_0x109c53=_0x1a508c[0x0];
else return(_0x1a508c=this['_soundById'](parseInt(_0x1a508c[0x0],0xa)))?_0x1a508c['_loop']:!0x1;

}else 0x2===_0x1a508c['length']&&(_0x109c53=_0x1a508c[0x0],_0x497078=parseInt(_0x1a508c[0x1],0xa));
_0x497078=this['_getSoundIds'](_0x497078);
for(var _0xed9ac9=0x0;
_0xed9ac9<_0x497078['length'];
_0xed9ac9++)if(_0x1a508c=this['_soundById'](_0x497078[_0xed9ac9])){
if(_0x1a508c['_loop']=_0x109c53,this['_webAudio']&&_0x1a508c['_node']&&_0x1a508c['_node']['bufferSource']&&(_0x1a508c['_node']['bufferSource']['loop']=_0x109c53))_0x1a508c['_node']['bufferSource']['loopStart']=_0x1a508c['_start']||0x0,_0x1a508c['_node']['bufferSource']['loopEnd']=_0x1a508c['_stop'];

}return this;

},'rate':function(){
var _0x26698d=this,_0x484d86=arguments,_0x1ca5ee,_0x26703d;
0x0===_0x484d86['length']?_0x26703d=_0x26698d['_sounds'][0x0]['_id']:0x1===_0x484d86['length']?0x0<=_0x26698d['_getSoundIds']()['indexOf'](_0x484d86[0x0])?_0x26703d=parseInt(_0x484d86[0x0],0xa):_0x1ca5ee=parseFloat(_0x484d86[0x0]):0x2===_0x484d86['length']&&(_0x1ca5ee=parseFloat(_0x484d86[0x0]),_0x26703d=parseInt(_0x484d86[0x1],0xa));
var _0x14193c;
if('number'===typeof _0x1ca5ee){
if('loaded'!==_0x26698d['_state']||_0x26698d['_playLock'])return _0x26698d['_queue']['push']({
'event':'rate','action':function(){
_0x26698d['rate']['apply'](_0x26698d,_0x484d86);

}
}),_0x26698d;
'undefined'===typeof _0x26703d&&(_0x26698d['_rate']=_0x1ca5ee),_0x26703d=_0x26698d['_getSoundIds'](_0x26703d);
for(var _0x8b46c7=0x0;
_0x8b46c7<_0x26703d['length'];
_0x8b46c7++)if(_0x14193c=_0x26698d['_soundById'](_0x26703d[_0x8b46c7])){
_0x26698d['playing'](_0x26703d[_0x8b46c7])&&(_0x14193c['_rateSeek']=_0x26698d['seek'](_0x26703d[_0x8b46c7]),_0x14193c['_playStart']=_0x26698d['_webAudio']?_0x29211e['ctx']['currentTime']:_0x14193c['_playStart']),_0x14193c['_rate']=_0x1ca5ee,_0x26698d['_webAudio']&&_0x14193c['_node']&&_0x14193c['_node']['bufferSource']?_0x14193c['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x1ca5ee,_0x29211e['ctx']['currentTime']):_0x14193c['_node']&&(_0x14193c['_node']['playbackRate']=_0x1ca5ee);
var _0x224122=_0x26698d['seek'](_0x26703d[_0x8b46c7]),_0x224122=0x3e8*((_0x26698d['_sprite'][_0x14193c['_sprite']][0x0]+_0x26698d['_sprite'][_0x14193c['_sprite']][0x1])/0x3e8-_0x224122)/Math['abs'](_0x14193c['_rate']);
if(_0x26698d['_endTimers'][_0x26703d[_0x8b46c7]]||!_0x14193c['_paused'])_0x26698d['_clearTimer'](_0x26703d[_0x8b46c7]),_0x26698d['_endTimers'][_0x26703d[_0x8b46c7]]=setTimeout(_0x26698d['_ended']['bind'](_0x26698d,_0x14193c),_0x224122);
_0x26698d['_emit']('rate',_0x14193c['_id']);

}
}else return(_0x14193c=_0x26698d['_soundById'](_0x26703d))?_0x14193c['_rate']:_0x26698d['_rate'];
return _0x26698d;

},'seek':function(){
var _0x37e61f=this,_0x30a59a=arguments,_0x38e16a,_0x3a3fd5;
0x0===_0x30a59a['length']?_0x3a3fd5=_0x37e61f['_sounds'][0x0]['_id']:0x1===_0x30a59a['length']?0x0<=_0x37e61f['_getSoundIds']()['indexOf'](_0x30a59a[0x0])?_0x3a3fd5=parseInt(_0x30a59a[0x0],0xa):_0x37e61f['_sounds']['length']&&(_0x3a3fd5=_0x37e61f['_sounds'][0x0]['_id'],_0x38e16a=parseFloat(_0x30a59a[0x0])):0x2===_0x30a59a['length']&&(_0x38e16a=parseFloat(_0x30a59a[0x0]),_0x3a3fd5=parseInt(_0x30a59a[0x1],0xa));
if('undefined'===typeof _0x3a3fd5)return _0x37e61f;
if('loaded'!==_0x37e61f['_state']||_0x37e61f['_playLock'])return _0x37e61f['_queue']['push']({
'event':'seek','action':function(){
_0x37e61f['seek']['apply'](_0x37e61f,_0x30a59a);

}
}),_0x37e61f;
var _0x28d7ba=_0x37e61f['_soundById'](_0x3a3fd5);
if(_0x28d7ba){
if('number'===typeof _0x38e16a&&0x0<=_0x38e16a){
var _0x397ea3=_0x37e61f['playing'](_0x3a3fd5);
_0x397ea3&&_0x37e61f['pause'](_0x3a3fd5,!0x0),_0x28d7ba['_seek']=_0x38e16a,_0x28d7ba['_ended']=!0x1,_0x37e61f['_clearTimer'](_0x3a3fd5),!_0x37e61f['_webAudio']&&_0x28d7ba['_node']&&!isNaN(_0x28d7ba['_node']['duration'])&&(_0x28d7ba['_node']['currentTime']=_0x38e16a);
var _0x4ca878=function(){
_0x37e61f['_emit']('seek',_0x3a3fd5),_0x397ea3&&_0x37e61f['play'](_0x3a3fd5,!0x0);

};
if(_0x397ea3&&!_0x37e61f['_webAudio']){
var _0x1ad86d=function(){
_0x37e61f['_playLock']?setTimeout(_0x1ad86d,0x0):_0x4ca878();

};
setTimeout(_0x1ad86d,0x0);

}else _0x4ca878();

}else return _0x37e61f['_webAudio']?(_0x38e16a=_0x37e61f['playing'](_0x3a3fd5)?_0x29211e['ctx']['currentTime']-_0x28d7ba['_playStart']:0x0,_0x28d7ba['_seek']+((_0x28d7ba['_rateSeek']?_0x28d7ba['_rateSeek']-_0x28d7ba['_seek']:0x0)+_0x38e16a*Math['abs'](_0x28d7ba['_rate']))):_0x28d7ba['_node']['currentTime'];

}return _0x37e61f;

},'playing':function(_0x2f7395){
if('number'===typeof _0x2f7395)return(_0x2f7395=this['_soundById'](_0x2f7395))?!_0x2f7395['_paused']:!0x1;
for(_0x2f7395=0x0;
_0x2f7395<this['_sounds']['length'];
_0x2f7395++)if(!this['_sounds'][_0x2f7395]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x50026f){
var _0xe75eae=this['_duration'];
return(_0x50026f=this['_soundById'](_0x50026f))&&(_0xe75eae=this['_sprite'][_0x50026f['_sprite']][0x1]/0x3e8),_0xe75eae;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x1c3174=this['_sounds'],_0x4a440b=0x0;
_0x4a440b<_0x1c3174['length'];
_0x4a440b++)_0x1c3174[_0x4a440b]['_paused']||this['stop'](_0x1c3174[_0x4a440b]['_id']),this['_webAudio']||(this['_clearSound'](_0x1c3174[_0x4a440b]['_node']),_0x1c3174[_0x4a440b]['_node']['removeEventListener']('error',_0x1c3174[_0x4a440b]['_errorFn'],!0x1),_0x1c3174[_0x4a440b]['_node']['removeEventListener'](_0x29211e['_canPlayEvent'],_0x1c3174[_0x4a440b]['_loadFn'],!0x1),_0x29211e['_releaseHtml5Audio'](_0x1c3174[_0x4a440b]['_node'])),delete _0x1c3174[_0x4a440b]['_node'],this['_clearTimer'](_0x1c3174[_0x4a440b]['_id']);
_0x4a440b=_0x29211e['_howls']['indexOf'](this),0x0<=_0x4a440b&&_0x29211e['_howls']['splice'](_0x4a440b,0x1),_0x1c3174=!0x0;
for(_0x4a440b=0x0;
_0x4a440b<_0x29211e['_howls']['length'];
_0x4a440b++)if(_0x29211e['_howls'][_0x4a440b]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x29211e['_howls'][_0x4a440b]['_src'])){
_0x1c3174=!0x1;
break;

}return _0x394a2f&&_0x1c3174&&delete _0x394a2f[this['_src']],_0x29211e['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x4fb8f1,_0x582e3a,_0x1a145c,_0x285a69){
return _0x4fb8f1=this['_on'+_0x4fb8f1],'function'===typeof _0x582e3a&&_0x4fb8f1['push'](_0x285a69?{
'id':_0x1a145c,'fn':_0x582e3a,'once':_0x285a69
}:{
'id':_0x1a145c,'fn':_0x582e3a
}),this;

},'off':function(_0x36c179,_0x3d7df4,_0x511788){
var _0x4c8673=this['_on'+_0x36c179],_0x8c6a4b=0x0;
'number'===typeof _0x3d7df4&&(_0x511788=_0x3d7df4,_0x3d7df4=null);
if(_0x3d7df4||_0x511788)for(_0x8c6a4b=0x0;
_0x8c6a4b<_0x4c8673['length'];
_0x8c6a4b++){
if(_0x36c179=_0x511788===_0x4c8673[_0x8c6a4b]['id'],_0x3d7df4===_0x4c8673[_0x8c6a4b]['fn']&&_0x36c179||!_0x3d7df4&&_0x36c179){
_0x4c8673['splice'](_0x8c6a4b,0x1);
break;

}
}else{
if(_0x36c179)this['_on'+_0x36c179]=[];
else{
_0x3d7df4=Object['keys'](this);
for(_0x8c6a4b=0x0;
_0x8c6a4b<_0x3d7df4['length'];
_0x8c6a4b++)0x0===_0x3d7df4[_0x8c6a4b]['indexOf']('_on')&&Array['isArray'](this[_0x3d7df4[_0x8c6a4b]])&&(this[_0x3d7df4[_0x8c6a4b]]=[]);

}
}return this;

},'once':function(_0x324160,_0x15ce75,_0x13c65f){
return this['on'](_0x324160,_0x15ce75,_0x13c65f,0x1),this;

},'_emit':function(_0x1c7c6,_0x35cd47,_0x296fc4){
for(var _0x3522f0=this['_on'+_0x1c7c6],_0x15c293=_0x3522f0['length']-0x1;
0x0<=_0x15c293;
_0x15c293--)if(!_0x3522f0[_0x15c293]['id']||_0x3522f0[_0x15c293]['id']===_0x35cd47||'load'===_0x1c7c6)setTimeout(function(_0x468b04){
_0x468b04['call'](this,_0x35cd47,_0x296fc4);

}['bind'](this,_0x3522f0[_0x15c293]['fn']),0x0),_0x3522f0[_0x15c293]['once']&&this['off'](_0x1c7c6,_0x3522f0[_0x15c293]['fn'],_0x3522f0[_0x15c293]['id']);
return this['_loadQueue'](_0x1c7c6),this;

},'_loadQueue':function(_0xc2a59f){
if(0x0<this['_queue']['length']){
var _0x1ff861=this['_queue'][0x0];
_0x1ff861['event']===_0xc2a59f&&(this['_queue']['shift'](),this['_loadQueue']()),_0xc2a59f||_0x1ff861['action']();

}return this;

},'_ended':function(_0xcc37f6){
var _0x38f1df=_0xcc37f6['_sprite'];
if(!this['_webAudio']&&_0xcc37f6['_node']&&!_0xcc37f6['_node']['paused']&&!_0xcc37f6['_node']['ended']&&_0xcc37f6['_node']['currentTime']<_0xcc37f6['_stop'])return setTimeout(this['_ended']['bind'](this,_0xcc37f6),0x64),this;
_0x38f1df=!(!_0xcc37f6['_loop']&&!this['_sprite'][_0x38f1df][0x2]),this['_emit']('end',_0xcc37f6['_id']),!this['_webAudio']&&_0x38f1df&&this['stop'](_0xcc37f6['_id'],!0x0)['play'](_0xcc37f6['_id']);
if(this['_webAudio']&&_0x38f1df){
this['_emit']('play',_0xcc37f6['_id']),_0xcc37f6['_seek']=_0xcc37f6['_start']||0x0,_0xcc37f6['_rateSeek']=0x0,_0xcc37f6['_playStart']=_0x29211e['ctx']['currentTime'];
var _0x48cc71=0x3e8*(_0xcc37f6['_stop']-_0xcc37f6['_start'])/Math['abs'](_0xcc37f6['_rate']);
this['_endTimers'][_0xcc37f6['_id']]=setTimeout(this['_ended']['bind'](this,_0xcc37f6),_0x48cc71);

}return this['_webAudio']&&!_0x38f1df&&(_0xcc37f6['_paused']=!0x0,_0xcc37f6['_ended']=!0x0,_0xcc37f6['_seek']=_0xcc37f6['_start']||0x0,_0xcc37f6['_rateSeek']=0x0,this['_clearTimer'](_0xcc37f6['_id']),this['_cleanBuffer'](_0xcc37f6['_node']),_0x29211e['_autoSuspend']()),!this['_webAudio']&&!_0x38f1df&&this['stop'](_0xcc37f6['_id'],!0x0),this;

},'_clearTimer':function(_0x584e42){
if(this['_endTimers'][_0x584e42]){
if('function'!==typeof this['_endTimers'][_0x584e42])clearTimeout(this['_endTimers'][_0x584e42]);
else{
var _0x19a678=this['_soundById'](_0x584e42);
_0x19a678&&_0x19a678['_node']&&_0x19a678['_node']['removeEventListener']('ended',this['_endTimers'][_0x584e42],!0x1);

}delete this['_endTimers'][_0x584e42];

}return this;

},'_soundById':function(_0x2f7e73){
for(var _0x3ef2d6=0x0;
_0x3ef2d6<this['_sounds']['length'];
_0x3ef2d6++)if(_0x2f7e73===this['_sounds'][_0x3ef2d6]['_id'])return this['_sounds'][_0x3ef2d6];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x2d9c1e=0x0;
_0x2d9c1e<this['_sounds']['length'];
_0x2d9c1e++)if(this['_sounds'][_0x2d9c1e]['_ended'])return this['_sounds'][_0x2d9c1e]['reset']();
return new _0x283aba(this);

},'_drain':function(){
var _0x53f61a=this['_pool'],_0x5b2986=0x0,_0x8e272=0x0;
if(!(this['_sounds']['length']<_0x53f61a)){
for(_0x8e272=0x0;
_0x8e272<this['_sounds']['length'];
_0x8e272++)this['_sounds'][_0x8e272]['_ended']&&_0x5b2986++;
for(_0x8e272=this['_sounds']['length']-0x1;
0x0<=_0x8e272&&!(_0x5b2986<=_0x53f61a);
_0x8e272--)this['_sounds'][_0x8e272]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x8e272]['_node']&&this['_sounds'][_0x8e272]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x8e272,0x1),_0x5b2986--);

}
},'_getSoundIds':function(_0x44343f){
if('undefined'===typeof _0x44343f){
_0x44343f=[];
for(var _0x380823=0x0;
_0x380823<this['_sounds']['length'];
_0x380823++)_0x44343f['push'](this['_sounds'][_0x380823]['_id']);
return _0x44343f;

}return[_0x44343f];

},'_refreshBuffer':function(_0x371bcb){
_0x371bcb['_node']['bufferSource']=_0x29211e['ctx']['createBufferSource'](),_0x371bcb['_node']['bufferSource']['buffer']=_0x394a2f[this['_src']],_0x371bcb['_panner']?_0x371bcb['_node']['bufferSource']['connect'](_0x371bcb['_panner']):_0x371bcb['_node']['bufferSource']['connect'](_0x371bcb['_node']);
if(_0x371bcb['_node']['bufferSource']['loop']=_0x371bcb['_loop'])_0x371bcb['_node']['bufferSource']['loopStart']=_0x371bcb['_start']||0x0,_0x371bcb['_node']['bufferSource']['loopEnd']=_0x371bcb['_stop']||0x0;
return _0x371bcb['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x371bcb['_rate'],_0x29211e['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x2a61e4){
var _0x3cb80f=_0x29211e['_navigator']&&0x0<=_0x29211e['_navigator']['vendor']['indexOf']('Apple');
if(_0x29211e['_scratchBuffer']&&_0x2a61e4['bufferSource']&&(_0x2a61e4['bufferSource']['onended']=null,_0x2a61e4['bufferSource']['disconnect'](0x0),_0x3cb80f))try{
_0x2a61e4['bufferSource']['buffer']=_0x29211e['_scratchBuffer'];

}catch(_0x5d7408){

}return _0x2a61e4['bufferSource']=null,this;

},'_clearSound':function(_0x5bd705){
/MSIE |Trident\//['test'](_0x29211e['_navigator']&&_0x29211e['_navigator']['userAgent'])||(_0x5bd705['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x283aba=function(_0x547704){
this['_parent']=_0x547704,this['init']();

};
_0x283aba['prototype']={
'init':function(){
var _0xd66986=this['_parent'];
return this['_muted']=_0xd66986['_muted'],this['_loop']=_0xd66986['_loop'],this['_volume']=_0xd66986['_volume'],this['_rate']=_0xd66986['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x29211e['_counter'],_0xd66986['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x4b4ace=this['_parent'],_0x182f2b=_0x29211e['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x4b4ace['_webAudio']?(this['_node']='undefined'===typeof _0x29211e['ctx']['createGain']?_0x29211e['ctx']['createGainNode']():_0x29211e['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x182f2b,_0x29211e['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x29211e['masterGain'])):_0x29211e['noAudio']||(this['_node']=_0x29211e['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x29211e['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x4b4ace['_src'],this['_node']['preload']=!0x0===_0x4b4ace['_preload']?'auto':_0x4b4ace['_preload'],this['_node']['volume']=_0x182f2b*_0x29211e['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x3ec271=this['_parent'];
return this['_muted']=_0x3ec271['_muted'],this['_loop']=_0x3ec271['_loop'],this['_volume']=_0x3ec271['_volume'],this['_rate']=_0x3ec271['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x29211e['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x1f2017=this['_parent'];
_0x1f2017['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x1f2017['_sprite'])['length']&&(_0x1f2017['_sprite']={
'__default':[0x0,0x3e8*_0x1f2017['_duration']]
}),'loaded'!==_0x1f2017['_state']&&(_0x1f2017['_state']='loaded',_0x1f2017['_emit']('load'),_0x1f2017['_loadQueue']()),this['_node']['removeEventListener'](_0x29211e['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x394a2f={

},_0x393a48=function(_0x3ad37e,_0x2e417a){
var _0xf7b6f5=function(){
_0x2e417a['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x586832=function(_0xb0f9ba){
_0xb0f9ba&&0x0<_0x2e417a['_sounds']['length']?(_0x394a2f[_0x2e417a['_src']]=_0xb0f9ba,_0xa1569e(_0x2e417a,_0xb0f9ba)):_0xf7b6f5();

};
'undefined'!==typeof Promise&&0x1===_0x29211e['ctx']['decodeAudioData']['length']?_0x29211e['ctx']['decodeAudioData'](_0x3ad37e)['then'](_0x586832)['catch'](_0xf7b6f5):_0x29211e['ctx']['decodeAudioData'](_0x3ad37e,_0x586832,_0xf7b6f5);

},_0xa1569e=function(_0x3b0d28,_0x5e4b68){
_0x5e4b68&&!_0x3b0d28['_duration']&&(_0x3b0d28['_duration']=_0x5e4b68['duration']),0x0===Object['keys'](_0x3b0d28['_sprite'])['length']&&(_0x3b0d28['_sprite']={
'__default':[0x0,0x3e8*_0x3b0d28['_duration']]
}),'loaded'!==_0x3b0d28['_state']&&(_0x3b0d28['_state']='loaded',_0x3b0d28['_emit']('load'),_0x3b0d28['_loadQueue']());

},_0x5ab806=function(){
if(_0x29211e['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x29211e['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x29211e['ctx']=new webkitAudioContext():_0x29211e['usingWebAudio']=!0x1;

}catch(_0x14f7d8){
_0x29211e['usingWebAudio']=!0x1;

}_0x29211e['ctx']||(_0x29211e['usingWebAudio']=!0x1);
var _0x410d17=/iP(hone|od|ad)/['test'](_0x29211e['_navigator']&&_0x29211e['_navigator']['platform']),_0x2a34f0=_0x29211e['_navigator']&&_0x29211e['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x2a34f0=_0x2a34f0?parseInt(_0x2a34f0[0x1],0xa):null;
_0x410d17&&_0x2a34f0&&0x9>_0x2a34f0&&(_0x410d17=/safari/['test'](_0x29211e['_navigator']&&_0x29211e['_navigator']['userAgent']['toLowerCase']()),_0x29211e['_navigator']&&!_0x410d17&&(_0x29211e['usingWebAudio']=!0x1)),_0x29211e['usingWebAudio']&&(_0x29211e['masterGain']='undefined'===typeof _0x29211e['ctx']['createGain']?_0x29211e['ctx']['createGainNode']():_0x29211e['ctx']['createGain'](),_0x29211e['masterGain']['gain']['setValueAtTime'](_0x29211e['_muted']?0x0:_0x29211e['_volume'],_0x29211e['ctx']['currentTime']),_0x29211e['masterGain']['connect'](_0x29211e['ctx']['destination'])),_0x29211e['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x29211e,'Howl':_0x2bd826
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x29211e,exports['Howl']=_0x2bd826),'undefined'!==typeof global?(global['HowlerGlobal']=_0x7b2053,global['Howler']=_0x29211e,global['Howl']=_0x2bd826,global['Sound']=_0x283aba):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x7b2053,window['Howler']=_0x29211e,window['Howl']=_0x2bd826,window['Sound']=_0x283aba);

}()),(function(){
var _0x492f4e=(function(){
var _0x183802=!![];
return function(_0x4db46c,_0x1f1ddc){
var _0x3ba65f=_0x183802?function(){
if(_0x1f1ddc){
var _0x397842=_0x1f1ddc['apply'](_0x4db46c,arguments);
return _0x1f1ddc=null,_0x397842;

}
}:function(){

};
return _0x183802=![],_0x3ba65f;

};

}()),_0x494205=_0x492f4e(this,function(){
var _0x58a80a;
try{
var _0x253e47=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x58a80a=_0x253e47();

}catch(_0x1085aa){
_0x58a80a=window;

}var _0x4b64df=_0x58a80a['console']=_0x58a80a['console']||{

},_0x4d3a42=['log','warn','info','error','exception','table','trace'];
for(var _0x55fc1c=0x0;
_0x55fc1c<_0x4d3a42['length'];
_0x55fc1c++){
var _0x529eb7=_0x492f4e['constructor']['prototype']['bind'](_0x492f4e),_0x2ede8f=_0x4d3a42[_0x55fc1c],_0x1123e1=_0x4b64df[_0x2ede8f]||_0x529eb7;
_0x529eb7['__proto__']=_0x492f4e['bind'](_0x492f4e),_0x529eb7['toString']=_0x1123e1['toString']['bind'](_0x1123e1),_0x4b64df[_0x2ede8f]=_0x529eb7;

}
});
_0x494205(),HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0xcd1736){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x377c67=this['_howls']['length']-0x1;
0x0<=_0x377c67;
_0x377c67--)this['_howls'][_0x377c67]['stereo'](_0xcd1736);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x119ea8,_0x54dfab,_0x203251){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x54dfab='number'!==typeof _0x54dfab?this['_pos'][0x1]:_0x54dfab,_0x203251='number'!==typeof _0x203251?this['_pos'][0x2]:_0x203251;
if('number'===typeof _0x119ea8)this['_pos']=[_0x119ea8,_0x54dfab,_0x203251],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x5a731f,_0x2b2e3c,_0x2331d4,_0xf04acf,_0x12e5d7,_0x14077f){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x418c03=this['_orientation'];
_0x2b2e3c='number'!==typeof _0x2b2e3c?_0x418c03[0x1]:_0x2b2e3c,_0x2331d4='number'!==typeof _0x2331d4?_0x418c03[0x2]:_0x2331d4,_0xf04acf='number'!==typeof _0xf04acf?_0x418c03[0x3]:_0xf04acf,_0x12e5d7='number'!==typeof _0x12e5d7?_0x418c03[0x4]:_0x12e5d7,_0x14077f='number'!==typeof _0x14077f?_0x418c03[0x5]:_0x14077f;
if('number'===typeof _0x5a731f)this['_orientation']=[_0x5a731f,_0x2b2e3c,_0x2331d4,_0xf04acf,_0x12e5d7,_0x14077f],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x5a731f,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x2b2e3c,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x2331d4,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0xf04acf,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x12e5d7,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x14077f,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x5a731f,_0x2b2e3c,_0x2331d4,_0xf04acf,_0x12e5d7,_0x14077f);
else return _0x418c03;
return this;

};
var _0x11ac0e=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x3b4d0f){
return this['_orientation']=_0x3b4d0f['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x3b4d0f['stereo']||null,this['_pos']=_0x3b4d0f['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x3b4d0f['coneInnerAngle']?_0x3b4d0f['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x3b4d0f['coneOuterAngle']?_0x3b4d0f['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x3b4d0f['coneOuterGain']?_0x3b4d0f['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x3b4d0f['distanceModel']?_0x3b4d0f['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x3b4d0f['maxDistance']?_0x3b4d0f['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x3b4d0f['panningModel']?_0x3b4d0f['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x3b4d0f['refDistance']?_0x3b4d0f['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x3b4d0f['rolloffFactor']?_0x3b4d0f['rolloffFactor']:0x1
},this['_onstereo']=_0x3b4d0f['onstereo']?[{
'fn':_0x3b4d0f['onstereo']
}]:[],this['_onpos']=_0x3b4d0f['onpos']?[{
'fn':_0x3b4d0f['onpos']
}]:[],this['_onorientation']=_0x3b4d0f['onorientation']?[{
'fn':_0x3b4d0f['onorientation']
}]:[],_0x11ac0e['call'](this,_0x3b4d0f);

},Howl['prototype']['stereo']=function(_0x2bfa22,_0xac110e){
var _0x8b1cbd=this;
if(!_0x8b1cbd['_webAudio'])return _0x8b1cbd;
if('loaded'!==_0x8b1cbd['_state'])return _0x8b1cbd['_queue']['push']({
'event':'stereo','action':function(){
_0x8b1cbd['stereo'](_0x2bfa22,_0xac110e);

}
}),_0x8b1cbd;
var _0x258336='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0xac110e){
if('number'===typeof _0x2bfa22)_0x8b1cbd['_stereo']=_0x2bfa22,_0x8b1cbd['_pos']=[_0x2bfa22,0x0,0x0];
else return _0x8b1cbd['_stereo'];

}for(var _0x54b82a=_0x8b1cbd['_getSoundIds'](_0xac110e),_0x3bd431=0x0;
_0x3bd431<_0x54b82a['length'];
_0x3bd431++){
var _0x1e1736=_0x8b1cbd['_soundById'](_0x54b82a[_0x3bd431]);
if(_0x1e1736){
if('number'===typeof _0x2bfa22)_0x1e1736['_stereo']=_0x2bfa22,_0x1e1736['_pos']=[_0x2bfa22,0x0,0x0],_0x1e1736['_node']&&(_0x1e1736['_pannerAttr']['panningModel']='equalpower',(!_0x1e1736['_panner']||!_0x1e1736['_panner']['pan'])&&_0x4fd1e5(_0x1e1736,_0x258336),'spatial'===_0x258336?'undefined'!==typeof _0x1e1736['_panner']['positionX']?(_0x1e1736['_panner']['positionX']['setValueAtTime'](_0x2bfa22,Howler['ctx']['currentTime']),_0x1e1736['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x1e1736['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x1e1736['_panner']['setPosition'](_0x2bfa22,0x0,0x0):_0x1e1736['_panner']['pan']['setValueAtTime'](_0x2bfa22,Howler['ctx']['currentTime'])),_0x8b1cbd['_emit']('stereo',_0x1e1736['_id']);
else return _0x1e1736['_stereo'];

}
}return _0x8b1cbd;

},Howl['prototype']['pos']=function(_0x290b39,_0x4df244,_0x147a3a,_0x233979){
var _0x1f84f2=this;
if(!_0x1f84f2['_webAudio'])return _0x1f84f2;
if('loaded'!==_0x1f84f2['_state'])return _0x1f84f2['_queue']['push']({
'event':'pos','action':function(){
_0x1f84f2['pos'](_0x290b39,_0x4df244,_0x147a3a,_0x233979);

}
}),_0x1f84f2;
_0x4df244='number'!==typeof _0x4df244?0x0:_0x4df244,_0x147a3a='number'!==typeof _0x147a3a?-0.5:_0x147a3a;
if('undefined'===typeof _0x233979){
if('number'===typeof _0x290b39)_0x1f84f2['_pos']=[_0x290b39,_0x4df244,_0x147a3a];
else return _0x1f84f2['_pos'];

}for(var _0x5ea3fc=_0x1f84f2['_getSoundIds'](_0x233979),_0x27628e=0x0;
_0x27628e<_0x5ea3fc['length'];
_0x27628e++){
var _0x58b945=_0x1f84f2['_soundById'](_0x5ea3fc[_0x27628e]);
if(_0x58b945){
if('number'===typeof _0x290b39)_0x58b945['_pos']=[_0x290b39,_0x4df244,_0x147a3a],_0x58b945['_node']&&((!_0x58b945['_panner']||_0x58b945['_panner']['pan'])&&_0x4fd1e5(_0x58b945,'spatial'),'undefined'!==typeof _0x58b945['_panner']['positionX']?(_0x58b945['_panner']['positionX']['setValueAtTime'](_0x290b39,Howler['ctx']['currentTime']),_0x58b945['_panner']['positionY']['setValueAtTime'](_0x4df244,Howler['ctx']['currentTime']),_0x58b945['_panner']['positionZ']['setValueAtTime'](_0x147a3a,Howler['ctx']['currentTime'])):_0x58b945['_panner']['setPosition'](_0x290b39,_0x4df244,_0x147a3a)),_0x1f84f2['_emit']('pos',_0x58b945['_id']);
else return _0x58b945['_pos'];

}
}return _0x1f84f2;

},Howl['prototype']['orientation']=function(_0x1dc6a,_0x520d44,_0x51c688,_0x5589c6){
var _0x47684c=this;
if(!_0x47684c['_webAudio'])return _0x47684c;
if('loaded'!==_0x47684c['_state'])return _0x47684c['_queue']['push']({
'event':'orientation','action':function(){
_0x47684c['orientation'](_0x1dc6a,_0x520d44,_0x51c688,_0x5589c6);

}
}),_0x47684c;
_0x520d44='number'!==typeof _0x520d44?_0x47684c['_orientation'][0x1]:_0x520d44,_0x51c688='number'!==typeof _0x51c688?_0x47684c['_orientation'][0x2]:_0x51c688;
if('undefined'===typeof _0x5589c6){
if('number'===typeof _0x1dc6a)_0x47684c['_orientation']=[_0x1dc6a,_0x520d44,_0x51c688];
else return _0x47684c['_orientation'];

}for(var _0x5e91f2=_0x47684c['_getSoundIds'](_0x5589c6),_0x48383a=0x0;
_0x48383a<_0x5e91f2['length'];
_0x48383a++){
var _0xc2f076=_0x47684c['_soundById'](_0x5e91f2[_0x48383a]);
if(_0xc2f076){
if('number'===typeof _0x1dc6a)_0xc2f076['_orientation']=[_0x1dc6a,_0x520d44,_0x51c688],_0xc2f076['_node']&&(_0xc2f076['_panner']||(_0xc2f076['_pos']||(_0xc2f076['_pos']=_0x47684c['_pos']||[0x0,0x0,-0.5]),_0x4fd1e5(_0xc2f076,'spatial')),'undefined'!==typeof _0xc2f076['_panner']['orientationX']?(_0xc2f076['_panner']['orientationX']['setValueAtTime'](_0x1dc6a,Howler['ctx']['currentTime']),_0xc2f076['_panner']['orientationY']['setValueAtTime'](_0x520d44,Howler['ctx']['currentTime']),_0xc2f076['_panner']['orientationZ']['setValueAtTime'](_0x51c688,Howler['ctx']['currentTime'])):_0xc2f076['_panner']['setOrientation'](_0x1dc6a,_0x520d44,_0x51c688)),_0x47684c['_emit']('orientation',_0xc2f076['_id']);
else return _0xc2f076['_orientation'];

}
}return _0x47684c;

},Howl['prototype']['pannerAttr']=function(){
var _0x4dc0c5=arguments,_0x2f3b27,_0x1e3e18;
if(!this['_webAudio'])return this;
if(0x0===_0x4dc0c5['length'])return this['_pannerAttr'];
if(0x1===_0x4dc0c5['length']){
if('object'===typeof _0x4dc0c5[0x0])_0x2f3b27=_0x4dc0c5[0x0],'undefined'===typeof _0x1e3e18&&(_0x2f3b27['pannerAttr']||(_0x2f3b27['pannerAttr']={
'coneInnerAngle':_0x2f3b27['coneInnerAngle'],'coneOuterAngle':_0x2f3b27['coneOuterAngle'],'coneOuterGain':_0x2f3b27['coneOuterGain'],'distanceModel':_0x2f3b27['distanceModel'],'maxDistance':_0x2f3b27['maxDistance'],'refDistance':_0x2f3b27['refDistance'],'rolloffFactor':_0x2f3b27['rolloffFactor'],'panningModel':_0x2f3b27['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x2f3b27['pannerAttr']['coneInnerAngle']?_0x2f3b27['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x2f3b27['pannerAttr']['coneOuterAngle']?_0x2f3b27['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x2f3b27['pannerAttr']['coneOuterGain']?_0x2f3b27['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x2f3b27['pannerAttr']['distanceModel']?_0x2f3b27['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x2f3b27['pannerAttr']['maxDistance']?_0x2f3b27['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x2f3b27['pannerAttr']['refDistance']?_0x2f3b27['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x2f3b27['pannerAttr']['rolloffFactor']?_0x2f3b27['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x2f3b27['pannerAttr']['panningModel']?_0x2f3b27['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x4dc0c5=this['_soundById'](parseInt(_0x4dc0c5[0x0],0xa)))?_0x4dc0c5['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x4dc0c5['length']&&(_0x2f3b27=_0x4dc0c5[0x0],_0x1e3e18=parseInt(_0x4dc0c5[0x1],0xa));
_0x1e3e18=this['_getSoundIds'](_0x1e3e18);
for(var _0x3f89ab=0x0;
_0x3f89ab<_0x1e3e18['length'];
_0x3f89ab++)if(_0x4dc0c5=this['_soundById'](_0x1e3e18[_0x3f89ab])){
var _0x5ea7e3=_0x4dc0c5['_pannerAttr'],_0x5ea7e3={
'coneInnerAngle':'undefined'!==typeof _0x2f3b27['coneInnerAngle']?_0x2f3b27['coneInnerAngle']:_0x5ea7e3['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x2f3b27['coneOuterAngle']?_0x2f3b27['coneOuterAngle']:_0x5ea7e3['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x2f3b27['coneOuterGain']?_0x2f3b27['coneOuterGain']:_0x5ea7e3['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x2f3b27['distanceModel']?_0x2f3b27['distanceModel']:_0x5ea7e3['distanceModel'],'maxDistance':'undefined'!==typeof _0x2f3b27['maxDistance']?_0x2f3b27['maxDistance']:_0x5ea7e3['maxDistance'],'refDistance':'undefined'!==typeof _0x2f3b27['refDistance']?_0x2f3b27['refDistance']:_0x5ea7e3['refDistance'],'rolloffFactor':'undefined'!==typeof _0x2f3b27['rolloffFactor']?_0x2f3b27['rolloffFactor']:_0x5ea7e3['rolloffFactor'],'panningModel':'undefined'!==typeof _0x2f3b27['panningModel']?_0x2f3b27['panningModel']:_0x5ea7e3['panningModel']
},_0x9c0523=_0x4dc0c5['_panner'];
_0x9c0523?(_0x9c0523['coneInnerAngle']=_0x5ea7e3['coneInnerAngle'],_0x9c0523['coneOuterAngle']=_0x5ea7e3['coneOuterAngle'],_0x9c0523['coneOuterGain']=_0x5ea7e3['coneOuterGain'],_0x9c0523['distanceModel']=_0x5ea7e3['distanceModel'],_0x9c0523['maxDistance']=_0x5ea7e3['maxDistance'],_0x9c0523['refDistance']=_0x5ea7e3['refDistance'],_0x9c0523['rolloffFactor']=_0x5ea7e3['rolloffFactor'],_0x9c0523['panningModel']=_0x5ea7e3['panningModel']):(_0x4dc0c5['_pos']||(_0x4dc0c5['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x4fd1e5(_0x4dc0c5,'spatial'));

}return this;

};
var _0x7f606f=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x1fef9f=this['_parent'];
this['_orientation']=_0x1fef9f['_orientation'],this['_stereo']=_0x1fef9f['_stereo'],this['_pos']=_0x1fef9f['_pos'],this['_pannerAttr']=_0x1fef9f['_pannerAttr'],_0x7f606f['call'](this),this['_stereo']?_0x1fef9f['stereo'](this['_stereo']):this['_pos']&&_0x1fef9f['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x2b84e5=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x1b72b1=this['_parent'];
return this['_orientation']=_0x1b72b1['_orientation'],this['_stereo']=_0x1b72b1['_stereo'],this['_pos']=_0x1b72b1['_pos'],this['_pannerAttr']=_0x1b72b1['_pannerAttr'],this['_stereo']?_0x1b72b1['stereo'](this['_stereo']):this['_pos']?_0x1b72b1['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x1b72b1['_refreshBuffer'](this)),_0x2b84e5['call'](this);

};
var _0x4fd1e5=function(_0x27d71a,_0x4c1047){
'spatial'===(_0x4c1047||'spatial')?(_0x27d71a['_panner']=Howler['ctx']['createPanner'](),_0x27d71a['_panner']['coneInnerAngle']=_0x27d71a['_pannerAttr']['coneInnerAngle'],_0x27d71a['_panner']['coneOuterAngle']=_0x27d71a['_pannerAttr']['coneOuterAngle'],_0x27d71a['_panner']['coneOuterGain']=_0x27d71a['_pannerAttr']['coneOuterGain'],_0x27d71a['_panner']['distanceModel']=_0x27d71a['_pannerAttr']['distanceModel'],_0x27d71a['_panner']['maxDistance']=_0x27d71a['_pannerAttr']['maxDistance'],_0x27d71a['_panner']['refDistance']=_0x27d71a['_pannerAttr']['refDistance'],_0x27d71a['_panner']['rolloffFactor']=_0x27d71a['_pannerAttr']['rolloffFactor'],_0x27d71a['_panner']['panningModel']=_0x27d71a['_pannerAttr']['panningModel'],'undefined'!==typeof _0x27d71a['_panner']['positionX']?(_0x27d71a['_panner']['positionX']['setValueAtTime'](_0x27d71a['_pos'][0x0],Howler['ctx']['currentTime']),_0x27d71a['_panner']['positionY']['setValueAtTime'](_0x27d71a['_pos'][0x1],Howler['ctx']['currentTime']),_0x27d71a['_panner']['positionZ']['setValueAtTime'](_0x27d71a['_pos'][0x2],Howler['ctx']['currentTime'])):_0x27d71a['_panner']['setPosition'](_0x27d71a['_pos'][0x0],_0x27d71a['_pos'][0x1],_0x27d71a['_pos'][0x2]),'undefined'!==typeof _0x27d71a['_panner']['orientationX']?(_0x27d71a['_panner']['orientationX']['setValueAtTime'](_0x27d71a['_orientation'][0x0],Howler['ctx']['currentTime']),_0x27d71a['_panner']['orientationY']['setValueAtTime'](_0x27d71a['_orientation'][0x1],Howler['ctx']['currentTime']),_0x27d71a['_panner']['orientationZ']['setValueAtTime'](_0x27d71a['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x27d71a['_panner']['setOrientation'](_0x27d71a['_orientation'][0x0],_0x27d71a['_orientation'][0x1],_0x27d71a['_orientation'][0x2])):(_0x27d71a['_panner']=Howler['ctx']['createStereoPanner'](),_0x27d71a['_panner']['pan']['setValueAtTime'](_0x27d71a['_stereo'],Howler['ctx']['currentTime'])),_0x27d71a['_panner']['connect'](_0x27d71a['_node']),_0x27d71a['_paused']||_0x27d71a['_parent']['pause'](_0x27d71a['_id'],!0x0)['play'](_0x27d71a['_id'],!0x0);

};

}()),!function(_0x144798,_0x5147c8){
'object'==typeof exports&&'undefined'!=typeof module?_0x5147c8():'function'==typeof define&&define['amd']?define(_0x5147c8):_0x5147c8();

}(0x0,function(){
function _0x49fd21(_0x554c2d){
var _0x444132=this['constructor'];
return this['then'](function(_0x5607e9){
return _0x444132['resolve'](_0x554c2d())['then'](function(){
return _0x5607e9;

});

},function(_0x5a387d){
return _0x444132['resolve'](_0x554c2d())['then'](function(){
return _0x444132['reject'](_0x5a387d);

});

});

}function _0x1b8c76(){

}function _0x163810(_0x19a11a){
if(!(this instanceof _0x163810))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x19a11a)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x50038b(_0x19a11a,this);

}function _0x20f76b(_0x14d6db,_0x52465e){
for(;
0x3===_0x14d6db['_state'];
)_0x14d6db=_0x14d6db['_value'];
0x0!==_0x14d6db['_state']?(_0x14d6db['_handled']=!0x0,_0x163810['_immediateFn'](function(){
var _0x50492d=0x1===_0x14d6db['_state']?_0x52465e['onFulfilled']:_0x52465e['onRejected'];
if(null!==_0x50492d){
var _0x3ef84e;
try{
_0x3ef84e=_0x50492d(_0x14d6db['_value']);

}catch(_0x216d0a){
return void _0x18f023(_0x52465e['promise'],_0x216d0a);

}_0x4b2996(_0x52465e['promise'],_0x3ef84e);

}else(0x1===_0x14d6db['_state']?_0x4b2996:_0x18f023)(_0x52465e['promise'],_0x14d6db['_value']);

})):_0x14d6db['_deferreds']['push'](_0x52465e);

}function _0x4b2996(_0x56a5c1,_0x473197){
try{
if(_0x473197===_0x56a5c1)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x473197&&('object'==typeof _0x473197||'function'==typeof _0x473197)){
var _0x144b90=_0x473197['then'];
if(_0x473197 instanceof _0x163810)return _0x56a5c1['_state']=0x3,_0x56a5c1['_value']=_0x473197,void _0x5b1505(_0x56a5c1);
if('function'==typeof _0x144b90)return void _0x50038b(function(){
_0x144b90['apply'](_0x473197,arguments);

},_0x56a5c1);

}_0x56a5c1['_state']=0x1,_0x56a5c1['_value']=_0x473197,_0x5b1505(_0x56a5c1);

}catch(_0x59eece){
_0x18f023(_0x56a5c1,_0x59eece);

}
}function _0x18f023(_0x24b5ab,_0x34f36){
_0x24b5ab['_state']=0x2,_0x24b5ab['_value']=_0x34f36,_0x5b1505(_0x24b5ab);

}function _0x5b1505(_0x9150d4){
0x2===_0x9150d4['_state']&&0x0===_0x9150d4['_deferreds']['length']&&_0x163810['_immediateFn'](function(){
_0x9150d4['_handled']||_0x163810['_unhandledRejectionFn'](_0x9150d4['_value']);

});
for(var _0x22811f=0x0,_0x1867fe=_0x9150d4['_deferreds']['length'];
_0x1867fe>_0x22811f;
_0x22811f++)_0x20f76b(_0x9150d4,_0x9150d4['_deferreds'][_0x22811f]);
_0x9150d4['_deferreds']=null;

}function _0x50038b(_0x136a9c,_0x2b8616){
var _0xe0c522=!0x1;
try{
_0x136a9c(function(_0x555fdf){
_0xe0c522||(_0xe0c522=!0x0,_0x4b2996(_0x2b8616,_0x555fdf));

},function(_0x58de76){
_0xe0c522||(_0xe0c522=!0x0,_0x18f023(_0x2b8616,_0x58de76));

});

}catch(_0x30b19c){
_0xe0c522||(_0xe0c522=!0x0,_0x18f023(_0x2b8616,_0x30b19c));

}
}var _0x16a574=setTimeout;
_0x163810['prototype']['catch']=function(_0x38afc7){
return this['then'](null,_0x38afc7);

},_0x163810['prototype']['then']=function(_0xbb8bbb,_0x14bfeb){
var _0x3908dd=new this['constructor'](_0x1b8c76);
return _0x20f76b(this,new function(_0x218513,_0x28a2ef,_0x14d04b){
this['onFulfilled']='function'==typeof _0x218513?_0x218513:null,this['onRejected']='function'==typeof _0x28a2ef?_0x28a2ef:null,this['promise']=_0x14d04b;

}(_0xbb8bbb,_0x14bfeb,_0x3908dd)),_0x3908dd;

},_0x163810['prototype']['finally']=_0x49fd21,_0x163810['all']=function(_0xfc5b6b){
return new _0x163810(function(_0x1f7960,_0x52d4c2){
function _0x888a1c(_0x20e7da,_0x4bc137){
try{
if(_0x4bc137&&('object'==typeof _0x4bc137||'function'==typeof _0x4bc137)){
var _0x3d0c28=_0x4bc137['then'];
if('function'==typeof _0x3d0c28)return void _0x3d0c28['call'](_0x4bc137,function(_0x55212a){
_0x888a1c(_0x20e7da,_0x55212a);

},_0x52d4c2);

}_0x4b1f58[_0x20e7da]=_0x4bc137,0x0==--_0x217a7b&&_0x1f7960(_0x4b1f58);

}catch(_0x256ec){
_0x52d4c2(_0x256ec);

}
}if(!_0xfc5b6b||'undefined'==typeof _0xfc5b6b['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x4b1f58=Array['prototype']['slice']['call'](_0xfc5b6b);
if(0x0===_0x4b1f58['length'])return _0x1f7960([]);
for(var _0x217a7b=_0x4b1f58['length'],_0x6c147d=0x0;
_0x4b1f58['length']>_0x6c147d;
_0x6c147d++)_0x888a1c(_0x6c147d,_0x4b1f58[_0x6c147d]);

});

},_0x163810['resolve']=function(_0x5c4b8){
return _0x5c4b8&&'object'==typeof _0x5c4b8&&_0x5c4b8['constructor']===_0x163810?_0x5c4b8:new _0x163810(function(_0x1729c9){
_0x1729c9(_0x5c4b8);

});

},_0x163810['reject']=function(_0x28611d){
return new _0x163810(function(_0x21227d,_0x26c3d4){
_0x26c3d4(_0x28611d);

});

},_0x163810['race']=function(_0xcdd2f5){
return new _0x163810(function(_0x3416ab,_0xe4c769){
for(var _0x1ba110=0x0,_0x439ae4=_0xcdd2f5['length'];
_0x439ae4>_0x1ba110;
_0x1ba110++)_0xcdd2f5[_0x1ba110]['then'](_0x3416ab,_0xe4c769);

});

},_0x163810['_immediateFn']='function'==typeof setImmediate&&function(_0x319b49){
setImmediate(_0x319b49);

}||function(_0x3ca242){
_0x16a574(_0x3ca242,0x0);

},_0x163810['_unhandledRejectionFn']=function(_0x582cf9){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x582cf9);

};
var _0x2f2862=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x2f2862?_0x2f2862['Promise']['prototype']['finally']||(_0x2f2862['Promise']['prototype']['finally']=_0x49fd21):_0x2f2862['Promise']=_0x163810;

}),(function(){
var _0x1f1aba=(function(){
var _0x5723ca=!![];
return function(_0x3bca0d,_0x53ab31){
var _0x59b001=_0x5723ca?function(){
if(_0x53ab31){
var _0x261d4d=_0x53ab31['apply'](_0x3bca0d,arguments);
return _0x53ab31=null,_0x261d4d;

}
}:function(){

};
return _0x5723ca=![],_0x59b001;

};

}()),_0xd33102=_0x1f1aba(this,function(){
var _0x58ecbc;
try{
var _0x2e86c5=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x58ecbc=_0x2e86c5();

}catch(_0x3b70b0){
_0x58ecbc=window;

}var _0x1056a6=new RegExp('[uhVOVGNqZUhLzAJKWEWuNIVDXighOqOJAVSTDJliqHHLiNZvEKDJulJuA]','g'),_0x39b97d='cdnu-fhVOaVGNqZUhctoryL.zAmaJKWrEkWeutjNsIV.cDXoimghOqOJAVSTDJliqHHLiNZvEKDJulJuA'['replace'](_0x1056a6,'')['split'](';
'),_0x1ebb52,_0x39bc21,_0x54c749,_0x13fd44,_0x119ce7=function(_0x51fa8a,_0x63022,_0x2e9d0d){
if(_0x51fa8a['length']!=_0x63022)return![];
for(var _0x586864=0x0;
_0x586864<_0x63022;
_0x586864++){
for(var _0x2a884d=0x0;
_0x2a884d<_0x2e9d0d['length'];
_0x2a884d+=0x2){
if(_0x586864==_0x2e9d0d[_0x2a884d]&&_0x51fa8a['charCodeAt'](_0x586864)!=_0x2e9d0d[_0x2a884d+0x1])return![];

}
}return!![];

},_0x334ad7=function(_0x1ea698,_0x34ccf4,_0x592963){
return _0x119ce7(_0x34ccf4,_0x592963,_0x1ea698);

},_0x3473ee=function(_0x177cfd,_0x1ca547,_0x170bd8){
return _0x334ad7(_0x1ca547,_0x177cfd,_0x170bd8);

},_0x4f2da2=function(_0x353756,_0x525103,_0x2a3f77){
return _0x3473ee(_0x525103,_0x2a3f77,_0x353756);

};
for(var _0x1f8c2f in _0x58ecbc){
if(_0x119ce7(_0x1f8c2f,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x1ebb52=_0x1f8c2f;
break;

}
}for(var _0x230edb in _0x58ecbc[_0x1ebb52]){
if(_0x4f2da2(0x6,_0x230edb,[0x5,0x6e,0x0,0x64])){
_0x39bc21=_0x230edb;
break;

}
}for(var _0x523ae5 in _0x58ecbc[_0x1ebb52]){
if(_0x3473ee(_0x523ae5,[0x7,0x6e,0x0,0x6c],0x8)){
_0x54c749=_0x523ae5;
break;

}
}if(!('~'>_0x39bc21))for(var _0xac39f0 in _0x58ecbc[_0x1ebb52][_0x54c749]){
if(_0x334ad7([0x7,0x65,0x0,0x68],_0xac39f0,0x8)){
_0x13fd44=_0xac39f0;
break;

}
}if(!_0x1ebb52||!_0x58ecbc[_0x1ebb52])return;
var _0x384201=_0x58ecbc[_0x1ebb52][_0x39bc21],_0x44957a=!!_0x58ecbc[_0x1ebb52][_0x54c749]&&_0x58ecbc[_0x1ebb52][_0x54c749][_0x13fd44],_0x57ac1d=_0x384201||_0x44957a;
if(!_0x57ac1d)return;
var _0x413da1=![];
for(var _0x5c4e8c=0x0;
_0x5c4e8c<_0x39b97d['length'];
_0x5c4e8c++){
var _0x39bc21=_0x39b97d[_0x5c4e8c],_0x3c5a4f=_0x39bc21[0x0]===String['fromCharCode'](0x2e)?_0x39bc21['slice'](0x1):_0x39bc21,_0x13959e=_0x57ac1d['length']-_0x3c5a4f['length'],_0x3d028d=_0x57ac1d['indexOf'](_0x3c5a4f,_0x13959e),_0x27472d=_0x3d028d!==-0x1&&_0x3d028d===_0x13959e;
_0x27472d&&((_0x57ac1d['length']==_0x39bc21['length']||_0x39bc21['indexOf']('.')===0x0)&&(_0x413da1=!![]));

}if(!_0x413da1){
var _0x2c3f6b=new RegExp('[OXDPUvcdcgvFiwMceNOTiDPcANY]','g'),_0x2f8729='OabouXt:bDPUvcladnkcgvFiwMceNOTiDPcANY'['replace'](_0x2c3f6b,'');
_0x58ecbc[_0x1ebb52][_0x54c749]=_0x2f8729;

}
});
_0xd33102();
function _0x2e51b4(_0x564d65,_0x165dea){
document['addEventListener']?_0x564d65['addEventListener']('scroll',_0x165dea,!0x1):_0x564d65['attachEvent']('scroll',_0x165dea);

}function _0x572bee(_0x559777){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x559777)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x57ce76(_0x2185ca,_0x31d38a){
_0x2185ca['a']['style']['cssText']='max-width:none;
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
font:'+_0x31d38a+';
';

}function _0x5f5a55(_0x4450a5){
var _0x45aa2a=_0x4450a5['a']['offsetWidth'],_0x16eeda=_0x45aa2a+0x64;
return _0x4450a5['f']['style']['width']=_0x16eeda+'px',_0x4450a5['c']['scrollLeft']=_0x16eeda,_0x4450a5['b']['scrollLeft']=_0x4450a5['b']['scrollWidth']+0x64,_0x4450a5['g']!==_0x45aa2a?(_0x4450a5['g']=_0x45aa2a,!0x0):!0x1;

}function _0x5b2ccb(_0x11a4b6,_0x5704f4){
function _0x9cd040(){
var _0x26a3d9=_0x1f4038;
_0x5f5a55(_0x26a3d9)&&_0x26a3d9['a']['parentNode']&&_0x5704f4(_0x26a3d9['g']);

}var _0x1f4038=_0x11a4b6;
_0x2e51b4(_0x11a4b6['b'],_0x9cd040),_0x2e51b4(_0x11a4b6['c'],_0x9cd040),_0x5f5a55(_0x11a4b6);

}function _0x371bc8(_0x1166f9,_0x35c8b7){
var _0x432a2c=_0x35c8b7||{

};
this['family']=_0x1166f9,this['style']=_0x432a2c['style']||'normal',this['weight']=_0x432a2c['weight']||'normal',this['stretch']=_0x432a2c['stretch']||'normal';

}function _0x57ccc8(){
return null===_0x510b8e&&(_0x510b8e=!!document['fonts']),_0x510b8e;

}function _0x177dc6(){
if(null===_0xc83e72){
var _0x4d5574=document['createElement']('div');
try{
_0x4d5574['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x135c48){

}_0xc83e72=''!==_0x4d5574['style']['font'];

}return _0xc83e72;

}function _0x4ac45d(_0x20683f,_0x536b85){
return[_0x20683f['style'],_0x20683f['weight'],_0x177dc6()?_0x20683f['stretch']:'','100px',_0x536b85]['join']('\x20');

}var _0x340e16=null,_0x1254fa=null,_0xc83e72=null,_0x510b8e=null;
_0x371bc8['prototype']['load']=function(_0x5970ec,_0x487a58){
var _0x29f310=this,_0x4eb1e1=_0x5970ec||'BESbswy',_0x1150ae=0x0,_0x334f15=_0x487a58||0xbb8,_0x999e49=new Date()['getTime']();
return new Promise(function(_0x102aeb,_0x48d183){
var _0x3353b5;
if(_0x3353b5=_0x57ccc8())null===_0x1254fa&&(_0x57ccc8()&&/Apple/['test'](window['navigator']['vendor'])?(_0x3353b5=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x1254fa=!!_0x3353b5&&0x25b>parseInt(_0x3353b5[0x1],0xa)):_0x1254fa=!0x1),_0x3353b5=!_0x1254fa;
if(_0x3353b5){
_0x3353b5=new Promise(function(_0x4affa3,_0x20ca6e){
function _0x2ea6a0(){
new Date()['getTime']()-_0x999e49>=_0x334f15?_0x20ca6e(Error(''+_0x334f15+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x4ac45d(_0x29f310,'\x22'+_0x29f310['family']+'\x22'),_0x4eb1e1)['then'](function(_0x462fb4){
0x1<=_0x462fb4['length']?_0x4affa3():setTimeout(_0x2ea6a0,0x19);

},_0x20ca6e);

}_0x2ea6a0();

});
var _0x145694=new Promise(function(_0x195247,_0x33697b){
_0x1150ae=setTimeout(function(){
_0x33697b(Error(''+_0x334f15+'ms\x20timeout\x20exceeded'));

},_0x334f15);

});
Promise['race']([_0x145694,_0x3353b5])['then'](function(){
clearTimeout(_0x1150ae),_0x102aeb(_0x29f310);

},_0x48d183);

}else{
var _0x423aa6=function(){
function _0x3ee5d8(){
var _0x810045;
if(_0x810045=-0x1!=_0x4fbea1&&-0x1!=_0x4bb299||-0x1!=_0x4fbea1&&-0x1!=_0x52a7f3||-0x1!=_0x4bb299&&-0x1!=_0x52a7f3)(_0x810045=_0x4fbea1!=_0x4bb299&&_0x4fbea1!=_0x52a7f3&&_0x4bb299!=_0x52a7f3)||(null===_0x340e16&&(_0x810045=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x340e16=!!_0x810045&&(0x218>parseInt(_0x810045[0x1],0xa)||0x218===parseInt(_0x810045[0x1],0xa)&&0xb>=parseInt(_0x810045[0x2],0xa))),_0x810045=_0x340e16&&(_0x4fbea1==_0x28a6b4&&_0x4bb299==_0x28a6b4&&_0x52a7f3==_0x28a6b4||_0x4fbea1==_0x5582d9&&_0x4bb299==_0x5582d9&&_0x52a7f3==_0x5582d9||_0x4fbea1==_0x4fc1e5&&_0x4bb299==_0x4fc1e5&&_0x52a7f3==_0x4fc1e5)),_0x810045=!_0x810045;
_0x810045&&(_0x120326['parentNode']&&_0x120326['parentNode']['removeChild'](_0x120326),clearTimeout(_0x1150ae),_0x102aeb(_0x29f310));

}function _0x52b893(){
if(new Date()['getTime']()-_0x999e49>=_0x334f15)_0x120326['parentNode']&&_0x120326['parentNode']['removeChild'](_0x120326),_0x48d183(Error(''+_0x334f15+'ms\x20timeout\x20exceeded'));
else{
var _0x1f102d=document['hidden'];
if(!0x0===_0x1f102d||void 0x0===_0x1f102d)_0x4fbea1=_0x4c0a70['a']['offsetWidth'],_0x4bb299=_0x216a02['a']['offsetWidth'],_0x52a7f3=_0x803b75['a']['offsetWidth'],_0x3ee5d8();
_0x1150ae=setTimeout(_0x52b893,0x32);

}
}var _0x4c0a70=new _0x572bee(_0x4eb1e1),_0x216a02=new _0x572bee(_0x4eb1e1),_0x803b75=new _0x572bee(_0x4eb1e1),_0x4fbea1=-0x1,_0x4bb299=-0x1,_0x52a7f3=-0x1,_0x28a6b4=-0x1,_0x5582d9=-0x1,_0x4fc1e5=-0x1,_0x120326=document['createElement']('div');
_0x120326['dir']='ltr',_0x57ce76(_0x4c0a70,_0x4ac45d(_0x29f310,'sans-serif')),_0x57ce76(_0x216a02,_0x4ac45d(_0x29f310,'serif')),_0x57ce76(_0x803b75,_0x4ac45d(_0x29f310,'monospace')),_0x120326['appendChild'](_0x4c0a70['a']),_0x120326['appendChild'](_0x216a02['a']),_0x120326['appendChild'](_0x803b75['a']),document['body']['appendChild'](_0x120326),_0x28a6b4=_0x4c0a70['a']['offsetWidth'],_0x5582d9=_0x216a02['a']['offsetWidth'],_0x4fc1e5=_0x803b75['a']['offsetWidth'],_0x52b893(),_0x5b2ccb(_0x4c0a70,function(_0x12a7d2){
_0x4fbea1=_0x12a7d2,_0x3ee5d8();

}),_0x57ce76(_0x4c0a70,_0x4ac45d(_0x29f310,'\x22'+_0x29f310['family']+'\x22,sans-serif')),_0x5b2ccb(_0x216a02,function(_0x3f0501){
_0x4bb299=_0x3f0501,_0x3ee5d8();

}),_0x57ce76(_0x216a02,_0x4ac45d(_0x29f310,'\x22'+_0x29f310['family']+'\x22,serif')),_0x5b2ccb(_0x803b75,function(_0x46545c){
_0x52a7f3=_0x46545c,_0x3ee5d8();

}),_0x57ce76(_0x803b75,_0x4ac45d(_0x29f310,'\x22'+_0x29f310['family']+'\x22,monospace'));

};
document['body']?_0x423aa6():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x40b381(){
document['removeEventListener']('DOMContentLoaded',_0x40b381),_0x423aa6();

}):document['attachEvent']('onreadystatechange',function _0x42bdd9(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x42bdd9),_0x423aa6();

});

}
});

},'object'===typeof module?module['exports']=_0x371bc8:(window['FontFaceObserver']=_0x371bc8,window['FontFaceObserver']['prototype']['load']=_0x371bc8['prototype']['load']);

}()),function(_0x4c5910){
Number['prototype']['map']=function(_0x3fe219,_0x104a6b,_0x15321c,_0x2c8bf1){
return _0x15321c+(_0x2c8bf1-_0x15321c)*((this-_0x3fe219)/(_0x104a6b-_0x3fe219));

},Number['prototype']['limit']=function(_0x10e9be,_0x390120){
return Math['min'](_0x390120,Math['max'](_0x10e9be,this));

},Number['prototype']['round']=function(_0x114852){
return _0x114852=Math['pow'](0xa,_0x114852||0x0),Math['round'](this*_0x114852)/_0x114852;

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
'value':function(_0x407c90){
for(var _0x125532=this['length'];
_0x125532--;
)this[_0x125532]===_0x407c90&&this['splice'](_0x125532,0x1);
return this;

}
}),Object['defineProperty'](Array['prototype'],'random',{
'value':function(){
return this[Math['floor'](Math['random']()*this['length'])];

}
}),Function['prototype']['bind']=Function['prototype']['bind']||function(_0x4df915){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x73047b=Array['prototype']['slice']['call'](arguments,0x1),_0x1ac872=this,_0xb5c55a=function(){

},_0x350628=function(){
return _0x1ac872['apply'](this instanceof _0xb5c55a&&_0x4df915?this:_0x4df915,_0x73047b['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0xb5c55a['prototype']=this['prototype'],_0x350628['prototype']=new _0xb5c55a(),_0x350628;

},_0x4c5910['ig']={
'game':null,'debug':null,'version':'1.24','global':_0x4c5910,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x4c5910['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x3e0207){
return'#'==_0x3e0207['charAt'](0x0)?document['getElementById'](_0x3e0207['substr'](0x1)):document['getElementsByTagName'](_0x3e0207);

},'$new':function(_0x35683e){
return document['createElement'](_0x35683e);

},'copy':function(_0x29147e){
if(!_0x29147e||'object'!=typeof _0x29147e||_0x29147e instanceof HTMLElement||_0x29147e instanceof ig['Class'])return _0x29147e;
if(_0x29147e instanceof Array){
for(var _0x41afdc=[],_0x1eadd3=0x0,_0x310363=_0x29147e['length'];
_0x1eadd3<_0x310363;
_0x1eadd3++)_0x41afdc[_0x1eadd3]=ig['copy'](_0x29147e[_0x1eadd3]);

}else{
for(_0x1eadd3 in(_0x41afdc={

},_0x29147e))_0x41afdc[_0x1eadd3]=ig['copy'](_0x29147e[_0x1eadd3]);

}return _0x41afdc;

},'merge':function(_0x3312d7,_0x18b24c){
for(var _0x2034d0 in _0x18b24c){
var _0x48dc2c=_0x18b24c[_0x2034d0];
if('object'!=typeof _0x48dc2c||_0x48dc2c instanceof HTMLElement||_0x48dc2c instanceof ig['Class']||null===_0x48dc2c)_0x3312d7[_0x2034d0]=_0x48dc2c;
else{
if(!_0x3312d7[_0x2034d0]||'object'!=typeof _0x3312d7[_0x2034d0])_0x3312d7[_0x2034d0]=_0x48dc2c instanceof Array?[]:{

};
ig['merge'](_0x3312d7[_0x2034d0],_0x48dc2c);

}
}return _0x3312d7;

},'ksort':function(_0x45a401){
if(!_0x45a401||'object'!=typeof _0x45a401)return[];
var _0x1f700c=[],_0xa500f=[],_0x24fb73;
for(_0x24fb73 in _0x45a401)_0x1f700c['push'](_0x24fb73);
_0x1f700c['sort']();
for(_0x24fb73=0x0;
_0x24fb73<_0x1f700c['length'];
_0x24fb73++)_0xa500f['push'](_0x45a401[_0x1f700c[_0x24fb73]]);
return _0xa500f;

},'setVendorAttribute':function(_0x210628,_0x19821e,_0x3a0746){
var _0x169bcf=_0x19821e['charAt'](0x0)['toUpperCase']()+_0x19821e['substr'](0x1);
_0x210628[_0x19821e]=_0x210628['ms'+_0x169bcf]=_0x210628['moz'+_0x169bcf]=_0x210628['webkit'+_0x169bcf]=_0x210628['o'+_0x169bcf]=_0x3a0746;

},'getVendorAttribute':function(_0x3ae0af,_0xdb175b){
var _0x124ca9=_0xdb175b['charAt'](0x0)['toUpperCase']()+_0xdb175b['substr'](0x1);
return _0x3ae0af[_0xdb175b]||_0x3ae0af['ms'+_0x124ca9]||_0x3ae0af['moz'+_0x124ca9]||_0x3ae0af['webkit'+_0x124ca9]||_0x3ae0af['o'+_0x124ca9];

},'normalizeVendorAttribute':function(_0x28dfc9,_0x14111a){
var _0x1cc152=ig['getVendorAttribute'](_0x28dfc9,_0x14111a);
!_0x28dfc9[_0x14111a]&&_0x1cc152&&(_0x28dfc9[_0x14111a]=_0x1cc152);

},'getImagePixels':function(_0x6c9d1,_0x375d2e,_0x1e08f1,_0x54a704,_0x4020be){
var _0x35491b=ig['$new']('canvas');
_0x35491b['width']=_0x6c9d1['width'],_0x35491b['height']=_0x6c9d1['height'];
var _0xede00c=_0x35491b['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x35491b,_0xede00c);
var _0x27f836=ig['getVendorAttribute'](_0xede00c,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0xede00c,'getImageDataHD');
var _0x376d30=_0x6c9d1['width']/_0x27f836,_0x2e1d47=_0x6c9d1['height']/_0x27f836;
return _0x35491b['width']=Math['ceil'](_0x376d30),_0x35491b['height']=Math['ceil'](_0x2e1d47),_0xede00c['drawImage'](_0x6c9d1,0x0,0x0,_0x376d30,_0x2e1d47),0x1===_0x27f836?_0xede00c['getImageData'](_0x375d2e,_0x1e08f1,_0x54a704,_0x4020be):_0xede00c['getImageDataHD'](_0x375d2e,_0x1e08f1,_0x54a704,_0x4020be);

},'module':function(_0x264d55){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x264d55]&&ig['modules'][_0x264d55]['body'])throw'Module\x20\x27'+_0x264d55+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x264d55,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x264d55]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x2f983e){
ig['_current']['body']=_0x2f983e,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x29a2e1){
ig['resources']['push'](_0x29a2e1);

},'setNocache':function(_0x392928){
ig['nocache']=_0x392928?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x848fbb,_0xd5b0b5){
ig['modules'][_0x848fbb]={
'name':_0x848fbb,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x4c1a74=ig['prefix']+ig['lib']+_0x848fbb['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x38bebc=ig['$new']('script');
_0x38bebc['type']='text/javascript',_0x38bebc['src']=_0x4c1a74,_0x38bebc['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x38bebc['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x848fbb+'\x20at\x20'+_0x4c1a74+'\x20required\x20from\x20'+_0xd5b0b5;

},ig['$']('head')[0x0]['appendChild'](_0x38bebc);

},'_execModules':function(){
for(var _0x5ec107=!0x1,_0x3e6ecf=0x0;
_0x3e6ecf<ig['_loadQueue']['length'];
_0x3e6ecf++){
for(var _0x5930cb=ig['_loadQueue'][_0x3e6ecf],_0x6a26cf=!0x0,_0x3964db=0x0;
_0x3964db<_0x5930cb['requires']['length'];
_0x3964db++){
var _0x2ecacd=_0x5930cb['requires'][_0x3964db];
ig['modules'][_0x2ecacd]?ig['modules'][_0x2ecacd]['loaded']||(_0x6a26cf=!0x1):(_0x6a26cf=!0x1,ig['_loadScript'](_0x2ecacd,_0x5930cb['name']));

}_0x6a26cf&&_0x5930cb['body']&&(ig['_loadQueue']['splice'](_0x3e6ecf,0x1),_0x5930cb['loaded']=!0x0,_0x5930cb['body'](),_0x5ec107=!0x0,_0x3e6ecf--);

}if(_0x5ec107)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x5ec107=[];
for(_0x3e6ecf=0x0;
_0x3e6ecf<ig['_loadQueue']['length'];
_0x3e6ecf++){
_0x6a26cf=[],_0x2ecacd=ig['_loadQueue'][_0x3e6ecf]['requires'];
for(_0x3964db=0x0;
_0x3964db<_0x2ecacd['length'];
_0x3964db++)_0x5930cb=ig['modules'][_0x2ecacd[_0x3964db]],(!_0x5930cb||!_0x5930cb['loaded'])&&_0x6a26cf['push'](_0x2ecacd[_0x3964db]);
_0x5ec107['push'](ig['_loadQueue'][_0x3e6ecf]['name']+'\x20(requires:\x20'+_0x6a26cf['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x5ec107['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x4c5910['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x4c5910['innerWidth'],'height':_0x4c5910['innerHeight']
},ig['ua']['screen']={
'width':_0x4c5910['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x4c5910['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone|iPod/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['winPhone']||/mobile/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x4c5910||_0x4c5910['navigator']['msMaxTouchPoints'];

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x4c5910['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x4c5910,'requestAnimationFrame');
if(_0x4c5910['requestAnimationFrame']){
var _0x41acd4=0x1,_0x43f0c1={

};
_0x4c5910['ig']['setAnimation']=function(_0x305838){
var _0xe73e8c=_0x41acd4++;
_0x43f0c1[_0xe73e8c]=!0x0;
var _0x2bb529=function(){
_0x43f0c1[_0xe73e8c]&&(_0x4c5910['requestAnimationFrame'](_0x2bb529),_0x305838());

};
return _0x4c5910['requestAnimationFrame'](_0x2bb529),_0xe73e8c;

},_0x4c5910['ig']['clearAnimation']=function(_0x579f88){
delete _0x43f0c1[_0x579f88];

};

}else _0x4c5910['ig']['setAnimation']=function(_0x58291b){
return _0x4c5910['setInterval'](_0x58291b,0x3e8/0x3c);

},_0x4c5910['ig']['clearAnimation']=function(_0x2575c6){
_0x4c5910['clearInterval'](_0x2575c6);

};
var _0x1ffef4=!0x1,_0x1dfdea=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x514cad=0x0;
_0x4c5910['ig']['Class']=function(){

};
var _0x362b4a=function(_0x13c617){
var _0xaf66ee=this['prototype'],_0x29f4a1={

},_0x1a1d47;
for(_0x1a1d47 in _0x13c617)'function'==typeof _0x13c617[_0x1a1d47]&&'function'==typeof _0xaf66ee[_0x1a1d47]&&_0x1dfdea['test'](_0x13c617[_0x1a1d47])?(_0x29f4a1[_0x1a1d47]=_0xaf66ee[_0x1a1d47],_0xaf66ee[_0x1a1d47]=function(_0xc8f6d2,_0x1c4be4){
return function(){
var _0x36a66d=this['parent'];
this['parent']=_0x29f4a1[_0xc8f6d2];
var _0x42e762=_0x1c4be4['apply'](this,arguments);
return this['parent']=_0x36a66d,_0x42e762;

};

}(_0x1a1d47,_0x13c617[_0x1a1d47])):_0xaf66ee[_0x1a1d47]=_0x13c617[_0x1a1d47];

};
_0x4c5910['ig']['Class']['extend']=function(_0x11b1d8){
function _0x22f525(){
if(!_0x1ffef4){
if(this['staticInstantiate']){
var _0x44ba52=this['staticInstantiate']['apply'](this,arguments);
if(_0x44ba52)return _0x44ba52;

}for(var _0x111544 in this)'object'==typeof this[_0x111544]&&(this[_0x111544]=ig['copy'](this[_0x111544]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x1f6e72=this['prototype'];
_0x1ffef4=!0x0;
var _0x5e38a5=new this();
_0x1ffef4=!0x1;
for(var _0x53bbe5 in _0x11b1d8)_0x5e38a5[_0x53bbe5]='function'==typeof _0x11b1d8[_0x53bbe5]&&'function'==typeof _0x1f6e72[_0x53bbe5]&&_0x1dfdea['test'](_0x11b1d8[_0x53bbe5])?function(_0x337a88,_0x3e6d60){
return function(){
var _0x29f324=this['parent'];
this['parent']=_0x1f6e72[_0x337a88];
var _0x22e7aa=_0x3e6d60['apply'](this,arguments);
return this['parent']=_0x29f324,_0x22e7aa;

};

}(_0x53bbe5,_0x11b1d8[_0x53bbe5]):_0x11b1d8[_0x53bbe5];
return _0x22f525['prototype']=_0x5e38a5,_0x22f525['prototype']['constructor']=_0x22f525,_0x22f525['extend']=_0x4c5910['ig']['Class']['extend'],_0x22f525['inject']=_0x362b4a,_0x22f525['classId']=_0x5e38a5['classId']=++_0x514cad,_0x22f525;

},_0x4c5910['ImpactMixin']&&ig['merge'](ig,_0x4c5910['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x40c299){
return ig['Image']['cache'][_0x40c299]||null;

},'init':function(_0x197d08){
this['path']=_0x197d08,this['load']();

},'load':function(_0x3e86e7){
this['loaded']?_0x3e86e7&&_0x3e86e7(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x3e86e7||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x2acc07){
var _0x391e11=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x5850ba=this['width']*_0x2acc07,_0xaeb69e=this['height']*_0x2acc07,_0x34519b=ig['$new']('canvas');
_0x34519b['width']=_0x5850ba,_0x34519b['height']=_0xaeb69e;
for(var _0x2c1755=_0x34519b['getContext']('2d'),_0x3af2e5=_0x2c1755['getImageData'](0x0,0x0,_0x5850ba,_0xaeb69e),_0x5cdfe5=0x0;
_0x5cdfe5<_0xaeb69e;
_0x5cdfe5++)for(var _0x28245b=0x0;
_0x28245b<_0x5850ba;
_0x28245b++){
var _0x5d57e7=0x4*(Math['floor'](_0x5cdfe5/_0x2acc07)*this['width']+Math['floor'](_0x28245b/_0x2acc07)),_0x40a4f1=0x4*(_0x5cdfe5*_0x5850ba+_0x28245b);
_0x3af2e5['data'][_0x40a4f1]=_0x391e11['data'][_0x5d57e7],_0x3af2e5['data'][_0x40a4f1+0x1]=_0x391e11['data'][_0x5d57e7+0x1],_0x3af2e5['data'][_0x40a4f1+0x2]=_0x391e11['data'][_0x5d57e7+0x2],_0x3af2e5['data'][_0x40a4f1+0x3]=_0x391e11['data'][_0x5d57e7+0x3];

}_0x2c1755['putImageData'](_0x3af2e5,0x0,0x0),this['data']=_0x34519b;

},'draw':function(_0x367947,_0x5758b7,_0x859b45,_0x3b4f74,_0x2a42b5,_0x3faf52){
if(this['loaded']){
var _0x3a99aa=ig['system']['scale'];
_0x2a42b5=(_0x2a42b5?_0x2a42b5:this['width'])*_0x3a99aa,_0x3faf52=(_0x3faf52?_0x3faf52:this['height'])*_0x3a99aa,ig['system']['context']['drawImage'](this['data'],_0x859b45?_0x859b45*_0x3a99aa:0x0,_0x3b4f74?_0x3b4f74*_0x3a99aa:0x0,_0x2a42b5,_0x3faf52,ig['system']['getDrawPos'](_0x367947),ig['system']['getDrawPos'](_0x5758b7),_0x2a42b5,_0x3faf52),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x36a4da,_0x52a0d0,_0x865a08,_0x78cd59,_0xe16ca0,_0x3965fe,_0x48dc42){
_0xe16ca0=_0xe16ca0?_0xe16ca0:_0x78cd59;
if(this['loaded']&&!(_0x78cd59>this['width']||_0xe16ca0>this['height'])){
var _0x21bb58=ig['system']['scale'],_0x5182a2=Math['floor'](_0x78cd59*_0x21bb58),_0x42a7fd=Math['floor'](_0xe16ca0*_0x21bb58),_0x2331be=_0x3965fe?-0x1:0x1,_0x460411=_0x48dc42?-0x1:0x1;
if(_0x3965fe||_0x48dc42)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x2331be,_0x460411);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x865a08*_0x78cd59)%this['width']*_0x21bb58,Math['floor'](_0x865a08*_0x78cd59/this['width'])*_0xe16ca0*_0x21bb58,_0x5182a2,_0x42a7fd,ig['system']['getDrawPos'](_0x36a4da)*_0x2331be-(_0x3965fe?_0x5182a2:0x0),ig['system']['getDrawPos'](_0x52a0d0)*_0x460411-(_0x48dc42?_0x42a7fd:0x0),_0x5182a2,_0x42a7fd),(_0x3965fe||_0x48dc42)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x34fa0c in ig['Image']['cache'])ig['Image']['cache'][_0x34fa0c]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x3865fc){
this['_loadMetrics'](this['data']),this['parent'](_0x3865fc),this['height']-=0x2;

},'widthForString':function(_0x197baa){
if(-0x1!==_0x197baa['indexOf']('\x0a')){
_0x197baa=_0x197baa['split']('\x0a');
for(var _0x2032b3=0x0,_0x3c6bfa=0x0;
_0x3c6bfa<_0x197baa['length'];
_0x3c6bfa++)_0x2032b3=Math['max'](_0x2032b3,this['_widthForLine'](_0x197baa[_0x3c6bfa]));
return _0x2032b3;

}return this['_widthForLine'](_0x197baa);

},'_widthForLine':function(_0x1ad8d3){
for(var _0x4cf537=0x0,_0xb626c0=0x0;
_0xb626c0<_0x1ad8d3['length'];
_0xb626c0++)_0x4cf537+=this['widthMap'][_0x1ad8d3['charCodeAt'](_0xb626c0)-this['firstChar']];
return 0x0<_0x1ad8d3['length']&&(_0x4cf537+=this['letterSpacing']*(_0x1ad8d3['length']-0x1)),_0x4cf537;

},'heightForString':function(_0x101277){
return _0x101277['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x509e7a,_0x16a231,_0x5a4ad5,_0x588a38){
'string'!=typeof _0x509e7a&&(_0x509e7a=_0x509e7a['toString']());
if(-0x1!==_0x509e7a['indexOf']('\x0a')){
_0x509e7a=_0x509e7a['split']('\x0a');
for(var _0x5d760d=this['height']+this['lineSpacing'],_0x4163ac=0x0;
_0x4163ac<_0x509e7a['length'];
_0x4163ac++)this['draw'](_0x509e7a[_0x4163ac],_0x16a231,_0x5a4ad5+_0x4163ac*_0x5d760d,_0x588a38);

}else{
if(_0x588a38==ig['Font']['ALIGN']['RIGHT']||_0x588a38==ig['Font']['ALIGN']['CENTER'])_0x4163ac=this['_widthForLine'](_0x509e7a),_0x16a231-=_0x588a38==ig['Font']['ALIGN']['CENTER']?_0x4163ac/0x2:_0x4163ac;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x4163ac=0x0;
_0x4163ac<_0x509e7a['length'];
_0x4163ac++)_0x588a38=_0x509e7a['charCodeAt'](_0x4163ac),_0x16a231+=this['_drawChar'](_0x588a38-this['firstChar'],_0x16a231,_0x5a4ad5);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x509e7a['length'];

}
},'_drawChar':function(_0x428d68,_0x1aac14,_0x68d591){
if(!this['loaded']||0x0>_0x428d68||_0x428d68>=this['indices']['length'])return 0x0;
var _0x20a166=ig['system']['scale'],_0x271757=this['widthMap'][_0x428d68]*_0x20a166,_0x2af43d=this['height']*_0x20a166;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x428d68]*_0x20a166,0x0,_0x271757,_0x2af43d,ig['system']['getDrawPos'](_0x1aac14),ig['system']['getDrawPos'](_0x68d591),_0x271757,_0x2af43d),this['widthMap'][_0x428d68]+this['letterSpacing'];

},'_loadMetrics':function(_0xdf9eaf){
this['widthMap']=[],this['indices']=[];
for(var _0x1388ff=ig['getImagePixels'](_0xdf9eaf,0x0,_0xdf9eaf['height']-0x1,_0xdf9eaf['width'],0x1),_0x1414c6=0x0,_0x297beb=0x0;
_0x297beb<_0xdf9eaf['width'];
_0x297beb++){
var _0x46769d=0x4*_0x297beb+0x3;
0x7f<_0x1388ff['data'][_0x46769d]?_0x1414c6++:0x80>_0x1388ff['data'][_0x46769d]&&_0x1414c6&&(this['widthMap']['push'](_0x1414c6),this['indices']['push'](_0x297beb-_0x1414c6),_0x1414c6=0x0);

}this['widthMap']['push'](_0x1414c6),this['indices']['push'](_0x297beb-_0x1414c6);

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
for(var _0x41b0a8=new Audio(),_0x58cda1=0x0;
_0x58cda1<ig['Sound']['use']['length'];
_0x58cda1++){
var _0x408c92=ig['Sound']['use'][_0x58cda1];
if(_0x41b0a8['canPlayType'](_0x408c92['mime'])){
this['format']=_0x408c92;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1),ig['Sound']['enabled']&&ig['Sound']['useWebAudio']&&(this['audioContext']=new AudioContext(),this['boundWebAudioUnlock']=this['unlockWebAudio']['bind'](this),ig['system']['canvas']['addEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1));

}
},'unlockWebAudio':function(){
ig['system']['canvas']['removeEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['removeEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1);
var _0xaa6d9f=this['audioContext']['createBuffer'](0x1,0x1,0x5622),_0x41018e=this['audioContext']['createBufferSource']();
_0x41018e['buffer']=_0xaa6d9f,_0x41018e['connect'](this['audioContext']['destination']),_0x41018e['start'](0x0);

},'load':function(_0x4aba23,_0x38a317,_0xb4cb37){
return _0x38a317&&ig['Sound']['useWebAudio']?this['loadWebAudio'](_0x4aba23,_0x38a317,_0xb4cb37):this['loadHTML5Audio'](_0x4aba23,_0x38a317,_0xb4cb37);

},'loadWebAudio':function(_0x5393ff,_0x38be94,_0x131b85){
_0x38be94=ig['prefix']+_0x5393ff['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x5393ff])return this['clips'][_0x5393ff];
var _0x24b659=new ig['Sound']['WebAudioSource']();
this['clips'][_0x5393ff]=_0x24b659;
var _0x4ccffe=new XMLHttpRequest();
_0x4ccffe['open']('GET',_0x38be94,!0x0),_0x4ccffe['responseType']='arraybuffer';
var _0x3cbd53=this;
return _0x4ccffe['onload']=function(_0x2e7055){
_0x3cbd53['audioContext']['decodeAudioData'](_0x4ccffe['response'],function(_0x56ba8b){
_0x24b659['buffer']=_0x56ba8b,_0x131b85&&_0x131b85(_0x5393ff,!0x0,_0x2e7055);

},function(_0x1625d2){
_0x131b85&&_0x131b85(_0x5393ff,!0x1,_0x1625d2);

});

},_0x4ccffe['onerror']=function(_0x1199cb){
_0x131b85&&_0x131b85(_0x5393ff,!0x1,_0x1199cb);

},_0x4ccffe['send'](),_0x24b659;

},'loadHTML5Audio':function(_0xe3db2a,_0x3b32da,_0x183bfb){
var _0xec3ecb=ig['prefix']+_0xe3db2a['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0xe3db2a]){
if(this['clips'][_0xe3db2a]instanceof ig['Sound']['WebAudioSource'])return this['clips'][_0xe3db2a];
if(_0x3b32da&&this['clips'][_0xe3db2a]['length']<ig['Sound']['channels'])for(_0x3b32da=this['clips'][_0xe3db2a]['length'];
_0x3b32da<ig['Sound']['channels'];
_0x3b32da++){
var _0x3db413=new Audio(_0xec3ecb);
_0x3db413['load'](),this['clips'][_0xe3db2a]['push'](_0x3db413);

}return this['clips'][_0xe3db2a][0x0];

}var _0x15cbf6=new Audio(_0xec3ecb);
_0x183bfb&&(ig['ua']['mobile']?setTimeout(function(){
_0x183bfb(_0xe3db2a,!0x0,null);

},0x0):(_0x15cbf6['addEventListener']('canplaythrough',function _0x131fb5(_0x1f53f8){
_0x15cbf6['removeEventListener']('canplaythrough',_0x131fb5,!0x1),_0x183bfb(_0xe3db2a,!0x0,_0x1f53f8);

},!0x1),_0x15cbf6['addEventListener']('error',function(_0x4350e3){
_0x183bfb(_0xe3db2a,!0x1,_0x4350e3);

},!0x1))),_0x15cbf6['preload']='auto',_0x15cbf6['load'](),this['clips'][_0xe3db2a]=[_0x15cbf6];
if(_0x3b32da){
for(_0x3b32da=0x1;
_0x3b32da<ig['Sound']['channels'];
_0x3b32da++)_0x3db413=new Audio(_0xec3ecb),_0x3db413['load'](),this['clips'][_0xe3db2a]['push'](_0x3db413);

}return _0x15cbf6;

},'get':function(_0x5908c7){
if((_0x5908c7=this['clips'][_0x5908c7])&&_0x5908c7 instanceof ig['Sound']['WebAudioSource'])return _0x5908c7;
for(var _0xfbe286=0x0,_0x36721e;
_0x36721e=_0x5908c7[_0xfbe286++];
)if(_0x36721e['paused']||_0x36721e['ended'])return _0x36721e['ended']&&(_0x36721e['currentTime']=0x0),_0x36721e;
return _0x5908c7[0x0]['pause'](),_0x5908c7[0x0]['currentTime']=0x0,_0x5908c7[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
});

},'add':function(_0x329518,_0x388df0){
if(ig['Sound']['enabled']){
var _0x4e1bcb=_0x329518 instanceof ig['Sound']?_0x329518['path']:_0x329518,_0x4dbbe6=ig['soundManager']['load'](_0x4e1bcb,!0x1);
if(_0x4dbbe6 instanceof ig['Sound']['WebAudioSource'])throw ig['system']['stopRunLoop'](),'Sound\x20\x27'+_0x4e1bcb+'\x27\x20loaded\x20as\x20Multichannel\x20but\x20used\x20for\x20Music.\x20Set\x20the\x20multiChannel\x20param\x20to\x20false\x20when\x20loading,\x20e.g.:\x20new\x20ig.Sound(path,\x20false)';
_0x4dbbe6['loop']=this['_loop'],_0x4dbbe6['volume']=this['_volume'],_0x4dbbe6['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x4dbbe6),_0x388df0&&(this['namedTracks'][_0x388df0]=_0x4dbbe6),this['currentTrack']||(this['currentTrack']=_0x4dbbe6);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x663282){
if(_0x663282&&this['namedTracks'][_0x663282])_0x663282=this['namedTracks'][_0x663282],_0x663282!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x663282);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x2979b8){
this['_loop']=_0x2979b8;
for(var _0x1ecd79 in this['tracks'])this['tracks'][_0x1ecd79]['loop']=_0x2979b8;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x13e81e){
this['_volume']=_0x13e81e['limit'](0x0,0x1);
for(var _0x3bf035 in this['tracks'])this['tracks'][_0x3bf035]['volume']=this['_volume'];

},'fadeOut':function(_0x3a4501){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['_fadeTimer']=new ig['Timer'](_0x3a4501),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x5036d4=this['_fadeTimer']['delta']()['map'](-this['_fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x5036d4?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x5036d4;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'_loop':!0x1,'init':function(_0xe19321,_0x28bca1){
this['path']=_0xe19321,this['multiChannel']=!0x1!==_0x28bca1,Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
}),this['load']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x42e14d){
this['_loop']=_0x42e14d,this['currentClip']&&(this['currentClip']['loop']=_0x42e14d);

},'load':function(_0x11a40e){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x11a40e):ig['addResource'](this):_0x11a40e&&_0x11a40e(this['path'],!0x0);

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
var _0x1d4298=ig['soundManager']['audioContext']['createBufferSource']();
_0x1d4298['buffer']=this['buffer'],_0x1d4298['connect'](this['gain']),_0x1d4298['loop']=this['_loop'];
var _0x4cee30=this;
this['sources']['push'](_0x1d4298),_0x1d4298['onended']=function(){
_0x4cee30['sources']['erase'](_0x1d4298);

},_0x1d4298['start'](0x0);

}
},'pause':function(){
for(var _0x2f29c2=0x0;
_0x2f29c2<this['sources']['length'];
_0x2f29c2++)try{
this['sources'][_0x2f29c2]['stop']();

}catch(_0x25c703){

}
},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x4b14c7){
this['_loop']=_0x4b14c7;
for(var _0x3cae05=0x0;
_0x3cae05<this['sources']['length'];
_0x3cae05++)this['sources'][_0x3cae05]['loop']=_0x4b14c7;

},'getVolume':function(){
return this['gain']['gain']['value'];

},'setVolume':function(_0x33cdd0){
this['gain']['gain']['value']=_0x33cdd0;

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x4e1bd0,_0x2857aa){
this['gameClass']=_0x4e1bd0,this['resources']=_0x2857aa,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x56dd1b=0x0;
_0x56dd1b<this['resources']['length'];
_0x56dd1b++)this['_unloaded']['push'](this['resources'][_0x56dd1b]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x6ef8da=0x0;
_0x6ef8da<this['resources']['length'];
_0x6ef8da++)this['loadResource'](this['resources'][_0x6ef8da]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x86f9ee){
_0x86f9ee['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']),ig['system']['setGame'](this['gameClass']));

},'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
var _0x66a26=ig['system']['scale'],_0x2546c6=(0.6*ig['system']['width'])['floor'](),_0x53c4e5=(0.1*ig['system']['height'])['floor'](),_0x11686a=(0.5*ig['system']['width']-_0x2546c6/0x2)['floor'](),_0xe95bda=(0.5*ig['system']['height']-_0x53c4e5/0x2)['floor']();
ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x11686a*_0x66a26,_0xe95bda*_0x66a26,_0x2546c6*_0x66a26,_0x53c4e5*_0x66a26),ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](_0x11686a*_0x66a26+_0x66a26,_0xe95bda*_0x66a26+_0x66a26,_0x2546c6*_0x66a26-_0x66a26-_0x66a26,_0x53c4e5*_0x66a26-_0x66a26-_0x66a26),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x11686a*_0x66a26,_0xe95bda*_0x66a26,_0x2546c6*_0x66a26*this['_drawStatus'],_0x53c4e5*_0x66a26);

},'_loadCallback':function(_0x53c5b4,_0x500716){
if(_0x500716)this['_unloaded']['erase'](_0x53c5b4);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x53c5b4;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x3eccec){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x3eccec||0x0;

},'set':function(_0x1afaf4){
this['target']=_0x1afaf4||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x473e06=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x473e06;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x9b6ee=Date['now']();
ig['Timer']['time']+=Math['min']((_0x9b6ee-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x9b6ee;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x15a115,_0x2051b9,_0x16ff2c,_0x2be16d,_0x146ca5){
this['fps']=_0x2051b9,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x15a115),this['resize'](_0x16ff2c,_0x2be16d,_0x146ca5),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x418ac1,_0x59a5f6,_0x4e084a){
this['width']=_0x418ac1,this['height']=_0x59a5f6,this['scale']=_0x4e084a||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x351dc4){
this['running']?this['newGameClass']=_0x351dc4:this['setGameNow'](_0x351dc4);

},'setGameNow':function(_0x5e5b1e){
ig['game']=new _0x5e5b1e(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x21d698){
if('function'==typeof _0x21d698['run'])this['delegate']=_0x21d698,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x5f5847){
this['context']['fillStyle']=_0x5f5847,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x170e36){
return Math['round'](_0x170e36)*this['scale'];

},'SMOOTH':function(_0x3b4aad){
return Math['round'](_0x3b4aad*this['scale']);

},'SUBPIXEL':function(_0xa56f58){
return _0xa56f58*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x2b9a8a,_0x3a4707){
ig['setVendorAttribute'](_0x3a4707,'imageSmoothingEnabled',!0x1),_0x2b9a8a['style']['imageRendering']='-moz-crisp-edges',_0x2b9a8a['style']['imageRendering']='-o-crisp-edges',_0x2b9a8a['style']['imageRendering']='-webkit-optimize-contrast',_0x2b9a8a['style']['imageRendering']='crisp-edges',_0x2b9a8a['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x23f9be,_0xf4a800){
ig['setVendorAttribute'](_0xf4a800,'imageSmoothingEnabled',!0x0),_0x23f9be['style']['imageRendering']='',_0x23f9be['style']['msInterpolationMode']='';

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

},'mousewheel':function(_0x3021f3){
var _0xa9878c=this['bindings'][0x0>_0x3021f3['deltaY']?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0xa9878c&&(this['actions'][_0xa9878c]=!0x0,this['presses'][_0xa9878c]=!0x0,this['delayedKeyup'][_0xa9878c]=!0x0,_0x3021f3['stopPropagation'](),_0x3021f3['preventDefault']());

},'mousemove':function(_0x5deb32){
var _0x6f6789=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']),_0x3fda68={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3fda68=ig['system']['canvas']['getBoundingClientRect']()),_0x5deb32=_0x5deb32['touches']?_0x5deb32['touches'][0x0]:_0x5deb32,this['mouse']['x']=(_0x5deb32['clientX']-_0x3fda68['left'])/_0x6f6789,this['mouse']['y']=(_0x5deb32['clientY']-_0x3fda68['top'])/_0x6f6789;

},'contextmenu':function(_0x28f0b8){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x28f0b8['stopPropagation'](),_0x28f0b8['preventDefault']());

},'keydown':function(_0x5c046a){
var _0x4a3773=_0x5c046a['target']['tagName'];
if(!('INPUT'==_0x4a3773||'TEXTAREA'==_0x4a3773)){
if(_0x4a3773='keydown'==_0x5c046a['type']?_0x5c046a['keyCode']:0x2==_0x5c046a['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x4a3773&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0x5c046a['type']||'mousedown'==_0x5c046a['type'])&&this['mousemove'](_0x5c046a),_0x4a3773=this['bindings'][_0x4a3773])this['actions'][_0x4a3773]=!0x0,this['locks'][_0x4a3773]||(this['presses'][_0x4a3773]=!0x0,this['locks'][_0x4a3773]=!0x0),_0x5c046a['preventDefault']();

}
},'keyup':function(_0x2edc6d){
var _0x1ba232=_0x2edc6d['target']['tagName'];
if(!('INPUT'==_0x1ba232||'TEXTAREA'==_0x1ba232)){
if(_0x1ba232=this['bindings']['keyup'==_0x2edc6d['type']?_0x2edc6d['keyCode']:0x2==_0x2edc6d['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x1ba232]=!0x0,_0x2edc6d['preventDefault']();

}
},'devicemotion':function(_0x5f22f6){
this['accel']=_0x5f22f6['accelerationIncludingGravity'];

},'bind':function(_0x428dd9,_0x4e8aa8){
0x0>_0x428dd9?this['initMouse']():0x0<_0x428dd9&&this['initKeyboard'](),this['bindings'][_0x428dd9]=_0x4e8aa8;

},'bindTouch':function(_0x2dfd80,_0x2887b9){
var _0x42a741=ig['$'](_0x2dfd80),_0x4f3df9=this;
_0x42a741['addEventListener']('touchstart',function(_0x12c946){
_0x4f3df9['touchStart'](_0x12c946,_0x2887b9);

},!0x1),_0x42a741['addEventListener']('touchend',function(_0x5afa65){
_0x4f3df9['touchEnd'](_0x5afa65,_0x2887b9);

},!0x1),_0x42a741['addEventListener']('MSPointerDown',function(_0x283200){
_0x4f3df9['touchStart'](_0x283200,_0x2887b9);

},!0x1),_0x42a741['addEventListener']('MSPointerUp',function(_0x86f0){
_0x4f3df9['touchEnd'](_0x86f0,_0x2887b9);

},!0x1);

},'unbind':function(_0x433530){
this['delayedKeyup'][this['bindings'][_0x433530]]=!0x0,this['bindings'][_0x433530]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x22ebb1){
return this['actions'][_0x22ebb1];

},'pressed':function(_0x451564){
return this['presses'][_0x451564];

},'released':function(_0x4b8ea9){
return!!this['delayedKeyup'][_0x4b8ea9];

},'clearPressed':function(){
for(var _0x5d976b in this['delayedKeyup'])this['actions'][_0x5d976b]=!0x1,this['locks'][_0x5d976b]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x59f04a,_0x33a680){
return this['actions'][_0x33a680]=!0x0,this['presses'][_0x33a680]=!0x0,_0x59f04a['stopPropagation'](),_0x59f04a['preventDefault'](),!0x1;

},'touchEnd':function(_0xcf1995,_0x5725ae){
return this['delayedKeyup'][_0x5725ae]=!0x0,_0xcf1995['stopPropagation'](),_0xcf1995['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x15d1ab,_0x9c13,_0xa73de4,_0x356c7f,_0x2bf993,_0x457f2e,_0x4a5fe7){
ig['system']=new ig['System'](_0x15d1ab,_0xa73de4,_0x356c7f,_0x2bf993,_0x457f2e||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x4a5fe7||ig['Loader'])(_0x9c13,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x990d8a,_0x10fa35,_0x24231e){
this['width']=_0x10fa35,this['height']=_0x24231e,this['image']=new ig['Image'](_0x990d8a);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frameTime':0x0,'frame':0x0,'tile':0x0,'stop':!0x1,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x5e17dc,_0x3ab8bf,_0x37cdba,_0x25c316){
this['sheet']=_0x5e17dc,this['pivot']={
'x':_0x5e17dc['width']/0x2,'y':_0x5e17dc['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x3ab8bf,this['sequence']=_0x37cdba,this['stop']=!!_0x25c316,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x518ac4){
this['timer']['set'](this['frameTime']*-_0x518ac4-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x4b00e9=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x4b00e9/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x4b00e9%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x325ed1,_0x1b85eb){
var _0xad6b3c=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x325ed1>ig['system']['width']||_0x1b85eb>ig['system']['height']||(0x0>_0x325ed1+_0xad6b3c||0x0>_0x1b85eb+_0xad6b3c)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x325ed1,_0x1b85eb,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x325ed1+this['pivot']['x']),ig['system']['getDrawPos'](_0x1b85eb+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x8570e0,_0x3ce552,_0x40a890){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x8570e0,this['pos']['y']=this['last']['y']=_0x3ce552,ig['merge'](this,_0x40a890);

},'reset':function(_0x10f94d,_0x2842ac,_0xdef644){
var _0x15b1b8=this['constructor']['prototype'];
this['pos']['x']=_0x10f94d,this['pos']['y']=_0x2842ac,this['last']['x']=_0x10f94d,this['last']['y']=_0x2842ac,this['vel']['x']=_0x15b1b8['vel']['x'],this['vel']['y']=_0x15b1b8['vel']['y'],this['accel']['x']=_0x15b1b8['accel']['x'],this['accel']['y']=_0x15b1b8['accel']['y'],this['health']=_0x15b1b8['health'],this['_killed']=_0x15b1b8['_killed'],this['standing']=_0x15b1b8['standing'],this['type']=_0x15b1b8['type'],this['checkAgainst']=_0x15b1b8['checkAgainst'],this['collides']=_0x15b1b8['collides'],ig['merge'](this,_0xdef644);

},'addAnim':function(_0x5dd013,_0x4dfc7,_0x10459a,_0x1d5eb4){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x5dd013+'\x20to.';
return _0x4dfc7=new ig['Animation'](this['animSheet'],_0x4dfc7,_0x10459a,_0x1d5eb4),this['anims'][_0x5dd013]=_0x4dfc7,this['currentAnim']||(this['currentAnim']=_0x4dfc7),_0x4dfc7;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0xbde6b3=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0xbde6b3),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x16aca1,_0x5e02d1,_0x2c260b,_0xd3fe84){
return _0x5e02d1?(_0x16aca1+_0x5e02d1*ig['system']['tick'])['limit'](-_0xd3fe84,_0xd3fe84):_0x2c260b?(_0x5e02d1=_0x2c260b*ig['system']['tick'],0x0<_0x16aca1-_0x5e02d1?_0x16aca1-_0x5e02d1:0x0>_0x16aca1+_0x5e02d1?_0x16aca1+_0x5e02d1:0x0):_0x16aca1['limit'](-_0xd3fe84,_0xd3fe84);

},'handleMovementTrace':function(_0x220ac3){
this['standing']=!0x1,_0x220ac3['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x220ac3['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x220ac3['collision']['slope']){
var _0x3399bc=_0x220ac3['collision']['slope'];
if(0x0<this['bounciness']){
var _0x191839=this['vel']['x']*_0x3399bc['nx']+this['vel']['y']*_0x3399bc['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x3399bc['nx']*_0x191839)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x3399bc['ny']*_0x191839)*this['bounciness'];

}else _0x191839=(this['vel']['x']*_0x3399bc['x']+this['vel']['y']*_0x3399bc['y'])/(_0x3399bc['x']*_0x3399bc['x']+_0x3399bc['y']*_0x3399bc['y']),this['vel']['x']=_0x3399bc['x']*_0x191839,this['vel']['y']=_0x3399bc['y']*_0x191839,_0x3399bc=Math['atan2'](_0x3399bc['x'],_0x3399bc['y']),_0x3399bc>this['slopeStanding']['min']&&_0x3399bc<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x220ac3['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x320ccb){
this['health']-=_0x320ccb,0x0>=this['health']&&this['kill']();

},'touches':function(_0xe973e0){
return!(this['pos']['x']>=_0xe973e0['pos']['x']+_0xe973e0['size']['x']||this['pos']['x']+this['size']['x']<=_0xe973e0['pos']['x']||this['pos']['y']>=_0xe973e0['pos']['y']+_0xe973e0['size']['y']||this['pos']['y']+this['size']['y']<=_0xe973e0['pos']['y']);

},'distanceTo':function(_0x10c0f3){
var _0x58af78=this['pos']['x']+this['size']['x']/0x2-(_0x10c0f3['pos']['x']+_0x10c0f3['size']['x']/0x2);
return _0x10c0f3=this['pos']['y']+this['size']['y']/0x2-(_0x10c0f3['pos']['y']+_0x10c0f3['size']['y']/0x2),Math['sqrt'](_0x58af78*_0x58af78+_0x10c0f3*_0x10c0f3);

},'angleTo':function(_0x121c7e){
return Math['atan2'](_0x121c7e['pos']['y']+_0x121c7e['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x121c7e['pos']['x']+_0x121c7e['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x54bc32,_0x384241){
_0x54bc32['checkAgainst']&_0x384241['type']&&_0x54bc32['check'](_0x384241),_0x384241['checkAgainst']&_0x54bc32['type']&&_0x384241['check'](_0x54bc32),_0x54bc32['collides']&&_0x384241['collides']&&_0x54bc32['collides']+_0x384241['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x54bc32,_0x384241);

},ig['Entity']['solveCollision']=function(_0x24e7c8,_0x56f18c){
var _0x205e47=null;
if(_0x24e7c8['collides']==ig['Entity']['COLLIDES']['LITE']||_0x56f18c['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x205e47=_0x24e7c8;
else{
if(_0x56f18c['collides']==ig['Entity']['COLLIDES']['LITE']||_0x24e7c8['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x205e47=_0x56f18c;

}_0x24e7c8['last']['x']+_0x24e7c8['size']['x']>_0x56f18c['last']['x']&&_0x24e7c8['last']['x']<_0x56f18c['last']['x']+_0x56f18c['size']['x']?(_0x24e7c8['last']['y']<_0x56f18c['last']['y']?ig['Entity']['seperateOnYAxis'](_0x24e7c8,_0x56f18c,_0x205e47):ig['Entity']['seperateOnYAxis'](_0x56f18c,_0x24e7c8,_0x205e47),_0x24e7c8['collideWith'](_0x56f18c,'y'),_0x56f18c['collideWith'](_0x24e7c8,'y')):_0x24e7c8['last']['y']+_0x24e7c8['size']['y']>_0x56f18c['last']['y']&&_0x24e7c8['last']['y']<_0x56f18c['last']['y']+_0x56f18c['size']['y']&&(_0x24e7c8['last']['x']<_0x56f18c['last']['x']?ig['Entity']['seperateOnXAxis'](_0x24e7c8,_0x56f18c,_0x205e47):ig['Entity']['seperateOnXAxis'](_0x56f18c,_0x24e7c8,_0x205e47),_0x24e7c8['collideWith'](_0x56f18c,'x'),_0x56f18c['collideWith'](_0x24e7c8,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x80eee4,_0x3735e4,_0xebdaae){
var _0x50461d=_0x80eee4['pos']['x']+_0x80eee4['size']['x']-_0x3735e4['pos']['x'];
_0xebdaae?(_0xebdaae['vel']['x']=-_0xebdaae['vel']['x']*_0xebdaae['bounciness']+(_0x80eee4===_0xebdaae?_0x3735e4:_0x80eee4)['vel']['x'],_0x3735e4=ig['game']['collisionMap']['trace'](_0xebdaae['pos']['x'],_0xebdaae['pos']['y'],_0xebdaae==_0x80eee4?-_0x50461d:_0x50461d,0x0,_0xebdaae['size']['x'],_0xebdaae['size']['y']),_0xebdaae['pos']['x']=_0x3735e4['pos']['x']):(_0xebdaae=(_0x80eee4['vel']['x']-_0x3735e4['vel']['x'])/0x2,_0x80eee4['vel']['x']=-_0xebdaae,_0x3735e4['vel']['x']=_0xebdaae,_0xebdaae=ig['game']['collisionMap']['trace'](_0x80eee4['pos']['x'],_0x80eee4['pos']['y'],-_0x50461d/0x2,0x0,_0x80eee4['size']['x'],_0x80eee4['size']['y']),_0x80eee4['pos']['x']=Math['floor'](_0xebdaae['pos']['x']),_0x80eee4=ig['game']['collisionMap']['trace'](_0x3735e4['pos']['x'],_0x3735e4['pos']['y'],_0x50461d/0x2,0x0,_0x3735e4['size']['x'],_0x3735e4['size']['y']),_0x3735e4['pos']['x']=Math['ceil'](_0x80eee4['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x5b0ea0,_0x19bb59,_0x4960f7){
var _0x195b04=_0x5b0ea0['pos']['y']+_0x5b0ea0['size']['y']-_0x19bb59['pos']['y'];
if(_0x4960f7){
_0x19bb59=_0x5b0ea0===_0x4960f7?_0x19bb59:_0x5b0ea0,_0x4960f7['vel']['y']=-_0x4960f7['vel']['y']*_0x4960f7['bounciness']+_0x19bb59['vel']['y'];
var _0x272433=0x0;
_0x4960f7==_0x5b0ea0&&Math['abs'](_0x4960f7['vel']['y']-_0x19bb59['vel']['y'])<_0x4960f7['minBounceVelocity']&&(_0x4960f7['standing']=!0x0,_0x272433=_0x19bb59['vel']['x']*ig['system']['tick']),_0x5b0ea0=ig['game']['collisionMap']['trace'](_0x4960f7['pos']['x'],_0x4960f7['pos']['y'],_0x272433,_0x4960f7==_0x5b0ea0?-_0x195b04:_0x195b04,_0x4960f7['size']['x'],_0x4960f7['size']['y']),_0x4960f7['pos']['y']=_0x5b0ea0['pos']['y'],_0x4960f7['pos']['x']=_0x5b0ea0['pos']['x'];

}else ig['game']['gravity']&&(_0x19bb59['standing']||0x0<_0x5b0ea0['vel']['y'])?(_0x4960f7=ig['game']['collisionMap']['trace'](_0x5b0ea0['pos']['x'],_0x5b0ea0['pos']['y'],0x0,-(_0x5b0ea0['pos']['y']+_0x5b0ea0['size']['y']-_0x19bb59['pos']['y']),_0x5b0ea0['size']['x'],_0x5b0ea0['size']['y']),_0x5b0ea0['pos']['y']=_0x4960f7['pos']['y'],0x0<_0x5b0ea0['bounciness']&&_0x5b0ea0['vel']['y']>_0x5b0ea0['minBounceVelocity']?_0x5b0ea0['vel']['y']*=-_0x5b0ea0['bounciness']:(_0x5b0ea0['standing']=!0x0,_0x5b0ea0['vel']['y']=0x0)):(_0x4960f7=(_0x5b0ea0['vel']['y']-_0x19bb59['vel']['y'])/0x2,_0x5b0ea0['vel']['y']=-_0x4960f7,_0x19bb59['vel']['y']=_0x4960f7,_0x272433=_0x19bb59['vel']['x']*ig['system']['tick'],_0x4960f7=ig['game']['collisionMap']['trace'](_0x5b0ea0['pos']['x'],_0x5b0ea0['pos']['y'],_0x272433,-_0x195b04/0x2,_0x5b0ea0['size']['x'],_0x5b0ea0['size']['y']),_0x5b0ea0['pos']['y']=_0x4960f7['pos']['y'],_0x5b0ea0=ig['game']['collisionMap']['trace'](_0x19bb59['pos']['x'],_0x19bb59['pos']['y'],0x0,_0x195b04/0x2,_0x19bb59['size']['x'],_0x19bb59['size']['y']),_0x19bb59['pos']['y']=_0x5b0ea0['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'pxWidth':0x1,'pxHeight':0x1,'data':[[]],'name':null,'init':function(_0x198e0a,_0x211313){
this['tilesize']=_0x198e0a,this['data']=_0x211313,this['height']=_0x211313['length'],this['width']=_0x211313[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x4b4b9c,_0x8d8383){
var _0x2751dd=Math['floor'](_0x4b4b9c/this['tilesize']),_0x10778e=Math['floor'](_0x8d8383/this['tilesize']);
return 0x0<=_0x2751dd&&_0x2751dd<this['width']&&0x0<=_0x10778e&&_0x10778e<this['height']?this['data'][_0x10778e][_0x2751dd]:0x0;

},'setTile':function(_0x155d77,_0x4c3937,_0x1db041){
_0x155d77=Math['floor'](_0x155d77/this['tilesize']),_0x4c3937=Math['floor'](_0x4c3937/this['tilesize']),0x0<=_0x155d77&&_0x155d77<this['width']&&0x0<=_0x4c3937&&_0x4c3937<this['height']&&(this['data'][_0x4c3937][_0x155d77]=_0x1db041);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x18a0c8,_0x4da30e,_0x509c46){
this['parent'](_0x18a0c8,_0x4da30e),this['tiledef']=_0x509c46||ig['CollisionMap']['defaultTileDef'];
for(var _0x3e7ccd in this['tiledef'])_0x3e7ccd|0x0>this['lastSlope']&&(this['lastSlope']=_0x3e7ccd|0x0);

},'trace':function(_0x225b63,_0x4e3f0c,_0x33f42c,_0x9c3f08,_0x10fc30,_0x2f8164){
var _0x285651={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x225b63,'y':_0x4e3f0c
},'tile':{
'x':0x0,'y':0x0
}
},_0x485a4b=Math['ceil']((Math['max'](Math['abs'](_0x33f42c),Math['abs'](_0x9c3f08))+0.1)/this['tilesize']);
if(0x1<_0x485a4b){
for(var _0x59a6f7=_0x33f42c/_0x485a4b,_0x1d4bdd=_0x9c3f08/_0x485a4b,_0x1e4ca3=0x0;
_0x1e4ca3<_0x485a4b&&(_0x59a6f7||_0x1d4bdd)&&!(this['_traceStep'](_0x285651,_0x225b63,_0x4e3f0c,_0x59a6f7,_0x1d4bdd,_0x10fc30,_0x2f8164,_0x33f42c,_0x9c3f08,_0x1e4ca3),_0x225b63=_0x285651['pos']['x'],_0x4e3f0c=_0x285651['pos']['y'],_0x285651['collision']['x']&&(_0x33f42c=_0x59a6f7=0x0),_0x285651['collision']['y']&&(_0x9c3f08=_0x1d4bdd=0x0),_0x285651['collision']['slope']);
_0x1e4ca3++);

}else this['_traceStep'](_0x285651,_0x225b63,_0x4e3f0c,_0x33f42c,_0x9c3f08,_0x10fc30,_0x2f8164,_0x33f42c,_0x9c3f08,0x0);
return _0x285651;

},'_traceStep':function(_0x5e5cac,_0xc80979,_0x331f91,_0x29c5f0,_0x3108ac,_0x2164ae,_0x285eb6,_0x374eb0,_0x3d6d23,_0x488124){
_0x5e5cac['pos']['x']+=_0x29c5f0,_0x5e5cac['pos']['y']+=_0x3108ac;
var _0x28a0fd=0x0;
if(_0x29c5f0){
var _0x58070c=0x0<_0x29c5f0?_0x2164ae:0x0,_0x4e521b=0x0>_0x29c5f0?this['tilesize']:0x0,_0x28a0fd=Math['max'](Math['floor'](_0x331f91/this['tilesize']),0x0),_0x301783=Math['min'](Math['ceil']((_0x331f91+_0x285eb6)/this['tilesize']),this['height']);
_0x29c5f0=Math['floor']((_0x5e5cac['pos']['x']+_0x58070c)/this['tilesize']);
var _0x3947b8=Math['floor']((_0xc80979+_0x58070c)/this['tilesize']);
if(0x0<_0x488124||_0x29c5f0==_0x3947b8||0x0>_0x3947b8||_0x3947b8>=this['width'])_0x3947b8=-0x1;
if(0x0<=_0x29c5f0&&_0x29c5f0<this['width']){
for(var _0x12b0ba=_0x28a0fd;
_0x12b0ba<_0x301783&&!(-0x1!=_0x3947b8&&(_0x28a0fd=this['data'][_0x12b0ba][_0x3947b8],0x1<_0x28a0fd&&_0x28a0fd<=this['lastSlope']&&this['_checkTileDef'](_0x5e5cac,_0x28a0fd,_0xc80979,_0x331f91,_0x374eb0,_0x3d6d23,_0x2164ae,_0x285eb6,_0x3947b8,_0x12b0ba)));
_0x12b0ba++)if(_0x28a0fd=this['data'][_0x12b0ba][_0x29c5f0],0x1==_0x28a0fd||_0x28a0fd>this['lastSlope']||0x1<_0x28a0fd&&this['_checkTileDef'](_0x5e5cac,_0x28a0fd,_0xc80979,_0x331f91,_0x374eb0,_0x3d6d23,_0x2164ae,_0x285eb6,_0x29c5f0,_0x12b0ba)){
if(0x1<_0x28a0fd&&_0x28a0fd<=this['lastSlope']&&_0x5e5cac['collision']['slope'])break;
_0x5e5cac['collision']['x']=!0x0,_0x5e5cac['tile']['x']=_0x28a0fd,_0xc80979=_0x5e5cac['pos']['x']=_0x29c5f0*this['tilesize']-_0x58070c+_0x4e521b,_0x374eb0=0x0;
break;

}
}
}if(_0x3108ac){
_0x58070c=0x0<_0x3108ac?_0x285eb6:0x0,_0x3108ac=0x0>_0x3108ac?this['tilesize']:0x0,_0x28a0fd=Math['max'](Math['floor'](_0x5e5cac['pos']['x']/this['tilesize']),0x0),_0x4e521b=Math['min'](Math['ceil']((_0x5e5cac['pos']['x']+_0x2164ae)/this['tilesize']),this['width']),_0x12b0ba=Math['floor']((_0x5e5cac['pos']['y']+_0x58070c)/this['tilesize']),_0x301783=Math['floor']((_0x331f91+_0x58070c)/this['tilesize']);
if(0x0<_0x488124||_0x12b0ba==_0x301783||0x0>_0x301783||_0x301783>=this['height'])_0x301783=-0x1;
if(0x0<=_0x12b0ba&&_0x12b0ba<this['height']){
for(_0x29c5f0=_0x28a0fd;
_0x29c5f0<_0x4e521b&&!(-0x1!=_0x301783&&(_0x28a0fd=this['data'][_0x301783][_0x29c5f0],0x1<_0x28a0fd&&_0x28a0fd<=this['lastSlope']&&this['_checkTileDef'](_0x5e5cac,_0x28a0fd,_0xc80979,_0x331f91,_0x374eb0,_0x3d6d23,_0x2164ae,_0x285eb6,_0x29c5f0,_0x301783)));
_0x29c5f0++)if(_0x28a0fd=this['data'][_0x12b0ba][_0x29c5f0],0x1==_0x28a0fd||_0x28a0fd>this['lastSlope']||0x1<_0x28a0fd&&this['_checkTileDef'](_0x5e5cac,_0x28a0fd,_0xc80979,_0x331f91,_0x374eb0,_0x3d6d23,_0x2164ae,_0x285eb6,_0x29c5f0,_0x12b0ba)){
if(0x1<_0x28a0fd&&_0x28a0fd<=this['lastSlope']&&_0x5e5cac['collision']['slope'])break;
_0x5e5cac['collision']['y']=!0x0,_0x5e5cac['tile']['y']=_0x28a0fd,_0x5e5cac['pos']['y']=_0x12b0ba*this['tilesize']-_0x58070c+_0x3108ac;
break;

}
}
}
},'_checkTileDef':function(_0x170027,_0x87362c,_0x579f9d,_0x17f0fa,_0x370810,_0x1d43d0,_0x5abfa0,_0xe9064b,_0x2a9221,_0xe7f09e){
var _0x23fee2=this['tiledef'][_0x87362c];
if(!_0x23fee2)return!0x1;
_0x87362c=(_0x23fee2[0x2]-_0x23fee2[0x0])*this['tilesize'];
var _0x2d283d=(_0x23fee2[0x3]-_0x23fee2[0x1])*this['tilesize'],_0xc8bf94=_0x23fee2[0x4];
_0x5abfa0=_0x579f9d+_0x370810+(0x0>_0x2d283d?_0x5abfa0:0x0)-(_0x2a9221+_0x23fee2[0x0])*this['tilesize'],_0xe9064b=_0x17f0fa+_0x1d43d0+(0x0<_0x87362c?_0xe9064b:0x0)-(_0xe7f09e+_0x23fee2[0x1])*this['tilesize'];
if(0x0<_0x87362c*_0xe9064b-_0x2d283d*_0x5abfa0){
if(0x0>_0x370810*-_0x2d283d+_0x1d43d0*_0x87362c)return _0xc8bf94;
_0x2a9221=Math['sqrt'](_0x87362c*_0x87362c+_0x2d283d*_0x2d283d),_0xe7f09e=_0x2d283d/_0x2a9221,_0x2a9221=-_0x87362c/_0x2a9221;
var _0x4dc625=_0x5abfa0*_0xe7f09e+_0xe9064b*_0x2a9221,_0x23fee2=_0xe7f09e*_0x4dc625,_0x4dc625=_0x2a9221*_0x4dc625;
if(_0x23fee2*_0x23fee2+_0x4dc625*_0x4dc625>=_0x370810*_0x370810+_0x1d43d0*_0x1d43d0)return _0xc8bf94||0.5>_0x87362c*(_0xe9064b-_0x1d43d0)-_0x2d283d*(_0x5abfa0-_0x370810);
return _0x170027['pos']['x']=_0x579f9d+_0x370810-_0x23fee2,_0x170027['pos']['y']=_0x17f0fa+_0x1d43d0-_0x4dc625,_0x170027['collision']['slope']={
'x':_0x87362c,'y':_0x2d283d,'nx':_0xe7f09e,'ny':_0x2a9221
},!0x0;

}return!0x1;

}
});
var _0xb5c4f7=0x1/0x3,_0xbdf436=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0xbdf436,!0x0],0x6:[0x0,_0xbdf436,0x1,_0xb5c4f7,!0x0],0x7:[0x0,_0xb5c4f7,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0xbdf436,0x1,0x1,0x0,!0x0],0x2b:[_0xb5c4f7,0x1,_0xbdf436,0x0,!0x0],0x36:[0x0,0x1,_0xb5c4f7,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0xb5c4f7,!0x0],0x1c:[0x0,_0xb5c4f7,0x1,_0xbdf436,!0x0],0x1d:[0x0,_0xbdf436,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0xb5c4f7,0x1,!0x0],0x2c:[_0xb5c4f7,0x0,_0xbdf436,0x1,!0x0],0x37:[_0xbdf436,0x0,0x1,0x1,!0x0],0x10:[0x1,_0xb5c4f7,0x0,0x0,!0x0],0x11:[0x1,_0xbdf436,0x0,_0xb5c4f7,!0x0],0x12:[0x1,0x1,0x0,_0xbdf436,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0xb5c4f7,0x1,0x0,0x0,!0x0],0x29:[_0xbdf436,0x1,_0xb5c4f7,0x0,!0x0],0x34:[0x1,0x1,_0xbdf436,0x0,!0x0],0x26:[0x1,_0xbdf436,0x0,0x1,!0x0],0x27:[0x1,_0xb5c4f7,0x0,_0xbdf436,!0x0],0x28:[0x1,0x0,0x0,_0xb5c4f7,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0xbdf436,0x1,!0x0],0x2a:[_0xbdf436,0x0,_0xb5c4f7,0x1,!0x0],0x35:[_0xb5c4f7,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x4a4b90,_0x9e8b0,_0x7b33b8,_0x37a5e1){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x4a4b90+_0x7b33b8,'y':_0x9e8b0+_0x37a5e1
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

},'init':function(_0x3815d8,_0x28a435,_0x47f396){
this['parent'](_0x3815d8,_0x28a435),this['setTileset'](_0x47f396);

},'setTileset':function(_0x416aea){
this['tilesetName']=_0x416aea instanceof ig['Image']?_0x416aea['path']:_0x416aea,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x1224b6,_0x42f1cd){
this['scroll']['x']=_0x1224b6/this['distance'],this['scroll']['y']=_0x42f1cd/this['distance'];

},'preRenderMapToChunks':function(){
var _0x29f2c9=this['width']*this['tilesize']*ig['system']['scale'],_0x4ec49d=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x29f2c9,_0x4ec49d),this['chunkSize']);
var _0x2c0f66=Math['ceil'](_0x29f2c9/this['chunkSize']),_0x40a202=Math['ceil'](_0x4ec49d/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x3baaae=0x0;
_0x3baaae<_0x40a202;
_0x3baaae++){
this['preRenderedChunks'][_0x3baaae]=[];
for(var _0x133632=0x0;
_0x133632<_0x2c0f66;
_0x133632++)this['preRenderedChunks'][_0x3baaae][_0x133632]=this['preRenderChunk'](_0x133632,_0x3baaae,_0x133632==_0x2c0f66-0x1?_0x29f2c9-_0x133632*this['chunkSize']:this['chunkSize'],_0x3baaae==_0x40a202-0x1?_0x4ec49d-_0x3baaae*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x18f5eb,_0x2e8b8c,_0x19f737,_0x19c439){
var _0x3d47f2=_0x19f737/this['tilesize']/ ig['system']['scale']+0x1,_0x592273=_0x19c439/this['tilesize']/ ig['system']['scale']+0x1,_0x291686=_0x18f5eb*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x1be250=_0x2e8b8c*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x18f5eb=Math['floor'](_0x18f5eb*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x2648dc=Math['floor'](_0x2e8b8c*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x2e8b8c=ig['$new']('canvas'),_0x2e8b8c['width']=_0x19f737,_0x2e8b8c['height']=_0x19c439,_0x2e8b8c['retinaResolutionEnabled']=!0x1,_0x19c439=_0x2e8b8c['getContext']('2d'),ig['System']['scaleMode'](_0x2e8b8c,_0x19c439),_0x19f737=ig['system']['context'],ig['system']['context']=_0x19c439;
for(_0x19c439=0x0;
_0x19c439<_0x3d47f2;
_0x19c439++)for(var _0x39b046=0x0;
_0x39b046<_0x592273;
_0x39b046++)if(_0x19c439+_0x18f5eb<this['width']&&_0x39b046+_0x2648dc<this['height']){
var _0x37978c=this['data'][_0x39b046+_0x2648dc][_0x19c439+_0x18f5eb];
_0x37978c&&this['tiles']['drawTile'](_0x19c439*this['tilesize']-_0x291686,_0x39b046*this['tilesize']-_0x1be250,_0x37978c-0x1,this['tilesize']);

}return ig['system']['context']=_0x19f737,_0x3d47f2=new Image(),_0x3d47f2['src']=_0x2e8b8c['toDataURL'](),_0x3d47f2['width']=_0x2e8b8c['width'],_0x3d47f2['height']=_0x2e8b8c['height'],_0x3d47f2;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x4270df=ig['system']['getDrawPos'](this['scroll']['x']),_0x10aa47=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x50704c=this['width']*this['tilesize']*ig['system']['scale'],_0x4270df=(_0x4270df%_0x50704c+_0x50704c)%_0x50704c,_0x50704c=this['height']*this['tilesize']*ig['system']['scale'],_0x10aa47=(_0x10aa47%_0x50704c+_0x50704c)%_0x50704c;
var _0x50704c=Math['max'](Math['floor'](_0x4270df/this['chunkSize']),0x0),_0x1305bb=Math['max'](Math['floor'](_0x10aa47/this['chunkSize']),0x0),_0x58d479=Math['ceil']((_0x4270df+ig['system']['realWidth'])/this['chunkSize']),_0x2e9c58=Math['ceil']((_0x10aa47+ig['system']['realHeight'])/this['chunkSize']),_0x20e1f9=this['preRenderedChunks'][0x0]['length'],_0x5d9ec8=this['preRenderedChunks']['length'];
this['repeat']||(_0x58d479=Math['min'](_0x58d479,_0x20e1f9),_0x2e9c58=Math['min'](_0x2e9c58,_0x5d9ec8));
for(var _0x5be361=0x0,_0x30f1a6=_0x1305bb;
_0x30f1a6<_0x2e9c58;
_0x30f1a6++){
for(var _0x2bc93a=0x0,_0xefee45=_0x50704c;
_0xefee45<_0x58d479;
_0xefee45++){
var _0x534ba0=this['preRenderedChunks'][_0x30f1a6%_0x5d9ec8][_0xefee45%_0x20e1f9],_0x54694d=-_0x4270df+_0xefee45*this['chunkSize']-_0x2bc93a,_0x1c57e1=-_0x10aa47+_0x30f1a6*this['chunkSize']-_0x5be361;
ig['system']['context']['drawImage'](_0x534ba0,_0x54694d,_0x1c57e1),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x54694d,_0x1c57e1,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x534ba0['width']<this['chunkSize']&&_0x54694d+_0x534ba0['width']<ig['system']['realWidth']&&(_0x2bc93a+=this['chunkSize']-_0x534ba0['width'],_0x30f1a6==_0x1305bb&&_0x58d479++);

}this['repeat']&&_0x534ba0['height']<this['chunkSize']&&_0x1c57e1+_0x534ba0['height']<ig['system']['realHeight']&&(_0x5be361+=this['chunkSize']-_0x534ba0['height'],_0x2e9c58++);

}
},'drawTiled':function(){
for(var _0x5b95bd=0x0,_0xa5d432=null,_0x39368a=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x2413a8=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x2c1e9b=this['scroll']['x']%this['tilesize'],_0x22ea34=this['scroll']['y']%this['tilesize'],_0x2fc7d5=-_0x2c1e9b-this['tilesize'],_0x2c1e9b=ig['system']['width']+this['tilesize']-_0x2c1e9b,_0x1a510f=ig['system']['height']+this['tilesize']-_0x22ea34,_0x5f2a82=-0x1,_0x22ea34=-_0x22ea34-this['tilesize'];
_0x22ea34<_0x1a510f;
_0x5f2a82++,_0x22ea34+=this['tilesize']){
var _0x5a1cf3=_0x5f2a82+_0x2413a8;
if(_0x5a1cf3>=this['height']||0x0>_0x5a1cf3){
if(!this['repeat'])continue;
_0x5a1cf3=(_0x5a1cf3%this['height']+this['height'])%this['height'];

}for(var _0x3d0e97=-0x1,_0x509fb2=_0x2fc7d5;
_0x509fb2<_0x2c1e9b;
_0x3d0e97++,_0x509fb2+=this['tilesize']){
_0x5b95bd=_0x3d0e97+_0x39368a;
if(_0x5b95bd>=this['width']||0x0>_0x5b95bd){
if(!this['repeat'])continue;
_0x5b95bd=(_0x5b95bd%this['width']+this['width'])%this['width'];

}if(_0x5b95bd=this['data'][_0x5a1cf3][_0x5b95bd])(_0xa5d432=this['anims'][_0x5b95bd-0x1])?_0xa5d432['draw'](_0x509fb2,_0x22ea34):this['tiles']['drawTile'](_0x509fb2,_0x22ea34,_0x5b95bd-0x1,this['tilesize']);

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

},'loadLevel':function(_0x5a49fa){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x11cf65=0x0;
_0x11cf65<_0x5a49fa['entities']['length'];
_0x11cf65++){
var _0x25f546=_0x5a49fa['entities'][_0x11cf65];
this['spawnEntity'](_0x25f546['type'],_0x25f546['x'],_0x25f546['y'],_0x25f546['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x11cf65=0x0;
_0x11cf65<_0x5a49fa['layer']['length'];
_0x11cf65++)if(_0x25f546=_0x5a49fa['layer'][_0x11cf65],'collision'==_0x25f546['name'])this['collisionMap']=new ig['CollisionMap'](_0x25f546['tilesize'],_0x25f546['data']);
else{
var _0x55bd66=new ig['BackgroundMap'](_0x25f546['tilesize'],_0x25f546['data'],_0x25f546['tilesetName']);
_0x55bd66['anims']=this['backgroundAnims'][_0x25f546['tilesetName']]||{

},_0x55bd66['repeat']=_0x25f546['repeat'],_0x55bd66['distance']=_0x25f546['distance'],_0x55bd66['foreground']=!!_0x25f546['foreground'],_0x55bd66['preRender']=!!_0x25f546['preRender'],_0x55bd66['name']=_0x25f546['name'],this['backgroundMaps']['push'](_0x55bd66);

}for(_0x11cf65=0x0;
_0x11cf65<this['entities']['length'];
_0x11cf65++)this['entities'][_0x11cf65]['ready']();

},'loadLevelDeferred':function(_0x1f8512){
this['_levelToLoad']=_0x1f8512;

},'getMapByName':function(_0x353dba){
if('collision'==_0x353dba)return this['collisionMap'];
for(var _0x1bf345=0x0;
_0x1bf345<this['backgroundMaps']['length'];
_0x1bf345++)if(this['backgroundMaps'][_0x1bf345]['name']==_0x353dba)return this['backgroundMaps'][_0x1bf345];
return null;

},'getEntityByName':function(_0x22c7a9){
return this['namedEntities'][_0x22c7a9];

},'getEntitiesByType':function(_0x3963e3){
_0x3963e3='string'===typeof _0x3963e3?ig['global'][_0x3963e3]:_0x3963e3;
for(var _0x3153d3=[],_0x304fa8=0x0;
_0x304fa8<this['entities']['length'];
_0x304fa8++){
var _0x1da708=this['entities'][_0x304fa8];
_0x1da708 instanceof _0x3963e3&&!_0x1da708['_killed']&&_0x3153d3['push'](_0x1da708);

}return _0x3153d3;

},'spawnEntity':function(_0x3d7b78,_0x96c7da,_0x158dc3,_0x2f50e1){
var _0x304274='string'===typeof _0x3d7b78?ig['global'][_0x3d7b78]:_0x3d7b78;
if(!_0x304274)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x3d7b78;
return _0x3d7b78=new _0x304274(_0x96c7da,_0x158dc3,_0x2f50e1||{

}),this['entities']['push'](_0x3d7b78),_0x3d7b78['name']&&(this['namedEntities'][_0x3d7b78['name']]=_0x3d7b78),_0x3d7b78;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x5a66e7){
_0x5a66e7['name']&&delete this['namedEntities'][_0x5a66e7['name']],_0x5a66e7['_killed']=!0x0,_0x5a66e7['type']=ig['Entity']['TYPE']['NONE'],_0x5a66e7['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x5a66e7['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x5a66e7);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x2ecc84=0x0;
_0x2ecc84<this['_deferredKill']['length'];
_0x2ecc84++)this['_deferredKill'][_0x2ecc84]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x2ecc84]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x400825 in this['backgroundAnims']){
var _0x2ecc84=this['backgroundAnims'][_0x400825],_0x615273;
for(_0x615273 in _0x2ecc84)_0x2ecc84[_0x615273]['update']();

}
},'updateEntities':function(){
for(var _0x170348=0x0;
_0x170348<this['entities']['length'];
_0x170348++){
var _0x18cc85=this['entities'][_0x170348];
_0x18cc85['_killed']||_0x18cc85['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x34e8cc;
for(_0x34e8cc=0x0;
_0x34e8cc<this['backgroundMaps']['length'];
_0x34e8cc++){
var _0x48dbbc=this['backgroundMaps'][_0x34e8cc];
if(_0x48dbbc['foreground'])break;
_0x48dbbc['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x48dbbc['draw']();

}this['drawEntities']();
for(_0x34e8cc;
_0x34e8cc<this['backgroundMaps']['length'];
_0x34e8cc++)_0x48dbbc=this['backgroundMaps'][_0x34e8cc],_0x48dbbc['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x48dbbc['draw']();

},'drawEntities':function(){
for(var _0x5d3f01=0x0;
_0x5d3f01<this['entities']['length'];
_0x5d3f01++)this['entities'][_0x5d3f01]['draw']();

},'checkEntities':function(){
for(var _0x364463={

},_0x352135=0x0;
_0x352135<this['entities']['length'];
_0x352135++){
var _0x54c832=this['entities'][_0x352135];
if(!(_0x54c832['type']==ig['Entity']['TYPE']['NONE']&&_0x54c832['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x54c832['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x302cf2={

},_0x39d256=Math['floor'](_0x54c832['pos']['y']/this['cellSize']),_0x209268=Math['floor']((_0x54c832['pos']['x']+_0x54c832['size']['x'])/this['cellSize'])+0x1,_0x3f7947=Math['floor']((_0x54c832['pos']['y']+_0x54c832['size']['y'])/this['cellSize'])+0x1,_0x129271=Math['floor'](_0x54c832['pos']['x']/this['cellSize']);
_0x129271<_0x209268;
_0x129271++)for(var _0x5f3829=_0x39d256;
_0x5f3829<_0x3f7947;
_0x5f3829++)if(_0x364463[_0x129271]){
if(_0x364463[_0x129271][_0x5f3829]){
for(var _0x316aee=_0x364463[_0x129271][_0x5f3829],_0x58ba97=0x0;
_0x58ba97<_0x316aee['length'];
_0x58ba97++)_0x54c832['touches'](_0x316aee[_0x58ba97])&&!_0x302cf2[_0x316aee[_0x58ba97]['id']]&&(_0x302cf2[_0x316aee[_0x58ba97]['id']]=!0x0,ig['Entity']['checkPair'](_0x54c832,_0x316aee[_0x58ba97]));
_0x316aee['push'](_0x54c832);

}else _0x364463[_0x129271][_0x5f3829]=[_0x54c832];

}else _0x364463[_0x129271]={

},_0x364463[_0x129271][_0x5f3829]=[_0x54c832];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x5eb964,_0x11ea6e){
return _0x5eb964['zIndex']-_0x11ea6e['zIndex'];

},'POS_X':function(_0x52f5ff,_0x4acc13){
return _0x52f5ff['pos']['x']+_0x52f5ff['size']['x']-(_0x4acc13['pos']['x']+_0x4acc13['size']['x']);

},'POS_Y':function(_0x1dbcb6,_0x5e0b65){
return _0x1dbcb6['pos']['y']+_0x1dbcb6['size']['y']-(_0x5e0b65['pos']['y']+_0x5e0b65['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.system','impact.impact')['defines'](function(){
ig['System']['inject']({
'fps':0x3c
}),ig['system']&&(ig['system']['fps']=0x3c),ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x5256be=0x1,_0x360a16={

};
window['ig']['setAnimation']=function(_0x33f947,_0x37f069){
var _0x2cce3d=_0x5256be++;
_0x360a16[_0x2cce3d]=!0x0;
var _0x2e3e0b=0x3e8/0x3c,_0x410640=0x3c,_0x1d4438=0x0,_0xb67e1a=0x0,_0x39d66d=0x0,_0x131988=0x0,_0x1b5a63=function(){
_0x360a16[_0x2cce3d]&&(timestamp=Date['now'](),_0xb67e1a=_0x1d4438,_0x1d4438=timestamp,_0x131988=_0x1d4438-_0xb67e1a,_0x410640=0.8*_0x410640+0.2*(0x3e8/_0x131988),0x3c<_0x410640&&0x3f<=_0x410640?(_0x39d66d=Math['min'](Math['max'](0x2*_0x2e3e0b+_0xb67e1a-timestamp,0x0),_0x2e3e0b),setTimeout(function(){
window['requestAnimationFrame'](_0x1b5a63,_0x37f069);

},_0x39d66d),_0x33f947(timestamp)):(window['requestAnimationFrame'](_0x1b5a63,_0x37f069),_0x33f947()));

};
return window['requestAnimationFrame'](_0x1b5a63,_0x37f069),_0x2cce3d;

},window['ig']['clearAnimation']=function(_0x49ab73){
delete _0x360a16[_0x49ab73];

};

}else window['ig']['setAnimation']=function(_0x3b171f){
return window['setInterval'](_0x3b171f,0x3e8/0x3c);

},window['ig']['clearAnimation']=function(_0x202961){
window['clearInterval'](_0x202961);

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x11c35d=Date['now'](),_0x30cf18=(_0x11c35d-ig['Timer']['_last'])/0x3e8;
0x0>_0x30cf18&&(_0x30cf18=0x0),ig['Timer']['time']+=Math['min'](_0x30cf18,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x11c35d;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['requires']('impact.impact')['defines'](function(){
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x241501,_0x5df9e5){
_0x5df9e5['imageSmoothingEnabled']=_0x5df9e5['msImageSmoothingEnabled']=_0x5df9e5['mozImageSmoothingEnabled']=_0x5df9e5['oImageSmoothingEnabled']=!0x1,_0x241501['style']['imageRendering']='-moz-crisp-edges',_0x241501['style']['imageRendering']='-o-crisp-edges',_0x241501['style']['imageRendering']='-webkit-optimize-contrast',_0x241501['style']['imageRendering']='crisp-edges',_0x241501['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x2c1464,_0x4b2815){
_0x4b2815['imageSmoothingEnabled']=_0x4b2815['msImageSmoothingEnabled']=_0x4b2815['oImageSmoothingEnabled']=!0x0,_0x2c1464['style']['imageRendering']='',_0x2c1464['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x1b2039=!0x1;
try{
_0x1b2039=window['self']!==window['top'],!0x1===_0x1b2039&&(_0x1b2039=0x0<window['frames']['length']);

}catch(_0x2b52de){
_0x1b2039=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x1763fb){
var _0x3aaf8a=_0x1763fb['target']['tagName'];
if(!('INPUT'==_0x3aaf8a||'TEXTAREA'==_0x3aaf8a)){
if(_0x3aaf8a='keydown'==_0x1763fb['type']?_0x1763fb['keyCode']:0x2==_0x1763fb['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x1b2039&&0x0>_0x3aaf8a&&window['focus'](),('touchstart'==_0x1763fb['type']||'mousedown'==_0x1763fb['type'])&&this['mousemove'](_0x1763fb),_0x3aaf8a=this['bindings'][_0x3aaf8a])this['actions'][_0x3aaf8a]=!0x0,this['locks'][_0x3aaf8a]||(this['presses'][_0x3aaf8a]=!0x0,this['locks'][_0x3aaf8a]=!0x0),_0x1763fb['stopPropagation'](),_0x1763fb['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1);

},'mousemove':function(_0x2c707f){
this['parent'](_0x2c707f);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x30f11b){

}
},'mouseleave':function(){
this['clearState']('click');

},'keyup':function(_0x15cb16){
this['parent'](_0x15cb16);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1b3281){

}
},'clearState':function(_0x29a1bb){
this['actions'][_0x29a1bb]=!0x1;

},'clearAllState':function(){
for(var _0xcbbfda in this['actions'])this['clearState'](_0xcbbfda);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x5b3b40,_0x383cfb){
this['x']=_0x5b3b40||0x0,this['y']=_0x383cfb||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x56302b){
return typeof _0x56302b===this['valType']&&(this['y']=_0x56302b),this['y'];

},'col':function(_0x1d523a){
return typeof _0x1d523a===this['valType']&&(this['x']=_0x1d523a),this['x'];

},'add':function(_0x2cc919){
return _0x2cc919 instanceof Vector2?(this['x']+=_0x2cc919['x'],this['y']+=_0x2cc919['y']):(this['x']+=_0x2cc919,this['y']+=_0x2cc919),this;

},'sub':function(_0x2892cb){
return _0x2892cb instanceof Vector2?(this['x']-=_0x2892cb['x'],this['y']-=_0x2892cb['y']):(this['x']-=_0x2892cb,this['y']-=_0x2892cb),this;

},'mul':function(_0x45e967){
return _0x45e967 instanceof Vector2?(this['x']*=_0x45e967['x'],this['y']*=_0x45e967['y']):(this['x']*=_0x45e967,this['y']*=_0x45e967),this;

},'div':function(_0x625148){
return _0x625148 instanceof Vector2?(0x0!=_0x625148['x']&&(this['x']/=_0x625148['x']),0x0!=_0x625148['y']&&(this['y']/=_0x625148['y'])):0x0!=_0x625148&&(this['x']/=_0x625148,this['y']/=_0x625148),this;

},'equals':function(_0x19359f){
return this['x']==_0x19359f['x']&&this['y']==_0x19359f['y'];

},'dot':function(_0x389147){
return this['x']*_0x389147['x']+this['y']*_0x389147['y'];

},'cross':function(_0x47339f){
return this['x']*_0x47339f['y']-this['y']*_0x47339f['x'];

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

},'angleTo':function(_0x4736cb){
return Math['acos'](this['dot'](_0x4736cb)/(this['length']()*_0x4736cb['length']()));

},'toArray':function(_0x349843){
return[this['x'],this['y']]['slice'](0x0,_0x349843||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0xf2c1c9,_0x523eef){
return this['x']=_0xf2c1c9,this['y']=_0x523eef,this;

},'unit':function(){
var _0x16633a=this['length']();
if(0x0<_0x16633a)return new Vector2(this['x']/_0x16633a,this['y']/_0x16633a);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x2d1644=this['x'];
return this['x']=-this['y'],this['y']=_0x2d1644,this;

},'turnLeft':function(){
var _0x5b2182=this['x'];
return this['x']=this['y'],this['y']=-_0x5b2182,this;

},'rotate':function(_0x167e89){
var _0x497ee9=this['clone']();
return this['x']=_0x497ee9['x']*Math['cos'](_0x167e89)-_0x497ee9['y']*Math['sin'](_0x167e89),this['y']=_0x497ee9['x']*Math['sin'](_0x167e89)+_0x497ee9['y']*Math['cos'](_0x167e89),this;

}
},Vector2['negative']=function(_0x26533f){
return new Vector2(-_0x26533f['x'],-_0x26533f['y']);

},Vector2['add']=function(_0x3c0649,_0x38b4e5){
return _0x38b4e5 instanceof Vector2?new Vector2(_0x3c0649['x']+_0x38b4e5['x'],_0x3c0649['y']+_0x38b4e5['y']):new Vector2(_0x3c0649['x']+v,_0x3c0649['y']+v);

},Vector2['subtract']=function(_0x58b27b,_0x57eea4){
return _0x57eea4 instanceof Vector2?new Vector2(_0x58b27b['x']-_0x57eea4['x'],_0x58b27b['y']-_0x57eea4['y']):new Vector2(_0x58b27b['x']-v,_0x58b27b['y']-v);

},Vector2['multiply']=function(_0x1707a6,_0x56d0fb){
return _0x56d0fb instanceof Vector2?new Vector2(_0x1707a6['x']*_0x56d0fb['x'],_0x1707a6['y']*_0x56d0fb['y']):new Vector2(_0x1707a6['x']*v,_0x1707a6['y']*v);

},Vector2['divide']=function(_0x58b81f,_0x9b735){
return _0x9b735 instanceof Vector2?new Vector2(_0x58b81f['x']/_0x9b735['x'],_0x58b81f['y']/_0x9b735['y']):new Vector2(_0x58b81f['x']/v,_0x58b81f['y']/v);

},Vector2['equals']=function(_0x1359bc,_0x1dc983){
return _0x1359bc['x']==_0x1dc983['x']&&_0x1359bc['y']==_0x1dc983['y'];

},Vector2['dot']=function(_0x111ded,_0x3cdb60){
return _0x111ded['x']*_0x3cdb60['x']+_0x111ded['y']*_0x3cdb60['y'];

},Vector2['cross']=function(_0x51174e,_0x3c0cc0){
return _0x51174e['x']*_0x3c0cc0['y']-_0x51174e['y']*_0x3c0cc0['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x5238d9,_0x3bd6e1,_0x10bf5d,_0xfbf6){
this['r']=_0x5238d9||0x0,this['g']=_0x3bd6e1||0x0,this['b']=_0x10bf5d||0x0,this['a']=_0xfbf6||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x528ce3=this['r']['toString'](0x10),_0x2d4f6e=this['g']['toString'](0x10),_0x4842fb=this['b']['toString'](0x10);
0x2>_0x528ce3['length'];
)_0x528ce3='0'+_0x528ce3;
for(;
0x2>_0x2d4f6e['length'];
)_0x2d4f6e='0'+_0x2d4f6e;
for(;
0x2>_0x4842fb['length'];
)_0x4842fb='0'+_0x4842fb;
return'#'+_0x528ce3+_0x2d4f6e+_0x4842fb;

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
'name':'louisgeorge','source':'media/fonts/louisgeorge'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x4add7a=document['createElement']('style');
_0x4add7a['type']='text/css';
for(var _0x58dd33='',_0x4900d5=0x0;
_0x4900d5<this['fonts']['length'];
_0x4900d5++)var _0x497654=this['fonts'][_0x4900d5],_0x58dd33=_0x58dd33+('@font-face\x20{
font-family:\x20\x27'+_0x497654['name']+'\x27;
src:\x20url(\x27'+_0x497654['source']+'.eot\x27);
src:\x20url(\x27'+_0x497654['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x497654['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x497654['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x497654['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x497654['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x4add7a['appendChild'](document['createTextNode'](_0x58dd33)),document['head']['appendChild'](_0x4add7a);

}
},'isValid':function(){
for(var _0x4d10b6=0x0;
_0x4d10b6<this['fonts']['length'];
_0x4d10b6++)if(!this['_isValidName'](this['fonts'][_0x4d10b6]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x2241cd){
return-0x1==_0x2241cd['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x10c846,_0x5ea636){
this['onload']=_0x10c846,this['onerror']=_0x5ea636;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x24db90=[],_0x44e526=0x0;
_0x44e526<this['fontInfo']['fonts']['length'];
_0x44e526++){
var _0x20a7c6=new FontFaceObserver(this['fontInfo']['fonts'][_0x44e526]['name']);
_0x24db90['push'](_0x20a7c6['load']());

}Promise['all'](_0x24db90)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x2a576d,_0x1e5e72,_0x4ac5c6,_0x2a2f6c){
if(this['JQUERYAVAILABLE'])_0x2a576d['on'](_0x1e5e72,_0x4ac5c6);
else _0x2a576d['addEventListener'](_0x1e5e72,_0x4ac5c6,_0x2a2f6c);

},'create':function(_0x597386){
return this['JQUERYAVAILABLE']?$('<'+_0x597386+'>'):ig['$new'](_0x597386);

},'getElementByClass':function(_0x50c45f){
return this['JQUERYAVAILABLE']?$('.'+_0x50c45f):document['getElementsByClassName'](_0x50c45f);

},'getElementById':function(_0x48b2be){
return this['JQUERYAVAILABLE']?0x0<$(_0x48b2be)['length']?$(_0x48b2be):null:ig['$'](_0x48b2be);

},'appendChild':function(_0x385698,_0x5ee0f3){
this['JQUERYAVAILABLE']?_0x385698['append'](_0x5ee0f3):_0x385698['appendChild'](_0x5ee0f3);

},'appendToBody':function(_0x3d3feb){
this['JQUERYAVAILABLE']?$('body')['append'](_0x3d3feb):document['body']['appendChild'](_0x3d3feb);

},'removeChild':function(_0x56a83b,_0x2a79bc){
this['JQUERYAVAILABLE']?_0x56a83b['remove'](_0x2a79bc):_0x56a83b['removeChild'](_0x2a79bc);

},'removeFromBody':function(_0x243250){
this['JQUERYAVAILABLE']?$(_0x243250)['remove']():document['body']['removeChild'](_0x243250);

},'text':function(_0x336f05,_0x25a5ce){
this['JQUERYAVAILABLE']?_0x336f05['text'](_0x25a5ce):_0x336f05['innerText']=_0x25a5ce;

},'val':function(_0xd37e40,_0x4652ca){
this['JQUERYAVAILABLE']?_0xd37e40['val'](_0x4652ca):_0xd37e40['value']=_0x4652ca;

},'getVal':function(_0x5f5950){
return this['JQUERYAVAILABLE']?_0x5f5950['val']():_0x5f5950['value'];

},'getAttr':function(_0x467481,_0x2079a9){
return this['JQUERYAVAILABLE']?_0x467481['attr'](_0x2079a9):_0x467481['getAttribute'](_0x2079a9);

},'getText':function(_0x459547){
return this['JQUERYAVAILABLE']?_0x459547['text']():_0x459547['innerText'];

},'html':function(_0x21a0e6,_0x436037){
this['JQUERYAVAILABLE']?_0x21a0e6['html'](_0x436037):_0x21a0e6['innerHTML']=_0x436037;

},'resize':function(_0x85fefc,_0x118e56,_0x395cf7){
if(this['JQUERYAVAILABLE'])_0x85fefc['width'](_0x118e56['toFixed'](0x2)),_0x85fefc['height'](_0x395cf7['toFixed'](0x2));
else{
var _0x2682f0=_0x85fefc['style']['visibility'];
_0x118e56='width:'+_0x118e56['toFixed'](0x2)+'px;
\x20height:'+_0x395cf7['toFixed'](0x2)+'px;
',this['attr'](_0x85fefc,'style',_0x118e56),_0x85fefc['style']['visibility']=_0x2682f0;

}
},'resizeOffsetLeft':function(_0x3ccd96,_0x2fba22,_0x3f5191,_0x35bb78){
if(this['JQUERYAVAILABLE'])_0x3ccd96['width'](_0x2fba22['toFixed'](0x2)),_0x3ccd96['height'](_0x3f5191['toFixed'](0x2)),_0x3ccd96['css']('left',_0x35bb78);
else{
var _0xde5992=_0x3ccd96['style']['visibility'];
_0x2fba22='width:'+_0x2fba22['toFixed'](0x2)+'px;
\x20height:'+_0x3f5191['toFixed'](0x2)+'px;
\x20left:\x20'+_0x35bb78['toFixed'](0x2)+'px;
',this['attr'](_0x3ccd96,'style',_0x2fba22),_0x3ccd96['style']['visibility']=_0xde5992;

}
},'resizeOffset':function(_0x4a0b0b,_0xe5a7c1,_0x445bf1,_0x1fdd75,_0x443d77){
if(this['JQUERYAVAILABLE'])_0x4a0b0b['width'](_0xe5a7c1['toFixed'](0x2)),_0x4a0b0b['height'](_0x445bf1['toFixed'](0x2)),_0x4a0b0b['css']('left',_0x1fdd75),_0x4a0b0b['css']('top',_0x443d77);
else{
var _0x385b2f=_0x4a0b0b['style']['visibility'];
_0xe5a7c1='width:'+_0xe5a7c1['toFixed'](0x2)+'px;
\x20height:'+_0x445bf1['toFixed'](0x2)+'px;
\x20left:\x20'+_0x1fdd75['toFixed'](0x2)+'px;
\x20top:\x20'+_0x443d77['toFixed'](0x2)+'px;
',this['attr'](_0x4a0b0b,'style',_0xe5a7c1),_0x4a0b0b['style']['visibility']=_0x385b2f;

}
},'css':function(_0x4d3b9b,_0x484445){
if(this['JQUERYAVAILABLE'])_0x4d3b9b['css'](_0x484445);
else{
var _0x250688='',_0x414017;
for(_0x414017 in _0x484445)_0x250688+=_0x414017+':'+_0x484445[_0x414017]+';
';
this['attr'](_0x4d3b9b,'style',_0x250688);

}
},'getOffsets':function(_0x22a79b){
return this['JQUERYAVAILABLE']?(_0x22a79b=_0x22a79b['offset'](),{
'left':_0x22a79b['left'],'top':_0x22a79b['top']
}):{
'left':_0x22a79b['offsetLeft'],'top':_0x22a79b['offsetTop']
};

},'attr':function(_0x2be99d,_0x1f37cd,_0x3a9e82){
if('undefined'===typeof _0x3a9e82)return this['JQUERYAVAILABLE']?_0x2be99d['attr'](_0x1f37cd):_0x2be99d['getAttribute'](_0x1f37cd);
this['JQUERYAVAILABLE']?_0x2be99d['attr'](_0x1f37cd,_0x3a9e82):_0x2be99d['setAttribute'](_0x1f37cd,_0x3a9e82);

},'show':function(_0xc37af4){
_0xc37af4&&'undefined'!==typeof _0xc37af4&&(this['JQUERYAVAILABLE']?(_0xc37af4['show'](),_0xc37af4['css']('visibility','visible')):_0xc37af4&&(_0xc37af4['style']?_0xc37af4['style']['visibility']='visible':_0xc37af4[0x0]&&(_0xc37af4[0x0]['style']['visibility']='visible')));

},'hide':function(_0x43dab8){
_0x43dab8&&'undefined'!==typeof _0x43dab8&&(this['JQUERYAVAILABLE']?(_0x43dab8['hide'](),_0x43dab8['css']('visibility','hidden')):_0x43dab8&&(_0x43dab8['style']?_0x43dab8['style']['visibility']='hidden':_0x43dab8[0x0]&&(_0x43dab8[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x454ae1){
for(var _0x4225f7=window['location']['search']['substring'](0x1)['split']('&'),_0x356e9d=0x0;
_0x356e9d<_0x4225f7['length'];
_0x356e9d++){
var _0xd139f0=_0x4225f7[_0x356e9d]['match'](/([^=]+?)=(.+)/);
if(_0xd139f0&&decodeURIComponent(_0xd139f0[0x1])==_0x454ae1)return decodeURIComponent(_0xd139f0[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x6cb1dc=this['getQueryVariable']('device');
if(_0x6cb1dc)switch(_0x6cb1dc){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x56ef71=this['getQueryVariable']('force-rotate');
if(_0x56ef71)switch(_0x56ef71){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
},'setZIndex':function(_0x2e4f4d,_0xb5c1e4){
this['JQUERYAVAILABLE']?_0x2e4f4d['css']('zIndex',_0xb5c1e4):_0x2e4f4d&&(_0x2e4f4d['style']?_0x2e4f4d['style']['zIndex']=_0xb5c1e4:_0x2e4f4d[0x0]&&(_0x2e4f4d[0x0]['style']['zIndex']=_0xb5c1e4));

}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x320,0x5dc)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x320,0x5dc)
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
},'init':function(_0x2f6361){
this['domHandler']=_0x2f6361;
if('undefined'===typeof _0x2f6361)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x28f910=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x28f910['x'],this['mobile']['actualSize']['y']/_0x28f910['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x38f4f6=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x38f4f6=_0x38f4f6['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x28f910['x']*_0x38f4f6,this['mobile']['actualSize']['y']=_0x28f910['y']*_0x38f4f6,this['scaleRatioMultiplier']['x']=_0x38f4f6,this['scaleRatioMultiplier']['y']=_0x38f4f6;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x28f910=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x28f910['x'],this['desktop']['actualSize']['y']/_0x28f910['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x38f4f6=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x38f4f6=_0x38f4f6['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x28f910['x']*_0x38f4f6,this['desktop']['actualSize']['y']=_0x28f910['y']*_0x38f4f6,this['scaleRatioMultiplier']['x']=_0x38f4f6,this['scaleRatioMultiplier']['y']=_0x38f4f6);

},'resizeLayers':function(){
for(var _0x1183bf=0x0;
_0x1183bf<this['coreDivsToResize']['length'];
_0x1183bf++){
var _0x32c1af=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x1183bf]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x1f427a=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0xe1fbc9=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x1f427a&&(_0x1f427a=0x0),0x0>_0xe1fbc9&&(_0xe1fbc9=0x0),ig['domHandler']['resizeOffset'](_0x32c1af,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x1f427a,_0xe1fbc9);
var _0x5620d1=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x32c1af,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x5620d1=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x1f427a=Math['min'](_0x5620d1['x'],_0x5620d1['y']),_0x5620d1=this['mobile']['actualResolution']['y']*_0x1f427a,_0x5c5383=this['mobile']['actualResolution']['x']*_0x1f427a,_0x1f427a=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x5620d1/0x2),_0xe1fbc9=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x5c5383/0x2);
0x0>_0x1f427a&&(_0x1f427a=0x0),0x0>_0xe1fbc9&&(_0xe1fbc9=0x0),ig['domHandler']['resizeOffset'](_0x32c1af,Math['floor'](_0x5620d1),Math['floor'](_0x5c5383),_0x1f427a,_0xe1fbc9);

}
}
}else ig['domHandler']['resize'](_0x32c1af,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x32c1af,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x1f427a=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0xe1fbc9=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x1f427a&&(_0x1f427a=0x0),0x0>_0xe1fbc9&&(_0xe1fbc9=0x0),ig['domHandler']['resizeOffset'](_0x32c1af,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x1f427a,_0xe1fbc9));

}for(var _0x33c702 in this['adsToResize'])_0x1183bf=ig['domHandler']['getElementById']('#'+_0x33c702),_0x32c1af=ig['domHandler']['getElementById']('#'+_0x33c702+'-Box'),_0x5620d1=(window['innerWidth']-this['adsToResize'][_0x33c702]['box-width'])/0x2+'px',_0x1f427a=(window['innerHeight']-this['adsToResize'][_0x33c702]['box-height'])/0x2+'px',_0x1183bf&&ig['domHandler']['css'](_0x1183bf,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x32c1af&&ig['domHandler']['css'](_0x32c1af,{
'left':_0x5620d1,'top':_0x1f427a
});
_0x1183bf=ig['domHandler']['getElementById']('#canvas'),_0x32c1af=ig['domHandler']['getOffsets'](_0x1183bf),_0x1183bf=_0x32c1af['left'],_0x32c1af=_0x32c1af['top'],_0x5620d1=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x33c702 in this['dynamicClickableEntityDivs']){
_0x1f427a=ig['domHandler']['getElementById']('#'+_0x33c702);
if(ig['ua']['mobile']){
var _0x5c5383=this['dynamicClickableEntityDivs'][_0x33c702]['entity_pos_x'],_0x26078d=this['dynamicClickableEntityDivs'][_0x33c702]['entity_pos_y'],_0x1808bb=this['dynamicClickableEntityDivs'][_0x33c702]['width'],_0xe1fbc9=this['dynamicClickableEntityDivs'][_0x33c702]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x5c5383=Math['floor'](_0x1183bf+_0x5c5383*this['scaleRatioMultiplier']['x'])+'px',_0x26078d=Math['floor'](_0x32c1af+_0x26078d*this['scaleRatioMultiplier']['y'])+'px',_0x1808bb=Math['floor'](_0x1808bb*this['scaleRatioMultiplier']['x'])+'px',_0xe1fbc9=Math['floor'](_0xe1fbc9*this['scaleRatioMultiplier']['y'])+'px'):(_0x5c5383=Math['floor'](_0x5c5383*this['sizeRatio']['x'])+'px',_0x26078d=Math['floor'](_0x26078d*this['sizeRatio']['y'])+'px',_0x1808bb=Math['floor'](_0x1808bb*this['sizeRatio']['x'])+'px',_0xe1fbc9=Math['floor'](_0xe1fbc9*this['sizeRatio']['y'])+'px');

}else _0x5c5383=this['dynamicClickableEntityDivs'][_0x33c702]['entity_pos_x'],_0x26078d=this['dynamicClickableEntityDivs'][_0x33c702]['entity_pos_y'],_0x1808bb=this['dynamicClickableEntityDivs'][_0x33c702]['width'],_0xe1fbc9=this['dynamicClickableEntityDivs'][_0x33c702]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x5c5383=Math['floor'](_0x5c5383*this['sizeRatio']['x'])+'px',_0x26078d=Math['floor'](_0x26078d*this['sizeRatio']['y'])+'px',_0x1808bb=Math['floor'](_0x1808bb*this['sizeRatio']['x'])+'px',_0xe1fbc9=Math['floor'](_0xe1fbc9*this['sizeRatio']['y'])+'px'):(_0x5c5383=Math['floor'](_0x1183bf+_0x5c5383*this['scaleRatioMultiplier']['x'])+'px',_0x26078d=Math['floor'](_0x32c1af+_0x26078d*this['scaleRatioMultiplier']['y'])+'px',_0x1808bb=Math['floor'](_0x1808bb*this['scaleRatioMultiplier']['x'])+'px',_0xe1fbc9=Math['floor'](_0xe1fbc9*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x1f427a,{
'float':'left','position':'absolute','left':_0x5c5383,'top':_0x26078d,'width':_0x1808bb,'height':_0xe1fbc9,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x33c702]['font-size']&&ig['domHandler']['css'](_0x1f427a,{
'font-size':this['dynamicClickableEntityDivs'][_0x33c702]['font-size']*_0x5620d1+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x4d7997=!0x1,_0x4d7997=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x39b636=this['domHandler']['getElementById']('#orientate'),_0x5a7ea2=this['domHandler']['getElementById']('#game');
_0x4d7997?(this['domHandler']['show'](_0x39b636),this['domHandler']['hide'](_0x5a7ea2)):(this['domHandler']['show'](_0x5a7ea2),this['domHandler']['hide'](_0x39b636));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x2a2358 in this['adsToResize']){
var _0xa871ec=ig['domHandler']['getElementById']('#'+_0x2a2358),_0xd4b243=ig['domHandler']['getElementById']('#'+_0x2a2358+'-Box'),_0x810df=(window['innerWidth']-this['adsToResize'][_0x2a2358]['box-width'])/0x2+'px',_0x3e04c9=(window['innerHeight']-this['adsToResize'][_0x2a2358]['box-height'])/0x2+'px';
_0xa871ec&&ig['domHandler']['css'](_0xa871ec,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0xd4b243&&ig['domHandler']['css'](_0xd4b243,{
'left':_0x810df,'top':_0x3e04c9
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x58a240){
return _0x58a240['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x21f1f0){
return _0x21f1f0['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0xf90e63){
return _0xf90e63['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['addEventListener']('touchmove',function(_0x5f4674){
window['scrollTo'](0x0,0x1),_0x5f4674['preventDefault']();

},{
'passive':!0x1
}),this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x48a93c=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x227c23='ontouchstart'in document['documentElement'];
if(_0x48a93c&&_0x227c23){
var _0x1a3b8c=_0x48a93c=!0x1,_0x67e966=0x0,_0x461819=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x48a93c=!0x0);

}catch(_0x18012d){

}try{
if(_0x48a93c)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x1ff7da){

}_0x48a93c=document['head']||document['body'],_0x227c23=document['createElement']('style'),_0x227c23['type']='text/css',_0x227c23['styleSheet']?_0x227c23['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x227c23['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x48a93c['appendChild'](_0x227c23);
try{
addEventListener('test',null,{
get 'passive'(){
_0x1a3b8c=!0x0;

}
});

}catch(_0x68084c){

}document['addEventListener']('touchstart',function(_0x421793){
0x1===_0x421793['touches']['length']&&(_0x67e966=_0x421793['touches'][0x0]['clientY'],_0x461819=0x0===window['pageYOffset']);

},!!_0x1a3b8c&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x2cae97){
var _0x73b52d;
if(_0x73b52d=_0x461819){
_0x461819=!0x1,_0x73b52d=_0x2cae97['touches'][0x0]['clientY'];
var _0x413ee3=_0x73b52d-_0x67e966;
_0x73b52d=(_0x67e966=_0x73b52d,0x0<_0x413ee3);

}if(_0x73b52d)return _0x2cae97['preventDefault']();

},!!_0x1a3b8c&&{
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
},'run':function(_0x19b5f0,_0x29fcf7){
if(this['apiAvailable'][_0x19b5f0])this['apiAvailable'][_0x19b5f0](_0x29fcf7);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x36dac2){
this['debug']&&console['log']('play\x20sound\x20',_0x36dac2);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x559387){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x559387?this['stayMuteFlag']=!0x0:_0x559387&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x4fd8ff){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x4fd8ff?this['stayMuteFlag']=!0x1:_0x4fd8ff&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x2d85a8,_0x3d9457){
this['parent'](_0x2d85a8,_0x3d9457);
for(var _0x40784a in _0x2d85a8)this['soundList'][_0x40784a]=_0x40784a,ig['music']['add'](_0x2d85a8[_0x40784a]['path']+'.*',_0x40784a);
_0x3d9457&&_0x3d9457['loop']&&(ig['music']['loop']=_0x3d9457['loop']);

},'play':function(_0x46be77){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x46be77?ig['music']['play'](_0x46be77):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x4c8da6){
console['log']('impactmusic:',_0x4c8da6),ig['music']['volume']=0x0>_0x4c8da6?0x0:isNaN(_0x4c8da6)?0x1:0x1<_0x4c8da6?0x1:_0x4c8da6;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x389ff3){
this['parent'](_0x389ff3),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x51542a){
this['parent'](_0x51542a),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x57be72,_0x268e0c){
this['parent'](_0x57be72,_0x268e0c);
for(var _0x46868b in _0x57be72){
var _0x255f8e=new ig['Sound'](_0x57be72[_0x46868b]['path']+'.*');
this['soundList'][_0x46868b]=_0x255f8e;

}
},'play':function(_0xe01648){
this['stayMuteFlag']||('object'===typeof _0xe01648?(console['log'](_0xe01648+'\x20exists'),_0xe01648['play']()):'string'===typeof _0xe01648&&this['soundList'][_0xe01648]['play']());

},'stop':function(_0x1c061b){
this['parent'](_0x1c061b),_0x1c061b['stop']();

},'volume':function(_0x75cc6c){
ig['soundManager']['volume']=0x0>_0x75cc6c?0x0:isNaN(_0x75cc6c)?0x1:0x1<_0x75cc6c?0x1:_0x75cc6c;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x27e4ad){
this['parent'](_0x27e4ad),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x4930a1){
this['parent'](_0x4930a1),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x17e3ed,_0x1d176c){
this['parent'](_0x17e3ed,_0x1d176c);
for(var _0x50b5ad in _0x17e3ed){
var _0x383d86=_0x17e3ed[_0x50b5ad]['path'],_0x383d86=new Howl({
'src':[_0x383d86+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x383d86+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x50b5ad]=_0x383d86;

}
},'play':function(_0xafb553){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0xafb553?_0xafb553['play']():'string'===typeof _0xafb553&&this['soundList'][_0xafb553]['play']());

},'stop':function(_0x1f58ec){
this['parent'](_0x1f58ec),'object'===typeof _0x1f58ec?_0x1f58ec['stop']():'string'===typeof _0x1f58ec&&this['soundList'][_0x1f58ec]['stop']();

},'volume':function(_0x4fb23d){
for(var _0x5ed882 in this['soundList']){
if(0x0>_0x4fb23d){
this['soundList'][_0x5ed882]['volume'](0x0);
break;

}isNaN(_0x4fb23d)?this['soundList'][_0x5ed882]['volume'](0x1):0x1<_0x4fb23d?this['soundList'][_0x5ed882]['volume'](0x1):this['soundList'][_0x5ed882]['volume'](_0x4fb23d);

}
},'getVolume':function(){
for(var _0xac6e54 in this['soundList'])return this['soundList'][_0xac6e54]['volume']();

},'mute':function(_0x205e60){
this['parent'](_0x205e60),Howler['mute'](!0x0);

},'unmute':function(_0x1bc4b3){
this['parent'](_0x1bc4b3),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x49c07f,_0x35d2c6){
this['parent'](_0x49c07f,_0x35d2c6);
for(var _0x35f4e3 in _0x49c07f){
var _0x177d29=_0x49c07f[_0x35f4e3]['path'],_0x177d29=new Howl({
'src':[_0x177d29+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x177d29+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x35f4e3]=_0x177d29;

}
},'play':function(_0x569487){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x569487)this['bgmPlaying']=!0x0,_0x569487['play']();
else{
if('string'===typeof _0x569487)this['bgmPlaying']=!0x0,this['soundList'][_0x569487]['play']();
else for(var _0x4c8671 in this['soundList']){
this['soundList'][_0x4c8671]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x1faee5){
this['parent'](_0x1faee5);
if(this['bgmPlaying']){
for(var _0x5566bc in this['soundList'])this['soundList'][_0x5566bc]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0xc59331){
console['log']('howler',_0xc59331);
for(var _0x597393 in this['soundList']){
if(0x0>_0xc59331){
this['soundList'][_0x597393]['volume'](0x0);
break;

}isNaN(_0xc59331)?this['soundList'][_0x597393]['volume'](0x1):0x1<_0xc59331?this['soundList'][_0x597393]['volume'](0x1):this['soundList'][_0x597393]['volume'](_0xc59331);

}
},'getVolume':function(){
for(var _0x2e1890 in this['soundList'])return this['soundList'][_0x2e1890]['volume']();

},'mute':function(_0x21ca6b){
this['parent'](_0x21ca6b),Howler['mute'](!0x0);

},'unmute':function(_0x386233){
this['parent'](_0x386233),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x1717c6,_0x5bba2b){
this['parent'](_0x1717c6,_0x5bba2b);
for(var _0x20162d in _0x1717c6){
this['soundList'][_0x20162d]=_0x20162d;
var _0x161112=_0x1717c6[_0x20162d]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x161112+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x161112+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x1717c6[_0x20162d]['startMp3'],'end':_0x1717c6[_0x20162d]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x34f71d){
console['log']('jukebox:',_0x34f71d),0x0>=_0x34f71d?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x34f71d)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x34f71d?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x34f71d);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x256fb6){
this['parent'](_0x256fb6),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x28e343){
this['parent'](_0x28e343),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x3a0e4f){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x1fcbcf){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x3105c5){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x3a0e4f));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x3a0e4f,this['initWebAudio'](_0x3a0e4f));

},'initWebAudio':function(_0x2da3b1){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x1c38f9='start',_0x244acb='stop',_0x1c4da1=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x1c4da1['start']&&(_0x1c38f9='noteOn'),this['webaudio']['compatibility']['start']=_0x1c38f9,'function'!==typeof _0x1c4da1['stop']&&(_0x244acb='noteOff'),this['webaudio']['compatibility']['stop']=_0x244acb;
for(var _0x3244b5 in _0x2da3b1){
this['soundList'][_0x3244b5]=_0x3244b5;
var _0x244acb=_0x2da3b1[_0x3244b5]['path'],_0x1c38f9=_0x244acb+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x333092=_0x244acb+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x333092=_0x1c38f9):(_0x244acb=navigator['userAgent']['toLowerCase'](),-0x1!=_0x244acb['indexOf']('safari')&&-0x1>=_0x244acb['indexOf']('chrome')&&(_0x333092=_0x1c38f9),_0x244acb['indexOf']('win64')&&(_0x333092=_0x1c38f9));
var _0x4a0dfe=new XMLHttpRequest();
_0x4a0dfe['open']('GET',_0x333092,!0x0),_0x4a0dfe['responseType']='arraybuffer',_0x4a0dfe['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x4a0dfe['response'],function(_0x365c93){
this['webaudio']['buffer']=_0x365c93,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x333092+'\x22.');

});

}['bind'](this),_0x4a0dfe['send']();
if(0x4==_0x4a0dfe['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x540f67){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x2da3b1));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x1b06dd=function(){
var _0x42f1f7=webaudio['context'],_0x4dfd5c=_0x42f1f7['createBuffer'](0x1,0x1,0x5622),_0x2d7075=_0x42f1f7['createBufferSource']();
_0x2d7075['buffer']=_0x4dfd5c,_0x2d7075['connect'](_0x42f1f7['destination']),'undefined'===typeof _0x2d7075['start']?_0x2d7075['noteOn'](0x0):_0x2d7075['start'](0x0),setTimeout(function(){
(_0x2d7075['playbackState']===_0x2d7075['PLAYING_STATE']||_0x2d7075['playbackState']===_0x2d7075['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x1b06dd,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x1b06dd,!0x1);

}
},'initHTML5Audio':function(_0x38b20d){
if(this['useHTML5Audio']&&this['audio']){
var _0x6af168=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x6af168['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x6af168['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x6af168['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x6af168['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x6af168['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x6af168['canPlayType']('audio/x-m4a;
')||_0x6af168['canPlayType']('audio/m4a;
')||_0x6af168['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x6af168['canPlayType']('audio/x-mp4;
')||_0x6af168['canPlayType']('audio/mp4;
')||_0x6af168['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x6af168['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0xd0dd5e in _0x38b20d){
this['soundList'][_0xd0dd5e]=_0xd0dd5e;
var _0x1b4acd=_0x38b20d[_0xd0dd5e]['path'],_0x6af168=_0x1b4acd+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1b4acd=_0x1b4acd+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x126e20=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x126e20=_0x6af168:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x126e20=_0x1b4acd);
if(_0x126e20){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x126e20=_0x1b4acd):(_0x38b20d=navigator['userAgent']['toLowerCase'](),-0x1!=_0x38b20d['indexOf']('safari')&&-0x1>=_0x38b20d['indexOf']('chrome')&&(_0x126e20=_0x1b4acd)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x126e20,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x126e20,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x213620=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x213620,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x213620,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0xaba0a5,_0x2bc791){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x2bc791&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x5cf5d0='start',_0x49f82e='stop',_0x5584bb=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x5584bb['start']&&(_0x5cf5d0='noteOn'),this['webaudio']['compatibility']['start']=_0x5cf5d0,'function'!==typeof _0x5584bb['stop']&&(_0x49f82e='noteOff'),this['webaudio']['compatibility']['stop']=_0x49f82e,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x520637){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0xaba0a5||isNaN(_0xaba0a5))_0xaba0a5=0x0,this['pausedTime']&&(_0xaba0a5=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0xaba0a5,this['webaudio']['buffer']['duration']-_0xaba0a5),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0xaba0a5));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0xaba0a5);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x14069f=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0xaba0a5)&&(_0xaba0a5=0x0,this['pausedTime']&&(_0xaba0a5=this['pausedTime'])),_0x5cf5d0=this['_duration']-_0xaba0a5,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x27f790=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x27f790;

}this['play']();

}['bind'](this),0x3e8*_0x5cf5d0+this['playDelay']),0x4===_0x14069f['readyState']||!_0x14069f['readyState']&&navigator['isCocoonJS'])_0x14069f['readyState']=0x4,_0x14069f['currentTime']=_0xaba0a5,_0x14069f['muted']=this['muteFlag']||_0x14069f['muted'],_0x14069f['volume']=this['_volume'],setTimeout(function(){
_0x14069f['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x38590b=function(){
typeof('function'==this['play'])&&(this['play'](),_0x14069f['removeEventListener']('canplaythrough',_0x38590b,!0x1));

}['bind'](this);
_0x14069f['addEventListener']('canplaythrough',_0x38590b,!0x1);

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
var _0x352314=this['audio'];
0x4==_0x352314['readyState']&&(this['pausedTime']=_0x352314['currentTime'],_0x352314['currentTime']=0x0,_0x352314['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x1cbcf9){
if(isNaN(_0x1cbcf9)||null==_0x1cbcf9)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x1cbcf9,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x28a83d){
this['parent'](_0x28a83d),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x58ce97){
this['parent'](_0x58ce97),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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
},'button':{
'path':'media/audio/button'
},'correct':{
'path':'media/audio/correct'
},'levelComplete':{
'path':'media/audio/level-complete'
},'tile':{
'path':'media/audio/tile'
},'counting':{
'path':'media/audio/counting'
},'countingShort':{
'path':'media/audio/counting-short'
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

},'muteSFX':function(_0x349691){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x349691);

},'muteBGM':function(_0x2213b3){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x2213b3);

},'unmuteSFX':function(_0x24e6dc){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x24e6dc);

},'unmuteBGM':function(_0x40c1e8){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x40c1e8);

},'muteAll':function(_0x10849d){
this['muteSFX'](_0x10849d),this['muteBGM'](_0x10849d);

},'unmuteAll':function(_0xe6297d){
this['unlockWebAudio'](),this['unmuteSFX'](_0xe6297d),this['unmuteBGM'](_0xe6297d);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x39cca2;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x38a8ef=this['bgmPlayer']['jukeboxPlayer'];
if(_0x38a8ef){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x39cca2=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x9ac75d=0.1;
ig['ua']['mobile']&&(_0x9ac75d=0.115,ig['ua']['android']&&(_0x9ac75d=0.45,_0x39cca2&&(_0x9ac75d=0.3))),_0x38a8ef['settings']['spritemap']['music']&&(_0x39cca2=_0x38a8ef['settings']['spritemap']['music']['end']-_0x9ac75d,_0x38a8ef['getCurrentTime']()>=_0x39cca2&&(_0x39cca2=_0x38a8ef['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x38a8ef['play'](_0x39cca2,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x9ac75d)):_0x38a8ef['setCurrentTime'](_0x39cca2)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x39cca2=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x9ac75d=0.1,ig['ua']['mobile']&&(_0x9ac75d=0.115,ig['ua']['android']&&(_0x9ac75d=0.45,_0x39cca2&&(_0x9ac75d=0.3))),_0x38a8ef=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x38a8ef=0.05),ig['music']['currentTrack']&&(_0x39cca2=ig['music']['currentTrack']['duration']-_0x9ac75d,ig['music']['currentTrack']['currentTime']>=_0x39cca2&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x38a8ef,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x9ac75d)):ig['music']['currentTrack']['currentTime']=_0x38a8ef)));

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
var _0x229f6e=null;
return this['browserPrefixes']['forEach'](function(_0x18e9a3){
if(this['getHiddenPropertyName'](_0x18e9a3)in document)return _0x229f6e=_0x18e9a3;

}['bind'](this)),_0x229f6e;

},'getHiddenPropertyName':function(_0x33d8fe){
return _0x33d8fe?_0x33d8fe+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x2492d6){
return(_0x2492d6?_0x2492d6:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x2aefa2){
return _0x2aefa2?_0x2aefa2+'VisibilityState':'visibilityState';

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

},'focus':function(_0x470961){
window['focus']&&_0x470961&&window['focus']();

},'handleDelayedEvent':function(_0x26a73f){
if(!this['hasView']()||'pause'===_0x26a73f['type']||'pageHide'===_0x26a73f['type']||'blur'===_0x26a73f['type']||'focusout'===_0x26a73f['type']){
if('blur'===_0x26a73f['type']||'focusout'===_0x26a73f['type']){
if(_0x26a73f['srcElement']&&('INPUT'===_0x26a73f['srcElement']['tagName']||'TEXTAREA'===_0x26a73f['srcElement']['tagName']))return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x26a73f);

}if('focus'===_0x26a73f['type']||'focusin'===_0x26a73f['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x26a73f);

},'startDelayedEventHandler':function(_0x35ebf1){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x318490){
this['handleDelayedEvent'](_0x318490);

}['bind'](this,_0x35ebf1),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x35ebf1):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x42486a){
this['handleDelayedEvent'](_0x42486a);

}['bind'](this,_0x35ebf1),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x35ebf1):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x3dd879){
this['handleDelayedEvent'](_0x3dd879);

}['bind'](this,_0x35ebf1),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x35ebf1);

},'onChange':function(_0x26d070){
this['startDelayedEventHandler'](_0x26d070);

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

},'isSet':function(_0x3135a9){
return null!==this['get'](_0x3135a9);

},'initUnset':function(_0x45a95d,_0x377807){
null===this['get'](_0x45a95d)&&this['set'](_0x45a95d,_0x377807);

},'get':function(_0x35fb7a){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x35fb7a));

}catch(_0x58c4de){
return window['localStorage']['getItem'](_0x35fb7a);

}
},'getInt':function(_0x2ab58f){
return~~this['get'](_0x2ab58f);

},'getFloat':function(_0x2614d2){
return parseFloat(this['get'](_0x2614d2));

},'getBool':function(_0x14ba27){
return!!this['get'](_0x14ba27);

},'key':function(_0x32af8d){
return this['isCapable']()?window['localStorage']['key'](_0x32af8d):null;

},'set':function(_0x3ceea6,_0x532a9b){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x3ceea6,JSON['stringify'](_0x532a9b));

}catch(_0xe11e17){
console['log'](_0xe11e17);

}
},'setHighest':function(_0x5a2424,_0xd7dced){
_0xd7dced>this['getFloat'](_0x5a2424)&&this['set'](_0x5a2424,_0xd7dced);

},'remove':function(_0x1508f1){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x1508f1);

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
for(var _0xc27a12 in this['bindings']){
this[_0xc27a12]=_0xc27a12;
for(var _0x275688=0x0;
_0x275688<this['bindings'][_0xc27a12]['length'];
_0x275688++)ig['input']['bind'](this['bindings'][_0xc27a12][_0x275688],_0xc27a12);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
var _0x4dc02c=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']);
return this['pos']['set'](ig['input']['mouse']['x']*_0x4dc02c/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']*_0x4dc02c/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x4acd6b in this['bindings']){
this[_0x4acd6b]=_0x4acd6b;
for(var _0x47d905=0x0;
_0x47d905<this['bindings'][_0x4acd6b]['length'];
_0x47d905++)ig['input']['bind'](this['bindings'][_0x4acd6b][_0x47d905],_0x4acd6b);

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
var _0x2dd9bd=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x2dd9bd&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x2dd9bd;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x162918){
return'object'==typeof _0x162918?_0x162918['pressed']:0x1==_0x162918;

},'buttonDown':function(_0x1141ce){
if(_0x1141ce=this['bindings'][_0x1141ce])this['states'][_0x1141ce]=!0x0,this['downLocks'][_0x1141ce]||(this['presses'][_0x1141ce]=!0x0,this['downLocks'][_0x1141ce]=!0x0);

},'buttonUp':function(_0xd9cb1d){
if((_0xd9cb1d=this['bindings'][_0xd9cb1d])&&this['downLocks'][_0xd9cb1d]&&!this['upLocks'][_0xd9cb1d])this['states'][_0xd9cb1d]=!0x1,this['releases'][_0xd9cb1d]=!0x0,this['upLocks'][_0xd9cb1d]=!0x0;

},'clearPressed':function(){
for(var _0x38e4b4 in this['releases'])this['states'][_0x38e4b4]=!0x1,this['downLocks'][_0x38e4b4]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0xf500cc,_0x7e57b6){
this['bindings'][_0xf500cc]=_0x7e57b6;

},'unbind':function(_0x126830){
this['releases'][this['bindings'][_0x126830]]=!0x0,this['bindings'][_0x126830]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x16f756){
return this['states'][_0x16f756];

},'pressed':function(_0x59da13){
return this['presses'][_0x59da13];

},'released':function(_0xb885ed){
return this['releases'][_0xb885ed];

},'clamp':function(_0x1cc55d,_0xeb012a,_0xdb8b39){
return _0x1cc55d<_0xeb012a?_0xeb012a:_0x1cc55d>_0xdb8b39?_0xdb8b39:_0x1cc55d;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x1d26d2 in this['bindings']){
for(var _0x23a84e=!0x1,_0x400ad3=0x0;
_0x400ad3<this['list']['length'];
_0x400ad3++){
var _0x19eaee=this['list'][_0x400ad3];
if(_0x19eaee&&_0x19eaee['buttons']&&this['buttonPressed'](_0x19eaee['buttons'][_0x1d26d2])){
_0x23a84e=!0x0;
break;

}
}_0x23a84e?this['buttonDown'](_0x1d26d2):this['buttonUp'](_0x1d26d2);

}for(_0x400ad3=0x0;
_0x400ad3<this['list']['length'];
_0x400ad3++)if((_0x19eaee=this['list'][_0x400ad3])&&_0x19eaee['axes']){
_0x1d26d2=_0x19eaee['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x23a84e=_0x19eaee['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0xb9fd79=_0x19eaee['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x19eaee=_0x19eaee['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x1d26d2)?0x0:_0x1d26d2,this['leftStick']['y']+=isNaN(_0x23a84e)?0x0:_0x23a84e,this['rightStick']['x']+=isNaN(_0xb9fd79)?0x0:_0xb9fd79,this['rightStick']['y']+=isNaN(_0x19eaee)?0x0:_0x19eaee;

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
for(var _0x3c72d1 in this['bindings'])for(var _0x24fac0=0x0;
_0x24fac0<this['bindings'][_0x3c72d1]['length'];
_0x24fac0++)ig['gamepadInput']['bind'](this['bindings'][_0x3c72d1][_0x24fac0],_0x3c72d1);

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
for(var _0x43dbdc=[],_0x66dfa8=0x0;
_0x66dfa8<ig['multitouchInput']['touches']['length'];
_0x66dfa8++){
var _0x75e481=ig['multitouchInput']['touches'][_0x66dfa8];
_0x43dbdc['push']({
'x':_0x75e481['x'],'y':_0x75e481['y']
});

}return _0x43dbdc;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x3ad004){
if(ig['ua']['touchDevice']){
var _0x51347b=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x27ff1a=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x51347b=ig['system']['scale']*(_0x51347b/ ig['system']['realWidth']),_0x27ff1a=ig['system']['scale']*(_0x27ff1a/ ig['system']['realHeight']);
if(_0x3ad004['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x3ad004['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x12a357={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x12a357=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3e3ca7=0x0;
_0x3e3ca7<_0x3ad004['touches']['length'];
_0x3e3ca7++){
var _0x6e0eb3=_0x3ad004['touches'][_0x3e3ca7];
_0x6e0eb3&&this['touches']['push']({
'x':(_0x6e0eb3['clientX']-_0x12a357['left'])/_0x51347b,'y':(_0x6e0eb3['clientY']-_0x12a357['top'])/_0x27ff1a
});

}
}else this['windowMove'](_0x3ad004);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x433e9f){

}
},'touchdown':function(_0x22652d){
var _0x772a22=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5773b9=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x772a22=ig['system']['scale']*(_0x772a22/ ig['system']['realWidth']),_0x5773b9=ig['system']['scale']*(_0x5773b9/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x22652d);
else{
if(ig['ua']['touchDevice']&&_0x22652d['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x22652d['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x50c972={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x50c972=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x2af586=0x0;
_0x2af586<_0x22652d['touches']['length'];
_0x2af586++){
var _0x31a412=_0x22652d['touches'][_0x2af586];
_0x31a412&&this['touches']['push']({
'x':(_0x31a412['clientX']-_0x50c972['left'])/_0x772a22,'y':(_0x31a412['clientY']-_0x50c972['top'])/_0x5773b9
});

}
}
}
},'touchup':function(_0x4f5456){
var _0xb9d09=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0xb9d09=ig['system']['scale']*(_0xb9d09/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x4f5456);
else{
this['lastEventUp']=_0x4f5456;
var _0x45526a={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x45526a=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x4f5456=(_0x4f5456['changedTouches'][0x0]['clientX']-_0x45526a['left'])/_0xb9d09;
for(_0xb9d09=0x0;
_0xb9d09<this['touches']['length'];
_0xb9d09++)this['touches'][_0xb9d09]['x']>=_0x4f5456-0x28&&this['touches'][_0xb9d09]['x']<=_0x4f5456+0x28&&this['touches']['splice'](_0xb9d09,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1516b7){

}
},'windowKeyDown':function(_0x28476c){
var _0x1682fd=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4559d8=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1682fd=ig['system']['scale']*(_0x1682fd/ ig['system']['realWidth']),_0x4559d8=ig['system']['scale']*(_0x4559d8/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x35ca8f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x35ca8f=ig['system']['canvas']['getBoundingClientRect']()),_0x28476c=_0x28476c['changedTouches']?_0x28476c['changedTouches']:[_0x28476c];
for(var _0x2d9181=0x0;
_0x2d9181<_0x28476c['length'];
++_0x2d9181){
for(var _0x54d5b7=_0x28476c[_0x2d9181],_0x3619c6='undefined'!=typeof _0x54d5b7['identifier']?_0x54d5b7['identifier']:'undefined'!=typeof _0x54d5b7['pointerId']?_0x54d5b7['pointerId']:0x1,_0x1be796=(_0x54d5b7['clientX']-_0x35ca8f['left'])/_0x1682fd,_0x54d5b7=(_0x54d5b7['clientY']-_0x35ca8f['top'])/_0x4559d8,_0xfa94cc=0x0;
_0xfa94cc<this['touches']['length'];
++_0xfa94cc)this['touches'][_0xfa94cc]['identifier']==_0x3619c6&&this['touches']['splice'](_0xfa94cc,0x1);
this['touches']['push']({
'x':_0x1be796,'y':_0x54d5b7,'identifier':_0x3619c6
});

}for(_0x1682fd=0x0;
_0x1682fd<this['touches']['length'];
_0x1682fd++);

}
},'windowKeyUp':function(_0x323799){
_0x323799='undefined'!=typeof _0x323799['identifier']?_0x323799['identifier']:'undefined'!=typeof _0x323799['pointerId']?_0x323799['pointerId']:0x1;
for(var _0x3e0583=0x0;
_0x3e0583<this['touches']['length'];
++_0x3e0583)this['touches'][_0x3e0583]['identifier']==_0x323799&&this['touches']['splice'](_0x3e0583,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x469242){

}
},'windowMove':function(_0x44a5d0){
var _0x1ca803=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xd134a9=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1ca803=ig['system']['scale']*(_0x1ca803/ ig['system']['realWidth']),_0xd134a9=ig['system']['scale']*(_0xd134a9/ ig['system']['realHeight']),_0x3ed1dd={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3ed1dd=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x25759f='undefined'!=typeof _0x44a5d0['identifier']?_0x44a5d0['identifier']:'undefined'!=typeof _0x44a5d0['pointerId']?_0x44a5d0['pointerId']:0x1,_0x2679bb=0x0;
_0x2679bb<this['touches']['length'];
++_0x2679bb)if(this['touches'][_0x2679bb]['identifier']==_0x25759f){
var _0x24eeee=(_0x44a5d0['clientY']-_0x3ed1dd['top'])/_0xd134a9;
this['touches'][_0x2679bb]['x']=(_0x44a5d0['clientX']-_0x3ed1dd['left'])/_0x1ca803,this['touches'][_0x2679bb]['y']=_0x24eeee;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x57b09a){

}
},'clear':function(){
for(var _0x4849f2=0x0;
_0x4849f2<this['released']['length'];
++_0x4849f2)this['released'][_0x4849f2]&&(this['released']['splice'](_0x4849f2,0x1),_0x4849f2--);

},'pollMultitouch':function(_0x3436af){
!this['multitouchCapable']&&0x1<_0x3436af&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x4fa3a3,_0x18b25f){
for(var _0x1513d9=0x0;
_0x1513d9<_0x18b25f['length'];
_0x1513d9++)for(var _0x2bbc10=0x0;
_0x2bbc10<_0x4fa3a3['length'];
_0x2bbc10++)_0x4fa3a3[_0x2bbc10]['identifier']===_0x18b25f[_0x1513d9]['identifier']&&(_0x4fa3a3['splice'](_0x2bbc10,0x1),_0x2bbc10--);

},'updateSizeProperties':function(){
var _0x569aa5=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x54b431=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x569aa5/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x54b431/ ig['system']['realHeight']);

},'upgrade':function(_0x5b6819,_0x526e95,_0xe8d50a){
var _0xe5a81={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xe5a81=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x4925b5=(_0xe8d50a['clientX']-_0xe5a81['left'])/this['scaleX'],_0xe5a81=(_0xe8d50a['clientY']-_0xe5a81['top'])/this['scaleY'],_0x20e8e2=0x0;
_0x20e8e2<_0x5b6819['length'];
_0x20e8e2++)if(void 0x0!==typeof _0x5b6819[_0x20e8e2]['identifier']&&void 0x0!==typeof _0xe8d50a['identifier']&&_0xe8d50a['identifier']===_0x5b6819[_0x20e8e2]['identifier']){
_0x5b6819['splice'](_0x20e8e2,0x1),_0x526e95['push']({
'identifier':_0xe8d50a['identifier'],'x':_0x4925b5,'y':_0xe5a81
});
break;

}
},'updateArray':function(_0x267ab3,_0x479e44){
var _0x582500={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x582500=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x57c666=(_0x479e44['clientX']-_0x582500['left'])/this['scaleX'],_0x582500=(_0x479e44['clientY']-_0x582500['top'])/this['scaleY'],_0x55459b=0x0;
_0x55459b<_0x267ab3['length'];
_0x55459b++)if(void 0x0!==typeof _0x267ab3[_0x55459b]['identifier']&&void 0x0!==typeof _0x479e44['identifier']&&_0x479e44['identifier']===_0x267ab3[_0x55459b]['identifier']){
_0x267ab3[_0x55459b]['x']=_0x57c666,_0x267ab3[_0x55459b]['y']=_0x582500;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x3d6d74,_0x224023){
null===this['get'](_0x3d6d74)&&this['set'](_0x3d6d74,_0x224023);

},'set':function(_0x541c23,_0x3f5ca2){
this['tempData'][_0x541c23]=JSON['stringify'](_0x3f5ca2);

},'setHighest':function(_0x5dca71,_0x568f30){
_0x568f30>this['getFloat'](_0x5dca71)&&this['set'](_0x5dca71,_0x568f30);

},'get':function(_0x17e074){
return'undefined'==typeof this['tempData'][_0x17e074]?null:JSON['parse'](this['tempData'][_0x17e074]);

},'getInt':function(_0x39d25a){
return~~this['get'](_0x39d25a);

},'getFloat':function(_0x49c728){
return parseFloat(this['get'](_0x49c728));

},'getBool':function(_0x10bc8d){
return!!this['get'](_0x10bc8d);

},'isSet':function(_0x2b813c){
return null!==this['get'](_0x2b813c);

},'remove':function(_0x4f614b){
delete this['tempData'][_0x4f614b];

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

}catch(_0x45def4){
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

},'press':function(_0x404090){
return ig['input']['pressed'](_0x404090)||this['gamepad']&&this['gamepad']['press'](_0x404090)?!0x0:!0x1;

},'held':function(_0x513221){
return ig['input']['state'](_0x513221)||this['gamepad']&&this['gamepad']['state'](_0x513221)?!0x0:!0x1;

},'release':function(_0x1a84ed){
return ig['input']['released'](_0x1a84ed)||this['gamepad']&&this['gamepad']['released'](_0x1a84ed)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x32fe52,_0x1a8d98,_0x14f50c,_0x483456,_0x272de5){
return _0x32fe52['x']>_0x1a8d98+_0x483456||_0x32fe52['x']<_0x1a8d98||_0x32fe52['y']>_0x14f50c+_0x272de5||_0x32fe52['y']<_0x14f50c?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x11cacc){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x544245){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x544245):null;

},'storageGet':function(_0x8ce909){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x8ce909):null;

},'storageSet':function(_0x1902fb,_0x11cc53){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x1902fb,_0x11cc53):null;

},'assert':function(_0x33a6d9,_0x23a8a4,_0xe2bf42){
if(_0x23a8a4!==_0xe2bf42)throw'actualValue:'+_0x23a8a4+'\x20not\x20equal\x20to\x20testValue:'+_0xe2bf42+'\x20at\x20'+_0x33a6d9;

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
var _0x274784=this['storage']['get'](this['storageName']);
if(null===_0x274784||'undefined'===typeof _0x274784)_0x274784=this['initData']();
for(var _0x26856d in _0x274784)this['sessionData'][_0x26856d]=_0x274784[_0x26856d];
this['storage']['set'](this['storageName'],_0x274784);

},ig['Game']['prototype']['saveAll']=function(){
var _0x529964=this['storage']['get'](this['storageName']),_0x117591;
for(_0x117591 in _0x529964)_0x529964[_0x117591]=this['sessionData'][_0x117591];
this['storage']['set'](this['storageName'],_0x529964);

},ig['Game']['prototype']['load']=function(_0x5dbf33){
return this['storage']['get'](this['storageName'])[_0x5dbf33];

},ig['Game']['prototype']['save']=function(_0xf58523,_0x3fb3ed){
var _0xd14034=this['storage']['get'](this['storageName']);
_0xd14034[_0xf58523]=_0x3fb3ed,this['storage']['set'](this['storageName'],_0xd14034);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bg':new ig['Image']('media/graphics/sprites/backgrounds/background1.jpg'),'title':new ig['Image']('media/graphics/sprites/game/title.png'),'loadingFrameImage':new ig['Image']('media/graphics/sprites/game/timer-bar.png'),'loadingBarImage':new ig['Image']('media/graphics/sprites/game/timer-fill.png'),'randomBar':0x0,'init':function(_0x34734e,_0x29dc6c){
this['parent'](_0x34734e,_0x29dc6c),this['randomBar']=Math['floor'](0x9*Math['random']()),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['_endParent']=this['parent'],this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass']);

}['bind'](this)):(this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass'])),this['draw']();

},'tapToStartDiv':function(_0x51907a){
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

}catch(_0x2dab08){
console['log'](_0x2dab08);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x51907a&&_0x51907a();

});

}
},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'],this['animWidth']=this['customAnim']['width'],this['customAnim']=new ig['Animation'](this['customAnim'],0.025,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);

},'animate':function(){
ig['Timer']['step'](),this['customAnim']['update']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x2fe237=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x54c4d3;
_0x54c4d3=ig['responsive']['width']>ig['responsive']['height']?ig['responsive']['width']/this['bg']['width']:ig['responsive']['height']/this['bg']['height'],ig['responsive']['drawScaledImage'](this['bg'],_0x2fe237['x'],_0x2fe237['y'],_0x54c4d3,_0x54c4d3,0.5,0.5),this['title']['draw'](ig['responsive']['width']/0x2-this['title']['width']/0x2,0.2*ig['responsive']['height']),x=ig['responsive']['width']/0x2,y=0.8*ig['responsive']['height'],this['loadingFrameImage']['draw'](x-this['loadingFrameImage']['width']/0x2,y-this['loadingFrameImage']['height']/0x2),this['loadingBarImage']['draw'](x-this['loadingBarImage']['width']/0x2,y-this['loadingFrameImage']['height']/0x2,0x0,this['loadingBarImage']['height']/0x9*this['randomBar'],this['loadingBarImage']['width']*this['_drawStatus'],this['loadingBarImage']['height']/0x9),this['drawVersion']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x11c785=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x11c785['save'](),_0x11c785['textBaseline']='bottom',_0x11c785['textAlign']='left',_0x11c785['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x11c785['fillStyle']=fillStyle||'#ffffff',_0x11c785['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x11c785['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x105bc8){
for(var _0x4a098a=0x0;
_0x4a098a<this['length'];
++_0x4a098a)if(this[_0x4a098a]===_0x105bc8)return _0x4a098a;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x448bb2=[],_0x5c133d=0x0;
_0x5c133d<this['tweens']['length'];
_0x5c133d++)this['tweens'][_0x5c133d]['update'](),this['tweens'][_0x5c133d]['complete']||_0x448bb2['push'](this['tweens'][_0x5c133d]);
this['tweens']=_0x448bb2;

}
},ig['Entity']['prototype']['tween']=function(_0x1e448a,_0x4cda41,_0x5080e2){
return _0x1e448a=new ig['Tween'](this,_0x1e448a,_0x4cda41,_0x5080e2),this['tweens']['push'](_0x1e448a),_0x1e448a;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x406b3c=0x0;
_0x406b3c<this['tweens']['length'];
_0x406b3c++)this['tweens'][_0x406b3c]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x5b9828=0x0;
_0x5b9828<this['tweens']['length'];
_0x5b9828++)this['tweens'][_0x5b9828]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x5b8ade){
for(var _0x5aa4c1=0x0;
_0x5aa4c1<this['tweens']['length'];
_0x5aa4c1++)this['tweens'][_0x5aa4c1]['stop'](_0x5b8ade);

},ig['Tween']=function(_0x28f77b,_0x559bde,_0x545f9d,_0x58890a){
var _0xe3f00b={

},_0x4b4709={

},_0x1baa8a={

},_0x1a8a3d=0x0,_0x351833=!0x1,_0x1b5bda=!0x1,_0x866ff9=!0x1;
this['duration']=_0x545f9d,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x58890a),this['loopNum']=this['loopCount'],this['chain']=function(_0x290805){
_0x866ff9=_0x290805;

},this['initEnd']=function(_0x774328,_0x633421,_0x276b09){
if('object'!==typeof _0x633421[_0x774328])_0x276b09[_0x774328]=_0x633421[_0x774328];
else{
for(subprop in _0x633421[_0x774328])_0x276b09[_0x774328]||(_0x276b09[_0x774328]={

}),this['initEnd'](subprop,_0x633421[_0x774328],_0x276b09[_0x774328]);

}
},this['initStart']=function(_0x5f22b3,_0x2fde3e,_0x391ee9,_0x3dbe94){
if('object'!==typeof _0x391ee9[_0x5f22b3])'undefined'!==typeof _0x2fde3e[_0x5f22b3]&&(_0x3dbe94[_0x5f22b3]=_0x391ee9[_0x5f22b3]);
else{
for(subprop in _0x391ee9[_0x5f22b3])_0x3dbe94[_0x5f22b3]||(_0x3dbe94[_0x5f22b3]={

}),'undefined'!==typeof _0x2fde3e[_0x5f22b3]&&this['initStart'](subprop,_0x2fde3e[_0x5f22b3],_0x391ee9[_0x5f22b3],_0x3dbe94[_0x5f22b3]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x1a8a3d=0x0,-0x1==_0x28f77b['tweens']['indexOf'](this)&&_0x28f77b['tweens']['push'](this),_0x1b5bda=!0x0,_0x351833=new ig['Timer']();
for(var _0x399056 in _0x559bde)this['initEnd'](_0x399056,_0x559bde,_0x4b4709);
for(_0x399056 in _0x4b4709)this['initStart'](_0x399056,_0x4b4709,_0x28f77b,_0xe3f00b),this['initDelta'](_0x399056,_0x1baa8a,_0x28f77b,_0x4b4709);

},this['initDelta']=function(_0x42a1fb,_0x2cc090,_0x23d3c6,_0x374cd3){
if('object'!==typeof _0x374cd3[_0x42a1fb])_0x2cc090[_0x42a1fb]=_0x374cd3[_0x42a1fb]-_0x23d3c6[_0x42a1fb];
else{
for(subprop in _0x374cd3[_0x42a1fb])_0x2cc090[_0x42a1fb]||(_0x2cc090[_0x42a1fb]={

}),this['initDelta'](subprop,_0x2cc090[_0x42a1fb],_0x23d3c6[_0x42a1fb],_0x374cd3[_0x42a1fb]);

}
},this['propUpdate']=function(_0x31db38,_0x55799c,_0x21822f,_0x142051,_0x48b3b0){
if('object'!==typeof _0x21822f[_0x31db38])_0x55799c[_0x31db38]='undefined'!=typeof _0x21822f[_0x31db38]?_0x21822f[_0x31db38]+_0x142051[_0x31db38]*_0x48b3b0:_0x55799c[_0x31db38];
else{
for(subprop in _0x21822f[_0x31db38])this['propUpdate'](subprop,_0x55799c[_0x31db38],_0x21822f[_0x31db38],_0x142051[_0x31db38],_0x48b3b0);

}
},this['propSet']=function(_0x4faf70,_0x183f3c,_0x209dea){
if('object'!==typeof _0x183f3c[_0x4faf70])_0x209dea[_0x4faf70]=_0x183f3c[_0x4faf70];
else{
for(subprop in _0x183f3c[_0x4faf70])_0x209dea[_0x4faf70]||(_0x209dea[_0x4faf70]={

}),this['propSet'](subprop,_0x183f3c[_0x4faf70],_0x209dea[_0x4faf70]);

}
},this['update']=function(){
if(!_0x1b5bda)return!0x1;
if(this['delay']){
if(_0x351833['delta']()<this['delay'])return;
this['delay']=0x0,_0x351833['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x1948b9=(_0x351833['delta']()+_0x1a8a3d)/this['duration'],_0x1948b9=0x1<_0x1948b9?0x1:_0x1948b9,_0x914e31=this['easing'](_0x1948b9);
for(property in _0x1baa8a)this['propUpdate'](property,_0x28f77b,_0xe3f00b,_0x1baa8a,_0x914e31);
if(0x1<=_0x1948b9){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x866ff9&&_0x866ff9['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0xe3f00b)this['propSet'](property,_0xe3f00b,_0x28f77b);
_0x1a8a3d=0x0,_0x351833['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x1948b9={

},_0x914e31={

},ig['merge'](_0x1948b9,_0x4b4709),ig['merge'](_0x914e31,_0xe3f00b),ig['merge'](_0xe3f00b,_0x1948b9),ig['merge'](_0x4b4709,_0x914e31);
for(property in _0x4b4709)this['initDelta'](property,_0x1baa8a,_0x28f77b,_0x4b4709);
_0x1a8a3d=0x0,_0x351833['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x351833&&_0x351833['delta']&&(_0x1a8a3d+=_0x351833['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x351833&&_0x351833['reset']&&_0x351833['reset']();

},this['stop']=function(_0x4fccff){
_0x4fccff&&(this['loop']=this['complete']=this['paused']=!0x1,_0x1a8a3d+=_0x545f9d,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x2b8b98){
return _0x2b8b98;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x2c8495){
return _0x2c8495*_0x2c8495;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x3578d3){
return-_0x3578d3*(_0x3578d3-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x263e52){
return 0x1>(_0x263e52*=0x2)?0.5*_0x263e52*_0x263e52:-0.5*(--_0x263e52*(_0x263e52-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x4013a6){
return _0x4013a6*_0x4013a6*_0x4013a6;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x3576ac){
return--_0x3576ac*_0x3576ac*_0x3576ac+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x2f56ca){
return 0x1>(_0x2f56ca*=0x2)?0.5*_0x2f56ca*_0x2f56ca*_0x2f56ca:0.5*((_0x2f56ca-=0x2)*_0x2f56ca*_0x2f56ca+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x1b48e8){
return _0x1b48e8*_0x1b48e8*_0x1b48e8*_0x1b48e8;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x1330a3){
return-(--_0x1330a3*_0x1330a3*_0x1330a3*_0x1330a3-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x53c492){
return 0x1>(_0x53c492*=0x2)?0.5*_0x53c492*_0x53c492*_0x53c492*_0x53c492:-0.5*((_0x53c492-=0x2)*_0x53c492*_0x53c492*_0x53c492-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x54f2f6){
return _0x54f2f6*_0x54f2f6*_0x54f2f6*_0x54f2f6*_0x54f2f6;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x51f25e){
return(_0x51f25e-=0x1)*_0x51f25e*_0x51f25e*_0x51f25e*_0x51f25e+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x44ffb4){
return 0x1>(_0x44ffb4*=0x2)?0.5*_0x44ffb4*_0x44ffb4*_0x44ffb4*_0x44ffb4*_0x44ffb4:0.5*((_0x44ffb4-=0x2)*_0x44ffb4*_0x44ffb4*_0x44ffb4*_0x44ffb4+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x37b64b){
return-Math['cos'](_0x37b64b*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x1202ed){
return Math['sin'](_0x1202ed*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x4926e8){
return-0.5*(Math['cos'](Math['PI']*_0x4926e8)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x1c99dc){
return 0x0==_0x1c99dc?0x0:Math['pow'](0x2,0xa*(_0x1c99dc-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x1868b2){
return 0x1==_0x1868b2?0x1:-Math['pow'](0x2,-0xa*_0x1868b2)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x2a5443){
return 0x0==_0x2a5443?0x0:0x1==_0x2a5443?0x1:0x1>(_0x2a5443*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x2a5443-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x2a5443-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x50701a){
return-(Math['sqrt'](0x1-_0x50701a*_0x50701a)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0xd52fc3){
return Math['sqrt'](0x1- --_0xd52fc3*_0xd52fc3);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x2b2342){
return 0x1>(_0x2b2342/=0.5)?-0.5*(Math['sqrt'](0x1-_0x2b2342*_0x2b2342)-0x1):0.5*(Math['sqrt'](0x1-(_0x2b2342-=0x2)*_0x2b2342)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x22eb00){
var _0xd31e51,_0x559247=0.1,_0x37ded5=0.4;
if(0x0==_0x22eb00)return 0x0;
if(0x1==_0x22eb00)return 0x1;
return _0x37ded5||(_0x37ded5=0.3),!_0x559247||0x1>_0x559247?(_0x559247=0x1,_0xd31e51=_0x37ded5/0x4):_0xd31e51=_0x37ded5/(0x2*Math['PI'])*Math['asin'](0x1/_0x559247),-(_0x559247*Math['pow'](0x2,0xa*(_0x22eb00-=0x1))*Math['sin'](0x2*(_0x22eb00-_0xd31e51)*Math['PI']/_0x37ded5));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x5bd1dd){
var _0x115fa0,_0x537e70=0.1,_0x1229e3=0.4;
if(0x0==_0x5bd1dd)return 0x0;
if(0x1==_0x5bd1dd)return 0x1;
return _0x1229e3||(_0x1229e3=0.3),!_0x537e70||0x1>_0x537e70?(_0x537e70=0x1,_0x115fa0=_0x1229e3/0x4):_0x115fa0=_0x1229e3/(0x2*Math['PI'])*Math['asin'](0x1/_0x537e70),_0x537e70*Math['pow'](0x2,-0xa*_0x5bd1dd)*Math['sin'](0x2*(_0x5bd1dd-_0x115fa0)*Math['PI']/_0x1229e3)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x186a0b){
var _0x37c6a4,_0x403f7f=0.1,_0x5a1915=0.4;
if(0x0==_0x186a0b)return 0x0;
if(0x1==_0x186a0b)return 0x1;
return _0x5a1915||(_0x5a1915=0.3),!_0x403f7f||0x1>_0x403f7f?(_0x403f7f=0x1,_0x37c6a4=_0x5a1915/0x4):_0x37c6a4=_0x5a1915/(0x2*Math['PI'])*Math['asin'](0x1/_0x403f7f),0x1>(_0x186a0b*=0x2)?-0.5*_0x403f7f*Math['pow'](0x2,0xa*(_0x186a0b-=0x1))*Math['sin'](0x2*(_0x186a0b-_0x37c6a4)*Math['PI']/_0x5a1915):0.5*_0x403f7f*Math['pow'](0x2,-0xa*(_0x186a0b-=0x1))*Math['sin'](0x2*(_0x186a0b-_0x37c6a4)*Math['PI']/_0x5a1915)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x45b62d){
return _0x45b62d*_0x45b62d*(2.70158*_0x45b62d-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x2353ba){
return(_0x2353ba-=0x1)*_0x2353ba*(2.70158*_0x2353ba+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x2df431){
return 0x1>(_0x2df431*=0x2)?0.5*_0x2df431*_0x2df431*(3.5949095*_0x2df431-2.5949095):0.5*((_0x2df431-=0x2)*_0x2df431*(3.5949095*_0x2df431+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0xc24836){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0xc24836);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x2e208f){
return(_0x2e208f/=0x1)<0x1/2.75?7.5625*_0x2e208f*_0x2e208f:_0x2e208f<0x2/2.75?7.5625*(_0x2e208f-=1.5/2.75)*_0x2e208f+0.75:_0x2e208f<2.5/2.75?7.5625*(_0x2e208f-=2.25/2.75)*_0x2e208f+0.9375:7.5625*(_0x2e208f-=2.625/2.75)*_0x2e208f+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x270901){
return 0.5>_0x270901?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x270901):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x270901-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x488746,_0x567713){
var _0x264f5a=_0x488746['length']-0x1,_0xeb4339=_0x264f5a*_0x567713,_0x114bed=Math['floor'](_0xeb4339),_0x1b0068=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x567713?_0x1b0068(_0x488746[0x0],_0x488746[0x1],_0xeb4339):0x1<_0x567713?_0x1b0068(_0x488746[_0x264f5a],_0x488746[_0x264f5a-0x1],_0x264f5a-_0xeb4339):_0x1b0068(_0x488746[_0x114bed],_0x488746[_0x114bed+0x1>_0x264f5a?_0x264f5a:_0x114bed+0x1],_0xeb4339-_0x114bed);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x4181ee){
this['standing']=!0x1,_0x4181ee['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x4181ee['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x4181ee['collision']['slope']){
var _0x1ef949=_0x4181ee['collision']['slope'];
if(0x0<this['bounciness']){
var _0xf49b78=this['vel']['x']*_0x1ef949['nx']+this['vel']['y']*_0x1ef949['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x1ef949['nx']*_0xf49b78)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x1ef949['ny']*_0xf49b78)*this['bounciness'];

}else _0xf49b78=(this['vel']['x']*_0x1ef949['x']+this['vel']['y']*_0x1ef949['y'])/(_0x1ef949['x']*_0x1ef949['x']+_0x1ef949['y']*_0x1ef949['y']),this['vel']['x']=_0x1ef949['x']*_0xf49b78,this['vel']['y']=_0x1ef949['y']*_0xf49b78,_0x1ef949=Math['atan2'](_0x1ef949['x'],_0x1ef949['y']),_0x1ef949>this['slopeStanding']['min']&&_0x1ef949<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x4181ee['pos']['x'],this['pos']['y']=_0x4181ee['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x47ac44){
for(var _0x35d0e6=0x0;
_0x35d0e6<this['length'];
++_0x35d0e6)if(this[_0x35d0e6]===_0x47ac44)return _0x35d0e6;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x2d68c3){
this['_tweens']['push'](_0x2d68c3);

},'remove':function(_0x361a6e){
_0x361a6e=this['_tweens']['indexOf'](_0x361a6e),-0x1!==_0x361a6e&&this['_tweens']['splice'](_0x361a6e,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x42e0c3=0x0,_0x3e150b=null;
_0x42e0c3<this['_tweens']['length'];
)_0x3e150b=this['_tweens'][_0x42e0c3],_0x3e150b['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x3e150b),_0x3e150b['pause']()),_0x42e0c3++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x53ad6d=0x0;
_0x53ad6d<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x53ad6d]['resume'](),_0x53ad6d++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x5bd150,_0x1c19d9){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x12cea0=0x0;
for(_0x5bd150=void 0x0!==_0x5bd150?_0x5bd150:ig['game']['tweens']['now']();
_0x12cea0<this['_tweens']['length'];
)this['_tweens'][_0x12cea0]['update'](_0x5bd150)||_0x1c19d9?_0x12cea0++:this['_tweens']['splice'](_0x12cea0,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x2c5ee0){
this['_object']=_0x2c5ee0;

},'to':function(_0x42411f,_0x57d0be){
return this['_valuesEnd']=_0x42411f,void 0x0!==_0x57d0be&&(this['_duration']=_0x57d0be),this;

},'start':function(_0x3a77ff){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x3a77ff?_0x3a77ff:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x4568bb in this['_valuesEnd']){
if(this['_valuesEnd'][_0x4568bb]instanceof Array){
if(0x0===this['_valuesEnd'][_0x4568bb]['length'])continue;
this['_valuesEnd'][_0x4568bb]=[this['_object'][_0x4568bb]]['concat'](this['_valuesEnd'][_0x4568bb]);

}void 0x0!==this['_object'][_0x4568bb]&&(this['_valuesStart'][_0x4568bb]=this['_object'][_0x4568bb],!0x1===this['_valuesStart'][_0x4568bb]instanceof Array&&(this['_valuesStart'][_0x4568bb]*=0x1),this['_valuesStartRepeat'][_0x4568bb]=this['_valuesStart'][_0x4568bb]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x5a2169=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x5a2169,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x388056=0x0,_0x2ae94f=this['_chainedTweens']['length'];
_0x388056<_0x2ae94f;
_0x388056++)this['_chainedTweens'][_0x388056]['stop']();

},'delay':function(_0x5ca61f){
return this['_delayTime']=_0x5ca61f,this;

},'repeat':function(_0x4d293e){
return this['_repeat']=_0x4d293e,this;

},'repeatDelay':function(_0x3310f9){
return this['_repeatDelayTime']=_0x3310f9,this;

},'yoyo':function(_0x3f8ded){
return this['_yoyo']=_0x3f8ded,this;

},'easing':function(_0x3f6c73){
return this['_easingFunction']=_0x3f6c73,this;

},'interpolation':function(_0x591338){
return this['_interpolationFunction']=_0x591338,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0xf5775f){
return this['_onStartCallback']=_0xf5775f,this;

},'onUpdate':function(_0x1921ba){
return this['_onUpdateCallback']=_0x1921ba,this;

},'onComplete':function(_0x58815f){
return this['_onCompleteCallback']=_0x58815f,this;

},'onStop':function(_0x129374){
return this['_onStopCallback']=_0x129374,this;

},'onPause':function(_0x55114b){
return this['_onPauseCallback']=_0x55114b,this;

},'onResume':function(_0x387336){
return this['_onResumeCallback']=_0x387336,this;

},'update':function(_0x58fab3){
var _0x4d8f70,_0x181df1,_0x1095a2;
if(_0x58fab3<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x181df1=(_0x58fab3-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x181df1=0x1<_0x181df1?0x1:_0x181df1,_0x1095a2=this['_easingFunction'](_0x181df1);
for(_0x4d8f70 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x4d8f70]){
var _0x1a8597=this['_valuesStart'][_0x4d8f70]||0x0,_0x2108b4=this['_valuesEnd'][_0x4d8f70];
_0x2108b4 instanceof Array?this['_object'][_0x4d8f70]=this['_interpolationFunction'](_0x2108b4,_0x1095a2):('string'===typeof _0x2108b4&&(_0x2108b4='+'===_0x2108b4['charAt'](0x0)||'-'===_0x2108b4['charAt'](0x0)?_0x1a8597+parseFloat(_0x2108b4):parseFloat(_0x2108b4)),'number'===typeof _0x2108b4&&(this['_object'][_0x4d8f70]=_0x1a8597+(_0x2108b4-_0x1a8597)*_0x1095a2));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x1095a2);
if(0x1===_0x181df1){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x4d8f70 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x4d8f70]&&(this['_valuesStartRepeat'][_0x4d8f70]=_valuesStartRepeat[_0x4d8f70]+parseFloat(_valuesEnd[_0x4d8f70])),this['_yoyo']&&(_0x181df1=this['_valuesStartRepeat'][_0x4d8f70],this['_valuesStartRepeat'][_0x4d8f70]=this['_valuesEnd'][_0x4d8f70],this['_valuesEnd'][_0x4d8f70]=_0x181df1),this['_valuesStart'][_0x4d8f70]=this['_valuesStartRepeat'][_0x4d8f70];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x58fab3+this['_repeatDelayTime']:_0x58fab3+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x58fab3=0x0;
for(_0x4d8f70=this['_chainedTweens']['length'];
_0x58fab3<_0x4d8f70;
_0x58fab3++)this['_chainedTweens'][_0x58fab3]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x5889dc=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x3a6392,_0x4c9995){
var _0x3f89f3=_0x3a6392['length']-0x1,_0x6a16e1=_0x3f89f3*_0x4c9995,_0x37b4db=Math['floor'](_0x6a16e1),_0x334abc=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x4c9995?_0x334abc(_0x3a6392[0x0],_0x3a6392[0x1],_0x6a16e1):0x1<_0x4c9995?_0x334abc(_0x3a6392[_0x3f89f3],_0x3a6392[_0x3f89f3-0x1],_0x3f89f3-_0x6a16e1):_0x334abc(_0x3a6392[_0x37b4db],_0x3a6392[_0x37b4db+0x1>_0x3f89f3?_0x3f89f3:_0x37b4db+0x1],_0x6a16e1-_0x37b4db);

},'Bezier':function(_0x1b42c6,_0x36fa85){
for(var _0x594947=0x0,_0x70422b=_0x1b42c6['length']-0x1,_0x3c843c=Math['pow'],_0x101fbc=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x4e55fc=0x0;
_0x4e55fc<=_0x70422b;
_0x4e55fc++)_0x594947+=_0x3c843c(0x1-_0x36fa85,_0x70422b-_0x4e55fc)*_0x3c843c(_0x36fa85,_0x4e55fc)*_0x1b42c6[_0x4e55fc]*_0x101fbc(_0x70422b,_0x4e55fc);
return _0x594947;

},'CatmullRom':function(_0x2f2ce7,_0x2506c9){
var _0x34432e=_0x2f2ce7['length']-0x1,_0x4fcdf3=_0x34432e*_0x2506c9,_0x3c3b1f=Math['floor'](_0x4fcdf3),_0x25aa11=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x2f2ce7[0x0]===_0x2f2ce7[_0x34432e]?(0x0>_0x2506c9&&(_0x3c3b1f=Math['floor'](_0x4fcdf3=_0x34432e*(0x1+_0x2506c9))),_0x25aa11(_0x2f2ce7[(_0x3c3b1f-0x1+_0x34432e)%_0x34432e],_0x2f2ce7[_0x3c3b1f],_0x2f2ce7[(_0x3c3b1f+0x1)%_0x34432e],_0x2f2ce7[(_0x3c3b1f+0x2)%_0x34432e],_0x4fcdf3-_0x3c3b1f)):0x0>_0x2506c9?_0x2f2ce7[0x0]-(_0x25aa11(_0x2f2ce7[0x0],_0x2f2ce7[0x0],_0x2f2ce7[0x1],_0x2f2ce7[0x1],-_0x4fcdf3)-_0x2f2ce7[0x0]):0x1<_0x2506c9?_0x2f2ce7[_0x34432e]-(_0x25aa11(_0x2f2ce7[_0x34432e],_0x2f2ce7[_0x34432e],_0x2f2ce7[_0x34432e-0x1],_0x2f2ce7[_0x34432e-0x1],_0x4fcdf3-_0x34432e)-_0x2f2ce7[_0x34432e]):_0x25aa11(_0x2f2ce7[_0x3c3b1f?_0x3c3b1f-0x1:0x0],_0x2f2ce7[_0x3c3b1f],_0x2f2ce7[_0x34432e<_0x3c3b1f+0x1?_0x34432e:_0x3c3b1f+0x1],_0x2f2ce7[_0x34432e<_0x3c3b1f+0x2?_0x34432e:_0x3c3b1f+0x2],_0x4fcdf3-_0x3c3b1f);

},'Utils':{
'Linear':function(_0x4dfb9a,_0x4d3926,_0x4e664d){
return(_0x4d3926-_0x4dfb9a)*_0x4e664d+_0x4dfb9a;

},'Bernstein':function(_0xcd6539,_0x8c55f4){
var _0x518737=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x518737(_0xcd6539)/_0x518737(_0x8c55f4)/_0x518737(_0xcd6539-_0x8c55f4);

},'Factorial':function(_0x7dddb3){
var _0x185fe1=0x1;
if(_0x5889dc[_0x7dddb3])return _0x5889dc[_0x7dddb3];
for(var _0x49d0cf=_0x7dddb3;
0x1<_0x49d0cf;
_0x49d0cf--)_0x185fe1*=_0x49d0cf;
return _0x5889dc[_0x7dddb3]=_0x185fe1;

},'CatmullRom':function(_0x1ba1da,_0x4f7531,_0x5e8039,_0x167ce0,_0x1b8948){
_0x1ba1da=0.5*(_0x5e8039-_0x1ba1da),_0x167ce0=0.5*(_0x167ce0-_0x4f7531);
var _0x1a2379=_0x1b8948*_0x1b8948;
return(0x2*_0x4f7531-0x2*_0x5e8039+_0x1ba1da+_0x167ce0)*_0x1b8948*_0x1a2379+(-0x3*_0x4f7531+0x3*_0x5e8039-0x2*_0x1ba1da-_0x167ce0)*_0x1a2379+_0x1ba1da*_0x1b8948+_0x4f7531;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x33237a=getQueryVariable('webview');
if(_0x33237a)switch(_0x33237a){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x33237a=getQueryVariable('debug'))switch(_0x33237a){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x5ce9e9,_0x260fbf){
this['game']=_0x5ce9e9,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x260fbf);

},'loadLevel':function(_0x33b505){
for(var _0x28af69 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x18df51=ig['domHandler']['getElementById']('#'+_0x28af69);
ig['domHandler']['hide'](_0x18df51);

}return this['currentLevel']=_0x33b505,this['game']['loadLevel'](this['levels'][_0x33b505]),!0x0;

},'loadLevelWithoutEntities':function(_0x25be96){
return this['currentLevel']=_0x25be96,this['game']['loadLevelWithoutEntities'](this['levels'][_0x25be96]),!0x0;

},'append':function(_0x5ce622){
return newLevels=[],'object'===typeof _0x5ce622?(_0x5ce622['constructor']===[]['constructor']?newLevels=_0x5ce622:newLevels[0x0]=_0x5ce622,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x36fbb6){
var _0x5791dc=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x36fbb6&&(_0x5791dc=i);
return 0x0<=_0x5791dc?this['loadLevel'](_0x5791dc):!0x1;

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

},'isSet':function(_0x1d7312){
return null!==this['get'](_0x1d7312);

},'initUnset':function(_0x57fe6b,_0x2d61df){
null===this['get'](_0x57fe6b)&&this['set'](_0x57fe6b,_0x2d61df);

},'get':function(_0x527e79){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x527e79));

}catch(_0x10ffdc){
return window['localStorage']['getItem'](_0x527e79);

}
},'getInt':function(_0x2b70a5){
return~~this['get'](_0x2b70a5);

},'getFloat':function(_0x3023f6){
return parseFloat(this['get'](_0x3023f6));

},'getBool':function(_0x33ad5a){
return!!this['get'](_0x33ad5a);

},'key':function(_0xae1c78){
return this['isCapable']()?window['localStorage']['key'](_0xae1c78):null;

},'set':function(_0x112720,_0x446a09){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x112720,JSON['stringify'](_0x446a09));

}catch(_0x37991f){
console['log'](_0x37991f);

}
},'setHighest':function(_0x4c7250,_0x2c34aa){
_0x2c34aa>this['getFloat'](_0x4c7250)&&this['set'](_0x4c7250,_0x2c34aa);

},'remove':function(_0x77bee4){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x77bee4);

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

}catch(_0x4c4711){

}
},'requestFullscreen':function(){
var _0x3dcabb=document['documentElement'];
_0x3dcabb['requestFullscreen']?_0x3dcabb['requestFullscreen']():_0x3dcabb['webkitRequestFullscreen']?_0x3dcabb['webkitRequestFullscreen']():_0x3dcabb['mozRequestFullScreen']?_0x3dcabb['mozRequestFullScreen']():_0x3dcabb['msRequestFullscreen']?_0x3dcabb['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x51c4af){
var _0x39d320=ig['Fullscreen']['divs'],_0x412385;
for(_0x412385 in _0x39d320)_0x39d320=ig['domHandler']['getElementById']('#'+_0x412385),ig['domHandler']['hide'](_0x39d320);
return this['parent'](_0x51c4af);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x43f6d4=ig['Fullscreen']['divs'],_0x135ae8;
for(_0x135ae8 in _0x43f6d4){
var _0x3c5cfe=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x77b40a=ig['domHandler']['getElementById']('#'+_0x135ae8),_0x269b89=_0x43f6d4[_0x135ae8]['entity_pos_x'],_0xaeadd6=_0x43f6d4[_0x135ae8]['entity_pos_y'],_0x2a92fd=_0x43f6d4[_0x135ae8]['width'],_0x1d7f63=_0x43f6d4[_0x135ae8]['height'],_0x559e33=ig['domHandler']['getElementById']('#canvas'),_0x1a2048=ig['domHandler']['getOffsets'](_0x559e33);
ig['ua']['mobile']?(_0x559e33=_0x1a2048['left'],_0x1a2048=_0x1a2048['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x269b89=Math['floor'](_0x559e33+_0x269b89*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xaeadd6=Math['floor'](_0x1a2048+_0xaeadd6*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x2a92fd=Math['floor'](_0x2a92fd*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1d7f63=Math['floor'](_0x1d7f63*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x269b89=Math['floor'](_0x269b89*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xaeadd6=Math['floor'](_0xaeadd6*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2a92fd=Math['floor'](_0x2a92fd*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1d7f63=Math['floor'](_0x1d7f63*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x559e33=_0x1a2048['left'],_0x1a2048=_0x1a2048['top'],_0x269b89=Math['floor'](_0x559e33+_0x269b89*_0x3c5cfe)+'px',_0xaeadd6=Math['floor'](_0x1a2048+_0xaeadd6*_0x3c5cfe)+'px',_0x2a92fd=Math['floor'](_0x2a92fd*_0x3c5cfe)+'px',_0x1d7f63=Math['floor'](_0x1d7f63*_0x3c5cfe)+'px'),ig['domHandler']['css'](_0x77b40a,{
'float':'left','position':'absolute','left':_0x269b89,'top':_0xaeadd6,'width':_0x2a92fd,'height':_0x1d7f63,'z-index':0x3
}),_0x43f6d4[_0x135ae8]['font-size']&&ig['domHandler']['css'](_0x77b40a,{
'font-size':_0x43f6d4[_0x135ae8]['font-size']*_0x3c5cfe+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x4e5a7e,_0xc10a3b,_0x21c8ca){
this['parent'](_0x4e5a7e,_0xc10a3b,_0x21c8ca),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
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
var _0x950774=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x950774?(ig['domHandler']['show'](_0x950774),ig['domHandler']['attr'](_0x950774,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x15db62,_0x2afc27){
_0x15db62=this['pos']['x'],_0x2afc27=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']===_0x15db62&&this['prevPos']['y']===_0x2afc27)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x15db62,this['prevPos']['y']=_0x2afc27);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x8945d3=this['identifier'],_0x5edf6e=this['invisImagePath'],_0x46fe16=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x46fe16,'id',_0x8945d3),ig['domHandler']['attr'](_0x46fe16,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x153779=ig['domHandler']['create']('a'),_0x5a76d5=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x5a76d5,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x5a76d5,'src',_0x5edf6e),_0x5edf6e=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x4906bb=ig['domHandler']['getElementById']('#canvas'),_0x4906bb=ig['domHandler']['getOffsets'](_0x4906bb),_0x9d3e35=_0x4906bb['left'],_0xe4eb3f=_0x4906bb['top'];
console['log'](_0x4906bb['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x4906bb=Math['floor'](_0x9d3e35+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xe4eb3f=Math['floor'](_0xe4eb3f+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x9d3e35=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5edf6e=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x4906bb=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xe4eb3f=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x9d3e35=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5edf6e=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x4906bb=ig['domHandler']['getElementById']('#canvas'),_0x4906bb=ig['domHandler']['getOffsets'](_0x4906bb),_0x9d3e35=_0x4906bb['left'],_0xe4eb3f=_0x4906bb['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x4906bb=Math['floor'](_0x9d3e35+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xe4eb3f=Math['floor'](_0xe4eb3f+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x9d3e35=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5edf6e=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x4906bb=Math['floor'](_0x9d3e35+this['pos']['x']*_0x5edf6e)+'px',_0xe4eb3f=Math['floor'](_0xe4eb3f+this['pos']['y']*_0x5edf6e)+'px',_0x9d3e35=Math['floor'](this['size']['x']*_0x5edf6e)+'px',_0x5edf6e=Math['floor'](this['size']['y']*_0x5edf6e)+'px');
ig['domHandler']['css'](_0x46fe16,{
'float':'left','position':'absolute','left':_0x4906bb,'top':_0xe4eb3f,'width':_0x9d3e35,'height':_0x5edf6e,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x46fe16,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x153779,_0x5a76d5),ig['domHandler']['appendChild'](_0x46fe16,_0x153779),ig['domHandler']['appendToBody'](_0x46fe16),ig['Fullscreen']['divs'][_0x8945d3]={

},ig['Fullscreen']['divs'][_0x8945d3]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x8945d3]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x8945d3]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x8945d3]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x4d9d6,_0x4c14a4,_0xf2110f){
switch(_0xf2110f){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x4d9d6,_0x4c14a4);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x4d9d6,_0x4c14a4);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x4d9d6,_0x4c14a4);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x4d9d6,_0x4c14a4);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x4d9d6,_0x4c14a4);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x4d9d6,_0x4c14a4);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x4d9d6,_0x4c14a4);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x4d9d6,_0x4c14a4);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x4d9d6,_0x4c14a4);
default:return this['toAnchorDefault'](_0x4d9d6,_0x4c14a4);

}
},'toAnchorDefault':function(_0x2c562b,_0x54d268){
return{
'x':_0x2c562b+(this['width']-this['originalWidth'])/0x2,'y':_0x54d268+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x1a054f,_0x5e2d52){
return{
'x':_0x1a054f+this['halfWidth'],'y':_0x5e2d52+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x14f1a4,_0xa02410){
return{
'x':_0x14f1a4,'y':_0xa02410+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x114820,_0x3c527e){
return{
'x':_0x114820+this['halfWidth'],'y':_0x3c527e
};

},'toAnchorRightMiddle':function(_0x46607a,_0x2c945a){
return{
'x':_0x46607a+this['width'],'y':_0x2c945a+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x7ed7c,_0x5dd7cc){
return{
'x':_0x7ed7c+this['halfWidth'],'y':_0x5dd7cc+this['height']
};

},'toAnchorTopLeft':function(_0x3df1a2,_0x595054){
return{
'x':_0x3df1a2,'y':_0x595054
};

},'toAnchorBottomLeft':function(_0x730992,_0x2be727){
return{
'x':_0x730992,'y':_0x2be727+this['height']
};

},'toAnchorTopRight':function(_0x54d223,_0x5a0d22){
return{
'x':_0x54d223+this['width'],'y':_0x5a0d22
};

},'toAnchorBottomRight':function(_0x4141c7,_0x2ddd7b){
return{
'x':_0x4141c7+this['width'],'y':_0x2ddd7b+this['height']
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

},'drawScaledImage':function(_0x540b75,_0x365144,_0x48675a,_0x35ac3f,_0xdecf2c,_0x49d370,_0x40e13c){
_0x49d370||(_0x49d370=0x0),_0x40e13c||(_0x40e13c=0x0);
var _0x11ac63=ig['system']['context'];
_0x11ac63['save'](),_0x11ac63['translate'](_0x365144,_0x48675a),(0x1!=_0x35ac3f||0x1!=_0xdecf2c)&&_0x11ac63['scale'](_0x35ac3f,_0xdecf2c),_0x540b75['draw'](-_0x540b75['width']*_0x49d370,-_0x540b75['height']*_0x40e13c),_0x11ac63['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
console['log']('Responsive\x20Plugin\x201.4'),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x3c4338=window['innerWidth'],_0x59681f=window['innerHeight'],_0x1bd1fa=_0x3c4338/_0x59681f,_0x3be1a6=this['originalResolution']['x']/this['originalResolution']['y'],_0x1e117f=0x0,_0x463331=0x0;
this['windowSize']=new Vector2(_0x3c4338,_0x59681f),_0x1bd1fa<_0x3be1a6?(_0x1e117f=this['originalResolution']['x'],_0x463331=_0x1e117f/_0x1bd1fa,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x463331/this['originalResolution']['y']):(_0x463331=this['originalResolution']['y'],_0x1e117f=_0x463331*_0x1bd1fa,ig['responsive']['scaleX']=_0x1e117f/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x3c4338/_0x1e117f,_0x59681f/_0x463331),this['desktop']['actualResolution']=new Vector2(_0x1e117f,_0x463331),this['mobile']['actualResolution']=new Vector2(_0x1e117f,_0x463331),this['desktop']['actualSize']=new Vector2(_0x3c4338,_0x59681f),this['mobile']['actualSize']=new Vector2(_0x3c4338,_0x59681f),ig['responsive']['width']=_0x1e117f,ig['responsive']['height']=_0x463331,ig['responsive']['halfWidth']=_0x1e117f/0x2,ig['responsive']['halfHeight']=_0x463331/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x50e401=0x0;
_0x50e401<this['coreDivsToResize']['length'];
_0x50e401++){
var _0x22fb77=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x50e401]),_0x1dc414=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x462c72=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x1dc414&&(_0x1dc414=0x0),0x0>_0x462c72&&(_0x462c72=0x0),ig['domHandler']['resizeOffset'](_0x22fb77,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x1dc414,_0x462c72);

}for(var _0x2d5b6f in this['adsToResize'])_0x50e401=ig['domHandler']['getElementById']('#'+_0x2d5b6f),_0x22fb77=ig['domHandler']['getElementById']('#'+_0x2d5b6f+'-Box'),_0x1dc414=(window['innerWidth']-this['adsToResize'][_0x2d5b6f]['box-width'])/0x2+'px',_0x462c72=(window['innerHeight']-this['adsToResize'][_0x2d5b6f]['box-height'])/0x2+'px',_0x50e401&&ig['domHandler']['css'](_0x50e401,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x22fb77&&ig['domHandler']['css'](_0x22fb77,{
'left':_0x1dc414,'top':_0x462c72
});
_0x50e401=ig['domHandler']['getElementById']('#canvas'),_0x22fb77=ig['domHandler']['getOffsets'](_0x50e401),_0x50e401=_0x22fb77['left'],_0x22fb77=_0x22fb77['top'],_0x1dc414=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x2d5b6f in this['dynamicClickableEntityDivs'])_0x462c72=ig['domHandler']['getElementById']('#'+_0x2d5b6f),ig['domHandler']['css'](_0x462c72,{
'float':'left','position':'absolute','left':Math['floor'](_0x50e401+this['dynamicClickableEntityDivs'][_0x2d5b6f]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x22fb77+this['dynamicClickableEntityDivs'][_0x2d5b6f]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x2d5b6f]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x2d5b6f]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x2d5b6f]['font-size']&&ig['domHandler']['css'](_0x462c72,{
'font-size':this['dynamicClickableEntityDivs'][_0x2d5b6f]['font-size']*_0x1dc414+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),('undefined'!==typeof BABYLON||window['BABYLON'])&&this['resizeBabylon'](),ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x44892f=window['innerWidth'],_0xdeceb2=window['innerHeight'],_0x3fb64d=_0x44892f/_0xdeceb2,_0x1a97e4=ig['responsive']['originalWidth'],_0x22d9b4=ig['responsive']['originalHeight'],_0x1bc5f4=_0x1a97e4/_0x22d9b4,_0x1bfa49=Math['max'](_0x1a97e4,_0x22d9b4);
ig['ua']['mobile']&&(_0x1bfa49=0x280),minSize=Math['min'](_0x1a97e4,_0x22d9b4),_0x3fb64d>_0x1bc5f4?(_0xdeceb2>_0x22d9b4&&(_0xdeceb2=_0x22d9b4),_0x44892f=Math['floor'](window['innerWidth']/window['innerHeight']*_0xdeceb2),_0x44892f>_0x1bfa49&&(_0x44892f=_0x1bfa49),_0xdeceb2=Math['floor'](window['innerHeight']/window['innerWidth']*_0x44892f)):(_0x44892f>_0x1a97e4&&(_0x44892f=_0x1a97e4),_0xdeceb2=Math['floor'](window['innerHeight']/window['innerWidth']*_0x44892f),_0xdeceb2>_0x1bfa49&&(_0xdeceb2=_0x1bfa49),_0x44892f=Math['floor'](window['innerWidth']/window['innerHeight']*_0xdeceb2)),_0x1a97e4=_0x3fb64d=0x1,window['innerWidth']>_0x1bfa49&&(_0x3fb64d=window['innerWidth']/_0x1bfa49),window['innerHeight']>_0x1bfa49&&(_0x1a97e4=window['innerHeight']/_0x1bfa49),wgl['system']['engine']['setSize'](_0x44892f,_0xdeceb2),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x3fb64d,_0x1a97e4)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x1bfa49&&(ig['gameScene']['zoomFactor']=_0x1bfa49/minSize),ig['wglW']=_0x44892f,ig['wglH']=_0xdeceb2,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x456808,_0x2e6235,_0x16a1f5){
this['parent'](_0x456808,_0x2e6235,_0x16a1f5),!this['anchorType']&&!_0x16a1f5['anchorType']&&(this['anchorType']='none'),this['anchoredPositionX']=_0x456808,this['anchoredPositionY']=_0x2e6235;

},'setAnchoredPosition':function(_0x41e9cc,_0x26275e,_0x33779f){
_0x33779f||(_0x33779f='default'),this['anchorType']=_0x33779f,this['anchoredPositionX']=_0x41e9cc,this['anchoredPositionY']=_0x26275e;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0xf78338=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0xf78338['x'],this['pos']['y']=_0xf78338['y'];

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
},'init':function(_0x47080b,_0x102935,_0x3985d5){
this['parent'](_0x47080b,_0x102935,_0x3985d5),this['_offset']['x']=this['offset']['x'],this['_offset']['y']=this['offset']['y'],this['_size']['x']=this['size']['x'],this['_size']['y']=this['size']['y'],this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x1da86d=ig['system']['context'];
_0x1da86d['save'](),this['centeredScale']?(_0x1da86d['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x'])+this['_size']['x']/0x2,ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])+this['_size']['y']/0x2),_0x1da86d['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](-this['_size']['x']/0x2,-this['_size']['y']/0x2)):(_0x1da86d['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x1da86d['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0)),_0x1da86d['restore']();

},'setScale':function(_0x383b27,_0x1ca24c){
var _0x4fc267=this['size']['x'],_0x53e92c=this['size']['y'];
this['scale']['x']=_0x383b27||this['scale']['x'],this['scale']['y']=_0x1ca24c||this['scale']['y'],this['_scale']['x']=this['scale']['x']/ ig['system']['scale'],this['_scale']['y']=this['scale']['y']/ ig['system']['scale'],this['offset']['x']=this['_offset']['x']*this['_scale']['x'],this['offset']['y']=this['_offset']['y']*this['_scale']['y'],this['size']['x']=this['_size']['x']*this['_scale']['x'],this['size']['y']=this['_size']['y']*this['_scale']['y'],this['pos']['x']+=(_0x4fc267-this['size']['x'])/0x2,this['pos']['y']+=(_0x53e92c-this['size']['y'])/0x2;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x22238f,_0x175829,_0x2844f8){
this['parent'](_0x22238f,_0x175829,_0x2844f8),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x22238f=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x175829=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x22238f['chain'](_0x175829),_0x22238f['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x2f8b2b){
for(k in dynamicClickableEntityDivs)if(k==_0x2f8b2b)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x279c4a,_0x7a5852,_0x3071d4){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x279c4a)?(ig['game']['showOverlay']([_0x279c4a]),$('#'+_0x279c4a)['find']('[href]')['attr']('href',_0x7a5852)):this['createClickableOutboundLayer'](_0x279c4a,_0x7a5852,'media/graphics/misc/invisible.png',_0x3071d4));

},'createClickableOutboundLayer':function(_0x20cdb8,_0x322d77,_0x1b1bc8,_0x3084a6){
var _0x65a0e6=ig['$new']('div');
_0x65a0e6['id']=_0x20cdb8,document['body']['appendChild'](_0x65a0e6),_0x65a0e6=$('#'+_0x65a0e6['id']),_0x65a0e6['css']('float','left'),_0x65a0e6['css']('position','absolute');
if(ig['ua']['mobile']){
var _0xc4f765=window['innerHeight']/mobileHeight,_0x150e44=window['innerWidth']/mobileWidth;
_0x65a0e6['css']('left',this['pos']['x']*_0x150e44),_0x65a0e6['css']('top',this['pos']['y']*_0xc4f765),_0x65a0e6['css']('width',this['size']['x']*_0x150e44),_0x65a0e6['css']('height',this['size']['y']*_0xc4f765);

}else _0xc4f765=w/0x2-destW/0x2,_0x150e44=h/0x2-destH/0x2,console['log'](_0xc4f765,_0x150e44),_0x65a0e6['css']('left',_0xc4f765+this['pos']['x']*multiplier),_0x65a0e6['css']('top',_0x150e44+this['pos']['y']*multiplier),_0x65a0e6['css']('width',this['size']['x']*multiplier),_0x65a0e6['css']('height',this['size']['y']*multiplier);
_0x3084a6?_0x65a0e6['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x322d77+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1b1bc8+'\x27></a>'):_0x65a0e6['html']('<a\x20href=\x27'+_0x322d77+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1b1bc8+'\x27></a>'),dynamicClickableEntityDivs[_0x20cdb8]={

},dynamicClickableEntityDivs[_0x20cdb8]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x20cdb8]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x20cdb8]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x20cdb8]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x37ddc0,_0xa592e4,_0x2d98c4){
this['parent'](_0x37ddc0,_0xa592e4,_0x2d98c4),!ig['global']['wm']&&!isNaN(_0x2d98c4['zIndex'])&&(this['zIndex']=_0x2d98c4['zIndex']),_0x37ddc0=Math['floor'](0x100*Math['random']()),_0xa592e4=Math['floor'](0x100*Math['random']()),_0x2d98c4=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x37ddc0+','+_0x2d98c4+','+_0xa592e4+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x29072c){
this['pos']=new Vector2(_0x29072c['pos']['x'],_0x29072c['pos']['y']),this['size']=new Vector2(_0x29072c['size']['x'],_0x29072c['size']['y']);
var _0x55a938='more-games',_0x39c9c3='www.google.com',_0x5a28e2=!0x1;
_0x29072c['div_layer_name']&&(_0x55a938=_0x29072c['div_layer_name']),_0x29072c['link']&&(_0x39c9c3=_0x29072c['link']),_0x29072c['newWindow']&&(_0x5a28e2=_0x29072c['newWindow']),this['createClickableLayer'](_0x55a938,_0x39c9c3,_0x5a28e2);

},'createClickableLayer':function(_0x2ba826,_0x56ac0e,_0x339b3a){
this['identifier']=_0x2ba826;
var _0x3f4ca2=ig['domHandler']['getElementById']('#'+_0x2ba826);
_0x3f4ca2?(ig['domHandler']['show'](_0x3f4ca2),ig['domHandler']['attr'](_0x3f4ca2,'href',_0x56ac0e)):this['createClickableOutboundLayer'](_0x2ba826,_0x56ac0e,this['invisImagePath'],_0x339b3a);

},'update':function(_0x28b45a,_0x1d66cc){
this['pos']['x']==_0x28b45a&&this['pos']['y']==_0x1d66cc||(this['pos']['x']=_0x28b45a,this['pos']['y']=_0x1d66cc,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x290421,_0x27c6de,_0x344d7c,_0x12eac3){
var _0x24ec4d=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x24ec4d,'id',_0x290421);
var _0x594906=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x24ec4d,'mousedown',function(_0x536731){
_0x536731['preventDefault']();

}),_0x12eac3?(ig['domHandler']['attr'](_0x594906,'href',_0x27c6de),ig['domHandler']['attr'](_0x594906,'target','_blank')):ig['domHandler']['attr'](_0x594906,'href',_0x27c6de),_0x27c6de=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x27c6de,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x27c6de,'src',_0x344d7c),_0x344d7c=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x12eac3=ig['domHandler']['getElementById']('#canvas'),_0x12eac3=ig['domHandler']['getOffsets'](_0x12eac3);
var _0x524b6a=_0x12eac3['left'],_0x280104=_0x12eac3['top'];
console['log'](_0x12eac3['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x12eac3=Math['floor'](_0x524b6a+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x280104=Math['floor'](_0x280104+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x524b6a=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x344d7c=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x12eac3=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x280104=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x524b6a=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x344d7c=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x12eac3=ig['domHandler']['getElementById']('#canvas'),_0x12eac3=ig['domHandler']['getOffsets'](_0x12eac3),_0x524b6a=_0x12eac3['left'],_0x280104=_0x12eac3['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x12eac3=Math['floor'](_0x524b6a+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x280104=Math['floor'](_0x280104+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x524b6a=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x344d7c=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x12eac3=Math['floor'](_0x524b6a+this['pos']['x']*_0x344d7c)+'px',_0x280104=Math['floor'](_0x280104+this['pos']['y']*_0x344d7c)+'px',_0x524b6a=Math['floor'](this['size']['x']*_0x344d7c)+'px',_0x344d7c=Math['floor'](this['size']['y']*_0x344d7c)+'px');
ig['domHandler']['css'](_0x24ec4d,{
'float':'left','position':'absolute','left':_0x12eac3,'top':_0x280104,'width':_0x524b6a,'height':_0x344d7c,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x24ec4d,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x594906,_0x27c6de),ig['domHandler']['appendChild'](_0x24ec4d,_0x594906),ig['domHandler']['appendToBody'](_0x24ec4d),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x290421]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x290421]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x290421]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x290421]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x290421]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x4e72c0,_0x427d20,_0x148cdc){
this['parent'](_0x4e72c0,_0x427d20,_0x148cdc);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x148cdc&&_0x148cdc['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x148cdc['div_layer_name']?_0x148cdc['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x3aea43=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x3aea43);

},'hide':function(){
var _0x25bb5b=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x25bb5b);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x7c191c,_0x29f99b,_0x3f2833){
this['parent'](_0x7c191c,_0x29f99b,_0x3f2833);
if(_0x3f2833)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x7c191c=_0x3f2833['div_layer_name'],console['log']('settings.centralize:',_0x3f2833['centralize']),_0x3f2833['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x7c191c='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x7c191c,'centralize':centralize
});

}catch(_0x3877a1){
console['log'](_0x3877a1);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/game/moregames-button.png',0x9b,0x9b),'size':{
'x':0x9b,'y':0x9b
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0xfc776e,_0x4c4bd9,_0x11c463){
this['parent'](_0xfc776e,_0x4c4bd9,_0x11c463),ig['global']['wm']||(this['div_layer_name']=_0x11c463['div_layer_name']?_0x11c463['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent'](),this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x3e4023=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x3e4023&&ig['domHandler']['show'](_0x3e4023);

},'hide':function(){
var _0x1f8f17=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x1f8f17&&ig['domHandler']['hide'](_0x1f8f17);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x399ffd){
this['objectArray']['push'](_0x399ffd);

},'clickObject':function(_0x276b7a){
this['isFirstPressed']&&'function'==typeof _0x276b7a['clicked']&&(_0x276b7a['clicked'](),this['addToClickedObjectList'](_0x276b7a)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x276b7a['clicking']&&_0x276b7a['clicking'](),this['isReleased']&&'function'==typeof _0x276b7a['released']&&(_0x276b7a['released'](),this['removeFromClickedObjectList'](_0x276b7a));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x2d9a2c=null,_0x437f08=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x437f08&&(_0x437f08=this['objectArray'][a]['zIndex'],_0x2d9a2c=this['objectArray'][a]);
if(null!=_0x2d9a2c)null!=this['hoveringItem']?this['hoveringItem']!=_0x2d9a2c&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x2d9a2c['over']&&_0x2d9a2c['over']()):'function'==typeof _0x2d9a2c['over']&&_0x2d9a2c['over'](),this['hoveringItem']=_0x2d9a2c,this['clickObject'](_0x2d9a2c),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x2d9a2c=0x0;
_0x2d9a2c<this['clickedObjectList']['length'];
_0x2d9a2c++)_0x437f08=this['clickedObjectList'][_0x2d9a2c],'function'==typeof _0x437f08['releasedOutside']&&_0x437f08['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0xe2dd17){
this['clickedObjectList']['push'](_0xe2dd17);

},'removeFromClickedObjectList':function(_0x41d04c){
for(var _0x3f547c=[],_0x13cfaf=0x0;
_0x13cfaf<this['clickedObjectList']['length'];
_0x13cfaf++){
var _0x396f28=this['clickedObjectList'][_0x13cfaf];
_0x396f28!=_0x41d04c&&_0x3f547c['push'](_0x396f28);

}this['clickedObjectList']=_0x3f547c;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x3da65c,_0x2fa1b2,_0x2a5348){
this['parent'](_0x3da65c,_0x2fa1b2,_0x2a5348);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x5c1049,_0x414037,_0x475670){
this['parent'](_0x5c1049,_0x414037,_0x475670),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x5b3893){
for(k in dynamicClickableEntityDivs)if(k==_0x5b3893)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x42a3d0,_0x324a0d,_0x2c9609){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x42a3d0)?(ig['game']['showOverlay']([_0x42a3d0]),$('#'+_0x42a3d0)['find']('[href]')['attr']('href',_0x324a0d)):this['createClickableOutboundLayer'](_0x42a3d0,_0x324a0d,'media/graphics/misc/invisible.png',_0x2c9609));

},'createClickableOutboundLayer':function(_0x1dde9c,_0x88a00f,_0x1a232d,_0x431cbb){
var _0x1aebb0=ig['$new']('div');
_0x1aebb0['id']=_0x1dde9c,document['body']['appendChild'](_0x1aebb0),$('#'+_0x1aebb0['id'])['css']('float','left'),$('#'+_0x1aebb0['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x1aebb0['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x1aebb0['id'])['css']('position','absolute');
var _0x4b2526=w/0x2-destW/0x2,_0x1dc5c7=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x1aebb0['id'])['css']('left',this['pos']['x']),$('#'+_0x1aebb0['id'])['css']('top',this['pos']['y'])):($('#'+_0x1aebb0['id'])['css']('left',_0x4b2526+this['pos']['x']*multiplier),$('#'+_0x1aebb0['id'])['css']('top',_0x1dc5c7+this['pos']['y']*multiplier)),_0x431cbb?$('#'+_0x1aebb0['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x88a00f+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1a232d+'\x27></a>'):$('#'+_0x1aebb0['id'])['html']('<a\x20href=\x27'+_0x88a00f+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1a232d+'\x27></a>'),dynamicClickableEntityDivs[_0x1dde9c]={

},dynamicClickableEntityDivs[_0x1dde9c]['width']=$('#'+_0x1aebb0['id'])['width'](),dynamicClickableEntityDivs[_0x1dde9c]['height']=$('#'+_0x1aebb0['id'])['height'](),dynamicClickableEntityDivs[_0x1dde9c]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x1dde9c]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x20180c=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x20180c['length'];
i++)_0x20180c[i]!=this&&(_0x20180c[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x2169a1=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x2169a1['length'];
i++)_0x2169a1[i]!=this&&(_0x2169a1[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x208939,_0x40cce6,_0x1d9af4){
this['parent'](_0x208939,_0x40cce6,_0x1d9af4),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x5386da,_0x4e70a9,_0xb903c5,_0xdbaea0,_0x33b623){
return _0x5386da={
'x':_0x4e70a9,'y':_0xb903c5,'width':_0xdbaea0,'height':_0x33b623,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x5386da
},this['objects']['push'](_0x5386da),_0x5386da;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x43a423=ig['system']['tick'];
_0x43a423>0x1/0x3c&&(_0x43a423=0x1/0x3c),this['updateLocalTween'](_0x43a423),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4f25b8){

}
},'addLocalDelayedCall':function(_0x542e44,_0x37ca9c){
this['addLocalTweenTo'](null,{

},_0x542e44,this['easeNone'],0x0,_0x37ca9c);

},'addLocalTweenTo':function(_0x3c28b6,_0xb35571,_0x7c870,_0x3e6ce1,_0x25f641,_0x2c7779){
'undefined'==typeof _0x25f641&&(_0x25f641=0x0),'undefined'==typeof _0x3e6ce1&&(_0x3e6ce1=this['easeNone']),'undefined'==typeof _0x2c7779&&(_0x2c7779=null),_0x7c870={
'obj':_0x3c28b6,'endProperties':_0xb35571,'duration':_0x7c870,'easing':_0x3e6ce1,'delay':_0x25f641,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x2c7779
};
for(var _0x35a913 in _0xb35571)Object['hasOwnProperty']['call'](_0xb35571,_0x35a913)&&(_0x7c870['startProperties'][_0x35a913]=_0x3c28b6[_0x35a913],_0x7c870['deltaProperties'][_0x35a913]=_0xb35571[_0x35a913]-_0x3c28b6[_0x35a913]);
this['localTweens']['push'](_0x7c870);

},'updateLocalTween':function(_0x204299){
for(var _0x4dedf1=0x0;
_0x4dedf1<this['localTweens']['length'];
_0x4dedf1++){
var _0x28f30c=this['localTweens'][_0x4dedf1];
if(0x0<_0x28f30c['delay'])_0x28f30c['delay']-=_0x204299;
else{
_0x28f30c['elapsed']+=_0x204299;
for(var _0x19e792 in _0x28f30c['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x28f30c['deltaProperties'],_0x19e792)){
var _0x38563c=_0x28f30c['deltaProperties'][_0x19e792],_0x43bc91=_0x28f30c['startProperties'][_0x19e792],_0x322618=_0x28f30c['easing'],_0x925fe0=_0x28f30c['elapsed']/_0x28f30c['duration'];
0x1<_0x925fe0&&(_0x925fe0=0x1),_0x925fe0=_0x322618(_0x925fe0),_0x28f30c['obj'][_0x19e792]=_0x43bc91+_0x38563c*_0x925fe0;

}if(_0x28f30c['elapsed']>=_0x28f30c['duration']&&(this['localTweens']['splice'](_0x4dedf1,0x1),_0x4dedf1--,_0x28f30c['onComplete']))_0x28f30c['onComplete']();

}
}
},'quadOut':function(_0x25378f){
return-_0x25378f*(_0x25378f-0x2);

},'quartOut':function(_0x22f95f){
return-(--_0x22f95f*_0x22f95f*_0x22f95f*_0x22f95f-0x1);

},'backOut':function(_0x6b4dbe){
return(_0x6b4dbe-=0x1)*_0x6b4dbe*(2.70158*_0x6b4dbe+1.70158)+0x1;

},'easeNone':function(_0x590ea7){
return _0x590ea7;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x339783=ig['system']['context'];
_0x339783['fillStyle']='#ffffff',_0x339783['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x339783=0x0;
_0x339783<this['objects']['length'];
_0x339783++){
var _0x4c6b04=this['objects'][_0x339783];
0x1<_0x4c6b04['alpha']&&(_0x4c6b04['alpha']=0x1);
if(0x0!=_0x4c6b04['scaleX']&&0x0!=_0x4c6b04['scaleY']&&0x0<_0x4c6b04['alpha'])this[_0x4c6b04['drawFunctionName']](_0x4c6b04);

}
}
},'drawLogoShield':function(_0x100b5e){
this['logoCanvas']||(this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=Math['floor'](Math['max'](ig['system']['width'],ig['system']['height']))+0x1,this['logoCanvas']['height']=Math['floor'](Math['max'](ig['system']['width'],ig['system']['height']))+0x1);
var _0x2b0310=this['logoCanvas']['getContext']('2d'),_0xae37df=_0x100b5e['width']*_0x100b5e['scaleX'],_0x5f5311=_0x100b5e['height']*_0x100b5e['scaleY'],_0x590605=0x0,_0x3507f4=0x0;
_0x2b0310['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x2b0310['save'](),_0x2b0310['fillStyle']='#e35026',_0x2b0310['beginPath'](),_0x2b0310['moveTo'](_0x590605+0.06*_0xae37df,_0x3507f4),_0x2b0310['lineTo'](_0x590605+0.94*_0xae37df,_0x3507f4),_0x2b0310['lineTo'](_0x590605+0.86*_0xae37df,_0x3507f4+0.89*_0x5f5311),_0x2b0310['lineTo'](_0x590605+0.5*_0xae37df,_0x3507f4+_0x5f5311),_0x2b0310['lineTo'](_0x590605+0.14*_0xae37df,_0x3507f4+0.89*_0x5f5311),_0x2b0310['closePath'](),_0x2b0310['fill'](),_0x2b0310['fillStyle']='#ee652b',_0x2b0310['beginPath'](),_0x2b0310['moveTo'](_0x590605+0.5*_0xae37df,_0x3507f4+0.07*_0x5f5311),_0x2b0310['lineTo'](_0x590605+0.86*_0xae37df,_0x3507f4+0.07*_0x5f5311),_0x2b0310['lineTo'](_0x590605+0.79*_0xae37df,_0x3507f4+0.84*_0x5f5311),_0x2b0310['lineTo'](_0x590605+0.5*_0xae37df,_0x3507f4+0.92*_0x5f5311),_0x2b0310['closePath'](),_0x2b0310['fill'](),_0x2b0310['restore'](),_0x590605=ig['system']['width']/0x2+_0x100b5e['x']-_0xae37df/0x2,_0x3507f4=ig['system']['height']/0x2+_0x100b5e['y']-_0x5f5311/0x2,_0x2b0310=ig['system']['context'],_0x2b0310['globalAlpha']=_0x100b5e['alpha'],_0x2b0310['drawImage'](this['logoCanvas'],0x0,0x0,_0xae37df,_0x5f5311,_0x590605,_0x3507f4,_0xae37df,_0x5f5311),_0x2b0310['globalAlpha']=0x1;

},'drawLetterM':function(_0x1bd734){
var _0x258ca1=ig['system']['context'],_0x5ecb09=_0x1bd734['width']*_0x1bd734['scaleX'],_0x55c8d8=_0x1bd734['height']*_0x1bd734['scaleY'],_0x5b4d97=ig['system']['width']/0x2+_0x1bd734['x']-_0x5ecb09/0x2,_0x459933=ig['system']['height']/0x2+_0x1bd734['y']-_0x55c8d8/0x2;
_0x258ca1['save'](),_0x258ca1['globalAlpha']=_0x1bd734['alpha'],_0x258ca1['fillStyle']='#ffffff',_0x258ca1['beginPath'](),_0x258ca1['moveTo'](_0x5b4d97+0.25*_0x5ecb09,_0x459933+0.2*_0x55c8d8),_0x258ca1['lineTo'](_0x5b4d97+0.4*_0x5ecb09,_0x459933+0.2*_0x55c8d8),_0x258ca1['lineTo'](_0x5b4d97+0.5*_0x5ecb09,_0x459933+0.37*_0x55c8d8),_0x258ca1['lineTo'](_0x5b4d97+0.6*_0x5ecb09,_0x459933+0.2*_0x55c8d8),_0x258ca1['lineTo'](_0x5b4d97+0.75*_0x5ecb09,_0x459933+0.2*_0x55c8d8),_0x258ca1['lineTo'](_0x5b4d97+0.75*_0x5ecb09,_0x459933+0.7*_0x55c8d8),_0x258ca1['lineTo'](_0x5b4d97+0.6*_0x5ecb09,_0x459933+0.7*_0x55c8d8),_0x258ca1['lineTo'](_0x5b4d97+0.6*_0x5ecb09,_0x459933+0.45*_0x55c8d8),_0x258ca1['lineTo'](_0x5b4d97+0.5*_0x5ecb09,_0x459933+0.63*_0x55c8d8),_0x258ca1['lineTo'](_0x5b4d97+0.4*_0x5ecb09,_0x459933+0.45*_0x55c8d8),_0x258ca1['lineTo'](_0x5b4d97+0.4*_0x5ecb09,_0x459933+0.7*_0x55c8d8),_0x258ca1['lineTo'](_0x5b4d97+0.25*_0x5ecb09,_0x459933+0.7*_0x55c8d8),_0x258ca1['closePath'](),_0x258ca1['fill'](),_0x258ca1['globalAlpha']=0x1,_0x258ca1['restore']();

},'drawText':function(_0x58b726){
if(ig['splashLogoFontLoaded']){
var _0x46b2ca=ig['system']['context'],_0x218031=_0x58b726['height']*_0x58b726['scaleY'],_0x5f2862=ig['system']['width']/0x2+_0x58b726['x'],_0x57a6b8=ig['system']['height']/0x2+_0x58b726['y'];
_0x46b2ca['save'](),_0x46b2ca['globalAlpha']=_0x58b726['alpha'],_0x58b726=Math['round'](0x73/0x98*_0x218031);
var _0x191543=Math['round'](0x3e/0x98*_0x218031);
_0x46b2ca['textAlign']='left',_0x46b2ca['fillStyle']='#316198',_0x46b2ca['font']=_0x58b726+'px\x20logofont',_0x46b2ca_0x46b2ca['font']=_0x191543+'px\x20logofont',_0x46b2ca['fillText']('HTML5\x20gaming\x20solutions',_0x5f2862-0.02*_0x191543,_0x57a6b8+_0x218031-0.1*_0x191543),_0x46b2ca['globalAlpha']=0x1,_0x46b2ca['restore']();

}
},'drawCover':function(_0x39c743){
var _0x300b49=ig['system']['context'],_0x126de=ig['system']['width']/0x2+_0x39c743['x'];
_0x300b49['save'](),_0x300b49['globalAlpha']=_0x39c743['alpha'],_0x300b49['fillStyle']='#ffffff',_0x300b49['fillRect'](_0x126de-ig['system']['width'],0x0,ig['system']['width'],ig['system']['height']),_0x300b49['globalAlpha']=0x1,_0x300b49['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x5f3eaa=function(_0x51a2e2,_0x58ba98){
document['addEventListener']?_0x51a2e2['addEventListener']('scroll',_0x58ba98,!0x1):_0x51a2e2['attachEvent']('scroll',_0x58ba98);

},_0x5d05fc=function(_0x45e41a){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x45e41a)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x49fea7=function(_0x4f0968,_0x56bbac){
_0x4f0968['a']['style']['cssText']='max-width:none;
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
font:'+_0x56bbac+';
';

},_0xbbf3c7=function(_0x26f448){
var _0x555410=_0x26f448['a']['offsetWidth'],_0x15169b=_0x555410+0x64;
return _0x26f448['f']['style']['width']=_0x15169b+'px',_0x26f448['c']['scrollLeft']=_0x15169b,_0x26f448['b']['scrollLeft']=_0x26f448['b']['scrollWidth']+0x64,_0x26f448['g']!==_0x555410?(_0x26f448['g']=_0x555410,!0x0):!0x1;

},_0x430383=function(_0x5603c8,_0x5b8518){
function _0x446e55(){
var _0x3eb13c=_0x10a7ab;
_0xbbf3c7(_0x3eb13c)&&_0x3eb13c['a']['parentNode']&&_0x5b8518(_0x3eb13c['g']);

}var _0x10a7ab=_0x5603c8;
_0x5f3eaa(_0x5603c8['b'],_0x446e55),_0x5f3eaa(_0x5603c8['c'],_0x446e55),_0xbbf3c7(_0x5603c8);

},_0x1406ca=function(_0x44f3d5,_0x3ecfca){
var _0x28f9b9=_0x3ecfca||{

};
this['family']=_0x44f3d5,this['style']=_0x28f9b9['style']||'normal',this['weight']=_0x28f9b9['weight']||'normal',this['stretch']=_0x28f9b9['stretch']||'normal';

},_0x1ea6d1=function(){
return null===_0x2212f3&&(_0x2212f3=!!document['fonts']),_0x2212f3;

},_0x140a38=function(){
if(null===_0x34eaa8){
var _0x4e6db7=document['createElement']('div');
try{
_0x4e6db7['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x16d60b){

}_0x34eaa8=''!==_0x4e6db7['style']['font'];

}return _0x34eaa8;

},_0x388cff=function(_0x4bb986,_0x37d2ca){
return[_0x4bb986['style'],_0x4bb986['weight'],_0x140a38()?_0x4bb986['stretch']:'','100px',_0x37d2ca]['join']('\x20');

},_0x79503e=null,_0x1c39a5=null,_0x34eaa8=null,_0x2212f3=null;
_0x1406ca['prototype']['load']=function(_0x47c911,_0x20b5d8){
var _0x3e8106=this,_0x248452=_0x47c911||'BESbswy',_0x2495fd=0x0,_0x3ac703=_0x20b5d8||0xbb8,_0x2329c5=new Date()['getTime']();
return new Promise(function(_0x4eeeb7,_0x173fb1){
var _0x20ad82;
if(_0x20ad82=_0x1ea6d1())null===_0x1c39a5&&(_0x1ea6d1()&&/Apple/['test'](window['navigator']['vendor'])?(_0x20ad82=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x1c39a5=!!_0x20ad82&&0x25b>parseInt(_0x20ad82[0x1],0xa)):_0x1c39a5=!0x1),_0x20ad82=!_0x1c39a5;
if(_0x20ad82){
_0x20ad82=new Promise(function(_0x1976a8,_0x35ff01){
function _0x331176(){
new Date()['getTime']()-_0x2329c5>=_0x3ac703?_0x35ff01(Error(''+_0x3ac703+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x388cff(_0x3e8106,'\x22'+_0x3e8106['family']+'\x22'),_0x248452)['then'](function(_0x5b6a57){
0x1<=_0x5b6a57['length']?_0x1976a8():setTimeout(_0x331176,0x19);

},_0x35ff01);

}_0x331176();

});
var _0x32f146=new Promise(function(_0x150026,_0x2feba2){
_0x2495fd=setTimeout(function(){
_0x2feba2(Error(''+_0x3ac703+'ms\x20timeout\x20exceeded'));

},_0x3ac703);

});
Promise['race']([_0x32f146,_0x20ad82])['then'](function(){
clearTimeout(_0x2495fd),_0x4eeeb7(_0x3e8106);

},_0x173fb1);

}else{
var _0xcade76=function(){
function _0x2c951f(){
var _0x40f9cd;
if(_0x40f9cd=-0x1!=_0x4489cb&&-0x1!=_0x287ec2||-0x1!=_0x4489cb&&-0x1!=_0x24fa79||-0x1!=_0x287ec2&&-0x1!=_0x24fa79)(_0x40f9cd=_0x4489cb!=_0x287ec2&&_0x4489cb!=_0x24fa79&&_0x287ec2!=_0x24fa79)||(null===_0x79503e&&(_0x40f9cd=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x79503e=!!_0x40f9cd&&(0x218>parseInt(_0x40f9cd[0x1],0xa)||0x218===parseInt(_0x40f9cd[0x1],0xa)&&0xb>=parseInt(_0x40f9cd[0x2],0xa))),_0x40f9cd=_0x79503e&&(_0x4489cb==_0x835af2&&_0x287ec2==_0x835af2&&_0x24fa79==_0x835af2||_0x4489cb==_0x10e3c3&&_0x287ec2==_0x10e3c3&&_0x24fa79==_0x10e3c3||_0x4489cb==_0x61e528&&_0x287ec2==_0x61e528&&_0x24fa79==_0x61e528)),_0x40f9cd=!_0x40f9cd;
_0x40f9cd&&(_0xbd4512['parentNode']&&_0xbd4512['parentNode']['removeChild'](_0xbd4512),clearTimeout(_0x2495fd),_0x4eeeb7(_0x3e8106));

}function _0x16847c(){
if(new Date()['getTime']()-_0x2329c5>=_0x3ac703)_0xbd4512['parentNode']&&_0xbd4512['parentNode']['removeChild'](_0xbd4512),_0x173fb1(Error(''+_0x3ac703+'ms\x20timeout\x20exceeded'));
else{
var _0x383da8=document['hidden'];
if(!0x0===_0x383da8||void 0x0===_0x383da8)_0x4489cb=_0x51067f['a']['offsetWidth'],_0x287ec2=_0x5c3438['a']['offsetWidth'],_0x24fa79=_0x2d03f9['a']['offsetWidth'],_0x2c951f();
_0x2495fd=setTimeout(_0x16847c,0x32);

}
}var _0x51067f=new _0x5d05fc(_0x248452),_0x5c3438=new _0x5d05fc(_0x248452),_0x2d03f9=new _0x5d05fc(_0x248452),_0x4489cb=-0x1,_0x287ec2=-0x1,_0x24fa79=-0x1,_0x835af2=-0x1,_0x10e3c3=-0x1,_0x61e528=-0x1,_0xbd4512=document['createElement']('div');
_0xbd4512['dir']='ltr',_0x49fea7(_0x51067f,_0x388cff(_0x3e8106,'sans-serif')),_0x49fea7(_0x5c3438,_0x388cff(_0x3e8106,'serif')),_0x49fea7(_0x2d03f9,_0x388cff(_0x3e8106,'monospace')),_0xbd4512['appendChild'](_0x51067f['a']),_0xbd4512['appendChild'](_0x5c3438['a']),_0xbd4512['appendChild'](_0x2d03f9['a']),document['body']['appendChild'](_0xbd4512),_0x835af2=_0x51067f['a']['offsetWidth'],_0x10e3c3=_0x5c3438['a']['offsetWidth'],_0x61e528=_0x2d03f9['a']['offsetWidth'],_0x16847c(),_0x430383(_0x51067f,function(_0x8fd04d){
_0x4489cb=_0x8fd04d,_0x2c951f();

}),_0x49fea7(_0x51067f,_0x388cff(_0x3e8106,'\x22'+_0x3e8106['family']+'\x22,sans-serif')),_0x430383(_0x5c3438,function(_0x128238){
_0x287ec2=_0x128238,_0x2c951f();

}),_0x49fea7(_0x5c3438,_0x388cff(_0x3e8106,'\x22'+_0x3e8106['family']+'\x22,serif')),_0x430383(_0x2d03f9,function(_0x3d2740){
_0x24fa79=_0x3d2740,_0x2c951f();

}),_0x49fea7(_0x2d03f9,_0x388cff(_0x3e8106,'\x22'+_0x3e8106['family']+'\x22,monospace'));

};
document['body']?_0xcade76():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x263e2c(){
document['removeEventListener']('DOMContentLoaded',_0x263e2c),_0xcade76();

}):document['attachEvent']('onreadystatechange',function _0x533729(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x533729),_0xcade76();

});

}
});

},'object'===typeof module?module['exports']=_0x1406ca:(window['FontFaceObserver']=_0x1406ca,window['FontFaceObserver']['prototype']['load']=_0x1406ca['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x1406ca=document['createElement']('style'),_0x1406ca['type']='text/css',_0x1406ca['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x1406ca),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/play-button.png',0xcd,0xcd),'size':{
'x':0xcd,'y':0xcd
},'gAlpha':0x0,'targetAlpha':0x1,'isEnabled':!0x0,'init':function(_0x51bf02,_0x7b3505,_0x5280bb){
this['parent'](_0x51bf02,_0x7b3505,_0x5280bb),this['setAnchoredPosition'](_0x51bf02-this['size']['x']/0x2,_0x7b3505-this['size']['y']/0x2,'center-middle'),this['addAnim']('idle',0x1,[0x0]),this['startYPos']=this['anchoredPositionY'];

},'clicked':function(){
this['isEnabled']&&(this['pressed']=!0x0,this['tween']({
'anchoredPositionY':this['startYPos']+0x14
},0.2,{

})['start'](),ig['soundHandler']['sfxPlayer']['play']('button'));

},'clicking':function(){

},'draw':function(){
this['parent']();

},'leave':function(){
this['pressed']&&(this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start'](),this['pressed']=!0x1);

},'released':function(){
this['isEnabled']&&this['pressed']&&(this['pressed']=this['isEnabled']=!0x1,this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
this['isEnabled']=!0x0,ig['game']['titleController']['onPlayClicked']();

}['bind'](this)
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-setting-big')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSettingBig=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/settings-button.png',0x9b,0x9b),'size':{
'x':0x9b,'y':0x9b
},'gAlpha':0x0,'targetAlpha':0x1,'centeredScale':!0x0,'onClickCallback':null,'isEnabled':!0x0,'init':function(_0x48b45f,_0x5486e4,_0x321af5){
this['parent'](_0x48b45f,_0x5486e4,_0x321af5),null!=_0x321af5['onClicked']&&(this['onClickCallback']=_0x321af5['onClicked']),this['addAnim']('idle',0x1,[0x0]),this['setAnchoredPosition'](_0x48b45f-this['size']['x']/0x2,_0x5486e4-this['size']['y']/0x2,'middle-center'),this['startYPos']=this['anchoredPositionY'];

},'clicked':function(){
this['isEnabled']&&(this['pressed']=!0x0,this['tween']({
'anchoredPositionY':this['startYPos']+0x14
},0.2,{

})['start'](),ig['soundHandler']['sfxPlayer']['play']('button'));

},'leave':function(){
this['pressed']&&(this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start'](),this['pressed']=!0x1);

},'clicking':function(){

},'released':function(){
this['isEnabled']&&this['pressed']&&(this['isEnabled']=!0x1,this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
this['isEnabled']=!0x0;
if(null!=this['onClickCallback'])this['onClickCallback']();

}['bind'](this)
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.popup-controller')['requires']('impact.entity')['defines'](function(){
EntityPopupController=ig['Entity']['extend']({
'childArr':[],'spawnEntity':function(_0x25837e,_0x19539f,_0x181c01,_0x397027){
return _0x25837e=ig['game']['spawnEntity'](_0x25837e,this['pos']['x']+_0x19539f,this['pos']['y']+_0x181c01,_0x397027),_0x25837e['childX']=_0x19539f,_0x25837e['childY']=_0x181c01,this['childArr']['push'](_0x25837e),_0x25837e;

},'kill':function(){
for(var _0x335df6=this['childArr']['length']-0x1;
0x0<=_0x335df6;
_0x335df6--)this['childArr']['pop']()['kill']();
this['childArr']=null,this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-toggle')['requires']('impact.entity')['defines'](function(){
EntityButtonToggle=ig['Entity']['extend']({
'size':{
'x':0x73,'y':0x4b
},'onSheet':new ig['AnimationSheet']('media/graphics/sprites/game/popup/btn-on.png',0x73,0x4b),'offSheet':new ig['AnimationSheet']('media/graphics/sprites/game/popup/btn-off.png',0x73,0x4b),'type':ig['Entity']['TYPE']['B'],'state':!0x1,'onClickCallback':null,'init':function(_0x576d0e,_0x44cd1a,_0x501309){
this['parent'](_0x576d0e,_0x44cd1a,_0x501309),this['setAnchoredPosition'](_0x576d0e,_0x44cd1a-this['size']['y']/0x2,'center-middle'),this['onAnim']=new ig['Animation'](this['onSheet'],0x1,[0x0]),this['offAnim']=new ig['Animation'](this['offSheet'],0x1,[0x0]),null!=_0x501309['onClicked']&&(this['onClickCallback']=_0x501309['onClicked']),null!=_0x501309['state']&&this['changeState'](_0x501309['state']),ig['game']['sortEntitiesDeferred']();

},'changeState':function(_0xdf1f8c){
(this['state']=_0xdf1f8c)?(this['currentAnim']=this['onAnim'],this['stateTxt']=_STRINGS['Game']['On']):(this['currentAnim']=this['offAnim'],this['stateTxt']=_STRINGS['Game']['OFF']);

},'released':function(){
this['changeState'](!this['state']);
if(null!=this['onClickCallback'])this['onClickCallback'](this['state']);

},'draw':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-home')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHome=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/popup/btn-home.png',0x73,0x73),'size':{
'x':0x73,'y':0x73
},'gAlpha':0x0,'targetAlpha':0x1,'onClickCallback':null,'isEnabled':!0x0,'init':function(_0x3ff247,_0x301b70,_0xb689ed){
this['parent'](_0x3ff247,_0x301b70,_0xb689ed),null!=_0xb689ed['onClicked']&&(this['onClickCallback']=_0xb689ed['onClicked']),this['setAnchoredPosition'](_0x3ff247-this['size']['x']/0x2,_0x301b70-this['size']['y']/0x2,'center-middle'),this['addAnim']('idle',0x1,[0x0]),this['startYPos']=this['anchoredPositionY'],ig['global']['wm']||this['setScale'](0.1,0.001);

},'clicked':function(){
this['isEnabled']&&(this['pressed']=!0x0,this['tween']({
'anchoredPositionY':this['startYPos']+0xa
},0.2,{

})['start'](),ig['soundHandler']['sfxPlayer']['play']('button'));

},'show':function(){
this['setScale'](0x1,0x1);

},'clicking':function(){

},'draw':function(){
this['parent']();

},'leave':function(){
this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start'](),this['pressed']=!0x1;

},'released':function(){
this['isEnabled']&&this['pressed']&&(this['isEnabled']=!0x1,this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
this['isEnabled']=!0x0;
if(null!=this['onClickCallback'])this['onClickCallback']();

}['bind'](this)
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.setting-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.buttons.button-toggle','game.entities.buttons.button-home')['defines'](function(){
EntitySettingController=EntityPopupController['extend']({
'bg':new ig['Image']('media/graphics/sprites/game/popup/popup.png'),'musicImg':new ig['Image']('media/graphics/sprites/game/popup/music.png'),'soundImg':new ig['Image']('media/graphics/sprites/game/popup/sound.png'),'init':function(_0x460437,_0x21e52c,_0x5a5585){
this['parent'](_0x460437,_0x21e52c,_0x5a5585),this['setAnchoredPosition'](0x0,0x0,'middle-center'),_0x460437=ig['game']['getMusicVolume'](),_0x21e52c=ig['game']['getSoundVolume'](),this['musicToggle']=this['spawnEntity'](EntityButtonToggle,0x19,-0x4b,{
'zIndex':this['zIndex']+0xa,'state':_0x460437,'onClicked':function(_0x4d5756){
this['changeBGMVolume'](_0x4d5756);

}['bind'](this)
}),this['soundToggle']=this['spawnEntity'](EntityButtonToggle,0x19,0x19,{
'zIndex':this['zIndex']+0xa,'state':_0x21e52c,'onClicked':function(_0xeace43){
this['changeSFXVolume'](_0xeace43);

}['bind'](this)
}),this['buttonHome']=this['spawnEntity'](EntityButtonHome,0x0,0xaf,{
'zIndex':this['zIndex']+0xa,'onClicked':function(){
this['goBackHome']();

}['bind'](this)
}),this['buttonHome']['show'](),ig['game']['sortEntitiesDeferred']();

},'draw':function(){
this['parent'](),this['bg']['draw'](this['pos']['x']-this['bg']['width']/0x2,this['pos']['y']-this['bg']['height']/0x2);
var _0x23b8a2=ig['system']['context'];
_0x23b8a2['font']='40px\x20louisgeorge',_0x23b8a2['fillStyle']='#50398b',_0x23b8a2['textAlign']='center',_0x23b8a2['textBaseline']='middle',_0x23b8a2['fillText'](_STRINGS['Game']['Setting'],this['pos']['x'],this['pos']['y']-0xaf),this['musicImg']['draw'](this['pos']['x']-0x32-this['musicImg']['width'],this['pos']['y']-0x4b-this['musicImg']['height']/0x2),this['soundImg']['draw'](this['pos']['x']-0x32-this['soundImg']['width'],this['pos']['y']+0x19-this['soundImg']['height']/0x2);

},'changeBGMVolume':function(_0x453665){
_0x453665?ig['soundHandler']['unmuteBGM'](!0x0):ig['soundHandler']['muteBGM'](!0x0),ig['game']['setMusicVolume'](_0x453665);

},'changeSFXVolume':function(_0x459f85){
_0x459f85?ig['soundHandler']['unmuteSFX'](!0x0):ig['soundHandler']['muteSFX'](!0x0),ig['game']['setSoundVolume'](_0x459f85);

},'goBackHome':function(){
this['controller']['hideSettingPanel']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.level-item')['requires']('impact.entity')['defines'](function(){
EntityLevelItem=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'centeredScale':!0x0,'onClickCallback':null,'size':{
'x':0x8c,'y':0x8c
},'isEnabled':!0x0,'levelImg':new ig['Image']('media/graphics/sprites/game/btn-level.png'),'lockedImg':new ig['Image']('media/graphics/sprites/game/btn-level-lock.png'),'locked':!0x0,'index':0x0,'init':function(_0x6f1b75,_0x4a3d0b,_0x4f51ae){
this['parent'](_0x6f1b75,_0x4a3d0b,_0x4f51ae),null!=_0x4f51ae['onClicked']&&(this['onClickCallback']=_0x4f51ae['onClicked']),this['setAnchoredPosition'](_0x6f1b75-this['size']['x']/0x2,_0x4a3d0b-this['size']['y']/0x2,'top-center'),this['startYPos']=this['anchoredPositionY'];

},'draw':function(){
this['parent']();
if(this['locked'])this['lockedImg']['draw'](this['pos']['x'],this['pos']['y']);
else{
this['levelImg']['draw'](this['pos']['x'],this['pos']['y']);
var _0x1724d6=ig['system']['context'];
_0x1724d6['font']='55px\x20louisgeorge',_0x1724d6['fillStyle']='#000000',_0x1724d6['textAlign']='center',_0x1724d6['textBaseline']='middle',_0x1724d6['fillText'](this['index']+0x1,this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2);

}
},'clicked':function(){
this['isEnabled']&&!this['locked']&&(this['pressed']=!0x0,this['tween']({
'anchoredPositionY':this['startYPos']+0x14
},0.1,{

})['start'](),ig['soundHandler']['sfxPlayer']['play']('button'));

},'clicking':function(){

},'leave':function(){
this['pressed']&&(this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.1,{

})['start'](),this['pressed']=!0x1);

},'released':function(){
this['isEnabled']&&this['pressed']&&!this['locked']&&(this['pressed']=this['isEnabled']=!0x1,this['tween']({
'anchoredPositionY':this['startYPos']
},0.1,{
'onComplete':function(){
this['isEnabled']=!0x0;
if(null!=this['onClickCallback'])this['onClickCallback'](this['index']);

}['bind'](this)
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-home-small')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHomeSmall=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/btn-home-small.png',0x46,0x46),'size':{
'x':0x46,'y':0x46
},'gAlpha':0x0,'targetAlpha':0x1,'onClickCallback':null,'isEnabled':!0x0,'init':function(_0x232dc6,_0x5eb445,_0x2d8b24){
this['parent'](_0x232dc6,_0x5eb445,_0x2d8b24),null!=_0x2d8b24['onClicked']&&(this['onClickCallback']=_0x2d8b24['onClicked']),this['setAnchoredPosition'](0x19,0x19,'top-left'),this['addAnim']('idle',0x1,[0x0]),this['startYPos']=this['anchoredPositionY'];

},'clicked':function(){
this['isEnabled']&&(this['pressed']=!0x0,this['tween']({
'anchoredPositionY':this['startYPos']+0xa
},0.2,{

})['start'](),ig['soundHandler']['sfxPlayer']['play']('button'));

},'clicking':function(){

},'draw':function(){
this['parent']();

},'leave':function(){
this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start'](),this['pressed']=!0x1;

},'released':function(){
this['isEnabled']&&this['pressed']&&(this['isEnabled']=!0x1,this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
this['isEnabled']=!0x0;
if(null!=this['onClickCallback'])this['onClickCallback']();

}['bind'](this)
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.level-select-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.gameplay.level-item','game.entities.buttons.button-home-small')['defines'](function(){
EntityLevelSelectController=EntityPopupController['extend']({
'maxInPage':0x14,'maxInColumn':0x4,'levels':[],'init':function(_0x4b8023,_0x1a3b5a,_0xf6677c){
this['parent'](_0x4b8023,_0x1a3b5a,_0xf6677c),this['setAnchoredPosition'](0x0,0x0,'middle-center'),this['buttonHome']=this['spawnEntity'](EntityButtonHomeSmall,0x0,0x0,{
'zIndex':this['zIndex']+0x1,'onClicked':function(){
this['goBackHome']();

}['bind'](this)
}),this['createLevels'](),ig['game']['sortEntitiesDeferred']();

},'draw':function(){
this['parent']();
var _0xbbd01a=ig['system']['context'];
_0xbbd01a['font']='55px\x20louisgeorge',_0xbbd01a['fillStyle']='#000000',_0xbbd01a['textAlign']='center',_0xbbd01a['textBaseline']='top',_0xbbd01a['fillText'](_STRINGS['Game']['LevelSelect'],ig['responsive']['width']/0x2+0x2,0x98),_0xbbd01a['fillStyle']='#ffffff',_0xbbd01a['fillText'](_STRINGS['Game']['LevelSelect'],ig['responsive']['width']/0x2,0x96);

},'goBackHome':function(){
this['controller']['hideLevelSelect']();

},'createLevels':function(){
for(var _0x5d6332=ig['wordsdb']['Groups'][0x0]['Levels']['length'],_0x58985c=Math['ceil'](_0x5d6332/this['maxInColumn']),_0x7de75a=new Vector2(-0xf0,0x1f4),_0x2891c8=0x0,_0x50f853=0x0;
_0x50f853<_0x58985c;
_0x50f853++){
var _0x1dc4ab=this['maxInColumn'];
_0x5d6332<(_0x50f853+0x1)*_0x1dc4ab&&(_0x1dc4ab=_0x5d6332-_0x50f853*this['maxInColumn']);
for(var _0x3727aa=0x0;
_0x3727aa<_0x1dc4ab;
_0x3727aa++){
var _0x48c029=this['spawnEntity'](EntityLevelItem,0xa0*_0x3727aa+_0x7de75a['x'],_0x7de75a['y']+0xa0*_0x50f853,{
'zIndex':this['zIndex']+0x1,'index':_0x2891c8,'onClicked':function(_0x28dba9){
this['onSelectLevel'](_0x28dba9);

}['bind'](this)
});
if(0x0==_0x2891c8||_0x2891c8<=ig['game']['sessionData']['level'])_0x48c029['locked']=!0x1;
this['levels']['push'](_0x48c029),_0x2891c8++;

}
}
},'onSelectLevel':function(_0x59bdd3){
ig['game']['currentLevel']=_0x59bdd3,this['controller']['startTransitionOut']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.title-controller')['requires']('impact.entity','game.entities.buttons.button-play','game.entities.buttons.button-setting-big','game.entities.controllers.setting-controller','game.entities.controllers.level-select-controller','game.entities.buttons.button-more-games')['defines'](function(){
EntityTitleController=ig['Entity']['extend']({
'title':new ig['Image']('media/graphics/sprites/game/title.png'),'playBtn':null,'settingBtn':null,'bg':[new ig['Image']('media/graphics/sprites/backgrounds/background1.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background2.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background3.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background4.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background5.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background6.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background7.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background8.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background9.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background10.jpg')],'titlePos':0x0,'init':function(_0x5c6624,_0x3fd444,_0xd63af2){
this['parent'](_0x5c6624,_0x3fd444,_0xd63af2),ig['game']['titleController']=this,ig['game']['gameController']=null,this['titlePos']=-0x64,_0x5c6624=Math['floor'](0xa*Math['random']()),this['currentBg']=this['bg'][_0x5c6624],_SETTINGS['MoreGames']['Enabled']?(this['playBtn']=ig['game']['spawnEntity'](EntityButtonPlay,0x0,ig['responsive']['height']/0x2+0xc8,{
'zIndex':this['zIndex']+0x1
}),this['moreBtn']=ig['game']['spawnEntity'](EntityButtonMoreGames,-0xc8,ig['responsive']['height']/0x2+0xc8,{
'zIndex':this['zIndex']+0x1
}),this['moreBtn']['setAnchoredPosition'](-0xc8-this['moreBtn']['size']['x']/0x2,ig['responsive']['height']/0x2+0xc8+-this['moreBtn']['size']['y']/0x2,'center-middle'),this['settingBtn']=ig['game']['spawnEntity'](EntityButtonSettingBig,0xc8,ig['responsive']['height']/0x2+0xc8,{
'zIndex':this['zIndex']+0x1,'onClicked':function(){
this['showSettingPanel']();

}['bind'](this)
})):(this['playBtn']=ig['game']['spawnEntity'](EntityButtonPlay,0x0,ig['responsive']['height']/0x2+0xc8,{
'zIndex':this['zIndex']+0x1
}),this['settingBtn']=ig['game']['spawnEntity'](EntityButtonSettingBig,0x0,ig['responsive']['height']/0x2+0xc8,{
'zIndex':this['zIndex']+0x1,'onClicked':function(){
this['showSettingPanel']();

}['bind'](this)
})),this['showObjects']();

},'onPlayClicked':function(){
this['hideObjects'](function(){
this['levelSelect']=ig['game']['spawnEntity'](EntityLevelSelectController,0x0,0x0,{
'zIndex':this['zIndex']+0xa,'controller':this
});

}['bind'](this));

},'hideLevelSelect':function(){
this['levelSelect']['kill'](),null==this['levelSelect'],this['showObjects']();

},'startTransitionOut':function(){
ig['game']['director']['nextLevel']();

},'draw':function(){
this['parent']();
var _0x37a9f3=ig['system']['context'];
_0x37a9f3['fillStyle']='#ffffff',_0x37a9f3['fillRect'](0x0,0x0,ig['responsive']['width'],ig['responsive']['height']);
var _0x37a9f3=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x564b0f;
_0x564b0f=ig['responsive']['width']>ig['responsive']['height']?ig['responsive']['width']/this['currentBg']['width']:ig['responsive']['height']/this['currentBg']['height'],ig['responsive']['drawScaledImage'](this['currentBg'],_0x37a9f3['x'],_0x37a9f3['y'],_0x564b0f,_0x564b0f,0.5,0.5),this['title']['draw'](ig['responsive']['width']/0x2-this['title']['width']/0x2,this['titlePos']);

},'showSettingPanel':function(){
console['log']('Show\x20setting\x20panel'),null==this['settingPanel']&&(this['settingPanel']=ig['game']['spawnEntity'](EntitySettingController,0x0,0x0,{
'zIndex':this['zIndex']+0xa,'controller':this
}),this['setButtonsActive'](!0x1));

},'setButtonsActive':function(_0x479d85){
this['playBtn']['isEnabled']=_0x479d85,this['settingBtn']['isEnabled']=_0x479d85,null!=this['moreBtn']&&(this['moreBtn']['isEnabled']=_0x479d85),_0x479d85?null!=this['moreBtn']&&this['moreBtn']['show']():null!=this['moreBtn']&&this['moreBtn']['hide']();

},'hideSettingPanel':function(){
this['setButtonsActive'](!0x0),this['settingPanel']&&(this['settingPanel']['kill'](),this['settingPanel']=null);

},'showObjects':function(){
this['tween']({
'titlePos':0.2*ig['responsive']['height']
},0.2,{

})['start'](),this['playBtn']['tween']({
'anchoredPositionY':0xfa
},0.2,{

})['start'](),this['playBtn']['startYPos']=0xfa,_SETTINGS['MoreGames']['Enabled']?(this['moreBtn']['tween']({
'anchoredPositionY':0x190
},0.2,{

})['start'](),this['moreBtn']['startYPos']=0x190,this['settingBtn']['tween']({
'anchoredPositionY':0x190
},0.2,{

})['start'](),this['settingBtn']['startYPos']=0x190):(this['settingBtn']['tween']({
'anchoredPositionY':0x1f4
},0.2,{

})['start'](),this['settingBtn']['startYPos']=0x1f4);

},'hideObjects':function(_0x3f4e84){
this['tween']({
'titlePos':-0x12c
},0.2,{

})['start'](),this['playBtn']['tween']({
'anchoredPositionY':ig['responsive']['height']
},0.2,{
'onComplete':function(){
null!=_0x3f4e84&&_0x3f4e84();

}['bind'](this)
})['start'](),_SETTINGS['MoreGames']['Enabled']&&this['moreBtn']['tween']({
'anchoredPositionY':ig['responsive']['height']/0x2+0x1f4
},0.2,{

})['start'](),this['settingBtn']['tween']({
'anchoredPositionY':ig['responsive']['height']/0x2+0x1f4
},0.2,{

})['start']();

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

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.sparkle')['requires']('impact.entity')['defines'](function(){
EntitySparkle=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['NONE'],'movementSpeed':0x1,'scale':{
'x':0x1,'y':0x1
},'centeredScale':!0x0,'targetPos':{
'x':0x0,'y':0x0
},'zIndex':0x34,'size':{
'x':0x96,'y':0x96
},'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/fx-sparkle2.png',0x96,0x96),'init':function(_0x236d0c,_0x14f733,_0x10e52a){
this['parent'](_0x236d0c,_0x14f733,_0x10e52a),this['setAnchoredPosition'](_0x236d0c-0x19,_0x14f733-0x19,'middle-center'),this['idle']=new ig['Animation'](this['animSheet'],0x1,[0x0]),this['currentAnim']=this['hit']=new ig['Animation'](this['animSheet'],0.1,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12,0x13,0x14,0x15]),ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent'](),0x15==this['currentAnim']['frame']&&this['kill']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.question-block')['requires']('impact.entity','game.entities.gameplay.sparkle')['defines'](function(){
EntityQuestionBlock=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['NONE'],'centeredScale':!0x0,'size':{
'x':0x69,'y':0x69
},'text':'','position':{
'x':0x0,'y':0x0
},'shown':!0x1,'index':0x0,'blocks':new ig['AnimationSheet']('media/graphics/sprites/game/blocks.png',0x69,0x69),'answered':!0x1,'init':function(_0x4b1c8d,_0x22e966,_0x3481fd){
this['parent'](_0x4b1c8d,_0x22e966,_0x3481fd),this['setAnchoredPosition'](_0x4b1c8d+this['position']['x']*this['size']['x']-this['size']['x']/0x2,_0x22e966+this['position']['y']*this['size']['y']-this['size']['y']/0x2,'middle-center'),this['text']=this['text']['toUpperCase'](),this['idle']=new ig['Animation'](this['blocks'],0x1,[0x0]),this['filled']=new ig['Animation'](this['blocks'],0x1,[ig['game']['gameController']['colorIndex']]),this['currentAnim']=this['idle'];

},'draw':function(){
this['parent']();
var _0x4238d0=ig['system']['context'];
this['shown']&&(_0x4238d0['font']='55px\x20louisgeorge',_0x4238d0['fillStyle']='#000000',_0x4238d0['textAlign']='center',_0x4238d0['textBaseline']='middle',_0x4238d0['fillText'](this['text'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2));

},'setShown':function(_0x291ed4){
this['answered']=!0x0,this['tween']({
'test':!0x0
},_0x291ed4,{
'onComplete':function(){
this['currentAnim']=this['filled'],this['shown']=!0x0,ig['game']['spawnEntity'](EntitySparkle,this['anchoredPositionX'],this['anchoredPositionY'],{
'zIndex':this['zIndex']+0x5
});

}['bind'](this)
})['start']();

},'hide':function(){
this['shown']=!0x1,this['currentAnim']=this['idle'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.letter-block')['requires']('impact.entity')['defines'](function(){
EntityLetterBlock=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'centeredScale':!0x0,'onClickCallback':null,'size':{
'x':0x64,'y':0x64
},'text':'','position':{
'x':0x0,'y':0x0
},'angle':0x0,'radius':0x78,'isEnabled':!0x0,'added':!0x1,'colorType':'#fd6dbd\x20#ffe902\x20#ff803d\x20#58e9ff\x20#c93afd\x20#ff4d4d\x20#19b222\x20#61fea1\x20#27a2ff'['split']('\x20'),'init':function(_0x55e3dd,_0x2f0a85,_0x24e731){
this['parent'](_0x55e3dd,_0x2f0a85,_0x24e731),null!=_0x24e731['onClicked']&&(this['onClickCallback']=_0x24e731['onClicked']),this['initPos']=this['pos'],Math['cos'](this['angle']*Math['PI']/0xb4),Math['sin'](this['angle']*Math['PI']/0xb4),this['text']=this['text']['toUpperCase']();

},'update':function(){
var _0x3335d7=this['initPos']['x']+this['radius']*Math['cos'](this['angle']*Math['PI']/0xb4),_0x5e73e4=ig['responsive']['height']/0x4+0x96+this['radius']*Math['sin'](this['angle']*Math['PI']/0xb4);
this['pos']={
'x':ig['system']['width']/0x2+(_0x3335d7-this['size']['x']/0x2),'y':ig['system']['height']/0x2+_0x5e73e4-this['size']['y']/0x2
},this['parent']();

},'setAngleAnim':function(_0x14a21c){
this['stopTweens'](),this['isEnabled']=!0x1;
var _0x40ba43=0x0<this['radius']?-0x78:0x78;
this['tween']({
'radius':0x0
},0.2,{
'onComplete':function(){
setTimeout(function(){
this['angle']=_0x14a21c,this['tweenAngle'](_0x40ba43);

}['bind'](this),0x190);

}['bind'](this)
})['start']();

},'tweenAngle':function(){
this['tween']({
'radius':0x78
},0.2,{
'onComplete':function(){
this['isEnabled']=!0x0;

}['bind'](this)
})['start']();

},'draw':function(){
this['parent']();
var _0x41e8e5=ig['system']['context'];
this['added']&&(_0x41e8e5['beginPath'](),_0x41e8e5['arc'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2,0x32,0x0,0x2*Math['PI'],!0x1),_0x41e8e5['fillStyle']=this['colorType'][ig['game']['gameController']['colorIndex']-0x1],_0x41e8e5['fill']()),_0x41e8e5['font']='75px\x20louisgeorge',_0x41e8e5['fillStyle']='#000000',_0x41e8e5['textAlign']='center',_0x41e8e5['textBaseline']='middle',_0x41e8e5['fillText'](this['text'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2+0x4);

},'clicked':function(){
!ig['game']['gameController']['isPaused']&&this['isEnabled']&&!this['added']&&(this['controller']['addTarget'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2,this['text']),this['added']=!0x0,ig['soundHandler']['sfxPlayer']['play']('tile'));

},'reset':function(){
this['added']=!0x1;

},'clicking':function(){

},'over':function(){
!ig['game']['gameController']['isPaused']&&this['isEnabled']&&(this['controller']['active']&&!this['added'])&&(this['controller']['addTarget'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2,this['text']),this['added']=!0x0,ig['soundHandler']['sfxPlayer']['play']('tile'));

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.floating-coin')['requires']('impact.entity')['defines'](function(){
EntityFloatingCoin=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['NONE'],'movementSpeed':0x1,'scale':{
'x':0x1,'y':0x1
},'centeredScale':!0x0,'targetPos':{
'x':0x0,'y':0x0
},'zIndex':0x34,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/coins-single.png',0x2d,0x2d),'init':function(_0x567cd1,_0x4531df,_0x1e8ac7){
this['parent'](_0x567cd1,_0x4531df,_0x1e8ac7),this['setAnchoredPosition'](_0x567cd1,_0x4531df,'middle-left'),this['currentAnim']=this['idle']=new ig['Animation'](this['animSheet'],0x1,[0x0]),this['tween']({
'anchoredPositionX':this['targetPos']['x'],'anchoredPositionY':this['targetPos']['y']
},0.75,{
'onComplete':function(){
this['tween']({
'anchoredPositionY':this['anchoredPositionY']
},0.05,{
'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start'](),ig['game']['sortEntitiesDeferred']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.tutorial-finger')['requires']('impact.entity')['defines'](function(){
EntityTutorialFinger=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/tutorial-finger.png',0x48,0x5c),'targetPoints':[],'alpha':0x0,'size':{
'x':0x48,'y':0x5c
},'currentTarget':0x0,'init':function(_0x167cc3,_0x1a8b05,_0x11a68d){
this['parent'](_0x167cc3,_0x1a8b05,_0x11a68d),this['currentAnim']=this['idle']=new ig['Animation'](this['animSheet'],0x1,[0x0]),setTimeout(function(){
this['findTargets']();

}['bind'](this),0x1f4),ig['game']['sortEntitiesDeferred']();

},'draw':function(){
var _0x31df9a=ig['system']['context'];
_0x31df9a['globalAlpha']=this['alpha'],this['parent'](),_0x31df9a['globalAlpha']=0x1;

},'findTargets':function(){
var _0x2b790c=this['controller']['levelData']['Words'][0x0]['answer'];
this['targetPoints']=[];
for(var _0x5477e9=0x0;
_0x5477e9<_0x2b790c['length'];
_0x5477e9++)for(var _0x42c03b=0x0;
_0x42c03b<this['controller']['letters']['length'];
_0x42c03b++)if(_0x2b790c[_0x5477e9]['toUpperCase']()==this['controller']['letters'][_0x42c03b]['text']){
_0x42c03b=this['controller']['letters'][_0x5477e9],_0x42c03b=new Vector2(_0x42c03b['pos']['x']+_0x42c03b['size']['x']/0x2-this['size']['x']/0x2,_0x42c03b['pos']['y']+_0x42c03b['size']['y']/0x2),this['targetPoints']['push'](_0x42c03b);
break;

}this['animateHand']();

},'update':function(){
if(!ig['game']['gameController']['isPaused']){
this['parent']();
var _0x20767c=this['controller']['letters'];
this['currentTarget']<_0x20767c['length']&&(this['pos']['x']=this['lerp'](this['pos']['x'],_0x20767c[this['currentTarget']]['pos']['x']+this['size']['x']/0x2,0.1),this['pos']['y']=this['lerp'](this['pos']['y'],_0x20767c[this['currentTarget']]['pos']['y']+this['size']['y']/0x2,0.1)),0x0<this['currentTarget']&&this['currentTarget']<_0x20767c['length']&&(0x1>=Math['abs'](this['pos']['y']-(_0x20767c[this['currentTarget']]['pos']['y']+this['size']['y']/0x2))&&this['currentTarget']++,this['currentTarget']>=_0x20767c['length']&&this['hideHand']());

}
},'animateHand':function(){
this['pos']['x']=this['controller']['letters'][this['currentTarget']]['pos']['x']+this['size']['x']/0x2,this['pos']['y']=this['controller']['letters'][this['currentTarget']]['pos']['y']+this['size']['y']/0x2,this['tween']({
'alpha':0x1
},0.2,{
'onComplete':function(){
this['currentTarget']++;

}['bind'](this)
})['start']();

},'hideHand':function(){
this['tween']({
'alpha':0x0
},0.2,{
'onComplete':function(){
this['currentTarget']=0x0,setTimeout(function(){
this['animateHand']();

}['bind'](this),0x5dc);

}['bind'](this)
})['start']();

},'lerp':function(_0x302906,_0x545d58,_0x5f16d5){
return(0x1-_0x5f16d5)*_0x302906+_0x5f16d5*_0x545d58;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.puzzle-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.gameplay.question-block','game.entities.gameplay.letter-block','game.entities.gameplay.floating-coin','game.entities.gameplay.tutorial-finger')['defines'](function(){
EntityPuzzleController=EntityPopupController['extend']({
'circle':new ig['Image']('media/graphics/sprites/game/circle.png'),'levelId':0x0,'levelData':null,'questions':[],'letters':[],'startPos':{
'x':0x0,'y':0x0
},'targetPoints':[],'answerCheck':'','active':!0x1,'correctCount':0x0,'isWinning':!0x1,'answered':[],'blockSize':0x69,'colorType':'#fd6dbd\x20#ffe902\x20#ff803d\x20#58e9ff\x20#c93afd\x20#ff4d4d\x20#19b222\x20#61fea1\x20#27a2ff'['split']('\x20'),'timerBar':new ig['Image']('media/graphics/sprites/game/timer-bar.png'),'timerFill':new ig['Image']('media/graphics/sprites/game/timer-fill.png'),'bonusTimer':0x0,'tutorialHand':null,'init':function(_0x11b2cd,_0x11f12c,_0x897aab){
this['parent'](_0x11b2cd,_0x11f12c,_0x897aab),this['bonusTimer']=ig['game']['gameController']['maxBonus'],this['setStartPos'](),this['showWords'](),this['showletters'](),ig['game']['sessionData']['firstTimePlay']&&(this['tutorialHand']=this['spawnEntity'](EntityTutorialFinger,0x0,0x0,{
'zIndex':this['zIndex']+0xa,'controller':this
})),ig['game']['sortEntitiesDeferred']();

},'setStartPos':function(){
for(var _0x2105cb=new Vector2(0x0,0x0),_0x5a7223=0x0;
_0x5a7223<this['levelData']['Words']['length'];
_0x5a7223++){
var _0x1f3c0f=this['levelData']['Words'][_0x5a7223];
'across'==_0x1f3c0f['orientation']?_0x1f3c0f['startx']+_0x1f3c0f['answer']['length']>_0x2105cb['x']&&(_0x2105cb['x']=_0x1f3c0f['startx']+_0x1f3c0f['answer']['length']):_0x1f3c0f['starty']+_0x1f3c0f['answer']['length']>_0x2105cb['y']&&(_0x2105cb['y']=_0x1f3c0f['starty']+_0x1f3c0f['answer']['length']);

}this['startPos']['x']=0x0-_0x2105cb['x']/0x2*this['blockSize']+this['blockSize']/0x2,this['startPos']['y']=-ig['responsive']['height']/0x4+0x96-_0x2105cb['y']/0x2*this['blockSize']+0x64;

},'showWords':function(){
for(var _0x4d5178=0x0,_0x507244=0x0;
_0x507244<this['levelData']['Words']['length'];
_0x507244++)for(var _0x4cab13=this['levelData']['Words'][_0x507244],_0x426ba4=0x0;
_0x426ba4<_0x4cab13['answer']['length'];
_0x426ba4++){
var _0x5eb72f;
_0x5eb72f='across'==_0x4cab13['orientation']?new Vector2(_0x4cab13['startx']+_0x426ba4,_0x4cab13['starty']):new Vector2(_0x4cab13['startx'],_0x4cab13['starty']+_0x426ba4),this['isPlaceTaken'](_0x5eb72f)||(_0x5eb72f=this['spawnEntity'](EntityQuestionBlock,this['startPos']['x'],this['startPos']['y'],{
'zIndex':this['zIndex']+0x1,'position':{
'x':_0x5eb72f['x'],'y':_0x5eb72f['y']
},'text':_0x4cab13['answer'][_0x426ba4],'index':_0x4d5178
}),this['questions']['push'](_0x5eb72f),_0x4d5178++);

}
},'isPlaceTaken':function(_0x13f49e){
for(var _0x1cab04=0x0;
_0x1cab04<this['questions']['length'];
_0x1cab04++)if(this['questions'][_0x1cab04]['position']['x']==_0x13f49e['x']&&this['questions'][_0x1cab04]['position']['y']==_0x13f49e['y'])return!0x0;
return!0x1;

},'showletters':function(){
for(var _0x2ad06c=0x168/this['levelData']['Letter']['length'],_0xb06832=_0x2ad06c,_0x1d21c9=ig['responsive']['height']/0x4+0x96,_0x3a0ada=0x0;
_0x3a0ada<this['levelData']['Letter']['length'];
_0x3a0ada++){
var _0x106510=this['spawnEntity'](EntityLetterBlock,0x0,_0x1d21c9,{
'zIndex':this['zIndex']+0x1,'text':this['levelData']['Letter'][_0x3a0ada],'angle':_0xb06832,'controller':this
});
this['letters']['push'](_0x106510),_0xb06832+=_0x2ad06c;

}
},'shuffleLettersBlock':function(){
for(var _0x1d242b=[],_0xeb1d5=0x168/this['letters']['length'],_0x2d33f0=_0xeb1d5;
_0x1d242b['length']<this['letters']['length'];
)_0x1d242b['push'](_0x2d33f0),_0x2d33f0+=_0xeb1d5;
for(_0xeb1d5=_0x1d242b['length']-0x1;
0x0<_0xeb1d5;
_0xeb1d5--){
var _0x2d33f0=Math['floor'](Math['random']()*(_0xeb1d5+0x1)),_0x1a3036=_0x1d242b[_0xeb1d5];
_0x1d242b[_0xeb1d5]=_0x1d242b[_0x2d33f0],_0x1d242b[_0x2d33f0]=_0x1a3036;

}for(_0xeb1d5=0x0;
_0xeb1d5<this['letters']['length'];
_0xeb1d5++)this['letters'][_0xeb1d5]['setAngleAnim'](_0x1d242b[_0xeb1d5]);

},'addTarget':function(_0x469c20,_0x186e01,_0x1df0a4){
this['targetPoints']['push'](new Vector2(_0x469c20,_0x186e01)),this['answerCheck']+=_0x1df0a4;

},'checkAnswer':function(){
this['resetLetters']();
if(!this['answered']['includes'](this['answerCheck']))for(var _0x5d5cf8=0x0;
_0x5d5cf8<this['levelData']['Words']['length'];
_0x5d5cf8++){
var _0x4b1faa=this['levelData']['Words'][_0x5d5cf8];
if(this['answerCheck']==_0x4b1faa['answer']['toUpperCase']()){
this['showCorrectAnswer'](_0x4b1faa),ig['soundHandler']['sfxPlayer']['play']('correct'),this['answered']['push'](this['answerCheck']),this['correctCount']+=0x1;
if(this['levelId']>=ig['game']['sessionData']['level']){
ig['game']['gameController']['addCoin'](ig['game']['coinReward']);
for(var _0x5ba145=new Vector2(ig['game']['gameController']['coinBoard']['anchoredPositionX']+0x11,ig['game']['gameController']['coinBoard']['anchoredPositionY']+0xf),_0x5d5cf8=0x0;
0x3>_0x5d5cf8;
_0x5d5cf8++)this['tween']({
'test':!0x0
},0.15*_0x5d5cf8,{
'onComplete':function(){
ig['game']['spawnEntity'](EntityFloatingCoin,ig['responsive']['width']/0x2,0x0,{
'targetPos':_0x5ba145
});

}['bind'](this)
})['start']();

}this['checkWinning']();
break;

}
}
},'resetLetters':function(){
for(var _0x573793=0x0;
_0x573793<this['letters']['length'];
_0x573793++)this['letters'][_0x573793]['reset']();

},'showCorrectAnswer':function(_0x3c2669){
ig['game']['sessionData']['firstTimePlay']&&(ig['game']['sessionData']['firstTimePlay']=!0x1,ig['game']['saveAll'](),null!=this['tutorialHand']&&(this['tutorialHand']['kill'](),this['tutorialHand']=null));
for(var _0x3b2977=0x0;
_0x3b2977<_0x3c2669['answer']['length'];
_0x3b2977++){
var _0x74698c;
_0x74698c='across'==_0x3c2669['orientation']?new Vector2(_0x3c2669['startx']+_0x3b2977,_0x3c2669['starty']):new Vector2(_0x3c2669['startx'],_0x3c2669['starty']+_0x3b2977),_0x74698c=this['findByPos'](_0x74698c['x'],_0x74698c['y']),null!=_0x74698c&&(_0x74698c['hide'](),_0x74698c['setShown'](0.15*_0x3b2977));

}
},'showHintAnswer':function(_0x1d817f){
console['log']('Index\x20:\x20'+_0x1d817f+',\x20length\x20'+this['questions']['length']),this['questions'][_0x1d817f]['setShown'](0x0);
var _0x2b7be4=!0x0,_0x5340e0=!0x0,_0x4a0bad=0x0,_0x45495d=0x0;
_0x1d817f=this['questions'][_0x1d817f]['position'];
for(var _0x35b252=_0x1d817f['x'],_0x38bf5c=_0x1d817f['y'],_0x2e5578=0x0;
_0x2e5578<this['questions']['length'];
_0x2e5578++)this['questions'][_0x2e5578]['position']['x']===_0x1d817f['x']&&(_0x45495d++,this['questions'][_0x2e5578]['answered']||(_0x5340e0=!0x1),this['questions'][_0x2e5578]['position']['y']<_0x38bf5c&&(_0x38bf5c=this['questions'][_0x2e5578]['position']['y'])),this['questions'][_0x2e5578]['position']['y']===_0x1d817f['y']&&(_0x4a0bad++,this['questions'][_0x2e5578]['answered']||(_0x2b7be4=!0x1),this['questions'][_0x2e5578]['position']['x']<_0x35b252&&(_0x35b252=this['questions'][_0x2e5578]['position']['x']));
0x1>=_0x4a0bad&&(_0x2b7be4=!0x1),0x1>=_0x45495d&&(_0x5340e0=!0x1),_0x2b7be4&&(_0x2b7be4=this['findWordByPos'](_0x35b252,_0x1d817f['y'],'across'),null!=_0x2b7be4&&(console['log']('Correct\x20:'+_0x2b7be4['answer']),this['showCorrectAnswer'](_0x2b7be4),this['correctCount']++)),_0x5340e0&&(_0x2b7be4=this['findWordByPos'](_0x1d817f['x'],_0x38bf5c,'down'),null!=_0x2b7be4&&(console['log']('Correct\x20:'+_0x2b7be4['answer']),this['showCorrectAnswer'](_0x2b7be4),this['correctCount']++)),this['checkWinning']();

},'checkWinning':function(){
if(this['correctCount']>=this['levelData']['Words']['length'])this['onWin']();
else{
for(var _0x243eb5=0x0,_0x5ab86a=0x0;
_0x5ab86a<this['questions']['length'];
_0x5ab86a++)this['questions'][_0x5ab86a]['answered']&&_0x243eb5++;
if(_0x243eb5==this['questions']['length'])this['onWin']();

}
},'onWin':function(){
this['isWinning']=!0x0;
var _0x5d947f=ig['game']['gameController']['baseScore']+ig['game']['gameController']['currentLevel']*ig['game']['gameController']['additionScore'],_0x2fb803=Math['floor'](this['bonusTimer']),_0x444042=_0x5d947f+_0x2fb803,_0x18d602=ig['game']['gameController']['checkBestScore'](_0x444042),_0x14eb79=ig['game']['sessionData']['best'][ig['game']['gameController']['currentLevel']];
ig['game']['gameController']['addScore'](_0x444042),ig['game']['gameController']['showResult'](_0x5d947f,_0x2fb803,_0x14eb79,_0x18d602);

},'findByPos':function(_0x16a4d3,_0x143c46){
for(var _0x27e73b=0x0;
_0x27e73b<this['questions']['length'];
_0x27e73b++)if(this['questions'][_0x27e73b]['position']['x']==_0x16a4d3&&this['questions'][_0x27e73b]['position']['y']==_0x143c46)return this['questions'][_0x27e73b];
return null;

},'findWordByPos':function(_0x3df8e4,_0x3eadc8,_0x146ebc){
for(var _0x37e671=0x0;
_0x37e671<this['levelData']['Words']['length'];
_0x37e671++){
var _0x11f83e=this['levelData']['Words'][_0x37e671];
if(_0x11f83e['orientation']==_0x146ebc&&_0x11f83e['startx']==_0x3df8e4&&_0x11f83e['starty']==_0x3eadc8)return _0x11f83e;

}return null;

},'draw':function(){
this['parent']();
var _0x3102a1=ig['system']['context'];
_0x3102a1['font']='40px\x20louisgeorge',_0x3102a1['fillStyle']='#000000',_0x3102a1['textAlign']='center',_0x3102a1['textBaseline']='top',_0x3102a1['fillText'](_STRINGS['Game']['Level']+'\x20'+(ig['game']['gameController']['currentLevel']+0x1),(ig['responsive']['width']+this['size']['x'])/0x2+0x2,0x1b),_0x3102a1['fillStyle']='#ffffff',_0x3102a1['fillText'](_STRINGS['Game']['Level']+'\x20'+(ig['game']['gameController']['currentLevel']+0x1),(ig['responsive']['width']+this['size']['x'])/0x2,0x19),this['timerBar']['draw']((ig['responsive']['width']-this['timerBar']['width'])/0x2,0x55),this['timerFill']['draw']((ig['responsive']['width']-this['timerBar']['width'])/0x2,0x55,0x0,this['timerFill']['height']/0x9*(ig['game']['gameController']['colorIndex']-0x1),this['bonusTimer']/ ig['game']['gameController']['maxBonus']*this['timerFill']['width'],this['timerFill']['height']/0x9),_0x3102a1['beginPath'](),_0x3102a1['lineWidth']=0xf,_0x3102a1['strokeStyle']=this['colorType'][ig['game']['gameController']['colorIndex']-0x1],this['circle']['draw']((ig['responsive']['width']-this['circle']['width'])/0x2,(ig['responsive']['height']-this['circle']['height'])/0x2+ig['responsive']['height']/0x4+0x96);
if(0x0<this['targetPoints']['length']&&this['active']){
for(var _0x5c66fb=0x0;
_0x5c66fb<this['targetPoints']['length']-0x1;
)_0x3102a1['moveTo'](this['targetPoints'][_0x5c66fb]['x'],this['targetPoints'][_0x5c66fb]['y']),_0x3102a1['lineTo'](this['targetPoints'][_0x5c66fb+0x1]['x'],this['targetPoints'][_0x5c66fb+0x1]['y']),_0x3102a1['stroke'](),_0x5c66fb+=0x1;
_0x3102a1['moveTo'](this['targetPoints'][_0x5c66fb]['x'],this['targetPoints'][_0x5c66fb]['y']),_0x3102a1['lineTo'](ig['game']['inputPos']['x'],ig['game']['inputPos']['y']),_0x3102a1['stroke']();

}
},'update':function(){
this['parent'](),!this['isWinning']&&!ig['game']['gameController']['isPaused']&&(this['detectActivation'](),0x0<this['bonusTimer']&&(this['bonusTimer']-=ig['system']['tick']));

},'clearTargets':function(){
this['targetPoints']=[],this['answerCheck']='',this['active']=!0x1;

},'detectActivation':function(){
if(this['active'])ig['domHandler']['getElementById'](document)['mouseleave'](function(){
return ig['input']['clearState']('click'),ig['input']['clearPressed'](),this['clearTargets'](),!0x1;

}['bind'](this)),ig['input']['released']('click')&&(this['checkAnswer'](),this['clearTargets']());
else{
if(ig['input']['state']('click'))return this['active']=!0x0;

}return!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-shuffle')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonShuffle=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'image':new ig['Image']('media/graphics/sprites/game/shuffle-button.png'),'gAlpha':0x0,'targetAlpha':0x1,'centeredScale':!0x0,'onClickCallback':null,'isEnabled':!0x0,'offsetY':0x0,'init':function(_0x21e2ac,_0x3662c2,_0x2ad8ee){
this['parent'](_0x21e2ac,_0x3662c2,_0x2ad8ee),null!=_0x2ad8ee['onClicked']&&(this['onClickCallback']=_0x2ad8ee['onClicked']),this['size']={
'x':this['image']['width'],'y':this['image']['height']
};

},'update':function(){
this['pos']={
'x':ig['system']['width']/0x2-this['size']['x']/0x2+0xf0,'y':ig['system']['height']/0x2+(ig['responsive']['height']/0x4+0x122)-this['size']['y']/0x2+this['offsetY']
},this['parent']();

},'draw':function(){
this['parent'](),ig['system']['context']['save'](),ig['system']['context']['globalAlpha']=this['isEnabled']?0x1:0.5,this['image']['draw'](this['pos']['x'],this['pos']['y']),ig['system']['context']['restore']();

},'clicked':function(){
!ig['game']['gameController']['isPaused']&&this['isEnabled']&&(this['pressed']=!0x0,this['tween']({
'offsetY':0x14
},0.2,{

})['start'](),ig['soundHandler']['sfxPlayer']['play']('button'));

},'leave':function(){
this['pressed']&&(0x0!=this['offsetY']&&this['tween']({
'offsetY':0x0
},0.2,{

})['start'](),this['pressed']=!0x1);

},'clicking':function(){

},'released':function(){
!ig['game']['gameController']['isPaused']&&this['isEnabled']&&this['pressed']&&(this['isEnabled']=!0x1,this['tween']({
'offsetY':0x0
},0.2,{
'onComplete':function(){
setTimeout(function(){
this['isEnabled']=!0x0;

}['bind'](this),0x3e8);
if(null!=this['onClickCallback'])this['onClickCallback']();

}['bind'](this)
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-setting')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSetting=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/btn-settings-small.png',0x46,0x46),'size':{
'x':0x46,'y':0x46
},'gAlpha':0x0,'targetAlpha':0x1,'centeredScale':!0x0,'onClickCallback':null,'isEnabled':!0x0,'init':function(_0x2a83be,_0x48e21c,_0x498ffc){
this['parent'](_0x2a83be,_0x48e21c,_0x498ffc),null!=_0x498ffc['onClicked']&&(this['onClickCallback']=_0x498ffc['onClicked']),this['addAnim']('idle',0x1,[0x0]),this['setAnchoredPosition'](0x19,0x19,'top-left'),this['startYPos']=this['anchoredPositionY'];

},'clicked':function(){
this['isEnabled']&&(this['pressed']=!0x0,this['tween']({
'anchoredPositionY':this['startYPos']+0x14
},0.2,{

})['start'](),ig['soundHandler']['sfxPlayer']['play']('button'));

},'leave':function(){
this['pressed']&&(this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start'](),this['pressed']=!0x1);

},'clicking':function(){

},'released':function(){
this['isEnabled']&&this['pressed']&&(this['isEnabled']=!0x1,this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
this['isEnabled']=!0x0;
if(null!=this['onClickCallback'])this['onClickCallback']();

}['bind'](this)
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.score-board')['requires']('game.entities.buttons.button')['defines'](function(){
EntityScoreBoard=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/score.png',0xa0,0x3c),'size':{
'x':0xa0,'y':0x3c
},'gAlpha':0x0,'targetAlpha':0x1,'centeredScale':!0x0,'onClickCallback':null,'isEnabled':!0x0,'init':function(_0x4372ea,_0x240a8d,_0x361266){
this['parent'](_0x4372ea,_0x240a8d,_0x361266),null!=_0x361266['onClicked']&&(this['onClickCallback']=_0x361266['onClicked']),this['addAnim']('idle',0x1,[0x0]),this['setAnchoredPosition'](-0x19-this['size']['x'],0x3c,'top-right');

},'clicked':function(){

},'draw':function(){
this['parent']();
var _0x6742fa=ig['system']['context'];
_0x6742fa['font']='30px\x20louisgeorge',_0x6742fa['fillStyle']='#ffffff',_0x6742fa['textAlign']='center',_0x6742fa['textBaseline']='middle',_0x6742fa['fillText'](_STRINGS['Game']['Score'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']-this['size']['y']/0x2),_0x6742fa['fillText'](ig['game']['sessionData']['score'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2);

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-restart')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonRestart=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/popup/btn-restart.png',0x73,0x73),'size':{
'x':0x73,'y':0x73
},'gAlpha':0x0,'targetAlpha':0x1,'onClickCallback':null,'isEnabled':!0x0,'init':function(_0x40d889,_0x2c1ad0,_0x4a1cb8){
this['parent'](_0x40d889,_0x2c1ad0,_0x4a1cb8),null!=_0x4a1cb8['onClicked']&&(this['onClickCallback']=_0x4a1cb8['onClicked']),this['setAnchoredPosition'](_0x40d889-this['size']['x']/0x2,_0x2c1ad0-this['size']['y']/0x2,'center-middle'),this['addAnim']('idle',0x1,[0x0]),this['startYPos']=this['anchoredPositionY'],ig['global']['wm']||this['setScale'](0.1,0.001);

},'show':function(){
this['setScale'](0x1,0x1);

},'clicked':function(){
this['isEnabled']&&(this['pressed']=!0x0,this['tween']({
'anchoredPositionY':this['startYPos']+0xa
},0.2,{

})['start'](),ig['soundHandler']['sfxPlayer']['play']('button'));

},'clicking':function(){

},'draw':function(){
this['parent']();

},'leave':function(){
this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start'](),this['pressed']=!0x1;

},'released':function(){
this['isEnabled']&&this['pressed']&&(this['isEnabled']=!0x1,this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
this['isEnabled']=!0x0;
if(null!=this['onClickCallback'])this['onClickCallback']();

}['bind'](this)
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-continue')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonContinue=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/popup/btn-play.png',0x73,0x73),'size':{
'x':0x73,'y':0x73
},'gAlpha':0x0,'targetAlpha':0x1,'onClickCallback':null,'isEnabled':!0x0,'init':function(_0x306670,_0x3b9d05,_0x40b810){
this['parent'](_0x306670,_0x3b9d05,_0x40b810),null!=_0x40b810['onClicked']&&(this['onClickCallback']=_0x40b810['onClicked']),this['setAnchoredPosition'](_0x306670-this['size']['x']/0x2,_0x3b9d05-this['size']['y']/0x2,'center-middle'),this['addAnim']('idle',0x1,[0x0]),this['startYPos']=this['anchoredPositionY'],ig['global']['wm']||this['setScale'](0.1,0.001);

},'show':function(){
this['setScale'](0x1,0x1);

},'clicked':function(){
this['isEnabled']&&(this['pressed']=!0x0,this['tween']({
'anchoredPositionY':this['startYPos']+0xa
},0.2,{

})['start'](),ig['soundHandler']['sfxPlayer']['play']('button'));

},'clicking':function(){

},'draw':function(){
this['parent']();

},'leave':function(){
this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start'](),this['pressed']=!0x1;

},'released':function(){
this['isEnabled']&&this['pressed']&&(this['isEnabled']=!0x1,this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
this['isEnabled']=!0x0;
if(null!=this['onClickCallback'])this['onClickCallback']();

}['bind'](this)
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.paused-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.buttons.button-toggle','game.entities.buttons.button-home','game.entities.buttons.button-restart','game.entities.buttons.button-continue')['defines'](function(){
EntityPausedController=EntityPopupController['extend']({
'bg':new ig['Image']('media/graphics/sprites/game/popup/popup.png'),'musicImg':new ig['Image']('media/graphics/sprites/game/popup/music.png'),'soundImg':new ig['Image']('media/graphics/sprites/game/popup/sound.png'),'init':function(_0x4fcccb,_0xe62815,_0x36d372){
this['parent'](_0x4fcccb,_0xe62815,_0x36d372),this['setAnchoredPosition'](0x0,0x0,'middle-center'),_0x4fcccb=ig['game']['getMusicVolume'](),_0xe62815=ig['game']['getSoundVolume'](),this['musicToggle']=this['spawnEntity'](EntityButtonToggle,0x19,-0x4b,{
'zIndex':this['zIndex']+0xa,'state':_0x4fcccb,'onClicked':function(_0x2680ed){
this['changeBGMVolume'](_0x2680ed);

}['bind'](this)
}),this['soundToggle']=this['spawnEntity'](EntityButtonToggle,0x19,0x19,{
'zIndex':this['zIndex']+0xa,'state':_0xe62815,'onClicked':function(_0x2969e8){
this['changeSFXVolume'](_0x2969e8);

}['bind'](this)
}),this['buttonHome']=this['spawnEntity'](EntityButtonHome,-0x82,0xaf,{
'zIndex':this['zIndex']+0xa,'onClicked':function(){
this['returnToTitle']();

}['bind'](this)
}),this['buttonRestart']=this['spawnEntity'](EntityButtonRestart,0x0,0xaf,{
'zIndex':this['zIndex']+0xa,'onClicked':function(){
this['restartGame']();

}['bind'](this)
}),this['buttonContinue']=this['spawnEntity'](EntityButtonContinue,0x82,0xaf,{
'zIndex':this['zIndex']+0xa,'onClicked':function(){
this['continueGame']();

}['bind'](this)
}),this['buttonHome']['show'](),this['buttonRestart']['show'](),this['buttonContinue']['show'](),ig['game']['sortEntitiesDeferred']();

},'draw':function(){
this['parent'](),this['bg']['draw'](this['pos']['x']-this['bg']['width']/0x2,this['pos']['y']-this['bg']['height']/0x2);
var _0x3bd1d0=ig['system']['context'];
_0x3bd1d0['font']='40px\x20louisgeorge',_0x3bd1d0['fillStyle']='#50398b',_0x3bd1d0['textAlign']='center',_0x3bd1d0['textBaseline']='middle',_0x3bd1d0['fillText'](_STRINGS['Game']['Pause'],this['pos']['x'],this['pos']['y']-0xaf),this['musicImg']['draw'](this['pos']['x']-0x32-this['musicImg']['width'],this['pos']['y']-0x4b-this['musicImg']['height']/0x2),this['soundImg']['draw'](this['pos']['x']-0x32-this['soundImg']['width'],this['pos']['y']+0x19-this['soundImg']['height']/0x2);

},'changeBGMVolume':function(_0x22aca5){
_0x22aca5?ig['soundHandler']['unmuteBGM'](!0x0):ig['soundHandler']['muteBGM'](!0x0),ig['game']['setMusicVolume'](_0x22aca5);

},'changeSFXVolume':function(_0x266f1c){
_0x266f1c?ig['soundHandler']['unmuteSFX'](!0x0):ig['soundHandler']['muteSFX'](!0x0),ig['game']['setSoundVolume'](_0x266f1c);

},'continueGame':function(){
ig['game']['gameController']['hideSetting']();

},'restartGame':function(){
ig['game']['gameController']['hideSetting'](),ig['game']['gameController']['resetLevel']();

},'returnToTitle':function(){
ig['game']['gameController']['returnToTitle']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.result-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.buttons.button-home','game.entities.buttons.button-restart','game.entities.buttons.button-continue')['defines'](function(){
EntityResultController=EntityPopupController['extend']({
'bg':new ig['Image']('media/graphics/sprites/game/popup/popup-gameover.png'),'highScoreImg':new ig['Image']('media/graphics/sprites/game/popup-highscore.png'),'baseScore':0x0,'bonusScore':0x0,'bestScore':0x0,'totalScore':0x0,'isHighScore':!0x1,'countingTimer':null,'bannerScale':0x0,'init':function(_0x1fe5ce,_0x5799f9,_0x254df6){
this['parent'](_0x1fe5ce,_0x5799f9,_0x254df6),this['setAnchoredPosition'](0x0,-ig['responsive']['height'],'middle-center'),ig['game']['gameController']['currentLevel']<ig['wordsdb']['Groups'][0x0]['Levels']['length']-0x1?(this['buttonHome']=this['spawnEntity'](EntityButtonHome,-0x82,0xc8,{
'controller':this,'zIndex':this['zIndex']+0xa,'onClicked':function(){
this['returnToTitle']();

}['bind'](this)
}),this['buttonRestart']=this['spawnEntity'](EntityButtonRestart,0x0,0xc8,{
'controller':this,'zIndex':this['zIndex']+0xa,'onClicked':function(){
this['restartGame']();

}['bind'](this)
}),this['buttonContinue']=this['spawnEntity'](EntityButtonContinue,0x82,0xc8,{
'controler':this,'zIndex':this['zIndex']+0xa,'onClicked':function(){
this['continueGame']();

}['bind'](this)
})):(this['buttonHome']=this['spawnEntity'](EntityButtonHome,-0x50,0xc8,{
'controller':this,'zIndex':this['zIndex']+0xa,'onClicked':function(){
this['returnToTitle']();

}['bind'](this)
}),this['buttonRestart']=this['spawnEntity'](EntityButtonRestart,0x50,0xc8,{
'controller':this,'zIndex':this['zIndex']+0xa,'onClicked':function(){
this['restartGame']();

}['bind'](this)
})),ig['game']['sortEntitiesDeferred'](),this['totalScore']=this['baseScore']+this['bonusScore'],this['scoreText']=this['bonusText']=this['totalText']='---',this['tween']({
'anchoredPositionY':0x0
},0.2,{
'onComplete':function(){
this['buttonHome']['show'](),this['buttonRestart']['show'](),null!=this['buttonContinue']&&this['buttonContinue']['show'](),this['countingTimer']=new ig['Timer'](0.6),this['currentCount']=0x1,this['countSFX']=!0x0,this['countShortSFX']=!0x1,this['dt0']=0.995;

}['bind'](this)
})['start'](),ig['soundHandler']['sfxPlayer']['play']('levelComplete');

},'draw':function(){
this['parent']();
var _0x2f7949=ig['system']['context'];
_0x2f7949['fillStyle']='#ffffff',_0x2f7949['globalAlpha']=0.5,_0x2f7949['fillRect'](0x0,0x0,ig['responsive']['width'],ig['responsive']['height']),_0x2f7949['globalAlpha']=0x1,this['bg']['draw'](this['pos']['x']-this['bg']['width']/0x2,this['pos']['y']-this['bg']['height']/0x2),_0x2f7949['font']='45px\x20louisgeorge',_0x2f7949['fillStyle']='#27a2ff',_0x2f7949['textAlign']='center',_0x2f7949['textBaseline']='middle',_0x2f7949['fillText'](_STRINGS['Game']['Score'],this['pos']['x'],this['pos']['y']-0xaa),_0x2f7949['font']='35px\x20louisgeorge',_0x2f7949['fillStyle']='#50398b',_0x2f7949['fillText'](this['scoreText'],this['pos']['x'],this['pos']['y']-0x82),_0x2f7949['font']='45px\x20louisgeorge',_0x2f7949['fillStyle']='#ff4d4d',_0x2f7949['fillText'](_STRINGS['Game']['Bonus'],this['pos']['x'],this['pos']['y']-0x3c),_0x2f7949['font']='35px\x20louisgeorge',_0x2f7949['fillStyle']='#50398b',_0x2f7949['fillText'](this['bonusText'],this['pos']['x'],this['pos']['y']-0x14),_0x2f7949['font']='45px\x20louisgeorge',_0x2f7949['fillStyle']='#c93afd',_0x2f7949['fillText'](_STRINGS['Game']['Total'],this['pos']['x'],this['pos']['y']+0x3c),_0x2f7949['font']='35px\x20louisgeorge',_0x2f7949['fillStyle']='#50398b',_0x2f7949['fillText'](this['totalText'],this['pos']['x'],this['pos']['y']+0x64),this['isHighScore']&&ig['responsive']['drawScaledImage'](this['highScoreImg'],this['pos']['x']+0x41+this['highScoreImg']['width']/0x2,this['pos']['y']+0x3c,this['bannerScale'],this['bannerScale'],0.5,0.5);

},'continueGame':function(){
ig['game']['gameController']['hideResult'](),ig['game']['gameController']['continueLevel']();

},'restartGame':function(){
ig['game']['gameController']['hideResult'](),ig['game']['gameController']['resetLevel']();

},'returnToTitle':function(){
ig['game']['gameController']['returnToTitle']();

},'update':function(){
this['parent']();
if(this['countingTimer']){
var _0x42810f=this['countingTimer']['delta']();
0x0>_0x42810f||(this['countSFX']&&(ig['soundHandler']['sfxPlayer']['play']('counting'),this['countSFX']=!0x1),this['countShortSFX']&&(ig['soundHandler']['sfxPlayer']['play']('countingShort'),this['countShortSFX']=!0x1),0x1===this['currentCount']?this['scoreText']=Math['floor'](this['baseScore']*_0x42810f)['toLocaleString']():0x2===this['currentCount']?this['bonusText']=Math['floor'](this['bonusScore']*_0x42810f)['toLocaleString']():0x3===this['currentCount']&&(this['totalText']=Math['floor'](this['totalScore']*_0x42810f)['toLocaleString']()),_0x42810f>this['dt0']&&(0x1===this['currentCount']?this['scoreText']=this['baseScore']['toLocaleString']():0x2===this['currentCount']?this['bonusText']=this['bonusScore']['toLocaleString']():0x3===this['currentCount']&&(this['totalText']=this['totalScore']['toLocaleString']()),this['currentCount']++,0x3<this['currentCount']?(this['tween']({
'bannerScale':0x1
},0.2,{

})['start'](),this['countingTimer']=null):0x2===this['currentCount']&&0x0===this['bonusScore']?(this['countShortSFX']=!0x0,this['countSFX']=!0x1,this['countingTimer']['set'](0.2),this['dt0']=0.214):(this['countSFX']=!0x0,this['countingTimer']['set'](0.2),this['dt0']=0.995)));

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.coin-board')['requires']('game.entities.buttons.button')['defines'](function(){
EntityCoinBoard=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/coins.png',0xc8,0x4b),'size':{
'x':0xc8,'y':0x4b
},'gAlpha':0x0,'targetAlpha':0x1,'centeredScale':!0x0,'onClickCallback':null,'isEnabled':!0x0,'init':function(_0x3fa44e,_0x462ef0,_0xf15bc5){
this['parent'](_0x3fa44e,_0x462ef0,_0xf15bc5),null!=_0xf15bc5['onClicked']&&(this['onClickCallback']=_0xf15bc5['onClicked']),this['addAnim']('idle',0x1,[0x0]),this['setAnchoredPosition'](this['pos']['x'],this['pos']['y']-this['size']['y']/0x2,'middle-left');

},'clicked':function(){

},'draw':function(){
this['parent']();
var _0x5b9a2d=ig['system']['context'];
_0x5b9a2d['font']='30px\x20louisgeorge',_0x5b9a2d['fillStyle']='#ffffff',_0x5b9a2d['textAlign']='center',_0x5b9a2d['textBaseline']='middle',_0x5b9a2d['fillText'](ig['game']['sessionData']['coin'],this['pos']['x']+this['size']['x']/0x2+0x19,this['pos']['y']+this['size']['y']/0x2+0x2);

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-hint')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHint=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'imageOn':new ig['Image']('media/graphics/sprites/game/btn-hint.png'),'imageOff':new ig['Image']('media/graphics/sprites/game/btn-hint-off.png'),'coinImage':new ig['Image']('media/graphics/sprites/game/coins-single.png'),'size':{
'x':0xaf,'y':0xaf
},'gAlpha':0x0,'targetAlpha':0x1,'centeredScale':!0x0,'onClickCallback':null,'isEnabled':!0x0,'init':function(_0x409b8c,_0x44be2e,_0xe4177c){
this['parent'](_0x409b8c,_0x44be2e,_0xe4177c),null!=_0xe4177c['onClicked']&&(this['onClickCallback']=_0xe4177c['onClicked']),this['setAnchoredPosition'](_0x409b8c-this['size']['x'],_0x44be2e-this['size']['y']/0x2,'middle-right'),this['startYPos']=this['anchoredPositionY'];

},'draw':function(){
this['parent'](),ig['game']['sessionData']['coin']>=ig['game']['hintPrice']?this['imageOn']['draw'](this['pos']['x'],this['pos']['y']):this['imageOff']['draw'](this['pos']['x'],this['pos']['y']);
var _0x176325=ig['system']['context'];
_0x176325['font']='30px\x20louisgeorge',_0x176325['fillStyle']='#ffffff',_0x176325['textAlign']='center',_0x176325['textBaseline']='middle',_0x176325['fillText']('$'+ig['game']['hintPrice'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+0x7d);

},'clicked':function(){
!ig['game']['gameController']['isPaused']&&this['isEnabled']&&ig['game']['sessionData']['coin']>=ig['game']['hintPrice']&&(this['pressed']=!0x0,this['tween']({
'anchoredPositionY':this['startYPos']+0x14
},0.2,{

})['start'](),ig['soundHandler']['sfxPlayer']['play']('button'));

},'leave':function(){
this['pressed']&&(this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start'](),this['pressed']=!0x1);

},'clicking':function(){

},'released':function(){
!ig['game']['gameController']['isPaused']&&this['isEnabled']&&(this['pressed']&&ig['game']['sessionData']['coin']>=ig['game']['hintPrice'])&&(this['isEnabled']=!0x1,this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
this['isEnabled']=!0x0;
if(null!=this['onClickCallback'])this['onClickCallback']();

}['bind'](this)
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','game.entities.controllers.puzzle-controller','game.entities.buttons.button-shuffle','game.entities.buttons.button-setting','game.entities.gameplay.score-board','game.entities.controllers.paused-controller','game.entities.controllers.result-controller','game.entities.gameplay.coin-board','game.entities.buttons.button-hint')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'bg':[new ig['Image']('media/graphics/sprites/backgrounds/background1.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background2.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background3.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background4.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background5.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background6.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background7.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background8.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background9.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background10.jpg')],'uiBar':new ig['Image']('media/graphics/sprites/game/bar.png'),'isPaused':!0x1,'currentLevel':0x0,'currentPuzzle':null,'settingBtn':null,'levelsBtn':null,'colorIndex':0x0,'baseScore':0x64,'additionScore':0xc8,'maxBonus':0x12c,'init':function(_0x2f0a1a,_0x24fae2,_0x131777){
this['parent'](_0x2f0a1a,_0x24fae2,_0x131777),ig['game']['titleController']=null,ig['game']['gameController']=this,this['shuffleBg'](),this['settingBtn']=ig['game']['spawnEntity'](EntityButtonSetting,0x0,0x0,{
'zIndex':this['zIndex']+0x1,'onClicked':function(){
this['showSettingPanel']();

}['bind'](this)
}),this['scoreBoard']=ig['game']['spawnEntity'](EntityScoreBoard,0x0,0x0,{
'zIndex':this['zIndex']+0x1
}),this['coinBoard']=ig['game']['spawnEntity'](EntityCoinBoard,0xf,ig['responsive']['height']/0x4,{
'zIndex':this['zIndex']+0x1
}),this['hintBtn']=ig['game']['spawnEntity'](EntityButtonHint,-0x19,ig['responsive']['height']/0x4,{
'zIndex':this['zIndex']+0x1,'onClicked':function(){
this['onBuyHint']();

}['bind'](this)
}),this['currentLevel']=ig['game']['currentLevel'],this['createPuzzle']();

},'createShuffleButton':function(){
this['shuffleBtn']||(this['shuffleBtn']=ig['game']['spawnEntity'](EntityButtonShuffle,-0x19,ig['responsive']['height']/0x4,{
'zIndex':this['zIndex']+0x1,'onClicked':function(){
this['onClickShuffle']();

}['bind'](this)
}));

},'onClickShuffle':function(){
this['currentPuzzle']&&this['currentPuzzle']['shuffleLettersBlock']();

},'shuffleBg':function(){
var _0x4caa0e=Math['floor'](0xa*Math['random']());
this['currentBg']=this['bg'][_0x4caa0e],this['colorIndex']=Math['floor'](0x9*Math['random']()+0x1);

},'onBuyHint':function(){
if(ig['game']['sessionData']['coin']>=ig['game']['hintPrice']){
var _0x431bcb=this['findHiddenQuestion']();
-0x1!=_0x431bcb&&(this['currentPuzzle']['showHintAnswer'](_0x431bcb),this['addCoin'](-ig['game']['hintPrice']));

}
},'findHiddenQuestion':function(){
for(var _0x549d15=[],_0x492d41=0x0;
_0x492d41<this['currentPuzzle']['questions']['length'];
_0x492d41++)this['currentPuzzle']['questions'][_0x492d41]['answered']||_0x549d15['push'](this['currentPuzzle']['questions'][_0x492d41]);
if(0x0>=_0x549d15['length'])return-0x1;
return _0x492d41=Math['floor'](Math['random']()*_0x549d15['length']),_0x549d15[_0x492d41]['index'];

},'draw':function(){
this['parent']();
var _0x1417bb=ig['system']['context'];
_0x1417bb['fillStyle']='#ffffff',_0x1417bb['fillRect'](0x0,0x0,ig['responsive']['width'],ig['responsive']['height']);
var _0x1417bb=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x57dbc1;
_0x57dbc1=ig['responsive']['width']>ig['responsive']['height']?ig['responsive']['width']/this['currentBg']['width']:ig['responsive']['height']/this['currentBg']['height'],ig['responsive']['drawScaledImage'](this['currentBg'],_0x1417bb['x'],_0x1417bb['y'],_0x57dbc1,_0x57dbc1,0.5,0.5),this['uiBar']['draw'](0x0,0x0);
if(ig['responsive']['width']>this['uiBar']['width']){
_0x1417bb=Math['ceil'](ig['responsive']['width']/this['uiBar']['width']);
for(i=0x1;
i<_0x1417bb;
i++)this['uiBar']['draw'](i*this['uiBar']['width'],0x0);

}
},'showSettingPanel':function(){
null==this['settingPanel']&&(this['settingPanel']=ig['game']['spawnEntity'](EntityPausedController,0x0,0x0,{
'zIndex':this['zIndex']+0xa,'controller':this
}),this['setButtonsActive'](!0x1),this['isPaused']=!0x0);

},'showLevelsPanel':function(){

},'update':function(){

},'createPuzzle':function(){
ig['game']['sessionData']['firstTimePlay']||this['createShuffleButton'](),this['currentPuzzle']=ig['game']['spawnEntity'](EntityPuzzleController,0x0,0x0,{
'zIndex':this['zIndex']+0x1,'levelData':ig['wordsdb']['Groups'][0x0]['Levels'][this['currentLevel']],'levelId':this['currentLevel']
});

},'setButtonsActive':function(_0x220d80){
this['settingBtn']['isEnabled']=_0x220d80;

},'onWinLevel':function(){
if(this['currentLevel']<ig['wordsdb']['Groups'][0x0]['Levels']['length']-0x1){
var _0x5479ed=this['currentLevel']+0x1;
_0x5479ed>ig['game']['sessionData']['level']&&(ig['game']['sessionData']['level']=_0x5479ed,ig['game']['saveAll']());

}
},'continueLevel':function(){
this['currentLevel']<ig['wordsdb']['Groups'][0x0]['Levels']['length']-0x1&&(this['currentLevel']+=0x1,this['resetLevel']());

},'resetLevel':function(){
null!=this['currentPuzzle']&&this['currentPuzzle']['kill'](),this['shuffleBg'](),this['createPuzzle']();

},'returnToTitle':function(){
ig['game']['director']['previousLevel']();

},'hideSetting':function(){
this['setButtonsActive'](!0x0),this['settingPanel']&&(this['settingPanel']['kill'](),this['settingPanel']=null),this['isPaused']=!0x1;

},'showResult':function(_0x26b528,_0x1613d5,_0x3cf151,_0x399d26){
this['setButtonsActive'](!0x1),this['onWinLevel'](),this['isPaused']=!0x0,null==this['result']&&setTimeout(function(){
this['result']=ig['game']['spawnEntity'](EntityResultController,0x0,0x0,{
'zIndex':this['zIndex']+0x14,'baseScore':_0x26b528,'bonusScore':_0x1613d5,'bestScore':_0x3cf151,'isHighScore':_0x399d26
});

}['bind'](this),0x3e8);

},'hideResult':function(){
this['setButtonsActive'](!0x0),this['result']['kill'](),this['result']=null,this['isPaused']=!0x1;

},'addScore':function(_0x550fb1){
ig['game']['sessionData']['score']+=_0x550fb1,ig['game']['saveAll']();

},'addCoin':function(_0x40bb05){
ig['game']['sessionData']['coin']+=_0x40bb05,ig['game']['saveAll']();
if(0x0<_0x40bb05){
var _0x341a28=new Vector2(this['coinBoard']['anchoredPositionX'],this['coinBoard']['anchoredPositionY']);
for(_0x40bb05=0x0;
0x5>_0x40bb05;
_0x40bb05++)this['tween']({
'test':!0x0
},0.15,{
'onComplete':function(){
ig['game']['spawnEntity'](EntityFloatingCoin,ig['responsive']['width']/0x2,0x0,{
'targetPos':_0x341a28
});

}['bind'](this)
})['start']();

}
},'checkBestScore':function(_0xf41d07){
var _0x172492;
return ig['game']['sessionData']['best']['length']>this['currentLevel']?_0xf41d07>ig['game']['sessionData']['best'][this['currentLevel']]&&(ig['game']['sessionData']['best'][this['currentLevel']]=_0xf41d07,_0x172492=!0x1):(ig['game']['sessionData']['best']['push'](_0xf41d07),_0x172492=!0x0),ig['game']['saveAll'](),_0x172492;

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

}),ig['baked']=!0x0,ig['module']('game.database.wordsdb')['defines'](function(){
ig['wordsdb']={
'Groups':[{
'GroupName':'1','Levels':[{
'Level':0x0,'Letter':['g','y','m'],'Words':[{
'answer':'gym','startx':0x0,'starty':0x0,'orientation':'across'
},{
'answer':'my','startx':0x2,'starty':0x0,'orientation':'down'
}]
},{
'Level':0x1,'Letter':['f','o','r'],'Words':[{
'answer':'of','startx':0x1,'starty':0x1,'orientation':'down'
},{
'answer':'or','startx':0x2,'starty':0x0,'orientation':'down'
},{
'answer':'for','startx':0x0,'starty':0x1,'orientation':'across'
}]
},{
'Level':0x2,'Letter':['g','o','d'],'Words':[{
'answer':'go','startx':0x0,'starty':0x1,'orientation':'across'
},{
'answer':'god','startx':0x1,'starty':0x0,'orientation':'down'
},{
'answer':'dog','startx':0x1,'starty':0x2,'orientation':'across'
}]
},{
'Level':0x3,'Letter':['n','o','s'],'Words':[{
'answer':'no','startx':0x0,'starty':0x1,'orientation':'across'
},{
'answer':'son','startx':0x1,'starty':0x0,'orientation':'down'
},{
'answer':'so','startx':0x1,'starty':0x0,'orientation':'across'
}]
},{
'Level':0x4,'Letter':['n','e','g','t','a'],'Words':[{
'answer':'ant','startx':0x0,'starty':0x2,'orientation':'across'
},{
'answer':'gate','startx':0x2,'starty':0x0,'orientation':'down'
},{
'answer':'agent','startx':0x1,'starty':0x0,'orientation':'across'
}]
},{
'Level':0x5,'Letter':['i','d','b','r'],'Words':[{
'answer':'bid','startx':0x0,'starty':0x3,'orientation':'across'
},{
'answer':'rib','startx':0x0,'starty':0x1,'orientation':'down'
},{
'answer':'bird','startx':0x2,'starty':0x0,'orientation':'down'
}]
},{
'Level':0x6,'Letter':['i','h','c','r','a'],'Words':[{
'answer':'air','startx':0x2,'starty':0x2,'orientation':'across'
},{
'answer':'rich','startx':0x4,'starty':0x2,'orientation':'down'
},{
'answer':'chair','startx':0x2,'starty':0x0,'orientation':'down'
},{
'answer':'car','startx':0x0,'starty':0x4,'orientation':'across'
}]
},{
'Level':0x7,'Letter':['d','t','i','e'],'Words':[{
'answer':'tie','startx':0x0,'starty':0x1,'orientation':'across'
},{
'answer':'tide','startx':0x1,'starty':0x0,'orientation':'down'
},{
'answer':'edit','startx':0x1,'starty':0x3,'orientation':'across'
},{
'answer':'diet','startx':0x3,'starty':0x2,'orientation':'down'
}]
},{
'Level':0x8,'Letter':'egadrn'['split'](''),'Words':[{
'answer':'ear','startx':0x0,'starty':0x2,'orientation':'across'
},{
'answer':'read','startx':0x0,'starty':0x1,'orientation':'down'
},{
'answer':'garden','startx':0x2,'starty':0x0,'orientation':'down'
},{
'answer':'drag','startx':0x2,'starty':0x3,'orientation':'across'
}]
},{
'Level':0x9,'Letter':['n','a','e','r','l'],'Words':[{
'answer':'ran','startx':0x2,'starty':0x6,'orientation':'across'
},{
'answer':'real','startx':0x3,'starty':0x4,'orientation':'down'
},{
'answer':'near','startx':0x0,'starty':0x4,'orientation':'across'
},{
'answer':'learn','startx':0x0,'starty':0x0,'orientation':'down'
}]
},{
'Level':0xa,'Letter':['o','n','p','e','h'],'Words':[{
'answer':'one','startx':0x1,'starty':0x2,'orientation':'across'
},{
'answer':'phone','startx':0x1,'starty':0x0,'orientation':'down'
},{
'answer':'pen','startx':0x0,'starty':0x4,'orientation':'across'
},{
'answer':'open','startx':0x0,'starty':0x0,'orientation':'across'
}]
},{
'Level':0xb,'Letter':'rstise'['split'](''),'Words':[{
'answer':'sit','startx':0x3,'starty':0x0,'orientation':'across'
},{
'answer':'tire','startx':0x5,'starty':0x0,'orientation':'down'
},{
'answer':'sister','startx':0x3,'starty':0x0,'orientation':'down'
},{
'answer':'rise','startx':0x0,'starty':0x4,'orientation':'across'
},{
'answer':'rest','startx':0x3,'starty':0x5,'orientation':'across'
}]
},{
'Level':0xc,'Letter':'tlearv'['split'](''),'Words':[{
'answer':'art','startx':0x0,'starty':0x1,'orientation':'across'
},{
'answer':'travel','startx':0x1,'starty':0x0,'orientation':'down'
},{
'answer':'tale','startx':0x3,'starty':0x2,'orientation':'across'
},{
'answer':'later','startx':0x1,'starty':0x5,'orientation':'across'
},{
'answer':'alter','startx':0x4,'starty':0x2,'orientation':'down'
}]
},{
'Level':0xd,'Letter':['k','c','a','l','b'],'Words':[{
'answer':'lab','startx':0x3,'starty':0x1,'orientation':'across'
},{
'answer':'lack','startx':0x4,'starty':0x0,'orientation':'down'
},{
'answer':'black','startx':0x0,'starty':0x3,'orientation':'across'
},{
'answer':'cab','startx':0x2,'starty':0x2,'orientation':'down'
},{
'answer':'back','startx':0x0,'starty':0x3,'orientation':'down'
}]
},{
'Level':0xe,'Letter':['o','l','e','n','a'],'Words':[{
'answer':'neo','startx':0x0,'starty':0x5,'orientation':'across'
},{
'answer':'lone','startx':0x0,'starty':0x3,'orientation':'down'
},{
'answer':'loan','startx':0x2,'starty':0x4,'orientation':'down'
},{
'answer':'lean','startx':0x2,'starty':0x4,'orientation':'across'
},{
'answer':'alone','startx':0x3,'starty':0x0,'orientation':'down'
}]
},{
'Level':0xf,'Letter':'anldis'['split'](''),'Words':[{
'answer':'sail','startx':0x3,'starty':0x1,'orientation':'across'
},{
'answer':'sand','startx':0x0,'starty':0x5,'orientation':'across'
},{
'answer':'land','startx':0x6,'starty':0x1,'orientation':'down'
},{
'answer':'island','startx':0x3,'starty':0x0,'orientation':'down'
},{
'answer':'dial','startx':0x0,'starty':0x2,'orientation':'across'
}]
},{
'Level':0x10,'Letter':'ceentr'['split'](''),'Words':[{
'answer':'teen','startx':0x3,'starty':0x3,'orientation':'down'
},{
'answer':'tree','startx':0x1,'starty':0x5,'orientation':'across'
},{
'answer':'recent','startx':0x1,'starty':0x0,'orientation':'down'
},{
'answer':'enter','startx':0x1,'starty':0x3,'orientation':'across'
},{
'answer':'center','startx':0x0,'starty':0x1,'orientation':'across'
}]
},{
'Level':0x11,'Letter':'hremot'['split'](''),'Words':[{
'answer':'hot','startx':0x3,'starty':0x3,'orientation':'across'
},{
'answer':'mother','startx':0x3,'starty':0x0,'orientation':'down'
},{
'answer':'more','startx':0x0,'starty':0x4,'orientation':'across'
},{
'answer':'home','startx':0x1,'starty':0x3,'orientation':'down'
},{
'answer':'hero','startx':0x0,'starty':0x1,'orientation':'across'
}]
},{
'Level':0x12,'Letter':['h','a','c','e','t'],'Words':[{
'answer':'eat','startx':0x4,'starty':0x1,'orientation':'across'
},{
'answer':'teach','startx':0x2,'starty':0x2,'orientation':'down'
},{
'answer':'heat','startx':0x4,'starty':0x0,'orientation':'down'
},{
'answer':'each','startx':0x0,'starty':0x5,'orientation':'across'
},{
'answer':'cheat','startx':0x0,'starty':0x3,'orientation':'across'
}]
},{
'Level':0x13,'Letter':'fhltig'['split'](''),'Words':[{
'answer':'hit','startx':0x3,'starty':0x3,'orientation':'across'
},{
'answer':'light','startx':0x3,'starty':0x0,'orientation':'down'
},{
'answer':'gift','startx':0x0,'starty':0x4,'orientation':'across'
},{
'answer':'flight','startx':0x1,'starty':0x1,'orientation':'across'
},{
'answer':'fight','startx':0x1,'starty':0x3,'orientation':'down'
}]
}]
}]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.scale','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.title','game.levels.game','game.database.wordsdb')['defines'](function(){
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
'name':'MJS-Word-Holiday','version':'1.0.0','frameworkVersion':'1.1.1','sessionData':{

},'io':null,'paused':![],'tweens':null,'inputPos':null,'currentLevel':0x0,'currentGroup':0x0,'coinReward':0x14,'hintPrice':0x32,'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['finalize']();

},'initData':function(){
return this['sessionData']={
'sound':!![],'music':!![],'level':0x0,'score':0x0,'best':[],'coin':0x0,'firstTimePlay':!![]
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x289234=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x289234,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x289234);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'unlockAllLevel':function(){
this['sessionData']['level']=ig['wordsdb']['Groups'][0x0]['Levels']['length'],this['saveAll']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x81b4e3){
console['log'](_0x81b4e3);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGame]):this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x125fd9){
console['log'](_0x125fd9),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled'])&&this['spawnEntity'](EntityPointerSelector,0x32,0x32);
if(!ig['game']['sessionData']['music'])ig['soundHandler']['muteBGM'](!![]);
if(!ig['game']['sessionData']['sound'])ig['soundHandler']['muteSFX'](!![]);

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

},'showOverlay':function(_0x5de956){
for(i=0x0;
i<_0x5de956['length'];
i++){
if($('#'+_0x5de956[i]))$('#'+_0x5de956[i])['show']();
if(document['getElementById'](_0x5de956[i]))document['getElementById'](_0x5de956[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x358589){
for(i=0x0;
i<_0x358589['length'];
i++){
if($('#'+_0x358589[i]))$('#'+_0x358589[i])['hide']();
if(document['getElementById'](_0x358589[i]))document['getElementById'](_0x358589[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':!![],'addition':0.1,'setSoundVolume':function(_0x1a72ec){
ig['game']['sessionData']['sound']=_0x1a72ec,ig['game']['saveAll']();

},'getSoundVolume':function(){
var _0x19f5f9=ig['game']['sessionData']['sound'];
if(_0x19f5f9==null)_0x19f5f9=!![];
return _0x19f5f9;

},'setMusicVolume':function(_0x4f5afb){
ig['game']['sessionData']['music']=_0x4f5afb,ig['game']['saveAll']();

},'getMusicVolume':function(){
var _0x5b4521=ig['game']['sessionData']['music'];
if(_0x5b4521==null)_0x5b4521=!![];
return _0x5b4521;

},'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['inputPos']=this['getInputPos'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'getInputPos':function(){
var _0x5b19e5={
'x':0x0,'y':0x0
};
if(!ig['ua']['mobile'])_0x5b19e5['x']=ig['input']['mouse']['x'],_0x5b19e5['y']=ig['input']['mouse']['y'];
else{
var _0x35b9e6=window['innerHeight']/ ig['sizeHandler']['mobile']['actualResolution']['y'],_0x3414e9=window['innerWidth']/ ig['sizeHandler']['mobile']['actualResolution']['x'];
_0x5b19e5['x']=ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x']+ig['game']['screen']['x'],_0x5b19e5['y']=ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y'];

}return _0x5b19e5;

},'updateWhilePaused':function(){
for(var _0x54f0df=0x0;
_0x54f0df<this['entities']['length'];
_0x54f0df++){
this['entities'][_0x54f0df]['ignorePause']&&this['entities'][_0x54f0df]['update']();

}
},'checkWhilePaused':function(){
var _0x4dc9ba={

};
for(var _0x2c3681=0x0;
_0x2c3681<this['entities']['length'];
_0x2c3681++){
var _0x36eb9e=this['entities'][_0x2c3681];
if(_0x36eb9e['ignorePause']){
if(_0x36eb9e['type']==ig['Entity']['TYPE']['NONE']&&_0x36eb9e['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x36eb9e['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x7b7e16={

},_0x105786=Math['floor'](_0x36eb9e['pos']['x']/this['cellSize']),_0x3c1017=Math['floor'](_0x36eb9e['pos']['y']/this['cellSize']),_0x188171=Math['floor']((_0x36eb9e['pos']['x']+_0x36eb9e['size']['x'])/this['cellSize'])+0x1,_0x462d9a=Math['floor']((_0x36eb9e['pos']['y']+_0x36eb9e['size']['y'])/this['cellSize'])+0x1;
for(var _0x1a19cd=_0x105786;
_0x1a19cd<_0x188171;
_0x1a19cd++){
for(var _0x8649f9=_0x3c1017;
_0x8649f9<_0x462d9a;
_0x8649f9++){
if(!_0x4dc9ba[_0x1a19cd])_0x4dc9ba[_0x1a19cd]={

},_0x4dc9ba[_0x1a19cd][_0x8649f9]=[_0x36eb9e];
else{
if(!_0x4dc9ba[_0x1a19cd][_0x8649f9])_0x4dc9ba[_0x1a19cd][_0x8649f9]=[_0x36eb9e];
else{
var _0x513c55=_0x4dc9ba[_0x1a19cd][_0x8649f9];
for(var _0x48a3c7=0x0;
_0x48a3c7<_0x513c55['length'];
_0x48a3c7++){
_0x36eb9e['touches'](_0x513c55[_0x48a3c7])&&!_0x7b7e16[_0x513c55[_0x48a3c7]['id']]&&(_0x7b7e16[_0x513c55[_0x48a3c7]['id']]=!![],ig['Entity']['checkPair'](_0x36eb9e,_0x513c55[_0x48a3c7]));

}_0x513c55['push'](_0x36eb9e);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['$___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x3f3522,_0x34d6fb,_0x43e645){
var _0x15c575=_0x3f3522['canvas'];
_0x3f3522['clearRect'](0x0,0x0,_0x34d6fb,_0x43e645),_0x15c575['style']['display']='none',_0x15c575['offsetHeight'],_0x15c575['style']['display']='inherit';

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
},'debugCL':function(_0x53855a){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x53855a)):(this['debug']['length']<0x32?this['debug']['push'](_0x53855a):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x53855a)),this['debugLine']++),console['log'](_0x53855a);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'drawVersion':function(){
if(typeof _SETTINGS['Versioning']!=='undefined'&&_SETTINGS['Versioning']!==null){
if(_SETTINGS['Versioning']['DrawVersion']){
var _0x2bbb37=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x2bbb37['save'](),_0x2bbb37['textBaseline']='bottom',_0x2bbb37['textAlign']='left',_0x2bbb37['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x2bbb37['fillStyle']=fillStyle||'#ffffff',_0x2bbb37['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x2bbb37['restore']();

}
}
}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x17a3b3=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x17a3b3,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x17a3b3,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
