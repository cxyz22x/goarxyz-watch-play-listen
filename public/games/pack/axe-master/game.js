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
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'GAME\x20OVER','Score':'Score','Time':'Time','Life':'Boss\x20Life\x20:\x20','BossBattle':'BOSS\x20BATTLE','Level':'Level\x20','LevelUp':'Level\x20Up','Settings':'SETTINGS','Combo':'Combo','Defeat':'DEFEATED!','Reset':'RESET','Progress':'PROGRESS','Continue':'CONTINUE'
},'Results':{
'Title':'High\x20score'
},'TapToStartAudioUnlock':{
'Enabled':!0x0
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
var _0x135b7d=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x4368e3=_0x135b7d['MobileAdInGamePreroll'],_0x2d3c6b=_0x4368e3+_0x135b7d['MobileAdInGamePreroll2'],_0x135b7d=_0x2d3c6b+_0x135b7d['MobileAdInGamePreroll3'],_0x312982=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x312982);
_0x312982<=_0x4368e3?this['selectedOverlayName']='MobileAdInGamePreroll':_0x312982<=_0x2d3c6b?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x312982<=_0x135b7d&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x2f8fab){
var _0x1bded1=_0x2f8fab,_0x1b33b0=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x1bded1+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x1bded1--;
0x0>_0x1bded1&&(clearInterval(_0x1b33b0),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x2d5d6d=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x282b7c=_0x2d5d6d['MobileAdInGameHeader'],_0x3fd9b2=_0x282b7c+_0x2d5d6d['MobileAdInGameHeader2'],_0x2d5d6d=_0x3fd9b2+_0x2d5d6d['MobileAdInGameHeader3'],_0x593d63=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x593d63);
_0x593d63<=_0x282b7c?this['selectedOverlayName']='MobileAdInGameHeader':_0x593d63<=_0x3fd9b2?this['selectedOverlayName']='MobileAdInGameHeader2':_0x593d63<=_0x2d5d6d&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x4ba723){
var _0x23f23a=setInterval(function(){
_0x4ba723--;
0x0>_0x4ba723&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x23f23a));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x31f02f=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x5a1cfa=_0x31f02f['MobileAdInGameFooter'],_0x34a976=_0x5a1cfa+_0x31f02f['MobileAdInGameFooter2'],_0x31f02f=_0x34a976+_0x31f02f['MobileAdInGameFooter3'],_0x2e7599=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2e7599);
_0x2e7599<=_0x5a1cfa?this['selectedOverlayName']='MobileAdInGameFooter':_0x2e7599<=_0x34a976?this['selectedOverlayName']='MobileAdInGameFooter2':_0x2e7599<=_0x31f02f&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x224a23){
var _0x2357ed=setInterval(function(){
_0x224a23--;
0x0>_0x224a23&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x2357ed));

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
var _0x3c83a6=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x293c5a=_0x3c83a6['MobileAdInGameEnd'],_0xd974c5=_0x293c5a+_0x3c83a6['MobileAdInGameEnd2'],_0x3c83a6=_0xd974c5+_0x3c83a6['MobileAdInGameEnd3'],_0x4dd275=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4dd275);
_0x4dd275<=_0x293c5a?this['selectedOverlayName']='MobileAdInGameEnd':_0x4dd275<=_0xd974c5?this['selectedOverlayName']='MobileAdInGameEnd2':_0x4dd275<=_0x3c83a6&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x387dd5){
var _0x17b6a1=_0x387dd5,_0x3665e0=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x17b6a1+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x17b6a1--;
0x0>_0x17b6a1&&(clearInterval(_0x3665e0),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x226945,_0x3a0cce){
var _0x4f23f4=function(){
var _0x1ba2c2=!![];
return function(_0x5bd55a,_0x16b5af){
var _0x27411f=_0x1ba2c2?function(){
if(_0x16b5af){
var _0x9a1fe3=_0x16b5af['apply'](_0x5bd55a,arguments);
_0x16b5af=null;
return _0x9a1fe3;

}
}:function(){

};
_0x1ba2c2=![];
return _0x27411f;

};

}();
var _0x49adfb=_0x4f23f4(this,function(){
var _0x3a40b4=function(){
var _0x1cb287=_0x3a40b4['constructor']('return\x20/\x22\x20+\x20this\x20+\x20\x22/')()['compile']('^([^\x20]+(\x20+[^\x20]+)+)+[^\x20]
}');
return!_0x1cb287['test'](_0x49adfb);

};
return _0x3a40b4();

});
_0x49adfb();
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x226945['document']?_0x3a0cce(_0x226945,!0x0):function(_0x25b7b5){
if(!_0x25b7b5['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x3a0cce(_0x25b7b5);

}:_0x3a0cce(_0x226945);

}('undefined'!=typeof window?window:this,function(_0x5c872e,_0x4c620a){
function _0x573c5d(_0x244396,_0x532d6b){
_0x532d6b=_0x532d6b||_0x161924;
var _0x16d13a=_0x532d6b['createElement']('script');
_0x16d13a['text']=_0x244396;
_0x532d6b['head']['appendChild'](_0x16d13a)['parentNode']['removeChild'](_0x16d13a);

}function _0x2864e0(_0x4f72de){
var _0x3b05c4=!!_0x4f72de&&'length'in _0x4f72de&&_0x4f72de['length'],_0x4b9764=_0x4550a7['type'](_0x4f72de);
return'function'!==_0x4b9764&&!_0x4550a7['isWindow'](_0x4f72de)&&('array'===_0x4b9764||0x0===_0x3b05c4||'number'==typeof _0x3b05c4&&0x0<_0x3b05c4&&_0x3b05c4-0x1 in _0x4f72de);

}function _0x1ae504(_0x4241bb,_0x5004ba){
return _0x4241bb['nodeName']&&_0x4241bb['nodeName']['toLowerCase']()===_0x5004ba['toLowerCase']();

}function _0x465dd0(_0x6834bd,_0x4779c9,_0x4aa27a){
return _0x4550a7['isFunction'](_0x4779c9)?_0x4550a7['grep'](_0x6834bd,function(_0x5507c1,_0x2879ed){
return!!_0x4779c9['call'](_0x5507c1,_0x2879ed,_0x5507c1)!==_0x4aa27a;

}):_0x4779c9['nodeType']?_0x4550a7['grep'](_0x6834bd,function(_0x491a99){
return _0x491a99===_0x4779c9!==_0x4aa27a;

}):'string'!=typeof _0x4779c9?_0x4550a7['grep'](_0x6834bd,function(_0x2a344f){
return-0x1<_0x268633['call'](_0x4779c9,_0x2a344f)!==_0x4aa27a;

}):_0x20ddfa['test'](_0x4779c9)?_0x4550a7['filter'](_0x4779c9,_0x6834bd,_0x4aa27a):(_0x4779c9=_0x4550a7['filter'](_0x4779c9,_0x6834bd),_0x4550a7['grep'](_0x6834bd,function(_0x437099){
return-0x1<_0x268633['call'](_0x4779c9,_0x437099)!==_0x4aa27a&&0x1===_0x437099['nodeType'];

}));

}function _0xb93a40(_0x4ca6f9,_0x34ae62){
for(;
(_0x4ca6f9=_0x4ca6f9[_0x34ae62])&&0x1!==_0x4ca6f9['nodeType'];
);
return _0x4ca6f9;

}function _0x23b96e(_0x35dac8){
return _0x35dac8;

}function _0x445d78(_0x386ec5){
throw _0x386ec5;

}function _0x525b61(_0x3e57cb,_0x7c5aec,_0x56b78d,_0x4072cd){
var _0x5c9a51;
try{
_0x3e57cb&&_0x4550a7['isFunction'](_0x5c9a51=_0x3e57cb['promise'])?_0x5c9a51['call'](_0x3e57cb)['done'](_0x7c5aec)['fail'](_0x56b78d):_0x3e57cb&&_0x4550a7['isFunction'](_0x5c9a51=_0x3e57cb['then'])?_0x5c9a51['call'](_0x3e57cb,_0x7c5aec,_0x56b78d):_0x7c5aec['apply'](void 0x0,[_0x3e57cb]['slice'](_0x4072cd));

}catch(_0x5c79a5){
_0x56b78d['apply'](void 0x0,[_0x5c79a5]);

}
}function _0x3ab96e(){
_0x161924['removeEventListener']('DOMContentLoaded',_0x3ab96e);
_0x5c872e['removeEventListener']('load',_0x3ab96e);
_0x4550a7['ready']();

}function _0x2c0efd(){
this['expando']=_0x4550a7['expando']+_0x2c0efd['uid']++;

}function _0x5ba48b(_0x525325,_0x4676f6,_0x485b02){
var _0x10ab1b;
if(void 0x0===_0x485b02&&0x1===_0x525325['nodeType'])if(_0x10ab1b='data-'+_0x4676f6['replace'](_0x1898de,'-$&')['toLowerCase'](),_0x485b02=_0x525325['getAttribute'](_0x10ab1b),'string'==typeof _0x485b02){
try{
_0x485b02='true'===_0x485b02||'false'!==_0x485b02&&('null'===_0x485b02?null:_0x485b02===+_0x485b02+''?+_0x485b02:_0x31c207['test'](_0x485b02)?JSON['parse'](_0x485b02):_0x485b02);

}catch(_0x27ab15){

}_0x310f79['set'](_0x525325,_0x4676f6,_0x485b02);

}else _0x485b02=void 0x0;
return _0x485b02;

}function _0xed0fe5(_0xe9f7d9,_0x5c5bbe,_0x35b471,_0x42b280){
var _0x1690a0,_0x47e4d1=0x1,_0x1f5ab2=0x14,_0x1d74a1=_0x42b280?function(){
return _0x42b280['cur']();

}:function(){
return _0x4550a7['css'](_0xe9f7d9,_0x5c5bbe,'');

},_0x3946e5=_0x1d74a1(),_0xa2d175=_0x35b471&&_0x35b471[0x3]||(_0x4550a7['cssNumber'][_0x5c5bbe]?'':'px'),_0x4afefa=(_0x4550a7['cssNumber'][_0x5c5bbe]||'px'!==_0xa2d175&&+_0x3946e5)&&_0x9e6545['exec'](_0x4550a7['css'](_0xe9f7d9,_0x5c5bbe));
if(_0x4afefa&&_0x4afefa[0x3]!==_0xa2d175){
_0xa2d175=_0xa2d175||_0x4afefa[0x3];
_0x35b471=_0x35b471||[];
_0x4afefa=+_0x3946e5||0x1;
do _0x47e4d1=_0x47e4d1||'.5',_0x4afefa/=_0x47e4d1,_0x4550a7['style'](_0xe9f7d9,_0x5c5bbe,_0x4afefa+_0xa2d175);
while(_0x47e4d1!==(_0x47e4d1=_0x1d74a1()/_0x3946e5)&&0x1!==_0x47e4d1&&--_0x1f5ab2);

}return _0x35b471&&(_0x4afefa=+_0x4afefa||+_0x3946e5||0x0,_0x1690a0=_0x35b471[0x1]?_0x4afefa+(_0x35b471[0x1]+0x1)*_0x35b471[0x2]:+_0x35b471[0x2],_0x42b280&&(_0x42b280['unit']=_0xa2d175,_0x42b280['start']=_0x4afefa,_0x42b280['end']=_0x1690a0)),_0x1690a0;

}function _0x199262(_0x4c5e1a,_0x383d9c){
for(var _0x5b6e61,_0x50b922,_0x48392a=[],_0x587280=0x0,_0x2f8a5f=_0x4c5e1a['length'];
_0x587280<_0x2f8a5f;
_0x587280++)if(_0x50b922=_0x4c5e1a[_0x587280],_0x50b922['style'])if(_0x5b6e61=_0x50b922['style']['display'],_0x383d9c){
if('none'===_0x5b6e61&&(_0x48392a[_0x587280]=_0x466f01['get'](_0x50b922,'display')||null,_0x48392a[_0x587280]||(_0x50b922['style']['display']='')),''===_0x50b922['style']['display']&&_0x2cd5ca(_0x50b922)){
_0x5b6e61=_0x48392a;
var _0x2c11f0=_0x587280,_0x563b45,_0x39ae05=void 0x0;
_0x563b45=_0x50b922['ownerDocument'];
var _0x5751ce=_0x50b922['nodeName'];
_0x563b45=(_0x50b922=_0x5403f7[_0x5751ce])?_0x50b922:(_0x39ae05=_0x563b45['body']['appendChild'](_0x563b45['createElement'](_0x5751ce)),_0x50b922=_0x4550a7['css'](_0x39ae05,'display'),_0x39ae05['parentNode']['removeChild'](_0x39ae05),'none'===_0x50b922&&(_0x50b922='block'),_0x5403f7[_0x5751ce]=_0x50b922,_0x50b922);
_0x5b6e61[_0x2c11f0]=_0x563b45;

}
}else'none'!==_0x5b6e61&&(_0x48392a[_0x587280]='none',_0x466f01['set'](_0x50b922,'display',_0x5b6e61));
for(_0x587280=0x0;
_0x587280<_0x2f8a5f;
_0x587280++)null!=_0x48392a[_0x587280]&&(_0x4c5e1a[_0x587280]['style']['display']=_0x48392a[_0x587280]);
return _0x4c5e1a;

}function _0x7f9271(_0x16c044,_0x39b35d){
var _0x1f3ef0;
return _0x1f3ef0='undefined'!=typeof _0x16c044['getElementsByTagName']?_0x16c044['getElementsByTagName'](_0x39b35d||'*'):'undefined'!=typeof _0x16c044['querySelectorAll']?_0x16c044['querySelectorAll'](_0x39b35d||'*'):[],void 0x0===_0x39b35d||_0x39b35d&&_0x1ae504(_0x16c044,_0x39b35d)?_0x4550a7['merge']([_0x16c044],_0x1f3ef0):_0x1f3ef0;

}function _0x3e13a0(_0x3d64a8,_0x221c25){
for(var _0x2d22f7=0x0,_0x13b77b=_0x3d64a8['length'];
_0x2d22f7<_0x13b77b;
_0x2d22f7++)_0x466f01['set'](_0x3d64a8[_0x2d22f7],'globalEval',!_0x221c25||_0x466f01['get'](_0x221c25[_0x2d22f7],'globalEval'));

}function _0x5a46f7(_0x3b17d4,_0x217e35,_0x111e47,_0x11b596,_0x31dccc){
for(var _0x357779,_0x4ff7e2,_0x27eb79,_0x5ccb6c,_0x48094c=_0x217e35['createDocumentFragment'](),_0x37ebb7=[],_0x202d1c=0x0,_0x35b9ba=_0x3b17d4['length'];
_0x202d1c<_0x35b9ba;
_0x202d1c++)if(_0x357779=_0x3b17d4[_0x202d1c],_0x357779||0x0===_0x357779)if('object'===_0x4550a7['type'](_0x357779))_0x4550a7['merge'](_0x37ebb7,_0x357779['nodeType']?[_0x357779]:_0x357779);
else if(_0x5162d7['test'](_0x357779)){
_0x4ff7e2=_0x4ff7e2||_0x48094c['appendChild'](_0x217e35['createElement']('div'));
_0x27eb79=(_0x3cf7f8['exec'](_0x357779)||['',''])[0x1]['toLowerCase']();
_0x27eb79=_0x118a4a[_0x27eb79]||_0x118a4a['_default'];
_0x4ff7e2['innerHTML']=_0x27eb79[0x1]+_0x4550a7['htmlPrefilter'](_0x357779)+_0x27eb79[0x2];
for(_0x27eb79=_0x27eb79[0x0];
_0x27eb79--;
)_0x4ff7e2=_0x4ff7e2['lastChild'];
_0x4550a7['merge'](_0x37ebb7,_0x4ff7e2['childNodes']);
_0x4ff7e2=_0x48094c['firstChild'];
_0x4ff7e2['textContent']='';

}else _0x37ebb7['push'](_0x217e35['createTextNode'](_0x357779));
_0x48094c['textContent']='';
for(_0x202d1c=0x0;
_0x357779=_0x37ebb7[_0x202d1c++];
)if(_0x11b596&&-0x1<_0x4550a7['inArray'](_0x357779,_0x11b596))_0x31dccc&&_0x31dccc['push'](_0x357779);
else if(_0x5ccb6c=_0x4550a7['contains'](_0x357779['ownerDocument'],_0x357779),_0x4ff7e2=_0x7f9271(_0x48094c['appendChild'](_0x357779),'script'),_0x5ccb6c&&_0x3e13a0(_0x4ff7e2),_0x111e47)for(_0x27eb79=0x0;
_0x357779=_0x4ff7e2[_0x27eb79++];
)_0x649b28['test'](_0x357779['type']||'')&&_0x111e47['push'](_0x357779);
return _0x48094c;

}function _0x3ae9eb(){
return!0x0;

}function _0x2fa1a1(){
return!0x1;

}function _0x3362a0(){
try{
return _0x161924['activeElement'];

}catch(_0x476642){

}
}function _0x3139a7(_0x5d1832,_0x2b422b,_0x4029d6,_0x4fea64,_0x439267,_0x53655b){
var _0x3db0f2,_0x48ddf9;
if('object'==typeof _0x2b422b){
'string'!=typeof _0x4029d6&&(_0x4fea64=_0x4fea64||_0x4029d6,_0x4029d6=void 0x0);
for(_0x48ddf9 in _0x2b422b)_0x3139a7(_0x5d1832,_0x48ddf9,_0x4029d6,_0x4fea64,_0x2b422b[_0x48ddf9],_0x53655b);
return _0x5d1832;

}if(null==_0x4fea64&&null==_0x439267?(_0x439267=_0x4029d6,_0x4fea64=_0x4029d6=void 0x0):null==_0x439267&&('string'==typeof _0x4029d6?(_0x439267=_0x4fea64,_0x4fea64=void 0x0):(_0x439267=_0x4fea64,_0x4fea64=_0x4029d6,_0x4029d6=void 0x0)),!0x1===_0x439267)_0x439267=_0x2fa1a1;
else if(!_0x439267)return _0x5d1832;
return 0x1===_0x53655b&&(_0x3db0f2=_0x439267,_0x439267=function(_0x2d8e7c){
return _0x4550a7()['off'](_0x2d8e7c),_0x3db0f2['apply'](this,arguments);

},_0x439267['guid']=_0x3db0f2['guid']||(_0x3db0f2['guid']=_0x4550a7['guid']++)),_0x5d1832['each'](function(){
_0x4550a7['event']['add'](this,_0x2b422b,_0x439267,_0x4fea64,_0x4029d6);

});

}function _0x30e495(_0x11109c,_0x4a73ed){
return _0x1ae504(_0x11109c,'table')&&_0x1ae504(0xb!==_0x4a73ed['nodeType']?_0x4a73ed:_0x4a73ed['firstChild'],'tr')?_0x4550a7('>tbody',_0x11109c)[0x0]||_0x11109c:_0x11109c;

}function _0x7347ec(_0x4988ff){
return _0x4988ff['type']=(null!==_0x4988ff['getAttribute']('type'))+'/'+_0x4988ff['type'],_0x4988ff;

}function _0x9465c0(_0x4afe65){
var _0x1a3488=_0x35b230['exec'](_0x4afe65['type']);
return _0x1a3488?_0x4afe65['type']=_0x1a3488[0x1]:_0x4afe65['removeAttribute']('type'),_0x4afe65;

}function _0x45a31d(_0x23c4e4,_0x552314){
var _0x45b62f,_0x5210ca,_0x3db682,_0x581ad7,_0x1ebb86,_0x355d5e;
if(0x1===_0x552314['nodeType']){
if(_0x466f01['hasData'](_0x23c4e4)&&(_0x45b62f=_0x466f01['access'](_0x23c4e4),_0x5210ca=_0x466f01['set'](_0x552314,_0x45b62f),_0x355d5e=_0x45b62f['events']))for(_0x3db682 in(delete _0x5210ca['handle'],_0x5210ca['events']={

},_0x355d5e)){
_0x45b62f=0x0;
for(_0x5210ca=_0x355d5e[_0x3db682]['length'];
_0x45b62f<_0x5210ca;
_0x45b62f++)_0x4550a7['event']['add'](_0x552314,_0x3db682,_0x355d5e[_0x3db682][_0x45b62f]);

}_0x310f79['hasData'](_0x23c4e4)&&(_0x581ad7=_0x310f79['access'](_0x23c4e4),_0x1ebb86=_0x4550a7['extend']({

},_0x581ad7),_0x310f79['set'](_0x552314,_0x1ebb86));

}
}function _0x178803(_0x46e1fa,_0x41723e,_0x594468,_0x570132){
_0x41723e=_0x1e9d1f['apply']([],_0x41723e);
var _0x1b2a7b,_0x2e029e,_0x2842a1,_0x14a784,_0x49326a=0x0,_0x5d79aa=_0x46e1fa['length'],_0x61721b=_0x5d79aa-0x1,_0x5eb3d7=_0x41723e[0x0],_0x114c3a=_0x4550a7['isFunction'](_0x5eb3d7);
if(_0x114c3a||0x1<_0x5d79aa&&'string'==typeof _0x5eb3d7&&!_0x2528ab['checkClone']&&_0x491c41['test'](_0x5eb3d7))return _0x46e1fa['each'](function(_0xc3bfd7){
var _0xfd0510=_0x46e1fa['eq'](_0xc3bfd7);
_0x114c3a&&(_0x41723e[0x0]=_0x5eb3d7['call'](this,_0xc3bfd7,_0xfd0510['html']()));
_0x178803(_0xfd0510,_0x41723e,_0x594468,_0x570132);

});
if(_0x5d79aa&&(_0x1b2a7b=_0x5a46f7(_0x41723e,_0x46e1fa[0x0]['ownerDocument'],!0x1,_0x46e1fa,_0x570132),_0x2e029e=_0x1b2a7b['firstChild'],0x1===_0x1b2a7b['childNodes']['length']&&(_0x1b2a7b=_0x2e029e),_0x2e029e||_0x570132)){
_0x2e029e=_0x4550a7['map'](_0x7f9271(_0x1b2a7b,'script'),_0x7347ec);
for(_0x2842a1=_0x2e029e['length'];
_0x49326a<_0x5d79aa;
_0x49326a++)_0x14a784=_0x1b2a7b,_0x49326a!==_0x61721b&&(_0x14a784=_0x4550a7['clone'](_0x14a784,!0x0,!0x0),_0x2842a1&&_0x4550a7['merge'](_0x2e029e,_0x7f9271(_0x14a784,'script'))),_0x594468['call'](_0x46e1fa[_0x49326a],_0x14a784,_0x49326a);
if(_0x2842a1){
_0x1b2a7b=_0x2e029e[_0x2e029e['length']-0x1]['ownerDocument'];
_0x4550a7['map'](_0x2e029e,_0x9465c0);
for(_0x49326a=0x0;
_0x49326a<_0x2842a1;
_0x49326a++)_0x14a784=_0x2e029e[_0x49326a],_0x649b28['test'](_0x14a784['type']||'')&&!_0x466f01['access'](_0x14a784,'globalEval')&&_0x4550a7['contains'](_0x1b2a7b,_0x14a784)&&(_0x14a784['src']?_0x4550a7['_evalUrl']&&_0x4550a7['_evalUrl'](_0x14a784['src']):_0x573c5d(_0x14a784['textContent']['replace'](_0x46f68c,''),_0x1b2a7b));

}
}return _0x46e1fa;

}function _0x2e0ef0(_0x197370,_0x2b73eb,_0x3531d9){
for(var _0x1d2b78=_0x2b73eb?_0x4550a7['filter'](_0x2b73eb,_0x197370):_0x197370,_0x214443=0x0;
null!=(_0x2b73eb=_0x1d2b78[_0x214443]);
_0x214443++)_0x3531d9||0x1!==_0x2b73eb['nodeType']||_0x4550a7['cleanData'](_0x7f9271(_0x2b73eb)),_0x2b73eb['parentNode']&&(_0x3531d9&&_0x4550a7['contains'](_0x2b73eb['ownerDocument'],_0x2b73eb)&&_0x3e13a0(_0x7f9271(_0x2b73eb,'script')),_0x2b73eb['parentNode']['removeChild'](_0x2b73eb));
return _0x197370;

}function _0x5140de(_0x206e04,_0x2fee57,_0x45e772){
var _0x57ec95,_0x12e539,_0x5d05a1,_0x32456b,_0x54fa1b=_0x206e04['style'];
return _0x45e772=_0x45e772||_0x13a519(_0x206e04),_0x45e772&&(_0x32456b=_0x45e772['getPropertyValue'](_0x2fee57)||_0x45e772[_0x2fee57],''!==_0x32456b||_0x4550a7['contains'](_0x206e04['ownerDocument'],_0x206e04)||(_0x32456b=_0x4550a7['style'](_0x206e04,_0x2fee57)),!_0x2528ab['pixelMarginRight']()&&_0x31894a['test'](_0x32456b)&&_0xd9bd47['test'](_0x2fee57)&&(_0x57ec95=_0x54fa1b['width'],_0x12e539=_0x54fa1b['minWidth'],_0x5d05a1=_0x54fa1b['maxWidth'],_0x54fa1b['minWidth']=_0x54fa1b['maxWidth']=_0x54fa1b['width']=_0x32456b,_0x32456b=_0x45e772['width'],_0x54fa1b['width']=_0x57ec95,_0x54fa1b['minWidth']=_0x12e539,_0x54fa1b['maxWidth']=_0x5d05a1)),void 0x0!==_0x32456b?_0x32456b+'':_0x32456b;

}function _0x1a9357(_0x506bee,_0x5ce154){
return{
'get':function(){
return _0x506bee()?void delete this['get']:(this['get']=_0x5ce154)['apply'](this,arguments);

}
};

}function _0x286fe0(_0x1b4d56){
var _0x228987=_0x4550a7['cssProps'][_0x1b4d56];
if(!_0x228987){
var _0x228987=_0x4550a7['cssProps'],_0x57366d;
_0x4492bb:if(_0x57366d=_0x1b4d56,!(_0x57366d in _0x55455f)){
for(var _0x175f38=_0x57366d[0x0]['toUpperCase']()+_0x57366d['slice'](0x1),_0x5812a7=_0x3224c0['length'];
_0x5812a7--;
)if(_0x57366d=_0x3224c0[_0x5812a7]+_0x175f38,_0x57366d in _0x55455f)break _0x4492bb;
_0x57366d=void 0x0;

}_0x228987=_0x228987[_0x1b4d56]=_0x57366d||_0x1b4d56;

}return _0x228987;

}function _0x52120d(_0x1637b7,_0x3c1ee1,_0x56ce83){
return(_0x1637b7=_0x9e6545['exec'](_0x3c1ee1))?Math['max'](0x0,_0x1637b7[0x2]-(_0x56ce83||0x0))+(_0x1637b7[0x3]||'px'):_0x3c1ee1;

}function _0x11a1e0(_0x273794,_0x5e7374,_0x2ac2b8,_0x10e044,_0x230ad3){
var _0x335555=0x0;
for(_0x5e7374=_0x2ac2b8===(_0x10e044?'border':'content')?0x4:'width'===_0x5e7374?0x1:0x0;
0x4>_0x5e7374;
_0x5e7374+=0x2)'margin'===_0x2ac2b8&&(_0x335555+=_0x4550a7['css'](_0x273794,_0x2ac2b8+_0x22fc88[_0x5e7374],!0x0,_0x230ad3)),_0x10e044?('content'===_0x2ac2b8&&(_0x335555-=_0x4550a7['css'](_0x273794,'padding'+_0x22fc88[_0x5e7374],!0x0,_0x230ad3)),'margin'!==_0x2ac2b8&&(_0x335555-=_0x4550a7['css'](_0x273794,'border'+_0x22fc88[_0x5e7374]+'Width',!0x0,_0x230ad3))):(_0x335555+=_0x4550a7['css'](_0x273794,'padding'+_0x22fc88[_0x5e7374],!0x0,_0x230ad3),'padding'!==_0x2ac2b8&&(_0x335555+=_0x4550a7['css'](_0x273794,'border'+_0x22fc88[_0x5e7374]+'Width',!0x0,_0x230ad3)));
return _0x335555;

}function _0x52c19c(_0x1e0345,_0x47fa30,_0xd5175){
var _0x2c19ef,_0x4d55cd=_0x13a519(_0x1e0345),_0x34c032=_0x5140de(_0x1e0345,_0x47fa30,_0x4d55cd),_0xbb335a='border-box'===_0x4550a7['css'](_0x1e0345,'boxSizing',!0x1,_0x4d55cd);
return _0x31894a['test'](_0x34c032)?_0x34c032:(_0x2c19ef=_0xbb335a&&(_0x2528ab['boxSizingReliable']()||_0x34c032===_0x1e0345['style'][_0x47fa30]),'auto'===_0x34c032&&(_0x34c032=_0x1e0345['offset'+_0x47fa30[0x0]['toUpperCase']()+_0x47fa30['slice'](0x1)]),_0x34c032=parseFloat(_0x34c032)||0x0,_0x34c032+_0x11a1e0(_0x1e0345,_0x47fa30,_0xd5175||(_0xbb335a?'border':'content'),_0x2c19ef,_0x4d55cd)+'px');

}function _0x56530b(_0x21dc79,_0x13a4bf,_0x3f7a9e,_0x2a3921,_0x449cbc){
return new _0x56530b['prototype']['init'](_0x21dc79,_0x13a4bf,_0x3f7a9e,_0x2a3921,_0x449cbc);

}function _0x475513(){
_0x597385&&(!0x1===_0x161924['hidden']&&_0x5c872e['requestAnimationFrame']?_0x5c872e['requestAnimationFrame'](_0x475513):_0x5c872e['setTimeout'](_0x475513,_0x4550a7['fx']['interval']),_0x4550a7['fx']['tick']());

}function _0x4f6fda(){
return _0x5c872e['setTimeout'](function(){
_0x3c07e8=void 0x0;

}),_0x3c07e8=_0x4550a7['now']();

}function _0x2223bb(_0x5842ce,_0x256a14){
var _0x1b9ccb,_0x536a0=0x0,_0x1269a3={
'height':_0x5842ce
};
for(_0x256a14=_0x256a14?0x1:0x0;
0x4>_0x536a0;
_0x536a0+=0x2-_0x256a14)_0x1b9ccb=_0x22fc88[_0x536a0],_0x1269a3['margin'+_0x1b9ccb]=_0x1269a3['padding'+_0x1b9ccb]=_0x5842ce;
return _0x256a14&&(_0x1269a3['opacity']=_0x1269a3['width']=_0x5842ce),_0x1269a3;

}function _0x11326e(_0x5bea75,_0x13d601,_0x3bd025){
for(var _0x1d29fd,_0x4bbbe9=(_0xc6a5f1['tweeners'][_0x13d601]||[])['concat'](_0xc6a5f1['tweeners']['*']),_0x41d2e7=0x0,_0x513055=_0x4bbbe9['length'];
_0x41d2e7<_0x513055;
_0x41d2e7++)if(_0x1d29fd=_0x4bbbe9[_0x41d2e7]['call'](_0x3bd025,_0x13d601,_0x5bea75))return _0x1d29fd;

}function _0xc6a5f1(_0xb9933d,_0x54755d,_0x4268cf){
var _0x46b097,_0xb0bc59,_0x4ad39c=0x0,_0x3d855e=_0xc6a5f1['prefilters']['length'],_0x1c4de3=_0x4550a7['Deferred']()['always'](function(){
delete _0xe27b06['elem'];

}),_0xe27b06=function(){
if(_0xb0bc59)return!0x1;
for(var _0x5200eb=_0x3c07e8||_0x4f6fda(),_0x5200eb=Math['max'](0x0,_0xdcd379['startTime']+_0xdcd379['duration']-_0x5200eb),_0x1cc9dc=0x1-(_0x5200eb/_0xdcd379['duration']||0x0),_0x483b5d=0x0,_0x213007=_0xdcd379['tweens']['length'];
_0x483b5d<_0x213007;
_0x483b5d++)_0xdcd379['tweens'][_0x483b5d]['run'](_0x1cc9dc);
return _0x1c4de3['notifyWith'](_0xb9933d,[_0xdcd379,_0x1cc9dc,_0x5200eb]),0x1>_0x1cc9dc&&_0x213007?_0x5200eb:(_0x213007||_0x1c4de3['notifyWith'](_0xb9933d,[_0xdcd379,0x1,0x0]),_0x1c4de3['resolveWith'](_0xb9933d,[_0xdcd379]),!0x1);

},_0xdcd379=_0x1c4de3['promise']({
'elem':_0xb9933d,'props':_0x4550a7['extend']({

},_0x54755d),'opts':_0x4550a7['extend'](!0x0,{
'specialEasing':{

},'easing':_0x4550a7['easing']['_default']
},_0x4268cf),'originalProperties':_0x54755d,'originalOptions':_0x4268cf,'startTime':_0x3c07e8||_0x4f6fda(),'duration':_0x4268cf['duration'],'tweens':[],'createTween':function(_0x2cc50e,_0x4214f7){
var _0x2fdc7d=_0x4550a7['Tween'](_0xb9933d,_0xdcd379['opts'],_0x2cc50e,_0x4214f7,_0xdcd379['opts']['specialEasing'][_0x2cc50e]||_0xdcd379['opts']['easing']);
return _0xdcd379['tweens']['push'](_0x2fdc7d),_0x2fdc7d;

},'stop':function(_0x387e4a){
var _0x58a998=0x0,_0x41e2e8=_0x387e4a?_0xdcd379['tweens']['length']:0x0;
if(_0xb0bc59)return this;
for(_0xb0bc59=!0x0;
_0x58a998<_0x41e2e8;
_0x58a998++)_0xdcd379['tweens'][_0x58a998]['run'](0x1);
return _0x387e4a?(_0x1c4de3['notifyWith'](_0xb9933d,[_0xdcd379,0x1,0x0]),_0x1c4de3['resolveWith'](_0xb9933d,[_0xdcd379,_0x387e4a])):_0x1c4de3['rejectWith'](_0xb9933d,[_0xdcd379,_0x387e4a]),this;

}
});
_0x54755d=_0xdcd379['props'];
_0x4268cf=_0xdcd379['opts']['specialEasing'];
var _0xb08308,_0x5c8e09,_0x1f7609,_0x3a2943;
for(_0x46b097 in _0x54755d)if(_0xb08308=_0x4550a7['camelCase'](_0x46b097),_0x5c8e09=_0x4268cf[_0xb08308],_0x1f7609=_0x54755d[_0x46b097],Array['isArray'](_0x1f7609)&&(_0x5c8e09=_0x1f7609[0x1],_0x1f7609=_0x54755d[_0x46b097]=_0x1f7609[0x0]),_0x46b097!==_0xb08308&&(_0x54755d[_0xb08308]=_0x1f7609,delete _0x54755d[_0x46b097]),_0x3a2943=_0x4550a7['cssHooks'][_0xb08308],_0x3a2943&&'expand'in _0x3a2943)for(_0x46b097 in(_0x1f7609=_0x3a2943['expand'](_0x1f7609),delete _0x54755d[_0xb08308],_0x1f7609))_0x46b097 in _0x54755d||(_0x54755d[_0x46b097]=_0x1f7609[_0x46b097],_0x4268cf[_0x46b097]=_0x5c8e09);
else _0x4268cf[_0xb08308]=_0x5c8e09;
for(;
_0x4ad39c<_0x3d855e;
_0x4ad39c++)if(_0x46b097=_0xc6a5f1['prefilters'][_0x4ad39c]['call'](_0xdcd379,_0xb9933d,_0x54755d,_0xdcd379['opts']))return _0x4550a7['isFunction'](_0x46b097['stop'])&&(_0x4550a7['_queueHooks'](_0xdcd379['elem'],_0xdcd379['opts']['queue'])['stop']=_0x4550a7['proxy'](_0x46b097['stop'],_0x46b097)),_0x46b097;
return _0x4550a7['map'](_0x54755d,_0x11326e,_0xdcd379),_0x4550a7['isFunction'](_0xdcd379['opts']['start'])&&_0xdcd379['opts']['start']['call'](_0xb9933d,_0xdcd379),_0xdcd379['progress'](_0xdcd379['opts']['progress'])['done'](_0xdcd379['opts']['done'],_0xdcd379['opts']['complete'])['fail'](_0xdcd379['opts']['fail'])['always'](_0xdcd379['opts']['always']),_0x4550a7['fx']['timer'](_0x4550a7['extend'](_0xe27b06,{
'elem':_0xb9933d,'anim':_0xdcd379,'queue':_0xdcd379['opts']['queue']
})),_0xdcd379;

}function _0x2ab219(_0x55e891){
return(_0x55e891['match'](_0x368a82)||[])['join']('\x20');

}function _0x2c31fc(_0x5d96d0){
return _0x5d96d0['getAttribute']&&_0x5d96d0['getAttribute']('class')||'';

}function _0x10cb5d(_0x52c3e0,_0x2d371c,_0x58f351,_0x16f5dd){
var _0x17cfe2;
if(Array['isArray'](_0x2d371c))_0x4550a7['each'](_0x2d371c,function(_0x12b98a,_0x5c5789){
_0x58f351||_0x3739f0['test'](_0x52c3e0)?_0x16f5dd(_0x52c3e0,_0x5c5789):_0x10cb5d(_0x52c3e0+'['+('object'==typeof _0x5c5789&&null!=_0x5c5789?_0x12b98a:'')+']',_0x5c5789,_0x58f351,_0x16f5dd);

});
else if(_0x58f351||'object'!==_0x4550a7['type'](_0x2d371c))_0x16f5dd(_0x52c3e0,_0x2d371c);
else for(_0x17cfe2 in _0x2d371c)_0x10cb5d(_0x52c3e0+'['+_0x17cfe2+']',_0x2d371c[_0x17cfe2],_0x58f351,_0x16f5dd);

}function _0xbc613f(_0x3c7e51){
return function(_0x353175,_0x3c75e6){
'string'!=typeof _0x353175&&(_0x3c75e6=_0x353175,_0x353175='*');
var _0xf1324a,_0x16914c=0x0,_0x418776=_0x353175['toLowerCase']()['match'](_0x368a82)||[];
if(_0x4550a7['isFunction'](_0x3c75e6))for(;
_0xf1324a=_0x418776[_0x16914c++];
)'+'===_0xf1324a[0x0]?(_0xf1324a=_0xf1324a['slice'](0x1)||'*',(_0x3c7e51[_0xf1324a]=_0x3c7e51[_0xf1324a]||[])['unshift'](_0x3c75e6)):(_0x3c7e51[_0xf1324a]=_0x3c7e51[_0xf1324a]||[])['push'](_0x3c75e6);

};

}function _0x253859(_0x11b260,_0x31db3e,_0x5caccd,_0x32df86){
function _0x406f9e(_0x3a466d){
var _0x11bb66;
return _0x43623a[_0x3a466d]=!0x0,_0x4550a7['each'](_0x11b260[_0x3a466d]||[],function(_0x1af4dc,_0x174d0c){
var _0x393f0d=_0x174d0c(_0x31db3e,_0x5caccd,_0x32df86);
return'string'!=typeof _0x393f0d||_0xd3fdd0||_0x43623a[_0x393f0d]?_0xd3fdd0?!(_0x11bb66=_0x393f0d):void 0x0:(_0x31db3e['dataTypes']['unshift'](_0x393f0d),_0x406f9e(_0x393f0d),!0x1);

}),_0x11bb66;

}var _0x43623a={

},_0xd3fdd0=_0x11b260===_0x206402;
return _0x406f9e(_0x31db3e['dataTypes'][0x0])||!_0x43623a['*']&&_0x406f9e('*');

}function _0x3bd5d9(_0x4c818f,_0x56558d){
var _0xe61a48,_0x156cbc,_0x48ba23=_0x4550a7['ajaxSettings']['flatOptions']||{

};
for(_0xe61a48 in _0x56558d)void 0x0!==_0x56558d[_0xe61a48]&&((_0x48ba23[_0xe61a48]?_0x4c818f:_0x156cbc||(_0x156cbc={

}))[_0xe61a48]=_0x56558d[_0xe61a48]);
return _0x156cbc&&_0x4550a7['extend'](!0x0,_0x4c818f,_0x156cbc),_0x4c818f;

}var _0x463eb0=[],_0x161924=_0x5c872e['document'],_0x3646d1=Object['getPrototypeOf'],_0x452e80=_0x463eb0['slice'],_0x1e9d1f=_0x463eb0['concat'],_0x2e55c9=_0x463eb0['push'],_0x268633=_0x463eb0['indexOf'],_0x584298={

},_0x4dea9b=_0x584298['toString'],_0x553c03=_0x584298['hasOwnProperty'],_0xf8d0d=_0x553c03['toString'],_0x1ebada=_0xf8d0d['call'](Object),_0x2528ab={

},_0x4550a7=function(_0x14d344,_0x709dd5){
return new _0x4550a7['fn']['init'](_0x14d344,_0x709dd5);

},_0xae495=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x40afac=/^-ms-/,_0x52009d=/-([a-z])/g,_0x37d45a=function(_0x14ca40,_0x35f80e){
return _0x35f80e['toUpperCase']();

};
_0x4550a7['fn']=_0x4550a7['prototype']={
'jquery':'3.2.1','constructor':_0x4550a7,'length':0x0,'toArray':function(){
return _0x452e80['call'](this);

},'get':function(_0x6d4c0c){
return null==_0x6d4c0c?_0x452e80['call'](this):0x0>_0x6d4c0c?this[_0x6d4c0c+this['length']]:this[_0x6d4c0c];

},'pushStack':function(_0x4d35fe){
_0x4d35fe=_0x4550a7['merge'](this['constructor'](),_0x4d35fe);
return _0x4d35fe['prevObject']=this,_0x4d35fe;

},'each':function(_0x4377f5){
return _0x4550a7['each'](this,_0x4377f5);

},'map':function(_0x5e44a8){
return this['pushStack'](_0x4550a7['map'](this,function(_0x2d6d3f,_0x573bc3){
return _0x5e44a8['call'](_0x2d6d3f,_0x573bc3,_0x2d6d3f);

}));

},'slice':function(){
return this['pushStack'](_0x452e80['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x19c613){
var _0x2e09ca=this['length'];
_0x19c613=+_0x19c613+(0x0>_0x19c613?_0x2e09ca:0x0);
return this['pushStack'](0x0<=_0x19c613&&_0x19c613<_0x2e09ca?[this[_0x19c613]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x2e55c9,'sort':_0x463eb0['sort'],'splice':_0x463eb0['splice']
};
_0x4550a7['extend']=_0x4550a7['fn']['extend']=function(){
var _0x2a0820,_0x1b13e2,_0xae3a7,_0x6113f5,_0x59716f,_0x36e1f2,_0x3063ba=arguments[0x0]||{

},_0x13d262=0x1,_0x272994=arguments['length'],_0x5d587f=!0x1;
'boolean'==typeof _0x3063ba&&(_0x5d587f=_0x3063ba,_0x3063ba=arguments[_0x13d262]||{

},_0x13d262++);
'object'==typeof _0x3063ba||_0x4550a7['isFunction'](_0x3063ba)||(_0x3063ba={

});
for(_0x13d262===_0x272994&&(_0x3063ba=this,_0x13d262--);
_0x13d262<_0x272994;
_0x13d262++)if(null!=(_0x2a0820=arguments[_0x13d262]))for(_0x1b13e2 in _0x2a0820)_0xae3a7=_0x3063ba[_0x1b13e2],_0x6113f5=_0x2a0820[_0x1b13e2],_0x3063ba!==_0x6113f5&&(_0x5d587f&&_0x6113f5&&(_0x4550a7['isPlainObject'](_0x6113f5)||(_0x59716f=Array['isArray'](_0x6113f5)))?(_0x59716f?(_0x59716f=!0x1,_0x36e1f2=_0xae3a7&&Array['isArray'](_0xae3a7)?_0xae3a7:[]):_0x36e1f2=_0xae3a7&&_0x4550a7['isPlainObject'](_0xae3a7)?_0xae3a7:{

},_0x3063ba[_0x1b13e2]=_0x4550a7['extend'](_0x5d587f,_0x36e1f2,_0x6113f5)):void 0x0!==_0x6113f5&&(_0x3063ba[_0x1b13e2]=_0x6113f5));
return _0x3063ba;

};
_0x4550a7['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x1a2fcb){
throw Error(_0x1a2fcb);

},'noop':function(){

},'isFunction':function(_0x217fde){
return'function'===_0x4550a7['type'](_0x217fde);

},'isWindow':function(_0x228a31){
return null!=_0x228a31&&_0x228a31===_0x228a31['window'];

},'isNumeric':function(_0x39e9bd){
var _0x328d59=_0x4550a7['type'](_0x39e9bd);
return('number'===_0x328d59||'string'===_0x328d59)&&!isNaN(_0x39e9bd-parseFloat(_0x39e9bd));

},'isPlainObject':function(_0x5b051a){
var _0x20d411,_0x5bb327;
return!(!_0x5b051a||'[object\x20Object]'!==_0x4dea9b['call'](_0x5b051a))&&(!(_0x20d411=_0x3646d1(_0x5b051a))||(_0x5bb327=_0x553c03['call'](_0x20d411,'constructor')&&_0x20d411['constructor'],'function'==typeof _0x5bb327&&_0xf8d0d['call'](_0x5bb327)===_0x1ebada));

},'isEmptyObject':function(_0x5850d2){
for(var _0x2b9407 in _0x5850d2)return!0x1;
return!0x0;

},'type':function(_0x457e71){
return null==_0x457e71?_0x457e71+'':'object'==typeof _0x457e71||'function'==typeof _0x457e71?_0x584298[_0x4dea9b['call'](_0x457e71)]||'object':typeof _0x457e71;

},'globalEval':function(_0x4fcf49){
_0x573c5d(_0x4fcf49);

},'camelCase':function(_0xb25eec){
return _0xb25eec['replace'](_0x40afac,'ms-')['replace'](_0x52009d,_0x37d45a);

},'each':function(_0x175dca,_0x5c66bd){
var _0x196b70,_0x3c7f89=0x0;
if(_0x2864e0(_0x175dca))for(_0x196b70=_0x175dca['length'];
_0x3c7f89<_0x196b70&&!0x1!==_0x5c66bd['call'](_0x175dca[_0x3c7f89],_0x3c7f89,_0x175dca[_0x3c7f89]);
_0x3c7f89++);
else for(_0x3c7f89 in _0x175dca)if(!0x1===_0x5c66bd['call'](_0x175dca[_0x3c7f89],_0x3c7f89,_0x175dca[_0x3c7f89]))break;
return _0x175dca;

},'trim':function(_0x139b49){
return null==_0x139b49?'':(_0x139b49+'')['replace'](_0xae495,'');

},'makeArray':function(_0x38ce7a,_0xcee087){
var _0x356128=_0xcee087||[];
return null!=_0x38ce7a&&(_0x2864e0(Object(_0x38ce7a))?_0x4550a7['merge'](_0x356128,'string'==typeof _0x38ce7a?[_0x38ce7a]:_0x38ce7a):_0x2e55c9['call'](_0x356128,_0x38ce7a)),_0x356128;

},'inArray':function(_0x146c6f,_0x518253,_0x291b9c){
return null==_0x518253?-0x1:_0x268633['call'](_0x518253,_0x146c6f,_0x291b9c);

},'merge':function(_0x5b9053,_0x14de99){
for(var _0x24567a=+_0x14de99['length'],_0xabe63e=0x0,_0x472be1=_0x5b9053['length'];
_0xabe63e<_0x24567a;
_0xabe63e++)_0x5b9053[_0x472be1++]=_0x14de99[_0xabe63e];
return _0x5b9053['length']=_0x472be1,_0x5b9053;

},'grep':function(_0x216888,_0x79b4f8,_0x240edc){
for(var _0xa58305=[],_0xc033df=0x0,_0x207716=_0x216888['length'],_0x1cf332=!_0x240edc;
_0xc033df<_0x207716;
_0xc033df++)_0x240edc=!_0x79b4f8(_0x216888[_0xc033df],_0xc033df),_0x240edc!==_0x1cf332&&_0xa58305['push'](_0x216888[_0xc033df]);
return _0xa58305;

},'map':function(_0x20b846,_0x5896e1,_0x3f0f19){
var _0x4a5809,_0x5d597e,_0x35e30e=0x0,_0x3687ec=[];
if(_0x2864e0(_0x20b846))for(_0x4a5809=_0x20b846['length'];
_0x35e30e<_0x4a5809;
_0x35e30e++)_0x5d597e=_0x5896e1(_0x20b846[_0x35e30e],_0x35e30e,_0x3f0f19),null!=_0x5d597e&&_0x3687ec['push'](_0x5d597e);
else for(_0x35e30e in _0x20b846)_0x5d597e=_0x5896e1(_0x20b846[_0x35e30e],_0x35e30e,_0x3f0f19),null!=_0x5d597e&&_0x3687ec['push'](_0x5d597e);
return _0x1e9d1f['apply']([],_0x3687ec);

},'guid':0x1,'proxy':function(_0x53024a,_0x163122){
var _0x533432,_0x34fc30,_0x1a32d2;
if('string'==typeof _0x163122&&(_0x533432=_0x53024a[_0x163122],_0x163122=_0x53024a,_0x53024a=_0x533432),_0x4550a7['isFunction'](_0x53024a))return _0x34fc30=_0x452e80['call'](arguments,0x2),_0x1a32d2=function(){
return _0x53024a['apply'](_0x163122||this,_0x34fc30['concat'](_0x452e80['call'](arguments)));

},_0x1a32d2['guid']=_0x53024a['guid']=_0x53024a['guid']||_0x4550a7['guid']++,_0x1a32d2;

},'now':Date['now'],'support':_0x2528ab
});
'function'==typeof Symbol&&(_0x4550a7['fn'][Symbol['iterator']]=_0x463eb0[Symbol['iterator']]);
_0x4550a7['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x13f20d,_0x15515b){
_0x584298['[object\x20'+_0x15515b+']']=_0x15515b['toLowerCase']();

});
var _0x27b0aa,_0x41f03d=_0x5c872e,_0x51f59a=function(_0x2fe773,_0x48c9f4,_0x5be5d1,_0x2e43ab){
var _0x44dbf7,_0x1428d0,_0x3d2607,_0x1eba36,_0x346937,_0x41f47e=_0x48c9f4&&_0x48c9f4['ownerDocument'],_0x678b07=_0x48c9f4?_0x48c9f4['nodeType']:0x9;
if(_0x5be5d1=_0x5be5d1||[],'string'!=typeof _0x2fe773||!_0x2fe773||0x1!==_0x678b07&&0x9!==_0x678b07&&0xb!==_0x678b07)return _0x5be5d1;
if(!_0x2e43ab&&((_0x48c9f4?_0x48c9f4['ownerDocument']||_0x48c9f4:_0x28d2ab)!==_0x1496a4&&_0x205f29(_0x48c9f4),_0x48c9f4=_0x48c9f4||_0x1496a4,_0x11702c)){
if(0xb!==_0x678b07&&(_0x1eba36=_0x1ed067['exec'](_0x2fe773)))if(_0x44dbf7=_0x1eba36[0x1])if(0x9===_0x678b07){
if(!(_0x1428d0=_0x48c9f4['getElementById'](_0x44dbf7)))return _0x5be5d1;
if(_0x1428d0['id']===_0x44dbf7)return _0x5be5d1['push'](_0x1428d0),_0x5be5d1;

}else{
if(_0x41f47e&&(_0x1428d0=_0x41f47e['getElementById'](_0x44dbf7))&&_0x3c8ee9(_0x48c9f4,_0x1428d0)&&_0x1428d0['id']===_0x44dbf7)return _0x5be5d1['push'](_0x1428d0),_0x5be5d1;

}else{
if(_0x1eba36[0x2])return _0x617c11['apply'](_0x5be5d1,_0x48c9f4['getElementsByTagName'](_0x2fe773)),_0x5be5d1;
if((_0x44dbf7=_0x1eba36[0x3])&&_0x3e53e7['getElementsByClassName']&&_0x48c9f4['getElementsByClassName'])return _0x617c11['apply'](_0x5be5d1,_0x48c9f4['getElementsByClassName'](_0x44dbf7)),_0x5be5d1;

}if(_0x3e53e7['qsa']&&!_0x5d1984[_0x2fe773+'\x20']&&(!_0x417263||!_0x417263['test'](_0x2fe773))){
if(0x1!==_0x678b07)_0x41f47e=_0x48c9f4,_0x346937=_0x2fe773;
else if('object'!==_0x48c9f4['nodeName']['toLowerCase']()){
(_0x3d2607=_0x48c9f4['getAttribute']('id'))?_0x3d2607=_0x3d2607['replace'](_0x36e057,_0x1c829e):_0x48c9f4['setAttribute']('id',_0x3d2607=_0x1508e5);
_0x1428d0=_0x1b7134(_0x2fe773);
for(_0x44dbf7=_0x1428d0['length'];
_0x44dbf7--;
)_0x1428d0[_0x44dbf7]='#'+_0x3d2607+'\x20'+_0x3fb990(_0x1428d0[_0x44dbf7]);
_0x346937=_0x1428d0['join'](',');
_0x41f47e=_0x5a0b08['test'](_0x2fe773)&&_0x24ab7c(_0x48c9f4['parentNode'])||_0x48c9f4;

}if(_0x346937)try{
return _0x617c11['apply'](_0x5be5d1,_0x41f47e['querySelectorAll'](_0x346937)),_0x5be5d1;

}catch(_0x54d5e4){

}finally{
_0x3d2607===_0x1508e5&&_0x48c9f4['removeAttribute']('id');

}
}
}return _0xf0cdb5(_0x2fe773['replace'](_0x2c6e2d,'$1'),_0x48c9f4,_0x5be5d1,_0x2e43ab);

},_0x44a491=function(){
function _0x1c66cd(_0xd4020a,_0x4d036a){
return _0x1859d8['push'](_0xd4020a+'\x20')>_0x5a8a32['cacheLength']&&delete _0x1c66cd[_0x1859d8['shift']()],_0x1c66cd[_0xd4020a+'\x20']=_0x4d036a;

}var _0x1859d8=[];
return _0x1c66cd;

},_0x54171c=function(_0x2c73d6){
return _0x2c73d6[_0x1508e5]=!0x0,_0x2c73d6;

},_0x5cb21f=function(_0x2be610){
var _0x1c1d9f=_0x1496a4['createElement']('fieldset');
try{
return!!_0x2be610(_0x1c1d9f);

}catch(_0xbb2b1f){
return!0x1;

}finally{
_0x1c1d9f['parentNode']&&_0x1c1d9f['parentNode']['removeChild'](_0x1c1d9f);

}
},_0x624391=function(_0x3f039f,_0x4e088a){
for(var _0x551151=_0x3f039f['split']('|'),_0x560d73=_0x551151['length'];
_0x560d73--;
)_0x5a8a32['attrHandle'][_0x551151[_0x560d73]]=_0x4e088a;

},_0x8db636=function(_0x395307,_0x616dd4){
var _0x22d575=_0x616dd4&&_0x395307,_0x53bcee=_0x22d575&&0x1===_0x395307['nodeType']&&0x1===_0x616dd4['nodeType']&&_0x395307['sourceIndex']-_0x616dd4['sourceIndex'];
if(_0x53bcee)return _0x53bcee;
if(_0x22d575)for(;
_0x22d575=_0x22d575['nextSibling'];
)if(_0x22d575===_0x616dd4)return-0x1;
return _0x395307?0x1:-0x1;

},_0x594e84=function(_0x729bf1){
return function(_0x4e35b3){
return'input'===_0x4e35b3['nodeName']['toLowerCase']()&&_0x4e35b3['type']===_0x729bf1;

};

},_0x3b61b0=function(_0x57f0ed){
return function(_0x175b42){
var _0x16331b=_0x175b42['nodeName']['toLowerCase']();
return('input'===_0x16331b||'button'===_0x16331b)&&_0x175b42['type']===_0x57f0ed;

};

},_0x34190e=function(_0xc947ea){
return function(_0x4c8ddb){
return'form'in _0x4c8ddb?_0x4c8ddb['parentNode']&&!0x1===_0x4c8ddb['disabled']?'label'in _0x4c8ddb?'label'in _0x4c8ddb['parentNode']?_0x4c8ddb['parentNode']['disabled']===_0xc947ea:_0x4c8ddb['disabled']===_0xc947ea:_0x4c8ddb['isDisabled']===_0xc947ea||_0x4c8ddb['isDisabled']!==!_0xc947ea&&_0x1fcf16(_0x4c8ddb)===_0xc947ea:_0x4c8ddb['disabled']===_0xc947ea:'label'in _0x4c8ddb&&_0x4c8ddb['disabled']===_0xc947ea;

};

},_0x5e1276=function(_0x168c62){
return _0x54171c(function(_0x109bae){
return _0x109bae=+_0x109bae,_0x54171c(function(_0x34a08e,_0x1bbf01){
for(var _0x5c6ea6,_0x29dd42=_0x168c62([],_0x34a08e['length'],_0x109bae),_0x54638f=_0x29dd42['length'];
_0x54638f--;
)_0x34a08e[_0x5c6ea6=_0x29dd42[_0x54638f]]&&(_0x34a08e[_0x5c6ea6]=!(_0x1bbf01[_0x5c6ea6]=_0x34a08e[_0x5c6ea6]));

});

});

},_0x24ab7c=function(_0x2c5f95){
return _0x2c5f95&&'undefined'!=typeof _0x2c5f95['getElementsByTagName']&&_0x2c5f95;

},_0x123c29=function(){

},_0x3fb990=function(_0x39a644){
for(var _0x502b89=0x0,_0x530bc2=_0x39a644['length'],_0x33a28d='';
_0x502b89<_0x530bc2;
_0x502b89++)_0x33a28d+=_0x39a644[_0x502b89]['value'];
return _0x33a28d;

},_0x3da6d8=function(_0x2db9f4,_0x356bc1,_0x313633){
var _0x36db2d=_0x356bc1['dir'],_0x285e46=_0x356bc1['next'],_0x3d70a0=_0x285e46||_0x36db2d,_0x567678=_0x313633&&'parentNode'===_0x3d70a0,_0x477447=_0x2428d1++;
return _0x356bc1['first']?function(_0x35cfd8,_0x2fb72a,_0x455648){
for(;
_0x35cfd8=_0x35cfd8[_0x36db2d];
)if(0x1===_0x35cfd8['nodeType']||_0x567678)return _0x2db9f4(_0x35cfd8,_0x2fb72a,_0x455648);
return!0x1;

}:function(_0xe734bf,_0x56a775,_0x4adfc5){
var _0x534830,_0x44049e,_0x5d369a,_0x2f2fce=[_0x5b305c,_0x477447];
if(_0x4adfc5)for(;
_0xe734bf=_0xe734bf[_0x36db2d];
){
if((0x1===_0xe734bf['nodeType']||_0x567678)&&_0x2db9f4(_0xe734bf,_0x56a775,_0x4adfc5))return!0x0;

}else for(;
_0xe734bf=_0xe734bf[_0x36db2d];
)if(0x1===_0xe734bf['nodeType']||_0x567678)if(_0x5d369a=_0xe734bf[_0x1508e5]||(_0xe734bf[_0x1508e5]={

}),_0x44049e=_0x5d369a[_0xe734bf['uniqueID']]||(_0x5d369a[_0xe734bf['uniqueID']]={

}),_0x285e46&&_0x285e46===_0xe734bf['nodeName']['toLowerCase']())_0xe734bf=_0xe734bf[_0x36db2d]||_0xe734bf;
else{
if((_0x534830=_0x44049e[_0x3d70a0])&&_0x534830[0x0]===_0x5b305c&&_0x534830[0x1]===_0x477447)return _0x2f2fce[0x2]=_0x534830[0x2];
if(_0x44049e[_0x3d70a0]=_0x2f2fce,_0x2f2fce[0x2]=_0x2db9f4(_0xe734bf,_0x56a775,_0x4adfc5))return!0x0;

}return!0x1;

};

},_0x255df3=function(_0x437aaf){
return 0x1<_0x437aaf['length']?function(_0x1c1e20,_0x22fe8e,_0x2586c3){
for(var _0x6b263b=_0x437aaf['length'];
_0x6b263b--;
)if(!_0x437aaf[_0x6b263b](_0x1c1e20,_0x22fe8e,_0x2586c3))return!0x1;
return!0x0;

}:_0x437aaf[0x0];

},_0x47f9e7=function(_0x194833,_0x2b29ba,_0x52bcf1,_0x8f7613,_0x203ecb){
for(var _0x1ef8b2,_0x22a5e9=[],_0x1b8eea=0x0,_0x52c425=_0x194833['length'],_0x4f5d06=null!=_0x2b29ba;
_0x1b8eea<_0x52c425;
_0x1b8eea++)(_0x1ef8b2=_0x194833[_0x1b8eea])&&(_0x52bcf1&&!_0x52bcf1(_0x1ef8b2,_0x8f7613,_0x203ecb)||(_0x22a5e9['push'](_0x1ef8b2),_0x4f5d06&&_0x2b29ba['push'](_0x1b8eea)));
return _0x22a5e9;

},_0x5b0c8a=function(_0x1abfc3,_0x3597d9,_0x357430,_0x5d1dd8,_0xf21abb,_0x5de4a6){
return _0x5d1dd8&&!_0x5d1dd8[_0x1508e5]&&(_0x5d1dd8=_0x5b0c8a(_0x5d1dd8)),_0xf21abb&&!_0xf21abb[_0x1508e5]&&(_0xf21abb=_0x5b0c8a(_0xf21abb,_0x5de4a6)),_0x54171c(function(_0x29fa28,_0x132183,_0x5cb1dd,_0x2179a8){
var _0x43c153,_0x4e4ac5,_0x1c59f2=[],_0xb05355=[],_0x24e200=_0x132183['length'],_0x1089d2;
if(!(_0x1089d2=_0x29fa28)){
_0x1089d2=_0x3597d9||'*';
for(var _0x59ba4a=_0x5cb1dd['nodeType']?[_0x5cb1dd]:_0x5cb1dd,_0x2ec590=[],_0x2cde54=0x0,_0x154fc9=_0x59ba4a['length'];
_0x2cde54<_0x154fc9;
_0x2cde54++)_0x51f59a(_0x1089d2,_0x59ba4a[_0x2cde54],_0x2ec590);
_0x1089d2=_0x2ec590;

}_0x1089d2=!_0x1abfc3||!_0x29fa28&&_0x3597d9?_0x1089d2:_0x47f9e7(_0x1089d2,_0x1c59f2,_0x1abfc3,_0x5cb1dd,_0x2179a8);
_0x59ba4a=_0x357430?_0xf21abb||(_0x29fa28?_0x1abfc3:_0x24e200||_0x5d1dd8)?[]:_0x132183:_0x1089d2;
if(_0x357430&&_0x357430(_0x1089d2,_0x59ba4a,_0x5cb1dd,_0x2179a8),_0x5d1dd8){
_0x43c153=_0x47f9e7(_0x59ba4a,_0xb05355);
_0x5d1dd8(_0x43c153,[],_0x5cb1dd,_0x2179a8);
for(_0x5cb1dd=_0x43c153['length'];
_0x5cb1dd--;
)(_0x4e4ac5=_0x43c153[_0x5cb1dd])&&(_0x59ba4a[_0xb05355[_0x5cb1dd]]=!(_0x1089d2[_0xb05355[_0x5cb1dd]]=_0x4e4ac5));

}if(_0x29fa28){
if(_0xf21abb||_0x1abfc3){
if(_0xf21abb){
_0x43c153=[];
for(_0x5cb1dd=_0x59ba4a['length'];
_0x5cb1dd--;
)(_0x4e4ac5=_0x59ba4a[_0x5cb1dd])&&_0x43c153['push'](_0x1089d2[_0x5cb1dd]=_0x4e4ac5);
_0xf21abb(null,_0x59ba4a=[],_0x43c153,_0x2179a8);

}for(_0x5cb1dd=_0x59ba4a['length'];
_0x5cb1dd--;
)(_0x4e4ac5=_0x59ba4a[_0x5cb1dd])&&-0x1<(_0x43c153=_0xf21abb?_0x3bac3b(_0x29fa28,_0x4e4ac5):_0x1c59f2[_0x5cb1dd])&&(_0x29fa28[_0x43c153]=!(_0x132183[_0x43c153]=_0x4e4ac5));

}
}else _0x59ba4a=_0x47f9e7(_0x59ba4a===_0x132183?_0x59ba4a['splice'](_0x24e200,_0x59ba4a['length']):_0x59ba4a),_0xf21abb?_0xf21abb(null,_0x132183,_0x59ba4a,_0x2179a8):_0x617c11['apply'](_0x132183,_0x59ba4a);

});

},_0x4a8814=function(_0x332bcb){
var _0x389b01,_0x2a9069,_0x5cbee4,_0x1285d9=_0x332bcb['length'],_0x19eae4=_0x5a8a32['relative'][_0x332bcb[0x0]['type']];
_0x2a9069=_0x19eae4||_0x5a8a32['relative']['\x20'];
for(var _0x1b177d=_0x19eae4?0x1:0x0,_0x21776c=_0x3da6d8(function(_0x389268){
return _0x389268===_0x389b01;

},_0x2a9069,!0x0),_0x45d52e=_0x3da6d8(function(_0x469be2){
return-0x1<_0x3bac3b(_0x389b01,_0x469be2);

},_0x2a9069,!0x0),_0x1d85f6=[function(_0x4beaaf,_0x360df7,_0x260b52){
_0x4beaaf=!_0x19eae4&&(_0x260b52||_0x360df7!==_0x27708f)||((_0x389b01=_0x360df7)['nodeType']?_0x21776c(_0x4beaaf,_0x360df7,_0x260b52):_0x45d52e(_0x4beaaf,_0x360df7,_0x260b52));
return _0x389b01=null,_0x4beaaf;

}];
_0x1b177d<_0x1285d9;
_0x1b177d++)if(_0x2a9069=_0x5a8a32['relative'][_0x332bcb[_0x1b177d]['type']])_0x1d85f6=[_0x3da6d8(_0x255df3(_0x1d85f6),_0x2a9069)];
else{
if(_0x2a9069=_0x5a8a32['filter'][_0x332bcb[_0x1b177d]['type']]['apply'](null,_0x332bcb[_0x1b177d]['matches']),_0x2a9069[_0x1508e5]){
for(_0x5cbee4=++_0x1b177d;
_0x5cbee4<_0x1285d9&&!_0x5a8a32['relative'][_0x332bcb[_0x5cbee4]['type']];
_0x5cbee4++);
return _0x5b0c8a(0x1<_0x1b177d&&_0x255df3(_0x1d85f6),0x1<_0x1b177d&&_0x3fb990(_0x332bcb['slice'](0x0,_0x1b177d-0x1)['concat']({
'value':'\x20'===_0x332bcb[_0x1b177d-0x2]['type']?'*':''
}))['replace'](_0x2c6e2d,'$1'),_0x2a9069,_0x1b177d<_0x5cbee4&&_0x4a8814(_0x332bcb['slice'](_0x1b177d,_0x5cbee4)),_0x5cbee4<_0x1285d9&&_0x4a8814(_0x332bcb=_0x332bcb['slice'](_0x5cbee4)),_0x5cbee4<_0x1285d9&&_0x3fb990(_0x332bcb));

}_0x1d85f6['push'](_0x2a9069);

}return _0x255df3(_0x1d85f6);

},_0x1d153d,_0x3e53e7,_0x5a8a32,_0x181a11,_0x35f92a,_0x1b7134,_0x1a6d2f,_0xf0cdb5,_0x27708f,_0x5ec6da,_0x457828,_0x205f29,_0x1496a4,_0x2d89d6,_0x11702c,_0x417263,_0x56c161,_0x135e0e,_0x3c8ee9,_0x1508e5='sizzle'+0x1*new Date(),_0x28d2ab=_0x41f03d['document'],_0x5b305c=0x0,_0x2428d1=0x0,_0x140de1=_0x44a491(),_0x54deeb=_0x44a491(),_0x5d1984=_0x44a491(),_0x10e153=function(_0x48d08f,_0x1e2e73){
return _0x48d08f===_0x1e2e73&&(_0x457828=!0x0),0x0;

},_0x2ca5c4={

}['hasOwnProperty'],_0x3231a5=[],_0x23a43b=_0x3231a5['pop'],_0x203435=_0x3231a5['push'],_0x617c11=_0x3231a5['push'],_0x551a4d=_0x3231a5['slice'],_0x3bac3b=function(_0x45d44f,_0x195f97){
for(var _0x3a4f67=0x0,_0x4d45b3=_0x45d44f['length'];
_0x3a4f67<_0x4d45b3;
_0x3a4f67++)if(_0x45d44f[_0x3a4f67]===_0x195f97)return _0x3a4f67;
return-0x1;

},_0x257307=/[\x20\t\r\n\f]+/g,_0x2c6e2d=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x37f34f=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x5d7f34=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x3b5306=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x3f4581=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x19c81d=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x3c2c28={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x519307=/^(?:input|select|textarea|button)$/i,_0x2fe55f=/^h\d$/i,_0x952144=/^[^{
]+\{
\s*\[native \w/,_0x1ed067=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x5a0b08=/[+~]/,_0x2cd9b3=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x33b335=function(_0xbaa89,_0x342a2c,_0x39fa3c){
_0xbaa89='0x'+_0x342a2c-0x10000;
return _0xbaa89!==_0xbaa89||_0x39fa3c?_0x342a2c:0x0>_0xbaa89?String['fromCharCode'](_0xbaa89+0x10000):String['fromCharCode'](_0xbaa89>>0xa|0xd800,0x3ff&_0xbaa89|0xdc00);

},_0x36e057=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x1c829e=function(_0x5cabe7,_0x4f7da0){
return _0x4f7da0?' '===_0x5cabe7?'�':_0x5cabe7['slice'](0x0,-0x1)+'\x5c'+_0x5cabe7['charCodeAt'](_0x5cabe7['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x5cabe7;

},_0x48d25b=function(){
_0x205f29();

},_0x1fcf16=_0x3da6d8(function(_0x579551){
return!0x0===_0x579551['disabled']&&('form'in _0x579551||'label'in _0x579551);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x617c11['apply'](_0x3231a5=_0x551a4d['call'](_0x28d2ab['childNodes']),_0x28d2ab['childNodes']),_0x3231a5[_0x28d2ab['childNodes']['length']]['nodeType'];

}catch(_0xe52f12){
_0x617c11={
'apply':_0x3231a5['length']?function(_0x26302f,_0x3d9ac7){
_0x203435['apply'](_0x26302f,_0x551a4d['call'](_0x3d9ac7));

}:function(_0x2784b9,_0x3b13d9){
for(var _0x24b6ee=_0x2784b9['length'],_0x44fa5c=0x0;
_0x2784b9[_0x24b6ee++]=_0x3b13d9[_0x44fa5c++];
);
_0x2784b9['length']=_0x24b6ee-0x1;

}
};

}_0x3e53e7=_0x51f59a['support']={

};
_0x35f92a=_0x51f59a['isXML']=function(_0x543040){
_0x543040=_0x543040&&(_0x543040['ownerDocument']||_0x543040)['documentElement'];
return!!_0x543040&&'HTML'!==_0x543040['nodeName'];

};
_0x205f29=_0x51f59a['setDocument']=function(_0x1f83cd){
var _0x49f686,_0x5ed19f;
_0x1f83cd=_0x1f83cd?_0x1f83cd['ownerDocument']||_0x1f83cd:_0x28d2ab;
return _0x1f83cd!==_0x1496a4&&0x9===_0x1f83cd['nodeType']&&_0x1f83cd['documentElement']?(_0x1496a4=_0x1f83cd,_0x2d89d6=_0x1496a4['documentElement'],_0x11702c=!_0x35f92a(_0x1496a4),_0x28d2ab!==_0x1496a4&&(_0x5ed19f=_0x1496a4['defaultView'])&&_0x5ed19f['top']!==_0x5ed19f&&(_0x5ed19f['addEventListener']?_0x5ed19f['addEventListener']('unload',_0x48d25b,!0x1):_0x5ed19f['attachEvent']&&_0x5ed19f['attachEvent']('onunload',_0x48d25b)),_0x3e53e7['attributes']=_0x5cb21f(function(_0x3fc6cf){
return _0x3fc6cf['className']='i',!_0x3fc6cf['getAttribute']('className');

}),_0x3e53e7['getElementsByTagName']=_0x5cb21f(function(_0xe8b4c9){
return _0xe8b4c9['appendChild'](_0x1496a4['createComment']('')),!_0xe8b4c9['getElementsByTagName']('*')['length'];

}),_0x3e53e7['getElementsByClassName']=_0x952144['test'](_0x1496a4['getElementsByClassName']),_0x3e53e7['getById']=_0x5cb21f(function(_0x8a90de){
return _0x2d89d6['appendChild'](_0x8a90de)['id']=_0x1508e5,!_0x1496a4['getElementsByName']||!_0x1496a4['getElementsByName'](_0x1508e5)['length'];

}),_0x3e53e7['getById']?(_0x5a8a32['filter']['ID']=function(_0x47bb9b){
var _0x4ec67d=_0x47bb9b['replace'](_0x2cd9b3,_0x33b335);
return function(_0x466ed0){
return _0x466ed0['getAttribute']('id')===_0x4ec67d;

};

},_0x5a8a32['find']['ID']=function(_0x5e0aff,_0x4569cf){
if('undefined'!=typeof _0x4569cf['getElementById']&&_0x11702c){
var _0x4efd6b=_0x4569cf['getElementById'](_0x5e0aff);
return _0x4efd6b?[_0x4efd6b]:[];

}
}):(_0x5a8a32['filter']['ID']=function(_0x391ac0){
var _0x46b928=_0x391ac0['replace'](_0x2cd9b3,_0x33b335);
return function(_0x2b36f6){
return(_0x2b36f6='undefined'!=typeof _0x2b36f6['getAttributeNode']&&_0x2b36f6['getAttributeNode']('id'))&&_0x2b36f6['value']===_0x46b928;

};

},_0x5a8a32['find']['ID']=function(_0x5ab610,_0x341b8e){
if('undefined'!=typeof _0x341b8e['getElementById']&&_0x11702c){
var _0x4fa8ba,_0x5ca052,_0x4a6355,_0x3a7b40=_0x341b8e['getElementById'](_0x5ab610);
if(_0x3a7b40){
if(_0x4fa8ba=_0x3a7b40['getAttributeNode']('id'),_0x4fa8ba&&_0x4fa8ba['value']===_0x5ab610)return[_0x3a7b40];
_0x4a6355=_0x341b8e['getElementsByName'](_0x5ab610);
for(_0x5ca052=0x0;
_0x3a7b40=_0x4a6355[_0x5ca052++];
)if(_0x4fa8ba=_0x3a7b40['getAttributeNode']('id'),_0x4fa8ba&&_0x4fa8ba['value']===_0x5ab610)return[_0x3a7b40];

}return[];

}
}),_0x5a8a32['find']['TAG']=_0x3e53e7['getElementsByTagName']?function(_0x2555dd,_0xe6876b){
return'undefined'!=typeof _0xe6876b['getElementsByTagName']?_0xe6876b['getElementsByTagName'](_0x2555dd):_0x3e53e7['qsa']?_0xe6876b['querySelectorAll'](_0x2555dd):void 0x0;

}:function(_0x254551,_0x581901){
var _0xcb04b0,_0x2c3f40=[],_0x1f5176=0x0,_0x527668=_0x581901['getElementsByTagName'](_0x254551);
if('*'===_0x254551){
for(;
_0xcb04b0=_0x527668[_0x1f5176++];
)0x1===_0xcb04b0['nodeType']&&_0x2c3f40['push'](_0xcb04b0);
return _0x2c3f40;

}return _0x527668;

},_0x5a8a32['find']['CLASS']=_0x3e53e7['getElementsByClassName']&&function(_0x5f2070,_0x528d04){
if('undefined'!=typeof _0x528d04['getElementsByClassName']&&_0x11702c)return _0x528d04['getElementsByClassName'](_0x5f2070);

},_0x56c161=[],_0x417263=[],(_0x3e53e7['qsa']=_0x952144['test'](_0x1496a4['querySelectorAll']))&&(_0x5cb21f(function(_0xae7a7f){
_0x2d89d6['appendChild'](_0xae7a7f)['innerHTML']='<a\x20id=\x27'+_0x1508e5+'\x27></a><select\x20id=\x27'+_0x1508e5+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0xae7a7f['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x417263['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0xae7a7f['querySelectorAll']('[selected]')['length']||_0x417263['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0xae7a7f['querySelectorAll']('[id~='+_0x1508e5+'-]')['length']||_0x417263['push']('~=');
_0xae7a7f['querySelectorAll'](':checked')['length']||_0x417263['push'](':checked');
_0xae7a7f['querySelectorAll']('a#'+_0x1508e5+'+*')['length']||_0x417263['push']('.#.+[+~]');

}),_0x5cb21f(function(_0x2def88){
_0x2def88['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x30b967=_0x1496a4['createElement']('input');
_0x30b967['setAttribute']('type','hidden');
_0x2def88['appendChild'](_0x30b967)['setAttribute']('name','D');
_0x2def88['querySelectorAll']('[name=d]')['length']&&_0x417263['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x2def88['querySelectorAll'](':enabled')['length']&&_0x417263['push'](':enabled',':disabled');
_0x2d89d6['appendChild'](_0x2def88)['disabled']=!0x0;
0x2!==_0x2def88['querySelectorAll'](':disabled')['length']&&_0x417263['push'](':enabled',':disabled');
_0x2def88['querySelectorAll']('*,:x');
_0x417263['push'](',.*:');

})),(_0x3e53e7['matchesSelector']=_0x952144['test'](_0x135e0e=_0x2d89d6['matches']||_0x2d89d6['webkitMatchesSelector']||_0x2d89d6['mozMatchesSelector']||_0x2d89d6['oMatchesSelector']||_0x2d89d6['msMatchesSelector']))&&_0x5cb21f(function(_0x32d7b0){
_0x3e53e7['disconnectedMatch']=_0x135e0e['call'](_0x32d7b0,'*');
_0x135e0e['call'](_0x32d7b0,'[s!=\x27\x27]:x');
_0x56c161['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x417263=_0x417263['length']&&RegExp(_0x417263['join']('|')),_0x56c161=_0x56c161['length']&&RegExp(_0x56c161['join']('|')),_0x49f686=_0x952144['test'](_0x2d89d6['compareDocumentPosition']),_0x3c8ee9=_0x49f686||_0x952144['test'](_0x2d89d6['contains'])?function(_0x288af5,_0x2f9103){
var _0x47cfc6=0x9===_0x288af5['nodeType']?_0x288af5['documentElement']:_0x288af5,_0x3e31ae=_0x2f9103&&_0x2f9103['parentNode'];
return _0x288af5===_0x3e31ae||!(!_0x3e31ae||0x1!==_0x3e31ae['nodeType']||!(_0x47cfc6['contains']?_0x47cfc6['contains'](_0x3e31ae):_0x288af5['compareDocumentPosition']&&0x10&_0x288af5['compareDocumentPosition'](_0x3e31ae)));

}:function(_0x560a2e,_0x380501){
if(_0x380501)for(;
_0x380501=_0x380501['parentNode'];
)if(_0x380501===_0x560a2e)return!0x0;
return!0x1;

},_0x10e153=_0x49f686?function(_0x1a3a70,_0x2b4f71){
if(_0x1a3a70===_0x2b4f71)return _0x457828=!0x0,0x0;
var _0xf1133f=!_0x1a3a70['compareDocumentPosition']-!_0x2b4f71['compareDocumentPosition'];
return _0xf1133f?_0xf1133f:(_0xf1133f=(_0x1a3a70['ownerDocument']||_0x1a3a70)===(_0x2b4f71['ownerDocument']||_0x2b4f71)?_0x1a3a70['compareDocumentPosition'](_0x2b4f71):0x1,0x1&_0xf1133f||!_0x3e53e7['sortDetached']&&_0x2b4f71['compareDocumentPosition'](_0x1a3a70)===_0xf1133f?_0x1a3a70===_0x1496a4||_0x1a3a70['ownerDocument']===_0x28d2ab&&_0x3c8ee9(_0x28d2ab,_0x1a3a70)?-0x1:_0x2b4f71===_0x1496a4||_0x2b4f71['ownerDocument']===_0x28d2ab&&_0x3c8ee9(_0x28d2ab,_0x2b4f71)?0x1:_0x5ec6da?_0x3bac3b(_0x5ec6da,_0x1a3a70)-_0x3bac3b(_0x5ec6da,_0x2b4f71):0x0:0x4&_0xf1133f?-0x1:0x1);

}:function(_0xa3506e,_0x2c7580){
if(_0xa3506e===_0x2c7580)return _0x457828=!0x0,0x0;
var _0x2269c2,_0x532a3d=0x0;
_0x2269c2=_0xa3506e['parentNode'];
var _0x5b56b0=_0x2c7580['parentNode'],_0x308e33=[_0xa3506e],_0x4abf54=[_0x2c7580];
if(!_0x2269c2||!_0x5b56b0)return _0xa3506e===_0x1496a4?-0x1:_0x2c7580===_0x1496a4?0x1:_0x2269c2?-0x1:_0x5b56b0?0x1:_0x5ec6da?_0x3bac3b(_0x5ec6da,_0xa3506e)-_0x3bac3b(_0x5ec6da,_0x2c7580):0x0;
if(_0x2269c2===_0x5b56b0)return _0x8db636(_0xa3506e,_0x2c7580);
for(_0x2269c2=_0xa3506e;
_0x2269c2=_0x2269c2['parentNode'];
)_0x308e33['unshift'](_0x2269c2);
for(_0x2269c2=_0x2c7580;
_0x2269c2=_0x2269c2['parentNode'];
)_0x4abf54['unshift'](_0x2269c2);
for(;
_0x308e33[_0x532a3d]===_0x4abf54[_0x532a3d];
)_0x532a3d++;
return _0x532a3d?_0x8db636(_0x308e33[_0x532a3d],_0x4abf54[_0x532a3d]):_0x308e33[_0x532a3d]===_0x28d2ab?-0x1:_0x4abf54[_0x532a3d]===_0x28d2ab?0x1:0x0;

},_0x1496a4):_0x1496a4;

};
_0x51f59a['matches']=function(_0x7c3e34,_0x359be6){
return _0x51f59a(_0x7c3e34,null,null,_0x359be6);

};
_0x51f59a['matchesSelector']=function(_0x3232df,_0x75cc36){
if((_0x3232df['ownerDocument']||_0x3232df)!==_0x1496a4&&_0x205f29(_0x3232df),_0x75cc36=_0x75cc36['replace'](_0x3b5306,'=\x27$1\x27]'),_0x3e53e7['matchesSelector']&&_0x11702c&&!_0x5d1984[_0x75cc36+'\x20']&&(!_0x56c161||!_0x56c161['test'](_0x75cc36))&&(!_0x417263||!_0x417263['test'](_0x75cc36)))try{
var _0x39a142=_0x135e0e['call'](_0x3232df,_0x75cc36);
if(_0x39a142||_0x3e53e7['disconnectedMatch']||_0x3232df['document']&&0xb!==_0x3232df['document']['nodeType'])return _0x39a142;

}catch(_0xae66ee){

}return 0x0<_0x51f59a(_0x75cc36,_0x1496a4,null,[_0x3232df])['length'];

};
_0x51f59a['contains']=function(_0x300b78,_0x522fa8){
return(_0x300b78['ownerDocument']||_0x300b78)!==_0x1496a4&&_0x205f29(_0x300b78),_0x3c8ee9(_0x300b78,_0x522fa8);

};
_0x51f59a['attr']=function(_0x5b49b9,_0x1ead95){
(_0x5b49b9['ownerDocument']||_0x5b49b9)!==_0x1496a4&&_0x205f29(_0x5b49b9);
var _0x34a84a=_0x5a8a32['attrHandle'][_0x1ead95['toLowerCase']()],_0x34a84a=_0x34a84a&&_0x2ca5c4['call'](_0x5a8a32['attrHandle'],_0x1ead95['toLowerCase']())?_0x34a84a(_0x5b49b9,_0x1ead95,!_0x11702c):void 0x0;
return void 0x0!==_0x34a84a?_0x34a84a:_0x3e53e7['attributes']||!_0x11702c?_0x5b49b9['getAttribute'](_0x1ead95):(_0x34a84a=_0x5b49b9['getAttributeNode'](_0x1ead95))&&_0x34a84a['specified']?_0x34a84a['value']:null;

};
_0x51f59a['escape']=function(_0x37fab0){
return(_0x37fab0+'')['replace'](_0x36e057,_0x1c829e);

};
_0x51f59a['error']=function(_0x7827bf){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x7827bf);

};
_0x51f59a['uniqueSort']=function(_0x5e3f42){
var _0x429db2,_0x1e9233=[],_0x4ac745=0x0,_0x4be603=0x0;
if(_0x457828=!_0x3e53e7['detectDuplicates'],_0x5ec6da=!_0x3e53e7['sortStable']&&_0x5e3f42['slice'](0x0),_0x5e3f42['sort'](_0x10e153),_0x457828){
for(;
_0x429db2=_0x5e3f42[_0x4be603++];
)_0x429db2===_0x5e3f42[_0x4be603]&&(_0x4ac745=_0x1e9233['push'](_0x4be603));
for(;
_0x4ac745--;
)_0x5e3f42['splice'](_0x1e9233[_0x4ac745],0x1);

}return _0x5ec6da=null,_0x5e3f42;

};
_0x181a11=_0x51f59a['getText']=function(_0x5131af){
var _0x3b42f8,_0x4349c3='',_0x1f6575=0x0;
if(_0x3b42f8=_0x5131af['nodeType'])if(0x1===_0x3b42f8||0x9===_0x3b42f8||0xb===_0x3b42f8){
if('string'==typeof _0x5131af['textContent'])return _0x5131af['textContent'];
for(_0x5131af=_0x5131af['firstChild'];
_0x5131af;
_0x5131af=_0x5131af['nextSibling'])_0x4349c3+=_0x181a11(_0x5131af);

}else{
if(0x3===_0x3b42f8||0x4===_0x3b42f8)return _0x5131af['nodeValue'];

}else for(;
_0x3b42f8=_0x5131af[_0x1f6575++];
)_0x4349c3+=_0x181a11(_0x3b42f8);
return _0x4349c3;

};
_0x5a8a32=_0x51f59a['selectors']={
'cacheLength':0x32,'createPseudo':_0x54171c,'match':_0x3c2c28,'attrHandle':{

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
'ATTR':function(_0x4f7eab){
return _0x4f7eab[0x1]=_0x4f7eab[0x1]['replace'](_0x2cd9b3,_0x33b335),_0x4f7eab[0x3]=(_0x4f7eab[0x3]||_0x4f7eab[0x4]||_0x4f7eab[0x5]||'')['replace'](_0x2cd9b3,_0x33b335),'~='===_0x4f7eab[0x2]&&(_0x4f7eab[0x3]='\x20'+_0x4f7eab[0x3]+'\x20'),_0x4f7eab['slice'](0x0,0x4);

},'CHILD':function(_0x41c01e){
return _0x41c01e[0x1]=_0x41c01e[0x1]['toLowerCase'](),'nth'===_0x41c01e[0x1]['slice'](0x0,0x3)?(_0x41c01e[0x3]||_0x51f59a['error'](_0x41c01e[0x0]),_0x41c01e[0x4]=+(_0x41c01e[0x4]?_0x41c01e[0x5]+(_0x41c01e[0x6]||0x1):0x2*('even'===_0x41c01e[0x3]||'odd'===_0x41c01e[0x3])),_0x41c01e[0x5]=+(_0x41c01e[0x7]+_0x41c01e[0x8]||'odd'===_0x41c01e[0x3])):_0x41c01e[0x3]&&_0x51f59a['error'](_0x41c01e[0x0]),_0x41c01e;

},'PSEUDO':function(_0x38b90a){
var _0x206b3f,_0x20bb84=!_0x38b90a[0x6]&&_0x38b90a[0x2];
return _0x3c2c28['CHILD']['test'](_0x38b90a[0x0])?null:(_0x38b90a[0x3]?_0x38b90a[0x2]=_0x38b90a[0x4]||_0x38b90a[0x5]||'':_0x20bb84&&_0x3f4581['test'](_0x20bb84)&&(_0x206b3f=_0x1b7134(_0x20bb84,!0x0))&&(_0x206b3f=_0x20bb84['indexOf'](')',_0x20bb84['length']-_0x206b3f)-_0x20bb84['length'])&&(_0x38b90a[0x0]=_0x38b90a[0x0]['slice'](0x0,_0x206b3f),_0x38b90a[0x2]=_0x20bb84['slice'](0x0,_0x206b3f)),_0x38b90a['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x23ed0e){
var _0x4a655e=_0x23ed0e['replace'](_0x2cd9b3,_0x33b335)['toLowerCase']();
return'*'===_0x23ed0e?function(){
return!0x0;

}:function(_0x11a496){
return _0x11a496['nodeName']&&_0x11a496['nodeName']['toLowerCase']()===_0x4a655e;

};

},'CLASS':function(_0x54c233){
var _0x42e8e9=_0x140de1[_0x54c233+'\x20'];
return _0x42e8e9||(_0x42e8e9=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x54c233+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x140de1(_0x54c233,function(_0x4fe019){
return _0x42e8e9['test']('string'==typeof _0x4fe019['className']&&_0x4fe019['className']||'undefined'!=typeof _0x4fe019['getAttribute']&&_0x4fe019['getAttribute']('class')||'');

});

},'ATTR':function(_0x440dfb,_0x41ea48,_0x5ea33a){
return function(_0x2a6d1d){
_0x2a6d1d=_0x51f59a['attr'](_0x2a6d1d,_0x440dfb);
return null==_0x2a6d1d?'!='===_0x41ea48:!_0x41ea48||(_0x2a6d1d+='','='===_0x41ea48?_0x2a6d1d===_0x5ea33a:'!='===_0x41ea48?_0x2a6d1d!==_0x5ea33a:'^='===_0x41ea48?_0x5ea33a&&0x0===_0x2a6d1d['indexOf'](_0x5ea33a):'*='===_0x41ea48?_0x5ea33a&&-0x1<_0x2a6d1d['indexOf'](_0x5ea33a):'$='===_0x41ea48?_0x5ea33a&&_0x2a6d1d['slice'](-_0x5ea33a['length'])===_0x5ea33a:'~='===_0x41ea48?-0x1<('\x20'+_0x2a6d1d['replace'](_0x257307,'\x20')+'\x20')['indexOf'](_0x5ea33a):'|='===_0x41ea48&&(_0x2a6d1d===_0x5ea33a||_0x2a6d1d['slice'](0x0,_0x5ea33a['length']+0x1)===_0x5ea33a+'-'));

};

},'CHILD':function(_0x16976e,_0x6a36e2,_0x197d75,_0x4f648e,_0x420ba1){
var _0x1a9456='nth'!==_0x16976e['slice'](0x0,0x3),_0x40b24b='last'!==_0x16976e['slice'](-0x4),_0x227280='of-type'===_0x6a36e2;
return 0x1===_0x4f648e&&0x0===_0x420ba1?function(_0x368b57){
return!!_0x368b57['parentNode'];

}:function(_0x27a6a9,_0x57d364,_0x320fd2){
var _0x2e8a3b,_0x3d2498,_0x3efedc,_0x52cccc,_0x15f1a3,_0x14be5d;
_0x57d364=_0x1a9456!==_0x40b24b?'nextSibling':'previousSibling';
var _0x5763f2=_0x27a6a9['parentNode'],_0x4e84fa=_0x227280&&_0x27a6a9['nodeName']['toLowerCase']();
_0x320fd2=!_0x320fd2&&!_0x227280;
var _0xb73e97=!0x1;
if(_0x5763f2){
if(_0x1a9456){
for(;
_0x57d364;
){
for(_0x52cccc=_0x27a6a9;
_0x52cccc=_0x52cccc[_0x57d364];
)if(_0x227280?_0x52cccc['nodeName']['toLowerCase']()===_0x4e84fa:0x1===_0x52cccc['nodeType'])return!0x1;
_0x14be5d=_0x57d364='only'===_0x16976e&&!_0x14be5d&&'nextSibling';

}return!0x0;

}if(_0x14be5d=[_0x40b24b?_0x5763f2['firstChild']:_0x5763f2['lastChild']],_0x40b24b&&_0x320fd2){
_0x52cccc=_0x5763f2;
_0x3efedc=_0x52cccc[_0x1508e5]||(_0x52cccc[_0x1508e5]={

});
_0x3d2498=_0x3efedc[_0x52cccc['uniqueID']]||(_0x3efedc[_0x52cccc['uniqueID']]={

});
_0x2e8a3b=_0x3d2498[_0x16976e]||[];
_0xb73e97=(_0x15f1a3=_0x2e8a3b[0x0]===_0x5b305c&&_0x2e8a3b[0x1])&&_0x2e8a3b[0x2];
for(_0x52cccc=_0x15f1a3&&_0x5763f2['childNodes'][_0x15f1a3];
_0x52cccc=++_0x15f1a3&&_0x52cccc&&_0x52cccc[_0x57d364]||(_0xb73e97=_0x15f1a3=0x0)||_0x14be5d['pop']();
)if(0x1===_0x52cccc['nodeType']&&++_0xb73e97&&_0x52cccc===_0x27a6a9){
_0x3d2498[_0x16976e]=[_0x5b305c,_0x15f1a3,_0xb73e97];
break;

}
}else if(_0x320fd2&&(_0x52cccc=_0x27a6a9,_0x3efedc=_0x52cccc[_0x1508e5]||(_0x52cccc[_0x1508e5]={

}),_0x3d2498=_0x3efedc[_0x52cccc['uniqueID']]||(_0x3efedc[_0x52cccc['uniqueID']]={

}),_0x2e8a3b=_0x3d2498[_0x16976e]||[],_0x15f1a3=_0x2e8a3b[0x0]===_0x5b305c&&_0x2e8a3b[0x1],_0xb73e97=_0x15f1a3),!0x1===_0xb73e97)for(;
(_0x52cccc=++_0x15f1a3&&_0x52cccc&&_0x52cccc[_0x57d364]||(_0xb73e97=_0x15f1a3=0x0)||_0x14be5d['pop']())&&(!(_0x227280?_0x52cccc['nodeName']['toLowerCase']()===_0x4e84fa:0x1===_0x52cccc['nodeType'])||!++_0xb73e97||!(_0x320fd2&&(_0x3efedc=_0x52cccc[_0x1508e5]||(_0x52cccc[_0x1508e5]={

}),_0x3d2498=_0x3efedc[_0x52cccc['uniqueID']]||(_0x3efedc[_0x52cccc['uniqueID']]={

}),_0x3d2498[_0x16976e]=[_0x5b305c,_0xb73e97]),_0x52cccc===_0x27a6a9));
);
return _0xb73e97-=_0x420ba1,_0xb73e97===_0x4f648e||0x0===_0xb73e97%_0x4f648e&&0x0<=_0xb73e97/_0x4f648e;

}
};

},'PSEUDO':function(_0x17c7f2,_0xf34d9f){
var _0x4ddf22,_0x29c82a=_0x5a8a32['pseudos'][_0x17c7f2]||_0x5a8a32['setFilters'][_0x17c7f2['toLowerCase']()]||_0x51f59a['error']('unsupported\x20pseudo:\x20'+_0x17c7f2);
return _0x29c82a[_0x1508e5]?_0x29c82a(_0xf34d9f):0x1<_0x29c82a['length']?(_0x4ddf22=[_0x17c7f2,_0x17c7f2,'',_0xf34d9f],_0x5a8a32['setFilters']['hasOwnProperty'](_0x17c7f2['toLowerCase']())?_0x54171c(function(_0x492a89,_0x4fde6c){
for(var _0x33d57b,_0x4975e4=_0x29c82a(_0x492a89,_0xf34d9f),_0x42d0d1=_0x4975e4['length'];
_0x42d0d1--;
)_0x33d57b=_0x3bac3b(_0x492a89,_0x4975e4[_0x42d0d1]),_0x492a89[_0x33d57b]=!(_0x4fde6c[_0x33d57b]=_0x4975e4[_0x42d0d1]);

}):function(_0x166182){
return _0x29c82a(_0x166182,0x0,_0x4ddf22);

}):_0x29c82a;

}
},'pseudos':{
'not':_0x54171c(function(_0x416358){
var _0x40c31d=[],_0x3459ec=[],_0x2c3b2a=_0x1a6d2f(_0x416358['replace'](_0x2c6e2d,'$1'));
return _0x2c3b2a[_0x1508e5]?_0x54171c(function(_0x4490a7,_0x3af298,_0x44ae0a,_0x1c8a9a){
var _0x29fcf6;
_0x44ae0a=_0x2c3b2a(_0x4490a7,null,_0x1c8a9a,[]);
for(_0x1c8a9a=_0x4490a7['length'];
_0x1c8a9a--;
)(_0x29fcf6=_0x44ae0a[_0x1c8a9a])&&(_0x4490a7[_0x1c8a9a]=!(_0x3af298[_0x1c8a9a]=_0x29fcf6));

}):function(_0x98221b,_0x15e5ef,_0x690630){
return _0x40c31d[0x0]=_0x98221b,_0x2c3b2a(_0x40c31d,null,_0x690630,_0x3459ec),_0x40c31d[0x0]=null,!_0x3459ec['pop']();

};

}),'has':_0x54171c(function(_0x19b42c){
return function(_0x5b04d6){
return 0x0<_0x51f59a(_0x19b42c,_0x5b04d6)['length'];

};

}),'contains':_0x54171c(function(_0x4572a5){
return _0x4572a5=_0x4572a5['replace'](_0x2cd9b3,_0x33b335),function(_0x5e9408){
return-0x1<(_0x5e9408['textContent']||_0x5e9408['innerText']||_0x181a11(_0x5e9408))['indexOf'](_0x4572a5);

};

}),'lang':_0x54171c(function(_0x2c63cb){
return _0x19c81d['test'](_0x2c63cb||'')||_0x51f59a['error']('unsupported\x20lang:\x20'+_0x2c63cb),_0x2c63cb=_0x2c63cb['replace'](_0x2cd9b3,_0x33b335)['toLowerCase'](),function(_0x7ce3df){
var _0x20c073;
do if(_0x20c073=_0x11702c?_0x7ce3df['lang']:_0x7ce3df['getAttribute']('xml:lang')||_0x7ce3df['getAttribute']('lang'))return _0x20c073=_0x20c073['toLowerCase'](),_0x20c073===_0x2c63cb||0x0===_0x20c073['indexOf'](_0x2c63cb+'-');
while((_0x7ce3df=_0x7ce3df['parentNode'])&&0x1===_0x7ce3df['nodeType']);
return!0x1;

};

}),'target':function(_0x455a9d){
var _0x382583=_0x41f03d['location']&&_0x41f03d['location']['hash'];
return _0x382583&&_0x382583['slice'](0x1)===_0x455a9d['id'];

},'root':function(_0x1dc2f5){
return _0x1dc2f5===_0x2d89d6;

},'focus':function(_0x49020d){
return _0x49020d===_0x1496a4['activeElement']&&(!_0x1496a4['hasFocus']||_0x1496a4['hasFocus']())&&!(!_0x49020d['type']&&!_0x49020d['href']&&!~_0x49020d['tabIndex']);

},'enabled':_0x34190e(!0x1),'disabled':_0x34190e(!0x0),'checked':function(_0x4c9dd8){
var _0x3971d8=_0x4c9dd8['nodeName']['toLowerCase']();
return'input'===_0x3971d8&&!!_0x4c9dd8['checked']||'option'===_0x3971d8&&!!_0x4c9dd8['selected'];

},'selected':function(_0x8b5268){
return _0x8b5268['parentNode']&&_0x8b5268['parentNode']['selectedIndex'],!0x0===_0x8b5268['selected'];

},'empty':function(_0x3da1f3){
for(_0x3da1f3=_0x3da1f3['firstChild'];
_0x3da1f3;
_0x3da1f3=_0x3da1f3['nextSibling'])if(0x6>_0x3da1f3['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x511347){
return!_0x5a8a32['pseudos']['empty'](_0x511347);

},'header':function(_0x518f64){
return _0x2fe55f['test'](_0x518f64['nodeName']);

},'input':function(_0x1fad40){
return _0x519307['test'](_0x1fad40['nodeName']);

},'button':function(_0x374782){
var _0x4e785=_0x374782['nodeName']['toLowerCase']();
return'input'===_0x4e785&&'button'===_0x374782['type']||'button'===_0x4e785;

},'text':function(_0x3a8c2e){
var _0x5bf1f6;
return'input'===_0x3a8c2e['nodeName']['toLowerCase']()&&'text'===_0x3a8c2e['type']&&(null==(_0x5bf1f6=_0x3a8c2e['getAttribute']('type'))||'text'===_0x5bf1f6['toLowerCase']());

},'first':_0x5e1276(function(){
return[0x0];

}),'last':_0x5e1276(function(_0x94af02,_0x36c1cd){
return[_0x36c1cd-0x1];

}),'eq':_0x5e1276(function(_0x2aea6a,_0x5760c3,_0xa2f924){
return[0x0>_0xa2f924?_0xa2f924+_0x5760c3:_0xa2f924];

}),'even':_0x5e1276(function(_0x41f088,_0x13dfad){
for(var _0x5648ec=0x0;
_0x5648ec<_0x13dfad;
_0x5648ec+=0x2)_0x41f088['push'](_0x5648ec);
return _0x41f088;

}),'odd':_0x5e1276(function(_0x1aec74,_0x326765){
for(var _0x43d5be=0x1;
_0x43d5be<_0x326765;
_0x43d5be+=0x2)_0x1aec74['push'](_0x43d5be);
return _0x1aec74;

}),'lt':_0x5e1276(function(_0x56976b,_0x1b98e8,_0x3d2763){
for(_0x1b98e8=0x0>_0x3d2763?_0x3d2763+_0x1b98e8:_0x3d2763;
0x0<=--_0x1b98e8;
)_0x56976b['push'](_0x1b98e8);
return _0x56976b;

}),'gt':_0x5e1276(function(_0x3a78f9,_0x432b2e,_0x4cdae2){
for(_0x4cdae2=0x0>_0x4cdae2?_0x4cdae2+_0x432b2e:_0x4cdae2;
++_0x4cdae2<_0x432b2e;
)_0x3a78f9['push'](_0x4cdae2);
return _0x3a78f9;

})
}
};
_0x5a8a32['pseudos']['nth']=_0x5a8a32['pseudos']['eq'];
for(_0x1d153d in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x5a8a32['pseudos'][_0x1d153d]=_0x594e84(_0x1d153d);
for(_0x1d153d in{
'submit':!0x0,'reset':!0x0
})_0x5a8a32['pseudos'][_0x1d153d]=_0x3b61b0(_0x1d153d);
_0x123c29['prototype']=_0x5a8a32['filters']=_0x5a8a32['pseudos'];
_0x5a8a32['setFilters']=new _0x123c29();
_0x1b7134=_0x51f59a['tokenize']=function(_0x351f7c,_0x159ec3){
var _0x25ae80,_0x31326e,_0x2f6840,_0x312a5a,_0x1d2603,_0x9c49f4,_0x11c8b8;
if(_0x1d2603=_0x54deeb[_0x351f7c+'\x20'])return _0x159ec3?0x0:_0x1d2603['slice'](0x0);
_0x1d2603=_0x351f7c;
_0x9c49f4=[];
for(_0x11c8b8=_0x5a8a32['preFilter'];
_0x1d2603;
){
_0x25ae80&&!(_0x31326e=_0x37f34f['exec'](_0x1d2603))||(_0x31326e&&(_0x1d2603=_0x1d2603['slice'](_0x31326e[0x0]['length'])||_0x1d2603),_0x9c49f4['push'](_0x2f6840=[]));
_0x25ae80=!0x1;
(_0x31326e=_0x5d7f34['exec'](_0x1d2603))&&(_0x25ae80=_0x31326e['shift'](),_0x2f6840['push']({
'value':_0x25ae80,'type':_0x31326e[0x0]['replace'](_0x2c6e2d,'\x20')
}),_0x1d2603=_0x1d2603['slice'](_0x25ae80['length']));
for(_0x312a5a in _0x5a8a32['filter'])!(_0x31326e=_0x3c2c28[_0x312a5a]['exec'](_0x1d2603))||_0x11c8b8[_0x312a5a]&&!(_0x31326e=_0x11c8b8[_0x312a5a](_0x31326e))||(_0x25ae80=_0x31326e['shift'](),_0x2f6840['push']({
'value':_0x25ae80,'type':_0x312a5a,'matches':_0x31326e
}),_0x1d2603=_0x1d2603['slice'](_0x25ae80['length']));
if(!_0x25ae80)break;

}return _0x159ec3?_0x1d2603['length']:_0x1d2603?_0x51f59a['error'](_0x351f7c):_0x54deeb(_0x351f7c,_0x9c49f4)['slice'](0x0);

};
_0x27b0aa=(_0x1a6d2f=_0x51f59a['compile']=function(_0x33a660,_0x13319e){
var _0xeb0144,_0x411326=[],_0x46ddba=[],_0x4db645=_0x5d1984[_0x33a660+'\x20'];
if(!_0x4db645){
_0x13319e||(_0x13319e=_0x1b7134(_0x33a660));
for(_0xeb0144=_0x13319e['length'];
_0xeb0144--;
)_0x4db645=_0x4a8814(_0x13319e[_0xeb0144]),_0x4db645[_0x1508e5]?_0x411326['push'](_0x4db645):_0x46ddba['push'](_0x4db645);
_0xeb0144=_0x5d1984;
var _0x45ddfd=0x0<_0x411326['length'],_0x2adcbb=0x0<_0x46ddba['length'],_0x4db645=function(_0x8b7c8a,_0x31f517,_0x2a7dc1,_0x4eae3e,_0x4f7bff){
var _0x38d6a7,_0x4c0080,_0x1efd6d,_0x4c115d=0x0,_0x2937e4='0',_0xa14f74=_0x8b7c8a&&[],_0x3018b6=[],_0x292bf5=_0x27708f,_0x39bc26=_0x8b7c8a||_0x2adcbb&&_0x5a8a32['find']['TAG']('*',_0x4f7bff),_0x74dd1f=_0x5b305c+=null==_0x292bf5?0x1:Math['random']()||0.1,_0x517aa2=_0x39bc26['length'];
for(_0x4f7bff&&(_0x27708f=_0x31f517===_0x1496a4||_0x31f517||_0x4f7bff);
_0x2937e4!==_0x517aa2&&null!=(_0x38d6a7=_0x39bc26[_0x2937e4]);
_0x2937e4++){
if(_0x2adcbb&&_0x38d6a7){
_0x4c0080=0x0;
for(_0x31f517||_0x38d6a7['ownerDocument']===_0x1496a4||(_0x205f29(_0x38d6a7),_0x2a7dc1=!_0x11702c);
_0x1efd6d=_0x46ddba[_0x4c0080++];
)if(_0x1efd6d(_0x38d6a7,_0x31f517||_0x1496a4,_0x2a7dc1)){
_0x4eae3e['push'](_0x38d6a7);
break;

}_0x4f7bff&&(_0x5b305c=_0x74dd1f);

}_0x45ddfd&&((_0x38d6a7=!_0x1efd6d&&_0x38d6a7)&&_0x4c115d--,_0x8b7c8a&&_0xa14f74['push'](_0x38d6a7));

}if(_0x4c115d+=_0x2937e4,_0x45ddfd&&_0x2937e4!==_0x4c115d){
for(_0x4c0080=0x0;
_0x1efd6d=_0x411326[_0x4c0080++];
)_0x1efd6d(_0xa14f74,_0x3018b6,_0x31f517,_0x2a7dc1);
if(_0x8b7c8a){
if(0x0<_0x4c115d)for(;
_0x2937e4--;
)_0xa14f74[_0x2937e4]||_0x3018b6[_0x2937e4]||(_0x3018b6[_0x2937e4]=_0x23a43b['call'](_0x4eae3e));
_0x3018b6=_0x47f9e7(_0x3018b6);

}_0x617c11['apply'](_0x4eae3e,_0x3018b6);
_0x4f7bff&&!_0x8b7c8a&&0x0<_0x3018b6['length']&&0x1<_0x4c115d+_0x411326['length']&&_0x51f59a['uniqueSort'](_0x4eae3e);

}return _0x4f7bff&&(_0x5b305c=_0x74dd1f,_0x27708f=_0x292bf5),_0xa14f74;

},_0x4db645=_0x45ddfd?_0x54171c(_0x4db645):_0x4db645,_0x4db645=_0xeb0144(_0x33a660,_0x4db645);
_0x4db645['selector']=_0x33a660;

}return _0x4db645;

},_0xf0cdb5=_0x51f59a['select']=function(_0x30573b,_0xc56eda,_0x2664a7,_0x262906){
var _0x39cdfb,_0x1369c9,_0x2818ee,_0x5f3ac6,_0x4da3c0,_0x142593='function'==typeof _0x30573b&&_0x30573b,_0x5139ad=!_0x262906&&_0x1b7134(_0x30573b=_0x142593['selector']||_0x30573b);
if(_0x2664a7=_0x2664a7||[],0x1===_0x5139ad['length']){
if(_0x1369c9=_0x5139ad[0x0]=_0x5139ad[0x0]['slice'](0x0),0x2<_0x1369c9['length']&&'ID'===(_0x2818ee=_0x1369c9[0x0])['type']&&0x9===_0xc56eda['nodeType']&&_0x11702c&&_0x5a8a32['relative'][_0x1369c9[0x1]['type']]){
if(_0xc56eda=(_0x5a8a32['find']['ID'](_0x2818ee['matches'][0x0]['replace'](_0x2cd9b3,_0x33b335),_0xc56eda)||[])[0x0],!_0xc56eda)return _0x2664a7;
_0x142593&&(_0xc56eda=_0xc56eda['parentNode']);
_0x30573b=_0x30573b['slice'](_0x1369c9['shift']()['value']['length']);

}for(_0x39cdfb=_0x3c2c28['needsContext']['test'](_0x30573b)?0x0:_0x1369c9['length'];
_0x39cdfb--&&!(_0x2818ee=_0x1369c9[_0x39cdfb],_0x5a8a32['relative'][_0x5f3ac6=_0x2818ee['type']]);
)if((_0x4da3c0=_0x5a8a32['find'][_0x5f3ac6])&&(_0x262906=_0x4da3c0(_0x2818ee['matches'][0x0]['replace'](_0x2cd9b3,_0x33b335),_0x5a0b08['test'](_0x1369c9[0x0]['type'])&&_0x24ab7c(_0xc56eda['parentNode'])||_0xc56eda))){
if(_0x1369c9['splice'](_0x39cdfb,0x1),_0x30573b=_0x262906['length']&&_0x3fb990(_0x1369c9),!_0x30573b)return _0x617c11['apply'](_0x2664a7,_0x262906),_0x2664a7;
break;

}
}return(_0x142593||_0x1a6d2f(_0x30573b,_0x5139ad))(_0x262906,_0xc56eda,!_0x11702c,_0x2664a7,!_0xc56eda||_0x5a0b08['test'](_0x30573b)&&_0x24ab7c(_0xc56eda['parentNode'])||_0xc56eda),_0x2664a7;

},_0x3e53e7['sortStable']=_0x1508e5['split']('')['sort'](_0x10e153)['join']('')===_0x1508e5,_0x3e53e7['detectDuplicates']=!!_0x457828,_0x205f29(),_0x3e53e7['sortDetached']=_0x5cb21f(function(_0x462e44){
return 0x1&_0x462e44['compareDocumentPosition'](_0x1496a4['createElement']('fieldset'));

}),_0x5cb21f(function(_0x4b4c88){
return _0x4b4c88['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x4b4c88['firstChild']['getAttribute']('href');

})||_0x624391('type|href|height|width',function(_0x191385,_0x30e28c,_0x7fddd7){
if(!_0x7fddd7)return _0x191385['getAttribute'](_0x30e28c,'type'===_0x30e28c['toLowerCase']()?0x1:0x2);

}),_0x3e53e7['attributes']&&_0x5cb21f(function(_0x231c35){
return _0x231c35['innerHTML']='<input/>',_0x231c35['firstChild']['setAttribute']('value',''),''===_0x231c35['firstChild']['getAttribute']('value');

})||_0x624391('value',function(_0x2b3072,_0x51082c,_0x37facb){
if(!_0x37facb&&'input'===_0x2b3072['nodeName']['toLowerCase']())return _0x2b3072['defaultValue'];

}),_0x5cb21f(function(_0x103072){
return null==_0x103072['getAttribute']('disabled');

})||_0x624391('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x48a82a,_0xc71ba7,_0x5bfc28){
var _0x30319a;
if(!_0x5bfc28)return!0x0===_0x48a82a[_0xc71ba7]?_0xc71ba7['toLowerCase']():(_0x30319a=_0x48a82a['getAttributeNode'](_0xc71ba7))&&_0x30319a['specified']?_0x30319a['value']:null;

}),_0x51f59a);
_0x4550a7['find']=_0x27b0aa;
_0x4550a7['expr']=_0x27b0aa['selectors'];
_0x4550a7['expr'][':']=_0x4550a7['expr']['pseudos'];
_0x4550a7['uniqueSort']=_0x4550a7['unique']=_0x27b0aa['uniqueSort'];
_0x4550a7['text']=_0x27b0aa['getText'];
_0x4550a7['isXMLDoc']=_0x27b0aa['isXML'];
_0x4550a7['contains']=_0x27b0aa['contains'];
_0x4550a7['escapeSelector']=_0x27b0aa['escape'];
var _0x3ed60d=function(_0x31f6b6,_0x40e05a,_0x430ab0){
for(var _0x32cafc=[],_0x111b35=void 0x0!==_0x430ab0;
(_0x31f6b6=_0x31f6b6[_0x40e05a])&&0x9!==_0x31f6b6['nodeType'];
)if(0x1===_0x31f6b6['nodeType']){
if(_0x111b35&&_0x4550a7(_0x31f6b6)['is'](_0x430ab0))break;
_0x32cafc['push'](_0x31f6b6);

}return _0x32cafc;

},_0x328ab2=function(_0x5b3180,_0x43ec15){
for(var _0x36770e=[];
_0x5b3180;
_0x5b3180=_0x5b3180['nextSibling'])0x1===_0x5b3180['nodeType']&&_0x5b3180!==_0x43ec15&&_0x36770e['push'](_0x5b3180);
return _0x36770e;

},_0x15821c=_0x4550a7['expr']['match']['needsContext'],_0x2fbaa3=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x20ddfa=/^.[^:#\[\.,]*$/;
_0x4550a7['filter']=function(_0x5a335e,_0x3edc82,_0x237b9d){
var _0x2d66cf=_0x3edc82[0x0];
return _0x237b9d&&(_0x5a335e=':not('+_0x5a335e+')'),0x1===_0x3edc82['length']&&0x1===_0x2d66cf['nodeType']?_0x4550a7['find']['matchesSelector'](_0x2d66cf,_0x5a335e)?[_0x2d66cf]:[]:_0x4550a7['find']['matches'](_0x5a335e,_0x4550a7['grep'](_0x3edc82,function(_0x3164a6){
return 0x1===_0x3164a6['nodeType'];

}));

};
_0x4550a7['fn']['extend']({
'find':function(_0xaf4b3){
var _0x182856,_0x34d37f,_0x9db04e=this['length'],_0x1971a0=this;
if('string'!=typeof _0xaf4b3)return this['pushStack'](_0x4550a7(_0xaf4b3)['filter'](function(){
for(_0x182856=0x0;
_0x182856<_0x9db04e;
_0x182856++)if(_0x4550a7['contains'](_0x1971a0[_0x182856],this))return!0x0;

}));
_0x34d37f=this['pushStack']([]);
for(_0x182856=0x0;
_0x182856<_0x9db04e;
_0x182856++)_0x4550a7['find'](_0xaf4b3,_0x1971a0[_0x182856],_0x34d37f);
return 0x1<_0x9db04e?_0x4550a7['uniqueSort'](_0x34d37f):_0x34d37f;

},'filter':function(_0x53c87e){
return this['pushStack'](_0x465dd0(this,_0x53c87e||[],!0x1));

},'not':function(_0x37849c){
return this['pushStack'](_0x465dd0(this,_0x37849c||[],!0x0));

},'is':function(_0x3eea77){
return!!_0x465dd0(this,'string'==typeof _0x3eea77&&_0x15821c['test'](_0x3eea77)?_0x4550a7(_0x3eea77):_0x3eea77||[],!0x1)['length'];

}
});
var _0x343444,_0x501f1b=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x4550a7['fn']['init']=function(_0x59e5e7,_0x1b72cf,_0xd0aa5d){
var _0x30d5e0,_0x5923ba;
if(!_0x59e5e7)return this;
if(_0xd0aa5d=_0xd0aa5d||_0x343444,'string'==typeof _0x59e5e7){
if(_0x30d5e0='<'===_0x59e5e7[0x0]&&'>'===_0x59e5e7[_0x59e5e7['length']-0x1]&&0x3<=_0x59e5e7['length']?[null,_0x59e5e7,null]:_0x501f1b['exec'](_0x59e5e7),!_0x30d5e0||!_0x30d5e0[0x1]&&_0x1b72cf)return!_0x1b72cf||_0x1b72cf['jquery']?(_0x1b72cf||_0xd0aa5d)['find'](_0x59e5e7):this['constructor'](_0x1b72cf)['find'](_0x59e5e7);
if(_0x30d5e0[0x1]){
if(_0x1b72cf=_0x1b72cf instanceof _0x4550a7?_0x1b72cf[0x0]:_0x1b72cf,_0x4550a7['merge'](this,_0x4550a7['parseHTML'](_0x30d5e0[0x1],_0x1b72cf&&_0x1b72cf['nodeType']?_0x1b72cf['ownerDocument']||_0x1b72cf:_0x161924,!0x0)),_0x2fbaa3['test'](_0x30d5e0[0x1])&&_0x4550a7['isPlainObject'](_0x1b72cf))for(_0x30d5e0 in _0x1b72cf)_0x4550a7['isFunction'](this[_0x30d5e0])?this[_0x30d5e0](_0x1b72cf[_0x30d5e0]):this['attr'](_0x30d5e0,_0x1b72cf[_0x30d5e0]);
return this;

}return _0x5923ba=_0x161924['getElementById'](_0x30d5e0[0x2]),_0x5923ba&&(this[0x0]=_0x5923ba,this['length']=0x1),this;

}return _0x59e5e7['nodeType']?(this[0x0]=_0x59e5e7,this['length']=0x1,this):_0x4550a7['isFunction'](_0x59e5e7)?void 0x0!==_0xd0aa5d['ready']?_0xd0aa5d['ready'](_0x59e5e7):_0x59e5e7(_0x4550a7):_0x4550a7['makeArray'](_0x59e5e7,this);

})['prototype']=_0x4550a7['fn'];
_0x343444=_0x4550a7(_0x161924);
var _0x82d19a=/^(?:parents|prev(?:Until|All))/,_0x8a3b6={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x4550a7['fn']['extend']({
'has':function(_0x86341c){
var _0x486517=_0x4550a7(_0x86341c,this),_0xd560ed=_0x486517['length'];
return this['filter'](function(){
for(var _0x3f5a69=0x0;
_0x3f5a69<_0xd560ed;
_0x3f5a69++)if(_0x4550a7['contains'](this,_0x486517[_0x3f5a69]))return!0x0;

});

},'closest':function(_0x40be4e,_0x1028a2){
var _0x211edb,_0x31b7f8=0x0,_0x49e34f=this['length'],_0x530e5d=[],_0x37b211='string'!=typeof _0x40be4e&&_0x4550a7(_0x40be4e);
if(!_0x15821c['test'](_0x40be4e))for(;
_0x31b7f8<_0x49e34f;
_0x31b7f8++)for(_0x211edb=this[_0x31b7f8];
_0x211edb&&_0x211edb!==_0x1028a2;
_0x211edb=_0x211edb['parentNode'])if(0xb>_0x211edb['nodeType']&&(_0x37b211?-0x1<_0x37b211['index'](_0x211edb):0x1===_0x211edb['nodeType']&&_0x4550a7['find']['matchesSelector'](_0x211edb,_0x40be4e))){
_0x530e5d['push'](_0x211edb);
break;

}return this['pushStack'](0x1<_0x530e5d['length']?_0x4550a7['uniqueSort'](_0x530e5d):_0x530e5d);

},'index':function(_0x3e3335){
return _0x3e3335?'string'==typeof _0x3e3335?_0x268633['call'](_0x4550a7(_0x3e3335),this[0x0]):_0x268633['call'](this,_0x3e3335['jquery']?_0x3e3335[0x0]:_0x3e3335):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x474a52,_0x227870){
return this['pushStack'](_0x4550a7['uniqueSort'](_0x4550a7['merge'](this['get'](),_0x4550a7(_0x474a52,_0x227870))));

},'addBack':function(_0x30e1ec){
return this['add'](null==_0x30e1ec?this['prevObject']:this['prevObject']['filter'](_0x30e1ec));

}
});
_0x4550a7['each']({
'parent':function(_0x5286d7){
return(_0x5286d7=_0x5286d7['parentNode'])&&0xb!==_0x5286d7['nodeType']?_0x5286d7:null;

},'parents':function(_0x36c07e){
return _0x3ed60d(_0x36c07e,'parentNode');

},'parentsUntil':function(_0xddf572,_0x181bc9,_0x252510){
return _0x3ed60d(_0xddf572,'parentNode',_0x252510);

},'next':function(_0x22f4ca){
return _0xb93a40(_0x22f4ca,'nextSibling');

},'prev':function(_0x457872){
return _0xb93a40(_0x457872,'previousSibling');

},'nextAll':function(_0x140449){
return _0x3ed60d(_0x140449,'nextSibling');

},'prevAll':function(_0x37e18c){
return _0x3ed60d(_0x37e18c,'previousSibling');

},'nextUntil':function(_0x33e52e,_0x571503,_0x2ab47a){
return _0x3ed60d(_0x33e52e,'nextSibling',_0x2ab47a);

},'prevUntil':function(_0x4ed483,_0x375c89,_0x38926b){
return _0x3ed60d(_0x4ed483,'previousSibling',_0x38926b);

},'siblings':function(_0x5282b9){
return _0x328ab2((_0x5282b9['parentNode']||{

})['firstChild'],_0x5282b9);

},'children':function(_0x27277a){
return _0x328ab2(_0x27277a['firstChild']);

},'contents':function(_0x52f2a3){
return _0x1ae504(_0x52f2a3,'iframe')?_0x52f2a3['contentDocument']:(_0x1ae504(_0x52f2a3,'template')&&(_0x52f2a3=_0x52f2a3['content']||_0x52f2a3),_0x4550a7['merge']([],_0x52f2a3['childNodes']));

}
},function(_0x3132af,_0x1eab24){
_0x4550a7['fn'][_0x3132af]=function(_0x35c534,_0x33b1f2){
var _0x27e0f5=_0x4550a7['map'](this,_0x1eab24,_0x35c534);
return'Until'!==_0x3132af['slice'](-0x5)&&(_0x33b1f2=_0x35c534),_0x33b1f2&&'string'==typeof _0x33b1f2&&(_0x27e0f5=_0x4550a7['filter'](_0x33b1f2,_0x27e0f5)),0x1<this['length']&&(_0x8a3b6[_0x3132af]||_0x4550a7['uniqueSort'](_0x27e0f5),_0x82d19a['test'](_0x3132af)&&_0x27e0f5['reverse']()),this['pushStack'](_0x27e0f5);

};

});
var _0x368a82=/[^\x20\t\r\n\f]+/g;
_0x4550a7['Callbacks']=function(_0x12ae8c){
var _0x1f880b;
if('string'==typeof _0x12ae8c){
var _0x40dbdf={

};
_0x1f880b=(_0x4550a7['each'](_0x12ae8c['match'](_0x368a82)||[],function(_0x535c25,_0xd06f84){
_0x40dbdf[_0xd06f84]=!0x0;

}),_0x40dbdf);

}else _0x1f880b=_0x4550a7['extend']({

},_0x12ae8c);
_0x12ae8c=_0x1f880b;
var _0x5d5db0,_0x2a1e49,_0xa9fa41,_0x523fa3,_0x55b9fe=[],_0x51eeb8=[],_0x13c0e3=-0x1,_0x4a64b3=function(){
_0x523fa3=_0x523fa3||_0x12ae8c['once'];
for(_0xa9fa41=_0x5d5db0=!0x0;
_0x51eeb8['length'];
_0x13c0e3=-0x1)for(_0x2a1e49=_0x51eeb8['shift']();
++_0x13c0e3<_0x55b9fe['length'];
)!0x1===_0x55b9fe[_0x13c0e3]['apply'](_0x2a1e49[0x0],_0x2a1e49[0x1])&&_0x12ae8c['stopOnFalse']&&(_0x13c0e3=_0x55b9fe['length'],_0x2a1e49=!0x1);
_0x12ae8c['memory']||(_0x2a1e49=!0x1);
_0x5d5db0=!0x1;
_0x523fa3&&(_0x55b9fe=_0x2a1e49?[]:'');

},_0x53fbaf={
'add':function(){
return _0x55b9fe&&(_0x2a1e49&&!_0x5d5db0&&(_0x13c0e3=_0x55b9fe['length']-0x1,_0x51eeb8['push'](_0x2a1e49)),function _0x27963c(_0x57923d){
_0x4550a7['each'](_0x57923d,function(_0x4d59b0,_0x548ab9){
_0x4550a7['isFunction'](_0x548ab9)?_0x12ae8c['unique']&&_0x53fbaf['has'](_0x548ab9)||_0x55b9fe['push'](_0x548ab9):_0x548ab9&&_0x548ab9['length']&&'string'!==_0x4550a7['type'](_0x548ab9)&&_0x27963c(_0x548ab9);

});

}(arguments),_0x2a1e49&&!_0x5d5db0&&_0x4a64b3()),this;

},'remove':function(){
return _0x4550a7['each'](arguments,function(_0x43c09e,_0x1421d7){
for(var _0x86df3f;
-0x1<(_0x86df3f=_0x4550a7['inArray'](_0x1421d7,_0x55b9fe,_0x86df3f));
)_0x55b9fe['splice'](_0x86df3f,0x1),_0x86df3f<=_0x13c0e3&&_0x13c0e3--;

}),this;

},'has':function(_0x227a63){
return _0x227a63?-0x1<_0x4550a7['inArray'](_0x227a63,_0x55b9fe):0x0<_0x55b9fe['length'];

},'empty':function(){
return _0x55b9fe&&(_0x55b9fe=[]),this;

},'disable':function(){
return _0x523fa3=_0x51eeb8=[],_0x55b9fe=_0x2a1e49='',this;

},'disabled':function(){
return!_0x55b9fe;

},'lock':function(){
return _0x523fa3=_0x51eeb8=[],_0x2a1e49||_0x5d5db0||(_0x55b9fe=_0x2a1e49=''),this;

},'locked':function(){
return!!_0x523fa3;

},'fireWith':function(_0x4237d1,_0x5aabcc){
return _0x523fa3||(_0x5aabcc=_0x5aabcc||[],_0x5aabcc=[_0x4237d1,_0x5aabcc['slice']?_0x5aabcc['slice']():_0x5aabcc],_0x51eeb8['push'](_0x5aabcc),_0x5d5db0||_0x4a64b3()),this;

},'fire':function(){
return _0x53fbaf['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0xa9fa41;

}
};
return _0x53fbaf;

};
_0x4550a7['extend']({
'Deferred':function(_0x472171){
var _0x157d82=[['notify','progress',_0x4550a7['Callbacks']('memory'),_0x4550a7['Callbacks']('memory'),0x2],['resolve','done',_0x4550a7['Callbacks']('once\x20memory'),_0x4550a7['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x4550a7['Callbacks']('once\x20memory'),_0x4550a7['Callbacks']('once\x20memory'),0x1,'rejected']],_0x2fd3f9='pending',_0x432ea6={
'state':function(){
return _0x2fd3f9;

},'always':function(){
return _0x574a68['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x40b533){
return _0x432ea6['then'](null,_0x40b533);

},'pipe':function(){
var _0x517ab2=arguments;
return _0x4550a7['Deferred'](function(_0x9342e1){
_0x4550a7['each'](_0x157d82,function(_0x4e0b35,_0x2c7eba){
var _0x1d964b=_0x4550a7['isFunction'](_0x517ab2[_0x2c7eba[0x4]])&&_0x517ab2[_0x2c7eba[0x4]];
_0x574a68[_0x2c7eba[0x1]](function(){
var _0x57a6e8=_0x1d964b&&_0x1d964b['apply'](this,arguments);
_0x57a6e8&&_0x4550a7['isFunction'](_0x57a6e8['promise'])?_0x57a6e8['promise']()['progress'](_0x9342e1['notify'])['done'](_0x9342e1['resolve'])['fail'](_0x9342e1['reject']):_0x9342e1[_0x2c7eba[0x0]+'With'](this,_0x1d964b?[_0x57a6e8]:arguments);

});

});
_0x517ab2=null;

})['promise']();

},'then':function(_0x2f02c8,_0x12f858,_0x7e0ddf){
function _0x5a14bd(_0x122024,_0x56e45f,_0x285a6d,_0x1a5c24){
return function(){
var _0x4861d2=this,_0x317043=arguments,_0x564690=function(){
var _0x20fd27,_0x47ce35;
if(!(_0x122024<_0x444eb8)){
if(_0x20fd27=_0x285a6d['apply'](_0x4861d2,_0x317043),_0x20fd27===_0x56e45f['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x47ce35=_0x20fd27&&('object'==typeof _0x20fd27||'function'==typeof _0x20fd27)&&_0x20fd27['then'];
_0x4550a7['isFunction'](_0x47ce35)?_0x1a5c24?_0x47ce35['call'](_0x20fd27,_0x5a14bd(_0x444eb8,_0x56e45f,_0x23b96e,_0x1a5c24),_0x5a14bd(_0x444eb8,_0x56e45f,_0x445d78,_0x1a5c24)):(_0x444eb8++,_0x47ce35['call'](_0x20fd27,_0x5a14bd(_0x444eb8,_0x56e45f,_0x23b96e,_0x1a5c24),_0x5a14bd(_0x444eb8,_0x56e45f,_0x445d78,_0x1a5c24),_0x5a14bd(_0x444eb8,_0x56e45f,_0x23b96e,_0x56e45f['notifyWith']))):(_0x285a6d!==_0x23b96e&&(_0x4861d2=void 0x0,_0x317043=[_0x20fd27]),(_0x1a5c24||_0x56e45f['resolveWith'])(_0x4861d2,_0x317043));

}
},_0x894753=_0x1a5c24?_0x564690:function(){
try{
_0x564690();

}catch(_0x1aa511){
_0x4550a7['Deferred']['exceptionHook']&&_0x4550a7['Deferred']['exceptionHook'](_0x1aa511,_0x894753['stackTrace']),_0x122024+0x1>=_0x444eb8&&(_0x285a6d!==_0x445d78&&(_0x4861d2=void 0x0,_0x317043=[_0x1aa511]),_0x56e45f['rejectWith'](_0x4861d2,_0x317043));

}
};
_0x122024?_0x894753():(_0x4550a7['Deferred']['getStackHook']&&(_0x894753['stackTrace']=_0x4550a7['Deferred']['getStackHook']()),_0x5c872e['setTimeout'](_0x894753));

};

}var _0x444eb8=0x0;
return _0x4550a7['Deferred'](function(_0x321f30){
_0x157d82[0x0][0x3]['add'](_0x5a14bd(0x0,_0x321f30,_0x4550a7['isFunction'](_0x7e0ddf)?_0x7e0ddf:_0x23b96e,_0x321f30['notifyWith']));
_0x157d82[0x1][0x3]['add'](_0x5a14bd(0x0,_0x321f30,_0x4550a7['isFunction'](_0x2f02c8)?_0x2f02c8:_0x23b96e));
_0x157d82[0x2][0x3]['add'](_0x5a14bd(0x0,_0x321f30,_0x4550a7['isFunction'](_0x12f858)?_0x12f858:_0x445d78));

})['promise']();

},'promise':function(_0x180a6e){
return null!=_0x180a6e?_0x4550a7['extend'](_0x180a6e,_0x432ea6):_0x432ea6;

}
},_0x574a68={

};
return _0x4550a7['each'](_0x157d82,function(_0x2f068c,_0x53dcfa){
var _0x447098=_0x53dcfa[0x2],_0x48d7f4=_0x53dcfa[0x5];
_0x432ea6[_0x53dcfa[0x1]]=_0x447098['add'];
_0x48d7f4&&_0x447098['add'](function(){
_0x2fd3f9=_0x48d7f4;

},_0x157d82[0x3-_0x2f068c][0x2]['disable'],_0x157d82[0x0][0x2]['lock']);
_0x447098['add'](_0x53dcfa[0x3]['fire']);
_0x574a68[_0x53dcfa[0x0]]=function(){
return _0x574a68[_0x53dcfa[0x0]+'With'](this===_0x574a68?void 0x0:this,arguments),this;

};
_0x574a68[_0x53dcfa[0x0]+'With']=_0x447098['fireWith'];

}),_0x432ea6['promise'](_0x574a68),_0x472171&&_0x472171['call'](_0x574a68,_0x574a68),_0x574a68;

},'when':function(_0x345f3){
var _0x3d4865=arguments['length'],_0x18918e=_0x3d4865,_0x1fb668=Array(_0x18918e),_0x340375=_0x452e80['call'](arguments),_0x3f478e=_0x4550a7['Deferred'](),_0x5c708b=function(_0x3bec13){
return function(_0x5339bf){
_0x1fb668[_0x3bec13]=this;
_0x340375[_0x3bec13]=0x1<arguments['length']?_0x452e80['call'](arguments):_0x5339bf;
--_0x3d4865||_0x3f478e['resolveWith'](_0x1fb668,_0x340375);

};

};
if(0x1>=_0x3d4865&&(_0x525b61(_0x345f3,_0x3f478e['done'](_0x5c708b(_0x18918e))['resolve'],_0x3f478e['reject'],!_0x3d4865),'pending'===_0x3f478e['state']()||_0x4550a7['isFunction'](_0x340375[_0x18918e]&&_0x340375[_0x18918e]['then'])))return _0x3f478e['then']();
for(;
_0x18918e--;
)_0x525b61(_0x340375[_0x18918e],_0x5c708b(_0x18918e),_0x3f478e['reject']);
return _0x3f478e['promise']();

}
});
var _0x2f150f=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x4550a7['Deferred']['exceptionHook']=function(_0x58ed2b,_0x291683){
_0x5c872e['console']&&_0x5c872e['console']['warn']&&_0x58ed2b&&_0x2f150f['test'](_0x58ed2b['name'])&&_0x5c872e['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x58ed2b['message'],_0x58ed2b['stack'],_0x291683);

};
_0x4550a7['readyException']=function(_0x3d37ec){
_0x5c872e['setTimeout'](function(){
throw _0x3d37ec;

});

};
var _0x4cd1ba=_0x4550a7['Deferred']();
_0x4550a7['fn']['ready']=function(_0x1fde64){
return _0x4cd1ba['then'](_0x1fde64)['catch'](function(_0x41d230){
_0x4550a7['readyException'](_0x41d230);

}),this;

};
_0x4550a7['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x9e3681){
(!0x0===_0x9e3681?--_0x4550a7['readyWait']:_0x4550a7['isReady'])||(_0x4550a7['isReady']=!0x0,!0x0!==_0x9e3681&&0x0<--_0x4550a7['readyWait']||_0x4cd1ba['resolveWith'](_0x161924,[_0x4550a7]));

}
});
_0x4550a7['ready']['then']=_0x4cd1ba['then'];
'complete'===_0x161924['readyState']||'loading'!==_0x161924['readyState']&&!_0x161924['documentElement']['doScroll']?_0x5c872e['setTimeout'](_0x4550a7['ready']):(_0x161924['addEventListener']('DOMContentLoaded',_0x3ab96e),_0x5c872e['addEventListener']('load',_0x3ab96e));
var _0xbc23fd=function(_0x1af9d3,_0x35e52b,_0x332e31,_0x2c9d38,_0x44f1dd,_0x223e80,_0x8e95a4){
var _0x5904fa=0x0,_0x26558e=_0x1af9d3['length'],_0x4b4e34=null==_0x332e31;
if('object'===_0x4550a7['type'](_0x332e31))for(_0x5904fa in(_0x44f1dd=!0x0,_0x332e31))_0xbc23fd(_0x1af9d3,_0x35e52b,_0x5904fa,_0x332e31[_0x5904fa],!0x0,_0x223e80,_0x8e95a4);
else if(void 0x0!==_0x2c9d38&&(_0x44f1dd=!0x0,_0x4550a7['isFunction'](_0x2c9d38)||(_0x8e95a4=!0x0),_0x4b4e34&&(_0x8e95a4?(_0x35e52b['call'](_0x1af9d3,_0x2c9d38),_0x35e52b=null):(_0x4b4e34=_0x35e52b,_0x35e52b=function(_0xc38e0f,_0x67e097,_0xb831ef){
return _0x4b4e34['call'](_0x4550a7(_0xc38e0f),_0xb831ef);

})),_0x35e52b))for(;
_0x5904fa<_0x26558e;
_0x5904fa++)_0x35e52b(_0x1af9d3[_0x5904fa],_0x332e31,_0x8e95a4?_0x2c9d38:_0x2c9d38['call'](_0x1af9d3[_0x5904fa],_0x5904fa,_0x35e52b(_0x1af9d3[_0x5904fa],_0x332e31)));
return _0x44f1dd?_0x1af9d3:_0x4b4e34?_0x35e52b['call'](_0x1af9d3):_0x26558e?_0x35e52b(_0x1af9d3[0x0],_0x332e31):_0x223e80;

},_0x13fef2=function(_0x404faf){
return 0x1===_0x404faf['nodeType']||0x9===_0x404faf['nodeType']||!+_0x404faf['nodeType'];

};
_0x2c0efd['uid']=0x1;
_0x2c0efd['prototype']={
'cache':function(_0xc52b58){
var _0x31d0e3=_0xc52b58[this['expando']];
return _0x31d0e3||(_0x31d0e3={

},_0x13fef2(_0xc52b58)&&(_0xc52b58['nodeType']?_0xc52b58[this['expando']]=_0x31d0e3:Object['defineProperty'](_0xc52b58,this['expando'],{
'value':_0x31d0e3,'configurable':!0x0
}))),_0x31d0e3;

},'set':function(_0x275d4f,_0xf14169,_0x3cfdec){
var _0x43718d;
_0x275d4f=this['cache'](_0x275d4f);
if('string'==typeof _0xf14169)_0x275d4f[_0x4550a7['camelCase'](_0xf14169)]=_0x3cfdec;
else for(_0x43718d in _0xf14169)_0x275d4f[_0x4550a7['camelCase'](_0x43718d)]=_0xf14169[_0x43718d];
return _0x275d4f;

},'get':function(_0x345978,_0x3d1e7e){
return void 0x0===_0x3d1e7e?this['cache'](_0x345978):_0x345978[this['expando']]&&_0x345978[this['expando']][_0x4550a7['camelCase'](_0x3d1e7e)];

},'access':function(_0x514727,_0xaad9bb,_0x5cc15a){
return void 0x0===_0xaad9bb||_0xaad9bb&&'string'==typeof _0xaad9bb&&void 0x0===_0x5cc15a?this['get'](_0x514727,_0xaad9bb):(this['set'](_0x514727,_0xaad9bb,_0x5cc15a),void 0x0!==_0x5cc15a?_0x5cc15a:_0xaad9bb);

},'remove':function(_0x551e0b,_0x2edcbb){
var _0x5292d0,_0x6767dd=_0x551e0b[this['expando']];
if(void 0x0!==_0x6767dd){
if(void 0x0!==_0x2edcbb){
Array['isArray'](_0x2edcbb)?_0x2edcbb=_0x2edcbb['map'](_0x4550a7['camelCase']):(_0x2edcbb=_0x4550a7['camelCase'](_0x2edcbb),_0x2edcbb=_0x2edcbb in _0x6767dd?[_0x2edcbb]:_0x2edcbb['match'](_0x368a82)||[]);
for(_0x5292d0=_0x2edcbb['length'];
_0x5292d0--;
)delete _0x6767dd[_0x2edcbb[_0x5292d0]];

}(void 0x0===_0x2edcbb||_0x4550a7['isEmptyObject'](_0x6767dd))&&(_0x551e0b['nodeType']?_0x551e0b[this['expando']]=void 0x0:delete _0x551e0b[this['expando']]);

}
},'hasData':function(_0x5cf485){
_0x5cf485=_0x5cf485[this['expando']];
return void 0x0!==_0x5cf485&&!_0x4550a7['isEmptyObject'](_0x5cf485);

}
};
var _0x466f01=new _0x2c0efd(),_0x310f79=new _0x2c0efd(),_0x31c207=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x1898de=/[A-Z]/g;
_0x4550a7['extend']({
'hasData':function(_0x13ee84){
return _0x310f79['hasData'](_0x13ee84)||_0x466f01['hasData'](_0x13ee84);

},'data':function(_0x283079,_0x58344b,_0x140169){
return _0x310f79['access'](_0x283079,_0x58344b,_0x140169);

},'removeData':function(_0x444486,_0x5e94ff){
_0x310f79['remove'](_0x444486,_0x5e94ff);

},'_data':function(_0x3fcf8b,_0x263b21,_0x17a804){
return _0x466f01['access'](_0x3fcf8b,_0x263b21,_0x17a804);

},'_removeData':function(_0xc47593,_0x4aeba9){
_0x466f01['remove'](_0xc47593,_0x4aeba9);

}
});
_0x4550a7['fn']['extend']({
'data':function(_0x537e99,_0x5b7279){
var _0x464635,_0x55fe77,_0x5ab376,_0x12ca69=this[0x0],_0x2f44fd=_0x12ca69&&_0x12ca69['attributes'];
if(void 0x0===_0x537e99){
if(this['length']&&(_0x5ab376=_0x310f79['get'](_0x12ca69),0x1===_0x12ca69['nodeType']&&!_0x466f01['get'](_0x12ca69,'hasDataAttrs'))){
for(_0x464635=_0x2f44fd['length'];
_0x464635--;
)_0x2f44fd[_0x464635]&&(_0x55fe77=_0x2f44fd[_0x464635]['name'],0x0===_0x55fe77['indexOf']('data-')&&(_0x55fe77=_0x4550a7['camelCase'](_0x55fe77['slice'](0x5)),_0x5ba48b(_0x12ca69,_0x55fe77,_0x5ab376[_0x55fe77])));
_0x466f01['set'](_0x12ca69,'hasDataAttrs',!0x0);

}return _0x5ab376;

}return'object'==typeof _0x537e99?this['each'](function(){
_0x310f79['set'](this,_0x537e99);

}):_0xbc23fd(this,function(_0xd9fe70){
var _0x14449c;
if(_0x12ca69&&void 0x0===_0xd9fe70){
if((_0x14449c=_0x310f79['get'](_0x12ca69,_0x537e99),void 0x0!==_0x14449c)||(_0x14449c=_0x5ba48b(_0x12ca69,_0x537e99),void 0x0!==_0x14449c))return _0x14449c;

}else this['each'](function(){
_0x310f79['set'](this,_0x537e99,_0xd9fe70);

});

},null,_0x5b7279,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x12df37){
return this['each'](function(){
_0x310f79['remove'](this,_0x12df37);

});

}
});
_0x4550a7['extend']({
'queue':function(_0x1e6cde,_0x12e617,_0x57a788){
var _0x35a774;
if(_0x1e6cde)return _0x12e617=(_0x12e617||'fx')+'queue',_0x35a774=_0x466f01['get'](_0x1e6cde,_0x12e617),_0x57a788&&(!_0x35a774||Array['isArray'](_0x57a788)?_0x35a774=_0x466f01['access'](_0x1e6cde,_0x12e617,_0x4550a7['makeArray'](_0x57a788)):_0x35a774['push'](_0x57a788)),_0x35a774||[];

},'dequeue':function(_0x301b21,_0x440055){
_0x440055=_0x440055||'fx';
var _0x4439f4=_0x4550a7['queue'](_0x301b21,_0x440055),_0x425469=_0x4439f4['length'],_0x4d528c=_0x4439f4['shift'](),_0x5c06b2=_0x4550a7['_queueHooks'](_0x301b21,_0x440055),_0x2b369b=function(){
_0x4550a7['dequeue'](_0x301b21,_0x440055);

};
'inprogress'===_0x4d528c&&(_0x4d528c=_0x4439f4['shift'](),_0x425469--);
_0x4d528c&&('fx'===_0x440055&&_0x4439f4['unshift']('inprogress'),delete _0x5c06b2['stop'],_0x4d528c['call'](_0x301b21,_0x2b369b,_0x5c06b2));
!_0x425469&&_0x5c06b2&&_0x5c06b2['empty']['fire']();

},'_queueHooks':function(_0x5dda3b,_0x3cf62b){
var _0x3870d7=_0x3cf62b+'queueHooks';
return _0x466f01['get'](_0x5dda3b,_0x3870d7)||_0x466f01['access'](_0x5dda3b,_0x3870d7,{
'empty':_0x4550a7['Callbacks']('once\x20memory')['add'](function(){
_0x466f01['remove'](_0x5dda3b,[_0x3cf62b+'queue',_0x3870d7]);

})
});

}
});
_0x4550a7['fn']['extend']({
'queue':function(_0x29eafc,_0x3a3129){
var _0xe1b24e=0x2;
return'string'!=typeof _0x29eafc&&(_0x3a3129=_0x29eafc,_0x29eafc='fx',_0xe1b24e--),arguments['length']<_0xe1b24e?_0x4550a7['queue'](this[0x0],_0x29eafc):void 0x0===_0x3a3129?this:this['each'](function(){
var _0x58f3a3=_0x4550a7['queue'](this,_0x29eafc,_0x3a3129);
_0x4550a7['_queueHooks'](this,_0x29eafc);
'fx'===_0x29eafc&&'inprogress'!==_0x58f3a3[0x0]&&_0x4550a7['dequeue'](this,_0x29eafc);

});

},'dequeue':function(_0x300271){
return this['each'](function(){
_0x4550a7['dequeue'](this,_0x300271);

});

},'clearQueue':function(_0x5eae35){
return this['queue'](_0x5eae35||'fx',[]);

},'promise':function(_0xeebf66,_0x45809e){
var _0x3287d5,_0x44d1c8=0x1,_0x411bbc=_0x4550a7['Deferred'](),_0x2c0970=this,_0x2240db=this['length'],_0x237f97=function(){
--_0x44d1c8||_0x411bbc['resolveWith'](_0x2c0970,[_0x2c0970]);

};
'string'!=typeof _0xeebf66&&(_0x45809e=_0xeebf66,_0xeebf66=void 0x0);
for(_0xeebf66=_0xeebf66||'fx';
_0x2240db--;
)(_0x3287d5=_0x466f01['get'](_0x2c0970[_0x2240db],_0xeebf66+'queueHooks'))&&_0x3287d5['empty']&&(_0x44d1c8++,_0x3287d5['empty']['add'](_0x237f97));
return _0x237f97(),_0x411bbc['promise'](_0x45809e);

}
});
var _0x12c6f1=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x9e6545=RegExp('^(?:([+-])=|)('+_0x12c6f1+')([a-z%]*)$','i'),_0x22fc88=['Top','Right','Bottom','Left'],_0x2cd5ca=function(_0x49bea9,_0x2e2d54){
return _0x49bea9=_0x2e2d54||_0x49bea9,'none'===_0x49bea9['style']['display']||''===_0x49bea9['style']['display']&&_0x4550a7['contains'](_0x49bea9['ownerDocument'],_0x49bea9)&&'none'===_0x4550a7['css'](_0x49bea9,'display');

},_0x5c4bb5=function(_0x8523a6,_0x1fa5d0,_0x4d252d,_0x202556){
var _0x35eae3,_0x22f0f4={

};
for(_0x35eae3 in _0x1fa5d0)_0x22f0f4[_0x35eae3]=_0x8523a6['style'][_0x35eae3],_0x8523a6['style'][_0x35eae3]=_0x1fa5d0[_0x35eae3];
_0x4d252d=_0x4d252d['apply'](_0x8523a6,_0x202556||[]);
for(_0x35eae3 in _0x1fa5d0)_0x8523a6['style'][_0x35eae3]=_0x22f0f4[_0x35eae3];
return _0x4d252d;

},_0x5403f7={

};
_0x4550a7['fn']['extend']({
'show':function(){
return _0x199262(this,!0x0);

},'hide':function(){
return _0x199262(this);

},'toggle':function(_0x2e9d7a){
return'boolean'==typeof _0x2e9d7a?_0x2e9d7a?this['show']():this['hide']():this['each'](function(){
_0x2cd5ca(this)?_0x4550a7(this)['show']():_0x4550a7(this)['hide']();

});

}
});
var _0x31b789=/^(?:checkbox|radio)$/i,_0x3cf7f8=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x649b28=/^$|\/(?:java|ecma)script/i,_0x118a4a={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x118a4a['optgroup']=_0x118a4a['option'];
_0x118a4a['tbody']=_0x118a4a['tfoot']=_0x118a4a['colgroup']=_0x118a4a['caption']=_0x118a4a['thead'];
_0x118a4a['th']=_0x118a4a['td'];
var _0x5162d7=/<|&#?\w+;
/,_0x4606fa=_0x161924['createDocumentFragment']()['appendChild'](_0x161924['createElement']('div')),_0x1661db=_0x161924['createElement']('input');
_0x1661db['setAttribute']('type','radio');
_0x1661db['setAttribute']('checked','checked');
_0x1661db['setAttribute']('name','t');
_0x4606fa['appendChild'](_0x1661db);
_0x2528ab['checkClone']=_0x4606fa['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x4606fa['innerHTML']='<textarea>x</textarea>';
_0x2528ab['noCloneChecked']=!!_0x4606fa['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x16856e=_0x161924['documentElement'],_0x8dadf3=/^key/,_0x1a80c7=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x1bee09=/^([^.]*)(?:\.(.+)|)/;
_0x4550a7['event']={
'global':{

},'add':function(_0x2db0e0,_0x52b989,_0x56859e,_0x4622ca,_0x3c654a){
var _0x5b9417,_0x1e9534,_0x4d8961,_0x190ea6,_0x100a3e,_0x54e5dd,_0x38e45c,_0x1d4e09,_0x28c9cd,_0x13d323;
if(_0x100a3e=_0x466f01['get'](_0x2db0e0)){
_0x56859e['handler']&&(_0x5b9417=_0x56859e,_0x56859e=_0x5b9417['handler'],_0x3c654a=_0x5b9417['selector']);
_0x3c654a&&_0x4550a7['find']['matchesSelector'](_0x16856e,_0x3c654a);
_0x56859e['guid']||(_0x56859e['guid']=_0x4550a7['guid']++);
(_0x190ea6=_0x100a3e['events'])||(_0x190ea6=_0x100a3e['events']={

});
(_0x1e9534=_0x100a3e['handle'])||(_0x1e9534=_0x100a3e['handle']=function(_0x5ea511){
return'undefined'!=typeof _0x4550a7&&_0x4550a7['event']['triggered']!==_0x5ea511['type']?_0x4550a7['event']['dispatch']['apply'](_0x2db0e0,arguments):void 0x0;

});
_0x52b989=(_0x52b989||'')['match'](_0x368a82)||[''];
for(_0x100a3e=_0x52b989['length'];
_0x100a3e--;
)_0x4d8961=_0x1bee09['exec'](_0x52b989[_0x100a3e])||[],_0x28c9cd=_0x13d323=_0x4d8961[0x1],_0x4d8961=(_0x4d8961[0x2]||'')['split']('.')['sort'](),_0x28c9cd&&(_0x38e45c=_0x4550a7['event']['special'][_0x28c9cd]||{

},_0x28c9cd=(_0x3c654a?_0x38e45c['delegateType']:_0x38e45c['bindType'])||_0x28c9cd,_0x38e45c=_0x4550a7['event']['special'][_0x28c9cd]||{

},_0x54e5dd=_0x4550a7['extend']({
'type':_0x28c9cd,'origType':_0x13d323,'data':_0x4622ca,'handler':_0x56859e,'guid':_0x56859e['guid'],'selector':_0x3c654a,'needsContext':_0x3c654a&&_0x4550a7['expr']['match']['needsContext']['test'](_0x3c654a),'namespace':_0x4d8961['join']('.')
},_0x5b9417),(_0x1d4e09=_0x190ea6[_0x28c9cd])||(_0x1d4e09=_0x190ea6[_0x28c9cd]=[],_0x1d4e09['delegateCount']=0x0,_0x38e45c['setup']&&!0x1!==_0x38e45c['setup']['call'](_0x2db0e0,_0x4622ca,_0x4d8961,_0x1e9534)||_0x2db0e0['addEventListener']&&_0x2db0e0['addEventListener'](_0x28c9cd,_0x1e9534)),_0x38e45c['add']&&(_0x38e45c['add']['call'](_0x2db0e0,_0x54e5dd),_0x54e5dd['handler']['guid']||(_0x54e5dd['handler']['guid']=_0x56859e['guid'])),_0x3c654a?_0x1d4e09['splice'](_0x1d4e09['delegateCount']++,0x0,_0x54e5dd):_0x1d4e09['push'](_0x54e5dd),_0x4550a7['event']['global'][_0x28c9cd]=!0x0);

}
},'remove':function(_0x581d2c,_0x2d53af,_0x26dd2e,_0x4b3c87,_0x10c5f2){
var _0x2d1cf1,_0x8f35b5,_0x110815,_0x1a9c99,_0x335557,_0x24b9ce,_0x4eeaa8,_0x5bb1c6,_0x4a9a25,_0x244a62,_0x3c753c,_0x16d620=_0x466f01['hasData'](_0x581d2c)&&_0x466f01['get'](_0x581d2c);
if(_0x16d620&&(_0x1a9c99=_0x16d620['events'])){
_0x2d53af=(_0x2d53af||'')['match'](_0x368a82)||[''];
for(_0x335557=_0x2d53af['length'];
_0x335557--;
)if(_0x110815=_0x1bee09['exec'](_0x2d53af[_0x335557])||[],_0x4a9a25=_0x3c753c=_0x110815[0x1],_0x244a62=(_0x110815[0x2]||'')['split']('.')['sort'](),_0x4a9a25){
_0x4eeaa8=_0x4550a7['event']['special'][_0x4a9a25]||{

};
_0x4a9a25=(_0x4b3c87?_0x4eeaa8['delegateType']:_0x4eeaa8['bindType'])||_0x4a9a25;
_0x5bb1c6=_0x1a9c99[_0x4a9a25]||[];
_0x110815=_0x110815[0x2]&&RegExp('(^|\x5c.)'+_0x244a62['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x8f35b5=_0x2d1cf1=_0x5bb1c6['length'];
_0x2d1cf1--;
)_0x24b9ce=_0x5bb1c6[_0x2d1cf1],!_0x10c5f2&&_0x3c753c!==_0x24b9ce['origType']||_0x26dd2e&&_0x26dd2e['guid']!==_0x24b9ce['guid']||_0x110815&&!_0x110815['test'](_0x24b9ce['namespace'])||_0x4b3c87&&_0x4b3c87!==_0x24b9ce['selector']&&('**'!==_0x4b3c87||!_0x24b9ce['selector'])||(_0x5bb1c6['splice'](_0x2d1cf1,0x1),_0x24b9ce['selector']&&_0x5bb1c6['delegateCount']--,_0x4eeaa8['remove']&&_0x4eeaa8['remove']['call'](_0x581d2c,_0x24b9ce));
_0x8f35b5&&!_0x5bb1c6['length']&&(_0x4eeaa8['teardown']&&!0x1!==_0x4eeaa8['teardown']['call'](_0x581d2c,_0x244a62,_0x16d620['handle'])||_0x4550a7['removeEvent'](_0x581d2c,_0x4a9a25,_0x16d620['handle']),delete _0x1a9c99[_0x4a9a25]);

}else for(_0x4a9a25 in _0x1a9c99)_0x4550a7['event']['remove'](_0x581d2c,_0x4a9a25+_0x2d53af[_0x335557],_0x26dd2e,_0x4b3c87,!0x0);
_0x4550a7['isEmptyObject'](_0x1a9c99)&&_0x466f01['remove'](_0x581d2c,'handle\x20events');

}
},'dispatch':function(_0x175423){
var _0x5d7270=_0x4550a7['event']['fix'](_0x175423),_0x314006,_0xe54080,_0x39cd7f,_0x186155,_0x25c97f,_0x22c70e,_0x4a9552=Array(arguments['length']);
_0xe54080=(_0x466f01['get'](this,'events')||{

})[_0x5d7270['type']]||[];
var _0x2cee2c=_0x4550a7['event']['special'][_0x5d7270['type']]||{

};
_0x4a9552[0x0]=_0x5d7270;
for(_0x314006=0x1;
_0x314006<arguments['length'];
_0x314006++)_0x4a9552[_0x314006]=arguments[_0x314006];
if(_0x5d7270['delegateTarget']=this,!_0x2cee2c['preDispatch']||!0x1!==_0x2cee2c['preDispatch']['call'](this,_0x5d7270)){
_0x22c70e=_0x4550a7['event']['handlers']['call'](this,_0x5d7270,_0xe54080);
for(_0x314006=0x0;
(_0x186155=_0x22c70e[_0x314006++])&&!_0x5d7270['isPropagationStopped']();
){
_0x5d7270['currentTarget']=_0x186155['elem'];
for(_0xe54080=0x0;
(_0x25c97f=_0x186155['handlers'][_0xe54080++])&&!_0x5d7270['isImmediatePropagationStopped']();
)_0x5d7270['rnamespace']&&!_0x5d7270['rnamespace']['test'](_0x25c97f['namespace'])||(_0x5d7270['handleObj']=_0x25c97f,_0x5d7270['data']=_0x25c97f['data'],_0x39cd7f=((_0x4550a7['event']['special'][_0x25c97f['origType']]||{

})['handle']||_0x25c97f['handler'])['apply'](_0x186155['elem'],_0x4a9552),void 0x0!==_0x39cd7f&&!0x1===(_0x5d7270['result']=_0x39cd7f)&&(_0x5d7270['preventDefault'](),_0x5d7270['stopPropagation']()));

}return _0x2cee2c['postDispatch']&&_0x2cee2c['postDispatch']['call'](this,_0x5d7270),_0x5d7270['result'];

}
},'handlers':function(_0x3d4cc8,_0x4cd3a5){
var _0x43bc5f,_0x3df67b,_0x74b7a0,_0x19e92c,_0x9da6f,_0x34ed0a=[],_0x24c91e=_0x4cd3a5['delegateCount'],_0x566e79=_0x3d4cc8['target'];
if(_0x24c91e&&_0x566e79['nodeType']&&!('click'===_0x3d4cc8['type']&&0x1<=_0x3d4cc8['button']))for(;
_0x566e79!==this;
_0x566e79=_0x566e79['parentNode']||this)if(0x1===_0x566e79['nodeType']&&('click'!==_0x3d4cc8['type']||!0x0!==_0x566e79['disabled'])){
_0x19e92c=[];
_0x9da6f={

};
for(_0x43bc5f=0x0;
_0x43bc5f<_0x24c91e;
_0x43bc5f++)_0x3df67b=_0x4cd3a5[_0x43bc5f],_0x74b7a0=_0x3df67b['selector']+'\x20',void 0x0===_0x9da6f[_0x74b7a0]&&(_0x9da6f[_0x74b7a0]=_0x3df67b['needsContext']?-0x1<_0x4550a7(_0x74b7a0,this)['index'](_0x566e79):_0x4550a7['find'](_0x74b7a0,this,null,[_0x566e79])['length']),_0x9da6f[_0x74b7a0]&&_0x19e92c['push'](_0x3df67b);
_0x19e92c['length']&&_0x34ed0a['push']({
'elem':_0x566e79,'handlers':_0x19e92c
});

}return _0x566e79=this,_0x24c91e<_0x4cd3a5['length']&&_0x34ed0a['push']({
'elem':_0x566e79,'handlers':_0x4cd3a5['slice'](_0x24c91e)
}),_0x34ed0a;

},'addProp':function(_0x22e80e,_0x1ba7be){
Object['defineProperty'](_0x4550a7['Event']['prototype'],_0x22e80e,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x4550a7['isFunction'](_0x1ba7be)?function(){
if(this['originalEvent'])return _0x1ba7be(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x22e80e];

},'set':function(_0x550ab1){
Object['defineProperty'](this,_0x22e80e,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x550ab1
});

}
});

},'fix':function(_0x5f6cfb){
return _0x5f6cfb[_0x4550a7['expando']]?_0x5f6cfb:new _0x4550a7['Event'](_0x5f6cfb);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x3362a0()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x3362a0()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x1ae504(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x760938){
return _0x1ae504(_0x760938['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x1c9885){
void 0x0!==_0x1c9885['result']&&_0x1c9885['originalEvent']&&(_0x1c9885['originalEvent']['returnValue']=_0x1c9885['result']);

}
}
}
};
_0x4550a7['removeEvent']=function(_0x16d88a,_0x1bc205,_0x1ad0af){
_0x16d88a['removeEventListener']&&_0x16d88a['removeEventListener'](_0x1bc205,_0x1ad0af);

};
_0x4550a7['Event']=function(_0x3bb83d,_0x1d7f19){
return this instanceof _0x4550a7['Event']?(_0x3bb83d&&_0x3bb83d['type']?(this['originalEvent']=_0x3bb83d,this['type']=_0x3bb83d['type'],this['isDefaultPrevented']=_0x3bb83d['defaultPrevented']||void 0x0===_0x3bb83d['defaultPrevented']&&!0x1===_0x3bb83d['returnValue']?_0x3ae9eb:_0x2fa1a1,this['target']=_0x3bb83d['target']&&0x3===_0x3bb83d['target']['nodeType']?_0x3bb83d['target']['parentNode']:_0x3bb83d['target'],this['currentTarget']=_0x3bb83d['currentTarget'],this['relatedTarget']=_0x3bb83d['relatedTarget']):this['type']=_0x3bb83d,_0x1d7f19&&_0x4550a7['extend'](this,_0x1d7f19),this['timeStamp']=_0x3bb83d&&_0x3bb83d['timeStamp']||_0x4550a7['now'](),void(this[_0x4550a7['expando']]=!0x0)):new _0x4550a7['Event'](_0x3bb83d,_0x1d7f19);

};
_0x4550a7['Event']['prototype']={
'constructor':_0x4550a7['Event'],'isDefaultPrevented':_0x2fa1a1,'isPropagationStopped':_0x2fa1a1,'isImmediatePropagationStopped':_0x2fa1a1,'isSimulated':!0x1,'preventDefault':function(){
var _0x9c98bc=this['originalEvent'];
this['isDefaultPrevented']=_0x3ae9eb;
_0x9c98bc&&!this['isSimulated']&&_0x9c98bc['preventDefault']();

},'stopPropagation':function(){
var _0xd30be=this['originalEvent'];
this['isPropagationStopped']=_0x3ae9eb;
_0xd30be&&!this['isSimulated']&&_0xd30be['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x22cf22=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x3ae9eb;
_0x22cf22&&!this['isSimulated']&&_0x22cf22['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x4550a7['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x1bfc85){
var _0x4ad984=_0x1bfc85['button'];
return null==_0x1bfc85['which']&&_0x8dadf3['test'](_0x1bfc85['type'])?null!=_0x1bfc85['charCode']?_0x1bfc85['charCode']:_0x1bfc85['keyCode']:!_0x1bfc85['which']&&void 0x0!==_0x4ad984&&_0x1a80c7['test'](_0x1bfc85['type'])?0x1&_0x4ad984?0x1:0x2&_0x4ad984?0x3:0x4&_0x4ad984?0x2:0x0:_0x1bfc85['which'];

}
},_0x4550a7['event']['addProp']);
_0x4550a7['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x24c226,_0x5cc42b){
_0x4550a7['event']['special'][_0x24c226]={
'delegateType':_0x5cc42b,'bindType':_0x5cc42b,'handle':function(_0x50be45){
var _0x523e87,_0x5b1715=_0x50be45['relatedTarget'],_0x1c56b2=_0x50be45['handleObj'];
return _0x5b1715&&(_0x5b1715===this||_0x4550a7['contains'](this,_0x5b1715))||(_0x50be45['type']=_0x1c56b2['origType'],_0x523e87=_0x1c56b2['handler']['apply'](this,arguments),_0x50be45['type']=_0x5cc42b),_0x523e87;

}
};

});
_0x4550a7['fn']['extend']({
'on':function(_0x1cad09,_0x36d55a,_0x24828c,_0x6c84fe){
return _0x3139a7(this,_0x1cad09,_0x36d55a,_0x24828c,_0x6c84fe);

},'one':function(_0x1928a2,_0x2b7d13,_0x3a5fd5,_0x3af720){
return _0x3139a7(this,_0x1928a2,_0x2b7d13,_0x3a5fd5,_0x3af720,0x1);

},'off':function(_0x445e4a,_0x2bba10,_0x393f53){
var _0x48fdc4,_0x5c1c3a;
if(_0x445e4a&&_0x445e4a['preventDefault']&&_0x445e4a['handleObj'])return _0x48fdc4=_0x445e4a['handleObj'],_0x4550a7(_0x445e4a['delegateTarget'])['off'](_0x48fdc4['namespace']?_0x48fdc4['origType']+'.'+_0x48fdc4['namespace']:_0x48fdc4['origType'],_0x48fdc4['selector'],_0x48fdc4['handler']),this;
if('object'==typeof _0x445e4a){
for(_0x5c1c3a in _0x445e4a)this['off'](_0x5c1c3a,_0x2bba10,_0x445e4a[_0x5c1c3a]);
return this;

}return!0x1!==_0x2bba10&&'function'!=typeof _0x2bba10||(_0x393f53=_0x2bba10,_0x2bba10=void 0x0),!0x1===_0x393f53&&(_0x393f53=_0x2fa1a1),this['each'](function(){
_0x4550a7['event']['remove'](this,_0x445e4a,_0x393f53,_0x2bba10);

});

}
});
var _0x1f1d99=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x24a10f=/<script|<style|<link/i,_0x491c41=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x35b230=/^true\/(.*)/,_0x46f68c=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x4550a7['extend']({
'htmlPrefilter':function(_0x251ecd){
return _0x251ecd['replace'](_0x1f1d99,'<$1></$2>');

},'clone':function(_0x30e579,_0x299fa1,_0x186610){
var _0x4a7490,_0x2dd619,_0x1403a7,_0x5d71ee,_0x338437=_0x30e579['cloneNode'](!0x0),_0x343997=_0x4550a7['contains'](_0x30e579['ownerDocument'],_0x30e579);
if(!_0x2528ab['noCloneChecked']&&!(0x1!==_0x30e579['nodeType']&&0xb!==_0x30e579['nodeType']||_0x4550a7['isXMLDoc'](_0x30e579))){
_0x5d71ee=_0x7f9271(_0x338437);
_0x1403a7=_0x7f9271(_0x30e579);
_0x4a7490=0x0;
for(_0x2dd619=_0x1403a7['length'];
_0x4a7490<_0x2dd619;
_0x4a7490++){
var _0x492928=_0x1403a7[_0x4a7490],_0xafe304=_0x5d71ee[_0x4a7490],_0x299de6=_0xafe304['nodeName']['toLowerCase']();
'input'===_0x299de6&&_0x31b789['test'](_0x492928['type'])?_0xafe304['checked']=_0x492928['checked']:'input'!==_0x299de6&&'textarea'!==_0x299de6||(_0xafe304['defaultValue']=_0x492928['defaultValue']);

}
}if(_0x299fa1)if(_0x186610){
_0x1403a7=_0x1403a7||_0x7f9271(_0x30e579);
_0x5d71ee=_0x5d71ee||_0x7f9271(_0x338437);
_0x4a7490=0x0;
for(_0x2dd619=_0x1403a7['length'];
_0x4a7490<_0x2dd619;
_0x4a7490++)_0x45a31d(_0x1403a7[_0x4a7490],_0x5d71ee[_0x4a7490]);

}else _0x45a31d(_0x30e579,_0x338437);
return _0x5d71ee=_0x7f9271(_0x338437,'script'),0x0<_0x5d71ee['length']&&_0x3e13a0(_0x5d71ee,!_0x343997&&_0x7f9271(_0x30e579,'script')),_0x338437;

},'cleanData':function(_0x55cb97){
for(var _0x2233a7,_0x3d03d3,_0x4b4bd3,_0x514122=_0x4550a7['event']['special'],_0x28fe6c=0x0;
void 0x0!==(_0x3d03d3=_0x55cb97[_0x28fe6c]);
_0x28fe6c++)if(_0x13fef2(_0x3d03d3)){
if(_0x2233a7=_0x3d03d3[_0x466f01['expando']]){
if(_0x2233a7['events'])for(_0x4b4bd3 in _0x2233a7['events'])_0x514122[_0x4b4bd3]?_0x4550a7['event']['remove'](_0x3d03d3,_0x4b4bd3):_0x4550a7['removeEvent'](_0x3d03d3,_0x4b4bd3,_0x2233a7['handle']);
_0x3d03d3[_0x466f01['expando']]=void 0x0;

}_0x3d03d3[_0x310f79['expando']]&&(_0x3d03d3[_0x310f79['expando']]=void 0x0);

}
}
});
_0x4550a7['fn']['extend']({
'detach':function(_0x399eb7){
return _0x2e0ef0(this,_0x399eb7,!0x0);

},'remove':function(_0x129b37){
return _0x2e0ef0(this,_0x129b37);

},'text':function(_0x5c15d6){
return _0xbc23fd(this,function(_0x48e929){
return void 0x0===_0x48e929?_0x4550a7['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x48e929);

});

},null,_0x5c15d6,arguments['length']);

},'append':function(){
return _0x178803(this,arguments,function(_0x1c700c){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x30e495(this,_0x1c700c)['appendChild'](_0x1c700c);

});

},'prepend':function(){
return _0x178803(this,arguments,function(_0x4299aa){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0xb846de=_0x30e495(this,_0x4299aa);
_0xb846de['insertBefore'](_0x4299aa,_0xb846de['firstChild']);

}
});

},'before':function(){
return _0x178803(this,arguments,function(_0x5471ee){
this['parentNode']&&this['parentNode']['insertBefore'](_0x5471ee,this);

});

},'after':function(){
return _0x178803(this,arguments,function(_0x420a10){
this['parentNode']&&this['parentNode']['insertBefore'](_0x420a10,this['nextSibling']);

});

},'empty':function(){
for(var _0x2c02b9,_0x11a7e0=0x0;
null!=(_0x2c02b9=this[_0x11a7e0]);
_0x11a7e0++)0x1===_0x2c02b9['nodeType']&&(_0x4550a7['cleanData'](_0x7f9271(_0x2c02b9,!0x1)),_0x2c02b9['textContent']='');
return this;

},'clone':function(_0x583e1c,_0x369e4a){
return _0x583e1c=null!=_0x583e1c&&_0x583e1c,_0x369e4a=null==_0x369e4a?_0x583e1c:_0x369e4a,this['map'](function(){
return _0x4550a7['clone'](this,_0x583e1c,_0x369e4a);

});

},'html':function(_0x52c53e){
return _0xbc23fd(this,function(_0x160cf8){
var _0x25e737=this[0x0]||{

},_0x39b380=0x0,_0x99f522=this['length'];
if(void 0x0===_0x160cf8&&0x1===_0x25e737['nodeType'])return _0x25e737['innerHTML'];
if('string'==typeof _0x160cf8&&!_0x24a10f['test'](_0x160cf8)&&!_0x118a4a[(_0x3cf7f8['exec'](_0x160cf8)||['',''])[0x1]['toLowerCase']()]){
_0x160cf8=_0x4550a7['htmlPrefilter'](_0x160cf8);
try{
for(;
_0x39b380<_0x99f522;
_0x39b380++)_0x25e737=this[_0x39b380]||{

},0x1===_0x25e737['nodeType']&&(_0x4550a7['cleanData'](_0x7f9271(_0x25e737,!0x1)),_0x25e737['innerHTML']=_0x160cf8);
_0x25e737=0x0;

}catch(_0x24e778){

}
}_0x25e737&&this['empty']()['append'](_0x160cf8);

},null,_0x52c53e,arguments['length']);

},'replaceWith':function(){
var _0x28d28=[];
return _0x178803(this,arguments,function(_0x5e9a4e){
var _0x41a0c3=this['parentNode'];
0x0>_0x4550a7['inArray'](this,_0x28d28)&&(_0x4550a7['cleanData'](_0x7f9271(this)),_0x41a0c3&&_0x41a0c3['replaceChild'](_0x5e9a4e,this));

},_0x28d28);

}
});
_0x4550a7['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x1152bb,_0x2af170){
_0x4550a7['fn'][_0x1152bb]=function(_0x6e0bd3){
for(var _0x4b39f4=[],_0x1f6a4f=_0x4550a7(_0x6e0bd3),_0xd77ba3=_0x1f6a4f['length']-0x1,_0x166e0f=0x0;
_0x166e0f<=_0xd77ba3;
_0x166e0f++)_0x6e0bd3=_0x166e0f===_0xd77ba3?this:this['clone'](!0x0),_0x4550a7(_0x1f6a4f[_0x166e0f])[_0x2af170](_0x6e0bd3),_0x2e55c9['apply'](_0x4b39f4,_0x6e0bd3['get']());
return this['pushStack'](_0x4b39f4);

};

});
var _0xd9bd47=/^margin/,_0x31894a=RegExp('^('+_0x12c6f1+')(?!px)[a-z%]+$','i'),_0x13a519=function(_0x1dcc1c){
var _0x237426=_0x1dcc1c['ownerDocument']['defaultView'];
return _0x237426&&_0x237426['opener']||(_0x237426=_0x5c872e),_0x237426['getComputedStyle'](_0x1dcc1c);

},_0x209011=function(){
if(_0x364c4d){
_0x364c4d['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x364c4d['innerHTML']='';
_0x16856e['appendChild'](_0x42e867);
var _0x3988e8=_0x5c872e['getComputedStyle'](_0x364c4d);
_0x4839d4='1%'!==_0x3988e8['top'];
_0x456982='2px'===_0x3988e8['marginLeft'];
_0x5bd3eb='4px'===_0x3988e8['width'];
_0x364c4d['style']['marginRight']='50%';
_0x1afcaa='4px'===_0x3988e8['marginRight'];
_0x16856e['removeChild'](_0x42e867);
_0x364c4d=null;

}
},_0x4839d4,_0x5bd3eb,_0x1afcaa,_0x456982,_0x42e867=_0x161924['createElement']('div'),_0x364c4d=_0x161924['createElement']('div');
_0x364c4d['style']&&(_0x364c4d['style']['backgroundClip']='content-box',_0x364c4d['cloneNode'](!0x0)['style']['backgroundClip']='',_0x2528ab['clearCloneStyle']='content-box'===_0x364c4d['style']['backgroundClip'],_0x42e867['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x42e867['appendChild'](_0x364c4d),_0x4550a7['extend'](_0x2528ab,{
'pixelPosition':function(){
return _0x209011(),_0x4839d4;

},'boxSizingReliable':function(){
return _0x209011(),_0x5bd3eb;

},'pixelMarginRight':function(){
return _0x209011(),_0x1afcaa;

},'reliableMarginLeft':function(){
return _0x209011(),_0x456982;

}
}));
!0x0;
var _0x570e33=/^(none|table(?!-c[ea]).+)/,_0xf0c660=/^--/,_0x21fa72={
'position':'absolute','visibility':'hidden','display':'block'
},_0x4c7d6f={
'letterSpacing':'0','fontWeight':'400'
},_0x3224c0=['Webkit','Moz','ms'],_0x55455f=_0x161924['createElement']('div')['style'];
_0x4550a7['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x45aea0,_0xe74e2b){
if(_0xe74e2b){
var _0x17d541=_0x5140de(_0x45aea0,'opacity');
return''===_0x17d541?'1':_0x17d541;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x485c8e,_0x50eb36,_0x49de25,_0x174e8f){
if(_0x485c8e&&0x3!==_0x485c8e['nodeType']&&0x8!==_0x485c8e['nodeType']&&_0x485c8e['style']){
var _0x41d35a,_0x4aa587,_0x1ce8e8,_0x351312=_0x4550a7['camelCase'](_0x50eb36),_0x3f778a=_0xf0c660['test'](_0x50eb36),_0x4a7c4e=_0x485c8e['style'];
return _0x3f778a||(_0x50eb36=_0x286fe0(_0x351312)),_0x1ce8e8=_0x4550a7['cssHooks'][_0x50eb36]||_0x4550a7['cssHooks'][_0x351312],void 0x0===_0x49de25?_0x1ce8e8&&'get'in _0x1ce8e8&&void 0x0!==(_0x41d35a=_0x1ce8e8['get'](_0x485c8e,!0x1,_0x174e8f))?_0x41d35a:_0x4a7c4e[_0x50eb36]:(_0x4aa587=typeof _0x49de25,'string'===_0x4aa587&&(_0x41d35a=_0x9e6545['exec'](_0x49de25))&&_0x41d35a[0x1]&&(_0x49de25=_0xed0fe5(_0x485c8e,_0x50eb36,_0x41d35a),_0x4aa587='number'),null!=_0x49de25&&_0x49de25===_0x49de25&&('number'===_0x4aa587&&(_0x49de25+=_0x41d35a&&_0x41d35a[0x3]||(_0x4550a7['cssNumber'][_0x351312]?'':'px')),_0x2528ab['clearCloneStyle']||''!==_0x49de25||0x0!==_0x50eb36['indexOf']('background')||(_0x4a7c4e[_0x50eb36]='inherit'),_0x1ce8e8&&'set'in _0x1ce8e8&&void 0x0===(_0x49de25=_0x1ce8e8['set'](_0x485c8e,_0x49de25,_0x174e8f))||(_0x3f778a?_0x4a7c4e['setProperty'](_0x50eb36,_0x49de25):_0x4a7c4e[_0x50eb36]=_0x49de25)),void 0x0);

}
},'css':function(_0x4f97c2,_0x53d1ae,_0x43c1bf,_0x26d9ce){
var _0x1a30d2,_0x4ca7d9,_0x44c24a,_0x2bf0bc=_0x4550a7['camelCase'](_0x53d1ae);
return _0xf0c660['test'](_0x53d1ae)||(_0x53d1ae=_0x286fe0(_0x2bf0bc)),_0x44c24a=_0x4550a7['cssHooks'][_0x53d1ae]||_0x4550a7['cssHooks'][_0x2bf0bc],_0x44c24a&&'get'in _0x44c24a&&(_0x1a30d2=_0x44c24a['get'](_0x4f97c2,!0x0,_0x43c1bf)),void 0x0===_0x1a30d2&&(_0x1a30d2=_0x5140de(_0x4f97c2,_0x53d1ae,_0x26d9ce)),'normal'===_0x1a30d2&&_0x53d1ae in _0x4c7d6f&&(_0x1a30d2=_0x4c7d6f[_0x53d1ae]),''===_0x43c1bf||_0x43c1bf?(_0x4ca7d9=parseFloat(_0x1a30d2),!0x0===_0x43c1bf||isFinite(_0x4ca7d9)?_0x4ca7d9||0x0:_0x1a30d2):_0x1a30d2;

}
});
_0x4550a7['each'](['height','width'],function(_0x85ba3f,_0x25c612){
_0x4550a7['cssHooks'][_0x25c612]={
'get':function(_0x1c3969,_0x4aba44,_0x5d9bc4){
if(_0x4aba44)return!_0x570e33['test'](_0x4550a7['css'](_0x1c3969,'display'))||_0x1c3969['getClientRects']()['length']&&_0x1c3969['getBoundingClientRect']()['width']?_0x52c19c(_0x1c3969,_0x25c612,_0x5d9bc4):_0x5c4bb5(_0x1c3969,_0x21fa72,function(){
return _0x52c19c(_0x1c3969,_0x25c612,_0x5d9bc4);

});

},'set':function(_0x168a39,_0x32865d,_0x35306f){
var _0x5af57a,_0xd4f157=_0x35306f&&_0x13a519(_0x168a39);
_0x35306f=_0x35306f&&_0x11a1e0(_0x168a39,_0x25c612,_0x35306f,'border-box'===_0x4550a7['css'](_0x168a39,'boxSizing',!0x1,_0xd4f157),_0xd4f157);
return _0x35306f&&(_0x5af57a=_0x9e6545['exec'](_0x32865d))&&'px'!==(_0x5af57a[0x3]||'px')&&(_0x168a39['style'][_0x25c612]=_0x32865d,_0x32865d=_0x4550a7['css'](_0x168a39,_0x25c612)),_0x52120d(_0x168a39,_0x32865d,_0x35306f);

}
};

});
_0x4550a7['cssHooks']['marginLeft']=_0x1a9357(_0x2528ab['reliableMarginLeft'],function(_0x2b8399,_0x5288f9){
if(_0x5288f9)return(parseFloat(_0x5140de(_0x2b8399,'marginLeft'))||_0x2b8399['getBoundingClientRect']()['left']-_0x5c4bb5(_0x2b8399,{
'marginLeft':0x0
},function(){
return _0x2b8399['getBoundingClientRect']()['left'];

}))+'px';

});
_0x4550a7['each']({
'margin':'','padding':'','border':'Width'
},function(_0x4f0566,_0x4b94aa){
_0x4550a7['cssHooks'][_0x4f0566+_0x4b94aa]={
'expand':function(_0x3ec027){
var _0x295bf1=0x0,_0x28ed56={

};
for(_0x3ec027='string'==typeof _0x3ec027?_0x3ec027['split']('\x20'):[_0x3ec027];
0x4>_0x295bf1;
_0x295bf1++)_0x28ed56[_0x4f0566+_0x22fc88[_0x295bf1]+_0x4b94aa]=_0x3ec027[_0x295bf1]||_0x3ec027[_0x295bf1-0x2]||_0x3ec027[0x0];
return _0x28ed56;

}
};
_0xd9bd47['test'](_0x4f0566)||(_0x4550a7['cssHooks'][_0x4f0566+_0x4b94aa]['set']=_0x52120d);

});
_0x4550a7['fn']['extend']({
'css':function(_0x3dea2d,_0x4bfccc){
return _0xbc23fd(this,function(_0x25c33e,_0x1d0bf7,_0x3a2054){
var _0xdadf4b,_0x1a1335={

},_0x34662c=0x0;
if(Array['isArray'](_0x1d0bf7)){
_0x3a2054=_0x13a519(_0x25c33e);
for(_0xdadf4b=_0x1d0bf7['length'];
_0x34662c<_0xdadf4b;
_0x34662c++)_0x1a1335[_0x1d0bf7[_0x34662c]]=_0x4550a7['css'](_0x25c33e,_0x1d0bf7[_0x34662c],!0x1,_0x3a2054);
return _0x1a1335;

}return void 0x0!==_0x3a2054?_0x4550a7['style'](_0x25c33e,_0x1d0bf7,_0x3a2054):_0x4550a7['css'](_0x25c33e,_0x1d0bf7);

},_0x3dea2d,_0x4bfccc,0x1<arguments['length']);

}
});
_0x4550a7['Tween']=_0x56530b;
_0x56530b['prototype']={
'constructor':_0x56530b,'init':function(_0x1f3447,_0x8a45cf,_0x50858f,_0x501ea2,_0x4d2d6f,_0x3817e0){
this['elem']=_0x1f3447;
this['prop']=_0x50858f;
this['easing']=_0x4d2d6f||_0x4550a7['easing']['_default'];
this['options']=_0x8a45cf;
this['start']=this['now']=this['cur']();
this['end']=_0x501ea2;
this['unit']=_0x3817e0||(_0x4550a7['cssNumber'][_0x50858f]?'':'px');

},'cur':function(){
var _0x2075d3=_0x56530b['propHooks'][this['prop']];
return _0x2075d3&&_0x2075d3['get']?_0x2075d3['get'](this):_0x56530b['propHooks']['_default']['get'](this);

},'run':function(_0x52ac46){
var _0x28f145,_0x1a9cc8=_0x56530b['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x28f145=_0x4550a7['easing'][this['easing']](_0x52ac46,this['options']['duration']*_0x52ac46,0x0,0x1,this['options']['duration']):this['pos']=_0x28f145=_0x52ac46,this['now']=(this['end']-this['start'])*_0x28f145+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x1a9cc8&&_0x1a9cc8['set']?_0x1a9cc8['set'](this):_0x56530b['propHooks']['_default']['set'](this),this;

}
};
_0x56530b['prototype']['init']['prototype']=_0x56530b['prototype'];
_0x56530b['propHooks']={
'_default':{
'get':function(_0x4891d0){
var _0x2e048d;
return 0x1!==_0x4891d0['elem']['nodeType']||null!=_0x4891d0['elem'][_0x4891d0['prop']]&&null==_0x4891d0['elem']['style'][_0x4891d0['prop']]?_0x4891d0['elem'][_0x4891d0['prop']]:(_0x2e048d=_0x4550a7['css'](_0x4891d0['elem'],_0x4891d0['prop'],''),_0x2e048d&&'auto'!==_0x2e048d?_0x2e048d:0x0);

},'set':function(_0x289095){
_0x4550a7['fx']['step'][_0x289095['prop']]?_0x4550a7['fx']['step'][_0x289095['prop']](_0x289095):0x1!==_0x289095['elem']['nodeType']||null==_0x289095['elem']['style'][_0x4550a7['cssProps'][_0x289095['prop']]]&&!_0x4550a7['cssHooks'][_0x289095['prop']]?_0x289095['elem'][_0x289095['prop']]=_0x289095['now']:_0x4550a7['style'](_0x289095['elem'],_0x289095['prop'],_0x289095['now']+_0x289095['unit']);

}
}
};
_0x56530b['propHooks']['scrollTop']=_0x56530b['propHooks']['scrollLeft']={
'set':function(_0x2196e9){
_0x2196e9['elem']['nodeType']&&_0x2196e9['elem']['parentNode']&&(_0x2196e9['elem'][_0x2196e9['prop']]=_0x2196e9['now']);

}
};
_0x4550a7['easing']={
'linear':function(_0x3e5d13){
return _0x3e5d13;

},'swing':function(_0x1746bd){
return 0.5-Math['cos'](_0x1746bd*Math['PI'])/0x2;

},'_default':'swing'
};
_0x4550a7['fx']=_0x56530b['prototype']['init'];
_0x4550a7['fx']['step']={

};
var _0x3c07e8,_0x597385,_0x50e3fe=/^(?:toggle|show|hide)$/,_0x2f98e7=/queueHooks$/;
_0x4550a7['Animation']=_0x4550a7['extend'](_0xc6a5f1,{
'tweeners':{
'*':[function(_0x577d65,_0x2c7ce9){
var _0x198e3a=this['createTween'](_0x577d65,_0x2c7ce9);
return _0xed0fe5(_0x198e3a['elem'],_0x577d65,_0x9e6545['exec'](_0x2c7ce9),_0x198e3a),_0x198e3a;

}]
},'tweener':function(_0x14ae5a,_0x4aefa1){
_0x4550a7['isFunction'](_0x14ae5a)?(_0x4aefa1=_0x14ae5a,_0x14ae5a=['*']):_0x14ae5a=_0x14ae5a['match'](_0x368a82);
for(var _0x51fe85,_0x3396dc=0x0,_0xe45e5=_0x14ae5a['length'];
_0x3396dc<_0xe45e5;
_0x3396dc++)_0x51fe85=_0x14ae5a[_0x3396dc],_0xc6a5f1['tweeners'][_0x51fe85]=_0xc6a5f1['tweeners'][_0x51fe85]||[],_0xc6a5f1['tweeners'][_0x51fe85]['unshift'](_0x4aefa1);

},'prefilters':[function(_0x58ad71,_0x1a67a4,_0x29d684){
var _0x5c3a01,_0x21a384,_0x4cf65f,_0x159931,_0x3c533e,_0x5256e4,_0x195105,_0x59b34b,_0x38f14b='width'in _0x1a67a4||'height'in _0x1a67a4,_0x2d3d8a=this,_0x275426={

},_0x2d940f=_0x58ad71['style'],_0x2adfc2=_0x58ad71['nodeType']&&_0x2cd5ca(_0x58ad71),_0x6b78fc=_0x466f01['get'](_0x58ad71,'fxshow');
_0x29d684['queue']||(_0x159931=_0x4550a7['_queueHooks'](_0x58ad71,'fx'),null==_0x159931['unqueued']&&(_0x159931['unqueued']=0x0,_0x3c533e=_0x159931['empty']['fire'],_0x159931['empty']['fire']=function(){
_0x159931['unqueued']||_0x3c533e();

}),_0x159931['unqueued']++,_0x2d3d8a['always'](function(){
_0x2d3d8a['always'](function(){
_0x159931['unqueued']--;
_0x4550a7['queue'](_0x58ad71,'fx')['length']||_0x159931['empty']['fire']();

});

}));
for(_0x5c3a01 in _0x1a67a4)if(_0x21a384=_0x1a67a4[_0x5c3a01],_0x50e3fe['test'](_0x21a384)){
if(delete _0x1a67a4[_0x5c3a01],_0x4cf65f=_0x4cf65f||'toggle'===_0x21a384,_0x21a384===(_0x2adfc2?'hide':'show')){
if('show'!==_0x21a384||!_0x6b78fc||void 0x0===_0x6b78fc[_0x5c3a01])continue;
_0x2adfc2=!0x0;

}_0x275426[_0x5c3a01]=_0x6b78fc&&_0x6b78fc[_0x5c3a01]||_0x4550a7['style'](_0x58ad71,_0x5c3a01);

}if(_0x5256e4=!_0x4550a7['isEmptyObject'](_0x1a67a4),_0x5256e4||!_0x4550a7['isEmptyObject'](_0x275426))for(_0x5c3a01 in(_0x38f14b&&0x1===_0x58ad71['nodeType']&&(_0x29d684['overflow']=[_0x2d940f['overflow'],_0x2d940f['overflowX'],_0x2d940f['overflowY']],_0x195105=_0x6b78fc&&_0x6b78fc['display'],null==_0x195105&&(_0x195105=_0x466f01['get'](_0x58ad71,'display')),_0x59b34b=_0x4550a7['css'](_0x58ad71,'display'),'none'===_0x59b34b&&(_0x195105?_0x59b34b=_0x195105:(_0x199262([_0x58ad71],!0x0),_0x195105=_0x58ad71['style']['display']||_0x195105,_0x59b34b=_0x4550a7['css'](_0x58ad71,'display'),_0x199262([_0x58ad71]))),('inline'===_0x59b34b||'inline-block'===_0x59b34b&&null!=_0x195105)&&'none'===_0x4550a7['css'](_0x58ad71,'float')&&(_0x5256e4||(_0x2d3d8a['done'](function(){
_0x2d940f['display']=_0x195105;

}),null==_0x195105&&(_0x59b34b=_0x2d940f['display'],_0x195105='none'===_0x59b34b?'':_0x59b34b)),_0x2d940f['display']='inline-block')),_0x29d684['overflow']&&(_0x2d940f['overflow']='hidden',_0x2d3d8a['always'](function(){
_0x2d940f['overflow']=_0x29d684['overflow'][0x0];
_0x2d940f['overflowX']=_0x29d684['overflow'][0x1];
_0x2d940f['overflowY']=_0x29d684['overflow'][0x2];

})),_0x5256e4=!0x1,_0x275426))_0x5256e4||(_0x6b78fc?'hidden'in _0x6b78fc&&(_0x2adfc2=_0x6b78fc['hidden']):_0x6b78fc=_0x466f01['access'](_0x58ad71,'fxshow',{
'display':_0x195105
}),_0x4cf65f&&(_0x6b78fc['hidden']=!_0x2adfc2),_0x2adfc2&&_0x199262([_0x58ad71],!0x0),_0x2d3d8a['done'](function(){
_0x2adfc2||_0x199262([_0x58ad71]);
_0x466f01['remove'](_0x58ad71,'fxshow');
for(_0x5c3a01 in _0x275426)_0x4550a7['style'](_0x58ad71,_0x5c3a01,_0x275426[_0x5c3a01]);

})),_0x5256e4=_0x11326e(_0x2adfc2?_0x6b78fc[_0x5c3a01]:0x0,_0x5c3a01,_0x2d3d8a),_0x5c3a01 in _0x6b78fc||(_0x6b78fc[_0x5c3a01]=_0x5256e4['start'],_0x2adfc2&&(_0x5256e4['end']=_0x5256e4['start'],_0x5256e4['start']=0x0));

}],'prefilter':function(_0x3ed537,_0x3ce90e){
_0x3ce90e?_0xc6a5f1['prefilters']['unshift'](_0x3ed537):_0xc6a5f1['prefilters']['push'](_0x3ed537);

}
});
_0x4550a7['speed']=function(_0x5c50f9,_0xa55359,_0x38318f){
var _0x3c3bb3=_0x5c50f9&&'object'==typeof _0x5c50f9?_0x4550a7['extend']({

},_0x5c50f9):{
'complete':_0x38318f||!_0x38318f&&_0xa55359||_0x4550a7['isFunction'](_0x5c50f9)&&_0x5c50f9,'duration':_0x5c50f9,'easing':_0x38318f&&_0xa55359||_0xa55359&&!_0x4550a7['isFunction'](_0xa55359)&&_0xa55359
};
return _0x4550a7['fx']['off']?_0x3c3bb3['duration']=0x0:'number'!=typeof _0x3c3bb3['duration']&&(_0x3c3bb3['duration']in _0x4550a7['fx']['speeds']?_0x3c3bb3['duration']=_0x4550a7['fx']['speeds'][_0x3c3bb3['duration']]:_0x3c3bb3['duration']=_0x4550a7['fx']['speeds']['_default']),null!=_0x3c3bb3['queue']&&!0x0!==_0x3c3bb3['queue']||(_0x3c3bb3['queue']='fx'),_0x3c3bb3['old']=_0x3c3bb3['complete'],_0x3c3bb3['complete']=function(){
_0x4550a7['isFunction'](_0x3c3bb3['old'])&&_0x3c3bb3['old']['call'](this);
_0x3c3bb3['queue']&&_0x4550a7['dequeue'](this,_0x3c3bb3['queue']);

},_0x3c3bb3;

};
_0x4550a7['fn']['extend']({
'fadeTo':function(_0x7a2ab2,_0x1f8df4,_0x17c457,_0x16cd27){
return this['filter'](_0x2cd5ca)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x1f8df4
},_0x7a2ab2,_0x17c457,_0x16cd27);

},'animate':function(_0x3fa4e1,_0x306ce6,_0xb9fc75,_0x1a3703){
var _0x3ff245=_0x4550a7['isEmptyObject'](_0x3fa4e1),_0x3070ba=_0x4550a7['speed'](_0x306ce6,_0xb9fc75,_0x1a3703);
_0x306ce6=function(){
var _0x108992=_0xc6a5f1(this,_0x4550a7['extend']({

},_0x3fa4e1),_0x3070ba);
(_0x3ff245||_0x466f01['get'](this,'finish'))&&_0x108992['stop'](!0x0);

};
return _0x306ce6['finish']=_0x306ce6,_0x3ff245||!0x1===_0x3070ba['queue']?this['each'](_0x306ce6):this['queue'](_0x3070ba['queue'],_0x306ce6);

},'stop':function(_0x1b8dd2,_0x3238cf,_0x51a579){
var _0x1487ce=function(_0x46380d){
var _0x4980a7=_0x46380d['stop'];
delete _0x46380d['stop'];
_0x4980a7(_0x51a579);

};
return'string'!=typeof _0x1b8dd2&&(_0x51a579=_0x3238cf,_0x3238cf=_0x1b8dd2,_0x1b8dd2=void 0x0),_0x3238cf&&!0x1!==_0x1b8dd2&&this['queue'](_0x1b8dd2||'fx',[]),this['each'](function(){
var _0x3da734=!0x0,_0x1b974e=null!=_0x1b8dd2&&_0x1b8dd2+'queueHooks',_0x1ca0cc=_0x4550a7['timers'],_0x11f1db=_0x466f01['get'](this);
if(_0x1b974e)_0x11f1db[_0x1b974e]&&_0x11f1db[_0x1b974e]['stop']&&_0x1487ce(_0x11f1db[_0x1b974e]);
else for(_0x1b974e in _0x11f1db)_0x11f1db[_0x1b974e]&&_0x11f1db[_0x1b974e]['stop']&&_0x2f98e7['test'](_0x1b974e)&&_0x1487ce(_0x11f1db[_0x1b974e]);
for(_0x1b974e=_0x1ca0cc['length'];
_0x1b974e--;
)_0x1ca0cc[_0x1b974e]['elem']!==this||null!=_0x1b8dd2&&_0x1ca0cc[_0x1b974e]['queue']!==_0x1b8dd2||(_0x1ca0cc[_0x1b974e]['anim']['stop'](_0x51a579),_0x3da734=!0x1,_0x1ca0cc['splice'](_0x1b974e,0x1));
!_0x3da734&&_0x51a579||_0x4550a7['dequeue'](this,_0x1b8dd2);

});

},'finish':function(_0x4623ef){
return!0x1!==_0x4623ef&&(_0x4623ef=_0x4623ef||'fx'),this['each'](function(){
var _0x4875cc,_0x45c49d=_0x466f01['get'](this),_0x2d7cd6=_0x45c49d[_0x4623ef+'queue'];
_0x4875cc=_0x45c49d[_0x4623ef+'queueHooks'];
var _0x1d3e31=_0x4550a7['timers'],_0x45147a=_0x2d7cd6?_0x2d7cd6['length']:0x0;
_0x45c49d['finish']=!0x0;
_0x4550a7['queue'](this,_0x4623ef,[]);
_0x4875cc&&_0x4875cc['stop']&&_0x4875cc['stop']['call'](this,!0x0);
for(_0x4875cc=_0x1d3e31['length'];
_0x4875cc--;
)_0x1d3e31[_0x4875cc]['elem']===this&&_0x1d3e31[_0x4875cc]['queue']===_0x4623ef&&(_0x1d3e31[_0x4875cc]['anim']['stop'](!0x0),_0x1d3e31['splice'](_0x4875cc,0x1));
for(_0x4875cc=0x0;
_0x4875cc<_0x45147a;
_0x4875cc++)_0x2d7cd6[_0x4875cc]&&_0x2d7cd6[_0x4875cc]['finish']&&_0x2d7cd6[_0x4875cc]['finish']['call'](this);
delete _0x45c49d['finish'];

});

}
});
_0x4550a7['each'](['toggle','show','hide'],function(_0x297f3b,_0x55ffb1){
var _0x390110=_0x4550a7['fn'][_0x55ffb1];
_0x4550a7['fn'][_0x55ffb1]=function(_0x268ac3,_0x61bb0f,_0x45beac){
return null==_0x268ac3||'boolean'==typeof _0x268ac3?_0x390110['apply'](this,arguments):this['animate'](_0x2223bb(_0x55ffb1,!0x0),_0x268ac3,_0x61bb0f,_0x45beac);

};

});
_0x4550a7['each']({
'slideDown':_0x2223bb('show'),'slideUp':_0x2223bb('hide'),'slideToggle':_0x2223bb('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x2aad5a,_0x176a53){
_0x4550a7['fn'][_0x2aad5a]=function(_0x20f5c1,_0x5d1644,_0x567341){
return this['animate'](_0x176a53,_0x20f5c1,_0x5d1644,_0x567341);

};

});
_0x4550a7['timers']=[];
_0x4550a7['fx']['tick']=function(){
var _0x5d9006,_0x503a09=0x0,_0x2433b2=_0x4550a7['timers'];
for(_0x3c07e8=_0x4550a7['now']();
_0x503a09<_0x2433b2['length'];
_0x503a09++)_0x5d9006=_0x2433b2[_0x503a09],_0x5d9006()||_0x2433b2[_0x503a09]!==_0x5d9006||_0x2433b2['splice'](_0x503a09--,0x1);
_0x2433b2['length']||_0x4550a7['fx']['stop']();
_0x3c07e8=void 0x0;

};
_0x4550a7['fx']['timer']=function(_0x3376fa){
_0x4550a7['timers']['push'](_0x3376fa);
_0x4550a7['fx']['start']();

};
_0x4550a7['fx']['interval']=0xd;
_0x4550a7['fx']['start']=function(){
_0x597385||(_0x597385=!0x0,_0x475513());

};
_0x4550a7['fx']['stop']=function(){
_0x597385=null;

};
_0x4550a7['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x4550a7['fn']['delay']=function(_0xae3d6,_0x5ddc8b){
return _0xae3d6=_0x4550a7['fx']?_0x4550a7['fx']['speeds'][_0xae3d6]||_0xae3d6:_0xae3d6,_0x5ddc8b=_0x5ddc8b||'fx',this['queue'](_0x5ddc8b,function(_0x225f11,_0xdad6ae){
var _0x3d876d=_0x5c872e['setTimeout'](_0x225f11,_0xae3d6);
_0xdad6ae['stop']=function(){
_0x5c872e['clearTimeout'](_0x3d876d);

};

});

};
var _0xa7dd7b=_0x161924['createElement']('input'),_0x16e1a7=_0x161924['createElement']('select')['appendChild'](_0x161924['createElement']('option'));
_0xa7dd7b['type']='checkbox';
_0x2528ab['checkOn']=''!==_0xa7dd7b['value'];
_0x2528ab['optSelected']=_0x16e1a7['selected'];
_0xa7dd7b=_0x161924['createElement']('input');
_0xa7dd7b['value']='t';
_0xa7dd7b['type']='radio';
_0x2528ab['radioValue']='t'===_0xa7dd7b['value'];
var _0x5070e0,_0x169fdf=_0x4550a7['expr']['attrHandle'];
_0x4550a7['fn']['extend']({
'attr':function(_0x350488,_0x4020ee){
return _0xbc23fd(this,_0x4550a7['attr'],_0x350488,_0x4020ee,0x1<arguments['length']);

},'removeAttr':function(_0xb0cdda){
return this['each'](function(){
_0x4550a7['removeAttr'](this,_0xb0cdda);

});

}
});
_0x4550a7['extend']({
'attr':function(_0x4d28a1,_0x40cb2b,_0x53c4ca){
var _0x3a9690,_0x521e35,_0x48eacc=_0x4d28a1['nodeType'];
if(0x3!==_0x48eacc&&0x8!==_0x48eacc&&0x2!==_0x48eacc)return'undefined'==typeof _0x4d28a1['getAttribute']?_0x4550a7['prop'](_0x4d28a1,_0x40cb2b,_0x53c4ca):(0x1===_0x48eacc&&_0x4550a7['isXMLDoc'](_0x4d28a1)||(_0x521e35=_0x4550a7['attrHooks'][_0x40cb2b['toLowerCase']()]||(_0x4550a7['expr']['match']['bool']['test'](_0x40cb2b)?_0x5070e0:void 0x0)),void 0x0!==_0x53c4ca?null===_0x53c4ca?void _0x4550a7['removeAttr'](_0x4d28a1,_0x40cb2b):_0x521e35&&'set'in _0x521e35&&void 0x0!==(_0x3a9690=_0x521e35['set'](_0x4d28a1,_0x53c4ca,_0x40cb2b))?_0x3a9690:(_0x4d28a1['setAttribute'](_0x40cb2b,_0x53c4ca+''),_0x53c4ca):_0x521e35&&'get'in _0x521e35&&null!==(_0x3a9690=_0x521e35['get'](_0x4d28a1,_0x40cb2b))?_0x3a9690:(_0x3a9690=_0x4550a7['find']['attr'](_0x4d28a1,_0x40cb2b),null==_0x3a9690?void 0x0:_0x3a9690));

},'attrHooks':{
'type':{
'set':function(_0x2c435b,_0x5a6754){
if(!_0x2528ab['radioValue']&&'radio'===_0x5a6754&&_0x1ae504(_0x2c435b,'input')){
var _0x51645f=_0x2c435b['value'];
return _0x2c435b['setAttribute']('type',_0x5a6754),_0x51645f&&(_0x2c435b['value']=_0x51645f),_0x5a6754;

}
}
}
},'removeAttr':function(_0x1203a7,_0x4e8510){
var _0x5b4d13,_0x389a3d=0x0,_0x41fb2c=_0x4e8510&&_0x4e8510['match'](_0x368a82);
if(_0x41fb2c&&0x1===_0x1203a7['nodeType'])for(;
_0x5b4d13=_0x41fb2c[_0x389a3d++];
)_0x1203a7['removeAttribute'](_0x5b4d13);

}
});
_0x5070e0={
'set':function(_0x5ec3bf,_0xaf92a9,_0x201c7c){
return!0x1===_0xaf92a9?_0x4550a7['removeAttr'](_0x5ec3bf,_0x201c7c):_0x5ec3bf['setAttribute'](_0x201c7c,_0x201c7c),_0x201c7c;

}
};
_0x4550a7['each'](_0x4550a7['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x3a1ba1,_0x578d1a){
var _0x467b12=_0x169fdf[_0x578d1a]||_0x4550a7['find']['attr'];
_0x169fdf[_0x578d1a]=function(_0x876ac4,_0x52bba2,_0x13fd9c){
var _0x13af7f,_0x165516,_0x51e0a5=_0x52bba2['toLowerCase']();
return _0x13fd9c||(_0x165516=_0x169fdf[_0x51e0a5],_0x169fdf[_0x51e0a5]=_0x13af7f,_0x13af7f=null!=_0x467b12(_0x876ac4,_0x52bba2,_0x13fd9c)?_0x51e0a5:null,_0x169fdf[_0x51e0a5]=_0x165516),_0x13af7f;

};

});
var _0x57f346=/^(?:input|select|textarea|button)$/i,_0x89168b=/^(?:a|area)$/i;
_0x4550a7['fn']['extend']({
'prop':function(_0x9d5a33,_0x41b304){
return _0xbc23fd(this,_0x4550a7['prop'],_0x9d5a33,_0x41b304,0x1<arguments['length']);

},'removeProp':function(_0x5ce8cf){
return this['each'](function(){
delete this[_0x4550a7['propFix'][_0x5ce8cf]||_0x5ce8cf];

});

}
});
_0x4550a7['extend']({
'prop':function(_0x32f1cc,_0x7a0409,_0x40163a){
var _0x490c30,_0x5bce93,_0x2e18b9=_0x32f1cc['nodeType'];
if(0x3!==_0x2e18b9&&0x8!==_0x2e18b9&&0x2!==_0x2e18b9)return 0x1===_0x2e18b9&&_0x4550a7['isXMLDoc'](_0x32f1cc)||(_0x7a0409=_0x4550a7['propFix'][_0x7a0409]||_0x7a0409,_0x5bce93=_0x4550a7['propHooks'][_0x7a0409]),void 0x0!==_0x40163a?_0x5bce93&&'set'in _0x5bce93&&void 0x0!==(_0x490c30=_0x5bce93['set'](_0x32f1cc,_0x40163a,_0x7a0409))?_0x490c30:_0x32f1cc[_0x7a0409]=_0x40163a:_0x5bce93&&'get'in _0x5bce93&&null!==(_0x490c30=_0x5bce93['get'](_0x32f1cc,_0x7a0409))?_0x490c30:_0x32f1cc[_0x7a0409];

},'propHooks':{
'tabIndex':{
'get':function(_0x37a968){
var _0xab9c68=_0x4550a7['find']['attr'](_0x37a968,'tabindex');
return _0xab9c68?parseInt(_0xab9c68,0xa):_0x57f346['test'](_0x37a968['nodeName'])||_0x89168b['test'](_0x37a968['nodeName'])&&_0x37a968['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x2528ab['optSelected']||(_0x4550a7['propHooks']['selected']={
'get':function(_0x40c422){
_0x40c422=_0x40c422['parentNode'];
return _0x40c422&&_0x40c422['parentNode']&&_0x40c422['parentNode']['selectedIndex'],null;

},'set':function(_0x8966b3){
_0x8966b3=_0x8966b3['parentNode'];
_0x8966b3&&(_0x8966b3['selectedIndex'],_0x8966b3['parentNode']&&_0x8966b3['parentNode']['selectedIndex']);

}
});
_0x4550a7['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x4550a7['propFix'][this['toLowerCase']()]=this;

});
_0x4550a7['fn']['extend']({
'addClass':function(_0x404a03){
var _0x1f904a,_0xba7be8,_0xcdb51e,_0x29f531,_0xe51101,_0x59bbd3,_0x24f188=0x0;
if(_0x4550a7['isFunction'](_0x404a03))return this['each'](function(_0x370e93){
_0x4550a7(this)['addClass'](_0x404a03['call'](this,_0x370e93,_0x2c31fc(this)));

});
if('string'==typeof _0x404a03&&_0x404a03)for(_0x1f904a=_0x404a03['match'](_0x368a82)||[];
_0xba7be8=this[_0x24f188++];
)if(_0x29f531=_0x2c31fc(_0xba7be8),_0xcdb51e=0x1===_0xba7be8['nodeType']&&'\x20'+_0x2ab219(_0x29f531)+'\x20'){
for(_0x59bbd3=0x0;
_0xe51101=_0x1f904a[_0x59bbd3++];
)0x0>_0xcdb51e['indexOf']('\x20'+_0xe51101+'\x20')&&(_0xcdb51e+=_0xe51101+'\x20');
_0xcdb51e=_0x2ab219(_0xcdb51e);
_0x29f531!==_0xcdb51e&&_0xba7be8['setAttribute']('class',_0xcdb51e);

}return this;

},'removeClass':function(_0x2fe502){
var _0x3c81ba,_0x377980,_0x5c1109,_0x5e301e,_0xc3dcd9,_0x1a5d75,_0x5b58bc=0x0;
if(_0x4550a7['isFunction'](_0x2fe502))return this['each'](function(_0x25d07e){
_0x4550a7(this)['removeClass'](_0x2fe502['call'](this,_0x25d07e,_0x2c31fc(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x2fe502&&_0x2fe502)for(_0x3c81ba=_0x2fe502['match'](_0x368a82)||[];
_0x377980=this[_0x5b58bc++];
)if(_0x5e301e=_0x2c31fc(_0x377980),_0x5c1109=0x1===_0x377980['nodeType']&&'\x20'+_0x2ab219(_0x5e301e)+'\x20'){
for(_0x1a5d75=0x0;
_0xc3dcd9=_0x3c81ba[_0x1a5d75++];
)for(;
-0x1<_0x5c1109['indexOf']('\x20'+_0xc3dcd9+'\x20');
)_0x5c1109=_0x5c1109['replace']('\x20'+_0xc3dcd9+'\x20','\x20');
_0x5c1109=_0x2ab219(_0x5c1109);
_0x5e301e!==_0x5c1109&&_0x377980['setAttribute']('class',_0x5c1109);

}return this;

},'toggleClass':function(_0x3cd978,_0x228344){
var _0x13a446=typeof _0x3cd978;
return'boolean'==typeof _0x228344&&'string'===_0x13a446?_0x228344?this['addClass'](_0x3cd978):this['removeClass'](_0x3cd978):_0x4550a7['isFunction'](_0x3cd978)?this['each'](function(_0x14c0d1){
_0x4550a7(this)['toggleClass'](_0x3cd978['call'](this,_0x14c0d1,_0x2c31fc(this),_0x228344),_0x228344);

}):this['each'](function(){
var _0x370b28,_0x5280cd,_0x3c9008,_0x211d80;
if('string'===_0x13a446){
_0x5280cd=0x0;
_0x3c9008=_0x4550a7(this);
for(_0x211d80=_0x3cd978['match'](_0x368a82)||[];
_0x370b28=_0x211d80[_0x5280cd++];
)_0x3c9008['hasClass'](_0x370b28)?_0x3c9008['removeClass'](_0x370b28):_0x3c9008['addClass'](_0x370b28);

}else void 0x0!==_0x3cd978&&'boolean'!==_0x13a446||(_0x370b28=_0x2c31fc(this),_0x370b28&&_0x466f01['set'](this,'__className__',_0x370b28),this['setAttribute']&&this['setAttribute']('class',_0x370b28||!0x1===_0x3cd978?'':_0x466f01['get'](this,'__className__')||''));

});

},'hasClass':function(_0xa5d680){
var _0x48f852,_0x20f454=0x0;
for(_0xa5d680='\x20'+_0xa5d680+'\x20';
_0x48f852=this[_0x20f454++];
)if(0x1===_0x48f852['nodeType']&&-0x1<('\x20'+_0x2ab219(_0x2c31fc(_0x48f852))+'\x20')['indexOf'](_0xa5d680))return!0x0;
return!0x1;

}
});
var _0x1786cc=/\r/g;
_0x4550a7['fn']['extend']({
'val':function(_0x468ecd){
var _0xa090d8,_0x2c4d52,_0x44b532,_0x46f9df=this[0x0];
if(arguments['length'])return _0x44b532=_0x4550a7['isFunction'](_0x468ecd),this['each'](function(_0x413d5a){
var _0x457a4d;
0x1===this['nodeType']&&(_0x457a4d=_0x44b532?_0x468ecd['call'](this,_0x413d5a,_0x4550a7(this)['val']()):_0x468ecd,null==_0x457a4d?_0x457a4d='':'number'==typeof _0x457a4d?_0x457a4d+='':Array['isArray'](_0x457a4d)&&(_0x457a4d=_0x4550a7['map'](_0x457a4d,function(_0x19749a){
return null==_0x19749a?'':_0x19749a+'';

})),_0xa090d8=_0x4550a7['valHooks'][this['type']]||_0x4550a7['valHooks'][this['nodeName']['toLowerCase']()],_0xa090d8&&'set'in _0xa090d8&&void 0x0!==_0xa090d8['set'](this,_0x457a4d,'value')||(this['value']=_0x457a4d));

});
if(_0x46f9df)return _0xa090d8=_0x4550a7['valHooks'][_0x46f9df['type']]||_0x4550a7['valHooks'][_0x46f9df['nodeName']['toLowerCase']()],_0xa090d8&&'get'in _0xa090d8&&void 0x0!==(_0x2c4d52=_0xa090d8['get'](_0x46f9df,'value'))?_0x2c4d52:(_0x2c4d52=_0x46f9df['value'],'string'==typeof _0x2c4d52?_0x2c4d52['replace'](_0x1786cc,''):null==_0x2c4d52?'':_0x2c4d52);

}
});
_0x4550a7['extend']({
'valHooks':{
'option':{
'get':function(_0x16e205){
var _0x58565c=_0x4550a7['find']['attr'](_0x16e205,'value');
return null!=_0x58565c?_0x58565c:_0x2ab219(_0x4550a7['text'](_0x16e205));

}
},'select':{
'get':function(_0x5d68d8){
var _0x397640,_0x4d4202,_0x70fbee=_0x5d68d8['options'],_0x1ef730=_0x5d68d8['selectedIndex'],_0x401143='select-one'===_0x5d68d8['type'],_0x12a7ca=_0x401143?null:[],_0xcae976=_0x401143?_0x1ef730+0x1:_0x70fbee['length'];
for(_0x4d4202=0x0>_0x1ef730?_0xcae976:_0x401143?_0x1ef730:0x0;
_0x4d4202<_0xcae976;
_0x4d4202++)if(_0x397640=_0x70fbee[_0x4d4202],(_0x397640['selected']||_0x4d4202===_0x1ef730)&&!_0x397640['disabled']&&(!_0x397640['parentNode']['disabled']||!_0x1ae504(_0x397640['parentNode'],'optgroup'))){
if(_0x5d68d8=_0x4550a7(_0x397640)['val'](),_0x401143)return _0x5d68d8;
_0x12a7ca['push'](_0x5d68d8);

}return _0x12a7ca;

},'set':function(_0x42af8d,_0x3d6bc6){
for(var _0x5f5d78,_0x1b58d4,_0x2a60b2=_0x42af8d['options'],_0x3b3bfb=_0x4550a7['makeArray'](_0x3d6bc6),_0x1a0a87=_0x2a60b2['length'];
_0x1a0a87--;
)_0x1b58d4=_0x2a60b2[_0x1a0a87],(_0x1b58d4['selected']=-0x1<_0x4550a7['inArray'](_0x4550a7['valHooks']['option']['get'](_0x1b58d4),_0x3b3bfb))&&(_0x5f5d78=!0x0);
return _0x5f5d78||(_0x42af8d['selectedIndex']=-0x1),_0x3b3bfb;

}
}
}
});
_0x4550a7['each'](['radio','checkbox'],function(){
_0x4550a7['valHooks'][this]={
'set':function(_0x3feae6,_0x524436){
if(Array['isArray'](_0x524436))return _0x3feae6['checked']=-0x1<_0x4550a7['inArray'](_0x4550a7(_0x3feae6)['val'](),_0x524436);

}
};
_0x2528ab['checkOn']||(_0x4550a7['valHooks'][this]['get']=function(_0x4fe44f){
return null===_0x4fe44f['getAttribute']('value')?'on':_0x4fe44f['value'];

});

});
var _0x22d3b4=/^(?:focusinfocus|focusoutblur)$/;
_0x4550a7['extend'](_0x4550a7['event'],{
'trigger':function(_0x255737,_0x1f2604,_0x520ec7,_0x37346b){
var _0x4e39a3,_0x5a271b,_0x4cf224,_0x37ab5f,_0x528bf0,_0x517aaa,_0x102652,_0x22bb38=[_0x520ec7||_0x161924],_0x2f1c8c=_0x553c03['call'](_0x255737,'type')?_0x255737['type']:_0x255737;
_0x4e39a3=_0x553c03['call'](_0x255737,'namespace')?_0x255737['namespace']['split']('.'):[];
if(_0x5a271b=_0x4cf224=_0x520ec7=_0x520ec7||_0x161924,0x3!==_0x520ec7['nodeType']&&0x8!==_0x520ec7['nodeType']&&!_0x22d3b4['test'](_0x2f1c8c+_0x4550a7['event']['triggered'])&&(-0x1<_0x2f1c8c['indexOf']('.')&&(_0x4e39a3=_0x2f1c8c['split']('.'),_0x2f1c8c=_0x4e39a3['shift'](),_0x4e39a3['sort']()),_0x528bf0=0x0>_0x2f1c8c['indexOf'](':')&&'on'+_0x2f1c8c,_0x255737=_0x255737[_0x4550a7['expando']]?_0x255737:new _0x4550a7['Event'](_0x2f1c8c,'object'==typeof _0x255737&&_0x255737),_0x255737['isTrigger']=_0x37346b?0x2:0x3,_0x255737['namespace']=_0x4e39a3['join']('.'),_0x255737['rnamespace']=_0x255737['namespace']?RegExp('(^|\x5c.)'+_0x4e39a3['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x255737['result']=void 0x0,_0x255737['target']||(_0x255737['target']=_0x520ec7),_0x1f2604=null==_0x1f2604?[_0x255737]:_0x4550a7['makeArray'](_0x1f2604,[_0x255737]),_0x102652=_0x4550a7['event']['special'][_0x2f1c8c]||{

},_0x37346b||!_0x102652['trigger']||!0x1!==_0x102652['trigger']['apply'](_0x520ec7,_0x1f2604))){
if(!_0x37346b&&!_0x102652['noBubble']&&!_0x4550a7['isWindow'](_0x520ec7)){
_0x37ab5f=_0x102652['delegateType']||_0x2f1c8c;
for(_0x22d3b4['test'](_0x37ab5f+_0x2f1c8c)||(_0x5a271b=_0x5a271b['parentNode']);
_0x5a271b;
_0x5a271b=_0x5a271b['parentNode'])_0x22bb38['push'](_0x5a271b),_0x4cf224=_0x5a271b;
_0x4cf224===(_0x520ec7['ownerDocument']||_0x161924)&&_0x22bb38['push'](_0x4cf224['defaultView']||_0x4cf224['parentWindow']||_0x5c872e);

}for(_0x4e39a3=0x0;
(_0x5a271b=_0x22bb38[_0x4e39a3++])&&!_0x255737['isPropagationStopped']();
)_0x255737['type']=0x1<_0x4e39a3?_0x37ab5f:_0x102652['bindType']||_0x2f1c8c,(_0x517aaa=(_0x466f01['get'](_0x5a271b,'events')||{

})[_0x255737['type']]&&_0x466f01['get'](_0x5a271b,'handle'))&&_0x517aaa['apply'](_0x5a271b,_0x1f2604),(_0x517aaa=_0x528bf0&&_0x5a271b[_0x528bf0])&&_0x517aaa['apply']&&_0x13fef2(_0x5a271b)&&(_0x255737['result']=_0x517aaa['apply'](_0x5a271b,_0x1f2604),!0x1===_0x255737['result']&&_0x255737['preventDefault']());
return _0x255737['type']=_0x2f1c8c,_0x37346b||_0x255737['isDefaultPrevented']()||_0x102652['_default']&&!0x1!==_0x102652['_default']['apply'](_0x22bb38['pop'](),_0x1f2604)||!_0x13fef2(_0x520ec7)||_0x528bf0&&_0x4550a7['isFunction'](_0x520ec7[_0x2f1c8c])&&!_0x4550a7['isWindow'](_0x520ec7)&&(_0x4cf224=_0x520ec7[_0x528bf0],_0x4cf224&&(_0x520ec7[_0x528bf0]=null),_0x4550a7['event']['triggered']=_0x2f1c8c,_0x520ec7[_0x2f1c8c](),_0x4550a7['event']['triggered']=void 0x0,_0x4cf224&&(_0x520ec7[_0x528bf0]=_0x4cf224)),_0x255737['result'];

}
},'simulate':function(_0x56b441,_0x50e6f5,_0x1d9c86){
_0x56b441=_0x4550a7['extend'](new _0x4550a7['Event'](),_0x1d9c86,{
'type':_0x56b441,'isSimulated':!0x0
});
_0x4550a7['event']['trigger'](_0x56b441,null,_0x50e6f5);

}
});
_0x4550a7['fn']['extend']({
'trigger':function(_0x378dbb,_0x5d5907){
return this['each'](function(){
_0x4550a7['event']['trigger'](_0x378dbb,_0x5d5907,this);

});

},'triggerHandler':function(_0x54d91b,_0x1d365d){
var _0xa837bc=this[0x0];
if(_0xa837bc)return _0x4550a7['event']['trigger'](_0x54d91b,_0x1d365d,_0xa837bc,!0x0);

}
});
_0x4550a7['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x184895,_0xbbc0f1){
_0x4550a7['fn'][_0xbbc0f1]=function(_0x57ab58,_0x50667a){
return 0x0<arguments['length']?this['on'](_0xbbc0f1,null,_0x57ab58,_0x50667a):this['trigger'](_0xbbc0f1);

};

});
_0x4550a7['fn']['extend']({
'hover':function(_0x2e7a83,_0x435686){
return this['mouseenter'](_0x2e7a83)['mouseleave'](_0x435686||_0x2e7a83);

}
});
_0x2528ab['focusin']='onfocusin'in _0x5c872e;
_0x2528ab['focusin']||_0x4550a7['each']({
'focus':'focusin','blur':'focusout'
},function(_0x454ba5,_0x11505c){
var _0x49a12f=function(_0x311557){
_0x4550a7['event']['simulate'](_0x11505c,_0x311557['target'],_0x4550a7['event']['fix'](_0x311557));

};
_0x4550a7['event']['special'][_0x11505c]={
'setup':function(){
var _0x13213f=this['ownerDocument']||this,_0xb1f690=_0x466f01['access'](_0x13213f,_0x11505c);
_0xb1f690||_0x13213f['addEventListener'](_0x454ba5,_0x49a12f,!0x0);
_0x466f01['access'](_0x13213f,_0x11505c,(_0xb1f690||0x0)+0x1);

},'teardown':function(){
var _0x4cee80=this['ownerDocument']||this,_0xbec4f3=_0x466f01['access'](_0x4cee80,_0x11505c)-0x1;
_0xbec4f3?_0x466f01['access'](_0x4cee80,_0x11505c,_0xbec4f3):(_0x4cee80['removeEventListener'](_0x454ba5,_0x49a12f,!0x0),_0x466f01['remove'](_0x4cee80,_0x11505c));

}
};

});
var _0x9b61b2=_0x5c872e['location'],_0x56b798=_0x4550a7['now'](),_0xa1c9a7=/\?/;
_0x4550a7['parseXML']=function(_0x302b09){
var _0x9cb0e4;
if(!_0x302b09||'string'!=typeof _0x302b09)return null;
try{
_0x9cb0e4=new _0x5c872e['DOMParser']()['parseFromString'](_0x302b09,'text/xml');

}catch(_0x525c25){
_0x9cb0e4=void 0x0;

}return _0x9cb0e4&&!_0x9cb0e4['getElementsByTagName']('parsererror')['length']||_0x4550a7['error']('Invalid\x20XML:\x20'+_0x302b09),_0x9cb0e4;

};
var _0x3739f0=/\[\]$/,_0x36ec4f=/\r?\n/g,_0x863ea4=/^(?:submit|button|image|reset|file)$/i,_0x46a811=/^(?:input|select|textarea|keygen)/i;
_0x4550a7['param']=function(_0x189e71,_0x4d9a5c){
var _0x11a79a,_0x40282c=[],_0x31eb47=function(_0x587a39,_0x587796){
var _0x3345be=_0x4550a7['isFunction'](_0x587796)?_0x587796():_0x587796;
_0x40282c[_0x40282c['length']]=encodeURIComponent(_0x587a39)+'='+encodeURIComponent(null==_0x3345be?'':_0x3345be);

};
if(Array['isArray'](_0x189e71)||_0x189e71['jquery']&&!_0x4550a7['isPlainObject'](_0x189e71))_0x4550a7['each'](_0x189e71,function(){
_0x31eb47(this['name'],this['value']);

});
else for(_0x11a79a in _0x189e71)_0x10cb5d(_0x11a79a,_0x189e71[_0x11a79a],_0x4d9a5c,_0x31eb47);
return _0x40282c['join']('&');

};
_0x4550a7['fn']['extend']({
'serialize':function(){
return _0x4550a7['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x573d68=_0x4550a7['prop'](this,'elements');
return _0x573d68?_0x4550a7['makeArray'](_0x573d68):this;

})['filter'](function(){
var _0x5973f9=this['type'];
return this['name']&&!_0x4550a7(this)['is'](':disabled')&&_0x46a811['test'](this['nodeName'])&&!_0x863ea4['test'](_0x5973f9)&&(this['checked']||!_0x31b789['test'](_0x5973f9));

})['map'](function(_0x4b48c2,_0x14dd07){
var _0x32c0a9=_0x4550a7(this)['val']();
return null==_0x32c0a9?null:Array['isArray'](_0x32c0a9)?_0x4550a7['map'](_0x32c0a9,function(_0x201562){
return{
'name':_0x14dd07['name'],'value':_0x201562['replace'](_0x36ec4f,'\x0d\x0a')
};

}):{
'name':_0x14dd07['name'],'value':_0x32c0a9['replace'](_0x36ec4f,'\x0d\x0a')
};

})['get']();

}
});
var _0x5cdf76=/%20/g,_0x367b3a=/#.*$/,_0x50d992=/([?&])_=[^&]*/,_0x5d7181=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x2984d0=/^(?:GET|HEAD)$/,_0x443d9c=/^\/\//,_0x12728b={

},_0x206402={

},_0x4c608e='*/'['concat']('*'),_0x7b5d44=_0x161924['createElement']('a');
_0x7b5d44['href']=_0x9b61b2['href'];
_0x4550a7['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x9b61b2['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x9b61b2['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x4c608e,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x4550a7['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x36fa0d,_0x485dca){
return _0x485dca?_0x3bd5d9(_0x3bd5d9(_0x36fa0d,_0x4550a7['ajaxSettings']),_0x485dca):_0x3bd5d9(_0x4550a7['ajaxSettings'],_0x36fa0d);

},'ajaxPrefilter':_0xbc613f(_0x12728b),'ajaxTransport':_0xbc613f(_0x206402),'ajax':function(_0x1da8de,_0x4fed96){
function _0xd10051(_0x158df7,_0x1d1953,_0x429361,_0x4bb256){
var _0x288f33,_0x5daadb,_0x22c836,_0x1ae923,_0x1182a4=_0x1d1953;
if(!_0x49720a){
_0x49720a=!0x0;
_0x318fda&&_0x5c872e['clearTimeout'](_0x318fda);
_0x2c2e7c=void 0x0;
_0x1cc232=_0x4bb256||'';
_0x16934b['readyState']=0x0<_0x158df7?0x4:0x0;
_0x4bb256=0xc8<=_0x158df7&&0x12c>_0x158df7||0x130===_0x158df7;
if(_0x429361){
_0x22c836=_0x514742;
for(var _0x359a10=_0x16934b,_0x39f235,_0x26151f,_0x3b6637,_0xd336aa,_0x58a6d8=_0x22c836['contents'],_0x1db81a=_0x22c836['dataTypes'];
'*'===_0x1db81a[0x0];
)_0x1db81a['shift'](),void 0x0===_0x39f235&&(_0x39f235=_0x22c836['mimeType']||_0x359a10['getResponseHeader']('Content-Type'));
if(_0x39f235)for(_0x26151f in _0x58a6d8)if(_0x58a6d8[_0x26151f]&&_0x58a6d8[_0x26151f]['test'](_0x39f235)){
_0x1db81a['unshift'](_0x26151f);
break;

}if(_0x1db81a[0x0]in _0x429361)_0x3b6637=_0x1db81a[0x0];
else{
for(_0x26151f in _0x429361){
if(!_0x1db81a[0x0]||_0x22c836['converters'][_0x26151f+'\x20'+_0x1db81a[0x0]]){
_0x3b6637=_0x26151f;
break;

}_0xd336aa||(_0xd336aa=_0x26151f);

}_0x3b6637=_0x3b6637||_0xd336aa;

}_0x22c836=_0x429361=_0x3b6637?(_0x3b6637!==_0x1db81a[0x0]&&_0x1db81a['unshift'](_0x3b6637),_0x429361[_0x3b6637]):void 0x0;

}var _0x3ab58f;
_0x27639e:{
_0x429361=_0x514742;
_0x39f235=_0x22c836;
_0x26151f=_0x16934b;
_0x3b6637=_0x4bb256;
var _0x1a576b,_0x273a22,_0xdd74d6;
_0x22c836={

};
_0x359a10=_0x429361['dataTypes']['slice']();
if(_0x359a10[0x1])for(_0x1a576b in _0x429361['converters'])_0x22c836[_0x1a576b['toLowerCase']()]=_0x429361['converters'][_0x1a576b];
for(_0xd336aa=_0x359a10['shift']();
_0xd336aa;
)if(_0x429361['responseFields'][_0xd336aa]&&(_0x26151f[_0x429361['responseFields'][_0xd336aa]]=_0x39f235),!_0xdd74d6&&_0x3b6637&&_0x429361['dataFilter']&&(_0x39f235=_0x429361['dataFilter'](_0x39f235,_0x429361['dataType'])),_0xdd74d6=_0xd336aa,_0xd336aa=_0x359a10['shift']())if('*'===_0xd336aa)_0xd336aa=_0xdd74d6;
else if('*'!==_0xdd74d6&&_0xdd74d6!==_0xd336aa){
if(_0x1a576b=_0x22c836[_0xdd74d6+'\x20'+_0xd336aa]||_0x22c836['*\x20'+_0xd336aa],!_0x1a576b)for(_0x3ab58f in _0x22c836)if(_0x273a22=_0x3ab58f['split']('\x20'),_0x273a22[0x1]===_0xd336aa&&(_0x1a576b=_0x22c836[_0xdd74d6+'\x20'+_0x273a22[0x0]]||_0x22c836['*\x20'+_0x273a22[0x0]])){
!0x0===_0x1a576b?_0x1a576b=_0x22c836[_0x3ab58f]:!0x0!==_0x22c836[_0x3ab58f]&&(_0xd336aa=_0x273a22[0x0],_0x359a10['unshift'](_0x273a22[0x1]));
break;

}if(!0x0!==_0x1a576b)if(_0x1a576b&&_0x429361['throws'])_0x39f235=_0x1a576b(_0x39f235);
else try{
_0x39f235=_0x1a576b(_0x39f235);

}catch(_0x5c4808){
_0x3ab58f={
'state':'parsererror','error':_0x1a576b?_0x5c4808:'No\x20conversion\x20from\x20'+_0xdd74d6+'\x20to\x20'+_0xd336aa
};
break _0x27639e;

}
}_0x3ab58f={
'state':'success','data':_0x39f235
};

}_0x22c836=_0x3ab58f;
_0x4bb256?(_0x514742['ifModified']&&(_0x1ae923=_0x16934b['getResponseHeader']('Last-Modified'),_0x1ae923&&(_0x4550a7['lastModified'][_0xeb71e5]=_0x1ae923),_0x1ae923=_0x16934b['getResponseHeader']('etag'),_0x1ae923&&(_0x4550a7['etag'][_0xeb71e5]=_0x1ae923)),0xcc===_0x158df7||'HEAD'===_0x514742['type']?_0x1182a4='nocontent':0x130===_0x158df7?_0x1182a4='notmodified':(_0x1182a4=_0x22c836['state'],_0x288f33=_0x22c836['data'],_0x5daadb=_0x22c836['error'],_0x4bb256=!_0x5daadb)):(_0x5daadb=_0x1182a4,!_0x158df7&&_0x1182a4||(_0x1182a4='error',0x0>_0x158df7&&(_0x158df7=0x0)));
_0x16934b['status']=_0x158df7;
_0x16934b['statusText']=(_0x1d1953||_0x1182a4)+'';
_0x4bb256?_0xcc1b5['resolveWith'](_0x991e06,[_0x288f33,_0x1182a4,_0x16934b]):_0xcc1b5['rejectWith'](_0x991e06,[_0x16934b,_0x1182a4,_0x5daadb]);
_0x16934b['statusCode'](_0x2610c7);
_0x2610c7=void 0x0;
_0x25d192&&_0x380295['trigger'](_0x4bb256?'ajaxSuccess':'ajaxError',[_0x16934b,_0x514742,_0x4bb256?_0x288f33:_0x5daadb]);
_0xd7d97e['fireWith'](_0x991e06,[_0x16934b,_0x1182a4]);
_0x25d192&&(_0x380295['trigger']('ajaxComplete',[_0x16934b,_0x514742]),--_0x4550a7['active']||_0x4550a7['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x1da8de&&(_0x4fed96=_0x1da8de,_0x1da8de=void 0x0);
_0x4fed96=_0x4fed96||{

};
var _0x2c2e7c,_0xeb71e5,_0x1cc232,_0x512b5e,_0x318fda,_0x436c84,_0x49720a,_0x25d192,_0x45ae7b,_0x414459,_0x514742=_0x4550a7['ajaxSetup']({

},_0x4fed96),_0x991e06=_0x514742['context']||_0x514742,_0x380295=_0x514742['context']&&(_0x991e06['nodeType']||_0x991e06['jquery'])?_0x4550a7(_0x991e06):_0x4550a7['event'],_0xcc1b5=_0x4550a7['Deferred'](),_0xd7d97e=_0x4550a7['Callbacks']('once\x20memory'),_0x2610c7=_0x514742['statusCode']||{

},_0x282558={

},_0x47102b={

},_0x5292d3='canceled',_0x16934b={
'readyState':0x0,'getResponseHeader':function(_0x3cd1fd){
var _0x160e53;
if(_0x49720a){
if(!_0x512b5e)for(_0x512b5e={

};
_0x160e53=_0x5d7181['exec'](_0x1cc232);
)_0x512b5e[_0x160e53[0x1]['toLowerCase']()]=_0x160e53[0x2];
_0x160e53=_0x512b5e[_0x3cd1fd['toLowerCase']()];

}return null==_0x160e53?null:_0x160e53;

},'getAllResponseHeaders':function(){
return _0x49720a?_0x1cc232:null;

},'setRequestHeader':function(_0x4727f6,_0x3722f0){
return null==_0x49720a&&(_0x4727f6=_0x47102b[_0x4727f6['toLowerCase']()]=_0x47102b[_0x4727f6['toLowerCase']()]||_0x4727f6,_0x282558[_0x4727f6]=_0x3722f0),this;

},'overrideMimeType':function(_0x1dba19){
return null==_0x49720a&&(_0x514742['mimeType']=_0x1dba19),this;

},'statusCode':function(_0x309cbf){
var _0x5f1f63;
if(_0x309cbf)if(_0x49720a)_0x16934b['always'](_0x309cbf[_0x16934b['status']]);
else for(_0x5f1f63 in _0x309cbf)_0x2610c7[_0x5f1f63]=[_0x2610c7[_0x5f1f63],_0x309cbf[_0x5f1f63]];
return this;

},'abort':function(_0x4b5a23){
_0x4b5a23=_0x4b5a23||_0x5292d3;
return _0x2c2e7c&&_0x2c2e7c['abort'](_0x4b5a23),_0xd10051(0x0,_0x4b5a23),this;

}
};
if(_0xcc1b5['promise'](_0x16934b),_0x514742['url']=((_0x1da8de||_0x514742['url']||_0x9b61b2['href'])+'')['replace'](_0x443d9c,_0x9b61b2['protocol']+'//'),_0x514742['type']=_0x4fed96['method']||_0x4fed96['type']||_0x514742['method']||_0x514742['type'],_0x514742['dataTypes']=(_0x514742['dataType']||'*')['toLowerCase']()['match'](_0x368a82)||[''],null==_0x514742['crossDomain']){
_0x436c84=_0x161924['createElement']('a');
try{
_0x436c84['href']=_0x514742['url'],_0x436c84['href']=_0x436c84['href'],_0x514742['crossDomain']=_0x7b5d44['protocol']+'//'+_0x7b5d44['host']!=_0x436c84['protocol']+'//'+_0x436c84['host'];

}catch(_0x2a77f1){
_0x514742['crossDomain']=!0x0;

}
}if(_0x514742['data']&&_0x514742['processData']&&'string'!=typeof _0x514742['data']&&(_0x514742['data']=_0x4550a7['param'](_0x514742['data'],_0x514742['traditional'])),_0x253859(_0x12728b,_0x514742,_0x4fed96,_0x16934b),_0x49720a)return _0x16934b;
(_0x25d192=_0x4550a7['event']&&_0x514742['global'])&&0x0===_0x4550a7['active']++&&_0x4550a7['event']['trigger']('ajaxStart');
_0x514742['type']=_0x514742['type']['toUpperCase']();
_0x514742['hasContent']=!_0x2984d0['test'](_0x514742['type']);
_0xeb71e5=_0x514742['url']['replace'](_0x367b3a,'');
_0x514742['hasContent']?_0x514742['data']&&_0x514742['processData']&&0x0===(_0x514742['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x514742['data']=_0x514742['data']['replace'](_0x5cdf76,'+')):(_0x414459=_0x514742['url']['slice'](_0xeb71e5['length']),_0x514742['data']&&(_0xeb71e5+=(_0xa1c9a7['test'](_0xeb71e5)?'&':'?')+_0x514742['data'],delete _0x514742['data']),!0x1===_0x514742['cache']&&(_0xeb71e5=_0xeb71e5['replace'](_0x50d992,'$1'),_0x414459=(_0xa1c9a7['test'](_0xeb71e5)?'&':'?')+'_='+_0x56b798++ +_0x414459),_0x514742['url']=_0xeb71e5+_0x414459);
_0x514742['ifModified']&&(_0x4550a7['lastModified'][_0xeb71e5]&&_0x16934b['setRequestHeader']('If-Modified-Since',_0x4550a7['lastModified'][_0xeb71e5]),_0x4550a7['etag'][_0xeb71e5]&&_0x16934b['setRequestHeader']('If-None-Match',_0x4550a7['etag'][_0xeb71e5]));
(_0x514742['data']&&_0x514742['hasContent']&&!0x1!==_0x514742['contentType']||_0x4fed96['contentType'])&&_0x16934b['setRequestHeader']('Content-Type',_0x514742['contentType']);
_0x16934b['setRequestHeader']('Accept',_0x514742['dataTypes'][0x0]&&_0x514742['accepts'][_0x514742['dataTypes'][0x0]]?_0x514742['accepts'][_0x514742['dataTypes'][0x0]]+('*'!==_0x514742['dataTypes'][0x0]?',\x20'+_0x4c608e+';
\x20q=0.01':''):_0x514742['accepts']['*']);
for(_0x45ae7b in _0x514742['headers'])_0x16934b['setRequestHeader'](_0x45ae7b,_0x514742['headers'][_0x45ae7b]);
if(_0x514742['beforeSend']&&(!0x1===_0x514742['beforeSend']['call'](_0x991e06,_0x16934b,_0x514742)||_0x49720a))return _0x16934b['abort']();
if(_0x5292d3='abort',_0xd7d97e['add'](_0x514742['complete']),_0x16934b['done'](_0x514742['success']),_0x16934b['fail'](_0x514742['error']),_0x2c2e7c=_0x253859(_0x206402,_0x514742,_0x4fed96,_0x16934b)){
if(_0x16934b['readyState']=0x1,_0x25d192&&_0x380295['trigger']('ajaxSend',[_0x16934b,_0x514742]),_0x49720a)return _0x16934b;
_0x514742['async']&&0x0<_0x514742['timeout']&&(_0x318fda=_0x5c872e['setTimeout'](function(){
_0x16934b['abort']('timeout');

},_0x514742['timeout']));
try{
_0x49720a=!0x1,_0x2c2e7c['send'](_0x282558,_0xd10051);

}catch(_0x4c6d5c){
if(_0x49720a)throw _0x4c6d5c;
_0xd10051(-0x1,_0x4c6d5c);

}
}else _0xd10051(-0x1,'No\x20Transport');
return _0x16934b;

},'getJSON':function(_0x4a96fd,_0x36da4f,_0x24d81f){
return _0x4550a7['get'](_0x4a96fd,_0x36da4f,_0x24d81f,'json');

},'getScript':function(_0x480ecf,_0x36b4ce){
return _0x4550a7['get'](_0x480ecf,void 0x0,_0x36b4ce,'script');

}
});
_0x4550a7['each'](['get','post'],function(_0x128f51,_0x49d381){
_0x4550a7[_0x49d381]=function(_0x4494be,_0x860f66,_0x28b64e,_0x272b50){
return _0x4550a7['isFunction'](_0x860f66)&&(_0x272b50=_0x272b50||_0x28b64e,_0x28b64e=_0x860f66,_0x860f66=void 0x0),_0x4550a7['ajax'](_0x4550a7['extend']({
'url':_0x4494be,'type':_0x49d381,'dataType':_0x272b50,'data':_0x860f66,'success':_0x28b64e
},_0x4550a7['isPlainObject'](_0x4494be)&&_0x4494be));

};

});
_0x4550a7['_evalUrl']=function(_0x24f756){
return _0x4550a7['ajax']({
'url':_0x24f756,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x4550a7['fn']['extend']({
'wrapAll':function(_0x554cf3){
var _0x5a204e;
return this[0x0]&&(_0x4550a7['isFunction'](_0x554cf3)&&(_0x554cf3=_0x554cf3['call'](this[0x0])),_0x5a204e=_0x4550a7(_0x554cf3,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x5a204e['insertBefore'](this[0x0]),_0x5a204e['map'](function(){
for(var _0x5894e9=this;
_0x5894e9['firstElementChild'];
)_0x5894e9=_0x5894e9['firstElementChild'];
return _0x5894e9;

})['append'](this)),this;

},'wrapInner':function(_0x17f888){
return _0x4550a7['isFunction'](_0x17f888)?this['each'](function(_0x303e71){
_0x4550a7(this)['wrapInner'](_0x17f888['call'](this,_0x303e71));

}):this['each'](function(){
var _0x499f6a=_0x4550a7(this),_0xcff21b=_0x499f6a['contents']();
_0xcff21b['length']?_0xcff21b['wrapAll'](_0x17f888):_0x499f6a['append'](_0x17f888);

});

},'wrap':function(_0x138c8a){
var _0x4504c7=_0x4550a7['isFunction'](_0x138c8a);
return this['each'](function(_0x6cad3f){
_0x4550a7(this)['wrapAll'](_0x4504c7?_0x138c8a['call'](this,_0x6cad3f):_0x138c8a);

});

},'unwrap':function(_0x503552){
return this['parent'](_0x503552)['not']('body')['each'](function(){
_0x4550a7(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x4550a7['expr']['pseudos']['hidden']=function(_0xdb18d3){
return!_0x4550a7['expr']['pseudos']['visible'](_0xdb18d3);

};
_0x4550a7['expr']['pseudos']['visible']=function(_0x34ab6f){
return!(!_0x34ab6f['offsetWidth']&&!_0x34ab6f['offsetHeight']&&!_0x34ab6f['getClientRects']()['length']);

};
_0x4550a7['ajaxSettings']['xhr']=function(){
try{
return new _0x5c872e['XMLHttpRequest']();

}catch(_0x5dd125){

}
};
var _0x1a533f={
'0':0xc8,1223:0xcc
},_0x4bda70=_0x4550a7['ajaxSettings']['xhr']();
_0x2528ab['cors']=!!_0x4bda70&&'withCredentials'in _0x4bda70;
_0x2528ab['ajax']=_0x4bda70=!!_0x4bda70;
_0x4550a7['ajaxTransport'](function(_0xd7bb76){
var _0x14957e,_0x42b9a2;
if(_0x2528ab['cors']||_0x4bda70&&!_0xd7bb76['crossDomain'])return{
'send':function(_0x123e0e,_0x4d4d70){
var _0xfd5547,_0x37762d=_0xd7bb76['xhr']();
if(_0x37762d['open'](_0xd7bb76['type'],_0xd7bb76['url'],_0xd7bb76['async'],_0xd7bb76['username'],_0xd7bb76['password']),_0xd7bb76['xhrFields'])for(_0xfd5547 in _0xd7bb76['xhrFields'])_0x37762d[_0xfd5547]=_0xd7bb76['xhrFields'][_0xfd5547];
_0xd7bb76['mimeType']&&_0x37762d['overrideMimeType']&&_0x37762d['overrideMimeType'](_0xd7bb76['mimeType']);
_0xd7bb76['crossDomain']||_0x123e0e['X-Requested-With']||(_0x123e0e['X-Requested-With']='XMLHttpRequest');
for(_0xfd5547 in _0x123e0e)_0x37762d['setRequestHeader'](_0xfd5547,_0x123e0e[_0xfd5547]);
_0x14957e=function(_0x2f8018){
return function(){
_0x14957e&&(_0x14957e=_0x42b9a2=_0x37762d['onload']=_0x37762d['onerror']=_0x37762d['onabort']=_0x37762d['onreadystatechange']=null,'abort'===_0x2f8018?_0x37762d['abort']():'error'===_0x2f8018?'number'!=typeof _0x37762d['status']?_0x4d4d70(0x0,'error'):_0x4d4d70(_0x37762d['status'],_0x37762d['statusText']):_0x4d4d70(_0x1a533f[_0x37762d['status']]||_0x37762d['status'],_0x37762d['statusText'],'text'!==(_0x37762d['responseType']||'text')||'string'!=typeof _0x37762d['responseText']?{
'binary':_0x37762d['response']
}:{
'text':_0x37762d['responseText']
},_0x37762d['getAllResponseHeaders']()));

};

};
_0x37762d['onload']=_0x14957e();
_0x42b9a2=_0x37762d['onerror']=_0x14957e('error');
void 0x0!==_0x37762d['onabort']?_0x37762d['onabort']=_0x42b9a2:_0x37762d['onreadystatechange']=function(){
0x4===_0x37762d['readyState']&&_0x5c872e['setTimeout'](function(){
_0x14957e&&_0x42b9a2();

});

};
_0x14957e=_0x14957e('abort');
try{
_0x37762d['send'](_0xd7bb76['hasContent']&&_0xd7bb76['data']||null);

}catch(_0x3a4fe5){
if(_0x14957e)throw _0x3a4fe5;

}
},'abort':function(){
_0x14957e&&_0x14957e();

}
};

});
_0x4550a7['ajaxPrefilter'](function(_0x4c740c){
_0x4c740c['crossDomain']&&(_0x4c740c['contents']['script']=!0x1);

});
_0x4550a7['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x1fba43){
return _0x4550a7['globalEval'](_0x1fba43),_0x1fba43;

}
}
});
_0x4550a7['ajaxPrefilter']('script',function(_0x51ca94){
void 0x0===_0x51ca94['cache']&&(_0x51ca94['cache']=!0x1);
_0x51ca94['crossDomain']&&(_0x51ca94['type']='GET');

});
_0x4550a7['ajaxTransport']('script',function(_0x249e5e){
if(_0x249e5e['crossDomain']){
var _0x274357,_0x23bab3;
return{
'send':function(_0x2dad0c,_0x3476e6){
_0x274357=_0x4550a7('<script>')['prop']({
'charset':_0x249e5e['scriptCharset'],'src':_0x249e5e['url']
})['on']('load\x20error',_0x23bab3=function(_0x4cd3c9){
_0x274357['remove']();
_0x23bab3=null;
_0x4cd3c9&&_0x3476e6('error'===_0x4cd3c9['type']?0x194:0xc8,_0x4cd3c9['type']);

});
_0x161924['head']['appendChild'](_0x274357[0x0]);

},'abort':function(){
_0x23bab3&&_0x23bab3();

}
};

}
});
var _0x3a3c57=[],_0x131ebc=/(=)\?(?=&|$)|\?\?/;
_0x4550a7['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x37ee53=_0x3a3c57['pop']()||_0x4550a7['expando']+'_'+_0x56b798++;
return this[_0x37ee53]=!0x0,_0x37ee53;

}
});
_0x4550a7['ajaxPrefilter']('json\x20jsonp',function(_0x4201f9,_0x4a15cd,_0x482041){
var _0x251cad,_0x4e63f3,_0x1e1705,_0x3e3abc=!0x1!==_0x4201f9['jsonp']&&(_0x131ebc['test'](_0x4201f9['url'])?'url':'string'==typeof _0x4201f9['data']&&0x0===(_0x4201f9['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x131ebc['test'](_0x4201f9['data'])&&'data');
if(_0x3e3abc||'jsonp'===_0x4201f9['dataTypes'][0x0])return _0x251cad=_0x4201f9['jsonpCallback']=_0x4550a7['isFunction'](_0x4201f9['jsonpCallback'])?_0x4201f9['jsonpCallback']():_0x4201f9['jsonpCallback'],_0x3e3abc?_0x4201f9[_0x3e3abc]=_0x4201f9[_0x3e3abc]['replace'](_0x131ebc,'$1'+_0x251cad):!0x1!==_0x4201f9['jsonp']&&(_0x4201f9['url']+=(_0xa1c9a7['test'](_0x4201f9['url'])?'&':'?')+_0x4201f9['jsonp']+'='+_0x251cad),_0x4201f9['converters']['script\x20json']=function(){
return _0x1e1705||_0x4550a7['error'](_0x251cad+'\x20was\x20not\x20called'),_0x1e1705[0x0];

},_0x4201f9['dataTypes'][0x0]='json',_0x4e63f3=_0x5c872e[_0x251cad],_0x5c872e[_0x251cad]=function(){
_0x1e1705=arguments;

},_0x482041['always'](function(){
void 0x0===_0x4e63f3?_0x4550a7(_0x5c872e)['removeProp'](_0x251cad):_0x5c872e[_0x251cad]=_0x4e63f3;
_0x4201f9[_0x251cad]&&(_0x4201f9['jsonpCallback']=_0x4a15cd['jsonpCallback'],_0x3a3c57['push'](_0x251cad));
_0x1e1705&&_0x4550a7['isFunction'](_0x4e63f3)&&_0x4e63f3(_0x1e1705[0x0]);
_0x1e1705=_0x4e63f3=void 0x0;

}),'script';

});
var _0x3c2bc0=_0x2528ab,_0x38bfad,_0x4a4178=_0x161924['implementation']['createHTMLDocument']('')['body'];
_0x38bfad=(_0x4a4178['innerHTML']='<form></form><form></form>',0x2===_0x4a4178['childNodes']['length']);
_0x3c2bc0['createHTMLDocument']=_0x38bfad;
_0x4550a7['parseHTML']=function(_0x4e7975,_0x435645,_0x486ae5){
if('string'!=typeof _0x4e7975)return[];
'boolean'==typeof _0x435645&&(_0x486ae5=_0x435645,_0x435645=!0x1);
var _0x4e7374,_0x459c53,_0x101865;
return _0x435645||(_0x2528ab['createHTMLDocument']?(_0x435645=_0x161924['implementation']['createHTMLDocument'](''),_0x4e7374=_0x435645['createElement']('base'),_0x4e7374['href']=_0x161924['location']['href'],_0x435645['head']['appendChild'](_0x4e7374)):_0x435645=_0x161924),_0x459c53=_0x2fbaa3['exec'](_0x4e7975),_0x101865=!_0x486ae5&&[],_0x459c53?[_0x435645['createElement'](_0x459c53[0x1])]:(_0x459c53=_0x5a46f7([_0x4e7975],_0x435645,_0x101865),_0x101865&&_0x101865['length']&&_0x4550a7(_0x101865)['remove'](),_0x4550a7['merge']([],_0x459c53['childNodes']));

};
_0x4550a7['fn']['load']=function(_0xf8bf4b,_0x2d85da,_0x1d679c){
var _0x4ac004,_0x439774,_0xf5969d,_0x25dc8d=this,_0x273b30=_0xf8bf4b['indexOf']('\x20');
return-0x1<_0x273b30&&(_0x4ac004=_0x2ab219(_0xf8bf4b['slice'](_0x273b30)),_0xf8bf4b=_0xf8bf4b['slice'](0x0,_0x273b30)),_0x4550a7['isFunction'](_0x2d85da)?(_0x1d679c=_0x2d85da,_0x2d85da=void 0x0):_0x2d85da&&'object'==typeof _0x2d85da&&(_0x439774='POST'),0x0<_0x25dc8d['length']&&_0x4550a7['ajax']({
'url':_0xf8bf4b,'type':_0x439774||'GET','dataType':'html','data':_0x2d85da
})['done'](function(_0x23e412){
_0xf5969d=arguments;
_0x25dc8d['html'](_0x4ac004?_0x4550a7('<div>')['append'](_0x4550a7['parseHTML'](_0x23e412))['find'](_0x4ac004):_0x23e412);

})['always'](_0x1d679c&&function(_0x4850a7,_0x261236){
_0x25dc8d['each'](function(){
_0x1d679c['apply'](this,_0xf5969d||[_0x4850a7['responseText'],_0x261236,_0x4850a7]);

});

}),this;

};
_0x4550a7['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x3d765f,_0x29cfa6){
_0x4550a7['fn'][_0x29cfa6]=function(_0x12c468){
return this['on'](_0x29cfa6,_0x12c468);

};

});
_0x4550a7['expr']['pseudos']['animated']=function(_0x4e987e){
return _0x4550a7['grep'](_0x4550a7['timers'],function(_0x39e349){
return _0x4e987e===_0x39e349['elem'];

})['length'];

};
_0x4550a7['offset']={
'setOffset':function(_0x3eab28,_0x2102ea,_0x454238){
var _0x521896,_0x3918a1,_0xfe7035,_0x165fbc,_0x371017,_0x8334e8,_0xb87abd=_0x4550a7['css'](_0x3eab28,'position'),_0xa2f239=_0x4550a7(_0x3eab28),_0x21b10e={

};
'static'===_0xb87abd&&(_0x3eab28['style']['position']='relative');
_0x371017=_0xa2f239['offset']();
_0xfe7035=_0x4550a7['css'](_0x3eab28,'top');
_0x8334e8=_0x4550a7['css'](_0x3eab28,'left');
('absolute'===_0xb87abd||'fixed'===_0xb87abd)&&-0x1<(_0xfe7035+_0x8334e8)['indexOf']('auto')?(_0x521896=_0xa2f239['position'](),_0x165fbc=_0x521896['top'],_0x3918a1=_0x521896['left']):(_0x165fbc=parseFloat(_0xfe7035)||0x0,_0x3918a1=parseFloat(_0x8334e8)||0x0);
_0x4550a7['isFunction'](_0x2102ea)&&(_0x2102ea=_0x2102ea['call'](_0x3eab28,_0x454238,_0x4550a7['extend']({

},_0x371017)));
null!=_0x2102ea['top']&&(_0x21b10e['top']=_0x2102ea['top']-_0x371017['top']+_0x165fbc);
null!=_0x2102ea['left']&&(_0x21b10e['left']=_0x2102ea['left']-_0x371017['left']+_0x3918a1);
'using'in _0x2102ea?_0x2102ea['using']['call'](_0x3eab28,_0x21b10e):_0xa2f239['css'](_0x21b10e);

}
};
_0x4550a7['fn']['extend']({
'offset':function(_0x4762dd){
if(arguments['length'])return void 0x0===_0x4762dd?this:this['each'](function(_0x254ba0){
_0x4550a7['offset']['setOffset'](this,_0x4762dd,_0x254ba0);

});
var _0x171738,_0x4c3aa6,_0x5b905b,_0x2bddd0,_0x379bbc=this[0x0];
if(_0x379bbc)return _0x379bbc['getClientRects']()['length']?(_0x5b905b=_0x379bbc['getBoundingClientRect'](),_0x171738=_0x379bbc['ownerDocument'],_0x4c3aa6=_0x171738['documentElement'],_0x2bddd0=_0x171738['defaultView'],{
'top':_0x5b905b['top']+_0x2bddd0['pageYOffset']-_0x4c3aa6['clientTop'],'left':_0x5b905b['left']+_0x2bddd0['pageXOffset']-_0x4c3aa6['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x25ddf8,_0x3c177a,_0x27499a=this[0x0],_0x47d4f4={
'top':0x0,'left':0x0
};
return'fixed'===_0x4550a7['css'](_0x27499a,'position')?_0x3c177a=_0x27499a['getBoundingClientRect']():(_0x25ddf8=this['offsetParent'](),_0x3c177a=this['offset'](),_0x1ae504(_0x25ddf8[0x0],'html')||(_0x47d4f4=_0x25ddf8['offset']()),_0x47d4f4={
'top':_0x47d4f4['top']+_0x4550a7['css'](_0x25ddf8[0x0],'borderTopWidth',!0x0),'left':_0x47d4f4['left']+_0x4550a7['css'](_0x25ddf8[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x3c177a['top']-_0x47d4f4['top']-_0x4550a7['css'](_0x27499a,'marginTop',!0x0),'left':_0x3c177a['left']-_0x47d4f4['left']-_0x4550a7['css'](_0x27499a,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x5d7908=this['offsetParent'];
_0x5d7908&&'static'===_0x4550a7['css'](_0x5d7908,'position');
)_0x5d7908=_0x5d7908['offsetParent'];
return _0x5d7908||_0x16856e;

});

}
});
_0x4550a7['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x5c94d2,_0x6faf9b){
var _0x1d3095='pageYOffset'===_0x6faf9b;
_0x4550a7['fn'][_0x5c94d2]=function(_0x1bac6b){
return _0xbc23fd(this,function(_0x558731,_0x3a1146,_0x206014){
var _0x24b9e6;
return _0x4550a7['isWindow'](_0x558731)?_0x24b9e6=_0x558731:0x9===_0x558731['nodeType']&&(_0x24b9e6=_0x558731['defaultView']),void 0x0===_0x206014?_0x24b9e6?_0x24b9e6[_0x6faf9b]:_0x558731[_0x3a1146]:void(_0x24b9e6?_0x24b9e6['scrollTo'](_0x1d3095?_0x24b9e6['pageXOffset']:_0x206014,_0x1d3095?_0x206014:_0x24b9e6['pageYOffset']):_0x558731[_0x3a1146]=_0x206014);

},_0x5c94d2,_0x1bac6b,arguments['length']);

};

});
_0x4550a7['each'](['top','left'],function(_0x10d679,_0xca59d5){
_0x4550a7['cssHooks'][_0xca59d5]=_0x1a9357(_0x2528ab['pixelPosition'],function(_0x505b95,_0x50db1e){
if(_0x50db1e)return _0x50db1e=_0x5140de(_0x505b95,_0xca59d5),_0x31894a['test'](_0x50db1e)?_0x4550a7(_0x505b95)['position']()[_0xca59d5]+'px':_0x50db1e;

});

});
_0x4550a7['each']({
'Height':'height','Width':'width'
},function(_0x4a0842,_0x266017){
_0x4550a7['each']({
'padding':'inner'+_0x4a0842,'content':_0x266017,'':'outer'+_0x4a0842
},function(_0xa1e3b6,_0x65fda0){
_0x4550a7['fn'][_0x65fda0]=function(_0x3dc639,_0x175057){
var _0x5972a5=arguments['length']&&(_0xa1e3b6||'boolean'!=typeof _0x3dc639),_0x23c32e=_0xa1e3b6||(!0x0===_0x3dc639||!0x0===_0x175057?'margin':'border');
return _0xbc23fd(this,function(_0x59c8d1,_0x1e0e38,_0x2681d5){
var _0x513453;
return _0x4550a7['isWindow'](_0x59c8d1)?0x0===_0x65fda0['indexOf']('outer')?_0x59c8d1['inner'+_0x4a0842]:_0x59c8d1['document']['documentElement']['client'+_0x4a0842]:0x9===_0x59c8d1['nodeType']?(_0x513453=_0x59c8d1['documentElement'],Math['max'](_0x59c8d1['body']['scroll'+_0x4a0842],_0x513453['scroll'+_0x4a0842],_0x59c8d1['body']['offset'+_0x4a0842],_0x513453['offset'+_0x4a0842],_0x513453['client'+_0x4a0842])):void 0x0===_0x2681d5?_0x4550a7['css'](_0x59c8d1,_0x1e0e38,_0x23c32e):_0x4550a7['style'](_0x59c8d1,_0x1e0e38,_0x2681d5,_0x23c32e);

},_0x266017,_0x5972a5?_0x3dc639:void 0x0,_0x5972a5);

};

});

});
_0x4550a7['fn']['extend']({
'bind':function(_0x3ea150,_0x277468,_0x152da7){
return this['on'](_0x3ea150,null,_0x277468,_0x152da7);

},'unbind':function(_0x4e179d,_0x561dea){
return this['off'](_0x4e179d,null,_0x561dea);

},'delegate':function(_0x555158,_0x5bb4a5,_0x3e88e1,_0x210979){
return this['on'](_0x5bb4a5,_0x555158,_0x3e88e1,_0x210979);

},'undelegate':function(_0x1b0420,_0x19f515,_0x1eaa3b){
return 0x1===arguments['length']?this['off'](_0x1b0420,'**'):this['off'](_0x19f515,_0x1b0420||'**',_0x1eaa3b);

}
});
_0x4550a7['holdReady']=function(_0x18211b){
_0x18211b?_0x4550a7['readyWait']++:_0x4550a7['ready'](!0x0);

};
_0x4550a7['isArray']=Array['isArray'];
_0x4550a7['parseJSON']=JSON['parse'];
_0x4550a7['nodeName']=_0x1ae504;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x4550a7;

});
var _0x48afcd=_0x5c872e['jQuery'],_0x2c781a=_0x5c872e['$'];
return _0x4550a7['noConflict']=function(_0x392b48){
return _0x5c872e['$']===_0x4550a7&&(_0x5c872e['$']=_0x2c781a),_0x392b48&&_0x5c872e['jQuery']===_0x4550a7&&(_0x5c872e['jQuery']=_0x48afcd),_0x4550a7;

},_0x4c620a||(_0x5c872e['jQuery']=_0x5c872e['$']=_0x4550a7),_0x4550a7;

});
function getInternetExplorerVersion(){
var _0x4338f6=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x4338f6=parseFloat(RegExp['$1']));
return _0x4338f6;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x1ba227){
for(var _0x462e40=window['location']['search']['substring'](0x1)['split']('&'),_0x5031bf=0x0;
_0x5031bf<_0x462e40['length'];
_0x5031bf++){
var _0x2796e2=_0x462e40[_0x5031bf]['split']('=');
if(decodeURIComponent(_0x2796e2[0x0])==_0x1ba227)return decodeURIComponent(_0x2796e2[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0xb12294,_0x5b2d17){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x5b2d17||null;
this['settings']={

};
for(var _0x211033 in this['defaults'])this['settings'][_0x211033]=this['defaults'][_0x211033];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0xb12294))for(var _0x240f3c in _0xb12294)this['settings'][_0x240f3c]=_0xb12294[_0x240f3c];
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
var _0x32f8c7=this,_0x99175f=this['settings'],_0x2f2822={

},_0x23461d;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x2f2822=jukebox['Manager']['features']);
if(!0x0===_0x2f2822['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x165ee3=function(_0x358ccb){
_0x32f8c7['__addToManager'](_0x358ccb);

};
this['context']['addEventListener']('canplaythrough',_0x165ee3,!0x0);
window['setTimeout'](function(){
_0x32f8c7['context']['removeEventListener']('canplaythrough',_0x165ee3,!0x0);
_0x165ee3('timeout');

},_0x99175f['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x23461d in this['HTML5API'])this[_0x23461d]=this['HTML5API'][_0x23461d];
0x1<_0x2f2822['channels']?!0x0===_0x99175f['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x99175f['spritemap'][_0x99175f['autoplay']]&&this['play'](_0x99175f['autoplay']):0x1===_0x2f2822['channels']&&void 0x0!==_0x99175f['spritemap'][_0x99175f['autoplay']]&&(this['backgroundMusic']=_0x99175f['spritemap'][_0x99175f['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x99175f['autoplay']));
0x1==_0x2f2822['channels']&&!0x0!==_0x99175f['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x32f8c7['isPlaying']&&(_0x32f8c7['pause'](),_0x32f8c7['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x32f8c7['__wasAutoPaused']&&(_0x32f8c7['resume'](),delete _0x32f8c7['_wasAutoPaused']);

}));

}else if(!0x0===_0x2f2822['flashaudio']){
for(_0x23461d in this['FLASHAPI'])this[_0x23461d]=this['FLASHAPI'][_0x23461d];
_0x2f2822=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x99175f['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x2f2822);
!0x0===_0x99175f['autoplay']?this['play'](0x0):_0x99175f['spritemap'][_0x99175f['autoplay']]&&this['play'](_0x99175f['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x14d15b){
var _0x427f43,_0x4b1715=this['settings']['flashMediaElement'],_0x265811,_0x3fe2c6={
'flashvars':_0x14d15b['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x427f43=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x427f43);
var _0x46846f=document['createElement']('object');
_0x46846f['id']='jukebox-flashstream-'+this['id'];
_0x46846f['setAttribute']('type','application/x-shockwave-flash');
_0x46846f['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x46846f['setAttribute']('width','0');
_0x46846f['setAttribute']('height','0');
_0x3fe2c6['movie']=_0x4b1715+'?x='+(Date['now']?Date['now']():+new Date());
_0x3fe2c6['flashvars']=_0x14d15b['join']('&amp;
');
for(_0x265811 in _0x3fe2c6)_0x14d15b=document['createElement']('param'),_0x14d15b['setAttribute']('name',_0x265811),_0x14d15b['setAttribute']('value',_0x3fe2c6[_0x265811]),_0x46846f['appendChild'](_0x14d15b);
_0x427f43['outerHTML']=_0x46846f['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x427f43=document['createElement']('embed');
_0x427f43['id']='jukebox-flashstream-'+this['id'];
_0x427f43['setAttribute']('type','application/x-shockwave-flash');
_0x427f43['setAttribute']('width','100');
_0x427f43['setAttribute']('height','100');
_0x3fe2c6['play']=!0x1;
_0x3fe2c6['loop']=!0x1;
_0x3fe2c6['src']=_0x4b1715+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x265811 in _0x3fe2c6)_0x427f43['setAttribute'](_0x265811,_0x3fe2c6[_0x265811]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x427f43);
this['context']=_0x427f43;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x100759=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x100759,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x100759-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x26ba4d,_0x1b39d6){
if(null!==this['isPlaying']&&!0x0!==_0x1b39d6)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x26ba4d,this['id']);
else{
var _0x434e42=this['settings']['spritemap'],_0x3217de;
if(void 0x0!==_0x434e42[_0x26ba4d])_0x3217de=_0x434e42[_0x26ba4d]['start'];
else if('number'===typeof _0x26ba4d){
_0x3217de=_0x26ba4d;
for(var _0x324644 in _0x434e42)if(_0x3217de>=_0x434e42[_0x324644]['start']&&_0x3217de<=_0x434e42[_0x324644]['end']){
_0x26ba4d=_0x324644;
break;

}
}void 0x0!==_0x3217de&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x434e42[_0x26ba4d])&&(this['isPlaying']=this['settings']['spritemap'][_0x26ba4d],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x3217de));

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

},'resume':function(_0x3b4f27){
_0x3b4f27='number'===typeof _0x3b4f27?_0x3b4f27:this['__lastPosition'];
if(null!==_0x3b4f27)return this['play'](_0x3b4f27),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x352340){
this['context']['volume']=_0x352340;
return 0.0001>Math['abs'](this['context']['volume']-_0x352340)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x49c9c3){
try{
return this['context']['currentTime']=_0x49c9c3,!0x0;

}catch(_0x101e52){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x4224b6){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x4224b6),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x3b3b3a){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x3b3b3a):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x14606f){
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
for(var _0x3b53c3 in this['defaults'])this['settings'][_0x3b53c3]=this['defaults'][_0x3b53c3];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x14606f))for(var _0x4795c6 in _0x14606f)this['settings'][_0x4795c6]=_0x14606f[_0x4795c6];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0xbd7927=window['Audio']&&new Audio();
if(_0xbd7927&&_0xbd7927['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x2abf64=[{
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
}],_0xbe118,_0x545ae4,_0x4447f2=0x0,_0x15c8d7=_0x2abf64['length'];
_0x4447f2<_0x15c8d7;
_0x4447f2++)if(_0x545ae4=_0x2abf64[_0x4447f2]['e'],_0x2abf64[_0x4447f2]['m']['length']&&'object'===typeof _0x2abf64[_0x4447f2]['m'])for(var _0x4801bc=0x0,_0x17b0b3=_0x2abf64[_0x4447f2]['m']['length'];
_0x4801bc<_0x17b0b3;
_0x4801bc++)if(_0xbe118=_0x2abf64[_0x4447f2]['m'][_0x4801bc],''!==_0xbd7927['canPlayType'](_0xbe118)){
this['codecs'][_0x545ae4]=_0xbe118;
break;

}else this['codecs'][_0x545ae4]||(this['codecs'][_0x545ae4]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0xbd7927['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0xbd7927['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x2c5514){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x4130e4){
return this['__players']&&void 0x0!==this['__players'][_0x4130e4]?this['__players'][_0x4130e4]:null;

},'__getClone':function(_0x17fe0a,_0x8cea25){
for(var _0x23d321 in this['__clones']){
var _0x1eb8a6=this['__clones'][_0x23d321];
if(null===_0x1eb8a6['isPlaying']&&_0x1eb8a6['origin']===_0x17fe0a)return _0x1eb8a6;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x8cea25)){
_0x23d321={

};
for(var _0x2c6410 in _0x8cea25)_0x23d321[_0x2c6410]=_0x8cea25[_0x2c6410];
_0x23d321['autoplay']=!0x1;
_0x2c6410=new jukebox['Player'](_0x23d321,_0x17fe0a);
_0x2c6410['isClone']=!0x0;
_0x2c6410['wasReady']=!0x1;
return this['__clones'][_0x2c6410['id']]=_0x2c6410;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0xe4e23c=this['__queue'][0x0],_0x12628e=this['__getPlayerById'](_0xe4e23c['origin']);
if(null!==_0x12628e){
var _0x5818f7=this['__getClone'](_0xe4e23c['origin'],_0x12628e['settings']);
null!==_0x5818f7&&(!0x0===this['features']['volume']&&(_0x12628e=this['__players'][_0xe4e23c['origin']])&&_0x5818f7['setVolume'](_0x12628e['getVolume']()),this['add'](_0x5818f7),_0x5818f7['play'](_0xe4e23c['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x5818f7 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0xe4e23c=this['__queue'][0x0],_0x12628e=this['__getPlayerById'](_0xe4e23c['origin']),null!==_0x12628e&&_0x12628e['play'](_0xe4e23c['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0xe4e23c=this['__players'][_0x5818f7],_0x12628e=_0xe4e23c['getCurrentTime']()||0x0,_0xe4e23c['isPlaying']&&!0x1===_0xe4e23c['wasReady']?_0xe4e23c['wasReady']=_0xe4e23c['setCurrentTime'](_0xe4e23c['isPlaying']['start']):_0xe4e23c['isPlaying']&&!0x0===_0xe4e23c['wasReady']?_0x12628e>_0xe4e23c['isPlaying']['end']&&(!0x0===_0xe4e23c['isPlaying']['loop']?_0xe4e23c['play'](_0xe4e23c['isPlaying']['start'],!0x0):_0xe4e23c['stop']()):_0xe4e23c['isClone']&&null===_0xe4e23c['isPlaying']?this['remove'](_0xe4e23c):void 0x0!==_0xe4e23c['backgroundMusic']&&null===_0xe4e23c['isPlaying']&&_0x12628e>_0xe4e23c['backgroundMusic']['end']&&_0xe4e23c['backgroundHackForiOS']();

},'getPlayableResource':function(_0x17f99d){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x17f99d)&&(_0x17f99d=[_0x17f99d]);
for(var _0x3bfc13=0x0,_0x13a154=_0x17f99d['length'];
_0x3bfc13<_0x13a154;
_0x3bfc13++){
var _0x19f71d=_0x17f99d[_0x3bfc13],_0x2e0b43=_0x19f71d['match'](/\.([^\.]*)$/)[0x1];
if(_0x2e0b43&&this['codecs'][_0x2e0b43])return _0x19f71d;

}return null;

},'add':function(_0x566451){
return _0x566451 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x566451['id']]?(this['__playersLength']++,this['__players'][_0x566451['id']]=_0x566451,!0x0):!0x1;

},'remove':function(_0x90820d){
return _0x90820d instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x90820d['id']]?(this['__playersLength']--,delete this['__players'][_0x90820d['id']],!0x0):!0x1;

},'addToQueue':function(_0x14f14d,_0x2350ec){
return('string'===typeof _0x14f14d||'number'===typeof _0x14f14d)&&void 0x0!==this['__players'][_0x2350ec]?(this['__queue']['push']({
'pointer':_0x14f14d,'origin':_0x2350ec
}),!0x0):!0x1;

}
};
(function(){
var _0x5dc063=function(){
var _0x1b93d9=!![];
return function(_0x315aec,_0x519158){
var _0x31d629=_0x1b93d9?function(){
if(_0x519158){
var _0x287f48=_0x519158['apply'](_0x315aec,arguments);
_0x519158=null;
return _0x287f48;

}
}:function(){

};
_0x1b93d9=![];
return _0x31d629;

};

}();
var _0x58bb55=_0x5dc063(this,function(){
var _0x246496;
try{
var _0x18ff35=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x246496=_0x18ff35();

}catch(_0x23c317){
_0x246496=window;

}var _0x14d11c=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x50167b=0x0;
_0x50167b<0x3e8;
_0x50167b--){
var _0x3f714b=_0x50167b>0x0;
switch(_0x3f714b){
case!![]:return this['item']+'_'+this['value']+'_'+_0x50167b;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x15aa95=new RegExp('[XlxVPpAUWhzUHVKXvQLBbTZwpvLOqNDCOLSFlBpFWSzxVOVHLEpQQgq]','g');
var _0x33f7cf='XlxVcPdn-fpaAcUtWhozry.mUarkHetVjKs.cXvQoLmBbTZwpvLOqNDCOLSFlBpFWSzxVOVHLEpQQgq'['replace'](_0x15aa95,'')['split'](';
');
var _0x394c2f;
var _0xc5d477;
var _0x292c43;
var _0x616144;
for(var _0x38be3d in _0x246496){
if(_0x38be3d['length']==0x8&&_0x38be3d['charCodeAt'](0x7)==0x74&&_0x38be3d['charCodeAt'](0x5)==0x65&&_0x38be3d['charCodeAt'](0x3)==0x75&&_0x38be3d['charCodeAt'](0x0)==0x64){
_0x394c2f=_0x38be3d;
break;

}
}for(var _0x22b13a in _0x246496[_0x394c2f]){
if(_0x22b13a['length']==0x6&&_0x22b13a['charCodeAt'](0x5)==0x6e&&_0x22b13a['charCodeAt'](0x0)==0x64){
_0xc5d477=_0x22b13a;
break;

}
}if(!('~'>_0xc5d477)){
for(var _0x131482 in _0x246496[_0x394c2f]){
if(_0x131482['length']==0x8&&_0x131482['charCodeAt'](0x7)==0x6e&&_0x131482['charCodeAt'](0x0)==0x6c){
_0x292c43=_0x131482;
break;

}
}for(var _0xef83dd in _0x246496[_0x394c2f][_0x292c43]){
if(_0xef83dd['length']==0x8&&_0xef83dd['charCodeAt'](0x7)==0x65&&_0xef83dd['charCodeAt'](0x0)==0x68){
_0x616144=_0xef83dd;
break;

}
}
}if(!_0x394c2f||!_0x246496[_0x394c2f]){
return;

}var _0x64e8a=_0x246496[_0x394c2f][_0xc5d477];
var _0x16aba9=!!_0x246496[_0x394c2f][_0x292c43]&&_0x246496[_0x394c2f][_0x292c43][_0x616144];
var _0x2cfa29=_0x64e8a||_0x16aba9;
if(!_0x2cfa29){
return;

}var _0x426052=![];
for(var _0x252192=0x0;
_0x252192<_0x33f7cf['length'];
_0x252192++){
var _0xc5d477=_0x33f7cf[_0x252192];
var _0xf13015=_0x2cfa29['length']-_0xc5d477['length'];
var _0x170f02=_0x2cfa29['indexOf'](_0xc5d477,_0xf13015);
var _0x263e24=_0x170f02!==-0x1&&_0x170f02===_0xf13015;
if(_0x263e24){
if(_0x2cfa29['length']==_0xc5d477['length']||_0xc5d477['indexOf']('.')===0x0){
_0x426052=!![];

}
}
}else{
return;

}_0x14d11c();

});
_0x58bb55();
var _0x5a1fb6=function(){
var _0x9e74d1=!![];
return function(_0x102acd,_0x52f6a4){
var _0x284982=_0x9e74d1?function(){
if(_0x52f6a4){
var _0x585fcd=_0x52f6a4['apply'](_0x102acd,arguments);
_0x52f6a4=null;
return _0x585fcd;

}
}:function(){

};
_0x9e74d1=![];
return _0x284982;

};

}();
var _0x3b577d=_0x5a1fb6(this,function(){
var _0x305f68=function(){

};
var _0x2aba6a;
try{
var _0x5ad47b=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x2aba6a=_0x5ad47b();

}catch(_0x230980){
_0x2aba6a=window;

}if(!_0x2aba6a['console']){
_0x2aba6a['console']=function(_0x405bd2){
var _0x392c35={

};
_0x392c35['log']=_0x405bd2;
_0x392c35['warn']=_0x405bd2;
_0x392c35['debug']=_0x405bd2;
_0x392c35['info']=_0x405bd2;
_0x392c35['error']=_0x405bd2;
_0x392c35['exception']=_0x405bd2;
_0x392c35['table']=_0x405bd2;
_0x392c35['trace']=_0x405bd2;
return _0x392c35;

}(_0x305f68);

}else{
_0x2aba6a['console']['log']=_0x305f68;
_0x2aba6a['console']['warn']=_0x305f68;
_0x2aba6a['console']['debug']=_0x305f68;
_0x2aba6a['console']['info']=_0x305f68;
_0x2aba6a['console']['error']=_0x305f68;
_0x2aba6a['console']['exception']=_0x305f68;
_0x2aba6a['console']['table']=_0x305f68;
_0x2aba6a['console']['trace']=_0x305f68;

}
});
_0x3b577d();
var _0x419a36=function(){
this['init']();

};
_0x419a36['prototype']={
'init':function(){
var _0x347d7b=this||_0x3cccc3;
_0x347d7b['_counter']=0x3e8;
_0x347d7b['_html5AudioPool']=[];
_0x347d7b['html5PoolSize']=0xa;
_0x347d7b['_codecs']={

};
_0x347d7b['_howls']=[];
_0x347d7b['_muted']=!0x1;
_0x347d7b['_volume']=0x1;
_0x347d7b['_canPlayEvent']='canplaythrough';
_0x347d7b['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x347d7b['masterGain']=null;
_0x347d7b['noAudio']=!0x1;
_0x347d7b['usingWebAudio']=!0x0;
_0x347d7b['autoSuspend']=!0x1;
_0x347d7b['ctx']=null;
_0x347d7b['autoUnlock']=!0x0;
_0x347d7b['_setup']();
return _0x347d7b;

},'volume':function(_0x53adb2){
var _0x32f67b=this||_0x3cccc3;
_0x53adb2=parseFloat(_0x53adb2);
_0x32f67b['ctx']||_0x4d63ca();
if('undefined'!==typeof _0x53adb2&&0x0<=_0x53adb2&&0x1>=_0x53adb2){
_0x32f67b['_volume']=_0x53adb2;
if(_0x32f67b['_muted'])return _0x32f67b;
_0x32f67b['usingWebAudio']&&_0x32f67b['masterGain']['gain']['setValueAtTime'](_0x53adb2,_0x3cccc3['ctx']['currentTime']);
for(var _0x3ab1da=0x0;
_0x3ab1da<_0x32f67b['_howls']['length'];
_0x3ab1da++)if(!_0x32f67b['_howls'][_0x3ab1da]['_webAudio'])for(var _0xc2f119=_0x32f67b['_howls'][_0x3ab1da]['_getSoundIds'](),_0x34941d=0x0;
_0x34941d<_0xc2f119['length'];
_0x34941d++){
var _0x184ee0=_0x32f67b['_howls'][_0x3ab1da]['_soundById'](_0xc2f119[_0x34941d]);
_0x184ee0&&_0x184ee0['_node']&&(_0x184ee0['_node']['volume']=_0x184ee0['_volume']*_0x53adb2);

}return _0x32f67b;

}return _0x32f67b['_volume'];

},'mute':function(_0x54a746){
var _0x41835f=this||_0x3cccc3;
_0x41835f['ctx']||_0x4d63ca();
_0x41835f['_muted']=_0x54a746;
_0x41835f['usingWebAudio']&&_0x41835f['masterGain']['gain']['setValueAtTime'](_0x54a746?0x0:_0x41835f['_volume'],_0x3cccc3['ctx']['currentTime']);
for(var _0x4b2fe3=0x0;
_0x4b2fe3<_0x41835f['_howls']['length'];
_0x4b2fe3++)if(!_0x41835f['_howls'][_0x4b2fe3]['_webAudio'])for(var _0x3956c4=_0x41835f['_howls'][_0x4b2fe3]['_getSoundIds'](),_0x51a67d=0x0;
_0x51a67d<_0x3956c4['length'];
_0x51a67d++){
var _0x309956=_0x41835f['_howls'][_0x4b2fe3]['_soundById'](_0x3956c4[_0x51a67d]);
_0x309956&&_0x309956['_node']&&(_0x309956['_node']['muted']=_0x54a746?!0x0:_0x309956['_muted']);

}return _0x41835f;

},'unload':function(){
for(var _0x3168c7=this||_0x3cccc3,_0x4898aa=_0x3168c7['_howls']['length']-0x1;
0x0<=_0x4898aa;
_0x4898aa--)_0x3168c7['_howls'][_0x4898aa]['unload']();
_0x3168c7['usingWebAudio']&&_0x3168c7['ctx']&&'undefined'!==typeof _0x3168c7['ctx']['close']&&(_0x3168c7['ctx']['close'](),_0x3168c7['ctx']=null,_0x4d63ca());
return _0x3168c7;

},'codecs':function(_0x34bc8f){
return(this||_0x3cccc3)['_codecs'][_0x34bc8f['replace'](/^x-/,'')];

},'_setup':function(){
var _0x490db2=this||_0x3cccc3;
_0x490db2['state']=_0x490db2['ctx']?_0x490db2['ctx']['state']||'suspended':'suspended';
_0x490db2['_autoSuspend']();
if(!_0x490db2['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x23046f=new Audio();
'undefined'===typeof _0x23046f['oncanplaythrough']&&(_0x490db2['_canPlayEvent']='canplay');

}catch(_0x3d9a9f){
_0x490db2['noAudio']=!0x0;

}else _0x490db2['noAudio']=!0x0;
try{
_0x23046f=new Audio(),_0x23046f['muted']&&(_0x490db2['noAudio']=!0x0);

}catch(_0x30969d){

}_0x490db2['noAudio']||_0x490db2['_setupCodecs']();
return _0x490db2;

},'_setupCodecs':function(){
var _0x1f753e=this||_0x3cccc3,_0x441aab=null;
try{
_0x441aab='undefined'!==typeof Audio?new Audio():null;

}catch(_0x33ea52){
return _0x1f753e;

}if(!_0x441aab||'function'!==typeof _0x441aab['canPlayType'])return _0x1f753e;
var _0x9d7c54=_0x441aab['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x5a5aaf=_0x1f753e['_navigator']&&_0x1f753e['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x5a5aaf=_0x5a5aaf&&0x21>parseInt(_0x5a5aaf[0x0]['split']('/')[0x1],0xa);
_0x1f753e['_codecs']={
'mp3':!(_0x5a5aaf||!_0x9d7c54&&!_0x441aab['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x9d7c54,'opus':!!_0x441aab['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x441aab['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x441aab['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x441aab['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x441aab['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x441aab['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x441aab['canPlayType']('audio/x-m4a;
')||_0x441aab['canPlayType']('audio/m4a;
')||_0x441aab['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x441aab['canPlayType']('audio/x-mp4;
')||_0x441aab['canPlayType']('audio/mp4;
')||_0x441aab['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x441aab['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x441aab['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x441aab['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x441aab['canPlayType']('audio/x-flac;
')||_0x441aab['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x1f753e;

},'_unlockAudio':function(){
var _0x19d3e8=this||_0x3cccc3;
if(!_0x19d3e8['_audioUnlocked']&&_0x19d3e8['ctx']){
_0x19d3e8['_audioUnlocked']=!0x1;
_0x19d3e8['autoUnlock']=!0x1;
!_0x19d3e8['_mobileUnloaded']&&0xac44!==_0x19d3e8['ctx']['sampleRate']&&(_0x19d3e8['_mobileUnloaded']=!0x0,_0x19d3e8['unload']());
_0x19d3e8['ctx']||_0x4d63ca();
_0x19d3e8['ctx']&&(_0x19d3e8['_scratchBuffer']=_0x19d3e8['ctx']['createBuffer'](0x1,0x1,0x5622));
var _0x33b46e=function(){
for(var _0x48c3cd=0x0;
_0x48c3cd<_0x19d3e8['html5PoolSize'];
_0x48c3cd++)try{
var _0x434c1a=new Audio();
_0x434c1a['_unlocked']=!0x0;
_0x19d3e8['_releaseHtml5Audio'](_0x434c1a);

}catch(_0x2eb4b1){
_0x19d3e8['noAudio']=!0x0;

}for(_0x48c3cd=0x0;
_0x48c3cd<_0x19d3e8['_howls']['length'];
_0x48c3cd++)if(!_0x19d3e8['_howls'][_0x48c3cd]['_webAudio'])for(var _0x434c1a=_0x19d3e8['_howls'][_0x48c3cd]['_getSoundIds'](),_0x1cce2b=0x0;
_0x1cce2b<_0x434c1a['length'];
_0x1cce2b++){
var _0x2885b8=_0x19d3e8['_howls'][_0x48c3cd]['_soundById'](_0x434c1a[_0x1cce2b]);
_0x2885b8&&_0x2885b8['_node']&&!_0x2885b8['_node']['_unlocked']&&(_0x2885b8['_node']['_unlocked']=!0x0,_0x2885b8['_node']['load']());

}_0x19d3e8['_autoResume']();
_0x19d3e8['ctx']||_0x4d63ca();
var _0x5354cf=_0x19d3e8['ctx']['createBufferSource']();
_0x5354cf['buffer']=_0x19d3e8['_scratchBuffer'];
_0x5354cf['connect'](_0x19d3e8['ctx']['destination']);
'undefined'===typeof _0x5354cf['start']?_0x5354cf['noteOn'](0x0):_0x5354cf['start'](0x0);
'function'===typeof _0x19d3e8['ctx']['resume']&&_0x19d3e8['ctx']['resume']();
_0x5354cf['onended']=function(){
_0x5354cf['disconnect'](0x0);
_0x19d3e8['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x33b46e,!0x0);
document['removeEventListener']('touchend',_0x33b46e,!0x0);
document['removeEventListener']('click',_0x33b46e,!0x0);
for(var _0x388227=0x0;
_0x388227<_0x19d3e8['_howls']['length'];
_0x388227++)_0x19d3e8['_howls'][_0x388227]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x33b46e,!0x0);
document['addEventListener']('touchend',_0x33b46e,!0x0);
document['addEventListener']('click',_0x33b46e,!0x0);
return _0x19d3e8;

}
},'_obtainHtml5Audio':function(){
var _0x2bc956=this||_0x3cccc3;
if(_0x2bc956['_html5AudioPool']['length'])return _0x2bc956['_html5AudioPool']['pop']();
(_0x2bc956=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x2bc956 instanceof Promise||'function'===typeof _0x2bc956['then'])&&_0x2bc956['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x34b55f){
var _0xc41ef=this||_0x3cccc3;
_0x34b55f['_unlocked']&&_0xc41ef['_html5AudioPool']['push'](_0x34b55f);
return _0xc41ef;

},'_autoSuspend':function(){
var _0x213fbf=this;
if(_0x213fbf['autoSuspend']&&_0x213fbf['ctx']&&'undefined'!==typeof _0x213fbf['ctx']['suspend']&&_0x3cccc3['usingWebAudio']){
for(var _0x5d160b=0x0;
_0x5d160b<_0x213fbf['_howls']['length'];
_0x5d160b++)if(_0x213fbf['_howls'][_0x5d160b]['_webAudio'])for(var _0x395758=0x0;
_0x395758<_0x213fbf['_howls'][_0x5d160b]['_sounds']['length'];
_0x395758++)if(!_0x213fbf['_howls'][_0x5d160b]['_sounds'][_0x395758]['_paused'])return _0x213fbf;
_0x213fbf['_suspendTimer']&&clearTimeout(_0x213fbf['_suspendTimer']);
_0x213fbf['_suspendTimer']=setTimeout(function(){
_0x213fbf['autoSuspend']&&(_0x213fbf['_suspendTimer']=null,_0x213fbf['state']='suspending',_0x213fbf['ctx']['suspend']()['then'](function(){
_0x213fbf['state']='suspended';
_0x213fbf['_resumeAfterSuspend']&&(delete _0x213fbf['_resumeAfterSuspend'],_0x213fbf['_autoResume']());

}));

},0x7530);
return _0x213fbf;

}
},'_autoResume':function(){
var _0x6b11e2=this;
if(_0x6b11e2['ctx']&&'undefined'!==typeof _0x6b11e2['ctx']['resume']&&_0x3cccc3['usingWebAudio'])return'running'===_0x6b11e2['state']&&_0x6b11e2['_suspendTimer']?(clearTimeout(_0x6b11e2['_suspendTimer']),_0x6b11e2['_suspendTimer']=null):'suspended'===_0x6b11e2['state']?(_0x6b11e2['ctx']['resume']()['then'](function(){
_0x6b11e2['state']='running';
for(var _0x232eb4=0x0;
_0x232eb4<_0x6b11e2['_howls']['length'];
_0x232eb4++)_0x6b11e2['_howls'][_0x232eb4]['_emit']('resume');

}),_0x6b11e2['_suspendTimer']&&(clearTimeout(_0x6b11e2['_suspendTimer']),_0x6b11e2['_suspendTimer']=null)):'suspending'===_0x6b11e2['state']&&(_0x6b11e2['_resumeAfterSuspend']=!0x0),_0x6b11e2;

}
};
var _0x3cccc3=new _0x419a36(),_0x336df5=function(_0x454f90){
!_0x454f90['src']||0x0===_0x454f90['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x454f90);

};
_0x336df5['prototype']={
'init':function(_0x25c579){
var _0x437f0d=this;
_0x3cccc3['ctx']||_0x4d63ca();
_0x437f0d['_autoplay']=_0x25c579['autoplay']||!0x1;
_0x437f0d['_format']='string'!==typeof _0x25c579['format']?_0x25c579['format']:[_0x25c579['format']];
_0x437f0d['_html5']=_0x25c579['html5']||!0x1;
_0x437f0d['_muted']=_0x25c579['mute']||!0x1;
_0x437f0d['_loop']=_0x25c579['loop']||!0x1;
_0x437f0d['_pool']=_0x25c579['pool']||0x5;
_0x437f0d['_preload']='boolean'===typeof _0x25c579['preload']?_0x25c579['preload']:!0x0;
_0x437f0d['_rate']=_0x25c579['rate']||0x1;
_0x437f0d['_sprite']=_0x25c579['sprite']||{

};
_0x437f0d['_src']='string'!==typeof _0x25c579['src']?_0x25c579['src']:[_0x25c579['src']];
_0x437f0d['_volume']=void 0x0!==_0x25c579['volume']?_0x25c579['volume']:0x1;
_0x437f0d['_xhrWithCredentials']=_0x25c579['xhrWithCredentials']||!0x1;
_0x437f0d['_duration']=0x0;
_0x437f0d['_state']='unloaded';
_0x437f0d['_sounds']=[];
_0x437f0d['_endTimers']={

};
_0x437f0d['_queue']=[];
_0x437f0d['_playLock']=!0x1;
_0x437f0d['_onend']=_0x25c579['onend']?[{
'fn':_0x25c579['onend']
}]:[];
_0x437f0d['_onfade']=_0x25c579['onfade']?[{
'fn':_0x25c579['onfade']
}]:[];
_0x437f0d['_onload']=_0x25c579['onload']?[{
'fn':_0x25c579['onload']
}]:[];
_0x437f0d['_onloaderror']=_0x25c579['onloaderror']?[{
'fn':_0x25c579['onloaderror']
}]:[];
_0x437f0d['_onplayerror']=_0x25c579['onplayerror']?[{
'fn':_0x25c579['onplayerror']
}]:[];
_0x437f0d['_onpause']=_0x25c579['onpause']?[{
'fn':_0x25c579['onpause']
}]:[];
_0x437f0d['_onplay']=_0x25c579['onplay']?[{
'fn':_0x25c579['onplay']
}]:[];
_0x437f0d['_onstop']=_0x25c579['onstop']?[{
'fn':_0x25c579['onstop']
}]:[];
_0x437f0d['_onmute']=_0x25c579['onmute']?[{
'fn':_0x25c579['onmute']
}]:[];
_0x437f0d['_onvolume']=_0x25c579['onvolume']?[{
'fn':_0x25c579['onvolume']
}]:[];
_0x437f0d['_onrate']=_0x25c579['onrate']?[{
'fn':_0x25c579['onrate']
}]:[];
_0x437f0d['_onseek']=_0x25c579['onseek']?[{
'fn':_0x25c579['onseek']
}]:[];
_0x437f0d['_onunlock']=_0x25c579['onunlock']?[{
'fn':_0x25c579['onunlock']
}]:[];
_0x437f0d['_onresume']=[];
_0x437f0d['_webAudio']=_0x3cccc3['usingWebAudio']&&!_0x437f0d['_html5'];
'undefined'!==typeof _0x3cccc3['ctx']&&_0x3cccc3['ctx']&&_0x3cccc3['autoUnlock']&&_0x3cccc3['_unlockAudio']();
_0x3cccc3['_howls']['push'](_0x437f0d);
_0x437f0d['_autoplay']&&_0x437f0d['_queue']['push']({
'event':'play','action':function(){
_0x437f0d['play']();

}
});
_0x437f0d['_preload']&&_0x437f0d['load']();
return _0x437f0d;

},'load':function(){
var _0x1258fb=null;
if(_0x3cccc3['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x46ad8a=0x0;
_0x46ad8a<this['_src']['length'];
_0x46ad8a++){
var _0x487d3d,_0x3684b7;
if(this['_format']&&this['_format'][_0x46ad8a])_0x487d3d=this['_format'][_0x46ad8a];
else{
_0x3684b7=this['_src'][_0x46ad8a];
if('string'!==typeof _0x3684b7){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x487d3d=/^data:audio\/([^;
,]+);
/i['exec'](_0x3684b7))||(_0x487d3d=/\.([^.]+)$/['exec'](_0x3684b7['split']('?',0x1)[0x0]));
_0x487d3d&&(_0x487d3d=_0x487d3d[0x1]['toLowerCase']());

}_0x487d3d||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x487d3d&&_0x3cccc3['codecs'](_0x487d3d)){
_0x1258fb=this['_src'][_0x46ad8a];
break;

}
}if(_0x1258fb){
this['_src']=_0x1258fb;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x1258fb['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x23805d(this);
if(this['_webAudio']){
var _0x58ba9a=this,_0x5d4a64=_0x58ba9a['_src'];
if(_0x342a89[_0x5d4a64])_0x58ba9a['_duration']=_0x342a89[_0x5d4a64]['duration'],_0x3b446a(_0x58ba9a);
else if(/^data:[^;
]+;
base64,/['test'](_0x5d4a64)){
_0x1258fb=atob(_0x5d4a64['split'](',')[0x1]);
_0x46ad8a=new Uint8Array(_0x1258fb['length']);
for(_0x487d3d=0x0;
_0x487d3d<_0x1258fb['length'];
++_0x487d3d)_0x46ad8a[_0x487d3d]=_0x1258fb['charCodeAt'](_0x487d3d);
_0x509acb(_0x46ad8a['buffer'],_0x58ba9a);

}else{
var _0xb3ff59=new XMLHttpRequest();
_0xb3ff59['open']('GET',_0x5d4a64,!0x0);
_0xb3ff59['withCredentials']=_0x58ba9a['_xhrWithCredentials'];
_0xb3ff59['responseType']='arraybuffer';
_0xb3ff59['onload']=function(){
var _0x1d591c=(_0xb3ff59['status']+'')[0x0];
'0'!==_0x1d591c&&'2'!==_0x1d591c&&'3'!==_0x1d591c?_0x58ba9a['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0xb3ff59['status']+'.'):_0x509acb(_0xb3ff59['response'],_0x58ba9a);

};
_0xb3ff59['onerror']=function(){
_0x58ba9a['_webAudio']&&(_0x58ba9a['_html5']=!0x0,_0x58ba9a['_webAudio']=!0x1,_0x58ba9a['_sounds']=[],delete _0x342a89[_0x5d4a64],_0x58ba9a['load']());

};
try{
_0xb3ff59['send']();

}catch(_0x478d1f){
_0xb3ff59['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x3a41cf,_0x5364f0){
var _0x58fda5=this,_0x551f16=null;
if('number'===typeof _0x3a41cf)_0x551f16=_0x3a41cf,_0x3a41cf=null;
else{
if('string'===typeof _0x3a41cf&&'loaded'===_0x58fda5['_state']&&!_0x58fda5['_sprite'][_0x3a41cf])return null;
if('undefined'===typeof _0x3a41cf&&(_0x3a41cf='__default',!_0x58fda5['_playLock'])){
for(var _0x379ca3=0x0,_0x580e7d=0x0;
_0x580e7d<_0x58fda5['_sounds']['length'];
_0x580e7d++)_0x58fda5['_sounds'][_0x580e7d]['_paused']&&!_0x58fda5['_sounds'][_0x580e7d]['_ended']&&(_0x379ca3++,_0x551f16=_0x58fda5['_sounds'][_0x580e7d]['_id']);
0x1===_0x379ca3?_0x3a41cf=null:_0x551f16=null;

}
}var _0xd71230=_0x551f16?_0x58fda5['_soundById'](_0x551f16):_0x58fda5['_inactiveSound']();
if(!_0xd71230)return null;
_0x551f16&&!_0x3a41cf&&(_0x3a41cf=_0xd71230['_sprite']||'__default');
if('loaded'!==_0x58fda5['_state']){
_0xd71230['_sprite']=_0x3a41cf;
_0xd71230['_ended']=!0x1;
var _0x1daa15=_0xd71230['_id'];
_0x58fda5['_queue']['push']({
'event':'play','action':function(){
_0x58fda5['play'](_0x1daa15);

}
});
return _0x1daa15;

}if(_0x551f16&&!_0xd71230['_paused'])return _0x5364f0||_0x58fda5['_loadQueue']('play'),_0xd71230['_id'];
_0x58fda5['_webAudio']&&_0x3cccc3['_autoResume']();
var _0xfc56ff=Math['max'](0x0,0x0<_0xd71230['_seek']?_0xd71230['_seek']:_0x58fda5['_sprite'][_0x3a41cf][0x0]/0x3e8),_0x2ab3e2=Math['max'](0x0,(_0x58fda5['_sprite'][_0x3a41cf][0x0]+_0x58fda5['_sprite'][_0x3a41cf][0x1])/0x3e8-_0xfc56ff),_0x475fc2=0x3e8*_0x2ab3e2/Math['abs'](_0xd71230['_rate']),_0x3228b2=_0x58fda5['_sprite'][_0x3a41cf][0x0]/0x3e8,_0x13f399=(_0x58fda5['_sprite'][_0x3a41cf][0x0]+_0x58fda5['_sprite'][_0x3a41cf][0x1])/0x3e8,_0x5d47c4=!(!_0xd71230['_loop']&&!_0x58fda5['_sprite'][_0x3a41cf][0x2]);
_0xd71230['_sprite']=_0x3a41cf;
_0xd71230['_ended']=!0x1;
var _0x38d448=function(){
_0xd71230['_paused']=!0x1;
_0xd71230['_seek']=_0xfc56ff;
_0xd71230['_start']=_0x3228b2;
_0xd71230['_stop']=_0x13f399;
_0xd71230['_loop']=_0x5d47c4;

};
if(_0xfc56ff>=_0x13f399)_0x58fda5['_ended'](_0xd71230);
else{
var _0x4e8250=_0xd71230['_node'];
if(_0x58fda5['_webAudio'])_0x551f16=function(){
_0x58fda5['_playLock']=!0x1;
_0x38d448();
_0x58fda5['_refreshBuffer'](_0xd71230);
_0x4e8250['gain']['setValueAtTime'](_0xd71230['_muted']||_0x58fda5['_muted']?0x0:_0xd71230['_volume'],_0x3cccc3['ctx']['currentTime']);
_0xd71230['_playStart']=_0x3cccc3['ctx']['currentTime'];
'undefined'===typeof _0x4e8250['bufferSource']['start']?_0xd71230['_loop']?_0x4e8250['bufferSource']['noteGrainOn'](0x0,_0xfc56ff,0x15180):_0x4e8250['bufferSource']['noteGrainOn'](0x0,_0xfc56ff,_0x2ab3e2):_0xd71230['_loop']?_0x4e8250['bufferSource']['start'](0x0,_0xfc56ff,0x15180):_0x4e8250['bufferSource']['start'](0x0,_0xfc56ff,_0x2ab3e2);
Infinity!==_0x475fc2&&(_0x58fda5['_endTimers'][_0xd71230['_id']]=setTimeout(_0x58fda5['_ended']['bind'](_0x58fda5,_0xd71230),_0x475fc2));
_0x5364f0||setTimeout(function(){
_0x58fda5['_emit']('play',_0xd71230['_id']);
_0x58fda5['_loadQueue']();

},0x0);

},'running'===_0x3cccc3['state']?_0x551f16():(_0x58fda5['_playLock']=!0x0,_0x58fda5['once']('resume',_0x551f16),_0x58fda5['_clearTimer'](_0xd71230['_id']));
else{
var _0x4c8808=function(){
_0x4e8250['currentTime']=_0xfc56ff;
_0x4e8250['muted']=_0xd71230['_muted']||_0x58fda5['_muted']||_0x3cccc3['_muted']||_0x4e8250['muted'];
_0x4e8250['volume']=_0xd71230['_volume']*_0x3cccc3['volume']();
_0x4e8250['playbackRate']=_0xd71230['_rate'];
try{
var _0x4216b8=_0x4e8250['play']();
_0x4216b8&&'undefined'!==typeof Promise&&(_0x4216b8 instanceof Promise||'function'===typeof _0x4216b8['then'])?(_0x58fda5['_playLock']=!0x0,_0x38d448(),_0x4216b8['then'](function(){
_0x58fda5['_playLock']=!0x1;
_0x4e8250['_unlocked']=!0x0;
_0x5364f0||(_0x58fda5['_emit']('play',_0xd71230['_id']),_0x58fda5['_loadQueue']());

})['catch'](function(){
_0x58fda5['_playLock']=!0x1;
_0x58fda5['_emit']('playerror',_0xd71230['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0xd71230['_ended']=!0x0;
_0xd71230['_paused']=!0x0;

})):_0x5364f0||(_0x58fda5['_playLock']=!0x1,_0x38d448(),_0x58fda5['_emit']('play',_0xd71230['_id']),_0x58fda5['_loadQueue']());
_0x4e8250['playbackRate']=_0xd71230['_rate'];
_0x4e8250['paused']?_0x58fda5['_emit']('playerror',_0xd71230['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x3a41cf||_0xd71230['_loop']?_0x58fda5['_endTimers'][_0xd71230['_id']]=setTimeout(_0x58fda5['_ended']['bind'](_0x58fda5,_0xd71230),_0x475fc2):(_0x58fda5['_endTimers'][_0xd71230['_id']]=function(){
_0x58fda5['_ended'](_0xd71230);
_0x4e8250['removeEventListener']('ended',_0x58fda5['_endTimers'][_0xd71230['_id']],!0x1);

},_0x4e8250['addEventListener']('ended',_0x58fda5['_endTimers'][_0xd71230['_id']],!0x1));

}catch(_0x4bda03){
_0x58fda5['_emit']('playerror',_0xd71230['_id'],_0x4bda03);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x4e8250['src']&&(_0x4e8250['src']=_0x58fda5['_src'],_0x4e8250['load']());
_0x551f16=window&&window['ejecta']||!_0x4e8250['readyState']&&_0x3cccc3['_navigator']['isCocoonJS'];
if(0x3<=_0x4e8250['readyState']||_0x551f16)_0x4c8808();
else{
_0x58fda5['_playLock']=!0x0;
var _0x26d68a=function(){
_0x4c8808();
_0x4e8250['removeEventListener'](_0x3cccc3['_canPlayEvent'],_0x26d68a,!0x1);

};
_0x4e8250['addEventListener'](_0x3cccc3['_canPlayEvent'],_0x26d68a,!0x1);
_0x58fda5['_clearTimer'](_0xd71230['_id']);

}
}return _0xd71230['_id'];

}
},'pause':function(_0x153d4f,_0x3b6216){
var _0x5a85c2=this;
if('loaded'!==_0x5a85c2['_state']||_0x5a85c2['_playLock'])return _0x5a85c2['_queue']['push']({
'event':'pause','action':function(){
_0x5a85c2['pause'](_0x153d4f);

}
}),_0x5a85c2;
for(var _0x5da642=_0x5a85c2['_getSoundIds'](_0x153d4f),_0x393523=0x0;
_0x393523<_0x5da642['length'];
_0x393523++){
_0x5a85c2['_clearTimer'](_0x5da642[_0x393523]);
var _0x14aee7=_0x5a85c2['_soundById'](_0x5da642[_0x393523]);
if(_0x14aee7&&!_0x14aee7['_paused']&&(_0x14aee7['_seek']=_0x5a85c2['seek'](_0x5da642[_0x393523]),_0x14aee7['_rateSeek']=0x0,_0x14aee7['_paused']=!0x0,_0x5a85c2['_stopFade'](_0x5da642[_0x393523]),_0x14aee7['_node']))if(_0x5a85c2['_webAudio']){
if(!_0x14aee7['_node']['bufferSource'])continue;
'undefined'===typeof _0x14aee7['_node']['bufferSource']['stop']?_0x14aee7['_node']['bufferSource']['noteOff'](0x0):_0x14aee7['_node']['bufferSource']['stop'](0x0);
_0x5a85c2['_cleanBuffer'](_0x14aee7['_node']);

}else(!isNaN(_0x14aee7['_node']['duration'])||Infinity===_0x14aee7['_node']['duration'])&&_0x14aee7['_node']['pause']();
_0x3b6216||_0x5a85c2['_emit']('pause',_0x14aee7?_0x14aee7['_id']:null);

}return _0x5a85c2;

},'stop':function(_0x3761a0,_0x441946){
var _0x1a5cb1=this;
if('loaded'!==_0x1a5cb1['_state']||_0x1a5cb1['_playLock'])return _0x1a5cb1['_queue']['push']({
'event':'stop','action':function(){
_0x1a5cb1['stop'](_0x3761a0);

}
}),_0x1a5cb1;
for(var _0x1d6380=_0x1a5cb1['_getSoundIds'](_0x3761a0),_0x82cbc3=0x0;
_0x82cbc3<_0x1d6380['length'];
_0x82cbc3++){
_0x1a5cb1['_clearTimer'](_0x1d6380[_0x82cbc3]);
var _0x421dd1=_0x1a5cb1['_soundById'](_0x1d6380[_0x82cbc3]);
if(_0x421dd1){
_0x421dd1['_seek']=_0x421dd1['_start']||0x0;
_0x421dd1['_rateSeek']=0x0;
_0x421dd1['_paused']=!0x0;
_0x421dd1['_ended']=!0x0;
_0x1a5cb1['_stopFade'](_0x1d6380[_0x82cbc3]);
if(_0x421dd1['_node'])if(_0x1a5cb1['_webAudio'])_0x421dd1['_node']['bufferSource']&&('undefined'===typeof _0x421dd1['_node']['bufferSource']['stop']?_0x421dd1['_node']['bufferSource']['noteOff'](0x0):_0x421dd1['_node']['bufferSource']['stop'](0x0),_0x1a5cb1['_cleanBuffer'](_0x421dd1['_node']));
else if(!isNaN(_0x421dd1['_node']['duration'])||Infinity===_0x421dd1['_node']['duration'])_0x421dd1['_node']['currentTime']=_0x421dd1['_start']||0x0,_0x421dd1['_node']['pause'](),Infinity===_0x421dd1['_node']['duration']&&_0x1a5cb1['_clearSound'](_0x421dd1['_node']);
_0x441946||_0x1a5cb1['_emit']('stop',_0x421dd1['_id']);

}
}return _0x1a5cb1;

},'mute':function(_0xe4b642,_0x58affa){
var _0x5be026=this;
if('loaded'!==_0x5be026['_state']||_0x5be026['_playLock'])return _0x5be026['_queue']['push']({
'event':'mute','action':function(){
_0x5be026['mute'](_0xe4b642,_0x58affa);

}
}),_0x5be026;
if('undefined'===typeof _0x58affa)if('boolean'===typeof _0xe4b642)_0x5be026['_muted']=_0xe4b642;
else return _0x5be026['_muted'];
for(var _0x5a2147=_0x5be026['_getSoundIds'](_0x58affa),_0x2a644d=0x0;
_0x2a644d<_0x5a2147['length'];
_0x2a644d++){
var _0x311c9d=_0x5be026['_soundById'](_0x5a2147[_0x2a644d]);
_0x311c9d&&(_0x311c9d['_muted']=_0xe4b642,_0x311c9d['_interval']&&_0x5be026['_stopFade'](_0x311c9d['_id']),_0x5be026['_webAudio']&&_0x311c9d['_node']?_0x311c9d['_node']['gain']['setValueAtTime'](_0xe4b642?0x0:_0x311c9d['_volume'],_0x3cccc3['ctx']['currentTime']):_0x311c9d['_node']&&(_0x311c9d['_node']['muted']=_0x3cccc3['_muted']?!0x0:_0xe4b642),_0x5be026['_emit']('mute',_0x311c9d['_id']));

}return _0x5be026;

},'volume':function(){
var _0x53e81d=this,_0x54cc6a=arguments,_0x9ad48c,_0x59252f;
if(0x0===_0x54cc6a['length'])return _0x53e81d['_volume'];
0x1===_0x54cc6a['length']||0x2===_0x54cc6a['length']&&'undefined'===typeof _0x54cc6a[0x1]?0x0<=_0x53e81d['_getSoundIds']()['indexOf'](_0x54cc6a[0x0])?_0x59252f=parseInt(_0x54cc6a[0x0],0xa):_0x9ad48c=parseFloat(_0x54cc6a[0x0]):0x2<=_0x54cc6a['length']&&(_0x9ad48c=parseFloat(_0x54cc6a[0x0]),_0x59252f=parseInt(_0x54cc6a[0x1],0xa));
var _0x12ac6e;
if('undefined'!==typeof _0x9ad48c&&0x0<=_0x9ad48c&&0x1>=_0x9ad48c){
if('loaded'!==_0x53e81d['_state']||_0x53e81d['_playLock'])return _0x53e81d['_queue']['push']({
'event':'volume','action':function(){
_0x53e81d['volume']['apply'](_0x53e81d,_0x54cc6a);

}
}),_0x53e81d;
'undefined'===typeof _0x59252f&&(_0x53e81d['_volume']=_0x9ad48c);
_0x59252f=_0x53e81d['_getSoundIds'](_0x59252f);
for(var _0x548131=0x0;
_0x548131<_0x59252f['length'];
_0x548131++)if(_0x12ac6e=_0x53e81d['_soundById'](_0x59252f[_0x548131]))_0x12ac6e['_volume']=_0x9ad48c,_0x54cc6a[0x2]||_0x53e81d['_stopFade'](_0x59252f[_0x548131]),_0x53e81d['_webAudio']&&_0x12ac6e['_node']&&!_0x12ac6e['_muted']?_0x12ac6e['_node']['gain']['setValueAtTime'](_0x9ad48c,_0x3cccc3['ctx']['currentTime']):_0x12ac6e['_node']&&!_0x12ac6e['_muted']&&(_0x12ac6e['_node']['volume']=_0x9ad48c*_0x3cccc3['volume']()),_0x53e81d['_emit']('volume',_0x12ac6e['_id']);

}else return(_0x12ac6e=_0x59252f?_0x53e81d['_soundById'](_0x59252f):_0x53e81d['_sounds'][0x0])?_0x12ac6e['_volume']:0x0;
return _0x53e81d;

},'fade':function(_0x286d30,_0x2a0770,_0x4363dc,_0xb41691){
var _0x3c5363=this;
if('loaded'!==_0x3c5363['_state']||_0x3c5363['_playLock'])return _0x3c5363['_queue']['push']({
'event':'fade','action':function(){
_0x3c5363['fade'](_0x286d30,_0x2a0770,_0x4363dc,_0xb41691);

}
}),_0x3c5363;
_0x286d30=parseFloat(_0x286d30);
_0x2a0770=parseFloat(_0x2a0770);
_0x4363dc=parseFloat(_0x4363dc);
_0x3c5363['volume'](_0x286d30,_0xb41691);
for(var _0x468c33=_0x3c5363['_getSoundIds'](_0xb41691),_0x166a21=0x0;
_0x166a21<_0x468c33['length'];
_0x166a21++){
var _0x14a772=_0x3c5363['_soundById'](_0x468c33[_0x166a21]);
if(_0x14a772){
_0xb41691||_0x3c5363['_stopFade'](_0x468c33[_0x166a21]);
if(_0x3c5363['_webAudio']&&!_0x14a772['_muted']){
var _0x44b72a=_0x3cccc3['ctx']['currentTime'],_0x980a41=_0x44b72a+_0x4363dc/0x3e8;
_0x14a772['_volume']=_0x286d30;
_0x14a772['_node']['gain']['setValueAtTime'](_0x286d30,_0x44b72a);
_0x14a772['_node']['gain']['linearRampToValueAtTime'](_0x2a0770,_0x980a41);

}_0x3c5363['_startFadeInterval'](_0x14a772,_0x286d30,_0x2a0770,_0x4363dc,_0x468c33[_0x166a21],'undefined'===typeof _0xb41691);

}
}return _0x3c5363;

},'_startFadeInterval':function(_0x111f29,_0x3a06e8,_0xc08280,_0x58e5d8,_0x4aadb3,_0x908e84){
var _0x21edd7=this,_0x274806=_0x3a06e8,_0x55e1b3=_0xc08280-_0x3a06e8;
_0x4aadb3=Math['abs'](_0x55e1b3/0.01);
_0x4aadb3=Math['max'](0x4,0x0<_0x4aadb3?_0x58e5d8/_0x4aadb3:_0x58e5d8);
var _0x3b07c2=Date['now']();
_0x111f29['_fadeTo']=_0xc08280;
_0x111f29['_interval']=setInterval(function(){
var _0x172187=(Date['now']()-_0x3b07c2)/_0x58e5d8;
_0x3b07c2=Date['now']();
_0x274806+=_0x55e1b3*_0x172187;
_0x274806=Math['max'](0x0,_0x274806);
_0x274806=Math['min'](0x1,_0x274806);
_0x274806=Math['round'](0x64*_0x274806)/0x64;
_0x21edd7['_webAudio']?_0x111f29['_volume']=_0x274806:_0x21edd7['volume'](_0x274806,_0x111f29['_id'],!0x0);
_0x908e84&&(_0x21edd7['_volume']=_0x274806);
if(_0xc08280<_0x3a06e8&&_0x274806<=_0xc08280||_0xc08280>_0x3a06e8&&_0x274806>=_0xc08280)clearInterval(_0x111f29['_interval']),_0x111f29['_interval']=null,_0x111f29['_fadeTo']=null,_0x21edd7['volume'](_0xc08280,_0x111f29['_id']),_0x21edd7['_emit']('fade',_0x111f29['_id']);

},_0x4aadb3);

},'_stopFade':function(_0x2d2d82){
var _0x2eef01=this['_soundById'](_0x2d2d82);
_0x2eef01&&_0x2eef01['_interval']&&(this['_webAudio']&&_0x2eef01['_node']['gain']['cancelScheduledValues'](_0x3cccc3['ctx']['currentTime']),clearInterval(_0x2eef01['_interval']),_0x2eef01['_interval']=null,this['volume'](_0x2eef01['_fadeTo'],_0x2d2d82),_0x2eef01['_fadeTo']=null,this['_emit']('fade',_0x2d2d82));
return this;

},'loop':function(){
var _0x25f0c1=arguments,_0x20cc3b,_0x88d457;
if(0x0===_0x25f0c1['length'])return this['_loop'];
if(0x1===_0x25f0c1['length'])if('boolean'===typeof _0x25f0c1[0x0])this['_loop']=_0x20cc3b=_0x25f0c1[0x0];
else return(_0x25f0c1=this['_soundById'](parseInt(_0x25f0c1[0x0],0xa)))?_0x25f0c1['_loop']:!0x1;
else 0x2===_0x25f0c1['length']&&(_0x20cc3b=_0x25f0c1[0x0],_0x88d457=parseInt(_0x25f0c1[0x1],0xa));
_0x88d457=this['_getSoundIds'](_0x88d457);
for(var _0x169760=0x0;
_0x169760<_0x88d457['length'];
_0x169760++)if(_0x25f0c1=this['_soundById'](_0x88d457[_0x169760]))if(_0x25f0c1['_loop']=_0x20cc3b,this['_webAudio']&&_0x25f0c1['_node']&&_0x25f0c1['_node']['bufferSource']&&(_0x25f0c1['_node']['bufferSource']['loop']=_0x20cc3b))_0x25f0c1['_node']['bufferSource']['loopStart']=_0x25f0c1['_start']||0x0,_0x25f0c1['_node']['bufferSource']['loopEnd']=_0x25f0c1['_stop'];
return this;

},'rate':function(){
var _0x3745bd=this,_0x4d2ea3=arguments,_0xfefa33,_0x1953e5;
0x0===_0x4d2ea3['length']?_0x1953e5=_0x3745bd['_sounds'][0x0]['_id']:0x1===_0x4d2ea3['length']?0x0<=_0x3745bd['_getSoundIds']()['indexOf'](_0x4d2ea3[0x0])?_0x1953e5=parseInt(_0x4d2ea3[0x0],0xa):_0xfefa33=parseFloat(_0x4d2ea3[0x0]):0x2===_0x4d2ea3['length']&&(_0xfefa33=parseFloat(_0x4d2ea3[0x0]),_0x1953e5=parseInt(_0x4d2ea3[0x1],0xa));
var _0x46a458;
if('number'===typeof _0xfefa33){
if('loaded'!==_0x3745bd['_state']||_0x3745bd['_playLock'])return _0x3745bd['_queue']['push']({
'event':'rate','action':function(){
_0x3745bd['rate']['apply'](_0x3745bd,_0x4d2ea3);

}
}),_0x3745bd;
'undefined'===typeof _0x1953e5&&(_0x3745bd['_rate']=_0xfefa33);
_0x1953e5=_0x3745bd['_getSoundIds'](_0x1953e5);
for(var _0x2b1091=0x0;
_0x2b1091<_0x1953e5['length'];
_0x2b1091++)if(_0x46a458=_0x3745bd['_soundById'](_0x1953e5[_0x2b1091])){
_0x3745bd['playing'](_0x1953e5[_0x2b1091])&&(_0x46a458['_rateSeek']=_0x3745bd['seek'](_0x1953e5[_0x2b1091]),_0x46a458['_playStart']=_0x3745bd['_webAudio']?_0x3cccc3['ctx']['currentTime']:_0x46a458['_playStart']);
_0x46a458['_rate']=_0xfefa33;
_0x3745bd['_webAudio']&&_0x46a458['_node']&&_0x46a458['_node']['bufferSource']?_0x46a458['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0xfefa33,_0x3cccc3['ctx']['currentTime']):_0x46a458['_node']&&(_0x46a458['_node']['playbackRate']=_0xfefa33);
var _0x5e7d2a=_0x3745bd['seek'](_0x1953e5[_0x2b1091]),_0x5e7d2a=0x3e8*((_0x3745bd['_sprite'][_0x46a458['_sprite']][0x0]+_0x3745bd['_sprite'][_0x46a458['_sprite']][0x1])/0x3e8-_0x5e7d2a)/Math['abs'](_0x46a458['_rate']);
if(_0x3745bd['_endTimers'][_0x1953e5[_0x2b1091]]||!_0x46a458['_paused'])_0x3745bd['_clearTimer'](_0x1953e5[_0x2b1091]),_0x3745bd['_endTimers'][_0x1953e5[_0x2b1091]]=setTimeout(_0x3745bd['_ended']['bind'](_0x3745bd,_0x46a458),_0x5e7d2a);
_0x3745bd['_emit']('rate',_0x46a458['_id']);

}
}else return(_0x46a458=_0x3745bd['_soundById'](_0x1953e5))?_0x46a458['_rate']:_0x3745bd['_rate'];
return _0x3745bd;

},'seek':function(){
var _0x89112f=this,_0x110240=arguments,_0x12f189,_0xbaf3e1;
0x0===_0x110240['length']?_0xbaf3e1=_0x89112f['_sounds'][0x0]['_id']:0x1===_0x110240['length']?0x0<=_0x89112f['_getSoundIds']()['indexOf'](_0x110240[0x0])?_0xbaf3e1=parseInt(_0x110240[0x0],0xa):_0x89112f['_sounds']['length']&&(_0xbaf3e1=_0x89112f['_sounds'][0x0]['_id'],_0x12f189=parseFloat(_0x110240[0x0])):0x2===_0x110240['length']&&(_0x12f189=parseFloat(_0x110240[0x0]),_0xbaf3e1=parseInt(_0x110240[0x1],0xa));
if('undefined'===typeof _0xbaf3e1)return _0x89112f;
if('loaded'!==_0x89112f['_state']||_0x89112f['_playLock'])return _0x89112f['_queue']['push']({
'event':'seek','action':function(){
_0x89112f['seek']['apply'](_0x89112f,_0x110240);

}
}),_0x89112f;
var _0x1eba75=_0x89112f['_soundById'](_0xbaf3e1);
if(_0x1eba75)if('number'===typeof _0x12f189&&0x0<=_0x12f189){
var _0x39f026=_0x89112f['playing'](_0xbaf3e1);
_0x39f026&&_0x89112f['pause'](_0xbaf3e1,!0x0);
_0x1eba75['_seek']=_0x12f189;
_0x1eba75['_ended']=!0x1;
_0x89112f['_clearTimer'](_0xbaf3e1);
!_0x89112f['_webAudio']&&_0x1eba75['_node']&&!isNaN(_0x1eba75['_node']['duration'])&&(_0x1eba75['_node']['currentTime']=_0x12f189);
var _0x302853=function(){
_0x89112f['_emit']('seek',_0xbaf3e1);
_0x39f026&&_0x89112f['play'](_0xbaf3e1,!0x0);

};
if(_0x39f026&&!_0x89112f['_webAudio']){
var _0x455660=function(){
_0x89112f['_playLock']?setTimeout(_0x455660,0x0):_0x302853();

};
setTimeout(_0x455660,0x0);

}else _0x302853();

}else return _0x89112f['_webAudio']?(_0x12f189=_0x89112f['playing'](_0xbaf3e1)?_0x3cccc3['ctx']['currentTime']-_0x1eba75['_playStart']:0x0,_0x1eba75['_seek']+((_0x1eba75['_rateSeek']?_0x1eba75['_rateSeek']-_0x1eba75['_seek']:0x0)+_0x12f189*Math['abs'](_0x1eba75['_rate']))):_0x1eba75['_node']['currentTime'];
return _0x89112f;

},'playing':function(_0x501638){
if('number'===typeof _0x501638)return(_0x501638=this['_soundById'](_0x501638))?!_0x501638['_paused']:!0x1;
for(_0x501638=0x0;
_0x501638<this['_sounds']['length'];
_0x501638++)if(!this['_sounds'][_0x501638]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x36ad44){
var _0x2e23db=this['_duration'];
(_0x36ad44=this['_soundById'](_0x36ad44))&&(_0x2e23db=this['_sprite'][_0x36ad44['_sprite']][0x1]/0x3e8);
return _0x2e23db;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x257bae=this['_sounds'],_0x3425b4=0x0;
_0x3425b4<_0x257bae['length'];
_0x3425b4++)_0x257bae[_0x3425b4]['_paused']||this['stop'](_0x257bae[_0x3425b4]['_id']),this['_webAudio']||(this['_clearSound'](_0x257bae[_0x3425b4]['_node']),_0x257bae[_0x3425b4]['_node']['removeEventListener']('error',_0x257bae[_0x3425b4]['_errorFn'],!0x1),_0x257bae[_0x3425b4]['_node']['removeEventListener'](_0x3cccc3['_canPlayEvent'],_0x257bae[_0x3425b4]['_loadFn'],!0x1),_0x3cccc3['_releaseHtml5Audio'](_0x257bae[_0x3425b4]['_node'])),delete _0x257bae[_0x3425b4]['_node'],this['_clearTimer'](_0x257bae[_0x3425b4]['_id']);
_0x3425b4=_0x3cccc3['_howls']['indexOf'](this);
0x0<=_0x3425b4&&_0x3cccc3['_howls']['splice'](_0x3425b4,0x1);
_0x257bae=!0x0;
for(_0x3425b4=0x0;
_0x3425b4<_0x3cccc3['_howls']['length'];
_0x3425b4++)if(_0x3cccc3['_howls'][_0x3425b4]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x3cccc3['_howls'][_0x3425b4]['_src'])){
_0x257bae=!0x1;
break;

}_0x342a89&&_0x257bae&&delete _0x342a89[this['_src']];
_0x3cccc3['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x8e8bae,_0x480575,_0x357009,_0x4df338){
_0x8e8bae=this['_on'+_0x8e8bae];
'function'===typeof _0x480575&&_0x8e8bae['push'](_0x4df338?{
'id':_0x357009,'fn':_0x480575,'once':_0x4df338
}:{
'id':_0x357009,'fn':_0x480575
});
return this;

},'off':function(_0x2ce666,_0x1e0a3c,_0x24f315){
var _0x26a64c=this['_on'+_0x2ce666],_0x1d5f79=0x0;
'number'===typeof _0x1e0a3c&&(_0x24f315=_0x1e0a3c,_0x1e0a3c=null);
if(_0x1e0a3c||_0x24f315)for(_0x1d5f79=0x0;
_0x1d5f79<_0x26a64c['length'];
_0x1d5f79++){
if(_0x2ce666=_0x24f315===_0x26a64c[_0x1d5f79]['id'],_0x1e0a3c===_0x26a64c[_0x1d5f79]['fn']&&_0x2ce666||!_0x1e0a3c&&_0x2ce666){
_0x26a64c['splice'](_0x1d5f79,0x1);
break;

}
}else if(_0x2ce666)this['_on'+_0x2ce666]=[];
else{
_0x1e0a3c=Object['keys'](this);
for(_0x1d5f79=0x0;
_0x1d5f79<_0x1e0a3c['length'];
_0x1d5f79++)0x0===_0x1e0a3c[_0x1d5f79]['indexOf']('_on')&&Array['isArray'](this[_0x1e0a3c[_0x1d5f79]])&&(this[_0x1e0a3c[_0x1d5f79]]=[]);

}return this;

},'once':function(_0xdfc58f,_0x58cfcb,_0x25157e){
this['on'](_0xdfc58f,_0x58cfcb,_0x25157e,0x1);
return this;

},'_emit':function(_0x5d688b,_0x506a06,_0x253b99){
for(var _0x11241c=this['_on'+_0x5d688b],_0x93d11a=_0x11241c['length']-0x1;
0x0<=_0x93d11a;
_0x93d11a--)if(!_0x11241c[_0x93d11a]['id']||_0x11241c[_0x93d11a]['id']===_0x506a06||'load'===_0x5d688b)setTimeout(function(_0x297aa5){
_0x297aa5['call'](this,_0x506a06,_0x253b99);

}['bind'](this,_0x11241c[_0x93d11a]['fn']),0x0),_0x11241c[_0x93d11a]['once']&&this['off'](_0x5d688b,_0x11241c[_0x93d11a]['fn'],_0x11241c[_0x93d11a]['id']);
this['_loadQueue'](_0x5d688b);
return this;

},'_loadQueue':function(_0x50794b){
if(0x0<this['_queue']['length']){
var _0x2921f3=this['_queue'][0x0];
_0x2921f3['event']===_0x50794b&&(this['_queue']['shift'](),this['_loadQueue']());
_0x50794b||_0x2921f3['action']();

}return this;

},'_ended':function(_0x2d3068){
var _0x23602c=_0x2d3068['_sprite'];
if(!this['_webAudio']&&_0x2d3068['_node']&&!_0x2d3068['_node']['paused']&&!_0x2d3068['_node']['ended']&&_0x2d3068['_node']['currentTime']<_0x2d3068['_stop'])return setTimeout(this['_ended']['bind'](this,_0x2d3068),0x64),this;
_0x23602c=!(!_0x2d3068['_loop']&&!this['_sprite'][_0x23602c][0x2]);
this['_emit']('end',_0x2d3068['_id']);
!this['_webAudio']&&_0x23602c&&this['stop'](_0x2d3068['_id'],!0x0)['play'](_0x2d3068['_id']);
if(this['_webAudio']&&_0x23602c){
this['_emit']('play',_0x2d3068['_id']);
_0x2d3068['_seek']=_0x2d3068['_start']||0x0;
_0x2d3068['_rateSeek']=0x0;
_0x2d3068['_playStart']=_0x3cccc3['ctx']['currentTime'];
var _0x4f7e98=0x3e8*(_0x2d3068['_stop']-_0x2d3068['_start'])/Math['abs'](_0x2d3068['_rate']);
this['_endTimers'][_0x2d3068['_id']]=setTimeout(this['_ended']['bind'](this,_0x2d3068),_0x4f7e98);

}this['_webAudio']&&!_0x23602c&&(_0x2d3068['_paused']=!0x0,_0x2d3068['_ended']=!0x0,_0x2d3068['_seek']=_0x2d3068['_start']||0x0,_0x2d3068['_rateSeek']=0x0,this['_clearTimer'](_0x2d3068['_id']),this['_cleanBuffer'](_0x2d3068['_node']),_0x3cccc3['_autoSuspend']());
!this['_webAudio']&&!_0x23602c&&this['stop'](_0x2d3068['_id'],!0x0);
return this;

},'_clearTimer':function(_0x263f05){
if(this['_endTimers'][_0x263f05]){
if('function'!==typeof this['_endTimers'][_0x263f05])clearTimeout(this['_endTimers'][_0x263f05]);
else{
var _0xf2a41c=this['_soundById'](_0x263f05);
_0xf2a41c&&_0xf2a41c['_node']&&_0xf2a41c['_node']['removeEventListener']('ended',this['_endTimers'][_0x263f05],!0x1);

}delete this['_endTimers'][_0x263f05];

}return this;

},'_soundById':function(_0x50b21c){
for(var _0x42d7ed=0x0;
_0x42d7ed<this['_sounds']['length'];
_0x42d7ed++)if(_0x50b21c===this['_sounds'][_0x42d7ed]['_id'])return this['_sounds'][_0x42d7ed];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x2876a6=0x0;
_0x2876a6<this['_sounds']['length'];
_0x2876a6++)if(this['_sounds'][_0x2876a6]['_ended'])return this['_sounds'][_0x2876a6]['reset']();
return new _0x23805d(this);

},'_drain':function(){
var _0xdc6400=this['_pool'],_0x5b3b74=0x0,_0x4a1613=0x0;
if(!(this['_sounds']['length']<_0xdc6400)){
for(_0x4a1613=0x0;
_0x4a1613<this['_sounds']['length'];
_0x4a1613++)this['_sounds'][_0x4a1613]['_ended']&&_0x5b3b74++;
for(_0x4a1613=this['_sounds']['length']-0x1;
0x0<=_0x4a1613&&!(_0x5b3b74<=_0xdc6400);
_0x4a1613--)this['_sounds'][_0x4a1613]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x4a1613]['_node']&&this['_sounds'][_0x4a1613]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x4a1613,0x1),_0x5b3b74--);

}
},'_getSoundIds':function(_0x4e2368){
if('undefined'===typeof _0x4e2368){
_0x4e2368=[];
for(var _0x1caaff=0x0;
_0x1caaff<this['_sounds']['length'];
_0x1caaff++)_0x4e2368['push'](this['_sounds'][_0x1caaff]['_id']);
return _0x4e2368;

}return[_0x4e2368];

},'_refreshBuffer':function(_0x297f21){
_0x3cccc3['ctx']||_0x4d63ca();
_0x297f21['_node']['bufferSource']=_0x3cccc3['ctx']['createBufferSource']();
_0x297f21['_node']['bufferSource']['buffer']=_0x342a89[this['_src']];
_0x297f21['_panner']?_0x297f21['_node']['bufferSource']['connect'](_0x297f21['_panner']):_0x297f21['_node']['bufferSource']['connect'](_0x297f21['_node']);
if(_0x297f21['_node']['bufferSource']['loop']=_0x297f21['_loop'])_0x297f21['_node']['bufferSource']['loopStart']=_0x297f21['_start']||0x0,_0x297f21['_node']['bufferSource']['loopEnd']=_0x297f21['_stop']||0x0;
_0x297f21['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x297f21['_rate'],_0x3cccc3['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x5ab0de){
var _0x22be6f=_0x3cccc3['_navigator']&&0x0<=_0x3cccc3['_navigator']['vendor']['indexOf']('Apple');
if(_0x3cccc3['_scratchBuffer']&&_0x5ab0de['bufferSource']&&(_0x5ab0de['bufferSource']['onended']=null,_0x5ab0de['bufferSource']['disconnect'](0x0),_0x22be6f))try{
_0x5ab0de['bufferSource']['buffer']=_0x3cccc3['_scratchBuffer'];

}catch(_0x49c589){

}_0x5ab0de['bufferSource']=null;
return this;

},'_clearSound':function(_0x391bad){
/MSIE |Trident\//['test'](_0x3cccc3['_navigator']&&_0x3cccc3['_navigator']['userAgent'])||(_0x391bad['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x23805d=function(_0x278617){
this['_parent']=_0x278617;
this['init']();

};
_0x23805d['prototype']={
'init':function(){
var _0x2c713d=this['_parent'];
this['_muted']=_0x2c713d['_muted'];
this['_loop']=_0x2c713d['_loop'];
this['_volume']=_0x2c713d['_volume'];
this['_rate']=_0x2c713d['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x3cccc3['_counter'];
_0x2c713d['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0xdca315=this['_parent'],_0x5e1659=_0x3cccc3['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0xdca315['_webAudio']?(_0x3cccc3['ctx']||_0x4d63ca(),this['_node']='undefined'===typeof _0x3cccc3['ctx']['createGain']?_0x3cccc3['ctx']['createGainNode']():_0x3cccc3['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x5e1659,_0x3cccc3['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x3cccc3['masterGain'])):(this['_node']=_0x3cccc3['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x3cccc3['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0xdca315['_src'],this['_node']['preload']='auto',this['_node']['volume']=_0x5e1659*_0x3cccc3['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x32bbd0=this['_parent'];
this['_muted']=_0x32bbd0['_muted'];
this['_loop']=_0x32bbd0['_loop'];
this['_volume']=_0x32bbd0['_volume'];
this['_rate']=_0x32bbd0['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x3cccc3['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x5121c2=this['_parent'];
_0x5121c2['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x5121c2['_sprite'])['length']&&(_0x5121c2['_sprite']={
'__default':[0x0,0x3e8*_0x5121c2['_duration']]
});
'loaded'!==_0x5121c2['_state']&&(_0x5121c2['_state']='loaded',_0x5121c2['_emit']('load'),_0x5121c2['_loadQueue']());
this['_node']['removeEventListener'](_0x3cccc3['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x342a89={

},_0x509acb=function(_0x13fe1e,_0x3d6fc4){
var _0x1b5784=function(){
_0x3d6fc4['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x214677=function(_0x32ae09){
_0x32ae09&&0x0<_0x3d6fc4['_sounds']['length']?(_0x342a89[_0x3d6fc4['_src']]=_0x32ae09,_0x3b446a(_0x3d6fc4,_0x32ae09)):_0x1b5784();

};
'undefined'!==typeof Promise&&0x1===_0x3cccc3['ctx']['decodeAudioData']['length']?_0x3cccc3['ctx']['decodeAudioData'](_0x13fe1e)['then'](_0x214677)['catch'](_0x1b5784):_0x3cccc3['ctx']['decodeAudioData'](_0x13fe1e,_0x214677,_0x1b5784);

},_0x3b446a=function(_0x3a24f5,_0x496a53){
_0x496a53&&!_0x3a24f5['_duration']&&(_0x3a24f5['_duration']=_0x496a53['duration']);
0x0===Object['keys'](_0x3a24f5['_sprite'])['length']&&(_0x3a24f5['_sprite']={
'__default':[0x0,0x3e8*_0x3a24f5['_duration']]
});
'loaded'!==_0x3a24f5['_state']&&(_0x3a24f5['_state']='loaded',_0x3a24f5['_emit']('load'),_0x3a24f5['_loadQueue']());

},_0x4d63ca=function(){
if(_0x3cccc3['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x3cccc3['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x3cccc3['ctx']=new webkitAudioContext():_0x3cccc3['usingWebAudio']=!0x1;

}catch(_0x3900cf){
_0x3cccc3['usingWebAudio']=!0x1;

}_0x3cccc3['ctx']||(_0x3cccc3['usingWebAudio']=!0x1);
var _0x567e05=/iP(hone|od|ad)/['test'](_0x3cccc3['_navigator']&&_0x3cccc3['_navigator']['platform']),_0x9e47b0=_0x3cccc3['_navigator']&&_0x3cccc3['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x9e47b0=_0x9e47b0?parseInt(_0x9e47b0[0x1],0xa):null;
if(_0x567e05&&_0x9e47b0&&0x9>_0x9e47b0&&(_0x567e05=/safari/['test'](_0x3cccc3['_navigator']&&_0x3cccc3['_navigator']['userAgent']['toLowerCase']()),_0x3cccc3['_navigator']&&_0x3cccc3['_navigator']['standalone']&&!_0x567e05||_0x3cccc3['_navigator']&&!_0x3cccc3['_navigator']['standalone']&&!_0x567e05))_0x3cccc3['usingWebAudio']=!0x1;
_0x3cccc3['usingWebAudio']&&(_0x3cccc3['masterGain']='undefined'===typeof _0x3cccc3['ctx']['createGain']?_0x3cccc3['ctx']['createGainNode']():_0x3cccc3['ctx']['createGain'](),_0x3cccc3['masterGain']['gain']['setValueAtTime'](_0x3cccc3['_muted']?0x0:0x1,_0x3cccc3['ctx']['currentTime']),_0x3cccc3['masterGain']['connect'](_0x3cccc3['ctx']['destination']));
_0x3cccc3['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x3cccc3,'Howl':_0x336df5
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x3cccc3,exports['Howl']=_0x336df5);
'undefined'!==typeof window?(window['HowlerGlobal']=_0x419a36,window['Howler']=_0x3cccc3,window['Howl']=_0x336df5,window['Sound']=_0x23805d):'undefined'!==typeof global&&(global['HowlerGlobal']=_0x419a36,global['Howler']=_0x3cccc3,global['Howl']=_0x336df5,global['Sound']=_0x23805d);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x501b0f){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x10d57c=this['_howls']['length']-0x1;
0x0<=_0x10d57c;
_0x10d57c--)this['_howls'][_0x10d57c]['stereo'](_0x501b0f);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x439f90,_0x1779ce,_0x20f280){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x1779ce='number'!==typeof _0x1779ce?this['_pos'][0x1]:_0x1779ce;
_0x20f280='number'!==typeof _0x20f280?this['_pos'][0x2]:_0x20f280;
if('number'===typeof _0x439f90)this['_pos']=[_0x439f90,_0x1779ce,_0x20f280],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x10a758,_0x545694,_0x3abff0,_0x577f44,_0x16c4ce,_0x1bd017){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x5d63f9=this['_orientation'];
_0x545694='number'!==typeof _0x545694?_0x5d63f9[0x1]:_0x545694;
_0x3abff0='number'!==typeof _0x3abff0?_0x5d63f9[0x2]:_0x3abff0;
_0x577f44='number'!==typeof _0x577f44?_0x5d63f9[0x3]:_0x577f44;
_0x16c4ce='number'!==typeof _0x16c4ce?_0x5d63f9[0x4]:_0x16c4ce;
_0x1bd017='number'!==typeof _0x1bd017?_0x5d63f9[0x5]:_0x1bd017;
if('number'===typeof _0x10a758)this['_orientation']=[_0x10a758,_0x545694,_0x3abff0,_0x577f44,_0x16c4ce,_0x1bd017],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x10a758,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x545694,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x3abff0,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x10a758,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x545694,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x3abff0,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x10a758,_0x545694,_0x3abff0,_0x577f44,_0x16c4ce,_0x1bd017);
else return _0x5d63f9;
return this;

};
var _0x332de8=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x4b8ffc){
this['_orientation']=_0x4b8ffc['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x4b8ffc['stereo']||null;
this['_pos']=_0x4b8ffc['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x4b8ffc['coneInnerAngle']?_0x4b8ffc['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x4b8ffc['coneOuterAngle']?_0x4b8ffc['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x4b8ffc['coneOuterGain']?_0x4b8ffc['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x4b8ffc['distanceModel']?_0x4b8ffc['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x4b8ffc['maxDistance']?_0x4b8ffc['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x4b8ffc['panningModel']?_0x4b8ffc['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x4b8ffc['refDistance']?_0x4b8ffc['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x4b8ffc['rolloffFactor']?_0x4b8ffc['rolloffFactor']:0x1
};
this['_onstereo']=_0x4b8ffc['onstereo']?[{
'fn':_0x4b8ffc['onstereo']
}]:[];
this['_onpos']=_0x4b8ffc['onpos']?[{
'fn':_0x4b8ffc['onpos']
}]:[];
this['_onorientation']=_0x4b8ffc['onorientation']?[{
'fn':_0x4b8ffc['onorientation']
}]:[];
return _0x332de8['call'](this,_0x4b8ffc);

};
Howl['prototype']['stereo']=function(_0x381c67,_0x3ce643){
var _0x3c7cfb=this;
if(!_0x3c7cfb['_webAudio'])return _0x3c7cfb;
if('loaded'!==_0x3c7cfb['_state'])return _0x3c7cfb['_queue']['push']({
'event':'stereo','action':function(){
_0x3c7cfb['stereo'](_0x381c67,_0x3ce643);

}
}),_0x3c7cfb;
var _0x491131='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x3ce643)if('number'===typeof _0x381c67)_0x3c7cfb['_stereo']=_0x381c67,_0x3c7cfb['_pos']=[_0x381c67,0x0,0x0];
else return _0x3c7cfb['_stereo'];
for(var _0x3476bf=_0x3c7cfb['_getSoundIds'](_0x3ce643),_0x1f7a0c=0x0;
_0x1f7a0c<_0x3476bf['length'];
_0x1f7a0c++){
var _0x473271=_0x3c7cfb['_soundById'](_0x3476bf[_0x1f7a0c]);
if(_0x473271)if('number'===typeof _0x381c67)_0x473271['_stereo']=_0x381c67,_0x473271['_pos']=[_0x381c67,0x0,0x0],_0x473271['_node']&&(_0x473271['_pannerAttr']['panningModel']='equalpower',(!_0x473271['_panner']||!_0x473271['_panner']['pan'])&&_0x486b11(_0x473271,_0x491131),'spatial'===_0x491131?'undefined'!==typeof _0x473271['_panner']['positionX']?(_0x473271['_panner']['positionX']['setValueAtTime'](_0x381c67,Howler['ctx']['currentTime']),_0x473271['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x473271['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x473271['_panner']['setPosition'](_0x381c67,0x0,0x0):_0x473271['_panner']['pan']['setValueAtTime'](_0x381c67,Howler['ctx']['currentTime'])),_0x3c7cfb['_emit']('stereo',_0x473271['_id']);
else return _0x473271['_stereo'];

}return _0x3c7cfb;

};
Howl['prototype']['pos']=function(_0x24b066,_0x525c6a,_0x483208,_0x46782a){
var _0x5e726b=this;
if(!_0x5e726b['_webAudio'])return _0x5e726b;
if('loaded'!==_0x5e726b['_state'])return _0x5e726b['_queue']['push']({
'event':'pos','action':function(){
_0x5e726b['pos'](_0x24b066,_0x525c6a,_0x483208,_0x46782a);

}
}),_0x5e726b;
_0x525c6a='number'!==typeof _0x525c6a?0x0:_0x525c6a;
_0x483208='number'!==typeof _0x483208?-0.5:_0x483208;
if('undefined'===typeof _0x46782a)if('number'===typeof _0x24b066)_0x5e726b['_pos']=[_0x24b066,_0x525c6a,_0x483208];
else return _0x5e726b['_pos'];
for(var _0x381039=_0x5e726b['_getSoundIds'](_0x46782a),_0x2ce541=0x0;
_0x2ce541<_0x381039['length'];
_0x2ce541++){
var _0xa26976=_0x5e726b['_soundById'](_0x381039[_0x2ce541]);
if(_0xa26976)if('number'===typeof _0x24b066)_0xa26976['_pos']=[_0x24b066,_0x525c6a,_0x483208],_0xa26976['_node']&&((!_0xa26976['_panner']||_0xa26976['_panner']['pan'])&&_0x486b11(_0xa26976,'spatial'),'undefined'!==typeof _0xa26976['_panner']['positionX']?(_0xa26976['_panner']['positionX']['setValueAtTime'](_0x24b066,Howler['ctx']['currentTime']),_0xa26976['_panner']['positionY']['setValueAtTime'](_0x525c6a,Howler['ctx']['currentTime']),_0xa26976['_panner']['positionZ']['setValueAtTime'](_0x483208,Howler['ctx']['currentTime'])):_0xa26976['_panner']['setPosition'](_0x24b066,_0x525c6a,_0x483208)),_0x5e726b['_emit']('pos',_0xa26976['_id']);
else return _0xa26976['_pos'];

}return _0x5e726b;

};
Howl['prototype']['orientation']=function(_0x1fea58,_0x108211,_0x496ca6,_0x16d3ff){
var _0x56d201=this;
if(!_0x56d201['_webAudio'])return _0x56d201;
if('loaded'!==_0x56d201['_state'])return _0x56d201['_queue']['push']({
'event':'orientation','action':function(){
_0x56d201['orientation'](_0x1fea58,_0x108211,_0x496ca6,_0x16d3ff);

}
}),_0x56d201;
_0x108211='number'!==typeof _0x108211?_0x56d201['_orientation'][0x1]:_0x108211;
_0x496ca6='number'!==typeof _0x496ca6?_0x56d201['_orientation'][0x2]:_0x496ca6;
if('undefined'===typeof _0x16d3ff)if('number'===typeof _0x1fea58)_0x56d201['_orientation']=[_0x1fea58,_0x108211,_0x496ca6];
else return _0x56d201['_orientation'];
for(var _0x35bc23=_0x56d201['_getSoundIds'](_0x16d3ff),_0x5d7f39=0x0;
_0x5d7f39<_0x35bc23['length'];
_0x5d7f39++){
var _0x32abd5=_0x56d201['_soundById'](_0x35bc23[_0x5d7f39]);
if(_0x32abd5)if('number'===typeof _0x1fea58)_0x32abd5['_orientation']=[_0x1fea58,_0x108211,_0x496ca6],_0x32abd5['_node']&&(_0x32abd5['_panner']||(_0x32abd5['_pos']||(_0x32abd5['_pos']=_0x56d201['_pos']||[0x0,0x0,-0.5]),_0x486b11(_0x32abd5,'spatial')),'undefined'!==typeof _0x32abd5['_panner']['orientationX']?(_0x32abd5['_panner']['orientationX']['setValueAtTime'](_0x1fea58,Howler['ctx']['currentTime']),_0x32abd5['_panner']['orientationY']['setValueAtTime'](_0x108211,Howler['ctx']['currentTime']),_0x32abd5['_panner']['orientationZ']['setValueAtTime'](_0x496ca6,Howler['ctx']['currentTime'])):_0x32abd5['_panner']['setOrientation'](_0x1fea58,_0x108211,_0x496ca6)),_0x56d201['_emit']('orientation',_0x32abd5['_id']);
else return _0x32abd5['_orientation'];

}return _0x56d201;

};
Howl['prototype']['pannerAttr']=function(){
var _0x40b108=arguments,_0xf6f3f9,_0x28635b;
if(!this['_webAudio'])return this;
if(0x0===_0x40b108['length'])return this['_pannerAttr'];
if(0x1===_0x40b108['length'])if('object'===typeof _0x40b108[0x0])_0xf6f3f9=_0x40b108[0x0],'undefined'===typeof _0x28635b&&(_0xf6f3f9['pannerAttr']||(_0xf6f3f9['pannerAttr']={
'coneInnerAngle':_0xf6f3f9['coneInnerAngle'],'coneOuterAngle':_0xf6f3f9['coneOuterAngle'],'coneOuterGain':_0xf6f3f9['coneOuterGain'],'distanceModel':_0xf6f3f9['distanceModel'],'maxDistance':_0xf6f3f9['maxDistance'],'refDistance':_0xf6f3f9['refDistance'],'rolloffFactor':_0xf6f3f9['rolloffFactor'],'panningModel':_0xf6f3f9['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0xf6f3f9['pannerAttr']['coneInnerAngle']?_0xf6f3f9['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0xf6f3f9['pannerAttr']['coneOuterAngle']?_0xf6f3f9['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0xf6f3f9['pannerAttr']['coneOuterGain']?_0xf6f3f9['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0xf6f3f9['pannerAttr']['distanceModel']?_0xf6f3f9['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0xf6f3f9['pannerAttr']['maxDistance']?_0xf6f3f9['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0xf6f3f9['pannerAttr']['refDistance']?_0xf6f3f9['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0xf6f3f9['pannerAttr']['rolloffFactor']?_0xf6f3f9['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0xf6f3f9['pannerAttr']['panningModel']?_0xf6f3f9['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x40b108=this['_soundById'](parseInt(_0x40b108[0x0],0xa)))?_0x40b108['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x40b108['length']&&(_0xf6f3f9=_0x40b108[0x0],_0x28635b=parseInt(_0x40b108[0x1],0xa));
_0x28635b=this['_getSoundIds'](_0x28635b);
for(var _0x3d9de8=0x0;
_0x3d9de8<_0x28635b['length'];
_0x3d9de8++)if(_0x40b108=this['_soundById'](_0x28635b[_0x3d9de8])){
var _0x4491a9=_0x40b108['_pannerAttr'],_0x4491a9={
'coneInnerAngle':'undefined'!==typeof _0xf6f3f9['coneInnerAngle']?_0xf6f3f9['coneInnerAngle']:_0x4491a9['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0xf6f3f9['coneOuterAngle']?_0xf6f3f9['coneOuterAngle']:_0x4491a9['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0xf6f3f9['coneOuterGain']?_0xf6f3f9['coneOuterGain']:_0x4491a9['coneOuterGain'],'distanceModel':'undefined'!==typeof _0xf6f3f9['distanceModel']?_0xf6f3f9['distanceModel']:_0x4491a9['distanceModel'],'maxDistance':'undefined'!==typeof _0xf6f3f9['maxDistance']?_0xf6f3f9['maxDistance']:_0x4491a9['maxDistance'],'refDistance':'undefined'!==typeof _0xf6f3f9['refDistance']?_0xf6f3f9['refDistance']:_0x4491a9['refDistance'],'rolloffFactor':'undefined'!==typeof _0xf6f3f9['rolloffFactor']?_0xf6f3f9['rolloffFactor']:_0x4491a9['rolloffFactor'],'panningModel':'undefined'!==typeof _0xf6f3f9['panningModel']?_0xf6f3f9['panningModel']:_0x4491a9['panningModel']
},_0x564027=_0x40b108['_panner'];
_0x564027?(_0x564027['coneInnerAngle']=_0x4491a9['coneInnerAngle'],_0x564027['coneOuterAngle']=_0x4491a9['coneOuterAngle'],_0x564027['coneOuterGain']=_0x4491a9['coneOuterGain'],_0x564027['distanceModel']=_0x4491a9['distanceModel'],_0x564027['maxDistance']=_0x4491a9['maxDistance'],_0x564027['refDistance']=_0x4491a9['refDistance'],_0x564027['rolloffFactor']=_0x4491a9['rolloffFactor'],_0x564027['panningModel']=_0x4491a9['panningModel']):(_0x40b108['_pos']||(_0x40b108['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x486b11(_0x40b108,'spatial'));

}return this;

};
var _0x414dc1=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x3d52cb=this['_parent'];
this['_orientation']=_0x3d52cb['_orientation'];
this['_stereo']=_0x3d52cb['_stereo'];
this['_pos']=_0x3d52cb['_pos'];
this['_pannerAttr']=_0x3d52cb['_pannerAttr'];
_0x414dc1['call'](this);
this['_stereo']?_0x3d52cb['stereo'](this['_stereo']):this['_pos']&&_0x3d52cb['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x3cfc62=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x267e09=this['_parent'];
this['_orientation']=_0x267e09['_orientation'];
this['_stereo']=_0x267e09['_stereo'];
this['_pos']=_0x267e09['_pos'];
this['_pannerAttr']=_0x267e09['_pannerAttr'];
this['_stereo']?_0x267e09['stereo'](this['_stereo']):this['_pos']?_0x267e09['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x267e09['_refreshBuffer'](this));
return _0x3cfc62['call'](this);

};
var _0x486b11=function(_0x282360,_0x1d9a38){
'spatial'===(_0x1d9a38||'spatial')?(_0x282360['_panner']=Howler['ctx']['createPanner'](),_0x282360['_panner']['coneInnerAngle']=_0x282360['_pannerAttr']['coneInnerAngle'],_0x282360['_panner']['coneOuterAngle']=_0x282360['_pannerAttr']['coneOuterAngle'],_0x282360['_panner']['coneOuterGain']=_0x282360['_pannerAttr']['coneOuterGain'],_0x282360['_panner']['distanceModel']=_0x282360['_pannerAttr']['distanceModel'],_0x282360['_panner']['maxDistance']=_0x282360['_pannerAttr']['maxDistance'],_0x282360['_panner']['refDistance']=_0x282360['_pannerAttr']['refDistance'],_0x282360['_panner']['rolloffFactor']=_0x282360['_pannerAttr']['rolloffFactor'],_0x282360['_panner']['panningModel']=_0x282360['_pannerAttr']['panningModel'],'undefined'!==typeof _0x282360['_panner']['positionX']?(_0x282360['_panner']['positionX']['setValueAtTime'](_0x282360['_pos'][0x0],Howler['ctx']['currentTime']),_0x282360['_panner']['positionY']['setValueAtTime'](_0x282360['_pos'][0x1],Howler['ctx']['currentTime']),_0x282360['_panner']['positionZ']['setValueAtTime'](_0x282360['_pos'][0x2],Howler['ctx']['currentTime'])):_0x282360['_panner']['setPosition'](_0x282360['_pos'][0x0],_0x282360['_pos'][0x1],_0x282360['_pos'][0x2]),'undefined'!==typeof _0x282360['_panner']['orientationX']?(_0x282360['_panner']['orientationX']['setValueAtTime'](_0x282360['_orientation'][0x0],Howler['ctx']['currentTime']),_0x282360['_panner']['orientationY']['setValueAtTime'](_0x282360['_orientation'][0x1],Howler['ctx']['currentTime']),_0x282360['_panner']['orientationZ']['setValueAtTime'](_0x282360['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x282360['_panner']['setOrientation'](_0x282360['_orientation'][0x0],_0x282360['_orientation'][0x1],_0x282360['_orientation'][0x2])):(_0x282360['_panner']=Howler['ctx']['createStereoPanner'](),_0x282360['_panner']['pan']['setValueAtTime'](_0x282360['_stereo'],Howler['ctx']['currentTime']));
_0x282360['_panner']['connect'](_0x282360['_node']);
_0x282360['_paused']||_0x282360['_parent']['pause'](_0x282360['_id'],!0x0)['play'](_0x282360['_id'],!0x0);

};

}());
!function(_0x380f24,_0x1fe584){
'object'==typeof exports&&'undefined'!=typeof module?_0x1fe584():'function'==typeof define&&define['amd']?define(_0x1fe584):_0x1fe584();

}(0x0,function(){
function _0x3299cd(_0x4d9a44){
var _0x153b6b=this['constructor'];
return this['then'](function(_0xc0e446){
return _0x153b6b['resolve'](_0x4d9a44())['then'](function(){
return _0xc0e446;

});

},function(_0x8a530b){
return _0x153b6b['resolve'](_0x4d9a44())['then'](function(){
return _0x153b6b['reject'](_0x8a530b);

});

});

}function _0x425b0e(){

}function _0x3e2172(_0x2675f9){
if(!(this instanceof _0x3e2172))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x2675f9)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x3c56aa(_0x2675f9,this);

}function _0x33110d(_0x3731b0,_0x31ad6f){
for(;
0x3===_0x3731b0['_state'];
)_0x3731b0=_0x3731b0['_value'];
0x0!==_0x3731b0['_state']?(_0x3731b0['_handled']=!0x0,_0x3e2172['_immediateFn'](function(){
var _0x232629=0x1===_0x3731b0['_state']?_0x31ad6f['onFulfilled']:_0x31ad6f['onRejected'];
if(null!==_0x232629){
var _0x4e13fe;
try{
_0x4e13fe=_0x232629(_0x3731b0['_value']);

}catch(_0x38beb6){
return void _0x1ad3b6(_0x31ad6f['promise'],_0x38beb6);

}_0x2f7690(_0x31ad6f['promise'],_0x4e13fe);

}else(0x1===_0x3731b0['_state']?_0x2f7690:_0x1ad3b6)(_0x31ad6f['promise'],_0x3731b0['_value']);

})):_0x3731b0['_deferreds']['push'](_0x31ad6f);

}function _0x2f7690(_0x5479d1,_0x92878d){
try{
if(_0x92878d===_0x5479d1)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x92878d&&('object'==typeof _0x92878d||'function'==typeof _0x92878d)){
var _0x26b9f6=_0x92878d['then'];
if(_0x92878d instanceof _0x3e2172)return _0x5479d1['_state']=0x3,_0x5479d1['_value']=_0x92878d,void _0x51ebcb(_0x5479d1);
if('function'==typeof _0x26b9f6)return void _0x3c56aa(function(){
_0x26b9f6['apply'](_0x92878d,arguments);

},_0x5479d1);

}_0x5479d1['_state']=0x1;
_0x5479d1['_value']=_0x92878d;
_0x51ebcb(_0x5479d1);

}catch(_0x58a29f){
_0x1ad3b6(_0x5479d1,_0x58a29f);

}
}function _0x1ad3b6(_0x3ea83f,_0x276532){
_0x3ea83f['_state']=0x2;
_0x3ea83f['_value']=_0x276532;
_0x51ebcb(_0x3ea83f);

}function _0x51ebcb(_0x195a87){
0x2===_0x195a87['_state']&&0x0===_0x195a87['_deferreds']['length']&&_0x3e2172['_immediateFn'](function(){
_0x195a87['_handled']||_0x3e2172['_unhandledRejectionFn'](_0x195a87['_value']);

});
for(var _0x5e8cd1=0x0,_0x610757=_0x195a87['_deferreds']['length'];
_0x610757>_0x5e8cd1;
_0x5e8cd1++)_0x33110d(_0x195a87,_0x195a87['_deferreds'][_0x5e8cd1]);
_0x195a87['_deferreds']=null;

}function _0x3c56aa(_0x27a1dd,_0x536e7b){
var _0x421915=!0x1;
try{
_0x27a1dd(function(_0x20c518){
_0x421915||(_0x421915=!0x0,_0x2f7690(_0x536e7b,_0x20c518));

},function(_0x1818ee){
_0x421915||(_0x421915=!0x0,_0x1ad3b6(_0x536e7b,_0x1818ee));

});

}catch(_0x4be313){
_0x421915||(_0x421915=!0x0,_0x1ad3b6(_0x536e7b,_0x4be313));

}
}var _0x1026bd=setTimeout;
_0x3e2172['prototype']['catch']=function(_0x2e80be){
return this['then'](null,_0x2e80be);

};
_0x3e2172['prototype']['then']=function(_0x5a1b46,_0x5a9ecd){
var _0x5c3208=new this['constructor'](_0x425b0e);
return _0x33110d(this,new function(_0x4a8597,_0x4861e0,_0x58c495){
this['onFulfilled']='function'==typeof _0x4a8597?_0x4a8597:null;
this['onRejected']='function'==typeof _0x4861e0?_0x4861e0:null;
this['promise']=_0x58c495;

}(_0x5a1b46,_0x5a9ecd,_0x5c3208)),_0x5c3208;

};
_0x3e2172['prototype']['finally']=_0x3299cd;
_0x3e2172['all']=function(_0xb426d4){
return new _0x3e2172(function(_0x57db11,_0x137b36){
function _0x1c04a0(_0xd07a69,_0x1c78ae){
try{
if(_0x1c78ae&&('object'==typeof _0x1c78ae||'function'==typeof _0x1c78ae)){
var _0x2b5dee=_0x1c78ae['then'];
if('function'==typeof _0x2b5dee)return void _0x2b5dee['call'](_0x1c78ae,function(_0x2c4200){
_0x1c04a0(_0xd07a69,_0x2c4200);

},_0x137b36);

}_0x3f6cde[_0xd07a69]=_0x1c78ae;
0x0==--_0x3bdc37&&_0x57db11(_0x3f6cde);

}catch(_0x23eba0){
_0x137b36(_0x23eba0);

}
}if(!_0xb426d4||'undefined'==typeof _0xb426d4['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x3f6cde=Array['prototype']['slice']['call'](_0xb426d4);
if(0x0===_0x3f6cde['length'])return _0x57db11([]);
for(var _0x3bdc37=_0x3f6cde['length'],_0xd6563c=0x0;
_0x3f6cde['length']>_0xd6563c;
_0xd6563c++)_0x1c04a0(_0xd6563c,_0x3f6cde[_0xd6563c]);

});

};
_0x3e2172['resolve']=function(_0x3af067){
return _0x3af067&&'object'==typeof _0x3af067&&_0x3af067['constructor']===_0x3e2172?_0x3af067:new _0x3e2172(function(_0x59bea6){
_0x59bea6(_0x3af067);

});

};
_0x3e2172['reject']=function(_0x23a4f4){
return new _0x3e2172(function(_0x44e445,_0x5b9114){
_0x5b9114(_0x23a4f4);

});

};
_0x3e2172['race']=function(_0x26400d){
return new _0x3e2172(function(_0x237f50,_0xc95ccd){
for(var _0x3fd27e=0x0,_0x538bdb=_0x26400d['length'];
_0x538bdb>_0x3fd27e;
_0x3fd27e++)_0x26400d[_0x3fd27e]['then'](_0x237f50,_0xc95ccd);

});

};
_0x3e2172['_immediateFn']='function'==typeof setImmediate&&function(_0x2a7aab){
setImmediate(_0x2a7aab);

}||function(_0x2b4e4b){
_0x1026bd(_0x2b4e4b,0x0);

};
_0x3e2172['_unhandledRejectionFn']=function(_0x3d8008){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x3d8008);

};
var _0x1d7791=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x1d7791?_0x1d7791['Promise']['prototype']['finally']||(_0x1d7791['Promise']['prototype']['finally']=_0x3299cd):_0x1d7791['Promise']=_0x3e2172;

});
(function(){
function _0x5214cd(_0x55d155,_0x4b2e69){
document['addEventListener']?_0x55d155['addEventListener']('scroll',_0x4b2e69,!0x1):_0x55d155['attachEvent']('scroll',_0x4b2e69);

}function _0x8f7156(_0x5d9a45){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x5d9a45));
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

}function _0x20843a(_0x34cfcd,_0x339e84){
_0x34cfcd['a']['style']['cssText']='max-width:none;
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
font:'+_0x339e84+';
';

}function _0x374f61(_0x1ba48f){
var _0x20e108=_0x1ba48f['a']['offsetWidth'],_0x4e11c1=_0x20e108+0x64;
_0x1ba48f['f']['style']['width']=_0x4e11c1+'px';
_0x1ba48f['c']['scrollLeft']=_0x4e11c1;
_0x1ba48f['b']['scrollLeft']=_0x1ba48f['b']['scrollWidth']+0x64;
return _0x1ba48f['g']!==_0x20e108?(_0x1ba48f['g']=_0x20e108,!0x0):!0x1;

}function _0x1504d0(_0x48c9ca,_0x3df938){
function _0x32b122(){
var _0x3ec981=_0x3e2425;
_0x374f61(_0x3ec981)&&_0x3ec981['a']['parentNode']&&_0x3df938(_0x3ec981['g']);

}var _0x3e2425=_0x48c9ca;
_0x5214cd(_0x48c9ca['b'],_0x32b122);
_0x5214cd(_0x48c9ca['c'],_0x32b122);
_0x374f61(_0x48c9ca);

}function _0x3bc6ae(_0x4e305f,_0x2c9d53){
var _0xf2182a=_0x2c9d53||{

};
this['family']=_0x4e305f;
this['style']=_0xf2182a['style']||'normal';
this['weight']=_0xf2182a['weight']||'normal';
this['stretch']=_0xf2182a['stretch']||'normal';

}function _0x483014(){
null===_0x531bdb&&(_0x531bdb=!!document['fonts']);
return _0x531bdb;

}function _0xdfebac(){
if(null===_0x4c32c8){
var _0x3079ae=document['createElement']('div');
try{
_0x3079ae['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x1eeb89){

}_0x4c32c8=''!==_0x3079ae['style']['font'];

}return _0x4c32c8;

}function _0x190bc5(_0x4db633,_0x112940){
return[_0x4db633['style'],_0x4db633['weight'],_0xdfebac()?_0x4db633['stretch']:'','100px',_0x112940]['join']('\x20');

}var _0x29b19f=null,_0x3bbe66=null,_0x4c32c8=null,_0x531bdb=null;
_0x3bc6ae['prototype']['load']=function(_0x45181a,_0x3764bd){
var _0x264af6=this,_0x11b7a9=_0x45181a||'BESbswy',_0x10571e=0x0,_0x58fb4a=_0x3764bd||0xbb8,_0x19d7eb=new Date()['getTime']();
return new Promise(function(_0x20d51a,_0x28ece1){
var _0x5593d3;
if(_0x5593d3=_0x483014())null===_0x3bbe66&&(_0x483014()&&/Apple/['test'](window['navigator']['vendor'])?(_0x5593d3=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x3bbe66=!!_0x5593d3&&0x25b>parseInt(_0x5593d3[0x1],0xa)):_0x3bbe66=!0x1),_0x5593d3=!_0x3bbe66;
if(_0x5593d3){
_0x5593d3=new Promise(function(_0x5ad730,_0x5e1e00){
function _0x9161e4(){
new Date()['getTime']()-_0x19d7eb>=_0x58fb4a?_0x5e1e00(Error(''+_0x58fb4a+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x190bc5(_0x264af6,'\x22'+_0x264af6['family']+'\x22'),_0x11b7a9)['then'](function(_0x1bf565){
0x1<=_0x1bf565['length']?_0x5ad730():setTimeout(_0x9161e4,0x19);

},_0x5e1e00);

}_0x9161e4();

});
var _0xd62d94=new Promise(function(_0xd0e9c8,_0x29c8e4){
_0x10571e=setTimeout(function(){
_0x29c8e4(Error(''+_0x58fb4a+'ms\x20timeout\x20exceeded'));

},_0x58fb4a);

});
Promise['race']([_0xd62d94,_0x5593d3])['then'](function(){
clearTimeout(_0x10571e);
_0x20d51a(_0x264af6);

},_0x28ece1);

}else{
var _0x7b8c49=function(){
function _0x2b4620(){
var _0x21d0b7;
if(_0x21d0b7=-0x1!=_0xf75a53&&-0x1!=_0x30429b||-0x1!=_0xf75a53&&-0x1!=_0x1bd837||-0x1!=_0x30429b&&-0x1!=_0x1bd837)(_0x21d0b7=_0xf75a53!=_0x30429b&&_0xf75a53!=_0x1bd837&&_0x30429b!=_0x1bd837)||(null===_0x29b19f&&(_0x21d0b7=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x29b19f=!!_0x21d0b7&&(0x218>parseInt(_0x21d0b7[0x1],0xa)||0x218===parseInt(_0x21d0b7[0x1],0xa)&&0xb>=parseInt(_0x21d0b7[0x2],0xa))),_0x21d0b7=_0x29b19f&&(_0xf75a53==_0x381362&&_0x30429b==_0x381362&&_0x1bd837==_0x381362||_0xf75a53==_0x4ce8d9&&_0x30429b==_0x4ce8d9&&_0x1bd837==_0x4ce8d9||_0xf75a53==_0x5e247c&&_0x30429b==_0x5e247c&&_0x1bd837==_0x5e247c)),_0x21d0b7=!_0x21d0b7;
_0x21d0b7&&(_0x98c2fe['parentNode']&&_0x98c2fe['parentNode']['removeChild'](_0x98c2fe),clearTimeout(_0x10571e),_0x20d51a(_0x264af6));

}function _0x35d8c3(){
if(new Date()['getTime']()-_0x19d7eb>=_0x58fb4a)_0x98c2fe['parentNode']&&_0x98c2fe['parentNode']['removeChild'](_0x98c2fe),_0x28ece1(Error(''+_0x58fb4a+'ms\x20timeout\x20exceeded'));
else{
var _0x2af48b=document['hidden'];
if(!0x0===_0x2af48b||void 0x0===_0x2af48b)_0xf75a53=_0x32eaab['a']['offsetWidth'],_0x30429b=_0x4f0f62['a']['offsetWidth'],_0x1bd837=_0x29e9a7['a']['offsetWidth'],_0x2b4620();
_0x10571e=setTimeout(_0x35d8c3,0x32);

}
}var _0x32eaab=new _0x8f7156(_0x11b7a9),_0x4f0f62=new _0x8f7156(_0x11b7a9),_0x29e9a7=new _0x8f7156(_0x11b7a9),_0xf75a53=-0x1,_0x30429b=-0x1,_0x1bd837=-0x1,_0x381362=-0x1,_0x4ce8d9=-0x1,_0x5e247c=-0x1,_0x98c2fe=document['createElement']('div');
_0x98c2fe['dir']='ltr';
_0x20843a(_0x32eaab,_0x190bc5(_0x264af6,'sans-serif'));
_0x20843a(_0x4f0f62,_0x190bc5(_0x264af6,'serif'));
_0x20843a(_0x29e9a7,_0x190bc5(_0x264af6,'monospace'));
_0x98c2fe['appendChild'](_0x32eaab['a']);
_0x98c2fe['appendChild'](_0x4f0f62['a']);
_0x98c2fe['appendChild'](_0x29e9a7['a']);
document['body']['appendChild'](_0x98c2fe);
_0x381362=_0x32eaab['a']['offsetWidth'];
_0x4ce8d9=_0x4f0f62['a']['offsetWidth'];
_0x5e247c=_0x29e9a7['a']['offsetWidth'];
_0x35d8c3();
_0x1504d0(_0x32eaab,function(_0x4ec273){
_0xf75a53=_0x4ec273;
_0x2b4620();

});
_0x20843a(_0x32eaab,_0x190bc5(_0x264af6,'\x22'+_0x264af6['family']+'\x22,sans-serif'));
_0x1504d0(_0x4f0f62,function(_0x3a5cdf){
_0x30429b=_0x3a5cdf;
_0x2b4620();

});
_0x20843a(_0x4f0f62,_0x190bc5(_0x264af6,'\x22'+_0x264af6['family']+'\x22,serif'));
_0x1504d0(_0x29e9a7,function(_0x480a20){
_0x1bd837=_0x480a20;
_0x2b4620();

});
_0x20843a(_0x29e9a7,_0x190bc5(_0x264af6,'\x22'+_0x264af6['family']+'\x22,monospace'));

};
document['body']?_0x7b8c49():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x558a8e(){
document['removeEventListener']('DOMContentLoaded',_0x558a8e);
_0x7b8c49();

}):document['attachEvent']('onreadystatechange',function _0x375265(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x375265),_0x7b8c49();

});

}
});

};
'object'===typeof module?module['exports']=_0x3bc6ae:(window['FontFaceObserver']=_0x3bc6ae,window['FontFaceObserver']['prototype']['load']=_0x3bc6ae['prototype']['load']);

}());
(function(_0x234076){
Number['prototype']['map']=function(_0x21f75f,_0x5aa12b,_0x10ad27,_0x25eec4){
return _0x10ad27+(_0x25eec4-_0x10ad27)*((this-_0x21f75f)/(_0x5aa12b-_0x21f75f));

};
Number['prototype']['limit']=function(_0x4482a7,_0xc14a51){
return Math['min'](_0xc14a51,Math['max'](_0x4482a7,this));

};
Number['prototype']['round']=function(_0x1403c0){
_0x1403c0=Math['pow'](0xa,_0x1403c0||0x0);
return Math['round'](this*_0x1403c0)/_0x1403c0;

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
Array['prototype']['erase']=function(_0x34fd50){
for(var _0x5ce473=this['length'];
_0x5ce473--;
)this[_0x5ce473]===_0x34fd50&&this['splice'](_0x5ce473,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x3b9995){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x11364b=Array['prototype']['slice']['call'](arguments,0x1),_0xfaaf8b=this,_0x2b8f36=function(){

},_0x24b3fa=function(){
return _0xfaaf8b['apply'](this instanceof _0x2b8f36&&_0x3b9995?this:_0x3b9995,_0x11364b['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x2b8f36['prototype']=this['prototype'];
_0x24b3fa['prototype']=new _0x2b8f36();
return _0x24b3fa;

};
_0x234076['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x234076,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x234076['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x3ae1d0){
return'#'==_0x3ae1d0['charAt'](0x0)?document['getElementById'](_0x3ae1d0['substr'](0x1)):document['getElementsByTagName'](_0x3ae1d0);

},'$new':function(_0x1d3f91){
return document['createElement'](_0x1d3f91);

},'copy':function(_0x3c18e4){
if(!_0x3c18e4||'object'!=typeof _0x3c18e4||_0x3c18e4 instanceof HTMLElement||_0x3c18e4 instanceof ig['Class'])return _0x3c18e4;
if(_0x3c18e4 instanceof Array)for(var _0xa75463=[],_0x6b522d=0x0,_0x186771=_0x3c18e4['length'];
_0x6b522d<_0x186771;
_0x6b522d++)_0xa75463[_0x6b522d]=ig['copy'](_0x3c18e4[_0x6b522d]);
else for(_0x6b522d in(_0xa75463={

},_0x3c18e4))_0xa75463[_0x6b522d]=ig['copy'](_0x3c18e4[_0x6b522d]);
return _0xa75463;

},'merge':function(_0x159494,_0x58d139){
for(var _0x405f20 in _0x58d139){
var _0x4b835f=_0x58d139[_0x405f20];
if('object'!=typeof _0x4b835f||_0x4b835f instanceof HTMLElement||_0x4b835f instanceof ig['Class']||null===_0x4b835f)_0x159494[_0x405f20]=_0x4b835f;
else{
if(!_0x159494[_0x405f20]||'object'!=typeof _0x159494[_0x405f20])_0x159494[_0x405f20]=_0x4b835f instanceof Array?[]:{

};
ig['merge'](_0x159494[_0x405f20],_0x4b835f);

}
}return _0x159494;

},'ksort':function(_0x5bc063){
if(!_0x5bc063||'object'!=typeof _0x5bc063)return[];
var _0x48434f=[],_0xf3dd4c=[],_0x332602;
for(_0x332602 in _0x5bc063)_0x48434f['push'](_0x332602);
_0x48434f['sort']();
for(_0x332602=0x0;
_0x332602<_0x48434f['length'];
_0x332602++)_0xf3dd4c['push'](_0x5bc063[_0x48434f[_0x332602]]);
return _0xf3dd4c;

},'setVendorAttribute':function(_0x47ffe3,_0x4545a8,_0x9e614c){
var _0x415567=_0x4545a8['charAt'](0x0)['toUpperCase']()+_0x4545a8['substr'](0x1);
_0x47ffe3[_0x4545a8]='undefined'!==typeof _0x47ffe3['imageSmoothingEnabled']?_0x47ffe3['ms'+_0x415567]=_0x47ffe3['moz'+_0x415567]=_0x47ffe3['o'+_0x415567]=_0x9e614c:_0x47ffe3['ms'+_0x415567]=_0x47ffe3['moz'+_0x415567]=_0x47ffe3['webkit'+_0x415567]=_0x47ffe3['o'+_0x415567]=_0x9e614c;

},'getVendorAttribute':function(_0x362f51,_0x996f1f){
var _0x2de42e=_0x996f1f['charAt'](0x0)['toUpperCase']()+_0x996f1f['substr'](0x1);
return'undefined'!==typeof _0x362f51['imageSmoothingEnabled']?_0x362f51[_0x996f1f]||_0x362f51['ms'+_0x2de42e]||_0x362f51['moz'+_0x2de42e]||_0x362f51['o'+_0x2de42e]:_0x362f51[_0x996f1f]||_0x362f51['ms'+_0x2de42e]||_0x362f51['moz'+_0x2de42e]||_0x362f51['webkit'+_0x2de42e]||_0x362f51['o'+_0x2de42e];

},'normalizeVendorAttribute':function(_0x418935,_0x24fce5){
var _0x2eb59c=ig['getVendorAttribute'](_0x418935,_0x24fce5);
!_0x418935[_0x24fce5]&&_0x2eb59c&&(_0x418935[_0x24fce5]=_0x2eb59c);

},'getImagePixels':function(_0x5a8ad9,_0x25585,_0x553482,_0x101e08,_0xe028b8){
var _0x3d41fa=ig['$new']('canvas');
_0x3d41fa['width']=_0x5a8ad9['width'];
_0x3d41fa['height']=_0x5a8ad9['height'];
var _0x1a9fa4=_0x3d41fa['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x3d41fa,_0x1a9fa4);
var _0x278fe8=ig['getVendorAttribute'](_0x1a9fa4,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x1a9fa4,'getImageDataHD');
var _0x5db688=_0x5a8ad9['width']/_0x278fe8,_0x5e9d61=_0x5a8ad9['height']/_0x278fe8;
_0x3d41fa['width']=Math['ceil'](_0x5db688);
_0x3d41fa['height']=Math['ceil'](_0x5e9d61);
_0x1a9fa4['drawImage'](_0x5a8ad9,0x0,0x0,_0x5db688,_0x5e9d61);
return 0x1===_0x278fe8?_0x1a9fa4['getImageData'](_0x25585,_0x553482,_0x101e08,_0xe028b8):_0x1a9fa4['getImageDataHD'](_0x25585,_0x553482,_0x101e08,_0xe028b8);

},'module':function(_0x458009){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x458009]&&ig['modules'][_0x458009]['body'])throw'Module\x20\x27'+_0x458009+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x458009,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x458009]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x521be9){
ig['_current']['body']=_0x521be9;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x1f5f75){
ig['resources']['push'](_0x1f5f75);

},'setNocache':function(_0x11c644){
ig['nocache']=_0x11c644?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x1097f7,_0xddefda){
ig['modules'][_0x1097f7]={
'name':_0x1097f7,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x4801e7=ig['prefix']+ig['lib']+_0x1097f7['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x4dd3b4=ig['$new']('script');
_0x4dd3b4['type']='text/javascript';
_0x4dd3b4['src']=_0x4801e7;
_0x4dd3b4['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x4dd3b4['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x1097f7+'\x20at\x20'+_0x4801e7+'\x20required\x20from\x20'+_0xddefda;

};
ig['$']('head')[0x0]['appendChild'](_0x4dd3b4);

},'_execModules':function(){
for(var _0x44ffab=!0x1,_0x123086=0x0;
_0x123086<ig['_loadQueue']['length'];
_0x123086++){
for(var _0x1e4ded=ig['_loadQueue'][_0x123086],_0x3242e4=!0x0,_0x16041d=0x0;
_0x16041d<_0x1e4ded['requires']['length'];
_0x16041d++){
var _0x46e991=_0x1e4ded['requires'][_0x16041d];
ig['modules'][_0x46e991]?ig['modules'][_0x46e991]['loaded']||(_0x3242e4=!0x1):(_0x3242e4=!0x1,ig['_loadScript'](_0x46e991,_0x1e4ded['name']));

}_0x3242e4&&_0x1e4ded['body']&&(ig['_loadQueue']['splice'](_0x123086,0x1),_0x1e4ded['loaded']=!0x0,_0x1e4ded['body'](),_0x44ffab=!0x0,_0x123086--);

}if(_0x44ffab)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x44ffab=[];
for(_0x123086=0x0;
_0x123086<ig['_loadQueue']['length'];
_0x123086++){
_0x3242e4=[];
_0x46e991=ig['_loadQueue'][_0x123086]['requires'];
for(_0x16041d=0x0;
_0x16041d<_0x46e991['length'];
_0x16041d++)_0x1e4ded=ig['modules'][_0x46e991[_0x16041d]],(!_0x1e4ded||!_0x1e4ded['loaded'])&&_0x3242e4['push'](_0x46e991[_0x16041d]);
_0x44ffab['push'](ig['_loadQueue'][_0x123086]['name']+'\x20(requires:\x20'+_0x3242e4['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x44ffab['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x234076['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x234076['innerWidth'],'height':_0x234076['innerHeight']
};
ig['ua']['screen']={
'width':_0x234076['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x234076['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x234076||_0x234076['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x234076['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x234076,'requestAnimationFrame');
if(_0x234076['requestAnimationFrame']){
var _0x3cef9b=0x1,_0x256039={

};
_0x234076['ig']['setAnimation']=function(_0x509a5b,_0x15c121){
var _0x500ff7=_0x3cef9b++;
_0x256039[_0x500ff7]=!0x0;
var _0x531b0b=function(){
_0x256039[_0x500ff7]&&(_0x234076['requestAnimationFrame'](_0x531b0b,_0x15c121),_0x509a5b());

};
_0x234076['requestAnimationFrame'](_0x531b0b,_0x15c121);
return _0x500ff7;

};
_0x234076['ig']['clearAnimation']=function(_0x4d6a74){
delete _0x256039[_0x4d6a74];

};

}else _0x234076['ig']['setAnimation']=function(_0x3df66e){
return _0x234076['setInterval'](_0x3df66e,0x3e8/0x3c);

},_0x234076['ig']['clearAnimation']=function(_0x12b4c7){
_0x234076['clearInterval'](_0x12b4c7);

};
var _0x888ddf=!0x1,_0xf5d4e4=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x3d5ace=0x0;
_0x234076['ig']['Class']=function(){

};
var _0x269e7c=function(_0x3974ae){
var _0x2cbea5=this['prototype'],_0x36e1c4={

},_0xd2be0;
for(_0xd2be0 in _0x3974ae)'function'==typeof _0x3974ae[_0xd2be0]&&'function'==typeof _0x2cbea5[_0xd2be0]&&_0xf5d4e4['test'](_0x3974ae[_0xd2be0])?(_0x36e1c4[_0xd2be0]=_0x2cbea5[_0xd2be0],_0x2cbea5[_0xd2be0]=function(_0x2e8d69,_0x3d337e){
return function(){
var _0x31870b=this['parent'];
this['parent']=_0x36e1c4[_0x2e8d69];
var _0x5b33da=_0x3d337e['apply'](this,arguments);
this['parent']=_0x31870b;
return _0x5b33da;

};

}(_0xd2be0,_0x3974ae[_0xd2be0])):_0x2cbea5[_0xd2be0]=_0x3974ae[_0xd2be0];

};
_0x234076['ig']['Class']['extend']=function(_0x575d17){
function _0xf3297c(){
if(!_0x888ddf){
if(this['staticInstantiate']){
var _0x1b968a=this['staticInstantiate']['apply'](this,arguments);
if(_0x1b968a)return _0x1b968a;

}for(var _0x1021d3 in this)'object'==typeof this[_0x1021d3]&&(this[_0x1021d3]=ig['copy'](this[_0x1021d3]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x408d35=this['prototype'];
_0x888ddf=!0x0;
var _0x45175c=new this();
_0x888ddf=!0x1;
for(var _0xb83281 in _0x575d17)_0x45175c[_0xb83281]='function'==typeof _0x575d17[_0xb83281]&&'function'==typeof _0x408d35[_0xb83281]&&_0xf5d4e4['test'](_0x575d17[_0xb83281])?function(_0x49185d,_0x21eace){
return function(){
var _0x4a0019=this['parent'];
this['parent']=_0x408d35[_0x49185d];
var _0x42a930=_0x21eace['apply'](this,arguments);
this['parent']=_0x4a0019;
return _0x42a930;

};

}(_0xb83281,_0x575d17[_0xb83281]):_0x575d17[_0xb83281];
_0xf3297c['prototype']=_0x45175c;
_0xf3297c['prototype']['constructor']=_0xf3297c;
_0xf3297c['extend']=_0x234076['ig']['Class']['extend'];
_0xf3297c['inject']=_0x269e7c;
_0xf3297c['classId']=_0x45175c['classId']=++_0x3d5ace;
return _0xf3297c;

};
_0x234076['ImpactMixin']&&ig['merge'](ig,_0x234076['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x598090){
return ig['Image']['cache'][_0x598090]||null;

},'init':function(_0x57ea5d){
this['path']=_0x57ea5d;
this['load']();

},'load':function(_0x2a7571){
this['loaded']?_0x2a7571&&_0x2a7571(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x2a7571||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x2849ee){
var _0x26344d=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x473096=this['width']*_0x2849ee,_0x5c1a15=this['height']*_0x2849ee,_0x79206a=ig['$new']('canvas');
_0x79206a['width']=_0x473096;
_0x79206a['height']=_0x5c1a15;
for(var _0x53c032=_0x79206a['getContext']('2d'),_0x574bfa=_0x53c032['getImageData'](0x0,0x0,_0x473096,_0x5c1a15),_0x506203=0x0;
_0x506203<_0x5c1a15;
_0x506203++)for(var _0x5837d0=0x0;
_0x5837d0<_0x473096;
_0x5837d0++){
var _0x5d6829=0x4*(Math['floor'](_0x506203/_0x2849ee)*this['width']+Math['floor'](_0x5837d0/_0x2849ee)),_0x597457=0x4*(_0x506203*_0x473096+_0x5837d0);
_0x574bfa['data'][_0x597457]=_0x26344d['data'][_0x5d6829];
_0x574bfa['data'][_0x597457+0x1]=_0x26344d['data'][_0x5d6829+0x1];
_0x574bfa['data'][_0x597457+0x2]=_0x26344d['data'][_0x5d6829+0x2];
_0x574bfa['data'][_0x597457+0x3]=_0x26344d['data'][_0x5d6829+0x3];

}_0x53c032['putImageData'](_0x574bfa,0x0,0x0);
this['data']=_0x79206a;

},'draw':function(_0xa591c1,_0x1e335a,_0x40537d,_0x2cab3d,_0x2de5c2,_0x198d2b){
if(this['loaded']){
var _0xc1d1e7=ig['system']['scale'];
_0x2de5c2=(_0x2de5c2?_0x2de5c2:this['width'])*_0xc1d1e7;
_0x198d2b=(_0x198d2b?_0x198d2b:this['height'])*_0xc1d1e7;
ig['system']['context']['drawImage'](this['data'],_0x40537d?_0x40537d*_0xc1d1e7:0x0,_0x2cab3d?_0x2cab3d*_0xc1d1e7:0x0,_0x2de5c2,_0x198d2b,ig['system']['getDrawPos'](_0xa591c1),ig['system']['getDrawPos'](_0x1e335a),_0x2de5c2,_0x198d2b);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x261748,_0x38d374,_0x1951ce,_0x15f46c,_0x3ed76e,_0x4a4527,_0x386186){
_0x3ed76e=_0x3ed76e?_0x3ed76e:_0x15f46c;
if(this['loaded']&&!(_0x15f46c>this['width']||_0x3ed76e>this['height'])){
var _0x5f06c9=ig['system']['scale'],_0x2011d6=Math['floor'](_0x15f46c*_0x5f06c9),_0x36efea=Math['floor'](_0x3ed76e*_0x5f06c9),_0x53386e=_0x4a4527?-0x1:0x1,_0x1af4a6=_0x386186?-0x1:0x1;
if(_0x4a4527||_0x386186)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x53386e,_0x1af4a6);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x1951ce*_0x15f46c)%this['width']*_0x5f06c9,Math['floor'](_0x1951ce*_0x15f46c/this['width'])*_0x3ed76e*_0x5f06c9,_0x2011d6,_0x36efea,ig['system']['getDrawPos'](_0x261748)*_0x53386e-(_0x4a4527?_0x2011d6:0x0),ig['system']['getDrawPos'](_0x38d374)*_0x1af4a6-(_0x386186?_0x36efea:0x0),_0x2011d6,_0x36efea);
(_0x4a4527||_0x386186)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x14af07 in ig['Image']['cache'])ig['Image']['cache'][_0x14af07]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x483580){
this['_loadMetrics'](this['data']);
this['parent'](_0x483580);

},'widthForString':function(_0x32c488){
if(-0x1!==_0x32c488['indexOf']('\x0a')){
_0x32c488=_0x32c488['split']('\x0a');
for(var _0x2a7907=0x0,_0x4e46a2=0x0;
_0x4e46a2<_0x32c488['length'];
_0x4e46a2++)_0x2a7907=Math['max'](_0x2a7907,this['_widthForLine'](_0x32c488[_0x4e46a2]));
return _0x2a7907;

}return this['_widthForLine'](_0x32c488);

},'_widthForLine':function(_0x393ef6){
for(var _0x1e2595=0x0,_0x5a88dc=0x0;
_0x5a88dc<_0x393ef6['length'];
_0x5a88dc++)_0x1e2595+=this['widthMap'][_0x393ef6['charCodeAt'](_0x5a88dc)-this['firstChar']]+this['letterSpacing'];
return _0x1e2595;

},'heightForString':function(_0x53782b){
return _0x53782b['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x3720b5,_0x35adf7,_0x284e9c,_0x195c56){
'string'!=typeof _0x3720b5&&(_0x3720b5=_0x3720b5['toString']());
if(-0x1!==_0x3720b5['indexOf']('\x0a')){
_0x3720b5=_0x3720b5['split']('\x0a');
for(var _0x139f67=this['height']+this['lineSpacing'],_0x133ed8=0x0;
_0x133ed8<_0x3720b5['length'];
_0x133ed8++)this['draw'](_0x3720b5[_0x133ed8],_0x35adf7,_0x284e9c+_0x133ed8*_0x139f67,_0x195c56);

}else{
if(_0x195c56==ig['Font']['ALIGN']['RIGHT']||_0x195c56==ig['Font']['ALIGN']['CENTER'])_0x133ed8=this['_widthForLine'](_0x3720b5),_0x35adf7-=_0x195c56==ig['Font']['ALIGN']['CENTER']?_0x133ed8/0x2:_0x133ed8;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x133ed8=0x0;
_0x133ed8<_0x3720b5['length'];
_0x133ed8++)_0x195c56=_0x3720b5['charCodeAt'](_0x133ed8),_0x35adf7+=this['_drawChar'](_0x195c56-this['firstChar'],_0x35adf7,_0x284e9c);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x3720b5['length'];

}
},'_drawChar':function(_0x64918d,_0x54f9a7,_0xe665c8){
if(!this['loaded']||0x0>_0x64918d||_0x64918d>=this['indices']['length'])return 0x0;
var _0x3f386a=ig['system']['scale'],_0xbf5954=this['widthMap'][_0x64918d]*_0x3f386a,_0x414fd5=(this['height']-0x2)*_0x3f386a;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x64918d]*_0x3f386a,0x0,_0xbf5954,_0x414fd5,ig['system']['getDrawPos'](_0x54f9a7),ig['system']['getDrawPos'](_0xe665c8),_0xbf5954,_0x414fd5);
return this['widthMap'][_0x64918d]+this['letterSpacing'];

},'_loadMetrics':function(_0x5bbb8a){
this['height']=_0x5bbb8a['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x1a8cfe=ig['getImagePixels'](_0x5bbb8a,0x0,_0x5bbb8a['height']-0x1,_0x5bbb8a['width'],0x1),_0xd78580=0x0,_0x1c590f=0x0,_0x8022ea=0x0;
_0x8022ea<_0x5bbb8a['width'];
_0x8022ea++){
var _0x3860c2=0x4*_0x8022ea+0x3;
0x7f<_0x1a8cfe['data'][_0x3860c2]?_0x1c590f++:0x80>_0x1a8cfe['data'][_0x3860c2]&&_0x1c590f&&(this['widthMap']['push'](_0x1c590f),this['indices']['push'](_0x8022ea-_0x1c590f),_0xd78580++,_0x1c590f=0x0);

}this['widthMap']['push'](_0x1c590f);
this['indices']['push'](_0x8022ea-_0x1c590f);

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
for(var _0x5ae075=new Audio(),_0xeadb82=0x0;
_0xeadb82<ig['Sound']['use']['length'];
_0xeadb82++){
var _0x5c40aa=ig['Sound']['use'][_0xeadb82];
if(_0x5ae075['canPlayType'](_0x5c40aa['mime'])){
this['format']=_0x5c40aa;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x297381,_0x25e15b,_0x2fdc90){
var _0x21a1fd=ig['prefix']+_0x297381['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x297381]){
if(_0x25e15b&&this['clips'][_0x297381]['length']<ig['Sound']['channels'])for(_0x25e15b=this['clips'][_0x297381]['length'];
_0x25e15b<ig['Sound']['channels'];
_0x25e15b++){
var _0x3322c7=new Audio(_0x21a1fd);
_0x3322c7['load']();
this['clips'][_0x297381]['push'](_0x3322c7);

}return this['clips'][_0x297381][0x0];

}var _0x340a70=new Audio(_0x21a1fd);
_0x2fdc90&&(_0x340a70['addEventListener']('canplaythrough',function _0x13da73(_0x3efebe){
_0x340a70['removeEventListener']('canplaythrough',_0x13da73,!0x1);
_0x2fdc90(_0x297381,!0x0,_0x3efebe);

},!0x1),_0x340a70['addEventListener']('error',function(_0x38c515){
_0x2fdc90(_0x297381,!0x1,_0x38c515);

},!0x1));
_0x340a70['preload']='auto';
_0x340a70['load']();
this['clips'][_0x297381]=[_0x340a70];
if(_0x25e15b)for(_0x25e15b=0x1;
_0x25e15b<ig['Sound']['channels'];
_0x25e15b++)_0x3322c7=new Audio(_0x21a1fd),_0x3322c7['load'](),this['clips'][_0x297381]['push'](_0x3322c7);
return _0x340a70;

},'get':function(_0x449727){
_0x449727=this['clips'][_0x449727];
for(var _0x3d91c8=0x0,_0x4e4b16;
_0x4e4b16=_0x449727[_0x3d91c8++];
)if(_0x4e4b16['paused']||_0x4e4b16['ended'])return _0x4e4b16['ended']&&(_0x4e4b16['currentTime']=0x0),_0x4e4b16;
_0x449727[0x0]['pause']();
_0x449727[0x0]['currentTime']=0x0;
return _0x449727[0x0];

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

},'add':function(_0xfcd63a,_0x2ebc00){
if(ig['Sound']['enabled']){
var _0x31c6d6=ig['soundManager']['load'](_0xfcd63a instanceof ig['Sound']?_0xfcd63a['path']:_0xfcd63a,!0x1);
_0x31c6d6['loop']=this['_loop'];
_0x31c6d6['volume']=this['_volume'];
_0x31c6d6['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x31c6d6);
_0x2ebc00&&(this['namedTracks'][_0x2ebc00]=_0x31c6d6);
this['currentTrack']||(this['currentTrack']=_0x31c6d6);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x150406){
if(_0x150406&&this['namedTracks'][_0x150406])_0x150406=this['namedTracks'][_0x150406],_0x150406!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x150406);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x5e3aa5){
this['_loop']=_0x5e3aa5;
for(var _0x3b5973 in this['tracks'])this['tracks'][_0x3b5973]['loop']=_0x5e3aa5;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x125a84){
this['_volume']=_0x125a84['limit'](0x0,0x1);
for(var _0x586f37 in this['tracks'])this['tracks'][_0x586f37]['volume']=this['_volume'];

},'fadeOut':function(_0x41251a){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x41251a),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x4da2e2=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x4da2e2?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x4da2e2;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x538079,_0x232fb8){
this['path']=_0x538079;
this['multiChannel']=!0x1!==_0x232fb8;
this['load']();

},'load':function(_0x4cec88){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x4cec88):ig['addResource'](this):_0x4cec88&&_0x4cec88(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x80c4cf,_0x62a7e9){
this['gameClass']=_0x80c4cf;
this['resources']=_0x62a7e9;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x2f0136=0x0;
_0x2f0136<this['resources']['length'];
_0x2f0136++)this['_unloaded']['push'](this['resources'][_0x2f0136]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x53de5d=0x0;
_0x53de5d<this['resources']['length'];
_0x53de5d++)this['loadResource'](this['resources'][_0x53de5d]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x555871){
_0x555871['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x5700e5,_0x3b6baa){
if(_0x3b6baa)this['_unloaded']['erase'](_0x5700e5);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x5700e5;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x826b74){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x826b74||0x0;

},'set':function(_0x1bf916){
this['target']=_0x1bf916||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x53f19d=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x53f19d;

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
var _0x48713b=Date['now']();
ig['Timer']['time']+=Math['min']((_0x48713b-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x48713b;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x3550eb,_0x4b1c92,_0x2fa4a0,_0xcf06ad,_0x260deb){
this['fps']=_0x4b1c92;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x3550eb);
this['resize'](_0x2fa4a0,_0xcf06ad,_0x260deb);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x60e10b,_0x19353a,_0x4e73c6){
this['width']=_0x60e10b;
this['height']=_0x19353a;
this['scale']=_0x4e73c6||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x45dd1e){
this['running']?this['newGameClass']=_0x45dd1e:this['setGameNow'](_0x45dd1e);

},'setGameNow':function(_0x2f0de2){
ig['game']=new _0x2f0de2();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x364dcd){
if('function'==typeof _0x364dcd['run'])this['delegate']=_0x364dcd,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x4805a4){
this['context']['fillStyle']=_0x4805a4;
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
'AUTHENTIC':function(_0x38f70b){
return Math['round'](_0x38f70b)*this['scale'];

},'SMOOTH':function(_0x53c846){
return Math['round'](_0x53c846*this['scale']);

},'SUBPIXEL':function(_0x564525){
return _0x564525*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x466881,_0x53986d){
ig['setVendorAttribute'](_0x53986d,'imageSmoothingEnabled',!0x1);
_0x466881['style']['imageRendering']='-moz-crisp-edges';
_0x466881['style']['imageRendering']='-o-crisp-edges';
_0x466881['style']['imageRendering']='-webkit-optimize-contrast';
_0x466881['style']['imageRendering']='crisp-edges';
_0x466881['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x323289,_0xdb2670){
ig['setVendorAttribute'](_0xdb2670,'imageSmoothingEnabled',!0x0);
_0x323289['style']['imageRendering']='';
_0x323289['style']['msInterpolationMode']='';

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
var _0x50724b=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x50724b,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x50724b,!0x1);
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

},'mousewheel':function(_0x42c799){
var _0x4ed21a=this['bindings'][0x0<(_0x42c799['wheelDelta']?_0x42c799['wheelDelta']:-0x1*_0x42c799['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x4ed21a&&(this['actions'][_0x4ed21a]=!0x0,this['presses'][_0x4ed21a]=!0x0,this['delayedKeyup'][_0x4ed21a]=!0x0,_0x42c799['stopPropagation'](),_0x42c799['preventDefault']());

},'mousemove':function(_0x3169f9){
var _0x5ad11b=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5ad11b=ig['system']['scale']*(_0x5ad11b/ ig['system']['realWidth']),_0x4d0845={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4d0845=ig['system']['canvas']['getBoundingClientRect']());
_0x3169f9=_0x3169f9['touches']?_0x3169f9['touches'][0x0]:_0x3169f9;
this['mouse']['x']=(_0x3169f9['clientX']-_0x4d0845['left'])/_0x5ad11b;
this['mouse']['y']=(_0x3169f9['clientY']-_0x4d0845['top'])/_0x5ad11b;

},'contextmenu':function(_0x537660){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x537660['stopPropagation'](),_0x537660['preventDefault']());

},'keydown':function(_0x42e4f2){
var _0x5e8b61=_0x42e4f2['target']['tagName'];
if(!('INPUT'==_0x5e8b61||'TEXTAREA'==_0x5e8b61))if(_0x5e8b61='keydown'==_0x42e4f2['type']?_0x42e4f2['keyCode']:0x2==_0x42e4f2['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x42e4f2['type']||'mousedown'==_0x42e4f2['type'])&&this['mousemove'](_0x42e4f2),_0x5e8b61=this['bindings'][_0x5e8b61])this['actions'][_0x5e8b61]=!0x0,this['locks'][_0x5e8b61]||(this['presses'][_0x5e8b61]=!0x0,this['locks'][_0x5e8b61]=!0x0),_0x42e4f2['stopPropagation'](),_0x42e4f2['preventDefault']();

},'keyup':function(_0x1e14cc){
var _0x420a0e=_0x1e14cc['target']['tagName'];
if(!('INPUT'==_0x420a0e||'TEXTAREA'==_0x420a0e))if(_0x420a0e=this['bindings']['keyup'==_0x1e14cc['type']?_0x1e14cc['keyCode']:0x2==_0x1e14cc['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x420a0e]=!0x0,_0x1e14cc['stopPropagation'](),_0x1e14cc['preventDefault']();

},'devicemotion':function(_0x59c8a5){
this['accel']=_0x59c8a5['accelerationIncludingGravity'];

},'bind':function(_0x26b8ff,_0x4fd3f5){
0x0>_0x26b8ff?this['initMouse']():0x0<_0x26b8ff&&this['initKeyboard']();
this['bindings'][_0x26b8ff]=_0x4fd3f5;

},'bindTouch':function(_0x297693,_0x3d4a8f){
var _0x154945=ig['$'](_0x297693),_0x304082=this;
_0x154945['addEventListener']('touchstart',function(_0x23969f){
_0x304082['touchStart'](_0x23969f,_0x3d4a8f);

},!0x1);
_0x154945['addEventListener']('touchend',function(_0x1df772){
_0x304082['touchEnd'](_0x1df772,_0x3d4a8f);

},!0x1);
_0x154945['addEventListener']('MSPointerDown',function(_0x4e4447){
_0x304082['touchStart'](_0x4e4447,_0x3d4a8f);

},!0x1);
_0x154945['addEventListener']('MSPointerUp',function(_0x5a94bd){
_0x304082['touchEnd'](_0x5a94bd,_0x3d4a8f);

},!0x1);

},'unbind':function(_0x1f0a0b){
this['delayedKeyup'][this['bindings'][_0x1f0a0b]]=!0x0;
this['bindings'][_0x1f0a0b]=null;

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

},'state':function(_0x403915){
return this['actions'][_0x403915];

},'pressed':function(_0x26e3f4){
return this['presses'][_0x26e3f4];

},'released':function(_0x58c1d8){
return!!this['delayedKeyup'][_0x58c1d8];

},'clearPressed':function(){
for(var _0x360a6a in this['delayedKeyup'])this['actions'][_0x360a6a]=!0x1,this['locks'][_0x360a6a]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x59632b,_0x57695e){
this['actions'][_0x57695e]=!0x0;
this['presses'][_0x57695e]=!0x0;
_0x59632b['stopPropagation']();
_0x59632b['preventDefault']();
return!0x1;

},'touchEnd':function(_0x41762b,_0x54050c){
this['delayedKeyup'][_0x54050c]=!0x0;
_0x41762b['stopPropagation']();
_0x41762b['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0xff3da2,_0x4e2cbb,_0x221bc7,_0x34e189,_0xae7c07,_0x30a54a,_0x309225){
ig['system']=new ig['System'](_0xff3da2,_0x221bc7,_0x34e189,_0xae7c07,_0x30a54a||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
new(_0x309225||ig['Loader'])(_0x4e2cbb,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x559bd1,_0x150a12,_0x20ae0b){
this['width']=_0x150a12;
this['height']=_0x20ae0b;
this['image']=new ig['Image'](_0x559bd1);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x3134c,_0x22f33b,_0x1f47af,_0x5ba131){
this['sheet']=_0x3134c;
this['pivot']={
'x':_0x3134c['width']/0x2,'y':_0x3134c['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x22f33b;
this['sequence']=_0x1f47af;
this['stop']=!!_0x5ba131;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0xffd759){
this['timer']['set'](this['frameTime']*-_0xffd759-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x2e1659=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x2e1659/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x2e1659%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x31d05a,_0x875b7){
var _0x5791ed=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x31d05a>ig['system']['width']||_0x875b7>ig['system']['height']||(0x0>_0x31d05a+_0x5791ed||0x0>_0x875b7+_0x5791ed)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x31d05a,_0x875b7,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x31d05a+this['pivot']['x']),ig['system']['getDrawPos'](_0x875b7+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x103b35,_0x138387,_0x19ba85){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x103b35;
this['pos']['y']=this['last']['y']=_0x138387;
ig['merge'](this,_0x19ba85);

},'reset':function(_0x14c934,_0x5999dc,_0x52875e){
var _0x2919fd=this['constructor']['prototype'];
this['pos']['x']=_0x14c934;
this['pos']['y']=_0x5999dc;
this['last']['x']=_0x14c934;
this['last']['y']=_0x5999dc;
this['vel']['x']=_0x2919fd['vel']['x'];
this['vel']['y']=_0x2919fd['vel']['y'];
this['accel']['x']=_0x2919fd['accel']['x'];
this['accel']['y']=_0x2919fd['accel']['y'];
this['health']=_0x2919fd['health'];
this['_killed']=_0x2919fd['_killed'];
this['standing']=_0x2919fd['standing'];
this['type']=_0x2919fd['type'];
this['checkAgainst']=_0x2919fd['checkAgainst'];
this['collides']=_0x2919fd['collides'];
ig['merge'](this,_0x52875e);

},'addAnim':function(_0x179ff8,_0x28f09e,_0x43aa63,_0x15a927){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x179ff8+'\x20to.';
_0x28f09e=new ig['Animation'](this['animSheet'],_0x28f09e,_0x43aa63,_0x15a927);
this['anims'][_0x179ff8]=_0x28f09e;
this['currentAnim']||(this['currentAnim']=_0x28f09e);
return _0x28f09e;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0xe8ca3=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0xe8ca3);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x50004d,_0x2344cf,_0x4220e0,_0xae5d84){
return _0x2344cf?(_0x50004d+_0x2344cf*ig['system']['tick'])['limit'](-_0xae5d84,_0xae5d84):_0x4220e0?(_0x2344cf=_0x4220e0*ig['system']['tick'],0x0<_0x50004d-_0x2344cf?_0x50004d-_0x2344cf:0x0>_0x50004d+_0x2344cf?_0x50004d+_0x2344cf:0x0):_0x50004d['limit'](-_0xae5d84,_0xae5d84);

},'handleMovementTrace':function(_0x137be2){
this['standing']=!0x1;
_0x137be2['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x137be2['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x137be2['collision']['slope']){
var _0x51d643=_0x137be2['collision']['slope'];
if(0x0<this['bounciness']){
var _0xecaaf7=this['vel']['x']*_0x51d643['nx']+this['vel']['y']*_0x51d643['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x51d643['nx']*_0xecaaf7)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x51d643['ny']*_0xecaaf7)*this['bounciness'];

}else _0xecaaf7=(this['vel']['x']*_0x51d643['x']+this['vel']['y']*_0x51d643['y'])/(_0x51d643['x']*_0x51d643['x']+_0x51d643['y']*_0x51d643['y']),this['vel']['x']=_0x51d643['x']*_0xecaaf7,this['vel']['y']=_0x51d643['y']*_0xecaaf7,_0x51d643=Math['atan2'](_0x51d643['x'],_0x51d643['y']),_0x51d643>this['slopeStanding']['min']&&_0x51d643<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x137be2['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x50313e){
this['health']-=_0x50313e;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x3858f3){
return!(this['pos']['x']>=_0x3858f3['pos']['x']+_0x3858f3['size']['x']||this['pos']['x']+this['size']['x']<=_0x3858f3['pos']['x']||this['pos']['y']>=_0x3858f3['pos']['y']+_0x3858f3['size']['y']||this['pos']['y']+this['size']['y']<=_0x3858f3['pos']['y']);

},'distanceTo':function(_0x1f3af4){
var _0x78cb10=this['pos']['x']+this['size']['x']/0x2-(_0x1f3af4['pos']['x']+_0x1f3af4['size']['x']/0x2);
_0x1f3af4=this['pos']['y']+this['size']['y']/0x2-(_0x1f3af4['pos']['y']+_0x1f3af4['size']['y']/0x2);
return Math['sqrt'](_0x78cb10*_0x78cb10+_0x1f3af4*_0x1f3af4);

},'angleTo':function(_0x4ca854){
return Math['atan2'](_0x4ca854['pos']['y']+_0x4ca854['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x4ca854['pos']['x']+_0x4ca854['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x2fc3d0,_0x208ead){
_0x2fc3d0['checkAgainst']&_0x208ead['type']&&_0x2fc3d0['check'](_0x208ead);
_0x208ead['checkAgainst']&_0x2fc3d0['type']&&_0x208ead['check'](_0x2fc3d0);
_0x2fc3d0['collides']&&_0x208ead['collides']&&_0x2fc3d0['collides']+_0x208ead['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x2fc3d0,_0x208ead);

};
ig['Entity']['solveCollision']=function(_0x3c449e,_0x298ca7){
var _0x9ffd6b=null;
if(_0x3c449e['collides']==ig['Entity']['COLLIDES']['LITE']||_0x298ca7['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x9ffd6b=_0x3c449e;
else if(_0x298ca7['collides']==ig['Entity']['COLLIDES']['LITE']||_0x3c449e['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x9ffd6b=_0x298ca7;
_0x3c449e['last']['x']+_0x3c449e['size']['x']>_0x298ca7['last']['x']&&_0x3c449e['last']['x']<_0x298ca7['last']['x']+_0x298ca7['size']['x']?(_0x3c449e['last']['y']<_0x298ca7['last']['y']?ig['Entity']['seperateOnYAxis'](_0x3c449e,_0x298ca7,_0x9ffd6b):ig['Entity']['seperateOnYAxis'](_0x298ca7,_0x3c449e,_0x9ffd6b),_0x3c449e['collideWith'](_0x298ca7,'y'),_0x298ca7['collideWith'](_0x3c449e,'y')):_0x3c449e['last']['y']+_0x3c449e['size']['y']>_0x298ca7['last']['y']&&_0x3c449e['last']['y']<_0x298ca7['last']['y']+_0x298ca7['size']['y']&&(_0x3c449e['last']['x']<_0x298ca7['last']['x']?ig['Entity']['seperateOnXAxis'](_0x3c449e,_0x298ca7,_0x9ffd6b):ig['Entity']['seperateOnXAxis'](_0x298ca7,_0x3c449e,_0x9ffd6b),_0x3c449e['collideWith'](_0x298ca7,'x'),_0x298ca7['collideWith'](_0x3c449e,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x1c0c2b,_0x5f2e7c,_0x427db9){
var _0x129318=_0x1c0c2b['pos']['x']+_0x1c0c2b['size']['x']-_0x5f2e7c['pos']['x'];
_0x427db9?(_0x427db9['vel']['x']=-_0x427db9['vel']['x']*_0x427db9['bounciness']+(_0x1c0c2b===_0x427db9?_0x5f2e7c:_0x1c0c2b)['vel']['x'],_0x5f2e7c=ig['game']['collisionMap']['trace'](_0x427db9['pos']['x'],_0x427db9['pos']['y'],_0x427db9==_0x1c0c2b?-_0x129318:_0x129318,0x0,_0x427db9['size']['x'],_0x427db9['size']['y']),_0x427db9['pos']['x']=_0x5f2e7c['pos']['x']):(_0x427db9=(_0x1c0c2b['vel']['x']-_0x5f2e7c['vel']['x'])/0x2,_0x1c0c2b['vel']['x']=-_0x427db9,_0x5f2e7c['vel']['x']=_0x427db9,_0x427db9=ig['game']['collisionMap']['trace'](_0x1c0c2b['pos']['x'],_0x1c0c2b['pos']['y'],-_0x129318/0x2,0x0,_0x1c0c2b['size']['x'],_0x1c0c2b['size']['y']),_0x1c0c2b['pos']['x']=Math['floor'](_0x427db9['pos']['x']),_0x1c0c2b=ig['game']['collisionMap']['trace'](_0x5f2e7c['pos']['x'],_0x5f2e7c['pos']['y'],_0x129318/0x2,0x0,_0x5f2e7c['size']['x'],_0x5f2e7c['size']['y']),_0x5f2e7c['pos']['x']=Math['ceil'](_0x1c0c2b['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x426e55,_0x225edb,_0x422e98){
var _0x862750=_0x426e55['pos']['y']+_0x426e55['size']['y']-_0x225edb['pos']['y'];
if(_0x422e98){
_0x225edb=_0x426e55===_0x422e98?_0x225edb:_0x426e55;
_0x422e98['vel']['y']=-_0x422e98['vel']['y']*_0x422e98['bounciness']+_0x225edb['vel']['y'];
var _0x7d8487=0x0;
_0x422e98==_0x426e55&&Math['abs'](_0x422e98['vel']['y']-_0x225edb['vel']['y'])<_0x422e98['minBounceVelocity']&&(_0x422e98['standing']=!0x0,_0x7d8487=_0x225edb['vel']['x']*ig['system']['tick']);
_0x426e55=ig['game']['collisionMap']['trace'](_0x422e98['pos']['x'],_0x422e98['pos']['y'],_0x7d8487,_0x422e98==_0x426e55?-_0x862750:_0x862750,_0x422e98['size']['x'],_0x422e98['size']['y']);
_0x422e98['pos']['y']=_0x426e55['pos']['y'];
_0x422e98['pos']['x']=_0x426e55['pos']['x'];

}else ig['game']['gravity']&&(_0x225edb['standing']||0x0<_0x426e55['vel']['y'])?(_0x422e98=ig['game']['collisionMap']['trace'](_0x426e55['pos']['x'],_0x426e55['pos']['y'],0x0,-(_0x426e55['pos']['y']+_0x426e55['size']['y']-_0x225edb['pos']['y']),_0x426e55['size']['x'],_0x426e55['size']['y']),_0x426e55['pos']['y']=_0x422e98['pos']['y'],0x0<_0x426e55['bounciness']&&_0x426e55['vel']['y']>_0x426e55['minBounceVelocity']?_0x426e55['vel']['y']*=-_0x426e55['bounciness']:(_0x426e55['standing']=!0x0,_0x426e55['vel']['y']=0x0)):(_0x422e98=(_0x426e55['vel']['y']-_0x225edb['vel']['y'])/0x2,_0x426e55['vel']['y']=-_0x422e98,_0x225edb['vel']['y']=_0x422e98,_0x7d8487=_0x225edb['vel']['x']*ig['system']['tick'],_0x422e98=ig['game']['collisionMap']['trace'](_0x426e55['pos']['x'],_0x426e55['pos']['y'],_0x7d8487,-_0x862750/0x2,_0x426e55['size']['x'],_0x426e55['size']['y']),_0x426e55['pos']['y']=_0x422e98['pos']['y'],_0x426e55=ig['game']['collisionMap']['trace'](_0x225edb['pos']['x'],_0x225edb['pos']['y'],0x0,_0x862750/0x2,_0x225edb['size']['x'],_0x225edb['size']['y']),_0x225edb['pos']['y']=_0x426e55['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x18aad3,_0x6ce26d){
this['tilesize']=_0x18aad3;
this['data']=_0x6ce26d;
this['height']=_0x6ce26d['length'];
this['width']=_0x6ce26d[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x4e7835,_0x2f6a56){
var _0x31f83d=Math['floor'](_0x4e7835/this['tilesize']),_0x46bec4=Math['floor'](_0x2f6a56/this['tilesize']);
return 0x0<=_0x31f83d&&_0x31f83d<this['width']&&0x0<=_0x46bec4&&_0x46bec4<this['height']?this['data'][_0x46bec4][_0x31f83d]:0x0;

},'setTile':function(_0x2c783f,_0x48321d,_0xde254c){
_0x2c783f=Math['floor'](_0x2c783f/this['tilesize']);
_0x48321d=Math['floor'](_0x48321d/this['tilesize']);
0x0<=_0x2c783f&&_0x2c783f<this['width']&&0x0<=_0x48321d&&_0x48321d<this['height']&&(this['data'][_0x48321d][_0x2c783f]=_0xde254c);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x2cd52f,_0x594bff,_0x343b0b){
this['parent'](_0x2cd52f,_0x594bff);
this['tiledef']=_0x343b0b||ig['CollisionMap']['defaultTileDef'];
for(var _0x1ced81 in this['tiledef'])_0x1ced81|0x0>this['lastSlope']&&(this['lastSlope']=_0x1ced81|0x0);

},'trace':function(_0x3560c4,_0x160763,_0x1e3d84,_0x2a2b75,_0x3f6d25,_0x161c63){
var _0x4b3c4b={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x3560c4,'y':_0x160763
},'tile':{
'x':0x0,'y':0x0
}
},_0x3fc292=Math['ceil'](Math['max'](Math['abs'](_0x1e3d84),Math['abs'](_0x2a2b75))/this['tilesize']);
if(0x1<_0x3fc292)for(var _0x5e87fb=_0x1e3d84/_0x3fc292,_0x38eaab=_0x2a2b75/_0x3fc292,_0xed6ca9=0x0;
_0xed6ca9<_0x3fc292&&(_0x5e87fb||_0x38eaab)&&!(this['_traceStep'](_0x4b3c4b,_0x3560c4,_0x160763,_0x5e87fb,_0x38eaab,_0x3f6d25,_0x161c63,_0x1e3d84,_0x2a2b75,_0xed6ca9),_0x3560c4=_0x4b3c4b['pos']['x'],_0x160763=_0x4b3c4b['pos']['y'],_0x4b3c4b['collision']['x']&&(_0x1e3d84=_0x5e87fb=0x0),_0x4b3c4b['collision']['y']&&(_0x2a2b75=_0x38eaab=0x0),_0x4b3c4b['collision']['slope']);
_0xed6ca9++);
else this['_traceStep'](_0x4b3c4b,_0x3560c4,_0x160763,_0x1e3d84,_0x2a2b75,_0x3f6d25,_0x161c63,_0x1e3d84,_0x2a2b75,0x0);
return _0x4b3c4b;

},'_traceStep':function(_0x5cb45c,_0x5ea752,_0xa7e2e0,_0x23a5bc,_0x5ab5e4,_0x434601,_0x247b86,_0x4d6103,_0x53ab0f,_0x4f3464){
_0x5cb45c['pos']['x']+=_0x23a5bc;
_0x5cb45c['pos']['y']+=_0x5ab5e4;
var _0x524cf2=0x0;
if(_0x23a5bc){
var _0x31d259=0x0<_0x23a5bc?_0x434601:0x0,_0x2618bd=0x0>_0x23a5bc?this['tilesize']:0x0,_0x524cf2=Math['max'](Math['floor'](_0xa7e2e0/this['tilesize']),0x0),_0x365ea4=Math['min'](Math['ceil']((_0xa7e2e0+_0x247b86)/this['tilesize']),this['height']);
_0x23a5bc=Math['floor']((_0x5cb45c['pos']['x']+_0x31d259)/this['tilesize']);
var _0x12045c=Math['floor']((_0x5ea752+_0x31d259)/this['tilesize']);
if(0x0<_0x4f3464||_0x23a5bc==_0x12045c||0x0>_0x12045c||_0x12045c>=this['width'])_0x12045c=-0x1;
if(0x0<=_0x23a5bc&&_0x23a5bc<this['width'])for(var _0x336066=_0x524cf2;
_0x336066<_0x365ea4&&!(-0x1!=_0x12045c&&(_0x524cf2=this['data'][_0x336066][_0x12045c],0x1<_0x524cf2&&_0x524cf2<=this['lastSlope']&&this['_checkTileDef'](_0x5cb45c,_0x524cf2,_0x5ea752,_0xa7e2e0,_0x4d6103,_0x53ab0f,_0x434601,_0x247b86,_0x12045c,_0x336066)));
_0x336066++)if(_0x524cf2=this['data'][_0x336066][_0x23a5bc],0x1==_0x524cf2||_0x524cf2>this['lastSlope']||0x1<_0x524cf2&&this['_checkTileDef'](_0x5cb45c,_0x524cf2,_0x5ea752,_0xa7e2e0,_0x4d6103,_0x53ab0f,_0x434601,_0x247b86,_0x23a5bc,_0x336066)){
if(0x1<_0x524cf2&&_0x524cf2<=this['lastSlope']&&_0x5cb45c['collision']['slope'])break;
_0x5cb45c['collision']['x']=!0x0;
_0x5cb45c['tile']['x']=_0x524cf2;
_0x5ea752=_0x5cb45c['pos']['x']=_0x23a5bc*this['tilesize']-_0x31d259+_0x2618bd;
_0x4d6103=0x0;
break;

}
}if(_0x5ab5e4){
_0x31d259=0x0<_0x5ab5e4?_0x247b86:0x0;
_0x5ab5e4=0x0>_0x5ab5e4?this['tilesize']:0x0;
_0x524cf2=Math['max'](Math['floor'](_0x5cb45c['pos']['x']/this['tilesize']),0x0);
_0x2618bd=Math['min'](Math['ceil']((_0x5cb45c['pos']['x']+_0x434601)/this['tilesize']),this['width']);
_0x336066=Math['floor']((_0x5cb45c['pos']['y']+_0x31d259)/this['tilesize']);
_0x365ea4=Math['floor']((_0xa7e2e0+_0x31d259)/this['tilesize']);
if(0x0<_0x4f3464||_0x336066==_0x365ea4||0x0>_0x365ea4||_0x365ea4>=this['height'])_0x365ea4=-0x1;
if(0x0<=_0x336066&&_0x336066<this['height'])for(_0x23a5bc=_0x524cf2;
_0x23a5bc<_0x2618bd&&!(-0x1!=_0x365ea4&&(_0x524cf2=this['data'][_0x365ea4][_0x23a5bc],0x1<_0x524cf2&&_0x524cf2<=this['lastSlope']&&this['_checkTileDef'](_0x5cb45c,_0x524cf2,_0x5ea752,_0xa7e2e0,_0x4d6103,_0x53ab0f,_0x434601,_0x247b86,_0x23a5bc,_0x365ea4)));
_0x23a5bc++)if(_0x524cf2=this['data'][_0x336066][_0x23a5bc],0x1==_0x524cf2||_0x524cf2>this['lastSlope']||0x1<_0x524cf2&&this['_checkTileDef'](_0x5cb45c,_0x524cf2,_0x5ea752,_0xa7e2e0,_0x4d6103,_0x53ab0f,_0x434601,_0x247b86,_0x23a5bc,_0x336066)){
if(0x1<_0x524cf2&&_0x524cf2<=this['lastSlope']&&_0x5cb45c['collision']['slope'])break;
_0x5cb45c['collision']['y']=!0x0;
_0x5cb45c['tile']['y']=_0x524cf2;
_0x5cb45c['pos']['y']=_0x336066*this['tilesize']-_0x31d259+_0x5ab5e4;
break;

}
}
},'_checkTileDef':function(_0x40cbd9,_0x1b9423,_0xc6321f,_0x4c4e5b,_0x9517af,_0x2621c6,_0x1444f3,_0x1f7251,_0x3304fc,_0xad20f4){
var _0x5800a3=this['tiledef'][_0x1b9423];
if(!_0x5800a3)return!0x1;
_0x1b9423=(_0x5800a3[0x2]-_0x5800a3[0x0])*this['tilesize'];
var _0x5cb13e=(_0x5800a3[0x3]-_0x5800a3[0x1])*this['tilesize'],_0x214068=_0x5800a3[0x4];
_0x1444f3=_0xc6321f+_0x9517af+(0x0>_0x5cb13e?_0x1444f3:0x0)-(_0x3304fc+_0x5800a3[0x0])*this['tilesize'];
_0x1f7251=_0x4c4e5b+_0x2621c6+(0x0<_0x1b9423?_0x1f7251:0x0)-(_0xad20f4+_0x5800a3[0x1])*this['tilesize'];
if(0x0<_0x1b9423*_0x1f7251-_0x5cb13e*_0x1444f3){
if(0x0>_0x9517af*-_0x5cb13e+_0x2621c6*_0x1b9423)return _0x214068;
_0x3304fc=Math['sqrt'](_0x1b9423*_0x1b9423+_0x5cb13e*_0x5cb13e);
_0xad20f4=_0x5cb13e/_0x3304fc;
_0x3304fc=-_0x1b9423/_0x3304fc;
var _0x15c88e=_0x1444f3*_0xad20f4+_0x1f7251*_0x3304fc,_0x5800a3=_0xad20f4*_0x15c88e,_0x15c88e=_0x3304fc*_0x15c88e;
if(_0x5800a3*_0x5800a3+_0x15c88e*_0x15c88e>=_0x9517af*_0x9517af+_0x2621c6*_0x2621c6)return _0x214068||0.5>_0x1b9423*(_0x1f7251-_0x2621c6)-_0x5cb13e*(_0x1444f3-_0x9517af);
_0x40cbd9['pos']['x']=_0xc6321f+_0x9517af-_0x5800a3;
_0x40cbd9['pos']['y']=_0x4c4e5b+_0x2621c6-_0x15c88e;
_0x40cbd9['collision']['slope']={
'x':_0x1b9423,'y':_0x5cb13e,'nx':_0xad20f4,'ny':_0x3304fc
};
return!0x0;

}return!0x1;

}
});
var _0x148d4c=0x1/0x3,_0x2e036b=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x2e036b,!0x0],6:[0x0,_0x2e036b,0x1,_0x148d4c,!0x0],7:[0x0,_0x148d4c,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x2e036b,0x1,0x1,0x0,!0x0],43:[_0x148d4c,0x1,_0x2e036b,0x0,!0x0],54:[0x0,0x1,_0x148d4c,0x0,!0x0],27:[0x0,0x0,0x1,_0x148d4c,!0x0],28:[0x0,_0x148d4c,0x1,_0x2e036b,!0x0],29:[0x0,_0x2e036b,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x148d4c,0x1,!0x0],44:[_0x148d4c,0x0,_0x2e036b,0x1,!0x0],55:[_0x2e036b,0x0,0x1,0x1,!0x0],16:[0x1,_0x148d4c,0x0,0x0,!0x0],17:[0x1,_0x2e036b,0x0,_0x148d4c,!0x0],18:[0x1,0x1,0x0,_0x2e036b,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x148d4c,0x1,0x0,0x0,!0x0],41:[_0x2e036b,0x1,_0x148d4c,0x0,!0x0],52:[0x1,0x1,_0x2e036b,0x0,!0x0],38:[0x1,_0x2e036b,0x0,0x1,!0x0],39:[0x1,_0x148d4c,0x0,_0x2e036b,!0x0],40:[0x1,0x0,0x0,_0x148d4c,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x2e036b,0x1,!0x0],42:[_0x2e036b,0x0,_0x148d4c,0x1,!0x0],53:[_0x148d4c,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x3045be,_0x2f2582,_0x302cfa,_0x1edc17){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x3045be+_0x302cfa,'y':_0x2f2582+_0x1edc17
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

},'init':function(_0x291805,_0x581584,_0x5a032c){
this['parent'](_0x291805,_0x581584);
this['setTileset'](_0x5a032c);

},'setTileset':function(_0xbc6744){
this['tilesetName']=_0xbc6744 instanceof ig['Image']?_0xbc6744['path']:_0xbc6744;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x314000,_0x4da015){
this['scroll']['x']=_0x314000/this['distance'];
this['scroll']['y']=_0x4da015/this['distance'];

},'preRenderMapToChunks':function(){
var _0x4dea90=this['width']*this['tilesize']*ig['system']['scale'],_0x25855f=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x4dea90,_0x25855f),this['chunkSize']);
var _0x5d06ea=Math['ceil'](_0x4dea90/this['chunkSize']),_0x3a087e=Math['ceil'](_0x25855f/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x294c5d=0x0;
_0x294c5d<_0x3a087e;
_0x294c5d++){
this['preRenderedChunks'][_0x294c5d]=[];
for(var _0x17d44a=0x0;
_0x17d44a<_0x5d06ea;
_0x17d44a++)this['preRenderedChunks'][_0x294c5d][_0x17d44a]=this['preRenderChunk'](_0x17d44a,_0x294c5d,_0x17d44a==_0x5d06ea-0x1?_0x4dea90-_0x17d44a*this['chunkSize']:this['chunkSize'],_0x294c5d==_0x3a087e-0x1?_0x25855f-_0x294c5d*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x3da1cd,_0x494fb2,_0x5cc948,_0x26b125){
var _0xa32118=_0x5cc948/this['tilesize']/ ig['system']['scale']+0x1,_0x59cb1c=_0x26b125/this['tilesize']/ ig['system']['scale']+0x1,_0x2b04ff=_0x3da1cd*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x5c5160=_0x494fb2*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x3da1cd=Math['floor'](_0x3da1cd*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x494fb2=Math['floor'](_0x494fb2*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x3b9360=ig['$new']('canvas');
_0x3b9360['width']=_0x5cc948;
_0x3b9360['height']=_0x26b125;
_0x3b9360['retinaResolutionEnabled']=!0x1;
_0x26b125=_0x3b9360['getContext']('2d');
ig['System']['scaleMode'](_0x3b9360,_0x26b125);
_0x5cc948=ig['system']['context'];
ig['system']['context']=_0x26b125;
for(_0x26b125=0x0;
_0x26b125<_0xa32118;
_0x26b125++)for(var _0x4a736f=0x0;
_0x4a736f<_0x59cb1c;
_0x4a736f++)if(_0x26b125+_0x3da1cd<this['width']&&_0x4a736f+_0x494fb2<this['height']){
var _0x5d2b70=this['data'][_0x4a736f+_0x494fb2][_0x26b125+_0x3da1cd];
_0x5d2b70&&this['tiles']['drawTile'](_0x26b125*this['tilesize']-_0x2b04ff,_0x4a736f*this['tilesize']-_0x5c5160,_0x5d2b70-0x1,this['tilesize']);

}ig['system']['context']=_0x5cc948;
return _0x3b9360;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x2a915c=ig['system']['getDrawPos'](this['scroll']['x']),_0x2d7db4=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x45102f=this['width']*this['tilesize']*ig['system']['scale'],_0x2a915c=(_0x2a915c%_0x45102f+_0x45102f)%_0x45102f,_0x45102f=this['height']*this['tilesize']*ig['system']['scale'],_0x2d7db4=(_0x2d7db4%_0x45102f+_0x45102f)%_0x45102f;
var _0x45102f=Math['max'](Math['floor'](_0x2a915c/this['chunkSize']),0x0),_0x3a2fc3=Math['max'](Math['floor'](_0x2d7db4/this['chunkSize']),0x0),_0x401532=Math['ceil']((_0x2a915c+ig['system']['realWidth'])/this['chunkSize']),_0x1eee5b=Math['ceil']((_0x2d7db4+ig['system']['realHeight'])/this['chunkSize']),_0xb0c00=this['preRenderedChunks'][0x0]['length'],_0xbd8e4f=this['preRenderedChunks']['length'];
this['repeat']||(_0x401532=Math['min'](_0x401532,_0xb0c00),_0x1eee5b=Math['min'](_0x1eee5b,_0xbd8e4f));
for(var _0x534576=0x0;
_0x3a2fc3<_0x1eee5b;
_0x3a2fc3++){
for(var _0x3689c6=0x0,_0x5532c8=_0x45102f;
_0x5532c8<_0x401532;
_0x5532c8++){
var _0x1296b2=this['preRenderedChunks'][_0x3a2fc3%_0xbd8e4f][_0x5532c8%_0xb0c00],_0x2a01d3=-_0x2a915c+_0x5532c8*this['chunkSize']-_0x3689c6,_0x2ce561=-_0x2d7db4+_0x3a2fc3*this['chunkSize']-_0x534576;
ig['system']['context']['drawImage'](_0x1296b2,_0x2a01d3,_0x2ce561);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x2a01d3,_0x2ce561,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x1296b2['width']<this['chunkSize']&&_0x2a01d3+_0x1296b2['width']<ig['system']['realWidth']&&(_0x3689c6+=this['chunkSize']-_0x1296b2['width'],_0x401532++);

}this['repeat']&&_0x1296b2['height']<this['chunkSize']&&_0x2ce561+_0x1296b2['height']<ig['system']['realHeight']&&(_0x534576+=this['chunkSize']-_0x1296b2['height'],_0x1eee5b++);

}
},'drawTiled':function(){
for(var _0x2bbffc=0x0,_0x4d292a=null,_0x1e6907=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x577d6d=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x4a5aaa=this['scroll']['x']%this['tilesize'],_0x3e96d2=this['scroll']['y']%this['tilesize'],_0x56248f=-_0x4a5aaa-this['tilesize'],_0x4a5aaa=ig['system']['width']+this['tilesize']-_0x4a5aaa,_0x302d62=ig['system']['height']+this['tilesize']-_0x3e96d2,_0x3862f6=-0x1,_0x3e96d2=-_0x3e96d2-this['tilesize'];
_0x3e96d2<_0x302d62;
_0x3862f6++,_0x3e96d2+=this['tilesize']){
var _0x401c14=_0x3862f6+_0x577d6d;
if(_0x401c14>=this['height']||0x0>_0x401c14){
if(!this['repeat'])continue;
_0x401c14=(_0x401c14%this['height']+this['height'])%this['height'];

}for(var _0x2631c5=-0x1,_0x11bc50=_0x56248f;
_0x11bc50<_0x4a5aaa;
_0x2631c5++,_0x11bc50+=this['tilesize']){
_0x2bbffc=_0x2631c5+_0x1e6907;
if(_0x2bbffc>=this['width']||0x0>_0x2bbffc){
if(!this['repeat'])continue;
_0x2bbffc=(_0x2bbffc%this['width']+this['width'])%this['width'];

}if(_0x2bbffc=this['data'][_0x401c14][_0x2bbffc])(_0x4d292a=this['anims'][_0x2bbffc-0x1])?_0x4d292a['draw'](_0x11bc50,_0x3e96d2):this['tiles']['drawTile'](_0x11bc50,_0x3e96d2,_0x2bbffc-0x1,this['tilesize']);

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

},'loadLevel':function(_0x333da7){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x38d193=0x0;
_0x38d193<_0x333da7['entities']['length'];
_0x38d193++){
var _0x7974d6=_0x333da7['entities'][_0x38d193];
this['spawnEntity'](_0x7974d6['type'],_0x7974d6['x'],_0x7974d6['y'],_0x7974d6['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x38d193=0x0;
_0x38d193<_0x333da7['layer']['length'];
_0x38d193++)if(_0x7974d6=_0x333da7['layer'][_0x38d193],'collision'==_0x7974d6['name'])this['collisionMap']=new ig['CollisionMap'](_0x7974d6['tilesize'],_0x7974d6['data']);
else{
var _0xaf6119=new ig['BackgroundMap'](_0x7974d6['tilesize'],_0x7974d6['data'],_0x7974d6['tilesetName']);
_0xaf6119['anims']=this['backgroundAnims'][_0x7974d6['tilesetName']]||{

};
_0xaf6119['repeat']=_0x7974d6['repeat'];
_0xaf6119['distance']=_0x7974d6['distance'];
_0xaf6119['foreground']=!!_0x7974d6['foreground'];
_0xaf6119['preRender']=!!_0x7974d6['preRender'];
_0xaf6119['name']=_0x7974d6['name'];
this['backgroundMaps']['push'](_0xaf6119);

}for(_0x38d193=0x0;
_0x38d193<this['entities']['length'];
_0x38d193++)this['entities'][_0x38d193]['ready']();

},'loadLevelDeferred':function(_0x172f8a){
this['_levelToLoad']=_0x172f8a;

},'getMapByName':function(_0x2bd017){
if('collision'==_0x2bd017)return this['collisionMap'];
for(var _0x2881c5=0x0;
_0x2881c5<this['backgroundMaps']['length'];
_0x2881c5++)if(this['backgroundMaps'][_0x2881c5]['name']==_0x2bd017)return this['backgroundMaps'][_0x2881c5];
return null;

},'getEntityByName':function(_0x2b7a01){
return this['namedEntities'][_0x2b7a01];

},'getEntitiesByType':function(_0x2b6ac7){
_0x2b6ac7='string'===typeof _0x2b6ac7?ig['global'][_0x2b6ac7]:_0x2b6ac7;
for(var _0x5a1118=[],_0x17e3f6=0x0;
_0x17e3f6<this['entities']['length'];
_0x17e3f6++){
var _0x56b7a6=this['entities'][_0x17e3f6];
_0x56b7a6 instanceof _0x2b6ac7&&!_0x56b7a6['_killed']&&_0x5a1118['push'](_0x56b7a6);

}return _0x5a1118;

},'spawnEntity':function(_0x552ad5,_0x3143fb,_0x29bfab,_0x2d8f68){
var _0x3308ef='string'===typeof _0x552ad5?ig['global'][_0x552ad5]:_0x552ad5;
if(!_0x3308ef)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x552ad5;
_0x552ad5=new _0x3308ef(_0x3143fb,_0x29bfab,_0x2d8f68||{

});
this['entities']['push'](_0x552ad5);
_0x552ad5['name']&&(this['namedEntities'][_0x552ad5['name']]=_0x552ad5);
return _0x552ad5;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x14de9a){
_0x14de9a['name']&&delete this['namedEntities'][_0x14de9a['name']];
_0x14de9a['_killed']=!0x0;
_0x14de9a['type']=ig['Entity']['TYPE']['NONE'];
_0x14de9a['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x14de9a['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x14de9a);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0xd08b07=0x0;
_0xd08b07<this['_deferredKill']['length'];
_0xd08b07++)this['_deferredKill'][_0xd08b07]['erase'](),this['entities']['erase'](this['_deferredKill'][_0xd08b07]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x4d92fd in this['backgroundAnims']){
var _0xd08b07=this['backgroundAnims'][_0x4d92fd],_0x3b75e6;
for(_0x3b75e6 in _0xd08b07)_0xd08b07[_0x3b75e6]['update']();

}
},'updateEntities':function(){
for(var _0x459626=0x0;
_0x459626<this['entities']['length'];
_0x459626++){
var _0x3df893=this['entities'][_0x459626];
_0x3df893['_killed']||_0x3df893['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x37637f;
for(_0x37637f=0x0;
_0x37637f<this['backgroundMaps']['length'];
_0x37637f++){
var _0x58ede3=this['backgroundMaps'][_0x37637f];
if(_0x58ede3['foreground'])break;
_0x58ede3['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x58ede3['draw']();

}this['drawEntities']();
for(_0x37637f;
_0x37637f<this['backgroundMaps']['length'];
_0x37637f++)_0x58ede3=this['backgroundMaps'][_0x37637f],_0x58ede3['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x58ede3['draw']();

},'drawEntities':function(){
for(var _0x1321e1=0x0;
_0x1321e1<this['entities']['length'];
_0x1321e1++)this['entities'][_0x1321e1]['draw']();

},'checkEntities':function(){
for(var _0x462b18={

},_0x4f1698=0x0;
_0x4f1698<this['entities']['length'];
_0x4f1698++){
var _0x3fb2bb=this['entities'][_0x4f1698];
if(!(_0x3fb2bb['type']==ig['Entity']['TYPE']['NONE']&&_0x3fb2bb['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x3fb2bb['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x187268={

},_0x5478b4=Math['floor'](_0x3fb2bb['pos']['y']/this['cellSize']),_0x28821b=Math['floor']((_0x3fb2bb['pos']['x']+_0x3fb2bb['size']['x'])/this['cellSize'])+0x1,_0x5bdda7=Math['floor']((_0x3fb2bb['pos']['y']+_0x3fb2bb['size']['y'])/this['cellSize'])+0x1,_0x4e0d6e=Math['floor'](_0x3fb2bb['pos']['x']/this['cellSize']);
_0x4e0d6e<_0x28821b;
_0x4e0d6e++)for(var _0x5ea936=_0x5478b4;
_0x5ea936<_0x5bdda7;
_0x5ea936++)if(_0x462b18[_0x4e0d6e])if(_0x462b18[_0x4e0d6e][_0x5ea936]){
for(var _0x2cb23c=_0x462b18[_0x4e0d6e][_0x5ea936],_0x4e071b=0x0;
_0x4e071b<_0x2cb23c['length'];
_0x4e071b++)_0x3fb2bb['touches'](_0x2cb23c[_0x4e071b])&&!_0x187268[_0x2cb23c[_0x4e071b]['id']]&&(_0x187268[_0x2cb23c[_0x4e071b]['id']]=!0x0,ig['Entity']['checkPair'](_0x3fb2bb,_0x2cb23c[_0x4e071b]));
_0x2cb23c['push'](_0x3fb2bb);

}else _0x462b18[_0x4e0d6e][_0x5ea936]=[_0x3fb2bb];
else _0x462b18[_0x4e0d6e]={

},_0x462b18[_0x4e0d6e][_0x5ea936]=[_0x3fb2bb];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x42f10f,_0x1e0538){
return _0x42f10f['zIndex']-_0x1e0538['zIndex'];

},'POS_X':function(_0x4f7791,_0x22a8d8){
return _0x4f7791['pos']['x']+_0x4f7791['size']['x']-(_0x22a8d8['pos']['x']+_0x22a8d8['size']['x']);

},'POS_Y':function(_0x57a5cd,_0x4798e5){
return _0x57a5cd['pos']['y']+_0x57a5cd['size']['y']-(_0x4798e5['pos']['y']+_0x4798e5['size']['y']);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x2ce563,_0xaf3bc7){
_0xaf3bc7['imageSmoothingEnabled']=_0xaf3bc7['msImageSmoothingEnabled']=_0xaf3bc7['mozImageSmoothingEnabled']=_0xaf3bc7['oImageSmoothingEnabled']=!0x1;
_0x2ce563['style']['imageRendering']='-moz-crisp-edges';
_0x2ce563['style']['imageRendering']='-o-crisp-edges';
_0x2ce563['style']['imageRendering']='-webkit-optimize-contrast';
_0x2ce563['style']['imageRendering']='crisp-edges';
_0x2ce563['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0xf68237,_0x893b35){
_0x893b35['imageSmoothingEnabled']=_0x893b35['msImageSmoothingEnabled']=_0x893b35['mozImageSmoothingEnabled']=_0x893b35['oImageSmoothingEnabled']=!0x0;
_0xf68237['style']['imageRendering']='';
_0xf68237['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x45f9ff=!0x1;
try{
_0x45f9ff=window['self']!==window['top'],!0x1===_0x45f9ff&&(_0x45f9ff=0x0<window['frames']['length']);

}catch(_0x12dda8){
_0x45f9ff=!0x0;

}ig['Input']['inject']({
'keydown':function(_0xd344d7){
var _0x5ab31f=_0xd344d7['target']['tagName'];
if(!('INPUT'==_0x5ab31f||'TEXTAREA'==_0x5ab31f))if(_0x5ab31f='keydown'==_0xd344d7['type']?_0xd344d7['keyCode']:0x2==_0xd344d7['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x45f9ff&&0x0>_0x5ab31f&&window['focus'](),('touchstart'==_0xd344d7['type']||'mousedown'==_0xd344d7['type'])&&this['mousemove'](_0xd344d7),_0x5ab31f=this['bindings'][_0x5ab31f])this['actions'][_0x5ab31f]=!0x0,this['locks'][_0x5ab31f]||(this['presses'][_0x5ab31f]=!0x0,this['locks'][_0x5ab31f]=!0x0),_0xd344d7['stopPropagation'](),_0xd344d7['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x5317ff){
var _0x4cf23f=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x787afe={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x787afe=ig['system']['canvas']['getBoundingClientRect']());
_0x5317ff=_0x5317ff['touches']?_0x5317ff['touches'][0x0]:_0x5317ff;
this['mouse']['x']=(_0x5317ff['clientX']-_0x787afe['left'])/_0x4cf23f;
this['mouse']['y']=(_0x5317ff['clientY']-_0x787afe['top'])/_0x4cf23f;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x401029){

}
},'keyup':function(_0x20b663){
var _0x526de1=_0x20b663['target']['tagName'];
if(!('INPUT'==_0x526de1||'TEXTAREA'==_0x526de1))if(_0x526de1=this['bindings']['keyup'==_0x20b663['type']?_0x20b663['keyCode']:0x2==_0x20b663['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x526de1]=!0x0;
_0x20b663['stopPropagation']();
_0x20b663['preventDefault']();
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x555abf){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'cambridge','source':'media/fonts/cambridgeround'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x264bb4=document['createElement']('style');
_0x264bb4['type']='text/css';
for(var _0x3cf792='',_0x4cae0e=0x0;
_0x4cae0e<this['fonts']['length'];
_0x4cae0e++)var _0x28d401=this['fonts'][_0x4cae0e],_0x3cf792=_0x3cf792+('@font-face\x20{
font-family:\x20\x27'+_0x28d401['name']+'\x27;
src:\x20url(\x27'+_0x28d401['source']+'.eot\x27);
src:\x20url(\x27'+_0x28d401['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x28d401['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x28d401['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x28d401['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x28d401['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x264bb4['appendChild'](document['createTextNode'](_0x3cf792));
document['head']['appendChild'](_0x264bb4);

}
},'isValid':function(){
for(var _0x44edfc=0x0;
_0x44edfc<this['fonts']['length'];
_0x44edfc++)if(!this['_isValidName'](this['fonts'][_0x44edfc]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x526471){
return-0x1==_0x526471['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x37696d,_0x137a26){
this['onload']=_0x37696d;
this['onerror']=_0x137a26;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x599fd9=[],_0xefb337=0x0;
_0xefb337<this['fontInfo']['fonts']['length'];
_0xefb337++){
var _0x55d1cd=new FontFaceObserver(this['fontInfo']['fonts'][_0xefb337]['name']);
_0x599fd9['push'](_0x55d1cd['load']());

}Promise['all'](_0x599fd9)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0xf0888d,_0x12005a,_0x1333e5,_0x2c0037){
if(this['JQUERYAVAILABLE'])_0xf0888d['on'](_0x12005a,_0x1333e5);
else _0xf0888d['addEventListener'](_0x12005a,_0x1333e5,_0x2c0037);

},'create':function(_0x1ba4cc){
return this['JQUERYAVAILABLE']?$('<'+_0x1ba4cc+'>'):ig['$new'](_0x1ba4cc);

},'getElementByClass':function(_0x3ed12c){
return this['JQUERYAVAILABLE']?$('.'+_0x3ed12c):document['getElementsByClassName'](_0x3ed12c);

},'getElementById':function(_0x1a7608){
return this['JQUERYAVAILABLE']?0x0<$(_0x1a7608)['length']?$(_0x1a7608):null:ig['$'](_0x1a7608);

},'appendChild':function(_0x2ff983,_0x4a3c43){
this['JQUERYAVAILABLE']?_0x2ff983['append'](_0x4a3c43):_0x2ff983['appendChild'](_0x4a3c43);

},'appendToBody':function(_0x1362ab){
this['JQUERYAVAILABLE']?$('body')['append'](_0x1362ab):document['body']['appendChild'](_0x1362ab);

},'resize':function(_0x1587f4,_0x2bdced,_0x3d36db){
if(this['JQUERYAVAILABLE'])_0x1587f4['width'](_0x2bdced['toFixed'](0x2)),_0x1587f4['height'](_0x3d36db['toFixed'](0x2));
else{
var _0x15ac1e=_0x1587f4['style']['visibility'];
_0x2bdced='width:'+_0x2bdced['toFixed'](0x2)+'px;
\x20height:'+_0x3d36db['toFixed'](0x2)+'px;
';
this['attr'](_0x1587f4,'style',_0x2bdced);
_0x1587f4['style']['visibility']=_0x15ac1e;

}
},'resizeOffsetLeft':function(_0x516d2d,_0x2d6fd4,_0x5617f3,_0x5d8951){
if(this['JQUERYAVAILABLE'])_0x516d2d['width'](_0x2d6fd4['toFixed'](0x2)),_0x516d2d['height'](_0x5617f3['toFixed'](0x2)),_0x516d2d['css']('left',_0x5d8951);
else{
var _0x1b1617=_0x516d2d['style']['visibility'];
_0x2d6fd4='width:'+_0x2d6fd4['toFixed'](0x2)+'px;
\x20height:'+_0x5617f3['toFixed'](0x2)+'px;
\x20left:\x20'+_0x5d8951['toFixed'](0x2)+'px;
';
this['attr'](_0x516d2d,'style',_0x2d6fd4);
_0x516d2d['style']['visibility']=_0x1b1617;

}
},'resizeOffset':function(_0x62cd08,_0x563992,_0x5b5017,_0x3f9d3a,_0x1bcd78){
if(this['JQUERYAVAILABLE'])_0x62cd08['width'](_0x563992['toFixed'](0x2)),_0x62cd08['height'](_0x5b5017['toFixed'](0x2)),_0x62cd08['css']('left',_0x3f9d3a),_0x62cd08['css']('top',_0x1bcd78);
else{
var _0x5c9578=_0x62cd08['style']['visibility'];
_0x563992='width:'+_0x563992['toFixed'](0x2)+'px;
\x20height:'+_0x5b5017['toFixed'](0x2)+'px;
\x20left:\x20'+_0x3f9d3a['toFixed'](0x2)+'px;
\x20top:\x20'+_0x1bcd78['toFixed'](0x2)+'px;
';
this['attr'](_0x62cd08,'style',_0x563992);
_0x62cd08['style']['visibility']=_0x5c9578;

}
},'css':function(_0x37f92c,_0x2210fe){
if(this['JQUERYAVAILABLE'])_0x37f92c['css'](_0x2210fe);
else{
var _0x266bb4='',_0x1d9895;
for(_0x1d9895 in _0x2210fe)_0x266bb4+=_0x1d9895+':'+_0x2210fe[_0x1d9895]+';
';
this['attr'](_0x37f92c,'style',_0x266bb4);

}
},'getOffsets':function(_0x166201){
return this['JQUERYAVAILABLE']?(_0x166201=_0x166201['offset'](),{
'left':_0x166201['left'],'top':_0x166201['top']
}):{
'left':_0x166201['offsetLeft'],'top':_0x166201['offsetTop']
};

},'attr':function(_0x2cf7b1,_0x5d816b,_0x192044){
if('undefined'===typeof _0x192044)return this['JQUERYAVAILABLE']?_0x2cf7b1['attr'](_0x5d816b):_0x2cf7b1['getAttribute'](_0x5d816b);
this['JQUERYAVAILABLE']?_0x2cf7b1['attr'](_0x5d816b,_0x192044):_0x2cf7b1['setAttribute'](_0x5d816b,_0x192044);

},'show':function(_0x19ef60){
_0x19ef60&&'undefined'!==typeof _0x19ef60&&(this['JQUERYAVAILABLE']?(_0x19ef60['show'](),_0x19ef60['css']('visibility','visible')):_0x19ef60&&(_0x19ef60['style']?_0x19ef60['style']['visibility']='visible':_0x19ef60[0x0]&&(_0x19ef60[0x0]['style']['visibility']='visible')));

},'hide':function(_0x34053e){
_0x34053e&&'undefined'!==typeof _0x34053e&&(this['JQUERYAVAILABLE']?(_0x34053e['hide'](),_0x34053e['css']('visibility','hidden')):_0x34053e&&(_0x34053e['style']?_0x34053e['style']['visibility']='hidden':_0x34053e[0x0]&&(_0x34053e[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x3b55bc){
for(var _0x5c86e6=window['location']['search']['substring'](0x1)['split']('&'),_0x50a8c8=0x0;
_0x50a8c8<_0x5c86e6['length'];
_0x50a8c8++){
var _0x5a0b2a=_0x5c86e6[_0x50a8c8]['split']('=');
if(decodeURIComponent(_0x5a0b2a[0x0])==_0x3b55bc)return decodeURIComponent(_0x5a0b2a[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x3f17ad=this['getQueryVariable']('device');
if(_0x3f17ad)switch(_0x3f17ad){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x302e85=this['getQueryVariable']('force-rotate');
if(_0x302e85)switch(_0x302e85){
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
Vector2=function(_0x3c5d24,_0x1d602a){
this['x']=_0x3c5d24||0x0;
this['y']=_0x1d602a||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x542269){
typeof _0x542269===this['valType']&&(this['y']=_0x542269);
return this['y'];

},'col':function(_0x2d0632){
typeof _0x2d0632===this['valType']&&(this['x']=_0x2d0632);
return this['x'];

},'add':function(_0x4fdd12){
_0x4fdd12 instanceof Vector2?(this['x']+=_0x4fdd12['x'],this['y']+=_0x4fdd12['y']):(this['x']+=_0x4fdd12,this['y']+=_0x4fdd12);
return this;

},'sub':function(_0x57843e){
_0x57843e instanceof Vector2?(this['x']-=_0x57843e['x'],this['y']-=_0x57843e['y']):(this['x']-=_0x57843e,this['y']-=_0x57843e);
return this;

},'mul':function(_0x427379){
_0x427379 instanceof Vector2?(this['x']*=_0x427379['x'],this['y']*=_0x427379['y']):(this['x']*=_0x427379,this['y']*=_0x427379);
return this;

},'div':function(_0x3137ee){
_0x3137ee instanceof Vector2?(0x0!=_0x3137ee['x']&&(this['x']/=_0x3137ee['x']),0x0!=_0x3137ee['y']&&(this['y']/=_0x3137ee['y'])):0x0!=_0x3137ee&&(this['x']/=_0x3137ee,this['y']/=_0x3137ee);
return this;

},'equals':function(_0x1fcc5b){
return this['x']==_0x1fcc5b['x']&&this['y']==_0x1fcc5b['y'];

},'dot':function(_0x25ef69){
return this['x']*_0x25ef69['x']+this['y']*_0x25ef69['y'];

},'cross':function(_0x3d0819){
return this['x']*_0x3d0819['y']-this['y']*_0x3d0819['x'];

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

},'angleTo':function(_0x59b5a8){
return Math['acos'](this['dot'](_0x59b5a8)/(this['length']()*_0x59b5a8['length']()));

},'toArray':function(_0x4254db){
return[this['x'],this['y']]['slice'](0x0,_0x4254db||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x55447a,_0x53bdd5){
this['x']=_0x55447a;
this['y']=_0x53bdd5;
return this;

},'unit':function(){
var _0xf7f758=this['length']();
if(0x0<_0xf7f758)return new Vector2(this['x']/_0xf7f758,this['y']/_0xf7f758);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x1f2a55=this['x'];
this['x']=-this['y'];
this['y']=_0x1f2a55;
return this;

},'turnLeft':function(){
var _0x50cfd1=this['x'];
this['x']=this['y'];
this['y']=-_0x50cfd1;
return this;

},'rotate':function(_0x2c2d39){
var _0x16aecf=this['clone']();
this['x']=_0x16aecf['x']*Math['cos'](_0x2c2d39)-_0x16aecf['y']*Math['sin'](_0x2c2d39);
this['y']=_0x16aecf['x']*Math['sin'](_0x2c2d39)+_0x16aecf['y']*Math['cos'](_0x2c2d39);
return this;

}
};
Vector2['negative']=function(_0x4034ee){
return new Vector2(-_0x4034ee['x'],-_0x4034ee['y']);

};
Vector2['add']=function(_0x36f427,_0x4aadee){
return _0x4aadee instanceof Vector2?new Vector2(_0x36f427['x']+_0x4aadee['x'],_0x36f427['y']+_0x4aadee['y']):new Vector2(_0x36f427['x']+v,_0x36f427['y']+v);

};
Vector2['subtract']=function(_0x269310,_0x48e97e){
return _0x48e97e instanceof Vector2?new Vector2(_0x269310['x']-_0x48e97e['x'],_0x269310['y']-_0x48e97e['y']):new Vector2(_0x269310['x']-v,_0x269310['y']-v);

};
Vector2['multiply']=function(_0x214cd5,_0xd0e4f1){
return _0xd0e4f1 instanceof Vector2?new Vector2(_0x214cd5['x']*_0xd0e4f1['x'],_0x214cd5['y']*_0xd0e4f1['y']):new Vector2(_0x214cd5['x']*v,_0x214cd5['y']*v);

};
Vector2['divide']=function(_0x464d11,_0x26542e){
return _0x26542e instanceof Vector2?new Vector2(_0x464d11['x']/_0x26542e['x'],_0x464d11['y']/_0x26542e['y']):new Vector2(_0x464d11['x']/v,_0x464d11['y']/v);

};
Vector2['equals']=function(_0x3b7337,_0xddb992){
return _0x3b7337['x']==_0xddb992['x']&&_0x3b7337['y']==_0xddb992['y'];

};
Vector2['dot']=function(_0x18577c,_0xab8fc4){
return _0x18577c['x']*_0xab8fc4['x']+_0x18577c['y']*_0xab8fc4['y'];

};
Vector2['cross']=function(_0x8e7b69,_0x46a876){
return _0x8e7b69['x']*_0x46a876['y']-_0x8e7b69['y']*_0x46a876['x'];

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
},'init':function(_0x43b8d6){
this['domHandler']=_0x43b8d6;
if('undefined'===typeof _0x43b8d6)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x268b32=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x268b32['x'],this['mobile']['actualSize']['y']/_0x268b32['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x3dc12e=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x3dc12e=_0x3dc12e['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x268b32['x']*_0x3dc12e;
this['mobile']['actualSize']['y']=_0x268b32['y']*_0x3dc12e;
this['scaleRatioMultiplier']['x']=_0x3dc12e;
this['scaleRatioMultiplier']['y']=_0x3dc12e;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x268b32=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x268b32['x'],this['desktop']['actualSize']['y']/_0x268b32['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x3dc12e=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x3dc12e=_0x3dc12e['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x268b32['x']*_0x3dc12e,this['desktop']['actualSize']['y']=_0x268b32['y']*_0x3dc12e,this['scaleRatioMultiplier']['x']=_0x3dc12e,this['scaleRatioMultiplier']['y']=_0x3dc12e);

},'resizeLayers':function(){
for(var _0x25532a=0x0;
_0x25532a<this['coreDivsToResize']['length'];
_0x25532a++){
var _0x821bec=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x25532a]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x2f9dbf=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x14e232=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x2f9dbf&&(_0x2f9dbf=0x0);
0x0>_0x14e232&&(_0x14e232=0x0);
ig['domHandler']['resizeOffset'](_0x821bec,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x2f9dbf,_0x14e232);
var _0x5e3d24=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x821bec,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x5e3d24=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x2f9dbf=Math['min'](_0x5e3d24['x'],_0x5e3d24['y']),_0x5e3d24=this['mobile']['actualResolution']['y']*_0x2f9dbf,_0x8ea54a=this['mobile']['actualResolution']['x']*_0x2f9dbf,_0x2f9dbf=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x5e3d24/0x2),_0x14e232=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x8ea54a/0x2);
0x0>_0x2f9dbf&&(_0x2f9dbf=0x0);
0x0>_0x14e232&&(_0x14e232=0x0);
ig['domHandler']['resizeOffset'](_0x821bec,Math['floor'](_0x5e3d24),Math['floor'](_0x8ea54a),_0x2f9dbf,_0x14e232);

}
}else ig['domHandler']['resize'](_0x821bec,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x821bec,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x2f9dbf=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x14e232=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x2f9dbf&&(_0x2f9dbf=0x0),0x0>_0x14e232&&(_0x14e232=0x0),ig['domHandler']['resizeOffset'](_0x821bec,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x2f9dbf,_0x14e232));

}for(var _0x5cdcee in this['adsToResize'])_0x25532a=ig['domHandler']['getElementById']('#'+_0x5cdcee),_0x821bec=ig['domHandler']['getElementById']('#'+_0x5cdcee+'-Box'),_0x5e3d24=(window['innerWidth']-this['adsToResize'][_0x5cdcee]['box-width'])/0x2+'px',_0x2f9dbf=(window['innerHeight']-this['adsToResize'][_0x5cdcee]['box-height'])/0x2+'px',_0x25532a&&ig['domHandler']['css'](_0x25532a,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x821bec&&ig['domHandler']['css'](_0x821bec,{
'left':_0x5e3d24,'top':_0x2f9dbf
});
_0x25532a=ig['domHandler']['getElementById']('#canvas');
_0x821bec=ig['domHandler']['getOffsets'](_0x25532a);
_0x25532a=_0x821bec['left'];
_0x821bec=_0x821bec['top'];
_0x5e3d24=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x5cdcee in this['dynamicClickableEntityDivs']){
_0x2f9dbf=ig['domHandler']['getElementById']('#'+_0x5cdcee);
if(ig['ua']['mobile']){
var _0x8ea54a=this['dynamicClickableEntityDivs'][_0x5cdcee]['entity_pos_x'],_0x482339=this['dynamicClickableEntityDivs'][_0x5cdcee]['entity_pos_y'],_0x265484=this['dynamicClickableEntityDivs'][_0x5cdcee]['width'],_0x14e232=this['dynamicClickableEntityDivs'][_0x5cdcee]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x8ea54a=Math['floor'](_0x25532a+_0x8ea54a*this['scaleRatioMultiplier']['x'])+'px',_0x482339=Math['floor'](_0x821bec+_0x482339*this['scaleRatioMultiplier']['y'])+'px',_0x265484=Math['floor'](_0x265484*this['scaleRatioMultiplier']['x'])+'px',_0x14e232=Math['floor'](_0x14e232*this['scaleRatioMultiplier']['y'])+'px'):(_0x8ea54a=Math['floor'](_0x8ea54a*this['sizeRatio']['x'])+'px',_0x482339=Math['floor'](_0x482339*this['sizeRatio']['y'])+'px',_0x265484=Math['floor'](_0x265484*this['sizeRatio']['x'])+'px',_0x14e232=Math['floor'](_0x14e232*this['sizeRatio']['y'])+'px');

}else _0x8ea54a=this['dynamicClickableEntityDivs'][_0x5cdcee]['entity_pos_x'],_0x482339=this['dynamicClickableEntityDivs'][_0x5cdcee]['entity_pos_y'],_0x265484=this['dynamicClickableEntityDivs'][_0x5cdcee]['width'],_0x14e232=this['dynamicClickableEntityDivs'][_0x5cdcee]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x8ea54a=Math['floor'](_0x8ea54a*this['sizeRatio']['x'])+'px',_0x482339=Math['floor'](_0x482339*this['sizeRatio']['y'])+'px',_0x265484=Math['floor'](_0x265484*this['sizeRatio']['x'])+'px',_0x14e232=Math['floor'](_0x14e232*this['sizeRatio']['y'])+'px'):(_0x8ea54a=Math['floor'](_0x25532a+_0x8ea54a*this['scaleRatioMultiplier']['x'])+'px',_0x482339=Math['floor'](_0x821bec+_0x482339*this['scaleRatioMultiplier']['y'])+'px',_0x265484=Math['floor'](_0x265484*this['scaleRatioMultiplier']['x'])+'px',_0x14e232=Math['floor'](_0x14e232*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x2f9dbf,{
'float':'left','position':'absolute','left':_0x8ea54a,'top':_0x482339,'width':_0x265484,'height':_0x14e232,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x5cdcee]['font-size']&&ig['domHandler']['css'](_0x2f9dbf,{
'font-size':this['dynamicClickableEntityDivs'][_0x5cdcee]['font-size']*_0x5e3d24+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x47de7e=!0x1,_0x47de7e=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x178a02=this['domHandler']['getElementById']('#orientate'),_0x552661=this['domHandler']['getElementById']('#game');
_0x47de7e?(this['domHandler']['show'](_0x178a02),this['domHandler']['hide'](_0x552661),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x552661),this['domHandler']['hide'](_0x178a02),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x5685ea in this['adsToResize']){
var _0xa279d=ig['domHandler']['getElementById']('#'+_0x5685ea),_0x40ee71=ig['domHandler']['getElementById']('#'+_0x5685ea+'-Box'),_0x30090e=(window['innerWidth']-this['adsToResize'][_0x5685ea]['box-width'])/0x2+'px',_0x33274c=(window['innerHeight']-this['adsToResize'][_0x5685ea]['box-height'])/0x2+'px';
_0xa279d&&ig['domHandler']['css'](_0xa279d,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x40ee71&&ig['domHandler']['css'](_0x40ee71,{
'left':_0x30090e,'top':_0x33274c
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x21bfd1){
_0x21bfd1['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x1bb2da){
_0x1bb2da['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x452e64){
_0x452e64['preventDefault']();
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
document['ontouchmove']=function(_0x1d5260){
window['scrollTo'](0x0,0x1);
_0x1d5260['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x57a7a5=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x19654b='ontouchstart'in document['documentElement'];
if(_0x57a7a5&&_0x19654b){
var _0x33cb8e=_0x57a7a5=!0x1,_0x6c650e=0x0,_0x16f0e8=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x57a7a5=!0x0);

}catch(_0x4c98d5){

}try{
if(_0x57a7a5)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0xbe3be3){

}_0x57a7a5=document['head']||document['body'];
_0x19654b=document['createElement']('style');
_0x19654b['type']='text/css';
_0x19654b['styleSheet']?_0x19654b['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x19654b['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x57a7a5['appendChild'](_0x19654b);
try{
addEventListener('test',null,{
get 'passive'(){
_0x33cb8e=!0x0;

}
});

}catch(_0x33e4ee){

}document['addEventListener']('touchstart',function(_0x2ff966){
0x1===_0x2ff966['touches']['length']&&(_0x6c650e=_0x2ff966['touches'][0x0]['clientY'],_0x16f0e8=0x0===window['pageYOffset']);

},!!_0x33cb8e&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x2af252){
var _0x3ebee0;
if(_0x3ebee0=_0x16f0e8){
_0x16f0e8=!0x1;
_0x3ebee0=_0x2af252['touches'][0x0]['clientY'];
var _0x1b7415=_0x3ebee0-_0x6c650e;
_0x3ebee0=(_0x6c650e=_0x3ebee0,0x0<_0x1b7415);

}if(_0x3ebee0)return _0x2af252['preventDefault']();

},!!_0x33cb8e&&{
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
},'run':function(_0x16394d,_0x517f5a){
if(this['apiAvailable'][_0x16394d])this['apiAvailable'][_0x16394d](_0x517f5a);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x4212ca){
this['debug']&&console['log']('play\x20sound\x20',_0x4212ca);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x39793f){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x39793f?this['stayMuteFlag']=!0x0:_0x39793f&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x43463b){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x43463b?this['stayMuteFlag']=!0x1:_0x43463b&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x371f97,_0x1239f2){
this['parent'](_0x371f97,_0x1239f2);
for(var _0x46d00d in _0x371f97)this['soundList'][_0x46d00d]=_0x46d00d,ig['music']['add'](_0x371f97[_0x46d00d]['path']+'.*',_0x46d00d);
_0x1239f2&&_0x1239f2['loop']&&(ig['music']['loop']=_0x1239f2['loop']);

},'play':function(_0xa5ccea){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0xa5ccea?ig['music']['play'](_0xa5ccea):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x46b73a){
console['log']('impactmusic:',_0x46b73a);
ig['music']['volume']=0x0>_0x46b73a?0x0:isNaN(_0x46b73a)?0x1:0x1<_0x46b73a?0x1:_0x46b73a;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x3af763){
this['parent'](_0x3af763);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x72877f){
this['parent'](_0x72877f);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x1389b3,_0x48b163){
this['parent'](_0x1389b3,_0x48b163);
for(var _0x506753 in _0x1389b3){
var _0x1c140b=new ig['Sound'](_0x1389b3[_0x506753]['path']+'.*');
this['soundList'][_0x506753]=_0x1c140b;

}
},'play':function(_0xb08d1){
this['stayMuteFlag']||('object'===typeof _0xb08d1?(console['log'](_0xb08d1+'\x20exists'),_0xb08d1['play']()):'string'===typeof _0xb08d1&&this['soundList'][_0xb08d1]['play']());

},'stop':function(_0x3653f4){
this['parent'](_0x3653f4);
_0x3653f4['stop']();

},'volume':function(_0x4e67ad){
ig['soundManager']['volume']=0x0>_0x4e67ad?0x0:isNaN(_0x4e67ad)?0x1:0x1<_0x4e67ad?0x1:_0x4e67ad;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x3fd2f5){
this['parent'](_0x3fd2f5);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x22b985){
this['parent'](_0x22b985);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x54ff99,_0x4801a3){
this['parent'](_0x54ff99,_0x4801a3);
for(var _0x304e36 in _0x54ff99){
var _0x29cd04=_0x54ff99[_0x304e36]['path'],_0x29cd04=new Howl({
'src':[_0x29cd04+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x29cd04+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x304e36]=_0x29cd04;

}
},'play':function(_0x48e436){
Howler['ctx']&&'running'!==Howler['ctx']['state']||this['stayMuteFlag']||('object'===typeof _0x48e436?_0x48e436['play']():'string'===typeof _0x48e436&&this['soundList'][_0x48e436]['play']());

},'stop':function(_0x3a3482){
this['parent'](_0x3a3482);
'object'===typeof _0x3a3482?_0x3a3482['stop']():'string'===typeof _0x3a3482&&this['soundList'][_0x3a3482]['stop']();

},'volume':function(_0x34ff9e){
for(var _0x50bfa0 in this['soundList']){
if(0x0>_0x34ff9e){
this['soundList'][_0x50bfa0]['volume'](0x0);
break;

}isNaN(_0x34ff9e)?this['soundList'][_0x50bfa0]['volume'](0x1):0x1<_0x34ff9e?this['soundList'][_0x50bfa0]['volume'](0x1):this['soundList'][_0x50bfa0]['volume'](_0x34ff9e);

}
},'getVolume':function(){
for(var _0x24b67a in this['soundList'])return this['soundList'][_0x24b67a]['volume']();

},'mute':function(_0x4565f9){
this['parent'](_0x4565f9);
Howler['mute'](!0x0);

},'unmute':function(_0x355c53){
this['parent'](_0x355c53);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x293290,_0x5b4eff){
this['parent'](_0x293290,_0x5b4eff);
for(var _0x1c7a24 in _0x293290){
var _0x27325e=_0x293290[_0x1c7a24]['path'],_0x27325e=new Howl({
'src':[_0x27325e+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x27325e+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x1c7a24]=_0x27325e;

}
},'play':function(_0xd71065){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0xd71065)this['bgmPlaying']=!0x0,_0xd71065['play']();
else if('string'===typeof _0xd71065)this['bgmPlaying']=!0x0,this['soundList'][_0xd71065]['play']();
else for(var _0x58005c in this['soundList']){
this['soundList'][_0x58005c]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x1ebd74){
this['parent'](_0x1ebd74);
if(this['bgmPlaying']){
for(var _0x4d6650 in this['soundList'])this['soundList'][_0x4d6650]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x295e71){
console['log']('howler',_0x295e71);
for(var _0x2907d6 in this['soundList']){
if(0x0>_0x295e71){
this['soundList'][_0x2907d6]['volume'](0x0);
break;

}isNaN(_0x295e71)?this['soundList'][_0x2907d6]['volume'](0x1):0x1<_0x295e71?this['soundList'][_0x2907d6]['volume'](0x1):this['soundList'][_0x2907d6]['volume'](_0x295e71);

}
},'getVolume':function(){
for(var _0x2ff798 in this['soundList'])return this['soundList'][_0x2ff798]['volume']();

},'mute':function(_0x371f1f){
this['parent'](_0x371f1f);
Howler['mute'](!0x0);

},'unmute':function(_0x21bfe1){
this['parent'](_0x21bfe1);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x24d558,_0x750261){
this['parent'](_0x24d558,_0x750261);
for(var _0x1735d2 in _0x24d558){
this['soundList'][_0x1735d2]=_0x1735d2;
var _0x2682fb=_0x24d558[_0x1735d2]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x2682fb+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x2682fb+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x24d558[_0x1735d2]['startMp3'],'end':_0x24d558[_0x1735d2]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x3743fb){
console['log']('jukebox:',_0x3743fb);
0x0>=_0x3743fb?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x3743fb)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x3743fb?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x3743fb);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x6a99c6){
this['parent'](_0x6a99c6);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x4888db){
this['parent'](_0x4888db);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x1e60a0){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x1c1ad3){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x17e298){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x1e60a0));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x1e60a0,this['initWebAudio'](_0x1e60a0));

},'initWebAudio':function(_0xd27fd2){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x80d5d4='start',_0x3558ec='stop',_0x4a90f4=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x4a90f4['start']&&(_0x80d5d4='noteOn');
this['webaudio']['compatibility']['start']=_0x80d5d4;
'function'!==typeof _0x4a90f4['stop']&&(_0x3558ec='noteOff');
this['webaudio']['compatibility']['stop']=_0x3558ec;
for(var _0x4b070e in _0xd27fd2){
this['soundList'][_0x4b070e]=_0x4b070e;
var _0x3558ec=_0xd27fd2[_0x4b070e]['path'],_0x80d5d4=_0x3558ec+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x353d96=_0x3558ec+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x353d96=_0x80d5d4):(_0x3558ec=navigator['userAgent']['toLowerCase'](),-0x1!=_0x3558ec['indexOf']('safari')&&-0x1>=_0x3558ec['indexOf']('chrome')&&(_0x353d96=_0x80d5d4),_0x3558ec['indexOf']('win64')&&(_0x353d96=_0x80d5d4));
var _0x1a8783=new XMLHttpRequest();
_0x1a8783['open']('GET',_0x353d96,!0x0);
_0x1a8783['responseType']='arraybuffer';
_0x1a8783['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x1a8783['response'],function(_0x6c138d){
this['webaudio']['buffer']=_0x6c138d;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x353d96+'\x22.');

});

}['bind'](this);
_0x1a8783['send']();
if(0x4==_0x1a8783['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0xc75199){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0xd27fd2));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x24f09c=function(){
var _0x447f12=webaudio['context'],_0xfccba5=_0x447f12['createBuffer'](0x1,0x1,0x5622),_0x4d4df4=_0x447f12['createBufferSource']();
_0x4d4df4['buffer']=_0xfccba5;
_0x4d4df4['connect'](_0x447f12['destination']);
'undefined'===typeof _0x4d4df4['start']?_0x4d4df4['noteOn'](0x0):_0x4d4df4['start'](0x0);
setTimeout(function(){
(_0x4d4df4['playbackState']===_0x4d4df4['PLAYING_STATE']||_0x4d4df4['playbackState']===_0x4d4df4['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x24f09c,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x24f09c,!0x1);

}
},'initHTML5Audio':function(_0x52903c){
if(this['useHTML5Audio']&&this['audio']){
var _0x558cf4=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x558cf4['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x558cf4['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x558cf4['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x558cf4['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x558cf4['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x558cf4['canPlayType']('audio/x-m4a;
')||_0x558cf4['canPlayType']('audio/m4a;
')||_0x558cf4['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x558cf4['canPlayType']('audio/x-mp4;
')||_0x558cf4['canPlayType']('audio/mp4;
')||_0x558cf4['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x558cf4['canPlayType']('audio/webm;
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
for(var _0x26ef2c in _0x52903c){
this['soundList'][_0x26ef2c]=_0x26ef2c;
var _0x11b6b4=_0x52903c[_0x26ef2c]['path'],_0x558cf4=_0x11b6b4+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x11b6b4=_0x11b6b4+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x31bb6a=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x31bb6a=_0x558cf4:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x31bb6a=_0x11b6b4);
if(_0x31bb6a){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x31bb6a=_0x11b6b4):(_0x52903c=navigator['userAgent']['toLowerCase'](),-0x1!=_0x52903c['indexOf']('safari')&&-0x1>=_0x52903c['indexOf']('chrome')&&(_0x31bb6a=_0x11b6b4));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x31bb6a;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x31bb6a;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x196a4f=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x196a4f,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x196a4f,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x4cb946,_0x3ea5e1){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x3ea5e1&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x39fc67='start',_0x4fd625='stop',_0x1e31eb=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x1e31eb['start']&&(_0x39fc67='noteOn');
this['webaudio']['compatibility']['start']=_0x39fc67;
'function'!==typeof _0x1e31eb['stop']&&(_0x4fd625='noteOff');
this['webaudio']['compatibility']['stop']=_0x4fd625;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x530de0){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x4cb946||isNaN(_0x4cb946))_0x4cb946=0x0,this['pausedTime']&&(_0x4cb946=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x4cb946,this['webaudio']['buffer']['duration']-_0x4cb946),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x4cb946));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x4cb946);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x4bdf13=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x4cb946)&&(_0x4cb946=0x0,this['pausedTime']&&(_0x4cb946=this['pausedTime'])),_0x39fc67=this['_duration']-_0x4cb946,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x52e832=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x52e832;

}this['play']();

}['bind'](this),0x3e8*_0x39fc67+this['playDelay']),0x4===_0x4bdf13['readyState']||!_0x4bdf13['readyState']&&navigator['isCocoonJS'])_0x4bdf13['readyState']=0x4,_0x4bdf13['currentTime']=_0x4cb946,_0x4bdf13['muted']=this['muteFlag']||_0x4bdf13['muted'],_0x4bdf13['volume']=this['_volume'],setTimeout(function(){
_0x4bdf13['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x89cafc=function(){
typeof('function'==this['play'])&&(this['play'](),_0x4bdf13['removeEventListener']('canplaythrough',_0x89cafc,!0x1));

}['bind'](this);
_0x4bdf13['addEventListener']('canplaythrough',_0x89cafc,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x4100ff=this['audio'];
0x4==_0x4100ff['readyState']&&(this['pausedTime']=_0x4100ff['currentTime'],_0x4100ff['currentTime']=0x0,_0x4100ff['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0xbc96d9){
if(isNaN(_0xbc96d9)||null==_0xbc96d9)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0xbc96d9,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x14c8c0){
this['parent'](_0x14c8c0);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x237ef6){
this['parent'](_0x237ef6);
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
},'btnSound':{
'path':'media/audio/play/click'
},'hitSound':{
'path':'media/audio/play/hit'
},'throwSound':{
'path':'media/audio/play/throw'
},'bossSound':{
'path':'media/audio/play/boss'
},'fallSound':{
'path':'media/audio/play/falling'
}
},'bgm':{
'background':{
'path':'media/audio/bgm','startOgg':0x0,'endOgg':21.463,'startMp3':0x0,'endMp3':21.463
}
},'bgmBoss':{
'background':{
'path':'media/audio/play/boss','startOgg':0x0,'endOgg':21.463,'startMp3':0x0,'endMp3':21.463
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-handler')['requires']('plugins.audio.impact-music-player','plugins.audio.impact-sound-player','plugins.audio.howler-player','plugins.audio.howler-music-player','plugins.audio.jukebox-player','plugins.audio.webaudio-music-player','plugins.audio.sound-info')['defines'](function(){
ig['SoundHandler']=ig['Class']['extend']({
'bgmPlayer':null,'sfxPlayer':null,'focusBlurMute':!0x1,'soundInfo':new SoundInfo(),'init':function(){
console['log']('Initiating\x20sound\x20handler');
this['initWindowHandler']();
ig['ua']['mobile']?(this['initPowerButtonFix'](),this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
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
Howler['_audioUnlocked']||Howler['_unlockAudio']();
ig&&ig['webaudio_ctx']&&ig['webaudio_ctx']['state']&&'running'!==ig['webaudio_ctx']['state']&&ig['webaudio_ctx']['resume']();
this['bgmPlayer']['webaudio']&&this['bgmPlayer']['webaudio']['context']&&this['bgmPlayer']['webaudio']['context']['state']&&'running'!==this['bgmPlayer']['webaudio']['context']['state']&&this['bgmPlayer']['webaudio']['context']['resume']();

},'checkBGM':function(){
return this['bgmPlayer']['stayMuteFlag'];

},'checkSFX':function(){
return this['sfxPlayer']['stayMuteFlag'];

},'muteSFX':function(_0xd59983){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0xd59983);

},'muteBGM':function(_0x3b37d4){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x3b37d4);

},'unmuteSFX':function(_0x54040f){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x54040f);

},'unmuteBGM':function(_0x4479f0){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x4479f0);

},'muteAll':function(_0x17569f){
this['muteSFX'](_0x17569f);
this['muteBGM'](_0x17569f);

},'unmuteAll':function(_0x2d2d0c){
this['unmuteSFX'](_0x2d2d0c);
this['unmuteBGM'](_0x2d2d0c);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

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
var _0x31868e=this['getHiddenProp']();
_0x31868e&&(_0x31868e=_0x31868e['replace'](/[H|h]idden/,'')+'visibilitychange',document['addEventListener'](_0x31868e,this['visChange']));
window['addEventListener']('pagehide',function(){
ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

},!0x1);
window['addEventListener']('pageshow',function(){
ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},!0x1);

},'getHiddenProp':function(){
var _0x5a02c1=['webkit','moz','ms','o'];
if('hidden'in document)return'hidden';
for(var _0x31e969=0x0;
_0x31e969<_0x5a02c1['length'];
_0x31e969++)if(_0x5a02c1[_0x31e969]+'Hidden'in document)return _0x5a02c1[_0x31e969]+'Hidden';
return null;

},'isHidden':function(){
var _0x4a329e=this['getHiddenProp']();
return!_0x4a329e?!0x1:document[_0x4a329e];

},'visChange':function(){
ig['soundHandler']['isHidden']()?ig['soundHandler']&&ig['soundHandler']['forceMuteAll']():ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x2bee6a;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x3839a7=this['bgmPlayer']['jukeboxPlayer'];
if(_0x3839a7){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x2bee6a=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x3b3cc6=0.1;
ig['ua']['mobile']&&(_0x3b3cc6=0.115,ig['ua']['android']&&(_0x3b3cc6=0.45,_0x2bee6a&&(_0x3b3cc6=0.3)));
_0x3839a7['settings']['spritemap']['music']&&(_0x2bee6a=_0x3839a7['settings']['spritemap']['music']['end']-_0x3b3cc6,_0x3839a7['getCurrentTime']()>=_0x2bee6a&&(_0x2bee6a=_0x3839a7['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x3839a7['play'](_0x2bee6a,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x3b3cc6)):_0x3839a7['setCurrentTime'](_0x2bee6a)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x2bee6a=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x3b3cc6=0.1,ig['ua']['mobile']&&(_0x3b3cc6=0.115,ig['ua']['android']&&(_0x3b3cc6=0.45,_0x2bee6a&&(_0x3b3cc6=0.3))),_0x3839a7=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x3839a7=0.05),ig['music']['currentTrack']&&(_0x2bee6a=ig['music']['currentTrack']['duration']-_0x3b3cc6,ig['music']['currentTrack']['currentTime']>=_0x2bee6a&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x3839a7,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x3b3cc6)):ig['music']['currentTrack']['currentTime']=_0x3839a7)));

}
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

},'isSet':function(_0xc3d8b8){
return null!==this['get'](_0xc3d8b8);

},'initUnset':function(_0x31738a,_0x3ee336){
null===this['get'](_0x31738a)&&this['set'](_0x31738a,_0x3ee336);

},'get':function(_0x5e3717){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x5e3717));

}catch(_0xf416c3){
return window['localStorage']['getItem'](_0x5e3717);

}
},'getInt':function(_0x3bc8ed){
return~~this['get'](_0x3bc8ed);

},'getFloat':function(_0x4d67be){
return parseFloat(this['get'](_0x4d67be));

},'getBool':function(_0x558a94){
return!!this['get'](_0x558a94);

},'key':function(_0x5342a9){
return this['isCapable']()?window['localStorage']['key'](_0x5342a9):null;

},'set':function(_0x32c2ce,_0x263892){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x32c2ce,JSON['stringify'](_0x263892));

}catch(_0x5170c6){
console['log'](_0x5170c6);

}
},'setHighest':function(_0x2edb4b,_0x8ec374){
_0x8ec374>this['getFloat'](_0x2edb4b)&&this['set'](_0x2edb4b,_0x8ec374);

},'remove':function(_0x1bae1e){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x1bae1e);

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
for(var _0x393937 in this['bindings']){
this[_0x393937]=_0x393937;
for(var _0x1a172e=0x0;
_0x1a172e<this['bindings'][_0x393937]['length'];
_0x1a172e++)ig['input']['bind'](this['bindings'][_0x393937][_0x1a172e],_0x393937);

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
for(var _0x6eec76 in this['bindings']){
this[_0x6eec76]=_0x6eec76;
for(var _0x336649=0x0;
_0x336649<this['bindings'][_0x6eec76]['length'];
_0x336649++)ig['input']['bind'](this['bindings'][_0x6eec76][_0x336649],_0x6eec76);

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
var _0x5e884f=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x5e884f&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x5e884f;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x2e645b){
return'object'==typeof _0x2e645b?_0x2e645b['pressed']:0x1==_0x2e645b;

},'buttonDown':function(_0x29f7b7){
if(_0x29f7b7=this['bindings'][_0x29f7b7])this['states'][_0x29f7b7]=!0x0,this['downLocks'][_0x29f7b7]||(this['presses'][_0x29f7b7]=!0x0,this['downLocks'][_0x29f7b7]=!0x0);

},'buttonUp':function(_0x225a63){
if((_0x225a63=this['bindings'][_0x225a63])&&this['downLocks'][_0x225a63]&&!this['upLocks'][_0x225a63])this['states'][_0x225a63]=!0x1,this['releases'][_0x225a63]=!0x0,this['upLocks'][_0x225a63]=!0x0;

},'clearPressed':function(){
for(var _0x122f71 in this['releases'])this['states'][_0x122f71]=!0x1,this['downLocks'][_0x122f71]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x248611,_0x569851){
this['bindings'][_0x248611]=_0x569851;

},'unbind':function(_0x253d29){
this['releases'][this['bindings'][_0x253d29]]=!0x0;
this['bindings'][_0x253d29]=null;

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

},'state':function(_0x2f4fab){
return this['states'][_0x2f4fab];

},'pressed':function(_0x2c3fe0){
return this['presses'][_0x2c3fe0];

},'released':function(_0x363615){
return this['releases'][_0x363615];

},'clamp':function(_0x33a574,_0x534aa5,_0x3f58a5){
return _0x33a574<_0x534aa5?_0x534aa5:_0x33a574>_0x3f58a5?_0x3f58a5:_0x33a574;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x3e4064 in this['bindings']){
for(var _0x3608f9=!0x1,_0x416099=0x0;
_0x416099<this['list']['length'];
_0x416099++){
var _0x46730b=this['list'][_0x416099];
if(_0x46730b&&_0x46730b['buttons']&&this['buttonPressed'](_0x46730b['buttons'][_0x3e4064])){
_0x3608f9=!0x0;
break;

}
}_0x3608f9?this['buttonDown'](_0x3e4064):this['buttonUp'](_0x3e4064);

}for(_0x416099=0x0;
_0x416099<this['list']['length'];
_0x416099++)if((_0x46730b=this['list'][_0x416099])&&_0x46730b['axes']){
_0x3e4064=_0x46730b['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x3608f9=_0x46730b['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x133ff9=_0x46730b['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x46730b=_0x46730b['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x3e4064)?0x0:_0x3e4064;
this['leftStick']['y']+=isNaN(_0x3608f9)?0x0:_0x3608f9;
this['rightStick']['x']+=isNaN(_0x133ff9)?0x0:_0x133ff9;
this['rightStick']['y']+=isNaN(_0x46730b)?0x0:_0x46730b;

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
for(var _0x46a1fa in this['bindings'])for(var _0x489da4=0x0;
_0x489da4<this['bindings'][_0x46a1fa]['length'];
_0x489da4++)ig['gamepadInput']['bind'](this['bindings'][_0x46a1fa][_0x489da4],_0x46a1fa);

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
for(var _0x22614a=[],_0xb65719=0x0;
_0xb65719<ig['multitouchInput']['touches']['length'];
_0xb65719++){
var _0x155acf=ig['multitouchInput']['touches'][_0xb65719];
_0x22614a['push']({
'x':_0x155acf['x'],'y':_0x155acf['y']
});

}return _0x22614a;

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

},'touchmove':function(_0x534b59){
if(ig['ua']['touchDevice']){
var _0x19c17=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3a223e=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x19c17=ig['system']['scale']*(_0x19c17/ ig['system']['realWidth']),_0x3a223e=ig['system']['scale']*(_0x3a223e/ ig['system']['realHeight']);
if(_0x534b59['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x534b59['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x2e1dfb={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2e1dfb=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x28e5ae=0x0;
_0x28e5ae<_0x534b59['touches']['length'];
_0x28e5ae++){
var _0x78012b=_0x534b59['touches'][_0x28e5ae];
_0x78012b&&this['touches']['push']({
'x':(_0x78012b['clientX']-_0x2e1dfb['left'])/_0x19c17,'y':(_0x78012b['clientY']-_0x2e1dfb['top'])/_0x3a223e
});

}
}else this['windowMove'](_0x534b59);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x429642){

}
},'touchdown':function(_0x2b6406){
var _0xf374b7=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2f3927=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0xf374b7=ig['system']['scale']*(_0xf374b7/ ig['system']['realWidth']),_0x2f3927=ig['system']['scale']*(_0x2f3927/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x2b6406);
else if(ig['ua']['touchDevice']&&_0x2b6406['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x2b6406['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x5aa195={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5aa195=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x5c9702=0x0;
_0x5c9702<_0x2b6406['touches']['length'];
_0x5c9702++){
var _0x589289=_0x2b6406['touches'][_0x5c9702];
_0x589289&&this['touches']['push']({
'x':(_0x589289['clientX']-_0x5aa195['left'])/_0xf374b7,'y':(_0x589289['clientY']-_0x5aa195['top'])/_0x2f3927
});

}
}
},'touchup':function(_0x33d021){
var _0x1bd257=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x1bd257=ig['system']['scale']*(_0x1bd257/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x33d021);
else{
this['lastEventUp']=_0x33d021;
var _0xa19e08={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xa19e08=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x33d021=(_0x33d021['changedTouches'][0x0]['clientX']-_0xa19e08['left'])/_0x1bd257;
for(_0x1bd257=0x0;
_0x1bd257<this['touches']['length'];
_0x1bd257++)this['touches'][_0x1bd257]['x']>=_0x33d021-0x28&&this['touches'][_0x1bd257]['x']<=_0x33d021+0x28&&this['touches']['splice'](_0x1bd257,0x1);

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3f7e4e){

}
},'windowKeyDown':function(_0x3fe79c){
var _0x4d9545=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x7d2013=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4d9545=ig['system']['scale']*(_0x4d9545/ ig['system']['realWidth']),_0x7d2013=ig['system']['scale']*(_0x7d2013/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x3a971f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3a971f=ig['system']['canvas']['getBoundingClientRect']());
_0x3fe79c=_0x3fe79c['changedTouches']?_0x3fe79c['changedTouches']:[_0x3fe79c];
for(var _0x354c71=0x0;
_0x354c71<_0x3fe79c['length'];
++_0x354c71){
for(var _0x1ee2bf=_0x3fe79c[_0x354c71],_0x174016='undefined'!=typeof _0x1ee2bf['identifier']?_0x1ee2bf['identifier']:'undefined'!=typeof _0x1ee2bf['pointerId']?_0x1ee2bf['pointerId']:0x1,_0x1d2eb6=(_0x1ee2bf['clientX']-_0x3a971f['left'])/_0x4d9545,_0x1ee2bf=(_0x1ee2bf['clientY']-_0x3a971f['top'])/_0x7d2013,_0x1c43d1=0x0;
_0x1c43d1<this['touches']['length'];
++_0x1c43d1)this['touches'][_0x1c43d1]['identifier']==_0x174016&&this['touches']['splice'](_0x1c43d1,0x1);
this['touches']['push']({
'x':_0x1d2eb6,'y':_0x1ee2bf,'identifier':_0x174016
});

}for(_0x4d9545=0x0;
_0x4d9545<this['touches']['length'];
_0x4d9545++);

}
},'windowKeyUp':function(_0x5bf7af){
_0x5bf7af='undefined'!=typeof _0x5bf7af['identifier']?_0x5bf7af['identifier']:'undefined'!=typeof _0x5bf7af['pointerId']?_0x5bf7af['pointerId']:0x1;
for(var _0x52ed4a=0x0;
_0x52ed4a<this['touches']['length'];
++_0x52ed4a)this['touches'][_0x52ed4a]['identifier']==_0x5bf7af&&this['touches']['splice'](_0x52ed4a,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x47b55f){

}
},'windowMove':function(_0x31c783){
var _0x30ef74=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1891ee=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x30ef74=ig['system']['scale']*(_0x30ef74/ ig['system']['realWidth']),_0x1891ee=ig['system']['scale']*(_0x1891ee/ ig['system']['realHeight']),_0x2e55b7={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2e55b7=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0xa0a6bd='undefined'!=typeof _0x31c783['identifier']?_0x31c783['identifier']:'undefined'!=typeof _0x31c783['pointerId']?_0x31c783['pointerId']:0x1,_0x1ec9bf=0x0;
_0x1ec9bf<this['touches']['length'];
++_0x1ec9bf)if(this['touches'][_0x1ec9bf]['identifier']==_0xa0a6bd){
var _0x4317fe=(_0x31c783['clientY']-_0x2e55b7['top'])/_0x1891ee;
this['touches'][_0x1ec9bf]['x']=(_0x31c783['clientX']-_0x2e55b7['left'])/_0x30ef74;
this['touches'][_0x1ec9bf]['y']=_0x4317fe;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x43afd3){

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

},'initUnset':function(_0x2d3106,_0x485f1d){
null===this['get'](_0x2d3106)&&this['set'](_0x2d3106,_0x485f1d);

},'set':function(_0x564442,_0x2a1cba){
this['tempData'][_0x564442]=JSON['stringify'](_0x2a1cba);

},'setHighest':function(_0xba288e,_0x2be8a6){
_0x2be8a6>this['getFloat'](_0xba288e)&&this['set'](_0xba288e,_0x2be8a6);

},'get':function(_0x2ead45){
return'undefined'==typeof this['tempData'][_0x2ead45]?null:JSON['parse'](this['tempData'][_0x2ead45]);

},'getInt':function(_0x190c6e){
return~~this['get'](_0x190c6e);

},'getFloat':function(_0x42aefe){
return parseFloat(this['get'](_0x42aefe));

},'getBool':function(_0x27edf3){
return!!this['get'](_0x27edf3);

},'isSet':function(_0x168954){
return null!==this['get'](_0x168954);

},'remove':function(_0x1c7a6c){
delete this['tempData'][_0x1c7a6c];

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

}catch(_0x489b2c){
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

},'press':function(_0x4318ac){
return ig['input']['pressed'](_0x4318ac)||this['gamepad']&&this['gamepad']['press'](_0x4318ac)?!0x0:!0x1;

},'held':function(_0x230bac){
return ig['input']['state'](_0x230bac)||this['gamepad']&&this['gamepad']['state'](_0x230bac)?!0x0:!0x1;

},'release':function(_0x3e9030){
return ig['input']['released'](_0x3e9030)||this['gamepad']&&this['gamepad']['released'](_0x3e9030)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x4b5a66,_0x38333c,_0x205e7f,_0x45b81c,_0x3b0743){
return _0x4b5a66['x']>_0x38333c+_0x45b81c||_0x4b5a66['x']<_0x38333c||_0x4b5a66['y']>_0x205e7f+_0x3b0743||_0x4b5a66['y']<_0x205e7f?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x2b0295){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x1c07a8){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x1c07a8);

},'storageGet':function(_0x1193b0){
return!this['localStorageSupport']?null:this['storage']['get'](_0x1193b0);

},'storageSet':function(_0x405956,_0x23c839){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x405956,_0x23c839);

},'assert':function(_0x4931d0,_0x306a9f,_0x5b9918){
if(_0x306a9f!==_0x5b9918)throw'actualValue:'+_0x306a9f+'\x20not\x20equal\x20to\x20testValue:'+_0x5b9918+'\x20at\x20'+_0x4931d0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.storage-manager')['requires']('impact.game','plugins.io.io-manager')['defines'](function(){
ig['Game']['prototype']['name']='MJS-Game';
ig['Game']['prototype']['version']='1.0';
ig['Game']['prototype']['sessionData']={

};
ig['Game']['prototype']['initData']=function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0,'musicPos':0x280,'musicVol':0x1,'soundPos':0x280,'soundVol':0x1
};

};
ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

};
ig['Game']['prototype']['loadAll']=function(){
var _0x41482d=this['storage']['get'](this['storageName']);
if(null===_0x41482d||'undefined'===typeof _0x41482d)_0x41482d=this['initData']();
for(var _0x17edce in _0x41482d)this['sessionData'][_0x17edce]=_0x41482d[_0x17edce];
this['storage']['set'](this['storageName'],_0x41482d);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x20e8a3=this['storage']['get'](this['storageName']),_0x2bfc52;
for(_0x2bfc52 in _0x20e8a3)_0x20e8a3[_0x2bfc52]=this['sessionData'][_0x2bfc52];
this['storage']['set'](this['storageName'],_0x20e8a3);

};
ig['Game']['prototype']['load']=function(_0x260ae6){
return this['storage']['get'](this['storageName'])[_0x260ae6];

};
ig['Game']['prototype']['save']=function(_0x40028e,_0x24619f){
var _0x145989=this['storage']['get'](this['storageName']);
_0x145989[_0x40028e]=_0x24619f;
this['storage']['set'](this['storageName'],_0x145989);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','splashDesktop':new ig['Image']('media/graphics/splash/desktop/loading.png'),'splashMobile':new ig['Image']('media/graphics/splash/mobile/loading.png'),'customAnim':new ig['AnimationSheet']('media/graphics/splash/loading/anim.png',0x100,0xa0),'border':new ig['Image']('media/graphics/splash/loading/border.png'),'bar':new ig['Image']('media/graphics/splash/loading/bar.png'),'barSize':{
'x':0x174,'y':0x29
},'resources':[new ig['Image']('media/graphics/backgrounds/desktop/background.jpg'),new ig['Image']('media/graphics/backgrounds/mobile/background.jpg'),new ig['Image']('media/graphics/game/axe-donethrow.png'),new ig['Image']('media/graphics/game/axe-finish.png'),new ig['Image']('media/graphics/game/axe.png'),new ig['Image']('media/graphics/game/bg1.jpg'),new ig['Image']('media/graphics/game/bg2.jpg'),new ig['Image']('media/graphics/game/bg3.jpg'),new ig['Image']('media/graphics/game/bg4.jpg'),new ig['Image']('media/graphics/game/blank-longstick.png'),new ig['Image']('media/graphics/game/blank-shortstick-stand.png'),new ig['Image']('media/graphics/game/blank-shortstick.png'),new ig['Image']('media/graphics/game/blankstick-vertical.png'),new ig['Image']('media/graphics/game/blankstick.png'),new ig['Image']('media/graphics/game/circlestick.png'),new ig['Image']('media/graphics/game/crack.png'),new ig['Image']('media/graphics/game/longstick-stand.png'),new ig['Image']('media/graphics/game/longstick.png'),new ig['Image']('media/graphics/game/pieces/target1/1.png'),new ig['Image']('media/graphics/game/pieces/target1/2.png'),new ig['Image']('media/graphics/game/pieces/target1/3.png'),new ig['Image']('media/graphics/game/pieces/target1/4.png'),new ig['Image']('media/graphics/game/pieces/target1/5.png'),new ig['Image']('media/graphics/game/pieces/target1/6.png'),new ig['Image']('media/graphics/game/pieces/target1/target1.png'),new ig['Image']('media/graphics/game/pieces/target2/1.png'),new ig['Image']('media/graphics/game/pieces/target2/2.png'),new ig['Image']('media/graphics/game/pieces/target2/3.png'),new ig['Image']('media/graphics/game/pieces/target2/4.png'),new ig['Image']('media/graphics/game/pieces/target2/5.png'),new ig['Image']('media/graphics/game/pieces/target2/6.png'),new ig['Image']('media/graphics/game/pieces/target2/target2.png'),new ig['Image']('media/graphics/game/pieces/target3/1.png'),new ig['Image']('media/graphics/game/pieces/target3/2.png'),new ig['Image']('media/graphics/game/pieces/target3/3.png'),new ig['Image']('media/graphics/game/pieces/target3/4.png'),new ig['Image']('media/graphics/game/pieces/target3/5.png'),new ig['Image']('media/graphics/game/pieces/target3/6.png'),new ig['Image']('media/graphics/game/pieces/target3/target3.png'),new ig['Image']('media/graphics/game/pieces/target4/1.png'),new ig['Image']('media/graphics/game/pieces/target4/2.png'),new ig['Image']('media/graphics/game/pieces/target4/3.png'),new ig['Image']('media/graphics/game/pieces/target4/4.png'),new ig['Image']('media/graphics/game/pieces/target4/5.png'),new ig['Image']('media/graphics/game/pieces/target4/6.png'),new ig['Image']('media/graphics/game/pieces/target4/target4.png'),new ig['Image']('media/graphics/game/pieces/target5/1.png'),new ig['Image']('media/graphics/game/pieces/target5/2.png'),new ig['Image']('media/graphics/game/pieces/target5/3.png'),new ig['Image']('media/graphics/game/pieces/target5/4.png'),new ig['Image']('media/graphics/game/pieces/target5/5.png'),new ig['Image']('media/graphics/game/pieces/target5/6.png'),new ig['Image']('media/graphics/game/pieces/target5/target5.png'),new ig['Image']('media/graphics/game/pieces/target6/1.png'),new ig['Image']('media/graphics/game/pieces/target6/2.png'),new ig['Image']('media/graphics/game/pieces/target6/3.png'),new ig['Image']('media/graphics/game/pieces/target6/4.png'),new ig['Image']('media/graphics/game/pieces/target6/5.png'),new ig['Image']('media/graphics/game/pieces/target6/6.png'),new ig['Image']('media/graphics/game/pieces/target6/target6.png'),new ig['Image']('media/graphics/game/pieces/target7/1.png'),new ig['Image']('media/graphics/game/pieces/target7/2.png'),new ig['Image']('media/graphics/game/pieces/target7/3.png'),new ig['Image']('media/graphics/game/pieces/target7/4.png'),new ig['Image']('media/graphics/game/pieces/target7/5.png'),new ig['Image']('media/graphics/game/pieces/target7/6.png'),new ig['Image']('media/graphics/game/pieces/target7/target7.png'),new ig['Image']('media/graphics/game/pieces/target8/1.png'),new ig['Image']('media/graphics/game/pieces/target8/2.png'),new ig['Image']('media/graphics/game/pieces/target8/3.png'),new ig['Image']('media/graphics/game/pieces/target8/4.png'),new ig['Image']('media/graphics/game/pieces/target8/5.png'),new ig['Image']('media/graphics/game/pieces/target8/6.png'),new ig['Image']('media/graphics/game/pieces/target8/target8.png'),new ig['Image']('media/graphics/game/pieces/target9/1.png'),new ig['Image']('media/graphics/game/pieces/target9/2.png'),new ig['Image']('media/graphics/game/pieces/target9/3.png'),new ig['Image']('media/graphics/game/pieces/target9/4.png'),new ig['Image']('media/graphics/game/pieces/target9/5.png'),new ig['Image']('media/graphics/game/pieces/target9/6.png'),new ig['Image']('media/graphics/game/pieces/target9/target9.png'),new ig['Image']('media/graphics/game/shortstick-stand.png'),new ig['Image']('media/graphics/game/shortstick.png'),new ig['Image']('media/graphics/game/small-circlestick.png'),new ig['Image']('media/graphics/game/smallstick-stand.png'),new ig['Image']('media/graphics/game/smallstick.png'),new ig['Image']('media/graphics/game/ui/enter-fullscreen.png'),new ig['Image']('media/graphics/game/ui/exit-fullscreen.png'),new ig['Image']('media/graphics/game/ui/btn-rectangle.png'),new ig['Image']('media/graphics/game/ui/btn-rectangle-small.png'),new ig['Image']('media/graphics/game/ui/btn-blank-bigger.png'),new ig['Image']('media/graphics/game/ui/btn-blank-bigger-small.png'),new ig['Image']('media/graphics/game/ui/bar-border.png'),new ig['Image']('media/graphics/game/ui/bar.png'),new ig['Image']('media/graphics/game/ui/border.png'),new ig['Image']('media/graphics/game/ui/borderlevel.png'),new ig['Image']('media/graphics/game/ui/btn-home-small.png'),new ig['Image']('media/graphics/game/ui/btn-home.png'),new ig['Image']('media/graphics/game/ui/btn-moregames.png'),new ig['Image']('media/graphics/game/ui/btn-pause-small.png'),new ig['Image']('media/graphics/game/ui/btn-pause.png'),new ig['Image']('media/graphics/game/ui/btn-play-small.png'),new ig['Image']('media/graphics/game/ui/btn-play.png'),new ig['Image']('media/graphics/game/ui/btn-replay-small.png'),new ig['Image']('media/graphics/game/ui/btn-replay.png'),new ig['Image']('media/graphics/game/ui/btn-settings-small.png'),new ig['Image']('media/graphics/game/ui/btn-settings.png'),new ig['Image']('media/graphics/game/ui/music-icon.png'),new ig['Image']('media/graphics/game/ui/sfx-icon.png'),new ig['Image']('media/graphics/game/ui/slider.png'),new ig['Image']('media/graphics/game/ui/stagecount.png'),new ig['Image']('media/graphics/game/ui/stagecountbase.png'),new ig['Image']('media/graphics/game/ui/title.png'),new ig['Image']('media/graphics/game/ui/totalaxe.png'),new ig['Image']('media/graphics/game/wood.png'),new ig['Image']('media/graphics/generic-ad/dark/close-button.png'),new ig['Image']('media/graphics/generic-ad/light/close-button.png'),new ig['Image']('media/graphics/icon.png'),new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png'),new ig['Image']('media/graphics/misc/invisible.png'),new ig['Image']('media/graphics/opening/kitty.png'),new ig['Image']('media/graphics/opening/kittytitle.png'),new ig['Image']('media/graphics/opening/m_icon.png'),new ig['Image']('media/graphics/opening/shield.png'),new ig['Image']('media/graphics/opening/title.png'),new ig['Image']('media/graphics/orientate/landscape.jpg'),new ig['Image']('media/graphics/orientate/portrait.png'),new ig['Image']('media/graphics/orientate/scroll_down.png'),new ig['Image']('media/graphics/overlays/close-button.png'),new ig['Image']('media/graphics/overlays/close-button2.png'),new ig['Image']('media/graphics/splash/desktop/cover.jpg'),new ig['Image']('media/graphics/splash/desktop/loading.png'),new ig['Image']('media/graphics/splash/loading/anim.png'),new ig['Image']('media/graphics/splash/loading/bar.png'),new ig['Image']('media/graphics/splash/loading/border.png'),new ig['Image']('media/graphics/splash/mobile/cover.jpg'),new ig['Image']('media/graphics/splash/mobile/loading.png'),new ig['Image']('media/graphics/sprites/btn_more_games.png')],'init':function(_0x348937,_0x33a3cc){
this['parent'](_0x348937,_0x33a3cc);
this['setupCustomAnimation']();
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}['bind'](this)):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0x551100){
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

}catch(_0x5e6dad){
console['log'](_0x5e6dad);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x551100&&_0x551100();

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
0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop');
0x2>this['drawCheck']&&this['drawCheck']++;
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['ua']['mobile']?this['splashMobile']['draw'](0x0,0x0):this['splashDesktop']['draw'](0x0,0x0);
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['font']='40px\x20cambridge';
ig['system']['context']['save']();
ig['system']['context']['font']='30px\x20cambridge';
ig['system']['context']['globalAlpha']=this['alphaString'];
ig['system']['context']['lineWidth']=0x5;
ig['system']['context']['strokeStyle']='#612600';
ig['system']['context']['textAlign']='center';
ig['system']['context']['strokeText'](_STRINGS['Splash']['Loading'],ig['system']['width']/0x2,ig['system']['height']/0x2+0x82);
ig['system']['context']['strokeText'](_STRINGS['Splash']['Loading'],ig['system']['width']/0x2,ig['system']['height']/0x2+0x84);
ig['system']['context']['restore']();
ig['system']['context']['save']();
ig['system']['context']['font']='30px\x20cambridge';
ig['system']['context']['globalAlpha']=this['alphaString'];
ig['system']['context']['fillStyle']='#f7c612';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Splash']['Loading'],ig['system']['width']/0x2,ig['system']['height']/0x2+0x82);
ig['system']['context']['restore']();
this['border']['draw'](ig['system']['width']/0x3-0x19,ig['system']['height']/0x2+0x96);
this['bar']['draw'](ig['system']['width']/0x3-0x19,ig['system']['height']/0x2+0x96,0x0,0x0,this['barSize']['x']*this['_drawStatus'],this['barSize']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x3b23d){
for(var _0x2190d6=0x0;
_0x2190d6<this['length'];
++_0x2190d6)if(this[_0x2190d6]===_0x3b23d)return _0x2190d6;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x217bab=[],_0x544610=0x0;
_0x544610<this['tweens']['length'];
_0x544610++)this['tweens'][_0x544610]['update'](),this['tweens'][_0x544610]['complete']||_0x217bab['push'](this['tweens'][_0x544610]);
this['tweens']=_0x217bab;

}
};
ig['Entity']['prototype']['tween']=function(_0x58490e,_0x529072,_0x547ca5){
_0x58490e=new ig['Tween'](this,_0x58490e,_0x529072,_0x547ca5);
this['tweens']['push'](_0x58490e);
return _0x58490e;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x373828=0x0;
_0x373828<this['tweens']['length'];
_0x373828++)this['tweens'][_0x373828]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x46cc88=0x0;
_0x46cc88<this['tweens']['length'];
_0x46cc88++)this['tweens'][_0x46cc88]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x40aa60){
for(var _0x2a24d=0x0;
_0x2a24d<this['tweens']['length'];
_0x2a24d++)this['tweens'][_0x2a24d]['stop'](_0x40aa60);

};
ig['Tween']=function(_0x99c76c,_0x5cd46c,_0x3d5b99,_0x1886aa){
var _0x519c4f={

},_0x43ee9c={

},_0x320e9e={

},_0x95cce6=0x0,_0x3bcc71=!0x1,_0x28b130=!0x1,_0x521b2d=!0x1;
this['duration']=_0x3d5b99;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x1886aa);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x1e02a6){
_0x521b2d=_0x1e02a6;

};
this['initEnd']=function(_0x3df3cb,_0x1eb9cd,_0x502205){
if('object'!==typeof _0x1eb9cd[_0x3df3cb])_0x502205[_0x3df3cb]=_0x1eb9cd[_0x3df3cb];
else for(subprop in _0x1eb9cd[_0x3df3cb])_0x502205[_0x3df3cb]||(_0x502205[_0x3df3cb]={

}),this['initEnd'](subprop,_0x1eb9cd[_0x3df3cb],_0x502205[_0x3df3cb]);

};
this['initStart']=function(_0x21a592,_0x455692,_0x5de8da,_0x24f6c0){
if('object'!==typeof _0x5de8da[_0x21a592])'undefined'!==typeof _0x455692[_0x21a592]&&(_0x24f6c0[_0x21a592]=_0x5de8da[_0x21a592]);
else for(subprop in _0x5de8da[_0x21a592])_0x24f6c0[_0x21a592]||(_0x24f6c0[_0x21a592]={

}),'undefined'!==typeof _0x455692[_0x21a592]&&this['initStart'](subprop,_0x455692[_0x21a592],_0x5de8da[_0x21a592],_0x24f6c0[_0x21a592]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x95cce6=0x0;
-0x1==_0x99c76c['tweens']['indexOf'](this)&&_0x99c76c['tweens']['push'](this);
_0x28b130=!0x0;
_0x3bcc71=new ig['Timer']();
for(var _0x222264 in _0x5cd46c)this['initEnd'](_0x222264,_0x5cd46c,_0x43ee9c);
for(_0x222264 in _0x43ee9c)this['initStart'](_0x222264,_0x43ee9c,_0x99c76c,_0x519c4f),this['initDelta'](_0x222264,_0x320e9e,_0x99c76c,_0x43ee9c);

};
this['initDelta']=function(_0x226399,_0x17a0fa,_0x13c7a1,_0x4063d5){
if('object'!==typeof _0x4063d5[_0x226399])_0x17a0fa[_0x226399]=_0x4063d5[_0x226399]-_0x13c7a1[_0x226399];
else for(subprop in _0x4063d5[_0x226399])_0x17a0fa[_0x226399]||(_0x17a0fa[_0x226399]={

}),this['initDelta'](subprop,_0x17a0fa[_0x226399],_0x13c7a1[_0x226399],_0x4063d5[_0x226399]);

};
this['propUpdate']=function(_0xcde197,_0x23c777,_0x281aca,_0x2ffb82,_0x155d77){
if('object'!==typeof _0x281aca[_0xcde197])_0x23c777[_0xcde197]='undefined'!=typeof _0x281aca[_0xcde197]?_0x281aca[_0xcde197]+_0x2ffb82[_0xcde197]*_0x155d77:_0x23c777[_0xcde197];
else for(subprop in _0x281aca[_0xcde197])this['propUpdate'](subprop,_0x23c777[_0xcde197],_0x281aca[_0xcde197],_0x2ffb82[_0xcde197],_0x155d77);

};
this['propSet']=function(_0x45ee33,_0x56881a,_0x4120f1){
if('object'!==typeof _0x56881a[_0x45ee33])_0x4120f1[_0x45ee33]=_0x56881a[_0x45ee33];
else for(subprop in _0x56881a[_0x45ee33])_0x4120f1[_0x45ee33]||(_0x4120f1[_0x45ee33]={

}),this['propSet'](subprop,_0x56881a[_0x45ee33],_0x4120f1[_0x45ee33]);

};
this['update']=function(){
if(!_0x28b130)return!0x1;
if(this['delay']){
if(_0x3bcc71['delta']()<this['delay'])return;
this['delay']=0x0;
_0x3bcc71['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x386b06=(_0x3bcc71['delta']()+_0x95cce6)/this['duration'],_0x386b06=0x1<_0x386b06?0x1:_0x386b06,_0x1c7423=this['easing'](_0x386b06);
for(property in _0x320e9e)this['propUpdate'](property,_0x99c76c,_0x519c4f,_0x320e9e,_0x1c7423);
if(0x1<=_0x386b06){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x521b2d&&_0x521b2d['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x519c4f)this['propSet'](property,_0x519c4f,_0x99c76c);
_0x95cce6=0x0;
_0x3bcc71['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x386b06={

};
_0x1c7423={

};
ig['merge'](_0x386b06,_0x43ee9c);
ig['merge'](_0x1c7423,_0x519c4f);
ig['merge'](_0x519c4f,_0x386b06);
ig['merge'](_0x43ee9c,_0x1c7423);
for(property in _0x43ee9c)this['initDelta'](property,_0x320e9e,_0x99c76c,_0x43ee9c);
_0x95cce6=0x0;
_0x3bcc71['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x3bcc71&&_0x3bcc71['delta']&&(_0x95cce6+=_0x3bcc71['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x3bcc71&&_0x3bcc71['reset']&&_0x3bcc71['reset']();

};
this['stop']=function(_0x45fb36){
_0x45fb36&&(this['loop']=this['complete']=this['paused']=!0x1,_0x95cce6+=_0x3d5b99,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x47caf3){
return _0x47caf3;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x469d72){
return _0x469d72*_0x469d72;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x27d776){
return-_0x27d776*(_0x27d776-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x2ae55b){
return 0x1>(_0x2ae55b*=0x2)?0.5*_0x2ae55b*_0x2ae55b:-0.5*(--_0x2ae55b*(_0x2ae55b-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x4f4c49){
return _0x4f4c49*_0x4f4c49*_0x4f4c49;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x497cf4){
return--_0x497cf4*_0x497cf4*_0x497cf4+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x570ca7){
return 0x1>(_0x570ca7*=0x2)?0.5*_0x570ca7*_0x570ca7*_0x570ca7:0.5*((_0x570ca7-=0x2)*_0x570ca7*_0x570ca7+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x1a697f){
return _0x1a697f*_0x1a697f*_0x1a697f*_0x1a697f;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x2a0681){
return-(--_0x2a0681*_0x2a0681*_0x2a0681*_0x2a0681-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x572177){
return 0x1>(_0x572177*=0x2)?0.5*_0x572177*_0x572177*_0x572177*_0x572177:-0.5*((_0x572177-=0x2)*_0x572177*_0x572177*_0x572177-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x190668){
return _0x190668*_0x190668*_0x190668*_0x190668*_0x190668;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x49e25e){
return(_0x49e25e-=0x1)*_0x49e25e*_0x49e25e*_0x49e25e*_0x49e25e+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x544d8b){
return 0x1>(_0x544d8b*=0x2)?0.5*_0x544d8b*_0x544d8b*_0x544d8b*_0x544d8b*_0x544d8b:0.5*((_0x544d8b-=0x2)*_0x544d8b*_0x544d8b*_0x544d8b*_0x544d8b+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x3fb809){
return-Math['cos'](_0x3fb809*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x18fa7b){
return Math['sin'](_0x18fa7b*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x55eabf){
return-0.5*(Math['cos'](Math['PI']*_0x55eabf)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x3503d9){
return 0x0==_0x3503d9?0x0:Math['pow'](0x2,0xa*(_0x3503d9-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x55886f){
return 0x1==_0x55886f?0x1:-Math['pow'](0x2,-0xa*_0x55886f)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x2e5f47){
return 0x0==_0x2e5f47?0x0:0x1==_0x2e5f47?0x1:0x1>(_0x2e5f47*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x2e5f47-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x2e5f47-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x35f7aa){
return-(Math['sqrt'](0x1-_0x35f7aa*_0x35f7aa)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x48fb2d){
return Math['sqrt'](0x1- --_0x48fb2d*_0x48fb2d);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x3605b0){
return 0x1>(_0x3605b0/=0.5)?-0.5*(Math['sqrt'](0x1-_0x3605b0*_0x3605b0)-0x1):0.5*(Math['sqrt'](0x1-(_0x3605b0-=0x2)*_0x3605b0)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x10116a){
var _0x5ae922,_0x499c14=0.1,_0x152624=0.4;
if(0x0==_0x10116a)return 0x0;
if(0x1==_0x10116a)return 0x1;
_0x152624||(_0x152624=0.3);
!_0x499c14||0x1>_0x499c14?(_0x499c14=0x1,_0x5ae922=_0x152624/0x4):_0x5ae922=_0x152624/(0x2*Math['PI'])*Math['asin'](0x1/_0x499c14);
return-(_0x499c14*Math['pow'](0x2,0xa*(_0x10116a-=0x1))*Math['sin'](0x2*(_0x10116a-_0x5ae922)*Math['PI']/_0x152624));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x3b6abd){
var _0x42d262,_0x2a8aef=0.1,_0x4cf955=0.4;
if(0x0==_0x3b6abd)return 0x0;
if(0x1==_0x3b6abd)return 0x1;
_0x4cf955||(_0x4cf955=0.3);
!_0x2a8aef||0x1>_0x2a8aef?(_0x2a8aef=0x1,_0x42d262=_0x4cf955/0x4):_0x42d262=_0x4cf955/(0x2*Math['PI'])*Math['asin'](0x1/_0x2a8aef);
return _0x2a8aef*Math['pow'](0x2,-0xa*_0x3b6abd)*Math['sin'](0x2*(_0x3b6abd-_0x42d262)*Math['PI']/_0x4cf955)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x51773d){
var _0x5161f6,_0x2036ed=0.1,_0xc5d427=0.4;
if(0x0==_0x51773d)return 0x0;
if(0x1==_0x51773d)return 0x1;
_0xc5d427||(_0xc5d427=0.3);
!_0x2036ed||0x1>_0x2036ed?(_0x2036ed=0x1,_0x5161f6=_0xc5d427/0x4):_0x5161f6=_0xc5d427/(0x2*Math['PI'])*Math['asin'](0x1/_0x2036ed);
return 0x1>(_0x51773d*=0x2)?-0.5*_0x2036ed*Math['pow'](0x2,0xa*(_0x51773d-=0x1))*Math['sin'](0x2*(_0x51773d-_0x5161f6)*Math['PI']/_0xc5d427):0.5*_0x2036ed*Math['pow'](0x2,-0xa*(_0x51773d-=0x1))*Math['sin'](0x2*(_0x51773d-_0x5161f6)*Math['PI']/_0xc5d427)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x11b3de){
return _0x11b3de*_0x11b3de*(2.70158*_0x11b3de-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x208e0b){
return(_0x208e0b-=0x1)*_0x208e0b*(2.70158*_0x208e0b+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0xf7cd03){
return 0x1>(_0xf7cd03*=0x2)?0.5*_0xf7cd03*_0xf7cd03*(3.5949095*_0xf7cd03-2.5949095):0.5*((_0xf7cd03-=0x2)*_0xf7cd03*(3.5949095*_0xf7cd03+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x185348){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x185348);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x2f64a9){
return(_0x2f64a9/=0x1)<0x1/2.75?7.5625*_0x2f64a9*_0x2f64a9:_0x2f64a9<0x2/2.75?7.5625*(_0x2f64a9-=1.5/2.75)*_0x2f64a9+0.75:_0x2f64a9<2.5/2.75?7.5625*(_0x2f64a9-=2.25/2.75)*_0x2f64a9+0.9375:7.5625*(_0x2f64a9-=2.625/2.75)*_0x2f64a9+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x2821d7){
return 0.5>_0x2821d7?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x2821d7):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x2821d7-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x52bb6f,_0x5bdedd){
var _0x1acaae=_0x52bb6f['length']-0x1,_0x11586d=_0x1acaae*_0x5bdedd,_0x47f2ad=Math['floor'](_0x11586d),_0x911fec=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x5bdedd?_0x911fec(_0x52bb6f[0x0],_0x52bb6f[0x1],_0x11586d):0x1<_0x5bdedd?_0x911fec(_0x52bb6f[_0x1acaae],_0x52bb6f[_0x1acaae-0x1],_0x1acaae-_0x11586d):_0x911fec(_0x52bb6f[_0x47f2ad],_0x52bb6f[_0x47f2ad+0x1>_0x1acaae?_0x1acaae:_0x47f2ad+0x1],_0x11586d-_0x47f2ad);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x46728f){
this['standing']=!0x1;
_0x46728f['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x46728f['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x46728f['collision']['slope']){
var _0x47e1af=_0x46728f['collision']['slope'];
if(0x0<this['bounciness']){
var _0x2a32be=this['vel']['x']*_0x47e1af['nx']+this['vel']['y']*_0x47e1af['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x47e1af['nx']*_0x2a32be)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x47e1af['ny']*_0x2a32be)*this['bounciness'];

}else _0x2a32be=(this['vel']['x']*_0x47e1af['x']+this['vel']['y']*_0x47e1af['y'])/(_0x47e1af['x']*_0x47e1af['x']+_0x47e1af['y']*_0x47e1af['y']),this['vel']['x']=_0x47e1af['x']*_0x2a32be,this['vel']['y']=_0x47e1af['y']*_0x2a32be,_0x47e1af=Math['atan2'](_0x47e1af['x'],_0x47e1af['y']),_0x47e1af>this['slopeStanding']['min']&&_0x47e1af<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x46728f['pos']['x'];
this['pos']['y']=_0x46728f['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x1dca3c){
for(var _0x31a661=0x0;
_0x31a661<this['length'];
++_0x31a661)if(this[_0x31a661]===_0x1dca3c)return _0x31a661;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x21be84){
this['_tweens']['push'](_0x21be84);

},'remove':function(_0x1282d3){
_0x1282d3=this['_tweens']['indexOf'](_0x1282d3);
-0x1!==_0x1282d3&&this['_tweens']['splice'](_0x1282d3,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x4821b3=0x0,_0x2a6407=null;
_0x4821b3<this['_tweens']['length'];
)_0x2a6407=this['_tweens'][_0x4821b3],_0x2a6407['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x2a6407),_0x2a6407['pause']()),_0x4821b3++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x17912e=0x0;
_0x17912e<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x17912e]['resume'](),_0x17912e++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x5f5a94,_0x21719f){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x5e55e0=0x0;
for(_0x5f5a94=void 0x0!==_0x5f5a94?_0x5f5a94:ig['game']['tweens']['now']();
_0x5e55e0<this['_tweens']['length'];
)this['_tweens'][_0x5e55e0]['update'](_0x5f5a94)||_0x21719f?_0x5e55e0++:this['_tweens']['splice'](_0x5e55e0,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x17e529){
this['_object']=_0x17e529;

},'to':function(_0x256ace,_0x553172){
this['_valuesEnd']=_0x256ace;
void 0x0!==_0x553172&&(this['_duration']=_0x553172);
return this;

},'start':function(_0x1248d9){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x1248d9?_0x1248d9:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x286605 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x286605]instanceof Array){
if(0x0===this['_valuesEnd'][_0x286605]['length'])continue;
this['_valuesEnd'][_0x286605]=[this['_object'][_0x286605]]['concat'](this['_valuesEnd'][_0x286605]);

}void 0x0!==this['_object'][_0x286605]&&(this['_valuesStart'][_0x286605]=this['_object'][_0x286605],!0x1===this['_valuesStart'][_0x286605]instanceof Array&&(this['_valuesStart'][_0x286605]*=0x1),this['_valuesStartRepeat'][_0x286605]=this['_valuesStart'][_0x286605]||0x0);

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
var _0x39d46f=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x39d46f;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x8d2ef0=0x0,_0x59c603=this['_chainedTweens']['length'];
_0x8d2ef0<_0x59c603;
_0x8d2ef0++)this['_chainedTweens'][_0x8d2ef0]['stop']();

},'delay':function(_0x45e77c){
this['_delayTime']=_0x45e77c;
return this;

},'repeat':function(_0x36fe7b){
this['_repeat']=_0x36fe7b;
return this;

},'repeatDelay':function(_0x4dcd19){
this['_repeatDelayTime']=_0x4dcd19;
return this;

},'yoyo':function(_0x216a03){
this['_yoyo']=_0x216a03;
return this;

},'easing':function(_0x4e9124){
this['_easingFunction']=_0x4e9124;
return this;

},'interpolation':function(_0x55d549){
this['_interpolationFunction']=_0x55d549;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x35d90e){
this['_onStartCallback']=_0x35d90e;
return this;

},'onUpdate':function(_0x2646f6){
this['_onUpdateCallback']=_0x2646f6;
return this;

},'onComplete':function(_0x217916){
this['_onCompleteCallback']=_0x217916;
return this;

},'onStop':function(_0x4ed2ce){
this['_onStopCallback']=_0x4ed2ce;
return this;

},'onPause':function(_0x1a3fb3){
this['_onPauseCallback']=_0x1a3fb3;
return this;

},'onResume':function(_0x42a55f){
this['_onResumeCallback']=_0x42a55f;
return this;

},'update':function(_0x2af437){
var _0x500a6e,_0x564d95,_0x44a2f8;
if(_0x2af437<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x564d95=(_0x2af437-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x564d95=0x1<_0x564d95?0x1:_0x564d95;
_0x44a2f8=this['_easingFunction'](_0x564d95);
for(_0x500a6e in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x500a6e]){
var _0x3b3947=this['_valuesStart'][_0x500a6e]||0x0,_0x203454=this['_valuesEnd'][_0x500a6e];
_0x203454 instanceof Array?this['_object'][_0x500a6e]=this['_interpolationFunction'](_0x203454,_0x44a2f8):('string'===typeof _0x203454&&(_0x203454='+'===_0x203454['charAt'](0x0)||'-'===_0x203454['charAt'](0x0)?_0x3b3947+parseFloat(_0x203454):parseFloat(_0x203454)),'number'===typeof _0x203454&&(this['_object'][_0x500a6e]=_0x3b3947+(_0x203454-_0x3b3947)*_0x44a2f8));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x44a2f8);
if(0x1===_0x564d95)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x500a6e in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x500a6e]&&(this['_valuesStartRepeat'][_0x500a6e]=_valuesStartRepeat[_0x500a6e]+parseFloat(_valuesEnd[_0x500a6e])),this['_yoyo']&&(_0x564d95=this['_valuesStartRepeat'][_0x500a6e],this['_valuesStartRepeat'][_0x500a6e]=this['_valuesEnd'][_0x500a6e],this['_valuesEnd'][_0x500a6e]=_0x564d95),this['_valuesStart'][_0x500a6e]=this['_valuesStartRepeat'][_0x500a6e];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x2af437+this['_repeatDelayTime']:_0x2af437+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x2af437=0x0;
for(_0x500a6e=this['_chainedTweens']['length'];
_0x2af437<_0x500a6e;
_0x2af437++)this['_chainedTweens'][_0x2af437]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x2c2a0d=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x3014e6,_0x1c2ff2){
var _0x4c8c0f=_0x3014e6['length']-0x1,_0x22e11d=_0x4c8c0f*_0x1c2ff2,_0x122a62=Math['floor'](_0x22e11d),_0x212c35=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x1c2ff2?_0x212c35(_0x3014e6[0x0],_0x3014e6[0x1],_0x22e11d):0x1<_0x1c2ff2?_0x212c35(_0x3014e6[_0x4c8c0f],_0x3014e6[_0x4c8c0f-0x1],_0x4c8c0f-_0x22e11d):_0x212c35(_0x3014e6[_0x122a62],_0x3014e6[_0x122a62+0x1>_0x4c8c0f?_0x4c8c0f:_0x122a62+0x1],_0x22e11d-_0x122a62);

},'Bezier':function(_0x892b48,_0x1d0805){
for(var _0x2682ae=0x0,_0xf233a3=_0x892b48['length']-0x1,_0x48564f=Math['pow'],_0x12ca02=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x3e1cf5=0x0;
_0x3e1cf5<=_0xf233a3;
_0x3e1cf5++)_0x2682ae+=_0x48564f(0x1-_0x1d0805,_0xf233a3-_0x3e1cf5)*_0x48564f(_0x1d0805,_0x3e1cf5)*_0x892b48[_0x3e1cf5]*_0x12ca02(_0xf233a3,_0x3e1cf5);
return _0x2682ae;

},'CatmullRom':function(_0x86688,_0x146b22){
var _0x383f5d=_0x86688['length']-0x1,_0x385f28=_0x383f5d*_0x146b22,_0x5c3786=Math['floor'](_0x385f28),_0x503a88=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x86688[0x0]===_0x86688[_0x383f5d]?(0x0>_0x146b22&&(_0x5c3786=Math['floor'](_0x385f28=_0x383f5d*(0x1+_0x146b22))),_0x503a88(_0x86688[(_0x5c3786-0x1+_0x383f5d)%_0x383f5d],_0x86688[_0x5c3786],_0x86688[(_0x5c3786+0x1)%_0x383f5d],_0x86688[(_0x5c3786+0x2)%_0x383f5d],_0x385f28-_0x5c3786)):0x0>_0x146b22?_0x86688[0x0]-(_0x503a88(_0x86688[0x0],_0x86688[0x0],_0x86688[0x1],_0x86688[0x1],-_0x385f28)-_0x86688[0x0]):0x1<_0x146b22?_0x86688[_0x383f5d]-(_0x503a88(_0x86688[_0x383f5d],_0x86688[_0x383f5d],_0x86688[_0x383f5d-0x1],_0x86688[_0x383f5d-0x1],_0x385f28-_0x383f5d)-_0x86688[_0x383f5d]):_0x503a88(_0x86688[_0x5c3786?_0x5c3786-0x1:0x0],_0x86688[_0x5c3786],_0x86688[_0x383f5d<_0x5c3786+0x1?_0x383f5d:_0x5c3786+0x1],_0x86688[_0x383f5d<_0x5c3786+0x2?_0x383f5d:_0x5c3786+0x2],_0x385f28-_0x5c3786);

},'Utils':{
'Linear':function(_0x55b99c,_0x38f0fb,_0x106eea){
return(_0x38f0fb-_0x55b99c)*_0x106eea+_0x55b99c;

},'Bernstein':function(_0x1a09e0,_0x1532c7){
var _0x247834=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x247834(_0x1a09e0)/_0x247834(_0x1532c7)/_0x247834(_0x1a09e0-_0x1532c7);

},'Factorial':function(_0x3cc21e){
var _0x1eea77=0x1;
if(_0x2c2a0d[_0x3cc21e])return _0x2c2a0d[_0x3cc21e];
for(var _0x1b387e=_0x3cc21e;
0x1<_0x1b387e;
_0x1b387e--)_0x1eea77*=_0x1b387e;
return _0x2c2a0d[_0x3cc21e]=_0x1eea77;

},'CatmullRom':function(_0x59edad,_0x369994,_0x171bdc,_0x13f21c,_0x1ddedb){
_0x59edad=0.5*(_0x171bdc-_0x59edad);
_0x13f21c=0.5*(_0x13f21c-_0x369994);
var _0x56fd41=_0x1ddedb*_0x1ddedb;
return(0x2*_0x369994-0x2*_0x171bdc+_0x59edad+_0x13f21c)*_0x1ddedb*_0x56fd41+(-0x3*_0x369994+0x3*_0x171bdc-0x2*_0x59edad-_0x13f21c)*_0x56fd41+_0x59edad*_0x1ddedb+_0x369994;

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

}var _0x28ab0d=getQueryVariable('webview');
if(_0x28ab0d)switch(_0x28ab0d){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x28ab0d=getQueryVariable('debug'))switch(_0x28ab0d){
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
'init':function(_0x2a1d4a,_0x3555ba){
this['game']=_0x2a1d4a;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x3555ba);

},'loadLevel':function(_0x16f1ea){
for(var _0xbc743d in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x8580ad=ig['domHandler']['getElementById']('#'+_0xbc743d);
ig['domHandler']['hide'](_0x8580ad);

}this['currentLevel']=_0x16f1ea;
this['game']['loadLevel'](this['levels'][_0x16f1ea]);
return!0x0;

},'loadLevelWithoutEntities':function(_0xdf5baf){
this['currentLevel']=_0xdf5baf;
this['game']['loadLevelWithoutEntities'](this['levels'][_0xdf5baf]);
return!0x0;

},'append':function(_0xca014b){
newLevels=[];
return'object'===typeof _0xca014b?(_0xca014b['constructor']===[]['constructor']?newLevels=_0xca014b:newLevels[0x0]=_0xca014b,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x3b4542){
var _0x4599b7=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x3b4542&&(_0x4599b7=i);
return 0x0<=_0x4599b7?this['loadLevel'](_0x4599b7):!0x1;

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

},'isSet':function(_0x20a366){
return null!==this['get'](_0x20a366);

},'initUnset':function(_0x5edf3a,_0xc5fb13){
null===this['get'](_0x5edf3a)&&this['set'](_0x5edf3a,_0xc5fb13);

},'get':function(_0x482e73){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x482e73));

}catch(_0x582a55){
return window['localStorage']['getItem'](_0x482e73);

}
},'getInt':function(_0x234b13){
return~~this['get'](_0x234b13);

},'getFloat':function(_0x3ecdb3){
return parseFloat(this['get'](_0x3ecdb3));

},'getBool':function(_0x101b52){
return!!this['get'](_0x101b52);

},'key':function(_0x155305){
return this['isCapable']()?window['localStorage']['key'](_0x155305):null;

},'set':function(_0x468f18,_0x2d9c63){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x468f18,JSON['stringify'](_0x2d9c63));

}catch(_0x81f388){
console['log'](_0x81f388);

}
},'setHighest':function(_0x3ad5ba,_0x2dc9ee){
_0x2dc9ee>this['getFloat'](_0x3ad5ba)&&this['set'](_0x3ad5ba,_0x2dc9ee);

},'remove':function(_0x46cb6d){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x46cb6d);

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

}catch(_0x2f1d24){

}
},'requestFullscreen':function(){
var _0x19dfbf=document['documentElement'];
_0x19dfbf['requestFullscreen']?_0x19dfbf['requestFullscreen']():_0x19dfbf['webkitRequestFullscreen']?_0x19dfbf['webkitRequestFullscreen']():_0x19dfbf['mozRequestFullScreen']?_0x19dfbf['mozRequestFullScreen']():_0x19dfbf['msRequestFullscreen']?_0x19dfbf['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x4733e7){
var _0x5315d9=ig['Fullscreen']['divs'],_0x39b0e7;
for(_0x39b0e7 in _0x5315d9)_0x5315d9=ig['domHandler']['getElementById']('#'+_0x39b0e7),ig['domHandler']['hide'](_0x5315d9);
return this['parent'](_0x4733e7);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x1a29ae=ig['Fullscreen']['divs'],_0x35f6c5;
for(_0x35f6c5 in _0x1a29ae){
var _0x57c291=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0xddaa69=ig['domHandler']['getElementById']('#'+_0x35f6c5),_0x133144=_0x1a29ae[_0x35f6c5]['entity_pos_x'],_0x3aa50e=_0x1a29ae[_0x35f6c5]['entity_pos_y'],_0x54030e=_0x1a29ae[_0x35f6c5]['width'],_0x54db6c=_0x1a29ae[_0x35f6c5]['height'],_0x1dffd2=ig['domHandler']['getElementById']('#canvas'),_0x9e2cc0=ig['domHandler']['getOffsets'](_0x1dffd2);
ig['ua']['mobile']?(_0x1dffd2=_0x9e2cc0['left'],_0x9e2cc0=_0x9e2cc0['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x133144=Math['floor'](_0x1dffd2+_0x133144*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3aa50e=Math['floor'](_0x9e2cc0+_0x3aa50e*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x54030e=Math['floor'](_0x54030e*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x54db6c=Math['floor'](_0x54db6c*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x133144=Math['floor'](_0x133144*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3aa50e=Math['floor'](_0x3aa50e*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x54030e=Math['floor'](_0x54030e*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x54db6c=Math['floor'](_0x54db6c*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x1dffd2=_0x9e2cc0['left'],_0x9e2cc0=_0x9e2cc0['top'],_0x133144=Math['floor'](_0x1dffd2+_0x133144*_0x57c291)+'px',_0x3aa50e=Math['floor'](_0x9e2cc0+_0x3aa50e*_0x57c291)+'px',_0x54030e=Math['floor'](_0x54030e*_0x57c291)+'px',_0x54db6c=Math['floor'](_0x54db6c*_0x57c291)+'px');
ig['domHandler']['css'](_0xddaa69,{
'float':'left','position':'absolute','left':_0x133144,'top':_0x3aa50e,'width':_0x54030e,'height':_0x54db6c,'z-index':0x3
});
_0x1a29ae[_0x35f6c5]['font-size']&&ig['domHandler']['css'](_0xddaa69,{
'font-size':_0x1a29ae[_0x35f6c5]['font-size']*_0x57c291+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x27d2de,_0x34b64b,_0x47a749){
this['parent'](_0x27d2de,_0x34b64b,_0x47a749);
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
var _0x3280fb=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x3280fb?(ig['domHandler']['show'](_0x3280fb),ig['domHandler']['attr'](_0x3280fb,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x1243db,_0x2eca5f){
_0x1243db=this['pos']['x'];
_0x2eca5f=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x1243db&&this['prevPos']['y']===_0x2eca5f)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x1243db,this['prevPos']['y']=_0x2eca5f);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x2a1fc4=this['identifier'],_0x4ce861=this['invisImagePath'],_0x58d777=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x58d777,'id',_0x2a1fc4);
ig['domHandler']['attr'](_0x58d777,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x56accf=ig['domHandler']['create']('a'),_0x471c2a=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x471c2a,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x471c2a,'src',_0x4ce861);
_0x4ce861=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x4feffc=ig['domHandler']['getElementById']('#canvas'),_0x4feffc=ig['domHandler']['getOffsets'](_0x4feffc),_0x38056b=_0x4feffc['left'],_0x5944ba=_0x4feffc['top'];
console['log'](_0x4feffc['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x4feffc=Math['floor'](_0x38056b+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5944ba=Math['floor'](_0x5944ba+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x38056b=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4ce861=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x4feffc=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5944ba=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x38056b=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4ce861=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x4feffc=ig['domHandler']['getElementById']('#canvas'),_0x4feffc=ig['domHandler']['getOffsets'](_0x4feffc),_0x38056b=_0x4feffc['left'],_0x5944ba=_0x4feffc['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x4feffc=Math['floor'](_0x38056b+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5944ba=Math['floor'](_0x5944ba+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x38056b=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4ce861=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x4feffc=Math['floor'](_0x38056b+this['pos']['x']*_0x4ce861)+'px',_0x5944ba=Math['floor'](_0x5944ba+this['pos']['y']*_0x4ce861)+'px',_0x38056b=Math['floor'](this['size']['x']*_0x4ce861)+'px',_0x4ce861=Math['floor'](this['size']['y']*_0x4ce861)+'px');
ig['domHandler']['css'](_0x58d777,{
'float':'left','position':'absolute','left':_0x4feffc,'top':_0x5944ba,'width':_0x38056b,'height':_0x4ce861,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x58d777,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x56accf,_0x471c2a);
ig['domHandler']['appendChild'](_0x58d777,_0x56accf);
ig['domHandler']['appendToBody'](_0x58d777);
ig['Fullscreen']['divs'][_0x2a1fc4]={

};
ig['Fullscreen']['divs'][_0x2a1fc4]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x2a1fc4]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x2a1fc4]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x2a1fc4]['entity_pos_y']=this['pos']['y'];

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
},'init':function(_0x33fb32,_0x2044b2,_0x5a296b){
this['parent'](_0x33fb32,_0x2044b2,_0x5a296b);
this['_offset']['x']=this['offset']['x'];
this['_offset']['y']=this['offset']['y'];
this['_size']['x']=this['size']['x'];
this['_size']['y']=this['size']['y'];
this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x5ac0e0=ig['system']['context'];
_0x5ac0e0['save']();
_0x5ac0e0['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y']));
_0x5ac0e0['scale'](this['_scale']['x'],this['_scale']['y']);
null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0);
_0x5ac0e0['restore']();

},'setScale':function(_0x2197ad,_0x5d0772){
var _0x1e31cd=this['size']['x'],_0x269654=this['size']['y'];
this['scale']['x']=_0x2197ad||this['scale']['x'];
this['scale']['y']=_0x5d0772||this['scale']['y'];
this['_scale']['x']=this['scale']['x']/ ig['system']['scale'];
this['_scale']['y']=this['scale']['y']/ ig['system']['scale'];
this['offset']['x']=this['_offset']['x']*this['_scale']['x'];
this['offset']['y']=this['_offset']['y']*this['_scale']['y'];
this['size']['x']=this['_size']['x']*this['_scale']['x'];
this['size']['y']=this['_size']['y']*this['_scale']['y'];
this['pos']['x']+=(_0x1e31cd-this['size']['x'])/0x2;
this['pos']['y']+=(_0x269654-this['size']['y'])/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x2249aa,_0x4ddb2b,_0xba8d33,_0x4ad1ef){
this['r']=_0x2249aa||0x0;
this['g']=_0x4ddb2b||0x0;
this['b']=_0xba8d33||0x0;
this['a']=_0x4ad1ef||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x41f2c6=this['r']['toString'](0x10),_0x4cd67a=this['g']['toString'](0x10),_0x46be0f=this['b']['toString'](0x10);
0x2>_0x41f2c6['length'];
)_0x41f2c6='0'+_0x41f2c6;
for(;
0x2>_0x4cd67a['length'];
)_0x4cd67a='0'+_0x4cd67a;
for(;
0x2>_0x46be0f['length'];
)_0x46be0f='0'+_0x46be0f;
return'#'+_0x41f2c6+_0x4cd67a+_0x46be0f;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.math.sat')['defines'](function(){
ig['SAT']=ig['Class']['extend']({
'init':function(){

},'mtvForShapeIntersect':function(_0x211a3d,_0x4b029f){
var _0x33a58b=0x2710,_0x22cd45=null,_0x469fa0=[],_0x4e2975=[];
if(_0x211a3d['isCircle']()&&_0x4b029f['isCircle']())_0x469fa0['push'](_0x211a3d['center']['subtract'](_0x4b029f['center'])['normalized']());
else if(_0x4b029f['isCircle']()||_0x211a3d['isCircle']()){
if(_0x211a3d['isCircle']()){
var _0x1493f4=_0x4b029f;
_0x4b029f=_0x211a3d;
_0x211a3d=_0x1493f4;

}for(var _0x38a462=_0x211a3d['pointList'][0x0],_0x486659=_0x4b029f['center']['manhattanDistance'](_0x38a462),_0x1493f4=0x1;
_0x1493f4<_0x211a3d['pointList']['length'];
_0x1493f4++){
var _0x127821=_0x211a3d['pointList'][_0x1493f4],_0x2a4ad9=_0x4b029f['center']['manhattanDistance'](_0x127821);
_0x2a4ad9<_0x486659&&(_0x486659=_0x2a4ad9,_0x38a462=_0x127821);

}_0x4e2975['push'](_0x4b029f['center']['subtract'](_0x38a462)['normalized']());

}else _0x469fa0=_0x211a3d['getNormalizedAxes'](),_0x4e2975=_0x4b029f['getNormalizedAxes']();
for(_0x1493f4=0x0;
_0x1493f4<_0x469fa0['length'];
_0x1493f4++){
var _0x38a462=_0x469fa0[_0x1493f4],_0x2a4ad9=_0x211a3d['project'](_0x38a462),_0x39a8fe=_0x4b029f['project'](_0x38a462);
if(_0x2a4ad9['overlap'](_0x39a8fe)){
_0x486659=_0x2a4ad9['getOverlap'](_0x39a8fe);
if(_0x2a4ad9['contains'](_0x39a8fe)||_0x39a8fe['contains'](_0x2a4ad9))_0x127821=Math['abs'](_0x2a4ad9['min']-_0x39a8fe['min']),_0x2a4ad9=Math['abs'](_0x2a4ad9['max']-_0x39a8fe['max']),_0x486659=_0x127821<_0x2a4ad9?_0x486659+_0x127821:_0x486659+_0x2a4ad9;
_0x486659<_0x33a58b&&(_0x33a58b=_0x486659,_0x22cd45=_0x38a462);

}else return null;

}for(_0x1493f4=0x0;
_0x1493f4<_0x4e2975['length'];
_0x1493f4++)if(_0x38a462=_0x4e2975[_0x1493f4],_0x2a4ad9=_0x211a3d['project'](_0x38a462),_0x39a8fe=_0x4b029f['project'](_0x38a462),_0x2a4ad9['overlap'](_0x39a8fe)){
_0x486659=_0x2a4ad9['getOverlap'](_0x39a8fe);
if(_0x2a4ad9['contains'](_0x39a8fe)||_0x39a8fe['contains'](_0x2a4ad9))_0x127821=Math['abs'](_0x2a4ad9['min']-_0x39a8fe['min']),_0x2a4ad9=Math['abs'](_0x2a4ad9['max']-_0x39a8fe['max']),_0x486659=_0x127821<_0x2a4ad9?_0x486659+_0x127821:_0x486659+_0x2a4ad9;
_0x486659<_0x33a58b&&(_0x33a58b=_0x486659,_0x22cd45=_0x38a462);

}else return null;
return new ig['SAT']['MTV'](_0x22cd45,_0x33a58b);

},'simpleShapeIntersect':function(_0x3a0d72,_0x3572f3){
var _0xa2a262=[],_0x55317e=[];
if(_0x3a0d72['isCircle']()&&_0x3572f3['isCircle']())_0xa2a262['push'](_0x3a0d72['center']['subtract'](_0x3572f3['center'])['normalized']());
else if(_0x3572f3['isCircle']()||_0x3a0d72['isCircle']()){
if(_0x3a0d72['isCircle']()){
var _0x58bd1d=_0x3572f3;
_0x3572f3=_0x3a0d72;
_0x3a0d72=_0x58bd1d;

}for(var _0x5e40d5=_0x3a0d72['pointList'][0x0],_0x56f99a=_0x3572f3['center']['manhattanDistance'](_0x5e40d5),_0x58bd1d=0x1;
_0x58bd1d<_0x3a0d72['pointList']['length'];
_0x58bd1d++){
var _0x45f32b=_0x3a0d72['pointList'][_0x58bd1d],_0x392902=_0x3572f3['center']['manhattanDistance'](_0x45f32b);
_0x392902<_0x56f99a&&(_0x56f99a=_0x392902,_0x5e40d5=_0x45f32b);

}_0x55317e['push'](_0x3572f3['center']['subtract'](_0x5e40d5)['normalized']());

}else _0xa2a262=_0x3a0d72['getNormalizedAxes'](),_0x55317e=_0x3572f3['getNormalizedAxes']();
for(_0x58bd1d=0x0;
_0x58bd1d<_0xa2a262['length'];
_0x58bd1d++)if(_0x56f99a=_0xa2a262[_0x58bd1d],_0x5e40d5=_0x3a0d72['project'](_0x56f99a),_0x56f99a=_0x3572f3['project'](_0x56f99a),!_0x5e40d5['overlap'](_0x56f99a))return!0x1;
for(_0x58bd1d=0x0;
_0x58bd1d<_0x55317e['length'];
_0x58bd1d++)if(_0x56f99a=_0x55317e[_0x58bd1d],_0x5e40d5=_0x3a0d72['project'](_0x56f99a),_0x56f99a=_0x3572f3['project'](_0x56f99a),!_0x56f99a['overlap'](_0x5e40d5))return!0x1;
return!0x0;

}
});
ig['SAT']['Vector2D']=ig['Class']['extend']({
'x':0x0,'y':0x0,'init':function(_0x107e00,_0x5dadca){
this['x']=_0x107e00;
this['y']=_0x5dadca;

},'subtract':function(_0x45a5ed){
return new ig['SAT']['Vector2D'](this['x']-_0x45a5ed['x'],this['y']-_0x45a5ed['y']);

},'getNormal':function(){
return new ig['SAT']['Vector2D'](-this['y'],this['x']);

},'getNormalizedNormal':function(){
return new ig['SAT']['Vector2D'](-this['y'],this['x'])['normalized']();

},'normalized':function(){
var _0xdb3200=Math['sqrt'](this['x']*this['x']+this['y']*this['y']);
return 0x0==_0xdb3200?new ig['SAT']['Vector2D'](0x0,0x0):new ig['SAT']['Vector2D'](this['x']/_0xdb3200,this['y']/_0xdb3200);

},'distance':function(_0x1d2703){
var _0x3c2872=_0x1d2703['x']-this['x'];
_0x1d2703=_0x1d2703['y']-this['y'];
return Math['sqrt'](_0x3c2872*_0x3c2872+_0x1d2703*_0x1d2703);

},'manhattanDistance':function(_0x3cdf72){
var _0x52bc5b=_0x3cdf72['x']-this['x'];
_0x3cdf72=_0x3cdf72['y']-this['y'];
return _0x52bc5b*_0x52bc5b+_0x3cdf72*_0x3cdf72;

},'dotProduct':function(_0x263c77){
return this['x']*_0x263c77['x']+this['y']*_0x263c77['y'];

},'crossProduct':function(_0x3e69d0){
return this['x']*_0x3e69d0['y']-this['y']*_0x3e69d0['x'];

},'getAngle':function(_0x19e320){
return Math['atan2'](this['crossProduct'](_0x19e320),this['dotProduct'](_0x19e320));

}
});
ig['SAT']['Shape']=ig['Class']['extend']({
'pointList':[],'center':null,'init':function(_0x37aed8){
this['pointList']=[];
for(var _0x486851=0x0;
_0x486851<_0x37aed8['length'];
_0x486851++){
var _0xd2f995=_0x37aed8[_0x486851];
this['pointList']['push'](new ig['SAT']['Vector2D'](_0xd2f995['x'],_0xd2f995['y']));

}
},'isCircle':function(){
return!0x1;

},'getAxes':function(){
var _0x1b8624=[];
if(0x1>=this['pointList']['length'])return _0x1b8624;
if(0x2==this['pointList']['length']){
var _0x1a35a5=this['pointList'][0x0],_0xfaadba=this['pointList'][0x1],_0x1a35a5=_0x1a35a5['subtract'](_0xfaadba),_0x1a35a5=_0x1a35a5['getNormal']();
(0x0!=_0x1a35a5['x']||0x0!=_0x1a35a5['y'])&&_0x1b8624['push'](_0x1a35a5);
return _0x1b8624;

}for(var _0x20573e=0x0;
_0x20573e<this['pointList']['length'];
_0x20573e++)_0x1a35a5=this['pointList'][_0x20573e],_0xfaadba=this['pointList'][_0x20573e+0x1==this['pointList']['length']?0x0:_0x20573e+0x1],_0x1a35a5=_0x1a35a5['subtract'](_0xfaadba),_0x1a35a5=_0x1a35a5['getNormal'](),(0x0!=_0x1a35a5['x']||0x0!=_0x1a35a5['y'])&&_0x1b8624['push'](_0x1a35a5);
return _0x1b8624;

},'getNormalizedAxes':function(){
for(var _0x55da3b=[],_0x147ac3=0x0;
_0x147ac3<this['pointList']['length'];
_0x147ac3++){
var _0x255a10=this['pointList'][_0x147ac3]['subtract'](this['pointList'][_0x147ac3+0x1==this['pointList']['length']?0x0:_0x147ac3+0x1])['getNormalizedNormal']();
(0x0!=_0x255a10['x']||0x0!=_0x255a10['y'])&&_0x55da3b['push'](_0x255a10);

}return _0x55da3b;

},'project':function(_0x3f2cf1){
return new ig['SAT']['Projection'](this['pointList'],_0x3f2cf1);

}
});
ig['SAT']['Circle']=ig['SAT']['Shape']['extend']({
'center':null,'radius':0x0,'init':function(_0x46b96b,_0xb1c403){
this['center']=new ig['SAT']['Vector2D'](_0x46b96b['x'],_0x46b96b['y']);
this['radius']=_0xb1c403;

},'isCircle':function(){
return!0x0;

},'getAxes':function(){
return[];

},'getNormalizedAxes':function(){
return[];

},'project':function(_0x1027a0){
var _0x32b0ec=new ig['SAT']['Projection']([],_0x1027a0);
_0x1027a0=this['center']['dotProduct'](_0x1027a0);
_0x32b0ec['min']=_0x1027a0-this['radius'];
_0x32b0ec['max']=_0x1027a0+this['radius'];
return _0x32b0ec;

}
});
ig['SAT']['Projection']=ig['Class']['extend']({
'min':null,'max':null,'init':function(_0x1acea3,_0x25c8db){
if(!_0x1acea3||0x0>=_0x1acea3['length'])return this;
this['min']=_0x1acea3[0x0]['dotProduct'](_0x25c8db);
this['max']=_0x1acea3[0x0]['dotProduct'](_0x25c8db);
for(var _0x3ade49=0x1;
_0x3ade49<_0x1acea3['length'];
_0x3ade49++){
var _0x487ba0=_0x1acea3[_0x3ade49]['dotProduct'](_0x25c8db);
this['min']>_0x487ba0&&(this['min']=_0x487ba0);
_0x487ba0>this['max']&&(this['max']=_0x487ba0);

}
},'overlap':function(_0xa0f8a5){
return!(this['max']<_0xa0f8a5['min']||_0xa0f8a5['max']<this['min']);

},'getOverlap':function(_0x28768c){
var _0x5ce9cb=this['max']-_0x28768c['min'];
_0x28768c=_0x28768c['max']-this['min'];
_0x28768c<_0x5ce9cb&&(_0x5ce9cb=_0x28768c);
return _0x5ce9cb;

},'contains':function(_0x23e24d){
var _0xb15d46=this['max']-this['min'];
if(_0x23e24d['max']-_0x23e24d['min']<_0xb15d46){
var _0x42ad00=this['max']-_0x23e24d['min'];
0x0>=_0x42ad00&&(_0x42ad00=_0x23e24d['max']-this['min']);
if(_0x42ad00>=_0xb15d46)return!0x0;

}return!0x1;

}
});
ig['SAT']['MTV']=ig['Class']['extend']({
'axis':null,'overlapAmount':0x0,'init':function(_0x1dbfe2,_0x41c267){
this['axis']=_0x1dbfe2;
this['overlapAmount']=_0x41c267;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.collision')['defines'](function(){
ig['Collision']=ig['Class']['extend']({
'init':function(){

},'polyPoly':function(_0x371391,_0x1961d3){
for(var _0x1500ab=0x0,_0xbc9b47=0x0;
_0xbc9b47<_0x371391['length'];
_0xbc9b47++){
_0x1500ab=_0xbc9b47+0x1;
_0x1500ab==_0x371391['length']&&(_0x1500ab=0x0);
var _0x47db91=_0x371391[_0xbc9b47],_0x1500ab=_0x371391[_0x1500ab];
if(this['polyLine'](_0x1961d3,_0x47db91['x'],_0x47db91['y'],_0x1500ab['x'],_0x1500ab['y'])||this['polyPoint'](_0x371391,_0x1961d3[0x0]['x'],_0x1961d3[0x0]['y']))return!0x0;

}return!0x1;

},'polyLine':function(_0x4fb808,_0x4ac04e,_0x1d9c7e,_0x4b315a,_0x4d17ee){
for(var _0x1474e8=0x0,_0x36c51e=0x0;
_0x36c51e<_0x4fb808['length'];
_0x36c51e++)if(_0x1474e8=_0x36c51e+0x1,_0x1474e8==_0x4fb808['length']&&(_0x1474e8=0x0),this['lineLine'](_0x4ac04e,_0x1d9c7e,_0x4b315a,_0x4d17ee,_0x4fb808[_0x36c51e]['x'],_0x4fb808[_0x36c51e]['y'],_0x4fb808[_0x1474e8]['x'],_0x4fb808[_0x1474e8]['y']))return!0x0;
return!0x1;

},'lineLine':function(_0x4af213,_0x17c976,_0xfdcb13,_0x470226,_0x1a9ca5,_0x5a6dd0,_0x368555,_0x5d3eef){
var _0x348449=((_0x368555-_0x1a9ca5)*(_0x17c976-_0x5a6dd0)-(_0x5d3eef-_0x5a6dd0)*(_0x4af213-_0x1a9ca5))/((_0x5d3eef-_0x5a6dd0)*(_0xfdcb13-_0x4af213)-(_0x368555-_0x1a9ca5)*(_0x470226-_0x17c976));
_0x4af213=((_0xfdcb13-_0x4af213)*(_0x17c976-_0x5a6dd0)-(_0x470226-_0x17c976)*(_0x4af213-_0x1a9ca5))/((_0x5d3eef-_0x5a6dd0)*(_0xfdcb13-_0x4af213)-(_0x368555-_0x1a9ca5)*(_0x470226-_0x17c976));
return 0x0<=_0x348449&&0x1>=_0x348449&&0x0<=_0x4af213&&0x1>=_0x4af213?!0x0:!0x1;

},'polyPoint':function(_0x34a263,_0x815944,_0x3f89e7){
for(var _0x3b0004=!0x1,_0x3621b0=_0x34a263[0x0]['x'],_0x534e67=_0x34a263[0x0]['x'],_0x5df1f0=_0x34a263[0x0]['y'],_0x2a508e=_0x34a263[0x0]['y'],_0x53c9f2=0x1;
_0x53c9f2<_0x34a263['length'];
_0x53c9f2++)var _0x2ce911=_0x34a263[_0x53c9f2],_0x3621b0=Math['min'](_0x2ce911['x'],_0x3621b0),_0x534e67=Math['max'](_0x2ce911['x'],_0x534e67),_0x5df1f0=Math['min'](_0x2ce911['y'],_0x5df1f0),_0x2a508e=Math['max'](_0x2ce911['y'],_0x2a508e);
if(_0x815944<_0x3621b0||_0x815944>_0x534e67||_0x3f89e7<_0x5df1f0||_0x3f89e7>_0x2a508e)return!0x1;
_0x3621b0=0x0;
_0x534e67=_0x34a263['length']-0x1;
_0x3621b0;
for(_0x534e67;
_0x3621b0<_0x34a263['length'];
_0x534e67=_0x3621b0++)_0x34a263[_0x3621b0]['y']>_0x3f89e7!=_0x34a263[_0x534e67]['y']>_0x3f89e7&&_0x815944<(_0x34a263[_0x534e67]['x']-_0x34a263[_0x3621b0]['x'])*(_0x3f89e7-_0x34a263[_0x3621b0]['y'])/(_0x34a263[_0x534e67]['y']-_0x34a263[_0x3621b0]['y'])+_0x34a263[_0x3621b0]['x']&&(_0x3b0004=!_0x3b0004);
return _0x3b0004;

}
});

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x1e88a7,_0x257cda,_0x563d1f){
this['parent'](_0x1e88a7,_0x257cda,_0x563d1f);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x1e88a7=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x257cda=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x1e88a7['chain'](_0x257cda);
_0x1e88a7['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x2f78b9){
for(k in dynamicClickableEntityDivs)if(k==_0x2f78b9)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x4f0a72,_0x3704b1,_0x418543){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x4f0a72)?(ig['game']['showOverlay']([_0x4f0a72]),$('#'+_0x4f0a72)['find']('[href]')['attr']('href',_0x3704b1)):this['createClickableOutboundLayer'](_0x4f0a72,_0x3704b1,'media/graphics/misc/invisible.png',_0x418543));

},'createClickableOutboundLayer':function(_0x27e8ed,_0x37e4c9,_0x4055ad,_0x112169){
var _0x4528d0=ig['$new']('div');
_0x4528d0['id']=_0x27e8ed;
document['body']['appendChild'](_0x4528d0);
_0x4528d0=$('#'+_0x4528d0['id']);
_0x4528d0['css']('float','left');
_0x4528d0['css']('position','absolute');
if(ig['ua']['mobile']){
var _0xb32a5a=window['innerHeight']/mobileHeight,_0x31edc7=window['innerWidth']/mobileWidth;
_0x4528d0['css']('left',this['pos']['x']*_0x31edc7);
_0x4528d0['css']('top',this['pos']['y']*_0xb32a5a);
_0x4528d0['css']('width',this['size']['x']*_0x31edc7);
_0x4528d0['css']('height',this['size']['y']*_0xb32a5a);

}else _0xb32a5a=w/0x2-destW/0x2,_0x31edc7=h/0x2-destH/0x2,console['log'](_0xb32a5a,_0x31edc7),_0x4528d0['css']('left',_0xb32a5a+this['pos']['x']*multiplier),_0x4528d0['css']('top',_0x31edc7+this['pos']['y']*multiplier),_0x4528d0['css']('width',this['size']['x']*multiplier),_0x4528d0['css']('height',this['size']['y']*multiplier);
_0x112169?_0x4528d0['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x37e4c9+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x4055ad+'\x27></a>'):_0x4528d0['html']('<a\x20href=\x27'+_0x37e4c9+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x4055ad+'\x27></a>');
dynamicClickableEntityDivs[_0x27e8ed]={

};
dynamicClickableEntityDivs[_0x27e8ed]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x27e8ed]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x27e8ed]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x27e8ed]['entity_pos_y']=this['pos']['y'];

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
ig['module']('game.entities.primary')['requires']('impact.entity')['defines'](function(){
EntityPrimary=ig['Entity']['extend']({
'name':'primary','vertices':[],'soundCheck':function(_0x414207){
return ig['soundHandler']['sfxPlayer']['soundList'][_0x414207]['_sounds'][0x0]['_ended'];

},'shuffleArray2':function(_0x232680){
for(var _0x126400=_0x232680['length'],_0x4c1349,_0x4fa677;
0x0!==_0x126400;
)_0x4fa677=Math['floor'](Math['random']()*_0x126400),_0x126400-=0x1,_0x4c1349=_0x232680[_0x126400],_0x232680[_0x126400]=_0x232680[_0x4fa677],_0x232680[_0x4fa677]=_0x4c1349;
return _0x232680;

},'shuffleArray':function(_0x20fd6c){
for(var _0x3915aa=_0x20fd6c['length'],_0x4a1def,_0x52b3e6;
0x0<_0x3915aa;
)_0x52b3e6=Math['floor'](Math['random']()*_0x3915aa),_0x3915aa--,_0x4a1def=_0x20fd6c[_0x3915aa],_0x20fd6c[_0x3915aa]=_0x20fd6c[_0x52b3e6],_0x20fd6c[_0x52b3e6]=_0x4a1def;
return _0x20fd6c;

},'fnGetAngleRad':function(_0x2c0986,_0x1af404){
return Math['atan2'](_0x2c0986,_0x1af404);

},'fnGetDistance':function(_0x5b9a38,_0x573e20){
var _0x13e634=_0x5b9a38['x']-_0x573e20['x'],_0x3cf396=_0x5b9a38['y']-_0x573e20['y'];
return Math['sqrt'](_0x13e634*_0x13e634+_0x3cf396*_0x3cf396);

},'fnGetQuadrantContext':function(){
var _0x6fb2fc=0.5*Math['PI'];
return{
'right':0x0,'bottom':_0x6fb2fc,'left':0x2*_0x6fb2fc,'top':-0x1*_0x6fb2fc
};

},'fnGetQuadrantAnimation':function(){
var _0x5c5c52=0.5*Math['PI'];
return{
'right':_0x5c5c52,'bottom':0x2*_0x5c5c52,'left':0x3*_0x5c5c52,'top':0x0
};

},'fnCtxDot':function(_0x55e2ca,_0x26920d,_0x1c27c2,_0x4b6c7b,_0xa21e1c){
_0xa21e1c=_0xa21e1c||0x2;
_0x55e2ca['fillStyle']=_0x4b6c7b||'black';
_0x55e2ca['fillRect'](_0x26920d-_0xa21e1c/0x2,_0x1c27c2-_0xa21e1c/0x2,_0xa21e1c,_0xa21e1c);
_0x55e2ca['restore']();

},'fnDrawText':function(_0x1472bc,_0x1b8851,_0x41e77a,_0x178586,_0x38945c,_0x47fb39,_0x40cdb5){
this['string']=_0x1b8851;
this['width']=_0x41e77a;
this['height']=_0x178586;
this['textcolor']=_0x38945c;
this['textsize']=_0x47fb39;
_0x1472bc=ig['system']['context'];
_0x1472bc['save']();
_0x1472bc['font']=this['textsize'];
_0x1472bc['textAlign']=_0x40cdb5||'center';
_0x1472bc['fillStyle']=this['textcolor'];
_0x1472bc['fillText'](this['string'],this['width'],this['height']);
_0x1472bc['restore']();

},'fnDrawStrokeText':function(_0x35dfb9,_0x26755e,_0x156c47,_0x3f6fd3,_0x2ba385,_0x2236b3,_0x5076d6){
ig['system']['context']['save']();
ig['system']['context']['font']=_0x35dfb9;
ig['system']['context']['lineWidth']=_0x26755e;
ig['system']['context']['strokeStyle']=_0x156c47;
ig['system']['context']['textAlign']=_0x3f6fd3||'center';
ig['system']['context']['strokeText'](_0x2ba385,_0x2236b3,_0x5076d6);
ig['system']['context']['restore']();

},'fnDrawRectangle':function(_0x3991db,_0x39b211,_0x4a6d43,_0x4d37d2,_0xa78b32,_0x371fc3){
ig['system']['context']['save']();
ig['system']['context']['fillStyle']=_0x3991db;
ig['system']['context']['globalAlpha']=_0x371fc3;
ig['system']['context']['fillRect'](_0x4d37d2,_0xa78b32,_0x39b211,_0x4a6d43);
ig['system']['context']['restore']();

},'totalDaysinMonth':function(){
new Date()['getMonth']();

},'daysInMonth':function(_0x54d502,_0x30860a){
return new Date(_0x30860a,_0x54d502,0x0)['getDate']();

},'weekAndDay':function(){
for(var _0x3863c0=new Date(),_0x3ef551=0x0,_0x8928aa=_0x3863c0['getTime'](),_0x38b75d=_0x3863c0=_0x3863c0['getMonth']();
_0x38b75d==_0x3863c0;
)_0x3ef551++,_0x38b75d=new Date(_0x8928aa-0x240c8400*_0x3ef551)['getMonth']();
return _0x3ef551;

},'getMonthString':function(){
this['month']=new Date()['getMonth']();
0x0==this['month']?this['month']='January':0x1==this['month']?this['month']='February':0x2==this['month']?this['month']='March':0x3==this['month']?this['month']='April':0x4==this['month']?this['month']='May':0x5==this['month']?this['month']='June':0x6==this['month']?this['month']='July':0x7==this['month']?this['month']='August':0x8==this['month']?this['month']='September':0x9==this['month']?this['month']='October':0xa==this['month']?this['month']='November':0xb==this['month']&&(this['month']='December');
return this['month'];

},'getFullToday':function(){
this['objToday']=new Date();
weekday='Sunday\x20Monday\x20Tuesday\x20Wednesday\x20Thursday\x20Friday\x20Saturday'['split']('\x20');
dayOfWeek=weekday[this['objToday']['getDay']()];
domEnder=function(){
var _0x3d8d13=this['objToday'];
if(/1/['test'](parseInt((_0x3d8d13+'')['charAt'](0x0))))return'th';
_0x3d8d13=parseInt((_0x3d8d13+'')['charAt'](0x1));
return 0x1==_0x3d8d13?'st':0x2==_0x3d8d13?'nd':0x3==_0x3d8d13?'rd':'th';

}();
dayOfMonth=this['today']+(0xa>this['objToday']['getDate']())?'0'+this['objToday']['getDate']()+domEnder:this['objToday']['getDate']()+domEnder;
months='January\x20February\x20March\x20April\x20May\x20June\x20July\x20August\x20September\x20October\x20November\x20December'['split']('\x20');
curMonth=months[this['objToday']['getMonth']()];
curYear=this['objToday']['getFullYear']();
curHour=0xc<this['objToday']['getHours']()?this['objToday']['getHours']()-0xc:0xa>this['objToday']['getHours']()?'0'+this['objToday']['getHours']():this['objToday']['getHours']();
curMinute=0xa>this['objToday']['getMinutes']()?'0'+this['objToday']['getMinutes']():this['objToday']['getMinutes']();
curSeconds=0xa>this['objToday']['getSeconds']()?'0'+this['objToday']['getSeconds']():this['objToday']['getSeconds']();
curMeridiem=0xc<this['objToday']['getHours']()?'PM':'AM';
this['today']=curHour+':'+curMinute+'.'+curSeconds+curMeridiem+'\x20'+dayOfWeek+'\x20'+dayOfMonth+'\x20of\x20'+curMonth+',\x20'+curYear;

},'checkHighScoreWeek':function(){
this['high']=Math['max'](ig['game']['firstweek'][0x0],ig['game']['firstweek'][0x1],ig['game']['firstweek'][0x2],ig['game']['firstweek'][0x3],ig['game']['firstweek'][0x4],ig['game']['firstweek'][0x5],ig['game']['firstweek'][0x6]);
ig['game']['allweek'][0x0]=this['high'];
ig['game']['storage']['set']('plane-allweek',ig['game']['allweek']);
this['high']=Math['max'](ig['game']['secondweek'][0x0],ig['game']['secondweek'][0x1],ig['game']['secondweek'][0x2],ig['game']['secondweek'][0x3],ig['game']['secondweek'][0x4],ig['game']['secondweek'][0x5],ig['game']['secondweek'][0x6]);
ig['game']['allweek'][0x1]=this['high'];
ig['game']['storage']['set']('plane-allweek',ig['game']['allweek']);
this['high']=Math['max'](ig['game']['thirdweek'][0x0],ig['game']['thirdweek'][0x1],ig['game']['thirdweek'][0x2],ig['game']['thirdweek'][0x3],ig['game']['thirdweek'][0x4],ig['game']['thirdweek'][0x5],ig['game']['thirdweek'][0x6]);
ig['game']['allweek'][0x2]=this['high'];
ig['game']['storage']['set']('plane-allweek',ig['game']['allweek']);
this['high']=Math['max'](ig['game']['fourthweek'][0x0],ig['game']['fourthweek'][0x1],ig['game']['fourthweek'][0x2],ig['game']['fourthweek'][0x3],ig['game']['fourthweek'][0x4],ig['game']['fourthweek'][0x5],ig['game']['fourthweek'][0x6]);
ig['game']['allweek'][0x3]=this['high'];
ig['game']['storage']['set']('plane-allweek',ig['game']['allweek']);
this['high']=Math['max'](ig['game']['fifthweek'][0x0],ig['game']['fifthweek'][0x1],ig['game']['fifthweek'][0x2],ig['game']['fifthweek'][0x3],ig['game']['fifthweek'][0x4],ig['game']['fifthweek'][0x5],ig['game']['fifthweek'][0x6]);
ig['game']['allweek'][0x4]=this['high'];
ig['game']['storage']['set']('plane-allweek',ig['game']['allweek']);

},'dateSet':function(_0x56bce1,_0x57fa09){
this['date']=new Date()['getDate']();
this['month']=new Date()['getMonth']();
this['week']&&(ig['game']['dateweek1'][_0x57fa09]=this['date'],ig['game']['storage']['set']('plane-dateweek1',ig['game']['dateweek1']));
this['week']&&(ig['game']['dateweek2'][_0x57fa09]=this['date'],ig['game']['storage']['set']('plane-dateweek2',ig['game']['dateweek2']));
this['week']&&(ig['game']['dateweek3'][_0x57fa09]=this['date'],ig['game']['storage']['set']('plane-dateweek3',ig['game']['dateweek3']));
this['week']&&(ig['game']['dateweek4'][_0x57fa09]=this['date'],ig['game']['storage']['set']('plane-dateweek4',ig['game']['dateweek4']));
this['week']&&(ig['game']['dateweek5'][_0x57fa09]=this['date'],ig['game']['storage']['set']('plane-dateweek5',ig['game']['dateweek5']));

},'wrapText':function(_0x5e4cb5,_0x2b5771,_0x1e9cfe,_0x6a5d7f,_0x588eea,_0x5423d3){
_0x2b5771=_0x2b5771['split']('\x0a');
for(var _0x2484f5='',_0x24aad1=0x0;
_0x24aad1<_0x2b5771['length'];
_0x24aad1++)_0x2484f5=_0x2484f5+_0x2b5771[_0x24aad1]+'\x20breakLine\x20';
_0x2b5771=_0x2484f5['split']('\x20');
_0x2484f5='';
for(_0x24aad1=0x0;
_0x24aad1<_0x2b5771['length'];
_0x24aad1++)if('breakLine'!=_0x2b5771[_0x24aad1]){
var _0x1d6df2=_0x2484f5+_0x2b5771[_0x24aad1]+'\x20';
_0x5e4cb5['measureText'](_0x1d6df2)['width']>_0x588eea&&0x0<_0x24aad1?(_0x5e4cb5['fillText'](_0x2484f5,_0x1e9cfe,_0x6a5d7f),_0x2484f5=_0x2b5771[_0x24aad1]+'\x20',_0x6a5d7f+=_0x5423d3):_0x2484f5=_0x1d6df2;

}else _0x5e4cb5['fillText'](_0x2484f5,_0x1e9cfe,_0x6a5d7f),_0x2484f5='',_0x6a5d7f+=_0x5423d3;
_0x5e4cb5['fillText'](_0x2484f5,_0x1e9cfe,_0x6a5d7f);

},'setSAT':function(_0x2b8d0f){
this['sat']=[];
this['vertices']=[_0x2b8d0f];
for(_0x2b8d0f=0x0;
_0x2b8d0f<this['vertices']['length'];
_0x2b8d0f++)for(var _0x16ef26=0x0;
_0x16ef26<this['vertices'][_0x2b8d0f]['length'];
_0x16ef26++)this['vertices'][_0x2b8d0f][_0x16ef26]['x']+=this['pos']['x']+0.5*this['size']['x'],this['vertices'][_0x2b8d0f][_0x16ef26]['y']+=this['pos']['y']+0.5*this['size']['y'];
for(_0x2b8d0f=0x0;
_0x2b8d0f<this['vertices']['length'];
_0x2b8d0f++)this['sat']['push'](new ig['SAT']['Shape'](this['vertices'][_0x2b8d0f]));

},'showSAT':function(){
if(!0x0==ig['Entity']['_debugShowBoxes']){
var _0x1b70b0=ig['system']['context'];
_0x1b70b0['lineWidth']=0x2;
_0x1b70b0['strokeStyle']='rgb(0,255,188)';
for(var _0xd3f58a=0x0;
_0xd3f58a<this['vertices']['length'];
_0xd3f58a++){
for(var _0xa9b54b=0x0;
_0xa9b54b<this['vertices'][_0xd3f58a]['length'];
_0xa9b54b++){
var _0x12aaa0=this['vertices'][_0xd3f58a][_0xa9b54b]['x'],_0x1f3903=this['vertices'][_0xd3f58a][_0xa9b54b]['y'];
0x0==_0xa9b54b?(_0x1b70b0['beginPath'](),_0x1b70b0['moveTo'](_0x12aaa0,_0x1f3903)):_0x1b70b0['lineTo'](_0x12aaa0,_0x1f3903);

}_0x1b70b0['closePath']();
_0x1b70b0['stroke']();

}
}
},'checkSAT':function(){
for(var _0x311c41=!0x1,_0x3c90e0=0x0;
_0x3c90e0<this['sat']['length'];
_0x3c90e0++)if(ig['game']['sat']['simpleShapeIntersect'](this['getPointerSAT'](),this['sat'][_0x3c90e0])){
_0x311c41=!0x0;
break;

}return _0x311c41;

},'getPointerSAT':function(){
return new ig['SAT']['Shape']([{
'x':this['pointer']['pos']['x'],'y':this['pointer']['pos']['y']
}]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button')['requires']('game.entities.primary','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'sfxButton':'btnSound','init':function(_0x571fe8,_0x1a24c0,_0x208c09){
this['parent'](_0x571fe8,_0x1a24c0,_0x208c09);
!ig['global']['wm']&&!isNaN(_0x208c09['zIndex'])&&(this['zIndex']=_0x208c09['zIndex']);
_0x571fe8=Math['floor'](0x100*Math['random']());
_0x1a24c0=Math['floor'](0x100*Math['random']());
_0x208c09=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x571fe8+','+_0x208c09+','+_0x1a24c0+',1)';

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play'](this['sfxButton']);

},'clicking':function(){

},'released':function(){

},'checkOverlapWithPointer':function(){
var _0xe369e=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
_0xe369e['pos']['x']>this['pos']['x']+this['size']['x']&&this['released']();
_0xe369e['pos']['x']+_0xe369e['size']['x']<this['pos']['x']&&this['released']();
_0xe369e['pos']['y']>this['pos']['y']+this['size']['y']&&this['released']();
_0xe369e['pos']['y']+_0xe369e['size']['y']<this['pos']['y']&&this['released']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x333a2f){
this['pos']=new Vector2(_0x333a2f['pos']['x'],_0x333a2f['pos']['y']);
this['size']=new Vector2(_0x333a2f['size']['x'],_0x333a2f['size']['y']);
var _0x8b689d='more-games',_0x46e9a1='www.google.com',_0x343dfa=!0x1;
_0x333a2f['div_layer_name']&&(_0x8b689d=_0x333a2f['div_layer_name']);
_0x333a2f['link']&&(_0x46e9a1=_0x333a2f['link']);
_0x333a2f['newWindow']&&(_0x343dfa=_0x333a2f['newWindow']);
this['createClickableLayer'](_0x8b689d,_0x46e9a1,_0x343dfa);

},'createClickableLayer':function(_0x4c8cab,_0xaf9a43,_0x519b5b){
this['identifier']=_0x4c8cab;
var _0x1ee409=ig['domHandler']['getElementById']('#'+_0x4c8cab);
_0x1ee409?(ig['domHandler']['show'](_0x1ee409),ig['domHandler']['attr'](_0x1ee409,'href',_0xaf9a43)):this['createClickableOutboundLayer'](_0x4c8cab,_0xaf9a43,this['invisImagePath'],_0x519b5b);

},'update':function(_0x4cbc7f,_0x127a91){
this['pos']['x']===_0x4cbc7f&&this['pos']['y']===_0x127a91||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x43d6d8,_0x497d7d,_0x3275d1,_0x1f786e){
var _0x206001=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x206001,'id',_0x43d6d8);
var _0x3f6603=ig['domHandler']['create']('a');
_0x1f786e?(ig['domHandler']['attr'](_0x3f6603,'href',_0x497d7d),ig['domHandler']['attr'](_0x3f6603,'target','_blank')):ig['domHandler']['attr'](_0x3f6603,'href',_0x497d7d);
_0x497d7d=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x497d7d,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x497d7d,'src',_0x3275d1);
_0x3275d1=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x1f786e=ig['domHandler']['getElementById']('#canvas');
_0x1f786e=ig['domHandler']['getOffsets'](_0x1f786e);
var _0x201fe5=_0x1f786e['left'],_0xb3d273=_0x1f786e['top'];
console['log'](_0x1f786e['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x1f786e=Math['floor'](_0x201fe5+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xb3d273=Math['floor'](_0xb3d273+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x201fe5=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3275d1=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x1f786e=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xb3d273=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x201fe5=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3275d1=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x1f786e=ig['domHandler']['getElementById']('#canvas'),_0x1f786e=ig['domHandler']['getOffsets'](_0x1f786e),_0x201fe5=_0x1f786e['left'],_0xb3d273=_0x1f786e['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x1f786e=Math['floor'](_0x201fe5+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xb3d273=Math['floor'](_0xb3d273+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x201fe5=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3275d1=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x1f786e=Math['floor'](_0x201fe5+this['pos']['x']*_0x3275d1)+'px',_0xb3d273=Math['floor'](_0xb3d273+this['pos']['y']*_0x3275d1)+'px',_0x201fe5=Math['floor'](this['size']['x']*_0x3275d1)+'px',_0x3275d1=Math['floor'](this['size']['y']*_0x3275d1)+'px');
ig['domHandler']['css'](_0x206001,{
'float':'left','position':'absolute','left':_0x1f786e,'top':_0xb3d273,'width':_0x201fe5,'height':_0x3275d1,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x206001,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x3f6603,_0x497d7d);
ig['domHandler']['appendChild'](_0x206001,_0x3f6603);
ig['domHandler']['appendToBody'](_0x206001);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x43d6d8]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x43d6d8]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x43d6d8]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x43d6d8]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x43d6d8]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x52cc95,_0x2fa973,_0xef29ee){
this['parent'](_0x52cc95,_0x2fa973,_0xef29ee);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0xef29ee&&_0xef29ee['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0xef29ee['div_layer_name']?_0xef29ee['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x184a0d=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x184a0d);

},'hide':function(){
var _0x3502b0=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x3502b0);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x5866ff,_0x1e7e74,_0x1b1b11){
this['parent'](_0x5866ff,_0x1e7e74,_0x1b1b11);
if(_0x1b1b11)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x5866ff=_0x1b1b11['div_layer_name'],console['log']('settings.centralize:',_0x1b1b11['centralize']),_0x1b1b11['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x5866ff='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x5866ff,'centralize':centralize
});

}catch(_0x2faa3c){
console['log'](_0x2faa3c);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/game/ui/btn-moregames.png',0x76,0x7c),'size':{
'x':0x76,'y':0x7c
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x22af55,_0x295e88,_0x40cd2e){
this['parent'](_0x22af55,_0x295e88,_0x40cd2e);
ig['global']['wm']||(this['div_layer_name']=_0x40cd2e['div_layer_name']?_0x40cd2e['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x144eb6=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x144eb6&&ig['domHandler']['show'](_0x144eb6);

},'hide':function(){
var _0x506f83=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x506f83&&ig['domHandler']['hide'](_0x506f83);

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
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x4a67df,_0x251c9a,_0x5d8091){
this['parent'](_0x4a67df,_0x251c9a,_0x5d8091);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x3d162e){
console['log'](_0x3d162e);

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
var _0x7d56ce=ig['system']['context'];
_0x7d56ce['save']();
var _0x324bf8=ig['system']['width']/0x2,_0x3e9934=ig['system']['height']/0x2;
_0x7d56ce['translate'](_0x324bf8,_0x3e9934);
_0x7d56ce['rotate'](this['move']*Math['PI']/0xb4);
_0x7d56ce['beginPath']();
_0x7d56ce['moveTo'](0x0,0x0);
for(var _0x15e60c=0x0,_0x2873be=0x1;
0x30>=_0x2873be;
_0x2873be+=0x1)_0x7d56ce['lineTo'](0x0+0x320*Math['cos'](0x2*_0x2873be*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x2873be*Math['PI']/0x30)),_0x15e60c++,0x2==_0x15e60c&&(_0x15e60c=0x0,_0x7d56ce['lineTo'](0x0,0x0));
_0x7d56ce['translate'](-_0x324bf8,-_0x3e9934);
_0x324bf8=_0x7d56ce['createRadialGradient'](_0x324bf8,_0x3e9934,0x64,_0x324bf8,_0x3e9934,0xfa);
_0x324bf8['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x324bf8['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x7d56ce['fillStyle']=_0x324bf8;
_0x7d56ce['fill']();
_0x7d56ce['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x4ae6ac,_0x46cd8a,_0x5dadf1){
this['parent'](_0x4ae6ac,_0x46cd8a,_0x5dadf1);

},'ready':function(){
ig['wm']||(_SETTINGS['DeveloperBranding']['Splash']['Enabled']?this['initTimer']=new ig['Timer'](0.1):(ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']()));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x6adf43){

}
},'draw':function(){
this['parent']();
ig['global']['wm']||(this['nextLevelTimer']&&0x0>this['nextLevelTimer']['delta']()&&(ig['system']['context']['globalAlpha']=-this['nextLevelTimer']['delta']()),this['drawKittyOpening']());

},'updateKittyOpening':function(){
if(this['initTimer']&&0x0<this['initTimer']['delta']()){
this['initTimer']=null;
try{
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);

}catch(_0x3bb208){
console['log'](_0x3bb208);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

},'drawKittyOpening':function(){
var _0x20df65=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x20df65['addColorStop'](0x0,'#ffed94');
_0x20df65['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x20df65;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0xf19cde){
this['objectArray']['push'](_0xf19cde);

},'clickObject':function(_0x250887){
this['isFirstPressed']&&'function'==typeof _0x250887['clicked']&&(_0x250887['clicked'](),this['addToClickedObjectList'](_0x250887));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x250887['clicking']&&_0x250887['clicking']();
this['isReleased']&&'function'==typeof _0x250887['released']&&(_0x250887['released'](),this['removeFromClickedObjectList'](_0x250887));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x308b21=null,_0x6b9feb=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x6b9feb&&(_0x6b9feb=this['objectArray'][a]['zIndex'],_0x308b21=this['objectArray'][a]);
if(null!=_0x308b21)null!=this['hoveringItem']?this['hoveringItem']!=_0x308b21&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x308b21['over']&&_0x308b21['over']()):'function'==typeof _0x308b21['over']&&_0x308b21['over'](),this['hoveringItem']=_0x308b21,this['clickObject'](_0x308b21),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x308b21=0x0;
_0x308b21<this['clickedObjectList']['length'];
_0x308b21++)_0x6b9feb=this['clickedObjectList'][_0x308b21],'function'==typeof _0x6b9feb['releasedOutside']&&_0x6b9feb['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x440382){
this['clickedObjectList']['push'](_0x440382);

},'removeFromClickedObjectList':function(_0x39be31){
for(var _0x4bcc13=[],_0x2783b9=0x0;
_0x2783b9<this['clickedObjectList']['length'];
_0x2783b9++){
var _0x1f43c7=this['clickedObjectList'][_0x2783b9];
_0x1f43c7!=_0x39be31&&_0x4bcc13['push'](_0x1f43c7);

}this['clickedObjectList']=_0x4bcc13;

},'getSAT':function(){
this['refreshPos']();
this['pos']['x']+=ig['game']['screen']['x'];
this['pos']['y']+=ig['game']['screen']['y'];
var _0x50dce5=[];
_0x50dce5[0x0]={
'x':this['pos']['x'],'y':this['pos']['y']
};
_0x50dce5[0x1]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']
};
_0x50dce5[0x2]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']+this['size']['y']
};
_0x50dce5[0x3]={
'x':this['pos']['x'],'y':this['pos']['y']+this['size']['y']
};
return new ig['SAT']['Shape'](_0x50dce5);

},'getVertices':function(){
this['refreshPos']();
this['pos']['x']+=ig['game']['screen']['x'];
this['pos']['y']+=ig['game']['screen']['y'];
var _0x540271=[];
_0x540271[0x0]={
'x':this['pos']['x'],'y':this['pos']['y']
};
_0x540271[0x1]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']
};
_0x540271[0x2]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']+this['size']['y']
};
_0x540271[0x3]={
'x':this['pos']['x'],'y':this['pos']['y']+this['size']['y']
};
return _0x540271;

},'getPoint':function(){
this['refreshPos']();
this['pos']['x']+=ig['game']['screen']['x'];
this['pos']['y']+=ig['game']['screen']['y'];
return{
'x':this['pos']['x'],'y':this['pos']['y']
};

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x12d0b9,_0x160163,_0x6b713a){
this['parent'](_0x12d0b9,_0x160163,_0x6b713a);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x20f888,_0x44c554,_0x4aa4d4){
this['parent'](_0x20f888,_0x44c554,_0x4aa4d4);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x8f60c8){
for(k in dynamicClickableEntityDivs)if(k==_0x8f60c8)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x51965a,_0x41c225,_0x4f68e8){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x51965a)?(ig['game']['showOverlay']([_0x51965a]),$('#'+_0x51965a)['find']('[href]')['attr']('href',_0x41c225)):this['createClickableOutboundLayer'](_0x51965a,_0x41c225,'media/graphics/misc/invisible.png',_0x4f68e8));

},'createClickableOutboundLayer':function(_0xb2146,_0x302b4,_0x5f52d2,_0x45f9a7){
var _0x206917=ig['$new']('div');
_0x206917['id']=_0xb2146;
document['body']['appendChild'](_0x206917);
$('#'+_0x206917['id'])['css']('float','left');
$('#'+_0x206917['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x206917['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x206917['id'])['css']('position','absolute');
var _0x29c47b=w/0x2-destW/0x2,_0x23aa40=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x206917['id'])['css']('left',this['pos']['x']),$('#'+_0x206917['id'])['css']('top',this['pos']['y'])):($('#'+_0x206917['id'])['css']('left',_0x29c47b+this['pos']['x']*multiplier),$('#'+_0x206917['id'])['css']('top',_0x23aa40+this['pos']['y']*multiplier));
_0x45f9a7?$('#'+_0x206917['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x302b4+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5f52d2+'\x27></a>'):$('#'+_0x206917['id'])['html']('<a\x20href=\x27'+_0x302b4+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5f52d2+'\x27></a>');
dynamicClickableEntityDivs[_0xb2146]={

};
dynamicClickableEntityDivs[_0xb2146]['width']=$('#'+_0x206917['id'])['width']();
dynamicClickableEntityDivs[_0xb2146]['height']=$('#'+_0x206917['id'])['height']();
dynamicClickableEntityDivs[_0xb2146]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0xb2146]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x3850fe=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x3850fe['length'];
i++)_0x3850fe[i]!=this&&(_0x3850fe[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x405e1a=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x405e1a['length'];
i++)_0x405e1a[i]!=this&&(_0x405e1a[i]['isSelected']=!0x1);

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
ig['module']('game.entities.settings.controller')['requires']('game.entities.primary')['defines'](function(){
EntityController=EntityPrimary['extend']({
'init':function(){
ig['game']['controller']=this;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-settings')['requires']('game.entities.buttons.button','game.entities.primary')['defines'](function(){
EntityButtonSettings=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'settingsImg':new ig['AnimationSheet']('media/graphics/game/ui/btn-settings.png',0x76,0x7c),'settingsSmallImg':new ig['AnimationSheet']('media/graphics/game/ui/btn-settings-small.png',0x76,0x7c),'size':{
'x':0x76,'y':0x7c
},'currentPlace':'','name':'button-settings','spawnPopup':!0x1,'init':function(_0x264341,_0x59b523,_0x2dd43b){
this['parent'](_0x264341,_0x59b523,_0x2dd43b);
this['anims']['idle']=new ig['Animation'](this['settingsImg'],0x0,[0x0],!0x0);
this['anims']['click']=new ig['Animation'](this['settingsSmallImg'],0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle'];

},'draw':function(){
this['parent']();

},'clicked':function(){
!ig['game']['gameOver']&&!ig['game']['clickBtn']&&(this['parent'](),this['currentAnim']=this['anims']['click'],this['checkOverlapWithPointer'](),ig['game']['spawnPopup']||(this['popUp']=ig['game']['spawnEntity'](EntityPopupSettings,0x0,-0x3e8,{
'main':this
}),ig['game']['spawnPopup']=!0x0));

},'clicking':function(){
this['checkOverlapWithPointer']();

},'released':function(){
this['currentAnim']=this['anims']['idle'];

}
});
EntityMusicVolume=EntityPrimary['extend']({
'size':{
'x':0x43,'y':0x4a
},'name':'music-volume','bar':new ig['Image']('media/graphics/game/ui/bar.png'),'border':new ig['Image']('media/graphics/game/ui/bar-border.png'),'icon':new ig['Image']('media/graphics/game/ui/music-icon.png'),'init':function(_0x479ebf,_0x8edac9,_0x3a5072){
this['parent'](_0x479ebf,_0x8edac9,_0x3a5072);
this['size']['x']=this['bar']['width'];
this['size']['y']=this['bar']['height'];

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
this['border']['draw'](this['pos']['x']+0xf,this['pos']['y']);
this['icon']['draw'](this['pos']['x']-0x41,this['pos']['y']-0xf);
(0x280==ig['game']['load']('musicPos')||0x136<ig['game']['load']('musicPos'))&&this['bar']['draw'](this['pos']['x']+0xf,this['pos']['y']-0x2,0x0,0x0,ig['game']['load']('musicVol')*this['bar']['width'],this['bar']['height']);
0x136==ig['game']['load']('musicPos')&&this['bar']['draw'](this['pos']['x']+0xf,this['pos']['y']-0x2,0x0,0x0,ig['game']['load']('musicVol')*this['bar']['width']+0x2,this['bar']['height']);

}
});
EntitySoundVolume=EntityPrimary['extend']({
'size':{
'x':0x43,'y':0x4a
},'name':'sound-volume','bar':new ig['Image']('media/graphics/game/ui/bar.png'),'border':new ig['Image']('media/graphics/game/ui/bar-border.png'),'icon':new ig['Image']('media/graphics/game/ui/sfx-icon.png'),'init':function(_0x195322,_0x16108c,_0x1f4709){
this['parent'](_0x195322,_0x16108c,_0x1f4709);
this['size']['x']=this['bar']['width'];
this['size']['y']=this['bar']['height'];

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
this['border']['draw'](this['pos']['x']+0xf,this['pos']['y']);
this['icon']['draw'](this['pos']['x']-0x41,this['pos']['y']-0xf);
(0x280==ig['game']['load']('soundPos')||0x136<ig['game']['load']('soundPos'))&&this['bar']['draw'](this['pos']['x']+0xf,this['pos']['y']-0x2,0x0,0x0,ig['game']['load']('soundVol')*this['bar']['width'],this['bar']['height']);
0x136==ig['game']['load']('soundPos')&&this['bar']['draw'](this['pos']['x']+0xf,this['pos']['y']-0x2,0x0,0x0,ig['game']['load']('soundVol')*this['bar']['width']+0x2,this['bar']['height']);

}
});
EntityButtonMusicslider=EntityButton['extend']({
'size':{
'x':0x41,'y':0x47
},'offset':{
'x':0x0,'y':0x0
},'type':ig['Entity']['TYPE']['B'],'name':'btn-music','cli':!0x1,'musicPos':0x0,'musicVol':0x0,'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/slider.png',0x41,0x47),'init':function(_0x4faadf,_0x49db4a,_0x44d8e0){
this['parent'](_0x4faadf,_0x49db4a,_0x44d8e0);
this['addAnim']('idle',0x1,[0x0]);
this['currentAnim']=this['anims']['idle'];
this['currentAnim']['pivot']['x']=this['size']['x']/0x2;
this['musicPos']=ig['game']['load']('musicPos');
this['musicVol']=ig['game']['load']('musicVol');
this['pos']['x']=null==this['musicPos']?0x258:this['musicPos'];

},'ready':function(){

},'update':function(){
this['parent']();

},'endUp':function(){

},'clicked':function(){
this['cli']=!0x0;
this['parent']();

},'clicking':function(){
ig['game']['clickBtn']&&(this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0],this['pos']['x']=this['pointer']['pos']['x']-0xf,this['pos']['x']>ig['system']['width']/0x4+0x190?this['pos']['x']=ig['system']['width']/0x4+0x190:this['pos']['x']<ig['system']['width']/0x4+0x46&&(this['pos']['x']=ig['system']['width']/0x4+0x46),this['musicPos']=this['pos']['x'],this['musicVol']=(this['pos']['x']-(ig['system']['width']/0x4+0x46))/(ig['system']['width']/0x4+0x190-(ig['system']['width']/0x4+0x46)),ig['soundHandler']['bgmPlayer']['volume'](this['musicVol']),ig['game']['save']('musicPos',this['musicPos']),ig['game']['save']('musicVol',this['musicVol']));

},'released':function(){
this['cli']=!0x1;

},'draw':function(){
this['parent']();

}
});
EntityButtonSoundslider=EntityButton['extend']({
'size':{
'x':0x41,'y':0x47
},'offset':{
'x':0x0,'y':0x0
},'type':ig['Entity']['TYPE']['A'],'name':'btn-sound','cli':!0x1,'soundPos':0x0,'soundVol':0x0,'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/slider.png',0x41,0x47),'init':function(_0x8c8100,_0x12c8b8,_0x38a95a){
this['parent'](_0x8c8100,_0x12c8b8,_0x38a95a);
this['addAnim']('idle',0x1,[0x0]);
this['currentAnim']=this['anims']['idle'];
this['currentAnim']['pivot']['x']=this['size']['x']/0x2;
this['soundPos']=ig['game']['load']('soundPos');
this['soundVol']=ig['game']['load']('soundVol');
this['pos']['x']=null==this['soundPos']?0x258:this['soundPos'];

},'ready':function(){

},'update':function(){
this['parent']();

},'endUp':function(){

},'clicked':function(){
this['cli']=!0x0;
this['parent']();

},'clicking':function(){
ig['game']['clickBtn']&&(this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0],this['pos']['x']=this['pointer']['pos']['x']-0xf,this['pos']['x']>ig['system']['width']/0x4+0x190?this['pos']['x']=ig['system']['width']/0x4+0x190:this['pos']['x']<ig['system']['width']/0x4+0x46&&(this['pos']['x']=ig['system']['width']/0x4+0x46),this['soundPos']=this['pos']['x'],this['soundVol']=(this['pos']['x']-(ig['system']['width']/0x4+0x46))/(ig['system']['width']/0x4+0x190-(ig['system']['width']/0x4+0x46)),ig['soundHandler']['sfxPlayer']['volume'](this['soundVol']),ig['game']['save']('soundPos',this['soundPos']),ig['game']['save']('soundVol',this['soundVol']));

},'released':function(){
this['cli']=!0x1;

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-home')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHome=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'homeImg':new ig['AnimationSheet']('media/graphics/game/ui/btn-home.png',0x89,0x8e),'homeSmallImg':new ig['AnimationSheet']('media/graphics/game/ui/btn-home-small.png',0x89,0x8e),'size':{
'x':0x89,'y':0x8e
},'currentPlace':'','name':'button-home','popUp':null,'init':function(_0x24014e,_0x109185,_0x3759f5){
this['parent'](_0x24014e,_0x109185,_0x3759f5);
this['anims']['idle']=new ig['Animation'](this['homeImg'],0x0,[0x0],!0x0);
this['anims']['click']=new ig['Animation'](this['homeSmallImg'],0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle'];

},'draw':function(){
this['parent']();

},'clicked':function(){
ig['game']['clickBtn']&&(this['parent'](),this['currentAnim']=this['anims']['click'],this['checkOverlapWithPointer'](),this['onTrigger']());

},'clicking':function(){
this['checkOverlapWithPointer']();

},'released':function(){
this['currentAnim']=this['anims']['idle'];

},'onTrigger':function(){
'menu'==ig['game']['currentControl']?this['popUp']&&this['popUp']['hiding']():(ig['game']['clickBtn']=!0x1,ig['game']['fading']['callFade'](0x1));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-replay')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonReplay=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'replayImg':new ig['AnimationSheet']('media/graphics/game/ui/btn-replay.png',0x89,0x8e),'size':{
'x':0x89,'y':0x8e
},'currentPlace':'','name':'button-replay','popUp':null,'init':function(_0x48e507,_0x578e2a,_0x5d89c5){
this['parent'](_0x48e507,_0x578e2a,_0x5d89c5);
this['anims']['idle']=new ig['Animation'](this['replayImg'],0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle'];

},'draw':function(){
this['parent']();

},'clicked':function(){
ig['game']['clickBtn']&&(this['parent'](),this['onTrigger']());

},'clicking':function(){

},'released':function(){

},'onTrigger':function(){
ig['game']['director']['reloadLevel']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-continue')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonContinue=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'continueImg':new ig['AnimationSheet']('media/graphics/game/ui/btn-play.png',0x89,0x8e),'continueSmallImg':new ig['AnimationSheet']('media/graphics/game/ui/btn-play-small.png',0x89,0x8e),'size':{
'x':0x89,'y':0x8e
},'currentPlace':'','name':'button-continue','init':function(_0x211787,_0x12e083,_0x166619){
this['parent'](_0x211787,_0x12e083,_0x166619);
this['anims']['idle']=new ig['Animation'](this['continueImg'],0x0,[0x0],!0x0);
this['anims']['click']=new ig['Animation'](this['continueSmallImg'],0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle'];

},'draw':function(){
this['parent']();

},'clicked':function(){
ig['game']['clickBtn']&&(this['parent'](),this['currentAnim']=this['anims']['click'],this['checkOverlapWithPointer'](),this['onTrigger']());

},'clicking':function(){
this['currentAnim']=this['anims']['click'];
this['checkOverlapWithPointer']();

},'released':function(){
this['currentAnim']=this['anims']['idle'];

},'onTrigger':function(){
'game'==ig['game']['currentControl']&&this['popUp']&&(this['popUp']['hiding'](),ig['game']['pausing']=!0x1,this['currentAnim']=this['anims']['idle']);

}
});
EntityButtonContinueBoss=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'gameImg':new ig['AnimationSheet']('media/graphics/game/ui/btn-blank-bigger.png',0xc8,0x5a),'gameSmallImg':new ig['AnimationSheet']('media/graphics/game/ui/btn-blank-bigger-small.png',0xc8,0x58),'size':{
'x':0xc8,'y':0x5a
},'currentPlace':'','name':'button-continue-boss','fontText':'24px\x20cambridge','init':function(_0x535bd1,_0x1f76ae,_0x20ff80){
this['parent'](_0x535bd1,_0x1f76ae,_0x20ff80);
this['anims']['idle']=new ig['Animation'](this['gameImg'],0x0,[0x0],!0x0);
this['anims']['click']=new ig['Animation'](this['gameSmallImg'],0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle'];

},'draw':function(){
this['parent']();
ig['system']['context']['save']();
ig['system']['context']['font']=this['fontText'];
ig['system']['context']['globalAlpha']=0x1;
ig['system']['context']['lineWidth']=0x5;
ig['system']['context']['strokeStyle']='#612600';
ig['system']['context']['textAlign']='center';
ig['system']['context']['strokeText'](_STRINGS['Game']['Continue'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/1.63);
ig['system']['context']['restore']();
ig['system']['context']['save']();
ig['system']['context']['font']=this['fontText'];
ig['system']['context']['globalAlpha']=0x1;
ig['system']['context']['fillStyle']='#f7c612';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game']['Continue'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/1.63);
ig['system']['context']['restore']();

},'clicked':function(){
ig['game']['clickBtn']||(this['parent'](),this['fontText']='22px\x20cambridge',this['currentAnim']=this['anims']['click'],this['checkOverlapWithPointer'](),this['onTrigger']());

},'clicking':function(){
this['checkOverlapWithPointer']();

},'released':function(){
this['currentAnim']=this['anims']['idle'];
this['fontText']='24px\x20cambridge';

},'onTrigger':function(){
this['onClicked']?this['onClicked']():'';
this['kill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controller.popup-controller')['requires']('game.entities.primary','game.entities.buttons.button-settings','game.entities.buttons.button-home','game.entities.buttons.button-replay','game.entities.buttons.button-continue')['defines'](function(){
EntityPopupEnd=EntityPrimary['extend']({
'size':{
'x':0x3c0,'y':0x21c
},'border':new ig['Image']('media/graphics/game/ui/border.png'),'name':'popupend','show':!0x1,'alpha':0x0,'init':function(_0x199ce3,_0x16f591,_0x154ce1){
this['parent'](_0x199ce3,_0x16f591,_0x154ce1);
this['zIndex']=ig['game']['currentLayer']=ig['game']['layers']['GameEnd'];
ig['game']['clickBtn']=!0x1;
ig['global']['wm']||(this['btnHome']=ig['game']['spawnEntity'](EntityButtonHome,this['pos']['x']+0x12c,-0x3e8,{
'main':this,'popUp':this,'zIndex':this['zIndex']+0x2
}),this['btnReplay']=ig['game']['spawnEntity'](EntityButtonReplay,this['pos']['x']+0x1fd,-0x3e8,{
'main':this,'popUp':this,'zIndex':this['zIndex']+0x2
}));
this['showing']();
ig['game']['sortEntitiesDeferred']();

},'ready':function(){

},'update':function(){
this['parent']();
this['btnHome']['pos']['y']=this['pos']['y']+0x15e;
this['btnReplay']['pos']['y']=this['pos']['y']+0x15e;

},'drawScore':function(){
this['fnDrawStrokeText']('30pt\x20cambridge',0x5,'#612600','center',_STRINGS['Game']['Level']+'\x20'+ig['game']['currentLevelAct'],ig['system']['width']/0x2-0xa,this['pos']['y']+0xe6);
this['fnDrawStrokeText']('30pt\x20cambridge',0x5,'#612600','center',_STRINGS['Game']['Level']+'\x20'+ig['game']['currentLevelAct'],ig['system']['width']/0x2-0xa,this['pos']['y']+0xe9);
this['fnDrawText'](ig['system']['context'],_STRINGS['Game']['Level']+'\x20'+ig['game']['currentLevelAct'],ig['system']['width']/0x2-0xa,this['pos']['y']+0xe6,'#f7c612','30pt\x20cambridge','center');
this['fnDrawStrokeText']('45pt\x20cambridge',0x5,'#700201','center',ig['game']['totalScore'],ig['system']['width']/0x2-0xa,this['pos']['y']+0x12c);
this['fnDrawStrokeText']('45pt\x20cambridge',0x5,'#700201','center',ig['game']['totalScore'],ig['system']['width']/0x2-0xa,this['pos']['y']+0x12f);
this['fnDrawText'](ig['system']['context'],ig['game']['totalScore'],ig['system']['width']/0x2-0xa,this['pos']['y']+0x12c,'#ff5c5c','45pt\x20cambridge','center');

},'draw':function(){
this['parent']();
this['fnDrawRectangle']('black',0x3c0,0x21c,0x0,0x0,this['alpha']);
this['border']['draw'](this['pos']['x']+ig['system']['width']/0x4-0x19,this['pos']['y']+0xf);
this['fnDrawStrokeText']('50pt\x20cambridge',0x5,'#124735','center',_STRINGS['Game']['Lose'],this['pos']['x']+0x1d5,this['pos']['y']+0x82);
this['fnDrawStrokeText']('50pt\x20cambridge',0x5,'#124735','center',_STRINGS['Game']['Lose'],this['pos']['x']+0x1d5,this['pos']['y']+0x85);
this['fnDrawText'](ig['system']['context'],_STRINGS['Game']['Lose'],this['pos']['x']+0x1d5,this['pos']['y']+0x82,'#17b350','50pt\x20cambridge');
this['drawScore']();

},'showing':function(){
this['tween']({
'pos':{
'y':0x0
},'alpha':0.7
},0.5,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'loop':0x0,'onComplete':function(){
this['alpha']=0.7;
ig['game']['clickBtn']=!0x0;

}['bind'](this)
})['start']();
this['show']=!0x0;

},'hiding':function(){
this['tween']({
'pos':{
'y':-0x3e8
},'alpha':0x0
},0.5,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn'],'loop':0x0,'onComplete':function(){
this['alpha']=0x0;
this['killing']();
ig['game']['clickBtn']=!0x1;

}['bind'](this)
})['start']();
this['show']=!0x1;

}
});
EntityPopupSettings=EntityPrimary['extend']({
'size':{
'x':0x3c0,'y':0x21c
},'border':new ig['Image']('media/graphics/game/ui/border.png'),'name':'popupsettings','show':!0x1,'alpha':0x0,'init':function(_0x13a8e7,_0x33f02c,_0x53ac83){
this['parent'](_0x13a8e7,_0x33f02c,_0x53ac83);
this['zIndex']=ig['game']['currentLayer']=ig['game']['layers']['Settings'];
ig['global']['wm']||(this['music']=ig['game']['spawnEntity'](EntityMusicVolume,this['pos']['x']+0x12c,-0x3e8,{
'main':this,'zIndex':this['zIndex']+0x1
}),this['musicvol']=ig['game']['spawnEntity'](EntityButtonMusicslider,ig['game']['load']('musicVol'),-0x3e8,{
'main':this,'zIndex':this['zIndex']+0x2
}),this['sound']=ig['game']['spawnEntity'](EntitySoundVolume,this['pos']['x']+0x12c,-0x3e8,{
'main':this,'zIndex':this['zIndex']+0x1
}),this['soundvol']=ig['game']['spawnEntity'](EntityButtonSoundslider,ig['game']['load']('soundVol'),-0x3e8,{
'main':this,'zIndex':this['zIndex']+0x2
}),this['btnHome']=ig['game']['spawnEntity'](EntityButtonHome,this['pos']['x']+0x190,-0x3e8,{
'main':this,'popUp':this,'zIndex':this['zIndex']+0x2
}),this['btnContinue']=ig['game']['spawnEntity'](EntityButtonContinue,this['pos']['x']+0x1fd,-0x3e8,{
'main':this,'popUp':this,'zIndex':this['zIndex']+0x2
}),ig['game']['sortEntitiesDeferred']());
this['showing']();

},'ready':function(){

},'update':function(){
this['parent']();
this['music']['pos']['y']=this['pos']['y']+0x96;
this['musicvol']['pos']['y']=this['pos']['y']+0x84;
this['sound']['pos']['y']=this['pos']['y']+0xfa;
this['soundvol']['pos']['y']=this['pos']['y']+0xe8;
'menu'==ig['game']['currentControl']?this['btnHome']['pos']['y']=this['pos']['y']+0x15e:(this['btnHome']['pos']['x']=this['pos']['x']+0x12c,this['btnHome']['pos']['y']=this['pos']['y']+0x15e,this['btnContinue']['pos']['y']=this['pos']['y']+0x15e);

},'drawSettings':function(){
this['fnDrawStrokeText']('40pt\x20cambridge',0x5,'#612600','center',_STRINGS['Game']['Settings'],ig['system']['width']/0x2-0xa,this['pos']['y']+0x64);
this['fnDrawStrokeText']('40pt\x20cambridge',0x5,'#612600','center',_STRINGS['Game']['Settings'],ig['system']['width']/0x2-0xa,this['pos']['y']+0x67);
this['fnDrawText'](ig['system']['context'],_STRINGS['Game']['Settings'],ig['system']['width']/0x2-0xa,this['pos']['y']+0x64,'#f7c612','40pt\x20cambridge','center');

},'draw':function(){
this['parent']();
this['fnDrawRectangle']('black',0x3c0,0x21c,0x0,0x0,this['alpha']);
this['border']['draw'](this['pos']['x']+ig['system']['width']/0x4-0x19,this['pos']['y']+0xf);
this['drawSettings']();

},'showing':function(){
ig['game']['clickBtn']=!0x0;
this['tween']({
'pos':{
'y':0x0
},'alpha':0.7
},0.5,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'loop':0x0,'onComplete':function(){
this['alpha']=0.7;
ig['game']['clickBtn']=!0x0;

}['bind'](this)
})['start']();
this['show']=!0x0;

},'hiding':function(){
this['tween']({
'pos':{
'y':-0x3e8
},'alpha':0x0
},0.5,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn'],'loop':0x0,'onComplete':function(){
this['alpha']=0x0;
this['killing']();
ig['game']['spawnPopup']=!0x1;
ig['game']['clickBtn']=!0x1;

}['bind'](this)
})['start']();
this['show']=!0x1;

},'killing':function(){
this['music']['kill']();
this['musicvol']['kill']();
this['sound']['kill']();
this['soundvol']['kill']();
'menu'==ig['game']['currentControl']?this['btnHome']['kill']():(this['btnHome']['kill'](),this['btnContinue']['kill']());
this['kill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.others.marketjs-entity')['requires']('impact.entity')['defines'](function(){
EntityMarketjsEntity=ig['Entity']['extend']({
'oriPos':{
'x':null,'y':null
},'killOutLayer':!0x1,'idleSheetInfo':null,'vertices':[],'sat':[],'drawShape':!0x1,'vertical':null,'horizontal':null,'scaling':!0x1,'bodyScale':0x1,'init':function(_0x287a92,_0x3096c8,_0x32e416){
null!=this['idleSheetInfo']&&(this['setSpriteSheet']('idle'),this['setSize']('idle'));
this['parent'](_0x287a92,_0x3096c8,_0x32e416);
this['oriPos']['x']=this['pos']['x'];
this['oriPos']['y']=this['pos']['y'];

},'update':function(){
this['parent']();
this['killOutOfLayer']();
!0x0==this['scaling']&&this['setScale'](this['bodyScale'],this['bodyScale']);

},'draw':function(){
this['parent']();
this['drawStrokeBody']();

},'drawStrokeBody':function(){
if(!0x0==this['drawShape']&&0x0<this['vertices']['length']){
ig['system']['context']['save']();
ig['system']['context']['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']);
ig['system']['context']['beginPath']();
ig['system']['context']['strokeStyle']='rgba(0,255,0,1)';
ig['system']['context']['moveTo'](this['pos']['x']+this['vertices'][0x0]['x']*this['bodyScale'],this['pos']['y']+this['vertices'][0x0]['y']*this['bodyScale']);
for(var _0x196b5d=0x1;
_0x196b5d<this['vertices']['length'];
_0x196b5d++)ig['system']['context']['lineTo'](this['pos']['x']+this['vertices'][_0x196b5d]['x']*this['bodyScale'],this['pos']['y']+this['vertices'][_0x196b5d]['y']*this['bodyScale']);
ig['system']['context']['lineTo'](this['pos']['x']+this['vertices'][0x0]['x']*this['bodyScale'],this['pos']['y']+this['vertices'][0x0]['y']*this['bodyScale']);
ig['system']['context']['stroke']();
ig['system']['context']['restore']();

}
},'rotateVertices':function(){
for(var _0x49a26e=0x0;
_0x49a26e<this['vertices']['length'];
_0x49a26e++)this['vertices'][_0x49a26e]=this['getPoint'](this['size']['x']/0x2,this['size']['y']/0x2,this['vertices'][_0x49a26e]['x'],this['vertices'][_0x49a26e]['y'],-this['toAngle']['toRad']());

},'getPoint':function(_0x379503,_0xa2991f,_0x3af9b4,_0x2e61d2,_0x32f6e4){
cos=Math['cos'](_0x32f6e4);
sin=Math['sin'](_0x32f6e4);
nx=cos*(_0x3af9b4-_0x379503)+sin*(_0x2e61d2-_0xa2991f)+_0x379503;
ny=cos*(_0x2e61d2-_0xa2991f)-sin*(_0x3af9b4-_0x379503)+_0xa2991f;
return{
'x':nx,'y':ny
};

},'getSAT':function(){
this['sat']=[];
for(var _0x3a7830=[],_0x3a3829=0x0;
_0x3a3829<this['vertices']['length'];
_0x3a3829++)_0x3a7830[_0x3a3829]={
'x':this['pos']['x']+this['vertices'][_0x3a3829]['x']*this['bodyScale'],'y':this['pos']['y']+this['vertices'][_0x3a3829]['y']*this['bodyScale']
};
for(_0x3a3829=0x0;
_0x3a3829<this['vertices']['length'];
_0x3a3829++)this['sat']['push'](new ig['SAT']['Shape'](_0x3a7830[_0x3a3829]));
return new ig['SAT']['Shape'](_0x3a7830);

},'getVertices':function(){
this['sat']=[];
for(var _0x3e47c3=[],_0x276153=0x0;
_0x276153<this['vertices']['length'];
_0x276153++)_0x3e47c3[_0x276153]={
'x':this['pos']['x']+this['vertices'][_0x276153]['x']*this['bodyScale'],'y':this['pos']['y']+this['vertices'][_0x276153]['y']*this['bodyScale']
};
for(_0x276153=0x0;
_0x276153<this['vertices']['length'];
_0x276153++)this['sat']['push'](new ig['SAT']['Shape'](_0x3e47c3[_0x276153]));
return _0x3e47c3;

},'checkSAT':function(){
for(var _0x2cb68d=!0x1,_0x55a038=0x0;
_0x55a038<this['sat']['length'];
_0x55a038++)if(ig['game']['sat']['simpleShapeIntersect'](this['getPointerSAT'](),this['sat'][_0x55a038])){
_0x2cb68d=!0x0;
break;

}console['log'](_0x2cb68d);
return _0x2cb68d;

},'getPointerSAT':function(){
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
return new ig['SAT']['Shape']([{
'x':this['pointer']['pos']['x'],'y':this['pointer']['pos']['y']
}]);

},'killOutOfLayer':function(){
if(!0x1!=this['killOutLayer']&&(this['pos']['x']<ig['game']['screen']['x']-this['size']['x']||this['pos']['x']>ig['game']['screen']['x']+ig['system']['width']||this['pos']['y']<ig['game']['screen']['y']-this['size']['y']||this['pos']['y']>ig['game']['screen']['y']+ig['system']['height']))console['log']('kill\x20outside\x20layer'),this['kill']();

},'setSpriteSheet':function(_0x710961){
this[_0x710961+'Sheet']=new ig['AnimationSheet'](this[_0x710961+'SheetInfo']['sheetImage']['path'],this[_0x710961+'SheetInfo']['sheetImage']['width']/this[_0x710961+'SheetInfo']['sheetX'],this[_0x710961+'SheetInfo']['sheetImage']['height']/this[_0x710961+'SheetInfo']['sheetY']);

},'setSize':function(_0x392f34){
this['size']['x']=this[_0x392f34+'SheetInfo']['sheetImage']['width']/this[_0x392f34+'SheetInfo']['sheetX'];
this['size']['y']=this[_0x392f34+'SheetInfo']['sheetImage']['height']/this[_0x392f34+'SheetInfo']['sheetY'];

},'setPosition':function(){
'center'==this['horizontal']?this['pos']['x']-=this['size']['x']/0x2:'left'==this['horizontal']?this['pos']['x']=this['pos']['x']:'right'==this['horizontal']&&(this['pos']['x']-=this['size']['x']);
'center'==this['vertical']?this['pos']['y']-=this['size']['y']/0x2:'top'==this['vertical']?this['pos']['y']=this['pos']['y']:'bottom'==this['vertical']&&(this['pos']['y']-=this['size']['y']);

},'shuffleArray':function(_0x5da7ab){
for(var _0x374bf5=_0x5da7ab['length'],_0x16d78b,_0x2a538e;
0x0<_0x374bf5;
)_0x2a538e=Math['floor'](Math['random']()*_0x374bf5),_0x374bf5--,_0x16d78b=_0x5da7ab[_0x374bf5],_0x5da7ab[_0x374bf5]=_0x5da7ab[_0x2a538e],_0x5da7ab[_0x2a538e]=_0x16d78b;
return _0x5da7ab;

},'fnGetAngleRad':function(_0x290de3,_0x1162ba){
return Math['atan2'](_0x290de3,_0x1162ba);

},'fnGetDistance':function(_0x424b58,_0x1215b4){
var _0x46585d=_0x424b58['x']-_0x1215b4['x'],_0x3ad23d=_0x424b58['y']-_0x1215b4['y'];
return Math['sqrt'](_0x46585d*_0x46585d+_0x3ad23d*_0x3ad23d);

},'fnGetQuadrantContext':function(){
var _0x4a0a18=0.5*Math['PI'];
return{
'right':0x0,'bottom':_0x4a0a18,'left':0x2*_0x4a0a18,'top':-0x1*_0x4a0a18
};

},'fnGetQuadrantAnimation':function(){
var _0x27c1bd=0.5*Math['PI'];
return{
'right':_0x27c1bd,'bottom':0x2*_0x27c1bd,'left':0x3*_0x27c1bd,'top':0x0
};

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.others.parent')['requires']('game.entities.others.marketjs-entity')['defines'](function(){
EntityParent=EntityMarketjsEntity['extend']({
'spriteSheet':null,'angle':0x0,'toAngle':0x0,'vertices':[],'childEntity':[],'init':function(_0x5bca1f,_0x13e026,_0x258c46){
this['parent'](_0x5bca1f,_0x13e026,_0x258c46);
this['size']={
'x':this['size']['x'],'y':this['size']['y']
};
this['changeVerticesBasedCenter']();

},'addChildEntity':function(_0x51b78c){
_0x51b78c['pos']['x']=_0x51b78c['pos']['x'];
_0x51b78c['pos']['y']=_0x51b78c['pos']['y'];
this['childEntity']['push'](_0x51b78c);

},'changeVerticesBasedCenter':function(){
for(var _0x4c449b=0x0;
_0x4c449b<this['vertices']['length'];
_0x4c449b++)this['vertices'][_0x4c449b]['x']=this['vertices'][_0x4c449b]['x'],this['vertices'][_0x4c449b]['y']=this['vertices'][_0x4c449b]['y'];

},'draw':function(){
ig['system']['context']['save']();
ig['system']['context']['translate'](this['pos']['x']-ig['game']['screen']['x'],this['pos']['y']-ig['game']['screen']['y']);
ig['system']['context']['rotate'](this['angle']['toRad']());
ig['system']['context']['translate'](-this['pos']['x'],-this['pos']['y']);
ig['system']['context']['drawImage'](this['spriteSheet']['data'],this['pos']['x']-this['spriteSheet']['width']/0x2,this['pos']['y']-this['spriteSheet']['height']/0x2);
ig['system']['context']['restore']();
this['drawStrokeBody']();

},'drawStrokeBody':function(){
if(!0x0==this['drawShape']&&0x0<this['vertices']['length']){
ig['system']['context']['save']();
ig['system']['context']['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']);
ig['system']['context']['beginPath']();
ig['system']['context']['strokeStyle']='rgba(0,255,0,1)';
ig['system']['context']['moveTo'](this['pos']['x']+this['vertices'][0x0]['x'],this['pos']['y']+this['vertices'][0x0]['y']);
for(var _0x23d00d=0x1;
_0x23d00d<this['vertices']['length'];
_0x23d00d++)ig['system']['context']['lineTo'](this['pos']['x']+this['vertices'][_0x23d00d]['x'],this['pos']['y']+this['vertices'][_0x23d00d]['y']);
ig['system']['context']['lineTo'](this['pos']['x']+this['vertices'][0x0]['x'],this['pos']['y']+this['vertices'][0x0]['y']);
ig['system']['context']['stroke']();
ig['system']['context']['restore']();

}
},'moveProperties':function(){
for(var _0x44408a=0x0;
_0x44408a<this['vertices']['length'];
_0x44408a++)this['vertices'][_0x44408a]=this['getPoint'](0x0,0x0,this['vertices'][_0x44408a]['x'],this['vertices'][_0x44408a]['y'],-this['toAngle']['toRad']());
for(_0x44408a=0x0;
_0x44408a<this['childEntity']['length'];
_0x44408a++){
this['childEntity'][_0x44408a]['pos']=this['getPoint'](0x0,0x0,this['childEntity'][_0x44408a]['pos']['x'],this['childEntity'][_0x44408a]['pos']['y'],-this['toAngle']['toRad']());
this['childEntity'][_0x44408a]['angle']=this['angle'];
for(var _0x2324d3=0x0;
_0x2324d3<this['childEntity'][_0x44408a]['vertices']['length'];
_0x2324d3++)this['childEntity'][_0x44408a]['vertices'][_0x2324d3]=this['getPoint'](0x0,0x0,this['childEntity'][_0x44408a]['vertices'][_0x2324d3]['x'],this['childEntity'][_0x44408a]['vertices'][_0x2324d3]['y'],-this['toAngle']['toRad']());

}
},'getPoint':function(_0x542fe3,_0x503c8c,_0x2fc953,_0x52cab1,_0x450860){
cos=Math['cos'](_0x450860);
sin=Math['sin'](_0x450860);
nx=cos*(_0x2fc953-_0x542fe3)+sin*(_0x52cab1-_0x503c8c)+_0x542fe3;
ny=cos*(_0x52cab1-_0x503c8c)-sin*(_0x2fc953-_0x542fe3)+_0x503c8c;
return{
'x':nx,'y':ny
};

},'getPointerSAT':function(){
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
return new ig['SAT']['Shape']([{
'x':this['pointer']['pos']['x'],'y':this['pointer']['pos']['y']
}]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.others.child')['requires']('game.entities.others.marketjs-entity')['defines'](function(){
EntityChild=EntityMarketjsEntity['extend']({
'angle':0x0,'toAngle':0x0,'alpha':0xa,'maxAlpha':0xa,'name':'child','childPos':{
'x':0x0,'y':0x0
},'init':function(_0x4ed4ec,_0x5a37d6,_0x63acbf){
this['parent'](_0x4ed4ec,_0x5a37d6,_0x63acbf);
this['parentEntity']['addChildEntity'](this);

},'draw':function(){
ig['system']['context']['save']();
ig['system']['context']['translate'](this['parentEntity']['pos']['x']+this['pos']['x']-ig['game']['screen']['x'],this['parentEntity']['pos']['y']+this['pos']['y']-ig['game']['screen']['y']);
ig['system']['context']['rotate'](this['angle']['toRad']());
ig['system']['context']['translate'](-(this['parentEntity']['pos']['x']+this['pos']['x']),-(this['parentEntity']['pos']['y']+this['pos']['y']));
ig['system']['context']['globalAlpha']=this['alpha']/this['maxAlpha'];
ig['system']['context']['drawImage'](this['spriteSheet']['data'],this['parentEntity']['pos']['x']+this['pos']['x']-this['spriteSheet']['width']/0x2,this['parentEntity']['pos']['y']+this['pos']['y']-this['spriteSheet']['height']/0x2);
ig['system']['context']['restore']();
this['drawStrokeBody']();
this['childPos']['x']=this['parentEntity']['pos']['x']+this['pos']['x']-this['spriteSheet']['width']/0x2;
this['childPos']['y']=this['parentEntity']['pos']['y']+this['pos']['y']-this['spriteSheet']['height']/0x2;
this['childAngle']=this['angle']['toRad']();

},'drawStrokeBody':function(){
if(!0x0==this['drawShape']&&0x0<this['vertices']['length']){
ig['system']['context']['save']();
ig['system']['context']['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']);
ig['system']['context']['beginPath']();
ig['system']['context']['strokeStyle']='rgba(0,255,0,1)';
ig['system']['context']['moveTo'](this['parentEntity']['pos']['x']+this['pos']['x']+this['vertices'][0x0]['x'],this['parentEntity']['pos']['y']+this['pos']['y']+this['vertices'][0x0]['y']);
for(var _0x5ac990=0x1;
_0x5ac990<this['vertices']['length'];
_0x5ac990++)ig['system']['context']['lineTo'](this['parentEntity']['pos']['x']+this['pos']['x']+this['vertices'][_0x5ac990]['x'],this['parentEntity']['pos']['y']+this['pos']['y']+this['vertices'][_0x5ac990]['y']);
ig['system']['context']['lineTo'](this['parentEntity']['pos']['x']+this['pos']['x']+this['vertices'][0x0]['x'],this['parentEntity']['pos']['y']+this['pos']['y']+this['vertices'][0x0]['y']);
ig['system']['context']['stroke']();
ig['system']['context']['restore']();

}
},'getSAT':function(){
for(var _0x2619d5=[],_0x7c2604=0x0;
_0x7c2604<this['vertices']['length'];
_0x7c2604++)_0x2619d5[_0x7c2604]={
'x':this['parentEntity']['pos']['x']+this['pos']['x']+this['vertices'][_0x7c2604]['x'],'y':this['parentEntity']['pos']['y']+this['pos']['y']+this['vertices'][_0x7c2604]['y']
};
return new ig['SAT']['Shape'](_0x2619d5);

},'getVertices':function(){
for(var _0x5cb380=[],_0x470d42=0x0;
_0x470d42<this['vertices']['length'];
_0x470d42++)_0x5cb380[_0x470d42]={
'x':this['parentEntity']['pos']['x']+this['pos']['x']+this['vertices'][_0x470d42]['x'],'y':this['parentEntity']['pos']['y']+this['pos']['y']+this['vertices'][_0x470d42]['y']
};
return _0x5cb380;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.items.axe')['requires']('game.entities.primary')['defines'](function(){
EntityAxe=EntityPrimary['extend']({
'name':'axe','data':{
'animSheet':['media/graphics/game/axe.png'],'size':[{
'x':0x5,'y':0x1e
}],'offset':[{
'x':0x3b,'y':0x1b8
}],'sprite':[{
'x':0x75,'y':0x2a2
}]
},'doneSwing':!0x1,'main':!0x1,'one':!0x1,'two':!0x1,'sfxButton':'hitSound','init':function(_0x2b8888,_0x20053f,_0x403a8c){
this['parent'](_0x2b8888,_0x20053f,_0x403a8c);
this['size']=this['data']['size'][_0x403a8c['axe']];
this['offset']=this['data']['offset'][_0x403a8c['axe']];
this['sprite']=this['data']['sprite'][_0x403a8c['axe']];
this['animSheet']=new ig['AnimationSheet'](this['data']['animSheet'][_0x403a8c['axe']],this['sprite']['x'],this['sprite']['y']);
this['addAnim']('idle',0.05,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7],!0x0);
this['addAnim']('static',0.05,[0x7],!0x0);
this['addAnim']('blank',0.05,[0x8],!0x0);
this['currentAnim']=this['anims']['idle'];
this['currentAnim']['pivot']['x']=this['size']['x']/0x2;
ig['game']['axeDown']=!0x1;

},'update':function(){
this['parent']();
this['target']=ig['game']['getEntitiesByType']('EntityTarget');
0x7==this['currentAnim']['frame']&&(this['doneSwing']=!0x0,ig['game']['bossBattle']&&(ig['game']['comboCount']=0x0,ig['game']['combo']=!0x1),!this['main']['onSAT']||!this['main']?(this['one']||(this['axeFinal']=ig['game']['spawnEntity'](EntityAxeFinish,this['pos']['x'],this['pos']['y'],{
'axe':0x0,'main':this,'zIndex':this['zIndex']+0x3,'point':!0x1
}),this['one']=!0x0),this['size']['x']=0x0,this['size']['y']=0x0,this['kill'](),ig['game']['comboCount']=0x0,ig['game']['combo']=!0x1):this['main']['onSAT']&&(ig['soundHandler']['sfxPlayer']['play'](this['sfxButton']),this['currentAnim']=this['anims']['blank'],ig['game']['bossBattle']||(!0x1==this['main']['zonkTarget']&&(ig['game']['comboCount']+=0x1),0x1<ig['game']['comboCount']&&(ig['game']['combo']=!0x0),ig['game']['combo']&&!this['two']&&(this['axeFinal']=ig['game']['spawnEntity'](EntityAxeFinish,this['pos']['x'],this['pos']['y'],{
'axe':0x0,'main':this['main'],'zIndex':this['zIndex']+0x3,'point':!0x0
}),this['two']=!0x0)),this['kill'](),ig['game']['axeDown']=!0x1,ig['game']['bossBattle']&&(this['main']['reduceOne']=!0x1)));

},'getVertices':function(){
this['pos']['x']+=ig['game']['screen']['x'];
this['pos']['y']+=ig['game']['screen']['y'];
var _0x5ae8f5=[];
_0x5ae8f5[0x0]={
'x':this['pos']['x'],'y':this['pos']['y']
};
_0x5ae8f5[0x1]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']
};
_0x5ae8f5[0x2]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']+this['size']['y']
};
_0x5ae8f5[0x3]={
'x':this['pos']['x'],'y':this['pos']['y']+this['size']['y']
};
return _0x5ae8f5;

},'draw':function(){
this['parent']();

}
});
EntityAxeFinish=EntityPrimary['extend']({
'name':'axe-finish','data':{
'animSheet':['media/graphics/game/axe-donethrow.png','media/graphics/game/axe-finish.png'],'size':[{
'x':0x5,'y':0x5
},{
'x':0x5,'y':0x5
}],'offset':[{
'x':0x5,'y':0x0
},{
'x':0x5,'y':0x0
}],'sprite':[{
'x':0x2c,'y':0x5f
},{
'x':0x11,'y':0x5f
}]
},'parentEntity':null,'one':!0x1,'point':!0x1,'alphaText':0x0,'posText':0x0,'init':function(_0x598ac3,_0x48c2f0,_0x25e551){
this['parent'](_0x598ac3,_0x48c2f0,_0x25e551);
this['size']=this['data']['size'][_0x25e551['axe']];
this['offset']=this['data']['offset'][_0x25e551['axe']];
this['sprite']=this['data']['sprite'][_0x25e551['axe']];
this['animSheet']=new ig['AnimationSheet'](this['data']['animSheet'][_0x25e551['axe']],this['sprite']['x'],this['sprite']['y']);
this['addAnim']('idle',0.05,[0x0],!0x0);
this['addAnim']('blank',0.05,[0x1],!0x0);
this['currentAnim']['pivot']['x']=this['size']['x']/0x2;
!0x1==this['point']?(this['currentAnim']=this['anims']['idle'],this['tweenDown']()):(this['currentAnim']=this['anims']['blank'],this['tweenComboKill']());
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();

},'tweenDown':function(){
ig['soundHandler']['sfxPlayer']['play']('fallSound');
this['one']||(this['tween']({

},0.01,{
'loop':0x0,'delay':0x0,'onComplete':function(){
this['sprite']=this['data']['sprite'][0x0];
this['tween']({
'currentAnim':{
'angle':0x6
},'pos':{
'x':this['pos']['x'],'y':this['pos']['y']+0x2bc
}
},1.5,{
'loop':0x0,'delay':0.01,'onComplete':function(){
this['pos']['y']>ig['game']['screen']['y']&&(this['kill'](),ig['game']['axeDown']=!0x0);

}['bind'](this)
})['start']();

}['bind'](this)
})['start'](),this['one']=!0x0);

},'tweenComboKill':function(){
this['tween']({
'alphaText':0x1,'posText':-0x28
},0.4,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'loop':0x0,'onComplete':function(){
this['alphaText']=0x0;
this['kill']();

}['bind'](this)
})['start']();

},'drawCombo':function(){
ig['system']['context']['save']();
ig['system']['context']['font']='30px\x20cambridge';
ig['system']['context']['globalAlpha']=this['alphaText'];
ig['system']['context']['lineWidth']=0x3;
ig['system']['context']['strokeStyle']='#612600';
ig['system']['context']['textAlign']='center';
ig['system']['context']['strokeText'](_STRINGS['Game']['Combo'],this['pos']['x'],this['pos']['y']+0x32+this['posText']);
ig['system']['context']['strokeText']('x'+ig['game']['comboCount'],this['pos']['x'],this['pos']['y']+0x5a+this['posText']);
ig['system']['context']['restore']();
ig['system']['context']['save']();
ig['system']['context']['font']='30px\x20cambridge';
ig['system']['context']['globalAlpha']=this['alphaText'];
ig['system']['context']['lineWidth']=0x3;
ig['system']['context']['strokeStyle']='#612600';
ig['system']['context']['textAlign']='center';
ig['system']['context']['strokeText'](_STRINGS['Game']['Combo'],this['pos']['x'],this['pos']['y']+0x35+this['posText']);
ig['system']['context']['strokeText']('x'+ig['game']['comboCount'],this['pos']['x'],this['pos']['y']+0x5d+this['posText']);
ig['system']['context']['restore']();
ig['system']['context']['save']();
ig['system']['context']['font']='30px\x20cambridge';
ig['system']['context']['globalAlpha']=this['alphaText'];
ig['system']['context']['fillStyle']='#f7c612';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game']['Combo'],this['pos']['x'],this['pos']['y']+0x32+this['posText']);
ig['system']['context']['fillText']('x'+ig['game']['comboCount'],this['pos']['x'],this['pos']['y']+0x5a+this['posText']);
ig['system']['context']['restore']();

},'draw':function(){
this['parent']();
this['target']=ig['game']['getEntitiesByType']('EntityTarget');
ig['game']['combo']&&!ig['game']['bossBattle']&&!0x1==this['main']['zonkTarget']&&this['drawCombo']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.items.target')['requires']('game.entities.buttons.button','game.entities.primary','game.entities.others.parent','game.entities.others.child','game.entities.items.axe')['defines'](function(){
EntityStick=EntityParent['extend']({
'name':'stick','toAngle':0x0,'data':{
'animSheet':'media/graphics/game/longstick.png\x20media/graphics/game/shortstick.png\x20media/graphics/game/longstick-stand.png\x20media/graphics/game/shortstick-stand.png\x20media/graphics/game/smallstick-stand.png\x20media/graphics/game/smallstick.png\x20media/graphics/game/blankstick.png\x20media/graphics/game/blankstick-vertical.png\x20media/graphics/game/blank-longstick.png\x20media/graphics/game/blank-shortstick.png\x20media/graphics/game/circlestick.png\x20media/graphics/game/small-circlestick.png\x20media/graphics/game/blank-shortstick-stand.png'['split']('\x20'),'size':[{
'x':0x271,'y':0x1f
},{
'x':0x13d,'y':0x1f
},{
'x':0x1f,'y':0x271
},{
'x':0x1f,'y':0x13d
},{
'x':0x10,'y':0xa9
},{
'x':0x9f,'y':0x10
},{
'x':0x10,'y':0xa9
},{
'x':0x9f,'y':0xa9
},{
'x':0x271,'y':0x1f
},{
'x':0x13d,'y':0x1f
},{
'x':0x14d,'y':0x14d
},{
'x':0xbf,'y':0xbf
},{
'x':0x1f,'y':0x13d
}],'offset':[{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
}],'sprite':[{
'x':0x271,'y':0x1f
},{
'x':0x13d,'y':0x1f
},{
'x':0x1f,'y':0x271
},{
'x':0x1f,'y':0x13d
},{
'x':0x10,'y':0xa9
},{
'x':0x9f,'y':0x10
},{
'x':0x10,'y':0xa9
},{
'x':0x9f,'y':0xa9
},{
'x':0x271,'y':0x1f
},{
'x':0x13d,'y':0x1f
},{
'x':0x14d,'y':0x14d
},{
'x':0xbf,'y':0xbf
},{
'x':0x1f,'y':0x13d
}]
},'vertices':null,'moving':!0x1,'movingX':!0x1,'movingY':!0x1,'movingCircle':!0x1,'oneWay':!0x1,'distance':{
'min':0x0,'max':0x0
},'speedMove':{
'x':0x0,'y':0x0
},'init':function(_0x288520,_0x851d82,_0x48b06d){
this['parent'](_0x288520,_0x851d82,_0x48b06d);
this['size']=this['data']['size'][_0x48b06d['stick']];
this['offset']=this['data']['offset'][_0x48b06d['stick']];
this['sprite']=this['data']['sprite'][_0x48b06d['stick']];
this['spriteSheet']=new ig['Image'](this['data']['animSheet'][_0x48b06d['stick']]);
this['moving']&&this['moveProperties']();
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();
if(!ig['game']['pausing']&&(this['collisionDetection'](),this['moving']))if(this['moveProperties'](),this['angle']+=this['toAngle'],this['movingCircle']){
var _0x358289=Math['sin'](-this['angle']['toRad']()),_0x38f12a=Math['cos'](-this['angle']['toRad']());
this['pos']['x']+=_0x358289;
this['pos']['y']+=_0x38f12a;

}else this['movingX']?(_0x358289=this['speedMove']['x'],this['pos']['x']>this['distance']['min']&&!0x1==this['oneWay']&&(this['pos']['x']-=_0x358289),!0x1==this['oneWay']&&this['pos']['x']<=this['distance']['min']&&(this['oneWay']=!0x0),!0x0==this['oneWay']&&(this['pos']['x']+=_0x358289),!0x0==this['oneWay']&&this['pos']['x']>=this['distance']['max']&&(this['oneWay']=!0x1)):this['movingY']&&(_0x38f12a=this['speedMove']['y'],this['pos']['y']>this['distance']['min']&&!0x1==this['oneWay']&&(this['pos']['y']-=_0x38f12a),!0x1==this['oneWay']&&this['pos']['y']<=this['distance']['min']&&(this['oneWay']=!0x0),!0x0==this['oneWay']&&(this['pos']['y']+=_0x38f12a),!0x0==this['oneWay']&&this['pos']['y']>=this['distance']['max']&&(this['oneWay']=!0x1));

},'collisionDetection':function(){
for(var _0x5b8791=0x0;
_0x5b8791<ig['game']['getEntitiesByType'](EntityAxe)['length'];
_0x5b8791++)ig['game']['getEntitiesByType'](EntityAxe);

},'tweenStraight':function(_0x313cf9){
this['tween']({
'pos':{
'x':_0x313cf9,'y':this['pos']['y']
}
},0x1,{
'loop':0x2,'onComplete':function(){

}['bind'](this)
})['start']();

},'draw':function(){
this['parent']();

}
});
EntityTarget=EntityChild['extend']({
'name':'target','vertices':[{
'x':-0x5,'y':-0x35
},{
'x':0xa,'y':-0x34
},{
'x':0x14,'y':-0x31
},{
'x':0x1c,'y':-0x2e
},{
'x':0x24,'y':-0x26
},{
'x':0x2c,'y':-0x1b
},{
'x':0x32,'y':-0x11
},{
'x':0x33,'y':-0x5
},{
'x':0x32,'y':0x5
},{
'x':0x2f,'y':0x10
},{
'x':0x29,'y':0x1b
},{
'x':0x20,'y':0x26
},{
'x':0x15,'y':0x2c
},{
'x':0x8,'y':0x2f
},{
'x':-0x5,'y':0x30
},{
'x':-0x14,'y':0x2c
},{
'x':-0x20,'y':0x25
},{
'x':-0x29,'y':0x1d
},{
'x':-0x30,'y':0xf
},{
'x':-0x33,'y':-0x2
},{
'x':-0x30,'y':-0x15
},{
'x':-0x29,'y':-0x21
},{
'x':-0x1f,'y':-0x2a
},{
'x':-0x13,'y':-0x31
}],'data':{
'animSheet':'media/graphics/game/pieces/target1/target1.png\x20media/graphics/game/pieces/target2/target2.png\x20media/graphics/game/pieces/target3/target3.png\x20media/graphics/game/pieces/target4/target4.png\x20media/graphics/game/pieces/target5/target5.png\x20media/graphics/game/pieces/target6/target6.png\x20media/graphics/game/pieces/target7/target7.png\x20media/graphics/game/wood.png\x20media/graphics/game/wood-big.png\x20media/graphics/game/pieces/target8/target8.png\x20media/graphics/game/pieces/target9/target9.png\x20media/graphics/game/blank-shortstick.png'['split']('\x20'),'axeImg':['media/graphics/game/axe-finish.png'],'crackImg':['media/graphics/game/crack.png'],'size':[{
'x':0x86,'y':0x8c
},{
'x':0x86,'y':0x8c
},{
'x':0x86,'y':0x8c
},{
'x':0x86,'y':0x8c
},{
'x':0x86,'y':0x8c
},{
'x':0xab,'y':0xb3
},{
'x':0x86,'y':0x8c
},{
'x':0x86,'y':0x8c
},{
'x':0xaa,'y':0xb2
},{
'x':0xab,'y':0xb2
},{
'x':0xab,'y':0xb3
},{
'x':0x0,'y':0x0
}],'offset':[{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
}],'sprite':[{
'x':0x86,'y':0x8c
},{
'x':0x86,'y':0x8c
},{
'x':0x86,'y':0x8c
},{
'x':0x86,'y':0x8c
},{
'x':0x86,'y':0x8c
},{
'x':0xab,'y':0xb3
},{
'x':0x86,'y':0x8c
},{
'x':0x86,'y':0x8c
},{
'x':0xaa,'y':0xb2
},{
'x':0xab,'y':0xb2
},{
'x':0xab,'y':0xb3
},{
'x':0x13d,'y':0x1f
}]
},'pieces':[],'parentEntity':null,'toAngle':0x1,'alphaText':0x1,'onSAT':null,'swingPieces':!0x1,'targetAxe':[],'swingPosListX':[],'swingPosListY':[],'id':null,'hitTarget':!0x1,'reduceOne':!0x1,'swingPos':{
'x':0x0,'y':0x0
},'life':null,'ending':!0x1,'zonkTarget':!0x1,'angleImg':0x0,'axeCheck':[!0x1,!0x1,!0x1,!0x1,!0x1,!0x1,!0x1,!0x1,!0x1,!0x1,!0x1,!0x1],'init':function(_0x4cffa2,_0xc95316,_0x5f32ea){
this['parent'](_0x4cffa2,_0xc95316,_0x5f32ea);
this['name']+=this['id'];
this['angleImg']=this['angle'];
this['size']=this['data']['size'][_0x5f32ea['target']];
this['offset']=this['data']['offset'][_0x5f32ea['target']];
this['sprite']=this['data']['sprite'][_0x5f32ea['target']];
this['spriteSheet']=new ig['Image'](this['data']['animSheet'][_0x5f32ea['target']]);
this['axeImage']=new ig['Image'](this['data']['axeImg'][0x0]);
this['crackImage']=new ig['Image'](this['data']['crackImg'][0x0]);
this['checkTarget']();

},'update':function(){
this['parent']();
this['reposPieces']();
this['collisionDetection']();
ig['game']['bossBattle']&&0x0==this['life']&&!0x1==ig['game']['endBoss']&&(ig['game']['currentLevelAct']+=0x1,ig['game']['totalTarget']=0x0,this['swingPieces']=!0x0,this['spriteSheet']=new ig['Image'](this['data']['animSheet'][0xb]),ig['game']['endBoss']=!0x0);

},'collisionDetection':function(){
if(!this['hitTarget']&&!ig['game']['gameOver']&&(this['axe']=ig['game']['getEntitiesByType'](EntityAxe)[0x0])&&0x6==this['axe']['currentAnim']['frame']&&ig['game']['collision']['polyPoly'](this['getVertices'](),this['axe']['getVertices']())&&0x0!=this['axe']['size']['x']&&0x0!=this['axe']['size']['y'])null==this['life']?(this['hitTarget']=this['onSAT']=!0x0,this['collideWithAxe']()):0x0<this['life']&&(this['onSAT']=!0x0,this['collideWithAxe'](),this['hitTarget']=!0x0);

},'collideWithAxe':function(){
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
this['angleX']=this['pointer']['pos']['x']-this['pos']['x'];
this['angleY']=this['pointer']['pos']['y']-this['pos']['y'];
var _0x584980=this['fnGetAngleRad'](this['angleX'],this['angleY']),_0x584980=Math['floor'](0xb4*_0x584980/Math['PI']);
this['axe']['main']=this;
this['targetAxe']['push'](this['axe']);
ig['game']['totalScore']=ig['game']['combo']?ig['game']['totalScore']+0x2*(0x64-_0x584980):ig['game']['totalScore']+(0x64-_0x584980);
this['swingPos']['x']=ig['game']['pointerX']-this['childPos']['x']+0x2;
this['swingPos']['y']=ig['game']['pointerY']-this['childPos']['y']-0x2;
this['swingPosListX']['push'](this['swingPos']['x']);
this['swingPosListY']['push'](this['swingPos']['y']);

},'checkTarget':function(){
this['sprite']==this['data']['sprite'][0x0]?this['checkPieces'](0x0,0x6):this['sprite']==this['data']['sprite'][0x1]?this['checkPieces'](0x6,0xc):this['sprite']==this['data']['sprite'][0x2]?this['checkPieces'](0xc,0x12):this['sprite']==this['data']['sprite'][0x3]?this['checkPieces'](0x12,0x18):this['sprite']==this['data']['sprite'][0x4]?this['checkPieces'](0x18,0x1e):this['sprite']==this['data']['sprite'][0x5]?(ig['game']['bossBattle']=!0x0,ig['game']['mainGame']['countLevel']=0xa,this['checkPieces'](0x1e,0x24)):this['sprite']==this['data']['sprite'][0x6]?(this['zonkTarget']=!0x0,this['checkPieces'](0x24,0x2a)):this['sprite']==this['data']['sprite'][0x9]?(ig['game']['bossBattle']=!0x0,ig['game']['mainGame']['countLevel']=0xa,this['checkPieces'](0x2a,0x30)):this['sprite']==this['data']['sprite'][0xa]&&(ig['game']['bossBattle']=!0x0,ig['game']['mainGame']['countLevel']=0xa,this['checkPieces'](0x30,0x36));

},'checkPieces':function(_0xdb3849,_0x1a9a2d){
if(0x6>this['pieces']['length']){
for(i=_0xdb3849;
i<_0x1a9a2d;
i++){
switch(i){
case _0xdb3849:var _0x44b733=0x1e,_0x274263=0x4;
break;
case _0xdb3849+0x1:_0x44b733=0x8;
_0x274263=0x12;
break;
case _0xdb3849+0x2:_0x44b733=0x8;
_0x274263=0x44;
break;
case _0xdb3849+0x3:_0x44b733=0x2a;
_0x274263=0x47;
break;
case _0xdb3849+0x4:_0x44b733=0x4b;
_0x274263=0x3e;
break;
case _0xdb3849+0x5:_0x44b733=0x4d,_0x274263=0x14;

}this['pieces']['push'](ig['game']['spawnEntity'](EntityPieces,this['pos']['x']+_0x44b733,this['pos']['y']+_0x274263,{
'main':this,'zIndex':this['zIndex']+0x2,'piece':i,'parentEntity':this['parentEntity']
}));

}ig['game']['sortEntitiesDeferred']();

}
},'reposPieces':function(){
if(0x6==this['pieces']['length']){
var _0x32201b=this['pos']['x']+(this['spriteSheet']['width']/0x2-this['size']['x']+0x1e),_0x3ef142=this['pos']['y']+(this['spriteSheet']['height']/0x2-this['size']['y']+0x1e);
this['pieces'][0x0]['pos']['x']=_0x32201b+0x1e;
this['pieces'][0x0]['pos']['y']=_0x3ef142+0x4;
this['pieces'][0x1]['pos']['x']=_0x32201b+0x8;
this['pieces'][0x1]['pos']['y']=_0x3ef142+0x12;
this['pieces'][0x2]['pos']['x']=_0x32201b+0x8;
this['pieces'][0x2]['pos']['y']=_0x3ef142+0x44;
this['pieces'][0x3]['pos']['x']=_0x32201b+0x2a;
this['pieces'][0x3]['pos']['y']=_0x3ef142+0x47;
this['pieces'][0x4]['pos']['x']=_0x32201b+0x4b;
this['pieces'][0x4]['pos']['y']=_0x3ef142+0x3e;
this['pieces'][0x5]['pos']['x']=_0x32201b+0x4d;
this['pieces'][0x5]['pos']['y']=_0x3ef142+0x14;

}
},'draw':function(){
this['parent']();
if(ig['game']['bossBattle']){
if(ig['game']['bossBattle'])for(i=0x0;
i<this['targetAxe']['length'];
i++)this['targetAxe'][i]&&this['targetAxe'][i]['doneSwing']&&!0x0==this['onSAT']&&(this['reduceOne']||(0x0<this['life']&&(this['life']-=0xa),this['hitTarget']=!0x1,this['reduceOne']=!0x0),ig['game']['endBoss']||(ig['system']['context']['save'](),ig['system']['context']['restore'](),this['angleImg']+=ig['game']['mainGame']['speedTarget'],!0x1==this['axeCheck'][i]&&(this['axeStick']=ig['game']['spawnEntity'](EntityAxeStick,this['pos']['x']-this['size']['x']/2.1+this['swingPosListX'][i],this['pos']['y']-this['size']['y']/4.5+this['swingPosListY'][i],{
'main':this,'axe':0x0,'parentEntity':this['parentEntity'],'zIndex':this['zIndex']+0x3
}),this['axeCheck'][i]=!0x0)));

}else this['targetAxe'][0x0]&&this['targetAxe'][0x0]['doneSwing']&&!0x0==this['onSAT']&&(this['reduceOne']||(this['sprite']!=this['data']['sprite'][0x6]?ig['game']['totalTarget']-=0x1:ig['game']['gameOver']=!0x0,this['reduceOne']=!0x0),ig['game']['mainGame']['firstStage']&&(ig['game']['mainGame']['firstStage']=!0x1),this['swingPieces']=!0x0,this['spriteSheet']=new ig['Image'](this['data']['animSheet'][0x7]),this['cracking']||(this['cracking']=ig['game']['spawnEntity'](EntityCrack,this['pos']['x']-this['size']['x']/1.9+this['swingPosListX'][0x0],this['pos']['y']-this['size']['y']/3.9+this['swingPosListY'][0x0],{
'main':this,'crack':0x0,'parentEntity':this['parentEntity'],'zIndex':this['zIndex']+0x2
})),this['axeStick']||(this['axeStick']=ig['game']['spawnEntity'](EntityAxeStick,this['pos']['x']-this['size']['x']/2.1+this['swingPosListX'][0x0],this['pos']['y']-this['size']['y']/4.5+this['swingPosListY'][0x0],{
'main':this,'axe':0x0,'parentEntity':this['parentEntity'],'zIndex':this['zIndex']+0x3
})));

},'drawingMask':function(){
var _0x22b1bf=ig['system']['context'];
_0x22b1bf['save']();
_0x22b1bf['beginPath']();
_0x22b1bf['fillStyle']='#00335e';
_0x22b1bf['arc'](this['childPos']['x']+this['size']['x']/0x2,this['childPos']['y']+this['size']['y']/0x2,0x35,0x0,0x2*Math['PI'],!0x0);
_0x22b1bf['clip']();
this['drawImgCrack']();
_0x22b1bf['restore']();

},'drawImgCrack':function(){
var _0x2f5548=this['childPos']['x']+this['swingPosListX'][0x0]-0x26,_0x4ffc48=this['childPos']['y']+this['swingPosListY'][0x0];
ig['system']['context']['save']();
0x0!=this['childAngle']&&(ig['system']['context']['translate'](_0x2f5548+0.5*this['crackImage']['data']['width'],_0x4ffc48+0.3*this['crackImage']['data']['height']),ig['system']['context']['rotate'](this['angleImg']*Math['PI']/0xb4),ig['system']['context']['translate'](-(_0x2f5548+0.5*this['crackImage']['data']['width']),-(_0x4ffc48+0.3*this['crackImage']['data']['height'])));
ig['system']['context']['drawImage'](this['crackImage']['data'],_0x2f5548,_0x4ffc48);
ig['system']['context']['restore']();
this['angleImg']+=ig['game']['mainGame']['speedTarget'];

},'drawCrack':function(){
var _0x748a52=ig['system']['context'],_0x492d1c=this['childPos']['x']+this['swingPosListX'][0x0]-0x3c,_0x45c311=this['childPos']['y']+this['swingPosListY'][0x0]-0xa;
_0x748a52['save']();
_0x748a52['strokeStyle']='#996e3d';
_0x748a52['lineWidth']=0x3;
_0x748a52['beginPath']();
_0x748a52['moveTo'](_0x492d1c+0x50,_0x45c311+0x14);
_0x748a52['lineTo'](_0x492d1c+0x50,_0x45c311+0x1e);
_0x748a52['lineTo'](_0x492d1c+0x3c,_0x45c311+0x28);
_0x748a52['lineTo'](_0x492d1c+0x32,_0x45c311+0x32);
_0x748a52['lineTo'](_0x492d1c+0x1e,_0x45c311+0x3c);
_0x748a52['lineTo'](_0x492d1c+0x1e,_0x45c311+0x46);
_0x748a52['lineTo'](_0x492d1c+0x14,_0x45c311+0x4b);
_0x748a52['stroke']();
_0x748a52['beginPath']();
_0x748a52['moveTo'](_0x492d1c+0x1e,_0x45c311+0x14);
_0x748a52['lineTo'](_0x492d1c+0x2d,_0x45c311+0x16);
_0x748a52['lineTo'](_0x492d1c+0x32,_0x45c311+0x14);
_0x748a52['lineTo'](_0x492d1c+0x46,_0x45c311+0x28);
_0x748a52['lineTo'](_0x492d1c+0x49,_0x45c311+0x32);
_0x748a52['lineTo'](_0x492d1c+0x50,_0x45c311+0x37);
_0x748a52['lineTo'](_0x492d1c+0x50,_0x45c311+0x46);
_0x748a52['lineTo'](_0x492d1c+0x5f,_0x45c311+0x4b);
_0x748a52['stroke']();
_0x748a52['beginPath']();
_0x748a52['moveTo'](_0x492d1c+0x50,_0x45c311+0x3c);
_0x748a52['lineTo'](_0x492d1c+0x5a,_0x45c311+0x3e);
_0x748a52['stroke']();
_0x748a52['beginPath']();
_0x748a52['moveTo'](_0x492d1c+0x23,_0x45c311+0x2f);
_0x748a52['lineTo'](_0x492d1c+0x28,_0x45c311+0x28);
_0x748a52['lineTo'](_0x492d1c+0x3c,_0x45c311+0x28);
_0x748a52['stroke']();
_0x748a52['restore']();

}
});
EntityAxeStick=EntityChild['extend']({
'name':'axestick','data':{
'animSheet':['media/graphics/game/axe-finish.png'],'size':[{
'x':0x5,'y':0x5
}],'offset':[{
'x':0x5,'y':0x0
}],'sprite':[{
'x':0x11,'y':0x5f
}]
},'main':!0x1,'parentEntity':null,'plusAngle':0x0,'init':function(_0x48ce6b,_0xdfcc73,_0x3044f7){
this['parent'](_0x48ce6b,_0xdfcc73,_0x3044f7);
this['size']=this['data']['size'][_0x3044f7['axe']];
this['offset']=this['data']['offset'][_0x3044f7['axe']];
this['sprite']=this['data']['sprite'][_0x3044f7['axe']];
this['spriteSheet']=new ig['Image'](this['data']['animSheet'][_0x3044f7['axe']]);
this['animSheet']=new ig['AnimationSheet'](this['data']['animSheet'][_0x3044f7['axe']],this['sprite']['x'],this['sprite']['y']);
this['addAnim']('idle',0.05,[0x0],!0x0);
this['addAnim']('blank',0.05,[0x1],!0x0);
this['currentAnim']=this['anims']['idle'];
this['currentAnim']['pivot']['x']=this['size']['x']/0x2;
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();

},'draw':function(){
0x0!=this['parentEntity']['angle']&&(this['angle']=0x0+this['plusAngle']);
this['parent']();
this['plusAngle']++;

}
});
EntityCrack=EntityChild['extend']({
'name':'crack','data':{
'animSheet':['media/graphics/game/crack.png'],'size':[{
'x':0x5,'y':0x5
}],'offset':[{
'x':0x0,'y':0x0
}],'sprite':[{
'x':0x4c,'y':0x3a
}]
},'main':!0x1,'one':!0x1,'two':!0x1,'parentEntity':null,'init':function(_0x21a944,_0x4cbf18,_0x22d124){
this['parent'](_0x21a944,_0x4cbf18,_0x22d124);
this['size']=this['data']['size'][_0x22d124['crack']];
this['offset']=this['data']['offset'][_0x22d124['crack']];
this['sprite']=this['data']['sprite'][_0x22d124['crack']];
this['spriteSheet']=new ig['Image'](this['data']['animSheet'][_0x22d124['crack']]);
this['animSheet']=new ig['AnimationSheet'](this['data']['animSheet'][_0x22d124['crack']],this['sprite']['x'],this['sprite']['y']);
this['addAnim']('idle',0.05,[0x0],!0x0);
this['addAnim']('blank',0.05,[0x1],!0x0);
this['currentAnim']=this['anims']['idle'];
this['currentAnim']['pivot']['x']=this['size']['x']/0x2;
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();

},'draw':function(){
var _0x325e2f=ig['system']['context'];
_0x325e2f['save']();
_0x325e2f['beginPath']();
_0x325e2f['fillStyle']='#00335e';
_0x325e2f['arc'](this['main']['childPos']['x']+this['main']['size']['x']/0x2,this['main']['childPos']['y']+this['main']['size']['y']/0x2,0x35,0x0,0x2*Math['PI'],!0x0);
_0x325e2f['clip']();
this['parent']();
_0x325e2f['restore']();

},'drawingMask':function(){
var _0xf00f2c=ig['system']['context'];
_0xf00f2c['save']();
_0xf00f2c['beginPath']();
_0xf00f2c['fillStyle']='#00335e';
_0xf00f2c['arc'](this['main']['childPos']['x']+this['main']['size']['x']/0x2,this['main']['childPos']['y']+this['main']['size']['y']/0x2,0x35,0x0,0x2*Math['PI'],!0x0);
_0xf00f2c['clip']();
this['parent']();
_0xf00f2c['restore']();

}
});
EntityPieces=EntityChild['extend']({
'data':{
'animSheet':'media/graphics/game/pieces/target1/1.png\x20media/graphics/game/pieces/target1/2.png\x20media/graphics/game/pieces/target1/3.png\x20media/graphics/game/pieces/target1/4.png\x20media/graphics/game/pieces/target1/5.png\x20media/graphics/game/pieces/target1/6.png\x20media/graphics/game/pieces/target2/1.png\x20media/graphics/game/pieces/target2/2.png\x20media/graphics/game/pieces/target2/3.png\x20media/graphics/game/pieces/target2/4.png\x20media/graphics/game/pieces/target2/5.png\x20media/graphics/game/pieces/target2/6.png\x20media/graphics/game/pieces/target3/1.png\x20media/graphics/game/pieces/target3/2.png\x20media/graphics/game/pieces/target3/3.png\x20media/graphics/game/pieces/target3/4.png\x20media/graphics/game/pieces/target3/5.png\x20media/graphics/game/pieces/target3/6.png\x20media/graphics/game/pieces/target4/1.png\x20media/graphics/game/pieces/target4/2.png\x20media/graphics/game/pieces/target4/3.png\x20media/graphics/game/pieces/target4/4.png\x20media/graphics/game/pieces/target4/5.png\x20media/graphics/game/pieces/target4/6.png\x20media/graphics/game/pieces/target5/1.png\x20media/graphics/game/pieces/target5/2.png\x20media/graphics/game/pieces/target5/3.png\x20media/graphics/game/pieces/target5/4.png\x20media/graphics/game/pieces/target5/5.png\x20media/graphics/game/pieces/target5/6.png\x20media/graphics/game/pieces/target6/1.png\x20media/graphics/game/pieces/target6/2.png\x20media/graphics/game/pieces/target6/3.png\x20media/graphics/game/pieces/target6/4.png\x20media/graphics/game/pieces/target6/5.png\x20media/graphics/game/pieces/target6/6.png\x20media/graphics/game/pieces/target7/1.png\x20media/graphics/game/pieces/target7/2.png\x20media/graphics/game/pieces/target7/3.png\x20media/graphics/game/pieces/target7/4.png\x20media/graphics/game/pieces/target7/5.png\x20media/graphics/game/pieces/target7/6.png\x20media/graphics/game/pieces/target8/1.png\x20media/graphics/game/pieces/target8/2.png\x20media/graphics/game/pieces/target8/3.png\x20media/graphics/game/pieces/target8/4.png\x20media/graphics/game/pieces/target8/5.png\x20media/graphics/game/pieces/target8/6.png\x20media/graphics/game/pieces/target9/1.png\x20media/graphics/game/pieces/target9/2.png\x20media/graphics/game/pieces/target9/3.png\x20media/graphics/game/pieces/target9/4.png\x20media/graphics/game/pieces/target9/5.png\x20media/graphics/game/pieces/target9/6.png'['split']('\x20'),'size':[{
'x':0x46,'y':0x36
},{
'x':0x40,'y':0x2f
},{
'x':0x3d,'y':0x34
},{
'x':0x2a,'y':0x37
},{
'x':0x34,'y':0x3b
},{
'x':0x2e,'y':0x2c
},{
'x':0x46,'y':0x36
},{
'x':0x40,'y':0x2f
},{
'x':0x3d,'y':0x34
},{
'x':0x2a,'y':0x37
},{
'x':0x34,'y':0x3b
},{
'x':0x2e,'y':0x2c
},{
'x':0x46,'y':0x36
},{
'x':0x40,'y':0x2f
},{
'x':0x3d,'y':0x34
},{
'x':0x2a,'y':0x37
},{
'x':0x34,'y':0x3b
},{
'x':0x2e,'y':0x2c
},{
'x':0x46,'y':0x36
},{
'x':0x40,'y':0x2f
},{
'x':0x3d,'y':0x34
},{
'x':0x2a,'y':0x37
},{
'x':0x34,'y':0x3b
},{
'x':0x2e,'y':0x2c
},{
'x':0x46,'y':0x36
},{
'x':0x40,'y':0x2f
},{
'x':0x3d,'y':0x34
},{
'x':0x2a,'y':0x37
},{
'x':0x34,'y':0x3b
},{
'x':0x2e,'y':0x2c
},{
'x':0x5a,'y':0x45
},{
'x':0x53,'y':0x3c
},{
'x':0x4e,'y':0x42
},{
'x':0x36,'y':0x47
},{
'x':0x43,'y':0x4c
},{
'x':0x3b,'y':0x38
},{
'x':0x46,'y':0x36
},{
'x':0x40,'y':0x2f
},{
'x':0x3d,'y':0x34
},{
'x':0x2a,'y':0x37
},{
'x':0x34,'y':0x3b
},{
'x':0x2e,'y':0x2c
},{
'x':0x56,'y':0x43
},{
'x':0x4f,'y':0x3a
},{
'x':0x4b,'y':0x3e
},{
'x':0x33,'y':0x43
},{
'x':0x41,'y':0x48
},{
'x':0x39,'y':0x36
},{
'x':0x58,'y':0x43
},{
'x':0x51,'y':0x3b
},{
'x':0x4c,'y':0x40
},{
'x':0x34,'y':0x45
},{
'x':0x41,'y':0x4a
},{
'x':0x39,'y':0x37
}],'offset':[{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
}],'sprite':[{
'x':0x46,'y':0x36
},{
'x':0x40,'y':0x2f
},{
'x':0x3d,'y':0x34
},{
'x':0x2a,'y':0x37
},{
'x':0x34,'y':0x3b
},{
'x':0x2e,'y':0x2c
},{
'x':0x46,'y':0x36
},{
'x':0x40,'y':0x2f
},{
'x':0x3d,'y':0x34
},{
'x':0x2a,'y':0x37
},{
'x':0x34,'y':0x3b
},{
'x':0x2e,'y':0x2c
},{
'x':0x46,'y':0x36
},{
'x':0x40,'y':0x2f
},{
'x':0x3d,'y':0x34
},{
'x':0x2a,'y':0x37
},{
'x':0x34,'y':0x3b
},{
'x':0x2e,'y':0x2c
},{
'x':0x46,'y':0x36
},{
'x':0x40,'y':0x2f
},{
'x':0x3d,'y':0x34
},{
'x':0x2a,'y':0x37
},{
'x':0x34,'y':0x3b
},{
'x':0x2e,'y':0x2c
},{
'x':0x46,'y':0x36
},{
'x':0x40,'y':0x2f
},{
'x':0x3d,'y':0x34
},{
'x':0x2a,'y':0x37
},{
'x':0x34,'y':0x3b
},{
'x':0x2e,'y':0x2c
},{
'x':0x5a,'y':0x45
},{
'x':0x53,'y':0x3c
},{
'x':0x4e,'y':0x42
},{
'x':0x36,'y':0x47
},{
'x':0x43,'y':0x4c
},{
'x':0x3b,'y':0x38
},{
'x':0x46,'y':0x36
},{
'x':0x40,'y':0x2f
},{
'x':0x3d,'y':0x34
},{
'x':0x2a,'y':0x37
},{
'x':0x34,'y':0x3b
},{
'x':0x2e,'y':0x2c
},{
'x':0x56,'y':0x43
},{
'x':0x4f,'y':0x3a
},{
'x':0x4b,'y':0x3e
},{
'x':0x33,'y':0x43
},{
'x':0x41,'y':0x48
},{
'x':0x39,'y':0x36
},{
'x':0x58,'y':0x43
},{
'x':0x51,'y':0x3b
},{
'x':0x4c,'y':0x40
},{
'x':0x34,'y':0x45
},{
'x':0x41,'y':0x4a
},{
'x':0x39,'y':0x37
}]
},'name':'pieces','gravityFactor':0x1,'speed':0.1,'scale':{
'x':0x1,'y':0x1
},'vel':{
'x':0x1,'y':0x1
},'gravityFactor':0x1,'angleShuffle':Math['floor'](0x169*Math['random']())+0xa,'ready':function(){
this['parent']();

},'init':function(_0x51c9dd,_0x55eb26,_0x26fc8f){
this['parent'](_0x51c9dd,_0x55eb26,_0x26fc8f);
this['size']=this['data']['size'][_0x26fc8f['piece']];
this['offset']=this['data']['offset'][_0x26fc8f['piece']];
this['sprite']=this['data']['sprite'][_0x26fc8f['piece']];
this['spriteSheet']=new ig['Image'](this['data']['animSheet'][_0x26fc8f['piece']]);
this['animSheet']=new ig['AnimationSheet'](this['data']['animSheet'][_0x26fc8f['piece']],this['sprite']['x'],this['sprite']['y']);
this['addAnim']('idle',0.7,[0x0],!0x0);
this['addAnim']('blank',0.7,[0x1],!0x0);
this['currentAnim']=this['anims']['blank'];
this['currentAnim']['pivot']['x']=this['size']['x']/0x2;
this['angleShuffle']=Math['floor'](0x169*Math['random']())+0xa;

},'update':function(){
this['parent']();
this['setScale'](this['scale']['x'],this['scale']['y']);
this['main']['swingPieces']&&this['tweenPieces']();

},'tweenPieces':function(){
this['currentAnim']=this['anims']['idle'];
if(this['sprite']==this['data']['sprite'][0x0]||this['sprite']==this['data']['sprite'][0x6]||this['sprite']==this['data']['sprite'][0xc]||this['sprite']==this['data']['sprite'][0x12]||this['sprite']==this['data']['sprite'][0x18]||this['sprite']==this['data']['sprite'][0x1e]||this['sprite']==this['data']['sprite'][0x24]||this['sprite']==this['data']['sprite'][0x2a]||this['sprite']==this['data']['sprite'][0x30])var _0x8b6d18=-0xa,_0x459972=-0xa,_0xe648ff=-0xa;
else if(this['sprite']==this['data']['sprite'][0x1]||this['sprite']==this['data']['sprite'][0x7]||this['sprite']==this['data']['sprite'][0xd]||this['sprite']==this['data']['sprite'][0x13]||this['sprite']==this['data']['sprite'][0x19]||this['sprite']==this['data']['sprite'][0x1f]||this['sprite']==this['data']['sprite'][0x25]||this['sprite']==this['data']['sprite'][0x2b]||this['sprite']==this['data']['sprite'][0x31])_0x8b6d18=-0xa,_0x459972=0xa,_0xe648ff=0x32;
else if(this['sprite']==this['data']['sprite'][0x2]||this['sprite']==this['data']['sprite'][0x8]||this['sprite']==this['data']['sprite'][0xe]||this['sprite']==this['data']['sprite'][0x14]||this['sprite']==this['data']['sprite'][0x1a]||this['sprite']==this['data']['sprite'][0x20]||this['sprite']==this['data']['sprite'][0x26]||this['sprite']==this['data']['sprite'][0x2c]||this['sprite']==this['data']['sprite'][0x32])_0x8b6d18=0x0,_0x459972=0x14,_0xe648ff=0x46;
else if(this['sprite']==this['data']['sprite'][0x3]||this['sprite']==this['data']['sprite'][0x9]||this['sprite']==this['data']['sprite'][0xf]||this['sprite']==this['data']['sprite'][0x15]||this['sprite']==this['data']['sprite'][0x1b]||this['sprite']==this['data']['sprite'][0x21]||this['sprite']==this['data']['sprite'][0x27]||this['sprite']==this['data']['sprite'][0x2d]||this['sprite']==this['data']['sprite'][0x33])_0x8b6d18=0x0,_0x459972=0x19,_0xe648ff=-0x5;
else if(this['sprite']==this['data']['sprite'][0x4]||this['sprite']==this['data']['sprite'][0xa]||this['sprite']==this['data']['sprite'][0x10]||this['sprite']==this['data']['sprite'][0x16]||this['sprite']==this['data']['sprite'][0x1c]||this['sprite']==this['data']['sprite'][0x22]||this['sprite']==this['data']['sprite'][0x28]||this['sprite']==this['data']['sprite'][0x2e]||this['sprite']==this['data']['sprite'][0x34])_0x459972=_0x8b6d18=0xa,_0xe648ff=-0x1e;
else if(this['sprite']==this['data']['sprite'][0x5]||this['sprite']==this['data']['sprite'][0xb]||this['sprite']==this['data']['sprite'][0x11]||this['sprite']==this['data']['sprite'][0x17]||this['sprite']==this['data']['sprite'][0x1d]||this['sprite']==this['data']['sprite'][0x23]||this['sprite']==this['data']['sprite'][0x29]||this['sprite']==this['data']['sprite'][0x2f]||this['sprite']==this['data']['sprite'][0x35])_0x8b6d18=0xa,_0x459972=0x0,_0xe648ff=-0x32;
this['tween']({
'pos':{
'x':this['pos']['x']+_0x8b6d18,'y':this['pos']['y']+_0x459972
}
},0.02,{
'loop':0x0,'delay':0x0,'onComplete':function(){
this['tween']({
'pos':{
'x':this['pos']['x']+_0xe648ff,'y':this['pos']['y']+0x3e8
},'alpha':0x0,'angle':this['angleShuffle']
},this['speed'],{
'loop':0x0,'delay':0.01,'onComplete':function(){

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

},'draw':function(){
this['main']['swingPieces']&&this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.items.confetti')['requires']('impact.entity')['defines'](function(){
EntityConfetti=ig['Entity']['extend']({
'size':{
'x':0x0,'y':0x0
},'confettiArea':{
'x':0x3c0,'y':0x21c
},'particles':[],'maxParticles':0x0,'particleLimit':0x12c,'W':0x3c0,'H':0x21c,'anglex':0x0,'zIndex':0x1869f,'init':function(_0x73a604,_0x253010,_0x383af8){
this['parent'](_0x73a604,_0x253010,_0x383af8);
this['maxParticles']=ig['game']['valMax'](ig['game']['totalScore']/0x64,this['particleLimit']);
_0x73a604='253,201,27\x20253,201,27\x20253,201,27\x20255,97,94\x20255,97,94\x20255,97,94\x2036,177,72\x2036,177,72\x2036,177,72\x20255,255,255\x20255,255,255'['split']('\x20');
_0x383af8['hp']&&_0x73a604['push']('127,76,31');
for(_0x383af8=0x0;
_0x383af8<this['maxParticles'];
_0x383af8++)this['particles']['push']({
'x':Math['random']()*this['W'],'y':Math['random']()*this['H'],'r':ig['game']['randomInt'](0x5,0x1e),'d':Math['random']()*this['maxParticles']+0xa,'color':'rgba('+_0x73a604[ig['game']['randomInt'](0x0,_0x73a604['length']-0x1)]+',\x200.7)','tilt':Math['floor'](0xa*Math['random']())-0xa,'tiltAngleIncremental':0.07*Math['random']()+0.05,'tiltAngle':0x0
});

},'update':function(){
this['anglex']+=0.01;
for(var _0x2afe38=0x0;
_0x2afe38<this['maxParticles'];
_0x2afe38++){
var _0x289985=this['particles'][_0x2afe38];
_0x289985['tiltAngle']+=_0x289985['tiltAngleIncremental'];
_0x289985['y']+=(Math['cos'](this['anglex']+_0x289985['d'])+0x1+_0x289985['r']/0x2)/0x2;
_0x289985['x']+=Math['sin'](this['anglex']);
_0x289985['tilt']=0xf*Math['sin'](_0x289985['tiltAngle']-_0x2afe38/0x3);
if(_0x289985['x']>this['W']+0x5||-0x5>_0x289985['x']||_0x289985['y']>this['H'])this['particles'][_0x2afe38]=0x0<_0x2afe38%0x5||0x0==_0x2afe38%0x2?{
'x':Math['random']()*this['W'],'y':-0xa,'r':_0x289985['r'],'d':_0x289985['d'],'color':_0x289985['color'],'tilt':Math['floor'](0xa*Math['random']())-0xa,'tiltAngle':_0x289985['tiltAngle'],'tiltAngleIncremental':_0x289985['tiltAngleIncremental']
}:0x0<Math['sin'](this['anglex'])?{
'x':-0x5,'y':Math['random']()*this['H'],'r':_0x289985['r'],'d':_0x289985['d'],'color':_0x289985['color'],'tilt':Math['floor'](0xa*Math['random']())-0xa,'tiltAngleIncremental':_0x289985['tiltAngleIncremental']
}:{
'x':this['W']+0x5,'y':Math['random']()*this['H'],'r':_0x289985['r'],'d':_0x289985['d'],'color':_0x289985['color'],'tilt':Math['floor'](0xa*Math['random']())-0xa,'tiltAngleIncremental':_0x289985['tiltAngleIncremental']
};

}this['parent']();

},'draw':function(){
var _0x470e14=ig['system']['context'];
_0x470e14['save']();
for(var _0x29df5e=0x0;
_0x29df5e<this['maxParticles'];
_0x29df5e++){
var _0x36694f=this['particles'][_0x29df5e];
_0x470e14['beginPath']();
_0x470e14['lineWidth']=_0x36694f['r']/0x2;
_0x470e14['strokeStyle']=_0x36694f['color'];
_0x470e14['moveTo'](_0x36694f['x']+_0x36694f['tilt']+_0x36694f['r']/0x4,_0x36694f['y']);
_0x470e14['lineTo'](_0x36694f['x']+_0x36694f['tilt'],_0x36694f['y']+_0x36694f['tilt']+_0x36694f['r']/0x4);
_0x470e14['stroke']();

}_0x470e14['restore']();
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-pause')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPause=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'pauseImg':new ig['AnimationSheet']('media/graphics/game/ui/btn-pause.png',0x66,0x6b),'pauseSmallImg':new ig['AnimationSheet']('media/graphics/game/ui/btn-pause-small.png',0x66,0x6b),'size':{
'x':0x66,'y':0x6b
},'currentPlace':'','name':'button-pause','popUp':null,'init':function(_0x3ebd97,_0x354de8,_0x333354){
this['parent'](_0x3ebd97,_0x354de8,_0x333354);
this['anims']['idle']=new ig['Animation'](this['pauseImg'],0x0,[0x0],!0x0);
this['anims']['click']=new ig['Animation'](this['pauseSmallImg'],0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle'];

},'draw':function(){
this['parent']();

},'clicked':function(){
ig['game']['clickBtn']||(this['onTrigger'](),this['parent']());

},'clicking':function(){
this['checkOverlapWithPointer']();

},'released':function(){
this['currentAnim']=this['anims']['idle'];

},'onTrigger':function(){
this['currentAnim']=this['anims']['click'];
this['checkOverlapWithPointer']();
!ig['game']['spawnPopup']&&!ig['game']['gameOver']&&(this['popUp']=ig['game']['spawnEntity'](EntityPopupSettings,0x0,-0x3e8,{
'main':this
}),ig['game']['spawnPopup']=!0x0,ig['game']['pausing']=!0x0);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controller.game-controller')['requires']('game.entities.settings.controller','game.entities.buttons.button','game.entities.controller.popup-controller','game.entities.items.target','game.entities.items.confetti','game.entities.buttons.button-pause','game.entities.buttons.button-continue')['defines'](function(){
EntityGameController=EntityController['extend']({
'name':'game','bg':[new ig['Image']('media/graphics/game/bg1.jpg'),new ig['Image']('media/graphics/game/bg2.jpg'),new ig['Image']('media/graphics/game/bg3.jpg'),new ig['Image']('media/graphics/game/bg4.jpg')],'axeImg':new ig['Image']('media/graphics/game/ui/totalaxe.png'),'stagecountImg':new ig['Image']('media/graphics/game/ui/stagecount.png'),'stagecountbaseImg':new ig['Image']('media/graphics/game/ui/stagecountbase.png'),'borderLevelImg':new ig['Image']('media/graphics/game/ui/borderlevel.png'),'hideTimer':new ig['Timer'](0x1),'comboTimer':new ig['Timer'](0x5),'totalStage':[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa,0xb,0xc,0xd,0xe],'totalAxeStage':[0x4,0x4,0x2,0x4,0x4,0x4,0x4,0x4,0x4,0x6,0x3,0x4,0x3,0x4,0x4],'totalTargetStage':[0x3,0x3,0x1,0x2,0x2,0x2,0x3,0x2,0x2,0x4,0x2,0x3,0x2,0x2,0x3],'bossStage':[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8],'currentStage':[],'currentBossStage':0x0,'levelItems':[],'countLevel':0x0,'bossVertices':[{
'x':0x40,'y':0xe
},{
'x':0x3a,'y':0x1b
},{
'x':0x33,'y':0x28
},{
'x':0x28,'y':0x32
},{
'x':0x19,'y':0x3a
},{
'x':0xc,'y':0x3e
},{
'x':-0x4,'y':0x3f
},{
'x':-0x12,'y':0x3c
},{
'x':-0x21,'y':0x37
},{
'x':-0x2f,'y':0x2c
},{
'x':-0x3a,'y':0x1f
},{
'x':-0x40,'y':0x12
},{
'x':-0x42,'y':0x2
},{
'x':-0x42,'y':-0xa
},{
'x':-0x3e,'y':-0x1b
},{
'x':-0x36,'y':-0x29
},{
'x':-0x2b,'y':-0x35
},{
'x':-0x1c,'y':-0x3e
},{
'x':-0xc,'y':-0x43
},{
'x':0x2,'y':-0x44
},{
'x':0x13,'y':-0x42
},{
'x':0x20,'y':-0x3c
},{
'x':0x2c,'y':-0x33
},{
'x':0x35,'y':-0x28
},{
'x':0x3d,'y':-0x1d
},{
'x':0x42,'y':-0xc
},{
'x':0x42,'y':0x2
}],'targetAnim':0x0,'targetZonk':0x6,'bossLife':0x32,'bgCode':0x0,'speedTarget':0.5,'barHealth':0x12c,'alphaNum':0x0,'plusxx':0x0,'plusxxBoss':0x0,'gameover':!0x1,'spawnonce':!0x1,'count':null,'oneCount':!0x1,'firtCount':!0x1,'firstStage':!0x1,'win':!0x1,'tweening':!0x1,'tweeningOne':!0x1,'sfxBoss':'bossSound','n':0x1,'init':function(_0xcbba6b,_0x573a88,_0x2b833d){
this['parent'](_0xcbba6b,_0x573a88,_0x2b833d);
this['zIndex']=ig['game']['currentLayer']=ig['game']['layers']['Game'];
ig['game']['currentControl']='game';
ig['game']['mainGame']=this;
ig['game']['pausing']=!0x1;
ig['game']['winning']=!0x1;
ig['game']['gameOver']=!0x1;
ig['game']['clickBtn']=!0x1;
ig['game']['spawnPopup']=!0x1;
ig['game']['axeDown']=!0x1;
ig['game']['combo']=!0x1;
ig['game']['bossBattle']=!0x1;
ig['game']['endBoss']=!0x1;
ig['game']['comboCount']=0x0;
ig['game']['totalScore']=ig['game']['load']('score');
ig['game']['currentLevelAct']=ig['game']['load']('level');
ig['game']['previousLevelAct']=ig['game']['currentLevelAct'];
this['target']=this['shuffleArray']([0x0,0x1,0x2,0x3,0x4]);
this['targetAnim']=this['target'][0x0];
0xa<ig['game']['currentLevelAct']||0xa==ig['game']['currentLevelAct']?(this['bossLife']=0x64,this['speedTarget']=0x5):0x6>ig['game']['currentLevelAct']?(this['bossLife']=0x32,this['speedTarget']*=ig['game']['currentLevelAct']):0x5<ig['game']['currentLevelAct']&&0xa>ig['game']['currentLevelAct']&&(this['bossLife']=0x32+(0xa*ig['game']['currentLevelAct']-0x32),this['speedTarget']*=ig['game']['currentLevelAct']);
this['gameover']=ig['game']['gameOver'];
this['context']=ig['system']['context'];
this['score']=ig['game']['totalScore'];
this['count']=0x0;
this['gameover']=!0x1;
_0xcbba6b=this['shuffleArray'](this['totalStage']);
0x1==ig['game']['currentLevelAct']&&(_0xcbba6b[0x0]=0x1);
this['currentStage']['push'](_0xcbba6b);
_0xcbba6b=this['shuffleArray'](this['bossStage']);
this['currentBossStage']=_0xcbba6b[0x0];
this['bgCode']=this['shuffleArray'](this['bg'])[0x0];
ig['global']['wm']||(this['checkStage'](0x0),this['bgTarget']=ig['game']['spawnEntity'](EntityBgTarget,0x0,0x82,{
'main':this,'zIndex':this['zIndex']+0x1
}),this['btnPause']=ig['game']['spawnEntity'](EntityButtonPause,ig['system']['width']-0x6e,0xa,{
'main':this,'zIndex':this['zIndex']+0x2
}));
this['checkLevel']();
this['hideTimer']['reset']();
this['hideTimer']['pause']();
this['comboTimer']['reset']();
this['comboTimer']['pause']();
ig['soundHandler']['unmuteBGM'](!0x0);
ig['soundHandler']['sfxPlayer']['stop'](this['sfxBoss']);
ig['game']['sortEntitiesDeferred']();

},'ready':function(){

},'update':function(){
this['parent']();
ig['game']['pausing']||(this['checkEndGame'](),this['checkLevel'](),this['checkCombo'](),ig['game']['bossBattle']&&0x0!=ig['game']['load']('musicVol')&&!0x0==this['soundCheck']('bossSound')&&ig['soundHandler']['sfxPlayer']['play'](this['sfxBoss']));

},'checkCombo':function(){
ig['game']['combo']&&this['comboTimer']['unpause']();
0x0<this['comboTimer']['delta']()&&(ig['game']['comboCount']=0x0);
0x0==ig['game']['comboCount']&&(ig['game']['combo']=!0x1,this['comboTimer']['reset'](),this['comboTimer']['pause']());

},'checkEndGame':function(){
0x0==ig['game']['totalTarget']&&(this['win']=!0x0,0xa!=this['countLevel']&&this['hideTimer']['unpause'](),0x0<this['hideTimer']['delta']()&&(ig['game']['comboCount']=0x0,ig['game']['combo']=!0x1,this['killing'](),this['tweeningOne']=!0x1,0x9>this['countLevel']&&!this['firstStage']?(this['oneCount']||(this['countLevel']+=0x1),this['bgCode']=this['shuffleArray'](this['bg'])[0x0],this['checkStage'](this['countLevel']),this['win']=!0x1):0x9==this['countLevel']&&(this['currentBossStage']=this['shuffleArray'](this['bossStage'])[0x0],this['bgCode']=this['bg'][0x3],this['checkBossStage'](),this['win']=!0x1),this['hideTimer']['reset'](),this['hideTimer']['pause']()));
var _0x432874=ig['game']['getEntitiesByType']('EntityAxe');
ig['game']['bossBattle']?!0x1==this['bossTransition']&&0x0==ig['game']['totalAxe']&&(0x0<this['target']['life']&&0x0<ig['game']['totalTarget']&&0x0==_0x432874['length']&&!this['win'])&&(ig['game']['gameOver']=!0x0):0x0==ig['game']['totalAxe']&&0x0<ig['game']['totalTarget']&&(0x0==_0x432874['length']&&!this['win'])&&(ig['game']['gameOver']=!0x0);
ig['game']['gameOver']&&!this['spawnOver']&&(this['endPop']=ig['game']['spawnEntity'](EntityPopupEnd,0x0,-0x3e8,{
'main':this
}),this['spawnOver']=!0x0);

},'finishBoss':function(){
if(0xa==this['countLevel']&&ig['game']['bossBattle']){
this['killing']();
ig['game']['bossBattle']=!0x1;
ig['game']['endBoss']=!0x1;
this['countLevel']=0x0;
this['firstStage']=!0x0;
this['firstCount']=!0x1;
this['bgCode']=this['shuffleArray'](this['bg'])[0x0];
var _0x31b2cb=this['shuffleArray'](this['totalStage']);
this['currentStage']['push'](_0x31b2cb);
this['checkStage'](this['countLevel']);
this['win']=!0x1;
ig['soundHandler']['sfxPlayer']['stop'](this['sfxBoss']);
ig['soundHandler']['unmuteBGM'](!0x0);
ig['game']['save']('level',ig['game']['currentLevelAct']);
ig['game']['save']('score',ig['game']['totalScore']);
this['confetti']&&(this['confetti']['kill'](),this['confetti']=!0x1);
this['buttonContinue']&&(this['buttonContinue']['kill'](),this['buttonContinue']=!0x1);

}
},'checkLevel':function(){
if(ig['game']['currentLevelAct']!=ig['game']['previousLevelAct'])this['target']=this['shuffleArray']([0x0,0x1,0x2,0x3,0x4]),this['targetAnim']=this['target'][0x0],this['targetZonk']=0x6,this['speedTarget']+=0.5,0x64<this['bossLife']||0x64==this['bossLife']?this['bossLife']=0x64:0x64>this['bossLife']&&(this['bossLife']+=0xa),ig['game']['previousLevelAct']=ig['game']['currentLevelAct'];
else if(ig['game']['currentLevelAct']==ig['game']['previousLevelAct']&&(this['targetAnim']=this['targetAnim'],this['targetZonk']=this['targetZonk'],this['speedTarget']=this['speedTarget'],this['bossLife']=this['bossLife'],ig['game']['totalAxe']=ig['game']['totalAxe'],ig['game']['bossBattle']&&!this['firstCount']))switch(ig['game']['totalAxe']=this['bossLife']/0xa+0x1,this['firstCount']=!0x0,ig['game']['totalAxe']){
case 0x3:this['plusxxBoss']=ig['system']['width']/2.4;
break;
case 0x4:this['plusxxBoss']=ig['system']['width']/2.5;
break;
case 0x5:this['plusxxBoss']=ig['system']['width']/2.7;
break;
case 0x6:this['plusxxBoss']=ig['system']['width']/2.9;
break;
case 0x7:this['plusxxBoss']=ig['system']['width']/3.2;
break;
case 0x8:this['plusxxBoss']=ig['system']['width']/3.4;
break;
case 0x9:this['plusxxBoss']=ig['system']['width']/3.7;
break;
case 0xa:this['plusxxBoss']=ig['system']['width']/0x4;
break;
case 0xb:this['plusxxBoss']=ig['system']['width']/4.5;
break;
case 0xc:this['plusxxBoss']=ig['system']['width']/4.9;

}
},'checkStage':function(_0x395f10){
switch(this['currentStage'][0x0][_0x395f10]){
case 0x0:ig['game']['stage']=0x0;
ig['game']['totalTarget']=this['totalTargetStage'][0x0];
ig['game']['totalAxe']=this['totalAxeStage'][0x0];
this['stick1']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x6,ig['system']['height']/0x2+0x73,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x3,'moving':!0x1,'vertices':[{
'x':-0x10,'y':-0x9f
},{
'x':0xf,'y':-0x9f
},{
'x':0xf,'y':0x9e
},{
'x':-0x10,'y':0x9e
}]
});
this['target1']=ig['game']['spawnEntity'](EntityTarget,this['stick1']['pos']['x']-this['stick1']['size']['y']/0x2,this['stick1']['pos']['y']-1.8*this['stick1']['size']['y'],{
'main':this,'parentEntity':this['stick1'],'zIndex':this['stick1']['zIndex']+0x2,'target':this['targetAnim'],'id':0x0
});
this['stick2']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x3+0x32,ig['system']['height']/0x2+0x78,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x3,'moving':!0x1,'vertices':[{
'x':-0x10,'y':-0x9f
},{
'x':0xf,'y':-0x9f
},{
'x':0xf,'y':0x9e
},{
'x':-0x10,'y':0x9e
}]
});
this['target2']=ig['game']['spawnEntity'](EntityTarget,this['stick2']['pos']['x']-(this['stick2']['size']['y']/0x2+0xd2),this['stick2']['pos']['y']-1.6*this['stick2']['size']['y'],{
'main':this,'parentEntity':this['stick2'],'zIndex':this['stick2']['zIndex']+0x2,'target':this['targetZonk'],'id':0x1
});
this['stick3']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2,ig['system']['height']/0x2+0x73,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x3,'moving':!0x1,'vertices':[{
'x':-0x10,'y':-0x9f
},{
'x':0xf,'y':-0x9f
},{
'x':0xf,'y':0x9e
},{
'x':-0x10,'y':0x9e
}]
});
this['target3']=ig['game']['spawnEntity'](EntityTarget,this['stick3']['pos']['x']-(this['stick3']['size']['y']+0xa0),this['stick3']['pos']['y']-1.8*this['stick3']['size']['y'],{
'main':this,'parentEntity':this['stick3'],'zIndex':this['stick3']['zIndex']+0x2,'target':this['targetAnim'],'id':0x2
});
this['stick4']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0x6e,ig['system']['height']/0x2+0x9b,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x3,'moving':!0x1,'vertices':[{
'x':-0x10,'y':-0x9f
},{
'x':0xf,'y':-0x9f
},{
'x':0xf,'y':0x9e
},{
'x':-0x10,'y':0x9e
}]
});
this['target4']=ig['game']['spawnEntity'](EntityTarget,this['stick4']['pos']['x']-(this['stick4']['size']['y']+this['stick4']['size']['y']-0x2d),this['stick4']['pos']['y']-1.8*this['stick4']['size']['y'],{
'main':this,'parentEntity':this['stick4'],'zIndex':this['stick4']['zIndex']+0x2,'target':this['targetAnim'],'id':0x3
});
this['stick5']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0x136,ig['system']['height']/0x2+0x73,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x3,'moving':!0x1,'vertices':[{
'x':-0x10,'y':-0x9f
},{
'x':0xf,'y':-0x9f
},{
'x':0xf,'y':0x9e
},{
'x':-0x10,'y':0x9e
}]
});
this['target5']=ig['game']['spawnEntity'](EntityTarget,this['stick1']['pos']['x']-this['stick1']['size']['y']/0x2,this['stick5']['pos']['y']-1.8*this['stick5']['size']['y'],{
'main':this,'parentEntity':this['stick5'],'zIndex':this['stick5']['zIndex']+0x2,'target':this['targetZonk'],'id':0x4
});
break;
case 0x1:ig['game']['stage']=0x1;
ig['game']['totalTarget']=this['totalTargetStage'][0x1];
ig['game']['totalAxe']=this['totalAxeStage'][0x1];
this['stick']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x4,ig['system']['height']/0x2+0x78,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x3,'moving':!0x1,'vertices':[{
'x':-0x10,'y':-0x9f
},{
'x':0xf,'y':-0x9f
},{
'x':0xf,'y':0x9e
},{
'x':-0x10,'y':0x9e
}]
});
this['target']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-(this['stick']['size']['y']/0x2+0x50),this['stick']['pos']['y']-1.8*this['stick']['size']['y'],{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':this['targetAnim'],'id':0x0
});
this['stick2']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2,ig['system']['height']/0x2+0x78,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x3,'moving':!0x1,'vertices':[{
'x':-0x10,'y':-0x9f
},{
'x':0xf,'y':-0x9f
},{
'x':0xf,'y':0x9e
},{
'x':-0x10,'y':0x9e
}]
});
this['target2']=ig['game']['spawnEntity'](EntityTarget,this['stick2']['pos']['x']-(this['stick2']['size']['y']+0xa0),this['stick2']['pos']['y']-1.8*this['stick2']['size']['y'],{
'main':this,'parentEntity':this['stick2'],'zIndex':this['stick2']['zIndex']+0x2,'target':this['targetAnim'],'id':0x1
});
this['stick3']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0xfa,ig['system']['height']/0x2+0x78,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x3,'moving':!0x1,'vertices':[{
'x':-0x10,'y':-0x9f
},{
'x':0xf,'y':-0x9f
},{
'x':0xf,'y':0x9e
},{
'x':-0x10,'y':0x9e
}]
});
this['target3']=ig['game']['spawnEntity'](EntityTarget,this['stick3']['pos']['x']-(this['stick3']['size']['y']+this['stick3']['size']['y']+0x5f),this['stick3']['pos']['y']-1.8*this['stick3']['size']['y'],{
'main':this,'parentEntity':this['stick3'],'zIndex':this['stick3']['zIndex']+0x2,'target':this['targetAnim'],'id':0x2
});
break;
case 0x2:ig['game']['stage']=0x2;
ig['game']['totalTarget']=this['totalTargetStage'][0x2];
ig['game']['totalAxe']=this['totalAxeStage'][0x2];
this['stick']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0x14,ig['system']['height']/0x2+0x64,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x1,'toAngle':0x1,'moving':!0x0,'movingX':!0x0,'distance':{
'min':0xc8,'max':0x2bc
},'speedMove':{
'x':this['speedTarget'],'y':0x0
},'vertices':[{
'x':-0x9a,'y':-0x10
},{
'x':0x9b,'y':-0xd
},{
'x':0x9f,'y':0x0
},{
'x':0x99,'y':0xf
},{
'x':-0x99,'y':0xf
},{
'x':-0x9f,'y':0x2
}]
});
this['target']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-(0x2*this['stick']['size']['x']-0x1e),this['stick']['pos']['y']-(this['stick']['size']['x']+0x32),{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':this['targetAnim']
});
this['target2']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-this['stick']['size']['x'],this['stick']['pos']['y']-(this['stick']['size']['x']+0x32),{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':this['targetZonk']
});
break;
case 0x3:ig['game']['stage']=0x3;
ig['game']['totalTarget']=this['totalTargetStage'][0x3];
ig['game']['totalAxe']=this['totalAxeStage'][0x3];
this['stick']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0xa+0x14,ig['system']['height']/0x2-0x32,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x0,'moving':!0x0,'movingX':!0x0,'distance':{
'min':0xa,'max':0xc8
},'speedMove':{
'x':this['speedTarget'],'y':0x0
},'vertices':[{
'x':-0x139,'y':-0x10
},{
'x':0x138,'y':-0x10
},{
'x':0x138,'y':0xf
},{
'x':-0x139,'y':0xf
}]
});
this['target']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']+0x96,this['stick']['pos']['y']-(this['stick']['size']['x']/0x2-0x5f),{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':this['targetAnim']
});
this['stick2']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0xa+0x14,ig['system']['height']/0x2+0x96,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x0,'moving':!0x0,'movingX':!0x0,'distance':{
'min':0x14,'max':0x64
},'speedMove':{
'x':this['speedTarget'],'y':0x0
},'vertices':[{
'x':-0x139,'y':-0x10
},{
'x':0x138,'y':-0x10
},{
'x':0x138,'y':0xf
},{
'x':-0x139,'y':0xf
}]
});
this['target2']=ig['game']['spawnEntity'](EntityTarget,this['stick2']['pos']['x']+0x96,this['stick2']['pos']['y']-(this['stick2']['size']['x']/0x2+0x64),{
'main':this,'parentEntity':this['stick2'],'zIndex':this['stick2']['zIndex']+0x2,'target':this['targetAnim']
});
this['stick3']=ig['game']['spawnEntity'](EntityStick,ig['system']['width'],ig['system']['height']/0x2+0x32,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x0,'moving':!0x0,'movingX':!0x0,'distance':{
'min':0x384,'max':0x3e8
},'speedMove':{
'x':this['speedTarget'],'y':0x0
},'vertices':[{
'x':-0x139,'y':-0x10
},{
'x':0x138,'y':-0x10
},{
'x':0x138,'y':0xf
},{
'x':-0x139,'y':0xf
}]
});
this['target3']=ig['game']['spawnEntity'](EntityTarget,this['stick3']['pos']['x']-0x2*this['stick3']['size']['x'],this['stick3']['pos']['y']-(this['stick3']['size']['x']/0x2+0xa),{
'main':this,'parentEntity':this['stick3'],'zIndex':this['stick3']['zIndex']+0x2,'target':this['targetZonk']
});
break;
case 0x4:ig['game']['stage']=0x4;
ig['game']['totalTarget']=0x2;
ig['game']['totalAxe']=this['totalAxeStage'][0x4];
this['stick']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0xa+0x14,ig['system']['height']/0x2-0x32,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x0,'moving':!0x0,'movingX':!0x0,'distance':{
'min':0xa,'max':0xc8
},'speedMove':{
'x':this['speedTarget'],'y':0x0
},'vertices':[{
'x':-0x139,'y':-0x10
},{
'x':0x138,'y':-0x10
},{
'x':0x138,'y':0xf
},{
'x':-0x139,'y':0xf
}]
});
this['target']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']+0x96,this['stick']['pos']['y']-(this['stick']['size']['x']/0x2-0x5f),{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':this['targetAnim']
});
this['stick2']=ig['game']['spawnEntity'](EntityStick,ig['system']['width'],ig['system']['height']/0x2+0x64,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x0,'moving':!0x0,'movingX':!0x0,'distance':{
'min':0x2bc,'max':0x3e8
},'speedMove':{
'x':this['speedTarget'],'y':0x0
},'vertices':[{
'x':-0x139,'y':-0x10
},{
'x':0x138,'y':-0x10
},{
'x':0x138,'y':0xf
},{
'x':-0x139,'y':0xf
}]
});
this['target2']=ig['game']['spawnEntity'](EntityTarget,this['stick2']['pos']['x']-0x2*this['stick2']['size']['x'],this['stick2']['pos']['y']-(this['stick2']['size']['x']/0x2+0x3c),{
'main':this,'parentEntity':this['stick2'],'zIndex':this['stick2']['zIndex']+0x2,'target':this['targetZonk']
});
this['target3']=ig['game']['spawnEntity'](EntityTarget,this['stick2']['pos']['x']-0x2*this['stick2']['size']['x']+0x96,this['stick2']['pos']['y']-(this['stick2']['size']['x']/0x2+0x3c),{
'main':this,'parentEntity':this['stick2'],'zIndex':this['stick2']['zIndex']+0x2,'target':this['targetAnim']
});
break;
case 0x5:ig['game']['stage']=0x5;
ig['game']['totalTarget']=this['totalTargetStage'][0x5];
ig['game']['totalAxe']=this['totalAxeStage'][0x5];
this['stick']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x4+0x14,ig['system']['height'],{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x2,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0x1f4,'max':0x258
},'speedMove':{
'x':0x0,'y':this['speedTarget']
},'vertices':[{
'x':-0x10,'y':-0x139
},{
'x':0xf,'y':-0x139
},{
'x':0xf,'y':0x138
},{
'x':-0x10,'y':0x138
}]
});
this['target']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-0x104,this['stick']['pos']['y']-(this['stick']['size']['y']+0xb4),{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':this['targetAnim']
});
this['stick2']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0xdc,ig['system']['height'],{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x2,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0x1e0,'max':0x28a
},'speedMove':{
'x':0x0,'y':this['speedTarget']
},'vertices':[{
'x':-0x10,'y':-0x139
},{
'x':0xf,'y':-0x139
},{
'x':0xf,'y':0x138
},{
'x':-0x10,'y':0x138
}]
});
this['target2']=ig['game']['spawnEntity'](EntityTarget,this['stick2']['pos']['x']-(this['stick2']['size']['y']+0x4b),this['stick2']['pos']['y']-(this['stick2']['size']['y']+0xb4),{
'main':this,'parentEntity':this['stick2'],'zIndex':this['stick2']['zIndex']+0x2,'target':this['targetAnim']
});
this['stick3']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2,ig['system']['height'],{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x2,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0x1e0,'max':0x2bc
},'speedMove':{
'x':0x0,'y':this['speedTarget']
},'vertices':[{
'x':-0x10,'y':-0x139
},{
'x':0xf,'y':-0x139
},{
'x':0xf,'y':0x138
},{
'x':-0x10,'y':0x138
}]
});
this['target3']=ig['game']['spawnEntity'](EntityTarget,this['stick3']['pos']['x']-(this['stick3']['size']['y']-0x91),this['stick3']['pos']['y']-(this['stick3']['size']['y']+0xb4),{
'main':this,'parentEntity':this['stick3'],'zIndex':this['stick3']['zIndex']+0x2,'target':this['targetZonk']
});
break;
case 0x6:ig['game']['stage']=0x6;
ig['game']['totalTarget']=this['totalTargetStage'][0x6];
ig['game']['totalAxe']=this['totalAxeStage'][0x6];
this['stick']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2,ig['system']['height']/0x2+0x32,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x0,'moving':!0x1,'vertices':[{
'x':-0x139,'y':-0x10
},{
'x':0x138,'y':-0x10
},{
'x':0x138,'y':0xf
},{
'x':-0x139,'y':0xf
}]
});
this['target']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-this['stick']['size']['x']/0x2,this['stick']['pos']['y']-this['stick']['size']['x']/0x2,{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':this['targetAnim']
});
this['target2']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-this['stick']['size']['x']/0x4,this['stick']['pos']['y']-this['stick']['size']['x']/0x2,{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':this['targetAnim']
});
this['target3']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-(this['stick']['size']['x']/0x2+0xa0),this['stick']['pos']['y']-this['stick']['size']['x']/0x2,{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':this['targetZonk']
});
this['target4']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-this['stick']['size']['x'],this['stick']['pos']['y']-this['stick']['size']['x']/0x2,{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':this['targetAnim']
});
this['target5']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-(this['stick']['size']['x']+0x96),this['stick']['pos']['y']-this['stick']['size']['x']/0x2,{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':this['targetZonk']
});
break;
case 0x7:ig['game']['stage']=0x7;
ig['game']['totalTarget']=this['totalTargetStage'][0x7];
ig['game']['totalAxe']=this['totalAxeStage'][0x7];
this['stick']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2,ig['system']['height']/0x2+0x32,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x6,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0x12c,'max':0x190
},'speedMove':{
'x':0x0,'y':this['speedTarget']
},'vertices':[]
});
this['stickBase']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2,ig['system']['height']/0x2+0x32,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x4,'vertices':[{
'x':-0x8,'y':-0x50
},{
'x':0x8,'y':-0x50
},{
'x':0x8,'y':0x4f
},{
'x':-0x8,'y':0x4f
}]
});
this['target']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-(0x3*this['stick']['size']['y']-0x1b),this['stick']['pos']['y']-0x2*this['stick']['size']['y'],{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':this['targetZonk']
});
this['stick2']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x4,ig['system']['height']/0x2,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x6,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0x10e,'max':0x190
},'speedMove':{
'x':0x0,'y':this['speedTarget']
},'vertices':[]
});
this['stickBase2']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x4,ig['system']['height']/0x2,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x4,'vertices':[{
'x':-0x8,'y':-0x50
},{
'x':0x8,'y':-0x50
},{
'x':0x8,'y':0x4f
},{
'x':-0x8,'y':0x4f
}]
});
this['target2']=ig['game']['spawnEntity'](EntityTarget,this['stick2']['pos']['x']-(this['stick2']['size']['y']+0x46),this['stick2']['pos']['y']-0x2*this['stick2']['size']['y'],{
'main':this,'parentEntity':this['stick2'],'zIndex':this['stick2']['zIndex']+0x2,'target':this['targetAnim']
});
this['stick3']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0xfa,ig['system']['height']/0x2,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x6,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0x10e,'max':0x190
},'speedMove':{
'x':0x0,'y':this['speedTarget']
},'vertices':[]
});
this['stickBase2']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0xfa,ig['system']['height']/0x2,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x4,'toAngle':0x0,'vertices':[{
'x':-0x8,'y':-0x50
},{
'x':0x8,'y':-0x50
},{
'x':0x8,'y':0x4f
},{
'x':-0x8,'y':0x4f
}]
});
this['target2']=ig['game']['spawnEntity'](EntityTarget,this['stick3']['pos']['x']-(0x4*this['stick3']['size']['y']+0x35),this['stick3']['pos']['y']-0x2*this['stick3']['size']['y'],{
'main':this,'parentEntity':this['stick3'],'zIndex':this['stick3']['zIndex']+0x2,'target':this['targetAnim']
});
break;
case 0x8:ig['game']['stage']=0x8;
ig['game']['totalTarget']=this['totalTargetStage'][0x8];
ig['game']['totalAxe']=this['totalAxeStage'][0x8];
this['stick']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x6-0x14,ig['system']['height']/0x2,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x6,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0x10e,'max':0x186
},'speedMove':{
'x':0x0,'y':this['speedTarget']
},'vertices':[]
});
this['stickBase']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x6-0x14,ig['system']['height']/0x2,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x4,'vertices':[{
'x':-0x8,'y':-0x50
},{
'x':0x8,'y':-0x50
},{
'x':0x8,'y':0x4f
},{
'x':-0x8,'y':0x4f
}]
});
this['target']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-(this['stick']['size']['y']-0x1b),this['stick']['pos']['y']-0x2*this['stick']['size']['y'],{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':this['targetZonk']
});
this['stick2']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x3+0x32,ig['system']['height']/0x2+0x64,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x6,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0x10e,'max':0x186
},'speedMove':{
'x':0x0,'y':this['speedTarget']
},'vertices':[]
});
this['stickBase2']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x3+0x32,ig['system']['height']/0x2+0x64,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x4,'vertices':[{
'x':-0x8,'y':-0x50
},{
'x':0x8,'y':-0x50
},{
'x':0x8,'y':0x4f
},{
'x':-0x8,'y':0x4f
}]
});
this['target2']=ig['game']['spawnEntity'](EntityTarget,this['stick2']['pos']['x']-(0x2*this['stick2']['size']['y']+0x1e),this['stick2']['pos']['y']-0x2*this['stick2']['size']['y'],{
'main':this,'parentEntity':this['stick2'],'zIndex':this['stick2']['zIndex']+0x2,'target':this['targetAnim']
});
this['stick3']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0x64,ig['system']['height']/0x2,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x6,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0x10e,'max':0x186
},'speedMove':{
'x':0x0,'y':this['speedTarget']
},'vertices':[]
});
this['stickBase3']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0x64,ig['system']['height']/0x2,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x4,'vertices':[{
'x':-0x8,'y':-0x50
},{
'x':0x8,'y':-0x50
},{
'x':0x8,'y':0x4f
},{
'x':-0x8,'y':0x4f
}]
});
this['target3']=ig['game']['spawnEntity'](EntityTarget,this['stick3']['pos']['x']-(0x3*this['stick3']['size']['y']+0x49),this['stick3']['pos']['y']-0x2*this['stick3']['size']['y'],{
'main':this,'parentEntity':this['stick3'],'zIndex':this['stick3']['zIndex']+0x2,'target':this['targetZonk']
});
this['stick4']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0x12c,ig['system']['height']/0x2+0x64,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x6,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0x10e,'max':0x186
},'speedMove':{
'x':0x0,'y':this['speedTarget']
},'vertices':[]
});
this['stickBase4']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0x12c,ig['system']['height']/0x2+0x64,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x4,'vertices':[{
'x':-0x8,'y':-0x50
},{
'x':0x8,'y':-0x50
},{
'x':0x8,'y':0x4f
},{
'x':-0x8,'y':0x4f
}]
});
this['target4']=ig['game']['spawnEntity'](EntityTarget,this['stick4']['pos']['x']-(0x5*this['stick4']['size']['y']-0x41),this['stick4']['pos']['y']-0x2*this['stick4']['size']['y'],{
'main':this,'parentEntity':this['stick4'],'zIndex':this['stick4']['zIndex']+0x2,'target':this['targetAnim']
});
break;
case 0x9:ig['game']['stage']=0x9;
ig['game']['totalTarget']=this['totalTargetStage'][0x9];
ig['game']['totalAxe']=this['totalAxeStage'][0x9];
this['stick']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x6-0x14,ig['system']['height']/0x3+0x1e,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x7,'moving':!0x0,'movingX':!0x0,'distance':{
'min':0x64,'max':0xc8
},'speedMove':{
'x':this['speedTarget'],'y':0x0
},'vertices':[]
});
this['stickBase']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x6-0x14,ig['system']['height']/0x3+0x1e,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x5,'vertices':[{
'x':-0x50,'y':-0x8
},{
'x':0x4f,'y':-0x8
},{
'x':0x4f,'y':0x8
},{
'x':-0x50,'y':0x8
}]
});
this['target']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-(this['stick']['size']['y']-0x1b),this['stick']['pos']['y']-(this['stick']['size']['y']+0x28),{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':this['targetAnim']
});
this['stick2']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x6-0x14,ig['system']['height']/0x2+0x96,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x7,'moving':!0x0,'movingX':!0x0,'distance':{
'min':0x5a,'max':0xdc
},'speedMove':{
'x':this['speedTarget'],'y':0x0
},'vertices':[]
});
this['stickBase2']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x6-0x14,ig['system']['height']/0x2+0x96,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x5,'vertices':[{
'x':-0x50,'y':-0x8
},{
'x':0x4f,'y':-0x8
},{
'x':0x4f,'y':0x8
},{
'x':-0x50,'y':0x8
}]
});
this['target2']=ig['game']['spawnEntity'](EntityTarget,this['stick2']['pos']['x']-(this['stick2']['size']['y']-0x1b),this['stick2']['pos']['y']-(0x2*this['stick2']['size']['y']+0x4b),{
'main':this,'parentEntity':this['stick2'],'zIndex':this['stick2']['zIndex']+0x2,'target':this['targetAnim']
});
this['stick3']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2,ig['system']['height']/0x2+0x96,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x7,'moving':!0x0,'movingX':!0x0,'distance':{
'min':0x12c,'max':0x1ae
},'speedMove':{
'x':this['speedTarget'],'y':0x0
},'vertices':[]
});
this['stickBase3']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2,ig['system']['height']/0x2+0x96,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x5,'vertices':[{
'x':-0x50,'y':-0x8
},{
'x':0x4f,'y':-0x8
},{
'x':0x4f,'y':0x8
},{
'x':-0x50,'y':0x8
}]
});
this['target3']=ig['game']['spawnEntity'](EntityTarget,this['stick3']['pos']['x']-(this['stick3']['size']['y']+0xc8),this['stick3']['pos']['y']-(0x2*this['stick3']['size']['y']+0x4b),{
'main':this,'parentEntity':this['stick3'],'zIndex':this['stick3']['zIndex']+0x2,'target':this['targetAnim']
});
this['stick4']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2,ig['system']['height']/0x3+0x1e,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x7,'moving':!0x0,'movingX':!0x0,'distance':{
'min':0x122,'max':0x1ae
},'speedMove':{
'x':this['speedTarget'],'y':0x0
},'vertices':[]
});
this['stickBase4']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2,ig['system']['height']/0x3+0x1e,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x5,'vertices':[{
'x':-0x50,'y':-0x8
},{
'x':0x4f,'y':-0x8
},{
'x':0x4f,'y':0x8
},{
'x':-0x50,'y':0x8
}]
});
this['target4']=ig['game']['spawnEntity'](EntityTarget,this['stick4']['pos']['x']-(this['stick4']['size']['y']+0xc8),this['stick4']['pos']['y']-(this['stick4']['size']['y']+0x2d),{
'main':this,'parentEntity':this['stick4'],'zIndex':this['stick4']['zIndex']+0x2,'target':this['targetZonk']
});
this['stick5']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0x14a,ig['system']['height']/0x2+0x96,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x7,'moving':!0x0,'movingX':!0x0,'distance':{
'min':0x2bc,'max':0x352
},'speedMove':{
'x':this['speedTarget'],'y':0x0
},'vertices':[]
});
this['stickBase5']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0x14a,ig['system']['height']/0x2+0x96,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x5,'vertices':[{
'x':-0x50,'y':-0x8
},{
'x':0x4f,'y':-0x8
},{
'x':0x4f,'y':0x8
},{
'x':-0x50,'y':0x8
}]
});
this['target5']=ig['game']['spawnEntity'](EntityTarget,this['stick5']['pos']['x']-0x5*this['stick5']['size']['x'],this['stick5']['pos']['y']-(0x2*this['stick5']['size']['y']+0x4b),{
'main':this,'parentEntity':this['stick5'],'zIndex':this['stick5']['zIndex']+0x2,'target':this['targetZonk']
});
this['stick6']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0x14a,ig['system']['height']/0x3+0x1e,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x7,'moving':!0x0,'movingX':!0x0,'distance':{
'min':0x2c6,'max':0x352
},'speedMove':{
'x':this['speedTarget'],'y':0x0
},'vertices':[]
});
this['stickBase6']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0x14a,ig['system']['height']/0x3+0x1e,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x5,'vertices':[{
'x':-0x50,'y':-0x8
},{
'x':0x4f,'y':-0x8
},{
'x':0x4f,'y':0x8
},{
'x':-0x50,'y':0x8
}]
});
this['target6']=ig['game']['spawnEntity'](EntityTarget,this['stick6']['pos']['x']-0x5*this['stick6']['size']['x'],this['stick6']['pos']['y']-(this['stick6']['size']['y']+0x2d),{
'main':this,'parentEntity':this['stick6'],'zIndex':this['stick6']['zIndex']+0x2,'target':this['targetAnim']
});
break;
case 0xa:ig['game']['stage']=0xa;
ig['game']['totalTarget']=this['totalTargetStage'][0xa];
ig['game']['totalAxe']=this['totalAxeStage'][0xa];
this['stick2']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x3,ig['system']['height']/0x2+0x73,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x3,'moving':!0x1,'vertices':[{
'x':-0x10,'y':-0x9f
},{
'x':0xf,'y':-0x9f
},{
'x':0xf,'y':0x9e
},{
'x':-0x10,'y':0x9e
}]
});
this['target2']=ig['game']['spawnEntity'](EntityTarget,this['stick2']['pos']['x']-(this['stick2']['size']['y']/0x2+0xa3),this['stick2']['pos']['y']-1.8*this['stick2']['size']['y'],{
'main':this,'parentEntity':this['stick2'],'zIndex':this['stick2']['zIndex']+0x2,'target':this['targetAnim'],'id':0x1
});
this['stick3']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2,ig['system']['height']/0x2+0x73,{
'main':this,'zIndex':this['zIndex']+0x2,'stick':0x3,'moving':!0x1,'vertices':[{
'x':-0x10,'y':-0x9f
},{
'x':0xf,'y':-0x9f
},{
'x':0xf,'y':0x9e
},{
'x':-0x10,'y':0x9e
}]
});
this['target3']=ig['game']['spawnEntity'](EntityTarget,this['stick3']['pos']['x']-(this['stick3']['size']['y']+0xa0),this['stick3']['pos']['y']-1.7*this['stick3']['size']['y'],{
'main':this,'parentEntity':this['stick3'],'zIndex':this['stick3']['zIndex']+0x2,'target':this['targetZonk'],'id':0x2
});
this['stick4']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0xa0,ig['system']['height']/0x2+0x9b,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x3,'moving':!0x1,'vertices':[{
'x':-0x10,'y':-0x9f
},{
'x':0xf,'y':-0x9f
},{
'x':0xf,'y':0x9e
},{
'x':-0x10,'y':0x9e
}]
});
this['target4']=ig['game']['spawnEntity'](EntityTarget,this['stick4']['pos']['x']-(this['stick4']['size']['y']+this['stick4']['size']['y']+0x5),this['stick4']['pos']['y']-1.8*this['stick4']['size']['y'],{
'main':this,'parentEntity':this['stick4'],'zIndex':this['stick4']['zIndex']+0x2,'target':this['targetAnim'],'id':0x3
});
break;
case 0xb:ig['game']['stage']=0xb;
ig['game']['totalTarget']=this['totalTargetStage'][0xb];
ig['game']['totalAxe']=this['totalAxeStage'][0xb];
this['stick']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0x14,ig['system']['height']/0x2+0x64,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0xa,'toAngle':0x1,'moving':!0x0,'movingX':!0x0,'distance':{
'min':0xc8,'max':0x2bc
},'speedMove':{
'x':this['speedTarget'],'y':0x0
},'vertices':[]
});
this['target']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-(0x2*this['stick']['size']['x']-0x96),this['stick']['pos']['y']-(this['stick']['size']['x']-0x82),{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':0x6
});
this['target2']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-0x2*this['stick']['size']['x'],this['stick']['pos']['y']-(this['stick']['size']['x']+0x32),{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':this['targetAnim']
});
this['target3']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-(0x2*this['stick']['size']['x']-0x96),this['stick']['pos']['y']-(this['stick']['size']['x']+0xc8),{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':this['targetAnim']
});
this['target4']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-this['stick']['size']['x'],this['stick']['pos']['y']-(this['stick']['size']['x']+0x32),{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':this['targetAnim']
});
break;
case 0xc:ig['game']['stage']=0x2;
ig['game']['totalTarget']=this['totalTargetStage'][0xc];
ig['game']['totalAxe']=this['totalAxeStage'][0xc];
this['stick']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0x14,ig['system']['height']/0x2+0x64,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x1,'toAngle':0x1,'moving':!0x0,'movingX':!0x0,'distance':{
'min':0xc8,'max':0x12c
},'speedMove':{
'x':this['speedTarget'],'y':0x0
},'vertices':[{
'x':-0x9a,'y':-0x10
},{
'x':0x9b,'y':-0xd
},{
'x':0x9f,'y':0x0
},{
'x':0x99,'y':0xf
},{
'x':-0x99,'y':0xf
},{
'x':-0x9f,'y':0x2
}]
});
this['target']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-(0x2*this['stick']['size']['x']-0x1e),this['stick']['pos']['y']-(this['stick']['size']['x']+0x32),{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':0x6
});
this['target2']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-this['stick']['size']['x'],this['stick']['pos']['y']-(this['stick']['size']['x']+0x32),{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':this['targetAnim']
});
this['stick2']=ig['game']['spawnEntity'](EntityStick,ig['system']['width'],ig['system']['height']/0x2+0x96,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x3,'toAngle':0x1,'moving':!0x0,'movingX':!0x0,'distance':{
'min':0x258,'max':0x320
},'speedMove':{
'x':this['speedTarget'],'y':0x0
},'vertices':[{
'x':-0x10,'y':-0x9f
},{
'x':0xf,'y':-0x9f
},{
'x':0xf,'y':0x9e
},{
'x':-0x10,'y':0x9e
}]
});
this['target3']=ig['game']['spawnEntity'](EntityTarget,this['stick2']['pos']['x']-(0x2*this['stick']['size']['x']+0x14a),this['stick2']['pos']['y']-(this['stick']['size']['x']+0x10e),{
'main':this,'parentEntity':this['stick2'],'zIndex':this['stick2']['zIndex']+0x3,'target':this['targetAnim']
});
this['target4']=ig['game']['spawnEntity'](EntityTarget,this['stick2']['pos']['x']-(0x2*this['stick']['size']['x']+0x14a),this['stick2']['pos']['y']-(this['stick2']['size']['x']+0x10e),{
'main':this,'parentEntity':this['stick2'],'zIndex':this['stick2']['zIndex']+0x3,'target':0x6
});
break;
case 0xd:ig['game']['stage']=0xd;
ig['game']['totalTarget']=this['totalTargetStage'][0xd];
ig['game']['totalAxe']=this['totalAxeStage'][0xd];
this['stick']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x3,ig['system']['height']/0x2+0x73,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x3,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0x190,'max':0x1f4
},'speedMove':{
'x':0x0,'y':this['speedTarget']
},'vertices':[{
'x':-0x10,'y':-0x9f
},{
'x':0xf,'y':-0x9f
},{
'x':0xf,'y':0x9e
},{
'x':-0x10,'y':0x9e
}]
});
this['target']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-(this['stick']['size']['y']/0x2+0xa3),this['stick']['pos']['y']-1.8*this['stick']['size']['y'],{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':this['targetAnim'],'id':0x1
});
this['stick2']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2,ig['system']['height']/0x2+0x73,{
'main':this,'zIndex':this['zIndex']+0x2,'stick':0x3,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0x190,'max':0x226
},'speedMove':{
'x':0x0,'y':this['speedTarget']
},'vertices':[{
'x':-0x10,'y':-0x9f
},{
'x':0xf,'y':-0x9f
},{
'x':0xf,'y':0x9e
},{
'x':-0x10,'y':0x9e
}]
});
this['target2']=ig['game']['spawnEntity'](EntityTarget,this['stick2']['pos']['x']-(this['stick2']['size']['y']+0xa0),this['stick2']['pos']['y']-1.7*this['stick2']['size']['y'],{
'main':this,'parentEntity':this['stick2'],'zIndex':this['stick2']['zIndex']+0x2,'target':this['targetZonk'],'id':0x2
});
this['stick3']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0xa0,ig['system']['height']/0x2+0x9b,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x3,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0x190,'max':0x1e0
},'speedMove':{
'x':0x0,'y':this['speedTarget']
},'vertices':[{
'x':-0x10,'y':-0x9f
},{
'x':0xf,'y':-0x9f
},{
'x':0xf,'y':0x9e
},{
'x':-0x10,'y':0x9e
}]
});
this['target3']=ig['game']['spawnEntity'](EntityTarget,this['stick3']['pos']['x']-(this['stick3']['size']['y']+this['stick3']['size']['y']+0x5),this['stick3']['pos']['y']-1.8*this['stick3']['size']['y'],{
'main':this,'parentEntity':this['stick3'],'zIndex':this['stick3']['zIndex']+0x2,'target':this['targetAnim'],'id':0x3
});
break;
case 0xe:ig['game']['stage']=0xe,ig['game']['totalTarget']=this['totalTargetStage'][0xe],ig['game']['totalAxe']=this['totalAxeStage'][0xe],this['stick1']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x6,ig['system']['height']/0x2+0x73,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x3,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0x190,'max':0x244
},'speedMove':{
'x':0x0,'y':this['speedTarget']
},'vertices':[{
'x':-0x10,'y':-0x9f
},{
'x':0xf,'y':-0x9f
},{
'x':0xf,'y':0x9e
},{
'x':-0x10,'y':0x9e
}]
}),this['target1']=ig['game']['spawnEntity'](EntityTarget,this['stick1']['pos']['x']-this['stick1']['size']['y']/0x2,this['stick1']['pos']['y']-1.8*this['stick1']['size']['y'],{
'main':this,'parentEntity':this['stick1'],'zIndex':this['stick1']['zIndex']+0x2,'target':this['targetAnim'],'id':0x0
}),this['stick2']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x3,ig['system']['height']/0x2+0x78,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x3,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0x190,'max':0x226
},'speedMove':{
'x':0x0,'y':this['speedTarget']
},'vertices':[{
'x':-0x10,'y':-0x9f
},{
'x':0xf,'y':-0x9f
},{
'x':0xf,'y':0x9e
},{
'x':-0x10,'y':0x9e
}]
}),this['target2']=ig['game']['spawnEntity'](EntityTarget,this['stick2']['pos']['x']-(this['stick2']['size']['y']/0x2+0xa0),this['stick2']['pos']['y']-1.6*this['stick2']['size']['y'],{
'main':this,'parentEntity':this['stick2'],'zIndex':this['stick2']['zIndex']+0x2,'target':this['targetAnim'],'id':0x1
}),this['stick3']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2,ig['system']['height']/0x2+0x73,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x3,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0x190,'max':0x1f4
},'speedMove':{
'x':0x0,'y':this['speedTarget']
},'vertices':[{
'x':-0x10,'y':-0x9f
},{
'x':0xf,'y':-0x9f
},{
'x':0xf,'y':0x9e
},{
'x':-0x10,'y':0x9e
}]
}),this['target3']=ig['game']['spawnEntity'](EntityTarget,this['stick3']['pos']['x']-(this['stick3']['size']['y']+0xa0),this['stick3']['pos']['y']-1.8*this['stick3']['size']['y'],{
'main':this,'parentEntity':this['stick3'],'zIndex':this['stick3']['zIndex']+0x2,'target':this['targetZonk'],'id':0x2
}),this['stick4']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0x96,ig['system']['height']/0x2+0x9b,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x3,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0x190,'max':0x1c2
},'speedMove':{
'x':0x0,'y':this['speedTarget']
},'vertices':[{
'x':-0x10,'y':-0x9f
},{
'x':0xf,'y':-0x9f
},{
'x':0xf,'y':0x9e
},{
'x':-0x10,'y':0x9e
}]
}),this['target4']=ig['game']['spawnEntity'](EntityTarget,this['stick4']['pos']['x']-(this['stick4']['size']['y']+this['stick4']['size']['y']-0x8),this['stick4']['pos']['y']-1.8*this['stick4']['size']['y'],{
'main':this,'parentEntity':this['stick4'],'zIndex':this['stick4']['zIndex']+0x2,'target':this['targetAnim'],'id':0x3
}),this['stick5']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0x136,ig['system']['height']/0x2+0x73,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x3,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0x190,'max':0x1e0
},'speedMove':{
'x':0x0,'y':this['speedTarget']
},'vertices':[{
'x':-0x10,'y':-0x9f
},{
'x':0xf,'y':-0x9f
},{
'x':0xf,'y':0x9e
},{
'x':-0x10,'y':0x9e
}]
}),this['target5']=ig['game']['spawnEntity'](EntityTarget,this['stick1']['pos']['x']-this['stick1']['size']['y']/0x2,this['stick5']['pos']['y']-1.8*this['stick5']['size']['y'],{
'main':this,'parentEntity':this['stick5'],'zIndex':this['stick5']['zIndex']+0x2,'target':this['targetZonk'],'id':0x4
});

}this['lengthTarget']=ig['game']['getEntitiesByType']('EntityTarget')['length'];
ig['game']['targetLength']=this['lengthTarget'];
switch(ig['game']['totalAxe']){
case 0x2:this['plusxx']=ig['system']['width']/2.3-0x14;
break;
case 0x3:this['plusxx']=ig['system']['width']/2.5-0xa;
break;
case 0x4:this['plusxx']=ig['system']['width']/2.5-0x14;
break;
case 0x5:this['plusxx']=ig['system']['width']/2.7-0x14;
break;
case 0x6:this['plusxx']=ig['system']['width']/2.9-0x14;
break;
case 0x7:this['plusxx']=ig['system']['width']/3.1-0x14;
break;
case 0x8:this['plusxx']=ig['system']['width']/3.3-0x14;
break;
case 0x9:this['plusxx']=ig['system']['width']/3.5-0x1e;
break;
case 0xa:this['plusxx']=ig['system']['width']/3.5-0x14;

}
},'checkBossStage':function(){
ig['game']['pausing']=!0x0;
ig['soundHandler']['muteBGM'](!0x0);
this['bossTransition']||(this['bossTransition']=ig['game']['spawnEntity'](EntityBossTransition,0x0,0x0,{
'main':this,'zIndex':this['zIndex']+0x5
}));
switch(this['currentBossStage']){
case 0x0:ig['game']['stage']=0xb;
ig['game']['totalTarget']=0x1;
this['stick']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2,ig['system']['height']/0x2+0x32,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x7,'toAngle':0x1,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0xc8,'max':0x1d6
},'speedMove':{
'x':0x0,'y':this['speedTarget']+0x4
},'vertices':[]
});
this['target']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-0x3*this['stick']['size']['x'],this['stick']['pos']['y']-0x2*this['stick']['size']['x'],{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':0x5,'life':this['bossLife'],'vertices':this['bossVertices']
});
break;
case 0x1:ig['game']['stage']=0xb;
ig['game']['totalTarget']=0x1;
this['stick']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0x14,ig['system']['height']/0x2+0x64,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x9,'toAngle':0x1,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0x12c,'max':0x190
},'speedMove':{
'x':0x0,'y':this['speedTarget']+0x4
},'vertices':[]
});
this['target']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-(0x2*this['stick']['size']['x']-0x1e),this['stick']['pos']['y']-(this['stick']['size']['x']+0x32),{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':0x5,'life':this['bossLife'],'vertices':this['bossVertices']
});
break;
case 0x2:ig['game']['stage']=0xb;
ig['game']['totalTarget']=0x1;
this['stick']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2,ig['system']['height']/0x2+0x32,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x7,'moving':!0x0,'movingX':!0x0,'toAngle':0x1,'distance':{
'min':0x64,'max':0x320
},'speedMove':{
'x':this['speedTarget']+0x4,'y':this['speedTarget']+0x4
},'vertices':[{
'x':-0x50,'y':-0x8
},{
'x':0x4f,'y':-0x8
},{
'x':0x4f,'y':0x8
},{
'x':-0x50,'y':0x8
}]
});
this['target']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-0x3*this['stick']['size']['x'],this['stick']['pos']['y']-0x2*this['stick']['size']['x'],{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':0x5,'life':this['bossLife'],'vertices':this['bossVertices']
});
break;
case 0x3:ig['game']['stage']=0xb;
ig['game']['totalTarget']=0x1;
this['stick']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2,ig['system']['height']/0x2+0x32,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x7,'toAngle':0x1,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0xc8,'max':0x1d6
},'speedMove':{
'x':0x0,'y':this['speedTarget']+0x4
},'vertices':[]
});
this['target']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-0x3*this['stick']['size']['x'],this['stick']['pos']['y']-0x2*this['stick']['size']['x'],{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':0x9,'life':this['bossLife'],'vertices':this['bossVertices']
});
break;
case 0x4:ig['game']['stage']=0xb;
ig['game']['totalTarget']=0x1;
this['stick']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0x14,ig['system']['height']/0x2+0x64,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x9,'toAngle':0x1,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0x12c,'max':0x190
},'speedMove':{
'x':0x0,'y':this['speedTarget']+0x4
},'vertices':[]
});
this['target']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-(0x2*this['stick']['size']['x']-0x1e),this['stick']['pos']['y']-(this['stick']['size']['x']+0x32),{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':0x9,'life':this['bossLife'],'vertices':this['bossVertices']
});
break;
case 0x5:ig['game']['stage']=0xb;
ig['game']['totalTarget']=0x1;
this['stick']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2,ig['system']['height']/0x2+0x32,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x7,'moving':!0x0,'movingX':!0x0,'toAngle':0x1,'distance':{
'min':0x64,'max':0x320
},'speedMove':{
'x':this['speedTarget']+0x4,'y':this['speedTarget']+0x4
},'vertices':[{
'x':-0x50,'y':-0x8
},{
'x':0x4f,'y':-0x8
},{
'x':0x4f,'y':0x8
},{
'x':-0x50,'y':0x8
}]
});
this['target']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-0x3*this['stick']['size']['x'],this['stick']['pos']['y']-0x2*this['stick']['size']['x'],{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':0x9,'life':this['bossLife'],'vertices':this['bossVertices']
});
break;
case 0x6:ig['game']['stage']=0xb;
ig['game']['totalTarget']=0x1;
this['stick']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2,ig['system']['height']/0x2+0x32,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x7,'toAngle':0x1,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0xc8,'max':0x1d6
},'speedMove':{
'x':0x0,'y':this['speedTarget']+0x4
},'vertices':[]
});
this['target']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-0x3*this['stick']['size']['x'],this['stick']['pos']['y']-0x2*this['stick']['size']['x'],{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':0xa,'life':this['bossLife'],'vertices':this['bossVertices']
});
break;
case 0x7:ig['game']['stage']=0xb;
ig['game']['totalTarget']=0x1;
this['stick']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2+0x14,ig['system']['height']/0x2+0x64,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x9,'toAngle':0x1,'moving':!0x0,'movingY':!0x0,'distance':{
'min':0x12c,'max':0x190
},'speedMove':{
'x':0x0,'y':this['speedTarget']+0x4
},'vertices':[]
});
this['target']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-(0x2*this['stick']['size']['x']-0x1e),this['stick']['pos']['y']-(this['stick']['size']['x']+0x32),{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':0xa,'life':this['bossLife'],'vertices':this['bossVertices']
});
break;
case 0x8:ig['game']['stage']=0xb,ig['game']['totalTarget']=0x1,this['stick']=ig['game']['spawnEntity'](EntityStick,ig['system']['width']/0x2,ig['system']['height']/0x2+0x32,{
'main':this,'zIndex':this['zIndex']+0x1,'stick':0x7,'moving':!0x0,'movingX':!0x0,'toAngle':0x1,'distance':{
'min':0x64,'max':0x320
},'speedMove':{
'x':this['speedTarget']+0x4,'y':this['speedTarget']+0x4
},'vertices':[{
'x':-0x50,'y':-0x8
},{
'x':0x4f,'y':-0x8
},{
'x':0x4f,'y':0x8
},{
'x':-0x50,'y':0x8
}]
}),this['target']=ig['game']['spawnEntity'](EntityTarget,this['stick']['pos']['x']-0x3*this['stick']['size']['x'],this['stick']['pos']['y']-0x2*this['stick']['size']['x'],{
'main':this,'parentEntity':this['stick'],'zIndex':this['stick']['zIndex']+0x2,'target':0xa,'life':this['bossLife'],'vertices':this['bossVertices']
});

}
},'killing':function(){
var _0x448ca8=ig['game']['getEntitiesByType']('EntityTarget'),_0x419dcc=ig['game']['getEntitiesByType']('EntityStick'),_0x9d848b=ig['game']['getEntitiesByType']('EntityAxe'),_0x2dd59b=ig['game']['getEntitiesByType']('EntityAxeFinish'),_0x1dcc23=ig['game']['getEntitiesByType']('EntityAxeStick'),_0x50ff64=ig['game']['getEntitiesByType']('EntityCrack'),_0x27bcac=ig['game']['getEntitiesByType']('EntityPieces');
if(_0x448ca8)for(var _0x270817=0x0;
_0x270817<_0x448ca8['length'];
_0x270817++)_0x448ca8[_0x270817]['kill']();
if(_0x419dcc)for(_0x270817=0x0;
_0x270817<_0x419dcc['length'];
_0x270817++)_0x419dcc[_0x270817]['kill']();
if(_0x9d848b)for(_0x270817=0x0;
_0x270817<_0x9d848b['length'];
_0x270817++)_0x9d848b[_0x270817]['kill']();
if(_0x2dd59b)for(_0x270817=0x0;
_0x270817<_0x2dd59b['length'];
_0x270817++)_0x2dd59b[_0x270817]['kill']();
if(_0x1dcc23)for(_0x270817=0x0;
_0x270817<_0x1dcc23['length'];
_0x270817++)_0x1dcc23[_0x270817]['kill']();
if(_0x50ff64)for(_0x270817=0x0;
_0x270817<_0x50ff64['length'];
_0x270817++)_0x50ff64[_0x270817]['kill']();
if(_0x27bcac)for(_0x270817=0x0;
_0x270817<_0x27bcac['length'];
_0x270817++)_0x27bcac[_0x270817]['kill']();

},'drawDefeat':function(){
ig['system']['context']['save']();
ig['system']['context']['font']='60px\x20cambridge';
ig['system']['context']['globalAlpha']=this['alphaNum'];
ig['system']['context']['lineWidth']=0x5;
ig['system']['context']['strokeStyle']='#612600';
ig['system']['context']['textAlign']='center';
ig['system']['context']['strokeText'](_STRINGS['Game']['Defeat'],ig['system']['width']/0x2,ig['system']['height']/0x2-0x3c);
ig['system']['context']['strokeText'](_STRINGS['Game']['LevelUp'],ig['system']['width']/0x2,ig['system']['height']/0x2+0xa);
ig['system']['context']['strokeText'](ig['game']['currentLevelAct'],ig['system']['width']/0x2,ig['system']['height']/0x2+0x50);
ig['system']['context']['restore']();
ig['system']['context']['save']();
ig['system']['context']['font']='60px\x20cambridge';
ig['system']['context']['globalAlpha']=this['alphaNum'];
ig['system']['context']['lineWidth']=0x5;
ig['system']['context']['strokeStyle']='#612600';
ig['system']['context']['textAlign']='center';
ig['system']['context']['strokeText'](_STRINGS['Game']['Defeat'],ig['system']['width']/0x2,ig['system']['height']/0x2-0x3c+0x3);
ig['system']['context']['strokeText'](_STRINGS['Game']['LevelUp'],ig['system']['width']/0x2,ig['system']['height']/0x2+0xd);
ig['system']['context']['strokeText'](ig['game']['currentLevelAct'],ig['system']['width']/0x2,ig['system']['height']/0x2+0x53);
ig['system']['context']['restore']();
ig['system']['context']['save']();
ig['system']['context']['font']='60px\x20cambridge';
ig['system']['context']['globalAlpha']=this['alphaNum'];
ig['system']['context']['fillStyle']='#f7c612';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game']['Defeat'],ig['system']['width']/0x2,ig['system']['height']/0x2-0x3c);
ig['system']['context']['fillText'](_STRINGS['Game']['LevelUp'],ig['system']['width']/0x2,ig['system']['height']/0x2+0xa);
ig['system']['context']['fillText'](ig['game']['currentLevelAct'],ig['system']['width']/0x2,ig['system']['height']/0x2+0x50);
ig['system']['context']['restore']();

},'tweenText':function(){
this['tween']({
'alphaNum':0x1
},0x1,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'loop':0x0,'onComplete':function(){

}['bind'](this)
})['start']();

},'draw':function(){
this['parent']();
ig['game']['bossBattle']?this['bg'][0x3]['draw'](0x0,0x0):this['bgCode']['draw'](0x0,0x0);
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
ig['system']['context']['save']();
ig['system']['context']['font']='40px\x20cambridge';
ig['system']['context']['lineWidth']=0x5;
ig['system']['context']['strokeStyle']='#1b3035';
ig['system']['context']['textAlign']='center';
ig['system']['context']['strokeText'](ig['game']['totalScore'],0x3c,0x32);
ig['system']['context']['restore']();
ig['system']['context']['save']();
ig['system']['context']['font']='40px\x20cambridge';
ig['system']['context']['fillStyle']='#2ed955';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](ig['game']['totalScore'],0x3c,0x32);
ig['system']['context']['restore']();
if(0xa>this['countLevel']){
this['borderLevelImg']['draw'](ig['system']['width']/0x4-0x49,0x0);
this['borderLevelImg']['draw'](ig['system']['width']/0x2+0xe6,0x0);
ig['system']['context']['save']();
ig['system']['context']['font']='30px\x20cambridge';
ig['system']['context']['lineWidth']=0x5;
ig['system']['context']['strokeStyle']='#1b3035';
ig['system']['context']['textAlign']='center';
ig['system']['context']['strokeText'](ig['game']['currentLevelAct'],ig['system']['width']/0x4-0x28,0x2d);
ig['system']['context']['strokeText'](ig['game']['currentLevelAct']+0x1,ig['system']['width']/0x2+0x106,0x2d);
ig['system']['context']['restore']();
ig['system']['context']['save']();
ig['system']['context']['font']='30px\x20cambridge';
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](ig['game']['currentLevelAct'],ig['system']['width']/0x4-0x28,0x2d);
ig['system']['context']['fillText'](ig['game']['currentLevelAct']+0x1,ig['system']['width']/0x2+0x106,0x2d);
ig['system']['context']['restore']();
for(var _0x3822ee=0x0,_0x5573d4=0x0,_0x2e99ec=0x0;
0xa>_0x2e99ec;
_0x2e99ec++)n=0x14+_0x3822ee,this['stagecountbaseImg']['draw'](ig['system']['width']/0x4-0x14+n,0xa),_0x3822ee+=0x2e;
if(0xa>this['countLevel'])for(_0x2e99ec=0x0;
_0x2e99ec<this['countLevel'];
_0x2e99ec++)n=0x14+_0x5573d4,this['stagecountImg']['draw'](ig['system']['width']/0x4-0x14+n,0xa),_0x5573d4+=0x2e;
for(var _0x5573d4=0x14,_0xf244df=0x0,_0x2e99ec=0x0;
_0x2e99ec<ig['game']['totalAxe'];
_0x2e99ec++)n=_0x5573d4+_0xf244df,this['axeImg']['draw'](this['plusxx']+n,ig['system']['height']/0x8),_0xf244df+=0x2e;

}else if(0xa==this['countLevel']){
_0x3822ee=ig['game']['getEntitiesByType']('EntityAxeStick');
this['totalHealth']=this['barHealth'];
_0x2e99ec=this['totalHealth']/(this['bossLife']/0xa);
ig['system']['context']['save']();
ig['system']['context']['font']='40px\x20cambridge';
ig['system']['context']['fillStyle']='#ffcccc';
ig['system']['context']['globalAlpha']=0x1;
ig['system']['context']['fillRect'](ig['system']['width']/2.8,0x14,0x12c,0x1e);
ig['system']['context']['restore']();
ig['system']['context']['save']();
ig['system']['context']['font']='40px\x20cambridge';
ig['system']['context']['fillStyle']='#ff0000';
ig['system']['context']['globalAlpha']=0x1;
this['target']['life']==this['bossLife']?ig['system']['context']['fillRect'](ig['system']['width']/2.8,0x14,0x12c,0x1e):this['target']['life']!=this['bossLife']&&!0x0==this['target']['onSAT']&&(this['n']=_0x3822ee['length'],this['totalHealth']-=_0x2e99ec*this['n'],ig['system']['context']['fillRect'](ig['system']['width']/2.8,0x14,this['totalHealth'],0x1e));
ig['system']['context']['restore']();
_0x5573d4=0x14;
for(_0x2e99ec=_0xf244df=0x0;
_0x2e99ec<ig['game']['totalAxe'];
_0x2e99ec++)n=_0x5573d4+_0xf244df,this['axeImg']['draw'](this['plusxxBoss']+n,ig['system']['height']/0x8),_0xf244df+=0x2e;
if(ig['game']['bossBattle']&&null==this['target']['life']){
this['drawDefeat']();
if(_0x3822ee)for(_0x2e99ec=0x0;
_0x2e99ec<_0x3822ee['length'];
_0x2e99ec++)_0x3822ee[_0x2e99ec]['kill']();
this['tweeningOne']||(this['tweenText'](),this['tweeningOne']=!0x0);
this['buttonContinue']||(this['buttonContinue']=ig['game']['spawnEntity'](EntityButtonContinueBoss,ig['system']['width']/2.5,ig['system']['height']/1.4,{
'main':this,'zIndex':this['zIndex']+0x3,'currentPlace':'game','onClicked':function(){
this['finishBoss']();

}['bind'](this)
}));
this['confetti']||(this['confetti']=ig['game']['spawnEntity'](EntityConfetti,0x0,0x0,{
'main':this
}));

}
}
}
});
EntityBgTarget=EntityButton['extend']({
'name':'bg-target','size':{
'x':0x3c0,'y':0x21c
},'offset':{
'x':0x0,'y':0x0
},'onBg':!0x1,'sfxButton':'throwSound','init':function(_0x332ea9,_0x167934,_0x11b377){
this['parent'](_0x332ea9,_0x167934,_0x11b377);

},'update':function(){
this['parent']();

},'clicked':function(){
if(!ig['game']['pausing']&&!ig['game']['gameOver']&&0x0!=ig['game']['totalTarget']){
var _0x43b67a=ig['game']['getEntitiesByType']('EntityAxe');
0x0<ig['game']['totalAxe']&&!ig['game']['gameOver']&&0x0==_0x43b67a['length']&&(this['spawnAxe'](),ig['game']['totalAxe']-=0x1);

}
},'spawnAxe':function(){
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
ig['game']['pointerX']=this['pointer']['getPoint']()['x'];
ig['game']['pointerY']=this['pointer']['getPoint']()['y']-0x14;
this['axe']=ig['game']['spawnEntity'](EntityAxe,ig['game']['pointerX'],ig['game']['pointerY'],{
'zIndex':this['zIndex']+0x4,'axe':0x0
});
ig['soundHandler']['sfxPlayer']['play'](this['sfxButton']);
ig['game']['sortEntitiesDeferred']();

},'draw':function(){
this['parent']();

}
});
EntityBossTransition=EntityPrimary['extend']({
'name':'boss-transition','size':{
'x':0x3c0,'y':0x21c
},'offset':{
'x':0x0,'y':0x0
},'onBg':!0x1,'alphaNum':0x0,'alphaString':0x0,'init':function(_0x2cc1fe,_0x638dd9,_0x10343d){
this['parent'](_0x2cc1fe,_0x638dd9,_0x10343d);
this['tweenBlack']();

},'update':function(){
this['parent']();

},'tweenBlack':function(){
this['tween']({
'alphaNum':0.7
},0.5,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'loop':0x0,'onComplete':function(){
this['tween']({
'alphaString':0x1
},0.1,{
'easing':ig['Tween']['Easing']['Exponential']['EaseIn'],'loop':0x0,'onComplete':function(){
this['tween']({

},0x1,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'loop':0x0,'onComplete':function(){
this['tween']({
'alphaNum':0x0,'alphaString':0x0
},0x1,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'loop':0x0,'onComplete':function(){
ig['game']['pausing']=!0x1;
this['main']['bossTransition']=!0x1;
this['kill']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

},'draw':function(){
this['parent']();
ig['system']['context']['save']();
ig['system']['context']['font']='40px\x20cambridge';
ig['system']['context']['fillStyle']='#000000\x20';
ig['system']['context']['globalAlpha']=this['alphaNum'];
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['system']['context']['restore']();
ig['system']['context']['save']();
ig['system']['context']['font']='100px\x20cambridge';
ig['system']['context']['globalAlpha']=this['alphaString'];
ig['system']['context']['lineWidth']=0xa;
ig['system']['context']['strokeStyle']='#1b3035';
ig['system']['context']['textAlign']='center';
ig['system']['context']['strokeText'](_STRINGS['Game']['BossBattle'],ig['system']['width']/0x2,ig['system']['height']/0x2);
ig['system']['context']['restore']();
ig['system']['context']['save']();
ig['system']['context']['font']='100px\x20cambridge';
ig['system']['context']['globalAlpha']=this['alphaString'];
ig['system']['context']['fillStyle']='#DB5555\x20';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game']['BossBattle'],ig['system']['width']/0x2,ig['system']['height']/0x2);
ig['system']['context']['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.fade-screen')['requires']('impact.entity','plugins.director')['defines'](function(){
EntityFadeScreen=ig['Entity']['extend']({
'size':{
'x':0x0,'y':0x0
},'zIndex':0x4b0,'name':'fade','init':function(_0x2a7837,_0x1dcc42,_0x52c0a0){
this['parent'](_0x2a7837,_0x1dcc42,_0x52c0a0);
this['alpha']=0x0;
ig['game']['fading']=this;

},'update':function(){
this['parent']();
this['fade']&&(this['alpha']+=0.05,0x1<=this['alpha']&&(this['fade']=!0x1,this['alpha']=0x0,ig['game']['animPlay']=!0x1,ig['game']['director']['loadLevel'](this['levelLoad'])));

},'callFade':function(_0x4e7058){
this['levelLoad']=_0x4e7058;
this['alpha']=0.01;
this['fade']=!0x0;
ig['game']['animPlay']=!0x0;

},'draw':function(){
this['parent']();
ig['system']['clear']('rgba(0,\x200,\x200,\x20'+this['alpha']+')');

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.game')['requires']('impact.image','game.entities.controller.game-controller','game.entities.pointer','game.entities.fade-screen')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x32,'y':0x32
},{
'type':'EntityFadeScreen','x':0x0,'y':0x0
}],'layer':[{
'name':'base','width':0x1e,'height':0x28,'linkWithCollision':!0x1,'visible':!0x0,'tilesetName':'','repeat':!0x1,'preRender':!0x1,'distance':'1','tilesize':0x10,'foreground':!0x1,'data':[[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0]]
}]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-play')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPlay=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'gameImg':new ig['AnimationSheet']('media/graphics/game/ui/btn-play.png',0x89,0x8e),'gameSmallImg':new ig['AnimationSheet']('media/graphics/game/ui/btn-play-small.png',0x89,0x8e),'size':{
'x':0x89,'y':0x8e
},'currentPlace':'','name':'button-play','init':function(_0x3dde03,_0x542dee,_0x3ab86e){
this['parent'](_0x3dde03,_0x542dee,_0x3ab86e);
this['anims']['idle']=new ig['Animation'](this['gameImg'],0x0,[0x0],!0x0);
this['anims']['click']=new ig['Animation'](this['gameSmallImg'],0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle'];

},'draw':function(){
this['parent']();

},'clicked':function(){
ig['game']['clickBtn']||(this['parent'](),ig['soundHandler']['sfxPlayer']['play'](this['sfxButton']),this['currentAnim']=this['anims']['click'],this['checkOverlapWithPointer'](),ig['game']['fading']['callFade'](0x2),ig['game']['clickBtn']=!0x0);

},'clicking':function(){
this['checkOverlapWithPointer']();

},'released':function(){
this['currentAnim']=this['anims']['idle'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-reset')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonReset=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'gameImg':new ig['AnimationSheet']('media/graphics/game/ui/btn-rectangle.png',0x7c,0x44),'gameSmallImg':new ig['AnimationSheet']('media/graphics/game/ui/btn-rectangle-small.png',0x7c,0x44),'size':{
'x':0x7c,'y':0x44
},'currentPlace':'','name':'button-reset','fontText':'16px\x20cambridge','init':function(_0x38ce01,_0x5e9666,_0x5d5196){
this['parent'](_0x38ce01,_0x5e9666,_0x5d5196);
this['anims']['idle']=new ig['Animation'](this['gameImg'],0x0,[0x0],!0x0);
this['anims']['click']=new ig['Animation'](this['gameSmallImg'],0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle'];

},'draw':function(){
this['parent']();
ig['system']['context']['save']();
ig['system']['context']['font']=this['fontText'];
ig['system']['context']['globalAlpha']=0x1;
ig['system']['context']['lineWidth']=0x5;
ig['system']['context']['strokeStyle']='#612600';
ig['system']['context']['textAlign']='center';
ig['system']['context']['strokeText'](_STRINGS['Game']['Reset'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2);
ig['system']['context']['strokeText'](_STRINGS['Game']['Progress'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2+0x11);
ig['system']['context']['restore']();
ig['system']['context']['save']();
ig['system']['context']['font']=this['fontText'];
ig['system']['context']['globalAlpha']=0x1;
ig['system']['context']['fillStyle']='#f7c612';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game']['Reset'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2);
ig['system']['context']['fillText'](_STRINGS['Game']['Progress'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2+0x11);
ig['system']['context']['restore']();

},'clicked':function(){
ig['game']['clickBtn']||(this['parent'](),this['fontText']='14px\x20cambridge',this['currentAnim']=this['anims']['click'],this['checkOverlapWithPointer'](),this['resetProgress']());

},'clicking':function(){
this['checkOverlapWithPointer']();

},'released':function(){
this['currentAnim']=this['anims']['idle'];
this['fontText']='16px\x20cambridge';

},'resetProgress':function(){
ig['game']['currentLevelAct']=0x1;
ig['game']['totalScore']=0x0;
ig['game']['save']('level',ig['game']['currentLevelAct']);
ig['game']['save']('score',ig['game']['totalScore']);
this['kill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controller.menu-controller')['requires']('game.entities.settings.controller','game.entities.buttons.button-play','game.entities.buttons.button-settings','game.entities.buttons.button-more-games','game.entities.buttons.button-reset','game.entities.controller.popup-controller','game.entities.primary')['defines'](function(){
EntityMenuController=EntityController['extend']({
'name':'menu','bg':[new ig['Image']('media/graphics/game/bg1.jpg'),new ig['Image']('media/graphics/game/bg2.jpg'),new ig['Image']('media/graphics/game/bg3.jpg'),new ig['Image']('media/graphics/game/bg4.jpg')],'titleImg':new ig['Image']('media/graphics/game/ui/title.png'),'hideTimer':new ig['Timer'](0x1),'sfxBoss':'bossSound','doneTween':!0x1,'init':function(_0x4aab7c,_0x2712c1,_0x4f5b67){
this['parent'](_0x4aab7c,_0x2712c1,_0x4f5b67);
this['zIndex']=ig['game']['currentLayer']=ig['game']['layers']['Home'];
ig['game']['currentControl']='menu';
ig['game']['mainMenu']=this;
ig['game']['pausing']=!0x1;
ig['game']['clickBtn']=!0x1;
ig['game']['spawnPopup']=!0x1;
ig['game']['gameOver']=!0x1;
this['bgCode']=this['shuffleArray'](this['bg'])[0x0];
this['doneTween']=!0x1;
ig['global']['wm']||(this['logo']=ig['game']['spawnEntity'](EntityLogo,ig['system']['width']/0x2,-0xa0,{
'main':this,'zIndex':this['zIndex']+0x1,'currentPlace':'home'
}),ig['game']['spawnEntity'](ig['FullscreenButton'],0x5,0x5,{
'enterImage':new ig['Image']('media/graphics/game/ui/enter-fullscreen.png'),'exitImage':new ig['Image']('media/graphics/game/ui/exit-fullscreen.png')
}),this['tween']({

},0x1,{
'loop':0x0,'onComplete':function(){
this['doneTween']=!0x0;
0x1!=ig['game']['load']('level')&&(this['buttonReset']=ig['game']['spawnEntity'](EntityButtonReset,ig['system']['width']-0x8c,0xa,{
'main':this,'zIndex':this['zIndex']+0x1,'currentPlace':'home'
}));
_SETTINGS['MoreGames']['Enabled']?(this['buttonMoreGames']=ig['game']['spawnEntity'](EntityButtonMoreGames,ig['system']['width']/0x4+0x28,ig['system']['height']/0x2+0x78,{
'main':this,'zIndex':this['zIndex']+0x1,'currentPlace':'home'
}),this['buttonPlay']=ig['game']['spawnEntity'](EntityButtonPlay,ig['system']['width']/0x3+0x64,ig['system']['height']/0x2+0x6e,{
'main':this,'zIndex':this['zIndex']+0x1,'currentPlace':'home'
}),this['buttonSettings']=ig['game']['spawnEntity'](EntityButtonSettings,ig['system']['width']/0x2+0x64,ig['system']['height']/0x2+0x78,{
'main':this,'zIndex':this['zIndex']+0x1,'currentPlace':'home'
})):(this['buttonPlay']=ig['game']['spawnEntity'](EntityButtonPlay,ig['system']['width']/0x3+0x1e,ig['system']['height']/0x2+0x6e,{
'main':this,'zIndex':this['zIndex']+0x1,'currentPlace':'home'
}),this['buttonSettings']=ig['game']['spawnEntity'](EntityButtonSettings,ig['system']['width']/0x2+0x1e,ig['system']['height']/0x2+0x78,{
'main':this,'zIndex':this['zIndex']+0x1,'currentPlace':'home'
}));

}['bind'](this)
})['start']());
ig['soundHandler']['unmuteBGM'](!0x0);
ig['soundHandler']['sfxPlayer']['stop'](this['sfxBoss']);
ig['game']['sortEntitiesDeferred']();

},'ready':function(){

},'update':function(){
this['parent']();
this['buttonMoreGames']&&_SETTINGS['MoreGames']['Enabled']&&(ig['game']['spawnPopup']?this['buttonMoreGames']['hide']():this['buttonMoreGames']['show']());

},'drawLevel':function(){
ig['system']['context']['save']();
ig['system']['context']['font']='40px\x20cambridge';
ig['system']['context']['lineWidth']=0x5;
ig['system']['context']['strokeStyle']='#612600';
ig['system']['context']['textAlign']='center';
ig['system']['context']['strokeText'](_STRINGS['Game']['Level']+ig['game']['load']('level'),ig['system']['width']/0x2+0x7,ig['system']['height']/0x2+0x5f);
ig['system']['context']['restore']();
ig['system']['context']['save']();
ig['system']['context']['font']='40px\x20cambridge';
ig['system']['context']['fillStyle']='#f7c612';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game']['Level']+ig['game']['load']('level'),ig['system']['width']/0x2+0x7,ig['system']['height']/0x2+0x5f);
ig['system']['context']['restore']();

},'draw':function(){
this['parent']();
this['bgCode']['draw'](0x0,0x0);
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
!0x0==this['doneTween']&&this['drawLevel']();

}
});
EntityLogo=EntityPrimary['extend']({
'name':'logo','size':{
'x':0xa,'y':0xa
},'offset':{
'x':0xf7,'y':0xde
},'scale':{
'x':0x0,'y':0x0
},'logoImg':new ig['AnimationSheet']('media/graphics/game/ui/title.png',0x1ef,0x1bd),'currentPlace':'','init':function(_0x47601f,_0x376069,_0x5f277f){
this['parent'](_0x47601f,_0x376069,_0x5f277f);
this['anims']['idle']=new ig['Animation'](this['logoImg'],0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle'];
this['tweenLogo']();

},'update':function(){
this['parent']();
this['setScale'](this['scale']['x'],this['scale']['y']);

},'tweenLogo':function(){
this['tween']({
'scale':{
'x':0x1,'y':0x1
},'pos':{
'x':this['pos']['x'],'y':0xa0
}
},0.5,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'loop':0x0,'onComplete':function(){
ig['game']['logoDone']=!0x0;

}['bind'](this)
})['start']();

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.menu')['requires']('impact.image','game.entities.controller.menu-controller','game.entities.pointer','game.entities.fade-screen')['defines'](function(){
LevelMenu={
'entities':[{
'type':'EntityMenuController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x32,'y':0x32
},{
'type':'EntityFadeScreen','x':0x0,'y':0x0
}],'layer':[{
'name':'base','width':0x1e,'height':0x28,'linkWithCollision':!0x1,'visible':!0x0,'tilesetName':'','repeat':!0x1,'preRender':!0x1,'distance':'1','tilesize':0x10,'foreground':!0x1,'data':[[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0]]
}]
};

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.scale','plugins.fullscreen','plugins.data.vector','plugins.data.color-rgb','plugins.math.sat','plugins.collision','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.game','game.levels.menu')['defines'](function(){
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
'name':'MJS-axe-master','version':'1.0','frameworkVersion':'1.0.0','sessionData':{

},'io':null,'paused':![],'tweens':null,'layers':{
'Home':0x0,'Game':0x64,'Settings':0xc8,'Pause':0x12c,'GameEnd':0x190,'Submit':0x1f4
},'currentControl':null,'currentLevelAct':0x1,'previousLevelAct':0x1,'stage':0x0,'totalAxe':0x0,'totalScore':0x0,'pointerX':0x0,'pointerY':0x0,'comboCount':0x0,'musicVolume':0x1,'soundVolume':0x1,'combo':![],'endBoss':![],'bossBattle':![],'gameOver':![],'spawnPopup':![],'clickBtn':![],'axeDown':![],'init':function(){
this['tweens']=new ig['TweensHandler']();
this['sat']=new ig['SAT']();
this['collision']=new ig['Collision']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['initData']();
this['setLoadData']();
this['finalize']();

},'setLoadData':function(){
this['musicVolume']=ig['game']['load']('musicVol');
this['soundVolume']=ig['game']['load']('soundVol');
ig['soundHandler']['bgmPlayer']['volume'](this['musicVolume']);
ig['soundHandler']['sfxPlayer']['volume'](this['soundVolume']);
console['log']('music:'+this['musicVolume'],'sound:'+this['soundVolume']);

},'initData':function(){
return this['sessionData']={
'level':0x1,'score':0x0,'musicPos':0x280,'musicVol':this['musicVolume'],'soundPos':0x280,'soundVol':this['soundVolume']
};

},'valMin':function(_0x5306a3,_0x2704f0){
if(_0x5306a3<=_0x2704f0)return _0x2704f0;
else return _0x5306a3;

},'valMax':function(_0x55d826,_0x29038c){
if(_0x55d826>=_0x29038c)return _0x29038c;
else return _0x55d826;

},'valMinMax':function(_0x2c1d2e,_0x2795c3,_0x5f1b31){
return Math['min'](_0x5f1b31,Math['max'](_0x2795c3,_0x2c1d2e));

},'randomInt':function(_0x4e01a6,_0x4abc90){
return Math['floor'](Math['random']()*(_0x4abc90-_0x4e01a6+0x1))+_0x4e01a6;

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0xeddca5=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0xeddca5,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0xeddca5);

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

}catch(_0x249ec2){
console['log'](_0x249ec2);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
if(ig['ua']['mobile']){
this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGame]);

}else{
this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGame]);

}if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x217a05){
console['log'](_0x217a05);
console['log']('Loading\x20original\x20levels\x20...');
this['director']['loadLevel'](this['director']['currentLevel']);

}
}else{
this['director']['loadLevel'](this['director']['currentLevel']);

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

},'showOverlay':function(_0x37f494){
for(i=0x0;
i<_0x37f494['length'];
i++){
if($('#'+_0x37f494[i]))$('#'+_0x37f494[i])['show']();
if(document['getElementById'](_0x37f494[i]))document['getElementById'](_0x37f494[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x495e56){
for(i=0x0;
i<_0x495e56['length'];
i++){
if($('#'+_0x495e56[i]))$('#'+_0x495e56[i])['hide']();
if(document['getElementById'](_0x495e56[i]))document['getElementById'](_0x495e56[i])['style']['visibility']='hidden';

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
for(var _0x27c649=0x0;
_0x27c649<this['entities']['length'];
_0x27c649++){
if(this['entities'][_0x27c649]['ignorePause']){
this['entities'][_0x27c649]['update']();

}
}
},'checkWhilePaused':function(){
var _0x123fb2={

};
for(var _0x456888=0x0;
_0x456888<this['entities']['length'];
_0x456888++){
var _0x4a44f1=this['entities'][_0x456888];
if(_0x4a44f1['ignorePause']){
if(_0x4a44f1['type']==ig['Entity']['TYPE']['NONE']&&_0x4a44f1['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x4a44f1['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x31ac25={

},_0x52e29f=Math['floor'](_0x4a44f1['pos']['x']/this['cellSize']),_0x134119=Math['floor'](_0x4a44f1['pos']['y']/this['cellSize']),_0x494600=Math['floor']((_0x4a44f1['pos']['x']+_0x4a44f1['size']['x'])/this['cellSize'])+0x1,_0x5111b9=Math['floor']((_0x4a44f1['pos']['y']+_0x4a44f1['size']['y'])/this['cellSize'])+0x1;
for(var _0x3fff0d=_0x52e29f;
_0x3fff0d<_0x494600;
_0x3fff0d++){
for(var _0x2a5a41=_0x134119;
_0x2a5a41<_0x5111b9;
_0x2a5a41++){
if(!_0x123fb2[_0x3fff0d]){
_0x123fb2[_0x3fff0d]={

};
_0x123fb2[_0x3fff0d][_0x2a5a41]=[_0x4a44f1];

}else if(!_0x123fb2[_0x3fff0d][_0x2a5a41]){
_0x123fb2[_0x3fff0d][_0x2a5a41]=[_0x4a44f1];

}else{
var _0x37a0bf=_0x123fb2[_0x3fff0d][_0x2a5a41];
for(var _0x21c5e2=0x0;
_0x21c5e2<_0x37a0bf['length'];
_0x21c5e2++){
if(_0x4a44f1['touches'](_0x37a0bf[_0x21c5e2])&&!_0x31ac25[_0x37a0bf[_0x21c5e2]['id']]){
_0x31ac25[_0x37a0bf[_0x21c5e2]['id']]=!![];
ig['Entity']['checkPair'](_0x4a44f1,_0x37a0bf[_0x21c5e2]);

}
}_0x37a0bf['push'](_0x4a44f1);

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

},'clearCanvas':function(_0x58f7f7,_0x254b56,_0x8e7b1b){
var _0x1b5643=_0x58f7f7['canvas'];
_0x58f7f7['clearRect'](0x0,0x0,_0x254b56,_0x8e7b1b);
_0x1b5643['style']['display']='none';
_0x1b5643['offsetHeight'];
_0x1b5643['style']['display']='inherit';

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
},'debugCL':function(_0xa14774){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0xa14774);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0xa14774);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0xa14774);

}this['debugLine']++;

}console['log'](_0xa14774);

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
var _0x288930=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x288930,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x288930,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

}ig['soundHandler']=null;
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

