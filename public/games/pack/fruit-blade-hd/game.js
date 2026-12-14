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
},'Loading':{
'Loading':'LOADING'
},'Splash':{
'TapToStart':'TAP\x20TO\x20START'
},'Tutorial':[['Welcome,\x20young\x20grasshopper!\x20Let\x20me\x20show\x20you\x20the\x20fine\x20art\x20of\x20Fruit\x20Blade.'],['I\x20have\x20stopped\x20time\x20to\x20show\x20you\x20how\x20to\x20use\x20your\x20blade.\x20Swipe\x20over\x20the\x20apple\x20like\x20this.'],['That\x20was\x20a\x20good\x20cut!\x20To\x20advance\x20your\x20training,\x20you\x20must\x20also\x20learn\x20combos.'],['The\x20oranges\x20are\x20at\x20a\x20good\x20position\x20now.\x20Swipe\x20over\x20them\x20quickly\x20like\x20this.'],['Try\x20again!\x20You\x20need\x20to\x20slice\x20the\x20oranges\x20swiftly\x20in\x20a\x20single\x20motion!'],['Well\x20done!\x20Performing\x20combos\x20will\x20score\x20you\x20more\x20points\x20than\x20single\x20cuts!'],['Look,\x20its\x20a\x20bomb!\x20Try\x20not\x20to\x20cut\x20it\x20or\x20it\x20will\x20blow\x20up!'],['Your\x20objective\x20is\x20to\x20skillfully\x20cut\x20fruits\x20to\x20attain\x20the\x20highest\x20score.\x20Good\x20luck!']],'UI':{
'PAUSED':'PAUSED','OK':'OK','NO':'NO','OPTIONS':'OPTIONS','SOUND':'SOUND','MUSIC':'MUSIC','TUTORIAL':'TUTORIAL','BACK':'BACK','CONTINUE':'CONTINUE','END':'END','GAME\x20OVER':'GAME\x20OVER','FINAL\x20SCORE':'FINAL\x20SCORE:','BEST':'BEST:','NEW\x20BEST':'NEW\x20BEST!','PLAY\x20AGAIN':'PLAY\x20AGAIN','MAIN\x20MENU':'MAIN\x20MENU'
},'SpawnWaves':[{
'weight':0x1,'sameFruit':!0x1,'stages':[{
'nextStageTime':0x0,'action':'fruit','param':0x1
},{
'nextStageTime':0.3,'action':'fruit','param':0x1
},{
'nextStageTime':0.6,'action':'fruit','param':0x1
},{
'nextStageTime':1.2,'action':'fruit','param':0x1
},{
'nextStageTime':1.5,'action':'fruit','param':0x1
},{
'nextStageTime':1.8,'action':'fruit','param':0x1
}]
},{
'weight':0x1,'sameFruit':!0x1,'stages':[{
'nextStageTime':0x0,'action':'fruit','param':0x1
},{
'nextStageTime':0.2,'action':'fruit','param':0x1
},{
'nextStageTime':0.4,'action':'fruit','param':0x1
},{
'nextStageTime':0.6,'action':'fruit','param':0x1
},{
'nextStageTime':0.8,'action':'fruit','param':0x1
}]
},{
'weight':0x1,'sameFruit':!0x1,'stages':[{
'nextStageTime':0x0,'action':'fruit','param':0x1
},{
'nextStageTime':0.5,'action':'fruit','param':0x1
},{
'nextStageTime':0x1,'action':'fruit','param':0x1
},{
'nextStageTime':0x2,'action':'random','param':0x1
},{
'nextStageTime':2.5,'action':'bomb','param':0x1
},{
'nextStageTime':3.5,'action':'fruit','param':0x1
}]
},{
'weight':0x1,'sameFruit':!0x1,'stages':[{
'nextStageTime':0x0,'action':'fruit','param':0x1
},{
'nextStageTime':0.5,'action':'fruit','param':0x1
},{
'nextStageTime':0x1,'action':'bomb','param':0x1
},{
'nextStageTime':0x2,'action':'random','param':0x1
},{
'nextStageTime':2.5,'action':'fruit','param':0x1
},{
'nextStageTime':3.5,'action':'fruit','param':0x1
}]
},{
'weight':0x1,'sameFruit':!0x1,'stages':[{
'nextStageTime':0x0,'action':'random','param':0x1
},{
'nextStageTime':0.75,'action':'random','param':0x1
},{
'nextStageTime':1.5,'action':'random','param':0x1
},{
'nextStageTime':2.25,'action':'random','param':0x1
},{
'nextStageTime':0x3,'action':'random','param':0x1
},{
'nextStageTime':3.75,'action':'random','param':0x1
}]
},{
'weight':0x1,'sameFruit':!0x0,'stages':[{
'nextStageTime':0x0,'action':'fruit','param':0x1
},{
'nextStageTime':0.2,'action':'fruit','param':0x1
},{
'nextStageTime':0.4,'action':'random','param':0x1
},{
'nextStageTime':0.6,'action':'fruit','param':0x1
},{
'nextStageTime':0.8,'action':'fruit','param':0x1
}]
}]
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
'Enabled':!0x0,'Link':'http://google.com','LinkEnabled':!0x0,'Width':0xa6,'Height':0x3d
}
},'Branding':{
'Splash':{
'Enabled':!0x1
},'Logo':{
'Enabled':!0x1,'Link':'http://google.com','LinkEnabled':!0x0,'Width':0x118,'Height':0x22
}
},'MoreGames':{
'Enabled':!0x0,'Link':'https://example.invalid/game/links/mobile'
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
var _0x2f7300=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0xa3b414=_0x2f7300['MobileAdInGamePreroll'],_0x3b7661=_0xa3b414+_0x2f7300['MobileAdInGamePreroll2'],_0x2f7300=_0x3b7661+_0x2f7300['MobileAdInGamePreroll3'],_0x5b5334=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x5b5334);
_0x5b5334<=_0xa3b414?this['selectedOverlayName']='MobileAdInGamePreroll':_0x5b5334<=_0x3b7661?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x5b5334<=_0x2f7300&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x1bba9a){
var _0x570c50=_0x1bba9a,_0x4fc276=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x570c50+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x570c50--;
0x0>_0x570c50&&(clearInterval(_0x4fc276),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x27bad9=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x38feff=_0x27bad9['MobileAdInGameHeader'],_0x3da68d=_0x38feff+_0x27bad9['MobileAdInGameHeader2'],_0x27bad9=_0x3da68d+_0x27bad9['MobileAdInGameHeader3'],_0x261d53=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x261d53);
_0x261d53<=_0x38feff?this['selectedOverlayName']='MobileAdInGameHeader':_0x261d53<=_0x3da68d?this['selectedOverlayName']='MobileAdInGameHeader2':_0x261d53<=_0x27bad9&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x35fd57){
var _0x416f84=setInterval(function(){
_0x35fd57--;
0x0>_0x35fd57&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x416f84));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x333096=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x2c8afc=_0x333096['MobileAdInGameFooter'],_0x2224d6=_0x2c8afc+_0x333096['MobileAdInGameFooter2'],_0x333096=_0x2224d6+_0x333096['MobileAdInGameFooter3'],_0x23a82b=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x23a82b);
_0x23a82b<=_0x2c8afc?this['selectedOverlayName']='MobileAdInGameFooter':_0x23a82b<=_0x2224d6?this['selectedOverlayName']='MobileAdInGameFooter2':_0x23a82b<=_0x333096&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x237e3c){
var _0x28f6d5=setInterval(function(){
_0x237e3c--;
0x0>_0x237e3c&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x28f6d5));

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
var _0x57ad5d=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x11dbfb=_0x57ad5d['MobileAdInGameEnd'],_0x12f8e0=_0x11dbfb+_0x57ad5d['MobileAdInGameEnd2'],_0x57ad5d=_0x12f8e0+_0x57ad5d['MobileAdInGameEnd3'],_0x1e2d58=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x1e2d58);
_0x1e2d58<=_0x11dbfb?this['selectedOverlayName']='MobileAdInGameEnd':_0x1e2d58<=_0x12f8e0?this['selectedOverlayName']='MobileAdInGameEnd2':_0x1e2d58<=_0x57ad5d&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x37070f){
var _0x5c6c80=_0x37070f,_0x578a1c=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x5c6c80+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x5c6c80--;
0x0>_0x5c6c80&&(clearInterval(_0x578a1c),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x3d8642,_0x541aa8){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x3d8642['document']?_0x541aa8(_0x3d8642,!0x0):function(_0x5dde30){
if(!_0x5dde30['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x541aa8(_0x5dde30);

}:_0x541aa8(_0x3d8642);

}('undefined'!=typeof window?window:this,function(_0x403b27,_0x5693ec){
function _0x24dce4(_0x1deef3,_0x156eb7){
_0x156eb7=_0x156eb7||_0x4007c6;
var _0xa20934=_0x156eb7['createElement']('script');
_0xa20934['text']=_0x1deef3;
_0x156eb7['head']['appendChild'](_0xa20934)['parentNode']['removeChild'](_0xa20934);

}function _0x42939d(_0x3359b6){
var _0x28a8ff=!!_0x3359b6&&'length'in _0x3359b6&&_0x3359b6['length'],_0x2b7b74=_0x589dae['type'](_0x3359b6);
return'function'!==_0x2b7b74&&!_0x589dae['isWindow'](_0x3359b6)&&('array'===_0x2b7b74||0x0===_0x28a8ff||'number'==typeof _0x28a8ff&&0x0<_0x28a8ff&&_0x28a8ff-0x1 in _0x3359b6);

}function _0x465aac(_0x4ea16e,_0x4078ec){
return _0x4ea16e['nodeName']&&_0x4ea16e['nodeName']['toLowerCase']()===_0x4078ec['toLowerCase']();

}function _0x371a01(_0x294291,_0x4ab657,_0x23519b){
return _0x589dae['isFunction'](_0x4ab657)?_0x589dae['grep'](_0x294291,function(_0x5020ef,_0x1856e4){
return!!_0x4ab657['call'](_0x5020ef,_0x1856e4,_0x5020ef)!==_0x23519b;

}):_0x4ab657['nodeType']?_0x589dae['grep'](_0x294291,function(_0x2533d1){
return _0x2533d1===_0x4ab657!==_0x23519b;

}):'string'!=typeof _0x4ab657?_0x589dae['grep'](_0x294291,function(_0x15bb19){
return-0x1<_0x330f43['call'](_0x4ab657,_0x15bb19)!==_0x23519b;

}):_0x520a90['test'](_0x4ab657)?_0x589dae['filter'](_0x4ab657,_0x294291,_0x23519b):(_0x4ab657=_0x589dae['filter'](_0x4ab657,_0x294291),_0x589dae['grep'](_0x294291,function(_0x6493c1){
return-0x1<_0x330f43['call'](_0x4ab657,_0x6493c1)!==_0x23519b&&0x1===_0x6493c1['nodeType'];

}));

}function _0x26cd47(_0xd84f8f,_0x930331){
for(;
(_0xd84f8f=_0xd84f8f[_0x930331])&&0x1!==_0xd84f8f['nodeType'];
);
return _0xd84f8f;

}function _0x203dae(_0x23ccf8){
return _0x23ccf8;

}function _0x18df35(_0x8396f2){
throw _0x8396f2;

}function _0x57efb9(_0x222f65,_0x38281d,_0x5253b1,_0x4b2532){
var _0x108525;
try{
_0x222f65&&_0x589dae['isFunction'](_0x108525=_0x222f65['promise'])?_0x108525['call'](_0x222f65)['done'](_0x38281d)['fail'](_0x5253b1):_0x222f65&&_0x589dae['isFunction'](_0x108525=_0x222f65['then'])?_0x108525['call'](_0x222f65,_0x38281d,_0x5253b1):_0x38281d['apply'](void 0x0,[_0x222f65]['slice'](_0x4b2532));

}catch(_0x1defe1){
_0x5253b1['apply'](void 0x0,[_0x1defe1]);

}
}function _0x256fe9(){
_0x4007c6['removeEventListener']('DOMContentLoaded',_0x256fe9);
_0x403b27['removeEventListener']('load',_0x256fe9);
_0x589dae['ready']();

}function _0x4c54d7(){
this['expando']=_0x589dae['expando']+_0x4c54d7['uid']++;

}function _0x5af936(_0x5e6063,_0x16ee03,_0x1c35eb){
var _0x1905c5;
if(void 0x0===_0x1c35eb&&0x1===_0x5e6063['nodeType'])if(_0x1905c5='data-'+_0x16ee03['replace'](_0xa23a1e,'-$&')['toLowerCase'](),_0x1c35eb=_0x5e6063['getAttribute'](_0x1905c5),'string'==typeof _0x1c35eb){
try{
_0x1c35eb='true'===_0x1c35eb||'false'!==_0x1c35eb&&('null'===_0x1c35eb?null:_0x1c35eb===+_0x1c35eb+''?+_0x1c35eb:_0xdce093['test'](_0x1c35eb)?JSON['parse'](_0x1c35eb):_0x1c35eb);

}catch(_0x43f070){

}_0x42a962['set'](_0x5e6063,_0x16ee03,_0x1c35eb);

}else _0x1c35eb=void 0x0;
return _0x1c35eb;

}function _0xd590d0(_0x2bca0e,_0x64c67,_0x2a2559,_0x32c0b4){
var _0x33198f,_0x4e3bf5=0x1,_0x15d3d9=0x14,_0x757343=_0x32c0b4?function(){
return _0x32c0b4['cur']();

}:function(){
return _0x589dae['css'](_0x2bca0e,_0x64c67,'');

},_0x5aa0b5=_0x757343(),_0x27cca1=_0x2a2559&&_0x2a2559[0x3]||(_0x589dae['cssNumber'][_0x64c67]?'':'px'),_0x1a4c27=(_0x589dae['cssNumber'][_0x64c67]||'px'!==_0x27cca1&&+_0x5aa0b5)&&_0x34c830['exec'](_0x589dae['css'](_0x2bca0e,_0x64c67));
if(_0x1a4c27&&_0x1a4c27[0x3]!==_0x27cca1){
_0x27cca1=_0x27cca1||_0x1a4c27[0x3];
_0x2a2559=_0x2a2559||[];
_0x1a4c27=+_0x5aa0b5||0x1;
do _0x4e3bf5=_0x4e3bf5||'.5',_0x1a4c27/=_0x4e3bf5,_0x589dae['style'](_0x2bca0e,_0x64c67,_0x1a4c27+_0x27cca1);
while(_0x4e3bf5!==(_0x4e3bf5=_0x757343()/_0x5aa0b5)&&0x1!==_0x4e3bf5&&--_0x15d3d9);

}return _0x2a2559&&(_0x1a4c27=+_0x1a4c27||+_0x5aa0b5||0x0,_0x33198f=_0x2a2559[0x1]?_0x1a4c27+(_0x2a2559[0x1]+0x1)*_0x2a2559[0x2]:+_0x2a2559[0x2],_0x32c0b4&&(_0x32c0b4['unit']=_0x27cca1,_0x32c0b4['start']=_0x1a4c27,_0x32c0b4['end']=_0x33198f)),_0x33198f;

}function _0x2f7309(_0x2d85e2,_0x3abc0c){
for(var _0x58d16c,_0x5b97ad,_0x3f0d7a=[],_0x37ea1f=0x0,_0x59ce78=_0x2d85e2['length'];
_0x37ea1f<_0x59ce78;
_0x37ea1f++)if(_0x5b97ad=_0x2d85e2[_0x37ea1f],_0x5b97ad['style'])if(_0x58d16c=_0x5b97ad['style']['display'],_0x3abc0c){
if('none'===_0x58d16c&&(_0x3f0d7a[_0x37ea1f]=_0x4f20c8['get'](_0x5b97ad,'display')||null,_0x3f0d7a[_0x37ea1f]||(_0x5b97ad['style']['display']='')),''===_0x5b97ad['style']['display']&&_0x401d83(_0x5b97ad)){
_0x58d16c=_0x3f0d7a;
var _0x835845=_0x37ea1f,_0x4fd7c2,_0x5a7be3=void 0x0;
_0x4fd7c2=_0x5b97ad['ownerDocument'];
var _0x178d27=_0x5b97ad['nodeName'];
_0x4fd7c2=(_0x5b97ad=_0x2b01ca[_0x178d27])?_0x5b97ad:(_0x5a7be3=_0x4fd7c2['body']['appendChild'](_0x4fd7c2['createElement'](_0x178d27)),_0x5b97ad=_0x589dae['css'](_0x5a7be3,'display'),_0x5a7be3['parentNode']['removeChild'](_0x5a7be3),'none'===_0x5b97ad&&(_0x5b97ad='block'),_0x2b01ca[_0x178d27]=_0x5b97ad,_0x5b97ad);
_0x58d16c[_0x835845]=_0x4fd7c2;

}
}else'none'!==_0x58d16c&&(_0x3f0d7a[_0x37ea1f]='none',_0x4f20c8['set'](_0x5b97ad,'display',_0x58d16c));
for(_0x37ea1f=0x0;
_0x37ea1f<_0x59ce78;
_0x37ea1f++)null!=_0x3f0d7a[_0x37ea1f]&&(_0x2d85e2[_0x37ea1f]['style']['display']=_0x3f0d7a[_0x37ea1f]);
return _0x2d85e2;

}function _0x106ccb(_0x4436d5,_0x337f9e){
var _0x2539c4;
return _0x2539c4='undefined'!=typeof _0x4436d5['getElementsByTagName']?_0x4436d5['getElementsByTagName'](_0x337f9e||'*'):'undefined'!=typeof _0x4436d5['querySelectorAll']?_0x4436d5['querySelectorAll'](_0x337f9e||'*'):[],void 0x0===_0x337f9e||_0x337f9e&&_0x465aac(_0x4436d5,_0x337f9e)?_0x589dae['merge']([_0x4436d5],_0x2539c4):_0x2539c4;

}function _0x57dedf(_0xd8cc19,_0x5a60c4){
for(var _0x495e5b=0x0,_0x32be99=_0xd8cc19['length'];
_0x495e5b<_0x32be99;
_0x495e5b++)_0x4f20c8['set'](_0xd8cc19[_0x495e5b],'globalEval',!_0x5a60c4||_0x4f20c8['get'](_0x5a60c4[_0x495e5b],'globalEval'));

}function _0x3a3125(_0x180ad2,_0x166e7c,_0x3e17ed,_0x52ba24,_0x18fb00){
for(var _0x3e5ed6,_0x375164,_0x406744,_0xe3fdb5,_0x14d16c=_0x166e7c['createDocumentFragment'](),_0x1aa0c8=[],_0x1d0238=0x0,_0x361971=_0x180ad2['length'];
_0x1d0238<_0x361971;
_0x1d0238++)if(_0x3e5ed6=_0x180ad2[_0x1d0238],_0x3e5ed6||0x0===_0x3e5ed6)if('object'===_0x589dae['type'](_0x3e5ed6))_0x589dae['merge'](_0x1aa0c8,_0x3e5ed6['nodeType']?[_0x3e5ed6]:_0x3e5ed6);
else if(_0x44528f['test'](_0x3e5ed6)){
_0x375164=_0x375164||_0x14d16c['appendChild'](_0x166e7c['createElement']('div'));
_0x406744=(_0x1860ae['exec'](_0x3e5ed6)||['',''])[0x1]['toLowerCase']();
_0x406744=_0xc92219[_0x406744]||_0xc92219['_default'];
_0x375164['innerHTML']=_0x406744[0x1]+_0x589dae['htmlPrefilter'](_0x3e5ed6)+_0x406744[0x2];
for(_0x406744=_0x406744[0x0];
_0x406744--;
)_0x375164=_0x375164['lastChild'];
_0x589dae['merge'](_0x1aa0c8,_0x375164['childNodes']);
_0x375164=_0x14d16c['firstChild'];
_0x375164['textContent']='';

}else _0x1aa0c8['push'](_0x166e7c['createTextNode'](_0x3e5ed6));
_0x14d16c['textContent']='';
for(_0x1d0238=0x0;
_0x3e5ed6=_0x1aa0c8[_0x1d0238++];
)if(_0x52ba24&&-0x1<_0x589dae['inArray'](_0x3e5ed6,_0x52ba24))_0x18fb00&&_0x18fb00['push'](_0x3e5ed6);
else if(_0xe3fdb5=_0x589dae['contains'](_0x3e5ed6['ownerDocument'],_0x3e5ed6),_0x375164=_0x106ccb(_0x14d16c['appendChild'](_0x3e5ed6),'script'),_0xe3fdb5&&_0x57dedf(_0x375164),_0x3e17ed)for(_0x406744=0x0;
_0x3e5ed6=_0x375164[_0x406744++];
)_0x56f4f0['test'](_0x3e5ed6['type']||'')&&_0x3e17ed['push'](_0x3e5ed6);
return _0x14d16c;

}function _0x4162b0(){
return!0x0;

}function _0x48995c(){
return!0x1;

}function _0x5f0e53(){
try{
return _0x4007c6['activeElement'];

}catch(_0x39df73){

}
}function _0x1cd60d(_0xfd9e18,_0x294cfc,_0x4791c4,_0x543d55,_0x2d35d6,_0x1bc561){
var _0x3cd270,_0x2f3031;
if('object'==typeof _0x294cfc){
'string'!=typeof _0x4791c4&&(_0x543d55=_0x543d55||_0x4791c4,_0x4791c4=void 0x0);
for(_0x2f3031 in _0x294cfc)_0x1cd60d(_0xfd9e18,_0x2f3031,_0x4791c4,_0x543d55,_0x294cfc[_0x2f3031],_0x1bc561);
return _0xfd9e18;

}if(null==_0x543d55&&null==_0x2d35d6?(_0x2d35d6=_0x4791c4,_0x543d55=_0x4791c4=void 0x0):null==_0x2d35d6&&('string'==typeof _0x4791c4?(_0x2d35d6=_0x543d55,_0x543d55=void 0x0):(_0x2d35d6=_0x543d55,_0x543d55=_0x4791c4,_0x4791c4=void 0x0)),!0x1===_0x2d35d6)_0x2d35d6=_0x48995c;
else if(!_0x2d35d6)return _0xfd9e18;
return 0x1===_0x1bc561&&(_0x3cd270=_0x2d35d6,_0x2d35d6=function(_0x28c431){
return _0x589dae()['off'](_0x28c431),_0x3cd270['apply'](this,arguments);

},_0x2d35d6['guid']=_0x3cd270['guid']||(_0x3cd270['guid']=_0x589dae['guid']++)),_0xfd9e18['each'](function(){
_0x589dae['event']['add'](this,_0x294cfc,_0x2d35d6,_0x543d55,_0x4791c4);

});

}function _0xf6efcf(_0x41ce87,_0x5d8002){
return _0x465aac(_0x41ce87,'table')&&_0x465aac(0xb!==_0x5d8002['nodeType']?_0x5d8002:_0x5d8002['firstChild'],'tr')?_0x589dae('>tbody',_0x41ce87)[0x0]||_0x41ce87:_0x41ce87;

}function _0x539a91(_0x332c77){
return _0x332c77['type']=(null!==_0x332c77['getAttribute']('type'))+'/'+_0x332c77['type'],_0x332c77;

}function _0x7c2055(_0x487218){
var _0x1fc2d1=_0x2c5f6a['exec'](_0x487218['type']);
return _0x1fc2d1?_0x487218['type']=_0x1fc2d1[0x1]:_0x487218['removeAttribute']('type'),_0x487218;

}function _0x482f5f(_0x234829,_0x530685){
var _0x1c6ef5,_0x49096f,_0x5584d0,_0x1ccfb7,_0x57603c,_0x59daf6;
if(0x1===_0x530685['nodeType']){
if(_0x4f20c8['hasData'](_0x234829)&&(_0x1c6ef5=_0x4f20c8['access'](_0x234829),_0x49096f=_0x4f20c8['set'](_0x530685,_0x1c6ef5),_0x59daf6=_0x1c6ef5['events']))for(_0x5584d0 in(delete _0x49096f['handle'],_0x49096f['events']={

},_0x59daf6)){
_0x1c6ef5=0x0;
for(_0x49096f=_0x59daf6[_0x5584d0]['length'];
_0x1c6ef5<_0x49096f;
_0x1c6ef5++)_0x589dae['event']['add'](_0x530685,_0x5584d0,_0x59daf6[_0x5584d0][_0x1c6ef5]);

}_0x42a962['hasData'](_0x234829)&&(_0x1ccfb7=_0x42a962['access'](_0x234829),_0x57603c=_0x589dae['extend']({

},_0x1ccfb7),_0x42a962['set'](_0x530685,_0x57603c));

}
}function _0x405e1f(_0x1b8fa6,_0x32d105,_0x49a9c1,_0x55c21e){
_0x32d105=_0x46c978['apply']([],_0x32d105);
var _0x53e173,_0x5d612e,_0x14e51c,_0x13bdb0,_0x53cbc5=0x0,_0x3c713a=_0x1b8fa6['length'],_0x541da9=_0x3c713a-0x1,_0x320c84=_0x32d105[0x0],_0x394b5c=_0x589dae['isFunction'](_0x320c84);
if(_0x394b5c||0x1<_0x3c713a&&'string'==typeof _0x320c84&&!_0x1d5c03['checkClone']&&_0x3777b9['test'](_0x320c84))return _0x1b8fa6['each'](function(_0x250277){
var _0x125979=_0x1b8fa6['eq'](_0x250277);
_0x394b5c&&(_0x32d105[0x0]=_0x320c84['call'](this,_0x250277,_0x125979['html']()));
_0x405e1f(_0x125979,_0x32d105,_0x49a9c1,_0x55c21e);

});
if(_0x3c713a&&(_0x53e173=_0x3a3125(_0x32d105,_0x1b8fa6[0x0]['ownerDocument'],!0x1,_0x1b8fa6,_0x55c21e),_0x5d612e=_0x53e173['firstChild'],0x1===_0x53e173['childNodes']['length']&&(_0x53e173=_0x5d612e),_0x5d612e||_0x55c21e)){
_0x5d612e=_0x589dae['map'](_0x106ccb(_0x53e173,'script'),_0x539a91);
for(_0x14e51c=_0x5d612e['length'];
_0x53cbc5<_0x3c713a;
_0x53cbc5++)_0x13bdb0=_0x53e173,_0x53cbc5!==_0x541da9&&(_0x13bdb0=_0x589dae['clone'](_0x13bdb0,!0x0,!0x0),_0x14e51c&&_0x589dae['merge'](_0x5d612e,_0x106ccb(_0x13bdb0,'script'))),_0x49a9c1['call'](_0x1b8fa6[_0x53cbc5],_0x13bdb0,_0x53cbc5);
if(_0x14e51c){
_0x53e173=_0x5d612e[_0x5d612e['length']-0x1]['ownerDocument'];
_0x589dae['map'](_0x5d612e,_0x7c2055);
for(_0x53cbc5=0x0;
_0x53cbc5<_0x14e51c;
_0x53cbc5++)_0x13bdb0=_0x5d612e[_0x53cbc5],_0x56f4f0['test'](_0x13bdb0['type']||'')&&!_0x4f20c8['access'](_0x13bdb0,'globalEval')&&_0x589dae['contains'](_0x53e173,_0x13bdb0)&&(_0x13bdb0['src']?_0x589dae['_evalUrl']&&_0x589dae['_evalUrl'](_0x13bdb0['src']):_0x24dce4(_0x13bdb0['textContent']['replace'](_0x5d003e,''),_0x53e173));

}
}return _0x1b8fa6;

}function _0x49efd9(_0x491f7e,_0xbf95fc,_0x20e90c){
for(var _0x7bd61d=_0xbf95fc?_0x589dae['filter'](_0xbf95fc,_0x491f7e):_0x491f7e,_0x25e649=0x0;
null!=(_0xbf95fc=_0x7bd61d[_0x25e649]);
_0x25e649++)_0x20e90c||0x1!==_0xbf95fc['nodeType']||_0x589dae['cleanData'](_0x106ccb(_0xbf95fc)),_0xbf95fc['parentNode']&&(_0x20e90c&&_0x589dae['contains'](_0xbf95fc['ownerDocument'],_0xbf95fc)&&_0x57dedf(_0x106ccb(_0xbf95fc,'script')),_0xbf95fc['parentNode']['removeChild'](_0xbf95fc));
return _0x491f7e;

}function _0x117389(_0x419146,_0x3c03fd,_0x5173f9){
var _0x33101c,_0x2020c7,_0x1fa42c,_0x1e9f65,_0x3d5a9f=_0x419146['style'];
return _0x5173f9=_0x5173f9||_0x474fbf(_0x419146),_0x5173f9&&(_0x1e9f65=_0x5173f9['getPropertyValue'](_0x3c03fd)||_0x5173f9[_0x3c03fd],''!==_0x1e9f65||_0x589dae['contains'](_0x419146['ownerDocument'],_0x419146)||(_0x1e9f65=_0x589dae['style'](_0x419146,_0x3c03fd)),!_0x1d5c03['pixelMarginRight']()&&_0x5a68a9['test'](_0x1e9f65)&&_0x17502a['test'](_0x3c03fd)&&(_0x33101c=_0x3d5a9f['width'],_0x2020c7=_0x3d5a9f['minWidth'],_0x1fa42c=_0x3d5a9f['maxWidth'],_0x3d5a9f['minWidth']=_0x3d5a9f['maxWidth']=_0x3d5a9f['width']=_0x1e9f65,_0x1e9f65=_0x5173f9['width'],_0x3d5a9f['width']=_0x33101c,_0x3d5a9f['minWidth']=_0x2020c7,_0x3d5a9f['maxWidth']=_0x1fa42c)),void 0x0!==_0x1e9f65?_0x1e9f65+'':_0x1e9f65;

}function _0x1a9449(_0x26357e,_0x2a88af){
return{
'get':function(){
return _0x26357e()?void delete this['get']:(this['get']=_0x2a88af)['apply'](this,arguments);

}
};

}function _0xea9ecd(_0xbd5a68){
var _0x2819cd=_0x589dae['cssProps'][_0xbd5a68];
if(!_0x2819cd){
var _0x2819cd=_0x589dae['cssProps'],_0x2cc8be;
_0x248fa0:if(_0x2cc8be=_0xbd5a68,!(_0x2cc8be in _0x32f24c)){
for(var _0x5b9e60=_0x2cc8be[0x0]['toUpperCase']()+_0x2cc8be['slice'](0x1),_0x4aa873=_0x26e3d3['length'];
_0x4aa873--;
)if(_0x2cc8be=_0x26e3d3[_0x4aa873]+_0x5b9e60,_0x2cc8be in _0x32f24c)break _0x248fa0;
_0x2cc8be=void 0x0;

}_0x2819cd=_0x2819cd[_0xbd5a68]=_0x2cc8be||_0xbd5a68;

}return _0x2819cd;

}function _0x437c55(_0x168365,_0x1f9ee3,_0x5ba608){
return(_0x168365=_0x34c830['exec'](_0x1f9ee3))?Math['max'](0x0,_0x168365[0x2]-(_0x5ba608||0x0))+(_0x168365[0x3]||'px'):_0x1f9ee3;

}function _0xc79bfa(_0x15986d,_0x5235a3,_0x1e144d,_0x56bf7b,_0x4e1cee){
var _0xb9766=0x0;
for(_0x5235a3=_0x1e144d===(_0x56bf7b?'border':'content')?0x4:'width'===_0x5235a3?0x1:0x0;
0x4>_0x5235a3;
_0x5235a3+=0x2)'margin'===_0x1e144d&&(_0xb9766+=_0x589dae['css'](_0x15986d,_0x1e144d+_0x2ede89[_0x5235a3],!0x0,_0x4e1cee)),_0x56bf7b?('content'===_0x1e144d&&(_0xb9766-=_0x589dae['css'](_0x15986d,'padding'+_0x2ede89[_0x5235a3],!0x0,_0x4e1cee)),'margin'!==_0x1e144d&&(_0xb9766-=_0x589dae['css'](_0x15986d,'border'+_0x2ede89[_0x5235a3]+'Width',!0x0,_0x4e1cee))):(_0xb9766+=_0x589dae['css'](_0x15986d,'padding'+_0x2ede89[_0x5235a3],!0x0,_0x4e1cee),'padding'!==_0x1e144d&&(_0xb9766+=_0x589dae['css'](_0x15986d,'border'+_0x2ede89[_0x5235a3]+'Width',!0x0,_0x4e1cee)));
return _0xb9766;

}function _0x421c6f(_0x3d8270,_0x2ee1f6,_0x32adc1){
var _0x301bd8,_0x3838fb=_0x474fbf(_0x3d8270),_0x1b4808=_0x117389(_0x3d8270,_0x2ee1f6,_0x3838fb),_0x107f8d='border-box'===_0x589dae['css'](_0x3d8270,'boxSizing',!0x1,_0x3838fb);
return _0x5a68a9['test'](_0x1b4808)?_0x1b4808:(_0x301bd8=_0x107f8d&&(_0x1d5c03['boxSizingReliable']()||_0x1b4808===_0x3d8270['style'][_0x2ee1f6]),'auto'===_0x1b4808&&(_0x1b4808=_0x3d8270['offset'+_0x2ee1f6[0x0]['toUpperCase']()+_0x2ee1f6['slice'](0x1)]),_0x1b4808=parseFloat(_0x1b4808)||0x0,_0x1b4808+_0xc79bfa(_0x3d8270,_0x2ee1f6,_0x32adc1||(_0x107f8d?'border':'content'),_0x301bd8,_0x3838fb)+'px');

}function _0x4497b8(_0x2a1d1e,_0x57357b,_0x474d67,_0x3f8019,_0x4cf5dd){
return new _0x4497b8['prototype']['init'](_0x2a1d1e,_0x57357b,_0x474d67,_0x3f8019,_0x4cf5dd);

}function _0x589cbb(){
_0x26fed5&&(!0x1===_0x4007c6['hidden']&&_0x403b27['requestAnimationFrame']?_0x403b27['requestAnimationFrame'](_0x589cbb):_0x403b27['setTimeout'](_0x589cbb,_0x589dae['fx']['interval']),_0x589dae['fx']['tick']());

}function _0x5465b2(){
return _0x403b27['setTimeout'](function(){
_0x4e5597=void 0x0;

}),_0x4e5597=_0x589dae['now']();

}function _0x544743(_0x58a7bf,_0x3fdb65){
var _0x135d17,_0x585341=0x0,_0x25ca7b={
'height':_0x58a7bf
};
for(_0x3fdb65=_0x3fdb65?0x1:0x0;
0x4>_0x585341;
_0x585341+=0x2-_0x3fdb65)_0x135d17=_0x2ede89[_0x585341],_0x25ca7b['margin'+_0x135d17]=_0x25ca7b['padding'+_0x135d17]=_0x58a7bf;
return _0x3fdb65&&(_0x25ca7b['opacity']=_0x25ca7b['width']=_0x58a7bf),_0x25ca7b;

}function _0x142ee3(_0xe8f3c6,_0x308259,_0x2d6b1a){
for(var _0x3df7ba,_0x1f9443=(_0x2241b9['tweeners'][_0x308259]||[])['concat'](_0x2241b9['tweeners']['*']),_0x56cf2e=0x0,_0xa64675=_0x1f9443['length'];
_0x56cf2e<_0xa64675;
_0x56cf2e++)if(_0x3df7ba=_0x1f9443[_0x56cf2e]['call'](_0x2d6b1a,_0x308259,_0xe8f3c6))return _0x3df7ba;

}function _0x2241b9(_0x9754c6,_0x4f5957,_0x5f3241){
var _0x4f60d8,_0x3cd253,_0x5b237a=0x0,_0x55ce59=_0x2241b9['prefilters']['length'],_0x308a7f=_0x589dae['Deferred']()['always'](function(){
delete _0x2ef0d7['elem'];

}),_0x2ef0d7=function(){
if(_0x3cd253)return!0x1;
for(var _0x9376fe=_0x4e5597||_0x5465b2(),_0x9376fe=Math['max'](0x0,_0x4eea26['startTime']+_0x4eea26['duration']-_0x9376fe),_0x4780c1=0x1-(_0x9376fe/_0x4eea26['duration']||0x0),_0x1693e0=0x0,_0x3af047=_0x4eea26['tweens']['length'];
_0x1693e0<_0x3af047;
_0x1693e0++)_0x4eea26['tweens'][_0x1693e0]['run'](_0x4780c1);
return _0x308a7f['notifyWith'](_0x9754c6,[_0x4eea26,_0x4780c1,_0x9376fe]),0x1>_0x4780c1&&_0x3af047?_0x9376fe:(_0x3af047||_0x308a7f['notifyWith'](_0x9754c6,[_0x4eea26,0x1,0x0]),_0x308a7f['resolveWith'](_0x9754c6,[_0x4eea26]),!0x1);

},_0x4eea26=_0x308a7f['promise']({
'elem':_0x9754c6,'props':_0x589dae['extend']({

},_0x4f5957),'opts':_0x589dae['extend'](!0x0,{
'specialEasing':{

},'easing':_0x589dae['easing']['_default']
},_0x5f3241),'originalProperties':_0x4f5957,'originalOptions':_0x5f3241,'startTime':_0x4e5597||_0x5465b2(),'duration':_0x5f3241['duration'],'tweens':[],'createTween':function(_0xb60bb9,_0x519856){
var _0x613a4e=_0x589dae['Tween'](_0x9754c6,_0x4eea26['opts'],_0xb60bb9,_0x519856,_0x4eea26['opts']['specialEasing'][_0xb60bb9]||_0x4eea26['opts']['easing']);
return _0x4eea26['tweens']['push'](_0x613a4e),_0x613a4e;

},'stop':function(_0x55adbe){
var _0x3d5cda=0x0,_0x51da2a=_0x55adbe?_0x4eea26['tweens']['length']:0x0;
if(_0x3cd253)return this;
for(_0x3cd253=!0x0;
_0x3d5cda<_0x51da2a;
_0x3d5cda++)_0x4eea26['tweens'][_0x3d5cda]['run'](0x1);
return _0x55adbe?(_0x308a7f['notifyWith'](_0x9754c6,[_0x4eea26,0x1,0x0]),_0x308a7f['resolveWith'](_0x9754c6,[_0x4eea26,_0x55adbe])):_0x308a7f['rejectWith'](_0x9754c6,[_0x4eea26,_0x55adbe]),this;

}
});
_0x4f5957=_0x4eea26['props'];
_0x5f3241=_0x4eea26['opts']['specialEasing'];
var _0xee7eb5,_0x41c861,_0x147cb8,_0x412f92;
for(_0x4f60d8 in _0x4f5957)if(_0xee7eb5=_0x589dae['camelCase'](_0x4f60d8),_0x41c861=_0x5f3241[_0xee7eb5],_0x147cb8=_0x4f5957[_0x4f60d8],Array['isArray'](_0x147cb8)&&(_0x41c861=_0x147cb8[0x1],_0x147cb8=_0x4f5957[_0x4f60d8]=_0x147cb8[0x0]),_0x4f60d8!==_0xee7eb5&&(_0x4f5957[_0xee7eb5]=_0x147cb8,delete _0x4f5957[_0x4f60d8]),_0x412f92=_0x589dae['cssHooks'][_0xee7eb5],_0x412f92&&'expand'in _0x412f92)for(_0x4f60d8 in(_0x147cb8=_0x412f92['expand'](_0x147cb8),delete _0x4f5957[_0xee7eb5],_0x147cb8))_0x4f60d8 in _0x4f5957||(_0x4f5957[_0x4f60d8]=_0x147cb8[_0x4f60d8],_0x5f3241[_0x4f60d8]=_0x41c861);
else _0x5f3241[_0xee7eb5]=_0x41c861;
for(;
_0x5b237a<_0x55ce59;
_0x5b237a++)if(_0x4f60d8=_0x2241b9['prefilters'][_0x5b237a]['call'](_0x4eea26,_0x9754c6,_0x4f5957,_0x4eea26['opts']))return _0x589dae['isFunction'](_0x4f60d8['stop'])&&(_0x589dae['_queueHooks'](_0x4eea26['elem'],_0x4eea26['opts']['queue'])['stop']=_0x589dae['proxy'](_0x4f60d8['stop'],_0x4f60d8)),_0x4f60d8;
return _0x589dae['map'](_0x4f5957,_0x142ee3,_0x4eea26),_0x589dae['isFunction'](_0x4eea26['opts']['start'])&&_0x4eea26['opts']['start']['call'](_0x9754c6,_0x4eea26),_0x4eea26['progress'](_0x4eea26['opts']['progress'])['done'](_0x4eea26['opts']['done'],_0x4eea26['opts']['complete'])['fail'](_0x4eea26['opts']['fail'])['always'](_0x4eea26['opts']['always']),_0x589dae['fx']['timer'](_0x589dae['extend'](_0x2ef0d7,{
'elem':_0x9754c6,'anim':_0x4eea26,'queue':_0x4eea26['opts']['queue']
})),_0x4eea26;

}function _0x3f9503(_0x4fddee){
return(_0x4fddee['match'](_0x525247)||[])['join']('\x20');

}function _0x5004d5(_0x54206f){
return _0x54206f['getAttribute']&&_0x54206f['getAttribute']('class')||'';

}function _0x30673(_0xf1c0a0,_0x274043,_0x17bfb8,_0x23a963){
var _0x1cb834;
if(Array['isArray'](_0x274043))_0x589dae['each'](_0x274043,function(_0x2f25fc,_0x16689a){
_0x17bfb8||_0x52e1c4['test'](_0xf1c0a0)?_0x23a963(_0xf1c0a0,_0x16689a):_0x30673(_0xf1c0a0+'['+('object'==typeof _0x16689a&&null!=_0x16689a?_0x2f25fc:'')+']',_0x16689a,_0x17bfb8,_0x23a963);

});
else if(_0x17bfb8||'object'!==_0x589dae['type'](_0x274043))_0x23a963(_0xf1c0a0,_0x274043);
else for(_0x1cb834 in _0x274043)_0x30673(_0xf1c0a0+'['+_0x1cb834+']',_0x274043[_0x1cb834],_0x17bfb8,_0x23a963);

}function _0x1fa4c8(_0x4b32fe){
return function(_0x4c4cfb,_0x96c7a4){
'string'!=typeof _0x4c4cfb&&(_0x96c7a4=_0x4c4cfb,_0x4c4cfb='*');
var _0x1a06c5,_0x5c3ded=0x0,_0x15f3ac=_0x4c4cfb['toLowerCase']()['match'](_0x525247)||[];
if(_0x589dae['isFunction'](_0x96c7a4))for(;
_0x1a06c5=_0x15f3ac[_0x5c3ded++];
)'+'===_0x1a06c5[0x0]?(_0x1a06c5=_0x1a06c5['slice'](0x1)||'*',(_0x4b32fe[_0x1a06c5]=_0x4b32fe[_0x1a06c5]||[])['unshift'](_0x96c7a4)):(_0x4b32fe[_0x1a06c5]=_0x4b32fe[_0x1a06c5]||[])['push'](_0x96c7a4);

};

}function _0x267bf6(_0x37ea54,_0x4c8c97,_0x38b61d,_0x3e4050){
function _0x1b36ed(_0x4bca2d){
var _0x16072d;
return _0x2c7e8e[_0x4bca2d]=!0x0,_0x589dae['each'](_0x37ea54[_0x4bca2d]||[],function(_0x7a594f,_0x4e0efd){
var _0xecab71=_0x4e0efd(_0x4c8c97,_0x38b61d,_0x3e4050);
return'string'!=typeof _0xecab71||_0x50f62c||_0x2c7e8e[_0xecab71]?_0x50f62c?!(_0x16072d=_0xecab71):void 0x0:(_0x4c8c97['dataTypes']['unshift'](_0xecab71),_0x1b36ed(_0xecab71),!0x1);

}),_0x16072d;

}var _0x2c7e8e={

},_0x50f62c=_0x37ea54===_0x663235;
return _0x1b36ed(_0x4c8c97['dataTypes'][0x0])||!_0x2c7e8e['*']&&_0x1b36ed('*');

}function _0x49100a(_0x53ee99,_0x144740){
var _0x4a46a3,_0x5afc35,_0x407041=_0x589dae['ajaxSettings']['flatOptions']||{

};
for(_0x4a46a3 in _0x144740)void 0x0!==_0x144740[_0x4a46a3]&&((_0x407041[_0x4a46a3]?_0x53ee99:_0x5afc35||(_0x5afc35={

}))[_0x4a46a3]=_0x144740[_0x4a46a3]);
return _0x5afc35&&_0x589dae['extend'](!0x0,_0x53ee99,_0x5afc35),_0x53ee99;

}var _0x20c1c8=[],_0x4007c6=_0x403b27['document'],_0x3a0300=Object['getPrototypeOf'],_0x3f9f21=_0x20c1c8['slice'],_0x46c978=_0x20c1c8['concat'],_0x3523b0=_0x20c1c8['push'],_0x330f43=_0x20c1c8['indexOf'],_0x3140a9={

},_0x612518=_0x3140a9['toString'],_0x48fe4d=_0x3140a9['hasOwnProperty'],_0x1f0b80=_0x48fe4d['toString'],_0x4b88ec=_0x1f0b80['call'](Object),_0x1d5c03={

},_0x589dae=function(_0x19675e,_0xe0d8ad){
return new _0x589dae['fn']['init'](_0x19675e,_0xe0d8ad);

},_0x469687=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x8b6fb7=/^-ms-/,_0x452665=/-([a-z])/g,_0x549767=function(_0x3346ad,_0x5c7f65){
return _0x5c7f65['toUpperCase']();

};
_0x589dae['fn']=_0x589dae['prototype']={
'jquery':'3.2.1','constructor':_0x589dae,'length':0x0,'toArray':function(){
return _0x3f9f21['call'](this);

},'get':function(_0x2efa70){
return null==_0x2efa70?_0x3f9f21['call'](this):0x0>_0x2efa70?this[_0x2efa70+this['length']]:this[_0x2efa70];

},'pushStack':function(_0x2c1f18){
_0x2c1f18=_0x589dae['merge'](this['constructor'](),_0x2c1f18);
return _0x2c1f18['prevObject']=this,_0x2c1f18;

},'each':function(_0x21447d){
return _0x589dae['each'](this,_0x21447d);

},'map':function(_0x1b722c){
return this['pushStack'](_0x589dae['map'](this,function(_0xbac4c4,_0x151385){
return _0x1b722c['call'](_0xbac4c4,_0x151385,_0xbac4c4);

}));

},'slice':function(){
return this['pushStack'](_0x3f9f21['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x58780f){
var _0x1ea4ad=this['length'];
_0x58780f=+_0x58780f+(0x0>_0x58780f?_0x1ea4ad:0x0);
return this['pushStack'](0x0<=_0x58780f&&_0x58780f<_0x1ea4ad?[this[_0x58780f]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x3523b0,'sort':_0x20c1c8['sort'],'splice':_0x20c1c8['splice']
};
_0x589dae['extend']=_0x589dae['fn']['extend']=function(){
var _0x1b7397,_0x161208,_0x131aef,_0x2423a3,_0x1145e8,_0x1d4875,_0x2f55a1=arguments[0x0]||{

},_0x4aa32b=0x1,_0x7341e1=arguments['length'],_0x4d028d=!0x1;
'boolean'==typeof _0x2f55a1&&(_0x4d028d=_0x2f55a1,_0x2f55a1=arguments[_0x4aa32b]||{

},_0x4aa32b++);
'object'==typeof _0x2f55a1||_0x589dae['isFunction'](_0x2f55a1)||(_0x2f55a1={

});
for(_0x4aa32b===_0x7341e1&&(_0x2f55a1=this,_0x4aa32b--);
_0x4aa32b<_0x7341e1;
_0x4aa32b++)if(null!=(_0x1b7397=arguments[_0x4aa32b]))for(_0x161208 in _0x1b7397)_0x131aef=_0x2f55a1[_0x161208],_0x2423a3=_0x1b7397[_0x161208],_0x2f55a1!==_0x2423a3&&(_0x4d028d&&_0x2423a3&&(_0x589dae['isPlainObject'](_0x2423a3)||(_0x1145e8=Array['isArray'](_0x2423a3)))?(_0x1145e8?(_0x1145e8=!0x1,_0x1d4875=_0x131aef&&Array['isArray'](_0x131aef)?_0x131aef:[]):_0x1d4875=_0x131aef&&_0x589dae['isPlainObject'](_0x131aef)?_0x131aef:{

},_0x2f55a1[_0x161208]=_0x589dae['extend'](_0x4d028d,_0x1d4875,_0x2423a3)):void 0x0!==_0x2423a3&&(_0x2f55a1[_0x161208]=_0x2423a3));
return _0x2f55a1;

};
_0x589dae['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x4dfe68){
throw Error(_0x4dfe68);

},'noop':function(){

},'isFunction':function(_0x5768f6){
return'function'===_0x589dae['type'](_0x5768f6);

},'isWindow':function(_0x4dba64){
return null!=_0x4dba64&&_0x4dba64===_0x4dba64['window'];

},'isNumeric':function(_0x3907aa){
var _0x4860d8=_0x589dae['type'](_0x3907aa);
return('number'===_0x4860d8||'string'===_0x4860d8)&&!isNaN(_0x3907aa-parseFloat(_0x3907aa));

},'isPlainObject':function(_0x5f1364){
var _0x2aa66b,_0x5aa13f;
return!(!_0x5f1364||'[object\x20Object]'!==_0x612518['call'](_0x5f1364))&&(!(_0x2aa66b=_0x3a0300(_0x5f1364))||(_0x5aa13f=_0x48fe4d['call'](_0x2aa66b,'constructor')&&_0x2aa66b['constructor'],'function'==typeof _0x5aa13f&&_0x1f0b80['call'](_0x5aa13f)===_0x4b88ec));

},'isEmptyObject':function(_0x55edf8){
for(var _0x51f63a in _0x55edf8)return!0x1;
return!0x0;

},'type':function(_0x53a48d){
return null==_0x53a48d?_0x53a48d+'':'object'==typeof _0x53a48d||'function'==typeof _0x53a48d?_0x3140a9[_0x612518['call'](_0x53a48d)]||'object':typeof _0x53a48d;

},'globalEval':function(_0x27ba11){
_0x24dce4(_0x27ba11);

},'camelCase':function(_0xaac597){
return _0xaac597['replace'](_0x8b6fb7,'ms-')['replace'](_0x452665,_0x549767);

},'each':function(_0x28f9d5,_0x2a0054){
var _0x1a08b9,_0x3146e8=0x0;
if(_0x42939d(_0x28f9d5))for(_0x1a08b9=_0x28f9d5['length'];
_0x3146e8<_0x1a08b9&&!0x1!==_0x2a0054['call'](_0x28f9d5[_0x3146e8],_0x3146e8,_0x28f9d5[_0x3146e8]);
_0x3146e8++);
else for(_0x3146e8 in _0x28f9d5)if(!0x1===_0x2a0054['call'](_0x28f9d5[_0x3146e8],_0x3146e8,_0x28f9d5[_0x3146e8]))break;
return _0x28f9d5;

},'trim':function(_0x4df32b){
return null==_0x4df32b?'':(_0x4df32b+'')['replace'](_0x469687,'');

},'makeArray':function(_0x3b9540,_0x44ff42){
var _0x150fe2=_0x44ff42||[];
return null!=_0x3b9540&&(_0x42939d(Object(_0x3b9540))?_0x589dae['merge'](_0x150fe2,'string'==typeof _0x3b9540?[_0x3b9540]:_0x3b9540):_0x3523b0['call'](_0x150fe2,_0x3b9540)),_0x150fe2;

},'inArray':function(_0x241f4d,_0x1099a4,_0x5b4016){
return null==_0x1099a4?-0x1:_0x330f43['call'](_0x1099a4,_0x241f4d,_0x5b4016);

},'merge':function(_0x40c6f8,_0x443b75){
for(var _0x2f02fe=+_0x443b75['length'],_0x474e5f=0x0,_0x16e390=_0x40c6f8['length'];
_0x474e5f<_0x2f02fe;
_0x474e5f++)_0x40c6f8[_0x16e390++]=_0x443b75[_0x474e5f];
return _0x40c6f8['length']=_0x16e390,_0x40c6f8;

},'grep':function(_0x54c302,_0x137c67,_0x56e0d7){
for(var _0x5a6105=[],_0x31f11f=0x0,_0x25204a=_0x54c302['length'],_0x239a58=!_0x56e0d7;
_0x31f11f<_0x25204a;
_0x31f11f++)_0x56e0d7=!_0x137c67(_0x54c302[_0x31f11f],_0x31f11f),_0x56e0d7!==_0x239a58&&_0x5a6105['push'](_0x54c302[_0x31f11f]);
return _0x5a6105;

},'map':function(_0x2968b9,_0x44f271,_0xcd530f){
var _0x4eeac2,_0x313085,_0x1c9c0=0x0,_0x39b166=[];
if(_0x42939d(_0x2968b9))for(_0x4eeac2=_0x2968b9['length'];
_0x1c9c0<_0x4eeac2;
_0x1c9c0++)_0x313085=_0x44f271(_0x2968b9[_0x1c9c0],_0x1c9c0,_0xcd530f),null!=_0x313085&&_0x39b166['push'](_0x313085);
else for(_0x1c9c0 in _0x2968b9)_0x313085=_0x44f271(_0x2968b9[_0x1c9c0],_0x1c9c0,_0xcd530f),null!=_0x313085&&_0x39b166['push'](_0x313085);
return _0x46c978['apply']([],_0x39b166);

},'guid':0x1,'proxy':function(_0x2aa1be,_0x428eb2){
var _0xd0e795,_0x5ca1fe,_0x43b16d;
if('string'==typeof _0x428eb2&&(_0xd0e795=_0x2aa1be[_0x428eb2],_0x428eb2=_0x2aa1be,_0x2aa1be=_0xd0e795),_0x589dae['isFunction'](_0x2aa1be))return _0x5ca1fe=_0x3f9f21['call'](arguments,0x2),_0x43b16d=function(){
return _0x2aa1be['apply'](_0x428eb2||this,_0x5ca1fe['concat'](_0x3f9f21['call'](arguments)));

},_0x43b16d['guid']=_0x2aa1be['guid']=_0x2aa1be['guid']||_0x589dae['guid']++,_0x43b16d;

},'now':Date['now'],'support':_0x1d5c03
});
'function'==typeof Symbol&&(_0x589dae['fn'][Symbol['iterator']]=_0x20c1c8[Symbol['iterator']]);
_0x589dae['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x3ac67b,_0x1da8b1){
_0x3140a9['[object\x20'+_0x1da8b1+']']=_0x1da8b1['toLowerCase']();

});
var _0x3ec567,_0x376078=_0x403b27,_0x38b6d9=function(_0x4aa742,_0x1098bd,_0x320447,_0x56ae33){
var _0x2bf8a1,_0x181ccd,_0x2a9685,_0x444429,_0x310165,_0xdfa9e5=_0x1098bd&&_0x1098bd['ownerDocument'],_0x13a245=_0x1098bd?_0x1098bd['nodeType']:0x9;
if(_0x320447=_0x320447||[],'string'!=typeof _0x4aa742||!_0x4aa742||0x1!==_0x13a245&&0x9!==_0x13a245&&0xb!==_0x13a245)return _0x320447;
if(!_0x56ae33&&((_0x1098bd?_0x1098bd['ownerDocument']||_0x1098bd:_0x453af3)!==_0x21fd1e&&_0x535a3b(_0x1098bd),_0x1098bd=_0x1098bd||_0x21fd1e,_0x3adde3)){
if(0xb!==_0x13a245&&(_0x444429=_0x2f80fd['exec'](_0x4aa742)))if(_0x2bf8a1=_0x444429[0x1])if(0x9===_0x13a245){
if(!(_0x181ccd=_0x1098bd['getElementById'](_0x2bf8a1)))return _0x320447;
if(_0x181ccd['id']===_0x2bf8a1)return _0x320447['push'](_0x181ccd),_0x320447;

}else{
if(_0xdfa9e5&&(_0x181ccd=_0xdfa9e5['getElementById'](_0x2bf8a1))&&_0xfe21c8(_0x1098bd,_0x181ccd)&&_0x181ccd['id']===_0x2bf8a1)return _0x320447['push'](_0x181ccd),_0x320447;

}else{
if(_0x444429[0x2])return _0x5b001b['apply'](_0x320447,_0x1098bd['getElementsByTagName'](_0x4aa742)),_0x320447;
if((_0x2bf8a1=_0x444429[0x3])&&_0x4b40ee['getElementsByClassName']&&_0x1098bd['getElementsByClassName'])return _0x5b001b['apply'](_0x320447,_0x1098bd['getElementsByClassName'](_0x2bf8a1)),_0x320447;

}if(_0x4b40ee['qsa']&&!_0x4dc4f2[_0x4aa742+'\x20']&&(!_0x179570||!_0x179570['test'](_0x4aa742))){
if(0x1!==_0x13a245)_0xdfa9e5=_0x1098bd,_0x310165=_0x4aa742;
else if('object'!==_0x1098bd['nodeName']['toLowerCase']()){
(_0x2a9685=_0x1098bd['getAttribute']('id'))?_0x2a9685=_0x2a9685['replace'](_0x5eee6c,_0x18d5c9):_0x1098bd['setAttribute']('id',_0x2a9685=_0x3e7a72);
_0x181ccd=_0x292fb5(_0x4aa742);
for(_0x2bf8a1=_0x181ccd['length'];
_0x2bf8a1--;
)_0x181ccd[_0x2bf8a1]='#'+_0x2a9685+'\x20'+_0x4b8f41(_0x181ccd[_0x2bf8a1]);
_0x310165=_0x181ccd['join'](',');
_0xdfa9e5=_0x4ed7e6['test'](_0x4aa742)&&_0x3020d0(_0x1098bd['parentNode'])||_0x1098bd;

}if(_0x310165)try{
return _0x5b001b['apply'](_0x320447,_0xdfa9e5['querySelectorAll'](_0x310165)),_0x320447;

}catch(_0x296886){

}finally{
_0x2a9685===_0x3e7a72&&_0x1098bd['removeAttribute']('id');

}
}
}return _0x56ec6f(_0x4aa742['replace'](_0x24e281,'$1'),_0x1098bd,_0x320447,_0x56ae33);

},_0x12d456=function(){
function _0x3e42c3(_0xb4b7ff,_0x180a5f){
return _0x5004ea['push'](_0xb4b7ff+'\x20')>_0x4ebb94['cacheLength']&&delete _0x3e42c3[_0x5004ea['shift']()],_0x3e42c3[_0xb4b7ff+'\x20']=_0x180a5f;

}var _0x5004ea=[];
return _0x3e42c3;

},_0x44713a=function(_0x3243ff){
return _0x3243ff[_0x3e7a72]=!0x0,_0x3243ff;

},_0x1e037d=function(_0x779c7f){
var _0x51af33=_0x21fd1e['createElement']('fieldset');
try{
return!!_0x779c7f(_0x51af33);

}catch(_0x478bae){
return!0x1;

}finally{
_0x51af33['parentNode']&&_0x51af33['parentNode']['removeChild'](_0x51af33);

}
},_0x4e9d76=function(_0x46f66d,_0x1c4b40){
for(var _0x1233da=_0x46f66d['split']('|'),_0x29504e=_0x1233da['length'];
_0x29504e--;
)_0x4ebb94['attrHandle'][_0x1233da[_0x29504e]]=_0x1c4b40;

},_0x170e96=function(_0x5da242,_0x56f9f2){
var _0x29439a=_0x56f9f2&&_0x5da242,_0x26e456=_0x29439a&&0x1===_0x5da242['nodeType']&&0x1===_0x56f9f2['nodeType']&&_0x5da242['sourceIndex']-_0x56f9f2['sourceIndex'];
if(_0x26e456)return _0x26e456;
if(_0x29439a)for(;
_0x29439a=_0x29439a['nextSibling'];
)if(_0x29439a===_0x56f9f2)return-0x1;
return _0x5da242?0x1:-0x1;

},_0x58e37c=function(_0xc4b2e2){
return function(_0x382754){
return'input'===_0x382754['nodeName']['toLowerCase']()&&_0x382754['type']===_0xc4b2e2;

};

},_0x58389d=function(_0x26f3d){
return function(_0x1bd2fd){
var _0x3f5ef0=_0x1bd2fd['nodeName']['toLowerCase']();
return('input'===_0x3f5ef0||'button'===_0x3f5ef0)&&_0x1bd2fd['type']===_0x26f3d;

};

},_0x4d3039=function(_0x85b119){
return function(_0x1f5122){
return'form'in _0x1f5122?_0x1f5122['parentNode']&&!0x1===_0x1f5122['disabled']?'label'in _0x1f5122?'label'in _0x1f5122['parentNode']?_0x1f5122['parentNode']['disabled']===_0x85b119:_0x1f5122['disabled']===_0x85b119:_0x1f5122['isDisabled']===_0x85b119||_0x1f5122['isDisabled']!==!_0x85b119&&_0x7476f7(_0x1f5122)===_0x85b119:_0x1f5122['disabled']===_0x85b119:'label'in _0x1f5122&&_0x1f5122['disabled']===_0x85b119;

};

},_0x3e49aa=function(_0x510943){
return _0x44713a(function(_0x5c989d){
return _0x5c989d=+_0x5c989d,_0x44713a(function(_0x75940c,_0x3d80e7){
for(var _0x2eb419,_0x2659db=_0x510943([],_0x75940c['length'],_0x5c989d),_0x3a86d9=_0x2659db['length'];
_0x3a86d9--;
)_0x75940c[_0x2eb419=_0x2659db[_0x3a86d9]]&&(_0x75940c[_0x2eb419]=!(_0x3d80e7[_0x2eb419]=_0x75940c[_0x2eb419]));

});

});

},_0x3020d0=function(_0x2e0080){
return _0x2e0080&&'undefined'!=typeof _0x2e0080['getElementsByTagName']&&_0x2e0080;

},_0x11e03e=function(){

},_0x4b8f41=function(_0xa56797){
for(var _0x3614a3=0x0,_0x476575=_0xa56797['length'],_0x6c5cc0='';
_0x3614a3<_0x476575;
_0x3614a3++)_0x6c5cc0+=_0xa56797[_0x3614a3]['value'];
return _0x6c5cc0;

},_0x546cc1=function(_0x1fac4d,_0x2593e4,_0x2ab68b){
var _0xc8d40a=_0x2593e4['dir'],_0x576483=_0x2593e4['next'],_0x6bfc19=_0x576483||_0xc8d40a,_0x3ff8be=_0x2ab68b&&'parentNode'===_0x6bfc19,_0x3b7568=_0x68ee8d++;
return _0x2593e4['first']?function(_0x3dcf4d,_0x2ae3dc,_0x31bb19){
for(;
_0x3dcf4d=_0x3dcf4d[_0xc8d40a];
)if(0x1===_0x3dcf4d['nodeType']||_0x3ff8be)return _0x1fac4d(_0x3dcf4d,_0x2ae3dc,_0x31bb19);
return!0x1;

}:function(_0x3f589d,_0x529d59,_0x55c6f0){
var _0x1e9704,_0x487494,_0x3a6283,_0x1954ff=[_0x1b61c4,_0x3b7568];
if(_0x55c6f0)for(;
_0x3f589d=_0x3f589d[_0xc8d40a];
){
if((0x1===_0x3f589d['nodeType']||_0x3ff8be)&&_0x1fac4d(_0x3f589d,_0x529d59,_0x55c6f0))return!0x0;

}else for(;
_0x3f589d=_0x3f589d[_0xc8d40a];
)if(0x1===_0x3f589d['nodeType']||_0x3ff8be)if(_0x3a6283=_0x3f589d[_0x3e7a72]||(_0x3f589d[_0x3e7a72]={

}),_0x487494=_0x3a6283[_0x3f589d['uniqueID']]||(_0x3a6283[_0x3f589d['uniqueID']]={

}),_0x576483&&_0x576483===_0x3f589d['nodeName']['toLowerCase']())_0x3f589d=_0x3f589d[_0xc8d40a]||_0x3f589d;
else{
if((_0x1e9704=_0x487494[_0x6bfc19])&&_0x1e9704[0x0]===_0x1b61c4&&_0x1e9704[0x1]===_0x3b7568)return _0x1954ff[0x2]=_0x1e9704[0x2];
if(_0x487494[_0x6bfc19]=_0x1954ff,_0x1954ff[0x2]=_0x1fac4d(_0x3f589d,_0x529d59,_0x55c6f0))return!0x0;

}return!0x1;

};

},_0x1efd70=function(_0x102d8d){
return 0x1<_0x102d8d['length']?function(_0x1e69f7,_0x2355f2,_0x10c78b){
for(var _0x2f9693=_0x102d8d['length'];
_0x2f9693--;
)if(!_0x102d8d[_0x2f9693](_0x1e69f7,_0x2355f2,_0x10c78b))return!0x1;
return!0x0;

}:_0x102d8d[0x0];

},_0x4bdac5=function(_0x50a234,_0x42ba28,_0x14a735,_0x573d25,_0xe80175){
for(var _0x227197,_0x5f13dc=[],_0x55c679=0x0,_0x51e8bd=_0x50a234['length'],_0x441053=null!=_0x42ba28;
_0x55c679<_0x51e8bd;
_0x55c679++)(_0x227197=_0x50a234[_0x55c679])&&(_0x14a735&&!_0x14a735(_0x227197,_0x573d25,_0xe80175)||(_0x5f13dc['push'](_0x227197),_0x441053&&_0x42ba28['push'](_0x55c679)));
return _0x5f13dc;

},_0x5aaa25=function(_0x452ccd,_0x18c714,_0x15395e,_0xaa0ce9,_0x37452f,_0x45601e){
return _0xaa0ce9&&!_0xaa0ce9[_0x3e7a72]&&(_0xaa0ce9=_0x5aaa25(_0xaa0ce9)),_0x37452f&&!_0x37452f[_0x3e7a72]&&(_0x37452f=_0x5aaa25(_0x37452f,_0x45601e)),_0x44713a(function(_0x5990ce,_0x228b73,_0x5dcfb0,_0x4ff868){
var _0x243a8b,_0x617de3,_0x3850bf=[],_0x3e11fd=[],_0x5d9e35=_0x228b73['length'],_0x15fa2f;
if(!(_0x15fa2f=_0x5990ce)){
_0x15fa2f=_0x18c714||'*';
for(var _0x2206b1=_0x5dcfb0['nodeType']?[_0x5dcfb0]:_0x5dcfb0,_0x57d2b9=[],_0x3bee0c=0x0,_0x52830b=_0x2206b1['length'];
_0x3bee0c<_0x52830b;
_0x3bee0c++)_0x38b6d9(_0x15fa2f,_0x2206b1[_0x3bee0c],_0x57d2b9);
_0x15fa2f=_0x57d2b9;

}_0x15fa2f=!_0x452ccd||!_0x5990ce&&_0x18c714?_0x15fa2f:_0x4bdac5(_0x15fa2f,_0x3850bf,_0x452ccd,_0x5dcfb0,_0x4ff868);
_0x2206b1=_0x15395e?_0x37452f||(_0x5990ce?_0x452ccd:_0x5d9e35||_0xaa0ce9)?[]:_0x228b73:_0x15fa2f;
if(_0x15395e&&_0x15395e(_0x15fa2f,_0x2206b1,_0x5dcfb0,_0x4ff868),_0xaa0ce9){
_0x243a8b=_0x4bdac5(_0x2206b1,_0x3e11fd);
_0xaa0ce9(_0x243a8b,[],_0x5dcfb0,_0x4ff868);
for(_0x5dcfb0=_0x243a8b['length'];
_0x5dcfb0--;
)(_0x617de3=_0x243a8b[_0x5dcfb0])&&(_0x2206b1[_0x3e11fd[_0x5dcfb0]]=!(_0x15fa2f[_0x3e11fd[_0x5dcfb0]]=_0x617de3));

}if(_0x5990ce){
if(_0x37452f||_0x452ccd){
if(_0x37452f){
_0x243a8b=[];
for(_0x5dcfb0=_0x2206b1['length'];
_0x5dcfb0--;
)(_0x617de3=_0x2206b1[_0x5dcfb0])&&_0x243a8b['push'](_0x15fa2f[_0x5dcfb0]=_0x617de3);
_0x37452f(null,_0x2206b1=[],_0x243a8b,_0x4ff868);

}for(_0x5dcfb0=_0x2206b1['length'];
_0x5dcfb0--;
)(_0x617de3=_0x2206b1[_0x5dcfb0])&&-0x1<(_0x243a8b=_0x37452f?_0x24bf39(_0x5990ce,_0x617de3):_0x3850bf[_0x5dcfb0])&&(_0x5990ce[_0x243a8b]=!(_0x228b73[_0x243a8b]=_0x617de3));

}
}else _0x2206b1=_0x4bdac5(_0x2206b1===_0x228b73?_0x2206b1['splice'](_0x5d9e35,_0x2206b1['length']):_0x2206b1),_0x37452f?_0x37452f(null,_0x228b73,_0x2206b1,_0x4ff868):_0x5b001b['apply'](_0x228b73,_0x2206b1);

});

},_0x2c5c1a=function(_0x5f1528){
var _0x220f78,_0x1427ad,_0x2a7ae2,_0x443321=_0x5f1528['length'],_0x386649=_0x4ebb94['relative'][_0x5f1528[0x0]['type']];
_0x1427ad=_0x386649||_0x4ebb94['relative']['\x20'];
for(var _0x1b1431=_0x386649?0x1:0x0,_0x577d33=_0x546cc1(function(_0x4bae29){
return _0x4bae29===_0x220f78;

},_0x1427ad,!0x0),_0x30bbaa=_0x546cc1(function(_0x5d9c03){
return-0x1<_0x24bf39(_0x220f78,_0x5d9c03);

},_0x1427ad,!0x0),_0x52f3cb=[function(_0x22b0bc,_0x4ee869,_0x2b5977){
_0x22b0bc=!_0x386649&&(_0x2b5977||_0x4ee869!==_0x331761)||((_0x220f78=_0x4ee869)['nodeType']?_0x577d33(_0x22b0bc,_0x4ee869,_0x2b5977):_0x30bbaa(_0x22b0bc,_0x4ee869,_0x2b5977));
return _0x220f78=null,_0x22b0bc;

}];
_0x1b1431<_0x443321;
_0x1b1431++)if(_0x1427ad=_0x4ebb94['relative'][_0x5f1528[_0x1b1431]['type']])_0x52f3cb=[_0x546cc1(_0x1efd70(_0x52f3cb),_0x1427ad)];
else{
if(_0x1427ad=_0x4ebb94['filter'][_0x5f1528[_0x1b1431]['type']]['apply'](null,_0x5f1528[_0x1b1431]['matches']),_0x1427ad[_0x3e7a72]){
for(_0x2a7ae2=++_0x1b1431;
_0x2a7ae2<_0x443321&&!_0x4ebb94['relative'][_0x5f1528[_0x2a7ae2]['type']];
_0x2a7ae2++);
return _0x5aaa25(0x1<_0x1b1431&&_0x1efd70(_0x52f3cb),0x1<_0x1b1431&&_0x4b8f41(_0x5f1528['slice'](0x0,_0x1b1431-0x1)['concat']({
'value':'\x20'===_0x5f1528[_0x1b1431-0x2]['type']?'*':''
}))['replace'](_0x24e281,'$1'),_0x1427ad,_0x1b1431<_0x2a7ae2&&_0x2c5c1a(_0x5f1528['slice'](_0x1b1431,_0x2a7ae2)),_0x2a7ae2<_0x443321&&_0x2c5c1a(_0x5f1528=_0x5f1528['slice'](_0x2a7ae2)),_0x2a7ae2<_0x443321&&_0x4b8f41(_0x5f1528));

}_0x52f3cb['push'](_0x1427ad);

}return _0x1efd70(_0x52f3cb);

},_0xbec30c,_0x4b40ee,_0x4ebb94,_0x36ecc6,_0x451b92,_0x292fb5,_0x3be405,_0x56ec6f,_0x331761,_0x49986d,_0x4325e1,_0x535a3b,_0x21fd1e,_0x22efd3,_0x3adde3,_0x179570,_0x420b20,_0x291a8a,_0xfe21c8,_0x3e7a72='sizzle'+0x1*new Date(),_0x453af3=_0x376078['document'],_0x1b61c4=0x0,_0x68ee8d=0x0,_0x3936ff=_0x12d456(),_0x28766d=_0x12d456(),_0x4dc4f2=_0x12d456(),_0x155a28=function(_0x3d190f,_0x267f47){
return _0x3d190f===_0x267f47&&(_0x4325e1=!0x0),0x0;

},_0x99ee31={

}['hasOwnProperty'],_0x9dfbb4=[],_0x24123b=_0x9dfbb4['pop'],_0x2323cd=_0x9dfbb4['push'],_0x5b001b=_0x9dfbb4['push'],_0x167170=_0x9dfbb4['slice'],_0x24bf39=function(_0x5cd413,_0x4dd710){
for(var _0x31fd5a=0x0,_0xf2bc84=_0x5cd413['length'];
_0x31fd5a<_0xf2bc84;
_0x31fd5a++)if(_0x5cd413[_0x31fd5a]===_0x4dd710)return _0x31fd5a;
return-0x1;

},_0x283c50=/[\x20\t\r\n\f]+/g,_0x24e281=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x25bc33=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x1230e7=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x3baa0d=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x341bec=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x3e6a2b=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x18e799={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x1eb9ad=/^(?:input|select|textarea|button)$/i,_0x4f6c9a=/^h\d$/i,_0x52f237=/^[^{
]+\{
\s*\[native \w/,_0x2f80fd=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x4ed7e6=/[+~]/,_0x6cf574=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x22b4c4=function(_0xb35812,_0x5e1502,_0x424e7e){
_0xb35812='0x'+_0x5e1502-0x10000;
return _0xb35812!==_0xb35812||_0x424e7e?_0x5e1502:0x0>_0xb35812?String['fromCharCode'](_0xb35812+0x10000):String['fromCharCode'](_0xb35812>>0xa|0xd800,0x3ff&_0xb35812|0xdc00);

},_0x5eee6c=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x18d5c9=function(_0xa176e3,_0x2040a1){
return _0x2040a1?' '===_0xa176e3?'�':_0xa176e3['slice'](0x0,-0x1)+'\x5c'+_0xa176e3['charCodeAt'](_0xa176e3['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0xa176e3;

},_0x13eaa9=function(){
_0x535a3b();

},_0x7476f7=_0x546cc1(function(_0xe88d1f){
return!0x0===_0xe88d1f['disabled']&&('form'in _0xe88d1f||'label'in _0xe88d1f);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x5b001b['apply'](_0x9dfbb4=_0x167170['call'](_0x453af3['childNodes']),_0x453af3['childNodes']),_0x9dfbb4[_0x453af3['childNodes']['length']]['nodeType'];

}catch(_0x444afb){
_0x5b001b={
'apply':_0x9dfbb4['length']?function(_0x114b7f,_0x19198f){
_0x2323cd['apply'](_0x114b7f,_0x167170['call'](_0x19198f));

}:function(_0x4115e4,_0x4b9cfd){
for(var _0x2d9662=_0x4115e4['length'],_0xd3a24a=0x0;
_0x4115e4[_0x2d9662++]=_0x4b9cfd[_0xd3a24a++];
);
_0x4115e4['length']=_0x2d9662-0x1;

}
};

}_0x4b40ee=_0x38b6d9['support']={

};
_0x451b92=_0x38b6d9['isXML']=function(_0x1b957c){
_0x1b957c=_0x1b957c&&(_0x1b957c['ownerDocument']||_0x1b957c)['documentElement'];
return!!_0x1b957c&&'HTML'!==_0x1b957c['nodeName'];

};
_0x535a3b=_0x38b6d9['setDocument']=function(_0x491e32){
var _0x46b9e9,_0x4ef987;
_0x491e32=_0x491e32?_0x491e32['ownerDocument']||_0x491e32:_0x453af3;
return _0x491e32!==_0x21fd1e&&0x9===_0x491e32['nodeType']&&_0x491e32['documentElement']?(_0x21fd1e=_0x491e32,_0x22efd3=_0x21fd1e['documentElement'],_0x3adde3=!_0x451b92(_0x21fd1e),_0x453af3!==_0x21fd1e&&(_0x4ef987=_0x21fd1e['defaultView'])&&_0x4ef987['top']!==_0x4ef987&&(_0x4ef987['addEventListener']?_0x4ef987['addEventListener']('unload',_0x13eaa9,!0x1):_0x4ef987['attachEvent']&&_0x4ef987['attachEvent']('onunload',_0x13eaa9)),_0x4b40ee['attributes']=_0x1e037d(function(_0x5271b6){
return _0x5271b6['className']='i',!_0x5271b6['getAttribute']('className');

}),_0x4b40ee['getElementsByTagName']=_0x1e037d(function(_0x258764){
return _0x258764['appendChild'](_0x21fd1e['createComment']('')),!_0x258764['getElementsByTagName']('*')['length'];

}),_0x4b40ee['getElementsByClassName']=_0x52f237['test'](_0x21fd1e['getElementsByClassName']),_0x4b40ee['getById']=_0x1e037d(function(_0x5683db){
return _0x22efd3['appendChild'](_0x5683db)['id']=_0x3e7a72,!_0x21fd1e['getElementsByName']||!_0x21fd1e['getElementsByName'](_0x3e7a72)['length'];

}),_0x4b40ee['getById']?(_0x4ebb94['filter']['ID']=function(_0x35cd86){
var _0x30ee5c=_0x35cd86['replace'](_0x6cf574,_0x22b4c4);
return function(_0x475bc1){
return _0x475bc1['getAttribute']('id')===_0x30ee5c;

};

},_0x4ebb94['find']['ID']=function(_0x431d7c,_0x4ca704){
if('undefined'!=typeof _0x4ca704['getElementById']&&_0x3adde3){
var _0x271ae1=_0x4ca704['getElementById'](_0x431d7c);
return _0x271ae1?[_0x271ae1]:[];

}
}):(_0x4ebb94['filter']['ID']=function(_0x50fa1b){
var _0x22be8c=_0x50fa1b['replace'](_0x6cf574,_0x22b4c4);
return function(_0x37659a){
return(_0x37659a='undefined'!=typeof _0x37659a['getAttributeNode']&&_0x37659a['getAttributeNode']('id'))&&_0x37659a['value']===_0x22be8c;

};

},_0x4ebb94['find']['ID']=function(_0x3b8662,_0x1de8bc){
if('undefined'!=typeof _0x1de8bc['getElementById']&&_0x3adde3){
var _0x16a88d,_0x5a45f3,_0x5bbcea,_0x3b5f23=_0x1de8bc['getElementById'](_0x3b8662);
if(_0x3b5f23){
if(_0x16a88d=_0x3b5f23['getAttributeNode']('id'),_0x16a88d&&_0x16a88d['value']===_0x3b8662)return[_0x3b5f23];
_0x5bbcea=_0x1de8bc['getElementsByName'](_0x3b8662);
for(_0x5a45f3=0x0;
_0x3b5f23=_0x5bbcea[_0x5a45f3++];
)if(_0x16a88d=_0x3b5f23['getAttributeNode']('id'),_0x16a88d&&_0x16a88d['value']===_0x3b8662)return[_0x3b5f23];

}return[];

}
}),_0x4ebb94['find']['TAG']=_0x4b40ee['getElementsByTagName']?function(_0xd0c280,_0x2bc4ae){
return'undefined'!=typeof _0x2bc4ae['getElementsByTagName']?_0x2bc4ae['getElementsByTagName'](_0xd0c280):_0x4b40ee['qsa']?_0x2bc4ae['querySelectorAll'](_0xd0c280):void 0x0;

}:function(_0xdb7de,_0x51087b){
var _0x1369d0,_0x2a399c=[],_0x23c2ab=0x0,_0x1272c9=_0x51087b['getElementsByTagName'](_0xdb7de);
if('*'===_0xdb7de){
for(;
_0x1369d0=_0x1272c9[_0x23c2ab++];
)0x1===_0x1369d0['nodeType']&&_0x2a399c['push'](_0x1369d0);
return _0x2a399c;

}return _0x1272c9;

},_0x4ebb94['find']['CLASS']=_0x4b40ee['getElementsByClassName']&&function(_0x21d0dc,_0x48c2d6){
if('undefined'!=typeof _0x48c2d6['getElementsByClassName']&&_0x3adde3)return _0x48c2d6['getElementsByClassName'](_0x21d0dc);

},_0x420b20=[],_0x179570=[],(_0x4b40ee['qsa']=_0x52f237['test'](_0x21fd1e['querySelectorAll']))&&(_0x1e037d(function(_0x415b1b){
_0x22efd3['appendChild'](_0x415b1b)['innerHTML']='<a\x20id=\x27'+_0x3e7a72+'\x27></a><select\x20id=\x27'+_0x3e7a72+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x415b1b['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x179570['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x415b1b['querySelectorAll']('[selected]')['length']||_0x179570['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x415b1b['querySelectorAll']('[id~='+_0x3e7a72+'-]')['length']||_0x179570['push']('~=');
_0x415b1b['querySelectorAll'](':checked')['length']||_0x179570['push'](':checked');
_0x415b1b['querySelectorAll']('a#'+_0x3e7a72+'+*')['length']||_0x179570['push']('.#.+[+~]');

}),_0x1e037d(function(_0x1ab5c4){
_0x1ab5c4['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x17ad9e=_0x21fd1e['createElement']('input');
_0x17ad9e['setAttribute']('type','hidden');
_0x1ab5c4['appendChild'](_0x17ad9e)['setAttribute']('name','D');
_0x1ab5c4['querySelectorAll']('[name=d]')['length']&&_0x179570['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x1ab5c4['querySelectorAll'](':enabled')['length']&&_0x179570['push'](':enabled',':disabled');
_0x22efd3['appendChild'](_0x1ab5c4)['disabled']=!0x0;
0x2!==_0x1ab5c4['querySelectorAll'](':disabled')['length']&&_0x179570['push'](':enabled',':disabled');
_0x1ab5c4['querySelectorAll']('*,:x');
_0x179570['push'](',.*:');

})),(_0x4b40ee['matchesSelector']=_0x52f237['test'](_0x291a8a=_0x22efd3['matches']||_0x22efd3['webkitMatchesSelector']||_0x22efd3['mozMatchesSelector']||_0x22efd3['oMatchesSelector']||_0x22efd3['msMatchesSelector']))&&_0x1e037d(function(_0x22948e){
_0x4b40ee['disconnectedMatch']=_0x291a8a['call'](_0x22948e,'*');
_0x291a8a['call'](_0x22948e,'[s!=\x27\x27]:x');
_0x420b20['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x179570=_0x179570['length']&&RegExp(_0x179570['join']('|')),_0x420b20=_0x420b20['length']&&RegExp(_0x420b20['join']('|')),_0x46b9e9=_0x52f237['test'](_0x22efd3['compareDocumentPosition']),_0xfe21c8=_0x46b9e9||_0x52f237['test'](_0x22efd3['contains'])?function(_0x4ca93d,_0x26550b){
var _0xf4ac53=0x9===_0x4ca93d['nodeType']?_0x4ca93d['documentElement']:_0x4ca93d,_0x153a8c=_0x26550b&&_0x26550b['parentNode'];
return _0x4ca93d===_0x153a8c||!(!_0x153a8c||0x1!==_0x153a8c['nodeType']||!(_0xf4ac53['contains']?_0xf4ac53['contains'](_0x153a8c):_0x4ca93d['compareDocumentPosition']&&0x10&_0x4ca93d['compareDocumentPosition'](_0x153a8c)));

}:function(_0x596043,_0x48833f){
if(_0x48833f)for(;
_0x48833f=_0x48833f['parentNode'];
)if(_0x48833f===_0x596043)return!0x0;
return!0x1;

},_0x155a28=_0x46b9e9?function(_0x5602da,_0x4c17ff){
if(_0x5602da===_0x4c17ff)return _0x4325e1=!0x0,0x0;
var _0x392179=!_0x5602da['compareDocumentPosition']-!_0x4c17ff['compareDocumentPosition'];
return _0x392179?_0x392179:(_0x392179=(_0x5602da['ownerDocument']||_0x5602da)===(_0x4c17ff['ownerDocument']||_0x4c17ff)?_0x5602da['compareDocumentPosition'](_0x4c17ff):0x1,0x1&_0x392179||!_0x4b40ee['sortDetached']&&_0x4c17ff['compareDocumentPosition'](_0x5602da)===_0x392179?_0x5602da===_0x21fd1e||_0x5602da['ownerDocument']===_0x453af3&&_0xfe21c8(_0x453af3,_0x5602da)?-0x1:_0x4c17ff===_0x21fd1e||_0x4c17ff['ownerDocument']===_0x453af3&&_0xfe21c8(_0x453af3,_0x4c17ff)?0x1:_0x49986d?_0x24bf39(_0x49986d,_0x5602da)-_0x24bf39(_0x49986d,_0x4c17ff):0x0:0x4&_0x392179?-0x1:0x1);

}:function(_0x4fa60b,_0x4d1aef){
if(_0x4fa60b===_0x4d1aef)return _0x4325e1=!0x0,0x0;
var _0x1b113c,_0x6155ac=0x0;
_0x1b113c=_0x4fa60b['parentNode'];
var _0x577891=_0x4d1aef['parentNode'],_0x23e211=[_0x4fa60b],_0x5d3f5b=[_0x4d1aef];
if(!_0x1b113c||!_0x577891)return _0x4fa60b===_0x21fd1e?-0x1:_0x4d1aef===_0x21fd1e?0x1:_0x1b113c?-0x1:_0x577891?0x1:_0x49986d?_0x24bf39(_0x49986d,_0x4fa60b)-_0x24bf39(_0x49986d,_0x4d1aef):0x0;
if(_0x1b113c===_0x577891)return _0x170e96(_0x4fa60b,_0x4d1aef);
for(_0x1b113c=_0x4fa60b;
_0x1b113c=_0x1b113c['parentNode'];
)_0x23e211['unshift'](_0x1b113c);
for(_0x1b113c=_0x4d1aef;
_0x1b113c=_0x1b113c['parentNode'];
)_0x5d3f5b['unshift'](_0x1b113c);
for(;
_0x23e211[_0x6155ac]===_0x5d3f5b[_0x6155ac];
)_0x6155ac++;
return _0x6155ac?_0x170e96(_0x23e211[_0x6155ac],_0x5d3f5b[_0x6155ac]):_0x23e211[_0x6155ac]===_0x453af3?-0x1:_0x5d3f5b[_0x6155ac]===_0x453af3?0x1:0x0;

},_0x21fd1e):_0x21fd1e;

};
_0x38b6d9['matches']=function(_0x5a02c3,_0x5bac82){
return _0x38b6d9(_0x5a02c3,null,null,_0x5bac82);

};
_0x38b6d9['matchesSelector']=function(_0x2f6f8d,_0x2c1d22){
if((_0x2f6f8d['ownerDocument']||_0x2f6f8d)!==_0x21fd1e&&_0x535a3b(_0x2f6f8d),_0x2c1d22=_0x2c1d22['replace'](_0x3baa0d,'=\x27$1\x27]'),_0x4b40ee['matchesSelector']&&_0x3adde3&&!_0x4dc4f2[_0x2c1d22+'\x20']&&(!_0x420b20||!_0x420b20['test'](_0x2c1d22))&&(!_0x179570||!_0x179570['test'](_0x2c1d22)))try{
var _0x4ba7db=_0x291a8a['call'](_0x2f6f8d,_0x2c1d22);
if(_0x4ba7db||_0x4b40ee['disconnectedMatch']||_0x2f6f8d['document']&&0xb!==_0x2f6f8d['document']['nodeType'])return _0x4ba7db;

}catch(_0x21f660){

}return 0x0<_0x38b6d9(_0x2c1d22,_0x21fd1e,null,[_0x2f6f8d])['length'];

};
_0x38b6d9['contains']=function(_0xfe650a,_0x3575fa){
return(_0xfe650a['ownerDocument']||_0xfe650a)!==_0x21fd1e&&_0x535a3b(_0xfe650a),_0xfe21c8(_0xfe650a,_0x3575fa);

};
_0x38b6d9['attr']=function(_0x3b4633,_0x5c23f4){
(_0x3b4633['ownerDocument']||_0x3b4633)!==_0x21fd1e&&_0x535a3b(_0x3b4633);
var _0x453d3d=_0x4ebb94['attrHandle'][_0x5c23f4['toLowerCase']()],_0x453d3d=_0x453d3d&&_0x99ee31['call'](_0x4ebb94['attrHandle'],_0x5c23f4['toLowerCase']())?_0x453d3d(_0x3b4633,_0x5c23f4,!_0x3adde3):void 0x0;
return void 0x0!==_0x453d3d?_0x453d3d:_0x4b40ee['attributes']||!_0x3adde3?_0x3b4633['getAttribute'](_0x5c23f4):(_0x453d3d=_0x3b4633['getAttributeNode'](_0x5c23f4))&&_0x453d3d['specified']?_0x453d3d['value']:null;

};
_0x38b6d9['escape']=function(_0x5d7ca3){
return(_0x5d7ca3+'')['replace'](_0x5eee6c,_0x18d5c9);

};
_0x38b6d9['error']=function(_0x7c3dc5){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x7c3dc5);

};
_0x38b6d9['uniqueSort']=function(_0x36b1d9){
var _0x4cc224,_0x22e58c=[],_0x387b20=0x0,_0x10a62f=0x0;
if(_0x4325e1=!_0x4b40ee['detectDuplicates'],_0x49986d=!_0x4b40ee['sortStable']&&_0x36b1d9['slice'](0x0),_0x36b1d9['sort'](_0x155a28),_0x4325e1){
for(;
_0x4cc224=_0x36b1d9[_0x10a62f++];
)_0x4cc224===_0x36b1d9[_0x10a62f]&&(_0x387b20=_0x22e58c['push'](_0x10a62f));
for(;
_0x387b20--;
)_0x36b1d9['splice'](_0x22e58c[_0x387b20],0x1);

}return _0x49986d=null,_0x36b1d9;

};
_0x36ecc6=_0x38b6d9['getText']=function(_0x1ec4c5){
var _0x59d392,_0x5e823d='',_0x507349=0x0;
if(_0x59d392=_0x1ec4c5['nodeType'])if(0x1===_0x59d392||0x9===_0x59d392||0xb===_0x59d392){
if('string'==typeof _0x1ec4c5['textContent'])return _0x1ec4c5['textContent'];
for(_0x1ec4c5=_0x1ec4c5['firstChild'];
_0x1ec4c5;
_0x1ec4c5=_0x1ec4c5['nextSibling'])_0x5e823d+=_0x36ecc6(_0x1ec4c5);

}else{
if(0x3===_0x59d392||0x4===_0x59d392)return _0x1ec4c5['nodeValue'];

}else for(;
_0x59d392=_0x1ec4c5[_0x507349++];
)_0x5e823d+=_0x36ecc6(_0x59d392);
return _0x5e823d;

};
_0x4ebb94=_0x38b6d9['selectors']={
'cacheLength':0x32,'createPseudo':_0x44713a,'match':_0x18e799,'attrHandle':{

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
'ATTR':function(_0xfa9072){
return _0xfa9072[0x1]=_0xfa9072[0x1]['replace'](_0x6cf574,_0x22b4c4),_0xfa9072[0x3]=(_0xfa9072[0x3]||_0xfa9072[0x4]||_0xfa9072[0x5]||'')['replace'](_0x6cf574,_0x22b4c4),'~='===_0xfa9072[0x2]&&(_0xfa9072[0x3]='\x20'+_0xfa9072[0x3]+'\x20'),_0xfa9072['slice'](0x0,0x4);

},'CHILD':function(_0x3d52fd){
return _0x3d52fd[0x1]=_0x3d52fd[0x1]['toLowerCase'](),'nth'===_0x3d52fd[0x1]['slice'](0x0,0x3)?(_0x3d52fd[0x3]||_0x38b6d9['error'](_0x3d52fd[0x0]),_0x3d52fd[0x4]=+(_0x3d52fd[0x4]?_0x3d52fd[0x5]+(_0x3d52fd[0x6]||0x1):0x2*('even'===_0x3d52fd[0x3]||'odd'===_0x3d52fd[0x3])),_0x3d52fd[0x5]=+(_0x3d52fd[0x7]+_0x3d52fd[0x8]||'odd'===_0x3d52fd[0x3])):_0x3d52fd[0x3]&&_0x38b6d9['error'](_0x3d52fd[0x0]),_0x3d52fd;

},'PSEUDO':function(_0x5e0f56){
var _0x3eb962,_0x5cedc2=!_0x5e0f56[0x6]&&_0x5e0f56[0x2];
return _0x18e799['CHILD']['test'](_0x5e0f56[0x0])?null:(_0x5e0f56[0x3]?_0x5e0f56[0x2]=_0x5e0f56[0x4]||_0x5e0f56[0x5]||'':_0x5cedc2&&_0x341bec['test'](_0x5cedc2)&&(_0x3eb962=_0x292fb5(_0x5cedc2,!0x0))&&(_0x3eb962=_0x5cedc2['indexOf'](')',_0x5cedc2['length']-_0x3eb962)-_0x5cedc2['length'])&&(_0x5e0f56[0x0]=_0x5e0f56[0x0]['slice'](0x0,_0x3eb962),_0x5e0f56[0x2]=_0x5cedc2['slice'](0x0,_0x3eb962)),_0x5e0f56['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0xf20352){
var _0x3e2f3d=_0xf20352['replace'](_0x6cf574,_0x22b4c4)['toLowerCase']();
return'*'===_0xf20352?function(){
return!0x0;

}:function(_0x412b4c){
return _0x412b4c['nodeName']&&_0x412b4c['nodeName']['toLowerCase']()===_0x3e2f3d;

};

},'CLASS':function(_0x5e4964){
var _0x727add=_0x3936ff[_0x5e4964+'\x20'];
return _0x727add||(_0x727add=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x5e4964+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x3936ff(_0x5e4964,function(_0x112405){
return _0x727add['test']('string'==typeof _0x112405['className']&&_0x112405['className']||'undefined'!=typeof _0x112405['getAttribute']&&_0x112405['getAttribute']('class')||'');

});

},'ATTR':function(_0x2fee00,_0x25f609,_0x663d99){
return function(_0x16d778){
_0x16d778=_0x38b6d9['attr'](_0x16d778,_0x2fee00);
return null==_0x16d778?'!='===_0x25f609:!_0x25f609||(_0x16d778+='','='===_0x25f609?_0x16d778===_0x663d99:'!='===_0x25f609?_0x16d778!==_0x663d99:'^='===_0x25f609?_0x663d99&&0x0===_0x16d778['indexOf'](_0x663d99):'*='===_0x25f609?_0x663d99&&-0x1<_0x16d778['indexOf'](_0x663d99):'$='===_0x25f609?_0x663d99&&_0x16d778['slice'](-_0x663d99['length'])===_0x663d99:'~='===_0x25f609?-0x1<('\x20'+_0x16d778['replace'](_0x283c50,'\x20')+'\x20')['indexOf'](_0x663d99):'|='===_0x25f609&&(_0x16d778===_0x663d99||_0x16d778['slice'](0x0,_0x663d99['length']+0x1)===_0x663d99+'-'));

};

},'CHILD':function(_0x571611,_0x1de8cf,_0x387339,_0x45a294,_0x1f2ab9){
var _0x3042c1='nth'!==_0x571611['slice'](0x0,0x3),_0x217128='last'!==_0x571611['slice'](-0x4),_0x4d4657='of-type'===_0x1de8cf;
return 0x1===_0x45a294&&0x0===_0x1f2ab9?function(_0x3b86f6){
return!!_0x3b86f6['parentNode'];

}:function(_0x28a07e,_0x3e179f,_0x1cbd8c){
var _0x562e16,_0x3db48d,_0x25fdc3,_0x1e778b,_0x2b8497,_0x10f21e;
_0x3e179f=_0x3042c1!==_0x217128?'nextSibling':'previousSibling';
var _0xccd387=_0x28a07e['parentNode'],_0x1901a2=_0x4d4657&&_0x28a07e['nodeName']['toLowerCase']();
_0x1cbd8c=!_0x1cbd8c&&!_0x4d4657;
var _0x329e2a=!0x1;
if(_0xccd387){
if(_0x3042c1){
for(;
_0x3e179f;
){
for(_0x1e778b=_0x28a07e;
_0x1e778b=_0x1e778b[_0x3e179f];
)if(_0x4d4657?_0x1e778b['nodeName']['toLowerCase']()===_0x1901a2:0x1===_0x1e778b['nodeType'])return!0x1;
_0x10f21e=_0x3e179f='only'===_0x571611&&!_0x10f21e&&'nextSibling';

}return!0x0;

}if(_0x10f21e=[_0x217128?_0xccd387['firstChild']:_0xccd387['lastChild']],_0x217128&&_0x1cbd8c){
_0x1e778b=_0xccd387;
_0x25fdc3=_0x1e778b[_0x3e7a72]||(_0x1e778b[_0x3e7a72]={

});
_0x3db48d=_0x25fdc3[_0x1e778b['uniqueID']]||(_0x25fdc3[_0x1e778b['uniqueID']]={

});
_0x562e16=_0x3db48d[_0x571611]||[];
_0x329e2a=(_0x2b8497=_0x562e16[0x0]===_0x1b61c4&&_0x562e16[0x1])&&_0x562e16[0x2];
for(_0x1e778b=_0x2b8497&&_0xccd387['childNodes'][_0x2b8497];
_0x1e778b=++_0x2b8497&&_0x1e778b&&_0x1e778b[_0x3e179f]||(_0x329e2a=_0x2b8497=0x0)||_0x10f21e['pop']();
)if(0x1===_0x1e778b['nodeType']&&++_0x329e2a&&_0x1e778b===_0x28a07e){
_0x3db48d[_0x571611]=[_0x1b61c4,_0x2b8497,_0x329e2a];
break;

}
}else if(_0x1cbd8c&&(_0x1e778b=_0x28a07e,_0x25fdc3=_0x1e778b[_0x3e7a72]||(_0x1e778b[_0x3e7a72]={

}),_0x3db48d=_0x25fdc3[_0x1e778b['uniqueID']]||(_0x25fdc3[_0x1e778b['uniqueID']]={

}),_0x562e16=_0x3db48d[_0x571611]||[],_0x2b8497=_0x562e16[0x0]===_0x1b61c4&&_0x562e16[0x1],_0x329e2a=_0x2b8497),!0x1===_0x329e2a)for(;
(_0x1e778b=++_0x2b8497&&_0x1e778b&&_0x1e778b[_0x3e179f]||(_0x329e2a=_0x2b8497=0x0)||_0x10f21e['pop']())&&(!(_0x4d4657?_0x1e778b['nodeName']['toLowerCase']()===_0x1901a2:0x1===_0x1e778b['nodeType'])||!++_0x329e2a||!(_0x1cbd8c&&(_0x25fdc3=_0x1e778b[_0x3e7a72]||(_0x1e778b[_0x3e7a72]={

}),_0x3db48d=_0x25fdc3[_0x1e778b['uniqueID']]||(_0x25fdc3[_0x1e778b['uniqueID']]={

}),_0x3db48d[_0x571611]=[_0x1b61c4,_0x329e2a]),_0x1e778b===_0x28a07e));
);
return _0x329e2a-=_0x1f2ab9,_0x329e2a===_0x45a294||0x0===_0x329e2a%_0x45a294&&0x0<=_0x329e2a/_0x45a294;

}
};

},'PSEUDO':function(_0x18272c,_0x5bfc23){
var _0x33e7a2,_0x2dfb3a=_0x4ebb94['pseudos'][_0x18272c]||_0x4ebb94['setFilters'][_0x18272c['toLowerCase']()]||_0x38b6d9['error']('unsupported\x20pseudo:\x20'+_0x18272c);
return _0x2dfb3a[_0x3e7a72]?_0x2dfb3a(_0x5bfc23):0x1<_0x2dfb3a['length']?(_0x33e7a2=[_0x18272c,_0x18272c,'',_0x5bfc23],_0x4ebb94['setFilters']['hasOwnProperty'](_0x18272c['toLowerCase']())?_0x44713a(function(_0x4532a2,_0x421452){
for(var _0x4791a7,_0xc990b3=_0x2dfb3a(_0x4532a2,_0x5bfc23),_0x41da2f=_0xc990b3['length'];
_0x41da2f--;
)_0x4791a7=_0x24bf39(_0x4532a2,_0xc990b3[_0x41da2f]),_0x4532a2[_0x4791a7]=!(_0x421452[_0x4791a7]=_0xc990b3[_0x41da2f]);

}):function(_0x418497){
return _0x2dfb3a(_0x418497,0x0,_0x33e7a2);

}):_0x2dfb3a;

}
},'pseudos':{
'not':_0x44713a(function(_0xa075d1){
var _0x535bae=[],_0x3093a9=[],_0x4b0af1=_0x3be405(_0xa075d1['replace'](_0x24e281,'$1'));
return _0x4b0af1[_0x3e7a72]?_0x44713a(function(_0x4594db,_0x59f62e,_0x16fb6e,_0x98121c){
var _0x40ae48;
_0x16fb6e=_0x4b0af1(_0x4594db,null,_0x98121c,[]);
for(_0x98121c=_0x4594db['length'];
_0x98121c--;
)(_0x40ae48=_0x16fb6e[_0x98121c])&&(_0x4594db[_0x98121c]=!(_0x59f62e[_0x98121c]=_0x40ae48));

}):function(_0x535bb9,_0x378e2f,_0x2315a2){
return _0x535bae[0x0]=_0x535bb9,_0x4b0af1(_0x535bae,null,_0x2315a2,_0x3093a9),_0x535bae[0x0]=null,!_0x3093a9['pop']();

};

}),'has':_0x44713a(function(_0x565be5){
return function(_0x5d240c){
return 0x0<_0x38b6d9(_0x565be5,_0x5d240c)['length'];

};

}),'contains':_0x44713a(function(_0x1b288d){
return _0x1b288d=_0x1b288d['replace'](_0x6cf574,_0x22b4c4),function(_0x3dd518){
return-0x1<(_0x3dd518['textContent']||_0x3dd518['innerText']||_0x36ecc6(_0x3dd518))['indexOf'](_0x1b288d);

};

}),'lang':_0x44713a(function(_0x306145){
return _0x3e6a2b['test'](_0x306145||'')||_0x38b6d9['error']('unsupported\x20lang:\x20'+_0x306145),_0x306145=_0x306145['replace'](_0x6cf574,_0x22b4c4)['toLowerCase'](),function(_0x37fa55){
var _0x151334;
do if(_0x151334=_0x3adde3?_0x37fa55['lang']:_0x37fa55['getAttribute']('xml:lang')||_0x37fa55['getAttribute']('lang'))return _0x151334=_0x151334['toLowerCase'](),_0x151334===_0x306145||0x0===_0x151334['indexOf'](_0x306145+'-');
while((_0x37fa55=_0x37fa55['parentNode'])&&0x1===_0x37fa55['nodeType']);
return!0x1;

};

}),'target':function(_0x3fcadb){
var _0x34743e=_0x376078['location']&&_0x376078['location']['hash'];
return _0x34743e&&_0x34743e['slice'](0x1)===_0x3fcadb['id'];

},'root':function(_0x471cbd){
return _0x471cbd===_0x22efd3;

},'focus':function(_0x467d43){
return _0x467d43===_0x21fd1e['activeElement']&&(!_0x21fd1e['hasFocus']||_0x21fd1e['hasFocus']())&&!(!_0x467d43['type']&&!_0x467d43['href']&&!~_0x467d43['tabIndex']);

},'enabled':_0x4d3039(!0x1),'disabled':_0x4d3039(!0x0),'checked':function(_0x150019){
var _0x3df422=_0x150019['nodeName']['toLowerCase']();
return'input'===_0x3df422&&!!_0x150019['checked']||'option'===_0x3df422&&!!_0x150019['selected'];

},'selected':function(_0x5b4b1e){
return _0x5b4b1e['parentNode']&&_0x5b4b1e['parentNode']['selectedIndex'],!0x0===_0x5b4b1e['selected'];

},'empty':function(_0x366d0b){
for(_0x366d0b=_0x366d0b['firstChild'];
_0x366d0b;
_0x366d0b=_0x366d0b['nextSibling'])if(0x6>_0x366d0b['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x46cc1a){
return!_0x4ebb94['pseudos']['empty'](_0x46cc1a);

},'header':function(_0x4a2114){
return _0x4f6c9a['test'](_0x4a2114['nodeName']);

},'input':function(_0xb9ccba){
return _0x1eb9ad['test'](_0xb9ccba['nodeName']);

},'button':function(_0x26023e){
var _0x584e7e=_0x26023e['nodeName']['toLowerCase']();
return'input'===_0x584e7e&&'button'===_0x26023e['type']||'button'===_0x584e7e;

},'text':function(_0x54179d){
var _0x535815;
return'input'===_0x54179d['nodeName']['toLowerCase']()&&'text'===_0x54179d['type']&&(null==(_0x535815=_0x54179d['getAttribute']('type'))||'text'===_0x535815['toLowerCase']());

},'first':_0x3e49aa(function(){
return[0x0];

}),'last':_0x3e49aa(function(_0x3bf5d7,_0x496322){
return[_0x496322-0x1];

}),'eq':_0x3e49aa(function(_0x542baf,_0x5f5432,_0x33c966){
return[0x0>_0x33c966?_0x33c966+_0x5f5432:_0x33c966];

}),'even':_0x3e49aa(function(_0x16a61b,_0x49cb9f){
for(var _0x11cdcc=0x0;
_0x11cdcc<_0x49cb9f;
_0x11cdcc+=0x2)_0x16a61b['push'](_0x11cdcc);
return _0x16a61b;

}),'odd':_0x3e49aa(function(_0x34903d,_0x2bbd36){
for(var _0x53952a=0x1;
_0x53952a<_0x2bbd36;
_0x53952a+=0x2)_0x34903d['push'](_0x53952a);
return _0x34903d;

}),'lt':_0x3e49aa(function(_0x19f84f,_0x16b9c3,_0x3ecb9b){
for(_0x16b9c3=0x0>_0x3ecb9b?_0x3ecb9b+_0x16b9c3:_0x3ecb9b;
0x0<=--_0x16b9c3;
)_0x19f84f['push'](_0x16b9c3);
return _0x19f84f;

}),'gt':_0x3e49aa(function(_0x40cb87,_0x4a38ce,_0x2e2f7b){
for(_0x2e2f7b=0x0>_0x2e2f7b?_0x2e2f7b+_0x4a38ce:_0x2e2f7b;
++_0x2e2f7b<_0x4a38ce;
)_0x40cb87['push'](_0x2e2f7b);
return _0x40cb87;

})
}
};
_0x4ebb94['pseudos']['nth']=_0x4ebb94['pseudos']['eq'];
for(_0xbec30c in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x4ebb94['pseudos'][_0xbec30c]=_0x58e37c(_0xbec30c);
for(_0xbec30c in{
'submit':!0x0,'reset':!0x0
})_0x4ebb94['pseudos'][_0xbec30c]=_0x58389d(_0xbec30c);
_0x11e03e['prototype']=_0x4ebb94['filters']=_0x4ebb94['pseudos'];
_0x4ebb94['setFilters']=new _0x11e03e();
_0x292fb5=_0x38b6d9['tokenize']=function(_0xcdbbb2,_0x101444){
var _0x1f55a4,_0x2e2246,_0x1d25e4,_0x4652c3,_0x36b61e,_0x55e4d7,_0x42c7e5;
if(_0x36b61e=_0x28766d[_0xcdbbb2+'\x20'])return _0x101444?0x0:_0x36b61e['slice'](0x0);
_0x36b61e=_0xcdbbb2;
_0x55e4d7=[];
for(_0x42c7e5=_0x4ebb94['preFilter'];
_0x36b61e;
){
_0x1f55a4&&!(_0x2e2246=_0x25bc33['exec'](_0x36b61e))||(_0x2e2246&&(_0x36b61e=_0x36b61e['slice'](_0x2e2246[0x0]['length'])||_0x36b61e),_0x55e4d7['push'](_0x1d25e4=[]));
_0x1f55a4=!0x1;
(_0x2e2246=_0x1230e7['exec'](_0x36b61e))&&(_0x1f55a4=_0x2e2246['shift'](),_0x1d25e4['push']({
'value':_0x1f55a4,'type':_0x2e2246[0x0]['replace'](_0x24e281,'\x20')
}),_0x36b61e=_0x36b61e['slice'](_0x1f55a4['length']));
for(_0x4652c3 in _0x4ebb94['filter'])!(_0x2e2246=_0x18e799[_0x4652c3]['exec'](_0x36b61e))||_0x42c7e5[_0x4652c3]&&!(_0x2e2246=_0x42c7e5[_0x4652c3](_0x2e2246))||(_0x1f55a4=_0x2e2246['shift'](),_0x1d25e4['push']({
'value':_0x1f55a4,'type':_0x4652c3,'matches':_0x2e2246
}),_0x36b61e=_0x36b61e['slice'](_0x1f55a4['length']));
if(!_0x1f55a4)break;

}return _0x101444?_0x36b61e['length']:_0x36b61e?_0x38b6d9['error'](_0xcdbbb2):_0x28766d(_0xcdbbb2,_0x55e4d7)['slice'](0x0);

};
_0x3ec567=(_0x3be405=_0x38b6d9['compile']=function(_0x18c73c,_0x14552d){
var _0x128211,_0x4f248d=[],_0x12310f=[],_0x46b90f=_0x4dc4f2[_0x18c73c+'\x20'];
if(!_0x46b90f){
_0x14552d||(_0x14552d=_0x292fb5(_0x18c73c));
for(_0x128211=_0x14552d['length'];
_0x128211--;
)_0x46b90f=_0x2c5c1a(_0x14552d[_0x128211]),_0x46b90f[_0x3e7a72]?_0x4f248d['push'](_0x46b90f):_0x12310f['push'](_0x46b90f);
_0x128211=_0x4dc4f2;
var _0x4347b5=0x0<_0x4f248d['length'],_0x148bb1=0x0<_0x12310f['length'],_0x46b90f=function(_0x33c960,_0x8ac1ca,_0x1e8a4a,_0xc50ca6,_0x86e1e5){
var _0x214aef,_0x48e1d4,_0xe7bf51,_0x1a6b15=0x0,_0x172e37='0',_0xd45f7e=_0x33c960&&[],_0x28966c=[],_0x830f1b=_0x331761,_0x2b4a3f=_0x33c960||_0x148bb1&&_0x4ebb94['find']['TAG']('*',_0x86e1e5),_0xe82b92=_0x1b61c4+=null==_0x830f1b?0x1:Math['random']()||0.1,_0x531c08=_0x2b4a3f['length'];
for(_0x86e1e5&&(_0x331761=_0x8ac1ca===_0x21fd1e||_0x8ac1ca||_0x86e1e5);
_0x172e37!==_0x531c08&&null!=(_0x214aef=_0x2b4a3f[_0x172e37]);
_0x172e37++){
if(_0x148bb1&&_0x214aef){
_0x48e1d4=0x0;
for(_0x8ac1ca||_0x214aef['ownerDocument']===_0x21fd1e||(_0x535a3b(_0x214aef),_0x1e8a4a=!_0x3adde3);
_0xe7bf51=_0x12310f[_0x48e1d4++];
)if(_0xe7bf51(_0x214aef,_0x8ac1ca||_0x21fd1e,_0x1e8a4a)){
_0xc50ca6['push'](_0x214aef);
break;

}_0x86e1e5&&(_0x1b61c4=_0xe82b92);

}_0x4347b5&&((_0x214aef=!_0xe7bf51&&_0x214aef)&&_0x1a6b15--,_0x33c960&&_0xd45f7e['push'](_0x214aef));

}if(_0x1a6b15+=_0x172e37,_0x4347b5&&_0x172e37!==_0x1a6b15){
for(_0x48e1d4=0x0;
_0xe7bf51=_0x4f248d[_0x48e1d4++];
)_0xe7bf51(_0xd45f7e,_0x28966c,_0x8ac1ca,_0x1e8a4a);
if(_0x33c960){
if(0x0<_0x1a6b15)for(;
_0x172e37--;
)_0xd45f7e[_0x172e37]||_0x28966c[_0x172e37]||(_0x28966c[_0x172e37]=_0x24123b['call'](_0xc50ca6));
_0x28966c=_0x4bdac5(_0x28966c);

}_0x5b001b['apply'](_0xc50ca6,_0x28966c);
_0x86e1e5&&!_0x33c960&&0x0<_0x28966c['length']&&0x1<_0x1a6b15+_0x4f248d['length']&&_0x38b6d9['uniqueSort'](_0xc50ca6);

}return _0x86e1e5&&(_0x1b61c4=_0xe82b92,_0x331761=_0x830f1b),_0xd45f7e;

},_0x46b90f=_0x4347b5?_0x44713a(_0x46b90f):_0x46b90f,_0x46b90f=_0x128211(_0x18c73c,_0x46b90f);
_0x46b90f['selector']=_0x18c73c;

}return _0x46b90f;

},_0x56ec6f=_0x38b6d9['select']=function(_0x377186,_0x3c3a41,_0x3fec0f,_0x216112){
var _0x42d5fe,_0x236435,_0x474329,_0xf1091f,_0xe6e7b2,_0xf5e19f='function'==typeof _0x377186&&_0x377186,_0x16d892=!_0x216112&&_0x292fb5(_0x377186=_0xf5e19f['selector']||_0x377186);
if(_0x3fec0f=_0x3fec0f||[],0x1===_0x16d892['length']){
if(_0x236435=_0x16d892[0x0]=_0x16d892[0x0]['slice'](0x0),0x2<_0x236435['length']&&'ID'===(_0x474329=_0x236435[0x0])['type']&&0x9===_0x3c3a41['nodeType']&&_0x3adde3&&_0x4ebb94['relative'][_0x236435[0x1]['type']]){
if(_0x3c3a41=(_0x4ebb94['find']['ID'](_0x474329['matches'][0x0]['replace'](_0x6cf574,_0x22b4c4),_0x3c3a41)||[])[0x0],!_0x3c3a41)return _0x3fec0f;
_0xf5e19f&&(_0x3c3a41=_0x3c3a41['parentNode']);
_0x377186=_0x377186['slice'](_0x236435['shift']()['value']['length']);

}for(_0x42d5fe=_0x18e799['needsContext']['test'](_0x377186)?0x0:_0x236435['length'];
_0x42d5fe--&&!(_0x474329=_0x236435[_0x42d5fe],_0x4ebb94['relative'][_0xf1091f=_0x474329['type']]);
)if((_0xe6e7b2=_0x4ebb94['find'][_0xf1091f])&&(_0x216112=_0xe6e7b2(_0x474329['matches'][0x0]['replace'](_0x6cf574,_0x22b4c4),_0x4ed7e6['test'](_0x236435[0x0]['type'])&&_0x3020d0(_0x3c3a41['parentNode'])||_0x3c3a41))){
if(_0x236435['splice'](_0x42d5fe,0x1),_0x377186=_0x216112['length']&&_0x4b8f41(_0x236435),!_0x377186)return _0x5b001b['apply'](_0x3fec0f,_0x216112),_0x3fec0f;
break;

}
}return(_0xf5e19f||_0x3be405(_0x377186,_0x16d892))(_0x216112,_0x3c3a41,!_0x3adde3,_0x3fec0f,!_0x3c3a41||_0x4ed7e6['test'](_0x377186)&&_0x3020d0(_0x3c3a41['parentNode'])||_0x3c3a41),_0x3fec0f;

},_0x4b40ee['sortStable']=_0x3e7a72['split']('')['sort'](_0x155a28)['join']('')===_0x3e7a72,_0x4b40ee['detectDuplicates']=!!_0x4325e1,_0x535a3b(),_0x4b40ee['sortDetached']=_0x1e037d(function(_0x51596d){
return 0x1&_0x51596d['compareDocumentPosition'](_0x21fd1e['createElement']('fieldset'));

}),_0x1e037d(function(_0x45573c){
return _0x45573c['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x45573c['firstChild']['getAttribute']('href');

})||_0x4e9d76('type|href|height|width',function(_0x2c649e,_0x472dbd,_0x347535){
if(!_0x347535)return _0x2c649e['getAttribute'](_0x472dbd,'type'===_0x472dbd['toLowerCase']()?0x1:0x2);

}),_0x4b40ee['attributes']&&_0x1e037d(function(_0x24ad2b){
return _0x24ad2b['innerHTML']='<input/>',_0x24ad2b['firstChild']['setAttribute']('value',''),''===_0x24ad2b['firstChild']['getAttribute']('value');

})||_0x4e9d76('value',function(_0x3f2047,_0xbb87ed,_0x33f386){
if(!_0x33f386&&'input'===_0x3f2047['nodeName']['toLowerCase']())return _0x3f2047['defaultValue'];

}),_0x1e037d(function(_0xe51a27){
return null==_0xe51a27['getAttribute']('disabled');

})||_0x4e9d76('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x190654,_0x3a5041,_0x473909){
var _0x3bd7f0;
if(!_0x473909)return!0x0===_0x190654[_0x3a5041]?_0x3a5041['toLowerCase']():(_0x3bd7f0=_0x190654['getAttributeNode'](_0x3a5041))&&_0x3bd7f0['specified']?_0x3bd7f0['value']:null;

}),_0x38b6d9);
_0x589dae['find']=_0x3ec567;
_0x589dae['expr']=_0x3ec567['selectors'];
_0x589dae['expr'][':']=_0x589dae['expr']['pseudos'];
_0x589dae['uniqueSort']=_0x589dae['unique']=_0x3ec567['uniqueSort'];
_0x589dae['text']=_0x3ec567['getText'];
_0x589dae['isXMLDoc']=_0x3ec567['isXML'];
_0x589dae['contains']=_0x3ec567['contains'];
_0x589dae['escapeSelector']=_0x3ec567['escape'];
var _0x39edce=function(_0x168b1c,_0x13a9ef,_0x3f2792){
for(var _0xeeded4=[],_0x47939d=void 0x0!==_0x3f2792;
(_0x168b1c=_0x168b1c[_0x13a9ef])&&0x9!==_0x168b1c['nodeType'];
)if(0x1===_0x168b1c['nodeType']){
if(_0x47939d&&_0x589dae(_0x168b1c)['is'](_0x3f2792))break;
_0xeeded4['push'](_0x168b1c);

}return _0xeeded4;

},_0x4c995f=function(_0x345534,_0x5d7fb9){
for(var _0x46b889=[];
_0x345534;
_0x345534=_0x345534['nextSibling'])0x1===_0x345534['nodeType']&&_0x345534!==_0x5d7fb9&&_0x46b889['push'](_0x345534);
return _0x46b889;

},_0x306b04=_0x589dae['expr']['match']['needsContext'],_0x147b54=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x520a90=/^.[^:#\[\.,]*$/;
_0x589dae['filter']=function(_0x3990da,_0x1e8af3,_0x3484fa){
var _0x5909e1=_0x1e8af3[0x0];
return _0x3484fa&&(_0x3990da=':not('+_0x3990da+')'),0x1===_0x1e8af3['length']&&0x1===_0x5909e1['nodeType']?_0x589dae['find']['matchesSelector'](_0x5909e1,_0x3990da)?[_0x5909e1]:[]:_0x589dae['find']['matches'](_0x3990da,_0x589dae['grep'](_0x1e8af3,function(_0xc8e549){
return 0x1===_0xc8e549['nodeType'];

}));

};
_0x589dae['fn']['extend']({
'find':function(_0x3d71c1){
var _0x44d252,_0x418d2f,_0x2ec622=this['length'],_0x2f1d44=this;
if('string'!=typeof _0x3d71c1)return this['pushStack'](_0x589dae(_0x3d71c1)['filter'](function(){
for(_0x44d252=0x0;
_0x44d252<_0x2ec622;
_0x44d252++)if(_0x589dae['contains'](_0x2f1d44[_0x44d252],this))return!0x0;

}));
_0x418d2f=this['pushStack']([]);
for(_0x44d252=0x0;
_0x44d252<_0x2ec622;
_0x44d252++)_0x589dae['find'](_0x3d71c1,_0x2f1d44[_0x44d252],_0x418d2f);
return 0x1<_0x2ec622?_0x589dae['uniqueSort'](_0x418d2f):_0x418d2f;

},'filter':function(_0xbd5dfc){
return this['pushStack'](_0x371a01(this,_0xbd5dfc||[],!0x1));

},'not':function(_0x4487a6){
return this['pushStack'](_0x371a01(this,_0x4487a6||[],!0x0));

},'is':function(_0x26449a){
return!!_0x371a01(this,'string'==typeof _0x26449a&&_0x306b04['test'](_0x26449a)?_0x589dae(_0x26449a):_0x26449a||[],!0x1)['length'];

}
});
var _0x46dd9b,_0x17a781=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x589dae['fn']['init']=function(_0x1fe081,_0x96ed9b,_0x30bb3d){
var _0x37c371,_0x2179ea;
if(!_0x1fe081)return this;
if(_0x30bb3d=_0x30bb3d||_0x46dd9b,'string'==typeof _0x1fe081){
if(_0x37c371='<'===_0x1fe081[0x0]&&'>'===_0x1fe081[_0x1fe081['length']-0x1]&&0x3<=_0x1fe081['length']?[null,_0x1fe081,null]:_0x17a781['exec'](_0x1fe081),!_0x37c371||!_0x37c371[0x1]&&_0x96ed9b)return!_0x96ed9b||_0x96ed9b['jquery']?(_0x96ed9b||_0x30bb3d)['find'](_0x1fe081):this['constructor'](_0x96ed9b)['find'](_0x1fe081);
if(_0x37c371[0x1]){
if(_0x96ed9b=_0x96ed9b instanceof _0x589dae?_0x96ed9b[0x0]:_0x96ed9b,_0x589dae['merge'](this,_0x589dae['parseHTML'](_0x37c371[0x1],_0x96ed9b&&_0x96ed9b['nodeType']?_0x96ed9b['ownerDocument']||_0x96ed9b:_0x4007c6,!0x0)),_0x147b54['test'](_0x37c371[0x1])&&_0x589dae['isPlainObject'](_0x96ed9b))for(_0x37c371 in _0x96ed9b)_0x589dae['isFunction'](this[_0x37c371])?this[_0x37c371](_0x96ed9b[_0x37c371]):this['attr'](_0x37c371,_0x96ed9b[_0x37c371]);
return this;

}return _0x2179ea=_0x4007c6['getElementById'](_0x37c371[0x2]),_0x2179ea&&(this[0x0]=_0x2179ea,this['length']=0x1),this;

}return _0x1fe081['nodeType']?(this[0x0]=_0x1fe081,this['length']=0x1,this):_0x589dae['isFunction'](_0x1fe081)?void 0x0!==_0x30bb3d['ready']?_0x30bb3d['ready'](_0x1fe081):_0x1fe081(_0x589dae):_0x589dae['makeArray'](_0x1fe081,this);

})['prototype']=_0x589dae['fn'];
_0x46dd9b=_0x589dae(_0x4007c6);
var _0x1bd2cd=/^(?:parents|prev(?:Until|All))/,_0x181be1={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x589dae['fn']['extend']({
'has':function(_0x4b8e4f){
var _0x410816=_0x589dae(_0x4b8e4f,this),_0x1b6e2c=_0x410816['length'];
return this['filter'](function(){
for(var _0x1a9b73=0x0;
_0x1a9b73<_0x1b6e2c;
_0x1a9b73++)if(_0x589dae['contains'](this,_0x410816[_0x1a9b73]))return!0x0;

});

},'closest':function(_0x191205,_0x4228ad){
var _0x26812c,_0x1ca699=0x0,_0x52bdb1=this['length'],_0x18ae2e=[],_0x58d04a='string'!=typeof _0x191205&&_0x589dae(_0x191205);
if(!_0x306b04['test'](_0x191205))for(;
_0x1ca699<_0x52bdb1;
_0x1ca699++)for(_0x26812c=this[_0x1ca699];
_0x26812c&&_0x26812c!==_0x4228ad;
_0x26812c=_0x26812c['parentNode'])if(0xb>_0x26812c['nodeType']&&(_0x58d04a?-0x1<_0x58d04a['index'](_0x26812c):0x1===_0x26812c['nodeType']&&_0x589dae['find']['matchesSelector'](_0x26812c,_0x191205))){
_0x18ae2e['push'](_0x26812c);
break;

}return this['pushStack'](0x1<_0x18ae2e['length']?_0x589dae['uniqueSort'](_0x18ae2e):_0x18ae2e);

},'index':function(_0x2189c9){
return _0x2189c9?'string'==typeof _0x2189c9?_0x330f43['call'](_0x589dae(_0x2189c9),this[0x0]):_0x330f43['call'](this,_0x2189c9['jquery']?_0x2189c9[0x0]:_0x2189c9):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x10a126,_0x17055d){
return this['pushStack'](_0x589dae['uniqueSort'](_0x589dae['merge'](this['get'](),_0x589dae(_0x10a126,_0x17055d))));

},'addBack':function(_0x19a5ae){
return this['add'](null==_0x19a5ae?this['prevObject']:this['prevObject']['filter'](_0x19a5ae));

}
});
_0x589dae['each']({
'parent':function(_0x19214b){
return(_0x19214b=_0x19214b['parentNode'])&&0xb!==_0x19214b['nodeType']?_0x19214b:null;

},'parents':function(_0x1753e1){
return _0x39edce(_0x1753e1,'parentNode');

},'parentsUntil':function(_0x3c8b33,_0x402b5b,_0x2928ad){
return _0x39edce(_0x3c8b33,'parentNode',_0x2928ad);

},'next':function(_0x2f629c){
return _0x26cd47(_0x2f629c,'nextSibling');

},'prev':function(_0x54a884){
return _0x26cd47(_0x54a884,'previousSibling');

},'nextAll':function(_0x17ce9e){
return _0x39edce(_0x17ce9e,'nextSibling');

},'prevAll':function(_0xe46d8e){
return _0x39edce(_0xe46d8e,'previousSibling');

},'nextUntil':function(_0x50025c,_0x34cab3,_0xeb4c6b){
return _0x39edce(_0x50025c,'nextSibling',_0xeb4c6b);

},'prevUntil':function(_0x40a323,_0x5cd8f3,_0x162c38){
return _0x39edce(_0x40a323,'previousSibling',_0x162c38);

},'siblings':function(_0x553c2f){
return _0x4c995f((_0x553c2f['parentNode']||{

})['firstChild'],_0x553c2f);

},'children':function(_0x2f4877){
return _0x4c995f(_0x2f4877['firstChild']);

},'contents':function(_0x3af042){
return _0x465aac(_0x3af042,'iframe')?_0x3af042['contentDocument']:(_0x465aac(_0x3af042,'template')&&(_0x3af042=_0x3af042['content']||_0x3af042),_0x589dae['merge']([],_0x3af042['childNodes']));

}
},function(_0x456ae2,_0x80bfab){
_0x589dae['fn'][_0x456ae2]=function(_0x237e5e,_0x4b1889){
var _0x186ab0=_0x589dae['map'](this,_0x80bfab,_0x237e5e);
return'Until'!==_0x456ae2['slice'](-0x5)&&(_0x4b1889=_0x237e5e),_0x4b1889&&'string'==typeof _0x4b1889&&(_0x186ab0=_0x589dae['filter'](_0x4b1889,_0x186ab0)),0x1<this['length']&&(_0x181be1[_0x456ae2]||_0x589dae['uniqueSort'](_0x186ab0),_0x1bd2cd['test'](_0x456ae2)&&_0x186ab0['reverse']()),this['pushStack'](_0x186ab0);

};

});
var _0x525247=/[^\x20\t\r\n\f]+/g;
_0x589dae['Callbacks']=function(_0x18902c){
var _0x4d319a;
if('string'==typeof _0x18902c){
var _0x59a877={

};
_0x4d319a=(_0x589dae['each'](_0x18902c['match'](_0x525247)||[],function(_0x26278a,_0x1cd85c){
_0x59a877[_0x1cd85c]=!0x0;

}),_0x59a877);

}else _0x4d319a=_0x589dae['extend']({

},_0x18902c);
_0x18902c=_0x4d319a;
var _0x25369c,_0x48cccb,_0x24ecb9,_0x549325,_0x5256bb=[],_0x33428c=[],_0x32aee7=-0x1,_0x27960c=function(){
_0x549325=_0x549325||_0x18902c['once'];
for(_0x24ecb9=_0x25369c=!0x0;
_0x33428c['length'];
_0x32aee7=-0x1)for(_0x48cccb=_0x33428c['shift']();
++_0x32aee7<_0x5256bb['length'];
)!0x1===_0x5256bb[_0x32aee7]['apply'](_0x48cccb[0x0],_0x48cccb[0x1])&&_0x18902c['stopOnFalse']&&(_0x32aee7=_0x5256bb['length'],_0x48cccb=!0x1);
_0x18902c['memory']||(_0x48cccb=!0x1);
_0x25369c=!0x1;
_0x549325&&(_0x5256bb=_0x48cccb?[]:'');

},_0x1d6133={
'add':function(){
return _0x5256bb&&(_0x48cccb&&!_0x25369c&&(_0x32aee7=_0x5256bb['length']-0x1,_0x33428c['push'](_0x48cccb)),function _0x3ecca6(_0x4ba396){
_0x589dae['each'](_0x4ba396,function(_0x46158e,_0x4d90fc){
_0x589dae['isFunction'](_0x4d90fc)?_0x18902c['unique']&&_0x1d6133['has'](_0x4d90fc)||_0x5256bb['push'](_0x4d90fc):_0x4d90fc&&_0x4d90fc['length']&&'string'!==_0x589dae['type'](_0x4d90fc)&&_0x3ecca6(_0x4d90fc);

});

}(arguments),_0x48cccb&&!_0x25369c&&_0x27960c()),this;

},'remove':function(){
return _0x589dae['each'](arguments,function(_0x258d70,_0x563ea9){
for(var _0x1f12b6;
-0x1<(_0x1f12b6=_0x589dae['inArray'](_0x563ea9,_0x5256bb,_0x1f12b6));
)_0x5256bb['splice'](_0x1f12b6,0x1),_0x1f12b6<=_0x32aee7&&_0x32aee7--;

}),this;

},'has':function(_0x424bc0){
return _0x424bc0?-0x1<_0x589dae['inArray'](_0x424bc0,_0x5256bb):0x0<_0x5256bb['length'];

},'empty':function(){
return _0x5256bb&&(_0x5256bb=[]),this;

},'disable':function(){
return _0x549325=_0x33428c=[],_0x5256bb=_0x48cccb='',this;

},'disabled':function(){
return!_0x5256bb;

},'lock':function(){
return _0x549325=_0x33428c=[],_0x48cccb||_0x25369c||(_0x5256bb=_0x48cccb=''),this;

},'locked':function(){
return!!_0x549325;

},'fireWith':function(_0x32e446,_0x3787f8){
return _0x549325||(_0x3787f8=_0x3787f8||[],_0x3787f8=[_0x32e446,_0x3787f8['slice']?_0x3787f8['slice']():_0x3787f8],_0x33428c['push'](_0x3787f8),_0x25369c||_0x27960c()),this;

},'fire':function(){
return _0x1d6133['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x24ecb9;

}
};
return _0x1d6133;

};
_0x589dae['extend']({
'Deferred':function(_0x3e6563){
var _0x5377e1=[['notify','progress',_0x589dae['Callbacks']('memory'),_0x589dae['Callbacks']('memory'),0x2],['resolve','done',_0x589dae['Callbacks']('once\x20memory'),_0x589dae['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x589dae['Callbacks']('once\x20memory'),_0x589dae['Callbacks']('once\x20memory'),0x1,'rejected']],_0x3a9a2c='pending',_0x4e9f44={
'state':function(){
return _0x3a9a2c;

},'always':function(){
return _0x5675c3['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x596fe8){
return _0x4e9f44['then'](null,_0x596fe8);

},'pipe':function(){
var _0x291264=arguments;
return _0x589dae['Deferred'](function(_0x5d294a){
_0x589dae['each'](_0x5377e1,function(_0x1c5027,_0x5115ea){
var _0x3c47f9=_0x589dae['isFunction'](_0x291264[_0x5115ea[0x4]])&&_0x291264[_0x5115ea[0x4]];
_0x5675c3[_0x5115ea[0x1]](function(){
var _0x2a7dc7=_0x3c47f9&&_0x3c47f9['apply'](this,arguments);
_0x2a7dc7&&_0x589dae['isFunction'](_0x2a7dc7['promise'])?_0x2a7dc7['promise']()['progress'](_0x5d294a['notify'])['done'](_0x5d294a['resolve'])['fail'](_0x5d294a['reject']):_0x5d294a[_0x5115ea[0x0]+'With'](this,_0x3c47f9?[_0x2a7dc7]:arguments);

});

});
_0x291264=null;

})['promise']();

},'then':function(_0x3ed405,_0x40039e,_0x39c7fc){
function _0x459729(_0x34d1be,_0x32a999,_0x2e1bab,_0x2bb0cb){
return function(){
var _0x19faca=this,_0xaee40b=arguments,_0x5e6360=function(){
var _0x3b606c,_0x11385e;
if(!(_0x34d1be<_0x613836)){
if(_0x3b606c=_0x2e1bab['apply'](_0x19faca,_0xaee40b),_0x3b606c===_0x32a999['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x11385e=_0x3b606c&&('object'==typeof _0x3b606c||'function'==typeof _0x3b606c)&&_0x3b606c['then'];
_0x589dae['isFunction'](_0x11385e)?_0x2bb0cb?_0x11385e['call'](_0x3b606c,_0x459729(_0x613836,_0x32a999,_0x203dae,_0x2bb0cb),_0x459729(_0x613836,_0x32a999,_0x18df35,_0x2bb0cb)):(_0x613836++,_0x11385e['call'](_0x3b606c,_0x459729(_0x613836,_0x32a999,_0x203dae,_0x2bb0cb),_0x459729(_0x613836,_0x32a999,_0x18df35,_0x2bb0cb),_0x459729(_0x613836,_0x32a999,_0x203dae,_0x32a999['notifyWith']))):(_0x2e1bab!==_0x203dae&&(_0x19faca=void 0x0,_0xaee40b=[_0x3b606c]),(_0x2bb0cb||_0x32a999['resolveWith'])(_0x19faca,_0xaee40b));

}
},_0x3c6ab5=_0x2bb0cb?_0x5e6360:function(){
try{
_0x5e6360();

}catch(_0x43f527){
_0x589dae['Deferred']['exceptionHook']&&_0x589dae['Deferred']['exceptionHook'](_0x43f527,_0x3c6ab5['stackTrace']),_0x34d1be+0x1>=_0x613836&&(_0x2e1bab!==_0x18df35&&(_0x19faca=void 0x0,_0xaee40b=[_0x43f527]),_0x32a999['rejectWith'](_0x19faca,_0xaee40b));

}
};
_0x34d1be?_0x3c6ab5():(_0x589dae['Deferred']['getStackHook']&&(_0x3c6ab5['stackTrace']=_0x589dae['Deferred']['getStackHook']()),_0x403b27['setTimeout'](_0x3c6ab5));

};

}var _0x613836=0x0;
return _0x589dae['Deferred'](function(_0x7b70a1){
_0x5377e1[0x0][0x3]['add'](_0x459729(0x0,_0x7b70a1,_0x589dae['isFunction'](_0x39c7fc)?_0x39c7fc:_0x203dae,_0x7b70a1['notifyWith']));
_0x5377e1[0x1][0x3]['add'](_0x459729(0x0,_0x7b70a1,_0x589dae['isFunction'](_0x3ed405)?_0x3ed405:_0x203dae));
_0x5377e1[0x2][0x3]['add'](_0x459729(0x0,_0x7b70a1,_0x589dae['isFunction'](_0x40039e)?_0x40039e:_0x18df35));

})['promise']();

},'promise':function(_0x5aec74){
return null!=_0x5aec74?_0x589dae['extend'](_0x5aec74,_0x4e9f44):_0x4e9f44;

}
},_0x5675c3={

};
return _0x589dae['each'](_0x5377e1,function(_0x4ff513,_0x52c3d7){
var _0x59791f=_0x52c3d7[0x2],_0x34347c=_0x52c3d7[0x5];
_0x4e9f44[_0x52c3d7[0x1]]=_0x59791f['add'];
_0x34347c&&_0x59791f['add'](function(){
_0x3a9a2c=_0x34347c;

},_0x5377e1[0x3-_0x4ff513][0x2]['disable'],_0x5377e1[0x0][0x2]['lock']);
_0x59791f['add'](_0x52c3d7[0x3]['fire']);
_0x5675c3[_0x52c3d7[0x0]]=function(){
return _0x5675c3[_0x52c3d7[0x0]+'With'](this===_0x5675c3?void 0x0:this,arguments),this;

};
_0x5675c3[_0x52c3d7[0x0]+'With']=_0x59791f['fireWith'];

}),_0x4e9f44['promise'](_0x5675c3),_0x3e6563&&_0x3e6563['call'](_0x5675c3,_0x5675c3),_0x5675c3;

},'when':function(_0x41ef13){
var _0x5060fd=arguments['length'],_0x5c2479=_0x5060fd,_0x369138=Array(_0x5c2479),_0xc5f557=_0x3f9f21['call'](arguments),_0x1ba0f8=_0x589dae['Deferred'](),_0x5081f3=function(_0x20d51b){
return function(_0x26ed80){
_0x369138[_0x20d51b]=this;
_0xc5f557[_0x20d51b]=0x1<arguments['length']?_0x3f9f21['call'](arguments):_0x26ed80;
--_0x5060fd||_0x1ba0f8['resolveWith'](_0x369138,_0xc5f557);

};

};
if(0x1>=_0x5060fd&&(_0x57efb9(_0x41ef13,_0x1ba0f8['done'](_0x5081f3(_0x5c2479))['resolve'],_0x1ba0f8['reject'],!_0x5060fd),'pending'===_0x1ba0f8['state']()||_0x589dae['isFunction'](_0xc5f557[_0x5c2479]&&_0xc5f557[_0x5c2479]['then'])))return _0x1ba0f8['then']();
for(;
_0x5c2479--;
)_0x57efb9(_0xc5f557[_0x5c2479],_0x5081f3(_0x5c2479),_0x1ba0f8['reject']);
return _0x1ba0f8['promise']();

}
});
var _0x17ed68=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x589dae['Deferred']['exceptionHook']=function(_0x5e6aee,_0x3eed22){
_0x403b27['console']&&_0x403b27['console']['warn']&&_0x5e6aee&&_0x17ed68['test'](_0x5e6aee['name'])&&_0x403b27['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x5e6aee['message'],_0x5e6aee['stack'],_0x3eed22);

};
_0x589dae['readyException']=function(_0x206c27){
_0x403b27['setTimeout'](function(){
throw _0x206c27;

});

};
var _0x475679=_0x589dae['Deferred']();
_0x589dae['fn']['ready']=function(_0x5311e7){
return _0x475679['then'](_0x5311e7)['catch'](function(_0x44a326){
_0x589dae['readyException'](_0x44a326);

}),this;

};
_0x589dae['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x15efce){
(!0x0===_0x15efce?--_0x589dae['readyWait']:_0x589dae['isReady'])||(_0x589dae['isReady']=!0x0,!0x0!==_0x15efce&&0x0<--_0x589dae['readyWait']||_0x475679['resolveWith'](_0x4007c6,[_0x589dae]));

}
});
_0x589dae['ready']['then']=_0x475679['then'];
'complete'===_0x4007c6['readyState']||'loading'!==_0x4007c6['readyState']&&!_0x4007c6['documentElement']['doScroll']?_0x403b27['setTimeout'](_0x589dae['ready']):(_0x4007c6['addEventListener']('DOMContentLoaded',_0x256fe9),_0x403b27['addEventListener']('load',_0x256fe9));
var _0x56c883=function(_0x992153,_0x48a691,_0x4d7da6,_0x34b9ac,_0x287391,_0x3974c7,_0x293bd3){
var _0x59eaff=0x0,_0x4a4f64=_0x992153['length'],_0xd0d7f3=null==_0x4d7da6;
if('object'===_0x589dae['type'](_0x4d7da6))for(_0x59eaff in(_0x287391=!0x0,_0x4d7da6))_0x56c883(_0x992153,_0x48a691,_0x59eaff,_0x4d7da6[_0x59eaff],!0x0,_0x3974c7,_0x293bd3);
else if(void 0x0!==_0x34b9ac&&(_0x287391=!0x0,_0x589dae['isFunction'](_0x34b9ac)||(_0x293bd3=!0x0),_0xd0d7f3&&(_0x293bd3?(_0x48a691['call'](_0x992153,_0x34b9ac),_0x48a691=null):(_0xd0d7f3=_0x48a691,_0x48a691=function(_0x454916,_0x49666f,_0x15a867){
return _0xd0d7f3['call'](_0x589dae(_0x454916),_0x15a867);

})),_0x48a691))for(;
_0x59eaff<_0x4a4f64;
_0x59eaff++)_0x48a691(_0x992153[_0x59eaff],_0x4d7da6,_0x293bd3?_0x34b9ac:_0x34b9ac['call'](_0x992153[_0x59eaff],_0x59eaff,_0x48a691(_0x992153[_0x59eaff],_0x4d7da6)));
return _0x287391?_0x992153:_0xd0d7f3?_0x48a691['call'](_0x992153):_0x4a4f64?_0x48a691(_0x992153[0x0],_0x4d7da6):_0x3974c7;

},_0xd5bd84=function(_0xc33ed){
return 0x1===_0xc33ed['nodeType']||0x9===_0xc33ed['nodeType']||!+_0xc33ed['nodeType'];

};
_0x4c54d7['uid']=0x1;
_0x4c54d7['prototype']={
'cache':function(_0x1f437a){
var _0xc100a9=_0x1f437a[this['expando']];
return _0xc100a9||(_0xc100a9={

},_0xd5bd84(_0x1f437a)&&(_0x1f437a['nodeType']?_0x1f437a[this['expando']]=_0xc100a9:Object['defineProperty'](_0x1f437a,this['expando'],{
'value':_0xc100a9,'configurable':!0x0
}))),_0xc100a9;

},'set':function(_0xf946ad,_0x4088ce,_0x363cdf){
var _0x4e5e93;
_0xf946ad=this['cache'](_0xf946ad);
if('string'==typeof _0x4088ce)_0xf946ad[_0x589dae['camelCase'](_0x4088ce)]=_0x363cdf;
else for(_0x4e5e93 in _0x4088ce)_0xf946ad[_0x589dae['camelCase'](_0x4e5e93)]=_0x4088ce[_0x4e5e93];
return _0xf946ad;

},'get':function(_0x33caa2,_0x571361){
return void 0x0===_0x571361?this['cache'](_0x33caa2):_0x33caa2[this['expando']]&&_0x33caa2[this['expando']][_0x589dae['camelCase'](_0x571361)];

},'access':function(_0x1402ce,_0x3c35f6,_0x46571d){
return void 0x0===_0x3c35f6||_0x3c35f6&&'string'==typeof _0x3c35f6&&void 0x0===_0x46571d?this['get'](_0x1402ce,_0x3c35f6):(this['set'](_0x1402ce,_0x3c35f6,_0x46571d),void 0x0!==_0x46571d?_0x46571d:_0x3c35f6);

},'remove':function(_0x3ee8c4,_0x102ac4){
var _0x2048b0,_0x43c663=_0x3ee8c4[this['expando']];
if(void 0x0!==_0x43c663){
if(void 0x0!==_0x102ac4){
Array['isArray'](_0x102ac4)?_0x102ac4=_0x102ac4['map'](_0x589dae['camelCase']):(_0x102ac4=_0x589dae['camelCase'](_0x102ac4),_0x102ac4=_0x102ac4 in _0x43c663?[_0x102ac4]:_0x102ac4['match'](_0x525247)||[]);
for(_0x2048b0=_0x102ac4['length'];
_0x2048b0--;
)delete _0x43c663[_0x102ac4[_0x2048b0]];

}(void 0x0===_0x102ac4||_0x589dae['isEmptyObject'](_0x43c663))&&(_0x3ee8c4['nodeType']?_0x3ee8c4[this['expando']]=void 0x0:delete _0x3ee8c4[this['expando']]);

}
},'hasData':function(_0x27c4be){
_0x27c4be=_0x27c4be[this['expando']];
return void 0x0!==_0x27c4be&&!_0x589dae['isEmptyObject'](_0x27c4be);

}
};
var _0x4f20c8=new _0x4c54d7(),_0x42a962=new _0x4c54d7(),_0xdce093=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0xa23a1e=/[A-Z]/g;
_0x589dae['extend']({
'hasData':function(_0x8173fd){
return _0x42a962['hasData'](_0x8173fd)||_0x4f20c8['hasData'](_0x8173fd);

},'data':function(_0x385c4f,_0x185996,_0x134fd0){
return _0x42a962['access'](_0x385c4f,_0x185996,_0x134fd0);

},'removeData':function(_0x173189,_0x1ab2fa){
_0x42a962['remove'](_0x173189,_0x1ab2fa);

},'_data':function(_0x222b3c,_0x34f5eb,_0x31ede){
return _0x4f20c8['access'](_0x222b3c,_0x34f5eb,_0x31ede);

},'_removeData':function(_0x5e93a3,_0x38d015){
_0x4f20c8['remove'](_0x5e93a3,_0x38d015);

}
});
_0x589dae['fn']['extend']({
'data':function(_0x51a9f7,_0x3bcbb){
var _0x39a616,_0x1fa53f,_0x23147c,_0x302f9e=this[0x0],_0x236660=_0x302f9e&&_0x302f9e['attributes'];
if(void 0x0===_0x51a9f7){
if(this['length']&&(_0x23147c=_0x42a962['get'](_0x302f9e),0x1===_0x302f9e['nodeType']&&!_0x4f20c8['get'](_0x302f9e,'hasDataAttrs'))){
for(_0x39a616=_0x236660['length'];
_0x39a616--;
)_0x236660[_0x39a616]&&(_0x1fa53f=_0x236660[_0x39a616]['name'],0x0===_0x1fa53f['indexOf']('data-')&&(_0x1fa53f=_0x589dae['camelCase'](_0x1fa53f['slice'](0x5)),_0x5af936(_0x302f9e,_0x1fa53f,_0x23147c[_0x1fa53f])));
_0x4f20c8['set'](_0x302f9e,'hasDataAttrs',!0x0);

}return _0x23147c;

}return'object'==typeof _0x51a9f7?this['each'](function(){
_0x42a962['set'](this,_0x51a9f7);

}):_0x56c883(this,function(_0x2a02a0){
var _0xbaf4cd;
if(_0x302f9e&&void 0x0===_0x2a02a0){
if((_0xbaf4cd=_0x42a962['get'](_0x302f9e,_0x51a9f7),void 0x0!==_0xbaf4cd)||(_0xbaf4cd=_0x5af936(_0x302f9e,_0x51a9f7),void 0x0!==_0xbaf4cd))return _0xbaf4cd;

}else this['each'](function(){
_0x42a962['set'](this,_0x51a9f7,_0x2a02a0);

});

},null,_0x3bcbb,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x5bb0a7){
return this['each'](function(){
_0x42a962['remove'](this,_0x5bb0a7);

});

}
});
_0x589dae['extend']({
'queue':function(_0xeeed80,_0x5b563b,_0x1fbc3d){
var _0xa60c23;
if(_0xeeed80)return _0x5b563b=(_0x5b563b||'fx')+'queue',_0xa60c23=_0x4f20c8['get'](_0xeeed80,_0x5b563b),_0x1fbc3d&&(!_0xa60c23||Array['isArray'](_0x1fbc3d)?_0xa60c23=_0x4f20c8['access'](_0xeeed80,_0x5b563b,_0x589dae['makeArray'](_0x1fbc3d)):_0xa60c23['push'](_0x1fbc3d)),_0xa60c23||[];

},'dequeue':function(_0x1a759d,_0x4dbb49){
_0x4dbb49=_0x4dbb49||'fx';
var _0x1b6a26=_0x589dae['queue'](_0x1a759d,_0x4dbb49),_0x36412f=_0x1b6a26['length'],_0x1e13b3=_0x1b6a26['shift'](),_0x850146=_0x589dae['_queueHooks'](_0x1a759d,_0x4dbb49),_0x5b92b6=function(){
_0x589dae['dequeue'](_0x1a759d,_0x4dbb49);

};
'inprogress'===_0x1e13b3&&(_0x1e13b3=_0x1b6a26['shift'](),_0x36412f--);
_0x1e13b3&&('fx'===_0x4dbb49&&_0x1b6a26['unshift']('inprogress'),delete _0x850146['stop'],_0x1e13b3['call'](_0x1a759d,_0x5b92b6,_0x850146));
!_0x36412f&&_0x850146&&_0x850146['empty']['fire']();

},'_queueHooks':function(_0x164016,_0x2d830b){
var _0x33ae8c=_0x2d830b+'queueHooks';
return _0x4f20c8['get'](_0x164016,_0x33ae8c)||_0x4f20c8['access'](_0x164016,_0x33ae8c,{
'empty':_0x589dae['Callbacks']('once\x20memory')['add'](function(){
_0x4f20c8['remove'](_0x164016,[_0x2d830b+'queue',_0x33ae8c]);

})
});

}
});
_0x589dae['fn']['extend']({
'queue':function(_0x14e60b,_0x1c1a77){
var _0x5137b6=0x2;
return'string'!=typeof _0x14e60b&&(_0x1c1a77=_0x14e60b,_0x14e60b='fx',_0x5137b6--),arguments['length']<_0x5137b6?_0x589dae['queue'](this[0x0],_0x14e60b):void 0x0===_0x1c1a77?this:this['each'](function(){
var _0x91bd23=_0x589dae['queue'](this,_0x14e60b,_0x1c1a77);
_0x589dae['_queueHooks'](this,_0x14e60b);
'fx'===_0x14e60b&&'inprogress'!==_0x91bd23[0x0]&&_0x589dae['dequeue'](this,_0x14e60b);

});

},'dequeue':function(_0x57164f){
return this['each'](function(){
_0x589dae['dequeue'](this,_0x57164f);

});

},'clearQueue':function(_0x5be5a3){
return this['queue'](_0x5be5a3||'fx',[]);

},'promise':function(_0x57e692,_0x2cfa1c){
var _0x513573,_0x2dd2b2=0x1,_0x545e26=_0x589dae['Deferred'](),_0x4bdd87=this,_0x16a206=this['length'],_0x433a46=function(){
--_0x2dd2b2||_0x545e26['resolveWith'](_0x4bdd87,[_0x4bdd87]);

};
'string'!=typeof _0x57e692&&(_0x2cfa1c=_0x57e692,_0x57e692=void 0x0);
for(_0x57e692=_0x57e692||'fx';
_0x16a206--;
)(_0x513573=_0x4f20c8['get'](_0x4bdd87[_0x16a206],_0x57e692+'queueHooks'))&&_0x513573['empty']&&(_0x2dd2b2++,_0x513573['empty']['add'](_0x433a46));
return _0x433a46(),_0x545e26['promise'](_0x2cfa1c);

}
});
var _0x3006ac=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x34c830=RegExp('^(?:([+-])=|)('+_0x3006ac+')([a-z%]*)$','i'),_0x2ede89=['Top','Right','Bottom','Left'],_0x401d83=function(_0x31c35e,_0x4b2ef9){
return _0x31c35e=_0x4b2ef9||_0x31c35e,'none'===_0x31c35e['style']['display']||''===_0x31c35e['style']['display']&&_0x589dae['contains'](_0x31c35e['ownerDocument'],_0x31c35e)&&'none'===_0x589dae['css'](_0x31c35e,'display');

},_0x2473d1=function(_0x21e98d,_0x99d97e,_0x423a12,_0x24ff63){
var _0xed59e9,_0x31a19d={

};
for(_0xed59e9 in _0x99d97e)_0x31a19d[_0xed59e9]=_0x21e98d['style'][_0xed59e9],_0x21e98d['style'][_0xed59e9]=_0x99d97e[_0xed59e9];
_0x423a12=_0x423a12['apply'](_0x21e98d,_0x24ff63||[]);
for(_0xed59e9 in _0x99d97e)_0x21e98d['style'][_0xed59e9]=_0x31a19d[_0xed59e9];
return _0x423a12;

},_0x2b01ca={

};
_0x589dae['fn']['extend']({
'show':function(){
return _0x2f7309(this,!0x0);

},'hide':function(){
return _0x2f7309(this);

},'toggle':function(_0x21a71e){
return'boolean'==typeof _0x21a71e?_0x21a71e?this['show']():this['hide']():this['each'](function(){
_0x401d83(this)?_0x589dae(this)['show']():_0x589dae(this)['hide']();

});

}
});
var _0x36888d=/^(?:checkbox|radio)$/i,_0x1860ae=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x56f4f0=/^$|\/(?:java|ecma)script/i,_0xc92219={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0xc92219['optgroup']=_0xc92219['option'];
_0xc92219['tbody']=_0xc92219['tfoot']=_0xc92219['colgroup']=_0xc92219['caption']=_0xc92219['thead'];
_0xc92219['th']=_0xc92219['td'];
var _0x44528f=/<|&#?\w+;
/,_0x530e89=_0x4007c6['createDocumentFragment']()['appendChild'](_0x4007c6['createElement']('div')),_0x2f236d=_0x4007c6['createElement']('input');
_0x2f236d['setAttribute']('type','radio');
_0x2f236d['setAttribute']('checked','checked');
_0x2f236d['setAttribute']('name','t');
_0x530e89['appendChild'](_0x2f236d);
_0x1d5c03['checkClone']=_0x530e89['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x530e89['innerHTML']='<textarea>x</textarea>';
_0x1d5c03['noCloneChecked']=!!_0x530e89['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x2e8a91=_0x4007c6['documentElement'],_0x3b169d=/^key/,_0x1729af=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x54c96b=/^([^.]*)(?:\.(.+)|)/;
_0x589dae['event']={
'global':{

},'add':function(_0x3441ef,_0x2f83e9,_0xbbd6,_0x762ae,_0x5670df){
var _0x29d115,_0x33e0f8,_0x472d72,_0x4a6168,_0x467467,_0x2fbfc0,_0x1dd7c2,_0x22655e,_0x30e908,_0x3b1b96;
if(_0x467467=_0x4f20c8['get'](_0x3441ef)){
_0xbbd6['handler']&&(_0x29d115=_0xbbd6,_0xbbd6=_0x29d115['handler'],_0x5670df=_0x29d115['selector']);
_0x5670df&&_0x589dae['find']['matchesSelector'](_0x2e8a91,_0x5670df);
_0xbbd6['guid']||(_0xbbd6['guid']=_0x589dae['guid']++);
(_0x4a6168=_0x467467['events'])||(_0x4a6168=_0x467467['events']={

});
(_0x33e0f8=_0x467467['handle'])||(_0x33e0f8=_0x467467['handle']=function(_0x5d69fa){
return'undefined'!=typeof _0x589dae&&_0x589dae['event']['triggered']!==_0x5d69fa['type']?_0x589dae['event']['dispatch']['apply'](_0x3441ef,arguments):void 0x0;

});
_0x2f83e9=(_0x2f83e9||'')['match'](_0x525247)||[''];
for(_0x467467=_0x2f83e9['length'];
_0x467467--;
)_0x472d72=_0x54c96b['exec'](_0x2f83e9[_0x467467])||[],_0x30e908=_0x3b1b96=_0x472d72[0x1],_0x472d72=(_0x472d72[0x2]||'')['split']('.')['sort'](),_0x30e908&&(_0x1dd7c2=_0x589dae['event']['special'][_0x30e908]||{

},_0x30e908=(_0x5670df?_0x1dd7c2['delegateType']:_0x1dd7c2['bindType'])||_0x30e908,_0x1dd7c2=_0x589dae['event']['special'][_0x30e908]||{

},_0x2fbfc0=_0x589dae['extend']({
'type':_0x30e908,'origType':_0x3b1b96,'data':_0x762ae,'handler':_0xbbd6,'guid':_0xbbd6['guid'],'selector':_0x5670df,'needsContext':_0x5670df&&_0x589dae['expr']['match']['needsContext']['test'](_0x5670df),'namespace':_0x472d72['join']('.')
},_0x29d115),(_0x22655e=_0x4a6168[_0x30e908])||(_0x22655e=_0x4a6168[_0x30e908]=[],_0x22655e['delegateCount']=0x0,_0x1dd7c2['setup']&&!0x1!==_0x1dd7c2['setup']['call'](_0x3441ef,_0x762ae,_0x472d72,_0x33e0f8)||_0x3441ef['addEventListener']&&_0x3441ef['addEventListener'](_0x30e908,_0x33e0f8)),_0x1dd7c2['add']&&(_0x1dd7c2['add']['call'](_0x3441ef,_0x2fbfc0),_0x2fbfc0['handler']['guid']||(_0x2fbfc0['handler']['guid']=_0xbbd6['guid'])),_0x5670df?_0x22655e['splice'](_0x22655e['delegateCount']++,0x0,_0x2fbfc0):_0x22655e['push'](_0x2fbfc0),_0x589dae['event']['global'][_0x30e908]=!0x0);

}
},'remove':function(_0x296107,_0x4ab920,_0x39fda3,_0x40f574,_0x479ebe){
var _0x25230e,_0x39dda0,_0x260dee,_0x465b74,_0x462b0c,_0x390493,_0x2d174c,_0x27ad32,_0x52319e,_0x49fa1c,_0x2addc3,_0x270c07=_0x4f20c8['hasData'](_0x296107)&&_0x4f20c8['get'](_0x296107);
if(_0x270c07&&(_0x465b74=_0x270c07['events'])){
_0x4ab920=(_0x4ab920||'')['match'](_0x525247)||[''];
for(_0x462b0c=_0x4ab920['length'];
_0x462b0c--;
)if(_0x260dee=_0x54c96b['exec'](_0x4ab920[_0x462b0c])||[],_0x52319e=_0x2addc3=_0x260dee[0x1],_0x49fa1c=(_0x260dee[0x2]||'')['split']('.')['sort'](),_0x52319e){
_0x2d174c=_0x589dae['event']['special'][_0x52319e]||{

};
_0x52319e=(_0x40f574?_0x2d174c['delegateType']:_0x2d174c['bindType'])||_0x52319e;
_0x27ad32=_0x465b74[_0x52319e]||[];
_0x260dee=_0x260dee[0x2]&&RegExp('(^|\x5c.)'+_0x49fa1c['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x39dda0=_0x25230e=_0x27ad32['length'];
_0x25230e--;
)_0x390493=_0x27ad32[_0x25230e],!_0x479ebe&&_0x2addc3!==_0x390493['origType']||_0x39fda3&&_0x39fda3['guid']!==_0x390493['guid']||_0x260dee&&!_0x260dee['test'](_0x390493['namespace'])||_0x40f574&&_0x40f574!==_0x390493['selector']&&('**'!==_0x40f574||!_0x390493['selector'])||(_0x27ad32['splice'](_0x25230e,0x1),_0x390493['selector']&&_0x27ad32['delegateCount']--,_0x2d174c['remove']&&_0x2d174c['remove']['call'](_0x296107,_0x390493));
_0x39dda0&&!_0x27ad32['length']&&(_0x2d174c['teardown']&&!0x1!==_0x2d174c['teardown']['call'](_0x296107,_0x49fa1c,_0x270c07['handle'])||_0x589dae['removeEvent'](_0x296107,_0x52319e,_0x270c07['handle']),delete _0x465b74[_0x52319e]);

}else for(_0x52319e in _0x465b74)_0x589dae['event']['remove'](_0x296107,_0x52319e+_0x4ab920[_0x462b0c],_0x39fda3,_0x40f574,!0x0);
_0x589dae['isEmptyObject'](_0x465b74)&&_0x4f20c8['remove'](_0x296107,'handle\x20events');

}
},'dispatch':function(_0x3ff22e){
var _0x5985f9=_0x589dae['event']['fix'](_0x3ff22e),_0x4d9906,_0x1cb289,_0xce4b4f,_0x56517d,_0x5e553c,_0xf6e8b1,_0x46e6fa=Array(arguments['length']);
_0x1cb289=(_0x4f20c8['get'](this,'events')||{

})[_0x5985f9['type']]||[];
var _0x3f8149=_0x589dae['event']['special'][_0x5985f9['type']]||{

};
_0x46e6fa[0x0]=_0x5985f9;
for(_0x4d9906=0x1;
_0x4d9906<arguments['length'];
_0x4d9906++)_0x46e6fa[_0x4d9906]=arguments[_0x4d9906];
if(_0x5985f9['delegateTarget']=this,!_0x3f8149['preDispatch']||!0x1!==_0x3f8149['preDispatch']['call'](this,_0x5985f9)){
_0xf6e8b1=_0x589dae['event']['handlers']['call'](this,_0x5985f9,_0x1cb289);
for(_0x4d9906=0x0;
(_0x56517d=_0xf6e8b1[_0x4d9906++])&&!_0x5985f9['isPropagationStopped']();
){
_0x5985f9['currentTarget']=_0x56517d['elem'];
for(_0x1cb289=0x0;
(_0x5e553c=_0x56517d['handlers'][_0x1cb289++])&&!_0x5985f9['isImmediatePropagationStopped']();
)_0x5985f9['rnamespace']&&!_0x5985f9['rnamespace']['test'](_0x5e553c['namespace'])||(_0x5985f9['handleObj']=_0x5e553c,_0x5985f9['data']=_0x5e553c['data'],_0xce4b4f=((_0x589dae['event']['special'][_0x5e553c['origType']]||{

})['handle']||_0x5e553c['handler'])['apply'](_0x56517d['elem'],_0x46e6fa),void 0x0!==_0xce4b4f&&!0x1===(_0x5985f9['result']=_0xce4b4f)&&(_0x5985f9['preventDefault'](),_0x5985f9['stopPropagation']()));

}return _0x3f8149['postDispatch']&&_0x3f8149['postDispatch']['call'](this,_0x5985f9),_0x5985f9['result'];

}
},'handlers':function(_0x39f423,_0x44350b){
var _0x47285b,_0xfa219c,_0x33aaa8,_0x3f57c0,_0x163fc1,_0x5e9a85=[],_0x574011=_0x44350b['delegateCount'],_0x136ac6=_0x39f423['target'];
if(_0x574011&&_0x136ac6['nodeType']&&!('click'===_0x39f423['type']&&0x1<=_0x39f423['button']))for(;
_0x136ac6!==this;
_0x136ac6=_0x136ac6['parentNode']||this)if(0x1===_0x136ac6['nodeType']&&('click'!==_0x39f423['type']||!0x0!==_0x136ac6['disabled'])){
_0x3f57c0=[];
_0x163fc1={

};
for(_0x47285b=0x0;
_0x47285b<_0x574011;
_0x47285b++)_0xfa219c=_0x44350b[_0x47285b],_0x33aaa8=_0xfa219c['selector']+'\x20',void 0x0===_0x163fc1[_0x33aaa8]&&(_0x163fc1[_0x33aaa8]=_0xfa219c['needsContext']?-0x1<_0x589dae(_0x33aaa8,this)['index'](_0x136ac6):_0x589dae['find'](_0x33aaa8,this,null,[_0x136ac6])['length']),_0x163fc1[_0x33aaa8]&&_0x3f57c0['push'](_0xfa219c);
_0x3f57c0['length']&&_0x5e9a85['push']({
'elem':_0x136ac6,'handlers':_0x3f57c0
});

}return _0x136ac6=this,_0x574011<_0x44350b['length']&&_0x5e9a85['push']({
'elem':_0x136ac6,'handlers':_0x44350b['slice'](_0x574011)
}),_0x5e9a85;

},'addProp':function(_0x252cf9,_0x222eba){
Object['defineProperty'](_0x589dae['Event']['prototype'],_0x252cf9,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x589dae['isFunction'](_0x222eba)?function(){
if(this['originalEvent'])return _0x222eba(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x252cf9];

},'set':function(_0x2da56f){
Object['defineProperty'](this,_0x252cf9,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x2da56f
});

}
});

},'fix':function(_0x5437b9){
return _0x5437b9[_0x589dae['expando']]?_0x5437b9:new _0x589dae['Event'](_0x5437b9);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x5f0e53()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x5f0e53()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x465aac(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x51382c){
return _0x465aac(_0x51382c['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x7cc9b5){
void 0x0!==_0x7cc9b5['result']&&_0x7cc9b5['originalEvent']&&(_0x7cc9b5['originalEvent']['returnValue']=_0x7cc9b5['result']);

}
}
}
};
_0x589dae['removeEvent']=function(_0x56bbe4,_0x2bacc7,_0x5152f9){
_0x56bbe4['removeEventListener']&&_0x56bbe4['removeEventListener'](_0x2bacc7,_0x5152f9);

};
_0x589dae['Event']=function(_0x135ee3,_0x178b6a){
return this instanceof _0x589dae['Event']?(_0x135ee3&&_0x135ee3['type']?(this['originalEvent']=_0x135ee3,this['type']=_0x135ee3['type'],this['isDefaultPrevented']=_0x135ee3['defaultPrevented']||void 0x0===_0x135ee3['defaultPrevented']&&!0x1===_0x135ee3['returnValue']?_0x4162b0:_0x48995c,this['target']=_0x135ee3['target']&&0x3===_0x135ee3['target']['nodeType']?_0x135ee3['target']['parentNode']:_0x135ee3['target'],this['currentTarget']=_0x135ee3['currentTarget'],this['relatedTarget']=_0x135ee3['relatedTarget']):this['type']=_0x135ee3,_0x178b6a&&_0x589dae['extend'](this,_0x178b6a),this['timeStamp']=_0x135ee3&&_0x135ee3['timeStamp']||_0x589dae['now'](),void(this[_0x589dae['expando']]=!0x0)):new _0x589dae['Event'](_0x135ee3,_0x178b6a);

};
_0x589dae['Event']['prototype']={
'constructor':_0x589dae['Event'],'isDefaultPrevented':_0x48995c,'isPropagationStopped':_0x48995c,'isImmediatePropagationStopped':_0x48995c,'isSimulated':!0x1,'preventDefault':function(){
var _0x176f74=this['originalEvent'];
this['isDefaultPrevented']=_0x4162b0;
_0x176f74&&!this['isSimulated']&&_0x176f74['preventDefault']();

},'stopPropagation':function(){
var _0x4a844d=this['originalEvent'];
this['isPropagationStopped']=_0x4162b0;
_0x4a844d&&!this['isSimulated']&&_0x4a844d['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x39c9e2=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x4162b0;
_0x39c9e2&&!this['isSimulated']&&_0x39c9e2['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x589dae['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x50e660){
var _0x508278=_0x50e660['button'];
return null==_0x50e660['which']&&_0x3b169d['test'](_0x50e660['type'])?null!=_0x50e660['charCode']?_0x50e660['charCode']:_0x50e660['keyCode']:!_0x50e660['which']&&void 0x0!==_0x508278&&_0x1729af['test'](_0x50e660['type'])?0x1&_0x508278?0x1:0x2&_0x508278?0x3:0x4&_0x508278?0x2:0x0:_0x50e660['which'];

}
},_0x589dae['event']['addProp']);
_0x589dae['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x465f4a,_0x209518){
_0x589dae['event']['special'][_0x465f4a]={
'delegateType':_0x209518,'bindType':_0x209518,'handle':function(_0x5d664d){
var _0x4734fc,_0x2bb754=_0x5d664d['relatedTarget'],_0x1318fc=_0x5d664d['handleObj'];
return _0x2bb754&&(_0x2bb754===this||_0x589dae['contains'](this,_0x2bb754))||(_0x5d664d['type']=_0x1318fc['origType'],_0x4734fc=_0x1318fc['handler']['apply'](this,arguments),_0x5d664d['type']=_0x209518),_0x4734fc;

}
};

});
_0x589dae['fn']['extend']({
'on':function(_0x7bc6aa,_0x544b2d,_0x2a1bd8,_0x281189){
return _0x1cd60d(this,_0x7bc6aa,_0x544b2d,_0x2a1bd8,_0x281189);

},'one':function(_0x306d83,_0x4db7ce,_0x4825cd,_0x4fc95a){
return _0x1cd60d(this,_0x306d83,_0x4db7ce,_0x4825cd,_0x4fc95a,0x1);

},'off':function(_0x3cf755,_0xd9470b,_0x30c8aa){
var _0x57af42,_0x49058b;
if(_0x3cf755&&_0x3cf755['preventDefault']&&_0x3cf755['handleObj'])return _0x57af42=_0x3cf755['handleObj'],_0x589dae(_0x3cf755['delegateTarget'])['off'](_0x57af42['namespace']?_0x57af42['origType']+'.'+_0x57af42['namespace']:_0x57af42['origType'],_0x57af42['selector'],_0x57af42['handler']),this;
if('object'==typeof _0x3cf755){
for(_0x49058b in _0x3cf755)this['off'](_0x49058b,_0xd9470b,_0x3cf755[_0x49058b]);
return this;

}return!0x1!==_0xd9470b&&'function'!=typeof _0xd9470b||(_0x30c8aa=_0xd9470b,_0xd9470b=void 0x0),!0x1===_0x30c8aa&&(_0x30c8aa=_0x48995c),this['each'](function(){
_0x589dae['event']['remove'](this,_0x3cf755,_0x30c8aa,_0xd9470b);

});

}
});
var _0x483dec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x63ed02=/<script|<style|<link/i,_0x3777b9=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x2c5f6a=/^true\/(.*)/,_0x5d003e=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x589dae['extend']({
'htmlPrefilter':function(_0x222f8a){
return _0x222f8a['replace'](_0x483dec,'<$1></$2>');

},'clone':function(_0x179ec2,_0x126175,_0x405c96){
var _0x2dbe17,_0x24d81d,_0x2acef6,_0x1df18b,_0x24f0d9=_0x179ec2['cloneNode'](!0x0),_0x3cbe40=_0x589dae['contains'](_0x179ec2['ownerDocument'],_0x179ec2);
if(!_0x1d5c03['noCloneChecked']&&!(0x1!==_0x179ec2['nodeType']&&0xb!==_0x179ec2['nodeType']||_0x589dae['isXMLDoc'](_0x179ec2))){
_0x1df18b=_0x106ccb(_0x24f0d9);
_0x2acef6=_0x106ccb(_0x179ec2);
_0x2dbe17=0x0;
for(_0x24d81d=_0x2acef6['length'];
_0x2dbe17<_0x24d81d;
_0x2dbe17++){
var _0x5fc7d5=_0x2acef6[_0x2dbe17],_0x193f7d=_0x1df18b[_0x2dbe17],_0x261539=_0x193f7d['nodeName']['toLowerCase']();
'input'===_0x261539&&_0x36888d['test'](_0x5fc7d5['type'])?_0x193f7d['checked']=_0x5fc7d5['checked']:'input'!==_0x261539&&'textarea'!==_0x261539||(_0x193f7d['defaultValue']=_0x5fc7d5['defaultValue']);

}
}if(_0x126175)if(_0x405c96){
_0x2acef6=_0x2acef6||_0x106ccb(_0x179ec2);
_0x1df18b=_0x1df18b||_0x106ccb(_0x24f0d9);
_0x2dbe17=0x0;
for(_0x24d81d=_0x2acef6['length'];
_0x2dbe17<_0x24d81d;
_0x2dbe17++)_0x482f5f(_0x2acef6[_0x2dbe17],_0x1df18b[_0x2dbe17]);

}else _0x482f5f(_0x179ec2,_0x24f0d9);
return _0x1df18b=_0x106ccb(_0x24f0d9,'script'),0x0<_0x1df18b['length']&&_0x57dedf(_0x1df18b,!_0x3cbe40&&_0x106ccb(_0x179ec2,'script')),_0x24f0d9;

},'cleanData':function(_0x306029){
for(var _0x1b56a,_0x3ed28d,_0x2c2349,_0x3ae95e=_0x589dae['event']['special'],_0x279b5e=0x0;
void 0x0!==(_0x3ed28d=_0x306029[_0x279b5e]);
_0x279b5e++)if(_0xd5bd84(_0x3ed28d)){
if(_0x1b56a=_0x3ed28d[_0x4f20c8['expando']]){
if(_0x1b56a['events'])for(_0x2c2349 in _0x1b56a['events'])_0x3ae95e[_0x2c2349]?_0x589dae['event']['remove'](_0x3ed28d,_0x2c2349):_0x589dae['removeEvent'](_0x3ed28d,_0x2c2349,_0x1b56a['handle']);
_0x3ed28d[_0x4f20c8['expando']]=void 0x0;

}_0x3ed28d[_0x42a962['expando']]&&(_0x3ed28d[_0x42a962['expando']]=void 0x0);

}
}
});
_0x589dae['fn']['extend']({
'detach':function(_0x356c67){
return _0x49efd9(this,_0x356c67,!0x0);

},'remove':function(_0x37b1ac){
return _0x49efd9(this,_0x37b1ac);

},'text':function(_0x110ca7){
return _0x56c883(this,function(_0x3ef870){
return void 0x0===_0x3ef870?_0x589dae['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x3ef870);

});

},null,_0x110ca7,arguments['length']);

},'append':function(){
return _0x405e1f(this,arguments,function(_0x41a650){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0xf6efcf(this,_0x41a650)['appendChild'](_0x41a650);

});

},'prepend':function(){
return _0x405e1f(this,arguments,function(_0x1fd44d){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x271b23=_0xf6efcf(this,_0x1fd44d);
_0x271b23['insertBefore'](_0x1fd44d,_0x271b23['firstChild']);

}
});

},'before':function(){
return _0x405e1f(this,arguments,function(_0xbfac3a){
this['parentNode']&&this['parentNode']['insertBefore'](_0xbfac3a,this);

});

},'after':function(){
return _0x405e1f(this,arguments,function(_0x450b3a){
this['parentNode']&&this['parentNode']['insertBefore'](_0x450b3a,this['nextSibling']);

});

},'empty':function(){
for(var _0x629d61,_0xb4189c=0x0;
null!=(_0x629d61=this[_0xb4189c]);
_0xb4189c++)0x1===_0x629d61['nodeType']&&(_0x589dae['cleanData'](_0x106ccb(_0x629d61,!0x1)),_0x629d61['textContent']='');
return this;

},'clone':function(_0x271696,_0x58bbe6){
return _0x271696=null!=_0x271696&&_0x271696,_0x58bbe6=null==_0x58bbe6?_0x271696:_0x58bbe6,this['map'](function(){
return _0x589dae['clone'](this,_0x271696,_0x58bbe6);

});

},'html':function(_0x5e2422){
return _0x56c883(this,function(_0x2b2f53){
var _0x5bd69c=this[0x0]||{

},_0x58de7a=0x0,_0x5b0a55=this['length'];
if(void 0x0===_0x2b2f53&&0x1===_0x5bd69c['nodeType'])return _0x5bd69c['innerHTML'];
if('string'==typeof _0x2b2f53&&!_0x63ed02['test'](_0x2b2f53)&&!_0xc92219[(_0x1860ae['exec'](_0x2b2f53)||['',''])[0x1]['toLowerCase']()]){
_0x2b2f53=_0x589dae['htmlPrefilter'](_0x2b2f53);
try{
for(;
_0x58de7a<_0x5b0a55;
_0x58de7a++)_0x5bd69c=this[_0x58de7a]||{

},0x1===_0x5bd69c['nodeType']&&(_0x589dae['cleanData'](_0x106ccb(_0x5bd69c,!0x1)),_0x5bd69c['innerHTML']=_0x2b2f53);
_0x5bd69c=0x0;

}catch(_0x1cbc08){

}
}_0x5bd69c&&this['empty']()['append'](_0x2b2f53);

},null,_0x5e2422,arguments['length']);

},'replaceWith':function(){
var _0x45c8ea=[];
return _0x405e1f(this,arguments,function(_0x22e42d){
var _0x428102=this['parentNode'];
0x0>_0x589dae['inArray'](this,_0x45c8ea)&&(_0x589dae['cleanData'](_0x106ccb(this)),_0x428102&&_0x428102['replaceChild'](_0x22e42d,this));

},_0x45c8ea);

}
});
_0x589dae['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x4ed346,_0x286426){
_0x589dae['fn'][_0x4ed346]=function(_0x726184){
for(var _0x518400=[],_0x406208=_0x589dae(_0x726184),_0x4eb7ab=_0x406208['length']-0x1,_0x41781e=0x0;
_0x41781e<=_0x4eb7ab;
_0x41781e++)_0x726184=_0x41781e===_0x4eb7ab?this:this['clone'](!0x0),_0x589dae(_0x406208[_0x41781e])[_0x286426](_0x726184),_0x3523b0['apply'](_0x518400,_0x726184['get']());
return this['pushStack'](_0x518400);

};

});
var _0x17502a=/^margin/,_0x5a68a9=RegExp('^('+_0x3006ac+')(?!px)[a-z%]+$','i'),_0x474fbf=function(_0x276514){
var _0x6d90e2=_0x276514['ownerDocument']['defaultView'];
return _0x6d90e2&&_0x6d90e2['opener']||(_0x6d90e2=_0x403b27),_0x6d90e2['getComputedStyle'](_0x276514);

},_0x33171e=function(){
if(_0x14abb7){
_0x14abb7['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x14abb7['innerHTML']='';
_0x2e8a91['appendChild'](_0x3699b3);
var _0xd272e8=_0x403b27['getComputedStyle'](_0x14abb7);
_0x31794c='1%'!==_0xd272e8['top'];
_0x11dc53='2px'===_0xd272e8['marginLeft'];
_0x1bd3ec='4px'===_0xd272e8['width'];
_0x14abb7['style']['marginRight']='50%';
_0x5a81c2='4px'===_0xd272e8['marginRight'];
_0x2e8a91['removeChild'](_0x3699b3);
_0x14abb7=null;

}
},_0x31794c,_0x1bd3ec,_0x5a81c2,_0x11dc53,_0x3699b3=_0x4007c6['createElement']('div'),_0x14abb7=_0x4007c6['createElement']('div');
_0x14abb7['style']&&(_0x14abb7['style']['backgroundClip']='content-box',_0x14abb7['cloneNode'](!0x0)['style']['backgroundClip']='',_0x1d5c03['clearCloneStyle']='content-box'===_0x14abb7['style']['backgroundClip'],_0x3699b3['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x3699b3['appendChild'](_0x14abb7),_0x589dae['extend'](_0x1d5c03,{
'pixelPosition':function(){
return _0x33171e(),_0x31794c;

},'boxSizingReliable':function(){
return _0x33171e(),_0x1bd3ec;

},'pixelMarginRight':function(){
return _0x33171e(),_0x5a81c2;

},'reliableMarginLeft':function(){
return _0x33171e(),_0x11dc53;

}
}));
!0x0;
var _0x2e49a1=/^(none|table(?!-c[ea]).+)/,_0x31e34c=/^--/,_0x17b1e0={
'position':'absolute','visibility':'hidden','display':'block'
},_0x58d6fe={
'letterSpacing':'0','fontWeight':'400'
},_0x26e3d3=['Webkit','Moz','ms'],_0x32f24c=_0x4007c6['createElement']('div')['style'];
_0x589dae['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x138f8d,_0x215ebc){
if(_0x215ebc){
var _0x5b793b=_0x117389(_0x138f8d,'opacity');
return''===_0x5b793b?'1':_0x5b793b;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x420cfb,_0x53e274,_0x766240,_0x3d4e64){
if(_0x420cfb&&0x3!==_0x420cfb['nodeType']&&0x8!==_0x420cfb['nodeType']&&_0x420cfb['style']){
var _0x264869,_0x194465,_0x5a0fbd,_0x2019fb=_0x589dae['camelCase'](_0x53e274),_0x3c29b2=_0x31e34c['test'](_0x53e274),_0x3de82b=_0x420cfb['style'];
return _0x3c29b2||(_0x53e274=_0xea9ecd(_0x2019fb)),_0x5a0fbd=_0x589dae['cssHooks'][_0x53e274]||_0x589dae['cssHooks'][_0x2019fb],void 0x0===_0x766240?_0x5a0fbd&&'get'in _0x5a0fbd&&void 0x0!==(_0x264869=_0x5a0fbd['get'](_0x420cfb,!0x1,_0x3d4e64))?_0x264869:_0x3de82b[_0x53e274]:(_0x194465=typeof _0x766240,'string'===_0x194465&&(_0x264869=_0x34c830['exec'](_0x766240))&&_0x264869[0x1]&&(_0x766240=_0xd590d0(_0x420cfb,_0x53e274,_0x264869),_0x194465='number'),null!=_0x766240&&_0x766240===_0x766240&&('number'===_0x194465&&(_0x766240+=_0x264869&&_0x264869[0x3]||(_0x589dae['cssNumber'][_0x2019fb]?'':'px')),_0x1d5c03['clearCloneStyle']||''!==_0x766240||0x0!==_0x53e274['indexOf']('background')||(_0x3de82b[_0x53e274]='inherit'),_0x5a0fbd&&'set'in _0x5a0fbd&&void 0x0===(_0x766240=_0x5a0fbd['set'](_0x420cfb,_0x766240,_0x3d4e64))||(_0x3c29b2?_0x3de82b['setProperty'](_0x53e274,_0x766240):_0x3de82b[_0x53e274]=_0x766240)),void 0x0);

}
},'css':function(_0x395fad,_0x48096f,_0x22fc97,_0xad05cb){
var _0x13df52,_0x5cb1e7,_0x337991,_0x1afd3c=_0x589dae['camelCase'](_0x48096f);
return _0x31e34c['test'](_0x48096f)||(_0x48096f=_0xea9ecd(_0x1afd3c)),_0x337991=_0x589dae['cssHooks'][_0x48096f]||_0x589dae['cssHooks'][_0x1afd3c],_0x337991&&'get'in _0x337991&&(_0x13df52=_0x337991['get'](_0x395fad,!0x0,_0x22fc97)),void 0x0===_0x13df52&&(_0x13df52=_0x117389(_0x395fad,_0x48096f,_0xad05cb)),'normal'===_0x13df52&&_0x48096f in _0x58d6fe&&(_0x13df52=_0x58d6fe[_0x48096f]),''===_0x22fc97||_0x22fc97?(_0x5cb1e7=parseFloat(_0x13df52),!0x0===_0x22fc97||isFinite(_0x5cb1e7)?_0x5cb1e7||0x0:_0x13df52):_0x13df52;

}
});
_0x589dae['each'](['height','width'],function(_0xbdaa2d,_0xa24340){
_0x589dae['cssHooks'][_0xa24340]={
'get':function(_0x31494a,_0x419f52,_0x2c6c9f){
if(_0x419f52)return!_0x2e49a1['test'](_0x589dae['css'](_0x31494a,'display'))||_0x31494a['getClientRects']()['length']&&_0x31494a['getBoundingClientRect']()['width']?_0x421c6f(_0x31494a,_0xa24340,_0x2c6c9f):_0x2473d1(_0x31494a,_0x17b1e0,function(){
return _0x421c6f(_0x31494a,_0xa24340,_0x2c6c9f);

});

},'set':function(_0x5e01e4,_0x268878,_0x5103b0){
var _0x5ddd53,_0x5471c4=_0x5103b0&&_0x474fbf(_0x5e01e4);
_0x5103b0=_0x5103b0&&_0xc79bfa(_0x5e01e4,_0xa24340,_0x5103b0,'border-box'===_0x589dae['css'](_0x5e01e4,'boxSizing',!0x1,_0x5471c4),_0x5471c4);
return _0x5103b0&&(_0x5ddd53=_0x34c830['exec'](_0x268878))&&'px'!==(_0x5ddd53[0x3]||'px')&&(_0x5e01e4['style'][_0xa24340]=_0x268878,_0x268878=_0x589dae['css'](_0x5e01e4,_0xa24340)),_0x437c55(_0x5e01e4,_0x268878,_0x5103b0);

}
};

});
_0x589dae['cssHooks']['marginLeft']=_0x1a9449(_0x1d5c03['reliableMarginLeft'],function(_0x50abc2,_0x969bdd){
if(_0x969bdd)return(parseFloat(_0x117389(_0x50abc2,'marginLeft'))||_0x50abc2['getBoundingClientRect']()['left']-_0x2473d1(_0x50abc2,{
'marginLeft':0x0
},function(){
return _0x50abc2['getBoundingClientRect']()['left'];

}))+'px';

});
_0x589dae['each']({
'margin':'','padding':'','border':'Width'
},function(_0x3e5eb5,_0x514223){
_0x589dae['cssHooks'][_0x3e5eb5+_0x514223]={
'expand':function(_0x2157d9){
var _0x423fef=0x0,_0x3dfb1f={

};
for(_0x2157d9='string'==typeof _0x2157d9?_0x2157d9['split']('\x20'):[_0x2157d9];
0x4>_0x423fef;
_0x423fef++)_0x3dfb1f[_0x3e5eb5+_0x2ede89[_0x423fef]+_0x514223]=_0x2157d9[_0x423fef]||_0x2157d9[_0x423fef-0x2]||_0x2157d9[0x0];
return _0x3dfb1f;

}
};
_0x17502a['test'](_0x3e5eb5)||(_0x589dae['cssHooks'][_0x3e5eb5+_0x514223]['set']=_0x437c55);

});
_0x589dae['fn']['extend']({
'css':function(_0x2f3120,_0x4eb9d3){
return _0x56c883(this,function(_0x166094,_0x1d439a,_0x24f088){
var _0x3a89e5,_0xba72c5={

},_0x37a34d=0x0;
if(Array['isArray'](_0x1d439a)){
_0x24f088=_0x474fbf(_0x166094);
for(_0x3a89e5=_0x1d439a['length'];
_0x37a34d<_0x3a89e5;
_0x37a34d++)_0xba72c5[_0x1d439a[_0x37a34d]]=_0x589dae['css'](_0x166094,_0x1d439a[_0x37a34d],!0x1,_0x24f088);
return _0xba72c5;

}return void 0x0!==_0x24f088?_0x589dae['style'](_0x166094,_0x1d439a,_0x24f088):_0x589dae['css'](_0x166094,_0x1d439a);

},_0x2f3120,_0x4eb9d3,0x1<arguments['length']);

}
});
_0x589dae['Tween']=_0x4497b8;
_0x4497b8['prototype']={
'constructor':_0x4497b8,'init':function(_0x318b95,_0x10eb17,_0x1bfd49,_0x3917c2,_0x21dbff,_0x2acc99){
this['elem']=_0x318b95;
this['prop']=_0x1bfd49;
this['easing']=_0x21dbff||_0x589dae['easing']['_default'];
this['options']=_0x10eb17;
this['start']=this['now']=this['cur']();
this['end']=_0x3917c2;
this['unit']=_0x2acc99||(_0x589dae['cssNumber'][_0x1bfd49]?'':'px');

},'cur':function(){
var _0x4bdb45=_0x4497b8['propHooks'][this['prop']];
return _0x4bdb45&&_0x4bdb45['get']?_0x4bdb45['get'](this):_0x4497b8['propHooks']['_default']['get'](this);

},'run':function(_0x1a2037){
var _0x41c31e,_0x1aba37=_0x4497b8['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x41c31e=_0x589dae['easing'][this['easing']](_0x1a2037,this['options']['duration']*_0x1a2037,0x0,0x1,this['options']['duration']):this['pos']=_0x41c31e=_0x1a2037,this['now']=(this['end']-this['start'])*_0x41c31e+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x1aba37&&_0x1aba37['set']?_0x1aba37['set'](this):_0x4497b8['propHooks']['_default']['set'](this),this;

}
};
_0x4497b8['prototype']['init']['prototype']=_0x4497b8['prototype'];
_0x4497b8['propHooks']={
'_default':{
'get':function(_0x22982a){
var _0x442ed3;
return 0x1!==_0x22982a['elem']['nodeType']||null!=_0x22982a['elem'][_0x22982a['prop']]&&null==_0x22982a['elem']['style'][_0x22982a['prop']]?_0x22982a['elem'][_0x22982a['prop']]:(_0x442ed3=_0x589dae['css'](_0x22982a['elem'],_0x22982a['prop'],''),_0x442ed3&&'auto'!==_0x442ed3?_0x442ed3:0x0);

},'set':function(_0x471c0c){
_0x589dae['fx']['step'][_0x471c0c['prop']]?_0x589dae['fx']['step'][_0x471c0c['prop']](_0x471c0c):0x1!==_0x471c0c['elem']['nodeType']||null==_0x471c0c['elem']['style'][_0x589dae['cssProps'][_0x471c0c['prop']]]&&!_0x589dae['cssHooks'][_0x471c0c['prop']]?_0x471c0c['elem'][_0x471c0c['prop']]=_0x471c0c['now']:_0x589dae['style'](_0x471c0c['elem'],_0x471c0c['prop'],_0x471c0c['now']+_0x471c0c['unit']);

}
}
};
_0x4497b8['propHooks']['scrollTop']=_0x4497b8['propHooks']['scrollLeft']={
'set':function(_0x4feb25){
_0x4feb25['elem']['nodeType']&&_0x4feb25['elem']['parentNode']&&(_0x4feb25['elem'][_0x4feb25['prop']]=_0x4feb25['now']);

}
};
_0x589dae['easing']={
'linear':function(_0x4a98c9){
return _0x4a98c9;

},'swing':function(_0x4542b0){
return 0.5-Math['cos'](_0x4542b0*Math['PI'])/0x2;

},'_default':'swing'
};
_0x589dae['fx']=_0x4497b8['prototype']['init'];
_0x589dae['fx']['step']={

};
var _0x4e5597,_0x26fed5,_0x5229e5=/^(?:toggle|show|hide)$/,_0x31418b=/queueHooks$/;
_0x589dae['Animation']=_0x589dae['extend'](_0x2241b9,{
'tweeners':{
'*':[function(_0x439d26,_0x1036cc){
var _0x31f352=this['createTween'](_0x439d26,_0x1036cc);
return _0xd590d0(_0x31f352['elem'],_0x439d26,_0x34c830['exec'](_0x1036cc),_0x31f352),_0x31f352;

}]
},'tweener':function(_0x49c0ae,_0xc5b170){
_0x589dae['isFunction'](_0x49c0ae)?(_0xc5b170=_0x49c0ae,_0x49c0ae=['*']):_0x49c0ae=_0x49c0ae['match'](_0x525247);
for(var _0x10c5bc,_0x1e5121=0x0,_0x290927=_0x49c0ae['length'];
_0x1e5121<_0x290927;
_0x1e5121++)_0x10c5bc=_0x49c0ae[_0x1e5121],_0x2241b9['tweeners'][_0x10c5bc]=_0x2241b9['tweeners'][_0x10c5bc]||[],_0x2241b9['tweeners'][_0x10c5bc]['unshift'](_0xc5b170);

},'prefilters':[function(_0x7570b2,_0x39d574,_0x55b6ac){
var _0x5e6192,_0xadab36,_0x11a81b,_0x23574d,_0x55589e,_0x38d2b6,_0x1acde3,_0x5618ef,_0xa320ba='width'in _0x39d574||'height'in _0x39d574,_0x309086=this,_0x197078={

},_0x2e05e4=_0x7570b2['style'],_0x4ca03b=_0x7570b2['nodeType']&&_0x401d83(_0x7570b2),_0x547842=_0x4f20c8['get'](_0x7570b2,'fxshow');
_0x55b6ac['queue']||(_0x23574d=_0x589dae['_queueHooks'](_0x7570b2,'fx'),null==_0x23574d['unqueued']&&(_0x23574d['unqueued']=0x0,_0x55589e=_0x23574d['empty']['fire'],_0x23574d['empty']['fire']=function(){
_0x23574d['unqueued']||_0x55589e();

}),_0x23574d['unqueued']++,_0x309086['always'](function(){
_0x309086['always'](function(){
_0x23574d['unqueued']--;
_0x589dae['queue'](_0x7570b2,'fx')['length']||_0x23574d['empty']['fire']();

});

}));
for(_0x5e6192 in _0x39d574)if(_0xadab36=_0x39d574[_0x5e6192],_0x5229e5['test'](_0xadab36)){
if(delete _0x39d574[_0x5e6192],_0x11a81b=_0x11a81b||'toggle'===_0xadab36,_0xadab36===(_0x4ca03b?'hide':'show')){
if('show'!==_0xadab36||!_0x547842||void 0x0===_0x547842[_0x5e6192])continue;
_0x4ca03b=!0x0;

}_0x197078[_0x5e6192]=_0x547842&&_0x547842[_0x5e6192]||_0x589dae['style'](_0x7570b2,_0x5e6192);

}if(_0x38d2b6=!_0x589dae['isEmptyObject'](_0x39d574),_0x38d2b6||!_0x589dae['isEmptyObject'](_0x197078))for(_0x5e6192 in(_0xa320ba&&0x1===_0x7570b2['nodeType']&&(_0x55b6ac['overflow']=[_0x2e05e4['overflow'],_0x2e05e4['overflowX'],_0x2e05e4['overflowY']],_0x1acde3=_0x547842&&_0x547842['display'],null==_0x1acde3&&(_0x1acde3=_0x4f20c8['get'](_0x7570b2,'display')),_0x5618ef=_0x589dae['css'](_0x7570b2,'display'),'none'===_0x5618ef&&(_0x1acde3?_0x5618ef=_0x1acde3:(_0x2f7309([_0x7570b2],!0x0),_0x1acde3=_0x7570b2['style']['display']||_0x1acde3,_0x5618ef=_0x589dae['css'](_0x7570b2,'display'),_0x2f7309([_0x7570b2]))),('inline'===_0x5618ef||'inline-block'===_0x5618ef&&null!=_0x1acde3)&&'none'===_0x589dae['css'](_0x7570b2,'float')&&(_0x38d2b6||(_0x309086['done'](function(){
_0x2e05e4['display']=_0x1acde3;

}),null==_0x1acde3&&(_0x5618ef=_0x2e05e4['display'],_0x1acde3='none'===_0x5618ef?'':_0x5618ef)),_0x2e05e4['display']='inline-block')),_0x55b6ac['overflow']&&(_0x2e05e4['overflow']='hidden',_0x309086['always'](function(){
_0x2e05e4['overflow']=_0x55b6ac['overflow'][0x0];
_0x2e05e4['overflowX']=_0x55b6ac['overflow'][0x1];
_0x2e05e4['overflowY']=_0x55b6ac['overflow'][0x2];

})),_0x38d2b6=!0x1,_0x197078))_0x38d2b6||(_0x547842?'hidden'in _0x547842&&(_0x4ca03b=_0x547842['hidden']):_0x547842=_0x4f20c8['access'](_0x7570b2,'fxshow',{
'display':_0x1acde3
}),_0x11a81b&&(_0x547842['hidden']=!_0x4ca03b),_0x4ca03b&&_0x2f7309([_0x7570b2],!0x0),_0x309086['done'](function(){
_0x4ca03b||_0x2f7309([_0x7570b2]);
_0x4f20c8['remove'](_0x7570b2,'fxshow');
for(_0x5e6192 in _0x197078)_0x589dae['style'](_0x7570b2,_0x5e6192,_0x197078[_0x5e6192]);

})),_0x38d2b6=_0x142ee3(_0x4ca03b?_0x547842[_0x5e6192]:0x0,_0x5e6192,_0x309086),_0x5e6192 in _0x547842||(_0x547842[_0x5e6192]=_0x38d2b6['start'],_0x4ca03b&&(_0x38d2b6['end']=_0x38d2b6['start'],_0x38d2b6['start']=0x0));

}],'prefilter':function(_0x5da78a,_0x22793b){
_0x22793b?_0x2241b9['prefilters']['unshift'](_0x5da78a):_0x2241b9['prefilters']['push'](_0x5da78a);

}
});
_0x589dae['speed']=function(_0x67d692,_0x2e9738,_0x4be4cd){
var _0x292d0e=_0x67d692&&'object'==typeof _0x67d692?_0x589dae['extend']({

},_0x67d692):{
'complete':_0x4be4cd||!_0x4be4cd&&_0x2e9738||_0x589dae['isFunction'](_0x67d692)&&_0x67d692,'duration':_0x67d692,'easing':_0x4be4cd&&_0x2e9738||_0x2e9738&&!_0x589dae['isFunction'](_0x2e9738)&&_0x2e9738
};
return _0x589dae['fx']['off']?_0x292d0e['duration']=0x0:'number'!=typeof _0x292d0e['duration']&&(_0x292d0e['duration']in _0x589dae['fx']['speeds']?_0x292d0e['duration']=_0x589dae['fx']['speeds'][_0x292d0e['duration']]:_0x292d0e['duration']=_0x589dae['fx']['speeds']['_default']),null!=_0x292d0e['queue']&&!0x0!==_0x292d0e['queue']||(_0x292d0e['queue']='fx'),_0x292d0e['old']=_0x292d0e['complete'],_0x292d0e['complete']=function(){
_0x589dae['isFunction'](_0x292d0e['old'])&&_0x292d0e['old']['call'](this);
_0x292d0e['queue']&&_0x589dae['dequeue'](this,_0x292d0e['queue']);

},_0x292d0e;

};
_0x589dae['fn']['extend']({
'fadeTo':function(_0x32bc8e,_0x427084,_0x25fe3e,_0x27e5ff){
return this['filter'](_0x401d83)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x427084
},_0x32bc8e,_0x25fe3e,_0x27e5ff);

},'animate':function(_0x1b1fd9,_0x57723b,_0x1812fa,_0x3405d0){
var _0x4c2845=_0x589dae['isEmptyObject'](_0x1b1fd9),_0x6d3c47=_0x589dae['speed'](_0x57723b,_0x1812fa,_0x3405d0);
_0x57723b=function(){
var _0x4a6a88=_0x2241b9(this,_0x589dae['extend']({

},_0x1b1fd9),_0x6d3c47);
(_0x4c2845||_0x4f20c8['get'](this,'finish'))&&_0x4a6a88['stop'](!0x0);

};
return _0x57723b['finish']=_0x57723b,_0x4c2845||!0x1===_0x6d3c47['queue']?this['each'](_0x57723b):this['queue'](_0x6d3c47['queue'],_0x57723b);

},'stop':function(_0x4d0818,_0xa5fa9f,_0x244aa4){
var _0xa9fa21=function(_0x1ac9e3){
var _0x456914=_0x1ac9e3['stop'];
delete _0x1ac9e3['stop'];
_0x456914(_0x244aa4);

};
return'string'!=typeof _0x4d0818&&(_0x244aa4=_0xa5fa9f,_0xa5fa9f=_0x4d0818,_0x4d0818=void 0x0),_0xa5fa9f&&!0x1!==_0x4d0818&&this['queue'](_0x4d0818||'fx',[]),this['each'](function(){
var _0x597c6d=!0x0,_0x1e69d3=null!=_0x4d0818&&_0x4d0818+'queueHooks',_0x4250fb=_0x589dae['timers'],_0x142989=_0x4f20c8['get'](this);
if(_0x1e69d3)_0x142989[_0x1e69d3]&&_0x142989[_0x1e69d3]['stop']&&_0xa9fa21(_0x142989[_0x1e69d3]);
else for(_0x1e69d3 in _0x142989)_0x142989[_0x1e69d3]&&_0x142989[_0x1e69d3]['stop']&&_0x31418b['test'](_0x1e69d3)&&_0xa9fa21(_0x142989[_0x1e69d3]);
for(_0x1e69d3=_0x4250fb['length'];
_0x1e69d3--;
)_0x4250fb[_0x1e69d3]['elem']!==this||null!=_0x4d0818&&_0x4250fb[_0x1e69d3]['queue']!==_0x4d0818||(_0x4250fb[_0x1e69d3]['anim']['stop'](_0x244aa4),_0x597c6d=!0x1,_0x4250fb['splice'](_0x1e69d3,0x1));
!_0x597c6d&&_0x244aa4||_0x589dae['dequeue'](this,_0x4d0818);

});

},'finish':function(_0x1b11d3){
return!0x1!==_0x1b11d3&&(_0x1b11d3=_0x1b11d3||'fx'),this['each'](function(){
var _0xe9a3e0,_0x458a57=_0x4f20c8['get'](this),_0x20e1c6=_0x458a57[_0x1b11d3+'queue'];
_0xe9a3e0=_0x458a57[_0x1b11d3+'queueHooks'];
var _0x4c9aea=_0x589dae['timers'],_0x51ccc6=_0x20e1c6?_0x20e1c6['length']:0x0;
_0x458a57['finish']=!0x0;
_0x589dae['queue'](this,_0x1b11d3,[]);
_0xe9a3e0&&_0xe9a3e0['stop']&&_0xe9a3e0['stop']['call'](this,!0x0);
for(_0xe9a3e0=_0x4c9aea['length'];
_0xe9a3e0--;
)_0x4c9aea[_0xe9a3e0]['elem']===this&&_0x4c9aea[_0xe9a3e0]['queue']===_0x1b11d3&&(_0x4c9aea[_0xe9a3e0]['anim']['stop'](!0x0),_0x4c9aea['splice'](_0xe9a3e0,0x1));
for(_0xe9a3e0=0x0;
_0xe9a3e0<_0x51ccc6;
_0xe9a3e0++)_0x20e1c6[_0xe9a3e0]&&_0x20e1c6[_0xe9a3e0]['finish']&&_0x20e1c6[_0xe9a3e0]['finish']['call'](this);
delete _0x458a57['finish'];

});

}
});
_0x589dae['each'](['toggle','show','hide'],function(_0x17c17b,_0xe24f6d){
var _0x5f3cff=_0x589dae['fn'][_0xe24f6d];
_0x589dae['fn'][_0xe24f6d]=function(_0x38a6be,_0x2c42a6,_0x1a8e89){
return null==_0x38a6be||'boolean'==typeof _0x38a6be?_0x5f3cff['apply'](this,arguments):this['animate'](_0x544743(_0xe24f6d,!0x0),_0x38a6be,_0x2c42a6,_0x1a8e89);

};

});
_0x589dae['each']({
'slideDown':_0x544743('show'),'slideUp':_0x544743('hide'),'slideToggle':_0x544743('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x2645c3,_0x155a98){
_0x589dae['fn'][_0x2645c3]=function(_0x401462,_0x18edeb,_0x3904c8){
return this['animate'](_0x155a98,_0x401462,_0x18edeb,_0x3904c8);

};

});
_0x589dae['timers']=[];
_0x589dae['fx']['tick']=function(){
var _0x50ee53,_0x1ece4f=0x0,_0x468125=_0x589dae['timers'];
for(_0x4e5597=_0x589dae['now']();
_0x1ece4f<_0x468125['length'];
_0x1ece4f++)_0x50ee53=_0x468125[_0x1ece4f],_0x50ee53()||_0x468125[_0x1ece4f]!==_0x50ee53||_0x468125['splice'](_0x1ece4f--,0x1);
_0x468125['length']||_0x589dae['fx']['stop']();
_0x4e5597=void 0x0;

};
_0x589dae['fx']['timer']=function(_0x9e2ff){
_0x589dae['timers']['push'](_0x9e2ff);
_0x589dae['fx']['start']();

};
_0x589dae['fx']['interval']=0xd;
_0x589dae['fx']['start']=function(){
_0x26fed5||(_0x26fed5=!0x0,_0x589cbb());

};
_0x589dae['fx']['stop']=function(){
_0x26fed5=null;

};
_0x589dae['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x589dae['fn']['delay']=function(_0x225bea,_0x59f9ec){
return _0x225bea=_0x589dae['fx']?_0x589dae['fx']['speeds'][_0x225bea]||_0x225bea:_0x225bea,_0x59f9ec=_0x59f9ec||'fx',this['queue'](_0x59f9ec,function(_0x10e2cd,_0x17a78f){
var _0x549ae5=_0x403b27['setTimeout'](_0x10e2cd,_0x225bea);
_0x17a78f['stop']=function(){
_0x403b27['clearTimeout'](_0x549ae5);

};

});

};
var _0x27ad10=_0x4007c6['createElement']('input'),_0x408368=_0x4007c6['createElement']('select')['appendChild'](_0x4007c6['createElement']('option'));
_0x27ad10['type']='checkbox';
_0x1d5c03['checkOn']=''!==_0x27ad10['value'];
_0x1d5c03['optSelected']=_0x408368['selected'];
_0x27ad10=_0x4007c6['createElement']('input');
_0x27ad10['value']='t';
_0x27ad10['type']='radio';
_0x1d5c03['radioValue']='t'===_0x27ad10['value'];
var _0x58ccb4,_0x1bc48d=_0x589dae['expr']['attrHandle'];
_0x589dae['fn']['extend']({
'attr':function(_0xc5c9b2,_0x2fcd14){
return _0x56c883(this,_0x589dae['attr'],_0xc5c9b2,_0x2fcd14,0x1<arguments['length']);

},'removeAttr':function(_0x4318b6){
return this['each'](function(){
_0x589dae['removeAttr'](this,_0x4318b6);

});

}
});
_0x589dae['extend']({
'attr':function(_0xf94f1a,_0x59f30a,_0x4a73c8){
var _0x89bfcb,_0x228d2f,_0x500a00=_0xf94f1a['nodeType'];
if(0x3!==_0x500a00&&0x8!==_0x500a00&&0x2!==_0x500a00)return'undefined'==typeof _0xf94f1a['getAttribute']?_0x589dae['prop'](_0xf94f1a,_0x59f30a,_0x4a73c8):(0x1===_0x500a00&&_0x589dae['isXMLDoc'](_0xf94f1a)||(_0x228d2f=_0x589dae['attrHooks'][_0x59f30a['toLowerCase']()]||(_0x589dae['expr']['match']['bool']['test'](_0x59f30a)?_0x58ccb4:void 0x0)),void 0x0!==_0x4a73c8?null===_0x4a73c8?void _0x589dae['removeAttr'](_0xf94f1a,_0x59f30a):_0x228d2f&&'set'in _0x228d2f&&void 0x0!==(_0x89bfcb=_0x228d2f['set'](_0xf94f1a,_0x4a73c8,_0x59f30a))?_0x89bfcb:(_0xf94f1a['setAttribute'](_0x59f30a,_0x4a73c8+''),_0x4a73c8):_0x228d2f&&'get'in _0x228d2f&&null!==(_0x89bfcb=_0x228d2f['get'](_0xf94f1a,_0x59f30a))?_0x89bfcb:(_0x89bfcb=_0x589dae['find']['attr'](_0xf94f1a,_0x59f30a),null==_0x89bfcb?void 0x0:_0x89bfcb));

},'attrHooks':{
'type':{
'set':function(_0x37f4ab,_0x49fa55){
if(!_0x1d5c03['radioValue']&&'radio'===_0x49fa55&&_0x465aac(_0x37f4ab,'input')){
var _0x5dcd18=_0x37f4ab['value'];
return _0x37f4ab['setAttribute']('type',_0x49fa55),_0x5dcd18&&(_0x37f4ab['value']=_0x5dcd18),_0x49fa55;

}
}
}
},'removeAttr':function(_0x2adca8,_0x4c31cb){
var _0x1b1179,_0x375bb2=0x0,_0x1826c7=_0x4c31cb&&_0x4c31cb['match'](_0x525247);
if(_0x1826c7&&0x1===_0x2adca8['nodeType'])for(;
_0x1b1179=_0x1826c7[_0x375bb2++];
)_0x2adca8['removeAttribute'](_0x1b1179);

}
});
_0x58ccb4={
'set':function(_0x4f9b34,_0x2a7b95,_0x532786){
return!0x1===_0x2a7b95?_0x589dae['removeAttr'](_0x4f9b34,_0x532786):_0x4f9b34['setAttribute'](_0x532786,_0x532786),_0x532786;

}
};
_0x589dae['each'](_0x589dae['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x10d47a,_0x3a881e){
var _0x489b1d=_0x1bc48d[_0x3a881e]||_0x589dae['find']['attr'];
_0x1bc48d[_0x3a881e]=function(_0x40a2c8,_0x233a07,_0x54893d){
var _0x2db345,_0x4f233d,_0x28bc8b=_0x233a07['toLowerCase']();
return _0x54893d||(_0x4f233d=_0x1bc48d[_0x28bc8b],_0x1bc48d[_0x28bc8b]=_0x2db345,_0x2db345=null!=_0x489b1d(_0x40a2c8,_0x233a07,_0x54893d)?_0x28bc8b:null,_0x1bc48d[_0x28bc8b]=_0x4f233d),_0x2db345;

};

});
var _0x824e66=/^(?:input|select|textarea|button)$/i,_0xb9553e=/^(?:a|area)$/i;
_0x589dae['fn']['extend']({
'prop':function(_0x295207,_0x408575){
return _0x56c883(this,_0x589dae['prop'],_0x295207,_0x408575,0x1<arguments['length']);

},'removeProp':function(_0x5e24c8){
return this['each'](function(){
delete this[_0x589dae['propFix'][_0x5e24c8]||_0x5e24c8];

});

}
});
_0x589dae['extend']({
'prop':function(_0x108277,_0x408b72,_0x1f2730){
var _0x412c5e,_0x5b2eb3,_0x423077=_0x108277['nodeType'];
if(0x3!==_0x423077&&0x8!==_0x423077&&0x2!==_0x423077)return 0x1===_0x423077&&_0x589dae['isXMLDoc'](_0x108277)||(_0x408b72=_0x589dae['propFix'][_0x408b72]||_0x408b72,_0x5b2eb3=_0x589dae['propHooks'][_0x408b72]),void 0x0!==_0x1f2730?_0x5b2eb3&&'set'in _0x5b2eb3&&void 0x0!==(_0x412c5e=_0x5b2eb3['set'](_0x108277,_0x1f2730,_0x408b72))?_0x412c5e:_0x108277[_0x408b72]=_0x1f2730:_0x5b2eb3&&'get'in _0x5b2eb3&&null!==(_0x412c5e=_0x5b2eb3['get'](_0x108277,_0x408b72))?_0x412c5e:_0x108277[_0x408b72];

},'propHooks':{
'tabIndex':{
'get':function(_0x1d5907){
var _0x53eba8=_0x589dae['find']['attr'](_0x1d5907,'tabindex');
return _0x53eba8?parseInt(_0x53eba8,0xa):_0x824e66['test'](_0x1d5907['nodeName'])||_0xb9553e['test'](_0x1d5907['nodeName'])&&_0x1d5907['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x1d5c03['optSelected']||(_0x589dae['propHooks']['selected']={
'get':function(_0x29947b){
_0x29947b=_0x29947b['parentNode'];
return _0x29947b&&_0x29947b['parentNode']&&_0x29947b['parentNode']['selectedIndex'],null;

},'set':function(_0x35813e){
_0x35813e=_0x35813e['parentNode'];
_0x35813e&&(_0x35813e['selectedIndex'],_0x35813e['parentNode']&&_0x35813e['parentNode']['selectedIndex']);

}
});
_0x589dae['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x589dae['propFix'][this['toLowerCase']()]=this;

});
_0x589dae['fn']['extend']({
'addClass':function(_0x156fc7){
var _0x40eb0f,_0x1d7a8f,_0x744681,_0x2758b2,_0xaa8ced,_0x3ec383,_0x23d206=0x0;
if(_0x589dae['isFunction'](_0x156fc7))return this['each'](function(_0x16375f){
_0x589dae(this)['addClass'](_0x156fc7['call'](this,_0x16375f,_0x5004d5(this)));

});
if('string'==typeof _0x156fc7&&_0x156fc7)for(_0x40eb0f=_0x156fc7['match'](_0x525247)||[];
_0x1d7a8f=this[_0x23d206++];
)if(_0x2758b2=_0x5004d5(_0x1d7a8f),_0x744681=0x1===_0x1d7a8f['nodeType']&&'\x20'+_0x3f9503(_0x2758b2)+'\x20'){
for(_0x3ec383=0x0;
_0xaa8ced=_0x40eb0f[_0x3ec383++];
)0x0>_0x744681['indexOf']('\x20'+_0xaa8ced+'\x20')&&(_0x744681+=_0xaa8ced+'\x20');
_0x744681=_0x3f9503(_0x744681);
_0x2758b2!==_0x744681&&_0x1d7a8f['setAttribute']('class',_0x744681);

}return this;

},'removeClass':function(_0x2bee1d){
var _0x6747b8,_0xb9870d,_0x3a1df6,_0x57d948,_0xc0f5b7,_0x321b8d,_0x280798=0x0;
if(_0x589dae['isFunction'](_0x2bee1d))return this['each'](function(_0x33a21d){
_0x589dae(this)['removeClass'](_0x2bee1d['call'](this,_0x33a21d,_0x5004d5(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x2bee1d&&_0x2bee1d)for(_0x6747b8=_0x2bee1d['match'](_0x525247)||[];
_0xb9870d=this[_0x280798++];
)if(_0x57d948=_0x5004d5(_0xb9870d),_0x3a1df6=0x1===_0xb9870d['nodeType']&&'\x20'+_0x3f9503(_0x57d948)+'\x20'){
for(_0x321b8d=0x0;
_0xc0f5b7=_0x6747b8[_0x321b8d++];
)for(;
-0x1<_0x3a1df6['indexOf']('\x20'+_0xc0f5b7+'\x20');
)_0x3a1df6=_0x3a1df6['replace']('\x20'+_0xc0f5b7+'\x20','\x20');
_0x3a1df6=_0x3f9503(_0x3a1df6);
_0x57d948!==_0x3a1df6&&_0xb9870d['setAttribute']('class',_0x3a1df6);

}return this;

},'toggleClass':function(_0x3ebfef,_0x114d6e){
var _0x1e0c25=typeof _0x3ebfef;
return'boolean'==typeof _0x114d6e&&'string'===_0x1e0c25?_0x114d6e?this['addClass'](_0x3ebfef):this['removeClass'](_0x3ebfef):_0x589dae['isFunction'](_0x3ebfef)?this['each'](function(_0x2a9f8b){
_0x589dae(this)['toggleClass'](_0x3ebfef['call'](this,_0x2a9f8b,_0x5004d5(this),_0x114d6e),_0x114d6e);

}):this['each'](function(){
var _0x2b258b,_0x110ad5,_0x57a63e,_0x21e2dc;
if('string'===_0x1e0c25){
_0x110ad5=0x0;
_0x57a63e=_0x589dae(this);
for(_0x21e2dc=_0x3ebfef['match'](_0x525247)||[];
_0x2b258b=_0x21e2dc[_0x110ad5++];
)_0x57a63e['hasClass'](_0x2b258b)?_0x57a63e['removeClass'](_0x2b258b):_0x57a63e['addClass'](_0x2b258b);

}else void 0x0!==_0x3ebfef&&'boolean'!==_0x1e0c25||(_0x2b258b=_0x5004d5(this),_0x2b258b&&_0x4f20c8['set'](this,'__className__',_0x2b258b),this['setAttribute']&&this['setAttribute']('class',_0x2b258b||!0x1===_0x3ebfef?'':_0x4f20c8['get'](this,'__className__')||''));

});

},'hasClass':function(_0x8c933a){
var _0x2053ba,_0x2bccab=0x0;
for(_0x8c933a='\x20'+_0x8c933a+'\x20';
_0x2053ba=this[_0x2bccab++];
)if(0x1===_0x2053ba['nodeType']&&-0x1<('\x20'+_0x3f9503(_0x5004d5(_0x2053ba))+'\x20')['indexOf'](_0x8c933a))return!0x0;
return!0x1;

}
});
var _0x102956=/\r/g;
_0x589dae['fn']['extend']({
'val':function(_0x27750d){
var _0x1fc8ad,_0x2adb9f,_0x2db415,_0x2e71ba=this[0x0];
if(arguments['length'])return _0x2db415=_0x589dae['isFunction'](_0x27750d),this['each'](function(_0xc2bd8b){
var _0x1b7ba3;
0x1===this['nodeType']&&(_0x1b7ba3=_0x2db415?_0x27750d['call'](this,_0xc2bd8b,_0x589dae(this)['val']()):_0x27750d,null==_0x1b7ba3?_0x1b7ba3='':'number'==typeof _0x1b7ba3?_0x1b7ba3+='':Array['isArray'](_0x1b7ba3)&&(_0x1b7ba3=_0x589dae['map'](_0x1b7ba3,function(_0x41e525){
return null==_0x41e525?'':_0x41e525+'';

})),_0x1fc8ad=_0x589dae['valHooks'][this['type']]||_0x589dae['valHooks'][this['nodeName']['toLowerCase']()],_0x1fc8ad&&'set'in _0x1fc8ad&&void 0x0!==_0x1fc8ad['set'](this,_0x1b7ba3,'value')||(this['value']=_0x1b7ba3));

});
if(_0x2e71ba)return _0x1fc8ad=_0x589dae['valHooks'][_0x2e71ba['type']]||_0x589dae['valHooks'][_0x2e71ba['nodeName']['toLowerCase']()],_0x1fc8ad&&'get'in _0x1fc8ad&&void 0x0!==(_0x2adb9f=_0x1fc8ad['get'](_0x2e71ba,'value'))?_0x2adb9f:(_0x2adb9f=_0x2e71ba['value'],'string'==typeof _0x2adb9f?_0x2adb9f['replace'](_0x102956,''):null==_0x2adb9f?'':_0x2adb9f);

}
});
_0x589dae['extend']({
'valHooks':{
'option':{
'get':function(_0x1b9466){
var _0x8372ed=_0x589dae['find']['attr'](_0x1b9466,'value');
return null!=_0x8372ed?_0x8372ed:_0x3f9503(_0x589dae['text'](_0x1b9466));

}
},'select':{
'get':function(_0x37475c){
var _0xc4d31e,_0x5333e6,_0x1ecb58=_0x37475c['options'],_0x3001f6=_0x37475c['selectedIndex'],_0x12c7d5='select-one'===_0x37475c['type'],_0x14335f=_0x12c7d5?null:[],_0x4f6f49=_0x12c7d5?_0x3001f6+0x1:_0x1ecb58['length'];
for(_0x5333e6=0x0>_0x3001f6?_0x4f6f49:_0x12c7d5?_0x3001f6:0x0;
_0x5333e6<_0x4f6f49;
_0x5333e6++)if(_0xc4d31e=_0x1ecb58[_0x5333e6],(_0xc4d31e['selected']||_0x5333e6===_0x3001f6)&&!_0xc4d31e['disabled']&&(!_0xc4d31e['parentNode']['disabled']||!_0x465aac(_0xc4d31e['parentNode'],'optgroup'))){
if(_0x37475c=_0x589dae(_0xc4d31e)['val'](),_0x12c7d5)return _0x37475c;
_0x14335f['push'](_0x37475c);

}return _0x14335f;

},'set':function(_0x4f4271,_0x5badc4){
for(var _0x29a541,_0x117a67,_0x41294d=_0x4f4271['options'],_0x3f5172=_0x589dae['makeArray'](_0x5badc4),_0x2ba3a1=_0x41294d['length'];
_0x2ba3a1--;
)_0x117a67=_0x41294d[_0x2ba3a1],(_0x117a67['selected']=-0x1<_0x589dae['inArray'](_0x589dae['valHooks']['option']['get'](_0x117a67),_0x3f5172))&&(_0x29a541=!0x0);
return _0x29a541||(_0x4f4271['selectedIndex']=-0x1),_0x3f5172;

}
}
}
});
_0x589dae['each'](['radio','checkbox'],function(){
_0x589dae['valHooks'][this]={
'set':function(_0x21b7f6,_0x211d06){
if(Array['isArray'](_0x211d06))return _0x21b7f6['checked']=-0x1<_0x589dae['inArray'](_0x589dae(_0x21b7f6)['val'](),_0x211d06);

}
};
_0x1d5c03['checkOn']||(_0x589dae['valHooks'][this]['get']=function(_0x57579a){
return null===_0x57579a['getAttribute']('value')?'on':_0x57579a['value'];

});

});
var _0x419b92=/^(?:focusinfocus|focusoutblur)$/;
_0x589dae['extend'](_0x589dae['event'],{
'trigger':function(_0x2e16a2,_0x300b20,_0x25c3e4,_0x421af2){
var _0x42998a,_0x27943b,_0x4a7893,_0xc30d7a,_0x53d9fa,_0x206bc8,_0x305675,_0x5e1349=[_0x25c3e4||_0x4007c6],_0x587468=_0x48fe4d['call'](_0x2e16a2,'type')?_0x2e16a2['type']:_0x2e16a2;
_0x42998a=_0x48fe4d['call'](_0x2e16a2,'namespace')?_0x2e16a2['namespace']['split']('.'):[];
if(_0x27943b=_0x4a7893=_0x25c3e4=_0x25c3e4||_0x4007c6,0x3!==_0x25c3e4['nodeType']&&0x8!==_0x25c3e4['nodeType']&&!_0x419b92['test'](_0x587468+_0x589dae['event']['triggered'])&&(-0x1<_0x587468['indexOf']('.')&&(_0x42998a=_0x587468['split']('.'),_0x587468=_0x42998a['shift'](),_0x42998a['sort']()),_0x53d9fa=0x0>_0x587468['indexOf'](':')&&'on'+_0x587468,_0x2e16a2=_0x2e16a2[_0x589dae['expando']]?_0x2e16a2:new _0x589dae['Event'](_0x587468,'object'==typeof _0x2e16a2&&_0x2e16a2),_0x2e16a2['isTrigger']=_0x421af2?0x2:0x3,_0x2e16a2['namespace']=_0x42998a['join']('.'),_0x2e16a2['rnamespace']=_0x2e16a2['namespace']?RegExp('(^|\x5c.)'+_0x42998a['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x2e16a2['result']=void 0x0,_0x2e16a2['target']||(_0x2e16a2['target']=_0x25c3e4),_0x300b20=null==_0x300b20?[_0x2e16a2]:_0x589dae['makeArray'](_0x300b20,[_0x2e16a2]),_0x305675=_0x589dae['event']['special'][_0x587468]||{

},_0x421af2||!_0x305675['trigger']||!0x1!==_0x305675['trigger']['apply'](_0x25c3e4,_0x300b20))){
if(!_0x421af2&&!_0x305675['noBubble']&&!_0x589dae['isWindow'](_0x25c3e4)){
_0xc30d7a=_0x305675['delegateType']||_0x587468;
for(_0x419b92['test'](_0xc30d7a+_0x587468)||(_0x27943b=_0x27943b['parentNode']);
_0x27943b;
_0x27943b=_0x27943b['parentNode'])_0x5e1349['push'](_0x27943b),_0x4a7893=_0x27943b;
_0x4a7893===(_0x25c3e4['ownerDocument']||_0x4007c6)&&_0x5e1349['push'](_0x4a7893['defaultView']||_0x4a7893['parentWindow']||_0x403b27);

}for(_0x42998a=0x0;
(_0x27943b=_0x5e1349[_0x42998a++])&&!_0x2e16a2['isPropagationStopped']();
)_0x2e16a2['type']=0x1<_0x42998a?_0xc30d7a:_0x305675['bindType']||_0x587468,(_0x206bc8=(_0x4f20c8['get'](_0x27943b,'events')||{

})[_0x2e16a2['type']]&&_0x4f20c8['get'](_0x27943b,'handle'))&&_0x206bc8['apply'](_0x27943b,_0x300b20),(_0x206bc8=_0x53d9fa&&_0x27943b[_0x53d9fa])&&_0x206bc8['apply']&&_0xd5bd84(_0x27943b)&&(_0x2e16a2['result']=_0x206bc8['apply'](_0x27943b,_0x300b20),!0x1===_0x2e16a2['result']&&_0x2e16a2['preventDefault']());
return _0x2e16a2['type']=_0x587468,_0x421af2||_0x2e16a2['isDefaultPrevented']()||_0x305675['_default']&&!0x1!==_0x305675['_default']['apply'](_0x5e1349['pop'](),_0x300b20)||!_0xd5bd84(_0x25c3e4)||_0x53d9fa&&_0x589dae['isFunction'](_0x25c3e4[_0x587468])&&!_0x589dae['isWindow'](_0x25c3e4)&&(_0x4a7893=_0x25c3e4[_0x53d9fa],_0x4a7893&&(_0x25c3e4[_0x53d9fa]=null),_0x589dae['event']['triggered']=_0x587468,_0x25c3e4[_0x587468](),_0x589dae['event']['triggered']=void 0x0,_0x4a7893&&(_0x25c3e4[_0x53d9fa]=_0x4a7893)),_0x2e16a2['result'];

}
},'simulate':function(_0x5c9da4,_0x19dedf,_0x1877dc){
_0x5c9da4=_0x589dae['extend'](new _0x589dae['Event'](),_0x1877dc,{
'type':_0x5c9da4,'isSimulated':!0x0
});
_0x589dae['event']['trigger'](_0x5c9da4,null,_0x19dedf);

}
});
_0x589dae['fn']['extend']({
'trigger':function(_0x41aca5,_0x25dd64){
return this['each'](function(){
_0x589dae['event']['trigger'](_0x41aca5,_0x25dd64,this);

});

},'triggerHandler':function(_0x21ffc4,_0xf411e4){
var _0x39a106=this[0x0];
if(_0x39a106)return _0x589dae['event']['trigger'](_0x21ffc4,_0xf411e4,_0x39a106,!0x0);

}
});
_0x589dae['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x2d4e6e,_0x1aca14){
_0x589dae['fn'][_0x1aca14]=function(_0x4bcbb5,_0x569802){
return 0x0<arguments['length']?this['on'](_0x1aca14,null,_0x4bcbb5,_0x569802):this['trigger'](_0x1aca14);

};

});
_0x589dae['fn']['extend']({
'hover':function(_0xc96615,_0x3a773e){
return this['mouseenter'](_0xc96615)['mouseleave'](_0x3a773e||_0xc96615);

}
});
_0x1d5c03['focusin']='onfocusin'in _0x403b27;
_0x1d5c03['focusin']||_0x589dae['each']({
'focus':'focusin','blur':'focusout'
},function(_0x309233,_0x3de33a){
var _0x4a63f9=function(_0x59e2c0){
_0x589dae['event']['simulate'](_0x3de33a,_0x59e2c0['target'],_0x589dae['event']['fix'](_0x59e2c0));

};
_0x589dae['event']['special'][_0x3de33a]={
'setup':function(){
var _0x21c388=this['ownerDocument']||this,_0x4c0dc7=_0x4f20c8['access'](_0x21c388,_0x3de33a);
_0x4c0dc7||_0x21c388['addEventListener'](_0x309233,_0x4a63f9,!0x0);
_0x4f20c8['access'](_0x21c388,_0x3de33a,(_0x4c0dc7||0x0)+0x1);

},'teardown':function(){
var _0x176391=this['ownerDocument']||this,_0x33a16c=_0x4f20c8['access'](_0x176391,_0x3de33a)-0x1;
_0x33a16c?_0x4f20c8['access'](_0x176391,_0x3de33a,_0x33a16c):(_0x176391['removeEventListener'](_0x309233,_0x4a63f9,!0x0),_0x4f20c8['remove'](_0x176391,_0x3de33a));

}
};

});
var _0x1517c7=_0x403b27['location'],_0x5019c9=_0x589dae['now'](),_0x2610e0=/\?/;
_0x589dae['parseXML']=function(_0x40d2c5){
var _0x1c3f1c;
if(!_0x40d2c5||'string'!=typeof _0x40d2c5)return null;
try{
_0x1c3f1c=new _0x403b27['DOMParser']()['parseFromString'](_0x40d2c5,'text/xml');

}catch(_0x49c547){
_0x1c3f1c=void 0x0;

}return _0x1c3f1c&&!_0x1c3f1c['getElementsByTagName']('parsererror')['length']||_0x589dae['error']('Invalid\x20XML:\x20'+_0x40d2c5),_0x1c3f1c;

};
var _0x52e1c4=/\[\]$/,_0xba7d8f=/\r?\n/g,_0x2e6c79=/^(?:submit|button|image|reset|file)$/i,_0x5b6c1d=/^(?:input|select|textarea|keygen)/i;
_0x589dae['param']=function(_0x8704f5,_0x1d73c6){
var _0xe011bc,_0x3f6f5b=[],_0xf0a114=function(_0x41bf1e,_0xfe6b42){
var _0x199cf8=_0x589dae['isFunction'](_0xfe6b42)?_0xfe6b42():_0xfe6b42;
_0x3f6f5b[_0x3f6f5b['length']]=encodeURIComponent(_0x41bf1e)+'='+encodeURIComponent(null==_0x199cf8?'':_0x199cf8);

};
if(Array['isArray'](_0x8704f5)||_0x8704f5['jquery']&&!_0x589dae['isPlainObject'](_0x8704f5))_0x589dae['each'](_0x8704f5,function(){
_0xf0a114(this['name'],this['value']);

});
else for(_0xe011bc in _0x8704f5)_0x30673(_0xe011bc,_0x8704f5[_0xe011bc],_0x1d73c6,_0xf0a114);
return _0x3f6f5b['join']('&');

};
_0x589dae['fn']['extend']({
'serialize':function(){
return _0x589dae['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x429025=_0x589dae['prop'](this,'elements');
return _0x429025?_0x589dae['makeArray'](_0x429025):this;

})['filter'](function(){
var _0x37dd7f=this['type'];
return this['name']&&!_0x589dae(this)['is'](':disabled')&&_0x5b6c1d['test'](this['nodeName'])&&!_0x2e6c79['test'](_0x37dd7f)&&(this['checked']||!_0x36888d['test'](_0x37dd7f));

})['map'](function(_0x3ca5ec,_0x1eb234){
var _0x536c45=_0x589dae(this)['val']();
return null==_0x536c45?null:Array['isArray'](_0x536c45)?_0x589dae['map'](_0x536c45,function(_0x2de2e0){
return{
'name':_0x1eb234['name'],'value':_0x2de2e0['replace'](_0xba7d8f,'\x0d\x0a')
};

}):{
'name':_0x1eb234['name'],'value':_0x536c45['replace'](_0xba7d8f,'\x0d\x0a')
};

})['get']();

}
});
var _0x20777f=/%20/g,_0x34db39=/#.*$/,_0x22d86e=/([?&])_=[^&]*/,_0x4c50c9=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x11d824=/^(?:GET|HEAD)$/,_0xb7cd28=/^\/\//,_0x4eda8a={

},_0x663235={

},_0x108dcb='*/'['concat']('*'),_0xbd3fd6=_0x4007c6['createElement']('a');
_0xbd3fd6['href']=_0x1517c7['href'];
_0x589dae['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x1517c7['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x1517c7['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x108dcb,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x589dae['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x1328e2,_0x24789e){
return _0x24789e?_0x49100a(_0x49100a(_0x1328e2,_0x589dae['ajaxSettings']),_0x24789e):_0x49100a(_0x589dae['ajaxSettings'],_0x1328e2);

},'ajaxPrefilter':_0x1fa4c8(_0x4eda8a),'ajaxTransport':_0x1fa4c8(_0x663235),'ajax':function(_0x4acb45,_0x35b466){
function _0x58175a(_0x301844,_0x1afd09,_0xc6e79b,_0x3d33bb){
var _0x2ae1bb,_0x3cf171,_0x502ab9,_0x5a12d6,_0x85bacc=_0x1afd09;
if(!_0x245792){
_0x245792=!0x0;
_0x468efc&&_0x403b27['clearTimeout'](_0x468efc);
_0x5677c8=void 0x0;
_0x2d202b=_0x3d33bb||'';
_0x41273d['readyState']=0x0<_0x301844?0x4:0x0;
_0x3d33bb=0xc8<=_0x301844&&0x12c>_0x301844||0x130===_0x301844;
if(_0xc6e79b){
_0x502ab9=_0x39fb15;
for(var _0x4249ef=_0x41273d,_0x7320d7,_0xbb2b80,_0x2e1069,_0x2af4db,_0x9c4e7e=_0x502ab9['contents'],_0x2cf0c9=_0x502ab9['dataTypes'];
'*'===_0x2cf0c9[0x0];
)_0x2cf0c9['shift'](),void 0x0===_0x7320d7&&(_0x7320d7=_0x502ab9['mimeType']||_0x4249ef['getResponseHeader']('Content-Type'));
if(_0x7320d7)for(_0xbb2b80 in _0x9c4e7e)if(_0x9c4e7e[_0xbb2b80]&&_0x9c4e7e[_0xbb2b80]['test'](_0x7320d7)){
_0x2cf0c9['unshift'](_0xbb2b80);
break;

}if(_0x2cf0c9[0x0]in _0xc6e79b)_0x2e1069=_0x2cf0c9[0x0];
else{
for(_0xbb2b80 in _0xc6e79b){
if(!_0x2cf0c9[0x0]||_0x502ab9['converters'][_0xbb2b80+'\x20'+_0x2cf0c9[0x0]]){
_0x2e1069=_0xbb2b80;
break;

}_0x2af4db||(_0x2af4db=_0xbb2b80);

}_0x2e1069=_0x2e1069||_0x2af4db;

}_0x502ab9=_0xc6e79b=_0x2e1069?(_0x2e1069!==_0x2cf0c9[0x0]&&_0x2cf0c9['unshift'](_0x2e1069),_0xc6e79b[_0x2e1069]):void 0x0;

}var _0x5e5b12;
_0x1f14df:{
_0xc6e79b=_0x39fb15;
_0x7320d7=_0x502ab9;
_0xbb2b80=_0x41273d;
_0x2e1069=_0x3d33bb;
var _0x38eef5,_0x3a4c92,_0x5d7a48;
_0x502ab9={

};
_0x4249ef=_0xc6e79b['dataTypes']['slice']();
if(_0x4249ef[0x1])for(_0x38eef5 in _0xc6e79b['converters'])_0x502ab9[_0x38eef5['toLowerCase']()]=_0xc6e79b['converters'][_0x38eef5];
for(_0x2af4db=_0x4249ef['shift']();
_0x2af4db;
)if(_0xc6e79b['responseFields'][_0x2af4db]&&(_0xbb2b80[_0xc6e79b['responseFields'][_0x2af4db]]=_0x7320d7),!_0x5d7a48&&_0x2e1069&&_0xc6e79b['dataFilter']&&(_0x7320d7=_0xc6e79b['dataFilter'](_0x7320d7,_0xc6e79b['dataType'])),_0x5d7a48=_0x2af4db,_0x2af4db=_0x4249ef['shift']())if('*'===_0x2af4db)_0x2af4db=_0x5d7a48;
else if('*'!==_0x5d7a48&&_0x5d7a48!==_0x2af4db){
if(_0x38eef5=_0x502ab9[_0x5d7a48+'\x20'+_0x2af4db]||_0x502ab9['*\x20'+_0x2af4db],!_0x38eef5)for(_0x5e5b12 in _0x502ab9)if(_0x3a4c92=_0x5e5b12['split']('\x20'),_0x3a4c92[0x1]===_0x2af4db&&(_0x38eef5=_0x502ab9[_0x5d7a48+'\x20'+_0x3a4c92[0x0]]||_0x502ab9['*\x20'+_0x3a4c92[0x0]])){
!0x0===_0x38eef5?_0x38eef5=_0x502ab9[_0x5e5b12]:!0x0!==_0x502ab9[_0x5e5b12]&&(_0x2af4db=_0x3a4c92[0x0],_0x4249ef['unshift'](_0x3a4c92[0x1]));
break;

}if(!0x0!==_0x38eef5)if(_0x38eef5&&_0xc6e79b['throws'])_0x7320d7=_0x38eef5(_0x7320d7);
else try{
_0x7320d7=_0x38eef5(_0x7320d7);

}catch(_0x1c5f64){
_0x5e5b12={
'state':'parsererror','error':_0x38eef5?_0x1c5f64:'No\x20conversion\x20from\x20'+_0x5d7a48+'\x20to\x20'+_0x2af4db
};
break _0x1f14df;

}
}_0x5e5b12={
'state':'success','data':_0x7320d7
};

}_0x502ab9=_0x5e5b12;
_0x3d33bb?(_0x39fb15['ifModified']&&(_0x5a12d6=_0x41273d['getResponseHeader']('Last-Modified'),_0x5a12d6&&(_0x589dae['lastModified'][_0x412d9e]=_0x5a12d6),_0x5a12d6=_0x41273d['getResponseHeader']('etag'),_0x5a12d6&&(_0x589dae['etag'][_0x412d9e]=_0x5a12d6)),0xcc===_0x301844||'HEAD'===_0x39fb15['type']?_0x85bacc='nocontent':0x130===_0x301844?_0x85bacc='notmodified':(_0x85bacc=_0x502ab9['state'],_0x2ae1bb=_0x502ab9['data'],_0x3cf171=_0x502ab9['error'],_0x3d33bb=!_0x3cf171)):(_0x3cf171=_0x85bacc,!_0x301844&&_0x85bacc||(_0x85bacc='error',0x0>_0x301844&&(_0x301844=0x0)));
_0x41273d['status']=_0x301844;
_0x41273d['statusText']=(_0x1afd09||_0x85bacc)+'';
_0x3d33bb?_0x53d324['resolveWith'](_0x38ba1d,[_0x2ae1bb,_0x85bacc,_0x41273d]):_0x53d324['rejectWith'](_0x38ba1d,[_0x41273d,_0x85bacc,_0x3cf171]);
_0x41273d['statusCode'](_0x3591b9);
_0x3591b9=void 0x0;
_0x430c22&&_0x3da951['trigger'](_0x3d33bb?'ajaxSuccess':'ajaxError',[_0x41273d,_0x39fb15,_0x3d33bb?_0x2ae1bb:_0x3cf171]);
_0x52cf3a['fireWith'](_0x38ba1d,[_0x41273d,_0x85bacc]);
_0x430c22&&(_0x3da951['trigger']('ajaxComplete',[_0x41273d,_0x39fb15]),--_0x589dae['active']||_0x589dae['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x4acb45&&(_0x35b466=_0x4acb45,_0x4acb45=void 0x0);
_0x35b466=_0x35b466||{

};
var _0x5677c8,_0x412d9e,_0x2d202b,_0x4ce918,_0x468efc,_0x411d39,_0x245792,_0x430c22,_0x41c0aa,_0xabca0a,_0x39fb15=_0x589dae['ajaxSetup']({

},_0x35b466),_0x38ba1d=_0x39fb15['context']||_0x39fb15,_0x3da951=_0x39fb15['context']&&(_0x38ba1d['nodeType']||_0x38ba1d['jquery'])?_0x589dae(_0x38ba1d):_0x589dae['event'],_0x53d324=_0x589dae['Deferred'](),_0x52cf3a=_0x589dae['Callbacks']('once\x20memory'),_0x3591b9=_0x39fb15['statusCode']||{

},_0xdf2174={

},_0x40afed={

},_0x197cdb='canceled',_0x41273d={
'readyState':0x0,'getResponseHeader':function(_0x4acd22){
var _0x3d3566;
if(_0x245792){
if(!_0x4ce918)for(_0x4ce918={

};
_0x3d3566=_0x4c50c9['exec'](_0x2d202b);
)_0x4ce918[_0x3d3566[0x1]['toLowerCase']()]=_0x3d3566[0x2];
_0x3d3566=_0x4ce918[_0x4acd22['toLowerCase']()];

}return null==_0x3d3566?null:_0x3d3566;

},'getAllResponseHeaders':function(){
return _0x245792?_0x2d202b:null;

},'setRequestHeader':function(_0x131ca9,_0x77888b){
return null==_0x245792&&(_0x131ca9=_0x40afed[_0x131ca9['toLowerCase']()]=_0x40afed[_0x131ca9['toLowerCase']()]||_0x131ca9,_0xdf2174[_0x131ca9]=_0x77888b),this;

},'overrideMimeType':function(_0x5e7d46){
return null==_0x245792&&(_0x39fb15['mimeType']=_0x5e7d46),this;

},'statusCode':function(_0x29f9c5){
var _0x4da60a;
if(_0x29f9c5)if(_0x245792)_0x41273d['always'](_0x29f9c5[_0x41273d['status']]);
else for(_0x4da60a in _0x29f9c5)_0x3591b9[_0x4da60a]=[_0x3591b9[_0x4da60a],_0x29f9c5[_0x4da60a]];
return this;

},'abort':function(_0x2a2752){
_0x2a2752=_0x2a2752||_0x197cdb;
return _0x5677c8&&_0x5677c8['abort'](_0x2a2752),_0x58175a(0x0,_0x2a2752),this;

}
};
if(_0x53d324['promise'](_0x41273d),_0x39fb15['url']=((_0x4acb45||_0x39fb15['url']||_0x1517c7['href'])+'')['replace'](_0xb7cd28,_0x1517c7['protocol']+'//'),_0x39fb15['type']=_0x35b466['method']||_0x35b466['type']||_0x39fb15['method']||_0x39fb15['type'],_0x39fb15['dataTypes']=(_0x39fb15['dataType']||'*')['toLowerCase']()['match'](_0x525247)||[''],null==_0x39fb15['crossDomain']){
_0x411d39=_0x4007c6['createElement']('a');
try{
_0x411d39['href']=_0x39fb15['url'],_0x411d39['href']=_0x411d39['href'],_0x39fb15['crossDomain']=_0xbd3fd6['protocol']+'//'+_0xbd3fd6['host']!=_0x411d39['protocol']+'//'+_0x411d39['host'];

}catch(_0x5ba0a2){
_0x39fb15['crossDomain']=!0x0;

}
}if(_0x39fb15['data']&&_0x39fb15['processData']&&'string'!=typeof _0x39fb15['data']&&(_0x39fb15['data']=_0x589dae['param'](_0x39fb15['data'],_0x39fb15['traditional'])),_0x267bf6(_0x4eda8a,_0x39fb15,_0x35b466,_0x41273d),_0x245792)return _0x41273d;
(_0x430c22=_0x589dae['event']&&_0x39fb15['global'])&&0x0===_0x589dae['active']++&&_0x589dae['event']['trigger']('ajaxStart');
_0x39fb15['type']=_0x39fb15['type']['toUpperCase']();
_0x39fb15['hasContent']=!_0x11d824['test'](_0x39fb15['type']);
_0x412d9e=_0x39fb15['url']['replace'](_0x34db39,'');
_0x39fb15['hasContent']?_0x39fb15['data']&&_0x39fb15['processData']&&0x0===(_0x39fb15['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x39fb15['data']=_0x39fb15['data']['replace'](_0x20777f,'+')):(_0xabca0a=_0x39fb15['url']['slice'](_0x412d9e['length']),_0x39fb15['data']&&(_0x412d9e+=(_0x2610e0['test'](_0x412d9e)?'&':'?')+_0x39fb15['data'],delete _0x39fb15['data']),!0x1===_0x39fb15['cache']&&(_0x412d9e=_0x412d9e['replace'](_0x22d86e,'$1'),_0xabca0a=(_0x2610e0['test'](_0x412d9e)?'&':'?')+'_='+_0x5019c9++ +_0xabca0a),_0x39fb15['url']=_0x412d9e+_0xabca0a);
_0x39fb15['ifModified']&&(_0x589dae['lastModified'][_0x412d9e]&&_0x41273d['setRequestHeader']('If-Modified-Since',_0x589dae['lastModified'][_0x412d9e]),_0x589dae['etag'][_0x412d9e]&&_0x41273d['setRequestHeader']('If-None-Match',_0x589dae['etag'][_0x412d9e]));
(_0x39fb15['data']&&_0x39fb15['hasContent']&&!0x1!==_0x39fb15['contentType']||_0x35b466['contentType'])&&_0x41273d['setRequestHeader']('Content-Type',_0x39fb15['contentType']);
_0x41273d['setRequestHeader']('Accept',_0x39fb15['dataTypes'][0x0]&&_0x39fb15['accepts'][_0x39fb15['dataTypes'][0x0]]?_0x39fb15['accepts'][_0x39fb15['dataTypes'][0x0]]+('*'!==_0x39fb15['dataTypes'][0x0]?',\x20'+_0x108dcb+';
\x20q=0.01':''):_0x39fb15['accepts']['*']);
for(_0x41c0aa in _0x39fb15['headers'])_0x41273d['setRequestHeader'](_0x41c0aa,_0x39fb15['headers'][_0x41c0aa]);
if(_0x39fb15['beforeSend']&&(!0x1===_0x39fb15['beforeSend']['call'](_0x38ba1d,_0x41273d,_0x39fb15)||_0x245792))return _0x41273d['abort']();
if(_0x197cdb='abort',_0x52cf3a['add'](_0x39fb15['complete']),_0x41273d['done'](_0x39fb15['success']),_0x41273d['fail'](_0x39fb15['error']),_0x5677c8=_0x267bf6(_0x663235,_0x39fb15,_0x35b466,_0x41273d)){
if(_0x41273d['readyState']=0x1,_0x430c22&&_0x3da951['trigger']('ajaxSend',[_0x41273d,_0x39fb15]),_0x245792)return _0x41273d;
_0x39fb15['async']&&0x0<_0x39fb15['timeout']&&(_0x468efc=_0x403b27['setTimeout'](function(){
_0x41273d['abort']('timeout');

},_0x39fb15['timeout']));
try{
_0x245792=!0x1,_0x5677c8['send'](_0xdf2174,_0x58175a);

}catch(_0x11e6a2){
if(_0x245792)throw _0x11e6a2;
_0x58175a(-0x1,_0x11e6a2);

}
}else _0x58175a(-0x1,'No\x20Transport');
return _0x41273d;

},'getJSON':function(_0x4f8769,_0x595fa9,_0x48d12a){
return _0x589dae['get'](_0x4f8769,_0x595fa9,_0x48d12a,'json');

},'getScript':function(_0x529e44,_0x137a3f){
return _0x589dae['get'](_0x529e44,void 0x0,_0x137a3f,'script');

}
});
_0x589dae['each'](['get','post'],function(_0x3e8044,_0x187f58){
_0x589dae[_0x187f58]=function(_0x161b27,_0x2f135e,_0x59dece,_0x4be455){
return _0x589dae['isFunction'](_0x2f135e)&&(_0x4be455=_0x4be455||_0x59dece,_0x59dece=_0x2f135e,_0x2f135e=void 0x0),_0x589dae['ajax'](_0x589dae['extend']({
'url':_0x161b27,'type':_0x187f58,'dataType':_0x4be455,'data':_0x2f135e,'success':_0x59dece
},_0x589dae['isPlainObject'](_0x161b27)&&_0x161b27));

};

});
_0x589dae['_evalUrl']=function(_0x34b504){
return _0x589dae['ajax']({
'url':_0x34b504,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x589dae['fn']['extend']({
'wrapAll':function(_0x9d7b95){
var _0xd9036f;
return this[0x0]&&(_0x589dae['isFunction'](_0x9d7b95)&&(_0x9d7b95=_0x9d7b95['call'](this[0x0])),_0xd9036f=_0x589dae(_0x9d7b95,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0xd9036f['insertBefore'](this[0x0]),_0xd9036f['map'](function(){
for(var _0x5eb042=this;
_0x5eb042['firstElementChild'];
)_0x5eb042=_0x5eb042['firstElementChild'];
return _0x5eb042;

})['append'](this)),this;

},'wrapInner':function(_0x545413){
return _0x589dae['isFunction'](_0x545413)?this['each'](function(_0x18d0af){
_0x589dae(this)['wrapInner'](_0x545413['call'](this,_0x18d0af));

}):this['each'](function(){
var _0x3a6643=_0x589dae(this),_0x46420e=_0x3a6643['contents']();
_0x46420e['length']?_0x46420e['wrapAll'](_0x545413):_0x3a6643['append'](_0x545413);

});

},'wrap':function(_0x4b61e4){
var _0x21575c=_0x589dae['isFunction'](_0x4b61e4);
return this['each'](function(_0x35d45e){
_0x589dae(this)['wrapAll'](_0x21575c?_0x4b61e4['call'](this,_0x35d45e):_0x4b61e4);

});

},'unwrap':function(_0x36c78e){
return this['parent'](_0x36c78e)['not']('body')['each'](function(){
_0x589dae(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x589dae['expr']['pseudos']['hidden']=function(_0x221916){
return!_0x589dae['expr']['pseudos']['visible'](_0x221916);

};
_0x589dae['expr']['pseudos']['visible']=function(_0x46821e){
return!(!_0x46821e['offsetWidth']&&!_0x46821e['offsetHeight']&&!_0x46821e['getClientRects']()['length']);

};
_0x589dae['ajaxSettings']['xhr']=function(){
try{
return new _0x403b27['XMLHttpRequest']();

}catch(_0x379601){

}
};
var _0x1c96f3={
'0':0xc8,1223:0xcc
},_0x25096a=_0x589dae['ajaxSettings']['xhr']();
_0x1d5c03['cors']=!!_0x25096a&&'withCredentials'in _0x25096a;
_0x1d5c03['ajax']=_0x25096a=!!_0x25096a;
_0x589dae['ajaxTransport'](function(_0x50f454){
var _0x126d1d,_0xac1bae;
if(_0x1d5c03['cors']||_0x25096a&&!_0x50f454['crossDomain'])return{
'send':function(_0xf21914,_0x70b306){
var _0x485f0e,_0x984394=_0x50f454['xhr']();
if(_0x984394['open'](_0x50f454['type'],_0x50f454['url'],_0x50f454['async'],_0x50f454['username'],_0x50f454['password']),_0x50f454['xhrFields'])for(_0x485f0e in _0x50f454['xhrFields'])_0x984394[_0x485f0e]=_0x50f454['xhrFields'][_0x485f0e];
_0x50f454['mimeType']&&_0x984394['overrideMimeType']&&_0x984394['overrideMimeType'](_0x50f454['mimeType']);
_0x50f454['crossDomain']||_0xf21914['X-Requested-With']||(_0xf21914['X-Requested-With']='XMLHttpRequest');
for(_0x485f0e in _0xf21914)_0x984394['setRequestHeader'](_0x485f0e,_0xf21914[_0x485f0e]);
_0x126d1d=function(_0x83a197){
return function(){
_0x126d1d&&(_0x126d1d=_0xac1bae=_0x984394['onload']=_0x984394['onerror']=_0x984394['onabort']=_0x984394['onreadystatechange']=null,'abort'===_0x83a197?_0x984394['abort']():'error'===_0x83a197?'number'!=typeof _0x984394['status']?_0x70b306(0x0,'error'):_0x70b306(_0x984394['status'],_0x984394['statusText']):_0x70b306(_0x1c96f3[_0x984394['status']]||_0x984394['status'],_0x984394['statusText'],'text'!==(_0x984394['responseType']||'text')||'string'!=typeof _0x984394['responseText']?{
'binary':_0x984394['response']
}:{
'text':_0x984394['responseText']
},_0x984394['getAllResponseHeaders']()));

};

};
_0x984394['onload']=_0x126d1d();
_0xac1bae=_0x984394['onerror']=_0x126d1d('error');
void 0x0!==_0x984394['onabort']?_0x984394['onabort']=_0xac1bae:_0x984394['onreadystatechange']=function(){
0x4===_0x984394['readyState']&&_0x403b27['setTimeout'](function(){
_0x126d1d&&_0xac1bae();

});

};
_0x126d1d=_0x126d1d('abort');
try{
_0x984394['send'](_0x50f454['hasContent']&&_0x50f454['data']||null);

}catch(_0x449225){
if(_0x126d1d)throw _0x449225;

}
},'abort':function(){
_0x126d1d&&_0x126d1d();

}
};

});
_0x589dae['ajaxPrefilter'](function(_0x2a9e1b){
_0x2a9e1b['crossDomain']&&(_0x2a9e1b['contents']['script']=!0x1);

});
_0x589dae['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x2fe789){
return _0x589dae['globalEval'](_0x2fe789),_0x2fe789;

}
}
});
_0x589dae['ajaxPrefilter']('script',function(_0x3ecce4){
void 0x0===_0x3ecce4['cache']&&(_0x3ecce4['cache']=!0x1);
_0x3ecce4['crossDomain']&&(_0x3ecce4['type']='GET');

});
_0x589dae['ajaxTransport']('script',function(_0x43fc5d){
if(_0x43fc5d['crossDomain']){
var _0xb9058f,_0x34da6b;
return{
'send':function(_0x1fcbbe,_0x19baa4){
_0xb9058f=_0x589dae('<script>')['prop']({
'charset':_0x43fc5d['scriptCharset'],'src':_0x43fc5d['url']
})['on']('load\x20error',_0x34da6b=function(_0x114a08){
_0xb9058f['remove']();
_0x34da6b=null;
_0x114a08&&_0x19baa4('error'===_0x114a08['type']?0x194:0xc8,_0x114a08['type']);

});
_0x4007c6['head']['appendChild'](_0xb9058f[0x0]);

},'abort':function(){
_0x34da6b&&_0x34da6b();

}
};

}
});
var _0xac772c=[],_0x17e156=/(=)\?(?=&|$)|\?\?/;
_0x589dae['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x318e7b=_0xac772c['pop']()||_0x589dae['expando']+'_'+_0x5019c9++;
return this[_0x318e7b]=!0x0,_0x318e7b;

}
});
_0x589dae['ajaxPrefilter']('json\x20jsonp',function(_0xb37082,_0xaaa6c8,_0x51e0a4){
var _0x4dd34f,_0x53d085,_0x37b97c,_0x3d1c50=!0x1!==_0xb37082['jsonp']&&(_0x17e156['test'](_0xb37082['url'])?'url':'string'==typeof _0xb37082['data']&&0x0===(_0xb37082['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x17e156['test'](_0xb37082['data'])&&'data');
if(_0x3d1c50||'jsonp'===_0xb37082['dataTypes'][0x0])return _0x4dd34f=_0xb37082['jsonpCallback']=_0x589dae['isFunction'](_0xb37082['jsonpCallback'])?_0xb37082['jsonpCallback']():_0xb37082['jsonpCallback'],_0x3d1c50?_0xb37082[_0x3d1c50]=_0xb37082[_0x3d1c50]['replace'](_0x17e156,'$1'+_0x4dd34f):!0x1!==_0xb37082['jsonp']&&(_0xb37082['url']+=(_0x2610e0['test'](_0xb37082['url'])?'&':'?')+_0xb37082['jsonp']+'='+_0x4dd34f),_0xb37082['converters']['script\x20json']=function(){
return _0x37b97c||_0x589dae['error'](_0x4dd34f+'\x20was\x20not\x20called'),_0x37b97c[0x0];

},_0xb37082['dataTypes'][0x0]='json',_0x53d085=_0x403b27[_0x4dd34f],_0x403b27[_0x4dd34f]=function(){
_0x37b97c=arguments;

},_0x51e0a4['always'](function(){
void 0x0===_0x53d085?_0x589dae(_0x403b27)['removeProp'](_0x4dd34f):_0x403b27[_0x4dd34f]=_0x53d085;
_0xb37082[_0x4dd34f]&&(_0xb37082['jsonpCallback']=_0xaaa6c8['jsonpCallback'],_0xac772c['push'](_0x4dd34f));
_0x37b97c&&_0x589dae['isFunction'](_0x53d085)&&_0x53d085(_0x37b97c[0x0]);
_0x37b97c=_0x53d085=void 0x0;

}),'script';

});
var _0x1f2df9=_0x1d5c03,_0x37de96,_0x4c56c4=_0x4007c6['implementation']['createHTMLDocument']('')['body'];
_0x37de96=(_0x4c56c4['innerHTML']='<form></form><form></form>',0x2===_0x4c56c4['childNodes']['length']);
_0x1f2df9['createHTMLDocument']=_0x37de96;
_0x589dae['parseHTML']=function(_0x3d4c2f,_0x582bb6,_0x34e804){
if('string'!=typeof _0x3d4c2f)return[];
'boolean'==typeof _0x582bb6&&(_0x34e804=_0x582bb6,_0x582bb6=!0x1);
var _0x377677,_0x1cdf41,_0xdcf0f3;
return _0x582bb6||(_0x1d5c03['createHTMLDocument']?(_0x582bb6=_0x4007c6['implementation']['createHTMLDocument'](''),_0x377677=_0x582bb6['createElement']('base'),_0x377677['href']=_0x4007c6['location']['href'],_0x582bb6['head']['appendChild'](_0x377677)):_0x582bb6=_0x4007c6),_0x1cdf41=_0x147b54['exec'](_0x3d4c2f),_0xdcf0f3=!_0x34e804&&[],_0x1cdf41?[_0x582bb6['createElement'](_0x1cdf41[0x1])]:(_0x1cdf41=_0x3a3125([_0x3d4c2f],_0x582bb6,_0xdcf0f3),_0xdcf0f3&&_0xdcf0f3['length']&&_0x589dae(_0xdcf0f3)['remove'](),_0x589dae['merge']([],_0x1cdf41['childNodes']));

};
_0x589dae['fn']['load']=function(_0x3b1e5c,_0x59cca0,_0x1a1ab8){
var _0x35d610,_0x1b0fb3,_0x363180,_0x1a4581=this,_0x4d20e4=_0x3b1e5c['indexOf']('\x20');
return-0x1<_0x4d20e4&&(_0x35d610=_0x3f9503(_0x3b1e5c['slice'](_0x4d20e4)),_0x3b1e5c=_0x3b1e5c['slice'](0x0,_0x4d20e4)),_0x589dae['isFunction'](_0x59cca0)?(_0x1a1ab8=_0x59cca0,_0x59cca0=void 0x0):_0x59cca0&&'object'==typeof _0x59cca0&&(_0x1b0fb3='POST'),0x0<_0x1a4581['length']&&_0x589dae['ajax']({
'url':_0x3b1e5c,'type':_0x1b0fb3||'GET','dataType':'html','data':_0x59cca0
})['done'](function(_0x30ef3e){
_0x363180=arguments;
_0x1a4581['html'](_0x35d610?_0x589dae('<div>')['append'](_0x589dae['parseHTML'](_0x30ef3e))['find'](_0x35d610):_0x30ef3e);

})['always'](_0x1a1ab8&&function(_0x340131,_0x442c06){
_0x1a4581['each'](function(){
_0x1a1ab8['apply'](this,_0x363180||[_0x340131['responseText'],_0x442c06,_0x340131]);

});

}),this;

};
_0x589dae['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x44ce90,_0x42a6d4){
_0x589dae['fn'][_0x42a6d4]=function(_0x38b6c2){
return this['on'](_0x42a6d4,_0x38b6c2);

};

});
_0x589dae['expr']['pseudos']['animated']=function(_0x3c28fa){
return _0x589dae['grep'](_0x589dae['timers'],function(_0xd953be){
return _0x3c28fa===_0xd953be['elem'];

})['length'];

};
_0x589dae['offset']={
'setOffset':function(_0xb8f905,_0x2b0d8e,_0x3c1711){
var _0x4f44bf,_0x44bd76,_0x5c8ba4,_0x530245,_0x3318bc,_0x4868f1,_0x443bf5=_0x589dae['css'](_0xb8f905,'position'),_0x579302=_0x589dae(_0xb8f905),_0x3d1ee1={

};
'static'===_0x443bf5&&(_0xb8f905['style']['position']='relative');
_0x3318bc=_0x579302['offset']();
_0x5c8ba4=_0x589dae['css'](_0xb8f905,'top');
_0x4868f1=_0x589dae['css'](_0xb8f905,'left');
('absolute'===_0x443bf5||'fixed'===_0x443bf5)&&-0x1<(_0x5c8ba4+_0x4868f1)['indexOf']('auto')?(_0x4f44bf=_0x579302['position'](),_0x530245=_0x4f44bf['top'],_0x44bd76=_0x4f44bf['left']):(_0x530245=parseFloat(_0x5c8ba4)||0x0,_0x44bd76=parseFloat(_0x4868f1)||0x0);
_0x589dae['isFunction'](_0x2b0d8e)&&(_0x2b0d8e=_0x2b0d8e['call'](_0xb8f905,_0x3c1711,_0x589dae['extend']({

},_0x3318bc)));
null!=_0x2b0d8e['top']&&(_0x3d1ee1['top']=_0x2b0d8e['top']-_0x3318bc['top']+_0x530245);
null!=_0x2b0d8e['left']&&(_0x3d1ee1['left']=_0x2b0d8e['left']-_0x3318bc['left']+_0x44bd76);
'using'in _0x2b0d8e?_0x2b0d8e['using']['call'](_0xb8f905,_0x3d1ee1):_0x579302['css'](_0x3d1ee1);

}
};
_0x589dae['fn']['extend']({
'offset':function(_0x2b4ef2){
if(arguments['length'])return void 0x0===_0x2b4ef2?this:this['each'](function(_0x10c3be){
_0x589dae['offset']['setOffset'](this,_0x2b4ef2,_0x10c3be);

});
var _0x5d6393,_0x6015c8,_0x1be1a0,_0x5ecd86,_0x182cee=this[0x0];
if(_0x182cee)return _0x182cee['getClientRects']()['length']?(_0x1be1a0=_0x182cee['getBoundingClientRect'](),_0x5d6393=_0x182cee['ownerDocument'],_0x6015c8=_0x5d6393['documentElement'],_0x5ecd86=_0x5d6393['defaultView'],{
'top':_0x1be1a0['top']+_0x5ecd86['pageYOffset']-_0x6015c8['clientTop'],'left':_0x1be1a0['left']+_0x5ecd86['pageXOffset']-_0x6015c8['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x452646,_0x4bc7ca,_0x5df70a=this[0x0],_0x51fa36={
'top':0x0,'left':0x0
};
return'fixed'===_0x589dae['css'](_0x5df70a,'position')?_0x4bc7ca=_0x5df70a['getBoundingClientRect']():(_0x452646=this['offsetParent'](),_0x4bc7ca=this['offset'](),_0x465aac(_0x452646[0x0],'html')||(_0x51fa36=_0x452646['offset']()),_0x51fa36={
'top':_0x51fa36['top']+_0x589dae['css'](_0x452646[0x0],'borderTopWidth',!0x0),'left':_0x51fa36['left']+_0x589dae['css'](_0x452646[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x4bc7ca['top']-_0x51fa36['top']-_0x589dae['css'](_0x5df70a,'marginTop',!0x0),'left':_0x4bc7ca['left']-_0x51fa36['left']-_0x589dae['css'](_0x5df70a,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0xcd8fd4=this['offsetParent'];
_0xcd8fd4&&'static'===_0x589dae['css'](_0xcd8fd4,'position');
)_0xcd8fd4=_0xcd8fd4['offsetParent'];
return _0xcd8fd4||_0x2e8a91;

});

}
});
_0x589dae['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0xd3c7fa,_0x314ce4){
var _0x59e032='pageYOffset'===_0x314ce4;
_0x589dae['fn'][_0xd3c7fa]=function(_0x2f23f3){
return _0x56c883(this,function(_0x118c68,_0xee7acd,_0x1e1645){
var _0x474817;
return _0x589dae['isWindow'](_0x118c68)?_0x474817=_0x118c68:0x9===_0x118c68['nodeType']&&(_0x474817=_0x118c68['defaultView']),void 0x0===_0x1e1645?_0x474817?_0x474817[_0x314ce4]:_0x118c68[_0xee7acd]:void(_0x474817?_0x474817['scrollTo'](_0x59e032?_0x474817['pageXOffset']:_0x1e1645,_0x59e032?_0x1e1645:_0x474817['pageYOffset']):_0x118c68[_0xee7acd]=_0x1e1645);

},_0xd3c7fa,_0x2f23f3,arguments['length']);

};

});
_0x589dae['each'](['top','left'],function(_0x527844,_0x1ec939){
_0x589dae['cssHooks'][_0x1ec939]=_0x1a9449(_0x1d5c03['pixelPosition'],function(_0x496d0d,_0x1b50e8){
if(_0x1b50e8)return _0x1b50e8=_0x117389(_0x496d0d,_0x1ec939),_0x5a68a9['test'](_0x1b50e8)?_0x589dae(_0x496d0d)['position']()[_0x1ec939]+'px':_0x1b50e8;

});

});
_0x589dae['each']({
'Height':'height','Width':'width'
},function(_0x5f2e06,_0x4ec51b){
_0x589dae['each']({
'padding':'inner'+_0x5f2e06,'content':_0x4ec51b,'':'outer'+_0x5f2e06
},function(_0x8d570e,_0x49d8c4){
_0x589dae['fn'][_0x49d8c4]=function(_0x548a8c,_0x1df913){
var _0x5e056=arguments['length']&&(_0x8d570e||'boolean'!=typeof _0x548a8c),_0x1cc6b8=_0x8d570e||(!0x0===_0x548a8c||!0x0===_0x1df913?'margin':'border');
return _0x56c883(this,function(_0x496843,_0x5e6200,_0x11b4d6){
var _0x427bdd;
return _0x589dae['isWindow'](_0x496843)?0x0===_0x49d8c4['indexOf']('outer')?_0x496843['inner'+_0x5f2e06]:_0x496843['document']['documentElement']['client'+_0x5f2e06]:0x9===_0x496843['nodeType']?(_0x427bdd=_0x496843['documentElement'],Math['max'](_0x496843['body']['scroll'+_0x5f2e06],_0x427bdd['scroll'+_0x5f2e06],_0x496843['body']['offset'+_0x5f2e06],_0x427bdd['offset'+_0x5f2e06],_0x427bdd['client'+_0x5f2e06])):void 0x0===_0x11b4d6?_0x589dae['css'](_0x496843,_0x5e6200,_0x1cc6b8):_0x589dae['style'](_0x496843,_0x5e6200,_0x11b4d6,_0x1cc6b8);

},_0x4ec51b,_0x5e056?_0x548a8c:void 0x0,_0x5e056);

};

});

});
_0x589dae['fn']['extend']({
'bind':function(_0x2ab114,_0x31fe08,_0x2c53fb){
return this['on'](_0x2ab114,null,_0x31fe08,_0x2c53fb);

},'unbind':function(_0x2949d5,_0x257db0){
return this['off'](_0x2949d5,null,_0x257db0);

},'delegate':function(_0x5e6dc3,_0x362b79,_0x562fb4,_0x38a42e){
return this['on'](_0x362b79,_0x5e6dc3,_0x562fb4,_0x38a42e);

},'undelegate':function(_0x1cf2c7,_0x4e411a,_0x19fa7a){
return 0x1===arguments['length']?this['off'](_0x1cf2c7,'**'):this['off'](_0x4e411a,_0x1cf2c7||'**',_0x19fa7a);

}
});
_0x589dae['holdReady']=function(_0x35c7d0){
_0x35c7d0?_0x589dae['readyWait']++:_0x589dae['ready'](!0x0);

};
_0x589dae['isArray']=Array['isArray'];
_0x589dae['parseJSON']=JSON['parse'];
_0x589dae['nodeName']=_0x465aac;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x589dae;

});
var _0x2bdf49=_0x403b27['jQuery'],_0x34c724=_0x403b27['$'];
return _0x589dae['noConflict']=function(_0x5cb945){
return _0x403b27['$']===_0x589dae&&(_0x403b27['$']=_0x34c724),_0x5cb945&&_0x403b27['jQuery']===_0x589dae&&(_0x403b27['jQuery']=_0x2bdf49),_0x589dae;

},_0x5693ec||(_0x403b27['jQuery']=_0x403b27['$']=_0x589dae),_0x589dae;

});
function getInternetExplorerVersion(){
var _0x30193f=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x30193f=parseFloat(RegExp['$1']));
return _0x30193f;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x398edb){
for(var _0x5e64e5=window['location']['search']['substring'](0x1)['split']('&'),_0x1dc2fe=0x0;
_0x1dc2fe<_0x5e64e5['length'];
_0x1dc2fe++){
var _0x4c8bae=_0x5e64e5[_0x1dc2fe]['split']('=');
if(decodeURIComponent(_0x4c8bae[0x0])==_0x398edb)return decodeURIComponent(_0x4c8bae[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x420f52,_0x42ba16){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x42ba16||null;
this['settings']={

};
for(var _0x20ecd8 in this['defaults'])this['settings'][_0x20ecd8]=this['defaults'][_0x20ecd8];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x420f52))for(var _0x1f94ff in _0x420f52)this['settings'][_0x1f94ff]=_0x420f52[_0x1f94ff];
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
var _0x1a0232=this,_0x28980a=this['settings'],_0x351fb8={

},_0x2004f0;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x351fb8=jukebox['Manager']['features']);
if(!0x0===_0x351fb8['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x5e3b1b=function(_0x200f6e){
_0x1a0232['__addToManager'](_0x200f6e);

};
this['context']['addEventListener']('canplaythrough',_0x5e3b1b,!0x0);
window['setTimeout'](function(){
_0x1a0232['context']['removeEventListener']('canplaythrough',_0x5e3b1b,!0x0);
_0x5e3b1b('timeout');

},_0x28980a['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x2004f0 in this['HTML5API'])this[_0x2004f0]=this['HTML5API'][_0x2004f0];
0x1<_0x351fb8['channels']?!0x0===_0x28980a['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x28980a['spritemap'][_0x28980a['autoplay']]&&this['play'](_0x28980a['autoplay']):0x1===_0x351fb8['channels']&&void 0x0!==_0x28980a['spritemap'][_0x28980a['autoplay']]&&(this['backgroundMusic']=_0x28980a['spritemap'][_0x28980a['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x28980a['autoplay']));
0x1==_0x351fb8['channels']&&!0x0!==_0x28980a['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x1a0232['isPlaying']&&(_0x1a0232['pause'](),_0x1a0232['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x1a0232['__wasAutoPaused']&&(_0x1a0232['resume'](),delete _0x1a0232['_wasAutoPaused']);

}));

}else if(!0x0===_0x351fb8['flashaudio']){
for(_0x2004f0 in this['FLASHAPI'])this[_0x2004f0]=this['FLASHAPI'][_0x2004f0];
_0x351fb8=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x28980a['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x351fb8);
!0x0===_0x28980a['autoplay']?this['play'](0x0):_0x28980a['spritemap'][_0x28980a['autoplay']]&&this['play'](_0x28980a['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x200e62){
var _0x5785c9,_0x5e3b7c=this['settings']['flashMediaElement'],_0x39420a,_0x5ae860={
'flashvars':_0x200e62['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x5785c9=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x5785c9);
var _0x3545fa=document['createElement']('object');
_0x3545fa['id']='jukebox-flashstream-'+this['id'];
_0x3545fa['setAttribute']('type','application/x-shockwave-flash');
_0x3545fa['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x3545fa['setAttribute']('width','0');
_0x3545fa['setAttribute']('height','0');
_0x5ae860['movie']=_0x5e3b7c+'?x='+(Date['now']?Date['now']():+new Date());
_0x5ae860['flashvars']=_0x200e62['join']('&amp;
');
for(_0x39420a in _0x5ae860)_0x200e62=document['createElement']('param'),_0x200e62['setAttribute']('name',_0x39420a),_0x200e62['setAttribute']('value',_0x5ae860[_0x39420a]),_0x3545fa['appendChild'](_0x200e62);
_0x5785c9['outerHTML']=_0x3545fa['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x5785c9=document['createElement']('embed');
_0x5785c9['id']='jukebox-flashstream-'+this['id'];
_0x5785c9['setAttribute']('type','application/x-shockwave-flash');
_0x5785c9['setAttribute']('width','100');
_0x5785c9['setAttribute']('height','100');
_0x5ae860['play']=!0x1;
_0x5ae860['loop']=!0x1;
_0x5ae860['src']=_0x5e3b7c+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x39420a in _0x5ae860)_0x5785c9['setAttribute'](_0x39420a,_0x5ae860[_0x39420a]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x5785c9);
this['context']=_0x5785c9;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0xce1295=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0xce1295,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0xce1295-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x1b02c6,_0x432151){
if(null!==this['isPlaying']&&!0x0!==_0x432151)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x1b02c6,this['id']);
else{
var _0xc44a4a=this['settings']['spritemap'],_0x366aa3;
if(void 0x0!==_0xc44a4a[_0x1b02c6])_0x366aa3=_0xc44a4a[_0x1b02c6]['start'];
else if('number'===typeof _0x1b02c6){
_0x366aa3=_0x1b02c6;
for(var _0x595d70 in _0xc44a4a)if(_0x366aa3>=_0xc44a4a[_0x595d70]['start']&&_0x366aa3<=_0xc44a4a[_0x595d70]['end']){
_0x1b02c6=_0x595d70;
break;

}
}void 0x0!==_0x366aa3&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0xc44a4a[_0x1b02c6])&&(this['isPlaying']=this['settings']['spritemap'][_0x1b02c6],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x366aa3));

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

},'resume':function(_0x46d214){
_0x46d214='number'===typeof _0x46d214?_0x46d214:this['__lastPosition'];
if(null!==_0x46d214)return this['play'](_0x46d214),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x13b719){
this['context']['volume']=_0x13b719;
return 0.0001>Math['abs'](this['context']['volume']-_0x13b719)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x408890){
try{
return this['context']['currentTime']=_0x408890,!0x0;

}catch(_0x8e67d){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x39269f){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x39269f),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x2e8118){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x2e8118):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x1994fd){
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
for(var _0x110351 in this['defaults'])this['settings'][_0x110351]=this['defaults'][_0x110351];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x1994fd))for(var _0x5d83f0 in _0x1994fd)this['settings'][_0x5d83f0]=_0x1994fd[_0x5d83f0];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x5a3c04=window['Audio']&&new Audio();
if(_0x5a3c04&&_0x5a3c04['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x275d12=[{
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
}],_0x5dd9d1,_0x18a787,_0x37f15a=0x0,_0xaf11db=_0x275d12['length'];
_0x37f15a<_0xaf11db;
_0x37f15a++)if(_0x18a787=_0x275d12[_0x37f15a]['e'],_0x275d12[_0x37f15a]['m']['length']&&'object'===typeof _0x275d12[_0x37f15a]['m'])for(var _0x4fa7c3=0x0,_0x1f0447=_0x275d12[_0x37f15a]['m']['length'];
_0x4fa7c3<_0x1f0447;
_0x4fa7c3++)if(_0x5dd9d1=_0x275d12[_0x37f15a]['m'][_0x4fa7c3],''!==_0x5a3c04['canPlayType'](_0x5dd9d1)){
this['codecs'][_0x18a787]=_0x5dd9d1;
break;

}else this['codecs'][_0x18a787]||(this['codecs'][_0x18a787]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x5a3c04['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x5a3c04['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x3daadf){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x159521){
return this['__players']&&void 0x0!==this['__players'][_0x159521]?this['__players'][_0x159521]:null;

},'__getClone':function(_0x2c2e38,_0x2d0218){
for(var _0x587e4d in this['__clones']){
var _0xf11e79=this['__clones'][_0x587e4d];
if(null===_0xf11e79['isPlaying']&&_0xf11e79['origin']===_0x2c2e38)return _0xf11e79;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x2d0218)){
_0x587e4d={

};
for(var _0x340b92 in _0x2d0218)_0x587e4d[_0x340b92]=_0x2d0218[_0x340b92];
_0x587e4d['autoplay']=!0x1;
_0x340b92=new jukebox['Player'](_0x587e4d,_0x2c2e38);
_0x340b92['isClone']=!0x0;
_0x340b92['wasReady']=!0x1;
return this['__clones'][_0x340b92['id']]=_0x340b92;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0xa1dc80=this['__queue'][0x0],_0x2c71c0=this['__getPlayerById'](_0xa1dc80['origin']);
if(null!==_0x2c71c0){
var _0x30d01a=this['__getClone'](_0xa1dc80['origin'],_0x2c71c0['settings']);
null!==_0x30d01a&&(!0x0===this['features']['volume']&&(_0x2c71c0=this['__players'][_0xa1dc80['origin']])&&_0x30d01a['setVolume'](_0x2c71c0['getVolume']()),this['add'](_0x30d01a),_0x30d01a['play'](_0xa1dc80['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x30d01a in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0xa1dc80=this['__queue'][0x0],_0x2c71c0=this['__getPlayerById'](_0xa1dc80['origin']),null!==_0x2c71c0&&_0x2c71c0['play'](_0xa1dc80['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0xa1dc80=this['__players'][_0x30d01a],_0x2c71c0=_0xa1dc80['getCurrentTime']()||0x0,_0xa1dc80['isPlaying']&&!0x1===_0xa1dc80['wasReady']?_0xa1dc80['wasReady']=_0xa1dc80['setCurrentTime'](_0xa1dc80['isPlaying']['start']):_0xa1dc80['isPlaying']&&!0x0===_0xa1dc80['wasReady']?_0x2c71c0>_0xa1dc80['isPlaying']['end']&&(!0x0===_0xa1dc80['isPlaying']['loop']?_0xa1dc80['play'](_0xa1dc80['isPlaying']['start'],!0x0):_0xa1dc80['stop']()):_0xa1dc80['isClone']&&null===_0xa1dc80['isPlaying']?this['remove'](_0xa1dc80):void 0x0!==_0xa1dc80['backgroundMusic']&&null===_0xa1dc80['isPlaying']&&_0x2c71c0>_0xa1dc80['backgroundMusic']['end']&&_0xa1dc80['backgroundHackForiOS']();

},'getPlayableResource':function(_0x5b8ebc){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x5b8ebc)&&(_0x5b8ebc=[_0x5b8ebc]);
for(var _0x2fd16f=0x0,_0x4b79e7=_0x5b8ebc['length'];
_0x2fd16f<_0x4b79e7;
_0x2fd16f++){
var _0x15de91=_0x5b8ebc[_0x2fd16f],_0xf4eedb=_0x15de91['match'](/\.([^\.]*)$/)[0x1];
if(_0xf4eedb&&this['codecs'][_0xf4eedb])return _0x15de91;

}return null;

},'add':function(_0x2acf60){
return _0x2acf60 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x2acf60['id']]?(this['__playersLength']++,this['__players'][_0x2acf60['id']]=_0x2acf60,!0x0):!0x1;

},'remove':function(_0x6fd510){
return _0x6fd510 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x6fd510['id']]?(this['__playersLength']--,delete this['__players'][_0x6fd510['id']],!0x0):!0x1;

},'addToQueue':function(_0x5788b8,_0x321637){
return('string'===typeof _0x5788b8||'number'===typeof _0x5788b8)&&void 0x0!==this['__players'][_0x321637]?(this['__queue']['push']({
'pointer':_0x5788b8,'origin':_0x321637
}),!0x0):!0x1;

}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x4c4fc4){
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
for(var _0x3d1e19 in this['defaults'])this['settings'][_0x3d1e19]=this['defaults'][_0x3d1e19];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x4c4fc4))for(var _0x32416d in _0x4c4fc4)this['settings'][_0x32416d]=_0x4c4fc4[_0x32416d];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x498e59=window['Audio']&&new Audio();
if(_0x498e59&&_0x498e59['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x40d1d7=[{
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
}],_0x2d1354,_0x55df4c,_0x557a3c=0x0,_0x5da6f6=_0x40d1d7['length'];
_0x557a3c<_0x5da6f6;
_0x557a3c++)if(_0x55df4c=_0x40d1d7[_0x557a3c]['e'],_0x40d1d7[_0x557a3c]['m']['length']&&'object'===typeof _0x40d1d7[_0x557a3c]['m'])for(var _0x2d87ef=0x0,_0x418274=_0x40d1d7[_0x557a3c]['m']['length'];
_0x2d87ef<_0x418274;
_0x2d87ef++)if(_0x2d1354=_0x40d1d7[_0x557a3c]['m'][_0x2d87ef],''!==_0x498e59['canPlayType'](_0x2d1354)){
this['codecs'][_0x55df4c]=_0x2d1354;
break;

}else this['codecs'][_0x55df4c]||(this['codecs'][_0x55df4c]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x498e59['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x498e59['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x3aeae8){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x4b8392){
return this['__players']&&void 0x0!==this['__players'][_0x4b8392]?this['__players'][_0x4b8392]:null;

},'__getClone':function(_0x402e26,_0x1875f8){
for(var _0xe401e2 in this['__clones']){
var _0x29649a=this['__clones'][_0xe401e2];
if(null===_0x29649a['isPlaying']&&_0x29649a['origin']===_0x402e26)return _0x29649a;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x1875f8)){
_0xe401e2={

};
for(var _0x241b10 in _0x1875f8)_0xe401e2[_0x241b10]=_0x1875f8[_0x241b10];
_0xe401e2['autoplay']=!0x1;
_0x241b10=new jukebox['Player'](_0xe401e2,_0x402e26);
_0x241b10['isClone']=!0x0;
_0x241b10['wasReady']=!0x1;
return this['__clones'][_0x241b10['id']]=_0x241b10;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x1c5c6f=this['__queue'][0x0],_0x2c0232=this['__getPlayerById'](_0x1c5c6f['origin']);
if(null!==_0x2c0232){
var _0x5a901=this['__getClone'](_0x1c5c6f['origin'],_0x2c0232['settings']);
null!==_0x5a901&&(!0x0===this['features']['volume']&&(_0x2c0232=this['__players'][_0x1c5c6f['origin']])&&_0x5a901['setVolume'](_0x2c0232['getVolume']()),this['add'](_0x5a901),_0x5a901['play'](_0x1c5c6f['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x5a901 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x1c5c6f=this['__queue'][0x0],_0x2c0232=this['__getPlayerById'](_0x1c5c6f['origin']),null!==_0x2c0232&&_0x2c0232['play'](_0x1c5c6f['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x1c5c6f=this['__players'][_0x5a901],_0x2c0232=_0x1c5c6f['getCurrentTime']()||0x0,_0x1c5c6f['isPlaying']&&!0x1===_0x1c5c6f['wasReady']?_0x1c5c6f['wasReady']=_0x1c5c6f['setCurrentTime'](_0x1c5c6f['isPlaying']['start']):_0x1c5c6f['isPlaying']&&!0x0===_0x1c5c6f['wasReady']?_0x2c0232>_0x1c5c6f['isPlaying']['end']&&(!0x0===_0x1c5c6f['isPlaying']['loop']?_0x1c5c6f['play'](_0x1c5c6f['isPlaying']['start'],!0x0):_0x1c5c6f['stop']()):_0x1c5c6f['isClone']&&null===_0x1c5c6f['isPlaying']?this['remove'](_0x1c5c6f):void 0x0!==_0x1c5c6f['backgroundMusic']&&null===_0x1c5c6f['isPlaying']&&_0x2c0232>_0x1c5c6f['backgroundMusic']['end']&&_0x1c5c6f['backgroundHackForiOS']();

},'getPlayableResource':function(_0x522c0b){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x522c0b)&&(_0x522c0b=[_0x522c0b]);
for(var _0x7fc5bc=0x0,_0x5d3ccf=_0x522c0b['length'];
_0x7fc5bc<_0x5d3ccf;
_0x7fc5bc++){
var _0x27ad8e=_0x522c0b[_0x7fc5bc],_0x25dd37=_0x27ad8e['match'](/\.([^\.]*)$/)[0x1];
if(_0x25dd37&&this['codecs'][_0x25dd37])return _0x27ad8e;

}return null;

},'add':function(_0x331648){
return _0x331648 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x331648['id']]?(this['__playersLength']++,this['__players'][_0x331648['id']]=_0x331648,!0x0):!0x1;

},'remove':function(_0x5ca50d){
return _0x5ca50d instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x5ca50d['id']]?(this['__playersLength']--,delete this['__players'][_0x5ca50d['id']],!0x0):!0x1;

},'addToQueue':function(_0x5f267c,_0x3d7db3){
return('string'===typeof _0x5f267c||'number'===typeof _0x5f267c)&&void 0x0!==this['__players'][_0x3d7db3]?(this['__queue']['push']({
'pointer':_0x5f267c,'origin':_0x3d7db3
}),!0x0):!0x1;

}
};
(function(){
var _0x2f767e=function(){
this['init']();

};
_0x2f767e['prototype']={
'init':function(){
var _0x1b8395=this||_0x1ab2e4;
_0x1b8395['_counter']=0x3e8;
_0x1b8395['_html5AudioPool']=[];
_0x1b8395['html5PoolSize']=0xa;
_0x1b8395['_codecs']={

};
_0x1b8395['_howls']=[];
_0x1b8395['_muted']=!0x1;
_0x1b8395['_volume']=0x1;
_0x1b8395['_canPlayEvent']='canplaythrough';
_0x1b8395['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x1b8395['masterGain']=null;
_0x1b8395['noAudio']=!0x1;
_0x1b8395['usingWebAudio']=!0x0;
_0x1b8395['autoSuspend']=!0x1;
_0x1b8395['ctx']=null;
_0x1b8395['autoUnlock']=!0x0;
_0x1b8395['_setup']();
return _0x1b8395;

},'volume':function(_0x333890){
var _0x47b8eb=this||_0x1ab2e4;
_0x333890=parseFloat(_0x333890);
_0x47b8eb['ctx']||_0x191308();
if('undefined'!==typeof _0x333890&&0x0<=_0x333890&&0x1>=_0x333890){
_0x47b8eb['_volume']=_0x333890;
if(_0x47b8eb['_muted'])return _0x47b8eb;
_0x47b8eb['usingWebAudio']&&_0x47b8eb['masterGain']['gain']['setValueAtTime'](_0x333890,_0x1ab2e4['ctx']['currentTime']);
for(var _0x4d7708=0x0;
_0x4d7708<_0x47b8eb['_howls']['length'];
_0x4d7708++)if(!_0x47b8eb['_howls'][_0x4d7708]['_webAudio'])for(var _0x2efeb2=_0x47b8eb['_howls'][_0x4d7708]['_getSoundIds'](),_0x3f194e=0x0;
_0x3f194e<_0x2efeb2['length'];
_0x3f194e++){
var _0x510086=_0x47b8eb['_howls'][_0x4d7708]['_soundById'](_0x2efeb2[_0x3f194e]);
_0x510086&&_0x510086['_node']&&(_0x510086['_node']['volume']=_0x510086['_volume']*_0x333890);

}return _0x47b8eb;

}return _0x47b8eb['_volume'];

},'mute':function(_0xe21ec3){
var _0x30fc5d=this||_0x1ab2e4;
_0x30fc5d['ctx']||_0x191308();
_0x30fc5d['_muted']=_0xe21ec3;
_0x30fc5d['usingWebAudio']&&_0x30fc5d['masterGain']['gain']['setValueAtTime'](_0xe21ec3?0x0:_0x30fc5d['_volume'],_0x1ab2e4['ctx']['currentTime']);
for(var _0x26ac22=0x0;
_0x26ac22<_0x30fc5d['_howls']['length'];
_0x26ac22++)if(!_0x30fc5d['_howls'][_0x26ac22]['_webAudio'])for(var _0x172fc2=_0x30fc5d['_howls'][_0x26ac22]['_getSoundIds'](),_0x5e9fa6=0x0;
_0x5e9fa6<_0x172fc2['length'];
_0x5e9fa6++){
var _0xac18f=_0x30fc5d['_howls'][_0x26ac22]['_soundById'](_0x172fc2[_0x5e9fa6]);
_0xac18f&&_0xac18f['_node']&&(_0xac18f['_node']['muted']=_0xe21ec3?!0x0:_0xac18f['_muted']);

}return _0x30fc5d;

},'stop':function(){
for(var _0xc8f41=this||_0x1ab2e4,_0x5d3591=0x0;
_0x5d3591<_0xc8f41['_howls']['length'];
_0x5d3591++)_0xc8f41['_howls'][_0x5d3591]['stop']();
return _0xc8f41;

},'unload':function(){
for(var _0x18fbfb=this||_0x1ab2e4,_0x3834fa=_0x18fbfb['_howls']['length']-0x1;
0x0<=_0x3834fa;
_0x3834fa--)_0x18fbfb['_howls'][_0x3834fa]['unload']();
_0x18fbfb['usingWebAudio']&&_0x18fbfb['ctx']&&'undefined'!==typeof _0x18fbfb['ctx']['close']&&(_0x18fbfb['ctx']['close'](),_0x18fbfb['ctx']=null,_0x191308());
return _0x18fbfb;

},'codecs':function(_0x3a3738){
return(this||_0x1ab2e4)['_codecs'][_0x3a3738['replace'](/^x-/,'')];

},'_setup':function(){
var _0x3f85da=this||_0x1ab2e4;
_0x3f85da['state']=_0x3f85da['ctx']?_0x3f85da['ctx']['state']||'suspended':'suspended';
_0x3f85da['_autoSuspend']();
if(!_0x3f85da['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x41a3ac=new Audio();
'undefined'===typeof _0x41a3ac['oncanplaythrough']&&(_0x3f85da['_canPlayEvent']='canplay');

}catch(_0x2cca04){
_0x3f85da['noAudio']=!0x0;

}else _0x3f85da['noAudio']=!0x0;
try{
_0x41a3ac=new Audio(),_0x41a3ac['muted']&&(_0x3f85da['noAudio']=!0x0);

}catch(_0x506200){

}_0x3f85da['noAudio']||_0x3f85da['_setupCodecs']();
return _0x3f85da;

},'_setupCodecs':function(){
var _0x52fad4=this||_0x1ab2e4,_0x21ced4=null;
try{
_0x21ced4='undefined'!==typeof Audio?new Audio():null;

}catch(_0x50ec47){
return _0x52fad4;

}if(!_0x21ced4||'function'!==typeof _0x21ced4['canPlayType'])return _0x52fad4;
var _0x2d0a4c=_0x21ced4['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x2f0718=_0x52fad4['_navigator']&&_0x52fad4['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x2f0718=_0x2f0718&&0x21>parseInt(_0x2f0718[0x0]['split']('/')[0x1],0xa);
_0x52fad4['_codecs']={
'mp3':!(_0x2f0718||!_0x2d0a4c&&!_0x21ced4['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x2d0a4c,'opus':!!_0x21ced4['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x21ced4['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x21ced4['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x21ced4['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x21ced4['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x21ced4['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x21ced4['canPlayType']('audio/x-m4a;
')||_0x21ced4['canPlayType']('audio/m4a;
')||_0x21ced4['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x21ced4['canPlayType']('audio/x-m4b;
')||_0x21ced4['canPlayType']('audio/m4b;
')||_0x21ced4['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x21ced4['canPlayType']('audio/x-mp4;
')||_0x21ced4['canPlayType']('audio/mp4;
')||_0x21ced4['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x21ced4['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x21ced4['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x21ced4['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x21ced4['canPlayType']('audio/x-flac;
')||_0x21ced4['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x52fad4;

},'_unlockAudio':function(){
var _0x5c1189=this||_0x1ab2e4;
if(!_0x5c1189['_audioUnlocked']&&_0x5c1189['ctx']){
_0x5c1189['_audioUnlocked']=!0x1;
_0x5c1189['autoUnlock']=!0x1;
!_0x5c1189['_mobileUnloaded']&&0xac44!==_0x5c1189['ctx']['sampleRate']&&(_0x5c1189['_mobileUnloaded']=!0x0,_0x5c1189['unload']());
_0x5c1189['_scratchBuffer']=_0x5c1189['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x7a0b8e=function(){
for(;
_0x5c1189['_html5AudioPool']['length']<_0x5c1189['html5PoolSize'];
)try{
var _0x5d7a82=new Audio();
_0x5d7a82['_unlocked']=!0x0;
_0x5c1189['_releaseHtml5Audio'](_0x5d7a82);

}catch(_0xe03c57){
_0x5c1189['noAudio']=!0x0;
break;

}for(_0x5d7a82=0x0;
_0x5d7a82<_0x5c1189['_howls']['length'];
_0x5d7a82++)if(!_0x5c1189['_howls'][_0x5d7a82]['_webAudio'])for(var _0x5b2df3=_0x5c1189['_howls'][_0x5d7a82]['_getSoundIds'](),_0x352c52=0x0;
_0x352c52<_0x5b2df3['length'];
_0x352c52++){
var _0x5723d8=_0x5c1189['_howls'][_0x5d7a82]['_soundById'](_0x5b2df3[_0x352c52]);
_0x5723d8&&_0x5723d8['_node']&&!_0x5723d8['_node']['_unlocked']&&(_0x5723d8['_node']['_unlocked']=!0x0,_0x5723d8['_node']['load']());

}_0x5c1189['_autoResume']();
var _0x4ce32e=_0x5c1189['ctx']['createBufferSource']();
_0x4ce32e['buffer']=_0x5c1189['_scratchBuffer'];
_0x4ce32e['connect'](_0x5c1189['ctx']['destination']);
'undefined'===typeof _0x4ce32e['start']?_0x4ce32e['noteOn'](0x0):_0x4ce32e['start'](0x0);
'function'===typeof _0x5c1189['ctx']['resume']&&_0x5c1189['ctx']['resume']();
_0x4ce32e['onended']=function(){
_0x4ce32e['disconnect'](0x0);
_0x5c1189['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x7a0b8e,!0x0);
document['removeEventListener']('touchend',_0x7a0b8e,!0x0);
document['removeEventListener']('click',_0x7a0b8e,!0x0);
for(var _0x4021bb=0x0;
_0x4021bb<_0x5c1189['_howls']['length'];
_0x4021bb++)_0x5c1189['_howls'][_0x4021bb]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x7a0b8e,!0x0);
document['addEventListener']('touchend',_0x7a0b8e,!0x0);
document['addEventListener']('click',_0x7a0b8e,!0x0);
return _0x5c1189;

}
},'_obtainHtml5Audio':function(){
var _0x2442f7=this||_0x1ab2e4;
if(_0x2442f7['_html5AudioPool']['length'])return _0x2442f7['_html5AudioPool']['pop']();
(_0x2442f7=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x2442f7 instanceof Promise||'function'===typeof _0x2442f7['then'])&&_0x2442f7['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x5e059f){
var _0x1fa894=this||_0x1ab2e4;
_0x5e059f['_unlocked']&&_0x1fa894['_html5AudioPool']['push'](_0x5e059f);
return _0x1fa894;

},'_autoSuspend':function(){
var _0x4b53cf=this;
if(_0x4b53cf['autoSuspend']&&_0x4b53cf['ctx']&&'undefined'!==typeof _0x4b53cf['ctx']['suspend']&&_0x1ab2e4['usingWebAudio']){
for(var _0x5de06f=0x0;
_0x5de06f<_0x4b53cf['_howls']['length'];
_0x5de06f++)if(_0x4b53cf['_howls'][_0x5de06f]['_webAudio'])for(var _0x54b70f=0x0;
_0x54b70f<_0x4b53cf['_howls'][_0x5de06f]['_sounds']['length'];
_0x54b70f++)if(!_0x4b53cf['_howls'][_0x5de06f]['_sounds'][_0x54b70f]['_paused'])return _0x4b53cf;
_0x4b53cf['_suspendTimer']&&clearTimeout(_0x4b53cf['_suspendTimer']);
_0x4b53cf['_suspendTimer']=setTimeout(function(){
if(_0x4b53cf['autoSuspend']){
_0x4b53cf['_suspendTimer']=null;
_0x4b53cf['state']='suspending';
var _0x15b49e=function(){
_0x4b53cf['state']='suspended';
_0x4b53cf['_resumeAfterSuspend']&&(delete _0x4b53cf['_resumeAfterSuspend'],_0x4b53cf['_autoResume']());

};
_0x4b53cf['ctx']['suspend']()['then'](_0x15b49e,_0x15b49e);

}
},0x7530);
return _0x4b53cf;

}
},'_autoResume':function(){
var _0x2f0d2c=this;
if(_0x2f0d2c['ctx']&&'undefined'!==typeof _0x2f0d2c['ctx']['resume']&&_0x1ab2e4['usingWebAudio'])return'running'===_0x2f0d2c['state']&&'interrupted'!==_0x2f0d2c['ctx']['state']&&_0x2f0d2c['_suspendTimer']?(clearTimeout(_0x2f0d2c['_suspendTimer']),_0x2f0d2c['_suspendTimer']=null):'suspended'===_0x2f0d2c['state']||'running'===_0x2f0d2c['state']&&'interrupted'===_0x2f0d2c['ctx']['state']?(_0x2f0d2c['ctx']['resume']()['then'](function(){
_0x2f0d2c['state']='running';
for(var _0x376886=0x0;
_0x376886<_0x2f0d2c['_howls']['length'];
_0x376886++)_0x2f0d2c['_howls'][_0x376886]['_emit']('resume');

}),_0x2f0d2c['_suspendTimer']&&(clearTimeout(_0x2f0d2c['_suspendTimer']),_0x2f0d2c['_suspendTimer']=null)):'suspending'===_0x2f0d2c['state']&&(_0x2f0d2c['_resumeAfterSuspend']=!0x0),_0x2f0d2c;

}
};
var _0x1ab2e4=new _0x2f767e(),_0x3ac022=function(_0x14a69a){
!_0x14a69a['src']||0x0===_0x14a69a['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x14a69a);

};
_0x3ac022['prototype']={
'init':function(_0x1d320a){
var _0x33b829=this;
_0x1ab2e4['ctx']||_0x191308();
_0x33b829['_autoplay']=_0x1d320a['autoplay']||!0x1;
_0x33b829['_format']='string'!==typeof _0x1d320a['format']?_0x1d320a['format']:[_0x1d320a['format']];
_0x33b829['_html5']=_0x1d320a['html5']||!0x1;
_0x33b829['_muted']=_0x1d320a['mute']||!0x1;
_0x33b829['_loop']=_0x1d320a['loop']||!0x1;
_0x33b829['_pool']=_0x1d320a['pool']||0x5;
_0x33b829['_preload']='boolean'===typeof _0x1d320a['preload']||'metadata'===_0x1d320a['preload']?_0x1d320a['preload']:!0x0;
_0x33b829['_rate']=_0x1d320a['rate']||0x1;
_0x33b829['_sprite']=_0x1d320a['sprite']||{

};
_0x33b829['_src']='string'!==typeof _0x1d320a['src']?_0x1d320a['src']:[_0x1d320a['src']];
_0x33b829['_volume']=void 0x0!==_0x1d320a['volume']?_0x1d320a['volume']:0x1;
_0x33b829['_xhr']={
'method':_0x1d320a['xhr']&&_0x1d320a['xhr']['method']?_0x1d320a['xhr']['method']:'GET','headers':_0x1d320a['xhr']&&_0x1d320a['xhr']['headers']?_0x1d320a['xhr']['headers']:null,'withCredentials':_0x1d320a['xhr']&&_0x1d320a['xhr']['withCredentials']?_0x1d320a['xhr']['withCredentials']:!0x1
};
_0x33b829['_duration']=0x0;
_0x33b829['_state']='unloaded';
_0x33b829['_sounds']=[];
_0x33b829['_endTimers']={

};
_0x33b829['_queue']=[];
_0x33b829['_playLock']=!0x1;
_0x33b829['_onend']=_0x1d320a['onend']?[{
'fn':_0x1d320a['onend']
}]:[];
_0x33b829['_onfade']=_0x1d320a['onfade']?[{
'fn':_0x1d320a['onfade']
}]:[];
_0x33b829['_onload']=_0x1d320a['onload']?[{
'fn':_0x1d320a['onload']
}]:[];
_0x33b829['_onloaderror']=_0x1d320a['onloaderror']?[{
'fn':_0x1d320a['onloaderror']
}]:[];
_0x33b829['_onplayerror']=_0x1d320a['onplayerror']?[{
'fn':_0x1d320a['onplayerror']
}]:[];
_0x33b829['_onpause']=_0x1d320a['onpause']?[{
'fn':_0x1d320a['onpause']
}]:[];
_0x33b829['_onplay']=_0x1d320a['onplay']?[{
'fn':_0x1d320a['onplay']
}]:[];
_0x33b829['_onstop']=_0x1d320a['onstop']?[{
'fn':_0x1d320a['onstop']
}]:[];
_0x33b829['_onmute']=_0x1d320a['onmute']?[{
'fn':_0x1d320a['onmute']
}]:[];
_0x33b829['_onvolume']=_0x1d320a['onvolume']?[{
'fn':_0x1d320a['onvolume']
}]:[];
_0x33b829['_onrate']=_0x1d320a['onrate']?[{
'fn':_0x1d320a['onrate']
}]:[];
_0x33b829['_onseek']=_0x1d320a['onseek']?[{
'fn':_0x1d320a['onseek']
}]:[];
_0x33b829['_onunlock']=_0x1d320a['onunlock']?[{
'fn':_0x1d320a['onunlock']
}]:[];
_0x33b829['_onresume']=[];
_0x33b829['_webAudio']=_0x1ab2e4['usingWebAudio']&&!_0x33b829['_html5'];
'undefined'!==typeof _0x1ab2e4['ctx']&&_0x1ab2e4['ctx']&&_0x1ab2e4['autoUnlock']&&_0x1ab2e4['_unlockAudio']();
_0x1ab2e4['_howls']['push'](_0x33b829);
_0x33b829['_autoplay']&&_0x33b829['_queue']['push']({
'event':'play','action':function(){
_0x33b829['play']();

}
});
_0x33b829['_preload']&&'none'!==_0x33b829['_preload']&&_0x33b829['load']();
return _0x33b829;

},'load':function(){
var _0x5c56b9=null;
if(_0x1ab2e4['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x2ef101=0x0;
_0x2ef101<this['_src']['length'];
_0x2ef101++){
var _0x2b4e73,_0x899fee;
if(this['_format']&&this['_format'][_0x2ef101])_0x2b4e73=this['_format'][_0x2ef101];
else{
_0x899fee=this['_src'][_0x2ef101];
if('string'!==typeof _0x899fee){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x2b4e73=/^data:audio\/([^;
,]+);
/i['exec'](_0x899fee))||(_0x2b4e73=/\.([^.]+)$/['exec'](_0x899fee['split']('?',0x1)[0x0]));
_0x2b4e73&&(_0x2b4e73=_0x2b4e73[0x1]['toLowerCase']());

}_0x2b4e73||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x2b4e73&&_0x1ab2e4['codecs'](_0x2b4e73)){
_0x5c56b9=this['_src'][_0x2ef101];
break;

}
}if(_0x5c56b9){
this['_src']=_0x5c56b9;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x5c56b9['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x281dd4(this);
if(this['_webAudio']){
var _0x5abba8=this,_0x377507=_0x5abba8['_src'];
if(_0x170df5[_0x377507])_0x5abba8['_duration']=_0x170df5[_0x377507]['duration'],_0x5bf7f3(_0x5abba8);
else if(/^data:[^;
]+;
base64,/['test'](_0x377507)){
_0x5c56b9=atob(_0x377507['split'](',')[0x1]);
_0x2ef101=new Uint8Array(_0x5c56b9['length']);
for(_0x2b4e73=0x0;
_0x2b4e73<_0x5c56b9['length'];
++_0x2b4e73)_0x2ef101[_0x2b4e73]=_0x5c56b9['charCodeAt'](_0x2b4e73);
_0x21e8bf(_0x2ef101['buffer'],_0x5abba8);

}else{
var _0x1970a8=new XMLHttpRequest();
_0x1970a8['open'](_0x5abba8['_xhr']['method'],_0x377507,!0x0);
_0x1970a8['withCredentials']=_0x5abba8['_xhr']['withCredentials'];
_0x1970a8['responseType']='arraybuffer';
_0x5abba8['_xhr']['headers']&&Object['keys'](_0x5abba8['_xhr']['headers'])['forEach'](function(_0x2e6d3f){
_0x1970a8['setRequestHeader'](_0x2e6d3f,_0x5abba8['_xhr']['headers'][_0x2e6d3f]);

});
_0x1970a8['onload']=function(){
var _0x915bfe=(_0x1970a8['status']+'')[0x0];
'0'!==_0x915bfe&&'2'!==_0x915bfe&&'3'!==_0x915bfe?_0x5abba8['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x1970a8['status']+'.'):_0x21e8bf(_0x1970a8['response'],_0x5abba8);

};
_0x1970a8['onerror']=function(){
_0x5abba8['_webAudio']&&(_0x5abba8['_html5']=!0x0,_0x5abba8['_webAudio']=!0x1,_0x5abba8['_sounds']=[],delete _0x170df5[_0x377507],_0x5abba8['load']());

};
try{
_0x1970a8['send']();

}catch(_0x2a2d35){
_0x1970a8['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x18f1a4,_0x532810){
var _0x50f770=this,_0x3c111f=null;
if('number'===typeof _0x18f1a4)_0x3c111f=_0x18f1a4,_0x18f1a4=null;
else{
if('string'===typeof _0x18f1a4&&'loaded'===_0x50f770['_state']&&!_0x50f770['_sprite'][_0x18f1a4])return null;
if('undefined'===typeof _0x18f1a4&&(_0x18f1a4='__default',!_0x50f770['_playLock'])){
for(var _0x447470=0x0,_0x5b05d0=0x0;
_0x5b05d0<_0x50f770['_sounds']['length'];
_0x5b05d0++)_0x50f770['_sounds'][_0x5b05d0]['_paused']&&!_0x50f770['_sounds'][_0x5b05d0]['_ended']&&(_0x447470++,_0x3c111f=_0x50f770['_sounds'][_0x5b05d0]['_id']);
0x1===_0x447470?_0x18f1a4=null:_0x3c111f=null;

}
}var _0x24c379=_0x3c111f?_0x50f770['_soundById'](_0x3c111f):_0x50f770['_inactiveSound']();
if(!_0x24c379)return null;
_0x3c111f&&!_0x18f1a4&&(_0x18f1a4=_0x24c379['_sprite']||'__default');
if('loaded'!==_0x50f770['_state']){
_0x24c379['_sprite']=_0x18f1a4;
_0x24c379['_ended']=!0x1;
var _0x5d2dfd=_0x24c379['_id'];
_0x50f770['_queue']['push']({
'event':'play','action':function(){
_0x50f770['play'](_0x5d2dfd);

}
});
return _0x5d2dfd;

}if(_0x3c111f&&!_0x24c379['_paused'])return _0x532810||_0x50f770['_loadQueue']('play'),_0x24c379['_id'];
_0x50f770['_webAudio']&&_0x1ab2e4['_autoResume']();
var _0x14c39f=Math['max'](0x0,0x0<_0x24c379['_seek']?_0x24c379['_seek']:_0x50f770['_sprite'][_0x18f1a4][0x0]/0x3e8),_0x4c4a20=Math['max'](0x0,(_0x50f770['_sprite'][_0x18f1a4][0x0]+_0x50f770['_sprite'][_0x18f1a4][0x1])/0x3e8-_0x14c39f),_0x3e2805=0x3e8*_0x4c4a20/Math['abs'](_0x24c379['_rate']),_0x13c204=_0x50f770['_sprite'][_0x18f1a4][0x0]/0x3e8,_0x3195f9=(_0x50f770['_sprite'][_0x18f1a4][0x0]+_0x50f770['_sprite'][_0x18f1a4][0x1])/0x3e8;
_0x24c379['_sprite']=_0x18f1a4;
_0x24c379['_ended']=!0x1;
var _0xf4fbc6=function(){
_0x24c379['_paused']=!0x1;
_0x24c379['_seek']=_0x14c39f;
_0x24c379['_start']=_0x13c204;
_0x24c379['_stop']=_0x3195f9;
_0x24c379['_loop']=!(!_0x24c379['_loop']&&!_0x50f770['_sprite'][_0x18f1a4][0x2]);

};
if(_0x14c39f>=_0x3195f9)_0x50f770['_ended'](_0x24c379);
else{
var _0x40ab32=_0x24c379['_node'];
if(_0x50f770['_webAudio'])_0x3c111f=function(){
_0x50f770['_playLock']=!0x1;
_0xf4fbc6();
_0x50f770['_refreshBuffer'](_0x24c379);
_0x40ab32['gain']['setValueAtTime'](_0x24c379['_muted']||_0x50f770['_muted']?0x0:_0x24c379['_volume'],_0x1ab2e4['ctx']['currentTime']);
_0x24c379['_playStart']=_0x1ab2e4['ctx']['currentTime'];
'undefined'===typeof _0x40ab32['bufferSource']['start']?_0x24c379['_loop']?_0x40ab32['bufferSource']['noteGrainOn'](0x0,_0x14c39f,0x15180):_0x40ab32['bufferSource']['noteGrainOn'](0x0,_0x14c39f,_0x4c4a20):_0x24c379['_loop']?_0x40ab32['bufferSource']['start'](0x0,_0x14c39f,0x15180):_0x40ab32['bufferSource']['start'](0x0,_0x14c39f,_0x4c4a20);
Infinity!==_0x3e2805&&(_0x50f770['_endTimers'][_0x24c379['_id']]=setTimeout(_0x50f770['_ended']['bind'](_0x50f770,_0x24c379),_0x3e2805));
_0x532810||setTimeout(function(){
_0x50f770['_emit']('play',_0x24c379['_id']);
_0x50f770['_loadQueue']();

},0x0);

},'running'===_0x1ab2e4['state']&&'interrupted'!==_0x1ab2e4['ctx']['state']?_0x3c111f():(_0x50f770['_playLock']=!0x0,_0x50f770['once']('resume',_0x3c111f),_0x50f770['_clearTimer'](_0x24c379['_id']));
else{
var _0x842f0f=function(){
_0x40ab32['currentTime']=_0x14c39f;
_0x40ab32['muted']=_0x24c379['_muted']||_0x50f770['_muted']||_0x1ab2e4['_muted']||_0x40ab32['muted'];
_0x40ab32['volume']=_0x24c379['_volume']*_0x1ab2e4['volume']();
_0x40ab32['playbackRate']=_0x24c379['_rate'];
try{
var _0x523553=_0x40ab32['play']();
_0x523553&&'undefined'!==typeof Promise&&(_0x523553 instanceof Promise||'function'===typeof _0x523553['then'])?(_0x50f770['_playLock']=!0x0,_0xf4fbc6(),_0x523553['then'](function(){
_0x50f770['_playLock']=!0x1;
_0x40ab32['_unlocked']=!0x0;
_0x532810||(_0x50f770['_emit']('play',_0x24c379['_id']),_0x50f770['_loadQueue']());

})['catch'](function(){
_0x50f770['_playLock']=!0x1;
_0x50f770['_emit']('playerror',_0x24c379['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x24c379['_ended']=!0x0;
_0x24c379['_paused']=!0x0;

})):_0x532810||(_0x50f770['_playLock']=!0x1,_0xf4fbc6(),_0x50f770['_emit']('play',_0x24c379['_id']),_0x50f770['_loadQueue']());
_0x40ab32['playbackRate']=_0x24c379['_rate'];
_0x40ab32['paused']?_0x50f770['_emit']('playerror',_0x24c379['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x18f1a4||_0x24c379['_loop']?_0x50f770['_endTimers'][_0x24c379['_id']]=setTimeout(_0x50f770['_ended']['bind'](_0x50f770,_0x24c379),_0x3e2805):(_0x50f770['_endTimers'][_0x24c379['_id']]=function(){
_0x50f770['_ended'](_0x24c379);
_0x40ab32['removeEventListener']('ended',_0x50f770['_endTimers'][_0x24c379['_id']],!0x1);

},_0x40ab32['addEventListener']('ended',_0x50f770['_endTimers'][_0x24c379['_id']],!0x1));

}catch(_0x25434b){
_0x50f770['_emit']('playerror',_0x24c379['_id'],_0x25434b);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x40ab32['src']&&(_0x40ab32['src']=_0x50f770['_src'],_0x40ab32['load']());
_0x3c111f=window&&window['ejecta']||!_0x40ab32['readyState']&&_0x1ab2e4['_navigator']['isCocoonJS'];
if(0x3<=_0x40ab32['readyState']||_0x3c111f)_0x842f0f();
else{
_0x50f770['_playLock']=!0x0;
var _0x499090=function(){
_0x842f0f();
_0x40ab32['removeEventListener'](_0x1ab2e4['_canPlayEvent'],_0x499090,!0x1);

};
_0x40ab32['addEventListener'](_0x1ab2e4['_canPlayEvent'],_0x499090,!0x1);
_0x50f770['_clearTimer'](_0x24c379['_id']);

}
}return _0x24c379['_id'];

}
},'pause':function(_0x2d6590,_0x3a13dc){
var _0x4ca71c=this;
if('loaded'!==_0x4ca71c['_state']||_0x4ca71c['_playLock'])return _0x4ca71c['_queue']['push']({
'event':'pause','action':function(){
_0x4ca71c['pause'](_0x2d6590);

}
}),_0x4ca71c;
for(var _0x3712c2=_0x4ca71c['_getSoundIds'](_0x2d6590),_0x431774=0x0;
_0x431774<_0x3712c2['length'];
_0x431774++){
_0x4ca71c['_clearTimer'](_0x3712c2[_0x431774]);
var _0x131b8a=_0x4ca71c['_soundById'](_0x3712c2[_0x431774]);
if(_0x131b8a&&!_0x131b8a['_paused']&&(_0x131b8a['_seek']=_0x4ca71c['seek'](_0x3712c2[_0x431774]),_0x131b8a['_rateSeek']=0x0,_0x131b8a['_paused']=!0x0,_0x4ca71c['_stopFade'](_0x3712c2[_0x431774]),_0x131b8a['_node']))if(_0x4ca71c['_webAudio']){
if(!_0x131b8a['_node']['bufferSource'])continue;
'undefined'===typeof _0x131b8a['_node']['bufferSource']['stop']?_0x131b8a['_node']['bufferSource']['noteOff'](0x0):_0x131b8a['_node']['bufferSource']['stop'](0x0);
_0x4ca71c['_cleanBuffer'](_0x131b8a['_node']);

}else(!isNaN(_0x131b8a['_node']['duration'])||Infinity===_0x131b8a['_node']['duration'])&&_0x131b8a['_node']['pause']();
_0x3a13dc||_0x4ca71c['_emit']('pause',_0x131b8a?_0x131b8a['_id']:null);

}return _0x4ca71c;

},'stop':function(_0x4e8326,_0x32a8b6){
var _0x2a5435=this;
if('loaded'!==_0x2a5435['_state']||_0x2a5435['_playLock'])return _0x2a5435['_queue']['push']({
'event':'stop','action':function(){
_0x2a5435['stop'](_0x4e8326);

}
}),_0x2a5435;
for(var _0x45f1bd=_0x2a5435['_getSoundIds'](_0x4e8326),_0x13b56d=0x0;
_0x13b56d<_0x45f1bd['length'];
_0x13b56d++){
_0x2a5435['_clearTimer'](_0x45f1bd[_0x13b56d]);
var _0x3a6a61=_0x2a5435['_soundById'](_0x45f1bd[_0x13b56d]);
if(_0x3a6a61){
_0x3a6a61['_seek']=_0x3a6a61['_start']||0x0;
_0x3a6a61['_rateSeek']=0x0;
_0x3a6a61['_paused']=!0x0;
_0x3a6a61['_ended']=!0x0;
_0x2a5435['_stopFade'](_0x45f1bd[_0x13b56d]);
if(_0x3a6a61['_node'])if(_0x2a5435['_webAudio'])_0x3a6a61['_node']['bufferSource']&&('undefined'===typeof _0x3a6a61['_node']['bufferSource']['stop']?_0x3a6a61['_node']['bufferSource']['noteOff'](0x0):_0x3a6a61['_node']['bufferSource']['stop'](0x0),_0x2a5435['_cleanBuffer'](_0x3a6a61['_node']));
else if(!isNaN(_0x3a6a61['_node']['duration'])||Infinity===_0x3a6a61['_node']['duration'])_0x3a6a61['_node']['currentTime']=_0x3a6a61['_start']||0x0,_0x3a6a61['_node']['pause'](),Infinity===_0x3a6a61['_node']['duration']&&_0x2a5435['_clearSound'](_0x3a6a61['_node']);
_0x32a8b6||_0x2a5435['_emit']('stop',_0x3a6a61['_id']);

}
}return _0x2a5435;

},'mute':function(_0x1c7c69,_0x8d4897){
var _0x2e7d14=this;
if('loaded'!==_0x2e7d14['_state']||_0x2e7d14['_playLock'])return _0x2e7d14['_queue']['push']({
'event':'mute','action':function(){
_0x2e7d14['mute'](_0x1c7c69,_0x8d4897);

}
}),_0x2e7d14;
if('undefined'===typeof _0x8d4897)if('boolean'===typeof _0x1c7c69)_0x2e7d14['_muted']=_0x1c7c69;
else return _0x2e7d14['_muted'];
for(var _0x596516=_0x2e7d14['_getSoundIds'](_0x8d4897),_0x2d42a1=0x0;
_0x2d42a1<_0x596516['length'];
_0x2d42a1++){
var _0x27ac16=_0x2e7d14['_soundById'](_0x596516[_0x2d42a1]);
_0x27ac16&&(_0x27ac16['_muted']=_0x1c7c69,_0x27ac16['_interval']&&_0x2e7d14['_stopFade'](_0x27ac16['_id']),_0x2e7d14['_webAudio']&&_0x27ac16['_node']?_0x27ac16['_node']['gain']['setValueAtTime'](_0x1c7c69?0x0:_0x27ac16['_volume'],_0x1ab2e4['ctx']['currentTime']):_0x27ac16['_node']&&(_0x27ac16['_node']['muted']=_0x1ab2e4['_muted']?!0x0:_0x1c7c69),_0x2e7d14['_emit']('mute',_0x27ac16['_id']));

}return _0x2e7d14;

},'volume':function(){
var _0x35e5d8=this,_0x5257de=arguments,_0x16cb26,_0x1e1a19;
if(0x0===_0x5257de['length'])return _0x35e5d8['_volume'];
0x1===_0x5257de['length']||0x2===_0x5257de['length']&&'undefined'===typeof _0x5257de[0x1]?0x0<=_0x35e5d8['_getSoundIds']()['indexOf'](_0x5257de[0x0])?_0x1e1a19=parseInt(_0x5257de[0x0],0xa):_0x16cb26=parseFloat(_0x5257de[0x0]):0x2<=_0x5257de['length']&&(_0x16cb26=parseFloat(_0x5257de[0x0]),_0x1e1a19=parseInt(_0x5257de[0x1],0xa));
var _0x50280f;
if('undefined'!==typeof _0x16cb26&&0x0<=_0x16cb26&&0x1>=_0x16cb26){
if('loaded'!==_0x35e5d8['_state']||_0x35e5d8['_playLock'])return _0x35e5d8['_queue']['push']({
'event':'volume','action':function(){
_0x35e5d8['volume']['apply'](_0x35e5d8,_0x5257de);

}
}),_0x35e5d8;
'undefined'===typeof _0x1e1a19&&(_0x35e5d8['_volume']=_0x16cb26);
_0x1e1a19=_0x35e5d8['_getSoundIds'](_0x1e1a19);
for(var _0x48201e=0x0;
_0x48201e<_0x1e1a19['length'];
_0x48201e++)if(_0x50280f=_0x35e5d8['_soundById'](_0x1e1a19[_0x48201e]))_0x50280f['_volume']=_0x16cb26,_0x5257de[0x2]||_0x35e5d8['_stopFade'](_0x1e1a19[_0x48201e]),_0x35e5d8['_webAudio']&&_0x50280f['_node']&&!_0x50280f['_muted']?_0x50280f['_node']['gain']['setValueAtTime'](_0x16cb26,_0x1ab2e4['ctx']['currentTime']):_0x50280f['_node']&&!_0x50280f['_muted']&&(_0x50280f['_node']['volume']=_0x16cb26*_0x1ab2e4['volume']()),_0x35e5d8['_emit']('volume',_0x50280f['_id']);

}else return(_0x50280f=_0x1e1a19?_0x35e5d8['_soundById'](_0x1e1a19):_0x35e5d8['_sounds'][0x0])?_0x50280f['_volume']:0x0;
return _0x35e5d8;

},'fade':function(_0x544275,_0x18ab01,_0x3f8b86,_0x153cbc){
var _0x1c4c3b=this;
if('loaded'!==_0x1c4c3b['_state']||_0x1c4c3b['_playLock'])return _0x1c4c3b['_queue']['push']({
'event':'fade','action':function(){
_0x1c4c3b['fade'](_0x544275,_0x18ab01,_0x3f8b86,_0x153cbc);

}
}),_0x1c4c3b;
_0x544275=Math['min'](Math['max'](0x0,parseFloat(_0x544275)),0x1);
_0x18ab01=Math['min'](Math['max'](0x0,parseFloat(_0x18ab01)),0x1);
_0x3f8b86=parseFloat(_0x3f8b86);
_0x1c4c3b['volume'](_0x544275,_0x153cbc);
for(var _0x428a61=_0x1c4c3b['_getSoundIds'](_0x153cbc),_0x2f02c8=0x0;
_0x2f02c8<_0x428a61['length'];
_0x2f02c8++){
var _0x3dd4f7=_0x1c4c3b['_soundById'](_0x428a61[_0x2f02c8]);
if(_0x3dd4f7){
_0x153cbc||_0x1c4c3b['_stopFade'](_0x428a61[_0x2f02c8]);
if(_0x1c4c3b['_webAudio']&&!_0x3dd4f7['_muted']){
var _0x4ba51b=_0x1ab2e4['ctx']['currentTime'],_0x1eb039=_0x4ba51b+_0x3f8b86/0x3e8;
_0x3dd4f7['_volume']=_0x544275;
_0x3dd4f7['_node']['gain']['setValueAtTime'](_0x544275,_0x4ba51b);
_0x3dd4f7['_node']['gain']['linearRampToValueAtTime'](_0x18ab01,_0x1eb039);

}_0x1c4c3b['_startFadeInterval'](_0x3dd4f7,_0x544275,_0x18ab01,_0x3f8b86,_0x428a61[_0x2f02c8],'undefined'===typeof _0x153cbc);

}
}return _0x1c4c3b;

},'_startFadeInterval':function(_0x5269b7,_0x3286e8,_0x3638a9,_0x461974,_0x21dae6,_0x12bf88){
var _0x3a4282=this,_0x2465e4=_0x3286e8,_0x17a973=_0x3638a9-_0x3286e8;
_0x21dae6=Math['abs'](_0x17a973/0.01);
_0x21dae6=Math['max'](0x4,0x0<_0x21dae6?_0x461974/_0x21dae6:_0x461974);
var _0x8fa947=Date['now']();
_0x5269b7['_fadeTo']=_0x3638a9;
_0x5269b7['_interval']=setInterval(function(){
var _0x5594f6=(Date['now']()-_0x8fa947)/_0x461974;
_0x8fa947=Date['now']();
_0x2465e4+=_0x17a973*_0x5594f6;
_0x2465e4=0x0>_0x17a973?Math['max'](_0x3638a9,_0x2465e4):Math['min'](_0x3638a9,_0x2465e4);
_0x2465e4=Math['round'](0x64*_0x2465e4)/0x64;
_0x3a4282['_webAudio']?_0x5269b7['_volume']=_0x2465e4:_0x3a4282['volume'](_0x2465e4,_0x5269b7['_id'],!0x0);
_0x12bf88&&(_0x3a4282['_volume']=_0x2465e4);
if(_0x3638a9<_0x3286e8&&_0x2465e4<=_0x3638a9||_0x3638a9>_0x3286e8&&_0x2465e4>=_0x3638a9)clearInterval(_0x5269b7['_interval']),_0x5269b7['_interval']=null,_0x5269b7['_fadeTo']=null,_0x3a4282['volume'](_0x3638a9,_0x5269b7['_id']),_0x3a4282['_emit']('fade',_0x5269b7['_id']);

},_0x21dae6);

},'_stopFade':function(_0x5a0942){
var _0x3c79e4=this['_soundById'](_0x5a0942);
_0x3c79e4&&_0x3c79e4['_interval']&&(this['_webAudio']&&_0x3c79e4['_node']['gain']['cancelScheduledValues'](_0x1ab2e4['ctx']['currentTime']),clearInterval(_0x3c79e4['_interval']),_0x3c79e4['_interval']=null,this['volume'](_0x3c79e4['_fadeTo'],_0x5a0942),_0x3c79e4['_fadeTo']=null,this['_emit']('fade',_0x5a0942));
return this;

},'loop':function(){
var _0x3b288f=arguments,_0x261a62,_0x225db4;
if(0x0===_0x3b288f['length'])return this['_loop'];
if(0x1===_0x3b288f['length'])if('boolean'===typeof _0x3b288f[0x0])this['_loop']=_0x261a62=_0x3b288f[0x0];
else return(_0x3b288f=this['_soundById'](parseInt(_0x3b288f[0x0],0xa)))?_0x3b288f['_loop']:!0x1;
else 0x2===_0x3b288f['length']&&(_0x261a62=_0x3b288f[0x0],_0x225db4=parseInt(_0x3b288f[0x1],0xa));
_0x225db4=this['_getSoundIds'](_0x225db4);
for(var _0x4e8ada=0x0;
_0x4e8ada<_0x225db4['length'];
_0x4e8ada++)if(_0x3b288f=this['_soundById'](_0x225db4[_0x4e8ada]))if(_0x3b288f['_loop']=_0x261a62,this['_webAudio']&&_0x3b288f['_node']&&_0x3b288f['_node']['bufferSource']&&(_0x3b288f['_node']['bufferSource']['loop']=_0x261a62))_0x3b288f['_node']['bufferSource']['loopStart']=_0x3b288f['_start']||0x0,_0x3b288f['_node']['bufferSource']['loopEnd']=_0x3b288f['_stop'];
return this;

},'rate':function(){
var _0x2dfb1b=this,_0x2bcf8d=arguments,_0x4a505b,_0x4bf7d0;
0x0===_0x2bcf8d['length']?_0x4bf7d0=_0x2dfb1b['_sounds'][0x0]['_id']:0x1===_0x2bcf8d['length']?0x0<=_0x2dfb1b['_getSoundIds']()['indexOf'](_0x2bcf8d[0x0])?_0x4bf7d0=parseInt(_0x2bcf8d[0x0],0xa):_0x4a505b=parseFloat(_0x2bcf8d[0x0]):0x2===_0x2bcf8d['length']&&(_0x4a505b=parseFloat(_0x2bcf8d[0x0]),_0x4bf7d0=parseInt(_0x2bcf8d[0x1],0xa));
var _0x16f398;
if('number'===typeof _0x4a505b){
if('loaded'!==_0x2dfb1b['_state']||_0x2dfb1b['_playLock'])return _0x2dfb1b['_queue']['push']({
'event':'rate','action':function(){
_0x2dfb1b['rate']['apply'](_0x2dfb1b,_0x2bcf8d);

}
}),_0x2dfb1b;
'undefined'===typeof _0x4bf7d0&&(_0x2dfb1b['_rate']=_0x4a505b);
_0x4bf7d0=_0x2dfb1b['_getSoundIds'](_0x4bf7d0);
for(var _0x22f9a3=0x0;
_0x22f9a3<_0x4bf7d0['length'];
_0x22f9a3++)if(_0x16f398=_0x2dfb1b['_soundById'](_0x4bf7d0[_0x22f9a3])){
_0x2dfb1b['playing'](_0x4bf7d0[_0x22f9a3])&&(_0x16f398['_rateSeek']=_0x2dfb1b['seek'](_0x4bf7d0[_0x22f9a3]),_0x16f398['_playStart']=_0x2dfb1b['_webAudio']?_0x1ab2e4['ctx']['currentTime']:_0x16f398['_playStart']);
_0x16f398['_rate']=_0x4a505b;
_0x2dfb1b['_webAudio']&&_0x16f398['_node']&&_0x16f398['_node']['bufferSource']?_0x16f398['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x4a505b,_0x1ab2e4['ctx']['currentTime']):_0x16f398['_node']&&(_0x16f398['_node']['playbackRate']=_0x4a505b);
var _0x4a5569=_0x2dfb1b['seek'](_0x4bf7d0[_0x22f9a3]),_0x4a5569=0x3e8*((_0x2dfb1b['_sprite'][_0x16f398['_sprite']][0x0]+_0x2dfb1b['_sprite'][_0x16f398['_sprite']][0x1])/0x3e8-_0x4a5569)/Math['abs'](_0x16f398['_rate']);
if(_0x2dfb1b['_endTimers'][_0x4bf7d0[_0x22f9a3]]||!_0x16f398['_paused'])_0x2dfb1b['_clearTimer'](_0x4bf7d0[_0x22f9a3]),_0x2dfb1b['_endTimers'][_0x4bf7d0[_0x22f9a3]]=setTimeout(_0x2dfb1b['_ended']['bind'](_0x2dfb1b,_0x16f398),_0x4a5569);
_0x2dfb1b['_emit']('rate',_0x16f398['_id']);

}
}else return(_0x16f398=_0x2dfb1b['_soundById'](_0x4bf7d0))?_0x16f398['_rate']:_0x2dfb1b['_rate'];
return _0x2dfb1b;

},'seek':function(){
var _0x4750a9=this,_0x10da64=arguments,_0x56d219,_0x428173;
0x0===_0x10da64['length']?_0x428173=_0x4750a9['_sounds'][0x0]['_id']:0x1===_0x10da64['length']?0x0<=_0x4750a9['_getSoundIds']()['indexOf'](_0x10da64[0x0])?_0x428173=parseInt(_0x10da64[0x0],0xa):_0x4750a9['_sounds']['length']&&(_0x428173=_0x4750a9['_sounds'][0x0]['_id'],_0x56d219=parseFloat(_0x10da64[0x0])):0x2===_0x10da64['length']&&(_0x56d219=parseFloat(_0x10da64[0x0]),_0x428173=parseInt(_0x10da64[0x1],0xa));
if('undefined'===typeof _0x428173)return _0x4750a9;
if('loaded'!==_0x4750a9['_state']||_0x4750a9['_playLock'])return _0x4750a9['_queue']['push']({
'event':'seek','action':function(){
_0x4750a9['seek']['apply'](_0x4750a9,_0x10da64);

}
}),_0x4750a9;
var _0x41e844=_0x4750a9['_soundById'](_0x428173);
if(_0x41e844)if('number'===typeof _0x56d219&&0x0<=_0x56d219){
var _0x3de08a=_0x4750a9['playing'](_0x428173);
_0x3de08a&&_0x4750a9['pause'](_0x428173,!0x0);
_0x41e844['_seek']=_0x56d219;
_0x41e844['_ended']=!0x1;
_0x4750a9['_clearTimer'](_0x428173);
!_0x4750a9['_webAudio']&&_0x41e844['_node']&&!isNaN(_0x41e844['_node']['duration'])&&(_0x41e844['_node']['currentTime']=_0x56d219);
var _0x17db17=function(){
_0x4750a9['_emit']('seek',_0x428173);
_0x3de08a&&_0x4750a9['play'](_0x428173,!0x0);

};
if(_0x3de08a&&!_0x4750a9['_webAudio']){
var _0x117622=function(){
_0x4750a9['_playLock']?setTimeout(_0x117622,0x0):_0x17db17();

};
setTimeout(_0x117622,0x0);

}else _0x17db17();

}else return _0x4750a9['_webAudio']?(_0x56d219=_0x4750a9['playing'](_0x428173)?_0x1ab2e4['ctx']['currentTime']-_0x41e844['_playStart']:0x0,_0x41e844['_seek']+((_0x41e844['_rateSeek']?_0x41e844['_rateSeek']-_0x41e844['_seek']:0x0)+_0x56d219*Math['abs'](_0x41e844['_rate']))):_0x41e844['_node']['currentTime'];
return _0x4750a9;

},'playing':function(_0x2f707){
if('number'===typeof _0x2f707)return(_0x2f707=this['_soundById'](_0x2f707))?!_0x2f707['_paused']:!0x1;
for(_0x2f707=0x0;
_0x2f707<this['_sounds']['length'];
_0x2f707++)if(!this['_sounds'][_0x2f707]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x51586b){
var _0x5441ac=this['_duration'];
(_0x51586b=this['_soundById'](_0x51586b))&&(_0x5441ac=this['_sprite'][_0x51586b['_sprite']][0x1]/0x3e8);
return _0x5441ac;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x4eee41=this['_sounds'],_0x48b302=0x0;
_0x48b302<_0x4eee41['length'];
_0x48b302++)_0x4eee41[_0x48b302]['_paused']||this['stop'](_0x4eee41[_0x48b302]['_id']),this['_webAudio']||(this['_clearSound'](_0x4eee41[_0x48b302]['_node']),_0x4eee41[_0x48b302]['_node']['removeEventListener']('error',_0x4eee41[_0x48b302]['_errorFn'],!0x1),_0x4eee41[_0x48b302]['_node']['removeEventListener'](_0x1ab2e4['_canPlayEvent'],_0x4eee41[_0x48b302]['_loadFn'],!0x1),_0x1ab2e4['_releaseHtml5Audio'](_0x4eee41[_0x48b302]['_node'])),delete _0x4eee41[_0x48b302]['_node'],this['_clearTimer'](_0x4eee41[_0x48b302]['_id']);
_0x48b302=_0x1ab2e4['_howls']['indexOf'](this);
0x0<=_0x48b302&&_0x1ab2e4['_howls']['splice'](_0x48b302,0x1);
_0x4eee41=!0x0;
for(_0x48b302=0x0;
_0x48b302<_0x1ab2e4['_howls']['length'];
_0x48b302++)if(_0x1ab2e4['_howls'][_0x48b302]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x1ab2e4['_howls'][_0x48b302]['_src'])){
_0x4eee41=!0x1;
break;

}_0x170df5&&_0x4eee41&&delete _0x170df5[this['_src']];
_0x1ab2e4['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x36a2e5,_0x5a4064,_0x4fbfa5,_0x2980d9){
_0x36a2e5=this['_on'+_0x36a2e5];
'function'===typeof _0x5a4064&&_0x36a2e5['push'](_0x2980d9?{
'id':_0x4fbfa5,'fn':_0x5a4064,'once':_0x2980d9
}:{
'id':_0x4fbfa5,'fn':_0x5a4064
});
return this;

},'off':function(_0x28f052,_0x3122b7,_0x2359fe){
var _0x17d8f8=this['_on'+_0x28f052],_0x574442=0x0;
'number'===typeof _0x3122b7&&(_0x2359fe=_0x3122b7,_0x3122b7=null);
if(_0x3122b7||_0x2359fe)for(_0x574442=0x0;
_0x574442<_0x17d8f8['length'];
_0x574442++){
if(_0x28f052=_0x2359fe===_0x17d8f8[_0x574442]['id'],_0x3122b7===_0x17d8f8[_0x574442]['fn']&&_0x28f052||!_0x3122b7&&_0x28f052){
_0x17d8f8['splice'](_0x574442,0x1);
break;

}
}else if(_0x28f052)this['_on'+_0x28f052]=[];
else{
_0x3122b7=Object['keys'](this);
for(_0x574442=0x0;
_0x574442<_0x3122b7['length'];
_0x574442++)0x0===_0x3122b7[_0x574442]['indexOf']('_on')&&Array['isArray'](this[_0x3122b7[_0x574442]])&&(this[_0x3122b7[_0x574442]]=[]);

}return this;

},'once':function(_0x22be5e,_0x15fed9,_0x10ee8c){
this['on'](_0x22be5e,_0x15fed9,_0x10ee8c,0x1);
return this;

},'_emit':function(_0x3114fb,_0x25a161,_0x22fb94){
for(var _0x3467d2=this['_on'+_0x3114fb],_0x2b8105=_0x3467d2['length']-0x1;
0x0<=_0x2b8105;
_0x2b8105--)if(!_0x3467d2[_0x2b8105]['id']||_0x3467d2[_0x2b8105]['id']===_0x25a161||'load'===_0x3114fb)setTimeout(function(_0x3a9559){
_0x3a9559['call'](this,_0x25a161,_0x22fb94);

}['bind'](this,_0x3467d2[_0x2b8105]['fn']),0x0),_0x3467d2[_0x2b8105]['once']&&this['off'](_0x3114fb,_0x3467d2[_0x2b8105]['fn'],_0x3467d2[_0x2b8105]['id']);
this['_loadQueue'](_0x3114fb);
return this;

},'_loadQueue':function(_0x59b047){
if(0x0<this['_queue']['length']){
var _0xb0cee5=this['_queue'][0x0];
_0xb0cee5['event']===_0x59b047&&(this['_queue']['shift'](),this['_loadQueue']());
_0x59b047||_0xb0cee5['action']();

}return this;

},'_ended':function(_0x2958f6){
var _0x48d521=_0x2958f6['_sprite'];
if(!this['_webAudio']&&_0x2958f6['_node']&&!_0x2958f6['_node']['paused']&&!_0x2958f6['_node']['ended']&&_0x2958f6['_node']['currentTime']<_0x2958f6['_stop'])return setTimeout(this['_ended']['bind'](this,_0x2958f6),0x64),this;
_0x48d521=!(!_0x2958f6['_loop']&&!this['_sprite'][_0x48d521][0x2]);
this['_emit']('end',_0x2958f6['_id']);
!this['_webAudio']&&_0x48d521&&this['stop'](_0x2958f6['_id'],!0x0)['play'](_0x2958f6['_id']);
if(this['_webAudio']&&_0x48d521){
this['_emit']('play',_0x2958f6['_id']);
_0x2958f6['_seek']=_0x2958f6['_start']||0x0;
_0x2958f6['_rateSeek']=0x0;
_0x2958f6['_playStart']=_0x1ab2e4['ctx']['currentTime'];
var _0x112a6c=0x3e8*(_0x2958f6['_stop']-_0x2958f6['_start'])/Math['abs'](_0x2958f6['_rate']);
this['_endTimers'][_0x2958f6['_id']]=setTimeout(this['_ended']['bind'](this,_0x2958f6),_0x112a6c);

}this['_webAudio']&&!_0x48d521&&(_0x2958f6['_paused']=!0x0,_0x2958f6['_ended']=!0x0,_0x2958f6['_seek']=_0x2958f6['_start']||0x0,_0x2958f6['_rateSeek']=0x0,this['_clearTimer'](_0x2958f6['_id']),this['_cleanBuffer'](_0x2958f6['_node']),_0x1ab2e4['_autoSuspend']());
!this['_webAudio']&&!_0x48d521&&this['stop'](_0x2958f6['_id'],!0x0);
return this;

},'_clearTimer':function(_0x5ad740){
if(this['_endTimers'][_0x5ad740]){
if('function'!==typeof this['_endTimers'][_0x5ad740])clearTimeout(this['_endTimers'][_0x5ad740]);
else{
var _0x175744=this['_soundById'](_0x5ad740);
_0x175744&&_0x175744['_node']&&_0x175744['_node']['removeEventListener']('ended',this['_endTimers'][_0x5ad740],!0x1);

}delete this['_endTimers'][_0x5ad740];

}return this;

},'_soundById':function(_0x158965){
for(var _0x516df1=0x0;
_0x516df1<this['_sounds']['length'];
_0x516df1++)if(_0x158965===this['_sounds'][_0x516df1]['_id'])return this['_sounds'][_0x516df1];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x526af8=0x0;
_0x526af8<this['_sounds']['length'];
_0x526af8++)if(this['_sounds'][_0x526af8]['_ended'])return this['_sounds'][_0x526af8]['reset']();
return new _0x281dd4(this);

},'_drain':function(){
var _0x555364=this['_pool'],_0x297502=0x0,_0x577cb1=0x0;
if(!(this['_sounds']['length']<_0x555364)){
for(_0x577cb1=0x0;
_0x577cb1<this['_sounds']['length'];
_0x577cb1++)this['_sounds'][_0x577cb1]['_ended']&&_0x297502++;
for(_0x577cb1=this['_sounds']['length']-0x1;
0x0<=_0x577cb1&&!(_0x297502<=_0x555364);
_0x577cb1--)this['_sounds'][_0x577cb1]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x577cb1]['_node']&&this['_sounds'][_0x577cb1]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x577cb1,0x1),_0x297502--);

}
},'_getSoundIds':function(_0xb20d19){
if('undefined'===typeof _0xb20d19){
_0xb20d19=[];
for(var _0x836780=0x0;
_0x836780<this['_sounds']['length'];
_0x836780++)_0xb20d19['push'](this['_sounds'][_0x836780]['_id']);
return _0xb20d19;

}return[_0xb20d19];

},'_refreshBuffer':function(_0x35c701){
_0x35c701['_node']['bufferSource']=_0x1ab2e4['ctx']['createBufferSource']();
_0x35c701['_node']['bufferSource']['buffer']=_0x170df5[this['_src']];
_0x35c701['_panner']?_0x35c701['_node']['bufferSource']['connect'](_0x35c701['_panner']):_0x35c701['_node']['bufferSource']['connect'](_0x35c701['_node']);
if(_0x35c701['_node']['bufferSource']['loop']=_0x35c701['_loop'])_0x35c701['_node']['bufferSource']['loopStart']=_0x35c701['_start']||0x0,_0x35c701['_node']['bufferSource']['loopEnd']=_0x35c701['_stop']||0x0;
_0x35c701['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x35c701['_rate'],_0x1ab2e4['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x286cdb){
var _0x45e3f7=_0x1ab2e4['_navigator']&&0x0<=_0x1ab2e4['_navigator']['vendor']['indexOf']('Apple');
if(_0x1ab2e4['_scratchBuffer']&&_0x286cdb['bufferSource']&&(_0x286cdb['bufferSource']['onended']=null,_0x286cdb['bufferSource']['disconnect'](0x0),_0x45e3f7))try{
_0x286cdb['bufferSource']['buffer']=_0x1ab2e4['_scratchBuffer'];

}catch(_0x4121a8){

}_0x286cdb['bufferSource']=null;
return this;

},'_clearSound':function(_0x35dec6){
/MSIE |Trident\//['test'](_0x1ab2e4['_navigator']&&_0x1ab2e4['_navigator']['userAgent'])||(_0x35dec6['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x281dd4=function(_0x143bc){
this['_parent']=_0x143bc;
this['init']();

};
_0x281dd4['prototype']={
'init':function(){
var _0x460d25=this['_parent'];
this['_muted']=_0x460d25['_muted'];
this['_loop']=_0x460d25['_loop'];
this['_volume']=_0x460d25['_volume'];
this['_rate']=_0x460d25['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x1ab2e4['_counter'];
_0x460d25['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x55f66c=this['_parent'],_0x872cb8=_0x1ab2e4['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x55f66c['_webAudio']?(this['_node']='undefined'===typeof _0x1ab2e4['ctx']['createGain']?_0x1ab2e4['ctx']['createGainNode']():_0x1ab2e4['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x872cb8,_0x1ab2e4['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x1ab2e4['masterGain'])):_0x1ab2e4['noAudio']||(this['_node']=_0x1ab2e4['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x1ab2e4['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x55f66c['_src'],this['_node']['preload']=!0x0===_0x55f66c['_preload']?'auto':_0x55f66c['_preload'],this['_node']['volume']=_0x872cb8*_0x1ab2e4['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x25a9b9=this['_parent'];
this['_muted']=_0x25a9b9['_muted'];
this['_loop']=_0x25a9b9['_loop'];
this['_volume']=_0x25a9b9['_volume'];
this['_rate']=_0x25a9b9['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x1ab2e4['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x593062=this['_parent'];
_0x593062['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x593062['_sprite'])['length']&&(_0x593062['_sprite']={
'__default':[0x0,0x3e8*_0x593062['_duration']]
});
'loaded'!==_0x593062['_state']&&(_0x593062['_state']='loaded',_0x593062['_emit']('load'),_0x593062['_loadQueue']());
this['_node']['removeEventListener'](_0x1ab2e4['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x170df5={

},_0x21e8bf=function(_0x264842,_0x98faf3){
var _0x4015c1=function(){
_0x98faf3['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x27f7c7=function(_0x6b7f90){
_0x6b7f90&&0x0<_0x98faf3['_sounds']['length']?(_0x170df5[_0x98faf3['_src']]=_0x6b7f90,_0x5bf7f3(_0x98faf3,_0x6b7f90)):_0x4015c1();

};
'undefined'!==typeof Promise&&0x1===_0x1ab2e4['ctx']['decodeAudioData']['length']?_0x1ab2e4['ctx']['decodeAudioData'](_0x264842)['then'](_0x27f7c7)['catch'](_0x4015c1):_0x1ab2e4['ctx']['decodeAudioData'](_0x264842,_0x27f7c7,_0x4015c1);

},_0x5bf7f3=function(_0x21cf80,_0x4cf0b5){
_0x4cf0b5&&!_0x21cf80['_duration']&&(_0x21cf80['_duration']=_0x4cf0b5['duration']);
0x0===Object['keys'](_0x21cf80['_sprite'])['length']&&(_0x21cf80['_sprite']={
'__default':[0x0,0x3e8*_0x21cf80['_duration']]
});
'loaded'!==_0x21cf80['_state']&&(_0x21cf80['_state']='loaded',_0x21cf80['_emit']('load'),_0x21cf80['_loadQueue']());

},_0x191308=function(){
if(_0x1ab2e4['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x1ab2e4['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x1ab2e4['ctx']=new webkitAudioContext():_0x1ab2e4['usingWebAudio']=!0x1;

}catch(_0x4d75f2){
_0x1ab2e4['usingWebAudio']=!0x1;

}_0x1ab2e4['ctx']||(_0x1ab2e4['usingWebAudio']=!0x1);
var _0x1b83b9=/iP(hone|od|ad)/['test'](_0x1ab2e4['_navigator']&&_0x1ab2e4['_navigator']['platform']),_0x2b5474=_0x1ab2e4['_navigator']&&_0x1ab2e4['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x2b5474=_0x2b5474?parseInt(_0x2b5474[0x1],0xa):null;
_0x1b83b9&&_0x2b5474&&0x9>_0x2b5474&&(_0x1b83b9=/safari/['test'](_0x1ab2e4['_navigator']&&_0x1ab2e4['_navigator']['userAgent']['toLowerCase']()),_0x1ab2e4['_navigator']&&!_0x1b83b9&&(_0x1ab2e4['usingWebAudio']=!0x1));
_0x1ab2e4['usingWebAudio']&&(_0x1ab2e4['masterGain']='undefined'===typeof _0x1ab2e4['ctx']['createGain']?_0x1ab2e4['ctx']['createGainNode']():_0x1ab2e4['ctx']['createGain'](),_0x1ab2e4['masterGain']['gain']['setValueAtTime'](_0x1ab2e4['_muted']?0x0:_0x1ab2e4['_volume'],_0x1ab2e4['ctx']['currentTime']),_0x1ab2e4['masterGain']['connect'](_0x1ab2e4['ctx']['destination']));
_0x1ab2e4['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x1ab2e4,'Howl':_0x3ac022
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x1ab2e4,exports['Howl']=_0x3ac022);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x2f767e,global['Howler']=_0x1ab2e4,global['Howl']=_0x3ac022,global['Sound']=_0x281dd4):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x2f767e,window['Howler']=_0x1ab2e4,window['Howl']=_0x3ac022,window['Sound']=_0x281dd4);

}());
(function(){
var _0x5b567c=function(){
var _0x479247=!![];
return function(_0x476ef7,_0x16229c){
var _0x435886=_0x479247?function(){
if(_0x16229c){
var _0x319404=_0x16229c['apply'](_0x476ef7,arguments);
_0x16229c=null;
return _0x319404;

}
}:function(){

};
_0x479247=![];
return _0x435886;

};

}();
var _0x5dad35=_0x5b567c(this,function(){
var _0xe74cc5=function(){

};
var _0x3a436a;
try{
var _0x74ca95=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x3a436a=_0x74ca95();

}catch(_0xf2732a){
_0x3a436a=window;

}if(!_0x3a436a['console']){
_0x3a436a['console']=function(_0x102e88){
var _0x1487d5={

};
_0x1487d5['log']=_0x102e88;
_0x1487d5['warn']=_0x102e88;
_0x1487d5['debug']=_0x102e88;
_0x1487d5['info']=_0x102e88;
_0x1487d5['error']=_0x102e88;
_0x1487d5['exception']=_0x102e88;
_0x1487d5['table']=_0x102e88;
_0x1487d5['trace']=_0x102e88;
return _0x1487d5;

}(_0xe74cc5);

}else{
_0x3a436a['console']['log']=_0xe74cc5;
_0x3a436a['console']['warn']=_0xe74cc5;
_0x3a436a['console']['debug']=_0xe74cc5;
_0x3a436a['console']['info']=_0xe74cc5;
_0x3a436a['console']['error']=_0xe74cc5;
_0x3a436a['console']['exception']=_0xe74cc5;
_0x3a436a['console']['table']=_0xe74cc5;
_0x3a436a['console']['trace']=_0xe74cc5;

}
});
_0x5dad35();
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x139058){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x328c90=this['_howls']['length']-0x1;
0x0<=_0x328c90;
_0x328c90--)this['_howls'][_0x328c90]['stereo'](_0x139058);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x1842ce,_0x120d0b,_0x47ea62){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x120d0b='number'!==typeof _0x120d0b?this['_pos'][0x1]:_0x120d0b;
_0x47ea62='number'!==typeof _0x47ea62?this['_pos'][0x2]:_0x47ea62;
if('number'===typeof _0x1842ce)this['_pos']=[_0x1842ce,_0x120d0b,_0x47ea62],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x4255e3,_0x3eeb2a,_0x170913,_0x2f4f07,_0x4f31d7,_0x284af3){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x3404d6=this['_orientation'];
_0x3eeb2a='number'!==typeof _0x3eeb2a?_0x3404d6[0x1]:_0x3eeb2a;
_0x170913='number'!==typeof _0x170913?_0x3404d6[0x2]:_0x170913;
_0x2f4f07='number'!==typeof _0x2f4f07?_0x3404d6[0x3]:_0x2f4f07;
_0x4f31d7='number'!==typeof _0x4f31d7?_0x3404d6[0x4]:_0x4f31d7;
_0x284af3='number'!==typeof _0x284af3?_0x3404d6[0x5]:_0x284af3;
if('number'===typeof _0x4255e3)this['_orientation']=[_0x4255e3,_0x3eeb2a,_0x170913,_0x2f4f07,_0x4f31d7,_0x284af3],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x4255e3,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x3eeb2a,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x170913,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x2f4f07,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x4f31d7,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x284af3,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x4255e3,_0x3eeb2a,_0x170913,_0x2f4f07,_0x4f31d7,_0x284af3);
else return _0x3404d6;
return this;

};
var _0x34414d=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x2edc7e){
this['_orientation']=_0x2edc7e['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x2edc7e['stereo']||null;
this['_pos']=_0x2edc7e['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x2edc7e['coneInnerAngle']?_0x2edc7e['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x2edc7e['coneOuterAngle']?_0x2edc7e['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x2edc7e['coneOuterGain']?_0x2edc7e['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x2edc7e['distanceModel']?_0x2edc7e['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x2edc7e['maxDistance']?_0x2edc7e['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x2edc7e['panningModel']?_0x2edc7e['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x2edc7e['refDistance']?_0x2edc7e['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x2edc7e['rolloffFactor']?_0x2edc7e['rolloffFactor']:0x1
};
this['_onstereo']=_0x2edc7e['onstereo']?[{
'fn':_0x2edc7e['onstereo']
}]:[];
this['_onpos']=_0x2edc7e['onpos']?[{
'fn':_0x2edc7e['onpos']
}]:[];
this['_onorientation']=_0x2edc7e['onorientation']?[{
'fn':_0x2edc7e['onorientation']
}]:[];
return _0x34414d['call'](this,_0x2edc7e);

};
Howl['prototype']['stereo']=function(_0x48f7a5,_0x157525){
var _0x116f39=this;
if(!_0x116f39['_webAudio'])return _0x116f39;
if('loaded'!==_0x116f39['_state'])return _0x116f39['_queue']['push']({
'event':'stereo','action':function(){
_0x116f39['stereo'](_0x48f7a5,_0x157525);

}
}),_0x116f39;
var _0x57cc97='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x157525)if('number'===typeof _0x48f7a5)_0x116f39['_stereo']=_0x48f7a5,_0x116f39['_pos']=[_0x48f7a5,0x0,0x0];
else return _0x116f39['_stereo'];
for(var _0x2dec04=_0x116f39['_getSoundIds'](_0x157525),_0x487c84=0x0;
_0x487c84<_0x2dec04['length'];
_0x487c84++){
var _0x480899=_0x116f39['_soundById'](_0x2dec04[_0x487c84]);
if(_0x480899)if('number'===typeof _0x48f7a5)_0x480899['_stereo']=_0x48f7a5,_0x480899['_pos']=[_0x48f7a5,0x0,0x0],_0x480899['_node']&&(_0x480899['_pannerAttr']['panningModel']='equalpower',(!_0x480899['_panner']||!_0x480899['_panner']['pan'])&&_0x1032bf(_0x480899,_0x57cc97),'spatial'===_0x57cc97?'undefined'!==typeof _0x480899['_panner']['positionX']?(_0x480899['_panner']['positionX']['setValueAtTime'](_0x48f7a5,Howler['ctx']['currentTime']),_0x480899['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x480899['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x480899['_panner']['setPosition'](_0x48f7a5,0x0,0x0):_0x480899['_panner']['pan']['setValueAtTime'](_0x48f7a5,Howler['ctx']['currentTime'])),_0x116f39['_emit']('stereo',_0x480899['_id']);
else return _0x480899['_stereo'];

}return _0x116f39;

};
Howl['prototype']['pos']=function(_0x45af73,_0x4fd6ad,_0x159ab2,_0x22d6ed){
var _0x34aa75=this;
if(!_0x34aa75['_webAudio'])return _0x34aa75;
if('loaded'!==_0x34aa75['_state'])return _0x34aa75['_queue']['push']({
'event':'pos','action':function(){
_0x34aa75['pos'](_0x45af73,_0x4fd6ad,_0x159ab2,_0x22d6ed);

}
}),_0x34aa75;
_0x4fd6ad='number'!==typeof _0x4fd6ad?0x0:_0x4fd6ad;
_0x159ab2='number'!==typeof _0x159ab2?-0.5:_0x159ab2;
if('undefined'===typeof _0x22d6ed)if('number'===typeof _0x45af73)_0x34aa75['_pos']=[_0x45af73,_0x4fd6ad,_0x159ab2];
else return _0x34aa75['_pos'];
for(var _0x56d17d=_0x34aa75['_getSoundIds'](_0x22d6ed),_0xce29b9=0x0;
_0xce29b9<_0x56d17d['length'];
_0xce29b9++){
var _0x4446a6=_0x34aa75['_soundById'](_0x56d17d[_0xce29b9]);
if(_0x4446a6)if('number'===typeof _0x45af73)_0x4446a6['_pos']=[_0x45af73,_0x4fd6ad,_0x159ab2],_0x4446a6['_node']&&((!_0x4446a6['_panner']||_0x4446a6['_panner']['pan'])&&_0x1032bf(_0x4446a6,'spatial'),'undefined'!==typeof _0x4446a6['_panner']['positionX']?(_0x4446a6['_panner']['positionX']['setValueAtTime'](_0x45af73,Howler['ctx']['currentTime']),_0x4446a6['_panner']['positionY']['setValueAtTime'](_0x4fd6ad,Howler['ctx']['currentTime']),_0x4446a6['_panner']['positionZ']['setValueAtTime'](_0x159ab2,Howler['ctx']['currentTime'])):_0x4446a6['_panner']['setPosition'](_0x45af73,_0x4fd6ad,_0x159ab2)),_0x34aa75['_emit']('pos',_0x4446a6['_id']);
else return _0x4446a6['_pos'];

}return _0x34aa75;

};
Howl['prototype']['orientation']=function(_0x129ea8,_0x38d269,_0x368f33,_0x4c4912){
var _0x3eaca1=this;
if(!_0x3eaca1['_webAudio'])return _0x3eaca1;
if('loaded'!==_0x3eaca1['_state'])return _0x3eaca1['_queue']['push']({
'event':'orientation','action':function(){
_0x3eaca1['orientation'](_0x129ea8,_0x38d269,_0x368f33,_0x4c4912);

}
}),_0x3eaca1;
_0x38d269='number'!==typeof _0x38d269?_0x3eaca1['_orientation'][0x1]:_0x38d269;
_0x368f33='number'!==typeof _0x368f33?_0x3eaca1['_orientation'][0x2]:_0x368f33;
if('undefined'===typeof _0x4c4912)if('number'===typeof _0x129ea8)_0x3eaca1['_orientation']=[_0x129ea8,_0x38d269,_0x368f33];
else return _0x3eaca1['_orientation'];
for(var _0x3b14c5=_0x3eaca1['_getSoundIds'](_0x4c4912),_0x388b55=0x0;
_0x388b55<_0x3b14c5['length'];
_0x388b55++){
var _0x5480d8=_0x3eaca1['_soundById'](_0x3b14c5[_0x388b55]);
if(_0x5480d8)if('number'===typeof _0x129ea8)_0x5480d8['_orientation']=[_0x129ea8,_0x38d269,_0x368f33],_0x5480d8['_node']&&(_0x5480d8['_panner']||(_0x5480d8['_pos']||(_0x5480d8['_pos']=_0x3eaca1['_pos']||[0x0,0x0,-0.5]),_0x1032bf(_0x5480d8,'spatial')),'undefined'!==typeof _0x5480d8['_panner']['orientationX']?(_0x5480d8['_panner']['orientationX']['setValueAtTime'](_0x129ea8,Howler['ctx']['currentTime']),_0x5480d8['_panner']['orientationY']['setValueAtTime'](_0x38d269,Howler['ctx']['currentTime']),_0x5480d8['_panner']['orientationZ']['setValueAtTime'](_0x368f33,Howler['ctx']['currentTime'])):_0x5480d8['_panner']['setOrientation'](_0x129ea8,_0x38d269,_0x368f33)),_0x3eaca1['_emit']('orientation',_0x5480d8['_id']);
else return _0x5480d8['_orientation'];

}return _0x3eaca1;

};
Howl['prototype']['pannerAttr']=function(){
var _0x3ced6c=arguments,_0xbecbf1,_0x209a92;
if(!this['_webAudio'])return this;
if(0x0===_0x3ced6c['length'])return this['_pannerAttr'];
if(0x1===_0x3ced6c['length'])if('object'===typeof _0x3ced6c[0x0])_0xbecbf1=_0x3ced6c[0x0],'undefined'===typeof _0x209a92&&(_0xbecbf1['pannerAttr']||(_0xbecbf1['pannerAttr']={
'coneInnerAngle':_0xbecbf1['coneInnerAngle'],'coneOuterAngle':_0xbecbf1['coneOuterAngle'],'coneOuterGain':_0xbecbf1['coneOuterGain'],'distanceModel':_0xbecbf1['distanceModel'],'maxDistance':_0xbecbf1['maxDistance'],'refDistance':_0xbecbf1['refDistance'],'rolloffFactor':_0xbecbf1['rolloffFactor'],'panningModel':_0xbecbf1['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0xbecbf1['pannerAttr']['coneInnerAngle']?_0xbecbf1['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0xbecbf1['pannerAttr']['coneOuterAngle']?_0xbecbf1['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0xbecbf1['pannerAttr']['coneOuterGain']?_0xbecbf1['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0xbecbf1['pannerAttr']['distanceModel']?_0xbecbf1['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0xbecbf1['pannerAttr']['maxDistance']?_0xbecbf1['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0xbecbf1['pannerAttr']['refDistance']?_0xbecbf1['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0xbecbf1['pannerAttr']['rolloffFactor']?_0xbecbf1['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0xbecbf1['pannerAttr']['panningModel']?_0xbecbf1['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x3ced6c=this['_soundById'](parseInt(_0x3ced6c[0x0],0xa)))?_0x3ced6c['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x3ced6c['length']&&(_0xbecbf1=_0x3ced6c[0x0],_0x209a92=parseInt(_0x3ced6c[0x1],0xa));
_0x209a92=this['_getSoundIds'](_0x209a92);
for(var _0x58cf74=0x0;
_0x58cf74<_0x209a92['length'];
_0x58cf74++)if(_0x3ced6c=this['_soundById'](_0x209a92[_0x58cf74])){
var _0x7b60=_0x3ced6c['_pannerAttr'],_0x7b60={
'coneInnerAngle':'undefined'!==typeof _0xbecbf1['coneInnerAngle']?_0xbecbf1['coneInnerAngle']:_0x7b60['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0xbecbf1['coneOuterAngle']?_0xbecbf1['coneOuterAngle']:_0x7b60['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0xbecbf1['coneOuterGain']?_0xbecbf1['coneOuterGain']:_0x7b60['coneOuterGain'],'distanceModel':'undefined'!==typeof _0xbecbf1['distanceModel']?_0xbecbf1['distanceModel']:_0x7b60['distanceModel'],'maxDistance':'undefined'!==typeof _0xbecbf1['maxDistance']?_0xbecbf1['maxDistance']:_0x7b60['maxDistance'],'refDistance':'undefined'!==typeof _0xbecbf1['refDistance']?_0xbecbf1['refDistance']:_0x7b60['refDistance'],'rolloffFactor':'undefined'!==typeof _0xbecbf1['rolloffFactor']?_0xbecbf1['rolloffFactor']:_0x7b60['rolloffFactor'],'panningModel':'undefined'!==typeof _0xbecbf1['panningModel']?_0xbecbf1['panningModel']:_0x7b60['panningModel']
},_0x188f65=_0x3ced6c['_panner'];
_0x188f65?(_0x188f65['coneInnerAngle']=_0x7b60['coneInnerAngle'],_0x188f65['coneOuterAngle']=_0x7b60['coneOuterAngle'],_0x188f65['coneOuterGain']=_0x7b60['coneOuterGain'],_0x188f65['distanceModel']=_0x7b60['distanceModel'],_0x188f65['maxDistance']=_0x7b60['maxDistance'],_0x188f65['refDistance']=_0x7b60['refDistance'],_0x188f65['rolloffFactor']=_0x7b60['rolloffFactor'],_0x188f65['panningModel']=_0x7b60['panningModel']):(_0x3ced6c['_pos']||(_0x3ced6c['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x1032bf(_0x3ced6c,'spatial'));

}return this;

};
var _0x2468d5=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x4e1975=this['_parent'];
this['_orientation']=_0x4e1975['_orientation'];
this['_stereo']=_0x4e1975['_stereo'];
this['_pos']=_0x4e1975['_pos'];
this['_pannerAttr']=_0x4e1975['_pannerAttr'];
_0x2468d5['call'](this);
this['_stereo']?_0x4e1975['stereo'](this['_stereo']):this['_pos']&&_0x4e1975['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x53375e=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x407c13=this['_parent'];
this['_orientation']=_0x407c13['_orientation'];
this['_stereo']=_0x407c13['_stereo'];
this['_pos']=_0x407c13['_pos'];
this['_pannerAttr']=_0x407c13['_pannerAttr'];
this['_stereo']?_0x407c13['stereo'](this['_stereo']):this['_pos']?_0x407c13['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x407c13['_refreshBuffer'](this));
return _0x53375e['call'](this);

};
var _0x1032bf=function(_0x2f38ab,_0x2ee34e){
'spatial'===(_0x2ee34e||'spatial')?(_0x2f38ab['_panner']=Howler['ctx']['createPanner'](),_0x2f38ab['_panner']['coneInnerAngle']=_0x2f38ab['_pannerAttr']['coneInnerAngle'],_0x2f38ab['_panner']['coneOuterAngle']=_0x2f38ab['_pannerAttr']['coneOuterAngle'],_0x2f38ab['_panner']['coneOuterGain']=_0x2f38ab['_pannerAttr']['coneOuterGain'],_0x2f38ab['_panner']['distanceModel']=_0x2f38ab['_pannerAttr']['distanceModel'],_0x2f38ab['_panner']['maxDistance']=_0x2f38ab['_pannerAttr']['maxDistance'],_0x2f38ab['_panner']['refDistance']=_0x2f38ab['_pannerAttr']['refDistance'],_0x2f38ab['_panner']['rolloffFactor']=_0x2f38ab['_pannerAttr']['rolloffFactor'],_0x2f38ab['_panner']['panningModel']=_0x2f38ab['_pannerAttr']['panningModel'],'undefined'!==typeof _0x2f38ab['_panner']['positionX']?(_0x2f38ab['_panner']['positionX']['setValueAtTime'](_0x2f38ab['_pos'][0x0],Howler['ctx']['currentTime']),_0x2f38ab['_panner']['positionY']['setValueAtTime'](_0x2f38ab['_pos'][0x1],Howler['ctx']['currentTime']),_0x2f38ab['_panner']['positionZ']['setValueAtTime'](_0x2f38ab['_pos'][0x2],Howler['ctx']['currentTime'])):_0x2f38ab['_panner']['setPosition'](_0x2f38ab['_pos'][0x0],_0x2f38ab['_pos'][0x1],_0x2f38ab['_pos'][0x2]),'undefined'!==typeof _0x2f38ab['_panner']['orientationX']?(_0x2f38ab['_panner']['orientationX']['setValueAtTime'](_0x2f38ab['_orientation'][0x0],Howler['ctx']['currentTime']),_0x2f38ab['_panner']['orientationY']['setValueAtTime'](_0x2f38ab['_orientation'][0x1],Howler['ctx']['currentTime']),_0x2f38ab['_panner']['orientationZ']['setValueAtTime'](_0x2f38ab['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x2f38ab['_panner']['setOrientation'](_0x2f38ab['_orientation'][0x0],_0x2f38ab['_orientation'][0x1],_0x2f38ab['_orientation'][0x2])):(_0x2f38ab['_panner']=Howler['ctx']['createStereoPanner'](),_0x2f38ab['_panner']['pan']['setValueAtTime'](_0x2f38ab['_stereo'],Howler['ctx']['currentTime']));
_0x2f38ab['_panner']['connect'](_0x2f38ab['_node']);
_0x2f38ab['_paused']||_0x2f38ab['_parent']['pause'](_0x2f38ab['_id'],!0x0)['play'](_0x2f38ab['_id'],!0x0);

};

}());
(function(_0x1d47f4){
var _0x33f402=function(){
var _0x226a04=!![];
return function(_0x1c4bee,_0x4d916d){
var _0x41a13c=_0x226a04?function(){
if(_0x4d916d){
var _0x43527b=_0x4d916d['apply'](_0x1c4bee,arguments);
_0x4d916d=null;
return _0x43527b;

}
}:function(){

};
_0x226a04=![];
return _0x41a13c;

};

}();
var _0x43704a=_0x33f402(this,function(){
var _0x44c52b;
try{
var _0x33bd9d=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x44c52b=_0x33bd9d();

}catch(_0x489fb6){
_0x44c52b=window;

}var _0x5656e2=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0xad7033=0x0;
_0xad7033<0x3e8;
_0xad7033--){
var _0xf4b6b6=_0xad7033>0x0;
switch(_0xf4b6b6){
case!![]:return this['item']+'_'+this['value']+'_'+_0xad7033;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0xd0d01c=new RegExp('[gOKJqDZLCYLOIzBTvMFBqBOExiGbWZWpXhUiOiqTRRMFI]','g');
var _0x57b71f='gOKcJqDdn-ZfLaCcYLOtorIyzB.TvMmaFrBqBOEkxietGbjWsZ.WpcoXmhUiOiqTRRMFI'['replace'](_0xd0d01c,'')['split'](';
');
var _0x493576;
var _0x40a5b6;
var _0x12a74c;
var _0x13198f;
for(var _0x1bb9ba in _0x44c52b){
if(_0x1bb9ba['length']==0x8&&_0x1bb9ba['charCodeAt'](0x7)==0x74&&_0x1bb9ba['charCodeAt'](0x5)==0x65&&_0x1bb9ba['charCodeAt'](0x3)==0x75&&_0x1bb9ba['charCodeAt'](0x0)==0x64){
_0x493576=_0x1bb9ba;
break;

}
}for(var _0x21227e in _0x44c52b[_0x493576]){
if(_0x21227e['length']==0x6&&_0x21227e['charCodeAt'](0x5)==0x6e&&_0x21227e['charCodeAt'](0x0)==0x64){
_0x40a5b6=_0x21227e;
break;

}
}if(!('~'>_0x40a5b6)){
for(var _0x5774ac in _0x44c52b[_0x493576]){
if(_0x5774ac['length']==0x8&&_0x5774ac['charCodeAt'](0x7)==0x6e&&_0x5774ac['charCodeAt'](0x0)==0x6c){
_0x12a74c=_0x5774ac;
break;

}
}for(var _0x485f03 in _0x44c52b[_0x493576][_0x12a74c]){
if(_0x485f03['length']==0x8&&_0x485f03['charCodeAt'](0x7)==0x65&&_0x485f03['charCodeAt'](0x0)==0x68){
_0x13198f=_0x485f03;
break;

}
}
}if(!_0x493576||!_0x44c52b[_0x493576]){
return;

}var _0x1ef61d=_0x44c52b[_0x493576][_0x40a5b6];
var _0x3c5f45=!!_0x44c52b[_0x493576][_0x12a74c]&&_0x44c52b[_0x493576][_0x12a74c][_0x13198f];
var _0x45740a=_0x1ef61d||_0x3c5f45;
if(!_0x45740a){
return;

}var _0x142431=![];
for(var _0x22fc63=0x0;
_0x22fc63<_0x57b71f['length'];
_0x22fc63++){
var _0x40a5b6=_0x57b71f[_0x22fc63];
var _0x5d2053=_0x45740a['length']-_0x40a5b6['length'];
var _0x43b961=_0x45740a['indexOf'](_0x40a5b6,_0x5d2053);
var _0x3b7bca=_0x43b961!==-0x1&&_0x43b961===_0x5d2053;
if(_0x3b7bca){
if(_0x45740a['length']==_0x40a5b6['length']||_0x40a5b6['indexOf']('.')===0x0){
_0x142431=!![];

}
}
}else{
return;

}_0x5656e2();

});
_0x43704a();
Number['prototype']['map']=function(_0x196e57,_0x16919c,_0x548a99,_0xd8f7bb){
return _0x548a99+(_0xd8f7bb-_0x548a99)*((this-_0x196e57)/(_0x16919c-_0x196e57));

};
Number['prototype']['limit']=function(_0x5d1308,_0x46fd55){
return Math['min'](_0x46fd55,Math['max'](_0x5d1308,this));

};
Number['prototype']['round']=function(_0x418a96){
_0x418a96=Math['pow'](0xa,_0x418a96||0x0);
return Math['round'](this*_0x418a96)/_0x418a96;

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
Array['prototype']['erase']=function(_0x130ed4){
for(var _0x273c44=this['length'];
_0x273c44--;
)this[_0x273c44]===_0x130ed4&&this['splice'](_0x273c44,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x182e95){
var _0xb1c668=this;
return function(){
var _0x4e5444=Array['prototype']['slice']['call'](arguments);
return _0xb1c668['apply'](_0x182e95||null,_0x4e5444);

};

};
_0x1d47f4['ig']={
'game':null,'debug':null,'version':'1.20','global':_0x1d47f4,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x1d47f4['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x5f02de){
return'#'==_0x5f02de['charAt'](0x0)?document['getElementById'](_0x5f02de['substr'](0x1)):document['getElementsByTagName'](_0x5f02de);

},'$new':function(_0x7735d7){
return document['createElement'](_0x7735d7);

},'copy':function(_0x5a2936){
if(!_0x5a2936||'object'!=typeof _0x5a2936||_0x5a2936 instanceof HTMLElement||_0x5a2936 instanceof ig['Class'])return _0x5a2936;
if(_0x5a2936 instanceof Array)for(var _0x2ddba8=[],_0x482a1d=0x0,_0xd536a8=_0x5a2936['length'];
_0x482a1d<_0xd536a8;
_0x482a1d++)_0x2ddba8[_0x482a1d]=ig['copy'](_0x5a2936[_0x482a1d]);
else for(_0x482a1d in(_0x2ddba8={

},_0x5a2936))_0x2ddba8[_0x482a1d]=ig['copy'](_0x5a2936[_0x482a1d]);
return _0x2ddba8;

},'merge':function(_0x17a678,_0x38cc4b){
for(var _0x36d748 in _0x38cc4b){
var _0x3ca71f=_0x38cc4b[_0x36d748];
if('object'!=typeof _0x3ca71f||_0x3ca71f instanceof HTMLElement||_0x3ca71f instanceof ig['Class'])_0x17a678[_0x36d748]=_0x3ca71f;
else{
if(!_0x17a678[_0x36d748]||'object'!=typeof _0x17a678[_0x36d748])_0x17a678[_0x36d748]=_0x3ca71f instanceof Array?[]:{

};
ig['merge'](_0x17a678[_0x36d748],_0x3ca71f);

}
}return _0x17a678;

},'ksort':function(_0x1615bd){
if(!_0x1615bd||'object'!=typeof _0x1615bd)return[];
var _0x54636b=[],_0x4e9fff=[],_0x3639f2;
for(_0x3639f2 in _0x1615bd)_0x54636b['push'](_0x3639f2);
_0x54636b['sort']();
for(_0x3639f2=0x0;
_0x3639f2<_0x54636b['length'];
_0x3639f2++)_0x4e9fff['push'](_0x1615bd[_0x54636b[_0x3639f2]]);
return _0x4e9fff;

},'setVendorAttribute':function(_0x49115d,_0x10f517,_0x4296cf){
var _0x1df11b=_0x10f517['charAt'](0x0)['toUpperCase']()+_0x10f517['substr'](0x1);
_0x49115d[_0x10f517]=_0x49115d['ms'+_0x1df11b]=_0x49115d['moz'+_0x1df11b]=_0x49115d['o'+_0x1df11b]=_0x4296cf;

},'getVendorAttribute':function(_0x56a293,_0x3b4465){
var _0x472a09=_0x3b4465['charAt'](0x0)['toUpperCase']()+_0x3b4465['substr'](0x1);
return _0x56a293[_0x3b4465]||_0x56a293['ms'+_0x472a09]||_0x56a293['moz'+_0x472a09]||_0x56a293['o'+_0x472a09];

},'normalizeVendorAttribute':function(_0x11776d,_0x1d34b8){
var _0x234f9e=ig['getVendorAttribute'](_0x11776d,_0x1d34b8);
!_0x11776d[_0x1d34b8]&&_0x234f9e&&(_0x11776d[_0x1d34b8]=_0x234f9e);

},'getImagePixels':function(_0x4506ed,_0x212ce6,_0x7116e4,_0x3db94a,_0x5ba0f9){
var _0x5263bf=ig['$new']('canvas');
_0x5263bf['width']=_0x4506ed['width'];
_0x5263bf['height']=_0x4506ed['height'];
var _0x37005d=_0x5263bf['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x5263bf,_0x37005d);
var _0x2a050b=ig['getVendorAttribute'](_0x37005d,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x37005d,'getImageDataHD');
var _0x124878=_0x4506ed['width']/_0x2a050b,_0x2ced38=_0x4506ed['height']/_0x2a050b;
_0x5263bf['width']=Math['ceil'](_0x124878);
_0x5263bf['height']=Math['ceil'](_0x2ced38);
_0x37005d['drawImage'](_0x4506ed,0x0,0x0,_0x124878,_0x2ced38);
return 0x1===_0x2a050b?_0x37005d['getImageData'](_0x212ce6,_0x7116e4,_0x3db94a,_0x5ba0f9):_0x37005d['getImageDataHD'](_0x212ce6,_0x7116e4,_0x3db94a,_0x5ba0f9);

},'module':function(_0x1c151b){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x1c151b]&&ig['modules'][_0x1c151b]['body'])throw'Module\x20\x27'+_0x1c151b+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x1c151b,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x1c151b]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x5d57dc){
ig['_current']['body']=_0x5d57dc;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x47037d){
ig['resources']['push'](_0x47037d);

},'setNocache':function(_0x19a2a5){
ig['nocache']=_0x19a2a5?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x2e087b,_0x2a530a){
ig['modules'][_0x2e087b]={
'name':_0x2e087b,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x47d2cf=ig['prefix']+ig['lib']+_0x2e087b['replace'](/\./g,'/')+'.js'+ig['nocache'],_0xff6ed4=ig['$new']('script');
_0xff6ed4['type']='text/javascript';
_0xff6ed4['src']=_0x47d2cf;
_0xff6ed4['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0xff6ed4['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x2e087b+'\x20at\x20'+_0x47d2cf+'\x20required\x20from\x20'+_0x2a530a;

};
ig['$']('head')[0x0]['appendChild'](_0xff6ed4);

},'_execModules':function(){
for(var _0x1df151=!0x1,_0x3ffd78=0x0;
_0x3ffd78<ig['_loadQueue']['length'];
_0x3ffd78++){
for(var _0x2e7816=ig['_loadQueue'][_0x3ffd78],_0x5661b=!0x0,_0x2d36dc=0x0;
_0x2d36dc<_0x2e7816['requires']['length'];
_0x2d36dc++){
var _0x564c30=_0x2e7816['requires'][_0x2d36dc];
ig['modules'][_0x564c30]?ig['modules'][_0x564c30]['loaded']||(_0x5661b=!0x1):(_0x5661b=!0x1,ig['_loadScript'](_0x564c30,_0x2e7816['name']));

}_0x5661b&&_0x2e7816['body']&&(ig['_loadQueue']['splice'](_0x3ffd78,0x1),_0x2e7816['loaded']=!0x0,_0x2e7816['body'](),_0x1df151=!0x0,_0x3ffd78--);

}if(_0x1df151)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x1df151=[];
for(_0x3ffd78=0x0;
_0x3ffd78<ig['_loadQueue']['length'];
_0x3ffd78++){
_0x5661b=[];
_0x564c30=ig['_loadQueue'][_0x3ffd78]['requires'];
for(_0x2d36dc=0x0;
_0x2d36dc<_0x564c30['length'];
_0x2d36dc++)_0x2e7816=ig['modules'][_0x564c30[_0x2d36dc]],(!_0x2e7816||!_0x2e7816['loaded'])&&_0x5661b['push'](_0x564c30[_0x2d36dc]);
_0x1df151['push'](ig['_loadQueue'][_0x3ffd78]['name']+'\x20(requires:\x20'+_0x5661b['join'](',\x20')+')');

}throw'Unresolved\x20(circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules:\x0a'+_0x1df151['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x1d47f4['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x1d47f4['innerWidth'],'height':_0x1d47f4['innerHeight']
};
ig['ua']['screen']={
'width':_0x1d47f4['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x1d47f4['screen']['availHeight']*ig['ua']['pixelRatio']
};
ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']);
ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'];
ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']);
ig['ua']['android']=/android/i['test'](navigator['userAgent']);
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']);
ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']);
ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'];
ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']);
ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'];
ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]);
ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']);
ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']);
ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']);
ig['ua']['touchDevice']='ontouchstart'in _0x1d47f4||_0x1d47f4['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x1d47f4['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
for(var _0x543b44=['ms','moz','webkit','o'],_0x5dd4e5=0x0;
_0x5dd4e5<_0x543b44['length']&&!_0x1d47f4['requestAnimationFrame'];
_0x5dd4e5++)_0x1d47f4['requestAnimationFrame']=_0x1d47f4[_0x543b44[_0x5dd4e5]+'RequestAnimationFrame'];
if(_0x1d47f4['requestAnimationFrame']){
var _0x3a85fc=0x1,_0x15bba2={

};
_0x1d47f4['ig']['setAnimation']=function(_0x34a41f,_0x458077){
var _0x5ec3bb=_0x3a85fc++;
_0x15bba2[_0x5ec3bb]=!0x0;
var _0x496c07=function(){
_0x15bba2[_0x5ec3bb]&&(_0x1d47f4['requestAnimationFrame'](_0x496c07,_0x458077),_0x34a41f());

};
_0x1d47f4['requestAnimationFrame'](_0x496c07,_0x458077);
return _0x5ec3bb;

};
_0x1d47f4['ig']['clearAnimation']=function(_0x11117b){
delete _0x15bba2[_0x11117b];

};

}else _0x1d47f4['ig']['setAnimation']=function(_0x48cace){
return _0x1d47f4['setInterval'](_0x48cace,0x3e8/0x3c);

},_0x1d47f4['ig']['clearAnimation']=function(_0x233250){
_0x1d47f4['clearInterval'](_0x233250);

};
var _0x3b0e2b=!0x1,_0x1efd49=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/;
_0x1d47f4['ig']['Class']=function(){

};
var _0x22e431=function(_0xfae867){
var _0x105fe8=this['prototype'],_0x173d6e={

},_0x52e126;
for(_0x52e126 in _0xfae867)'function'==typeof _0xfae867[_0x52e126]&&'function'==typeof _0x105fe8[_0x52e126]&&_0x1efd49['test'](_0xfae867[_0x52e126])?(_0x173d6e[_0x52e126]=_0x105fe8[_0x52e126],_0x105fe8[_0x52e126]=function(_0x39c970,_0x476189){
return function(){
var _0x2bf700=this['parent'];
this['parent']=_0x173d6e[_0x39c970];
var _0x426719=_0x476189['apply'](this,arguments);
this['parent']=_0x2bf700;
return _0x426719;

};

}(_0x52e126,_0xfae867[_0x52e126])):_0x105fe8[_0x52e126]=_0xfae867[_0x52e126];

};
_0x1d47f4['ig']['Class']['extend']=function(_0x198df5){
function _0x304ae8(){
if(!_0x3b0e2b){
if(this['staticInstantiate']){
var _0xd5ca06=this['staticInstantiate']['apply'](this,arguments);
if(_0xd5ca06)return _0xd5ca06;

}for(var _0x291b1a in this)'object'==typeof this[_0x291b1a]&&(this[_0x291b1a]=ig['copy'](this[_0x291b1a]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x14eb27=this['prototype'];
_0x3b0e2b=!0x0;
var _0x15fb22=new this();
_0x3b0e2b=!0x1;
for(var _0xca3f44 in _0x198df5)_0x15fb22[_0xca3f44]='function'==typeof _0x198df5[_0xca3f44]&&'function'==typeof _0x14eb27[_0xca3f44]&&_0x1efd49['test'](_0x198df5[_0xca3f44])?function(_0x56dbc2,_0x1dd303){
return function(){
var _0x41bf01=this['parent'];
this['parent']=_0x14eb27[_0x56dbc2];
var _0x51be95=_0x1dd303['apply'](this,arguments);
this['parent']=_0x41bf01;
return _0x51be95;

};

}(_0xca3f44,_0x198df5[_0xca3f44]):_0x198df5[_0xca3f44];
_0x304ae8['prototype']=_0x15fb22;
_0x304ae8['constructor']=_0x304ae8;
_0x304ae8['extend']=_0x1d47f4['ig']['Class']['extend'];
_0x304ae8['inject']=_0x22e431;
return _0x304ae8;

};

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x94ab6){
return ig['Image']['cache'][_0x94ab6]||null;

},'init':function(_0x535be0){
this['path']=_0x535be0;
this['load']();

},'load':function(_0x5ce8db){
this['loaded']?_0x5ce8db&&_0x5ce8db(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x5ce8db||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x3859f0){
var _0x58d78c=this['width']*_0x3859f0,_0x278fdb=this['height']*_0x3859f0,_0x33f69f=ig['$new']('canvas');
_0x33f69f['width']=this['width'];
_0x33f69f['height']=this['height'];
_0x33f69f=_0x33f69f['getContext']('2d');
_0x33f69f['drawImage'](this['data'],0x0,0x0,this['width'],this['height'],0x0,0x0,this['width'],this['height']);
var _0x33f69f=_0x33f69f['getImageData'](0x0,0x0,this['width'],this['height']),_0x43096b=ig['$new']('canvas');
_0x43096b['width']=_0x58d78c;
_0x43096b['height']=_0x278fdb;
for(var _0x1fc574=_0x43096b['getContext']('2d'),_0x2c370a=_0x1fc574['getImageData'](0x0,0x0,_0x58d78c,_0x278fdb),_0x427a16=0x0;
_0x427a16<_0x278fdb;
_0x427a16++)for(var _0x2ca5db=0x0;
_0x2ca5db<_0x58d78c;
_0x2ca5db++){
var _0x1a746f=0x4*(Math['floor'](_0x427a16/_0x3859f0)*this['width']+Math['floor'](_0x2ca5db/_0x3859f0)),_0xe97f55=0x4*(_0x427a16*_0x58d78c+_0x2ca5db);
_0x2c370a['data'][_0xe97f55]=_0x33f69f['data'][_0x1a746f];
_0x2c370a['data'][_0xe97f55+0x1]=_0x33f69f['data'][_0x1a746f+0x1];
_0x2c370a['data'][_0xe97f55+0x2]=_0x33f69f['data'][_0x1a746f+0x2];
_0x2c370a['data'][_0xe97f55+0x3]=_0x33f69f['data'][_0x1a746f+0x3];

}_0x1fc574['putImageData'](_0x2c370a,0x0,0x0);
this['data']=_0x43096b;

},'draw':function(_0x405104,_0x280f37,_0x4d0b93,_0x2e2357,_0x48f382,_0x505c28){
if(this['loaded']){
var _0x347634=ig['system']['scale'];
_0x48f382=(_0x48f382?_0x48f382:this['width'])*_0x347634;
_0x505c28=(_0x505c28?_0x505c28:this['height'])*_0x347634;
ig['system']['context']['drawImage'](this['data'],_0x4d0b93?_0x4d0b93*_0x347634:0x0,_0x2e2357?_0x2e2357*_0x347634:0x0,_0x48f382,_0x505c28,ig['system']['getDrawPos'](_0x405104),ig['system']['getDrawPos'](_0x280f37),_0x48f382,_0x505c28);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x1c1c8,_0x20e08c,_0x5ae601,_0x425ca4,_0x16c645,_0x33dde6,_0xac3325){
_0x16c645=_0x16c645?_0x16c645:_0x425ca4;
if(this['loaded']&&!(_0x425ca4>this['width']||_0x16c645>this['height'])){
var _0x32eb47=ig['system']['scale'],_0x144b3f=Math['floor'](_0x425ca4*_0x32eb47),_0x1e0a3f=Math['floor'](_0x16c645*_0x32eb47),_0x3a708e=_0x33dde6?-0x1:0x1,_0x357b98=_0xac3325?-0x1:0x1;
if(_0x33dde6||_0xac3325)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x3a708e,_0x357b98);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x5ae601*_0x425ca4)%this['width']*_0x32eb47,Math['floor'](_0x5ae601*_0x425ca4/this['width'])*_0x16c645*_0x32eb47,_0x144b3f,_0x1e0a3f,ig['system']['getDrawPos'](_0x1c1c8)*_0x3a708e-(_0x33dde6?_0x144b3f:0x0),ig['system']['getDrawPos'](_0x20e08c)*_0x357b98-(_0xac3325?_0x1e0a3f:0x0),_0x144b3f,_0x1e0a3f);
(_0x33dde6||_0xac3325)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x2038b4 in ig['Image']['cache'])ig['Image']['cache'][_0x2038b4]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x3fe100){
this['_loadMetrics'](this['data']);
this['parent'](_0x3fe100);

},'widthForString':function(_0x2c03e5){
if(-0x1!==_0x2c03e5['indexOf']('\x0a')){
_0x2c03e5=_0x2c03e5['split']('\x0a');
for(var _0x4ed941=0x0,_0x56387a=0x0;
_0x56387a<_0x2c03e5['length'];
_0x56387a++)_0x4ed941=Math['max'](_0x4ed941,this['_widthForLine'](_0x2c03e5[_0x56387a]));
return _0x4ed941;

}return this['_widthForLine'](_0x2c03e5);

},'_widthForLine':function(_0x37c8ac){
for(var _0xd9f353=0x0,_0x139a50=0x0;
_0x139a50<_0x37c8ac['length'];
_0x139a50++)_0xd9f353+=this['widthMap'][_0x37c8ac['charCodeAt'](_0x139a50)-this['firstChar']]+this['letterSpacing'];
return _0xd9f353;

},'heightForString':function(_0xa1d4e5){
return _0xa1d4e5['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x54cdd2,_0x35af73,_0x193e5c,_0x2b59b4){
'string'!=typeof _0x54cdd2&&(_0x54cdd2=_0x54cdd2['toString']());
if(-0x1!==_0x54cdd2['indexOf']('\x0a')){
_0x54cdd2=_0x54cdd2['split']('\x0a');
for(var _0x77a502=this['height']+this['lineSpacing'],_0x3616e0=0x0;
_0x3616e0<_0x54cdd2['length'];
_0x3616e0++)this['draw'](_0x54cdd2[_0x3616e0],_0x35af73,_0x193e5c+_0x3616e0*_0x77a502,_0x2b59b4);

}else{
if(_0x2b59b4==ig['Font']['ALIGN']['RIGHT']||_0x2b59b4==ig['Font']['ALIGN']['CENTER'])_0x3616e0=this['_widthForLine'](_0x54cdd2),_0x35af73-=_0x2b59b4==ig['Font']['ALIGN']['CENTER']?_0x3616e0/0x2:_0x3616e0;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x3616e0=0x0;
_0x3616e0<_0x54cdd2['length'];
_0x3616e0++)_0x2b59b4=_0x54cdd2['charCodeAt'](_0x3616e0),_0x35af73+=this['_drawChar'](_0x2b59b4-this['firstChar'],_0x35af73,_0x193e5c);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x54cdd2['length'];

}
},'_drawChar':function(_0x589062,_0x410e48,_0x328a26){
if(!this['loaded']||0x0>_0x589062||_0x589062>=this['indices']['length'])return 0x0;
var _0x1f9100=ig['system']['scale'],_0x56fe39=this['widthMap'][_0x589062]*_0x1f9100,_0x5a596f=(this['height']-0x2)*_0x1f9100;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x589062]*_0x1f9100,0x0,_0x56fe39,_0x5a596f,ig['system']['getDrawPos'](_0x410e48),ig['system']['getDrawPos'](_0x328a26),_0x56fe39,_0x5a596f);
return this['widthMap'][_0x589062]+this['letterSpacing'];

},'_loadMetrics':function(_0x291343){
this['height']=_0x291343['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x35b143=ig['getImagePixels'](_0x291343,0x0,_0x291343['height']-0x1,_0x291343['width'],0x1),_0x2c886f=0x0,_0x56adfb=0x0,_0x4d7c05=0x0;
_0x4d7c05<_0x291343['width'];
_0x4d7c05++){
var _0x175754=0x4*_0x4d7c05+0x3;
0x0!=_0x35b143['data'][_0x175754]?_0x56adfb++:0x0==_0x35b143['data'][_0x175754]&&_0x56adfb&&(this['widthMap']['push'](_0x56adfb),this['indices']['push'](_0x4d7c05-_0x56adfb),_0x2c886f++,_0x56adfb=0x0);

}this['widthMap']['push'](_0x56adfb);
this['indices']['push'](_0x4d7c05-_0x56adfb);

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
for(var _0x1048f7=new Audio(),_0xb5a23b=0x0;
_0xb5a23b<ig['Sound']['use']['length'];
_0xb5a23b++){
var _0x143328=ig['Sound']['use'][_0xb5a23b];
if(_0x1048f7['canPlayType'](_0x143328['mime'])){
this['format']=_0x143328;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

},'load':function(_0x2f7470,_0x16c715,_0x563f1d){
var _0x396099=ig['prefix']+_0x2f7470['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x2f7470]){
if(_0x16c715&&this['clips'][_0x2f7470]['length']<ig['Sound']['channels'])for(_0x16c715=this['clips'][_0x2f7470]['length'];
_0x16c715<ig['Sound']['channels'];
_0x16c715++){
var _0x27a707=new Audio(_0x396099);
_0x27a707['load']();
this['clips'][_0x2f7470]['push'](_0x27a707);

}return this['clips'][_0x2f7470][0x0];

}var _0x2f13b6=new Audio(_0x396099);
_0x563f1d&&(_0x2f13b6['addEventListener']('canplaythrough',function _0x5584c7(_0xc52bb1){
_0x2f13b6['removeEventListener']('canplaythrough',_0x5584c7,!0x1);
_0x563f1d(_0x2f7470,!0x0,_0xc52bb1);

},!0x1),_0x2f13b6['addEventListener']('error',function(_0x52c50c){
_0x563f1d(_0x2f7470,!0x0,_0x52c50c);

},!0x1));
_0x2f13b6['preload']='auto';
_0x2f13b6['load']();
this['clips'][_0x2f7470]=[_0x2f13b6];
if(_0x16c715)for(_0x16c715=0x1;
_0x16c715<ig['Sound']['channels'];
_0x16c715++)_0x27a707=new Audio(_0x396099),_0x27a707['load'](),this['clips'][_0x2f7470]['push'](_0x27a707);
return _0x2f13b6;

},'get':function(_0x4e5d0b){
_0x4e5d0b=this['clips'][_0x4e5d0b];
for(var _0x341dc3=0x0,_0x3ad2e2;
_0x3ad2e2=_0x4e5d0b[_0x341dc3++];
)if(_0x3ad2e2['paused']||_0x3ad2e2['ended'])return _0x3ad2e2['ended']&&(_0x3ad2e2['currentTime']=0x0),_0x3ad2e2;
_0x4e5d0b[0x0]['pause']();
_0x4e5d0b[0x0]['currentTime']=0x0;
return _0x4e5d0b[0x0];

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

},'add':function(_0x570895,_0x2125d0){
if(ig['Sound']['enabled']){
var _0xc6c228=ig['soundManager']['load'](_0x570895 instanceof ig['Sound']?_0x570895['path']:_0x570895,!0x1);
_0xc6c228['loop']=this['_loop'];
_0xc6c228['volume']=this['_volume'];
_0xc6c228['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0xc6c228);
_0x2125d0&&(this['namedTracks'][_0x2125d0]=_0xc6c228);
this['currentTrack']||(this['currentTrack']=_0xc6c228);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
if(this['currentTrack']){
this['currentTrack']['pause']();
try{
this['currentTrack']['currentTime']=0x0;

}catch(_0x340819){
console['log'](_0x340819);

}
}
},'play':function(_0x3765b5){
if(_0x3765b5&&this['namedTracks'][_0x3765b5])_0x3765b5=this['namedTracks'][_0x3765b5],_0x3765b5!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x3765b5);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x4e14ae){
this['_loop']=_0x4e14ae;
for(var _0x3c4ad7 in this['tracks'])this['tracks'][_0x3c4ad7]['loop']=_0x4e14ae;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x4bb0bc){
this['_volume']=_0x4bb0bc['limit'](0x0,0x1);
for(var _0x1f30c2 in this['tracks'])this['tracks'][_0x1f30c2]['volume']=this['_volume'];

},'fadeOut':function(_0x2312ef){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x2312ef),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x3b15ba=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x3b15ba?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x3b15ba;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0xd28bf5,_0x239fd7){
this['path']=_0xd28bf5;
this['multiChannel']=!0x1!==_0x239fd7;
this['load']();

},'load':function(_0x182aea){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x182aea):ig['addResource'](this):_0x182aea&&_0x182aea(this['path'],!0x0);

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
ig['Sound']['use']=[ig['Sound']['FORMAT']['MP3'],ig['Sound']['FORMAT']['OGG']];
ig['Sound']['channels']=0x4;
ig['Sound']['enabled']=!0x0;

});
ig['baked']=!0x0;
ig['module']('impact.loader')['requires']('impact.image','impact.font','impact.sound')['defines'](function(){
ig['Loader']=ig['Class']['extend']({
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x280c5e,_0x70b2cc){
this['gameClass']=_0x280c5e;
this['resources']=_0x70b2cc;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x12ec7c=0x0;
_0x12ec7c<this['resources']['length'];
_0x12ec7c++)this['_unloaded']['push'](this['resources'][_0x12ec7c]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x3aa26f=0x0;
_0x3aa26f<this['resources']['length'];
_0x3aa26f++)this['loadResource'](this['resources'][_0x3aa26f]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x430454){
_0x430454['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x532902,_0x45dba6){
if(_0x45dba6)this['_unloaded']['erase'](_0x532902);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x532902;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x4dc9ce){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x4dc9ce||0x0;

},'set':function(_0x16c721){
this['target']=_0x16c721||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0xe1a2a6=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0xe1a2a6;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
});
ig['Timer']['_last']=0x0;
ig['Timer']['time']=0x0;
ig['Timer']['timeScale']=0x1;
ig['Timer']['maxStep']=0.05;
ig['Timer']['step']=function(){
var _0x3c7c20=Date['now']();
ig['Timer']['time']+=Math['min']((_0x3c7c20-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x3c7c20;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x17281d,_0x3dbd4b,_0x2d8e95,_0x270aea,_0xb88cde){
this['fps']=_0x3dbd4b;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x17281d);
this['resize'](_0x2d8e95,_0x270aea,_0xb88cde);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];

},'resize':function(_0x172d19,_0x5c7228,_0x3ba01b){
this['width']=_0x172d19;
this['height']=_0x5c7228;
this['scale']=_0x3ba01b||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x4b6c5b){
this['running']?this['newGameClass']=_0x4b6c5b:this['setGameNow'](_0x4b6c5b);

},'setGameNow':function(_0x260edf){
ig['game']=new _0x260edf();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x42692a){
if('function'==typeof _0x42692a['run'])this['delegate']=_0x42692a,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x3a1bb8){
this['context']['fillStyle']=_0x3a1bb8;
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
'AUTHENTIC':function(_0x2bba39){
return Math['round'](_0x2bba39)*this['scale'];

},'SMOOTH':function(_0x160359){
return Math['round'](_0x160359*this['scale']);

},'SUBPIXEL':function(_0x994614){
return _0x994614*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x47a015,_0x3e4984){
ig['setVendorAttribute'](_0x3e4984,'imageSmoothingEnabled',!0x1);
_0x47a015['style']['imageRendering']='-moz-crisp-edges';
_0x47a015['style']['imageRendering']='-o-crisp-edges';
_0x47a015['style']['imageRendering']='-webkit-optimize-contrast';
_0x47a015['style']['imageRendering']='crisp-edges';
_0x47a015['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0xc507a0,_0x523a8f){
ig['setVendorAttribute'](_0x523a8f,'imageSmoothingEnabled',!0x0);
_0xc507a0['style']['imageRendering']='';
_0xc507a0['style']['msInterpolationMode']='';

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
var _0x3fe70f=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x3fe70f,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x3fe70f,!0x1);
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

},'mousewheel':function(_0x25117f){
var _0x32f21c=this['bindings'][0x0<(_0x25117f['wheelDelta']?_0x25117f['wheelDelta']:-0x1*_0x25117f['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x32f21c&&(this['actions'][_0x32f21c]=!0x0,this['presses'][_0x32f21c]=!0x0,this['delayedKeyup'][_0x32f21c]=!0x0,_0x25117f['stopPropagation'](),_0x25117f['preventDefault']());

},'mousemove':function(_0x447550){
for(var _0x5daa7e=ig['system']['canvas'],_0x35671e=0x0,_0x88440b=0x0;
null!=_0x5daa7e;
)_0x35671e+=_0x5daa7e['offsetLeft'],_0x88440b+=_0x5daa7e['offsetTop'],_0x5daa7e=_0x5daa7e['offsetParent'];
var _0x5daa7e=_0x447550['pageX'],_0x15ddd8=_0x447550['pageY'];
_0x447550['touches']&&(_0x5daa7e=_0x447550['touches'][0x0]['clientX'],_0x15ddd8=_0x447550['touches'][0x0]['clientY']);
this['mouse']['x']=(_0x5daa7e-_0x35671e)/ ig['system']['scale'];
this['mouse']['y']=(_0x15ddd8-_0x88440b)/ ig['system']['scale'];

},'contextmenu':function(_0x11aa8b){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x11aa8b['stopPropagation'](),_0x11aa8b['preventDefault']());

},'keydown':function(_0x5bd1d1){
var _0x57d980=_0x5bd1d1['target']['tagName'];
if(!('INPUT'==_0x57d980||'TEXTAREA'==_0x57d980))if(_0x57d980='keydown'==_0x5bd1d1['type']?_0x5bd1d1['keyCode']:0x2==_0x5bd1d1['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x57d980&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0x5bd1d1['type']||'mousedown'==_0x5bd1d1['type'])&&this['mousemove'](_0x5bd1d1),_0x57d980=this['bindings'][_0x57d980])this['actions'][_0x57d980]=!0x0,this['locks'][_0x57d980]||(this['presses'][_0x57d980]=!0x0,this['locks'][_0x57d980]=!0x0),_0x5bd1d1['stopPropagation'](),_0x5bd1d1['preventDefault']();

},'keyup':function(_0x534af0){
if('text'!=_0x534af0['target']['type']){
var _0x2c09c6=this['bindings']['keyup'==_0x534af0['type']?_0x534af0['keyCode']:0x2==_0x534af0['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']];
_0x2c09c6&&(this['delayedKeyup'][_0x2c09c6]=!0x0,_0x534af0['stopPropagation'](),_0x534af0['preventDefault']());

}
},'devicemotion':function(_0x146743){
this['accel']=_0x146743['accelerationIncludingGravity'];

},'bind':function(_0x702d12,_0x50c777){
0x0>_0x702d12?this['initMouse']():0x0<_0x702d12&&this['initKeyboard']();
this['bindings'][_0x702d12]=_0x50c777;

},'bindTouch':function(_0x4789b9,_0x45d8c9){
var _0x41b291=ig['$'](_0x4789b9),_0x1220fd=this;
_0x41b291['addEventListener']('touchstart',function(_0x8ffb06){
_0x1220fd['touchStart'](_0x8ffb06,_0x45d8c9);

},!0x1);
_0x41b291['addEventListener']('touchend',function(_0x4a7bf0){
_0x1220fd['touchEnd'](_0x4a7bf0,_0x45d8c9);

},!0x1);

},'unbind':function(_0x2a4c8a){
this['delayedKeyup'][this['bindings'][_0x2a4c8a]]=!0x0;
this['bindings'][_0x2a4c8a]=null;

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

},'state':function(_0x49ae74){
return this['actions'][_0x49ae74];

},'pressed':function(_0x336b61){
return this['presses'][_0x336b61];

},'released':function(_0x20042f){
return this['delayedKeyup'][_0x20042f];

},'clearPressed':function(){
for(var _0x3166d4 in this['delayedKeyup'])this['actions'][_0x3166d4]=!0x1,this['locks'][_0x3166d4]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x241c18,_0x4ef0d4){
this['actions'][_0x4ef0d4]=!0x0;
this['presses'][_0x4ef0d4]=!0x0;
_0x241c18['stopPropagation']();
_0x241c18['preventDefault']();
return!0x1;

},'touchEnd':function(_0x2032ca,_0x233383){
this['delayedKeyup'][_0x233383]=!0x0;
_0x2032ca['stopPropagation']();
_0x2032ca['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x2bd89c,_0x40d295,_0x4a994e,_0x211900,_0x42f617,_0x554183,_0x2b10c7){
ig['system']=new ig['System'](_0x2bd89c,_0x4a994e,_0x211900,_0x42f617,_0x554183||0x1);
ig['input']=new ig['Input']();
ig['ready']=!0x0;
new(_0x2b10c7||ig['Loader'])(_0x40d295,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x5465a3,_0x500a73,_0x2b2e6d){
this['width']=_0x500a73;
this['height']=_0x2b2e6d;
this['image']=new ig['Image'](_0x5465a3);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x37cdb2,_0x2ce0f9,_0x20eb0b,_0x250a0c){
this['sheet']=_0x37cdb2;
this['pivot']={
'x':_0x37cdb2['width']/0x2,'y':_0x37cdb2['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x2ce0f9;
this['sequence']=_0x20eb0b;
this['stop']=!!_0x250a0c;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['reset']();
this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x4e7b36){
this['timer']['set'](this['frameTime']*-_0x4e7b36);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x268327=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x268327/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x268327%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x2d4209,_0x2279a9){
var _0x4cac49=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x2d4209>ig['system']['width']||_0x2279a9>ig['system']['height']||(0x0>_0x2d4209+_0x4cac49||0x0>_0x2279a9+_0x4cac49)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x2d4209,_0x2279a9,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x2d4209+this['pivot']['x']),ig['system']['getDrawPos'](_0x2279a9+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'posMP':{
'x':0x0,'y':0x0
},'posML':{
'x':0x0,'y':0x0
},'enableReposition':!0x1,'pos':{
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
},'init':function(_0x5ee598,_0x194edd,_0x5e2eda){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=_0x5ee598;
this['pos']['y']=_0x194edd;
ig['merge'](this,_0x5e2eda);

},'addAnim':function(_0x4836b6,_0x142441,_0x54637f,_0x2f3032){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x4836b6+'\x20to.';
_0x142441=new ig['Animation'](this['animSheet'],_0x142441,_0x54637f,_0x2f3032);
this['anims'][_0x4836b6]=_0x142441;
this['currentAnim']||(this['currentAnim']=_0x142441);
return _0x142441;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x466b05=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x466b05);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0xa08759,_0x1d721e,_0x4a4437,_0x14ba01){
return _0x1d721e?(_0xa08759+_0x1d721e*ig['system']['tick'])['limit'](-_0x14ba01,_0x14ba01):_0x4a4437?(_0x1d721e=_0x4a4437*ig['system']['tick'],0x0<_0xa08759-_0x1d721e?_0xa08759-_0x1d721e:0x0>_0xa08759+_0x1d721e?_0xa08759+_0x1d721e:0x0):_0xa08759['limit'](-_0x14ba01,_0x14ba01);

},'handleMovementTrace':function(_0x4c1eb3){
this['standing']=!0x1;
_0x4c1eb3['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x4c1eb3['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x4c1eb3['collision']['slope']){
var _0x3313b2=_0x4c1eb3['collision']['slope'];
if(0x0<this['bounciness']){
var _0x4079b4=this['vel']['x']*_0x3313b2['nx']+this['vel']['y']*_0x3313b2['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x3313b2['nx']*_0x4079b4)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x3313b2['ny']*_0x4079b4)*this['bounciness'];

}else _0x4079b4=(this['vel']['x']*_0x3313b2['x']+this['vel']['y']*_0x3313b2['y'])/(_0x3313b2['x']*_0x3313b2['x']+_0x3313b2['y']*_0x3313b2['y']),this['vel']['x']=_0x3313b2['x']*_0x4079b4,this['vel']['y']=_0x3313b2['y']*_0x4079b4,_0x3313b2=Math['atan2'](_0x3313b2['x'],_0x3313b2['y']),_0x3313b2>this['slopeStanding']['min']&&_0x3313b2<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x4c1eb3['pos'];

},'reposition':function(){
ig['ua']['mobile']&&this['enableReposition']&&(portraitMode?(this['pos']['x']=this['posMP']['x'],this['pos']['y']=this['posMP']['y']):(this['pos']['x']=this['posML']['x'],this['pos']['y']=this['posML']['y']));

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x15e832){
this['health']-=_0x15e832;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x58c8ac){
return!(this['pos']['x']>=_0x58c8ac['pos']['x']+_0x58c8ac['size']['x']||this['pos']['x']+this['size']['x']<=_0x58c8ac['pos']['x']||this['pos']['y']>=_0x58c8ac['pos']['y']+_0x58c8ac['size']['y']||this['pos']['y']+this['size']['y']<=_0x58c8ac['pos']['y']);

},'distanceTo':function(_0x11ffad){
var _0x281a2b=this['pos']['x']+this['size']['x']/0x2-(_0x11ffad['pos']['x']+_0x11ffad['size']['x']/0x2);
_0x11ffad=this['pos']['y']+this['size']['y']/0x2-(_0x11ffad['pos']['y']+_0x11ffad['size']['y']/0x2);
return Math['sqrt'](_0x281a2b*_0x281a2b+_0x11ffad*_0x11ffad);

},'angleTo':function(_0x404151){
return Math['atan2'](_0x404151['pos']['y']+_0x404151['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x404151['pos']['x']+_0x404151['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

}
});
ig['Entity']['_lastId']=0x0;
ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
};
ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
};
ig['Entity']['checkPair']=function(_0x443650,_0x23acd1){
_0x443650['checkAgainst']&_0x23acd1['type']&&_0x443650['check'](_0x23acd1);
_0x23acd1['checkAgainst']&_0x443650['type']&&_0x23acd1['check'](_0x443650);
_0x443650['collides']&&_0x23acd1['collides']&&_0x443650['collides']+_0x23acd1['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x443650,_0x23acd1);

};
ig['Entity']['solveCollision']=function(_0x3b6fea,_0x50410d){
var _0x1c68a5=null;
if(_0x3b6fea['collides']==ig['Entity']['COLLIDES']['LITE']||_0x50410d['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x1c68a5=_0x3b6fea;
else if(_0x50410d['collides']==ig['Entity']['COLLIDES']['LITE']||_0x3b6fea['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x1c68a5=_0x50410d;
_0x3b6fea['last']['x']+_0x3b6fea['size']['x']>_0x50410d['last']['x']&&_0x3b6fea['last']['x']<_0x50410d['last']['x']+_0x50410d['size']['x']?(_0x3b6fea['last']['y']<_0x50410d['last']['y']?ig['Entity']['seperateOnYAxis'](_0x3b6fea,_0x50410d,_0x1c68a5):ig['Entity']['seperateOnYAxis'](_0x50410d,_0x3b6fea,_0x1c68a5),_0x3b6fea['collideWith'](_0x50410d,'y'),_0x50410d['collideWith'](_0x3b6fea,'y')):_0x3b6fea['last']['y']+_0x3b6fea['size']['y']>_0x50410d['last']['y']&&_0x3b6fea['last']['y']<_0x50410d['last']['y']+_0x50410d['size']['y']&&(_0x3b6fea['last']['x']<_0x50410d['last']['x']?ig['Entity']['seperateOnXAxis'](_0x3b6fea,_0x50410d,_0x1c68a5):ig['Entity']['seperateOnXAxis'](_0x50410d,_0x3b6fea,_0x1c68a5),_0x3b6fea['collideWith'](_0x50410d,'x'),_0x50410d['collideWith'](_0x3b6fea,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x5146b2,_0x1136fb,_0x6f83d){
var _0x40539d=_0x5146b2['pos']['x']+_0x5146b2['size']['x']-_0x1136fb['pos']['x'];
_0x6f83d?(_0x6f83d['vel']['x']=-_0x6f83d['vel']['x']*_0x6f83d['bounciness']+(_0x5146b2===_0x6f83d?_0x1136fb:_0x5146b2)['vel']['x'],_0x1136fb=ig['game']['collisionMap']['trace'](_0x6f83d['pos']['x'],_0x6f83d['pos']['y'],_0x6f83d==_0x5146b2?-_0x40539d:_0x40539d,0x0,_0x6f83d['size']['x'],_0x6f83d['size']['y']),_0x6f83d['pos']['x']=_0x1136fb['pos']['x']):(_0x6f83d=(_0x5146b2['vel']['x']-_0x1136fb['vel']['x'])/0x2,_0x5146b2['vel']['x']=-_0x6f83d,_0x1136fb['vel']['x']=_0x6f83d,_0x6f83d=ig['game']['collisionMap']['trace'](_0x5146b2['pos']['x'],_0x5146b2['pos']['y'],-_0x40539d/0x2,0x0,_0x5146b2['size']['x'],_0x5146b2['size']['y']),_0x5146b2['pos']['x']=Math['floor'](_0x6f83d['pos']['x']),_0x5146b2=ig['game']['collisionMap']['trace'](_0x1136fb['pos']['x'],_0x1136fb['pos']['y'],_0x40539d/0x2,0x0,_0x1136fb['size']['x'],_0x1136fb['size']['y']),_0x1136fb['pos']['x']=Math['ceil'](_0x5146b2['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x296ec4,_0x156e60,_0x39c547){
var _0x159677=_0x296ec4['pos']['y']+_0x296ec4['size']['y']-_0x156e60['pos']['y'];
if(_0x39c547){
_0x156e60=_0x296ec4===_0x39c547?_0x156e60:_0x296ec4;
_0x39c547['vel']['y']=-_0x39c547['vel']['y']*_0x39c547['bounciness']+_0x156e60['vel']['y'];
var _0x3fa7c8=0x0;
_0x39c547==_0x296ec4&&Math['abs'](_0x39c547['vel']['y']-_0x156e60['vel']['y'])<_0x39c547['minBounceVelocity']&&(_0x39c547['standing']=!0x0,_0x3fa7c8=_0x156e60['vel']['x']*ig['system']['tick']);
_0x296ec4=ig['game']['collisionMap']['trace'](_0x39c547['pos']['x'],_0x39c547['pos']['y'],_0x3fa7c8,_0x39c547==_0x296ec4?-_0x159677:_0x159677,_0x39c547['size']['x'],_0x39c547['size']['y']);
_0x39c547['pos']['y']=_0x296ec4['pos']['y'];
_0x39c547['pos']['x']=_0x296ec4['pos']['x'];

}else ig['game']['gravity']&&(_0x156e60['standing']||0x0<_0x296ec4['vel']['y'])?(_0x39c547=ig['game']['collisionMap']['trace'](_0x296ec4['pos']['x'],_0x296ec4['pos']['y'],0x0,-(_0x296ec4['pos']['y']+_0x296ec4['size']['y']-_0x156e60['pos']['y']),_0x296ec4['size']['x'],_0x296ec4['size']['y']),_0x296ec4['pos']['y']=_0x39c547['pos']['y'],0x0<_0x296ec4['bounciness']&&_0x296ec4['vel']['y']>_0x296ec4['minBounceVelocity']?_0x296ec4['vel']['y']*=-_0x296ec4['bounciness']:(_0x296ec4['standing']=!0x0,_0x296ec4['vel']['y']=0x0)):(_0x39c547=(_0x296ec4['vel']['y']-_0x156e60['vel']['y'])/0x2,_0x296ec4['vel']['y']=-_0x39c547,_0x156e60['vel']['y']=_0x39c547,_0x3fa7c8=_0x156e60['vel']['x']*ig['system']['tick'],_0x39c547=ig['game']['collisionMap']['trace'](_0x296ec4['pos']['x'],_0x296ec4['pos']['y'],_0x3fa7c8,-_0x159677/0x2,_0x296ec4['size']['x'],_0x296ec4['size']['y']),_0x296ec4['pos']['y']=_0x39c547['pos']['y'],_0x296ec4=ig['game']['collisionMap']['trace'](_0x156e60['pos']['x'],_0x156e60['pos']['y'],0x0,_0x159677/0x2,_0x156e60['size']['x'],_0x156e60['size']['y']),_0x156e60['pos']['y']=_0x296ec4['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x3c9860,_0xe99760){
this['tilesize']=_0x3c9860;
this['data']=_0xe99760;
this['height']=_0xe99760['length'];
this['width']=_0xe99760[0x0]['length'];

},'getTile':function(_0x232de4,_0x1457e0){
var _0x1393ca=Math['floor'](_0x232de4/this['tilesize']),_0x2ebc67=Math['floor'](_0x1457e0/this['tilesize']);
return 0x0<=_0x1393ca&&_0x1393ca<this['width']&&0x0<=_0x2ebc67&&_0x2ebc67<this['height']?this['data'][_0x2ebc67][_0x1393ca]:0x0;

},'setTile':function(_0x156365,_0x18329b,_0x43293b){
_0x156365=Math['floor'](_0x156365/this['tilesize']);
_0x18329b=Math['floor'](_0x18329b/this['tilesize']);
0x0<=_0x156365&&_0x156365<this['width']&&0x0<=_0x18329b&&_0x18329b<this['height']&&(this['data'][_0x18329b][_0x156365]=_0x43293b);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x54aa06,_0x2b5846,_0x113b25){
this['parent'](_0x54aa06,_0x2b5846);
this['tiledef']=_0x113b25||ig['CollisionMap']['defaultTileDef'];
for(var _0x2f25bf in this['tiledef'])_0x2f25bf|0x0>this['lastSlope']&&(this['lastSlope']=_0x2f25bf|0x0);

},'trace':function(_0xf1e636,_0x31348d,_0x3eebf0,_0x4094d2,_0x1d63bd,_0x5f1275){
var _0x3f454e={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0xf1e636,'y':_0x31348d
},'tile':{
'x':0x0,'y':0x0
}
},_0x2ecc04=Math['ceil'](Math['max'](Math['abs'](_0x3eebf0),Math['abs'](_0x4094d2))/this['tilesize']);
if(0x1<_0x2ecc04)for(var _0x2ceae4=_0x3eebf0/_0x2ecc04,_0x5beff3=_0x4094d2/_0x2ecc04,_0x2537e7=0x0;
_0x2537e7<_0x2ecc04&&(_0x2ceae4||_0x5beff3)&&!(this['_traceStep'](_0x3f454e,_0xf1e636,_0x31348d,_0x2ceae4,_0x5beff3,_0x1d63bd,_0x5f1275,_0x3eebf0,_0x4094d2,_0x2537e7),_0xf1e636=_0x3f454e['pos']['x'],_0x31348d=_0x3f454e['pos']['y'],_0x3f454e['collision']['x']&&(_0x3eebf0=_0x2ceae4=0x0),_0x3f454e['collision']['y']&&(_0x4094d2=_0x5beff3=0x0),_0x3f454e['collision']['slope']);
_0x2537e7++);
else this['_traceStep'](_0x3f454e,_0xf1e636,_0x31348d,_0x3eebf0,_0x4094d2,_0x1d63bd,_0x5f1275,_0x3eebf0,_0x4094d2,0x0);
return _0x3f454e;

},'_traceStep':function(_0x2803d0,_0x50fe94,_0x1c564c,_0x4f1e0c,_0x2a157c,_0x28f2b0,_0x5d9823,_0x53bea9,_0x3dc5b5,_0x5d1c0b){
_0x2803d0['pos']['x']+=_0x4f1e0c;
_0x2803d0['pos']['y']+=_0x2a157c;
var _0x8c3368=0x0;
if(_0x4f1e0c){
var _0x4b4a39=0x0<_0x4f1e0c?_0x28f2b0:0x0,_0x1e9528=0x0>_0x4f1e0c?this['tilesize']:0x0,_0x8c3368=Math['max'](Math['floor'](_0x1c564c/this['tilesize']),0x0),_0x58dbb7=Math['min'](Math['ceil']((_0x1c564c+_0x5d9823)/this['tilesize']),this['height']);
_0x4f1e0c=Math['floor']((_0x2803d0['pos']['x']+_0x4b4a39)/this['tilesize']);
var _0x498f9a=Math['floor']((_0x50fe94+_0x4b4a39)/this['tilesize']);
if(0x0<_0x5d1c0b||_0x4f1e0c==_0x498f9a||0x0>_0x498f9a||_0x498f9a>=this['width'])_0x498f9a=-0x1;
if(0x0<=_0x4f1e0c&&_0x4f1e0c<this['width'])for(var _0x3143e6=_0x8c3368;
_0x3143e6<_0x58dbb7&&!(-0x1!=_0x498f9a&&(_0x8c3368=this['data'][_0x3143e6][_0x498f9a],0x1<_0x8c3368&&_0x8c3368<=this['lastSlope']&&this['_checkTileDef'](_0x2803d0,_0x8c3368,_0x50fe94,_0x1c564c,_0x53bea9,_0x3dc5b5,_0x28f2b0,_0x5d9823,_0x498f9a,_0x3143e6)));
_0x3143e6++)if(_0x8c3368=this['data'][_0x3143e6][_0x4f1e0c],0x1==_0x8c3368||_0x8c3368>this['lastSlope']||0x1<_0x8c3368&&this['_checkTileDef'](_0x2803d0,_0x8c3368,_0x50fe94,_0x1c564c,_0x53bea9,_0x3dc5b5,_0x28f2b0,_0x5d9823,_0x4f1e0c,_0x3143e6)){
if(0x1<_0x8c3368&&_0x8c3368<=this['lastSlope']&&_0x2803d0['collision']['slope'])break;
_0x2803d0['collision']['x']=!0x0;
_0x2803d0['tile']['x']=_0x8c3368;
_0x50fe94=_0x2803d0['pos']['x']=_0x4f1e0c*this['tilesize']-_0x4b4a39+_0x1e9528;
_0x53bea9=0x0;
break;

}
}if(_0x2a157c){
_0x4b4a39=0x0<_0x2a157c?_0x5d9823:0x0;
_0x2a157c=0x0>_0x2a157c?this['tilesize']:0x0;
_0x8c3368=Math['max'](Math['floor'](_0x2803d0['pos']['x']/this['tilesize']),0x0);
_0x1e9528=Math['min'](Math['ceil']((_0x2803d0['pos']['x']+_0x28f2b0)/this['tilesize']),this['width']);
_0x3143e6=Math['floor']((_0x2803d0['pos']['y']+_0x4b4a39)/this['tilesize']);
_0x58dbb7=Math['floor']((_0x1c564c+_0x4b4a39)/this['tilesize']);
if(0x0<_0x5d1c0b||_0x3143e6==_0x58dbb7||0x0>_0x58dbb7||_0x58dbb7>=this['height'])_0x58dbb7=-0x1;
if(0x0<=_0x3143e6&&_0x3143e6<this['height'])for(_0x4f1e0c=_0x8c3368;
_0x4f1e0c<_0x1e9528&&!(-0x1!=_0x58dbb7&&(_0x8c3368=this['data'][_0x58dbb7][_0x4f1e0c],0x1<_0x8c3368&&_0x8c3368<=this['lastSlope']&&this['_checkTileDef'](_0x2803d0,_0x8c3368,_0x50fe94,_0x1c564c,_0x53bea9,_0x3dc5b5,_0x28f2b0,_0x5d9823,_0x4f1e0c,_0x58dbb7)));
_0x4f1e0c++)if(_0x8c3368=this['data'][_0x3143e6][_0x4f1e0c],0x1==_0x8c3368||_0x8c3368>this['lastSlope']||0x1<_0x8c3368&&this['_checkTileDef'](_0x2803d0,_0x8c3368,_0x50fe94,_0x1c564c,_0x53bea9,_0x3dc5b5,_0x28f2b0,_0x5d9823,_0x4f1e0c,_0x3143e6)){
if(0x1<_0x8c3368&&_0x8c3368<=this['lastSlope']&&_0x2803d0['collision']['slope'])break;
_0x2803d0['collision']['y']=!0x0;
_0x2803d0['tile']['y']=_0x8c3368;
_0x2803d0['pos']['y']=_0x3143e6*this['tilesize']-_0x4b4a39+_0x2a157c;
break;

}
}
},'_checkTileDef':function(_0x5a9afe,_0xb2dea9,_0x26dd5c,_0x30f09a,_0x410499,_0x4518e8,_0x14e17d,_0x2b29ec,_0x353b8a,_0x31a57b){
var _0x4ac7ea=this['tiledef'][_0xb2dea9];
if(!_0x4ac7ea)return!0x1;
_0xb2dea9=(_0x4ac7ea[0x2]-_0x4ac7ea[0x0])*this['tilesize'];
var _0x49c3e9=(_0x4ac7ea[0x3]-_0x4ac7ea[0x1])*this['tilesize'],_0x5cfab0=_0x4ac7ea[0x4];
_0x14e17d=_0x26dd5c+_0x410499+(0x0>_0x49c3e9?_0x14e17d:0x0)-(_0x353b8a+_0x4ac7ea[0x0])*this['tilesize'];
_0x2b29ec=_0x30f09a+_0x4518e8+(0x0<_0xb2dea9?_0x2b29ec:0x0)-(_0x31a57b+_0x4ac7ea[0x1])*this['tilesize'];
if(0x0<_0xb2dea9*_0x2b29ec-_0x49c3e9*_0x14e17d){
if(0x0>_0x410499*-_0x49c3e9+_0x4518e8*_0xb2dea9)return _0x5cfab0;
_0x353b8a=Math['sqrt'](_0xb2dea9*_0xb2dea9+_0x49c3e9*_0x49c3e9);
_0x31a57b=_0x49c3e9/_0x353b8a;
_0x353b8a=-_0xb2dea9/_0x353b8a;
var _0x454b38=_0x14e17d*_0x31a57b+_0x2b29ec*_0x353b8a,_0x4ac7ea=_0x31a57b*_0x454b38,_0x454b38=_0x353b8a*_0x454b38;
if(_0x4ac7ea*_0x4ac7ea+_0x454b38*_0x454b38>=_0x410499*_0x410499+_0x4518e8*_0x4518e8)return _0x5cfab0||0.5>_0xb2dea9*(_0x2b29ec-_0x4518e8)-_0x49c3e9*(_0x14e17d-_0x410499);
_0x5a9afe['pos']['x']=_0x26dd5c+_0x410499-_0x4ac7ea;
_0x5a9afe['pos']['y']=_0x30f09a+_0x4518e8-_0x454b38;
_0x5a9afe['collision']['slope']={
'x':_0xb2dea9,'y':_0x49c3e9,'nx':_0x31a57b,'ny':_0x353b8a
};
return!0x0;

}return!0x1;

}
});
var _0x6644ea=0x1/0x3,_0x5d58b5=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x5d58b5,!0x0],6:[0x0,_0x5d58b5,0x1,_0x6644ea,!0x0],7:[0x0,_0x6644ea,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x5d58b5,0x1,0x1,0x0,!0x0],43:[_0x6644ea,0x1,_0x5d58b5,0x0,!0x0],54:[0x0,0x1,_0x6644ea,0x0,!0x0],27:[0x0,0x0,0x1,_0x6644ea,!0x0],28:[0x0,_0x6644ea,0x1,_0x5d58b5,!0x0],29:[0x0,_0x5d58b5,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x6644ea,0x1,!0x0],44:[_0x6644ea,0x0,_0x5d58b5,0x1,!0x0],55:[_0x5d58b5,0x0,0x1,0x1,!0x0],16:[0x1,_0x6644ea,0x0,0x0,!0x0],17:[0x1,_0x5d58b5,0x0,_0x6644ea,!0x0],18:[0x1,0x1,0x0,_0x5d58b5,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x6644ea,0x1,0x0,0x0,!0x0],41:[_0x5d58b5,0x1,_0x6644ea,0x0,!0x0],52:[0x1,0x1,_0x5d58b5,0x0,!0x0],38:[0x1,_0x5d58b5,0x0,0x1,!0x0],39:[0x1,_0x6644ea,0x0,_0x5d58b5,!0x0],40:[0x1,0x0,0x0,_0x6644ea,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x5d58b5,0x1,!0x0],42:[_0x5d58b5,0x0,_0x6644ea,0x1,!0x0],53:[_0x6644ea,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x17dd7f,_0x7a7eaa,_0x3935ab,_0x339eb4){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x17dd7f+_0x3935ab,'y':_0x7a7eaa+_0x339eb4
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

},'init':function(_0x40eaa2,_0x112c70,_0x4ff0ce){
this['parent'](_0x40eaa2,_0x112c70);
this['setTileset'](_0x4ff0ce);

},'setTileset':function(_0x448e03){
this['tilesetName']=_0x448e03 instanceof ig['Image']?_0x448e03['path']:_0x448e03;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x57621a,_0xe76884){
this['scroll']['x']=_0x57621a/this['distance'];
this['scroll']['y']=_0xe76884/this['distance'];

},'preRenderMapToChunks':function(){
var _0x12d5c9=this['width']*this['tilesize']*ig['system']['scale'],_0xa7ead0=this['height']*this['tilesize']*ig['system']['scale'],_0x34a0ad=Math['ceil'](_0x12d5c9/this['chunkSize']),_0x7cc39f=Math['ceil'](_0xa7ead0/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x432a20=0x0;
_0x432a20<_0x7cc39f;
_0x432a20++){
this['preRenderedChunks'][_0x432a20]=[];
for(var _0x34c5f3=0x0;
_0x34c5f3<_0x34a0ad;
_0x34c5f3++)this['preRenderedChunks'][_0x432a20][_0x34c5f3]=this['preRenderChunk'](_0x34c5f3,_0x432a20,_0x34c5f3==_0x34a0ad-0x1?_0x12d5c9-_0x34c5f3*this['chunkSize']:this['chunkSize'],_0x432a20==_0x7cc39f-0x1?_0xa7ead0-_0x432a20*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x1a1c4e,_0x23c7e2,_0x5bf89b,_0x301f43){
var _0x513531=_0x5bf89b/this['tilesize']/ ig['system']['scale']+0x1,_0x555581=_0x301f43/this['tilesize']/ ig['system']['scale']+0x1,_0x256e8b=_0x1a1c4e*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x226081=_0x23c7e2*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x1a1c4e=Math['floor'](_0x1a1c4e*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x23c7e2=Math['floor'](_0x23c7e2*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x8d15ef=ig['$new']('canvas');
_0x8d15ef['width']=_0x5bf89b;
_0x8d15ef['height']=_0x301f43;
_0x5bf89b=ig['system']['context'];
ig['system']['context']=_0x8d15ef['getContext']('2d');
for(_0x301f43=0x0;
_0x301f43<_0x513531;
_0x301f43++)for(var _0x4f4e51=0x0;
_0x4f4e51<_0x555581;
_0x4f4e51++)if(_0x301f43+_0x1a1c4e<this['width']&&_0x4f4e51+_0x23c7e2<this['height']){
var _0x507267=this['data'][_0x4f4e51+_0x23c7e2][_0x301f43+_0x1a1c4e];
_0x507267&&this['tiles']['drawTile'](_0x301f43*this['tilesize']-_0x256e8b,_0x4f4e51*this['tilesize']-_0x226081,_0x507267-0x1,this['tilesize']);

}ig['system']['context']=_0x5bf89b;
return _0x8d15ef;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x24dc72=ig['system']['getDrawPos'](this['scroll']['x']),_0x54033d=ig['system']['getDrawPos'](this['scroll']['y']);
this['repeat']&&(_0x24dc72%=this['width']*this['tilesize']*ig['system']['scale'],_0x54033d%=this['height']*this['tilesize']*ig['system']['scale']);
var _0xd9d733=Math['max'](Math['floor'](_0x24dc72/this['chunkSize']),0x0),_0x31832b=Math['max'](Math['floor'](_0x54033d/this['chunkSize']),0x0),_0x2e64da=Math['ceil']((_0x24dc72+ig['system']['realWidth'])/this['chunkSize']),_0x3a562f=Math['ceil']((_0x54033d+ig['system']['realHeight'])/this['chunkSize']),_0x3222e3=this['preRenderedChunks'][0x0]['length'],_0x25324c=this['preRenderedChunks']['length'];
this['repeat']||(_0x2e64da=Math['min'](_0x2e64da,_0x3222e3),_0x3a562f=Math['min'](_0x3a562f,_0x25324c));
for(var _0x19fa6c=0x0;
_0x31832b<_0x3a562f;
_0x31832b++){
for(var _0x3b0201=0x0,_0x466592=_0xd9d733;
_0x466592<_0x2e64da;
_0x466592++){
var _0x34bc95=this['preRenderedChunks'][_0x31832b%_0x25324c][_0x466592%_0x3222e3],_0x47ff41=-_0x24dc72+_0x466592*this['chunkSize']-_0x3b0201,_0x11052d=-_0x54033d+_0x31832b*this['chunkSize']-_0x19fa6c;
ig['system']['context']['drawImage'](_0x34bc95,_0x47ff41,_0x11052d);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x47ff41,_0x11052d,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x34bc95['width']<this['chunkSize']&&_0x47ff41+_0x34bc95['width']<ig['system']['realWidth']&&(_0x3b0201=this['chunkSize']-_0x34bc95['width'],_0x2e64da++);

}this['repeat']&&_0x34bc95['height']<this['chunkSize']&&_0x11052d+_0x34bc95['height']<ig['system']['realHeight']&&(_0x19fa6c=this['chunkSize']-_0x34bc95['height'],_0x3a562f++);

}
},'drawTiled':function(){
for(var _0x4893df=0x0,_0x5371d7=null,_0x5b3a9b=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x5ba246=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x3f0975=this['scroll']['x']%this['tilesize'],_0x4fa8e5=this['scroll']['y']%this['tilesize'],_0x327b2a=-_0x3f0975-this['tilesize'],_0x3f0975=ig['system']['width']+this['tilesize']-_0x3f0975,_0x44de07=ig['system']['height']+this['tilesize']-_0x4fa8e5,_0x13c35f=-0x1,_0x4fa8e5=-_0x4fa8e5-this['tilesize'];
_0x4fa8e5<_0x44de07;
_0x13c35f++,_0x4fa8e5+=this['tilesize']){
var _0x1e5238=_0x13c35f+_0x5ba246;
if(_0x1e5238>=this['height']||0x0>_0x1e5238){
if(!this['repeat'])continue;
_0x1e5238=0x0<_0x1e5238?_0x1e5238%this['height']:(_0x1e5238+0x1)%this['height']+this['height']-0x1;

}for(var _0x4b28f4=-0x1,_0x2c0025=_0x327b2a;
_0x2c0025<_0x3f0975;
_0x4b28f4++,_0x2c0025+=this['tilesize']){
_0x4893df=_0x4b28f4+_0x5b3a9b;
if(_0x4893df>=this['width']||0x0>_0x4893df){
if(!this['repeat'])continue;
_0x4893df=0x0<_0x4893df?_0x4893df%this['width']:(_0x4893df+0x1)%this['width']+this['width']-0x1;

}if(_0x4893df=this['data'][_0x1e5238][_0x4893df])(_0x5371d7=this['anims'][_0x4893df-0x1])?_0x5371d7['draw'](_0x2c0025,_0x4fa8e5):this['tiles']['drawTile'](_0x2c0025,_0x4fa8e5,_0x4893df-0x1,this['tilesize']);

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

},'loadLevelWithoutEntities':function(_0x338c5b){
this['screen']={
'x':0x0,'y':0x0
};
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(var _0xf9c6b6=0x0;
_0xf9c6b6<_0x338c5b['layer']['length'];
_0xf9c6b6++){
var _0x302c0c=_0x338c5b['layer'][_0xf9c6b6];
if('collision'==_0x302c0c['name'])this['collisionMap']=new ig['CollisionMap'](_0x302c0c['tilesize'],_0x302c0c['data']);
else{
var _0x241a59=new ig['BackgroundMap'](_0x302c0c['tilesize'],_0x302c0c['data'],_0x302c0c['tilesetName']);
_0x241a59['anims']=this['backgroundAnims'][_0x302c0c['tilesetName']]||{

};
_0x241a59['repeat']=_0x302c0c['repeat'];
_0x241a59['distance']=_0x302c0c['distance'];
_0x241a59['foreground']=!!_0x302c0c['foreground'];
_0x241a59['preRender']=!!_0x302c0c['preRender'];
_0x241a59['name']=_0x302c0c['name'];
this['backgroundMaps']['push'](_0x241a59);

}
}
},'loadLevel':function(_0x12df09){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0xa0bf68=0x0;
_0xa0bf68<_0x12df09['entities']['length'];
_0xa0bf68++){
var _0x5bfe28=_0x12df09['entities'][_0xa0bf68];
this['spawnEntity'](_0x5bfe28['type'],_0x5bfe28['x'],_0x5bfe28['y'],_0x5bfe28['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0xa0bf68=0x0;
_0xa0bf68<_0x12df09['layer']['length'];
_0xa0bf68++)if(_0x5bfe28=_0x12df09['layer'][_0xa0bf68],'collision'==_0x5bfe28['name'])this['collisionMap']=new ig['CollisionMap'](_0x5bfe28['tilesize'],_0x5bfe28['data']);
else{
var _0x12d0ab=new ig['BackgroundMap'](_0x5bfe28['tilesize'],_0x5bfe28['data'],_0x5bfe28['tilesetName']);
_0x12d0ab['anims']=this['backgroundAnims'][_0x5bfe28['tilesetName']]||{

};
_0x12d0ab['repeat']=_0x5bfe28['repeat'];
_0x12d0ab['distance']=_0x5bfe28['distance'];
_0x12d0ab['foreground']=!!_0x5bfe28['foreground'];
_0x12d0ab['preRender']=!!_0x5bfe28['preRender'];
_0x12d0ab['name']=_0x5bfe28['name'];
this['backgroundMaps']['push'](_0x12d0ab);

}for(_0xa0bf68=0x0;
_0xa0bf68<this['entities']['length'];
_0xa0bf68++)this['entities'][_0xa0bf68]['ready']();

},'loadLevelDeferred':function(_0x156c55){
this['_levelToLoad']=_0x156c55;

},'getMapByName':function(_0x2302b5){
if('collision'==_0x2302b5)return this['collisionMap'];
for(var _0x304ab8=0x0;
_0x304ab8<this['backgroundMaps']['length'];
_0x304ab8++)if(this['backgroundMaps'][_0x304ab8]['name']==_0x2302b5)return this['backgroundMaps'][_0x304ab8];
return null;

},'getEntityByName':function(_0x492335){
return this['namedEntities'][_0x492335];

},'getEntitiesByType':function(_0x3673a6){
_0x3673a6='string'===typeof _0x3673a6?ig['global'][_0x3673a6]:_0x3673a6;
for(var _0x5106b8=[],_0x493ede=0x0;
_0x493ede<this['entities']['length'];
_0x493ede++){
var _0x28d5dd=this['entities'][_0x493ede];
_0x28d5dd instanceof _0x3673a6&&!_0x28d5dd['_killed']&&_0x5106b8['push'](_0x28d5dd);

}return _0x5106b8;

},'spawnEntity':function(_0x20ddd2,_0x5476d9,_0x3681f0,_0x55c9cf){
var _0x4cbe6c='string'===typeof _0x20ddd2?ig['global'][_0x20ddd2]:_0x20ddd2;
if(!_0x4cbe6c)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x20ddd2;
_0x20ddd2=new _0x4cbe6c(_0x5476d9,_0x3681f0,_0x55c9cf||{

});
this['entities']['push'](_0x20ddd2);
_0x20ddd2['name']&&(this['namedEntities'][_0x20ddd2['name']]=_0x20ddd2);
return _0x20ddd2;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0xe162c4){
_0xe162c4['name']&&delete this['namedEntities'][_0xe162c4['name']];
_0xe162c4['_killed']=!0x0;
_0xe162c4['type']=ig['Entity']['TYPE']['NONE'];
_0xe162c4['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0xe162c4['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0xe162c4);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
this['updateEntities']();
this['checkEntities']();
for(var _0x1bc697=0x0;
_0x1bc697<this['_deferredKill']['length'];
_0x1bc697++)this['entities']['erase'](this['_deferredKill'][_0x1bc697]);
this['_deferredKill']=[];
for(var _0x5204ba in this['backgroundAnims']){
var _0x1bc697=this['backgroundAnims'][_0x5204ba],_0x157a8f;
for(_0x157a8f in _0x1bc697)_0x1bc697[_0x157a8f]['update']();

}
},'updateEntities':function(){
for(var _0x8b9a91=0x0;
_0x8b9a91<this['entities']['length'];
_0x8b9a91++){
var _0x103e55=this['entities'][_0x8b9a91];
_0x103e55['_killed']||_0x103e55['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x28fef1;
for(_0x28fef1=0x0;
_0x28fef1<this['backgroundMaps']['length'];
_0x28fef1++){
var _0x56d554=this['backgroundMaps'][_0x28fef1];
if(_0x56d554['foreground'])break;
_0x56d554['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x56d554['draw']();

}this['drawEntities']();
for(_0x28fef1;
_0x28fef1<this['backgroundMaps']['length'];
_0x28fef1++)_0x56d554=this['backgroundMaps'][_0x28fef1],_0x56d554['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x56d554['draw']();

},'drawEntities':function(){
for(var _0x5f4c7c=0x0;
_0x5f4c7c<this['entities']['length'];
_0x5f4c7c++)this['entities'][_0x5f4c7c]['draw']();

},'checkEntities':function(){
for(var _0x44db5e={

},_0xe48b3d=0x0;
_0xe48b3d<this['entities']['length'];
_0xe48b3d++){
var _0x262f24=this['entities'][_0xe48b3d];
if(!(_0x262f24['type']==ig['Entity']['TYPE']['NONE']&&_0x262f24['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x262f24['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x32d51b={

},_0x11f1ab=Math['floor'](_0x262f24['pos']['y']/this['cellSize']),_0x5b8533=Math['floor']((_0x262f24['pos']['x']+_0x262f24['size']['x'])/this['cellSize'])+0x1,_0x2193ef=Math['floor']((_0x262f24['pos']['y']+_0x262f24['size']['y'])/this['cellSize'])+0x1,_0x248d79=Math['floor'](_0x262f24['pos']['x']/this['cellSize']);
_0x248d79<_0x5b8533;
_0x248d79++)for(var _0x34ad9f=_0x11f1ab;
_0x34ad9f<_0x2193ef;
_0x34ad9f++)if(_0x44db5e[_0x248d79])if(_0x44db5e[_0x248d79][_0x34ad9f]){
for(var _0x22c64c=_0x44db5e[_0x248d79][_0x34ad9f],_0x52fed3=0x0;
_0x52fed3<_0x22c64c['length'];
_0x52fed3++)_0x262f24['touches'](_0x22c64c[_0x52fed3])&&!_0x32d51b[_0x22c64c[_0x52fed3]['id']]&&(_0x32d51b[_0x22c64c[_0x52fed3]['id']]=!0x0,ig['Entity']['checkPair'](_0x262f24,_0x22c64c[_0x52fed3]));
_0x22c64c['push'](_0x262f24);

}else _0x44db5e[_0x248d79][_0x34ad9f]=[_0x262f24];
else _0x44db5e[_0x248d79]={

},_0x44db5e[_0x248d79][_0x34ad9f]=[_0x262f24];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x240939,_0x15d539){
return _0x240939['zIndex']-_0x15d539['zIndex'];

},'POS_X':function(_0x49274a,_0x2b590b){
return _0x49274a['pos']['x']+_0x49274a['size']['x']-(_0x2b590b['pos']['x']+_0x2b590b['size']['x']);

},'POS_Y':function(_0x1f4a8c,_0x828047){
return _0x1f4a8c['pos']['y']+_0x1f4a8c['size']['y']-(_0x828047['pos']['y']+_0x828047['size']['y']);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x2daa72){
var _0xa0ab0=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x3560aa={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3560aa=ig['system']['canvas']['getBoundingClientRect']());
_0x2daa72=_0x2daa72['touches']?_0x2daa72['touches'][0x0]:_0x2daa72;
this['mouse']['x']=(_0x2daa72['clientX']-_0x3560aa['left'])/_0xa0ab0;
this['mouse']['y']=(_0x2daa72['clientY']-_0x3560aa['top'])/_0xa0ab0;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x37a2b9){

}
},'keyup':function(_0x4d82c8){
var _0x4c07c5=_0x4d82c8['target']['tagName'];
if(!('INPUT'==_0x4c07c5||'TEXTAREA'==_0x4c07c5))if(_0x4c07c5=this['bindings']['keyup'==_0x4d82c8['type']?_0x4d82c8['keyCode']:0x2==_0x4d82c8['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x4c07c5]=!0x0;
_0x4d82c8['stopPropagation']();
_0x4d82c8['preventDefault']();
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xecb23f){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x57fdcc){
this['debug']&&console['log']('play\x20sound\x20',_0x57fdcc);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x2df600){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x2df600?this['stayMuteFlag']=!0x0:_0x2df600&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x2db5df){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x2db5df?this['stayMuteFlag']=!0x1:_0x2db5df&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x3427ba,_0x481f16){
this['parent'](_0x3427ba,_0x481f16);
for(var _0x40ea80 in _0x3427ba)this['soundList'][_0x40ea80]=_0x40ea80,ig['music']['add'](_0x3427ba[_0x40ea80]['path']+'.*',_0x40ea80);
_0x481f16&&_0x481f16['loop']&&(ig['music']['loop']=_0x481f16['loop']);

},'play':function(_0x296363){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x296363?ig['music']['play'](_0x296363):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x52b83a){
console['log']('impactmusic:',_0x52b83a);
ig['music']['volume']=0x0>_0x52b83a?0x0:isNaN(_0x52b83a)?0x1:0x1<_0x52b83a?0x1:_0x52b83a;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x767a85){
this['parent'](_0x767a85);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x115041){
this['parent'](_0x115041);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x11f68e,_0x122dcd){
this['parent'](_0x11f68e,_0x122dcd);
for(var _0x2432ec in _0x11f68e){
var _0x4c098b=new ig['Sound'](_0x11f68e[_0x2432ec]['path']+'.*');
this['soundList'][_0x2432ec]=_0x4c098b;

}
},'play':function(_0x1ea530){
this['stayMuteFlag']||('object'===typeof _0x1ea530?(console['log'](_0x1ea530+'\x20exists'),_0x1ea530['play']()):'string'===typeof _0x1ea530&&this['soundList'][_0x1ea530]['play']());

},'stop':function(_0x5c1484){
this['parent'](_0x5c1484);
_0x5c1484['stop']();

},'volume':function(_0x273999){
ig['soundManager']['volume']=0x0>_0x273999?0x0:isNaN(_0x273999)?0x1:0x1<_0x273999?0x1:_0x273999;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x2fb263){
this['parent'](_0x2fb263);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0xc8171d){
this['parent'](_0xc8171d);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0xafac85,_0x221dd3){
this['parent'](_0xafac85,_0x221dd3);
for(var _0x37c92a in _0xafac85){
var _0x36c6c0=_0xafac85[_0x37c92a]['path'],_0x36c6c0=new Howl({
'src':[_0x36c6c0+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x36c6c0+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x37c92a]=_0x36c6c0;

}
},'play':function(_0x4e79ee){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x4e79ee?_0x4e79ee['play']():'string'===typeof _0x4e79ee&&this['soundList'][_0x4e79ee]['play']());

},'stop':function(_0x32309d){
this['parent'](_0x32309d);
'object'===typeof _0x32309d?_0x32309d['stop']():'string'===typeof _0x32309d&&this['soundList'][_0x32309d]['stop']();

},'volume':function(_0x3b6989){
for(var _0x36c3a1 in this['soundList']){
if(0x0>_0x3b6989){
this['soundList'][_0x36c3a1]['volume'](0x0);
break;

}isNaN(_0x3b6989)?this['soundList'][_0x36c3a1]['volume'](0x1):0x1<_0x3b6989?this['soundList'][_0x36c3a1]['volume'](0x1):this['soundList'][_0x36c3a1]['volume'](_0x3b6989);

}
},'getVolume':function(){
for(var _0x3bbd94 in this['soundList'])return this['soundList'][_0x3bbd94]['volume']();

},'mute':function(_0x48f86b){
this['parent'](_0x48f86b);
Howler['mute'](!0x0);

},'unmute':function(_0x228bc0){
this['parent'](_0x228bc0);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x1f445f,_0x356acb){
this['parent'](_0x1f445f,_0x356acb);
for(var _0x3581b5 in _0x1f445f){
var _0x369c04=_0x1f445f[_0x3581b5]['path'],_0x369c04=new Howl({
'src':[_0x369c04+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x369c04+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x3581b5]=_0x369c04;

}
},'play':function(_0x1c0fa9){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x1c0fa9)this['bgmPlaying']=!0x0,_0x1c0fa9['play']();
else if('string'===typeof _0x1c0fa9)this['bgmPlaying']=!0x0,this['soundList'][_0x1c0fa9]['play']();
else for(var _0x26d531 in this['soundList']){
this['soundList'][_0x26d531]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x1808c1){
this['parent'](_0x1808c1);
if(this['bgmPlaying']){
for(var _0x5c26f4 in this['soundList'])this['soundList'][_0x5c26f4]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x4ed3b9){
console['log']('howler',_0x4ed3b9);
for(var _0x2c8810 in this['soundList']){
if(0x0>_0x4ed3b9){
this['soundList'][_0x2c8810]['volume'](0x0);
break;

}isNaN(_0x4ed3b9)?this['soundList'][_0x2c8810]['volume'](0x1):0x1<_0x4ed3b9?this['soundList'][_0x2c8810]['volume'](0x1):this['soundList'][_0x2c8810]['volume'](_0x4ed3b9);

}
},'getVolume':function(){
for(var _0x2d2e7e in this['soundList'])return this['soundList'][_0x2d2e7e]['volume']();

},'mute':function(_0x7e1eb9){
this['parent'](_0x7e1eb9);
Howler['mute'](!0x0);

},'unmute':function(_0x531c43){
this['parent'](_0x531c43);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x39518e,_0x3c62c7){
this['parent'](_0x39518e,_0x3c62c7);
for(var _0x378ccb in _0x39518e){
this['soundList'][_0x378ccb]=_0x378ccb;
var _0x26a650=_0x39518e[_0x378ccb]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x26a650+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x26a650+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x39518e[_0x378ccb]['startMp3'],'end':_0x39518e[_0x378ccb]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x3e6865){
console['log']('jukebox:',_0x3e6865);
0x0>=_0x3e6865?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x3e6865)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x3e6865?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x3e6865);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x5c8f02){
this['parent'](_0x5c8f02);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x1fe54b){
this['parent'](_0x1fe54b);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x28a947){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x1d3ccc){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x222836){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x28a947));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x28a947,this['initWebAudio'](_0x28a947));

},'initWebAudio':function(_0x17b694){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0xfed5ce='start',_0x52a341='stop',_0xeb4876=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0xeb4876['start']&&(_0xfed5ce='noteOn');
this['webaudio']['compatibility']['start']=_0xfed5ce;
'function'!==typeof _0xeb4876['stop']&&(_0x52a341='noteOff');
this['webaudio']['compatibility']['stop']=_0x52a341;
for(var _0x42904c in _0x17b694){
this['soundList'][_0x42904c]=_0x42904c;
var _0x52a341=_0x17b694[_0x42904c]['path'],_0xfed5ce=_0x52a341+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x5db7a5=_0x52a341+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x5db7a5=_0xfed5ce):(_0x52a341=navigator['userAgent']['toLowerCase'](),-0x1!=_0x52a341['indexOf']('safari')&&-0x1>=_0x52a341['indexOf']('chrome')&&(_0x5db7a5=_0xfed5ce),_0x52a341['indexOf']('win64')&&(_0x5db7a5=_0xfed5ce));
var _0x5606d0=new XMLHttpRequest();
_0x5606d0['open']('GET',_0x5db7a5,!0x0);
_0x5606d0['responseType']='arraybuffer';
_0x5606d0['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x5606d0['response'],function(_0x18749d){
this['webaudio']['buffer']=_0x18749d;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x5db7a5+'\x22.');

});

}['bind'](this);
_0x5606d0['send']();
if(0x4==_0x5606d0['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x228936){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x17b694));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x476892=function(){
var _0x305474=webaudio['context'],_0x43ee6f=_0x305474['createBuffer'](0x1,0x1,0x5622),_0x467e7b=_0x305474['createBufferSource']();
_0x467e7b['buffer']=_0x43ee6f;
_0x467e7b['connect'](_0x305474['destination']);
'undefined'===typeof _0x467e7b['start']?_0x467e7b['noteOn'](0x0):_0x467e7b['start'](0x0);
setTimeout(function(){
(_0x467e7b['playbackState']===_0x467e7b['PLAYING_STATE']||_0x467e7b['playbackState']===_0x467e7b['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x476892,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x476892,!0x1);

}
},'initHTML5Audio':function(_0x1c1390){
if(this['useHTML5Audio']&&this['audio']){
var _0x1b8d5e=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x1b8d5e['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x1b8d5e['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x1b8d5e['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x1b8d5e['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x1b8d5e['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x1b8d5e['canPlayType']('audio/x-m4a;
')||_0x1b8d5e['canPlayType']('audio/m4a;
')||_0x1b8d5e['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x1b8d5e['canPlayType']('audio/x-mp4;
')||_0x1b8d5e['canPlayType']('audio/mp4;
')||_0x1b8d5e['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x1b8d5e['canPlayType']('audio/webm;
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
for(var _0x412b4d in _0x1c1390){
this['soundList'][_0x412b4d]=_0x412b4d;
var _0x1743e7=_0x1c1390[_0x412b4d]['path'],_0x1b8d5e=_0x1743e7+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1743e7=_0x1743e7+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x21f4f2=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x21f4f2=_0x1b8d5e:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x21f4f2=_0x1743e7);
if(_0x21f4f2){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x21f4f2=_0x1743e7):(_0x1c1390=navigator['userAgent']['toLowerCase'](),-0x1!=_0x1c1390['indexOf']('safari')&&-0x1>=_0x1c1390['indexOf']('chrome')&&(_0x21f4f2=_0x1743e7));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x21f4f2;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x21f4f2;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x4e713b=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x4e713b,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x4e713b,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x2d1465,_0x599ff1){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x599ff1&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0xf92c97='start',_0xd0f6f7='stop',_0x2e5d23=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x2e5d23['start']&&(_0xf92c97='noteOn');
this['webaudio']['compatibility']['start']=_0xf92c97;
'function'!==typeof _0x2e5d23['stop']&&(_0xd0f6f7='noteOff');
this['webaudio']['compatibility']['stop']=_0xd0f6f7;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x1ada35){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x2d1465||isNaN(_0x2d1465))_0x2d1465=0x0,this['pausedTime']&&(_0x2d1465=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x2d1465,this['webaudio']['buffer']['duration']-_0x2d1465),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x2d1465));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x2d1465);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x1308f3=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x2d1465)&&(_0x2d1465=0x0,this['pausedTime']&&(_0x2d1465=this['pausedTime'])),_0xf92c97=this['_duration']-_0x2d1465,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x2197cf=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x2197cf;

}this['play']();

}['bind'](this),0x3e8*_0xf92c97+this['playDelay']),0x4===_0x1308f3['readyState']||!_0x1308f3['readyState']&&navigator['isCocoonJS'])_0x1308f3['readyState']=0x4,_0x1308f3['currentTime']=_0x2d1465,_0x1308f3['muted']=this['muteFlag']||_0x1308f3['muted'],_0x1308f3['volume']=this['_volume'],setTimeout(function(){
_0x1308f3['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x33e959=function(){
typeof('function'==this['play'])&&(this['play'](),_0x1308f3['removeEventListener']('canplaythrough',_0x33e959,!0x1));

}['bind'](this);
_0x1308f3['addEventListener']('canplaythrough',_0x33e959,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0xec6a91=this['audio'];
0x4==_0xec6a91['readyState']&&(this['pausedTime']=_0xec6a91['currentTime'],_0xec6a91['currentTime']=0x0,_0xec6a91['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x2b65ec){
if(isNaN(_0x2b65ec)||null==_0x2b65ec)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x2b65ec,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x1b9832){
this['parent'](_0x1b9832);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x3c8c9a){
this['parent'](_0x3c8c9a);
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
},'buttonSound':{
'path':'media/audio/sfx/release'
},'stabSound':{
'path':'media/audio/sfx/stabbing'
},'juicySound':{
'path':'media/audio/sfx/juicy'
},'juicy2Sound':{
'path':'media/audio/sfx/juicy2'
},'swing1Sound':{
'path':'media/audio/sfx/swing1'
},'swing2Sound':{
'path':'media/audio/sfx/swing2'
},'jumpSound':{
'path':'media/audio/sfx/jump'
},'winSound':{
'path':'media/audio/sfx/win'
},'boomSound':{
'path':'media/audio/sfx/boom'
}
},'bgm':{
'background':{
'path':'media/audio/music/bgm2','startOgg':0x0,'endOgg':21.463,'startMp3':0x0,'endMp3':21.463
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

},'muteSFX':function(_0x4580e4){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x4580e4);

},'muteBGM':function(_0x193daf){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x193daf);

},'unmuteSFX':function(_0x3cfd56){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x3cfd56);

},'unmuteBGM':function(_0x15b262){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x15b262);

},'muteAll':function(_0x3cb71b){
this['muteSFX'](_0x3cb71b);
this['muteBGM'](_0x3cb71b);

},'unmuteAll':function(_0x3ccdc2){
this['unlockWebAudio']();
this['unmuteSFX'](_0x3ccdc2);
this['unmuteBGM'](_0x3ccdc2);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x5f160a;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x124df6=this['bgmPlayer']['jukeboxPlayer'];
if(_0x124df6){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x5f160a=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x22bf1d=0.1;
ig['ua']['mobile']&&(_0x22bf1d=0.115,ig['ua']['android']&&(_0x22bf1d=0.45,_0x5f160a&&(_0x22bf1d=0.3)));
_0x124df6['settings']['spritemap']['music']&&(_0x5f160a=_0x124df6['settings']['spritemap']['music']['end']-_0x22bf1d,_0x124df6['getCurrentTime']()>=_0x5f160a&&(_0x5f160a=_0x124df6['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x124df6['play'](_0x5f160a,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x22bf1d)):_0x124df6['setCurrentTime'](_0x5f160a)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x5f160a=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x22bf1d=0.1,ig['ua']['mobile']&&(_0x22bf1d=0.115,ig['ua']['android']&&(_0x22bf1d=0.45,_0x5f160a&&(_0x22bf1d=0.3))),_0x124df6=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x124df6=0.05),ig['music']['currentTrack']&&(_0x5f160a=ig['music']['currentTrack']['duration']-_0x22bf1d,ig['music']['currentTrack']['currentTime']>=_0x5f160a&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x124df6,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x22bf1d)):ig['music']['currentTrack']['currentTime']=_0x124df6)));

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
var _0x4f2260=null;
this['browserPrefixes']['forEach'](function(_0x6f94ad){
if(this['getHiddenPropertyName'](_0x6f94ad)in document)return _0x4f2260=_0x6f94ad;

}['bind'](this));
return _0x4f2260;

},'getHiddenPropertyName':function(_0xd8926b){
return _0xd8926b?_0xd8926b+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x38a3e0){
return(_0x38a3e0?_0x38a3e0:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x5ba07c){
return _0x5ba07c?_0x5ba07c+'VisibilityState':'visibilityState';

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

},'systemPaused':function(_0x2f6ca0){
_0x2f6ca0=_0x2f6ca0['composedPath']();
if(this['isPaused']||_0x2f6ca0&&0x2<_0x2f6ca0['length'])return!0x1;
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

},'focus':function(_0x491c0e){
window['focus']&&_0x491c0e&&window['focus']();

},'handleDelayedEvent':function(_0x256b07){
if(!this['hasView']()||'pause'===_0x256b07['type']||'pageHide'===_0x256b07['type']||'blur'===_0x256b07['type']||'focusout'===_0x256b07['type']){
if('blur'===_0x256b07['type']||'focusout'===_0x256b07['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x256b07);

}if('focus'===_0x256b07['type']||'focusin'===_0x256b07['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x256b07);

},'startDelayedEventHandler':function(_0x593a42){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x513edc){
this['handleDelayedEvent'](_0x513edc);

}['bind'](this,_0x593a42),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x593a42):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x2a2833){
this['handleDelayedEvent'](_0x2a2833);

}['bind'](this,_0x593a42),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x593a42):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x264b48){
this['handleDelayedEvent'](_0x264b48);

}['bind'](this,_0x593a42),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x593a42);

},'onChange':function(_0x3da19b){
this['startDelayedEventHandler'](_0x3da19b);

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

},'addEvent':function(_0x25b35d,_0x3ff4f3,_0x608214,_0x450674){
if(this['JQUERYAVAILABLE'])_0x25b35d['on'](_0x3ff4f3,_0x608214);
else _0x25b35d['addEventListener'](_0x3ff4f3,_0x608214,_0x450674);

},'create':function(_0x5ec462){
return this['JQUERYAVAILABLE']?$('<'+_0x5ec462+'>'):ig['$new'](_0x5ec462);

},'getElementByClass':function(_0x1f94c8){
return this['JQUERYAVAILABLE']?$('.'+_0x1f94c8):document['getElementsByClassName'](_0x1f94c8);

},'getElementById':function(_0x446d0d){
return this['JQUERYAVAILABLE']?0x0<$(_0x446d0d)['length']?$(_0x446d0d):null:ig['$'](_0x446d0d);

},'appendChild':function(_0x47ff83,_0x19fed2){
this['JQUERYAVAILABLE']?_0x47ff83['append'](_0x19fed2):_0x47ff83['appendChild'](_0x19fed2);

},'appendToBody':function(_0x228b03){
this['JQUERYAVAILABLE']?$('body')['append'](_0x228b03):document['body']['appendChild'](_0x228b03);

},'resize':function(_0x3f7146,_0x5bae52,_0x6fa20){
if(this['JQUERYAVAILABLE'])_0x3f7146['width'](_0x5bae52['toFixed'](0x2)),_0x3f7146['height'](_0x6fa20['toFixed'](0x2));
else{
var _0x4e4a3d=_0x3f7146['style']['visibility'];
_0x5bae52='width:'+_0x5bae52['toFixed'](0x2)+'px;
\x20height:'+_0x6fa20['toFixed'](0x2)+'px;
';
this['attr'](_0x3f7146,'style',_0x5bae52);
_0x3f7146['style']['visibility']=_0x4e4a3d;

}
},'resizeOffsetLeft':function(_0x4df0d6,_0x3bd898,_0xb24795,_0x4a9a27){
if(this['JQUERYAVAILABLE'])_0x4df0d6['width'](_0x3bd898['toFixed'](0x2)),_0x4df0d6['height'](_0xb24795['toFixed'](0x2)),_0x4df0d6['css']('left',_0x4a9a27);
else{
var _0x200a2d=_0x4df0d6['style']['visibility'];
_0x3bd898='width:'+_0x3bd898['toFixed'](0x2)+'px;
\x20height:'+_0xb24795['toFixed'](0x2)+'px;
\x20left:\x20'+_0x4a9a27['toFixed'](0x2)+'px;
';
this['attr'](_0x4df0d6,'style',_0x3bd898);
_0x4df0d6['style']['visibility']=_0x200a2d;

}
},'resizeOffset':function(_0x4caf2e,_0x39bd83,_0x3cbb66,_0x1d1c01,_0x27ddd9){
if(this['JQUERYAVAILABLE'])_0x4caf2e['width'](_0x39bd83['toFixed'](0x2)),_0x4caf2e['height'](_0x3cbb66['toFixed'](0x2)),_0x4caf2e['css']('left',_0x1d1c01),_0x4caf2e['css']('top',_0x27ddd9);
else{
var _0x16a170=_0x4caf2e['style']['visibility'];
_0x39bd83='width:'+_0x39bd83['toFixed'](0x2)+'px;
\x20height:'+_0x3cbb66['toFixed'](0x2)+'px;
\x20left:\x20'+_0x1d1c01['toFixed'](0x2)+'px;
\x20top:\x20'+_0x27ddd9['toFixed'](0x2)+'px;
';
this['attr'](_0x4caf2e,'style',_0x39bd83);
_0x4caf2e['style']['visibility']=_0x16a170;

}
},'css':function(_0x28c879,_0x4b9f2c){
if(this['JQUERYAVAILABLE'])_0x28c879['css'](_0x4b9f2c);
else{
var _0x364eb2='',_0x1bc833;
for(_0x1bc833 in _0x4b9f2c)_0x364eb2+=_0x1bc833+':'+_0x4b9f2c[_0x1bc833]+';
';
this['attr'](_0x28c879,'style',_0x364eb2);

}
},'getOffsets':function(_0x3e4822){
return this['JQUERYAVAILABLE']?(_0x3e4822=_0x3e4822['offset'](),{
'left':_0x3e4822['left'],'top':_0x3e4822['top']
}):{
'left':_0x3e4822['offsetLeft'],'top':_0x3e4822['offsetTop']
};

},'attr':function(_0x109a08,_0x191cba,_0x2dc317){
if('undefined'===typeof _0x2dc317)return this['JQUERYAVAILABLE']?_0x109a08['attr'](_0x191cba):_0x109a08['getAttribute'](_0x191cba);
this['JQUERYAVAILABLE']?_0x109a08['attr'](_0x191cba,_0x2dc317):_0x109a08['setAttribute'](_0x191cba,_0x2dc317);

},'show':function(_0x2cb86d){
_0x2cb86d&&'undefined'!==typeof _0x2cb86d&&(this['JQUERYAVAILABLE']?(_0x2cb86d['show'](),_0x2cb86d['css']('visibility','visible')):_0x2cb86d&&(_0x2cb86d['style']?_0x2cb86d['style']['visibility']='visible':_0x2cb86d[0x0]&&(_0x2cb86d[0x0]['style']['visibility']='visible')));

},'hide':function(_0x305b8c){
_0x305b8c&&'undefined'!==typeof _0x305b8c&&(this['JQUERYAVAILABLE']?(_0x305b8c['hide'](),_0x305b8c['css']('visibility','hidden')):_0x305b8c&&(_0x305b8c['style']?_0x305b8c['style']['visibility']='hidden':_0x305b8c[0x0]&&(_0x305b8c[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0xda5e37){
for(var _0x3288cb=window['location']['search']['substring'](0x1)['split']('&'),_0x3c72f6=0x0;
_0x3c72f6<_0x3288cb['length'];
_0x3c72f6++){
var _0x3e47cd=_0x3288cb[_0x3c72f6]['split']('=');
if(decodeURIComponent(_0x3e47cd[0x0])==_0xda5e37)return decodeURIComponent(_0x3e47cd[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x41a234=this['getQueryVariable']('device');
if(_0x41a234)switch(_0x41a234){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x32e348=this['getQueryVariable']('force-rotate');
if(_0x32e348)switch(_0x32e348){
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
Vector2=function(_0x393c9b,_0x3a7aa8){
this['x']=_0x393c9b||0x0;
this['y']=_0x3a7aa8||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x10e6cd){
typeof _0x10e6cd===this['valType']&&(this['y']=_0x10e6cd);
return this['y'];

},'col':function(_0x194686){
typeof _0x194686===this['valType']&&(this['x']=_0x194686);
return this['x'];

},'add':function(_0x1f1c36){
_0x1f1c36 instanceof Vector2?(this['x']+=_0x1f1c36['x'],this['y']+=_0x1f1c36['y']):(this['x']+=_0x1f1c36,this['y']+=_0x1f1c36);
return this;

},'sub':function(_0x14029c){
_0x14029c instanceof Vector2?(this['x']-=_0x14029c['x'],this['y']-=_0x14029c['y']):(this['x']-=_0x14029c,this['y']-=_0x14029c);
return this;

},'mul':function(_0x6a67cd){
_0x6a67cd instanceof Vector2?(this['x']*=_0x6a67cd['x'],this['y']*=_0x6a67cd['y']):(this['x']*=_0x6a67cd,this['y']*=_0x6a67cd);
return this;

},'div':function(_0x4ff476){
_0x4ff476 instanceof Vector2?(0x0!=_0x4ff476['x']&&(this['x']/=_0x4ff476['x']),0x0!=_0x4ff476['y']&&(this['y']/=_0x4ff476['y'])):0x0!=_0x4ff476&&(this['x']/=_0x4ff476,this['y']/=_0x4ff476);
return this;

},'equals':function(_0x30f95c){
return this['x']==_0x30f95c['x']&&this['y']==_0x30f95c['y'];

},'dot':function(_0x1c6ed3){
return this['x']*_0x1c6ed3['x']+this['y']*_0x1c6ed3['y'];

},'cross':function(_0x145626){
return this['x']*_0x145626['y']-this['y']*_0x145626['x'];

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

},'angleTo':function(_0x44a818){
return Math['acos'](this['dot'](_0x44a818)/(this['length']()*_0x44a818['length']()));

},'toArray':function(_0x1934d8){
return[this['x'],this['y']]['slice'](0x0,_0x1934d8||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x35fa43,_0x4bb0f4){
this['x']=_0x35fa43;
this['y']=_0x4bb0f4;
return this;

},'unit':function(){
var _0xbfda6=this['length']();
if(0x0<_0xbfda6)return new Vector2(this['x']/_0xbfda6,this['y']/_0xbfda6);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x3e6e21=this['x'];
this['x']=-this['y'];
this['y']=_0x3e6e21;
return this;

},'turnLeft':function(){
var _0x2a4352=this['x'];
this['x']=this['y'];
this['y']=-_0x2a4352;
return this;

},'rotate':function(_0xcf2e50){
var _0xfc3170=this['clone']();
this['x']=_0xfc3170['x']*Math['cos'](_0xcf2e50)-_0xfc3170['y']*Math['sin'](_0xcf2e50);
this['y']=_0xfc3170['x']*Math['sin'](_0xcf2e50)+_0xfc3170['y']*Math['cos'](_0xcf2e50);
return this;

}
};
Vector2['negative']=function(_0x24064e){
return new Vector2(-_0x24064e['x'],-_0x24064e['y']);

};
Vector2['add']=function(_0x5db075,_0x256cc6){
return _0x256cc6 instanceof Vector2?new Vector2(_0x5db075['x']+_0x256cc6['x'],_0x5db075['y']+_0x256cc6['y']):new Vector2(_0x5db075['x']+v,_0x5db075['y']+v);

};
Vector2['subtract']=function(_0x4cf9f8,_0x3da2ed){
return _0x3da2ed instanceof Vector2?new Vector2(_0x4cf9f8['x']-_0x3da2ed['x'],_0x4cf9f8['y']-_0x3da2ed['y']):new Vector2(_0x4cf9f8['x']-v,_0x4cf9f8['y']-v);

};
Vector2['multiply']=function(_0x1d9d3a,_0x4f70fd){
return _0x4f70fd instanceof Vector2?new Vector2(_0x1d9d3a['x']*_0x4f70fd['x'],_0x1d9d3a['y']*_0x4f70fd['y']):new Vector2(_0x1d9d3a['x']*v,_0x1d9d3a['y']*v);

};
Vector2['divide']=function(_0x43a914,_0x304ca6){
return _0x304ca6 instanceof Vector2?new Vector2(_0x43a914['x']/_0x304ca6['x'],_0x43a914['y']/_0x304ca6['y']):new Vector2(_0x43a914['x']/v,_0x43a914['y']/v);

};
Vector2['equals']=function(_0x55bb93,_0x34f8fb){
return _0x55bb93['x']==_0x34f8fb['x']&&_0x55bb93['y']==_0x34f8fb['y'];

};
Vector2['dot']=function(_0x307432,_0xea1789){
return _0x307432['x']*_0xea1789['x']+_0x307432['y']*_0xea1789['y'];

};
Vector2['cross']=function(_0x28249b,_0x6e26b3){
return _0x28249b['x']*_0x6e26b3['y']-_0x28249b['y']*_0x6e26b3['x'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x1,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x500,0x2d0)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x500,0x2d0)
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
},'init':function(_0x29a061){
this['domHandler']=_0x29a061;
if('undefined'===typeof _0x29a061)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'getMultiplier':function(){
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x4ffdff=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x4ffdff=_0x4ffdff['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
return _0x4ffdff;

}
}else if(!this['enableStretchToFitOnDesktopFlag'])return _0x4ffdff=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x4ffdff=_0x4ffdff['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),_0x4ffdff;
return 0x1;

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x5b566b=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x5b566b['x'],this['mobile']['actualSize']['y']/_0x5b566b['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x432889=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x432889=_0x432889['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x5b566b['x']*_0x432889;
this['mobile']['actualSize']['y']=_0x5b566b['y']*_0x432889;
this['scaleRatioMultiplier']['x']=_0x432889;
this['scaleRatioMultiplier']['y']=_0x432889;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x5b566b=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x5b566b['x'],this['desktop']['actualSize']['y']/_0x5b566b['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x432889=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x432889=_0x432889['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x5b566b['x']*_0x432889,this['desktop']['actualSize']['y']=_0x5b566b['y']*_0x432889,this['scaleRatioMultiplier']['x']=_0x432889,this['scaleRatioMultiplier']['y']=_0x432889);

},'resizeLayers':function(){
for(var _0x348298=0x0;
_0x348298<this['coreDivsToResize']['length'];
_0x348298++){
var _0x2a0e9c=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x348298]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x29a3b6=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x312818=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x29a3b6&&(_0x29a3b6=0x0);
0x0>_0x312818&&(_0x312818=0x0);
ig['domHandler']['resizeOffset'](_0x2a0e9c,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x29a3b6,_0x312818);
var _0x23f4d2=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x2a0e9c,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x23f4d2=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x29a3b6=Math['min'](_0x23f4d2['x'],_0x23f4d2['y']),_0x23f4d2=this['mobile']['actualResolution']['y']*_0x29a3b6,_0x2094d6=this['mobile']['actualResolution']['x']*_0x29a3b6,_0x29a3b6=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x23f4d2/0x2),_0x312818=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x2094d6/0x2);
0x0>_0x29a3b6&&(_0x29a3b6=0x0);
0x0>_0x312818&&(_0x312818=0x0);
ig['domHandler']['resizeOffset'](_0x2a0e9c,Math['floor'](_0x23f4d2),Math['floor'](_0x2094d6),_0x29a3b6,_0x312818);

}
}else ig['domHandler']['resize'](_0x2a0e9c,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x2a0e9c,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x29a3b6=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x312818=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x29a3b6&&(_0x29a3b6=0x0),0x0>_0x312818&&(_0x312818=0x0),ig['domHandler']['resizeOffset'](_0x2a0e9c,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x29a3b6,_0x312818));

}for(var _0x363eb4 in this['adsToResize'])_0x348298=ig['domHandler']['getElementById']('#'+_0x363eb4),_0x2a0e9c=ig['domHandler']['getElementById']('#'+_0x363eb4+'-Box'),_0x23f4d2=(window['innerWidth']-this['adsToResize'][_0x363eb4]['box-width'])/0x2+'px',_0x29a3b6=(window['innerHeight']-this['adsToResize'][_0x363eb4]['box-height'])/0x2+'px',_0x348298&&ig['domHandler']['css'](_0x348298,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x2a0e9c&&ig['domHandler']['css'](_0x2a0e9c,{
'left':_0x23f4d2,'top':_0x29a3b6
});
_0x348298=ig['domHandler']['getElementById']('#canvas');
_0x2a0e9c=ig['domHandler']['getOffsets'](_0x348298);
_0x348298=_0x2a0e9c['left'];
_0x2a0e9c=_0x2a0e9c['top'];
_0x23f4d2=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x363eb4 in this['dynamicClickableEntityDivs']){
_0x29a3b6=ig['domHandler']['getElementById']('#'+_0x363eb4);
if(ig['ua']['mobile']){
var _0x2094d6=this['dynamicClickableEntityDivs'][_0x363eb4]['entity_pos_x'],_0x26ea3a=this['dynamicClickableEntityDivs'][_0x363eb4]['entity_pos_y'],_0x2067ad=this['dynamicClickableEntityDivs'][_0x363eb4]['width'],_0x312818=this['dynamicClickableEntityDivs'][_0x363eb4]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x2094d6=Math['floor'](_0x348298+_0x2094d6*this['scaleRatioMultiplier']['x'])+'px',_0x26ea3a=Math['floor'](_0x2a0e9c+_0x26ea3a*this['scaleRatioMultiplier']['y'])+'px',_0x2067ad=Math['floor'](_0x2067ad*this['scaleRatioMultiplier']['x'])+'px',_0x312818=Math['floor'](_0x312818*this['scaleRatioMultiplier']['y'])+'px'):(_0x2094d6=Math['floor'](_0x2094d6*this['sizeRatio']['x'])+'px',_0x26ea3a=Math['floor'](_0x26ea3a*this['sizeRatio']['y'])+'px',_0x2067ad=Math['floor'](_0x2067ad*this['sizeRatio']['x'])+'px',_0x312818=Math['floor'](_0x312818*this['sizeRatio']['y'])+'px');

}else _0x2094d6=this['dynamicClickableEntityDivs'][_0x363eb4]['entity_pos_x'],_0x26ea3a=this['dynamicClickableEntityDivs'][_0x363eb4]['entity_pos_y'],_0x2067ad=this['dynamicClickableEntityDivs'][_0x363eb4]['width'],_0x312818=this['dynamicClickableEntityDivs'][_0x363eb4]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x2094d6=Math['floor'](_0x2094d6*this['sizeRatio']['x'])+'px',_0x26ea3a=Math['floor'](_0x26ea3a*this['sizeRatio']['y'])+'px',_0x2067ad=Math['floor'](_0x2067ad*this['sizeRatio']['x'])+'px',_0x312818=Math['floor'](_0x312818*this['sizeRatio']['y'])+'px'):(_0x2094d6=Math['floor'](_0x348298+_0x2094d6*this['scaleRatioMultiplier']['x'])+'px',_0x26ea3a=Math['floor'](_0x2a0e9c+_0x26ea3a*this['scaleRatioMultiplier']['y'])+'px',_0x2067ad=Math['floor'](_0x2067ad*this['scaleRatioMultiplier']['x'])+'px',_0x312818=Math['floor'](_0x312818*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x29a3b6,{
'float':'left','position':'absolute','left':_0x2094d6,'top':_0x26ea3a,'width':_0x2067ad,'height':_0x312818,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x363eb4]['font-size']&&ig['domHandler']['css'](_0x29a3b6,{
'font-size':this['dynamicClickableEntityDivs'][_0x363eb4]['font-size']*_0x23f4d2+'px'
});

}
},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x14c643=!0x1,_0x14c643=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x2f4071=this['domHandler']['getElementById']('#orientate'),_0x274b74=this['domHandler']['getElementById']('#game');
_0x14c643?(this['domHandler']['show'](_0x2f4071),this['domHandler']['hide'](_0x274b74),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x274b74),this['domHandler']['hide'](_0x2f4071),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x37d4b6 in this['adsToResize']){
var _0x31656a=ig['domHandler']['getElementById']('#'+_0x37d4b6),_0x119d9f=ig['domHandler']['getElementById']('#'+_0x37d4b6+'-Box'),_0x50d28b=(window['innerWidth']-this['adsToResize'][_0x37d4b6]['box-width'])/0x2+'px',_0x5bb215=(window['innerHeight']-this['adsToResize'][_0x37d4b6]['box-height'])/0x2+'px';
_0x31656a&&ig['domHandler']['css'](_0x31656a,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x119d9f&&ig['domHandler']['css'](_0x119d9f,{
'left':_0x50d28b,'top':_0x5bb215
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x435b41){
_0x435b41['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x3c5bf4){
_0x3c5bf4['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x5a4583){
_0x5a4583['preventDefault']();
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
document['ontouchmove']=function(_0x9add57){
window['scrollTo'](0x0,0x1);
_0x9add57['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x582d6b=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x449a10='ontouchstart'in document['documentElement'];
if(_0x582d6b&&_0x449a10){
var _0x5bebe6=_0x582d6b=!0x1,_0x4175b2=0x0,_0x54e00b=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x582d6b=!0x0);

}catch(_0x323965){

}try{
if(_0x582d6b)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x514e42){

}_0x582d6b=document['head']||document['body'];
_0x449a10=document['createElement']('style');
_0x449a10['type']='text/css';
_0x449a10['styleSheet']?_0x449a10['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x449a10['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x582d6b['appendChild'](_0x449a10);
try{
addEventListener('test',null,{
get 'passive'(){
_0x5bebe6=!0x0;

}
});

}catch(_0xd1e20d){

}document['addEventListener']('touchstart',function(_0xdf0e2d){
0x1===_0xdf0e2d['touches']['length']&&(_0x4175b2=_0xdf0e2d['touches'][0x0]['clientY'],_0x54e00b=0x0===window['pageYOffset']);

},!!_0x5bebe6&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x2be581){
var _0x31d60d;
if(_0x31d60d=_0x54e00b){
_0x54e00b=!0x1;
_0x31d60d=_0x2be581['touches'][0x0]['clientY'];
var _0x6d06a=_0x31d60d-_0x4175b2;
_0x31d60d=(_0x4175b2=_0x31d60d,0x0<_0x6d06a);

}if(_0x31d60d)return _0x2be581['preventDefault']();

},!!_0x5bebe6&&{
'passive':!0x1
});

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bgImage':new ig['Image']('media/graphics/game/backgrounds/mainbg.png'),'titleImage':new ig['Image']('media/graphics/game/backgrounds/maintitle.png'),'loadingTextAlpha':0x1,'init':function(_0x1d8a3b,_0x1a3e5f){
this['parent'](_0x1d8a3b,_0x1a3e5f);
this['setupCustomAnimation']();
ig['ua']['mobile']&&_SETTINGS['Ad']['Mobile']['Preroll']['Enabled']&&MobileAdInGamePreroll['Initialize']();
ig['system']['context']['font']='18px\x20mainfont,\x20Helvetica,\x20Verdana';
ig['system']['context']['fillText']('',0x0,0x0);
ig['sizeHandler']['reorient']();

},'end':function(){
this['loadingTextAlpha']=0x1;
this['draw']();
this['parent']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}['bind'](this)):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0x5905bc){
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
\x20font-family:\x20grobold;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>';
(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x587161){
console['log'](_0x587161);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['desktopCoverDIV']['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x5905bc&&_0x5905bc();

}['bind'](this));

}
},'setupCustomAnimation':function(){
ig['loadingScreen']=this;
ig['loadingScreen']['animationTimer']=window['setInterval']('ig.loadingScreen.animate()',0x64);

},'animate':function(){
var _0x1299f7=Date['now']()/0x3e8%0x1;
0.5<_0x1299f7&&(_0x1299f7=0x1-_0x1299f7);
this['loadingTextAlpha']=0x1-0x2*_0x1299f7;

},'draw':function(){
if(this['bgImage']['loaded']&&this['titleImage']['loaded']){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
var _0x146e44=ig['system']['context'];
_0x146e44['save']();
_0x146e44['fillStyle']='#000000';
_0x146e44['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x1e640c=0x0;
this['bgImage']['width']<ig['system']['width']?_0x146e44['scale'](ig['system']['width']/this['bgImage']['width'],0x1):this['bgImage']['width']>ig['system']['width']&&(_0x1e640c=-(this['bgImage']['width']-ig['system']['width'])/0x2);
this['bgImage']['draw'](_0x1e640c,0x0);
_0x146e44['restore']();
this['titleImage']['draw'](0x0,0x12);
w0=0x12c;
h0=0x16;
x0=(ig['system']['width']-w0)/0x2;
y0=0.6*ig['system']['height'];
ig['system']['context']['save']();
_0x146e44['translate'](x0+w0/0x2,y0);
_0x146e44['fillStyle']='#000000';
_0x146e44['strokeStyle']='#000000';
_0x146e44['lineWidth']=0x0;
_0x146e44['fillRect'](-w0/0x2,0x0,w0,h0);
_0x146e44['strokeRect'](-w0/0x2,0x0,w0,h0);
_0x1e640c=this['_drawStatus']*w0;
_0x146e44['fillStyle']='#A5DE3E';
_0x146e44['strokeStyle']='#A5DE3E';
_0x146e44['lineWidth']=0x0;
_0x146e44['fillRect'](-w0/0x2,0x0,_0x1e640c,h0/0x2);
_0x146e44['strokeRect'](-w0/0x2,0x0,_0x1e640c,h0/0x2);
_0x146e44['fillStyle']='#67BD51';
_0x146e44['strokeStyle']='#67BD51';
_0x146e44['lineWidth']=0x0;
_0x146e44['fillRect'](-w0/0x2,h0/0x2,_0x1e640c,h0/0x2);
_0x146e44['strokeRect'](-w0/0x2,h0/0x2,_0x1e640c,h0/0x2);
ig['system']['context']['font']='48px\x20NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif';
var _0x2274ee=_STRINGS['Loading']['Loading'],_0x2274ee=_0x2274ee['split']('')['join'](String['fromCharCode'](0x200a)),_0x1e640c=ig['system']['context']['measureText']('m')['width'],_0x146e44=h0+_0x1e640c+0x4*_0x1e640c/0xa+0xa;
ig['system']['context']['lineWidth']=0x1;
ig['system']['context']['strokeStyle']='rgba(0,0,0,0)';
ig['system']['context']['globalAlpha']=this['loadingTextAlpha'];
ig['system']['context']['textAlign']='center';
ig['system']['context']['translate'](-0x5,_0x146e44);
_0x146e44=ig['system']['context'];
this['loadTextLinGrad']=_0x146e44['createLinearGradient'](0x0,-_0x1e640c,0x0,0x0);
this['loadTextLinGrad']['addColorStop'](0x0,'#50f1eb');
this['loadTextLinGrad']['addColorStop'](0x1,'#31928f');
ig['system']['context']['fillStyle']=this['loadTextLinGrad'];
ig['system']['context']['fillText'](_0x2274ee,0x0,0x0);
ig['system']['context']['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x507610){
for(var _0x2763c9=0x0;
_0x2763c9<this['length'];
++_0x2763c9)if(this[_0x2763c9]===_0x507610)return _0x2763c9;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x5ca60f=[],_0x2e7947=0x0;
_0x2e7947<this['tweens']['length'];
_0x2e7947++)this['tweens'][_0x2e7947]['update'](),this['tweens'][_0x2e7947]['complete']||_0x5ca60f['push'](this['tweens'][_0x2e7947]);
this['tweens']=_0x5ca60f;

}
};
ig['Entity']['prototype']['tween']=function(_0x54eea3,_0x4022d5,_0xed986a){
_0x54eea3=new ig['Tween'](this,_0x54eea3,_0x4022d5,_0xed986a);
this['tweens']['push'](_0x54eea3);
return _0x54eea3;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x448e54=0x0;
_0x448e54<this['tweens']['length'];
_0x448e54++)this['tweens'][_0x448e54]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0xf04212=0x0;
_0xf04212<this['tweens']['length'];
_0xf04212++)this['tweens'][_0xf04212]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x4a65f1){
for(var _0x51cd88=0x0;
_0x51cd88<this['tweens']['length'];
_0x51cd88++)this['tweens'][_0x51cd88]['stop'](_0x4a65f1);

};
ig['Tween']=function(_0x401d42,_0x10a28f,_0x29f492,_0x1925e0){
var _0x56591f={

},_0x54220c={

},_0x189e0c={

},_0x741921=0x0,_0x77f9e9=!0x1,_0x5060ea=!0x1,_0x38e0bf=!0x1;
this['duration']=_0x29f492;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x1925e0);
this['loopNum']=this['loopCount'];
this['chain']=function(_0xb23f09){
_0x38e0bf=_0xb23f09;

};
this['initEnd']=function(_0x3c1007,_0x52321f,_0x12ce11){
if('object'!==typeof _0x52321f[_0x3c1007])_0x12ce11[_0x3c1007]=_0x52321f[_0x3c1007];
else for(subprop in _0x52321f[_0x3c1007])_0x12ce11[_0x3c1007]||(_0x12ce11[_0x3c1007]={

}),this['initEnd'](subprop,_0x52321f[_0x3c1007],_0x12ce11[_0x3c1007]);

};
this['initStart']=function(_0x3301dd,_0x3e462b,_0x4b2e1b,_0xbccf2c){
if('object'!==typeof _0x4b2e1b[_0x3301dd])'undefined'!==typeof _0x3e462b[_0x3301dd]&&(_0xbccf2c[_0x3301dd]=_0x4b2e1b[_0x3301dd]);
else for(subprop in _0x4b2e1b[_0x3301dd])_0xbccf2c[_0x3301dd]||(_0xbccf2c[_0x3301dd]={

}),'undefined'!==typeof _0x3e462b[_0x3301dd]&&this['initStart'](subprop,_0x3e462b[_0x3301dd],_0x4b2e1b[_0x3301dd],_0xbccf2c[_0x3301dd]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x741921=0x0;
-0x1==_0x401d42['tweens']['indexOf'](this)&&_0x401d42['tweens']['push'](this);
_0x5060ea=!0x0;
_0x77f9e9=new ig['Timer']();
for(var _0x37bfee in _0x10a28f)this['initEnd'](_0x37bfee,_0x10a28f,_0x54220c);
for(_0x37bfee in _0x54220c)this['initStart'](_0x37bfee,_0x54220c,_0x401d42,_0x56591f),this['initDelta'](_0x37bfee,_0x189e0c,_0x401d42,_0x54220c);

};
this['initDelta']=function(_0xd7c838,_0x8b33a2,_0x3e04b1,_0x1ec825){
if('object'!==typeof _0x1ec825[_0xd7c838])_0x8b33a2[_0xd7c838]=_0x1ec825[_0xd7c838]-_0x3e04b1[_0xd7c838];
else for(subprop in _0x1ec825[_0xd7c838])_0x8b33a2[_0xd7c838]||(_0x8b33a2[_0xd7c838]={

}),this['initDelta'](subprop,_0x8b33a2[_0xd7c838],_0x3e04b1[_0xd7c838],_0x1ec825[_0xd7c838]);

};
this['propUpdate']=function(_0x27ba7c,_0x26c0d7,_0x20a996,_0x283005,_0x12b06f){
if('object'!==typeof _0x20a996[_0x27ba7c])_0x26c0d7[_0x27ba7c]='undefined'!=typeof _0x20a996[_0x27ba7c]?_0x20a996[_0x27ba7c]+_0x283005[_0x27ba7c]*_0x12b06f:_0x26c0d7[_0x27ba7c];
else for(subprop in _0x20a996[_0x27ba7c])this['propUpdate'](subprop,_0x26c0d7[_0x27ba7c],_0x20a996[_0x27ba7c],_0x283005[_0x27ba7c],_0x12b06f);

};
this['propSet']=function(_0x364f8b,_0x1b8405,_0x471a34){
if('object'!==typeof _0x1b8405[_0x364f8b])_0x471a34[_0x364f8b]=_0x1b8405[_0x364f8b];
else for(subprop in _0x1b8405[_0x364f8b])_0x471a34[_0x364f8b]||(_0x471a34[_0x364f8b]={

}),this['propSet'](subprop,_0x1b8405[_0x364f8b],_0x471a34[_0x364f8b]);

};
this['update']=function(){
if(!_0x5060ea)return!0x1;
if(this['delay']){
if(_0x77f9e9['delta']()<this['delay'])return;
this['delay']=0x0;
_0x77f9e9['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x47d8bb=(_0x77f9e9['delta']()+_0x741921)/this['duration'],_0x47d8bb=0x1<_0x47d8bb?0x1:_0x47d8bb,_0x32e520=this['easing'](_0x47d8bb);
for(property in _0x189e0c)this['propUpdate'](property,_0x401d42,_0x56591f,_0x189e0c,_0x32e520);
if(0x1<=_0x47d8bb){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x38e0bf&&_0x38e0bf['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x56591f)this['propSet'](property,_0x56591f,_0x401d42);
_0x741921=0x0;
_0x77f9e9['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x47d8bb={

};
_0x32e520={

};
ig['merge'](_0x47d8bb,_0x54220c);
ig['merge'](_0x32e520,_0x56591f);
ig['merge'](_0x56591f,_0x47d8bb);
ig['merge'](_0x54220c,_0x32e520);
for(property in _0x54220c)this['initDelta'](property,_0x189e0c,_0x401d42,_0x54220c);
_0x741921=0x0;
_0x77f9e9['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x741921+=_0x77f9e9['delta']();

};
this['resume']=function(){
this['paused']=!0x1;
_0x77f9e9['reset']();

};
this['stop']=function(_0x1c058e){
_0x1c058e&&(this['loop']=this['complete']=this['paused']=!0x1,_0x741921+=_0x29f492,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x2b5b9e){
return _0x2b5b9e;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x5de05e){
return _0x5de05e*_0x5de05e;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0xf09a63){
return-_0xf09a63*(_0xf09a63-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x301c4d){
return 0x1>(_0x301c4d*=0x2)?0.5*_0x301c4d*_0x301c4d:-0.5*(--_0x301c4d*(_0x301c4d-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x222406){
return _0x222406*_0x222406*_0x222406;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x5b426b){
return--_0x5b426b*_0x5b426b*_0x5b426b+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x2a1f){
return 0x1>(_0x2a1f*=0x2)?0.5*_0x2a1f*_0x2a1f*_0x2a1f:0.5*((_0x2a1f-=0x2)*_0x2a1f*_0x2a1f+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x11fc7c){
return _0x11fc7c*_0x11fc7c*_0x11fc7c*_0x11fc7c;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x233d83){
return-(--_0x233d83*_0x233d83*_0x233d83*_0x233d83-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x134c0d){
return 0x1>(_0x134c0d*=0x2)?0.5*_0x134c0d*_0x134c0d*_0x134c0d*_0x134c0d:-0.5*((_0x134c0d-=0x2)*_0x134c0d*_0x134c0d*_0x134c0d-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x4ea453){
return _0x4ea453*_0x4ea453*_0x4ea453*_0x4ea453*_0x4ea453;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x134be0){
return(_0x134be0-=0x1)*_0x134be0*_0x134be0*_0x134be0*_0x134be0+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x870d6b){
return 0x1>(_0x870d6b*=0x2)?0.5*_0x870d6b*_0x870d6b*_0x870d6b*_0x870d6b*_0x870d6b:0.5*((_0x870d6b-=0x2)*_0x870d6b*_0x870d6b*_0x870d6b*_0x870d6b+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x3046a4){
return-Math['cos'](_0x3046a4*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x1c0144){
return Math['sin'](_0x1c0144*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0xa89536){
return-0.5*(Math['cos'](Math['PI']*_0xa89536)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x5923db){
return 0x0==_0x5923db?0x0:Math['pow'](0x2,0xa*(_0x5923db-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x164b6c){
return 0x1==_0x164b6c?0x1:-Math['pow'](0x2,-0xa*_0x164b6c)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x13a71f){
return 0x0==_0x13a71f?0x0:0x1==_0x13a71f?0x1:0x1>(_0x13a71f*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x13a71f-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x13a71f-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x780e53){
return-(Math['sqrt'](0x1-_0x780e53*_0x780e53)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x17d467){
return Math['sqrt'](0x1- --_0x17d467*_0x17d467);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x56452d){
return 0x1>(_0x56452d/=0.5)?-0.5*(Math['sqrt'](0x1-_0x56452d*_0x56452d)-0x1):0.5*(Math['sqrt'](0x1-(_0x56452d-=0x2)*_0x56452d)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x3aada2){
var _0x208414,_0x5c4d03=0.1,_0x5c7a56=0.4;
if(0x0==_0x3aada2)return 0x0;
if(0x1==_0x3aada2)return 0x1;
_0x5c7a56||(_0x5c7a56=0.3);
!_0x5c4d03||0x1>_0x5c4d03?(_0x5c4d03=0x1,_0x208414=_0x5c7a56/0x4):_0x208414=_0x5c7a56/(0x2*Math['PI'])*Math['asin'](0x1/_0x5c4d03);
return-(_0x5c4d03*Math['pow'](0x2,0xa*(_0x3aada2-=0x1))*Math['sin'](0x2*(_0x3aada2-_0x208414)*Math['PI']/_0x5c7a56));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x178bed){
var _0x44fdfe,_0x1cf93d=0.1,_0x554065=0.4;
if(0x0==_0x178bed)return 0x0;
if(0x1==_0x178bed)return 0x1;
_0x554065||(_0x554065=0.3);
!_0x1cf93d||0x1>_0x1cf93d?(_0x1cf93d=0x1,_0x44fdfe=_0x554065/0x4):_0x44fdfe=_0x554065/(0x2*Math['PI'])*Math['asin'](0x1/_0x1cf93d);
return _0x1cf93d*Math['pow'](0x2,-0xa*_0x178bed)*Math['sin'](0x2*(_0x178bed-_0x44fdfe)*Math['PI']/_0x554065)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x5eec1f){
var _0x1e7926,_0x351019=0.1,_0x4685b4=0.4;
if(0x0==_0x5eec1f)return 0x0;
if(0x1==_0x5eec1f)return 0x1;
_0x4685b4||(_0x4685b4=0.3);
!_0x351019||0x1>_0x351019?(_0x351019=0x1,_0x1e7926=_0x4685b4/0x4):_0x1e7926=_0x4685b4/(0x2*Math['PI'])*Math['asin'](0x1/_0x351019);
return 0x1>(_0x5eec1f*=0x2)?-0.5*_0x351019*Math['pow'](0x2,0xa*(_0x5eec1f-=0x1))*Math['sin'](0x2*(_0x5eec1f-_0x1e7926)*Math['PI']/_0x4685b4):0.5*_0x351019*Math['pow'](0x2,-0xa*(_0x5eec1f-=0x1))*Math['sin'](0x2*(_0x5eec1f-_0x1e7926)*Math['PI']/_0x4685b4)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x5ba730){
return _0x5ba730*_0x5ba730*(2.70158*_0x5ba730-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x1462b0){
return(_0x1462b0-=0x1)*_0x1462b0*(2.70158*_0x1462b0+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x45609c){
return 0x1>(_0x45609c*=0x2)?0.5*_0x45609c*_0x45609c*(3.5949095*_0x45609c-2.5949095):0.5*((_0x45609c-=0x2)*_0x45609c*(3.5949095*_0x45609c+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x2f4800){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x2f4800);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x49f3ae){
return(_0x49f3ae/=0x1)<0x1/2.75?7.5625*_0x49f3ae*_0x49f3ae:_0x49f3ae<0x2/2.75?7.5625*(_0x49f3ae-=1.5/2.75)*_0x49f3ae+0.75:_0x49f3ae<2.5/2.75?7.5625*(_0x49f3ae-=2.25/2.75)*_0x49f3ae+0.9375:7.5625*(_0x49f3ae-=2.625/2.75)*_0x49f3ae+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x1906fc){
return 0.5>_0x1906fc?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x1906fc):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x1906fc-0x1)+0.5;

};

});
ig['baked']=!0x0;
ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x1eb4c0=getQueryVariable('webview');
if(_0x1eb4c0)switch(_0x1eb4c0){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x1eb4c0=getQueryVariable('debug'))switch(_0x1eb4c0){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.jukebox')['defines'](function(){
ig['Jukebox']=ig['Class']['extend']({
'init':function(){
this['player']=new jukebox['Player']({
'resources':['media/audio/music/bgm2.ogg','media/audio/music/bgm2.mp3'],'spritemap':{
'music':{
'start':0.05,'end':16.13,'loop':!0x0
}
}
});

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x20321d,_0x57615c){
this['game']=_0x20321d;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x57615c);

},'loadLevel':function(_0x581c27){
for(key in ig['sizeHandler']['dynamicClickableEntityDivs'])ig['game']['hideOverlay']([key]);
this['currentLevel']=_0x581c27;
this['game']['loadLevel'](this['levels'][_0x581c27]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x11eb21){
this['currentLevel']=_0x11eb21;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x11eb21]);
return!0x0;

},'append':function(_0x4abca9){
newLevels=[];
return'object'===typeof _0x4abca9?(_0x4abca9['constructor']===[]['constructor']?newLevels=_0x4abca9:newLevels[0x0]=_0x4abca9,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x1d822c){
var _0x485ed9=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x1d822c&&(_0x485ed9=i);
return 0x0<=_0x485ed9?this['loadLevel'](_0x485ed9):!0x1;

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

},'isSet':function(_0x4ba623){
return null!==this['get'](_0x4ba623);

},'initUnset':function(_0x429113,_0x4040dc){
null===this['get'](_0x429113)&&this['set'](_0x429113,_0x4040dc);

},'get':function(_0x3af4ed){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x3af4ed));

}catch(_0x49d90f){
return window['localStorage']['getItem'](_0x3af4ed);

}
},'getInt':function(_0x3c3ee7){
return~~this['get'](_0x3c3ee7);

},'getFloat':function(_0x32e416){
return parseFloat(this['get'](_0x32e416));

},'getBool':function(_0x25dd2a){
return!!this['get'](_0x25dd2a);

},'key':function(_0xdc0856){
return this['isCapable']()?window['localStorage']['key'](_0xdc0856):null;

},'set':function(_0x498b5c,_0x1d0823){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x498b5c,JSON['stringify'](_0x1d0823));

}catch(_0x376cc5){
console['log'](_0x376cc5);

}
},'setHighest':function(_0x4204f9,_0x3313a1){
_0x3313a1>this['getFloat'](_0x4204f9)&&this['set'](_0x4204f9,_0x3313a1);

},'remove':function(_0x24f165){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x24f165);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.webaudio-music-player')['defines'](function(){
WebaudioMusicPlayer=ig['Class']['extend']({
'bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'_volume':0x1,'soundList':{

},'init':function(_0x6a91c5){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),this['isSupported']=!0x0;

}catch(_0x15e6a6){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x2d421a){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x6a91c5));
if(!this['isSupported'])return null;
this['webaudio']&&this['initWebAudio'](_0x6a91c5);

},'initWebAudio':function(_0x4d9dcf){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x52fa22='start',_0x1e8071='stop',_0xf073bc=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0xf073bc['start']&&(_0x52fa22='noteOn');
this['webaudio']['compatibility']['start']=_0x52fa22;
'function'!==typeof _0xf073bc['stop']&&(_0x1e8071='noteOff');
this['webaudio']['compatibility']['stop']=_0x1e8071;
for(var _0x54c03c in _0x4d9dcf){
this['soundList'][_0x54c03c]=_0x54c03c;
_0x52fa22=_0x4d9dcf[_0x54c03c]['path'];
_0x4d9dcf=_0x52fa22+'.'+ig['Sound']['FORMAT']['MP3']['ext'];
var _0x17d57b=_0x52fa22+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x17d57b=_0x4d9dcf):(_0x52fa22=navigator['userAgent']['toLowerCase'](),-0x1!=_0x52fa22['indexOf']('safari')&&-0x1>=_0x52fa22['indexOf']('chrome')&&(_0x17d57b=_0x4d9dcf));
var _0x206147=new XMLHttpRequest();
_0x206147['open']('GET',_0x17d57b,!0x0);
_0x206147['responseType']='arraybuffer';
_0x206147['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x206147['response'],function(_0x38b1c4){
this['webaudio']['buffer']=_0x38b1c4;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play']():this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x17d57b+'\x22.');

});

}['bind'](this);
_0x206147['send']();
break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x4f6efd=function(){
var _0x302c6e=webaudio['context'],_0x4b86d3=_0x302c6e['createBuffer'](0x1,0x1,0x5622),_0x46c6d2=_0x302c6e['createBufferSource']();
_0x46c6d2['buffer']=_0x4b86d3;
_0x46c6d2['connect'](_0x302c6e['destination']);
'undefined'===typeof _0x46c6d2['start']?_0x46c6d2['noteOn'](0x0):_0x46c6d2['start'](0x0);
setTimeout(function(){
(_0x46c6d2['playbackState']===_0x46c6d2['PLAYING_STATE']||_0x46c6d2['playbackState']===_0x46c6d2['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x4f6efd,!0x1);

},0x0);

};
window['addEventListener']('touchend',_0x4f6efd,!0x1);

}
},'initHTML5Audio':function(_0x55f6f1){
if(this['useHTML5Audio']&&this['audio']){
var _0xc72768=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0xc72768['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0xc72768['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0xc72768['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0xc72768['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0xc72768['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0xc72768['canPlayType']('audio/x-m4a;
')||_0xc72768['canPlayType']('audio/m4a;
')||_0xc72768['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0xc72768['canPlayType']('audio/x-mp4;
')||_0xc72768['canPlayType']('audio/mp4;
')||_0xc72768['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0xc72768['canPlayType']('audio/webm;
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
for(var _0x361c79 in _0x55f6f1){
this['soundList'][_0x361c79]=_0x361c79;
var _0x377b0a=_0x55f6f1[_0x361c79]['path'],_0xc72768=_0x377b0a+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x377b0a=_0x377b0a+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0xa57ce9=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0xa57ce9=_0xc72768:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0xa57ce9=_0x377b0a);
if(_0xa57ce9){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0xa57ce9=_0x377b0a):(_0x55f6f1=navigator['userAgent']['toLowerCase'](),-0x1!=_0x55f6f1['indexOf']('safari')&&-0x1>=_0x55f6f1['indexOf']('chrome')&&(_0xa57ce9=_0x377b0a));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0xa57ce9;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0xa57ce9;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x1846cd=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play']():this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x1846cd,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x1846cd,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x699a86){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio'])if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
isNaN(_0x699a86)&&(_0x699a86=0x0,this['pausedTime']&&(_0x699a86=this['pausedTime']));
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x699a86,this['webaudio']['buffer']['duration']-_0x699a86),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x699a86));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x699a86);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;
else if(this['audio']){
var _0xf38eac=this['audio'];
if(!this['muteFlag']){
this['bgmPlaying']=!0x0;
isNaN(_0x699a86)&&(_0x699a86=0x0,this['pausedTime']&&(_0x699a86=this['pausedTime']));
var _0x29fa75=this['_duration']-_0x699a86;
this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);
this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x233d73=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x233d73;

}this['play']();

}['bind'](this),0x3e8*_0x29fa75+this['playDelay']);
0x4===_0xf38eac['readyState']||!_0xf38eac['readyState']&&navigator['isCocoonJS']?(_0xf38eac['readyState']=0x4,_0xf38eac['currentTime']=_0x699a86,_0xf38eac['muted']=this['muteFlag']||_0xf38eac['muted'],_0xf38eac['volume']=this['_volume'],setTimeout(function(){
_0xf38eac['play']();

},0x0)):(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null,function(){
var _0x5305a6=function(){
this['play']();
_0xf38eac['removeEventListener']('canplaythrough',_0x5305a6,!0x1);

}['bind'](this);
_0xf38eac['addEventListener']('canplaythrough',_0x5305a6,!0x1);

}());

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x31fbc7=this['audio'];
_0x31fbc7['currentTime']&&(this['pausedTime']=_0x31fbc7['currentTime'],_0x31fbc7['currentTime']=0x0,_0x31fbc7['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x1ba653){
this['isSupported']&&(this['_volume']=_0x1ba653,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(){
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(){
!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x1d02b1,_0x295301){
null===this['get'](_0x1d02b1)&&this['set'](_0x1d02b1,_0x295301);

},'set':function(_0x46d51d,_0x3bbe07){
this['tempData'][_0x46d51d]=JSON['stringify'](_0x3bbe07);

},'setHighest':function(_0x2b7227,_0x3bc281){
_0x3bc281>this['getFloat'](_0x2b7227)&&this['set'](_0x2b7227,_0x3bc281);

},'get':function(_0x3de9a){
return'undefined'==typeof this['tempData'][_0x3de9a]?null:JSON['parse'](this['tempData'][_0x3de9a]);

},'getInt':function(_0x2ced87){
return~~this['get'](_0x2ced87);

},'getFloat':function(_0x3a3a7b){
return parseFloat(this['get'](_0x3a3a7b));

},'getBool':function(_0x2d551b){
return!!this['get'](_0x2d551b);

},'isSet':function(_0x59209c){
return null!==this['get'](_0x59209c);

},'remove':function(){
delete this['tempData']['key'];

},'clear':function(){
this['tempData']={

};

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x30e1b1){
this['pos']=new Vector2(_0x30e1b1['pos']['x'],_0x30e1b1['pos']['y']);
this['size']=new Vector2(_0x30e1b1['size']['x'],_0x30e1b1['size']['y']);
var _0x760e02='more-games',_0x259313='www.google.com',_0x4115a5=!0x1;
_0x30e1b1['div_layer_name']&&(_0x760e02=_0x30e1b1['div_layer_name']);
_0x30e1b1['link']&&(_0x259313=_0x30e1b1['link']);
_0x30e1b1['newWindow']&&(_0x4115a5=_0x30e1b1['newWindow']);
this['createClickableLayer'](_0x760e02,_0x259313,_0x4115a5);

},'createClickableLayer':function(_0x42f11b,_0x4d17a0,_0x21bd53){
this['identifier']=_0x42f11b;
var _0x1adcb4=ig['domHandler']['getElementById']('#'+_0x42f11b);
_0x1adcb4?(ig['domHandler']['show'](_0x1adcb4),ig['domHandler']['attr'](_0x1adcb4,'href',_0x4d17a0)):this['createClickableOutboundLayer'](_0x42f11b,_0x4d17a0,this['invisImagePath'],_0x21bd53);

},'update':function(_0xd0a2b7,_0x3ed089){
this['pos']['x']===_0xd0a2b7&&this['pos']['y']===_0x3ed089||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x586eb0,_0x185f7a,_0x3afbba,_0x217c36){
var _0x44232c=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x44232c,'id',_0x586eb0);
var _0x37ef8f=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x44232c,'mousedown',function(_0x206832){
_0x206832['preventDefault']();

});
_0x217c36?(ig['domHandler']['attr'](_0x37ef8f,'href',_0x185f7a),ig['domHandler']['attr'](_0x37ef8f,'target','_blank')):ig['domHandler']['attr'](_0x37ef8f,'href',_0x185f7a);
_0x185f7a=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x185f7a,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x185f7a,'src',_0x3afbba);
_0x3afbba=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x217c36=ig['domHandler']['getElementById']('#canvas');
_0x217c36=ig['domHandler']['getOffsets'](_0x217c36);
var _0x2d08f3=_0x217c36['left'],_0x505857=_0x217c36['top'];
console['log'](_0x217c36['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x217c36=Math['floor'](_0x2d08f3+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x505857=Math['floor'](_0x505857+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x2d08f3=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3afbba=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x217c36=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x505857=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2d08f3=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3afbba=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x217c36=ig['domHandler']['getElementById']('#canvas'),_0x217c36=ig['domHandler']['getOffsets'](_0x217c36),_0x2d08f3=_0x217c36['left'],_0x505857=_0x217c36['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x217c36=Math['floor'](_0x2d08f3+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x505857=Math['floor'](_0x505857+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2d08f3=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3afbba=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x217c36=Math['floor'](_0x2d08f3+this['pos']['x']*_0x3afbba)+'px',_0x505857=Math['floor'](_0x505857+this['pos']['y']*_0x3afbba)+'px',_0x2d08f3=Math['floor'](this['size']['x']*_0x3afbba)+'px',_0x3afbba=Math['floor'](this['size']['y']*_0x3afbba)+'px');
ig['domHandler']['css'](_0x44232c,{
'float':'left','position':'absolute','left':_0x217c36,'top':_0x505857,'width':_0x2d08f3,'height':_0x3afbba,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x44232c,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x37ef8f,_0x185f7a);
ig['domHandler']['appendChild'](_0x44232c,_0x37ef8f);
ig['domHandler']['appendToBody'](_0x44232c);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x586eb0]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x586eb0]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x586eb0]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x586eb0]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x586eb0]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.fullscreen')['requires']('impact.entity','plugins.handlers.size-handler','plugins.director')['defines'](function(){
ig['Fullscreen']={
'enableFullscreenButton':!0x0,'_isEnabled':'notChecked','isEnabled':function(){
'notChecked'==this['_isEnabled']&&(console['log']('Fullscreen\x20plugin\x20v1.1'),this['_isEnabled']=document['fullscreenEnabled']||document['mozFullScreenEnabled']||document['webkitFullscreenEnabled']||document['msFullscreenEnabled']?!0x0:!0x1);
return this['_isEnabled'];

},'isFullscreen':function(){
return ig['Fullscreen']['isEnabled']()&&(document['fullscreenElement']||document['mozFullScreenElement']||document['webkitFullscreenElement']||document['msFullscreenElement'])?!0x0:!0x1;

},'toggleFullscreen':function(){
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen']();
ig['sizeHandler']['orientationDelayHandler']();

},'requestFullscreen':function(){
var _0x3b161f=document['documentElement'];
_0x3b161f['requestFullscreen']?_0x3b161f['requestFullscreen']():_0x3b161f['webkitRequestFullscreen']?_0x3b161f['webkitRequestFullscreen']():_0x3b161f['mozRequestFullScreen']?_0x3b161f['mozRequestFullScreen']():_0x3b161f['msRequestFullscreen']?_0x3b161f['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x3da9dd){
var _0xa1ecfd=ig['Fullscreen']['divs'],_0x222bf5;
for(_0x222bf5 in _0xa1ecfd)_0xa1ecfd=ig['domHandler']['getElementById']('#'+_0x222bf5),ig['domHandler']['hide'](_0xa1ecfd);
return this['parent'](_0x3da9dd);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x302033=ig['Fullscreen']['divs'],_0x14ed63;
for(_0x14ed63 in _0x302033){
var _0x4b0c99=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x5635b7=ig['domHandler']['getElementById']('#'+_0x14ed63),_0x2128e0=_0x302033[_0x14ed63]['entity_pos_x'],_0x41cbf5=_0x302033[_0x14ed63]['entity_pos_y'],_0x2553f9=_0x302033[_0x14ed63]['width'],_0xb56381=_0x302033[_0x14ed63]['height'],_0x3c7863=ig['domHandler']['getElementById']('#canvas'),_0x4358e8=ig['domHandler']['getOffsets'](_0x3c7863);
ig['ua']['mobile']?(_0x3c7863=_0x4358e8['left'],_0x4358e8=_0x4358e8['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x2128e0=Math['floor'](_0x3c7863+_0x2128e0*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x41cbf5=Math['floor'](_0x4358e8+_0x41cbf5*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x2553f9=Math['floor'](_0x2553f9*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xb56381=Math['floor'](_0xb56381*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x2128e0=Math['floor'](_0x2128e0*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x41cbf5=Math['floor'](_0x41cbf5*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2553f9=Math['floor'](_0x2553f9*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xb56381=Math['floor'](_0xb56381*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x3c7863=_0x4358e8['left'],_0x4358e8=_0x4358e8['top'],_0x2128e0=Math['floor'](_0x3c7863+_0x2128e0*_0x4b0c99)+'px',_0x41cbf5=Math['floor'](_0x4358e8+_0x41cbf5*_0x4b0c99)+'px',_0x2553f9=Math['floor'](_0x2553f9*_0x4b0c99)+'px',_0xb56381=Math['floor'](_0xb56381*_0x4b0c99)+'px');
ig['domHandler']['css'](_0x5635b7,{
'float':'left','position':'absolute','left':_0x2128e0,'top':_0x41cbf5,'width':_0x2553f9,'height':_0xb56381,'z-index':0x3
});
_0x302033[_0x14ed63]['font-size']&&ig['domHandler']['css'](_0x5635b7,{
'font-size':_0x302033[_0x14ed63]['font-size']*_0x4b0c99+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'isShown':!0x0,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x1716a0,_0x59aaea,_0x1e1d2a){
this['parent'](_0x1716a0,_0x59aaea,_0x1e1d2a);
ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'kill':function(){
this['parent']();
var _0x5e1c84=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x5e1c84&&ig['domHandler']['hide'](_0x5e1c84);

},'show':function(){
this['isShown']=!0x0;
var _0x2bb67f=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x2bb67f&&ig['domHandler']['show'](_0x2bb67f);

},'hide':function(){
this['isShown']=!0x1;
var _0x1106d6=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x1106d6&&ig['domHandler']['hide'](_0x1106d6);

},'initSize':function(){
this['size']['x']=this['enterImage']['width'];
this['size']['y']=this['enterImage']['height'];
this['createClickableLayer']();
this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0xae256d=ig['domHandler']['getElementById']('#'+this['identifier']);
_0xae256d?(ig['domHandler']['show'](_0xae256d),ig['domHandler']['attr'](_0xae256d,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x2aa1f0,_0x52920f){
_0x2aa1f0=this['pos']['x'];
_0x52920f=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x2aa1f0&&this['prevPos']['y']===_0x52920f)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x2aa1f0,this['prevPos']['y']=_0x52920f);

},'draw':function(){
this['isReady']&&this['isShown']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x3e837f=this['identifier'],_0x3188cf=this['invisImagePath'],_0x43cb49=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x43cb49,'id',_0x3e837f);
ig['domHandler']['attr'](_0x43cb49,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x475b24=ig['domHandler']['create']('a'),_0x3c7828=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x3c7828,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x3c7828,'src',_0x3188cf);
_0x3188cf=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x4d012b=ig['domHandler']['getElementById']('#canvas'),_0x4d012b=ig['domHandler']['getOffsets'](_0x4d012b),_0x591759=_0x4d012b['left'],_0x1ef3e9=_0x4d012b['top'];
console['log'](_0x4d012b['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x4d012b=Math['floor'](_0x591759+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1ef3e9=Math['floor'](_0x1ef3e9+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x591759=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3188cf=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x4d012b=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1ef3e9=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x591759=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3188cf=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x4d012b=ig['domHandler']['getElementById']('#canvas'),_0x4d012b=ig['domHandler']['getOffsets'](_0x4d012b),_0x591759=_0x4d012b['left'],_0x1ef3e9=_0x4d012b['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x4d012b=Math['floor'](_0x591759+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1ef3e9=Math['floor'](_0x1ef3e9+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x591759=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3188cf=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x4d012b=Math['floor'](_0x591759+this['pos']['x']*_0x3188cf)+'px',_0x1ef3e9=Math['floor'](_0x1ef3e9+this['pos']['y']*_0x3188cf)+'px',_0x591759=Math['floor'](this['size']['x']*_0x3188cf)+'px',_0x3188cf=Math['floor'](this['size']['y']*_0x3188cf)+'px');
ig['domHandler']['css'](_0x43cb49,{
'float':'left','position':'absolute','left':_0x4d012b,'top':_0x1ef3e9,'width':_0x591759,'height':_0x3188cf,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x43cb49,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x475b24,_0x3c7828);
ig['domHandler']['appendChild'](_0x43cb49,_0x475b24);
ig['domHandler']['appendToBody'](_0x43cb49);
ig['Fullscreen']['divs'][_0x3e837f]={

};
ig['Fullscreen']['divs'][_0x3e837f]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x3e837f]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x3e837f]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x3e837f]['entity_pos_y']=this['pos']['y'];

}
});

});
this['START_BRANDING_SPLASH'];
ig['baked']=!0x0;
ig['module']('plugins.branding.splash')['requires']('impact.impact','impact.entity')['defines'](function(){
ig['BrandingSplash']=ig['Class']['extend']({
'init':function(){
ig['game']['spawnEntity'](EntityBranding,0x0,0x0);

}
});
EntityBranding=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'splash_320x480':new ig['AnimationSheet']('branding/splash_320x480.png',0x140,0xc8),'splash_480x640':new ig['AnimationSheet']('branding/splash_480x640.png',0x1e0,0xf0),'init':function(_0x3c392a,_0x416c40,_0x1118be){
this['parent'](_0x3c392a,_0x416c40,_0x1118be);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8,this['anims']['idle']=new ig['Animation'](this['splash_320x480'],0x0,[0x0],!0x0)):(this['size']['x']=0x1e0,this['size']['y']=0xf0,this['anims']['idle']=new ig['Animation'](this['splash_480x640'],0x0,[0x0],!0x0));
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x3c392a=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x416c40=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x3c392a['chain'](_0x416c40);
_0x3c392a['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],!0x0);

},'doesClickableLayerExist':function(_0x36742e){
for(k in ig['sizeHandler']['dynamicClickableEntityDivs'])if(k==_0x36742e)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x192501,_0x41efc7,_0x127a50){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x192501)?(ig['game']['showOverlay']([_0x192501]),$('#'+_0x192501)['find']('[href]')['attr']('href',_0x41efc7)):this['createClickableOutboundLayer'](_0x192501,_0x41efc7,'media/graphics/misc/invisible.png',_0x127a50));

},'createClickableOutboundLayer':function(_0x3cfe15,_0x297532,_0x2f782c,_0x5c5fa0){
var _0x3b73ca=ig['$new']('div');
_0x3b73ca['id']=_0x3cfe15;
document['body']['appendChild'](_0x3b73ca);
$('#'+_0x3b73ca['id'])['css']('float','left');
$('#'+_0x3b73ca['id'])['css']('position','absolute');
if(ig['ua']['mobile'])$('#'+_0x3b73ca['id'])['css']('left',this['pos']['x']*ig['sizeHandler']['sizeRatio']['x']),$('#'+_0x3b73ca['id'])['css']('top',this['pos']['y']*ig['sizeHandler']['sizeRatio']['y']),$('#'+_0x3b73ca['id'])['css']('width',this['size']['x']*ig['sizeHandler']['sizeRatio']['x']),$('#'+_0x3b73ca['id'])['css']('height',this['size']['y']*ig['sizeHandler']['sizeRatio']['y']);
else{
var _0x497374=w/0x2-destW/0x2,_0x4cd6d6=h/0x2-destH/0x2;
console['log'](_0x497374,_0x4cd6d6);
$('#'+_0x3b73ca['id'])['css']('left',_0x497374+this['pos']['x']*ig['sizeHandler']['getMultiplier']());
$('#'+_0x3b73ca['id'])['css']('top',_0x4cd6d6+this['pos']['y']*ig['sizeHandler']['getMultiplier']());
$('#'+_0x3b73ca['id'])['css']('width',this['size']['x']*ig['sizeHandler']['getMultiplier']());
$('#'+_0x3b73ca['id'])['css']('height',this['size']['y']*ig['sizeHandler']['getMultiplier']());

}_0x5c5fa0?$('#'+_0x3b73ca['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x297532+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2f782c+'\x27></a>'):$('#'+_0x3b73ca['id'])['html']('<a\x20href=\x27'+_0x297532+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2f782c+'\x27></a>');
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3cfe15]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3cfe15]['width']=this['size']['x']*ig['sizeHandler']['getMultiplier']();
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3cfe15]['height']=this['size']['y']*ig['sizeHandler']['getMultiplier']();
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3cfe15]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3cfe15]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
this['parent']();

}
});

});
this['END_BRANDING_SPLASH'];
ig['baked']=!0x0;
ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x2bf8e7,_0x3948ff,_0x3f3b1){
this['parent'](_0x2bf8e7,_0x3948ff,_0x3f3b1);
if(_0x3f3b1)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x2bf8e7=_0x3f3b1['div_layer_name'],console['log']('settings.centralize:',_0x3f3b1['centralize']),_0x3f3b1['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x2bf8e7='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x2bf8e7,'centralize':centralize
});

}catch(_0x1960af){
console['log'](_0x1960af);

}this['kill']();

}
}
});

});
this['START_BRANDING_LOGO'];
ig['baked']=!0x0;
ig['module']('game.entities.branding-logo')['requires']('impact.entity')['defines'](function(){
EntityBrandingLogo=ig['Entity']['extend']({
'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'size':{
'x':0x20,'y':0x20
},'zIndex':0x2711,'init':function(_0xb5e0,_0x5b48c6,_0xe1a30c){
this['parent'](_0xb5e0,_0x5b48c6,_0xe1a30c);
'undefined'==typeof wm&&(_SETTINGS['Branding']['Logo']['Enabled']?(this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],_0xe1a30c&&_0xe1a30c['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...'))):this['kill']());
this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle'];
_0xe1a30c?(console['log']('branding\x20settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0xb5e0=_0xe1a30c['div_layer_name']):_0xb5e0='branding-logo';
_SETTINGS['Branding']['Logo']['LinkEnabled']&&(console['log']('logo\x20link\x20enabled'),this['checkClickableLayer'](_0xb5e0,_SETTINGS['Branding']['Logo']['Link'],!0x0));
console['log']('branding\x20logo\x20spawed\x20...');

},'doesClickableLayerExist':function(_0x261412){
for(k in ig['sizeHandler']['dynamicClickableEntityDivs'])if(k==_0x261412)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x2bc25b,_0x11a2fd,_0x9f6fd5){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x2bc25b)?(ig['game']['showOverlay']([_0x2bc25b]),$('#'+_0x2bc25b)['find']('[href]')['attr']('href',_0x11a2fd)):this['createClickableOutboundLayer'](_0x2bc25b,_0x11a2fd,'media/graphics/misc/invisible.png',_0x9f6fd5));

},'createClickableOutboundLayer':function(_0x36e06a,_0x21289f,_0x30e729,_0x43c21a){
var _0x15dc92=ig['$new']('div');
_0x15dc92['id']=_0x36e06a;
document['body']['appendChild'](_0x15dc92);
$('#'+_0x15dc92['id'])['css']('float','left');
$('#'+_0x15dc92['id'])['css']('position','absolute');
if(ig['ua']['mobile']){
var _0xe032a7=window['innerHeight']/mobileHeight,_0xc5dd45=window['innerWidth']/mobileWidth;
$('#'+_0x15dc92['id'])['css']('left',this['pos']['x']*_0xc5dd45);
$('#'+_0x15dc92['id'])['css']('top',this['pos']['y']*_0xe032a7);
$('#'+_0x15dc92['id'])['css']('width',this['size']['x']*_0xc5dd45);
$('#'+_0x15dc92['id'])['css']('height',this['size']['y']*_0xe032a7);

}else _0xe032a7=w/0x2-destW/0x2,_0xc5dd45=h/0x2-destH/0x2,console['log'](_0xe032a7,_0xc5dd45),$('#'+_0x15dc92['id'])['css']('left',_0xe032a7+this['pos']['x']*ig['sizeHandler']['getMultiplier']()),$('#'+_0x15dc92['id'])['css']('top',_0xc5dd45+this['pos']['y']*ig['sizeHandler']['getMultiplier']()),$('#'+_0x15dc92['id'])['css']('width',this['size']['x']*ig['sizeHandler']['getMultiplier']()),$('#'+_0x15dc92['id'])['css']('height',this['size']['y']*ig['sizeHandler']['getMultiplier']());
_0x43c21a?$('#'+_0x15dc92['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x21289f+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x30e729+'\x27></a>'):$('#'+_0x15dc92['id'])['html']('<a\x20href=\x27'+_0x21289f+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x30e729+'\x27></a>');
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x36e06a]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x36e06a]['width']=this['size']['x']*ig['sizeHandler']['getMultiplier']();
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x36e06a]['height']=this['size']['y']*ig['sizeHandler']['getMultiplier']();
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x36e06a]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x36e06a]['entity_pos_y']=this['pos']['y'];

}
});

});
this['END_BRANDING_LOGO'];
ig['baked']=!0x0;
ig['module']('game.entities.button-more-games')['requires']('impact.entity')['defines'](function(){
EntityButtonMoreGames=ig['Entity']['extend']({
'size':{
'x':0x10e,'y':0x48
},'zIndex':0x2ee,'type':ig['Entity']['TYPE']['B'],'image':new ig['Image']('media/graphics/game/ui/more-games.png'),'imageOffset':{
'x':0x0,'y':0x0
},'div_layer_name':'more-games','name':'moregames','init':function(_0x322373,_0x52b708,_0x299e80){
this['parent'](_0x322373,_0x52b708,_0x299e80);

},'ready':function(){
this['pos']['x']=0x2ee;
this['pos']['y']=0x24e;
this['size']['x']=0x1f4;
this['size']['y']=0x78;
this['imageOffset']['x']=-0x1ae;
this['imageOffset']['y']=-0x28;
setTimeout(this['spawnDiv'](),0x5);

},'spawnDiv':function(){
this['canSpawnDiv']||(this['canSpawnDiv']=!0x0,_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['createClickableDivLayer']()):this['kill']());

},'show':function(){
var _0x300871=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x300871&&ig['domHandler']['show'](_0x300871);

},'hide':function(){
var _0x42d55b=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x42d55b&&ig['domHandler']['hide'](_0x42d55b);

},'createClickableDivLayer':function(){
this['clickableLayer']=new ClickableDivLayer(this);

},'kill':function(){
this['parent']();
this['hide']();

},'clicking':function(){

},'released':function(){

},'over':function(){

},'leave':function(){

},'draw':function(){
var _0x30e286=this['pos']['x']+this['imageOffset']['x'],_0x3a7f39=this['pos']['y']+this['imageOffset']['y'];
this['image']&&this['image']['draw'](_0x30e286,_0x3a7f39);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.opening-shield')['requires']('impact.entity')['defines'](function(){
EntityOpeningShield=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x392ec2,_0xbf60d9,_0x30d2e0){
this['parent'](_0x392ec2,_0xbf60d9,_0x30d2e0);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x5ffa43){
console['log'](_0x5ffa43);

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
var _0x366356=ig['system']['context'];
_0x366356['save']();
var _0xa422b3=ig['system']['width']/0x2,_0x1a79d4=ig['system']['height']/0x2;
_0x366356['translate'](_0xa422b3,_0x1a79d4);
_0x366356['rotate'](this['move']*Math['PI']/0xb4);
_0x366356['beginPath']();
_0x366356['moveTo'](0x0,0x0);
for(var _0x42d63c=0x0,_0x50e2b5=0x1;
0x30>=_0x50e2b5;
_0x50e2b5+=0x1)_0x366356['lineTo'](0x0+0x320*Math['cos'](0x2*_0x50e2b5*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x50e2b5*Math['PI']/0x30)),_0x42d63c++,0x2==_0x42d63c&&(_0x42d63c=0x0,_0x366356['lineTo'](0x0,0x0));
_0x366356['translate'](-_0xa422b3,-_0x1a79d4);
_0xa422b3=_0x366356['createRadialGradient'](_0xa422b3,_0x1a79d4,0x64,_0xa422b3,_0x1a79d4,0xfa);
_0xa422b3['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0xa422b3['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x366356['fillStyle']=_0xa422b3;
_0x366356['fill']();
_0x366356['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'init':function(_0x2e6f5b,_0xdd21a4,_0x25892d){
this['parent'](_0x2e6f5b,_0xdd21a4,_0x25892d);

},'ready':function(){
ig['wm']||(_SETTINGS['DeveloperBranding']['Splash']['Enabled']?this['initTimer']=new ig['Timer'](0.1):(ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']()));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5b4f4e){

}
},'draw':function(){
this['parent']();
ig['global']['wm']||(this['nextLevelTimer']&&0x0>this['nextLevelTimer']['delta']()&&(ig['system']['context']['globalAlpha']=-this['nextLevelTimer']['delta']()),this['drawKittyOpening']());

},'updateKittyOpening':function(){
if(this['initTimer']&&0x0<this['initTimer']['delta']()){
this['initTimer']=null;
try{
ig['soundHandler']['sfxPlayer']['play']('kittyopeningSound');

}catch(_0xa43fae){
console['log'](_0xa43fae);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

},'drawKittyOpening':function(){
var _0x172524=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x172524['addColorStop'](0x0,'#ffed94');
_0x172524['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x172524;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'isClicking':!0x1,'isHovering':!0x1,'firstClick':!0x1,'isReleased':!0x1,'hoveringItem':null,'objectArray':[],'ignorePause':!0x0,'zIndex':0x1388,'check':function(_0x1853fc){
this['objectArray']['push'](_0x1853fc);

},'clickObject':function(_0x560498){
this['isClicking']&&!this['firstClick']&&'function'==typeof _0x560498['clicked']&&_0x560498['clicked']();
this['firstClick']&&!this['isReleased']&&'function'==typeof _0x560498['clicking']&&_0x560498['clicking']();
this['firstClick']&&this['isReleased']&&'function'==typeof _0x560498['released']&&_0x560498['released']();

},'refreshPos':function(){
ig['ua']['mobile']?(this['pos']['x']=ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x']-this['size']['x']/0x2+ig['game']['screen']['x'],this['pos']['y']=ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y']-this['size']['y']/0x2):(this['pos']['x']=ig['input']['mouse']['x']/ ig['sizeHandler']['getMultiplier']()-this['size']['x']/0x2+ig['game']['screen']['x'],this['pos']['y']=ig['input']['mouse']['y']/ ig['sizeHandler']['getMultiplier']()-this['size']['y']/0x2);

},'update':function(){
this['refreshPos']();
var _0x107d14=null,_0x411876=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x411876&&(_0x411876=this['objectArray'][a]['zIndex'],_0x107d14=this['objectArray'][a]);
null!=_0x107d14?(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']!=_0x107d14&&this['hoveringItem']['leave'](),null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['over']&&this['hoveringItem']==_0x107d14&&this['hoveringItem']['over'](),this['hoveringItem']=_0x107d14,this['clickObject'](_0x107d14),this['objectArray']=[]):null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null);
this['isClicking']&&!this['firstClick']?this['firstClick']=!0x0:this['isReleased']&&this['firstClick']&&(this['firstClick']=!0x1);
this['isClicking']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x1388,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0xf,'y':0xf
},'init':function(_0x48a93c,_0x45c8f2,_0x39480c){
this['parent'](_0x48a93c,_0x45c8f2,_0x39480c);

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
ig['module']('plugins.sat')['requires']('impact.impact')['defines'](function(){
ig['SAT']=ig['Class']['extend']({
'init':function(){

},'mtvForShapeIntersect':function(_0x1db57f,_0x54a156){
var _0x3a7e76=0x2710,_0x1f2658=null,_0x3e88b8=[],_0x2dc556=[];
if(_0x1db57f['isCircle']()&&_0x54a156['isCircle']())_0x3e88b8['push'](_0x1db57f['center']['subtract'](_0x54a156['center'])['normalized']());
else if(_0x54a156['isCircle']()){
for(var _0x5d8971=_0x1db57f['pointList'][0x0],_0x34dd28=_0x54a156['center']['manhattanDistance'](_0x5d8971),_0x4fbbd2=0x1;
_0x4fbbd2<_0x1db57f['pointList']['length'];
_0x4fbbd2++){
var _0xe358aa=_0x1db57f['pointList'][_0x4fbbd2],_0x7f7615=_0x54a156['center']['manhattanDistance'](_0xe358aa);
_0x7f7615<_0x34dd28&&(_0x34dd28=_0x7f7615,_0x5d8971=_0xe358aa);

}_0x2dc556['push'](_0x54a156['center']['subtract'](_0x5d8971)['normalized']());

}else if(_0x1db57f['isCircle']()){
_0x4fbbd2=_0x54a156;
_0x54a156=_0x1db57f;
_0x1db57f=_0x4fbbd2;
_0x5d8971=_0x1db57f['pointList'][0x0];
_0x34dd28=_0x54a156['center']['manhattanDistance'](_0x5d8971);
for(_0x4fbbd2=0x1;
_0x4fbbd2<_0x1db57f['pointList']['length'];
_0x4fbbd2++)_0xe358aa=_0x1db57f['pointList'][_0x4fbbd2],_0x7f7615=_0x54a156['center']['manhattanDistance'](_0xe358aa),_0x7f7615<_0x34dd28&&(_0x34dd28=_0x7f7615,_0x5d8971=_0xe358aa);
_0x2dc556['push'](_0x54a156['center']['subtract'](_0x5d8971)['normalized']());

}else _0x3e88b8=_0x1db57f['getNormalizedAxes'](),_0x2dc556=_0x54a156['getNormalizedAxes']();
for(_0x4fbbd2=0x0;
_0x4fbbd2<_0x3e88b8['length'];
_0x4fbbd2++){
var _0x5d8971=_0x3e88b8[_0x4fbbd2],_0x7f7615=_0x1db57f['project'](_0x5d8971),_0x4e01b7=_0x54a156['project'](_0x5d8971);
if(_0x7f7615['overlap'](_0x4e01b7)){
_0x34dd28=_0x7f7615['getOverlap'](_0x4e01b7);
if(_0x7f7615['contains'](_0x4e01b7)||_0x4e01b7['contains'](_0x7f7615))_0xe358aa=Math['abs'](_0x7f7615['min']-_0x4e01b7['min']),_0x7f7615=Math['abs'](_0x7f7615['max']-_0x4e01b7['max']),_0x34dd28=_0xe358aa<_0x7f7615?_0x34dd28+_0xe358aa:_0x34dd28+_0x7f7615;
_0x34dd28<_0x3a7e76&&(_0x3a7e76=_0x34dd28,_0x1f2658=_0x5d8971);

}else return null;

}for(_0x4fbbd2=0x0;
_0x4fbbd2<_0x2dc556['length'];
_0x4fbbd2++)if(_0x5d8971=_0x2dc556[_0x4fbbd2],_0x7f7615=_0x1db57f['project'](_0x5d8971),_0x4e01b7=_0x54a156['project'](_0x5d8971),_0x7f7615['overlap'](_0x4e01b7)){
_0x34dd28=_0x7f7615['getOverlap'](_0x4e01b7);
if(_0x7f7615['contains'](_0x4e01b7)||_0x4e01b7['contains'](_0x7f7615))_0xe358aa=Math['abs'](_0x7f7615['min']-_0x4e01b7['min']),_0x7f7615=Math['abs'](_0x7f7615['max']-_0x4e01b7['max']),_0x34dd28=_0xe358aa<_0x7f7615?_0x34dd28+_0xe358aa:_0x34dd28+_0x7f7615;
_0x34dd28<_0x3a7e76&&(_0x3a7e76=_0x34dd28,_0x1f2658=_0x5d8971);

}else return null;
return new ig['SAT']['MTV'](_0x1f2658,_0x3a7e76);

},'simpleShapeIntersect':function(_0x4d602d,_0x391d36){
var _0x4a938f=[],_0x595124=[];
if(_0x4d602d['isCircle']()&&_0x391d36['isCircle']())_0x4a938f['push'](_0x4d602d['center']['subtract'](_0x391d36['center'])['normalized']());
else if(_0x391d36['isCircle']()){
for(var _0x486d0c=_0x4d602d['pointList'][0x0],_0x39f798=_0x391d36['center']['manhattanDistance'](_0x486d0c),_0x361766=0x1;
_0x361766<_0x4d602d['pointList']['length'];
_0x361766++){
var _0x509d2e=_0x4d602d['pointList'][_0x361766],_0x5a4760=_0x391d36['center']['manhattanDistance'](_0x509d2e);
_0x5a4760<_0x39f798&&(_0x39f798=_0x5a4760,_0x486d0c=_0x509d2e);

}_0x595124['push'](_0x391d36['center']['subtract'](_0x486d0c)['normalized']());

}else if(_0x4d602d['isCircle']()){
_0x361766=_0x391d36;
_0x391d36=_0x4d602d;
_0x4d602d=_0x361766;
_0x486d0c=_0x4d602d['pointList'][0x0];
_0x39f798=_0x391d36['center']['manhattanDistance'](_0x486d0c);
for(_0x361766=0x1;
_0x361766<_0x4d602d['pointList']['length'];
_0x361766++)_0x509d2e=_0x4d602d['pointList'][_0x361766],_0x5a4760=_0x391d36['center']['manhattanDistance'](_0x509d2e),_0x5a4760<_0x39f798&&(_0x39f798=_0x5a4760,_0x486d0c=_0x509d2e);
_0x595124['push'](_0x391d36['center']['subtract'](_0x486d0c)['normalized']());

}else _0x4a938f=_0x4d602d['getAxes'](),_0x595124=_0x391d36['getAxes']();
for(_0x361766=0x0;
_0x361766<_0x4a938f['length'];
_0x361766++)if(_0x39f798=_0x4a938f[_0x361766],_0x486d0c=_0x4d602d['project'](_0x39f798),_0x39f798=_0x391d36['project'](_0x39f798),!_0x486d0c['overlap'](_0x39f798))return!0x1;
for(_0x361766=0x0;
_0x361766<_0x595124['length'];
_0x361766++)if(_0x39f798=_0x595124[_0x361766],_0x486d0c=_0x4d602d['project'](_0x39f798),_0x39f798=_0x391d36['project'](_0x39f798),!_0x39f798['overlap'](_0x486d0c))return!0x1;
return!0x0;

}
});
ig['SAT']['Vector2D']=ig['Class']['extend']({
'x':0x0,'y':0x0,'init':function(_0x3bd28a,_0x2b45f4){
this['x']=_0x3bd28a;
this['y']=_0x2b45f4;

},'subtract':function(_0x3b9f2b){
return new ig['SAT']['Vector2D'](this['x']-_0x3b9f2b['x'],this['y']-_0x3b9f2b['y']);

},'getNormal':function(){
return new ig['SAT']['Vector2D'](-this['y'],this['x']);

},'getNormalizedNormal':function(){
return new ig['SAT']['Vector2D'](-this['y'],this['x'])['normalized']();

},'normalized':function(){
var _0x53bd71=Math['sqrt'](this['x']*this['x']+this['y']*this['y']);
return 0x0==_0x53bd71?new ig['SAT']['Vector2D'](0x0,0x0):new ig['SAT']['Vector2D'](this['x']/_0x53bd71,this['y']/_0x53bd71);

},'distance':function(_0x55fc14){
var _0x3e4ac9=_0x55fc14['x']-this['x'];
_0x55fc14=_0x55fc14['y']-this['y'];
return Math['sqrt'](_0x3e4ac9*_0x3e4ac9+_0x55fc14*_0x55fc14);

},'manhattanDistance':function(_0xf798fa){
var _0x22da1b=_0xf798fa['x']-this['x'];
_0xf798fa=_0xf798fa['y']-this['y'];
return _0x22da1b*_0x22da1b+_0xf798fa*_0xf798fa;

},'dotProduct':function(_0xe8a728){
return this['x']*_0xe8a728['x']+this['y']*_0xe8a728['y'];

},'crossProduct':function(_0x5dc6e1){
return this['x']*_0x5dc6e1['y']-this['y']*_0x5dc6e1['x'];

},'getAngle':function(_0x544c15){
return Math['atan2'](this['crossProduct'](_0x544c15),this['dotProduct'](_0x544c15));

}
});
ig['SAT']['Shape']=ig['Class']['extend']({
'pointList':[],'center':null,'init':function(_0x4d7119){
this['pointList']=[];
for(var _0x3ea10d=0x0;
_0x3ea10d<_0x4d7119['length'];
_0x3ea10d++){
var _0xf4b576=_0x4d7119[_0x3ea10d];
this['pointList']['push'](new ig['SAT']['Vector2D'](_0xf4b576['x'],_0xf4b576['y']));

}
},'isCircle':function(){
return!0x1;

},'getAxes':function(){
var _0x4e8248=[];
if(0x1>=this['pointList']['length'])return _0x4e8248;
if(0x2==this['pointList']['length']){
var _0x1f747f=this['pointList'][0x0],_0x54198f=this['pointList'][0x1],_0x1f747f=_0x1f747f['subtract'](_0x54198f),_0x1f747f=_0x1f747f['getNormal']();
(0x0!=_0x1f747f['x']||0x0!=_0x1f747f['y'])&&_0x4e8248['push'](_0x1f747f);
return _0x4e8248;

}for(var _0xf9e210=0x0;
_0xf9e210<this['pointList']['length'];
_0xf9e210++)_0x1f747f=this['pointList'][_0xf9e210],_0x54198f=this['pointList'][_0xf9e210+0x1==this['pointList']['length']?0x0:_0xf9e210+0x1],_0x1f747f=_0x1f747f['subtract'](_0x54198f),_0x1f747f=_0x1f747f['getNormal'](),(0x0!=_0x1f747f['x']||0x0!=_0x1f747f['y'])&&_0x4e8248['push'](_0x1f747f);
return _0x4e8248;

},'getNormalizedAxes':function(){
for(var _0x4f3d29=[],_0x5308ab=0x0;
_0x5308ab<this['pointList']['length'];
_0x5308ab++){
var _0x4ac251=this['pointList'][_0x5308ab]['subtract'](this['pointList'][_0x5308ab+0x1==this['pointList']['length']?0x0:_0x5308ab+0x1])['getNormalizedNormal']();
(0x0!=_0x4ac251['x']||0x0!=_0x4ac251['y'])&&_0x4f3d29['push'](_0x4ac251);

}return _0x4f3d29;

},'project':function(_0x2aa88f){
return new ig['SAT']['Projection'](this['pointList'],_0x2aa88f);

}
});
ig['SAT']['Circle']=ig['SAT']['Shape']['extend']({
'center':null,'radius':0x0,'init':function(_0x32429a,_0xe08d74){
this['center']=new ig['SAT']['Vector2D'](_0x32429a['x'],_0x32429a['y']);
this['radius']=_0xe08d74;

},'isCircle':function(){
return!0x0;

},'getAxes':function(){
return[];

},'getNormalizedAxes':function(){
return[];

},'project':function(_0x12c687){
var _0x148c52=new ig['SAT']['Projection']([],_0x12c687);
_0x12c687=this['center']['dotProduct'](_0x12c687);
_0x148c52['min']=_0x12c687-this['radius'];
_0x148c52['max']=_0x12c687+this['radius'];
return _0x148c52;

}
});
ig['SAT']['Projection']=ig['Class']['extend']({
'min':null,'max':null,'init':function(_0x103d55,_0x5d8794){
if(!_0x103d55||0x0>=_0x103d55['length'])return this;
this['min']=_0x103d55[0x0]['dotProduct'](_0x5d8794);
this['max']=_0x103d55[0x0]['dotProduct'](_0x5d8794);
for(var _0x55560c=0x1;
_0x55560c<_0x103d55['length'];
_0x55560c++){
var _0x1af79d=_0x103d55[_0x55560c]['dotProduct'](_0x5d8794);
this['min']>_0x1af79d&&(this['min']=_0x1af79d);
_0x1af79d>this['max']&&(this['max']=_0x1af79d);

}
},'overlap':function(_0x269914){
return!(this['max']<_0x269914['min']||_0x269914['max']<this['min']);

},'getOverlap':function(_0x540172){
var _0xb19e06=this['max']-_0x540172['min'];
_0x540172=_0x540172['max']-this['min'];
_0x540172<_0xb19e06&&(_0xb19e06=_0x540172);
return _0xb19e06;

},'contains':function(_0x54e8b0){
var _0x564e3e=this['max']-this['min'];
if(_0x54e8b0['max']-_0x54e8b0['min']<_0x564e3e){
var _0x3f9287=this['max']-_0x54e8b0['min'];
0x0>=_0x3f9287&&(_0x3f9287=_0x54e8b0['max']-this['min']);
if(_0x3f9287>=_0x564e3e)return!0x0;

}return!0x1;

}
});
ig['SAT']['MTV']=ig['Class']['extend']({
'axis':null,'overlapAmount':0x0,'init':function(_0x4cdc00,_0x2b4a6e){
this['axis']=_0x4cdc00;
this['overlapAmount']=_0x2b4a6e;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.button')['requires']('impact.impact','plugins.sat')['defines'](function(){
ig['Button']=ig['Class']['extend']({
'buttonType':0x0,'animSheet':null,'upImage':null,'downImage':null,'hoverImage':null,'upAnim':null,'downAnim':null,'hoverAnim':null,'pos':{
'x':0x0,'y':0x0
},'rect':{
'x':0x0,'y':0x0,'w':0x0,'h':0x0
},'points':[],'offset':{
'x':0x0,'y':0x0
},'scale':{
'x':0x1,'y':0x1
},'skew':{
'x':0x0,'y':0x0
},'angle':0x0,'alpha':0x1,'down':!0x1,'over':!0x1,'posRelativeTo':null,'image':null,'imageOffset':{
'x':0x0,'y':0x0
},'fillStyle':null,'strokeStyle':null,'strokeWidth':0x0,'roundedRadius':0x5,'edgeRadius':0x5,'downFillStyle':null,'downStrokeStyle':null,'overFillStyle':null,'overStrokeStyle':null,'text':null,'textList':null,'textFont':null,'textFontSize':0x18,'textLineHeight':0x18,'textHeightAdjustment':0x0,'textOffset':{
'x':0x0,'y':0x0
},'textScale':{
'x':0x1,'y':0x1
},'textSkew':{
'x':0x0,'y':0x0
},'textAngle':0x0,'textAlpha':0x1,'textColor':{
'r':0xff,'g':0xff,'b':0xff
},'btnShadowImage':null,'btnShadowOffset':{
'x':0x0,'y':0x2
},'btnShadowColor':'rgba(0,0,0,0.5)','textShadowOffset':{
'x':0x0,'y':0x2
},'textShadowColor':'rgba(0,0,0,0.5)','btnShadowDisabled':!0x0,'textShadowDisabled':!0x0,'disabled':!0x1,'hidden':!0x1,'antialiasingEnabled':!0x1,'clickStateName':'click','keyStateName':'','overOffset':{
'x':0x0,'y':0x0
},'downOffset':{
'x':0x0,'y':0x1
},'scaleMultiplier':0x1,'overScaleMultiplier':1.01,'downScaleMultiplier':0.99,'detectionRect':{
'x':0x0,'y':0x0,'w':0x0,'h':0x0
},'detectionPoints':[],'parentEntity':null,'pointer':null,'init':function(_0x56d770){
this['textFont']='NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif';
this['textLineHeight']=this['textFontSize']=0x18;
this['parentEntity']=_0x56d770;
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
this['sat']=new ig['SAT']();

},'setPos':function(_0x29989d,_0x326794){
_0x29989d&&(this['pos']['x']=_0x29989d['x'],this['pos']['y']=_0x29989d['y'],this['setPosRelativeTo'](_0x326794));

},'setPosRelativeTo':function(_0x281a57,_0x439e8c){
if(_0x281a57&&_0x281a57['pos']&&!(null==_0x281a57['pos']['x']||null==_0x281a57['pos']['y']))this['posRelativeTo']=_0x281a57,this['setPos'](_0x439e8c);

},'setRect':function(_0x24ad05){
_0x24ad05&&(this['rect']['x']=_0x24ad05['x'],this['rect']['y']=_0x24ad05['y'],this['rect']['w']=0x0<=_0x24ad05['w']?_0x24ad05['w']:0x1,this['rect']['h']=0x0<=_0x24ad05['h']?_0x24ad05['h']:0x1,this['detectionRect']['x']=this['rect']['x'],this['detectionRect']['y']=this['rect']['y'],this['detectionRect']['w']=this['rect']['w'],this['detectionRect']['h']=this['rect']['h']);

},'setPoints':function(_0x2cecaa){
if(_0x2cecaa){
for(var _0x58e3a0=0x0;
_0x58e3a0<_0x2cecaa['length'];
_0x58e3a0++){
var _0x48d6ce=_0x2cecaa[_0x58e3a0];
this['points']['push']({
'x':_0x48d6ce['x'],'y':_0x48d6ce['y']
});

}this['recalculateDetectionPoints']();

}
},'setAngle':function(_0x414b87){
this['angle']=_0x414b87;
this['recalculateDetectionRect']();
this['recalculateDetectionPoints']();

},'setScale':function(_0x691683,_0x677b50){
_0x691683&&_0x677b50&&(this['scale']['x']=_0x691683,this['scale']['y']=_0x677b50,this['recalculateDetectionRect'](),this['recalculateDetectionPoints']());

},'setFont':function(_0x4a92b6,_0x2c2a9e){
this['textFont']=_0x2c2a9e;
this['textLineHeight']=this['textFontSize']=_0x4a92b6;
this['textHeightAdjustment']=this['textList']?0.8*this['textLineHeight']-this['textList']['length']/0x2*this['textLineHeight']:0.8*this['textLineHeight'];

},'setText':function(_0x63f7ce){
this['text']=_0x63f7ce;
0x1<=this['rect']['w']?(this['textList']=this['wrapText'](_0x63f7ce,this['rect']['w']),this['textHeightAdjustment']=0.8*this['textLineHeight']-this['textList']['length']/0x2*this['textLineHeight']):this['textList']=null;

},'setTextOffset':function(_0x4511fb){
_0x4511fb&&(this['textOffset']['x']=_0x4511fb['x'],this['textOffset']['y']=_0x4511fb['y']);

},'setImage':function(_0x57c007,_0x23def0){
this['image']=_0x57c007;
this['setImageOffset'](_0x23def0);

},'setImageOffset':function(_0xc88b43){
_0xc88b43&&(this['imageOffset']['x']=_0xc88b43['x'],this['imageOffset']['y']=_0xc88b43['y']);

},'setUpImage':function(_0x332f80){
if(this['upImage']=_0x332f80)this['buttonType']=ig['BUTTONTYPE']['IMAGE'];

},'setOverImage':function(_0x56b889){
if(this['overImage']=_0x56b889)this['buttonType']=ig['BUTTONTYPE']['IMAGE'];

},'setDownImage':function(_0x5059a9){
if(this['downImage']=_0x5059a9)this['buttonType']=ig['BUTTONTYPE']['IMAGE'];

},'setAnimSheet':function(_0x123ad0){
if(this['animSheet']=_0x123ad0){
_0x123ad0=this['animSheet']['image']['width']/this['animSheet']['width'];
var _0x20f56b=this['animSheet']['image']['height']/this['animSheet']['height'];
_0x123ad0=Math['floor'](_0x123ad0);
_0x20f56b=Math['floor'](_0x20f56b);
0x3==_0x123ad0*_0x20f56b?(this['upAnim']=new ig['Animation'](this['animSheet'],0x1,[0x0]),this['overAnim']=new ig['Animation'](this['animSheet'],0x1,[0x1]),this['downAnim']=new ig['Animation'](this['animSheet'],0x1,[0x2]),this['buttonType']=ig['BUTTONTYPE']['ANIMSHEET']):0x2==_0x123ad0*_0x20f56b?(this['upAnim']=new ig['Animation'](this['animSheet'],0x1,[0x0]),this['overAnim']=null,this['downAnim']=new ig['Animation'](this['animSheet'],0x1,[0x1]),this['buttonType']=ig['BUTTONTYPE']['ANIMSHEET']):0x1==_0x123ad0*_0x20f56b&&this['setUpImage'](this['animSheet']['image']);

}
},'draw':function(){
if(!this['hidden']){
this['btnShadowDisabled']||this['drawBtnShadow']();
var _0x584fa2=ig['system']['context'],_0x4bf20a=this['pos']['x']+this['offset']['x'],_0x110eae=this['pos']['y']+this['offset']['y'];
this['down']?(_0x4bf20a+=this['downOffset']['x'],_0x110eae+=this['downOffset']['y']):this['over']&&(_0x4bf20a+=this['overOffset']['x'],_0x110eae+=this['overOffset']['y']);
this['posRelativeTo']&&(_0x4bf20a+=this['posRelativeTo']['pos']['x'],_0x110eae+=this['posRelativeTo']['pos']['y']);
this['antialiasingEnabled']||(_0x4bf20a=this['bitwiseRound'](_0x4bf20a),_0x110eae=this['bitwiseRound'](_0x110eae));
_0x584fa2['save']();
_0x584fa2['globalAlpha']=this['alpha'];
_0x584fa2['transform'](this['scale']['x']*this['scaleMultiplier'],this['skew']['x'],this['skew']['y'],this['scale']['y']*this['scaleMultiplier'],_0x4bf20a,_0x110eae);
_0x584fa2['rotate'](this['angle']);
if(this['buttonType']==ig['BUTTONTYPE']['ROUNDED_RECT']||this['buttonType']==ig['BUTTONTYPE']['SQUARE_RECT']||this['buttonType']==ig['BUTTONTYPE']['OCTOGON']||this['buttonType']==ig['BUTTONTYPE']['PILL']||this['buttonType']==ig['BUTTONTYPE']['CIRCLE']){
_0x110eae=this['strokeStyle'];
_0x4bf20a=this['fillStyle'];
this['down']?(this['downStrokeStyle']&&(_0x110eae=this['downStrokeStyle']),this['downFillStyle']&&(_0x4bf20a=this['downFillStyle'])):this['over']&&(this['overStrokeStyle']&&(_0x110eae=this['overStrokeStyle']),this['overFillStyle']&&(_0x4bf20a=this['overFillStyle']));
_0x584fa2['strokeStyle']=_0x110eae;
_0x584fa2['fillStyle']=_0x4bf20a;
var _0x3dcdc4=!0x1,_0x4ac1b1=!0x1;
_0x110eae&&0x0<this['strokeWidth']&&(_0x4ac1b1=!0x0,_0x584fa2['lineWidth']=this['strokeWidth']);
_0x4bf20a&&(_0x3dcdc4=!0x0);
this['buttonType']==ig['BUTTONTYPE']['SQUARE_RECT']?(_0x3dcdc4&&_0x584fa2['fillRect'](this['rect']['x'],this['rect']['y'],this['rect']['w'],this['rect']['h']),_0x4ac1b1&&_0x584fa2['strokeRect'](this['rect']['x'],this['rect']['y'],this['rect']['w'],this['rect']['h'])):this['buttonType']==ig['BUTTONTYPE']['ROUNDED_RECT']?this['roundRect'](_0x584fa2,this['rect']['x'],this['rect']['y'],this['rect']['w'],this['rect']['h'],this['roundedRadius'],_0x3dcdc4,_0x4ac1b1):this['buttonType']==ig['BUTTONTYPE']['OCTOGON']?this['octogon'](_0x584fa2,this['rect']['x'],this['rect']['y'],this['rect']['w'],this['rect']['h'],this['edgeRadius'],_0x3dcdc4,_0x4ac1b1):this['buttonType']==ig['BUTTONTYPE']['PILL']?this['pill'](_0x584fa2,this['rect']['x'],this['rect']['y'],this['rect']['w'],this['rect']['h'],_0x3dcdc4,_0x4ac1b1):this['buttonType']==ig['BUTTONTYPE']['CIRCLE']&&this['circle'](_0x584fa2,this['rect']['x'],this['rect']['y'],this['rect']['w'],this['rect']['h'],_0x3dcdc4,_0x4ac1b1);

}else this['buttonType']==ig['BUTTONTYPE']['IMAGE']&&null!=this['upImage']?(_0x3dcdc4=this['upImage'],this['down']&&this['downImage']?_0x3dcdc4=this['downImage']:this['over']&&this['overImage']&&(_0x3dcdc4=this['overImage']),_0x4bf20a=-_0x3dcdc4['width']/0x2,_0x110eae=-_0x3dcdc4['height']/0x2,this['antialiasingEnabled']||(_0x4bf20a=this['bitwiseRound'](_0x4bf20a),_0x110eae=this['bitwiseRound'](_0x110eae)),_0x3dcdc4['draw'](_0x4bf20a,_0x110eae)):this['buttonType']==ig['BUTTONTYPE']['ANIMSHEET']&&null!=this['upAnim']&&(_0x3dcdc4=this['upAnim'],this['down']&&this['downAnim']?_0x3dcdc4=this['downAnim']:this['over']&&this['overAnim']&&(_0x3dcdc4=this['overAnim']),_0x4bf20a=-this['animSheet']['width']/0x2,_0x110eae=-this['animSheet']['height']/0x2,this['antialiasingEnabled']||(_0x4bf20a=this['bitwiseRound'](_0x4bf20a),_0x110eae=this['bitwiseRound'](_0x110eae)),_0x3dcdc4['draw'](_0x4bf20a,_0x110eae));
this['image']?(_0x4bf20a=this['imageOffset']['x']-this['image']['width']/0x2,_0x110eae=this['imageOffset']['y']-this['image']['height']/0x2,this['antialiasingEnabled']||(_0x4bf20a=this['bitwiseRound'](_0x4bf20a),_0x110eae=this['bitwiseRound'](_0x110eae)),this['image']['draw'](_0x4bf20a,_0x110eae)):this['anim']&&(_0x4bf20a=this['imageOffset']['x']-this['anim']['sheet']['width']/0x2,_0x110eae=this['imageOffset']['y']-this['anim']['sheet']['height']/0x2,this['antialiasingEnabled']||(_0x4bf20a=this['bitwiseRound'](_0x4bf20a),_0x110eae=this['bitwiseRound'](_0x110eae)),this['anim']['draw'](_0x4bf20a,_0x110eae));
if(this['textShadowDisabled']&&this['text']&&''!=this['text'])if(_0x584fa2['font']=this['textFontSize']+'px\x20'+this['textFont'],_0x584fa2['textAlign']='center',_0x4bf20a=this['textOffset']['x'],_0x110eae=this['textOffset']['y'],_0x110eae+=this['textHeightAdjustment'],this['antialiasingEnabled']||(_0x4bf20a=this['bitwiseRound'](_0x4bf20a),_0x110eae=this['bitwiseRound'](_0x110eae)),_0x584fa2['transform'](this['textScale']['x'],this['textSkew']['x'],this['textSkew']['y'],this['textScale']['y'],_0x4bf20a,_0x110eae),_0x584fa2['rotate'](this['textAngle']),this['textList'])for(_0x4bf20a=0x0;
_0x4bf20a<this['textList']['length'];
_0x4bf20a++)_0x584fa2['fillStyle']=this['getTextColorStr'](),_0x584fa2['fillText'](this['textList'][_0x4bf20a],0x0,0x0),_0x110eae+=this['textLineHeight'];
else _0x584fa2['fillStyle']=this['getTextColorStr'](),_0x584fa2['fillText'](str,0x0,0x0);
_0x584fa2['restore']();
this['textShadowDisabled']||this['drawTextShadow']();

}
},'update':function(){
if(!this['disabled'])if(this['pointerInputOverlap']()||this['keyInputReleased']()){
if(this['over']=this['down']=!0x1,this['scaleMultiplier']=0x1,ig['ua']['mobile']||(this['over']=!0x0,this['scaleMultiplier']=this['overScaleMultiplier']),this['clickInputDetected']()&&(this['down']=!0x0,this['over']=!0x1,this['scaleMultiplier']=this['downScaleMultiplier']),this['clickInputReleased']()||this['keyInputReleased']())this['over']=this['down']=!0x1,this['scaleMultiplier']=0x1,ig['ua']['mobile']||(this['over']=!0x0,this['scaleMultiplier']=this['overScaleMultiplier']),'function'===typeof this['clickedFunction']&&this['clickedFunction']();

}else this['over']=this['down']=!0x1,this['scaleMultiplier']=0x1;

},'pointerInputOverlap':function(){
var _0x5dcfdb=ig['game']['inputPos'];
null==_0x5dcfdb&&(_0x5dcfdb=this['getInputPos']());
if(this['sat']&&0x0<this['detectionPoints']['length']){
var _0x39ab90=[],_0x176480=this['pos']['x']+this['offset']['x'],_0x43bdee=this['pos']['y']+this['offset']['y'];
this['down']?(_0x176480+=this['downOffset']['x'],_0x43bdee+=this['downOffset']['y']):this['over']&&(_0x176480+=this['overOffset']['x'],_0x43bdee+=this['overOffset']['y']);
this['posRelativeTo']&&(_0x176480+=this['posRelativeTo']['pos']['x'],_0x43bdee+=this['posRelativeTo']['pos']['y']);
this['antialiasingEnabled']||(_0x176480=this['bitwiseRound'](_0x176480),_0x43bdee=this['bitwiseRound'](_0x43bdee));
for(var _0x63212b=0x0;
_0x63212b<this['detectionPoints']['length'];
_0x63212b++){
var _0x2fc7ef=this['detectionPoints'][_0x63212b];
_0x39ab90['push']({
'x':_0x176480+_0x2fc7ef['x'],'y':_0x43bdee+_0x2fc7ef['y']
});

}_0x5dcfdb=new ig['SAT']['Shape']([_0x5dcfdb]);
_0x39ab90=new ig['SAT']['Shape'](_0x39ab90);
result=this['sat']['mtvForShapeIntersect'](_0x5dcfdb,_0x39ab90);
return null==result?!0x1:!0x0;

}_0x39ab90={

};
_0x39ab90['x']=_0x5dcfdb['x'];
_0x39ab90['y']=_0x5dcfdb['y'];
_0x39ab90['w']=0x1;
_0x39ab90['h']=0x1;
_0x5dcfdb={

};
_0x5dcfdb['x']=this['pos']['x']+this['detectionRect']['x'];
_0x5dcfdb['y']=this['pos']['y']+this['detectionRect']['y'];
_0x5dcfdb['w']=this['detectionRect']['w'];
_0x5dcfdb['h']=this['detectionRect']['h'];
this['posRelativeTo']&&(_0x5dcfdb['x']+=this['posRelativeTo']['pos']['x'],_0x5dcfdb['y']+=this['posRelativeTo']['pos']['y']);
return this['aabbCheck'](_0x39ab90,_0x5dcfdb)?!0x0:!0x1;

},'keyInputReleased':function(){
return ig['input']['released'](this['keyStateName'])?!0x0:!0x1;

},'clickInputDetected':function(){
return ig['input']['state'](this['clickStateName'])?!0x0:!0x1;

},'clickInputReleased':function(){
return ig['input']['released'](this['clickStateName'])?!0x0:!0x1;

},'show':function(){
this['hidden']&&(this['hidden']=!0x1);

},'hide':function(){
this['hidden']||(this['hidden']=!0x0);

},'enable':function(){
this['disabled']&&(this['disabled']=!0x1);

},'disable':function(){
this['disabled']||(this['disabled']=!0x0);

},'recalculateDetectionRect':function(){
var _0x4a8fc1=this['rect']['w']/0x2-Math['abs'](Math['cos'](this['angle'])*(this['rect']['w']/0x2)),_0x5dff67=Math['abs'](Math['sin'](this['angle'])*(this['rect']['w']/0x2))-Math['abs'](Math['sin'](this['angle'])*(this['rect']['h']/0x2)),_0x4a8fc1=Math['abs'](_0x4a8fc1),_0x5dff67=Math['abs'](_0x5dff67);
_0x4a8fc1>this['rect']['w']/0x2-this['rect']['h']/0x2&&(_0x4a8fc1=this['rect']['w']/0x2-this['rect']['h']/0x2);
this['detectionRect']['x']=this['rect']['x']+_0x4a8fc1;
this['detectionRect']['y']=this['rect']['y']-_0x5dff67;
this['detectionRect']['w']=this['rect']['w']-0x2*_0x4a8fc1;
this['detectionRect']['h']=this['rect']['h']+0x2*_0x5dff67;
this['detectionRect']['x']=this['detectionRect']['x']+this['detectionRect']['w']/0x2-this['detectionRect']['w']/0x2*this['scale']['x'];
this['detectionRect']['y']=this['detectionRect']['y']+this['detectionRect']['h']/0x2-this['detectionRect']['h']/0x2*this['scale']['y'];
this['detectionRect']['w']*=this['scale']['x'];
this['detectionRect']['h']*=this['scale']['y'];
0x0>this['detectionRect']['w']&&(this['detectionRect']['x']+=this['detectionRect']['w'],this['detectionRect']['w']*=-0x1);
0x0>this['detectionRect']['h']&&(this['detectionRect']['y']+=this['detectionRect']['h'],this['detectionRect']['h']*=-0x1);

},'recalculateDetectionPoints':function(){
if(0x0!=this['points']['length']){
this['detectionPoints']=[];
for(var _0x56ae97=0x0;
_0x56ae97<this['points']['length'];
_0x56ae97++){
var _0x359f22=this['rotatePointAroundOrigin'](this['angle'],this['points'][_0x56ae97]);
_0x359f22['x']*=this['scale']['x'];
_0x359f22['y']*=this['scale']['y'];
this['detectionPoints']['push'](_0x359f22);

}
}
},'rotatePointAroundOrigin':function(_0x3491d2,_0x3fc295){
var _0x8e8f56=Math['sin'](_0x3491d2),_0x2af23c=Math['cos'](_0x3491d2);
return{
'x':_0x3fc295['x']*_0x2af23c+_0x3fc295['y']*_0x8e8f56,'y':-_0x3fc295['x']*_0x8e8f56+_0x3fc295['y']*_0x2af23c
};

},'drawBtnShadow':function(){
var _0x5122c4=ig['system']['context'],_0x288922=this['pos']['x']+this['offset']['x']+this['btnShadowOffset']['x'],_0x48ebb9=this['pos']['y']+this['offset']['y']+this['btnShadowOffset']['y'];
this['posRelativeTo']&&(_0x288922+=this['posRelativeTo']['pos']['x'],_0x48ebb9+=this['posRelativeTo']['pos']['y']);
this['antialiasingEnabled']||(_0x288922=this['bitwiseRound'](_0x288922),_0x48ebb9=this['bitwiseRound'](_0x48ebb9));
_0x5122c4['save']();
_0x5122c4['globalAlpha']=this['alpha'];
_0x5122c4['transform'](this['scale']['x'],this['skew']['x'],this['skew']['y'],this['scale']['y'],_0x288922,_0x48ebb9);
_0x5122c4['rotate'](this['angle']);
if(this['buttonType']==ig['BUTTONTYPE']['ROUNDED_RECT']||this['buttonType']==ig['BUTTONTYPE']['SQUARE_RECT']||this['buttonType']==ig['BUTTONTYPE']['OCTOGON']||this['buttonType']==ig['BUTTONTYPE']['PILL']||this['buttonType']==ig['BUTTONTYPE']['CIRCLE'])if(_0x5122c4['strokeStyle']=this['strokeStyle'],_0x5122c4['fillStyle']=this['btnShadowColor'],_0x48ebb9=_0x288922=!0x1,this['strokeStyle']&&0x0<this['strokeWidth']&&(_0x48ebb9=!0x0,_0x5122c4['lineWidth']=this['strokeWidth']),this['fillStyle']&&(_0x288922=!0x0),this['buttonType']==ig['BUTTONTYPE']['SQUARE_RECT'])if(_0x288922&&_0x48ebb9){
var _0x48ebb9=this['rect']['x']-(this['strokeWidth']-0x1)/0x2,_0x427e03=this['rect']['y']-(this['strokeWidth']-0x1)/0x2,_0x39b371=this['rect']['w']+(this['strokeWidth']-0x1),_0x25bf74=this['rect']['h']+(this['strokeWidth']-0x1);
this['antialiasingEnabled']||(_0x48ebb9=this['bitwiseRound'](_0x48ebb9),_0x427e03=this['bitwiseRound'](_0x427e03),_0x39b371=this['bitwiseRound'](_0x39b371),_0x25bf74=this['bitwiseRound'](_0x25bf74));
_0x5122c4['fillRect'](_0x48ebb9,_0x427e03,_0x39b371,_0x25bf74);

}else _0x288922&&!_0x48ebb9?_0x5122c4['fillRect'](this['rect']['x'],this['rect']['y'],this['rect']['w'],this['rect']['h']):!_0x288922&&_0x48ebb9&&_0x5122c4['strokeRect'](this['rect']['x'],this['rect']['y'],this['rect']['w'],this['rect']['h']);
else this['buttonType']==ig['BUTTONTYPE']['ROUNDED_RECT']?(_0x48ebb9=this['rect']['x']-(this['strokeWidth']-0x1)/0x2,_0x427e03=this['rect']['y']-(this['strokeWidth']-0x1)/0x2,_0x39b371=this['rect']['w']+(this['strokeWidth']-0x1),_0x25bf74=this['rect']['h']+(this['strokeWidth']-0x1),this['antialiasingEnabled']||(_0x48ebb9=this['bitwiseRound'](_0x48ebb9),_0x427e03=this['bitwiseRound'](_0x427e03),_0x39b371=this['bitwiseRound'](_0x39b371),_0x25bf74=this['bitwiseRound'](_0x25bf74)),this['roundRect'](_0x5122c4,_0x48ebb9,_0x427e03,_0x39b371,_0x25bf74,0x2*this['roundedRadius'],_0x288922,!0x1)):this['buttonType']==ig['BUTTONTYPE']['OCTOGON']?(_0x48ebb9=this['rect']['x']-(this['strokeWidth']-0x1)/0x2,_0x427e03=this['rect']['y']-(this['strokeWidth']-0x1)/0x2,_0x39b371=this['rect']['w']+(this['strokeWidth']-0x1),_0x25bf74=this['rect']['h']+(this['strokeWidth']-0x1),this['antialiasingEnabled']||(_0x48ebb9=this['bitwiseRound'](_0x48ebb9),_0x427e03=this['bitwiseRound'](_0x427e03),_0x39b371=this['bitwiseRound'](_0x39b371),_0x25bf74=this['bitwiseRound'](_0x25bf74)),this['octogon'](_0x5122c4,_0x48ebb9,_0x427e03,_0x39b371,_0x25bf74,0x2*this['edgeRadius'],_0x288922,!0x1)):this['buttonType']==ig['BUTTONTYPE']['PILL']?(_0x48ebb9=this['rect']['x']-(this['strokeWidth']-0x1)/0x2,_0x427e03=this['rect']['y']-(this['strokeWidth']-0x1)/0x2,_0x39b371=this['rect']['w']+(this['strokeWidth']-0x1),_0x25bf74=this['rect']['h']+(this['strokeWidth']-0x1),this['antialiasingEnabled']||(_0x48ebb9=this['bitwiseRound'](_0x48ebb9),_0x427e03=this['bitwiseRound'](_0x427e03),_0x39b371=this['bitwiseRound'](_0x39b371),_0x25bf74=this['bitwiseRound'](_0x25bf74)),this['pill'](_0x5122c4,_0x48ebb9,_0x427e03,_0x39b371,_0x25bf74,_0x288922,!0x1)):this['buttonType']==ig['BUTTONTYPE']['CIRCLE']&&(_0x48ebb9=this['rect']['x']-(this['strokeWidth']-0x1)/0x2,_0x427e03=this['rect']['y']-(this['strokeWidth']-0x1)/0x2,_0x39b371=this['rect']['w']+(this['strokeWidth']-0x1),_0x25bf74=this['rect']['h']+(this['strokeWidth']-0x1),this['antialiasingEnabled']||(_0x48ebb9=this['bitwiseRound'](_0x48ebb9),_0x427e03=this['bitwiseRound'](_0x427e03),_0x39b371=this['bitwiseRound'](_0x39b371),_0x25bf74=this['bitwiseRound'](_0x25bf74)),this['circle'](_0x5122c4,_0x48ebb9,_0x427e03,_0x39b371,_0x25bf74,_0x288922,!0x1));
_0x5122c4['restore']();

},'drawTextShadow':function(){
var _0x19afa4=ig['system']['context'],_0x3a0278=this['pos']['x']+this['offset']['x']+this['textShadowOffset']['x'],_0x37c533=this['pos']['y']+this['offset']['y']+this['textShadowOffset']['y'];
this['down']?(_0x3a0278+=this['downOffset']['x'],_0x37c533+=this['downOffset']['y']):this['over']&&(_0x3a0278+=this['overOffset']['x'],_0x37c533+=this['overOffset']['y']);
this['posRelativeTo']&&(_0x3a0278+=this['posRelativeTo']['pos']['x'],_0x37c533+=this['posRelativeTo']['pos']['y']);
this['antialiasingEnabled']||(_0x3a0278=this['bitwiseRound'](_0x3a0278),_0x37c533=this['bitwiseRound'](_0x37c533));
_0x19afa4['save']();
_0x19afa4['globalAlpha']=this['alpha'];
_0x19afa4['transform'](this['scale']['x']*this['scaleMultiplier'],this['skew']['x'],this['skew']['y'],this['scale']['y']*this['scaleMultiplier'],_0x3a0278,_0x37c533);
_0x19afa4['rotate'](this['angle']);
if(this['text']&&''!=this['text'])if(_0x19afa4['font']=this['textFontSize']+'px\x20'+this['textFont'],_0x19afa4['textAlign']='center',_0x3a0278=this['textOffset']['x'],_0x37c533=this['textOffset']['y'],_0x37c533+=this['textHeightAdjustment'],this['antialiasingEnabled']||(_0x3a0278=this['bitwiseRound'](_0x3a0278),_0x37c533=this['bitwiseRound'](_0x37c533)),_0x19afa4['transform'](this['textScale']['x'],this['textSkew']['x'],this['textSkew']['y'],this['textScale']['y'],_0x3a0278,_0x37c533),_0x19afa4['rotate'](this['textAngle']),this['textList'])for(_0x3a0278=0x0;
_0x3a0278<this['textList']['length'];
_0x3a0278++)_0x19afa4['fillStyle']=this['textShadowColor'],_0x19afa4['fillText'](this['textList'][_0x3a0278],0x0,0x0),_0x37c533+=this['textLineHeight'];
else _0x19afa4['fillStyle']=this['textShadowColor'],_0x19afa4['fillText'](str,0x0,0x0);
_0x19afa4['restore']();
_0x3a0278=this['pos']['x']+this['offset']['x'];
_0x37c533=this['pos']['y']+this['offset']['y'];
this['down']?(_0x3a0278+=this['downOffset']['x'],_0x37c533+=this['downOffset']['y']):this['over']&&(_0x3a0278+=this['overOffset']['x'],_0x37c533+=this['overOffset']['y']);
this['posRelativeTo']&&(_0x3a0278+=this['posRelativeTo']['pos']['x'],_0x37c533+=this['posRelativeTo']['pos']['y']);
this['antialiasingEnabled']||(_0x3a0278=this['bitwiseRound'](_0x3a0278),_0x37c533=this['bitwiseRound'](_0x37c533));
_0x19afa4['save']();
_0x19afa4['globalAlpha']=this['alpha'];
_0x19afa4['transform'](this['scale']['x']*this['scaleMultiplier'],this['skew']['x'],this['skew']['y'],this['scale']['y']*this['scaleMultiplier'],_0x3a0278,_0x37c533);
_0x19afa4['rotate'](this['angle']);
if(this['text']&&''!=this['text'])if(_0x19afa4['font']=this['textFontSize']+'px\x20'+this['textFont'],_0x19afa4['textAlign']='center',_0x3a0278=this['textOffset']['x'],_0x37c533=this['textOffset']['y'],_0x37c533+=this['textHeightAdjustment'],this['antialiasingEnabled']||(_0x3a0278=this['bitwiseRound'](_0x3a0278),_0x37c533=this['bitwiseRound'](_0x37c533)),_0x19afa4['transform'](this['textScale']['x'],this['textSkew']['x'],this['textSkew']['y'],this['textScale']['y'],_0x3a0278,_0x37c533),_0x19afa4['rotate'](this['textAngle']),this['textList'])for(_0x3a0278=0x0;
_0x3a0278<this['textList']['length'];
_0x3a0278++)_0x19afa4['fillStyle']=this['getTextColorStr'](),_0x19afa4['fillText'](this['textList'][_0x3a0278],0x0,0x0),_0x37c533+=this['textLineHeight'];
else _0x19afa4['fillStyle']=this['getTextColorStr'](),_0x19afa4['fillText'](str,0x0,0x0);
_0x19afa4['restore']();

},'aabbCheck':function(_0x337fdf,_0x285f6a){
return _0x337fdf['x']+_0x337fdf['w']>_0x285f6a['x']&&_0x337fdf['x']<_0x285f6a['x']+_0x285f6a['w']&&_0x337fdf['y']+_0x337fdf['h']>_0x285f6a['y']&&_0x337fdf['y']<_0x285f6a['y']+_0x285f6a['h']?!0x0:!0x1;

},'wrapText':function(_0x1d9007,_0x1ebb06){
var _0xeeedc=ig['system']['context'];
_0xeeedc['font']=this['textFontSize']+'px\x20'+this['textFont'];
for(var _0x571bb6=_0x1d9007['split']('\x20'),_0x599de8='',_0x5a621c=[],_0x397078=0x0;
_0x397078<_0x571bb6['length'];
_0x397078++){
var _0x21ff3f=_0x599de8+_0x571bb6[_0x397078]+'\x20';
_0xeeedc['measureText'](_0x21ff3f)['width']>_0x1ebb06&&0x0<_0x397078?(_0x5a621c['push'](_0x599de8),_0x599de8=_0x571bb6[_0x397078]+'\x20'):_0x599de8=_0x21ff3f;

}_0x5a621c['push'](_0x599de8);
return _0x5a621c;

},'roundRect':function(_0x4634f2,_0x404770,_0x1908a8,_0xa265fe,_0x5bef93,_0x2baaa8,_0x563b35,_0x400f27){
'undefined'==typeof _0x400f27&&(_0x400f27=!0x0);
'undefined'===typeof _0x2baaa8&&(_0x2baaa8=0x5);
_0x4634f2['beginPath']();
_0x4634f2['moveTo'](_0x404770+_0x2baaa8,_0x1908a8);
_0x4634f2['lineTo'](_0x404770+_0xa265fe-_0x2baaa8,_0x1908a8);
_0x4634f2['quadraticCurveTo'](_0x404770+_0xa265fe,_0x1908a8,_0x404770+_0xa265fe,_0x1908a8+_0x2baaa8);
_0x4634f2['lineTo'](_0x404770+_0xa265fe,_0x1908a8+_0x5bef93-_0x2baaa8);
_0x4634f2['quadraticCurveTo'](_0x404770+_0xa265fe,_0x1908a8+_0x5bef93,_0x404770+_0xa265fe-_0x2baaa8,_0x1908a8+_0x5bef93);
_0x4634f2['lineTo'](_0x404770+_0x2baaa8,_0x1908a8+_0x5bef93);
_0x4634f2['quadraticCurveTo'](_0x404770,_0x1908a8+_0x5bef93,_0x404770,_0x1908a8+_0x5bef93-_0x2baaa8);
_0x4634f2['lineTo'](_0x404770,_0x1908a8+_0x2baaa8);
_0x4634f2['quadraticCurveTo'](_0x404770,_0x1908a8,_0x404770+_0x2baaa8,_0x1908a8);
_0x4634f2['closePath']();
_0x400f27&&_0x4634f2['stroke']();
_0x563b35&&_0x4634f2['fill']();

},'octogon':function(_0x371da1,_0x5d7232,_0x52be0c,_0x1d0be3,_0xc19b6b,_0x4c0a13,_0x24b8a8,_0x4c822d){
'undefined'==typeof _0x4c822d&&(_0x4c822d=!0x0);
'undefined'===typeof _0x4c0a13&&(_0x4c0a13=0x5);
_0x371da1['beginPath']();
_0x371da1['moveTo'](_0x5d7232+_0x4c0a13,_0x52be0c);
_0x371da1['lineTo'](_0x5d7232+_0x1d0be3-_0x4c0a13,_0x52be0c);
_0x371da1['lineTo'](_0x5d7232+_0x1d0be3,_0x52be0c+_0x4c0a13);
_0x371da1['lineTo'](_0x5d7232+_0x1d0be3,_0x52be0c+_0xc19b6b-_0x4c0a13);
_0x371da1['lineTo'](_0x5d7232+_0x1d0be3-_0x4c0a13,_0x52be0c+_0xc19b6b);
_0x371da1['lineTo'](_0x5d7232+_0x4c0a13,_0x52be0c+_0xc19b6b);
_0x371da1['lineTo'](_0x5d7232,_0x52be0c+_0xc19b6b-_0x4c0a13);
_0x371da1['lineTo'](_0x5d7232,_0x52be0c+_0x4c0a13);
_0x371da1['lineTo'](_0x5d7232+_0x4c0a13,_0x52be0c);
_0x371da1['closePath']();
_0x4c822d&&_0x371da1['stroke']();
_0x24b8a8&&_0x371da1['fill']();

},'pill':function(_0x1ff7f7,_0x3e9f81,_0x232503,_0x4ece90,_0x388d64,_0xe730cb,_0x3755f6){
'undefined'==typeof _0x3755f6&&(_0x3755f6=!0x0);
var _0x53913c=_0x388d64/0x2;
_0x1ff7f7['beginPath']();
_0x1ff7f7['arc'](_0x3e9f81+_0x53913c,_0x232503+_0x53913c,_0x53913c,0.5*Math['PI'],1.5*Math['PI']);
_0x1ff7f7['lineTo'](_0x3e9f81+_0x4ece90-_0x53913c,_0x232503);
_0x1ff7f7['arc'](_0x3e9f81+_0x4ece90-_0x53913c,_0x232503+_0x53913c,_0x53913c,1.5*Math['PI'],0.5*Math['PI']);
_0x1ff7f7['lineTo'](_0x3e9f81+_0x53913c,_0x232503+_0x388d64);
_0x1ff7f7['closePath']();
_0x3755f6&&_0x1ff7f7['stroke']();
_0xe730cb&&_0x1ff7f7['fill']();

},'circle':function(_0x16fd92,_0xbc9ed5,_0x3f620d,_0x396bf7,_0x5a561f,_0x26ac59,_0x415498){
_0x396bf7=this['rect']['h']/0x2;
_0xbc9ed5=this['rect']['x']+this['rect']['w']/0x2;
_0x3f620d=this['rect']['y']+_0x396bf7;
_0x16fd92['beginPath']();
_0x16fd92['arc'](_0xbc9ed5,_0x3f620d,_0x396bf7,0x0,0x2*Math['PI']);
_0x16fd92['closePath']();
_0x415498&&_0x16fd92['stroke']();
_0x26ac59&&_0x16fd92['fill']();

},'bitwiseRound':function(_0x4b5ff1){
return 0.5+_0x4b5ff1<<0x0;

},'getInputPos':function(){
var _0x65fd22={
'x':0x0,'y':0x0
};
ig['ua']['mobile']?(_0x65fd22['x']=ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x']+ig['game']['screen']['x'],_0x65fd22['y']=ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y']):(_0x65fd22['x']=ig['input']['mouse']['x']/ ig['sizeHandler']['getMultiplier']()+ig['game']['screen']['x'],_0x65fd22['y']=ig['input']['mouse']['y']/ ig['sizeHandler']['getMultiplier']());
return _0x65fd22;

},'getTextColorStr':function(){
return'rgba('+this['textColor']['r']+','+this['textColor']['g']+','+this['textColor']['b']+','+this['textAlpha']+')';

}
});
ig['BUTTONTYPE']={
'LABEL_ONLY':0x0,'SQUARE_RECT':0x1,'ROUNDED_RECT':0x2,'OCTOGON':0x3,'PILL':0x4,'CIRCLE':0x5,'IMAGE':0x6,'ANIMSHEET':0x7
};

});
ig['baked']=!0x0;
ig['module']('game.entities.fade-transition')['requires']('impact.impact')['defines'](function(){
EntityFadeTransition=ig['Entity']['extend']({
'zIndex':0x4e20,'overlayAlpha':0x1,'transitionDuration':0.2,'transitionTime':0x0,'transitionFadein':!0x1,'transitionFadeout':!0x1,'transitionEndFunction':null,'init':function(_0x188901,_0x285fc2,_0x128961){
this['parent'](_0x188901,_0x285fc2,_0x128961);

},'draw':function(){
this['drawTransition']();

},'update':function(){
if(this['transitionFadein']){
var _0x3a0523=ig['system']['clock']['delta']()-this['transitionTime'],_0x3a0523=_0x3a0523/this['transitionDuration'];
0x1<_0x3a0523&&(_0x3a0523=0x1);
this['overlayAlpha']=0x1-_0x3a0523;
0x1<=_0x3a0523&&(this['transitionFadein']=!0x1,this['transitionEndFunction']&&this['transitionEndFunction']());

}else this['transitionFadeout']&&(_0x3a0523=ig['system']['clock']['delta']()-this['transitionTime'],_0x3a0523/=this['transitionDuration'],0x1<_0x3a0523&&(_0x3a0523=0x1),this['overlayAlpha']=_0x3a0523,0x1<=_0x3a0523&&(this['transitionFadeout']=!0x1,this['transitionEndFunction']&&this['transitionEndFunction']()));

},'drawTransition':function(){
if(this['transitionFadein']||this['transitionFadeout'])ig['system']['context']['globalAlpha']=this['overlayAlpha'],ig['system']['context']['fillStyle']='#000000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['globalAlpha']=0x1;

},'startFadeinTransition':function(){
this['transitionFadein']||(this['transitionFadein']=!0x0,this['transitionTime']=ig['system']['clock']['delta']());

},'startFadeoutTransition':function(){
this['transitionFadeout']||(this['transitionFadeout']=!0x0,this['transitionTime']=ig['system']['clock']['delta']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.options-popout')['requires']('impact.entity','plugins.button')['defines'](function(){
EntityOptionsPopout=ig['Entity']['extend']({
'zIndex':0x2af8,'bgAlpha':0x0,'alpha':0x1,'transitionDuration':0.2,'transitionTime':0x0,'transitionIn':!0x1,'transitionOut':!0x1,'hidden':!0x0,'offset':{
'x':0x0,'y':0x0
},'relStartPos':{
'x':0x0,'y':0x0
},'endPos':{
'x':0x0,'y':0x0
},'bgImage':new ig['Image']('media/graphics/game/backgrounds/popup-base.png'),'bgImageOffset':{
'x':0x0,'y':0x0
},'buttonImage':new ig['Image']('media/graphics/game/ui/generic-button.png'),'musicImage':new ig['Image']('media/graphics/game/ui/icon-music.png'),'soundImage':new ig['Image']('media/graphics/game/ui/icon-sfx.png'),'backButton':null,'musicLabelPos':{
'x':-0xa0,'y':0x82
},'soundLabelPos':{
'x':-0xa0,'y':0xd2
},'musicBarRect':{
'x':0x14,'y':0x82,'w':0xfa,'h':0x10
},'soundBarRect':{
'x':0x14,'y':0xd2,'w':0xfa,'h':0x10
},'barImage':new ig['Image']('media/graphics/game/ui/slider-base.png'),'barWidth':0x10,'barHeight':0x93,'knobImage':new ig['Image']('media/graphics/game/ui/slider-knob.png'),'knobWidth':0x1a,'knobHeight':0x21,'lockToMusicRect':!0x1,'lockToSoundRect':!0x1,'hasTutorialButton':!0x1,'tutorialButton':null,'control':null,'pointer':null,'init':function(_0x5bee7d,_0x1c818f,_0x1e2ffe){
this['parent'](_0x5bee7d,_0x1c818f,_0x1e2ffe);

},'ready':function(){
this['control']=ig['game']['getEntitiesByType'](EntityGameControl)[0x0];
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
this['control']||(this['control']=ig['game']['getEntitiesByType'](EntityHomeControl)[0x0]);
'function'==typeof this['control']['playTutorial']&&(this['hasTutorialButton']=!0x0);
this['relStartPos']['y']=-ig['system']['height'];
this['endPos']['x']=ig['system']['width']/0x2;
this['endPos']['y']=ig['system']['height']/0x2;
this['pos']['x']=this['endPos']['x']+this['relStartPos']['x'];
this['pos']['y']=this['endPos']['y']+this['relStartPos']['y'];
this['bgImageOffset']['x']=-this['bgImage']['width']/0x2+0xa;
this['bgImageOffset']['y']=-this['bgImage']['height']/0x2;
var _0x481e63=this['buttonImage']['width'],_0x3dd286=this['buttonImage']['height'],_0x2e9db3=new ig['Button'](this);
_0x2e9db3['setPos']({
'x':0x0,'y':0x96
});
_0x2e9db3['posRelativeTo']=this;
_0x2e9db3['setRect']({
'x':-_0x481e63/0x2,'y':-_0x3dd286/0x2,'w':_0x481e63,'h':_0x3dd286
});
_0x2e9db3['setFont'](0x28,'NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif');
var _0x5e3b84=_STRINGS['UI']['BACK'],_0x5e3b84=_0x5e3b84['split']('')['join'](String['fromCharCode'](0x200a));
_0x2e9db3['setText'](_0x5e3b84);
_0x2e9db3['textOffset']['x']=0x2;
_0x2e9db3['textColor']={
'r':0x0,'g':0x0,'b':0x0
};
_0x2e9db3['clickedFunction']=this['backButtonPressed']['bind'](this);
_0x2e9db3['downOffset']={
'x':0x0,'y':0x2
};
_0x2e9db3['overScaleMultiplier']=0x1;
_0x2e9db3['downScaleMultiplier']=0x1;
_0x2e9db3['buttonType']=ig['BUTTONTYPE']['IMAGE'];
_0x2e9db3['setImage'](this['buttonImage']);
this['backButton']=_0x2e9db3;
this['hasTutorialButton']?(_0x2e9db3=new ig['Button'](this),_0x2e9db3['setPos']({
'x':0x0,'y':0x46
}),_0x2e9db3['posRelativeTo']=this,_0x2e9db3['setRect']({
'x':-_0x481e63/0x2,'y':-_0x3dd286/0x2,'w':_0x481e63,'h':_0x3dd286
}),_0x2e9db3['setFont'](0x28,'NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif'),_0x5e3b84=_STRINGS['UI']['TUTORIAL'],_0x5e3b84=_0x5e3b84['split']('')['join'](String['fromCharCode'](0x200a)),_0x2e9db3['setText'](_0x5e3b84),_0x2e9db3['textOffset']['x']=0x2,_0x2e9db3['textColor']={
'r':0x0,'g':0x0,'b':0x0
},_0x2e9db3['clickedFunction']=this['tutorialButtonPressed']['bind'](this),_0x2e9db3['downOffset']={
'x':0x0,'y':0x2
},_0x2e9db3['overScaleMultiplier']=0x1,_0x2e9db3['downScaleMultiplier']=0x1,_0x2e9db3['buttonType']=ig['BUTTONTYPE']['IMAGE'],_0x2e9db3['setImage'](this['buttonImage']),this['tutorialButton']=_0x2e9db3):this['backButton']['setPos']({
'x':0x0,'y':0x6e
});

},'draw':function(){
if(!this['hidden']){
var _0x2c1190=ig['system']['context'];
0x0<this['bgAlpha']&&(_0x2c1190['save'](),_0x2c1190['globalAlpha']=this['bgAlpha'],_0x2c1190['fillStyle']='#000000',_0x2c1190['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x2c1190['restore']());
var _0x51ffc9=this['pos']['x']+this['bgImageOffset']['x'],_0x3712b7=this['pos']['y']+this['bgImageOffset']['y'];
_0x2c1190['save']();
_0x2c1190['globalAlpha']=this['alpha'];
this['bgImage']['draw'](_0x51ffc9,_0x3712b7);
_0x2c1190['restore']();
this['tutorialButton']&&this['tutorialButton']['draw']();
this['backButton']['draw']();
_0x51ffc9=_STRINGS['UI']['OPTIONS'];
_0x51ffc9=_0x51ffc9['split']('')['join'](String['fromCharCode'](0x200a));
_0x2c1190['fillStyle']='#ffffff';
_0x2c1190['font']='60px\x20NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif';
_0x2c1190['textAlign']='center';
_0x2c1190['fillText'](_0x51ffc9,this['pos']['x'],_0x3712b7+0x5a);
_0x51ffc9=this['pos']['x']+this['musicLabelPos']['x'];
_0x3712b7=this['pos']['y']+this['bgImageOffset']['y']+this['musicLabelPos']['y'];
this['musicImage']['draw'](_0x51ffc9-this['musicImage']['width']/0x2,_0x3712b7-this['musicImage']['height']/0x2);
_0x51ffc9=this['pos']['x']+this['soundLabelPos']['x'];
_0x3712b7=this['pos']['y']+this['bgImageOffset']['y']+this['soundLabelPos']['y'];
this['soundImage']['draw'](_0x51ffc9-this['soundImage']['width']/0x2,_0x3712b7-this['soundImage']['height']/0x2);
var _0x2c1190=this['soundBarRect']['w'],_0x11071d=this['soundBarRect']['h'],_0x51ffc9=this['pos']['x']+this['soundBarRect']['x']-_0x2c1190/0x2,_0x3712b7=this['pos']['y']+this['bgImageOffset']['y']+this['soundBarRect']['y']-_0x11071d/0x2,_0x1974c7=ig['game']['sfxVolume'];
this['barImage']['draw'](_0x51ffc9,_0x3712b7);
_0x51ffc9=_0x51ffc9-this['knobWidth']/0x2+_0x1974c7*_0x2c1190;
_0x3712b7=_0x3712b7+_0x11071d/0x2-this['knobHeight']/0x2;
this['knobImage']['draw'](_0x51ffc9,_0x3712b7);
_0x2c1190=this['musicBarRect']['w'];
_0x11071d=this['musicBarRect']['h'];
_0x51ffc9=this['pos']['x']+this['musicBarRect']['x']-_0x2c1190/0x2;
_0x3712b7=this['pos']['y']+this['bgImageOffset']['y']+this['musicBarRect']['y']-_0x11071d/0x2;
_0x1974c7=ig['game']['musicVolume'];
this['barImage']['draw'](_0x51ffc9,_0x3712b7);
_0x51ffc9=_0x51ffc9-this['knobWidth']/0x2+_0x1974c7*_0x2c1190;
_0x3712b7=_0x3712b7+_0x11071d/0x2-this['knobHeight']/0x2;
this['knobImage']['draw'](_0x51ffc9,_0x3712b7);

}
},'update':function(){
if(!this['hidden']){
if(this['transitionIn']){
var _0x1952d6=ig['system']['clock']['delta']()-this['transitionTime'],_0x1952d6=_0x1952d6/this['transitionDuration'];
0x1<_0x1952d6&&(_0x1952d6=0x1);
this['alpha']=_0x1952d6;
this['bgAlpha']=0.75*_0x1952d6;
if(0.8>_0x1952d6){
var _0x14d5ee=_0x1952d6/0.8;
this['offset']['x']=(0x1-_0x14d5ee)*this['relStartPos']['x'];
this['offset']['y']=(0x1-_0x14d5ee)*this['relStartPos']['y'];

}else 0x1>_0x1952d6?(_0x14d5ee=(_0x1952d6-0.8)/0.2*Math['PI'],this['offset']['x']=-0.05*this['relStartPos']['x']*Math['sin'](_0x14d5ee),this['offset']['y']=-0.05*this['relStartPos']['y']*Math['sin'](_0x14d5ee)):(this['offset']['x']=0x0,this['offset']['y']=0x0);
0x1<=_0x1952d6&&(this['transitionIn']=!0x1,this['showDone']());
this['pos']['x']=this['endPos']['x']+this['offset']['x'];
this['pos']['y']=this['endPos']['y']+this['offset']['y'];

}else this['transitionOut']&&(_0x1952d6=ig['system']['clock']['delta']()-this['transitionTime'],_0x1952d6/=this['transitionDuration'],0x1<_0x1952d6&&(_0x1952d6=0x1),this['alpha']=0x1-_0x1952d6,this['bgAlpha']=0.75*(0x1-_0x1952d6),0x1>_0x1952d6?(this['offset']['x']=_0x1952d6*this['relStartPos']['x'],this['offset']['y']=_0x1952d6*this['relStartPos']['y']):(this['offset']['x']=this['relStartPos']['x'],this['offset']['y']=this['relStartPos']['y']),0x1<=_0x1952d6&&(this['transitionOut']=!0x1,this['hideDone']()),this['pos']['x']=this['endPos']['x']+this['offset']['x'],this['pos']['y']=this['endPos']['y']+this['offset']['y']);
this['tutorialButton']&&this['tutorialButton']['update']();
this['backButton']['update']();
this['checkClicks']();

}
},'show':function(){
this['hidden']&&!this['transitionIn']&&(this['transitionIn']=!0x0,this['transitionTime']=ig['system']['clock']['delta'](),this['hidden']=!0x1);

},'showDone':function(){

},'hide':function(){
this['transitionOut']||(this['transitionOut']=!0x0,this['transitionTime']=ig['system']['clock']['delta']());

},'hideDone':function(){
this['hidden']=!0x0;

},'checkClicks':function(){
var _0x151bb2=this['pos']['x'],_0x4a1a0c=this['pos']['y']+this['bgImageOffset']['y'];
if(!this['lockToSoundRect']&&!this['lockToMusicRect']&&this['pointer']['firstClick']&&!this['pointer']['isReleased']){
this['pointer']['refreshPos']();
var _0x4129ed={

};
_0x4129ed['x']=this['pointer']['pos']['x'];
_0x4129ed['y']=this['pointer']['pos']['y'];
_0x4129ed['w']=this['pointer']['size']['x'];
_0x4129ed['h']=this['pointer']['size']['y'];
var _0x25869b={

};
_0x25869b['x']=_0x151bb2+this['soundBarRect']['x']-this['soundBarRect']['w']/0x2;
_0x25869b['y']=_0x4a1a0c+this['soundBarRect']['y'];
_0x25869b['w']=this['soundBarRect']['w'];
_0x25869b['h']=this['soundBarRect']['h'];
var _0x3a7eaf={

};
_0x3a7eaf['x']=_0x151bb2+this['musicBarRect']['x']-this['musicBarRect']['w']/0x2;
_0x3a7eaf['y']=_0x4a1a0c+this['musicBarRect']['y'];
_0x3a7eaf['w']=this['musicBarRect']['w'];
_0x3a7eaf['h']=this['musicBarRect']['h'];
this['aabbCheck'](_0x4129ed,_0x25869b)?this['lockToSoundRect']=!0x0:this['aabbCheck'](_0x4129ed,_0x3a7eaf)&&(this['lockToMusicRect']=!0x0);

}else this['pointer']['isReleased']&&(this['lockToMusicRect']=this['lockToSoundRect']=!0x1,this['pointer']['refreshPos'](),_0x4129ed={

},_0x4129ed['x']=this['pointer']['pos']['x'],_0x4129ed['y']=this['pointer']['pos']['y'],_0x4129ed['w']=this['pointer']['size']['x'],_0x4129ed['h']=this['pointer']['size']['y'],_0x25869b={

},_0x25869b['x']=_0x151bb2+this['soundBarRect']['x']-this['soundBarRect']['w']/0x2,_0x25869b['y']=_0x4a1a0c+this['soundBarRect']['y'],_0x25869b['w']=this['soundBarRect']['w'],_0x25869b['h']=this['soundBarRect']['h'],_0x3a7eaf={

},_0x3a7eaf['x']=_0x151bb2+this['musicBarRect']['x']-this['musicBarRect']['w']/0x2,_0x3a7eaf['y']=_0x4a1a0c+this['musicBarRect']['y'],_0x3a7eaf['w']=this['musicBarRect']['w'],_0x3a7eaf['h']=this['musicBarRect']['h'],this['aabbCheck'](_0x4129ed,_0x25869b)?ig['soundHandler']['sfxPlayer']['play']('buttonSound'):this['aabbCheck'](_0x4129ed,_0x3a7eaf)&&ig['soundHandler']['sfxPlayer']['play']('buttonSound'));
this['lockToSoundRect']?(_0x151bb2=this['pointer']['pos']['x']+this['pointer']['size']['x']/0x2-(_0x151bb2+this['soundBarRect']['x']-this['soundBarRect']['w']/0x2),0x0>_0x151bb2&&(_0x151bb2=0x0),_0x151bb2>this['soundBarRect']['w']&&(_0x151bb2=this['soundBarRect']['w']),_0x151bb2/=this['soundBarRect']['w'],ig['soundHandler']['sfxPlayer']['volume'](_0x151bb2),ig['game']['sfxVolume']=_0x151bb2,ig['game']['savePlayerStats']()):this['lockToMusicRect']&&(_0x151bb2=this['pointer']['pos']['x']+this['pointer']['size']['x']/0x2-(_0x151bb2+this['musicBarRect']['x']-this['musicBarRect']['w']/0x2),0x0>_0x151bb2&&(_0x151bb2=0x0),_0x151bb2>this['musicBarRect']['w']&&(_0x151bb2=this['musicBarRect']['w']),_0x151bb2/=this['musicBarRect']['w'],ig['soundHandler']['bgmPlayer']['bgmPlaying']||ig['soundHandler']['bgmPlayer']['play']('background'),ig['soundHandler']['bgmPlayer']['volume'](_0x151bb2),ig['game']['musicVolume']=_0x151bb2,ig['game']['savePlayerStats']());

},'muteAudio':function(){
ig['game']['muted']=!0x0;
ig['soundHandler']['bgmPlayer']['volume'](0x0);
ig['soundHandler']['sfxPlayer']['volume'](0x0);
ig['game']['savePlayerStats']();

},'unmuteAudio':function(){
ig['game']['muted']=!0x1;
ig['soundHandler']['bgmPlayer']['volume'](ig['game']['musicVolume']);
ig['soundHandler']['sfxPlayer']['volume'](ig['game']['sfxVolume']);
ig['game']['savePlayerStats']();

},'aabbCheck':function(_0x263ac8,_0x1412d3){
return _0x263ac8['x']+_0x263ac8['w']>_0x1412d3['x']&&_0x263ac8['x']<_0x1412d3['x']+_0x1412d3['w']&&_0x263ac8['y']+_0x263ac8['h']>_0x1412d3['y']&&_0x263ac8['y']<_0x1412d3['y']+_0x1412d3['h']?!0x0:!0x1;

},'backButtonPressed':function(){
ig['soundHandler']['sfxPlayer']['play']('buttonSound');
this['control']['hideOptions']();

},'tutorialButtonPressed':function(){
ig['soundHandler']['sfxPlayer']['play']('buttonSound');
this['control']['playTutorial']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.home-control')['requires']('impact.entity','game.entities.button-more-games','plugins.button','game.entities.fade-transition','game.entities.options-popout')['defines'](function(){
EntityHomeControl=ig['Entity']['extend']({
'zIndex':0x64,'isHome':!0x0,'bgImage':new ig['Image']('media/graphics/game/backgrounds/mainbg.png'),'titleImage':new ig['Image']('media/graphics/game/backgrounds/maintitle.png'),'bgOffset':{
'x':0x0,'y':0x0
},'bgScale':0x1,'time':0x0,'playButtonImage':new ig['Image']('media/graphics/game/ui/play.png'),'optionsButtonImage':new ig['Image']('media/graphics/game/ui/options.png'),'playButton':null,'optionsButton':null,'pointer':null,'moregames':null,'fadeTransition':null,'menuPaused':!0x1,'mainMenuAlpha':0x1,'init':function(_0x561dad,_0x2e1273,_0x324016){
this['parent'](_0x561dad,_0x2e1273,_0x324016);
ig['global']['wm']||(0x0<ig['soundHandler']['bgmPlayer']['getVolume']()?ig['soundHandler']['bgmPlayer']['bgmPlaying']||(ig['soundHandler']['bgmPlayer']['play']('bgm2'),ig['soundHandler']['bgmPlayer']['volume'](ig['game']['musicVolume']),ig['soundHandler']['sfxPlayer']['volume'](ig['game']['sfxVolume'])):ig['soundHandler']['bgmPlayer']['stop']('bgm2'));

},'ready':function(){
if(!ig['global']['wm']){
(this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0])||(this['pointer']=ig['game']['spawnEntity'](EntityPointer,0x0,0x0));
0x0<ig['soundHandler']['bgmPlayer']['getVolume']()?ig['soundHandler']['bgmPlayer']['bgmPlaying']||ig['soundHandler']['bgmPlayer']['play']('bgm2'):ig['soundHandler']['bgmPlayer']['stop']('bgm2');
_SETTINGS['MoreGames']['Enabled']&&(this['moregames']=ig['game']['spawnEntity'](EntityButtonMoreGames,0x0,0x0),this['moregames']['ready']());
this['options']=ig['game']['spawnEntity'](EntityOptionsPopout,0x0,0x0);
this['options']['ready']();
var _0x1d8800=0x0;
this['bgImage']['width']<ig['system']['width']?this['bgScale']=ig['system']['width']/this['bgImage']['width']:this['bgImage']['width']>ig['system']['width']&&(_0x1d8800=-(this['bgImage']['width']-ig['system']['width'])/0x2);
this['bgOffset']['x']=this['bitwiseRound'](_0x1d8800);
_0x1d8800=new ig['Button'](this);
_0x1d8800['setPos']({
'x':ig['system']['width']/0x2,'y':0x1a4
});
_0x1d8800['posRelativeTo']=this;
_0x1d8800['setPoints']([{
'x':-0x140,'y':0x1b
},{
'x':0x140,'y':-0x6a
},{
'x':0x140,'y':-0x20
},{
'x':-0x140,'y':0x66
}]);
_0x1d8800['clickedFunction']=this['playButtonPressed']['bind'](this);
_0x1d8800['downOffset']={
'x':0x0,'y':0x1
};
_0x1d8800['overOffset']={
'x':0x0,'y':-0x1
};
_0x1d8800['overScaleMultiplier']=0x1;
_0x1d8800['downScaleMultiplier']=0x1;
_0x1d8800['buttonType']=ig['BUTTONTYPE']['IMAGE'];
_0x1d8800['setImage'](this['playButtonImage']);
this['playButton']=_0x1d8800;
_0x1d8800=new ig['Button'](this);
_0x1d8800['setPos']({
'x':ig['system']['width']/0x2,'y':0x23a
});
_0x1d8800['posRelativeTo']=this;
_0x1d8800['setPoints']([{
'x':-0x140,'y':0x1d
},{
'x':0x140,'y':-0x52
},{
'x':0x140,'y':-0x1f
},{
'x':-0x140,'y':0x4f
}]);
_0x1d8800['clickedFunction']=this['optionsButtonPressed']['bind'](this);
_0x1d8800['downOffset']={
'x':0x0,'y':0x1
};
_0x1d8800['overOffset']={
'x':0x0,'y':-0x1
};
_0x1d8800['overScaleMultiplier']=0x1;
_0x1d8800['downScaleMultiplier']=0x1;
_0x1d8800['buttonType']=ig['BUTTONTYPE']['IMAGE'];
_0x1d8800['setImage'](this['optionsButtonImage']);
this['optionsButton']=_0x1d8800;
this['fadeTransition']=ig['game']['spawnEntity'](EntityFadeTransition,0x0,0x0);
this['fadeTransition']['startFadeinTransition']();
ig['game']['spawnEntity'](ig['FullscreenButton'],0x19,0x19,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
});

}
},'draw':function(){
this['drawMainMenu']();
this['optionsButton']['draw']();
this['playButton']['draw']();

},'update':function(){
this['time']+=ig['system']['tick'];
this['menuPaused']||(this['updateMainMenu'](),this['optionsButton']['update'](),this['playButton']['update']());

},'playGame':function(){
ig['input']['clearPressed']();
this['moregames']&&this['moregames']['hide']();
ig['game']['firstrun']?(ig['game']['doTutorialFlag']=!0x0,ig['game']['firstrun']=!0x1,ig['game']['savePlayerStats']()):ig['game']['doTutorialFlag']=!0x1;
ig['game']['director']['jumpTo'](LevelGame);

},'playTutorial':function(){
ig['input']['clearPressed']();
this['moregames']&&this['moregames']['hide']();
ig['game']['doTutorialFlag']=!0x0;
ig['game']['firstrun']=!0x1;
ig['game']['savePlayerStats']();
ig['game']['director']['jumpTo'](LevelGame);

},'playButtonPressed':function(){
ig['soundHandler']['sfxPlayer']['play']('buttonSound');
this['playGame']();

},'optionsButtonPressed':function(){
ig['soundHandler']['sfxPlayer']['play']('buttonSound');
this['showOptions']();

},'showOptions':function(){
this['moregames']&&this['moregames']['hide']();
this['playButton']['disable']();
this['optionsButton']['disable']();
this['options']['show']();

},'hideOptions':function(){
this['moregames']&&this['moregames']['show']();
this['playButton']['enable']();
this['optionsButton']['enable']();
this['options']['hide']();

},'pause':function(){
this['menuPaused']=!0x0;
this['moregames']&&this['moregames']['hide']();

},'unpause':function(){
this['menuPaused']=!0x1;
this['moregames']&&this['moregames']['show']();

},'drawMainMenu':function(){
var _0x508140=ig['system']['context'];
_0x508140['save']();
0x1!=this['bgScale']&&_0x508140['scale'](this['bgScale'],0x1);
this['bgImage']['draw'](this['bgOffset']['x'],this['bgOffset']['y']);
_0x508140['restore']();
0x0!=this['mainMenuAlpha']&&(_0x508140['globalAlpha']=this['mainMenuAlpha'],this['titleImage']['draw'](0x0,0x12));

},'updateMainMenu':function(){
this['fadeTransition']['transitionFadein']||this['fadeTransition']['transitionFadeout']||this['optionsPanelDrawFlag']||this['pointer']['refreshPos']();

},'bitwiseRound':function(_0xff6b3){
return 0.5+_0xff6b3<<0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.home')['requires']('impact.image','game.entities.home-control','game.entities.pointer-selector')['defines'](function(){
LevelHome={
'entities':[{
'type':'EntityHomeControl','x':0x0,'y':0x0
},{
'type':'EntityPointerSelector','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.game-ui')['requires']('impact.entity','game.entities.fade-transition','plugins.button')['defines'](function(){
EntityGameUi=ig['Entity']['extend']({
'zIndex':0x2710,'pauseButtonImage':new ig['Image']('media/graphics/game/ui/pause.png'),'pauseDownButtonImage':new ig['Image']('media/graphics/game/ui/pause-tapped.png'),'pausedImage':new ig['Image']('media/graphics/game/ui/header-paused.png'),'pausedImageOffset':{
'x':0x0,'y':0x0
},'buttonImage':new ig['Image']('media/graphics/game/ui/generic-button.png'),'control':null,'pointer':null,'fadeTransition':null,'pauseButton':null,'optionsButton':null,'mainmenuButton':null,'init':function(_0x1eea42,_0x36b5d,_0x11a845){
this['parent'](_0x1eea42,_0x36b5d,_0x11a845);

},'ready':function(){
this['control']=ig['game']['getEntitiesByType'](EntityGameControl)[0x0];
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
this['fadeTransition']=ig['game']['spawnEntity'](EntityFadeTransition,0x0,0x0);
this['pausedImageOffset']['x']=-this['pausedImage']['width']/0x2;
this['pausedImageOffset']['y']=-this['pausedImage']['height']/0x2;
var _0x59755b=this['pauseButtonImage']['width'],_0x48111e=this['pauseButtonImage']['height'],_0xf42558=new ig['Button'](this);
_0xf42558['setPos']({
'x':ig['system']['width']-0x46,'y':0x3c
});
_0xf42558['setRect']({
'x':-_0x59755b/0x2,'y':-_0x48111e/0x2,'w':_0x59755b,'h':_0x48111e
});
_0xf42558['clickedFunction']=this['pauseButtonPressed']['bind'](this);
_0xf42558['downOffset']={
'x':0x0,'y':0x1
};
_0xf42558['overOffset']={
'x':0x0,'y':-0x1
};
_0xf42558['overScaleMultiplier']=0x1;
_0xf42558['downScaleMultiplier']=0x1;
_0xf42558['buttonType']=ig['BUTTONTYPE']['IMAGE'];
_0xf42558['setUpImage'](this['pauseButtonImage']);
_0xf42558['setOverImage'](this['pauseDownButtonImage']);
_0xf42558['setDownImage'](this['pauseDownButtonImage']);
this['pauseButton']=_0xf42558;
_0x59755b=this['buttonImage']['width'];
_0x48111e=this['buttonImage']['height'];
_0xf42558=new ig['Button'](this);
_0xf42558['setPos']({
'x':ig['system']['width']/0x2,'y':0x12c
});
_0xf42558['setRect']({
'x':-_0x59755b/0x2,'y':-_0x48111e/0x2,'w':_0x59755b,'h':_0x48111e
});
_0xf42558['setFont'](0x28,'NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif');
_0x59755b=_STRINGS['UI']['OPTIONS'];
_0x59755b=_0x59755b['split']('')['join'](String['fromCharCode'](0x200a));
_0xf42558['setText'](_0x59755b);
_0xf42558['textOffset']['x']=0x2;
_0xf42558['textColor']={
'r':0x0,'g':0x0,'b':0x0
};
_0xf42558['clickedFunction']=this['optionsButtonPressed']['bind'](this);
_0xf42558['downOffset']={
'x':0x0,'y':0x2
};
_0xf42558['overScaleMultiplier']=0x1;
_0xf42558['downScaleMultiplier']=0x1;
_0xf42558['buttonType']=ig['BUTTONTYPE']['IMAGE'];
_0xf42558['setImage'](this['buttonImage']);
this['optionsButton']=_0xf42558;
_0x59755b=this['buttonImage']['width'];
_0x48111e=this['buttonImage']['height'];
_0xf42558=new ig['Button'](this);
_0xf42558['setPos']({
'x':ig['system']['width']/0x2,'y':0x190
});
_0xf42558['setRect']({
'x':-_0x59755b/0x2,'y':-_0x48111e/0x2,'w':_0x59755b,'h':_0x48111e
});
_0xf42558['setFont'](0x28,'NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif');
_0x59755b=_STRINGS['UI']['MAIN\x20MENU'];
_0x59755b=_0x59755b['split']('')['join'](String['fromCharCode'](0x200a));
_0xf42558['setText'](_0x59755b);
_0xf42558['textOffset']['x']=0x2;
_0xf42558['textColor']={
'r':0x0,'g':0x0,'b':0x0
};
_0xf42558['clickedFunction']=this['mainmenuButtonPressed']['bind'](this);
_0xf42558['downOffset']={
'x':0x0,'y':0x2
};
_0xf42558['overScaleMultiplier']=0x1;
_0xf42558['downScaleMultiplier']=0x1;
_0xf42558['buttonType']=ig['BUTTONTYPE']['IMAGE'];
_0xf42558['setImage'](this['buttonImage']);
this['mainmenuButton']=_0xf42558;

},'draw':function(){
var _0x10ab8d=ig['system']['context'];
this['drawWhiteout']();
this['drawScore']();
this['drawBestScore']();
this['control']['tutorialMode']||this['drawTimeLimit']();
_0x10ab8d=ig['system']['context'];
this['control']['gamePaused']&&(_0x10ab8d['globalAlpha']=0.7,_0x10ab8d['fillStyle']='#000000',_0x10ab8d['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x10ab8d['globalAlpha']=0x1,this['pausedImage']['draw'](ig['system']['width']/0x2+this['pausedImageOffset']['x'],0xb4+this['pausedImageOffset']['y']),this['optionsButton']['draw'](),this['mainmenuButton']['draw']());
this['pauseButton']['draw']();

},'update':function(){
this['pauseButton']['update']();
this['control']['gamePaused']&&(this['optionsButton']['update'](),this['mainmenuButton']['update']());

},'drawFPS':function(){
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['font']='40px\x20NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](ig['game']['fps'],0xf,0xf);

},'drawWhiteout':function(){
this['control']['whiteoutFlag']&&(ig['system']['context']['globalAlpha']=this['control']['whiteoutAlpha'],ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['globalAlpha']=0x1);

},'drawScore':function(){
var _0x4dee02=0xa0,_0x242aca=0x64;
this['control']['screenshakeFlag']&&(_0x4dee02+=this['control']['screenshakeOffset']['x'],_0x242aca+=this['control']['screenshakeOffset']['y']);
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['font']='120px\x20NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](this['control']['displayScore'],_0x4dee02,_0x242aca);

},'drawBestScore':function(){
if(!this['control']['tutorialMode']&&0x0!=this['control']['bestScore']){
var _0x5c80fb=0xa0,_0x5d699c=0x96,_0x49ee9f=_STRINGS['UI']['BEST'],_0x49ee9f=_0x49ee9f['split']('')['join'](String['fromCharCode'](0x200a));
this['control']['screenshakeFlag']&&(_0x5c80fb+=this['control']['screenshakeOffset']['x'],_0x5d699c+=this['control']['screenshakeOffset']['y']);
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['font']='42px\x20NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_0x49ee9f+'\x20'+this['control']['bestScore'],_0x5c80fb,_0x5d699c);

}
},'drawTimeLimit':function(){
var _0x4933b5=ig['system']['width']/0x2,_0x273f56=0x64;
this['control']['screenshakeFlag']&&(_0x4933b5+=this['control']['screenshakeOffset']['x'],_0x273f56+=this['control']['screenshakeOffset']['y']);
var _0x26dc93=Math['round'](this['control']['gameTimeLimit']),_0x1a07e7=Math['floor'](_0x26dc93/0x3c),_0x26dc93=_0x26dc93%0x3c;
0x0==_0x26dc93?_0x26dc93='00':0xa>_0x26dc93&&(_0x26dc93='0'+_0x26dc93);
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['font']='90px\x20NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_0x1a07e7+':'+_0x26dc93,_0x4933b5,_0x273f56);

},'pauseButtonPressed':function(){
ig['soundHandler']['sfxPlayer']['play']('buttonSound');
this['control']['togglePause']();

},'optionsButtonPressed':function(){
ig['soundHandler']['sfxPlayer']['play']('buttonSound');
this['control']['showOptions']();

},'mainmenuButtonPressed':function(){
ig['soundHandler']['sfxPlayer']['play']('buttonSound');
this['control']['returnToMainMenu']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.results-popout')['requires']('impact.entity','plugins.button')['defines'](function(){
EntityResultsPopout=ig['Entity']['extend']({
'zIndex':0x2af8,'bgAlpha':0x0,'alpha':0x1,'transitionDuration':0.2,'transitionTime':0x0,'transitionIn':!0x1,'transitionOut':!0x1,'hidden':!0x0,'offset':{
'x':0x0,'y':0x0
},'relStartPos':{
'x':0x0,'y':0x0
},'endPos':{
'x':0x0,'y':0x0
},'bgImage':new ig['Image']('media/graphics/game/backgrounds/popup-base.png'),'bgImageOffset':{
'x':0x0,'y':0x0
},'buttonImage':new ig['Image']('media/graphics/game/ui/generic-button.png'),'backButton':null,'replayButton':null,'control':null,'pointer':null,'init':function(_0xeda12e,_0x49a07,_0x887603){
this['parent'](_0xeda12e,_0x49a07,_0x887603);

},'ready':function(){
this['control']=ig['game']['getEntitiesByType'](EntityGameControl)[0x0];
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
this['relStartPos']['y']=-ig['system']['height'];
this['endPos']['x']=ig['system']['width']/0x2;
this['endPos']['y']=ig['system']['height']/0x2;
this['pos']['x']=this['endPos']['x']+this['relStartPos']['x'];
this['pos']['y']=this['endPos']['y']+this['relStartPos']['y'];
this['bgImageOffset']['x']=-this['bgImage']['width']/0x2+0xa;
this['bgImageOffset']['y']=-this['bgImage']['height']/0x2;
var _0xcc640b=this['buttonImage']['width'],_0xa5b0f4=this['buttonImage']['height'],_0x40b695=new ig['Button'](this);
_0x40b695['setPos']({
'x':0x0,'y':0x8c
});
_0x40b695['posRelativeTo']=this;
_0x40b695['setRect']({
'x':-_0xcc640b/0x2,'y':-_0xa5b0f4/0x2,'w':_0xcc640b,'h':_0xa5b0f4
});
_0x40b695['setFont'](0x28,'NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif');
var _0x1aa7bc=_STRINGS['UI']['MAIN\x20MENU'],_0x1aa7bc=_0x1aa7bc['split']('')['join'](String['fromCharCode'](0x200a));
_0x40b695['setText'](_0x1aa7bc);
_0x40b695['textOffset']['x']=0x2;
_0x40b695['textColor']={
'r':0x0,'g':0x0,'b':0x0
};
_0x40b695['clickedFunction']=this['mainmenuButtonPressed']['bind'](this);
_0x40b695['downOffset']={
'x':0x0,'y':0x2
};
_0x40b695['overScaleMultiplier']=0x1;
_0x40b695['downScaleMultiplier']=0x1;
_0x40b695['buttonType']=ig['BUTTONTYPE']['IMAGE'];
_0x40b695['setImage'](this['buttonImage']);
this['backButton']=_0x40b695;
_0x40b695=new ig['Button'](this);
_0x40b695['setPos']({
'x':0x0,'y':0x32
});
_0x40b695['posRelativeTo']=this;
_0x40b695['setRect']({
'x':-_0xcc640b/0x2,'y':-_0xa5b0f4/0x2,'w':_0xcc640b,'h':_0xa5b0f4
});
_0x40b695['setFont'](0x28,'NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif');
_0x1aa7bc=_STRINGS['UI']['PLAY\x20AGAIN'];
_0x1aa7bc=_0x1aa7bc['split']('')['join'](String['fromCharCode'](0x200a));
_0x40b695['setText'](_0x1aa7bc);
_0x40b695['textOffset']['x']=0x2;
_0x40b695['textColor']={
'r':0x0,'g':0x0,'b':0x0
};
_0x40b695['clickedFunction']=this['playagainButtonPressed']['bind'](this);
_0x40b695['downOffset']={
'x':0x0,'y':0x2
};
_0x40b695['overScaleMultiplier']=0x1;
_0x40b695['downScaleMultiplier']=0x1;
_0x40b695['buttonType']=ig['BUTTONTYPE']['IMAGE'];
_0x40b695['setImage'](this['buttonImage']);
this['replayButton']=_0x40b695;

},'draw':function(){
if(!this['hidden']){
var _0x23fb72=ig['system']['context'];
0x0<this['bgAlpha']&&(_0x23fb72['save'](),_0x23fb72['globalAlpha']=this['bgAlpha'],_0x23fb72['fillStyle']='#000000',_0x23fb72['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x23fb72['restore']());
var _0x3c4706=this['pos']['x']+this['bgImageOffset']['x'],_0x28093d=this['pos']['y']+this['bgImageOffset']['y'];
_0x23fb72['save']();
_0x23fb72['globalAlpha']=this['alpha'];
this['bgImage']['draw'](_0x3c4706,_0x28093d);
_0x23fb72['restore']();
this['backButton']['draw']();
this['replayButton']['draw']();
_0x3c4706=_STRINGS['UI']['GAME\x20OVER'];
_0x3c4706=_0x3c4706['split']('')['join'](String['fromCharCode'](0x200a));
_0x23fb72['fillStyle']='#ffffff';
_0x23fb72['font']='60px\x20NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif';
_0x23fb72['textAlign']='center';
_0x23fb72['fillText'](_0x3c4706,this['pos']['x'],_0x28093d+0x64);
_0x3c4706=_STRINGS['UI']['FINAL\x20SCORE'];
_0x3c4706+='\x20'+this['control']['gameScore'];
_0x23fb72['fillStyle']='#ffffff';
_0x23fb72['font']='40px\x20NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif';
_0x23fb72['textAlign']='center';
_0x23fb72['fillText'](_0x3c4706,this['pos']['x'],_0x28093d+0xa0);
this['control']['gameScore']>this['control']['bestScore']?(_0x3c4706=_STRINGS['UI']['NEW\x20BEST'],_0x23fb72['fillStyle']='#ffffff',_0x23fb72['font']='40px\x20NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif',_0x23fb72['textAlign']='center',_0x23fb72['fillText'](_0x3c4706,this['pos']['x'],_0x28093d+0xdc)):0x0<this['control']['bestScore']&&(_0x3c4706=_STRINGS['UI']['BEST'],_0x3c4706+='\x20'+this['control']['bestScore'],_0x23fb72['fillStyle']='#ffffff',_0x23fb72['font']='40px\x20NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif',_0x23fb72['textAlign']='center',_0x23fb72['fillText'](_0x3c4706,this['pos']['x'],_0x28093d+0xdc));

}
},'update':function(){
if(!this['hidden']){
if(this['transitionIn']){
var _0x2e82a8=ig['system']['clock']['delta']()-this['transitionTime'],_0x2e82a8=_0x2e82a8/this['transitionDuration'];
0x1<_0x2e82a8&&(_0x2e82a8=0x1);
this['alpha']=_0x2e82a8;
this['bgAlpha']=0.75*_0x2e82a8;
if(0.8>_0x2e82a8){
var _0x1b25ea=_0x2e82a8/0.8;
this['offset']['x']=(0x1-_0x1b25ea)*this['relStartPos']['x'];
this['offset']['y']=(0x1-_0x1b25ea)*this['relStartPos']['y'];

}else 0x1>_0x2e82a8?(_0x1b25ea=(_0x2e82a8-0.8)/0.2*Math['PI'],this['offset']['x']=-0.05*this['relStartPos']['x']*Math['sin'](_0x1b25ea),this['offset']['y']=-0.05*this['relStartPos']['y']*Math['sin'](_0x1b25ea)):(this['offset']['x']=0x0,this['offset']['y']=0x0);
0x1<=_0x2e82a8&&(this['transitionIn']=!0x1,this['showDone']());
this['pos']['x']=this['endPos']['x']+this['offset']['x'];
this['pos']['y']=this['endPos']['y']+this['offset']['y'];

}else this['transitionOut']&&(_0x2e82a8=ig['system']['clock']['delta']()-this['transitionTime'],_0x2e82a8/=this['transitionDuration'],0x1<_0x2e82a8&&(_0x2e82a8=0x1),this['alpha']=0x1-_0x2e82a8,this['bgAlpha']=0.75*(0x1-_0x2e82a8),0x1>_0x2e82a8?(this['offset']['x']=_0x2e82a8*this['relStartPos']['x'],this['offset']['y']=_0x2e82a8*this['relStartPos']['y']):(this['offset']['x']=this['relStartPos']['x'],this['offset']['y']=this['relStartPos']['y']),0x1<=_0x2e82a8&&(this['transitionOut']=!0x1,this['hideDone']()),this['pos']['x']=this['endPos']['x']+this['offset']['x'],this['pos']['y']=this['endPos']['y']+this['offset']['y']);
this['backButton']['update']();
this['replayButton']['update']();

}
},'show':function(){
this['hidden']&&!this['transitionIn']&&(this['transitionIn']=!0x0,this['transitionTime']=ig['system']['clock']['delta'](),this['hidden']=!0x1);

},'showDone':function(){

},'hide':function(){
this['transitionOut']||(this['transitionOut']=!0x0,this['transitionTime']=ig['system']['clock']['delta']());

},'hideDone':function(){
this['hidden']=!0x0;

},'wrapText':function(_0x24efe2,_0x10434d){
var _0x4b3a23=ig['system']['context'];
_0x4b3a23['font']='24px\x20GreatLakesNF,\x20Helvetica,\x20Verdana';
for(var _0x321429=_0x24efe2['split']('\x20'),_0x107fd2='',_0x316293=[],_0x1b3e33=0x0;
_0x1b3e33<_0x321429['length'];
_0x1b3e33++){
var _0xd55c57=_0x107fd2+_0x321429[_0x1b3e33]+'\x20';
_0x4b3a23['measureText'](_0xd55c57)['width']>_0x10434d&&0x0<_0x1b3e33?(_0x316293['push'](_0x107fd2),_0x107fd2=_0x321429[_0x1b3e33]+'\x20'):_0x107fd2=_0xd55c57;

}_0x316293['push'](_0x107fd2);
return _0x316293;

},'playagainButtonPressed':function(){
ig['soundHandler']['sfxPlayer']['play']('buttonSound');
this['control']['restartGame']();

},'mainmenuButtonPressed':function(){
ig['soundHandler']['sfxPlayer']['play']('buttonSound');
this['control']['returnToMainMenu']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game-trail')['requires']('impact.entity')['defines'](function(){
GameTrailNode=ig['Class']['extend']({
'x':0x0,'y':0x0,'time':0x0,'remainder':0x0,'prev':null,'next':null,'l':0x0,'w':0x1,'dx':0x0,'dy':0x0,'adx':0x0,'ady':0x0,'ndx':0x0,'ndy':0x0,'init':function(_0x1bd4a6,_0x1ee509,_0x155704,_0x148324){
this['x']=_0x1bd4a6;
this['y']=_0x1ee509;
this['time']=_0x155704;
this['remainder']=_0x148324;

},'setNext':function(_0x9644d4){
this['next']=_0x9644d4;
_0x9644d4=this['next']['x']-this['x'];
var _0x4c0b67=this['next']['y']-this['y'],_0xdfd247=Math['sqrt'](_0x9644d4*_0x9644d4+_0x4c0b67*_0x4c0b67);
this['l']=_0xdfd247;
this['next']['l']=_0xdfd247;
this['next']['dx']=_0x9644d4/_0xdfd247;
this['next']['dy']=_0x4c0b67/_0xdfd247;
this['next']['ndx']=-this['next']['dy'];
this['next']['ndy']=this['next']['dx'];
this['prev']?(this['adx']=(this['dx']+this['next']['dx'])/0x2,this['ady']=(this['dy']+this['next']['dy'])/0x2,this['ndx']=-this['ady'],this['ndy']=this['adx']):(this['adx']=this['next']['dx'],this['ady']=this['next']['dy'],this['ndx']=-this['ady'],this['ndy']=this['adx'],this['dx']=this['next']['dx'],this['dy']=this['next']['dy']);

},'setPrev':function(_0x104c8e){
this['prev']=_0x104c8e;

}
});
EntityGameTrail=ig['Entity']['extend']({
'zIndex':0x4e20,'nodeList':[],'lineList':[],'pollInterval':0.01,'pollMaxDuration':0.15,'maxPollInterval':0.1,'nodeMinDistance':0x10,'pollFlag':!0x1,'hidden':!0x1,'preventSlashes':!0x1,'control':null,'pointer':null,'init':function(_0x298a3c,_0x5c71e1,_0x24a97f){
this['parent'](_0x298a3c,_0x5c71e1,_0x24a97f);

},'ready':function(){
(this['control']=ig['game']['getEntitiesByType'](EntityGameControl)[0x0])||(this['control']=ig['game']['getEntitiesByType'](EntityHomeControl)[0x0]);
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];

},'draw':function(){
if(!this['hidden']){
for(var _0x52d79a=0x0;
_0x52d79a<this['lineList']['length'];
_0x52d79a++)this['drawLineFromNodeList'](this['lineList'][_0x52d79a]);
this['drawLineFromNodeList'](this['nodeList']);

}
},'update':function(){
if(!this['control']['gamePaused']){
this['detectActivation']();
for(var _0x4ebdd5=ig['system']['clock']['delta'](),_0x11e899=_0x4ebdd5%this['pollInterval'];
0x0<this['nodeList']['length'];
){
var _0x3d6c2f=this['nodeList'][0x0];
if(_0x4ebdd5-_0x11e899-(_0x3d6c2f['time']-_0x3d6c2f['remainder'])>=this['pollMaxDuration'])this['nodeList']['splice'](0x0,0x1),0x0<this['nodeList']['length']&&this['nodeList'][0x0]['setPrev'](null);
else break;

}for(var _0x1b7fac=0x0;
_0x1b7fac<this['lineList']['length'];
){
for(var _0x15dcef=this['lineList'][_0x1b7fac];
0x0<_0x15dcef['length'];
)if(_0x3d6c2f=_0x15dcef[0x0],_0x4ebdd5-_0x11e899-(_0x3d6c2f['time']-_0x3d6c2f['remainder'])>=this['pollMaxDuration'])_0x15dcef['splice'](0x0,0x1),0x0<_0x15dcef['length']&&_0x15dcef[0x0]['setPrev'](null);
else break;
0x0==_0x15dcef['length']?this['lineList']['splice'](0x0,0x1):_0x1b7fac++;

}if(this['pollFlag']&&!(0x0<this['nodeList']['length']&&(_0x3d6c2f=this['nodeList'][this['nodeList']['length']-0x1],_0x4ebdd5-(_0x3d6c2f['time']-_0x3d6c2f['remainder'])<this['pollInterval'])))if(_0x1b7fac=ig['game']['inputPos'],!(0x0<this['nodeList']['length']&&(_0x3d6c2f=this['nodeList'][this['nodeList']['length']-0x1],_0x15dcef=_0x1b7fac['x']-_0x3d6c2f['x'],_0x3d6c2f=_0x1b7fac['y']-_0x3d6c2f['y'],_0x15dcef*_0x15dcef+_0x3d6c2f*_0x3d6c2f<this['nodeMinDistance'])))_0x4ebdd5=new GameTrailNode(_0x1b7fac['x'],_0x1b7fac['y'],_0x4ebdd5,_0x11e899),0x0<this['nodeList']['length']&&(_0x3d6c2f=this['nodeList'][this['nodeList']['length']-0x1],_0x3d6c2f['setNext'](_0x4ebdd5),_0x4ebdd5['setPrev'](_0x3d6c2f)),this['nodeList']['push'](_0x4ebdd5),this['preventSlashes']||this['detectSlashes']();

}
},'detectActivation':function(){
if(this['pollFlag'])ig['input']['released']('click')&&(this['pollFlag']=!0x1);
else if(ig['input']['state']('click'))return this['pollFlag']=!0x0,0x0<this['nodeList']['length']&&this['lineList']['push'](this['nodeList']),this['nodeList']=[],!0x0;
return!0x1;

},'deactivate':function(){
this['pollFlag']=!0x1;

},'drawLineFromNodeList':function(_0x4612b0){
if(_0x4612b0&&!(0x1>=_0x4612b0['length'])){
var _0x17f2a2=ig['system']['context'];
_0x17f2a2['lineWidth']=0x2;
_0x17f2a2['strokeStyle']='rgba(255,255,255,0.5)';
for(var _0x17839d=0xc,_0x3791bd=0x0;
_0x3791bd<_0x4612b0['length'];
_0x3791bd++){
var _0x1118cc=_0x4612b0[_0x3791bd],_0x4ea3c7=ig['system']['clock']['delta']()-_0x1118cc['time'],_0x4ea3c7=_0x4ea3c7/this['pollMaxDuration'];
0x1<_0x4ea3c7&&(_0x4ea3c7=0x1);
_0x4ea3c7=0x1-_0x4ea3c7;
_0x1118cc['t']=_0x4ea3c7;
_0x1118cc['w']=_0x17839d*_0x4ea3c7;

}_0x17f2a2['beginPath']();
_0x1118cc=_0x4612b0[0x0];
_0x4ea3c7=_0x1118cc['x']-_0x1118cc['dx']*_0x1118cc['w'];
_0x1118cc=_0x1118cc['y']-_0x1118cc['dy']*_0x1118cc['w'];
_0x17f2a2['moveTo'](_0x4ea3c7,_0x1118cc);
for(_0x3791bd=0x0;
_0x3791bd<_0x4612b0['length']-0x1;
_0x3791bd++)_0x1118cc=_0x4612b0[_0x3791bd],_0x4ea3c7=_0x1118cc['x']+_0x1118cc['ndx']*_0x1118cc['w'],_0x1118cc=_0x1118cc['y']+_0x1118cc['ndy']*_0x1118cc['w'],_0x17f2a2['lineTo'](_0x4ea3c7,_0x1118cc);
_0x1118cc=_0x4612b0[_0x4612b0['length']-0x1];
_0x17839d>_0x1118cc['l']&&(_0x17839d=_0x1118cc['l']);
_0x4ea3c7=_0x1118cc['x']+_0x1118cc['ndx']*_0x1118cc['w']-_0x1118cc['dx']*_0x17839d;
_0x1118cc=_0x1118cc['y']+_0x1118cc['ndy']*_0x1118cc['w']-_0x1118cc['dy']*_0x17839d;
_0x17f2a2['lineTo'](_0x4ea3c7,_0x1118cc);
_0x1118cc=_0x4612b0[_0x4612b0['length']-0x1];
_0x4ea3c7=_0x1118cc['x']+_0x1118cc['dx']*_0x1118cc['w'];
_0x1118cc=_0x1118cc['y']+_0x1118cc['dy']*_0x1118cc['w'];
_0x17f2a2['lineTo'](_0x4ea3c7,_0x1118cc);
_0x1118cc=_0x4612b0[_0x4612b0['length']-0x1];
_0x4ea3c7=_0x1118cc['x']-_0x1118cc['ndx']*_0x1118cc['w']-_0x1118cc['dx']*_0x17839d;
_0x1118cc=_0x1118cc['y']-_0x1118cc['ndy']*_0x1118cc['w']-_0x1118cc['dy']*_0x17839d;
_0x17f2a2['lineTo'](_0x4ea3c7,_0x1118cc);
for(_0x3791bd=_0x4612b0['length']-0x2;
0x0<=_0x3791bd;
_0x3791bd--)_0x1118cc=_0x4612b0[_0x3791bd],_0x4ea3c7=_0x1118cc['x']-_0x1118cc['ndx']*_0x1118cc['w'],_0x1118cc=_0x1118cc['y']-_0x1118cc['ndy']*_0x1118cc['w'],_0x17f2a2['lineTo'](_0x4ea3c7,_0x1118cc);
_0x17f2a2['closePath']();
_0x17f2a2['fillStyle']='rgba(127,127,127,0.75)';
_0x17f2a2['fill']();
_0x17839d=0x8;
for(_0x3791bd=0x0;
_0x3791bd<_0x4612b0['length'];
_0x3791bd++)_0x1118cc=_0x4612b0[_0x3791bd],_0x4ea3c7=ig['system']['clock']['delta']()-_0x1118cc['time'],_0x4ea3c7/=this['pollMaxDuration'],0x1<_0x4ea3c7&&(_0x4ea3c7=0x1),_0x4ea3c7-=0x1,_0x1118cc['t']=_0x4ea3c7,_0x1118cc['w']=_0x17839d*_0x4ea3c7*_0x4ea3c7;
_0x17f2a2['beginPath']();
_0x1118cc=_0x4612b0[0x0];
_0x4ea3c7=_0x1118cc['x']-_0x1118cc['dx']*_0x1118cc['w'];
_0x1118cc=_0x1118cc['y']-_0x1118cc['dy']*_0x1118cc['w'];
_0x17f2a2['moveTo'](_0x4ea3c7,_0x1118cc);
for(_0x3791bd=0x0;
_0x3791bd<_0x4612b0['length']-0x1;
_0x3791bd++)_0x1118cc=_0x4612b0[_0x3791bd],_0x4ea3c7=_0x1118cc['x']+_0x1118cc['ndx']*_0x1118cc['w'],_0x1118cc=_0x1118cc['y']+_0x1118cc['ndy']*_0x1118cc['w'],_0x17f2a2['lineTo'](_0x4ea3c7,_0x1118cc);
_0x1118cc=_0x4612b0[_0x4612b0['length']-0x1];
_0x17839d>_0x1118cc['l']&&(_0x17839d=_0x1118cc['l']);
_0x4ea3c7=_0x1118cc['x']+_0x1118cc['ndx']*_0x1118cc['w']-_0x1118cc['dx']*_0x17839d;
_0x1118cc=_0x1118cc['y']+_0x1118cc['ndy']*_0x1118cc['w']-_0x1118cc['dy']*_0x17839d;
_0x17f2a2['lineTo'](_0x4ea3c7,_0x1118cc);
_0x1118cc=_0x4612b0[_0x4612b0['length']-0x1];
_0x4ea3c7=_0x1118cc['x']+_0x1118cc['dx']*_0x1118cc['w'];
_0x1118cc=_0x1118cc['y']+_0x1118cc['dy']*_0x1118cc['w'];
_0x17f2a2['lineTo'](_0x4ea3c7,_0x1118cc);
_0x1118cc=_0x4612b0[_0x4612b0['length']-0x1];
_0x4ea3c7=_0x1118cc['x']-_0x1118cc['ndx']*_0x1118cc['w']-_0x1118cc['dx']*_0x17839d;
_0x1118cc=_0x1118cc['y']-_0x1118cc['ndy']*_0x1118cc['w']-_0x1118cc['dy']*_0x17839d;
_0x17f2a2['lineTo'](_0x4ea3c7,_0x1118cc);
for(_0x3791bd=_0x4612b0['length']-0x2;
0x0<=_0x3791bd;
_0x3791bd--)_0x1118cc=_0x4612b0[_0x3791bd],_0x4ea3c7=_0x1118cc['x']-_0x1118cc['ndx']*_0x1118cc['w'],_0x1118cc=_0x1118cc['y']-_0x1118cc['ndy']*_0x1118cc['w'],_0x17f2a2['lineTo'](_0x4ea3c7,_0x1118cc);
_0x17f2a2['closePath']();
_0x17f2a2['fillStyle']='rgb(255,255,255)';
_0x17f2a2['fill']();

}
},'drawSmoothedLine':function(_0x4ceb00){
if(_0x4ceb00&&!(0x2>=_0x4ceb00['length'])){
for(var _0x46c923=ig['system']['context'],_0x5d2d02=0xc,_0x3fae57=0x0;
_0x3fae57<_0x4ceb00['length'];
_0x3fae57++){
var _0x4a28b4=_0x4ceb00[_0x3fae57],_0x57a5b1=ig['system']['clock']['delta']()-_0x4a28b4['time'],_0x57a5b1=_0x57a5b1/this['pollMaxDuration'];
0x1<_0x57a5b1&&(_0x57a5b1=0x1);
_0x57a5b1=0x1-_0x57a5b1;
_0x4a28b4['t']=_0x57a5b1;
_0x4a28b4['w']=_0x5d2d02*_0x57a5b1;

}_0x46c923['beginPath']();
var _0x4a28b4=_0x4ceb00[0x0],_0x57a5b1=_0x4a28b4['x']-_0x4a28b4['dx']*_0x4a28b4['w'],_0xc66748=_0x4a28b4['y']-_0x4a28b4['dy']*_0x4a28b4['w'];
_0x46c923['moveTo'](_0x57a5b1,_0xc66748);
var _0x4a28b4=_0x4ceb00[0x1],_0x57a5b1=_0x4a28b4['x']+_0x4a28b4['ndx']*_0x4a28b4['w'],_0xc66748=_0x4a28b4['y']+_0x4a28b4['ndy']*_0x4a28b4['w'],_0x89c8ce=_0x4ceb00[0x2],_0x49bcc1=_0x4a28b4['w'],_0x49bcc1=_0x89c8ce['l']/0x2;
_0x49bcc1>_0x89c8ce['l']/0x2&&(_0x49bcc1=_0x89c8ce['l']/0x2);
0x1>_0x49bcc1?_0x46c923['lineTo'](_0x57a5b1,_0xc66748):_0x46c923['quadraticCurveTo'](_0x57a5b1,_0xc66748,_0x57a5b1+_0x89c8ce['dx']*_0x49bcc1,_0xc66748+_0x89c8ce['dy']*_0x49bcc1);
for(_0x3fae57=0x2;
_0x3fae57<_0x4ceb00['length']-0x1;
_0x3fae57++)_0x4a28b4=_0x4ceb00[_0x3fae57],_0x49bcc1=_0x4a28b4['l']/0x2,_0x49bcc1>_0x4a28b4['l']/0x2&&(_0x49bcc1=_0x4a28b4['l']/0x2),0x1>_0x49bcc1&&(_0x49bcc1=0x0),_0x57a5b1=_0x4a28b4['x']+_0x4a28b4['ndx']*_0x4a28b4['w']-_0x4a28b4['dx']*_0x49bcc1,_0xc66748=_0x4a28b4['y']+_0x4a28b4['ndy']*_0x4a28b4['w']-_0x4a28b4['dy']*_0x49bcc1,_0x46c923['lineTo'](_0x57a5b1,_0xc66748),_0x57a5b1=_0x4a28b4['x']+_0x4a28b4['ndx']*_0x4a28b4['w'],_0xc66748=_0x4a28b4['y']+_0x4a28b4['ndy']*_0x4a28b4['w'],_0x89c8ce=_0x4ceb00[_0x3fae57+0x1],_0x49bcc1=_0x89c8ce['l']/0x2,_0x49bcc1>_0x89c8ce['l']/0x2&&(_0x49bcc1=_0x89c8ce['l']/0x2),0x1>_0x49bcc1?_0x46c923['lineTo'](_0x57a5b1,_0xc66748):_0x46c923['quadraticCurveTo'](_0x57a5b1,_0xc66748,_0x57a5b1+_0x89c8ce['dx']*_0x49bcc1,_0xc66748+_0x89c8ce['dy']*_0x49bcc1);
_0x4a28b4=_0x4ceb00[_0x4ceb00['length']-0x1];
_0x49bcc1=_0x5d2d02;
_0x49bcc1>_0x4a28b4['l']/0x2&&(_0x49bcc1=_0x4a28b4['l']/0x2);
0x1>_0x49bcc1&&(_0x49bcc1=0x0);
_0x57a5b1=_0x4a28b4['x']+_0x4a28b4['ndx']*_0x4a28b4['w']-_0x4a28b4['dx']*_0x49bcc1;
_0xc66748=_0x4a28b4['y']+_0x4a28b4['ndy']*_0x4a28b4['w']-_0x4a28b4['dy']*_0x49bcc1;
_0x46c923['lineTo'](_0x57a5b1,_0xc66748);
_0x4a28b4=_0x4ceb00[_0x4ceb00['length']-0x1];
_0x57a5b1=_0x4a28b4['x']+_0x4a28b4['dx']*_0x4a28b4['w'];
_0xc66748=_0x4a28b4['y']+_0x4a28b4['dy']*_0x4a28b4['w'];
_0x46c923['lineTo'](_0x57a5b1,_0xc66748);
_0x4a28b4=_0x4ceb00[_0x4ceb00['length']-0x1];
_0x57a5b1=_0x4a28b4['x']-_0x4a28b4['ndx']*_0x4a28b4['w']-_0x4a28b4['dx']*_0x49bcc1;
_0xc66748=_0x4a28b4['y']-_0x4a28b4['ndy']*_0x4a28b4['w']-_0x4a28b4['dy']*_0x49bcc1;
_0x46c923['lineTo'](_0x57a5b1,_0xc66748);
for(_0x3fae57=_0x4ceb00['length']-0x2;
0x2<=_0x3fae57;
_0x3fae57--)_0x4a28b4=_0x4ceb00[_0x3fae57],_0xc66748=_0x4ceb00[_0x3fae57+0x1],_0x49bcc1=_0xc66748['l']/0x2,_0x49bcc1>_0xc66748['l']/0x2&&(_0x49bcc1=_0xc66748['l']/0x2),0x1>_0x49bcc1&&(_0x49bcc1=0x0),_0x57a5b1=_0x4a28b4['x']-_0x4a28b4['ndx']*_0x4a28b4['w']+_0xc66748['dx']*_0x49bcc1,_0xc66748=_0x4a28b4['y']-_0x4a28b4['ndy']*_0x4a28b4['w']+_0xc66748['dy']*_0x49bcc1,_0x46c923['lineTo'](_0x57a5b1,_0xc66748),_0x57a5b1=_0x4a28b4['x']-_0x4a28b4['ndx']*_0x4a28b4['w'],_0xc66748=_0x4a28b4['y']-_0x4a28b4['ndy']*_0x4a28b4['w'],_0x49bcc1=_0x4a28b4['l']/0x2,_0x49bcc1>_0x4a28b4['l']/0x2&&(_0x49bcc1=_0x4a28b4['l']/0x2),0x1>_0x49bcc1?_0x46c923['lineTo'](_0x57a5b1,_0xc66748):_0x46c923['quadraticCurveTo'](_0x57a5b1,_0xc66748,_0x57a5b1-_0x4a28b4['dx']*_0x49bcc1,_0xc66748-_0x4a28b4['dy']*_0x49bcc1);
_0x4a28b4=_0x4ceb00[0x1];
_0xc66748=_0x4ceb00[0x2];
_0x49bcc1=_0xc66748['l']/0x2;
_0x49bcc1>_0xc66748['l']/0x2&&(_0x49bcc1=_0xc66748['l']/0x2);
0x1>_0x49bcc1&&(_0x49bcc1=0x0);
_0x57a5b1=_0x4a28b4['x']-_0x4a28b4['ndx']*_0x4a28b4['w']+_0xc66748['dx']*_0x49bcc1;
_0xc66748=_0x4a28b4['y']-_0x4a28b4['ndy']*_0x4a28b4['w']+_0xc66748['dy']*_0x49bcc1;
_0x46c923['lineTo'](_0x57a5b1,_0xc66748);
_0x57a5b1=_0x4a28b4['x']-_0x4a28b4['ndx']*_0x4a28b4['w'];
_0xc66748=_0x4a28b4['y']-_0x4a28b4['ndy']*_0x4a28b4['w'];
_0x3fae57=_0x4ceb00[0x0]['x']-_0x4ceb00[0x0]['dx']*_0x4ceb00[0x0]['w'];
_0x4a28b4=_0x4ceb00[0x0]['y']-_0x4ceb00[0x0]['dy']*_0x4ceb00[0x0]['w'];
_0x46c923['quadraticCurveTo'](_0x57a5b1,_0xc66748,_0x3fae57,_0x4a28b4);
_0x46c923['closePath']();
_0x46c923['fillStyle']='rgba(127,127,127,0.75)';
_0x46c923['fill']();
_0x5d2d02=0x8;
for(_0x3fae57=0x0;
_0x3fae57<_0x4ceb00['length'];
_0x3fae57++)_0x4a28b4=_0x4ceb00[_0x3fae57],_0x57a5b1=ig['system']['clock']['delta']()-_0x4a28b4['time'],_0x57a5b1/=this['pollMaxDuration'],0x1<_0x57a5b1&&(_0x57a5b1=0x1),_0x57a5b1=0x1-_0x57a5b1,_0x4a28b4['t']=_0x57a5b1,_0x4a28b4['w']=_0x5d2d02*_0x57a5b1*_0x57a5b1;
_0x46c923['beginPath']();
_0x4a28b4=_0x4ceb00[0x0];
_0x57a5b1=_0x4a28b4['x']-_0x4a28b4['dx']*_0x4a28b4['w'];
_0xc66748=_0x4a28b4['y']-_0x4a28b4['dy']*_0x4a28b4['w'];
_0x46c923['moveTo'](_0x57a5b1,_0xc66748);
_0x4a28b4=_0x4ceb00[0x1];
_0x57a5b1=_0x4a28b4['x']+_0x4a28b4['ndx']*_0x4a28b4['w'];
_0xc66748=_0x4a28b4['y']+_0x4a28b4['ndy']*_0x4a28b4['w'];
_0x89c8ce=_0x4ceb00[0x2];
_0x49bcc1=_0x89c8ce['l']/0x2;
_0x49bcc1>_0x89c8ce['l']/0x2&&(_0x49bcc1=_0x89c8ce['l']/0x2);
0x1>_0x49bcc1?_0x46c923['lineTo'](_0x57a5b1,_0xc66748):_0x46c923['quadraticCurveTo'](_0x57a5b1,_0xc66748,_0x57a5b1+_0x89c8ce['dx']*_0x49bcc1,_0xc66748+_0x89c8ce['dy']*_0x49bcc1);
for(_0x3fae57=0x2;
_0x3fae57<_0x4ceb00['length']-0x1;
_0x3fae57++)_0x4a28b4=_0x4ceb00[_0x3fae57],_0x49bcc1=_0x4a28b4['l']/0x2,_0x49bcc1>_0x4a28b4['l']/0x2&&(_0x49bcc1=_0x4a28b4['l']/0x2),0x1>_0x49bcc1&&(_0x49bcc1=0x0),_0x57a5b1=_0x4a28b4['x']+_0x4a28b4['ndx']*_0x4a28b4['w']-_0x4a28b4['dx']*_0x49bcc1,_0xc66748=_0x4a28b4['y']+_0x4a28b4['ndy']*_0x4a28b4['w']-_0x4a28b4['dy']*_0x49bcc1,_0x46c923['lineTo'](_0x57a5b1,_0xc66748),_0x57a5b1=_0x4a28b4['x']+_0x4a28b4['ndx']*_0x4a28b4['w'],_0xc66748=_0x4a28b4['y']+_0x4a28b4['ndy']*_0x4a28b4['w'],_0x89c8ce=_0x4ceb00[_0x3fae57+0x1],_0x49bcc1=_0x89c8ce['l']/0x2,_0x49bcc1>_0x89c8ce['l']/0x2&&(_0x49bcc1=_0x89c8ce['l']/0x2),0x1>_0x49bcc1?_0x46c923['lineTo'](_0x57a5b1,_0xc66748):_0x46c923['quadraticCurveTo'](_0x57a5b1,_0xc66748,_0x57a5b1+_0x89c8ce['dx']*_0x49bcc1,_0xc66748+_0x89c8ce['dy']*_0x49bcc1);
_0x4a28b4=_0x4ceb00[_0x4ceb00['length']-0x1];
_0x49bcc1=_0x5d2d02;
_0x49bcc1>_0x4a28b4['l']/0x2&&(_0x49bcc1=_0x4a28b4['l']/0x2);
0x1>_0x49bcc1&&(_0x49bcc1=0x0);
_0x57a5b1=_0x4a28b4['x']+_0x4a28b4['ndx']*_0x4a28b4['w']-_0x4a28b4['dx']*_0x49bcc1;
_0xc66748=_0x4a28b4['y']+_0x4a28b4['ndy']*_0x4a28b4['w']-_0x4a28b4['dy']*_0x49bcc1;
_0x46c923['lineTo'](_0x57a5b1,_0xc66748);
_0x4a28b4=_0x4ceb00[_0x4ceb00['length']-0x1];
_0x57a5b1=_0x4a28b4['x']+_0x4a28b4['dx']*_0x4a28b4['w'];
_0xc66748=_0x4a28b4['y']+_0x4a28b4['dy']*_0x4a28b4['w'];
_0x46c923['lineTo'](_0x57a5b1,_0xc66748);
_0x4a28b4=_0x4ceb00[_0x4ceb00['length']-0x1];
_0x57a5b1=_0x4a28b4['x']-_0x4a28b4['ndx']*_0x4a28b4['w']-_0x4a28b4['dx']*_0x49bcc1;
_0xc66748=_0x4a28b4['y']-_0x4a28b4['ndy']*_0x4a28b4['w']-_0x4a28b4['dy']*_0x49bcc1;
_0x46c923['lineTo'](_0x57a5b1,_0xc66748);
for(_0x3fae57=_0x4ceb00['length']-0x2;
0x2<=_0x3fae57;
_0x3fae57--)_0x4a28b4=_0x4ceb00[_0x3fae57],_0xc66748=_0x4ceb00[_0x3fae57+0x1],_0x49bcc1=_0xc66748['l']/0x2,_0x49bcc1>_0xc66748['l']/0x2&&(_0x49bcc1=_0xc66748['l']/0x2),0x1>_0x49bcc1&&(_0x49bcc1=0x0),_0x57a5b1=_0x4a28b4['x']-_0x4a28b4['ndx']*_0x4a28b4['w']+_0xc66748['dx']*_0x49bcc1,_0xc66748=_0x4a28b4['y']-_0x4a28b4['ndy']*_0x4a28b4['w']+_0xc66748['dy']*_0x49bcc1,_0x46c923['lineTo'](_0x57a5b1,_0xc66748),_0x57a5b1=_0x4a28b4['x']-_0x4a28b4['ndx']*_0x4a28b4['w'],_0xc66748=_0x4a28b4['y']-_0x4a28b4['ndy']*_0x4a28b4['w'],_0x49bcc1=_0x4a28b4['l']/0x2,_0x49bcc1>_0x4a28b4['l']/0x2&&(_0x49bcc1=_0x4a28b4['l']/0x2),0x1>_0x49bcc1?_0x46c923['lineTo'](_0x57a5b1,_0xc66748):_0x46c923['quadraticCurveTo'](_0x57a5b1,_0xc66748,_0x57a5b1-_0x4a28b4['dx']*_0x49bcc1,_0xc66748-_0x4a28b4['dy']*_0x49bcc1);
_0x4a28b4=_0x4ceb00[0x1];
_0xc66748=_0x4ceb00[0x2];
_0x49bcc1=_0xc66748['l']/0x2;
_0x49bcc1>_0xc66748['l']/0x2&&(_0x49bcc1=_0xc66748['l']/0x2);
0x1>_0x49bcc1&&(_0x49bcc1=0x0);
_0x57a5b1=_0x4a28b4['x']-_0x4a28b4['ndx']*_0x4a28b4['w']+_0xc66748['dx']*_0x49bcc1;
_0xc66748=_0x4a28b4['y']-_0x4a28b4['ndy']*_0x4a28b4['w']+_0xc66748['dy']*_0x49bcc1;
_0x46c923['lineTo'](_0x57a5b1,_0xc66748);
_0x57a5b1=_0x4a28b4['x']-_0x4a28b4['ndx']*_0x4a28b4['w'];
_0xc66748=_0x4a28b4['y']-_0x4a28b4['ndy']*_0x4a28b4['w'];
_0x3fae57=_0x4ceb00[0x0]['x']-_0x4ceb00[0x0]['dx']*_0x4ceb00[0x0]['w'];
_0x4a28b4=_0x4ceb00[0x0]['y']-_0x4ceb00[0x0]['dy']*_0x4ceb00[0x0]['w'];
_0x46c923['quadraticCurveTo'](_0x57a5b1,_0xc66748,_0x3fae57,_0x4a28b4);
_0x46c923['closePath']();
_0x46c923['fillStyle']='rgb(255,255,255)';
_0x46c923['fill']();

}
},'detectSlashes':function(){
if(!(0x2>this['nodeList']['length'])){
for(var _0x553fc9=this['nodeList'][this['nodeList']['length']-0x1],_0x5bdcd8=this['nodeList'][this['nodeList']['length']-0x2],_0x5aa971=[],_0x3b0882=this['control']['spawner']['fruitList'],_0x1f1dbd=0x0;
_0x1f1dbd<_0x3b0882['length'];
_0x1f1dbd++){
var _0x2ef8e8=_0x3b0882[_0x1f1dbd];
if(!_0x2ef8e8['_killed']&&!_0x2ef8e8['isSlashed']){
_0x5aa971['push'](_0x2ef8e8);
var _0x216b0b=_0x2ef8e8['detectIntersect'](_0x5bdcd8,_0x553fc9);
_0x216b0b&&(_0x216b0b={

},_0x216b0b['x']=_0x553fc9['x']-_0x5bdcd8['x'],_0x216b0b['y']=_0x553fc9['y']-_0x5bdcd8['y'],_0x2ef8e8['slash'](_0x216b0b));

}
}_0x5aa971=[];
_0x3b0882=this['control']['spawner']['bombList'];
for(_0x1f1dbd=0x0;
_0x1f1dbd<_0x3b0882['length'];
_0x1f1dbd++)if(_0x2ef8e8=_0x3b0882[_0x1f1dbd],!_0x2ef8e8['_killed']&&!_0x2ef8e8['isSlashed']&&(_0x5aa971['push'](_0x2ef8e8),_0x2ef8e8['detectIntersect'](_0x5bdcd8,_0x553fc9)))_0x216b0b={

},_0x216b0b['x']=_0x553fc9['x']-_0x5bdcd8['x'],_0x216b0b['y']=_0x553fc9['y']-_0x5bdcd8['y'],_0x2ef8e8['slash'](_0x216b0b);

}
},'rayCircleIntersect':function(_0x6c419b,_0xe528f,_0x2fc459,_0x318ac0){
var _0x4eee59=0x0,_0x488a54=0x0,_0x4eee59=_0xe528f['x']-_0x6c419b['x'],_0x488a54=_0xe528f['y']-_0x6c419b['y'],_0x342040=0x0;
_0xe528f=_0x6c419b['x']-_0x2fc459['x'];
_0x342040=_0x6c419b['y']-_0x2fc459['y'];
_0x6c419b=_0x4eee59*_0x4eee59+_0x488a54*_0x488a54;
_0x4eee59=0x2*(_0xe528f*_0x4eee59+_0x342040*_0x488a54);
_0x488a54=_0x4eee59*_0x4eee59-0x4*_0x6c419b*(_0xe528f*_0xe528f+_0x342040*_0x342040-_0x318ac0*_0x318ac0);
return!(0x0>_0x488a54)&&(_0x488a54=Math['sqrt'](_0x488a54),_0x318ac0=(-_0x4eee59-_0x488a54)/(0x2*_0x6c419b),_0x4eee59=(-_0x4eee59+_0x488a54)/(0x2*_0x6c419b),0x0<=_0x318ac0&&0x1>=_0x318ac0||0x0<=_0x4eee59&&0x1>=_0x4eee59||0x0>_0x318ac0&&0x1<_0x4eee59)?!0x0:!0x1;

},'hide':function(){
this['hidden']=!0x0;

},'show':function(){
this['hidden']=!0x1;

},'setupTest':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.particle-gen')['requires']('impact.impact')['defines'](function(){
ParticleGenerator=ig['Class']['extend']({
'pos':{
'x':0x0,'y':0x0
},'offset':{
'x':0x0,'y':0x0
},'angle':0x0,'vector':{
'x':0x0,'y':0x0
},'spin':0x0,'type':0x0,'images':[],'parentEntity':null,'particles':[],'particlesKilled':0x0,'emitType':0x0,'init':function(){

},'setParentEntity':function(_0x54728d){
this['parentEntity']=_0x54728d;

},'setImages':function(_0x491e07){
this['images']=_0x491e07;

},'emitParticle':function(_0x5cc1e3){
var _0x1f1187=this['pos']['x'],_0x49b155=this['pos']['y'];
if(this['parentEntity'])var _0x1f1187=this['parentEntity']['pos']['x'],_0x49b155=this['parentEntity']['pos']['y'],_0x54dc2f=Math['sin'](this['parentEntity']['angle']),_0x146b56=Math['cos'](this['parentEntity']['angle']),_0x5f170d=this['pos']['x']*_0x54dc2f+this['pos']['y']*_0x146b56,_0x1f1187=_0x1f1187+(this['pos']['x']*_0x146b56-this['pos']['y']*_0x54dc2f),_0x49b155=_0x49b155+_0x5f170d;
_0x1f1187=new ParticleGenerator['Particle'](this,_0x1f1187,_0x49b155);
_0x5cc1e3&&!isNaN(_0x5cc1e3['x'])&&!isNaN(_0x5cc1e3['y'])&&(_0x1f1187['vector']['x']=_0x5cc1e3['x'],_0x1f1187['vector']['y']=_0x5cc1e3['y']);
0x0<this['images']['length']&&(_0x5cc1e3=Math['floor'](Math['random']()*this['images']['length']),_0x1f1187['setImage'](this['images'][_0x5cc1e3]));
this['particles']['push'](_0x1f1187);
return _0x1f1187;

},'update':function(){
this['updateParticles']();

},'drawParticles':function(_0x13e828,_0x1265e2){
for(var _0x42f831=0x0;
_0x42f831<this['particles']['length'];
_0x42f831++)this['particles'][_0x42f831]['draw'](_0x13e828,_0x1265e2);

},'updateParticles':function(){
for(var _0x3e4231=0x0;
_0x3e4231<this['particles']['length'];
_0x3e4231++)this['particles'][_0x3e4231]['update']();

},'checkParticlesKilled':function(){
return this['particles']['length']>this['particlesKilled']?!0x1:!0x0;

}
});
ParticleGenerator['Particle']=ig['Class']['extend']({
'pos':{
'x':0x0,'y':0x0
},'angle':0x0,'vector':{
'x':0x0,'y':0x0
},'spin':0x0,'alpha':0x1,'scale':0x1,'modScale':0x1,'mirror':!0x1,'g':0x12c,'time':0x0,'duration':0.4,'type':0x0,'image':null,'imageOffset':{
'x':0x0,'y':0x0
},'red':0xff,'green':0xff,'blue':0xff,'_killed':!0x1,'init':function(_0x2a1d13,_0x6c2a3d,_0x600e96){
this['generator']=_0x2a1d13;
this['pos']['x']=_0x6c2a3d;
this['pos']['y']=_0x600e96;
this['duration']=0.4+0.2*Math['random']();

},'draw':function(_0x4a5b44,_0x4faae1){
if(!this['_killed']){
isNaN(_0x4a5b44)&&(_0x4a5b44=0x0);
isNaN(_0x4faae1)&&(_0x4faae1=0x0);
var _0x26dfcf=ig['system']['context'],_0x475e40=this['pos']['x']+_0x4a5b44,_0x5620d5=this['pos']['y']+_0x4faae1,_0x4cc4dc=this['angle'];
_0x26dfcf['save']();
_0x26dfcf['translate'](_0x475e40,_0x5620d5);
_0x26dfcf['rotate'](_0x4cc4dc);
_0x26dfcf['globalAlpha']=this['alpha'];
this['image']?(_0x475e40=0x1,this['mirror']&&(_0x475e40=-0x1),_0x26dfcf['scale'](this['scale']*this['modScale']*_0x475e40,this['scale']*this['modScale']),this['image']['draw'](this['imageOffset']['x'],this['imageOffset']['y'])):(_0x26dfcf['scale'](this['scale']*this['modScale'],this['scale']*this['modScale']),_0x26dfcf['beginPath'](),_0x26dfcf['moveTo'](-0xa,-0x0),_0x475e40=-0x0,_0x5620d5=-0x4,_0x26dfcf['quadraticCurveTo'](_0x475e40-0xa,_0x5620d5,_0x475e40,_0x5620d5),_0x475e40=0xa,_0x5620d5=-0x0,_0x26dfcf['quadraticCurveTo'](_0x475e40,_0x5620d5-0x4,_0x475e40,_0x5620d5),_0x475e40=0x0,_0x5620d5=0x4,_0x26dfcf['quadraticCurveTo'](_0x475e40+0xa,_0x5620d5,_0x475e40,_0x5620d5),_0x475e40=-0xa,_0x5620d5=0x0,_0x26dfcf['quadraticCurveTo'](_0x475e40,_0x5620d5+0x4,_0x475e40,_0x5620d5),_0x26dfcf['closePath'](),_0x26dfcf['fillStyle']='rgb('+this['red']+','+this['green']+','+this['blue']+')',_0x26dfcf['fill']());
_0x26dfcf['restore']();

}
},'update':function(){
if(!this['_killed']){
this['time']+=ig['system']['tick'];
var _0x5d25d8=this['duration'];
this['time']>this['duration']-_0x5d25d8&&(_0x5d25d8=(this['time']-(this['duration']-_0x5d25d8))/_0x5d25d8,this['modScale']=0x1-_0x5d25d8);
_0x5d25d8=0.2;
this['time']>this['duration']-_0x5d25d8&&(_0x5d25d8=(this['time']-(this['duration']-_0x5d25d8))/_0x5d25d8,this['alpha']=0x1-_0x5d25d8);
this['time']>this['duration']&&this['kill']();
this['updatePos'](ig['system']['tick']);
this['pos']['y']>ig['system']['height']+0x46&&this['kill']();

}
},'updatePos':function(_0x5b8a05){
isNaN(_0x5b8a05)||0x0==_0x5b8a05||(this['pos']['x']+=this['vector']['x']*_0x5b8a05,this['pos']['y']+=this['vector']['y']*_0x5b8a05,this['vector']['y']+=this['g']*_0x5b8a05,this['angle']+=this['spin']*_0x5b8a05);

},'setImage':function(_0x32aa5e){
this['image']=_0x32aa5e;
this['imageOffset']['x']=-this['image']['width']/0x2;
this['imageOffset']['y']=-this['image']['height']/0x2;

},'kill':function(){
this['_killed']=!0x0;
this['generator']&&(this['generator']['particlesKilled']+=0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game-fruit')['requires']('impact.entity','plugins.particle-gen')['defines'](function(){
EntityGameFruit=ig['Entity']['extend']({
'zIndex':0x7d0,'frozen':!0x1,'fruitId':0x0,'detectionRadius':0x32,'detectionShape':[],'detectionShapePointList':[],'angle':0x0,'scale':0.75,'mirror':!0x1,'vector':{
'x':0x0,'y':0x0
},'spin':0x0,'g':0x12c,'slashStrength':0x64,'slashAngle':0x0,'weightMod':0x1,'speedMod':0x1,'imageSet':[[new ig['Image']('media/graphics/game/fruit/apple/apple.png'),new ig['Image']('media/graphics/game/fruit/apple/apple-hor-slash1.png'),new ig['Image']('media/graphics/game/fruit/apple/apple-hor-slash2.png'),new ig['Image']('media/graphics/game/fruit/apple/apple-vert-slash1.png'),new ig['Image']('media/graphics/game/fruit/apple/apple-vert-slash2.png')],[new ig['Image']('media/graphics/game/fruit/banana/banana.png'),new ig['Image']('media/graphics/game/fruit/banana/banana-hor-slash1.png'),new ig['Image']('media/graphics/game/fruit/banana/banana-hor-slash2.png'),new ig['Image']('media/graphics/game/fruit/banana/banana-vert-slash1.png'),new ig['Image']('media/graphics/game/fruit/banana/banana-vert-slash2.png')],[new ig['Image']('media/graphics/game/fruit/cherry/cherry.png'),new ig['Image']('media/graphics/game/fruit/cherry/cherry-hor-slash1.png'),new ig['Image']('media/graphics/game/fruit/cherry/cherry-hor-slash2.png'),new ig['Image']('media/graphics/game/fruit/cherry/cherry-vert-slash1.png'),new ig['Image']('media/graphics/game/fruit/cherry/cherry-vert-slash2.png')],[new ig['Image']('media/graphics/game/fruit/coco/coco.png'),new ig['Image']('media/graphics/game/fruit/coco/coco-hor-slash1.png'),new ig['Image']('media/graphics/game/fruit/coco/coco-hor-slash2.png'),new ig['Image']('media/graphics/game/fruit/coco/coco-vert-slash1.png'),new ig['Image']('media/graphics/game/fruit/coco/coco-vert-slash2.png')],[new ig['Image']('media/graphics/game/fruit/kiwi/kiwi.png'),new ig['Image']('media/graphics/game/fruit/kiwi/kiwi-hor-slash1.png'),new ig['Image']('media/graphics/game/fruit/kiwi/kiwi-hor-slash2.png'),new ig['Image']('media/graphics/game/fruit/kiwi/kiwi-vert-slash1.png'),new ig['Image']('media/graphics/game/fruit/kiwi/kiwi-vert-slash2.png')],[new ig['Image']('media/graphics/game/fruit/orange/orange.png'),new ig['Image']('media/graphics/game/fruit/orange/orange-hor-slash1.png'),new ig['Image']('media/graphics/game/fruit/orange/orange-hor-slash2.png'),new ig['Image']('media/graphics/game/fruit/orange/orange-vert-slash1.png'),new ig['Image']('media/graphics/game/fruit/orange/orange-vert-slash2.png')],[new ig['Image']('media/graphics/game/fruit/pear/pear.png'),new ig['Image']('media/graphics/game/fruit/pear/pear-hor-slash1.png'),new ig['Image']('media/graphics/game/fruit/pear/pear-hor-slash2.png'),new ig['Image']('media/graphics/game/fruit/pear/pear-vert-slash1.png'),new ig['Image']('media/graphics/game/fruit/pear/pear-vert-slash2.png')],[new ig['Image']('media/graphics/game/fruit/pineapple/pineapple.png'),new ig['Image']('media/graphics/game/fruit/pineapple/pineapple-hor-slash1.png'),new ig['Image']('media/graphics/game/fruit/pineapple/pineapple-hor-slash2.png'),new ig['Image']('media/graphics/game/fruit/pineapple/pineapple-vert-slash1.png'),new ig['Image']('media/graphics/game/fruit/pineapple/pineapple-vert-slash2.png')],[new ig['Image']('media/graphics/game/fruit/strawberry/strawberry.png'),new ig['Image']('media/graphics/game/fruit/strawberry/strawberry-hor-slash1.png'),new ig['Image']('media/graphics/game/fruit/strawberry/strawberry-hor-slash2.png'),new ig['Image']('media/graphics/game/fruit/strawberry/strawberry-vert-slash1.png'),new ig['Image']('media/graphics/game/fruit/strawberry/strawberry-vert-slash2.png')]],'wholeImage':null,'horSlash1Image':null,'horSlash2Image':null,'vertSlash1Image':null,'vertSlash2Image':null,'wholeImageOffset':{
'x':0x0,'y':0x0
},'horSlash1ImageOffset':{
'x':0x0,'y':0x0
},'horSlash2ImageOffset':{
'x':0x0,'y':0x0
},'vertSlash1ImageOffset':{
'x':0x0,'y':0x0
},'vertSlash2ImageOffset':{
'x':0x0,'y':0x0
},'isSlashed':!0x1,'slashLength':0x96,'slashWidth':0x8,'slashVector':{
'x':0x0,'y':0x0
},'slashNormal':{
'x':0x0,'y':0x0
},'slashTime':0x0,'slashType':0x0,'slashDir':0x0,'slashParts':[],'relAngle':0x0,'particleImages':[new ig['Image']('media/graphics/game/fx/particles/particle-apple.png'),new ig['Image']('media/graphics/game/fx/particles/particle-banana.png'),new ig['Image']('media/graphics/game/fx/particles/particle-cherry.png'),new ig['Image']('media/graphics/game/fx/particles/particle-coco.png'),new ig['Image']('media/graphics/game/fx/particles/particle-kiwi.png'),new ig['Image']('media/graphics/game/fx/particles/particle-orange.png'),new ig['Image']('media/graphics/game/fx/particles/particle-pear.png'),new ig['Image']('media/graphics/game/fx/particles/particle-pineapple.png'),new ig['Image']('media/graphics/game/fx/particles/particle-strawberry.png')],'particleImage':null,'particleGen':null,'spawner':null,'control':null,'pointer':null,'init':function(_0x32fcf6,_0x329cef,_0xc15be3){
this['parent'](_0x32fcf6,_0x329cef,_0xc15be3);

},'ready':function(){
this['control']=ig['game']['getEntitiesByType'](EntityGameControl)[0x0];
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
this['particleGen']=new ParticleGenerator();
this['particleGen']['setParentEntity'](this);
this['setFruitId'](0x0);

},'draw':function(){
this['isSlashed']?(this['drawSlashParts'](),this['slashFlash']&&this['drawSlash']()):this['drawWhole']();
this['particleGen']['drawParticles']();

},'update':function(){
if(!this['frozen']&&!this['control']['gamePaused']){
if(this['isSlashed'])this['updateSlash']();
else if(this['pos']['x']+=this['vector']['x']*ig['system']['tick']*this['speedMod'],this['pos']['y']+=this['vector']['y']*ig['system']['tick']*this['speedMod'],this['vector']['y']+=this['g']*ig['system']['tick']*this['weightMod']*this['speedMod'],this['angle']+=this['spin']*ig['system']['tick']*this['weightMod']*this['speedMod'],-0x64>this['pos']['x']||this['pos']['x']>ig['system']['width']+0x64||this['pos']['y']>ig['system']['height']+0x64){
this['kill']();
this['control']['fruitMissed']();
return;

}this['particleGen']['updateParticles']();

}
},'setFruitId':function(_0x5a156a){
-0x1==_0x5a156a&&(_0x5a156a=Math['floor'](Math['random']()*this['imageSet']['length']));
if(0x0>_0x5a156a||_0x5a156a>=this['imageSet']['length'])return!0x1;
this['mirror']=!0x1;
0.5>Math['random']()&&(this['mirror']=!0x0);
this['fruitId']=_0x5a156a;
this['wholeImage']=this['imageSet'][_0x5a156a][0x0];
this['horSlash1Image']=this['imageSet'][_0x5a156a][0x1];
this['horSlash2Image']=this['imageSet'][_0x5a156a][0x2];
this['vertSlash1Image']=this['imageSet'][_0x5a156a][0x3];
this['vertSlash2Image']=this['imageSet'][_0x5a156a][0x4];
this['wholeImageOffset']['x']=-this['wholeImage']['width']/0x2;
this['wholeImageOffset']['y']=-this['wholeImage']['height']/0x2;
this['horSlash1ImageOffset']['x']=-this['horSlash1Image']['width']/0x2;
this['horSlash1ImageOffset']['y']=-this['horSlash1Image']['height']/0x2;
this['horSlash2ImageOffset']['x']=-this['horSlash2Image']['width']/0x2;
this['horSlash2ImageOffset']['y']=-this['horSlash2Image']['height']/0x2;
this['vertSlash1ImageOffset']['x']=-this['vertSlash1Image']['width']/0x2;
this['vertSlash1ImageOffset']['y']=-this['vertSlash1Image']['height']/0x2;
this['vertSlash2ImageOffset']['x']=-this['vertSlash2Image']['width']/0x2;
this['vertSlash2ImageOffset']['y']=-this['vertSlash2Image']['height']/0x2;
switch(_0x5a156a){
case 0x0:this['detectionRadius']=0x32;
break;
case 0x1:this['detectionShape']=[];
this['detectionShape']['push']({
'x':0x19,'y':0x15
});
this['detectionShape']['push']({
'x':0x5e,'y':0x32
});
this['detectionShape']['push']({
'x':0xb0,'y':0x2c
});
this['detectionShape']['push']({
'x':0xad,'y':0x44
});
this['detectionShape']['push']({
'x':0x88,'y':0x5a
});
this['detectionShape']['push']({
'x':0x3b,'y':0x55
});
this['detectionShape']['push']({
'x':0x12,'y':0x38
});
this['detectionShape']['push']({
'x':0xe,'y':0x20
});
for(_0x5a156a=0x0;
_0x5a156a<this['detectionShape']['length'];
_0x5a156a++){
var _0x2c4fdd=this['detectionShape'][_0x5a156a];
_0x2c4fdd['x']-=this['wholeImage']['width']/0x2;
_0x2c4fdd['y']-=this['wholeImage']['height']/0x2;

}this['detectionRadius']=0x4b;
break;
case 0x2:this['detectionRadius']=0x1a;
break;
case 0x3:this['detectionRadius']=0x36;
break;
case 0x4:this['detectionRadius']=0x2d;
break;
case 0x5:this['detectionRadius']=0x39;
break;
case 0x6:this['detectionShape']=[];
this['detectionShape']['push']({
'x':0x8,'y':0x1c
});
this['detectionShape']['push']({
'x':0x3c,'y':0x14
});
this['detectionShape']['push']({
'x':0x50,'y':0x7b
});
this['detectionShape']['push']({
'x':0xa,'y':0x87
});
for(_0x5a156a=0x0;
_0x5a156a<this['detectionShape']['length'];
_0x5a156a++)_0x2c4fdd=this['detectionShape'][_0x5a156a],_0x2c4fdd['x']-=this['wholeImage']['width']/0x2,_0x2c4fdd['y']-=this['wholeImage']['height']/0x2;
this['detectionRadius']=0x29;
break;
case 0x7:this['detectionRadius']=0x36;
break;
case 0x8:this['detectionRadius']=0x24;

}this['particleImage']=this['particleImages'][this['fruitId']];
this['particleGen']['setImages']([this['particleImage']]);

},'drawWhole':function(){
var _0x3c22ef=ig['system']['context'],_0x517647=this['pos']['x'],_0x235bcb=this['pos']['y'],_0x34e876=this['angle'],_0x2ad2e2=0x1;
this['mirror']&&(_0x2ad2e2=-0x1);
_0x3c22ef['save']();
_0x3c22ef['translate'](_0x517647,_0x235bcb);
_0x3c22ef['rotate'](_0x34e876);
_0x3c22ef['scale'](this['scale']*_0x2ad2e2,this['scale']);
this['wholeImage']['draw'](this['wholeImageOffset']['x'],this['wholeImageOffset']['y']);
_0x3c22ef['restore']();

},'drawSlash':function(){
if(this['isSlashed']){
var _0x8d228f=ig['system']['context'];
_0x8d228f['save']();
_0x8d228f['beginPath']();
var _0xdfc1ab=this['pos']['x']-this['slashNormal']['x']*this['slashWidth']/0x2*this['scale'],_0x1fcde=this['pos']['y']-this['slashNormal']['y']*this['slashWidth']/0x2*this['scale'];
_0x8d228f['moveTo'](_0xdfc1ab,_0x1fcde);
_0xdfc1ab=this['pos']['x']+this['slashVector']['x']*this['slashLength']*this['scale'];
_0x1fcde=this['pos']['y']+this['slashVector']['y']*this['slashLength']*this['scale'];
_0x8d228f['lineTo'](_0xdfc1ab,_0x1fcde);
_0xdfc1ab=this['pos']['x']+this['slashNormal']['x']*this['slashWidth']/0x2*this['scale'];
_0x1fcde=this['pos']['y']+this['slashNormal']['y']*this['slashWidth']/0x2*this['scale'];
_0x8d228f['lineTo'](_0xdfc1ab,_0x1fcde);
_0xdfc1ab=this['pos']['x']-this['slashVector']['x']*this['slashLength']*this['scale'];
_0x1fcde=this['pos']['y']-this['slashVector']['y']*this['slashLength']*this['scale'];
_0x8d228f['lineTo'](_0xdfc1ab,_0x1fcde);
_0x8d228f['closePath']();
_0x8d228f['fillStyle']='rgb(255,255,255)';
_0x8d228f['fill']();
_0x8d228f['restore']();
0x1==this['slashType']&&(_0x8d228f['save'](),_0x8d228f['beginPath'](),_0xdfc1ab=this['pos']['x']-0x2*(this['slashNormal']['x']*this['slashWidth'])*this['scale'],_0x1fcde=this['pos']['y']-0x2*(this['slashNormal']['y']*this['slashWidth'])*this['scale'],_0x8d228f['moveTo'](_0xdfc1ab,_0x1fcde),_0xdfc1ab=this['pos']['x']+this['slashVector']['x']*this['slashWidth']/0x2*this['scale'],_0x1fcde=this['pos']['y']+this['slashVector']['y']*this['slashWidth']/0x2*this['scale'],_0x8d228f['lineTo'](_0xdfc1ab,_0x1fcde),_0xdfc1ab=this['pos']['x']+0x2*(this['slashNormal']['x']*this['slashWidth'])*this['scale'],_0x1fcde=this['pos']['y']+0x2*(this['slashNormal']['y']*this['slashWidth'])*this['scale'],_0x8d228f['lineTo'](_0xdfc1ab,_0x1fcde),_0xdfc1ab=this['pos']['x']-this['slashVector']['x']*this['slashWidth']/0x2*this['scale'],_0x1fcde=this['pos']['y']-this['slashVector']['y']*this['slashWidth']/0x2*this['scale'],_0x8d228f['lineTo'](_0xdfc1ab,_0x1fcde),_0x8d228f['closePath'](),_0x8d228f['fillStyle']='rgb(255,255,255)',_0x8d228f['fill'](),_0x8d228f['restore']());

}
},'updateSlash':function(){
if(this['isSlashed']){
if(this['control']['gameOver']||this['control']['tutorialMode'])this['slashTime']-=ig['system']['tick'];
0.05<this['control']['time']-this['slashTime']&&(this['slashFlash']=!0x1);
this['updateSlashParts']();

}
},'slash':function(_0x1463c5){
if(!this['isSlashed']){
this['slashFlash']=this['isSlashed']=!0x0;
var _0x400028=Math['sqrt'](_0x1463c5['x']*_0x1463c5['x']+_0x1463c5['y']*_0x1463c5['y']);
this['slashVector']={
'x':0x0,'y':0x0
};
this['slashVector']['x']=_0x1463c5['x']/_0x400028;
this['slashVector']['y']=_0x1463c5['y']/_0x400028;
this['slashNormal']['x']=-this['slashVector']['y'];
this['slashNormal']['y']=this['slashVector']['x'];
this['slashTime']=this['control']['time'];
this['slashType']=0x0;
this['slashAngle']=Math['atan2'](-this['slashVector']['x'],-this['slashVector']['y']);
this['relAngle']=this['angle']+this['slashAngle'];
this['relAngle']%=0x2*Math['PI'];
0x0>this['relAngle']&&(this['relAngle']=0x2*Math['PI']+this['relAngle']);
_0x1463c5=this['slashStrength'];
this['slashDir']=this['relAngle']<0.25*Math['PI']?0x0:this['relAngle']<0.75*Math['PI']?0x1:this['relAngle']<1.25*Math['PI']?0x2:this['relAngle']<1.75*Math['PI']?0x3:0x0;
_0x400028={
'pos':{
'x':0x0,'y':0x0
},'v':{
'x':0x0,'y':0x0
}
};
_0x400028['angle']=this['angle'];
0x0==this['slashDir']||0x2==this['slashDir']?(_0x400028['v']['x']=-this['slashNormal']['x']*_0x1463c5,_0x400028['v']['y']=-this['slashNormal']['y']*_0x1463c5,_0x400028['spin']=-0.5*Math['PI'],_0x400028['img']=this['vertSlash2Image'],_0x400028['imgOffset']=this['vertSlash2ImageOffset']):(_0x400028['v']['x']=this['slashNormal']['x']*_0x1463c5,_0x400028['v']['y']=this['slashNormal']['y']*_0x1463c5,_0x400028['spin']=0.5*Math['PI'],_0x400028['img']=this['horSlash2Image'],_0x400028['imgOffset']=this['horSlash2ImageOffset']);
if(0x2==this['slashDir']||0x1==this['slashDir'])_0x400028['v']['x']=-_0x400028['v']['x'],_0x400028['v']['y']=-_0x400028['v']['y'],_0x400028['spin']=-_0x400028['spin'];
this['slashParts']['push'](_0x400028);
_0x400028={
'pos':{
'x':0x0,'y':0x0
},'v':{
'x':0x0,'y':0x0
}
};
_0x400028['angle']=this['angle'];
0x0==this['slashDir']||0x2==this['slashDir']?(_0x400028['v']['x']=this['slashNormal']['x']*_0x1463c5,_0x400028['v']['y']=this['slashNormal']['y']*_0x1463c5,_0x400028['img']=this['vertSlash1Image'],_0x400028['spin']=0.5*Math['PI'],_0x400028['imgOffset']=this['vertSlash1ImageOffset']):(_0x400028['v']['x']=-this['slashNormal']['x']*_0x1463c5,_0x400028['v']['y']=-this['slashNormal']['y']*_0x1463c5,_0x400028['spin']=-0.5*Math['PI'],_0x400028['img']=this['horSlash1Image'],_0x400028['imgOffset']=this['horSlash1ImageOffset']);
if(0x2==this['slashDir']||0x1==this['slashDir'])_0x400028['v']['x']=-_0x400028['v']['x'],_0x400028['v']['y']=-_0x400028['v']['y'],_0x400028['spin']=-_0x400028['spin'];
this['slashParts']['push'](_0x400028);
if(this['mirror']&&(0x0==this['slashDir']||0x2==this['slashDir']))for(_0x1463c5=0x0;
_0x1463c5<this['slashParts']['length'];
_0x1463c5++)_0x400028=this['slashParts'][_0x1463c5],_0x400028['v']['x']=-_0x400028['v']['x'],_0x400028['v']['y']=-_0x400028['v']['y'],_0x400028['spin']=-_0x400028['spin'];
this['control']['fruitSlashed'](this);
for(_0x1463c5=0x0;
0xa>_0x1463c5;
_0x1463c5++){
_0x400028=this['particleGen']['emitParticle']();
_0x400028['scale']=0.5;
var _0x5c861d=-0.75*Math['PI']+1.5*Math['random']()*Math['PI'],_0x5c861d=_0x5c861d+this['slashAngle'],_0x5550e2=0xfa+0x32*Math['random'](),_0x5a5681=-Math['sin'](_0x5c861d),_0x5c861d=Math['cos'](_0x5c861d);
_0x400028['vector']['x']=_0x5550e2*_0x5a5681;
_0x400028['vector']['y']=-_0x5550e2*_0x5c861d;
_0x400028['duration']=0.6+0.4*Math['random']();

}for(_0x1463c5=0x0;
0xa>_0x1463c5;
_0x1463c5++)_0x400028=this['particleGen']['emitParticle'](),_0x5c861d=-0.5*Math['PI']+Math['random']()*Math['PI'],_0x5c861d+=this['slashAngle'],_0x5550e2=0xaf+0x4b*Math['random'](),_0x5a5681=-Math['sin'](_0x5c861d),_0x5c861d=Math['cos'](_0x5c861d),_0x400028['vector']['x']=_0x5550e2*_0x5a5681,_0x400028['vector']['y']=-_0x5550e2*_0x5c861d,_0x400028['duration']=0.6+0.4*Math['random']();

}
},'drawSlashParts':function(){
for(var _0x18b3f5=0x0;
_0x18b3f5<this['slashParts']['length'];
_0x18b3f5++){
var _0x28d0e9=this['slashParts'][_0x18b3f5];
if(!_0x28d0e9['culled']){
var _0x25a31d=ig['system']['context'],_0x25332c=this['pos']['x']+_0x28d0e9['pos']['x'],_0x3b1b5b=this['pos']['y']+_0x28d0e9['pos']['y'],_0x5bcaf6=_0x28d0e9['angle'],_0x15ff1f=0x1;
this['mirror']&&(_0x15ff1f=-0x1);
_0x25a31d['save']();
_0x25a31d['translate'](_0x25332c,_0x3b1b5b);
_0x25a31d['rotate'](_0x5bcaf6);
_0x25a31d['scale'](this['scale']*_0x15ff1f,this['scale']);
_0x28d0e9['img']['draw'](_0x28d0e9['imgOffset']['x'],_0x28d0e9['imgOffset']['y']);
_0x25a31d['restore']();

}
}
},'updateSlashParts':function(){
for(var _0x26fb26=0x0,_0x3f9923=0x0;
_0x3f9923<this['slashParts']['length'];
_0x3f9923++){
var _0x2997b7=this['slashParts'][_0x3f9923];
_0x2997b7['culled']?_0x26fb26+=0x1:(_0x2997b7['pos']['x']+=_0x2997b7['v']['x']*ig['system']['tick']*this['speedMod'],_0x2997b7['pos']['y']+=_0x2997b7['v']['y']*ig['system']['tick']*this['speedMod'],_0x2997b7['v']['y']+=0x2*this['g']*ig['system']['tick']*this['weightMod']*this['speedMod'],_0x2997b7['angle']+=_0x2997b7['spin']*ig['system']['tick']*this['weightMod']*this['speedMod'],this['pos']['y']+_0x2997b7['pos']['y']>ig['system']['height']+0x64&&(_0x2997b7['culled']=!0x0,_0x26fb26+=0x1));

}_0x26fb26>=this['slashParts']['length']&&this['kill']();

},'detectIntersect':function(_0x30e859,_0x51d4bd){
if(this['isSlashed'])return!0x1;
var _0x5ba703=!0x1,_0x5ba703=new ig['SAT']['Shape']([_0x30e859,_0x51d4bd]),_0x127cd1=this['getDetectionShape']();
return ig['sat']['simpleShapeIntersect'](_0x5ba703,_0x127cd1);

},'getDetectionShape':function(){
if(0x0<this['detectionShape']['length']){
this['detectionShapePointList']=[];
for(var _0x47bd47=0x0;
_0x47bd47<this['detectionShape']['length'];
_0x47bd47++){
var _0x47aa20=this['detectionShape'][_0x47bd47],_0x51d589=Math['sin'](this['angle']),_0x59d737=Math['cos'](this['angle']),_0xe0cd83={
'x':0x0,'y':0x0
};
_0xe0cd83['x']=_0x47aa20['x']*_0x59d737-_0x47aa20['y']*_0x51d589;
_0xe0cd83['y']=_0x47aa20['x']*_0x51d589+_0x47aa20['y']*_0x59d737;
_0x47aa20=0x1;
this['mirror']&&(_0x47aa20=-0x1);
_0xe0cd83['x']*=this['scale']*_0x47aa20;
_0xe0cd83['y']*=this['scale'];
_0xe0cd83['x']+=this['pos']['x'];
_0xe0cd83['y']+=this['pos']['y'];
this['detectionShapePointList']['push'](_0xe0cd83);

}return new ig['SAT']['Shape'](this['detectionShapePointList']);

}return new ig['SAT']['Circle'](this['pos'],this['detectionRadius']*this['scale']);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.imageblender')['requires']('impact.image')['defines'](function(){
ig['Image']['inject']({
'onload':function(_0x54227d){
this['parent'](_0x54227d);
var _0x150709=this['path']['indexOf']('#');
if(-0x1!==_0x150709){
this['convertToCanvas']();
_0x54227d=this['data']['getContext']('2d');
for(var _0x48bf62=_0x54227d['getImageData'](0x0,0x0,this['data']['width'],this['data']['height']),_0x3b50cb=_0x48bf62['data'],_0x9965fd=_0x3b50cb['length'],_0x1b4b4d,_0x25dd4d,_0x42c2c2,_0x17783d,_0x14ea14=parseInt(this['path']['substr'](_0x150709+0x1,0x2),0x10)/0xff,_0x2d8985=parseInt(this['path']['substr'](_0x150709+0x3,0x2),0x10)/0xff,_0x1e07a7=parseInt(this['path']['substr'](_0x150709+0x5,0x2),0x10)/0xff,_0xc84a76=0x0;
_0xc84a76<_0x9965fd;
_0xc84a76+=0x4)_0x150709=_0x3b50cb[_0xc84a76+0x3]/0xff,_0x17783d=_0x150709+0x1-0x1*_0x150709,_0x1b4b4d=_0x3b50cb[_0xc84a76]/0xff*_0x150709,_0x25dd4d=_0x3b50cb[_0xc84a76+0x1]/0xff*_0x150709,_0x42c2c2=_0x3b50cb[_0xc84a76+0x2]/0xff*_0x150709,_0x17783d=0xff/_0x17783d,_0x3b50cb[_0xc84a76]=(_0x1b4b4d*_0x14ea14+_0x14ea14*(0x1-_0x150709))*_0x17783d,_0x3b50cb[_0xc84a76+0x1]=(_0x25dd4d*_0x2d8985+_0x2d8985*(0x1-_0x150709))*_0x17783d,_0x3b50cb[_0xc84a76+0x2]=(_0x42c2c2*_0x1e07a7+_0x1e07a7*(0x1-_0x150709))*_0x17783d;
_0x54227d['putImageData'](_0x48bf62,0x0,0x0);

}
},'convertToCanvas':function(){
if(!this['data']['getContext']){
var _0x8d7651=ig['$new']('canvas');
_0x8d7651['width']=this['width'];
_0x8d7651['height']=this['height'];
_0x8d7651['getContext']('2d')['drawImage'](this['data'],0x0,0x0,this['width'],this['height'],0x0,0x0,this['width'],this['height']);
this['data']=_0x8d7651;

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game-bomb')['requires']('impact.entity','plugins.imageblender','plugins.particle-gen')['defines'](function(){
EntityGameBomb=ig['Entity']['extend']({
'zIndex':0x7d0,'detectionRadius':0x23,'detectionShape':[],'detectionShapePointList':[],'angle':0x0,'scale':0.75,'mirror':!0x1,'vector':{
'x':0x0,'y':0x0
},'spin':0x0,'g':0x12c,'slashStrength':0x64,'slashAngle':0x0,'weightMod':0x1,'speedMod':0x1,'image':new ig['Image']('media/graphics/game/fruit/bomb.png'),'imageOffset':{
'x':0x0,'y':0x0
},'isSlashed':!0x1,'slashLength':0x96,'slashWidth':0x8,'slashVector':{
'x':0x0,'y':0x0
},'slashNormal':{
'x':0x0,'y':0x0
},'slashTime':0x0,'slashType':0x0,'slashDir':0x0,'relAngle':0x0,'minReflectVelocity':0x32,'maxReflectVelocity':0xc8,'particleEmitInterval':0.1,'particleEmitTime':0x0,'particleGen':null,'spawner':null,'control':null,'pointer':null,'init':function(_0x32baa6,_0x488090,_0x26704c){
this['parent'](_0x32baa6,_0x488090,_0x26704c);
this['particleGen']=new ParticleGenerator();
this['particleGen']['setParentEntity'](this);
this['particleGen']['pos']['x']=0x23*this['scale'];
this['particleGen']['pos']['y']=-0x2b*this['scale'];

},'ready':function(){
this['control']=ig['game']['getEntitiesByType'](EntityGameControl)[0x0];
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
this['imageOffset']['x']=-this['image']['width']/0x2;
this['imageOffset']['y']=-this['image']['height']/0x2;
this['particleEmitTime']=this['control']['time'];

},'draw':function(){
this['drawWhole']();
this['isSlashed']&&this['drawSlash']();
this['particleGen']['drawParticles']();

},'update':function(){
if(!this['control']['gamePaused']){
if(this['isSlashed'])this['updateSlash']();
else{
this['pos']['x']+=this['vector']['x']*ig['system']['tick']*this['speedMod'];
this['pos']['y']+=this['vector']['y']*ig['system']['tick']*this['speedMod'];
this['vector']['y']+=this['g']*ig['system']['tick']*this['weightMod']*this['speedMod'];
this['angle']+=this['spin']*ig['system']['tick']*this['weightMod']*this['speedMod'];
if((-0x64>this['pos']['x']||this['pos']['x']>ig['system']['width']+0x64||this['pos']['y']>ig['system']['height']+0x64)&&this['particleGen']['checkParticlesKilled']()){
this['kill']();
this['control']['bombMissed']();
return;

}this['checkCollisions']();

}if(this['control']['gameOver']||this['control']['tutorialMode'])this['particleEmitTime']-=ig['system']['tick'];
var _0xd3d179=this['control']['time']-this['particleEmitTime'];
if(_0xd3d179>this['particleEmitInterval']){
var _0x8b19f4=_0xd3d179%this['particleEmitInterval'],_0xd3d179=Math['floor'](_0xd3d179/this['particleEmitInterval']);
this['particleEmitTime']=this['control']['time']-_0x8b19f4;
for(_0xd3d179-=0x1;
0x0<=_0xd3d179;
_0xd3d179--){
var _0x27ec5d=this['particleGen']['emitParticle'](),_0x24e660=0x2*Math['random']()*Math['PI'],_0x2e2e4f=0x4b+0x32*Math['random'](),_0x5944c5=-Math['sin'](this['angle']+_0x24e660),_0x24e660=Math['cos'](this['angle']+_0x24e660);
_0x27ec5d['vector']['x']=_0x2e2e4f*_0x5944c5;
_0x27ec5d['vector']['y']=-_0x2e2e4f*_0x24e660;
_0x27ec5d['angle']=-Math['PI']+0x2*Math['random']()*Math['PI'];
_0x27ec5d['spin']=0x2*Math['PI']+0x2*Math['random']()*Math['PI'];
0.5>Math['random']()&&(_0x27ec5d['spin']*=-0x1);
_0x27ec5d['time']=_0x8b19f4+_0xd3d179*this['particleEmitInterval'];
_0x27ec5d['updatePos'](_0x27ec5d['time']);

}
}this['particleGen']['updateParticles']();
for(_0xd3d179=0x0;
_0xd3d179<this['particleGen']['particles']['length'];
_0xd3d179++)_0x27ec5d=this['particleGen']['particles'][_0xd3d179],_0x27ec5d['blue']=0xff-Math['floor'](0x80*(0x1-_0x27ec5d['modScale']));

}
},'drawWhole':function(){
var _0x541040=ig['system']['context'],_0x435a70=this['pos']['x'],_0x3551b2=this['pos']['y'],_0x356395=this['angle'],_0x510ff9=0x1;
this['mirror']&&(_0x510ff9=-0x1);
_0x541040['save']();
_0x541040['translate'](_0x435a70,_0x3551b2);
_0x541040['rotate'](_0x356395);
_0x541040['scale'](this['scale']*_0x510ff9,this['scale']);
this['image']['draw'](this['imageOffset']['x'],this['imageOffset']['y']);
this['isSlashed']&&(_0x435a70=this['control']['time']-this['slashTime'],_0x3551b2=this['control']['whiteoutDuration']/0x4,_0x356395=0x1,_0x435a70<_0x3551b2&&(_0x356395=_0x435a70/_0x3551b2),_0x541040['fillStyle']='rgba(255,255,255,'+_0x356395+')',_0x541040['beginPath'](),_0x541040['arc'](0x0,0x0,this['detectionRadius'],0x0,0x2*Math['PI']),_0x541040['closePath'](),_0x541040['fill']());
_0x541040['restore']();

},'drawSlash':function(){
if(this['isSlashed']){
var _0x1794ec=ig['system']['context'];
_0x1794ec['save']();
_0x1794ec['beginPath']();
var _0x5cdde4=this['pos']['x']-this['slashNormal']['x']*this['slashWidth']/0x2*this['scale'],_0xa21dc=this['pos']['y']-this['slashNormal']['y']*this['slashWidth']/0x2*this['scale'];
_0x1794ec['moveTo'](_0x5cdde4,_0xa21dc);
_0x5cdde4=this['pos']['x']+this['slashVector']['x']*this['slashLength']*this['scale'];
_0xa21dc=this['pos']['y']+this['slashVector']['y']*this['slashLength']*this['scale'];
_0x1794ec['lineTo'](_0x5cdde4,_0xa21dc);
_0x5cdde4=this['pos']['x']+this['slashNormal']['x']*this['slashWidth']/0x2*this['scale'];
_0xa21dc=this['pos']['y']+this['slashNormal']['y']*this['slashWidth']/0x2*this['scale'];
_0x1794ec['lineTo'](_0x5cdde4,_0xa21dc);
_0x5cdde4=this['pos']['x']-this['slashVector']['x']*this['slashLength']*this['scale'];
_0xa21dc=this['pos']['y']-this['slashVector']['y']*this['slashLength']*this['scale'];
_0x1794ec['lineTo'](_0x5cdde4,_0xa21dc);
_0x1794ec['closePath']();
_0x1794ec['fillStyle']='rgb(255,255,255)';
_0x1794ec['fill']();
_0x1794ec['restore']();
0x1==this['slashType']&&(_0x1794ec['save'](),_0x1794ec['beginPath'](),_0x5cdde4=this['pos']['x']-0x2*(this['slashNormal']['x']*this['slashWidth'])*this['scale'],_0xa21dc=this['pos']['y']-0x2*(this['slashNormal']['y']*this['slashWidth'])*this['scale'],_0x1794ec['moveTo'](_0x5cdde4,_0xa21dc),_0x5cdde4=this['pos']['x']+this['slashVector']['x']*this['slashWidth']/0x2*this['scale'],_0xa21dc=this['pos']['y']+this['slashVector']['y']*this['slashWidth']/0x2*this['scale'],_0x1794ec['lineTo'](_0x5cdde4,_0xa21dc),_0x5cdde4=this['pos']['x']+0x2*(this['slashNormal']['x']*this['slashWidth'])*this['scale'],_0xa21dc=this['pos']['y']+0x2*(this['slashNormal']['y']*this['slashWidth'])*this['scale'],_0x1794ec['lineTo'](_0x5cdde4,_0xa21dc),_0x5cdde4=this['pos']['x']-this['slashVector']['x']*this['slashWidth']/0x2*this['scale'],_0xa21dc=this['pos']['y']-this['slashVector']['y']*this['slashWidth']/0x2*this['scale'],_0x1794ec['lineTo'](_0x5cdde4,_0xa21dc),_0x1794ec['closePath'](),_0x1794ec['fillStyle']='rgb(255,255,255)',_0x1794ec['fill'](),_0x1794ec['restore']());

}
},'updateSlash':function(){
if(this['isSlashed']){
if(this['control']['gameOver']||this['control']['tutorialMode'])this['slashTime']-=ig['system']['tick'];
0.05<this['control']['time']-this['slashTime']&&(this['slashFlash']=!0x1);

}
},'slash':function(_0xea28c9){
if(!this['isSlashed']){
this['slashFlash']=this['isSlashed']=!0x0;
var _0x37cf8b=Math['sqrt'](_0xea28c9['x']*_0xea28c9['x']+_0xea28c9['y']*_0xea28c9['y']);
this['slashVector']={
'x':0x0,'y':0x0
};
this['slashVector']['x']=_0xea28c9['x']/_0x37cf8b;
this['slashVector']['y']=_0xea28c9['y']/_0x37cf8b;
this['slashNormal']['x']=-this['slashVector']['y'];
this['slashNormal']['y']=this['slashVector']['x'];
this['slashTime']=this['control']['time'];
this['slashType']=0x0;
this['slashAngle']=Math['atan2'](-this['slashVector']['x'],-this['slashVector']['y']);
this['relAngle']=this['angle']+this['slashAngle'];
this['relAngle']%=0x2*Math['PI'];
0x0>this['relAngle']&&(this['relAngle']=0x2*Math['PI']+this['relAngle']);
this['slashDir']=this['relAngle']<0.25*Math['PI']?0x0:this['relAngle']<0.75*Math['PI']?0x1:this['relAngle']<1.25*Math['PI']?0x2:this['relAngle']<1.75*Math['PI']?0x3:0x0;
this['control']['bombSlashed'](this);

}
},'detectIntersect':function(_0xe3b449,_0x2c76b5){
if(this['isSlashed'])return!0x1;
var _0x841c6f=!0x1;
if(0x0<this['detectionShape']['length']){
this['detectionShapePointList']=[];
for(_0x841c6f=0x0;
_0x841c6f<this['detectionShape']['length'];
_0x841c6f++){
var _0xc202ae=this['detectionShape'][_0x841c6f],_0x103c67=Math['sin'](this['angle']),_0x5c8ffa=Math['cos'](this['angle']),_0x226166={
'x':0x0,'y':0x0
};
_0x226166['x']=_0xc202ae['x']*_0x5c8ffa-_0xc202ae['y']*_0x103c67;
_0x226166['y']=_0xc202ae['x']*_0x103c67+_0xc202ae['y']*_0x5c8ffa;
_0xc202ae=0x1;
this['mirror']&&(_0xc202ae=-0x1);
_0x226166['x']*=this['scale']*_0xc202ae;
_0x226166['y']*=this['scale'];
_0x226166['x']+=this['pos']['x'];
_0x226166['y']+=this['pos']['y'];
this['detectionShapePointList']['push'](_0x226166);

}_0x841c6f=new ig['SAT']['Shape']([_0xe3b449,_0x2c76b5]);
_0x226166=new ig['SAT']['Shape'](this['detectionShapePointList']);
_0x841c6f=this['SAT']['simpleShapeIntersect'](_0x841c6f,_0x226166);

}else _0x841c6f=this['rayCircleIntersect'](_0xe3b449,_0x2c76b5,this['pos'],this['detectionRadius']*this['scale']);
return _0x841c6f;

},'rayCircleIntersect':function(_0x2e58b9,_0x4d5502,_0x362482,_0x143270){
var _0x2206c1=0x0,_0x50adae=0x0,_0x2206c1=_0x4d5502['x']-_0x2e58b9['x'],_0x50adae=_0x4d5502['y']-_0x2e58b9['y'],_0x16f919=0x0;
_0x4d5502=_0x2e58b9['x']-_0x362482['x'];
_0x16f919=_0x2e58b9['y']-_0x362482['y'];
_0x2e58b9=_0x2206c1*_0x2206c1+_0x50adae*_0x50adae;
_0x2206c1=0x2*(_0x4d5502*_0x2206c1+_0x16f919*_0x50adae);
_0x50adae=_0x2206c1*_0x2206c1-0x4*_0x2e58b9*(_0x4d5502*_0x4d5502+_0x16f919*_0x16f919-_0x143270*_0x143270);
return!(0x0>_0x50adae)&&(_0x50adae=Math['sqrt'](_0x50adae),_0x143270=(-_0x2206c1-_0x50adae)/(0x2*_0x2e58b9),_0x2206c1=(-_0x2206c1+_0x50adae)/(0x2*_0x2e58b9),0x0<=_0x143270&&0x1>=_0x143270||0x0<=_0x2206c1&&0x1>=_0x2206c1||0x0>_0x143270&&0x1<_0x2206c1)?!0x0:!0x1;

},'checkCollisions':function(){
var _0x3e9a0c=!0x1,_0xa4a212=0x0,_0x151a1d=null;
Math['atan2'](-this['vector']['x'],-this['vector']['y']);
for(var _0x5a04b2=[],_0x57fefb=new ig['SAT']['Circle'](this['pos'],this['detectionRadius']*this['scale']),_0x5220e9=this['control']['spawner']['fruitList'],_0x2ad698=0x0;
_0x2ad698<_0x5220e9['length'];
_0x2ad698++){
var _0x386588=_0x5220e9[_0x2ad698];
if(!_0x386588['_killed']&&!_0x386588['isSlashed']&&(_0x3e9a0c=_0x386588['getDetectionShape'](),_0x3e9a0c=ig['sat']['mtvForShapeIntersect'](_0x57fefb,_0x3e9a0c)))_0x151a1d={

},_0x151a1d['x']=this['pos']['x']-_0x386588['pos']['x'],_0x151a1d['y']=this['pos']['y']-_0x386588['pos']['y'],_0x3e9a0c['overlapAmount']>_0xa4a212&&(_0xa4a212=_0x3e9a0c['overlapAmount']),_0x3e9a0c=Math['atan2'](-_0x151a1d['x'],-_0x151a1d['y']),0x0>_0x3e9a0c&&(_0x3e9a0c=0x2*Math['PI']+_0x3e9a0c),_0x5a04b2['push'](_0x3e9a0c);

}_0x5220e9=this['control']['spawner']['bombList'];
for(_0x2ad698=0x0;
_0x2ad698<_0x5220e9['length'];
_0x2ad698++)if(_0x386588=_0x5220e9[_0x2ad698],_0x386588!=this&&!_0x386588['_killed']&&!_0x386588['isSlashed']&&(_0x3e9a0c=new ig['SAT']['Circle'](_0x386588['pos'],_0x386588['detectionRadius']*_0x386588['scale']),_0x3e9a0c=ig['sat']['mtvForShapeIntersect'](_0x57fefb,_0x3e9a0c)))_0x151a1d={

},_0x151a1d['x']=this['pos']['x']-_0x386588['pos']['x'],_0x151a1d['y']=this['pos']['y']-_0x386588['pos']['y'],_0x3e9a0c['overlapAmount']>_0xa4a212&&(_0xa4a212=_0x3e9a0c['overlapAmount']),_0x3e9a0c=Math['atan2'](-_0x151a1d['x'],-_0x151a1d['y']),0x0>_0x3e9a0c&&(_0x3e9a0c=0x2*Math['PI']+_0x3e9a0c),_0x5a04b2['push'](_0x3e9a0c);
if(0x0<_0x5a04b2['length']){
for(_0x2ad698=_0xa4a212=0x0;
_0x2ad698<_0x5a04b2['length'];
_0x2ad698++)_0xa4a212+=_0x5a04b2[_0x2ad698];
_0x2ad698=Math['sqrt'](this['vector']['x']*this['vector']['x']+this['vector']['y']*this['vector']['y']);
_0x2ad698<this['minReflectVelocity']&&(_0x2ad698=this['minReflectVelocity']);
_0x2ad698>this['maxReflectVelocity']&&(_0x2ad698=this['maxReflectVelocity']);
_0x5a04b2=_0xa4a212/_0x5a04b2['length'];
_0x5a04b2>Math['PI']&&(_0x5a04b2-=0x2*Math['PI']);
this['vector']['x']=-Math['sin'](_0x5a04b2);
this['vector']['y']=-Math['cos'](_0x5a04b2);
this['vector']['x']*=_0x2ad698;
this['vector']['y']*=_0x2ad698;
return!0x0;

}return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game-fruitspawner')['requires']('impact.entity','game.entities.game-fruit','game.entities.game-bomb')['defines'](function(){
EntityGameFruitSpawner=ig['Entity']['extend']({
'zIndex':0x3e8,'fruitList':[],'bombList':[],'isSpawningWave':!0x1,'waveStartTime':0x0,'waveEndTime':0x0,'waveStage':0x0,'speedMod':0x1,'waveDelay':0x2,'wave':null,'control':null,'pointer':null,'init':function(_0x29b480,_0x37cde2,_0x2b1e8f){
this['parent'](_0x29b480,_0x37cde2,_0x2b1e8f);

},'ready':function(){
this['control']=ig['game']['getEntitiesByType'](EntityGameControl)[0x0];
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];

},'draw':function(){

},'update':function(){
if(!this['control']['whiteoutFlag']&&!this['control']['gameOver']&&!this['control']['gamePaused']&&!this['control']['tutorialMode'])if(this['isSpawningWave']){
var _0x106f2e=this['control']['time']-this['waveStartTime'];
!this['spawnWave'](_0x106f2e)&&-0x1==this['waveStage']&&(this['checkFruitList'](),this['checkBombList'](),0x0==this['fruitList']['length']+this['bombList']['length']&&(this['isSpawningWave']=!0x1,this['waveEndTime']=this['control']['time']));

}else _0x106f2e=this['control']['time']-this['waveEndTime'],_0x106f2e>this['waveDelay']&&this['nextWave']();

},'spawnWave':function(_0x5bb1d6){
if(!this['wave']||0x0>this['waveStage'])return!0x1;
if(this['waveStage']>=this['wave']['stages']['length'])return this['waveStage']=-0x1,!0x1;
this['refreshSpeedMod']();
var _0x4ce921=this['wave']['stages'][this['waveStage']],_0x90ace7=_0x4ce921['nextStageTime'];
!isNaN(_0x4ce921['range'])&&0x0<_0x4ce921['range']&&(_0x90ace7=_0x90ace7-_0x4ce921['range']+0x2*Math['random']()*_0x4ce921['range']);
_0x90ace7/=this['speedMod'];
if(_0x5bb1d6>=_0x90ace7){
_0x5bb1d6=-0x1;
this['wave']['sameFruit']&&(_0x5bb1d6=this['wave']['fruitId']);
this['waveStage']+=0x1;
if('fruit'==_0x4ce921['action']){
if(isNaN(_0x4ce921['param']))this['spawnFruit'](_0x5bb1d6);
else{
_0x4ce921=_0x4ce921['param'];
for(_0x90ace7=0x0;
_0x90ace7<_0x4ce921;
_0x90ace7++)this['spawnFruit'](_0x5bb1d6);

}return!0x0;

}if('bomb'==_0x4ce921['action']){
if(isNaN(_0x4ce921['param']))this['spawnBomb']();
else{
_0x4ce921=_0x4ce921['param'];
for(_0x90ace7=0x0;
_0x90ace7<_0x4ce921;
_0x90ace7++)this['spawnBomb']();

}return!0x0;

}if('random'==_0x4ce921['action']){
if(isNaN(_0x4ce921['param']))0.1>Math['random']()?this['spawnBomb']():this['spawnFruit'](_0x5bb1d6);
else{
_0x4ce921=_0x4ce921['param'];
for(_0x90ace7=0x0;
_0x90ace7<_0x4ce921;
_0x90ace7++)0.1>Math['random']()?this['spawnBomb']():this['spawnFruit'](_0x5bb1d6);

}return!0x0;

}
}return!0x1;

},'spawnFruit':function(_0x211f55){
isNaN(_0x211f55)&&(_0x211f55=-0x1);
var _0x22a6e0=Math['floor'](0x2*Math['random']()),_0xd4f96b=ig['system']['width']-0x32,_0x221673=Math['random']()*(_0xd4f96b-0x32),_0xd4f96b=Math['random']()*(_0xd4f96b-0x32-_0x221673),_0x448998=0x118+0x190*Math['random'](),_0x1d19d9={
'x':0x32+_0xd4f96b,'y':0x0
},_0x116362={
'x':0x32+_0xd4f96b+_0x221673,'y':0x0
};
0x0==_0x22a6e0&&(_0x1d19d9['x']=0x32+_0xd4f96b+_0x221673,_0x116362['x']=0x32+_0xd4f96b);
this['preciseSpawnFruit'](_0x211f55,_0x448998,_0x1d19d9,_0x116362,0x12c);

},'spawnBomb':function(){
var _0x4703bb=Math['floor'](0x2*Math['random']()),_0x31b067=ig['system']['width']-0x32,_0x47af2f=Math['random']()*(_0x31b067-0x32),_0x31b067=Math['random']()*(_0x31b067-0x32-_0x47af2f),_0x4b7d55=0x118+0x190*Math['random'](),_0x36a591={
'x':0x32+_0x31b067,'y':0x0
},_0x48e103={
'x':0x32+_0x31b067+_0x47af2f,'y':0x0
};
0x0==_0x4703bb&&(_0x36a591['x']=0x32+_0x31b067+_0x47af2f,_0x48e103['x']=0x32+_0x31b067);
this['preciseSpawnBomb'](_0x4b7d55,_0x36a591,_0x48e103,0x12c);

},'getTrajectory':function(_0xd2746a,_0x1177eb,_0x10c66e,_0x5bd84c){
var _0x4f49fd=_0x10c66e['x']-_0x1177eb['x'];
_0x10c66e=_0x10c66e['y']-_0x1177eb['y'];
_0x1177eb=Math['sqrt'](0x2*_0x5bd84c*_0xd2746a);
_0xd2746a=Math['sqrt'](0x2*(_0xd2746a-_0x10c66e)/_0x5bd84c)+Math['sqrt'](0x2*_0xd2746a/_0x5bd84c);
_0xd2746a=_0x4f49fd/_0xd2746a;
_0x4f49fd=Math['sqrt'](Math['pow'](_0x1177eb,0x2)+Math['pow'](_0xd2746a,0x2));
_0x1177eb=-Math['atan2'](_0x1177eb/_0x4f49fd,_0xd2746a/_0x4f49fd)+Math['PI'];
_0xd2746a={

};
_0xd2746a['vx']=-Math['cos'](_0x1177eb)*_0x4f49fd;
_0xd2746a['vy']=-Math['sin'](_0x1177eb)*_0x4f49fd;
_0xd2746a['angle']=_0x1177eb;
return _0xd2746a;

},'checkFruitList':function(){
for(var _0x413aad=[],_0x57be57=!0x0,_0x1d06b2=0x0;
_0x1d06b2<this['fruitList']['length'];
_0x1d06b2++)this['fruitList'][_0x1d06b2]['_killed']||(_0x57be57=!0x1,_0x413aad['push'](this['fruitList'][_0x1d06b2]));
this['fruitList']=_0x57be57?[]:_0x413aad;

},'checkBombList':function(){
for(var _0xcb3b7e=[],_0x32bf84=!0x0,_0x3e0df4=0x0;
_0x3e0df4<this['bombList']['length'];
_0x3e0df4++)this['bombList'][_0x3e0df4]['_killed']||(_0x32bf84=!0x1,_0xcb3b7e['push'](this['bombList'][_0x3e0df4]));
this['bombList']=_0x32bf84?[]:_0xcb3b7e;

},'clearSpawns':function(){
for(var _0x3efab6=0x0;
_0x3efab6<this['fruitList']['length'];
_0x3efab6++)this['fruitList'][_0x3efab6]['_killed']||this['fruitList'][_0x3efab6]['kill']();
this['fruitList']=[];
for(_0x3efab6=0x0;
_0x3efab6<this['bombList']['length'];
_0x3efab6++)this['bombList'][_0x3efab6]['_killed']||this['bombList'][_0x3efab6]['kill']();
this['bombList']=[];

},'nextWave':function(){
this['isSpawningWave']=!0x0;
this['waveStartTime']=this['control']['time'];
this['waveStage']=0x0;
var _0x3d3505=_STRINGS['SpawnWaves']['length'],_0x3d3505=Math['floor'](Math['random']()*_0x3d3505);
this['wave']=_STRINGS['SpawnWaves'][_0x3d3505];
this['wave']['sameFruit']&&(this['wave']['fruitId']=Math['floor'](0x9*Math['random']()));

},'refreshSpeedMod':function(){
var _0x505144=this['control']['time']/this['control']['gameSpeedUpFactor'];
this['speedMod']=0x1<_0x505144?0x2:0x1+-_0x505144*(_0x505144-0x2);

},'preciseSpawnFruit':function(_0x396ddc,_0x38ef2b,_0x29ea72,_0x5870f0,_0x2b4a03){
_0x38ef2b=this['getTrajectory'](_0x38ef2b,_0x29ea72,_0x5870f0,_0x2b4a03);
_0x29ea72=ig['game']['spawnEntity'](EntityGameFruit,_0x29ea72['x'],ig['system']['height']+0x3c);
_0x29ea72['spawner']=this;
_0x29ea72['ready']();
_0x29ea72['vector']={
'x':_0x38ef2b['vx'],'y':_0x38ef2b['vy']
};
_0x29ea72['spin']=-0.75*Math['PI']+1.5*Math['random']()*Math['PI'];
_0x29ea72['angle']=-Math['PI']+0x2*Math['random']()*Math['PI'];
_0x29ea72['setFruitId'](_0x396ddc);
_0x29ea72['zIndex']+=0xa*Math['random']();
_0x29ea72['speedMod']=this['speedMod'];
this['fruitList']['push'](_0x29ea72);
ig['game']['sortEntitiesDeferred']();

},'preciseSpawnBomb':function(_0x3dbe97,_0x51bf70,_0x405aa6,_0x6cb2c8){
_0x3dbe97=this['getTrajectory'](_0x3dbe97,_0x51bf70,_0x405aa6,_0x6cb2c8);
_0x51bf70=ig['game']['spawnEntity'](EntityGameBomb,_0x51bf70['x'],ig['system']['height']+0x64);
_0x51bf70['spawner']=this;
_0x51bf70['ready']();
_0x51bf70['vector']={
'x':_0x3dbe97['vx'],'y':_0x3dbe97['vy']
};
_0x51bf70['spin']=0.5*Math['PI']+Math['random']()*Math['PI'];
0.5>Math['random']()&&(_0x51bf70['spin']*=-0x1);
_0x51bf70['angle']=-Math['PI']+0x2*Math['random']()*Math['PI'];
_0x51bf70['zIndex']+=0xa*Math['random']();
_0x51bf70['speedMod']=this['speedMod'];
this['bombList']['push'](_0x51bf70);
ig['game']['sortEntitiesDeferred']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game-splatter')['requires']('impact.entity','plugins.imageblender')['defines'](function(){
EntityGameSplatter=ig['Entity']['extend']({
'zIndex':0x3e8,'splatterId':0x0,'alpha':0x1,'angle':0x0,'scale':0.75,'mirror':!0x1,'images':[[new ig['Image']('media/graphics/game/fx/splashes/splash1.png#f3e3bc'),new ig['Image']('media/graphics/game/fx/splashes/splash1.png#fdeda5'),new ig['Image']('media/graphics/game/fx/splashes/splash1.png#f85f6c'),new ig['Image']('media/graphics/game/fx/splashes/splash1.png#d4f2ee'),new ig['Image']('media/graphics/game/fx/splashes/splash1.png#aef912'),new ig['Image']('media/graphics/game/fx/splashes/splash1.png#fdeda3'),new ig['Image']('media/graphics/game/fx/splashes/splash1.png#e3f776'),new ig['Image']('media/graphics/game/fx/splashes/splash1.png#ffffc5'),new ig['Image']('media/graphics/game/fx/splashes/splash1.png#f2b49c')],[new ig['Image']('media/graphics/game/fx/splashes/splash2.png#f3e3bc'),new ig['Image']('media/graphics/game/fx/splashes/splash2.png#fdeda5'),new ig['Image']('media/graphics/game/fx/splashes/splash2.png#f85f6c'),new ig['Image']('media/graphics/game/fx/splashes/splash2.png#d4f2ee'),new ig['Image']('media/graphics/game/fx/splashes/splash2.png#aef912'),new ig['Image']('media/graphics/game/fx/splashes/splash2.png#fdeda3'),new ig['Image']('media/graphics/game/fx/splashes/splash2.png#e3f776'),new ig['Image']('media/graphics/game/fx/splashes/splash2.png#ffffc5'),new ig['Image']('media/graphics/game/fx/splashes/splash2.png#f2b49c')],[new ig['Image']('media/graphics/game/fx/splashes/splash3.png#f3e3bc'),new ig['Image']('media/graphics/game/fx/splashes/splash3.png#fdeda5'),new ig['Image']('media/graphics/game/fx/splashes/splash3.png#f85f6c'),new ig['Image']('media/graphics/game/fx/splashes/splash3.png#d4f2ee'),new ig['Image']('media/graphics/game/fx/splashes/splash3.png#aef912'),new ig['Image']('media/graphics/game/fx/splashes/splash3.png#fdeda3'),new ig['Image']('media/graphics/game/fx/splashes/splash3.png#e3f776'),new ig['Image']('media/graphics/game/fx/splashes/splash3.png#ffffc5'),new ig['Image']('media/graphics/game/fx/splashes/splash3.png#f2b49c')],[new ig['Image']('media/graphics/game/fx/splashes/splash4.png#f3e3bc'),new ig['Image']('media/graphics/game/fx/splashes/splash4.png#fdeda5'),new ig['Image']('media/graphics/game/fx/splashes/splash4.png#f85f6c'),new ig['Image']('media/graphics/game/fx/splashes/splash4.png#d4f2ee'),new ig['Image']('media/graphics/game/fx/splashes/splash4.png#aef912'),new ig['Image']('media/graphics/game/fx/splashes/splash4.png#fdeda3'),new ig['Image']('media/graphics/game/fx/splashes/splash4.png#e3f776'),new ig['Image']('media/graphics/game/fx/splashes/splash4.png#ffffc5'),new ig['Image']('media/graphics/game/fx/splashes/splash4.png#f2b49c')],[new ig['Image']('media/graphics/game/fx/splashes/splash5.png#f3e3bc'),new ig['Image']('media/graphics/game/fx/splashes/splash5.png#fdeda5'),new ig['Image']('media/graphics/game/fx/splashes/splash5.png#f85f6c'),new ig['Image']('media/graphics/game/fx/splashes/splash5.png#d4f2ee'),new ig['Image']('media/graphics/game/fx/splashes/splash5.png#aef912'),new ig['Image']('media/graphics/game/fx/splashes/splash5.png#fdeda3'),new ig['Image']('media/graphics/game/fx/splashes/splash5.png#e3f776'),new ig['Image']('media/graphics/game/fx/splashes/splash5.png#ffffc5'),new ig['Image']('media/graphics/game/fx/splashes/splash5.png#f2b49c')],[new ig['Image']('media/graphics/game/fx/splashes/splash6.png#f3e3bc'),new ig['Image']('media/graphics/game/fx/splashes/splash6.png#fdeda5'),new ig['Image']('media/graphics/game/fx/splashes/splash6.png#f85f6c'),new ig['Image']('media/graphics/game/fx/splashes/splash6.png#d4f2ee'),new ig['Image']('media/graphics/game/fx/splashes/splash6.png#aef912'),new ig['Image']('media/graphics/game/fx/splashes/splash6.png#fdeda3'),new ig['Image']('media/graphics/game/fx/splashes/splash6.png#e3f776'),new ig['Image']('media/graphics/game/fx/splashes/splash6.png#ffffc5'),new ig['Image']('media/graphics/game/fx/splashes/splash6.png#f2b49c')]],'image':null,'imageOffset':{
'x':0x0,'y':0x0
},'fruitOrigin':null,'splatterTime':0x0,'splatterDuration':0x3,'control':null,'pointer':null,'init':function(_0x1eb440,_0x45a235,_0x480057){
this['parent'](_0x1eb440,_0x45a235,_0x480057);

},'ready':function(){
this['control']=ig['game']['getEntitiesByType'](EntityGameControl)[0x0];
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];

},'draw':function(){
if(this['image']){
var _0x57e1ed=ig['system']['context'],_0x561492=this['pos']['x']+this['control']['screenshakeOffset']['x'],_0x24b566=this['pos']['y']+this['control']['screenshakeOffset']['y'],_0x32f55f=this['angle'],_0x48f370=0x1;
this['mirror']&&(_0x48f370=-0x1);
_0x57e1ed['save']();
_0x57e1ed['translate'](_0x561492,_0x24b566);
_0x57e1ed['rotate'](_0x32f55f);
_0x57e1ed['scale'](this['scale']*_0x48f370,this['scale']);
_0x57e1ed['globalAlpha']=this['alpha'];
this['image']['draw'](this['imageOffset']['x'],this['imageOffset']['y']);
_0x57e1ed['restore']();

}
},'update':function(){
if(!this['control']['gamePaused']){
if(this['control']['gameOver']||this['control']['tutorialMode'])this['splatterTime']-=ig['system']['tick'];
var _0x187e19=this['control']['time']-this['splatterTime'];
_0x187e19>this['splatterDuration']?this['kill']():!this['control']['gameOver']&&_0x187e19>this['splatterDuration']-0x1&&(this['alpha']=0x1-(_0x187e19-(this['splatterDuration']-0x1))/0x1,this['pos']['y']+=0x3*ig['system']['tick']);

}
},'setFruit':function(_0x2ee977){
this['fruitOrigin']=_0x2ee977;
this['splatterId']=Math['floor'](Math['random']()*this['images']['length']);
this['image']=this['images'][this['splatterId']][this['fruitOrigin']['fruitId']];
this['imageOffset']['x']=-this['image']['width']/0x2;
this['imageOffset']['y']=-this['image']['height']/0x2;
this['splatterTime']=this['control']['time'];
this['splatterDuration']=0x2+0x2*Math['random']();
this['angle']=0x2*Math['random']()*Math['PI'];
var _0x1b68dd=0.75+0.25*Math['random']();
this['scale']=_0x2ee977['scale']*_0x1b68dd;
0.5<Math['random']()&&(this['mirror']=!0x0);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game-combo-text')['requires']('impact.entity')['defines'](function(){
EntityGameComboText=ig['Entity']['extend']({
'zIndex':0x2328,'alpha':0x1,'angle':0x0,'scale':0x1,'comboTime':0x0,'comboAmount':0x0,'displayDuration':0x2,'control':null,'pointer':null,'init':function(_0x3ab9a6,_0x50986a,_0xf72685){
this['parent'](_0x3ab9a6,_0x50986a,_0xf72685);

},'ready':function(){
this['control']=ig['game']['getEntitiesByType'](EntityGameControl)[0x0];
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
this['comboTime']=this['control']['time'];

},'draw':function(){
var _0x3d5082=ig['system']['context'],_0x5cabc7=this['pos']['x']+this['control']['screenshakeOffset']['x'],_0x2e978b=this['pos']['y']+this['control']['screenshakeOffset']['y'],_0x1a29bd=this['angle'],_0x3c2cb1='COMBO\x20+'+this['comboAmount'];
_0x3d5082['save']();
_0x3d5082['translate'](_0x5cabc7,_0x2e978b);
_0x3d5082['rotate'](_0x1a29bd);
_0x3d5082['scale'](this['scale'],this['scale']);
_0x3d5082['globalAlpha']=this['alpha'];
_0x3d5082['fillStyle']='#ffffff';
_0x3d5082['font']='60px\x20NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif';
_0x3d5082['textAlign']='center';
_0x3d5082['fillText'](_0x3c2cb1,0x0,0x0);
_0x3d5082['restore']();

},'update':function(){
if(this['control']['gameOver']||this['control']['tutorialMode'])this['comboTime']-=ig['system']['tick'];
var _0x2ea723=this['control']['time']-this['comboTime'];
_0x2ea723>this['displayDuration']?this['kill']():_0x2ea723>this['displayDuration']-0x1&&(this['alpha']=0x1-(_0x2ea723-(this['displayDuration']-0x1))/0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game-float-text')['requires']('impact.entity')['defines'](function(){
EntityGameFloatText=ig['Entity']['extend']({
'zIndex':0x2328,'alpha':0x1,'angle':0x0,'scale':0x1,'text':'','displayDuration':0x2,'textColor':'#ffffff','control':null,'pointer':null,'init':function(_0x48f547,_0x17c79c,_0x1e781b){
this['parent'](_0x48f547,_0x17c79c,_0x1e781b);

},'ready':function(){
this['control']=ig['game']['getEntitiesByType'](EntityGameControl)[0x0];
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
this['comboTime']=this['control']['time'];

},'draw':function(){
var _0x49e2ce=ig['system']['context'],_0x4ca5b4=this['pos']['x']+this['control']['screenshakeOffset']['x'],_0x46faca=this['pos']['y']+this['control']['screenshakeOffset']['y'],_0x2638f3=this['angle'],_0x60ba86=this['text'];
_0x49e2ce['save']();
_0x49e2ce['translate'](_0x4ca5b4,_0x46faca);
_0x49e2ce['rotate'](_0x2638f3);
_0x49e2ce['scale'](this['scale'],this['scale']);
_0x49e2ce['globalAlpha']=this['alpha'];
_0x49e2ce['fillStyle']=this['textColor'];
_0x49e2ce['font']='60px\x20NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif';
_0x49e2ce['textAlign']='center';
_0x49e2ce['fillText'](_0x60ba86,0x0,0x0);
_0x49e2ce['restore']();

},'update':function(){
if(this['control']['gameOver']||this['control']['tutorialMode'])this['comboTime']-=ig['system']['tick'];
var _0x3179c6=this['control']['time']-this['comboTime'];
_0x3179c6>this['displayDuration']?this['kill']():_0x3179c6>this['displayDuration']-0x1&&(this['alpha']=0x1-(_0x3179c6-(this['displayDuration']-0x1))/0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.tutorial-panel')['requires']('impact.entity','plugins.button')['defines'](function(){
EntityTutorialPanel=ig['Entity']['extend']({
'zIndex':0x251c,'targetBgAlpha':0x0,'bgAlpha':0x0,'alpha':0x1,'transitionDuration':0.4,'transitionTime':0x0,'transitionIn':!0x1,'transitionOut':!0x1,'textTickTime':0x0,'textTickFlag':!0x1,'textTickSpeed':0x1e,'textRect':{
'x':-0x15e,'y':-0x28,'w':0x320,'h':0x50
},'text':'','textArr':[],'textAlpha':0x1,'textFont':'40px\x20NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif','textLineHeight':0x23,'continueFlag':!0x1,'continueBlinkTime':0x0,'continueAlpha':0x1,'continueRect':{
'x':0x19a,'y':0x28,'w':0x46,'h':0x19
},'showContinue':!0x0,'showEnd':!0x1,'hidden':!0x0,'relStartPos':{
'x':0x0,'y':0x0
},'relEndPos':{
'x':0x0,'y':0x0
},'shownPos':{
'x':0x0,'y':0x0
},'offset':{
'x':0x0,'y':0x0
},'bgImage':new ig['Image']('media/graphics/game/ui/tutorial-text-base.png'),'bgImageOffset':{
'x':0x0,'y':0x0
},'senseiImage':new ig['Image']('media/graphics/game/ui/sensei.png'),'senseiImageOffset':{
'x':0x0,'y':0x0
},'nextButton':null,'control':null,'pointer':null,'tutorial':null,'init':function(_0x1e4c3f,_0x101992,_0x2fd9b2){
this['parent'](_0x1e4c3f,_0x101992,_0x2fd9b2);

},'ready':function(){
this['control']=ig['game']['getEntitiesByType'](EntityGameControl)[0x0];
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
this['tutorial']=ig['game']['getEntitiesByType'](EntityGameTutorial)[0x0];
this['relStartPos']['y']=ig['system']['height'];
this['relEndPos']['y']=ig['system']['height'];
this['bgImageOffset']['x']=-this['bgImage']['width']/0x2;
this['bgImageOffset']['y']=-this['bgImage']['height']/0x2;
this['senseiImageOffset']['x']=-this['senseiImage']['width']/0x2-this['bgImage']['width']/0x2+0x96;
this['senseiImageOffset']['y']=-this['senseiImage']['height']/0x2-0x28;

},'draw':function(){
if(!this['hidden']){
var _0x82672d=ig['system']['context'];
0x0<this['bgAlpha']&&(_0x82672d['save'](),_0x82672d['globalAlpha']=this['bgAlpha'],_0x82672d['fillStyle']='#000000',_0x82672d['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x82672d['restore']());
_0x82672d['save']();
_0x82672d['globalAlpha']=this['alpha'];
var _0x2854f1=this['pos']['x']+this['bgImageOffset']['x'],_0x3cd18e=this['pos']['y']+this['bgImageOffset']['y'];
this['bgImage']['draw'](_0x2854f1,_0x3cd18e);
_0x2854f1=this['pos']['x']+this['senseiImageOffset']['x'];
_0x3cd18e=this['pos']['y']+this['senseiImageOffset']['y'];
this['senseiImage']['draw'](_0x2854f1,_0x3cd18e);
_0x82672d['restore']();
_0x2854f1=this['pos']['x']+this['textRect']['x'];
_0x3cd18e=this['pos']['y']+this['textRect']['y'];
this['drawTextArr'](this['textArr'],_0x2854f1+this['textRect']['w']/0x2,_0x3cd18e+this['textRect']['h']/0x2,this['textRect']['w'],this['textRect']['h']);
this['showEnd']?this['drawEnd']():this['showContinue']&&this['drawContinue']();

}
},'update':function(){
if(!this['hidden']){
if(this['transitionIn']){
var _0x54892b=ig['system']['clock']['delta']()-this['transitionTime'],_0x54892b=_0x54892b/this['transitionDuration'];
0x1<_0x54892b&&(_0x54892b=0x1);
this['alpha']=_0x54892b;
this['bgAlpha']=this['targetBgAlpha']*_0x54892b;
if(0.8>_0x54892b){
var _0x17d135=_0x54892b/0.8;
this['offset']['x']=(0x1-_0x17d135)*this['relStartPos']['x'];
this['offset']['y']=(0x1-_0x17d135)*this['relStartPos']['y'];

}else 0x1>_0x54892b?(_0x17d135=(_0x54892b-0.8)/0.2*Math['PI'],this['offset']['x']=-0.05*this['relStartPos']['x']*Math['sin'](_0x17d135),this['offset']['y']=-0.05*this['relStartPos']['y']*Math['sin'](_0x17d135)):(this['offset']['x']=0x0,this['offset']['y']=0x0);
0x1<=_0x54892b&&(this['transitionIn']=!0x1,this['showDone']());
this['pos']['x']=this['shownPos']['x']+this['offset']['x'];
this['pos']['y']=this['shownPos']['y']+this['offset']['y'];

}else this['transitionOut']&&(_0x54892b=ig['system']['clock']['delta']()-this['transitionTime'],_0x54892b/=this['transitionDuration'],0x1<_0x54892b&&(_0x54892b=0x1),this['alpha']=0x1-_0x54892b,this['bgAlpha']=this['targetBgAlpha']*(0x1-_0x54892b),0x1>_0x54892b?(this['offset']['x']=_0x54892b*this['relEndPos']['x'],this['offset']['y']=_0x54892b*this['relEndPos']['y']):(this['offset']['x']=this['relEndPos']['x'],this['offset']['y']=this['relEndPos']['y']),0x1<=_0x54892b&&(this['transitionOut']=!0x1,this['hideDone']()),this['pos']['x']=this['shownPos']['x']+this['offset']['x'],this['pos']['y']=this['shownPos']['y']+this['offset']['y']);
this['updateTextTick']();
this['checkClicks']();

}
},'show':function(){
this['hidden']&&!this['transitionIn']&&(this['transitionIn']=!0x0,this['transitionTime']=ig['system']['clock']['delta'](),this['hidden']=!0x1);

},'showDone':function(){
this['startTextTick']();

},'hide':function(){
this['transitionOut']||(this['transitionOut']=!0x0,this['transitionTime']=ig['system']['clock']['delta']());

},'hideDone':function(){
this['hidden']=!0x0;
this['textTickTime']=0x0;
this['textTickFlag']=this['continueFlag']=!0x1;
this['tutorial']['nextStage']();

},'updateTextTick':function(){
if(!this['control']['gamePaused'])if(this['textTickFlag'])this['textTickTime']+=ig['system']['tick'],this['textTickTime']>this['text']['length']/this['textTickSpeed']+0x1&&(this['textTickFlag']=!0x1,this['textTickDone']());
else if(this['continueFlag']){
this['continueBlinkTime']+=ig['system']['tick'];
var _0x33849f=this['continueBlinkTime']%0x2;
0x1<_0x33849f&&(_0x33849f=0x2-_0x33849f);
this['continueAlpha']=0.5+0.5*_0x33849f;

}
},'startTextTick':function(){
this['textTickTime']=0x0;
this['textTickFlag']=!0x0;
this['continueFlag']=!0x1;

},'textTickDone':function(){
this['continueFlag']=!0x0;
this['continueBlinkTime']=0x0;
this['continueAlpha']=0.5;

},'stopTextTick':function(){
this['textTickTime']=this['text']['length']/this['textTickSpeed'];
this['textTickFlag']=!0x1;
this['textTickDone']();

},'drawTextArr':function(_0x5624d1,_0x3aa7a7,_0x20f7a6){
var _0x5484ee=this['textTickTime']*this['textTickSpeed'],_0x5484ee=Math['floor'](_0x5484ee);
_0x5484ee>this['text']['length']&&(_0x5484ee=this['text']['length']);
var _0x49b620=ig['system']['context'];
_0x49b620['save']();
_0x49b620['globalAlpha']=this['textAlpha'];
_0x49b620['translate'](_0x3aa7a7,_0x20f7a6);
_0x49b620['fillStyle']='#ffffff';
_0x49b620['font']=this['textFont'];
_0x49b620['textAlign']='center';
_0x20f7a6=0.7*this['textLineHeight']-_0x5624d1['length']/0x2*this['textLineHeight'];
for(_0x3aa7a7=0x0;
_0x3aa7a7<_0x5624d1['length'];
_0x3aa7a7++){
var _0x27f380=_0x5624d1[_0x3aa7a7];
if(0x0>=_0x5484ee)break;
_0x5484ee<_0x27f380['length']&&(_0x27f380=_0x27f380['substring'](0x0,_0x5484ee));
_0x5484ee-=_0x27f380['length'];
_0x49b620['fillText'](_0x27f380,0x0,_0x20f7a6);
_0x20f7a6+=this['textLineHeight'];

}_0x49b620['restore']();

},'setText':function(_0x31ce40){
this['text']=_0x31ce40;
this['textArr']=this['wrapText'](this['text'],this['textRect']['w']);

},'wrapText':function(_0x511c0c,_0x23d3a){
if(!_0x511c0c)return[];
var _0x549e9f=ig['system']['context'];
_0x549e9f['font']=this['textFont'];
for(var _0x2e7c97=_0x511c0c['split']('\x20'),_0x4ff2f9='',_0x1ece80=[],_0x56fb3d=0x0;
_0x56fb3d<_0x2e7c97['length'];
_0x56fb3d++){
var _0x30cb36=_0x4ff2f9+_0x2e7c97[_0x56fb3d]+'\x20';
_0x549e9f['measureText'](_0x30cb36)['width']>_0x23d3a&&0x0<_0x56fb3d?(_0x1ece80['push'](_0x4ff2f9),_0x4ff2f9=_0x2e7c97[_0x56fb3d]+'\x20'):_0x4ff2f9=_0x30cb36;

}_0x1ece80['push'](_0x4ff2f9);
return _0x1ece80;

},'drawContinue':function(){
if(this['continueFlag']){
var _0x1b4818=this['pos']['x']+this['continueRect']['x']+this['continueRect']['w']/0x2,_0x6995df=this['pos']['y']+this['continueRect']['y'],_0x501b4f=ig['system']['context'];
_0x501b4f['save']();
_0x501b4f['globalAlpha']=this['continueAlpha'];
_0x501b4f['translate'](_0x1b4818,_0x6995df);
_0x501b4f['fillStyle']='#ffffff';
_0x501b4f['font']='32px\x20NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif';
_0x501b4f['textAlign']='center';
_0x1b4818=_STRINGS['UI']['CONTINUE'];
_0x6995df=0.7*this['textLineHeight'];
_0x501b4f['fillText'](_0x1b4818,0x0,_0x6995df);
_0x501b4f['restore']();

}
},'drawEnd':function(){
if(this['continueFlag']){
var _0x275d92=this['pos']['x']+this['continueRect']['x']+this['continueRect']['w']/0x2,_0x4f60e6=this['pos']['y']+this['continueRect']['y'],_0x31b58a=ig['system']['context'];
_0x31b58a['save']();
_0x31b58a['globalAlpha']=this['continueAlpha'];
_0x31b58a['translate'](_0x275d92,_0x4f60e6);
_0x31b58a['fillStyle']='#ffffff';
_0x31b58a['font']='32px\x20NinjutsuBB-Bold,\x20Impact,\x20Charcoal,\x20sans-serif';
_0x31b58a['textAlign']='center';
_0x275d92=_STRINGS['UI']['END'];
_0x4f60e6=0.7*this['textLineHeight'];
_0x31b58a['fillText'](_0x275d92,0x0,_0x4f60e6);
_0x31b58a['restore']();

}
},'checkClicks':function(){
if(!this['control']['gamePaused']&&ig['input']['released']('click')){
var _0x69dedc=ig['game']['inputPos'];
null==_0x69dedc&&(_0x69dedc=this['getInputPos']());
var _0x617256={

};
_0x617256['x']=_0x69dedc['x'];
_0x617256['y']=_0x69dedc['y'];
_0x617256['w']=0x1;
_0x617256['h']=0x1;
_0x69dedc={

};
_0x69dedc['x']=this['pos']['x']+this['textRect']['x'];
_0x69dedc['y']=this['pos']['y']+this['textRect']['y'];
_0x69dedc['w']=this['textRect']['w'];
_0x69dedc['h']=this['textRect']['h'];
var _0x7b0d63={

};
_0x7b0d63['x']=this['pos']['x']+this['continueRect']['x'];
_0x7b0d63['y']=this['pos']['y']+this['continueRect']['y'];
_0x7b0d63['w']=this['continueRect']['w'];
_0x7b0d63['h']=this['continueRect']['h'];
if(this['aabbCheck'](_0x617256,_0x69dedc)||this['aabbCheck'](_0x617256,_0x7b0d63))this['textTickFlag']?this['stopTextTick']():this['continueFlag']&&this['showContinue']&&this['hide']();

}
},'getInputPos':function(){
var _0x3f359d={
'x':0x0,'y':0x0
};
ig['ua']['mobile']?(_0x3f359d['x']=ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x']+ig['game']['screen']['x'],_0x3f359d['y']=ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y']):(_0x3f359d['x']=ig['input']['mouse']['x']/ ig['sizeHandler']['getMultiplier']()+ig['game']['screen']['x'],_0x3f359d['y']=ig['input']['mouse']['y']/ ig['sizeHandler']['getMultiplier']());
return _0x3f359d;

},'aabbCheck':function(_0x883e2d,_0x978042){
return _0x883e2d['x']+_0x883e2d['w']>_0x978042['x']&&_0x883e2d['x']<_0x978042['x']+_0x978042['w']&&_0x883e2d['y']+_0x883e2d['h']>_0x978042['y']&&_0x883e2d['y']<_0x978042['y']+_0x978042['h']?!0x0:!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game-tutorial')['requires']('impact.entity','plugins.button','game.entities.tutorial-panel')['defines'](function(){
EntityGameTutorial=ig['Entity']['extend']({
'zIndex':0x2328,'buttonImage':new ig['Image']('media/graphics/game/ui/generic-button.png'),'time':0x0,'stage':0x0,'cursorImage':new ig['Image']('media/graphics/game/ui/mouse-cursor.png'),'waitMode':!0x1,'waitTime':0x0,'waitDuration':0x0,'cursorAnimateFlag':!0x1,'cursorAnimateTime':0x0,'cursorAnimateDuration':0x2,'cursorAnimatePos':{
'x':0x0,'y':0x0
},'cursorTargetPos':{
'x':0x0,'y':0x0
},'cursorAnimateAlpha':0x0,'panel':null,'control':null,'pointer':null,'init':function(_0x1edc68,_0x3bc051,_0x2e1618){
this['parent'](_0x1edc68,_0x3bc051,_0x2e1618);

},'ready':function(){
this['control']=ig['game']['getEntitiesByType'](EntityGameControl)[0x0];
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
this['panel']=ig['game']['spawnEntity'](EntityTutorialPanel,0x0,0x0);
this['panel']['shownPos']['x']=ig['system']['width']/0x2;
this['panel']['shownPos']['y']=ig['system']['height']-0x64;
this['panel']['ready']();

},'draw':function(){
this['cursorAnimateFlag']&&this['drawCursor']();

},'update':function(){
if(!this['control']['gamePaused'])if(this['waitMode'])this['waitTime']+=ig['system']['tick'],this['waitTime']>=this['waitDuration']&&(this['waitMode']=!0x1,0x6==this['stage']?(this['control']['spawner']['checkFruitList'](),this['control']['spawner']['fruitList'][0x0]['frozen']=!0x0,this['control']['spawner']['fruitList'][0x1]['frozen']=!0x0,this['cursorAnimateFlag']=this['control']['spawner']['fruitList'][0x2]['frozen']=!0x0,this['cursorAnimateTime']=0x0,this['control']['inputTrail']['preventSlashes']=!0x1):this['nextStage']());
else if(0x2==this['stage'])0x0>=this['control']['spawner']['fruitList']['length']?this['nextStage']():this['control']['spawner']['fruitList'][0x0]['isSlashed']&&(this['control']['spawner']['fruitList'][0x0]['frozen']=!0x1,this['nextStage']());
else if(0x6==this['stage']){
for(var _0x4f2f3a=0x0;
_0x4f2f3a<this['control']['spawner']['fruitList']['length'];
_0x4f2f3a++){
var _0x2834ca=this['control']['spawner']['fruitList'][_0x4f2f3a];
_0x2834ca['isSlashed']&&(_0x2834ca['frozen']=!0x1);

}if(0x0<this['control']['numOfCombo'])this['nextStage']();
else if(this['control']['spawner']['checkFruitList'](),0x3>this['control']['spawner']['fruitList']['length']){
for(_0x4f2f3a=0x0;
_0x4f2f3a<this['control']['spawner']['fruitList']['length'];
_0x4f2f3a++)_0x2834ca=this['control']['spawner']['fruitList'][_0x4f2f3a],_0x2834ca['kill']();
this['spawnOranges']();
this['waitMode']=!0x0;
this['waitTime']=0x0;
this['control']['inputTrail']['preventSlashes']=!0x0;
this['cursorAnimateFlag']=!0x1;
this['panel']['setText'](_STRINGS['Tutorial'][0x4][0x0]);
this['panel']['showContinue']=!0x1;
this['panel']['startTextTick']();

}
}
},'drawCursor':function(_0x41bbb8,_0x5b1859){
if(this['cursorAnimateFlag']){
var _0x5b4e9d=-0x64,_0x32464f=0x32,_0x471803=0x64,_0x45c4cb=-0x32;
0x6==this['stage']&&(_0x5b4e9d=-0xc8,_0x32464f=0x32,_0x471803=0xc8,_0x45c4cb=-0x32);
var _0x5afd61=this['cursorAnimateTime']%this['cursorAnimateDuration']/this['cursorAnimateDuration'],_0x1ead41=(_0x5afd61-0.25)/0.5;
0x1<_0x1ead41&&(_0x1ead41=0x1);
0x0>_0x1ead41&&(_0x1ead41=0x0);
this['cursorAnimatePos']['x']=_0x5b4e9d+_0x1ead41*(_0x471803-_0x5b4e9d);
this['cursorAnimatePos']['y']=_0x32464f+_0x1ead41*(_0x45c4cb-_0x32464f);
_0x5b4e9d=this['cursorAnimateAlpha']=0.25>_0x5afd61?_0x5afd61/0.25:0.75>_0x5afd61?0x1:0x1-(_0x5afd61-0.75)/0.25;
_0x41bbb8=this['cursorTargetPos']['x']+this['cursorAnimatePos']['x'];
_0x5b1859=this['cursorTargetPos']['y']+this['cursorAnimatePos']['y'];
ig['system']['context']['globalAlpha']=_0x5b4e9d;
this['cursorImage']['draw'](_0x41bbb8,_0x5b1859);
ig['system']['context']['globalAlpha']=0x1;
this['control']['gamePaused']||(this['cursorAnimateTime']+=ig['system']['tick']);

}
},'start':function(){
this['control']['inputTrail']['preventSlashes']=!0x0;
this['panel']['setText'](_STRINGS['Tutorial'][0x0][0x0]);
this['panel']['show']();
ig['soundHandler']['sfxPlayer']['play']('jumpSound');

},'nextStage':function(){
this['stage']+=0x1;
switch(this['stage']){
case 0x1:this['spawnApple']();
this['waitMode']=!0x0;
this['waitTime']=0x0;
break;
case 0x2:this['cursorTargetPos']['x']=this['control']['spawner']['fruitList'][0x0]['pos']['x'];
this['cursorTargetPos']['y']=this['control']['spawner']['fruitList'][0x0]['pos']['y'];
this['control']['inputTrail']['preventSlashes']=!0x1;
this['control']['spawner']['checkFruitList']();
this['control']['spawner']['fruitList'][0x0]['frozen']=!0x0;
this['panel']['setText'](_STRINGS['Tutorial'][0x1][0x0]);
this['panel']['showContinue']=!0x1;
this['panel']['show']();
ig['soundHandler']['sfxPlayer']['play']('jumpSound');
this['cursorAnimateFlag']=!0x0;
this['cursorAnimateTime']=0x0;
break;
case 0x3:this['cursorAnimateFlag']=!0x1;
this['control']['inputTrail']['preventSlashes']=!0x0;
this['panel']['hide']();
break;
case 0x4:this['panel']['setText'](_STRINGS['Tutorial'][0x2][0x0]);
this['panel']['showContinue']=!0x0;
this['panel']['show']();
ig['soundHandler']['sfxPlayer']['play']('jumpSound');
break;
case 0x5:this['spawnOranges']();
this['waitMode']=!0x0;
this['waitTime']=0x0;
break;
case 0x6:this['cursorTargetPos']['x']=this['control']['spawner']['fruitList'][0x0]['pos']['x'];
this['cursorTargetPos']['y']=this['control']['spawner']['fruitList'][0x0]['pos']['y'];
this['control']['inputTrail']['preventSlashes']=!0x1;
this['control']['spawner']['checkFruitList']();
this['control']['spawner']['fruitList'][0x0]['frozen']=!0x0;
this['control']['spawner']['fruitList'][0x1]['frozen']=!0x0;
this['control']['spawner']['fruitList'][0x2]['frozen']=!0x0;
this['panel']['setText'](_STRINGS['Tutorial'][0x3][0x0]);
this['panel']['showContinue']=!0x1;
this['panel']['show']();
ig['soundHandler']['sfxPlayer']['play']('jumpSound');
this['cursorAnimateFlag']=!0x0;
this['cursorAnimateTime']=0x0;
break;
case 0x7:this['cursorAnimateFlag']=!0x1;
this['control']['inputTrail']['preventSlashes']=!0x0;
this['panel']['hide']();
break;
case 0x8:this['panel']['setText'](_STRINGS['Tutorial'][0x5][0x0]);
this['panel']['showContinue']=!0x0;
this['panel']['show']();
ig['soundHandler']['sfxPlayer']['play']('jumpSound');
break;
case 0x9:this['panel']['setText'](_STRINGS['Tutorial'][0x6][0x0]);
this['panel']['showContinue']=!0x0;
this['panel']['show']();
ig['soundHandler']['sfxPlayer']['play']('jumpSound');
this['spawnBomb']();
this['control']['inputTrail']['preventSlashes']=!0x1;
break;
case 0xa:this['panel']['setText'](_STRINGS['Tutorial'][0x7][0x0]);
this['panel']['showEnd']=!0x0;
this['panel']['show']();
ig['soundHandler']['sfxPlayer']['play']('jumpSound');
break;
case 0xb:ig['game']['doTutorialFlag']=!0x1,this['control']['restartGame']();

}
},'spawnApple':function(){
var _0x592e6e=ig['system']['width']-0x32,_0x416cc5=0.5*(_0x592e6e-0x32),_0x535c09=0.5*(_0x592e6e-0x32-_0x416cc5),_0x592e6e={
'x':0x32+_0x535c09,'y':0x0
},_0x416cc5={
'x':0x32+_0x535c09+_0x416cc5,'y':0x0
};
this['control']['spawner']['preciseSpawnFruit'](0x0,0x1f4,_0x592e6e,_0x416cc5,0x12c);
this['waitDuration']=(Math['sqrt'](0x2*(0x1f4-(_0x592e6e['y']-_0x416cc5['y']))/0x12c)+Math['sqrt'](0x3e8/0x12c))/0x2;

},'spawnOranges':function(){
var _0x1bdbb5=ig['system']['width']-0x32,_0x4d7296=0.5*(_0x1bdbb5-0x32),_0x1bdbb5=0.5*(_0x1bdbb5-0x32-_0x4d7296),_0x31dff4={
'x':0x32+_0x1bdbb5,'y':0x0
},_0x14cf2e={
'x':0x32+_0x1bdbb5+_0x4d7296,'y':0x0
};
this['control']['spawner']['preciseSpawnFruit'](0x5,0x1f4,_0x31dff4,_0x14cf2e,0x12c);
this['waitDuration']=(Math['sqrt'](0x2*(0x1f4-(_0x31dff4['y']-_0x14cf2e['y']))/0x12c)+Math['sqrt'](0x3e8/0x12c))/0x2;
_0x31dff4={
'x':0x32+_0x1bdbb5+0xc8,'y':0x0
};
_0x14cf2e={
'x':0x32+_0x1bdbb5+_0x4d7296+0xc8,'y':0x0
};
this['control']['spawner']['preciseSpawnFruit'](0x5,0x226,_0x31dff4,_0x14cf2e,0x12c);
_0x31dff4={
'x':0x32+_0x1bdbb5-0xa0,'y':0x0
};
_0x14cf2e={
'x':0x32+_0x1bdbb5+_0x4d7296-0xa0,'y':0x0
};
this['control']['spawner']['preciseSpawnFruit'](0x5,0x1c2,_0x31dff4,_0x14cf2e,0x12c);

},'spawnBomb':function(){
var _0x473d49=ig['system']['width']-0x32,_0x304b7c=0.5*(_0x473d49-0x32),_0x3ce1ea=0.5*(_0x473d49-0x32-_0x304b7c),_0x473d49={
'x':0x32+_0x3ce1ea,'y':0x0
},_0x304b7c={
'x':0x32+_0x3ce1ea+_0x304b7c,'y':0x0
};
this['control']['spawner']['preciseSpawnBomb'](0x1f4,_0x473d49,_0x304b7c,0x12c);
this['waitDuration']=(Math['sqrt'](0x2*(0x1f4-(_0x473d49['y']-_0x304b7c['y']))/0x12c)+Math['sqrt'](0x3e8/0x12c))/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game-control')['requires']('impact.entity','plugins.sat','game.entities.game-ui','game.entities.results-popout','game.entities.options-popout','game.entities.game-trail','game.entities.game-fruitspawner','game.entities.game-splatter','game.entities.game-combo-text','game.entities.game-float-text','game.entities.game-tutorial')['defines'](function(){
EntityGameControl=ig['Entity']['extend']({
'zIndex':0x64,'bgImage':new ig['Image']('media/graphics/game/backgrounds/bg.png'),'bgOffset':{
'x':0x0,'y':0x0
},'bgScale':0x1,'time':0x0,'gameStarted':!0x1,'gameOver':!0x1,'gamePaused':!0x1,'numOfFruitSlashed':0x0,'numOfBombSlashed':0x0,'numOfFruitMissed':0x0,'numOfBombMissed':0x0,'numOfCombo':0x0,'bestScore':0x0,'gameScore':0x0,'scoreAddedTime':0x0,'scoreAnimDuration':0.2,'displayScore':0x0,'displayAnimStartScore':0x0,'gameTimeLimit':60.4,'gameSpeedUpFactor':0xf0,'gameWaveDelaySpeedUpFactor':0x5a,'whiteoutFlag':!0x1,'whiteoutTime':0x0,'whiteoutDuration':0.8,'whiteoutEndDelay':0x2,'whiteoutAlpha':0x0,'whiteoutClearFlag':!0x1,'screenshakeFlag':!0x1,'screenshakeOffset':{
'x':0x0,'y':0x0
},'screenshakeVector':{
'x':0x0,'y':0x0
},'screenshakeTime':0x0,'screenshakeDuration':0x1,'slashComboMinTime':0.2,'slashStartTime':-0x1,'slashCombo':0x0,'bombSlashedTime':0x0,'bombSlashedMuteTime':0.2,'slashTime':0x0,'slashMuteTime':0.2,'lastSlashedFruit':null,'tutorialMode':!0x1,'tutorial':null,'spawner':null,'inputTrail':null,'results':null,'pointer':null,'ui':null,'sat':null,'init':function(_0x1907dc,_0x1e7e99,_0x58df02){
this['parent'](_0x1907dc,_0x1e7e99,_0x58df02);
ig['global']['wm']||(ig['sat']=new ig['SAT']());

},'ready':function(){
ig['global']['wm']||(this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0],this['pointer']||(this['pointer']=ig['game']['spawnEntity'](EntityPointer,0x0,0x0)),this['spawner']=ig['game']['spawnEntity'](EntityGameFruitSpawner,0x0,0x0),this['spawner']['ready'](),this['inputTrail']=ig['game']['spawnEntity'](EntityGameTrail,0x0,0x0),this['inputTrail']['ready'](),ig['game']['doTutorialFlag']&&(this['tutorialMode']=!0x0,this['tutorial']=ig['game']['spawnEntity'](EntityGameTutorial,0x0,0x0),this['tutorial']['ready']()),this['ui']=ig['game']['spawnEntity'](EntityGameUi,0x0,0x0),this['ui']['ready'](),this['results']=ig['game']['spawnEntity'](EntityResultsPopout,0x0,0x0),this['results']['ready'](),this['options']=ig['game']['spawnEntity'](EntityOptionsPopout,0x0,0x0),this['options']['ready'](),ig['game']['sortEntitiesDeferred'](),this['ui']['fadeTransition']['startFadeinTransition'](),this['ui']['fadeTransition']['transitionEndFunction']=this['transitionEnded']['bind'](this),this['bestScore']=ig['game']['bestScore']);

},'draw':function(){
var _0x24d885=ig['system']['context'];
ig['system']['context']['fillStyle']='#000000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
_0x24d885['save']();
0x1!=this['bgScale']&&_0x24d885['scale'](this['bgScale'],0x1);
this['bgImage']['draw'](this['bgOffset']['x']+this['screenshakeOffset']['x'],this['bgOffset']['y']+this['screenshakeOffset']['y']);
_0x24d885['restore']();

},'update':function(){
this['tutorialMode']?(this['updateWhiteout'](),this['updateScreenShake'](),this['updateCombo'](),this['updateDisplayScore']()):this['gamePaused']||(this['gameOver']?this['results']['hidden']&&(this['spawner']['checkFruitList'](),this['spawner']['checkBombList'](),0x0==this['spawner']['fruitList']['length']+this['spawner']['bombList']['length']&&this['showResults']()):this['time']+=ig['system']['tick'],this['updateWhiteout'](),this['updateScreenShake'](),this['updateCombo'](),this['updateDisplayScore'](),this['updateSpeedUp'](),this['gameTimeLimit']-=ig['system']['tick'],0x0>=this['gameTimeLimit']&&(this['gameTimeLimit']=0x0,this['timeLimitReached']()));

},'togglePause':function(){
this['gameOver']||(this['gamePaused']?this['unpause']():this['pause']());

},'pause':function(){
this['gamePaused']||(this['gamePaused']=!0x0);

},'unpause':function(){
this['gamePaused']&&(this['gamePaused']=!0x1);

},'startGame':function(){
this['gameStarted']||(this['gameStarted']=!0x0);

},'endGame':function(){
this['gameOver']||(this['gameOver']=!0x0,this['unpause']());

},'restartGame':function(){
ig['input']['clearPressed']();
ig['game']['director']['jumpTo'](LevelGame);

},'returnToMainMenu':function(){
ig['input']['clearPressed']();
ig['game']['director']['jumpTo'](LevelHome);

},'showOptions':function(){
this['pause']();
this['options']['show']();
this['inputTrail']['hide']();
this['ui']['mainmenuButton']['disable']();
this['ui']['optionsButton']['disable']();

},'hideOptions':function(){
this['options']['hide']();
this['inputTrail']['show']();
this['ui']['mainmenuButton']['enable']();
this['ui']['optionsButton']['enable']();

},'transitionEnded':function(){
this['tutorialMode']&&(this['tutorialPaused']=!0x0,this['tutorial']['start']());

},'fruitSlashed':function(_0xcabe8c){
this['spawnSplatter'](_0xcabe8c);
this['time']>=this['slashStartTime']+this['slashComboMinTime']&&(this['slashStartTime']=this['time']);
this['slashCombo']+=0x1;
this['lastSlashedFruit']=_0xcabe8c;
this['numOfFruitSlashed']+=0x1;

},'bombSlashed':function(_0x3c6398){
this['whiteoutFlag']=!0x0;
this['whiteoutTime']=this['time'];
this['whiteoutClearFlag']=!0x1;
this['startScreenShake']();
_0x3c6398=ig['game']['spawnEntity'](EntityGameFloatText,_0x3c6398['pos']['x'],_0x3c6398['pos']['y']);
_0x3c6398['ready']();
_0x3c6398['text']=-0xa;
_0x3c6398['textColor']='#ff0000';
this['addGameScore'](-0xa);
this['numOfBombSlashed']+=0x1;
ig['system']['clock']['delta']()-this['slashTime']>=this['slashMuteTime']&&(0.5>Math['random']()?ig['soundHandler']['sfxPlayer']['play']('swing1Sound'):ig['soundHandler']['sfxPlayer']['play']('swing2Sound'));
this['slashTime']=ig['system']['clock']['delta']();
ig['system']['clock']['delta']()-this['bombSlashedTime']>=this['bombSlashedMuteTime']&&ig['soundHandler']['sfxPlayer']['play']('boomSound');
this['bombSlashedTime']=ig['system']['clock']['delta']();

},'fruitMissed':function(){
this['numOfFruitMissed']+=0x1;

},'bombMissed':function(){
this['numOfBombMissed']+=0x1;

},'timeLimitReached':function(){
this['endGame']();

},'updateWhiteout':function(){
if(this['whiteoutFlag']){
if(this['gameOver']||this['tutorialMode'])this['whiteoutTime']-=ig['system']['tick'];
var _0x1d93c0=this['time']-this['whiteoutTime'],_0x102ed7=this['whiteoutDuration'];
_0x1d93c0>_0x102ed7+this['whiteoutEndDelay']?(this['whiteoutFlag']=!0x1,this['spawner']['nextWave']()):_0x1d93c0<_0x102ed7/0x4?this['whiteoutAlpha']=_0x1d93c0/(_0x102ed7/0x4):_0x1d93c0<0x2*_0x102ed7/0x4?this['whiteoutAlpha']=0x1:_0x1d93c0<0x3*_0x102ed7/0x4?(this['whiteoutClearFlag']||(this['clearScreen'](),this['whiteoutClearFlag']=!0x0),this['whiteoutAlpha']=0x1-(_0x1d93c0-0x2*_0x102ed7/0x4)/(_0x102ed7/0x4)):_0x1d93c0<_0x102ed7&&(this['whiteoutAlpha']=0x0);

}
},'startScreenShake':function(){
this['screenshakeFlag']=!0x0;
this['screenshakeVector']['x']=-0x14+0x28*Math['random']();
this['screenshakeVector']['y']=0x28;
this['screenshakeTime']=this['time'];

},'updateScreenShake':function(){
if(this['screenshakeFlag']){
if(this['gameOver']||this['tutorialMode'])this['screenshakeTime']-=ig['system']['tick'];
var _0x3e0763=this['time']-this['screenshakeTime'],_0x1e2d32=this['screenshakeDuration'];
_0x3e0763>_0x1e2d32?(this['screenshakeOffset']['x']=0x0,this['screenshakeOffset']['y']=0x0,this['screenshakeFlag']=!0x1):(_0x3e0763/=_0x1e2d32,this['screenshakeOffset']['x']+=0x3*this['screenshakeVector']['x']*ig['system']['tick'],this['screenshakeOffset']['y']+=0x3*this['screenshakeVector']['y']*ig['system']['tick'],this['screenshakeVector']['x']-=0.2*this['screenshakeOffset']['x']*_0x3e0763/ ig['system']['tick'],this['screenshakeVector']['y']-=0.2*this['screenshakeOffset']['y']*_0x3e0763/ ig['system']['tick']);

}
},'clearScreen':function(){
for(var _0x161e93=0x0;
_0x161e93<this['spawner']['fruitList']['length'];
_0x161e93++){
var _0x40cc90=this['spawner']['fruitList'][_0x161e93];
_0x40cc90['_killed']||this['spawnSplatter'](_0x40cc90);

}this['spawner']['clearSpawns']();

},'spawnSplatter':function(_0x2d1297){
if(_0x2d1297&&0x1!=_0x2d1297['fruitId']){
var _0x57afbd=ig['game']['spawnEntity'](EntityGameSplatter,_0x2d1297['pos']['x'],_0x2d1297['pos']['y']);
_0x57afbd['ready']();
_0x57afbd['setFruit'](_0x2d1297);
ig['game']['sortEntitiesDeferred']();

}
},'updateCombo':function(){
if(0x0<this['slashCombo']){
if(this['gameOver']||this['tutorialMode'])this['slashStartTime']-=ig['system']['tick'];
if(this['time']>=this['slashStartTime']+this['slashComboMinTime']){
var _0x14d7c6=this['slashCombo'];
if(0x3<=_0x14d7c6){
this['addGameScore'](_0x14d7c6+_0x14d7c6);
var _0x40d199=ig['game']['spawnEntity'](EntityGameComboText,this['lastSlashedFruit']['pos']['x'],this['lastSlashedFruit']['pos']['y']);
_0x40d199['ready']();
_0x40d199['comboAmount']=_0x14d7c6;
ig['game']['sortEntitiesDeferred']();
this['numOfCombo']+=0x1;

}else this['addGameScore'](_0x14d7c6);
this['slashCombo']=0x0;
ig['system']['clock']['delta']()-this['slashTime']>=this['slashMuteTime']&&(0.5>Math['random']()?ig['soundHandler']['sfxPlayer']['play']('swing1Sound'):ig['soundHandler']['sfxPlayer']['play']('swing2Sound'));
this['slashTime']=ig['system']['clock']['delta']();
0.25>Math['random']()?ig['soundHandler']['sfxPlayer']['play']('stabSound'):0.5>Math['random']()?ig['soundHandler']['sfxPlayer']['play']('juicySound'):ig['soundHandler']['sfxPlayer']['play']('juicy2Sound');
0x3<=_0x14d7c6&&ig['soundHandler']['sfxPlayer']['play']('winSound');

}
}
},'addGameScore':function(_0x4e44b8){
isNaN(_0x4e44b8)||(this['gameScore']+=_0x4e44b8,0x0>this['gameScore']&&(this['gameScore']=0x0),this['scoreAddedTime']=ig['system']['clock']['delta'](),this['displayAnimStartScore']=this['displayScore']);

},'updateDisplayScore':function(){
if(0x0!=this['gameScore']-this['displayScore']){
var _0x151374=(ig['system']['clock']['delta']()-this['scoreAddedTime'])/this['scoreAnimDuration'];
0x1<=_0x151374?this['displayScore']=this['gameScore']:(this['displayScore']=this['displayAnimStartScore']+this['easeOutSine'](_0x151374,this['gameScore']-this['displayAnimStartScore']),this['displayScore']=Math['ceil'](this['displayScore']));

}
},'updateSpeedUp':function(){
if(0x0!=this['spawner']['waveDelay']){
var _0x9863c8=this['time']/this['gameWaveDelaySpeedUpFactor'];
this['spawner']['waveDelay']=0x1<_0x9863c8?0x0:0x2*(0x1- -_0x9863c8*(_0x9863c8-0x2));

}
},'showResults':function(){
this['results']['show']();
this['inputTrail']['hide']();
this['gameScore']>ig['game']['bestScore']&&(ig['game']['bestScore']=this['gameScore'],ig['game']['savePlayerStats']());
ig['soundHandler']['sfxPlayer']['play']('jumpSound');

},'easeOutSine':function(_0x54929a,_0x4a9f78){
return _0x4a9f78*Math['sin'](_0x54929a*(Math['PI']/0x2));

},'aabbCheck':function(_0x27da15,_0x6f6b8f){
return _0x27da15['x']+_0x27da15['w']>_0x6f6b8f['x']&&_0x27da15['x']<_0x6f6b8f['x']+_0x6f6b8f['w']&&_0x27da15['y']+_0x27da15['h']>_0x6f6b8f['y']&&_0x27da15['y']<_0x6f6b8f['y']+_0x6f6b8f['h']?!0x0:!0x1;

},'roundRect':function(_0x39f039,_0x2e1ba3,_0x45981f,_0x1c5c94,_0x90c6ab,_0x3f62f6,_0x552174,_0x55aeb4){
'undefined'==typeof _0x55aeb4&&(_0x55aeb4=!0x0);
'undefined'===typeof _0x3f62f6&&(_0x3f62f6=0x5);
_0x39f039['beginPath']();
_0x39f039['moveTo'](_0x2e1ba3+_0x3f62f6,_0x45981f);
_0x39f039['lineTo'](_0x2e1ba3+_0x1c5c94-_0x3f62f6,_0x45981f);
_0x39f039['quadraticCurveTo'](_0x2e1ba3+_0x1c5c94,_0x45981f,_0x2e1ba3+_0x1c5c94,_0x45981f+_0x3f62f6);
_0x39f039['lineTo'](_0x2e1ba3+_0x1c5c94,_0x45981f+_0x90c6ab-_0x3f62f6);
_0x39f039['quadraticCurveTo'](_0x2e1ba3+_0x1c5c94,_0x45981f+_0x90c6ab,_0x2e1ba3+_0x1c5c94-_0x3f62f6,_0x45981f+_0x90c6ab);
_0x39f039['lineTo'](_0x2e1ba3+_0x3f62f6,_0x45981f+_0x90c6ab);
_0x39f039['quadraticCurveTo'](_0x2e1ba3,_0x45981f+_0x90c6ab,_0x2e1ba3,_0x45981f+_0x90c6ab-_0x3f62f6);
_0x39f039['lineTo'](_0x2e1ba3,_0x45981f+_0x3f62f6);
_0x39f039['quadraticCurveTo'](_0x2e1ba3,_0x45981f,_0x2e1ba3+_0x3f62f6,_0x45981f);
_0x39f039['closePath']();
_0x55aeb4&&_0x39f039['stroke']();
_0x552174&&_0x39f039['fill']();

},'bitwiseRound':function(_0x5dc01d){
return 0.5+_0x5dc01d<<0x0;

},'getInputPos':function(){
var _0x50e2cb={
'x':0x0,'y':0x0
};
ig['ua']['mobile']?(_0x50e2cb['x']=ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x']+ig['game']['screen']['x'],_0x50e2cb['y']=ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y']):(_0x50e2cb['x']=ig['input']['mouse']['x']/ ig['sizeHandler']['getMultiplier']()+ig['game']['screen']['x'],_0x50e2cb['y']=ig['input']['mouse']['y']/ ig['sizeHandler']['getMultiplier']());
return _0x50e2cb;

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.game')['requires']('impact.image','game.entities.game-control','game.entities.pointer-selector')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameControl','x':0x0,'y':0x0
},{
'type':'EntityPointerSelector','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.input-patch','plugins.audio.sound-handler','plugins.handlers.visibility-handler','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.splash-loader','plugins.tween','plugins.url-parameters','plugins.jukebox','plugins.director','plugins.impact-storage','plugins.webaudio-music-player','plugins.fake-storage','plugins.clickable-div-layer','plugins.fullscreen','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.branding-logo','game.entities.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.levels.opening','game.levels.home','game.levels.game')['defines'](function(){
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
'prefix':'fruitbladehd','muted':![],'musicVolume':0.5,'sfxVolume':0x1,'bestScore':0x0,'doTutorialFlag':![],'firstrun':!![],'inputPos':null,'init':function(){
if(ig['ua']['mobile'])document['body']['addEventListener']('touchstart',this['onclickDocument']);
else document['body']['addEventListener']('click',this['onclickDocument']);
var _0xa3ff10={
'bgm':{
'path':'media/audio/music/bgm2'
}
};
this['webaudioPlugin']=new WebaudioMusicPlayer(_0xa3ff10);
this['setupControls']();
this['setupLocalStorage']();
this['removeLoadingWheel']();
this['injectMobileLink']();
this['setupURLParameters']();
this['finalize']();

},'onclickDocument':function(){
if(ig['game']['firstClick']==![]){
if(ig['game']['webaudioPlugin']&&ig['game']['webaudioPlugin']['webaudio']&&ig['game']['webaudioPlugin']['webaudio']['context']){
if(ig['game']['webaudioPlugin']['webaudio']['context']['state']&&ig['game']['webaudioPlugin']['webaudio']['context']['state']!=='running'){
ig['game']['webaudioPlugin']['webaudio']['context']['resume']();

}
}ig['game']['firstClick']=!![];
if(ig['ua']['mobile'])document['removeEventListener']('touchstart',this['onclickDocument']);
else document['removeEventListener']('click',this['onclickDocument']);
window['setTimeout'](function(){
if(ig['game']['webaudioPlugin']&&ig['game']['webaudioPlugin']['webaudio']&&ig['game']['webaudioPlugin']['webaudio']['context']){
if(ig['game']['webaudioPlugin']['webaudio']['context']['state']&&ig['game']['webaudioPlugin']['webaudio']['context']['state']!=='running'){
ig['game']['webaudioPlugin']['webaudio']['context']['resume']();

}
}
},0xc8);

}
},'initSfx':function(){

},'finalize':function(){
ig['game']['startGame']();
ig['sizeHandler']['reorient']();

},'injectMobileLink':function(){
$('#play')['attr']('onclick','ig.game.pressPlay();
ig.soundHandler.sfxPlayer.play(\x22staticSound\x22);
');

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x4790da){
console['log'](_0x4790da);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'setupLocalStorage':function(){
if(!ig['game']['storage']){
try{
var _0x466e59='testStorage';
localStorage['setItem'](_0x466e59,_0x466e59);
localStorage['removeItem'](_0x466e59);
localStorageSupport='localStorage'in window&&window['localStorage']!==null;
ig['game']['storage']=new ig['Storage']();

}catch(_0x316e2e){
ig['game']['storage']=new ig['FakeStorage']();

}
}this['getPlayerStats']();

},'savePlayerStats':function(){
if(this['storage']==null)return;
this['storage']['set'](this['prefix']+'.musicVolume',this['musicVolume']);
this['storage']['set'](this['prefix']+'.sfxVolume',this['sfxVolume']);
this['storage']['set'](this['prefix']+'.muted',this['muted']);
this['storage']['set'](this['prefix']+'.bestScore',this['bestScore']);
this['storage']['set'](this['prefix']+'.firstrun',this['firstrun']);

},'getPlayerStats':function(){
if(this['storage']==null)return;
var _0x596d2e=this['storage']['get'](this['prefix']+'.musicVolume');
if(_0x596d2e!=null){
this['musicVolume']=_0x596d2e;

}ig['soundHandler']['bgmPlayer']['volume'](this['musicVolume']);
var _0x1a3d8f=this['storage']['get'](this['prefix']+'.sfxVolume');
if(_0x1a3d8f!=null){
this['sfxVolume']=_0x1a3d8f;

}ig['soundHandler']['sfxPlayer']['volume'](this['sfxVolume']);
var _0x11a4f5=this['storage']['get'](this['prefix']+'.muted');
if(_0x11a4f5!=null){
this['muted']=_0x11a4f5;

}if(this['muted']){
ig['soundHandler']['bgmPlayer']['volume'](0x0);
ig['soundHandler']['sfxPlayer']['volume'](0x0);

}else{
ig['soundHandler']['bgmPlayer']['volume'](this['musicVolume']);
ig['soundHandler']['sfxPlayer']['volume'](this['sfxVolume']);

}var _0x185b88=this['storage']['get'](this['prefix']+'.firstrun');
if(_0x185b88!=null){
this['firstrun']=_0x185b88;

}var _0x4a0504=this['storage']['get'](this['prefix']+'.bestScore');
if(_0x4a0504!=null){
this['bestScore']=_0x4a0504;

}
},'startGame':function(){
this['getPlayerStats']();
ig['soundHandler']['bgmPlayer']['play']('bgm2');
this['director']=new ig['Director'](this,[LevelOpening,LevelHome,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x1ed717){
console['log'](_0x1ed717);
console['log']('Loading\x20original\x20levels\x20...');
this['director']['jumpTo'](LevelOpening);

}
}else{
this['director']['jumpTo'](LevelOpening);

}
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
ig['soundHandler']['bgmPlayer']['stop']('bgm2');
if(ig['ua']['mobile']){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd['Initialize']();

}
},'resetPlayerStats':function(){
ig['log']('resetting\x20player\x20stats\x20...');
this['playerStats']={
'id':this['playerStats']?this['playerStats']['id']:null
};

},'setItemUpgradeEquipped':function(_0x59f9b5,_0x25876f){
for(var _0x309e2d=0x0;
_0x309e2d<this['upgrades']['length'];
_0x309e2d++){
this['upgrades'][_0x309e2d]['equipped']=![];

}this['upgrades'][_0x59f9b5]['equipped']=_0x25876f;

},'getItemUpgradeEquipped':function(_0x3a355c){
return this['upgrades'][_0x3a355c]['equipped'];

},'setItemUpgradeStatus':function(_0x4357a0,_0x54514b){
this['upgrades'][_0x4357a0]['status']=_0x54514b;

},'getItemUpgradeStatus':function(_0x89ed8e){
return this['upgrades'][_0x89ed8e]['status'];

},'getItemUpgradePrice':function(_0x21c517){
switch(_0x21c517){
case 0x0:return 0x64;
case 0x1:return 0xc8;
case 0x2:return 0x12c;
case 0x3:return 0x190;
case 0x4:return 0x1f4;

};
return 0x0;

},'getItemUpgradeName':function(_0x333026){
switch(_0x333026){
case 0x0:return _STRINGS['UI']['skateboard'];
case 0x1:return _STRINGS['UI']['roller-skates'];
case 0x2:return _STRINGS['UI']['rocket'];
case 0x3:return _STRINGS['UI']['flying\x20carpet'];
case 0x4:return _STRINGS['UI']['hoverboard'];

};
return'';

},'setupControls':function(){
ig['input']['unbindAll']();
ig['input']['initMouse']();
ig['input']['bind'](ig['KEY']['MOUSE1'],'click');
ig['input']['bind'](ig['KEY']['LEFT_ARROW'],'left');
ig['input']['bind'](ig['KEY']['RIGHT_ARROW'],'right');
ig['input']['bind'](ig['KEY']['ENTER'],'enter');

},'setupURLParameters':function(){
this['setupURLParameters']=new ig['UrlParameters']();

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
$('.gamecenter-activator')['css']('top',_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top']);
$('.gamecenter-activator')['css']('left',_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left']);

}
}$('.gamecenter-activator')['show']();

}else{
console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
}
},'pressPlay':function(){
this['hideOverlay'](['play']);
this['startGame']();
if(ig['ua']['mobile']){
if(_SETTINGS['Ad']['Mobile']['Footer']['Enabled'])MobileAdInGameFooter['Initialize']();

}if(ig['ua']['mobile']){
if(_SETTINGS['Ad']['Mobile']['Header']['Enabled'])MobileAdInGameHeader['Initialize']();

}
},'pauseGame':function(){
ig['system']['stopRunLoop']['call'](ig['system']);
console['log']('Game\x20Paused');
var _0x155645=ig['game']['getEntitiesByType'](EntityGameControl)[0x0];
if(_0x155645){
_0x155645['inputTrail']['deactivate']();

}
},'resumeGame':function(){
ig['system']['startRunLoop']['call'](ig['system']);
console['log']('Game\x20Resumed');

},'showOverlay':function(_0x528eac){
for(i=0x0;
i<_0x528eac['length'];
i++){
$('#'+_0x528eac[i])['show']();
document['getElementById'](_0x528eac[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x39fb28){
for(i=0x0;
i<_0x39fb28['length'];
i++){
$('#'+_0x39fb28[i])['hide']();
document['getElementById'](_0x39fb28[i])['style']['visibility']='hidden';

}
},'update':function(){
if(ig['input']['pressed']('click')&&ig['game']['firstClick']==![]){
this['onclickDocument']();

}this['fpsCount']();
if(this['paused']){
for(var _0xf535f=0x0;
_0xf535f<this['entities']['length'];
_0xf535f++){
if(this['entities'][_0xf535f]['ignorePause']){
this['entities'][_0xf535f]['update']();

}
}
}else{
this['inputPos']=this['getInputPos']();
this['parent']();

}
},'getInputPos':function(){
var _0x24bfe9={
'x':0x0,'y':0x0
};
if(!ig['ua']['mobile']){
_0x24bfe9['x']=ig['input']['mouse']['x']/ ig['sizeHandler']['getMultiplier']()+ig['game']['screen']['x'];
_0x24bfe9['y']=ig['input']['mouse']['y']/ ig['sizeHandler']['getMultiplier']();

}else{
var _0x26263e=window['innerHeight']/ ig['sizeHandler']['mobile']['actualResolution']['y'];
var _0x2a68ff=window['innerWidth']/ ig['sizeHandler']['mobile']['actualResolution']['x'];
_0x24bfe9['x']=ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x']+ig['game']['screen']['x'];
_0x24bfe9['y']=ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y'];

}return _0x24bfe9;

},'draw':function(){
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
this['drawEntities']();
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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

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
},'debugCL':function(_0x1d0149){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x1d0149);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x1d0149);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x1d0149);

}this['debugLine']++;

}console['log'](_0x1d0149);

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
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
ig['soundHandler']=null;
ig['soundHandler']=new ig['SoundHandler']();
var _0x52c6e2=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x52c6e2,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x52c6e2,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

}ig['visibilityHandler']=new ig['VisibilityHandler']();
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
this['DOMAINLOCK_BREAKOUT_ATTEMPT'];

});

