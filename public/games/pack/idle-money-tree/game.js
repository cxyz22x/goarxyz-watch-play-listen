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
'Offline':'AFK\x20EARNINGS','Hour':'hours','Minute':'minutes','Second':'seconds','Settings':'SETTINGS','Pause':'PAUSE','Score':'Coins','PerSecond':'per\x20second','Combo':'X\x20MULTIPLIER','Buy':'BUY','ShopLabel':'COINS','BuildingName':['Sunlight','Watering\x20Can','Fertilizer','Fruits','Genetic\x20Research'],'UpgradeDesc':['Sunlight\x20is\x20twice\x20as\x20efficient.','Watering\x20can\x20is\x20twice\x20as\x20efficient.','Fertilizer\x20is\x20twice\x20as\x20efficient.','Fruits\x20are\x20twice\x20as\x20efficient.','Genetic\x20research\x20is\x20twice\x20as\x20efficient.'],'Producing':'\x20PRODUCING','Each':'Each\x20producing\x20','CurrentMultiplier':'Current\x20Multiplier\x20:','NextMultiplier':'Next\x20Multiplier\x20:','NextLevel':'Upgrade\x20Level\x20:','Multiplier':'Multiplier\x20x','Requirement':'Next\x20Upgrade\x20Requirement\x20:','Level':'Owned\x20','Lvl':'LVL','Upgrade':'\x20Upgrade','OfflineDesc':'You\x20have\x20been\x20away\x20for\x20:\x20','EarnedDesc':'You\x20earned\x20:\x20','OkayBtn':'OKAY','TutorialTap':'Tap\x20the\x20money\x20bags\x20to\x20get\x20coins!','TutorialCombo':['When\x20this\x20bar\x20is\x20full,','you\x27ll\x20get\x20extra\x20coins.'],'TutorialBuy':['Buy\x20upgrades\x20to\x20produce','coins\x20for\x20you\x20automatically.'],'TutorialUpgrade':['Don\x27t\x20forget\x20to\x20upgrade\x20your\x20tools','to\x20get\x20more\x20coins!'],'TutorialGolden':['This\x20is\x20it!\x20','This\x20money\x20bag\x20will\x20give\x20you\x20extra\x20coins!']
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
'Version':'1.0.0','Build':'3','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'16px','FontFamily':'Arial','FillStyle':'#000000'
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
var _0x21a685=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x231210=_0x21a685['MobileAdInGamePreroll'],_0x3795e7=_0x231210+_0x21a685['MobileAdInGamePreroll2'],_0x21a685=_0x3795e7+_0x21a685['MobileAdInGamePreroll3'],_0x13e32c=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x13e32c),_0x13e32c<=_0x231210?this['selectedOverlayName']='MobileAdInGamePreroll':_0x13e32c<=_0x3795e7?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x13e32c<=_0x21a685&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x26b6eb){
var _0x1b280b=_0x26b6eb,_0x5e962e=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x1b280b+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x1b280b--,0x0>_0x1b280b&&(clearInterval(_0x5e962e),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0xf97e00=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x272f5a=_0xf97e00['MobileAdInGameHeader'],_0x444779=_0x272f5a+_0xf97e00['MobileAdInGameHeader2'],_0xf97e00=_0x444779+_0xf97e00['MobileAdInGameHeader3'],_0x671347=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x671347),_0x671347<=_0x272f5a?this['selectedOverlayName']='MobileAdInGameHeader':_0x671347<=_0x444779?this['selectedOverlayName']='MobileAdInGameHeader2':_0x671347<=_0xf97e00&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x4cd616){
var _0x1f7628=setInterval(function(){
_0x4cd616--,0x0>_0x4cd616&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x1f7628));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x836435=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x82305d=_0x836435['MobileAdInGameFooter'],_0x5ca6c2=_0x82305d+_0x836435['MobileAdInGameFooter2'],_0x836435=_0x5ca6c2+_0x836435['MobileAdInGameFooter3'],_0x2e035b=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2e035b),_0x2e035b<=_0x82305d?this['selectedOverlayName']='MobileAdInGameFooter':_0x2e035b<=_0x5ca6c2?this['selectedOverlayName']='MobileAdInGameFooter2':_0x2e035b<=_0x836435&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x4ef176){
var _0x11e07d=setInterval(function(){
_0x4ef176--,0x0>_0x4ef176&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x11e07d));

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
var _0x403ac8=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x1d2236=_0x403ac8['MobileAdInGameEnd'],_0x21b156=_0x1d2236+_0x403ac8['MobileAdInGameEnd2'],_0x403ac8=_0x21b156+_0x403ac8['MobileAdInGameEnd3'],_0x52ce9b=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x52ce9b),_0x52ce9b<=_0x1d2236?this['selectedOverlayName']='MobileAdInGameEnd':_0x52ce9b<=_0x21b156?this['selectedOverlayName']='MobileAdInGameEnd2':_0x52ce9b<=_0x403ac8&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x11378e){
var _0x676b64=_0x11378e,_0x1c2398=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x676b64+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x676b64--,0x0>_0x676b64&&(clearInterval(_0x1c2398),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x42eae5,_0x2c1f72){
var _0xaf44f7=(function(){
var _0x563147=!![];
return function(_0x2ce1b9,_0xf0cd12){
var _0x3bdd51=_0x563147?function(){
if(_0xf0cd12){
var _0x2ebb9e=_0xf0cd12['apply'](_0x2ce1b9,arguments);
return _0xf0cd12=null,_0x2ebb9e;

}
}:function(){

};
return _0x563147=![],_0x3bdd51;

};

}()),_0x1fd66d=_0xaf44f7(this,function(){
var _0x5a114c=function(){
var _0x19a86d;
try{
_0x19a86d=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x4efce3){
_0x19a86d=window;

}return _0x19a86d;

},_0x396ed5=_0x5a114c(),_0xa09ca1=_0x396ed5['console']=_0x396ed5['console']||{

},_0x175731=['log','warn','info','error','exception','table','trace'];
for(var _0x2a25f2=0x0;
_0x2a25f2<_0x175731['length'];
_0x2a25f2++){
var _0x1598c9=_0xaf44f7['constructor']['prototype']['bind'](_0xaf44f7),_0x21136e=_0x175731[_0x2a25f2],_0x2ac6ac=_0xa09ca1[_0x21136e]||_0x1598c9;
_0x1598c9['__proto__']=_0xaf44f7['bind'](_0xaf44f7),_0x1598c9['toString']=_0x2ac6ac['toString']['bind'](_0x2ac6ac),_0xa09ca1[_0x21136e]=_0x1598c9;

}
});
_0x1fd66d(),'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x42eae5['document']?_0x2c1f72(_0x42eae5,!0x0):function(_0x29fdf0){
if(!_0x29fdf0['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x2c1f72(_0x29fdf0);

}:_0x2c1f72(_0x42eae5);

}('undefined'!=typeof window?window:this,function(_0x42dee1,_0x367007){
function _0x3be841(_0x1ee1db,_0x2529cc){
_0x2529cc=_0x2529cc||_0x1f4686;
var _0x30029f=_0x2529cc['createElement']('script');
_0x30029f['text']=_0x1ee1db,_0x2529cc['head']['appendChild'](_0x30029f)['parentNode']['removeChild'](_0x30029f);

}function _0x4ec6b4(_0xde1103){
var _0x4f4549=!!_0xde1103&&'length'in _0xde1103&&_0xde1103['length'],_0x3e6e74=_0x356c40['type'](_0xde1103);
return'function'!==_0x3e6e74&&!_0x356c40['isWindow'](_0xde1103)&&('array'===_0x3e6e74||0x0===_0x4f4549||'number'==typeof _0x4f4549&&0x0<_0x4f4549&&_0x4f4549-0x1 in _0xde1103);

}function _0xef9938(_0x39ce79,_0x468ad7){
return _0x39ce79['nodeName']&&_0x39ce79['nodeName']['toLowerCase']()===_0x468ad7['toLowerCase']();

}function _0x1a173c(_0x5281b7,_0x2bc85e,_0x34d761){
return _0x356c40['isFunction'](_0x2bc85e)?_0x356c40['grep'](_0x5281b7,function(_0x1fc7c6,_0x9fa9a){
return!!_0x2bc85e['call'](_0x1fc7c6,_0x9fa9a,_0x1fc7c6)!==_0x34d761;

}):_0x2bc85e['nodeType']?_0x356c40['grep'](_0x5281b7,function(_0x1319e0){
return _0x1319e0===_0x2bc85e!==_0x34d761;

}):'string'!=typeof _0x2bc85e?_0x356c40['grep'](_0x5281b7,function(_0x2a67c9){
return-0x1<_0x2a6531['call'](_0x2bc85e,_0x2a67c9)!==_0x34d761;

}):_0x1efcd8['test'](_0x2bc85e)?_0x356c40['filter'](_0x2bc85e,_0x5281b7,_0x34d761):(_0x2bc85e=_0x356c40['filter'](_0x2bc85e,_0x5281b7),_0x356c40['grep'](_0x5281b7,function(_0x577a0e){
return-0x1<_0x2a6531['call'](_0x2bc85e,_0x577a0e)!==_0x34d761&&0x1===_0x577a0e['nodeType'];

}));

}function _0x21d897(_0x17189d,_0x27b736){
for(;
(_0x17189d=_0x17189d[_0x27b736])&&0x1!==_0x17189d['nodeType'];
);
return _0x17189d;

}function _0x3e4c12(_0x42fe12){
return _0x42fe12;

}function _0x516115(_0x3e74ea){
throw _0x3e74ea;

}function _0x492f9a(_0x237570,_0x5822ea,_0x26ae2a,_0x1c0d5b){
var _0x4331f6;
try{
_0x237570&&_0x356c40['isFunction'](_0x4331f6=_0x237570['promise'])?_0x4331f6['call'](_0x237570)['done'](_0x5822ea)['fail'](_0x26ae2a):_0x237570&&_0x356c40['isFunction'](_0x4331f6=_0x237570['then'])?_0x4331f6['call'](_0x237570,_0x5822ea,_0x26ae2a):_0x5822ea['apply'](void 0x0,[_0x237570]['slice'](_0x1c0d5b));

}catch(_0x322772){
_0x26ae2a['apply'](void 0x0,[_0x322772]);

}
}function _0x153f64(){
_0x1f4686['removeEventListener']('DOMContentLoaded',_0x153f64),_0x42dee1['removeEventListener']('load',_0x153f64),_0x356c40['ready']();

}function _0x9e7121(){
this['expando']=_0x356c40['expando']+_0x9e7121['uid']++;

}function _0x40b012(_0x40505f,_0x11886d,_0x7a70af){
var _0x2afce1;
if(void 0x0===_0x7a70af&&0x1===_0x40505f['nodeType']){
if(_0x2afce1='data-'+_0x11886d['replace'](_0x7fe91b,'-$&')['toLowerCase'](),_0x7a70af=_0x40505f['getAttribute'](_0x2afce1),'string'==typeof _0x7a70af){
try{
_0x7a70af='true'===_0x7a70af||'false'!==_0x7a70af&&('null'===_0x7a70af?null:_0x7a70af===+_0x7a70af+''?+_0x7a70af:_0x5e8d7c['test'](_0x7a70af)?JSON['parse'](_0x7a70af):_0x7a70af);

}catch(_0x19f8de){

}_0x3f51cc['set'](_0x40505f,_0x11886d,_0x7a70af);

}else _0x7a70af=void 0x0;

}return _0x7a70af;

}function _0x26be67(_0x40b8a0,_0x3feec3,_0x44400c,_0x47c0eb){
var _0x12610a,_0x8e2648=0x1,_0x5ae1ca=0x14,_0x33620d=_0x47c0eb?function(){
return _0x47c0eb['cur']();

}:function(){
return _0x356c40['css'](_0x40b8a0,_0x3feec3,'');

},_0x419b70=_0x33620d(),_0x135558=_0x44400c&&_0x44400c[0x3]||(_0x356c40['cssNumber'][_0x3feec3]?'':'px'),_0x1325bb=(_0x356c40['cssNumber'][_0x3feec3]||'px'!==_0x135558&&+_0x419b70)&&_0x562a93['exec'](_0x356c40['css'](_0x40b8a0,_0x3feec3));
if(_0x1325bb&&_0x1325bb[0x3]!==_0x135558){
_0x135558=_0x135558||_0x1325bb[0x3],_0x44400c=_0x44400c||[],_0x1325bb=+_0x419b70||0x1;
do _0x8e2648=_0x8e2648||'.5',_0x1325bb/=_0x8e2648,_0x356c40['style'](_0x40b8a0,_0x3feec3,_0x1325bb+_0x135558);
while(_0x8e2648!==(_0x8e2648=_0x33620d()/_0x419b70)&&0x1!==_0x8e2648&&--_0x5ae1ca);

}return _0x44400c&&(_0x1325bb=+_0x1325bb||+_0x419b70||0x0,_0x12610a=_0x44400c[0x1]?_0x1325bb+(_0x44400c[0x1]+0x1)*_0x44400c[0x2]:+_0x44400c[0x2],_0x47c0eb&&(_0x47c0eb['unit']=_0x135558,_0x47c0eb['start']=_0x1325bb,_0x47c0eb['end']=_0x12610a)),_0x12610a;

}function _0x1dbd34(_0x5a3cb3,_0xadedb0){
for(var _0xbf4218,_0x140e2b,_0x50e2dc=[],_0x33a30d=0x0,_0x5e299e=_0x5a3cb3['length'];
_0x33a30d<_0x5e299e;
_0x33a30d++)if(_0x140e2b=_0x5a3cb3[_0x33a30d],_0x140e2b['style']){
if(_0xbf4218=_0x140e2b['style']['display'],_0xadedb0){
if('none'===_0xbf4218&&(_0x50e2dc[_0x33a30d]=_0x1a7224['get'](_0x140e2b,'display')||null,_0x50e2dc[_0x33a30d]||(_0x140e2b['style']['display']='')),''===_0x140e2b['style']['display']&&_0x421fd9(_0x140e2b)){
_0xbf4218=_0x50e2dc;
var _0x2dbb92=_0x33a30d,_0x401065,_0x32a0e5=void 0x0;
_0x401065=_0x140e2b['ownerDocument'];
var _0xd371a3=_0x140e2b['nodeName'];
_0x401065=(_0x140e2b=_0x1ddf6f[_0xd371a3])?_0x140e2b:(_0x32a0e5=_0x401065['body']['appendChild'](_0x401065['createElement'](_0xd371a3)),_0x140e2b=_0x356c40['css'](_0x32a0e5,'display'),_0x32a0e5['parentNode']['removeChild'](_0x32a0e5),'none'===_0x140e2b&&(_0x140e2b='block'),_0x1ddf6f[_0xd371a3]=_0x140e2b,_0x140e2b),_0xbf4218[_0x2dbb92]=_0x401065;

}
}else'none'!==_0xbf4218&&(_0x50e2dc[_0x33a30d]='none',_0x1a7224['set'](_0x140e2b,'display',_0xbf4218));

}for(_0x33a30d=0x0;
_0x33a30d<_0x5e299e;
_0x33a30d++)null!=_0x50e2dc[_0x33a30d]&&(_0x5a3cb3[_0x33a30d]['style']['display']=_0x50e2dc[_0x33a30d]);
return _0x5a3cb3;

}function _0x3b9caa(_0x46a443,_0xaf668a){
var _0x575e5b;
return _0x575e5b='undefined'!=typeof _0x46a443['getElementsByTagName']?_0x46a443['getElementsByTagName'](_0xaf668a||'*'):'undefined'!=typeof _0x46a443['querySelectorAll']?_0x46a443['querySelectorAll'](_0xaf668a||'*'):[],void 0x0===_0xaf668a||_0xaf668a&&_0xef9938(_0x46a443,_0xaf668a)?_0x356c40['merge']([_0x46a443],_0x575e5b):_0x575e5b;

}function _0x1679df(_0x5bcba3,_0x533863){
for(var _0x315fc4=0x0,_0x49a7c8=_0x5bcba3['length'];
_0x315fc4<_0x49a7c8;
_0x315fc4++)_0x1a7224['set'](_0x5bcba3[_0x315fc4],'globalEval',!_0x533863||_0x1a7224['get'](_0x533863[_0x315fc4],'globalEval'));

}function _0x23b0fc(_0x37091f,_0x63131e,_0x417b85,_0x2af9e4,_0xf60c04){
for(var _0xa62cf7,_0x3351cf,_0x325730,_0x1e4da0,_0x407265=_0x63131e['createDocumentFragment'](),_0x460d8a=[],_0xcee772=0x0,_0x27e775=_0x37091f['length'];
_0xcee772<_0x27e775;
_0xcee772++)if(_0xa62cf7=_0x37091f[_0xcee772],_0xa62cf7||0x0===_0xa62cf7){
if('object'===_0x356c40['type'](_0xa62cf7))_0x356c40['merge'](_0x460d8a,_0xa62cf7['nodeType']?[_0xa62cf7]:_0xa62cf7);
else{
if(_0x593fee['test'](_0xa62cf7)){
_0x3351cf=_0x3351cf||_0x407265['appendChild'](_0x63131e['createElement']('div')),_0x325730=(_0xac8aa1['exec'](_0xa62cf7)||['',''])[0x1]['toLowerCase'](),_0x325730=_0x425b48[_0x325730]||_0x425b48['_default'],_0x3351cf['innerHTML']=_0x325730[0x1]+_0x356c40['htmlPrefilter'](_0xa62cf7)+_0x325730[0x2];
for(_0x325730=_0x325730[0x0];
_0x325730--;
)_0x3351cf=_0x3351cf['lastChild'];
_0x356c40['merge'](_0x460d8a,_0x3351cf['childNodes']),_0x3351cf=_0x407265['firstChild'],_0x3351cf['textContent']='';

}else _0x460d8a['push'](_0x63131e['createTextNode'](_0xa62cf7));

}
}_0x407265['textContent']='';
for(_0xcee772=0x0;
_0xa62cf7=_0x460d8a[_0xcee772++];
)if(_0x2af9e4&&-0x1<_0x356c40['inArray'](_0xa62cf7,_0x2af9e4))_0xf60c04&&_0xf60c04['push'](_0xa62cf7);
else{
if(_0x1e4da0=_0x356c40['contains'](_0xa62cf7['ownerDocument'],_0xa62cf7),_0x3351cf=_0x3b9caa(_0x407265['appendChild'](_0xa62cf7),'script'),_0x1e4da0&&_0x1679df(_0x3351cf),_0x417b85){
for(_0x325730=0x0;
_0xa62cf7=_0x3351cf[_0x325730++];
)_0x49a2b3['test'](_0xa62cf7['type']||'')&&_0x417b85['push'](_0xa62cf7);

}
}return _0x407265;

}function _0x3a6873(){
return!0x0;

}function _0x360d92(){
return!0x1;

}function _0x1529ed(){
try{
return _0x1f4686['activeElement'];

}catch(_0x30ac53){

}
}function _0x2cf604(_0x44c675,_0x1c011e,_0x4de056,_0x439d75,_0x109e6b,_0x4ec276){
var _0x5f0b6b,_0x1300dc;
if('object'==typeof _0x1c011e){
'string'!=typeof _0x4de056&&(_0x439d75=_0x439d75||_0x4de056,_0x4de056=void 0x0);
for(_0x1300dc in _0x1c011e)_0x2cf604(_0x44c675,_0x1300dc,_0x4de056,_0x439d75,_0x1c011e[_0x1300dc],_0x4ec276);
return _0x44c675;

}if(null==_0x439d75&&null==_0x109e6b?(_0x109e6b=_0x4de056,_0x439d75=_0x4de056=void 0x0):null==_0x109e6b&&('string'==typeof _0x4de056?(_0x109e6b=_0x439d75,_0x439d75=void 0x0):(_0x109e6b=_0x439d75,_0x439d75=_0x4de056,_0x4de056=void 0x0)),!0x1===_0x109e6b)_0x109e6b=_0x360d92;
else{
if(!_0x109e6b)return _0x44c675;

}return 0x1===_0x4ec276&&(_0x5f0b6b=_0x109e6b,_0x109e6b=function(_0x4af010){
return _0x356c40()['off'](_0x4af010),_0x5f0b6b['apply'](this,arguments);

},_0x109e6b['guid']=_0x5f0b6b['guid']||(_0x5f0b6b['guid']=_0x356c40['guid']++)),_0x44c675['each'](function(){
_0x356c40['event']['add'](this,_0x1c011e,_0x109e6b,_0x439d75,_0x4de056);

});

}function _0x1793ce(_0xd9e85e,_0x3b8aa0){
return _0xef9938(_0xd9e85e,'table')&&_0xef9938(0xb!==_0x3b8aa0['nodeType']?_0x3b8aa0:_0x3b8aa0['firstChild'],'tr')?_0x356c40('>tbody',_0xd9e85e)[0x0]||_0xd9e85e:_0xd9e85e;

}function _0x36654d(_0x4e4e82){
return _0x4e4e82['type']=(null!==_0x4e4e82['getAttribute']('type'))+'/'+_0x4e4e82['type'],_0x4e4e82;

}function _0x1f9dfc(_0x56099e){
var _0x17a38b=_0x59357f['exec'](_0x56099e['type']);
return _0x17a38b?_0x56099e['type']=_0x17a38b[0x1]:_0x56099e['removeAttribute']('type'),_0x56099e;

}function _0x561109(_0x37d25b,_0x191c23){
var _0x205bdb,_0x7818b7,_0x31d1ae,_0x21796c,_0x38d9ab,_0x41ef2f;
if(0x1===_0x191c23['nodeType']){
if(_0x1a7224['hasData'](_0x37d25b)&&(_0x205bdb=_0x1a7224['access'](_0x37d25b),_0x7818b7=_0x1a7224['set'](_0x191c23,_0x205bdb),_0x41ef2f=_0x205bdb['events']))for(_0x31d1ae in(delete _0x7818b7['handle'],_0x7818b7['events']={

},_0x41ef2f)){
_0x205bdb=0x0;
for(_0x7818b7=_0x41ef2f[_0x31d1ae]['length'];
_0x205bdb<_0x7818b7;
_0x205bdb++)_0x356c40['event']['add'](_0x191c23,_0x31d1ae,_0x41ef2f[_0x31d1ae][_0x205bdb]);

}_0x3f51cc['hasData'](_0x37d25b)&&(_0x21796c=_0x3f51cc['access'](_0x37d25b),_0x38d9ab=_0x356c40['extend']({

},_0x21796c),_0x3f51cc['set'](_0x191c23,_0x38d9ab));

}
}function _0x9f9a90(_0x51141d,_0x4c70d6,_0x2dc9cc,_0x43401c){
_0x4c70d6=_0x5a1f42['apply']([],_0x4c70d6);
var _0x2697ba,_0x124d09,_0x5aa195,_0x48040f,_0x823f43=0x0,_0xa9b098=_0x51141d['length'],_0x2bb572=_0xa9b098-0x1,_0x34e2e3=_0x4c70d6[0x0],_0x3153ba=_0x356c40['isFunction'](_0x34e2e3);
if(_0x3153ba||0x1<_0xa9b098&&'string'==typeof _0x34e2e3&&!_0x283466['checkClone']&&_0x3c9614['test'](_0x34e2e3))return _0x51141d['each'](function(_0x56f15a){
var _0x25e136=_0x51141d['eq'](_0x56f15a);
_0x3153ba&&(_0x4c70d6[0x0]=_0x34e2e3['call'](this,_0x56f15a,_0x25e136['html']())),_0x9f9a90(_0x25e136,_0x4c70d6,_0x2dc9cc,_0x43401c);

});
if(_0xa9b098&&(_0x2697ba=_0x23b0fc(_0x4c70d6,_0x51141d[0x0]['ownerDocument'],!0x1,_0x51141d,_0x43401c),_0x124d09=_0x2697ba['firstChild'],0x1===_0x2697ba['childNodes']['length']&&(_0x2697ba=_0x124d09),_0x124d09||_0x43401c)){
_0x124d09=_0x356c40['map'](_0x3b9caa(_0x2697ba,'script'),_0x36654d);
for(_0x5aa195=_0x124d09['length'];
_0x823f43<_0xa9b098;
_0x823f43++)_0x48040f=_0x2697ba,_0x823f43!==_0x2bb572&&(_0x48040f=_0x356c40['clone'](_0x48040f,!0x0,!0x0),_0x5aa195&&_0x356c40['merge'](_0x124d09,_0x3b9caa(_0x48040f,'script'))),_0x2dc9cc['call'](_0x51141d[_0x823f43],_0x48040f,_0x823f43);
if(_0x5aa195){
_0x2697ba=_0x124d09[_0x124d09['length']-0x1]['ownerDocument'],_0x356c40['map'](_0x124d09,_0x1f9dfc);
for(_0x823f43=0x0;
_0x823f43<_0x5aa195;
_0x823f43++)_0x48040f=_0x124d09[_0x823f43],_0x49a2b3['test'](_0x48040f['type']||'')&&!_0x1a7224['access'](_0x48040f,'globalEval')&&_0x356c40['contains'](_0x2697ba,_0x48040f)&&(_0x48040f['src']?_0x356c40['_evalUrl']&&_0x356c40['_evalUrl'](_0x48040f['src']):_0x3be841(_0x48040f['textContent']['replace'](_0x3498b6,''),_0x2697ba));

}
}return _0x51141d;

}function _0x265e4a(_0x2116f2,_0x33739a,_0xe5f20d){
for(var _0x3ee70b=_0x33739a?_0x356c40['filter'](_0x33739a,_0x2116f2):_0x2116f2,_0x17a8f5=0x0;
null!=(_0x33739a=_0x3ee70b[_0x17a8f5]);
_0x17a8f5++)_0xe5f20d||0x1!==_0x33739a['nodeType']||_0x356c40['cleanData'](_0x3b9caa(_0x33739a)),_0x33739a['parentNode']&&(_0xe5f20d&&_0x356c40['contains'](_0x33739a['ownerDocument'],_0x33739a)&&_0x1679df(_0x3b9caa(_0x33739a,'script')),_0x33739a['parentNode']['removeChild'](_0x33739a));
return _0x2116f2;

}function _0x137f2a(_0x1ebe22,_0xb90372,_0xb6642){
var _0x4ab86e,_0x4da8ff,_0x137bf2,_0x47672e,_0x144abd=_0x1ebe22['style'];
return _0xb6642=_0xb6642||_0x5d6515(_0x1ebe22),_0xb6642&&(_0x47672e=_0xb6642['getPropertyValue'](_0xb90372)||_0xb6642[_0xb90372],''!==_0x47672e||_0x356c40['contains'](_0x1ebe22['ownerDocument'],_0x1ebe22)||(_0x47672e=_0x356c40['style'](_0x1ebe22,_0xb90372)),!_0x283466['pixelMarginRight']()&&_0x2bb7f5['test'](_0x47672e)&&_0x1499df['test'](_0xb90372)&&(_0x4ab86e=_0x144abd['width'],_0x4da8ff=_0x144abd['minWidth'],_0x137bf2=_0x144abd['maxWidth'],_0x144abd['minWidth']=_0x144abd['maxWidth']=_0x144abd['width']=_0x47672e,_0x47672e=_0xb6642['width'],_0x144abd['width']=_0x4ab86e,_0x144abd['minWidth']=_0x4da8ff,_0x144abd['maxWidth']=_0x137bf2)),void 0x0!==_0x47672e?_0x47672e+'':_0x47672e;

}function _0x4a1e32(_0x20842f,_0x2d0fd4){
return{
'get':function(){
return _0x20842f()?void delete this['get']:(this['get']=_0x2d0fd4)['apply'](this,arguments);

}
};

}function _0x28ab7f(_0x55d7dd){
var _0x22a803=_0x356c40['cssProps'][_0x55d7dd];
if(!_0x22a803){
var _0x22a803=_0x356c40['cssProps'],_0x5af744;
_0x4041fe:if(_0x5af744=_0x55d7dd,!(_0x5af744 in _0x1c43a7)){
for(var _0x239542=_0x5af744[0x0]['toUpperCase']()+_0x5af744['slice'](0x1),_0x4fcf54=_0x51d397['length'];
_0x4fcf54--;
)if(_0x5af744=_0x51d397[_0x4fcf54]+_0x239542,_0x5af744 in _0x1c43a7)break _0x4041fe;
_0x5af744=void 0x0;

}_0x22a803=_0x22a803[_0x55d7dd]=_0x5af744||_0x55d7dd;

}return _0x22a803;

}function _0x398cc0(_0x14bda6,_0x4e2386,_0x4cc6f9){
return(_0x14bda6=_0x562a93['exec'](_0x4e2386))?Math['max'](0x0,_0x14bda6[0x2]-(_0x4cc6f9||0x0))+(_0x14bda6[0x3]||'px'):_0x4e2386;

}function _0x370505(_0x47e5a0,_0x3dfddb,_0x4b24c8,_0x2de7a0,_0x128dae){
var _0x41925f=0x0;
for(_0x3dfddb=_0x4b24c8===(_0x2de7a0?'border':'content')?0x4:'width'===_0x3dfddb?0x1:0x0;
0x4>_0x3dfddb;
_0x3dfddb+=0x2)'margin'===_0x4b24c8&&(_0x41925f+=_0x356c40['css'](_0x47e5a0,_0x4b24c8+_0x4793ec[_0x3dfddb],!0x0,_0x128dae)),_0x2de7a0?('content'===_0x4b24c8&&(_0x41925f-=_0x356c40['css'](_0x47e5a0,'padding'+_0x4793ec[_0x3dfddb],!0x0,_0x128dae)),'margin'!==_0x4b24c8&&(_0x41925f-=_0x356c40['css'](_0x47e5a0,'border'+_0x4793ec[_0x3dfddb]+'Width',!0x0,_0x128dae))):(_0x41925f+=_0x356c40['css'](_0x47e5a0,'padding'+_0x4793ec[_0x3dfddb],!0x0,_0x128dae),'padding'!==_0x4b24c8&&(_0x41925f+=_0x356c40['css'](_0x47e5a0,'border'+_0x4793ec[_0x3dfddb]+'Width',!0x0,_0x128dae)));
return _0x41925f;

}function _0x10babc(_0x24f62c,_0x28b9fb,_0x1e7049){
var _0x262c62,_0x521217=_0x5d6515(_0x24f62c),_0x2460a9=_0x137f2a(_0x24f62c,_0x28b9fb,_0x521217),_0x11e3b8='border-box'===_0x356c40['css'](_0x24f62c,'boxSizing',!0x1,_0x521217);
return _0x2bb7f5['test'](_0x2460a9)?_0x2460a9:(_0x262c62=_0x11e3b8&&(_0x283466['boxSizingReliable']()||_0x2460a9===_0x24f62c['style'][_0x28b9fb]),'auto'===_0x2460a9&&(_0x2460a9=_0x24f62c['offset'+_0x28b9fb[0x0]['toUpperCase']()+_0x28b9fb['slice'](0x1)]),_0x2460a9=parseFloat(_0x2460a9)||0x0,_0x2460a9+_0x370505(_0x24f62c,_0x28b9fb,_0x1e7049||(_0x11e3b8?'border':'content'),_0x262c62,_0x521217)+'px');

}function _0x30978b(_0x1cde53,_0x10453e,_0x46d693,_0xbd81c9,_0x336c65){
return new _0x30978b['prototype']['init'](_0x1cde53,_0x10453e,_0x46d693,_0xbd81c9,_0x336c65);

}function _0x3acfe3(){
_0x509fef&&(!0x1===_0x1f4686['hidden']&&_0x42dee1['requestAnimationFrame']?_0x42dee1['requestAnimationFrame'](_0x3acfe3):_0x42dee1['setTimeout'](_0x3acfe3,_0x356c40['fx']['interval']),_0x356c40['fx']['tick']());

}function _0x90307b(){
return _0x42dee1['setTimeout'](function(){
_0x1dc378=void 0x0;

}),_0x1dc378=_0x356c40['now']();

}function _0x241b2f(_0x595e6b,_0x35cb62){
var _0x3fa57a,_0x56d2bb=0x0,_0x3f06ce={
'height':_0x595e6b
};
for(_0x35cb62=_0x35cb62?0x1:0x0;
0x4>_0x56d2bb;
_0x56d2bb+=0x2-_0x35cb62)_0x3fa57a=_0x4793ec[_0x56d2bb],_0x3f06ce['margin'+_0x3fa57a]=_0x3f06ce['padding'+_0x3fa57a]=_0x595e6b;
return _0x35cb62&&(_0x3f06ce['opacity']=_0x3f06ce['width']=_0x595e6b),_0x3f06ce;

}function _0x111475(_0x110587,_0x50bb63,_0x4bce85){
for(var _0x580285,_0x39d4ab=(_0x24e00['tweeners'][_0x50bb63]||[])['concat'](_0x24e00['tweeners']['*']),_0x1caab2=0x0,_0x1d400a=_0x39d4ab['length'];
_0x1caab2<_0x1d400a;
_0x1caab2++)if(_0x580285=_0x39d4ab[_0x1caab2]['call'](_0x4bce85,_0x50bb63,_0x110587))return _0x580285;

}function _0x24e00(_0x3d4a48,_0x28a98b,_0x53693d){
var _0xda229b,_0x3b0908,_0x4eafe3=0x0,_0x569775=_0x24e00['prefilters']['length'],_0x1d5b06=_0x356c40['Deferred']()['always'](function(){
delete _0x58c742['elem'];

}),_0x58c742=function(){
if(_0x3b0908)return!0x1;
for(var _0x17fe93=_0x1dc378||_0x90307b(),_0x17fe93=Math['max'](0x0,_0x445d45['startTime']+_0x445d45['duration']-_0x17fe93),_0x4da9be=0x1-(_0x17fe93/_0x445d45['duration']||0x0),_0x383968=0x0,_0x26f5f3=_0x445d45['tweens']['length'];
_0x383968<_0x26f5f3;
_0x383968++)_0x445d45['tweens'][_0x383968]['run'](_0x4da9be);
return _0x1d5b06['notifyWith'](_0x3d4a48,[_0x445d45,_0x4da9be,_0x17fe93]),0x1>_0x4da9be&&_0x26f5f3?_0x17fe93:(_0x26f5f3||_0x1d5b06['notifyWith'](_0x3d4a48,[_0x445d45,0x1,0x0]),_0x1d5b06['resolveWith'](_0x3d4a48,[_0x445d45]),!0x1);

},_0x445d45=_0x1d5b06['promise']({
'elem':_0x3d4a48,'props':_0x356c40['extend']({

},_0x28a98b),'opts':_0x356c40['extend'](!0x0,{
'specialEasing':{

},'easing':_0x356c40['easing']['_default']
},_0x53693d),'originalProperties':_0x28a98b,'originalOptions':_0x53693d,'startTime':_0x1dc378||_0x90307b(),'duration':_0x53693d['duration'],'tweens':[],'createTween':function(_0xbb0d5c,_0x38666c){
var _0x58d84c=_0x356c40['Tween'](_0x3d4a48,_0x445d45['opts'],_0xbb0d5c,_0x38666c,_0x445d45['opts']['specialEasing'][_0xbb0d5c]||_0x445d45['opts']['easing']);
return _0x445d45['tweens']['push'](_0x58d84c),_0x58d84c;

},'stop':function(_0x4c72c8){
var _0x1ac799=0x0,_0x5c6f3c=_0x4c72c8?_0x445d45['tweens']['length']:0x0;
if(_0x3b0908)return this;
for(_0x3b0908=!0x0;
_0x1ac799<_0x5c6f3c;
_0x1ac799++)_0x445d45['tweens'][_0x1ac799]['run'](0x1);
return _0x4c72c8?(_0x1d5b06['notifyWith'](_0x3d4a48,[_0x445d45,0x1,0x0]),_0x1d5b06['resolveWith'](_0x3d4a48,[_0x445d45,_0x4c72c8])):_0x1d5b06['rejectWith'](_0x3d4a48,[_0x445d45,_0x4c72c8]),this;

}
});
_0x28a98b=_0x445d45['props'],_0x53693d=_0x445d45['opts']['specialEasing'];
var _0x5009dd,_0x4e1e39,_0x2f5b57,_0x3d82b7;
for(_0xda229b in _0x28a98b)if(_0x5009dd=_0x356c40['camelCase'](_0xda229b),_0x4e1e39=_0x53693d[_0x5009dd],_0x2f5b57=_0x28a98b[_0xda229b],Array['isArray'](_0x2f5b57)&&(_0x4e1e39=_0x2f5b57[0x1],_0x2f5b57=_0x28a98b[_0xda229b]=_0x2f5b57[0x0]),_0xda229b!==_0x5009dd&&(_0x28a98b[_0x5009dd]=_0x2f5b57,delete _0x28a98b[_0xda229b]),_0x3d82b7=_0x356c40['cssHooks'][_0x5009dd],_0x3d82b7&&'expand'in _0x3d82b7){
for(_0xda229b in(_0x2f5b57=_0x3d82b7['expand'](_0x2f5b57),delete _0x28a98b[_0x5009dd],_0x2f5b57))_0xda229b in _0x28a98b||(_0x28a98b[_0xda229b]=_0x2f5b57[_0xda229b],_0x53693d[_0xda229b]=_0x4e1e39);

}else _0x53693d[_0x5009dd]=_0x4e1e39;
for(;
_0x4eafe3<_0x569775;
_0x4eafe3++)if(_0xda229b=_0x24e00['prefilters'][_0x4eafe3]['call'](_0x445d45,_0x3d4a48,_0x28a98b,_0x445d45['opts']))return _0x356c40['isFunction'](_0xda229b['stop'])&&(_0x356c40['_queueHooks'](_0x445d45['elem'],_0x445d45['opts']['queue'])['stop']=_0x356c40['proxy'](_0xda229b['stop'],_0xda229b)),_0xda229b;
return _0x356c40['map'](_0x28a98b,_0x111475,_0x445d45),_0x356c40['isFunction'](_0x445d45['opts']['start'])&&_0x445d45['opts']['start']['call'](_0x3d4a48,_0x445d45),_0x445d45['progress'](_0x445d45['opts']['progress'])['done'](_0x445d45['opts']['done'],_0x445d45['opts']['complete'])['fail'](_0x445d45['opts']['fail'])['always'](_0x445d45['opts']['always']),_0x356c40['fx']['timer'](_0x356c40['extend'](_0x58c742,{
'elem':_0x3d4a48,'anim':_0x445d45,'queue':_0x445d45['opts']['queue']
})),_0x445d45;

}function _0x550faa(_0x3f3bed){
return(_0x3f3bed['match'](_0x458e7e)||[])['join']('\x20');

}function _0x2f56ea(_0x1342e9){
return _0x1342e9['getAttribute']&&_0x1342e9['getAttribute']('class')||'';

}function _0x1b0460(_0x1d1a2e,_0x27b910,_0xa58b46,_0x55074f){
var _0x14703a;
if(Array['isArray'](_0x27b910))_0x356c40['each'](_0x27b910,function(_0x4aefe5,_0x521349){
_0xa58b46||_0x282d8f['test'](_0x1d1a2e)?_0x55074f(_0x1d1a2e,_0x521349):_0x1b0460(_0x1d1a2e+'['+('object'==typeof _0x521349&&null!=_0x521349?_0x4aefe5:'')+']',_0x521349,_0xa58b46,_0x55074f);

});
else{
if(_0xa58b46||'object'!==_0x356c40['type'](_0x27b910))_0x55074f(_0x1d1a2e,_0x27b910);
else{
for(_0x14703a in _0x27b910)_0x1b0460(_0x1d1a2e+'['+_0x14703a+']',_0x27b910[_0x14703a],_0xa58b46,_0x55074f);

}
}
}function _0x4538d2(_0x55d519){
return function(_0x44e242,_0x280db3){
'string'!=typeof _0x44e242&&(_0x280db3=_0x44e242,_0x44e242='*');
var _0x94b72d,_0x4610d4=0x0,_0x556379=_0x44e242['toLowerCase']()['match'](_0x458e7e)||[];
if(_0x356c40['isFunction'](_0x280db3)){
for(;
_0x94b72d=_0x556379[_0x4610d4++];
)'+'===_0x94b72d[0x0]?(_0x94b72d=_0x94b72d['slice'](0x1)||'*',(_0x55d519[_0x94b72d]=_0x55d519[_0x94b72d]||[])['unshift'](_0x280db3)):(_0x55d519[_0x94b72d]=_0x55d519[_0x94b72d]||[])['push'](_0x280db3);

}
};

}function _0x32bfb6(_0x13048e,_0x2ba9ad,_0x1bd479,_0x3ebffd){
function _0x1810d9(_0x792c3a){
var _0x5b2a1c;
return _0x4a81be[_0x792c3a]=!0x0,_0x356c40['each'](_0x13048e[_0x792c3a]||[],function(_0x22f53d,_0xaebd31){
var _0x5d61a9=_0xaebd31(_0x2ba9ad,_0x1bd479,_0x3ebffd);
return'string'!=typeof _0x5d61a9||_0x32a83e||_0x4a81be[_0x5d61a9]?_0x32a83e?!(_0x5b2a1c=_0x5d61a9):void 0x0:(_0x2ba9ad['dataTypes']['unshift'](_0x5d61a9),_0x1810d9(_0x5d61a9),!0x1);

}),_0x5b2a1c;

}var _0x4a81be={

},_0x32a83e=_0x13048e===_0x13dbbf;
return _0x1810d9(_0x2ba9ad['dataTypes'][0x0])||!_0x4a81be['*']&&_0x1810d9('*');

}function _0x3aa9a0(_0x5efdd7,_0x18c5c7){
var _0x21fde7,_0xb412e1,_0x435cb3=_0x356c40['ajaxSettings']['flatOptions']||{

};
for(_0x21fde7 in _0x18c5c7)void 0x0!==_0x18c5c7[_0x21fde7]&&((_0x435cb3[_0x21fde7]?_0x5efdd7:_0xb412e1||(_0xb412e1={

}))[_0x21fde7]=_0x18c5c7[_0x21fde7]);
return _0xb412e1&&_0x356c40['extend'](!0x0,_0x5efdd7,_0xb412e1),_0x5efdd7;

}var _0x30e7b9=[],_0x1f4686=_0x42dee1['document'],_0x235899=Object['getPrototypeOf'],_0x242033=_0x30e7b9['slice'],_0x5a1f42=_0x30e7b9['concat'],_0x3b4910=_0x30e7b9['push'],_0x2a6531=_0x30e7b9['indexOf'],_0x25bf35={

},_0x282cd6=_0x25bf35['toString'],_0x4e8fbe=_0x25bf35['hasOwnProperty'],_0x26ba32=_0x4e8fbe['toString'],_0x46ee59=_0x26ba32['call'](Object),_0x283466={

},_0x356c40=function(_0x391956,_0x3699bd){
return new _0x356c40['fn']['init'](_0x391956,_0x3699bd);

},_0x269198=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x2b9972=/^-ms-/,_0x10d6b9=/-([a-z])/g,_0x1c725a=function(_0x3fadb1,_0x5a3387){
return _0x5a3387['toUpperCase']();

};
_0x356c40['fn']=_0x356c40['prototype']={
'jquery':'3.2.1','constructor':_0x356c40,'length':0x0,'toArray':function(){
return _0x242033['call'](this);

},'get':function(_0x1dc21b){
return null==_0x1dc21b?_0x242033['call'](this):0x0>_0x1dc21b?this[_0x1dc21b+this['length']]:this[_0x1dc21b];

},'pushStack':function(_0x59655a){
return _0x59655a=_0x356c40['merge'](this['constructor'](),_0x59655a),(_0x59655a['prevObject']=this,_0x59655a);

},'each':function(_0x4070bc){
return _0x356c40['each'](this,_0x4070bc);

},'map':function(_0x48cf9e){
return this['pushStack'](_0x356c40['map'](this,function(_0x33574d,_0x2409b0){
return _0x48cf9e['call'](_0x33574d,_0x2409b0,_0x33574d);

}));

},'slice':function(){
return this['pushStack'](_0x242033['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x1d7f88){
var _0x140eae=this['length'];
return _0x1d7f88=+_0x1d7f88+(0x0>_0x1d7f88?_0x140eae:0x0),this['pushStack'](0x0<=_0x1d7f88&&_0x1d7f88<_0x140eae?[this[_0x1d7f88]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x3b4910,'sort':_0x30e7b9['sort'],'splice':_0x30e7b9['splice']
},_0x356c40['extend']=_0x356c40['fn']['extend']=function(){
var _0x37cb70,_0x2ff559,_0x203bf3,_0x188612,_0xcc8526,_0x5da6ff,_0x6f3dc5=arguments[0x0]||{

},_0x4e7e7f=0x1,_0x13529d=arguments['length'],_0x71188d=!0x1;
'boolean'==typeof _0x6f3dc5&&(_0x71188d=_0x6f3dc5,_0x6f3dc5=arguments[_0x4e7e7f]||{

},_0x4e7e7f++),'object'==typeof _0x6f3dc5||_0x356c40['isFunction'](_0x6f3dc5)||(_0x6f3dc5={

});
for(_0x4e7e7f===_0x13529d&&(_0x6f3dc5=this,_0x4e7e7f--);
_0x4e7e7f<_0x13529d;
_0x4e7e7f++)if(null!=(_0x37cb70=arguments[_0x4e7e7f])){
for(_0x2ff559 in _0x37cb70)_0x203bf3=_0x6f3dc5[_0x2ff559],_0x188612=_0x37cb70[_0x2ff559],_0x6f3dc5!==_0x188612&&(_0x71188d&&_0x188612&&(_0x356c40['isPlainObject'](_0x188612)||(_0xcc8526=Array['isArray'](_0x188612)))?(_0xcc8526?(_0xcc8526=!0x1,_0x5da6ff=_0x203bf3&&Array['isArray'](_0x203bf3)?_0x203bf3:[]):_0x5da6ff=_0x203bf3&&_0x356c40['isPlainObject'](_0x203bf3)?_0x203bf3:{

},_0x6f3dc5[_0x2ff559]=_0x356c40['extend'](_0x71188d,_0x5da6ff,_0x188612)):void 0x0!==_0x188612&&(_0x6f3dc5[_0x2ff559]=_0x188612));

}return _0x6f3dc5;

},_0x356c40['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x3c78b0){
throw Error(_0x3c78b0);

},'noop':function(){

},'isFunction':function(_0x33b67c){
return'function'===_0x356c40['type'](_0x33b67c);

},'isWindow':function(_0x1e2cb0){
return null!=_0x1e2cb0&&_0x1e2cb0===_0x1e2cb0['window'];

},'isNumeric':function(_0x453a64){
var _0x3f4d62=_0x356c40['type'](_0x453a64);
return('number'===_0x3f4d62||'string'===_0x3f4d62)&&!isNaN(_0x453a64-parseFloat(_0x453a64));

},'isPlainObject':function(_0xe9406){
var _0x415d30,_0x1d5961;
return!(!_0xe9406||'[object\x20Object]'!==_0x282cd6['call'](_0xe9406))&&(!(_0x415d30=_0x235899(_0xe9406))||(_0x1d5961=_0x4e8fbe['call'](_0x415d30,'constructor')&&_0x415d30['constructor'],'function'==typeof _0x1d5961&&_0x26ba32['call'](_0x1d5961)===_0x46ee59));

},'isEmptyObject':function(_0x138d36){
for(var _0x32a8c0 in _0x138d36)return!0x1;
return!0x0;

},'type':function(_0xe22c75){
return null==_0xe22c75?_0xe22c75+'':'object'==typeof _0xe22c75||'function'==typeof _0xe22c75?_0x25bf35[_0x282cd6['call'](_0xe22c75)]||'object':typeof _0xe22c75;

},'globalEval':function(_0x53c5f1){
_0x3be841(_0x53c5f1);

},'camelCase':function(_0x4a917f){
return _0x4a917f['replace'](_0x2b9972,'ms-')['replace'](_0x10d6b9,_0x1c725a);

},'each':function(_0x5f4be0,_0x385d71){
var _0x7d97cd,_0x7a805b=0x0;
if(_0x4ec6b4(_0x5f4be0)){
for(_0x7d97cd=_0x5f4be0['length'];
_0x7a805b<_0x7d97cd&&!0x1!==_0x385d71['call'](_0x5f4be0[_0x7a805b],_0x7a805b,_0x5f4be0[_0x7a805b]);
_0x7a805b++);

}else{
for(_0x7a805b in _0x5f4be0)if(!0x1===_0x385d71['call'](_0x5f4be0[_0x7a805b],_0x7a805b,_0x5f4be0[_0x7a805b]))break;

}return _0x5f4be0;

},'trim':function(_0x239d7c){
return null==_0x239d7c?'':(_0x239d7c+'')['replace'](_0x269198,'');

},'makeArray':function(_0x32b702,_0x3c8ef4){
var _0x5bb483=_0x3c8ef4||[];
return null!=_0x32b702&&(_0x4ec6b4(Object(_0x32b702))?_0x356c40['merge'](_0x5bb483,'string'==typeof _0x32b702?[_0x32b702]:_0x32b702):_0x3b4910['call'](_0x5bb483,_0x32b702)),_0x5bb483;

},'inArray':function(_0x23fd9e,_0x2b3d06,_0x4769cc){
return null==_0x2b3d06?-0x1:_0x2a6531['call'](_0x2b3d06,_0x23fd9e,_0x4769cc);

},'merge':function(_0x27b00c,_0x56fce2){
for(var _0x12c5e5=+_0x56fce2['length'],_0xa3b7d3=0x0,_0x1d0dab=_0x27b00c['length'];
_0xa3b7d3<_0x12c5e5;
_0xa3b7d3++)_0x27b00c[_0x1d0dab++]=_0x56fce2[_0xa3b7d3];
return _0x27b00c['length']=_0x1d0dab,_0x27b00c;

},'grep':function(_0xfdf6b5,_0x1a5aa9,_0x3cc6ad){
for(var _0x529fe4=[],_0x34eac4=0x0,_0x1aeb44=_0xfdf6b5['length'],_0x34c179=!_0x3cc6ad;
_0x34eac4<_0x1aeb44;
_0x34eac4++)_0x3cc6ad=!_0x1a5aa9(_0xfdf6b5[_0x34eac4],_0x34eac4),_0x3cc6ad!==_0x34c179&&_0x529fe4['push'](_0xfdf6b5[_0x34eac4]);
return _0x529fe4;

},'map':function(_0x2b26a3,_0x5ede7d,_0x14a627){
var _0x3842c4,_0x24c95d,_0x52e618=0x0,_0xa2dd3f=[];
if(_0x4ec6b4(_0x2b26a3)){
for(_0x3842c4=_0x2b26a3['length'];
_0x52e618<_0x3842c4;
_0x52e618++)_0x24c95d=_0x5ede7d(_0x2b26a3[_0x52e618],_0x52e618,_0x14a627),null!=_0x24c95d&&_0xa2dd3f['push'](_0x24c95d);

}else{
for(_0x52e618 in _0x2b26a3)_0x24c95d=_0x5ede7d(_0x2b26a3[_0x52e618],_0x52e618,_0x14a627),null!=_0x24c95d&&_0xa2dd3f['push'](_0x24c95d);

}return _0x5a1f42['apply']([],_0xa2dd3f);

},'guid':0x1,'proxy':function(_0x42f12e,_0x58d58d){
var _0x259cea,_0x367434,_0x2addf5;
if('string'==typeof _0x58d58d&&(_0x259cea=_0x42f12e[_0x58d58d],_0x58d58d=_0x42f12e,_0x42f12e=_0x259cea),_0x356c40['isFunction'](_0x42f12e))return _0x367434=_0x242033['call'](arguments,0x2),_0x2addf5=function(){
return _0x42f12e['apply'](_0x58d58d||this,_0x367434['concat'](_0x242033['call'](arguments)));

},_0x2addf5['guid']=_0x42f12e['guid']=_0x42f12e['guid']||_0x356c40['guid']++,_0x2addf5;

},'now':Date['now'],'support':_0x283466
}),'function'==typeof Symbol&&(_0x356c40['fn'][Symbol['iterator']]=_0x30e7b9[Symbol['iterator']]),_0x356c40['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x128147,_0x411f3f){
_0x25bf35['[object\x20'+_0x411f3f+']']=_0x411f3f['toLowerCase']();

});
var _0x480e4a,_0xae71c7=_0x42dee1,_0x4d6b81=function(_0x29ccd1,_0x2fa5b2,_0x3e73f1,_0x1de8e3){
var _0x54457a,_0x3a85f5,_0x4880d1,_0x20b4d9,_0x2a7c4f,_0x14e414=_0x2fa5b2&&_0x2fa5b2['ownerDocument'],_0x35feb2=_0x2fa5b2?_0x2fa5b2['nodeType']:0x9;
if(_0x3e73f1=_0x3e73f1||[],'string'!=typeof _0x29ccd1||!_0x29ccd1||0x1!==_0x35feb2&&0x9!==_0x35feb2&&0xb!==_0x35feb2)return _0x3e73f1;
if(!_0x1de8e3&&((_0x2fa5b2?_0x2fa5b2['ownerDocument']||_0x2fa5b2:_0xf48bf2)!==_0x18ef18&&_0x37c043(_0x2fa5b2),_0x2fa5b2=_0x2fa5b2||_0x18ef18,_0x536fb3)){
if(0xb!==_0x35feb2&&(_0x20b4d9=_0x2eb57c['exec'](_0x29ccd1))){
if(_0x54457a=_0x20b4d9[0x1]){
if(0x9===_0x35feb2){
if(!(_0x3a85f5=_0x2fa5b2['getElementById'](_0x54457a)))return _0x3e73f1;
if(_0x3a85f5['id']===_0x54457a)return _0x3e73f1['push'](_0x3a85f5),_0x3e73f1;

}else{
if(_0x14e414&&(_0x3a85f5=_0x14e414['getElementById'](_0x54457a))&&_0x2f328c(_0x2fa5b2,_0x3a85f5)&&_0x3a85f5['id']===_0x54457a)return _0x3e73f1['push'](_0x3a85f5),_0x3e73f1;

}
}else{
if(_0x20b4d9[0x2])return _0x304aa7['apply'](_0x3e73f1,_0x2fa5b2['getElementsByTagName'](_0x29ccd1)),_0x3e73f1;
if((_0x54457a=_0x20b4d9[0x3])&&_0x41b3fa['getElementsByClassName']&&_0x2fa5b2['getElementsByClassName'])return _0x304aa7['apply'](_0x3e73f1,_0x2fa5b2['getElementsByClassName'](_0x54457a)),_0x3e73f1;

}
}if(_0x41b3fa['qsa']&&!_0x338977[_0x29ccd1+'\x20']&&(!_0x34ecb8||!_0x34ecb8['test'](_0x29ccd1))){
if(0x1!==_0x35feb2)_0x14e414=_0x2fa5b2,_0x2a7c4f=_0x29ccd1;
else{
if('object'!==_0x2fa5b2['nodeName']['toLowerCase']()){
(_0x4880d1=_0x2fa5b2['getAttribute']('id'))?_0x4880d1=_0x4880d1['replace'](_0x2c2796,_0x320029):_0x2fa5b2['setAttribute']('id',_0x4880d1=_0x46b85b),_0x3a85f5=_0x35bda3(_0x29ccd1);
for(_0x54457a=_0x3a85f5['length'];
_0x54457a--;
)_0x3a85f5[_0x54457a]='#'+_0x4880d1+'\x20'+_0x45a62a(_0x3a85f5[_0x54457a]);
_0x2a7c4f=_0x3a85f5['join'](','),_0x14e414=_0x4444b1['test'](_0x29ccd1)&&_0x18c4bf(_0x2fa5b2['parentNode'])||_0x2fa5b2;

}
}if(_0x2a7c4f)try{
return _0x304aa7['apply'](_0x3e73f1,_0x14e414['querySelectorAll'](_0x2a7c4f)),_0x3e73f1;

}catch(_0x5dd80f){

}finally{
_0x4880d1===_0x46b85b&&_0x2fa5b2['removeAttribute']('id');

}
}
}return _0x4cf905(_0x29ccd1['replace'](_0x41eaa9,'$1'),_0x2fa5b2,_0x3e73f1,_0x1de8e3);

},_0x23783b=function(){
function _0x2b7e6c(_0x1b3129,_0x3c2599){
return _0x1edfe5['push'](_0x1b3129+'\x20')>_0x2155c3['cacheLength']&&delete _0x2b7e6c[_0x1edfe5['shift']()],_0x2b7e6c[_0x1b3129+'\x20']=_0x3c2599;

}var _0x1edfe5=[];
return _0x2b7e6c;

},_0x2f519c=function(_0x5c6afe){
return _0x5c6afe[_0x46b85b]=!0x0,_0x5c6afe;

},_0x2956cb=function(_0x4dafdc){
var _0x1f24f6=_0x18ef18['createElement']('fieldset');
try{
return!!_0x4dafdc(_0x1f24f6);

}catch(_0x115040){
return!0x1;

}finally{
_0x1f24f6['parentNode']&&_0x1f24f6['parentNode']['removeChild'](_0x1f24f6);

}
},_0x5538f8=function(_0x2ed2df,_0x3e680a){
for(var _0x12698e=_0x2ed2df['split']('|'),_0x256663=_0x12698e['length'];
_0x256663--;
)_0x2155c3['attrHandle'][_0x12698e[_0x256663]]=_0x3e680a;

},_0x5049c1=function(_0x2e2e93,_0x3f9b30){
var _0x52da78=_0x3f9b30&&_0x2e2e93,_0x412a42=_0x52da78&&0x1===_0x2e2e93['nodeType']&&0x1===_0x3f9b30['nodeType']&&_0x2e2e93['sourceIndex']-_0x3f9b30['sourceIndex'];
if(_0x412a42)return _0x412a42;
if(_0x52da78){
for(;
_0x52da78=_0x52da78['nextSibling'];
)if(_0x52da78===_0x3f9b30)return-0x1;

}return _0x2e2e93?0x1:-0x1;

},_0x1a2a4d=function(_0x53d125){
return function(_0x53608c){
return'input'===_0x53608c['nodeName']['toLowerCase']()&&_0x53608c['type']===_0x53d125;

};

},_0x6a8199=function(_0x272bf0){
return function(_0x3bce95){
var _0x59c873=_0x3bce95['nodeName']['toLowerCase']();
return('input'===_0x59c873||'button'===_0x59c873)&&_0x3bce95['type']===_0x272bf0;

};

},_0x1d5d17=function(_0x101f9a){
return function(_0x2fbffe){
return'form'in _0x2fbffe?_0x2fbffe['parentNode']&&!0x1===_0x2fbffe['disabled']?'label'in _0x2fbffe?'label'in _0x2fbffe['parentNode']?_0x2fbffe['parentNode']['disabled']===_0x101f9a:_0x2fbffe['disabled']===_0x101f9a:_0x2fbffe['isDisabled']===_0x101f9a||_0x2fbffe['isDisabled']!==!_0x101f9a&&_0xb08500(_0x2fbffe)===_0x101f9a:_0x2fbffe['disabled']===_0x101f9a:'label'in _0x2fbffe&&_0x2fbffe['disabled']===_0x101f9a;

};

},_0xbac990=function(_0x473feb){
return _0x2f519c(function(_0x5a2ead){
return _0x5a2ead=+_0x5a2ead,_0x2f519c(function(_0x253152,_0xa29348){
for(var _0x34b299,_0x5a0988=_0x473feb([],_0x253152['length'],_0x5a2ead),_0x59e217=_0x5a0988['length'];
_0x59e217--;
)_0x253152[_0x34b299=_0x5a0988[_0x59e217]]&&(_0x253152[_0x34b299]=!(_0xa29348[_0x34b299]=_0x253152[_0x34b299]));

});

});

},_0x18c4bf=function(_0x158d42){
return _0x158d42&&'undefined'!=typeof _0x158d42['getElementsByTagName']&&_0x158d42;

},_0x4c68d2=function(){

},_0x45a62a=function(_0x1629b7){
for(var _0x5682ac=0x0,_0x306f47=_0x1629b7['length'],_0x464ef6='';
_0x5682ac<_0x306f47;
_0x5682ac++)_0x464ef6+=_0x1629b7[_0x5682ac]['value'];
return _0x464ef6;

},_0x37f501=function(_0x1243b3,_0x40bbfb,_0x51018c){
var _0x3a265b=_0x40bbfb['dir'],_0x3c2889=_0x40bbfb['next'],_0x5dbb61=_0x3c2889||_0x3a265b,_0x5b9671=_0x51018c&&'parentNode'===_0x5dbb61,_0x5b00d1=_0x460725++;
return _0x40bbfb['first']?function(_0x527e47,_0x30d027,_0x55320c){
for(;
_0x527e47=_0x527e47[_0x3a265b];
)if(0x1===_0x527e47['nodeType']||_0x5b9671)return _0x1243b3(_0x527e47,_0x30d027,_0x55320c);
return!0x1;

}:function(_0x5d7e0e,_0x31633b,_0x29721a){
var _0xde8426,_0x1199b2,_0x4145ed,_0x47fcae=[_0x3b3aed,_0x5b00d1];
if(_0x29721a)for(;
_0x5d7e0e=_0x5d7e0e[_0x3a265b];
){
if((0x1===_0x5d7e0e['nodeType']||_0x5b9671)&&_0x1243b3(_0x5d7e0e,_0x31633b,_0x29721a))return!0x0;

}else{
for(;
_0x5d7e0e=_0x5d7e0e[_0x3a265b];
)if(0x1===_0x5d7e0e['nodeType']||_0x5b9671){
if(_0x4145ed=_0x5d7e0e[_0x46b85b]||(_0x5d7e0e[_0x46b85b]={

}),_0x1199b2=_0x4145ed[_0x5d7e0e['uniqueID']]||(_0x4145ed[_0x5d7e0e['uniqueID']]={

}),_0x3c2889&&_0x3c2889===_0x5d7e0e['nodeName']['toLowerCase']())_0x5d7e0e=_0x5d7e0e[_0x3a265b]||_0x5d7e0e;
else{
if((_0xde8426=_0x1199b2[_0x5dbb61])&&_0xde8426[0x0]===_0x3b3aed&&_0xde8426[0x1]===_0x5b00d1)return _0x47fcae[0x2]=_0xde8426[0x2];
if(_0x1199b2[_0x5dbb61]=_0x47fcae,_0x47fcae[0x2]=_0x1243b3(_0x5d7e0e,_0x31633b,_0x29721a))return!0x0;

}
}
}return!0x1;

};

},_0x93b796=function(_0x241ce4){
return 0x1<_0x241ce4['length']?function(_0x5e2f82,_0x5c1335,_0x4304f9){
for(var _0x18b2ca=_0x241ce4['length'];
_0x18b2ca--;
)if(!_0x241ce4[_0x18b2ca](_0x5e2f82,_0x5c1335,_0x4304f9))return!0x1;
return!0x0;

}:_0x241ce4[0x0];

},_0x45f6ac=function(_0x1290da,_0x2bdf0e,_0x287fec,_0x15ff32,_0xc8a588){
for(var _0x4f392f,_0x5dc1d0=[],_0x1ac922=0x0,_0xbbdd94=_0x1290da['length'],_0x2a7f9f=null!=_0x2bdf0e;
_0x1ac922<_0xbbdd94;
_0x1ac922++)(_0x4f392f=_0x1290da[_0x1ac922])&&(_0x287fec&&!_0x287fec(_0x4f392f,_0x15ff32,_0xc8a588)||(_0x5dc1d0['push'](_0x4f392f),_0x2a7f9f&&_0x2bdf0e['push'](_0x1ac922)));
return _0x5dc1d0;

},_0x249884=function(_0x299b14,_0x1d7997,_0xec5724,_0x3c2576,_0x19801e,_0x553291){
return _0x3c2576&&!_0x3c2576[_0x46b85b]&&(_0x3c2576=_0x249884(_0x3c2576)),_0x19801e&&!_0x19801e[_0x46b85b]&&(_0x19801e=_0x249884(_0x19801e,_0x553291)),_0x2f519c(function(_0x333887,_0x52cd70,_0x5c6fcb,_0x2091ea){
var _0x156cf2,_0x549254,_0x3e46ac=[],_0x2d85d8=[],_0x40253c=_0x52cd70['length'],_0x4bf593;
if(!(_0x4bf593=_0x333887)){
_0x4bf593=_0x1d7997||'*';
for(var _0x4b2569=_0x5c6fcb['nodeType']?[_0x5c6fcb]:_0x5c6fcb,_0x2c5d57=[],_0x347cec=0x0,_0x15713a=_0x4b2569['length'];
_0x347cec<_0x15713a;
_0x347cec++)_0x4d6b81(_0x4bf593,_0x4b2569[_0x347cec],_0x2c5d57);
_0x4bf593=_0x2c5d57;

}_0x4bf593=!_0x299b14||!_0x333887&&_0x1d7997?_0x4bf593:_0x45f6ac(_0x4bf593,_0x3e46ac,_0x299b14,_0x5c6fcb,_0x2091ea),_0x4b2569=_0xec5724?_0x19801e||(_0x333887?_0x299b14:_0x40253c||_0x3c2576)?[]:_0x52cd70:_0x4bf593;
if(_0xec5724&&_0xec5724(_0x4bf593,_0x4b2569,_0x5c6fcb,_0x2091ea),_0x3c2576){
_0x156cf2=_0x45f6ac(_0x4b2569,_0x2d85d8),_0x3c2576(_0x156cf2,[],_0x5c6fcb,_0x2091ea);
for(_0x5c6fcb=_0x156cf2['length'];
_0x5c6fcb--;
)(_0x549254=_0x156cf2[_0x5c6fcb])&&(_0x4b2569[_0x2d85d8[_0x5c6fcb]]=!(_0x4bf593[_0x2d85d8[_0x5c6fcb]]=_0x549254));

}if(_0x333887){
if(_0x19801e||_0x299b14){
if(_0x19801e){
_0x156cf2=[];
for(_0x5c6fcb=_0x4b2569['length'];
_0x5c6fcb--;
)(_0x549254=_0x4b2569[_0x5c6fcb])&&_0x156cf2['push'](_0x4bf593[_0x5c6fcb]=_0x549254);
_0x19801e(null,_0x4b2569=[],_0x156cf2,_0x2091ea);

}for(_0x5c6fcb=_0x4b2569['length'];
_0x5c6fcb--;
)(_0x549254=_0x4b2569[_0x5c6fcb])&&-0x1<(_0x156cf2=_0x19801e?_0x2b4bc0(_0x333887,_0x549254):_0x3e46ac[_0x5c6fcb])&&(_0x333887[_0x156cf2]=!(_0x52cd70[_0x156cf2]=_0x549254));

}
}else _0x4b2569=_0x45f6ac(_0x4b2569===_0x52cd70?_0x4b2569['splice'](_0x40253c,_0x4b2569['length']):_0x4b2569),_0x19801e?_0x19801e(null,_0x52cd70,_0x4b2569,_0x2091ea):_0x304aa7['apply'](_0x52cd70,_0x4b2569);

});

},_0x3f3e83=function(_0xb5e863){
var _0x3c2021,_0x14a068,_0x367179,_0x58006c=_0xb5e863['length'],_0x226bdb=_0x2155c3['relative'][_0xb5e863[0x0]['type']];
_0x14a068=_0x226bdb||_0x2155c3['relative']['\x20'];
for(var _0x2d51a8=_0x226bdb?0x1:0x0,_0x139153=_0x37f501(function(_0x218649){
return _0x218649===_0x3c2021;

},_0x14a068,!0x0),_0x4f6005=_0x37f501(function(_0xdd11b1){
return-0x1<_0x2b4bc0(_0x3c2021,_0xdd11b1);

},_0x14a068,!0x0),_0x10c121=[function(_0x5c8dd4,_0x20f1f1,_0x2e3aa0){
return _0x5c8dd4=!_0x226bdb&&(_0x2e3aa0||_0x20f1f1!==_0x48c97d)||((_0x3c2021=_0x20f1f1)['nodeType']?_0x139153(_0x5c8dd4,_0x20f1f1,_0x2e3aa0):_0x4f6005(_0x5c8dd4,_0x20f1f1,_0x2e3aa0)),(_0x3c2021=null,_0x5c8dd4);

}];
_0x2d51a8<_0x58006c;
_0x2d51a8++)if(_0x14a068=_0x2155c3['relative'][_0xb5e863[_0x2d51a8]['type']])_0x10c121=[_0x37f501(_0x93b796(_0x10c121),_0x14a068)];
else{
if(_0x14a068=_0x2155c3['filter'][_0xb5e863[_0x2d51a8]['type']]['apply'](null,_0xb5e863[_0x2d51a8]['matches']),_0x14a068[_0x46b85b]){
for(_0x367179=++_0x2d51a8;
_0x367179<_0x58006c&&!_0x2155c3['relative'][_0xb5e863[_0x367179]['type']];
_0x367179++);
return _0x249884(0x1<_0x2d51a8&&_0x93b796(_0x10c121),0x1<_0x2d51a8&&_0x45a62a(_0xb5e863['slice'](0x0,_0x2d51a8-0x1)['concat']({
'value':'\x20'===_0xb5e863[_0x2d51a8-0x2]['type']?'*':''
}))['replace'](_0x41eaa9,'$1'),_0x14a068,_0x2d51a8<_0x367179&&_0x3f3e83(_0xb5e863['slice'](_0x2d51a8,_0x367179)),_0x367179<_0x58006c&&_0x3f3e83(_0xb5e863=_0xb5e863['slice'](_0x367179)),_0x367179<_0x58006c&&_0x45a62a(_0xb5e863));

}_0x10c121['push'](_0x14a068);

}return _0x93b796(_0x10c121);

},_0x5a87f0,_0x41b3fa,_0x2155c3,_0x56a6f5,_0x331db1,_0x35bda3,_0x60fb72,_0x4cf905,_0x48c97d,_0x589976,_0x5e2f23,_0x37c043,_0x18ef18,_0x87fb5a,_0x536fb3,_0x34ecb8,_0x25578b,_0x51bd2b,_0x2f328c,_0x46b85b='sizzle'+0x1*new Date(),_0xf48bf2=_0xae71c7['document'],_0x3b3aed=0x0,_0x460725=0x0,_0x3f606f=_0x23783b(),_0x21f238=_0x23783b(),_0x338977=_0x23783b(),_0x16ce20=function(_0x285b02,_0x347954){
return _0x285b02===_0x347954&&(_0x5e2f23=!0x0),0x0;

},_0x547da4={

}['hasOwnProperty'],_0x4fcc87=[],_0x3af926=_0x4fcc87['pop'],_0x179bb5=_0x4fcc87['push'],_0x304aa7=_0x4fcc87['push'],_0x2001cd=_0x4fcc87['slice'],_0x2b4bc0=function(_0xd7d02d,_0x22438c){
for(var _0x4a915a=0x0,_0x489e22=_0xd7d02d['length'];
_0x4a915a<_0x489e22;
_0x4a915a++)if(_0xd7d02d[_0x4a915a]===_0x22438c)return _0x4a915a;
return-0x1;

},_0x1e602c=/[\x20\t\r\n\f]+/g,_0x41eaa9=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x13e9b7=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x12f241=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x25def3=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x51b0e7=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x5c1d2f=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x1c3111={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x2a027b=/^(?:input|select|textarea|button)$/i,_0xb18250=/^h\d$/i,_0x2bd100=/^[^{
]+\{
\s*\[native \w/,_0x2eb57c=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x4444b1=/[+~]/,_0x124429=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x59f42f=function(_0x1d02c3,_0xacfd82,_0x1a4409){
return _0x1d02c3='0x'+_0xacfd82-0x10000,_0x1d02c3!==_0x1d02c3||_0x1a4409?_0xacfd82:0x0>_0x1d02c3?String['fromCharCode'](_0x1d02c3+0x10000):String['fromCharCode'](_0x1d02c3>>0xa|0xd800,0x3ff&_0x1d02c3|0xdc00);

},_0x2c2796=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x320029=function(_0x3f9a7b,_0x4c4f57){
return _0x4c4f57?'\x00'===_0x3f9a7b?'�':_0x3f9a7b['slice'](0x0,-0x1)+'\x5c'+_0x3f9a7b['charCodeAt'](_0x3f9a7b['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x3f9a7b;

},_0x35f035=function(){
_0x37c043();

},_0xb08500=_0x37f501(function(_0x206578){
return!0x0===_0x206578['disabled']&&('form'in _0x206578||'label'in _0x206578);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x304aa7['apply'](_0x4fcc87=_0x2001cd['call'](_0xf48bf2['childNodes']),_0xf48bf2['childNodes']),_0x4fcc87[_0xf48bf2['childNodes']['length']]['nodeType'];

}catch(_0x581d1d){
_0x304aa7={
'apply':_0x4fcc87['length']?function(_0x10e0ca,_0x94332a){
_0x179bb5['apply'](_0x10e0ca,_0x2001cd['call'](_0x94332a));

}:function(_0x2b0631,_0x2d3a0c){
for(var _0x107207=_0x2b0631['length'],_0x23ff4a=0x0;
_0x2b0631[_0x107207++]=_0x2d3a0c[_0x23ff4a++];
);
_0x2b0631['length']=_0x107207-0x1;

}
};

}_0x41b3fa=_0x4d6b81['support']={

},_0x331db1=_0x4d6b81['isXML']=function(_0x26b7ba){
return _0x26b7ba=_0x26b7ba&&(_0x26b7ba['ownerDocument']||_0x26b7ba)['documentElement'],!!_0x26b7ba&&'HTML'!==_0x26b7ba['nodeName'];

},_0x37c043=_0x4d6b81['setDocument']=function(_0x8a23c7){
var _0x21d8c6,_0x46a76f;
return _0x8a23c7=_0x8a23c7?_0x8a23c7['ownerDocument']||_0x8a23c7:_0xf48bf2,_0x8a23c7!==_0x18ef18&&0x9===_0x8a23c7['nodeType']&&_0x8a23c7['documentElement']?(_0x18ef18=_0x8a23c7,_0x87fb5a=_0x18ef18['documentElement'],_0x536fb3=!_0x331db1(_0x18ef18),_0xf48bf2!==_0x18ef18&&(_0x46a76f=_0x18ef18['defaultView'])&&_0x46a76f['top']!==_0x46a76f&&(_0x46a76f['addEventListener']?_0x46a76f['addEventListener']('unload',_0x35f035,!0x1):_0x46a76f['attachEvent']&&_0x46a76f['attachEvent']('onunload',_0x35f035)),_0x41b3fa['attributes']=_0x2956cb(function(_0x31316e){
return _0x31316e['className']='i',!_0x31316e['getAttribute']('className');

}),_0x41b3fa['getElementsByTagName']=_0x2956cb(function(_0x55a1a2){
return _0x55a1a2['appendChild'](_0x18ef18['createComment']('')),!_0x55a1a2['getElementsByTagName']('*')['length'];

}),_0x41b3fa['getElementsByClassName']=_0x2bd100['test'](_0x18ef18['getElementsByClassName']),_0x41b3fa['getById']=_0x2956cb(function(_0x8fc1ea){
return _0x87fb5a['appendChild'](_0x8fc1ea)['id']=_0x46b85b,!_0x18ef18['getElementsByName']||!_0x18ef18['getElementsByName'](_0x46b85b)['length'];

}),_0x41b3fa['getById']?(_0x2155c3['filter']['ID']=function(_0x38ea61){
var _0x320822=_0x38ea61['replace'](_0x124429,_0x59f42f);
return function(_0x10f573){
return _0x10f573['getAttribute']('id')===_0x320822;

};

},_0x2155c3['find']['ID']=function(_0x301045,_0x5b3fbb){
if('undefined'!=typeof _0x5b3fbb['getElementById']&&_0x536fb3){
var _0x547808=_0x5b3fbb['getElementById'](_0x301045);
return _0x547808?[_0x547808]:[];

}
}):(_0x2155c3['filter']['ID']=function(_0x175946){
var _0x24934e=_0x175946['replace'](_0x124429,_0x59f42f);
return function(_0x5a2a93){
return(_0x5a2a93='undefined'!=typeof _0x5a2a93['getAttributeNode']&&_0x5a2a93['getAttributeNode']('id'))&&_0x5a2a93['value']===_0x24934e;

};

},_0x2155c3['find']['ID']=function(_0x511989,_0x22ecb7){
if('undefined'!=typeof _0x22ecb7['getElementById']&&_0x536fb3){
var _0x5edcfb,_0x362f62,_0x4064da,_0x19a644=_0x22ecb7['getElementById'](_0x511989);
if(_0x19a644){
if(_0x5edcfb=_0x19a644['getAttributeNode']('id'),_0x5edcfb&&_0x5edcfb['value']===_0x511989)return[_0x19a644];
_0x4064da=_0x22ecb7['getElementsByName'](_0x511989);
for(_0x362f62=0x0;
_0x19a644=_0x4064da[_0x362f62++];
)if(_0x5edcfb=_0x19a644['getAttributeNode']('id'),_0x5edcfb&&_0x5edcfb['value']===_0x511989)return[_0x19a644];

}return[];

}
}),_0x2155c3['find']['TAG']=_0x41b3fa['getElementsByTagName']?function(_0xafccb1,_0x567bab){
return'undefined'!=typeof _0x567bab['getElementsByTagName']?_0x567bab['getElementsByTagName'](_0xafccb1):_0x41b3fa['qsa']?_0x567bab['querySelectorAll'](_0xafccb1):void 0x0;

}:function(_0x2f0dc4,_0x1c4df1){
var _0x36be94,_0x479eb0=[],_0x22778e=0x0,_0x26b4de=_0x1c4df1['getElementsByTagName'](_0x2f0dc4);
if('*'===_0x2f0dc4){
for(;
_0x36be94=_0x26b4de[_0x22778e++];
)0x1===_0x36be94['nodeType']&&_0x479eb0['push'](_0x36be94);
return _0x479eb0;

}return _0x26b4de;

},_0x2155c3['find']['CLASS']=_0x41b3fa['getElementsByClassName']&&function(_0x410d0d,_0x5b70d8){
if('undefined'!=typeof _0x5b70d8['getElementsByClassName']&&_0x536fb3)return _0x5b70d8['getElementsByClassName'](_0x410d0d);

},_0x25578b=[],_0x34ecb8=[],(_0x41b3fa['qsa']=_0x2bd100['test'](_0x18ef18['querySelectorAll']))&&(_0x2956cb(function(_0xdc184b){
_0x87fb5a['appendChild'](_0xdc184b)['innerHTML']='<a\x20id=\x27'+_0x46b85b+'\x27></a><select\x20id=\x27'+_0x46b85b+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0xdc184b['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x34ecb8['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0xdc184b['querySelectorAll']('[selected]')['length']||_0x34ecb8['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0xdc184b['querySelectorAll']('[id~='+_0x46b85b+'-]')['length']||_0x34ecb8['push']('~='),_0xdc184b['querySelectorAll'](':checked')['length']||_0x34ecb8['push'](':checked'),_0xdc184b['querySelectorAll']('a#'+_0x46b85b+'+*')['length']||_0x34ecb8['push']('.#.+[+~]');

}),_0x2956cb(function(_0x32382d){
_0x32382d['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x5949da=_0x18ef18['createElement']('input');
_0x5949da['setAttribute']('type','hidden'),_0x32382d['appendChild'](_0x5949da)['setAttribute']('name','D'),_0x32382d['querySelectorAll']('[name=d]')['length']&&_0x34ecb8['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x32382d['querySelectorAll'](':enabled')['length']&&_0x34ecb8['push'](':enabled',':disabled'),_0x87fb5a['appendChild'](_0x32382d)['disabled']=!0x0,0x2!==_0x32382d['querySelectorAll'](':disabled')['length']&&_0x34ecb8['push'](':enabled',':disabled'),_0x32382d['querySelectorAll']('*,:x'),_0x34ecb8['push'](',.*:');

})),(_0x41b3fa['matchesSelector']=_0x2bd100['test'](_0x51bd2b=_0x87fb5a['matches']||_0x87fb5a['webkitMatchesSelector']||_0x87fb5a['mozMatchesSelector']||_0x87fb5a['oMatchesSelector']||_0x87fb5a['msMatchesSelector']))&&_0x2956cb(function(_0x36e7e1){
_0x41b3fa['disconnectedMatch']=_0x51bd2b['call'](_0x36e7e1,'*'),_0x51bd2b['call'](_0x36e7e1,'[s!=\x27\x27]:x'),_0x25578b['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x34ecb8=_0x34ecb8['length']&&RegExp(_0x34ecb8['join']('|')),_0x25578b=_0x25578b['length']&&RegExp(_0x25578b['join']('|')),_0x21d8c6=_0x2bd100['test'](_0x87fb5a['compareDocumentPosition']),_0x2f328c=_0x21d8c6||_0x2bd100['test'](_0x87fb5a['contains'])?function(_0x5f010c,_0x2fa23b){
var _0x4c16fb=0x9===_0x5f010c['nodeType']?_0x5f010c['documentElement']:_0x5f010c,_0x4e2190=_0x2fa23b&&_0x2fa23b['parentNode'];
return _0x5f010c===_0x4e2190||!(!_0x4e2190||0x1!==_0x4e2190['nodeType']||!(_0x4c16fb['contains']?_0x4c16fb['contains'](_0x4e2190):_0x5f010c['compareDocumentPosition']&&0x10&_0x5f010c['compareDocumentPosition'](_0x4e2190)));

}:function(_0x526246,_0x27be08){
if(_0x27be08){
for(;
_0x27be08=_0x27be08['parentNode'];
)if(_0x27be08===_0x526246)return!0x0;

}return!0x1;

},_0x16ce20=_0x21d8c6?function(_0x1aee3b,_0x431fc9){
if(_0x1aee3b===_0x431fc9)return _0x5e2f23=!0x0,0x0;
var _0x22bea0=!_0x1aee3b['compareDocumentPosition']-!_0x431fc9['compareDocumentPosition'];
return _0x22bea0?_0x22bea0:(_0x22bea0=(_0x1aee3b['ownerDocument']||_0x1aee3b)===(_0x431fc9['ownerDocument']||_0x431fc9)?_0x1aee3b['compareDocumentPosition'](_0x431fc9):0x1,0x1&_0x22bea0||!_0x41b3fa['sortDetached']&&_0x431fc9['compareDocumentPosition'](_0x1aee3b)===_0x22bea0?_0x1aee3b===_0x18ef18||_0x1aee3b['ownerDocument']===_0xf48bf2&&_0x2f328c(_0xf48bf2,_0x1aee3b)?-0x1:_0x431fc9===_0x18ef18||_0x431fc9['ownerDocument']===_0xf48bf2&&_0x2f328c(_0xf48bf2,_0x431fc9)?0x1:_0x589976?_0x2b4bc0(_0x589976,_0x1aee3b)-_0x2b4bc0(_0x589976,_0x431fc9):0x0:0x4&_0x22bea0?-0x1:0x1);

}:function(_0x32e693,_0x4d2081){
if(_0x32e693===_0x4d2081)return _0x5e2f23=!0x0,0x0;
var _0x42851b,_0x3ce3fd=0x0;
_0x42851b=_0x32e693['parentNode'];
var _0xe0fa13=_0x4d2081['parentNode'],_0x203216=[_0x32e693],_0x26d189=[_0x4d2081];
if(!_0x42851b||!_0xe0fa13)return _0x32e693===_0x18ef18?-0x1:_0x4d2081===_0x18ef18?0x1:_0x42851b?-0x1:_0xe0fa13?0x1:_0x589976?_0x2b4bc0(_0x589976,_0x32e693)-_0x2b4bc0(_0x589976,_0x4d2081):0x0;
if(_0x42851b===_0xe0fa13)return _0x5049c1(_0x32e693,_0x4d2081);
for(_0x42851b=_0x32e693;
_0x42851b=_0x42851b['parentNode'];
)_0x203216['unshift'](_0x42851b);
for(_0x42851b=_0x4d2081;
_0x42851b=_0x42851b['parentNode'];
)_0x26d189['unshift'](_0x42851b);
for(;
_0x203216[_0x3ce3fd]===_0x26d189[_0x3ce3fd];
)_0x3ce3fd++;
return _0x3ce3fd?_0x5049c1(_0x203216[_0x3ce3fd],_0x26d189[_0x3ce3fd]):_0x203216[_0x3ce3fd]===_0xf48bf2?-0x1:_0x26d189[_0x3ce3fd]===_0xf48bf2?0x1:0x0;

},_0x18ef18):_0x18ef18;

},_0x4d6b81['matches']=function(_0x125b72,_0x4bae7b){
return _0x4d6b81(_0x125b72,null,null,_0x4bae7b);

},_0x4d6b81['matchesSelector']=function(_0x3b6232,_0x5ddb76){
if((_0x3b6232['ownerDocument']||_0x3b6232)!==_0x18ef18&&_0x37c043(_0x3b6232),_0x5ddb76=_0x5ddb76['replace'](_0x25def3,'=\x27$1\x27]'),_0x41b3fa['matchesSelector']&&_0x536fb3&&!_0x338977[_0x5ddb76+'\x20']&&(!_0x25578b||!_0x25578b['test'](_0x5ddb76))&&(!_0x34ecb8||!_0x34ecb8['test'](_0x5ddb76)))try{
var _0x793b67=_0x51bd2b['call'](_0x3b6232,_0x5ddb76);
if(_0x793b67||_0x41b3fa['disconnectedMatch']||_0x3b6232['document']&&0xb!==_0x3b6232['document']['nodeType'])return _0x793b67;

}catch(_0x41ff33){

}return 0x0<_0x4d6b81(_0x5ddb76,_0x18ef18,null,[_0x3b6232])['length'];

},_0x4d6b81['contains']=function(_0x36c428,_0x349bbe){
return(_0x36c428['ownerDocument']||_0x36c428)!==_0x18ef18&&_0x37c043(_0x36c428),_0x2f328c(_0x36c428,_0x349bbe);

},_0x4d6b81['attr']=function(_0x21ae02,_0x53c25d){
(_0x21ae02['ownerDocument']||_0x21ae02)!==_0x18ef18&&_0x37c043(_0x21ae02);
var _0x31ed9f=_0x2155c3['attrHandle'][_0x53c25d['toLowerCase']()],_0x31ed9f=_0x31ed9f&&_0x547da4['call'](_0x2155c3['attrHandle'],_0x53c25d['toLowerCase']())?_0x31ed9f(_0x21ae02,_0x53c25d,!_0x536fb3):void 0x0;
return void 0x0!==_0x31ed9f?_0x31ed9f:_0x41b3fa['attributes']||!_0x536fb3?_0x21ae02['getAttribute'](_0x53c25d):(_0x31ed9f=_0x21ae02['getAttributeNode'](_0x53c25d))&&_0x31ed9f['specified']?_0x31ed9f['value']:null;

},_0x4d6b81['escape']=function(_0x5e110e){
return(_0x5e110e+'')['replace'](_0x2c2796,_0x320029);

},_0x4d6b81['error']=function(_0x1d923b){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x1d923b);

},_0x4d6b81['uniqueSort']=function(_0x18498c){
var _0x1c74ba,_0x301bb7=[],_0xa8248=0x0,_0x5a717b=0x0;
if(_0x5e2f23=!_0x41b3fa['detectDuplicates'],_0x589976=!_0x41b3fa['sortStable']&&_0x18498c['slice'](0x0),_0x18498c['sort'](_0x16ce20),_0x5e2f23){
for(;
_0x1c74ba=_0x18498c[_0x5a717b++];
)_0x1c74ba===_0x18498c[_0x5a717b]&&(_0xa8248=_0x301bb7['push'](_0x5a717b));
for(;
_0xa8248--;
)_0x18498c['splice'](_0x301bb7[_0xa8248],0x1);

}return _0x589976=null,_0x18498c;

},_0x56a6f5=_0x4d6b81['getText']=function(_0x420bfa){
var _0x126fb6,_0x2228f6='',_0xe13544=0x0;
if(_0x126fb6=_0x420bfa['nodeType']){
if(0x1===_0x126fb6||0x9===_0x126fb6||0xb===_0x126fb6){
if('string'==typeof _0x420bfa['textContent'])return _0x420bfa['textContent'];
for(_0x420bfa=_0x420bfa['firstChild'];
_0x420bfa;
_0x420bfa=_0x420bfa['nextSibling'])_0x2228f6+=_0x56a6f5(_0x420bfa);

}else{
if(0x3===_0x126fb6||0x4===_0x126fb6)return _0x420bfa['nodeValue'];

}
}else{
for(;
_0x126fb6=_0x420bfa[_0xe13544++];
)_0x2228f6+=_0x56a6f5(_0x126fb6);

}return _0x2228f6;

},_0x2155c3=_0x4d6b81['selectors']={
'cacheLength':0x32,'createPseudo':_0x2f519c,'match':_0x1c3111,'attrHandle':{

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
'ATTR':function(_0x35ee75){
return _0x35ee75[0x1]=_0x35ee75[0x1]['replace'](_0x124429,_0x59f42f),_0x35ee75[0x3]=(_0x35ee75[0x3]||_0x35ee75[0x4]||_0x35ee75[0x5]||'')['replace'](_0x124429,_0x59f42f),'~='===_0x35ee75[0x2]&&(_0x35ee75[0x3]='\x20'+_0x35ee75[0x3]+'\x20'),_0x35ee75['slice'](0x0,0x4);

},'CHILD':function(_0x2dc44b){
return _0x2dc44b[0x1]=_0x2dc44b[0x1]['toLowerCase'](),'nth'===_0x2dc44b[0x1]['slice'](0x0,0x3)?(_0x2dc44b[0x3]||_0x4d6b81['error'](_0x2dc44b[0x0]),_0x2dc44b[0x4]=+(_0x2dc44b[0x4]?_0x2dc44b[0x5]+(_0x2dc44b[0x6]||0x1):0x2*('even'===_0x2dc44b[0x3]||'odd'===_0x2dc44b[0x3])),_0x2dc44b[0x5]=+(_0x2dc44b[0x7]+_0x2dc44b[0x8]||'odd'===_0x2dc44b[0x3])):_0x2dc44b[0x3]&&_0x4d6b81['error'](_0x2dc44b[0x0]),_0x2dc44b;

},'PSEUDO':function(_0x445a2b){
var _0x437f3a,_0x28d96a=!_0x445a2b[0x6]&&_0x445a2b[0x2];
return _0x1c3111['CHILD']['test'](_0x445a2b[0x0])?null:(_0x445a2b[0x3]?_0x445a2b[0x2]=_0x445a2b[0x4]||_0x445a2b[0x5]||'':_0x28d96a&&_0x51b0e7['test'](_0x28d96a)&&(_0x437f3a=_0x35bda3(_0x28d96a,!0x0))&&(_0x437f3a=_0x28d96a['indexOf'](')',_0x28d96a['length']-_0x437f3a)-_0x28d96a['length'])&&(_0x445a2b[0x0]=_0x445a2b[0x0]['slice'](0x0,_0x437f3a),_0x445a2b[0x2]=_0x28d96a['slice'](0x0,_0x437f3a)),_0x445a2b['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x4f31a9){
var _0x17e8a2=_0x4f31a9['replace'](_0x124429,_0x59f42f)['toLowerCase']();
return'*'===_0x4f31a9?function(){
return!0x0;

}:function(_0x89632a){
return _0x89632a['nodeName']&&_0x89632a['nodeName']['toLowerCase']()===_0x17e8a2;

};

},'CLASS':function(_0xfa237a){
var _0x19ef96=_0x3f606f[_0xfa237a+'\x20'];
return _0x19ef96||(_0x19ef96=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0xfa237a+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x3f606f(_0xfa237a,function(_0x4cdd42){
return _0x19ef96['test']('string'==typeof _0x4cdd42['className']&&_0x4cdd42['className']||'undefined'!=typeof _0x4cdd42['getAttribute']&&_0x4cdd42['getAttribute']('class')||'');

});

},'ATTR':function(_0x33c146,_0x59f6db,_0x914a84){
return function(_0xfa8f25){
return _0xfa8f25=_0x4d6b81['attr'](_0xfa8f25,_0x33c146),null==_0xfa8f25?'!='===_0x59f6db:!_0x59f6db||(_0xfa8f25+='','='===_0x59f6db?_0xfa8f25===_0x914a84:'!='===_0x59f6db?_0xfa8f25!==_0x914a84:'^='===_0x59f6db?_0x914a84&&0x0===_0xfa8f25['indexOf'](_0x914a84):'*='===_0x59f6db?_0x914a84&&-0x1<_0xfa8f25['indexOf'](_0x914a84):'$='===_0x59f6db?_0x914a84&&_0xfa8f25['slice'](-_0x914a84['length'])===_0x914a84:'~='===_0x59f6db?-0x1<('\x20'+_0xfa8f25['replace'](_0x1e602c,'\x20')+'\x20')['indexOf'](_0x914a84):'|='===_0x59f6db&&(_0xfa8f25===_0x914a84||_0xfa8f25['slice'](0x0,_0x914a84['length']+0x1)===_0x914a84+'-'));

};

},'CHILD':function(_0x4a2de5,_0xe57b83,_0x454033,_0x2dea95,_0x354151){
var _0x3f07cb='nth'!==_0x4a2de5['slice'](0x0,0x3),_0x491195='last'!==_0x4a2de5['slice'](-0x4),_0x26026c='of-type'===_0xe57b83;
return 0x1===_0x2dea95&&0x0===_0x354151?function(_0x27295a){
return!!_0x27295a['parentNode'];

}:function(_0x45526c,_0x846e1f,_0x2f81ea){
var _0x28cd22,_0x1cf709,_0x2ceb1d,_0x4cea1e,_0x4e83fe,_0x2c19ec;
_0x846e1f=_0x3f07cb!==_0x491195?'nextSibling':'previousSibling';
var _0x532069=_0x45526c['parentNode'],_0x27598f=_0x26026c&&_0x45526c['nodeName']['toLowerCase']();
_0x2f81ea=!_0x2f81ea&&!_0x26026c;
var _0x543c3a=!0x1;
if(_0x532069){
if(_0x3f07cb){
for(;
_0x846e1f;
){
for(_0x4cea1e=_0x45526c;
_0x4cea1e=_0x4cea1e[_0x846e1f];
)if(_0x26026c?_0x4cea1e['nodeName']['toLowerCase']()===_0x27598f:0x1===_0x4cea1e['nodeType'])return!0x1;
_0x2c19ec=_0x846e1f='only'===_0x4a2de5&&!_0x2c19ec&&'nextSibling';

}return!0x0;

}if(_0x2c19ec=[_0x491195?_0x532069['firstChild']:_0x532069['lastChild']],_0x491195&&_0x2f81ea){
_0x4cea1e=_0x532069,_0x2ceb1d=_0x4cea1e[_0x46b85b]||(_0x4cea1e[_0x46b85b]={

}),_0x1cf709=_0x2ceb1d[_0x4cea1e['uniqueID']]||(_0x2ceb1d[_0x4cea1e['uniqueID']]={

}),_0x28cd22=_0x1cf709[_0x4a2de5]||[],_0x543c3a=(_0x4e83fe=_0x28cd22[0x0]===_0x3b3aed&&_0x28cd22[0x1])&&_0x28cd22[0x2];
for(_0x4cea1e=_0x4e83fe&&_0x532069['childNodes'][_0x4e83fe];
_0x4cea1e=++_0x4e83fe&&_0x4cea1e&&_0x4cea1e[_0x846e1f]||(_0x543c3a=_0x4e83fe=0x0)||_0x2c19ec['pop']();
)if(0x1===_0x4cea1e['nodeType']&&++_0x543c3a&&_0x4cea1e===_0x45526c){
_0x1cf709[_0x4a2de5]=[_0x3b3aed,_0x4e83fe,_0x543c3a];
break;

}
}else{
if(_0x2f81ea&&(_0x4cea1e=_0x45526c,_0x2ceb1d=_0x4cea1e[_0x46b85b]||(_0x4cea1e[_0x46b85b]={

}),_0x1cf709=_0x2ceb1d[_0x4cea1e['uniqueID']]||(_0x2ceb1d[_0x4cea1e['uniqueID']]={

}),_0x28cd22=_0x1cf709[_0x4a2de5]||[],_0x4e83fe=_0x28cd22[0x0]===_0x3b3aed&&_0x28cd22[0x1],_0x543c3a=_0x4e83fe),!0x1===_0x543c3a){
for(;
(_0x4cea1e=++_0x4e83fe&&_0x4cea1e&&_0x4cea1e[_0x846e1f]||(_0x543c3a=_0x4e83fe=0x0)||_0x2c19ec['pop']())&&(!(_0x26026c?_0x4cea1e['nodeName']['toLowerCase']()===_0x27598f:0x1===_0x4cea1e['nodeType'])||!++_0x543c3a||!(_0x2f81ea&&(_0x2ceb1d=_0x4cea1e[_0x46b85b]||(_0x4cea1e[_0x46b85b]={

}),_0x1cf709=_0x2ceb1d[_0x4cea1e['uniqueID']]||(_0x2ceb1d[_0x4cea1e['uniqueID']]={

}),_0x1cf709[_0x4a2de5]=[_0x3b3aed,_0x543c3a]),_0x4cea1e===_0x45526c));
);

}
}return _0x543c3a-=_0x354151,_0x543c3a===_0x2dea95||0x0===_0x543c3a%_0x2dea95&&0x0<=_0x543c3a/_0x2dea95;

}
};

},'PSEUDO':function(_0x8d93a8,_0x27d066){
var _0xd43167,_0x2869ca=_0x2155c3['pseudos'][_0x8d93a8]||_0x2155c3['setFilters'][_0x8d93a8['toLowerCase']()]||_0x4d6b81['error']('unsupported\x20pseudo:\x20'+_0x8d93a8);
return _0x2869ca[_0x46b85b]?_0x2869ca(_0x27d066):0x1<_0x2869ca['length']?(_0xd43167=[_0x8d93a8,_0x8d93a8,'',_0x27d066],_0x2155c3['setFilters']['hasOwnProperty'](_0x8d93a8['toLowerCase']())?_0x2f519c(function(_0x303fd9,_0x3598e9){
for(var _0x14694b,_0x193677=_0x2869ca(_0x303fd9,_0x27d066),_0x239615=_0x193677['length'];
_0x239615--;
)_0x14694b=_0x2b4bc0(_0x303fd9,_0x193677[_0x239615]),_0x303fd9[_0x14694b]=!(_0x3598e9[_0x14694b]=_0x193677[_0x239615]);

}):function(_0x2ff349){
return _0x2869ca(_0x2ff349,0x0,_0xd43167);

}):_0x2869ca;

}
},'pseudos':{
'not':_0x2f519c(function(_0x5de653){
var _0x1ccfe6=[],_0x593411=[],_0x185fe5=_0x60fb72(_0x5de653['replace'](_0x41eaa9,'$1'));
return _0x185fe5[_0x46b85b]?_0x2f519c(function(_0x51755e,_0x36ad21,_0x3219bf,_0x3aef55){
var _0x5919fa;
_0x3219bf=_0x185fe5(_0x51755e,null,_0x3aef55,[]);
for(_0x3aef55=_0x51755e['length'];
_0x3aef55--;
)(_0x5919fa=_0x3219bf[_0x3aef55])&&(_0x51755e[_0x3aef55]=!(_0x36ad21[_0x3aef55]=_0x5919fa));

}):function(_0x5073c9,_0x27a15f,_0x51af29){
return _0x1ccfe6[0x0]=_0x5073c9,_0x185fe5(_0x1ccfe6,null,_0x51af29,_0x593411),_0x1ccfe6[0x0]=null,!_0x593411['pop']();

};

}),'has':_0x2f519c(function(_0x1433b9){
return function(_0xf7efb1){
return 0x0<_0x4d6b81(_0x1433b9,_0xf7efb1)['length'];

};

}),'contains':_0x2f519c(function(_0x182b82){
return _0x182b82=_0x182b82['replace'](_0x124429,_0x59f42f),function(_0x14f730){
return-0x1<(_0x14f730['textContent']||_0x14f730['innerText']||_0x56a6f5(_0x14f730))['indexOf'](_0x182b82);

};

}),'lang':_0x2f519c(function(_0x1dcbed){
return _0x5c1d2f['test'](_0x1dcbed||'')||_0x4d6b81['error']('unsupported\x20lang:\x20'+_0x1dcbed),_0x1dcbed=_0x1dcbed['replace'](_0x124429,_0x59f42f)['toLowerCase'](),function(_0x84289c){
var _0x218b33;
do if(_0x218b33=_0x536fb3?_0x84289c['lang']:_0x84289c['getAttribute']('xml:lang')||_0x84289c['getAttribute']('lang'))return _0x218b33=_0x218b33['toLowerCase'](),_0x218b33===_0x1dcbed||0x0===_0x218b33['indexOf'](_0x1dcbed+'-');
while((_0x84289c=_0x84289c['parentNode'])&&0x1===_0x84289c['nodeType']);
return!0x1;

};

}),'target':function(_0x11edb1){
var _0x10101f=_0xae71c7['location']&&_0xae71c7['location']['hash'];
return _0x10101f&&_0x10101f['slice'](0x1)===_0x11edb1['id'];

},'root':function(_0x5aa4e6){
return _0x5aa4e6===_0x87fb5a;

},'focus':function(_0xcc2268){
return _0xcc2268===_0x18ef18['activeElement']&&(!_0x18ef18['hasFocus']||_0x18ef18['hasFocus']())&&!(!_0xcc2268['type']&&!_0xcc2268['href']&&!~_0xcc2268['tabIndex']);

},'enabled':_0x1d5d17(!0x1),'disabled':_0x1d5d17(!0x0),'checked':function(_0x18b8e3){
var _0x1bbdba=_0x18b8e3['nodeName']['toLowerCase']();
return'input'===_0x1bbdba&&!!_0x18b8e3['checked']||'option'===_0x1bbdba&&!!_0x18b8e3['selected'];

},'selected':function(_0x36514b){
return _0x36514b['parentNode']&&_0x36514b['parentNode']['selectedIndex'],!0x0===_0x36514b['selected'];

},'empty':function(_0x1570ad){
for(_0x1570ad=_0x1570ad['firstChild'];
_0x1570ad;
_0x1570ad=_0x1570ad['nextSibling'])if(0x6>_0x1570ad['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x48420e){
return!_0x2155c3['pseudos']['empty'](_0x48420e);

},'header':function(_0x1c14de){
return _0xb18250['test'](_0x1c14de['nodeName']);

},'input':function(_0x1295f7){
return _0x2a027b['test'](_0x1295f7['nodeName']);

},'button':function(_0x4ffbe9){
var _0x1d37d9=_0x4ffbe9['nodeName']['toLowerCase']();
return'input'===_0x1d37d9&&'button'===_0x4ffbe9['type']||'button'===_0x1d37d9;

},'text':function(_0x2865dc){
var _0x468a0b;
return'input'===_0x2865dc['nodeName']['toLowerCase']()&&'text'===_0x2865dc['type']&&(null==(_0x468a0b=_0x2865dc['getAttribute']('type'))||'text'===_0x468a0b['toLowerCase']());

},'first':_0xbac990(function(){
return[0x0];

}),'last':_0xbac990(function(_0x4cb73b,_0x5a3fa5){
return[_0x5a3fa5-0x1];

}),'eq':_0xbac990(function(_0x3cf300,_0x4598a8,_0xe3749b){
return[0x0>_0xe3749b?_0xe3749b+_0x4598a8:_0xe3749b];

}),'even':_0xbac990(function(_0x5660f1,_0xeab51a){
for(var _0x517838=0x0;
_0x517838<_0xeab51a;
_0x517838+=0x2)_0x5660f1['push'](_0x517838);
return _0x5660f1;

}),'odd':_0xbac990(function(_0x35b237,_0x4bd641){
for(var _0x550d3c=0x1;
_0x550d3c<_0x4bd641;
_0x550d3c+=0x2)_0x35b237['push'](_0x550d3c);
return _0x35b237;

}),'lt':_0xbac990(function(_0x15141b,_0x39ff26,_0x1d32af){
for(_0x39ff26=0x0>_0x1d32af?_0x1d32af+_0x39ff26:_0x1d32af;
0x0<=--_0x39ff26;
)_0x15141b['push'](_0x39ff26);
return _0x15141b;

}),'gt':_0xbac990(function(_0x51b536,_0x3725ff,_0x18b1f2){
for(_0x18b1f2=0x0>_0x18b1f2?_0x18b1f2+_0x3725ff:_0x18b1f2;
++_0x18b1f2<_0x3725ff;
)_0x51b536['push'](_0x18b1f2);
return _0x51b536;

})
}
},_0x2155c3['pseudos']['nth']=_0x2155c3['pseudos']['eq'];
for(_0x5a87f0 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x2155c3['pseudos'][_0x5a87f0]=_0x1a2a4d(_0x5a87f0);
for(_0x5a87f0 in{
'submit':!0x0,'reset':!0x0
})_0x2155c3['pseudos'][_0x5a87f0]=_0x6a8199(_0x5a87f0);
_0x4c68d2['prototype']=_0x2155c3['filters']=_0x2155c3['pseudos'],_0x2155c3['setFilters']=new _0x4c68d2(),_0x35bda3=_0x4d6b81['tokenize']=function(_0x29142e,_0x248bd8){
var _0x182aa6,_0x8632d2,_0x35fda6,_0x4ba7e4,_0x218b6d,_0x457ec7,_0x294fe8;
if(_0x218b6d=_0x21f238[_0x29142e+'\x20'])return _0x248bd8?0x0:_0x218b6d['slice'](0x0);
_0x218b6d=_0x29142e,_0x457ec7=[];
for(_0x294fe8=_0x2155c3['preFilter'];
_0x218b6d;
){
_0x182aa6&&!(_0x8632d2=_0x13e9b7['exec'](_0x218b6d))||(_0x8632d2&&(_0x218b6d=_0x218b6d['slice'](_0x8632d2[0x0]['length'])||_0x218b6d),_0x457ec7['push'](_0x35fda6=[])),_0x182aa6=!0x1,(_0x8632d2=_0x12f241['exec'](_0x218b6d))&&(_0x182aa6=_0x8632d2['shift'](),_0x35fda6['push']({
'value':_0x182aa6,'type':_0x8632d2[0x0]['replace'](_0x41eaa9,'\x20')
}),_0x218b6d=_0x218b6d['slice'](_0x182aa6['length']));
for(_0x4ba7e4 in _0x2155c3['filter'])!(_0x8632d2=_0x1c3111[_0x4ba7e4]['exec'](_0x218b6d))||_0x294fe8[_0x4ba7e4]&&!(_0x8632d2=_0x294fe8[_0x4ba7e4](_0x8632d2))||(_0x182aa6=_0x8632d2['shift'](),_0x35fda6['push']({
'value':_0x182aa6,'type':_0x4ba7e4,'matches':_0x8632d2
}),_0x218b6d=_0x218b6d['slice'](_0x182aa6['length']));
if(!_0x182aa6)break;

}return _0x248bd8?_0x218b6d['length']:_0x218b6d?_0x4d6b81['error'](_0x29142e):_0x21f238(_0x29142e,_0x457ec7)['slice'](0x0);

},_0x480e4a=(_0x60fb72=_0x4d6b81['compile']=function(_0x35d172,_0x275cfb){
var _0x6f4501,_0x1f504a=[],_0x1c967b=[],_0x566a2d=_0x338977[_0x35d172+'\x20'];
if(!_0x566a2d){
_0x275cfb||(_0x275cfb=_0x35bda3(_0x35d172));
for(_0x6f4501=_0x275cfb['length'];
_0x6f4501--;
)_0x566a2d=_0x3f3e83(_0x275cfb[_0x6f4501]),_0x566a2d[_0x46b85b]?_0x1f504a['push'](_0x566a2d):_0x1c967b['push'](_0x566a2d);
_0x6f4501=_0x338977;
var _0xe1244c=0x0<_0x1f504a['length'],_0x50fc00=0x0<_0x1c967b['length'],_0x566a2d=function(_0x373b20,_0x4f9953,_0x45f3f4,_0x4a4a67,_0x414537){
var _0x3c122b,_0x4565c2,_0x1be3b2,_0xbb1f87=0x0,_0x4bec4a='0',_0x72bbf7=_0x373b20&&[],_0x4fc016=[],_0x4128cf=_0x48c97d,_0xeeefe9=_0x373b20||_0x50fc00&&_0x2155c3['find']['TAG']('*',_0x414537),_0x57fc80=_0x3b3aed+=null==_0x4128cf?0x1:Math['random']()||0.1,_0x4a81ee=_0xeeefe9['length'];
for(_0x414537&&(_0x48c97d=_0x4f9953===_0x18ef18||_0x4f9953||_0x414537);
_0x4bec4a!==_0x4a81ee&&null!=(_0x3c122b=_0xeeefe9[_0x4bec4a]);
_0x4bec4a++){
if(_0x50fc00&&_0x3c122b){
_0x4565c2=0x0;
for(_0x4f9953||_0x3c122b['ownerDocument']===_0x18ef18||(_0x37c043(_0x3c122b),_0x45f3f4=!_0x536fb3);
_0x1be3b2=_0x1c967b[_0x4565c2++];
)if(_0x1be3b2(_0x3c122b,_0x4f9953||_0x18ef18,_0x45f3f4)){
_0x4a4a67['push'](_0x3c122b);
break;

}_0x414537&&(_0x3b3aed=_0x57fc80);

}_0xe1244c&&((_0x3c122b=!_0x1be3b2&&_0x3c122b)&&_0xbb1f87--,_0x373b20&&_0x72bbf7['push'](_0x3c122b));

}if(_0xbb1f87+=_0x4bec4a,_0xe1244c&&_0x4bec4a!==_0xbb1f87){
for(_0x4565c2=0x0;
_0x1be3b2=_0x1f504a[_0x4565c2++];
)_0x1be3b2(_0x72bbf7,_0x4fc016,_0x4f9953,_0x45f3f4);
if(_0x373b20){
if(0x0<_0xbb1f87){
for(;
_0x4bec4a--;
)_0x72bbf7[_0x4bec4a]||_0x4fc016[_0x4bec4a]||(_0x4fc016[_0x4bec4a]=_0x3af926['call'](_0x4a4a67));

}_0x4fc016=_0x45f6ac(_0x4fc016);

}_0x304aa7['apply'](_0x4a4a67,_0x4fc016),_0x414537&&!_0x373b20&&0x0<_0x4fc016['length']&&0x1<_0xbb1f87+_0x1f504a['length']&&_0x4d6b81['uniqueSort'](_0x4a4a67);

}return _0x414537&&(_0x3b3aed=_0x57fc80,_0x48c97d=_0x4128cf),_0x72bbf7;

},_0x566a2d=_0xe1244c?_0x2f519c(_0x566a2d):_0x566a2d,_0x566a2d=_0x6f4501(_0x35d172,_0x566a2d);
_0x566a2d['selector']=_0x35d172;

}return _0x566a2d;

},_0x4cf905=_0x4d6b81['select']=function(_0x44dc00,_0x4c0949,_0x12f39d,_0x4705ac){
var _0x38f3c3,_0x573a04,_0x2930c0,_0x57c34a,_0x173023,_0xbf8e05='function'==typeof _0x44dc00&&_0x44dc00,_0x2cb999=!_0x4705ac&&_0x35bda3(_0x44dc00=_0xbf8e05['selector']||_0x44dc00);
if(_0x12f39d=_0x12f39d||[],0x1===_0x2cb999['length']){
if(_0x573a04=_0x2cb999[0x0]=_0x2cb999[0x0]['slice'](0x0),0x2<_0x573a04['length']&&'ID'===(_0x2930c0=_0x573a04[0x0])['type']&&0x9===_0x4c0949['nodeType']&&_0x536fb3&&_0x2155c3['relative'][_0x573a04[0x1]['type']]){
if(_0x4c0949=(_0x2155c3['find']['ID'](_0x2930c0['matches'][0x0]['replace'](_0x124429,_0x59f42f),_0x4c0949)||[])[0x0],!_0x4c0949)return _0x12f39d;
_0xbf8e05&&(_0x4c0949=_0x4c0949['parentNode']),_0x44dc00=_0x44dc00['slice'](_0x573a04['shift']()['value']['length']);

}for(_0x38f3c3=_0x1c3111['needsContext']['test'](_0x44dc00)?0x0:_0x573a04['length'];
_0x38f3c3--&&!(_0x2930c0=_0x573a04[_0x38f3c3],_0x2155c3['relative'][_0x57c34a=_0x2930c0['type']]);
)if((_0x173023=_0x2155c3['find'][_0x57c34a])&&(_0x4705ac=_0x173023(_0x2930c0['matches'][0x0]['replace'](_0x124429,_0x59f42f),_0x4444b1['test'](_0x573a04[0x0]['type'])&&_0x18c4bf(_0x4c0949['parentNode'])||_0x4c0949))){
if(_0x573a04['splice'](_0x38f3c3,0x1),_0x44dc00=_0x4705ac['length']&&_0x45a62a(_0x573a04),!_0x44dc00)return _0x304aa7['apply'](_0x12f39d,_0x4705ac),_0x12f39d;
break;

}
}return(_0xbf8e05||_0x60fb72(_0x44dc00,_0x2cb999))(_0x4705ac,_0x4c0949,!_0x536fb3,_0x12f39d,!_0x4c0949||_0x4444b1['test'](_0x44dc00)&&_0x18c4bf(_0x4c0949['parentNode'])||_0x4c0949),_0x12f39d;

},_0x41b3fa['sortStable']=_0x46b85b['split']('')['sort'](_0x16ce20)['join']('')===_0x46b85b,_0x41b3fa['detectDuplicates']=!!_0x5e2f23,_0x37c043(),_0x41b3fa['sortDetached']=_0x2956cb(function(_0xea144a){
return 0x1&_0xea144a['compareDocumentPosition'](_0x18ef18['createElement']('fieldset'));

}),_0x2956cb(function(_0x1810a6){
return _0x1810a6['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x1810a6['firstChild']['getAttribute']('href');

})||_0x5538f8('type|href|height|width',function(_0x98b3ce,_0x2f1fe8,_0x45b580){
if(!_0x45b580)return _0x98b3ce['getAttribute'](_0x2f1fe8,'type'===_0x2f1fe8['toLowerCase']()?0x1:0x2);

}),_0x41b3fa['attributes']&&_0x2956cb(function(_0x29be3b){
return _0x29be3b['innerHTML']='<input/>',_0x29be3b['firstChild']['setAttribute']('value',''),''===_0x29be3b['firstChild']['getAttribute']('value');

})||_0x5538f8('value',function(_0x311127,_0x4b2583,_0x2b70b0){
if(!_0x2b70b0&&'input'===_0x311127['nodeName']['toLowerCase']())return _0x311127['defaultValue'];

}),_0x2956cb(function(_0x185cd3){
return null==_0x185cd3['getAttribute']('disabled');

})||_0x5538f8('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x2769e7,_0x5d382c,_0x4eb014){
var _0xa255c3;
if(!_0x4eb014)return!0x0===_0x2769e7[_0x5d382c]?_0x5d382c['toLowerCase']():(_0xa255c3=_0x2769e7['getAttributeNode'](_0x5d382c))&&_0xa255c3['specified']?_0xa255c3['value']:null;

}),_0x4d6b81),_0x356c40['find']=_0x480e4a,_0x356c40['expr']=_0x480e4a['selectors'],_0x356c40['expr'][':']=_0x356c40['expr']['pseudos'],_0x356c40['uniqueSort']=_0x356c40['unique']=_0x480e4a['uniqueSort'],_0x356c40['text']=_0x480e4a['getText'],_0x356c40['isXMLDoc']=_0x480e4a['isXML'],_0x356c40['contains']=_0x480e4a['contains'],_0x356c40['escapeSelector']=_0x480e4a['escape'];
var _0x20f954=function(_0x18f3f1,_0xe18229,_0x15b9e8){
for(var _0x379f36=[],_0x2ab47d=void 0x0!==_0x15b9e8;
(_0x18f3f1=_0x18f3f1[_0xe18229])&&0x9!==_0x18f3f1['nodeType'];
)if(0x1===_0x18f3f1['nodeType']){
if(_0x2ab47d&&_0x356c40(_0x18f3f1)['is'](_0x15b9e8))break;
_0x379f36['push'](_0x18f3f1);

}return _0x379f36;

},_0x180c72=function(_0xec98ba,_0x22230b){
for(var _0x5a8632=[];
_0xec98ba;
_0xec98ba=_0xec98ba['nextSibling'])0x1===_0xec98ba['nodeType']&&_0xec98ba!==_0x22230b&&_0x5a8632['push'](_0xec98ba);
return _0x5a8632;

},_0x3826cb=_0x356c40['expr']['match']['needsContext'],_0xfaeb38=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x1efcd8=/^.[^:#\[\.,]*$/;
_0x356c40['filter']=function(_0x507617,_0xfe0465,_0x488557){
var _0x4fe585=_0xfe0465[0x0];
return _0x488557&&(_0x507617=':not('+_0x507617+')'),0x1===_0xfe0465['length']&&0x1===_0x4fe585['nodeType']?_0x356c40['find']['matchesSelector'](_0x4fe585,_0x507617)?[_0x4fe585]:[]:_0x356c40['find']['matches'](_0x507617,_0x356c40['grep'](_0xfe0465,function(_0x3ff878){
return 0x1===_0x3ff878['nodeType'];

}));

},_0x356c40['fn']['extend']({
'find':function(_0x32d828){
var _0xb41ee0,_0x495b14,_0x169f73=this['length'],_0x54f69f=this;
if('string'!=typeof _0x32d828)return this['pushStack'](_0x356c40(_0x32d828)['filter'](function(){
for(_0xb41ee0=0x0;
_0xb41ee0<_0x169f73;
_0xb41ee0++)if(_0x356c40['contains'](_0x54f69f[_0xb41ee0],this))return!0x0;

}));
_0x495b14=this['pushStack']([]);
for(_0xb41ee0=0x0;
_0xb41ee0<_0x169f73;
_0xb41ee0++)_0x356c40['find'](_0x32d828,_0x54f69f[_0xb41ee0],_0x495b14);
return 0x1<_0x169f73?_0x356c40['uniqueSort'](_0x495b14):_0x495b14;

},'filter':function(_0x12ff1e){
return this['pushStack'](_0x1a173c(this,_0x12ff1e||[],!0x1));

},'not':function(_0x311de2){
return this['pushStack'](_0x1a173c(this,_0x311de2||[],!0x0));

},'is':function(_0x349454){
return!!_0x1a173c(this,'string'==typeof _0x349454&&_0x3826cb['test'](_0x349454)?_0x356c40(_0x349454):_0x349454||[],!0x1)['length'];

}
});
var _0x67b77d,_0x5a3fda=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x356c40['fn']['init']=function(_0x59b393,_0x4926a0,_0x5e4851){
var _0x50679d,_0x1cd145;
if(!_0x59b393)return this;
if(_0x5e4851=_0x5e4851||_0x67b77d,'string'==typeof _0x59b393){
if(_0x50679d='<'===_0x59b393[0x0]&&'>'===_0x59b393[_0x59b393['length']-0x1]&&0x3<=_0x59b393['length']?[null,_0x59b393,null]:_0x5a3fda['exec'](_0x59b393),!_0x50679d||!_0x50679d[0x1]&&_0x4926a0)return!_0x4926a0||_0x4926a0['jquery']?(_0x4926a0||_0x5e4851)['find'](_0x59b393):this['constructor'](_0x4926a0)['find'](_0x59b393);
if(_0x50679d[0x1]){
if(_0x4926a0=_0x4926a0 instanceof _0x356c40?_0x4926a0[0x0]:_0x4926a0,_0x356c40['merge'](this,_0x356c40['parseHTML'](_0x50679d[0x1],_0x4926a0&&_0x4926a0['nodeType']?_0x4926a0['ownerDocument']||_0x4926a0:_0x1f4686,!0x0)),_0xfaeb38['test'](_0x50679d[0x1])&&_0x356c40['isPlainObject'](_0x4926a0)){
for(_0x50679d in _0x4926a0)_0x356c40['isFunction'](this[_0x50679d])?this[_0x50679d](_0x4926a0[_0x50679d]):this['attr'](_0x50679d,_0x4926a0[_0x50679d]);

}return this;

}return _0x1cd145=_0x1f4686['getElementById'](_0x50679d[0x2]),_0x1cd145&&(this[0x0]=_0x1cd145,this['length']=0x1),this;

}return _0x59b393['nodeType']?(this[0x0]=_0x59b393,this['length']=0x1,this):_0x356c40['isFunction'](_0x59b393)?void 0x0!==_0x5e4851['ready']?_0x5e4851['ready'](_0x59b393):_0x59b393(_0x356c40):_0x356c40['makeArray'](_0x59b393,this);

})['prototype']=_0x356c40['fn'],_0x67b77d=_0x356c40(_0x1f4686);
var _0x165ebb=/^(?:parents|prev(?:Until|All))/,_0x39febc={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x356c40['fn']['extend']({
'has':function(_0x555af3){
var _0x4c7a45=_0x356c40(_0x555af3,this),_0xdfc126=_0x4c7a45['length'];
return this['filter'](function(){
for(var _0x2293ce=0x0;
_0x2293ce<_0xdfc126;
_0x2293ce++)if(_0x356c40['contains'](this,_0x4c7a45[_0x2293ce]))return!0x0;

});

},'closest':function(_0x1a97b9,_0x22959e){
var _0x47bb7d,_0x4b1899=0x0,_0x5b1c3c=this['length'],_0x1600db=[],_0x72ccf6='string'!=typeof _0x1a97b9&&_0x356c40(_0x1a97b9);
if(!_0x3826cb['test'](_0x1a97b9)){
for(;
_0x4b1899<_0x5b1c3c;
_0x4b1899++)for(_0x47bb7d=this[_0x4b1899];
_0x47bb7d&&_0x47bb7d!==_0x22959e;
_0x47bb7d=_0x47bb7d['parentNode'])if(0xb>_0x47bb7d['nodeType']&&(_0x72ccf6?-0x1<_0x72ccf6['index'](_0x47bb7d):0x1===_0x47bb7d['nodeType']&&_0x356c40['find']['matchesSelector'](_0x47bb7d,_0x1a97b9))){
_0x1600db['push'](_0x47bb7d);
break;

}
}return this['pushStack'](0x1<_0x1600db['length']?_0x356c40['uniqueSort'](_0x1600db):_0x1600db);

},'index':function(_0x485775){
return _0x485775?'string'==typeof _0x485775?_0x2a6531['call'](_0x356c40(_0x485775),this[0x0]):_0x2a6531['call'](this,_0x485775['jquery']?_0x485775[0x0]:_0x485775):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x9164f,_0x2db0a4){
return this['pushStack'](_0x356c40['uniqueSort'](_0x356c40['merge'](this['get'](),_0x356c40(_0x9164f,_0x2db0a4))));

},'addBack':function(_0x180048){
return this['add'](null==_0x180048?this['prevObject']:this['prevObject']['filter'](_0x180048));

}
}),_0x356c40['each']({
'parent':function(_0x3a2163){
return(_0x3a2163=_0x3a2163['parentNode'])&&0xb!==_0x3a2163['nodeType']?_0x3a2163:null;

},'parents':function(_0x36fc87){
return _0x20f954(_0x36fc87,'parentNode');

},'parentsUntil':function(_0x186833,_0x26c16c,_0x251374){
return _0x20f954(_0x186833,'parentNode',_0x251374);

},'next':function(_0x208c82){
return _0x21d897(_0x208c82,'nextSibling');

},'prev':function(_0x3cbeeb){
return _0x21d897(_0x3cbeeb,'previousSibling');

},'nextAll':function(_0x403b9e){
return _0x20f954(_0x403b9e,'nextSibling');

},'prevAll':function(_0x3ce3c5){
return _0x20f954(_0x3ce3c5,'previousSibling');

},'nextUntil':function(_0x5d511f,_0x223fc7,_0xd5fea4){
return _0x20f954(_0x5d511f,'nextSibling',_0xd5fea4);

},'prevUntil':function(_0x2ab39b,_0x2db138,_0x31f327){
return _0x20f954(_0x2ab39b,'previousSibling',_0x31f327);

},'siblings':function(_0x27304a){
return _0x180c72((_0x27304a['parentNode']||{

})['firstChild'],_0x27304a);

},'children':function(_0x3951b1){
return _0x180c72(_0x3951b1['firstChild']);

},'contents':function(_0x5aa56e){
return _0xef9938(_0x5aa56e,'iframe')?_0x5aa56e['contentDocument']:(_0xef9938(_0x5aa56e,'template')&&(_0x5aa56e=_0x5aa56e['content']||_0x5aa56e),_0x356c40['merge']([],_0x5aa56e['childNodes']));

}
},function(_0x5dda57,_0x5002f7){
_0x356c40['fn'][_0x5dda57]=function(_0x25faf6,_0x5b8bf6){
var _0x5b378b=_0x356c40['map'](this,_0x5002f7,_0x25faf6);
return'Until'!==_0x5dda57['slice'](-0x5)&&(_0x5b8bf6=_0x25faf6),_0x5b8bf6&&'string'==typeof _0x5b8bf6&&(_0x5b378b=_0x356c40['filter'](_0x5b8bf6,_0x5b378b)),0x1<this['length']&&(_0x39febc[_0x5dda57]||_0x356c40['uniqueSort'](_0x5b378b),_0x165ebb['test'](_0x5dda57)&&_0x5b378b['reverse']()),this['pushStack'](_0x5b378b);

};

});
var _0x458e7e=/[^\x20\t\r\n\f]+/g;
_0x356c40['Callbacks']=function(_0x3cd311){
var _0x3093c2;
if('string'==typeof _0x3cd311){
var _0x330792={

};
_0x3093c2=(_0x356c40['each'](_0x3cd311['match'](_0x458e7e)||[],function(_0x4c85e4,_0x113669){
_0x330792[_0x113669]=!0x0;

}),_0x330792);

}else _0x3093c2=_0x356c40['extend']({

},_0x3cd311);
_0x3cd311=_0x3093c2;
var _0x135da5,_0x1f4a83,_0x948773,_0x1cc309,_0x1f00f6=[],_0x5021f7=[],_0x28e0ee=-0x1,_0xdc4253=function(){
_0x1cc309=_0x1cc309||_0x3cd311['once'];
for(_0x948773=_0x135da5=!0x0;
_0x5021f7['length'];
_0x28e0ee=-0x1)for(_0x1f4a83=_0x5021f7['shift']();
++_0x28e0ee<_0x1f00f6['length'];
)!0x1===_0x1f00f6[_0x28e0ee]['apply'](_0x1f4a83[0x0],_0x1f4a83[0x1])&&_0x3cd311['stopOnFalse']&&(_0x28e0ee=_0x1f00f6['length'],_0x1f4a83=!0x1);
_0x3cd311['memory']||(_0x1f4a83=!0x1),_0x135da5=!0x1,_0x1cc309&&(_0x1f00f6=_0x1f4a83?[]:'');

},_0x266ad2={
'add':function(){
return _0x1f00f6&&(_0x1f4a83&&!_0x135da5&&(_0x28e0ee=_0x1f00f6['length']-0x1,_0x5021f7['push'](_0x1f4a83)),function _0x431fbf(_0x34366f){
_0x356c40['each'](_0x34366f,function(_0x350ddf,_0x4454d8){
_0x356c40['isFunction'](_0x4454d8)?_0x3cd311['unique']&&_0x266ad2['has'](_0x4454d8)||_0x1f00f6['push'](_0x4454d8):_0x4454d8&&_0x4454d8['length']&&'string'!==_0x356c40['type'](_0x4454d8)&&_0x431fbf(_0x4454d8);

});

}(arguments),_0x1f4a83&&!_0x135da5&&_0xdc4253()),this;

},'remove':function(){
return _0x356c40['each'](arguments,function(_0x3d9d0a,_0x530c23){
for(var _0x289acd;
-0x1<(_0x289acd=_0x356c40['inArray'](_0x530c23,_0x1f00f6,_0x289acd));
)_0x1f00f6['splice'](_0x289acd,0x1),_0x289acd<=_0x28e0ee&&_0x28e0ee--;

}),this;

},'has':function(_0x3ecfb9){
return _0x3ecfb9?-0x1<_0x356c40['inArray'](_0x3ecfb9,_0x1f00f6):0x0<_0x1f00f6['length'];

},'empty':function(){
return _0x1f00f6&&(_0x1f00f6=[]),this;

},'disable':function(){
return _0x1cc309=_0x5021f7=[],_0x1f00f6=_0x1f4a83='',this;

},'disabled':function(){
return!_0x1f00f6;

},'lock':function(){
return _0x1cc309=_0x5021f7=[],_0x1f4a83||_0x135da5||(_0x1f00f6=_0x1f4a83=''),this;

},'locked':function(){
return!!_0x1cc309;

},'fireWith':function(_0x7697fa,_0x335a63){
return _0x1cc309||(_0x335a63=_0x335a63||[],_0x335a63=[_0x7697fa,_0x335a63['slice']?_0x335a63['slice']():_0x335a63],_0x5021f7['push'](_0x335a63),_0x135da5||_0xdc4253()),this;

},'fire':function(){
return _0x266ad2['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x948773;

}
};
return _0x266ad2;

},_0x356c40['extend']({
'Deferred':function(_0x51b584){
var _0x146974=[['notify','progress',_0x356c40['Callbacks']('memory'),_0x356c40['Callbacks']('memory'),0x2],['resolve','done',_0x356c40['Callbacks']('once\x20memory'),_0x356c40['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x356c40['Callbacks']('once\x20memory'),_0x356c40['Callbacks']('once\x20memory'),0x1,'rejected']],_0xcdb3c5='pending',_0x32b8a7={
'state':function(){
return _0xcdb3c5;

},'always':function(){
return _0x4b6487['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x2c9d67){
return _0x32b8a7['then'](null,_0x2c9d67);

},'pipe':function(){
var _0x120528=arguments;
return _0x356c40['Deferred'](function(_0xfcf76a){
_0x356c40['each'](_0x146974,function(_0x2e18b6,_0x28cca1){
var _0x519440=_0x356c40['isFunction'](_0x120528[_0x28cca1[0x4]])&&_0x120528[_0x28cca1[0x4]];
_0x4b6487[_0x28cca1[0x1]](function(){
var _0x2da3e2=_0x519440&&_0x519440['apply'](this,arguments);
_0x2da3e2&&_0x356c40['isFunction'](_0x2da3e2['promise'])?_0x2da3e2['promise']()['progress'](_0xfcf76a['notify'])['done'](_0xfcf76a['resolve'])['fail'](_0xfcf76a['reject']):_0xfcf76a[_0x28cca1[0x0]+'With'](this,_0x519440?[_0x2da3e2]:arguments);

});

}),_0x120528=null;

})['promise']();

},'then':function(_0x2884d3,_0x4ac5fc,_0x1efe03){
function _0x2d9f02(_0x47d241,_0xa1c4a,_0xdeeaf7,_0x326797){
return function(){
var _0x3e46fb=this,_0x7482c5=arguments,_0x2557c2=function(){
var _0xebf68f,_0x130f88;
if(!(_0x47d241<_0x1f5053)){
if(_0xebf68f=_0xdeeaf7['apply'](_0x3e46fb,_0x7482c5),_0xebf68f===_0xa1c4a['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x130f88=_0xebf68f&&('object'==typeof _0xebf68f||'function'==typeof _0xebf68f)&&_0xebf68f['then'],_0x356c40['isFunction'](_0x130f88)?_0x326797?_0x130f88['call'](_0xebf68f,_0x2d9f02(_0x1f5053,_0xa1c4a,_0x3e4c12,_0x326797),_0x2d9f02(_0x1f5053,_0xa1c4a,_0x516115,_0x326797)):(_0x1f5053++,_0x130f88['call'](_0xebf68f,_0x2d9f02(_0x1f5053,_0xa1c4a,_0x3e4c12,_0x326797),_0x2d9f02(_0x1f5053,_0xa1c4a,_0x516115,_0x326797),_0x2d9f02(_0x1f5053,_0xa1c4a,_0x3e4c12,_0xa1c4a['notifyWith']))):(_0xdeeaf7!==_0x3e4c12&&(_0x3e46fb=void 0x0,_0x7482c5=[_0xebf68f]),(_0x326797||_0xa1c4a['resolveWith'])(_0x3e46fb,_0x7482c5));

}
},_0x5723bd=_0x326797?_0x2557c2:function(){
try{
_0x2557c2();

}catch(_0x48c47d){
_0x356c40['Deferred']['exceptionHook']&&_0x356c40['Deferred']['exceptionHook'](_0x48c47d,_0x5723bd['stackTrace']),_0x47d241+0x1>=_0x1f5053&&(_0xdeeaf7!==_0x516115&&(_0x3e46fb=void 0x0,_0x7482c5=[_0x48c47d]),_0xa1c4a['rejectWith'](_0x3e46fb,_0x7482c5));

}
};
_0x47d241?_0x5723bd():(_0x356c40['Deferred']['getStackHook']&&(_0x5723bd['stackTrace']=_0x356c40['Deferred']['getStackHook']()),_0x42dee1['setTimeout'](_0x5723bd));

};

}var _0x1f5053=0x0;
return _0x356c40['Deferred'](function(_0x183fbf){
_0x146974[0x0][0x3]['add'](_0x2d9f02(0x0,_0x183fbf,_0x356c40['isFunction'](_0x1efe03)?_0x1efe03:_0x3e4c12,_0x183fbf['notifyWith'])),_0x146974[0x1][0x3]['add'](_0x2d9f02(0x0,_0x183fbf,_0x356c40['isFunction'](_0x2884d3)?_0x2884d3:_0x3e4c12)),_0x146974[0x2][0x3]['add'](_0x2d9f02(0x0,_0x183fbf,_0x356c40['isFunction'](_0x4ac5fc)?_0x4ac5fc:_0x516115));

})['promise']();

},'promise':function(_0x2ed431){
return null!=_0x2ed431?_0x356c40['extend'](_0x2ed431,_0x32b8a7):_0x32b8a7;

}
},_0x4b6487={

};
return _0x356c40['each'](_0x146974,function(_0x214cdb,_0x258be5){
var _0x35d796=_0x258be5[0x2],_0x3f6d43=_0x258be5[0x5];
_0x32b8a7[_0x258be5[0x1]]=_0x35d796['add'],_0x3f6d43&&_0x35d796['add'](function(){
_0xcdb3c5=_0x3f6d43;

},_0x146974[0x3-_0x214cdb][0x2]['disable'],_0x146974[0x0][0x2]['lock']),_0x35d796['add'](_0x258be5[0x3]['fire']),_0x4b6487[_0x258be5[0x0]]=function(){
return _0x4b6487[_0x258be5[0x0]+'With'](this===_0x4b6487?void 0x0:this,arguments),this;

},_0x4b6487[_0x258be5[0x0]+'With']=_0x35d796['fireWith'];

}),_0x32b8a7['promise'](_0x4b6487),_0x51b584&&_0x51b584['call'](_0x4b6487,_0x4b6487),_0x4b6487;

},'when':function(_0x529fb2){
var _0x245646=arguments['length'],_0x4cfad3=_0x245646,_0x2eea84=Array(_0x4cfad3),_0x500729=_0x242033['call'](arguments),_0x36865e=_0x356c40['Deferred'](),_0x270fc8=function(_0x327a18){
return function(_0x38a769){
_0x2eea84[_0x327a18]=this,_0x500729[_0x327a18]=0x1<arguments['length']?_0x242033['call'](arguments):_0x38a769,--_0x245646||_0x36865e['resolveWith'](_0x2eea84,_0x500729);

};

};
if(0x1>=_0x245646&&(_0x492f9a(_0x529fb2,_0x36865e['done'](_0x270fc8(_0x4cfad3))['resolve'],_0x36865e['reject'],!_0x245646),'pending'===_0x36865e['state']()||_0x356c40['isFunction'](_0x500729[_0x4cfad3]&&_0x500729[_0x4cfad3]['then'])))return _0x36865e['then']();
for(;
_0x4cfad3--;
)_0x492f9a(_0x500729[_0x4cfad3],_0x270fc8(_0x4cfad3),_0x36865e['reject']);
return _0x36865e['promise']();

}
});
var _0x29df0a=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x356c40['Deferred']['exceptionHook']=function(_0x5aa7c4,_0x322430){
_0x42dee1['console']&&_0x42dee1['console']['warn']&&_0x5aa7c4&&_0x29df0a['test'](_0x5aa7c4['name'])&&_0x42dee1['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x5aa7c4['message'],_0x5aa7c4['stack'],_0x322430);

},_0x356c40['readyException']=function(_0x1ccc86){
_0x42dee1['setTimeout'](function(){
throw _0x1ccc86;

});

};
var _0x5a93d9=_0x356c40['Deferred']();
_0x356c40['fn']['ready']=function(_0x365fbf){
return _0x5a93d9['then'](_0x365fbf)['catch'](function(_0x217a52){
_0x356c40['readyException'](_0x217a52);

}),this;

},_0x356c40['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x1f1768){
(!0x0===_0x1f1768?--_0x356c40['readyWait']:_0x356c40['isReady'])||(_0x356c40['isReady']=!0x0,!0x0!==_0x1f1768&&0x0<--_0x356c40['readyWait']||_0x5a93d9['resolveWith'](_0x1f4686,[_0x356c40]));

}
}),_0x356c40['ready']['then']=_0x5a93d9['then'],'complete'===_0x1f4686['readyState']||'loading'!==_0x1f4686['readyState']&&!_0x1f4686['documentElement']['doScroll']?_0x42dee1['setTimeout'](_0x356c40['ready']):(_0x1f4686['addEventListener']('DOMContentLoaded',_0x153f64),_0x42dee1['addEventListener']('load',_0x153f64));
var _0x493660=function(_0x86527c,_0x426012,_0x1e7069,_0x3dc4d5,_0x2c4e7f,_0x5a876e,_0x45523d){
var _0x4da4d9=0x0,_0x5f776a=_0x86527c['length'],_0x59e3d2=null==_0x1e7069;
if('object'===_0x356c40['type'](_0x1e7069)){
for(_0x4da4d9 in(_0x2c4e7f=!0x0,_0x1e7069))_0x493660(_0x86527c,_0x426012,_0x4da4d9,_0x1e7069[_0x4da4d9],!0x0,_0x5a876e,_0x45523d);

}else{
if(void 0x0!==_0x3dc4d5&&(_0x2c4e7f=!0x0,_0x356c40['isFunction'](_0x3dc4d5)||(_0x45523d=!0x0),_0x59e3d2&&(_0x45523d?(_0x426012['call'](_0x86527c,_0x3dc4d5),_0x426012=null):(_0x59e3d2=_0x426012,_0x426012=function(_0x23abd5,_0x4660ae,_0x13dca1){
return _0x59e3d2['call'](_0x356c40(_0x23abd5),_0x13dca1);

})),_0x426012)){
for(;
_0x4da4d9<_0x5f776a;
_0x4da4d9++)_0x426012(_0x86527c[_0x4da4d9],_0x1e7069,_0x45523d?_0x3dc4d5:_0x3dc4d5['call'](_0x86527c[_0x4da4d9],_0x4da4d9,_0x426012(_0x86527c[_0x4da4d9],_0x1e7069)));

}
}return _0x2c4e7f?_0x86527c:_0x59e3d2?_0x426012['call'](_0x86527c):_0x5f776a?_0x426012(_0x86527c[0x0],_0x1e7069):_0x5a876e;

},_0x47e7c9=function(_0x166fa5){
return 0x1===_0x166fa5['nodeType']||0x9===_0x166fa5['nodeType']||!+_0x166fa5['nodeType'];

};
_0x9e7121['uid']=0x1,_0x9e7121['prototype']={
'cache':function(_0x5e833c){
var _0x570a34=_0x5e833c[this['expando']];
return _0x570a34||(_0x570a34={

},_0x47e7c9(_0x5e833c)&&(_0x5e833c['nodeType']?_0x5e833c[this['expando']]=_0x570a34:Object['defineProperty'](_0x5e833c,this['expando'],{
'value':_0x570a34,'configurable':!0x0
}))),_0x570a34;

},'set':function(_0xdb848a,_0x5a04b7,_0x433fbe){
var _0x1267a0;
_0xdb848a=this['cache'](_0xdb848a);
if('string'==typeof _0x5a04b7)_0xdb848a[_0x356c40['camelCase'](_0x5a04b7)]=_0x433fbe;
else{
for(_0x1267a0 in _0x5a04b7)_0xdb848a[_0x356c40['camelCase'](_0x1267a0)]=_0x5a04b7[_0x1267a0];

}return _0xdb848a;

},'get':function(_0x6a8f24,_0x43001a){
return void 0x0===_0x43001a?this['cache'](_0x6a8f24):_0x6a8f24[this['expando']]&&_0x6a8f24[this['expando']][_0x356c40['camelCase'](_0x43001a)];

},'access':function(_0x5d1cd0,_0x3b7bfc,_0x2b48d9){
return void 0x0===_0x3b7bfc||_0x3b7bfc&&'string'==typeof _0x3b7bfc&&void 0x0===_0x2b48d9?this['get'](_0x5d1cd0,_0x3b7bfc):(this['set'](_0x5d1cd0,_0x3b7bfc,_0x2b48d9),void 0x0!==_0x2b48d9?_0x2b48d9:_0x3b7bfc);

},'remove':function(_0x145ccb,_0x41cb17){
var _0x346c9e,_0x5451aa=_0x145ccb[this['expando']];
if(void 0x0!==_0x5451aa){
if(void 0x0!==_0x41cb17){
Array['isArray'](_0x41cb17)?_0x41cb17=_0x41cb17['map'](_0x356c40['camelCase']):(_0x41cb17=_0x356c40['camelCase'](_0x41cb17),_0x41cb17=_0x41cb17 in _0x5451aa?[_0x41cb17]:_0x41cb17['match'](_0x458e7e)||[]);
for(_0x346c9e=_0x41cb17['length'];
_0x346c9e--;
)delete _0x5451aa[_0x41cb17[_0x346c9e]];

}(void 0x0===_0x41cb17||_0x356c40['isEmptyObject'](_0x5451aa))&&(_0x145ccb['nodeType']?_0x145ccb[this['expando']]=void 0x0:delete _0x145ccb[this['expando']]);

}
},'hasData':function(_0x391ba0){
return _0x391ba0=_0x391ba0[this['expando']],void 0x0!==_0x391ba0&&!_0x356c40['isEmptyObject'](_0x391ba0);

}
};
var _0x1a7224=new _0x9e7121(),_0x3f51cc=new _0x9e7121(),_0x5e8d7c=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x7fe91b=/[A-Z]/g;
_0x356c40['extend']({
'hasData':function(_0x14606d){
return _0x3f51cc['hasData'](_0x14606d)||_0x1a7224['hasData'](_0x14606d);

},'data':function(_0x1d7c50,_0x5773b4,_0xd4d6fb){
return _0x3f51cc['access'](_0x1d7c50,_0x5773b4,_0xd4d6fb);

},'removeData':function(_0x11ba95,_0x2a5d14){
_0x3f51cc['remove'](_0x11ba95,_0x2a5d14);

},'_data':function(_0x1a363e,_0x12319d,_0xba6fea){
return _0x1a7224['access'](_0x1a363e,_0x12319d,_0xba6fea);

},'_removeData':function(_0x9988d9,_0x414cd2){
_0x1a7224['remove'](_0x9988d9,_0x414cd2);

}
}),_0x356c40['fn']['extend']({
'data':function(_0x68af,_0x2ee9b8){
var _0x652fcd,_0x266f8f,_0x5b2099,_0x4a2198=this[0x0],_0xfd2640=_0x4a2198&&_0x4a2198['attributes'];
if(void 0x0===_0x68af){
if(this['length']&&(_0x5b2099=_0x3f51cc['get'](_0x4a2198),0x1===_0x4a2198['nodeType']&&!_0x1a7224['get'](_0x4a2198,'hasDataAttrs'))){
for(_0x652fcd=_0xfd2640['length'];
_0x652fcd--;
)_0xfd2640[_0x652fcd]&&(_0x266f8f=_0xfd2640[_0x652fcd]['name'],0x0===_0x266f8f['indexOf']('data-')&&(_0x266f8f=_0x356c40['camelCase'](_0x266f8f['slice'](0x5)),_0x40b012(_0x4a2198,_0x266f8f,_0x5b2099[_0x266f8f])));
_0x1a7224['set'](_0x4a2198,'hasDataAttrs',!0x0);

}return _0x5b2099;

}return'object'==typeof _0x68af?this['each'](function(){
_0x3f51cc['set'](this,_0x68af);

}):_0x493660(this,function(_0x2dea82){
var _0x2e16a1;
if(_0x4a2198&&void 0x0===_0x2dea82){
if((_0x2e16a1=_0x3f51cc['get'](_0x4a2198,_0x68af),void 0x0!==_0x2e16a1)||(_0x2e16a1=_0x40b012(_0x4a2198,_0x68af),void 0x0!==_0x2e16a1))return _0x2e16a1;

}else this['each'](function(){
_0x3f51cc['set'](this,_0x68af,_0x2dea82);

});

},null,_0x2ee9b8,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x434cad){
return this['each'](function(){
_0x3f51cc['remove'](this,_0x434cad);

});

}
}),_0x356c40['extend']({
'queue':function(_0x65f518,_0x5d064d,_0x3664f8){
var _0xb15e7f;
if(_0x65f518)return _0x5d064d=(_0x5d064d||'fx')+'queue',_0xb15e7f=_0x1a7224['get'](_0x65f518,_0x5d064d),_0x3664f8&&(!_0xb15e7f||Array['isArray'](_0x3664f8)?_0xb15e7f=_0x1a7224['access'](_0x65f518,_0x5d064d,_0x356c40['makeArray'](_0x3664f8)):_0xb15e7f['push'](_0x3664f8)),_0xb15e7f||[];

},'dequeue':function(_0x7e8529,_0x4189ab){
_0x4189ab=_0x4189ab||'fx';
var _0x15ebad=_0x356c40['queue'](_0x7e8529,_0x4189ab),_0x22a4c4=_0x15ebad['length'],_0x34b58b=_0x15ebad['shift'](),_0x1f9377=_0x356c40['_queueHooks'](_0x7e8529,_0x4189ab),_0x5d669e=function(){
_0x356c40['dequeue'](_0x7e8529,_0x4189ab);

};
'inprogress'===_0x34b58b&&(_0x34b58b=_0x15ebad['shift'](),_0x22a4c4--),_0x34b58b&&('fx'===_0x4189ab&&_0x15ebad['unshift']('inprogress'),delete _0x1f9377['stop'],_0x34b58b['call'](_0x7e8529,_0x5d669e,_0x1f9377)),!_0x22a4c4&&_0x1f9377&&_0x1f9377['empty']['fire']();

},'_queueHooks':function(_0x2e567a,_0x72db7){
var _0x4a460b=_0x72db7+'queueHooks';
return _0x1a7224['get'](_0x2e567a,_0x4a460b)||_0x1a7224['access'](_0x2e567a,_0x4a460b,{
'empty':_0x356c40['Callbacks']('once\x20memory')['add'](function(){
_0x1a7224['remove'](_0x2e567a,[_0x72db7+'queue',_0x4a460b]);

})
});

}
}),_0x356c40['fn']['extend']({
'queue':function(_0x42caff,_0x52cde0){
var _0x4b650b=0x2;
return'string'!=typeof _0x42caff&&(_0x52cde0=_0x42caff,_0x42caff='fx',_0x4b650b--),arguments['length']<_0x4b650b?_0x356c40['queue'](this[0x0],_0x42caff):void 0x0===_0x52cde0?this:this['each'](function(){
var _0x3924a6=_0x356c40['queue'](this,_0x42caff,_0x52cde0);
_0x356c40['_queueHooks'](this,_0x42caff),'fx'===_0x42caff&&'inprogress'!==_0x3924a6[0x0]&&_0x356c40['dequeue'](this,_0x42caff);

});

},'dequeue':function(_0x3a0b3c){
return this['each'](function(){
_0x356c40['dequeue'](this,_0x3a0b3c);

});

},'clearQueue':function(_0x8ae9dd){
return this['queue'](_0x8ae9dd||'fx',[]);

},'promise':function(_0x4e9698,_0x3f46a0){
var _0x299b78,_0x4882b1=0x1,_0x4025e5=_0x356c40['Deferred'](),_0x14aa34=this,_0x302d4a=this['length'],_0x323204=function(){
--_0x4882b1||_0x4025e5['resolveWith'](_0x14aa34,[_0x14aa34]);

};
'string'!=typeof _0x4e9698&&(_0x3f46a0=_0x4e9698,_0x4e9698=void 0x0);
for(_0x4e9698=_0x4e9698||'fx';
_0x302d4a--;
)(_0x299b78=_0x1a7224['get'](_0x14aa34[_0x302d4a],_0x4e9698+'queueHooks'))&&_0x299b78['empty']&&(_0x4882b1++,_0x299b78['empty']['add'](_0x323204));
return _0x323204(),_0x4025e5['promise'](_0x3f46a0);

}
});
var _0x55703a=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x562a93=RegExp('^(?:([+-])=|)('+_0x55703a+')([a-z%]*)$','i'),_0x4793ec=['Top','Right','Bottom','Left'],_0x421fd9=function(_0x329c56,_0x2ec22d){
return _0x329c56=_0x2ec22d||_0x329c56,'none'===_0x329c56['style']['display']||''===_0x329c56['style']['display']&&_0x356c40['contains'](_0x329c56['ownerDocument'],_0x329c56)&&'none'===_0x356c40['css'](_0x329c56,'display');

},_0x3288ea=function(_0x375046,_0x35a077,_0x4d08ab,_0x473112){
var _0x3754dc,_0x117f64={

};
for(_0x3754dc in _0x35a077)_0x117f64[_0x3754dc]=_0x375046['style'][_0x3754dc],_0x375046['style'][_0x3754dc]=_0x35a077[_0x3754dc];
_0x4d08ab=_0x4d08ab['apply'](_0x375046,_0x473112||[]);
for(_0x3754dc in _0x35a077)_0x375046['style'][_0x3754dc]=_0x117f64[_0x3754dc];
return _0x4d08ab;

},_0x1ddf6f={

};
_0x356c40['fn']['extend']({
'show':function(){
return _0x1dbd34(this,!0x0);

},'hide':function(){
return _0x1dbd34(this);

},'toggle':function(_0xd6140e){
return'boolean'==typeof _0xd6140e?_0xd6140e?this['show']():this['hide']():this['each'](function(){
_0x421fd9(this)?_0x356c40(this)['show']():_0x356c40(this)['hide']();

});

}
});
var _0x956f2=/^(?:checkbox|radio)$/i,_0xac8aa1=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x49a2b3=/^$|\/(?:java|ecma)script/i,_0x425b48={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x425b48['optgroup']=_0x425b48['option'],_0x425b48['tbody']=_0x425b48['tfoot']=_0x425b48['colgroup']=_0x425b48['caption']=_0x425b48['thead'],_0x425b48['th']=_0x425b48['td'];
var _0x593fee=/<|&#?\w+;
/,_0x2e0fcf=_0x1f4686['createDocumentFragment']()['appendChild'](_0x1f4686['createElement']('div')),_0xdbf413=_0x1f4686['createElement']('input');
_0xdbf413['setAttribute']('type','radio'),_0xdbf413['setAttribute']('checked','checked'),_0xdbf413['setAttribute']('name','t'),_0x2e0fcf['appendChild'](_0xdbf413),_0x283466['checkClone']=_0x2e0fcf['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x2e0fcf['innerHTML']='<textarea>x</textarea>',_0x283466['noCloneChecked']=!!_0x2e0fcf['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x48000f=_0x1f4686['documentElement'],_0x5653c9=/^key/,_0x197276=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x3d7660=/^([^.]*)(?:\.(.+)|)/;
_0x356c40['event']={
'global':{

},'add':function(_0x32dfd7,_0x510e27,_0x204782,_0x5ec5b6,_0x10a1dd){
var _0x6118d3,_0x42dc66,_0x480301,_0x4afa3f,_0x20a6e3,_0x8b01bf,_0x1f0587,_0x5eff00,_0x3163cd,_0x9d95df;
if(_0x20a6e3=_0x1a7224['get'](_0x32dfd7)){
_0x204782['handler']&&(_0x6118d3=_0x204782,_0x204782=_0x6118d3['handler'],_0x10a1dd=_0x6118d3['selector']),_0x10a1dd&&_0x356c40['find']['matchesSelector'](_0x48000f,_0x10a1dd),_0x204782['guid']||(_0x204782['guid']=_0x356c40['guid']++),(_0x4afa3f=_0x20a6e3['events'])||(_0x4afa3f=_0x20a6e3['events']={

}),(_0x42dc66=_0x20a6e3['handle'])||(_0x42dc66=_0x20a6e3['handle']=function(_0x55a89e){
return'undefined'!=typeof _0x356c40&&_0x356c40['event']['triggered']!==_0x55a89e['type']?_0x356c40['event']['dispatch']['apply'](_0x32dfd7,arguments):void 0x0;

}),_0x510e27=(_0x510e27||'')['match'](_0x458e7e)||[''];
for(_0x20a6e3=_0x510e27['length'];
_0x20a6e3--;
)_0x480301=_0x3d7660['exec'](_0x510e27[_0x20a6e3])||[],_0x3163cd=_0x9d95df=_0x480301[0x1],_0x480301=(_0x480301[0x2]||'')['split']('.')['sort'](),_0x3163cd&&(_0x1f0587=_0x356c40['event']['special'][_0x3163cd]||{

},_0x3163cd=(_0x10a1dd?_0x1f0587['delegateType']:_0x1f0587['bindType'])||_0x3163cd,_0x1f0587=_0x356c40['event']['special'][_0x3163cd]||{

},_0x8b01bf=_0x356c40['extend']({
'type':_0x3163cd,'origType':_0x9d95df,'data':_0x5ec5b6,'handler':_0x204782,'guid':_0x204782['guid'],'selector':_0x10a1dd,'needsContext':_0x10a1dd&&_0x356c40['expr']['match']['needsContext']['test'](_0x10a1dd),'namespace':_0x480301['join']('.')
},_0x6118d3),(_0x5eff00=_0x4afa3f[_0x3163cd])||(_0x5eff00=_0x4afa3f[_0x3163cd]=[],_0x5eff00['delegateCount']=0x0,_0x1f0587['setup']&&!0x1!==_0x1f0587['setup']['call'](_0x32dfd7,_0x5ec5b6,_0x480301,_0x42dc66)||_0x32dfd7['addEventListener']&&_0x32dfd7['addEventListener'](_0x3163cd,_0x42dc66)),_0x1f0587['add']&&(_0x1f0587['add']['call'](_0x32dfd7,_0x8b01bf),_0x8b01bf['handler']['guid']||(_0x8b01bf['handler']['guid']=_0x204782['guid'])),_0x10a1dd?_0x5eff00['splice'](_0x5eff00['delegateCount']++,0x0,_0x8b01bf):_0x5eff00['push'](_0x8b01bf),_0x356c40['event']['global'][_0x3163cd]=!0x0);

}
},'remove':function(_0x4cc89c,_0x517bde,_0x59f4e4,_0xaff497,_0x35cbdc){
var _0x254c19,_0x19c374,_0xde5679,_0x214092,_0x1c502f,_0x49eb59,_0x3adac5,_0x57b523,_0xb2264b,_0x5f2652,_0x143e54,_0x57f41a=_0x1a7224['hasData'](_0x4cc89c)&&_0x1a7224['get'](_0x4cc89c);
if(_0x57f41a&&(_0x214092=_0x57f41a['events'])){
_0x517bde=(_0x517bde||'')['match'](_0x458e7e)||[''];
for(_0x1c502f=_0x517bde['length'];
_0x1c502f--;
)if(_0xde5679=_0x3d7660['exec'](_0x517bde[_0x1c502f])||[],_0xb2264b=_0x143e54=_0xde5679[0x1],_0x5f2652=(_0xde5679[0x2]||'')['split']('.')['sort'](),_0xb2264b){
_0x3adac5=_0x356c40['event']['special'][_0xb2264b]||{

},_0xb2264b=(_0xaff497?_0x3adac5['delegateType']:_0x3adac5['bindType'])||_0xb2264b,_0x57b523=_0x214092[_0xb2264b]||[],_0xde5679=_0xde5679[0x2]&&RegExp('(^|\x5c.)'+_0x5f2652['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x19c374=_0x254c19=_0x57b523['length'];
_0x254c19--;
)_0x49eb59=_0x57b523[_0x254c19],!_0x35cbdc&&_0x143e54!==_0x49eb59['origType']||_0x59f4e4&&_0x59f4e4['guid']!==_0x49eb59['guid']||_0xde5679&&!_0xde5679['test'](_0x49eb59['namespace'])||_0xaff497&&_0xaff497!==_0x49eb59['selector']&&('**'!==_0xaff497||!_0x49eb59['selector'])||(_0x57b523['splice'](_0x254c19,0x1),_0x49eb59['selector']&&_0x57b523['delegateCount']--,_0x3adac5['remove']&&_0x3adac5['remove']['call'](_0x4cc89c,_0x49eb59));
_0x19c374&&!_0x57b523['length']&&(_0x3adac5['teardown']&&!0x1!==_0x3adac5['teardown']['call'](_0x4cc89c,_0x5f2652,_0x57f41a['handle'])||_0x356c40['removeEvent'](_0x4cc89c,_0xb2264b,_0x57f41a['handle']),delete _0x214092[_0xb2264b]);

}else{
for(_0xb2264b in _0x214092)_0x356c40['event']['remove'](_0x4cc89c,_0xb2264b+_0x517bde[_0x1c502f],_0x59f4e4,_0xaff497,!0x0);

}_0x356c40['isEmptyObject'](_0x214092)&&_0x1a7224['remove'](_0x4cc89c,'handle\x20events');

}
},'dispatch':function(_0x5d6efc){
var _0x4b11d0=_0x356c40['event']['fix'](_0x5d6efc),_0x1fddb8,_0x5816e0,_0x59fffe,_0x3e0079,_0x41829b,_0x592947,_0x233541=Array(arguments['length']);
_0x5816e0=(_0x1a7224['get'](this,'events')||{

})[_0x4b11d0['type']]||[];
var _0x20b3f4=_0x356c40['event']['special'][_0x4b11d0['type']]||{

};
_0x233541[0x0]=_0x4b11d0;
for(_0x1fddb8=0x1;
_0x1fddb8<arguments['length'];
_0x1fddb8++)_0x233541[_0x1fddb8]=arguments[_0x1fddb8];
if(_0x4b11d0['delegateTarget']=this,!_0x20b3f4['preDispatch']||!0x1!==_0x20b3f4['preDispatch']['call'](this,_0x4b11d0)){
_0x592947=_0x356c40['event']['handlers']['call'](this,_0x4b11d0,_0x5816e0);
for(_0x1fddb8=0x0;
(_0x3e0079=_0x592947[_0x1fddb8++])&&!_0x4b11d0['isPropagationStopped']();
){
_0x4b11d0['currentTarget']=_0x3e0079['elem'];
for(_0x5816e0=0x0;
(_0x41829b=_0x3e0079['handlers'][_0x5816e0++])&&!_0x4b11d0['isImmediatePropagationStopped']();
)_0x4b11d0['rnamespace']&&!_0x4b11d0['rnamespace']['test'](_0x41829b['namespace'])||(_0x4b11d0['handleObj']=_0x41829b,_0x4b11d0['data']=_0x41829b['data'],_0x59fffe=((_0x356c40['event']['special'][_0x41829b['origType']]||{

})['handle']||_0x41829b['handler'])['apply'](_0x3e0079['elem'],_0x233541),void 0x0!==_0x59fffe&&!0x1===(_0x4b11d0['result']=_0x59fffe)&&(_0x4b11d0['preventDefault'](),_0x4b11d0['stopPropagation']()));

}return _0x20b3f4['postDispatch']&&_0x20b3f4['postDispatch']['call'](this,_0x4b11d0),_0x4b11d0['result'];

}
},'handlers':function(_0x53b004,_0x68beb1){
var _0x334b8b,_0x39f7d9,_0x750adb,_0x9c18bd,_0x5ba3b7,_0x3be1b8=[],_0x57c734=_0x68beb1['delegateCount'],_0x29f2d7=_0x53b004['target'];
if(_0x57c734&&_0x29f2d7['nodeType']&&!('click'===_0x53b004['type']&&0x1<=_0x53b004['button'])){
for(;
_0x29f2d7!==this;
_0x29f2d7=_0x29f2d7['parentNode']||this)if(0x1===_0x29f2d7['nodeType']&&('click'!==_0x53b004['type']||!0x0!==_0x29f2d7['disabled'])){
_0x9c18bd=[],_0x5ba3b7={

};
for(_0x334b8b=0x0;
_0x334b8b<_0x57c734;
_0x334b8b++)_0x39f7d9=_0x68beb1[_0x334b8b],_0x750adb=_0x39f7d9['selector']+'\x20',void 0x0===_0x5ba3b7[_0x750adb]&&(_0x5ba3b7[_0x750adb]=_0x39f7d9['needsContext']?-0x1<_0x356c40(_0x750adb,this)['index'](_0x29f2d7):_0x356c40['find'](_0x750adb,this,null,[_0x29f2d7])['length']),_0x5ba3b7[_0x750adb]&&_0x9c18bd['push'](_0x39f7d9);
_0x9c18bd['length']&&_0x3be1b8['push']({
'elem':_0x29f2d7,'handlers':_0x9c18bd
});

}
}return _0x29f2d7=this,_0x57c734<_0x68beb1['length']&&_0x3be1b8['push']({
'elem':_0x29f2d7,'handlers':_0x68beb1['slice'](_0x57c734)
}),_0x3be1b8;

},'addProp':function(_0x399275,_0x5bd4d4){
Object['defineProperty'](_0x356c40['Event']['prototype'],_0x399275,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x356c40['isFunction'](_0x5bd4d4)?function(){
if(this['originalEvent'])return _0x5bd4d4(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x399275];

},'set':function(_0x3ed78c){
Object['defineProperty'](this,_0x399275,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x3ed78c
});

}
});

},'fix':function(_0x473a19){
return _0x473a19[_0x356c40['expando']]?_0x473a19:new _0x356c40['Event'](_0x473a19);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x1529ed()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x1529ed()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0xef9938(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x43fdaa){
return _0xef9938(_0x43fdaa['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x301947){
void 0x0!==_0x301947['result']&&_0x301947['originalEvent']&&(_0x301947['originalEvent']['returnValue']=_0x301947['result']);

}
}
}
},_0x356c40['removeEvent']=function(_0x402afd,_0x27d2d3,_0x5bfdf8){
_0x402afd['removeEventListener']&&_0x402afd['removeEventListener'](_0x27d2d3,_0x5bfdf8);

},_0x356c40['Event']=function(_0x26bc65,_0x410080){
return this instanceof _0x356c40['Event']?(_0x26bc65&&_0x26bc65['type']?(this['originalEvent']=_0x26bc65,this['type']=_0x26bc65['type'],this['isDefaultPrevented']=_0x26bc65['defaultPrevented']||void 0x0===_0x26bc65['defaultPrevented']&&!0x1===_0x26bc65['returnValue']?_0x3a6873:_0x360d92,this['target']=_0x26bc65['target']&&0x3===_0x26bc65['target']['nodeType']?_0x26bc65['target']['parentNode']:_0x26bc65['target'],this['currentTarget']=_0x26bc65['currentTarget'],this['relatedTarget']=_0x26bc65['relatedTarget']):this['type']=_0x26bc65,_0x410080&&_0x356c40['extend'](this,_0x410080),this['timeStamp']=_0x26bc65&&_0x26bc65['timeStamp']||_0x356c40['now'](),void(this[_0x356c40['expando']]=!0x0)):new _0x356c40['Event'](_0x26bc65,_0x410080);

},_0x356c40['Event']['prototype']={
'constructor':_0x356c40['Event'],'isDefaultPrevented':_0x360d92,'isPropagationStopped':_0x360d92,'isImmediatePropagationStopped':_0x360d92,'isSimulated':!0x1,'preventDefault':function(){
var _0x1e1934=this['originalEvent'];
this['isDefaultPrevented']=_0x3a6873,_0x1e1934&&!this['isSimulated']&&_0x1e1934['preventDefault']();

},'stopPropagation':function(){
var _0x4a9a08=this['originalEvent'];
this['isPropagationStopped']=_0x3a6873,_0x4a9a08&&!this['isSimulated']&&_0x4a9a08['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x50a4b9=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x3a6873,_0x50a4b9&&!this['isSimulated']&&_0x50a4b9['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x356c40['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x34660e){
var _0x18cafd=_0x34660e['button'];
return null==_0x34660e['which']&&_0x5653c9['test'](_0x34660e['type'])?null!=_0x34660e['charCode']?_0x34660e['charCode']:_0x34660e['keyCode']:!_0x34660e['which']&&void 0x0!==_0x18cafd&&_0x197276['test'](_0x34660e['type'])?0x1&_0x18cafd?0x1:0x2&_0x18cafd?0x3:0x4&_0x18cafd?0x2:0x0:_0x34660e['which'];

}
},_0x356c40['event']['addProp']),_0x356c40['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x326075,_0x57bdd9){
_0x356c40['event']['special'][_0x326075]={
'delegateType':_0x57bdd9,'bindType':_0x57bdd9,'handle':function(_0x9b847a){
var _0x4c7d25,_0x595f78=_0x9b847a['relatedTarget'],_0x2f033f=_0x9b847a['handleObj'];
return _0x595f78&&(_0x595f78===this||_0x356c40['contains'](this,_0x595f78))||(_0x9b847a['type']=_0x2f033f['origType'],_0x4c7d25=_0x2f033f['handler']['apply'](this,arguments),_0x9b847a['type']=_0x57bdd9),_0x4c7d25;

}
};

}),_0x356c40['fn']['extend']({
'on':function(_0x3f4f11,_0x5fa9c5,_0xbf61d0,_0x3883ee){
return _0x2cf604(this,_0x3f4f11,_0x5fa9c5,_0xbf61d0,_0x3883ee);

},'one':function(_0x68515f,_0x2354ab,_0x369be3,_0x4cea16){
return _0x2cf604(this,_0x68515f,_0x2354ab,_0x369be3,_0x4cea16,0x1);

},'off':function(_0xc5e7ff,_0x36340e,_0x1d592c){
var _0x307da1,_0x1a924b;
if(_0xc5e7ff&&_0xc5e7ff['preventDefault']&&_0xc5e7ff['handleObj'])return _0x307da1=_0xc5e7ff['handleObj'],_0x356c40(_0xc5e7ff['delegateTarget'])['off'](_0x307da1['namespace']?_0x307da1['origType']+'.'+_0x307da1['namespace']:_0x307da1['origType'],_0x307da1['selector'],_0x307da1['handler']),this;
if('object'==typeof _0xc5e7ff){
for(_0x1a924b in _0xc5e7ff)this['off'](_0x1a924b,_0x36340e,_0xc5e7ff[_0x1a924b]);
return this;

}return!0x1!==_0x36340e&&'function'!=typeof _0x36340e||(_0x1d592c=_0x36340e,_0x36340e=void 0x0),!0x1===_0x1d592c&&(_0x1d592c=_0x360d92),this['each'](function(){
_0x356c40['event']['remove'](this,_0xc5e7ff,_0x1d592c,_0x36340e);

});

}
});
var _0x28b0ea=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x169004=/<script|<style|<link/i,_0x3c9614=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x59357f=/^true\/(.*)/,_0x3498b6=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x356c40['extend']({
'htmlPrefilter':function(_0x3656e7){
return _0x3656e7['replace'](_0x28b0ea,'<$1></$2>');

},'clone':function(_0x22a8e2,_0x47141a,_0x5a0dc8){
var _0x319873,_0x379517,_0x43bcb7,_0x41c7af,_0x30db0a=_0x22a8e2['cloneNode'](!0x0),_0x48c52b=_0x356c40['contains'](_0x22a8e2['ownerDocument'],_0x22a8e2);
if(!_0x283466['noCloneChecked']&&!(0x1!==_0x22a8e2['nodeType']&&0xb!==_0x22a8e2['nodeType']||_0x356c40['isXMLDoc'](_0x22a8e2))){
_0x41c7af=_0x3b9caa(_0x30db0a),_0x43bcb7=_0x3b9caa(_0x22a8e2),_0x319873=0x0;
for(_0x379517=_0x43bcb7['length'];
_0x319873<_0x379517;
_0x319873++){
var _0x1317c3=_0x43bcb7[_0x319873],_0x4da8d6=_0x41c7af[_0x319873],_0xaea4db=_0x4da8d6['nodeName']['toLowerCase']();
'input'===_0xaea4db&&_0x956f2['test'](_0x1317c3['type'])?_0x4da8d6['checked']=_0x1317c3['checked']:'input'!==_0xaea4db&&'textarea'!==_0xaea4db||(_0x4da8d6['defaultValue']=_0x1317c3['defaultValue']);

}
}if(_0x47141a){
if(_0x5a0dc8){
_0x43bcb7=_0x43bcb7||_0x3b9caa(_0x22a8e2),_0x41c7af=_0x41c7af||_0x3b9caa(_0x30db0a),_0x319873=0x0;
for(_0x379517=_0x43bcb7['length'];
_0x319873<_0x379517;
_0x319873++)_0x561109(_0x43bcb7[_0x319873],_0x41c7af[_0x319873]);

}else _0x561109(_0x22a8e2,_0x30db0a);

}return _0x41c7af=_0x3b9caa(_0x30db0a,'script'),0x0<_0x41c7af['length']&&_0x1679df(_0x41c7af,!_0x48c52b&&_0x3b9caa(_0x22a8e2,'script')),_0x30db0a;

},'cleanData':function(_0x2aaf5c){
for(var _0x3236b1,_0xa0fc01,_0x116d5e,_0x326f52=_0x356c40['event']['special'],_0xd07311=0x0;
void 0x0!==(_0xa0fc01=_0x2aaf5c[_0xd07311]);
_0xd07311++)if(_0x47e7c9(_0xa0fc01)){
if(_0x3236b1=_0xa0fc01[_0x1a7224['expando']]){
if(_0x3236b1['events']){
for(_0x116d5e in _0x3236b1['events'])_0x326f52[_0x116d5e]?_0x356c40['event']['remove'](_0xa0fc01,_0x116d5e):_0x356c40['removeEvent'](_0xa0fc01,_0x116d5e,_0x3236b1['handle']);

}_0xa0fc01[_0x1a7224['expando']]=void 0x0;

}_0xa0fc01[_0x3f51cc['expando']]&&(_0xa0fc01[_0x3f51cc['expando']]=void 0x0);

}
}
}),_0x356c40['fn']['extend']({
'detach':function(_0x3790b4){
return _0x265e4a(this,_0x3790b4,!0x0);

},'remove':function(_0x1eaed4){
return _0x265e4a(this,_0x1eaed4);

},'text':function(_0x1da2a7){
return _0x493660(this,function(_0x3f6fa9){
return void 0x0===_0x3f6fa9?_0x356c40['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x3f6fa9);

});

},null,_0x1da2a7,arguments['length']);

},'append':function(){
return _0x9f9a90(this,arguments,function(_0x446ad7){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x1793ce(this,_0x446ad7)['appendChild'](_0x446ad7);

});

},'prepend':function(){
return _0x9f9a90(this,arguments,function(_0x379e9f){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x5cbd4c=_0x1793ce(this,_0x379e9f);
_0x5cbd4c['insertBefore'](_0x379e9f,_0x5cbd4c['firstChild']);

}
});

},'before':function(){
return _0x9f9a90(this,arguments,function(_0x1aff8f){
this['parentNode']&&this['parentNode']['insertBefore'](_0x1aff8f,this);

});

},'after':function(){
return _0x9f9a90(this,arguments,function(_0x28cafe){
this['parentNode']&&this['parentNode']['insertBefore'](_0x28cafe,this['nextSibling']);

});

},'empty':function(){
for(var _0x14e366,_0x4070c2=0x0;
null!=(_0x14e366=this[_0x4070c2]);
_0x4070c2++)0x1===_0x14e366['nodeType']&&(_0x356c40['cleanData'](_0x3b9caa(_0x14e366,!0x1)),_0x14e366['textContent']='');
return this;

},'clone':function(_0x53f0cd,_0x285b4c){
return _0x53f0cd=null!=_0x53f0cd&&_0x53f0cd,_0x285b4c=null==_0x285b4c?_0x53f0cd:_0x285b4c,this['map'](function(){
return _0x356c40['clone'](this,_0x53f0cd,_0x285b4c);

});

},'html':function(_0x31271d){
return _0x493660(this,function(_0x47bc37){
var _0x48bbd3=this[0x0]||{

},_0xdbbf0f=0x0,_0x16ea43=this['length'];
if(void 0x0===_0x47bc37&&0x1===_0x48bbd3['nodeType'])return _0x48bbd3['innerHTML'];
if('string'==typeof _0x47bc37&&!_0x169004['test'](_0x47bc37)&&!_0x425b48[(_0xac8aa1['exec'](_0x47bc37)||['',''])[0x1]['toLowerCase']()]){
_0x47bc37=_0x356c40['htmlPrefilter'](_0x47bc37);
try{
for(;
_0xdbbf0f<_0x16ea43;
_0xdbbf0f++)_0x48bbd3=this[_0xdbbf0f]||{

},0x1===_0x48bbd3['nodeType']&&(_0x356c40['cleanData'](_0x3b9caa(_0x48bbd3,!0x1)),_0x48bbd3['innerHTML']=_0x47bc37);
_0x48bbd3=0x0;

}catch(_0xe99cbf){

}
}_0x48bbd3&&this['empty']()['append'](_0x47bc37);

},null,_0x31271d,arguments['length']);

},'replaceWith':function(){
var _0x2d4483=[];
return _0x9f9a90(this,arguments,function(_0x157227){
var _0xf735c5=this['parentNode'];
0x0>_0x356c40['inArray'](this,_0x2d4483)&&(_0x356c40['cleanData'](_0x3b9caa(this)),_0xf735c5&&_0xf735c5['replaceChild'](_0x157227,this));

},_0x2d4483);

}
}),_0x356c40['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x66840d,_0x9122e3){
_0x356c40['fn'][_0x66840d]=function(_0x608490){
for(var _0x2ed28a=[],_0x402837=_0x356c40(_0x608490),_0x20ed08=_0x402837['length']-0x1,_0x9c729=0x0;
_0x9c729<=_0x20ed08;
_0x9c729++)_0x608490=_0x9c729===_0x20ed08?this:this['clone'](!0x0),_0x356c40(_0x402837[_0x9c729])[_0x9122e3](_0x608490),_0x3b4910['apply'](_0x2ed28a,_0x608490['get']());
return this['pushStack'](_0x2ed28a);

};

});
var _0x1499df=/^margin/,_0x2bb7f5=RegExp('^('+_0x55703a+')(?!px)[a-z%]+$','i'),_0x5d6515=function(_0x124ed4){
var _0x3ccd50=_0x124ed4['ownerDocument']['defaultView'];
return _0x3ccd50&&_0x3ccd50['opener']||(_0x3ccd50=_0x42dee1),_0x3ccd50['getComputedStyle'](_0x124ed4);

},_0x426c21=function(){
if(_0x4430a5){
_0x4430a5['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x4430a5['innerHTML']='',_0x48000f['appendChild'](_0x5b42c7);
var _0x20ba06=_0x42dee1['getComputedStyle'](_0x4430a5);
_0x4bed99='1%'!==_0x20ba06['top'],_0x2048d3='2px'===_0x20ba06['marginLeft'],_0x44a9b0='4px'===_0x20ba06['width'],_0x4430a5['style']['marginRight']='50%',_0x3222b1='4px'===_0x20ba06['marginRight'],_0x48000f['removeChild'](_0x5b42c7),_0x4430a5=null;

}
},_0x4bed99,_0x44a9b0,_0x3222b1,_0x2048d3,_0x5b42c7=_0x1f4686['createElement']('div'),_0x4430a5=_0x1f4686['createElement']('div');
_0x4430a5['style']&&(_0x4430a5['style']['backgroundClip']='content-box',_0x4430a5['cloneNode'](!0x0)['style']['backgroundClip']='',_0x283466['clearCloneStyle']='content-box'===_0x4430a5['style']['backgroundClip'],_0x5b42c7['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x5b42c7['appendChild'](_0x4430a5),_0x356c40['extend'](_0x283466,{
'pixelPosition':function(){
return _0x426c21(),_0x4bed99;

},'boxSizingReliable':function(){
return _0x426c21(),_0x44a9b0;

},'pixelMarginRight':function(){
return _0x426c21(),_0x3222b1;

},'reliableMarginLeft':function(){
return _0x426c21(),_0x2048d3;

}
})),!0x0;
var _0x3d2344=/^(none|table(?!-c[ea]).+)/,_0x19c6a0=/^--/,_0x3ce1a7={
'position':'absolute','visibility':'hidden','display':'block'
},_0x37181f={
'letterSpacing':'0','fontWeight':'400'
},_0x51d397=['Webkit','Moz','ms'],_0x1c43a7=_0x1f4686['createElement']('div')['style'];
_0x356c40['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x46d88e,_0x44de96){
if(_0x44de96){
var _0x8a66da=_0x137f2a(_0x46d88e,'opacity');
return''===_0x8a66da?'1':_0x8a66da;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x4b3e16,_0x4a05f7,_0x45826e,_0x360bbc){
if(_0x4b3e16&&0x3!==_0x4b3e16['nodeType']&&0x8!==_0x4b3e16['nodeType']&&_0x4b3e16['style']){
var _0x3b8661,_0x3cf4e3,_0x5cc517,_0x42c28d=_0x356c40['camelCase'](_0x4a05f7),_0x3ae824=_0x19c6a0['test'](_0x4a05f7),_0x4b1cc2=_0x4b3e16['style'];
return _0x3ae824||(_0x4a05f7=_0x28ab7f(_0x42c28d)),_0x5cc517=_0x356c40['cssHooks'][_0x4a05f7]||_0x356c40['cssHooks'][_0x42c28d],void 0x0===_0x45826e?_0x5cc517&&'get'in _0x5cc517&&void 0x0!==(_0x3b8661=_0x5cc517['get'](_0x4b3e16,!0x1,_0x360bbc))?_0x3b8661:_0x4b1cc2[_0x4a05f7]:(_0x3cf4e3=typeof _0x45826e,'string'===_0x3cf4e3&&(_0x3b8661=_0x562a93['exec'](_0x45826e))&&_0x3b8661[0x1]&&(_0x45826e=_0x26be67(_0x4b3e16,_0x4a05f7,_0x3b8661),_0x3cf4e3='number'),null!=_0x45826e&&_0x45826e===_0x45826e&&('number'===_0x3cf4e3&&(_0x45826e+=_0x3b8661&&_0x3b8661[0x3]||(_0x356c40['cssNumber'][_0x42c28d]?'':'px')),_0x283466['clearCloneStyle']||''!==_0x45826e||0x0!==_0x4a05f7['indexOf']('background')||(_0x4b1cc2[_0x4a05f7]='inherit'),_0x5cc517&&'set'in _0x5cc517&&void 0x0===(_0x45826e=_0x5cc517['set'](_0x4b3e16,_0x45826e,_0x360bbc))||(_0x3ae824?_0x4b1cc2['setProperty'](_0x4a05f7,_0x45826e):_0x4b1cc2[_0x4a05f7]=_0x45826e)),void 0x0);

}
},'css':function(_0x19a982,_0x3a9a69,_0x2f2551,_0x14028f){
var _0xa3b197,_0xad28d1,_0x3b6915,_0x45e7e3=_0x356c40['camelCase'](_0x3a9a69);
return _0x19c6a0['test'](_0x3a9a69)||(_0x3a9a69=_0x28ab7f(_0x45e7e3)),_0x3b6915=_0x356c40['cssHooks'][_0x3a9a69]||_0x356c40['cssHooks'][_0x45e7e3],_0x3b6915&&'get'in _0x3b6915&&(_0xa3b197=_0x3b6915['get'](_0x19a982,!0x0,_0x2f2551)),void 0x0===_0xa3b197&&(_0xa3b197=_0x137f2a(_0x19a982,_0x3a9a69,_0x14028f)),'normal'===_0xa3b197&&_0x3a9a69 in _0x37181f&&(_0xa3b197=_0x37181f[_0x3a9a69]),''===_0x2f2551||_0x2f2551?(_0xad28d1=parseFloat(_0xa3b197),!0x0===_0x2f2551||isFinite(_0xad28d1)?_0xad28d1||0x0:_0xa3b197):_0xa3b197;

}
}),_0x356c40['each'](['height','width'],function(_0x46bb2b,_0x35999b){
_0x356c40['cssHooks'][_0x35999b]={
'get':function(_0x36cf2f,_0x3561d9,_0x520890){
if(_0x3561d9)return!_0x3d2344['test'](_0x356c40['css'](_0x36cf2f,'display'))||_0x36cf2f['getClientRects']()['length']&&_0x36cf2f['getBoundingClientRect']()['width']?_0x10babc(_0x36cf2f,_0x35999b,_0x520890):_0x3288ea(_0x36cf2f,_0x3ce1a7,function(){
return _0x10babc(_0x36cf2f,_0x35999b,_0x520890);

});

},'set':function(_0x388a10,_0x5624a1,_0x73cef4){
var _0xdb1361,_0x449420=_0x73cef4&&_0x5d6515(_0x388a10);
return _0x73cef4=_0x73cef4&&_0x370505(_0x388a10,_0x35999b,_0x73cef4,'border-box'===_0x356c40['css'](_0x388a10,'boxSizing',!0x1,_0x449420),_0x449420),(_0x73cef4&&(_0xdb1361=_0x562a93['exec'](_0x5624a1))&&'px'!==(_0xdb1361[0x3]||'px')&&(_0x388a10['style'][_0x35999b]=_0x5624a1,_0x5624a1=_0x356c40['css'](_0x388a10,_0x35999b)),_0x398cc0(_0x388a10,_0x5624a1,_0x73cef4));

}
};

}),_0x356c40['cssHooks']['marginLeft']=_0x4a1e32(_0x283466['reliableMarginLeft'],function(_0x7b2991,_0x551f6b){
if(_0x551f6b)return(parseFloat(_0x137f2a(_0x7b2991,'marginLeft'))||_0x7b2991['getBoundingClientRect']()['left']-_0x3288ea(_0x7b2991,{
'marginLeft':0x0
},function(){
return _0x7b2991['getBoundingClientRect']()['left'];

}))+'px';

}),_0x356c40['each']({
'margin':'','padding':'','border':'Width'
},function(_0x38b7c4,_0x35cf85){
_0x356c40['cssHooks'][_0x38b7c4+_0x35cf85]={
'expand':function(_0x567c8a){
var _0x3ade16=0x0,_0x14adf9={

};
for(_0x567c8a='string'==typeof _0x567c8a?_0x567c8a['split']('\x20'):[_0x567c8a];
0x4>_0x3ade16;
_0x3ade16++)_0x14adf9[_0x38b7c4+_0x4793ec[_0x3ade16]+_0x35cf85]=_0x567c8a[_0x3ade16]||_0x567c8a[_0x3ade16-0x2]||_0x567c8a[0x0];
return _0x14adf9;

}
},_0x1499df['test'](_0x38b7c4)||(_0x356c40['cssHooks'][_0x38b7c4+_0x35cf85]['set']=_0x398cc0);

}),_0x356c40['fn']['extend']({
'css':function(_0x5e96b8,_0x14f1fd){
return _0x493660(this,function(_0xfafea,_0x3df900,_0x54ee73){
var _0x32f8bb,_0x1acd45={

},_0x434555=0x0;
if(Array['isArray'](_0x3df900)){
_0x54ee73=_0x5d6515(_0xfafea);
for(_0x32f8bb=_0x3df900['length'];
_0x434555<_0x32f8bb;
_0x434555++)_0x1acd45[_0x3df900[_0x434555]]=_0x356c40['css'](_0xfafea,_0x3df900[_0x434555],!0x1,_0x54ee73);
return _0x1acd45;

}return void 0x0!==_0x54ee73?_0x356c40['style'](_0xfafea,_0x3df900,_0x54ee73):_0x356c40['css'](_0xfafea,_0x3df900);

},_0x5e96b8,_0x14f1fd,0x1<arguments['length']);

}
}),_0x356c40['Tween']=_0x30978b,_0x30978b['prototype']={
'constructor':_0x30978b,'init':function(_0x3d6176,_0x515858,_0x164d18,_0x47dba8,_0x190ce0,_0x48a108){
this['elem']=_0x3d6176,this['prop']=_0x164d18,this['easing']=_0x190ce0||_0x356c40['easing']['_default'],this['options']=_0x515858,this['start']=this['now']=this['cur'](),this['end']=_0x47dba8,this['unit']=_0x48a108||(_0x356c40['cssNumber'][_0x164d18]?'':'px');

},'cur':function(){
var _0x3155d3=_0x30978b['propHooks'][this['prop']];
return _0x3155d3&&_0x3155d3['get']?_0x3155d3['get'](this):_0x30978b['propHooks']['_default']['get'](this);

},'run':function(_0x2c1486){
var _0x21e743,_0x181bfb=_0x30978b['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x21e743=_0x356c40['easing'][this['easing']](_0x2c1486,this['options']['duration']*_0x2c1486,0x0,0x1,this['options']['duration']):this['pos']=_0x21e743=_0x2c1486,this['now']=(this['end']-this['start'])*_0x21e743+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x181bfb&&_0x181bfb['set']?_0x181bfb['set'](this):_0x30978b['propHooks']['_default']['set'](this),this;

}
},_0x30978b['prototype']['init']['prototype']=_0x30978b['prototype'],_0x30978b['propHooks']={
'_default':{
'get':function(_0x441082){
var _0x25cc25;
return 0x1!==_0x441082['elem']['nodeType']||null!=_0x441082['elem'][_0x441082['prop']]&&null==_0x441082['elem']['style'][_0x441082['prop']]?_0x441082['elem'][_0x441082['prop']]:(_0x25cc25=_0x356c40['css'](_0x441082['elem'],_0x441082['prop'],''),_0x25cc25&&'auto'!==_0x25cc25?_0x25cc25:0x0);

},'set':function(_0x53d0e0){
_0x356c40['fx']['step'][_0x53d0e0['prop']]?_0x356c40['fx']['step'][_0x53d0e0['prop']](_0x53d0e0):0x1!==_0x53d0e0['elem']['nodeType']||null==_0x53d0e0['elem']['style'][_0x356c40['cssProps'][_0x53d0e0['prop']]]&&!_0x356c40['cssHooks'][_0x53d0e0['prop']]?_0x53d0e0['elem'][_0x53d0e0['prop']]=_0x53d0e0['now']:_0x356c40['style'](_0x53d0e0['elem'],_0x53d0e0['prop'],_0x53d0e0['now']+_0x53d0e0['unit']);

}
}
},_0x30978b['propHooks']['scrollTop']=_0x30978b['propHooks']['scrollLeft']={
'set':function(_0x2173b9){
_0x2173b9['elem']['nodeType']&&_0x2173b9['elem']['parentNode']&&(_0x2173b9['elem'][_0x2173b9['prop']]=_0x2173b9['now']);

}
},_0x356c40['easing']={
'linear':function(_0x227a74){
return _0x227a74;

},'swing':function(_0x3ac841){
return 0.5-Math['cos'](_0x3ac841*Math['PI'])/0x2;

},'_default':'swing'
},_0x356c40['fx']=_0x30978b['prototype']['init'],_0x356c40['fx']['step']={

};
var _0x1dc378,_0x509fef,_0x16f223=/^(?:toggle|show|hide)$/,_0x319209=/queueHooks$/;
_0x356c40['Animation']=_0x356c40['extend'](_0x24e00,{
'tweeners':{
'*':[function(_0x9c5738,_0x5c2660){
var _0x57ad10=this['createTween'](_0x9c5738,_0x5c2660);
return _0x26be67(_0x57ad10['elem'],_0x9c5738,_0x562a93['exec'](_0x5c2660),_0x57ad10),_0x57ad10;

}]
},'tweener':function(_0xd2a3c4,_0x3d093e){
_0x356c40['isFunction'](_0xd2a3c4)?(_0x3d093e=_0xd2a3c4,_0xd2a3c4=['*']):_0xd2a3c4=_0xd2a3c4['match'](_0x458e7e);
for(var _0x39c1f7,_0x5d86c8=0x0,_0x49b8b7=_0xd2a3c4['length'];
_0x5d86c8<_0x49b8b7;
_0x5d86c8++)_0x39c1f7=_0xd2a3c4[_0x5d86c8],_0x24e00['tweeners'][_0x39c1f7]=_0x24e00['tweeners'][_0x39c1f7]||[],_0x24e00['tweeners'][_0x39c1f7]['unshift'](_0x3d093e);

},'prefilters':[function(_0x22cf9e,_0x357b7c,_0x55ded2){
var _0x2a6525,_0x4faf9d,_0x552b2f,_0x5f082b,_0x3182e1,_0x427d5e,_0x1b081b,_0x32d0e6,_0x52a022='width'in _0x357b7c||'height'in _0x357b7c,_0x1fce0e=this,_0xbf89fe={

},_0x422898=_0x22cf9e['style'],_0x1f8cc3=_0x22cf9e['nodeType']&&_0x421fd9(_0x22cf9e),_0x496bf2=_0x1a7224['get'](_0x22cf9e,'fxshow');
_0x55ded2['queue']||(_0x5f082b=_0x356c40['_queueHooks'](_0x22cf9e,'fx'),null==_0x5f082b['unqueued']&&(_0x5f082b['unqueued']=0x0,_0x3182e1=_0x5f082b['empty']['fire'],_0x5f082b['empty']['fire']=function(){
_0x5f082b['unqueued']||_0x3182e1();

}),_0x5f082b['unqueued']++,_0x1fce0e['always'](function(){
_0x1fce0e['always'](function(){
_0x5f082b['unqueued']--,_0x356c40['queue'](_0x22cf9e,'fx')['length']||_0x5f082b['empty']['fire']();

});

}));
for(_0x2a6525 in _0x357b7c)if(_0x4faf9d=_0x357b7c[_0x2a6525],_0x16f223['test'](_0x4faf9d)){
if(delete _0x357b7c[_0x2a6525],_0x552b2f=_0x552b2f||'toggle'===_0x4faf9d,_0x4faf9d===(_0x1f8cc3?'hide':'show')){
if('show'!==_0x4faf9d||!_0x496bf2||void 0x0===_0x496bf2[_0x2a6525])continue;
_0x1f8cc3=!0x0;

}_0xbf89fe[_0x2a6525]=_0x496bf2&&_0x496bf2[_0x2a6525]||_0x356c40['style'](_0x22cf9e,_0x2a6525);

}if(_0x427d5e=!_0x356c40['isEmptyObject'](_0x357b7c),_0x427d5e||!_0x356c40['isEmptyObject'](_0xbf89fe)){
for(_0x2a6525 in(_0x52a022&&0x1===_0x22cf9e['nodeType']&&(_0x55ded2['overflow']=[_0x422898['overflow'],_0x422898['overflowX'],_0x422898['overflowY']],_0x1b081b=_0x496bf2&&_0x496bf2['display'],null==_0x1b081b&&(_0x1b081b=_0x1a7224['get'](_0x22cf9e,'display')),_0x32d0e6=_0x356c40['css'](_0x22cf9e,'display'),'none'===_0x32d0e6&&(_0x1b081b?_0x32d0e6=_0x1b081b:(_0x1dbd34([_0x22cf9e],!0x0),_0x1b081b=_0x22cf9e['style']['display']||_0x1b081b,_0x32d0e6=_0x356c40['css'](_0x22cf9e,'display'),_0x1dbd34([_0x22cf9e]))),('inline'===_0x32d0e6||'inline-block'===_0x32d0e6&&null!=_0x1b081b)&&'none'===_0x356c40['css'](_0x22cf9e,'float')&&(_0x427d5e||(_0x1fce0e['done'](function(){
_0x422898['display']=_0x1b081b;

}),null==_0x1b081b&&(_0x32d0e6=_0x422898['display'],_0x1b081b='none'===_0x32d0e6?'':_0x32d0e6)),_0x422898['display']='inline-block')),_0x55ded2['overflow']&&(_0x422898['overflow']='hidden',_0x1fce0e['always'](function(){
_0x422898['overflow']=_0x55ded2['overflow'][0x0],_0x422898['overflowX']=_0x55ded2['overflow'][0x1],_0x422898['overflowY']=_0x55ded2['overflow'][0x2];

})),_0x427d5e=!0x1,_0xbf89fe))_0x427d5e||(_0x496bf2?'hidden'in _0x496bf2&&(_0x1f8cc3=_0x496bf2['hidden']):_0x496bf2=_0x1a7224['access'](_0x22cf9e,'fxshow',{
'display':_0x1b081b
}),_0x552b2f&&(_0x496bf2['hidden']=!_0x1f8cc3),_0x1f8cc3&&_0x1dbd34([_0x22cf9e],!0x0),_0x1fce0e['done'](function(){
_0x1f8cc3||_0x1dbd34([_0x22cf9e]),_0x1a7224['remove'](_0x22cf9e,'fxshow');
for(_0x2a6525 in _0xbf89fe)_0x356c40['style'](_0x22cf9e,_0x2a6525,_0xbf89fe[_0x2a6525]);

})),_0x427d5e=_0x111475(_0x1f8cc3?_0x496bf2[_0x2a6525]:0x0,_0x2a6525,_0x1fce0e),_0x2a6525 in _0x496bf2||(_0x496bf2[_0x2a6525]=_0x427d5e['start'],_0x1f8cc3&&(_0x427d5e['end']=_0x427d5e['start'],_0x427d5e['start']=0x0));

}
}],'prefilter':function(_0x2bb876,_0x5e3793){
_0x5e3793?_0x24e00['prefilters']['unshift'](_0x2bb876):_0x24e00['prefilters']['push'](_0x2bb876);

}
}),_0x356c40['speed']=function(_0x4e68d9,_0x4392e8,_0x9ddf80){
var _0x4a9c64=_0x4e68d9&&'object'==typeof _0x4e68d9?_0x356c40['extend']({

},_0x4e68d9):{
'complete':_0x9ddf80||!_0x9ddf80&&_0x4392e8||_0x356c40['isFunction'](_0x4e68d9)&&_0x4e68d9,'duration':_0x4e68d9,'easing':_0x9ddf80&&_0x4392e8||_0x4392e8&&!_0x356c40['isFunction'](_0x4392e8)&&_0x4392e8
};
return _0x356c40['fx']['off']?_0x4a9c64['duration']=0x0:'number'!=typeof _0x4a9c64['duration']&&(_0x4a9c64['duration']in _0x356c40['fx']['speeds']?_0x4a9c64['duration']=_0x356c40['fx']['speeds'][_0x4a9c64['duration']]:_0x4a9c64['duration']=_0x356c40['fx']['speeds']['_default']),null!=_0x4a9c64['queue']&&!0x0!==_0x4a9c64['queue']||(_0x4a9c64['queue']='fx'),_0x4a9c64['old']=_0x4a9c64['complete'],_0x4a9c64['complete']=function(){
_0x356c40['isFunction'](_0x4a9c64['old'])&&_0x4a9c64['old']['call'](this),_0x4a9c64['queue']&&_0x356c40['dequeue'](this,_0x4a9c64['queue']);

},_0x4a9c64;

},_0x356c40['fn']['extend']({
'fadeTo':function(_0xf5a9ce,_0x504366,_0x13c49e,_0x231538){
return this['filter'](_0x421fd9)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x504366
},_0xf5a9ce,_0x13c49e,_0x231538);

},'animate':function(_0x137f96,_0x38d6e6,_0x3c48cd,_0x169c9b){
var _0x26a4dc=_0x356c40['isEmptyObject'](_0x137f96),_0x3be980=_0x356c40['speed'](_0x38d6e6,_0x3c48cd,_0x169c9b);
return _0x38d6e6=function(){
var _0xa66915=_0x24e00(this,_0x356c40['extend']({

},_0x137f96),_0x3be980);
(_0x26a4dc||_0x1a7224['get'](this,'finish'))&&_0xa66915['stop'](!0x0);

},(_0x38d6e6['finish']=_0x38d6e6,_0x26a4dc||!0x1===_0x3be980['queue']?this['each'](_0x38d6e6):this['queue'](_0x3be980['queue'],_0x38d6e6));

},'stop':function(_0x8dbaea,_0x387189,_0x29a665){
var _0x4f9758=function(_0x38554c){
var _0x32236b=_0x38554c['stop'];
delete _0x38554c['stop'],_0x32236b(_0x29a665);

};
return'string'!=typeof _0x8dbaea&&(_0x29a665=_0x387189,_0x387189=_0x8dbaea,_0x8dbaea=void 0x0),_0x387189&&!0x1!==_0x8dbaea&&this['queue'](_0x8dbaea||'fx',[]),this['each'](function(){
var _0x311b52=!0x0,_0x227f4d=null!=_0x8dbaea&&_0x8dbaea+'queueHooks',_0x2b0514=_0x356c40['timers'],_0x27d333=_0x1a7224['get'](this);
if(_0x227f4d)_0x27d333[_0x227f4d]&&_0x27d333[_0x227f4d]['stop']&&_0x4f9758(_0x27d333[_0x227f4d]);
else{
for(_0x227f4d in _0x27d333)_0x27d333[_0x227f4d]&&_0x27d333[_0x227f4d]['stop']&&_0x319209['test'](_0x227f4d)&&_0x4f9758(_0x27d333[_0x227f4d]);

}for(_0x227f4d=_0x2b0514['length'];
_0x227f4d--;
)_0x2b0514[_0x227f4d]['elem']!==this||null!=_0x8dbaea&&_0x2b0514[_0x227f4d]['queue']!==_0x8dbaea||(_0x2b0514[_0x227f4d]['anim']['stop'](_0x29a665),_0x311b52=!0x1,_0x2b0514['splice'](_0x227f4d,0x1));
!_0x311b52&&_0x29a665||_0x356c40['dequeue'](this,_0x8dbaea);

});

},'finish':function(_0x1981f2){
return!0x1!==_0x1981f2&&(_0x1981f2=_0x1981f2||'fx'),this['each'](function(){
var _0x221c7a,_0x258bfe=_0x1a7224['get'](this),_0x96666a=_0x258bfe[_0x1981f2+'queue'];
_0x221c7a=_0x258bfe[_0x1981f2+'queueHooks'];
var _0x195801=_0x356c40['timers'],_0x530796=_0x96666a?_0x96666a['length']:0x0;
_0x258bfe['finish']=!0x0,_0x356c40['queue'](this,_0x1981f2,[]),_0x221c7a&&_0x221c7a['stop']&&_0x221c7a['stop']['call'](this,!0x0);
for(_0x221c7a=_0x195801['length'];
_0x221c7a--;
)_0x195801[_0x221c7a]['elem']===this&&_0x195801[_0x221c7a]['queue']===_0x1981f2&&(_0x195801[_0x221c7a]['anim']['stop'](!0x0),_0x195801['splice'](_0x221c7a,0x1));
for(_0x221c7a=0x0;
_0x221c7a<_0x530796;
_0x221c7a++)_0x96666a[_0x221c7a]&&_0x96666a[_0x221c7a]['finish']&&_0x96666a[_0x221c7a]['finish']['call'](this);
delete _0x258bfe['finish'];

});

}
}),_0x356c40['each'](['toggle','show','hide'],function(_0x133e58,_0xa9046e){
var _0x5549c5=_0x356c40['fn'][_0xa9046e];
_0x356c40['fn'][_0xa9046e]=function(_0x176d11,_0x502a1e,_0x453c6f){
return null==_0x176d11||'boolean'==typeof _0x176d11?_0x5549c5['apply'](this,arguments):this['animate'](_0x241b2f(_0xa9046e,!0x0),_0x176d11,_0x502a1e,_0x453c6f);

};

}),_0x356c40['each']({
'slideDown':_0x241b2f('show'),'slideUp':_0x241b2f('hide'),'slideToggle':_0x241b2f('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x3398e6,_0x1596f1){
_0x356c40['fn'][_0x3398e6]=function(_0x23550d,_0x1e17a1,_0x5bc998){
return this['animate'](_0x1596f1,_0x23550d,_0x1e17a1,_0x5bc998);

};

}),_0x356c40['timers']=[],_0x356c40['fx']['tick']=function(){
var _0x2ab3b1,_0x1ecfdb=0x0,_0x5271bb=_0x356c40['timers'];
for(_0x1dc378=_0x356c40['now']();
_0x1ecfdb<_0x5271bb['length'];
_0x1ecfdb++)_0x2ab3b1=_0x5271bb[_0x1ecfdb],_0x2ab3b1()||_0x5271bb[_0x1ecfdb]!==_0x2ab3b1||_0x5271bb['splice'](_0x1ecfdb--,0x1);
_0x5271bb['length']||_0x356c40['fx']['stop'](),_0x1dc378=void 0x0;

},_0x356c40['fx']['timer']=function(_0x2624df){
_0x356c40['timers']['push'](_0x2624df),_0x356c40['fx']['start']();

},_0x356c40['fx']['interval']=0xd,_0x356c40['fx']['start']=function(){
_0x509fef||(_0x509fef=!0x0,_0x3acfe3());

},_0x356c40['fx']['stop']=function(){
_0x509fef=null;

},_0x356c40['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x356c40['fn']['delay']=function(_0x6fe7d2,_0x379fc8){
return _0x6fe7d2=_0x356c40['fx']?_0x356c40['fx']['speeds'][_0x6fe7d2]||_0x6fe7d2:_0x6fe7d2,_0x379fc8=_0x379fc8||'fx',this['queue'](_0x379fc8,function(_0x4c5ad6,_0xea8b88){
var _0x54918f=_0x42dee1['setTimeout'](_0x4c5ad6,_0x6fe7d2);
_0xea8b88['stop']=function(){
_0x42dee1['clearTimeout'](_0x54918f);

};

});

};
var _0x43477e=_0x1f4686['createElement']('input'),_0x4ec9a0=_0x1f4686['createElement']('select')['appendChild'](_0x1f4686['createElement']('option'));
_0x43477e['type']='checkbox',_0x283466['checkOn']=''!==_0x43477e['value'],_0x283466['optSelected']=_0x4ec9a0['selected'],_0x43477e=_0x1f4686['createElement']('input'),_0x43477e['value']='t',_0x43477e['type']='radio',_0x283466['radioValue']='t'===_0x43477e['value'];
var _0x1b7807,_0x11b0bc=_0x356c40['expr']['attrHandle'];
_0x356c40['fn']['extend']({
'attr':function(_0x36241c,_0x5dfc99){
return _0x493660(this,_0x356c40['attr'],_0x36241c,_0x5dfc99,0x1<arguments['length']);

},'removeAttr':function(_0xeda468){
return this['each'](function(){
_0x356c40['removeAttr'](this,_0xeda468);

});

}
}),_0x356c40['extend']({
'attr':function(_0x2f3538,_0x407291,_0x1725d6){
var _0x57821a,_0x32e541,_0x2bb287=_0x2f3538['nodeType'];
if(0x3!==_0x2bb287&&0x8!==_0x2bb287&&0x2!==_0x2bb287)return'undefined'==typeof _0x2f3538['getAttribute']?_0x356c40['prop'](_0x2f3538,_0x407291,_0x1725d6):(0x1===_0x2bb287&&_0x356c40['isXMLDoc'](_0x2f3538)||(_0x32e541=_0x356c40['attrHooks'][_0x407291['toLowerCase']()]||(_0x356c40['expr']['match']['bool']['test'](_0x407291)?_0x1b7807:void 0x0)),void 0x0!==_0x1725d6?null===_0x1725d6?void _0x356c40['removeAttr'](_0x2f3538,_0x407291):_0x32e541&&'set'in _0x32e541&&void 0x0!==(_0x57821a=_0x32e541['set'](_0x2f3538,_0x1725d6,_0x407291))?_0x57821a:(_0x2f3538['setAttribute'](_0x407291,_0x1725d6+''),_0x1725d6):_0x32e541&&'get'in _0x32e541&&null!==(_0x57821a=_0x32e541['get'](_0x2f3538,_0x407291))?_0x57821a:(_0x57821a=_0x356c40['find']['attr'](_0x2f3538,_0x407291),null==_0x57821a?void 0x0:_0x57821a));

},'attrHooks':{
'type':{
'set':function(_0xae4f44,_0x5c451e){
if(!_0x283466['radioValue']&&'radio'===_0x5c451e&&_0xef9938(_0xae4f44,'input')){
var _0x2ad449=_0xae4f44['value'];
return _0xae4f44['setAttribute']('type',_0x5c451e),_0x2ad449&&(_0xae4f44['value']=_0x2ad449),_0x5c451e;

}
}
}
},'removeAttr':function(_0x495d08,_0x4cefed){
var _0x1f5f0b,_0x310dd8=0x0,_0x4116e9=_0x4cefed&&_0x4cefed['match'](_0x458e7e);
if(_0x4116e9&&0x1===_0x495d08['nodeType']){
for(;
_0x1f5f0b=_0x4116e9[_0x310dd8++];
)_0x495d08['removeAttribute'](_0x1f5f0b);

}
}
}),_0x1b7807={
'set':function(_0xdbbbfb,_0x1b9455,_0x1df0eb){
return!0x1===_0x1b9455?_0x356c40['removeAttr'](_0xdbbbfb,_0x1df0eb):_0xdbbbfb['setAttribute'](_0x1df0eb,_0x1df0eb),_0x1df0eb;

}
},_0x356c40['each'](_0x356c40['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x4fa98e,_0x4cb162){
var _0x55eab1=_0x11b0bc[_0x4cb162]||_0x356c40['find']['attr'];
_0x11b0bc[_0x4cb162]=function(_0x18f56a,_0x3edc66,_0x2c33d8){
var _0x152759,_0x2d379a,_0x397c39=_0x3edc66['toLowerCase']();
return _0x2c33d8||(_0x2d379a=_0x11b0bc[_0x397c39],_0x11b0bc[_0x397c39]=_0x152759,_0x152759=null!=_0x55eab1(_0x18f56a,_0x3edc66,_0x2c33d8)?_0x397c39:null,_0x11b0bc[_0x397c39]=_0x2d379a),_0x152759;

};

});
var _0x104e2f=/^(?:input|select|textarea|button)$/i,_0x4e59b0=/^(?:a|area)$/i;
_0x356c40['fn']['extend']({
'prop':function(_0x2cc913,_0xf22cdc){
return _0x493660(this,_0x356c40['prop'],_0x2cc913,_0xf22cdc,0x1<arguments['length']);

},'removeProp':function(_0x108a16){
return this['each'](function(){
delete this[_0x356c40['propFix'][_0x108a16]||_0x108a16];

});

}
}),_0x356c40['extend']({
'prop':function(_0x2b9d6,_0x37b573,_0x4d2190){
var _0x46548,_0x1fa487,_0x23aa16=_0x2b9d6['nodeType'];
if(0x3!==_0x23aa16&&0x8!==_0x23aa16&&0x2!==_0x23aa16)return 0x1===_0x23aa16&&_0x356c40['isXMLDoc'](_0x2b9d6)||(_0x37b573=_0x356c40['propFix'][_0x37b573]||_0x37b573,_0x1fa487=_0x356c40['propHooks'][_0x37b573]),void 0x0!==_0x4d2190?_0x1fa487&&'set'in _0x1fa487&&void 0x0!==(_0x46548=_0x1fa487['set'](_0x2b9d6,_0x4d2190,_0x37b573))?_0x46548:_0x2b9d6[_0x37b573]=_0x4d2190:_0x1fa487&&'get'in _0x1fa487&&null!==(_0x46548=_0x1fa487['get'](_0x2b9d6,_0x37b573))?_0x46548:_0x2b9d6[_0x37b573];

},'propHooks':{
'tabIndex':{
'get':function(_0x5b63bf){
var _0x5e6d57=_0x356c40['find']['attr'](_0x5b63bf,'tabindex');
return _0x5e6d57?parseInt(_0x5e6d57,0xa):_0x104e2f['test'](_0x5b63bf['nodeName'])||_0x4e59b0['test'](_0x5b63bf['nodeName'])&&_0x5b63bf['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x283466['optSelected']||(_0x356c40['propHooks']['selected']={
'get':function(_0x1ad14a){
return _0x1ad14a=_0x1ad14a['parentNode'],(_0x1ad14a&&_0x1ad14a['parentNode']&&_0x1ad14a['parentNode']['selectedIndex'],null);

},'set':function(_0x593711){
_0x593711=_0x593711['parentNode'],_0x593711&&(_0x593711['selectedIndex'],_0x593711['parentNode']&&_0x593711['parentNode']['selectedIndex']);

}
}),_0x356c40['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x356c40['propFix'][this['toLowerCase']()]=this;

}),_0x356c40['fn']['extend']({
'addClass':function(_0x5df758){
var _0x45efbb,_0x2bff8f,_0x1d6b2f,_0x5517fc,_0x475be5,_0x174943,_0x2548cf=0x0;
if(_0x356c40['isFunction'](_0x5df758))return this['each'](function(_0x46966){
_0x356c40(this)['addClass'](_0x5df758['call'](this,_0x46966,_0x2f56ea(this)));

});
if('string'==typeof _0x5df758&&_0x5df758){
for(_0x45efbb=_0x5df758['match'](_0x458e7e)||[];
_0x2bff8f=this[_0x2548cf++];
)if(_0x5517fc=_0x2f56ea(_0x2bff8f),_0x1d6b2f=0x1===_0x2bff8f['nodeType']&&'\x20'+_0x550faa(_0x5517fc)+'\x20'){
for(_0x174943=0x0;
_0x475be5=_0x45efbb[_0x174943++];
)0x0>_0x1d6b2f['indexOf']('\x20'+_0x475be5+'\x20')&&(_0x1d6b2f+=_0x475be5+'\x20');
_0x1d6b2f=_0x550faa(_0x1d6b2f),_0x5517fc!==_0x1d6b2f&&_0x2bff8f['setAttribute']('class',_0x1d6b2f);

}
}return this;

},'removeClass':function(_0x537daa){
var _0x33a2b6,_0x7a381f,_0x4aad9f,_0x48243b,_0x550263,_0x83bc5e,_0x47db45=0x0;
if(_0x356c40['isFunction'](_0x537daa))return this['each'](function(_0x27a0ce){
_0x356c40(this)['removeClass'](_0x537daa['call'](this,_0x27a0ce,_0x2f56ea(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x537daa&&_0x537daa){
for(_0x33a2b6=_0x537daa['match'](_0x458e7e)||[];
_0x7a381f=this[_0x47db45++];
)if(_0x48243b=_0x2f56ea(_0x7a381f),_0x4aad9f=0x1===_0x7a381f['nodeType']&&'\x20'+_0x550faa(_0x48243b)+'\x20'){
for(_0x83bc5e=0x0;
_0x550263=_0x33a2b6[_0x83bc5e++];
)for(;
-0x1<_0x4aad9f['indexOf']('\x20'+_0x550263+'\x20');
)_0x4aad9f=_0x4aad9f['replace']('\x20'+_0x550263+'\x20','\x20');
_0x4aad9f=_0x550faa(_0x4aad9f),_0x48243b!==_0x4aad9f&&_0x7a381f['setAttribute']('class',_0x4aad9f);

}
}return this;

},'toggleClass':function(_0x54fb61,_0x48f4bc){
var _0x4cfaf0=typeof _0x54fb61;
return'boolean'==typeof _0x48f4bc&&'string'===_0x4cfaf0?_0x48f4bc?this['addClass'](_0x54fb61):this['removeClass'](_0x54fb61):_0x356c40['isFunction'](_0x54fb61)?this['each'](function(_0x551c0d){
_0x356c40(this)['toggleClass'](_0x54fb61['call'](this,_0x551c0d,_0x2f56ea(this),_0x48f4bc),_0x48f4bc);

}):this['each'](function(){
var _0x2cf4e2,_0x4524ab,_0x36bf0d,_0x5c6fa3;
if('string'===_0x4cfaf0){
_0x4524ab=0x0,_0x36bf0d=_0x356c40(this);
for(_0x5c6fa3=_0x54fb61['match'](_0x458e7e)||[];
_0x2cf4e2=_0x5c6fa3[_0x4524ab++];
)_0x36bf0d['hasClass'](_0x2cf4e2)?_0x36bf0d['removeClass'](_0x2cf4e2):_0x36bf0d['addClass'](_0x2cf4e2);

}else void 0x0!==_0x54fb61&&'boolean'!==_0x4cfaf0||(_0x2cf4e2=_0x2f56ea(this),_0x2cf4e2&&_0x1a7224['set'](this,'__className__',_0x2cf4e2),this['setAttribute']&&this['setAttribute']('class',_0x2cf4e2||!0x1===_0x54fb61?'':_0x1a7224['get'](this,'__className__')||''));

});

},'hasClass':function(_0x406f93){
var _0x297f04,_0x4987a3=0x0;
for(_0x406f93='\x20'+_0x406f93+'\x20';
_0x297f04=this[_0x4987a3++];
)if(0x1===_0x297f04['nodeType']&&-0x1<('\x20'+_0x550faa(_0x2f56ea(_0x297f04))+'\x20')['indexOf'](_0x406f93))return!0x0;
return!0x1;

}
});
var _0x187a07=/\r/g;
_0x356c40['fn']['extend']({
'val':function(_0x3af5f1){
var _0x16e2f0,_0x4b9aea,_0x4cac9a,_0x29332d=this[0x0];
if(arguments['length'])return _0x4cac9a=_0x356c40['isFunction'](_0x3af5f1),this['each'](function(_0x14769b){
var _0x5a9980;
0x1===this['nodeType']&&(_0x5a9980=_0x4cac9a?_0x3af5f1['call'](this,_0x14769b,_0x356c40(this)['val']()):_0x3af5f1,null==_0x5a9980?_0x5a9980='':'number'==typeof _0x5a9980?_0x5a9980+='':Array['isArray'](_0x5a9980)&&(_0x5a9980=_0x356c40['map'](_0x5a9980,function(_0x1d4b51){
return null==_0x1d4b51?'':_0x1d4b51+'';

})),_0x16e2f0=_0x356c40['valHooks'][this['type']]||_0x356c40['valHooks'][this['nodeName']['toLowerCase']()],_0x16e2f0&&'set'in _0x16e2f0&&void 0x0!==_0x16e2f0['set'](this,_0x5a9980,'value')||(this['value']=_0x5a9980));

});
if(_0x29332d)return _0x16e2f0=_0x356c40['valHooks'][_0x29332d['type']]||_0x356c40['valHooks'][_0x29332d['nodeName']['toLowerCase']()],_0x16e2f0&&'get'in _0x16e2f0&&void 0x0!==(_0x4b9aea=_0x16e2f0['get'](_0x29332d,'value'))?_0x4b9aea:(_0x4b9aea=_0x29332d['value'],'string'==typeof _0x4b9aea?_0x4b9aea['replace'](_0x187a07,''):null==_0x4b9aea?'':_0x4b9aea);

}
}),_0x356c40['extend']({
'valHooks':{
'option':{
'get':function(_0x205305){
var _0x34e31f=_0x356c40['find']['attr'](_0x205305,'value');
return null!=_0x34e31f?_0x34e31f:_0x550faa(_0x356c40['text'](_0x205305));

}
},'select':{
'get':function(_0x4467ba){
var _0x5ef415,_0x3ff27b,_0x3cb15a=_0x4467ba['options'],_0x2633e8=_0x4467ba['selectedIndex'],_0x40c7c5='select-one'===_0x4467ba['type'],_0x25eaa6=_0x40c7c5?null:[],_0x445ac3=_0x40c7c5?_0x2633e8+0x1:_0x3cb15a['length'];
for(_0x3ff27b=0x0>_0x2633e8?_0x445ac3:_0x40c7c5?_0x2633e8:0x0;
_0x3ff27b<_0x445ac3;
_0x3ff27b++)if(_0x5ef415=_0x3cb15a[_0x3ff27b],(_0x5ef415['selected']||_0x3ff27b===_0x2633e8)&&!_0x5ef415['disabled']&&(!_0x5ef415['parentNode']['disabled']||!_0xef9938(_0x5ef415['parentNode'],'optgroup'))){
if(_0x4467ba=_0x356c40(_0x5ef415)['val'](),_0x40c7c5)return _0x4467ba;
_0x25eaa6['push'](_0x4467ba);

}return _0x25eaa6;

},'set':function(_0x235a68,_0x52871a){
for(var _0x346cf9,_0x599b99,_0x64f023=_0x235a68['options'],_0x59177a=_0x356c40['makeArray'](_0x52871a),_0x54c3db=_0x64f023['length'];
_0x54c3db--;
)_0x599b99=_0x64f023[_0x54c3db],(_0x599b99['selected']=-0x1<_0x356c40['inArray'](_0x356c40['valHooks']['option']['get'](_0x599b99),_0x59177a))&&(_0x346cf9=!0x0);
return _0x346cf9||(_0x235a68['selectedIndex']=-0x1),_0x59177a;

}
}
}
}),_0x356c40['each'](['radio','checkbox'],function(){
_0x356c40['valHooks'][this]={
'set':function(_0x225ffd,_0x292609){
if(Array['isArray'](_0x292609))return _0x225ffd['checked']=-0x1<_0x356c40['inArray'](_0x356c40(_0x225ffd)['val'](),_0x292609);

}
},_0x283466['checkOn']||(_0x356c40['valHooks'][this]['get']=function(_0xde1f36){
return null===_0xde1f36['getAttribute']('value')?'on':_0xde1f36['value'];

});

});
var _0x46c94a=/^(?:focusinfocus|focusoutblur)$/;
_0x356c40['extend'](_0x356c40['event'],{
'trigger':function(_0x32cbf7,_0x52f44f,_0x126f03,_0x2f65ef){
var _0x1b1d06,_0x5760ca,_0x90f540,_0x34b63b,_0x14a0cc,_0x201be4,_0x25ce17,_0x53dd92=[_0x126f03||_0x1f4686],_0x24be20=_0x4e8fbe['call'](_0x32cbf7,'type')?_0x32cbf7['type']:_0x32cbf7;
_0x1b1d06=_0x4e8fbe['call'](_0x32cbf7,'namespace')?_0x32cbf7['namespace']['split']('.'):[];
if(_0x5760ca=_0x90f540=_0x126f03=_0x126f03||_0x1f4686,0x3!==_0x126f03['nodeType']&&0x8!==_0x126f03['nodeType']&&!_0x46c94a['test'](_0x24be20+_0x356c40['event']['triggered'])&&(-0x1<_0x24be20['indexOf']('.')&&(_0x1b1d06=_0x24be20['split']('.'),_0x24be20=_0x1b1d06['shift'](),_0x1b1d06['sort']()),_0x14a0cc=0x0>_0x24be20['indexOf'](':')&&'on'+_0x24be20,_0x32cbf7=_0x32cbf7[_0x356c40['expando']]?_0x32cbf7:new _0x356c40['Event'](_0x24be20,'object'==typeof _0x32cbf7&&_0x32cbf7),_0x32cbf7['isTrigger']=_0x2f65ef?0x2:0x3,_0x32cbf7['namespace']=_0x1b1d06['join']('.'),_0x32cbf7['rnamespace']=_0x32cbf7['namespace']?RegExp('(^|\x5c.)'+_0x1b1d06['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x32cbf7['result']=void 0x0,_0x32cbf7['target']||(_0x32cbf7['target']=_0x126f03),_0x52f44f=null==_0x52f44f?[_0x32cbf7]:_0x356c40['makeArray'](_0x52f44f,[_0x32cbf7]),_0x25ce17=_0x356c40['event']['special'][_0x24be20]||{

},_0x2f65ef||!_0x25ce17['trigger']||!0x1!==_0x25ce17['trigger']['apply'](_0x126f03,_0x52f44f))){
if(!_0x2f65ef&&!_0x25ce17['noBubble']&&!_0x356c40['isWindow'](_0x126f03)){
_0x34b63b=_0x25ce17['delegateType']||_0x24be20;
for(_0x46c94a['test'](_0x34b63b+_0x24be20)||(_0x5760ca=_0x5760ca['parentNode']);
_0x5760ca;
_0x5760ca=_0x5760ca['parentNode'])_0x53dd92['push'](_0x5760ca),_0x90f540=_0x5760ca;
_0x90f540===(_0x126f03['ownerDocument']||_0x1f4686)&&_0x53dd92['push'](_0x90f540['defaultView']||_0x90f540['parentWindow']||_0x42dee1);

}for(_0x1b1d06=0x0;
(_0x5760ca=_0x53dd92[_0x1b1d06++])&&!_0x32cbf7['isPropagationStopped']();
)_0x32cbf7['type']=0x1<_0x1b1d06?_0x34b63b:_0x25ce17['bindType']||_0x24be20,(_0x201be4=(_0x1a7224['get'](_0x5760ca,'events')||{

})[_0x32cbf7['type']]&&_0x1a7224['get'](_0x5760ca,'handle'))&&_0x201be4['apply'](_0x5760ca,_0x52f44f),(_0x201be4=_0x14a0cc&&_0x5760ca[_0x14a0cc])&&_0x201be4['apply']&&_0x47e7c9(_0x5760ca)&&(_0x32cbf7['result']=_0x201be4['apply'](_0x5760ca,_0x52f44f),!0x1===_0x32cbf7['result']&&_0x32cbf7['preventDefault']());
return _0x32cbf7['type']=_0x24be20,_0x2f65ef||_0x32cbf7['isDefaultPrevented']()||_0x25ce17['_default']&&!0x1!==_0x25ce17['_default']['apply'](_0x53dd92['pop'](),_0x52f44f)||!_0x47e7c9(_0x126f03)||_0x14a0cc&&_0x356c40['isFunction'](_0x126f03[_0x24be20])&&!_0x356c40['isWindow'](_0x126f03)&&(_0x90f540=_0x126f03[_0x14a0cc],_0x90f540&&(_0x126f03[_0x14a0cc]=null),_0x356c40['event']['triggered']=_0x24be20,_0x126f03[_0x24be20](),_0x356c40['event']['triggered']=void 0x0,_0x90f540&&(_0x126f03[_0x14a0cc]=_0x90f540)),_0x32cbf7['result'];

}
},'simulate':function(_0x23de4b,_0x467e11,_0x1b3a1a){
_0x23de4b=_0x356c40['extend'](new _0x356c40['Event'](),_0x1b3a1a,{
'type':_0x23de4b,'isSimulated':!0x0
}),_0x356c40['event']['trigger'](_0x23de4b,null,_0x467e11);

}
}),_0x356c40['fn']['extend']({
'trigger':function(_0xdc76cd,_0xcaff8c){
return this['each'](function(){
_0x356c40['event']['trigger'](_0xdc76cd,_0xcaff8c,this);

});

},'triggerHandler':function(_0x3c214c,_0x21d0db){
var _0x28100a=this[0x0];
if(_0x28100a)return _0x356c40['event']['trigger'](_0x3c214c,_0x21d0db,_0x28100a,!0x0);

}
}),_0x356c40['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x55423c,_0x329568){
_0x356c40['fn'][_0x329568]=function(_0x2c18e0,_0x2b971a){
return 0x0<arguments['length']?this['on'](_0x329568,null,_0x2c18e0,_0x2b971a):this['trigger'](_0x329568);

};

}),_0x356c40['fn']['extend']({
'hover':function(_0x44c3bc,_0x5284e3){
return this['mouseenter'](_0x44c3bc)['mouseleave'](_0x5284e3||_0x44c3bc);

}
}),_0x283466['focusin']='onfocusin'in _0x42dee1,_0x283466['focusin']||_0x356c40['each']({
'focus':'focusin','blur':'focusout'
},function(_0x1b57e0,_0x269c18){
var _0x1c5248=function(_0x34cc87){
_0x356c40['event']['simulate'](_0x269c18,_0x34cc87['target'],_0x356c40['event']['fix'](_0x34cc87));

};
_0x356c40['event']['special'][_0x269c18]={
'setup':function(){
var _0x1c7834=this['ownerDocument']||this,_0x3e727e=_0x1a7224['access'](_0x1c7834,_0x269c18);
_0x3e727e||_0x1c7834['addEventListener'](_0x1b57e0,_0x1c5248,!0x0),_0x1a7224['access'](_0x1c7834,_0x269c18,(_0x3e727e||0x0)+0x1);

},'teardown':function(){
var _0x2f8832=this['ownerDocument']||this,_0x3fc1b1=_0x1a7224['access'](_0x2f8832,_0x269c18)-0x1;
_0x3fc1b1?_0x1a7224['access'](_0x2f8832,_0x269c18,_0x3fc1b1):(_0x2f8832['removeEventListener'](_0x1b57e0,_0x1c5248,!0x0),_0x1a7224['remove'](_0x2f8832,_0x269c18));

}
};

});
var _0x378694=_0x42dee1['location'],_0x3670d2=_0x356c40['now'](),_0x4acda2=/\?/;
_0x356c40['parseXML']=function(_0x5e84b4){
var _0x28fff3;
if(!_0x5e84b4||'string'!=typeof _0x5e84b4)return null;
try{
_0x28fff3=new _0x42dee1['DOMParser']()['parseFromString'](_0x5e84b4,'text/xml');

}catch(_0x347cd8){
_0x28fff3=void 0x0;

}return _0x28fff3&&!_0x28fff3['getElementsByTagName']('parsererror')['length']||_0x356c40['error']('Invalid\x20XML:\x20'+_0x5e84b4),_0x28fff3;

};
var _0x282d8f=/\[\]$/,_0x29b830=/\r?\n/g,_0x519176=/^(?:submit|button|image|reset|file)$/i,_0x5d9ee4=/^(?:input|select|textarea|keygen)/i;
_0x356c40['param']=function(_0x21b176,_0x10bd30){
var _0x360e3a,_0x669bb6=[],_0x3ec624=function(_0x63fe4f,_0x636213){
var _0x371169=_0x356c40['isFunction'](_0x636213)?_0x636213():_0x636213;
_0x669bb6[_0x669bb6['length']]=encodeURIComponent(_0x63fe4f)+'='+encodeURIComponent(null==_0x371169?'':_0x371169);

};
if(Array['isArray'](_0x21b176)||_0x21b176['jquery']&&!_0x356c40['isPlainObject'](_0x21b176))_0x356c40['each'](_0x21b176,function(){
_0x3ec624(this['name'],this['value']);

});
else{
for(_0x360e3a in _0x21b176)_0x1b0460(_0x360e3a,_0x21b176[_0x360e3a],_0x10bd30,_0x3ec624);

}return _0x669bb6['join']('&');

},_0x356c40['fn']['extend']({
'serialize':function(){
return _0x356c40['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x3097f4=_0x356c40['prop'](this,'elements');
return _0x3097f4?_0x356c40['makeArray'](_0x3097f4):this;

})['filter'](function(){
var _0x6e9863=this['type'];
return this['name']&&!_0x356c40(this)['is'](':disabled')&&_0x5d9ee4['test'](this['nodeName'])&&!_0x519176['test'](_0x6e9863)&&(this['checked']||!_0x956f2['test'](_0x6e9863));

})['map'](function(_0x4492b2,_0x239de6){
var _0x25e4b3=_0x356c40(this)['val']();
return null==_0x25e4b3?null:Array['isArray'](_0x25e4b3)?_0x356c40['map'](_0x25e4b3,function(_0x51468f){
return{
'name':_0x239de6['name'],'value':_0x51468f['replace'](_0x29b830,'\x0d\x0a')
};

}):{
'name':_0x239de6['name'],'value':_0x25e4b3['replace'](_0x29b830,'\x0d\x0a')
};

})['get']();

}
});
var _0x4960c2=/%20/g,_0x2ad0ab=/#.*$/,_0x28c0c6=/([?&])_=[^&]*/,_0x2f1deb=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x4d5470=/^(?:GET|HEAD)$/,_0x23059e=/^\/\//,_0xcb2d47={

},_0x13dbbf={

},_0xe08862='*/'['concat']('*'),_0x500b35=_0x1f4686['createElement']('a');
_0x500b35['href']=_0x378694['href'],_0x356c40['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x378694['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x378694['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0xe08862,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x356c40['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x5ea594,_0x2456e8){
return _0x2456e8?_0x3aa9a0(_0x3aa9a0(_0x5ea594,_0x356c40['ajaxSettings']),_0x2456e8):_0x3aa9a0(_0x356c40['ajaxSettings'],_0x5ea594);

},'ajaxPrefilter':_0x4538d2(_0xcb2d47),'ajaxTransport':_0x4538d2(_0x13dbbf),'ajax':function(_0xe627f2,_0x33fb37){
function _0x19237a(_0x30ac50,_0x5128d3,_0x370b26,_0x3197df){
var _0x132648,_0x581351,_0x1a1381,_0x372f1a,_0x18fd1b=_0x5128d3;
if(!_0x27d845){
_0x27d845=!0x0,_0x3b3277&&_0x42dee1['clearTimeout'](_0x3b3277),_0x404c82=void 0x0,_0x1e1a13=_0x3197df||'',_0x350fd9['readyState']=0x0<_0x30ac50?0x4:0x0,_0x3197df=0xc8<=_0x30ac50&&0x12c>_0x30ac50||0x130===_0x30ac50;
if(_0x370b26){
_0x1a1381=_0xde0474;
for(var _0x49e218=_0x350fd9,_0x3a2f11,_0x55459c,_0x1b9996,_0x776b4b,_0x44dcea=_0x1a1381['contents'],_0x1ab459=_0x1a1381['dataTypes'];
'*'===_0x1ab459[0x0];
)_0x1ab459['shift'](),void 0x0===_0x3a2f11&&(_0x3a2f11=_0x1a1381['mimeType']||_0x49e218['getResponseHeader']('Content-Type'));
if(_0x3a2f11){
for(_0x55459c in _0x44dcea)if(_0x44dcea[_0x55459c]&&_0x44dcea[_0x55459c]['test'](_0x3a2f11)){
_0x1ab459['unshift'](_0x55459c);
break;

}
}if(_0x1ab459[0x0]in _0x370b26)_0x1b9996=_0x1ab459[0x0];
else{
for(_0x55459c in _0x370b26){
if(!_0x1ab459[0x0]||_0x1a1381['converters'][_0x55459c+'\x20'+_0x1ab459[0x0]]){
_0x1b9996=_0x55459c;
break;

}_0x776b4b||(_0x776b4b=_0x55459c);

}_0x1b9996=_0x1b9996||_0x776b4b;

}_0x1a1381=_0x370b26=_0x1b9996?(_0x1b9996!==_0x1ab459[0x0]&&_0x1ab459['unshift'](_0x1b9996),_0x370b26[_0x1b9996]):void 0x0;

}var _0x15819d;
_0x114f4d:{
_0x370b26=_0xde0474,_0x3a2f11=_0x1a1381,_0x55459c=_0x350fd9,_0x1b9996=_0x3197df;
var _0x4a3abf,_0x1de983,_0x21ee2f;
_0x1a1381={

},_0x49e218=_0x370b26['dataTypes']['slice']();
if(_0x49e218[0x1]){
for(_0x4a3abf in _0x370b26['converters'])_0x1a1381[_0x4a3abf['toLowerCase']()]=_0x370b26['converters'][_0x4a3abf];

}for(_0x776b4b=_0x49e218['shift']();
_0x776b4b;
)if(_0x370b26['responseFields'][_0x776b4b]&&(_0x55459c[_0x370b26['responseFields'][_0x776b4b]]=_0x3a2f11),!_0x21ee2f&&_0x1b9996&&_0x370b26['dataFilter']&&(_0x3a2f11=_0x370b26['dataFilter'](_0x3a2f11,_0x370b26['dataType'])),_0x21ee2f=_0x776b4b,_0x776b4b=_0x49e218['shift']()){
if('*'===_0x776b4b)_0x776b4b=_0x21ee2f;
else{
if('*'!==_0x21ee2f&&_0x21ee2f!==_0x776b4b){
if(_0x4a3abf=_0x1a1381[_0x21ee2f+'\x20'+_0x776b4b]||_0x1a1381['*\x20'+_0x776b4b],!_0x4a3abf){
for(_0x15819d in _0x1a1381)if(_0x1de983=_0x15819d['split']('\x20'),_0x1de983[0x1]===_0x776b4b&&(_0x4a3abf=_0x1a1381[_0x21ee2f+'\x20'+_0x1de983[0x0]]||_0x1a1381['*\x20'+_0x1de983[0x0]])){
!0x0===_0x4a3abf?_0x4a3abf=_0x1a1381[_0x15819d]:!0x0!==_0x1a1381[_0x15819d]&&(_0x776b4b=_0x1de983[0x0],_0x49e218['unshift'](_0x1de983[0x1]));
break;

}
}if(!0x0!==_0x4a3abf){
if(_0x4a3abf&&_0x370b26['throws'])_0x3a2f11=_0x4a3abf(_0x3a2f11);
else try{
_0x3a2f11=_0x4a3abf(_0x3a2f11);

}catch(_0x13b5dd){
_0x15819d={
'state':'parsererror','error':_0x4a3abf?_0x13b5dd:'No\x20conversion\x20from\x20'+_0x21ee2f+'\x20to\x20'+_0x776b4b
};
break _0x114f4d;

}
}
}
}
}_0x15819d={
'state':'success','data':_0x3a2f11
};

}_0x1a1381=_0x15819d,_0x3197df?(_0xde0474['ifModified']&&(_0x372f1a=_0x350fd9['getResponseHeader']('Last-Modified'),_0x372f1a&&(_0x356c40['lastModified'][_0x20f8e4]=_0x372f1a),_0x372f1a=_0x350fd9['getResponseHeader']('etag'),_0x372f1a&&(_0x356c40['etag'][_0x20f8e4]=_0x372f1a)),0xcc===_0x30ac50||'HEAD'===_0xde0474['type']?_0x18fd1b='nocontent':0x130===_0x30ac50?_0x18fd1b='notmodified':(_0x18fd1b=_0x1a1381['state'],_0x132648=_0x1a1381['data'],_0x581351=_0x1a1381['error'],_0x3197df=!_0x581351)):(_0x581351=_0x18fd1b,!_0x30ac50&&_0x18fd1b||(_0x18fd1b='error',0x0>_0x30ac50&&(_0x30ac50=0x0))),_0x350fd9['status']=_0x30ac50,_0x350fd9['statusText']=(_0x5128d3||_0x18fd1b)+'',_0x3197df?_0x1d1a84['resolveWith'](_0x412eb2,[_0x132648,_0x18fd1b,_0x350fd9]):_0x1d1a84['rejectWith'](_0x412eb2,[_0x350fd9,_0x18fd1b,_0x581351]),_0x350fd9['statusCode'](_0x180b78),_0x180b78=void 0x0,_0x19304e&&_0x5368a2['trigger'](_0x3197df?'ajaxSuccess':'ajaxError',[_0x350fd9,_0xde0474,_0x3197df?_0x132648:_0x581351]),_0x2e9ccb['fireWith'](_0x412eb2,[_0x350fd9,_0x18fd1b]),_0x19304e&&(_0x5368a2['trigger']('ajaxComplete',[_0x350fd9,_0xde0474]),--_0x356c40['active']||_0x356c40['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0xe627f2&&(_0x33fb37=_0xe627f2,_0xe627f2=void 0x0),_0x33fb37=_0x33fb37||{

};
var _0x404c82,_0x20f8e4,_0x1e1a13,_0x2775d7,_0x3b3277,_0x59b86d,_0x27d845,_0x19304e,_0x369c22,_0x223a20,_0xde0474=_0x356c40['ajaxSetup']({

},_0x33fb37),_0x412eb2=_0xde0474['context']||_0xde0474,_0x5368a2=_0xde0474['context']&&(_0x412eb2['nodeType']||_0x412eb2['jquery'])?_0x356c40(_0x412eb2):_0x356c40['event'],_0x1d1a84=_0x356c40['Deferred'](),_0x2e9ccb=_0x356c40['Callbacks']('once\x20memory'),_0x180b78=_0xde0474['statusCode']||{

},_0x1b4aac={

},_0x4dd7a3={

},_0x1076ca='canceled',_0x350fd9={
'readyState':0x0,'getResponseHeader':function(_0x1f6f67){
var _0x5ba508;
if(_0x27d845){
if(!_0x2775d7){
for(_0x2775d7={

};
_0x5ba508=_0x2f1deb['exec'](_0x1e1a13);
)_0x2775d7[_0x5ba508[0x1]['toLowerCase']()]=_0x5ba508[0x2];

}_0x5ba508=_0x2775d7[_0x1f6f67['toLowerCase']()];

}return null==_0x5ba508?null:_0x5ba508;

},'getAllResponseHeaders':function(){
return _0x27d845?_0x1e1a13:null;

},'setRequestHeader':function(_0x4ecd8b,_0x2e8f3f){
return null==_0x27d845&&(_0x4ecd8b=_0x4dd7a3[_0x4ecd8b['toLowerCase']()]=_0x4dd7a3[_0x4ecd8b['toLowerCase']()]||_0x4ecd8b,_0x1b4aac[_0x4ecd8b]=_0x2e8f3f),this;

},'overrideMimeType':function(_0xd52121){
return null==_0x27d845&&(_0xde0474['mimeType']=_0xd52121),this;

},'statusCode':function(_0x11f76a){
var _0x145ab1;
if(_0x11f76a){
if(_0x27d845)_0x350fd9['always'](_0x11f76a[_0x350fd9['status']]);
else{
for(_0x145ab1 in _0x11f76a)_0x180b78[_0x145ab1]=[_0x180b78[_0x145ab1],_0x11f76a[_0x145ab1]];

}
}return this;

},'abort':function(_0x1b2fac){
return _0x1b2fac=_0x1b2fac||_0x1076ca,(_0x404c82&&_0x404c82['abort'](_0x1b2fac),_0x19237a(0x0,_0x1b2fac),this);

}
};
if(_0x1d1a84['promise'](_0x350fd9),_0xde0474['url']=((_0xe627f2||_0xde0474['url']||_0x378694['href'])+'')['replace'](_0x23059e,_0x378694['protocol']+'//'),_0xde0474['type']=_0x33fb37['method']||_0x33fb37['type']||_0xde0474['method']||_0xde0474['type'],_0xde0474['dataTypes']=(_0xde0474['dataType']||'*')['toLowerCase']()['match'](_0x458e7e)||[''],null==_0xde0474['crossDomain']){
_0x59b86d=_0x1f4686['createElement']('a');
try{
_0x59b86d['href']=_0xde0474['url'],_0x59b86d['href']=_0x59b86d['href'],_0xde0474['crossDomain']=_0x500b35['protocol']+'//'+_0x500b35['host']!=_0x59b86d['protocol']+'//'+_0x59b86d['host'];

}catch(_0x11ea47){
_0xde0474['crossDomain']=!0x0;

}
}if(_0xde0474['data']&&_0xde0474['processData']&&'string'!=typeof _0xde0474['data']&&(_0xde0474['data']=_0x356c40['param'](_0xde0474['data'],_0xde0474['traditional'])),_0x32bfb6(_0xcb2d47,_0xde0474,_0x33fb37,_0x350fd9),_0x27d845)return _0x350fd9;
(_0x19304e=_0x356c40['event']&&_0xde0474['global'])&&0x0===_0x356c40['active']++&&_0x356c40['event']['trigger']('ajaxStart'),_0xde0474['type']=_0xde0474['type']['toUpperCase'](),_0xde0474['hasContent']=!_0x4d5470['test'](_0xde0474['type']),_0x20f8e4=_0xde0474['url']['replace'](_0x2ad0ab,''),_0xde0474['hasContent']?_0xde0474['data']&&_0xde0474['processData']&&0x0===(_0xde0474['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0xde0474['data']=_0xde0474['data']['replace'](_0x4960c2,'+')):(_0x223a20=_0xde0474['url']['slice'](_0x20f8e4['length']),_0xde0474['data']&&(_0x20f8e4+=(_0x4acda2['test'](_0x20f8e4)?'&':'?')+_0xde0474['data'],delete _0xde0474['data']),!0x1===_0xde0474['cache']&&(_0x20f8e4=_0x20f8e4['replace'](_0x28c0c6,'$1'),_0x223a20=(_0x4acda2['test'](_0x20f8e4)?'&':'?')+'_='+_0x3670d2++ +_0x223a20),_0xde0474['url']=_0x20f8e4+_0x223a20),_0xde0474['ifModified']&&(_0x356c40['lastModified'][_0x20f8e4]&&_0x350fd9['setRequestHeader']('If-Modified-Since',_0x356c40['lastModified'][_0x20f8e4]),_0x356c40['etag'][_0x20f8e4]&&_0x350fd9['setRequestHeader']('If-None-Match',_0x356c40['etag'][_0x20f8e4])),(_0xde0474['data']&&_0xde0474['hasContent']&&!0x1!==_0xde0474['contentType']||_0x33fb37['contentType'])&&_0x350fd9['setRequestHeader']('Content-Type',_0xde0474['contentType']),_0x350fd9['setRequestHeader']('Accept',_0xde0474['dataTypes'][0x0]&&_0xde0474['accepts'][_0xde0474['dataTypes'][0x0]]?_0xde0474['accepts'][_0xde0474['dataTypes'][0x0]]+('*'!==_0xde0474['dataTypes'][0x0]?',\x20'+_0xe08862+';
\x20q=0.01':''):_0xde0474['accepts']['*']);
for(_0x369c22 in _0xde0474['headers'])_0x350fd9['setRequestHeader'](_0x369c22,_0xde0474['headers'][_0x369c22]);
if(_0xde0474['beforeSend']&&(!0x1===_0xde0474['beforeSend']['call'](_0x412eb2,_0x350fd9,_0xde0474)||_0x27d845))return _0x350fd9['abort']();
if(_0x1076ca='abort',_0x2e9ccb['add'](_0xde0474['complete']),_0x350fd9['done'](_0xde0474['success']),_0x350fd9['fail'](_0xde0474['error']),_0x404c82=_0x32bfb6(_0x13dbbf,_0xde0474,_0x33fb37,_0x350fd9)){
if(_0x350fd9['readyState']=0x1,_0x19304e&&_0x5368a2['trigger']('ajaxSend',[_0x350fd9,_0xde0474]),_0x27d845)return _0x350fd9;
_0xde0474['async']&&0x0<_0xde0474['timeout']&&(_0x3b3277=_0x42dee1['setTimeout'](function(){
_0x350fd9['abort']('timeout');

},_0xde0474['timeout']));
try{
_0x27d845=!0x1,_0x404c82['send'](_0x1b4aac,_0x19237a);

}catch(_0x277c74){
if(_0x27d845)throw _0x277c74;
_0x19237a(-0x1,_0x277c74);

}
}else _0x19237a(-0x1,'No\x20Transport');
return _0x350fd9;

},'getJSON':function(_0x22f59c,_0x3bfb65,_0x2ac088){
return _0x356c40['get'](_0x22f59c,_0x3bfb65,_0x2ac088,'json');

},'getScript':function(_0x3a16e9,_0x374a1b){
return _0x356c40['get'](_0x3a16e9,void 0x0,_0x374a1b,'script');

}
}),_0x356c40['each'](['get','post'],function(_0x471c19,_0x5d2283){
_0x356c40[_0x5d2283]=function(_0x4787b2,_0x4ec9b6,_0x384192,_0x557901){
return _0x356c40['isFunction'](_0x4ec9b6)&&(_0x557901=_0x557901||_0x384192,_0x384192=_0x4ec9b6,_0x4ec9b6=void 0x0),_0x356c40['ajax'](_0x356c40['extend']({
'url':_0x4787b2,'type':_0x5d2283,'dataType':_0x557901,'data':_0x4ec9b6,'success':_0x384192
},_0x356c40['isPlainObject'](_0x4787b2)&&_0x4787b2));

};

}),_0x356c40['_evalUrl']=function(_0x4d3b7b){
return _0x356c40['ajax']({
'url':_0x4d3b7b,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x356c40['fn']['extend']({
'wrapAll':function(_0xa3122f){
var _0x58deae;
return this[0x0]&&(_0x356c40['isFunction'](_0xa3122f)&&(_0xa3122f=_0xa3122f['call'](this[0x0])),_0x58deae=_0x356c40(_0xa3122f,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x58deae['insertBefore'](this[0x0]),_0x58deae['map'](function(){
for(var _0x1de00a=this;
_0x1de00a['firstElementChild'];
)_0x1de00a=_0x1de00a['firstElementChild'];
return _0x1de00a;

})['append'](this)),this;

},'wrapInner':function(_0x265594){
return _0x356c40['isFunction'](_0x265594)?this['each'](function(_0x23fe21){
_0x356c40(this)['wrapInner'](_0x265594['call'](this,_0x23fe21));

}):this['each'](function(){
var _0x45b23d=_0x356c40(this),_0x1b006d=_0x45b23d['contents']();
_0x1b006d['length']?_0x1b006d['wrapAll'](_0x265594):_0x45b23d['append'](_0x265594);

});

},'wrap':function(_0x38fdb5){
var _0x3b2d37=_0x356c40['isFunction'](_0x38fdb5);
return this['each'](function(_0x1d0108){
_0x356c40(this)['wrapAll'](_0x3b2d37?_0x38fdb5['call'](this,_0x1d0108):_0x38fdb5);

});

},'unwrap':function(_0x30dd33){
return this['parent'](_0x30dd33)['not']('body')['each'](function(){
_0x356c40(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x356c40['expr']['pseudos']['hidden']=function(_0x225ab8){
return!_0x356c40['expr']['pseudos']['visible'](_0x225ab8);

},_0x356c40['expr']['pseudos']['visible']=function(_0x3a84cd){
return!(!_0x3a84cd['offsetWidth']&&!_0x3a84cd['offsetHeight']&&!_0x3a84cd['getClientRects']()['length']);

},_0x356c40['ajaxSettings']['xhr']=function(){
try{
return new _0x42dee1['XMLHttpRequest']();

}catch(_0x1654e4){

}
};
var _0x1fc134={
'0':0xc8,0x4c7:0xcc
},_0x2f19c3=_0x356c40['ajaxSettings']['xhr']();
_0x283466['cors']=!!_0x2f19c3&&'withCredentials'in _0x2f19c3,_0x283466['ajax']=_0x2f19c3=!!_0x2f19c3,_0x356c40['ajaxTransport'](function(_0x4c00b4){
var _0xe972b,_0x24eb37;
if(_0x283466['cors']||_0x2f19c3&&!_0x4c00b4['crossDomain'])return{
'send':function(_0x5cd27a,_0x2ab4ae){
var _0xc4fab2,_0xd2d871=_0x4c00b4['xhr']();
if(_0xd2d871['open'](_0x4c00b4['type'],_0x4c00b4['url'],_0x4c00b4['async'],_0x4c00b4['username'],_0x4c00b4['password']),_0x4c00b4['xhrFields']){
for(_0xc4fab2 in _0x4c00b4['xhrFields'])_0xd2d871[_0xc4fab2]=_0x4c00b4['xhrFields'][_0xc4fab2];

}_0x4c00b4['mimeType']&&_0xd2d871['overrideMimeType']&&_0xd2d871['overrideMimeType'](_0x4c00b4['mimeType']),_0x4c00b4['crossDomain']||_0x5cd27a['X-Requested-With']||(_0x5cd27a['X-Requested-With']='XMLHttpRequest');
for(_0xc4fab2 in _0x5cd27a)_0xd2d871['setRequestHeader'](_0xc4fab2,_0x5cd27a[_0xc4fab2]);
_0xe972b=function(_0x7bb77d){
return function(){
_0xe972b&&(_0xe972b=_0x24eb37=_0xd2d871['onload']=_0xd2d871['onerror']=_0xd2d871['onabort']=_0xd2d871['onreadystatechange']=null,'abort'===_0x7bb77d?_0xd2d871['abort']():'error'===_0x7bb77d?'number'!=typeof _0xd2d871['status']?_0x2ab4ae(0x0,'error'):_0x2ab4ae(_0xd2d871['status'],_0xd2d871['statusText']):_0x2ab4ae(_0x1fc134[_0xd2d871['status']]||_0xd2d871['status'],_0xd2d871['statusText'],'text'!==(_0xd2d871['responseType']||'text')||'string'!=typeof _0xd2d871['responseText']?{
'binary':_0xd2d871['response']
}:{
'text':_0xd2d871['responseText']
},_0xd2d871['getAllResponseHeaders']()));

};

},_0xd2d871['onload']=_0xe972b(),_0x24eb37=_0xd2d871['onerror']=_0xe972b('error'),void 0x0!==_0xd2d871['onabort']?_0xd2d871['onabort']=_0x24eb37:_0xd2d871['onreadystatechange']=function(){
0x4===_0xd2d871['readyState']&&_0x42dee1['setTimeout'](function(){
_0xe972b&&_0x24eb37();

});

},_0xe972b=_0xe972b('abort');
try{
_0xd2d871['send'](_0x4c00b4['hasContent']&&_0x4c00b4['data']||null);

}catch(_0x3a5f93){
if(_0xe972b)throw _0x3a5f93;

}
},'abort':function(){
_0xe972b&&_0xe972b();

}
};

}),_0x356c40['ajaxPrefilter'](function(_0x41dc95){
_0x41dc95['crossDomain']&&(_0x41dc95['contents']['script']=!0x1);

}),_0x356c40['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x4b73fd){
return _0x356c40['globalEval'](_0x4b73fd),_0x4b73fd;

}
}
}),_0x356c40['ajaxPrefilter']('script',function(_0x21a991){
void 0x0===_0x21a991['cache']&&(_0x21a991['cache']=!0x1),_0x21a991['crossDomain']&&(_0x21a991['type']='GET');

}),_0x356c40['ajaxTransport']('script',function(_0x112786){
if(_0x112786['crossDomain']){
var _0x54d595,_0x5d6fe0;
return{
'send':function(_0x5e1e34,_0x5f3f31){
_0x54d595=_0x356c40('<script>')['prop']({
'charset':_0x112786['scriptCharset'],'src':_0x112786['url']
})['on']('load\x20error',_0x5d6fe0=function(_0x1d36cc){
_0x54d595['remove'](),_0x5d6fe0=null,_0x1d36cc&&_0x5f3f31('error'===_0x1d36cc['type']?0x194:0xc8,_0x1d36cc['type']);

}),_0x1f4686['head']['appendChild'](_0x54d595[0x0]);

},'abort':function(){
_0x5d6fe0&&_0x5d6fe0();

}
};

}
});
var _0x363e3d=[],_0x38683a=/(=)\?(?=&|$)|\?\?/;
_0x356c40['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x2232d8=_0x363e3d['pop']()||_0x356c40['expando']+'_'+_0x3670d2++;
return this[_0x2232d8]=!0x0,_0x2232d8;

}
}),_0x356c40['ajaxPrefilter']('json\x20jsonp',function(_0x49a1f2,_0x51ee62,_0x12f54e){
var _0x22514f,_0x473ffd,_0xf346db,_0x1a31ba=!0x1!==_0x49a1f2['jsonp']&&(_0x38683a['test'](_0x49a1f2['url'])?'url':'string'==typeof _0x49a1f2['data']&&0x0===(_0x49a1f2['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x38683a['test'](_0x49a1f2['data'])&&'data');
if(_0x1a31ba||'jsonp'===_0x49a1f2['dataTypes'][0x0])return _0x22514f=_0x49a1f2['jsonpCallback']=_0x356c40['isFunction'](_0x49a1f2['jsonpCallback'])?_0x49a1f2['jsonpCallback']():_0x49a1f2['jsonpCallback'],_0x1a31ba?_0x49a1f2[_0x1a31ba]=_0x49a1f2[_0x1a31ba]['replace'](_0x38683a,'$1'+_0x22514f):!0x1!==_0x49a1f2['jsonp']&&(_0x49a1f2['url']+=(_0x4acda2['test'](_0x49a1f2['url'])?'&':'?')+_0x49a1f2['jsonp']+'='+_0x22514f),_0x49a1f2['converters']['script\x20json']=function(){
return _0xf346db||_0x356c40['error'](_0x22514f+'\x20was\x20not\x20called'),_0xf346db[0x0];

},_0x49a1f2['dataTypes'][0x0]='json',_0x473ffd=_0x42dee1[_0x22514f],_0x42dee1[_0x22514f]=function(){
_0xf346db=arguments;

},_0x12f54e['always'](function(){
void 0x0===_0x473ffd?_0x356c40(_0x42dee1)['removeProp'](_0x22514f):_0x42dee1[_0x22514f]=_0x473ffd,_0x49a1f2[_0x22514f]&&(_0x49a1f2['jsonpCallback']=_0x51ee62['jsonpCallback'],_0x363e3d['push'](_0x22514f)),_0xf346db&&_0x356c40['isFunction'](_0x473ffd)&&_0x473ffd(_0xf346db[0x0]),_0xf346db=_0x473ffd=void 0x0;

}),'script';

});
var _0x239a40=_0x283466,_0x47e22c,_0x502212=_0x1f4686['implementation']['createHTMLDocument']('')['body'];
_0x47e22c=(_0x502212['innerHTML']='<form></form><form></form>',0x2===_0x502212['childNodes']['length']),_0x239a40['createHTMLDocument']=_0x47e22c,_0x356c40['parseHTML']=function(_0x4195e6,_0x558b7e,_0x58b20b){
if('string'!=typeof _0x4195e6)return[];
'boolean'==typeof _0x558b7e&&(_0x58b20b=_0x558b7e,_0x558b7e=!0x1);
var _0x18687f,_0x1a00a5,_0x446a73;
return _0x558b7e||(_0x283466['createHTMLDocument']?(_0x558b7e=_0x1f4686['implementation']['createHTMLDocument'](''),_0x18687f=_0x558b7e['createElement']('base'),_0x18687f['href']=_0x1f4686['location']['href'],_0x558b7e['head']['appendChild'](_0x18687f)):_0x558b7e=_0x1f4686),_0x1a00a5=_0xfaeb38['exec'](_0x4195e6),_0x446a73=!_0x58b20b&&[],_0x1a00a5?[_0x558b7e['createElement'](_0x1a00a5[0x1])]:(_0x1a00a5=_0x23b0fc([_0x4195e6],_0x558b7e,_0x446a73),_0x446a73&&_0x446a73['length']&&_0x356c40(_0x446a73)['remove'](),_0x356c40['merge']([],_0x1a00a5['childNodes']));

},_0x356c40['fn']['load']=function(_0x24f4f4,_0xfb8b72,_0x37bae0){
var _0x2affe2,_0x1887cf,_0xf499c4,_0x4f122e=this,_0x2f5619=_0x24f4f4['indexOf']('\x20');
return-0x1<_0x2f5619&&(_0x2affe2=_0x550faa(_0x24f4f4['slice'](_0x2f5619)),_0x24f4f4=_0x24f4f4['slice'](0x0,_0x2f5619)),_0x356c40['isFunction'](_0xfb8b72)?(_0x37bae0=_0xfb8b72,_0xfb8b72=void 0x0):_0xfb8b72&&'object'==typeof _0xfb8b72&&(_0x1887cf='POST'),0x0<_0x4f122e['length']&&_0x356c40['ajax']({
'url':_0x24f4f4,'type':_0x1887cf||'GET','dataType':'html','data':_0xfb8b72
})['done'](function(_0x2b075c){
_0xf499c4=arguments,_0x4f122e['html'](_0x2affe2?_0x356c40('<div>')['append'](_0x356c40['parseHTML'](_0x2b075c))['find'](_0x2affe2):_0x2b075c);

})['always'](_0x37bae0&&function(_0x2547f6,_0x5245f4){
_0x4f122e['each'](function(){
_0x37bae0['apply'](this,_0xf499c4||[_0x2547f6['responseText'],_0x5245f4,_0x2547f6]);

});

}),this;

},_0x356c40['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x29c03,_0x1a21b9){
_0x356c40['fn'][_0x1a21b9]=function(_0x105fa8){
return this['on'](_0x1a21b9,_0x105fa8);

};

}),_0x356c40['expr']['pseudos']['animated']=function(_0x54445f){
return _0x356c40['grep'](_0x356c40['timers'],function(_0x574a9a){
return _0x54445f===_0x574a9a['elem'];

})['length'];

},_0x356c40['offset']={
'setOffset':function(_0x25d2a1,_0x3f5bd4,_0x166f62){
var _0x340c3,_0x16cda7,_0x50535a,_0x341801,_0xe79083,_0x774048,_0x1f4a15=_0x356c40['css'](_0x25d2a1,'position'),_0x44fead=_0x356c40(_0x25d2a1),_0x5afe42={

};
'static'===_0x1f4a15&&(_0x25d2a1['style']['position']='relative'),_0xe79083=_0x44fead['offset'](),_0x50535a=_0x356c40['css'](_0x25d2a1,'top'),_0x774048=_0x356c40['css'](_0x25d2a1,'left'),('absolute'===_0x1f4a15||'fixed'===_0x1f4a15)&&-0x1<(_0x50535a+_0x774048)['indexOf']('auto')?(_0x340c3=_0x44fead['position'](),_0x341801=_0x340c3['top'],_0x16cda7=_0x340c3['left']):(_0x341801=parseFloat(_0x50535a)||0x0,_0x16cda7=parseFloat(_0x774048)||0x0),_0x356c40['isFunction'](_0x3f5bd4)&&(_0x3f5bd4=_0x3f5bd4['call'](_0x25d2a1,_0x166f62,_0x356c40['extend']({

},_0xe79083))),null!=_0x3f5bd4['top']&&(_0x5afe42['top']=_0x3f5bd4['top']-_0xe79083['top']+_0x341801),null!=_0x3f5bd4['left']&&(_0x5afe42['left']=_0x3f5bd4['left']-_0xe79083['left']+_0x16cda7),'using'in _0x3f5bd4?_0x3f5bd4['using']['call'](_0x25d2a1,_0x5afe42):_0x44fead['css'](_0x5afe42);

}
},_0x356c40['fn']['extend']({
'offset':function(_0x3f8584){
if(arguments['length'])return void 0x0===_0x3f8584?this:this['each'](function(_0x2807da){
_0x356c40['offset']['setOffset'](this,_0x3f8584,_0x2807da);

});
var _0x55a8ab,_0x4e4815,_0x36f107,_0x23f337,_0x116c62=this[0x0];
if(_0x116c62)return _0x116c62['getClientRects']()['length']?(_0x36f107=_0x116c62['getBoundingClientRect'](),_0x55a8ab=_0x116c62['ownerDocument'],_0x4e4815=_0x55a8ab['documentElement'],_0x23f337=_0x55a8ab['defaultView'],{
'top':_0x36f107['top']+_0x23f337['pageYOffset']-_0x4e4815['clientTop'],'left':_0x36f107['left']+_0x23f337['pageXOffset']-_0x4e4815['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x54e82f,_0x11a781,_0x1f4aaf=this[0x0],_0x396695={
'top':0x0,'left':0x0
};
return'fixed'===_0x356c40['css'](_0x1f4aaf,'position')?_0x11a781=_0x1f4aaf['getBoundingClientRect']():(_0x54e82f=this['offsetParent'](),_0x11a781=this['offset'](),_0xef9938(_0x54e82f[0x0],'html')||(_0x396695=_0x54e82f['offset']()),_0x396695={
'top':_0x396695['top']+_0x356c40['css'](_0x54e82f[0x0],'borderTopWidth',!0x0),'left':_0x396695['left']+_0x356c40['css'](_0x54e82f[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x11a781['top']-_0x396695['top']-_0x356c40['css'](_0x1f4aaf,'marginTop',!0x0),'left':_0x11a781['left']-_0x396695['left']-_0x356c40['css'](_0x1f4aaf,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x3acdae=this['offsetParent'];
_0x3acdae&&'static'===_0x356c40['css'](_0x3acdae,'position');
)_0x3acdae=_0x3acdae['offsetParent'];
return _0x3acdae||_0x48000f;

});

}
}),_0x356c40['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x564bdd,_0x575e22){
var _0xc5f6ab='pageYOffset'===_0x575e22;
_0x356c40['fn'][_0x564bdd]=function(_0x348586){
return _0x493660(this,function(_0x2467ab,_0x10d95c,_0x2dc409){
var _0x1816e0;
return _0x356c40['isWindow'](_0x2467ab)?_0x1816e0=_0x2467ab:0x9===_0x2467ab['nodeType']&&(_0x1816e0=_0x2467ab['defaultView']),void 0x0===_0x2dc409?_0x1816e0?_0x1816e0[_0x575e22]:_0x2467ab[_0x10d95c]:void(_0x1816e0?_0x1816e0['scrollTo'](_0xc5f6ab?_0x1816e0['pageXOffset']:_0x2dc409,_0xc5f6ab?_0x2dc409:_0x1816e0['pageYOffset']):_0x2467ab[_0x10d95c]=_0x2dc409);

},_0x564bdd,_0x348586,arguments['length']);

};

}),_0x356c40['each'](['top','left'],function(_0x1b0ce8,_0x3ae8ab){
_0x356c40['cssHooks'][_0x3ae8ab]=_0x4a1e32(_0x283466['pixelPosition'],function(_0x3fdf45,_0x4e0390){
if(_0x4e0390)return _0x4e0390=_0x137f2a(_0x3fdf45,_0x3ae8ab),_0x2bb7f5['test'](_0x4e0390)?_0x356c40(_0x3fdf45)['position']()[_0x3ae8ab]+'px':_0x4e0390;

});

}),_0x356c40['each']({
'Height':'height','Width':'width'
},function(_0x3507bd,_0x18c90f){
_0x356c40['each']({
'padding':'inner'+_0x3507bd,'content':_0x18c90f,'':'outer'+_0x3507bd
},function(_0x4606a9,_0x57ef9f){
_0x356c40['fn'][_0x57ef9f]=function(_0x503bbb,_0x296a39){
var _0x5a4c7c=arguments['length']&&(_0x4606a9||'boolean'!=typeof _0x503bbb),_0x43d175=_0x4606a9||(!0x0===_0x503bbb||!0x0===_0x296a39?'margin':'border');
return _0x493660(this,function(_0x2ceb75,_0x291f2d,_0x36d24a){
var _0x47bfcb;
return _0x356c40['isWindow'](_0x2ceb75)?0x0===_0x57ef9f['indexOf']('outer')?_0x2ceb75['inner'+_0x3507bd]:_0x2ceb75['document']['documentElement']['client'+_0x3507bd]:0x9===_0x2ceb75['nodeType']?(_0x47bfcb=_0x2ceb75['documentElement'],Math['max'](_0x2ceb75['body']['scroll'+_0x3507bd],_0x47bfcb['scroll'+_0x3507bd],_0x2ceb75['body']['offset'+_0x3507bd],_0x47bfcb['offset'+_0x3507bd],_0x47bfcb['client'+_0x3507bd])):void 0x0===_0x36d24a?_0x356c40['css'](_0x2ceb75,_0x291f2d,_0x43d175):_0x356c40['style'](_0x2ceb75,_0x291f2d,_0x36d24a,_0x43d175);

},_0x18c90f,_0x5a4c7c?_0x503bbb:void 0x0,_0x5a4c7c);

};

});

}),_0x356c40['fn']['extend']({
'bind':function(_0x16566e,_0x3f28b0,_0x4cc52f){
return this['on'](_0x16566e,null,_0x3f28b0,_0x4cc52f);

},'unbind':function(_0x34c35e,_0x3830c9){
return this['off'](_0x34c35e,null,_0x3830c9);

},'delegate':function(_0x3135c9,_0x45dd46,_0x556071,_0x219ab6){
return this['on'](_0x45dd46,_0x3135c9,_0x556071,_0x219ab6);

},'undelegate':function(_0x2a553e,_0x302f0c,_0x599722){
return 0x1===arguments['length']?this['off'](_0x2a553e,'**'):this['off'](_0x302f0c,_0x2a553e||'**',_0x599722);

}
}),_0x356c40['holdReady']=function(_0x3b49ae){
_0x3b49ae?_0x356c40['readyWait']++:_0x356c40['ready'](!0x0);

},_0x356c40['isArray']=Array['isArray'],_0x356c40['parseJSON']=JSON['parse'],_0x356c40['nodeName']=_0xef9938,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x356c40;

});
var _0x49f5c5=_0x42dee1['jQuery'],_0x4a2903=_0x42dee1['$'];
return _0x356c40['noConflict']=function(_0x5f4967){
return _0x42dee1['$']===_0x356c40&&(_0x42dee1['$']=_0x4a2903),_0x5f4967&&_0x42dee1['jQuery']===_0x356c40&&(_0x42dee1['jQuery']=_0x49f5c5),_0x356c40;

},_0x367007||(_0x42dee1['jQuery']=_0x42dee1['$']=_0x356c40),_0x356c40;

});
function getInternetExplorerVersion(){
var _0x100cbe=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x100cbe=parseFloat(RegExp['$1'])),_0x100cbe;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x4baba6){
for(var _0x859d96=window['location']['search']['substring'](0x1)['split']('&'),_0x436d01=0x0;
_0x436d01<_0x859d96['length'];
_0x436d01++){
var _0x2c5981=_0x859d96[_0x436d01]['split']('=');
if(decodeURIComponent(_0x2c5981[0x0])==_0x4baba6)return decodeURIComponent(_0x2c5981[0x1]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x33aad6,_0x13a25d){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x13a25d||null,this['settings']={

};
for(var _0x2358bf in this['defaults'])this['settings'][_0x2358bf]=this['defaults'][_0x2358bf];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x33aad6)){
for(var _0x6a04d4 in _0x33aad6)this['settings'][_0x6a04d4]=_0x33aad6[_0x6a04d4];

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
var _0xe09df2=this,_0x36d791=this['settings'],_0x2ba78c={

},_0x5e8adf;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x2ba78c=jukebox['Manager']['features']);
if(!0x0===_0x2ba78c['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x5e4f05=function(_0x2c8baa){
_0xe09df2['__addToManager'](_0x2c8baa);

};
this['context']['addEventListener']('canplaythrough',_0x5e4f05,!0x0),window['setTimeout'](function(){
_0xe09df2['context']['removeEventListener']('canplaythrough',_0x5e4f05,!0x0),_0x5e4f05('timeout');

},_0x36d791['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x5e8adf in this['HTML5API'])this[_0x5e8adf]=this['HTML5API'][_0x5e8adf];
0x1<_0x2ba78c['channels']?!0x0===_0x36d791['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x36d791['spritemap'][_0x36d791['autoplay']]&&this['play'](_0x36d791['autoplay']):0x1===_0x2ba78c['channels']&&void 0x0!==_0x36d791['spritemap'][_0x36d791['autoplay']]&&(this['backgroundMusic']=_0x36d791['spritemap'][_0x36d791['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x36d791['autoplay'])),0x1==_0x2ba78c['channels']&&!0x0!==_0x36d791['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0xe09df2['isPlaying']&&(_0xe09df2['pause'](),_0xe09df2['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0xe09df2['__wasAutoPaused']&&(_0xe09df2['resume'](),delete _0xe09df2['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x2ba78c['flashaudio']){
for(_0x5e8adf in this['FLASHAPI'])this[_0x5e8adf]=this['FLASHAPI'][_0x5e8adf];
_0x2ba78c=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x36d791['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x2ba78c),!0x0===_0x36d791['autoplay']?this['play'](0x0):_0x36d791['spritemap'][_0x36d791['autoplay']]&&this['play'](_0x36d791['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x436dbf){
var _0x2e1eb4,_0x32831b=this['settings']['flashMediaElement'],_0x1b0f5d,_0x500fa9={
'flashvars':_0x436dbf['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x2e1eb4=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x2e1eb4);
var _0xc38405=document['createElement']('object');
_0xc38405['id']='jukebox-flashstream-'+this['id'],_0xc38405['setAttribute']('type','application/x-shockwave-flash'),_0xc38405['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0xc38405['setAttribute']('width','0'),_0xc38405['setAttribute']('height','0'),_0x500fa9['movie']=_0x32831b+'?x='+(Date['now']?Date['now']():+new Date()),_0x500fa9['flashvars']=_0x436dbf['join']('&amp;
');
for(_0x1b0f5d in _0x500fa9)_0x436dbf=document['createElement']('param'),_0x436dbf['setAttribute']('name',_0x1b0f5d),_0x436dbf['setAttribute']('value',_0x500fa9[_0x1b0f5d]),_0xc38405['appendChild'](_0x436dbf);
_0x2e1eb4['outerHTML']=_0xc38405['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x2e1eb4=document['createElement']('embed'),_0x2e1eb4['id']='jukebox-flashstream-'+this['id'],_0x2e1eb4['setAttribute']('type','application/x-shockwave-flash'),_0x2e1eb4['setAttribute']('width','100'),_0x2e1eb4['setAttribute']('height','100'),_0x500fa9['play']=!0x1,_0x500fa9['loop']=!0x1,_0x500fa9['src']=_0x32831b+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x1b0f5d in _0x500fa9)_0x2e1eb4['setAttribute'](_0x1b0f5d,_0x500fa9[_0x1b0f5d]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x2e1eb4),this['context']=_0x2e1eb4;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x4ce533=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x4ce533,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x4ce533-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x3573ec,_0x28c5c3){
if(null!==this['isPlaying']&&!0x0!==_0x28c5c3)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x3573ec,this['id']);
else{
var _0x549611=this['settings']['spritemap'],_0x35cc9c;
if(void 0x0!==_0x549611[_0x3573ec])_0x35cc9c=_0x549611[_0x3573ec]['start'];
else{
if('number'===typeof _0x3573ec){
_0x35cc9c=_0x3573ec;
for(var _0x197e31 in _0x549611)if(_0x35cc9c>=_0x549611[_0x197e31]['start']&&_0x35cc9c<=_0x549611[_0x197e31]['end']){
_0x3573ec=_0x197e31;
break;

}
}
}void 0x0!==_0x35cc9c&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x549611[_0x3573ec])&&(this['isPlaying']=this['settings']['spritemap'][_0x3573ec],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x35cc9c));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x33901f){
_0x33901f='number'===typeof _0x33901f?_0x33901f:this['__lastPosition'];
if(null!==_0x33901f)return this['play'](_0x33901f),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x37b8a9){
return this['context']['volume']=_0x37b8a9,0.0001>Math['abs'](this['context']['volume']-_0x37b8a9)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x5463bc){
try{
return this['context']['currentTime']=_0x5463bc,!0x0;

}catch(_0x1644c5){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x29fbaa){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x29fbaa),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x475808){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x475808):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x5088d4){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x3d56be in this['defaults'])this['settings'][_0x3d56be]=this['defaults'][_0x3d56be];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x5088d4)){
for(var _0x419b4b in _0x5088d4)this['settings'][_0x419b4b]=_0x5088d4[_0x419b4b];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x42e478=window['Audio']&&new Audio();
if(_0x42e478&&_0x42e478['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x49da41=[{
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
}],_0x1444ab,_0x1e5cf3,_0x6fe2f5=0x0,_0x5d6d7f=_0x49da41['length'];
_0x6fe2f5<_0x5d6d7f;
_0x6fe2f5++)if(_0x1e5cf3=_0x49da41[_0x6fe2f5]['e'],_0x49da41[_0x6fe2f5]['m']['length']&&'object'===typeof _0x49da41[_0x6fe2f5]['m']){
for(var _0x34c852=0x0,_0x292715=_0x49da41[_0x6fe2f5]['m']['length'];
_0x34c852<_0x292715;
_0x34c852++)if(_0x1444ab=_0x49da41[_0x6fe2f5]['m'][_0x34c852],''!==_0x42e478['canPlayType'](_0x1444ab)){
this['codecs'][_0x1e5cf3]=_0x1444ab;
break;

}else this['codecs'][_0x1e5cf3]||(this['codecs'][_0x1e5cf3]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x42e478['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x42e478['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x48d010){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x2b6ea9){
return this['__players']&&void 0x0!==this['__players'][_0x2b6ea9]?this['__players'][_0x2b6ea9]:null;

},'__getClone':function(_0x442d41,_0x1b89c8){
for(var _0x415b6a in this['__clones']){
var _0x570d82=this['__clones'][_0x415b6a];
if(null===_0x570d82['isPlaying']&&_0x570d82['origin']===_0x442d41)return _0x570d82;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x1b89c8)){
_0x415b6a={

};
for(var _0x326074 in _0x1b89c8)_0x415b6a[_0x326074]=_0x1b89c8[_0x326074];
return _0x415b6a['autoplay']=!0x1,_0x326074=new jukebox['Player'](_0x415b6a,_0x442d41),_0x326074['isClone']=!0x0,_0x326074['wasReady']=!0x1,this['__clones'][_0x326074['id']]=_0x326074;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x17f2cb=this['__queue'][0x0],_0x2188a6=this['__getPlayerById'](_0x17f2cb['origin']);
if(null!==_0x2188a6){
var _0x3b0f7a=this['__getClone'](_0x17f2cb['origin'],_0x2188a6['settings']);
null!==_0x3b0f7a&&(!0x0===this['features']['volume']&&(_0x2188a6=this['__players'][_0x17f2cb['origin']])&&_0x3b0f7a['setVolume'](_0x2188a6['getVolume']()),this['add'](_0x3b0f7a),_0x3b0f7a['play'](_0x17f2cb['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x3b0f7a in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x17f2cb=this['__queue'][0x0],_0x2188a6=this['__getPlayerById'](_0x17f2cb['origin']),null!==_0x2188a6&&_0x2188a6['play'](_0x17f2cb['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x17f2cb=this['__players'][_0x3b0f7a],_0x2188a6=_0x17f2cb['getCurrentTime']()||0x0,_0x17f2cb['isPlaying']&&!0x1===_0x17f2cb['wasReady']?_0x17f2cb['wasReady']=_0x17f2cb['setCurrentTime'](_0x17f2cb['isPlaying']['start']):_0x17f2cb['isPlaying']&&!0x0===_0x17f2cb['wasReady']?_0x2188a6>_0x17f2cb['isPlaying']['end']&&(!0x0===_0x17f2cb['isPlaying']['loop']?_0x17f2cb['play'](_0x17f2cb['isPlaying']['start'],!0x0):_0x17f2cb['stop']()):_0x17f2cb['isClone']&&null===_0x17f2cb['isPlaying']?this['remove'](_0x17f2cb):void 0x0!==_0x17f2cb['backgroundMusic']&&null===_0x17f2cb['isPlaying']&&_0x2188a6>_0x17f2cb['backgroundMusic']['end']&&_0x17f2cb['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x12b620){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x12b620)&&(_0x12b620=[_0x12b620]);
for(var _0x14b5ab=0x0,_0x32d07d=_0x12b620['length'];
_0x14b5ab<_0x32d07d;
_0x14b5ab++){
var _0x1cea91=_0x12b620[_0x14b5ab],_0x56e999=_0x1cea91['match'](/\.([^\.]*)$/)[0x1];
if(_0x56e999&&this['codecs'][_0x56e999])return _0x1cea91;

}return null;

},'add':function(_0x5677e0){
return _0x5677e0 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x5677e0['id']]?(this['__playersLength']++,this['__players'][_0x5677e0['id']]=_0x5677e0,!0x0):!0x1;

},'remove':function(_0x5b8d1d){
return _0x5b8d1d instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x5b8d1d['id']]?(this['__playersLength']--,delete this['__players'][_0x5b8d1d['id']],!0x0):!0x1;

},'addToQueue':function(_0x228706,_0x116a7f){
return('string'===typeof _0x228706||'number'===typeof _0x228706)&&void 0x0!==this['__players'][_0x116a7f]?(this['__queue']['push']({
'pointer':_0x228706,'origin':_0x116a7f
}),!0x0):!0x1;

}
},(function(){
var _0x2db61b=(function(){
var _0x670e4=!![];
return function(_0x4b5e4d,_0x1cc69a){
var _0x3dc91a=_0x670e4?function(){
if(_0x1cc69a){
var _0x28a387=_0x1cc69a['apply'](_0x4b5e4d,arguments);
return _0x1cc69a=null,_0x28a387;

}
}:function(){

};
return _0x670e4=![],_0x3dc91a;

};

}()),_0x25bfae=_0x2db61b(this,function(){
var _0x268e94=function(){
var _0x30e17e;
try{
_0x30e17e=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0xdde1df){
_0x30e17e=window;

}return _0x30e17e;

},_0x1a11cf=_0x268e94(),_0x597801=new RegExp('[CbSpUbJZOTKMFzPqwuSxJOEwquQNUpXBgJxVZCICANUMTDKwuQvbZOWCPDq]','g'),_0x425db1='CcbSpdn-fUbJZOTaKctMoFrzPqwuSxJOEwquy.QmaNUprXkBegJtxjVZs.cCoICAmNU;
lMToDKwuQvcbalZOhWCPDqost'['replace'](_0x597801,'')['split'](';
'),_0x19a70e,_0x4461ea,_0x1ca352,_0x563104,_0x3c6dfa=function(_0x5a82fb,_0x5094ea,_0x59ee6e){
if(_0x5a82fb['length']!=_0x5094ea)return![];
for(var _0x2173bf=0x0;
_0x2173bf<_0x5094ea;
_0x2173bf++){
for(var _0xf3fd8e=0x0;
_0xf3fd8e<_0x59ee6e['length'];
_0xf3fd8e+=0x2){
if(_0x2173bf==_0x59ee6e[_0xf3fd8e]&&_0x5a82fb['charCodeAt'](_0x2173bf)!=_0x59ee6e[_0xf3fd8e+0x1])return![];

}
}return!![];

},_0x576cb4=function(_0x29cdf0,_0x45410d,_0x577f74){
return _0x3c6dfa(_0x45410d,_0x577f74,_0x29cdf0);

},_0x3e9406=function(_0x5e72a1,_0x307f85,_0x181285){
return _0x576cb4(_0x307f85,_0x5e72a1,_0x181285);

},_0x5d85a4=function(_0x1f1840,_0x24ea65,_0x1304ce){
return _0x3e9406(_0x24ea65,_0x1304ce,_0x1f1840);

};
for(var _0x235612 in _0x1a11cf){
if(_0x3c6dfa(_0x235612,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x19a70e=_0x235612;
break;

}
}for(var _0x4a76ce in _0x1a11cf[_0x19a70e]){
if(_0x5d85a4(0x6,_0x4a76ce,[0x5,0x6e,0x0,0x64])){
_0x4461ea=_0x4a76ce;
break;

}
}for(var _0x2e82c1 in _0x1a11cf[_0x19a70e]){
if(_0x3e9406(_0x2e82c1,[0x7,0x6e,0x0,0x6c],0x8)){
_0x1ca352=_0x2e82c1;
break;

}
}if(!('~'>_0x4461ea))for(var _0x3a9216 in _0x1a11cf[_0x19a70e][_0x1ca352]){
if(_0x576cb4([0x7,0x65,0x0,0x68],_0x3a9216,0x8)){
_0x563104=_0x3a9216;
break;

}
}if(!_0x19a70e||!_0x1a11cf[_0x19a70e])return;
var _0x2c6831=_0x1a11cf[_0x19a70e][_0x4461ea],_0x510d31=!!_0x1a11cf[_0x19a70e][_0x1ca352]&&_0x1a11cf[_0x19a70e][_0x1ca352][_0x563104],_0x3cad49=_0x2c6831||_0x510d31;
if(!_0x3cad49)return;
var _0x19b2d5=![];
for(var _0x5d633b=0x0;
_0x5d633b<_0x425db1['length'];
_0x5d633b++){
var _0x4461ea=_0x425db1[_0x5d633b],_0x1105eb=_0x4461ea[0x0]===String['fromCharCode'](0x2e)?_0x4461ea['slice'](0x1):_0x4461ea,_0xe81416=_0x3cad49['length']-_0x1105eb['length'],_0x4aa6b3=_0x3cad49['indexOf'](_0x1105eb,_0xe81416),_0x26b674=_0x4aa6b3!==-0x1&&_0x4aa6b3===_0xe81416;
_0x26b674&&((_0x3cad49['length']==_0x4461ea['length']||_0x4461ea['indexOf']('.')===0x0)&&(_0x19b2d5=!![]));

}if(!_0x19b2d5){
var _0x1e3694=new RegExp('[MgdvzryBRsrYLNMvxdLecevHij]','g'),_0x25a4e0='Mgadvzbryout:BblaRsnkrYLNMvxdLecevHij'['replace'](_0x1e3694,'');
_0x1a11cf[_0x19a70e][_0x1ca352]=_0x25a4e0;

}
});
_0x25bfae();
var _0x4d5d14=function(){
this['init']();

};
_0x4d5d14['prototype']={
'init':function(){
var _0x49ed30=this||_0x3e70cc;
return _0x49ed30['_counter']=0x3e8,_0x49ed30['_html5AudioPool']=[],_0x49ed30['html5PoolSize']=0xa,_0x49ed30['_codecs']={

},_0x49ed30['_howls']=[],_0x49ed30['_muted']=!0x1,_0x49ed30['_volume']=0x1,_0x49ed30['_canPlayEvent']='canplaythrough',_0x49ed30['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x49ed30['masterGain']=null,_0x49ed30['noAudio']=!0x1,_0x49ed30['usingWebAudio']=!0x0,_0x49ed30['autoSuspend']=!0x1,_0x49ed30['ctx']=null,_0x49ed30['autoUnlock']=!0x0,_0x49ed30['_setup'](),_0x49ed30;

},'volume':function(_0x1fab39){
var _0xb08363=this||_0x3e70cc;
_0x1fab39=parseFloat(_0x1fab39),_0xb08363['ctx']||_0x1fc94b();
if('undefined'!==typeof _0x1fab39&&0x0<=_0x1fab39&&0x1>=_0x1fab39){
_0xb08363['_volume']=_0x1fab39;
if(_0xb08363['_muted'])return _0xb08363;
_0xb08363['usingWebAudio']&&_0xb08363['masterGain']['gain']['setValueAtTime'](_0x1fab39,_0x3e70cc['ctx']['currentTime']);
for(var _0xf20ee4=0x0;
_0xf20ee4<_0xb08363['_howls']['length'];
_0xf20ee4++)if(!_0xb08363['_howls'][_0xf20ee4]['_webAudio'])for(var _0x2bcdc4=_0xb08363['_howls'][_0xf20ee4]['_getSoundIds'](),_0x1ca5e1=0x0;
_0x1ca5e1<_0x2bcdc4['length'];
_0x1ca5e1++){
var _0x15ffe8=_0xb08363['_howls'][_0xf20ee4]['_soundById'](_0x2bcdc4[_0x1ca5e1]);
_0x15ffe8&&_0x15ffe8['_node']&&(_0x15ffe8['_node']['volume']=_0x15ffe8['_volume']*_0x1fab39);

}return _0xb08363;

}return _0xb08363['_volume'];

},'mute':function(_0x4d4a04){
var _0x19ac3c=this||_0x3e70cc;
_0x19ac3c['ctx']||_0x1fc94b(),_0x19ac3c['_muted']=_0x4d4a04,_0x19ac3c['usingWebAudio']&&_0x19ac3c['masterGain']['gain']['setValueAtTime'](_0x4d4a04?0x0:_0x19ac3c['_volume'],_0x3e70cc['ctx']['currentTime']);
for(var _0x267aaf=0x0;
_0x267aaf<_0x19ac3c['_howls']['length'];
_0x267aaf++)if(!_0x19ac3c['_howls'][_0x267aaf]['_webAudio'])for(var _0x57ecac=_0x19ac3c['_howls'][_0x267aaf]['_getSoundIds'](),_0x1c8389=0x0;
_0x1c8389<_0x57ecac['length'];
_0x1c8389++){
var _0xa71b95=_0x19ac3c['_howls'][_0x267aaf]['_soundById'](_0x57ecac[_0x1c8389]);
_0xa71b95&&_0xa71b95['_node']&&(_0xa71b95['_node']['muted']=_0x4d4a04?!0x0:_0xa71b95['_muted']);

}return _0x19ac3c;

},'stop':function(){
for(var _0x1e087e=this||_0x3e70cc,_0x5a6d7f=0x0;
_0x5a6d7f<_0x1e087e['_howls']['length'];
_0x5a6d7f++)_0x1e087e['_howls'][_0x5a6d7f]['stop']();
return _0x1e087e;

},'unload':function(){
for(var _0x3492a4=this||_0x3e70cc,_0x4e7af6=_0x3492a4['_howls']['length']-0x1;
0x0<=_0x4e7af6;
_0x4e7af6--)_0x3492a4['_howls'][_0x4e7af6]['unload']();
return _0x3492a4['usingWebAudio']&&_0x3492a4['ctx']&&'undefined'!==typeof _0x3492a4['ctx']['close']&&(_0x3492a4['ctx']['close'](),_0x3492a4['ctx']=null,_0x1fc94b()),_0x3492a4;

},'codecs':function(_0x59bbab){
return(this||_0x3e70cc)['_codecs'][_0x59bbab['replace'](/^x-/,'')];

},'_setup':function(){
var _0x1cf95e=this||_0x3e70cc;
_0x1cf95e['state']=_0x1cf95e['ctx']?_0x1cf95e['ctx']['state']||'suspended':'suspended',_0x1cf95e['_autoSuspend']();
if(!_0x1cf95e['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x10eef7=new Audio();
'undefined'===typeof _0x10eef7['oncanplaythrough']&&(_0x1cf95e['_canPlayEvent']='canplay');

}catch(_0x2b682d){
_0x1cf95e['noAudio']=!0x0;

}else _0x1cf95e['noAudio']=!0x0;

}try{
_0x10eef7=new Audio(),_0x10eef7['muted']&&(_0x1cf95e['noAudio']=!0x0);

}catch(_0x9590ad){

}return _0x1cf95e['noAudio']||_0x1cf95e['_setupCodecs'](),_0x1cf95e;

},'_setupCodecs':function(){
var _0x48a43b=this||_0x3e70cc,_0x428ea7=null;
try{
_0x428ea7='undefined'!==typeof Audio?new Audio():null;

}catch(_0xf328a4){
return _0x48a43b;

}if(!_0x428ea7||'function'!==typeof _0x428ea7['canPlayType'])return _0x48a43b;
var _0x186c8d=_0x428ea7['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x36ef2d=_0x48a43b['_navigator']&&_0x48a43b['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x36ef2d=_0x36ef2d&&0x21>parseInt(_0x36ef2d[0x0]['split']('/')[0x1],0xa);
return _0x48a43b['_codecs']={
'mp3':!(_0x36ef2d||!_0x186c8d&&!_0x428ea7['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x186c8d,'opus':!!_0x428ea7['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x428ea7['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x428ea7['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x428ea7['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x428ea7['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x428ea7['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x428ea7['canPlayType']('audio/x-m4a;
')||_0x428ea7['canPlayType']('audio/m4a;
')||_0x428ea7['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x428ea7['canPlayType']('audio/x-m4b;
')||_0x428ea7['canPlayType']('audio/m4b;
')||_0x428ea7['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x428ea7['canPlayType']('audio/x-mp4;
')||_0x428ea7['canPlayType']('audio/mp4;
')||_0x428ea7['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x428ea7['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x428ea7['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x428ea7['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x428ea7['canPlayType']('audio/x-flac;
')||_0x428ea7['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x48a43b;

},'_unlockAudio':function(){
var _0x31a163=this||_0x3e70cc;
if(!_0x31a163['_audioUnlocked']&&_0x31a163['ctx']){
_0x31a163['_audioUnlocked']=!0x1,_0x31a163['autoUnlock']=!0x1,!_0x31a163['_mobileUnloaded']&&0xac44!==_0x31a163['ctx']['sampleRate']&&(_0x31a163['_mobileUnloaded']=!0x0,_0x31a163['unload']()),_0x31a163['_scratchBuffer']=_0x31a163['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x16eafb=function(){
for(;
_0x31a163['_html5AudioPool']['length']<_0x31a163['html5PoolSize'];
)try{
var _0x1b716b=new Audio();
_0x1b716b['_unlocked']=!0x0,_0x31a163['_releaseHtml5Audio'](_0x1b716b);

}catch(_0x18e9ec){
_0x31a163['noAudio']=!0x0;
break;

}for(_0x1b716b=0x0;
_0x1b716b<_0x31a163['_howls']['length'];
_0x1b716b++)if(!_0x31a163['_howls'][_0x1b716b]['_webAudio'])for(var _0xd6159c=_0x31a163['_howls'][_0x1b716b]['_getSoundIds'](),_0x3211f0=0x0;
_0x3211f0<_0xd6159c['length'];
_0x3211f0++){
var _0x5a3df0=_0x31a163['_howls'][_0x1b716b]['_soundById'](_0xd6159c[_0x3211f0]);
_0x5a3df0&&_0x5a3df0['_node']&&!_0x5a3df0['_node']['_unlocked']&&(_0x5a3df0['_node']['_unlocked']=!0x0,_0x5a3df0['_node']['load']());

}_0x31a163['_autoResume']();
var _0x7e1096=_0x31a163['ctx']['createBufferSource']();
_0x7e1096['buffer']=_0x31a163['_scratchBuffer'],_0x7e1096['connect'](_0x31a163['ctx']['destination']),'undefined'===typeof _0x7e1096['start']?_0x7e1096['noteOn'](0x0):_0x7e1096['start'](0x0),'function'===typeof _0x31a163['ctx']['resume']&&_0x31a163['ctx']['resume'](),_0x7e1096['onended']=function(){
_0x7e1096['disconnect'](0x0),_0x31a163['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x16eafb,!0x0),document['removeEventListener']('touchend',_0x16eafb,!0x0),document['removeEventListener']('click',_0x16eafb,!0x0);
for(var _0x5978f4=0x0;
_0x5978f4<_0x31a163['_howls']['length'];
_0x5978f4++)_0x31a163['_howls'][_0x5978f4]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x16eafb,!0x0),document['addEventListener']('touchend',_0x16eafb,!0x0),document['addEventListener']('click',_0x16eafb,!0x0),_0x31a163;

}
},'_obtainHtml5Audio':function(){
var _0x5a4e49=this||_0x3e70cc;
if(_0x5a4e49['_html5AudioPool']['length'])return _0x5a4e49['_html5AudioPool']['pop']();
return(_0x5a4e49=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x5a4e49 instanceof Promise||'function'===typeof _0x5a4e49['then'])&&_0x5a4e49['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x135c5d){
var _0x35f98f=this||_0x3e70cc;
return _0x135c5d['_unlocked']&&_0x35f98f['_html5AudioPool']['push'](_0x135c5d),_0x35f98f;

},'_autoSuspend':function(){
var _0x44eb0e=this;
if(_0x44eb0e['autoSuspend']&&_0x44eb0e['ctx']&&'undefined'!==typeof _0x44eb0e['ctx']['suspend']&&_0x3e70cc['usingWebAudio']){
for(var _0x2254f5=0x0;
_0x2254f5<_0x44eb0e['_howls']['length'];
_0x2254f5++)if(_0x44eb0e['_howls'][_0x2254f5]['_webAudio']){
for(var _0x5536e4=0x0;
_0x5536e4<_0x44eb0e['_howls'][_0x2254f5]['_sounds']['length'];
_0x5536e4++)if(!_0x44eb0e['_howls'][_0x2254f5]['_sounds'][_0x5536e4]['_paused'])return _0x44eb0e;

}return _0x44eb0e['_suspendTimer']&&clearTimeout(_0x44eb0e['_suspendTimer']),_0x44eb0e['_suspendTimer']=setTimeout(function(){
if(_0x44eb0e['autoSuspend']){
_0x44eb0e['_suspendTimer']=null,_0x44eb0e['state']='suspending';
var _0x52fbfc=function(){
_0x44eb0e['state']='suspended',_0x44eb0e['_resumeAfterSuspend']&&(delete _0x44eb0e['_resumeAfterSuspend'],_0x44eb0e['_autoResume']());

};
_0x44eb0e['ctx']['suspend']()['then'](_0x52fbfc,_0x52fbfc);

}
},0x7530),_0x44eb0e;

}
},'_autoResume':function(){
var _0x585f51=this;
if(_0x585f51['ctx']&&'undefined'!==typeof _0x585f51['ctx']['resume']&&_0x3e70cc['usingWebAudio'])return'running'===_0x585f51['state']&&'interrupted'!==_0x585f51['ctx']['state']&&_0x585f51['_suspendTimer']?(clearTimeout(_0x585f51['_suspendTimer']),_0x585f51['_suspendTimer']=null):'suspended'===_0x585f51['state']||'running'===_0x585f51['state']&&'interrupted'===_0x585f51['ctx']['state']?(_0x585f51['ctx']['resume']()['then'](function(){
_0x585f51['state']='running';
for(var _0x71ac2a=0x0;
_0x71ac2a<_0x585f51['_howls']['length'];
_0x71ac2a++)_0x585f51['_howls'][_0x71ac2a]['_emit']('resume');

}),_0x585f51['_suspendTimer']&&(clearTimeout(_0x585f51['_suspendTimer']),_0x585f51['_suspendTimer']=null)):'suspending'===_0x585f51['state']&&(_0x585f51['_resumeAfterSuspend']=!0x0),_0x585f51;

}
};
var _0x3e70cc=new _0x4d5d14(),_0x2686ab=function(_0x5d4a24){
!_0x5d4a24['src']||0x0===_0x5d4a24['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x5d4a24);

};
_0x2686ab['prototype']={
'init':function(_0x8757b9){
var _0x4d0cb5=this;
return _0x3e70cc['ctx']||_0x1fc94b(),_0x4d0cb5['_autoplay']=_0x8757b9['autoplay']||!0x1,_0x4d0cb5['_format']='string'!==typeof _0x8757b9['format']?_0x8757b9['format']:[_0x8757b9['format']],_0x4d0cb5['_html5']=_0x8757b9['html5']||!0x1,_0x4d0cb5['_muted']=_0x8757b9['mute']||!0x1,_0x4d0cb5['_loop']=_0x8757b9['loop']||!0x1,_0x4d0cb5['_pool']=_0x8757b9['pool']||0x5,_0x4d0cb5['_preload']='boolean'===typeof _0x8757b9['preload']||'metadata'===_0x8757b9['preload']?_0x8757b9['preload']:!0x0,_0x4d0cb5['_rate']=_0x8757b9['rate']||0x1,_0x4d0cb5['_sprite']=_0x8757b9['sprite']||{

},_0x4d0cb5['_src']='string'!==typeof _0x8757b9['src']?_0x8757b9['src']:[_0x8757b9['src']],_0x4d0cb5['_volume']=void 0x0!==_0x8757b9['volume']?_0x8757b9['volume']:0x1,_0x4d0cb5['_xhr']={
'method':_0x8757b9['xhr']&&_0x8757b9['xhr']['method']?_0x8757b9['xhr']['method']:'GET','headers':_0x8757b9['xhr']&&_0x8757b9['xhr']['headers']?_0x8757b9['xhr']['headers']:null,'withCredentials':_0x8757b9['xhr']&&_0x8757b9['xhr']['withCredentials']?_0x8757b9['xhr']['withCredentials']:!0x1
},_0x4d0cb5['_duration']=0x0,_0x4d0cb5['_state']='unloaded',_0x4d0cb5['_sounds']=[],_0x4d0cb5['_endTimers']={

},_0x4d0cb5['_queue']=[],_0x4d0cb5['_playLock']=!0x1,_0x4d0cb5['_onend']=_0x8757b9['onend']?[{
'fn':_0x8757b9['onend']
}]:[],_0x4d0cb5['_onfade']=_0x8757b9['onfade']?[{
'fn':_0x8757b9['onfade']
}]:[],_0x4d0cb5['_onload']=_0x8757b9['onload']?[{
'fn':_0x8757b9['onload']
}]:[],_0x4d0cb5['_onloaderror']=_0x8757b9['onloaderror']?[{
'fn':_0x8757b9['onloaderror']
}]:[],_0x4d0cb5['_onplayerror']=_0x8757b9['onplayerror']?[{
'fn':_0x8757b9['onplayerror']
}]:[],_0x4d0cb5['_onpause']=_0x8757b9['onpause']?[{
'fn':_0x8757b9['onpause']
}]:[],_0x4d0cb5['_onplay']=_0x8757b9['onplay']?[{
'fn':_0x8757b9['onplay']
}]:[],_0x4d0cb5['_onstop']=_0x8757b9['onstop']?[{
'fn':_0x8757b9['onstop']
}]:[],_0x4d0cb5['_onmute']=_0x8757b9['onmute']?[{
'fn':_0x8757b9['onmute']
}]:[],_0x4d0cb5['_onvolume']=_0x8757b9['onvolume']?[{
'fn':_0x8757b9['onvolume']
}]:[],_0x4d0cb5['_onrate']=_0x8757b9['onrate']?[{
'fn':_0x8757b9['onrate']
}]:[],_0x4d0cb5['_onseek']=_0x8757b9['onseek']?[{
'fn':_0x8757b9['onseek']
}]:[],_0x4d0cb5['_onunlock']=_0x8757b9['onunlock']?[{
'fn':_0x8757b9['onunlock']
}]:[],_0x4d0cb5['_onresume']=[],_0x4d0cb5['_webAudio']=_0x3e70cc['usingWebAudio']&&!_0x4d0cb5['_html5'],'undefined'!==typeof _0x3e70cc['ctx']&&_0x3e70cc['ctx']&&_0x3e70cc['autoUnlock']&&_0x3e70cc['_unlockAudio'](),_0x3e70cc['_howls']['push'](_0x4d0cb5),_0x4d0cb5['_autoplay']&&_0x4d0cb5['_queue']['push']({
'event':'play','action':function(){
_0x4d0cb5['play']();

}
}),_0x4d0cb5['_preload']&&'none'!==_0x4d0cb5['_preload']&&_0x4d0cb5['load'](),_0x4d0cb5;

},'load':function(){
var _0x1b5b32=null;
if(_0x3e70cc['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x1c8730=0x0;
_0x1c8730<this['_src']['length'];
_0x1c8730++){
var _0x13ee43,_0x587335;
if(this['_format']&&this['_format'][_0x1c8730])_0x13ee43=this['_format'][_0x1c8730];
else{
_0x587335=this['_src'][_0x1c8730];
if('string'!==typeof _0x587335){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x13ee43=/^data:audio\/([^;
,]+);
/i['exec'](_0x587335))||(_0x13ee43=/\.([^.]+)$/['exec'](_0x587335['split']('?',0x1)[0x0])),_0x13ee43&&(_0x13ee43=_0x13ee43[0x1]['toLowerCase']());

}_0x13ee43||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x13ee43&&_0x3e70cc['codecs'](_0x13ee43)){
_0x1b5b32=this['_src'][_0x1c8730];
break;

}
}if(_0x1b5b32){
this['_src']=_0x1b5b32,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x1b5b32['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x58a5ee(this);
if(this['_webAudio']){
var _0x5bb479=this,_0x48f60a=_0x5bb479['_src'];
if(_0x5b8379[_0x48f60a])_0x5bb479['_duration']=_0x5b8379[_0x48f60a]['duration'],_0x2634db(_0x5bb479);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x48f60a)){
_0x1b5b32=atob(_0x48f60a['split'](',')[0x1]),_0x1c8730=new Uint8Array(_0x1b5b32['length']);
for(_0x13ee43=0x0;
_0x13ee43<_0x1b5b32['length'];
++_0x13ee43)_0x1c8730[_0x13ee43]=_0x1b5b32['charCodeAt'](_0x13ee43);
_0x639d2d(_0x1c8730['buffer'],_0x5bb479);

}else{
var _0x3c540e=new XMLHttpRequest();
_0x3c540e['open'](_0x5bb479['_xhr']['method'],_0x48f60a,!0x0),_0x3c540e['withCredentials']=_0x5bb479['_xhr']['withCredentials'],_0x3c540e['responseType']='arraybuffer',_0x5bb479['_xhr']['headers']&&Object['keys'](_0x5bb479['_xhr']['headers'])['forEach'](function(_0x5d1532){
_0x3c540e['setRequestHeader'](_0x5d1532,_0x5bb479['_xhr']['headers'][_0x5d1532]);

}),_0x3c540e['onload']=function(){
var _0x3a7de9=(_0x3c540e['status']+'')[0x0];
'0'!==_0x3a7de9&&'2'!==_0x3a7de9&&'3'!==_0x3a7de9?_0x5bb479['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x3c540e['status']+'.'):_0x639d2d(_0x3c540e['response'],_0x5bb479);

},_0x3c540e['onerror']=function(){
_0x5bb479['_webAudio']&&(_0x5bb479['_html5']=!0x0,_0x5bb479['_webAudio']=!0x1,_0x5bb479['_sounds']=[],delete _0x5b8379[_0x48f60a],_0x5bb479['load']());

};
try{
_0x3c540e['send']();

}catch(_0x45982f){
_0x3c540e['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x1786f8,_0x3a2cae){
var _0x1adbdb=this,_0x451a83=null;
if('number'===typeof _0x1786f8)_0x451a83=_0x1786f8,_0x1786f8=null;
else{
if('string'===typeof _0x1786f8&&'loaded'===_0x1adbdb['_state']&&!_0x1adbdb['_sprite'][_0x1786f8])return null;
if('undefined'===typeof _0x1786f8&&(_0x1786f8='__default',!_0x1adbdb['_playLock'])){
for(var _0x4fa9ad=0x0,_0x5b780a=0x0;
_0x5b780a<_0x1adbdb['_sounds']['length'];
_0x5b780a++)_0x1adbdb['_sounds'][_0x5b780a]['_paused']&&!_0x1adbdb['_sounds'][_0x5b780a]['_ended']&&(_0x4fa9ad++,_0x451a83=_0x1adbdb['_sounds'][_0x5b780a]['_id']);
0x1===_0x4fa9ad?_0x1786f8=null:_0x451a83=null;

}
}var _0x496d5d=_0x451a83?_0x1adbdb['_soundById'](_0x451a83):_0x1adbdb['_inactiveSound']();
if(!_0x496d5d)return null;
_0x451a83&&!_0x1786f8&&(_0x1786f8=_0x496d5d['_sprite']||'__default');
if('loaded'!==_0x1adbdb['_state']){
_0x496d5d['_sprite']=_0x1786f8,_0x496d5d['_ended']=!0x1;
var _0x3e46f6=_0x496d5d['_id'];
return _0x1adbdb['_queue']['push']({
'event':'play','action':function(){
_0x1adbdb['play'](_0x3e46f6);

}
}),_0x3e46f6;

}if(_0x451a83&&!_0x496d5d['_paused'])return _0x3a2cae||_0x1adbdb['_loadQueue']('play'),_0x496d5d['_id'];
_0x1adbdb['_webAudio']&&_0x3e70cc['_autoResume']();
var _0x150837=Math['max'](0x0,0x0<_0x496d5d['_seek']?_0x496d5d['_seek']:_0x1adbdb['_sprite'][_0x1786f8][0x0]/0x3e8),_0x57ea89=Math['max'](0x0,(_0x1adbdb['_sprite'][_0x1786f8][0x0]+_0x1adbdb['_sprite'][_0x1786f8][0x1])/0x3e8-_0x150837),_0x2a6ef9=0x3e8*_0x57ea89/Math['abs'](_0x496d5d['_rate']),_0x44ef3e=_0x1adbdb['_sprite'][_0x1786f8][0x0]/0x3e8,_0xd92fe=(_0x1adbdb['_sprite'][_0x1786f8][0x0]+_0x1adbdb['_sprite'][_0x1786f8][0x1])/0x3e8;
_0x496d5d['_sprite']=_0x1786f8,_0x496d5d['_ended']=!0x1;
var _0x5d7ad1=function(){
_0x496d5d['_paused']=!0x1,_0x496d5d['_seek']=_0x150837,_0x496d5d['_start']=_0x44ef3e,_0x496d5d['_stop']=_0xd92fe,_0x496d5d['_loop']=!(!_0x496d5d['_loop']&&!_0x1adbdb['_sprite'][_0x1786f8][0x2]);

};
if(_0x150837>=_0xd92fe)_0x1adbdb['_ended'](_0x496d5d);
else{
var _0x41019e=_0x496d5d['_node'];
if(_0x1adbdb['_webAudio'])_0x451a83=function(){
_0x1adbdb['_playLock']=!0x1,_0x5d7ad1(),_0x1adbdb['_refreshBuffer'](_0x496d5d),_0x41019e['gain']['setValueAtTime'](_0x496d5d['_muted']||_0x1adbdb['_muted']?0x0:_0x496d5d['_volume'],_0x3e70cc['ctx']['currentTime']),_0x496d5d['_playStart']=_0x3e70cc['ctx']['currentTime'],'undefined'===typeof _0x41019e['bufferSource']['start']?_0x496d5d['_loop']?_0x41019e['bufferSource']['noteGrainOn'](0x0,_0x150837,0x15180):_0x41019e['bufferSource']['noteGrainOn'](0x0,_0x150837,_0x57ea89):_0x496d5d['_loop']?_0x41019e['bufferSource']['start'](0x0,_0x150837,0x15180):_0x41019e['bufferSource']['start'](0x0,_0x150837,_0x57ea89),Infinity!==_0x2a6ef9&&(_0x1adbdb['_endTimers'][_0x496d5d['_id']]=setTimeout(_0x1adbdb['_ended']['bind'](_0x1adbdb,_0x496d5d),_0x2a6ef9)),_0x3a2cae||setTimeout(function(){
_0x1adbdb['_emit']('play',_0x496d5d['_id']),_0x1adbdb['_loadQueue']();

},0x0);

},'running'===_0x3e70cc['state']&&'interrupted'!==_0x3e70cc['ctx']['state']?_0x451a83():(_0x1adbdb['_playLock']=!0x0,_0x1adbdb['once']('resume',_0x451a83),_0x1adbdb['_clearTimer'](_0x496d5d['_id']));
else{
var _0x1b7940=function(){
_0x41019e['currentTime']=_0x150837,_0x41019e['muted']=_0x496d5d['_muted']||_0x1adbdb['_muted']||_0x3e70cc['_muted']||_0x41019e['muted'],_0x41019e['volume']=_0x496d5d['_volume']*_0x3e70cc['volume'](),_0x41019e['playbackRate']=_0x496d5d['_rate'];
try{
var _0x4cf98d=_0x41019e['play']();
_0x4cf98d&&'undefined'!==typeof Promise&&(_0x4cf98d instanceof Promise||'function'===typeof _0x4cf98d['then'])?(_0x1adbdb['_playLock']=!0x0,_0x5d7ad1(),_0x4cf98d['then'](function(){
_0x1adbdb['_playLock']=!0x1,_0x41019e['_unlocked']=!0x0,_0x3a2cae||(_0x1adbdb['_emit']('play',_0x496d5d['_id']),_0x1adbdb['_loadQueue']());

})['catch'](function(){
_0x1adbdb['_playLock']=!0x1,_0x1adbdb['_emit']('playerror',_0x496d5d['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x496d5d['_ended']=!0x0,_0x496d5d['_paused']=!0x0;

})):_0x3a2cae||(_0x1adbdb['_playLock']=!0x1,_0x5d7ad1(),_0x1adbdb['_emit']('play',_0x496d5d['_id']),_0x1adbdb['_loadQueue']()),_0x41019e['playbackRate']=_0x496d5d['_rate'],_0x41019e['paused']?_0x1adbdb['_emit']('playerror',_0x496d5d['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x1786f8||_0x496d5d['_loop']?_0x1adbdb['_endTimers'][_0x496d5d['_id']]=setTimeout(_0x1adbdb['_ended']['bind'](_0x1adbdb,_0x496d5d),_0x2a6ef9):(_0x1adbdb['_endTimers'][_0x496d5d['_id']]=function(){
_0x1adbdb['_ended'](_0x496d5d),_0x41019e['removeEventListener']('ended',_0x1adbdb['_endTimers'][_0x496d5d['_id']],!0x1);

},_0x41019e['addEventListener']('ended',_0x1adbdb['_endTimers'][_0x496d5d['_id']],!0x1));

}catch(_0x3219c6){
_0x1adbdb['_emit']('playerror',_0x496d5d['_id'],_0x3219c6);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x41019e['src']&&(_0x41019e['src']=_0x1adbdb['_src'],_0x41019e['load']()),_0x451a83=window&&window['ejecta']||!_0x41019e['readyState']&&_0x3e70cc['_navigator']['isCocoonJS'];
if(0x3<=_0x41019e['readyState']||_0x451a83)_0x1b7940();
else{
_0x1adbdb['_playLock']=!0x0;
var _0x234c3f=function(){
_0x1b7940(),_0x41019e['removeEventListener'](_0x3e70cc['_canPlayEvent'],_0x234c3f,!0x1);

};
_0x41019e['addEventListener'](_0x3e70cc['_canPlayEvent'],_0x234c3f,!0x1),_0x1adbdb['_clearTimer'](_0x496d5d['_id']);

}
}return _0x496d5d['_id'];

}
},'pause':function(_0xd0e893,_0xf97faa){
var _0x2a66d1=this;
if('loaded'!==_0x2a66d1['_state']||_0x2a66d1['_playLock'])return _0x2a66d1['_queue']['push']({
'event':'pause','action':function(){
_0x2a66d1['pause'](_0xd0e893);

}
}),_0x2a66d1;
for(var _0x55439c=_0x2a66d1['_getSoundIds'](_0xd0e893),_0x16d3e6=0x0;
_0x16d3e6<_0x55439c['length'];
_0x16d3e6++){
_0x2a66d1['_clearTimer'](_0x55439c[_0x16d3e6]);
var _0x2896fa=_0x2a66d1['_soundById'](_0x55439c[_0x16d3e6]);
if(_0x2896fa&&!_0x2896fa['_paused']&&(_0x2896fa['_seek']=_0x2a66d1['seek'](_0x55439c[_0x16d3e6]),_0x2896fa['_rateSeek']=0x0,_0x2896fa['_paused']=!0x0,_0x2a66d1['_stopFade'](_0x55439c[_0x16d3e6]),_0x2896fa['_node'])){
if(_0x2a66d1['_webAudio']){
if(!_0x2896fa['_node']['bufferSource'])continue;
'undefined'===typeof _0x2896fa['_node']['bufferSource']['stop']?_0x2896fa['_node']['bufferSource']['noteOff'](0x0):_0x2896fa['_node']['bufferSource']['stop'](0x0),_0x2a66d1['_cleanBuffer'](_0x2896fa['_node']);

}else(!isNaN(_0x2896fa['_node']['duration'])||Infinity===_0x2896fa['_node']['duration'])&&_0x2896fa['_node']['pause']();

}_0xf97faa||_0x2a66d1['_emit']('pause',_0x2896fa?_0x2896fa['_id']:null);

}return _0x2a66d1;

},'stop':function(_0x3623b8,_0x220fcf){
var _0x4e8b37=this;
if('loaded'!==_0x4e8b37['_state']||_0x4e8b37['_playLock'])return _0x4e8b37['_queue']['push']({
'event':'stop','action':function(){
_0x4e8b37['stop'](_0x3623b8);

}
}),_0x4e8b37;
for(var _0x12bfc5=_0x4e8b37['_getSoundIds'](_0x3623b8),_0x4d285e=0x0;
_0x4d285e<_0x12bfc5['length'];
_0x4d285e++){
_0x4e8b37['_clearTimer'](_0x12bfc5[_0x4d285e]);
var _0x497b88=_0x4e8b37['_soundById'](_0x12bfc5[_0x4d285e]);
if(_0x497b88){
_0x497b88['_seek']=_0x497b88['_start']||0x0,_0x497b88['_rateSeek']=0x0,_0x497b88['_paused']=!0x0,_0x497b88['_ended']=!0x0,_0x4e8b37['_stopFade'](_0x12bfc5[_0x4d285e]);
if(_0x497b88['_node']){
if(_0x4e8b37['_webAudio'])_0x497b88['_node']['bufferSource']&&('undefined'===typeof _0x497b88['_node']['bufferSource']['stop']?_0x497b88['_node']['bufferSource']['noteOff'](0x0):_0x497b88['_node']['bufferSource']['stop'](0x0),_0x4e8b37['_cleanBuffer'](_0x497b88['_node']));
else{
if(!isNaN(_0x497b88['_node']['duration'])||Infinity===_0x497b88['_node']['duration'])_0x497b88['_node']['currentTime']=_0x497b88['_start']||0x0,_0x497b88['_node']['pause'](),Infinity===_0x497b88['_node']['duration']&&_0x4e8b37['_clearSound'](_0x497b88['_node']);

}
}_0x220fcf||_0x4e8b37['_emit']('stop',_0x497b88['_id']);

}
}return _0x4e8b37;

},'mute':function(_0x1d3ab3,_0x25ca3f){
var _0x2a2f82=this;
if('loaded'!==_0x2a2f82['_state']||_0x2a2f82['_playLock'])return _0x2a2f82['_queue']['push']({
'event':'mute','action':function(){
_0x2a2f82['mute'](_0x1d3ab3,_0x25ca3f);

}
}),_0x2a2f82;
if('undefined'===typeof _0x25ca3f){
if('boolean'===typeof _0x1d3ab3)_0x2a2f82['_muted']=_0x1d3ab3;
else return _0x2a2f82['_muted'];

}for(var _0x5167bc=_0x2a2f82['_getSoundIds'](_0x25ca3f),_0x259d4a=0x0;
_0x259d4a<_0x5167bc['length'];
_0x259d4a++){
var _0x1e05c9=_0x2a2f82['_soundById'](_0x5167bc[_0x259d4a]);
_0x1e05c9&&(_0x1e05c9['_muted']=_0x1d3ab3,_0x1e05c9['_interval']&&_0x2a2f82['_stopFade'](_0x1e05c9['_id']),_0x2a2f82['_webAudio']&&_0x1e05c9['_node']?_0x1e05c9['_node']['gain']['setValueAtTime'](_0x1d3ab3?0x0:_0x1e05c9['_volume'],_0x3e70cc['ctx']['currentTime']):_0x1e05c9['_node']&&(_0x1e05c9['_node']['muted']=_0x3e70cc['_muted']?!0x0:_0x1d3ab3),_0x2a2f82['_emit']('mute',_0x1e05c9['_id']));

}return _0x2a2f82;

},'volume':function(){
var _0x2cc519=this,_0x165c2c=arguments,_0x281bc9,_0x3e1f5b;
if(0x0===_0x165c2c['length'])return _0x2cc519['_volume'];
0x1===_0x165c2c['length']||0x2===_0x165c2c['length']&&'undefined'===typeof _0x165c2c[0x1]?0x0<=_0x2cc519['_getSoundIds']()['indexOf'](_0x165c2c[0x0])?_0x3e1f5b=parseInt(_0x165c2c[0x0],0xa):_0x281bc9=parseFloat(_0x165c2c[0x0]):0x2<=_0x165c2c['length']&&(_0x281bc9=parseFloat(_0x165c2c[0x0]),_0x3e1f5b=parseInt(_0x165c2c[0x1],0xa));
var _0x3677ba;
if('undefined'!==typeof _0x281bc9&&0x0<=_0x281bc9&&0x1>=_0x281bc9){
if('loaded'!==_0x2cc519['_state']||_0x2cc519['_playLock'])return _0x2cc519['_queue']['push']({
'event':'volume','action':function(){
_0x2cc519['volume']['apply'](_0x2cc519,_0x165c2c);

}
}),_0x2cc519;
'undefined'===typeof _0x3e1f5b&&(_0x2cc519['_volume']=_0x281bc9),_0x3e1f5b=_0x2cc519['_getSoundIds'](_0x3e1f5b);
for(var _0x40364e=0x0;
_0x40364e<_0x3e1f5b['length'];
_0x40364e++)if(_0x3677ba=_0x2cc519['_soundById'](_0x3e1f5b[_0x40364e]))_0x3677ba['_volume']=_0x281bc9,_0x165c2c[0x2]||_0x2cc519['_stopFade'](_0x3e1f5b[_0x40364e]),_0x2cc519['_webAudio']&&_0x3677ba['_node']&&!_0x3677ba['_muted']?_0x3677ba['_node']['gain']['setValueAtTime'](_0x281bc9,_0x3e70cc['ctx']['currentTime']):_0x3677ba['_node']&&!_0x3677ba['_muted']&&(_0x3677ba['_node']['volume']=_0x281bc9*_0x3e70cc['volume']()),_0x2cc519['_emit']('volume',_0x3677ba['_id']);

}else return(_0x3677ba=_0x3e1f5b?_0x2cc519['_soundById'](_0x3e1f5b):_0x2cc519['_sounds'][0x0])?_0x3677ba['_volume']:0x0;
return _0x2cc519;

},'fade':function(_0x3d7158,_0x3dad5a,_0x401e02,_0xedafe1){
var _0x401420=this;
if('loaded'!==_0x401420['_state']||_0x401420['_playLock'])return _0x401420['_queue']['push']({
'event':'fade','action':function(){
_0x401420['fade'](_0x3d7158,_0x3dad5a,_0x401e02,_0xedafe1);

}
}),_0x401420;
_0x3d7158=Math['min'](Math['max'](0x0,parseFloat(_0x3d7158)),0x1),_0x3dad5a=Math['min'](Math['max'](0x0,parseFloat(_0x3dad5a)),0x1),_0x401e02=parseFloat(_0x401e02),_0x401420['volume'](_0x3d7158,_0xedafe1);
for(var _0x491c16=_0x401420['_getSoundIds'](_0xedafe1),_0x12d6e3=0x0;
_0x12d6e3<_0x491c16['length'];
_0x12d6e3++){
var _0x367f2a=_0x401420['_soundById'](_0x491c16[_0x12d6e3]);
if(_0x367f2a){
_0xedafe1||_0x401420['_stopFade'](_0x491c16[_0x12d6e3]);
if(_0x401420['_webAudio']&&!_0x367f2a['_muted']){
var _0x40bf9b=_0x3e70cc['ctx']['currentTime'],_0x2f3500=_0x40bf9b+_0x401e02/0x3e8;
_0x367f2a['_volume']=_0x3d7158,_0x367f2a['_node']['gain']['setValueAtTime'](_0x3d7158,_0x40bf9b),_0x367f2a['_node']['gain']['linearRampToValueAtTime'](_0x3dad5a,_0x2f3500);

}_0x401420['_startFadeInterval'](_0x367f2a,_0x3d7158,_0x3dad5a,_0x401e02,_0x491c16[_0x12d6e3],'undefined'===typeof _0xedafe1);

}
}return _0x401420;

},'_startFadeInterval':function(_0x2f743b,_0x5d37c7,_0x36c068,_0x449e8d,_0x59cff1,_0x501ef5){
var _0x2b0cfb=this,_0x18e02c=_0x5d37c7,_0x59dde3=_0x36c068-_0x5d37c7;
_0x59cff1=Math['abs'](_0x59dde3/0.01),_0x59cff1=Math['max'](0x4,0x0<_0x59cff1?_0x449e8d/_0x59cff1:_0x449e8d);
var _0x13a1f9=Date['now']();
_0x2f743b['_fadeTo']=_0x36c068,_0x2f743b['_interval']=setInterval(function(){
var _0x56093e=(Date['now']()-_0x13a1f9)/_0x449e8d;
_0x13a1f9=Date['now'](),_0x18e02c+=_0x59dde3*_0x56093e,_0x18e02c=0x0>_0x59dde3?Math['max'](_0x36c068,_0x18e02c):Math['min'](_0x36c068,_0x18e02c),_0x18e02c=Math['round'](0x64*_0x18e02c)/0x64,_0x2b0cfb['_webAudio']?_0x2f743b['_volume']=_0x18e02c:_0x2b0cfb['volume'](_0x18e02c,_0x2f743b['_id'],!0x0),_0x501ef5&&(_0x2b0cfb['_volume']=_0x18e02c);
if(_0x36c068<_0x5d37c7&&_0x18e02c<=_0x36c068||_0x36c068>_0x5d37c7&&_0x18e02c>=_0x36c068)clearInterval(_0x2f743b['_interval']),_0x2f743b['_interval']=null,_0x2f743b['_fadeTo']=null,_0x2b0cfb['volume'](_0x36c068,_0x2f743b['_id']),_0x2b0cfb['_emit']('fade',_0x2f743b['_id']);

},_0x59cff1);

},'_stopFade':function(_0x58443a){
var _0x548164=this['_soundById'](_0x58443a);
return _0x548164&&_0x548164['_interval']&&(this['_webAudio']&&_0x548164['_node']['gain']['cancelScheduledValues'](_0x3e70cc['ctx']['currentTime']),clearInterval(_0x548164['_interval']),_0x548164['_interval']=null,this['volume'](_0x548164['_fadeTo'],_0x58443a),_0x548164['_fadeTo']=null,this['_emit']('fade',_0x58443a)),this;

},'loop':function(){
var _0x268353=arguments,_0x345611,_0x14e778;
if(0x0===_0x268353['length'])return this['_loop'];
if(0x1===_0x268353['length']){
if('boolean'===typeof _0x268353[0x0])this['_loop']=_0x345611=_0x268353[0x0];
else return(_0x268353=this['_soundById'](parseInt(_0x268353[0x0],0xa)))?_0x268353['_loop']:!0x1;

}else 0x2===_0x268353['length']&&(_0x345611=_0x268353[0x0],_0x14e778=parseInt(_0x268353[0x1],0xa));
_0x14e778=this['_getSoundIds'](_0x14e778);
for(var _0xccf78c=0x0;
_0xccf78c<_0x14e778['length'];
_0xccf78c++)if(_0x268353=this['_soundById'](_0x14e778[_0xccf78c])){
if(_0x268353['_loop']=_0x345611,this['_webAudio']&&_0x268353['_node']&&_0x268353['_node']['bufferSource']&&(_0x268353['_node']['bufferSource']['loop']=_0x345611))_0x268353['_node']['bufferSource']['loopStart']=_0x268353['_start']||0x0,_0x268353['_node']['bufferSource']['loopEnd']=_0x268353['_stop'];

}return this;

},'rate':function(){
var _0x269a7c=this,_0x10defe=arguments,_0x2bffce,_0x500ae8;
0x0===_0x10defe['length']?_0x500ae8=_0x269a7c['_sounds'][0x0]['_id']:0x1===_0x10defe['length']?0x0<=_0x269a7c['_getSoundIds']()['indexOf'](_0x10defe[0x0])?_0x500ae8=parseInt(_0x10defe[0x0],0xa):_0x2bffce=parseFloat(_0x10defe[0x0]):0x2===_0x10defe['length']&&(_0x2bffce=parseFloat(_0x10defe[0x0]),_0x500ae8=parseInt(_0x10defe[0x1],0xa));
var _0x4c0840;
if('number'===typeof _0x2bffce){
if('loaded'!==_0x269a7c['_state']||_0x269a7c['_playLock'])return _0x269a7c['_queue']['push']({
'event':'rate','action':function(){
_0x269a7c['rate']['apply'](_0x269a7c,_0x10defe);

}
}),_0x269a7c;
'undefined'===typeof _0x500ae8&&(_0x269a7c['_rate']=_0x2bffce),_0x500ae8=_0x269a7c['_getSoundIds'](_0x500ae8);
for(var _0x5f12b8=0x0;
_0x5f12b8<_0x500ae8['length'];
_0x5f12b8++)if(_0x4c0840=_0x269a7c['_soundById'](_0x500ae8[_0x5f12b8])){
_0x269a7c['playing'](_0x500ae8[_0x5f12b8])&&(_0x4c0840['_rateSeek']=_0x269a7c['seek'](_0x500ae8[_0x5f12b8]),_0x4c0840['_playStart']=_0x269a7c['_webAudio']?_0x3e70cc['ctx']['currentTime']:_0x4c0840['_playStart']),_0x4c0840['_rate']=_0x2bffce,_0x269a7c['_webAudio']&&_0x4c0840['_node']&&_0x4c0840['_node']['bufferSource']?_0x4c0840['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x2bffce,_0x3e70cc['ctx']['currentTime']):_0x4c0840['_node']&&(_0x4c0840['_node']['playbackRate']=_0x2bffce);
var _0x3b997a=_0x269a7c['seek'](_0x500ae8[_0x5f12b8]),_0x3b997a=0x3e8*((_0x269a7c['_sprite'][_0x4c0840['_sprite']][0x0]+_0x269a7c['_sprite'][_0x4c0840['_sprite']][0x1])/0x3e8-_0x3b997a)/Math['abs'](_0x4c0840['_rate']);
if(_0x269a7c['_endTimers'][_0x500ae8[_0x5f12b8]]||!_0x4c0840['_paused'])_0x269a7c['_clearTimer'](_0x500ae8[_0x5f12b8]),_0x269a7c['_endTimers'][_0x500ae8[_0x5f12b8]]=setTimeout(_0x269a7c['_ended']['bind'](_0x269a7c,_0x4c0840),_0x3b997a);
_0x269a7c['_emit']('rate',_0x4c0840['_id']);

}
}else return(_0x4c0840=_0x269a7c['_soundById'](_0x500ae8))?_0x4c0840['_rate']:_0x269a7c['_rate'];
return _0x269a7c;

},'seek':function(){
var _0x34d441=this,_0x1e3dd9=arguments,_0x44a482,_0x595a5a;
0x0===_0x1e3dd9['length']?_0x595a5a=_0x34d441['_sounds'][0x0]['_id']:0x1===_0x1e3dd9['length']?0x0<=_0x34d441['_getSoundIds']()['indexOf'](_0x1e3dd9[0x0])?_0x595a5a=parseInt(_0x1e3dd9[0x0],0xa):_0x34d441['_sounds']['length']&&(_0x595a5a=_0x34d441['_sounds'][0x0]['_id'],_0x44a482=parseFloat(_0x1e3dd9[0x0])):0x2===_0x1e3dd9['length']&&(_0x44a482=parseFloat(_0x1e3dd9[0x0]),_0x595a5a=parseInt(_0x1e3dd9[0x1],0xa));
if('undefined'===typeof _0x595a5a)return _0x34d441;
if('loaded'!==_0x34d441['_state']||_0x34d441['_playLock'])return _0x34d441['_queue']['push']({
'event':'seek','action':function(){
_0x34d441['seek']['apply'](_0x34d441,_0x1e3dd9);

}
}),_0x34d441;
var _0x476987=_0x34d441['_soundById'](_0x595a5a);
if(_0x476987){
if('number'===typeof _0x44a482&&0x0<=_0x44a482){
var _0x3a6184=_0x34d441['playing'](_0x595a5a);
_0x3a6184&&_0x34d441['pause'](_0x595a5a,!0x0),_0x476987['_seek']=_0x44a482,_0x476987['_ended']=!0x1,_0x34d441['_clearTimer'](_0x595a5a),!_0x34d441['_webAudio']&&_0x476987['_node']&&!isNaN(_0x476987['_node']['duration'])&&(_0x476987['_node']['currentTime']=_0x44a482);
var _0x422906=function(){
_0x34d441['_emit']('seek',_0x595a5a),_0x3a6184&&_0x34d441['play'](_0x595a5a,!0x0);

};
if(_0x3a6184&&!_0x34d441['_webAudio']){
var _0x5df40c=function(){
_0x34d441['_playLock']?setTimeout(_0x5df40c,0x0):_0x422906();

};
setTimeout(_0x5df40c,0x0);

}else _0x422906();

}else return _0x34d441['_webAudio']?(_0x44a482=_0x34d441['playing'](_0x595a5a)?_0x3e70cc['ctx']['currentTime']-_0x476987['_playStart']:0x0,_0x476987['_seek']+((_0x476987['_rateSeek']?_0x476987['_rateSeek']-_0x476987['_seek']:0x0)+_0x44a482*Math['abs'](_0x476987['_rate']))):_0x476987['_node']['currentTime'];

}return _0x34d441;

},'playing':function(_0x39fa54){
if('number'===typeof _0x39fa54)return(_0x39fa54=this['_soundById'](_0x39fa54))?!_0x39fa54['_paused']:!0x1;
for(_0x39fa54=0x0;
_0x39fa54<this['_sounds']['length'];
_0x39fa54++)if(!this['_sounds'][_0x39fa54]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x585c08){
var _0x567613=this['_duration'];
return(_0x585c08=this['_soundById'](_0x585c08))&&(_0x567613=this['_sprite'][_0x585c08['_sprite']][0x1]/0x3e8),_0x567613;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x36f0c2=this['_sounds'],_0x11e472=0x0;
_0x11e472<_0x36f0c2['length'];
_0x11e472++)_0x36f0c2[_0x11e472]['_paused']||this['stop'](_0x36f0c2[_0x11e472]['_id']),this['_webAudio']||(this['_clearSound'](_0x36f0c2[_0x11e472]['_node']),_0x36f0c2[_0x11e472]['_node']['removeEventListener']('error',_0x36f0c2[_0x11e472]['_errorFn'],!0x1),_0x36f0c2[_0x11e472]['_node']['removeEventListener'](_0x3e70cc['_canPlayEvent'],_0x36f0c2[_0x11e472]['_loadFn'],!0x1),_0x3e70cc['_releaseHtml5Audio'](_0x36f0c2[_0x11e472]['_node'])),delete _0x36f0c2[_0x11e472]['_node'],this['_clearTimer'](_0x36f0c2[_0x11e472]['_id']);
_0x11e472=_0x3e70cc['_howls']['indexOf'](this),0x0<=_0x11e472&&_0x3e70cc['_howls']['splice'](_0x11e472,0x1),_0x36f0c2=!0x0;
for(_0x11e472=0x0;
_0x11e472<_0x3e70cc['_howls']['length'];
_0x11e472++)if(_0x3e70cc['_howls'][_0x11e472]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x3e70cc['_howls'][_0x11e472]['_src'])){
_0x36f0c2=!0x1;
break;

}return _0x5b8379&&_0x36f0c2&&delete _0x5b8379[this['_src']],_0x3e70cc['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0xf137ec,_0x25374f,_0xd0f93b,_0x22c009){
return _0xf137ec=this['_on'+_0xf137ec],'function'===typeof _0x25374f&&_0xf137ec['push'](_0x22c009?{
'id':_0xd0f93b,'fn':_0x25374f,'once':_0x22c009
}:{
'id':_0xd0f93b,'fn':_0x25374f
}),this;

},'off':function(_0x177187,_0x3411e3,_0x3f2970){
var _0x3c8b03=this['_on'+_0x177187],_0x403057=0x0;
'number'===typeof _0x3411e3&&(_0x3f2970=_0x3411e3,_0x3411e3=null);
if(_0x3411e3||_0x3f2970)for(_0x403057=0x0;
_0x403057<_0x3c8b03['length'];
_0x403057++){
if(_0x177187=_0x3f2970===_0x3c8b03[_0x403057]['id'],_0x3411e3===_0x3c8b03[_0x403057]['fn']&&_0x177187||!_0x3411e3&&_0x177187){
_0x3c8b03['splice'](_0x403057,0x1);
break;

}
}else{
if(_0x177187)this['_on'+_0x177187]=[];
else{
_0x3411e3=Object['keys'](this);
for(_0x403057=0x0;
_0x403057<_0x3411e3['length'];
_0x403057++)0x0===_0x3411e3[_0x403057]['indexOf']('_on')&&Array['isArray'](this[_0x3411e3[_0x403057]])&&(this[_0x3411e3[_0x403057]]=[]);

}
}return this;

},'once':function(_0x5d6b5b,_0x88a345,_0x186d33){
return this['on'](_0x5d6b5b,_0x88a345,_0x186d33,0x1),this;

},'_emit':function(_0x554a79,_0x52400c,_0x1bdcd8){
for(var _0x5653cd=this['_on'+_0x554a79],_0x21df24=_0x5653cd['length']-0x1;
0x0<=_0x21df24;
_0x21df24--)if(!_0x5653cd[_0x21df24]['id']||_0x5653cd[_0x21df24]['id']===_0x52400c||'load'===_0x554a79)setTimeout(function(_0x2572f9){
_0x2572f9['call'](this,_0x52400c,_0x1bdcd8);

}['bind'](this,_0x5653cd[_0x21df24]['fn']),0x0),_0x5653cd[_0x21df24]['once']&&this['off'](_0x554a79,_0x5653cd[_0x21df24]['fn'],_0x5653cd[_0x21df24]['id']);
return this['_loadQueue'](_0x554a79),this;

},'_loadQueue':function(_0x417411){
if(0x0<this['_queue']['length']){
var _0x1dea54=this['_queue'][0x0];
_0x1dea54['event']===_0x417411&&(this['_queue']['shift'](),this['_loadQueue']()),_0x417411||_0x1dea54['action']();

}return this;

},'_ended':function(_0x133c94){
var _0x24590a=_0x133c94['_sprite'];
if(!this['_webAudio']&&_0x133c94['_node']&&!_0x133c94['_node']['paused']&&!_0x133c94['_node']['ended']&&_0x133c94['_node']['currentTime']<_0x133c94['_stop'])return setTimeout(this['_ended']['bind'](this,_0x133c94),0x64),this;
_0x24590a=!(!_0x133c94['_loop']&&!this['_sprite'][_0x24590a][0x2]),this['_emit']('end',_0x133c94['_id']),!this['_webAudio']&&_0x24590a&&this['stop'](_0x133c94['_id'],!0x0)['play'](_0x133c94['_id']);
if(this['_webAudio']&&_0x24590a){
this['_emit']('play',_0x133c94['_id']),_0x133c94['_seek']=_0x133c94['_start']||0x0,_0x133c94['_rateSeek']=0x0,_0x133c94['_playStart']=_0x3e70cc['ctx']['currentTime'];
var _0x3d7c77=0x3e8*(_0x133c94['_stop']-_0x133c94['_start'])/Math['abs'](_0x133c94['_rate']);
this['_endTimers'][_0x133c94['_id']]=setTimeout(this['_ended']['bind'](this,_0x133c94),_0x3d7c77);

}return this['_webAudio']&&!_0x24590a&&(_0x133c94['_paused']=!0x0,_0x133c94['_ended']=!0x0,_0x133c94['_seek']=_0x133c94['_start']||0x0,_0x133c94['_rateSeek']=0x0,this['_clearTimer'](_0x133c94['_id']),this['_cleanBuffer'](_0x133c94['_node']),_0x3e70cc['_autoSuspend']()),!this['_webAudio']&&!_0x24590a&&this['stop'](_0x133c94['_id'],!0x0),this;

},'_clearTimer':function(_0x4785ab){
if(this['_endTimers'][_0x4785ab]){
if('function'!==typeof this['_endTimers'][_0x4785ab])clearTimeout(this['_endTimers'][_0x4785ab]);
else{
var _0x49c06b=this['_soundById'](_0x4785ab);
_0x49c06b&&_0x49c06b['_node']&&_0x49c06b['_node']['removeEventListener']('ended',this['_endTimers'][_0x4785ab],!0x1);

}delete this['_endTimers'][_0x4785ab];

}return this;

},'_soundById':function(_0x51b02e){
for(var _0x3e006f=0x0;
_0x3e006f<this['_sounds']['length'];
_0x3e006f++)if(_0x51b02e===this['_sounds'][_0x3e006f]['_id'])return this['_sounds'][_0x3e006f];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0xb9105e=0x0;
_0xb9105e<this['_sounds']['length'];
_0xb9105e++)if(this['_sounds'][_0xb9105e]['_ended'])return this['_sounds'][_0xb9105e]['reset']();
return new _0x58a5ee(this);

},'_drain':function(){
var _0x69925e=this['_pool'],_0xd13648=0x0,_0xf8eb18=0x0;
if(!(this['_sounds']['length']<_0x69925e)){
for(_0xf8eb18=0x0;
_0xf8eb18<this['_sounds']['length'];
_0xf8eb18++)this['_sounds'][_0xf8eb18]['_ended']&&_0xd13648++;
for(_0xf8eb18=this['_sounds']['length']-0x1;
0x0<=_0xf8eb18&&!(_0xd13648<=_0x69925e);
_0xf8eb18--)this['_sounds'][_0xf8eb18]['_ended']&&(this['_webAudio']&&this['_sounds'][_0xf8eb18]['_node']&&this['_sounds'][_0xf8eb18]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0xf8eb18,0x1),_0xd13648--);

}
},'_getSoundIds':function(_0x39c270){
if('undefined'===typeof _0x39c270){
_0x39c270=[];
for(var _0x4ee80f=0x0;
_0x4ee80f<this['_sounds']['length'];
_0x4ee80f++)_0x39c270['push'](this['_sounds'][_0x4ee80f]['_id']);
return _0x39c270;

}return[_0x39c270];

},'_refreshBuffer':function(_0x19d733){
_0x19d733['_node']['bufferSource']=_0x3e70cc['ctx']['createBufferSource'](),_0x19d733['_node']['bufferSource']['buffer']=_0x5b8379[this['_src']],_0x19d733['_panner']?_0x19d733['_node']['bufferSource']['connect'](_0x19d733['_panner']):_0x19d733['_node']['bufferSource']['connect'](_0x19d733['_node']);
if(_0x19d733['_node']['bufferSource']['loop']=_0x19d733['_loop'])_0x19d733['_node']['bufferSource']['loopStart']=_0x19d733['_start']||0x0,_0x19d733['_node']['bufferSource']['loopEnd']=_0x19d733['_stop']||0x0;
return _0x19d733['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x19d733['_rate'],_0x3e70cc['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x27b1bc){
var _0x5dc542=_0x3e70cc['_navigator']&&0x0<=_0x3e70cc['_navigator']['vendor']['indexOf']('Apple');
if(_0x3e70cc['_scratchBuffer']&&_0x27b1bc['bufferSource']&&(_0x27b1bc['bufferSource']['onended']=null,_0x27b1bc['bufferSource']['disconnect'](0x0),_0x5dc542))try{
_0x27b1bc['bufferSource']['buffer']=_0x3e70cc['_scratchBuffer'];

}catch(_0x4c1b6c){

}return _0x27b1bc['bufferSource']=null,this;

},'_clearSound':function(_0x4efeb2){
/MSIE |Trident\//['test'](_0x3e70cc['_navigator']&&_0x3e70cc['_navigator']['userAgent'])||(_0x4efeb2['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x58a5ee=function(_0x30a42d){
this['_parent']=_0x30a42d,this['init']();

};
_0x58a5ee['prototype']={
'init':function(){
var _0x5ee0c0=this['_parent'];
return this['_muted']=_0x5ee0c0['_muted'],this['_loop']=_0x5ee0c0['_loop'],this['_volume']=_0x5ee0c0['_volume'],this['_rate']=_0x5ee0c0['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x3e70cc['_counter'],_0x5ee0c0['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x53dab8=this['_parent'],_0x238ae7=_0x3e70cc['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x53dab8['_webAudio']?(this['_node']='undefined'===typeof _0x3e70cc['ctx']['createGain']?_0x3e70cc['ctx']['createGainNode']():_0x3e70cc['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x238ae7,_0x3e70cc['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x3e70cc['masterGain'])):_0x3e70cc['noAudio']||(this['_node']=_0x3e70cc['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x3e70cc['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x53dab8['_src'],this['_node']['preload']=!0x0===_0x53dab8['_preload']?'auto':_0x53dab8['_preload'],this['_node']['volume']=_0x238ae7*_0x3e70cc['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x3c1265=this['_parent'];
return this['_muted']=_0x3c1265['_muted'],this['_loop']=_0x3c1265['_loop'],this['_volume']=_0x3c1265['_volume'],this['_rate']=_0x3c1265['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x3e70cc['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x7c04cb=this['_parent'];
_0x7c04cb['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x7c04cb['_sprite'])['length']&&(_0x7c04cb['_sprite']={
'__default':[0x0,0x3e8*_0x7c04cb['_duration']]
}),'loaded'!==_0x7c04cb['_state']&&(_0x7c04cb['_state']='loaded',_0x7c04cb['_emit']('load'),_0x7c04cb['_loadQueue']()),this['_node']['removeEventListener'](_0x3e70cc['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x5b8379={

},_0x639d2d=function(_0x2bcd35,_0x445b04){
var _0x510681=function(){
_0x445b04['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x3309c5=function(_0x2f6007){
_0x2f6007&&0x0<_0x445b04['_sounds']['length']?(_0x5b8379[_0x445b04['_src']]=_0x2f6007,_0x2634db(_0x445b04,_0x2f6007)):_0x510681();

};
'undefined'!==typeof Promise&&0x1===_0x3e70cc['ctx']['decodeAudioData']['length']?_0x3e70cc['ctx']['decodeAudioData'](_0x2bcd35)['then'](_0x3309c5)['catch'](_0x510681):_0x3e70cc['ctx']['decodeAudioData'](_0x2bcd35,_0x3309c5,_0x510681);

},_0x2634db=function(_0x3d3d5f,_0x207e7b){
_0x207e7b&&!_0x3d3d5f['_duration']&&(_0x3d3d5f['_duration']=_0x207e7b['duration']),0x0===Object['keys'](_0x3d3d5f['_sprite'])['length']&&(_0x3d3d5f['_sprite']={
'__default':[0x0,0x3e8*_0x3d3d5f['_duration']]
}),'loaded'!==_0x3d3d5f['_state']&&(_0x3d3d5f['_state']='loaded',_0x3d3d5f['_emit']('load'),_0x3d3d5f['_loadQueue']());

},_0x1fc94b=function(){
if(_0x3e70cc['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x3e70cc['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x3e70cc['ctx']=new webkitAudioContext():_0x3e70cc['usingWebAudio']=!0x1;

}catch(_0x1a9f28){
_0x3e70cc['usingWebAudio']=!0x1;

}_0x3e70cc['ctx']||(_0x3e70cc['usingWebAudio']=!0x1);
var _0x4b7406=/iP(hone|od|ad)/['test'](_0x3e70cc['_navigator']&&_0x3e70cc['_navigator']['platform']),_0x26bb1d=_0x3e70cc['_navigator']&&_0x3e70cc['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x26bb1d=_0x26bb1d?parseInt(_0x26bb1d[0x1],0xa):null;
_0x4b7406&&_0x26bb1d&&0x9>_0x26bb1d&&(_0x4b7406=/safari/['test'](_0x3e70cc['_navigator']&&_0x3e70cc['_navigator']['userAgent']['toLowerCase']()),_0x3e70cc['_navigator']&&!_0x4b7406&&(_0x3e70cc['usingWebAudio']=!0x1)),_0x3e70cc['usingWebAudio']&&(_0x3e70cc['masterGain']='undefined'===typeof _0x3e70cc['ctx']['createGain']?_0x3e70cc['ctx']['createGainNode']():_0x3e70cc['ctx']['createGain'](),_0x3e70cc['masterGain']['gain']['setValueAtTime'](_0x3e70cc['_muted']?0x0:_0x3e70cc['_volume'],_0x3e70cc['ctx']['currentTime']),_0x3e70cc['masterGain']['connect'](_0x3e70cc['ctx']['destination'])),_0x3e70cc['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x3e70cc,'Howl':_0x2686ab
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x3e70cc,exports['Howl']=_0x2686ab),'undefined'!==typeof global?(global['HowlerGlobal']=_0x4d5d14,global['Howler']=_0x3e70cc,global['Howl']=_0x2686ab,global['Sound']=_0x58a5ee):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x4d5d14,window['Howler']=_0x3e70cc,window['Howl']=_0x2686ab,window['Sound']=_0x58a5ee);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x3e29cb){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x1a73e7=this['_howls']['length']-0x1;
0x0<=_0x1a73e7;
_0x1a73e7--)this['_howls'][_0x1a73e7]['stereo'](_0x3e29cb);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x221d82,_0x195531,_0x353c6b){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x195531='number'!==typeof _0x195531?this['_pos'][0x1]:_0x195531,_0x353c6b='number'!==typeof _0x353c6b?this['_pos'][0x2]:_0x353c6b;
if('number'===typeof _0x221d82)this['_pos']=[_0x221d82,_0x195531,_0x353c6b],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x46447f,_0x4221cf,_0x2690c8,_0x448cb5,_0x4b40aa,_0x388b2c){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x13b8ea=this['_orientation'];
_0x4221cf='number'!==typeof _0x4221cf?_0x13b8ea[0x1]:_0x4221cf,_0x2690c8='number'!==typeof _0x2690c8?_0x13b8ea[0x2]:_0x2690c8,_0x448cb5='number'!==typeof _0x448cb5?_0x13b8ea[0x3]:_0x448cb5,_0x4b40aa='number'!==typeof _0x4b40aa?_0x13b8ea[0x4]:_0x4b40aa,_0x388b2c='number'!==typeof _0x388b2c?_0x13b8ea[0x5]:_0x388b2c;
if('number'===typeof _0x46447f)this['_orientation']=[_0x46447f,_0x4221cf,_0x2690c8,_0x448cb5,_0x4b40aa,_0x388b2c],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x46447f,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x4221cf,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x2690c8,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x448cb5,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x4b40aa,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x388b2c,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x46447f,_0x4221cf,_0x2690c8,_0x448cb5,_0x4b40aa,_0x388b2c);
else return _0x13b8ea;
return this;

};
var _0x2210d8=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x5cb156){
return this['_orientation']=_0x5cb156['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x5cb156['stereo']||null,this['_pos']=_0x5cb156['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x5cb156['coneInnerAngle']?_0x5cb156['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x5cb156['coneOuterAngle']?_0x5cb156['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x5cb156['coneOuterGain']?_0x5cb156['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x5cb156['distanceModel']?_0x5cb156['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x5cb156['maxDistance']?_0x5cb156['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x5cb156['panningModel']?_0x5cb156['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x5cb156['refDistance']?_0x5cb156['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x5cb156['rolloffFactor']?_0x5cb156['rolloffFactor']:0x1
},this['_onstereo']=_0x5cb156['onstereo']?[{
'fn':_0x5cb156['onstereo']
}]:[],this['_onpos']=_0x5cb156['onpos']?[{
'fn':_0x5cb156['onpos']
}]:[],this['_onorientation']=_0x5cb156['onorientation']?[{
'fn':_0x5cb156['onorientation']
}]:[],_0x2210d8['call'](this,_0x5cb156);

},Howl['prototype']['stereo']=function(_0x43fea5,_0x372ae0){
var _0x2064f2=this;
if(!_0x2064f2['_webAudio'])return _0x2064f2;
if('loaded'!==_0x2064f2['_state'])return _0x2064f2['_queue']['push']({
'event':'stereo','action':function(){
_0x2064f2['stereo'](_0x43fea5,_0x372ae0);

}
}),_0x2064f2;
var _0x262eba='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x372ae0){
if('number'===typeof _0x43fea5)_0x2064f2['_stereo']=_0x43fea5,_0x2064f2['_pos']=[_0x43fea5,0x0,0x0];
else return _0x2064f2['_stereo'];

}for(var _0x29af4d=_0x2064f2['_getSoundIds'](_0x372ae0),_0x362eea=0x0;
_0x362eea<_0x29af4d['length'];
_0x362eea++){
var _0x3a4a6b=_0x2064f2['_soundById'](_0x29af4d[_0x362eea]);
if(_0x3a4a6b){
if('number'===typeof _0x43fea5)_0x3a4a6b['_stereo']=_0x43fea5,_0x3a4a6b['_pos']=[_0x43fea5,0x0,0x0],_0x3a4a6b['_node']&&(_0x3a4a6b['_pannerAttr']['panningModel']='equalpower',(!_0x3a4a6b['_panner']||!_0x3a4a6b['_panner']['pan'])&&_0x53b231(_0x3a4a6b,_0x262eba),'spatial'===_0x262eba?'undefined'!==typeof _0x3a4a6b['_panner']['positionX']?(_0x3a4a6b['_panner']['positionX']['setValueAtTime'](_0x43fea5,Howler['ctx']['currentTime']),_0x3a4a6b['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x3a4a6b['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x3a4a6b['_panner']['setPosition'](_0x43fea5,0x0,0x0):_0x3a4a6b['_panner']['pan']['setValueAtTime'](_0x43fea5,Howler['ctx']['currentTime'])),_0x2064f2['_emit']('stereo',_0x3a4a6b['_id']);
else return _0x3a4a6b['_stereo'];

}
}return _0x2064f2;

},Howl['prototype']['pos']=function(_0x54a68e,_0x4e23ca,_0x2fe805,_0x5b7af6){
var _0x1e1955=this;
if(!_0x1e1955['_webAudio'])return _0x1e1955;
if('loaded'!==_0x1e1955['_state'])return _0x1e1955['_queue']['push']({
'event':'pos','action':function(){
_0x1e1955['pos'](_0x54a68e,_0x4e23ca,_0x2fe805,_0x5b7af6);

}
}),_0x1e1955;
_0x4e23ca='number'!==typeof _0x4e23ca?0x0:_0x4e23ca,_0x2fe805='number'!==typeof _0x2fe805?-0.5:_0x2fe805;
if('undefined'===typeof _0x5b7af6){
if('number'===typeof _0x54a68e)_0x1e1955['_pos']=[_0x54a68e,_0x4e23ca,_0x2fe805];
else return _0x1e1955['_pos'];

}for(var _0x354bd3=_0x1e1955['_getSoundIds'](_0x5b7af6),_0x2f7398=0x0;
_0x2f7398<_0x354bd3['length'];
_0x2f7398++){
var _0x259fac=_0x1e1955['_soundById'](_0x354bd3[_0x2f7398]);
if(_0x259fac){
if('number'===typeof _0x54a68e)_0x259fac['_pos']=[_0x54a68e,_0x4e23ca,_0x2fe805],_0x259fac['_node']&&((!_0x259fac['_panner']||_0x259fac['_panner']['pan'])&&_0x53b231(_0x259fac,'spatial'),'undefined'!==typeof _0x259fac['_panner']['positionX']?(_0x259fac['_panner']['positionX']['setValueAtTime'](_0x54a68e,Howler['ctx']['currentTime']),_0x259fac['_panner']['positionY']['setValueAtTime'](_0x4e23ca,Howler['ctx']['currentTime']),_0x259fac['_panner']['positionZ']['setValueAtTime'](_0x2fe805,Howler['ctx']['currentTime'])):_0x259fac['_panner']['setPosition'](_0x54a68e,_0x4e23ca,_0x2fe805)),_0x1e1955['_emit']('pos',_0x259fac['_id']);
else return _0x259fac['_pos'];

}
}return _0x1e1955;

},Howl['prototype']['orientation']=function(_0x3b4b3e,_0x107879,_0x5e7b70,_0x3db7ce){
var _0xef975a=this;
if(!_0xef975a['_webAudio'])return _0xef975a;
if('loaded'!==_0xef975a['_state'])return _0xef975a['_queue']['push']({
'event':'orientation','action':function(){
_0xef975a['orientation'](_0x3b4b3e,_0x107879,_0x5e7b70,_0x3db7ce);

}
}),_0xef975a;
_0x107879='number'!==typeof _0x107879?_0xef975a['_orientation'][0x1]:_0x107879,_0x5e7b70='number'!==typeof _0x5e7b70?_0xef975a['_orientation'][0x2]:_0x5e7b70;
if('undefined'===typeof _0x3db7ce){
if('number'===typeof _0x3b4b3e)_0xef975a['_orientation']=[_0x3b4b3e,_0x107879,_0x5e7b70];
else return _0xef975a['_orientation'];

}for(var _0x453998=_0xef975a['_getSoundIds'](_0x3db7ce),_0x13b066=0x0;
_0x13b066<_0x453998['length'];
_0x13b066++){
var _0x5f4f2c=_0xef975a['_soundById'](_0x453998[_0x13b066]);
if(_0x5f4f2c){
if('number'===typeof _0x3b4b3e)_0x5f4f2c['_orientation']=[_0x3b4b3e,_0x107879,_0x5e7b70],_0x5f4f2c['_node']&&(_0x5f4f2c['_panner']||(_0x5f4f2c['_pos']||(_0x5f4f2c['_pos']=_0xef975a['_pos']||[0x0,0x0,-0.5]),_0x53b231(_0x5f4f2c,'spatial')),'undefined'!==typeof _0x5f4f2c['_panner']['orientationX']?(_0x5f4f2c['_panner']['orientationX']['setValueAtTime'](_0x3b4b3e,Howler['ctx']['currentTime']),_0x5f4f2c['_panner']['orientationY']['setValueAtTime'](_0x107879,Howler['ctx']['currentTime']),_0x5f4f2c['_panner']['orientationZ']['setValueAtTime'](_0x5e7b70,Howler['ctx']['currentTime'])):_0x5f4f2c['_panner']['setOrientation'](_0x3b4b3e,_0x107879,_0x5e7b70)),_0xef975a['_emit']('orientation',_0x5f4f2c['_id']);
else return _0x5f4f2c['_orientation'];

}
}return _0xef975a;

},Howl['prototype']['pannerAttr']=function(){
var _0x4fc0d9=arguments,_0x5a2055,_0x7546a3;
if(!this['_webAudio'])return this;
if(0x0===_0x4fc0d9['length'])return this['_pannerAttr'];
if(0x1===_0x4fc0d9['length']){
if('object'===typeof _0x4fc0d9[0x0])_0x5a2055=_0x4fc0d9[0x0],'undefined'===typeof _0x7546a3&&(_0x5a2055['pannerAttr']||(_0x5a2055['pannerAttr']={
'coneInnerAngle':_0x5a2055['coneInnerAngle'],'coneOuterAngle':_0x5a2055['coneOuterAngle'],'coneOuterGain':_0x5a2055['coneOuterGain'],'distanceModel':_0x5a2055['distanceModel'],'maxDistance':_0x5a2055['maxDistance'],'refDistance':_0x5a2055['refDistance'],'rolloffFactor':_0x5a2055['rolloffFactor'],'panningModel':_0x5a2055['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x5a2055['pannerAttr']['coneInnerAngle']?_0x5a2055['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x5a2055['pannerAttr']['coneOuterAngle']?_0x5a2055['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x5a2055['pannerAttr']['coneOuterGain']?_0x5a2055['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x5a2055['pannerAttr']['distanceModel']?_0x5a2055['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x5a2055['pannerAttr']['maxDistance']?_0x5a2055['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x5a2055['pannerAttr']['refDistance']?_0x5a2055['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x5a2055['pannerAttr']['rolloffFactor']?_0x5a2055['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x5a2055['pannerAttr']['panningModel']?_0x5a2055['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x4fc0d9=this['_soundById'](parseInt(_0x4fc0d9[0x0],0xa)))?_0x4fc0d9['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x4fc0d9['length']&&(_0x5a2055=_0x4fc0d9[0x0],_0x7546a3=parseInt(_0x4fc0d9[0x1],0xa));
_0x7546a3=this['_getSoundIds'](_0x7546a3);
for(var _0x186b15=0x0;
_0x186b15<_0x7546a3['length'];
_0x186b15++)if(_0x4fc0d9=this['_soundById'](_0x7546a3[_0x186b15])){
var _0x1c9cf1=_0x4fc0d9['_pannerAttr'],_0x1c9cf1={
'coneInnerAngle':'undefined'!==typeof _0x5a2055['coneInnerAngle']?_0x5a2055['coneInnerAngle']:_0x1c9cf1['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x5a2055['coneOuterAngle']?_0x5a2055['coneOuterAngle']:_0x1c9cf1['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x5a2055['coneOuterGain']?_0x5a2055['coneOuterGain']:_0x1c9cf1['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x5a2055['distanceModel']?_0x5a2055['distanceModel']:_0x1c9cf1['distanceModel'],'maxDistance':'undefined'!==typeof _0x5a2055['maxDistance']?_0x5a2055['maxDistance']:_0x1c9cf1['maxDistance'],'refDistance':'undefined'!==typeof _0x5a2055['refDistance']?_0x5a2055['refDistance']:_0x1c9cf1['refDistance'],'rolloffFactor':'undefined'!==typeof _0x5a2055['rolloffFactor']?_0x5a2055['rolloffFactor']:_0x1c9cf1['rolloffFactor'],'panningModel':'undefined'!==typeof _0x5a2055['panningModel']?_0x5a2055['panningModel']:_0x1c9cf1['panningModel']
},_0xb87a6d=_0x4fc0d9['_panner'];
_0xb87a6d?(_0xb87a6d['coneInnerAngle']=_0x1c9cf1['coneInnerAngle'],_0xb87a6d['coneOuterAngle']=_0x1c9cf1['coneOuterAngle'],_0xb87a6d['coneOuterGain']=_0x1c9cf1['coneOuterGain'],_0xb87a6d['distanceModel']=_0x1c9cf1['distanceModel'],_0xb87a6d['maxDistance']=_0x1c9cf1['maxDistance'],_0xb87a6d['refDistance']=_0x1c9cf1['refDistance'],_0xb87a6d['rolloffFactor']=_0x1c9cf1['rolloffFactor'],_0xb87a6d['panningModel']=_0x1c9cf1['panningModel']):(_0x4fc0d9['_pos']||(_0x4fc0d9['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x53b231(_0x4fc0d9,'spatial'));

}return this;

};
var _0x17c5c5=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x327346=this['_parent'];
this['_orientation']=_0x327346['_orientation'],this['_stereo']=_0x327346['_stereo'],this['_pos']=_0x327346['_pos'],this['_pannerAttr']=_0x327346['_pannerAttr'],_0x17c5c5['call'](this),this['_stereo']?_0x327346['stereo'](this['_stereo']):this['_pos']&&_0x327346['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x3d8dc8=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x107ff4=this['_parent'];
return this['_orientation']=_0x107ff4['_orientation'],this['_stereo']=_0x107ff4['_stereo'],this['_pos']=_0x107ff4['_pos'],this['_pannerAttr']=_0x107ff4['_pannerAttr'],this['_stereo']?_0x107ff4['stereo'](this['_stereo']):this['_pos']?_0x107ff4['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x107ff4['_refreshBuffer'](this)),_0x3d8dc8['call'](this);

};
var _0x53b231=function(_0x5b4508,_0x37a631){
'spatial'===(_0x37a631||'spatial')?(_0x5b4508['_panner']=Howler['ctx']['createPanner'](),_0x5b4508['_panner']['coneInnerAngle']=_0x5b4508['_pannerAttr']['coneInnerAngle'],_0x5b4508['_panner']['coneOuterAngle']=_0x5b4508['_pannerAttr']['coneOuterAngle'],_0x5b4508['_panner']['coneOuterGain']=_0x5b4508['_pannerAttr']['coneOuterGain'],_0x5b4508['_panner']['distanceModel']=_0x5b4508['_pannerAttr']['distanceModel'],_0x5b4508['_panner']['maxDistance']=_0x5b4508['_pannerAttr']['maxDistance'],_0x5b4508['_panner']['refDistance']=_0x5b4508['_pannerAttr']['refDistance'],_0x5b4508['_panner']['rolloffFactor']=_0x5b4508['_pannerAttr']['rolloffFactor'],_0x5b4508['_panner']['panningModel']=_0x5b4508['_pannerAttr']['panningModel'],'undefined'!==typeof _0x5b4508['_panner']['positionX']?(_0x5b4508['_panner']['positionX']['setValueAtTime'](_0x5b4508['_pos'][0x0],Howler['ctx']['currentTime']),_0x5b4508['_panner']['positionY']['setValueAtTime'](_0x5b4508['_pos'][0x1],Howler['ctx']['currentTime']),_0x5b4508['_panner']['positionZ']['setValueAtTime'](_0x5b4508['_pos'][0x2],Howler['ctx']['currentTime'])):_0x5b4508['_panner']['setPosition'](_0x5b4508['_pos'][0x0],_0x5b4508['_pos'][0x1],_0x5b4508['_pos'][0x2]),'undefined'!==typeof _0x5b4508['_panner']['orientationX']?(_0x5b4508['_panner']['orientationX']['setValueAtTime'](_0x5b4508['_orientation'][0x0],Howler['ctx']['currentTime']),_0x5b4508['_panner']['orientationY']['setValueAtTime'](_0x5b4508['_orientation'][0x1],Howler['ctx']['currentTime']),_0x5b4508['_panner']['orientationZ']['setValueAtTime'](_0x5b4508['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x5b4508['_panner']['setOrientation'](_0x5b4508['_orientation'][0x0],_0x5b4508['_orientation'][0x1],_0x5b4508['_orientation'][0x2])):(_0x5b4508['_panner']=Howler['ctx']['createStereoPanner'](),_0x5b4508['_panner']['pan']['setValueAtTime'](_0x5b4508['_stereo'],Howler['ctx']['currentTime'])),_0x5b4508['_panner']['connect'](_0x5b4508['_node']),_0x5b4508['_paused']||_0x5b4508['_parent']['pause'](_0x5b4508['_id'],!0x0)['play'](_0x5b4508['_id'],!0x0);

};

}()),!function(_0x58a3e1,_0x34dd54){
'object'==typeof exports&&'undefined'!=typeof module?_0x34dd54():'function'==typeof define&&define['amd']?define(_0x34dd54):_0x34dd54();

}(0x0,function(){
function _0x5e3304(_0xe3684){
var _0x59e170=this['constructor'];
return this['then'](function(_0x553c88){
return _0x59e170['resolve'](_0xe3684())['then'](function(){
return _0x553c88;

});

},function(_0x14efa8){
return _0x59e170['resolve'](_0xe3684())['then'](function(){
return _0x59e170['reject'](_0x14efa8);

});

});

}function _0x54a1f8(){

}function _0x5967a5(_0xd0232b){
if(!(this instanceof _0x5967a5))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0xd0232b)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0xe6d336(_0xd0232b,this);

}function _0x64a4a3(_0x467003,_0x325bd2){
for(;
0x3===_0x467003['_state'];
)_0x467003=_0x467003['_value'];
0x0!==_0x467003['_state']?(_0x467003['_handled']=!0x0,_0x5967a5['_immediateFn'](function(){
var _0x1d998c=0x1===_0x467003['_state']?_0x325bd2['onFulfilled']:_0x325bd2['onRejected'];
if(null!==_0x1d998c){
var _0x485a64;
try{
_0x485a64=_0x1d998c(_0x467003['_value']);

}catch(_0x12e7e1){
return void _0x30e93a(_0x325bd2['promise'],_0x12e7e1);

}_0x12e98d(_0x325bd2['promise'],_0x485a64);

}else(0x1===_0x467003['_state']?_0x12e98d:_0x30e93a)(_0x325bd2['promise'],_0x467003['_value']);

})):_0x467003['_deferreds']['push'](_0x325bd2);

}function _0x12e98d(_0x6a8b86,_0xdb0ac7){
try{
if(_0xdb0ac7===_0x6a8b86)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0xdb0ac7&&('object'==typeof _0xdb0ac7||'function'==typeof _0xdb0ac7)){
var _0x41d5ef=_0xdb0ac7['then'];
if(_0xdb0ac7 instanceof _0x5967a5)return _0x6a8b86['_state']=0x3,_0x6a8b86['_value']=_0xdb0ac7,void _0x3dacdf(_0x6a8b86);
if('function'==typeof _0x41d5ef)return void _0xe6d336(function(){
_0x41d5ef['apply'](_0xdb0ac7,arguments);

},_0x6a8b86);

}_0x6a8b86['_state']=0x1,_0x6a8b86['_value']=_0xdb0ac7,_0x3dacdf(_0x6a8b86);

}catch(_0x41918e){
_0x30e93a(_0x6a8b86,_0x41918e);

}
}function _0x30e93a(_0x53008c,_0x302bc2){
_0x53008c['_state']=0x2,_0x53008c['_value']=_0x302bc2,_0x3dacdf(_0x53008c);

}function _0x3dacdf(_0x52d221){
0x2===_0x52d221['_state']&&0x0===_0x52d221['_deferreds']['length']&&_0x5967a5['_immediateFn'](function(){
_0x52d221['_handled']||_0x5967a5['_unhandledRejectionFn'](_0x52d221['_value']);

});
for(var _0x2de8dc=0x0,_0x3ec9e0=_0x52d221['_deferreds']['length'];
_0x3ec9e0>_0x2de8dc;
_0x2de8dc++)_0x64a4a3(_0x52d221,_0x52d221['_deferreds'][_0x2de8dc]);
_0x52d221['_deferreds']=null;

}function _0xe6d336(_0x3bdcaa,_0x5a43fc){
var _0x10bcad=!0x1;
try{
_0x3bdcaa(function(_0x2e2a9e){
_0x10bcad||(_0x10bcad=!0x0,_0x12e98d(_0x5a43fc,_0x2e2a9e));

},function(_0x2b18f9){
_0x10bcad||(_0x10bcad=!0x0,_0x30e93a(_0x5a43fc,_0x2b18f9));

});

}catch(_0x2f70bd){
_0x10bcad||(_0x10bcad=!0x0,_0x30e93a(_0x5a43fc,_0x2f70bd));

}
}var _0x106c80=setTimeout;
_0x5967a5['prototype']['catch']=function(_0x473b96){
return this['then'](null,_0x473b96);

},_0x5967a5['prototype']['then']=function(_0x1a89a3,_0x4446ef){
var _0x240679=new this['constructor'](_0x54a1f8);
return _0x64a4a3(this,new function(_0x228dd2,_0x139847,_0x41d8ef){
this['onFulfilled']='function'==typeof _0x228dd2?_0x228dd2:null,this['onRejected']='function'==typeof _0x139847?_0x139847:null,this['promise']=_0x41d8ef;

}(_0x1a89a3,_0x4446ef,_0x240679)),_0x240679;

},_0x5967a5['prototype']['finally']=_0x5e3304,_0x5967a5['all']=function(_0x51b93b){
return new _0x5967a5(function(_0x5b2076,_0xf23038){
function _0x38b69c(_0x23f57c,_0x435174){
try{
if(_0x435174&&('object'==typeof _0x435174||'function'==typeof _0x435174)){
var _0x25e0ff=_0x435174['then'];
if('function'==typeof _0x25e0ff)return void _0x25e0ff['call'](_0x435174,function(_0x194a3f){
_0x38b69c(_0x23f57c,_0x194a3f);

},_0xf23038);

}_0x2383fa[_0x23f57c]=_0x435174,0x0==--_0x3dbcd1&&_0x5b2076(_0x2383fa);

}catch(_0x3cc5df){
_0xf23038(_0x3cc5df);

}
}if(!_0x51b93b||'undefined'==typeof _0x51b93b['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x2383fa=Array['prototype']['slice']['call'](_0x51b93b);
if(0x0===_0x2383fa['length'])return _0x5b2076([]);
for(var _0x3dbcd1=_0x2383fa['length'],_0x4d7f43=0x0;
_0x2383fa['length']>_0x4d7f43;
_0x4d7f43++)_0x38b69c(_0x4d7f43,_0x2383fa[_0x4d7f43]);

});

},_0x5967a5['resolve']=function(_0x4aad0e){
return _0x4aad0e&&'object'==typeof _0x4aad0e&&_0x4aad0e['constructor']===_0x5967a5?_0x4aad0e:new _0x5967a5(function(_0x39072f){
_0x39072f(_0x4aad0e);

});

},_0x5967a5['reject']=function(_0x2d5cad){
return new _0x5967a5(function(_0x2d60af,_0x470d90){
_0x470d90(_0x2d5cad);

});

},_0x5967a5['race']=function(_0x28ffec){
return new _0x5967a5(function(_0x19ddc5,_0x431c5e){
for(var _0x1e57e4=0x0,_0x3d5e27=_0x28ffec['length'];
_0x3d5e27>_0x1e57e4;
_0x1e57e4++)_0x28ffec[_0x1e57e4]['then'](_0x19ddc5,_0x431c5e);

});

},_0x5967a5['_immediateFn']='function'==typeof setImmediate&&function(_0x4bdef1){
setImmediate(_0x4bdef1);

}||function(_0x47b8a9){
_0x106c80(_0x47b8a9,0x0);

},_0x5967a5['_unhandledRejectionFn']=function(_0x3dbe3d){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x3dbe3d);

};
var _0x3dab36=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x3dab36?_0x3dab36['Promise']['prototype']['finally']||(_0x3dab36['Promise']['prototype']['finally']=_0x5e3304):_0x3dab36['Promise']=_0x5967a5;

}),(function(){
function _0xaa9174(_0x496e95,_0x3decfd){
document['addEventListener']?_0x496e95['addEventListener']('scroll',_0x3decfd,!0x1):_0x496e95['attachEvent']('scroll',_0x3decfd);

}function _0x2e2043(_0x12eb7a){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x12eb7a)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x8fec58(_0x94afb6,_0x1fd693){
_0x94afb6['a']['style']['cssText']='max-width:none;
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
font:'+_0x1fd693+';
';

}function _0x57c979(_0x77ffbc){
var _0x4d4437=_0x77ffbc['a']['offsetWidth'],_0x4bd082=_0x4d4437+0x64;
return _0x77ffbc['f']['style']['width']=_0x4bd082+'px',_0x77ffbc['c']['scrollLeft']=_0x4bd082,_0x77ffbc['b']['scrollLeft']=_0x77ffbc['b']['scrollWidth']+0x64,_0x77ffbc['g']!==_0x4d4437?(_0x77ffbc['g']=_0x4d4437,!0x0):!0x1;

}function _0x403468(_0x224b34,_0x53db0b){
function _0x59b2e5(){
var _0x3691ed=_0x34ee16;
_0x57c979(_0x3691ed)&&_0x3691ed['a']['parentNode']&&_0x53db0b(_0x3691ed['g']);

}var _0x34ee16=_0x224b34;
_0xaa9174(_0x224b34['b'],_0x59b2e5),_0xaa9174(_0x224b34['c'],_0x59b2e5),_0x57c979(_0x224b34);

}function _0x11e1c5(_0x26f841,_0x75761){
var _0x41bd85=_0x75761||{

};
this['family']=_0x26f841,this['style']=_0x41bd85['style']||'normal',this['weight']=_0x41bd85['weight']||'normal',this['stretch']=_0x41bd85['stretch']||'normal';

}function _0x1fee5a(){
return null===_0x1abf09&&(_0x1abf09=!!document['fonts']),_0x1abf09;

}function _0x294338(){
if(null===_0x486174){
var _0x5db48b=document['createElement']('div');
try{
_0x5db48b['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x1bafab){

}_0x486174=''!==_0x5db48b['style']['font'];

}return _0x486174;

}function _0x35bac7(_0x4588f7,_0x1504ac){
return[_0x4588f7['style'],_0x4588f7['weight'],_0x294338()?_0x4588f7['stretch']:'','100px',_0x1504ac]['join']('\x20');

}var _0x5beef9=null,_0x440e29=null,_0x486174=null,_0x1abf09=null;
_0x11e1c5['prototype']['load']=function(_0x2b264f,_0x2926f4){
var _0x52fa02=this,_0x541def=_0x2b264f||'BESbswy',_0xfa4306=0x0,_0x346510=_0x2926f4||0xbb8,_0x945b23=new Date()['getTime']();
return new Promise(function(_0x8bdcfd,_0x382498){
var _0x32fc78;
if(_0x32fc78=_0x1fee5a())null===_0x440e29&&(_0x1fee5a()&&/Apple/['test'](window['navigator']['vendor'])?(_0x32fc78=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x440e29=!!_0x32fc78&&0x25b>parseInt(_0x32fc78[0x1],0xa)):_0x440e29=!0x1),_0x32fc78=!_0x440e29;
if(_0x32fc78){
_0x32fc78=new Promise(function(_0x1f53a6,_0x4330f9){
function _0xc12672(){
new Date()['getTime']()-_0x945b23>=_0x346510?_0x4330f9(Error(''+_0x346510+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x35bac7(_0x52fa02,'\x22'+_0x52fa02['family']+'\x22'),_0x541def)['then'](function(_0x76b4a1){
0x1<=_0x76b4a1['length']?_0x1f53a6():setTimeout(_0xc12672,0x19);

},_0x4330f9);

}_0xc12672();

});
var _0x5b8cd1=new Promise(function(_0x3add1d,_0x448ba7){
_0xfa4306=setTimeout(function(){
_0x448ba7(Error(''+_0x346510+'ms\x20timeout\x20exceeded'));

},_0x346510);

});
Promise['race']([_0x5b8cd1,_0x32fc78])['then'](function(){
clearTimeout(_0xfa4306),_0x8bdcfd(_0x52fa02);

},_0x382498);

}else{
var _0x3f0eef=function(){
function _0x1b3d99(){
var _0x12518d;
if(_0x12518d=-0x1!=_0x1531d9&&-0x1!=_0xfb0c41||-0x1!=_0x1531d9&&-0x1!=_0x5f4c09||-0x1!=_0xfb0c41&&-0x1!=_0x5f4c09)(_0x12518d=_0x1531d9!=_0xfb0c41&&_0x1531d9!=_0x5f4c09&&_0xfb0c41!=_0x5f4c09)||(null===_0x5beef9&&(_0x12518d=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x5beef9=!!_0x12518d&&(0x218>parseInt(_0x12518d[0x1],0xa)||0x218===parseInt(_0x12518d[0x1],0xa)&&0xb>=parseInt(_0x12518d[0x2],0xa))),_0x12518d=_0x5beef9&&(_0x1531d9==_0x1d4cf3&&_0xfb0c41==_0x1d4cf3&&_0x5f4c09==_0x1d4cf3||_0x1531d9==_0x3402b2&&_0xfb0c41==_0x3402b2&&_0x5f4c09==_0x3402b2||_0x1531d9==_0x55f251&&_0xfb0c41==_0x55f251&&_0x5f4c09==_0x55f251)),_0x12518d=!_0x12518d;
_0x12518d&&(_0x103697['parentNode']&&_0x103697['parentNode']['removeChild'](_0x103697),clearTimeout(_0xfa4306),_0x8bdcfd(_0x52fa02));

}function _0x54dd72(){
if(new Date()['getTime']()-_0x945b23>=_0x346510)_0x103697['parentNode']&&_0x103697['parentNode']['removeChild'](_0x103697),_0x382498(Error(''+_0x346510+'ms\x20timeout\x20exceeded'));
else{
var _0x435d3f=document['hidden'];
if(!0x0===_0x435d3f||void 0x0===_0x435d3f)_0x1531d9=_0x4cba5e['a']['offsetWidth'],_0xfb0c41=_0x146c57['a']['offsetWidth'],_0x5f4c09=_0xf09be6['a']['offsetWidth'],_0x1b3d99();
_0xfa4306=setTimeout(_0x54dd72,0x32);

}
}var _0x4cba5e=new _0x2e2043(_0x541def),_0x146c57=new _0x2e2043(_0x541def),_0xf09be6=new _0x2e2043(_0x541def),_0x1531d9=-0x1,_0xfb0c41=-0x1,_0x5f4c09=-0x1,_0x1d4cf3=-0x1,_0x3402b2=-0x1,_0x55f251=-0x1,_0x103697=document['createElement']('div');
_0x103697['dir']='ltr',_0x8fec58(_0x4cba5e,_0x35bac7(_0x52fa02,'sans-serif')),_0x8fec58(_0x146c57,_0x35bac7(_0x52fa02,'serif')),_0x8fec58(_0xf09be6,_0x35bac7(_0x52fa02,'monospace')),_0x103697['appendChild'](_0x4cba5e['a']),_0x103697['appendChild'](_0x146c57['a']),_0x103697['appendChild'](_0xf09be6['a']),document['body']['appendChild'](_0x103697),_0x1d4cf3=_0x4cba5e['a']['offsetWidth'],_0x3402b2=_0x146c57['a']['offsetWidth'],_0x55f251=_0xf09be6['a']['offsetWidth'],_0x54dd72(),_0x403468(_0x4cba5e,function(_0x333adb){
_0x1531d9=_0x333adb,_0x1b3d99();

}),_0x8fec58(_0x4cba5e,_0x35bac7(_0x52fa02,'\x22'+_0x52fa02['family']+'\x22,sans-serif')),_0x403468(_0x146c57,function(_0x554fe0){
_0xfb0c41=_0x554fe0,_0x1b3d99();

}),_0x8fec58(_0x146c57,_0x35bac7(_0x52fa02,'\x22'+_0x52fa02['family']+'\x22,serif')),_0x403468(_0xf09be6,function(_0x41e3f0){
_0x5f4c09=_0x41e3f0,_0x1b3d99();

}),_0x8fec58(_0xf09be6,_0x35bac7(_0x52fa02,'\x22'+_0x52fa02['family']+'\x22,monospace'));

};
document['body']?_0x3f0eef():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x7aae6(){
document['removeEventListener']('DOMContentLoaded',_0x7aae6),_0x3f0eef();

}):document['attachEvent']('onreadystatechange',function _0x5e4b70(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x5e4b70),_0x3f0eef();

});

}
});

},'object'===typeof module?module['exports']=_0x11e1c5:(window['FontFaceObserver']=_0x11e1c5,window['FontFaceObserver']['prototype']['load']=_0x11e1c5['prototype']['load']);

}()),function(_0x44f667){
Number['prototype']['map']=function(_0x32c5d7,_0x5374ca,_0x6b7fcb,_0x43bdcf){
return _0x6b7fcb+(_0x43bdcf-_0x6b7fcb)*((this-_0x32c5d7)/(_0x5374ca-_0x32c5d7));

},Number['prototype']['limit']=function(_0x14d6f7,_0x21f107){
return Math['min'](_0x21f107,Math['max'](_0x14d6f7,this));

},Number['prototype']['round']=function(_0x22818a){
return _0x22818a=Math['pow'](0xa,_0x22818a||0x0),Math['round'](this*_0x22818a)/_0x22818a;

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

},Array['prototype']['erase']=function(_0x2b9ca5){
for(var _0x3a37d7=this['length'];
_0x3a37d7--;
)this[_0x3a37d7]===_0x2b9ca5&&this['splice'](_0x3a37d7,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x2d846d){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x338a81=Array['prototype']['slice']['call'](arguments,0x1),_0x20b74d=this,_0x398aae=function(){

},_0x2d17c4=function(){
return _0x20b74d['apply'](this instanceof _0x398aae&&_0x2d846d?this:_0x2d846d,_0x338a81['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x398aae['prototype']=this['prototype'],_0x2d17c4['prototype']=new _0x398aae(),_0x2d17c4;

},_0x44f667['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x44f667,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x44f667['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x20825a){
return'#'==_0x20825a['charAt'](0x0)?document['getElementById'](_0x20825a['substr'](0x1)):document['getElementsByTagName'](_0x20825a);

},'$new':function(_0x6acdc2){
return document['createElement'](_0x6acdc2);

},'copy':function(_0x49b9b6){
if(!_0x49b9b6||'object'!=typeof _0x49b9b6||_0x49b9b6 instanceof HTMLElement||_0x49b9b6 instanceof ig['Class'])return _0x49b9b6;
if(_0x49b9b6 instanceof Array){
for(var _0x10836e=[],_0x1069e1=0x0,_0xca11df=_0x49b9b6['length'];
_0x1069e1<_0xca11df;
_0x1069e1++)_0x10836e[_0x1069e1]=ig['copy'](_0x49b9b6[_0x1069e1]);

}else{
for(_0x1069e1 in(_0x10836e={

},_0x49b9b6))_0x10836e[_0x1069e1]=ig['copy'](_0x49b9b6[_0x1069e1]);

}return _0x10836e;

},'merge':function(_0x8ef357,_0x1fa1ff){
for(var _0x253503 in _0x1fa1ff){
var _0x285f47=_0x1fa1ff[_0x253503];
if('object'!=typeof _0x285f47||_0x285f47 instanceof HTMLElement||_0x285f47 instanceof ig['Class']||null===_0x285f47)_0x8ef357[_0x253503]=_0x285f47;
else{
if(!_0x8ef357[_0x253503]||'object'!=typeof _0x8ef357[_0x253503])_0x8ef357[_0x253503]=_0x285f47 instanceof Array?[]:{

};
ig['merge'](_0x8ef357[_0x253503],_0x285f47);

}
}return _0x8ef357;

},'ksort':function(_0x2d7f66){
if(!_0x2d7f66||'object'!=typeof _0x2d7f66)return[];
var _0x3d914a=[],_0x3bdeda=[],_0x2df5fc;
for(_0x2df5fc in _0x2d7f66)_0x3d914a['push'](_0x2df5fc);
_0x3d914a['sort']();
for(_0x2df5fc=0x0;
_0x2df5fc<_0x3d914a['length'];
_0x2df5fc++)_0x3bdeda['push'](_0x2d7f66[_0x3d914a[_0x2df5fc]]);
return _0x3bdeda;

},'setVendorAttribute':function(_0x4cfad9,_0x3a9bf0,_0xb6e1ca){
var _0x4cc7df=_0x3a9bf0['charAt'](0x0)['toUpperCase']()+_0x3a9bf0['substr'](0x1);
_0x4cfad9[_0x3a9bf0]='undefined'!==typeof _0x4cfad9['imageSmoothingEnabled']?_0x4cfad9['ms'+_0x4cc7df]=_0x4cfad9['moz'+_0x4cc7df]=_0x4cfad9['o'+_0x4cc7df]=_0xb6e1ca:_0x4cfad9['ms'+_0x4cc7df]=_0x4cfad9['moz'+_0x4cc7df]=_0x4cfad9['webkit'+_0x4cc7df]=_0x4cfad9['o'+_0x4cc7df]=_0xb6e1ca;

},'getVendorAttribute':function(_0x52a7c5,_0x4e7d11){
var _0x4e5389=_0x4e7d11['charAt'](0x0)['toUpperCase']()+_0x4e7d11['substr'](0x1);
return'undefined'!==typeof _0x52a7c5['imageSmoothingEnabled']?_0x52a7c5[_0x4e7d11]||_0x52a7c5['ms'+_0x4e5389]||_0x52a7c5['moz'+_0x4e5389]||_0x52a7c5['o'+_0x4e5389]:_0x52a7c5[_0x4e7d11]||_0x52a7c5['ms'+_0x4e5389]||_0x52a7c5['moz'+_0x4e5389]||_0x52a7c5['webkit'+_0x4e5389]||_0x52a7c5['o'+_0x4e5389];

},'normalizeVendorAttribute':function(_0x19b4fc,_0x20b76b){
var _0x435016=ig['getVendorAttribute'](_0x19b4fc,_0x20b76b);
!_0x19b4fc[_0x20b76b]&&_0x435016&&(_0x19b4fc[_0x20b76b]=_0x435016);

},'getImagePixels':function(_0x5964f1,_0x2e0549,_0xe0e604,_0x1fdbb0,_0x4d0efa){
var _0x167dc1=ig['$new']('canvas');
_0x167dc1['width']=_0x5964f1['width'],_0x167dc1['height']=_0x5964f1['height'];
var _0x167bf9=_0x167dc1['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x167dc1,_0x167bf9);
var _0x4be4d1=ig['getVendorAttribute'](_0x167bf9,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x167bf9,'getImageDataHD');
var _0xe9e9a8=_0x5964f1['width']/_0x4be4d1,_0x3f4faf=_0x5964f1['height']/_0x4be4d1;
return _0x167dc1['width']=Math['ceil'](_0xe9e9a8),_0x167dc1['height']=Math['ceil'](_0x3f4faf),_0x167bf9['drawImage'](_0x5964f1,0x0,0x0,_0xe9e9a8,_0x3f4faf),0x1===_0x4be4d1?_0x167bf9['getImageData'](_0x2e0549,_0xe0e604,_0x1fdbb0,_0x4d0efa):_0x167bf9['getImageDataHD'](_0x2e0549,_0xe0e604,_0x1fdbb0,_0x4d0efa);

},'module':function(_0x444cf4){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x444cf4]&&ig['modules'][_0x444cf4]['body'])throw'Module\x20\x27'+_0x444cf4+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x444cf4,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x444cf4]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x33cb81){
ig['_current']['body']=_0x33cb81,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x264a20){
ig['resources']['push'](_0x264a20);

},'setNocache':function(_0x2a828b){
ig['nocache']=_0x2a828b?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x552277,_0x12cce8){
ig['modules'][_0x552277]={
'name':_0x552277,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x3c504e=ig['prefix']+ig['lib']+_0x552277['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x5c5ada=ig['$new']('script');
_0x5c5ada['type']='text/javascript',_0x5c5ada['src']=_0x3c504e,_0x5c5ada['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x5c5ada['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x552277+'\x20at\x20'+_0x3c504e+'\x20required\x20from\x20'+_0x12cce8;

},ig['$']('head')[0x0]['appendChild'](_0x5c5ada);

},'_execModules':function(){
for(var _0x485d05=!0x1,_0x2b17a4=0x0;
_0x2b17a4<ig['_loadQueue']['length'];
_0x2b17a4++){
for(var _0x3d9f8a=ig['_loadQueue'][_0x2b17a4],_0x555676=!0x0,_0x423f29=0x0;
_0x423f29<_0x3d9f8a['requires']['length'];
_0x423f29++){
var _0x18d634=_0x3d9f8a['requires'][_0x423f29];
ig['modules'][_0x18d634]?ig['modules'][_0x18d634]['loaded']||(_0x555676=!0x1):(_0x555676=!0x1,ig['_loadScript'](_0x18d634,_0x3d9f8a['name']));

}_0x555676&&_0x3d9f8a['body']&&(ig['_loadQueue']['splice'](_0x2b17a4,0x1),_0x3d9f8a['loaded']=!0x0,_0x3d9f8a['body'](),_0x485d05=!0x0,_0x2b17a4--);

}if(_0x485d05)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x485d05=[];
for(_0x2b17a4=0x0;
_0x2b17a4<ig['_loadQueue']['length'];
_0x2b17a4++){
_0x555676=[],_0x18d634=ig['_loadQueue'][_0x2b17a4]['requires'];
for(_0x423f29=0x0;
_0x423f29<_0x18d634['length'];
_0x423f29++)_0x3d9f8a=ig['modules'][_0x18d634[_0x423f29]],(!_0x3d9f8a||!_0x3d9f8a['loaded'])&&_0x555676['push'](_0x18d634[_0x423f29]);
_0x485d05['push'](ig['_loadQueue'][_0x2b17a4]['name']+'\x20(requires:\x20'+_0x555676['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x485d05['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x44f667['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x44f667['innerWidth'],'height':_0x44f667['innerHeight']
},ig['ua']['screen']={
'width':_0x44f667['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x44f667['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x44f667||_0x44f667['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x44f667['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x44f667,'requestAnimationFrame');
if(_0x44f667['requestAnimationFrame']){
var _0x5e4304=0x1,_0x5ab626={

};
_0x44f667['ig']['setAnimation']=function(_0xe2c498,_0x5267fc){
var _0x60ec67=_0x5e4304++;
_0x5ab626[_0x60ec67]=!0x0;
var _0x1cae41=function(){
_0x5ab626[_0x60ec67]&&(_0x44f667['requestAnimationFrame'](_0x1cae41,_0x5267fc),_0xe2c498());

};
return _0x44f667['requestAnimationFrame'](_0x1cae41,_0x5267fc),_0x60ec67;

},_0x44f667['ig']['clearAnimation']=function(_0x38b622){
delete _0x5ab626[_0x38b622];

};

}else _0x44f667['ig']['setAnimation']=function(_0x453245){
return _0x44f667['setInterval'](_0x453245,0x3e8/0x3c);

},_0x44f667['ig']['clearAnimation']=function(_0x34dea9){
_0x44f667['clearInterval'](_0x34dea9);

};
var _0x3b310c=!0x1,_0x277334=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x1b92cf=0x0;
_0x44f667['ig']['Class']=function(){

};
var _0x2e5e44=function(_0x3e81aa){
var _0x33d6aa=this['prototype'],_0x5e830a={

},_0x3b9c11;
for(_0x3b9c11 in _0x3e81aa)'function'==typeof _0x3e81aa[_0x3b9c11]&&'function'==typeof _0x33d6aa[_0x3b9c11]&&_0x277334['test'](_0x3e81aa[_0x3b9c11])?(_0x5e830a[_0x3b9c11]=_0x33d6aa[_0x3b9c11],_0x33d6aa[_0x3b9c11]=function(_0x430553,_0x49ae33){
return function(){
var _0x4d5220=this['parent'];
this['parent']=_0x5e830a[_0x430553];
var _0x200fb2=_0x49ae33['apply'](this,arguments);
return this['parent']=_0x4d5220,_0x200fb2;

};

}(_0x3b9c11,_0x3e81aa[_0x3b9c11])):_0x33d6aa[_0x3b9c11]=_0x3e81aa[_0x3b9c11];

};
_0x44f667['ig']['Class']['extend']=function(_0x17e6d7){
function _0x12988a(){
if(!_0x3b310c){
if(this['staticInstantiate']){
var _0x1274f9=this['staticInstantiate']['apply'](this,arguments);
if(_0x1274f9)return _0x1274f9;

}for(var _0x309d29 in this)'object'==typeof this[_0x309d29]&&(this[_0x309d29]=ig['copy'](this[_0x309d29]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x5352e8=this['prototype'];
_0x3b310c=!0x0;
var _0x5daef3=new this();
_0x3b310c=!0x1;
for(var _0x137358 in _0x17e6d7)_0x5daef3[_0x137358]='function'==typeof _0x17e6d7[_0x137358]&&'function'==typeof _0x5352e8[_0x137358]&&_0x277334['test'](_0x17e6d7[_0x137358])?function(_0x18ab19,_0x4bc930){
return function(){
var _0x45c917=this['parent'];
this['parent']=_0x5352e8[_0x18ab19];
var _0xd3d5ff=_0x4bc930['apply'](this,arguments);
return this['parent']=_0x45c917,_0xd3d5ff;

};

}(_0x137358,_0x17e6d7[_0x137358]):_0x17e6d7[_0x137358];
return _0x12988a['prototype']=_0x5daef3,_0x12988a['prototype']['constructor']=_0x12988a,_0x12988a['extend']=_0x44f667['ig']['Class']['extend'],_0x12988a['inject']=_0x2e5e44,_0x12988a['classId']=_0x5daef3['classId']=++_0x1b92cf,_0x12988a;

},_0x44f667['ImpactMixin']&&ig['merge'](ig,_0x44f667['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x1bd2d4){
return ig['Image']['cache'][_0x1bd2d4]||null;

},'init':function(_0x448be7){
this['path']=_0x448be7,this['load']();

},'load':function(_0x21a7d7){
this['loaded']?_0x21a7d7&&_0x21a7d7(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x21a7d7||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x5190cc){
var _0x189565=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x453cff=this['width']*_0x5190cc,_0x377075=this['height']*_0x5190cc,_0x1b4893=ig['$new']('canvas');
_0x1b4893['width']=_0x453cff,_0x1b4893['height']=_0x377075;
for(var _0x56f5c1=_0x1b4893['getContext']('2d'),_0x34e53d=_0x56f5c1['getImageData'](0x0,0x0,_0x453cff,_0x377075),_0x43671d=0x0;
_0x43671d<_0x377075;
_0x43671d++)for(var _0x32d9f5=0x0;
_0x32d9f5<_0x453cff;
_0x32d9f5++){
var _0x1196c7=0x4*(Math['floor'](_0x43671d/_0x5190cc)*this['width']+Math['floor'](_0x32d9f5/_0x5190cc)),_0x244dd6=0x4*(_0x43671d*_0x453cff+_0x32d9f5);
_0x34e53d['data'][_0x244dd6]=_0x189565['data'][_0x1196c7],_0x34e53d['data'][_0x244dd6+0x1]=_0x189565['data'][_0x1196c7+0x1],_0x34e53d['data'][_0x244dd6+0x2]=_0x189565['data'][_0x1196c7+0x2],_0x34e53d['data'][_0x244dd6+0x3]=_0x189565['data'][_0x1196c7+0x3];

}_0x56f5c1['putImageData'](_0x34e53d,0x0,0x0),this['data']=_0x1b4893;

},'draw':function(_0x4e9d76,_0x57fb89,_0x26356b,_0x8c9cb,_0x42d288,_0x4c02d6){
if(this['loaded']){
var _0xa1287f=ig['system']['scale'];
_0x42d288=(_0x42d288?_0x42d288:this['width'])*_0xa1287f,_0x4c02d6=(_0x4c02d6?_0x4c02d6:this['height'])*_0xa1287f,ig['system']['context']['drawImage'](this['data'],_0x26356b?_0x26356b*_0xa1287f:0x0,_0x8c9cb?_0x8c9cb*_0xa1287f:0x0,_0x42d288,_0x4c02d6,ig['system']['getDrawPos'](_0x4e9d76),ig['system']['getDrawPos'](_0x57fb89),_0x42d288,_0x4c02d6),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x3761c5,_0x55d66c,_0x3dee1a,_0x956ec2,_0x50aa10,_0x9873c8,_0xab1af3){
_0x50aa10=_0x50aa10?_0x50aa10:_0x956ec2;
if(this['loaded']&&!(_0x956ec2>this['width']||_0x50aa10>this['height'])){
var _0x3212f0=ig['system']['scale'],_0x553507=Math['floor'](_0x956ec2*_0x3212f0),_0x4b6589=Math['floor'](_0x50aa10*_0x3212f0),_0x4ce020=_0x9873c8?-0x1:0x1,_0x25528c=_0xab1af3?-0x1:0x1;
if(_0x9873c8||_0xab1af3)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x4ce020,_0x25528c);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x3dee1a*_0x956ec2)%this['width']*_0x3212f0,Math['floor'](_0x3dee1a*_0x956ec2/this['width'])*_0x50aa10*_0x3212f0,_0x553507,_0x4b6589,ig['system']['getDrawPos'](_0x3761c5)*_0x4ce020-(_0x9873c8?_0x553507:0x0),ig['system']['getDrawPos'](_0x55d66c)*_0x25528c-(_0xab1af3?_0x4b6589:0x0),_0x553507,_0x4b6589),(_0x9873c8||_0xab1af3)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x1bf120 in ig['Image']['cache'])ig['Image']['cache'][_0x1bf120]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0xa002f8){
this['_loadMetrics'](this['data']),this['parent'](_0xa002f8);

},'widthForString':function(_0x111b0f){
if(-0x1!==_0x111b0f['indexOf']('\x0a')){
_0x111b0f=_0x111b0f['split']('\x0a');
for(var _0x20327c=0x0,_0x1404f1=0x0;
_0x1404f1<_0x111b0f['length'];
_0x1404f1++)_0x20327c=Math['max'](_0x20327c,this['_widthForLine'](_0x111b0f[_0x1404f1]));
return _0x20327c;

}return this['_widthForLine'](_0x111b0f);

},'_widthForLine':function(_0x5cae67){
for(var _0x1c7624=0x0,_0x55f100=0x0;
_0x55f100<_0x5cae67['length'];
_0x55f100++)_0x1c7624+=this['widthMap'][_0x5cae67['charCodeAt'](_0x55f100)-this['firstChar']]+this['letterSpacing'];
return _0x1c7624;

},'heightForString':function(_0x2d117f){
return _0x2d117f['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x2a9eab,_0x14535a,_0x50665a,_0x283ca1){
'string'!=typeof _0x2a9eab&&(_0x2a9eab=_0x2a9eab['toString']());
if(-0x1!==_0x2a9eab['indexOf']('\x0a')){
_0x2a9eab=_0x2a9eab['split']('\x0a');
for(var _0x4944ba=this['height']+this['lineSpacing'],_0x44e592=0x0;
_0x44e592<_0x2a9eab['length'];
_0x44e592++)this['draw'](_0x2a9eab[_0x44e592],_0x14535a,_0x50665a+_0x44e592*_0x4944ba,_0x283ca1);

}else{
if(_0x283ca1==ig['Font']['ALIGN']['RIGHT']||_0x283ca1==ig['Font']['ALIGN']['CENTER'])_0x44e592=this['_widthForLine'](_0x2a9eab),_0x14535a-=_0x283ca1==ig['Font']['ALIGN']['CENTER']?_0x44e592/0x2:_0x44e592;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x44e592=0x0;
_0x44e592<_0x2a9eab['length'];
_0x44e592++)_0x283ca1=_0x2a9eab['charCodeAt'](_0x44e592),_0x14535a+=this['_drawChar'](_0x283ca1-this['firstChar'],_0x14535a,_0x50665a);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x2a9eab['length'];

}
},'_drawChar':function(_0x4dcf6d,_0x5c0986,_0xb4ae4d){
if(!this['loaded']||0x0>_0x4dcf6d||_0x4dcf6d>=this['indices']['length'])return 0x0;
var _0xda65db=ig['system']['scale'],_0x269be5=this['widthMap'][_0x4dcf6d]*_0xda65db,_0x22f5cb=(this['height']-0x2)*_0xda65db;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x4dcf6d]*_0xda65db,0x0,_0x269be5,_0x22f5cb,ig['system']['getDrawPos'](_0x5c0986),ig['system']['getDrawPos'](_0xb4ae4d),_0x269be5,_0x22f5cb),this['widthMap'][_0x4dcf6d]+this['letterSpacing'];

},'_loadMetrics':function(_0x5188c4){
this['height']=_0x5188c4['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0xece007=ig['getImagePixels'](_0x5188c4,0x0,_0x5188c4['height']-0x1,_0x5188c4['width'],0x1),_0x40114d=0x0,_0x582a4a=0x0,_0x47baed=0x0;
_0x47baed<_0x5188c4['width'];
_0x47baed++){
var _0x529133=0x4*_0x47baed+0x3;
0x7f<_0xece007['data'][_0x529133]?_0x582a4a++:0x80>_0xece007['data'][_0x529133]&&_0x582a4a&&(this['widthMap']['push'](_0x582a4a),this['indices']['push'](_0x47baed-_0x582a4a),_0x40114d++,_0x582a4a=0x0);

}this['widthMap']['push'](_0x582a4a),this['indices']['push'](_0x47baed-_0x582a4a);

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
for(var _0x10b090=new Audio(),_0x5cae4e=0x0;
_0x5cae4e<ig['Sound']['use']['length'];
_0x5cae4e++){
var _0x247381=ig['Sound']['use'][_0x5cae4e];
if(_0x10b090['canPlayType'](_0x247381['mime'])){
this['format']=_0x247381;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x12ab05,_0x57a822,_0x2323b6){
var _0x3a1bac=ig['prefix']+_0x12ab05['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x12ab05]){
if(_0x57a822&&this['clips'][_0x12ab05]['length']<ig['Sound']['channels'])for(_0x57a822=this['clips'][_0x12ab05]['length'];
_0x57a822<ig['Sound']['channels'];
_0x57a822++){
var _0x28d294=new Audio(_0x3a1bac);
_0x28d294['load'](),this['clips'][_0x12ab05]['push'](_0x28d294);

}return this['clips'][_0x12ab05][0x0];

}var _0x27509f=new Audio(_0x3a1bac);
_0x2323b6&&(_0x27509f['addEventListener']('canplaythrough',function _0x5dca95(_0xacd309){
_0x27509f['removeEventListener']('canplaythrough',_0x5dca95,!0x1),_0x2323b6(_0x12ab05,!0x0,_0xacd309);

},!0x1),_0x27509f['addEventListener']('error',function(_0x18a2e3){
_0x2323b6(_0x12ab05,!0x1,_0x18a2e3);

},!0x1)),_0x27509f['preload']='auto',_0x27509f['load'](),this['clips'][_0x12ab05]=[_0x27509f];
if(_0x57a822){
for(_0x57a822=0x1;
_0x57a822<ig['Sound']['channels'];
_0x57a822++)_0x28d294=new Audio(_0x3a1bac),_0x28d294['load'](),this['clips'][_0x12ab05]['push'](_0x28d294);

}return _0x27509f;

},'get':function(_0x5ab36e){
_0x5ab36e=this['clips'][_0x5ab36e];
for(var _0x5d0887=0x0,_0x4e31c5;
_0x4e31c5=_0x5ab36e[_0x5d0887++];
)if(_0x4e31c5['paused']||_0x4e31c5['ended'])return _0x4e31c5['ended']&&(_0x4e31c5['currentTime']=0x0),_0x4e31c5;
return _0x5ab36e[0x0]['pause'](),_0x5ab36e[0x0]['currentTime']=0x0,_0x5ab36e[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x17dd4f,_0xb6cd86){
if(ig['Sound']['enabled']){
var _0x4431e1=ig['soundManager']['load'](_0x17dd4f instanceof ig['Sound']?_0x17dd4f['path']:_0x17dd4f,!0x1);
_0x4431e1['loop']=this['_loop'],_0x4431e1['volume']=this['_volume'],_0x4431e1['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x4431e1),_0xb6cd86&&(this['namedTracks'][_0xb6cd86]=_0x4431e1),this['currentTrack']||(this['currentTrack']=_0x4431e1);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x43177e){
if(_0x43177e&&this['namedTracks'][_0x43177e])_0x43177e=this['namedTracks'][_0x43177e],_0x43177e!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x43177e);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x148519){
this['_loop']=_0x148519;
for(var _0x3827b0 in this['tracks'])this['tracks'][_0x3827b0]['loop']=_0x148519;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x3e9ba6){
this['_volume']=_0x3e9ba6['limit'](0x0,0x1);
for(var _0x1a270f in this['tracks'])this['tracks'][_0x1a270f]['volume']=this['_volume'];

},'fadeOut':function(_0x29f3b1){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x29f3b1),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x3450d7=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x3450d7?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x3450d7;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x111f40,_0x4adc8a){
this['path']=_0x111f40,this['multiChannel']=!0x1!==_0x4adc8a,this['load']();

},'load':function(_0x108ea5){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x108ea5):ig['addResource'](this):_0x108ea5&&_0x108ea5(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x20707f,_0x50ef39){
this['gameClass']=_0x20707f,this['resources']=_0x50ef39,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x3ad03b=0x0;
_0x3ad03b<this['resources']['length'];
_0x3ad03b++)this['_unloaded']['push'](this['resources'][_0x3ad03b]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x57667d=0x0;
_0x57667d<this['resources']['length'];
_0x57667d++)this['loadResource'](this['resources'][_0x57667d]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x361e29){
_0x361e29['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x34f113,_0x231446){
if(_0x231446)this['_unloaded']['erase'](_0x34f113);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x34f113;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x26feea){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x26feea||0x0;

},'set':function(_0x3c167c){
this['target']=_0x3c167c||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x500036=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x500036;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x3daf37=Date['now']();
ig['Timer']['time']+=Math['min']((_0x3daf37-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x3daf37;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x1f57ef,_0xd4321b,_0x293567,_0x5ed7c8,_0x13d563){
this['fps']=_0xd4321b,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x1f57ef),this['resize'](_0x293567,_0x5ed7c8,_0x13d563),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x3513de,_0x275b4d,_0xc68b1a){
this['width']=_0x3513de,this['height']=_0x275b4d,this['scale']=_0xc68b1a||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x50e794){
this['running']?this['newGameClass']=_0x50e794:this['setGameNow'](_0x50e794);

},'setGameNow':function(_0x38c578){
ig['game']=new _0x38c578(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x14042f){
if('function'==typeof _0x14042f['run'])this['delegate']=_0x14042f,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']),this['running']=!0x0;

},'clear':function(_0x1150e2){
this['context']['fillStyle']=_0x1150e2,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x5daa6a){
return Math['round'](_0x5daa6a)*this['scale'];

},'SMOOTH':function(_0x2cc76a){
return Math['round'](_0x2cc76a*this['scale']);

},'SUBPIXEL':function(_0x58e2c2){
return _0x58e2c2*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x3b05aa,_0x73a3e3){
ig['setVendorAttribute'](_0x73a3e3,'imageSmoothingEnabled',!0x1),_0x3b05aa['style']['imageRendering']='-moz-crisp-edges',_0x3b05aa['style']['imageRendering']='-o-crisp-edges',_0x3b05aa['style']['imageRendering']='-webkit-optimize-contrast',_0x3b05aa['style']['imageRendering']='crisp-edges',_0x3b05aa['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0xf43b29,_0x2839bd){
ig['setVendorAttribute'](_0x2839bd,'imageSmoothingEnabled',!0x0),_0xf43b29['style']['imageRendering']='',_0xf43b29['style']['msInterpolationMode']='';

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
var _0xfc4c5f=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0xfc4c5f,!0x1),ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0xfc4c5f,!0x1),ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1),ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none');

}
},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1);

},'mousewheel':function(_0x26518d){
var _0x5300cf=this['bindings'][0x0<(_0x26518d['wheelDelta']?_0x26518d['wheelDelta']:-0x1*_0x26518d['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x5300cf&&(this['actions'][_0x5300cf]=!0x0,this['presses'][_0x5300cf]=!0x0,this['delayedKeyup'][_0x5300cf]=!0x0,_0x26518d['stopPropagation'](),_0x26518d['preventDefault']());

},'mousemove':function(_0x3ce2ac){
var _0x175797=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x175797=ig['system']['scale']*(_0x175797/ ig['system']['realWidth']),_0x5c28e5={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5c28e5=ig['system']['canvas']['getBoundingClientRect']()),_0x3ce2ac=_0x3ce2ac['touches']?_0x3ce2ac['touches'][0x0]:_0x3ce2ac,this['mouse']['x']=(_0x3ce2ac['clientX']-_0x5c28e5['left'])/_0x175797,this['mouse']['y']=(_0x3ce2ac['clientY']-_0x5c28e5['top'])/_0x175797;

},'contextmenu':function(_0x34a2f0){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x34a2f0['stopPropagation'](),_0x34a2f0['preventDefault']());

},'keydown':function(_0x2ba25a){
var _0x2de642=_0x2ba25a['target']['tagName'];
if(!('INPUT'==_0x2de642||'TEXTAREA'==_0x2de642)){
if(_0x2de642='keydown'==_0x2ba25a['type']?_0x2ba25a['keyCode']:0x2==_0x2ba25a['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x2ba25a['type']||'mousedown'==_0x2ba25a['type'])&&this['mousemove'](_0x2ba25a),_0x2de642=this['bindings'][_0x2de642])this['actions'][_0x2de642]=!0x0,this['locks'][_0x2de642]||(this['presses'][_0x2de642]=!0x0,this['locks'][_0x2de642]=!0x0),_0x2ba25a['stopPropagation'](),_0x2ba25a['preventDefault']();

}
},'keyup':function(_0x258444){
var _0x27f1e6=_0x258444['target']['tagName'];
if(!('INPUT'==_0x27f1e6||'TEXTAREA'==_0x27f1e6)){
if(_0x27f1e6=this['bindings']['keyup'==_0x258444['type']?_0x258444['keyCode']:0x2==_0x258444['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x27f1e6]=!0x0,_0x258444['stopPropagation'](),_0x258444['preventDefault']();

}
},'devicemotion':function(_0x14719){
this['accel']=_0x14719['accelerationIncludingGravity'];

},'bind':function(_0x52736d,_0x20db0a){
0x0>_0x52736d?this['initMouse']():0x0<_0x52736d&&this['initKeyboard'](),this['bindings'][_0x52736d]=_0x20db0a;

},'bindTouch':function(_0x5d518c,_0x5f0c14){
var _0x442972=ig['$'](_0x5d518c),_0x2475be=this;
_0x442972['addEventListener']('touchstart',function(_0x582429){
_0x2475be['touchStart'](_0x582429,_0x5f0c14);

},!0x1),_0x442972['addEventListener']('touchend',function(_0x251508){
_0x2475be['touchEnd'](_0x251508,_0x5f0c14);

},!0x1),_0x442972['addEventListener']('MSPointerDown',function(_0x3a3263){
_0x2475be['touchStart'](_0x3a3263,_0x5f0c14);

},!0x1),_0x442972['addEventListener']('MSPointerUp',function(_0x33f317){
_0x2475be['touchEnd'](_0x33f317,_0x5f0c14);

},!0x1);

},'unbind':function(_0x225cc1){
this['delayedKeyup'][this['bindings'][_0x225cc1]]=!0x0,this['bindings'][_0x225cc1]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x1f75c0){
return this['actions'][_0x1f75c0];

},'pressed':function(_0x55fea6){
return this['presses'][_0x55fea6];

},'released':function(_0x383f08){
return!!this['delayedKeyup'][_0x383f08];

},'clearPressed':function(){
for(var _0xa76ef6 in this['delayedKeyup'])this['actions'][_0xa76ef6]=!0x1,this['locks'][_0xa76ef6]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x1ce014,_0x2ced30){
return this['actions'][_0x2ced30]=!0x0,this['presses'][_0x2ced30]=!0x0,_0x1ce014['stopPropagation'](),_0x1ce014['preventDefault'](),!0x1;

},'touchEnd':function(_0x211ef2,_0x4817ec){
return this['delayedKeyup'][_0x4817ec]=!0x0,_0x211ef2['stopPropagation'](),_0x211ef2['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x53b20b,_0x35351d,_0x4c7d33,_0x1f26ee,_0x490b87,_0x2951ff,_0x1a4d00){
ig['system']=new ig['System'](_0x53b20b,_0x4c7d33,_0x1f26ee,_0x490b87,_0x2951ff||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,ig['loader']=new(_0x1a4d00||ig['Loader'])(_0x35351d,ig['resources']),ig['loader']['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x364795,_0x17f6f0,_0x211dca){
this['width']=_0x17f6f0,this['height']=_0x211dca,this['image']=new ig['Image'](_0x364795);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x25f5d1,_0x4d5263,_0x4c12ae,_0x5ace7f){
this['sheet']=_0x25f5d1,this['pivot']={
'x':_0x25f5d1['width']/0x2,'y':_0x25f5d1['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x4d5263,this['sequence']=_0x4c12ae,this['stop']=!!_0x5ace7f,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x4c173e){
this['timer']['set'](this['frameTime']*-_0x4c173e-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x464f2b=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x464f2b/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x464f2b%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x573018,_0x46c4d5){
var _0x1bac67=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x573018>ig['system']['width']||_0x46c4d5>ig['system']['height']||(0x0>_0x573018+_0x1bac67||0x0>_0x46c4d5+_0x1bac67)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x573018,_0x46c4d5,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x573018+this['pivot']['x']),ig['system']['getDrawPos'](_0x46c4d5+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x5d16b6,_0x4ea246,_0x578736){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x5d16b6,this['pos']['y']=this['last']['y']=_0x4ea246,ig['merge'](this,_0x578736);

},'reset':function(_0x51d95f,_0x5d658a,_0x5ade71){
var _0x52040c=this['constructor']['prototype'];
this['pos']['x']=_0x51d95f,this['pos']['y']=_0x5d658a,this['last']['x']=_0x51d95f,this['last']['y']=_0x5d658a,this['vel']['x']=_0x52040c['vel']['x'],this['vel']['y']=_0x52040c['vel']['y'],this['accel']['x']=_0x52040c['accel']['x'],this['accel']['y']=_0x52040c['accel']['y'],this['health']=_0x52040c['health'],this['_killed']=_0x52040c['_killed'],this['standing']=_0x52040c['standing'],this['type']=_0x52040c['type'],this['checkAgainst']=_0x52040c['checkAgainst'],this['collides']=_0x52040c['collides'],ig['merge'](this,_0x5ade71);

},'addAnim':function(_0x491b3f,_0x1ddeda,_0x4313bb,_0x38d4c9){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x491b3f+'\x20to.';
return _0x1ddeda=new ig['Animation'](this['animSheet'],_0x1ddeda,_0x4313bb,_0x38d4c9),this['anims'][_0x491b3f]=_0x1ddeda,this['currentAnim']||(this['currentAnim']=_0x1ddeda),_0x1ddeda;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x39e189=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x39e189),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x695575,_0x3acb3e,_0x52ad46,_0x134f59){
return _0x3acb3e?(_0x695575+_0x3acb3e*ig['system']['tick'])['limit'](-_0x134f59,_0x134f59):_0x52ad46?(_0x3acb3e=_0x52ad46*ig['system']['tick'],0x0<_0x695575-_0x3acb3e?_0x695575-_0x3acb3e:0x0>_0x695575+_0x3acb3e?_0x695575+_0x3acb3e:0x0):_0x695575['limit'](-_0x134f59,_0x134f59);

},'handleMovementTrace':function(_0x4f4e78){
this['standing']=!0x1,_0x4f4e78['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x4f4e78['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x4f4e78['collision']['slope']){
var _0x3b4893=_0x4f4e78['collision']['slope'];
if(0x0<this['bounciness']){
var _0x3f9471=this['vel']['x']*_0x3b4893['nx']+this['vel']['y']*_0x3b4893['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x3b4893['nx']*_0x3f9471)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x3b4893['ny']*_0x3f9471)*this['bounciness'];

}else _0x3f9471=(this['vel']['x']*_0x3b4893['x']+this['vel']['y']*_0x3b4893['y'])/(_0x3b4893['x']*_0x3b4893['x']+_0x3b4893['y']*_0x3b4893['y']),this['vel']['x']=_0x3b4893['x']*_0x3f9471,this['vel']['y']=_0x3b4893['y']*_0x3f9471,_0x3b4893=Math['atan2'](_0x3b4893['x'],_0x3b4893['y']),_0x3b4893>this['slopeStanding']['min']&&_0x3b4893<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x4f4e78['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x526967){
this['health']-=_0x526967,0x0>=this['health']&&this['kill']();

},'touches':function(_0xf0bf20){
return!(this['pos']['x']>=_0xf0bf20['pos']['x']+_0xf0bf20['size']['x']||this['pos']['x']+this['size']['x']<=_0xf0bf20['pos']['x']||this['pos']['y']>=_0xf0bf20['pos']['y']+_0xf0bf20['size']['y']||this['pos']['y']+this['size']['y']<=_0xf0bf20['pos']['y']);

},'distanceTo':function(_0x4ab5c0){
var _0x190181=this['pos']['x']+this['size']['x']/0x2-(_0x4ab5c0['pos']['x']+_0x4ab5c0['size']['x']/0x2);
return _0x4ab5c0=this['pos']['y']+this['size']['y']/0x2-(_0x4ab5c0['pos']['y']+_0x4ab5c0['size']['y']/0x2),Math['sqrt'](_0x190181*_0x190181+_0x4ab5c0*_0x4ab5c0);

},'angleTo':function(_0x354f8c){
return Math['atan2'](_0x354f8c['pos']['y']+_0x354f8c['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x354f8c['pos']['x']+_0x354f8c['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x28394e,_0x3d4676){
_0x28394e['checkAgainst']&_0x3d4676['type']&&_0x28394e['check'](_0x3d4676),_0x3d4676['checkAgainst']&_0x28394e['type']&&_0x3d4676['check'](_0x28394e),_0x28394e['collides']&&_0x3d4676['collides']&&_0x28394e['collides']+_0x3d4676['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x28394e,_0x3d4676);

},ig['Entity']['solveCollision']=function(_0x3e5cdf,_0x385435){
var _0x224945=null;
if(_0x3e5cdf['collides']==ig['Entity']['COLLIDES']['LITE']||_0x385435['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x224945=_0x3e5cdf;
else{
if(_0x385435['collides']==ig['Entity']['COLLIDES']['LITE']||_0x3e5cdf['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x224945=_0x385435;

}_0x3e5cdf['last']['x']+_0x3e5cdf['size']['x']>_0x385435['last']['x']&&_0x3e5cdf['last']['x']<_0x385435['last']['x']+_0x385435['size']['x']?(_0x3e5cdf['last']['y']<_0x385435['last']['y']?ig['Entity']['seperateOnYAxis'](_0x3e5cdf,_0x385435,_0x224945):ig['Entity']['seperateOnYAxis'](_0x385435,_0x3e5cdf,_0x224945),_0x3e5cdf['collideWith'](_0x385435,'y'),_0x385435['collideWith'](_0x3e5cdf,'y')):_0x3e5cdf['last']['y']+_0x3e5cdf['size']['y']>_0x385435['last']['y']&&_0x3e5cdf['last']['y']<_0x385435['last']['y']+_0x385435['size']['y']&&(_0x3e5cdf['last']['x']<_0x385435['last']['x']?ig['Entity']['seperateOnXAxis'](_0x3e5cdf,_0x385435,_0x224945):ig['Entity']['seperateOnXAxis'](_0x385435,_0x3e5cdf,_0x224945),_0x3e5cdf['collideWith'](_0x385435,'x'),_0x385435['collideWith'](_0x3e5cdf,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x25b082,_0x16cd07,_0x58037c){
var _0x3704a0=_0x25b082['pos']['x']+_0x25b082['size']['x']-_0x16cd07['pos']['x'];
_0x58037c?(_0x58037c['vel']['x']=-_0x58037c['vel']['x']*_0x58037c['bounciness']+(_0x25b082===_0x58037c?_0x16cd07:_0x25b082)['vel']['x'],_0x16cd07=ig['game']['collisionMap']['trace'](_0x58037c['pos']['x'],_0x58037c['pos']['y'],_0x58037c==_0x25b082?-_0x3704a0:_0x3704a0,0x0,_0x58037c['size']['x'],_0x58037c['size']['y']),_0x58037c['pos']['x']=_0x16cd07['pos']['x']):(_0x58037c=(_0x25b082['vel']['x']-_0x16cd07['vel']['x'])/0x2,_0x25b082['vel']['x']=-_0x58037c,_0x16cd07['vel']['x']=_0x58037c,_0x58037c=ig['game']['collisionMap']['trace'](_0x25b082['pos']['x'],_0x25b082['pos']['y'],-_0x3704a0/0x2,0x0,_0x25b082['size']['x'],_0x25b082['size']['y']),_0x25b082['pos']['x']=Math['floor'](_0x58037c['pos']['x']),_0x25b082=ig['game']['collisionMap']['trace'](_0x16cd07['pos']['x'],_0x16cd07['pos']['y'],_0x3704a0/0x2,0x0,_0x16cd07['size']['x'],_0x16cd07['size']['y']),_0x16cd07['pos']['x']=Math['ceil'](_0x25b082['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0xc2b45a,_0x289c05,_0x996a09){
var _0x26efc6=_0xc2b45a['pos']['y']+_0xc2b45a['size']['y']-_0x289c05['pos']['y'];
if(_0x996a09){
_0x289c05=_0xc2b45a===_0x996a09?_0x289c05:_0xc2b45a,_0x996a09['vel']['y']=-_0x996a09['vel']['y']*_0x996a09['bounciness']+_0x289c05['vel']['y'];
var _0x54b806=0x0;
_0x996a09==_0xc2b45a&&Math['abs'](_0x996a09['vel']['y']-_0x289c05['vel']['y'])<_0x996a09['minBounceVelocity']&&(_0x996a09['standing']=!0x0,_0x54b806=_0x289c05['vel']['x']*ig['system']['tick']),_0xc2b45a=ig['game']['collisionMap']['trace'](_0x996a09['pos']['x'],_0x996a09['pos']['y'],_0x54b806,_0x996a09==_0xc2b45a?-_0x26efc6:_0x26efc6,_0x996a09['size']['x'],_0x996a09['size']['y']),_0x996a09['pos']['y']=_0xc2b45a['pos']['y'],_0x996a09['pos']['x']=_0xc2b45a['pos']['x'];

}else ig['game']['gravity']&&(_0x289c05['standing']||0x0<_0xc2b45a['vel']['y'])?(_0x996a09=ig['game']['collisionMap']['trace'](_0xc2b45a['pos']['x'],_0xc2b45a['pos']['y'],0x0,-(_0xc2b45a['pos']['y']+_0xc2b45a['size']['y']-_0x289c05['pos']['y']),_0xc2b45a['size']['x'],_0xc2b45a['size']['y']),_0xc2b45a['pos']['y']=_0x996a09['pos']['y'],0x0<_0xc2b45a['bounciness']&&_0xc2b45a['vel']['y']>_0xc2b45a['minBounceVelocity']?_0xc2b45a['vel']['y']*=-_0xc2b45a['bounciness']:(_0xc2b45a['standing']=!0x0,_0xc2b45a['vel']['y']=0x0)):(_0x996a09=(_0xc2b45a['vel']['y']-_0x289c05['vel']['y'])/0x2,_0xc2b45a['vel']['y']=-_0x996a09,_0x289c05['vel']['y']=_0x996a09,_0x54b806=_0x289c05['vel']['x']*ig['system']['tick'],_0x996a09=ig['game']['collisionMap']['trace'](_0xc2b45a['pos']['x'],_0xc2b45a['pos']['y'],_0x54b806,-_0x26efc6/0x2,_0xc2b45a['size']['x'],_0xc2b45a['size']['y']),_0xc2b45a['pos']['y']=_0x996a09['pos']['y'],_0xc2b45a=ig['game']['collisionMap']['trace'](_0x289c05['pos']['x'],_0x289c05['pos']['y'],0x0,_0x26efc6/0x2,_0x289c05['size']['x'],_0x289c05['size']['y']),_0x289c05['pos']['y']=_0xc2b45a['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x56ae37,_0x3fe419){
this['tilesize']=_0x56ae37,this['data']=_0x3fe419,this['height']=_0x3fe419['length'],this['width']=_0x3fe419[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x1b36d2,_0x2cb1a){
var _0x4a903d=Math['floor'](_0x1b36d2/this['tilesize']),_0x335932=Math['floor'](_0x2cb1a/this['tilesize']);
return 0x0<=_0x4a903d&&_0x4a903d<this['width']&&0x0<=_0x335932&&_0x335932<this['height']?this['data'][_0x335932][_0x4a903d]:0x0;

},'setTile':function(_0x4a8f05,_0x5be71b,_0x4a2888){
_0x4a8f05=Math['floor'](_0x4a8f05/this['tilesize']),_0x5be71b=Math['floor'](_0x5be71b/this['tilesize']),0x0<=_0x4a8f05&&_0x4a8f05<this['width']&&0x0<=_0x5be71b&&_0x5be71b<this['height']&&(this['data'][_0x5be71b][_0x4a8f05]=_0x4a2888);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x1731d1,_0x1ec65d,_0x2c0377){
this['parent'](_0x1731d1,_0x1ec65d),this['tiledef']=_0x2c0377||ig['CollisionMap']['defaultTileDef'];
for(var _0x38d41b in this['tiledef'])_0x38d41b|0x0>this['lastSlope']&&(this['lastSlope']=_0x38d41b|0x0);

},'trace':function(_0xd70c69,_0xca900c,_0xab76f1,_0x8bdd6c,_0x43454f,_0xc57dfb){
var _0x1120b4={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0xd70c69,'y':_0xca900c
},'tile':{
'x':0x0,'y':0x0
}
},_0x3369f4=Math['ceil'](Math['max'](Math['abs'](_0xab76f1),Math['abs'](_0x8bdd6c))/this['tilesize']);
if(0x1<_0x3369f4){
for(var _0x3ddcf1=_0xab76f1/_0x3369f4,_0x3ee9e4=_0x8bdd6c/_0x3369f4,_0x5258f4=0x0;
_0x5258f4<_0x3369f4&&(_0x3ddcf1||_0x3ee9e4)&&!(this['_traceStep'](_0x1120b4,_0xd70c69,_0xca900c,_0x3ddcf1,_0x3ee9e4,_0x43454f,_0xc57dfb,_0xab76f1,_0x8bdd6c,_0x5258f4),_0xd70c69=_0x1120b4['pos']['x'],_0xca900c=_0x1120b4['pos']['y'],_0x1120b4['collision']['x']&&(_0xab76f1=_0x3ddcf1=0x0),_0x1120b4['collision']['y']&&(_0x8bdd6c=_0x3ee9e4=0x0),_0x1120b4['collision']['slope']);
_0x5258f4++);

}else this['_traceStep'](_0x1120b4,_0xd70c69,_0xca900c,_0xab76f1,_0x8bdd6c,_0x43454f,_0xc57dfb,_0xab76f1,_0x8bdd6c,0x0);
return _0x1120b4;

},'_traceStep':function(_0x2cae65,_0x92bdf1,_0x2699ed,_0x8532f3,_0x4457ce,_0xfd23c6,_0x358dc5,_0xa72952,_0x22edd0,_0x1ec87c){
_0x2cae65['pos']['x']+=_0x8532f3,_0x2cae65['pos']['y']+=_0x4457ce;
var _0x4fc0cb=0x0;
if(_0x8532f3){
var _0x265f71=0x0<_0x8532f3?_0xfd23c6:0x0,_0x597808=0x0>_0x8532f3?this['tilesize']:0x0,_0x4fc0cb=Math['max'](Math['floor'](_0x2699ed/this['tilesize']),0x0),_0x497e22=Math['min'](Math['ceil']((_0x2699ed+_0x358dc5)/this['tilesize']),this['height']);
_0x8532f3=Math['floor']((_0x2cae65['pos']['x']+_0x265f71)/this['tilesize']);
var _0x31bd3a=Math['floor']((_0x92bdf1+_0x265f71)/this['tilesize']);
if(0x0<_0x1ec87c||_0x8532f3==_0x31bd3a||0x0>_0x31bd3a||_0x31bd3a>=this['width'])_0x31bd3a=-0x1;
if(0x0<=_0x8532f3&&_0x8532f3<this['width']){
for(var _0x2919ba=_0x4fc0cb;
_0x2919ba<_0x497e22&&!(-0x1!=_0x31bd3a&&(_0x4fc0cb=this['data'][_0x2919ba][_0x31bd3a],0x1<_0x4fc0cb&&_0x4fc0cb<=this['lastSlope']&&this['_checkTileDef'](_0x2cae65,_0x4fc0cb,_0x92bdf1,_0x2699ed,_0xa72952,_0x22edd0,_0xfd23c6,_0x358dc5,_0x31bd3a,_0x2919ba)));
_0x2919ba++)if(_0x4fc0cb=this['data'][_0x2919ba][_0x8532f3],0x1==_0x4fc0cb||_0x4fc0cb>this['lastSlope']||0x1<_0x4fc0cb&&this['_checkTileDef'](_0x2cae65,_0x4fc0cb,_0x92bdf1,_0x2699ed,_0xa72952,_0x22edd0,_0xfd23c6,_0x358dc5,_0x8532f3,_0x2919ba)){
if(0x1<_0x4fc0cb&&_0x4fc0cb<=this['lastSlope']&&_0x2cae65['collision']['slope'])break;
_0x2cae65['collision']['x']=!0x0,_0x2cae65['tile']['x']=_0x4fc0cb,_0x92bdf1=_0x2cae65['pos']['x']=_0x8532f3*this['tilesize']-_0x265f71+_0x597808,_0xa72952=0x0;
break;

}
}
}if(_0x4457ce){
_0x265f71=0x0<_0x4457ce?_0x358dc5:0x0,_0x4457ce=0x0>_0x4457ce?this['tilesize']:0x0,_0x4fc0cb=Math['max'](Math['floor'](_0x2cae65['pos']['x']/this['tilesize']),0x0),_0x597808=Math['min'](Math['ceil']((_0x2cae65['pos']['x']+_0xfd23c6)/this['tilesize']),this['width']),_0x2919ba=Math['floor']((_0x2cae65['pos']['y']+_0x265f71)/this['tilesize']),_0x497e22=Math['floor']((_0x2699ed+_0x265f71)/this['tilesize']);
if(0x0<_0x1ec87c||_0x2919ba==_0x497e22||0x0>_0x497e22||_0x497e22>=this['height'])_0x497e22=-0x1;
if(0x0<=_0x2919ba&&_0x2919ba<this['height']){
for(_0x8532f3=_0x4fc0cb;
_0x8532f3<_0x597808&&!(-0x1!=_0x497e22&&(_0x4fc0cb=this['data'][_0x497e22][_0x8532f3],0x1<_0x4fc0cb&&_0x4fc0cb<=this['lastSlope']&&this['_checkTileDef'](_0x2cae65,_0x4fc0cb,_0x92bdf1,_0x2699ed,_0xa72952,_0x22edd0,_0xfd23c6,_0x358dc5,_0x8532f3,_0x497e22)));
_0x8532f3++)if(_0x4fc0cb=this['data'][_0x2919ba][_0x8532f3],0x1==_0x4fc0cb||_0x4fc0cb>this['lastSlope']||0x1<_0x4fc0cb&&this['_checkTileDef'](_0x2cae65,_0x4fc0cb,_0x92bdf1,_0x2699ed,_0xa72952,_0x22edd0,_0xfd23c6,_0x358dc5,_0x8532f3,_0x2919ba)){
if(0x1<_0x4fc0cb&&_0x4fc0cb<=this['lastSlope']&&_0x2cae65['collision']['slope'])break;
_0x2cae65['collision']['y']=!0x0,_0x2cae65['tile']['y']=_0x4fc0cb,_0x2cae65['pos']['y']=_0x2919ba*this['tilesize']-_0x265f71+_0x4457ce;
break;

}
}
}
},'_checkTileDef':function(_0x257e79,_0x53ac30,_0x4a298a,_0x51600d,_0x430970,_0x42824e,_0x43e34e,_0x13eb25,_0xe90e1b,_0x4f4588){
var _0x17db78=this['tiledef'][_0x53ac30];
if(!_0x17db78)return!0x1;
_0x53ac30=(_0x17db78[0x2]-_0x17db78[0x0])*this['tilesize'];
var _0x461531=(_0x17db78[0x3]-_0x17db78[0x1])*this['tilesize'],_0x2977ae=_0x17db78[0x4];
_0x43e34e=_0x4a298a+_0x430970+(0x0>_0x461531?_0x43e34e:0x0)-(_0xe90e1b+_0x17db78[0x0])*this['tilesize'],_0x13eb25=_0x51600d+_0x42824e+(0x0<_0x53ac30?_0x13eb25:0x0)-(_0x4f4588+_0x17db78[0x1])*this['tilesize'];
if(0x0<_0x53ac30*_0x13eb25-_0x461531*_0x43e34e){
if(0x0>_0x430970*-_0x461531+_0x42824e*_0x53ac30)return _0x2977ae;
_0xe90e1b=Math['sqrt'](_0x53ac30*_0x53ac30+_0x461531*_0x461531),_0x4f4588=_0x461531/_0xe90e1b,_0xe90e1b=-_0x53ac30/_0xe90e1b;
var _0x450b57=_0x43e34e*_0x4f4588+_0x13eb25*_0xe90e1b,_0x17db78=_0x4f4588*_0x450b57,_0x450b57=_0xe90e1b*_0x450b57;
if(_0x17db78*_0x17db78+_0x450b57*_0x450b57>=_0x430970*_0x430970+_0x42824e*_0x42824e)return _0x2977ae||0.5>_0x53ac30*(_0x13eb25-_0x42824e)-_0x461531*(_0x43e34e-_0x430970);
return _0x257e79['pos']['x']=_0x4a298a+_0x430970-_0x17db78,_0x257e79['pos']['y']=_0x51600d+_0x42824e-_0x450b57,_0x257e79['collision']['slope']={
'x':_0x53ac30,'y':_0x461531,'nx':_0x4f4588,'ny':_0xe90e1b
},!0x0;

}return!0x1;

}
});
var _0x2c5f7c=0x1/0x3,_0x15223c=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x15223c,!0x0],0x6:[0x0,_0x15223c,0x1,_0x2c5f7c,!0x0],0x7:[0x0,_0x2c5f7c,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x15223c,0x1,0x1,0x0,!0x0],0x2b:[_0x2c5f7c,0x1,_0x15223c,0x0,!0x0],0x36:[0x0,0x1,_0x2c5f7c,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x2c5f7c,!0x0],0x1c:[0x0,_0x2c5f7c,0x1,_0x15223c,!0x0],0x1d:[0x0,_0x15223c,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x2c5f7c,0x1,!0x0],0x2c:[_0x2c5f7c,0x0,_0x15223c,0x1,!0x0],0x37:[_0x15223c,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x2c5f7c,0x0,0x0,!0x0],0x11:[0x1,_0x15223c,0x0,_0x2c5f7c,!0x0],0x12:[0x1,0x1,0x0,_0x15223c,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x2c5f7c,0x1,0x0,0x0,!0x0],0x29:[_0x15223c,0x1,_0x2c5f7c,0x0,!0x0],0x34:[0x1,0x1,_0x15223c,0x0,!0x0],0x26:[0x1,_0x15223c,0x0,0x1,!0x0],0x27:[0x1,_0x2c5f7c,0x0,_0x15223c,!0x0],0x28:[0x1,0x0,0x0,_0x2c5f7c,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x15223c,0x1,!0x0],0x2a:[_0x15223c,0x0,_0x2c5f7c,0x1,!0x0],0x35:[_0x2c5f7c,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x4c59ce,_0x2cb5d4,_0x4beff1,_0x48a031){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x4c59ce+_0x4beff1,'y':_0x2cb5d4+_0x48a031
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

},'init':function(_0x5ef190,_0xfe181,_0x4ff02c){
this['parent'](_0x5ef190,_0xfe181),this['setTileset'](_0x4ff02c);

},'setTileset':function(_0x56107a){
this['tilesetName']=_0x56107a instanceof ig['Image']?_0x56107a['path']:_0x56107a,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x416096,_0x102a79){
this['scroll']['x']=_0x416096/this['distance'],this['scroll']['y']=_0x102a79/this['distance'];

},'preRenderMapToChunks':function(){
var _0x208786=this['width']*this['tilesize']*ig['system']['scale'],_0x56b25e=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x208786,_0x56b25e),this['chunkSize']);
var _0x1ca70b=Math['ceil'](_0x208786/this['chunkSize']),_0x6ddc60=Math['ceil'](_0x56b25e/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x1f1cab=0x0;
_0x1f1cab<_0x6ddc60;
_0x1f1cab++){
this['preRenderedChunks'][_0x1f1cab]=[];
for(var _0x49d18d=0x0;
_0x49d18d<_0x1ca70b;
_0x49d18d++)this['preRenderedChunks'][_0x1f1cab][_0x49d18d]=this['preRenderChunk'](_0x49d18d,_0x1f1cab,_0x49d18d==_0x1ca70b-0x1?_0x208786-_0x49d18d*this['chunkSize']:this['chunkSize'],_0x1f1cab==_0x6ddc60-0x1?_0x56b25e-_0x1f1cab*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x43ba85,_0x158c40,_0x2dd306,_0x2442e4){
var _0x3e9df5=_0x2dd306/this['tilesize']/ ig['system']['scale']+0x1,_0x15a672=_0x2442e4/this['tilesize']/ ig['system']['scale']+0x1,_0x189c33=_0x43ba85*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x15721f=_0x158c40*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x43ba85=Math['floor'](_0x43ba85*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0x158c40=Math['floor'](_0x158c40*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0xc599dc=ig['$new']('canvas');
_0xc599dc['width']=_0x2dd306,_0xc599dc['height']=_0x2442e4,_0xc599dc['retinaResolutionEnabled']=!0x1,_0x2442e4=_0xc599dc['getContext']('2d'),ig['System']['scaleMode'](_0xc599dc,_0x2442e4),_0x2dd306=ig['system']['context'],ig['system']['context']=_0x2442e4;
for(_0x2442e4=0x0;
_0x2442e4<_0x3e9df5;
_0x2442e4++)for(var _0x1a1087=0x0;
_0x1a1087<_0x15a672;
_0x1a1087++)if(_0x2442e4+_0x43ba85<this['width']&&_0x1a1087+_0x158c40<this['height']){
var _0x111ada=this['data'][_0x1a1087+_0x158c40][_0x2442e4+_0x43ba85];
_0x111ada&&this['tiles']['drawTile'](_0x2442e4*this['tilesize']-_0x189c33,_0x1a1087*this['tilesize']-_0x15721f,_0x111ada-0x1,this['tilesize']);

}return ig['system']['context']=_0x2dd306,_0xc599dc;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x4e55d0=ig['system']['getDrawPos'](this['scroll']['x']),_0x262cd9=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x45f43e=this['width']*this['tilesize']*ig['system']['scale'],_0x4e55d0=(_0x4e55d0%_0x45f43e+_0x45f43e)%_0x45f43e,_0x45f43e=this['height']*this['tilesize']*ig['system']['scale'],_0x262cd9=(_0x262cd9%_0x45f43e+_0x45f43e)%_0x45f43e;
var _0x45f43e=Math['max'](Math['floor'](_0x4e55d0/this['chunkSize']),0x0),_0x488d4a=Math['max'](Math['floor'](_0x262cd9/this['chunkSize']),0x0),_0xbc910e=Math['ceil']((_0x4e55d0+ig['system']['realWidth'])/this['chunkSize']),_0x3d7557=Math['ceil']((_0x262cd9+ig['system']['realHeight'])/this['chunkSize']),_0x44f1a9=this['preRenderedChunks'][0x0]['length'],_0x1baa97=this['preRenderedChunks']['length'];
this['repeat']||(_0xbc910e=Math['min'](_0xbc910e,_0x44f1a9),_0x3d7557=Math['min'](_0x3d7557,_0x1baa97));
for(var _0x204cf8=0x0;
_0x488d4a<_0x3d7557;
_0x488d4a++){
for(var _0x4d08a6=0x0,_0x80eaab=_0x45f43e;
_0x80eaab<_0xbc910e;
_0x80eaab++){
var _0x3be22f=this['preRenderedChunks'][_0x488d4a%_0x1baa97][_0x80eaab%_0x44f1a9],_0x167609=-_0x4e55d0+_0x80eaab*this['chunkSize']-_0x4d08a6,_0xb213a2=-_0x262cd9+_0x488d4a*this['chunkSize']-_0x204cf8;
ig['system']['context']['drawImage'](_0x3be22f,_0x167609,_0xb213a2),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x167609,_0xb213a2,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x3be22f['width']<this['chunkSize']&&_0x167609+_0x3be22f['width']<ig['system']['realWidth']&&(_0x4d08a6+=this['chunkSize']-_0x3be22f['width'],_0xbc910e++);

}this['repeat']&&_0x3be22f['height']<this['chunkSize']&&_0xb213a2+_0x3be22f['height']<ig['system']['realHeight']&&(_0x204cf8+=this['chunkSize']-_0x3be22f['height'],_0x3d7557++);

}
},'drawTiled':function(){
for(var _0x1b260d=0x0,_0x583759=null,_0x44f852=(this['scroll']['x']/this['tilesize'])['toInt'](),_0xc200fe=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x410967=this['scroll']['x']%this['tilesize'],_0x625c4d=this['scroll']['y']%this['tilesize'],_0xce4f2e=-_0x410967-this['tilesize'],_0x410967=ig['system']['width']+this['tilesize']-_0x410967,_0x49bff7=ig['system']['height']+this['tilesize']-_0x625c4d,_0x1d075b=-0x1,_0x625c4d=-_0x625c4d-this['tilesize'];
_0x625c4d<_0x49bff7;
_0x1d075b++,_0x625c4d+=this['tilesize']){
var _0x35566d=_0x1d075b+_0xc200fe;
if(_0x35566d>=this['height']||0x0>_0x35566d){
if(!this['repeat'])continue;
_0x35566d=(_0x35566d%this['height']+this['height'])%this['height'];

}for(var _0x4837ea=-0x1,_0x12ce88=_0xce4f2e;
_0x12ce88<_0x410967;
_0x4837ea++,_0x12ce88+=this['tilesize']){
_0x1b260d=_0x4837ea+_0x44f852;
if(_0x1b260d>=this['width']||0x0>_0x1b260d){
if(!this['repeat'])continue;
_0x1b260d=(_0x1b260d%this['width']+this['width'])%this['width'];

}if(_0x1b260d=this['data'][_0x35566d][_0x1b260d])(_0x583759=this['anims'][_0x1b260d-0x1])?_0x583759['draw'](_0x12ce88,_0x625c4d):this['tiles']['drawTile'](_0x12ce88,_0x625c4d,_0x1b260d-0x1,this['tilesize']);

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

},'loadLevel':function(_0x36352f){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x20ac40=0x0;
_0x20ac40<_0x36352f['entities']['length'];
_0x20ac40++){
var _0x211398=_0x36352f['entities'][_0x20ac40];
this['spawnEntity'](_0x211398['type'],_0x211398['x'],_0x211398['y'],_0x211398['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x20ac40=0x0;
_0x20ac40<_0x36352f['layer']['length'];
_0x20ac40++)if(_0x211398=_0x36352f['layer'][_0x20ac40],'collision'==_0x211398['name'])this['collisionMap']=new ig['CollisionMap'](_0x211398['tilesize'],_0x211398['data']);
else{
var _0x580ac1=new ig['BackgroundMap'](_0x211398['tilesize'],_0x211398['data'],_0x211398['tilesetName']);
_0x580ac1['anims']=this['backgroundAnims'][_0x211398['tilesetName']]||{

},_0x580ac1['repeat']=_0x211398['repeat'],_0x580ac1['distance']=_0x211398['distance'],_0x580ac1['foreground']=!!_0x211398['foreground'],_0x580ac1['preRender']=!!_0x211398['preRender'],_0x580ac1['name']=_0x211398['name'],this['backgroundMaps']['push'](_0x580ac1);

}for(_0x20ac40=0x0;
_0x20ac40<this['entities']['length'];
_0x20ac40++)this['entities'][_0x20ac40]['ready']();

},'loadLevelDeferred':function(_0x590b00){
this['_levelToLoad']=_0x590b00;

},'getMapByName':function(_0x593322){
if('collision'==_0x593322)return this['collisionMap'];
for(var _0x3e0ca6=0x0;
_0x3e0ca6<this['backgroundMaps']['length'];
_0x3e0ca6++)if(this['backgroundMaps'][_0x3e0ca6]['name']==_0x593322)return this['backgroundMaps'][_0x3e0ca6];
return null;

},'getEntityByName':function(_0x1663e4){
return this['namedEntities'][_0x1663e4];

},'getEntitiesByType':function(_0x3ece69){
_0x3ece69='string'===typeof _0x3ece69?ig['global'][_0x3ece69]:_0x3ece69;
for(var _0x53d55b=[],_0x29a738=0x0;
_0x29a738<this['entities']['length'];
_0x29a738++){
var _0x1f6ffd=this['entities'][_0x29a738];
_0x1f6ffd instanceof _0x3ece69&&!_0x1f6ffd['_killed']&&_0x53d55b['push'](_0x1f6ffd);

}return _0x53d55b;

},'spawnEntity':function(_0x291339,_0x1bd80b,_0x4d85bd,_0x99a72b){
var _0x12905d='string'===typeof _0x291339?ig['global'][_0x291339]:_0x291339;
if(!_0x12905d)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x291339;
return _0x291339=new _0x12905d(_0x1bd80b,_0x4d85bd,_0x99a72b||{

}),this['entities']['push'](_0x291339),_0x291339['name']&&(this['namedEntities'][_0x291339['name']]=_0x291339),_0x291339;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0xeff668){
_0xeff668['name']&&delete this['namedEntities'][_0xeff668['name']],_0xeff668['_killed']=!0x0,_0xeff668['type']=ig['Entity']['TYPE']['NONE'],_0xeff668['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0xeff668['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0xeff668);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x470683=0x0;
_0x470683<this['_deferredKill']['length'];
_0x470683++)this['_deferredKill'][_0x470683]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x470683]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x2236af in this['backgroundAnims']){
var _0x470683=this['backgroundAnims'][_0x2236af],_0x1a6c78;
for(_0x1a6c78 in _0x470683)_0x470683[_0x1a6c78]['update']();

}
},'updateEntities':function(){
for(var _0x2f8025=0x0;
_0x2f8025<this['entities']['length'];
_0x2f8025++){
var _0x111de6=this['entities'][_0x2f8025];
_0x111de6['_killed']||_0x111de6['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x201788;
for(_0x201788=0x0;
_0x201788<this['backgroundMaps']['length'];
_0x201788++){
var _0x20f834=this['backgroundMaps'][_0x201788];
if(_0x20f834['foreground'])break;
_0x20f834['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x20f834['draw']();

}this['drawEntities']();
for(_0x201788;
_0x201788<this['backgroundMaps']['length'];
_0x201788++)_0x20f834=this['backgroundMaps'][_0x201788],_0x20f834['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x20f834['draw']();

},'drawEntities':function(){
for(var _0x1cbe6e=0x0;
_0x1cbe6e<this['entities']['length'];
_0x1cbe6e++)this['entities'][_0x1cbe6e]['draw']();

},'checkEntities':function(){
for(var _0x3bfe2f={

},_0xfce639=0x0;
_0xfce639<this['entities']['length'];
_0xfce639++){
var _0x49e1ab=this['entities'][_0xfce639];
if(!(_0x49e1ab['type']==ig['Entity']['TYPE']['NONE']&&_0x49e1ab['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x49e1ab['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x413f5c={

},_0x1f4748=Math['floor'](_0x49e1ab['pos']['y']/this['cellSize']),_0x4ea8cb=Math['floor']((_0x49e1ab['pos']['x']+_0x49e1ab['size']['x'])/this['cellSize'])+0x1,_0x4607a3=Math['floor']((_0x49e1ab['pos']['y']+_0x49e1ab['size']['y'])/this['cellSize'])+0x1,_0x4f118d=Math['floor'](_0x49e1ab['pos']['x']/this['cellSize']);
_0x4f118d<_0x4ea8cb;
_0x4f118d++)for(var _0xd93d7c=_0x1f4748;
_0xd93d7c<_0x4607a3;
_0xd93d7c++)if(_0x3bfe2f[_0x4f118d]){
if(_0x3bfe2f[_0x4f118d][_0xd93d7c]){
for(var _0x43b420=_0x3bfe2f[_0x4f118d][_0xd93d7c],_0x579c11=0x0;
_0x579c11<_0x43b420['length'];
_0x579c11++)_0x49e1ab['touches'](_0x43b420[_0x579c11])&&!_0x413f5c[_0x43b420[_0x579c11]['id']]&&(_0x413f5c[_0x43b420[_0x579c11]['id']]=!0x0,ig['Entity']['checkPair'](_0x49e1ab,_0x43b420[_0x579c11]));
_0x43b420['push'](_0x49e1ab);

}else _0x3bfe2f[_0x4f118d][_0xd93d7c]=[_0x49e1ab];

}else _0x3bfe2f[_0x4f118d]={

},_0x3bfe2f[_0x4f118d][_0xd93d7c]=[_0x49e1ab];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x316640,_0x503a75){
return _0x316640['zIndex']-_0x503a75['zIndex'];

},'POS_X':function(_0x1353e9,_0x474308){
return _0x1353e9['pos']['x']+_0x1353e9['size']['x']-(_0x474308['pos']['x']+_0x474308['size']['x']);

},'POS_Y':function(_0x1569f9,_0x4f9038){
return _0x1569f9['pos']['y']+_0x1569f9['size']['y']-(_0x4f9038['pos']['y']+_0x4f9038['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['defines'](function(){
ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['mobile'];

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x3efa83,_0x401596){
_0x401596['imageSmoothingEnabled']=_0x401596['msImageSmoothingEnabled']=_0x401596['mozImageSmoothingEnabled']=_0x401596['oImageSmoothingEnabled']=!0x1,_0x3efa83['style']['imageRendering']='-moz-crisp-edges',_0x3efa83['style']['imageRendering']='-o-crisp-edges',_0x3efa83['style']['imageRendering']='-webkit-optimize-contrast',_0x3efa83['style']['imageRendering']='crisp-edges',_0x3efa83['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0xbda296,_0xe55c55){
_0xe55c55['imageSmoothingEnabled']=_0xe55c55['msImageSmoothingEnabled']=_0xe55c55['mozImageSmoothingEnabled']=_0xe55c55['oImageSmoothingEnabled']=!0x0,_0xbda296['style']['imageRendering']='',_0xbda296['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x2beb52=!0x1;
try{
_0x2beb52=window['self']!==window['top'],!0x1===_0x2beb52&&(_0x2beb52=0x0<window['frames']['length']);

}catch(_0x5b10f7){
_0x2beb52=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x420f2d){
var _0x3d1818=_0x420f2d['target']['tagName'];
if(!('INPUT'==_0x3d1818||'TEXTAREA'==_0x3d1818)){
if(_0x3d1818='keydown'==_0x420f2d['type']?_0x420f2d['keyCode']:0x2==_0x420f2d['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x2beb52&&0x0>_0x3d1818&&window['focus'](),('touchstart'==_0x420f2d['type']||'mousedown'==_0x420f2d['type'])&&this['mousemove'](_0x420f2d),_0x3d1818=this['bindings'][_0x3d1818])this['actions'][_0x3d1818]=!0x0,this['locks'][_0x3d1818]||(this['presses'][_0x3d1818]=!0x0,this['locks'][_0x3d1818]=!0x0),_0x420f2d['stopPropagation'](),_0x420f2d['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x483a32){
var _0xb0e30e=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0xaad48d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xaad48d=ig['system']['canvas']['getBoundingClientRect']()),_0x483a32=_0x483a32['touches']?_0x483a32['touches'][0x0]:_0x483a32,this['mouse']['x']=(_0x483a32['clientX']-_0xaad48d['left'])/_0xb0e30e,this['mouse']['y']=(_0x483a32['clientY']-_0xaad48d['top'])/_0xb0e30e;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x428fac){

}
},'keyup':function(_0x591a07){
var _0x3c41d6=_0x591a07['target']['tagName'];
if(!('INPUT'==_0x3c41d6||'TEXTAREA'==_0x3c41d6)){
if(_0x3c41d6=this['bindings']['keyup'==_0x591a07['type']?_0x591a07['keyCode']:0x2==_0x591a07['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x3c41d6]=!0x0,_0x591a07['stopPropagation'](),_0x591a07['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x37be14){

}
}
}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'jellee-roman','source':'media/fonts/jellee-roman'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x5316f4=document['createElement']('style');
_0x5316f4['type']='text/css';
for(var _0xbf928f='',_0x3342c2=0x0;
_0x3342c2<this['fonts']['length'];
_0x3342c2++)var _0x433e51=this['fonts'][_0x3342c2],_0xbf928f=_0xbf928f+('@font-face\x20{
font-family:\x20\x27'+_0x433e51['name']+'\x27;
src:\x20url(\x27'+_0x433e51['source']+'.eot\x27);
src:\x20url(\x27'+_0x433e51['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x433e51['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x433e51['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x433e51['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x433e51['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x5316f4['appendChild'](document['createTextNode'](_0xbf928f)),document['head']['appendChild'](_0x5316f4);

}
},'isValid':function(){
for(var _0x1a5887=0x0;
_0x1a5887<this['fonts']['length'];
_0x1a5887++)if(!this['_isValidName'](this['fonts'][_0x1a5887]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x451796){
return-0x1==_0x451796['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x1799c8,_0x3877fd){
this['onload']=_0x1799c8,this['onerror']=_0x3877fd;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x5e5d7e=[],_0x56ca68=0x0;
_0x56ca68<this['fontInfo']['fonts']['length'];
_0x56ca68++){
var _0x4830a9=new FontFaceObserver(this['fontInfo']['fonts'][_0x56ca68]['name']);
_0x5e5d7e['push'](_0x4830a9['load']());

}Promise['all'](_0x5e5d7e)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x4b5631,_0x2a00bd,_0x5c28b9,_0x5874d6){
if(this['JQUERYAVAILABLE'])_0x4b5631['on'](_0x2a00bd,_0x5c28b9);
else _0x4b5631['addEventListener'](_0x2a00bd,_0x5c28b9,_0x5874d6);

},'create':function(_0x511d4f){
return this['JQUERYAVAILABLE']?$('<'+_0x511d4f+'>'):ig['$new'](_0x511d4f);

},'getElementByClass':function(_0x4fbe8e){
return this['JQUERYAVAILABLE']?$('.'+_0x4fbe8e):document['getElementsByClassName'](_0x4fbe8e);

},'getElementById':function(_0x15e6d9){
return this['JQUERYAVAILABLE']?0x0<$(_0x15e6d9)['length']?$(_0x15e6d9):null:ig['$'](_0x15e6d9);

},'appendChild':function(_0x112673,_0x261add){
this['JQUERYAVAILABLE']?_0x112673['append'](_0x261add):_0x112673['appendChild'](_0x261add);

},'appendToBody':function(_0x1a49ed){
this['JQUERYAVAILABLE']?$('body')['append'](_0x1a49ed):document['body']['appendChild'](_0x1a49ed);

},'resize':function(_0x5e2281,_0x1f3e2b,_0x5870a8){
if(this['JQUERYAVAILABLE'])_0x5e2281['width'](_0x1f3e2b['toFixed'](0x2)),_0x5e2281['height'](_0x5870a8['toFixed'](0x2));
else{
var _0xe7cc76=_0x5e2281['style']['visibility'];
_0x1f3e2b='width:'+_0x1f3e2b['toFixed'](0x2)+'px;
\x20height:'+_0x5870a8['toFixed'](0x2)+'px;
',this['attr'](_0x5e2281,'style',_0x1f3e2b),_0x5e2281['style']['visibility']=_0xe7cc76;

}
},'resizeOffsetLeft':function(_0x157614,_0x33d820,_0x52a8c6,_0x5b3b98){
if(this['JQUERYAVAILABLE'])_0x157614['width'](_0x33d820['toFixed'](0x2)),_0x157614['height'](_0x52a8c6['toFixed'](0x2)),_0x157614['css']('left',_0x5b3b98);
else{
var _0x32ec56=_0x157614['style']['visibility'];
_0x33d820='width:'+_0x33d820['toFixed'](0x2)+'px;
\x20height:'+_0x52a8c6['toFixed'](0x2)+'px;
\x20left:\x20'+_0x5b3b98['toFixed'](0x2)+'px;
',this['attr'](_0x157614,'style',_0x33d820),_0x157614['style']['visibility']=_0x32ec56;

}
},'resizeOffset':function(_0x1719f6,_0x3726cf,_0x58e1fd,_0x1d080d,_0x13efd0){
if(this['JQUERYAVAILABLE'])_0x1719f6['width'](_0x3726cf['toFixed'](0x2)),_0x1719f6['height'](_0x58e1fd['toFixed'](0x2)),_0x1719f6['css']('left',_0x1d080d),_0x1719f6['css']('top',_0x13efd0);
else{
var _0x7e785d=_0x1719f6['style']['visibility'];
_0x3726cf='width:'+_0x3726cf['toFixed'](0x2)+'px;
\x20height:'+_0x58e1fd['toFixed'](0x2)+'px;
\x20left:\x20'+_0x1d080d['toFixed'](0x2)+'px;
\x20top:\x20'+_0x13efd0['toFixed'](0x2)+'px;
',this['attr'](_0x1719f6,'style',_0x3726cf),_0x1719f6['style']['visibility']=_0x7e785d;

}
},'css':function(_0xbd36ca,_0x554e47){
if(this['JQUERYAVAILABLE'])_0xbd36ca['css'](_0x554e47);
else{
var _0x576e51='',_0x150674;
for(_0x150674 in _0x554e47)_0x576e51+=_0x150674+':'+_0x554e47[_0x150674]+';
';
this['attr'](_0xbd36ca,'style',_0x576e51);

}
},'getOffsets':function(_0x18ba06){
return this['JQUERYAVAILABLE']?(_0x18ba06=_0x18ba06['offset'](),{
'left':_0x18ba06['left'],'top':_0x18ba06['top']
}):{
'left':_0x18ba06['offsetLeft'],'top':_0x18ba06['offsetTop']
};

},'attr':function(_0xd27d9f,_0x53dcc0,_0x25ab1b){
if('undefined'===typeof _0x25ab1b)return this['JQUERYAVAILABLE']?_0xd27d9f['attr'](_0x53dcc0):_0xd27d9f['getAttribute'](_0x53dcc0);
this['JQUERYAVAILABLE']?_0xd27d9f['attr'](_0x53dcc0,_0x25ab1b):_0xd27d9f['setAttribute'](_0x53dcc0,_0x25ab1b);

},'show':function(_0x4ca843){
_0x4ca843&&'undefined'!==typeof _0x4ca843&&(this['JQUERYAVAILABLE']?(_0x4ca843['show'](),_0x4ca843['css']('visibility','visible')):_0x4ca843&&(_0x4ca843['style']?_0x4ca843['style']['visibility']='visible':_0x4ca843[0x0]&&(_0x4ca843[0x0]['style']['visibility']='visible')));

},'hide':function(_0x9a4703){
_0x9a4703&&'undefined'!==typeof _0x9a4703&&(this['JQUERYAVAILABLE']?(_0x9a4703['hide'](),_0x9a4703['css']('visibility','hidden')):_0x9a4703&&(_0x9a4703['style']?_0x9a4703['style']['visibility']='hidden':_0x9a4703[0x0]&&(_0x9a4703[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x584194){
for(var _0x8fa6a5=window['location']['search']['substring'](0x1)['split']('&'),_0x39b41c=0x0;
_0x39b41c<_0x8fa6a5['length'];
_0x39b41c++){
var _0x3cf1a0=_0x8fa6a5[_0x39b41c]['split']('=');
if(decodeURIComponent(_0x3cf1a0[0x0])==_0x584194)return decodeURIComponent(_0x3cf1a0[0x1]);

}
},'forcedDeviceDetection':function(){
var _0xb2ad8d=this['getQueryVariable']('device');
if(_0xb2ad8d)switch(_0xb2ad8d){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x3f1b29=this['getQueryVariable']('force-rotate');
if(_0x3f1b29)switch(_0x3f1b29){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x56a989,_0x124b34){
this['x']=_0x56a989||0x0,this['y']=_0x124b34||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x2d9d1b){
return typeof _0x2d9d1b===this['valType']&&(this['y']=_0x2d9d1b),this['y'];

},'col':function(_0x21711e){
return typeof _0x21711e===this['valType']&&(this['x']=_0x21711e),this['x'];

},'add':function(_0x5642d5){
return _0x5642d5 instanceof Vector2?(this['x']+=_0x5642d5['x'],this['y']+=_0x5642d5['y']):(this['x']+=_0x5642d5,this['y']+=_0x5642d5),this;

},'sub':function(_0x3b1d8a){
return _0x3b1d8a instanceof Vector2?(this['x']-=_0x3b1d8a['x'],this['y']-=_0x3b1d8a['y']):(this['x']-=_0x3b1d8a,this['y']-=_0x3b1d8a),this;

},'mul':function(_0x39e28d){
return _0x39e28d instanceof Vector2?(this['x']*=_0x39e28d['x'],this['y']*=_0x39e28d['y']):(this['x']*=_0x39e28d,this['y']*=_0x39e28d),this;

},'div':function(_0x35a44b){
return _0x35a44b instanceof Vector2?(0x0!=_0x35a44b['x']&&(this['x']/=_0x35a44b['x']),0x0!=_0x35a44b['y']&&(this['y']/=_0x35a44b['y'])):0x0!=_0x35a44b&&(this['x']/=_0x35a44b,this['y']/=_0x35a44b),this;

},'equals':function(_0x4efe42){
return this['x']==_0x4efe42['x']&&this['y']==_0x4efe42['y'];

},'dot':function(_0x2ba6ec){
return this['x']*_0x2ba6ec['x']+this['y']*_0x2ba6ec['y'];

},'cross':function(_0x5a8f2a){
return this['x']*_0x5a8f2a['y']-this['y']*_0x5a8f2a['x'];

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

},'angleTo':function(_0x3ba293){
return Math['acos'](this['dot'](_0x3ba293)/(this['length']()*_0x3ba293['length']()));

},'toArray':function(_0x22666f){
return[this['x'],this['y']]['slice'](0x0,_0x22666f||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x95df4e,_0x2f3f7c){
return this['x']=_0x95df4e,this['y']=_0x2f3f7c,this;

},'unit':function(){
var _0x54996c=this['length']();
if(0x0<_0x54996c)return new Vector2(this['x']/_0x54996c,this['y']/_0x54996c);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x56111b=this['x'];
return this['x']=-this['y'],this['y']=_0x56111b,this;

},'turnLeft':function(){
var _0x53d0ae=this['x'];
return this['x']=this['y'],this['y']=-_0x53d0ae,this;

},'rotate':function(_0x1adedb){
var _0x6ec765=this['clone']();
return this['x']=_0x6ec765['x']*Math['cos'](_0x1adedb)-_0x6ec765['y']*Math['sin'](_0x1adedb),this['y']=_0x6ec765['x']*Math['sin'](_0x1adedb)+_0x6ec765['y']*Math['cos'](_0x1adedb),this;

}
},Vector2['negative']=function(_0xb69f58){
return new Vector2(-_0xb69f58['x'],-_0xb69f58['y']);

},Vector2['add']=function(_0x17446b,_0x4ccfcd){
return _0x4ccfcd instanceof Vector2?new Vector2(_0x17446b['x']+_0x4ccfcd['x'],_0x17446b['y']+_0x4ccfcd['y']):new Vector2(_0x17446b['x']+v,_0x17446b['y']+v);

},Vector2['subtract']=function(_0xf0a4fe,_0x362885){
return _0x362885 instanceof Vector2?new Vector2(_0xf0a4fe['x']-_0x362885['x'],_0xf0a4fe['y']-_0x362885['y']):new Vector2(_0xf0a4fe['x']-v,_0xf0a4fe['y']-v);

},Vector2['multiply']=function(_0xc3c05f,_0x2d81c6){
return _0x2d81c6 instanceof Vector2?new Vector2(_0xc3c05f['x']*_0x2d81c6['x'],_0xc3c05f['y']*_0x2d81c6['y']):new Vector2(_0xc3c05f['x']*v,_0xc3c05f['y']*v);

},Vector2['divide']=function(_0x4085b7,_0x2b6da4){
return _0x2b6da4 instanceof Vector2?new Vector2(_0x4085b7['x']/_0x2b6da4['x'],_0x4085b7['y']/_0x2b6da4['y']):new Vector2(_0x4085b7['x']/v,_0x4085b7['y']/v);

},Vector2['equals']=function(_0x3e1916,_0x586d77){
return _0x3e1916['x']==_0x586d77['x']&&_0x3e1916['y']==_0x586d77['y'];

},Vector2['dot']=function(_0x1d706a,_0x3de810){
return _0x1d706a['x']*_0x3de810['x']+_0x1d706a['y']*_0x3de810['y'];

},Vector2['cross']=function(_0x40934c,_0x4d27bf){
return _0x40934c['x']*_0x4d27bf['y']-_0x40934c['y']*_0x4d27bf['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x1,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x438,0x438)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x438,0x438)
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
},'init':function(_0x88d95c){
this['domHandler']=_0x88d95c;
if('undefined'===typeof _0x88d95c)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x1cea7f=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x1cea7f['x'],this['mobile']['actualSize']['y']/_0x1cea7f['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x548bff=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x548bff=_0x548bff['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x1cea7f['x']*_0x548bff,this['mobile']['actualSize']['y']=_0x1cea7f['y']*_0x548bff,this['scaleRatioMultiplier']['x']=_0x548bff,this['scaleRatioMultiplier']['y']=_0x548bff;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x1cea7f=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x1cea7f['x'],this['desktop']['actualSize']['y']/_0x1cea7f['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x548bff=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x548bff=_0x548bff['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x1cea7f['x']*_0x548bff,this['desktop']['actualSize']['y']=_0x1cea7f['y']*_0x548bff,this['scaleRatioMultiplier']['x']=_0x548bff,this['scaleRatioMultiplier']['y']=_0x548bff);

},'resizeLayers':function(){
for(var _0x22181f=0x0;
_0x22181f<this['coreDivsToResize']['length'];
_0x22181f++){
var _0x50bcb1=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x22181f]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x31eb66=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x3ead5c=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x31eb66&&(_0x31eb66=0x0),0x0>_0x3ead5c&&(_0x3ead5c=0x0),ig['domHandler']['resizeOffset'](_0x50bcb1,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x31eb66,_0x3ead5c);
var _0x31e38d=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x50bcb1,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x31e38d=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x31eb66=Math['min'](_0x31e38d['x'],_0x31e38d['y']),_0x31e38d=this['mobile']['actualResolution']['y']*_0x31eb66,_0x547450=this['mobile']['actualResolution']['x']*_0x31eb66,_0x31eb66=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x31e38d/0x2),_0x3ead5c=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x547450/0x2);
0x0>_0x31eb66&&(_0x31eb66=0x0),0x0>_0x3ead5c&&(_0x3ead5c=0x0),ig['domHandler']['resizeOffset'](_0x50bcb1,Math['floor'](_0x31e38d),Math['floor'](_0x547450),_0x31eb66,_0x3ead5c);

}
}
}else ig['domHandler']['resize'](_0x50bcb1,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x50bcb1,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x31eb66=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x3ead5c=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x31eb66&&(_0x31eb66=0x0),0x0>_0x3ead5c&&(_0x3ead5c=0x0),ig['domHandler']['resizeOffset'](_0x50bcb1,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x31eb66,_0x3ead5c));

}for(var _0x1e2073 in this['adsToResize'])_0x22181f=ig['domHandler']['getElementById']('#'+_0x1e2073),_0x50bcb1=ig['domHandler']['getElementById']('#'+_0x1e2073+'-Box'),_0x31e38d=(window['innerWidth']-this['adsToResize'][_0x1e2073]['box-width'])/0x2+'px',_0x31eb66=(window['innerHeight']-this['adsToResize'][_0x1e2073]['box-height'])/0x2+'px',_0x22181f&&ig['domHandler']['css'](_0x22181f,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x50bcb1&&ig['domHandler']['css'](_0x50bcb1,{
'left':_0x31e38d,'top':_0x31eb66
});
_0x22181f=ig['domHandler']['getElementById']('#canvas'),_0x50bcb1=ig['domHandler']['getOffsets'](_0x22181f),_0x22181f=_0x50bcb1['left'],_0x50bcb1=_0x50bcb1['top'],_0x31e38d=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x1e2073 in this['dynamicClickableEntityDivs']){
_0x31eb66=ig['domHandler']['getElementById']('#'+_0x1e2073);
if(ig['ua']['mobile']){
var _0x547450=this['dynamicClickableEntityDivs'][_0x1e2073]['entity_pos_x'],_0x1e87b4=this['dynamicClickableEntityDivs'][_0x1e2073]['entity_pos_y'],_0x2fa9f6=this['dynamicClickableEntityDivs'][_0x1e2073]['width'],_0x3ead5c=this['dynamicClickableEntityDivs'][_0x1e2073]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x547450=Math['floor'](_0x22181f+_0x547450*this['scaleRatioMultiplier']['x'])+'px',_0x1e87b4=Math['floor'](_0x50bcb1+_0x1e87b4*this['scaleRatioMultiplier']['y'])+'px',_0x2fa9f6=Math['floor'](_0x2fa9f6*this['scaleRatioMultiplier']['x'])+'px',_0x3ead5c=Math['floor'](_0x3ead5c*this['scaleRatioMultiplier']['y'])+'px'):(_0x547450=Math['floor'](_0x547450*this['sizeRatio']['x'])+'px',_0x1e87b4=Math['floor'](_0x1e87b4*this['sizeRatio']['y'])+'px',_0x2fa9f6=Math['floor'](_0x2fa9f6*this['sizeRatio']['x'])+'px',_0x3ead5c=Math['floor'](_0x3ead5c*this['sizeRatio']['y'])+'px');

}else _0x547450=this['dynamicClickableEntityDivs'][_0x1e2073]['entity_pos_x'],_0x1e87b4=this['dynamicClickableEntityDivs'][_0x1e2073]['entity_pos_y'],_0x2fa9f6=this['dynamicClickableEntityDivs'][_0x1e2073]['width'],_0x3ead5c=this['dynamicClickableEntityDivs'][_0x1e2073]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x547450=Math['floor'](_0x547450*this['sizeRatio']['x'])+'px',_0x1e87b4=Math['floor'](_0x1e87b4*this['sizeRatio']['y'])+'px',_0x2fa9f6=Math['floor'](_0x2fa9f6*this['sizeRatio']['x'])+'px',_0x3ead5c=Math['floor'](_0x3ead5c*this['sizeRatio']['y'])+'px'):(_0x547450=Math['floor'](_0x22181f+_0x547450*this['scaleRatioMultiplier']['x'])+'px',_0x1e87b4=Math['floor'](_0x50bcb1+_0x1e87b4*this['scaleRatioMultiplier']['y'])+'px',_0x2fa9f6=Math['floor'](_0x2fa9f6*this['scaleRatioMultiplier']['x'])+'px',_0x3ead5c=Math['floor'](_0x3ead5c*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x31eb66,{
'float':'left','position':'absolute','left':_0x547450,'top':_0x1e87b4,'width':_0x2fa9f6,'height':_0x3ead5c,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x1e2073]['font-size']&&ig['domHandler']['css'](_0x31eb66,{
'font-size':this['dynamicClickableEntityDivs'][_0x1e2073]['font-size']*_0x31e38d+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x2d6d77=!0x1,_0x2d6d77=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x46fc87=this['domHandler']['getElementById']('#orientate'),_0x460496=this['domHandler']['getElementById']('#game');
_0x2d6d77?(this['domHandler']['show'](_0x46fc87),this['domHandler']['hide'](_0x460496),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x460496),this['domHandler']['hide'](_0x46fc87),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x4e5d1e in this['adsToResize']){
var _0x2296d1=ig['domHandler']['getElementById']('#'+_0x4e5d1e),_0x51ec4e=ig['domHandler']['getElementById']('#'+_0x4e5d1e+'-Box'),_0x25dcc6=(window['innerWidth']-this['adsToResize'][_0x4e5d1e]['box-width'])/0x2+'px',_0xdfd8f=(window['innerHeight']-this['adsToResize'][_0x4e5d1e]['box-height'])/0x2+'px';
_0x2296d1&&ig['domHandler']['css'](_0x2296d1,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x51ec4e&&ig['domHandler']['css'](_0x51ec4e,{
'left':_0x25dcc6,'top':_0xdfd8f
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x4ab556){
return _0x4ab556['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x53bcc8){
return _0x53bcc8['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x101b94){
return _0x101b94['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x47ca8a){
window['scrollTo'](0x0,0x1),_0x47ca8a['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x153cfe=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x33261e='ontouchstart'in document['documentElement'];
if(_0x153cfe&&_0x33261e){
var _0x51f313=_0x153cfe=!0x1,_0x1ad2d7=0x0,_0x58db50=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x153cfe=!0x0);

}catch(_0x380407){

}try{
if(_0x153cfe)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x342e4e){

}_0x153cfe=document['head']||document['body'],_0x33261e=document['createElement']('style'),_0x33261e['type']='text/css',_0x33261e['styleSheet']?_0x33261e['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x33261e['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x153cfe['appendChild'](_0x33261e);
try{
addEventListener('test',null,{
get 'passive'(){
_0x51f313=!0x0;

}
});

}catch(_0x35b31f){

}document['addEventListener']('touchstart',function(_0x492632){
0x1===_0x492632['touches']['length']&&(_0x1ad2d7=_0x492632['touches'][0x0]['clientY'],_0x58db50=0x0===window['pageYOffset']);

},!!_0x51f313&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x536fa7){
var _0x349ea2;
if(_0x349ea2=_0x58db50){
_0x58db50=!0x1,_0x349ea2=_0x536fa7['touches'][0x0]['clientY'];
var _0x31154e=_0x349ea2-_0x1ad2d7;
_0x349ea2=(_0x1ad2d7=_0x349ea2,0x0<_0x31154e);

}if(_0x349ea2)return _0x536fa7['preventDefault']();

},!!_0x51f313&&{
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
},'run':function(_0x1db8b7,_0x4089e5){
if(this['apiAvailable'][_0x1db8b7])this['apiAvailable'][_0x1db8b7](_0x4089e5);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x4817eb){
this['debug']&&console['log']('play\x20sound\x20',_0x4817eb);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x1a7931){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x1a7931?this['stayMuteFlag']=!0x0:_0x1a7931&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x17235c){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x17235c?this['stayMuteFlag']=!0x1:_0x17235c&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x1d4083,_0x200ca0){
this['parent'](_0x1d4083,_0x200ca0);
for(var _0x4c8a90 in _0x1d4083)this['soundList'][_0x4c8a90]=_0x4c8a90,ig['music']['add'](_0x1d4083[_0x4c8a90]['path']+'.*',_0x4c8a90);
_0x200ca0&&_0x200ca0['loop']&&(ig['music']['loop']=_0x200ca0['loop']);

},'play':function(_0x2701b8){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x2701b8?ig['music']['play'](_0x2701b8):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0xb779c3){
console['log']('impactmusic:',_0xb779c3),ig['music']['volume']=0x0>_0xb779c3?0x0:isNaN(_0xb779c3)?0x1:0x1<_0xb779c3?0x1:_0xb779c3;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0xc8d498){
this['parent'](_0xc8d498),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x2c6aca){
this['parent'](_0x2c6aca),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x2f41b8,_0x2e8415){
this['parent'](_0x2f41b8,_0x2e8415);
for(var _0x2e8bd2 in _0x2f41b8){
var _0x86451d=new ig['Sound'](_0x2f41b8[_0x2e8bd2]['path']+'.*');
this['soundList'][_0x2e8bd2]=_0x86451d;

}
},'play':function(_0x3fe1df){
this['stayMuteFlag']||('object'===typeof _0x3fe1df?(console['log'](_0x3fe1df+'\x20exists'),_0x3fe1df['play']()):'string'===typeof _0x3fe1df&&this['soundList'][_0x3fe1df]['play']());

},'stop':function(_0x1434b1){
this['parent'](_0x1434b1),_0x1434b1['stop']();

},'volume':function(_0x52cf4f){
ig['soundManager']['volume']=0x0>_0x52cf4f?0x0:isNaN(_0x52cf4f)?0x1:0x1<_0x52cf4f?0x1:_0x52cf4f;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x509941){
this['parent'](_0x509941),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x3d084d){
this['parent'](_0x3d084d),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x5bbe0f,_0xcad382){
this['parent'](_0x5bbe0f,_0xcad382);
for(var _0x33bfc9 in _0x5bbe0f){
var _0x3e46b6=_0x5bbe0f[_0x33bfc9]['path'],_0x3e46b6=new Howl({
'src':[_0x3e46b6+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3e46b6+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x33bfc9]=_0x3e46b6;

}
},'play':function(_0x1de566){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x1de566?_0x1de566['play']():'string'===typeof _0x1de566&&this['soundList'][_0x1de566]['play']());

},'stop':function(_0x17aa7d){
this['parent'](_0x17aa7d),'object'===typeof _0x17aa7d?_0x17aa7d['stop']():'string'===typeof _0x17aa7d&&this['soundList'][_0x17aa7d]['stop']();

},'volume':function(_0x208ef0){
for(var _0x414cfd in this['soundList']){
if(0x0>_0x208ef0){
this['soundList'][_0x414cfd]['volume'](0x0);
break;

}isNaN(_0x208ef0)?this['soundList'][_0x414cfd]['volume'](0x1):0x1<_0x208ef0?this['soundList'][_0x414cfd]['volume'](0x1):this['soundList'][_0x414cfd]['volume'](_0x208ef0);

}
},'getVolume':function(){
for(var _0x1c47c8 in this['soundList'])return this['soundList'][_0x1c47c8]['volume']();

},'mute':function(_0x17483a){
this['parent'](_0x17483a),Howler['mute'](!0x0);

},'unmute':function(_0x4ea6b9){
this['parent'](_0x4ea6b9),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x1a7892,_0x5ae45e){
this['parent'](_0x1a7892,_0x5ae45e);
for(var _0x178c0a in _0x1a7892){
var _0xfd4b31=_0x1a7892[_0x178c0a]['path'],_0xfd4b31=new Howl({
'src':[_0xfd4b31+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xfd4b31+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x178c0a]=_0xfd4b31;

}
},'play':function(_0x49c63a){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x49c63a)this['bgmPlaying']=!0x0,_0x49c63a['play']();
else{
if('string'===typeof _0x49c63a)this['bgmPlaying']=!0x0,this['soundList'][_0x49c63a]['play']();
else for(var _0x506ea4 in this['soundList']){
this['soundList'][_0x506ea4]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x27f372){
this['parent'](_0x27f372);
if(this['bgmPlaying']){
for(var _0x5b9159 in this['soundList'])this['soundList'][_0x5b9159]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x40a343){
console['log']('howler',_0x40a343);
for(var _0x4d2fca in this['soundList']){
if(0x0>_0x40a343){
this['soundList'][_0x4d2fca]['volume'](0x0);
break;

}isNaN(_0x40a343)?this['soundList'][_0x4d2fca]['volume'](0x1):0x1<_0x40a343?this['soundList'][_0x4d2fca]['volume'](0x1):this['soundList'][_0x4d2fca]['volume'](_0x40a343);

}
},'getVolume':function(){
for(var _0x328828 in this['soundList'])return this['soundList'][_0x328828]['volume']();

},'mute':function(_0x5ab691){
this['parent'](_0x5ab691),Howler['mute'](!0x0);

},'unmute':function(_0x20f9b0){
this['parent'](_0x20f9b0),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x2b5e50,_0x4943f3){
this['parent'](_0x2b5e50,_0x4943f3);
for(var _0x422823 in _0x2b5e50){
this['soundList'][_0x422823]=_0x422823;
var _0x187daf=_0x2b5e50[_0x422823]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x187daf+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x187daf+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x2b5e50[_0x422823]['startMp3'],'end':_0x2b5e50[_0x422823]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x10f19d){
console['log']('jukebox:',_0x10f19d),0x0>=_0x10f19d?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x10f19d)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x10f19d?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x10f19d);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x35e28e){
this['parent'](_0x35e28e),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x472b80){
this['parent'](_0x472b80),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x3d6719){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x46d92b){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x2fe97e){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x3d6719));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x3d6719,this['initWebAudio'](_0x3d6719));

},'initWebAudio':function(_0x31f143){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x14c8a2='start',_0x173865='stop',_0x35041b=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x35041b['start']&&(_0x14c8a2='noteOn'),this['webaudio']['compatibility']['start']=_0x14c8a2,'function'!==typeof _0x35041b['stop']&&(_0x173865='noteOff'),this['webaudio']['compatibility']['stop']=_0x173865;
for(var _0x2b7195 in _0x31f143){
this['soundList'][_0x2b7195]=_0x2b7195;
var _0x173865=_0x31f143[_0x2b7195]['path'],_0x14c8a2=_0x173865+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x4eb469=_0x173865+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x4eb469=_0x14c8a2):(_0x173865=navigator['userAgent']['toLowerCase'](),-0x1!=_0x173865['indexOf']('safari')&&-0x1>=_0x173865['indexOf']('chrome')&&(_0x4eb469=_0x14c8a2),_0x173865['indexOf']('win64')&&(_0x4eb469=_0x14c8a2));
var _0x1b3996=new XMLHttpRequest();
_0x1b3996['open']('GET',_0x4eb469,!0x0),_0x1b3996['responseType']='arraybuffer',_0x1b3996['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x1b3996['response'],function(_0x458c11){
this['webaudio']['buffer']=_0x458c11,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x4eb469+'\x22.');

});

}['bind'](this),_0x1b3996['send']();
if(0x4==_0x1b3996['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x46cc43){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x31f143));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x121731=function(){
var _0x21f370=webaudio['context'],_0x56a07d=_0x21f370['createBuffer'](0x1,0x1,0x5622),_0x47f206=_0x21f370['createBufferSource']();
_0x47f206['buffer']=_0x56a07d,_0x47f206['connect'](_0x21f370['destination']),'undefined'===typeof _0x47f206['start']?_0x47f206['noteOn'](0x0):_0x47f206['start'](0x0),setTimeout(function(){
(_0x47f206['playbackState']===_0x47f206['PLAYING_STATE']||_0x47f206['playbackState']===_0x47f206['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x121731,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x121731,!0x1);

}
},'initHTML5Audio':function(_0x336260){
if(this['useHTML5Audio']&&this['audio']){
var _0x4291d3=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x4291d3['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x4291d3['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x4291d3['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x4291d3['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x4291d3['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x4291d3['canPlayType']('audio/x-m4a;
')||_0x4291d3['canPlayType']('audio/m4a;
')||_0x4291d3['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x4291d3['canPlayType']('audio/x-mp4;
')||_0x4291d3['canPlayType']('audio/mp4;
')||_0x4291d3['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x4291d3['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x1957d4 in _0x336260){
this['soundList'][_0x1957d4]=_0x1957d4;
var _0x54c5db=_0x336260[_0x1957d4]['path'],_0x4291d3=_0x54c5db+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x54c5db=_0x54c5db+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x463f3d=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x463f3d=_0x4291d3:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x463f3d=_0x54c5db);
if(_0x463f3d){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x463f3d=_0x54c5db):(_0x336260=navigator['userAgent']['toLowerCase'](),-0x1!=_0x336260['indexOf']('safari')&&-0x1>=_0x336260['indexOf']('chrome')&&(_0x463f3d=_0x54c5db)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x463f3d,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x463f3d,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x74cb58=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x74cb58,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x74cb58,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x4d6281,_0x3ffcc8){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x3ffcc8&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x56bf17='start',_0x450a8f='stop',_0x1d94ac=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x1d94ac['start']&&(_0x56bf17='noteOn'),this['webaudio']['compatibility']['start']=_0x56bf17,'function'!==typeof _0x1d94ac['stop']&&(_0x450a8f='noteOff'),this['webaudio']['compatibility']['stop']=_0x450a8f,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0xe9aba5){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x4d6281||isNaN(_0x4d6281))_0x4d6281=0x0,this['pausedTime']&&(_0x4d6281=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x4d6281,this['webaudio']['buffer']['duration']-_0x4d6281),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x4d6281));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x4d6281);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x15c037=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x4d6281)&&(_0x4d6281=0x0,this['pausedTime']&&(_0x4d6281=this['pausedTime'])),_0x56bf17=this['_duration']-_0x4d6281,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x538573=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x538573;

}this['play']();

}['bind'](this),0x3e8*_0x56bf17+this['playDelay']),0x4===_0x15c037['readyState']||!_0x15c037['readyState']&&navigator['isCocoonJS'])_0x15c037['readyState']=0x4,_0x15c037['currentTime']=_0x4d6281,_0x15c037['muted']=this['muteFlag']||_0x15c037['muted'],_0x15c037['volume']=this['_volume'],setTimeout(function(){
_0x15c037['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x5444b7=function(){
typeof('function'==this['play'])&&(this['play'](),_0x15c037['removeEventListener']('canplaythrough',_0x5444b7,!0x1));

}['bind'](this);
_0x15c037['addEventListener']('canplaythrough',_0x5444b7,!0x1);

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
var _0xe4ee24=this['audio'];
0x4==_0xe4ee24['readyState']&&(this['pausedTime']=_0xe4ee24['currentTime'],_0xe4ee24['currentTime']=0x0,_0xe4ee24['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x3b6b28){
if(isNaN(_0x3b6b28)||null==_0x3b6b28)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x3b6b28,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x36f6be){
this['parent'](_0x36f6be),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x16df78){
this['parent'](_0x16df78),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-info')['defines'](function(){
SoundInfo=ig['Class']['extend']({
'FORMATS':{
'OGG':'.ogg','MP3':'.mp3'
},'sfx':{
'staticSound':{
'path':'media/audio/play/static'
},'buttonBuy':{
'path':'media/audio/coin'
},'buttonOK':{
'path':'media/audio/back'
},'coin1':{
'path':'media/audio/coin1'
},'coin2':{
'path':'media/audio/coin2'
},'coin3':{
'path':'media/audio/coin3'
},'moneybag':{
'path':'media/audio/moneybag'
},'increase':{
'path':'media/audio/increase'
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
'bgmPlayer':null,'miningPlayer':null,'sfxPlayer':null,'focusBlurMute':!0x1,'soundInfo':new SoundInfo(),'init':function(){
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

},'muteSFX':function(_0xcda43d){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0xcda43d);

},'muteBGM':function(_0x58c1d1){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x58c1d1);

},'unmuteSFX':function(_0x28d393){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x28d393);

},'unmuteBGM':function(_0x258ae6){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x258ae6);

},'muteAll':function(_0x345e68){
this['muteSFX'](_0x345e68),this['muteBGM'](_0x345e68);

},'unmuteAll':function(_0xdf1fb9){
this['unlockWebAudio'](),this['unmuteSFX'](_0xdf1fb9),this['unmuteBGM'](_0xdf1fb9);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x3e1e74;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x321e45=this['bgmPlayer']['jukeboxPlayer'];
if(_0x321e45){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x3e1e74=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x41aa57=0.1;
ig['ua']['mobile']&&(_0x41aa57=0.115,ig['ua']['android']&&(_0x41aa57=0.45,_0x3e1e74&&(_0x41aa57=0.3))),_0x321e45['settings']['spritemap']['music']&&(_0x3e1e74=_0x321e45['settings']['spritemap']['music']['end']-_0x41aa57,_0x321e45['getCurrentTime']()>=_0x3e1e74&&(_0x3e1e74=_0x321e45['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x321e45['play'](_0x3e1e74,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x41aa57)):_0x321e45['setCurrentTime'](_0x3e1e74)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x3e1e74=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x41aa57=0.1,ig['ua']['mobile']&&(_0x41aa57=0.115,ig['ua']['android']&&(_0x41aa57=0.45,_0x3e1e74&&(_0x41aa57=0.3))),_0x321e45=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x321e45=0.05),ig['music']['currentTrack']&&(_0x3e1e74=ig['music']['currentTrack']['duration']-_0x41aa57,ig['music']['currentTrack']['currentTime']>=_0x3e1e74&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x321e45,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x41aa57)):ig['music']['currentTrack']['currentTime']=_0x321e45)));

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
var _0x5e3656=null;
return this['browserPrefixes']['forEach'](function(_0x58963f){
if(this['getHiddenPropertyName'](_0x58963f)in document)return _0x5e3656=_0x58963f;

}['bind'](this)),_0x5e3656;

},'getHiddenPropertyName':function(_0x4ebb4a){
return _0x4ebb4a?_0x4ebb4a+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x1e5553){
return(_0x1e5553?_0x1e5553:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x222b92){
return _0x222b92?_0x222b92+'VisibilityState':'visibilityState';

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

},'focus':function(_0x11c84e){
window['focus']&&_0x11c84e&&window['focus']();

},'handleDelayedEvent':function(_0x13651a){
if(!this['hasView']()||'pause'===_0x13651a['type']||'pageHide'===_0x13651a['type']||'blur'===_0x13651a['type']||'focusout'===_0x13651a['type']){
if('blur'===_0x13651a['type']||'focusout'===_0x13651a['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x13651a);

}if('focus'===_0x13651a['type']||'focusin'===_0x13651a['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x13651a);

},'startDelayedEventHandler':function(_0x26fab1){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x75578f){
this['handleDelayedEvent'](_0x75578f);

}['bind'](this,_0x26fab1),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x26fab1):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x483561){
this['handleDelayedEvent'](_0x483561);

}['bind'](this,_0x26fab1),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x26fab1):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x254838){
this['handleDelayedEvent'](_0x254838);

}['bind'](this,_0x26fab1),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x26fab1);

},'onChange':function(_0x55f7d8){
this['startDelayedEventHandler'](_0x55f7d8);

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

},'isSet':function(_0x18a727){
return null!==this['get'](_0x18a727);

},'initUnset':function(_0x22988f,_0x3b64b3){
null===this['get'](_0x22988f)&&this['set'](_0x22988f,_0x3b64b3);

},'get':function(_0x138f7d){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x138f7d));

}catch(_0x4ed285){
return window['localStorage']['getItem'](_0x138f7d);

}
},'getInt':function(_0x1826fa){
return~~this['get'](_0x1826fa);

},'getFloat':function(_0xff3891){
return parseFloat(this['get'](_0xff3891));

},'getBool':function(_0x3767b6){
return!!this['get'](_0x3767b6);

},'key':function(_0x2c42a4){
return this['isCapable']()?window['localStorage']['key'](_0x2c42a4):null;

},'set':function(_0x2116a2,_0x5cb492){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x2116a2,JSON['stringify'](_0x5cb492));

}catch(_0x59464e){
console['log'](_0x59464e);

}
},'setHighest':function(_0x4d0158,_0x27bcc7){
_0x27bcc7>this['getFloat'](_0x4d0158)&&this['set'](_0x4d0158,_0x27bcc7);

},'remove':function(_0x2bafab){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x2bafab);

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
for(var _0x3c4903 in this['bindings']){
this[_0x3c4903]=_0x3c4903;
for(var _0x2af2c3=0x0;
_0x2af2c3<this['bindings'][_0x3c4903]['length'];
_0x2af2c3++)ig['input']['bind'](this['bindings'][_0x3c4903][_0x2af2c3],_0x3c4903);

}
},'getPos':function(){
return this['pos']['set'](ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x2a4d5a in this['bindings']){
this[_0x2a4d5a]=_0x2a4d5a;
for(var _0x80b32e=0x0;
_0x80b32e<this['bindings'][_0x2a4d5a]['length'];
_0x80b32e++)ig['input']['bind'](this['bindings'][_0x2a4d5a][_0x80b32e],_0x2a4d5a);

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
var _0x458bc7=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x458bc7&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x458bc7;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x53addc){
return'object'==typeof _0x53addc?_0x53addc['pressed']:0x1==_0x53addc;

},'buttonDown':function(_0x3d14cb){
if(_0x3d14cb=this['bindings'][_0x3d14cb])this['states'][_0x3d14cb]=!0x0,this['downLocks'][_0x3d14cb]||(this['presses'][_0x3d14cb]=!0x0,this['downLocks'][_0x3d14cb]=!0x0);

},'buttonUp':function(_0x1819d1){
if((_0x1819d1=this['bindings'][_0x1819d1])&&this['downLocks'][_0x1819d1]&&!this['upLocks'][_0x1819d1])this['states'][_0x1819d1]=!0x1,this['releases'][_0x1819d1]=!0x0,this['upLocks'][_0x1819d1]=!0x0;

},'clearPressed':function(){
for(var _0xa37435 in this['releases'])this['states'][_0xa37435]=!0x1,this['downLocks'][_0xa37435]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x1a950e,_0x3e2e75){
this['bindings'][_0x1a950e]=_0x3e2e75;

},'unbind':function(_0x21661d){
this['releases'][this['bindings'][_0x21661d]]=!0x0,this['bindings'][_0x21661d]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x2c6505){
return this['states'][_0x2c6505];

},'pressed':function(_0x29ae73){
return this['presses'][_0x29ae73];

},'released':function(_0x11ce5c){
return this['releases'][_0x11ce5c];

},'clamp':function(_0x2faae9,_0x46e99a,_0x2f83c8){
return _0x2faae9<_0x46e99a?_0x46e99a:_0x2faae9>_0x2f83c8?_0x2f83c8:_0x2faae9;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x825a7f in this['bindings']){
for(var _0x31d780=!0x1,_0x1d137b=0x0;
_0x1d137b<this['list']['length'];
_0x1d137b++){
var _0x3d878c=this['list'][_0x1d137b];
if(_0x3d878c&&_0x3d878c['buttons']&&this['buttonPressed'](_0x3d878c['buttons'][_0x825a7f])){
_0x31d780=!0x0;
break;

}
}_0x31d780?this['buttonDown'](_0x825a7f):this['buttonUp'](_0x825a7f);

}for(_0x1d137b=0x0;
_0x1d137b<this['list']['length'];
_0x1d137b++)if((_0x3d878c=this['list'][_0x1d137b])&&_0x3d878c['axes']){
_0x825a7f=_0x3d878c['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x31d780=_0x3d878c['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x17a060=_0x3d878c['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x3d878c=_0x3d878c['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x825a7f)?0x0:_0x825a7f,this['leftStick']['y']+=isNaN(_0x31d780)?0x0:_0x31d780,this['rightStick']['x']+=isNaN(_0x17a060)?0x0:_0x17a060,this['rightStick']['y']+=isNaN(_0x3d878c)?0x0:_0x3d878c;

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
for(var _0x6423eb in this['bindings'])for(var _0x53250d=0x0;
_0x53250d<this['bindings'][_0x6423eb]['length'];
_0x53250d++)ig['gamepadInput']['bind'](this['bindings'][_0x6423eb][_0x53250d],_0x6423eb);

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
for(var _0x54b364=[],_0x188580=0x0;
_0x188580<ig['multitouchInput']['touches']['length'];
_0x188580++){
var _0xe61f46=ig['multitouchInput']['touches'][_0x188580];
_0x54b364['push']({
'x':_0xe61f46['x'],'y':_0xe61f46['y']
});

}return _0x54b364;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x20a09a){
if(ig['ua']['touchDevice']){
var _0x2479f0=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3aa75f=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2479f0=ig['system']['scale']*(_0x2479f0/ ig['system']['realWidth']),_0x3aa75f=ig['system']['scale']*(_0x3aa75f/ ig['system']['realHeight']);
if(_0x20a09a['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x20a09a['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x4143d6={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4143d6=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x479f80=0x0;
_0x479f80<_0x20a09a['touches']['length'];
_0x479f80++){
var _0x252c3b=_0x20a09a['touches'][_0x479f80];
_0x252c3b&&this['touches']['push']({
'x':(_0x252c3b['clientX']-_0x4143d6['left'])/_0x2479f0,'y':(_0x252c3b['clientY']-_0x4143d6['top'])/_0x3aa75f
});

}
}else this['windowMove'](_0x20a09a);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2aaf2d){

}
},'touchdown':function(_0x235210){
var _0x5c76f7=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x40a1e6=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5c76f7=ig['system']['scale']*(_0x5c76f7/ ig['system']['realWidth']),_0x40a1e6=ig['system']['scale']*(_0x40a1e6/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x235210);
else{
if(ig['ua']['touchDevice']&&_0x235210['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x235210['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x816a70={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x816a70=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x4e8f05=0x0;
_0x4e8f05<_0x235210['touches']['length'];
_0x4e8f05++){
var _0x3bae7f=_0x235210['touches'][_0x4e8f05];
_0x3bae7f&&this['touches']['push']({
'x':(_0x3bae7f['clientX']-_0x816a70['left'])/_0x5c76f7,'y':(_0x3bae7f['clientY']-_0x816a70['top'])/_0x40a1e6
});

}
}
}
},'touchup':function(_0x3a5953){
var _0x1d89d1=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x1d89d1=ig['system']['scale']*(_0x1d89d1/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x3a5953);
else{
this['lastEventUp']=_0x3a5953;
var _0x2b00e5={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2b00e5=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x3a5953=(_0x3a5953['changedTouches'][0x0]['clientX']-_0x2b00e5['left'])/_0x1d89d1;
for(_0x1d89d1=0x0;
_0x1d89d1<this['touches']['length'];
_0x1d89d1++)this['touches'][_0x1d89d1]['x']>=_0x3a5953-0x28&&this['touches'][_0x1d89d1]['x']<=_0x3a5953+0x28&&this['touches']['splice'](_0x1d89d1,0x1);

}
}ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5c47db){

}
},'windowKeyDown':function(_0x481a86){
var _0x2ec2c0=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3931e3=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2ec2c0=ig['system']['scale']*(_0x2ec2c0/ ig['system']['realWidth']),_0x3931e3=ig['system']['scale']*(_0x3931e3/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x25c363={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x25c363=ig['system']['canvas']['getBoundingClientRect']()),_0x481a86=_0x481a86['changedTouches']?_0x481a86['changedTouches']:[_0x481a86];
for(var _0x799648=0x0;
_0x799648<_0x481a86['length'];
++_0x799648){
for(var _0x42b65c=_0x481a86[_0x799648],_0x3a1dc1='undefined'!=typeof _0x42b65c['identifier']?_0x42b65c['identifier']:'undefined'!=typeof _0x42b65c['pointerId']?_0x42b65c['pointerId']:0x1,_0x57aad8=(_0x42b65c['clientX']-_0x25c363['left'])/_0x2ec2c0,_0x42b65c=(_0x42b65c['clientY']-_0x25c363['top'])/_0x3931e3,_0x66cac8=0x0;
_0x66cac8<this['touches']['length'];
++_0x66cac8)this['touches'][_0x66cac8]['identifier']==_0x3a1dc1&&this['touches']['splice'](_0x66cac8,0x1);
this['touches']['push']({
'x':_0x57aad8,'y':_0x42b65c,'identifier':_0x3a1dc1
});

}for(_0x2ec2c0=0x0;
_0x2ec2c0<this['touches']['length'];
_0x2ec2c0++);

}
},'windowKeyUp':function(_0x4a0fc0){
_0x4a0fc0='undefined'!=typeof _0x4a0fc0['identifier']?_0x4a0fc0['identifier']:'undefined'!=typeof _0x4a0fc0['pointerId']?_0x4a0fc0['pointerId']:0x1;
for(var _0xd08514=0x0;
_0xd08514<this['touches']['length'];
++_0xd08514)this['touches'][_0xd08514]['identifier']==_0x4a0fc0&&this['touches']['splice'](_0xd08514,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x260c76){

}
},'windowMove':function(_0x539cc6){
var _0x169b9f=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x20fdef=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x169b9f=ig['system']['scale']*(_0x169b9f/ ig['system']['realWidth']),_0x20fdef=ig['system']['scale']*(_0x20fdef/ ig['system']['realHeight']),_0x2cadfe={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2cadfe=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x5936d7='undefined'!=typeof _0x539cc6['identifier']?_0x539cc6['identifier']:'undefined'!=typeof _0x539cc6['pointerId']?_0x539cc6['pointerId']:0x1,_0xae4467=0x0;
_0xae4467<this['touches']['length'];
++_0xae4467)if(this['touches'][_0xae4467]['identifier']==_0x5936d7){
var _0x6b83c9=(_0x539cc6['clientY']-_0x2cadfe['top'])/_0x20fdef;
this['touches'][_0xae4467]['x']=(_0x539cc6['clientX']-_0x2cadfe['left'])/_0x169b9f,this['touches'][_0xae4467]['y']=_0x6b83c9;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1b50cb){

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x957752,_0x2bb2df){
null===this['get'](_0x957752)&&this['set'](_0x957752,_0x2bb2df);

},'set':function(_0x175ac1,_0x24b4f8){
this['tempData'][_0x175ac1]=JSON['stringify'](_0x24b4f8);

},'setHighest':function(_0xcd76,_0x974f4b){
_0x974f4b>this['getFloat'](_0xcd76)&&this['set'](_0xcd76,_0x974f4b);

},'get':function(_0x1041aa){
return'undefined'==typeof this['tempData'][_0x1041aa]?null:JSON['parse'](this['tempData'][_0x1041aa]);

},'getInt':function(_0x525349){
return~~this['get'](_0x525349);

},'getFloat':function(_0xd616dd){
return parseFloat(this['get'](_0xd616dd));

},'getBool':function(_0x5249c9){
return!!this['get'](_0x5249c9);

},'isSet':function(_0x48093c){
return null!==this['get'](_0x48093c);

},'remove':function(_0x343a4b){
delete this['tempData'][_0x343a4b];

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

}catch(_0x3866ad){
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

},'press':function(_0x4d9297){
return ig['input']['pressed'](_0x4d9297)||this['gamepad']&&this['gamepad']['press'](_0x4d9297)?!0x0:!0x1;

},'held':function(_0x373438){
return ig['input']['state'](_0x373438)||this['gamepad']&&this['gamepad']['state'](_0x373438)?!0x0:!0x1;

},'release':function(_0x6a284b){
return ig['input']['released'](_0x6a284b)||this['gamepad']&&this['gamepad']['released'](_0x6a284b)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x26c2ce,_0x323eab,_0x1048bb,_0x359da1,_0x19baf6){
return _0x26c2ce['x']>_0x323eab+_0x359da1||_0x26c2ce['x']<_0x323eab||_0x26c2ce['y']>_0x1048bb+_0x19baf6||_0x26c2ce['y']<_0x1048bb?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x2cba79){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x2e648e){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x2e648e);

},'storageGet':function(_0x3d0343){
return!this['localStorageSupport']?null:this['storage']['get'](_0x3d0343);

},'storageSet':function(_0x102439,_0x2c7cb3){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x102439,_0x2c7cb3);

},'assert':function(_0x5977e1,_0x344b7a,_0x1a9df7){
if(_0x344b7a!==_0x1a9df7)throw'actualValue:'+_0x344b7a+'\x20not\x20equal\x20to\x20testValue:'+_0x1a9df7+'\x20at\x20'+_0x5977e1;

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
},'init':function(_0x2e4b4d,_0x4ad94e,_0x3309c2){
this['parent'](_0x2e4b4d,_0x4ad94e,_0x3309c2),this['_offset']['x']=this['offset']['x'],this['_offset']['y']=this['offset']['y'],this['_size']['x']=this['size']['x'],this['_size']['y']=this['size']['y'],this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x583ad2=ig['system']['context'];
_0x583ad2['save'](),this['centeredScale']?(_0x583ad2['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x'])+this['_size']['x']/0x2,ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])+this['_size']['y']/0x2),_0x583ad2['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](-this['_size']['x']/0x2,-this['_size']['y']/0x2)):(_0x583ad2['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x583ad2['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0)),_0x583ad2['restore']();

},'setScale':function(_0x1f65d3,_0x5e1b2b){
var _0x142622=this['size']['x'],_0x2b7467=this['size']['y'];
this['scale']['x']=_0x1f65d3||this['scale']['x'],this['scale']['y']=_0x5e1b2b||this['scale']['y'],this['_scale']['x']=this['scale']['x']/ ig['system']['scale'],this['_scale']['y']=this['scale']['y']/ ig['system']['scale'],this['offset']['x']=this['_offset']['x']*this['_scale']['x'],this['offset']['y']=this['_offset']['y']*this['_scale']['y'],this['size']['x']=this['_size']['x']*this['_scale']['x'],this['size']['y']=this['_size']['y']*this['_scale']['y'],this['pos']['x']+=(_0x142622-this['size']['x'])/0x2,this['pos']['y']+=(_0x2b7467-this['size']['y'])/0x2;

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
var _0x359968=this['storage']['get'](this['storageName']);
if(null===_0x359968||'undefined'===typeof _0x359968)_0x359968=this['initData']();
for(var _0x4c69cd in _0x359968)this['sessionData'][_0x4c69cd]=_0x359968[_0x4c69cd];
this['storage']['set'](this['storageName'],_0x359968);

},ig['Game']['prototype']['saveAll']=function(){
var _0x38e883=this['storage']['get'](this['storageName']),_0x117d36;
for(_0x117d36 in _0x38e883)_0x38e883[_0x117d36]=this['sessionData'][_0x117d36];
this['storage']['set'](this['storageName'],_0x38e883);

},ig['Game']['prototype']['load']=function(_0x5bf56f){
return this['storage']['get'](this['storageName'])[_0x5bf56f];

},ig['Game']['prototype']['save']=function(_0x79361,_0x1356fc){
var _0x342662=this['storage']['get'](this['storageName']);
_0x342662[_0x79361]=_0x1356fc,this['storage']['set'](this['storageName'],_0x342662);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bg':new ig['Image']('media/graphics/sprites/menu/background.png'),'title':new ig['Image']('media/graphics/sprites/menu/title.png'),'loadingFrameImage':new ig['Image']('media/graphics/splash/loading/loading_frame.png'),'loadingBarImage':new ig['Image']('media/graphics/splash/loading/loading_bar.png'),'loadingTextImage':new ig['Image']('media/graphics/splash/loading/loading-text.png'),'loadingBarSize':{
'x':0x177,'y':0x20
},'bgSize':{
'x':0x261,'y':0x439
},'init':function(_0x394c0b,_0x2223b6){
this['parent'](_0x394c0b,_0x2223b6),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent'](),this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame),this['draw']();

},'tapToStartDiv':function(_0x1912ec){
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
\x20font-family:\x20jellee-roman;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>',(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x188999){
console['log'](_0x188999);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x1912ec&&_0x1912ec();

});

}
},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'],this['animWidth']=this['customAnim']['width'],this['customAnim']=new ig['Animation'](this['customAnim'],0.025,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);

},'animate':function(){
ig['Timer']['step'](),this['customAnim']['update']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#ddf7b0',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),x=ig['responsive']['width']/0x2-this['loadingBarSize']['x']/0x2,y=0.8*ig['responsive']['height'];
for(var _0x564f2e=Math['floor'](ig['responsive']['width']/this['bgSize']['x'])+0x1,_0x1891bf=0x0;
_0x1891bf<_0x564f2e;
_0x1891bf++)for(var _0x4d40a3=Math['floor'](ig['responsive']['height']/this['bgSize']['y'])+0x1,_0x1b3a73=0x0;
_0x1b3a73<_0x4d40a3;
_0x1b3a73++)this['bg']['draw'](_0x1891bf*this['bgSize']['x'],_0x1b3a73*this['bgSize']['y']);
this['title']['draw'](ig['responsive']['width']/0x2-this['title']['width']/0x2,ig['responsive']['height']/0x2-0x32-this['title']['height']/0x2),this['loadingFrameImage']['draw'](x,y),this['loadingBarImage']['draw'](x+(this['loadingFrameImage']['width']-this['loadingBarImage']['width'])/0x2,y+(this['loadingFrameImage']['height']-this['loadingBarImage']['height'])/0x2,0x0,0x0,this['loadingBarSize']['x']*this['_drawStatus'],this['loadingBarSize']['y']),this['loadingTextImage']['draw']((ig['responsive']['width']-this['loadingTextImage']['width'])/0x2,y+0x32),ig['system']['context']['measureText'](_STRINGS['Splash']['Loading']),ig['system']['context']['font']='bold\x2014px\x20jellee-roman',ig['system']['context']['fillStyle']='#64bed8',this['drawVersion']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x53507a=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x53507a['save'](),_0x53507a['textBaseline']='bottom',_0x53507a['textAlign']='left',_0x53507a['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x53507a['fillStyle']=fillStyle||'#ffffff',_0x53507a['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x53507a['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x52ae49){
for(var _0x41c1c9=0x0;
_0x41c1c9<this['length'];
++_0x41c1c9)if(this[_0x41c1c9]===_0x52ae49)return _0x41c1c9;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x2a94cb=[],_0x5c4a40=0x0;
_0x5c4a40<this['tweens']['length'];
_0x5c4a40++)this['tweens'][_0x5c4a40]['update'](),this['tweens'][_0x5c4a40]['complete']||_0x2a94cb['push'](this['tweens'][_0x5c4a40]);
this['tweens']=_0x2a94cb;

}
},ig['Entity']['prototype']['tween']=function(_0x2261d0,_0x477e19,_0x2ff016){
return _0x2261d0=new ig['Tween'](this,_0x2261d0,_0x477e19,_0x2ff016),this['tweens']['push'](_0x2261d0),_0x2261d0;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x5d9645=0x0;
_0x5d9645<this['tweens']['length'];
_0x5d9645++)this['tweens'][_0x5d9645]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x3fb39f=0x0;
_0x3fb39f<this['tweens']['length'];
_0x3fb39f++)this['tweens'][_0x3fb39f]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x567462){
for(var _0x5b6b06=0x0;
_0x5b6b06<this['tweens']['length'];
_0x5b6b06++)this['tweens'][_0x5b6b06]['stop'](_0x567462);

},ig['Tween']=function(_0x578f01,_0x3a21ee,_0x420c28,_0x2f06e4){
var _0x3d3381={

},_0x65f3fc={

},_0x54404a={

},_0x3d78a8=0x0,_0x372716=!0x1,_0x204b56=!0x1,_0x53eb85=!0x1;
this['duration']=_0x420c28,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=this['onUpdate']=this['onStart']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x2f06e4),this['loopNum']=this['loopCount'],this['chain']=function(_0x14f414){
_0x53eb85=_0x14f414;

},this['initEnd']=function(_0x2ad2d1,_0x4534c2,_0x1cc7b3){
if('object'!==typeof _0x4534c2[_0x2ad2d1])_0x1cc7b3[_0x2ad2d1]=_0x4534c2[_0x2ad2d1];
else{
for(subprop in _0x4534c2[_0x2ad2d1])_0x1cc7b3[_0x2ad2d1]||(_0x1cc7b3[_0x2ad2d1]={

}),this['initEnd'](subprop,_0x4534c2[_0x2ad2d1],_0x1cc7b3[_0x2ad2d1]);

}
},this['initStart']=function(_0x2b4e87,_0xe71eb3,_0x2a9b4e,_0xe1959e){
if('object'!==typeof _0x2a9b4e[_0x2b4e87])'undefined'!==typeof _0xe71eb3[_0x2b4e87]&&(_0xe1959e[_0x2b4e87]=_0x2a9b4e[_0x2b4e87]);
else{
for(subprop in _0x2a9b4e[_0x2b4e87])_0xe1959e[_0x2b4e87]||(_0xe1959e[_0x2b4e87]={

}),'undefined'!==typeof _0xe71eb3[_0x2b4e87]&&this['initStart'](subprop,_0xe71eb3[_0x2b4e87],_0x2a9b4e[_0x2b4e87],_0xe1959e[_0x2b4e87]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x3d78a8=0x0,-0x1==_0x578f01['tweens']['indexOf'](this)&&_0x578f01['tweens']['push'](this),_0x204b56=!0x0,_0x372716=new ig['Timer']();
for(var _0x4354d4 in _0x3a21ee)this['initEnd'](_0x4354d4,_0x3a21ee,_0x65f3fc);
for(_0x4354d4 in _0x65f3fc)this['initStart'](_0x4354d4,_0x65f3fc,_0x578f01,_0x3d3381),this['initDelta'](_0x4354d4,_0x54404a,_0x578f01,_0x65f3fc);
if(this['onStart'])this['onStart']();

},this['initDelta']=function(_0x44c789,_0x29f327,_0x26f64c,_0x28cca2){
if('object'!==typeof _0x28cca2[_0x44c789])_0x29f327[_0x44c789]=_0x28cca2[_0x44c789]-_0x26f64c[_0x44c789];
else{
for(subprop in _0x28cca2[_0x44c789])_0x29f327[_0x44c789]||(_0x29f327[_0x44c789]={

}),this['initDelta'](subprop,_0x29f327[_0x44c789],_0x26f64c[_0x44c789],_0x28cca2[_0x44c789]);

}
},this['propUpdate']=function(_0x4c9513,_0x1e0d3e,_0x24873b,_0x897b47,_0x2ef93c){
if('object'!==typeof _0x24873b[_0x4c9513])_0x1e0d3e[_0x4c9513]='undefined'!=typeof _0x24873b[_0x4c9513]?_0x24873b[_0x4c9513]+_0x897b47[_0x4c9513]*_0x2ef93c:_0x1e0d3e[_0x4c9513];
else{
for(subprop in _0x24873b[_0x4c9513])this['propUpdate'](subprop,_0x1e0d3e[_0x4c9513],_0x24873b[_0x4c9513],_0x897b47[_0x4c9513],_0x2ef93c);

}
},this['propSet']=function(_0x3ee67b,_0x49dc3b,_0x4a978f){
if('object'!==typeof _0x49dc3b[_0x3ee67b])_0x4a978f[_0x3ee67b]=_0x49dc3b[_0x3ee67b];
else{
for(subprop in _0x49dc3b[_0x3ee67b])_0x4a978f[_0x3ee67b]||(_0x4a978f[_0x3ee67b]={

}),this['propSet'](subprop,_0x49dc3b[_0x3ee67b],_0x4a978f[_0x3ee67b]);

}
},this['update']=function(){
if(!_0x204b56)return!0x1;
if(this['delay']){
if(_0x372716['delta']()<this['delay'])return;
this['delay']=0x0,_0x372716['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x26ed3e=(_0x372716['delta']()+_0x3d78a8)/this['duration'],_0x26ed3e=0x1<_0x26ed3e?0x1:_0x26ed3e,_0x4abc7a=this['easing'](_0x26ed3e);
for(property in _0x54404a)this['propUpdate'](property,_0x578f01,_0x3d3381,_0x54404a,_0x4abc7a);
if(this['onUpdate'])this['onUpdate']();
if(0x1<=_0x26ed3e){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x53eb85&&_0x53eb85['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x3d3381)this['propSet'](property,_0x3d3381,_0x578f01);
_0x3d78a8=0x0,_0x372716['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x26ed3e={

},_0x4abc7a={

},ig['merge'](_0x26ed3e,_0x65f3fc),ig['merge'](_0x4abc7a,_0x3d3381),ig['merge'](_0x3d3381,_0x26ed3e),ig['merge'](_0x65f3fc,_0x4abc7a);
for(property in _0x65f3fc)this['initDelta'](property,_0x54404a,_0x578f01,_0x65f3fc);
_0x3d78a8=0x0,_0x372716['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x372716&&_0x372716['delta']&&(_0x3d78a8+=_0x372716['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x372716&&_0x372716['reset']&&_0x372716['reset']();

},this['stop']=function(_0x2f6bc8){
_0x2f6bc8&&(this['loop']=this['complete']=this['paused']=!0x1,_0x3d78a8+=_0x420c28,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x301fa9){
return _0x301fa9;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x23968a){
return _0x23968a*_0x23968a;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x3aa613){
return-_0x3aa613*(_0x3aa613-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x2c9ad2){
return 0x1>(_0x2c9ad2*=0x2)?0.5*_0x2c9ad2*_0x2c9ad2:-0.5*(--_0x2c9ad2*(_0x2c9ad2-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x57ff60){
return _0x57ff60*_0x57ff60*_0x57ff60;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x116647){
return--_0x116647*_0x116647*_0x116647+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x152727){
return 0x1>(_0x152727*=0x2)?0.5*_0x152727*_0x152727*_0x152727:0.5*((_0x152727-=0x2)*_0x152727*_0x152727+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0xa65c0f){
return _0xa65c0f*_0xa65c0f*_0xa65c0f*_0xa65c0f;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x103572){
return-(--_0x103572*_0x103572*_0x103572*_0x103572-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x2fb84b){
return 0x1>(_0x2fb84b*=0x2)?0.5*_0x2fb84b*_0x2fb84b*_0x2fb84b*_0x2fb84b:-0.5*((_0x2fb84b-=0x2)*_0x2fb84b*_0x2fb84b*_0x2fb84b-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x1990f5){
return _0x1990f5*_0x1990f5*_0x1990f5*_0x1990f5*_0x1990f5;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x5b0028){
return(_0x5b0028-=0x1)*_0x5b0028*_0x5b0028*_0x5b0028*_0x5b0028+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x84d23a){
return 0x1>(_0x84d23a*=0x2)?0.5*_0x84d23a*_0x84d23a*_0x84d23a*_0x84d23a*_0x84d23a:0.5*((_0x84d23a-=0x2)*_0x84d23a*_0x84d23a*_0x84d23a*_0x84d23a+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x1a7ce7){
return-Math['cos'](_0x1a7ce7*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x5dc4ca){
return Math['sin'](_0x5dc4ca*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x32cc86){
return-0.5*(Math['cos'](Math['PI']*_0x32cc86)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x9ce9e6){
return 0x0==_0x9ce9e6?0x0:Math['pow'](0x2,0xa*(_0x9ce9e6-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x52e13d){
return 0x1==_0x52e13d?0x1:-Math['pow'](0x2,-0xa*_0x52e13d)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x4eed20){
return 0x0==_0x4eed20?0x0:0x1==_0x4eed20?0x1:0x1>(_0x4eed20*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x4eed20-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x4eed20-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x471e8b){
return-(Math['sqrt'](0x1-_0x471e8b*_0x471e8b)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x237133){
return Math['sqrt'](0x1- --_0x237133*_0x237133);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x5a9b54){
return 0x1>(_0x5a9b54/=0.5)?-0.5*(Math['sqrt'](0x1-_0x5a9b54*_0x5a9b54)-0x1):0.5*(Math['sqrt'](0x1-(_0x5a9b54-=0x2)*_0x5a9b54)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0xfdcb5a){
var _0x53acee,_0x385740=0.1,_0x1fa7d8=0.4;
if(0x0==_0xfdcb5a)return 0x0;
if(0x1==_0xfdcb5a)return 0x1;
return _0x1fa7d8||(_0x1fa7d8=0.3),!_0x385740||0x1>_0x385740?(_0x385740=0x1,_0x53acee=_0x1fa7d8/0x4):_0x53acee=_0x1fa7d8/(0x2*Math['PI'])*Math['asin'](0x1/_0x385740),-(_0x385740*Math['pow'](0x2,0xa*(_0xfdcb5a-=0x1))*Math['sin'](0x2*(_0xfdcb5a-_0x53acee)*Math['PI']/_0x1fa7d8));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x4bde3c){
var _0x2069b1,_0x32007e=0.1,_0x29838d=0.4;
if(0x0==_0x4bde3c)return 0x0;
if(0x1==_0x4bde3c)return 0x1;
return _0x29838d||(_0x29838d=0.3),!_0x32007e||0x1>_0x32007e?(_0x32007e=0x1,_0x2069b1=_0x29838d/0x4):_0x2069b1=_0x29838d/(0x2*Math['PI'])*Math['asin'](0x1/_0x32007e),_0x32007e*Math['pow'](0x2,-0xa*_0x4bde3c)*Math['sin'](0x2*(_0x4bde3c-_0x2069b1)*Math['PI']/_0x29838d)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x3a1ac7){
var _0x2e874c,_0x43991c=0.1,_0x18d756=0.4;
if(0x0==_0x3a1ac7)return 0x0;
if(0x1==_0x3a1ac7)return 0x1;
return _0x18d756||(_0x18d756=0.3),!_0x43991c||0x1>_0x43991c?(_0x43991c=0x1,_0x2e874c=_0x18d756/0x4):_0x2e874c=_0x18d756/(0x2*Math['PI'])*Math['asin'](0x1/_0x43991c),0x1>(_0x3a1ac7*=0x2)?-0.5*_0x43991c*Math['pow'](0x2,0xa*(_0x3a1ac7-=0x1))*Math['sin'](0x2*(_0x3a1ac7-_0x2e874c)*Math['PI']/_0x18d756):0.5*_0x43991c*Math['pow'](0x2,-0xa*(_0x3a1ac7-=0x1))*Math['sin'](0x2*(_0x3a1ac7-_0x2e874c)*Math['PI']/_0x18d756)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x389e3a){
return _0x389e3a*_0x389e3a*(2.70158*_0x389e3a-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0xd3994b){
return(_0xd3994b-=0x1)*_0xd3994b*(2.70158*_0xd3994b+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x503bb8){
return 0x1>(_0x503bb8*=0x2)?0.5*_0x503bb8*_0x503bb8*(3.5949095*_0x503bb8-2.5949095):0.5*((_0x503bb8-=0x2)*_0x503bb8*(3.5949095*_0x503bb8+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x3ca116){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x3ca116);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x405aa0){
return(_0x405aa0/=0x1)<0x1/2.75?7.5625*_0x405aa0*_0x405aa0:_0x405aa0<0x2/2.75?7.5625*(_0x405aa0-=1.5/2.75)*_0x405aa0+0.75:_0x405aa0<2.5/2.75?7.5625*(_0x405aa0-=2.25/2.75)*_0x405aa0+0.9375:7.5625*(_0x405aa0-=2.625/2.75)*_0x405aa0+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x32403a){
return 0.5>_0x32403a?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x32403a):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x32403a-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x17092d,_0x454919){
var _0x573597=_0x17092d['length']-0x1,_0x1ac9b6=_0x573597*_0x454919,_0x2538ab=Math['floor'](_0x1ac9b6),_0x27db84=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x454919?_0x27db84(_0x17092d[0x0],_0x17092d[0x1],_0x1ac9b6):0x1<_0x454919?_0x27db84(_0x17092d[_0x573597],_0x17092d[_0x573597-0x1],_0x573597-_0x1ac9b6):_0x27db84(_0x17092d[_0x2538ab],_0x17092d[_0x2538ab+0x1>_0x573597?_0x573597:_0x2538ab+0x1],_0x1ac9b6-_0x2538ab);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x2cbf80){
this['standing']=!0x1,_0x2cbf80['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x2cbf80['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x2cbf80['collision']['slope']){
var _0x50f8fa=_0x2cbf80['collision']['slope'];
if(0x0<this['bounciness']){
var _0x1c6599=this['vel']['x']*_0x50f8fa['nx']+this['vel']['y']*_0x50f8fa['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x50f8fa['nx']*_0x1c6599)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x50f8fa['ny']*_0x1c6599)*this['bounciness'];

}else _0x1c6599=(this['vel']['x']*_0x50f8fa['x']+this['vel']['y']*_0x50f8fa['y'])/(_0x50f8fa['x']*_0x50f8fa['x']+_0x50f8fa['y']*_0x50f8fa['y']),this['vel']['x']=_0x50f8fa['x']*_0x1c6599,this['vel']['y']=_0x50f8fa['y']*_0x1c6599,_0x50f8fa=Math['atan2'](_0x50f8fa['x'],_0x50f8fa['y']),_0x50f8fa>this['slopeStanding']['min']&&_0x50f8fa<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x2cbf80['pos']['x'],this['pos']['y']=_0x2cbf80['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x5a30c6){
for(var _0x54f622=0x0;
_0x54f622<this['length'];
++_0x54f622)if(this[_0x54f622]===_0x5a30c6)return _0x54f622;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x1c6115){
this['_tweens']['push'](_0x1c6115);

},'remove':function(_0x1af009){
_0x1af009=this['_tweens']['indexOf'](_0x1af009),-0x1!==_0x1af009&&this['_tweens']['splice'](_0x1af009,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x354b2a=0x0,_0x363852=null;
_0x354b2a<this['_tweens']['length'];
)_0x363852=this['_tweens'][_0x354b2a],_0x363852['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x363852),_0x363852['pause']()),_0x354b2a++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x365f0d=0x0;
_0x365f0d<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x365f0d]['resume'](),_0x365f0d++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x3385b4,_0x11ff88){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x48cd86=0x0;
for(_0x3385b4=void 0x0!==_0x3385b4?_0x3385b4:ig['game']['tweens']['now']();
_0x48cd86<this['_tweens']['length'];
)this['_tweens'][_0x48cd86]['update'](_0x3385b4)||_0x11ff88?_0x48cd86++:this['_tweens']['splice'](_0x48cd86,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x114023){
this['_object']=_0x114023;

},'to':function(_0x3dffe7,_0x28bc0b){
return this['_valuesEnd']=_0x3dffe7,void 0x0!==_0x28bc0b&&(this['_duration']=_0x28bc0b),this;

},'start':function(_0x137d97){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x137d97?_0x137d97:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x27f25c in this['_valuesEnd']){
if(this['_valuesEnd'][_0x27f25c]instanceof Array){
if(0x0===this['_valuesEnd'][_0x27f25c]['length'])continue;
this['_valuesEnd'][_0x27f25c]=[this['_object'][_0x27f25c]]['concat'](this['_valuesEnd'][_0x27f25c]);

}void 0x0!==this['_object'][_0x27f25c]&&(this['_valuesStart'][_0x27f25c]=this['_object'][_0x27f25c],!0x1===this['_valuesStart'][_0x27f25c]instanceof Array&&(this['_valuesStart'][_0x27f25c]*=0x1),this['_valuesStartRepeat'][_0x27f25c]=this['_valuesStart'][_0x27f25c]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x2dd261=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x2dd261,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x414534=0x0,_0x186394=this['_chainedTweens']['length'];
_0x414534<_0x186394;
_0x414534++)this['_chainedTweens'][_0x414534]['stop']();

},'delay':function(_0xc7a95a){
return this['_delayTime']=_0xc7a95a,this;

},'repeat':function(_0x1dafa2){
return this['_repeat']=_0x1dafa2,this;

},'repeatDelay':function(_0x19abe4){
return this['_repeatDelayTime']=_0x19abe4,this;

},'yoyo':function(_0x2e8c32){
return this['_yoyo']=_0x2e8c32,this;

},'easing':function(_0x2e82bc){
return this['_easingFunction']=_0x2e82bc,this;

},'interpolation':function(_0x428a3e){
return this['_interpolationFunction']=_0x428a3e,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x4c2cae){
return this['_onStartCallback']=_0x4c2cae,this;

},'onUpdate':function(_0x5d5da6){
return this['_onUpdateCallback']=_0x5d5da6,this;

},'onComplete':function(_0x2926f7){
return this['_onCompleteCallback']=_0x2926f7,this;

},'onStop':function(_0x5c9a15){
return this['_onStopCallback']=_0x5c9a15,this;

},'onPause':function(_0x282feb){
return this['_onPauseCallback']=_0x282feb,this;

},'onResume':function(_0x3fc53e){
return this['_onResumeCallback']=_0x3fc53e,this;

},'update':function(_0x56ebeb){
var _0x1bc055,_0x1e7716,_0x4868a6;
if(_0x56ebeb<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x1e7716=(_0x56ebeb-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x1e7716=0x1<_0x1e7716?0x1:_0x1e7716,_0x4868a6=this['_easingFunction'](_0x1e7716);
for(_0x1bc055 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x1bc055]){
var _0x160949=this['_valuesStart'][_0x1bc055]||0x0,_0x344726=this['_valuesEnd'][_0x1bc055];
_0x344726 instanceof Array?this['_object'][_0x1bc055]=this['_interpolationFunction'](_0x344726,_0x4868a6):('string'===typeof _0x344726&&(_0x344726='+'===_0x344726['charAt'](0x0)||'-'===_0x344726['charAt'](0x0)?_0x160949+parseFloat(_0x344726):parseFloat(_0x344726)),'number'===typeof _0x344726&&(this['_object'][_0x1bc055]=_0x160949+(_0x344726-_0x160949)*_0x4868a6));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x4868a6);
if(0x1===_0x1e7716){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x1bc055 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x1bc055]&&(this['_valuesStartRepeat'][_0x1bc055]=_valuesStartRepeat[_0x1bc055]+parseFloat(_valuesEnd[_0x1bc055])),this['_yoyo']&&(_0x1e7716=this['_valuesStartRepeat'][_0x1bc055],this['_valuesStartRepeat'][_0x1bc055]=this['_valuesEnd'][_0x1bc055],this['_valuesEnd'][_0x1bc055]=_0x1e7716),this['_valuesStart'][_0x1bc055]=this['_valuesStartRepeat'][_0x1bc055];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x56ebeb+this['_repeatDelayTime']:_0x56ebeb+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x56ebeb=0x0;
for(_0x1bc055=this['_chainedTweens']['length'];
_0x56ebeb<_0x1bc055;
_0x56ebeb++)this['_chainedTweens'][_0x56ebeb]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x35599b=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x147714,_0xfafd19){
var _0x2ecb92=_0x147714['length']-0x1,_0x1b0f8c=_0x2ecb92*_0xfafd19,_0x69ba2c=Math['floor'](_0x1b0f8c),_0x306148=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0xfafd19?_0x306148(_0x147714[0x0],_0x147714[0x1],_0x1b0f8c):0x1<_0xfafd19?_0x306148(_0x147714[_0x2ecb92],_0x147714[_0x2ecb92-0x1],_0x2ecb92-_0x1b0f8c):_0x306148(_0x147714[_0x69ba2c],_0x147714[_0x69ba2c+0x1>_0x2ecb92?_0x2ecb92:_0x69ba2c+0x1],_0x1b0f8c-_0x69ba2c);

},'Bezier':function(_0x14be98,_0x19652e){
for(var _0xafd9de=0x0,_0x5c832c=_0x14be98['length']-0x1,_0x525f8e=Math['pow'],_0x17b502=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x3e5e2e=0x0;
_0x3e5e2e<=_0x5c832c;
_0x3e5e2e++)_0xafd9de+=_0x525f8e(0x1-_0x19652e,_0x5c832c-_0x3e5e2e)*_0x525f8e(_0x19652e,_0x3e5e2e)*_0x14be98[_0x3e5e2e]*_0x17b502(_0x5c832c,_0x3e5e2e);
return _0xafd9de;

},'CatmullRom':function(_0x5a3166,_0x18ae8e){
var _0x13bcce=_0x5a3166['length']-0x1,_0x9c36a8=_0x13bcce*_0x18ae8e,_0x10818f=Math['floor'](_0x9c36a8),_0x5498a2=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x5a3166[0x0]===_0x5a3166[_0x13bcce]?(0x0>_0x18ae8e&&(_0x10818f=Math['floor'](_0x9c36a8=_0x13bcce*(0x1+_0x18ae8e))),_0x5498a2(_0x5a3166[(_0x10818f-0x1+_0x13bcce)%_0x13bcce],_0x5a3166[_0x10818f],_0x5a3166[(_0x10818f+0x1)%_0x13bcce],_0x5a3166[(_0x10818f+0x2)%_0x13bcce],_0x9c36a8-_0x10818f)):0x0>_0x18ae8e?_0x5a3166[0x0]-(_0x5498a2(_0x5a3166[0x0],_0x5a3166[0x0],_0x5a3166[0x1],_0x5a3166[0x1],-_0x9c36a8)-_0x5a3166[0x0]):0x1<_0x18ae8e?_0x5a3166[_0x13bcce]-(_0x5498a2(_0x5a3166[_0x13bcce],_0x5a3166[_0x13bcce],_0x5a3166[_0x13bcce-0x1],_0x5a3166[_0x13bcce-0x1],_0x9c36a8-_0x13bcce)-_0x5a3166[_0x13bcce]):_0x5498a2(_0x5a3166[_0x10818f?_0x10818f-0x1:0x0],_0x5a3166[_0x10818f],_0x5a3166[_0x13bcce<_0x10818f+0x1?_0x13bcce:_0x10818f+0x1],_0x5a3166[_0x13bcce<_0x10818f+0x2?_0x13bcce:_0x10818f+0x2],_0x9c36a8-_0x10818f);

},'Utils':{
'Linear':function(_0x3fbbde,_0xa8a3a6,_0x35be52){
return(_0xa8a3a6-_0x3fbbde)*_0x35be52+_0x3fbbde;

},'Bernstein':function(_0x53f4a3,_0x363844){
var _0x21b25d=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x21b25d(_0x53f4a3)/_0x21b25d(_0x363844)/_0x21b25d(_0x53f4a3-_0x363844);

},'Factorial':function(_0x3a7ad8){
var _0x53c8ae=0x1;
if(_0x35599b[_0x3a7ad8])return _0x35599b[_0x3a7ad8];
for(var _0x35fa9e=_0x3a7ad8;
0x1<_0x35fa9e;
_0x35fa9e--)_0x53c8ae*=_0x35fa9e;
return _0x35599b[_0x3a7ad8]=_0x53c8ae;

},'CatmullRom':function(_0xaeb67d,_0x346f72,_0x1a4c2d,_0x524426,_0x1552e1){
_0xaeb67d=0.5*(_0x1a4c2d-_0xaeb67d),_0x524426=0.5*(_0x524426-_0x346f72);
var _0x2e74fc=_0x1552e1*_0x1552e1;
return(0x2*_0x346f72-0x2*_0x1a4c2d+_0xaeb67d+_0x524426)*_0x1552e1*_0x2e74fc+(-0x3*_0x346f72+0x3*_0x1a4c2d-0x2*_0xaeb67d-_0x524426)*_0x2e74fc+_0xaeb67d*_0x1552e1+_0x346f72;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x35f01=getQueryVariable('webview');
if(_0x35f01)switch(_0x35f01){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x35f01=getQueryVariable('debug'))switch(_0x35f01){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x5c0d6b,_0x27a099){
this['game']=_0x5c0d6b,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x27a099);

},'loadLevel':function(_0x31c8c3){
for(var _0x31f6c7 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x5b9560=ig['domHandler']['getElementById']('#'+_0x31f6c7);
ig['domHandler']['hide'](_0x5b9560);

}return this['currentLevel']=_0x31c8c3,this['game']['loadLevel'](this['levels'][_0x31c8c3]),!0x0;

},'loadLevelWithoutEntities':function(_0x562f52){
return this['currentLevel']=_0x562f52,this['game']['loadLevelWithoutEntities'](this['levels'][_0x562f52]),!0x0;

},'append':function(_0x323c0b){
return newLevels=[],'object'===typeof _0x323c0b?(_0x323c0b['constructor']===[]['constructor']?newLevels=_0x323c0b:newLevels[0x0]=_0x323c0b,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x10cfc7){
var _0x5cb005=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x10cfc7&&(_0x5cb005=i);
return 0x0<=_0x5cb005?this['loadLevel'](_0x5cb005):!0x1;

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

},'isSet':function(_0x265c80){
return null!==this['get'](_0x265c80);

},'initUnset':function(_0x136b55,_0x5e0be9){
null===this['get'](_0x136b55)&&this['set'](_0x136b55,_0x5e0be9);

},'get':function(_0x224856){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x224856));

}catch(_0x1ef146){
return window['localStorage']['getItem'](_0x224856);

}
},'getInt':function(_0x2300cb){
return~~this['get'](_0x2300cb);

},'getFloat':function(_0x18e447){
return parseFloat(this['get'](_0x18e447));

},'getBool':function(_0x4d3e1a){
return!!this['get'](_0x4d3e1a);

},'key':function(_0x3cd6f5){
return this['isCapable']()?window['localStorage']['key'](_0x3cd6f5):null;

},'set':function(_0x1043d1,_0xb35382){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x1043d1,JSON['stringify'](_0xb35382));

}catch(_0x2f657b){
console['log'](_0x2f657b);

}
},'setHighest':function(_0x2ad41a,_0x5a6473){
_0x5a6473>this['getFloat'](_0x2ad41a)&&this['set'](_0x2ad41a,_0x5a6473);

},'remove':function(_0x184124){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x184124);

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
ig['soundHandler']['unlockWebAudio']();

},'requestFullscreen':function(){
var _0x219eff=document['documentElement'];
_0x219eff['requestFullscreen']?_0x219eff['requestFullscreen']():_0x219eff['webkitRequestFullscreen']?_0x219eff['webkitRequestFullscreen']():_0x219eff['mozRequestFullScreen']?_0x219eff['mozRequestFullScreen']():_0x219eff['msRequestFullscreen']?_0x219eff['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x34a595){
var _0x4d2134=ig['Fullscreen']['divs'],_0x4a14c4;
for(_0x4a14c4 in _0x4d2134)_0x4d2134=ig['domHandler']['getElementById']('#'+_0x4a14c4),ig['domHandler']['hide'](_0x4d2134);
return this['parent'](_0x34a595);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x16954e=ig['Fullscreen']['divs'],_0x386d4c;
for(_0x386d4c in _0x16954e){
var _0x2926f2=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x59c611=ig['domHandler']['getElementById']('#'+_0x386d4c),_0x20de2f=_0x16954e[_0x386d4c]['entity_pos_x'],_0x446220=_0x16954e[_0x386d4c]['entity_pos_y'],_0x2d77b1=_0x16954e[_0x386d4c]['width'],_0x3c4691=_0x16954e[_0x386d4c]['height'],_0x4902b2=ig['domHandler']['getElementById']('#canvas'),_0x4902b2=ig['domHandler']['getOffsets'](_0x4902b2);
ig['domHandler']['css'](_0x59c611,{
'float':'left','position':'absolute','left':Math['floor'](_0x4902b2['left']+_0x20de2f*_0x2926f2)+'px','top':Math['floor'](_0x4902b2['top']+_0x446220*_0x2926f2)+'px','width':Math['floor'](_0x2d77b1*_0x2926f2)+'px','height':Math['floor'](_0x3c4691*_0x2926f2)+'px','z-index':0x3
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x2c1370,_0x585d3b,_0x251c7a){
this['parent'](_0x2c1370,_0x585d3b,_0x251c7a),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'show':function(){
var _0xcf485e=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0xcf485e&&ig['domHandler']['show'](_0xcf485e);

},'hide':function(){
var _0x5bab49=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x5bab49&&ig['domHandler']['hide'](_0x5bab49);

},'kill':function(){
this['parent']();

},'destroy':function(){
this['parent'](),console['log']('destroy');

},'initSize':function(){
this['size']['x']=this['enterImage']['width'],this['size']['y']=this['enterImage']['height'],this['createClickableLayer'](),this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x5afcf8=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x5afcf8?(ig['domHandler']['show'](_0x5afcf8),ig['domHandler']['attr'](_0x5afcf8,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x400486,_0x58485f){
_0x400486=this['pos']['x'],_0x58485f=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']===_0x400486&&this['prevPos']['y']===_0x58485f)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x400486,this['prevPos']['y']=_0x58485f);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x236a6c=this['identifier'],_0xb4a47d=this['invisImagePath'],_0x1843c0=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x1843c0,'id',_0x236a6c),ig['domHandler']['attr'](_0x1843c0,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x5b0d61=ig['domHandler']['create']('a'),_0x598df7=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x598df7,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x598df7,'src',_0xb4a47d),_0xb4a47d=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x4bb5d5=ig['domHandler']['getElementById']('#canvas'),_0x3cb7a0=ig['domHandler']['getOffsets'](_0x4bb5d5),_0x4bb5d5=_0x3cb7a0['left'],_0x3cb7a0=_0x3cb7a0['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x4bb5d5=Math['floor'](_0x4bb5d5+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3cb7a0=Math['floor'](_0x3cb7a0+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x13876c=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xb4a47d=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x4bb5d5=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3cb7a0=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x13876c=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xb4a47d=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x4bb5d5=ig['domHandler']['getElementById']('#canvas'),_0x3cb7a0=ig['domHandler']['getOffsets'](_0x4bb5d5),_0x4bb5d5=_0x3cb7a0['left'],_0x3cb7a0=_0x3cb7a0['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x4bb5d5=Math['floor'](_0x4bb5d5+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3cb7a0=Math['floor'](_0x3cb7a0+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x13876c=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xb4a47d=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x4bb5d5=Math['floor'](_0x4bb5d5+this['pos']['x']*_0xb4a47d)+'px',_0x3cb7a0=Math['floor'](_0x3cb7a0+this['pos']['y']*_0xb4a47d)+'px',_0x13876c=Math['floor'](this['size']['x']*_0xb4a47d)+'px',_0xb4a47d=Math['floor'](this['size']['y']*_0xb4a47d)+'px');
ig['domHandler']['css'](_0x1843c0,{
'float':'left','position':'absolute','left':_0x4bb5d5,'top':_0x3cb7a0,'width':_0x13876c,'height':_0xb4a47d,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x1843c0,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x5b0d61,_0x598df7),ig['domHandler']['appendChild'](_0x1843c0,_0x5b0d61),ig['domHandler']['appendToBody'](_0x1843c0),ig['Fullscreen']['divs'][_0x236a6c]={

},ig['Fullscreen']['divs'][_0x236a6c]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x236a6c]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x236a6c]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x236a6c]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x4cadea,_0x5c2929,_0x53d66c){
switch(_0x53d66c){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x4cadea,_0x5c2929);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x4cadea,_0x5c2929);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x4cadea,_0x5c2929);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x4cadea,_0x5c2929);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x4cadea,_0x5c2929);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x4cadea,_0x5c2929);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x4cadea,_0x5c2929);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x4cadea,_0x5c2929);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x4cadea,_0x5c2929);
default:return this['toAnchorDefault'](_0x4cadea,_0x5c2929);

}
},'toAnchorDefault':function(_0x375ee6,_0x56f4a6){
return{
'x':_0x375ee6+(this['width']-this['originalWidth'])/0x2,'y':_0x56f4a6+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x3dc959,_0x97436d){
return{
'x':_0x3dc959+this['halfWidth'],'y':_0x97436d+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0xf9ef54,_0x57f242){
return{
'x':_0xf9ef54,'y':_0x57f242+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x576a31,_0x5e2b45){
return{
'x':_0x576a31+this['halfWidth'],'y':_0x5e2b45
};

},'toAnchorRightMiddle':function(_0x2b52ed,_0x1f29e0){
return{
'x':_0x2b52ed+this['width'],'y':_0x1f29e0+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x5cda99,_0x27f92b){
return{
'x':_0x5cda99+this['halfWidth'],'y':_0x27f92b+this['height']
};

},'toAnchorTopLeft':function(_0x52b13b,_0x3f7fbc){
return{
'x':_0x52b13b,'y':_0x3f7fbc
};

},'toAnchorBottomLeft':function(_0x3fe557,_0x19f115){
return{
'x':_0x3fe557,'y':_0x19f115+this['height']
};

},'toAnchorTopRight':function(_0x58a34a,_0x593575){
return{
'x':_0x58a34a+this['width'],'y':_0x593575
};

},'toAnchorBottomRight':function(_0x52042b,_0x5be55b){
return{
'x':_0x52042b+this['width'],'y':_0x5be55b+this['height']
};

},'drawScaledImage':function(_0x2d4253,_0x40d76b,_0x36ee57,_0x2a5aeb,_0x363ce4,_0x17b12f,_0x2d7aa7){
_0x17b12f||(_0x17b12f=0x0),_0x2d7aa7||(_0x2d7aa7=0x0);
var _0x390367=ig['system']['context'];
_0x390367['save'](),_0x390367['translate'](_0x40d76b,_0x36ee57),(0x1!=_0x2a5aeb||0x1!=_0x363ce4)&&_0x390367['scale'](_0x2a5aeb,_0x363ce4),_0x2d4253['draw'](-_0x2d4253['width']*_0x17b12f,-_0x2d4253['height']*_0x2d7aa7),_0x390367['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x3c0a7b=window['innerWidth'],_0x502cad=window['innerHeight'],_0x112584=_0x3c0a7b/_0x502cad,_0x302f91=this['originalResolution']['x']/this['originalResolution']['y'],_0x125cca=0x0,_0x35515a=0x0;
this['windowSize']=new Vector2(_0x3c0a7b,_0x502cad),_0x112584<_0x302f91?(_0x125cca=this['originalResolution']['x'],_0x35515a=_0x125cca/_0x112584,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x35515a/this['originalResolution']['y']):(_0x35515a=this['originalResolution']['y'],_0x125cca=_0x35515a*_0x112584,ig['responsive']['scaleX']=_0x125cca/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x3c0a7b/_0x125cca,_0x502cad/_0x35515a),this['desktop']['actualResolution']=new Vector2(_0x125cca,_0x35515a),this['mobile']['actualResolution']=new Vector2(_0x125cca,_0x35515a),this['desktop']['actualSize']=new Vector2(_0x3c0a7b,_0x502cad),this['mobile']['actualSize']=new Vector2(_0x3c0a7b,_0x502cad),ig['responsive']['width']=_0x125cca,ig['responsive']['height']=_0x35515a,ig['responsive']['halfWidth']=_0x125cca/0x2,ig['responsive']['halfHeight']=_0x35515a/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x52f349=0x0;
_0x52f349<this['coreDivsToResize']['length'];
_0x52f349++){
var _0x408226=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x52f349]),_0x2e48d2=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x2b389a=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x2e48d2&&(_0x2e48d2=0x0),0x0>_0x2b389a&&(_0x2b389a=0x0),ig['domHandler']['resizeOffset'](_0x408226,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x2e48d2,_0x2b389a);

}for(var _0x2f9e18 in this['adsToResize'])_0x52f349=ig['domHandler']['getElementById']('#'+_0x2f9e18),_0x408226=ig['domHandler']['getElementById']('#'+_0x2f9e18+'-Box'),_0x2e48d2=(window['innerWidth']-this['adsToResize'][_0x2f9e18]['box-width'])/0x2+'px',_0x2b389a=(window['innerHeight']-this['adsToResize'][_0x2f9e18]['box-height'])/0x2+'px',_0x52f349&&ig['domHandler']['css'](_0x52f349,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x408226&&ig['domHandler']['css'](_0x408226,{
'left':_0x2e48d2,'top':_0x2b389a
});
_0x52f349=ig['domHandler']['getElementById']('#canvas'),_0x408226=ig['domHandler']['getOffsets'](_0x52f349),_0x52f349=_0x408226['left'],_0x408226=_0x408226['top'],_0x2e48d2=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x2f9e18 in this['dynamicClickableEntityDivs'])_0x2b389a=ig['domHandler']['getElementById']('#'+_0x2f9e18),ig['domHandler']['css'](_0x2b389a,{
'float':'left','position':'absolute','left':Math['floor'](_0x52f349+this['dynamicClickableEntityDivs'][_0x2f9e18]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x408226+this['dynamicClickableEntityDivs'][_0x2f9e18]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x2f9e18]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x2f9e18]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x2f9e18]['font-size']&&ig['domHandler']['css'](_0x2b389a,{
'font-size':this['dynamicClickableEntityDivs'][_0x2f9e18]['font-size']*_0x2e48d2+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),0x1==ig['loader']['status']&&(console['log']('redraw\x20loader'),ig['loader']['draw']()),ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x19b59d=window['innerWidth'],_0x38ff51=window['innerHeight'],_0x12a2a6=_0x19b59d/_0x38ff51,_0x2baf0c=ig['responsive']['originalWidth'],_0x377542=ig['responsive']['originalHeight'],_0x5b2295=_0x2baf0c/_0x377542,_0x42f7b4=Math['max'](_0x2baf0c,_0x377542);
ig['ua']['mobile']&&(_0x42f7b4=0x280),minSize=Math['min'](_0x2baf0c,_0x377542),_0x12a2a6>_0x5b2295?(_0x38ff51>_0x377542&&(_0x38ff51=_0x377542),_0x19b59d=Math['floor'](window['innerWidth']/window['innerHeight']*_0x38ff51),_0x19b59d>_0x42f7b4&&(_0x19b59d=_0x42f7b4),_0x38ff51=Math['floor'](window['innerHeight']/window['innerWidth']*_0x19b59d)):(_0x19b59d>_0x2baf0c&&(_0x19b59d=_0x2baf0c),_0x38ff51=Math['floor'](window['innerHeight']/window['innerWidth']*_0x19b59d),_0x38ff51>_0x42f7b4&&(_0x38ff51=_0x42f7b4),_0x19b59d=Math['floor'](window['innerWidth']/window['innerHeight']*_0x38ff51)),_0x2baf0c=_0x12a2a6=0x1,window['innerWidth']>_0x42f7b4&&(_0x12a2a6=window['innerWidth']/_0x42f7b4),window['innerHeight']>_0x42f7b4&&(_0x2baf0c=window['innerHeight']/_0x42f7b4),wgl['system']['engine']['setSize'](_0x19b59d,_0x38ff51),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x12a2a6,_0x2baf0c)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x42f7b4&&(ig['gameScene']['zoomFactor']=_0x42f7b4/minSize),ig['wglW']=_0x19b59d,ig['wglH']=_0x38ff51,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x121c4d,_0x15f8c8,_0x37b3a5){
this['parent'](_0x121c4d,_0x15f8c8,_0x37b3a5),this['anchorType']='none',this['anchoredPositionX']=_0x121c4d,this['anchoredPositionY']=_0x15f8c8;

},'setAnchoredPosition':function(_0x533111,_0xde01ad,_0x364b24){
_0x364b24||(_0x364b24='default'),this['anchorType']=_0x364b24,this['anchoredPositionX']=_0x533111,this['anchoredPositionY']=_0xde01ad;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x59ebd3=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x59ebd3['x'],this['pos']['y']=_0x59ebd3['y'];

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.textwrapper')['defines'](function(){
ig['Textwrapper']=ig['Class']['extend']({
'textFontSize':0xe,'textFont':'Impact,\x20Charcoal,\x20sans-serif','textLineHeight':0x14,'init':function(_0x44b2ab,_0x5586d2){
_0x44b2ab&&(this['textSize']=_0x44b2ab,this['textLineHeight']=1.5*_0x44b2ab),_0x5586d2&&(this['textFont']=_0x5586d2);

},'wrapText':function(_0x2a2e00,_0x6134ce){
if(!_0x2a2e00||''==_0x2a2e00||0x0>=_0x6134ce)return[];
var _0x36a845=ig['system']['context'];
_0x36a845['font']=this['textSize']+'px\x20'+this['textFont'];
var _0x53c86d=_0x2a2e00['split']('\x20'),_0x5d1006='',_0x176642=[];
if(0x1==_0x53c86d['length'])for(var _0x43baeb=0x0;
_0x43baeb<_0x2a2e00['length'];
_0x43baeb++){
var _0x28c12e=_0x5d1006+_0x2a2e00[_0x43baeb],_0xf938fc=_0x36a845['measureText'](_0x28c12e),_0xf938fc=_0xf938fc['width'];
_0xf938fc>_0x6134ce&&0x0<_0x43baeb?(_0x176642['push'](_0x5d1006),_0x5d1006=_0x2a2e00[_0x43baeb]):_0x5d1006=_0x28c12e;

}else{
for(_0x43baeb=0x0;
_0x43baeb<_0x53c86d['length'];
_0x43baeb++)_0x28c12e=_0x5d1006+_0x53c86d[_0x43baeb]+'\x20',_0xf938fc=_0x36a845['measureText'](_0x28c12e),_0xf938fc=_0xf938fc['width'],_0xf938fc>_0x6134ce&&0x0<_0x43baeb?(_0x176642['push'](_0x5d1006),_0x5d1006=_0x53c86d[_0x43baeb]+'\x20'):_0x5d1006=_0x28c12e;

}return _0x176642['push'](_0x5d1006),_0x176642;

},'drawTextList':function(_0x38b4d8,_0x4eb4e7,_0xf93b71){
if(_0x38b4d8&&_0x38b4d8['length']&&!(0x0>=_0x38b4d8['length'])){
for(var _0x3d6486=ig['system']['context'],_0x4b10be=0x0,_0x9f34c5=0x0;
_0x9f34c5<_0x38b4d8['length'];
_0x9f34c5++)_0x3d6486['fillText'](_0x38b4d8[_0x9f34c5],_0x4eb4e7,_0xf93b71+_0x4b10be),_0x4b10be+=this['textLineHeight'];

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-image-injector')['requires']('impact.image','impact.animation')['defines'](function(){
ig['Image']['inject']({
'tintCache':{

},'load':function(_0x46f26f){
ig['packer']&&ig['packer']['isImageInAtlas'](this['path'])?(this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],this['loaded']=ig['packer']['isImageLoadedForPath'](this['path']),_0x46f26f&&_0x46f26f(this['path'],!0x0)):this['parent'](_0x46f26f);

},'reload':function(){
ig['packer']['isImageInAtlas'](this['path'])||this['parent']();

},'resize':function(_0x57a17b){
ig['packer']['isImageInAtlas'](this['path'])?console['warn']('PACKER\x20PLUGIN\x20WARNING!\x20:\x20image.scale\x20is\x20not\x20supported,\x20\x0aImage\x20path:'+this['path']):this['parent'](_0x57a17b);

},'draw':function(_0xf0c41a,_0x43b392,_0x13c8a0,_0x5e52cd,_0xf93b3e,_0x5a2d4c,_0x462104,_0x42e97e){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(!this['atlasImage']&&(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage']))return;
_0xf93b3e=_0xf93b3e?_0xf93b3e:this['width'],_0x5a2d4c=_0x5a2d4c?_0x5a2d4c:this['height'],ig['system']['context']['drawImage'](this['atlasImage'],(_0x13c8a0?_0x13c8a0:0x0)+this['frameData']['frame']['x'],(_0x5e52cd?_0x5e52cd:0x0)+this['frameData']['frame']['y'],_0xf93b3e,_0x5a2d4c,ig['system']['getDrawPos'](_0xf0c41a),ig['system']['getDrawPos'](_0x43b392),_0x462104?_0x462104:_0xf93b3e,_0x42e97e?_0x42e97e:_0x5a2d4c);

}else _0xf93b3e=_0xf93b3e?_0xf93b3e:this['width'],_0x5a2d4c=_0x5a2d4c?_0x5a2d4c:this['height'],ig['system']['context']['drawImage'](this['data'],_0x13c8a0?_0x13c8a0:0x0,_0x5e52cd?_0x5e52cd:0x0,_0xf93b3e,_0x5a2d4c,ig['system']['getDrawPos'](_0xf0c41a),ig['system']['getDrawPos'](_0x43b392),_0x462104?_0x462104:_0xf93b3e,_0x42e97e?_0x42e97e:_0x5a2d4c);
ig['Image']['drawCount']++;

},'drawImage':function(_0x507414,_0x2e334b,_0x5aea63,_0x3ea870,_0x9538f4,_0x56a8dc,_0x2bcc26,_0x425cc0){
_0x507414=_0x507414?_0x507414:0x0,_0x2e334b=_0x2e334b?_0x2e334b:0x0,0x2>=arguments['length']?this['draw'](_0x507414,_0x2e334b):0x4>=arguments['length']?(_0x5aea63=_0x5aea63?_0x5aea63:this['width'],_0x3ea870=_0x3ea870?_0x3ea870:this['height'],this['draw'](_0x507414,_0x2e334b,0x0,0x0,this['width'],this['height'],_0x5aea63,_0x3ea870)):(_0x5aea63=_0x5aea63?_0x5aea63:this['width'],_0x3ea870=_0x3ea870?_0x3ea870:this['height'],_0x2bcc26=_0x2bcc26?_0x2bcc26:this['width'],_0x425cc0=_0x425cc0?_0x425cc0:this['height'],this['draw'](_0x9538f4?_0x9538f4:0x0,_0x56a8dc?_0x56a8dc:0x0,_0x507414,_0x2e334b,_0x5aea63,_0x3ea870,_0x2bcc26,_0x425cc0));

},'drawCtx':function(_0x108fa8,_0x59bba3,_0x1e96e6,_0xaa712a,_0x58de86,_0x16bb9b,_0x4bb148,_0x3b8bfa,_0x22a7f7){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(!this['atlasImage']&&(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage']))return;
_0x16bb9b=_0x16bb9b?_0x16bb9b:this['width'],_0x4bb148=_0x4bb148?_0x4bb148:this['height'],_0x108fa8['drawImage'](this['atlasImage'],(_0xaa712a?_0xaa712a:0x0)+this['frameData']['frame']['x'],(_0x58de86?_0x58de86:0x0)+this['frameData']['frame']['y'],_0x16bb9b,_0x4bb148,ig['system']['getDrawPos'](_0x59bba3),ig['system']['getDrawPos'](_0x1e96e6),_0x3b8bfa?_0x3b8bfa:_0x16bb9b,_0x22a7f7?_0x22a7f7:_0x4bb148);

}else _0x16bb9b=_0x16bb9b?_0x16bb9b:this['width'],_0x4bb148=_0x4bb148?_0x4bb148:this['height'],_0x108fa8['drawImage'](this['data'],_0xaa712a?_0xaa712a:0x0,_0x58de86?_0x58de86:0x0,_0x16bb9b,_0x4bb148,ig['system']['getDrawPos'](_0x59bba3),ig['system']['getDrawPos'](_0x1e96e6),_0x3b8bfa?_0x3b8bfa:_0x16bb9b,_0x22a7f7?_0x22a7f7:_0x4bb148);
ig['Image']['drawCount']++;

},'drawImageCtx':function(_0x3ea33d,_0xf2bb83,_0x113bf5,_0x34b7b1,_0x58c5d5,_0xed226f,_0x36b040,_0x2f9d2e,_0x5d3d1d){
_0xf2bb83=_0xf2bb83?_0xf2bb83:0x0,_0x113bf5=_0x113bf5?_0x113bf5:0x0,0x2>=arguments['length']?this['drawCtx'](_0x3ea33d,_0xf2bb83,_0x113bf5):0x5>=arguments['length']?(_0x34b7b1=_0x34b7b1?_0x34b7b1:this['width'],_0x58c5d5=_0x58c5d5?_0x58c5d5:this['height'],this['drawCtx'](_0x3ea33d,_0xf2bb83,_0x113bf5,0x0,0x0,this['width'],this['height'],_0x34b7b1,_0x58c5d5)):(_0x34b7b1=_0x34b7b1?_0x34b7b1:this['width'],_0x58c5d5=_0x58c5d5?_0x58c5d5:this['height'],_0x2f9d2e=_0x2f9d2e?_0x2f9d2e:this['width'],_0x5d3d1d=_0x5d3d1d?_0x5d3d1d:this['height'],this['drawCtx'](_0x3ea33d,_0xed226f?_0xed226f:0x0,_0x36b040?_0x36b040:0x0,_0xf2bb83,_0x113bf5,_0x34b7b1,_0x58c5d5,_0x2f9d2e,_0x5d3d1d));

},'drawTile':function(_0x3382dc,_0x9c2ef0,_0x28e353,_0x2968fc,_0x2ae940,_0x28b906,_0x4df174){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(this['atlasImage']||!(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage'])){
_0x2ae940=_0x2ae940?_0x2ae940:_0x2968fc;
var _0x50f0b7=Math['floor'](_0x2968fc),_0x51122b=Math['floor'](_0x2ae940),_0x2281d9=_0x28b906?-0x1:0x1,_0x32855f=_0x4df174?-0x1:0x1;
if(_0x28b906||_0x4df174)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x2281d9,_0x32855f);
ig['system']['context']['drawImage'](this['atlasImage'],Math['floor'](_0x28e353*_0x2968fc)%this['width']+this['frameData']['frame']['x'],Math['floor'](_0x28e353*_0x2968fc/this['width'])*_0x2ae940+this['frameData']['frame']['y'],_0x50f0b7,_0x51122b,ig['system']['getDrawPos'](_0x3382dc)*_0x2281d9-(_0x28b906?_0x50f0b7:0x0),ig['system']['getDrawPos'](_0x9c2ef0)*_0x32855f-(_0x4df174?_0x51122b:0x0),_0x50f0b7,_0x51122b),(_0x28b906||_0x4df174)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}else this['parent'](_0x3382dc,_0x9c2ef0,_0x28e353,_0x2968fc,_0x2ae940,_0x28b906,_0x4df174);

},'drawTileTint':function(_0x2c18b1,_0x55b48d,_0x204839,_0x9050f6,_0xc34b3f,_0x53efe0,_0x3f254d,_0x1d8a39){
if(_0x2c18b1=this['getTintedImageCanvas'](_0x2c18b1)){
if(_0x53efe0=_0x53efe0?_0x53efe0:_0xc34b3f,this['loaded']&&!(_0xc34b3f>this['width']||_0x53efe0>this['height'])){
var _0x1cb005=ig['system']['scale'],_0x530ebd=Math['floor'](_0xc34b3f*_0x1cb005),_0x5c4e1c=Math['floor'](_0x53efe0*_0x1cb005),_0x80dae5=_0x3f254d?-0x1:0x1,_0x3db6d5=_0x1d8a39?-0x1:0x1;
if(_0x3f254d||_0x1d8a39)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x80dae5,_0x3db6d5);
ig['system']['context']['drawImage'](_0x2c18b1,Math['floor'](_0x9050f6*_0xc34b3f)%this['width']*_0x1cb005,Math['floor'](_0x9050f6*_0xc34b3f/this['width'])*_0x53efe0*_0x1cb005,_0x530ebd,_0x5c4e1c,ig['system']['getDrawPos'](_0x55b48d)*_0x80dae5-(_0x3f254d?_0x530ebd:0x0),ig['system']['getDrawPos'](_0x204839)*_0x3db6d5-(_0x1d8a39?_0x5c4e1c:0x0),_0x530ebd,_0x5c4e1c),(_0x3f254d||_0x1d8a39)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
},'drawTint':function(_0x387c91,_0x4d3337,_0x5480e9,_0x34533e,_0x53838c,_0x3a1818,_0x43e388,_0x40c92b,_0x438aad){
if(_0x387c91=this['getTintedImageCanvas'](_0x387c91))_0x3a1818=_0x3a1818?_0x3a1818:this['width'],_0x43e388=_0x43e388?_0x43e388:this['height'],ig['system']['context']['drawImage'](_0x387c91,_0x34533e?_0x34533e:0x0,_0x53838c?_0x53838c:0x0,_0x3a1818,_0x43e388,ig['system']['getDrawPos'](_0x4d3337),ig['system']['getDrawPos'](_0x5480e9),_0x40c92b?_0x40c92b:_0x3a1818,_0x438aad?_0x438aad:_0x43e388),ig['Image']['drawCount']++;

},'getTintedImageCanvas':function(_0xf87c71){
if(!this['tintCache'][_0xf87c71]){
if(ig['packer']['isImageInAtlas'](this['path'])&&!this['atlasImage']&&(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage']))return;
var _0x381a5d=ig['$new']('canvas');
_0x381a5d['width']=this['width'],_0x381a5d['height']=this['height'],this['atlasImage']?_0x381a5d['getContext']('2d')['drawImage'](this['atlasImage'],this['frameData']['frame']['x'],this['frameData']['frame']['y'],this['width'],this['height'],0x0,0x0,this['width'],this['height']):_0x381a5d['getContext']('2d')['drawImage'](this['data'],0x0,0x0,this['width'],this['height'],0x0,0x0,this['width'],this['height']);
for(var _0x360f7d=_0x381a5d['getContext']('2d'),_0x37e995=_0x360f7d['getImageData'](0x0,0x0,this['width'],this['height']),_0x4c84cc=_0x37e995['data'],_0x5dd9df,_0x479b84=_0x4c84cc['length'],_0x377e93,_0x1061e4,_0x226f6d,_0x4c825c,_0x55d810=parseInt(_0xf87c71['substr'](0x1,0x2),0x10)/0xff,_0x2f7dab=parseInt(_0xf87c71['substr'](0x3,0x2),0x10)/0xff,_0x5df81f=parseInt(_0xf87c71['substr'](0x5,0x2),0x10)/0xff,_0xd25ebd=0x0;
_0xd25ebd<_0x479b84;
_0xd25ebd+=0x4)_0x5dd9df=_0x4c84cc[_0xd25ebd+0x3]/0xff,_0x4c825c=_0x5dd9df+0x1-0x1*_0x5dd9df,_0x377e93=_0x4c84cc[_0xd25ebd]/0xff*_0x5dd9df,_0x1061e4=_0x4c84cc[_0xd25ebd+0x1]/0xff*_0x5dd9df,_0x226f6d=_0x4c84cc[_0xd25ebd+0x2]/0xff*_0x5dd9df,_0x4c825c=0xff/_0x4c825c,_0x4c84cc[_0xd25ebd]=(_0x377e93*_0x55d810+_0x55d810*(0x1-_0x5dd9df))*_0x4c825c,_0x4c84cc[_0xd25ebd+0x1]=(_0x1061e4*_0x2f7dab+_0x2f7dab*(0x1-_0x5dd9df))*_0x4c825c,_0x4c84cc[_0xd25ebd+0x2]=(_0x226f6d*_0x5df81f+_0x5df81f*(0x1-_0x5dd9df))*_0x4c825c;
_0x360f7d['putImageData'](_0x37e995,0x0,0x0),this['tintCache'][_0xf87c71]=_0x381a5d;

}return this['tintCache'][_0xf87c71];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-animation-injector')['requires']('impact.image','impact.animation')['defines'](function(){
ig['Animation']['inject']({
'tint':null,'draw':function(_0x539e75,_0x5bc2ef){
if(this['tint']){
var _0x58903a=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x539e75>ig['system']['width']||_0x5bc2ef>ig['system']['height']||(0x0>_0x539e75+_0x58903a||0x0>_0x5bc2ef+_0x58903a)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTileTint'](this['tint'],_0x539e75,_0x5bc2ef,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x539e75+this['pivot']['x']),ig['system']['getDrawPos'](_0x5bc2ef+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTileTint'](this['tint'],-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

}else this['parent'](_0x539e75,_0x5bc2ef);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-plugin')['requires']('plugins.packer.packer-image-injector','plugins.packer.packer-animation-injector')['defines'](function(){
ig['AtlasImage']=ig['Class']['extend']({
'init':function(_0x47e6f4){
this['path']=_0x47e6f4;

},'load':function(_0x215172){
this['loadCallback']=_0x215172||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache'];

},'onload':function(){
this['loaded']=!0x0,ig['packer']['refreshImageLoadedStatus'](),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['error']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

}
}),ig['packer']={
'textureJson':[],'textureAtlas':[],'jsonLoadStatus':[],'atlasLoadStatus':[],'textureExistStatus':[],'pathMap':{

},'initCallback':null,'initPacker':function(_0x50b441){
if(window['packerplugin']&&0x0<packerplugin['textures']['length']){
console['log']('Packer\x20Plugin\x201.1.6\x20is\x20enabled,\x20loading\x20'+packerplugin['textures']['length']+'\x20texture\x20atlases...'),ig['packer']['initCallback']=_0x50b441;
for(_0x50b441=0x0;
_0x50b441<packerplugin['textures']['length'];
_0x50b441++)this['textureExistStatus']['push'](0x1);
this['loadAllJson']();

}else console['log']('Packer\x20Plugin\x201.1.6\x20is\x20disabled,\x20loading\x20individual\x20images...'),_0x50b441();

},'loadAllJson':function(){
for(var _0x32eb79=0x0;
_0x32eb79<ig['packer']['textureExistStatus']['length'];
_0x32eb79++)0x1==ig['packer']['textureExistStatus'][_0x32eb79]&&(ig['packer']['textureJson']['push'](null),ig['packer']['textureAtlas']['push'](null),ig['packer']['jsonLoadStatus']['push'](0x1),ig['packer']['atlasLoadStatus']['push'](0x0),ig['packer']['textureJson'][_0x32eb79]=JSON['parse'](window['packerplugin']['json'][packerplugin['textures'][_0x32eb79]]));
ig['packer']['onLoadJsonComplete']();

},'onLoadJsonComplete':function(){
for(var _0x2ea6fc=0x0;
_0x2ea6fc<ig['packer']['textureJson']['length'];
_0x2ea6fc++){
var _0x1b0018=ig['packer']['textureJson'][_0x2ea6fc],_0x14a1ac;
for(_0x14a1ac in _0x1b0018['frames'])ig['packer']['pathMap'][_0x14a1ac]={
'path':_0x14a1ac,'textureIndex':_0x2ea6fc
};
_0x1b0018='media/graphics/packed/'+packerplugin['textures'][_0x2ea6fc]+'.png',0x0<=packerplugin['textures'][_0x2ea6fc]['indexOf']('big-jpg')&&(_0x1b0018='media/graphics/packed/'+packerplugin['textures'][_0x2ea6fc]+'.jpg'),_0x1b0018=new ig['AtlasImage'](_0x1b0018),ig['packer']['textureAtlas'][_0x2ea6fc]=_0x1b0018,ig['addResource'](_0x1b0018);

}ig['packer']['initCallback']();

},'isImageInAtlas':function(_0x1de2d9){
return Object['hasOwnProperty']['call'](ig['packer']['pathMap'],_0x1de2d9)?!0x0:!0x1;

},'refreshImageLoadedStatus':function(){
for(var _0x47fef1 in ig['Image']['cache'])if(Object['hasOwnProperty']['call'](ig['Image']['cache'],_0x47fef1)){
var _0x4ea600=ig['Image']['cache'][_0x47fef1];
ig['packer']['isImageInAtlas'](_0x4ea600['path'])&&(_0x4ea600['loaded']=ig['packer']['isImageLoadedForPath'](_0x4ea600['path']));

}
},'isImageLoadedForPath':function(_0x1ea195){
return ig['packer']['textureAtlas'][ig['packer']['pathMap'][_0x1ea195]['textureIndex']]['loaded']?!0x0:!0x1;

},'getAtlasImage':function(_0x241496){
return _0x241496=ig['packer']['pathMap'][_0x241496]['textureIndex'],!ig['packer']['textureAtlas'][_0x241496]['loaded']?null:ig['packer']['textureAtlas'][_0x241496]['data'];

},'getFrameData':function(_0x732dc8){
return ig['packer']['textureJson'][ig['packer']['pathMap'][_0x732dc8]['textureIndex']]['frames'][_0x732dc8];

}
};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x41e362,_0x29a982,_0x566664,_0x518395){
this['r']=_0x41e362||0x0,this['g']=_0x29a982||0x0,this['b']=_0x566664||0x0,this['a']=_0x518395||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x488724=this['r']['toString'](0x10),_0x216788=this['g']['toString'](0x10),_0x44921c=this['b']['toString'](0x10);
0x2>_0x488724['length'];
)_0x488724='0'+_0x488724;
for(;
0x2>_0x216788['length'];
)_0x216788='0'+_0x216788;
for(;
0x2>_0x44921c['length'];
)_0x44921c='0'+_0x44921c;
return'#'+_0x488724+_0x216788+_0x44921c;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x175dc3,_0x4c94ca,_0xee7b3d){
this['parent'](_0x175dc3,_0x4c94ca,_0xee7b3d),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x175dc3=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x4c94ca=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x175dc3['chain'](_0x4c94ca),_0x175dc3['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x77e1a4){
for(k in dynamicClickableEntityDivs)if(k==_0x77e1a4)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x2d01b0,_0xf79f38,_0x2e8014){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x2d01b0)?(ig['game']['showOverlay']([_0x2d01b0]),$('#'+_0x2d01b0)['find']('[href]')['attr']('href',_0xf79f38)):this['createClickableOutboundLayer'](_0x2d01b0,_0xf79f38,'media/graphics/misc/invisible.png',_0x2e8014));

},'createClickableOutboundLayer':function(_0x57ab56,_0x23bab9,_0x285ef4,_0x338341){
var _0x20b051=ig['$new']('div');
_0x20b051['id']=_0x57ab56,document['body']['appendChild'](_0x20b051),_0x20b051=$('#'+_0x20b051['id']),_0x20b051['css']('float','left'),_0x20b051['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x226340=window['innerHeight']/mobileHeight,_0x21c0c2=window['innerWidth']/mobileWidth;
_0x20b051['css']('left',this['pos']['x']*_0x21c0c2),_0x20b051['css']('top',this['pos']['y']*_0x226340),_0x20b051['css']('width',this['size']['x']*_0x21c0c2),_0x20b051['css']('height',this['size']['y']*_0x226340);

}else _0x226340=w/0x2-destW/0x2,_0x21c0c2=h/0x2-destH/0x2,console['log'](_0x226340,_0x21c0c2),_0x20b051['css']('left',_0x226340+this['pos']['x']*multiplier),_0x20b051['css']('top',_0x21c0c2+this['pos']['y']*multiplier),_0x20b051['css']('width',this['size']['x']*multiplier),_0x20b051['css']('height',this['size']['y']*multiplier);
_0x338341?_0x20b051['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x23bab9+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x285ef4+'\x27></a>'):_0x20b051['html']('<a\x20href=\x27'+_0x23bab9+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x285ef4+'\x27></a>'),dynamicClickableEntityDivs[_0x57ab56]={

},dynamicClickableEntityDivs[_0x57ab56]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x57ab56]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x57ab56]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x57ab56]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'centeredScale':!0x0,'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'isEnabled':!0x0,'init':function(_0x1842af,_0x123c04,_0xf218b4){
this['parent'](_0x1842af,_0x123c04,_0xf218b4),!ig['global']['wm']&&!isNaN(_0xf218b4['zIndex'])&&(this['zIndex']=_0xf218b4['zIndex']),_0x1842af=Math['floor'](0x100*Math['random']()),_0x123c04=Math['floor'](0x100*Math['random']()),_0xf218b4=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x1842af+','+_0xf218b4+','+_0x123c04+',1)';

},'clicked':function(){
throw'no\x20implementation\x20on\x20clicked()';

},'clicking':function(){

},'released':function(){
throw'no\x20implementation\x20on\x20released()';

},'over':function(){

},'leave':function(){

},'update':function(){
this['parent']();

},'satCollisionDetection':function(){
if(ig['input']['pressed']('click'))for(var _0x438dde=0x0;
_0x438dde<ig['game']['getEntitiesByType'](EntityPointer)['length'];
_0x438dde++){
var _0x217d06=ig['game']['getEntitiesByType'](EntityPointer)[_0x438dde];
ig['game']['sat']['simpleShapeIntersect'](this['getSAT'](),_0x217d06['getSAT']())&&this['clicked']();

}
},'collisionDetection':function(){
if(ig['input']['pressed']('click'))for(var _0x4d7420=0x0;
_0x4d7420<ig['game']['getEntitiesByType'](EntityPointer)['length'];
_0x4d7420++){
var _0x34110c=ig['game']['getEntitiesByType'](EntityPointer)[_0x4d7420];
ig['game']['collision']['polyPoly'](this['getVertices'](),_0x34110c['getVertices']())&&this['clicked']();

}
},'getVertices':function(){
this['pos']['x']+=ig['game']['screen']['x'],this['pos']['y']+=ig['game']['screen']['y'];
var _0x209858=[];
return _0x209858[0x0]={
'x':this['pos']['x'],'y':this['pos']['y']
},_0x209858[0x1]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']
},_0x209858[0x2]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']+this['size']['y']
},_0x209858[0x3]={
'x':this['pos']['x'],'y':this['pos']['y']+this['size']['y']
},_0x209858;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0xb509bc){
this['pos']=new Vector2(_0xb509bc['pos']['x'],_0xb509bc['pos']['y']),this['size']=new Vector2(_0xb509bc['size']['x'],_0xb509bc['size']['y']);
var _0x2723ca='more-games',_0x359f66='www.google.com',_0x58f9a8=!0x1;
_0xb509bc['div_layer_name']&&(_0x2723ca=_0xb509bc['div_layer_name']),_0xb509bc['link']&&(_0x359f66=_0xb509bc['link']),_0xb509bc['newWindow']&&(_0x58f9a8=_0xb509bc['newWindow']),this['createClickableLayer'](_0x2723ca,_0x359f66,_0x58f9a8);

},'createClickableLayer':function(_0x4d729b,_0x503093,_0x1d1067){
this['identifier']=_0x4d729b;
var _0x4a443e=ig['domHandler']['getElementById']('#'+_0x4d729b);
_0x4a443e?(ig['domHandler']['show'](_0x4a443e),ig['domHandler']['attr'](_0x4a443e,'href',_0x503093)):this['createClickableOutboundLayer'](_0x4d729b,_0x503093,this['invisImagePath'],_0x1d1067);

},'update':function(_0x90ecab,_0x491c4f){
this['pos']['x']==_0x90ecab&&this['pos']['y']==_0x491c4f||(this['pos']['x']=_0x90ecab,this['pos']['y']=_0x491c4f,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x254ec8,_0x2ddcff,_0x2ba6e2,_0x527d21){
var _0x2375b0=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x2375b0,'id',_0x254ec8);
var _0x26833e=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x2375b0,'mousedown',function(_0x18dc34){
_0x18dc34['preventDefault']();

}),_0x527d21?(ig['domHandler']['attr'](_0x26833e,'href',_0x2ddcff),ig['domHandler']['attr'](_0x26833e,'target','_blank')):ig['domHandler']['attr'](_0x26833e,'href',_0x2ddcff),_0x2ddcff=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x2ddcff,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x2ddcff,'src',_0x2ba6e2),_0x2ba6e2=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x527d21=ig['domHandler']['getElementById']('#canvas');
var _0x133bb4=ig['domHandler']['getOffsets'](_0x527d21);
_0x527d21=_0x133bb4['left'],_0x133bb4=_0x133bb4['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag']){
_0x527d21=Math['floor'](_0x527d21+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
var _0x133bb4=Math['floor'](_0x133bb4+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x2fb686=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
_0x2ba6e2=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';

}else _0x527d21=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x133bb4=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2fb686=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2ba6e2=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x527d21=ig['domHandler']['getElementById']('#canvas'),_0x133bb4=ig['domHandler']['getOffsets'](_0x527d21),_0x527d21=_0x133bb4['left'],_0x133bb4=_0x133bb4['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x527d21=Math['floor'](_0x527d21+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x133bb4=Math['floor'](_0x133bb4+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2fb686=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2ba6e2=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x527d21=Math['floor'](_0x527d21+this['pos']['x']*_0x2ba6e2)+'px',_0x133bb4=Math['floor'](_0x133bb4+this['pos']['y']*_0x2ba6e2)+'px',_0x2fb686=Math['floor'](this['size']['x']*_0x2ba6e2)+'px',_0x2ba6e2=Math['floor'](this['size']['y']*_0x2ba6e2)+'px');
ig['domHandler']['css'](_0x2375b0,{
'float':'left','position':'absolute','left':_0x527d21,'top':_0x133bb4,'width':_0x2fb686,'height':_0x2ba6e2,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x2375b0,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x26833e,_0x2ddcff),ig['domHandler']['appendChild'](_0x2375b0,_0x26833e),ig['domHandler']['appendToBody'](_0x2375b0),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x254ec8]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x254ec8]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x254ec8]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x254ec8]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x254ec8]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x35059e,_0xb51720,_0x370438){
this['parent'](_0x35059e,_0xb51720,_0x370438);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x370438&&_0x370438['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x370438['div_layer_name']?_0x370438['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x2524e4=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x2524e4);

},'hide':function(){
var _0x5885b1=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x5885b1);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x525d3e,_0x17c9c3,_0xd12bd5){
this['parent'](_0x525d3e,_0x17c9c3,_0xd12bd5);
if(_0xd12bd5)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x525d3e=_0xd12bd5['div_layer_name'],console['log']('settings.centralize:',_0xd12bd5['centralize']),_0xd12bd5['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x525d3e='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x525d3e,'centralize':centralize
});

}catch(_0x30ce6c){
console['log'](_0x30ce6c);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/menu/moregames-button.png',0xbf,0xbf),'size':{
'x':0xbf,'y':0xbf
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x125d26,_0x56b013,_0x3b5249){
this['parent'](_0x125d26,_0x56b013,_0x3b5249),ig['global']['wm']||(this['div_layer_name']=_0x3b5249['div_layer_name']?_0x3b5249['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent'](),this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x320b27=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x320b27&&ig['domHandler']['show'](_0x320b27);

},'hide':function(){
var _0x1551db=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x1551db&&ig['domHandler']['hide'](_0x1551db);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x177729){
this['objectArray']['push'](_0x177729);

},'clickObject':function(_0x26c630){
this['isFirstPressed']&&'function'==typeof _0x26c630['clicked']&&(_0x26c630['clicked'](),this['addToClickedObjectList'](_0x26c630)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x26c630['clicking']&&_0x26c630['clicking'](),this['isReleased']&&'function'==typeof _0x26c630['released']&&(_0x26c630['released'](),this['removeFromClickedObjectList'](_0x26c630));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x3fb3fc=null,_0x37f120=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x37f120&&(_0x37f120=this['objectArray'][a]['zIndex'],_0x3fb3fc=this['objectArray'][a]);
if(null!=_0x3fb3fc)null!=this['hoveringItem']?this['hoveringItem']!=_0x3fb3fc&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x3fb3fc['over']&&_0x3fb3fc['over']()):'function'==typeof _0x3fb3fc['over']&&_0x3fb3fc['over'](),this['hoveringItem']=_0x3fb3fc,this['clickObject'](_0x3fb3fc),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x3fb3fc=0x0;
_0x3fb3fc<this['clickedObjectList']['length'];
_0x3fb3fc++)_0x37f120=this['clickedObjectList'][_0x3fb3fc],'function'==typeof _0x37f120['releasedOutside']&&_0x37f120['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x56faad){
this['clickedObjectList']['push'](_0x56faad);

},'removeFromClickedObjectList':function(_0x45c77d){
for(var _0x49e7b4=[],_0x7cf94f=0x0;
_0x7cf94f<this['clickedObjectList']['length'];
_0x7cf94f++){
var _0x29c52b=this['clickedObjectList'][_0x7cf94f];
_0x29c52b!=_0x45c77d&&_0x49e7b4['push'](_0x29c52b);

}this['clickedObjectList']=_0x49e7b4;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x10b6d4,_0x47f7eb,_0x38e13f){
this['parent'](_0x10b6d4,_0x47f7eb,_0x38e13f);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x507794,_0x410989,_0x3d1632){
this['parent'](_0x507794,_0x410989,_0x3d1632),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x14d728){
for(k in dynamicClickableEntityDivs)if(k==_0x14d728)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x52e47f,_0x3b55a9,_0x49c1a7){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x52e47f)?(ig['game']['showOverlay']([_0x52e47f]),$('#'+_0x52e47f)['find']('[href]')['attr']('href',_0x3b55a9)):this['createClickableOutboundLayer'](_0x52e47f,_0x3b55a9,'media/graphics/misc/invisible.png',_0x49c1a7));

},'createClickableOutboundLayer':function(_0x2edda1,_0x243da4,_0x35791e,_0x4024c4){
var _0xb60109=ig['$new']('div');
_0xb60109['id']=_0x2edda1,document['body']['appendChild'](_0xb60109),$('#'+_0xb60109['id'])['css']('float','left'),$('#'+_0xb60109['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0xb60109['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0xb60109['id'])['css']('position','absolute');
var _0x33cd64=w/0x2-destW/0x2,_0x2cdc48=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0xb60109['id'])['css']('left',this['pos']['x']),$('#'+_0xb60109['id'])['css']('top',this['pos']['y'])):($('#'+_0xb60109['id'])['css']('left',_0x33cd64+this['pos']['x']*multiplier),$('#'+_0xb60109['id'])['css']('top',_0x2cdc48+this['pos']['y']*multiplier)),_0x4024c4?$('#'+_0xb60109['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x243da4+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x35791e+'\x27></a>'):$('#'+_0xb60109['id'])['html']('<a\x20href=\x27'+_0x243da4+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x35791e+'\x27></a>'),dynamicClickableEntityDivs[_0x2edda1]={

},dynamicClickableEntityDivs[_0x2edda1]['width']=$('#'+_0xb60109['id'])['width'](),dynamicClickableEntityDivs[_0x2edda1]['height']=$('#'+_0xb60109['id'])['height'](),dynamicClickableEntityDivs[_0x2edda1]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x2edda1]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x60a506=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x60a506['length'];
i++)_0x60a506[i]!=this&&(_0x60a506[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x2b359c=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x2b359c['length'];
i++)_0x2b359c[i]!=this&&(_0x2b359c[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.database.buildingdb')['defines'](function(){
ig['buildingdb']={
'Building0':{
'BuildingName':_STRINGS['Game']['BuildingName'][0x0],'BaseCost':0xf,'BaseCPS':0.1
},'Building1':{
'BuildingName':_STRINGS['Game']['BuildingName'][0x1],'BaseCost':0x64,'BaseCPS':0x1
},'Building2':{
'BuildingName':_STRINGS['Game']['BuildingName'][0x2],'BaseCost':0x44c,'BaseCPS':0x8
},'Building3':{
'BuildingName':_STRINGS['Game']['BuildingName'][0x3],'BaseCost':0x2ee0,'BaseCPS':0x2f
},'Building4':{
'BuildingName':_STRINGS['Game']['BuildingName'][0x4],'BaseCost':0x1fbd0,'BaseCPS':0x104
}
};

}),ig['baked']=!0x0,ig['module']('game.database.upgradedb')['defines'](function(){
ig['upgradedb']={
'Building0':[{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x202','Req':0x1,'Price':0x64,'Exp':0x0
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x203','Req':0x1,'Price':0x1f4,'Exp':0x0
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x204','Req':0xa,'Price':0xa,'Exp':0x3
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x205','Req':0x19,'Price':0x64,'Exp':0x3
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x206','Req':0x32,'Price':0xa,'Exp':0x6
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x207','Req':0x64,'Price':0x64,'Exp':0x6
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x208','Req':0x96,'Price':0x1,'Exp':0x9
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x209','Req':0xc8,'Price':0xa,'Exp':0x9
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x2010','Req':0xfa,'Price':0xa,'Exp':0xc
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x2011','Req':0x12c,'Price':0xa,'Exp':0xf
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x2012','Req':0x15e,'Price':0xa,'Exp':0x12,'Desc':'The\x20mouse\x20and\x20cursors\x20are\x20twice\x20as\x20efficient.'
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x2013','Req':0x190,'Price':0xa,'Exp':0x15
}],'Building1':[{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x202','Req':0x1,'Price':0x1,'Exp':0x3
},{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x203','Req':0x5,'Price':0x5,'Exp':0x3
},{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x204','Req':0x19,'Price':0x32,'Exp':0x3
},{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x205','Req':0x32,'Price':0x5,'Exp':0x6
},{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x206','Req':0x64,'Price':0x1f4,'Exp':0x6
},{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x207','Req':0x96,'Price':0x32,'Exp':0x9
},{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x208','Req':0xc8,'Price':0x32,'Exp':0xc
},{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x209','Req':0xfa,'Price':0x32,'Exp':0xf
},{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x2010','Req':0x12c,'Price':0x32,'Exp':0x12
},{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x2011','Req':0x15e,'Price':0x32,'Exp':0x15
},{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x2012','Req':0x190,'Price':0x1f4,'Exp':0x18
}],'Building2':[{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x202','Req':0x1,'Price':0xb,'Exp':0x3
},{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x203','Req':0x5,'Price':0x37,'Exp':0x3
},{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x204','Req':0x19,'Price':0x226,'Exp':0x3
},{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x205','Req':0x32,'Price':0x37,'Exp':0x6
},{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x206','Req':0x64,'Price':5.5,'Exp':0x9
},{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x207','Req':0x96,'Price':0x226,'Exp':0x9
},{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x208','Req':0xc8,'Price':0x226,'Exp':0xc
},{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x209','Req':0xfa,'Price':0x226,'Exp':0xf
},{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x2010','Req':0x12c,'Price':0x226,'Exp':0x12
},{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x2011','Req':0x15e,'Price':0x226,'Exp':0x15
},{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x2012','Req':0x190,'Price':5.5,'Exp':0x1b
}],'Building3':[{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x202','Req':0x1,'Price':0x78,'Exp':0x3
},{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x203','Req':0x5,'Price':0x258,'Exp':0x3
},{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x204','Req':0x19,'Price':0x6,'Exp':0x6
},{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x205','Req':0x32,'Price':0x258,'Exp':0x6
},{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x206','Req':0x64,'Price':0x3c,'Exp':0x9
},{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x207','Req':0x96,'Price':0x6,'Exp':0xc
},{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x208','Req':0xc8,'Price':0x6,'Exp':0xf
},{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x209','Req':0xfa,'Price':0x6,'Exp':0x12
},{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x2010','Req':0x12c,'Price':0x6,'Exp':0x15
},{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x2011','Req':0x15e,'Price':0x6,'Exp':0x18
},{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x2012','Req':0x190,'Price':0x3c,'Exp':0x1b
}],'Building4':[{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x202','Req':0x1,'Price':1.3,'Exp':0x6
},{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x203','Req':0x5,'Price':6.4,'Exp':0x6
},{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x204','Req':0x19,'Price':0x41,'Exp':0x6
},{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x205','Req':0x32,'Price':6.5,'Exp':0x9
},{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x206','Req':0x64,'Price':0x28a,'Exp':0x9
},{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x207','Req':0x96,'Price':0x41,'Exp':0xc
},{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x208','Req':0xc8,'Price':0x41,'Exp':0xf
},{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x209','Req':0xfa,'Price':0x41,'Exp':0x12
},{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x2010','Req':0x12c,'Price':0x41,'Exp':0x15
},{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x2011','Req':0x15e,'Price':0x41,'Exp':0x18
},{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x2012','Req':0x190,'Price':0x28a,'Exp':0x1b
}]
};

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x562803,_0x33f0ae,_0x2bc077){
this['parent'](_0x562803,_0x33f0ae,_0x2bc077),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x395136,_0x3d5f59,_0x239019,_0x324f0a,_0xd964da){
return _0x395136={
'x':_0x3d5f59,'y':_0x239019,'width':_0x324f0a,'height':_0xd964da,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x395136
},this['objects']['push'](_0x395136),_0x395136;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x17f1f2=ig['system']['tick'];
_0x17f1f2>0x1/0x3c&&(_0x17f1f2=0x1/0x3c),this['updateLocalTween'](_0x17f1f2),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']),ig['game']['sessionData']['music']||ig['soundHandler']['muteBGM'](!0x0),ig['game']['sessionData']['sound']||ig['soundHandler']['muteSFX'](!0x0);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4a0d52){

}
},'addLocalDelayedCall':function(_0x181a3f,_0x15b61c){
this['addLocalTweenTo'](null,{

},_0x181a3f,this['easeNone'],0x0,_0x15b61c);

},'addLocalTweenTo':function(_0x3f4cf6,_0x1ee008,_0x292f11,_0x96977e,_0x27e6dd,_0x4c646d){
'undefined'==typeof _0x27e6dd&&(_0x27e6dd=0x0),'undefined'==typeof _0x96977e&&(_0x96977e=this['easeNone']),'undefined'==typeof _0x4c646d&&(_0x4c646d=null),_0x292f11={
'obj':_0x3f4cf6,'endProperties':_0x1ee008,'duration':_0x292f11,'easing':_0x96977e,'delay':_0x27e6dd,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x4c646d
};
for(var _0x2464ac in _0x1ee008)Object['hasOwnProperty']['call'](_0x1ee008,_0x2464ac)&&(_0x292f11['startProperties'][_0x2464ac]=_0x3f4cf6[_0x2464ac],_0x292f11['deltaProperties'][_0x2464ac]=_0x1ee008[_0x2464ac]-_0x3f4cf6[_0x2464ac]);
this['localTweens']['push'](_0x292f11);

},'updateLocalTween':function(_0x9d8a86){
for(var _0x1f703b=0x0;
_0x1f703b<this['localTweens']['length'];
_0x1f703b++){
var _0x228447=this['localTweens'][_0x1f703b];
if(0x0<_0x228447['delay'])_0x228447['delay']-=_0x9d8a86;
else{
_0x228447['elapsed']+=_0x9d8a86;
for(var _0x25c3e4 in _0x228447['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x228447['deltaProperties'],_0x25c3e4)){
var _0x1f815d=_0x228447['deltaProperties'][_0x25c3e4],_0x1ee788=_0x228447['startProperties'][_0x25c3e4],_0x504576=_0x228447['easing'],_0x62763=_0x228447['elapsed']/_0x228447['duration'];
0x1<_0x62763&&(_0x62763=0x1),_0x62763=_0x504576(_0x62763),_0x228447['obj'][_0x25c3e4]=_0x1ee788+_0x1f815d*_0x62763;

}if(_0x228447['elapsed']>=_0x228447['duration']&&(this['localTweens']['splice'](_0x1f703b,0x1),_0x1f703b--,_0x228447['onComplete']))_0x228447['onComplete']();

}
}
},'quadOut':function(_0x2d5992){
return-_0x2d5992*(_0x2d5992-0x2);

},'quartOut':function(_0x11858b){
return-(--_0x11858b*_0x11858b*_0x11858b*_0x11858b-0x1);

},'backOut':function(_0x50f681){
return(_0x50f681-=0x1)*_0x50f681*(2.70158*_0x50f681+1.70158)+0x1;

},'easeNone':function(_0x21af44){
return _0x21af44;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x56adc7=ig['system']['context'];
_0x56adc7['fillStyle']='#ffffff',_0x56adc7['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x56adc7=0x0;
_0x56adc7<this['objects']['length'];
_0x56adc7++){
var _0x52e3eb=this['objects'][_0x56adc7];
0x1<_0x52e3eb['alpha']&&(_0x52e3eb['alpha']=0x1);
if(0x0!=_0x52e3eb['scaleX']&&0x0!=_0x52e3eb['scaleY']&&0x0<_0x52e3eb['alpha'])this[_0x52e3eb['drawFunctionName']](_0x52e3eb);

}
}
},'drawLogoShield':function(_0x36eb2a){
this['logoCanvas']||(this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=0x2*Math['max'](ig['system']['width'],ig['system']['height']),this['logoCanvas']['height']=0x2*Math['max'](ig['system']['width'],ig['system']['height']));
var _0x4a7461=this['logoCanvas']['getContext']('2d'),_0x2e7242=_0x36eb2a['width']*_0x36eb2a['scaleX'],_0x48c7ab=_0x36eb2a['height']*_0x36eb2a['scaleY'],_0xbebb1f=0x0,_0x2475bf=0x0;
_0x4a7461['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x4a7461['save'](),_0x4a7461['fillStyle']='#e35026',_0x4a7461['beginPath'](),_0x4a7461['moveTo'](_0xbebb1f+0.06*_0x2e7242,_0x2475bf),_0x4a7461['lineTo'](_0xbebb1f+0.94*_0x2e7242,_0x2475bf),_0x4a7461['lineTo'](_0xbebb1f+0.86*_0x2e7242,_0x2475bf+0.89*_0x48c7ab),_0x4a7461['lineTo'](_0xbebb1f+0.5*_0x2e7242,_0x2475bf+_0x48c7ab),_0x4a7461['lineTo'](_0xbebb1f+0.14*_0x2e7242,_0x2475bf+0.89*_0x48c7ab),_0x4a7461['closePath'](),_0x4a7461['fill'](),_0x4a7461['fillStyle']='#ee652b',_0x4a7461['beginPath'](),_0x4a7461['moveTo'](_0xbebb1f+0.5*_0x2e7242,_0x2475bf+0.07*_0x48c7ab),_0x4a7461['lineTo'](_0xbebb1f+0.86*_0x2e7242,_0x2475bf+0.07*_0x48c7ab),_0x4a7461['lineTo'](_0xbebb1f+0.79*_0x2e7242,_0x2475bf+0.84*_0x48c7ab),_0x4a7461['lineTo'](_0xbebb1f+0.5*_0x2e7242,_0x2475bf+0.92*_0x48c7ab),_0x4a7461['closePath'](),_0x4a7461['fill'](),_0x4a7461['restore'](),_0xbebb1f=ig['system']['width']/0x2+_0x36eb2a['x']-_0x2e7242/0x2,_0x2475bf=ig['system']['height']/0x2+_0x36eb2a['y']-_0x48c7ab/0x2,_0x4a7461=ig['system']['context'],_0x4a7461['globalAlpha']=_0x36eb2a['alpha'],_0x4a7461['drawImage'](this['logoCanvas'],0x0,0x0,_0x2e7242,_0x48c7ab,_0xbebb1f,_0x2475bf,_0x2e7242,_0x48c7ab),_0x4a7461['globalAlpha']=0x1;

},'drawLetterM':function(_0x1ed0d5){
var _0x400462=ig['system']['context'],_0x49827f=_0x1ed0d5['width']*_0x1ed0d5['scaleX'],_0x4b2515=_0x1ed0d5['height']*_0x1ed0d5['scaleY'],_0x593e7a=ig['system']['width']/0x2+_0x1ed0d5['x']-_0x49827f/0x2,_0x5cd7c5=ig['system']['height']/0x2+_0x1ed0d5['y']-_0x4b2515/0x2;
_0x400462['save'](),_0x400462['globalAlpha']=_0x1ed0d5['alpha'],_0x400462['fillStyle']='#ffffff',_0x400462['beginPath'](),_0x400462['moveTo'](_0x593e7a+0.25*_0x49827f,_0x5cd7c5+0.2*_0x4b2515),_0x400462['lineTo'](_0x593e7a+0.4*_0x49827f,_0x5cd7c5+0.2*_0x4b2515),_0x400462['lineTo'](_0x593e7a+0.5*_0x49827f,_0x5cd7c5+0.37*_0x4b2515),_0x400462['lineTo'](_0x593e7a+0.6*_0x49827f,_0x5cd7c5+0.2*_0x4b2515),_0x400462['lineTo'](_0x593e7a+0.75*_0x49827f,_0x5cd7c5+0.2*_0x4b2515),_0x400462['lineTo'](_0x593e7a+0.75*_0x49827f,_0x5cd7c5+0.7*_0x4b2515),_0x400462['lineTo'](_0x593e7a+0.6*_0x49827f,_0x5cd7c5+0.7*_0x4b2515),_0x400462['lineTo'](_0x593e7a+0.6*_0x49827f,_0x5cd7c5+0.45*_0x4b2515),_0x400462['lineTo'](_0x593e7a+0.5*_0x49827f,_0x5cd7c5+0.63*_0x4b2515),_0x400462['lineTo'](_0x593e7a+0.4*_0x49827f,_0x5cd7c5+0.45*_0x4b2515),_0x400462['lineTo'](_0x593e7a+0.4*_0x49827f,_0x5cd7c5+0.7*_0x4b2515),_0x400462['lineTo'](_0x593e7a+0.25*_0x49827f,_0x5cd7c5+0.7*_0x4b2515),_0x400462['closePath'](),_0x400462['fill'](),_0x400462['globalAlpha']=0x1,_0x400462['restore']();

},'drawText':function(_0x4521c0){
if(ig['splashLogoFontLoaded']){
var _0xace41c=ig['system']['context'],_0x5c2af1=_0x4521c0['height']*_0x4521c0['scaleY'],_0x4924d9=ig['system']['width']/0x2+_0x4521c0['x'],_0x93bbfc=ig['system']['height']/0x2+_0x4521c0['y'];
_0xace41c['save'](),_0xace41c['globalAlpha']=_0x4521c0['alpha'],_0x4521c0=Math['round'](0x73/0x98*_0x5c2af1);
var _0x5d7fc7=Math['round'](0x3e/0x98*_0x5c2af1);
_0xace41c['textAlign']='left',_0xace41c['fillStyle']='#316198',_0xace41c['font']=_0x4521c0+'px\x20logofont',_0xace41c_0xace41c['font']=_0x5d7fc7+'px\x20logofont',_0xace41c['fillText']('HTML5\x20gaming\x20solutions',_0x4924d9-0.02*_0x5d7fc7,_0x93bbfc+_0x5c2af1-0.1*_0x5d7fc7),_0xace41c['globalAlpha']=0x1,_0xace41c['restore']();

}
},'drawCover':function(_0x26ce29){
var _0x3e422c=ig['system']['context'],_0x8cf217=ig['system']['width']/0x2+_0x26ce29['x'];
_0x3e422c['save'](),_0x3e422c['globalAlpha']=_0x26ce29['alpha'],_0x3e422c['fillStyle']='#ffffff',_0x3e422c['fillRect'](_0x8cf217-ig['system']['width'],0x0,ig['system']['width'],ig['system']['height']),_0x3e422c['globalAlpha']=0x1,_0x3e422c['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x512358=function(_0x3c44eb,_0x5bf25f){
document['addEventListener']?_0x3c44eb['addEventListener']('scroll',_0x5bf25f,!0x1):_0x3c44eb['attachEvent']('scroll',_0x5bf25f);

},_0x1ee12a=function(_0x192451){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x192451)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0xe08af7=function(_0x46edba,_0x239cd5){
_0x46edba['a']['style']['cssText']='max-width:none;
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
font:'+_0x239cd5+';
';

},_0x459050=function(_0x520a71){
var _0x1febd3=_0x520a71['a']['offsetWidth'],_0x472b5e=_0x1febd3+0x64;
return _0x520a71['f']['style']['width']=_0x472b5e+'px',_0x520a71['c']['scrollLeft']=_0x472b5e,_0x520a71['b']['scrollLeft']=_0x520a71['b']['scrollWidth']+0x64,_0x520a71['g']!==_0x1febd3?(_0x520a71['g']=_0x1febd3,!0x0):!0x1;

},_0x4c6a38=function(_0x13fa57,_0xdf9e25){
function _0x630b47(){
var _0x57cc99=_0x26f718;
_0x459050(_0x57cc99)&&_0x57cc99['a']['parentNode']&&_0xdf9e25(_0x57cc99['g']);

}var _0x26f718=_0x13fa57;
_0x512358(_0x13fa57['b'],_0x630b47),_0x512358(_0x13fa57['c'],_0x630b47),_0x459050(_0x13fa57);

},_0x136327=function(_0x2a9bbf,_0x2953bd){
var _0x555eb5=_0x2953bd||{

};
this['family']=_0x2a9bbf,this['style']=_0x555eb5['style']||'normal',this['weight']=_0x555eb5['weight']||'normal',this['stretch']=_0x555eb5['stretch']||'normal';

},_0x250782=function(){
return null===_0x5ba85b&&(_0x5ba85b=!!document['fonts']),_0x5ba85b;

},_0x432ed8=function(){
if(null===_0x568f95){
var _0x493a30=document['createElement']('div');
try{
_0x493a30['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x3a882a){

}_0x568f95=''!==_0x493a30['style']['font'];

}return _0x568f95;

},_0x4f5932=function(_0xd3ce35,_0x5253a7){
return[_0xd3ce35['style'],_0xd3ce35['weight'],_0x432ed8()?_0xd3ce35['stretch']:'','100px',_0x5253a7]['join']('\x20');

},_0xe10d3=null,_0x2a3707=null,_0x568f95=null,_0x5ba85b=null;
_0x136327['prototype']['load']=function(_0x185abd,_0x34541e){
var _0xfb97f6=this,_0xe93950=_0x185abd||'BESbswy',_0x1eece3=0x0,_0x6c95ee=_0x34541e||0xbb8,_0xee78b2=new Date()['getTime']();
return new Promise(function(_0x2d7bdc,_0x56f9d9){
var _0x13c3df;
if(_0x13c3df=_0x250782())null===_0x2a3707&&(_0x250782()&&/Apple/['test'](window['navigator']['vendor'])?(_0x13c3df=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x2a3707=!!_0x13c3df&&0x25b>parseInt(_0x13c3df[0x1],0xa)):_0x2a3707=!0x1),_0x13c3df=!_0x2a3707;
if(_0x13c3df){
_0x13c3df=new Promise(function(_0xfd18bd,_0x384eb7){
function _0x23d677(){
new Date()['getTime']()-_0xee78b2>=_0x6c95ee?_0x384eb7(Error(''+_0x6c95ee+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x4f5932(_0xfb97f6,'\x22'+_0xfb97f6['family']+'\x22'),_0xe93950)['then'](function(_0xecef78){
0x1<=_0xecef78['length']?_0xfd18bd():setTimeout(_0x23d677,0x19);

},_0x384eb7);

}_0x23d677();

});
var _0x272391=new Promise(function(_0x58ad93,_0x249c83){
_0x1eece3=setTimeout(function(){
_0x249c83(Error(''+_0x6c95ee+'ms\x20timeout\x20exceeded'));

},_0x6c95ee);

});
Promise['race']([_0x272391,_0x13c3df])['then'](function(){
clearTimeout(_0x1eece3),_0x2d7bdc(_0xfb97f6);

},_0x56f9d9);

}else{
var _0x4d0f83=function(){
function _0x5624dc(){
var _0xd12033;
if(_0xd12033=-0x1!=_0x2b8001&&-0x1!=_0x1dc1b4||-0x1!=_0x2b8001&&-0x1!=_0x3c2193||-0x1!=_0x1dc1b4&&-0x1!=_0x3c2193)(_0xd12033=_0x2b8001!=_0x1dc1b4&&_0x2b8001!=_0x3c2193&&_0x1dc1b4!=_0x3c2193)||(null===_0xe10d3&&(_0xd12033=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0xe10d3=!!_0xd12033&&(0x218>parseInt(_0xd12033[0x1],0xa)||0x218===parseInt(_0xd12033[0x1],0xa)&&0xb>=parseInt(_0xd12033[0x2],0xa))),_0xd12033=_0xe10d3&&(_0x2b8001==_0x45c8e3&&_0x1dc1b4==_0x45c8e3&&_0x3c2193==_0x45c8e3||_0x2b8001==_0x4d998f&&_0x1dc1b4==_0x4d998f&&_0x3c2193==_0x4d998f||_0x2b8001==_0x1e04e7&&_0x1dc1b4==_0x1e04e7&&_0x3c2193==_0x1e04e7)),_0xd12033=!_0xd12033;
_0xd12033&&(_0x21b91b['parentNode']&&_0x21b91b['parentNode']['removeChild'](_0x21b91b),clearTimeout(_0x1eece3),_0x2d7bdc(_0xfb97f6));

}function _0x16032e(){
if(new Date()['getTime']()-_0xee78b2>=_0x6c95ee)_0x21b91b['parentNode']&&_0x21b91b['parentNode']['removeChild'](_0x21b91b),_0x56f9d9(Error(''+_0x6c95ee+'ms\x20timeout\x20exceeded'));
else{
var _0x216623=document['hidden'];
if(!0x0===_0x216623||void 0x0===_0x216623)_0x2b8001=_0xd83baa['a']['offsetWidth'],_0x1dc1b4=_0x50b6d4['a']['offsetWidth'],_0x3c2193=_0x111ca7['a']['offsetWidth'],_0x5624dc();
_0x1eece3=setTimeout(_0x16032e,0x32);

}
}var _0xd83baa=new _0x1ee12a(_0xe93950),_0x50b6d4=new _0x1ee12a(_0xe93950),_0x111ca7=new _0x1ee12a(_0xe93950),_0x2b8001=-0x1,_0x1dc1b4=-0x1,_0x3c2193=-0x1,_0x45c8e3=-0x1,_0x4d998f=-0x1,_0x1e04e7=-0x1,_0x21b91b=document['createElement']('div');
_0x21b91b['dir']='ltr',_0xe08af7(_0xd83baa,_0x4f5932(_0xfb97f6,'sans-serif')),_0xe08af7(_0x50b6d4,_0x4f5932(_0xfb97f6,'serif')),_0xe08af7(_0x111ca7,_0x4f5932(_0xfb97f6,'monospace')),_0x21b91b['appendChild'](_0xd83baa['a']),_0x21b91b['appendChild'](_0x50b6d4['a']),_0x21b91b['appendChild'](_0x111ca7['a']),document['body']['appendChild'](_0x21b91b),_0x45c8e3=_0xd83baa['a']['offsetWidth'],_0x4d998f=_0x50b6d4['a']['offsetWidth'],_0x1e04e7=_0x111ca7['a']['offsetWidth'],_0x16032e(),_0x4c6a38(_0xd83baa,function(_0x49f4d5){
_0x2b8001=_0x49f4d5,_0x5624dc();

}),_0xe08af7(_0xd83baa,_0x4f5932(_0xfb97f6,'\x22'+_0xfb97f6['family']+'\x22,sans-serif')),_0x4c6a38(_0x50b6d4,function(_0x460dea){
_0x1dc1b4=_0x460dea,_0x5624dc();

}),_0xe08af7(_0x50b6d4,_0x4f5932(_0xfb97f6,'\x22'+_0xfb97f6['family']+'\x22,serif')),_0x4c6a38(_0x111ca7,function(_0x59260e){
_0x3c2193=_0x59260e,_0x5624dc();

}),_0xe08af7(_0x111ca7,_0x4f5932(_0xfb97f6,'\x22'+_0xfb97f6['family']+'\x22,monospace'));

};
document['body']?_0x4d0f83():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x573dcd(){
document['removeEventListener']('DOMContentLoaded',_0x573dcd),_0x4d0f83();

}):document['attachEvent']('onreadystatechange',function _0x19819e(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x19819e),_0x4d0f83();

});

}
});

},'object'===typeof module?module['exports']=_0x136327:(window['FontFaceObserver']=_0x136327,window['FontFaceObserver']['prototype']['load']=_0x136327['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x136327=document['createElement']('style'),_0x136327['type']='text/css',_0x136327['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x136327),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.popup-controller')['requires']('impact.entity')['defines'](function(){
EntityPopupController=ig['Entity']['extend']({
'childArr':[],'spawnEntity':function(_0x2cde27,_0x4d576f,_0x374ebe,_0x4bbf93){
return _0x2cde27=ig['game']['spawnEntity'](_0x2cde27,this['pos']['x']+_0x4d576f,this['pos']['y']+_0x374ebe,_0x4bbf93),_0x2cde27['childX']=_0x4d576f,_0x2cde27['childY']=_0x374ebe,this['childArr']['push'](_0x2cde27),_0x2cde27;

},'kill':function(){
for(var _0x2487d1=this['childArr']['length']-0x1;
0x0<=_0x2487d1;
_0x2487d1--)this['childArr']['pop']()['kill']();
this['childArr']=null,this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.bg.panel')['requires']('impact.entity')['defines'](function(){
EntityPanel=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x1bc,0x148),'image':new ig['Image']('media/graphics/sprites/setting/paused-panel.png'),'center':null,'fillScale':null,'init':function(_0x4d082b,_0x9f78f6,_0x2fc7b6){
this['parent'](_0x4d082b,_0x9f78f6,_0x2fc7b6);

},'draw':function(){
this['parent']();
var _0x67e124=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
ig['responsive']['drawScaledImage'](this['image'],_0x67e124['x'],_0x67e124['y'],0x1,0x1,0.5,0.5);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.bg.shadow')['requires']('impact.entity')['defines'](function(){
EntityShadow=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x3c0,0x21c),'image':new ig['Image']('media/graphics/sprites/background/shadow.png'),'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x528292,_0x375e1b,_0xf795dc){
this['parent'](_0x528292,_0x375e1b,_0xf795dc);

},'draw':function(){
this['context']=ig['system']['context'];
if(this['gAlpha']!=this['targetAlpha']){
this['context']['save'](),this['context']['globalAlpha']=this['lerp'](this['gAlpha'],this['targetAlpha'],0.1),this['gAlpha']=this['context']['globalAlpha'];
var _0x4f414c=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x18e65d=ig['system']['width']/this['size']['x'],_0x42dd88=ig['system']['height']/this['size']['y'];
ig['responsive']['drawScaledImage'](this['image'],_0x4f414c['x'],_0x4f414c['y'],_0x18e65d,_0x42dd88,0.5,0.5),this['context']['restore']();

}else _0x4f414c=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x18e65d=ig['system']['width']/this['size']['x'],_0x42dd88=ig['system']['height']/this['size']['y'],ig['responsive']['drawScaledImage'](this['image'],_0x4f414c['x'],_0x4f414c['y'],_0x18e65d,_0x42dd88,0.5,0.5);

},'lerp':function(_0x56b4a8,_0x1fb47e,_0x197144){
return(0x1-_0x197144)*_0x56b4a8+_0x197144*_0x1fb47e;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-toggle')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonToggle=EntityButton['extend']({
'onImage':new ig['Image']('media/graphics/sprites/setting/toggle-on.png'),'offImage':new ig['Image']('media/graphics/sprites/setting/toggle-off.png'),'isEnabled':!0x0,'onClickCallback':null,'state':null,'size':{
'x':0xf8,'y':0x71
},'initPosX':null,'initPosY':null,'init':function(_0x2fb33f,_0x1bbd3e,_0x3a0aea){
this['parent'](_0x2fb33f,_0x1bbd3e,_0x3a0aea),this['setAnchoredPosition'](_0x2fb33f-this['size']['x']/0x2,_0x1bbd3e-this['size']['y']/0x2,'middle-center'),null!=_0x3a0aea['state']&&(this['state']=_0x3a0aea['state']),null!=_0x3a0aea['onClicked']&&(this['onClickCallback']=_0x3a0aea['onClicked']);

},'changeState':function(_0x5dc006){
this['state']=_0x5dc006;

},'leave':function(){
this['anchoredPositionY']!=this['initPosY']&&this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start']();

},'clicked':function(){
console['log']('Click\x20toggle\x20button'),this['isEnabled']&&(null==this['initPosY']&&(this['initPosY']=this['anchoredPositionY']),this['tween']({
'anchoredPositionY':this['initPosY']+0x5
},0.2,{

})['start']());

},'clicking':function(){

},'released':function(){
if(this['isEnabled']&&(this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start'](),this['changeState'](!this['state']),null!=this['onClickCallback']))this['onClickCallback'](this['state']);

},'draw':function(){
this['state']?this['onImage']['draw'](this['pos']['x'],this['pos']['y']):this['offImage']['draw'](this['pos']['x'],this['pos']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.icon-music')['requires']('impact.entity')['defines'](function(){
EntityIconMusic=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x57,0x5f),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/music-icon.png',0x57,0x5f),'init':function(_0x47868c,_0x2fbaf0,_0x27be9f){
this['parent'](_0x47868c,_0x2fbaf0,_0x27be9f),this['setAnchoredPosition'](_0x47868c-this['size']['x']/0x2,_0x2fbaf0-this['size']['y']/0x2,'center-middle'),this['addAnim']('idle',0x1,[0x0]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.icon-sound')['requires']('impact.entity')['defines'](function(){
EntityIconSound=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x65,0x51),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/sound-icon.png',0x65,0x51),'init':function(_0x348019,_0xc66282,_0x38f61c){
this['parent'](_0x348019,_0xc66282,_0x38f61c),this['setAnchoredPosition'](_0x348019-this['size']['x']/0x2,_0xc66282-this['size']['y']/0x2,'center-middle'),this['addAnim']('idle',0x1,[0x0]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.text')['requires']('impact.entity')['defines'](function(){
EntityText=ig['Entity']['extend']({
'text':'','size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(255,\x20255,\x20255,\x200.5)','zIndex':0x2710,'textAlign':'center','outline':!0x1,'outlineColor':'#fff','lineWidth':0x3,'textBaseline':'middle','init':function(_0x48daf0,_0x230ca4,_0x4e112e){
this['parent'](_0x48daf0,_0x230ca4,_0x4e112e),'undefined'==typeof wm&&_0x4e112e&&(this['name']=_0x4e112e['name'],this['useLanguageFile']=_0x4e112e['useLanguageFile'],this['languageFileSectionName']=_0x4e112e['languageFileSectionName'],this['text']=eval(this['useLanguageFile'])?ig['game']['language']['selected'][this['languageFileSectionName']][_0x4e112e['text']]:_0x4e112e['text'],this['fontSize']=_0x4e112e['fontSize'],this['fontSize']||(this['fontSize']='24'),this['fontStyle']=_0x4e112e['fontStyle'],this['fontStyle']||(this['fontStyle']='Arial'),this['fontWeight']=_0x4e112e['fontWeight'],this['fontWeight']||(this['fontWeight']='bold'),this['fontColor']=_0x4e112e['fontColor'],this['fontColor']||(this['fontColor']='#fff'),this['backgroundBorderColor']=_0x4e112e['backgroundBorderColor'],this['backgroundColor']=_0x4e112e['backgroundColor'],this['backgroundHeight']=_0x4e112e['backgroundHeight']);

},'getSize':function(){
return new Vector2(ig['system']['context']['measureText'](this['text'])['width'],this['size']['y']);

},'draw':function(){
this['parent'](),ctx=ig['system']['context'],ctx['save'](),this['backgroundBorderColor']&&(ctx['fillStyle']=this['backgroundBorderColor'],ctx['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa-0x5,ig['system']['width'],this['backgroundHeight']+0xa)),this['backgroundColor']&&(ctx['fillStyle']=this['backgroundColor'],ctx['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa,ig['system']['width'],this['backgroundHeight'])),'undefined'==typeof wm&&(ctx['fillStyle']=this['fontColor'],ctx['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],ctx['textAlign']=this['textAlign'],ctx['textBaseline']=this['textBaseline'],this['outline']&&(ctx['lineWidth']=this['lineWidth'],ctx['strokeStyle']=this['outlineColor'],ctx['strokeText'](this['text'],this['pos']['x'],this['pos']['y']+this['size']['y'])),ctx['fillText'](this['text'],this['pos']['x'],this['pos']['y']+this['size']['y'])),ctx['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-animated')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonAnimated=EntityButton['extend']({
'initScaleX':0x1,'initScaleY':0x1,'isPressed':!0x1,'init':function(_0x46d44a,_0x58d854,_0x4bae04){
this['parent'](_0x46d44a,_0x58d854,_0x4bae04);

},'setInitScale':function(_0x2a251d,_0x1dca95){
this['setScale'](_0x2a251d,_0x1dca95),this['initScaleX']=_0x2a251d,this['initScaleY']=_0x1dca95;

},'clicked':function(){

},'clicking':function(){
this['isEnabled']&&!this['isPressed']&&(this['isPressed']=!0x0,this['setScaleTween'](this,0.9*this['initScaleX'],0.9*this['initScaleY'],0.1,0x0));

},'over':function(){

},'leave':function(){
this['isEnabled']&&(this['isPressed']=!0x1,this['setScaleTween'](this,this['initScaleX'],this['initScaleY'],0.1,0x0));

},'released':function(){
this['isEnabled']&&(this['isPressed']=!0x1,this['setScaleTween'](this,this['initScaleX'],this['initScaleY'],0.1,0x0));

},'setScaleTween':function(_0x1cd511,_0x59d83b,_0x7a7368,_0x5abc36,_0x3023e7){
_0x59d83b=_0x1cd511['tween']({
'scale':{
'x':_0x59d83b,'y':_0x7a7368
}
},_0x5abc36,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x1cd511),'onComplete':function(){

}['bind'](_0x1cd511),'delay':_0x3023e7,'easing':ig['Tween']['Easing']['Back']['EaseOut']
}),_0x59d83b['start'](),_0x1cd511['tempTween']=_0x59d83b;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-close')['requires']('game.entities.buttons.button-animated')['defines'](function(){
EntityButtonClose=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/close-btn.png',0x85,0x84),'size':{
'x':0x85,'y':0x84
},'gAlpha':0x0,'targetAlpha':0x1,'panelParent':null,'init':function(_0x26af88,_0x94af28,_0xd5af2c){
this['parent'](_0x26af88,_0x94af28,_0xd5af2c),this['setAnchoredPosition'](_0x26af88-this['size']['x']/0x2,_0x94af28-this['size']['y']/0x2,'center-middle'),this['addAnim']('idle',0x1,[0x0]);

},'setParent':function(_0x2383d7){
this['panelParent']=_0x2383d7;

},'clicked':function(){

},'clicking':function(){
this['parent']();

},'released':function(){
this['parent'](),this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,this['panelParent']['hidePanel']();

}['bind'](this),0x64)),ig['soundHandler']['sfxPlayer']['play']('buttonOK');

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-home')['requires']('game.entities.buttons.button-animated')['defines'](function(){
EntityButtonHome=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/home-button.png',0xad,0xad),'size':{
'x':0xad,'y':0xad
},'gAlpha':0x1,'targetAlpha':0x1,'init':function(_0x53cf2a,_0x5ad57d,_0x2629ca){
this['parent'](_0x53cf2a,_0x5ad57d,_0x2629ca),this['setAnchoredPosition'](_0x53cf2a-this['size']['x']/0x2,_0x5ad57d-this['size']['y']/0x2,'middle-center'),this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){

},'clicking':function(){
this['parent']();

},'released':function(){
this['parent'](),this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,ig['game']['gameController']['returnToTitle']();

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonOK'));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.setting-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.popup-controller','game.entities.bg.panel','game.entities.bg.shadow','game.entities.buttons.button-toggle','game.entities.ui.icon-music','game.entities.ui.icon-sound','game.entities.text','game.entities.buttons.button-close','game.entities.buttons.button-home')['defines'](function(){
EntitySettingController=EntityPopupController['extend']({
'panelParent':null,'panel':new ig['Image']('media/graphics/sprites/setting/paused-panel.png'),'init':function(_0x48f7e6,_0x122905,_0x21b42d){
this['parent'](_0x48f7e6,_0x122905,_0x21b42d),this['spawnEntity'](EntityShadow,0x0,0x0,{
'zIndex':this['zIndex']-0x1
}),this['title']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x64,{
'fontStyle':'jellee-roman','fontSize':0x46,'fontColor':'#fff','text':''+_STRINGS['Game']['Settings'],'zIndex':this['zIndex']+0x1
}),_0x48f7e6=ig['game']['getMusicVolume'](),_0x122905=ig['game']['getSoundVolume'](),this['musicIcon']=this['spawnEntity'](EntityIconMusic,-0xc8,0x0,{
'zIndex':this['zIndex']+0x1
}),this['soundIcon']=this['spawnEntity'](EntityIconSound,-0xc8,0x96,{
'zIndex':this['zIndex']+0x1
}),this['musicToggle']=this['spawnEntity'](EntityButtonToggle,0x64,0x0,{
'state':_0x48f7e6,'onClicked':function(_0x2c6f47){
this['changeBGMVolume'](_0x2c6f47);

}['bind'](this),'controller':this,'zIndex':this['zIndex']+0x1
}),this['soundToggle']=this['spawnEntity'](EntityButtonToggle,0x64,0x96,{
'state':_0x122905,'onClicked':function(_0x4eaa66){
this['changeSFXVolume'](_0x4eaa66);

}['bind'](this),'controller':this,'zIndex':this['zIndex']+0x1
}),this['title']['setAnchoredPosition'](0x0,-0xd7,'center-middle'),this['closeBtn']=this['spawnEntity'](EntityButtonClose,this['panel']['width']/0x2,-this['panel']['height']/0x2,{
'zIndex':this['zIndex']+0x1
}),this['closeBtn']['setParent'](this),ig['game']['sortEntitiesDeferred']();

},'changeBGMVolume':function(_0x5cd1dc){
ig['game']['setMusicVolume'](_0x5cd1dc),console['log']('Change\x20bgm\x20:\x20'+_0x5cd1dc);

},'changeSFXVolume':function(_0x43619f){
ig['game']['setSoundVolume'](_0x43619f),console['log']('Change\x20sfx\x20:\x20'+_0x43619f);

},'update':function(){
this['parent']();

},'setParent':function(_0xb7a37b){
this['panelParent']=_0xb7a37b;

},'hidePanel':function(){
this['panelParent']['hideSettingPanel']();

},'draw':function(){
this['parent']();
var _0x136ca0=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
this['panel']['draw'](_0x136ca0['x']-this['panel']['width']/0x2,_0x136ca0['y']-this['panel']['height']/0x2);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.bg.background')['requires']('impact.entity')['defines'](function(){
EntityBackground=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x3c0,0x21c),'center':null,'fillScale':null,'init':function(_0x301d17,_0xacb14a,_0x19c2cd){
this['parent'](_0x301d17,_0xacb14a,_0x19c2cd);

},'draw':function(){
this['parent']();
var _0x37bdec=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
ig['responsive']['drawScaledImage'](this['image'],_0x37bdec['x'],_0x37bdec['y'],ig['system']['width']/this['size']['x'],ig['system']['height']/this['size']['y'],0.5,0.5);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.title')['requires']('impact.entity')['defines'](function(){
EntityTitle=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'centeredScale':!0x0,'size':new Vector2(0x3b7,0x31e),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/title.png',0x3b7,0x31e),'zIndex':0x32c8,'init':function(_0x44fba1,_0x85412a,_0x558208){
this['parent'](_0x44fba1,_0x85412a,_0x558208),this['setAnchoredPosition'](_0x44fba1-this['size']['x']/0x2,_0x85412a-this['size']['y']/0x2,'middle-center'),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-play')['requires']('game.entities.buttons.button-animated')['defines'](function(){
EntityButtonPlay=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/play-button.png',0x126,0x126),'size':{
'x':0x126,'y':0x126
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x4949b0,_0x2be0b4,_0x5a5620){
this['parent'](_0x4949b0,_0x2be0b4,_0x5a5620),this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){

},'clicking':function(){
this['parent']();

},'released':function(){
this['parent'](),this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,ig['game']['titleController']['startTransitionOut']();

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonOK'));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-setting')['requires']('game.entities.buttons.button-animated')['defines'](function(){
EntityButtonSetting=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/setting-button.png',0xbf,0xbf),'size':{
'x':0xbf,'y':0xbf
},'gAlpha':0x0,'targetAlpha':0x1,'centeredScale':!0x0,'init':function(_0x523840,_0x300d51,_0x5335d7){
this['parent'](_0x523840,_0x300d51,_0x5335d7),this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){

},'clicking':function(){
this['parent']();

},'released':function(){
this['parent'](),this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,ig['game']['titleController']['showSettingPanel']();

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonOK'));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.title-controller')['requires']('impact.entity','plugins.handlers.size-handler','game.entities.controllers.setting-controller','game.entities.bg.background','game.entities.ui.title','game.entities.buttons.button-play','game.entities.buttons.button-setting','game.entities.buttons.button-more-games')['defines'](function(){
EntityTitleController=ig['Entity']['extend']({
'playBtn':null,'settingBtn':null,'moreBtn':null,'fullscreenBtn':null,'settingPanel':null,'buttonEnabledTimer':null,'bg':new ig['Image']('media/graphics/sprites/menu/background.png'),'init':function(_0x423845,_0x3ee066,_0x4154af){
this['parent'](_0x423845,_0x3ee066,_0x4154af),ig['game']['titleController']=this,ig['game']['gameController']=null,this['fullscreenBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xf,0xf,{
'enterImage':new ig['Image']('media/graphics/sprites/menu/enterfullscrn-button.png'),'exitImage':new ig['Image']('media/graphics/sprites/menu/exitfullscrn-button.png'),'zIndex':this['zIndex']+0x1
}),this['fullscreenBtn']['setAnchoredPosition'](0xf,0xf,'top-left'),this['titleLogo']=ig['game']['spawnEntity'](EntityTitle,0x0,-0x32,{
'zIndex':this['zIndex']+0x1
}),this['playBtn']=ig['game']['spawnEntity'](EntityButtonPlay,0.5*ig['system']['width'],0.725*ig['system']['height'],{
'zIndex':this['zIndex']+0x1
}),this['settingBtn']=ig['game']['spawnEntity'](EntityButtonSetting,0.5*ig['system']['width'],0.75*ig['system']['height'],{
'zIndex':this['zIndex']+0x1
}),this['moreBtn']=ig['game']['spawnEntity'](EntityButtonMoreGames,0.5*ig['system']['width'],0.75*ig['system']['height'],{
'zIndex':this['zIndex']+0x1
}),_SETTINGS['MoreGames']['Enabled']?(this['playBtn']['setAnchoredPosition'](-(this['playBtn']['size']['x']/0x2),0.15*ig['responsive']['height'],'center-middle'),this['settingBtn']['setAnchoredPosition'](0x12c-this['moreBtn']['size']['x']/0x2,this['playBtn']['anchoredPositionY']+(this['playBtn']['size']['y']-this['settingBtn']['size']['y'])/0x2,'center-middle'),this['moreBtn']['setAnchoredPosition'](-0x12c-this['moreBtn']['size']['x']/0x2,this['playBtn']['anchoredPositionY']+(this['playBtn']['size']['y']-this['moreBtn']['size']['y'])/0x2,'center-middle')):(this['playBtn']['setAnchoredPosition'](-0x96-this['playBtn']['size']['x']/0x2,0.15*ig['responsive']['height'],'center-middle'),this['settingBtn']['setAnchoredPosition'](0x96-this['moreBtn']['size']['x']/0x2,this['playBtn']['anchoredPositionY']+(this['playBtn']['size']['y']-this['settingBtn']['size']['y'])/0x2,'center-middle')),this['titleLogo']['setScale'](0.01,0.01),this['playBtn']['setScale'](0.01,0.01),this['settingBtn']['setScale'](0.01,0.01),this['moreBtn']['setScale'](0.01,0.01),this['playBtn']['isEnabled']=!0x1,this['settingBtn']['isEnabled']=!0x1,this['moreBtn']['isEnabled']=!0x1,this['setScaleTween'](this['titleLogo'],0x1,0x1,0x0),this['setScaleTween'](this['playBtn'],0x1,0x1,0.5),this['setScaleTween'](this['settingBtn'],0x1,0x1,0x1),this['setScaleTween'](this['moreBtn'],0x1,0x1,0x1),this['buttonEnabledTimer']=new ig['Timer'](0x2);

},'setMoveTween':function(_0x47a79c,_0x4ad799,_0x37c27e,_0x283ee1,_0x876f5,_0x15220f){
null==_0x15220f&&(_0x15220f=ig['Tween']['Easing']['Back']['EaseOut']),_0x47a79c['tween']({
'anchoredPositionX':_0x4ad799,'anchoredPositionY':_0x37c27e
},_0x283ee1,{
'delay':_0x876f5,'easing':_0x15220f
})['start']();

},'setScaleTween':function(_0x1fa5df,_0x3b7bd9,_0x45a2a8,_0x1ccf6b){
_0x1fa5df['tween']({
'scale':{
'x':_0x3b7bd9,'y':_0x3b7bd9
}
},_0x45a2a8,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x1fa5df),'delay':_0x1ccf6b,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'ready':function(){
this['parent']();

},'update':function(){
this['parent'](),this['buttonEnabledTimer']&&0x0<this['buttonEnabledTimer']['delta']()&&(this['playBtn']['isEnabled']=!0x0,this['settingBtn']['isEnabled']=!0x0,this['moreBtn']['isEnabled']=!0x0,this['buttonEnabledTimer']=null);

},'showSettingPanel':function(){
this['fullscreenBtn']['isEnabled']=!0x1,this['fullscreenBtn']['enableFullscreenButton']=!0x1,this['fullscreenBtn']['hide'](),this['playBtn']['isEnabled']=!0x1,this['settingBtn']['isEnabled']=!0x1,this['moreBtn']['isEnabled']=!0x1,this['moreBtn']['hide'](),this['settingPanel']=ig['game']['spawnEntity'](EntitySettingController,0x0,0x0,{
'zIndex':this['zIndex']+0x64
}),this['settingPanel']['setParent'](this);

},'hideSettingPanel':function(){
this['fullscreenBtn']['isEnabled']=!0x0,this['fullscreenBtn']['enableFullscreenButton']=!0x0,this['fullscreenBtn']['show'](),this['playBtn']['isEnabled']=!0x0,this['settingBtn']['isEnabled']=!0x0,this['moreBtn']['isEnabled']=!0x0,this['moreBtn']['show'](),this['settingPanel']&&(this['settingPanel']['kill'](),this['settingPanel']=null);

},'startTransitionOut':function(){
ig['game']['director']['nextLevel']();

},'draw':function(){
this['parent'](),ig['system']['context']['fillStyle']='#ddf7b0',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(var _0x233642=Math['floor'](ig['responsive']['width']/this['bg']['width'])+0x1,_0x2e0fad=0x0;
_0x2e0fad<_0x233642;
_0x2e0fad++)for(var _0x54473d=Math['floor'](ig['responsive']['height']/this['bg']['height'])+0x1,_0x2a9fa3=0x0;
_0x2a9fa3<_0x54473d;
_0x2a9fa3++)this['bg']['draw'](_0x2e0fad*this['bg']['width'],_0x2a9fa3*this['bg']['height']);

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

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-continue')['requires']('game.entities.buttons.button-animated')['defines'](function(){
EntityButtonContinue=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/play-button.png',0xad,0xad),'size':{
'x':0xad,'y':0xad
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x15dec9,_0x172485,_0x2d96ce){
this['parent'](_0x15dec9,_0x172485,_0x2d96ce),this['setAnchoredPosition'](_0x15dec9-this['size']['x']/0x2,_0x172485-this['size']['y']/0x2,'middle-center'),this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){

},'clicking':function(){
this['parent']();

},'released':function(){
this['parent'](),this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,this['panelParent']['hidePanel']();

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonOK'));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.pause-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.popup-controller','game.entities.bg.panel','game.entities.bg.shadow','game.entities.buttons.button-toggle','game.entities.ui.icon-music','game.entities.ui.icon-sound','game.entities.text','game.entities.buttons.button-close','game.entities.buttons.button-home','game.entities.buttons.button-continue')['defines'](function(){
EntityPauseController=EntityPopupController['extend']({
'panelParent':null,'init':function(_0x1ef09b,_0x2b7c01,_0x4cc523){
this['parent'](_0x1ef09b,_0x2b7c01,_0x4cc523),this['spawnEntity'](EntityShadow,0x0,0x0,{

}),this['panel']=this['spawnEntity'](EntityPanel,0.5*ig['system']['width']-0x9c,0.5*ig['system']['height']-0xb6,{

}),this['title']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x64,{
'fontStyle':'jellee-roman','fontSize':0x46,'fontColor':'#fff','text':''+_STRINGS['Game']['Pause'],'zIndex':this['zIndex']+0x1
}),_0x1ef09b=ig['game']['getMusicVolume'](),_0x2b7c01=ig['game']['getSoundVolume'](),this['musicIcon']=this['spawnEntity'](EntityIconMusic,-0xc8,0x0,{
'zIndex':this['zIndex']+0x1
}),this['soundIcon']=this['spawnEntity'](EntityIconSound,-0xc8,0x96,{
'zIndex':this['zIndex']+0x1
}),this['musicToggle']=this['spawnEntity'](EntityButtonToggle,0x64,0x0,{
'state':_0x1ef09b,'onClicked':function(_0xf64620){
this['changeBGMVolume'](_0xf64620);

}['bind'](this),'controller':this,'zIndex':this['zIndex']+0x1
}),this['soundToggle']=this['spawnEntity'](EntityButtonToggle,0x64,0x96,{
'state':_0x2b7c01,'onClicked':function(_0x51310d){
this['changeSFXVolume'](_0x51310d);

}['bind'](this),'controller':this,'zIndex':this['zIndex']+0x1
}),this['homeBtn']=this['spawnEntity'](EntityButtonHome,-0x96,0x18b,{
'zIndex':this['zIndex']+0x1
}),this['buttonContinue']=this['spawnEntity'](EntityButtonContinue,0x96,0x18b,{
'zIndex':this['zIndex']+0x1,'panelParent':this
}),this['panel']['setAnchoredPosition'](this['panel']['size']['x']/0x2,-this['panel']['size']['y']/0x2,'center-middle'),this['title']['setAnchoredPosition'](0x0,-0xd7,'center-middle');

},'changeBGMVolume':function(_0x140c32){
ig['game']['setMusicVolume'](_0x140c32),console['log']('Change\x20bgm\x20:\x20'+_0x140c32);

},'changeSFXVolume':function(_0x1fb9ee){
ig['game']['setSoundVolume'](_0x1fb9ee),console['log']('Change\x20sfx\x20:\x20'+_0x1fb9ee);

},'setParent':function(_0x4f52e5){
this['panelParent']=_0x4f52e5;

},'hidePanel':function(){
this['panelParent']['hideSettingPanel'](),console['log']('resumetween');
for(var _0x4e4f2b=0x0;
_0x4e4f2b<ig['game']['getEntitiesByType'](EntitySmallCookie)['length'];
_0x4e4f2b++)ig['game']['getEntitiesByType'](EntitySmallCookie)[_0x4e4f2b]['resumeTweens']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.bg.item-shadow')['requires']('impact.entity')['defines'](function(){
EntityItemShadow=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x3c9,0x11c),'image':new ig['Image']('media/graphics/sprites/game/shadow.png'),'scaleX':0x1,'scaleY':0x1,'centerX':0x0,'centerY':0x0,'init':function(_0x4aa482,_0x2b4c57,_0x59167){
this['parent'](_0x4aa482,_0x2b4c57,_0x59167),this['setAnchoredPosition'](-this['size']['x']/0x2,_0x2b4c57-this['size']['y'],'bottom-center');

},'draw':function(){
this['parent'](),this['image']['draw'](this['pos']['x'],this['pos']['y']);

},'lerp':function(_0x8400ab,_0x16deb6,_0x34177e){
return(0x1-_0x34177e)*_0x8400ab+_0x34177e*_0x16deb6;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-pause')['requires']('game.entities.buttons.button-animated')['defines'](function(){
EntityButtonPause=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/pause-button.png',0x8a,0x89),'size':{
'x':0x8a,'y':0x89
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x2897f6,_0x262e5d,_0x49c1c1){
this['parent'](_0x2897f6,_0x262e5d,_0x49c1c1),this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){

},'clicking':function(){
this['parent']();

},'released':function(){
this['parent'](),!ig['game']['gameController']['overGoldenCookie']&&this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0;
for(var _0x19e077=0x0;
_0x19e077<ig['game']['getEntitiesByType'](EntitySmallCookie)['length'];
_0x19e077++)ig['game']['getEntitiesByType'](EntitySmallCookie)[_0x19e077]['pauseTweens']();
ig['game']['gameController']['showPausePanel']();

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonOK'));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.utility')['requires']('impact.entity')['defines'](function(){
EntityUtility=ig['Entity']['extend']({
'isPortrait':!0x1,'init':function(_0x48f410,_0x5201de,_0xed29df){
this['parent'](_0x48f410,_0x5201de,_0xed29df),ig['game']['utility']=this;

},'update':function(){
this['parent']();

},'setScaleTween':function(_0x5bda64,_0x2e77b2,_0x58bc69,_0x42976d,_0x43e75e){
_0x2e77b2=_0x5bda64['tween']({
'scale':{
'x':_0x2e77b2,'y':_0x58bc69
}
},_0x42976d,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x5bda64),'onComplete':function(){
this['tempTween']=null,0x0==this['scale']['x']&&0x0==this['scale']['y']&&this['kill']();

}['bind'](_0x5bda64),'delay':_0x43e75e,'easing':ig['Tween']['Easing']['Back']['EaseOut']
}),_0x2e77b2['start'](),_0x5bda64['tempTween']=_0x2e77b2;

},'setMoveTween':function(_0x592a54,_0x309842,_0x20aea5,_0x1cefa7,_0x243026,_0x2ab36a){
null==_0x2ab36a&&(_0x2ab36a=ig['Tween']['Easing']['Back']['EaseOut']),_0x592a54['tween']({
'anchoredPositionX':_0x309842,'anchoredPositionY':_0x20aea5
},_0x1cefa7,{
'delay':_0x243026,'easing':_0x2ab36a
})['start']();

},'setFadeTween':function(_0x1aed43,_0x48e7ed,_0x5ea622,_0x113f10,_0x241db7){
null==_0x241db7&&(_0x241db7=ig['Tween']['Easing']['Back']['EaseOut']),_0x1aed43['tween']({
'alpha':_0x48e7ed
},_0x5ea622,{
'delay':_0x113f10,'easing':_0x241db7,'onComplete':function(){
_0x1aed43['kill']();

}['bind'](this)
})['start']();

},'setFadeHide':function(_0x24e848,_0xd83861,_0x15d38f,_0x115dc9,_0x3403d9){
null==_0x3403d9&&(_0x3403d9=ig['Tween']['Easing']['Exponential']['EaseInOut']),_0x24e848['tween']({
'alpha':_0xd83861
},_0x15d38f,{
'delay':_0x115dc9,'easing':_0x3403d9,'onComplete':function(){
_0x24e848['hide']();

}['bind'](this)
})['start']();

},'getTextSize':function(_0x57ef7a){
return new Vector2(ig['system']['context']['measureText'](_0x57ef7a)['width'],this['size']['y']);

},'sentenceCase':function(_0x2b36b4){
_0x2b36b4=_0x2b36b4['toLowerCase']()['split']('\x20');
for(var _0x398a64=0x0;
_0x398a64<_0x2b36b4['length'];
_0x398a64++)_0x2b36b4[_0x398a64]=_0x2b36b4[_0x398a64][0x0]['toUpperCase']()+_0x2b36b4[_0x398a64]['slice'](0x1);
return _0x2b36b4['join']('\x20');

},'clampNumber':function(_0x1f3e96,_0x333e88,_0x241ceb){
return _0x1f3e96<=_0x333e88?_0x333e88:_0x1f3e96>=_0x241ceb?_0x241ceb:_0x1f3e96;

},'getInString':function(_0x36cbec){
if(0x0>=_0x36cbec)return _0x36cbec;
return powExp=exp=this['exponentLookup'](_0x36cbec),0x0!=exp%0x3&&(powExp-=powExp%0x3),significant=(_0x36cbec/Math['pow'](0xa,powExp))['toFixed'](0x2)['replace'](/\.?0+$/,''),annot=this['cookiesAnnotation'](exp),significant+annot;

},'exponentLookup':function(_0x16ea11){
return Math['floor'](Math['log'](_0x16ea11)/Math['log'](0xa));

},'cookiesAnnotation':function(_0x3908af){
var _0x1b3a52=['\x20','K','M','B','T'];
if(0x0>_0x3908af)return _0x1b3a52[0x0];
order=Math['floor'](_0x3908af/0x3);
if(0x5>order)return _0x1b3a52[order];
return startLeft=0x41,startRight=0x61,leftChar=startLeft+(order-0x5)/0x1a,rightChar=startRight+(order-0x5)%0x1a,String['fromCharCode'](leftChar)+String['fromCharCode'](rightChar);

},'getPriceFromExp':function(_0x1d4a24,_0x54870f){
return 0x0>=_0x54870f?_0x1d4a24:_0x1d4a24*Math['pow'](0xa,_0x54870f);

},'lerp':function(_0x3c37e2,_0x132395,_0x29fb0c){
return(0x1-_0x29fb0c)*_0x3c37e2+_0x29fb0c*_0x132395;

},'getStringTime':function(_0x13b485){
return text=Math['floor'](_0x13b485/0xe10)+'\x20'+_STRINGS['Game']['Hour']+'\x20'+Math['floor'](_0x13b485%0xe10/0x3c)+'\x20'+_STRINGS['Game']['Minute']+'\x20'+Math['floor'](_0x13b485%0x3c)+'\x20'+_STRINGS['Game']['Second'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.money-bag')['requires']('impact.entity')['defines'](function(){
EntityMoneyBag=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x7d,0xbc),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/money-bag.png',0x7d,0xbc),'centeredScale':!0x0,'isEnabled':!0x0,'isFalling':!0x1,'alpha':0x1,'scale':{
'x':0x1,'y':0x1
},'offset':{
'x':0x19,'y':0x19
},'posInit':{
'x':0x0,'y':0x0
},'init':function(_0x2d0bf4,_0x2f60d3,_0x5e966d){
this['parent'](_0x2d0bf4,_0x2f60d3,_0x5e966d),this['setAnchoredPosition'](_0x2d0bf4-this['size']['x']/0x2,_0x2f60d3-this['size']['y']/0x2,'center-middle'),this['addAnim']('idle',0x1,[0x0]),this['setScale'](0.75,0.75),ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent'](),this['currentAnim']['alpha']=this['alpha'],this['setScale'](this['scale']['x'],this['scale']['y']);

},'clicked':function(){

},'clicking':function(){

},'released':function(){
!ig['game']['gameController']['isPaused']&&!ig['game']['gameController']['overGoldenCookie']&&(this['isEnabled']&&!this['isFalling'])&&(this['controller']['clickedMoneyBag'](this['posInit']),this['isFalling']=!0x0,this['tween']({
'scale':{
'x':0.6,'y':0.6
}
},0.1,{

})['start'](),this['tween']({
'anchoredPositionY':this['target']
},0.3,{
'delay':0.1,'onComplete':function(){
this['tween']({
'alpha':0x0
},0.2,{
'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.cookie')['requires']('impact.entity','game.entities.games.utility','game.entities.games.money-bag')['defines'](function(){
EntityCookie=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'score':0x1,'bagScale':{
'x':0x1,'y':0x1
},'centeredScale':!0x0,'size':new Vector2(0x268,0x2a8),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/tree.png',0x268,0x2a8),'bagAmount':0x3,'shaking':!0x1,'savePos':[],'distance':0x113,'centerOffset':{
'x':0x0,'y':-0x64
},'init':function(_0x1f8026,_0xf071bd,_0xd4b769){
this['parent'](_0x1f8026,_0xf071bd,_0xd4b769),this['addAnim']('idle',0x1,[0x0]),this['setAnchoredPosition'](_0x1f8026-this['size']['x']/0x2,_0xf071bd-this['size']['y']/0x2,'middle-center');
for(_0x1f8026=0x0;
_0x1f8026<this['bagAmount'];
_0x1f8026++)this['addNewBag']();
this['setScale'](0x1,0x1);

},'addNewBag':function(){
var _0x2bd951=this['adjustPos']();
ig['game']['spawnEntity'](EntityMoneyBag,_0x2bd951['x'],_0x2bd951['y'],{
'zIndex':this['zIndex']+0x1,'controller':this,'target':this['size']['y']/0x2,'posInit':_0x2bd951
});

},'adjustPos':function(){
for(var _0x5c6864=this['getPos']();
this['checkDistance'](_0x5c6864);
)_0x5c6864=this['getPos']();
return this['savePos']['push'](_0x5c6864),_0x5c6864;

},'getPos':function(){
var _0x5b01b3=Math['floor'](0x168*Math['random']()),_0xa28584=Math['random']()*this['distance'];
return xPos=_0xa28584*Math['cos'](_0x5b01b3*Math['PI']/0xb4)+this['centerOffset']['x'],yPos=_0xa28584*Math['sin'](_0x5b01b3*Math['PI']/0xb4)+this['centerOffset']['y'],new Vector2(xPos,yPos);

},'checkDistance':function(_0x555d2e){
for(var _0x3fc750=0x0;
_0x3fc750<this['savePos']['length'];
_0x3fc750++)if(distance=Math['sqrt']((this['savePos'][_0x3fc750]['x']-_0x555d2e['x'])*(this['savePos'][_0x3fc750]['x']-_0x555d2e['x'])+(this['savePos'][_0x3fc750]['y']-_0x555d2e['y'])*(this['savePos'][_0x3fc750]['y']-_0x555d2e['y'])),0x7d>distance)return!0x0;
return!0x1;

},'removePos':function(_0x2c6c32){
for(var _0x24a2c4=0x0;
_0x24a2c4<this['savePos']['length'];
_0x24a2c4++)if(this['savePos'][_0x24a2c4]['x']==_0x2c6c32['x']&&this['savePos'][_0x24a2c4]['y']==_0x2c6c32['y']){
this['savePos']['splice'](_0x24a2c4,0x1);
break;

}
},'clickedMoneyBag':function(_0x6ab9a9){
ig['game']['gameController']['onCookieClicked']();
var _0x34eadd=Math['floor'](0x3*Math['random']());
0x0==_0x34eadd?ig['soundHandler']['sfxPlayer']['play']('coin1'):0x1==_0x34eadd?ig['soundHandler']['sfxPlayer']['play']('coin2'):ig['soundHandler']['sfxPlayer']['play']('coin3'),this['removePos'](_0x6ab9a9),this['addNewBag'](),this['shaking']||(this['shakeCount']=0x0,this['shaking']=!0x0,this['shakeTree']());

},'draw':function(){
this['parent']();

},'clicked':function(){

},'shakeTree':function(){
var _0x43ba20=0.1*Math['random']();
this['tween']({
'currentAnim':{
'angle':_0x43ba20
}
},0.05,{
'onComplete':function(){
var _0x1d0f38=-0.1*Math['random']();
this['tween']({
'currentAnim':{
'angle':_0x1d0f38
}
},0.05,{
'onComplete':function(){
this['shakeCount']++,0x5>this['shakeCount']?this['shakeTree']():this['tween']({
'currentAnim':{
'angle':0x0
}
},0.05,{
'onComplete':function(){
this['shaking']=!0x1;

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('impact.entity-pool')['requires']('impact.game')['defines'](function(){
ig['EntityPool']={
'pools':{

},'mixin':{
'staticInstantiate':function(_0x2d6db3,_0x27407c,_0x3f3df0){
return ig['EntityPool']['getFromPool'](this['classId'],_0x2d6db3,_0x27407c,_0x3f3df0);

},'erase':function(){
ig['EntityPool']['putInPool'](this);

}
},'enableFor':function(_0x487737){
_0x487737['inject'](this['mixin']);

},'getFromPool':function(_0x25995b,_0x3304ee,_0x391b13,_0x3586a7){
_0x25995b=this['pools'][_0x25995b];
if(!_0x25995b||!_0x25995b['length'])return null;
return _0x25995b=_0x25995b['pop'](),_0x25995b['reset'](_0x3304ee,_0x391b13,_0x3586a7),_0x25995b;

},'putInPool':function(_0x5c7fcf){
this['pools'][_0x5c7fcf['classId']]?this['pools'][_0x5c7fcf['classId']]['push'](_0x5c7fcf):this['pools'][_0x5c7fcf['classId']]=[_0x5c7fcf];

},'drainPool':function(_0x3ede5d){
delete this['pools'][_0x3ede5d];

},'drainAllPools':function(){
this['pools']={

};

}
},ig['Game']['inject']({
'loadLevel':function(_0x4bac1d){
ig['EntityPool']['drainAllPools'](),this['parent'](_0x4bac1d);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.score-fx')['requires']('impact.entity-pool')['defines'](function(){
EntityScoreFX=EntityText['extend']({
'type':ig['Entity']['TYPE']['NONE'],'zIndex':0x1388,'centeredScale':!0x0,'fontStyle':'jellee-roman','fontSize':0x32,'text':'0','name':'fx','alpha':0x1,'zIndex':0x1f5,'init':function(_0x3222e5,_0x8eb42f,_0x69934c){
this['parent'](_0x3222e5,_0x8eb42f,_0x69934c),this['alpha']=0x1,this['fontColor']='#ffe181',this['outlineColor']='#4c3d25',this['lineWidth']=0x5,this['outline']=!0x0,this['zIndex']=0x1f5,ig['game']['sortEntitiesDeferred']();

},'showFX':function(_0x42dd86,_0x57dbad){
this['fontSize']=null==_0x57dbad?0x28:_0x57dbad,this['text']='+'+_0x42dd86,yOffset=ig['system']['height']-ig['system']['height']/0x2-0x118,this['setAnchoredPosition'](Math['floor'](0xc8*Math['random']()-0x64),Math['floor'](0xc8*Math['random']()-0x64),'center-middle'),this['zIndex']=0x1f5,ig['game']['utility']['setMoveTween'](this,this['anchoredPositionX'],this['anchoredPositionY']-yOffset,0x1,0x0,ig['Tween']['Easing']['Exponential']['EaseInOut']),ig['game']['utility']['setFadeTween'](this,0.1,0x1,0x0,ig['Tween']['Easing']['Exponential']['EaseInOut']);

},'showGoldenFX':function(_0x41decd,_0x2bdfa9,_0x587e7a){
this['fontSize']=0x3c,this['setAnchoredPosition'](_0x2bdfa9,_0x587e7a,'center-middle'),this['text']='+'+_0x41decd,ig['game']['utility']['setMoveTween'](this,this['anchoredPositionX'],this['anchoredPositionY']-0xfa,0x1,0x0,ig['Tween']['Easing']['Exponential']['EaseInOut']),ig['game']['utility']['setFadeTween'](this,0.1,0x1,0x0,ig['Tween']['Easing']['Exponential']['EaseInOut']);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'removeFX':function(){
console['log']('Kill\x20text\x20fx'),this['kill']();

}
}),ig['EntityPool']['enableFor'](EntityScoreFX);

}),ig['baked']=!0x0,ig['module']('game.entities.games.combo-frame')['requires']('impact.entity')['defines'](function(){
EntityComboFrame=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x23f,0x3d),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/multiplier-bar.png',0x23f,0x3d),'fillBar':new ig['Image']('media/graphics/sprites/game/multiplier-fill.png'),'controller':null,'fillGap':null,'init':function(_0x2a8542,_0x46498b,_0x50b732){
this['parent'](_0x2a8542,_0x46498b,_0x50b732),this['setAnchoredPosition'](_0x2a8542-this['size']['x']/0x2,_0x46498b-this['size']['y']/0x2,'top-center'),this['addAnim']('idle',0x1,[0x0]),this['fillGap']=new Vector2((this['size']['x']-this['fillBar']['width'])/0x2,(this['size']['y']-this['fillBar']['height'])/0x2),ig['game']['sortEntitiesDeferred']();

},'draw':function(){
var _0x5825d0=ig['system']['context'];
_0x5825d0['globalAlpha']=0.75,this['parent'](),_0x5825d0['globalAlpha']=0x1,0x0<this['controller']['comboPercentage']&&(this['fillBar']['draw'](this['pos']['x']+this['fillGap']['x'],this['pos']['y']+this['fillGap']['y'],0x0,0x0,this['fillBar']['width']*this['controller']['comboPercentage'],this['fillBar']['height']),_0x5825d0['font']='25px\x20jellee-roman',_0x5825d0['fillStyle']='#fff',_0x5825d0['textAlign']='center',_0x5825d0['textBaseline']='middle',_0x5825d0['fillText'](this['controller']['comboMultiplier']+_STRINGS['Game']['Combo'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.button-shop')['requires']('game.entities.buttons.button-animated','game.entities.text')['defines'](function(){
EntityButtonShop=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'index':0x0,'panelParent':null,'locked':!0x1,'size':new Vector2(0x87,0x49),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/shop-buy-btn.png',0x87,0x49),'init':function(_0x1fc106,_0x90b40b,_0x42b92e){
this['parent'](_0x1fc106,_0x90b40b,_0x42b92e),this['addAnim']('idle',0x1,[0x0]),this['setAnchoredPosition'](_0x1fc106-this['size']['x']/0x2,_0x90b40b-this['size']['y'],'bottom-center'),this['textPrice']=ig['game']['utility']['getInString'](this['price'],0x0);

},'setPrice':function(_0x45a746){
this['textPrice']=ig['game']['utility']['getInString'](_0x45a746,0x0);

},'setParent':function(_0x1d2b6c,_0x5925cb){
this['panelParent']=_0x1d2b6c,this['locked']=_0x5925cb,this['renderButtonView']();

},'renderButtonView':function(){
this['currentAnim']['alpha']=ig['game']['sessionData']['cookies']>=this['panelParent']['currentPrice']?0x1:0.5;

},'clicked':function(){

},'clicking':function(){
this['isEnabled']&&(!this['locked']||ig['game']['sessionData']['cookies']>=this['panelParent']['currentPrice'])&&this['parent']();

},'released':function(){
if(!ig['game']['gameController']['overGoldenCookie']&&this['isEnabled']&&(!this['locked']||ig['game']['sessionData']['cookies']>=this['panelParent']['currentPrice']))this['parent'](),this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,this['panelParent']['onBuyClicked']();

}['bind'](this),0x64);

},'draw':function(){
this['parent']();
var _0x57fed6=ig['system']['context'];
_0x57fed6['font']=Math['floor'](0x1e*this['scale']['x'])+'px\x20jellee-roman',_0x57fed6['fillStyle']='#fff',_0x57fed6['textAlign']='center',_0x57fed6['textBaseline']='middle',_0x57fed6['fillText']('$'+this['textPrice'],this['pos']['x']+this['size']['x']/this['scale']['x']/0x2,this['pos']['y']+this['size']['y']/this['scale']['y']/0x2);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.bg.item-panel')['requires']('impact.entity')['defines'](function(){
EntityItemPanel=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x368,0x2f5),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/item-panel.png',0x368,0x2f5),'centeredScale':!0x0,'center':null,'fillScale':null,'init':function(_0x28232b,_0x55acae,_0x552ea5){
this['parent'](_0x28232b,_0x55acae,_0x552ea5),this['addAnim']('idle',0x1,[0x0]),this['setAnchoredPosition'](_0x28232b-this['size']['x']/0x2,_0x55acae-this['size']['y']/0x2,'center-middle');

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.shop-image')['requires']('impact.entity')['defines'](function(){
EntityShopImage=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'size':new Vector2(0x118,0xbe),'init':function(_0x1001d9,_0x3f896d,_0x26138a){
this['parent'](_0x1001d9,_0x3f896d,_0x26138a);

},'setImage':function(_0x2facfc){
this['animSheet']=new ig['AnimationSheet']('media/graphics/sprites/game/icon-'+_0x2facfc+'.png',0x118,0xbe),this['addAnim']('idle',0x1,[0x0]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.item-count-box')['requires']('impact.entity')['defines'](function(){
EntityItemCountBox=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'size':new Vector2(0x67,0x66),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/item-count.png',0x67,0x66),'init':function(_0xe3c073,_0x15f38b,_0x4fb9ae){
this['parent'](_0xe3c073,_0x15f38b,_0x4fb9ae),this['addAnim']('idle',0x1,[0x0]);

},'setText':function(_0x210bd0){
this['text']=_0x210bd0;

},'draw':function(){
this['parent']();
var _0x3b8c23=ig['system']['context'];
_0x3b8c23['font']='35px\x20jellee-roman',_0x3b8c23['fillStyle']='#fff',_0x3b8c23['textAlign']='center',_0x3b8c23['textBaseline']='middle',_0x3b8c23['fillText'](_STRINGS['Game']['Lvl'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2-0x19),_0x3b8c23['fillText'](this['text'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2+0x19);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.shop-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.popup-controller','game.entities.bg.item-panel','game.entities.bg.shadow','game.entities.text','game.entities.buttons.button-close','game.entities.games.shop-image','game.entities.games.item-count-box')['defines'](function(){
EntityShopController=EntityPopupController['extend']({
'titleText':null,'itemImage':null,'buildingClass':null,'countBox':null,'numberOwnedText':null,'descLine1Text':null,'descLine2Text':null,'descLine3Text':null,'multiplierText':null,'mulitplierNextText':null,'multiplierReqText':null,'id':0x0,'panel':new ig['Image']('media/graphics/sprites/game/item-panel.png'),'buildingImages':[new ig['Image']('media/graphics/sprites/game/popup-sunlight-icon.png'),new ig['Image']('media/graphics/sprites/game/popup-wateringcan-icon.png'),new ig['Image']('media/graphics/sprites/game/popup-fertilizer-icon.png'),new ig['Image']('media/graphics/sprites/game/popup-fruit-icon.png'),new ig['Image']('media/graphics/sprites/game/popup-research-icon.png')],'init':function(_0x1a6d75,_0x3d21c1,_0x47fc48){
this['parent'](_0x1a6d75,_0x3d21c1,_0x47fc48),this['icon']=this['buildingImages'][this['id']],this['spawnEntity'](EntityShadow,0x0,0x0,{
'zIndex':this['zIndex']-0x1
}),this['titleText']=_STRINGS['Game']['BuildingName'][this['buildingClass']['buildingIndex']]['toUpperCase'](),this['descLine1Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x1e,'fontColor':'#3d5c01','text':'Test','zIndex':this['zIndex']+0x1
}),this['descLine2Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x28,'fontColor':'#578900','text':'Test','zIndex':this['zIndex']+0x1
}),this['descLine3Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x1e,'fontColor':'#3d5c01','text':'Test','zIndex':this['zIndex']+0x1
}),this['multiplierText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x1e,'fontColor':'#3d5c01','text':'Test','zIndex':this['zIndex']+0x1
}),this['mulitplierNextText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x1e,'fontColor':'#3d5c01','text':'Test','zIndex':this['zIndex']+0x1
}),this['multiplierReqText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x1e,'fontColor':'#3d5c01','text':'Test','zIndex':this['zIndex']+0x1
}),this['closeBtn']=this['spawnEntity'](EntityButtonClose,this['panel']['width']/0x2,-this['panel']['height']/0x2,{
'zIndex':this['zIndex']+0x1
}),this['closeBtn']['setParent'](this),this['countBox']=this['spawnEntity'](EntityItemCountBox,0.5*ig['system']['width']-0x1a,0.5*ig['system']['height']+0x64,{
'zIndex':this['zIndex']+0x1
}),this['countBox']['setAnchoredPosition'](-0x12c-this['countBox']['size']['x']/0x2,-0xaf-this['countBox']['size']['y']/0x2,'center-middle'),this['descLine1Text']['setAnchoredPosition'](0x0,0x14,'center-middle'),this['descLine2Text']['setAnchoredPosition'](0x0,this['descLine1Text']['anchoredPositionY']+0x14+this['descLine2Text']['fontSize'],'center-middle'),this['descLine3Text']['setAnchoredPosition'](0x0,this['descLine2Text']['anchoredPositionY']+0x1e+this['descLine3Text']['fontSize'],'center-middle'),this['multiplierText']['setAnchoredPosition'](0x0,this['descLine3Text']['anchoredPositionY']+0x14+this['multiplierText']['fontSize'],'center-middle'),this['mulitplierNextText']['setAnchoredPosition'](0x0,this['multiplierText']['anchoredPositionY']+0x1e+this['mulitplierNextText']['fontSize'],'center-middle'),this['multiplierReqText']['setAnchoredPosition'](0x0,this['mulitplierNextText']['anchoredPositionY']+0x14+this['multiplierReqText']['fontSize'],'center-middle'),this['setDesc'](),ig['game']['sortEntitiesDeferred']();

},'draw':function(){
this['parent']();
var _0x463137=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
this['panel']['draw'](_0x463137['x']-this['panel']['width']/0x2,_0x463137['y']-this['panel']['height']/0x2);
var _0x1dc634=ig['system']['context'];
_0x1dc634['font']='75px\x20jellee-roman',_0x1dc634['fillStyle']='#fff',_0x1dc634['textAlign']='center',_0x1dc634['fillText'](this['titleText'],_0x463137['x'],_0x463137['y']-0x12c),this['icon']['draw'](_0x463137['x']-this['icon']['width']/0x2,_0x463137['y']-0xdc);

},'hidePanel':function(){
this['kill'](),ig['game']['gameController']['enabledButtons'](),this['buildingClass']['onCloseShop']();

},'setBuildingClass':function(_0x3a2cb0){
this['buildingClass']=_0x3a2cb0,console['log']('Number\x20owned\x20:\x20'+ig['game']['sessionData']['numberOwned'][this['buildingClass']['buildingIndex']]),this['countBox']['setText'](ig['game']['sessionData']['numberOwned'][this['buildingClass']['buildingIndex']]),this['setDesc'](),ig['game']['sessionData']['levelUpgrade'][this['buildingClass']['buildingIndex']]>=this['buildingClass']['upgradeData']['length']-0x1&&this['multiplierReqText']['kill']();

},'setDesc':function(){
this['titleText']['text']=_STRINGS['Game']['BuildingName'][this['buildingClass']['buildingIndex']]['toUpperCase'](),this['countBox']['setText'](ig['game']['sessionData']['numberOwned'][this['buildingClass']['buildingIndex']]),this['descLine1Text']['text']=ig['game']['utility']['sentenceCase'](ig['game']['sessionData']['numberOwned'][this['buildingClass']['buildingIndex']]+'\x20'+_STRINGS['Game']['BuildingName'][this['buildingClass']['buildingIndex']]+_STRINGS['Game']['Producing']),this['descLine2Text']['text']='$\x20'+ig['game']['utility']['getInString'](this['buildingClass']['getCPS'](),0x1)+'\x20'+_STRINGS['Game']['PerSecond']['toUpperCase'](),this['descLine3Text']['text']=_STRINGS['Game']['Each']['toUpperCase']()+this['buildingClass']['buildingData']['BaseCPS']+'\x20'+_STRINGS['Game']['PerSecond']['toUpperCase'](),this['multiplierText']['text']=_STRINGS['Game']['CurrentMultiplier']+'\x20'+this['buildingClass']['currentMultiplier'],this['mulitplierNextText']['text']=_STRINGS['Game']['NextLevel']+'\x20'+(ig['game']['sessionData']['levelUpgrade'][this['buildingClass']['buildingIndex']]+0x1),this['multiplierReqText']['text']=_STRINGS['Game']['Requirement']+'\x20'+this['buildingClass']['getUpgradeData']()['Req']+'\x20'+ig['game']['utility']['sentenceCase'](_STRINGS['Game']['BuildingName'][this['buildingClass']['buildingIndex']]),ig['game']['sessionData']['levelUpgrade'][this['buildingClass']['buildingIndex']]>=this['buildingClass']['upgradeData']['length']-0x1&&this['multiplierReqText']['kill']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.building')['requires']('impact.entity','game.entities.games.button-shop','game.entities.controllers.shop-controller','game.entities.text','game.entities.buttons.button-animated')['defines'](function(){
EntityBuilding=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'shopBtn':null,'buildingPriceTxt':null,'shopPanel':null,'itemCountBox':null,'itemCountText':null,'currentMultiplier':0x1,'buildingData':null,'upgradeData':null,'buildingIndex':0x0,'currentPrice':0x0,'buyMultiplier':0x1,'size':new Vector2(0x87,0x87),'init':function(_0x43b0fa,_0x2739be,_0x2e7675){
this['parent'](_0x43b0fa,_0x2739be,_0x2e7675),this['setAnchoredPosition'](_0x43b0fa-this['size']['x']/0x2,_0x2739be,'bottom-center'),this['shopBtn']=ig['game']['spawnEntity'](EntityButtonShop,this['anchoredPositionX']+this['size']['x']/0x2,-0x19,{
'zIndex':this['zIndex']+0x1
}),this['itemCountText']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x19,'fontColor':'#fff','textAlign':'center','outline':!0x0,'outlineColor':'#744c47','text':0x0,'zIndex':this['zIndex']+0x1
}),this['itemCountText']['setAnchoredPosition'](this['anchoredPositionX']+this['size']['x']/0x2,this['anchoredPositionY']-0x28,'bottom-center');

},'setResponsive':function(){

},'onShopClicked':function(){
this['shopPanel']=ig['game']['spawnEntity'](EntityShopController,0x0,0x0,{
'id':this['index'],'buildingClass':this,'zIndex':this['zIndex']+0x64
}),ig['game']['gameController']['disableButtons']();

},'hideShopPanel':function(){
this['shopPanel']&&(this['shopPanel']['kill'](),this['shopPanel']=null);

},'updateNumberOwned':function(){
ig['game']['sessionData']['numberOwned'][this['buildingIndex']]+=this['buyMultiplier'],ig['game']['gameController']['addScore'](-this['currentPrice']),this['itemCountText']['text']=_STRINGS['Game']['Lvl']+'\x20'+ig['game']['utility']['getInString'](ig['game']['sessionData']['numberOwned'][this['buildingIndex']],0x0),ig['game']['gameController']['updatePerSecond'](),ig['game']['gameController']['buyMultiplierBtn']['refreshMultiplier'](),this['checkUpgrade']();

},'getBasePrice':function(){
return ig['game']['utility']['clampNumber'](this['buildingData']['BaseCost']*Math['pow'](1.1,ig['game']['sessionData']['numberOwned'][this['buildingIndex']]),0x9,Number['MAX_VALUE']);

},'getCumulativePrice':function(_0x391708){
_0x391708=Math['pow'](1.15,_0x391708+ig['game']['sessionData']['numberOwned'][this['buildingIndex']]);
var _0x4622bf=Math['pow'](1.15,ig['game']['sessionData']['numberOwned'][this['buildingIndex']]);
return ig['game']['utility']['clampNumber'](this['buildingData']['BaseCost']*(_0x391708-_0x4622bf)/0.15);

},'getCPS':function(){
return ig['game']['sessionData']['numberOwned'][this['buildingIndex']]*this['buildingData']['BaseCPS']*this['currentMultiplier'];

},'upgradeAvailable':function(){
return ig['game']['sessionData']['levelUpgrade'][this['buildingIndex']]<this['upgradeData']['length']&&ig['game']['sessionData']['numberOwned'][this['buildingIndex']]>=this['upgradeData'][ig['game']['sessionData']['levelUpgrade'][this['buildingIndex']]]['Req']?!0x0:!0x1;

},'calculateMultiplier':function(){
this['currentMultiplier']=Math['pow'](0x2,ig['game']['sessionData']['levelUpgrade'][this['buildingIndex']]);

},'onBuyClicked':function(){
this['updateNumberOwned'](),ig['game']['gameController']['upgradeMaxBuyMultiplier'](),ig['soundHandler']['sfxPlayer']['play']('buttonBuy');

},'onCloseShop':function(){

},'checkUpgrade':function(){
this['upgradeAvailable']()&&ig['game']['gameController']['showUpgradeItem'](this);

},'getUpgradeData':function(){
return this['upgradeData'][ig['game']['sessionData']['levelUpgrade'][this['buildingIndex']]];

},'getPriceUpgrade':function(){
return ig['game']['utility']['getPriceFromExp'](this['getUpgradeData']()['Price'],this['getUpgradeData']()['Exp']);

},'updateBuyMultiplier':function(_0x3778ba){
-0x1==_0x3778ba&&(_0x3778ba=ig['game']['sessionData']['cookies']*(1.15-0x1)/(this['buildingData']['BaseCost']*Math['pow'](1.15,ig['game']['sessionData']['numberOwned'][this['buildingIndex']]))+0x1,_0x3778ba=Math['floor'](Math['log'](_0x3778ba)/Math['log'](0xa)/(Math['log'](1.15)/Math['log'](0xa))),0x0>=_0x3778ba&&(_0x3778ba=0x1)),this['buyMultiplier']=_0x3778ba,this['currentPrice']=this['getCumulativePrice'](_0x3778ba),this['shopBtn']['setPrice'](this['currentPrice']),this['shopBtn']['renderButtonView']();

},'upgradeBuilding':function(){
ig['game']['sessionData']['levelUpgrade'][this['buildingIndex']]+=0x1,this['calculateMultiplier'](),ig['game']['gameController']['updatePerSecond'](),ig['game']['gameController']['upgradeMaxBuyMultiplier'](),this['checkUpgrade']();

},'draw':function(){
this['parent']();

},'clicked':function(){

},'clicking':function(){
this['parent']();

},'released':function(){
this['parent'](),!ig['game']['gameController']['overGoldenCookie']&&this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,this['onShopClicked']();

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonOK'));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.building-tapper')['requires']('game.entities.games.building')['defines'](function(){
EntityBuildingTapper=EntityBuilding['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/shop-tapper.png',0x2c,0x2a),'icon':new ig['Image']('media/graphics/sprites/game/sunlight-icon-shop.png'),'index':0x0,'previousOwned':0x0,'init':function(_0x2e56cd,_0x1e894f,_0x176b3e){
this['parent'](_0x2e56cd,_0x1e894f,_0x176b3e),this['buildingIndex']=0x0,this['buildingData']=ig['buildingdb']['Building0'],this['upgradeData']=ig['upgradedb']['Building0'],this['shopBtn']['setParent'](this,!0x0),this['setResponsive'](),this['itemCountText']['text']=_STRINGS['Game']['Lvl']+'\x20'+ig['game']['sessionData']['numberOwned'][this['buildingIndex']],this['calculateMultiplier'](),this['checkUpgrade']();

},'onBuyClicked':function(){
this['parent'](),this['showtapperFX']();

},'showtapperFX':function(){
ig['game']['gameController']['addTapper'](this['previousOwned']),this['previousOwned']=ig['game']['sessionData']['numberOwned'][this['buildingIndex']];

},'draw':function(){
this['parent'](),this['icon']['draw'](this['pos']['x']+(this['size']['x']-this['icon']['width'])/0x2,this['pos']['y']+(0.75*this['size']['y']-this['icon']['height'])/0x2);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.building-grandma')['requires']('game.entities.games.building')['defines'](function(){
EntityBuildingGrandma=EntityBuilding['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/shop-grandma.png',0x30,0x2b),'icon':new ig['Image']('media/graphics/sprites/game/wateringcan-icon.png'),'index':0x1,'init':function(_0xeb1893,_0x49bc01,_0x2a1b27){
this['parent'](_0xeb1893,_0x49bc01,_0x2a1b27),this['buildingIndex']=0x1,this['buildingData']=ig['buildingdb']['Building1'],this['upgradeData']=ig['upgradedb']['Building1'],this['shopBtn']['setParent'](this,!0x0),this['setResponsive'](),this['itemCountText']['text']=_STRINGS['Game']['Lvl']+'\x20'+ig['game']['sessionData']['numberOwned'][this['buildingIndex']],this['calculateMultiplier'](),this['checkUpgrade']();

},'draw':function(){
this['parent'](),this['icon']['draw'](this['pos']['x']+(this['size']['x']-this['icon']['width'])/0x2,this['pos']['y']+(0.75*this['size']['y']-this['icon']['height'])/0x2);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.building-farm')['requires']('game.entities.games.building')['defines'](function(){
EntityBuildingFarm=EntityBuilding['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/shop-farm.png',0x26,0x2e),'icon':new ig['Image']('media/graphics/sprites/game/fertilizer-icon.png'),'index':0x2,'init':function(_0x12f179,_0x304541,_0xc700b7){
this['parent'](_0x12f179,_0x304541,_0xc700b7),this['buildingIndex']=0x2,this['buildingData']=ig['buildingdb']['Building2'],this['upgradeData']=ig['upgradedb']['Building2'],this['shopBtn']['setParent'](this,!0x0),this['setResponsive'](),this['itemCountText']['text']=_STRINGS['Game']['Lvl']+'\x20'+ig['game']['sessionData']['numberOwned'][this['buildingIndex']],this['calculateMultiplier'](),this['checkUpgrade']();

},'draw':function(){
this['parent'](),this['icon']['draw'](this['pos']['x']+(this['size']['x']-this['icon']['width'])/0x2,this['pos']['y']+(0.75*this['size']['y']-this['icon']['height'])/0x2);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.building-factory')['requires']('game.entities.games.building')['defines'](function(){
EntityBuildingFactory=EntityBuilding['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/shop-factory.png',0x2b,0x31),'icon':new ig['Image']('media/graphics/sprites/game/research-icon.png'),'index':0x4,'init':function(_0x437955,_0x386125,_0x502f07){
this['parent'](_0x437955,_0x386125,_0x502f07),this['buildingIndex']=0x4,this['buildingData']=ig['buildingdb']['Building4'],this['upgradeData']=ig['upgradedb']['Building4'],this['shopBtn']['setParent'](this,!0x0),this['setResponsive'](),this['itemCountText']['text']=_STRINGS['Game']['Lvl']+'\x20'+ig['game']['sessionData']['numberOwned'][this['buildingIndex']],this['calculateMultiplier'](),this['checkUpgrade']();

},'draw':function(){
this['parent'](),this['icon']['draw'](this['pos']['x']+(this['size']['x']-this['icon']['width'])/0x2,this['pos']['y']+(0.75*this['size']['y']-this['icon']['height'])/0x2);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.building-bakery')['requires']('game.entities.games.building')['defines'](function(){
EntityBuildingBakery=EntityBuilding['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/shop-bakery.png',0x23,0x2c),'icon':new ig['Image']('media/graphics/sprites/game/fruit-icon.png'),'centeredScale':!0x0,'index':0x3,'init':function(_0x2b601d,_0x261454,_0x32b43c){
this['buildingIndex']=0x3,this['buildingData']=ig['buildingdb']['Building3'],this['upgradeData']=ig['upgradedb']['Building3'],this['parent'](_0x2b601d,_0x261454,_0x32b43c),this['shopBtn']['setParent'](this,!0x0),this['setResponsive'](),this['itemCountText']['text']=_STRINGS['Game']['Lvl']+'\x20'+ig['game']['sessionData']['numberOwned'][this['buildingIndex']],this['calculateMultiplier'](),this['checkUpgrade']();

},'draw':function(){
this['parent'](),this['icon']['draw'](this['pos']['x']+(this['size']['x']-this['icon']['width'])/0x2,this['pos']['y']+(0.75*this['size']['y']-this['icon']['height'])/0x2);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.finger-icon')['requires']('impact.entity')['defines'](function(){
EntityFingerIcon=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x62,0x60),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/floating-tap.png',0x2d,0x2c),'init':function(_0x1e9eb6,_0x4787d5,_0x5c9551){
this['parent'](_0x1e9eb6,_0x4787d5,_0x5c9551),this['addAnim']('idle',0x1,[0x0]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.tapper-fx')['requires']('impact.entity','game.entities.games.finger-icon')['defines'](function(){
EntityTapperFX=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'tapperArray':[],'currentAngle':0x0,'timeAnimate':0x0,'currentIndex':0x0,'yOffset':0x0,'xOffset':0x0,'centerOffset':{
'x':0x0,'y':-0x7d
},'radius':0x136,'init':function(_0x5937cf,_0x3ba72c,_0x1ebd06){
this['parent'](_0x5937cf,_0x3ba72c,_0x1ebd06),this['xOffset']=this['radius']+0xa,this['yOffset']=this['radius']+0xa;

},'addTapper':function(_0x359a83){
var _0x4140c2=this['tapperArray']['length'];
_0x359a83>0x24-_0x4140c2&&(_0x359a83=0x24-_0x4140c2);
for(i=0x0;
i<_0x359a83;
i++)_0x4140c2=ig['game']['spawnEntity'](EntityFingerIcon,0.5*ig['system']['width']-(this['radius']+0xa)+this['centerOffset']['x'],0.5*ig['system']['height']-(this['radius']+0xa)+this['centerOffset']['y'],{
'zIndex':this['zIndex']
}),this['tapperArray']['push'](_0x4140c2);
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent'](),ig['game']['gameController']['isPaused']||(this['currentAngle']+=0.1,this['moveTapper']());

},'moveTapper':function(){
length=this['tapperArray']['length'];
for(i=0x0;
i<length;
i++)angle=this['currentAngle']+0xa*i,i==this['currentIndex']?(xPos=this['xOffset']*Math['cos'](angle*Math['PI']/0xb4)+this['centerOffset']['x'],yPos=this['yOffset']*Math['sin'](angle*Math['PI']/0xb4)+this['centerOffset']['y']):(xPos=(this['radius']+0xa)*Math['cos'](angle*Math['PI']/0xb4)+this['centerOffset']['x'],yPos=(this['radius']+0xa)*Math['sin'](angle*Math['PI']/0xb4)+this['centerOffset']['y']),this['tapperArray'][i]['setAnchoredPosition'](xPos-0x8,yPos-0xc,'center-middle'),this['tapperArray'][i]['currentAnim']['angle']=(angle-0x5a)*Math['PI']/0xb4;
this['timeAnimate']+=ig['system']['tick'],0x1<=this['timeAnimate']&&(this['timeAnimate']=0x0,0x0<this['tapperArray']['length']&&(this['tweenOffset'](),this['currentIndex']+=0x1,this['currentIndex']>=this['tapperArray']['length']&&(this['currentIndex']=0x0)));

},'tweenOffset':function(){
this['tween']({
'xOffset':this['radius'],'yOffset':this['radius']
},0.5,{
'delay':0x0,'easing':ig['Tween']['Easing']['Exponential']['EaseInOut']
})['start'](),this['tween']({
'xOffset':this['radius']+0xa,'yOffset':this['radius']+0xa
},0.5,{
'delay':0.5,'easing':ig['Tween']['Easing']['Exponential']['EaseInOut']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.small-cookie')['requires']('impact.entity','impact.entity-pool')['defines'](function(){
EntitySmallCookie=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x5e,0x5d),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/coins.png',0x5e,0x5d),'alpha':0x1,'visible':!0x1,'init':function(_0x4df8f4,_0xc23f5b,_0x500e83){
this['parent'](_0x4df8f4,_0xc23f5b,_0x500e83),this['addAnim']('idle',0x1,[0x0]);

},'setAlpha':function(_0x84862e){
this['alpha']=_0x84862e,this['setAnchoredPosition'](Math['random']()*ig['system']['width']-ig['system']['width']/0x2-0x32,-0x64,'top-center'),_0x84862e=0x4b0*Math['random']()+0x190,ig['game']['utility']['setMoveTween'](this,this['anchoredPositionX'],this['anchoredPositionY']+_0x84862e,0xa,0x0,ig['Tween']['Easing']['Linear']['EaseNone']),ig['game']['utility']['setFadeHide'](this,0.01,0xa,0x0,ig['Tween']['Easing']['Exponential']['EaseInOut']),this['visible']=!0x0;

},'setGift':function(_0x372688,_0x24a0ac){
this['alpha']=0x1,this['setAnchoredPosition'](_0x372688,_0x24a0ac,'center-middle');
var _0x513f67=ig['system']['width']-this['anchoredPositionX'],_0x84ec7e=ig['system']['height']-this['anchoredPositionY'],_0x513f67=Math['sqrt'](_0x513f67*_0x513f67+_0x84ec7e*_0x84ec7e),_0x84ec7e=0x168*Math['random']();
xPos=_0x513f67*Math['cos'](_0x84ec7e*Math['PI']/0xb4),yPos=_0x513f67*Math['sin'](_0x84ec7e*Math['PI']/0xb4),ig['game']['utility']['setMoveTween'](this,xPos,yPos,0x5,0x0),ig['game']['utility']['setFadeHide'](this,0.01,0x2,0x0,ig['Tween']['Easing']['Exponential']['EaseInOut']),this['visible']=!0x0;

},'draw':function(){
this['parent'](),this['currentAnim']['alpha']=this['alpha'];

},'hide':function(){
this['setAnchoredPosition'](0x0,-0xc8,'top-center'),this['visible']=!0x1;

}
}),ig['EntityPool']['enableFor'](EntitySmallCookie);

}),ig['baked']=!0x0,ig['module']('game.entities.games.cookie-fx')['requires']('impact.entity','game.entities.games.small-cookie')['defines'](function(){
EntityCookieFX=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'cookiesArray':[],'cookiesEffect':[],'generateTimeGap':0.1,'timeCount':0x0,'currentIndex':0x0,'init':function(_0x19aa2c,_0x99b8e7,_0xd2eb9d){
this['parent'](_0x19aa2c,_0x99b8e7,_0xd2eb9d),this['preWarmCookies']();

},'preWarmCookies':function(){
for(i=0x0;
0x64>i;
i++){
var _0x3b4d9a=ig['game']['spawnEntity'](EntitySmallCookie,-0x64,-0x64,{
'zIndex':this['zIndex']
});
this['cookiesArray']['push'](_0x3b4d9a);

}
},'showCookies':function(_0x38fab0){
for(i=0x0;
i<_0x38fab0;
i++)this['cookiesEffect']['length']<this['cookiesArray']['length']&&this['cookiesEffect']['push'](0x0);

},'update':function(){
this['parent'](),!ig['game']['gameController']['inTutorial']&&!ig['game']['gameController']['isPaused']&&(this['timeCount']+=ig['system']['tick'],this['timeCount']>=this['generateTimeGap']&&(this['timeCount']=0x0,0x0<this['cookiesEffect']['length']&&(this['showCookie'](),this['cookiesEffect']['shift']())));

},'showCookie':function(){
this['cookiesArray'][this['currentIndex']]['visible']||(this['cookiesArray'][this['currentIndex']]['setAlpha'](0.5),this['currentIndex']++,this['currentIndex']>=this['cookiesArray']['length']&&(this['currentIndex']=0x0));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.golden-cookie')['requires']('impact.entity','game.entities.games.score-fx','game.entities.games.small-cookie')['defines'](function(){
EntityGoldenCookie=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x7d,0xbc),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/money-bag.png',0x7d,0xbc),'centeredScale':!0x0,'smallCookieArray':[],'manager':null,'isMoving':!0x1,'duration':0xf,'currentDuration':0x0,'speed':0.75,'alpha':0x1,'currentAngle':0x0,'distance':0x0,'targetDistance':0x0,'angleMovement':0x0,'cookieMoveAngle':0x0,'changeTargetDuration':0x0,'goldenTimeMin':0x3c,'goldenTimeMax':0xb4,'init':function(_0x3189d2,_0x465e05,_0x537e96){
this['parent'](_0x3189d2,_0x465e05,_0x537e96),this['addAnim']('idle',0x1,[0x0]),this['preWarmSmallCookies'](),ig['game']['sortEntitiesDeferred']();

},'moveCookie':function(_0x26d210){
this['hide'](),this['isEnabled']=!0x0,this['manager']=_0x26d210,this['currentDuration']=0x0,this['setNewPosition'](),this['isMoving']=!0x0,this['alpha']=0x1;

},'update':function(){
this['parent']();
if(!ig['game']['gameController']['inTutorial']&&!ig['game']['gameController']['isPaused']&&!(!0x1==this['isEnabled']||ig['game']['gameController']['buttonsDisabled'])&&this['isMoving'])this['currentDuration']+=ig['system']['tick'],this['cookieMoveAngle']+=this['angleMovement'],this['animateGoldenCookie'](),this['currentDuration']>=this['changeTargetDuration']&&(this['setNewPosition'](),ig['game']['gameController']['tutorialManager']['checkGoldenTutorial']()),this['currentDuration']>=this['duration']&&(this['isMoving']=!0x1,ig['game']['utility']['setFadeHide'](this,0x0,1.5,0x0));

},'animateGoldenCookie':function(){
this['distance']=ig['game']['utility']['lerp'](this['distance'],this['targetDistance'],this['speed']*ig['system']['tick']),xPos=this['distance']*Math['cos'](this['cookieMoveAngle']*Math['PI']/0xb4),yPos=this['distance']*Math['sin'](this['cookieMoveAngle']*Math['PI']/0xb4),this['setAnchoredPosition'](xPos-this['size']['x']/this['scale']['x']/0x2,yPos-this['size']['y']/this['scale']['y']/0x2,'center-middle'),0x32>=Math['abs'](this['distance']-this['targetDistance'])&&ig['game']['gameController']['tutorialManager']['checkGoldenTutorial']();

},'setNewPosition':function(){
var _0x4bad31=this['anchoredPositionX']+this['size']['x']/this['scale']['x']/0x2,_0x1645d4=this['anchoredPositionY']+this['size']['y']/this['scale']['y']/0x2;
this['distance']=Math['sqrt'](_0x4bad31*_0x4bad31+_0x1645d4*_0x1645d4),this['targetDistance']=0x96*Math['random']()+0x64,this['angleMovement']=Math['random']()-0.5,this['changeTargetDuration']=Math['random']()*this['duration']-this['currentDuration']+this['currentDuration'];

},'getGiftScore':function(){
percentage=Math['floor'](0xf*Math['random']()+0xf),giftScore=percentage*ig['game']['gameController']['perSecond'],this['showEffect'](giftScore,percentage);

},'preWarmSmallCookies':function(){
for(i=0x0;
i<this['goldenTimeMax'];
i++){
var _0x4d5eda=ig['game']['spawnEntity'](EntitySmallCookie,-0x64,-0x64,{
'zIndex':this['zIndex']
});
this['smallCookieArray']['push'](_0x4d5eda);

}
},'showFX':function(_0x1a2f18,_0x4e0253){
for(i=0x0;
i<_0x4e0253;
i++)this['smallCookieArray'][i]['setGift'](this['anchoredPositionX'],this['anchoredPositionY']);
ig['game']['spawnEntity'](EntityScoreFX,0x0,0x0,{

})['showGoldenFX'](ig['game']['utility']['getInString'](_0x1a2f18,0x1),this['anchoredPositionX'],this['anchoredPositionY']);

},'clicked':function(){
this['isEnabled']&&(score=this['getGiftScore'](),ig['soundHandler']['sfxPlayer']['play']('moneybag'));

},'showEffect':function(_0x5bd7c0,_0x2d9ba9){
this['showFX'](_0x5bd7c0,_0x2d9ba9),this['manager']['destroyGoldenCookie'](_0x5bd7c0);

},'clicking':function(){

},'released':function(){
setTimeout(function(){
ig['game']['gameController']['overGoldenCookie']=!0x1;

}['bind'](this),0x64);

},'over':function(){
this['isEnabled']&&(ig['game']['gameController']['overGoldenCookie']=!0x0);

},'leave':function(){
setTimeout(function(){
ig['game']['gameController']['overGoldenCookie']=!0x1;

}['bind'](this),0x64);

},'hide':function(){
this['setAnchoredPosition'](-ig['system']['width']-0xc8,-ig['system']['height']-0xc8,'top-left'),this['currentAngle']=0x0,this['isMoving']=!0x1;

},'draw':function(){
this['parent'](),this['currentAnim']['alpha']=this['alpha'],this['currentAnim']['angle']=this['currentAngle'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.button-generic')['requires']('game.entities.buttons.button-animated')['defines'](function(){
EntityButtonGeneric=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'index':0x0,'panelParent':null,'text':null,'size':new Vector2(0xe4,0x54),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/generic-btn.png',0xe4,0x54),'init':function(_0x494722,_0x410b2b,_0xd277da){
this['parent'](_0x494722,_0x410b2b,_0xd277da),this['addAnim']('idle',0x1,[0x0]);

},'setParent':function(_0x340017){
this['panelParent']=_0x340017;

},'clicked':function(){

},'clicking':function(){
this['parent']();

},'renderButtonView':function(){

},'released':function(){
this['parent'](),!ig['game']['gameController']['overGoldenCookie']&&this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,this['panelParent']['onGenericBtnClick']();

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonOK'));

},'draw':function(){
this['parent']();
var _0x2b5628=ig['system']['context'];
_0x2b5628['font']=Math['floor'](0x28*this['scale']['x'])+'px\x20jellee-roman',_0x2b5628['fillStyle']='#fff',_0x2b5628['textAlign']='center',_0x2b5628['textBaseline']='middle',_0x2b5628['fillText'](this['text'],this['pos']['x']+this['size']['x']/this['scale']['x']/0x2,this['pos']['y']+this['size']['y']/this['scale']['y']/0x2);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.offline-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.popup-controller','game.entities.bg.item-panel','game.entities.bg.shadow','game.entities.text','game.entities.games.button-generic')['defines'](function(){
EntityOfflineController=EntityPopupController['extend']({
'titleText':null,'okBtn':null,'okText':null,'descLine1Text':null,'timeText':null,'descLine2Text':null,'earningText':null,'earning':0x0,'timeGap':0x0,'panel':new ig['Image']('media/graphics/sprites/game/offline-panel.png'),'init':function(_0x42d2f2,_0x2454ed,_0x3f453b){
this['parent'](_0x42d2f2,_0x2454ed,_0x3f453b),this['spawnEntity'](EntityShadow,0x0,0x0,{
'zIndex':this['zIndex']-0x1
}),this['titleText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x46,'fontColor':'#578900','text':_STRINGS['Game']['Offline'],'zIndex':this['zIndex']+0x1
}),this['descLine1Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x23,'fontColor':'#3d5c01','text':'Test','zIndex':this['zIndex']+0x1
}),this['timeText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x2d,'fontColor':'#578900','text':'Test','zIndex':this['zIndex']+0x1
}),this['descLine2Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x23,'fontColor':'#3d5c01','text':'Test','zIndex':this['zIndex']+0x1
}),this['earningText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x2d,'fontColor':'#578900','text':'Test','zIndex':this['zIndex']+0x1
}),this['okBtn']=this['spawnEntity'](EntityButtonGeneric,0.5*ig['system']['width']-0x1a,0.5*ig['system']['height']+0x1e,{
'zIndex':this['zIndex']+0x1,'text':_STRINGS['Game']['OkayBtn']
}),this['okBtn']['setParent'](this,0x1),this['titleText']['setAnchoredPosition'](0x0,-0x113,'center-middle'),this['okBtn']['setAnchoredPosition'](-(this['okBtn']['size']['x']/this['okBtn']['scale']['x']/0x2),0xd7,'center-middle'),this['descLine1Text']['setAnchoredPosition'](0x0,-0x78,'center-middle'),this['timeText']['setAnchoredPosition'](0x0,-0x3c,'center-middle'),this['descLine2Text']['setAnchoredPosition'](0x0,0x14,'center-middle'),this['earningText']['setAnchoredPosition'](0x0,0x50,'center-middle'),ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();

},'onGenericBtnClick':function(){
this['hidePanel']();

},'hidePanel':function(){
this['kill'](),ig['game']['gameController']['offlinePanel']=null,ig['game']['gameController']['enabledButtons']();

},'showEarning':function(_0x3d0d2e,_0x48fd0a){
this['timeGap']=_0x48fd0a,this['earning']=_0x3d0d2e,this['setDesc']();

},'setDesc':function(){
this['descLine1Text']['text']=_STRINGS['Game']['OfflineDesc'],this['timeText']['text']=ig['game']['utility']['getStringTime'](this['timeGap']),this['descLine2Text']['text']=_STRINGS['Game']['EarnedDesc'],this['earningText']['text']='$\x20'+ig['game']['utility']['getInString'](this['earning'],0x1)+'\x20'+_STRINGS['Game']['Score']['toUpperCase']();

},'draw':function(){
this['parent']();
var _0x4fd9d2=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
this['panel']['draw'](_0x4fd9d2['x']-this['panel']['width']/0x2,_0x4fd9d2['y']-this['panel']['height']/0x2);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.buy-multiplier')['requires']('game.entities.buttons.button-animated','game.entities.text')['defines'](function(){
EntityBuyMultiplier=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'zIndex':0x3e8,'index':0x0,'panelParent':null,'multiplierArray':[0x1,0xa,0x64,-0x1],'multiplierText':['1x','10x','100x','MAX'],'indexMultiplier':0x0,'buttonText':null,'size':new Vector2(0xe4,0x54),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/generic-btn.png',0xe4,0x54),'init':function(_0x59fab4,_0x4645ac,_0x51a7e0){
this['zIndex']=0x258,this['parent'](_0x59fab4,_0x4645ac,_0x51a7e0),this['addAnim']('idle',0x1,[0x0]),this['setAnchoredPosition'](0x15e-this['size']['x']/0x2,-0x190,'bottom-center'),this['refreshMultiplier']();

},'renderTextMultiplier':function(){
this['buttonText']=_STRINGS['Game']['Buy']+'\x20'+this['multiplierText'][this['indexMultiplier']];

},'refreshMultiplier':function(){
ig['game']['gameController']['changeBuyMultiplier'](this['multiplierArray'][this['indexMultiplier']]),this['renderTextMultiplier'](),console['log']('Refresh\x20multiplier\x20:\x20'+this['multiplierArray'][this['indexMultiplier']]);

},'setParent':function(_0x70346b){
this['panelParent']=_0x70346b;

},'clicked':function(){

},'clicking':function(){
ig['game']['gameController']['isPaused']||this['parent']();

},'renderButtonView':function(){

},'released':function(){
ig['game']['gameController']['isPaused']||(this['parent'](),!ig['game']['gameController']['overGoldenCookie']&&this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,this['indexMultiplier']+=0x1,this['indexMultiplier']>=this['multiplierArray']['length']&&(this['indexMultiplier']=0x0),this['refreshMultiplier']();

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonOK')));

},'draw':function(){
this['parent']();
var _0x43b90c=ig['system']['context'];
_0x43b90c['font']=Math['floor'](0x28*this['scale']['x'])+'px\x20jellee-roman',_0x43b90c['fillStyle']='#fff',_0x43b90c['textAlign']='center',_0x43b90c['textBaseline']='middle',_0x43b90c['fillText'](this['buttonText'],this['pos']['x']+this['size']['x']/this['scale']['x']/0x2,this['pos']['y']+this['size']['y']/this['scale']['y']/0x2);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.building-icon')['requires']('impact.entity')['defines'](function(){
EntityBuildingIcon=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'size':new Vector2(0x4b,0x4b),'images':[new ig['Image']('media/graphics/sprites/game/sunlight-icon-shop.png'),new ig['Image']('media/graphics/sprites/game/wateringcan-icon.png'),new ig['Image']('media/graphics/sprites/game/fertilizer-icon.png'),new ig['Image']('media/graphics/sprites/game/fruit-icon.png'),new ig['Image']('media/graphics/sprites/game/research-icon.png')],'image':null,'init':function(_0x42d0b9,_0x312d74,_0x580a6f){
this['parent'](_0x42d0b9,_0x312d74,_0x580a6f);

},'setImage':function(_0x35b355){
this['image']=this['images'][_0x35b355];

},'draw':function(){
this['parent'](),ig['responsive']['drawScaledImage'](this['image'],this['pos']['x']+0x2d,this['pos']['y']+this['image']['height']/0x2,0.8,0.8,0.5,0.5);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.upgrade-item')['requires']('impact.entity','game.entities.games.button-shop','game.entities.text','game.entities.games.building-icon')['defines'](function(){
EntityUpgradeItem=EntityPopupController['extend']({
'centeredScale':!0x0,'size':new Vector2(0x179,0x83),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/upgrade-box.png',0x179,0x83),'images':[new ig['Image']('media/graphics/sprites/game/sunlight-icon-shop.png'),new ig['Image']('media/graphics/sprites/game/wateringcan-icon.png'),new ig['Image']('media/graphics/sprites/game/fertilizer-icon.png'),new ig['Image']('media/graphics/sprites/game/fruit-icon.png'),new ig['Image']('media/graphics/sprites/game/research-icon.png')],'buttonbuy':null,'currentPrice':0x0,'upgrademanager':null,'buildingData':null,'animDuration':0.3,'currentIndex':0x0,'textUpgrade':null,'init':function(_0x28cf51,_0x3ff743,_0x42e4df){
this['parent'](_0x28cf51,_0x3ff743,_0x42e4df),this['addAnim']('idle',0x1,[0x0]),this['icon']=this['images'][this['buildingData']['buildingIndex']],this['title']=new ig['Textwrapper'](0x12,'jellee-roman'),this['textUpgrade']=_STRINGS['Game']['BuildingName'][this['buildingData']['buildingIndex']]+'\x20'+_STRINGS['Game']['Upgrade'],this['currentPrice']=this['buildingData']['getPriceUpgrade'](),console['log']('Current\x20price\x20:\x20'+this['currentPrice']),this['buttonbuy']=this['spawnEntity'](EntityButtonShop,0.5*ig['system']['width']-0x1a,0.5*ig['system']['height']+0x1e,{
'zIndex':this['zIndex']+0x1,'price':this['currentPrice']
}),this['buttonbuy']['setParent'](this,!0x1),this['buttonbuy']['renderButtonView']();

},'setData':function(){
this['currentPrice']=this['buildingData']['getPriceUpgrade'](),this['buttonbuy']['renderButtonView']();

},'setPosition':function(_0x5b3205,_0x430236){
this['currentIndex']=_0x5b3205,this['setAnchoredPosition'](-this['size']['x'],(this['size']['y']+0xa)*_0x5b3205+_0x430236,'top-left'),this['buttonbuy']['setAnchoredPosition'](this['anchoredPositionX']+this['size']['x']/0x2-0xa,this['anchoredPositionY']+0x2d,'top-left'),this['showAnim']();

},'onBuyClicked':function(){
this['upgrademanager']['onShowUpgradePanel'](this['currentIndex']),ig['soundHandler']['sfxPlayer']['play']('buttonOK');

},'onUpgradeAnimation':function(){
this['hideAnim'](),setTimeout(function(){
this['upgrademanager']['onRemoveItem'](this['currentIndex']);

}['bind'](this),0x3e8*this['animDuration']);

},'hideAnim':function(){
ig['game']['utility']['setMoveTween'](this,this['anchoredPositionX']-this['size']['x'],this['anchoredPositionY'],this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseOut']),ig['game']['utility']['setMoveTween'](this['buttonbuy'],this['buttonbuy']['anchoredPositionX']-this['size']['x'],this['buttonbuy']['anchoredPositionY'],this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseOut']);

},'showAnim':function(){
ig['game']['utility']['setMoveTween'](this,this['anchoredPositionX']+this['size']['x'],this['anchoredPositionY'],this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseInOut']),ig['game']['utility']['setMoveTween'](this['buttonbuy'],this['buttonbuy']['anchoredPositionX']+this['size']['x'],this['buttonbuy']['anchoredPositionY'],this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseInOut']);

},'repositionAnim':function(_0x35af17,_0x2ecacd){
this['currentIndex']!=_0x35af17&&(this['currentIndex']=_0x35af17,gap=this['anchoredPositionY']-((this['size']['y']+0xa)*this['currentIndex']+_0x2ecacd),ig['game']['utility']['setMoveTween'](this,this['anchoredPositionX'],this['anchoredPositionY']-gap,this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseInOut']),ig['game']['utility']['setMoveTween'](this['buttonbuy'],this['buttonbuy']['anchoredPositionX'],this['buttonbuy']['anchoredPositionY']-gap,this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseInOut']));

},'draw':function(){
this['parent'](),ig['responsive']['drawScaledImage'](this['icon'],this['pos']['x']+0x55,this['pos']['y']+this['icon']['height']/0x2,0.8,0.8,0.5,0.5);
var _0x20f5e5=this['title']['wrapText'](this['textUpgrade'],0xfa);
this['title']['drawTextList'](_0x20f5e5,this['pos']['x']+0xfa,this['pos']['y']+0x19);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.button-buy')['requires']('game.entities.buttons.button-animated')['defines'](function(){
EntityButtonBuy=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'zIndex':0x3e8,'index':0x0,'panelParent':null,'buyCount':0x0,'size':new Vector2(0xfc,0x76),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/item-buy-btn.png',0xfc,0x76),'init':function(_0x3e901a,_0x5b352e,_0x5c7340){
this['parent'](_0x3e901a,_0x5b352e,_0x5c7340),this['addAnim']('idle',0x1,[0x0]),this['setAnchoredPosition'](_0x3e901a-this['size']['x']/0x2,_0x5b352e-this['size']['y']/0x2,'center-middle'),this['textPrice']=ig['game']['utility']['getInString'](this['price'],0x0);

},'setParent':function(_0x4cfe41,_0x480829){
this['panelParent']=_0x4cfe41,this['buyCount']=_0x480829;

},'clicked':function(){

},'clicking':function(){
this['isEnabled']&&ig['game']['sessionData']['cookies']>=this['panelParent']['basePrice']*this['buyCount']&&this['parent']();

},'renderButtonView':function(){
this['currentAnim']['alpha']=ig['game']['sessionData']['cookies']>=this['panelParent']['basePrice']*this['buyCount']?0x1:0.5;

},'released':function(){
this['isEnabled']&&ig['game']['sessionData']['cookies']>=this['panelParent']['basePrice']*this['buyCount']&&(this['parent'](),this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,this['panelParent']['onBuyClicked'](this['buyCount']);

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonBuy'));

},'draw':function(){
this['parent']();
var _0x87f13e=ig['system']['context'];
_0x87f13e['font']=Math['floor'](0x32*this['scale']['x'])+'px\x20jellee-roman',_0x87f13e['fillStyle']='#fff',_0x87f13e['textAlign']='center',_0x87f13e['textBaseline']='middle',_0x87f13e['fillText']('$'+this['textPrice'],this['pos']['x']+this['size']['x']/this['scale']['x']/0x2,this['pos']['y']+this['size']['y']/this['scale']['y']/0x2);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.upgrade-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.popup-controller','game.entities.bg.item-panel','game.entities.bg.shadow','game.entities.text','game.entities.buttons.button-close','game.entities.games.shop-image','game.entities.games.button-buy','game.entities.games.item-count-box')['defines'](function(){
EntityUpgradeController=EntityPopupController['extend']({
'titleText':null,'itemImage':null,'basePrice':0x0,'buyBtn':null,'buyPriceText':null,'buildingClass':null,'countBox':null,'levelText':null,'descLine1Text':null,'descLine2Text':null,'descLine3Text':null,'panelParent':null,'buildingIndex':0x0,'panel':new ig['Image']('media/graphics/sprites/game/item-panel.png'),'buildingImages':[new ig['Image']('media/graphics/sprites/game/popup-sunlight-icon.png'),new ig['Image']('media/graphics/sprites/game/popup-wateringcan-icon.png'),new ig['Image']('media/graphics/sprites/game/popup-fertilizer-icon.png'),new ig['Image']('media/graphics/sprites/game/popup-fruit-icon.png'),new ig['Image']('media/graphics/sprites/game/popup-research-icon.png')],'init':function(_0x1e9593,_0xc9b5ea,_0x587bc9){
this['parent'](_0x1e9593,_0xc9b5ea,_0x587bc9),this['spawnEntity'](EntityShadow,0x0,0x0,{
'zIndex':this['zIndex']-0x1
}),this['icon']=this['buildingImages'][this['id']],this['titleText']=_STRINGS['Game']['BuildingName'][this['buildingClass']['buildingIndex']]['toUpperCase'](),this['basePrice']=ig['game']['utility']['getPriceFromExp'](this['buildingClass']['getUpgradeData']()['Price'],this['buildingClass']['getUpgradeData']()['Exp']),this['descLine1Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x28,'fontColor':'#3d5c01','text':'Test','zIndex':this['zIndex']+0x1
}),this['descLine2Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x1e,'fontColor':'#3d5c01','text':'Test','zIndex':this['zIndex']+0x1
}),this['descLine3Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x1e,'fontColor':'#3d5c01','text':'Test','zIndex':this['zIndex']+0x1
}),this['closeBtn']=this['spawnEntity'](EntityButtonClose,this['panel']['width']/0x2,-this['panel']['height']/0x2,{
'zIndex':this['zIndex']+0x1
}),this['closeBtn']['setParent'](this),this['buyBtn']=this['spawnEntity'](EntityButtonBuy,0x0,0x118,{
'zIndex':this['zIndex']+0x1,'price':this['basePrice']
}),this['buyBtn']['setParent'](this,0x1),this['renderButtonsView'](),this['countBox']=this['spawnEntity'](EntityItemCountBox,0.5*ig['system']['width']-0x1a,0.5*ig['system']['height']+0x64,{
'zIndex':this['zIndex']+0x1
}),this['countBox']['setAnchoredPosition'](-0x12c-this['countBox']['size']['x']/0x2,-0xaf-this['countBox']['size']['y']/0x2,'center-middle'),this['countBox']['setText'](ig['game']['sessionData']['numberOwned'][this['buildingClass']['buildingIndex']]),this['setDesc'](),this['descLine1Text']['setAnchoredPosition'](0x0,0x28,'center-middle'),this['descLine2Text']['setAnchoredPosition'](0x0,0x5a,'center-middle'),this['descLine3Text']['setAnchoredPosition'](0x0,0x87,'center-middle'),ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x2b0111=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
this['panel']['draw'](_0x2b0111['x']-this['panel']['width']/0x2,_0x2b0111['y']-this['panel']['height']/0x2);
var _0xe6e494=ig['system']['context'];
_0xe6e494['font']='75px\x20jellee-roman',_0xe6e494['fillStyle']='#fff',_0xe6e494['textAlign']='center',_0xe6e494['fillText'](this['titleText'],_0x2b0111['x'],_0x2b0111['y']-0x12c),this['icon']['draw'](_0x2b0111['x']-this['icon']['width']/0x2,_0x2b0111['y']-0xdc);

},'hidePanel':function(){
this['kill'](),ig['game']['gameController']['enabledButtons']();

},'setBuildingClass':function(_0x1285f2,_0x24c698,_0x548ed3){
console['log']('Set\x20building\x20class\x20upgrade\x20panel'),this['panelParent']=_0x24c698,this['buildingIndex']=_0x548ed3,this['buildingClass']=_0x1285f2,this['levelText']['text']=ig['game']['sessionData']['levelUpgrade'][this['buildingClass']['buildingIndex']]+0x1,this['changeTitle'](),this['setPrice'](),this['setDesc'](),ig['game']['sessionData']['levelUpgrade'][this['buildingClass']['buildingIndex']]>=this['buildingClass']['upgradeData']['length']-0x1&&this['descLine3Text']['kill']();

},'changeTitle':function(){

},'setPrice':function(){
this['basePrice']=ig['game']['utility']['getPriceFromExp'](this['buildingClass']['getUpgradeData']()['Price'],this['buildingClass']['getUpgradeData']()['Exp']),this['renderButtonsView']();

},'onBuyClicked':function(_0x1badac){
ig['game']['sessionData']['cookies']>=this['basePrice']*_0x1badac&&(ig['game']['gameController']['addScore'](-this['basePrice']*_0x1badac),this['panelParent']['onUpgradeConfirmed'](this['id']),this['buildingClass']['upgradeBuilding'](),ig['game']['gameController']['enabledButtons'](),this['kill']());

},'renderButtonsView':function(){
this['buyBtn']['renderButtonView']();

},'setDesc':function(){
this['icon']=this['buildingImages'][this['buildingClass']['buildingIndex']],this['descLine1Text']['text']=_STRINGS['Game']['UpgradeDesc'][this['buildingClass']['buildingIndex']],this['descLine2Text']['text']=_STRINGS['Game']['CurrentMultiplier']+'\x20'+this['buildingClass']['currentMultiplier'],this['descLine3Text']['text']=_STRINGS['Game']['NextMultiplier']+'\x20'+0x2*this['buildingClass']['currentMultiplier'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.upgrade-manager')['requires']('impact.entity','game.entities.games.upgrade-item','game.entities.controllers.upgrade-controller')['defines'](function(){
EntityUpgradeManager=ig['Entity']['extend']({
'centeredScale':!0x0,'upgradeArray':[],'buildingArray':[],'yDistance':0xc8,'upgradePanel':null,'init':function(_0x457e4c,_0x3e9c15,_0x537e98){
this['parent'](_0x457e4c,_0x3e9c15,_0x537e98);

},'createUpgradeItem':function(_0x25d9e7){
if(!this['buildingArray']['includes'](_0x25d9e7)){
var _0x3245d3=ig['game']['spawnEntity'](EntityUpgradeItem,0x0,0x0,{
'zIndex':this['zIndex']+0x2,'upgrademanager':this,'buildingData':_0x25d9e7
});
this['upgradeArray']['push'](_0x3245d3),this['buildingArray']['push'](_0x25d9e7),ig['game']['sortEntitiesDeferred'](),_0x3245d3['setPosition'](this['upgradeArray']['length']-0x1,this['yDistance']),ig['game']['gameController']['tutorialManager']['checkUpgradeTutorial']();

}
},'onShowUpgradePanel':function(_0x277ba0){
this['upgradePanel']=ig['game']['spawnEntity'](EntityUpgradeController,0x0,0x0,{
'id':_0x277ba0,'buildingClass':this['buildingArray'][_0x277ba0],'panelParent':this,'zIndex':this['zIndex']+0x64
}),ig['game']['gameController']['disableButtons']();

},'onUpgradeConfirmed':function(_0x4986ce){
this['buildingArray']['splice'](_0x4986ce,0x1),this['upgradeArray'][_0x4986ce]['onUpgradeAnimation']();

},'onRemoveItem':function(_0x36e512){
this['upgradeArray'][_0x36e512]['kill'](),this['upgradeArray']['splice'](_0x36e512,0x1);
for(i=0x0;
i<this['upgradeArray']['length'];
i++)this['upgradeArray'][i]['repositionAnim'](i,this['yDistance']);

},'disableButtons':function(){
for(i=0x0;
i<this['upgradeArray']['length'];
i++)this['upgradeArray'][i]['buttonbuy']['isEnabled']=!0x1;

},'enableButtons':function(){
for(i=0x0;
i<this['upgradeArray']['length'];
i++)this['upgradeArray'][i]['buttonbuy']['isEnabled']=!0x0;

},'renderButtonViews':function(){
for(i=0x0;
i<this['upgradeArray']['length'];
i++)this['upgradeArray'][i]['buttonbuy']['renderButtonView']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-screen')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonScreen=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'size':{
'x':0x0,'y':0x0
},'panelParent':null,'init':function(_0x396c97,_0x220b54,_0x523306){
this['parent'](_0x396c97,_0x220b54,_0x523306),this['size']=new Vector2(ig['system']['width'],ig['system']['height']);

},'setParent':function(_0x491e3f){
this['panelParent']=_0x491e3f;

},'clicked':function(){

},'clicking':function(){

},'released':function(){
this['panelParent']['onClickScreen']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.tutorial.tutorial-tap')['requires']('impact.entity','game.entities.text','game.entities.buttons.button-screen')['defines'](function(){
EntityTutorialTap=EntityPopupController['extend']({
'panelParent':null,'lineWidth':0x5,'lineColor':'#fff','tutorialText':null,'buttonScreen':null,'delay':1.5,'canKill':!0x1,'zIndex':0x3e8,'blinkDelay':0.2,'lineAlpha':0.5,'init':function(){
this['tutorialText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x1e,'fontColor':'#fff','textBaseline':'middle','text':''+_STRINGS['Game']['TutorialTap']
}),this['buttonScreen']=this['spawnEntity'](EntityButtonScreen,0x0,0x0,{

}),this['buttonScreen']['setParent'](this),this['tutorialText']['setAnchoredPosition'](0x0,-0xfa,'center-middle'),this['tutorialText']['zIndex']=0x3ea;

},'setParent':function(_0x49659a){
this['panelParent']=_0x49659a,ig['game']['gameController']['cookie']['isEnabled']=!0x0;

},'onClickScreen':function(){
this['canKill']&&(ig['game']['sessionData']['tutorialTap']=!0x0,ig['game']['saveAll'](),this['panelParent']['hideTutorial'](),this['kill']());

},'draw':function(){
this['parent'](),dt=ig['system']['tick'],this['delay']-=dt,0x0>=this['delay']&&(this['canKill']=!0x0),this['blinkDelay']-=dt,0x0>=this['blinkDelay']&&(this['blinkDelay']=0.2,this['lineAlpha']=0x1==this['lineAlpha']?0.5:0x1),this['drawLine'](),this['drawBlackShadow']();

},'drawLine':function(){
ctx=ig['system']['context'],ctx['save'](),ctx['lineWidth']=this['lineWidth'],ctx['strokeStyle']=this['lineColor'],ctx['globalAlpha']=this['lineAlpha'],position=new Vector2(ig['game']['gameController']['cookie']['savePos'][0x0]['x'],ig['game']['gameController']['cookie']['savePos'][0x0]['y']),size=new Vector2(0xc8,0xc8),ctx['strokeRect'](ig['responsive']['width']/0x2+position['x']-size['x']/0x2,ig['responsive']['height']/0x2+position['y']-size['y']/0x2,size['x'],size['y']),ctx['globalAlpha']=0x1,ctx['restore']();

},'drawBlackShadow':function(){
ctx=ig['system']['context'],ctx['save'](),size=new Vector2(1.5*this['tutorialText']['getSize']()['x'],this['tutorialText']['getSize']()['y']+0x14),position=new Vector2(0.5*ig['system']['width']-size['x']/0x2,0.5*ig['system']['height']+this['tutorialText']['anchoredPositionY']+0xa-size['y']/0x2),ctx['globalAlpha']=0.4,ctx['fillStyle']='black',ctx['fillRect'](position['x'],position['y'],size['x'],size['y']+0x28),ctx['globalAlpha']=0x1,ctx['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.tutorial.tutorial-combo')['requires']('impact.entity','game.entities.text','game.entities.buttons.button-screen')['defines'](function(){
EntityTutorialCombo=EntityPopupController['extend']({
'panelParent':null,'lineWidth':0x5,'lineColor':'#fff','tutorialText':null,'tutorialText2':null,'buttonScreen':null,'delay':1.5,'canKill':!0x1,'zIndex':0x3e8,'blinkDelay':0.2,'lineAlpha':0.5,'init':function(){
this['tutorialText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x1e,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialCombo'][0x0]
}),this['tutorialText2']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x1e,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialCombo'][0x1]
}),this['buttonScreen']=this['spawnEntity'](EntityButtonScreen,0x0,0x0,{

}),this['buttonScreen']['setParent'](this),this['tutorialText']['setAnchoredPosition'](0x0,-0xfa,'center-middle'),this['tutorialText2']['setAnchoredPosition'](0x0,-0xc8,'center-middle'),this['zIndex']=0x3e8,this['tutorialText']['zIndex']=0x3ea,ig['game']['sortEntitiesDeferred']();

},'setParent':function(_0x599fbf){
this['panelParent']=_0x599fbf,ig['game']['gameController']['cookie']['isEnabled']=!0x0;

},'onClickScreen':function(){
this['canKill']&&(ig['game']['sessionData']['tutorialCombo']=!0x0,ig['game']['saveAll'](),this['panelParent']['hideTutorial'](),this['kill']());

},'draw':function(){
if(null==ig['game']['gameController']['comboFrame'])this['onClickScreen']();
else this['parent'](),dt=ig['system']['tick'],this['delay']-=dt,0x0>=this['delay']&&(this['canKill']=!0x0),this['blinkDelay']-=dt,0x0>=this['blinkDelay']&&(this['blinkDelay']=0.2,this['lineAlpha']=0x1==this['lineAlpha']?0.5:0x1),this['drawLine'](),this['drawBlackShadow']();

},'drawLine':function(){
ctx=ig['system']['context'],ctx['save'](),ctx['lineWidth']=this['lineWidth'],ctx['strokeStyle']=this['lineColor'],ctx['globalAlpha']=this['lineAlpha'],position=new Vector2(ig['game']['gameController']['comboFrame']['anchoredPositionX'],ig['game']['gameController']['comboFrame']['anchoredPositionY']),size=new Vector2(1.1*ig['game']['gameController']['comboFrame']['size']['x']*ig['game']['gameController']['comboFrame']['scale']['x'],1.3*ig['game']['gameController']['comboFrame']['size']['y']*ig['game']['gameController']['comboFrame']['scale']['y']),ctx['strokeRect'](0.5*ig['system']['width']-size['x']/0x2,position['y']-size['y']/0x4,size['x'],size['y']),ctx['globalAlpha']=0x1,ctx['restore']();

},'drawBlackShadow':function(){
ctx=ig['system']['context'],ctx['save'](),xSize=this['tutorialText']['getSize']()['x']>this['tutorialText2']['getSize']()['x']?this['tutorialText']['getSize']()['x']:this['tutorialText2']['getSize']()['x'],size=new Vector2(1.5*xSize,2.5*this['tutorialText']['getSize']()['y']),gap=(this['tutorialText']['anchoredPositionY']+this['tutorialText2']['anchoredPositionY'])/0x2,position=new Vector2(0.5*ig['system']['width']-size['x']/0x2,0.5*ig['system']['height']+0xa+gap-size['y']/0x2),ctx['globalAlpha']=0.4,ctx['fillStyle']='black',ctx['fillRect'](position['x'],position['y'],size['x'],size['y']+0x28),ctx['globalAlpha']=0x1,ctx['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.tutorial.tutorial-buy')['requires']('impact.entity','game.entities.text','game.entities.buttons.button-screen')['defines'](function(){
EntityTutorialBuy=EntityPopupController['extend']({
'panelParent':null,'lineWidth':0x5,'lineColor':'#fff','tutorialText':null,'tutorialText2':null,'buttonScreen':null,'delay':1.5,'canKill':!0x1,'zIndex':0x3e8,'blinkDelay':0.2,'lineAlpha':0.5,'init':function(){
this['tutorialText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x1e,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialBuy'][0x0]
}),this['tutorialText2']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x1e,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialBuy'][0x1]
}),this['buttonScreen']=this['spawnEntity'](EntityButtonScreen,0x0,0x0,{

}),this['buttonScreen']['setParent'](this),this['tutorialText']['setAnchoredPosition'](0x0,-0xfa,'center-middle'),this['tutorialText2']['setAnchoredPosition'](0x0,-0xc8,'center-middle'),this['zIndex']=0x3e8,this['tutorialText']['zIndex']=0x3ea,ig['game']['sortEntitiesDeferred']();

},'setParent':function(_0x369a04){
this['panelParent']=_0x369a04,ig['game']['gameController']['cookie']['isEnabled']=!0x0;

},'onClickScreen':function(){
this['canKill']&&(ig['game']['sessionData']['tutorialBuy']=!0x0,ig['game']['saveAll'](),this['panelParent']['hideTutorial'](),this['kill']());

},'draw':function(){
this['parent'](),dt=ig['system']['tick'],this['delay']-=dt,0x0>=this['delay']&&(this['canKill']=!0x0),this['blinkDelay']-=dt,0x0>=this['blinkDelay']&&(this['blinkDelay']=0.2,this['lineAlpha']=0x1==this['lineAlpha']?0.5:0x1),this['drawLine'](),this['drawBlackShadow']();

},'drawLine':function(){
ctx=ig['system']['context'],ctx['save'](),ctx['lineWidth']=this['lineWidth'],ctx['strokeStyle']=this['lineColor'],ctx['globalAlpha']=this['lineAlpha'],position=new Vector2(ig['game']['gameController']['tapperBtn']['anchoredPositionX']+0x23,ig['game']['gameController']['tapperBtn']['anchoredPositionY']+0xa),size=new Vector2(ig['game']['gameController']['tapperBtn']['size']['x'],ig['game']['gameController']['tapperBtn']['size']['y']),ctx['strokeRect'](0.5*ig['system']['width']+position['x']-ig['game']['gameController']['tapperBtn']['size']['x']/0x4,ig['system']['height']+position['y']-ig['game']['gameController']['tapperBtn']['size']['x']/0x4,size['x'],size['y']),ctx['globalAlpha']=0x1,ctx['restore']();

},'drawBlackShadow':function(){
ctx=ig['system']['context'],ctx['save'](),xSize=this['tutorialText']['getSize']()['x']>this['tutorialText2']['getSize']()['x']?this['tutorialText']['getSize']()['x']:this['tutorialText2']['getSize']()['x'],size=new Vector2(1.5*xSize,2.5*this['tutorialText']['getSize']()['y']),gap=(this['tutorialText']['anchoredPositionY']+this['tutorialText2']['anchoredPositionY'])/0x2,position=new Vector2(0.5*ig['system']['width']-size['x']/0x2,0.5*ig['system']['height']+0xa+gap-size['y']/0x2),ctx['globalAlpha']=0.3,ctx['fillStyle']='black',ctx['fillRect'](position['x'],position['y'],size['x'],size['y']+0x28),ctx['globalAlpha']=0x1,ctx['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.tutorial.tutorial-upgrade')['requires']('impact.entity','game.entities.text','game.entities.buttons.button-screen')['defines'](function(){
EntityTutorialUpgrade=EntityPopupController['extend']({
'panelParent':null,'lineWidth':0x5,'lineColor':'#fff','tutorialText':null,'tutorialText2':null,'buttonScreen':null,'delay':1.5,'canKill':!0x1,'zIndex':0x3e8,'blinkDelay':0.2,'lineAlpha':0.5,'init':function(){
this['tutorialText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x1e,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialUpgrade'][0x0]
}),this['tutorialText2']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x1e,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialUpgrade'][0x1]
}),this['buttonScreen']=this['spawnEntity'](EntityButtonScreen,0x0,0x0,{

}),this['buttonScreen']['setParent'](this),this['tutorialText']['setAnchoredPosition'](0x0,-0x96,'center-middle'),this['tutorialText2']['setAnchoredPosition'](0x0,-0x64,'center-middle'),this['zIndex']=0x3e8,this['tutorialText']['zIndex']=0x3ea;

},'setParent':function(_0x23d603){
this['panelParent']=_0x23d603,ig['game']['gameController']['cookie']['isEnabled']=!0x0;

},'onClickScreen':function(){
this['canKill']&&(ig['game']['sessionData']['tutorialUpgrade']=!0x0,ig['game']['saveAll'](),this['panelParent']['hideTutorial'](),this['kill']());

},'draw':function(){
this['parent'](),dt=ig['system']['tick'],this['delay']-=dt,0x0>=this['delay']&&(this['canKill']=!0x0),this['blinkDelay']-=dt,0x0>=this['blinkDelay']&&(this['blinkDelay']=0.2,this['lineAlpha']=0x1==this['lineAlpha']?0.5:0x1),this['drawLine'](),this['drawBlackShadow']();

},'drawLine':function(){
ctx=ig['system']['context'],ctx['save'](),ctx['lineWidth']=this['lineWidth'],ctx['strokeStyle']=this['lineColor'],ctx['globalAlpha']=this['lineAlpha'],position=new Vector2(ig['game']['gameController']['upgradeManager']['upgradeArray'][0x0]['anchoredPositionX'],ig['game']['gameController']['upgradeManager']['upgradeArray'][0x0]['anchoredPositionY']),size=new Vector2(ig['game']['gameController']['upgradeManager']['upgradeArray'][0x0]['size']['x']*ig['game']['gameController']['upgradeManager']['upgradeArray'][0x0]['scale']['x'],1.3*ig['game']['gameController']['upgradeManager']['upgradeArray'][0x0]['size']['y']*ig['game']['gameController']['upgradeManager']['upgradeArray'][0x0]['scale']['y']),ctx['strokeRect'](0x0,position['y']-0xa,size['x'],size['y']),ctx['globalAlpha']=0x1,ctx['restore']();

},'drawBlackShadow':function(){
ctx=ig['system']['context'],ctx['save'](),xSize=this['tutorialText']['getSize']()['x']>this['tutorialText2']['getSize']()['x']?this['tutorialText']['getSize']()['x']:this['tutorialText2']['getSize']()['x'],size=new Vector2(1.5*xSize,2.5*this['tutorialText']['getSize']()['y']),gap=(this['tutorialText']['anchoredPositionY']+this['tutorialText2']['anchoredPositionY'])/0x2,position=new Vector2(0.5*ig['system']['width']-size['x']/0x2,0.5*ig['system']['height']+0xa+gap-size['y']/0x2),ctx['globalAlpha']=0.3,ctx['fillStyle']='black',ctx['fillRect'](position['x'],position['y'],size['x'],size['y']+0x28),ctx['globalAlpha']=0x1,ctx['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.tutorial.tutorial-golden')['requires']('impact.entity','game.entities.text','game.entities.buttons.button-screen')['defines'](function(){
EntityTutorialGolden=EntityPopupController['extend']({
'panelParent':null,'lineWidth':0x5,'lineColor':'#fff','tutorialText':null,'tutorialText2':null,'buttonScreen':null,'delay':0x2,'canKill':!0x1,'zIndex':0x3e8,'blinkDelay':0.2,'lineAlpha':0.5,'init':function(){
this['tutorialText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x1e,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialGolden'][0x0]
}),this['tutorialText2']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'jellee-roman','fontSize':0x1e,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialGolden'][0x1]
}),this['buttonScreen']=this['spawnEntity'](EntityButtonScreen,0x0,0x0,{

}),this['buttonScreen']['setParent'](this),this['tutorialText']['setAnchoredPosition'](0x0,-0xfa,'center-middle'),this['tutorialText2']['setAnchoredPosition'](0x0,-0xc8,'center-middle'),this['zIndex']=0x3e8,this['tutorialText']['zIndex']=0x3ea,ig['game']['sortEntitiesDeferred']();

},'setParent':function(_0x57aa63){
this['panelParent']=_0x57aa63,ig['game']['gameController']['cookie']['isEnabled']=!0x0;

},'onClickScreen':function(){
this['canKill']&&(ig['game']['sessionData']['tutorialGolden']=!0x0,ig['game']['saveAll'](),this['panelParent']['hideTutorial'](),this['kill']());

},'draw':function(){
this['parent'](),dt=ig['system']['tick'],this['delay']-=dt,0x0>=this['delay']&&(this['canKill']=!0x0),this['blinkDelay']-=dt,0x0>=this['blinkDelay']&&(this['blinkDelay']=0.2,this['lineAlpha']=0x1==this['lineAlpha']?0.5:0x1),this['drawLine'](),this['drawBlackShadow']();

},'drawLine':function(){
ctx=ig['system']['context'],ctx['save'](),ctx['lineWidth']=this['lineWidth'],ctx['strokeStyle']=this['lineColor'],ctx['globalAlpha']=this['lineAlpha'],position=new Vector2(ig['game']['gameController']['goldenCookie']['anchoredPositionX'],ig['game']['gameController']['goldenCookie']['anchoredPositionY']),size=new Vector2(ig['game']['gameController']['goldenCookie']['size']['x']*ig['game']['gameController']['goldenCookie']['scale']['x'],ig['game']['gameController']['goldenCookie']['size']['y']*ig['game']['gameController']['goldenCookie']['scale']['y']),ctx['strokeRect'](0.5*ig['system']['width']+position['x'],0.5*ig['system']['height']+position['y'],size['x'],size['y']),ctx['globalAlpha']=0x1,ctx['restore']();

},'drawBlackShadow':function(){
ctx=ig['system']['context'],ctx['save'](),xSize=this['tutorialText']['getSize']()['x']>this['tutorialText2']['getSize']()['x']?this['tutorialText']['getSize']()['x']:this['tutorialText2']['getSize']()['x'],size=new Vector2(1.5*xSize,2.5*this['tutorialText']['getSize']()['y']),gap=(this['tutorialText']['anchoredPositionY']+this['tutorialText2']['anchoredPositionY'])/0x2,position=new Vector2(0.5*ig['system']['width']-size['x']/0x2,0.5*ig['system']['height']+0xa+gap-size['y']/0x2),ctx['globalAlpha']=0.3,ctx['fillStyle']='black',ctx['fillRect'](position['x'],position['y'],size['x'],size['y']+0x28),ctx['globalAlpha']=0x1,ctx['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.tutorial-manager')['requires']('impact.entity','game.entities.tutorial.tutorial-tap','game.entities.tutorial.tutorial-combo','game.entities.tutorial.tutorial-buy','game.entities.tutorial.tutorial-upgrade','game.entities.tutorial.tutorial-golden')['defines'](function(){
EntityTutorialController=ig['Entity']['extend']({
'tutorialTap':null,'tutorialCombo':null,'tutorialBuy':null,'tutorialUpgrade':null,'tutorialGolden':null,'init':function(){

},'checkTapTutorial':function(){
!ig['game']['sessionData']['tutorialTap']&&null==this['tutorialTap']&&(this['showTutorial'](),this['tutorialTap']=ig['game']['spawnEntity'](EntityTutorialTap,0.5*ig['system']['width'],0x0,{

}),this['tutorialTap']['setParent'](this));

},'checkComboTutorial':function(){
!ig['game']['sessionData']['tutorialCombo']&&null==this['tutorialCombo']&&(this['showTutorial'](),this['tutorialCombo']=ig['game']['spawnEntity'](EntityTutorialCombo,0.5*ig['system']['width'],0x0,{

}),this['tutorialCombo']['setParent'](this));

},'checkBuyTutorial':function(){
!ig['game']['sessionData']['tutorialBuy']&&null==this['tutorialBuy']&&(this['showTutorial'](),this['tutorialBuy']=ig['game']['spawnEntity'](EntityTutorialBuy,0.5*ig['system']['width'],0x0,{

}),this['tutorialBuy']['setParent'](this));

},'checkUpgradeTutorial':function(){
!ig['game']['sessionData']['tutorialUpgrade']&&null==this['tutorialUpgrade']&&(this['showTutorial'](),this['tutorialUpgrade']=ig['game']['spawnEntity'](EntityTutorialUpgrade,0.5*ig['system']['width'],0x0,{

}),this['tutorialUpgrade']['setParent'](this));

},'checkGoldenTutorial':function(){
!ig['game']['sessionData']['tutorialGolden']&&null==this['tutorialGolden']&&(this['showTutorial'](),this['tutorialGolden']=ig['game']['spawnEntity'](EntityTutorialGolden,0.5*ig['system']['width'],0x0,{

}),this['tutorialGolden']['setParent'](this));

},'showTutorial':function(){
ig['game']['gameController']['disableButtons'](),ig['game']['gameController']['inTutorial']=!0x0;

},'hideTutorial':function(){
ig['game']['gameController']['enabledButtons'](),ig['game']['gameController']['inTutorial']=!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.pause-controller','game.entities.text','game.entities.bg.item-shadow','game.entities.bg.background','game.entities.buttons.button-pause','game.entities.games.cookie','game.entities.games.score-fx','game.entities.games.combo-frame','game.entities.games.building-tapper','game.entities.games.building-grandma','game.entities.games.building-farm','game.entities.games.building-factory','game.entities.games.building-bakery','game.entities.games.tapper-fx','game.entities.games.cookie-fx','game.entities.games.golden-cookie','game.entities.controllers.offline-controller','game.entities.games.buy-multiplier','game.entities.games.upgrade-manager','game.entities.controllers.tutorial-manager')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'buttonsDisabled':!0x1,'settingBtn':null,'pausePanel':null,'offlinePanel':null,'isPaused':!0x1,'cookie':null,'scoreTxt':null,'tapperFX':null,'perSecondTxt':null,'utility':null,'tapperBtn':null,'grandmaBtn':null,'farmBtn':null,'factoryBtn':null,'bakeryBtn':null,'currentCombo':0x0,'comboLimit':0x64,'comboMultiplier':0x1,'maxComboMultiplier':0x4,'comboMultiplierText':null,'baseComboTap':0x3,'baseComboDecrease':0.03,'buttonShadow':null,'buyMultiplierBtn':null,'upgradeManager':null,'tutorialManager':null,'goldenCookie':null,'goldenMinDuration':0xa,'goldenMaxDuration':0x1e,'goldenCurrentDuration':0x0,'cookieFx':null,'maxOfflineTime':0x7080,'saveDuration':0x5,'inTutorial':!0x1,'buyMultiplier':0x1,'currentTapWorth':0x0,'zIndex':0x0,'overGoldenCookie':!0x1,'perSecond':0x0,'time':0x0,'stateDisabled':!0x1,'init':function(_0x875612,_0x2737b4,_0x4f5dfe){
this['parent'](_0x875612,_0x2737b4,_0x4f5dfe),ig['game']['titleController']=null,ig['game']['gameController']=this,this['utility']=ig['game']['spawnEntity'](EntityUtility,0x0,0x0,{

}),this['tutorialManager']=ig['game']['spawnEntity'](EntityTutorialController,0x0,0x0,{

}),this['cookieFx']=ig['game']['spawnEntity'](EntityCookieFX,0.5*ig['system']['width']-0x64,0.5*ig['system']['height']-0x64,{
'zIndex':this['zIndex']+0x1
}),this['cookie']=ig['game']['spawnEntity'](EntityCookie,0x0,0x0,{
'zIndex':this['zIndex']+0x2
}),this['createGoldenCookie'](),this['settingBtn']=ig['game']['spawnEntity'](EntityButtonPause,ig['system']['width']+0x3c,0xa,{
'zIndex':this['zIndex']+0x3
}),this['scoreTxt']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],-0x1e,{
'fontStyle':'jellee-roman','fontSize':0x3c,'text':'0\x20Cookies','fontColor':'#578900','zIndex':this['zIndex']+0x3
}),this['perSecondTxt']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],-0xf,{
'fontStyle':'jellee-roman','fontSize':0x23,'text':'0\x20per\x20second','fontColor':'#578900','zIndex':this['zIndex']+0x3
}),this['buttonShadow']=ig['game']['spawnEntity'](EntityItemShadow,0x0,-0xa,{
'zIndex':this['zIndex']+0x2
}),this['upgradeManager']=ig['game']['spawnEntity'](EntityUpgradeManager,0x0,0x0,{
'zIndex':this['zIndex']+0x2
}),this['tapperBtn']=ig['game']['spawnEntity'](EntityBuildingTapper,-0x190,-0xe1,{
'zIndex':this['zIndex']+0x2
}),this['grandmaBtn']=ig['game']['spawnEntity'](EntityBuildingGrandma,-0xc8,-0xe1,{
'zIndex':this['zIndex']+0x2
}),this['farmBtn']=ig['game']['spawnEntity'](EntityBuildingFarm,0x0,-0xe1,{
'zIndex':this['zIndex']+0x2
}),this['bakeryBtn']=ig['game']['spawnEntity'](EntityBuildingBakery,0xc8,-0xe1,{
'zIndex':this['zIndex']+0x2
}),this['factoryBtn']=ig['game']['spawnEntity'](EntityBuildingFactory,0x190,-0xe1,{
'zIndex':this['zIndex']+0x2
}),this['tapperFX']=ig['game']['spawnEntity'](EntityTapperFX,0.5*ig['system']['width'],0x0,{
'zIndex':this['zIndex']+0x2
}),this['buyMultiplierBtn']=ig['game']['spawnEntity'](EntityBuyMultiplier,0.5*ig['system']['width'],0x0,{
'zIndex':this['zIndex']+0x2
}),this['settingBtn']['setAnchoredPosition'](-0x14-this['settingBtn']['size']['x'],0x14,'top-right'),this['scoreTxt']['setAnchoredPosition'](0x0,0x1e,'top-center'),this['perSecondTxt']['setAnchoredPosition'](0x0,0x50,'top-center'),this['countGoldenDuration'](),this['destroyGoldenCookie'](0x0),this['updatePerSecond'](),this['checkTimeStamp'](),this['tapperBtn']['showtapperFX'](),this['tutorialManager']['checkTapTutorial'](),ig['game']['sortEntitiesDeferred']();

},'update':function(){
if(!this['inTutorial']&&!this['isPaused']){
this['parent'](),this['time']+=ig['system']['tick'];
if(0x1<=this['time']){
var _0x4f64a5=this['perSecond'];
this['addScore'](_0x4f64a5),0x0<_0x4f64a5&&this['cookieFx']['showCookies'](Math['floor'](_0x4f64a5)),this['time']=0x0,this['updateTimeStamp']();

}0x0<this['currentCombo']&&(this['currentCombo']-=this['decreaseComboValue'](),0x0>=this['currentCombo']&&(this['comboMultiplier']=0x1,this['updatePerSecond']()),this['renderComboView']()),this['goldenCurrentDuration']-=ig['system']['tick'],0x0>=this['goldenCurrentDuration']&&(this['countGoldenDuration'](),this['createGoldenCookie']()),this['saveDuration']-=ig['system']['tick'],0x0>=this['saveDuration']&&(this['saveDuration']=0x5,ig['game']['saveAll'](),this['upgradeMaxBuyMultiplier']());

}
},'showPausePanel':function(){
this['isPaused']=!0x0,this['pausePanel']=ig['game']['spawnEntity'](EntityPauseController,0x0,0x0,{
'zIndex':this['zIndex']+0x3e8
}),this['pausePanel']['setParent'](this),this['disableButtons'](),console['log']('Pause\x20zindex\x20:\x20'+this['pausePanel']['zIndex']+',\x20cookie\x20:\x20'+this['cookie']['zIndex']);

},'hideSettingPanel':function(){
this['isPaused']=!0x1,this['pausePanel']['kill'](),this['pausePanel']=null,this['enabledButtons']();

},'recalculateMultiplierBar':function(_0x1bda2b){
0x0<this['currentCombo']&&(this['currentCombo']-=ig['game']['utility']['clampNumber'](0x3c*this['decreaseComboValue']()*_0x1bda2b,0x0,0x64),0x0>=this['currentCombo']&&(this['comboMultiplier']=0x1,this['updatePerSecond']()),this['renderComboView']());

},'enabledButtons':function(){
this['buttonsDisabled']=!0x1,this['buyMultiplierBtn']['isEnabled']=!0x0,this['settingBtn']['isEnabled']=!0x0,this['tapperBtn']['isEnabled']=!0x0,this['tapperBtn']['shopBtn']['isEnabled']=!0x0,this['grandmaBtn']['isEnabled']=!0x0,this['grandmaBtn']['shopBtn']['isEnabled']=!0x0,this['farmBtn']['isEnabled']=!0x0,this['farmBtn']['shopBtn']['isEnabled']=!0x0,this['factoryBtn']['isEnabled']=!0x0,this['factoryBtn']['shopBtn']['isEnabled']=!0x0,this['bakeryBtn']['isEnabled']=!0x0,this['bakeryBtn']['shopBtn']['isEnabled']=!0x0,this['cookie']['isEnabled']=!0x0,this['upgradeManager']['enableButtons']();
for(var _0x11ffd2=0x0;
_0x11ffd2<ig['game']['getEntitiesByType'](EntityMoneyBag)['length'];
_0x11ffd2++)ig['game']['getEntitiesByType'](EntityMoneyBag)[_0x11ffd2]['isEnabled']=!0x0;
null!=this['goldenCookie']&&(this['goldenCookie']['isEnabled']=!0x0),this['stateDisabled']=!0x1;

},'disableButtons':function(){
this['buttonsDisabled']=!0x0,this['buyMultiplierBtn']['isEnabled']=!0x1,this['settingBtn']['isEnabled']=!0x1,this['tapperBtn']['isEnabled']=!0x1,this['tapperBtn']['shopBtn']['isEnabled']=!0x1,this['grandmaBtn']['isEnabled']=!0x1,this['grandmaBtn']['shopBtn']['isEnabled']=!0x1,this['farmBtn']['isEnabled']=!0x1,this['farmBtn']['shopBtn']['isEnabled']=!0x1,this['factoryBtn']['isEnabled']=!0x1,this['factoryBtn']['shopBtn']['isEnabled']=!0x1,this['bakeryBtn']['isEnabled']=!0x1,this['bakeryBtn']['shopBtn']['isEnabled']=!0x1,this['cookie']['isEnabled']=!0x1,this['upgradeManager']['disableButtons']();
for(var _0x509594=0x0;
_0x509594<ig['game']['getEntitiesByType'](EntityMoneyBag)['length'];
_0x509594++)ig['game']['getEntitiesByType'](EntityMoneyBag)[_0x509594]['isEnabled']=!0x1;
null!=this['goldenCookie']&&(this['goldenCookie']['isEnabled']=!0x1),this['stateDisabled']=!0x0;

},'addScore':function(_0x46edc5){
ig['game']['sessionData']['cookies']=ig['game']['utility']['clampNumber'](ig['game']['sessionData']['cookies']+_0x46edc5,0x0,Number['MAX_VALUE']),fixed=0x0,0x3e8<ig['game']['sessionData']['cookies']&&(fixed=0x2),this['scoreTxt']['text']='$\x20'+ig['game']['utility']['getInString'](ig['game']['sessionData']['cookies'],fixed),this['renderButtons'](),this['upgradeManager']['renderButtonViews'](),ig['game']['sessionData']['cookies']>=this['tapperBtn']['currentPrice']&&this['tutorialManager']['checkBuyTutorial']();

},'countGoldenDuration':function(){
this['goldenCurrentDuration']=Math['random']()*(this['goldenMaxDuration']-this['goldenMinDuration'])+this['goldenMinDuration'];

},'tapValue':function(){
return this['comboMultiplier']*this['tapperBtn']['currentMultiplier']*this['currentTapWorth'];

},'createGoldenCookie':function(){
null==this['goldenCookie']?this['goldenCookie']=ig['game']['spawnEntity'](EntityGoldenCookie,0.5*ig['system']['width']-0x3e8,0.5*ig['system']['height']-0x3e8,{
'zIndex':this['zIndex']+0x4
}):this['goldenCookie']['moveCookie'](this);

},'destroyGoldenCookie':function(_0x1ef833){
this['goldenCookie']['hide'](),this['addScore'](_0x1ef833),this['goldenCookie']['isEnabled']=!0x1;

},'showFX':function(_0x35a22b){
ig['game']['spawnEntity'](EntityScoreFX,0x0,0x0,{

})['showFX'](_0x35a22b),this['cookieFx']['showCookies'](_0x35a22b);

},'checkTimeStamp':function(){
if(null!=ig['game']['sessionData']['lastTimeStamp']){
var _0x7afb56=ig['game']['sessionData']['lastTimeStamp'],_0x7afb56=Math['abs'](new Date()['getTime']()-_0x7afb56)/0x3e8,_0x48b122=ig['game']['utility']['clampNumber'](_0x7afb56,0x0,this['maxOfflineTime'])*this['perSecond'];
this['addScore'](_0x48b122),this['recalculateMultiplierBar'](_0x7afb56),0x3c<_0x7afb56&&0x0<this['perSecond']&&!this['stateDisabled']&&this['showOfflinePanel'](_0x7afb56,_0x48b122);

}this['updateTimeStamp']();

},'showUpgradeItem':function(_0x56abfb){
this['upgradeManager']['createUpgradeItem'](_0x56abfb);

},'showOfflinePanel':function(_0x1ba217,_0x53cc47){
this['disableButtons'](),null==this['offlinePanel']&&(this['offlinePanel']=ig['game']['spawnEntity'](EntityOfflineController,0x0,0x0,{
'zIndex':this['zIndex']+0x3e9
})),this['offlinePanel']['showEarning'](_0x53cc47,_0x1ba217);

},'updateTimeStamp':function(){
ig['game']['sessionData']['lastTimeStamp']=new Date()['getTime']();

},'onCookieClicked':function(){
this['currentTapWorth']++,0x3<this['currentTapWorth']&&(this['currentTapWorth']=0x1),this['addScore'](this['tapValue']()),this['showFX'](this['tapValue']()),this['currentCombo']=ig['game']['utility']['clampNumber'](this['currentCombo']+this['tapComboValue'](),0x0,this['comboLimit']),this['renderComboView'](),this['currentCombo']>=this['comboLimit']&&this['comboMultiplier']<this['maxComboMultiplier']&&(this['currentCombo']=0x1e,this['comboMultiplier']+=0x1,ig['soundHandler']['sfxPlayer']['play']('increase'),this['updatePerSecond'](),this['tutorialManager']['checkComboTutorial']());

},'tapComboValue':function(){
return ig['game']['utility']['clampNumber'](this['baseComboTap']-(this['baseComboTap']*Math['pow'](1.15,this['comboMultiplier']-0x1)-this['baseComboTap']),0x1,0x3);

},'decreaseComboValue':function(){
return ig['game']['utility']['clampNumber'](this['baseComboDecrease']*Math['pow'](1.15,this['comboMultiplier']-0x1),0.03,0x1);

},'changeBuyMultiplier':function(_0x1773ae){
this['buyMultiplier']=_0x1773ae,this['tapperBtn']['updateBuyMultiplier'](_0x1773ae),this['grandmaBtn']['updateBuyMultiplier'](_0x1773ae),this['farmBtn']['updateBuyMultiplier'](_0x1773ae),this['factoryBtn']['updateBuyMultiplier'](_0x1773ae),this['bakeryBtn']['updateBuyMultiplier'](_0x1773ae);

},'upgradeMaxBuyMultiplier':function(){
-0x1==this['buyMultiplier']&&this['changeBuyMultiplier'](this['buyMultiplier']);

},'renderComboView':function(){
0x0<this['currentCombo']?(null==this['comboFrame']&&(this['comboFrame']=ig['game']['spawnEntity'](EntityComboFrame,0x0,0xaf,{
'zIndex':this['zIndex']+0x5,'controller':this
})),this['comboPercentage']=this['currentCombo']/this['comboLimit']):null!=this['comboFrame']&&(this['comboFrame']['kill'](),this['comboFrame']=null);

},'renderButtons':function(){
this['tapperBtn']['shopBtn']['renderButtonView'](),this['grandmaBtn']['shopBtn']['renderButtonView'](),this['farmBtn']['shopBtn']['renderButtonView'](),this['factoryBtn']['shopBtn']['renderButtonView'](),this['bakeryBtn']['shopBtn']['renderButtonView']();

},'returnToTitle':function(){
ig['game']['director']['previousLevel']();

},'updatePerSecond':function(){
this['perSecond']=(this['tapperBtn']['getCPS']()+this['grandmaBtn']['getCPS']()+this['farmBtn']['getCPS']()+this['factoryBtn']['getCPS']()+this['bakeryBtn']['getCPS']())*this['comboMultiplier'],this['perSecondTxt']['text']='$\x20'+ig['game']['utility']['getInString'](this['perSecond'],0x1)+'\x20'+_STRINGS['Game']['PerSecond'];

},'addTapper':function(_0x4410fa){
addAmount=ig['game']['sessionData']['numberOwned'][0x0]-_0x4410fa,this['tapperFX']['addTapper'](addAmount);

},'draw':function(){
this['parent'](),ig['system']['context']['fillStyle']='#ddf7b0',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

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

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.scale','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.textwrapper','plugins.packer.packer-plugin','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.database.buildingdb','game.database.upgradedb','game.levels.opening','game.levels.title','game.levels.game')['defines'](function(){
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
'name':'MJS-idle-money-tree','version':'1.0.0','frameworkVersion':'1.0.11','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['finalize']();
var _0x3f9806=this['getMusicVolume'](),_0x18b4ff=this['getSoundVolume']();
this['setMusicVolume'](_0x3f9806),this['setSoundVolume'](_0x18b4ff);

},'initData':function(){
return this['sessionData']={
'sound':!![],'music':!![],'level':0x1,'cookies':0x0,'numberOwned':[0x0,0x0,0x0,0x0,0x0],'levelUpgrade':[0x0,0x0,0x0,0x0,0x0],'tutorialTap':![],'tutorialCombo':![],'tutorialBuy':![],'tutorialUpgrade':![],'tutorialGolden':![],'lastTimeStamp':null
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x4b83ea=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x4b83ea,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x4b83ea);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x525a8c){
console['log'](_0x525a8c);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGame]):this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x3a60e1){
console['log'](_0x3a60e1),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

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
ig['system']['startRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemResume']();
if(ig['game']['gameController']!=null)ig['game']['gameController']['checkTimeStamp']();
console['log']('Game\x20Resumed');

},'showOverlay':function(_0x114d66){
for(i=0x0;
i<_0x114d66['length'];
i++){
if($('#'+_0x114d66[i]))$('#'+_0x114d66[i])['show']();
if(document['getElementById'](_0x114d66[i]))document['getElementById'](_0x114d66[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x1432c1){
for(i=0x0;
i<_0x1432c1['length'];
i++){
if($('#'+_0x1432c1[i]))$('#'+_0x1432c1[i])['hide']();
if(document['getElementById'](_0x1432c1[i]))document['getElementById'](_0x1432c1[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x1978ab=0x0;
_0x1978ab<this['entities']['length'];
_0x1978ab++){
this['entities'][_0x1978ab]['ignorePause']&&this['entities'][_0x1978ab]['update']();

}
},'checkWhilePaused':function(){
var _0x1c003c={

};
for(var _0x253851=0x0;
_0x253851<this['entities']['length'];
_0x253851++){
var _0x1b69fa=this['entities'][_0x253851];
if(_0x1b69fa['ignorePause']){
if(_0x1b69fa['type']==ig['Entity']['TYPE']['NONE']&&_0x1b69fa['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x1b69fa['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x231138={

},_0x857c7f=Math['floor'](_0x1b69fa['pos']['x']/this['cellSize']),_0xe92c1c=Math['floor'](_0x1b69fa['pos']['y']/this['cellSize']),_0x49bf4f=Math['floor']((_0x1b69fa['pos']['x']+_0x1b69fa['size']['x'])/this['cellSize'])+0x1,_0x2b1401=Math['floor']((_0x1b69fa['pos']['y']+_0x1b69fa['size']['y'])/this['cellSize'])+0x1;
for(var _0x2703f7=_0x857c7f;
_0x2703f7<_0x49bf4f;
_0x2703f7++){
for(var _0x54fb0c=_0xe92c1c;
_0x54fb0c<_0x2b1401;
_0x54fb0c++){
if(!_0x1c003c[_0x2703f7])_0x1c003c[_0x2703f7]={

},_0x1c003c[_0x2703f7][_0x54fb0c]=[_0x1b69fa];
else{
if(!_0x1c003c[_0x2703f7][_0x54fb0c])_0x1c003c[_0x2703f7][_0x54fb0c]=[_0x1b69fa];
else{
var _0xfa2b30=_0x1c003c[_0x2703f7][_0x54fb0c];
for(var _0x7ec447=0x0;
_0x7ec447<_0xfa2b30['length'];
_0x7ec447++){
_0x1b69fa['touches'](_0xfa2b30[_0x7ec447])&&!_0x231138[_0xfa2b30[_0x7ec447]['id']]&&(_0x231138[_0xfa2b30[_0x7ec447]['id']]=!![],ig['Entity']['checkPair'](_0x1b69fa,_0xfa2b30[_0x7ec447]));

}_0xfa2b30['push'](_0x1b69fa);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#'+_['___']+_['___']+_['___']+_['___']+_['___']+_['___']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x35c8ca,_0x385e7d,_0x59574f){
var _0x669c42=_0x35c8ca['canvas'];
_0x35c8ca['clearRect'](0x0,0x0,_0x385e7d,_0x59574f),_0x669c42['style']['display']='none',_0x669c42['offsetHeight'],_0x669c42['style']['display']='inherit';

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
},'debugCL':function(_0x1c99e5){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x1c99e5)):(this['debug']['length']<0x32?this['debug']['push'](_0x1c99e5):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x1c99e5)),this['debugLine']++),console['log'](_0x1c99e5);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'setSoundVolume':function(_0x39bc1e){
if(_0x39bc1e)ig['soundHandler']['unmuteSFX'](!![]);
else ig['soundHandler']['muteSFX'](!![]);
ig['game']['sessionData']['sound']=_0x39bc1e,ig['game']['saveAll']();

},'getSoundVolume':function(){
var _0x599637=ig['game']['sessionData']['sound'];
if(_0x599637==null)_0x599637=!![];
return _0x599637;

},'setMusicVolume':function(_0x5781af){
if(_0x5781af)ig['soundHandler']['unmuteBGM'](!![]);
else ig['soundHandler']['muteBGM'](!![]);
console['log']('Music\x20volume\x20:\x20'+ig['soundHandler']['bgmPlayer']['_volume']),ig['game']['sessionData']['music']=_0x5781af,console['log']('Save\x20music\x20:\x20'+ig['game']['sessionData']['music']),ig['game']['saveAll']();

},'getMusicVolume':function(){
var _0x5efd11=ig['game']['sessionData']['music'];
if(_0x5efd11==null)_0x5efd11=!![];
return _0x5efd11;

}
}),ig['packer']['initPacker'](function(){
ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x5470f8=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x5470f8,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x5470f8,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient']();

}['bind'](this)),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
