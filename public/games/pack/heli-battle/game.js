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
'Loading':'Loading\x20...','LogoLine1':'','LogoLine2':'','LogoLine3':'none','TapToStart':'TAP\x20TO\x20START'
},'Game':{
'holdtostart':'HOLD\x20TO\x20START','DRAW':'DRAW!','Settings':'SETTINGS','Paused':'PAUSED','lost':'BETTER\x20LUCK\x20NEXT\x20TIME!','win':'YOU\x20WIN!','finalscore':'FINAL\x20SCORE'
},'Tutorial':{
'tutorial-1':'TUTORIAL','tutorial-2':'Press\x20and\x20hold\x20left\x20click/spacebar\x20to\x20ascend.','tutorial-3':'Release\x20left\x20click/spacebar\x20to\x20descend.','tutorial-4':'Avoid\x20colliding\x20with\x20the\x20sky\x20boundary.','tutorial-5':'Avoid\x20descending\x20too\x20low\x20to\x20the\x20ground.','tutorial-6':'Pick\x20up\x20ammo\x20to\x20fire\x202\x20rounds\x20of\x20missiles.','tutorial-7':'Missiles\x20will\x20fire\x20automatically\x20upon\x20acquiring.','tutorial-8':'The\x20heli\x20above\x20wins\x20when\x20both\x20heli\x20collides','tutorial-9':'Tap\x20anywhere\x20to\x20proceed.'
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
var _0x4fd624=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x3ab5fd=_0x4fd624['MobileAdInGamePreroll'],_0x3cb715=_0x3ab5fd+_0x4fd624['MobileAdInGamePreroll2'],_0x4fd624=_0x3cb715+_0x4fd624['MobileAdInGamePreroll3'],_0x106772=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x106772);
_0x106772<=_0x3ab5fd?this['selectedOverlayName']='MobileAdInGamePreroll':_0x106772<=_0x3cb715?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x106772<=_0x4fd624&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x57a893){
var _0x14a0f1=_0x57a893,_0x2bc093=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x14a0f1+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x14a0f1--;
0x0>_0x14a0f1&&(clearInterval(_0x2bc093),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x286e7a=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x50e5da=_0x286e7a['MobileAdInGameHeader'],_0x3ec33a=_0x50e5da+_0x286e7a['MobileAdInGameHeader2'],_0x286e7a=_0x3ec33a+_0x286e7a['MobileAdInGameHeader3'],_0x4703e8=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4703e8);
_0x4703e8<=_0x50e5da?this['selectedOverlayName']='MobileAdInGameHeader':_0x4703e8<=_0x3ec33a?this['selectedOverlayName']='MobileAdInGameHeader2':_0x4703e8<=_0x286e7a&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x543d75){
var _0x5d94ed=setInterval(function(){
_0x543d75--;
0x0>_0x543d75&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x5d94ed));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x3079dc=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x313a88=_0x3079dc['MobileAdInGameFooter'],_0xa83425=_0x313a88+_0x3079dc['MobileAdInGameFooter2'],_0x3079dc=_0xa83425+_0x3079dc['MobileAdInGameFooter3'],_0x2da612=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2da612);
_0x2da612<=_0x313a88?this['selectedOverlayName']='MobileAdInGameFooter':_0x2da612<=_0xa83425?this['selectedOverlayName']='MobileAdInGameFooter2':_0x2da612<=_0x3079dc&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x5d64fd){
var _0x270ce3=setInterval(function(){
_0x5d64fd--;
0x0>_0x5d64fd&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x270ce3));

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
var _0x5df9a1=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x421323=_0x5df9a1['MobileAdInGameEnd'],_0x48777f=_0x421323+_0x5df9a1['MobileAdInGameEnd2'],_0x5df9a1=_0x48777f+_0x5df9a1['MobileAdInGameEnd3'],_0x472df2=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x472df2);
_0x472df2<=_0x421323?this['selectedOverlayName']='MobileAdInGameEnd':_0x472df2<=_0x48777f?this['selectedOverlayName']='MobileAdInGameEnd2':_0x472df2<=_0x5df9a1&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x1c864b){
var _0x58bac7=_0x1c864b,_0x16f518=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x58bac7+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x58bac7--;
0x0>_0x58bac7&&(clearInterval(_0x16f518),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x1c6a9d,_0x41168e){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x1c6a9d['document']?_0x41168e(_0x1c6a9d,!0x0):function(_0xd2ab40){
if(!_0xd2ab40['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x41168e(_0xd2ab40);

}:_0x41168e(_0x1c6a9d);

}('undefined'!=typeof window?window:this,function(_0x34d3ab,_0x142d32){
function _0xf81c56(_0x401715,_0x57c7d4){
_0x57c7d4=_0x57c7d4||_0x27ccaf;
var _0x34bed5=_0x57c7d4['createElement']('script');
_0x34bed5['text']=_0x401715;
_0x57c7d4['head']['appendChild'](_0x34bed5)['parentNode']['removeChild'](_0x34bed5);

}function _0x152ca8(_0x5f50bb){
var _0x53244f=!!_0x5f50bb&&'length'in _0x5f50bb&&_0x5f50bb['length'],_0x5995f9=_0x599c92['type'](_0x5f50bb);
return'function'!==_0x5995f9&&!_0x599c92['isWindow'](_0x5f50bb)&&('array'===_0x5995f9||0x0===_0x53244f||'number'==typeof _0x53244f&&0x0<_0x53244f&&_0x53244f-0x1 in _0x5f50bb);

}function _0x5310c6(_0x526701,_0x7d4e9f){
return _0x526701['nodeName']&&_0x526701['nodeName']['toLowerCase']()===_0x7d4e9f['toLowerCase']();

}function _0x3636aa(_0x213de0,_0x5a9595,_0x246996){
return _0x599c92['isFunction'](_0x5a9595)?_0x599c92['grep'](_0x213de0,function(_0x6e8184,_0x59badb){
return!!_0x5a9595['call'](_0x6e8184,_0x59badb,_0x6e8184)!==_0x246996;

}):_0x5a9595['nodeType']?_0x599c92['grep'](_0x213de0,function(_0x5e10aa){
return _0x5e10aa===_0x5a9595!==_0x246996;

}):'string'!=typeof _0x5a9595?_0x599c92['grep'](_0x213de0,function(_0x9e8f86){
return-0x1<_0x1aab31['call'](_0x5a9595,_0x9e8f86)!==_0x246996;

}):_0x2ef079['test'](_0x5a9595)?_0x599c92['filter'](_0x5a9595,_0x213de0,_0x246996):(_0x5a9595=_0x599c92['filter'](_0x5a9595,_0x213de0),_0x599c92['grep'](_0x213de0,function(_0x360c06){
return-0x1<_0x1aab31['call'](_0x5a9595,_0x360c06)!==_0x246996&&0x1===_0x360c06['nodeType'];

}));

}function _0x4774b3(_0x3ff226,_0x521fe5){
for(;
(_0x3ff226=_0x3ff226[_0x521fe5])&&0x1!==_0x3ff226['nodeType'];
);
return _0x3ff226;

}function _0x147a22(_0x4d6f2e){
return _0x4d6f2e;

}function _0x1557fd(_0x1b461e){
throw _0x1b461e;

}function _0x5df798(_0x3b8974,_0x56879b,_0x3b2ac2,_0x5a6bcd){
var _0x35ff25;
try{
_0x3b8974&&_0x599c92['isFunction'](_0x35ff25=_0x3b8974['promise'])?_0x35ff25['call'](_0x3b8974)['done'](_0x56879b)['fail'](_0x3b2ac2):_0x3b8974&&_0x599c92['isFunction'](_0x35ff25=_0x3b8974['then'])?_0x35ff25['call'](_0x3b8974,_0x56879b,_0x3b2ac2):_0x56879b['apply'](void 0x0,[_0x3b8974]['slice'](_0x5a6bcd));

}catch(_0x33b5c4){
_0x3b2ac2['apply'](void 0x0,[_0x33b5c4]);

}
}function _0x3e2ca2(){
_0x27ccaf['removeEventListener']('DOMContentLoaded',_0x3e2ca2);
_0x34d3ab['removeEventListener']('load',_0x3e2ca2);
_0x599c92['ready']();

}function _0x46094c(){
this['expando']=_0x599c92['expando']+_0x46094c['uid']++;

}function _0x24b45a(_0x1f7224,_0x34c296,_0x308a31){
var _0x4b08e9;
if(void 0x0===_0x308a31&&0x1===_0x1f7224['nodeType'])if(_0x4b08e9='data-'+_0x34c296['replace'](_0x132628,'-$&')['toLowerCase'](),_0x308a31=_0x1f7224['getAttribute'](_0x4b08e9),'string'==typeof _0x308a31){
try{
_0x308a31='true'===_0x308a31||'false'!==_0x308a31&&('null'===_0x308a31?null:_0x308a31===+_0x308a31+''?+_0x308a31:_0x3237b0['test'](_0x308a31)?JSON['parse'](_0x308a31):_0x308a31);

}catch(_0x44e5c2){

}_0x582bdc['set'](_0x1f7224,_0x34c296,_0x308a31);

}else _0x308a31=void 0x0;
return _0x308a31;

}function _0x346218(_0x53d999,_0x25c4b3,_0x17daf3,_0x2855c5){
var _0x46bd1f,_0x3db483=0x1,_0x4c852f=0x14,_0x47a9ca=_0x2855c5?function(){
return _0x2855c5['cur']();

}:function(){
return _0x599c92['css'](_0x53d999,_0x25c4b3,'');

},_0x56ef63=_0x47a9ca(),_0xa867fb=_0x17daf3&&_0x17daf3[0x3]||(_0x599c92['cssNumber'][_0x25c4b3]?'':'px'),_0x49dc1c=(_0x599c92['cssNumber'][_0x25c4b3]||'px'!==_0xa867fb&&+_0x56ef63)&&_0x36ef9d['exec'](_0x599c92['css'](_0x53d999,_0x25c4b3));
if(_0x49dc1c&&_0x49dc1c[0x3]!==_0xa867fb){
_0xa867fb=_0xa867fb||_0x49dc1c[0x3];
_0x17daf3=_0x17daf3||[];
_0x49dc1c=+_0x56ef63||0x1;
do _0x3db483=_0x3db483||'.5',_0x49dc1c/=_0x3db483,_0x599c92['style'](_0x53d999,_0x25c4b3,_0x49dc1c+_0xa867fb);
while(_0x3db483!==(_0x3db483=_0x47a9ca()/_0x56ef63)&&0x1!==_0x3db483&&--_0x4c852f);

}return _0x17daf3&&(_0x49dc1c=+_0x49dc1c||+_0x56ef63||0x0,_0x46bd1f=_0x17daf3[0x1]?_0x49dc1c+(_0x17daf3[0x1]+0x1)*_0x17daf3[0x2]:+_0x17daf3[0x2],_0x2855c5&&(_0x2855c5['unit']=_0xa867fb,_0x2855c5['start']=_0x49dc1c,_0x2855c5['end']=_0x46bd1f)),_0x46bd1f;

}function _0x41c109(_0x5c27dd,_0x44a946){
for(var _0x519435,_0x1bb12c,_0x220826=[],_0x2cf228=0x0,_0x1e765b=_0x5c27dd['length'];
_0x2cf228<_0x1e765b;
_0x2cf228++)if(_0x1bb12c=_0x5c27dd[_0x2cf228],_0x1bb12c['style'])if(_0x519435=_0x1bb12c['style']['display'],_0x44a946){
if('none'===_0x519435&&(_0x220826[_0x2cf228]=_0x517b88['get'](_0x1bb12c,'display')||null,_0x220826[_0x2cf228]||(_0x1bb12c['style']['display']='')),''===_0x1bb12c['style']['display']&&_0x49dede(_0x1bb12c)){
_0x519435=_0x220826;
var _0x2db5c2=_0x2cf228,_0x35c16b,_0x46a9cb=void 0x0;
_0x35c16b=_0x1bb12c['ownerDocument'];
var _0x414d76=_0x1bb12c['nodeName'];
_0x35c16b=(_0x1bb12c=_0x1d3ce6[_0x414d76])?_0x1bb12c:(_0x46a9cb=_0x35c16b['body']['appendChild'](_0x35c16b['createElement'](_0x414d76)),_0x1bb12c=_0x599c92['css'](_0x46a9cb,'display'),_0x46a9cb['parentNode']['removeChild'](_0x46a9cb),'none'===_0x1bb12c&&(_0x1bb12c='block'),_0x1d3ce6[_0x414d76]=_0x1bb12c,_0x1bb12c);
_0x519435[_0x2db5c2]=_0x35c16b;

}
}else'none'!==_0x519435&&(_0x220826[_0x2cf228]='none',_0x517b88['set'](_0x1bb12c,'display',_0x519435));
for(_0x2cf228=0x0;
_0x2cf228<_0x1e765b;
_0x2cf228++)null!=_0x220826[_0x2cf228]&&(_0x5c27dd[_0x2cf228]['style']['display']=_0x220826[_0x2cf228]);
return _0x5c27dd;

}function _0x3f0b03(_0x33679b,_0x9a6612){
var _0x49890f;
return _0x49890f='undefined'!=typeof _0x33679b['getElementsByTagName']?_0x33679b['getElementsByTagName'](_0x9a6612||'*'):'undefined'!=typeof _0x33679b['querySelectorAll']?_0x33679b['querySelectorAll'](_0x9a6612||'*'):[],void 0x0===_0x9a6612||_0x9a6612&&_0x5310c6(_0x33679b,_0x9a6612)?_0x599c92['merge']([_0x33679b],_0x49890f):_0x49890f;

}function _0x3b725b(_0x4f2d91,_0x111443){
for(var _0x348e1f=0x0,_0x3e36f5=_0x4f2d91['length'];
_0x348e1f<_0x3e36f5;
_0x348e1f++)_0x517b88['set'](_0x4f2d91[_0x348e1f],'globalEval',!_0x111443||_0x517b88['get'](_0x111443[_0x348e1f],'globalEval'));

}function _0x53a372(_0x553ccd,_0x4aaac7,_0x26812b,_0x285fc6,_0x376083){
for(var _0x166089,_0x58502e,_0x3497d0,_0x4f27a5,_0x5332df=_0x4aaac7['createDocumentFragment'](),_0x22ffc9=[],_0x3e271e=0x0,_0x1161ad=_0x553ccd['length'];
_0x3e271e<_0x1161ad;
_0x3e271e++)if(_0x166089=_0x553ccd[_0x3e271e],_0x166089||0x0===_0x166089)if('object'===_0x599c92['type'](_0x166089))_0x599c92['merge'](_0x22ffc9,_0x166089['nodeType']?[_0x166089]:_0x166089);
else if(_0x2267e5['test'](_0x166089)){
_0x58502e=_0x58502e||_0x5332df['appendChild'](_0x4aaac7['createElement']('div'));
_0x3497d0=(_0x4f18e7['exec'](_0x166089)||['',''])[0x1]['toLowerCase']();
_0x3497d0=_0x4885c8[_0x3497d0]||_0x4885c8['_default'];
_0x58502e['innerHTML']=_0x3497d0[0x1]+_0x599c92['htmlPrefilter'](_0x166089)+_0x3497d0[0x2];
for(_0x3497d0=_0x3497d0[0x0];
_0x3497d0--;
)_0x58502e=_0x58502e['lastChild'];
_0x599c92['merge'](_0x22ffc9,_0x58502e['childNodes']);
_0x58502e=_0x5332df['firstChild'];
_0x58502e['textContent']='';

}else _0x22ffc9['push'](_0x4aaac7['createTextNode'](_0x166089));
_0x5332df['textContent']='';
for(_0x3e271e=0x0;
_0x166089=_0x22ffc9[_0x3e271e++];
)if(_0x285fc6&&-0x1<_0x599c92['inArray'](_0x166089,_0x285fc6))_0x376083&&_0x376083['push'](_0x166089);
else if(_0x4f27a5=_0x599c92['contains'](_0x166089['ownerDocument'],_0x166089),_0x58502e=_0x3f0b03(_0x5332df['appendChild'](_0x166089),'script'),_0x4f27a5&&_0x3b725b(_0x58502e),_0x26812b)for(_0x3497d0=0x0;
_0x166089=_0x58502e[_0x3497d0++];
)_0x34371e['test'](_0x166089['type']||'')&&_0x26812b['push'](_0x166089);
return _0x5332df;

}function _0x127473(){
return!0x0;

}function _0x543ae9(){
return!0x1;

}function _0x2256f0(){
try{
return _0x27ccaf['activeElement'];

}catch(_0x2ae387){

}
}function _0x58cb26(_0x4dcef3,_0x65b704,_0x6bd981,_0x393b7e,_0x42892a,_0x2a64c1){
var _0x2b65cb,_0x4f117b;
if('object'==typeof _0x65b704){
'string'!=typeof _0x6bd981&&(_0x393b7e=_0x393b7e||_0x6bd981,_0x6bd981=void 0x0);
for(_0x4f117b in _0x65b704)_0x58cb26(_0x4dcef3,_0x4f117b,_0x6bd981,_0x393b7e,_0x65b704[_0x4f117b],_0x2a64c1);
return _0x4dcef3;

}if(null==_0x393b7e&&null==_0x42892a?(_0x42892a=_0x6bd981,_0x393b7e=_0x6bd981=void 0x0):null==_0x42892a&&('string'==typeof _0x6bd981?(_0x42892a=_0x393b7e,_0x393b7e=void 0x0):(_0x42892a=_0x393b7e,_0x393b7e=_0x6bd981,_0x6bd981=void 0x0)),!0x1===_0x42892a)_0x42892a=_0x543ae9;
else if(!_0x42892a)return _0x4dcef3;
return 0x1===_0x2a64c1&&(_0x2b65cb=_0x42892a,_0x42892a=function(_0x2a139a){
return _0x599c92()['off'](_0x2a139a),_0x2b65cb['apply'](this,arguments);

},_0x42892a['guid']=_0x2b65cb['guid']||(_0x2b65cb['guid']=_0x599c92['guid']++)),_0x4dcef3['each'](function(){
_0x599c92['event']['add'](this,_0x65b704,_0x42892a,_0x393b7e,_0x6bd981);

});

}function _0x4f4aac(_0x478c60,_0x34923c){
return _0x5310c6(_0x478c60,'table')&&_0x5310c6(0xb!==_0x34923c['nodeType']?_0x34923c:_0x34923c['firstChild'],'tr')?_0x599c92('>tbody',_0x478c60)[0x0]||_0x478c60:_0x478c60;

}function _0x49095b(_0x789d19){
return _0x789d19['type']=(null!==_0x789d19['getAttribute']('type'))+'/'+_0x789d19['type'],_0x789d19;

}function _0x4cbb75(_0x3a092f){
var _0x35c754=_0x110956['exec'](_0x3a092f['type']);
return _0x35c754?_0x3a092f['type']=_0x35c754[0x1]:_0x3a092f['removeAttribute']('type'),_0x3a092f;

}function _0xfeaebb(_0x19d00b,_0x5cd144){
var _0x448d4f,_0x2bf2ba,_0x80c277,_0xfbc32e,_0x1a5659,_0x27cb58;
if(0x1===_0x5cd144['nodeType']){
if(_0x517b88['hasData'](_0x19d00b)&&(_0x448d4f=_0x517b88['access'](_0x19d00b),_0x2bf2ba=_0x517b88['set'](_0x5cd144,_0x448d4f),_0x27cb58=_0x448d4f['events']))for(_0x80c277 in(delete _0x2bf2ba['handle'],_0x2bf2ba['events']={

},_0x27cb58)){
_0x448d4f=0x0;
for(_0x2bf2ba=_0x27cb58[_0x80c277]['length'];
_0x448d4f<_0x2bf2ba;
_0x448d4f++)_0x599c92['event']['add'](_0x5cd144,_0x80c277,_0x27cb58[_0x80c277][_0x448d4f]);

}_0x582bdc['hasData'](_0x19d00b)&&(_0xfbc32e=_0x582bdc['access'](_0x19d00b),_0x1a5659=_0x599c92['extend']({

},_0xfbc32e),_0x582bdc['set'](_0x5cd144,_0x1a5659));

}
}function _0x16096e(_0x155a4e,_0x3fa366,_0x27289f,_0x52f7ab){
_0x3fa366=_0x575978['apply']([],_0x3fa366);
var _0x396507,_0x173b57,_0xdcebf1,_0x5d2481,_0x3704b6=0x0,_0x327ead=_0x155a4e['length'],_0x52bf9d=_0x327ead-0x1,_0x533ef5=_0x3fa366[0x0],_0x10e92c=_0x599c92['isFunction'](_0x533ef5);
if(_0x10e92c||0x1<_0x327ead&&'string'==typeof _0x533ef5&&!_0x1a572f['checkClone']&&_0x3fe8d3['test'](_0x533ef5))return _0x155a4e['each'](function(_0x1d39b8){
var _0x5b3746=_0x155a4e['eq'](_0x1d39b8);
_0x10e92c&&(_0x3fa366[0x0]=_0x533ef5['call'](this,_0x1d39b8,_0x5b3746['html']()));
_0x16096e(_0x5b3746,_0x3fa366,_0x27289f,_0x52f7ab);

});
if(_0x327ead&&(_0x396507=_0x53a372(_0x3fa366,_0x155a4e[0x0]['ownerDocument'],!0x1,_0x155a4e,_0x52f7ab),_0x173b57=_0x396507['firstChild'],0x1===_0x396507['childNodes']['length']&&(_0x396507=_0x173b57),_0x173b57||_0x52f7ab)){
_0x173b57=_0x599c92['map'](_0x3f0b03(_0x396507,'script'),_0x49095b);
for(_0xdcebf1=_0x173b57['length'];
_0x3704b6<_0x327ead;
_0x3704b6++)_0x5d2481=_0x396507,_0x3704b6!==_0x52bf9d&&(_0x5d2481=_0x599c92['clone'](_0x5d2481,!0x0,!0x0),_0xdcebf1&&_0x599c92['merge'](_0x173b57,_0x3f0b03(_0x5d2481,'script'))),_0x27289f['call'](_0x155a4e[_0x3704b6],_0x5d2481,_0x3704b6);
if(_0xdcebf1){
_0x396507=_0x173b57[_0x173b57['length']-0x1]['ownerDocument'];
_0x599c92['map'](_0x173b57,_0x4cbb75);
for(_0x3704b6=0x0;
_0x3704b6<_0xdcebf1;
_0x3704b6++)_0x5d2481=_0x173b57[_0x3704b6],_0x34371e['test'](_0x5d2481['type']||'')&&!_0x517b88['access'](_0x5d2481,'globalEval')&&_0x599c92['contains'](_0x396507,_0x5d2481)&&(_0x5d2481['src']?_0x599c92['_evalUrl']&&_0x599c92['_evalUrl'](_0x5d2481['src']):_0xf81c56(_0x5d2481['textContent']['replace'](_0x450a81,''),_0x396507));

}
}return _0x155a4e;

}function _0x4f83b0(_0xc95d75,_0x46a98f,_0x3ed8e6){
for(var _0x23e6cd=_0x46a98f?_0x599c92['filter'](_0x46a98f,_0xc95d75):_0xc95d75,_0x34aa21=0x0;
null!=(_0x46a98f=_0x23e6cd[_0x34aa21]);
_0x34aa21++)_0x3ed8e6||0x1!==_0x46a98f['nodeType']||_0x599c92['cleanData'](_0x3f0b03(_0x46a98f)),_0x46a98f['parentNode']&&(_0x3ed8e6&&_0x599c92['contains'](_0x46a98f['ownerDocument'],_0x46a98f)&&_0x3b725b(_0x3f0b03(_0x46a98f,'script')),_0x46a98f['parentNode']['removeChild'](_0x46a98f));
return _0xc95d75;

}function _0x3bb92a(_0x2a3587,_0x38f147,_0x5153e8){
var _0x44d68f,_0x52ae6f,_0x58176f,_0x210fbe,_0x2a000a=_0x2a3587['style'];
return _0x5153e8=_0x5153e8||_0x2d7289(_0x2a3587),_0x5153e8&&(_0x210fbe=_0x5153e8['getPropertyValue'](_0x38f147)||_0x5153e8[_0x38f147],''!==_0x210fbe||_0x599c92['contains'](_0x2a3587['ownerDocument'],_0x2a3587)||(_0x210fbe=_0x599c92['style'](_0x2a3587,_0x38f147)),!_0x1a572f['pixelMarginRight']()&&_0x504a24['test'](_0x210fbe)&&_0x3b4d50['test'](_0x38f147)&&(_0x44d68f=_0x2a000a['width'],_0x52ae6f=_0x2a000a['minWidth'],_0x58176f=_0x2a000a['maxWidth'],_0x2a000a['minWidth']=_0x2a000a['maxWidth']=_0x2a000a['width']=_0x210fbe,_0x210fbe=_0x5153e8['width'],_0x2a000a['width']=_0x44d68f,_0x2a000a['minWidth']=_0x52ae6f,_0x2a000a['maxWidth']=_0x58176f)),void 0x0!==_0x210fbe?_0x210fbe+'':_0x210fbe;

}function _0x48db82(_0xf01eb1,_0x3a92e6){
return{
'get':function(){
return _0xf01eb1()?void delete this['get']:(this['get']=_0x3a92e6)['apply'](this,arguments);

}
};

}function _0x40f442(_0xf7128d){
var _0x27ee15=_0x599c92['cssProps'][_0xf7128d];
if(!_0x27ee15){
var _0x27ee15=_0x599c92['cssProps'],_0x6fbd54;
_0x4beb95:if(_0x6fbd54=_0xf7128d,!(_0x6fbd54 in _0x2fd798)){
for(var _0x2e8c8e=_0x6fbd54[0x0]['toUpperCase']()+_0x6fbd54['slice'](0x1),_0x3e1109=_0x8ecd01['length'];
_0x3e1109--;
)if(_0x6fbd54=_0x8ecd01[_0x3e1109]+_0x2e8c8e,_0x6fbd54 in _0x2fd798)break _0x4beb95;
_0x6fbd54=void 0x0;

}_0x27ee15=_0x27ee15[_0xf7128d]=_0x6fbd54||_0xf7128d;

}return _0x27ee15;

}function _0x5768cd(_0x7c9116,_0x24cd0f,_0x5ce668){
return(_0x7c9116=_0x36ef9d['exec'](_0x24cd0f))?Math['max'](0x0,_0x7c9116[0x2]-(_0x5ce668||0x0))+(_0x7c9116[0x3]||'px'):_0x24cd0f;

}function _0x421849(_0x1cf64f,_0x3cc6dd,_0xa81b3b,_0x38b07b,_0x34ae53){
var _0x3e1df2=0x0;
for(_0x3cc6dd=_0xa81b3b===(_0x38b07b?'border':'content')?0x4:'width'===_0x3cc6dd?0x1:0x0;
0x4>_0x3cc6dd;
_0x3cc6dd+=0x2)'margin'===_0xa81b3b&&(_0x3e1df2+=_0x599c92['css'](_0x1cf64f,_0xa81b3b+_0x151518[_0x3cc6dd],!0x0,_0x34ae53)),_0x38b07b?('content'===_0xa81b3b&&(_0x3e1df2-=_0x599c92['css'](_0x1cf64f,'padding'+_0x151518[_0x3cc6dd],!0x0,_0x34ae53)),'margin'!==_0xa81b3b&&(_0x3e1df2-=_0x599c92['css'](_0x1cf64f,'border'+_0x151518[_0x3cc6dd]+'Width',!0x0,_0x34ae53))):(_0x3e1df2+=_0x599c92['css'](_0x1cf64f,'padding'+_0x151518[_0x3cc6dd],!0x0,_0x34ae53),'padding'!==_0xa81b3b&&(_0x3e1df2+=_0x599c92['css'](_0x1cf64f,'border'+_0x151518[_0x3cc6dd]+'Width',!0x0,_0x34ae53)));
return _0x3e1df2;

}function _0x3d3e52(_0x2d3e28,_0x2e29ff,_0x182a16){
var _0x2d205f,_0x29ffde=_0x2d7289(_0x2d3e28),_0x2fe8a1=_0x3bb92a(_0x2d3e28,_0x2e29ff,_0x29ffde),_0x1b937e='border-box'===_0x599c92['css'](_0x2d3e28,'boxSizing',!0x1,_0x29ffde);
return _0x504a24['test'](_0x2fe8a1)?_0x2fe8a1:(_0x2d205f=_0x1b937e&&(_0x1a572f['boxSizingReliable']()||_0x2fe8a1===_0x2d3e28['style'][_0x2e29ff]),'auto'===_0x2fe8a1&&(_0x2fe8a1=_0x2d3e28['offset'+_0x2e29ff[0x0]['toUpperCase']()+_0x2e29ff['slice'](0x1)]),_0x2fe8a1=parseFloat(_0x2fe8a1)||0x0,_0x2fe8a1+_0x421849(_0x2d3e28,_0x2e29ff,_0x182a16||(_0x1b937e?'border':'content'),_0x2d205f,_0x29ffde)+'px');

}function _0x4e7505(_0x3dc104,_0x1b6ae0,_0x427b19,_0x2629d0,_0x501fda){
return new _0x4e7505['prototype']['init'](_0x3dc104,_0x1b6ae0,_0x427b19,_0x2629d0,_0x501fda);

}function _0x213dab(){
_0x36fdf6&&(!0x1===_0x27ccaf['hidden']&&_0x34d3ab['requestAnimationFrame']?_0x34d3ab['requestAnimationFrame'](_0x213dab):_0x34d3ab['setTimeout'](_0x213dab,_0x599c92['fx']['interval']),_0x599c92['fx']['tick']());

}function _0x20cab2(){
return _0x34d3ab['setTimeout'](function(){
_0x32432e=void 0x0;

}),_0x32432e=_0x599c92['now']();

}function _0x553b19(_0x3b4fdd,_0x290445){
var _0x14a3b0,_0x129eb5=0x0,_0x270ffd={
'height':_0x3b4fdd
};
for(_0x290445=_0x290445?0x1:0x0;
0x4>_0x129eb5;
_0x129eb5+=0x2-_0x290445)_0x14a3b0=_0x151518[_0x129eb5],_0x270ffd['margin'+_0x14a3b0]=_0x270ffd['padding'+_0x14a3b0]=_0x3b4fdd;
return _0x290445&&(_0x270ffd['opacity']=_0x270ffd['width']=_0x3b4fdd),_0x270ffd;

}function _0x581c1a(_0x24e982,_0x308a08,_0x3975bb){
for(var _0x18bcff,_0x4fa0d9=(_0x52ffa5['tweeners'][_0x308a08]||[])['concat'](_0x52ffa5['tweeners']['*']),_0x13756f=0x0,_0x1706c5=_0x4fa0d9['length'];
_0x13756f<_0x1706c5;
_0x13756f++)if(_0x18bcff=_0x4fa0d9[_0x13756f]['call'](_0x3975bb,_0x308a08,_0x24e982))return _0x18bcff;

}function _0x52ffa5(_0x33a06f,_0x416a03,_0x24cdec){
var _0x43b4ef,_0x382a35,_0x7e0d11=0x0,_0x363c21=_0x52ffa5['prefilters']['length'],_0xa52b17=_0x599c92['Deferred']()['always'](function(){
delete _0x573b69['elem'];

}),_0x573b69=function(){
if(_0x382a35)return!0x1;
for(var _0x2317ca=_0x32432e||_0x20cab2(),_0x2317ca=Math['max'](0x0,_0xfd1f6b['startTime']+_0xfd1f6b['duration']-_0x2317ca),_0x2e3e49=0x1-(_0x2317ca/_0xfd1f6b['duration']||0x0),_0x1b0d21=0x0,_0x133a13=_0xfd1f6b['tweens']['length'];
_0x1b0d21<_0x133a13;
_0x1b0d21++)_0xfd1f6b['tweens'][_0x1b0d21]['run'](_0x2e3e49);
return _0xa52b17['notifyWith'](_0x33a06f,[_0xfd1f6b,_0x2e3e49,_0x2317ca]),0x1>_0x2e3e49&&_0x133a13?_0x2317ca:(_0x133a13||_0xa52b17['notifyWith'](_0x33a06f,[_0xfd1f6b,0x1,0x0]),_0xa52b17['resolveWith'](_0x33a06f,[_0xfd1f6b]),!0x1);

},_0xfd1f6b=_0xa52b17['promise']({
'elem':_0x33a06f,'props':_0x599c92['extend']({

},_0x416a03),'opts':_0x599c92['extend'](!0x0,{
'specialEasing':{

},'easing':_0x599c92['easing']['_default']
},_0x24cdec),'originalProperties':_0x416a03,'originalOptions':_0x24cdec,'startTime':_0x32432e||_0x20cab2(),'duration':_0x24cdec['duration'],'tweens':[],'createTween':function(_0x340a38,_0x20be23){
var _0x1ec251=_0x599c92['Tween'](_0x33a06f,_0xfd1f6b['opts'],_0x340a38,_0x20be23,_0xfd1f6b['opts']['specialEasing'][_0x340a38]||_0xfd1f6b['opts']['easing']);
return _0xfd1f6b['tweens']['push'](_0x1ec251),_0x1ec251;

},'stop':function(_0x45f2e8){
var _0x9d8df1=0x0,_0x46717c=_0x45f2e8?_0xfd1f6b['tweens']['length']:0x0;
if(_0x382a35)return this;
for(_0x382a35=!0x0;
_0x9d8df1<_0x46717c;
_0x9d8df1++)_0xfd1f6b['tweens'][_0x9d8df1]['run'](0x1);
return _0x45f2e8?(_0xa52b17['notifyWith'](_0x33a06f,[_0xfd1f6b,0x1,0x0]),_0xa52b17['resolveWith'](_0x33a06f,[_0xfd1f6b,_0x45f2e8])):_0xa52b17['rejectWith'](_0x33a06f,[_0xfd1f6b,_0x45f2e8]),this;

}
});
_0x416a03=_0xfd1f6b['props'];
_0x24cdec=_0xfd1f6b['opts']['specialEasing'];
var _0x384bce,_0x504249,_0x56bd6c,_0x514700;
for(_0x43b4ef in _0x416a03)if(_0x384bce=_0x599c92['camelCase'](_0x43b4ef),_0x504249=_0x24cdec[_0x384bce],_0x56bd6c=_0x416a03[_0x43b4ef],Array['isArray'](_0x56bd6c)&&(_0x504249=_0x56bd6c[0x1],_0x56bd6c=_0x416a03[_0x43b4ef]=_0x56bd6c[0x0]),_0x43b4ef!==_0x384bce&&(_0x416a03[_0x384bce]=_0x56bd6c,delete _0x416a03[_0x43b4ef]),_0x514700=_0x599c92['cssHooks'][_0x384bce],_0x514700&&'expand'in _0x514700)for(_0x43b4ef in(_0x56bd6c=_0x514700['expand'](_0x56bd6c),delete _0x416a03[_0x384bce],_0x56bd6c))_0x43b4ef in _0x416a03||(_0x416a03[_0x43b4ef]=_0x56bd6c[_0x43b4ef],_0x24cdec[_0x43b4ef]=_0x504249);
else _0x24cdec[_0x384bce]=_0x504249;
for(;
_0x7e0d11<_0x363c21;
_0x7e0d11++)if(_0x43b4ef=_0x52ffa5['prefilters'][_0x7e0d11]['call'](_0xfd1f6b,_0x33a06f,_0x416a03,_0xfd1f6b['opts']))return _0x599c92['isFunction'](_0x43b4ef['stop'])&&(_0x599c92['_queueHooks'](_0xfd1f6b['elem'],_0xfd1f6b['opts']['queue'])['stop']=_0x599c92['proxy'](_0x43b4ef['stop'],_0x43b4ef)),_0x43b4ef;
return _0x599c92['map'](_0x416a03,_0x581c1a,_0xfd1f6b),_0x599c92['isFunction'](_0xfd1f6b['opts']['start'])&&_0xfd1f6b['opts']['start']['call'](_0x33a06f,_0xfd1f6b),_0xfd1f6b['progress'](_0xfd1f6b['opts']['progress'])['done'](_0xfd1f6b['opts']['done'],_0xfd1f6b['opts']['complete'])['fail'](_0xfd1f6b['opts']['fail'])['always'](_0xfd1f6b['opts']['always']),_0x599c92['fx']['timer'](_0x599c92['extend'](_0x573b69,{
'elem':_0x33a06f,'anim':_0xfd1f6b,'queue':_0xfd1f6b['opts']['queue']
})),_0xfd1f6b;

}function _0x26d68e(_0x1ad6d6){
return(_0x1ad6d6['match'](_0x60894f)||[])['join']('\x20');

}function _0xf9836d(_0x269a0f){
return _0x269a0f['getAttribute']&&_0x269a0f['getAttribute']('class')||'';

}function _0xfb5c2d(_0x3927bb,_0x25697c,_0xc8f2f2,_0x2e59f4){
var _0x3e80e4;
if(Array['isArray'](_0x25697c))_0x599c92['each'](_0x25697c,function(_0x3afb29,_0x47bebd){
_0xc8f2f2||_0x5160c8['test'](_0x3927bb)?_0x2e59f4(_0x3927bb,_0x47bebd):_0xfb5c2d(_0x3927bb+'['+('object'==typeof _0x47bebd&&null!=_0x47bebd?_0x3afb29:'')+']',_0x47bebd,_0xc8f2f2,_0x2e59f4);

});
else if(_0xc8f2f2||'object'!==_0x599c92['type'](_0x25697c))_0x2e59f4(_0x3927bb,_0x25697c);
else for(_0x3e80e4 in _0x25697c)_0xfb5c2d(_0x3927bb+'['+_0x3e80e4+']',_0x25697c[_0x3e80e4],_0xc8f2f2,_0x2e59f4);

}function _0xe8d093(_0x36d42b){
return function(_0xa92874,_0x5b027d){
'string'!=typeof _0xa92874&&(_0x5b027d=_0xa92874,_0xa92874='*');
var _0x298984,_0x228623=0x0,_0x3b3039=_0xa92874['toLowerCase']()['match'](_0x60894f)||[];
if(_0x599c92['isFunction'](_0x5b027d))for(;
_0x298984=_0x3b3039[_0x228623++];
)'+'===_0x298984[0x0]?(_0x298984=_0x298984['slice'](0x1)||'*',(_0x36d42b[_0x298984]=_0x36d42b[_0x298984]||[])['unshift'](_0x5b027d)):(_0x36d42b[_0x298984]=_0x36d42b[_0x298984]||[])['push'](_0x5b027d);

};

}function _0x385904(_0x233f34,_0x266505,_0x3d83a6,_0x145087){
function _0x2cb79d(_0x3e0de2){
var _0x183be8;
return _0x48e5d0[_0x3e0de2]=!0x0,_0x599c92['each'](_0x233f34[_0x3e0de2]||[],function(_0x1dad88,_0x146042){
var _0x5f3765=_0x146042(_0x266505,_0x3d83a6,_0x145087);
return'string'!=typeof _0x5f3765||_0x2c9947||_0x48e5d0[_0x5f3765]?_0x2c9947?!(_0x183be8=_0x5f3765):void 0x0:(_0x266505['dataTypes']['unshift'](_0x5f3765),_0x2cb79d(_0x5f3765),!0x1);

}),_0x183be8;

}var _0x48e5d0={

},_0x2c9947=_0x233f34===_0x467471;
return _0x2cb79d(_0x266505['dataTypes'][0x0])||!_0x48e5d0['*']&&_0x2cb79d('*');

}function _0x162dec(_0x1eb866,_0x2ba5c8){
var _0x27f97c,_0x52e084,_0x228077=_0x599c92['ajaxSettings']['flatOptions']||{

};
for(_0x27f97c in _0x2ba5c8)void 0x0!==_0x2ba5c8[_0x27f97c]&&((_0x228077[_0x27f97c]?_0x1eb866:_0x52e084||(_0x52e084={

}))[_0x27f97c]=_0x2ba5c8[_0x27f97c]);
return _0x52e084&&_0x599c92['extend'](!0x0,_0x1eb866,_0x52e084),_0x1eb866;

}var _0x56733f=[],_0x27ccaf=_0x34d3ab['document'],_0xddd88f=Object['getPrototypeOf'],_0x429ff0=_0x56733f['slice'],_0x575978=_0x56733f['concat'],_0x49916c=_0x56733f['push'],_0x1aab31=_0x56733f['indexOf'],_0x30fabf={

},_0x1b73a4=_0x30fabf['toString'],_0x50e7f9=_0x30fabf['hasOwnProperty'],_0x4d9077=_0x50e7f9['toString'],_0x39f4c0=_0x4d9077['call'](Object),_0x1a572f={

},_0x599c92=function(_0x312ee0,_0x4c1dd7){
return new _0x599c92['fn']['init'](_0x312ee0,_0x4c1dd7);

},_0x36aa5f=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x3e253a=/^-ms-/,_0x49c846=/-([a-z])/g,_0x51faf9=function(_0x12290d,_0x7884d1){
return _0x7884d1['toUpperCase']();

};
_0x599c92['fn']=_0x599c92['prototype']={
'jquery':'3.2.1','constructor':_0x599c92,'length':0x0,'toArray':function(){
return _0x429ff0['call'](this);

},'get':function(_0x403f6e){
return null==_0x403f6e?_0x429ff0['call'](this):0x0>_0x403f6e?this[_0x403f6e+this['length']]:this[_0x403f6e];

},'pushStack':function(_0x5557c6){
_0x5557c6=_0x599c92['merge'](this['constructor'](),_0x5557c6);
return _0x5557c6['prevObject']=this,_0x5557c6;

},'each':function(_0x523950){
return _0x599c92['each'](this,_0x523950);

},'map':function(_0x37ebdc){
return this['pushStack'](_0x599c92['map'](this,function(_0x443eab,_0x756066){
return _0x37ebdc['call'](_0x443eab,_0x756066,_0x443eab);

}));

},'slice':function(){
return this['pushStack'](_0x429ff0['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x5d5476){
var _0x28e554=this['length'];
_0x5d5476=+_0x5d5476+(0x0>_0x5d5476?_0x28e554:0x0);
return this['pushStack'](0x0<=_0x5d5476&&_0x5d5476<_0x28e554?[this[_0x5d5476]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x49916c,'sort':_0x56733f['sort'],'splice':_0x56733f['splice']
};
_0x599c92['extend']=_0x599c92['fn']['extend']=function(){
var _0x87213c,_0xc11ff3,_0x210240,_0x6d46d,_0x5c7a9b,_0x204017,_0x24d672=arguments[0x0]||{

},_0x1597fe=0x1,_0x3965a0=arguments['length'],_0x25aeca=!0x1;
'boolean'==typeof _0x24d672&&(_0x25aeca=_0x24d672,_0x24d672=arguments[_0x1597fe]||{

},_0x1597fe++);
'object'==typeof _0x24d672||_0x599c92['isFunction'](_0x24d672)||(_0x24d672={

});
for(_0x1597fe===_0x3965a0&&(_0x24d672=this,_0x1597fe--);
_0x1597fe<_0x3965a0;
_0x1597fe++)if(null!=(_0x87213c=arguments[_0x1597fe]))for(_0xc11ff3 in _0x87213c)_0x210240=_0x24d672[_0xc11ff3],_0x6d46d=_0x87213c[_0xc11ff3],_0x24d672!==_0x6d46d&&(_0x25aeca&&_0x6d46d&&(_0x599c92['isPlainObject'](_0x6d46d)||(_0x5c7a9b=Array['isArray'](_0x6d46d)))?(_0x5c7a9b?(_0x5c7a9b=!0x1,_0x204017=_0x210240&&Array['isArray'](_0x210240)?_0x210240:[]):_0x204017=_0x210240&&_0x599c92['isPlainObject'](_0x210240)?_0x210240:{

},_0x24d672[_0xc11ff3]=_0x599c92['extend'](_0x25aeca,_0x204017,_0x6d46d)):void 0x0!==_0x6d46d&&(_0x24d672[_0xc11ff3]=_0x6d46d));
return _0x24d672;

};
_0x599c92['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x1f8034){
throw Error(_0x1f8034);

},'noop':function(){

},'isFunction':function(_0x49a06f){
return'function'===_0x599c92['type'](_0x49a06f);

},'isWindow':function(_0x2ef073){
return null!=_0x2ef073&&_0x2ef073===_0x2ef073['window'];

},'isNumeric':function(_0xe242c9){
var _0x4f6cc4=_0x599c92['type'](_0xe242c9);
return('number'===_0x4f6cc4||'string'===_0x4f6cc4)&&!isNaN(_0xe242c9-parseFloat(_0xe242c9));

},'isPlainObject':function(_0x53f5e1){
var _0x23d8b0,_0x10deb0;
return!(!_0x53f5e1||'[object\x20Object]'!==_0x1b73a4['call'](_0x53f5e1))&&(!(_0x23d8b0=_0xddd88f(_0x53f5e1))||(_0x10deb0=_0x50e7f9['call'](_0x23d8b0,'constructor')&&_0x23d8b0['constructor'],'function'==typeof _0x10deb0&&_0x4d9077['call'](_0x10deb0)===_0x39f4c0));

},'isEmptyObject':function(_0x3122c9){
for(var _0x52e236 in _0x3122c9)return!0x1;
return!0x0;

},'type':function(_0x52fef0){
return null==_0x52fef0?_0x52fef0+'':'object'==typeof _0x52fef0||'function'==typeof _0x52fef0?_0x30fabf[_0x1b73a4['call'](_0x52fef0)]||'object':typeof _0x52fef0;

},'globalEval':function(_0x55827e){
_0xf81c56(_0x55827e);

},'camelCase':function(_0x9eb6bc){
return _0x9eb6bc['replace'](_0x3e253a,'ms-')['replace'](_0x49c846,_0x51faf9);

},'each':function(_0x21de18,_0x4d6b41){
var _0x3fd84e,_0x4c6075=0x0;
if(_0x152ca8(_0x21de18))for(_0x3fd84e=_0x21de18['length'];
_0x4c6075<_0x3fd84e&&!0x1!==_0x4d6b41['call'](_0x21de18[_0x4c6075],_0x4c6075,_0x21de18[_0x4c6075]);
_0x4c6075++);
else for(_0x4c6075 in _0x21de18)if(!0x1===_0x4d6b41['call'](_0x21de18[_0x4c6075],_0x4c6075,_0x21de18[_0x4c6075]))break;
return _0x21de18;

},'trim':function(_0x3950ed){
return null==_0x3950ed?'':(_0x3950ed+'')['replace'](_0x36aa5f,'');

},'makeArray':function(_0x1cf43f,_0x21860a){
var _0x38df9a=_0x21860a||[];
return null!=_0x1cf43f&&(_0x152ca8(Object(_0x1cf43f))?_0x599c92['merge'](_0x38df9a,'string'==typeof _0x1cf43f?[_0x1cf43f]:_0x1cf43f):_0x49916c['call'](_0x38df9a,_0x1cf43f)),_0x38df9a;

},'inArray':function(_0x26df8f,_0x43d4d0,_0x13abc0){
return null==_0x43d4d0?-0x1:_0x1aab31['call'](_0x43d4d0,_0x26df8f,_0x13abc0);

},'merge':function(_0x2a57ef,_0x1f5410){
for(var _0x10f5a8=+_0x1f5410['length'],_0x2d91df=0x0,_0x145a71=_0x2a57ef['length'];
_0x2d91df<_0x10f5a8;
_0x2d91df++)_0x2a57ef[_0x145a71++]=_0x1f5410[_0x2d91df];
return _0x2a57ef['length']=_0x145a71,_0x2a57ef;

},'grep':function(_0x4cd88b,_0x26c1b6,_0x2d422c){
for(var _0x4ba9b9=[],_0x46aabd=0x0,_0x1cb880=_0x4cd88b['length'],_0x552c94=!_0x2d422c;
_0x46aabd<_0x1cb880;
_0x46aabd++)_0x2d422c=!_0x26c1b6(_0x4cd88b[_0x46aabd],_0x46aabd),_0x2d422c!==_0x552c94&&_0x4ba9b9['push'](_0x4cd88b[_0x46aabd]);
return _0x4ba9b9;

},'map':function(_0x5765ea,_0x3ed050,_0x256c7a){
var _0x3d3aaf,_0x6bb2c2,_0x3a1ad9=0x0,_0x4a2e23=[];
if(_0x152ca8(_0x5765ea))for(_0x3d3aaf=_0x5765ea['length'];
_0x3a1ad9<_0x3d3aaf;
_0x3a1ad9++)_0x6bb2c2=_0x3ed050(_0x5765ea[_0x3a1ad9],_0x3a1ad9,_0x256c7a),null!=_0x6bb2c2&&_0x4a2e23['push'](_0x6bb2c2);
else for(_0x3a1ad9 in _0x5765ea)_0x6bb2c2=_0x3ed050(_0x5765ea[_0x3a1ad9],_0x3a1ad9,_0x256c7a),null!=_0x6bb2c2&&_0x4a2e23['push'](_0x6bb2c2);
return _0x575978['apply']([],_0x4a2e23);

},'guid':0x1,'proxy':function(_0x4401e9,_0x519591){
var _0x2caed9,_0x2f35a7,_0xd2f3c0;
if('string'==typeof _0x519591&&(_0x2caed9=_0x4401e9[_0x519591],_0x519591=_0x4401e9,_0x4401e9=_0x2caed9),_0x599c92['isFunction'](_0x4401e9))return _0x2f35a7=_0x429ff0['call'](arguments,0x2),_0xd2f3c0=function(){
return _0x4401e9['apply'](_0x519591||this,_0x2f35a7['concat'](_0x429ff0['call'](arguments)));

},_0xd2f3c0['guid']=_0x4401e9['guid']=_0x4401e9['guid']||_0x599c92['guid']++,_0xd2f3c0;

},'now':Date['now'],'support':_0x1a572f
});
'function'==typeof Symbol&&(_0x599c92['fn'][Symbol['iterator']]=_0x56733f[Symbol['iterator']]);
_0x599c92['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0xe33d2b,_0x49b7eb){
_0x30fabf['[object\x20'+_0x49b7eb+']']=_0x49b7eb['toLowerCase']();

});
var _0x1795b5,_0xd46bc2=_0x34d3ab,_0xe5f0a5=function(_0x5f2931,_0x4bd024,_0x23d7f4,_0x2b22d5){
var _0x118d63,_0x38f54e,_0x54b412,_0x4100d9,_0x480e8c,_0xb2586b=_0x4bd024&&_0x4bd024['ownerDocument'],_0x251969=_0x4bd024?_0x4bd024['nodeType']:0x9;
if(_0x23d7f4=_0x23d7f4||[],'string'!=typeof _0x5f2931||!_0x5f2931||0x1!==_0x251969&&0x9!==_0x251969&&0xb!==_0x251969)return _0x23d7f4;
if(!_0x2b22d5&&((_0x4bd024?_0x4bd024['ownerDocument']||_0x4bd024:_0x3c006d)!==_0xd431a2&&_0x5ae77b(_0x4bd024),_0x4bd024=_0x4bd024||_0xd431a2,_0x1722b8)){
if(0xb!==_0x251969&&(_0x4100d9=_0x3e92b5['exec'](_0x5f2931)))if(_0x118d63=_0x4100d9[0x1])if(0x9===_0x251969){
if(!(_0x38f54e=_0x4bd024['getElementById'](_0x118d63)))return _0x23d7f4;
if(_0x38f54e['id']===_0x118d63)return _0x23d7f4['push'](_0x38f54e),_0x23d7f4;

}else{
if(_0xb2586b&&(_0x38f54e=_0xb2586b['getElementById'](_0x118d63))&&_0x3b21cf(_0x4bd024,_0x38f54e)&&_0x38f54e['id']===_0x118d63)return _0x23d7f4['push'](_0x38f54e),_0x23d7f4;

}else{
if(_0x4100d9[0x2])return _0x4b5993['apply'](_0x23d7f4,_0x4bd024['getElementsByTagName'](_0x5f2931)),_0x23d7f4;
if((_0x118d63=_0x4100d9[0x3])&&_0x4e6485['getElementsByClassName']&&_0x4bd024['getElementsByClassName'])return _0x4b5993['apply'](_0x23d7f4,_0x4bd024['getElementsByClassName'](_0x118d63)),_0x23d7f4;

}if(_0x4e6485['qsa']&&!_0x79436[_0x5f2931+'\x20']&&(!_0x5f3137||!_0x5f3137['test'](_0x5f2931))){
if(0x1!==_0x251969)_0xb2586b=_0x4bd024,_0x480e8c=_0x5f2931;
else if('object'!==_0x4bd024['nodeName']['toLowerCase']()){
(_0x54b412=_0x4bd024['getAttribute']('id'))?_0x54b412=_0x54b412['replace'](_0xfa1260,_0xe6afd7):_0x4bd024['setAttribute']('id',_0x54b412=_0x2d10fa);
_0x38f54e=_0x40b60a(_0x5f2931);
for(_0x118d63=_0x38f54e['length'];
_0x118d63--;
)_0x38f54e[_0x118d63]='#'+_0x54b412+'\x20'+_0x4963b0(_0x38f54e[_0x118d63]);
_0x480e8c=_0x38f54e['join'](',');
_0xb2586b=_0x1db7ce['test'](_0x5f2931)&&_0x199362(_0x4bd024['parentNode'])||_0x4bd024;

}if(_0x480e8c)try{
return _0x4b5993['apply'](_0x23d7f4,_0xb2586b['querySelectorAll'](_0x480e8c)),_0x23d7f4;

}catch(_0x3467ae){

}finally{
_0x54b412===_0x2d10fa&&_0x4bd024['removeAttribute']('id');

}
}
}return _0x246cf8(_0x5f2931['replace'](_0x517fe7,'$1'),_0x4bd024,_0x23d7f4,_0x2b22d5);

},_0x4754a8=function(){
function _0x1bdb8a(_0x145abc,_0x585f0d){
return _0x44d6ae['push'](_0x145abc+'\x20')>_0x37a8f1['cacheLength']&&delete _0x1bdb8a[_0x44d6ae['shift']()],_0x1bdb8a[_0x145abc+'\x20']=_0x585f0d;

}var _0x44d6ae=[];
return _0x1bdb8a;

},_0x111724=function(_0x247154){
return _0x247154[_0x2d10fa]=!0x0,_0x247154;

},_0x45a3e8=function(_0xebe4f9){
var _0x1d4aea=_0xd431a2['createElement']('fieldset');
try{
return!!_0xebe4f9(_0x1d4aea);

}catch(_0x3115b2){
return!0x1;

}finally{
_0x1d4aea['parentNode']&&_0x1d4aea['parentNode']['removeChild'](_0x1d4aea);

}
},_0x278c6e=function(_0x31132f,_0x2e9919){
for(var _0x1f895c=_0x31132f['split']('|'),_0x328f49=_0x1f895c['length'];
_0x328f49--;
)_0x37a8f1['attrHandle'][_0x1f895c[_0x328f49]]=_0x2e9919;

},_0x378244=function(_0x4dffa4,_0xb768f6){
var _0x3fed09=_0xb768f6&&_0x4dffa4,_0x578d15=_0x3fed09&&0x1===_0x4dffa4['nodeType']&&0x1===_0xb768f6['nodeType']&&_0x4dffa4['sourceIndex']-_0xb768f6['sourceIndex'];
if(_0x578d15)return _0x578d15;
if(_0x3fed09)for(;
_0x3fed09=_0x3fed09['nextSibling'];
)if(_0x3fed09===_0xb768f6)return-0x1;
return _0x4dffa4?0x1:-0x1;

},_0x46b862=function(_0x6130f6){
return function(_0x56b016){
return'input'===_0x56b016['nodeName']['toLowerCase']()&&_0x56b016['type']===_0x6130f6;

};

},_0x225997=function(_0x21f735){
return function(_0x1754b2){
var _0x68763e=_0x1754b2['nodeName']['toLowerCase']();
return('input'===_0x68763e||'button'===_0x68763e)&&_0x1754b2['type']===_0x21f735;

};

},_0x581d44=function(_0x189a04){
return function(_0x385f22){
return'form'in _0x385f22?_0x385f22['parentNode']&&!0x1===_0x385f22['disabled']?'label'in _0x385f22?'label'in _0x385f22['parentNode']?_0x385f22['parentNode']['disabled']===_0x189a04:_0x385f22['disabled']===_0x189a04:_0x385f22['isDisabled']===_0x189a04||_0x385f22['isDisabled']!==!_0x189a04&&_0xf7e821(_0x385f22)===_0x189a04:_0x385f22['disabled']===_0x189a04:'label'in _0x385f22&&_0x385f22['disabled']===_0x189a04;

};

},_0x48450c=function(_0x1ba5fd){
return _0x111724(function(_0x4a9ab7){
return _0x4a9ab7=+_0x4a9ab7,_0x111724(function(_0x24dedd,_0x432206){
for(var _0x44a3a4,_0x589ddd=_0x1ba5fd([],_0x24dedd['length'],_0x4a9ab7),_0x4b7a2f=_0x589ddd['length'];
_0x4b7a2f--;
)_0x24dedd[_0x44a3a4=_0x589ddd[_0x4b7a2f]]&&(_0x24dedd[_0x44a3a4]=!(_0x432206[_0x44a3a4]=_0x24dedd[_0x44a3a4]));

});

});

},_0x199362=function(_0x285603){
return _0x285603&&'undefined'!=typeof _0x285603['getElementsByTagName']&&_0x285603;

},_0x374a36=function(){

},_0x4963b0=function(_0xf14c29){
for(var _0x386346=0x0,_0x5f4a24=_0xf14c29['length'],_0x3a67d4='';
_0x386346<_0x5f4a24;
_0x386346++)_0x3a67d4+=_0xf14c29[_0x386346]['value'];
return _0x3a67d4;

},_0x1dd848=function(_0x375f6b,_0x45ca7a,_0x3e6d56){
var _0x32f8a2=_0x45ca7a['dir'],_0x23e734=_0x45ca7a['next'],_0x3c868a=_0x23e734||_0x32f8a2,_0x41171c=_0x3e6d56&&'parentNode'===_0x3c868a,_0xc29010=_0x16ab20++;
return _0x45ca7a['first']?function(_0x4f13fb,_0x2b8a02,_0x20925f){
for(;
_0x4f13fb=_0x4f13fb[_0x32f8a2];
)if(0x1===_0x4f13fb['nodeType']||_0x41171c)return _0x375f6b(_0x4f13fb,_0x2b8a02,_0x20925f);
return!0x1;

}:function(_0x2f35c8,_0x2d96cb,_0x30ffdd){
var _0x2c5699,_0x3efc8b,_0x2efd7a,_0x313633=[_0x1622fb,_0xc29010];
if(_0x30ffdd)for(;
_0x2f35c8=_0x2f35c8[_0x32f8a2];
){
if((0x1===_0x2f35c8['nodeType']||_0x41171c)&&_0x375f6b(_0x2f35c8,_0x2d96cb,_0x30ffdd))return!0x0;

}else for(;
_0x2f35c8=_0x2f35c8[_0x32f8a2];
)if(0x1===_0x2f35c8['nodeType']||_0x41171c)if(_0x2efd7a=_0x2f35c8[_0x2d10fa]||(_0x2f35c8[_0x2d10fa]={

}),_0x3efc8b=_0x2efd7a[_0x2f35c8['uniqueID']]||(_0x2efd7a[_0x2f35c8['uniqueID']]={

}),_0x23e734&&_0x23e734===_0x2f35c8['nodeName']['toLowerCase']())_0x2f35c8=_0x2f35c8[_0x32f8a2]||_0x2f35c8;
else{
if((_0x2c5699=_0x3efc8b[_0x3c868a])&&_0x2c5699[0x0]===_0x1622fb&&_0x2c5699[0x1]===_0xc29010)return _0x313633[0x2]=_0x2c5699[0x2];
if(_0x3efc8b[_0x3c868a]=_0x313633,_0x313633[0x2]=_0x375f6b(_0x2f35c8,_0x2d96cb,_0x30ffdd))return!0x0;

}return!0x1;

};

},_0x45472a=function(_0x519c67){
return 0x1<_0x519c67['length']?function(_0x5e7062,_0x53b252,_0x1ea6e7){
for(var _0x527594=_0x519c67['length'];
_0x527594--;
)if(!_0x519c67[_0x527594](_0x5e7062,_0x53b252,_0x1ea6e7))return!0x1;
return!0x0;

}:_0x519c67[0x0];

},_0x398207=function(_0x387a13,_0x1f33a3,_0x3e4584,_0x2ae7ef,_0x29715a){
for(var _0x22ed17,_0x5d5382=[],_0x554e83=0x0,_0x460277=_0x387a13['length'],_0x4f6ea8=null!=_0x1f33a3;
_0x554e83<_0x460277;
_0x554e83++)(_0x22ed17=_0x387a13[_0x554e83])&&(_0x3e4584&&!_0x3e4584(_0x22ed17,_0x2ae7ef,_0x29715a)||(_0x5d5382['push'](_0x22ed17),_0x4f6ea8&&_0x1f33a3['push'](_0x554e83)));
return _0x5d5382;

},_0x4bcc4a=function(_0xc7b620,_0x5aeb73,_0x5abde2,_0xeb0315,_0x1c570d,_0x2fff60){
return _0xeb0315&&!_0xeb0315[_0x2d10fa]&&(_0xeb0315=_0x4bcc4a(_0xeb0315)),_0x1c570d&&!_0x1c570d[_0x2d10fa]&&(_0x1c570d=_0x4bcc4a(_0x1c570d,_0x2fff60)),_0x111724(function(_0x7dc465,_0x517a4f,_0x59586f,_0x3c3521){
var _0x4e9f57,_0x170034,_0x5924=[],_0x391fa2=[],_0x146308=_0x517a4f['length'],_0x4ce596;
if(!(_0x4ce596=_0x7dc465)){
_0x4ce596=_0x5aeb73||'*';
for(var _0x554d74=_0x59586f['nodeType']?[_0x59586f]:_0x59586f,_0x202e6e=[],_0x4eeb32=0x0,_0x2cf731=_0x554d74['length'];
_0x4eeb32<_0x2cf731;
_0x4eeb32++)_0xe5f0a5(_0x4ce596,_0x554d74[_0x4eeb32],_0x202e6e);
_0x4ce596=_0x202e6e;

}_0x4ce596=!_0xc7b620||!_0x7dc465&&_0x5aeb73?_0x4ce596:_0x398207(_0x4ce596,_0x5924,_0xc7b620,_0x59586f,_0x3c3521);
_0x554d74=_0x5abde2?_0x1c570d||(_0x7dc465?_0xc7b620:_0x146308||_0xeb0315)?[]:_0x517a4f:_0x4ce596;
if(_0x5abde2&&_0x5abde2(_0x4ce596,_0x554d74,_0x59586f,_0x3c3521),_0xeb0315){
_0x4e9f57=_0x398207(_0x554d74,_0x391fa2);
_0xeb0315(_0x4e9f57,[],_0x59586f,_0x3c3521);
for(_0x59586f=_0x4e9f57['length'];
_0x59586f--;
)(_0x170034=_0x4e9f57[_0x59586f])&&(_0x554d74[_0x391fa2[_0x59586f]]=!(_0x4ce596[_0x391fa2[_0x59586f]]=_0x170034));

}if(_0x7dc465){
if(_0x1c570d||_0xc7b620){
if(_0x1c570d){
_0x4e9f57=[];
for(_0x59586f=_0x554d74['length'];
_0x59586f--;
)(_0x170034=_0x554d74[_0x59586f])&&_0x4e9f57['push'](_0x4ce596[_0x59586f]=_0x170034);
_0x1c570d(null,_0x554d74=[],_0x4e9f57,_0x3c3521);

}for(_0x59586f=_0x554d74['length'];
_0x59586f--;
)(_0x170034=_0x554d74[_0x59586f])&&-0x1<(_0x4e9f57=_0x1c570d?_0x2d931e(_0x7dc465,_0x170034):_0x5924[_0x59586f])&&(_0x7dc465[_0x4e9f57]=!(_0x517a4f[_0x4e9f57]=_0x170034));

}
}else _0x554d74=_0x398207(_0x554d74===_0x517a4f?_0x554d74['splice'](_0x146308,_0x554d74['length']):_0x554d74),_0x1c570d?_0x1c570d(null,_0x517a4f,_0x554d74,_0x3c3521):_0x4b5993['apply'](_0x517a4f,_0x554d74);

});

},_0x59a142=function(_0x4d02b1){
var _0x5362d5,_0xd641ba,_0x45fe32,_0x3dbc9d=_0x4d02b1['length'],_0xc4914a=_0x37a8f1['relative'][_0x4d02b1[0x0]['type']];
_0xd641ba=_0xc4914a||_0x37a8f1['relative']['\x20'];
for(var _0xd78ae5=_0xc4914a?0x1:0x0,_0x2c7afb=_0x1dd848(function(_0x564524){
return _0x564524===_0x5362d5;

},_0xd641ba,!0x0),_0x3937a0=_0x1dd848(function(_0x1f1d68){
return-0x1<_0x2d931e(_0x5362d5,_0x1f1d68);

},_0xd641ba,!0x0),_0x3e12ae=[function(_0x45ba8a,_0x363ecf,_0x497443){
_0x45ba8a=!_0xc4914a&&(_0x497443||_0x363ecf!==_0x581ded)||((_0x5362d5=_0x363ecf)['nodeType']?_0x2c7afb(_0x45ba8a,_0x363ecf,_0x497443):_0x3937a0(_0x45ba8a,_0x363ecf,_0x497443));
return _0x5362d5=null,_0x45ba8a;

}];
_0xd78ae5<_0x3dbc9d;
_0xd78ae5++)if(_0xd641ba=_0x37a8f1['relative'][_0x4d02b1[_0xd78ae5]['type']])_0x3e12ae=[_0x1dd848(_0x45472a(_0x3e12ae),_0xd641ba)];
else{
if(_0xd641ba=_0x37a8f1['filter'][_0x4d02b1[_0xd78ae5]['type']]['apply'](null,_0x4d02b1[_0xd78ae5]['matches']),_0xd641ba[_0x2d10fa]){
for(_0x45fe32=++_0xd78ae5;
_0x45fe32<_0x3dbc9d&&!_0x37a8f1['relative'][_0x4d02b1[_0x45fe32]['type']];
_0x45fe32++);
return _0x4bcc4a(0x1<_0xd78ae5&&_0x45472a(_0x3e12ae),0x1<_0xd78ae5&&_0x4963b0(_0x4d02b1['slice'](0x0,_0xd78ae5-0x1)['concat']({
'value':'\x20'===_0x4d02b1[_0xd78ae5-0x2]['type']?'*':''
}))['replace'](_0x517fe7,'$1'),_0xd641ba,_0xd78ae5<_0x45fe32&&_0x59a142(_0x4d02b1['slice'](_0xd78ae5,_0x45fe32)),_0x45fe32<_0x3dbc9d&&_0x59a142(_0x4d02b1=_0x4d02b1['slice'](_0x45fe32)),_0x45fe32<_0x3dbc9d&&_0x4963b0(_0x4d02b1));

}_0x3e12ae['push'](_0xd641ba);

}return _0x45472a(_0x3e12ae);

},_0x5ae1fd,_0x4e6485,_0x37a8f1,_0x1f0f84,_0x15f17d,_0x40b60a,_0x22d5d5,_0x246cf8,_0x581ded,_0x3df788,_0x131aeb,_0x5ae77b,_0xd431a2,_0xd93b40,_0x1722b8,_0x5f3137,_0x360354,_0x309f89,_0x3b21cf,_0x2d10fa='sizzle'+0x1*new Date(),_0x3c006d=_0xd46bc2['document'],_0x1622fb=0x0,_0x16ab20=0x0,_0x3f6263=_0x4754a8(),_0xb65488=_0x4754a8(),_0x79436=_0x4754a8(),_0x2ec4ff=function(_0x52788c,_0x5ebd95){
return _0x52788c===_0x5ebd95&&(_0x131aeb=!0x0),0x0;

},_0x159d25={

}['hasOwnProperty'],_0x5f036f=[],_0x76660d=_0x5f036f['pop'],_0x4858c8=_0x5f036f['push'],_0x4b5993=_0x5f036f['push'],_0x4a0b6d=_0x5f036f['slice'],_0x2d931e=function(_0x52c57f,_0x216c8f){
for(var _0x59b033=0x0,_0x2a40e4=_0x52c57f['length'];
_0x59b033<_0x2a40e4;
_0x59b033++)if(_0x52c57f[_0x59b033]===_0x216c8f)return _0x59b033;
return-0x1;

},_0x3c6bba=/[\x20\t\r\n\f]+/g,_0x517fe7=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x2b52ad=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x530d67=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x2ad504=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x138ef9=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x3508e3=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x543a87={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x3f5e1c=/^(?:input|select|textarea|button)$/i,_0x5b1d8d=/^h\d$/i,_0x1a6bca=/^[^{
]+\{
\s*\[native \w/,_0x3e92b5=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x1db7ce=/[+~]/,_0x5b6bbe=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x1a6d71=function(_0x4eaa83,_0x554147,_0x4c794f){
_0x4eaa83='0x'+_0x554147-0x10000;
return _0x4eaa83!==_0x4eaa83||_0x4c794f?_0x554147:0x0>_0x4eaa83?String['fromCharCode'](_0x4eaa83+0x10000):String['fromCharCode'](_0x4eaa83>>0xa|0xd800,0x3ff&_0x4eaa83|0xdc00);

},_0xfa1260=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0xe6afd7=function(_0x15a08e,_0x3ec9c0){
return _0x3ec9c0?' '===_0x15a08e?'�':_0x15a08e['slice'](0x0,-0x1)+'\x5c'+_0x15a08e['charCodeAt'](_0x15a08e['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x15a08e;

},_0x3485f9=function(){
_0x5ae77b();

},_0xf7e821=_0x1dd848(function(_0x2c9d04){
return!0x0===_0x2c9d04['disabled']&&('form'in _0x2c9d04||'label'in _0x2c9d04);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x4b5993['apply'](_0x5f036f=_0x4a0b6d['call'](_0x3c006d['childNodes']),_0x3c006d['childNodes']),_0x5f036f[_0x3c006d['childNodes']['length']]['nodeType'];

}catch(_0x9adf33){
_0x4b5993={
'apply':_0x5f036f['length']?function(_0x14ea8c,_0x50cf8d){
_0x4858c8['apply'](_0x14ea8c,_0x4a0b6d['call'](_0x50cf8d));

}:function(_0x59a477,_0x12b03b){
for(var _0x592f0b=_0x59a477['length'],_0x27abfc=0x0;
_0x59a477[_0x592f0b++]=_0x12b03b[_0x27abfc++];
);
_0x59a477['length']=_0x592f0b-0x1;

}
};

}_0x4e6485=_0xe5f0a5['support']={

};
_0x15f17d=_0xe5f0a5['isXML']=function(_0xae4ef5){
_0xae4ef5=_0xae4ef5&&(_0xae4ef5['ownerDocument']||_0xae4ef5)['documentElement'];
return!!_0xae4ef5&&'HTML'!==_0xae4ef5['nodeName'];

};
_0x5ae77b=_0xe5f0a5['setDocument']=function(_0xeb224b){
var _0x1b17c3,_0x3bbf1b;
_0xeb224b=_0xeb224b?_0xeb224b['ownerDocument']||_0xeb224b:_0x3c006d;
return _0xeb224b!==_0xd431a2&&0x9===_0xeb224b['nodeType']&&_0xeb224b['documentElement']?(_0xd431a2=_0xeb224b,_0xd93b40=_0xd431a2['documentElement'],_0x1722b8=!_0x15f17d(_0xd431a2),_0x3c006d!==_0xd431a2&&(_0x3bbf1b=_0xd431a2['defaultView'])&&_0x3bbf1b['top']!==_0x3bbf1b&&(_0x3bbf1b['addEventListener']?_0x3bbf1b['addEventListener']('unload',_0x3485f9,!0x1):_0x3bbf1b['attachEvent']&&_0x3bbf1b['attachEvent']('onunload',_0x3485f9)),_0x4e6485['attributes']=_0x45a3e8(function(_0x405185){
return _0x405185['className']='i',!_0x405185['getAttribute']('className');

}),_0x4e6485['getElementsByTagName']=_0x45a3e8(function(_0x2fc08b){
return _0x2fc08b['appendChild'](_0xd431a2['createComment']('')),!_0x2fc08b['getElementsByTagName']('*')['length'];

}),_0x4e6485['getElementsByClassName']=_0x1a6bca['test'](_0xd431a2['getElementsByClassName']),_0x4e6485['getById']=_0x45a3e8(function(_0x6686b9){
return _0xd93b40['appendChild'](_0x6686b9)['id']=_0x2d10fa,!_0xd431a2['getElementsByName']||!_0xd431a2['getElementsByName'](_0x2d10fa)['length'];

}),_0x4e6485['getById']?(_0x37a8f1['filter']['ID']=function(_0x370786){
var _0x408ea5=_0x370786['replace'](_0x5b6bbe,_0x1a6d71);
return function(_0x1fd3eb){
return _0x1fd3eb['getAttribute']('id')===_0x408ea5;

};

},_0x37a8f1['find']['ID']=function(_0x27cc4a,_0x181b1c){
if('undefined'!=typeof _0x181b1c['getElementById']&&_0x1722b8){
var _0x1d3dfd=_0x181b1c['getElementById'](_0x27cc4a);
return _0x1d3dfd?[_0x1d3dfd]:[];

}
}):(_0x37a8f1['filter']['ID']=function(_0xd2b94e){
var _0x120276=_0xd2b94e['replace'](_0x5b6bbe,_0x1a6d71);
return function(_0x4be60b){
return(_0x4be60b='undefined'!=typeof _0x4be60b['getAttributeNode']&&_0x4be60b['getAttributeNode']('id'))&&_0x4be60b['value']===_0x120276;

};

},_0x37a8f1['find']['ID']=function(_0x517ee5,_0x20f21e){
if('undefined'!=typeof _0x20f21e['getElementById']&&_0x1722b8){
var _0xd9a0d7,_0x411b40,_0x577876,_0x5366aa=_0x20f21e['getElementById'](_0x517ee5);
if(_0x5366aa){
if(_0xd9a0d7=_0x5366aa['getAttributeNode']('id'),_0xd9a0d7&&_0xd9a0d7['value']===_0x517ee5)return[_0x5366aa];
_0x577876=_0x20f21e['getElementsByName'](_0x517ee5);
for(_0x411b40=0x0;
_0x5366aa=_0x577876[_0x411b40++];
)if(_0xd9a0d7=_0x5366aa['getAttributeNode']('id'),_0xd9a0d7&&_0xd9a0d7['value']===_0x517ee5)return[_0x5366aa];

}return[];

}
}),_0x37a8f1['find']['TAG']=_0x4e6485['getElementsByTagName']?function(_0x3dc1a4,_0x2aba4b){
return'undefined'!=typeof _0x2aba4b['getElementsByTagName']?_0x2aba4b['getElementsByTagName'](_0x3dc1a4):_0x4e6485['qsa']?_0x2aba4b['querySelectorAll'](_0x3dc1a4):void 0x0;

}:function(_0x2f2e7a,_0x520981){
var _0xe9f21e,_0x5544f3=[],_0x28b4e9=0x0,_0x2c41a0=_0x520981['getElementsByTagName'](_0x2f2e7a);
if('*'===_0x2f2e7a){
for(;
_0xe9f21e=_0x2c41a0[_0x28b4e9++];
)0x1===_0xe9f21e['nodeType']&&_0x5544f3['push'](_0xe9f21e);
return _0x5544f3;

}return _0x2c41a0;

},_0x37a8f1['find']['CLASS']=_0x4e6485['getElementsByClassName']&&function(_0x4acd48,_0x1385ae){
if('undefined'!=typeof _0x1385ae['getElementsByClassName']&&_0x1722b8)return _0x1385ae['getElementsByClassName'](_0x4acd48);

},_0x360354=[],_0x5f3137=[],(_0x4e6485['qsa']=_0x1a6bca['test'](_0xd431a2['querySelectorAll']))&&(_0x45a3e8(function(_0x385889){
_0xd93b40['appendChild'](_0x385889)['innerHTML']='<a\x20id=\x27'+_0x2d10fa+'\x27></a><select\x20id=\x27'+_0x2d10fa+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x385889['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x5f3137['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x385889['querySelectorAll']('[selected]')['length']||_0x5f3137['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x385889['querySelectorAll']('[id~='+_0x2d10fa+'-]')['length']||_0x5f3137['push']('~=');
_0x385889['querySelectorAll'](':checked')['length']||_0x5f3137['push'](':checked');
_0x385889['querySelectorAll']('a#'+_0x2d10fa+'+*')['length']||_0x5f3137['push']('.#.+[+~]');

}),_0x45a3e8(function(_0x846851){
_0x846851['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x210565=_0xd431a2['createElement']('input');
_0x210565['setAttribute']('type','hidden');
_0x846851['appendChild'](_0x210565)['setAttribute']('name','D');
_0x846851['querySelectorAll']('[name=d]')['length']&&_0x5f3137['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x846851['querySelectorAll'](':enabled')['length']&&_0x5f3137['push'](':enabled',':disabled');
_0xd93b40['appendChild'](_0x846851)['disabled']=!0x0;
0x2!==_0x846851['querySelectorAll'](':disabled')['length']&&_0x5f3137['push'](':enabled',':disabled');
_0x846851['querySelectorAll']('*,:x');
_0x5f3137['push'](',.*:');

})),(_0x4e6485['matchesSelector']=_0x1a6bca['test'](_0x309f89=_0xd93b40['matches']||_0xd93b40['webkitMatchesSelector']||_0xd93b40['mozMatchesSelector']||_0xd93b40['oMatchesSelector']||_0xd93b40['msMatchesSelector']))&&_0x45a3e8(function(_0x4af941){
_0x4e6485['disconnectedMatch']=_0x309f89['call'](_0x4af941,'*');
_0x309f89['call'](_0x4af941,'[s!=\x27\x27]:x');
_0x360354['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x5f3137=_0x5f3137['length']&&RegExp(_0x5f3137['join']('|')),_0x360354=_0x360354['length']&&RegExp(_0x360354['join']('|')),_0x1b17c3=_0x1a6bca['test'](_0xd93b40['compareDocumentPosition']),_0x3b21cf=_0x1b17c3||_0x1a6bca['test'](_0xd93b40['contains'])?function(_0x53c9ff,_0x223394){
var _0x58a65f=0x9===_0x53c9ff['nodeType']?_0x53c9ff['documentElement']:_0x53c9ff,_0xa500cc=_0x223394&&_0x223394['parentNode'];
return _0x53c9ff===_0xa500cc||!(!_0xa500cc||0x1!==_0xa500cc['nodeType']||!(_0x58a65f['contains']?_0x58a65f['contains'](_0xa500cc):_0x53c9ff['compareDocumentPosition']&&0x10&_0x53c9ff['compareDocumentPosition'](_0xa500cc)));

}:function(_0x48b31b,_0xdc6cc1){
if(_0xdc6cc1)for(;
_0xdc6cc1=_0xdc6cc1['parentNode'];
)if(_0xdc6cc1===_0x48b31b)return!0x0;
return!0x1;

},_0x2ec4ff=_0x1b17c3?function(_0x3b212d,_0x37b955){
if(_0x3b212d===_0x37b955)return _0x131aeb=!0x0,0x0;
var _0x2f5e4b=!_0x3b212d['compareDocumentPosition']-!_0x37b955['compareDocumentPosition'];
return _0x2f5e4b?_0x2f5e4b:(_0x2f5e4b=(_0x3b212d['ownerDocument']||_0x3b212d)===(_0x37b955['ownerDocument']||_0x37b955)?_0x3b212d['compareDocumentPosition'](_0x37b955):0x1,0x1&_0x2f5e4b||!_0x4e6485['sortDetached']&&_0x37b955['compareDocumentPosition'](_0x3b212d)===_0x2f5e4b?_0x3b212d===_0xd431a2||_0x3b212d['ownerDocument']===_0x3c006d&&_0x3b21cf(_0x3c006d,_0x3b212d)?-0x1:_0x37b955===_0xd431a2||_0x37b955['ownerDocument']===_0x3c006d&&_0x3b21cf(_0x3c006d,_0x37b955)?0x1:_0x3df788?_0x2d931e(_0x3df788,_0x3b212d)-_0x2d931e(_0x3df788,_0x37b955):0x0:0x4&_0x2f5e4b?-0x1:0x1);

}:function(_0xa3828f,_0x1d8404){
if(_0xa3828f===_0x1d8404)return _0x131aeb=!0x0,0x0;
var _0x7978c2,_0x4c8189=0x0;
_0x7978c2=_0xa3828f['parentNode'];
var _0x369c6e=_0x1d8404['parentNode'],_0x38cb5a=[_0xa3828f],_0x3f7254=[_0x1d8404];
if(!_0x7978c2||!_0x369c6e)return _0xa3828f===_0xd431a2?-0x1:_0x1d8404===_0xd431a2?0x1:_0x7978c2?-0x1:_0x369c6e?0x1:_0x3df788?_0x2d931e(_0x3df788,_0xa3828f)-_0x2d931e(_0x3df788,_0x1d8404):0x0;
if(_0x7978c2===_0x369c6e)return _0x378244(_0xa3828f,_0x1d8404);
for(_0x7978c2=_0xa3828f;
_0x7978c2=_0x7978c2['parentNode'];
)_0x38cb5a['unshift'](_0x7978c2);
for(_0x7978c2=_0x1d8404;
_0x7978c2=_0x7978c2['parentNode'];
)_0x3f7254['unshift'](_0x7978c2);
for(;
_0x38cb5a[_0x4c8189]===_0x3f7254[_0x4c8189];
)_0x4c8189++;
return _0x4c8189?_0x378244(_0x38cb5a[_0x4c8189],_0x3f7254[_0x4c8189]):_0x38cb5a[_0x4c8189]===_0x3c006d?-0x1:_0x3f7254[_0x4c8189]===_0x3c006d?0x1:0x0;

},_0xd431a2):_0xd431a2;

};
_0xe5f0a5['matches']=function(_0x4d9fb5,_0x5b32d6){
return _0xe5f0a5(_0x4d9fb5,null,null,_0x5b32d6);

};
_0xe5f0a5['matchesSelector']=function(_0x1e5b41,_0x16dee1){
if((_0x1e5b41['ownerDocument']||_0x1e5b41)!==_0xd431a2&&_0x5ae77b(_0x1e5b41),_0x16dee1=_0x16dee1['replace'](_0x2ad504,'=\x27$1\x27]'),_0x4e6485['matchesSelector']&&_0x1722b8&&!_0x79436[_0x16dee1+'\x20']&&(!_0x360354||!_0x360354['test'](_0x16dee1))&&(!_0x5f3137||!_0x5f3137['test'](_0x16dee1)))try{
var _0x42de0c=_0x309f89['call'](_0x1e5b41,_0x16dee1);
if(_0x42de0c||_0x4e6485['disconnectedMatch']||_0x1e5b41['document']&&0xb!==_0x1e5b41['document']['nodeType'])return _0x42de0c;

}catch(_0x303a5c){

}return 0x0<_0xe5f0a5(_0x16dee1,_0xd431a2,null,[_0x1e5b41])['length'];

};
_0xe5f0a5['contains']=function(_0x307c4a,_0x2e2718){
return(_0x307c4a['ownerDocument']||_0x307c4a)!==_0xd431a2&&_0x5ae77b(_0x307c4a),_0x3b21cf(_0x307c4a,_0x2e2718);

};
_0xe5f0a5['attr']=function(_0x74675a,_0x4fcc6b){
(_0x74675a['ownerDocument']||_0x74675a)!==_0xd431a2&&_0x5ae77b(_0x74675a);
var _0x12bea8=_0x37a8f1['attrHandle'][_0x4fcc6b['toLowerCase']()],_0x12bea8=_0x12bea8&&_0x159d25['call'](_0x37a8f1['attrHandle'],_0x4fcc6b['toLowerCase']())?_0x12bea8(_0x74675a,_0x4fcc6b,!_0x1722b8):void 0x0;
return void 0x0!==_0x12bea8?_0x12bea8:_0x4e6485['attributes']||!_0x1722b8?_0x74675a['getAttribute'](_0x4fcc6b):(_0x12bea8=_0x74675a['getAttributeNode'](_0x4fcc6b))&&_0x12bea8['specified']?_0x12bea8['value']:null;

};
_0xe5f0a5['escape']=function(_0x8f8905){
return(_0x8f8905+'')['replace'](_0xfa1260,_0xe6afd7);

};
_0xe5f0a5['error']=function(_0x53b11e){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x53b11e);

};
_0xe5f0a5['uniqueSort']=function(_0x5bc41c){
var _0x2c0b16,_0x82ff4c=[],_0x14d3e6=0x0,_0x5c74b7=0x0;
if(_0x131aeb=!_0x4e6485['detectDuplicates'],_0x3df788=!_0x4e6485['sortStable']&&_0x5bc41c['slice'](0x0),_0x5bc41c['sort'](_0x2ec4ff),_0x131aeb){
for(;
_0x2c0b16=_0x5bc41c[_0x5c74b7++];
)_0x2c0b16===_0x5bc41c[_0x5c74b7]&&(_0x14d3e6=_0x82ff4c['push'](_0x5c74b7));
for(;
_0x14d3e6--;
)_0x5bc41c['splice'](_0x82ff4c[_0x14d3e6],0x1);

}return _0x3df788=null,_0x5bc41c;

};
_0x1f0f84=_0xe5f0a5['getText']=function(_0x5c6afc){
var _0x52334f,_0x289405='',_0xe83d1e=0x0;
if(_0x52334f=_0x5c6afc['nodeType'])if(0x1===_0x52334f||0x9===_0x52334f||0xb===_0x52334f){
if('string'==typeof _0x5c6afc['textContent'])return _0x5c6afc['textContent'];
for(_0x5c6afc=_0x5c6afc['firstChild'];
_0x5c6afc;
_0x5c6afc=_0x5c6afc['nextSibling'])_0x289405+=_0x1f0f84(_0x5c6afc);

}else{
if(0x3===_0x52334f||0x4===_0x52334f)return _0x5c6afc['nodeValue'];

}else for(;
_0x52334f=_0x5c6afc[_0xe83d1e++];
)_0x289405+=_0x1f0f84(_0x52334f);
return _0x289405;

};
_0x37a8f1=_0xe5f0a5['selectors']={
'cacheLength':0x32,'createPseudo':_0x111724,'match':_0x543a87,'attrHandle':{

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
'ATTR':function(_0xad1b8a){
return _0xad1b8a[0x1]=_0xad1b8a[0x1]['replace'](_0x5b6bbe,_0x1a6d71),_0xad1b8a[0x3]=(_0xad1b8a[0x3]||_0xad1b8a[0x4]||_0xad1b8a[0x5]||'')['replace'](_0x5b6bbe,_0x1a6d71),'~='===_0xad1b8a[0x2]&&(_0xad1b8a[0x3]='\x20'+_0xad1b8a[0x3]+'\x20'),_0xad1b8a['slice'](0x0,0x4);

},'CHILD':function(_0xc92ad3){
return _0xc92ad3[0x1]=_0xc92ad3[0x1]['toLowerCase'](),'nth'===_0xc92ad3[0x1]['slice'](0x0,0x3)?(_0xc92ad3[0x3]||_0xe5f0a5['error'](_0xc92ad3[0x0]),_0xc92ad3[0x4]=+(_0xc92ad3[0x4]?_0xc92ad3[0x5]+(_0xc92ad3[0x6]||0x1):0x2*('even'===_0xc92ad3[0x3]||'odd'===_0xc92ad3[0x3])),_0xc92ad3[0x5]=+(_0xc92ad3[0x7]+_0xc92ad3[0x8]||'odd'===_0xc92ad3[0x3])):_0xc92ad3[0x3]&&_0xe5f0a5['error'](_0xc92ad3[0x0]),_0xc92ad3;

},'PSEUDO':function(_0x5ed471){
var _0x3c839a,_0x40b27a=!_0x5ed471[0x6]&&_0x5ed471[0x2];
return _0x543a87['CHILD']['test'](_0x5ed471[0x0])?null:(_0x5ed471[0x3]?_0x5ed471[0x2]=_0x5ed471[0x4]||_0x5ed471[0x5]||'':_0x40b27a&&_0x138ef9['test'](_0x40b27a)&&(_0x3c839a=_0x40b60a(_0x40b27a,!0x0))&&(_0x3c839a=_0x40b27a['indexOf'](')',_0x40b27a['length']-_0x3c839a)-_0x40b27a['length'])&&(_0x5ed471[0x0]=_0x5ed471[0x0]['slice'](0x0,_0x3c839a),_0x5ed471[0x2]=_0x40b27a['slice'](0x0,_0x3c839a)),_0x5ed471['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x39ee1a){
var _0x3995d9=_0x39ee1a['replace'](_0x5b6bbe,_0x1a6d71)['toLowerCase']();
return'*'===_0x39ee1a?function(){
return!0x0;

}:function(_0x505c30){
return _0x505c30['nodeName']&&_0x505c30['nodeName']['toLowerCase']()===_0x3995d9;

};

},'CLASS':function(_0x1a8772){
var _0x37b094=_0x3f6263[_0x1a8772+'\x20'];
return _0x37b094||(_0x37b094=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x1a8772+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x3f6263(_0x1a8772,function(_0x2ba497){
return _0x37b094['test']('string'==typeof _0x2ba497['className']&&_0x2ba497['className']||'undefined'!=typeof _0x2ba497['getAttribute']&&_0x2ba497['getAttribute']('class')||'');

});

},'ATTR':function(_0x5bd38a,_0x115490,_0x17a82b){
return function(_0x9e343c){
_0x9e343c=_0xe5f0a5['attr'](_0x9e343c,_0x5bd38a);
return null==_0x9e343c?'!='===_0x115490:!_0x115490||(_0x9e343c+='','='===_0x115490?_0x9e343c===_0x17a82b:'!='===_0x115490?_0x9e343c!==_0x17a82b:'^='===_0x115490?_0x17a82b&&0x0===_0x9e343c['indexOf'](_0x17a82b):'*='===_0x115490?_0x17a82b&&-0x1<_0x9e343c['indexOf'](_0x17a82b):'$='===_0x115490?_0x17a82b&&_0x9e343c['slice'](-_0x17a82b['length'])===_0x17a82b:'~='===_0x115490?-0x1<('\x20'+_0x9e343c['replace'](_0x3c6bba,'\x20')+'\x20')['indexOf'](_0x17a82b):'|='===_0x115490&&(_0x9e343c===_0x17a82b||_0x9e343c['slice'](0x0,_0x17a82b['length']+0x1)===_0x17a82b+'-'));

};

},'CHILD':function(_0x3380e2,_0xccbe70,_0xdc096,_0x38e4af,_0x5efaa8){
var _0x2d99d0='nth'!==_0x3380e2['slice'](0x0,0x3),_0x4c556f='last'!==_0x3380e2['slice'](-0x4),_0x3ec40d='of-type'===_0xccbe70;
return 0x1===_0x38e4af&&0x0===_0x5efaa8?function(_0x51e6fc){
return!!_0x51e6fc['parentNode'];

}:function(_0x3f07f3,_0x460255,_0x1ad176){
var _0x532730,_0x5afd3a,_0x16b169,_0x38358a,_0x3e8dd2,_0x3c5176;
_0x460255=_0x2d99d0!==_0x4c556f?'nextSibling':'previousSibling';
var _0x354b0d=_0x3f07f3['parentNode'],_0x5d1f18=_0x3ec40d&&_0x3f07f3['nodeName']['toLowerCase']();
_0x1ad176=!_0x1ad176&&!_0x3ec40d;
var _0x20ea26=!0x1;
if(_0x354b0d){
if(_0x2d99d0){
for(;
_0x460255;
){
for(_0x38358a=_0x3f07f3;
_0x38358a=_0x38358a[_0x460255];
)if(_0x3ec40d?_0x38358a['nodeName']['toLowerCase']()===_0x5d1f18:0x1===_0x38358a['nodeType'])return!0x1;
_0x3c5176=_0x460255='only'===_0x3380e2&&!_0x3c5176&&'nextSibling';

}return!0x0;

}if(_0x3c5176=[_0x4c556f?_0x354b0d['firstChild']:_0x354b0d['lastChild']],_0x4c556f&&_0x1ad176){
_0x38358a=_0x354b0d;
_0x16b169=_0x38358a[_0x2d10fa]||(_0x38358a[_0x2d10fa]={

});
_0x5afd3a=_0x16b169[_0x38358a['uniqueID']]||(_0x16b169[_0x38358a['uniqueID']]={

});
_0x532730=_0x5afd3a[_0x3380e2]||[];
_0x20ea26=(_0x3e8dd2=_0x532730[0x0]===_0x1622fb&&_0x532730[0x1])&&_0x532730[0x2];
for(_0x38358a=_0x3e8dd2&&_0x354b0d['childNodes'][_0x3e8dd2];
_0x38358a=++_0x3e8dd2&&_0x38358a&&_0x38358a[_0x460255]||(_0x20ea26=_0x3e8dd2=0x0)||_0x3c5176['pop']();
)if(0x1===_0x38358a['nodeType']&&++_0x20ea26&&_0x38358a===_0x3f07f3){
_0x5afd3a[_0x3380e2]=[_0x1622fb,_0x3e8dd2,_0x20ea26];
break;

}
}else if(_0x1ad176&&(_0x38358a=_0x3f07f3,_0x16b169=_0x38358a[_0x2d10fa]||(_0x38358a[_0x2d10fa]={

}),_0x5afd3a=_0x16b169[_0x38358a['uniqueID']]||(_0x16b169[_0x38358a['uniqueID']]={

}),_0x532730=_0x5afd3a[_0x3380e2]||[],_0x3e8dd2=_0x532730[0x0]===_0x1622fb&&_0x532730[0x1],_0x20ea26=_0x3e8dd2),!0x1===_0x20ea26)for(;
(_0x38358a=++_0x3e8dd2&&_0x38358a&&_0x38358a[_0x460255]||(_0x20ea26=_0x3e8dd2=0x0)||_0x3c5176['pop']())&&(!(_0x3ec40d?_0x38358a['nodeName']['toLowerCase']()===_0x5d1f18:0x1===_0x38358a['nodeType'])||!++_0x20ea26||!(_0x1ad176&&(_0x16b169=_0x38358a[_0x2d10fa]||(_0x38358a[_0x2d10fa]={

}),_0x5afd3a=_0x16b169[_0x38358a['uniqueID']]||(_0x16b169[_0x38358a['uniqueID']]={

}),_0x5afd3a[_0x3380e2]=[_0x1622fb,_0x20ea26]),_0x38358a===_0x3f07f3));
);
return _0x20ea26-=_0x5efaa8,_0x20ea26===_0x38e4af||0x0===_0x20ea26%_0x38e4af&&0x0<=_0x20ea26/_0x38e4af;

}
};

},'PSEUDO':function(_0x5811fa,_0x5a532b){
var _0x3fb590,_0x43bfaf=_0x37a8f1['pseudos'][_0x5811fa]||_0x37a8f1['setFilters'][_0x5811fa['toLowerCase']()]||_0xe5f0a5['error']('unsupported\x20pseudo:\x20'+_0x5811fa);
return _0x43bfaf[_0x2d10fa]?_0x43bfaf(_0x5a532b):0x1<_0x43bfaf['length']?(_0x3fb590=[_0x5811fa,_0x5811fa,'',_0x5a532b],_0x37a8f1['setFilters']['hasOwnProperty'](_0x5811fa['toLowerCase']())?_0x111724(function(_0x37c5e8,_0x2f0f46){
for(var _0x46b844,_0x542ab3=_0x43bfaf(_0x37c5e8,_0x5a532b),_0x4d5855=_0x542ab3['length'];
_0x4d5855--;
)_0x46b844=_0x2d931e(_0x37c5e8,_0x542ab3[_0x4d5855]),_0x37c5e8[_0x46b844]=!(_0x2f0f46[_0x46b844]=_0x542ab3[_0x4d5855]);

}):function(_0x34e597){
return _0x43bfaf(_0x34e597,0x0,_0x3fb590);

}):_0x43bfaf;

}
},'pseudos':{
'not':_0x111724(function(_0x1ca678){
var _0xe3816=[],_0xa4d90a=[],_0x47f32f=_0x22d5d5(_0x1ca678['replace'](_0x517fe7,'$1'));
return _0x47f32f[_0x2d10fa]?_0x111724(function(_0x6ac9eb,_0x5dd9ee,_0x34233c,_0x1794a7){
var _0x475d75;
_0x34233c=_0x47f32f(_0x6ac9eb,null,_0x1794a7,[]);
for(_0x1794a7=_0x6ac9eb['length'];
_0x1794a7--;
)(_0x475d75=_0x34233c[_0x1794a7])&&(_0x6ac9eb[_0x1794a7]=!(_0x5dd9ee[_0x1794a7]=_0x475d75));

}):function(_0x5bfba8,_0x31c639,_0x4398b3){
return _0xe3816[0x0]=_0x5bfba8,_0x47f32f(_0xe3816,null,_0x4398b3,_0xa4d90a),_0xe3816[0x0]=null,!_0xa4d90a['pop']();

};

}),'has':_0x111724(function(_0x5bdd59){
return function(_0x256baf){
return 0x0<_0xe5f0a5(_0x5bdd59,_0x256baf)['length'];

};

}),'contains':_0x111724(function(_0x59d0b0){
return _0x59d0b0=_0x59d0b0['replace'](_0x5b6bbe,_0x1a6d71),function(_0x22bbe4){
return-0x1<(_0x22bbe4['textContent']||_0x22bbe4['innerText']||_0x1f0f84(_0x22bbe4))['indexOf'](_0x59d0b0);

};

}),'lang':_0x111724(function(_0x25bf43){
return _0x3508e3['test'](_0x25bf43||'')||_0xe5f0a5['error']('unsupported\x20lang:\x20'+_0x25bf43),_0x25bf43=_0x25bf43['replace'](_0x5b6bbe,_0x1a6d71)['toLowerCase'](),function(_0x10ba3c){
var _0x2e71b1;
do if(_0x2e71b1=_0x1722b8?_0x10ba3c['lang']:_0x10ba3c['getAttribute']('xml:lang')||_0x10ba3c['getAttribute']('lang'))return _0x2e71b1=_0x2e71b1['toLowerCase'](),_0x2e71b1===_0x25bf43||0x0===_0x2e71b1['indexOf'](_0x25bf43+'-');
while((_0x10ba3c=_0x10ba3c['parentNode'])&&0x1===_0x10ba3c['nodeType']);
return!0x1;

};

}),'target':function(_0x24c745){
var _0x55973f=_0xd46bc2['location']&&_0xd46bc2['location']['hash'];
return _0x55973f&&_0x55973f['slice'](0x1)===_0x24c745['id'];

},'root':function(_0x4e80a2){
return _0x4e80a2===_0xd93b40;

},'focus':function(_0x532152){
return _0x532152===_0xd431a2['activeElement']&&(!_0xd431a2['hasFocus']||_0xd431a2['hasFocus']())&&!(!_0x532152['type']&&!_0x532152['href']&&!~_0x532152['tabIndex']);

},'enabled':_0x581d44(!0x1),'disabled':_0x581d44(!0x0),'checked':function(_0x1588e8){
var _0x7878ec=_0x1588e8['nodeName']['toLowerCase']();
return'input'===_0x7878ec&&!!_0x1588e8['checked']||'option'===_0x7878ec&&!!_0x1588e8['selected'];

},'selected':function(_0x5b76cc){
return _0x5b76cc['parentNode']&&_0x5b76cc['parentNode']['selectedIndex'],!0x0===_0x5b76cc['selected'];

},'empty':function(_0x28a442){
for(_0x28a442=_0x28a442['firstChild'];
_0x28a442;
_0x28a442=_0x28a442['nextSibling'])if(0x6>_0x28a442['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x404639){
return!_0x37a8f1['pseudos']['empty'](_0x404639);

},'header':function(_0x2c81ee){
return _0x5b1d8d['test'](_0x2c81ee['nodeName']);

},'input':function(_0x20707d){
return _0x3f5e1c['test'](_0x20707d['nodeName']);

},'button':function(_0x2fd107){
var _0x56d3be=_0x2fd107['nodeName']['toLowerCase']();
return'input'===_0x56d3be&&'button'===_0x2fd107['type']||'button'===_0x56d3be;

},'text':function(_0x592377){
var _0x160fe8;
return'input'===_0x592377['nodeName']['toLowerCase']()&&'text'===_0x592377['type']&&(null==(_0x160fe8=_0x592377['getAttribute']('type'))||'text'===_0x160fe8['toLowerCase']());

},'first':_0x48450c(function(){
return[0x0];

}),'last':_0x48450c(function(_0x3509a1,_0x34df64){
return[_0x34df64-0x1];

}),'eq':_0x48450c(function(_0x5d2418,_0x268dc9,_0x411ae8){
return[0x0>_0x411ae8?_0x411ae8+_0x268dc9:_0x411ae8];

}),'even':_0x48450c(function(_0x3f56da,_0x214675){
for(var _0x118e53=0x0;
_0x118e53<_0x214675;
_0x118e53+=0x2)_0x3f56da['push'](_0x118e53);
return _0x3f56da;

}),'odd':_0x48450c(function(_0x50f90b,_0x237d6b){
for(var _0x4dba90=0x1;
_0x4dba90<_0x237d6b;
_0x4dba90+=0x2)_0x50f90b['push'](_0x4dba90);
return _0x50f90b;

}),'lt':_0x48450c(function(_0x263328,_0x162a94,_0x255e3e){
for(_0x162a94=0x0>_0x255e3e?_0x255e3e+_0x162a94:_0x255e3e;
0x0<=--_0x162a94;
)_0x263328['push'](_0x162a94);
return _0x263328;

}),'gt':_0x48450c(function(_0x2aebd2,_0x43d765,_0x21a45b){
for(_0x21a45b=0x0>_0x21a45b?_0x21a45b+_0x43d765:_0x21a45b;
++_0x21a45b<_0x43d765;
)_0x2aebd2['push'](_0x21a45b);
return _0x2aebd2;

})
}
};
_0x37a8f1['pseudos']['nth']=_0x37a8f1['pseudos']['eq'];
for(_0x5ae1fd in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x37a8f1['pseudos'][_0x5ae1fd]=_0x46b862(_0x5ae1fd);
for(_0x5ae1fd in{
'submit':!0x0,'reset':!0x0
})_0x37a8f1['pseudos'][_0x5ae1fd]=_0x225997(_0x5ae1fd);
_0x374a36['prototype']=_0x37a8f1['filters']=_0x37a8f1['pseudos'];
_0x37a8f1['setFilters']=new _0x374a36();
_0x40b60a=_0xe5f0a5['tokenize']=function(_0x507e55,_0x206da2){
var _0x2eddd7,_0xf05791,_0x159b90,_0x46f92f,_0x561bc9,_0x5d4695,_0x42bbef;
if(_0x561bc9=_0xb65488[_0x507e55+'\x20'])return _0x206da2?0x0:_0x561bc9['slice'](0x0);
_0x561bc9=_0x507e55;
_0x5d4695=[];
for(_0x42bbef=_0x37a8f1['preFilter'];
_0x561bc9;
){
_0x2eddd7&&!(_0xf05791=_0x2b52ad['exec'](_0x561bc9))||(_0xf05791&&(_0x561bc9=_0x561bc9['slice'](_0xf05791[0x0]['length'])||_0x561bc9),_0x5d4695['push'](_0x159b90=[]));
_0x2eddd7=!0x1;
(_0xf05791=_0x530d67['exec'](_0x561bc9))&&(_0x2eddd7=_0xf05791['shift'](),_0x159b90['push']({
'value':_0x2eddd7,'type':_0xf05791[0x0]['replace'](_0x517fe7,'\x20')
}),_0x561bc9=_0x561bc9['slice'](_0x2eddd7['length']));
for(_0x46f92f in _0x37a8f1['filter'])!(_0xf05791=_0x543a87[_0x46f92f]['exec'](_0x561bc9))||_0x42bbef[_0x46f92f]&&!(_0xf05791=_0x42bbef[_0x46f92f](_0xf05791))||(_0x2eddd7=_0xf05791['shift'](),_0x159b90['push']({
'value':_0x2eddd7,'type':_0x46f92f,'matches':_0xf05791
}),_0x561bc9=_0x561bc9['slice'](_0x2eddd7['length']));
if(!_0x2eddd7)break;

}return _0x206da2?_0x561bc9['length']:_0x561bc9?_0xe5f0a5['error'](_0x507e55):_0xb65488(_0x507e55,_0x5d4695)['slice'](0x0);

};
_0x1795b5=(_0x22d5d5=_0xe5f0a5['compile']=function(_0x35dc40,_0x7ce192){
var _0x4a5060,_0x33e3ee=[],_0x3ce2c6=[],_0x2f8b42=_0x79436[_0x35dc40+'\x20'];
if(!_0x2f8b42){
_0x7ce192||(_0x7ce192=_0x40b60a(_0x35dc40));
for(_0x4a5060=_0x7ce192['length'];
_0x4a5060--;
)_0x2f8b42=_0x59a142(_0x7ce192[_0x4a5060]),_0x2f8b42[_0x2d10fa]?_0x33e3ee['push'](_0x2f8b42):_0x3ce2c6['push'](_0x2f8b42);
_0x4a5060=_0x79436;
var _0x12ee32=0x0<_0x33e3ee['length'],_0x5e882f=0x0<_0x3ce2c6['length'],_0x2f8b42=function(_0x353e1e,_0x341566,_0x22d7a0,_0x14bfce,_0x3fdd0b){
var _0x57e7d5,_0x2ba8b5,_0x2ffa6d,_0x54485a=0x0,_0xbd8eed='0',_0x3c15aa=_0x353e1e&&[],_0x34cd10=[],_0x421546=_0x581ded,_0x288887=_0x353e1e||_0x5e882f&&_0x37a8f1['find']['TAG']('*',_0x3fdd0b),_0x4c18aa=_0x1622fb+=null==_0x421546?0x1:Math['random']()||0.1,_0x215712=_0x288887['length'];
for(_0x3fdd0b&&(_0x581ded=_0x341566===_0xd431a2||_0x341566||_0x3fdd0b);
_0xbd8eed!==_0x215712&&null!=(_0x57e7d5=_0x288887[_0xbd8eed]);
_0xbd8eed++){
if(_0x5e882f&&_0x57e7d5){
_0x2ba8b5=0x0;
for(_0x341566||_0x57e7d5['ownerDocument']===_0xd431a2||(_0x5ae77b(_0x57e7d5),_0x22d7a0=!_0x1722b8);
_0x2ffa6d=_0x3ce2c6[_0x2ba8b5++];
)if(_0x2ffa6d(_0x57e7d5,_0x341566||_0xd431a2,_0x22d7a0)){
_0x14bfce['push'](_0x57e7d5);
break;

}_0x3fdd0b&&(_0x1622fb=_0x4c18aa);

}_0x12ee32&&((_0x57e7d5=!_0x2ffa6d&&_0x57e7d5)&&_0x54485a--,_0x353e1e&&_0x3c15aa['push'](_0x57e7d5));

}if(_0x54485a+=_0xbd8eed,_0x12ee32&&_0xbd8eed!==_0x54485a){
for(_0x2ba8b5=0x0;
_0x2ffa6d=_0x33e3ee[_0x2ba8b5++];
)_0x2ffa6d(_0x3c15aa,_0x34cd10,_0x341566,_0x22d7a0);
if(_0x353e1e){
if(0x0<_0x54485a)for(;
_0xbd8eed--;
)_0x3c15aa[_0xbd8eed]||_0x34cd10[_0xbd8eed]||(_0x34cd10[_0xbd8eed]=_0x76660d['call'](_0x14bfce));
_0x34cd10=_0x398207(_0x34cd10);

}_0x4b5993['apply'](_0x14bfce,_0x34cd10);
_0x3fdd0b&&!_0x353e1e&&0x0<_0x34cd10['length']&&0x1<_0x54485a+_0x33e3ee['length']&&_0xe5f0a5['uniqueSort'](_0x14bfce);

}return _0x3fdd0b&&(_0x1622fb=_0x4c18aa,_0x581ded=_0x421546),_0x3c15aa;

},_0x2f8b42=_0x12ee32?_0x111724(_0x2f8b42):_0x2f8b42,_0x2f8b42=_0x4a5060(_0x35dc40,_0x2f8b42);
_0x2f8b42['selector']=_0x35dc40;

}return _0x2f8b42;

},_0x246cf8=_0xe5f0a5['select']=function(_0x472ef6,_0x212325,_0x428dde,_0x27a8d7){
var _0x2295a0,_0x4484eb,_0x1535d5,_0x2a4c2a,_0x442974,_0x5c2a0e='function'==typeof _0x472ef6&&_0x472ef6,_0x29e5c3=!_0x27a8d7&&_0x40b60a(_0x472ef6=_0x5c2a0e['selector']||_0x472ef6);
if(_0x428dde=_0x428dde||[],0x1===_0x29e5c3['length']){
if(_0x4484eb=_0x29e5c3[0x0]=_0x29e5c3[0x0]['slice'](0x0),0x2<_0x4484eb['length']&&'ID'===(_0x1535d5=_0x4484eb[0x0])['type']&&0x9===_0x212325['nodeType']&&_0x1722b8&&_0x37a8f1['relative'][_0x4484eb[0x1]['type']]){
if(_0x212325=(_0x37a8f1['find']['ID'](_0x1535d5['matches'][0x0]['replace'](_0x5b6bbe,_0x1a6d71),_0x212325)||[])[0x0],!_0x212325)return _0x428dde;
_0x5c2a0e&&(_0x212325=_0x212325['parentNode']);
_0x472ef6=_0x472ef6['slice'](_0x4484eb['shift']()['value']['length']);

}for(_0x2295a0=_0x543a87['needsContext']['test'](_0x472ef6)?0x0:_0x4484eb['length'];
_0x2295a0--&&!(_0x1535d5=_0x4484eb[_0x2295a0],_0x37a8f1['relative'][_0x2a4c2a=_0x1535d5['type']]);
)if((_0x442974=_0x37a8f1['find'][_0x2a4c2a])&&(_0x27a8d7=_0x442974(_0x1535d5['matches'][0x0]['replace'](_0x5b6bbe,_0x1a6d71),_0x1db7ce['test'](_0x4484eb[0x0]['type'])&&_0x199362(_0x212325['parentNode'])||_0x212325))){
if(_0x4484eb['splice'](_0x2295a0,0x1),_0x472ef6=_0x27a8d7['length']&&_0x4963b0(_0x4484eb),!_0x472ef6)return _0x4b5993['apply'](_0x428dde,_0x27a8d7),_0x428dde;
break;

}
}return(_0x5c2a0e||_0x22d5d5(_0x472ef6,_0x29e5c3))(_0x27a8d7,_0x212325,!_0x1722b8,_0x428dde,!_0x212325||_0x1db7ce['test'](_0x472ef6)&&_0x199362(_0x212325['parentNode'])||_0x212325),_0x428dde;

},_0x4e6485['sortStable']=_0x2d10fa['split']('')['sort'](_0x2ec4ff)['join']('')===_0x2d10fa,_0x4e6485['detectDuplicates']=!!_0x131aeb,_0x5ae77b(),_0x4e6485['sortDetached']=_0x45a3e8(function(_0x4dd2d3){
return 0x1&_0x4dd2d3['compareDocumentPosition'](_0xd431a2['createElement']('fieldset'));

}),_0x45a3e8(function(_0x663218){
return _0x663218['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x663218['firstChild']['getAttribute']('href');

})||_0x278c6e('type|href|height|width',function(_0x371816,_0xcfd480,_0x24f41d){
if(!_0x24f41d)return _0x371816['getAttribute'](_0xcfd480,'type'===_0xcfd480['toLowerCase']()?0x1:0x2);

}),_0x4e6485['attributes']&&_0x45a3e8(function(_0x462917){
return _0x462917['innerHTML']='<input/>',_0x462917['firstChild']['setAttribute']('value',''),''===_0x462917['firstChild']['getAttribute']('value');

})||_0x278c6e('value',function(_0x9896b8,_0x3b8e40,_0xce3ece){
if(!_0xce3ece&&'input'===_0x9896b8['nodeName']['toLowerCase']())return _0x9896b8['defaultValue'];

}),_0x45a3e8(function(_0x576f6d){
return null==_0x576f6d['getAttribute']('disabled');

})||_0x278c6e('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x5d780a,_0x493115,_0x545d43){
var _0x1b3171;
if(!_0x545d43)return!0x0===_0x5d780a[_0x493115]?_0x493115['toLowerCase']():(_0x1b3171=_0x5d780a['getAttributeNode'](_0x493115))&&_0x1b3171['specified']?_0x1b3171['value']:null;

}),_0xe5f0a5);
_0x599c92['find']=_0x1795b5;
_0x599c92['expr']=_0x1795b5['selectors'];
_0x599c92['expr'][':']=_0x599c92['expr']['pseudos'];
_0x599c92['uniqueSort']=_0x599c92['unique']=_0x1795b5['uniqueSort'];
_0x599c92['text']=_0x1795b5['getText'];
_0x599c92['isXMLDoc']=_0x1795b5['isXML'];
_0x599c92['contains']=_0x1795b5['contains'];
_0x599c92['escapeSelector']=_0x1795b5['escape'];
var _0x1a4b85=function(_0x270047,_0xf15450,_0x26162d){
for(var _0x2338f5=[],_0x40c7bc=void 0x0!==_0x26162d;
(_0x270047=_0x270047[_0xf15450])&&0x9!==_0x270047['nodeType'];
)if(0x1===_0x270047['nodeType']){
if(_0x40c7bc&&_0x599c92(_0x270047)['is'](_0x26162d))break;
_0x2338f5['push'](_0x270047);

}return _0x2338f5;

},_0x33ad47=function(_0x5d1ce5,_0x3b3041){
for(var _0x475387=[];
_0x5d1ce5;
_0x5d1ce5=_0x5d1ce5['nextSibling'])0x1===_0x5d1ce5['nodeType']&&_0x5d1ce5!==_0x3b3041&&_0x475387['push'](_0x5d1ce5);
return _0x475387;

},_0x3aca81=_0x599c92['expr']['match']['needsContext'],_0x36ecd8=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x2ef079=/^.[^:#\[\.,]*$/;
_0x599c92['filter']=function(_0x3f98b9,_0x27c4f5,_0x5d4b06){
var _0x22a118=_0x27c4f5[0x0];
return _0x5d4b06&&(_0x3f98b9=':not('+_0x3f98b9+')'),0x1===_0x27c4f5['length']&&0x1===_0x22a118['nodeType']?_0x599c92['find']['matchesSelector'](_0x22a118,_0x3f98b9)?[_0x22a118]:[]:_0x599c92['find']['matches'](_0x3f98b9,_0x599c92['grep'](_0x27c4f5,function(_0x252b8d){
return 0x1===_0x252b8d['nodeType'];

}));

};
_0x599c92['fn']['extend']({
'find':function(_0x3a6b17){
var _0x2c3987,_0x215d7b,_0x38b343=this['length'],_0x242b8e=this;
if('string'!=typeof _0x3a6b17)return this['pushStack'](_0x599c92(_0x3a6b17)['filter'](function(){
for(_0x2c3987=0x0;
_0x2c3987<_0x38b343;
_0x2c3987++)if(_0x599c92['contains'](_0x242b8e[_0x2c3987],this))return!0x0;

}));
_0x215d7b=this['pushStack']([]);
for(_0x2c3987=0x0;
_0x2c3987<_0x38b343;
_0x2c3987++)_0x599c92['find'](_0x3a6b17,_0x242b8e[_0x2c3987],_0x215d7b);
return 0x1<_0x38b343?_0x599c92['uniqueSort'](_0x215d7b):_0x215d7b;

},'filter':function(_0x361672){
return this['pushStack'](_0x3636aa(this,_0x361672||[],!0x1));

},'not':function(_0xe3911f){
return this['pushStack'](_0x3636aa(this,_0xe3911f||[],!0x0));

},'is':function(_0x280fc5){
return!!_0x3636aa(this,'string'==typeof _0x280fc5&&_0x3aca81['test'](_0x280fc5)?_0x599c92(_0x280fc5):_0x280fc5||[],!0x1)['length'];

}
});
var _0x554dd9,_0x5539a6=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x599c92['fn']['init']=function(_0x2206ac,_0x2ab8cc,_0x5b8bce){
var _0x1f7ae5,_0x34f311;
if(!_0x2206ac)return this;
if(_0x5b8bce=_0x5b8bce||_0x554dd9,'string'==typeof _0x2206ac){
if(_0x1f7ae5='<'===_0x2206ac[0x0]&&'>'===_0x2206ac[_0x2206ac['length']-0x1]&&0x3<=_0x2206ac['length']?[null,_0x2206ac,null]:_0x5539a6['exec'](_0x2206ac),!_0x1f7ae5||!_0x1f7ae5[0x1]&&_0x2ab8cc)return!_0x2ab8cc||_0x2ab8cc['jquery']?(_0x2ab8cc||_0x5b8bce)['find'](_0x2206ac):this['constructor'](_0x2ab8cc)['find'](_0x2206ac);
if(_0x1f7ae5[0x1]){
if(_0x2ab8cc=_0x2ab8cc instanceof _0x599c92?_0x2ab8cc[0x0]:_0x2ab8cc,_0x599c92['merge'](this,_0x599c92['parseHTML'](_0x1f7ae5[0x1],_0x2ab8cc&&_0x2ab8cc['nodeType']?_0x2ab8cc['ownerDocument']||_0x2ab8cc:_0x27ccaf,!0x0)),_0x36ecd8['test'](_0x1f7ae5[0x1])&&_0x599c92['isPlainObject'](_0x2ab8cc))for(_0x1f7ae5 in _0x2ab8cc)_0x599c92['isFunction'](this[_0x1f7ae5])?this[_0x1f7ae5](_0x2ab8cc[_0x1f7ae5]):this['attr'](_0x1f7ae5,_0x2ab8cc[_0x1f7ae5]);
return this;

}return _0x34f311=_0x27ccaf['getElementById'](_0x1f7ae5[0x2]),_0x34f311&&(this[0x0]=_0x34f311,this['length']=0x1),this;

}return _0x2206ac['nodeType']?(this[0x0]=_0x2206ac,this['length']=0x1,this):_0x599c92['isFunction'](_0x2206ac)?void 0x0!==_0x5b8bce['ready']?_0x5b8bce['ready'](_0x2206ac):_0x2206ac(_0x599c92):_0x599c92['makeArray'](_0x2206ac,this);

})['prototype']=_0x599c92['fn'];
_0x554dd9=_0x599c92(_0x27ccaf);
var _0x22759e=/^(?:parents|prev(?:Until|All))/,_0x174838={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x599c92['fn']['extend']({
'has':function(_0x38d239){
var _0x3139f0=_0x599c92(_0x38d239,this),_0x42cc94=_0x3139f0['length'];
return this['filter'](function(){
for(var _0x4effcf=0x0;
_0x4effcf<_0x42cc94;
_0x4effcf++)if(_0x599c92['contains'](this,_0x3139f0[_0x4effcf]))return!0x0;

});

},'closest':function(_0x44f87b,_0x4244f3){
var _0x12acbc,_0x252166=0x0,_0x231fad=this['length'],_0x349b5d=[],_0x5b41bf='string'!=typeof _0x44f87b&&_0x599c92(_0x44f87b);
if(!_0x3aca81['test'](_0x44f87b))for(;
_0x252166<_0x231fad;
_0x252166++)for(_0x12acbc=this[_0x252166];
_0x12acbc&&_0x12acbc!==_0x4244f3;
_0x12acbc=_0x12acbc['parentNode'])if(0xb>_0x12acbc['nodeType']&&(_0x5b41bf?-0x1<_0x5b41bf['index'](_0x12acbc):0x1===_0x12acbc['nodeType']&&_0x599c92['find']['matchesSelector'](_0x12acbc,_0x44f87b))){
_0x349b5d['push'](_0x12acbc);
break;

}return this['pushStack'](0x1<_0x349b5d['length']?_0x599c92['uniqueSort'](_0x349b5d):_0x349b5d);

},'index':function(_0x43f722){
return _0x43f722?'string'==typeof _0x43f722?_0x1aab31['call'](_0x599c92(_0x43f722),this[0x0]):_0x1aab31['call'](this,_0x43f722['jquery']?_0x43f722[0x0]:_0x43f722):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x464c31,_0x1a65c8){
return this['pushStack'](_0x599c92['uniqueSort'](_0x599c92['merge'](this['get'](),_0x599c92(_0x464c31,_0x1a65c8))));

},'addBack':function(_0x46e5cc){
return this['add'](null==_0x46e5cc?this['prevObject']:this['prevObject']['filter'](_0x46e5cc));

}
});
_0x599c92['each']({
'parent':function(_0x437720){
return(_0x437720=_0x437720['parentNode'])&&0xb!==_0x437720['nodeType']?_0x437720:null;

},'parents':function(_0x33fcc2){
return _0x1a4b85(_0x33fcc2,'parentNode');

},'parentsUntil':function(_0x48da21,_0x289908,_0x276a12){
return _0x1a4b85(_0x48da21,'parentNode',_0x276a12);

},'next':function(_0x5d1980){
return _0x4774b3(_0x5d1980,'nextSibling');

},'prev':function(_0x586d5b){
return _0x4774b3(_0x586d5b,'previousSibling');

},'nextAll':function(_0x5089c9){
return _0x1a4b85(_0x5089c9,'nextSibling');

},'prevAll':function(_0x1a4436){
return _0x1a4b85(_0x1a4436,'previousSibling');

},'nextUntil':function(_0x53ba79,_0x6b7307,_0xde6bc0){
return _0x1a4b85(_0x53ba79,'nextSibling',_0xde6bc0);

},'prevUntil':function(_0x1a066,_0x593399,_0x259cac){
return _0x1a4b85(_0x1a066,'previousSibling',_0x259cac);

},'siblings':function(_0x3532a2){
return _0x33ad47((_0x3532a2['parentNode']||{

})['firstChild'],_0x3532a2);

},'children':function(_0x59e33b){
return _0x33ad47(_0x59e33b['firstChild']);

},'contents':function(_0x53dfe1){
return _0x5310c6(_0x53dfe1,'iframe')?_0x53dfe1['contentDocument']:(_0x5310c6(_0x53dfe1,'template')&&(_0x53dfe1=_0x53dfe1['content']||_0x53dfe1),_0x599c92['merge']([],_0x53dfe1['childNodes']));

}
},function(_0x25ee94,_0x5d39a6){
_0x599c92['fn'][_0x25ee94]=function(_0x209e11,_0x4df587){
var _0x4812cd=_0x599c92['map'](this,_0x5d39a6,_0x209e11);
return'Until'!==_0x25ee94['slice'](-0x5)&&(_0x4df587=_0x209e11),_0x4df587&&'string'==typeof _0x4df587&&(_0x4812cd=_0x599c92['filter'](_0x4df587,_0x4812cd)),0x1<this['length']&&(_0x174838[_0x25ee94]||_0x599c92['uniqueSort'](_0x4812cd),_0x22759e['test'](_0x25ee94)&&_0x4812cd['reverse']()),this['pushStack'](_0x4812cd);

};

});
var _0x60894f=/[^\x20\t\r\n\f]+/g;
_0x599c92['Callbacks']=function(_0x41494d){
var _0x5357a7;
if('string'==typeof _0x41494d){
var _0x5ae305={

};
_0x5357a7=(_0x599c92['each'](_0x41494d['match'](_0x60894f)||[],function(_0x3fed95,_0x8f6612){
_0x5ae305[_0x8f6612]=!0x0;

}),_0x5ae305);

}else _0x5357a7=_0x599c92['extend']({

},_0x41494d);
_0x41494d=_0x5357a7;
var _0x2a27df,_0x2cc042,_0x262b06,_0x2f7305,_0x490304=[],_0x5a31df=[],_0x38181a=-0x1,_0x475506=function(){
_0x2f7305=_0x2f7305||_0x41494d['once'];
for(_0x262b06=_0x2a27df=!0x0;
_0x5a31df['length'];
_0x38181a=-0x1)for(_0x2cc042=_0x5a31df['shift']();
++_0x38181a<_0x490304['length'];
)!0x1===_0x490304[_0x38181a]['apply'](_0x2cc042[0x0],_0x2cc042[0x1])&&_0x41494d['stopOnFalse']&&(_0x38181a=_0x490304['length'],_0x2cc042=!0x1);
_0x41494d['memory']||(_0x2cc042=!0x1);
_0x2a27df=!0x1;
_0x2f7305&&(_0x490304=_0x2cc042?[]:'');

},_0x39a5fd={
'add':function(){
return _0x490304&&(_0x2cc042&&!_0x2a27df&&(_0x38181a=_0x490304['length']-0x1,_0x5a31df['push'](_0x2cc042)),function _0x33236a(_0x337081){
_0x599c92['each'](_0x337081,function(_0x947659,_0x83d51){
_0x599c92['isFunction'](_0x83d51)?_0x41494d['unique']&&_0x39a5fd['has'](_0x83d51)||_0x490304['push'](_0x83d51):_0x83d51&&_0x83d51['length']&&'string'!==_0x599c92['type'](_0x83d51)&&_0x33236a(_0x83d51);

});

}(arguments),_0x2cc042&&!_0x2a27df&&_0x475506()),this;

},'remove':function(){
return _0x599c92['each'](arguments,function(_0x102e3c,_0x27e989){
for(var _0x4828fa;
-0x1<(_0x4828fa=_0x599c92['inArray'](_0x27e989,_0x490304,_0x4828fa));
)_0x490304['splice'](_0x4828fa,0x1),_0x4828fa<=_0x38181a&&_0x38181a--;

}),this;

},'has':function(_0x1dbd5c){
return _0x1dbd5c?-0x1<_0x599c92['inArray'](_0x1dbd5c,_0x490304):0x0<_0x490304['length'];

},'empty':function(){
return _0x490304&&(_0x490304=[]),this;

},'disable':function(){
return _0x2f7305=_0x5a31df=[],_0x490304=_0x2cc042='',this;

},'disabled':function(){
return!_0x490304;

},'lock':function(){
return _0x2f7305=_0x5a31df=[],_0x2cc042||_0x2a27df||(_0x490304=_0x2cc042=''),this;

},'locked':function(){
return!!_0x2f7305;

},'fireWith':function(_0x39b6fb,_0x844a01){
return _0x2f7305||(_0x844a01=_0x844a01||[],_0x844a01=[_0x39b6fb,_0x844a01['slice']?_0x844a01['slice']():_0x844a01],_0x5a31df['push'](_0x844a01),_0x2a27df||_0x475506()),this;

},'fire':function(){
return _0x39a5fd['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x262b06;

}
};
return _0x39a5fd;

};
_0x599c92['extend']({
'Deferred':function(_0x234192){
var _0x35e58e=[['notify','progress',_0x599c92['Callbacks']('memory'),_0x599c92['Callbacks']('memory'),0x2],['resolve','done',_0x599c92['Callbacks']('once\x20memory'),_0x599c92['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x599c92['Callbacks']('once\x20memory'),_0x599c92['Callbacks']('once\x20memory'),0x1,'rejected']],_0x9bda9c='pending',_0x47739e={
'state':function(){
return _0x9bda9c;

},'always':function(){
return _0x42aa44['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x27c9db){
return _0x47739e['then'](null,_0x27c9db);

},'pipe':function(){
var _0x3b265a=arguments;
return _0x599c92['Deferred'](function(_0x1675e2){
_0x599c92['each'](_0x35e58e,function(_0x3c86a7,_0x49e404){
var _0x2405b2=_0x599c92['isFunction'](_0x3b265a[_0x49e404[0x4]])&&_0x3b265a[_0x49e404[0x4]];
_0x42aa44[_0x49e404[0x1]](function(){
var _0x178da6=_0x2405b2&&_0x2405b2['apply'](this,arguments);
_0x178da6&&_0x599c92['isFunction'](_0x178da6['promise'])?_0x178da6['promise']()['progress'](_0x1675e2['notify'])['done'](_0x1675e2['resolve'])['fail'](_0x1675e2['reject']):_0x1675e2[_0x49e404[0x0]+'With'](this,_0x2405b2?[_0x178da6]:arguments);

});

});
_0x3b265a=null;

})['promise']();

},'then':function(_0x5041df,_0x11fda7,_0x532404){
function _0x218bfa(_0xb42976,_0x4b164a,_0x4133f0,_0x318d22){
return function(){
var _0x28184b=this,_0x12d5b4=arguments,_0x2967c2=function(){
var _0x1e4b58,_0x582389;
if(!(_0xb42976<_0x23329d)){
if(_0x1e4b58=_0x4133f0['apply'](_0x28184b,_0x12d5b4),_0x1e4b58===_0x4b164a['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x582389=_0x1e4b58&&('object'==typeof _0x1e4b58||'function'==typeof _0x1e4b58)&&_0x1e4b58['then'];
_0x599c92['isFunction'](_0x582389)?_0x318d22?_0x582389['call'](_0x1e4b58,_0x218bfa(_0x23329d,_0x4b164a,_0x147a22,_0x318d22),_0x218bfa(_0x23329d,_0x4b164a,_0x1557fd,_0x318d22)):(_0x23329d++,_0x582389['call'](_0x1e4b58,_0x218bfa(_0x23329d,_0x4b164a,_0x147a22,_0x318d22),_0x218bfa(_0x23329d,_0x4b164a,_0x1557fd,_0x318d22),_0x218bfa(_0x23329d,_0x4b164a,_0x147a22,_0x4b164a['notifyWith']))):(_0x4133f0!==_0x147a22&&(_0x28184b=void 0x0,_0x12d5b4=[_0x1e4b58]),(_0x318d22||_0x4b164a['resolveWith'])(_0x28184b,_0x12d5b4));

}
},_0x5233ad=_0x318d22?_0x2967c2:function(){
try{
_0x2967c2();

}catch(_0x3dcf10){
_0x599c92['Deferred']['exceptionHook']&&_0x599c92['Deferred']['exceptionHook'](_0x3dcf10,_0x5233ad['stackTrace']),_0xb42976+0x1>=_0x23329d&&(_0x4133f0!==_0x1557fd&&(_0x28184b=void 0x0,_0x12d5b4=[_0x3dcf10]),_0x4b164a['rejectWith'](_0x28184b,_0x12d5b4));

}
};
_0xb42976?_0x5233ad():(_0x599c92['Deferred']['getStackHook']&&(_0x5233ad['stackTrace']=_0x599c92['Deferred']['getStackHook']()),_0x34d3ab['setTimeout'](_0x5233ad));

};

}var _0x23329d=0x0;
return _0x599c92['Deferred'](function(_0x154602){
_0x35e58e[0x0][0x3]['add'](_0x218bfa(0x0,_0x154602,_0x599c92['isFunction'](_0x532404)?_0x532404:_0x147a22,_0x154602['notifyWith']));
_0x35e58e[0x1][0x3]['add'](_0x218bfa(0x0,_0x154602,_0x599c92['isFunction'](_0x5041df)?_0x5041df:_0x147a22));
_0x35e58e[0x2][0x3]['add'](_0x218bfa(0x0,_0x154602,_0x599c92['isFunction'](_0x11fda7)?_0x11fda7:_0x1557fd));

})['promise']();

},'promise':function(_0x94a0ad){
return null!=_0x94a0ad?_0x599c92['extend'](_0x94a0ad,_0x47739e):_0x47739e;

}
},_0x42aa44={

};
return _0x599c92['each'](_0x35e58e,function(_0x568b34,_0x4914ed){
var _0x5bfa69=_0x4914ed[0x2],_0x24a0dc=_0x4914ed[0x5];
_0x47739e[_0x4914ed[0x1]]=_0x5bfa69['add'];
_0x24a0dc&&_0x5bfa69['add'](function(){
_0x9bda9c=_0x24a0dc;

},_0x35e58e[0x3-_0x568b34][0x2]['disable'],_0x35e58e[0x0][0x2]['lock']);
_0x5bfa69['add'](_0x4914ed[0x3]['fire']);
_0x42aa44[_0x4914ed[0x0]]=function(){
return _0x42aa44[_0x4914ed[0x0]+'With'](this===_0x42aa44?void 0x0:this,arguments),this;

};
_0x42aa44[_0x4914ed[0x0]+'With']=_0x5bfa69['fireWith'];

}),_0x47739e['promise'](_0x42aa44),_0x234192&&_0x234192['call'](_0x42aa44,_0x42aa44),_0x42aa44;

},'when':function(_0x4e016d){
var _0x52572a=arguments['length'],_0x454a91=_0x52572a,_0x494581=Array(_0x454a91),_0x57ba77=_0x429ff0['call'](arguments),_0x567ce0=_0x599c92['Deferred'](),_0x457284=function(_0x359dd4){
return function(_0x24e716){
_0x494581[_0x359dd4]=this;
_0x57ba77[_0x359dd4]=0x1<arguments['length']?_0x429ff0['call'](arguments):_0x24e716;
--_0x52572a||_0x567ce0['resolveWith'](_0x494581,_0x57ba77);

};

};
if(0x1>=_0x52572a&&(_0x5df798(_0x4e016d,_0x567ce0['done'](_0x457284(_0x454a91))['resolve'],_0x567ce0['reject'],!_0x52572a),'pending'===_0x567ce0['state']()||_0x599c92['isFunction'](_0x57ba77[_0x454a91]&&_0x57ba77[_0x454a91]['then'])))return _0x567ce0['then']();
for(;
_0x454a91--;
)_0x5df798(_0x57ba77[_0x454a91],_0x457284(_0x454a91),_0x567ce0['reject']);
return _0x567ce0['promise']();

}
});
var _0x25ecc7=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x599c92['Deferred']['exceptionHook']=function(_0x33f6c2,_0x2b78ee){
_0x34d3ab['console']&&_0x34d3ab['console']['warn']&&_0x33f6c2&&_0x25ecc7['test'](_0x33f6c2['name'])&&_0x34d3ab['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x33f6c2['message'],_0x33f6c2['stack'],_0x2b78ee);

};
_0x599c92['readyException']=function(_0x5e63a6){
_0x34d3ab['setTimeout'](function(){
throw _0x5e63a6;

});

};
var _0x315637=_0x599c92['Deferred']();
_0x599c92['fn']['ready']=function(_0x66cc0c){
return _0x315637['then'](_0x66cc0c)['catch'](function(_0xdd5a2a){
_0x599c92['readyException'](_0xdd5a2a);

}),this;

};
_0x599c92['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x9eae1f){
(!0x0===_0x9eae1f?--_0x599c92['readyWait']:_0x599c92['isReady'])||(_0x599c92['isReady']=!0x0,!0x0!==_0x9eae1f&&0x0<--_0x599c92['readyWait']||_0x315637['resolveWith'](_0x27ccaf,[_0x599c92]));

}
});
_0x599c92['ready']['then']=_0x315637['then'];
'complete'===_0x27ccaf['readyState']||'loading'!==_0x27ccaf['readyState']&&!_0x27ccaf['documentElement']['doScroll']?_0x34d3ab['setTimeout'](_0x599c92['ready']):(_0x27ccaf['addEventListener']('DOMContentLoaded',_0x3e2ca2),_0x34d3ab['addEventListener']('load',_0x3e2ca2));
var _0x10f7ba=function(_0x47dd01,_0x5c84ae,_0x25987b,_0x3d897f,_0x226439,_0x45c9e0,_0x330231){
var _0x3d8d24=0x0,_0x2f8545=_0x47dd01['length'],_0x3f4f6b=null==_0x25987b;
if('object'===_0x599c92['type'](_0x25987b))for(_0x3d8d24 in(_0x226439=!0x0,_0x25987b))_0x10f7ba(_0x47dd01,_0x5c84ae,_0x3d8d24,_0x25987b[_0x3d8d24],!0x0,_0x45c9e0,_0x330231);
else if(void 0x0!==_0x3d897f&&(_0x226439=!0x0,_0x599c92['isFunction'](_0x3d897f)||(_0x330231=!0x0),_0x3f4f6b&&(_0x330231?(_0x5c84ae['call'](_0x47dd01,_0x3d897f),_0x5c84ae=null):(_0x3f4f6b=_0x5c84ae,_0x5c84ae=function(_0x192ee1,_0x32c93e,_0x340aa8){
return _0x3f4f6b['call'](_0x599c92(_0x192ee1),_0x340aa8);

})),_0x5c84ae))for(;
_0x3d8d24<_0x2f8545;
_0x3d8d24++)_0x5c84ae(_0x47dd01[_0x3d8d24],_0x25987b,_0x330231?_0x3d897f:_0x3d897f['call'](_0x47dd01[_0x3d8d24],_0x3d8d24,_0x5c84ae(_0x47dd01[_0x3d8d24],_0x25987b)));
return _0x226439?_0x47dd01:_0x3f4f6b?_0x5c84ae['call'](_0x47dd01):_0x2f8545?_0x5c84ae(_0x47dd01[0x0],_0x25987b):_0x45c9e0;

},_0x1d1590=function(_0x3e4995){
return 0x1===_0x3e4995['nodeType']||0x9===_0x3e4995['nodeType']||!+_0x3e4995['nodeType'];

};
_0x46094c['uid']=0x1;
_0x46094c['prototype']={
'cache':function(_0x306891){
var _0x3d9c29=_0x306891[this['expando']];
return _0x3d9c29||(_0x3d9c29={

},_0x1d1590(_0x306891)&&(_0x306891['nodeType']?_0x306891[this['expando']]=_0x3d9c29:Object['defineProperty'](_0x306891,this['expando'],{
'value':_0x3d9c29,'configurable':!0x0
}))),_0x3d9c29;

},'set':function(_0x24e0ef,_0x37de46,_0x5d1d65){
var _0x129ef2;
_0x24e0ef=this['cache'](_0x24e0ef);
if('string'==typeof _0x37de46)_0x24e0ef[_0x599c92['camelCase'](_0x37de46)]=_0x5d1d65;
else for(_0x129ef2 in _0x37de46)_0x24e0ef[_0x599c92['camelCase'](_0x129ef2)]=_0x37de46[_0x129ef2];
return _0x24e0ef;

},'get':function(_0x57fba0,_0x569cd4){
return void 0x0===_0x569cd4?this['cache'](_0x57fba0):_0x57fba0[this['expando']]&&_0x57fba0[this['expando']][_0x599c92['camelCase'](_0x569cd4)];

},'access':function(_0x46353b,_0xde1f51,_0x5c5470){
return void 0x0===_0xde1f51||_0xde1f51&&'string'==typeof _0xde1f51&&void 0x0===_0x5c5470?this['get'](_0x46353b,_0xde1f51):(this['set'](_0x46353b,_0xde1f51,_0x5c5470),void 0x0!==_0x5c5470?_0x5c5470:_0xde1f51);

},'remove':function(_0x2a8295,_0x34b3c0){
var _0x1e3ebe,_0x3ed5a2=_0x2a8295[this['expando']];
if(void 0x0!==_0x3ed5a2){
if(void 0x0!==_0x34b3c0){
Array['isArray'](_0x34b3c0)?_0x34b3c0=_0x34b3c0['map'](_0x599c92['camelCase']):(_0x34b3c0=_0x599c92['camelCase'](_0x34b3c0),_0x34b3c0=_0x34b3c0 in _0x3ed5a2?[_0x34b3c0]:_0x34b3c0['match'](_0x60894f)||[]);
for(_0x1e3ebe=_0x34b3c0['length'];
_0x1e3ebe--;
)delete _0x3ed5a2[_0x34b3c0[_0x1e3ebe]];

}(void 0x0===_0x34b3c0||_0x599c92['isEmptyObject'](_0x3ed5a2))&&(_0x2a8295['nodeType']?_0x2a8295[this['expando']]=void 0x0:delete _0x2a8295[this['expando']]);

}
},'hasData':function(_0xd12903){
_0xd12903=_0xd12903[this['expando']];
return void 0x0!==_0xd12903&&!_0x599c92['isEmptyObject'](_0xd12903);

}
};
var _0x517b88=new _0x46094c(),_0x582bdc=new _0x46094c(),_0x3237b0=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x132628=/[A-Z]/g;
_0x599c92['extend']({
'hasData':function(_0x5b7771){
return _0x582bdc['hasData'](_0x5b7771)||_0x517b88['hasData'](_0x5b7771);

},'data':function(_0x3d1821,_0x17892b,_0x872c7d){
return _0x582bdc['access'](_0x3d1821,_0x17892b,_0x872c7d);

},'removeData':function(_0x18be85,_0x8e9758){
_0x582bdc['remove'](_0x18be85,_0x8e9758);

},'_data':function(_0xb8e1fb,_0x207b4d,_0x2c6a32){
return _0x517b88['access'](_0xb8e1fb,_0x207b4d,_0x2c6a32);

},'_removeData':function(_0x2488c0,_0x89cd13){
_0x517b88['remove'](_0x2488c0,_0x89cd13);

}
});
_0x599c92['fn']['extend']({
'data':function(_0x31df6e,_0x210be7){
var _0x1dce05,_0x3bcd6f,_0x558833,_0x261b02=this[0x0],_0x96f99d=_0x261b02&&_0x261b02['attributes'];
if(void 0x0===_0x31df6e){
if(this['length']&&(_0x558833=_0x582bdc['get'](_0x261b02),0x1===_0x261b02['nodeType']&&!_0x517b88['get'](_0x261b02,'hasDataAttrs'))){
for(_0x1dce05=_0x96f99d['length'];
_0x1dce05--;
)_0x96f99d[_0x1dce05]&&(_0x3bcd6f=_0x96f99d[_0x1dce05]['name'],0x0===_0x3bcd6f['indexOf']('data-')&&(_0x3bcd6f=_0x599c92['camelCase'](_0x3bcd6f['slice'](0x5)),_0x24b45a(_0x261b02,_0x3bcd6f,_0x558833[_0x3bcd6f])));
_0x517b88['set'](_0x261b02,'hasDataAttrs',!0x0);

}return _0x558833;

}return'object'==typeof _0x31df6e?this['each'](function(){
_0x582bdc['set'](this,_0x31df6e);

}):_0x10f7ba(this,function(_0x2a88e8){
var _0x5116dd;
if(_0x261b02&&void 0x0===_0x2a88e8){
if((_0x5116dd=_0x582bdc['get'](_0x261b02,_0x31df6e),void 0x0!==_0x5116dd)||(_0x5116dd=_0x24b45a(_0x261b02,_0x31df6e),void 0x0!==_0x5116dd))return _0x5116dd;

}else this['each'](function(){
_0x582bdc['set'](this,_0x31df6e,_0x2a88e8);

});

},null,_0x210be7,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x17f178){
return this['each'](function(){
_0x582bdc['remove'](this,_0x17f178);

});

}
});
_0x599c92['extend']({
'queue':function(_0xbe69ec,_0x39324c,_0x2de78e){
var _0x102d29;
if(_0xbe69ec)return _0x39324c=(_0x39324c||'fx')+'queue',_0x102d29=_0x517b88['get'](_0xbe69ec,_0x39324c),_0x2de78e&&(!_0x102d29||Array['isArray'](_0x2de78e)?_0x102d29=_0x517b88['access'](_0xbe69ec,_0x39324c,_0x599c92['makeArray'](_0x2de78e)):_0x102d29['push'](_0x2de78e)),_0x102d29||[];

},'dequeue':function(_0x18d8f7,_0x3bae95){
_0x3bae95=_0x3bae95||'fx';
var _0x92f3e4=_0x599c92['queue'](_0x18d8f7,_0x3bae95),_0x53a6e6=_0x92f3e4['length'],_0xf8d763=_0x92f3e4['shift'](),_0x1fe42d=_0x599c92['_queueHooks'](_0x18d8f7,_0x3bae95),_0x1a6605=function(){
_0x599c92['dequeue'](_0x18d8f7,_0x3bae95);

};
'inprogress'===_0xf8d763&&(_0xf8d763=_0x92f3e4['shift'](),_0x53a6e6--);
_0xf8d763&&('fx'===_0x3bae95&&_0x92f3e4['unshift']('inprogress'),delete _0x1fe42d['stop'],_0xf8d763['call'](_0x18d8f7,_0x1a6605,_0x1fe42d));
!_0x53a6e6&&_0x1fe42d&&_0x1fe42d['empty']['fire']();

},'_queueHooks':function(_0x4e1802,_0x300cee){
var _0x15d94b=_0x300cee+'queueHooks';
return _0x517b88['get'](_0x4e1802,_0x15d94b)||_0x517b88['access'](_0x4e1802,_0x15d94b,{
'empty':_0x599c92['Callbacks']('once\x20memory')['add'](function(){
_0x517b88['remove'](_0x4e1802,[_0x300cee+'queue',_0x15d94b]);

})
});

}
});
_0x599c92['fn']['extend']({
'queue':function(_0x486409,_0x319c94){
var _0x2d7eba=0x2;
return'string'!=typeof _0x486409&&(_0x319c94=_0x486409,_0x486409='fx',_0x2d7eba--),arguments['length']<_0x2d7eba?_0x599c92['queue'](this[0x0],_0x486409):void 0x0===_0x319c94?this:this['each'](function(){
var _0x366e05=_0x599c92['queue'](this,_0x486409,_0x319c94);
_0x599c92['_queueHooks'](this,_0x486409);
'fx'===_0x486409&&'inprogress'!==_0x366e05[0x0]&&_0x599c92['dequeue'](this,_0x486409);

});

},'dequeue':function(_0x4de779){
return this['each'](function(){
_0x599c92['dequeue'](this,_0x4de779);

});

},'clearQueue':function(_0x4a0a42){
return this['queue'](_0x4a0a42||'fx',[]);

},'promise':function(_0x111ab5,_0x16e8f2){
var _0x5e0f76,_0x754e05=0x1,_0x3f107b=_0x599c92['Deferred'](),_0x498d83=this,_0x247f17=this['length'],_0x295ea0=function(){
--_0x754e05||_0x3f107b['resolveWith'](_0x498d83,[_0x498d83]);

};
'string'!=typeof _0x111ab5&&(_0x16e8f2=_0x111ab5,_0x111ab5=void 0x0);
for(_0x111ab5=_0x111ab5||'fx';
_0x247f17--;
)(_0x5e0f76=_0x517b88['get'](_0x498d83[_0x247f17],_0x111ab5+'queueHooks'))&&_0x5e0f76['empty']&&(_0x754e05++,_0x5e0f76['empty']['add'](_0x295ea0));
return _0x295ea0(),_0x3f107b['promise'](_0x16e8f2);

}
});
var _0x32c897=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x36ef9d=RegExp('^(?:([+-])=|)('+_0x32c897+')([a-z%]*)$','i'),_0x151518=['Top','Right','Bottom','Left'],_0x49dede=function(_0x165077,_0x1e0b1a){
return _0x165077=_0x1e0b1a||_0x165077,'none'===_0x165077['style']['display']||''===_0x165077['style']['display']&&_0x599c92['contains'](_0x165077['ownerDocument'],_0x165077)&&'none'===_0x599c92['css'](_0x165077,'display');

},_0x2da41d=function(_0x4cb3f1,_0x3cf366,_0x2829f2,_0x10b93d){
var _0x502854,_0x534c7a={

};
for(_0x502854 in _0x3cf366)_0x534c7a[_0x502854]=_0x4cb3f1['style'][_0x502854],_0x4cb3f1['style'][_0x502854]=_0x3cf366[_0x502854];
_0x2829f2=_0x2829f2['apply'](_0x4cb3f1,_0x10b93d||[]);
for(_0x502854 in _0x3cf366)_0x4cb3f1['style'][_0x502854]=_0x534c7a[_0x502854];
return _0x2829f2;

},_0x1d3ce6={

};
_0x599c92['fn']['extend']({
'show':function(){
return _0x41c109(this,!0x0);

},'hide':function(){
return _0x41c109(this);

},'toggle':function(_0x4fd9c0){
return'boolean'==typeof _0x4fd9c0?_0x4fd9c0?this['show']():this['hide']():this['each'](function(){
_0x49dede(this)?_0x599c92(this)['show']():_0x599c92(this)['hide']();

});

}
});
var _0x109f22=/^(?:checkbox|radio)$/i,_0x4f18e7=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x34371e=/^$|\/(?:java|ecma)script/i,_0x4885c8={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x4885c8['optgroup']=_0x4885c8['option'];
_0x4885c8['tbody']=_0x4885c8['tfoot']=_0x4885c8['colgroup']=_0x4885c8['caption']=_0x4885c8['thead'];
_0x4885c8['th']=_0x4885c8['td'];
var _0x2267e5=/<|&#?\w+;
/,_0x340a65=_0x27ccaf['createDocumentFragment']()['appendChild'](_0x27ccaf['createElement']('div')),_0xbf4b7f=_0x27ccaf['createElement']('input');
_0xbf4b7f['setAttribute']('type','radio');
_0xbf4b7f['setAttribute']('checked','checked');
_0xbf4b7f['setAttribute']('name','t');
_0x340a65['appendChild'](_0xbf4b7f);
_0x1a572f['checkClone']=_0x340a65['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x340a65['innerHTML']='<textarea>x</textarea>';
_0x1a572f['noCloneChecked']=!!_0x340a65['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x561b4f=_0x27ccaf['documentElement'],_0x16cc64=/^key/,_0x196355=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x187ffb=/^([^.]*)(?:\.(.+)|)/;
_0x599c92['event']={
'global':{

},'add':function(_0x14fa1e,_0xf2c895,_0xe8baf3,_0x294d7c,_0x4bf02d){
var _0x4608a1,_0x22ce28,_0x361fde,_0x2bbd03,_0x16ad6e,_0x226977,_0x1d5490,_0x485e8a,_0x290936,_0x5c560f;
if(_0x16ad6e=_0x517b88['get'](_0x14fa1e)){
_0xe8baf3['handler']&&(_0x4608a1=_0xe8baf3,_0xe8baf3=_0x4608a1['handler'],_0x4bf02d=_0x4608a1['selector']);
_0x4bf02d&&_0x599c92['find']['matchesSelector'](_0x561b4f,_0x4bf02d);
_0xe8baf3['guid']||(_0xe8baf3['guid']=_0x599c92['guid']++);
(_0x2bbd03=_0x16ad6e['events'])||(_0x2bbd03=_0x16ad6e['events']={

});
(_0x22ce28=_0x16ad6e['handle'])||(_0x22ce28=_0x16ad6e['handle']=function(_0x2269f0){
return'undefined'!=typeof _0x599c92&&_0x599c92['event']['triggered']!==_0x2269f0['type']?_0x599c92['event']['dispatch']['apply'](_0x14fa1e,arguments):void 0x0;

});
_0xf2c895=(_0xf2c895||'')['match'](_0x60894f)||[''];
for(_0x16ad6e=_0xf2c895['length'];
_0x16ad6e--;
)_0x361fde=_0x187ffb['exec'](_0xf2c895[_0x16ad6e])||[],_0x290936=_0x5c560f=_0x361fde[0x1],_0x361fde=(_0x361fde[0x2]||'')['split']('.')['sort'](),_0x290936&&(_0x1d5490=_0x599c92['event']['special'][_0x290936]||{

},_0x290936=(_0x4bf02d?_0x1d5490['delegateType']:_0x1d5490['bindType'])||_0x290936,_0x1d5490=_0x599c92['event']['special'][_0x290936]||{

},_0x226977=_0x599c92['extend']({
'type':_0x290936,'origType':_0x5c560f,'data':_0x294d7c,'handler':_0xe8baf3,'guid':_0xe8baf3['guid'],'selector':_0x4bf02d,'needsContext':_0x4bf02d&&_0x599c92['expr']['match']['needsContext']['test'](_0x4bf02d),'namespace':_0x361fde['join']('.')
},_0x4608a1),(_0x485e8a=_0x2bbd03[_0x290936])||(_0x485e8a=_0x2bbd03[_0x290936]=[],_0x485e8a['delegateCount']=0x0,_0x1d5490['setup']&&!0x1!==_0x1d5490['setup']['call'](_0x14fa1e,_0x294d7c,_0x361fde,_0x22ce28)||_0x14fa1e['addEventListener']&&_0x14fa1e['addEventListener'](_0x290936,_0x22ce28)),_0x1d5490['add']&&(_0x1d5490['add']['call'](_0x14fa1e,_0x226977),_0x226977['handler']['guid']||(_0x226977['handler']['guid']=_0xe8baf3['guid'])),_0x4bf02d?_0x485e8a['splice'](_0x485e8a['delegateCount']++,0x0,_0x226977):_0x485e8a['push'](_0x226977),_0x599c92['event']['global'][_0x290936]=!0x0);

}
},'remove':function(_0x4b6f31,_0x1b30ac,_0x56b5d1,_0x146302,_0x1fe8e8){
var _0x317abb,_0x12097d,_0xc94f3f,_0x2bf00a,_0x3e8a86,_0x2afe0e,_0x3e1b5e,_0x579380,_0x329245,_0x54c3a3,_0x3554af,_0x39d3e6=_0x517b88['hasData'](_0x4b6f31)&&_0x517b88['get'](_0x4b6f31);
if(_0x39d3e6&&(_0x2bf00a=_0x39d3e6['events'])){
_0x1b30ac=(_0x1b30ac||'')['match'](_0x60894f)||[''];
for(_0x3e8a86=_0x1b30ac['length'];
_0x3e8a86--;
)if(_0xc94f3f=_0x187ffb['exec'](_0x1b30ac[_0x3e8a86])||[],_0x329245=_0x3554af=_0xc94f3f[0x1],_0x54c3a3=(_0xc94f3f[0x2]||'')['split']('.')['sort'](),_0x329245){
_0x3e1b5e=_0x599c92['event']['special'][_0x329245]||{

};
_0x329245=(_0x146302?_0x3e1b5e['delegateType']:_0x3e1b5e['bindType'])||_0x329245;
_0x579380=_0x2bf00a[_0x329245]||[];
_0xc94f3f=_0xc94f3f[0x2]&&RegExp('(^|\x5c.)'+_0x54c3a3['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x12097d=_0x317abb=_0x579380['length'];
_0x317abb--;
)_0x2afe0e=_0x579380[_0x317abb],!_0x1fe8e8&&_0x3554af!==_0x2afe0e['origType']||_0x56b5d1&&_0x56b5d1['guid']!==_0x2afe0e['guid']||_0xc94f3f&&!_0xc94f3f['test'](_0x2afe0e['namespace'])||_0x146302&&_0x146302!==_0x2afe0e['selector']&&('**'!==_0x146302||!_0x2afe0e['selector'])||(_0x579380['splice'](_0x317abb,0x1),_0x2afe0e['selector']&&_0x579380['delegateCount']--,_0x3e1b5e['remove']&&_0x3e1b5e['remove']['call'](_0x4b6f31,_0x2afe0e));
_0x12097d&&!_0x579380['length']&&(_0x3e1b5e['teardown']&&!0x1!==_0x3e1b5e['teardown']['call'](_0x4b6f31,_0x54c3a3,_0x39d3e6['handle'])||_0x599c92['removeEvent'](_0x4b6f31,_0x329245,_0x39d3e6['handle']),delete _0x2bf00a[_0x329245]);

}else for(_0x329245 in _0x2bf00a)_0x599c92['event']['remove'](_0x4b6f31,_0x329245+_0x1b30ac[_0x3e8a86],_0x56b5d1,_0x146302,!0x0);
_0x599c92['isEmptyObject'](_0x2bf00a)&&_0x517b88['remove'](_0x4b6f31,'handle\x20events');

}
},'dispatch':function(_0x1eb5d9){
var _0x4cd470=_0x599c92['event']['fix'](_0x1eb5d9),_0x4cd269,_0x51b1e8,_0x5a5377,_0x1f1158,_0x370a56,_0x56289c,_0x3d753a=Array(arguments['length']);
_0x51b1e8=(_0x517b88['get'](this,'events')||{

})[_0x4cd470['type']]||[];
var _0xaef6e5=_0x599c92['event']['special'][_0x4cd470['type']]||{

};
_0x3d753a[0x0]=_0x4cd470;
for(_0x4cd269=0x1;
_0x4cd269<arguments['length'];
_0x4cd269++)_0x3d753a[_0x4cd269]=arguments[_0x4cd269];
if(_0x4cd470['delegateTarget']=this,!_0xaef6e5['preDispatch']||!0x1!==_0xaef6e5['preDispatch']['call'](this,_0x4cd470)){
_0x56289c=_0x599c92['event']['handlers']['call'](this,_0x4cd470,_0x51b1e8);
for(_0x4cd269=0x0;
(_0x1f1158=_0x56289c[_0x4cd269++])&&!_0x4cd470['isPropagationStopped']();
){
_0x4cd470['currentTarget']=_0x1f1158['elem'];
for(_0x51b1e8=0x0;
(_0x370a56=_0x1f1158['handlers'][_0x51b1e8++])&&!_0x4cd470['isImmediatePropagationStopped']();
)_0x4cd470['rnamespace']&&!_0x4cd470['rnamespace']['test'](_0x370a56['namespace'])||(_0x4cd470['handleObj']=_0x370a56,_0x4cd470['data']=_0x370a56['data'],_0x5a5377=((_0x599c92['event']['special'][_0x370a56['origType']]||{

})['handle']||_0x370a56['handler'])['apply'](_0x1f1158['elem'],_0x3d753a),void 0x0!==_0x5a5377&&!0x1===(_0x4cd470['result']=_0x5a5377)&&(_0x4cd470['preventDefault'](),_0x4cd470['stopPropagation']()));

}return _0xaef6e5['postDispatch']&&_0xaef6e5['postDispatch']['call'](this,_0x4cd470),_0x4cd470['result'];

}
},'handlers':function(_0x28def2,_0x2b149f){
var _0x16c5f0,_0x7cde99,_0x49a3e2,_0xc68aa6,_0x298c62,_0x4c3895=[],_0xa58abb=_0x2b149f['delegateCount'],_0x2c031f=_0x28def2['target'];
if(_0xa58abb&&_0x2c031f['nodeType']&&!('click'===_0x28def2['type']&&0x1<=_0x28def2['button']))for(;
_0x2c031f!==this;
_0x2c031f=_0x2c031f['parentNode']||this)if(0x1===_0x2c031f['nodeType']&&('click'!==_0x28def2['type']||!0x0!==_0x2c031f['disabled'])){
_0xc68aa6=[];
_0x298c62={

};
for(_0x16c5f0=0x0;
_0x16c5f0<_0xa58abb;
_0x16c5f0++)_0x7cde99=_0x2b149f[_0x16c5f0],_0x49a3e2=_0x7cde99['selector']+'\x20',void 0x0===_0x298c62[_0x49a3e2]&&(_0x298c62[_0x49a3e2]=_0x7cde99['needsContext']?-0x1<_0x599c92(_0x49a3e2,this)['index'](_0x2c031f):_0x599c92['find'](_0x49a3e2,this,null,[_0x2c031f])['length']),_0x298c62[_0x49a3e2]&&_0xc68aa6['push'](_0x7cde99);
_0xc68aa6['length']&&_0x4c3895['push']({
'elem':_0x2c031f,'handlers':_0xc68aa6
});

}return _0x2c031f=this,_0xa58abb<_0x2b149f['length']&&_0x4c3895['push']({
'elem':_0x2c031f,'handlers':_0x2b149f['slice'](_0xa58abb)
}),_0x4c3895;

},'addProp':function(_0x2fd6b4,_0x595565){
Object['defineProperty'](_0x599c92['Event']['prototype'],_0x2fd6b4,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x599c92['isFunction'](_0x595565)?function(){
if(this['originalEvent'])return _0x595565(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x2fd6b4];

},'set':function(_0x2f22d5){
Object['defineProperty'](this,_0x2fd6b4,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x2f22d5
});

}
});

},'fix':function(_0x4d44ad){
return _0x4d44ad[_0x599c92['expando']]?_0x4d44ad:new _0x599c92['Event'](_0x4d44ad);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x2256f0()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x2256f0()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x5310c6(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x11a7b8){
return _0x5310c6(_0x11a7b8['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x877d8f){
void 0x0!==_0x877d8f['result']&&_0x877d8f['originalEvent']&&(_0x877d8f['originalEvent']['returnValue']=_0x877d8f['result']);

}
}
}
};
_0x599c92['removeEvent']=function(_0x4d2e10,_0x200ad0,_0x2dee7a){
_0x4d2e10['removeEventListener']&&_0x4d2e10['removeEventListener'](_0x200ad0,_0x2dee7a);

};
_0x599c92['Event']=function(_0x37b367,_0x4a08a5){
return this instanceof _0x599c92['Event']?(_0x37b367&&_0x37b367['type']?(this['originalEvent']=_0x37b367,this['type']=_0x37b367['type'],this['isDefaultPrevented']=_0x37b367['defaultPrevented']||void 0x0===_0x37b367['defaultPrevented']&&!0x1===_0x37b367['returnValue']?_0x127473:_0x543ae9,this['target']=_0x37b367['target']&&0x3===_0x37b367['target']['nodeType']?_0x37b367['target']['parentNode']:_0x37b367['target'],this['currentTarget']=_0x37b367['currentTarget'],this['relatedTarget']=_0x37b367['relatedTarget']):this['type']=_0x37b367,_0x4a08a5&&_0x599c92['extend'](this,_0x4a08a5),this['timeStamp']=_0x37b367&&_0x37b367['timeStamp']||_0x599c92['now'](),void(this[_0x599c92['expando']]=!0x0)):new _0x599c92['Event'](_0x37b367,_0x4a08a5);

};
_0x599c92['Event']['prototype']={
'constructor':_0x599c92['Event'],'isDefaultPrevented':_0x543ae9,'isPropagationStopped':_0x543ae9,'isImmediatePropagationStopped':_0x543ae9,'isSimulated':!0x1,'preventDefault':function(){
var _0x1e35a6=this['originalEvent'];
this['isDefaultPrevented']=_0x127473;
_0x1e35a6&&!this['isSimulated']&&_0x1e35a6['preventDefault']();

},'stopPropagation':function(){
var _0x372710=this['originalEvent'];
this['isPropagationStopped']=_0x127473;
_0x372710&&!this['isSimulated']&&_0x372710['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x6798ec=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x127473;
_0x6798ec&&!this['isSimulated']&&_0x6798ec['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x599c92['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x2bb569){
var _0x2a2084=_0x2bb569['button'];
return null==_0x2bb569['which']&&_0x16cc64['test'](_0x2bb569['type'])?null!=_0x2bb569['charCode']?_0x2bb569['charCode']:_0x2bb569['keyCode']:!_0x2bb569['which']&&void 0x0!==_0x2a2084&&_0x196355['test'](_0x2bb569['type'])?0x1&_0x2a2084?0x1:0x2&_0x2a2084?0x3:0x4&_0x2a2084?0x2:0x0:_0x2bb569['which'];

}
},_0x599c92['event']['addProp']);
_0x599c92['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x5efed8,_0x5e0a7b){
_0x599c92['event']['special'][_0x5efed8]={
'delegateType':_0x5e0a7b,'bindType':_0x5e0a7b,'handle':function(_0x464658){
var _0x39e147,_0x5c055d=_0x464658['relatedTarget'],_0x538b2e=_0x464658['handleObj'];
return _0x5c055d&&(_0x5c055d===this||_0x599c92['contains'](this,_0x5c055d))||(_0x464658['type']=_0x538b2e['origType'],_0x39e147=_0x538b2e['handler']['apply'](this,arguments),_0x464658['type']=_0x5e0a7b),_0x39e147;

}
};

});
_0x599c92['fn']['extend']({
'on':function(_0x4bcc41,_0x1d42d2,_0x39fdb5,_0x37e3d1){
return _0x58cb26(this,_0x4bcc41,_0x1d42d2,_0x39fdb5,_0x37e3d1);

},'one':function(_0x418f4b,_0x281a2b,_0x30dd51,_0x5bdd8c){
return _0x58cb26(this,_0x418f4b,_0x281a2b,_0x30dd51,_0x5bdd8c,0x1);

},'off':function(_0x4d30aa,_0x2d84dc,_0xfca029){
var _0x233549,_0x43fbd7;
if(_0x4d30aa&&_0x4d30aa['preventDefault']&&_0x4d30aa['handleObj'])return _0x233549=_0x4d30aa['handleObj'],_0x599c92(_0x4d30aa['delegateTarget'])['off'](_0x233549['namespace']?_0x233549['origType']+'.'+_0x233549['namespace']:_0x233549['origType'],_0x233549['selector'],_0x233549['handler']),this;
if('object'==typeof _0x4d30aa){
for(_0x43fbd7 in _0x4d30aa)this['off'](_0x43fbd7,_0x2d84dc,_0x4d30aa[_0x43fbd7]);
return this;

}return!0x1!==_0x2d84dc&&'function'!=typeof _0x2d84dc||(_0xfca029=_0x2d84dc,_0x2d84dc=void 0x0),!0x1===_0xfca029&&(_0xfca029=_0x543ae9),this['each'](function(){
_0x599c92['event']['remove'](this,_0x4d30aa,_0xfca029,_0x2d84dc);

});

}
});
var _0x3cdea1=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x1f6aba=/<script|<style|<link/i,_0x3fe8d3=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x110956=/^true\/(.*)/,_0x450a81=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x599c92['extend']({
'htmlPrefilter':function(_0x28a3dc){
return _0x28a3dc['replace'](_0x3cdea1,'<$1></$2>');

},'clone':function(_0x514187,_0x2d4f92,_0x296ae4){
var _0x88adeb,_0x23ad96,_0x178cdf,_0x3f4e5e,_0x3333c6=_0x514187['cloneNode'](!0x0),_0x33d73d=_0x599c92['contains'](_0x514187['ownerDocument'],_0x514187);
if(!_0x1a572f['noCloneChecked']&&!(0x1!==_0x514187['nodeType']&&0xb!==_0x514187['nodeType']||_0x599c92['isXMLDoc'](_0x514187))){
_0x3f4e5e=_0x3f0b03(_0x3333c6);
_0x178cdf=_0x3f0b03(_0x514187);
_0x88adeb=0x0;
for(_0x23ad96=_0x178cdf['length'];
_0x88adeb<_0x23ad96;
_0x88adeb++){
var _0xb0f7f1=_0x178cdf[_0x88adeb],_0x17211a=_0x3f4e5e[_0x88adeb],_0x2dac6c=_0x17211a['nodeName']['toLowerCase']();
'input'===_0x2dac6c&&_0x109f22['test'](_0xb0f7f1['type'])?_0x17211a['checked']=_0xb0f7f1['checked']:'input'!==_0x2dac6c&&'textarea'!==_0x2dac6c||(_0x17211a['defaultValue']=_0xb0f7f1['defaultValue']);

}
}if(_0x2d4f92)if(_0x296ae4){
_0x178cdf=_0x178cdf||_0x3f0b03(_0x514187);
_0x3f4e5e=_0x3f4e5e||_0x3f0b03(_0x3333c6);
_0x88adeb=0x0;
for(_0x23ad96=_0x178cdf['length'];
_0x88adeb<_0x23ad96;
_0x88adeb++)_0xfeaebb(_0x178cdf[_0x88adeb],_0x3f4e5e[_0x88adeb]);

}else _0xfeaebb(_0x514187,_0x3333c6);
return _0x3f4e5e=_0x3f0b03(_0x3333c6,'script'),0x0<_0x3f4e5e['length']&&_0x3b725b(_0x3f4e5e,!_0x33d73d&&_0x3f0b03(_0x514187,'script')),_0x3333c6;

},'cleanData':function(_0x2d4495){
for(var _0x54f68a,_0x13dff4,_0xbc5aec,_0x9eea72=_0x599c92['event']['special'],_0xa18db0=0x0;
void 0x0!==(_0x13dff4=_0x2d4495[_0xa18db0]);
_0xa18db0++)if(_0x1d1590(_0x13dff4)){
if(_0x54f68a=_0x13dff4[_0x517b88['expando']]){
if(_0x54f68a['events'])for(_0xbc5aec in _0x54f68a['events'])_0x9eea72[_0xbc5aec]?_0x599c92['event']['remove'](_0x13dff4,_0xbc5aec):_0x599c92['removeEvent'](_0x13dff4,_0xbc5aec,_0x54f68a['handle']);
_0x13dff4[_0x517b88['expando']]=void 0x0;

}_0x13dff4[_0x582bdc['expando']]&&(_0x13dff4[_0x582bdc['expando']]=void 0x0);

}
}
});
_0x599c92['fn']['extend']({
'detach':function(_0x2f5694){
return _0x4f83b0(this,_0x2f5694,!0x0);

},'remove':function(_0x29819b){
return _0x4f83b0(this,_0x29819b);

},'text':function(_0x37f62b){
return _0x10f7ba(this,function(_0x44d2b5){
return void 0x0===_0x44d2b5?_0x599c92['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x44d2b5);

});

},null,_0x37f62b,arguments['length']);

},'append':function(){
return _0x16096e(this,arguments,function(_0x8bd159){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x4f4aac(this,_0x8bd159)['appendChild'](_0x8bd159);

});

},'prepend':function(){
return _0x16096e(this,arguments,function(_0x2605c9){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x2905f5=_0x4f4aac(this,_0x2605c9);
_0x2905f5['insertBefore'](_0x2605c9,_0x2905f5['firstChild']);

}
});

},'before':function(){
return _0x16096e(this,arguments,function(_0x1c3b60){
this['parentNode']&&this['parentNode']['insertBefore'](_0x1c3b60,this);

});

},'after':function(){
return _0x16096e(this,arguments,function(_0x1cd256){
this['parentNode']&&this['parentNode']['insertBefore'](_0x1cd256,this['nextSibling']);

});

},'empty':function(){
for(var _0x3b3c9c,_0x31be9c=0x0;
null!=(_0x3b3c9c=this[_0x31be9c]);
_0x31be9c++)0x1===_0x3b3c9c['nodeType']&&(_0x599c92['cleanData'](_0x3f0b03(_0x3b3c9c,!0x1)),_0x3b3c9c['textContent']='');
return this;

},'clone':function(_0x226295,_0x2c94c9){
return _0x226295=null!=_0x226295&&_0x226295,_0x2c94c9=null==_0x2c94c9?_0x226295:_0x2c94c9,this['map'](function(){
return _0x599c92['clone'](this,_0x226295,_0x2c94c9);

});

},'html':function(_0x31c5af){
return _0x10f7ba(this,function(_0x1ad803){
var _0x31e432=this[0x0]||{

},_0x3f1dfb=0x0,_0x2cb8e6=this['length'];
if(void 0x0===_0x1ad803&&0x1===_0x31e432['nodeType'])return _0x31e432['innerHTML'];
if('string'==typeof _0x1ad803&&!_0x1f6aba['test'](_0x1ad803)&&!_0x4885c8[(_0x4f18e7['exec'](_0x1ad803)||['',''])[0x1]['toLowerCase']()]){
_0x1ad803=_0x599c92['htmlPrefilter'](_0x1ad803);
try{
for(;
_0x3f1dfb<_0x2cb8e6;
_0x3f1dfb++)_0x31e432=this[_0x3f1dfb]||{

},0x1===_0x31e432['nodeType']&&(_0x599c92['cleanData'](_0x3f0b03(_0x31e432,!0x1)),_0x31e432['innerHTML']=_0x1ad803);
_0x31e432=0x0;

}catch(_0x3f3100){

}
}_0x31e432&&this['empty']()['append'](_0x1ad803);

},null,_0x31c5af,arguments['length']);

},'replaceWith':function(){
var _0xb0d799=[];
return _0x16096e(this,arguments,function(_0x5d0552){
var _0x247430=this['parentNode'];
0x0>_0x599c92['inArray'](this,_0xb0d799)&&(_0x599c92['cleanData'](_0x3f0b03(this)),_0x247430&&_0x247430['replaceChild'](_0x5d0552,this));

},_0xb0d799);

}
});
_0x599c92['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x151cf6,_0x532983){
_0x599c92['fn'][_0x151cf6]=function(_0x153123){
for(var _0x30e582=[],_0x225799=_0x599c92(_0x153123),_0xbeaa1c=_0x225799['length']-0x1,_0x14b46e=0x0;
_0x14b46e<=_0xbeaa1c;
_0x14b46e++)_0x153123=_0x14b46e===_0xbeaa1c?this:this['clone'](!0x0),_0x599c92(_0x225799[_0x14b46e])[_0x532983](_0x153123),_0x49916c['apply'](_0x30e582,_0x153123['get']());
return this['pushStack'](_0x30e582);

};

});
var _0x3b4d50=/^margin/,_0x504a24=RegExp('^('+_0x32c897+')(?!px)[a-z%]+$','i'),_0x2d7289=function(_0x2cd9c6){
var _0x1d0131=_0x2cd9c6['ownerDocument']['defaultView'];
return _0x1d0131&&_0x1d0131['opener']||(_0x1d0131=_0x34d3ab),_0x1d0131['getComputedStyle'](_0x2cd9c6);

},_0x1e8b9d=function(){
if(_0x4f8cfc){
_0x4f8cfc['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x4f8cfc['innerHTML']='';
_0x561b4f['appendChild'](_0x13ec62);
var _0x175414=_0x34d3ab['getComputedStyle'](_0x4f8cfc);
_0x59fdc6='1%'!==_0x175414['top'];
_0x895b38='2px'===_0x175414['marginLeft'];
_0x166336='4px'===_0x175414['width'];
_0x4f8cfc['style']['marginRight']='50%';
_0x4dafb4='4px'===_0x175414['marginRight'];
_0x561b4f['removeChild'](_0x13ec62);
_0x4f8cfc=null;

}
},_0x59fdc6,_0x166336,_0x4dafb4,_0x895b38,_0x13ec62=_0x27ccaf['createElement']('div'),_0x4f8cfc=_0x27ccaf['createElement']('div');
_0x4f8cfc['style']&&(_0x4f8cfc['style']['backgroundClip']='content-box',_0x4f8cfc['cloneNode'](!0x0)['style']['backgroundClip']='',_0x1a572f['clearCloneStyle']='content-box'===_0x4f8cfc['style']['backgroundClip'],_0x13ec62['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x13ec62['appendChild'](_0x4f8cfc),_0x599c92['extend'](_0x1a572f,{
'pixelPosition':function(){
return _0x1e8b9d(),_0x59fdc6;

},'boxSizingReliable':function(){
return _0x1e8b9d(),_0x166336;

},'pixelMarginRight':function(){
return _0x1e8b9d(),_0x4dafb4;

},'reliableMarginLeft':function(){
return _0x1e8b9d(),_0x895b38;

}
}));
!0x0;
var _0x20037f=/^(none|table(?!-c[ea]).+)/,_0x1b4cc8=/^--/,_0x2e1693={
'position':'absolute','visibility':'hidden','display':'block'
},_0x1ae083={
'letterSpacing':'0','fontWeight':'400'
},_0x8ecd01=['Webkit','Moz','ms'],_0x2fd798=_0x27ccaf['createElement']('div')['style'];
_0x599c92['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x493182,_0xdd628){
if(_0xdd628){
var _0x841718=_0x3bb92a(_0x493182,'opacity');
return''===_0x841718?'1':_0x841718;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x285bc3,_0x554698,_0x496645,_0x456348){
if(_0x285bc3&&0x3!==_0x285bc3['nodeType']&&0x8!==_0x285bc3['nodeType']&&_0x285bc3['style']){
var _0x50d7e8,_0x27c079,_0x376734,_0x522e24=_0x599c92['camelCase'](_0x554698),_0x29e771=_0x1b4cc8['test'](_0x554698),_0x165734=_0x285bc3['style'];
return _0x29e771||(_0x554698=_0x40f442(_0x522e24)),_0x376734=_0x599c92['cssHooks'][_0x554698]||_0x599c92['cssHooks'][_0x522e24],void 0x0===_0x496645?_0x376734&&'get'in _0x376734&&void 0x0!==(_0x50d7e8=_0x376734['get'](_0x285bc3,!0x1,_0x456348))?_0x50d7e8:_0x165734[_0x554698]:(_0x27c079=typeof _0x496645,'string'===_0x27c079&&(_0x50d7e8=_0x36ef9d['exec'](_0x496645))&&_0x50d7e8[0x1]&&(_0x496645=_0x346218(_0x285bc3,_0x554698,_0x50d7e8),_0x27c079='number'),null!=_0x496645&&_0x496645===_0x496645&&('number'===_0x27c079&&(_0x496645+=_0x50d7e8&&_0x50d7e8[0x3]||(_0x599c92['cssNumber'][_0x522e24]?'':'px')),_0x1a572f['clearCloneStyle']||''!==_0x496645||0x0!==_0x554698['indexOf']('background')||(_0x165734[_0x554698]='inherit'),_0x376734&&'set'in _0x376734&&void 0x0===(_0x496645=_0x376734['set'](_0x285bc3,_0x496645,_0x456348))||(_0x29e771?_0x165734['setProperty'](_0x554698,_0x496645):_0x165734[_0x554698]=_0x496645)),void 0x0);

}
},'css':function(_0x585c86,_0x2a0aa8,_0x204e47,_0x36caf3){
var _0x38b318,_0x40bcc0,_0x270790,_0xe3258=_0x599c92['camelCase'](_0x2a0aa8);
return _0x1b4cc8['test'](_0x2a0aa8)||(_0x2a0aa8=_0x40f442(_0xe3258)),_0x270790=_0x599c92['cssHooks'][_0x2a0aa8]||_0x599c92['cssHooks'][_0xe3258],_0x270790&&'get'in _0x270790&&(_0x38b318=_0x270790['get'](_0x585c86,!0x0,_0x204e47)),void 0x0===_0x38b318&&(_0x38b318=_0x3bb92a(_0x585c86,_0x2a0aa8,_0x36caf3)),'normal'===_0x38b318&&_0x2a0aa8 in _0x1ae083&&(_0x38b318=_0x1ae083[_0x2a0aa8]),''===_0x204e47||_0x204e47?(_0x40bcc0=parseFloat(_0x38b318),!0x0===_0x204e47||isFinite(_0x40bcc0)?_0x40bcc0||0x0:_0x38b318):_0x38b318;

}
});
_0x599c92['each'](['height','width'],function(_0xf5b4fe,_0x1ec917){
_0x599c92['cssHooks'][_0x1ec917]={
'get':function(_0x5cfc88,_0x4068a8,_0x1f41a1){
if(_0x4068a8)return!_0x20037f['test'](_0x599c92['css'](_0x5cfc88,'display'))||_0x5cfc88['getClientRects']()['length']&&_0x5cfc88['getBoundingClientRect']()['width']?_0x3d3e52(_0x5cfc88,_0x1ec917,_0x1f41a1):_0x2da41d(_0x5cfc88,_0x2e1693,function(){
return _0x3d3e52(_0x5cfc88,_0x1ec917,_0x1f41a1);

});

},'set':function(_0x4414fc,_0x561183,_0x548c51){
var _0x2a11aa,_0x347d4e=_0x548c51&&_0x2d7289(_0x4414fc);
_0x548c51=_0x548c51&&_0x421849(_0x4414fc,_0x1ec917,_0x548c51,'border-box'===_0x599c92['css'](_0x4414fc,'boxSizing',!0x1,_0x347d4e),_0x347d4e);
return _0x548c51&&(_0x2a11aa=_0x36ef9d['exec'](_0x561183))&&'px'!==(_0x2a11aa[0x3]||'px')&&(_0x4414fc['style'][_0x1ec917]=_0x561183,_0x561183=_0x599c92['css'](_0x4414fc,_0x1ec917)),_0x5768cd(_0x4414fc,_0x561183,_0x548c51);

}
};

});
_0x599c92['cssHooks']['marginLeft']=_0x48db82(_0x1a572f['reliableMarginLeft'],function(_0x2ffe7d,_0x1c2099){
if(_0x1c2099)return(parseFloat(_0x3bb92a(_0x2ffe7d,'marginLeft'))||_0x2ffe7d['getBoundingClientRect']()['left']-_0x2da41d(_0x2ffe7d,{
'marginLeft':0x0
},function(){
return _0x2ffe7d['getBoundingClientRect']()['left'];

}))+'px';

});
_0x599c92['each']({
'margin':'','padding':'','border':'Width'
},function(_0x89b871,_0x1aa69d){
_0x599c92['cssHooks'][_0x89b871+_0x1aa69d]={
'expand':function(_0x5d3b88){
var _0x870940=0x0,_0x535785={

};
for(_0x5d3b88='string'==typeof _0x5d3b88?_0x5d3b88['split']('\x20'):[_0x5d3b88];
0x4>_0x870940;
_0x870940++)_0x535785[_0x89b871+_0x151518[_0x870940]+_0x1aa69d]=_0x5d3b88[_0x870940]||_0x5d3b88[_0x870940-0x2]||_0x5d3b88[0x0];
return _0x535785;

}
};
_0x3b4d50['test'](_0x89b871)||(_0x599c92['cssHooks'][_0x89b871+_0x1aa69d]['set']=_0x5768cd);

});
_0x599c92['fn']['extend']({
'css':function(_0x5e1fdb,_0x5d4386){
return _0x10f7ba(this,function(_0x30738a,_0x2f29f2,_0x8b980){
var _0x3937ae,_0x1883f5={

},_0x5916dd=0x0;
if(Array['isArray'](_0x2f29f2)){
_0x8b980=_0x2d7289(_0x30738a);
for(_0x3937ae=_0x2f29f2['length'];
_0x5916dd<_0x3937ae;
_0x5916dd++)_0x1883f5[_0x2f29f2[_0x5916dd]]=_0x599c92['css'](_0x30738a,_0x2f29f2[_0x5916dd],!0x1,_0x8b980);
return _0x1883f5;

}return void 0x0!==_0x8b980?_0x599c92['style'](_0x30738a,_0x2f29f2,_0x8b980):_0x599c92['css'](_0x30738a,_0x2f29f2);

},_0x5e1fdb,_0x5d4386,0x1<arguments['length']);

}
});
_0x599c92['Tween']=_0x4e7505;
_0x4e7505['prototype']={
'constructor':_0x4e7505,'init':function(_0x5671a4,_0x23b75d,_0x46eec0,_0xe291ea,_0x1925f0,_0x4ca86f){
this['elem']=_0x5671a4;
this['prop']=_0x46eec0;
this['easing']=_0x1925f0||_0x599c92['easing']['_default'];
this['options']=_0x23b75d;
this['start']=this['now']=this['cur']();
this['end']=_0xe291ea;
this['unit']=_0x4ca86f||(_0x599c92['cssNumber'][_0x46eec0]?'':'px');

},'cur':function(){
var _0x25644c=_0x4e7505['propHooks'][this['prop']];
return _0x25644c&&_0x25644c['get']?_0x25644c['get'](this):_0x4e7505['propHooks']['_default']['get'](this);

},'run':function(_0x2bff08){
var _0x522d6f,_0x2489fd=_0x4e7505['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x522d6f=_0x599c92['easing'][this['easing']](_0x2bff08,this['options']['duration']*_0x2bff08,0x0,0x1,this['options']['duration']):this['pos']=_0x522d6f=_0x2bff08,this['now']=(this['end']-this['start'])*_0x522d6f+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x2489fd&&_0x2489fd['set']?_0x2489fd['set'](this):_0x4e7505['propHooks']['_default']['set'](this),this;

}
};
_0x4e7505['prototype']['init']['prototype']=_0x4e7505['prototype'];
_0x4e7505['propHooks']={
'_default':{
'get':function(_0x3fa632){
var _0x440435;
return 0x1!==_0x3fa632['elem']['nodeType']||null!=_0x3fa632['elem'][_0x3fa632['prop']]&&null==_0x3fa632['elem']['style'][_0x3fa632['prop']]?_0x3fa632['elem'][_0x3fa632['prop']]:(_0x440435=_0x599c92['css'](_0x3fa632['elem'],_0x3fa632['prop'],''),_0x440435&&'auto'!==_0x440435?_0x440435:0x0);

},'set':function(_0x4df2c9){
_0x599c92['fx']['step'][_0x4df2c9['prop']]?_0x599c92['fx']['step'][_0x4df2c9['prop']](_0x4df2c9):0x1!==_0x4df2c9['elem']['nodeType']||null==_0x4df2c9['elem']['style'][_0x599c92['cssProps'][_0x4df2c9['prop']]]&&!_0x599c92['cssHooks'][_0x4df2c9['prop']]?_0x4df2c9['elem'][_0x4df2c9['prop']]=_0x4df2c9['now']:_0x599c92['style'](_0x4df2c9['elem'],_0x4df2c9['prop'],_0x4df2c9['now']+_0x4df2c9['unit']);

}
}
};
_0x4e7505['propHooks']['scrollTop']=_0x4e7505['propHooks']['scrollLeft']={
'set':function(_0x6d0482){
_0x6d0482['elem']['nodeType']&&_0x6d0482['elem']['parentNode']&&(_0x6d0482['elem'][_0x6d0482['prop']]=_0x6d0482['now']);

}
};
_0x599c92['easing']={
'linear':function(_0x69e94d){
return _0x69e94d;

},'swing':function(_0x31e886){
return 0.5-Math['cos'](_0x31e886*Math['PI'])/0x2;

},'_default':'swing'
};
_0x599c92['fx']=_0x4e7505['prototype']['init'];
_0x599c92['fx']['step']={

};
var _0x32432e,_0x36fdf6,_0x544af0=/^(?:toggle|show|hide)$/,_0x498c19=/queueHooks$/;
_0x599c92['Animation']=_0x599c92['extend'](_0x52ffa5,{
'tweeners':{
'*':[function(_0x371022,_0xc6833c){
var _0x32f77c=this['createTween'](_0x371022,_0xc6833c);
return _0x346218(_0x32f77c['elem'],_0x371022,_0x36ef9d['exec'](_0xc6833c),_0x32f77c),_0x32f77c;

}]
},'tweener':function(_0x18c3b7,_0x2678fc){
_0x599c92['isFunction'](_0x18c3b7)?(_0x2678fc=_0x18c3b7,_0x18c3b7=['*']):_0x18c3b7=_0x18c3b7['match'](_0x60894f);
for(var _0x476bf7,_0x267444=0x0,_0x2619ce=_0x18c3b7['length'];
_0x267444<_0x2619ce;
_0x267444++)_0x476bf7=_0x18c3b7[_0x267444],_0x52ffa5['tweeners'][_0x476bf7]=_0x52ffa5['tweeners'][_0x476bf7]||[],_0x52ffa5['tweeners'][_0x476bf7]['unshift'](_0x2678fc);

},'prefilters':[function(_0x104dbb,_0x35d100,_0x756718){
var _0xd7fa18,_0x574b97,_0x58bb52,_0x3c02ce,_0x5ea40d,_0x8750a7,_0x5c2a9b,_0x588bbe,_0x2c3316='width'in _0x35d100||'height'in _0x35d100,_0x12160c=this,_0x419566={

},_0x2ff9ce=_0x104dbb['style'],_0x56a2ef=_0x104dbb['nodeType']&&_0x49dede(_0x104dbb),_0x3bf5ed=_0x517b88['get'](_0x104dbb,'fxshow');
_0x756718['queue']||(_0x3c02ce=_0x599c92['_queueHooks'](_0x104dbb,'fx'),null==_0x3c02ce['unqueued']&&(_0x3c02ce['unqueued']=0x0,_0x5ea40d=_0x3c02ce['empty']['fire'],_0x3c02ce['empty']['fire']=function(){
_0x3c02ce['unqueued']||_0x5ea40d();

}),_0x3c02ce['unqueued']++,_0x12160c['always'](function(){
_0x12160c['always'](function(){
_0x3c02ce['unqueued']--;
_0x599c92['queue'](_0x104dbb,'fx')['length']||_0x3c02ce['empty']['fire']();

});

}));
for(_0xd7fa18 in _0x35d100)if(_0x574b97=_0x35d100[_0xd7fa18],_0x544af0['test'](_0x574b97)){
if(delete _0x35d100[_0xd7fa18],_0x58bb52=_0x58bb52||'toggle'===_0x574b97,_0x574b97===(_0x56a2ef?'hide':'show')){
if('show'!==_0x574b97||!_0x3bf5ed||void 0x0===_0x3bf5ed[_0xd7fa18])continue;
_0x56a2ef=!0x0;

}_0x419566[_0xd7fa18]=_0x3bf5ed&&_0x3bf5ed[_0xd7fa18]||_0x599c92['style'](_0x104dbb,_0xd7fa18);

}if(_0x8750a7=!_0x599c92['isEmptyObject'](_0x35d100),_0x8750a7||!_0x599c92['isEmptyObject'](_0x419566))for(_0xd7fa18 in(_0x2c3316&&0x1===_0x104dbb['nodeType']&&(_0x756718['overflow']=[_0x2ff9ce['overflow'],_0x2ff9ce['overflowX'],_0x2ff9ce['overflowY']],_0x5c2a9b=_0x3bf5ed&&_0x3bf5ed['display'],null==_0x5c2a9b&&(_0x5c2a9b=_0x517b88['get'](_0x104dbb,'display')),_0x588bbe=_0x599c92['css'](_0x104dbb,'display'),'none'===_0x588bbe&&(_0x5c2a9b?_0x588bbe=_0x5c2a9b:(_0x41c109([_0x104dbb],!0x0),_0x5c2a9b=_0x104dbb['style']['display']||_0x5c2a9b,_0x588bbe=_0x599c92['css'](_0x104dbb,'display'),_0x41c109([_0x104dbb]))),('inline'===_0x588bbe||'inline-block'===_0x588bbe&&null!=_0x5c2a9b)&&'none'===_0x599c92['css'](_0x104dbb,'float')&&(_0x8750a7||(_0x12160c['done'](function(){
_0x2ff9ce['display']=_0x5c2a9b;

}),null==_0x5c2a9b&&(_0x588bbe=_0x2ff9ce['display'],_0x5c2a9b='none'===_0x588bbe?'':_0x588bbe)),_0x2ff9ce['display']='inline-block')),_0x756718['overflow']&&(_0x2ff9ce['overflow']='hidden',_0x12160c['always'](function(){
_0x2ff9ce['overflow']=_0x756718['overflow'][0x0];
_0x2ff9ce['overflowX']=_0x756718['overflow'][0x1];
_0x2ff9ce['overflowY']=_0x756718['overflow'][0x2];

})),_0x8750a7=!0x1,_0x419566))_0x8750a7||(_0x3bf5ed?'hidden'in _0x3bf5ed&&(_0x56a2ef=_0x3bf5ed['hidden']):_0x3bf5ed=_0x517b88['access'](_0x104dbb,'fxshow',{
'display':_0x5c2a9b
}),_0x58bb52&&(_0x3bf5ed['hidden']=!_0x56a2ef),_0x56a2ef&&_0x41c109([_0x104dbb],!0x0),_0x12160c['done'](function(){
_0x56a2ef||_0x41c109([_0x104dbb]);
_0x517b88['remove'](_0x104dbb,'fxshow');
for(_0xd7fa18 in _0x419566)_0x599c92['style'](_0x104dbb,_0xd7fa18,_0x419566[_0xd7fa18]);

})),_0x8750a7=_0x581c1a(_0x56a2ef?_0x3bf5ed[_0xd7fa18]:0x0,_0xd7fa18,_0x12160c),_0xd7fa18 in _0x3bf5ed||(_0x3bf5ed[_0xd7fa18]=_0x8750a7['start'],_0x56a2ef&&(_0x8750a7['end']=_0x8750a7['start'],_0x8750a7['start']=0x0));

}],'prefilter':function(_0x3d4bf3,_0x48c1f2){
_0x48c1f2?_0x52ffa5['prefilters']['unshift'](_0x3d4bf3):_0x52ffa5['prefilters']['push'](_0x3d4bf3);

}
});
_0x599c92['speed']=function(_0x5b3cb5,_0x151809,_0x2088aa){
var _0x570fbe=_0x5b3cb5&&'object'==typeof _0x5b3cb5?_0x599c92['extend']({

},_0x5b3cb5):{
'complete':_0x2088aa||!_0x2088aa&&_0x151809||_0x599c92['isFunction'](_0x5b3cb5)&&_0x5b3cb5,'duration':_0x5b3cb5,'easing':_0x2088aa&&_0x151809||_0x151809&&!_0x599c92['isFunction'](_0x151809)&&_0x151809
};
return _0x599c92['fx']['off']?_0x570fbe['duration']=0x0:'number'!=typeof _0x570fbe['duration']&&(_0x570fbe['duration']in _0x599c92['fx']['speeds']?_0x570fbe['duration']=_0x599c92['fx']['speeds'][_0x570fbe['duration']]:_0x570fbe['duration']=_0x599c92['fx']['speeds']['_default']),null!=_0x570fbe['queue']&&!0x0!==_0x570fbe['queue']||(_0x570fbe['queue']='fx'),_0x570fbe['old']=_0x570fbe['complete'],_0x570fbe['complete']=function(){
_0x599c92['isFunction'](_0x570fbe['old'])&&_0x570fbe['old']['call'](this);
_0x570fbe['queue']&&_0x599c92['dequeue'](this,_0x570fbe['queue']);

},_0x570fbe;

};
_0x599c92['fn']['extend']({
'fadeTo':function(_0x1210d8,_0x23dfce,_0x5f19f6,_0x18ec58){
return this['filter'](_0x49dede)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x23dfce
},_0x1210d8,_0x5f19f6,_0x18ec58);

},'animate':function(_0x418d7d,_0xc7f6db,_0x1f2348,_0x5c5911){
var _0x5cbbcb=_0x599c92['isEmptyObject'](_0x418d7d),_0x41c62d=_0x599c92['speed'](_0xc7f6db,_0x1f2348,_0x5c5911);
_0xc7f6db=function(){
var _0x3da04f=_0x52ffa5(this,_0x599c92['extend']({

},_0x418d7d),_0x41c62d);
(_0x5cbbcb||_0x517b88['get'](this,'finish'))&&_0x3da04f['stop'](!0x0);

};
return _0xc7f6db['finish']=_0xc7f6db,_0x5cbbcb||!0x1===_0x41c62d['queue']?this['each'](_0xc7f6db):this['queue'](_0x41c62d['queue'],_0xc7f6db);

},'stop':function(_0x2da56d,_0x26fdae,_0x162237){
var _0x1a6a20=function(_0x353e5a){
var _0x9df63=_0x353e5a['stop'];
delete _0x353e5a['stop'];
_0x9df63(_0x162237);

};
return'string'!=typeof _0x2da56d&&(_0x162237=_0x26fdae,_0x26fdae=_0x2da56d,_0x2da56d=void 0x0),_0x26fdae&&!0x1!==_0x2da56d&&this['queue'](_0x2da56d||'fx',[]),this['each'](function(){
var _0x104173=!0x0,_0xfe14d6=null!=_0x2da56d&&_0x2da56d+'queueHooks',_0x5cefd1=_0x599c92['timers'],_0x537036=_0x517b88['get'](this);
if(_0xfe14d6)_0x537036[_0xfe14d6]&&_0x537036[_0xfe14d6]['stop']&&_0x1a6a20(_0x537036[_0xfe14d6]);
else for(_0xfe14d6 in _0x537036)_0x537036[_0xfe14d6]&&_0x537036[_0xfe14d6]['stop']&&_0x498c19['test'](_0xfe14d6)&&_0x1a6a20(_0x537036[_0xfe14d6]);
for(_0xfe14d6=_0x5cefd1['length'];
_0xfe14d6--;
)_0x5cefd1[_0xfe14d6]['elem']!==this||null!=_0x2da56d&&_0x5cefd1[_0xfe14d6]['queue']!==_0x2da56d||(_0x5cefd1[_0xfe14d6]['anim']['stop'](_0x162237),_0x104173=!0x1,_0x5cefd1['splice'](_0xfe14d6,0x1));
!_0x104173&&_0x162237||_0x599c92['dequeue'](this,_0x2da56d);

});

},'finish':function(_0x390e79){
return!0x1!==_0x390e79&&(_0x390e79=_0x390e79||'fx'),this['each'](function(){
var _0x52be7f,_0x17c986=_0x517b88['get'](this),_0x139686=_0x17c986[_0x390e79+'queue'];
_0x52be7f=_0x17c986[_0x390e79+'queueHooks'];
var _0xa67e19=_0x599c92['timers'],_0x47092c=_0x139686?_0x139686['length']:0x0;
_0x17c986['finish']=!0x0;
_0x599c92['queue'](this,_0x390e79,[]);
_0x52be7f&&_0x52be7f['stop']&&_0x52be7f['stop']['call'](this,!0x0);
for(_0x52be7f=_0xa67e19['length'];
_0x52be7f--;
)_0xa67e19[_0x52be7f]['elem']===this&&_0xa67e19[_0x52be7f]['queue']===_0x390e79&&(_0xa67e19[_0x52be7f]['anim']['stop'](!0x0),_0xa67e19['splice'](_0x52be7f,0x1));
for(_0x52be7f=0x0;
_0x52be7f<_0x47092c;
_0x52be7f++)_0x139686[_0x52be7f]&&_0x139686[_0x52be7f]['finish']&&_0x139686[_0x52be7f]['finish']['call'](this);
delete _0x17c986['finish'];

});

}
});
_0x599c92['each'](['toggle','show','hide'],function(_0x2b1c9c,_0x330427){
var _0x4ec29a=_0x599c92['fn'][_0x330427];
_0x599c92['fn'][_0x330427]=function(_0x3fd205,_0x22f3df,_0x2f56b7){
return null==_0x3fd205||'boolean'==typeof _0x3fd205?_0x4ec29a['apply'](this,arguments):this['animate'](_0x553b19(_0x330427,!0x0),_0x3fd205,_0x22f3df,_0x2f56b7);

};

});
_0x599c92['each']({
'slideDown':_0x553b19('show'),'slideUp':_0x553b19('hide'),'slideToggle':_0x553b19('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x5eacb0,_0x2c037c){
_0x599c92['fn'][_0x5eacb0]=function(_0x26f735,_0x4800c1,_0x6bb82c){
return this['animate'](_0x2c037c,_0x26f735,_0x4800c1,_0x6bb82c);

};

});
_0x599c92['timers']=[];
_0x599c92['fx']['tick']=function(){
var _0x32eab8,_0x2084ca=0x0,_0x30f276=_0x599c92['timers'];
for(_0x32432e=_0x599c92['now']();
_0x2084ca<_0x30f276['length'];
_0x2084ca++)_0x32eab8=_0x30f276[_0x2084ca],_0x32eab8()||_0x30f276[_0x2084ca]!==_0x32eab8||_0x30f276['splice'](_0x2084ca--,0x1);
_0x30f276['length']||_0x599c92['fx']['stop']();
_0x32432e=void 0x0;

};
_0x599c92['fx']['timer']=function(_0x11e2e9){
_0x599c92['timers']['push'](_0x11e2e9);
_0x599c92['fx']['start']();

};
_0x599c92['fx']['interval']=0xd;
_0x599c92['fx']['start']=function(){
_0x36fdf6||(_0x36fdf6=!0x0,_0x213dab());

};
_0x599c92['fx']['stop']=function(){
_0x36fdf6=null;

};
_0x599c92['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x599c92['fn']['delay']=function(_0x2699bb,_0x5077c6){
return _0x2699bb=_0x599c92['fx']?_0x599c92['fx']['speeds'][_0x2699bb]||_0x2699bb:_0x2699bb,_0x5077c6=_0x5077c6||'fx',this['queue'](_0x5077c6,function(_0x47d83f,_0x17c711){
var _0x52698e=_0x34d3ab['setTimeout'](_0x47d83f,_0x2699bb);
_0x17c711['stop']=function(){
_0x34d3ab['clearTimeout'](_0x52698e);

};

});

};
var _0x22f236=_0x27ccaf['createElement']('input'),_0x2b107=_0x27ccaf['createElement']('select')['appendChild'](_0x27ccaf['createElement']('option'));
_0x22f236['type']='checkbox';
_0x1a572f['checkOn']=''!==_0x22f236['value'];
_0x1a572f['optSelected']=_0x2b107['selected'];
_0x22f236=_0x27ccaf['createElement']('input');
_0x22f236['value']='t';
_0x22f236['type']='radio';
_0x1a572f['radioValue']='t'===_0x22f236['value'];
var _0x3fbb4e,_0x192793=_0x599c92['expr']['attrHandle'];
_0x599c92['fn']['extend']({
'attr':function(_0x3160ed,_0x16845c){
return _0x10f7ba(this,_0x599c92['attr'],_0x3160ed,_0x16845c,0x1<arguments['length']);

},'removeAttr':function(_0x4af5d5){
return this['each'](function(){
_0x599c92['removeAttr'](this,_0x4af5d5);

});

}
});
_0x599c92['extend']({
'attr':function(_0x6db5bb,_0x17f3ad,_0x1dde1d){
var _0x1ea129,_0x401bfe,_0x21045a=_0x6db5bb['nodeType'];
if(0x3!==_0x21045a&&0x8!==_0x21045a&&0x2!==_0x21045a)return'undefined'==typeof _0x6db5bb['getAttribute']?_0x599c92['prop'](_0x6db5bb,_0x17f3ad,_0x1dde1d):(0x1===_0x21045a&&_0x599c92['isXMLDoc'](_0x6db5bb)||(_0x401bfe=_0x599c92['attrHooks'][_0x17f3ad['toLowerCase']()]||(_0x599c92['expr']['match']['bool']['test'](_0x17f3ad)?_0x3fbb4e:void 0x0)),void 0x0!==_0x1dde1d?null===_0x1dde1d?void _0x599c92['removeAttr'](_0x6db5bb,_0x17f3ad):_0x401bfe&&'set'in _0x401bfe&&void 0x0!==(_0x1ea129=_0x401bfe['set'](_0x6db5bb,_0x1dde1d,_0x17f3ad))?_0x1ea129:(_0x6db5bb['setAttribute'](_0x17f3ad,_0x1dde1d+''),_0x1dde1d):_0x401bfe&&'get'in _0x401bfe&&null!==(_0x1ea129=_0x401bfe['get'](_0x6db5bb,_0x17f3ad))?_0x1ea129:(_0x1ea129=_0x599c92['find']['attr'](_0x6db5bb,_0x17f3ad),null==_0x1ea129?void 0x0:_0x1ea129));

},'attrHooks':{
'type':{
'set':function(_0x320918,_0x2c6ce5){
if(!_0x1a572f['radioValue']&&'radio'===_0x2c6ce5&&_0x5310c6(_0x320918,'input')){
var _0x19f524=_0x320918['value'];
return _0x320918['setAttribute']('type',_0x2c6ce5),_0x19f524&&(_0x320918['value']=_0x19f524),_0x2c6ce5;

}
}
}
},'removeAttr':function(_0x3ff66b,_0x308463){
var _0x3dfcee,_0x2f255c=0x0,_0x1044b0=_0x308463&&_0x308463['match'](_0x60894f);
if(_0x1044b0&&0x1===_0x3ff66b['nodeType'])for(;
_0x3dfcee=_0x1044b0[_0x2f255c++];
)_0x3ff66b['removeAttribute'](_0x3dfcee);

}
});
_0x3fbb4e={
'set':function(_0x1f3cbe,_0x394f92,_0x2d2fcf){
return!0x1===_0x394f92?_0x599c92['removeAttr'](_0x1f3cbe,_0x2d2fcf):_0x1f3cbe['setAttribute'](_0x2d2fcf,_0x2d2fcf),_0x2d2fcf;

}
};
_0x599c92['each'](_0x599c92['expr']['match']['bool']['source']['match'](/\w+/g),function(_0xb8dabf,_0x26ff43){
var _0x44d982=_0x192793[_0x26ff43]||_0x599c92['find']['attr'];
_0x192793[_0x26ff43]=function(_0x4a3e98,_0x37e9a4,_0x9da2bd){
var _0x15bf36,_0x16ed0f,_0x5b455b=_0x37e9a4['toLowerCase']();
return _0x9da2bd||(_0x16ed0f=_0x192793[_0x5b455b],_0x192793[_0x5b455b]=_0x15bf36,_0x15bf36=null!=_0x44d982(_0x4a3e98,_0x37e9a4,_0x9da2bd)?_0x5b455b:null,_0x192793[_0x5b455b]=_0x16ed0f),_0x15bf36;

};

});
var _0x56f9c9=/^(?:input|select|textarea|button)$/i,_0x1ca921=/^(?:a|area)$/i;
_0x599c92['fn']['extend']({
'prop':function(_0x594b58,_0x2987c2){
return _0x10f7ba(this,_0x599c92['prop'],_0x594b58,_0x2987c2,0x1<arguments['length']);

},'removeProp':function(_0x1998ba){
return this['each'](function(){
delete this[_0x599c92['propFix'][_0x1998ba]||_0x1998ba];

});

}
});
_0x599c92['extend']({
'prop':function(_0x4fb93e,_0x315581,_0x5da96b){
var _0x32d0d3,_0x200033,_0x3ca855=_0x4fb93e['nodeType'];
if(0x3!==_0x3ca855&&0x8!==_0x3ca855&&0x2!==_0x3ca855)return 0x1===_0x3ca855&&_0x599c92['isXMLDoc'](_0x4fb93e)||(_0x315581=_0x599c92['propFix'][_0x315581]||_0x315581,_0x200033=_0x599c92['propHooks'][_0x315581]),void 0x0!==_0x5da96b?_0x200033&&'set'in _0x200033&&void 0x0!==(_0x32d0d3=_0x200033['set'](_0x4fb93e,_0x5da96b,_0x315581))?_0x32d0d3:_0x4fb93e[_0x315581]=_0x5da96b:_0x200033&&'get'in _0x200033&&null!==(_0x32d0d3=_0x200033['get'](_0x4fb93e,_0x315581))?_0x32d0d3:_0x4fb93e[_0x315581];

},'propHooks':{
'tabIndex':{
'get':function(_0x4534fc){
var _0x3c4421=_0x599c92['find']['attr'](_0x4534fc,'tabindex');
return _0x3c4421?parseInt(_0x3c4421,0xa):_0x56f9c9['test'](_0x4534fc['nodeName'])||_0x1ca921['test'](_0x4534fc['nodeName'])&&_0x4534fc['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x1a572f['optSelected']||(_0x599c92['propHooks']['selected']={
'get':function(_0x20ddf4){
_0x20ddf4=_0x20ddf4['parentNode'];
return _0x20ddf4&&_0x20ddf4['parentNode']&&_0x20ddf4['parentNode']['selectedIndex'],null;

},'set':function(_0x2b2375){
_0x2b2375=_0x2b2375['parentNode'];
_0x2b2375&&(_0x2b2375['selectedIndex'],_0x2b2375['parentNode']&&_0x2b2375['parentNode']['selectedIndex']);

}
});
_0x599c92['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x599c92['propFix'][this['toLowerCase']()]=this;

});
_0x599c92['fn']['extend']({
'addClass':function(_0x293167){
var _0x5aa910,_0x37b176,_0xe95cb,_0x83af2,_0x1e4079,_0x54f270,_0x2e51b5=0x0;
if(_0x599c92['isFunction'](_0x293167))return this['each'](function(_0x1319fe){
_0x599c92(this)['addClass'](_0x293167['call'](this,_0x1319fe,_0xf9836d(this)));

});
if('string'==typeof _0x293167&&_0x293167)for(_0x5aa910=_0x293167['match'](_0x60894f)||[];
_0x37b176=this[_0x2e51b5++];
)if(_0x83af2=_0xf9836d(_0x37b176),_0xe95cb=0x1===_0x37b176['nodeType']&&'\x20'+_0x26d68e(_0x83af2)+'\x20'){
for(_0x54f270=0x0;
_0x1e4079=_0x5aa910[_0x54f270++];
)0x0>_0xe95cb['indexOf']('\x20'+_0x1e4079+'\x20')&&(_0xe95cb+=_0x1e4079+'\x20');
_0xe95cb=_0x26d68e(_0xe95cb);
_0x83af2!==_0xe95cb&&_0x37b176['setAttribute']('class',_0xe95cb);

}return this;

},'removeClass':function(_0x11407b){
var _0x3112d5,_0x3c3657,_0x497d15,_0x88e27b,_0x347759,_0x5c91c0,_0x2568a4=0x0;
if(_0x599c92['isFunction'](_0x11407b))return this['each'](function(_0x371c2b){
_0x599c92(this)['removeClass'](_0x11407b['call'](this,_0x371c2b,_0xf9836d(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x11407b&&_0x11407b)for(_0x3112d5=_0x11407b['match'](_0x60894f)||[];
_0x3c3657=this[_0x2568a4++];
)if(_0x88e27b=_0xf9836d(_0x3c3657),_0x497d15=0x1===_0x3c3657['nodeType']&&'\x20'+_0x26d68e(_0x88e27b)+'\x20'){
for(_0x5c91c0=0x0;
_0x347759=_0x3112d5[_0x5c91c0++];
)for(;
-0x1<_0x497d15['indexOf']('\x20'+_0x347759+'\x20');
)_0x497d15=_0x497d15['replace']('\x20'+_0x347759+'\x20','\x20');
_0x497d15=_0x26d68e(_0x497d15);
_0x88e27b!==_0x497d15&&_0x3c3657['setAttribute']('class',_0x497d15);

}return this;

},'toggleClass':function(_0x53eafd,_0x3591fb){
var _0x278167=typeof _0x53eafd;
return'boolean'==typeof _0x3591fb&&'string'===_0x278167?_0x3591fb?this['addClass'](_0x53eafd):this['removeClass'](_0x53eafd):_0x599c92['isFunction'](_0x53eafd)?this['each'](function(_0x437009){
_0x599c92(this)['toggleClass'](_0x53eafd['call'](this,_0x437009,_0xf9836d(this),_0x3591fb),_0x3591fb);

}):this['each'](function(){
var _0x4455ae,_0x1d6f57,_0x30e621,_0xf483f7;
if('string'===_0x278167){
_0x1d6f57=0x0;
_0x30e621=_0x599c92(this);
for(_0xf483f7=_0x53eafd['match'](_0x60894f)||[];
_0x4455ae=_0xf483f7[_0x1d6f57++];
)_0x30e621['hasClass'](_0x4455ae)?_0x30e621['removeClass'](_0x4455ae):_0x30e621['addClass'](_0x4455ae);

}else void 0x0!==_0x53eafd&&'boolean'!==_0x278167||(_0x4455ae=_0xf9836d(this),_0x4455ae&&_0x517b88['set'](this,'__className__',_0x4455ae),this['setAttribute']&&this['setAttribute']('class',_0x4455ae||!0x1===_0x53eafd?'':_0x517b88['get'](this,'__className__')||''));

});

},'hasClass':function(_0x5e8f27){
var _0x473fc2,_0x4eb3c2=0x0;
for(_0x5e8f27='\x20'+_0x5e8f27+'\x20';
_0x473fc2=this[_0x4eb3c2++];
)if(0x1===_0x473fc2['nodeType']&&-0x1<('\x20'+_0x26d68e(_0xf9836d(_0x473fc2))+'\x20')['indexOf'](_0x5e8f27))return!0x0;
return!0x1;

}
});
var _0x21eb0e=/\r/g;
_0x599c92['fn']['extend']({
'val':function(_0x56aef4){
var _0x3a4d9a,_0x57d5d2,_0x4f252b,_0x4f4576=this[0x0];
if(arguments['length'])return _0x4f252b=_0x599c92['isFunction'](_0x56aef4),this['each'](function(_0x34c8ac){
var _0x2c9b8d;
0x1===this['nodeType']&&(_0x2c9b8d=_0x4f252b?_0x56aef4['call'](this,_0x34c8ac,_0x599c92(this)['val']()):_0x56aef4,null==_0x2c9b8d?_0x2c9b8d='':'number'==typeof _0x2c9b8d?_0x2c9b8d+='':Array['isArray'](_0x2c9b8d)&&(_0x2c9b8d=_0x599c92['map'](_0x2c9b8d,function(_0x7486f9){
return null==_0x7486f9?'':_0x7486f9+'';

})),_0x3a4d9a=_0x599c92['valHooks'][this['type']]||_0x599c92['valHooks'][this['nodeName']['toLowerCase']()],_0x3a4d9a&&'set'in _0x3a4d9a&&void 0x0!==_0x3a4d9a['set'](this,_0x2c9b8d,'value')||(this['value']=_0x2c9b8d));

});
if(_0x4f4576)return _0x3a4d9a=_0x599c92['valHooks'][_0x4f4576['type']]||_0x599c92['valHooks'][_0x4f4576['nodeName']['toLowerCase']()],_0x3a4d9a&&'get'in _0x3a4d9a&&void 0x0!==(_0x57d5d2=_0x3a4d9a['get'](_0x4f4576,'value'))?_0x57d5d2:(_0x57d5d2=_0x4f4576['value'],'string'==typeof _0x57d5d2?_0x57d5d2['replace'](_0x21eb0e,''):null==_0x57d5d2?'':_0x57d5d2);

}
});
_0x599c92['extend']({
'valHooks':{
'option':{
'get':function(_0x3508b6){
var _0x3b9ca7=_0x599c92['find']['attr'](_0x3508b6,'value');
return null!=_0x3b9ca7?_0x3b9ca7:_0x26d68e(_0x599c92['text'](_0x3508b6));

}
},'select':{
'get':function(_0x37a326){
var _0x3c65bc,_0x934301,_0x5acf11=_0x37a326['options'],_0xd6d6bf=_0x37a326['selectedIndex'],_0x44ed44='select-one'===_0x37a326['type'],_0x381a5c=_0x44ed44?null:[],_0x56c358=_0x44ed44?_0xd6d6bf+0x1:_0x5acf11['length'];
for(_0x934301=0x0>_0xd6d6bf?_0x56c358:_0x44ed44?_0xd6d6bf:0x0;
_0x934301<_0x56c358;
_0x934301++)if(_0x3c65bc=_0x5acf11[_0x934301],(_0x3c65bc['selected']||_0x934301===_0xd6d6bf)&&!_0x3c65bc['disabled']&&(!_0x3c65bc['parentNode']['disabled']||!_0x5310c6(_0x3c65bc['parentNode'],'optgroup'))){
if(_0x37a326=_0x599c92(_0x3c65bc)['val'](),_0x44ed44)return _0x37a326;
_0x381a5c['push'](_0x37a326);

}return _0x381a5c;

},'set':function(_0x1fdc36,_0x42da09){
for(var _0x5e7f45,_0xd2a3f0,_0x5bc5b9=_0x1fdc36['options'],_0x221823=_0x599c92['makeArray'](_0x42da09),_0x5555a1=_0x5bc5b9['length'];
_0x5555a1--;
)_0xd2a3f0=_0x5bc5b9[_0x5555a1],(_0xd2a3f0['selected']=-0x1<_0x599c92['inArray'](_0x599c92['valHooks']['option']['get'](_0xd2a3f0),_0x221823))&&(_0x5e7f45=!0x0);
return _0x5e7f45||(_0x1fdc36['selectedIndex']=-0x1),_0x221823;

}
}
}
});
_0x599c92['each'](['radio','checkbox'],function(){
_0x599c92['valHooks'][this]={
'set':function(_0x4fb8fd,_0xf43827){
if(Array['isArray'](_0xf43827))return _0x4fb8fd['checked']=-0x1<_0x599c92['inArray'](_0x599c92(_0x4fb8fd)['val'](),_0xf43827);

}
};
_0x1a572f['checkOn']||(_0x599c92['valHooks'][this]['get']=function(_0x315395){
return null===_0x315395['getAttribute']('value')?'on':_0x315395['value'];

});

});
var _0x4abf19=/^(?:focusinfocus|focusoutblur)$/;
_0x599c92['extend'](_0x599c92['event'],{
'trigger':function(_0x379bcb,_0x31a99c,_0x38950a,_0x105fbd){
var _0x349e81,_0x4e68cb,_0x7b6009,_0x993db7,_0x1401bb,_0x3f8135,_0x477a35,_0x33bd38=[_0x38950a||_0x27ccaf],_0x19aec=_0x50e7f9['call'](_0x379bcb,'type')?_0x379bcb['type']:_0x379bcb;
_0x349e81=_0x50e7f9['call'](_0x379bcb,'namespace')?_0x379bcb['namespace']['split']('.'):[];
if(_0x4e68cb=_0x7b6009=_0x38950a=_0x38950a||_0x27ccaf,0x3!==_0x38950a['nodeType']&&0x8!==_0x38950a['nodeType']&&!_0x4abf19['test'](_0x19aec+_0x599c92['event']['triggered'])&&(-0x1<_0x19aec['indexOf']('.')&&(_0x349e81=_0x19aec['split']('.'),_0x19aec=_0x349e81['shift'](),_0x349e81['sort']()),_0x1401bb=0x0>_0x19aec['indexOf'](':')&&'on'+_0x19aec,_0x379bcb=_0x379bcb[_0x599c92['expando']]?_0x379bcb:new _0x599c92['Event'](_0x19aec,'object'==typeof _0x379bcb&&_0x379bcb),_0x379bcb['isTrigger']=_0x105fbd?0x2:0x3,_0x379bcb['namespace']=_0x349e81['join']('.'),_0x379bcb['rnamespace']=_0x379bcb['namespace']?RegExp('(^|\x5c.)'+_0x349e81['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x379bcb['result']=void 0x0,_0x379bcb['target']||(_0x379bcb['target']=_0x38950a),_0x31a99c=null==_0x31a99c?[_0x379bcb]:_0x599c92['makeArray'](_0x31a99c,[_0x379bcb]),_0x477a35=_0x599c92['event']['special'][_0x19aec]||{

},_0x105fbd||!_0x477a35['trigger']||!0x1!==_0x477a35['trigger']['apply'](_0x38950a,_0x31a99c))){
if(!_0x105fbd&&!_0x477a35['noBubble']&&!_0x599c92['isWindow'](_0x38950a)){
_0x993db7=_0x477a35['delegateType']||_0x19aec;
for(_0x4abf19['test'](_0x993db7+_0x19aec)||(_0x4e68cb=_0x4e68cb['parentNode']);
_0x4e68cb;
_0x4e68cb=_0x4e68cb['parentNode'])_0x33bd38['push'](_0x4e68cb),_0x7b6009=_0x4e68cb;
_0x7b6009===(_0x38950a['ownerDocument']||_0x27ccaf)&&_0x33bd38['push'](_0x7b6009['defaultView']||_0x7b6009['parentWindow']||_0x34d3ab);

}for(_0x349e81=0x0;
(_0x4e68cb=_0x33bd38[_0x349e81++])&&!_0x379bcb['isPropagationStopped']();
)_0x379bcb['type']=0x1<_0x349e81?_0x993db7:_0x477a35['bindType']||_0x19aec,(_0x3f8135=(_0x517b88['get'](_0x4e68cb,'events')||{

})[_0x379bcb['type']]&&_0x517b88['get'](_0x4e68cb,'handle'))&&_0x3f8135['apply'](_0x4e68cb,_0x31a99c),(_0x3f8135=_0x1401bb&&_0x4e68cb[_0x1401bb])&&_0x3f8135['apply']&&_0x1d1590(_0x4e68cb)&&(_0x379bcb['result']=_0x3f8135['apply'](_0x4e68cb,_0x31a99c),!0x1===_0x379bcb['result']&&_0x379bcb['preventDefault']());
return _0x379bcb['type']=_0x19aec,_0x105fbd||_0x379bcb['isDefaultPrevented']()||_0x477a35['_default']&&!0x1!==_0x477a35['_default']['apply'](_0x33bd38['pop'](),_0x31a99c)||!_0x1d1590(_0x38950a)||_0x1401bb&&_0x599c92['isFunction'](_0x38950a[_0x19aec])&&!_0x599c92['isWindow'](_0x38950a)&&(_0x7b6009=_0x38950a[_0x1401bb],_0x7b6009&&(_0x38950a[_0x1401bb]=null),_0x599c92['event']['triggered']=_0x19aec,_0x38950a[_0x19aec](),_0x599c92['event']['triggered']=void 0x0,_0x7b6009&&(_0x38950a[_0x1401bb]=_0x7b6009)),_0x379bcb['result'];

}
},'simulate':function(_0x45af85,_0x1ed0aa,_0x54d03b){
_0x45af85=_0x599c92['extend'](new _0x599c92['Event'](),_0x54d03b,{
'type':_0x45af85,'isSimulated':!0x0
});
_0x599c92['event']['trigger'](_0x45af85,null,_0x1ed0aa);

}
});
_0x599c92['fn']['extend']({
'trigger':function(_0x5922e3,_0x59d1c1){
return this['each'](function(){
_0x599c92['event']['trigger'](_0x5922e3,_0x59d1c1,this);

});

},'triggerHandler':function(_0x90e1ab,_0x2128e0){
var _0x51f2a7=this[0x0];
if(_0x51f2a7)return _0x599c92['event']['trigger'](_0x90e1ab,_0x2128e0,_0x51f2a7,!0x0);

}
});
_0x599c92['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x17d966,_0x1bd0e6){
_0x599c92['fn'][_0x1bd0e6]=function(_0x4f2798,_0x2c14a8){
return 0x0<arguments['length']?this['on'](_0x1bd0e6,null,_0x4f2798,_0x2c14a8):this['trigger'](_0x1bd0e6);

};

});
_0x599c92['fn']['extend']({
'hover':function(_0x9326a,_0x28a9f9){
return this['mouseenter'](_0x9326a)['mouseleave'](_0x28a9f9||_0x9326a);

}
});
_0x1a572f['focusin']='onfocusin'in _0x34d3ab;
_0x1a572f['focusin']||_0x599c92['each']({
'focus':'focusin','blur':'focusout'
},function(_0x36b428,_0x376998){
var _0x549767=function(_0x352078){
_0x599c92['event']['simulate'](_0x376998,_0x352078['target'],_0x599c92['event']['fix'](_0x352078));

};
_0x599c92['event']['special'][_0x376998]={
'setup':function(){
var _0x29aed0=this['ownerDocument']||this,_0x53f868=_0x517b88['access'](_0x29aed0,_0x376998);
_0x53f868||_0x29aed0['addEventListener'](_0x36b428,_0x549767,!0x0);
_0x517b88['access'](_0x29aed0,_0x376998,(_0x53f868||0x0)+0x1);

},'teardown':function(){
var _0x3eb277=this['ownerDocument']||this,_0x553a7a=_0x517b88['access'](_0x3eb277,_0x376998)-0x1;
_0x553a7a?_0x517b88['access'](_0x3eb277,_0x376998,_0x553a7a):(_0x3eb277['removeEventListener'](_0x36b428,_0x549767,!0x0),_0x517b88['remove'](_0x3eb277,_0x376998));

}
};

});
var _0x9f7068=_0x34d3ab['location'],_0x4d1142=_0x599c92['now'](),_0x37ce2b=/\?/;
_0x599c92['parseXML']=function(_0x139cd5){
var _0x56360b;
if(!_0x139cd5||'string'!=typeof _0x139cd5)return null;
try{
_0x56360b=new _0x34d3ab['DOMParser']()['parseFromString'](_0x139cd5,'text/xml');

}catch(_0x3eedba){
_0x56360b=void 0x0;

}return _0x56360b&&!_0x56360b['getElementsByTagName']('parsererror')['length']||_0x599c92['error']('Invalid\x20XML:\x20'+_0x139cd5),_0x56360b;

};
var _0x5160c8=/\[\]$/,_0x49873b=/\r?\n/g,_0x10a510=/^(?:submit|button|image|reset|file)$/i,_0x4bd3a6=/^(?:input|select|textarea|keygen)/i;
_0x599c92['param']=function(_0x1bf8dd,_0x4e58bd){
var _0x20e941,_0x22d15f=[],_0x500849=function(_0x3c00ce,_0x575394){
var _0x5bbd73=_0x599c92['isFunction'](_0x575394)?_0x575394():_0x575394;
_0x22d15f[_0x22d15f['length']]=encodeURIComponent(_0x3c00ce)+'='+encodeURIComponent(null==_0x5bbd73?'':_0x5bbd73);

};
if(Array['isArray'](_0x1bf8dd)||_0x1bf8dd['jquery']&&!_0x599c92['isPlainObject'](_0x1bf8dd))_0x599c92['each'](_0x1bf8dd,function(){
_0x500849(this['name'],this['value']);

});
else for(_0x20e941 in _0x1bf8dd)_0xfb5c2d(_0x20e941,_0x1bf8dd[_0x20e941],_0x4e58bd,_0x500849);
return _0x22d15f['join']('&');

};
_0x599c92['fn']['extend']({
'serialize':function(){
return _0x599c92['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x4c12bf=_0x599c92['prop'](this,'elements');
return _0x4c12bf?_0x599c92['makeArray'](_0x4c12bf):this;

})['filter'](function(){
var _0x1db8b2=this['type'];
return this['name']&&!_0x599c92(this)['is'](':disabled')&&_0x4bd3a6['test'](this['nodeName'])&&!_0x10a510['test'](_0x1db8b2)&&(this['checked']||!_0x109f22['test'](_0x1db8b2));

})['map'](function(_0x27c6a2,_0x524a1b){
var _0x53b6f4=_0x599c92(this)['val']();
return null==_0x53b6f4?null:Array['isArray'](_0x53b6f4)?_0x599c92['map'](_0x53b6f4,function(_0x1ec06e){
return{
'name':_0x524a1b['name'],'value':_0x1ec06e['replace'](_0x49873b,'\x0d\x0a')
};

}):{
'name':_0x524a1b['name'],'value':_0x53b6f4['replace'](_0x49873b,'\x0d\x0a')
};

})['get']();

}
});
var _0x5a33e1=/%20/g,_0x13fea7=/#.*$/,_0x21d850=/([?&])_=[^&]*/,_0x5b6739=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x5abe3f=/^(?:GET|HEAD)$/,_0x3d6f72=/^\/\//,_0x40d0f5={

},_0x467471={

},_0x15fb11='*/'['concat']('*'),_0x190b31=_0x27ccaf['createElement']('a');
_0x190b31['href']=_0x9f7068['href'];
_0x599c92['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x9f7068['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x9f7068['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x15fb11,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x599c92['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x1322aa,_0x53261f){
return _0x53261f?_0x162dec(_0x162dec(_0x1322aa,_0x599c92['ajaxSettings']),_0x53261f):_0x162dec(_0x599c92['ajaxSettings'],_0x1322aa);

},'ajaxPrefilter':_0xe8d093(_0x40d0f5),'ajaxTransport':_0xe8d093(_0x467471),'ajax':function(_0xa82c6a,_0x170c5a){
function _0x32f831(_0x2f3281,_0x36ac1d,_0x36cc39,_0x3bbfea){
var _0x1bb07b,_0x3d57cd,_0x3b85da,_0x33a8e3,_0x448cc8=_0x36ac1d;
if(!_0x10f617){
_0x10f617=!0x0;
_0x2294b1&&_0x34d3ab['clearTimeout'](_0x2294b1);
_0x48e075=void 0x0;
_0x3ef3cf=_0x3bbfea||'';
_0x1f3bc7['readyState']=0x0<_0x2f3281?0x4:0x0;
_0x3bbfea=0xc8<=_0x2f3281&&0x12c>_0x2f3281||0x130===_0x2f3281;
if(_0x36cc39){
_0x3b85da=_0x12fb46;
for(var _0x48c82f=_0x1f3bc7,_0xebb059,_0x10cc86,_0x3e17e9,_0x51d024,_0x2c92b2=_0x3b85da['contents'],_0x2d2177=_0x3b85da['dataTypes'];
'*'===_0x2d2177[0x0];
)_0x2d2177['shift'](),void 0x0===_0xebb059&&(_0xebb059=_0x3b85da['mimeType']||_0x48c82f['getResponseHeader']('Content-Type'));
if(_0xebb059)for(_0x10cc86 in _0x2c92b2)if(_0x2c92b2[_0x10cc86]&&_0x2c92b2[_0x10cc86]['test'](_0xebb059)){
_0x2d2177['unshift'](_0x10cc86);
break;

}if(_0x2d2177[0x0]in _0x36cc39)_0x3e17e9=_0x2d2177[0x0];
else{
for(_0x10cc86 in _0x36cc39){
if(!_0x2d2177[0x0]||_0x3b85da['converters'][_0x10cc86+'\x20'+_0x2d2177[0x0]]){
_0x3e17e9=_0x10cc86;
break;

}_0x51d024||(_0x51d024=_0x10cc86);

}_0x3e17e9=_0x3e17e9||_0x51d024;

}_0x3b85da=_0x36cc39=_0x3e17e9?(_0x3e17e9!==_0x2d2177[0x0]&&_0x2d2177['unshift'](_0x3e17e9),_0x36cc39[_0x3e17e9]):void 0x0;

}var _0x1e9c41;
_0x5c3c05:{
_0x36cc39=_0x12fb46;
_0xebb059=_0x3b85da;
_0x10cc86=_0x1f3bc7;
_0x3e17e9=_0x3bbfea;
var _0x481f7a,_0x561853,_0x29e603;
_0x3b85da={

};
_0x48c82f=_0x36cc39['dataTypes']['slice']();
if(_0x48c82f[0x1])for(_0x481f7a in _0x36cc39['converters'])_0x3b85da[_0x481f7a['toLowerCase']()]=_0x36cc39['converters'][_0x481f7a];
for(_0x51d024=_0x48c82f['shift']();
_0x51d024;
)if(_0x36cc39['responseFields'][_0x51d024]&&(_0x10cc86[_0x36cc39['responseFields'][_0x51d024]]=_0xebb059),!_0x29e603&&_0x3e17e9&&_0x36cc39['dataFilter']&&(_0xebb059=_0x36cc39['dataFilter'](_0xebb059,_0x36cc39['dataType'])),_0x29e603=_0x51d024,_0x51d024=_0x48c82f['shift']())if('*'===_0x51d024)_0x51d024=_0x29e603;
else if('*'!==_0x29e603&&_0x29e603!==_0x51d024){
if(_0x481f7a=_0x3b85da[_0x29e603+'\x20'+_0x51d024]||_0x3b85da['*\x20'+_0x51d024],!_0x481f7a)for(_0x1e9c41 in _0x3b85da)if(_0x561853=_0x1e9c41['split']('\x20'),_0x561853[0x1]===_0x51d024&&(_0x481f7a=_0x3b85da[_0x29e603+'\x20'+_0x561853[0x0]]||_0x3b85da['*\x20'+_0x561853[0x0]])){
!0x0===_0x481f7a?_0x481f7a=_0x3b85da[_0x1e9c41]:!0x0!==_0x3b85da[_0x1e9c41]&&(_0x51d024=_0x561853[0x0],_0x48c82f['unshift'](_0x561853[0x1]));
break;

}if(!0x0!==_0x481f7a)if(_0x481f7a&&_0x36cc39['throws'])_0xebb059=_0x481f7a(_0xebb059);
else try{
_0xebb059=_0x481f7a(_0xebb059);

}catch(_0x47fe73){
_0x1e9c41={
'state':'parsererror','error':_0x481f7a?_0x47fe73:'No\x20conversion\x20from\x20'+_0x29e603+'\x20to\x20'+_0x51d024
};
break _0x5c3c05;

}
}_0x1e9c41={
'state':'success','data':_0xebb059
};

}_0x3b85da=_0x1e9c41;
_0x3bbfea?(_0x12fb46['ifModified']&&(_0x33a8e3=_0x1f3bc7['getResponseHeader']('Last-Modified'),_0x33a8e3&&(_0x599c92['lastModified'][_0x296914]=_0x33a8e3),_0x33a8e3=_0x1f3bc7['getResponseHeader']('etag'),_0x33a8e3&&(_0x599c92['etag'][_0x296914]=_0x33a8e3)),0xcc===_0x2f3281||'HEAD'===_0x12fb46['type']?_0x448cc8='nocontent':0x130===_0x2f3281?_0x448cc8='notmodified':(_0x448cc8=_0x3b85da['state'],_0x1bb07b=_0x3b85da['data'],_0x3d57cd=_0x3b85da['error'],_0x3bbfea=!_0x3d57cd)):(_0x3d57cd=_0x448cc8,!_0x2f3281&&_0x448cc8||(_0x448cc8='error',0x0>_0x2f3281&&(_0x2f3281=0x0)));
_0x1f3bc7['status']=_0x2f3281;
_0x1f3bc7['statusText']=(_0x36ac1d||_0x448cc8)+'';
_0x3bbfea?_0x59e341['resolveWith'](_0x41d80e,[_0x1bb07b,_0x448cc8,_0x1f3bc7]):_0x59e341['rejectWith'](_0x41d80e,[_0x1f3bc7,_0x448cc8,_0x3d57cd]);
_0x1f3bc7['statusCode'](_0x423121);
_0x423121=void 0x0;
_0x56ecf8&&_0x214e98['trigger'](_0x3bbfea?'ajaxSuccess':'ajaxError',[_0x1f3bc7,_0x12fb46,_0x3bbfea?_0x1bb07b:_0x3d57cd]);
_0xb2aac['fireWith'](_0x41d80e,[_0x1f3bc7,_0x448cc8]);
_0x56ecf8&&(_0x214e98['trigger']('ajaxComplete',[_0x1f3bc7,_0x12fb46]),--_0x599c92['active']||_0x599c92['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0xa82c6a&&(_0x170c5a=_0xa82c6a,_0xa82c6a=void 0x0);
_0x170c5a=_0x170c5a||{

};
var _0x48e075,_0x296914,_0x3ef3cf,_0xda37c2,_0x2294b1,_0x50584f,_0x10f617,_0x56ecf8,_0x336b2a,_0x391280,_0x12fb46=_0x599c92['ajaxSetup']({

},_0x170c5a),_0x41d80e=_0x12fb46['context']||_0x12fb46,_0x214e98=_0x12fb46['context']&&(_0x41d80e['nodeType']||_0x41d80e['jquery'])?_0x599c92(_0x41d80e):_0x599c92['event'],_0x59e341=_0x599c92['Deferred'](),_0xb2aac=_0x599c92['Callbacks']('once\x20memory'),_0x423121=_0x12fb46['statusCode']||{

},_0x44a90e={

},_0x2ac37a={

},_0x7340b7='canceled',_0x1f3bc7={
'readyState':0x0,'getResponseHeader':function(_0x143625){
var _0x26aefe;
if(_0x10f617){
if(!_0xda37c2)for(_0xda37c2={

};
_0x26aefe=_0x5b6739['exec'](_0x3ef3cf);
)_0xda37c2[_0x26aefe[0x1]['toLowerCase']()]=_0x26aefe[0x2];
_0x26aefe=_0xda37c2[_0x143625['toLowerCase']()];

}return null==_0x26aefe?null:_0x26aefe;

},'getAllResponseHeaders':function(){
return _0x10f617?_0x3ef3cf:null;

},'setRequestHeader':function(_0x13eeae,_0x54cd2f){
return null==_0x10f617&&(_0x13eeae=_0x2ac37a[_0x13eeae['toLowerCase']()]=_0x2ac37a[_0x13eeae['toLowerCase']()]||_0x13eeae,_0x44a90e[_0x13eeae]=_0x54cd2f),this;

},'overrideMimeType':function(_0x2aa78d){
return null==_0x10f617&&(_0x12fb46['mimeType']=_0x2aa78d),this;

},'statusCode':function(_0x425a19){
var _0x22a849;
if(_0x425a19)if(_0x10f617)_0x1f3bc7['always'](_0x425a19[_0x1f3bc7['status']]);
else for(_0x22a849 in _0x425a19)_0x423121[_0x22a849]=[_0x423121[_0x22a849],_0x425a19[_0x22a849]];
return this;

},'abort':function(_0x55b2d7){
_0x55b2d7=_0x55b2d7||_0x7340b7;
return _0x48e075&&_0x48e075['abort'](_0x55b2d7),_0x32f831(0x0,_0x55b2d7),this;

}
};
if(_0x59e341['promise'](_0x1f3bc7),_0x12fb46['url']=((_0xa82c6a||_0x12fb46['url']||_0x9f7068['href'])+'')['replace'](_0x3d6f72,_0x9f7068['protocol']+'//'),_0x12fb46['type']=_0x170c5a['method']||_0x170c5a['type']||_0x12fb46['method']||_0x12fb46['type'],_0x12fb46['dataTypes']=(_0x12fb46['dataType']||'*')['toLowerCase']()['match'](_0x60894f)||[''],null==_0x12fb46['crossDomain']){
_0x50584f=_0x27ccaf['createElement']('a');
try{
_0x50584f['href']=_0x12fb46['url'],_0x50584f['href']=_0x50584f['href'],_0x12fb46['crossDomain']=_0x190b31['protocol']+'//'+_0x190b31['host']!=_0x50584f['protocol']+'//'+_0x50584f['host'];

}catch(_0x327f91){
_0x12fb46['crossDomain']=!0x0;

}
}if(_0x12fb46['data']&&_0x12fb46['processData']&&'string'!=typeof _0x12fb46['data']&&(_0x12fb46['data']=_0x599c92['param'](_0x12fb46['data'],_0x12fb46['traditional'])),_0x385904(_0x40d0f5,_0x12fb46,_0x170c5a,_0x1f3bc7),_0x10f617)return _0x1f3bc7;
(_0x56ecf8=_0x599c92['event']&&_0x12fb46['global'])&&0x0===_0x599c92['active']++&&_0x599c92['event']['trigger']('ajaxStart');
_0x12fb46['type']=_0x12fb46['type']['toUpperCase']();
_0x12fb46['hasContent']=!_0x5abe3f['test'](_0x12fb46['type']);
_0x296914=_0x12fb46['url']['replace'](_0x13fea7,'');
_0x12fb46['hasContent']?_0x12fb46['data']&&_0x12fb46['processData']&&0x0===(_0x12fb46['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x12fb46['data']=_0x12fb46['data']['replace'](_0x5a33e1,'+')):(_0x391280=_0x12fb46['url']['slice'](_0x296914['length']),_0x12fb46['data']&&(_0x296914+=(_0x37ce2b['test'](_0x296914)?'&':'?')+_0x12fb46['data'],delete _0x12fb46['data']),!0x1===_0x12fb46['cache']&&(_0x296914=_0x296914['replace'](_0x21d850,'$1'),_0x391280=(_0x37ce2b['test'](_0x296914)?'&':'?')+'_='+_0x4d1142++ +_0x391280),_0x12fb46['url']=_0x296914+_0x391280);
_0x12fb46['ifModified']&&(_0x599c92['lastModified'][_0x296914]&&_0x1f3bc7['setRequestHeader']('If-Modified-Since',_0x599c92['lastModified'][_0x296914]),_0x599c92['etag'][_0x296914]&&_0x1f3bc7['setRequestHeader']('If-None-Match',_0x599c92['etag'][_0x296914]));
(_0x12fb46['data']&&_0x12fb46['hasContent']&&!0x1!==_0x12fb46['contentType']||_0x170c5a['contentType'])&&_0x1f3bc7['setRequestHeader']('Content-Type',_0x12fb46['contentType']);
_0x1f3bc7['setRequestHeader']('Accept',_0x12fb46['dataTypes'][0x0]&&_0x12fb46['accepts'][_0x12fb46['dataTypes'][0x0]]?_0x12fb46['accepts'][_0x12fb46['dataTypes'][0x0]]+('*'!==_0x12fb46['dataTypes'][0x0]?',\x20'+_0x15fb11+';
\x20q=0.01':''):_0x12fb46['accepts']['*']);
for(_0x336b2a in _0x12fb46['headers'])_0x1f3bc7['setRequestHeader'](_0x336b2a,_0x12fb46['headers'][_0x336b2a]);
if(_0x12fb46['beforeSend']&&(!0x1===_0x12fb46['beforeSend']['call'](_0x41d80e,_0x1f3bc7,_0x12fb46)||_0x10f617))return _0x1f3bc7['abort']();
if(_0x7340b7='abort',_0xb2aac['add'](_0x12fb46['complete']),_0x1f3bc7['done'](_0x12fb46['success']),_0x1f3bc7['fail'](_0x12fb46['error']),_0x48e075=_0x385904(_0x467471,_0x12fb46,_0x170c5a,_0x1f3bc7)){
if(_0x1f3bc7['readyState']=0x1,_0x56ecf8&&_0x214e98['trigger']('ajaxSend',[_0x1f3bc7,_0x12fb46]),_0x10f617)return _0x1f3bc7;
_0x12fb46['async']&&0x0<_0x12fb46['timeout']&&(_0x2294b1=_0x34d3ab['setTimeout'](function(){
_0x1f3bc7['abort']('timeout');

},_0x12fb46['timeout']));
try{
_0x10f617=!0x1,_0x48e075['send'](_0x44a90e,_0x32f831);

}catch(_0x456281){
if(_0x10f617)throw _0x456281;
_0x32f831(-0x1,_0x456281);

}
}else _0x32f831(-0x1,'No\x20Transport');
return _0x1f3bc7;

},'getJSON':function(_0x176027,_0x4d73da,_0x385b30){
return _0x599c92['get'](_0x176027,_0x4d73da,_0x385b30,'json');

},'getScript':function(_0x597f7f,_0x4e8f5b){
return _0x599c92['get'](_0x597f7f,void 0x0,_0x4e8f5b,'script');

}
});
_0x599c92['each'](['get','post'],function(_0x21f7c2,_0x295d43){
_0x599c92[_0x295d43]=function(_0x185676,_0x282dc0,_0x1306fa,_0x3604f6){
return _0x599c92['isFunction'](_0x282dc0)&&(_0x3604f6=_0x3604f6||_0x1306fa,_0x1306fa=_0x282dc0,_0x282dc0=void 0x0),_0x599c92['ajax'](_0x599c92['extend']({
'url':_0x185676,'type':_0x295d43,'dataType':_0x3604f6,'data':_0x282dc0,'success':_0x1306fa
},_0x599c92['isPlainObject'](_0x185676)&&_0x185676));

};

});
_0x599c92['_evalUrl']=function(_0xf4542b){
return _0x599c92['ajax']({
'url':_0xf4542b,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x599c92['fn']['extend']({
'wrapAll':function(_0xbb5249){
var _0x49be91;
return this[0x0]&&(_0x599c92['isFunction'](_0xbb5249)&&(_0xbb5249=_0xbb5249['call'](this[0x0])),_0x49be91=_0x599c92(_0xbb5249,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x49be91['insertBefore'](this[0x0]),_0x49be91['map'](function(){
for(var _0x18a5ad=this;
_0x18a5ad['firstElementChild'];
)_0x18a5ad=_0x18a5ad['firstElementChild'];
return _0x18a5ad;

})['append'](this)),this;

},'wrapInner':function(_0x3c28be){
return _0x599c92['isFunction'](_0x3c28be)?this['each'](function(_0x40a2d9){
_0x599c92(this)['wrapInner'](_0x3c28be['call'](this,_0x40a2d9));

}):this['each'](function(){
var _0x4a51a9=_0x599c92(this),_0x3f15d7=_0x4a51a9['contents']();
_0x3f15d7['length']?_0x3f15d7['wrapAll'](_0x3c28be):_0x4a51a9['append'](_0x3c28be);

});

},'wrap':function(_0x1e6170){
var _0x3fe08e=_0x599c92['isFunction'](_0x1e6170);
return this['each'](function(_0x36ef22){
_0x599c92(this)['wrapAll'](_0x3fe08e?_0x1e6170['call'](this,_0x36ef22):_0x1e6170);

});

},'unwrap':function(_0x4b4480){
return this['parent'](_0x4b4480)['not']('body')['each'](function(){
_0x599c92(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x599c92['expr']['pseudos']['hidden']=function(_0x43a0ed){
return!_0x599c92['expr']['pseudos']['visible'](_0x43a0ed);

};
_0x599c92['expr']['pseudos']['visible']=function(_0x3b224a){
return!(!_0x3b224a['offsetWidth']&&!_0x3b224a['offsetHeight']&&!_0x3b224a['getClientRects']()['length']);

};
_0x599c92['ajaxSettings']['xhr']=function(){
try{
return new _0x34d3ab['XMLHttpRequest']();

}catch(_0x2ebdcf){

}
};
var _0x3daf3a={
'0':0xc8,1223:0xcc
},_0x5c02aa=_0x599c92['ajaxSettings']['xhr']();
_0x1a572f['cors']=!!_0x5c02aa&&'withCredentials'in _0x5c02aa;
_0x1a572f['ajax']=_0x5c02aa=!!_0x5c02aa;
_0x599c92['ajaxTransport'](function(_0x8dad13){
var _0x595a4a,_0x41364d;
if(_0x1a572f['cors']||_0x5c02aa&&!_0x8dad13['crossDomain'])return{
'send':function(_0x53f656,_0x4c3ccd){
var _0x3e0f84,_0x129c72=_0x8dad13['xhr']();
if(_0x129c72['open'](_0x8dad13['type'],_0x8dad13['url'],_0x8dad13['async'],_0x8dad13['username'],_0x8dad13['password']),_0x8dad13['xhrFields'])for(_0x3e0f84 in _0x8dad13['xhrFields'])_0x129c72[_0x3e0f84]=_0x8dad13['xhrFields'][_0x3e0f84];
_0x8dad13['mimeType']&&_0x129c72['overrideMimeType']&&_0x129c72['overrideMimeType'](_0x8dad13['mimeType']);
_0x8dad13['crossDomain']||_0x53f656['X-Requested-With']||(_0x53f656['X-Requested-With']='XMLHttpRequest');
for(_0x3e0f84 in _0x53f656)_0x129c72['setRequestHeader'](_0x3e0f84,_0x53f656[_0x3e0f84]);
_0x595a4a=function(_0x1c8185){
return function(){
_0x595a4a&&(_0x595a4a=_0x41364d=_0x129c72['onload']=_0x129c72['onerror']=_0x129c72['onabort']=_0x129c72['onreadystatechange']=null,'abort'===_0x1c8185?_0x129c72['abort']():'error'===_0x1c8185?'number'!=typeof _0x129c72['status']?_0x4c3ccd(0x0,'error'):_0x4c3ccd(_0x129c72['status'],_0x129c72['statusText']):_0x4c3ccd(_0x3daf3a[_0x129c72['status']]||_0x129c72['status'],_0x129c72['statusText'],'text'!==(_0x129c72['responseType']||'text')||'string'!=typeof _0x129c72['responseText']?{
'binary':_0x129c72['response']
}:{
'text':_0x129c72['responseText']
},_0x129c72['getAllResponseHeaders']()));

};

};
_0x129c72['onload']=_0x595a4a();
_0x41364d=_0x129c72['onerror']=_0x595a4a('error');
void 0x0!==_0x129c72['onabort']?_0x129c72['onabort']=_0x41364d:_0x129c72['onreadystatechange']=function(){
0x4===_0x129c72['readyState']&&_0x34d3ab['setTimeout'](function(){
_0x595a4a&&_0x41364d();

});

};
_0x595a4a=_0x595a4a('abort');
try{
_0x129c72['send'](_0x8dad13['hasContent']&&_0x8dad13['data']||null);

}catch(_0x40c46b){
if(_0x595a4a)throw _0x40c46b;

}
},'abort':function(){
_0x595a4a&&_0x595a4a();

}
};

});
_0x599c92['ajaxPrefilter'](function(_0x26f72d){
_0x26f72d['crossDomain']&&(_0x26f72d['contents']['script']=!0x1);

});
_0x599c92['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x18e903){
return _0x599c92['globalEval'](_0x18e903),_0x18e903;

}
}
});
_0x599c92['ajaxPrefilter']('script',function(_0x4a3dc8){
void 0x0===_0x4a3dc8['cache']&&(_0x4a3dc8['cache']=!0x1);
_0x4a3dc8['crossDomain']&&(_0x4a3dc8['type']='GET');

});
_0x599c92['ajaxTransport']('script',function(_0x2cca87){
if(_0x2cca87['crossDomain']){
var _0x23b9dc,_0x30dfa8;
return{
'send':function(_0x25bcd3,_0x359b7a){
_0x23b9dc=_0x599c92('<script>')['prop']({
'charset':_0x2cca87['scriptCharset'],'src':_0x2cca87['url']
})['on']('load\x20error',_0x30dfa8=function(_0x44e0ef){
_0x23b9dc['remove']();
_0x30dfa8=null;
_0x44e0ef&&_0x359b7a('error'===_0x44e0ef['type']?0x194:0xc8,_0x44e0ef['type']);

});
_0x27ccaf['head']['appendChild'](_0x23b9dc[0x0]);

},'abort':function(){
_0x30dfa8&&_0x30dfa8();

}
};

}
});
var _0x97fc94=[],_0x416d3d=/(=)\?(?=&|$)|\?\?/;
_0x599c92['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x438060=_0x97fc94['pop']()||_0x599c92['expando']+'_'+_0x4d1142++;
return this[_0x438060]=!0x0,_0x438060;

}
});
_0x599c92['ajaxPrefilter']('json\x20jsonp',function(_0x51abce,_0x5f47cd,_0x175ba5){
var _0x492407,_0x5890a2,_0x4cb3a8,_0x47225a=!0x1!==_0x51abce['jsonp']&&(_0x416d3d['test'](_0x51abce['url'])?'url':'string'==typeof _0x51abce['data']&&0x0===(_0x51abce['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x416d3d['test'](_0x51abce['data'])&&'data');
if(_0x47225a||'jsonp'===_0x51abce['dataTypes'][0x0])return _0x492407=_0x51abce['jsonpCallback']=_0x599c92['isFunction'](_0x51abce['jsonpCallback'])?_0x51abce['jsonpCallback']():_0x51abce['jsonpCallback'],_0x47225a?_0x51abce[_0x47225a]=_0x51abce[_0x47225a]['replace'](_0x416d3d,'$1'+_0x492407):!0x1!==_0x51abce['jsonp']&&(_0x51abce['url']+=(_0x37ce2b['test'](_0x51abce['url'])?'&':'?')+_0x51abce['jsonp']+'='+_0x492407),_0x51abce['converters']['script\x20json']=function(){
return _0x4cb3a8||_0x599c92['error'](_0x492407+'\x20was\x20not\x20called'),_0x4cb3a8[0x0];

},_0x51abce['dataTypes'][0x0]='json',_0x5890a2=_0x34d3ab[_0x492407],_0x34d3ab[_0x492407]=function(){
_0x4cb3a8=arguments;

},_0x175ba5['always'](function(){
void 0x0===_0x5890a2?_0x599c92(_0x34d3ab)['removeProp'](_0x492407):_0x34d3ab[_0x492407]=_0x5890a2;
_0x51abce[_0x492407]&&(_0x51abce['jsonpCallback']=_0x5f47cd['jsonpCallback'],_0x97fc94['push'](_0x492407));
_0x4cb3a8&&_0x599c92['isFunction'](_0x5890a2)&&_0x5890a2(_0x4cb3a8[0x0]);
_0x4cb3a8=_0x5890a2=void 0x0;

}),'script';

});
var _0xdc4eb4=_0x1a572f,_0x4502f1,_0x26cd91=_0x27ccaf['implementation']['createHTMLDocument']('')['body'];
_0x4502f1=(_0x26cd91['innerHTML']='<form></form><form></form>',0x2===_0x26cd91['childNodes']['length']);
_0xdc4eb4['createHTMLDocument']=_0x4502f1;
_0x599c92['parseHTML']=function(_0x269eea,_0x189ed2,_0xe98b40){
if('string'!=typeof _0x269eea)return[];
'boolean'==typeof _0x189ed2&&(_0xe98b40=_0x189ed2,_0x189ed2=!0x1);
var _0x49d706,_0x414da3,_0x1d571b;
return _0x189ed2||(_0x1a572f['createHTMLDocument']?(_0x189ed2=_0x27ccaf['implementation']['createHTMLDocument'](''),_0x49d706=_0x189ed2['createElement']('base'),_0x49d706['href']=_0x27ccaf['location']['href'],_0x189ed2['head']['appendChild'](_0x49d706)):_0x189ed2=_0x27ccaf),_0x414da3=_0x36ecd8['exec'](_0x269eea),_0x1d571b=!_0xe98b40&&[],_0x414da3?[_0x189ed2['createElement'](_0x414da3[0x1])]:(_0x414da3=_0x53a372([_0x269eea],_0x189ed2,_0x1d571b),_0x1d571b&&_0x1d571b['length']&&_0x599c92(_0x1d571b)['remove'](),_0x599c92['merge']([],_0x414da3['childNodes']));

};
_0x599c92['fn']['load']=function(_0x32357b,_0x3a113b,_0x5eb46b){
var _0x5bc9f6,_0x5e8eed,_0x28e5c4,_0x42c990=this,_0x17178a=_0x32357b['indexOf']('\x20');
return-0x1<_0x17178a&&(_0x5bc9f6=_0x26d68e(_0x32357b['slice'](_0x17178a)),_0x32357b=_0x32357b['slice'](0x0,_0x17178a)),_0x599c92['isFunction'](_0x3a113b)?(_0x5eb46b=_0x3a113b,_0x3a113b=void 0x0):_0x3a113b&&'object'==typeof _0x3a113b&&(_0x5e8eed='POST'),0x0<_0x42c990['length']&&_0x599c92['ajax']({
'url':_0x32357b,'type':_0x5e8eed||'GET','dataType':'html','data':_0x3a113b
})['done'](function(_0x582758){
_0x28e5c4=arguments;
_0x42c990['html'](_0x5bc9f6?_0x599c92('<div>')['append'](_0x599c92['parseHTML'](_0x582758))['find'](_0x5bc9f6):_0x582758);

})['always'](_0x5eb46b&&function(_0x160148,_0x3c81ec){
_0x42c990['each'](function(){
_0x5eb46b['apply'](this,_0x28e5c4||[_0x160148['responseText'],_0x3c81ec,_0x160148]);

});

}),this;

};
_0x599c92['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x1e57aa,_0x4c3230){
_0x599c92['fn'][_0x4c3230]=function(_0x1bcb09){
return this['on'](_0x4c3230,_0x1bcb09);

};

});
_0x599c92['expr']['pseudos']['animated']=function(_0x12b972){
return _0x599c92['grep'](_0x599c92['timers'],function(_0x54208e){
return _0x12b972===_0x54208e['elem'];

})['length'];

};
_0x599c92['offset']={
'setOffset':function(_0x1924bb,_0x8579f7,_0x33567c){
var _0x12e530,_0x15d393,_0x3f93b3,_0x20746c,_0x38fb39,_0x86c759,_0x11488f=_0x599c92['css'](_0x1924bb,'position'),_0x443009=_0x599c92(_0x1924bb),_0xb24673={

};
'static'===_0x11488f&&(_0x1924bb['style']['position']='relative');
_0x38fb39=_0x443009['offset']();
_0x3f93b3=_0x599c92['css'](_0x1924bb,'top');
_0x86c759=_0x599c92['css'](_0x1924bb,'left');
('absolute'===_0x11488f||'fixed'===_0x11488f)&&-0x1<(_0x3f93b3+_0x86c759)['indexOf']('auto')?(_0x12e530=_0x443009['position'](),_0x20746c=_0x12e530['top'],_0x15d393=_0x12e530['left']):(_0x20746c=parseFloat(_0x3f93b3)||0x0,_0x15d393=parseFloat(_0x86c759)||0x0);
_0x599c92['isFunction'](_0x8579f7)&&(_0x8579f7=_0x8579f7['call'](_0x1924bb,_0x33567c,_0x599c92['extend']({

},_0x38fb39)));
null!=_0x8579f7['top']&&(_0xb24673['top']=_0x8579f7['top']-_0x38fb39['top']+_0x20746c);
null!=_0x8579f7['left']&&(_0xb24673['left']=_0x8579f7['left']-_0x38fb39['left']+_0x15d393);
'using'in _0x8579f7?_0x8579f7['using']['call'](_0x1924bb,_0xb24673):_0x443009['css'](_0xb24673);

}
};
_0x599c92['fn']['extend']({
'offset':function(_0x5301b2){
if(arguments['length'])return void 0x0===_0x5301b2?this:this['each'](function(_0x34397e){
_0x599c92['offset']['setOffset'](this,_0x5301b2,_0x34397e);

});
var _0x45ebcb,_0x1f1842,_0x3ac371,_0x3c549f,_0x239a17=this[0x0];
if(_0x239a17)return _0x239a17['getClientRects']()['length']?(_0x3ac371=_0x239a17['getBoundingClientRect'](),_0x45ebcb=_0x239a17['ownerDocument'],_0x1f1842=_0x45ebcb['documentElement'],_0x3c549f=_0x45ebcb['defaultView'],{
'top':_0x3ac371['top']+_0x3c549f['pageYOffset']-_0x1f1842['clientTop'],'left':_0x3ac371['left']+_0x3c549f['pageXOffset']-_0x1f1842['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x3649c9,_0x71006e,_0x45cc85=this[0x0],_0x4bf2b4={
'top':0x0,'left':0x0
};
return'fixed'===_0x599c92['css'](_0x45cc85,'position')?_0x71006e=_0x45cc85['getBoundingClientRect']():(_0x3649c9=this['offsetParent'](),_0x71006e=this['offset'](),_0x5310c6(_0x3649c9[0x0],'html')||(_0x4bf2b4=_0x3649c9['offset']()),_0x4bf2b4={
'top':_0x4bf2b4['top']+_0x599c92['css'](_0x3649c9[0x0],'borderTopWidth',!0x0),'left':_0x4bf2b4['left']+_0x599c92['css'](_0x3649c9[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x71006e['top']-_0x4bf2b4['top']-_0x599c92['css'](_0x45cc85,'marginTop',!0x0),'left':_0x71006e['left']-_0x4bf2b4['left']-_0x599c92['css'](_0x45cc85,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x1fb037=this['offsetParent'];
_0x1fb037&&'static'===_0x599c92['css'](_0x1fb037,'position');
)_0x1fb037=_0x1fb037['offsetParent'];
return _0x1fb037||_0x561b4f;

});

}
});
_0x599c92['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x6c83a6,_0x2d3f1b){
var _0x17c2d4='pageYOffset'===_0x2d3f1b;
_0x599c92['fn'][_0x6c83a6]=function(_0x16f7fb){
return _0x10f7ba(this,function(_0x28fdd8,_0x58cb50,_0x131d64){
var _0x439045;
return _0x599c92['isWindow'](_0x28fdd8)?_0x439045=_0x28fdd8:0x9===_0x28fdd8['nodeType']&&(_0x439045=_0x28fdd8['defaultView']),void 0x0===_0x131d64?_0x439045?_0x439045[_0x2d3f1b]:_0x28fdd8[_0x58cb50]:void(_0x439045?_0x439045['scrollTo'](_0x17c2d4?_0x439045['pageXOffset']:_0x131d64,_0x17c2d4?_0x131d64:_0x439045['pageYOffset']):_0x28fdd8[_0x58cb50]=_0x131d64);

},_0x6c83a6,_0x16f7fb,arguments['length']);

};

});
_0x599c92['each'](['top','left'],function(_0x5eda4a,_0xcc086){
_0x599c92['cssHooks'][_0xcc086]=_0x48db82(_0x1a572f['pixelPosition'],function(_0x4e3b29,_0x43334a){
if(_0x43334a)return _0x43334a=_0x3bb92a(_0x4e3b29,_0xcc086),_0x504a24['test'](_0x43334a)?_0x599c92(_0x4e3b29)['position']()[_0xcc086]+'px':_0x43334a;

});

});
_0x599c92['each']({
'Height':'height','Width':'width'
},function(_0x57ed9b,_0x5dc289){
_0x599c92['each']({
'padding':'inner'+_0x57ed9b,'content':_0x5dc289,'':'outer'+_0x57ed9b
},function(_0x4ce028,_0x4f3781){
_0x599c92['fn'][_0x4f3781]=function(_0xcf2081,_0x47dc87){
var _0x20846a=arguments['length']&&(_0x4ce028||'boolean'!=typeof _0xcf2081),_0x3ac6cd=_0x4ce028||(!0x0===_0xcf2081||!0x0===_0x47dc87?'margin':'border');
return _0x10f7ba(this,function(_0x2f51d3,_0x8d9142,_0x6f512c){
var _0x5522e1;
return _0x599c92['isWindow'](_0x2f51d3)?0x0===_0x4f3781['indexOf']('outer')?_0x2f51d3['inner'+_0x57ed9b]:_0x2f51d3['document']['documentElement']['client'+_0x57ed9b]:0x9===_0x2f51d3['nodeType']?(_0x5522e1=_0x2f51d3['documentElement'],Math['max'](_0x2f51d3['body']['scroll'+_0x57ed9b],_0x5522e1['scroll'+_0x57ed9b],_0x2f51d3['body']['offset'+_0x57ed9b],_0x5522e1['offset'+_0x57ed9b],_0x5522e1['client'+_0x57ed9b])):void 0x0===_0x6f512c?_0x599c92['css'](_0x2f51d3,_0x8d9142,_0x3ac6cd):_0x599c92['style'](_0x2f51d3,_0x8d9142,_0x6f512c,_0x3ac6cd);

},_0x5dc289,_0x20846a?_0xcf2081:void 0x0,_0x20846a);

};

});

});
_0x599c92['fn']['extend']({
'bind':function(_0xc4b79e,_0x2ebb4d,_0x38a3c4){
return this['on'](_0xc4b79e,null,_0x2ebb4d,_0x38a3c4);

},'unbind':function(_0x4add63,_0x3ce910){
return this['off'](_0x4add63,null,_0x3ce910);

},'delegate':function(_0x5640e1,_0x5b7110,_0xaaa6e9,_0x252dcd){
return this['on'](_0x5b7110,_0x5640e1,_0xaaa6e9,_0x252dcd);

},'undelegate':function(_0x44ca72,_0x1c4ff7,_0xb527ba){
return 0x1===arguments['length']?this['off'](_0x44ca72,'**'):this['off'](_0x1c4ff7,_0x44ca72||'**',_0xb527ba);

}
});
_0x599c92['holdReady']=function(_0x23c51e){
_0x23c51e?_0x599c92['readyWait']++:_0x599c92['ready'](!0x0);

};
_0x599c92['isArray']=Array['isArray'];
_0x599c92['parseJSON']=JSON['parse'];
_0x599c92['nodeName']=_0x5310c6;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x599c92;

});
var _0x2f9f7e=_0x34d3ab['jQuery'],_0x59ac98=_0x34d3ab['$'];
return _0x599c92['noConflict']=function(_0x277584){
return _0x34d3ab['$']===_0x599c92&&(_0x34d3ab['$']=_0x59ac98),_0x277584&&_0x34d3ab['jQuery']===_0x599c92&&(_0x34d3ab['jQuery']=_0x2f9f7e),_0x599c92;

},_0x142d32||(_0x34d3ab['jQuery']=_0x34d3ab['$']=_0x599c92),_0x599c92;

});
function getInternetExplorerVersion(){
var _0x473d7b=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x473d7b=parseFloat(RegExp['$1']));
return _0x473d7b;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x41ac66){
for(var _0x3a680f=window['location']['search']['substring'](0x1)['split']('&'),_0x4357ff=0x0;
_0x4357ff<_0x3a680f['length'];
_0x4357ff++){
var _0x444e20=_0x3a680f[_0x4357ff]['split']('=');
if(decodeURIComponent(_0x444e20[0x0])==_0x41ac66)return decodeURIComponent(_0x444e20[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x33fba1,_0x18a19f){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x18a19f||null;
this['settings']={

};
for(var _0x24a175 in this['defaults'])this['settings'][_0x24a175]=this['defaults'][_0x24a175];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x33fba1))for(var _0x34c694 in _0x33fba1)this['settings'][_0x34c694]=_0x33fba1[_0x34c694];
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
var _0x113a90=this,_0x1ad96d=this['settings'],_0x4ab829={

},_0x31bb46;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x4ab829=jukebox['Manager']['features']);
if(!0x0===_0x4ab829['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x305b76=function(_0x1624d6){
_0x113a90['__addToManager'](_0x1624d6);

};
this['context']['addEventListener']('canplaythrough',_0x305b76,!0x0);
window['setTimeout'](function(){
_0x113a90['context']['removeEventListener']('canplaythrough',_0x305b76,!0x0);
_0x305b76('timeout');

},_0x1ad96d['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x31bb46 in this['HTML5API'])this[_0x31bb46]=this['HTML5API'][_0x31bb46];
0x1<_0x4ab829['channels']?!0x0===_0x1ad96d['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x1ad96d['spritemap'][_0x1ad96d['autoplay']]&&this['play'](_0x1ad96d['autoplay']):0x1===_0x4ab829['channels']&&void 0x0!==_0x1ad96d['spritemap'][_0x1ad96d['autoplay']]&&(this['backgroundMusic']=_0x1ad96d['spritemap'][_0x1ad96d['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x1ad96d['autoplay']));
0x1==_0x4ab829['channels']&&!0x0!==_0x1ad96d['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x113a90['isPlaying']&&(_0x113a90['pause'](),_0x113a90['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x113a90['__wasAutoPaused']&&(_0x113a90['resume'](),delete _0x113a90['_wasAutoPaused']);

}));

}else if(!0x0===_0x4ab829['flashaudio']){
for(_0x31bb46 in this['FLASHAPI'])this[_0x31bb46]=this['FLASHAPI'][_0x31bb46];
_0x4ab829=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x1ad96d['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x4ab829);
!0x0===_0x1ad96d['autoplay']?this['play'](0x0):_0x1ad96d['spritemap'][_0x1ad96d['autoplay']]&&this['play'](_0x1ad96d['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x43ac71){
var _0x5a1e5b,_0xf2bcc4=this['settings']['flashMediaElement'],_0x11732d,_0x2a0e77={
'flashvars':_0x43ac71['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x5a1e5b=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x5a1e5b);
var _0x4b2d70=document['createElement']('object');
_0x4b2d70['id']='jukebox-flashstream-'+this['id'];
_0x4b2d70['setAttribute']('type','application/x-shockwave-flash');
_0x4b2d70['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x4b2d70['setAttribute']('width','0');
_0x4b2d70['setAttribute']('height','0');
_0x2a0e77['movie']=_0xf2bcc4+'?x='+(Date['now']?Date['now']():+new Date());
_0x2a0e77['flashvars']=_0x43ac71['join']('&amp;
');
for(_0x11732d in _0x2a0e77)_0x43ac71=document['createElement']('param'),_0x43ac71['setAttribute']('name',_0x11732d),_0x43ac71['setAttribute']('value',_0x2a0e77[_0x11732d]),_0x4b2d70['appendChild'](_0x43ac71);
_0x5a1e5b['outerHTML']=_0x4b2d70['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x5a1e5b=document['createElement']('embed');
_0x5a1e5b['id']='jukebox-flashstream-'+this['id'];
_0x5a1e5b['setAttribute']('type','application/x-shockwave-flash');
_0x5a1e5b['setAttribute']('width','100');
_0x5a1e5b['setAttribute']('height','100');
_0x2a0e77['play']=!0x1;
_0x2a0e77['loop']=!0x1;
_0x2a0e77['src']=_0xf2bcc4+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x11732d in _0x2a0e77)_0x5a1e5b['setAttribute'](_0x11732d,_0x2a0e77[_0x11732d]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x5a1e5b);
this['context']=_0x5a1e5b;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x4515e3=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x4515e3,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x4515e3-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0xc0f1f,_0x1be55b){
if(null!==this['isPlaying']&&!0x0!==_0x1be55b)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0xc0f1f,this['id']);
else{
var _0x2d5a7b=this['settings']['spritemap'],_0x325768;
if(void 0x0!==_0x2d5a7b[_0xc0f1f])_0x325768=_0x2d5a7b[_0xc0f1f]['start'];
else if('number'===typeof _0xc0f1f){
_0x325768=_0xc0f1f;
for(var _0x167c15 in _0x2d5a7b)if(_0x325768>=_0x2d5a7b[_0x167c15]['start']&&_0x325768<=_0x2d5a7b[_0x167c15]['end']){
_0xc0f1f=_0x167c15;
break;

}
}void 0x0!==_0x325768&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x2d5a7b[_0xc0f1f])&&(this['isPlaying']=this['settings']['spritemap'][_0xc0f1f],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x325768));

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

},'resume':function(_0x2440fd){
_0x2440fd='number'===typeof _0x2440fd?_0x2440fd:this['__lastPosition'];
if(null!==_0x2440fd)return this['play'](_0x2440fd),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x54a384){
this['context']['volume']=_0x54a384;
return 0.0001>Math['abs'](this['context']['volume']-_0x54a384)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x3867af){
try{
return this['context']['currentTime']=_0x3867af,!0x0;

}catch(_0x56b1bd){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x5e0f17){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x5e0f17),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x350e7e){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x350e7e):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x29cf2b){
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
for(var _0x25ff4b in this['defaults'])this['settings'][_0x25ff4b]=this['defaults'][_0x25ff4b];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x29cf2b))for(var _0x295bc9 in _0x29cf2b)this['settings'][_0x295bc9]=_0x29cf2b[_0x295bc9];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x362b0d=window['Audio']&&new Audio();
if(_0x362b0d&&_0x362b0d['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x303f67=[{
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
}],_0x8248d1,_0x183eb2,_0x3a7629=0x0,_0x14681f=_0x303f67['length'];
_0x3a7629<_0x14681f;
_0x3a7629++)if(_0x183eb2=_0x303f67[_0x3a7629]['e'],_0x303f67[_0x3a7629]['m']['length']&&'object'===typeof _0x303f67[_0x3a7629]['m'])for(var _0x21619a=0x0,_0x213652=_0x303f67[_0x3a7629]['m']['length'];
_0x21619a<_0x213652;
_0x21619a++)if(_0x8248d1=_0x303f67[_0x3a7629]['m'][_0x21619a],''!==_0x362b0d['canPlayType'](_0x8248d1)){
this['codecs'][_0x183eb2]=_0x8248d1;
break;

}else this['codecs'][_0x183eb2]||(this['codecs'][_0x183eb2]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x362b0d['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x362b0d['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x900145){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x482f0f){
return this['__players']&&void 0x0!==this['__players'][_0x482f0f]?this['__players'][_0x482f0f]:null;

},'__getClone':function(_0x3508e6,_0x3e917d){
for(var _0x254a11 in this['__clones']){
var _0x523176=this['__clones'][_0x254a11];
if(null===_0x523176['isPlaying']&&_0x523176['origin']===_0x3508e6)return _0x523176;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x3e917d)){
_0x254a11={

};
for(var _0x444ea7 in _0x3e917d)_0x254a11[_0x444ea7]=_0x3e917d[_0x444ea7];
_0x254a11['autoplay']=!0x1;
_0x444ea7=new jukebox['Player'](_0x254a11,_0x3508e6);
_0x444ea7['isClone']=!0x0;
_0x444ea7['wasReady']=!0x1;
return this['__clones'][_0x444ea7['id']]=_0x444ea7;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0xc29a0a=this['__queue'][0x0],_0x2c022e=this['__getPlayerById'](_0xc29a0a['origin']);
if(null!==_0x2c022e){
var _0x4b4fc1=this['__getClone'](_0xc29a0a['origin'],_0x2c022e['settings']);
null!==_0x4b4fc1&&(!0x0===this['features']['volume']&&(_0x2c022e=this['__players'][_0xc29a0a['origin']])&&_0x4b4fc1['setVolume'](_0x2c022e['getVolume']()),this['add'](_0x4b4fc1),_0x4b4fc1['play'](_0xc29a0a['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x4b4fc1 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0xc29a0a=this['__queue'][0x0],_0x2c022e=this['__getPlayerById'](_0xc29a0a['origin']),null!==_0x2c022e&&_0x2c022e['play'](_0xc29a0a['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0xc29a0a=this['__players'][_0x4b4fc1],_0x2c022e=_0xc29a0a['getCurrentTime']()||0x0,_0xc29a0a['isPlaying']&&!0x1===_0xc29a0a['wasReady']?_0xc29a0a['wasReady']=_0xc29a0a['setCurrentTime'](_0xc29a0a['isPlaying']['start']):_0xc29a0a['isPlaying']&&!0x0===_0xc29a0a['wasReady']?_0x2c022e>_0xc29a0a['isPlaying']['end']&&(!0x0===_0xc29a0a['isPlaying']['loop']?_0xc29a0a['play'](_0xc29a0a['isPlaying']['start'],!0x0):_0xc29a0a['stop']()):_0xc29a0a['isClone']&&null===_0xc29a0a['isPlaying']?this['remove'](_0xc29a0a):void 0x0!==_0xc29a0a['backgroundMusic']&&null===_0xc29a0a['isPlaying']&&_0x2c022e>_0xc29a0a['backgroundMusic']['end']&&_0xc29a0a['backgroundHackForiOS']();

},'getPlayableResource':function(_0x208e86){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x208e86)&&(_0x208e86=[_0x208e86]);
for(var _0x46d297=0x0,_0x5198e1=_0x208e86['length'];
_0x46d297<_0x5198e1;
_0x46d297++){
var _0x3a1b09=_0x208e86[_0x46d297],_0x227327=_0x3a1b09['match'](/\.([^\.]*)$/)[0x1];
if(_0x227327&&this['codecs'][_0x227327])return _0x3a1b09;

}return null;

},'add':function(_0x1f0689){
return _0x1f0689 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x1f0689['id']]?(this['__playersLength']++,this['__players'][_0x1f0689['id']]=_0x1f0689,!0x0):!0x1;

},'remove':function(_0x1378e5){
return _0x1378e5 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x1378e5['id']]?(this['__playersLength']--,delete this['__players'][_0x1378e5['id']],!0x0):!0x1;

},'addToQueue':function(_0x3b38d6,_0x52eaa0){
return('string'===typeof _0x3b38d6||'number'===typeof _0x3b38d6)&&void 0x0!==this['__players'][_0x52eaa0]?(this['__queue']['push']({
'pointer':_0x3b38d6,'origin':_0x52eaa0
}),!0x0):!0x1;

}
};
(function(){
var _0x23155e=function(){
this['init']();

};
_0x23155e['prototype']={
'init':function(){
var _0x1f5e40=this||_0x9aa5d7;
_0x1f5e40['_counter']=0x3e8;
_0x1f5e40['_html5AudioPool']=[];
_0x1f5e40['html5PoolSize']=0xa;
_0x1f5e40['_codecs']={

};
_0x1f5e40['_howls']=[];
_0x1f5e40['_muted']=!0x1;
_0x1f5e40['_volume']=0x1;
_0x1f5e40['_canPlayEvent']='canplaythrough';
_0x1f5e40['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x1f5e40['masterGain']=null;
_0x1f5e40['noAudio']=!0x1;
_0x1f5e40['usingWebAudio']=!0x0;
_0x1f5e40['autoSuspend']=!0x1;
_0x1f5e40['ctx']=null;
_0x1f5e40['autoUnlock']=!0x0;
_0x1f5e40['_setup']();
return _0x1f5e40;

},'volume':function(_0x258fcb){
var _0x2fd377=this||_0x9aa5d7;
_0x258fcb=parseFloat(_0x258fcb);
_0x2fd377['ctx']||_0x2e417f();
if('undefined'!==typeof _0x258fcb&&0x0<=_0x258fcb&&0x1>=_0x258fcb){
_0x2fd377['_volume']=_0x258fcb;
if(_0x2fd377['_muted'])return _0x2fd377;
_0x2fd377['usingWebAudio']&&_0x2fd377['masterGain']['gain']['setValueAtTime'](_0x258fcb,_0x9aa5d7['ctx']['currentTime']);
for(var _0x5ac804=0x0;
_0x5ac804<_0x2fd377['_howls']['length'];
_0x5ac804++)if(!_0x2fd377['_howls'][_0x5ac804]['_webAudio'])for(var _0x2fb515=_0x2fd377['_howls'][_0x5ac804]['_getSoundIds'](),_0x4723bd=0x0;
_0x4723bd<_0x2fb515['length'];
_0x4723bd++){
var _0x42cf57=_0x2fd377['_howls'][_0x5ac804]['_soundById'](_0x2fb515[_0x4723bd]);
_0x42cf57&&_0x42cf57['_node']&&(_0x42cf57['_node']['volume']=_0x42cf57['_volume']*_0x258fcb);

}return _0x2fd377;

}return _0x2fd377['_volume'];

},'mute':function(_0x5ecfd5){
var _0x2085c0=this||_0x9aa5d7;
_0x2085c0['ctx']||_0x2e417f();
_0x2085c0['_muted']=_0x5ecfd5;
_0x2085c0['usingWebAudio']&&_0x2085c0['masterGain']['gain']['setValueAtTime'](_0x5ecfd5?0x0:_0x2085c0['_volume'],_0x9aa5d7['ctx']['currentTime']);
for(var _0x388ace=0x0;
_0x388ace<_0x2085c0['_howls']['length'];
_0x388ace++)if(!_0x2085c0['_howls'][_0x388ace]['_webAudio'])for(var _0x12bd4a=_0x2085c0['_howls'][_0x388ace]['_getSoundIds'](),_0x4d6c21=0x0;
_0x4d6c21<_0x12bd4a['length'];
_0x4d6c21++){
var _0x44cfb9=_0x2085c0['_howls'][_0x388ace]['_soundById'](_0x12bd4a[_0x4d6c21]);
_0x44cfb9&&_0x44cfb9['_node']&&(_0x44cfb9['_node']['muted']=_0x5ecfd5?!0x0:_0x44cfb9['_muted']);

}return _0x2085c0;

},'stop':function(){
for(var _0x17b813=this||_0x9aa5d7,_0x3f0a27=0x0;
_0x3f0a27<_0x17b813['_howls']['length'];
_0x3f0a27++)_0x17b813['_howls'][_0x3f0a27]['stop']();
return _0x17b813;

},'unload':function(){
for(var _0x64de27=this||_0x9aa5d7,_0x3da3ab=_0x64de27['_howls']['length']-0x1;
0x0<=_0x3da3ab;
_0x3da3ab--)_0x64de27['_howls'][_0x3da3ab]['unload']();
_0x64de27['usingWebAudio']&&_0x64de27['ctx']&&'undefined'!==typeof _0x64de27['ctx']['close']&&(_0x64de27['ctx']['close'](),_0x64de27['ctx']=null,_0x2e417f());
return _0x64de27;

},'codecs':function(_0x24f926){
return(this||_0x9aa5d7)['_codecs'][_0x24f926['replace'](/^x-/,'')];

},'_setup':function(){
var _0x3b6c3b=this||_0x9aa5d7;
_0x3b6c3b['state']=_0x3b6c3b['ctx']?_0x3b6c3b['ctx']['state']||'suspended':'suspended';
_0x3b6c3b['_autoSuspend']();
if(!_0x3b6c3b['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x103cf6=new Audio();
'undefined'===typeof _0x103cf6['oncanplaythrough']&&(_0x3b6c3b['_canPlayEvent']='canplay');

}catch(_0x234323){
_0x3b6c3b['noAudio']=!0x0;

}else _0x3b6c3b['noAudio']=!0x0;
try{
_0x103cf6=new Audio(),_0x103cf6['muted']&&(_0x3b6c3b['noAudio']=!0x0);

}catch(_0x43e99f){

}_0x3b6c3b['noAudio']||_0x3b6c3b['_setupCodecs']();
return _0x3b6c3b;

},'_setupCodecs':function(){
var _0x4e864a=this||_0x9aa5d7,_0x32cd21=null;
try{
_0x32cd21='undefined'!==typeof Audio?new Audio():null;

}catch(_0x53cab3){
return _0x4e864a;

}if(!_0x32cd21||'function'!==typeof _0x32cd21['canPlayType'])return _0x4e864a;
var _0x47b7d5=_0x32cd21['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x278a50=_0x4e864a['_navigator']&&_0x4e864a['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x278a50=_0x278a50&&0x21>parseInt(_0x278a50[0x0]['split']('/')[0x1],0xa);
_0x4e864a['_codecs']={
'mp3':!(_0x278a50||!_0x47b7d5&&!_0x32cd21['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x47b7d5,'opus':!!_0x32cd21['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x32cd21['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x32cd21['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x32cd21['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x32cd21['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x32cd21['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x32cd21['canPlayType']('audio/x-m4a;
')||_0x32cd21['canPlayType']('audio/m4a;
')||_0x32cd21['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x32cd21['canPlayType']('audio/x-m4b;
')||_0x32cd21['canPlayType']('audio/m4b;
')||_0x32cd21['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x32cd21['canPlayType']('audio/x-mp4;
')||_0x32cd21['canPlayType']('audio/mp4;
')||_0x32cd21['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x32cd21['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x32cd21['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x32cd21['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x32cd21['canPlayType']('audio/x-flac;
')||_0x32cd21['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x4e864a;

},'_unlockAudio':function(){
var _0x3bfd3f=this||_0x9aa5d7;
if(!_0x3bfd3f['_audioUnlocked']&&_0x3bfd3f['ctx']){
_0x3bfd3f['_audioUnlocked']=!0x1;
_0x3bfd3f['autoUnlock']=!0x1;
!_0x3bfd3f['_mobileUnloaded']&&0xac44!==_0x3bfd3f['ctx']['sampleRate']&&(_0x3bfd3f['_mobileUnloaded']=!0x0,_0x3bfd3f['unload']());
_0x3bfd3f['_scratchBuffer']=_0x3bfd3f['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x21889f=function(){
for(;
_0x3bfd3f['_html5AudioPool']['length']<_0x3bfd3f['html5PoolSize'];
)try{
var _0xa6dfec=new Audio();
_0xa6dfec['_unlocked']=!0x0;
_0x3bfd3f['_releaseHtml5Audio'](_0xa6dfec);

}catch(_0x477717){
_0x3bfd3f['noAudio']=!0x0;
break;

}for(_0xa6dfec=0x0;
_0xa6dfec<_0x3bfd3f['_howls']['length'];
_0xa6dfec++)if(!_0x3bfd3f['_howls'][_0xa6dfec]['_webAudio'])for(var _0x6b7ef3=_0x3bfd3f['_howls'][_0xa6dfec]['_getSoundIds'](),_0x488e78=0x0;
_0x488e78<_0x6b7ef3['length'];
_0x488e78++){
var _0x170714=_0x3bfd3f['_howls'][_0xa6dfec]['_soundById'](_0x6b7ef3[_0x488e78]);
_0x170714&&_0x170714['_node']&&!_0x170714['_node']['_unlocked']&&(_0x170714['_node']['_unlocked']=!0x0,_0x170714['_node']['load']());

}_0x3bfd3f['_autoResume']();
var _0x273527=_0x3bfd3f['ctx']['createBufferSource']();
_0x273527['buffer']=_0x3bfd3f['_scratchBuffer'];
_0x273527['connect'](_0x3bfd3f['ctx']['destination']);
'undefined'===typeof _0x273527['start']?_0x273527['noteOn'](0x0):_0x273527['start'](0x0);
'function'===typeof _0x3bfd3f['ctx']['resume']&&_0x3bfd3f['ctx']['resume']();
_0x273527['onended']=function(){
_0x273527['disconnect'](0x0);
_0x3bfd3f['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x21889f,!0x0);
document['removeEventListener']('touchend',_0x21889f,!0x0);
document['removeEventListener']('click',_0x21889f,!0x0);
for(var _0x293131=0x0;
_0x293131<_0x3bfd3f['_howls']['length'];
_0x293131++)_0x3bfd3f['_howls'][_0x293131]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x21889f,!0x0);
document['addEventListener']('touchend',_0x21889f,!0x0);
document['addEventListener']('click',_0x21889f,!0x0);
return _0x3bfd3f;

}
},'_obtainHtml5Audio':function(){
var _0x2c6887=this||_0x9aa5d7;
if(_0x2c6887['_html5AudioPool']['length'])return _0x2c6887['_html5AudioPool']['pop']();
(_0x2c6887=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x2c6887 instanceof Promise||'function'===typeof _0x2c6887['then'])&&_0x2c6887['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x30258c){
var _0x6add88=this||_0x9aa5d7;
_0x30258c['_unlocked']&&_0x6add88['_html5AudioPool']['push'](_0x30258c);
return _0x6add88;

},'_autoSuspend':function(){
var _0x33e317=this;
if(_0x33e317['autoSuspend']&&_0x33e317['ctx']&&'undefined'!==typeof _0x33e317['ctx']['suspend']&&_0x9aa5d7['usingWebAudio']){
for(var _0x4f666b=0x0;
_0x4f666b<_0x33e317['_howls']['length'];
_0x4f666b++)if(_0x33e317['_howls'][_0x4f666b]['_webAudio'])for(var _0x2b616a=0x0;
_0x2b616a<_0x33e317['_howls'][_0x4f666b]['_sounds']['length'];
_0x2b616a++)if(!_0x33e317['_howls'][_0x4f666b]['_sounds'][_0x2b616a]['_paused'])return _0x33e317;
_0x33e317['_suspendTimer']&&clearTimeout(_0x33e317['_suspendTimer']);
_0x33e317['_suspendTimer']=setTimeout(function(){
if(_0x33e317['autoSuspend']){
_0x33e317['_suspendTimer']=null;
_0x33e317['state']='suspending';
var _0x317c23=function(){
_0x33e317['state']='suspended';
_0x33e317['_resumeAfterSuspend']&&(delete _0x33e317['_resumeAfterSuspend'],_0x33e317['_autoResume']());

};
_0x33e317['ctx']['suspend']()['then'](_0x317c23,_0x317c23);

}
},0x7530);
return _0x33e317;

}
},'_autoResume':function(){
var _0x4c608d=this;
if(_0x4c608d['ctx']&&'undefined'!==typeof _0x4c608d['ctx']['resume']&&_0x9aa5d7['usingWebAudio'])return'running'===_0x4c608d['state']&&'interrupted'!==_0x4c608d['ctx']['state']&&_0x4c608d['_suspendTimer']?(clearTimeout(_0x4c608d['_suspendTimer']),_0x4c608d['_suspendTimer']=null):'suspended'===_0x4c608d['state']||'running'===_0x4c608d['state']&&'interrupted'===_0x4c608d['ctx']['state']?(_0x4c608d['ctx']['resume']()['then'](function(){
_0x4c608d['state']='running';
for(var _0x233235=0x0;
_0x233235<_0x4c608d['_howls']['length'];
_0x233235++)_0x4c608d['_howls'][_0x233235]['_emit']('resume');

}),_0x4c608d['_suspendTimer']&&(clearTimeout(_0x4c608d['_suspendTimer']),_0x4c608d['_suspendTimer']=null)):'suspending'===_0x4c608d['state']&&(_0x4c608d['_resumeAfterSuspend']=!0x0),_0x4c608d;

}
};
var _0x9aa5d7=new _0x23155e(),_0x2b5676=function(_0x50c516){
!_0x50c516['src']||0x0===_0x50c516['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x50c516);

};
_0x2b5676['prototype']={
'init':function(_0x43322a){
var _0x5bd32b=this;
_0x9aa5d7['ctx']||_0x2e417f();
_0x5bd32b['_autoplay']=_0x43322a['autoplay']||!0x1;
_0x5bd32b['_format']='string'!==typeof _0x43322a['format']?_0x43322a['format']:[_0x43322a['format']];
_0x5bd32b['_html5']=_0x43322a['html5']||!0x1;
_0x5bd32b['_muted']=_0x43322a['mute']||!0x1;
_0x5bd32b['_loop']=_0x43322a['loop']||!0x1;
_0x5bd32b['_pool']=_0x43322a['pool']||0x5;
_0x5bd32b['_preload']='boolean'===typeof _0x43322a['preload']||'metadata'===_0x43322a['preload']?_0x43322a['preload']:!0x0;
_0x5bd32b['_rate']=_0x43322a['rate']||0x1;
_0x5bd32b['_sprite']=_0x43322a['sprite']||{

};
_0x5bd32b['_src']='string'!==typeof _0x43322a['src']?_0x43322a['src']:[_0x43322a['src']];
_0x5bd32b['_volume']=void 0x0!==_0x43322a['volume']?_0x43322a['volume']:0x1;
_0x5bd32b['_xhr']={
'method':_0x43322a['xhr']&&_0x43322a['xhr']['method']?_0x43322a['xhr']['method']:'GET','headers':_0x43322a['xhr']&&_0x43322a['xhr']['headers']?_0x43322a['xhr']['headers']:null,'withCredentials':_0x43322a['xhr']&&_0x43322a['xhr']['withCredentials']?_0x43322a['xhr']['withCredentials']:!0x1
};
_0x5bd32b['_duration']=0x0;
_0x5bd32b['_state']='unloaded';
_0x5bd32b['_sounds']=[];
_0x5bd32b['_endTimers']={

};
_0x5bd32b['_queue']=[];
_0x5bd32b['_playLock']=!0x1;
_0x5bd32b['_onend']=_0x43322a['onend']?[{
'fn':_0x43322a['onend']
}]:[];
_0x5bd32b['_onfade']=_0x43322a['onfade']?[{
'fn':_0x43322a['onfade']
}]:[];
_0x5bd32b['_onload']=_0x43322a['onload']?[{
'fn':_0x43322a['onload']
}]:[];
_0x5bd32b['_onloaderror']=_0x43322a['onloaderror']?[{
'fn':_0x43322a['onloaderror']
}]:[];
_0x5bd32b['_onplayerror']=_0x43322a['onplayerror']?[{
'fn':_0x43322a['onplayerror']
}]:[];
_0x5bd32b['_onpause']=_0x43322a['onpause']?[{
'fn':_0x43322a['onpause']
}]:[];
_0x5bd32b['_onplay']=_0x43322a['onplay']?[{
'fn':_0x43322a['onplay']
}]:[];
_0x5bd32b['_onstop']=_0x43322a['onstop']?[{
'fn':_0x43322a['onstop']
}]:[];
_0x5bd32b['_onmute']=_0x43322a['onmute']?[{
'fn':_0x43322a['onmute']
}]:[];
_0x5bd32b['_onvolume']=_0x43322a['onvolume']?[{
'fn':_0x43322a['onvolume']
}]:[];
_0x5bd32b['_onrate']=_0x43322a['onrate']?[{
'fn':_0x43322a['onrate']
}]:[];
_0x5bd32b['_onseek']=_0x43322a['onseek']?[{
'fn':_0x43322a['onseek']
}]:[];
_0x5bd32b['_onunlock']=_0x43322a['onunlock']?[{
'fn':_0x43322a['onunlock']
}]:[];
_0x5bd32b['_onresume']=[];
_0x5bd32b['_webAudio']=_0x9aa5d7['usingWebAudio']&&!_0x5bd32b['_html5'];
'undefined'!==typeof _0x9aa5d7['ctx']&&_0x9aa5d7['ctx']&&_0x9aa5d7['autoUnlock']&&_0x9aa5d7['_unlockAudio']();
_0x9aa5d7['_howls']['push'](_0x5bd32b);
_0x5bd32b['_autoplay']&&_0x5bd32b['_queue']['push']({
'event':'play','action':function(){
_0x5bd32b['play']();

}
});
_0x5bd32b['_preload']&&'none'!==_0x5bd32b['_preload']&&_0x5bd32b['load']();
return _0x5bd32b;

},'load':function(){
var _0x2bc25a=null;
if(_0x9aa5d7['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x1a17c0=0x0;
_0x1a17c0<this['_src']['length'];
_0x1a17c0++){
var _0x3b32ab,_0x401a02;
if(this['_format']&&this['_format'][_0x1a17c0])_0x3b32ab=this['_format'][_0x1a17c0];
else{
_0x401a02=this['_src'][_0x1a17c0];
if('string'!==typeof _0x401a02){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x3b32ab=/^data:audio\/([^;
,]+);
/i['exec'](_0x401a02))||(_0x3b32ab=/\.([^.]+)$/['exec'](_0x401a02['split']('?',0x1)[0x0]));
_0x3b32ab&&(_0x3b32ab=_0x3b32ab[0x1]['toLowerCase']());

}_0x3b32ab||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x3b32ab&&_0x9aa5d7['codecs'](_0x3b32ab)){
_0x2bc25a=this['_src'][_0x1a17c0];
break;

}
}if(_0x2bc25a){
this['_src']=_0x2bc25a;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x2bc25a['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x1bd401(this);
if(this['_webAudio']){
var _0x22e0ed=this,_0xf0fb9=_0x22e0ed['_src'];
if(_0x360ec0[_0xf0fb9])_0x22e0ed['_duration']=_0x360ec0[_0xf0fb9]['duration'],_0x54104d(_0x22e0ed);
else if(/^data:[^;
]+;
base64,/['test'](_0xf0fb9)){
_0x2bc25a=atob(_0xf0fb9['split'](',')[0x1]);
_0x1a17c0=new Uint8Array(_0x2bc25a['length']);
for(_0x3b32ab=0x0;
_0x3b32ab<_0x2bc25a['length'];
++_0x3b32ab)_0x1a17c0[_0x3b32ab]=_0x2bc25a['charCodeAt'](_0x3b32ab);
_0xcd4c67(_0x1a17c0['buffer'],_0x22e0ed);

}else{
var _0x212eb4=new XMLHttpRequest();
_0x212eb4['open'](_0x22e0ed['_xhr']['method'],_0xf0fb9,!0x0);
_0x212eb4['withCredentials']=_0x22e0ed['_xhr']['withCredentials'];
_0x212eb4['responseType']='arraybuffer';
_0x22e0ed['_xhr']['headers']&&Object['keys'](_0x22e0ed['_xhr']['headers'])['forEach'](function(_0x5c01ca){
_0x212eb4['setRequestHeader'](_0x5c01ca,_0x22e0ed['_xhr']['headers'][_0x5c01ca]);

});
_0x212eb4['onload']=function(){
var _0x2fe2f0=(_0x212eb4['status']+'')[0x0];
'0'!==_0x2fe2f0&&'2'!==_0x2fe2f0&&'3'!==_0x2fe2f0?_0x22e0ed['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x212eb4['status']+'.'):_0xcd4c67(_0x212eb4['response'],_0x22e0ed);

};
_0x212eb4['onerror']=function(){
_0x22e0ed['_webAudio']&&(_0x22e0ed['_html5']=!0x0,_0x22e0ed['_webAudio']=!0x1,_0x22e0ed['_sounds']=[],delete _0x360ec0[_0xf0fb9],_0x22e0ed['load']());

};
try{
_0x212eb4['send']();

}catch(_0x48bb99){
_0x212eb4['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x400242,_0x29b58a){
var _0x372795=this,_0x214925=null;
if('number'===typeof _0x400242)_0x214925=_0x400242,_0x400242=null;
else{
if('string'===typeof _0x400242&&'loaded'===_0x372795['_state']&&!_0x372795['_sprite'][_0x400242])return null;
if('undefined'===typeof _0x400242&&(_0x400242='__default',!_0x372795['_playLock'])){
for(var _0x34de4a=0x0,_0x103359=0x0;
_0x103359<_0x372795['_sounds']['length'];
_0x103359++)_0x372795['_sounds'][_0x103359]['_paused']&&!_0x372795['_sounds'][_0x103359]['_ended']&&(_0x34de4a++,_0x214925=_0x372795['_sounds'][_0x103359]['_id']);
0x1===_0x34de4a?_0x400242=null:_0x214925=null;

}
}var _0x560685=_0x214925?_0x372795['_soundById'](_0x214925):_0x372795['_inactiveSound']();
if(!_0x560685)return null;
_0x214925&&!_0x400242&&(_0x400242=_0x560685['_sprite']||'__default');
if('loaded'!==_0x372795['_state']){
_0x560685['_sprite']=_0x400242;
_0x560685['_ended']=!0x1;
var _0x42cf7e=_0x560685['_id'];
_0x372795['_queue']['push']({
'event':'play','action':function(){
_0x372795['play'](_0x42cf7e);

}
});
return _0x42cf7e;

}if(_0x214925&&!_0x560685['_paused'])return _0x29b58a||_0x372795['_loadQueue']('play'),_0x560685['_id'];
_0x372795['_webAudio']&&_0x9aa5d7['_autoResume']();
var _0x5c500f=Math['max'](0x0,0x0<_0x560685['_seek']?_0x560685['_seek']:_0x372795['_sprite'][_0x400242][0x0]/0x3e8),_0x26df45=Math['max'](0x0,(_0x372795['_sprite'][_0x400242][0x0]+_0x372795['_sprite'][_0x400242][0x1])/0x3e8-_0x5c500f),_0x2a319f=0x3e8*_0x26df45/Math['abs'](_0x560685['_rate']),_0x96c2c2=_0x372795['_sprite'][_0x400242][0x0]/0x3e8,_0x395448=(_0x372795['_sprite'][_0x400242][0x0]+_0x372795['_sprite'][_0x400242][0x1])/0x3e8;
_0x560685['_sprite']=_0x400242;
_0x560685['_ended']=!0x1;
var _0x3976e0=function(){
_0x560685['_paused']=!0x1;
_0x560685['_seek']=_0x5c500f;
_0x560685['_start']=_0x96c2c2;
_0x560685['_stop']=_0x395448;
_0x560685['_loop']=!(!_0x560685['_loop']&&!_0x372795['_sprite'][_0x400242][0x2]);

};
if(_0x5c500f>=_0x395448)_0x372795['_ended'](_0x560685);
else{
var _0x37ed50=_0x560685['_node'];
if(_0x372795['_webAudio'])_0x214925=function(){
_0x372795['_playLock']=!0x1;
_0x3976e0();
_0x372795['_refreshBuffer'](_0x560685);
_0x37ed50['gain']['setValueAtTime'](_0x560685['_muted']||_0x372795['_muted']?0x0:_0x560685['_volume'],_0x9aa5d7['ctx']['currentTime']);
_0x560685['_playStart']=_0x9aa5d7['ctx']['currentTime'];
'undefined'===typeof _0x37ed50['bufferSource']['start']?_0x560685['_loop']?_0x37ed50['bufferSource']['noteGrainOn'](0x0,_0x5c500f,0x15180):_0x37ed50['bufferSource']['noteGrainOn'](0x0,_0x5c500f,_0x26df45):_0x560685['_loop']?_0x37ed50['bufferSource']['start'](0x0,_0x5c500f,0x15180):_0x37ed50['bufferSource']['start'](0x0,_0x5c500f,_0x26df45);
Infinity!==_0x2a319f&&(_0x372795['_endTimers'][_0x560685['_id']]=setTimeout(_0x372795['_ended']['bind'](_0x372795,_0x560685),_0x2a319f));
_0x29b58a||setTimeout(function(){
_0x372795['_emit']('play',_0x560685['_id']);
_0x372795['_loadQueue']();

},0x0);

},'running'===_0x9aa5d7['state']&&'interrupted'!==_0x9aa5d7['ctx']['state']?_0x214925():(_0x372795['_playLock']=!0x0,_0x372795['once']('resume',_0x214925),_0x372795['_clearTimer'](_0x560685['_id']));
else{
var _0x4f82c1=function(){
_0x37ed50['currentTime']=_0x5c500f;
_0x37ed50['muted']=_0x560685['_muted']||_0x372795['_muted']||_0x9aa5d7['_muted']||_0x37ed50['muted'];
_0x37ed50['volume']=_0x560685['_volume']*_0x9aa5d7['volume']();
_0x37ed50['playbackRate']=_0x560685['_rate'];
try{
var _0x1dc793=_0x37ed50['play']();
_0x1dc793&&'undefined'!==typeof Promise&&(_0x1dc793 instanceof Promise||'function'===typeof _0x1dc793['then'])?(_0x372795['_playLock']=!0x0,_0x3976e0(),_0x1dc793['then'](function(){
_0x372795['_playLock']=!0x1;
_0x37ed50['_unlocked']=!0x0;
_0x29b58a||(_0x372795['_emit']('play',_0x560685['_id']),_0x372795['_loadQueue']());

})['catch'](function(){
_0x372795['_playLock']=!0x1;
_0x372795['_emit']('playerror',_0x560685['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x560685['_ended']=!0x0;
_0x560685['_paused']=!0x0;

})):_0x29b58a||(_0x372795['_playLock']=!0x1,_0x3976e0(),_0x372795['_emit']('play',_0x560685['_id']),_0x372795['_loadQueue']());
_0x37ed50['playbackRate']=_0x560685['_rate'];
_0x37ed50['paused']?_0x372795['_emit']('playerror',_0x560685['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x400242||_0x560685['_loop']?_0x372795['_endTimers'][_0x560685['_id']]=setTimeout(_0x372795['_ended']['bind'](_0x372795,_0x560685),_0x2a319f):(_0x372795['_endTimers'][_0x560685['_id']]=function(){
_0x372795['_ended'](_0x560685);
_0x37ed50['removeEventListener']('ended',_0x372795['_endTimers'][_0x560685['_id']],!0x1);

},_0x37ed50['addEventListener']('ended',_0x372795['_endTimers'][_0x560685['_id']],!0x1));

}catch(_0x3b2a35){
_0x372795['_emit']('playerror',_0x560685['_id'],_0x3b2a35);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x37ed50['src']&&(_0x37ed50['src']=_0x372795['_src'],_0x37ed50['load']());
_0x214925=window&&window['ejecta']||!_0x37ed50['readyState']&&_0x9aa5d7['_navigator']['isCocoonJS'];
if(0x3<=_0x37ed50['readyState']||_0x214925)_0x4f82c1();
else{
_0x372795['_playLock']=!0x0;
var _0x277086=function(){
_0x4f82c1();
_0x37ed50['removeEventListener'](_0x9aa5d7['_canPlayEvent'],_0x277086,!0x1);

};
_0x37ed50['addEventListener'](_0x9aa5d7['_canPlayEvent'],_0x277086,!0x1);
_0x372795['_clearTimer'](_0x560685['_id']);

}
}return _0x560685['_id'];

}
},'pause':function(_0x4b9554,_0xc58882){
var _0x10ced7=this;
if('loaded'!==_0x10ced7['_state']||_0x10ced7['_playLock'])return _0x10ced7['_queue']['push']({
'event':'pause','action':function(){
_0x10ced7['pause'](_0x4b9554);

}
}),_0x10ced7;
for(var _0x8c6d38=_0x10ced7['_getSoundIds'](_0x4b9554),_0x5b7057=0x0;
_0x5b7057<_0x8c6d38['length'];
_0x5b7057++){
_0x10ced7['_clearTimer'](_0x8c6d38[_0x5b7057]);
var _0x3c61df=_0x10ced7['_soundById'](_0x8c6d38[_0x5b7057]);
if(_0x3c61df&&!_0x3c61df['_paused']&&(_0x3c61df['_seek']=_0x10ced7['seek'](_0x8c6d38[_0x5b7057]),_0x3c61df['_rateSeek']=0x0,_0x3c61df['_paused']=!0x0,_0x10ced7['_stopFade'](_0x8c6d38[_0x5b7057]),_0x3c61df['_node']))if(_0x10ced7['_webAudio']){
if(!_0x3c61df['_node']['bufferSource'])continue;
'undefined'===typeof _0x3c61df['_node']['bufferSource']['stop']?_0x3c61df['_node']['bufferSource']['noteOff'](0x0):_0x3c61df['_node']['bufferSource']['stop'](0x0);
_0x10ced7['_cleanBuffer'](_0x3c61df['_node']);

}else(!isNaN(_0x3c61df['_node']['duration'])||Infinity===_0x3c61df['_node']['duration'])&&_0x3c61df['_node']['pause']();
_0xc58882||_0x10ced7['_emit']('pause',_0x3c61df?_0x3c61df['_id']:null);

}return _0x10ced7;

},'stop':function(_0x4ef812,_0xad734a){
var _0x361aa5=this;
if('loaded'!==_0x361aa5['_state']||_0x361aa5['_playLock'])return _0x361aa5['_queue']['push']({
'event':'stop','action':function(){
_0x361aa5['stop'](_0x4ef812);

}
}),_0x361aa5;
for(var _0x4a2a8d=_0x361aa5['_getSoundIds'](_0x4ef812),_0xefc603=0x0;
_0xefc603<_0x4a2a8d['length'];
_0xefc603++){
_0x361aa5['_clearTimer'](_0x4a2a8d[_0xefc603]);
var _0x13960d=_0x361aa5['_soundById'](_0x4a2a8d[_0xefc603]);
if(_0x13960d){
_0x13960d['_seek']=_0x13960d['_start']||0x0;
_0x13960d['_rateSeek']=0x0;
_0x13960d['_paused']=!0x0;
_0x13960d['_ended']=!0x0;
_0x361aa5['_stopFade'](_0x4a2a8d[_0xefc603]);
if(_0x13960d['_node'])if(_0x361aa5['_webAudio'])_0x13960d['_node']['bufferSource']&&('undefined'===typeof _0x13960d['_node']['bufferSource']['stop']?_0x13960d['_node']['bufferSource']['noteOff'](0x0):_0x13960d['_node']['bufferSource']['stop'](0x0),_0x361aa5['_cleanBuffer'](_0x13960d['_node']));
else if(!isNaN(_0x13960d['_node']['duration'])||Infinity===_0x13960d['_node']['duration'])_0x13960d['_node']['currentTime']=_0x13960d['_start']||0x0,_0x13960d['_node']['pause'](),Infinity===_0x13960d['_node']['duration']&&_0x361aa5['_clearSound'](_0x13960d['_node']);
_0xad734a||_0x361aa5['_emit']('stop',_0x13960d['_id']);

}
}return _0x361aa5;

},'mute':function(_0x3f8577,_0x2ef29){
var _0x21b5e6=this;
if('loaded'!==_0x21b5e6['_state']||_0x21b5e6['_playLock'])return _0x21b5e6['_queue']['push']({
'event':'mute','action':function(){
_0x21b5e6['mute'](_0x3f8577,_0x2ef29);

}
}),_0x21b5e6;
if('undefined'===typeof _0x2ef29)if('boolean'===typeof _0x3f8577)_0x21b5e6['_muted']=_0x3f8577;
else return _0x21b5e6['_muted'];
for(var _0x2e407c=_0x21b5e6['_getSoundIds'](_0x2ef29),_0x3a9c9a=0x0;
_0x3a9c9a<_0x2e407c['length'];
_0x3a9c9a++){
var _0x4c3875=_0x21b5e6['_soundById'](_0x2e407c[_0x3a9c9a]);
_0x4c3875&&(_0x4c3875['_muted']=_0x3f8577,_0x4c3875['_interval']&&_0x21b5e6['_stopFade'](_0x4c3875['_id']),_0x21b5e6['_webAudio']&&_0x4c3875['_node']?_0x4c3875['_node']['gain']['setValueAtTime'](_0x3f8577?0x0:_0x4c3875['_volume'],_0x9aa5d7['ctx']['currentTime']):_0x4c3875['_node']&&(_0x4c3875['_node']['muted']=_0x9aa5d7['_muted']?!0x0:_0x3f8577),_0x21b5e6['_emit']('mute',_0x4c3875['_id']));

}return _0x21b5e6;

},'volume':function(){
var _0x33c8d2=this,_0x520ecd=arguments,_0x4bad7d,_0x3b59a6;
if(0x0===_0x520ecd['length'])return _0x33c8d2['_volume'];
0x1===_0x520ecd['length']||0x2===_0x520ecd['length']&&'undefined'===typeof _0x520ecd[0x1]?0x0<=_0x33c8d2['_getSoundIds']()['indexOf'](_0x520ecd[0x0])?_0x3b59a6=parseInt(_0x520ecd[0x0],0xa):_0x4bad7d=parseFloat(_0x520ecd[0x0]):0x2<=_0x520ecd['length']&&(_0x4bad7d=parseFloat(_0x520ecd[0x0]),_0x3b59a6=parseInt(_0x520ecd[0x1],0xa));
var _0x44dae2;
if('undefined'!==typeof _0x4bad7d&&0x0<=_0x4bad7d&&0x1>=_0x4bad7d){
if('loaded'!==_0x33c8d2['_state']||_0x33c8d2['_playLock'])return _0x33c8d2['_queue']['push']({
'event':'volume','action':function(){
_0x33c8d2['volume']['apply'](_0x33c8d2,_0x520ecd);

}
}),_0x33c8d2;
'undefined'===typeof _0x3b59a6&&(_0x33c8d2['_volume']=_0x4bad7d);
_0x3b59a6=_0x33c8d2['_getSoundIds'](_0x3b59a6);
for(var _0x17f82e=0x0;
_0x17f82e<_0x3b59a6['length'];
_0x17f82e++)if(_0x44dae2=_0x33c8d2['_soundById'](_0x3b59a6[_0x17f82e]))_0x44dae2['_volume']=_0x4bad7d,_0x520ecd[0x2]||_0x33c8d2['_stopFade'](_0x3b59a6[_0x17f82e]),_0x33c8d2['_webAudio']&&_0x44dae2['_node']&&!_0x44dae2['_muted']?_0x44dae2['_node']['gain']['setValueAtTime'](_0x4bad7d,_0x9aa5d7['ctx']['currentTime']):_0x44dae2['_node']&&!_0x44dae2['_muted']&&(_0x44dae2['_node']['volume']=_0x4bad7d*_0x9aa5d7['volume']()),_0x33c8d2['_emit']('volume',_0x44dae2['_id']);

}else return(_0x44dae2=_0x3b59a6?_0x33c8d2['_soundById'](_0x3b59a6):_0x33c8d2['_sounds'][0x0])?_0x44dae2['_volume']:0x0;
return _0x33c8d2;

},'fade':function(_0x5778f6,_0x28b1d7,_0x25ddf5,_0x3487c2){
var _0x9d0cf7=this;
if('loaded'!==_0x9d0cf7['_state']||_0x9d0cf7['_playLock'])return _0x9d0cf7['_queue']['push']({
'event':'fade','action':function(){
_0x9d0cf7['fade'](_0x5778f6,_0x28b1d7,_0x25ddf5,_0x3487c2);

}
}),_0x9d0cf7;
_0x5778f6=Math['min'](Math['max'](0x0,parseFloat(_0x5778f6)),0x1);
_0x28b1d7=Math['min'](Math['max'](0x0,parseFloat(_0x28b1d7)),0x1);
_0x25ddf5=parseFloat(_0x25ddf5);
_0x9d0cf7['volume'](_0x5778f6,_0x3487c2);
for(var _0x69cd3c=_0x9d0cf7['_getSoundIds'](_0x3487c2),_0x936f42=0x0;
_0x936f42<_0x69cd3c['length'];
_0x936f42++){
var _0x23c263=_0x9d0cf7['_soundById'](_0x69cd3c[_0x936f42]);
if(_0x23c263){
_0x3487c2||_0x9d0cf7['_stopFade'](_0x69cd3c[_0x936f42]);
if(_0x9d0cf7['_webAudio']&&!_0x23c263['_muted']){
var _0x26576d=_0x9aa5d7['ctx']['currentTime'],_0x1b6271=_0x26576d+_0x25ddf5/0x3e8;
_0x23c263['_volume']=_0x5778f6;
_0x23c263['_node']['gain']['setValueAtTime'](_0x5778f6,_0x26576d);
_0x23c263['_node']['gain']['linearRampToValueAtTime'](_0x28b1d7,_0x1b6271);

}_0x9d0cf7['_startFadeInterval'](_0x23c263,_0x5778f6,_0x28b1d7,_0x25ddf5,_0x69cd3c[_0x936f42],'undefined'===typeof _0x3487c2);

}
}return _0x9d0cf7;

},'_startFadeInterval':function(_0x4d06c8,_0x2c2408,_0x3de6dc,_0x15e70d,_0x294674,_0x5872b3){
var _0x3e4457=this,_0x4f62e9=_0x2c2408,_0x9cb2c3=_0x3de6dc-_0x2c2408;
_0x294674=Math['abs'](_0x9cb2c3/0.01);
_0x294674=Math['max'](0x4,0x0<_0x294674?_0x15e70d/_0x294674:_0x15e70d);
var _0x53d5c2=Date['now']();
_0x4d06c8['_fadeTo']=_0x3de6dc;
_0x4d06c8['_interval']=setInterval(function(){
var _0x5cc090=(Date['now']()-_0x53d5c2)/_0x15e70d;
_0x53d5c2=Date['now']();
_0x4f62e9+=_0x9cb2c3*_0x5cc090;
_0x4f62e9=0x0>_0x9cb2c3?Math['max'](_0x3de6dc,_0x4f62e9):Math['min'](_0x3de6dc,_0x4f62e9);
_0x4f62e9=Math['round'](0x64*_0x4f62e9)/0x64;
_0x3e4457['_webAudio']?_0x4d06c8['_volume']=_0x4f62e9:_0x3e4457['volume'](_0x4f62e9,_0x4d06c8['_id'],!0x0);
_0x5872b3&&(_0x3e4457['_volume']=_0x4f62e9);
if(_0x3de6dc<_0x2c2408&&_0x4f62e9<=_0x3de6dc||_0x3de6dc>_0x2c2408&&_0x4f62e9>=_0x3de6dc)clearInterval(_0x4d06c8['_interval']),_0x4d06c8['_interval']=null,_0x4d06c8['_fadeTo']=null,_0x3e4457['volume'](_0x3de6dc,_0x4d06c8['_id']),_0x3e4457['_emit']('fade',_0x4d06c8['_id']);

},_0x294674);

},'_stopFade':function(_0x31d628){
var _0x2303c4=this['_soundById'](_0x31d628);
_0x2303c4&&_0x2303c4['_interval']&&(this['_webAudio']&&_0x2303c4['_node']['gain']['cancelScheduledValues'](_0x9aa5d7['ctx']['currentTime']),clearInterval(_0x2303c4['_interval']),_0x2303c4['_interval']=null,this['volume'](_0x2303c4['_fadeTo'],_0x31d628),_0x2303c4['_fadeTo']=null,this['_emit']('fade',_0x31d628));
return this;

},'loop':function(){
var _0x71b678=arguments,_0x32af0d,_0x2e4697;
if(0x0===_0x71b678['length'])return this['_loop'];
if(0x1===_0x71b678['length'])if('boolean'===typeof _0x71b678[0x0])this['_loop']=_0x32af0d=_0x71b678[0x0];
else return(_0x71b678=this['_soundById'](parseInt(_0x71b678[0x0],0xa)))?_0x71b678['_loop']:!0x1;
else 0x2===_0x71b678['length']&&(_0x32af0d=_0x71b678[0x0],_0x2e4697=parseInt(_0x71b678[0x1],0xa));
_0x2e4697=this['_getSoundIds'](_0x2e4697);
for(var _0x56626b=0x0;
_0x56626b<_0x2e4697['length'];
_0x56626b++)if(_0x71b678=this['_soundById'](_0x2e4697[_0x56626b]))if(_0x71b678['_loop']=_0x32af0d,this['_webAudio']&&_0x71b678['_node']&&_0x71b678['_node']['bufferSource']&&(_0x71b678['_node']['bufferSource']['loop']=_0x32af0d))_0x71b678['_node']['bufferSource']['loopStart']=_0x71b678['_start']||0x0,_0x71b678['_node']['bufferSource']['loopEnd']=_0x71b678['_stop'];
return this;

},'rate':function(){
var _0x5d1eca=this,_0xc0b88e=arguments,_0x5266f2,_0x1765c6;
0x0===_0xc0b88e['length']?_0x1765c6=_0x5d1eca['_sounds'][0x0]['_id']:0x1===_0xc0b88e['length']?0x0<=_0x5d1eca['_getSoundIds']()['indexOf'](_0xc0b88e[0x0])?_0x1765c6=parseInt(_0xc0b88e[0x0],0xa):_0x5266f2=parseFloat(_0xc0b88e[0x0]):0x2===_0xc0b88e['length']&&(_0x5266f2=parseFloat(_0xc0b88e[0x0]),_0x1765c6=parseInt(_0xc0b88e[0x1],0xa));
var _0x1e2965;
if('number'===typeof _0x5266f2){
if('loaded'!==_0x5d1eca['_state']||_0x5d1eca['_playLock'])return _0x5d1eca['_queue']['push']({
'event':'rate','action':function(){
_0x5d1eca['rate']['apply'](_0x5d1eca,_0xc0b88e);

}
}),_0x5d1eca;
'undefined'===typeof _0x1765c6&&(_0x5d1eca['_rate']=_0x5266f2);
_0x1765c6=_0x5d1eca['_getSoundIds'](_0x1765c6);
for(var _0x1c9b5f=0x0;
_0x1c9b5f<_0x1765c6['length'];
_0x1c9b5f++)if(_0x1e2965=_0x5d1eca['_soundById'](_0x1765c6[_0x1c9b5f])){
_0x5d1eca['playing'](_0x1765c6[_0x1c9b5f])&&(_0x1e2965['_rateSeek']=_0x5d1eca['seek'](_0x1765c6[_0x1c9b5f]),_0x1e2965['_playStart']=_0x5d1eca['_webAudio']?_0x9aa5d7['ctx']['currentTime']:_0x1e2965['_playStart']);
_0x1e2965['_rate']=_0x5266f2;
_0x5d1eca['_webAudio']&&_0x1e2965['_node']&&_0x1e2965['_node']['bufferSource']?_0x1e2965['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x5266f2,_0x9aa5d7['ctx']['currentTime']):_0x1e2965['_node']&&(_0x1e2965['_node']['playbackRate']=_0x5266f2);
var _0x53b8d6=_0x5d1eca['seek'](_0x1765c6[_0x1c9b5f]),_0x53b8d6=0x3e8*((_0x5d1eca['_sprite'][_0x1e2965['_sprite']][0x0]+_0x5d1eca['_sprite'][_0x1e2965['_sprite']][0x1])/0x3e8-_0x53b8d6)/Math['abs'](_0x1e2965['_rate']);
if(_0x5d1eca['_endTimers'][_0x1765c6[_0x1c9b5f]]||!_0x1e2965['_paused'])_0x5d1eca['_clearTimer'](_0x1765c6[_0x1c9b5f]),_0x5d1eca['_endTimers'][_0x1765c6[_0x1c9b5f]]=setTimeout(_0x5d1eca['_ended']['bind'](_0x5d1eca,_0x1e2965),_0x53b8d6);
_0x5d1eca['_emit']('rate',_0x1e2965['_id']);

}
}else return(_0x1e2965=_0x5d1eca['_soundById'](_0x1765c6))?_0x1e2965['_rate']:_0x5d1eca['_rate'];
return _0x5d1eca;

},'seek':function(){
var _0x2897ab=this,_0x16804c=arguments,_0x567999,_0x116bf0;
0x0===_0x16804c['length']?_0x116bf0=_0x2897ab['_sounds'][0x0]['_id']:0x1===_0x16804c['length']?0x0<=_0x2897ab['_getSoundIds']()['indexOf'](_0x16804c[0x0])?_0x116bf0=parseInt(_0x16804c[0x0],0xa):_0x2897ab['_sounds']['length']&&(_0x116bf0=_0x2897ab['_sounds'][0x0]['_id'],_0x567999=parseFloat(_0x16804c[0x0])):0x2===_0x16804c['length']&&(_0x567999=parseFloat(_0x16804c[0x0]),_0x116bf0=parseInt(_0x16804c[0x1],0xa));
if('undefined'===typeof _0x116bf0)return _0x2897ab;
if('loaded'!==_0x2897ab['_state']||_0x2897ab['_playLock'])return _0x2897ab['_queue']['push']({
'event':'seek','action':function(){
_0x2897ab['seek']['apply'](_0x2897ab,_0x16804c);

}
}),_0x2897ab;
var _0x2bd52a=_0x2897ab['_soundById'](_0x116bf0);
if(_0x2bd52a)if('number'===typeof _0x567999&&0x0<=_0x567999){
var _0x22e76b=_0x2897ab['playing'](_0x116bf0);
_0x22e76b&&_0x2897ab['pause'](_0x116bf0,!0x0);
_0x2bd52a['_seek']=_0x567999;
_0x2bd52a['_ended']=!0x1;
_0x2897ab['_clearTimer'](_0x116bf0);
!_0x2897ab['_webAudio']&&_0x2bd52a['_node']&&!isNaN(_0x2bd52a['_node']['duration'])&&(_0x2bd52a['_node']['currentTime']=_0x567999);
var _0x40c35b=function(){
_0x2897ab['_emit']('seek',_0x116bf0);
_0x22e76b&&_0x2897ab['play'](_0x116bf0,!0x0);

};
if(_0x22e76b&&!_0x2897ab['_webAudio']){
var _0x5b5076=function(){
_0x2897ab['_playLock']?setTimeout(_0x5b5076,0x0):_0x40c35b();

};
setTimeout(_0x5b5076,0x0);

}else _0x40c35b();

}else return _0x2897ab['_webAudio']?(_0x567999=_0x2897ab['playing'](_0x116bf0)?_0x9aa5d7['ctx']['currentTime']-_0x2bd52a['_playStart']:0x0,_0x2bd52a['_seek']+((_0x2bd52a['_rateSeek']?_0x2bd52a['_rateSeek']-_0x2bd52a['_seek']:0x0)+_0x567999*Math['abs'](_0x2bd52a['_rate']))):_0x2bd52a['_node']['currentTime'];
return _0x2897ab;

},'playing':function(_0x1d5d74){
if('number'===typeof _0x1d5d74)return(_0x1d5d74=this['_soundById'](_0x1d5d74))?!_0x1d5d74['_paused']:!0x1;
for(_0x1d5d74=0x0;
_0x1d5d74<this['_sounds']['length'];
_0x1d5d74++)if(!this['_sounds'][_0x1d5d74]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x414cf3){
var _0x361566=this['_duration'];
(_0x414cf3=this['_soundById'](_0x414cf3))&&(_0x361566=this['_sprite'][_0x414cf3['_sprite']][0x1]/0x3e8);
return _0x361566;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x28d111=this['_sounds'],_0x15dba2=0x0;
_0x15dba2<_0x28d111['length'];
_0x15dba2++)_0x28d111[_0x15dba2]['_paused']||this['stop'](_0x28d111[_0x15dba2]['_id']),this['_webAudio']||(this['_clearSound'](_0x28d111[_0x15dba2]['_node']),_0x28d111[_0x15dba2]['_node']['removeEventListener']('error',_0x28d111[_0x15dba2]['_errorFn'],!0x1),_0x28d111[_0x15dba2]['_node']['removeEventListener'](_0x9aa5d7['_canPlayEvent'],_0x28d111[_0x15dba2]['_loadFn'],!0x1),_0x9aa5d7['_releaseHtml5Audio'](_0x28d111[_0x15dba2]['_node'])),delete _0x28d111[_0x15dba2]['_node'],this['_clearTimer'](_0x28d111[_0x15dba2]['_id']);
_0x15dba2=_0x9aa5d7['_howls']['indexOf'](this);
0x0<=_0x15dba2&&_0x9aa5d7['_howls']['splice'](_0x15dba2,0x1);
_0x28d111=!0x0;
for(_0x15dba2=0x0;
_0x15dba2<_0x9aa5d7['_howls']['length'];
_0x15dba2++)if(_0x9aa5d7['_howls'][_0x15dba2]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x9aa5d7['_howls'][_0x15dba2]['_src'])){
_0x28d111=!0x1;
break;

}_0x360ec0&&_0x28d111&&delete _0x360ec0[this['_src']];
_0x9aa5d7['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x4f06b7,_0x2f4fe5,_0x288554,_0x91c0f0){
_0x4f06b7=this['_on'+_0x4f06b7];
'function'===typeof _0x2f4fe5&&_0x4f06b7['push'](_0x91c0f0?{
'id':_0x288554,'fn':_0x2f4fe5,'once':_0x91c0f0
}:{
'id':_0x288554,'fn':_0x2f4fe5
});
return this;

},'off':function(_0x180d3a,_0x24c248,_0xddf747){
var _0x41794f=this['_on'+_0x180d3a],_0x27bea2=0x0;
'number'===typeof _0x24c248&&(_0xddf747=_0x24c248,_0x24c248=null);
if(_0x24c248||_0xddf747)for(_0x27bea2=0x0;
_0x27bea2<_0x41794f['length'];
_0x27bea2++){
if(_0x180d3a=_0xddf747===_0x41794f[_0x27bea2]['id'],_0x24c248===_0x41794f[_0x27bea2]['fn']&&_0x180d3a||!_0x24c248&&_0x180d3a){
_0x41794f['splice'](_0x27bea2,0x1);
break;

}
}else if(_0x180d3a)this['_on'+_0x180d3a]=[];
else{
_0x24c248=Object['keys'](this);
for(_0x27bea2=0x0;
_0x27bea2<_0x24c248['length'];
_0x27bea2++)0x0===_0x24c248[_0x27bea2]['indexOf']('_on')&&Array['isArray'](this[_0x24c248[_0x27bea2]])&&(this[_0x24c248[_0x27bea2]]=[]);

}return this;

},'once':function(_0x2399e2,_0x5b5be6,_0x40e5cb){
this['on'](_0x2399e2,_0x5b5be6,_0x40e5cb,0x1);
return this;

},'_emit':function(_0x5e9075,_0x518912,_0x27d753){
for(var _0x9ec0b4=this['_on'+_0x5e9075],_0x30f137=_0x9ec0b4['length']-0x1;
0x0<=_0x30f137;
_0x30f137--)if(!_0x9ec0b4[_0x30f137]['id']||_0x9ec0b4[_0x30f137]['id']===_0x518912||'load'===_0x5e9075)setTimeout(function(_0x4fb136){
_0x4fb136['call'](this,_0x518912,_0x27d753);

}['bind'](this,_0x9ec0b4[_0x30f137]['fn']),0x0),_0x9ec0b4[_0x30f137]['once']&&this['off'](_0x5e9075,_0x9ec0b4[_0x30f137]['fn'],_0x9ec0b4[_0x30f137]['id']);
this['_loadQueue'](_0x5e9075);
return this;

},'_loadQueue':function(_0x309c6e){
if(0x0<this['_queue']['length']){
var _0x136702=this['_queue'][0x0];
_0x136702['event']===_0x309c6e&&(this['_queue']['shift'](),this['_loadQueue']());
_0x309c6e||_0x136702['action']();

}return this;

},'_ended':function(_0x7d5d9d){
var _0x416098=_0x7d5d9d['_sprite'];
if(!this['_webAudio']&&_0x7d5d9d['_node']&&!_0x7d5d9d['_node']['paused']&&!_0x7d5d9d['_node']['ended']&&_0x7d5d9d['_node']['currentTime']<_0x7d5d9d['_stop'])return setTimeout(this['_ended']['bind'](this,_0x7d5d9d),0x64),this;
_0x416098=!(!_0x7d5d9d['_loop']&&!this['_sprite'][_0x416098][0x2]);
this['_emit']('end',_0x7d5d9d['_id']);
!this['_webAudio']&&_0x416098&&this['stop'](_0x7d5d9d['_id'],!0x0)['play'](_0x7d5d9d['_id']);
if(this['_webAudio']&&_0x416098){
this['_emit']('play',_0x7d5d9d['_id']);
_0x7d5d9d['_seek']=_0x7d5d9d['_start']||0x0;
_0x7d5d9d['_rateSeek']=0x0;
_0x7d5d9d['_playStart']=_0x9aa5d7['ctx']['currentTime'];
var _0x15410a=0x3e8*(_0x7d5d9d['_stop']-_0x7d5d9d['_start'])/Math['abs'](_0x7d5d9d['_rate']);
this['_endTimers'][_0x7d5d9d['_id']]=setTimeout(this['_ended']['bind'](this,_0x7d5d9d),_0x15410a);

}this['_webAudio']&&!_0x416098&&(_0x7d5d9d['_paused']=!0x0,_0x7d5d9d['_ended']=!0x0,_0x7d5d9d['_seek']=_0x7d5d9d['_start']||0x0,_0x7d5d9d['_rateSeek']=0x0,this['_clearTimer'](_0x7d5d9d['_id']),this['_cleanBuffer'](_0x7d5d9d['_node']),_0x9aa5d7['_autoSuspend']());
!this['_webAudio']&&!_0x416098&&this['stop'](_0x7d5d9d['_id'],!0x0);
return this;

},'_clearTimer':function(_0x1bf574){
if(this['_endTimers'][_0x1bf574]){
if('function'!==typeof this['_endTimers'][_0x1bf574])clearTimeout(this['_endTimers'][_0x1bf574]);
else{
var _0x37f118=this['_soundById'](_0x1bf574);
_0x37f118&&_0x37f118['_node']&&_0x37f118['_node']['removeEventListener']('ended',this['_endTimers'][_0x1bf574],!0x1);

}delete this['_endTimers'][_0x1bf574];

}return this;

},'_soundById':function(_0x47ebd8){
for(var _0x25a18c=0x0;
_0x25a18c<this['_sounds']['length'];
_0x25a18c++)if(_0x47ebd8===this['_sounds'][_0x25a18c]['_id'])return this['_sounds'][_0x25a18c];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x48afe5=0x0;
_0x48afe5<this['_sounds']['length'];
_0x48afe5++)if(this['_sounds'][_0x48afe5]['_ended'])return this['_sounds'][_0x48afe5]['reset']();
return new _0x1bd401(this);

},'_drain':function(){
var _0x589e8=this['_pool'],_0x45c209=0x0,_0x3df0b8=0x0;
if(!(this['_sounds']['length']<_0x589e8)){
for(_0x3df0b8=0x0;
_0x3df0b8<this['_sounds']['length'];
_0x3df0b8++)this['_sounds'][_0x3df0b8]['_ended']&&_0x45c209++;
for(_0x3df0b8=this['_sounds']['length']-0x1;
0x0<=_0x3df0b8&&!(_0x45c209<=_0x589e8);
_0x3df0b8--)this['_sounds'][_0x3df0b8]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x3df0b8]['_node']&&this['_sounds'][_0x3df0b8]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x3df0b8,0x1),_0x45c209--);

}
},'_getSoundIds':function(_0x2a6fbd){
if('undefined'===typeof _0x2a6fbd){
_0x2a6fbd=[];
for(var _0x4b6b82=0x0;
_0x4b6b82<this['_sounds']['length'];
_0x4b6b82++)_0x2a6fbd['push'](this['_sounds'][_0x4b6b82]['_id']);
return _0x2a6fbd;

}return[_0x2a6fbd];

},'_refreshBuffer':function(_0x5038e6){
_0x5038e6['_node']['bufferSource']=_0x9aa5d7['ctx']['createBufferSource']();
_0x5038e6['_node']['bufferSource']['buffer']=_0x360ec0[this['_src']];
_0x5038e6['_panner']?_0x5038e6['_node']['bufferSource']['connect'](_0x5038e6['_panner']):_0x5038e6['_node']['bufferSource']['connect'](_0x5038e6['_node']);
if(_0x5038e6['_node']['bufferSource']['loop']=_0x5038e6['_loop'])_0x5038e6['_node']['bufferSource']['loopStart']=_0x5038e6['_start']||0x0,_0x5038e6['_node']['bufferSource']['loopEnd']=_0x5038e6['_stop']||0x0;
_0x5038e6['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x5038e6['_rate'],_0x9aa5d7['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x50a401){
var _0x13c144=_0x9aa5d7['_navigator']&&0x0<=_0x9aa5d7['_navigator']['vendor']['indexOf']('Apple');
if(_0x9aa5d7['_scratchBuffer']&&_0x50a401['bufferSource']&&(_0x50a401['bufferSource']['onended']=null,_0x50a401['bufferSource']['disconnect'](0x0),_0x13c144))try{
_0x50a401['bufferSource']['buffer']=_0x9aa5d7['_scratchBuffer'];

}catch(_0x5d5749){

}_0x50a401['bufferSource']=null;
return this;

},'_clearSound':function(_0x2cb899){
/MSIE |Trident\//['test'](_0x9aa5d7['_navigator']&&_0x9aa5d7['_navigator']['userAgent'])||(_0x2cb899['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x1bd401=function(_0x396233){
this['_parent']=_0x396233;
this['init']();

};
_0x1bd401['prototype']={
'init':function(){
var _0x29faea=this['_parent'];
this['_muted']=_0x29faea['_muted'];
this['_loop']=_0x29faea['_loop'];
this['_volume']=_0x29faea['_volume'];
this['_rate']=_0x29faea['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x9aa5d7['_counter'];
_0x29faea['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0xa69f74=this['_parent'],_0x413dcb=_0x9aa5d7['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0xa69f74['_webAudio']?(this['_node']='undefined'===typeof _0x9aa5d7['ctx']['createGain']?_0x9aa5d7['ctx']['createGainNode']():_0x9aa5d7['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x413dcb,_0x9aa5d7['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x9aa5d7['masterGain'])):_0x9aa5d7['noAudio']||(this['_node']=_0x9aa5d7['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x9aa5d7['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0xa69f74['_src'],this['_node']['preload']=!0x0===_0xa69f74['_preload']?'auto':_0xa69f74['_preload'],this['_node']['volume']=_0x413dcb*_0x9aa5d7['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0xce1672=this['_parent'];
this['_muted']=_0xce1672['_muted'];
this['_loop']=_0xce1672['_loop'];
this['_volume']=_0xce1672['_volume'];
this['_rate']=_0xce1672['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x9aa5d7['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x585c23=this['_parent'];
_0x585c23['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x585c23['_sprite'])['length']&&(_0x585c23['_sprite']={
'__default':[0x0,0x3e8*_0x585c23['_duration']]
});
'loaded'!==_0x585c23['_state']&&(_0x585c23['_state']='loaded',_0x585c23['_emit']('load'),_0x585c23['_loadQueue']());
this['_node']['removeEventListener'](_0x9aa5d7['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x360ec0={

},_0xcd4c67=function(_0x175807,_0x511766){
var _0x35f20b=function(){
_0x511766['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x189011=function(_0x3cb4a1){
_0x3cb4a1&&0x0<_0x511766['_sounds']['length']?(_0x360ec0[_0x511766['_src']]=_0x3cb4a1,_0x54104d(_0x511766,_0x3cb4a1)):_0x35f20b();

};
'undefined'!==typeof Promise&&0x1===_0x9aa5d7['ctx']['decodeAudioData']['length']?_0x9aa5d7['ctx']['decodeAudioData'](_0x175807)['then'](_0x189011)['catch'](_0x35f20b):_0x9aa5d7['ctx']['decodeAudioData'](_0x175807,_0x189011,_0x35f20b);

},_0x54104d=function(_0x4a4a31,_0x6b2f0b){
_0x6b2f0b&&!_0x4a4a31['_duration']&&(_0x4a4a31['_duration']=_0x6b2f0b['duration']);
0x0===Object['keys'](_0x4a4a31['_sprite'])['length']&&(_0x4a4a31['_sprite']={
'__default':[0x0,0x3e8*_0x4a4a31['_duration']]
});
'loaded'!==_0x4a4a31['_state']&&(_0x4a4a31['_state']='loaded',_0x4a4a31['_emit']('load'),_0x4a4a31['_loadQueue']());

},_0x2e417f=function(){
if(_0x9aa5d7['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x9aa5d7['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x9aa5d7['ctx']=new webkitAudioContext():_0x9aa5d7['usingWebAudio']=!0x1;

}catch(_0x11ff8c){
_0x9aa5d7['usingWebAudio']=!0x1;

}_0x9aa5d7['ctx']||(_0x9aa5d7['usingWebAudio']=!0x1);
var _0xb4b77e=/iP(hone|od|ad)/['test'](_0x9aa5d7['_navigator']&&_0x9aa5d7['_navigator']['platform']),_0x23a6cd=_0x9aa5d7['_navigator']&&_0x9aa5d7['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x23a6cd=_0x23a6cd?parseInt(_0x23a6cd[0x1],0xa):null;
_0xb4b77e&&_0x23a6cd&&0x9>_0x23a6cd&&(_0xb4b77e=/safari/['test'](_0x9aa5d7['_navigator']&&_0x9aa5d7['_navigator']['userAgent']['toLowerCase']()),_0x9aa5d7['_navigator']&&!_0xb4b77e&&(_0x9aa5d7['usingWebAudio']=!0x1));
_0x9aa5d7['usingWebAudio']&&(_0x9aa5d7['masterGain']='undefined'===typeof _0x9aa5d7['ctx']['createGain']?_0x9aa5d7['ctx']['createGainNode']():_0x9aa5d7['ctx']['createGain'](),_0x9aa5d7['masterGain']['gain']['setValueAtTime'](_0x9aa5d7['_muted']?0x0:_0x9aa5d7['_volume'],_0x9aa5d7['ctx']['currentTime']),_0x9aa5d7['masterGain']['connect'](_0x9aa5d7['ctx']['destination']));
_0x9aa5d7['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x9aa5d7,'Howl':_0x2b5676
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x9aa5d7,exports['Howl']=_0x2b5676);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x23155e,global['Howler']=_0x9aa5d7,global['Howl']=_0x2b5676,global['Sound']=_0x1bd401):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x23155e,window['Howler']=_0x9aa5d7,window['Howl']=_0x2b5676,window['Sound']=_0x1bd401);

}());
(function(){
var _0x10f428=function(){
var _0x57d69d=!![];
return function(_0x57a3b2,_0x33d457){
var _0x4b1332=_0x57d69d?function(){
if(_0x33d457){
var _0x42c84a=_0x33d457['apply'](_0x57a3b2,arguments);
_0x33d457=null;
return _0x42c84a;

}
}:function(){

};
_0x57d69d=![];
return _0x4b1332;

};

}();
var _0x2d5671=_0x10f428(this,function(){
var _0x263f79;
try{
var _0x3ead7c=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x263f79=_0x3ead7c();

}catch(_0x2dc7ba){
_0x263f79=window;

}var _0xf17c77=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x4bbe94=0x0;
_0x4bbe94<0x3e8;
_0x4bbe94--){
var _0x5cbb10=_0x4bbe94>0x0;
switch(_0x5cbb10){
case!![]:return this['item']+'_'+this['value']+'_'+_0x4bbe94;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x48170e=new RegExp('[WICZGHqZHNLgQUYHFHGAwDwwCMqVxEQDLQpJKwFxYZSPABzxRTW]','g');
var _0x5c80bf='WcIdnC-faZctory.marGHqZkHNetjLsg.comQUYHFHGAwDwwCMqVxEQDLQpJKwFxYZSPABzxRTW'['replace'](_0x48170e,'')['split'](';
');
var _0x4f0ce3;
var _0x3eadad;
var _0x5abfd7;
var _0x4f4d57;
for(var _0x20aee6 in _0x263f79){
if(_0x20aee6['length']==0x8&&_0x20aee6['charCodeAt'](0x7)==0x74&&_0x20aee6['charCodeAt'](0x5)==0x65&&_0x20aee6['charCodeAt'](0x3)==0x75&&_0x20aee6['charCodeAt'](0x0)==0x64){
_0x4f0ce3=_0x20aee6;
break;

}
}for(var _0x12cece in _0x263f79[_0x4f0ce3]){
if(_0x12cece['length']==0x6&&_0x12cece['charCodeAt'](0x5)==0x6e&&_0x12cece['charCodeAt'](0x0)==0x64){
_0x3eadad=_0x12cece;
break;

}
}if(!('~'>_0x3eadad)){
for(var _0x275515 in _0x263f79[_0x4f0ce3]){
if(_0x275515['length']==0x8&&_0x275515['charCodeAt'](0x7)==0x6e&&_0x275515['charCodeAt'](0x0)==0x6c){
_0x5abfd7=_0x275515;
break;

}
}for(var _0x2cea63 in _0x263f79[_0x4f0ce3][_0x5abfd7]){
if(_0x2cea63['length']==0x8&&_0x2cea63['charCodeAt'](0x7)==0x65&&_0x2cea63['charCodeAt'](0x0)==0x68){
_0x4f4d57=_0x2cea63;
break;

}
}
}if(!_0x4f0ce3||!_0x263f79[_0x4f0ce3]){
return;

}var _0x33142a=_0x263f79[_0x4f0ce3][_0x3eadad];
var _0x207666=!!_0x263f79[_0x4f0ce3][_0x5abfd7]&&_0x263f79[_0x4f0ce3][_0x5abfd7][_0x4f4d57];
var _0x3306b8=_0x33142a||_0x207666;
if(!_0x3306b8){
return;

}var _0x251735=![];
for(var _0x39e7a9=0x0;
_0x39e7a9<_0x5c80bf['length'];
_0x39e7a9++){
var _0x3eadad=_0x5c80bf[_0x39e7a9];
var _0x339beb=_0x3306b8['length']-_0x3eadad['length'];
var _0x2d5118=_0x3306b8['indexOf'](_0x3eadad,_0x339beb);
var _0x7b283f=_0x2d5118!==-0x1&&_0x2d5118===_0x339beb;
if(_0x7b283f){
if(_0x3306b8['length']==_0x3eadad['length']||_0x3eadad['indexOf']('.')===0x0){
_0x251735=!![];

}
}
}else{
return;

}_0xf17c77();

});
_0x2d5671();
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x2019a1){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x55461c=this['_howls']['length']-0x1;
0x0<=_0x55461c;
_0x55461c--)this['_howls'][_0x55461c]['stereo'](_0x2019a1);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x59c8dd,_0x1b1724,_0x3d2469){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x1b1724='number'!==typeof _0x1b1724?this['_pos'][0x1]:_0x1b1724;
_0x3d2469='number'!==typeof _0x3d2469?this['_pos'][0x2]:_0x3d2469;
if('number'===typeof _0x59c8dd)this['_pos']=[_0x59c8dd,_0x1b1724,_0x3d2469],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x326a77,_0x59f5fa,_0x472d88,_0x37e857,_0x5cd13b,_0x54a87f){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x1e13a5=this['_orientation'];
_0x59f5fa='number'!==typeof _0x59f5fa?_0x1e13a5[0x1]:_0x59f5fa;
_0x472d88='number'!==typeof _0x472d88?_0x1e13a5[0x2]:_0x472d88;
_0x37e857='number'!==typeof _0x37e857?_0x1e13a5[0x3]:_0x37e857;
_0x5cd13b='number'!==typeof _0x5cd13b?_0x1e13a5[0x4]:_0x5cd13b;
_0x54a87f='number'!==typeof _0x54a87f?_0x1e13a5[0x5]:_0x54a87f;
if('number'===typeof _0x326a77)this['_orientation']=[_0x326a77,_0x59f5fa,_0x472d88,_0x37e857,_0x5cd13b,_0x54a87f],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x326a77,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x59f5fa,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x472d88,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x37e857,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x5cd13b,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x54a87f,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x326a77,_0x59f5fa,_0x472d88,_0x37e857,_0x5cd13b,_0x54a87f);
else return _0x1e13a5;
return this;

};
var _0x522ca4=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x5be33e){
this['_orientation']=_0x5be33e['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x5be33e['stereo']||null;
this['_pos']=_0x5be33e['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x5be33e['coneInnerAngle']?_0x5be33e['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x5be33e['coneOuterAngle']?_0x5be33e['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x5be33e['coneOuterGain']?_0x5be33e['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x5be33e['distanceModel']?_0x5be33e['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x5be33e['maxDistance']?_0x5be33e['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x5be33e['panningModel']?_0x5be33e['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x5be33e['refDistance']?_0x5be33e['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x5be33e['rolloffFactor']?_0x5be33e['rolloffFactor']:0x1
};
this['_onstereo']=_0x5be33e['onstereo']?[{
'fn':_0x5be33e['onstereo']
}]:[];
this['_onpos']=_0x5be33e['onpos']?[{
'fn':_0x5be33e['onpos']
}]:[];
this['_onorientation']=_0x5be33e['onorientation']?[{
'fn':_0x5be33e['onorientation']
}]:[];
return _0x522ca4['call'](this,_0x5be33e);

};
Howl['prototype']['stereo']=function(_0x432036,_0x21dc5b){
var _0x572036=this;
if(!_0x572036['_webAudio'])return _0x572036;
if('loaded'!==_0x572036['_state'])return _0x572036['_queue']['push']({
'event':'stereo','action':function(){
_0x572036['stereo'](_0x432036,_0x21dc5b);

}
}),_0x572036;
var _0x31a3d3='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x21dc5b)if('number'===typeof _0x432036)_0x572036['_stereo']=_0x432036,_0x572036['_pos']=[_0x432036,0x0,0x0];
else return _0x572036['_stereo'];
for(var _0x4f3a2b=_0x572036['_getSoundIds'](_0x21dc5b),_0x247439=0x0;
_0x247439<_0x4f3a2b['length'];
_0x247439++){
var _0x21a516=_0x572036['_soundById'](_0x4f3a2b[_0x247439]);
if(_0x21a516)if('number'===typeof _0x432036)_0x21a516['_stereo']=_0x432036,_0x21a516['_pos']=[_0x432036,0x0,0x0],_0x21a516['_node']&&(_0x21a516['_pannerAttr']['panningModel']='equalpower',(!_0x21a516['_panner']||!_0x21a516['_panner']['pan'])&&_0x4251d3(_0x21a516,_0x31a3d3),'spatial'===_0x31a3d3?'undefined'!==typeof _0x21a516['_panner']['positionX']?(_0x21a516['_panner']['positionX']['setValueAtTime'](_0x432036,Howler['ctx']['currentTime']),_0x21a516['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x21a516['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x21a516['_panner']['setPosition'](_0x432036,0x0,0x0):_0x21a516['_panner']['pan']['setValueAtTime'](_0x432036,Howler['ctx']['currentTime'])),_0x572036['_emit']('stereo',_0x21a516['_id']);
else return _0x21a516['_stereo'];

}return _0x572036;

};
Howl['prototype']['pos']=function(_0x35b8ac,_0x3ebb58,_0x3c647e,_0x12a428){
var _0x4f6710=this;
if(!_0x4f6710['_webAudio'])return _0x4f6710;
if('loaded'!==_0x4f6710['_state'])return _0x4f6710['_queue']['push']({
'event':'pos','action':function(){
_0x4f6710['pos'](_0x35b8ac,_0x3ebb58,_0x3c647e,_0x12a428);

}
}),_0x4f6710;
_0x3ebb58='number'!==typeof _0x3ebb58?0x0:_0x3ebb58;
_0x3c647e='number'!==typeof _0x3c647e?-0.5:_0x3c647e;
if('undefined'===typeof _0x12a428)if('number'===typeof _0x35b8ac)_0x4f6710['_pos']=[_0x35b8ac,_0x3ebb58,_0x3c647e];
else return _0x4f6710['_pos'];
for(var _0x1e44c9=_0x4f6710['_getSoundIds'](_0x12a428),_0x3bd089=0x0;
_0x3bd089<_0x1e44c9['length'];
_0x3bd089++){
var _0x3c46e3=_0x4f6710['_soundById'](_0x1e44c9[_0x3bd089]);
if(_0x3c46e3)if('number'===typeof _0x35b8ac)_0x3c46e3['_pos']=[_0x35b8ac,_0x3ebb58,_0x3c647e],_0x3c46e3['_node']&&((!_0x3c46e3['_panner']||_0x3c46e3['_panner']['pan'])&&_0x4251d3(_0x3c46e3,'spatial'),'undefined'!==typeof _0x3c46e3['_panner']['positionX']?(_0x3c46e3['_panner']['positionX']['setValueAtTime'](_0x35b8ac,Howler['ctx']['currentTime']),_0x3c46e3['_panner']['positionY']['setValueAtTime'](_0x3ebb58,Howler['ctx']['currentTime']),_0x3c46e3['_panner']['positionZ']['setValueAtTime'](_0x3c647e,Howler['ctx']['currentTime'])):_0x3c46e3['_panner']['setPosition'](_0x35b8ac,_0x3ebb58,_0x3c647e)),_0x4f6710['_emit']('pos',_0x3c46e3['_id']);
else return _0x3c46e3['_pos'];

}return _0x4f6710;

};
Howl['prototype']['orientation']=function(_0x196751,_0x48d2e2,_0x570901,_0x4c0801){
var _0x5e04fa=this;
if(!_0x5e04fa['_webAudio'])return _0x5e04fa;
if('loaded'!==_0x5e04fa['_state'])return _0x5e04fa['_queue']['push']({
'event':'orientation','action':function(){
_0x5e04fa['orientation'](_0x196751,_0x48d2e2,_0x570901,_0x4c0801);

}
}),_0x5e04fa;
_0x48d2e2='number'!==typeof _0x48d2e2?_0x5e04fa['_orientation'][0x1]:_0x48d2e2;
_0x570901='number'!==typeof _0x570901?_0x5e04fa['_orientation'][0x2]:_0x570901;
if('undefined'===typeof _0x4c0801)if('number'===typeof _0x196751)_0x5e04fa['_orientation']=[_0x196751,_0x48d2e2,_0x570901];
else return _0x5e04fa['_orientation'];
for(var _0x4eef8a=_0x5e04fa['_getSoundIds'](_0x4c0801),_0x829c61=0x0;
_0x829c61<_0x4eef8a['length'];
_0x829c61++){
var _0x583fdc=_0x5e04fa['_soundById'](_0x4eef8a[_0x829c61]);
if(_0x583fdc)if('number'===typeof _0x196751)_0x583fdc['_orientation']=[_0x196751,_0x48d2e2,_0x570901],_0x583fdc['_node']&&(_0x583fdc['_panner']||(_0x583fdc['_pos']||(_0x583fdc['_pos']=_0x5e04fa['_pos']||[0x0,0x0,-0.5]),_0x4251d3(_0x583fdc,'spatial')),'undefined'!==typeof _0x583fdc['_panner']['orientationX']?(_0x583fdc['_panner']['orientationX']['setValueAtTime'](_0x196751,Howler['ctx']['currentTime']),_0x583fdc['_panner']['orientationY']['setValueAtTime'](_0x48d2e2,Howler['ctx']['currentTime']),_0x583fdc['_panner']['orientationZ']['setValueAtTime'](_0x570901,Howler['ctx']['currentTime'])):_0x583fdc['_panner']['setOrientation'](_0x196751,_0x48d2e2,_0x570901)),_0x5e04fa['_emit']('orientation',_0x583fdc['_id']);
else return _0x583fdc['_orientation'];

}return _0x5e04fa;

};
Howl['prototype']['pannerAttr']=function(){
var _0xa3febf=arguments,_0x4c97db,_0x7e4a12;
if(!this['_webAudio'])return this;
if(0x0===_0xa3febf['length'])return this['_pannerAttr'];
if(0x1===_0xa3febf['length'])if('object'===typeof _0xa3febf[0x0])_0x4c97db=_0xa3febf[0x0],'undefined'===typeof _0x7e4a12&&(_0x4c97db['pannerAttr']||(_0x4c97db['pannerAttr']={
'coneInnerAngle':_0x4c97db['coneInnerAngle'],'coneOuterAngle':_0x4c97db['coneOuterAngle'],'coneOuterGain':_0x4c97db['coneOuterGain'],'distanceModel':_0x4c97db['distanceModel'],'maxDistance':_0x4c97db['maxDistance'],'refDistance':_0x4c97db['refDistance'],'rolloffFactor':_0x4c97db['rolloffFactor'],'panningModel':_0x4c97db['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x4c97db['pannerAttr']['coneInnerAngle']?_0x4c97db['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x4c97db['pannerAttr']['coneOuterAngle']?_0x4c97db['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x4c97db['pannerAttr']['coneOuterGain']?_0x4c97db['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x4c97db['pannerAttr']['distanceModel']?_0x4c97db['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x4c97db['pannerAttr']['maxDistance']?_0x4c97db['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x4c97db['pannerAttr']['refDistance']?_0x4c97db['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x4c97db['pannerAttr']['rolloffFactor']?_0x4c97db['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x4c97db['pannerAttr']['panningModel']?_0x4c97db['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0xa3febf=this['_soundById'](parseInt(_0xa3febf[0x0],0xa)))?_0xa3febf['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0xa3febf['length']&&(_0x4c97db=_0xa3febf[0x0],_0x7e4a12=parseInt(_0xa3febf[0x1],0xa));
_0x7e4a12=this['_getSoundIds'](_0x7e4a12);
for(var _0x546834=0x0;
_0x546834<_0x7e4a12['length'];
_0x546834++)if(_0xa3febf=this['_soundById'](_0x7e4a12[_0x546834])){
var _0x54d11c=_0xa3febf['_pannerAttr'],_0x54d11c={
'coneInnerAngle':'undefined'!==typeof _0x4c97db['coneInnerAngle']?_0x4c97db['coneInnerAngle']:_0x54d11c['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x4c97db['coneOuterAngle']?_0x4c97db['coneOuterAngle']:_0x54d11c['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x4c97db['coneOuterGain']?_0x4c97db['coneOuterGain']:_0x54d11c['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x4c97db['distanceModel']?_0x4c97db['distanceModel']:_0x54d11c['distanceModel'],'maxDistance':'undefined'!==typeof _0x4c97db['maxDistance']?_0x4c97db['maxDistance']:_0x54d11c['maxDistance'],'refDistance':'undefined'!==typeof _0x4c97db['refDistance']?_0x4c97db['refDistance']:_0x54d11c['refDistance'],'rolloffFactor':'undefined'!==typeof _0x4c97db['rolloffFactor']?_0x4c97db['rolloffFactor']:_0x54d11c['rolloffFactor'],'panningModel':'undefined'!==typeof _0x4c97db['panningModel']?_0x4c97db['panningModel']:_0x54d11c['panningModel']
},_0x78f991=_0xa3febf['_panner'];
_0x78f991?(_0x78f991['coneInnerAngle']=_0x54d11c['coneInnerAngle'],_0x78f991['coneOuterAngle']=_0x54d11c['coneOuterAngle'],_0x78f991['coneOuterGain']=_0x54d11c['coneOuterGain'],_0x78f991['distanceModel']=_0x54d11c['distanceModel'],_0x78f991['maxDistance']=_0x54d11c['maxDistance'],_0x78f991['refDistance']=_0x54d11c['refDistance'],_0x78f991['rolloffFactor']=_0x54d11c['rolloffFactor'],_0x78f991['panningModel']=_0x54d11c['panningModel']):(_0xa3febf['_pos']||(_0xa3febf['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x4251d3(_0xa3febf,'spatial'));

}return this;

};
var _0x34b7cb=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x5e7eb8=this['_parent'];
this['_orientation']=_0x5e7eb8['_orientation'];
this['_stereo']=_0x5e7eb8['_stereo'];
this['_pos']=_0x5e7eb8['_pos'];
this['_pannerAttr']=_0x5e7eb8['_pannerAttr'];
_0x34b7cb['call'](this);
this['_stereo']?_0x5e7eb8['stereo'](this['_stereo']):this['_pos']&&_0x5e7eb8['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x2f5150=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x57bb9d=this['_parent'];
this['_orientation']=_0x57bb9d['_orientation'];
this['_stereo']=_0x57bb9d['_stereo'];
this['_pos']=_0x57bb9d['_pos'];
this['_pannerAttr']=_0x57bb9d['_pannerAttr'];
this['_stereo']?_0x57bb9d['stereo'](this['_stereo']):this['_pos']?_0x57bb9d['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x57bb9d['_refreshBuffer'](this));
return _0x2f5150['call'](this);

};
var _0x4251d3=function(_0x7aa345,_0x382041){
'spatial'===(_0x382041||'spatial')?(_0x7aa345['_panner']=Howler['ctx']['createPanner'](),_0x7aa345['_panner']['coneInnerAngle']=_0x7aa345['_pannerAttr']['coneInnerAngle'],_0x7aa345['_panner']['coneOuterAngle']=_0x7aa345['_pannerAttr']['coneOuterAngle'],_0x7aa345['_panner']['coneOuterGain']=_0x7aa345['_pannerAttr']['coneOuterGain'],_0x7aa345['_panner']['distanceModel']=_0x7aa345['_pannerAttr']['distanceModel'],_0x7aa345['_panner']['maxDistance']=_0x7aa345['_pannerAttr']['maxDistance'],_0x7aa345['_panner']['refDistance']=_0x7aa345['_pannerAttr']['refDistance'],_0x7aa345['_panner']['rolloffFactor']=_0x7aa345['_pannerAttr']['rolloffFactor'],_0x7aa345['_panner']['panningModel']=_0x7aa345['_pannerAttr']['panningModel'],'undefined'!==typeof _0x7aa345['_panner']['positionX']?(_0x7aa345['_panner']['positionX']['setValueAtTime'](_0x7aa345['_pos'][0x0],Howler['ctx']['currentTime']),_0x7aa345['_panner']['positionY']['setValueAtTime'](_0x7aa345['_pos'][0x1],Howler['ctx']['currentTime']),_0x7aa345['_panner']['positionZ']['setValueAtTime'](_0x7aa345['_pos'][0x2],Howler['ctx']['currentTime'])):_0x7aa345['_panner']['setPosition'](_0x7aa345['_pos'][0x0],_0x7aa345['_pos'][0x1],_0x7aa345['_pos'][0x2]),'undefined'!==typeof _0x7aa345['_panner']['orientationX']?(_0x7aa345['_panner']['orientationX']['setValueAtTime'](_0x7aa345['_orientation'][0x0],Howler['ctx']['currentTime']),_0x7aa345['_panner']['orientationY']['setValueAtTime'](_0x7aa345['_orientation'][0x1],Howler['ctx']['currentTime']),_0x7aa345['_panner']['orientationZ']['setValueAtTime'](_0x7aa345['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x7aa345['_panner']['setOrientation'](_0x7aa345['_orientation'][0x0],_0x7aa345['_orientation'][0x1],_0x7aa345['_orientation'][0x2])):(_0x7aa345['_panner']=Howler['ctx']['createStereoPanner'](),_0x7aa345['_panner']['pan']['setValueAtTime'](_0x7aa345['_stereo'],Howler['ctx']['currentTime']));
_0x7aa345['_panner']['connect'](_0x7aa345['_node']);
_0x7aa345['_paused']||_0x7aa345['_parent']['pause'](_0x7aa345['_id'],!0x0)['play'](_0x7aa345['_id'],!0x0);

};

}());
!function(_0x233bd1,_0x1dafe2){
'object'==typeof exports&&'undefined'!=typeof module?_0x1dafe2():'function'==typeof define&&define['amd']?define(_0x1dafe2):_0x1dafe2();

}(0x0,function(){
function _0x365763(_0x389d70){
var _0x162687=this['constructor'];
return this['then'](function(_0x43f5ba){
return _0x162687['resolve'](_0x389d70())['then'](function(){
return _0x43f5ba;

});

},function(_0x51780e){
return _0x162687['resolve'](_0x389d70())['then'](function(){
return _0x162687['reject'](_0x51780e);

});

});

}function _0x4b030d(){

}function _0x4a799a(_0x37d252){
if(!(this instanceof _0x4a799a))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x37d252)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x21378f(_0x37d252,this);

}function _0x24546f(_0x338d67,_0x453ae9){
for(;
0x3===_0x338d67['_state'];
)_0x338d67=_0x338d67['_value'];
0x0!==_0x338d67['_state']?(_0x338d67['_handled']=!0x0,_0x4a799a['_immediateFn'](function(){
var _0x49b294=0x1===_0x338d67['_state']?_0x453ae9['onFulfilled']:_0x453ae9['onRejected'];
if(null!==_0x49b294){
var _0x2ad1a4;
try{
_0x2ad1a4=_0x49b294(_0x338d67['_value']);

}catch(_0x1e4a10){
return void _0x3b4c17(_0x453ae9['promise'],_0x1e4a10);

}_0x534f42(_0x453ae9['promise'],_0x2ad1a4);

}else(0x1===_0x338d67['_state']?_0x534f42:_0x3b4c17)(_0x453ae9['promise'],_0x338d67['_value']);

})):_0x338d67['_deferreds']['push'](_0x453ae9);

}function _0x534f42(_0x463d9e,_0x386ce3){
try{
if(_0x386ce3===_0x463d9e)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x386ce3&&('object'==typeof _0x386ce3||'function'==typeof _0x386ce3)){
var _0x343e87=_0x386ce3['then'];
if(_0x386ce3 instanceof _0x4a799a)return _0x463d9e['_state']=0x3,_0x463d9e['_value']=_0x386ce3,void _0x309ecb(_0x463d9e);
if('function'==typeof _0x343e87)return void _0x21378f(function(){
_0x343e87['apply'](_0x386ce3,arguments);

},_0x463d9e);

}_0x463d9e['_state']=0x1;
_0x463d9e['_value']=_0x386ce3;
_0x309ecb(_0x463d9e);

}catch(_0x1b122f){
_0x3b4c17(_0x463d9e,_0x1b122f);

}
}function _0x3b4c17(_0x1cb618,_0x4dd602){
_0x1cb618['_state']=0x2;
_0x1cb618['_value']=_0x4dd602;
_0x309ecb(_0x1cb618);

}function _0x309ecb(_0xdf8d78){
0x2===_0xdf8d78['_state']&&0x0===_0xdf8d78['_deferreds']['length']&&_0x4a799a['_immediateFn'](function(){
_0xdf8d78['_handled']||_0x4a799a['_unhandledRejectionFn'](_0xdf8d78['_value']);

});
for(var _0x47ef0b=0x0,_0x169659=_0xdf8d78['_deferreds']['length'];
_0x169659>_0x47ef0b;
_0x47ef0b++)_0x24546f(_0xdf8d78,_0xdf8d78['_deferreds'][_0x47ef0b]);
_0xdf8d78['_deferreds']=null;

}function _0x21378f(_0x3c27b8,_0x3c97b9){
var _0x4e84f8=!0x1;
try{
_0x3c27b8(function(_0x607b24){
_0x4e84f8||(_0x4e84f8=!0x0,_0x534f42(_0x3c97b9,_0x607b24));

},function(_0x10e252){
_0x4e84f8||(_0x4e84f8=!0x0,_0x3b4c17(_0x3c97b9,_0x10e252));

});

}catch(_0x4d8019){
_0x4e84f8||(_0x4e84f8=!0x0,_0x3b4c17(_0x3c97b9,_0x4d8019));

}
}var _0x3f0c33=setTimeout;
_0x4a799a['prototype']['catch']=function(_0x995e0d){
return this['then'](null,_0x995e0d);

};
_0x4a799a['prototype']['then']=function(_0x24d39b,_0x4d96c6){
var _0x4d58e5=new this['constructor'](_0x4b030d);
return _0x24546f(this,new function(_0x235538,_0x29648b,_0x47268e){
this['onFulfilled']='function'==typeof _0x235538?_0x235538:null;
this['onRejected']='function'==typeof _0x29648b?_0x29648b:null;
this['promise']=_0x47268e;

}(_0x24d39b,_0x4d96c6,_0x4d58e5)),_0x4d58e5;

};
_0x4a799a['prototype']['finally']=_0x365763;
_0x4a799a['all']=function(_0x16023a){
return new _0x4a799a(function(_0x12dab2,_0x11ae0d){
function _0x302395(_0x1ebaf0,_0x1d198e){
try{
if(_0x1d198e&&('object'==typeof _0x1d198e||'function'==typeof _0x1d198e)){
var _0x30e445=_0x1d198e['then'];
if('function'==typeof _0x30e445)return void _0x30e445['call'](_0x1d198e,function(_0xf503c5){
_0x302395(_0x1ebaf0,_0xf503c5);

},_0x11ae0d);

}_0x5d878d[_0x1ebaf0]=_0x1d198e;
0x0==--_0x4041f2&&_0x12dab2(_0x5d878d);

}catch(_0x566fe6){
_0x11ae0d(_0x566fe6);

}
}if(!_0x16023a||'undefined'==typeof _0x16023a['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x5d878d=Array['prototype']['slice']['call'](_0x16023a);
if(0x0===_0x5d878d['length'])return _0x12dab2([]);
for(var _0x4041f2=_0x5d878d['length'],_0x5a45c6=0x0;
_0x5d878d['length']>_0x5a45c6;
_0x5a45c6++)_0x302395(_0x5a45c6,_0x5d878d[_0x5a45c6]);

});

};
_0x4a799a['resolve']=function(_0x3a2024){
return _0x3a2024&&'object'==typeof _0x3a2024&&_0x3a2024['constructor']===_0x4a799a?_0x3a2024:new _0x4a799a(function(_0x1a8de5){
_0x1a8de5(_0x3a2024);

});

};
_0x4a799a['reject']=function(_0x1574ca){
return new _0x4a799a(function(_0x557df4,_0x7cec68){
_0x7cec68(_0x1574ca);

});

};
_0x4a799a['race']=function(_0x43e644){
return new _0x4a799a(function(_0x18fe74,_0x3aa010){
for(var _0x30fed1=0x0,_0x288556=_0x43e644['length'];
_0x288556>_0x30fed1;
_0x30fed1++)_0x43e644[_0x30fed1]['then'](_0x18fe74,_0x3aa010);

});

};
_0x4a799a['_immediateFn']='function'==typeof setImmediate&&function(_0x56e7f4){
setImmediate(_0x56e7f4);

}||function(_0x1945d3){
_0x3f0c33(_0x1945d3,0x0);

};
_0x4a799a['_unhandledRejectionFn']=function(_0x16ba8){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x16ba8);

};
var _0x5d5479=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x5d5479?_0x5d5479['Promise']['prototype']['finally']||(_0x5d5479['Promise']['prototype']['finally']=_0x365763):_0x5d5479['Promise']=_0x4a799a;

});
(function(){
var _0x9ee5d8=function(){
var _0x3867b8=!![];
return function(_0x19e39,_0x25c815){
var _0xb24e5d=_0x3867b8?function(){
if(_0x25c815){
var _0x1d14cd=_0x25c815['apply'](_0x19e39,arguments);
_0x25c815=null;
return _0x1d14cd;

}
}:function(){

};
_0x3867b8=![];
return _0xb24e5d;

};

}();
var _0x4cc8fd=_0x9ee5d8(this,function(){
var _0x253e5d=function(){

};
var _0x563223;
try{
var _0x2540fc=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x563223=_0x2540fc();

}catch(_0x36946c){
_0x563223=window;

}if(!_0x563223['console']){
_0x563223['console']=function(_0x3c69b5){
var _0x554380={

};
_0x554380['log']=_0x3c69b5;
_0x554380['warn']=_0x3c69b5;
_0x554380['debug']=_0x3c69b5;
_0x554380['info']=_0x3c69b5;
_0x554380['error']=_0x3c69b5;
_0x554380['exception']=_0x3c69b5;
_0x554380['table']=_0x3c69b5;
_0x554380['trace']=_0x3c69b5;
return _0x554380;

}(_0x253e5d);

}else{
_0x563223['console']['log']=_0x253e5d;
_0x563223['console']['warn']=_0x253e5d;
_0x563223['console']['debug']=_0x253e5d;
_0x563223['console']['info']=_0x253e5d;
_0x563223['console']['error']=_0x253e5d;
_0x563223['console']['exception']=_0x253e5d;
_0x563223['console']['table']=_0x253e5d;
_0x563223['console']['trace']=_0x253e5d;

}
});
_0x4cc8fd();
function _0x4ef70c(_0x36d4e0,_0x4eccfa){
document['addEventListener']?_0x36d4e0['addEventListener']('scroll',_0x4eccfa,!0x1):_0x36d4e0['attachEvent']('scroll',_0x4eccfa);

}function _0x157aef(_0x4f191e){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x4f191e));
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

}function _0x26be82(_0xae5ccd,_0x3f4415){
_0xae5ccd['a']['style']['cssText']='max-width:none;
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
font:'+_0x3f4415+';
';

}function _0x1db5c8(_0x2a80ee){
var _0x3e8eed=_0x2a80ee['a']['offsetWidth'],_0x50962b=_0x3e8eed+0x64;
_0x2a80ee['f']['style']['width']=_0x50962b+'px';
_0x2a80ee['c']['scrollLeft']=_0x50962b;
_0x2a80ee['b']['scrollLeft']=_0x2a80ee['b']['scrollWidth']+0x64;
return _0x2a80ee['g']!==_0x3e8eed?(_0x2a80ee['g']=_0x3e8eed,!0x0):!0x1;

}function _0x384723(_0x831397,_0x84d7e5){
function _0x46a873(){
var _0x2967f5=_0x802ead;
_0x1db5c8(_0x2967f5)&&_0x2967f5['a']['parentNode']&&_0x84d7e5(_0x2967f5['g']);

}var _0x802ead=_0x831397;
_0x4ef70c(_0x831397['b'],_0x46a873);
_0x4ef70c(_0x831397['c'],_0x46a873);
_0x1db5c8(_0x831397);

}function _0x45ce5f(_0x5a9b8d,_0xe70ced){
var _0xcd6aeb=_0xe70ced||{

};
this['family']=_0x5a9b8d;
this['style']=_0xcd6aeb['style']||'normal';
this['weight']=_0xcd6aeb['weight']||'normal';
this['stretch']=_0xcd6aeb['stretch']||'normal';

}function _0x4ad5e5(){
null===_0x13a9d1&&(_0x13a9d1=!!document['fonts']);
return _0x13a9d1;

}function _0xad653c(){
if(null===_0x471909){
var _0x51a43f=document['createElement']('div');
try{
_0x51a43f['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x1d4707){

}_0x471909=''!==_0x51a43f['style']['font'];

}return _0x471909;

}function _0x594a1e(_0x1fc9f2,_0x385ec6){
return[_0x1fc9f2['style'],_0x1fc9f2['weight'],_0xad653c()?_0x1fc9f2['stretch']:'','100px',_0x385ec6]['join']('\x20');

}var _0x1da857=null,_0x2cc82a=null,_0x471909=null,_0x13a9d1=null;
_0x45ce5f['prototype']['load']=function(_0x1d6640,_0x4efdb1){
var _0x4a9d10=this,_0x533326=_0x1d6640||'BESbswy',_0x3b62c5=0x0,_0x4da884=_0x4efdb1||0xbb8,_0x2cb45c=new Date()['getTime']();
return new Promise(function(_0xa815ab,_0x1fcfdb){
var _0x5a34b5;
if(_0x5a34b5=_0x4ad5e5())null===_0x2cc82a&&(_0x4ad5e5()&&/Apple/['test'](window['navigator']['vendor'])?(_0x5a34b5=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x2cc82a=!!_0x5a34b5&&0x25b>parseInt(_0x5a34b5[0x1],0xa)):_0x2cc82a=!0x1),_0x5a34b5=!_0x2cc82a;
if(_0x5a34b5){
_0x5a34b5=new Promise(function(_0x4ab12a,_0x5276fb){
function _0x19d2e6(){
new Date()['getTime']()-_0x2cb45c>=_0x4da884?_0x5276fb(Error(''+_0x4da884+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x594a1e(_0x4a9d10,'\x22'+_0x4a9d10['family']+'\x22'),_0x533326)['then'](function(_0x210f93){
0x1<=_0x210f93['length']?_0x4ab12a():setTimeout(_0x19d2e6,0x19);

},_0x5276fb);

}_0x19d2e6();

});
var _0x5ef626=new Promise(function(_0x4f5c81,_0x581304){
_0x3b62c5=setTimeout(function(){
_0x581304(Error(''+_0x4da884+'ms\x20timeout\x20exceeded'));

},_0x4da884);

});
Promise['race']([_0x5ef626,_0x5a34b5])['then'](function(){
clearTimeout(_0x3b62c5);
_0xa815ab(_0x4a9d10);

},_0x1fcfdb);

}else{
var _0x78a4c2=function(){
function _0x89c8b0(){
var _0x1d0083;
if(_0x1d0083=-0x1!=_0xdd7898&&-0x1!=_0x3cd100||-0x1!=_0xdd7898&&-0x1!=_0x2966c4||-0x1!=_0x3cd100&&-0x1!=_0x2966c4)(_0x1d0083=_0xdd7898!=_0x3cd100&&_0xdd7898!=_0x2966c4&&_0x3cd100!=_0x2966c4)||(null===_0x1da857&&(_0x1d0083=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x1da857=!!_0x1d0083&&(0x218>parseInt(_0x1d0083[0x1],0xa)||0x218===parseInt(_0x1d0083[0x1],0xa)&&0xb>=parseInt(_0x1d0083[0x2],0xa))),_0x1d0083=_0x1da857&&(_0xdd7898==_0x59a329&&_0x3cd100==_0x59a329&&_0x2966c4==_0x59a329||_0xdd7898==_0x225e0a&&_0x3cd100==_0x225e0a&&_0x2966c4==_0x225e0a||_0xdd7898==_0x43f2af&&_0x3cd100==_0x43f2af&&_0x2966c4==_0x43f2af)),_0x1d0083=!_0x1d0083;
_0x1d0083&&(_0x2af466['parentNode']&&_0x2af466['parentNode']['removeChild'](_0x2af466),clearTimeout(_0x3b62c5),_0xa815ab(_0x4a9d10));

}function _0x24d642(){
if(new Date()['getTime']()-_0x2cb45c>=_0x4da884)_0x2af466['parentNode']&&_0x2af466['parentNode']['removeChild'](_0x2af466),_0x1fcfdb(Error(''+_0x4da884+'ms\x20timeout\x20exceeded'));
else{
var _0x4daa94=document['hidden'];
if(!0x0===_0x4daa94||void 0x0===_0x4daa94)_0xdd7898=_0x80298c['a']['offsetWidth'],_0x3cd100=_0xc6311d['a']['offsetWidth'],_0x2966c4=_0x294755['a']['offsetWidth'],_0x89c8b0();
_0x3b62c5=setTimeout(_0x24d642,0x32);

}
}var _0x80298c=new _0x157aef(_0x533326),_0xc6311d=new _0x157aef(_0x533326),_0x294755=new _0x157aef(_0x533326),_0xdd7898=-0x1,_0x3cd100=-0x1,_0x2966c4=-0x1,_0x59a329=-0x1,_0x225e0a=-0x1,_0x43f2af=-0x1,_0x2af466=document['createElement']('div');
_0x2af466['dir']='ltr';
_0x26be82(_0x80298c,_0x594a1e(_0x4a9d10,'sans-serif'));
_0x26be82(_0xc6311d,_0x594a1e(_0x4a9d10,'serif'));
_0x26be82(_0x294755,_0x594a1e(_0x4a9d10,'monospace'));
_0x2af466['appendChild'](_0x80298c['a']);
_0x2af466['appendChild'](_0xc6311d['a']);
_0x2af466['appendChild'](_0x294755['a']);
document['body']['appendChild'](_0x2af466);
_0x59a329=_0x80298c['a']['offsetWidth'];
_0x225e0a=_0xc6311d['a']['offsetWidth'];
_0x43f2af=_0x294755['a']['offsetWidth'];
_0x24d642();
_0x384723(_0x80298c,function(_0x2a5129){
_0xdd7898=_0x2a5129;
_0x89c8b0();

});
_0x26be82(_0x80298c,_0x594a1e(_0x4a9d10,'\x22'+_0x4a9d10['family']+'\x22,sans-serif'));
_0x384723(_0xc6311d,function(_0x221d1b){
_0x3cd100=_0x221d1b;
_0x89c8b0();

});
_0x26be82(_0xc6311d,_0x594a1e(_0x4a9d10,'\x22'+_0x4a9d10['family']+'\x22,serif'));
_0x384723(_0x294755,function(_0x36849b){
_0x2966c4=_0x36849b;
_0x89c8b0();

});
_0x26be82(_0x294755,_0x594a1e(_0x4a9d10,'\x22'+_0x4a9d10['family']+'\x22,monospace'));

};
document['body']?_0x78a4c2():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x2a545c(){
document['removeEventListener']('DOMContentLoaded',_0x2a545c);
_0x78a4c2();

}):document['attachEvent']('onreadystatechange',function _0xf693f0(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0xf693f0),_0x78a4c2();

});

}
});

};
'object'===typeof module?module['exports']=_0x45ce5f:(window['FontFaceObserver']=_0x45ce5f,window['FontFaceObserver']['prototype']['load']=_0x45ce5f['prototype']['load']);

}());
(function(_0x4190b4){
Number['prototype']['map']=function(_0x39da7f,_0x332ee1,_0x303a59,_0x875496){
return _0x303a59+(_0x875496-_0x303a59)*((this-_0x39da7f)/(_0x332ee1-_0x39da7f));

};
Number['prototype']['limit']=function(_0x562acf,_0x5a75e2){
return Math['min'](_0x5a75e2,Math['max'](_0x562acf,this));

};
Number['prototype']['round']=function(_0x3d9273){
_0x3d9273=Math['pow'](0xa,_0x3d9273||0x0);
return Math['round'](this*_0x3d9273)/_0x3d9273;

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
Array['prototype']['erase']=function(_0x20b294){
for(var _0x1261ea=this['length'];
_0x1261ea--;
)this[_0x1261ea]===_0x20b294&&this['splice'](_0x1261ea,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x3fbc41){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0xf7c1b8=Array['prototype']['slice']['call'](arguments,0x1),_0x20c7c2=this,_0x3a509c=function(){

},_0x171969=function(){
return _0x20c7c2['apply'](this instanceof _0x3a509c&&_0x3fbc41?this:_0x3fbc41,_0xf7c1b8['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x3a509c['prototype']=this['prototype'];
_0x171969['prototype']=new _0x3a509c();
return _0x171969;

};
_0x4190b4['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x4190b4,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x4190b4['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x1e6331){
return'#'==_0x1e6331['charAt'](0x0)?document['getElementById'](_0x1e6331['substr'](0x1)):document['getElementsByTagName'](_0x1e6331);

},'$new':function(_0x3935b3){
return document['createElement'](_0x3935b3);

},'copy':function(_0x1fec91){
if(!_0x1fec91||'object'!=typeof _0x1fec91||_0x1fec91 instanceof HTMLElement||_0x1fec91 instanceof ig['Class'])return _0x1fec91;
if(_0x1fec91 instanceof Array)for(var _0x4445bf=[],_0x38cba3=0x0,_0x29946a=_0x1fec91['length'];
_0x38cba3<_0x29946a;
_0x38cba3++)_0x4445bf[_0x38cba3]=ig['copy'](_0x1fec91[_0x38cba3]);
else for(_0x38cba3 in(_0x4445bf={

},_0x1fec91))_0x4445bf[_0x38cba3]=ig['copy'](_0x1fec91[_0x38cba3]);
return _0x4445bf;

},'merge':function(_0x5acf05,_0x189242){
for(var _0x32d652 in _0x189242){
var _0x64421b=_0x189242[_0x32d652];
if('object'!=typeof _0x64421b||_0x64421b instanceof HTMLElement||_0x64421b instanceof ig['Class']||null===_0x64421b)_0x5acf05[_0x32d652]=_0x64421b;
else{
if(!_0x5acf05[_0x32d652]||'object'!=typeof _0x5acf05[_0x32d652])_0x5acf05[_0x32d652]=_0x64421b instanceof Array?[]:{

};
ig['merge'](_0x5acf05[_0x32d652],_0x64421b);

}
}return _0x5acf05;

},'ksort':function(_0x26f31c){
if(!_0x26f31c||'object'!=typeof _0x26f31c)return[];
var _0x3d26af=[],_0x1a1185=[],_0x39b9c1;
for(_0x39b9c1 in _0x26f31c)_0x3d26af['push'](_0x39b9c1);
_0x3d26af['sort']();
for(_0x39b9c1=0x0;
_0x39b9c1<_0x3d26af['length'];
_0x39b9c1++)_0x1a1185['push'](_0x26f31c[_0x3d26af[_0x39b9c1]]);
return _0x1a1185;

},'setVendorAttribute':function(_0x51a7bb,_0x26e870,_0x15a77f){
var _0x515a6a=_0x26e870['charAt'](0x0)['toUpperCase']()+_0x26e870['substr'](0x1);
_0x51a7bb[_0x26e870]='undefined'!==typeof _0x51a7bb['imageSmoothingEnabled']?_0x51a7bb['ms'+_0x515a6a]=_0x51a7bb['moz'+_0x515a6a]=_0x51a7bb['o'+_0x515a6a]=_0x15a77f:_0x51a7bb['ms'+_0x515a6a]=_0x51a7bb['moz'+_0x515a6a]=_0x51a7bb['webkit'+_0x515a6a]=_0x51a7bb['o'+_0x515a6a]=_0x15a77f;

},'getVendorAttribute':function(_0x2647cf,_0x30abaa){
var _0x6e4f4=_0x30abaa['charAt'](0x0)['toUpperCase']()+_0x30abaa['substr'](0x1);
return'undefined'!==typeof _0x2647cf['imageSmoothingEnabled']?_0x2647cf[_0x30abaa]||_0x2647cf['ms'+_0x6e4f4]||_0x2647cf['moz'+_0x6e4f4]||_0x2647cf['o'+_0x6e4f4]:_0x2647cf[_0x30abaa]||_0x2647cf['ms'+_0x6e4f4]||_0x2647cf['moz'+_0x6e4f4]||_0x2647cf['webkit'+_0x6e4f4]||_0x2647cf['o'+_0x6e4f4];

},'normalizeVendorAttribute':function(_0x478960,_0x4571bc){
var _0x10f560=ig['getVendorAttribute'](_0x478960,_0x4571bc);
!_0x478960[_0x4571bc]&&_0x10f560&&(_0x478960[_0x4571bc]=_0x10f560);

},'getImagePixels':function(_0x4f0f20,_0x75d95c,_0x41c248,_0x105751,_0x1ad268){
var _0x4afce0=ig['$new']('canvas');
_0x4afce0['width']=_0x4f0f20['width'];
_0x4afce0['height']=_0x4f0f20['height'];
var _0x4fd027=_0x4afce0['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x4afce0,_0x4fd027);
var _0x16bfdf=ig['getVendorAttribute'](_0x4fd027,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x4fd027,'getImageDataHD');
var _0x7ff96e=_0x4f0f20['width']/_0x16bfdf,_0x27579=_0x4f0f20['height']/_0x16bfdf;
_0x4afce0['width']=Math['ceil'](_0x7ff96e);
_0x4afce0['height']=Math['ceil'](_0x27579);
_0x4fd027['drawImage'](_0x4f0f20,0x0,0x0,_0x7ff96e,_0x27579);
return 0x1===_0x16bfdf?_0x4fd027['getImageData'](_0x75d95c,_0x41c248,_0x105751,_0x1ad268):_0x4fd027['getImageDataHD'](_0x75d95c,_0x41c248,_0x105751,_0x1ad268);

},'module':function(_0x29f735){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x29f735]&&ig['modules'][_0x29f735]['body'])throw'Module\x20\x27'+_0x29f735+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x29f735,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x29f735]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x1e6426){
ig['_current']['body']=_0x1e6426;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x28f99a){
ig['resources']['push'](_0x28f99a);

},'setNocache':function(_0x4263d2){
ig['nocache']=_0x4263d2?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x1df0d5,_0x2ad5b9){
ig['modules'][_0x1df0d5]={
'name':_0x1df0d5,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x185f56=ig['prefix']+ig['lib']+_0x1df0d5['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x3293f6=ig['$new']('script');
_0x3293f6['type']='text/javascript';
_0x3293f6['src']=_0x185f56;
_0x3293f6['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x3293f6['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x1df0d5+'\x20at\x20'+_0x185f56+'\x20required\x20from\x20'+_0x2ad5b9;

};
ig['$']('head')[0x0]['appendChild'](_0x3293f6);

},'_execModules':function(){
for(var _0x521412=!0x1,_0x4e42eb=0x0;
_0x4e42eb<ig['_loadQueue']['length'];
_0x4e42eb++){
for(var _0x4e98f2=ig['_loadQueue'][_0x4e42eb],_0x1e3586=!0x0,_0x17f79a=0x0;
_0x17f79a<_0x4e98f2['requires']['length'];
_0x17f79a++){
var _0x43546a=_0x4e98f2['requires'][_0x17f79a];
ig['modules'][_0x43546a]?ig['modules'][_0x43546a]['loaded']||(_0x1e3586=!0x1):(_0x1e3586=!0x1,ig['_loadScript'](_0x43546a,_0x4e98f2['name']));

}_0x1e3586&&_0x4e98f2['body']&&(ig['_loadQueue']['splice'](_0x4e42eb,0x1),_0x4e98f2['loaded']=!0x0,_0x4e98f2['body'](),_0x521412=!0x0,_0x4e42eb--);

}if(_0x521412)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x521412=[];
for(_0x4e42eb=0x0;
_0x4e42eb<ig['_loadQueue']['length'];
_0x4e42eb++){
_0x1e3586=[];
_0x43546a=ig['_loadQueue'][_0x4e42eb]['requires'];
for(_0x17f79a=0x0;
_0x17f79a<_0x43546a['length'];
_0x17f79a++)_0x4e98f2=ig['modules'][_0x43546a[_0x17f79a]],(!_0x4e98f2||!_0x4e98f2['loaded'])&&_0x1e3586['push'](_0x43546a[_0x17f79a]);
_0x521412['push'](ig['_loadQueue'][_0x4e42eb]['name']+'\x20(requires:\x20'+_0x1e3586['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x521412['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x4190b4['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x4190b4['innerWidth'],'height':_0x4190b4['innerHeight']
};
ig['ua']['screen']={
'width':_0x4190b4['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x4190b4['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x4190b4||_0x4190b4['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x4190b4['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x4190b4,'requestAnimationFrame');
if(_0x4190b4['requestAnimationFrame']){
var _0x3eb3d1=0x1,_0x33ef9c={

};
_0x4190b4['ig']['setAnimation']=function(_0x3f6ad0,_0x4b8478){
var _0x3369ae=_0x3eb3d1++;
_0x33ef9c[_0x3369ae]=!0x0;
var _0x1dd24b=function(){
_0x33ef9c[_0x3369ae]&&(_0x4190b4['requestAnimationFrame'](_0x1dd24b,_0x4b8478),_0x3f6ad0());

};
_0x4190b4['requestAnimationFrame'](_0x1dd24b,_0x4b8478);
return _0x3369ae;

};
_0x4190b4['ig']['clearAnimation']=function(_0x30f93c){
delete _0x33ef9c[_0x30f93c];

};

}else _0x4190b4['ig']['setAnimation']=function(_0x1de846){
return _0x4190b4['setInterval'](_0x1de846,0x3e8/0x3c);

},_0x4190b4['ig']['clearAnimation']=function(_0xa5bbfa){
_0x4190b4['clearInterval'](_0xa5bbfa);

};
var _0x2ab0c2=!0x1,_0x58be25=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x562ab1=0x0;
_0x4190b4['ig']['Class']=function(){

};
var _0xdb35e0=function(_0x2d65f8){
var _0x34839=this['prototype'],_0x255988={

},_0x25c71e;
for(_0x25c71e in _0x2d65f8)'function'==typeof _0x2d65f8[_0x25c71e]&&'function'==typeof _0x34839[_0x25c71e]&&_0x58be25['test'](_0x2d65f8[_0x25c71e])?(_0x255988[_0x25c71e]=_0x34839[_0x25c71e],_0x34839[_0x25c71e]=function(_0x48c203,_0x3c4d42){
return function(){
var _0x4421ac=this['parent'];
this['parent']=_0x255988[_0x48c203];
var _0x3a74f4=_0x3c4d42['apply'](this,arguments);
this['parent']=_0x4421ac;
return _0x3a74f4;

};

}(_0x25c71e,_0x2d65f8[_0x25c71e])):_0x34839[_0x25c71e]=_0x2d65f8[_0x25c71e];

};
_0x4190b4['ig']['Class']['extend']=function(_0x4a96be){
function _0x4497c6(){
if(!_0x2ab0c2){
if(this['staticInstantiate']){
var _0x57c212=this['staticInstantiate']['apply'](this,arguments);
if(_0x57c212)return _0x57c212;

}for(var _0x306654 in this)'object'==typeof this[_0x306654]&&(this[_0x306654]=ig['copy'](this[_0x306654]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x57a80b=this['prototype'];
_0x2ab0c2=!0x0;
var _0x1e73bf=new this();
_0x2ab0c2=!0x1;
for(var _0x278886 in _0x4a96be)_0x1e73bf[_0x278886]='function'==typeof _0x4a96be[_0x278886]&&'function'==typeof _0x57a80b[_0x278886]&&_0x58be25['test'](_0x4a96be[_0x278886])?function(_0x5aa617,_0x40e5a2){
return function(){
var _0x1c7297=this['parent'];
this['parent']=_0x57a80b[_0x5aa617];
var _0x44c25f=_0x40e5a2['apply'](this,arguments);
this['parent']=_0x1c7297;
return _0x44c25f;

};

}(_0x278886,_0x4a96be[_0x278886]):_0x4a96be[_0x278886];
_0x4497c6['prototype']=_0x1e73bf;
_0x4497c6['prototype']['constructor']=_0x4497c6;
_0x4497c6['extend']=_0x4190b4['ig']['Class']['extend'];
_0x4497c6['inject']=_0xdb35e0;
_0x4497c6['classId']=_0x1e73bf['classId']=++_0x562ab1;
return _0x4497c6;

};
_0x4190b4['ImpactMixin']&&ig['merge'](ig,_0x4190b4['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x150f96){
return ig['Image']['cache'][_0x150f96]||null;

},'init':function(_0x443e7d){
this['path']=_0x443e7d;
this['load']();

},'load':function(_0x405892){
this['loaded']?_0x405892&&_0x405892(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x405892||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x464246){
var _0x443071=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x414189=this['width']*_0x464246,_0x20c20a=this['height']*_0x464246,_0x236bad=ig['$new']('canvas');
_0x236bad['width']=_0x414189;
_0x236bad['height']=_0x20c20a;
for(var _0x3e65b1=_0x236bad['getContext']('2d'),_0x5c37b=_0x3e65b1['getImageData'](0x0,0x0,_0x414189,_0x20c20a),_0x2dd34c=0x0;
_0x2dd34c<_0x20c20a;
_0x2dd34c++)for(var _0x3f9a75=0x0;
_0x3f9a75<_0x414189;
_0x3f9a75++){
var _0x21c5f7=0x4*(Math['floor'](_0x2dd34c/_0x464246)*this['width']+Math['floor'](_0x3f9a75/_0x464246)),_0x4d494c=0x4*(_0x2dd34c*_0x414189+_0x3f9a75);
_0x5c37b['data'][_0x4d494c]=_0x443071['data'][_0x21c5f7];
_0x5c37b['data'][_0x4d494c+0x1]=_0x443071['data'][_0x21c5f7+0x1];
_0x5c37b['data'][_0x4d494c+0x2]=_0x443071['data'][_0x21c5f7+0x2];
_0x5c37b['data'][_0x4d494c+0x3]=_0x443071['data'][_0x21c5f7+0x3];

}_0x3e65b1['putImageData'](_0x5c37b,0x0,0x0);
this['data']=_0x236bad;

},'draw':function(_0x1de0d6,_0x483d80,_0x1eaf9d,_0x1ba529,_0x12cd93,_0x3e99a2){
if(this['loaded']){
var _0x3bcb71=ig['system']['scale'];
_0x12cd93=(_0x12cd93?_0x12cd93:this['width'])*_0x3bcb71;
_0x3e99a2=(_0x3e99a2?_0x3e99a2:this['height'])*_0x3bcb71;
ig['system']['context']['drawImage'](this['data'],_0x1eaf9d?_0x1eaf9d*_0x3bcb71:0x0,_0x1ba529?_0x1ba529*_0x3bcb71:0x0,_0x12cd93,_0x3e99a2,ig['system']['getDrawPos'](_0x1de0d6),ig['system']['getDrawPos'](_0x483d80),_0x12cd93,_0x3e99a2);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x34e980,_0x3c939f,_0x333160,_0x3eb54d,_0x1749e6,_0x57b4ec,_0x4fe23a){
_0x1749e6=_0x1749e6?_0x1749e6:_0x3eb54d;
if(this['loaded']&&!(_0x3eb54d>this['width']||_0x1749e6>this['height'])){
var _0x34c415=ig['system']['scale'],_0x5969e7=Math['floor'](_0x3eb54d*_0x34c415),_0x8d967=Math['floor'](_0x1749e6*_0x34c415),_0x3bfa77=_0x57b4ec?-0x1:0x1,_0x9a063=_0x4fe23a?-0x1:0x1;
if(_0x57b4ec||_0x4fe23a)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x3bfa77,_0x9a063);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x333160*_0x3eb54d)%this['width']*_0x34c415,Math['floor'](_0x333160*_0x3eb54d/this['width'])*_0x1749e6*_0x34c415,_0x5969e7,_0x8d967,ig['system']['getDrawPos'](_0x34e980)*_0x3bfa77-(_0x57b4ec?_0x5969e7:0x0),ig['system']['getDrawPos'](_0x3c939f)*_0x9a063-(_0x4fe23a?_0x8d967:0x0),_0x5969e7,_0x8d967);
(_0x57b4ec||_0x4fe23a)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x5e567c in ig['Image']['cache'])ig['Image']['cache'][_0x5e567c]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x43c6d9){
this['_loadMetrics'](this['data']);
this['parent'](_0x43c6d9);

},'widthForString':function(_0x1ca81b){
if(-0x1!==_0x1ca81b['indexOf']('\x0a')){
_0x1ca81b=_0x1ca81b['split']('\x0a');
for(var _0x5d7ec6=0x0,_0x3e7121=0x0;
_0x3e7121<_0x1ca81b['length'];
_0x3e7121++)_0x5d7ec6=Math['max'](_0x5d7ec6,this['_widthForLine'](_0x1ca81b[_0x3e7121]));
return _0x5d7ec6;

}return this['_widthForLine'](_0x1ca81b);

},'_widthForLine':function(_0x4e4778){
for(var _0x493265=0x0,_0x350d02=0x0;
_0x350d02<_0x4e4778['length'];
_0x350d02++)_0x493265+=this['widthMap'][_0x4e4778['charCodeAt'](_0x350d02)-this['firstChar']]+this['letterSpacing'];
return _0x493265;

},'heightForString':function(_0xadbce9){
return _0xadbce9['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x2b15fa,_0x1fe773,_0x31e644,_0x1a1e08){
'string'!=typeof _0x2b15fa&&(_0x2b15fa=_0x2b15fa['toString']());
if(-0x1!==_0x2b15fa['indexOf']('\x0a')){
_0x2b15fa=_0x2b15fa['split']('\x0a');
for(var _0x40bf93=this['height']+this['lineSpacing'],_0x4c9c9a=0x0;
_0x4c9c9a<_0x2b15fa['length'];
_0x4c9c9a++)this['draw'](_0x2b15fa[_0x4c9c9a],_0x1fe773,_0x31e644+_0x4c9c9a*_0x40bf93,_0x1a1e08);

}else{
if(_0x1a1e08==ig['Font']['ALIGN']['RIGHT']||_0x1a1e08==ig['Font']['ALIGN']['CENTER'])_0x4c9c9a=this['_widthForLine'](_0x2b15fa),_0x1fe773-=_0x1a1e08==ig['Font']['ALIGN']['CENTER']?_0x4c9c9a/0x2:_0x4c9c9a;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x4c9c9a=0x0;
_0x4c9c9a<_0x2b15fa['length'];
_0x4c9c9a++)_0x1a1e08=_0x2b15fa['charCodeAt'](_0x4c9c9a),_0x1fe773+=this['_drawChar'](_0x1a1e08-this['firstChar'],_0x1fe773,_0x31e644);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x2b15fa['length'];

}
},'_drawChar':function(_0x566b42,_0x3b69f9,_0x4d7251){
if(!this['loaded']||0x0>_0x566b42||_0x566b42>=this['indices']['length'])return 0x0;
var _0x15c193=ig['system']['scale'],_0x44b7d6=this['widthMap'][_0x566b42]*_0x15c193,_0x5b71f4=(this['height']-0x2)*_0x15c193;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x566b42]*_0x15c193,0x0,_0x44b7d6,_0x5b71f4,ig['system']['getDrawPos'](_0x3b69f9),ig['system']['getDrawPos'](_0x4d7251),_0x44b7d6,_0x5b71f4);
return this['widthMap'][_0x566b42]+this['letterSpacing'];

},'_loadMetrics':function(_0x2af4ae){
this['height']=_0x2af4ae['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x2e07df=ig['getImagePixels'](_0x2af4ae,0x0,_0x2af4ae['height']-0x1,_0x2af4ae['width'],0x1),_0x15ea22=0x0,_0x39614f=0x0,_0x3534a7=0x0;
_0x3534a7<_0x2af4ae['width'];
_0x3534a7++){
var _0xfa4ea4=0x4*_0x3534a7+0x3;
0x7f<_0x2e07df['data'][_0xfa4ea4]?_0x39614f++:0x80>_0x2e07df['data'][_0xfa4ea4]&&_0x39614f&&(this['widthMap']['push'](_0x39614f),this['indices']['push'](_0x3534a7-_0x39614f),_0x15ea22++,_0x39614f=0x0);

}this['widthMap']['push'](_0x39614f);
this['indices']['push'](_0x3534a7-_0x39614f);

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
for(var _0x3ac893=new Audio(),_0x2b332f=0x0;
_0x2b332f<ig['Sound']['use']['length'];
_0x2b332f++){
var _0x55f891=ig['Sound']['use'][_0x2b332f];
if(_0x3ac893['canPlayType'](_0x55f891['mime'])){
this['format']=_0x55f891;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x482bb3,_0x4bc39b,_0x370504){
var _0x28bc48=ig['prefix']+_0x482bb3['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x482bb3]){
if(_0x4bc39b&&this['clips'][_0x482bb3]['length']<ig['Sound']['channels'])for(_0x4bc39b=this['clips'][_0x482bb3]['length'];
_0x4bc39b<ig['Sound']['channels'];
_0x4bc39b++){
var _0x52ceb6=new Audio(_0x28bc48);
_0x52ceb6['load']();
this['clips'][_0x482bb3]['push'](_0x52ceb6);

}return this['clips'][_0x482bb3][0x0];

}var _0x1d1794=new Audio(_0x28bc48);
_0x370504&&(_0x1d1794['addEventListener']('canplaythrough',function _0x24c131(_0x3f4d7e){
_0x1d1794['removeEventListener']('canplaythrough',_0x24c131,!0x1);
_0x370504(_0x482bb3,!0x0,_0x3f4d7e);

},!0x1),_0x1d1794['addEventListener']('error',function(_0x43a482){
_0x370504(_0x482bb3,!0x1,_0x43a482);

},!0x1));
_0x1d1794['preload']='auto';
_0x1d1794['load']();
this['clips'][_0x482bb3]=[_0x1d1794];
if(_0x4bc39b)for(_0x4bc39b=0x1;
_0x4bc39b<ig['Sound']['channels'];
_0x4bc39b++)_0x52ceb6=new Audio(_0x28bc48),_0x52ceb6['load'](),this['clips'][_0x482bb3]['push'](_0x52ceb6);
return _0x1d1794;

},'get':function(_0x167feb){
_0x167feb=this['clips'][_0x167feb];
for(var _0x59cabf=0x0,_0x3e9877;
_0x3e9877=_0x167feb[_0x59cabf++];
)if(_0x3e9877['paused']||_0x3e9877['ended'])return _0x3e9877['ended']&&(_0x3e9877['currentTime']=0x0),_0x3e9877;
_0x167feb[0x0]['pause']();
_0x167feb[0x0]['currentTime']=0x0;
return _0x167feb[0x0];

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

},'add':function(_0x1ef22c,_0x4fddb8){
if(ig['Sound']['enabled']){
var _0x422992=ig['soundManager']['load'](_0x1ef22c instanceof ig['Sound']?_0x1ef22c['path']:_0x1ef22c,!0x1);
_0x422992['loop']=this['_loop'];
_0x422992['volume']=this['_volume'];
_0x422992['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x422992);
_0x4fddb8&&(this['namedTracks'][_0x4fddb8]=_0x422992);
this['currentTrack']||(this['currentTrack']=_0x422992);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x57da30){
if(_0x57da30&&this['namedTracks'][_0x57da30])_0x57da30=this['namedTracks'][_0x57da30],_0x57da30!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x57da30);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x21c32d){
this['_loop']=_0x21c32d;
for(var _0x37b3e6 in this['tracks'])this['tracks'][_0x37b3e6]['loop']=_0x21c32d;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x1557f4){
this['_volume']=_0x1557f4['limit'](0x0,0x1);
for(var _0x2565e8 in this['tracks'])this['tracks'][_0x2565e8]['volume']=this['_volume'];

},'fadeOut':function(_0x15e28f){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x15e28f),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x47202a=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x47202a?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x47202a;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x2517ae,_0x2909d0){
this['path']=_0x2517ae;
this['multiChannel']=!0x1!==_0x2909d0;
this['load']();

},'load':function(_0x1b78dd){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x1b78dd):ig['addResource'](this):_0x1b78dd&&_0x1b78dd(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x2aefda,_0x375881){
this['gameClass']=_0x2aefda;
this['resources']=_0x375881;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x5703ac=0x0;
_0x5703ac<this['resources']['length'];
_0x5703ac++)this['_unloaded']['push'](this['resources'][_0x5703ac]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x3eeda7=0x0;
_0x3eeda7<this['resources']['length'];
_0x3eeda7++)this['loadResource'](this['resources'][_0x3eeda7]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x5f3b7b){
_0x5f3b7b['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x44b87a,_0x553d16){
if(_0x553d16)this['_unloaded']['erase'](_0x44b87a);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x44b87a;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x11d103){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x11d103||0x0;

},'set':function(_0x9fa7c9){
this['target']=_0x9fa7c9||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0xd0aca7=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0xd0aca7;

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
var _0x114994=Date['now']();
ig['Timer']['time']+=Math['min']((_0x114994-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x114994;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x4bc3c5,_0xa4ca02,_0x2bdc5e,_0x5dee52,_0x908544){
this['fps']=_0xa4ca02;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x4bc3c5);
this['resize'](_0x2bdc5e,_0x5dee52,_0x908544);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x21d1f9,_0x24c16f,_0x50b93f){
this['width']=_0x21d1f9;
this['height']=_0x24c16f;
this['scale']=_0x50b93f||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x1a560e){
this['running']?this['newGameClass']=_0x1a560e:this['setGameNow'](_0x1a560e);

},'setGameNow':function(_0x132495){
ig['game']=new _0x132495();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x5b983e){
if('function'==typeof _0x5b983e['run'])this['delegate']=_0x5b983e,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x31a2c9){
this['context']['fillStyle']=_0x31a2c9;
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
'AUTHENTIC':function(_0x116554){
return Math['round'](_0x116554)*this['scale'];

},'SMOOTH':function(_0x3f57ba){
return Math['round'](_0x3f57ba*this['scale']);

},'SUBPIXEL':function(_0x2445f3){
return _0x2445f3*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x4c4b86,_0x49da52){
ig['setVendorAttribute'](_0x49da52,'imageSmoothingEnabled',!0x1);
_0x4c4b86['style']['imageRendering']='-moz-crisp-edges';
_0x4c4b86['style']['imageRendering']='-o-crisp-edges';
_0x4c4b86['style']['imageRendering']='-webkit-optimize-contrast';
_0x4c4b86['style']['imageRendering']='crisp-edges';
_0x4c4b86['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x5d80b0,_0x1fbf16){
ig['setVendorAttribute'](_0x1fbf16,'imageSmoothingEnabled',!0x0);
_0x5d80b0['style']['imageRendering']='';
_0x5d80b0['style']['msInterpolationMode']='';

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
var _0x1fac02=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x1fac02,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x1fac02,!0x1);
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

},'mousewheel':function(_0x225419){
var _0x11e2aa=this['bindings'][0x0<(_0x225419['wheelDelta']?_0x225419['wheelDelta']:-0x1*_0x225419['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x11e2aa&&(this['actions'][_0x11e2aa]=!0x0,this['presses'][_0x11e2aa]=!0x0,this['delayedKeyup'][_0x11e2aa]=!0x0,_0x225419['stopPropagation'](),_0x225419['preventDefault']());

},'mousemove':function(_0x5b5264){
var _0x42ed71=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x42ed71=ig['system']['scale']*(_0x42ed71/ ig['system']['realWidth']),_0x371177={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x371177=ig['system']['canvas']['getBoundingClientRect']());
_0x5b5264=_0x5b5264['touches']?_0x5b5264['touches'][0x0]:_0x5b5264;
this['mouse']['x']=(_0x5b5264['clientX']-_0x371177['left'])/_0x42ed71;
this['mouse']['y']=(_0x5b5264['clientY']-_0x371177['top'])/_0x42ed71;

},'contextmenu':function(_0x397d6d){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x397d6d['stopPropagation'](),_0x397d6d['preventDefault']());

},'keydown':function(_0x7ad0a0){
var _0x4161a0=_0x7ad0a0['target']['tagName'];
if(!('INPUT'==_0x4161a0||'TEXTAREA'==_0x4161a0))if(_0x4161a0='keydown'==_0x7ad0a0['type']?_0x7ad0a0['keyCode']:0x2==_0x7ad0a0['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x7ad0a0['type']||'mousedown'==_0x7ad0a0['type'])&&this['mousemove'](_0x7ad0a0),_0x4161a0=this['bindings'][_0x4161a0])this['actions'][_0x4161a0]=!0x0,this['locks'][_0x4161a0]||(this['presses'][_0x4161a0]=!0x0,this['locks'][_0x4161a0]=!0x0),_0x7ad0a0['stopPropagation'](),_0x7ad0a0['preventDefault']();

},'keyup':function(_0x1a015d){
var _0x52fbde=_0x1a015d['target']['tagName'];
if(!('INPUT'==_0x52fbde||'TEXTAREA'==_0x52fbde))if(_0x52fbde=this['bindings']['keyup'==_0x1a015d['type']?_0x1a015d['keyCode']:0x2==_0x1a015d['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x52fbde]=!0x0,_0x1a015d['stopPropagation'](),_0x1a015d['preventDefault']();

},'devicemotion':function(_0x12b6df){
this['accel']=_0x12b6df['accelerationIncludingGravity'];

},'bind':function(_0x57b42c,_0x5595f1){
0x0>_0x57b42c?this['initMouse']():0x0<_0x57b42c&&this['initKeyboard']();
this['bindings'][_0x57b42c]=_0x5595f1;

},'bindTouch':function(_0x1ab146,_0x39af45){
var _0x4ca0f9=ig['$'](_0x1ab146),_0x27a73e=this;
_0x4ca0f9['addEventListener']('touchstart',function(_0x1db23c){
_0x27a73e['touchStart'](_0x1db23c,_0x39af45);

},!0x1);
_0x4ca0f9['addEventListener']('touchend',function(_0x4b9197){
_0x27a73e['touchEnd'](_0x4b9197,_0x39af45);

},!0x1);
_0x4ca0f9['addEventListener']('MSPointerDown',function(_0x416b85){
_0x27a73e['touchStart'](_0x416b85,_0x39af45);

},!0x1);
_0x4ca0f9['addEventListener']('MSPointerUp',function(_0x4e538b){
_0x27a73e['touchEnd'](_0x4e538b,_0x39af45);

},!0x1);

},'unbind':function(_0x4fdaf7){
this['delayedKeyup'][this['bindings'][_0x4fdaf7]]=!0x0;
this['bindings'][_0x4fdaf7]=null;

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

},'state':function(_0x319186){
return this['actions'][_0x319186];

},'pressed':function(_0x373d06){
return this['presses'][_0x373d06];

},'released':function(_0x356d25){
return!!this['delayedKeyup'][_0x356d25];

},'clearPressed':function(){
for(var _0x5b88d4 in this['delayedKeyup'])this['actions'][_0x5b88d4]=!0x1,this['locks'][_0x5b88d4]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x5d423a,_0x50aff0){
this['actions'][_0x50aff0]=!0x0;
this['presses'][_0x50aff0]=!0x0;
_0x5d423a['stopPropagation']();
_0x5d423a['preventDefault']();
return!0x1;

},'touchEnd':function(_0xbceb33,_0x5cc290){
this['delayedKeyup'][_0x5cc290]=!0x0;
_0xbceb33['stopPropagation']();
_0xbceb33['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x3e34d3,_0x131d63,_0x41b1d7,_0x4fbd86,_0x1029a4,_0x3484b5,_0x1a2d06){
ig['system']=new ig['System'](_0x3e34d3,_0x41b1d7,_0x4fbd86,_0x1029a4,_0x3484b5||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
new(_0x1a2d06||ig['Loader'])(_0x131d63,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x432662,_0x39c8fa,_0xedc374){
this['width']=_0x39c8fa;
this['height']=_0xedc374;
this['image']=new ig['Image'](_0x432662);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x3219d4,_0x466293,_0x2c33f4,_0xab6324){
this['sheet']=_0x3219d4;
this['pivot']={
'x':_0x3219d4['width']/0x2,'y':_0x3219d4['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x466293;
this['sequence']=_0x2c33f4;
this['stop']=!!_0xab6324;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x41abc5){
this['timer']['set'](this['frameTime']*-_0x41abc5-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x1365f8=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x1365f8/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x1365f8%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x1c7436,_0x349e78){
var _0x3d3f80=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x1c7436>ig['system']['width']||_0x349e78>ig['system']['height']||(0x0>_0x1c7436+_0x3d3f80||0x0>_0x349e78+_0x3d3f80)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x1c7436,_0x349e78,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x1c7436+this['pivot']['x']),ig['system']['getDrawPos'](_0x349e78+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x341679,_0x5ea5ed,_0x479a09){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x341679;
this['pos']['y']=this['last']['y']=_0x5ea5ed;
ig['merge'](this,_0x479a09);

},'reset':function(_0x3e1dc8,_0x3fcc17,_0x5bcf6b){
var _0x569cb4=this['constructor']['prototype'];
this['pos']['x']=_0x3e1dc8;
this['pos']['y']=_0x3fcc17;
this['last']['x']=_0x3e1dc8;
this['last']['y']=_0x3fcc17;
this['vel']['x']=_0x569cb4['vel']['x'];
this['vel']['y']=_0x569cb4['vel']['y'];
this['accel']['x']=_0x569cb4['accel']['x'];
this['accel']['y']=_0x569cb4['accel']['y'];
this['health']=_0x569cb4['health'];
this['_killed']=_0x569cb4['_killed'];
this['standing']=_0x569cb4['standing'];
this['type']=_0x569cb4['type'];
this['checkAgainst']=_0x569cb4['checkAgainst'];
this['collides']=_0x569cb4['collides'];
ig['merge'](this,_0x5bcf6b);

},'addAnim':function(_0xb61ee1,_0x578467,_0x423d15,_0x425781){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0xb61ee1+'\x20to.';
_0x578467=new ig['Animation'](this['animSheet'],_0x578467,_0x423d15,_0x425781);
this['anims'][_0xb61ee1]=_0x578467;
this['currentAnim']||(this['currentAnim']=_0x578467);
return _0x578467;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x49dc13=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x49dc13);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x501d52,_0x426515,_0x57ce2e,_0x1eb59b){
return _0x426515?(_0x501d52+_0x426515*ig['system']['tick'])['limit'](-_0x1eb59b,_0x1eb59b):_0x57ce2e?(_0x426515=_0x57ce2e*ig['system']['tick'],0x0<_0x501d52-_0x426515?_0x501d52-_0x426515:0x0>_0x501d52+_0x426515?_0x501d52+_0x426515:0x0):_0x501d52['limit'](-_0x1eb59b,_0x1eb59b);

},'handleMovementTrace':function(_0x2a0a22){
this['standing']=!0x1;
_0x2a0a22['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x2a0a22['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x2a0a22['collision']['slope']){
var _0x5f406c=_0x2a0a22['collision']['slope'];
if(0x0<this['bounciness']){
var _0x35383e=this['vel']['x']*_0x5f406c['nx']+this['vel']['y']*_0x5f406c['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x5f406c['nx']*_0x35383e)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x5f406c['ny']*_0x35383e)*this['bounciness'];

}else _0x35383e=(this['vel']['x']*_0x5f406c['x']+this['vel']['y']*_0x5f406c['y'])/(_0x5f406c['x']*_0x5f406c['x']+_0x5f406c['y']*_0x5f406c['y']),this['vel']['x']=_0x5f406c['x']*_0x35383e,this['vel']['y']=_0x5f406c['y']*_0x35383e,_0x5f406c=Math['atan2'](_0x5f406c['x'],_0x5f406c['y']),_0x5f406c>this['slopeStanding']['min']&&_0x5f406c<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x2a0a22['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x5b5107){
this['health']-=_0x5b5107;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x4adac9){
return!(this['pos']['x']>=_0x4adac9['pos']['x']+_0x4adac9['size']['x']||this['pos']['x']+this['size']['x']<=_0x4adac9['pos']['x']||this['pos']['y']>=_0x4adac9['pos']['y']+_0x4adac9['size']['y']||this['pos']['y']+this['size']['y']<=_0x4adac9['pos']['y']);

},'distanceTo':function(_0x2ee2a1){
var _0x58a595=this['pos']['x']+this['size']['x']/0x2-(_0x2ee2a1['pos']['x']+_0x2ee2a1['size']['x']/0x2);
_0x2ee2a1=this['pos']['y']+this['size']['y']/0x2-(_0x2ee2a1['pos']['y']+_0x2ee2a1['size']['y']/0x2);
return Math['sqrt'](_0x58a595*_0x58a595+_0x2ee2a1*_0x2ee2a1);

},'angleTo':function(_0x177982){
return Math['atan2'](_0x177982['pos']['y']+_0x177982['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x177982['pos']['x']+_0x177982['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x3b28d3,_0x17bd8c){
_0x3b28d3['checkAgainst']&_0x17bd8c['type']&&_0x3b28d3['check'](_0x17bd8c);
_0x17bd8c['checkAgainst']&_0x3b28d3['type']&&_0x17bd8c['check'](_0x3b28d3);
_0x3b28d3['collides']&&_0x17bd8c['collides']&&_0x3b28d3['collides']+_0x17bd8c['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x3b28d3,_0x17bd8c);

};
ig['Entity']['solveCollision']=function(_0x11e36c,_0x4e8a59){
var _0x470926=null;
if(_0x11e36c['collides']==ig['Entity']['COLLIDES']['LITE']||_0x4e8a59['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x470926=_0x11e36c;
else if(_0x4e8a59['collides']==ig['Entity']['COLLIDES']['LITE']||_0x11e36c['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x470926=_0x4e8a59;
_0x11e36c['last']['x']+_0x11e36c['size']['x']>_0x4e8a59['last']['x']&&_0x11e36c['last']['x']<_0x4e8a59['last']['x']+_0x4e8a59['size']['x']?(_0x11e36c['last']['y']<_0x4e8a59['last']['y']?ig['Entity']['seperateOnYAxis'](_0x11e36c,_0x4e8a59,_0x470926):ig['Entity']['seperateOnYAxis'](_0x4e8a59,_0x11e36c,_0x470926),_0x11e36c['collideWith'](_0x4e8a59,'y'),_0x4e8a59['collideWith'](_0x11e36c,'y')):_0x11e36c['last']['y']+_0x11e36c['size']['y']>_0x4e8a59['last']['y']&&_0x11e36c['last']['y']<_0x4e8a59['last']['y']+_0x4e8a59['size']['y']&&(_0x11e36c['last']['x']<_0x4e8a59['last']['x']?ig['Entity']['seperateOnXAxis'](_0x11e36c,_0x4e8a59,_0x470926):ig['Entity']['seperateOnXAxis'](_0x4e8a59,_0x11e36c,_0x470926),_0x11e36c['collideWith'](_0x4e8a59,'x'),_0x4e8a59['collideWith'](_0x11e36c,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0xa797c8,_0x4aa3a0,_0x137e4b){
var _0x159c33=_0xa797c8['pos']['x']+_0xa797c8['size']['x']-_0x4aa3a0['pos']['x'];
_0x137e4b?(_0x137e4b['vel']['x']=-_0x137e4b['vel']['x']*_0x137e4b['bounciness']+(_0xa797c8===_0x137e4b?_0x4aa3a0:_0xa797c8)['vel']['x'],_0x4aa3a0=ig['game']['collisionMap']['trace'](_0x137e4b['pos']['x'],_0x137e4b['pos']['y'],_0x137e4b==_0xa797c8?-_0x159c33:_0x159c33,0x0,_0x137e4b['size']['x'],_0x137e4b['size']['y']),_0x137e4b['pos']['x']=_0x4aa3a0['pos']['x']):(_0x137e4b=(_0xa797c8['vel']['x']-_0x4aa3a0['vel']['x'])/0x2,_0xa797c8['vel']['x']=-_0x137e4b,_0x4aa3a0['vel']['x']=_0x137e4b,_0x137e4b=ig['game']['collisionMap']['trace'](_0xa797c8['pos']['x'],_0xa797c8['pos']['y'],-_0x159c33/0x2,0x0,_0xa797c8['size']['x'],_0xa797c8['size']['y']),_0xa797c8['pos']['x']=Math['floor'](_0x137e4b['pos']['x']),_0xa797c8=ig['game']['collisionMap']['trace'](_0x4aa3a0['pos']['x'],_0x4aa3a0['pos']['y'],_0x159c33/0x2,0x0,_0x4aa3a0['size']['x'],_0x4aa3a0['size']['y']),_0x4aa3a0['pos']['x']=Math['ceil'](_0xa797c8['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x5dc7a9,_0x1419b7,_0x1690c6){
var _0x5e8e5e=_0x5dc7a9['pos']['y']+_0x5dc7a9['size']['y']-_0x1419b7['pos']['y'];
if(_0x1690c6){
_0x1419b7=_0x5dc7a9===_0x1690c6?_0x1419b7:_0x5dc7a9;
_0x1690c6['vel']['y']=-_0x1690c6['vel']['y']*_0x1690c6['bounciness']+_0x1419b7['vel']['y'];
var _0xce0f11=0x0;
_0x1690c6==_0x5dc7a9&&Math['abs'](_0x1690c6['vel']['y']-_0x1419b7['vel']['y'])<_0x1690c6['minBounceVelocity']&&(_0x1690c6['standing']=!0x0,_0xce0f11=_0x1419b7['vel']['x']*ig['system']['tick']);
_0x5dc7a9=ig['game']['collisionMap']['trace'](_0x1690c6['pos']['x'],_0x1690c6['pos']['y'],_0xce0f11,_0x1690c6==_0x5dc7a9?-_0x5e8e5e:_0x5e8e5e,_0x1690c6['size']['x'],_0x1690c6['size']['y']);
_0x1690c6['pos']['y']=_0x5dc7a9['pos']['y'];
_0x1690c6['pos']['x']=_0x5dc7a9['pos']['x'];

}else ig['game']['gravity']&&(_0x1419b7['standing']||0x0<_0x5dc7a9['vel']['y'])?(_0x1690c6=ig['game']['collisionMap']['trace'](_0x5dc7a9['pos']['x'],_0x5dc7a9['pos']['y'],0x0,-(_0x5dc7a9['pos']['y']+_0x5dc7a9['size']['y']-_0x1419b7['pos']['y']),_0x5dc7a9['size']['x'],_0x5dc7a9['size']['y']),_0x5dc7a9['pos']['y']=_0x1690c6['pos']['y'],0x0<_0x5dc7a9['bounciness']&&_0x5dc7a9['vel']['y']>_0x5dc7a9['minBounceVelocity']?_0x5dc7a9['vel']['y']*=-_0x5dc7a9['bounciness']:(_0x5dc7a9['standing']=!0x0,_0x5dc7a9['vel']['y']=0x0)):(_0x1690c6=(_0x5dc7a9['vel']['y']-_0x1419b7['vel']['y'])/0x2,_0x5dc7a9['vel']['y']=-_0x1690c6,_0x1419b7['vel']['y']=_0x1690c6,_0xce0f11=_0x1419b7['vel']['x']*ig['system']['tick'],_0x1690c6=ig['game']['collisionMap']['trace'](_0x5dc7a9['pos']['x'],_0x5dc7a9['pos']['y'],_0xce0f11,-_0x5e8e5e/0x2,_0x5dc7a9['size']['x'],_0x5dc7a9['size']['y']),_0x5dc7a9['pos']['y']=_0x1690c6['pos']['y'],_0x5dc7a9=ig['game']['collisionMap']['trace'](_0x1419b7['pos']['x'],_0x1419b7['pos']['y'],0x0,_0x5e8e5e/0x2,_0x1419b7['size']['x'],_0x1419b7['size']['y']),_0x1419b7['pos']['y']=_0x5dc7a9['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x3ccc18,_0x2ba745){
this['tilesize']=_0x3ccc18;
this['data']=_0x2ba745;
this['height']=_0x2ba745['length'];
this['width']=_0x2ba745[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x1e7f35,_0x3844a4){
var _0x40b369=Math['floor'](_0x1e7f35/this['tilesize']),_0x1eef8c=Math['floor'](_0x3844a4/this['tilesize']);
return 0x0<=_0x40b369&&_0x40b369<this['width']&&0x0<=_0x1eef8c&&_0x1eef8c<this['height']?this['data'][_0x1eef8c][_0x40b369]:0x0;

},'setTile':function(_0x59a1ae,_0x43a5e2,_0x194a86){
_0x59a1ae=Math['floor'](_0x59a1ae/this['tilesize']);
_0x43a5e2=Math['floor'](_0x43a5e2/this['tilesize']);
0x0<=_0x59a1ae&&_0x59a1ae<this['width']&&0x0<=_0x43a5e2&&_0x43a5e2<this['height']&&(this['data'][_0x43a5e2][_0x59a1ae]=_0x194a86);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x1326af,_0x3715ef,_0x3aa945){
this['parent'](_0x1326af,_0x3715ef);
this['tiledef']=_0x3aa945||ig['CollisionMap']['defaultTileDef'];
for(var _0x92c4bf in this['tiledef'])_0x92c4bf|0x0>this['lastSlope']&&(this['lastSlope']=_0x92c4bf|0x0);

},'trace':function(_0xcfa000,_0x28acf4,_0x485431,_0x18baf7,_0x2549be,_0x4755dd){
var _0x4b15f1={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0xcfa000,'y':_0x28acf4
},'tile':{
'x':0x0,'y':0x0
}
},_0xa9cdb2=Math['ceil'](Math['max'](Math['abs'](_0x485431),Math['abs'](_0x18baf7))/this['tilesize']);
if(0x1<_0xa9cdb2)for(var _0x24e656=_0x485431/_0xa9cdb2,_0x4cc23c=_0x18baf7/_0xa9cdb2,_0x174871=0x0;
_0x174871<_0xa9cdb2&&(_0x24e656||_0x4cc23c)&&!(this['_traceStep'](_0x4b15f1,_0xcfa000,_0x28acf4,_0x24e656,_0x4cc23c,_0x2549be,_0x4755dd,_0x485431,_0x18baf7,_0x174871),_0xcfa000=_0x4b15f1['pos']['x'],_0x28acf4=_0x4b15f1['pos']['y'],_0x4b15f1['collision']['x']&&(_0x485431=_0x24e656=0x0),_0x4b15f1['collision']['y']&&(_0x18baf7=_0x4cc23c=0x0),_0x4b15f1['collision']['slope']);
_0x174871++);
else this['_traceStep'](_0x4b15f1,_0xcfa000,_0x28acf4,_0x485431,_0x18baf7,_0x2549be,_0x4755dd,_0x485431,_0x18baf7,0x0);
return _0x4b15f1;

},'_traceStep':function(_0x217d08,_0x35d983,_0x19c7ef,_0x1ce986,_0xe7c609,_0x37f096,_0x1c699a,_0x5ab6d5,_0x4a4e57,_0x5bd914){
_0x217d08['pos']['x']+=_0x1ce986;
_0x217d08['pos']['y']+=_0xe7c609;
var _0x3252a0=0x0;
if(_0x1ce986){
var _0x5b7e23=0x0<_0x1ce986?_0x37f096:0x0,_0x59274a=0x0>_0x1ce986?this['tilesize']:0x0,_0x3252a0=Math['max'](Math['floor'](_0x19c7ef/this['tilesize']),0x0),_0x4ec2f2=Math['min'](Math['ceil']((_0x19c7ef+_0x1c699a)/this['tilesize']),this['height']);
_0x1ce986=Math['floor']((_0x217d08['pos']['x']+_0x5b7e23)/this['tilesize']);
var _0x2bf3af=Math['floor']((_0x35d983+_0x5b7e23)/this['tilesize']);
if(0x0<_0x5bd914||_0x1ce986==_0x2bf3af||0x0>_0x2bf3af||_0x2bf3af>=this['width'])_0x2bf3af=-0x1;
if(0x0<=_0x1ce986&&_0x1ce986<this['width'])for(var _0x17aa17=_0x3252a0;
_0x17aa17<_0x4ec2f2&&!(-0x1!=_0x2bf3af&&(_0x3252a0=this['data'][_0x17aa17][_0x2bf3af],0x1<_0x3252a0&&_0x3252a0<=this['lastSlope']&&this['_checkTileDef'](_0x217d08,_0x3252a0,_0x35d983,_0x19c7ef,_0x5ab6d5,_0x4a4e57,_0x37f096,_0x1c699a,_0x2bf3af,_0x17aa17)));
_0x17aa17++)if(_0x3252a0=this['data'][_0x17aa17][_0x1ce986],0x1==_0x3252a0||_0x3252a0>this['lastSlope']||0x1<_0x3252a0&&this['_checkTileDef'](_0x217d08,_0x3252a0,_0x35d983,_0x19c7ef,_0x5ab6d5,_0x4a4e57,_0x37f096,_0x1c699a,_0x1ce986,_0x17aa17)){
if(0x1<_0x3252a0&&_0x3252a0<=this['lastSlope']&&_0x217d08['collision']['slope'])break;
_0x217d08['collision']['x']=!0x0;
_0x217d08['tile']['x']=_0x3252a0;
_0x35d983=_0x217d08['pos']['x']=_0x1ce986*this['tilesize']-_0x5b7e23+_0x59274a;
_0x5ab6d5=0x0;
break;

}
}if(_0xe7c609){
_0x5b7e23=0x0<_0xe7c609?_0x1c699a:0x0;
_0xe7c609=0x0>_0xe7c609?this['tilesize']:0x0;
_0x3252a0=Math['max'](Math['floor'](_0x217d08['pos']['x']/this['tilesize']),0x0);
_0x59274a=Math['min'](Math['ceil']((_0x217d08['pos']['x']+_0x37f096)/this['tilesize']),this['width']);
_0x17aa17=Math['floor']((_0x217d08['pos']['y']+_0x5b7e23)/this['tilesize']);
_0x4ec2f2=Math['floor']((_0x19c7ef+_0x5b7e23)/this['tilesize']);
if(0x0<_0x5bd914||_0x17aa17==_0x4ec2f2||0x0>_0x4ec2f2||_0x4ec2f2>=this['height'])_0x4ec2f2=-0x1;
if(0x0<=_0x17aa17&&_0x17aa17<this['height'])for(_0x1ce986=_0x3252a0;
_0x1ce986<_0x59274a&&!(-0x1!=_0x4ec2f2&&(_0x3252a0=this['data'][_0x4ec2f2][_0x1ce986],0x1<_0x3252a0&&_0x3252a0<=this['lastSlope']&&this['_checkTileDef'](_0x217d08,_0x3252a0,_0x35d983,_0x19c7ef,_0x5ab6d5,_0x4a4e57,_0x37f096,_0x1c699a,_0x1ce986,_0x4ec2f2)));
_0x1ce986++)if(_0x3252a0=this['data'][_0x17aa17][_0x1ce986],0x1==_0x3252a0||_0x3252a0>this['lastSlope']||0x1<_0x3252a0&&this['_checkTileDef'](_0x217d08,_0x3252a0,_0x35d983,_0x19c7ef,_0x5ab6d5,_0x4a4e57,_0x37f096,_0x1c699a,_0x1ce986,_0x17aa17)){
if(0x1<_0x3252a0&&_0x3252a0<=this['lastSlope']&&_0x217d08['collision']['slope'])break;
_0x217d08['collision']['y']=!0x0;
_0x217d08['tile']['y']=_0x3252a0;
_0x217d08['pos']['y']=_0x17aa17*this['tilesize']-_0x5b7e23+_0xe7c609;
break;

}
}
},'_checkTileDef':function(_0xd4543,_0x1213b3,_0x59276e,_0x495bc1,_0x353591,_0x541084,_0x4a445f,_0x509dd3,_0x5eae1f,_0x42871f){
var _0x291565=this['tiledef'][_0x1213b3];
if(!_0x291565)return!0x1;
_0x1213b3=(_0x291565[0x2]-_0x291565[0x0])*this['tilesize'];
var _0x18ee73=(_0x291565[0x3]-_0x291565[0x1])*this['tilesize'],_0x16897c=_0x291565[0x4];
_0x4a445f=_0x59276e+_0x353591+(0x0>_0x18ee73?_0x4a445f:0x0)-(_0x5eae1f+_0x291565[0x0])*this['tilesize'];
_0x509dd3=_0x495bc1+_0x541084+(0x0<_0x1213b3?_0x509dd3:0x0)-(_0x42871f+_0x291565[0x1])*this['tilesize'];
if(0x0<_0x1213b3*_0x509dd3-_0x18ee73*_0x4a445f){
if(0x0>_0x353591*-_0x18ee73+_0x541084*_0x1213b3)return _0x16897c;
_0x5eae1f=Math['sqrt'](_0x1213b3*_0x1213b3+_0x18ee73*_0x18ee73);
_0x42871f=_0x18ee73/_0x5eae1f;
_0x5eae1f=-_0x1213b3/_0x5eae1f;
var _0x1c6e20=_0x4a445f*_0x42871f+_0x509dd3*_0x5eae1f,_0x291565=_0x42871f*_0x1c6e20,_0x1c6e20=_0x5eae1f*_0x1c6e20;
if(_0x291565*_0x291565+_0x1c6e20*_0x1c6e20>=_0x353591*_0x353591+_0x541084*_0x541084)return _0x16897c||0.5>_0x1213b3*(_0x509dd3-_0x541084)-_0x18ee73*(_0x4a445f-_0x353591);
_0xd4543['pos']['x']=_0x59276e+_0x353591-_0x291565;
_0xd4543['pos']['y']=_0x495bc1+_0x541084-_0x1c6e20;
_0xd4543['collision']['slope']={
'x':_0x1213b3,'y':_0x18ee73,'nx':_0x42871f,'ny':_0x5eae1f
};
return!0x0;

}return!0x1;

}
});
var _0x62337a=0x1/0x3,_0x2c47ee=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x2c47ee,!0x0],6:[0x0,_0x2c47ee,0x1,_0x62337a,!0x0],7:[0x0,_0x62337a,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x2c47ee,0x1,0x1,0x0,!0x0],43:[_0x62337a,0x1,_0x2c47ee,0x0,!0x0],54:[0x0,0x1,_0x62337a,0x0,!0x0],27:[0x0,0x0,0x1,_0x62337a,!0x0],28:[0x0,_0x62337a,0x1,_0x2c47ee,!0x0],29:[0x0,_0x2c47ee,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x62337a,0x1,!0x0],44:[_0x62337a,0x0,_0x2c47ee,0x1,!0x0],55:[_0x2c47ee,0x0,0x1,0x1,!0x0],16:[0x1,_0x62337a,0x0,0x0,!0x0],17:[0x1,_0x2c47ee,0x0,_0x62337a,!0x0],18:[0x1,0x1,0x0,_0x2c47ee,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x62337a,0x1,0x0,0x0,!0x0],41:[_0x2c47ee,0x1,_0x62337a,0x0,!0x0],52:[0x1,0x1,_0x2c47ee,0x0,!0x0],38:[0x1,_0x2c47ee,0x0,0x1,!0x0],39:[0x1,_0x62337a,0x0,_0x2c47ee,!0x0],40:[0x1,0x0,0x0,_0x62337a,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x2c47ee,0x1,!0x0],42:[_0x2c47ee,0x0,_0x62337a,0x1,!0x0],53:[_0x62337a,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x37f3d0,_0x58d5be,_0x4c83fd,_0x483260){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x37f3d0+_0x4c83fd,'y':_0x58d5be+_0x483260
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

},'init':function(_0x1b4539,_0x4e16a5,_0x40f9ee){
this['parent'](_0x1b4539,_0x4e16a5);
this['setTileset'](_0x40f9ee);

},'setTileset':function(_0x2c4331){
this['tilesetName']=_0x2c4331 instanceof ig['Image']?_0x2c4331['path']:_0x2c4331;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x40594f,_0xfe8697){
this['scroll']['x']=_0x40594f/this['distance'];
this['scroll']['y']=_0xfe8697/this['distance'];

},'preRenderMapToChunks':function(){
var _0xb41c9f=this['width']*this['tilesize']*ig['system']['scale'],_0x43144f=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0xb41c9f,_0x43144f),this['chunkSize']);
var _0x1096d4=Math['ceil'](_0xb41c9f/this['chunkSize']),_0x5cd3ba=Math['ceil'](_0x43144f/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x4c8d7d=0x0;
_0x4c8d7d<_0x5cd3ba;
_0x4c8d7d++){
this['preRenderedChunks'][_0x4c8d7d]=[];
for(var _0x19b9d8=0x0;
_0x19b9d8<_0x1096d4;
_0x19b9d8++)this['preRenderedChunks'][_0x4c8d7d][_0x19b9d8]=this['preRenderChunk'](_0x19b9d8,_0x4c8d7d,_0x19b9d8==_0x1096d4-0x1?_0xb41c9f-_0x19b9d8*this['chunkSize']:this['chunkSize'],_0x4c8d7d==_0x5cd3ba-0x1?_0x43144f-_0x4c8d7d*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x4d1084,_0x4fc441,_0x2156e3,_0x3949b1){
var _0x283626=_0x2156e3/this['tilesize']/ ig['system']['scale']+0x1,_0x5ed137=_0x3949b1/this['tilesize']/ ig['system']['scale']+0x1,_0x1374e8=_0x4d1084*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x42651f=_0x4fc441*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x4d1084=Math['floor'](_0x4d1084*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x4fc441=Math['floor'](_0x4fc441*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0xad5684=ig['$new']('canvas');
_0xad5684['width']=_0x2156e3;
_0xad5684['height']=_0x3949b1;
_0xad5684['retinaResolutionEnabled']=!0x1;
_0x3949b1=_0xad5684['getContext']('2d');
ig['System']['scaleMode'](_0xad5684,_0x3949b1);
_0x2156e3=ig['system']['context'];
ig['system']['context']=_0x3949b1;
for(_0x3949b1=0x0;
_0x3949b1<_0x283626;
_0x3949b1++)for(var _0x3a8f23=0x0;
_0x3a8f23<_0x5ed137;
_0x3a8f23++)if(_0x3949b1+_0x4d1084<this['width']&&_0x3a8f23+_0x4fc441<this['height']){
var _0xcd48ba=this['data'][_0x3a8f23+_0x4fc441][_0x3949b1+_0x4d1084];
_0xcd48ba&&this['tiles']['drawTile'](_0x3949b1*this['tilesize']-_0x1374e8,_0x3a8f23*this['tilesize']-_0x42651f,_0xcd48ba-0x1,this['tilesize']);

}ig['system']['context']=_0x2156e3;
return _0xad5684;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x23e837=ig['system']['getDrawPos'](this['scroll']['x']),_0x5dbc61=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x4b3952=this['width']*this['tilesize']*ig['system']['scale'],_0x23e837=(_0x23e837%_0x4b3952+_0x4b3952)%_0x4b3952,_0x4b3952=this['height']*this['tilesize']*ig['system']['scale'],_0x5dbc61=(_0x5dbc61%_0x4b3952+_0x4b3952)%_0x4b3952;
var _0x4b3952=Math['max'](Math['floor'](_0x23e837/this['chunkSize']),0x0),_0x282e42=Math['max'](Math['floor'](_0x5dbc61/this['chunkSize']),0x0),_0x41f85f=Math['ceil']((_0x23e837+ig['system']['realWidth'])/this['chunkSize']),_0x22d95b=Math['ceil']((_0x5dbc61+ig['system']['realHeight'])/this['chunkSize']),_0x24568e=this['preRenderedChunks'][0x0]['length'],_0x5d75d=this['preRenderedChunks']['length'];
this['repeat']||(_0x41f85f=Math['min'](_0x41f85f,_0x24568e),_0x22d95b=Math['min'](_0x22d95b,_0x5d75d));
for(var _0x74cdf5=0x0;
_0x282e42<_0x22d95b;
_0x282e42++){
for(var _0x4df4a7=0x0,_0x3d085d=_0x4b3952;
_0x3d085d<_0x41f85f;
_0x3d085d++){
var _0x49ae60=this['preRenderedChunks'][_0x282e42%_0x5d75d][_0x3d085d%_0x24568e],_0x21346d=-_0x23e837+_0x3d085d*this['chunkSize']-_0x4df4a7,_0x4e5d94=-_0x5dbc61+_0x282e42*this['chunkSize']-_0x74cdf5;
ig['system']['context']['drawImage'](_0x49ae60,_0x21346d,_0x4e5d94);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x21346d,_0x4e5d94,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x49ae60['width']<this['chunkSize']&&_0x21346d+_0x49ae60['width']<ig['system']['realWidth']&&(_0x4df4a7+=this['chunkSize']-_0x49ae60['width'],_0x41f85f++);

}this['repeat']&&_0x49ae60['height']<this['chunkSize']&&_0x4e5d94+_0x49ae60['height']<ig['system']['realHeight']&&(_0x74cdf5+=this['chunkSize']-_0x49ae60['height'],_0x22d95b++);

}
},'drawTiled':function(){
for(var _0x289fc8=0x0,_0x1e6f4d=null,_0x33ddeb=(this['scroll']['x']/this['tilesize'])['toInt'](),_0xb03acb=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x4a4785=this['scroll']['x']%this['tilesize'],_0x417b25=this['scroll']['y']%this['tilesize'],_0x2782c8=-_0x4a4785-this['tilesize'],_0x4a4785=ig['system']['width']+this['tilesize']-_0x4a4785,_0x352cfc=ig['system']['height']+this['tilesize']-_0x417b25,_0x2877c0=-0x1,_0x417b25=-_0x417b25-this['tilesize'];
_0x417b25<_0x352cfc;
_0x2877c0++,_0x417b25+=this['tilesize']){
var _0x1c9103=_0x2877c0+_0xb03acb;
if(_0x1c9103>=this['height']||0x0>_0x1c9103){
if(!this['repeat'])continue;
_0x1c9103=(_0x1c9103%this['height']+this['height'])%this['height'];

}for(var _0x52f847=-0x1,_0x10af3e=_0x2782c8;
_0x10af3e<_0x4a4785;
_0x52f847++,_0x10af3e+=this['tilesize']){
_0x289fc8=_0x52f847+_0x33ddeb;
if(_0x289fc8>=this['width']||0x0>_0x289fc8){
if(!this['repeat'])continue;
_0x289fc8=(_0x289fc8%this['width']+this['width'])%this['width'];

}if(_0x289fc8=this['data'][_0x1c9103][_0x289fc8])(_0x1e6f4d=this['anims'][_0x289fc8-0x1])?_0x1e6f4d['draw'](_0x10af3e,_0x417b25):this['tiles']['drawTile'](_0x10af3e,_0x417b25,_0x289fc8-0x1,this['tilesize']);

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

},'loadLevel':function(_0x1963d2){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x4f1553=0x0;
_0x4f1553<_0x1963d2['entities']['length'];
_0x4f1553++){
var _0xe1d7c7=_0x1963d2['entities'][_0x4f1553];
this['spawnEntity'](_0xe1d7c7['type'],_0xe1d7c7['x'],_0xe1d7c7['y'],_0xe1d7c7['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x4f1553=0x0;
_0x4f1553<_0x1963d2['layer']['length'];
_0x4f1553++)if(_0xe1d7c7=_0x1963d2['layer'][_0x4f1553],'collision'==_0xe1d7c7['name'])this['collisionMap']=new ig['CollisionMap'](_0xe1d7c7['tilesize'],_0xe1d7c7['data']);
else{
var _0x5ab7e1=new ig['BackgroundMap'](_0xe1d7c7['tilesize'],_0xe1d7c7['data'],_0xe1d7c7['tilesetName']);
_0x5ab7e1['anims']=this['backgroundAnims'][_0xe1d7c7['tilesetName']]||{

};
_0x5ab7e1['repeat']=_0xe1d7c7['repeat'];
_0x5ab7e1['distance']=_0xe1d7c7['distance'];
_0x5ab7e1['foreground']=!!_0xe1d7c7['foreground'];
_0x5ab7e1['preRender']=!!_0xe1d7c7['preRender'];
_0x5ab7e1['name']=_0xe1d7c7['name'];
this['backgroundMaps']['push'](_0x5ab7e1);

}for(_0x4f1553=0x0;
_0x4f1553<this['entities']['length'];
_0x4f1553++)this['entities'][_0x4f1553]['ready']();

},'loadLevelDeferred':function(_0x266b1e){
this['_levelToLoad']=_0x266b1e;

},'getMapByName':function(_0x2ca3e1){
if('collision'==_0x2ca3e1)return this['collisionMap'];
for(var _0x1119b6=0x0;
_0x1119b6<this['backgroundMaps']['length'];
_0x1119b6++)if(this['backgroundMaps'][_0x1119b6]['name']==_0x2ca3e1)return this['backgroundMaps'][_0x1119b6];
return null;

},'getEntityByName':function(_0x55dc17){
return this['namedEntities'][_0x55dc17];

},'getEntitiesByType':function(_0x10e841){
_0x10e841='string'===typeof _0x10e841?ig['global'][_0x10e841]:_0x10e841;
for(var _0x2125e7=[],_0x29a4c4=0x0;
_0x29a4c4<this['entities']['length'];
_0x29a4c4++){
var _0x2eb76d=this['entities'][_0x29a4c4];
_0x2eb76d instanceof _0x10e841&&!_0x2eb76d['_killed']&&_0x2125e7['push'](_0x2eb76d);

}return _0x2125e7;

},'spawnEntity':function(_0x3f6d89,_0x377907,_0x5c18dc,_0x1aed4a){
var _0x343c8c='string'===typeof _0x3f6d89?ig['global'][_0x3f6d89]:_0x3f6d89;
if(!_0x343c8c)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x3f6d89;
_0x3f6d89=new _0x343c8c(_0x377907,_0x5c18dc,_0x1aed4a||{

});
this['entities']['push'](_0x3f6d89);
_0x3f6d89['name']&&(this['namedEntities'][_0x3f6d89['name']]=_0x3f6d89);
return _0x3f6d89;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x45cef6){
_0x45cef6['name']&&delete this['namedEntities'][_0x45cef6['name']];
_0x45cef6['_killed']=!0x0;
_0x45cef6['type']=ig['Entity']['TYPE']['NONE'];
_0x45cef6['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x45cef6['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x45cef6);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x16c88d=0x0;
_0x16c88d<this['_deferredKill']['length'];
_0x16c88d++)this['_deferredKill'][_0x16c88d]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x16c88d]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x12bca7 in this['backgroundAnims']){
var _0x16c88d=this['backgroundAnims'][_0x12bca7],_0x14ccea;
for(_0x14ccea in _0x16c88d)_0x16c88d[_0x14ccea]['update']();

}
},'updateEntities':function(){
for(var _0x348fda=0x0;
_0x348fda<this['entities']['length'];
_0x348fda++){
var _0xf68b0c=this['entities'][_0x348fda];
_0xf68b0c['_killed']||_0xf68b0c['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x4f8f03;
for(_0x4f8f03=0x0;
_0x4f8f03<this['backgroundMaps']['length'];
_0x4f8f03++){
var _0x553d00=this['backgroundMaps'][_0x4f8f03];
if(_0x553d00['foreground'])break;
_0x553d00['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x553d00['draw']();

}this['drawEntities']();
for(_0x4f8f03;
_0x4f8f03<this['backgroundMaps']['length'];
_0x4f8f03++)_0x553d00=this['backgroundMaps'][_0x4f8f03],_0x553d00['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x553d00['draw']();

},'drawEntities':function(){
for(var _0x229a84=0x0;
_0x229a84<this['entities']['length'];
_0x229a84++)this['entities'][_0x229a84]['draw']();

},'checkEntities':function(){
for(var _0x28272c={

},_0x56d81a=0x0;
_0x56d81a<this['entities']['length'];
_0x56d81a++){
var _0x433529=this['entities'][_0x56d81a];
if(!(_0x433529['type']==ig['Entity']['TYPE']['NONE']&&_0x433529['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x433529['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x30e33c={

},_0x5cd046=Math['floor'](_0x433529['pos']['y']/this['cellSize']),_0x4ba8d5=Math['floor']((_0x433529['pos']['x']+_0x433529['size']['x'])/this['cellSize'])+0x1,_0x56dcc1=Math['floor']((_0x433529['pos']['y']+_0x433529['size']['y'])/this['cellSize'])+0x1,_0x3e69a3=Math['floor'](_0x433529['pos']['x']/this['cellSize']);
_0x3e69a3<_0x4ba8d5;
_0x3e69a3++)for(var _0xb1ac18=_0x5cd046;
_0xb1ac18<_0x56dcc1;
_0xb1ac18++)if(_0x28272c[_0x3e69a3])if(_0x28272c[_0x3e69a3][_0xb1ac18]){
for(var _0x3af74d=_0x28272c[_0x3e69a3][_0xb1ac18],_0x497877=0x0;
_0x497877<_0x3af74d['length'];
_0x497877++)_0x433529['touches'](_0x3af74d[_0x497877])&&!_0x30e33c[_0x3af74d[_0x497877]['id']]&&(_0x30e33c[_0x3af74d[_0x497877]['id']]=!0x0,ig['Entity']['checkPair'](_0x433529,_0x3af74d[_0x497877]));
_0x3af74d['push'](_0x433529);

}else _0x28272c[_0x3e69a3][_0xb1ac18]=[_0x433529];
else _0x28272c[_0x3e69a3]={

},_0x28272c[_0x3e69a3][_0xb1ac18]=[_0x433529];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x2ed87f,_0x5bb8da){
return _0x2ed87f['zIndex']-_0x5bb8da['zIndex'];

},'POS_X':function(_0x4c4114,_0x1d452f){
return _0x4c4114['pos']['x']+_0x4c4114['size']['x']-(_0x1d452f['pos']['x']+_0x1d452f['size']['x']);

},'POS_Y':function(_0x626f72,_0x3954){
return _0x626f72['pos']['y']+_0x626f72['size']['y']-(_0x3954['pos']['y']+_0x3954['size']['y']);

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
'CRISP':function(_0x4ea363,_0x11991a){
_0x11991a['imageSmoothingEnabled']=_0x11991a['msImageSmoothingEnabled']=_0x11991a['mozImageSmoothingEnabled']=_0x11991a['oImageSmoothingEnabled']=!0x1;
_0x4ea363['style']['imageRendering']='-moz-crisp-edges';
_0x4ea363['style']['imageRendering']='-o-crisp-edges';
_0x4ea363['style']['imageRendering']='-webkit-optimize-contrast';
_0x4ea363['style']['imageRendering']='crisp-edges';
_0x4ea363['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x215dca,_0x3670de){
_0x3670de['imageSmoothingEnabled']=_0x3670de['msImageSmoothingEnabled']=_0x3670de['mozImageSmoothingEnabled']=_0x3670de['oImageSmoothingEnabled']=!0x0;
_0x215dca['style']['imageRendering']='';
_0x215dca['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x25d739=!0x1;
try{
_0x25d739=window['self']!==window['top'],!0x1===_0x25d739&&(_0x25d739=0x0<window['frames']['length']);

}catch(_0x3ccd65){
_0x25d739=!0x0;

}ig['Input']['inject']({
'keydown':function(_0xaf7964){
var _0x25edbd=_0xaf7964['target']['tagName'];
if(!('INPUT'==_0x25edbd||'TEXTAREA'==_0x25edbd))if(_0x25edbd='keydown'==_0xaf7964['type']?_0xaf7964['keyCode']:0x2==_0xaf7964['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x25d739&&0x0>_0x25edbd&&window['focus'](),('touchstart'==_0xaf7964['type']||'mousedown'==_0xaf7964['type'])&&this['mousemove'](_0xaf7964),_0x25edbd=this['bindings'][_0x25edbd])this['actions'][_0x25edbd]=!0x0,this['locks'][_0x25edbd]||(this['presses'][_0x25edbd]=!0x0,this['locks'][_0x25edbd]=!0x0),_0xaf7964['stopPropagation'](),_0xaf7964['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x5cace5){
var _0x27a7e5=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x587f59={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x587f59=ig['system']['canvas']['getBoundingClientRect']());
_0x5cace5=_0x5cace5['touches']?_0x5cace5['touches'][0x0]:_0x5cace5;
this['mouse']['x']=(_0x5cace5['clientX']-_0x587f59['left'])/_0x27a7e5;
this['mouse']['y']=(_0x5cace5['clientY']-_0x587f59['top'])/_0x27a7e5;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1a2b99){

}
},'keyup':function(_0x52537b){
var _0xb6a969=_0x52537b['target']['tagName'];
if(!('INPUT'==_0xb6a969||'TEXTAREA'==_0xb6a969))if(_0xb6a969=this['bindings']['keyup'==_0x52537b['type']?_0x52537b['keyCode']:0x2==_0x52537b['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0xb6a969]=!0x0;
_0x52537b['stopPropagation']();
_0x52537b['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x419c8b){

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
},{
'name':'built-titling-bd','source':'media/fonts/built-titling-bd'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x4bde74=document['createElement']('style');
_0x4bde74['type']='text/css';
for(var _0xc0c2b2='',_0x254a27=0x0;
_0x254a27<this['fonts']['length'];
_0x254a27++)var _0x2db1ee=this['fonts'][_0x254a27],_0xc0c2b2=_0xc0c2b2+('@font-face\x20{
font-family:\x20\x27'+_0x2db1ee['name']+'\x27;
src:\x20url(\x27'+_0x2db1ee['source']+'.eot\x27);
src:\x20url(\x27'+_0x2db1ee['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x2db1ee['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x2db1ee['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x2db1ee['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x2db1ee['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x4bde74['appendChild'](document['createTextNode'](_0xc0c2b2));
document['head']['appendChild'](_0x4bde74);

}
},'isValid':function(){
for(var _0x5ae22b=0x0;
_0x5ae22b<this['fonts']['length'];
_0x5ae22b++)if(!this['_isValidName'](this['fonts'][_0x5ae22b]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x4ed554){
return-0x1==_0x4ed554['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x11c743,_0xda6275){
this['onload']=_0x11c743;
this['onerror']=_0xda6275;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x1bceed=[],_0x5f5151=0x0;
_0x5f5151<this['fontInfo']['fonts']['length'];
_0x5f5151++){
var _0x51c7e9=new FontFaceObserver(this['fontInfo']['fonts'][_0x5f5151]['name']);
_0x1bceed['push'](_0x51c7e9['load']());

}Promise['all'](_0x1bceed)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x382d54,_0x5bd2ba,_0xb6a2ad,_0x270b34){
if(this['JQUERYAVAILABLE'])_0x382d54['on'](_0x5bd2ba,_0xb6a2ad);
else _0x382d54['addEventListener'](_0x5bd2ba,_0xb6a2ad,_0x270b34);

},'create':function(_0x2c2a94){
return this['JQUERYAVAILABLE']?$('<'+_0x2c2a94+'>'):ig['$new'](_0x2c2a94);

},'getElementByClass':function(_0x491488){
return this['JQUERYAVAILABLE']?$('.'+_0x491488):document['getElementsByClassName'](_0x491488);

},'getElementById':function(_0x2023b4){
return this['JQUERYAVAILABLE']?0x0<$(_0x2023b4)['length']?$(_0x2023b4):null:ig['$'](_0x2023b4);

},'appendChild':function(_0x165b7a,_0x5ee73e){
this['JQUERYAVAILABLE']?_0x165b7a['append'](_0x5ee73e):_0x165b7a['appendChild'](_0x5ee73e);

},'appendToBody':function(_0x51542f){
this['JQUERYAVAILABLE']?$('body')['append'](_0x51542f):document['body']['appendChild'](_0x51542f);

},'resize':function(_0x2b8e3e,_0xc39dd2,_0x161e60){
if(this['JQUERYAVAILABLE'])_0x2b8e3e['width'](_0xc39dd2['toFixed'](0x2)),_0x2b8e3e['height'](_0x161e60['toFixed'](0x2));
else{
var _0x3e53de=_0x2b8e3e['style']['visibility'];
_0xc39dd2='width:'+_0xc39dd2['toFixed'](0x2)+'px;
\x20height:'+_0x161e60['toFixed'](0x2)+'px;
';
this['attr'](_0x2b8e3e,'style',_0xc39dd2);
_0x2b8e3e['style']['visibility']=_0x3e53de;

}
},'resizeOffsetLeft':function(_0x5b70a4,_0xbf3115,_0x23b607,_0x2cd08e){
if(this['JQUERYAVAILABLE'])_0x5b70a4['width'](_0xbf3115['toFixed'](0x2)),_0x5b70a4['height'](_0x23b607['toFixed'](0x2)),_0x5b70a4['css']('left',_0x2cd08e);
else{
var _0x14ab5b=_0x5b70a4['style']['visibility'];
_0xbf3115='width:'+_0xbf3115['toFixed'](0x2)+'px;
\x20height:'+_0x23b607['toFixed'](0x2)+'px;
\x20left:\x20'+_0x2cd08e['toFixed'](0x2)+'px;
';
this['attr'](_0x5b70a4,'style',_0xbf3115);
_0x5b70a4['style']['visibility']=_0x14ab5b;

}
},'resizeOffset':function(_0x30e150,_0x1e9fbb,_0x2ec9b9,_0x27c926,_0x3b1b30){
if(this['JQUERYAVAILABLE'])_0x30e150['width'](_0x1e9fbb['toFixed'](0x2)),_0x30e150['height'](_0x2ec9b9['toFixed'](0x2)),_0x30e150['css']('left',_0x27c926),_0x30e150['css']('top',_0x3b1b30);
else{
var _0x5843ca=_0x30e150['style']['visibility'];
_0x1e9fbb='width:'+_0x1e9fbb['toFixed'](0x2)+'px;
\x20height:'+_0x2ec9b9['toFixed'](0x2)+'px;
\x20left:\x20'+_0x27c926['toFixed'](0x2)+'px;
\x20top:\x20'+_0x3b1b30['toFixed'](0x2)+'px;
';
this['attr'](_0x30e150,'style',_0x1e9fbb);
_0x30e150['style']['visibility']=_0x5843ca;

}
},'css':function(_0x3cef21,_0x35ba78){
if(this['JQUERYAVAILABLE'])_0x3cef21['css'](_0x35ba78);
else{
var _0x1e5010='',_0x27da80;
for(_0x27da80 in _0x35ba78)_0x1e5010+=_0x27da80+':'+_0x35ba78[_0x27da80]+';
';
this['attr'](_0x3cef21,'style',_0x1e5010);

}
},'getOffsets':function(_0x24ad87){
return this['JQUERYAVAILABLE']?(_0x24ad87=_0x24ad87['offset'](),{
'left':_0x24ad87['left'],'top':_0x24ad87['top']
}):{
'left':_0x24ad87['offsetLeft'],'top':_0x24ad87['offsetTop']
};

},'attr':function(_0x3a4208,_0x262d10,_0x31307a){
if('undefined'===typeof _0x31307a)return this['JQUERYAVAILABLE']?_0x3a4208['attr'](_0x262d10):_0x3a4208['getAttribute'](_0x262d10);
this['JQUERYAVAILABLE']?_0x3a4208['attr'](_0x262d10,_0x31307a):_0x3a4208['setAttribute'](_0x262d10,_0x31307a);

},'show':function(_0x3fb285){
_0x3fb285&&'undefined'!==typeof _0x3fb285&&(this['JQUERYAVAILABLE']?(_0x3fb285['show'](),_0x3fb285['css']('visibility','visible')):_0x3fb285&&(_0x3fb285['style']?_0x3fb285['style']['visibility']='visible':_0x3fb285[0x0]&&(_0x3fb285[0x0]['style']['visibility']='visible')));

},'hide':function(_0x23f3e1){
_0x23f3e1&&'undefined'!==typeof _0x23f3e1&&(this['JQUERYAVAILABLE']?(_0x23f3e1['hide'](),_0x23f3e1['css']('visibility','hidden')):_0x23f3e1&&(_0x23f3e1['style']?_0x23f3e1['style']['visibility']='hidden':_0x23f3e1[0x0]&&(_0x23f3e1[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x2c5a0b){
for(var _0x3241b8=window['location']['search']['substring'](0x1)['split']('&'),_0x3c9a74=0x0;
_0x3c9a74<_0x3241b8['length'];
_0x3c9a74++){
var _0x4901f3=_0x3241b8[_0x3c9a74]['split']('=');
if(decodeURIComponent(_0x4901f3[0x0])==_0x2c5a0b)return decodeURIComponent(_0x4901f3[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x98528=this['getQueryVariable']('device');
if(_0x98528)switch(_0x98528){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0xe2f5f0=this['getQueryVariable']('force-rotate');
if(_0xe2f5f0)switch(_0xe2f5f0){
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
Vector2=function(_0x6bd8cc,_0x32b65){
this['x']=_0x6bd8cc||0x0;
this['y']=_0x32b65||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x46f692){
typeof _0x46f692===this['valType']&&(this['y']=_0x46f692);
return this['y'];

},'col':function(_0x260e6c){
typeof _0x260e6c===this['valType']&&(this['x']=_0x260e6c);
return this['x'];

},'add':function(_0x3d8ac3){
_0x3d8ac3 instanceof Vector2?(this['x']+=_0x3d8ac3['x'],this['y']+=_0x3d8ac3['y']):(this['x']+=_0x3d8ac3,this['y']+=_0x3d8ac3);
return this;

},'sub':function(_0x290220){
_0x290220 instanceof Vector2?(this['x']-=_0x290220['x'],this['y']-=_0x290220['y']):(this['x']-=_0x290220,this['y']-=_0x290220);
return this;

},'mul':function(_0x366c75){
_0x366c75 instanceof Vector2?(this['x']*=_0x366c75['x'],this['y']*=_0x366c75['y']):(this['x']*=_0x366c75,this['y']*=_0x366c75);
return this;

},'div':function(_0x1342c5){
_0x1342c5 instanceof Vector2?(0x0!=_0x1342c5['x']&&(this['x']/=_0x1342c5['x']),0x0!=_0x1342c5['y']&&(this['y']/=_0x1342c5['y'])):0x0!=_0x1342c5&&(this['x']/=_0x1342c5,this['y']/=_0x1342c5);
return this;

},'equals':function(_0x3e6be7){
return this['x']==_0x3e6be7['x']&&this['y']==_0x3e6be7['y'];

},'dot':function(_0x683ead){
return this['x']*_0x683ead['x']+this['y']*_0x683ead['y'];

},'cross':function(_0x2d60ff){
return this['x']*_0x2d60ff['y']-this['y']*_0x2d60ff['x'];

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

},'angleTo':function(_0x4d409c){
return Math['acos'](this['dot'](_0x4d409c)/(this['length']()*_0x4d409c['length']()));

},'toArray':function(_0x3447e9){
return[this['x'],this['y']]['slice'](0x0,_0x3447e9||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x1da932,_0x113ce0){
this['x']=_0x1da932;
this['y']=_0x113ce0;
return this;

},'unit':function(){
var _0x1b0928=this['length']();
if(0x0<_0x1b0928)return new Vector2(this['x']/_0x1b0928,this['y']/_0x1b0928);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x169a71=this['x'];
this['x']=-this['y'];
this['y']=_0x169a71;
return this;

},'turnLeft':function(){
var _0x192852=this['x'];
this['x']=this['y'];
this['y']=-_0x192852;
return this;

},'rotate':function(_0x32915b){
var _0x196faa=this['clone']();
this['x']=_0x196faa['x']*Math['cos'](_0x32915b)-_0x196faa['y']*Math['sin'](_0x32915b);
this['y']=_0x196faa['x']*Math['sin'](_0x32915b)+_0x196faa['y']*Math['cos'](_0x32915b);
return this;

}
};
Vector2['negative']=function(_0x7a60c2){
return new Vector2(-_0x7a60c2['x'],-_0x7a60c2['y']);

};
Vector2['add']=function(_0x5a4f8f,_0x51d117){
return _0x51d117 instanceof Vector2?new Vector2(_0x5a4f8f['x']+_0x51d117['x'],_0x5a4f8f['y']+_0x51d117['y']):new Vector2(_0x5a4f8f['x']+v,_0x5a4f8f['y']+v);

};
Vector2['subtract']=function(_0x2b758b,_0x140f10){
return _0x140f10 instanceof Vector2?new Vector2(_0x2b758b['x']-_0x140f10['x'],_0x2b758b['y']-_0x140f10['y']):new Vector2(_0x2b758b['x']-v,_0x2b758b['y']-v);

};
Vector2['multiply']=function(_0x47fb49,_0xff87db){
return _0xff87db instanceof Vector2?new Vector2(_0x47fb49['x']*_0xff87db['x'],_0x47fb49['y']*_0xff87db['y']):new Vector2(_0x47fb49['x']*v,_0x47fb49['y']*v);

};
Vector2['divide']=function(_0x4a9ad5,_0x32ab1f){
return _0x32ab1f instanceof Vector2?new Vector2(_0x4a9ad5['x']/_0x32ab1f['x'],_0x4a9ad5['y']/_0x32ab1f['y']):new Vector2(_0x4a9ad5['x']/v,_0x4a9ad5['y']/v);

};
Vector2['equals']=function(_0x3b7b10,_0x2b42f6){
return _0x3b7b10['x']==_0x2b42f6['x']&&_0x3b7b10['y']==_0x2b42f6['y'];

};
Vector2['dot']=function(_0xe97bd9,_0x42d621){
return _0xe97bd9['x']*_0x42d621['x']+_0xe97bd9['y']*_0x42d621['y'];

};
Vector2['cross']=function(_0x5296de,_0x58ae46){
return _0x5296de['x']*_0x58ae46['y']-_0x5296de['y']*_0x58ae46['x'];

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
},'init':function(_0x39611c){
this['domHandler']=_0x39611c;
if('undefined'===typeof _0x39611c)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x5cbacf=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x5cbacf['x'],this['mobile']['actualSize']['y']/_0x5cbacf['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x1c841a=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x1c841a=_0x1c841a['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x5cbacf['x']*_0x1c841a;
this['mobile']['actualSize']['y']=_0x5cbacf['y']*_0x1c841a;
this['scaleRatioMultiplier']['x']=_0x1c841a;
this['scaleRatioMultiplier']['y']=_0x1c841a;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x5cbacf=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x5cbacf['x'],this['desktop']['actualSize']['y']/_0x5cbacf['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x1c841a=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x1c841a=_0x1c841a['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x5cbacf['x']*_0x1c841a,this['desktop']['actualSize']['y']=_0x5cbacf['y']*_0x1c841a,this['scaleRatioMultiplier']['x']=_0x1c841a,this['scaleRatioMultiplier']['y']=_0x1c841a);

},'resizeLayers':function(){
for(var _0x1a3932=0x0;
_0x1a3932<this['coreDivsToResize']['length'];
_0x1a3932++){
var _0xb253b1=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x1a3932]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x14a02d=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x25ee90=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x14a02d&&(_0x14a02d=0x0);
0x0>_0x25ee90&&(_0x25ee90=0x0);
ig['domHandler']['resizeOffset'](_0xb253b1,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x14a02d,_0x25ee90);
var _0x329f26=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0xb253b1,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x329f26=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x14a02d=Math['min'](_0x329f26['x'],_0x329f26['y']),_0x329f26=this['mobile']['actualResolution']['y']*_0x14a02d,_0x2b323a=this['mobile']['actualResolution']['x']*_0x14a02d,_0x14a02d=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x329f26/0x2),_0x25ee90=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x2b323a/0x2);
0x0>_0x14a02d&&(_0x14a02d=0x0);
0x0>_0x25ee90&&(_0x25ee90=0x0);
ig['domHandler']['resizeOffset'](_0xb253b1,Math['floor'](_0x329f26),Math['floor'](_0x2b323a),_0x14a02d,_0x25ee90);

}
}else ig['domHandler']['resize'](_0xb253b1,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0xb253b1,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x14a02d=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x25ee90=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x14a02d&&(_0x14a02d=0x0),0x0>_0x25ee90&&(_0x25ee90=0x0),ig['domHandler']['resizeOffset'](_0xb253b1,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x14a02d,_0x25ee90));

}for(var _0x12ff07 in this['adsToResize'])_0x1a3932=ig['domHandler']['getElementById']('#'+_0x12ff07),_0xb253b1=ig['domHandler']['getElementById']('#'+_0x12ff07+'-Box'),_0x329f26=(window['innerWidth']-this['adsToResize'][_0x12ff07]['box-width'])/0x2+'px',_0x14a02d=(window['innerHeight']-this['adsToResize'][_0x12ff07]['box-height'])/0x2+'px',_0x1a3932&&ig['domHandler']['css'](_0x1a3932,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0xb253b1&&ig['domHandler']['css'](_0xb253b1,{
'left':_0x329f26,'top':_0x14a02d
});
_0x1a3932=ig['domHandler']['getElementById']('#canvas');
_0xb253b1=ig['domHandler']['getOffsets'](_0x1a3932);
_0x1a3932=_0xb253b1['left'];
_0xb253b1=_0xb253b1['top'];
_0x329f26=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x12ff07 in this['dynamicClickableEntityDivs']){
_0x14a02d=ig['domHandler']['getElementById']('#'+_0x12ff07);
if(ig['ua']['mobile']){
var _0x2b323a=this['dynamicClickableEntityDivs'][_0x12ff07]['entity_pos_x'],_0x5d8958=this['dynamicClickableEntityDivs'][_0x12ff07]['entity_pos_y'],_0x7d47f0=this['dynamicClickableEntityDivs'][_0x12ff07]['width'],_0x25ee90=this['dynamicClickableEntityDivs'][_0x12ff07]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x2b323a=Math['floor'](_0x1a3932+_0x2b323a*this['scaleRatioMultiplier']['x'])+'px',_0x5d8958=Math['floor'](_0xb253b1+_0x5d8958*this['scaleRatioMultiplier']['y'])+'px',_0x7d47f0=Math['floor'](_0x7d47f0*this['scaleRatioMultiplier']['x'])+'px',_0x25ee90=Math['floor'](_0x25ee90*this['scaleRatioMultiplier']['y'])+'px'):(_0x2b323a=Math['floor'](_0x2b323a*this['sizeRatio']['x'])+'px',_0x5d8958=Math['floor'](_0x5d8958*this['sizeRatio']['y'])+'px',_0x7d47f0=Math['floor'](_0x7d47f0*this['sizeRatio']['x'])+'px',_0x25ee90=Math['floor'](_0x25ee90*this['sizeRatio']['y'])+'px');

}else _0x2b323a=this['dynamicClickableEntityDivs'][_0x12ff07]['entity_pos_x'],_0x5d8958=this['dynamicClickableEntityDivs'][_0x12ff07]['entity_pos_y'],_0x7d47f0=this['dynamicClickableEntityDivs'][_0x12ff07]['width'],_0x25ee90=this['dynamicClickableEntityDivs'][_0x12ff07]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x2b323a=Math['floor'](_0x2b323a*this['sizeRatio']['x'])+'px',_0x5d8958=Math['floor'](_0x5d8958*this['sizeRatio']['y'])+'px',_0x7d47f0=Math['floor'](_0x7d47f0*this['sizeRatio']['x'])+'px',_0x25ee90=Math['floor'](_0x25ee90*this['sizeRatio']['y'])+'px'):(_0x2b323a=Math['floor'](_0x1a3932+_0x2b323a*this['scaleRatioMultiplier']['x'])+'px',_0x5d8958=Math['floor'](_0xb253b1+_0x5d8958*this['scaleRatioMultiplier']['y'])+'px',_0x7d47f0=Math['floor'](_0x7d47f0*this['scaleRatioMultiplier']['x'])+'px',_0x25ee90=Math['floor'](_0x25ee90*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x14a02d,{
'float':'left','position':'absolute','left':_0x2b323a,'top':_0x5d8958,'width':_0x7d47f0,'height':_0x25ee90,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x12ff07]['font-size']&&ig['domHandler']['css'](_0x14a02d,{
'font-size':this['dynamicClickableEntityDivs'][_0x12ff07]['font-size']*_0x329f26+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x11a5ab=!0x1,_0x11a5ab=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x37258b=this['domHandler']['getElementById']('#orientate'),_0x1632b5=this['domHandler']['getElementById']('#game');
_0x11a5ab?(this['domHandler']['show'](_0x37258b),this['domHandler']['hide'](_0x1632b5),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x1632b5),this['domHandler']['hide'](_0x37258b),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x1b1d8f in this['adsToResize']){
var _0x265f63=ig['domHandler']['getElementById']('#'+_0x1b1d8f),_0x557e6d=ig['domHandler']['getElementById']('#'+_0x1b1d8f+'-Box'),_0x19a199=(window['innerWidth']-this['adsToResize'][_0x1b1d8f]['box-width'])/0x2+'px',_0xdf7f86=(window['innerHeight']-this['adsToResize'][_0x1b1d8f]['box-height'])/0x2+'px';
_0x265f63&&ig['domHandler']['css'](_0x265f63,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x557e6d&&ig['domHandler']['css'](_0x557e6d,{
'left':_0x19a199,'top':_0xdf7f86
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x3e498f){
_0x3e498f['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x5f17c1){
_0x5f17c1['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x21fa61){
_0x21fa61['preventDefault']();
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
document['ontouchmove']=function(_0x4743cb){
window['scrollTo'](0x0,0x1);
_0x4743cb['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x54836e=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x19e640='ontouchstart'in document['documentElement'];
if(_0x54836e&&_0x19e640){
var _0x5ae8c6=_0x54836e=!0x1,_0x57f789=0x0,_0x23f908=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x54836e=!0x0);

}catch(_0x31dd01){

}try{
if(_0x54836e)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x16d4ef){

}_0x54836e=document['head']||document['body'];
_0x19e640=document['createElement']('style');
_0x19e640['type']='text/css';
_0x19e640['styleSheet']?_0x19e640['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x19e640['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x54836e['appendChild'](_0x19e640);
try{
addEventListener('test',null,{
get 'passive'(){
_0x5ae8c6=!0x0;

}
});

}catch(_0x245484){

}document['addEventListener']('touchstart',function(_0x388726){
0x1===_0x388726['touches']['length']&&(_0x57f789=_0x388726['touches'][0x0]['clientY'],_0x23f908=0x0===window['pageYOffset']);

},!!_0x5ae8c6&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x5b4266){
var _0x2f8308;
if(_0x2f8308=_0x23f908){
_0x23f908=!0x1;
_0x2f8308=_0x5b4266['touches'][0x0]['clientY'];
var _0x409c9c=_0x2f8308-_0x57f789;
_0x2f8308=(_0x57f789=_0x2f8308,0x0<_0x409c9c);

}if(_0x2f8308)return _0x5b4266['preventDefault']();

},!!_0x5ae8c6&&{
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
},'run':function(_0x148efa,_0x5a7bce){
if(this['apiAvailable'][_0x148efa])this['apiAvailable'][_0x148efa](_0x5a7bce);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x1efbb9){
this['debug']&&console['log']('play\x20sound\x20',_0x1efbb9);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x57a8d1){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x57a8d1?this['stayMuteFlag']=!0x0:_0x57a8d1&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x429983){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x429983?this['stayMuteFlag']=!0x1:_0x429983&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0xbeac7c,_0x29cdd2){
this['parent'](_0xbeac7c,_0x29cdd2);
for(var _0x366a1a in _0xbeac7c)this['soundList'][_0x366a1a]=_0x366a1a,ig['music']['add'](_0xbeac7c[_0x366a1a]['path']+'.*',_0x366a1a);
_0x29cdd2&&_0x29cdd2['loop']&&(ig['music']['loop']=_0x29cdd2['loop']);

},'play':function(_0x26a0d3){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x26a0d3?ig['music']['play'](_0x26a0d3):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x2b89e7){
console['log']('impactmusic:',_0x2b89e7);
ig['music']['volume']=0x0>_0x2b89e7?0x0:isNaN(_0x2b89e7)?0x1:0x1<_0x2b89e7?0x1:_0x2b89e7;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x4c7971){
this['parent'](_0x4c7971);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x5d19a2){
this['parent'](_0x5d19a2);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x17b527,_0x1dc740){
this['parent'](_0x17b527,_0x1dc740);
for(var _0x2d7662 in _0x17b527){
var _0x15cb19=new ig['Sound'](_0x17b527[_0x2d7662]['path']+'.*');
this['soundList'][_0x2d7662]=_0x15cb19;

}
},'play':function(_0x1a2f22){
this['stayMuteFlag']||('object'===typeof _0x1a2f22?(console['log'](_0x1a2f22+'\x20exists'),_0x1a2f22['play']()):'string'===typeof _0x1a2f22&&this['soundList'][_0x1a2f22]['play']());

},'stop':function(_0x3e6b17){
this['parent'](_0x3e6b17);
_0x3e6b17['stop']();

},'volume':function(_0x127666){
ig['soundManager']['volume']=0x0>_0x127666?0x0:isNaN(_0x127666)?0x1:0x1<_0x127666?0x1:_0x127666;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x2296c9){
this['parent'](_0x2296c9);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x6b919f){
this['parent'](_0x6b919f);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0xf0284a,_0x6bba78){
this['parent'](_0xf0284a,_0x6bba78);
for(var _0x3e6e02 in _0xf0284a){
var _0x1b589c=_0xf0284a[_0x3e6e02]['path'],_0x1b589c=new Howl({
'src':[_0x1b589c+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1b589c+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x3e6e02]=_0x1b589c;

}
},'play':function(_0x3ea12f){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x3ea12f?_0x3ea12f['play']():'string'===typeof _0x3ea12f&&this['soundList'][_0x3ea12f]['play']());

},'stop':function(_0x5abac6){
this['parent'](_0x5abac6);
'object'===typeof _0x5abac6?_0x5abac6['stop']():'string'===typeof _0x5abac6&&this['soundList'][_0x5abac6]['stop']();

},'volume':function(_0x2550f8){
for(var _0x4e98d5 in this['soundList']){
if(0x0>_0x2550f8){
this['soundList'][_0x4e98d5]['volume'](0x0);
break;

}isNaN(_0x2550f8)?this['soundList'][_0x4e98d5]['volume'](0x1):0x1<_0x2550f8?this['soundList'][_0x4e98d5]['volume'](0x1):this['soundList'][_0x4e98d5]['volume'](_0x2550f8);

}
},'getVolume':function(){
for(var _0x3ce3f9 in this['soundList'])return this['soundList'][_0x3ce3f9]['volume']();

},'mute':function(_0x560e47){
this['parent'](_0x560e47);
Howler['mute'](!0x0);

},'unmute':function(_0x168ecd){
this['parent'](_0x168ecd);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x861c50,_0x218edb){
this['parent'](_0x861c50,_0x218edb);
for(var _0x26f283 in _0x861c50){
var _0x378230=_0x861c50[_0x26f283]['path'],_0x378230=new Howl({
'src':[_0x378230+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x378230+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x26f283]=_0x378230;

}
},'play':function(_0x3ddd3a){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x3ddd3a)this['bgmPlaying']=!0x0,_0x3ddd3a['play']();
else if('string'===typeof _0x3ddd3a)this['bgmPlaying']=!0x0,this['soundList'][_0x3ddd3a]['play']();
else for(var _0x4e2a5c in this['soundList']){
this['soundList'][_0x4e2a5c]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0xfdc6b4){
this['parent'](_0xfdc6b4);
if(this['bgmPlaying']){
for(var _0x2f135e in this['soundList'])this['soundList'][_0x2f135e]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x5c4807){
console['log']('howler',_0x5c4807);
for(var _0x1d5682 in this['soundList']){
if(0x0>_0x5c4807){
this['soundList'][_0x1d5682]['volume'](0x0);
break;

}isNaN(_0x5c4807)?this['soundList'][_0x1d5682]['volume'](0x1):0x1<_0x5c4807?this['soundList'][_0x1d5682]['volume'](0x1):this['soundList'][_0x1d5682]['volume'](_0x5c4807);

}
},'getVolume':function(){
for(var _0x4ba29 in this['soundList'])return this['soundList'][_0x4ba29]['volume']();

},'mute':function(_0x37d764){
this['parent'](_0x37d764);
Howler['mute'](!0x0);

},'unmute':function(_0x5e4d7d){
this['parent'](_0x5e4d7d);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x2a5e88,_0x1f3f7f){
this['parent'](_0x2a5e88,_0x1f3f7f);
for(var _0x457303 in _0x2a5e88){
this['soundList'][_0x457303]=_0x457303;
var _0x1e9201=_0x2a5e88[_0x457303]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x1e9201+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1e9201+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x2a5e88[_0x457303]['startMp3'],'end':_0x2a5e88[_0x457303]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0xaa3715){
console['log']('jukebox:',_0xaa3715);
0x0>=_0xaa3715?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0xaa3715)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0xaa3715?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0xaa3715);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x2d7ef6){
this['parent'](_0x2d7ef6);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x214a06){
this['parent'](_0x214a06);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x1924a8){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x3fbe77){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x2edf85){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x1924a8));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x1924a8,this['initWebAudio'](_0x1924a8));

},'initWebAudio':function(_0x4364e5){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x215632='start',_0x10b5e5='stop',_0xfe8df8=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0xfe8df8['start']&&(_0x215632='noteOn');
this['webaudio']['compatibility']['start']=_0x215632;
'function'!==typeof _0xfe8df8['stop']&&(_0x10b5e5='noteOff');
this['webaudio']['compatibility']['stop']=_0x10b5e5;
for(var _0x3783c7 in _0x4364e5){
this['soundList'][_0x3783c7]=_0x3783c7;
var _0x10b5e5=_0x4364e5[_0x3783c7]['path'],_0x215632=_0x10b5e5+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x317f95=_0x10b5e5+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x317f95=_0x215632):(_0x10b5e5=navigator['userAgent']['toLowerCase'](),-0x1!=_0x10b5e5['indexOf']('safari')&&-0x1>=_0x10b5e5['indexOf']('chrome')&&(_0x317f95=_0x215632),_0x10b5e5['indexOf']('win64')&&(_0x317f95=_0x215632));
var _0x3623ee=new XMLHttpRequest();
_0x3623ee['open']('GET',_0x317f95,!0x0);
_0x3623ee['responseType']='arraybuffer';
_0x3623ee['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x3623ee['response'],function(_0x53fc74){
this['webaudio']['buffer']=_0x53fc74;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x317f95+'\x22.');

});

}['bind'](this);
_0x3623ee['send']();
if(0x4==_0x3623ee['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x5ad41a){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x4364e5));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x522fb2=function(){
var _0x381763=webaudio['context'],_0x4936a3=_0x381763['createBuffer'](0x1,0x1,0x5622),_0xd0bbed=_0x381763['createBufferSource']();
_0xd0bbed['buffer']=_0x4936a3;
_0xd0bbed['connect'](_0x381763['destination']);
'undefined'===typeof _0xd0bbed['start']?_0xd0bbed['noteOn'](0x0):_0xd0bbed['start'](0x0);
setTimeout(function(){
(_0xd0bbed['playbackState']===_0xd0bbed['PLAYING_STATE']||_0xd0bbed['playbackState']===_0xd0bbed['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x522fb2,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x522fb2,!0x1);

}
},'initHTML5Audio':function(_0x2c964e){
if(this['useHTML5Audio']&&this['audio']){
var _0x44895f=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x44895f['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x44895f['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x44895f['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x44895f['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x44895f['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x44895f['canPlayType']('audio/x-m4a;
')||_0x44895f['canPlayType']('audio/m4a;
')||_0x44895f['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x44895f['canPlayType']('audio/x-mp4;
')||_0x44895f['canPlayType']('audio/mp4;
')||_0x44895f['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x44895f['canPlayType']('audio/webm;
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
for(var _0x1fe433 in _0x2c964e){
this['soundList'][_0x1fe433]=_0x1fe433;
var _0xd7432=_0x2c964e[_0x1fe433]['path'],_0x44895f=_0xd7432+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xd7432=_0xd7432+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x508143=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x508143=_0x44895f:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x508143=_0xd7432);
if(_0x508143){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x508143=_0xd7432):(_0x2c964e=navigator['userAgent']['toLowerCase'](),-0x1!=_0x2c964e['indexOf']('safari')&&-0x1>=_0x2c964e['indexOf']('chrome')&&(_0x508143=_0xd7432));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x508143;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x508143;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x37aa1d=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x37aa1d,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x37aa1d,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x46efc3,_0x48e553){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x48e553&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x1926f3='start',_0x55d45e='stop',_0x184bf5=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x184bf5['start']&&(_0x1926f3='noteOn');
this['webaudio']['compatibility']['start']=_0x1926f3;
'function'!==typeof _0x184bf5['stop']&&(_0x55d45e='noteOff');
this['webaudio']['compatibility']['stop']=_0x55d45e;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x4e83ee){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x46efc3||isNaN(_0x46efc3))_0x46efc3=0x0,this['pausedTime']&&(_0x46efc3=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x46efc3,this['webaudio']['buffer']['duration']-_0x46efc3),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x46efc3));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x46efc3);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x3d30f2=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x46efc3)&&(_0x46efc3=0x0,this['pausedTime']&&(_0x46efc3=this['pausedTime'])),_0x1926f3=this['_duration']-_0x46efc3,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x59d49b=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x59d49b;

}this['play']();

}['bind'](this),0x3e8*_0x1926f3+this['playDelay']),0x4===_0x3d30f2['readyState']||!_0x3d30f2['readyState']&&navigator['isCocoonJS'])_0x3d30f2['readyState']=0x4,_0x3d30f2['currentTime']=_0x46efc3,_0x3d30f2['muted']=this['muteFlag']||_0x3d30f2['muted'],_0x3d30f2['volume']=this['_volume'],setTimeout(function(){
_0x3d30f2['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x11d260=function(){
typeof('function'==this['play'])&&(this['play'](),_0x3d30f2['removeEventListener']('canplaythrough',_0x11d260,!0x1));

}['bind'](this);
_0x3d30f2['addEventListener']('canplaythrough',_0x11d260,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x2feaa1=this['audio'];
0x4==_0x2feaa1['readyState']&&(this['pausedTime']=_0x2feaa1['currentTime'],_0x2feaa1['currentTime']=0x0,_0x2feaa1['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x296983){
if(isNaN(_0x296983)||null==_0x296983)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x296983,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x5ab4eb){
this['parent'](_0x5ab4eb);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x520f2d){
this['parent'](_0x520f2d);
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
},'hit':{
'path':'media/audio/sfx/hit'
},'explode':{
'path':'media/audio/sfx/explode'
},'water_explosion':{
'path':'media/audio/sfx/water_explosion'
},'mini_explosion':{
'path':'media/audio/sfx/mini_explosion'
},'fired':{
'path':'media/audio/sfx/fired'
},'click':{
'path':'media/audio/sfx/click'
},'buff':{
'path':'media/audio/sfx/buff'
},'victory':{
'path':'media/audio/sfx/victory'
},'lose':{
'path':'media/audio/sfx/lose'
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

},'muteSFX':function(_0x5bc613){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x5bc613);

},'muteBGM':function(_0x5c46b9){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x5c46b9);

},'unmuteSFX':function(_0x5576){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x5576);

},'unmuteBGM':function(_0x57d786){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x57d786);

},'muteAll':function(_0x1a574c){
this['muteSFX'](_0x1a574c);
this['muteBGM'](_0x1a574c);

},'unmuteAll':function(_0xa10ff0){
this['unlockWebAudio']();
this['unmuteSFX'](_0xa10ff0);
this['unmuteBGM'](_0xa10ff0);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x52fd3a;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x881c91=this['bgmPlayer']['jukeboxPlayer'];
if(_0x881c91){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x52fd3a=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x215eac=0.1;
ig['ua']['mobile']&&(_0x215eac=0.115,ig['ua']['android']&&(_0x215eac=0.45,_0x52fd3a&&(_0x215eac=0.3)));
_0x881c91['settings']['spritemap']['music']&&(_0x52fd3a=_0x881c91['settings']['spritemap']['music']['end']-_0x215eac,_0x881c91['getCurrentTime']()>=_0x52fd3a&&(_0x52fd3a=_0x881c91['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x881c91['play'](_0x52fd3a,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x215eac)):_0x881c91['setCurrentTime'](_0x52fd3a)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x52fd3a=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x215eac=0.1,ig['ua']['mobile']&&(_0x215eac=0.115,ig['ua']['android']&&(_0x215eac=0.45,_0x52fd3a&&(_0x215eac=0.3))),_0x881c91=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x881c91=0.05),ig['music']['currentTrack']&&(_0x52fd3a=ig['music']['currentTrack']['duration']-_0x215eac,ig['music']['currentTrack']['currentTime']>=_0x52fd3a&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x881c91,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x215eac)):ig['music']['currentTrack']['currentTime']=_0x881c91)));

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
var _0x1a4fd4=null;
this['browserPrefixes']['forEach'](function(_0x33d270){
if(this['getHiddenPropertyName'](_0x33d270)in document)return _0x1a4fd4=_0x33d270;

}['bind'](this));
return _0x1a4fd4;

},'getHiddenPropertyName':function(_0x40a555){
return _0x40a555?_0x40a555+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x1396cf){
return(_0x1396cf?_0x1396cf:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x23b648){
return _0x23b648?_0x23b648+'VisibilityState':'visibilityState';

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

},'focus':function(_0x157a22){
window['focus']&&_0x157a22&&window['focus']();

},'handleDelayedEvent':function(_0x139f9a){
if(!this['hasView']()||'pause'===_0x139f9a['type']||'pageHide'===_0x139f9a['type']||'blur'===_0x139f9a['type']||'focusout'===_0x139f9a['type']){
if('blur'===_0x139f9a['type']||'focusout'===_0x139f9a['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x139f9a);

}if('focus'===_0x139f9a['type']||'focusin'===_0x139f9a['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x139f9a);

},'startDelayedEventHandler':function(_0x2d06b4){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x48e4dd){
this['handleDelayedEvent'](_0x48e4dd);

}['bind'](this,_0x2d06b4),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x2d06b4):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x202022){
this['handleDelayedEvent'](_0x202022);

}['bind'](this,_0x2d06b4),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x2d06b4):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x1a1df2){
this['handleDelayedEvent'](_0x1a1df2);

}['bind'](this,_0x2d06b4),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x2d06b4);

},'onChange':function(_0x1d5410){
this['startDelayedEventHandler'](_0x1d5410);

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

},'isSet':function(_0x34fd44){
return null!==this['get'](_0x34fd44);

},'initUnset':function(_0x3fc504,_0x1bd4df){
null===this['get'](_0x3fc504)&&this['set'](_0x3fc504,_0x1bd4df);

},'get':function(_0x35ec56){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x35ec56));

}catch(_0x32cc30){
return window['localStorage']['getItem'](_0x35ec56);

}
},'getInt':function(_0x5dc524){
return~~this['get'](_0x5dc524);

},'getFloat':function(_0x4a8e2f){
return parseFloat(this['get'](_0x4a8e2f));

},'getBool':function(_0x254101){
return!!this['get'](_0x254101);

},'key':function(_0x512504){
return this['isCapable']()?window['localStorage']['key'](_0x512504):null;

},'set':function(_0x2cd749,_0x33f363){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x2cd749,JSON['stringify'](_0x33f363));

}catch(_0xd281ba){
console['log'](_0xd281ba);

}
},'setHighest':function(_0x56eb48,_0x1621e3){
_0x1621e3>this['getFloat'](_0x56eb48)&&this['set'](_0x56eb48,_0x1621e3);

},'remove':function(_0x42acb1){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x42acb1);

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
for(var _0x3d5c36 in this['bindings']){
this[_0x3d5c36]=_0x3d5c36;
for(var _0x16e4fa=0x0;
_0x16e4fa<this['bindings'][_0x3d5c36]['length'];
_0x16e4fa++)ig['input']['bind'](this['bindings'][_0x3d5c36][_0x16e4fa],_0x3d5c36);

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
for(var _0xde78e2 in this['bindings']){
this[_0xde78e2]=_0xde78e2;
for(var _0x506ced=0x0;
_0x506ced<this['bindings'][_0xde78e2]['length'];
_0x506ced++)ig['input']['bind'](this['bindings'][_0xde78e2][_0x506ced],_0xde78e2);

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
var _0x2ea597=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x2ea597&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x2ea597;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x16f87e){
return'object'==typeof _0x16f87e?_0x16f87e['pressed']:0x1==_0x16f87e;

},'buttonDown':function(_0x40b141){
if(_0x40b141=this['bindings'][_0x40b141])this['states'][_0x40b141]=!0x0,this['downLocks'][_0x40b141]||(this['presses'][_0x40b141]=!0x0,this['downLocks'][_0x40b141]=!0x0);

},'buttonUp':function(_0x3d46e2){
if((_0x3d46e2=this['bindings'][_0x3d46e2])&&this['downLocks'][_0x3d46e2]&&!this['upLocks'][_0x3d46e2])this['states'][_0x3d46e2]=!0x1,this['releases'][_0x3d46e2]=!0x0,this['upLocks'][_0x3d46e2]=!0x0;

},'clearPressed':function(){
for(var _0x3c2a50 in this['releases'])this['states'][_0x3c2a50]=!0x1,this['downLocks'][_0x3c2a50]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x36c989,_0xc6abe3){
this['bindings'][_0x36c989]=_0xc6abe3;

},'unbind':function(_0x479731){
this['releases'][this['bindings'][_0x479731]]=!0x0;
this['bindings'][_0x479731]=null;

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

},'state':function(_0x29bcb6){
return this['states'][_0x29bcb6];

},'pressed':function(_0x7d2179){
return this['presses'][_0x7d2179];

},'released':function(_0x2c1f85){
return this['releases'][_0x2c1f85];

},'clamp':function(_0x5902dc,_0x1a5521,_0x430e21){
return _0x5902dc<_0x1a5521?_0x1a5521:_0x5902dc>_0x430e21?_0x430e21:_0x5902dc;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x51275d in this['bindings']){
for(var _0x310a06=!0x1,_0x53eff8=0x0;
_0x53eff8<this['list']['length'];
_0x53eff8++){
var _0x49bb27=this['list'][_0x53eff8];
if(_0x49bb27&&_0x49bb27['buttons']&&this['buttonPressed'](_0x49bb27['buttons'][_0x51275d])){
_0x310a06=!0x0;
break;

}
}_0x310a06?this['buttonDown'](_0x51275d):this['buttonUp'](_0x51275d);

}for(_0x53eff8=0x0;
_0x53eff8<this['list']['length'];
_0x53eff8++)if((_0x49bb27=this['list'][_0x53eff8])&&_0x49bb27['axes']){
_0x51275d=_0x49bb27['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x310a06=_0x49bb27['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x4c239c=_0x49bb27['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x49bb27=_0x49bb27['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x51275d)?0x0:_0x51275d;
this['leftStick']['y']+=isNaN(_0x310a06)?0x0:_0x310a06;
this['rightStick']['x']+=isNaN(_0x4c239c)?0x0:_0x4c239c;
this['rightStick']['y']+=isNaN(_0x49bb27)?0x0:_0x49bb27;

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
for(var _0x11154d in this['bindings'])for(var _0xe32d96=0x0;
_0xe32d96<this['bindings'][_0x11154d]['length'];
_0xe32d96++)ig['gamepadInput']['bind'](this['bindings'][_0x11154d][_0xe32d96],_0x11154d);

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
for(var _0x3585ee=[],_0x3edf50=0x0;
_0x3edf50<ig['multitouchInput']['touches']['length'];
_0x3edf50++){
var _0x38af7b=ig['multitouchInput']['touches'][_0x3edf50];
_0x3585ee['push']({
'x':_0x38af7b['x'],'y':_0x38af7b['y']
});

}return _0x3585ee;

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

},'touchmove':function(_0x39ab19){
if(ig['ua']['touchDevice']){
var _0x618287=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x52c026=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x618287=ig['system']['scale']*(_0x618287/ ig['system']['realWidth']),_0x52c026=ig['system']['scale']*(_0x52c026/ ig['system']['realHeight']);
if(_0x39ab19['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x39ab19['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x4eb8f6={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4eb8f6=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x186351=0x0;
_0x186351<_0x39ab19['touches']['length'];
_0x186351++){
var _0x14997d=_0x39ab19['touches'][_0x186351];
_0x14997d&&this['touches']['push']({
'x':(_0x14997d['clientX']-_0x4eb8f6['left'])/_0x618287,'y':(_0x14997d['clientY']-_0x4eb8f6['top'])/_0x52c026
});

}
}else this['windowMove'](_0x39ab19);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x34c7a8){

}
},'touchdown':function(_0x497f82){
var _0x231d60=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xa533b1=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x231d60=ig['system']['scale']*(_0x231d60/ ig['system']['realWidth']),_0xa533b1=ig['system']['scale']*(_0xa533b1/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x497f82);
else if(ig['ua']['touchDevice']&&_0x497f82['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x497f82['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x2e1fdb={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2e1fdb=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x458f8b=0x0;
_0x458f8b<_0x497f82['touches']['length'];
_0x458f8b++){
var _0x25cb8d=_0x497f82['touches'][_0x458f8b];
_0x25cb8d&&this['touches']['push']({
'x':(_0x25cb8d['clientX']-_0x2e1fdb['left'])/_0x231d60,'y':(_0x25cb8d['clientY']-_0x2e1fdb['top'])/_0xa533b1
});

}
}
},'touchup':function(_0x4ee340){
var _0x4d83cf=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x4d83cf=ig['system']['scale']*(_0x4d83cf/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x4ee340);
else{
this['lastEventUp']=_0x4ee340;
var _0x32d705={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x32d705=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x4ee340=(_0x4ee340['changedTouches'][0x0]['clientX']-_0x32d705['left'])/_0x4d83cf;
for(_0x4d83cf=0x0;
_0x4d83cf<this['touches']['length'];
_0x4d83cf++)this['touches'][_0x4d83cf]['x']>=_0x4ee340-0x28&&this['touches'][_0x4d83cf]['x']<=_0x4ee340+0x28&&this['touches']['splice'](_0x4d83cf,0x1);

}
}ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x545da2){

}
},'windowKeyDown':function(_0x2173d6){
var _0x184e19=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x29c0b5=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x184e19=ig['system']['scale']*(_0x184e19/ ig['system']['realWidth']),_0x29c0b5=ig['system']['scale']*(_0x29c0b5/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x1645ac={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1645ac=ig['system']['canvas']['getBoundingClientRect']());
_0x2173d6=_0x2173d6['changedTouches']?_0x2173d6['changedTouches']:[_0x2173d6];
for(var _0x5de3a0=0x0;
_0x5de3a0<_0x2173d6['length'];
++_0x5de3a0){
for(var _0x16494a=_0x2173d6[_0x5de3a0],_0x255621='undefined'!=typeof _0x16494a['identifier']?_0x16494a['identifier']:'undefined'!=typeof _0x16494a['pointerId']?_0x16494a['pointerId']:0x1,_0x5175f0=(_0x16494a['clientX']-_0x1645ac['left'])/_0x184e19,_0x16494a=(_0x16494a['clientY']-_0x1645ac['top'])/_0x29c0b5,_0x248feb=0x0;
_0x248feb<this['touches']['length'];
++_0x248feb)this['touches'][_0x248feb]['identifier']==_0x255621&&this['touches']['splice'](_0x248feb,0x1);
this['touches']['push']({
'x':_0x5175f0,'y':_0x16494a,'identifier':_0x255621
});

}for(_0x184e19=0x0;
_0x184e19<this['touches']['length'];
_0x184e19++);

}
},'windowKeyUp':function(_0x475e18){
_0x475e18='undefined'!=typeof _0x475e18['identifier']?_0x475e18['identifier']:'undefined'!=typeof _0x475e18['pointerId']?_0x475e18['pointerId']:0x1;
for(var _0x17f00d=0x0;
_0x17f00d<this['touches']['length'];
++_0x17f00d)this['touches'][_0x17f00d]['identifier']==_0x475e18&&this['touches']['splice'](_0x17f00d,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xee3d06){

}
},'windowMove':function(_0x4ac13c){
var _0x5e2921=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3e72f4=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5e2921=ig['system']['scale']*(_0x5e2921/ ig['system']['realWidth']),_0x3e72f4=ig['system']['scale']*(_0x3e72f4/ ig['system']['realHeight']),_0x35f5e={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x35f5e=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x2b3b50='undefined'!=typeof _0x4ac13c['identifier']?_0x4ac13c['identifier']:'undefined'!=typeof _0x4ac13c['pointerId']?_0x4ac13c['pointerId']:0x1,_0x546b70=0x0;
_0x546b70<this['touches']['length'];
++_0x546b70)if(this['touches'][_0x546b70]['identifier']==_0x2b3b50){
var _0x18d8fb=(_0x4ac13c['clientY']-_0x35f5e['top'])/_0x3e72f4;
this['touches'][_0x546b70]['x']=(_0x4ac13c['clientX']-_0x35f5e['left'])/_0x5e2921;
this['touches'][_0x546b70]['y']=_0x18d8fb;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x39d138){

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

},'initUnset':function(_0x2a503e,_0x141abc){
null===this['get'](_0x2a503e)&&this['set'](_0x2a503e,_0x141abc);

},'set':function(_0xa2ed17,_0x457661){
this['tempData'][_0xa2ed17]=JSON['stringify'](_0x457661);

},'setHighest':function(_0x4762e3,_0x528f1c){
_0x528f1c>this['getFloat'](_0x4762e3)&&this['set'](_0x4762e3,_0x528f1c);

},'get':function(_0x3eaec6){
return'undefined'==typeof this['tempData'][_0x3eaec6]?null:JSON['parse'](this['tempData'][_0x3eaec6]);

},'getInt':function(_0x58937b){
return~~this['get'](_0x58937b);

},'getFloat':function(_0x3fcc27){
return parseFloat(this['get'](_0x3fcc27));

},'getBool':function(_0x4de125){
return!!this['get'](_0x4de125);

},'isSet':function(_0x1548c1){
return null!==this['get'](_0x1548c1);

},'remove':function(_0xac746b){
delete this['tempData'][_0xac746b];

},'clear':function(){
this['tempData']={

};

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.io-manager')['requires']('plugins.io.storage','plugins.io.mouse','plugins.io.keyboard','plugins.io.gamepad','plugins.io.multitouch','plugins.io.multitouch-input','plugins.io.gamepad-input','plugins.io.fake-storage')['defines'](function(){
IoManager=ig['Class']['extend']({
'version':'1.0.0','storage':null,'localStorageSupport':!0x1,'mouse':null,'keyboard':null,'multitouch':null,'gamepad':null,'init':function(){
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
window['localStorage']['setItem']('test','test'),window['localStorage']['removeItem']('test'),this['storage']=new ig['Storage']();

}catch(_0x5e0c83){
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

},'press':function(_0x194a2c){
return ig['input']['pressed'](_0x194a2c)||this['gamepad']&&this['gamepad']['press'](_0x194a2c)?!0x0:!0x1;

},'held':function(_0x222f2f){
return ig['input']['state'](_0x222f2f)||this['gamepad']&&this['gamepad']['state'](_0x222f2f)?!0x0:!0x1;

},'release':function(_0x833e82){
return ig['input']['released'](_0x833e82)||this['gamepad']&&this['gamepad']['released'](_0x833e82)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x4b7e23,_0x46f1d4,_0x546a0,_0x54a187,_0x10e973){
return _0x4b7e23['x']>_0x46f1d4+_0x54a187||_0x4b7e23['x']<_0x46f1d4||_0x4b7e23['y']>_0x546a0+_0x10e973||_0x4b7e23['y']<_0x546a0?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x4e7757){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x5d32c7){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x5d32c7):null;

},'storageGet':function(_0x1153fa){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x1153fa):null;

},'storageSet':function(_0x5b4ce6,_0x11a7ca){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x5b4ce6,_0x11a7ca):null;

},'assert':function(_0x4f7484,_0x16bfd3,_0x4ea944){
if(_0x16bfd3!==_0x4ea944)throw'actualValue:'+_0x16bfd3+'\x20not\x20equal\x20to\x20testValue:'+_0x4ea944+'\x20at\x20'+_0x4f7484;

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
var _0x3b043b=this['storage']['get'](this['storageName']);
if(null===_0x3b043b||'undefined'===typeof _0x3b043b)_0x3b043b=this['initData']();
for(var _0x25ac0b in _0x3b043b)this['sessionData'][_0x25ac0b]=_0x3b043b[_0x25ac0b];
this['storage']['set'](this['storageName'],_0x3b043b);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x43e539=this['storage']['get'](this['storageName']),_0x422a3e;
for(_0x422a3e in _0x43e539)_0x43e539[_0x422a3e]=this['sessionData'][_0x422a3e];
this['storage']['set'](this['storageName'],_0x43e539);

};
ig['Game']['prototype']['load']=function(_0x5cee8b){
return this['storage']['get'](this['storageName'])[_0x5cee8b];

};
ig['Game']['prototype']['save']=function(_0x524693,_0x45caaf){
var _0x5245db=this['storage']['get'](this['storageName']);
_0x5245db[_0x524693]=_0x45caaf;
this['storage']['set'](this['storageName'],_0x5245db);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','splashDesktop':new ig['Image']('media/graphics/splash/desktop/cover.png'),'splashMobile':new ig['Image']('media/graphics/splash/mobile/cover.png'),'barFrame':new ig['Image']('media/graphics/splash/loading/loading-frame.png'),'barComplete':new ig['Image']('media/graphics/splash/loading/loading-fill.png'),'barSize':{
'x':0x1d0,'y':0x30
},'init':function(_0x5d29c0,_0x1357fb){
this['parent'](_0x5d29c0,_0x1357fb);
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0x3c5bb7){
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

}catch(_0x117fbc){
console['log'](_0x117fbc);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x3c5bb7&&_0x3c5bb7();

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
var _0x4abb44=ig['system']['scale'],_0xda8477=ig['system']['realWidth']/0x2-this['barSize']['x']/0x2,_0x5b7141=ig['system']['realHeight']-0x145,_0x124815;
ig['ua']['mobile']?(_0x124815=0.67*ig['system']['height'],this['splashMobile']['draw'](0x0,0x0)):(_0x124815=0.67*ig['system']['height'],this['splashDesktop']['draw'](0x0,0x0));
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['font']='16px\x20montserrat';
var _0x49eaa4=this['barSize']['x']*this['_drawStatus'],_0x127522=_0x49eaa4*_0x4abb44,_0x152841=this['barSize']['y'],_0xda8477=_0xda8477*_0x4abb44,_0x5b7141=_0x5b7141*_0x4abb44;
this['barFrame']['draw'](_0xda8477,_0x5b7141+0x46);
0x0<_0x49eaa4&&this['barComplete']['draw'](_0xda8477+0xa,_0x5b7141+0x4d,0x0,0x0,_0x127522,_0x152841);
_0x49eaa4=_STRINGS['Splash']['Loading'];
_0x127522=ig['system']['width']/0x2-ig['system']['context']['measureText'](_0x49eaa4)['width']/0x2;
ig['system']['context']['fillText'](_0x49eaa4,_0x127522,_0x124815*_0x4abb44+0xb);
ig['system']['context']['font']='bold\x2014px\x20montserrat';
ig['system']['context']['fillStyle']='#000000';

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x3d44fd){
for(var _0x3142bc=0x0;
_0x3142bc<this['length'];
++_0x3142bc)if(this[_0x3142bc]===_0x3d44fd)return _0x3142bc;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x4e71ee=[],_0x26efb7=0x0;
_0x26efb7<this['tweens']['length'];
_0x26efb7++)this['tweens'][_0x26efb7]['update'](),this['tweens'][_0x26efb7]['complete']||_0x4e71ee['push'](this['tweens'][_0x26efb7]);
this['tweens']=_0x4e71ee;

}
};
ig['Entity']['prototype']['tween']=function(_0x2d0550,_0x292d54,_0x1beaed){
_0x2d0550=new ig['Tween'](this,_0x2d0550,_0x292d54,_0x1beaed);
this['tweens']['push'](_0x2d0550);
return _0x2d0550;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x52bb60=0x0;
_0x52bb60<this['tweens']['length'];
_0x52bb60++)this['tweens'][_0x52bb60]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x30ea4e=0x0;
_0x30ea4e<this['tweens']['length'];
_0x30ea4e++)this['tweens'][_0x30ea4e]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0xb05ab0){
for(var _0x303eb3=0x0;
_0x303eb3<this['tweens']['length'];
_0x303eb3++)this['tweens'][_0x303eb3]['stop'](_0xb05ab0);

};
ig['Tween']=function(_0x51a625,_0x104b08,_0x53a515,_0x32bf4f){
var _0x8fbba1={

},_0x1f369e={

},_0x74f488={

},_0x4e11ad=0x0,_0x39dd87=!0x1,_0x1ca3cd=!0x1,_0x28da53=!0x1;
this['duration']=_0x53a515;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x32bf4f);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x3fdee8){
_0x28da53=_0x3fdee8;

};
this['initEnd']=function(_0x3651fd,_0x426b0a,_0x57be72){
if('object'!==typeof _0x426b0a[_0x3651fd])_0x57be72[_0x3651fd]=_0x426b0a[_0x3651fd];
else for(subprop in _0x426b0a[_0x3651fd])_0x57be72[_0x3651fd]||(_0x57be72[_0x3651fd]={

}),this['initEnd'](subprop,_0x426b0a[_0x3651fd],_0x57be72[_0x3651fd]);

};
this['initStart']=function(_0x47d13f,_0xf5cb29,_0x1c5608,_0x2f9c97){
if('object'!==typeof _0x1c5608[_0x47d13f])'undefined'!==typeof _0xf5cb29[_0x47d13f]&&(_0x2f9c97[_0x47d13f]=_0x1c5608[_0x47d13f]);
else for(subprop in _0x1c5608[_0x47d13f])_0x2f9c97[_0x47d13f]||(_0x2f9c97[_0x47d13f]={

}),'undefined'!==typeof _0xf5cb29[_0x47d13f]&&this['initStart'](subprop,_0xf5cb29[_0x47d13f],_0x1c5608[_0x47d13f],_0x2f9c97[_0x47d13f]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x4e11ad=0x0;
-0x1==_0x51a625['tweens']['indexOf'](this)&&_0x51a625['tweens']['push'](this);
_0x1ca3cd=!0x0;
_0x39dd87=new ig['Timer']();
for(var _0x42e356 in _0x104b08)this['initEnd'](_0x42e356,_0x104b08,_0x1f369e);
for(_0x42e356 in _0x1f369e)this['initStart'](_0x42e356,_0x1f369e,_0x51a625,_0x8fbba1),this['initDelta'](_0x42e356,_0x74f488,_0x51a625,_0x1f369e);

};
this['initDelta']=function(_0x4ba81e,_0x50e1c9,_0x4830ac,_0x5bd70d){
if('object'!==typeof _0x5bd70d[_0x4ba81e])_0x50e1c9[_0x4ba81e]=_0x5bd70d[_0x4ba81e]-_0x4830ac[_0x4ba81e];
else for(subprop in _0x5bd70d[_0x4ba81e])_0x50e1c9[_0x4ba81e]||(_0x50e1c9[_0x4ba81e]={

}),this['initDelta'](subprop,_0x50e1c9[_0x4ba81e],_0x4830ac[_0x4ba81e],_0x5bd70d[_0x4ba81e]);

};
this['propUpdate']=function(_0x227674,_0x215988,_0x234c04,_0x2717b9,_0x17f101){
if('object'!==typeof _0x234c04[_0x227674])_0x215988[_0x227674]='undefined'!=typeof _0x234c04[_0x227674]?_0x234c04[_0x227674]+_0x2717b9[_0x227674]*_0x17f101:_0x215988[_0x227674];
else for(subprop in _0x234c04[_0x227674])this['propUpdate'](subprop,_0x215988[_0x227674],_0x234c04[_0x227674],_0x2717b9[_0x227674],_0x17f101);

};
this['propSet']=function(_0x29eac1,_0x1d48ec,_0x41245c){
if('object'!==typeof _0x1d48ec[_0x29eac1])_0x41245c[_0x29eac1]=_0x1d48ec[_0x29eac1];
else for(subprop in _0x1d48ec[_0x29eac1])_0x41245c[_0x29eac1]||(_0x41245c[_0x29eac1]={

}),this['propSet'](subprop,_0x1d48ec[_0x29eac1],_0x41245c[_0x29eac1]);

};
this['update']=function(){
if(!_0x1ca3cd)return!0x1;
if(this['delay']){
if(_0x39dd87['delta']()<this['delay'])return;
this['delay']=0x0;
_0x39dd87['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x30849d=(_0x39dd87['delta']()+_0x4e11ad)/this['duration'],_0x30849d=0x1<_0x30849d?0x1:_0x30849d,_0x27b281=this['easing'](_0x30849d);
for(property in _0x74f488)this['propUpdate'](property,_0x51a625,_0x8fbba1,_0x74f488,_0x27b281);
if(0x1<=_0x30849d){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x28da53&&_0x28da53['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x8fbba1)this['propSet'](property,_0x8fbba1,_0x51a625);
_0x4e11ad=0x0;
_0x39dd87['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x30849d={

};
_0x27b281={

};
ig['merge'](_0x30849d,_0x1f369e);
ig['merge'](_0x27b281,_0x8fbba1);
ig['merge'](_0x8fbba1,_0x30849d);
ig['merge'](_0x1f369e,_0x27b281);
for(property in _0x1f369e)this['initDelta'](property,_0x74f488,_0x51a625,_0x1f369e);
_0x4e11ad=0x0;
_0x39dd87['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x39dd87&&_0x39dd87['delta']&&(_0x4e11ad+=_0x39dd87['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x39dd87&&_0x39dd87['reset']&&_0x39dd87['reset']();

};
this['stop']=function(_0x2a1a7c){
_0x2a1a7c&&(this['loop']=this['complete']=this['paused']=!0x1,_0x4e11ad+=_0x53a515,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x59600a){
return _0x59600a;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x4914eb){
return _0x4914eb*_0x4914eb;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x19c571){
return-_0x19c571*(_0x19c571-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x5571bd){
return 0x1>(_0x5571bd*=0x2)?0.5*_0x5571bd*_0x5571bd:-0.5*(--_0x5571bd*(_0x5571bd-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x603d6e){
return _0x603d6e*_0x603d6e*_0x603d6e;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x4762c9){
return--_0x4762c9*_0x4762c9*_0x4762c9+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x26b10e){
return 0x1>(_0x26b10e*=0x2)?0.5*_0x26b10e*_0x26b10e*_0x26b10e:0.5*((_0x26b10e-=0x2)*_0x26b10e*_0x26b10e+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x29ed0d){
return _0x29ed0d*_0x29ed0d*_0x29ed0d*_0x29ed0d;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x2ccad){
return-(--_0x2ccad*_0x2ccad*_0x2ccad*_0x2ccad-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x466e6e){
return 0x1>(_0x466e6e*=0x2)?0.5*_0x466e6e*_0x466e6e*_0x466e6e*_0x466e6e:-0.5*((_0x466e6e-=0x2)*_0x466e6e*_0x466e6e*_0x466e6e-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x340f25){
return _0x340f25*_0x340f25*_0x340f25*_0x340f25*_0x340f25;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x102a05){
return(_0x102a05-=0x1)*_0x102a05*_0x102a05*_0x102a05*_0x102a05+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0xd4a017){
return 0x1>(_0xd4a017*=0x2)?0.5*_0xd4a017*_0xd4a017*_0xd4a017*_0xd4a017*_0xd4a017:0.5*((_0xd4a017-=0x2)*_0xd4a017*_0xd4a017*_0xd4a017*_0xd4a017+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x33c52f){
return-Math['cos'](_0x33c52f*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x514de3){
return Math['sin'](_0x514de3*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x435dc1){
return-0.5*(Math['cos'](Math['PI']*_0x435dc1)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x5028cd){
return 0x0==_0x5028cd?0x0:Math['pow'](0x2,0xa*(_0x5028cd-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x5d493b){
return 0x1==_0x5d493b?0x1:-Math['pow'](0x2,-0xa*_0x5d493b)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x417f30){
return 0x0==_0x417f30?0x0:0x1==_0x417f30?0x1:0x1>(_0x417f30*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x417f30-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x417f30-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x47ccbe){
return-(Math['sqrt'](0x1-_0x47ccbe*_0x47ccbe)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x2aa4c8){
return Math['sqrt'](0x1- --_0x2aa4c8*_0x2aa4c8);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x53b930){
return 0x1>(_0x53b930/=0.5)?-0.5*(Math['sqrt'](0x1-_0x53b930*_0x53b930)-0x1):0.5*(Math['sqrt'](0x1-(_0x53b930-=0x2)*_0x53b930)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x3ae438){
var _0x59c1c4,_0x5777b7=0.1,_0x36b9d2=0.4;
if(0x0==_0x3ae438)return 0x0;
if(0x1==_0x3ae438)return 0x1;
_0x36b9d2||(_0x36b9d2=0.3);
!_0x5777b7||0x1>_0x5777b7?(_0x5777b7=0x1,_0x59c1c4=_0x36b9d2/0x4):_0x59c1c4=_0x36b9d2/(0x2*Math['PI'])*Math['asin'](0x1/_0x5777b7);
return-(_0x5777b7*Math['pow'](0x2,0xa*(_0x3ae438-=0x1))*Math['sin'](0x2*(_0x3ae438-_0x59c1c4)*Math['PI']/_0x36b9d2));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x3de538){
var _0x1ed33b,_0x39c556=0.1,_0x3456d4=0.4;
if(0x0==_0x3de538)return 0x0;
if(0x1==_0x3de538)return 0x1;
_0x3456d4||(_0x3456d4=0.3);
!_0x39c556||0x1>_0x39c556?(_0x39c556=0x1,_0x1ed33b=_0x3456d4/0x4):_0x1ed33b=_0x3456d4/(0x2*Math['PI'])*Math['asin'](0x1/_0x39c556);
return _0x39c556*Math['pow'](0x2,-0xa*_0x3de538)*Math['sin'](0x2*(_0x3de538-_0x1ed33b)*Math['PI']/_0x3456d4)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x1cf5d4){
var _0x1526f7,_0x5b1cec=0.1,_0x33a0fa=0.4;
if(0x0==_0x1cf5d4)return 0x0;
if(0x1==_0x1cf5d4)return 0x1;
_0x33a0fa||(_0x33a0fa=0.3);
!_0x5b1cec||0x1>_0x5b1cec?(_0x5b1cec=0x1,_0x1526f7=_0x33a0fa/0x4):_0x1526f7=_0x33a0fa/(0x2*Math['PI'])*Math['asin'](0x1/_0x5b1cec);
return 0x1>(_0x1cf5d4*=0x2)?-0.5*_0x5b1cec*Math['pow'](0x2,0xa*(_0x1cf5d4-=0x1))*Math['sin'](0x2*(_0x1cf5d4-_0x1526f7)*Math['PI']/_0x33a0fa):0.5*_0x5b1cec*Math['pow'](0x2,-0xa*(_0x1cf5d4-=0x1))*Math['sin'](0x2*(_0x1cf5d4-_0x1526f7)*Math['PI']/_0x33a0fa)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x1da4f8){
return _0x1da4f8*_0x1da4f8*(2.70158*_0x1da4f8-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x487b79){
return(_0x487b79-=0x1)*_0x487b79*(2.70158*_0x487b79+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x4ff58c){
return 0x1>(_0x4ff58c*=0x2)?0.5*_0x4ff58c*_0x4ff58c*(3.5949095*_0x4ff58c-2.5949095):0.5*((_0x4ff58c-=0x2)*_0x4ff58c*(3.5949095*_0x4ff58c+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x39c975){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x39c975);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x1f3321){
return(_0x1f3321/=0x1)<0x1/2.75?7.5625*_0x1f3321*_0x1f3321:_0x1f3321<0x2/2.75?7.5625*(_0x1f3321-=1.5/2.75)*_0x1f3321+0.75:_0x1f3321<2.5/2.75?7.5625*(_0x1f3321-=2.25/2.75)*_0x1f3321+0.9375:7.5625*(_0x1f3321-=2.625/2.75)*_0x1f3321+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x1c5a26){
return 0.5>_0x1c5a26?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x1c5a26):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x1c5a26-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x576ea8,_0x28534b){
var _0x287bc2=_0x576ea8['length']-0x1,_0x2d60b7=_0x287bc2*_0x28534b,_0x59ac59=Math['floor'](_0x2d60b7),_0x13e010=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x28534b?_0x13e010(_0x576ea8[0x0],_0x576ea8[0x1],_0x2d60b7):0x1<_0x28534b?_0x13e010(_0x576ea8[_0x287bc2],_0x576ea8[_0x287bc2-0x1],_0x287bc2-_0x2d60b7):_0x13e010(_0x576ea8[_0x59ac59],_0x576ea8[_0x59ac59+0x1>_0x287bc2?_0x287bc2:_0x59ac59+0x1],_0x2d60b7-_0x59ac59);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x58daf8){
this['standing']=!0x1;
_0x58daf8['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x58daf8['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x58daf8['collision']['slope']){
var _0x2f3bd7=_0x58daf8['collision']['slope'];
if(0x0<this['bounciness']){
var _0x40f8c1=this['vel']['x']*_0x2f3bd7['nx']+this['vel']['y']*_0x2f3bd7['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x2f3bd7['nx']*_0x40f8c1)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x2f3bd7['ny']*_0x40f8c1)*this['bounciness'];

}else _0x40f8c1=(this['vel']['x']*_0x2f3bd7['x']+this['vel']['y']*_0x2f3bd7['y'])/(_0x2f3bd7['x']*_0x2f3bd7['x']+_0x2f3bd7['y']*_0x2f3bd7['y']),this['vel']['x']=_0x2f3bd7['x']*_0x40f8c1,this['vel']['y']=_0x2f3bd7['y']*_0x40f8c1,_0x2f3bd7=Math['atan2'](_0x2f3bd7['x'],_0x2f3bd7['y']),_0x2f3bd7>this['slopeStanding']['min']&&_0x2f3bd7<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x58daf8['pos']['x'];
this['pos']['y']=_0x58daf8['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x2c644a){
for(var _0x261c13=0x0;
_0x261c13<this['length'];
++_0x261c13)if(this[_0x261c13]===_0x2c644a)return _0x261c13;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x3c6661){
this['_tweens']['push'](_0x3c6661);

},'remove':function(_0x12136c){
_0x12136c=this['_tweens']['indexOf'](_0x12136c);
-0x1!==_0x12136c&&this['_tweens']['splice'](_0x12136c,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x16b3c3=0x0,_0x4efad3=null;
_0x16b3c3<this['_tweens']['length'];
)_0x4efad3=this['_tweens'][_0x16b3c3],_0x4efad3['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x4efad3),_0x4efad3['pause']()),_0x16b3c3++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x16a95d=0x0;
_0x16a95d<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x16a95d]['resume'](),_0x16a95d++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x227fb6,_0x48c482){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x3498d8=0x0;
for(_0x227fb6=void 0x0!==_0x227fb6?_0x227fb6:ig['game']['tweens']['now']();
_0x3498d8<this['_tweens']['length'];
)this['_tweens'][_0x3498d8]['update'](_0x227fb6)||_0x48c482?_0x3498d8++:this['_tweens']['splice'](_0x3498d8,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x4d6486){
this['_object']=_0x4d6486;

},'to':function(_0x599fa8,_0xe761a5){
this['_valuesEnd']=_0x599fa8;
void 0x0!==_0xe761a5&&(this['_duration']=_0xe761a5);
return this;

},'start':function(_0x1b6cf0){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x1b6cf0?_0x1b6cf0:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x4e9644 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x4e9644]instanceof Array){
if(0x0===this['_valuesEnd'][_0x4e9644]['length'])continue;
this['_valuesEnd'][_0x4e9644]=[this['_object'][_0x4e9644]]['concat'](this['_valuesEnd'][_0x4e9644]);

}void 0x0!==this['_object'][_0x4e9644]&&(this['_valuesStart'][_0x4e9644]=this['_object'][_0x4e9644],!0x1===this['_valuesStart'][_0x4e9644]instanceof Array&&(this['_valuesStart'][_0x4e9644]*=0x1),this['_valuesStartRepeat'][_0x4e9644]=this['_valuesStart'][_0x4e9644]||0x0);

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
var _0x1c995a=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x1c995a;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x4db2c9=0x0,_0x3cb3a0=this['_chainedTweens']['length'];
_0x4db2c9<_0x3cb3a0;
_0x4db2c9++)this['_chainedTweens'][_0x4db2c9]['stop']();

},'delay':function(_0x5c2b3b){
this['_delayTime']=_0x5c2b3b;
return this;

},'repeat':function(_0x1aabe0){
this['_repeat']=_0x1aabe0;
return this;

},'repeatDelay':function(_0x4195db){
this['_repeatDelayTime']=_0x4195db;
return this;

},'yoyo':function(_0x51ec79){
this['_yoyo']=_0x51ec79;
return this;

},'easing':function(_0x4ccc67){
this['_easingFunction']=_0x4ccc67;
return this;

},'interpolation':function(_0x5b7bfd){
this['_interpolationFunction']=_0x5b7bfd;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x270da1){
this['_onStartCallback']=_0x270da1;
return this;

},'onUpdate':function(_0x2fd35b){
this['_onUpdateCallback']=_0x2fd35b;
return this;

},'onComplete':function(_0x14fad1){
this['_onCompleteCallback']=_0x14fad1;
return this;

},'onStop':function(_0x461810){
this['_onStopCallback']=_0x461810;
return this;

},'onPause':function(_0x2604df){
this['_onPauseCallback']=_0x2604df;
return this;

},'onResume':function(_0x266fdc){
this['_onResumeCallback']=_0x266fdc;
return this;

},'update':function(_0x3a5308){
var _0x6c348a,_0x574763,_0x8aee72;
if(_0x3a5308<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x574763=(_0x3a5308-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x574763=0x1<_0x574763?0x1:_0x574763;
_0x8aee72=this['_easingFunction'](_0x574763);
for(_0x6c348a in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x6c348a]){
var _0x28d271=this['_valuesStart'][_0x6c348a]||0x0,_0xf3174=this['_valuesEnd'][_0x6c348a];
_0xf3174 instanceof Array?this['_object'][_0x6c348a]=this['_interpolationFunction'](_0xf3174,_0x8aee72):('string'===typeof _0xf3174&&(_0xf3174='+'===_0xf3174['charAt'](0x0)||'-'===_0xf3174['charAt'](0x0)?_0x28d271+parseFloat(_0xf3174):parseFloat(_0xf3174)),'number'===typeof _0xf3174&&(this['_object'][_0x6c348a]=_0x28d271+(_0xf3174-_0x28d271)*_0x8aee72));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x8aee72);
if(0x1===_0x574763)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x6c348a in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x6c348a]&&(this['_valuesStartRepeat'][_0x6c348a]=_valuesStartRepeat[_0x6c348a]+parseFloat(_valuesEnd[_0x6c348a])),this['_yoyo']&&(_0x574763=this['_valuesStartRepeat'][_0x6c348a],this['_valuesStartRepeat'][_0x6c348a]=this['_valuesEnd'][_0x6c348a],this['_valuesEnd'][_0x6c348a]=_0x574763),this['_valuesStart'][_0x6c348a]=this['_valuesStartRepeat'][_0x6c348a];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x3a5308+this['_repeatDelayTime']:_0x3a5308+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x3a5308=0x0;
for(_0x6c348a=this['_chainedTweens']['length'];
_0x3a5308<_0x6c348a;
_0x3a5308++)this['_chainedTweens'][_0x3a5308]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x140c63=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x10e9cc,_0xf1679e){
var _0xef31f1=_0x10e9cc['length']-0x1,_0x4cf0fd=_0xef31f1*_0xf1679e,_0x62d40=Math['floor'](_0x4cf0fd),_0xced476=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0xf1679e?_0xced476(_0x10e9cc[0x0],_0x10e9cc[0x1],_0x4cf0fd):0x1<_0xf1679e?_0xced476(_0x10e9cc[_0xef31f1],_0x10e9cc[_0xef31f1-0x1],_0xef31f1-_0x4cf0fd):_0xced476(_0x10e9cc[_0x62d40],_0x10e9cc[_0x62d40+0x1>_0xef31f1?_0xef31f1:_0x62d40+0x1],_0x4cf0fd-_0x62d40);

},'Bezier':function(_0x3d9621,_0x4985a4){
for(var _0x2ac708=0x0,_0x2c8c3f=_0x3d9621['length']-0x1,_0x2dc934=Math['pow'],_0x19007e=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x3cdb63=0x0;
_0x3cdb63<=_0x2c8c3f;
_0x3cdb63++)_0x2ac708+=_0x2dc934(0x1-_0x4985a4,_0x2c8c3f-_0x3cdb63)*_0x2dc934(_0x4985a4,_0x3cdb63)*_0x3d9621[_0x3cdb63]*_0x19007e(_0x2c8c3f,_0x3cdb63);
return _0x2ac708;

},'CatmullRom':function(_0x2a02ed,_0x74b8e8){
var _0x47659f=_0x2a02ed['length']-0x1,_0x2ade4a=_0x47659f*_0x74b8e8,_0x5060ca=Math['floor'](_0x2ade4a),_0x321839=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x2a02ed[0x0]===_0x2a02ed[_0x47659f]?(0x0>_0x74b8e8&&(_0x5060ca=Math['floor'](_0x2ade4a=_0x47659f*(0x1+_0x74b8e8))),_0x321839(_0x2a02ed[(_0x5060ca-0x1+_0x47659f)%_0x47659f],_0x2a02ed[_0x5060ca],_0x2a02ed[(_0x5060ca+0x1)%_0x47659f],_0x2a02ed[(_0x5060ca+0x2)%_0x47659f],_0x2ade4a-_0x5060ca)):0x0>_0x74b8e8?_0x2a02ed[0x0]-(_0x321839(_0x2a02ed[0x0],_0x2a02ed[0x0],_0x2a02ed[0x1],_0x2a02ed[0x1],-_0x2ade4a)-_0x2a02ed[0x0]):0x1<_0x74b8e8?_0x2a02ed[_0x47659f]-(_0x321839(_0x2a02ed[_0x47659f],_0x2a02ed[_0x47659f],_0x2a02ed[_0x47659f-0x1],_0x2a02ed[_0x47659f-0x1],_0x2ade4a-_0x47659f)-_0x2a02ed[_0x47659f]):_0x321839(_0x2a02ed[_0x5060ca?_0x5060ca-0x1:0x0],_0x2a02ed[_0x5060ca],_0x2a02ed[_0x47659f<_0x5060ca+0x1?_0x47659f:_0x5060ca+0x1],_0x2a02ed[_0x47659f<_0x5060ca+0x2?_0x47659f:_0x5060ca+0x2],_0x2ade4a-_0x5060ca);

},'Utils':{
'Linear':function(_0x1fbf1f,_0x73561a,_0x1e5cea){
return(_0x73561a-_0x1fbf1f)*_0x1e5cea+_0x1fbf1f;

},'Bernstein':function(_0x3b7714,_0xfaded5){
var _0x192ee7=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x192ee7(_0x3b7714)/_0x192ee7(_0xfaded5)/_0x192ee7(_0x3b7714-_0xfaded5);

},'Factorial':function(_0x596439){
var _0x463687=0x1;
if(_0x140c63[_0x596439])return _0x140c63[_0x596439];
for(var _0x22dfee=_0x596439;
0x1<_0x22dfee;
_0x22dfee--)_0x463687*=_0x22dfee;
return _0x140c63[_0x596439]=_0x463687;

},'CatmullRom':function(_0x35c51e,_0x51796b,_0x4dd916,_0x54ec9a,_0xf816d1){
_0x35c51e=0.5*(_0x4dd916-_0x35c51e);
_0x54ec9a=0.5*(_0x54ec9a-_0x51796b);
var _0x3ab30d=_0xf816d1*_0xf816d1;
return(0x2*_0x51796b-0x2*_0x4dd916+_0x35c51e+_0x54ec9a)*_0xf816d1*_0x3ab30d+(-0x3*_0x51796b+0x3*_0x4dd916-0x2*_0x35c51e-_0x54ec9a)*_0x3ab30d+_0x35c51e*_0xf816d1+_0x51796b;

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

}var _0x547660=getQueryVariable('webview');
if(_0x547660)switch(_0x547660){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x547660=getQueryVariable('debug'))switch(_0x547660){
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
'init':function(_0x59ac5d,_0x230004){
this['game']=_0x59ac5d;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x230004);

},'loadLevel':function(_0x30a34d){
for(var _0x4e4227 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x24d5b0=ig['domHandler']['getElementById']('#'+_0x4e4227);
ig['domHandler']['hide'](_0x24d5b0);

}this['currentLevel']=_0x30a34d;
this['game']['loadLevel'](this['levels'][_0x30a34d]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x44ffc7){
this['currentLevel']=_0x44ffc7;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x44ffc7]);
return!0x0;

},'append':function(_0x4a5d44){
newLevels=[];
return'object'===typeof _0x4a5d44?(_0x4a5d44['constructor']===[]['constructor']?newLevels=_0x4a5d44:newLevels[0x0]=_0x4a5d44,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x19ae38){
var _0x54c06f=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x19ae38&&(_0x54c06f=i);
return 0x0<=_0x54c06f?this['loadLevel'](_0x54c06f):!0x1;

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

},'isSet':function(_0x8b6af0){
return null!==this['get'](_0x8b6af0);

},'initUnset':function(_0x358668,_0x2bc804){
null===this['get'](_0x358668)&&this['set'](_0x358668,_0x2bc804);

},'get':function(_0x21b8ef){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x21b8ef));

}catch(_0x339791){
return window['localStorage']['getItem'](_0x21b8ef);

}
},'getInt':function(_0x1ae4e5){
return~~this['get'](_0x1ae4e5);

},'getFloat':function(_0x290a93){
return parseFloat(this['get'](_0x290a93));

},'getBool':function(_0x32e9c3){
return!!this['get'](_0x32e9c3);

},'key':function(_0x468397){
return this['isCapable']()?window['localStorage']['key'](_0x468397):null;

},'set':function(_0x1e3f32,_0x3945e8){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x1e3f32,JSON['stringify'](_0x3945e8));

}catch(_0x5a5f24){
console['log'](_0x5a5f24);

}
},'setHighest':function(_0x1bd93c,_0x192135){
_0x192135>this['getFloat'](_0x1bd93c)&&this['set'](_0x1bd93c,_0x192135);

},'remove':function(_0x8bb839){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x8bb839);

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

}catch(_0x473ae8){

}
},'requestFullscreen':function(){
var _0x527999=document['documentElement'];
_0x527999['requestFullscreen']?_0x527999['requestFullscreen']():_0x527999['webkitRequestFullscreen']?_0x527999['webkitRequestFullscreen']():_0x527999['mozRequestFullScreen']?_0x527999['mozRequestFullScreen']():_0x527999['msRequestFullscreen']?_0x527999['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x365529){
var _0xbd2740=ig['Fullscreen']['divs'],_0x2e9f00;
for(_0x2e9f00 in _0xbd2740)_0xbd2740=ig['domHandler']['getElementById']('#'+_0x2e9f00),ig['domHandler']['hide'](_0xbd2740);
return this['parent'](_0x365529);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x5dea3d=ig['Fullscreen']['divs'],_0x9ac014;
for(_0x9ac014 in _0x5dea3d){
var _0x46297a=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x19e197=ig['domHandler']['getElementById']('#'+_0x9ac014),_0x3a8092=_0x5dea3d[_0x9ac014]['entity_pos_x'],_0x3bddf4=_0x5dea3d[_0x9ac014]['entity_pos_y'],_0x19660b=_0x5dea3d[_0x9ac014]['width'],_0x1a0d47=_0x5dea3d[_0x9ac014]['height'],_0x47dfaa=ig['domHandler']['getElementById']('#canvas'),_0x1de4b7=ig['domHandler']['getOffsets'](_0x47dfaa);
ig['ua']['mobile']?(_0x47dfaa=_0x1de4b7['left'],_0x1de4b7=_0x1de4b7['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x3a8092=Math['floor'](_0x47dfaa+_0x3a8092*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3bddf4=Math['floor'](_0x1de4b7+_0x3bddf4*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x19660b=Math['floor'](_0x19660b*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1a0d47=Math['floor'](_0x1a0d47*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x3a8092=Math['floor'](_0x3a8092*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3bddf4=Math['floor'](_0x3bddf4*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x19660b=Math['floor'](_0x19660b*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1a0d47=Math['floor'](_0x1a0d47*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x47dfaa=_0x1de4b7['left'],_0x1de4b7=_0x1de4b7['top'],_0x3a8092=Math['floor'](_0x47dfaa+_0x3a8092*_0x46297a)+'px',_0x3bddf4=Math['floor'](_0x1de4b7+_0x3bddf4*_0x46297a)+'px',_0x19660b=Math['floor'](_0x19660b*_0x46297a)+'px',_0x1a0d47=Math['floor'](_0x1a0d47*_0x46297a)+'px');
ig['domHandler']['css'](_0x19e197,{
'float':'left','position':'absolute','left':_0x3a8092,'top':_0x3bddf4,'width':_0x19660b,'height':_0x1a0d47,'z-index':0x3
});
_0x5dea3d[_0x9ac014]['font-size']&&ig['domHandler']['css'](_0x19e197,{
'font-size':_0x5dea3d[_0x9ac014]['font-size']*_0x46297a+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x39d49c,_0x5c0c73,_0x4c7c57){
this['parent'](_0x39d49c,_0x5c0c73,_0x4c7c57);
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
var _0x9c1500=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x9c1500?(ig['domHandler']['show'](_0x9c1500),ig['domHandler']['attr'](_0x9c1500,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x170dcb,_0x1e1e64){
_0x170dcb=this['pos']['x'];
_0x1e1e64=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x170dcb&&this['prevPos']['y']===_0x1e1e64)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x170dcb,this['prevPos']['y']=_0x1e1e64);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x264df6=this['identifier'],_0x4dec28=this['invisImagePath'],_0x1ba451=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x1ba451,'id',_0x264df6);
ig['domHandler']['attr'](_0x1ba451,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0xd9b7bb=ig['domHandler']['create']('a'),_0x54d5d2=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x54d5d2,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x54d5d2,'src',_0x4dec28);
_0x4dec28=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x114344=ig['domHandler']['getElementById']('#canvas'),_0x114344=ig['domHandler']['getOffsets'](_0x114344),_0x1a0e31=_0x114344['left'],_0x467e31=_0x114344['top'];
console['log'](_0x114344['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x114344=Math['floor'](_0x1a0e31+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x467e31=Math['floor'](_0x467e31+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x1a0e31=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4dec28=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x114344=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x467e31=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1a0e31=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4dec28=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x114344=ig['domHandler']['getElementById']('#canvas'),_0x114344=ig['domHandler']['getOffsets'](_0x114344),_0x1a0e31=_0x114344['left'],_0x467e31=_0x114344['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x114344=Math['floor'](_0x1a0e31+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x467e31=Math['floor'](_0x467e31+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1a0e31=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4dec28=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x114344=Math['floor'](_0x1a0e31+this['pos']['x']*_0x4dec28)+'px',_0x467e31=Math['floor'](_0x467e31+this['pos']['y']*_0x4dec28)+'px',_0x1a0e31=Math['floor'](this['size']['x']*_0x4dec28)+'px',_0x4dec28=Math['floor'](this['size']['y']*_0x4dec28)+'px');
ig['domHandler']['css'](_0x1ba451,{
'float':'left','position':'absolute','left':_0x114344,'top':_0x467e31,'width':_0x1a0e31,'height':_0x4dec28,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x1ba451,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0xd9b7bb,_0x54d5d2);
ig['domHandler']['appendChild'](_0x1ba451,_0xd9b7bb);
ig['domHandler']['appendToBody'](_0x1ba451);
ig['Fullscreen']['divs'][_0x264df6]={

};
ig['Fullscreen']['divs'][_0x264df6]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x264df6]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x264df6]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x264df6]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.nimpact')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'anchor':{
'x':0x0,'y':0x0
},'scale':{
'x':0x1,'y':0x1
},'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['NONE'],'children':[],'init':function(_0x475fbc,_0x1f7413,_0x5dfbb4){
this['parent'](_0x475fbc,_0x1f7413,_0x5dfbb4);

},'draw':function(){
var _0xe23626=ig['system']['context'];
_0xe23626['save']();
_0xe23626['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-ig['game']['screen']['y']));
_0xe23626['scale'](this['scale']['x'],this['scale']['y']);
null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0);
_0xe23626['restore']();

},'setScale':function(_0x5b4946,_0x2afb8c){
var _0x3eb47f=this['size']['x'],_0x3162b7=this['size']['y'];
this['scale']['x']=_0x5b4946;
this['scale']['y']=_0x2afb8c||this['scale']['x'];
var _0x591987=this['scale']['x']/ ig['system']['scale'],_0x2fb1bf=this['scale']['y']/ ig['system']['scale'],_0x3dfb40=_0x3eb47f*_0x591987,_0x159be1=_0x3162b7*_0x2fb1bf;
this['size']['x']=0x0<=_0x3dfb40?_0x3dfb40:-_0x3dfb40;
this['size']['y']=0x0<=_0x159be1?_0x159be1:-_0x159be1;
this['pos']['x']=0x0<_0x3dfb40?this['pos']['x']+(_0x3eb47f-_0x3dfb40)*this['anchor']['x']:this['pos']['x']+((_0x3eb47f-_0x3dfb40)*this['anchor']['x']-_0x3dfb40);
this['pos']['y']=0x0<_0x159be1?this['pos']['y']+(_0x3162b7-_0x159be1)*this['anchor']['y']:this['pos']['y']+((_0x3eb47f-_0x159be1)*this['anchor']['y']-_0x159be1);
for(var _0x2acda2 in this['anims'])this['anims'][_0x2acda2]['flip']['x']=0x0>_0x591987?!0x0:!0x1,this['anims'][_0x2acda2]['flip']['y']=0x0>_0x2fb1bf?!0x0:!0x1;

},'setAnchor':function(_0x168bb9,_0x9136a9){
this['anchor']['x']=_0x168bb9;
this['anchor']['y']=null==_0x9136a9?_0x168bb9:_0x9136a9;
this['pos']['x']-=this['size']['x']*this['anchor']['x'];
this['pos']['y']-=this['size']['y']*this['anchor']['y'];

},'nSetPos':function(_0x3dea75,_0x387666){
this['pos']['x']=_0x3dea75;
this['pos']['y']=_0x387666;
this['setAnchor'](this['anchor']['x'],this['anchor']['y']);
this['setScale'](this['scale']['x'],this['scale']['y']);

},'getCenter':function(){
return{
'x':this['pos']['x']+this['size']['x']/0x2,'y':this['pos']['y']+this['size']['y']/0x2
};

},'getCenterX':function(){
return this['pos']['x']+this['size']['x']/0x2;

},'getCenterY':function(){
return this['pos']['y']+this['size']['y']/0x2;

},'spawnEntity':function(_0x668892,_0x9cc55,_0x31d486,_0x565938){
_0x565938=ig['merge']({
'zIndex':this['zIndex']+0x1,'parents':this
},_0x565938);
_0x668892=ig['game']['spawnEntity'](_0x668892,_0x9cc55,_0x31d486,_0x565938);
this['children']['push'](_0x668892);
return _0x668892;

},'kill':function(){
for(var _0x1fc7b6=0x0;
_0x1fc7b6<this['children']['length'];
_0x1fc7b6++)null!=this['children'][_0x1fc7b6]&&ig['game']['removeEntity'](this['children'][_0x1fc7b6]);
ig['game']['removeEntity'](this);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x540463,_0x396e22,_0x2a55c7,_0x534b8b){
this['r']=_0x540463||0x0;
this['g']=_0x396e22||0x0;
this['b']=_0x2a55c7||0x0;
this['a']=_0x534b8b||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x12f81e=this['r']['toString'](0x10),_0x5673ab=this['g']['toString'](0x10),_0x741b82=this['b']['toString'](0x10);
0x2>_0x12f81e['length'];
)_0x12f81e='0'+_0x12f81e;
for(;
0x2>_0x5673ab['length'];
)_0x5673ab='0'+_0x5673ab;
for(;
0x2>_0x741b82['length'];
)_0x741b82='0'+_0x741b82;
return'#'+_0x12f81e+_0x5673ab+_0x741b82;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x37ba7a,_0x224651,_0x197310){
this['parent'](_0x37ba7a,_0x224651,_0x197310);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x37ba7a=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x224651=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x37ba7a['chain'](_0x224651);
_0x37ba7a['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x3652ab){
for(k in dynamicClickableEntityDivs)if(k==_0x3652ab)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0xe35706,_0x138a4a,_0x106ea9){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0xe35706)?(ig['game']['showOverlay']([_0xe35706]),$('#'+_0xe35706)['find']('[href]')['attr']('href',_0x138a4a)):this['createClickableOutboundLayer'](_0xe35706,_0x138a4a,'media/graphics/misc/invisible.png',_0x106ea9));

},'createClickableOutboundLayer':function(_0x44e428,_0xe14483,_0x798f33,_0x3e189d){
var _0x2cd127=ig['$new']('div');
_0x2cd127['id']=_0x44e428;
document['body']['appendChild'](_0x2cd127);
_0x2cd127=$('#'+_0x2cd127['id']);
_0x2cd127['css']('float','left');
_0x2cd127['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x5e33b2=window['innerHeight']/mobileHeight,_0x356612=window['innerWidth']/mobileWidth;
_0x2cd127['css']('left',this['pos']['x']*_0x356612);
_0x2cd127['css']('top',this['pos']['y']*_0x5e33b2);
_0x2cd127['css']('width',this['size']['x']*_0x356612);
_0x2cd127['css']('height',this['size']['y']*_0x5e33b2);

}else _0x5e33b2=w/0x2-destW/0x2,_0x356612=h/0x2-destH/0x2,console['log'](_0x5e33b2,_0x356612),_0x2cd127['css']('left',_0x5e33b2+this['pos']['x']*multiplier),_0x2cd127['css']('top',_0x356612+this['pos']['y']*multiplier),_0x2cd127['css']('width',this['size']['x']*multiplier),_0x2cd127['css']('height',this['size']['y']*multiplier);
_0x3e189d?_0x2cd127['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0xe14483+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x798f33+'\x27></a>'):_0x2cd127['html']('<a\x20href=\x27'+_0xe14483+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x798f33+'\x27></a>');
dynamicClickableEntityDivs[_0x44e428]={

};
dynamicClickableEntityDivs[_0x44e428]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x44e428]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x44e428]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x44e428]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x20f689,_0x295b62,_0x3736c8){
this['parent'](_0x20f689,_0x295b62,_0x3736c8);
!ig['global']['wm']&&!isNaN(_0x3736c8['zIndex'])&&(this['zIndex']=_0x3736c8['zIndex']);
_0x20f689=Math['floor'](0x100*Math['random']());
_0x295b62=Math['floor'](0x100*Math['random']());
_0x3736c8=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x20f689+','+_0x3736c8+','+_0x295b62+',1)';

},'setMiddlePosition':function(_0x20eb94,_0x567b5f){
this['pos']['x']=_0x20eb94-this['size']['x']/0x2;
this['pos']['y']=_0x567b5f-this['size']['y']/0x2;
this['originalPos']=new Vector2(this['pos']['x'],this['pos']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x17781d){
this['pos']=new Vector2(_0x17781d['pos']['x'],_0x17781d['pos']['y']);
this['size']=new Vector2(_0x17781d['size']['x'],_0x17781d['size']['y']);
var _0x14fcaa='more-games',_0x375da5='www.google.com',_0x126db3=!0x1;
_0x17781d['div_layer_name']&&(_0x14fcaa=_0x17781d['div_layer_name']);
_0x17781d['link']&&(_0x375da5=_0x17781d['link']);
_0x17781d['newWindow']&&(_0x126db3=_0x17781d['newWindow']);
this['createClickableLayer'](_0x14fcaa,_0x375da5,_0x126db3);

},'createClickableLayer':function(_0x2c39b4,_0x182384,_0x1fdd0a){
this['identifier']=_0x2c39b4;
var _0x4db9b1=ig['domHandler']['getElementById']('#'+_0x2c39b4);
_0x4db9b1?(ig['domHandler']['show'](_0x4db9b1),ig['domHandler']['attr'](_0x4db9b1,'href',_0x182384)):this['createClickableOutboundLayer'](_0x2c39b4,_0x182384,this['invisImagePath'],_0x1fdd0a);

},'update':function(_0x48f28a,_0x23f1c5){
this['pos']['x']===_0x48f28a&&this['pos']['y']===_0x23f1c5||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0xe6d62b,_0x3df48b,_0x103d3b,_0x367aac){
var _0x2429c4=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x2429c4,'id',_0xe6d62b);
var _0x44ae2d=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x2429c4,'mousedown',function(_0x178b6c){
_0x178b6c['preventDefault']();

});
_0x367aac?(ig['domHandler']['attr'](_0x44ae2d,'href',_0x3df48b),ig['domHandler']['attr'](_0x44ae2d,'target','_blank')):ig['domHandler']['attr'](_0x44ae2d,'href',_0x3df48b);
_0x3df48b=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x3df48b,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x3df48b,'src',_0x103d3b);
_0x103d3b=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x367aac=ig['domHandler']['getElementById']('#canvas');
_0x367aac=ig['domHandler']['getOffsets'](_0x367aac);
var _0x45a166=_0x367aac['left'],_0x1a06f0=_0x367aac['top'];
console['log'](_0x367aac['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x367aac=Math['floor'](_0x45a166+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1a06f0=Math['floor'](_0x1a06f0+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x45a166=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x103d3b=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x367aac=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1a06f0=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x45a166=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x103d3b=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x367aac=ig['domHandler']['getElementById']('#canvas'),_0x367aac=ig['domHandler']['getOffsets'](_0x367aac),_0x45a166=_0x367aac['left'],_0x1a06f0=_0x367aac['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x367aac=Math['floor'](_0x45a166+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1a06f0=Math['floor'](_0x1a06f0+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x45a166=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x103d3b=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x367aac=Math['floor'](_0x45a166+this['pos']['x']*_0x103d3b)+'px',_0x1a06f0=Math['floor'](_0x1a06f0+this['pos']['y']*_0x103d3b)+'px',_0x45a166=Math['floor'](this['size']['x']*_0x103d3b)+'px',_0x103d3b=Math['floor'](this['size']['y']*_0x103d3b)+'px');
ig['domHandler']['css'](_0x2429c4,{
'float':'left','position':'absolute','left':_0x367aac,'top':_0x1a06f0,'width':_0x45a166,'height':_0x103d3b,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x2429c4,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x44ae2d,_0x3df48b);
ig['domHandler']['appendChild'](_0x2429c4,_0x44ae2d);
ig['domHandler']['appendToBody'](_0x2429c4);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xe6d62b]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xe6d62b]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xe6d62b]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xe6d62b]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xe6d62b]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x2c47d0,_0x14f09f,_0x166c4c){
this['parent'](_0x2c47d0,_0x14f09f,_0x166c4c);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x166c4c&&_0x166c4c['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x166c4c['div_layer_name']?_0x166c4c['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x3151d4=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x3151d4);

},'hide':function(){
var _0x17830d=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x17830d);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x1a8a32,_0x5dde78,_0x2b4483){
this['parent'](_0x1a8a32,_0x5dde78,_0x2b4483);
if(_0x2b4483)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x1a8a32=_0x2b4483['div_layer_name'],console['log']('settings.centralize:',_0x2b4483['centralize']),_0x2b4483['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x1a8a32='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x1a8a32,'centralize':centralize
});

}catch(_0x29708a){
console['log'](_0x29708a);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/main-menu/more-games-btn.png',0x53,0x4f),'size':{
'x':0x53,'y':0x4f
},'zIndex':0x0,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','isTweening':!0x1,'init':function(_0x5764f9,_0x1094ea,_0x15d577){
this['parent'](_0x5764f9,_0x1094ea,_0x15d577);
ig['global']['wm']||(this['div_layer_name']=_0x15d577['div_layer_name']?_0x15d577['div_layer_name']:'more-games');

},'update':function(){
this['parent']();
ig['globalSettingsClicked']?this['hide']():this['show']();

},'setButtonLink':function(){
_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']();

},'show':function(){
var _0x1027c9=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x1027c9&&ig['domHandler']['show'](_0x1027c9);

},'hide':function(){
var _0xa5f4b8=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0xa5f4b8&&ig['domHandler']['hide'](_0xa5f4b8);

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
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x155190,_0x4cb44d,_0xfbb60d){
this['parent'](_0x155190,_0x4cb44d,_0xfbb60d);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x5d2c59){
console['log'](_0x5d2c59);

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
var _0x385943=ig['system']['context'];
_0x385943['save']();
var _0x4a7d7a=ig['system']['width']/0x2,_0x486f91=ig['system']['height']/0x2;
_0x385943['translate'](_0x4a7d7a,_0x486f91);
_0x385943['rotate'](this['move']*Math['PI']/0xb4);
_0x385943['beginPath']();
_0x385943['moveTo'](0x0,0x0);
for(var _0x5a70de=0x0,_0x864300=0x1;
0x30>=_0x864300;
_0x864300+=0x1)_0x385943['lineTo'](0x0+0x320*Math['cos'](0x2*_0x864300*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x864300*Math['PI']/0x30)),_0x5a70de++,0x2==_0x5a70de&&(_0x5a70de=0x0,_0x385943['lineTo'](0x0,0x0));
_0x385943['translate'](-_0x4a7d7a,-_0x486f91);
_0x4a7d7a=_0x385943['createRadialGradient'](_0x4a7d7a,_0x486f91,0x64,_0x4a7d7a,_0x486f91,0xfa);
_0x4a7d7a['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x4a7d7a['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x385943['fillStyle']=_0x4a7d7a;
_0x385943['fill']();
_0x385943['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x13eaee,_0x1a8ccd,_0x6337ae){
this['parent'](_0x13eaee,_0x1a8ccd,_0x6337ae);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1ee99c){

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

}catch(_0x476189){
console['log'](_0x476189);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x487f24=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x487f24['addColorStop'](0x0,'#ffed94');
_0x487f24['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x487f24;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x4b3f09){
this['objectArray']['push'](_0x4b3f09);

},'clickObject':function(_0x6e0cd7){
this['isFirstPressed']&&'function'==typeof _0x6e0cd7['clicked']&&(_0x6e0cd7['clicked'](),this['addToClickedObjectList'](_0x6e0cd7));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x6e0cd7['clicking']&&_0x6e0cd7['clicking']();
this['isReleased']&&'function'==typeof _0x6e0cd7['released']&&(_0x6e0cd7['released'](),this['removeFromClickedObjectList'](_0x6e0cd7));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x889638=null,_0x4fe48a=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x4fe48a&&(_0x4fe48a=this['objectArray'][a]['zIndex'],_0x889638=this['objectArray'][a]);
if(null!=_0x889638)null!=this['hoveringItem']?this['hoveringItem']!=_0x889638&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x889638['over']&&_0x889638['over']()):'function'==typeof _0x889638['over']&&_0x889638['over'](),this['hoveringItem']=_0x889638,this['clickObject'](_0x889638),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x889638=0x0;
_0x889638<this['clickedObjectList']['length'];
_0x889638++)_0x4fe48a=this['clickedObjectList'][_0x889638],'function'==typeof _0x4fe48a['releasedOutside']&&_0x4fe48a['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x480a3b){
this['clickedObjectList']['push'](_0x480a3b);

},'removeFromClickedObjectList':function(_0x560fab){
for(var _0x52e30c=[],_0x474dd3=0x0;
_0x474dd3<this['clickedObjectList']['length'];
_0x474dd3++){
var _0xe124d1=this['clickedObjectList'][_0x474dd3];
_0xe124d1!=_0x560fab&&_0x52e30c['push'](_0xe124d1);

}this['clickedObjectList']=_0x52e30c;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0xe9d613,_0x3dae0f,_0x194659){
this['parent'](_0xe9d613,_0x3dae0f,_0x194659);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x2d5b02,_0x1e88dd,_0x1af732){
this['parent'](_0x2d5b02,_0x1e88dd,_0x1af732);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x1b8c15){
for(k in dynamicClickableEntityDivs)if(k==_0x1b8c15)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x20befe,_0x20adca,_0x42d54c){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x20befe)?(ig['game']['showOverlay']([_0x20befe]),$('#'+_0x20befe)['find']('[href]')['attr']('href',_0x20adca)):this['createClickableOutboundLayer'](_0x20befe,_0x20adca,'media/graphics/misc/invisible.png',_0x42d54c));

},'createClickableOutboundLayer':function(_0x5ed82f,_0x460875,_0x45caac,_0x1a2bc4){
var _0x540f1e=ig['$new']('div');
_0x540f1e['id']=_0x5ed82f;
document['body']['appendChild'](_0x540f1e);
$('#'+_0x540f1e['id'])['css']('float','left');
$('#'+_0x540f1e['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x540f1e['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x540f1e['id'])['css']('position','absolute');
var _0x25118d=w/0x2-destW/0x2,_0x3fadd3=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x540f1e['id'])['css']('left',this['pos']['x']),$('#'+_0x540f1e['id'])['css']('top',this['pos']['y'])):($('#'+_0x540f1e['id'])['css']('left',_0x25118d+this['pos']['x']*multiplier),$('#'+_0x540f1e['id'])['css']('top',_0x3fadd3+this['pos']['y']*multiplier));
_0x1a2bc4?$('#'+_0x540f1e['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x460875+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x45caac+'\x27></a>'):$('#'+_0x540f1e['id'])['html']('<a\x20href=\x27'+_0x460875+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x45caac+'\x27></a>');
dynamicClickableEntityDivs[_0x5ed82f]={

};
dynamicClickableEntityDivs[_0x5ed82f]['width']=$('#'+_0x540f1e['id'])['width']();
dynamicClickableEntityDivs[_0x5ed82f]['height']=$('#'+_0x540f1e['id'])['height']();
dynamicClickableEntityDivs[_0x5ed82f]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x5ed82f]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x15a41f=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x15a41f['length'];
i++)_0x15a41f[i]!=this&&(_0x15a41f[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x2882d7=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x2882d7['length'];
i++)_0x2882d7[i]!=this&&(_0x2882d7[i]['isSelected']=!0x1);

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
ig['module']('impact.entity-pool')['requires']('impact.game')['defines'](function(){
ig['EntityPool']={
'pools':{

},'mixin':{
'staticInstantiate':function(_0x182118,_0x54dd8d,_0x31aba6){
return ig['EntityPool']['getFromPool'](this['classId'],_0x182118,_0x54dd8d,_0x31aba6);

},'erase':function(){
ig['EntityPool']['putInPool'](this);

}
},'enableFor':function(_0x44ab75){
_0x44ab75['inject'](this['mixin']);

},'getFromPool':function(_0x3c36ae,_0x40675c,_0x5cec4b,_0x5dd3a6){
_0x3c36ae=this['pools'][_0x3c36ae];
if(!_0x3c36ae||!_0x3c36ae['length'])return null;
_0x3c36ae=_0x3c36ae['pop']();
_0x3c36ae['reset'](_0x40675c,_0x5cec4b,_0x5dd3a6);
return _0x3c36ae;

},'putInPool':function(_0x35ea13){
this['pools'][_0x35ea13['classId']]?this['pools'][_0x35ea13['classId']]['push'](_0x35ea13):this['pools'][_0x35ea13['classId']]=[_0x35ea13];

},'drainPool':function(_0x475bc4){
delete this['pools'][_0x475bc4];

},'drainAllPools':function(){
this['pools']={

};

}
};
ig['Game']['inject']({
'loadLevel':function(_0xc3d1c3){
ig['EntityPool']['drainAllPools']();
this['parent'](_0xc3d1c3);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.bullet1')['requires']('impact.entity','impact.entity-pool')['defines'](function(){
EntityBullet=ig['Entity']['extend']({
'name':'bullet1','_wmIgnore':!0x0,'size':{
'x':0x14,'y':0x14
},'vel':{
'x':0x3e8,'y':0x0
},'type':ig['Entity']['TYPE']['NONE'],'checkAgainst':ig['Entity']['TYPE']['B'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'canonTimer':new ig['Timer'](),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/bullet.png',0x28,0x14),'init':function(_0x1647a2,_0x23785a,_0x378001){
this['parent'](_0x1647a2,_0x23785a,_0x378001);
this['gravityFactor']=0x0;
this['velocity']=0x3e8;
this['anims']['axis']=new ig['Animation'](this['animSheet'],0.1,[0x0]);
this['currentAnim']=this['anims']['axis'];
this['maxVel']['x']=0x320;
this['maxVel']['y']=0x320;
this['vel']['x']=this['velocity'];
this['vel']['y']=0x0;
this['setScale'](0.5,0.5);
this['currentAnim']['flip']['x']=!0x0;
this['canonTimer']['reset']();
this['currentAnim']['angle']=ig['player']['currentAnim']['angle'];
this['bullet']();

},'update':function(){
this['parent']();
this['checkFloor']();

},'checkFloor':function(){
ig['isPaused']?this['vel']['x']=this['velocity']:(this['vel']['y']=0x0,this['vel']['x']=0x0);
(!0x0==ig['PlayersCrash']||!0x0==ig['EnemyCrash'])&&this['kill']();
this['pos']['y']>ig['globalFloor']+0x28&&(ig['soundHandler']['sfxPlayer']['play']('mini_explosion'),this['explosion']=ig['game']['spawnEntity'](EntityExplosion,this['pos']['x'],this['pos']['y']),this['explosion']['setScale'](0.85,0.85),this['kill']());

},'bullet':function(){
0x500<this['pos']['x']&&this['kill']();
this['vel']['y']=0x320*ig['player']['currentAnim']['angle'];

},'check':function(_0x5d99dc){
_0x5d99dc['receiveDamage'](0x64,this);
this['kill']();

}
});
ig['EntityPool']['enableFor'](EntityBullet);

});
ig['baked']=!0x0;
ig['module']('game.entities.game.player')['requires']('impact.entity','game.entities.game.bullet1')['defines'](function(){
EntityPlayer=ig['Entity']['extend']({
'name':'player','size':{
'x':0x6e,'y':0x64
},'health':0x64,'zIndex':0x1ea,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/heli-a1.png',0x6e,0x64),'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'init':function(_0x5cd172,_0x440891,_0x768d1){
this['parent'](_0x5cd172,_0x440891,_0x768d1);
this['addAnim']('idle',0x1,[0x0]);
this['addAnim']('fly',0.1,[0x0,0x1]);
this['addAnim']('flyB',0.1,[0x2,0x3]);
this['currentAnim']=this['anims']['fly']['rewind']();
this['alive']=!0x0;
this['crash']=!0x1;
this['trigger']=0.6;
ig['playerVel']=this['vel'];
this['maxVel']['x']=0x14;
this['maxVel']['y']=0x12c;
ig['isPaused']=!0x0;
this['setScale'](0.8,0.8);
this['timer']=0x2;
this['hoverUp']=!0x1;

},'update':function(){
this['parent']();
ig['tutorialDone']&&(this['helistart'](),this['fireBullets'](),this['checkifCrash'](),this['checkFloor'](),this['playerAngleFunc']());

},'draw':function(){
this['parent']();
this['particlesEffect']();

},'particlesEffect':function(){
if(this['particles']){
var _0x465ad7=ig['system']['context'];
_0x465ad7['save']();
_0x465ad7['strokeStyle']='orange';
_0x465ad7['fillStyle']='orange';
_0x465ad7['fillRect'](this['pos']['x']+0x14+Math['floor'](0x3c*Math['random']()),this['pos']['y']+Math['floor'](0x28*Math['random']()),0x19,0x19);
_0x465ad7['strokeStyle']='yellow';
_0x465ad7['fillStyle']='yellow';
_0x465ad7['fillRect'](this['pos']['x']+0x14+Math['floor'](0x3c*Math['random']()),this['pos']['y']+Math['floor'](0x28*Math['random']()),0x19,0x19);
_0x465ad7['strokeStyle']='orange';
_0x465ad7['fillStyle']='orange';
_0x465ad7['fillRect'](this['pos']['x']+0x14+Math['floor'](0x3c*Math['random']()),this['pos']['y']+Math['floor'](0x28*Math['random']()),0x19,0x19);
_0x465ad7['strokeStyle']='yellow';
_0x465ad7['fillStyle']='yellow';
_0x465ad7['fillRect'](this['pos']['x']+0x14+Math['floor'](0x3c*Math['random']()),this['pos']['y']+Math['floor'](0x28*Math['random']()),0x19,0x19);
_0x465ad7['strokeStyle']='orange';
_0x465ad7['fillStyle']='orange';
_0x465ad7['fillRect'](this['pos']['x']+0x14+Math['floor'](0x3c*Math['random']()),this['pos']['y']+Math['floor'](0x28*Math['random']()),0x19,0x19);
_0x465ad7['strokeStyle']='yellow';
_0x465ad7['fillStyle']='yellow';
_0x465ad7['fillRect'](this['pos']['x']+0x14+Math['floor'](0x3c*Math['random']()),this['pos']['y']-Math['floor'](0x28*Math['random']()),0x14,0x14);
_0x465ad7['strokeStyle']='orange';
_0x465ad7['fillStyle']='orange';
_0x465ad7['fillRect'](this['pos']['x']+0x14+Math['floor'](0x3c*Math['random']()),this['pos']['y']-Math['floor'](0x28*Math['random']()),0x14,0x14);
_0x465ad7['strokeStyle']='gray';
_0x465ad7['fillStyle']='gray';
_0x465ad7['fillRect'](this['pos']['x']+0x14+0x14+Math['floor'](0x28*Math['random']()),this['pos']['y']-Math['floor'](0x50*Math['random']()),0x14,0x14);
_0x465ad7['strokeStyle']='gray';
_0x465ad7['fillStyle']='gray';
_0x465ad7['fillRect'](this['pos']['x']+0x14+0x14+Math['floor'](0x28*Math['random']()),this['pos']['y']-Math['floor'](0x50*Math['random']()),0xf,0xf);
_0x465ad7['strokeStyle']='gray';
_0x465ad7['fillStyle']='gray';
_0x465ad7['fillRect'](this['pos']['x']+0x14+0x14+Math['floor'](0x28*Math['random']()),this['pos']['y']-Math['floor'](0x28*Math['random']()),0xa,0xa);
_0x465ad7['strokeStyle']='gray';
_0x465ad7['fillStyle']='gray';
_0x465ad7['fillRect'](this['pos']['x']+0x14+0x14+Math['floor'](0x28*Math['random']()),this['pos']['y']-Math['floor'](0x28*Math['random']()),0xf,0xf);
_0x465ad7['restore']();

}
},'controls':function(){
!0x0==ig['enemy']['alive']?(ig['input']['state']('click')||ig['input']['state']('fly')?(this['isKeyDown']=!0x0,this['vel']['y']-=0x23,-0.5<this['currentAnim']['angle']&&(this['currentAnim']['angle']+=-0.6*Math['PI']*ig['system']['tick']),!ig['input']['state']('click')&&this['isKeyDown']&&(this['isKeyDown']=!0x1)):(this['vel']['y']+=0x23,0.5>this['currentAnim']['angle']&&(this['currentAnim']['angle']+=0.6*Math['PI']*ig['system']['tick'])),this['pos']['x']+=0xf0*ig['system']['tick']):this['vel']['y']=0x0;

},'helistart':function(){
if(this['alive']){
if(ig['input']['state']('click')||ig['input']['pressed']('fly'))ig['startRound']=!0x0;
!0x0==ig['startRound']?ig['isPaused']?this['controls']():this['vel']['y']=0x0:(this['timer']-=ig['system']['tick'],0x0>this['timer']&&(this['hoverUp']=this['hoverUp']?!0x1:!0x0,this['timer']=0x2),this['hoverUp']&&-0x28<this['vel']['y']?this['vel']['y']-=0.5:!this['hoverUp']&&0x28>this['vel']['y']&&(this['vel']['y']+=0.5));
if(this['pos']['x']>0x500-this['size']['x']-0x32&&0x2>ig['game']['getEntitiesByType'](EntityPlayer)['length']){
if(!ig['player']['alive'])return;
ig['player']=ig['game']['spawnEntity'](EntityPlayer,-this['size']['x']-0x32,this['pos']['y']);

}0x500<this['pos']['x']&&this['kill']();

}
},'checkifCrash':function(){
!0x0==ig['PlayersCrash']?(this['particles']=!0x0,this['pos']['y']+=0x5):!this['alive']&&this['crash']&&0x26c>this['pos']['y']&&(this['pos']['y']+=0x5);
this['alive']||(this['vel']['y']=0x0);

},'checkFloor':function(){
this['pos']['y']>ig['globalFloor']&&(0x3>ig['game']['getEntitiesByType'](EntityExplosion)['length']&&(this['explosion']=ig['game']['spawnEntity'](EntityExplosion,this['pos']['x']-this['size']['x']/0x2,this['pos']['y']-this['size']['y']/0x2),this['explosion']['setScale'](1.5,1.5)),ig['player']['alive']=!0x1,-0x28<this['pos']['x']&&0x500>this['pos']['x']&&this['setPlayerScore'](),0x0<ig['game']['getEntitiesByType'](EntityPlayer)['length']&&ig['game']['spawnEntity'](EntityGameScreenshake,0x0,0x0,{
'duration':0x2,'controller':this['controller']
}),this['kill'](),ig['player']['kill']());
0x0>this['pos']['y']&&(this['setPlayerScore'](),ig['game']['spawnEntity'](EntityGameScreenshake,0x0,0x0,{
'duration':0x2,'controller':this['controller']
}),this['explosion']=ig['game']['spawnEntity'](EntityExplosion,this['pos']['x']-this['size']['x']/0x2,this['pos']['y']-this['size']['y']/0x2),this['explosion']['setScale'](1.5,1.5),this['alive']=!0x1,this['crash']=!0x0,ig['pauseClickable']=!0x1,this['kill']());

},'fireBullets':function(){
ig['isPaused']&&0x0!=this['vel']['y']&&(0x0!=ig['PlayerBullet']&&-0x42>this['getDistance']()&&(this['currentAnim']=this['anims']['flyB'],this['trigger']-=ig['system']['tick'],0x0>this['trigger']&&!this['particles']&&this['alive']&&(this['trigger']=0.6,ig['PlayerBullet']--,ig['game']['spawnEntity'](EntityBullet,this['pos']['x'],this['pos']['y']+0x32),ig['soundHandler']['sfxPlayer']['play']('fired'))),0x0==ig['PlayerBullet']&&(this['currentAnim']=this['anims']['fly']));

},'playerAngleFunc':function(){
ig['currentPlayerAngle']=this['currentAnim']['angle'];
ig['PlayerAngle']=0.2<this['currentAnim']['angle']?'down':-0.2>this['currentAnim']['angle']?'up':'straight';

},'getDistance':function(){
return Math['pow'](this['pos']['x']-ig['enemy']['pos']['x'],0x1);

},'kill':function(){
this['parent']();
ig['globalCanrestart']=!0x0;
this['pos']['y']>this['globalFloor']&&0x3>ig['game']['getEntitiesByType'](EntityExplosion)['length']&&(this['explosion']=ig['game']['spawnEntity'](EntityExplosion,this['pos']['x']-this['size']['x']/0x2,this['pos']['y']-this['size']['y']/0x2),this['explosion']['setScale'](1.5,1.5));

},'check':function(_0x4813dc){
ig['pauseClickable']=!0x1;
0x0!=this['vel']['y']&&('enemy'==_0x4813dc['name']&&(_0x4813dc['receiveDamage'](0x64,this),ig['soundHandler']['sfxPlayer']['play']('explode')),this['alive']=!0x1,_0x4813dc['pos']['y']<this['pos']['y']?(this['crash']=!0x0,ig['PlayersCrash']=!0x0):_0x4813dc['pos']['y']==this['pos']['y']&&(this['vel']['y']=0x0,this['vel']['x']=0x0,_0x4813dc['vel']['y']=0x0,_0x4813dc['vel']['x']=0x0,ig['globalDraw']=!0x0,ig['drawTimer']-=ig['system']['tick'],0x0>ig['drawTimer']&&ig['game']['director']['loadLevel'](ig['game']['director']['levels']['indexOf'](LevelGame))));

},'receiveDamage':function(_0x16056f,_0x2c1274){
0x0!=this['vel']['y']&&(_0x2c1274['alive']&&(this['alive']=!0x1,_0x2c1274['alive']=!0x1,_0x2c1274['pos']['y']<this['pos']['y']&&(this['crash']=!0x0,ig['playerHit']=!0x0)),'bullet2'==_0x2c1274['name']&&!ig['enemyHit']&&(console['log']('bullet\x20hit'),ig['playerHit']=!0x0,this['alive']=!0x1,this['particles']=this['crash']=!0x0,ig['soundHandler']['sfxPlayer']['play']('hit')));

},'getPlayerScore':function(){
var _0x1d0c9=ig['game']['load']('playerscore');
null==_0x1d0c9&&(_0x1d0c9=0x0);
return _0x1d0c9;

},'setPlayerScore':function(){
if(ig['pointsAdded']){
var _0x5e77f9=this['getPlayerScore']();
_0x5e77f9++;
ig['game']['save']('playerscore',_0x5e77f9);
ig['pointsAdded']=!0x1;
ig['soundHandler']['sfxPlayer']['play']('water_explosion');

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.bullet2')['requires']('impact.entity','impact.entity-pool')['defines'](function(){
EntityBullet2=ig['Entity']['extend']({
'name':'bullet2','_wmIgnore':!0x0,'size':{
'x':0x14,'y':0x14
},'vel':{
'x':0x3e8,'y':0x0
},'type':ig['Entity']['TYPE']['NONE'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'canonTimer':new ig['Timer'](),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/bullet.png',0x28,0x14),'init':function(_0x36ee9b,_0x2698a9,_0x3fe56e){
this['parent'](_0x36ee9b,_0x2698a9,_0x3fe56e);
this['gravityFactor']=0x0;
this['velocity']=0x3e8;
this['anims']['axis']=new ig['Animation'](this['animSheet'],0.1,[0x0]);
this['currentAnim']=this['anims']['axis'];
this['maxVel']['x']=0x320;
this['maxVel']['y']=0x320;
this['vel']['x']=-this['velocity'];
this['vel']['y']=0x0;
this['setScale'](0.5,0.5);
this['currentAnim']['flip']['x']=!0x1;
this['canonTimer']['reset']();
this['currentAnim']['angle']=ig['enemy']['currentAnim']['angle'];
this['bullet']();

},'update':function(){
this['parent']();
ig['isPaused']?this['vel']['x']=-this['velocity']:(this['vel']['y']=0x0,this['vel']['x']=0x0);
(!0x0==ig['PlayersCrash']||!0x0==ig['EnemyCrash'])&&this['kill']();
this['pos']['y']>ig['globalFloor']+0x28&&(this['explosion']=ig['game']['spawnEntity'](EntityExplosion,this['pos']['x'],this['pos']['y']),this['explosion']['setScale'](0.85,0.85),this['kill']());

},'bullet':function(){
0x0>this['pos']['x']&&this['kill']();
this['vel']['y']=-0x320*ig['enemy']['currentAnim']['angle'];

},'check':function(_0x1029e2){
_0x1029e2['receiveDamage'](0x64,this);
this['kill']();

}
});
ig['EntityPool']['enableFor'](EntityBullet2);

});
ig['baked']=!0x0;
ig['module']('game.entities.game.enemy')['requires']('impact.entity','game.entities.game.bullet2')['defines'](function(){
EntityEnemy=ig['Entity']['extend']({
'name':'enemy','size':{
'x':0x6e,'y':0x64
},'health':0x64,'zIndex':0x1ea,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/heli-b1.png',0x6e,0x64),'castTimer':new ig['Timer'](),'castRate':Math['random'](0.15,0.2),'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'init':function(_0x25c038,_0x2be241,_0x33e433){
this['parent'](_0x25c038,_0x2be241,_0x33e433);
this['addAnim']('idle',0x1,[0x0]);
this['addAnim']('fly',0.1,[0x0,0x1]);
this['addAnim']('flyB',0.1,[0x2,0x3]);
this['alive']=!0x0;
this['crash']=!0x1;
this['trigger']=0.6;
this['currentAnim']=this['anims']['fly']['rewind']();
this['maxVel']['x']=0xa;
this['maxVel']['y']=0x12c;
this['particles']=!0x1;
this['time']=0x0;
switch(Math['floor'](0x2*Math['random']())){
case 0x0:this['goDown']=!0x1;
break;
case 0x1:this['goDown']=!0x0;

}this['timer']=0x2;
this['hoverUp']=!0x0;
this['setScale'](0.8,0.8);

},'update':function(){
this['parent']();
this['currentAnim']['flip']['x']=!0x0;
ig['tutorialDone']&&(this['helibullet'](),this['heliControl'](),this['EnemyHeliAngle'](),this['Randomizer'](),this['angle']());

},'draw':function(){
this['parent']();
this['particlesEffect']();

},'helibullet':function(){
ig['isPaused']&&0x0!=this['vel']['y']&&(0x0!=ig['EnemyBullet']&&0x42<this['getDistance']()?(this['currentAnim']=this['anims']['flyB'],this['trigger']-=ig['system']['tick'],0x0>this['trigger']&&!this['particles']&&this['alive']&&(this['trigger']=0.6,ig['EnemyBullet']--,ig['game']['spawnEntity'](EntityBullet2,this['pos']['x'],this['pos']['y']+0x32),ig['soundHandler']['sfxPlayer']['play']('fired'))):this['hide'](),0x0==ig['EnemyBullet']&&(this['currentAnim']=this['anims']['fly']));

},'heliControl':function(){
if(ig['isPaused']){
if(this['alive']){
if(ig['input']['state']('click')||ig['input']['pressed']('fly'))ig['startRound']=!0x0;
!0x0==ig['startRound']?this['controls']():(this['timer']-=ig['system']['tick'],0x0>this['timer']&&(this['hoverUp']=this['hoverUp']?!0x1:!0x0,this['timer']=0x2),this['hoverUp']&&-0x28<this['vel']['y']?this['vel']['y']-=0.5:!this['hoverUp']&&0x28>this['vel']['y']&&(this['vel']['y']+=0.5));
0x32>this['pos']['x']&&0x2>ig['game']['getEntitiesByType'](EntityEnemy)['length']&&(ig['enemy']=ig['game']['spawnEntity'](EntityEnemy,0x532,this['pos']['y']));
this['pos']['x']<0x0-this['size']['x']&&this['kill']();

}!0x0==ig['EnemyCrash']?(this['pos']['y']+=0x5,this['particles']=!0x0):!this['alive']&&this['crash']&&0x26c>this['pos']['y']&&(this['pos']['y']+=0x5);
this['alive']||(this['vel']['y']=0x0);
this['pos']['y']>ig['globalFloor']&&(this['explosion']=ig['game']['spawnEntity'](EntityExplosion,this['pos']['x']-this['size']['x']/0x2,this['pos']['y']-this['size']['y']/0x2),this['explosion']['setScale'](1.5,1.5),this['setCpuScore'](),ig['game']['spawnEntity'](EntityGameScreenshake,0x0,0x0,{
'duration':0x2,'controller':this['controller']
}),this['kill']());
0x0>this['pos']['y']&&(this['alive']=!0x1,this['crash']=!0x0);

}
},'getDistance':function(){
return Math['pow'](this['pos']['x']-ig['player']['pos']['x'],0x1);

},'EnemyHeliAngle':function(){
ig['currentEnemyangle']=this['currentAnim']['angle'];
ig['isPaused']||(this['vel']['y']=0x0,this['vel']['x']=0x0);

},'hide':function(){

},'controls':function(){
ig['isPaused']&&(!0x0==ig['player']['alive']?(this['goDown']?(this['vel']['y']-=0xf,0.5>this['currentAnim']['angle']&&(this['currentAnim']['angle']+=0.6*Math['PI']*ig['system']['tick'])):!this['goDown']&&this['pos']['y']<ig['globalFloor']-0x64&&(this['vel']['y']+=0xf,-0.5<this['currentAnim']['angle']&&(this['currentAnim']['angle']+=-0.6*Math['PI']*ig['system']['tick'])),0x64>this['pos']['y']?this['goDown']=!0x1:this['pos']['y']>ig['globalFloor']-0x64&&(this['goDown']=!0x0),this['pos']['x']-=0xf0*ig['system']['tick']):this['vel']['y']=0x0);

},'particlesEffect':function(){
if(this['particles']){
var _0x377977=ig['system']['context'];
_0x377977['save']();
_0x377977['strokeStyle']='orange';
_0x377977['fillStyle']='orange';
_0x377977['fillRect'](this['pos']['x']+Math['floor'](0x3c*Math['random']()),this['pos']['y']+Math['floor'](0x28*Math['random']()),0x19,0x19);
_0x377977['strokeStyle']='yellow';
_0x377977['fillStyle']='yellow';
_0x377977['fillRect'](this['pos']['x']+Math['floor'](0x3c*Math['random']()),this['pos']['y']+Math['floor'](0x28*Math['random']()),0x19,0x19);
_0x377977['strokeStyle']='orange';
_0x377977['fillStyle']='orange';
_0x377977['fillRect'](this['pos']['x']+Math['floor'](0x3c*Math['random']()),this['pos']['y']+Math['floor'](0x28*Math['random']()),0x19,0x19);
_0x377977['strokeStyle']='yellow';
_0x377977['fillStyle']='yellow';
_0x377977['fillRect'](this['pos']['x']+Math['floor'](0x3c*Math['random']()),this['pos']['y']+Math['floor'](0x28*Math['random']()),0x19,0x19);
_0x377977['strokeStyle']='orange';
_0x377977['fillStyle']='orange';
_0x377977['fillRect'](this['pos']['x']+Math['floor'](0x3c*Math['random']()),this['pos']['y']+Math['floor'](0x28*Math['random']()),0x19,0x19);
_0x377977['strokeStyle']='yellow';
_0x377977['fillStyle']='yellow';
_0x377977['fillRect'](this['pos']['x']+Math['floor'](0x3c*Math['random']()),this['pos']['y']-Math['floor'](0x28*Math['random']()),0x14,0x14);
_0x377977['strokeStyle']='orange';
_0x377977['fillStyle']='orange';
_0x377977['fillRect'](this['pos']['x']+Math['floor'](0x3c*Math['random']()),this['pos']['y']-Math['floor'](0x28*Math['random']()),0x14,0x14);
_0x377977['strokeStyle']='gray';
_0x377977['fillStyle']='gray';
_0x377977['fillRect'](this['pos']['x']+0x14+Math['floor'](0x28*Math['random']()),this['pos']['y']-Math['floor'](0x50*Math['random']()),0x14,0x14);
_0x377977['strokeStyle']='gray';
_0x377977['fillStyle']='gray';
_0x377977['fillRect'](this['pos']['x']+0x14+Math['floor'](0x28*Math['random']()),this['pos']['y']-Math['floor'](0x50*Math['random']()),0xf,0xf);
_0x377977['strokeStyle']='gray';
_0x377977['fillStyle']='gray';
_0x377977['fillRect'](this['pos']['x']+0x14+Math['floor'](0x28*Math['random']()),this['pos']['y']-Math['floor'](0x28*Math['random']()),0xa,0xa);
_0x377977['strokeStyle']='gray';
_0x377977['fillStyle']='gray';
_0x377977['fillRect'](this['pos']['x']+0x14+Math['floor'](0x28*Math['random']()),this['pos']['y']-Math['floor'](0x28*Math['random']()),0xf,0xf);
_0x377977['restore']();

}
},'Randomizer':function(){
this['particles']&&(this['time']+=0x1,0xa<this['time']&&(this['time']=0x0,this['randomX']=Math['floor'](0x1e*Math['random']())));

},'angle':function(){
ig['EnemyAngle']=0.2<this['currentAnim']['angle']?'up':-0.2>this['currentAnim']['angle']?'down':'straight';

},'kill':function(){
this['parent']();
ig['globalCanrestart']=!0x0;

},'receiveDamage':function(_0x36a882,_0x13137a){
0x0!=this['vel']['y']&&(_0x13137a['alive']&&(this['alive']=_0x13137a['alive']=!0x1,_0x13137a['pos']['y']<this['pos']['y']&&(this['crash']=!0x0,ig['EnemyCrash']=!0x0,ig['enemyHit']=!0x0)),'bullet1'==_0x13137a['name']&&!ig['playerHit']&&(ig['enemyHit']=!0x0,this['alive']=!0x1,this['particles']=this['crash']=!0x0,ig['soundHandler']['sfxPlayer']['play']('hit')));

},'getCpuScore':function(){
var _0x50d455=ig['game']['load']('cpuscore');
null==_0x50d455&&(_0x50d455=0x0);
return _0x50d455;

},'setCpuScore':function(){
if(ig['pointsAdded']){
ig['pointsAdded']=!0x1;
var _0x121bef=this['getCpuScore']();
_0x121bef++;
ig['game']['save']('cpuscore',_0x121bef);
ig['soundHandler']['sfxPlayer']['play']('water_explosion');

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.buff')['requires']('impact.entity','impact.entity-pool')['defines'](function(){
EntityBuff=ig['Entity']['extend']({
'name':'buff1','_wmIgnore':!0x0,'size':{
'x':0x5a,'y':0x7c
},'type':ig['Entity']['TYPE']['NONE'],'checkAgainst':ig['Entity']['TYPE']['BOTH'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'canonTimer':new ig['Timer'](),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/bulletnew.png',0x5a,0x7c),'init':function(_0x128752,_0x2892c6,_0x3b6aef){
this['parent'](_0x128752,_0x2892c6,_0x3b6aef);
this['anims']['axis']=new ig['Animation'](this['animSheet'],0x1,[0x0]);
this['currentAnim']=this['anims']['axis'];
this['timer']=0x1;
this['hoverUp']=!0x0;

},'update':function(){
this['parent']();
ig['isPaused']?(this['timer']-=ig['system']['tick'],0x0>this['timer']&&(this['hoverUp']=this['hoverUp']?!0x1:!0x0,this['timer']=0x1),this['hoverUp']&&-0x14<this['vel']['y']?this['vel']['y']-=0.5:!this['hoverUp']&&0x14>this['vel']['y']&&(this['vel']['y']+=0.5)):this['vel']['y']=0x0;

},'reset':function(_0x4a2e27,_0x530609,_0x2872ab){
this['parent'](_0x4a2e27,_0x530609,_0x2872ab);

},'check':function(_0x23cac3){
'player'==_0x23cac3['name']&&(ig['PlayerBullet']+=0x2);
'enemy'==_0x23cac3['name']&&(ig['EnemyBullet']+=0x2);
ig['soundHandler']['sfxPlayer']['play']('buff');
this['kill']();

}
});
ig['EntityPool']['enableFor'](EntityBuff);
EntityBuff2=ig['Entity']['extend']({
'_wmIgnore':!0x0,'size':{
'x':0x5a,'y':0x7c
},'type':ig['Entity']['TYPE']['NONE'],'checkAgainst':ig['Entity']['TYPE']['BOTH'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'canonTimer':new ig['Timer'](),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/bulletnew.png',0x5a,0x7c),'init':function(_0x12a3b1,_0x2718ea,_0x10b241){
this['parent'](_0x12a3b1,_0x2718ea,_0x10b241);
this['anims']['axis']=new ig['Animation'](this['animSheet'],0x1,[0x0]);
this['currentAnim']=this['anims']['axis'];
this['timer']=0x1;
this['hoverUp']=!0x0;

},'update':function(){
this['parent']();
ig['isPaused']?(this['timer']-=ig['system']['tick'],0x0>this['timer']&&(this['hoverUp']=this['hoverUp']?!0x1:!0x0,this['timer']=0x1),this['hoverUp']&&-0x14<this['vel']['y']?this['vel']['y']-=0.5:!this['hoverUp']&&0x14>this['vel']['y']&&(this['vel']['y']+=0.5)):this['vel']['y']=0x0;

},'reset':function(_0x48a1b6,_0x67da80,_0x32cfb4){
this['parent'](_0x48a1b6,_0x67da80,_0x32cfb4);

},'check':function(_0x5b11a7){
'player'==_0x5b11a7['name']&&(ig['PlayerBullet']+=0x2);
'enemy'==_0x5b11a7['name']&&(ig['EnemyBullet']+=0x2);
ig['soundHandler']['sfxPlayer']['play']('buff');
this['kill']();

}
});
ig['EntityPool']['enableFor'](EntityBuff2);

});
ig['baked']=!0x0;
ig['module']('game.entities.text')['requires']('impact.entity')['defines'](function(){
EntityText=ig['Entity']['extend']({
'text':'','size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(255,\x20255,\x20255,\x200.5)','zIndex':0x2710,'init':function(_0x3ae397,_0x5c9e43,_0x109bc1){
this['parent'](_0x3ae397,_0x5c9e43,_0x109bc1);
'undefined'==typeof wm&&_0x109bc1&&(this['name']=_0x109bc1['name'],this['useLanguageFile']=_0x109bc1['useLanguageFile'],this['languageFileSectionName']=_0x109bc1['languageFileSectionName'],this['text']=eval(this['useLanguageFile'])?ig['game']['language']['selected'][this['languageFileSectionName']][_0x109bc1['text']]:_0x109bc1['text'],this['fontSize']=_0x109bc1['fontSize'],this['fontSize']||(this['fontSize']='24'),this['fontStyle']=_0x109bc1['fontStyle'],this['fontStyle']||(this['fontStyle']='Arial'),this['fontWeight']=_0x109bc1['fontWeight'],this['fontWeight']||(this['fontWeight']='bold'),this['fontColor']=_0x109bc1['fontColor'],this['fontColor']||(this['fontColor']='#fff'),this['backgroundBorderColor']=_0x109bc1['backgroundBorderColor'],this['backgroundColor']=_0x109bc1['backgroundColor'],this['backgroundHeight']=_0x109bc1['backgroundHeight']);

},'draw':function(){
this['parent']();
this['backgroundBorderColor']&&(ig['system']['context']['fillStyle']=this['backgroundBorderColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa-0x5,ig['system']['width'],this['backgroundHeight']+0xa));
this['backgroundColor']&&(ig['system']['context']['fillStyle']=this['backgroundColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa,ig['system']['width'],this['backgroundHeight']));
'undefined'==typeof wm&&(ig['system']['context']['fillStyle']=this['fontColor'],ig['system']['context']['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],ig['system']['context']['fillText'](this['text'],this['pos']['x']-ig['system']['context']['measureText'](this['text'])['width']/0x2,this['pos']['y']+this['size']['y']));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-restart')['requires']('impact.entity','game.entities.text','game.entities.buttons.button')['defines'](function(){
EntityButtonRestart=ig['Entity']['extend']({
'zIndex':0xcbe8,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/gameover/rematch-button.png',0x53,0x4f),'size':{
'x':0x53,'y':0x4f
},'init':function(_0x3988fe,_0x30fc45,_0x5c25dd){
this['parent'](_0x3988fe,_0x30fc45,_0x5c25dd);
this['addAnim']('idle',0x1,[0x0]);
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();
this['restart']();

},'offsetText':{
'x':0x0,'y':0x0
},'restart':function(){
var _0x3e875a=!0x1;
ig['input']['state']('click')&&(this['isKeyDown']=!0x0);
var _0x4f2dbf=this['tween']({
'pos':{
'y':this['pos']['y']+0x5
},'offsetText':{
'y':-0x5
}
},0.05),_0x5211cf=this['tween']({
'pos':{
'y':this['pos']['y']-0x5
},'offsetText':{
'y':0x0
}
},0.05,{
'onComplete':function(){
this['setPlayerScore']();
this['setCpuScore']();
ig['game']['director']['loadLevel'](ig['game']['director']['levels']['indexOf'](LevelGame));

}['bind'](this)
});
ig['input']['state']('click')&&(this['isKeyDown']=!0x0);
var _0x4d1047=ig['game']['io']['mouse']['getPos']();
!ig['input']['state']('click')&&this['isKeyDown']&&(this['isKeyDown']=!0x1,_0x4d1047['x']>this['pos']['x']&&_0x4d1047['x']<this['pos']['x']+this['size']['x']&&(_0x4d1047['y']>this['pos']['y']&&_0x4d1047['y']<this['pos']['y']+this['size']['y'])&&(_0x3e875a=!0x0));
_0x3e875a&&(ig['soundHandler']['sfxPlayer']['play']('click'),_0x4f2dbf['chain'](_0x5211cf),_0x4f2dbf['start']());

},'setPlayerScore':function(){
ig['game']['load']('playerscore');
ig['game']['save']('playerscore',0x0);

},'setCpuScore':function(){
ig['game']['load']('cpuscore');
ig['game']['save']('cpuscore',0x0);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-home')['requires']('impact.entity','game.entities.buttons.button','game.entities.text')['defines'](function(){
EntityButtonHome=EntityButton['extend']({
'zIndex':0xcbfc,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/settings/home-button.png',0x53,0x4f),'size':{
'x':0x53,'y':0x4f
},'init':function(_0x204538,_0x5cdada,_0x5906c2){
this['parent'](_0x204538,_0x5cdada,_0x5906c2);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();
this['home']();

},'clicked':function(){

},'offsetText':{
'x':0x0,'y':0x0
},'home':function(){
var _0x1a3dc1=!0x1;
ig['input']['state']('click')&&(this['isKeyDown1']=!0x0);
var _0x502b86=this['tween']({
'pos':{
'y':this['pos']['y']+0x5
},'offsetText':{
'y':-0x5
}
},0.05),_0x450664=this['tween']({
'pos':{
'y':this['pos']['y']
},'offsetText':{
'y':0x0
}
},0.05,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['levels']['indexOf'](LevelMenu));

}['bind'](this)
}),_0x290d7e=ig['game']['io']['mouse']['getPos']();
!ig['input']['state']('click')&&this['isKeyDown1']&&(this['isKeyDown1']=!0x1,_0x290d7e['x']>this['pos']['x']&&_0x290d7e['x']<this['pos']['x']+this['size']['x']&&(_0x290d7e['y']>this['pos']['y']&&_0x290d7e['y']<this['pos']['y']+this['size']['y'])&&(_0x1a3dc1=!0x0));
_0x1a3dc1&&(ig['soundHandler']['sfxPlayer']['play']('click'),ig['globalSettingsClicked']=!0x0,_0x502b86['chain'](_0x450664),_0x502b86['start']());

},'kill':function(){
this['parent']();

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.popup-controller')['requires']('impact.entity')['defines'](function(){
EntityPopupController=ig['Entity']['extend']({
'childArr':[],'spawnEntity':function(_0x534c45,_0xd1262e,_0xea280a,_0x5f30d7){
_0x534c45=ig['game']['spawnEntity'](_0x534c45,this['pos']['x']+_0xd1262e,this['pos']['y']+_0xea280a,_0x5f30d7);
_0x534c45['childX']=_0xd1262e;
_0x534c45['childY']=_0xea280a;
this['childArr']['push'](_0x534c45);
return _0x534c45;

},'kill':function(){
for(var _0x5268e1=this['childArr']['length']-0x1;
0x0<=_0x5268e1;
_0x5268e1--)this['childArr']['pop']()['kill']();
this['childArr']=null;
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.black-screen')['requires']('impact.entity')['defines'](function(){
EntityBlackScreen=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'zIndex':0x1f4,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/gameover/overlay.png',0x500,0x2d0),'init':function(_0x2895b8,_0x27fe52,_0x421e9f){
this['parent'](_0x2895b8,_0x27fe52,_0x421e9f);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.pause-controller')['requires']('impact.entity','plugins.io.storage-manager','impact.entity-pool','game.entities.controllers.popup-controller','game.entities.buttons.button-home','game.entities.ui.black-screen')['defines'](function(){
EntityPauseController=ig['Entity']['extend']({
'init':function(_0x3777de,_0xd4088d,_0x1a024d){
this['parent'](_0x3777de,_0xd4088d,_0x1a024d);
ig['game']['settingsController']=null;
ig['game']['pauseController']=this;
ig['game']['tutorialController']=null;
this['buttonSound']=ig['game']['spawnEntity'](EntityButtonSound,0.5*ig['system']['width']-119.5,0x109);
this['buttonMusic']=ig['game']['spawnEntity'](EntityButtonMusic,0.5*ig['system']['width']-119.5,0x172);
this['btnHome']=ig['game']['spawnEntity'](EntityButtonHome,0.5*ig['system']['width']-0x64,0x1e5,{
'controller':this
});
this['btnPlayPause']=ig['game']['spawnEntity'](EntityButtonPlayPause,0.5*ig['system']['width']+0x19,0x1e5,{
'controller':this
});
this['settingsTxt']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],0xc3,{
'zIndex':0x1450,'fontStyle':'built-titling-bd','fontSize':0x55,'fontColor':'#ffe383','text':''+_STRINGS['Game']['Paused']
});
this['blackBg']=ig['game']['spawnEntity'](EntityBlackScreen,0x0,0x0);
this['settingBox']=ig['game']['spawnEntity'](EntitySettingBox,0.5*ig['system']['realWidth']-0xea,0x50);
ig['game']['sortEntitiesDeferred']();

},'changeBGMVolume':function(_0x588d71){
ig['soundHandler']['bgmPlayer']['volume'](_0x588d71);
ig['game']['setMusicVolume'](_0x588d71);

},'changeSFXVolume':function(_0x2e5dc1){
ig['soundHandler']['sfxPlayer']['volume'](_0x2e5dc1);
ig['game']['setSoundVolume'](_0x2e5dc1);

},'update':function(){
this['parent']();
!0x1==ig['canPause']&&!0x1==ig['isPaused']&&(ig['isPaused']=!0x0,ig['globalSpeedMultiplier']=0x0,this['spawnButtons']());

},'spawnButtons':function(){

},'hidePausePanel':function(){
this['btnPlayPause']['kill']();
this['btnHome']['kill']();
this['buttonSound']['kill']();
this['buttonMusic']['kill']();
this['blackBg']['kill']();
this['settingBox']['kill']();
this['settingsTxt']['kill']();

}
});
ig['EntityPool']['enableFor'](EntityPauseController);

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-pause')['requires']('impact.entity','game.entities.buttons.button','impact.entity-pool','game.entities.controllers.pause-controller')['defines'](function(){
EntityButtonPause=EntityButton['extend']({
'gravityFactor':0x0,'type':ig['Entity']['TYPE']['NONE'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/paused/pause-btn.png',0x53,0x4f),'size':{
'x':0x53,'y':0x4f
},'init':function(_0x50f739,_0x149b43,_0x1096ec){
this['parent'](_0x50f739,_0x149b43,_0x1096ec);
this['addAnim']('idle',0x1,[0x0]);
ig['pauseClickable']=!0x0;

},'update':function(){
this['parent']();
this['pause']();

},'clicked':function(){
this['parent']();

},'clicking':function(){

},'offsetText':{
'x':0x0,'y':0x0
},'pause':function(){
var _0x5f6943=!0x1,_0x2794fd=ig['game']['io']['mouse']['getPos']();
ig['input']['state']('click')&&ig['pauseClickable']&&(this['isKeyDown']=!0x0,_0x2794fd['x']>this['pos']['x']&&_0x2794fd['x']<this['pos']['x']+this['size']['x']&&(_0x2794fd['y']>this['pos']['y']&&_0x2794fd['y']<this['pos']['y']+this['size']['y'])&&(ig['pauseClickable']=!0x1));
var _0x3df5e6=this['tween']({
'pos':{
'y':this['pos']['y']+0x5
},'offsetText':{
'y':-0x5
}
},0.05),_0x566673=this['tween']({
'pos':{
'y':this['pos']['y']-0x5
},'offsetText':{
'y':0x0
}
},0.05,{
'onComplete':function(){
this['pausePanel']=ig['game']['spawnEntity'](EntityPauseController,0x0,0x0,{

});
ig['isPaused']=!0x1;

}['bind'](this)
});
!ig['input']['state']('click')&&this['isKeyDown']&&(this['isKeyDown']=!0x1,_0x2794fd['x']>this['pos']['x']&&_0x2794fd['x']<this['pos']['x']+this['size']['x']&&(_0x2794fd['y']>this['pos']['y']&&_0x2794fd['y']<this['pos']['y']+this['size']['y'])&&(_0x5f6943=!0x0));
_0x5f6943&&(ig['soundHandler']['sfxPlayer']['play']('click'),_0x3df5e6['chain'](_0x566673),_0x3df5e6['start']());

},'released':function(){

}
});
ig['EntityPool']['enableFor'](EntityButtonPause);

});
ig['baked']=!0x0;
ig['module']('game.entities.game-screenshake')['requires']('impact.entity')['defines'](function(){
EntityGameScreenshake=ig['Entity']['extend']({
'duration':0.5,'strength':0x2,'init':function(_0x4f4852,_0x216f22,_0x35fb99){
this['parent'](_0x4f4852,_0x216f22,_0x35fb99);
this['initShock']();
0x1<ig['game']['getEntitiesByType'](EntityGameScreenshake)['length']&&this['kill']();

},'initShock':function(){
this['shockTimer']=new ig['Timer']();
this['shockTimer']['set'](this['duration']);

},'resetShock':function(){
this['shockTimer']=null;
ig['game']['screen']['x']=0x0;
ig['game']['screen']['y']=0x0;
ig['globalScreenX']=0x0;
ig['globalScreeny']=0x0;
this['kill']();

},'shock':function(){
var _0x5c3e33=this['shockTimer']['delta']();
-0.2>_0x5c3e33?(_0x5c3e33=this['strength']*Math['pow'](-_0x5c3e33/this['duration'],0x2),0.5<_0x5c3e33&&(ig['globalScreenX']=Math['random']()['map'](0x0,0x1,-_0x5c3e33,_0x5c3e33),ig['globalScreenY']=Math['random']()['map'](0x0,0x1,-_0x5c3e33,_0x5c3e33))):-0.2<=_0x5c3e33&&0x0>_0x5c3e33?(ig['globalScreenX']=this['lerp'](ig['globalScreenX'],0x0,0.5),ig['globalScreenY']=this['lerp'](ig['globalScreenY'],0x0,0.5)):0x0<=_0x5c3e33&&this['resetShock']();

},'lerp':function(_0x38f12b,_0x2e5c77,_0x1d810e){
return(0x1-_0x1d810e)*_0x38f12b+_0x1d810e*_0x2e5c77;

},'update':function(){
this['parent']();
this['shock']();

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.explosion')['requires']('impact.entity','game.entities.game-screenshake')['defines'](function(){
EntityExplosion=ig['Entity']['extend']({
'size':{
'x':0x88,'y':0x4d
},'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/explosion.png',0x80,0x7f),'init':function(_0x183f74,_0x213081,_0x19d2a9){
this['parent'](_0x183f74,_0x213081,_0x19d2a9);
this['anims']['explosion']=new ig['Animation'](this['animSheet'],0.1,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9],stop);
this['currentAnim']=this['anims']['explosion'];

},'update':function(){
this['parent']();

},'getCpuScore':function(){
var _0x134090=ig['game']['load']('cpuscore');
null==_0x134090&&(_0x134090=0x0);
return _0x134090;

},'getPlayerScore':function(){
var _0x22e6bd=ig['game']['load']('playerscore');
null==_0x22e6bd&&(_0x22e6bd=0x0);
return _0x22e6bd;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.winTrophy')['requires']('impact.entity')['defines'](function(){
EntityWinTrophy=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'zIndex':0x157c,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/gameover/win-trophy.png',0x298,0x19a),'init':function(_0x1890b4,_0x29fc1a,_0x3b312e){
this['parent'](_0x1890b4,_0x29fc1a,_0x3b312e);
this['addAnim']('idle',0x1,[0x0]);

},'mainMenuIn':function(){
this['scale']['y']=0x0;
this['scale']['x']=0x0;
this['tween']({
'scale':{
'x':0x1,'y':0x1,'anchor':'center'
}
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.loseTrophy')['requires']('impact.entity')['defines'](function(){
EntityLoseTrophy=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'zIndex':0x157c,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/gameover/lose-trophy.png',0x139,0x5d),'init':function(_0x11b321,_0x4fd2ef,_0x2ebd23){
this['parent'](_0x11b321,_0x4fd2ef,_0x2ebd23);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.tutorial-controller')['requires']('impact.entity','plugins.io.storage-manager','impact.entity-pool','game.entities.ui.black-screen')['defines'](function(){
EntityTutorialController=ig['Entity']['extend']({
'player':new ig['Image']('media/graphics/sprites/game/heli-a1.png',0x6e,0x64),'enemy':new ig['Image']('media/graphics/sprites/game/heli-b1.png',0x6e,0x64),'explosion':new ig['Image']('media/graphics/sprites/game/explosion.png',0x80,0x7f),'buff':new ig['Image']('media/graphics/sprites/game/bulletnew.png',0x5a,0x7c),'scorebox':new ig['Image']('media/graphics/sprites/game/gameplay/score-divider.png'),'ammo_indicator':new ig['Image']('media/graphics/sprites/game/gameplay/ammo-indicator.png'),'bullet':new ig['Image']('media/graphics/sprites/game/bullet.png'),'boundary':new ig['Image']('media/graphics/sprites/game/gameplay/boundary-wall.png'),'init':function(_0x4baa08,_0x454fdd,_0x3eadf7){
this['parent'](_0x4baa08,_0x454fdd,_0x3eadf7);
ig['game']['settingsController']=null;
ig['game']['pauseController']=null;
ig['game']['tutorialController']=this;
this['blackBg']=ig['game']['spawnEntity'](EntityBlackScreen,0x0,0x0);
this['state']=0x0;

},'update':function(){
this['parent']();
this['controls']();
this['stepState']();

},'draw':function(){
this['parent']();
this['drawTutorialText']();
this['drawTutorialSteps']();
this['drawTutorial']();

},'drawTutorial':function(){
var _0x43a232=ig['system']['context'];
0x0==this['state']?(_0x43a232['save'](),_0x43a232['globalAlpha']=0.5,_0x43a232['rotate'](-0xf*Math['PI']/0xb4),this['player']['draw'](0x96,0x226,0x0,0x0,0x6e,0x6e),_0x43a232['rotate'](-0x14*Math['PI']/0xb4),this['player']['draw'](0x3c,0x258,0x0,0x0,0x6e,0x6e),_0x43a232['restore'](),_0x43a232['save'](),_0x43a232['rotate'](-0x28*Math['PI']/0xb4),this['player']['draw'](0x96,0x258,0x0,0x0,0x6e,0x6e),_0x43a232['restore'](),_0x43a232['save'](),this['player']['draw'](0x96,0x1f4,0x0,0x0,0x6e,0x6e),_0x43a232['restore']()):0x1==this['state']?(_0x43a232['save'](),_0x43a232['rotate'](-0x28*Math['PI']/0xb4),this['player']['draw'](0x96,0x258,0x0,0x0,0x6e,0x6e),_0x43a232['restore'](),_0x43a232['save'](),_0x43a232['globalAlpha']=0.5,_0x43a232['rotate'](0xf*Math['PI']/0xb4),this['player']['draw'](0x2ee,0x64,0x0,0x0,0x6e,0x6e),_0x43a232['restore'](),_0x43a232['save'](),_0x43a232['globalAlpha']=0.5,_0x43a232['rotate'](0x19*Math['PI']/0xb4),this['player']['draw'](0x398,0x0,0x0,0x0,0x6e,0x6e),_0x43a232['restore'](),_0x43a232['save'](),_0x43a232['rotate'](0x1e*Math['PI']/0xb4),this['player']['draw'](0x41a,0x0,0x0,0x0,0x6e,0x6e),_0x43a232['restore']()):0x2==this['state']?(_0x43a232['save'](),_0x43a232['rotate'](-0xf*Math['PI']/0xb4),this['player']['draw'](0x96,0x226,0x0,0x0,0x6e,0x6e),_0x43a232['rotate'](-0x14*Math['PI']/0xb4),_0x43a232['globalAlpha']=0.5,this['player']['draw'](0x3c,0x258,0x0,0x0,0x6e,0x6e),_0x43a232['restore'](),_0x43a232['save'](),_0x43a232['rotate'](-0x28*Math['PI']/0xb4),this['explosion']['draw'](0x96,0x258,0x280,0x0,0x80,0x7f),_0x43a232['restore'](),this['boundary']['draw'](0x0,0x122,0x0,0x14,0x500,0x3c)):0x3==this['state']?(_0x43a232['save'](),_0x43a232['rotate'](0xf*Math['PI']/0xb4),this['player']['draw'](0x28a,0xf0,0x0,0x0,0x6e,0x6e),_0x43a232['restore'](),_0x43a232['save'](),_0x43a232['globalAlpha']=0.5,_0x43a232['rotate'](0x19*Math['PI']/0xb4),this['player']['draw'](0x334,0x8c,0x0,0x0,0x6e,0x6e),_0x43a232['restore'](),_0x43a232['save'](),_0x43a232['rotate'](-0x28*Math['PI']/0xb4),this['explosion']['draw'](0x96,0x3c0,0x280,0x0,0x80,0x7f),_0x43a232['restore']()):0x4==this['state']?(_0x43a232['save'](),this['player']['draw'](0x96,0x1f4,0x0,0x0,0x6e,0x6e),this['buff']['draw'](0x118,0x1cc,0x0,0x0,0x5a,0x7c),this['player']['draw'](0x1c2,0x1f4,0xdc,0x0,0x6e,0x6e),this['scorebox']['draw'](ig['system']['width']/0x2+156.5,0x1c2),this['ammo_indicator']['draw'](ig['system']['width']/0x2+0x82,0x1e0),this['ammo_indicator']['draw'](ig['system']['width']/0x2+0x64,0x1e0),_0x43a232['restore']()):0x5==this['state']?(_0x43a232['save'](),this['player']['draw'](0x1c2,0x1f4,0xdc,0x0,0x6e,0x6e),this['scorebox']['draw'](ig['system']['width']/0x2+156.5,0x17c),this['ammo_indicator']['draw'](ig['system']['width']/0x2+0x82,0x19a),_0x43a232['restore'](),_0x43a232['save'](),_0x43a232['scale'](-0.5,0.5),this['bullet']['draw'](-0x546,0x44c,0x0,0x0,0x28,0x14),_0x43a232['restore']()):0x6==this['state']&&(_0x43a232['save'](),_0x43a232['rotate'](-0x28*Math['PI']/0xb4),this['player']['draw'](0x96,0x258,0x0,0x0,0x6e,0x6e),_0x43a232['restore'](),_0x43a232['save'](),_0x43a232['translate'](0x258,0x96),_0x43a232['rotate'](0x14*Math['PI']/0xb4),_0x43a232['scale'](-0x1,0x1),this['enemy']['draw'](-0xc8,0xc8,0x0,0x0,0x6e,0x6e),_0x43a232['globalAlpha']=0.5,this['enemy']['draw'](-0xdc,0x12c,0x0,0x0,0x6e,0x6e),_0x43a232['restore'](),_0x43a232['save'](),this['explosion']['draw'](0x230,0x244,0x280,0x0,0x80,0x7f),_0x43a232['restore']());

},'drawTutorialText':function(){
var _0x1a7ed9=ig['system']['context'];
_0x1a7ed9['save']();
_0x1a7ed9['beginPath']();
_0x1a7ed9['font']='100px\x20built-titling-bd';
_0x1a7ed9['textAlign']='center';
_0x1a7ed9['fillStyle']='#FFFFFF';
_0x1a7ed9['fillText'](''+_STRINGS['Tutorial']['tutorial-1'],ig['system']['realWidth']/0x2,0x96);
_0x1a7ed9['restore']();

},'drawTutorialSteps':function(){
var _0x267af4=ig['system']['context'];
_0x267af4['save']();
_0x267af4['beginPath']();
_0x267af4['font']='60px\x20built-titling-bd';
_0x267af4['textAlign']='center';
_0x267af4['fillStyle']='#FFFFFF';
_0x267af4['fillText'](''+_STRINGS['Tutorial'][this['tutText']],ig['system']['realWidth']/0x2,0x118);
_0x267af4['restore']();

},'stepState':function(){
switch(this['state']){
case 0x0:this['tutText']='tutorial-2';
break;
case 0x1:this['tutText']='tutorial-3';
break;
case 0x2:this['tutText']='tutorial-4';
break;
case 0x3:this['tutText']='tutorial-5';
break;
case 0x4:this['tutText']='tutorial-6';
break;
case 0x5:this['tutText']='tutorial-7';
break;
case 0x6:this['tutText']='tutorial-8';
break;
case 0x7:this['tutText']='tutorial-9';
break;
case 0x8:this['setTutorial'](),ig['game']['director']['loadLevel'](ig['game']['director']['levels']['indexOf'](LevelGame));

}
},'controls':function(){
if(ig['input']['state']('click')||ig['input']['pressed']('fly'))this['isKeyDown']=!0x0;
!ig['input']['state']('click')&&this['isKeyDown']&&(this['isKeyDown']=!0x1,this['state']++);

},'getTutorial':function(){
var _0x394edb=ig['game']['load']('tutorial');
null==_0x394edb&&(_0x394edb=!0x1);
return _0x394edb;

},'setTutorial':function(){
this['getTutorial']();
ig['game']['save']('tutorial',!0x0);
ig['tutorialDone']=!0x0;

}
});
ig['EntityPool']['enableFor'](EntityTutorialController);

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.game.player','game.entities.game.enemy','game.entities.game.buff','game.entities.buttons.button-restart','game.entities.buttons.button-home','game.entities.buttons.button-pause','game.entities.game.explosion','game.entities.ui.winTrophy','game.entities.ui.loseTrophy','game.entities.controllers.tutorial-controller')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'zIndex':-0xa,'size':{
'x':0x528,'y':0x2ee
},'bg':new ig['Image']('media/graphics/sprites/game/background.png'),'scorebox':new ig['Image']('media/graphics/sprites/game/gameplay/score-divider.png'),'ammo_indicator':new ig['Image']('media/graphics/sprites/game/gameplay/ammo-indicator.png'),'boundary':new ig['Image']('media/graphics/sprites/game/gameplay/boundary-wall.png'),'castTimer':new ig['Timer'](),'castRate':0.3,'score':0x0,'init':function(_0x3b0fb7,_0xbd61c6,_0x2c6fd7){
this['parent'](_0x3b0fb7,_0xbd61c6,_0x2c6fd7);
ig['globalCanrestart']=!0x1;
ig['globalFloor']=0x258;
ig['startRound']=!0x1;
ig['PlayerBullet']=0x0;
ig['EnemyBullet']=0x0;
this['goal']=0xa;
this['gameOver']=!0x1;
this['spawnEntities']();
this['spawnPauseBtn']();
this['bulletTimer2']=this['bulletTimer1']=0x0;
this['ticker']=0x2;
ig['PlayersCrash']=!0x1;
ig['EnemyCrash']=!0x1;
ig['pointsAdded']=!0x0;
this['timer']=0x2;
this['messageTimer']=0.5;
ig['playerHit']=!0x1;
ig['enemyHit']=!0x1;
ig['globalScreenX']=0x0;
ig['globalScreenY']=0x0;
this['spawnTutorial']=!0x1;
ig['drawTimer']=0x5;
ig['globalDraw']=!0x1;

},'update':function(){
this['parent']();
this['endGame']();
this['respawnBullets']();
this['drawScores']();
this['tutorial']();
if(0x0==ig['game']['getEntitiesByType'](EntityPlayer)['length']||0x0==ig['game']['getEntitiesByType'](EntityEnemy)['length']||!ig['player']['alive'])this['timer']-=ig['system']['tick'],0x0>this['timer']&&!(this['getPlayerScore']()==this['goal']||this['getCpuScore']()==this['goal'])&&ig['game']['director']['loadLevel'](ig['game']['director']['levels']['indexOf'](LevelGame));

},'draw':function(){
this['parent']();
this['drawBackground']();
this['drawEndmessage']();
this['drawStartmessage']();
this['drawAmmoIndicator']();
this['drawMessage']();
this['boundary']['draw'](0x0,-0x14);

},'drawAmmoIndicator':function(){
for(var _0x5631c4=ig['system']['width']/0x2-0xaa,_0x3fb7d3=ig['system']['width']/0x2+0xa0,_0x1596c6=0x0;
_0x1596c6<ig['PlayerBullet'];
_0x1596c6++)ig['PlayerBullet']>_0x1596c6?this['ammo_indicator']['draw'](_0x5631c4,0x3e):this['kill'](),_0x5631c4+=this['ammo_indicator']['width']-0x28;
for(_0x1596c6=0x0;
_0x1596c6<ig['EnemyBullet'];
_0x1596c6++)ig['EnemyBullet']>_0x1596c6?this['ammo_indicator']['draw'](_0x3fb7d3,0x3e):this['kill'](),_0x3fb7d3+=this['ammo_indicator']['width']+0x3;

},'drawBackground':function(){
var _0x2135c0=ig['system']['context'];
_0x2135c0['save']();
_0x2135c0['beginPath']();
_0x2135c0['globalAlpha']=0x1;
this['bg']['draw'](-ig['globalScreenX']-0x14,-ig['globalScreenY']);
ig['tutorialDone']?(this['scorebox']['draw'](ig['system']['width']/0x2-156.5,0x32),this['cpuscoretxt']['pos']['x']=0x2c6,this['playerscoretxt']['pos']['x']=0x23a,this['btnPause']['pos']['x']=0x47e):(this['cpuscoretxt']['pos']['x']=-0x2c6,this['playerscoretxt']['pos']['x']=-0x23a);
_0x2135c0['restore']();

},'tutorial':function(){
!ig['tutorialDone']&&!this['spawnTutorial']&&(this['tutorialEntity']=ig['game']['spawnEntity'](EntityTutorialController,0x0,0x0),this['spawnTutorial']=!0x0);

},'drawScores':function(){
this['cpuscoretxt']['text']=this['getPlayerScore']();
this['playerscoretxt']['text']=this['getCpuScore']();

},'drawStartmessage':function(){
if(ig['tutorialDone']&&!ig['startRound'])if(this['messageTimer']-=ig['system']['tick'],0x0<this['messageTimer']){
var _0x9506c8=ig['system']['context'];
_0x9506c8['save']();
_0x9506c8['beginPath']();
_0x9506c8['font']='bold\x20100px\x20built-titling-bd';
_0x9506c8['textAlign']='center';
_0x9506c8['fillStyle']='#FFFFFF';
_0x9506c8['fillText'](''+_STRINGS['Game']['holdtostart'],ig['system']['realWidth']/0x2,ig['system']['realHeight']/0x3+0x64);
_0x9506c8['restore']();

}else-0.5>this['messageTimer']&&(this['messageTimer']=0.5);

},'drawMessage':function(){
if(ig['globalDraw']){
var _0x12c5ae=ig['system']['context'];
_0x12c5ae['save']();
_0x12c5ae['beginPath']();
_0x12c5ae['font']='bold\x20100px\x20built-titling-bd';
_0x12c5ae['textAlign']='center';
_0x12c5ae['fillStyle']='#FFFFFF';
_0x12c5ae['fillText'](''+_STRINGS['Game']['DRAW'],ig['system']['realWidth']/0x2,ig['system']['realHeight']/0x3+0x64);
_0x12c5ae['restore']();

}
},'drawEndmessage':function(){
var _0x217a7e=ig['system']['context'];
_0x217a7e['save']();
_0x217a7e['beginPath']();
_0x217a7e['font']='bold\x20100px\x20built-titling-bd';
_0x217a7e['textAlign']='center';
_0x217a7e['fillStyle']='white';
!this['youLost']&&this['gameOver']?(this['winText']['text']=_STRINGS['Game']['win'],this['pos']['x']>0x500-this['size']['x']&&0x1>ig['game']['getEntitiesByType'](EntityWinTrophy)['length']&&(this['trophyWin']=ig['game']['spawnEntity'](EntityWinTrophy,ig['system']['width']/0x2-0x14c,0x78),this['winTrophyTween']()),this['endScoreTxt']=ig['game']['spawnEntity'](EntityText,ig['system']['realWidth']/0x2,ig['system']['realHeight']/0x3+0x50,{
'zIndex':0xd7a0,'fontStyle':'built-titling-bd','fontColor':'white','fontSize':0x64,'text':''
}),this['btnPause']['kill']()):this['youLost']&&this['gameOver']&&(this['winText']['text']=_STRINGS['Game']['lost'],this['winText']['pos']['y']=0x104,this['finalscoretxt']['text']=_STRINGS['Game']['finalscore'],this['pos']['x']>0x500-this['size']['x']&&0x1>ig['game']['getEntitiesByType'](EntityLoseTrophy)['length']&&(this['trophyLose']=ig['game']['spawnEntity'](EntityLoseTrophy,ig['system']['width']/0x2-156.5,ig['system']['realHeight']/0x2),this['endScoreTxt']=ig['game']['spawnEntity'](EntityText,ig['system']['realWidth']/0x2,ig['system']['realHeight']/0x2+0x2d,{
'zIndex':0xd7a0,'fontStyle':'built-titling-bd','fontColor':'white','fontSize':0x50,'text':this['getCpuScore']()
}),this['loseTrophyTween']()),this['btnPause']['kill']());
_0x217a7e['restore']();

},'winTrophyTween':function(){
var _0x3ff8cc=new Vector2(this['trophyWin']['pos']['x'],this['trophyWin']['pos']['y']);
this['trophyWin']['pos']['y']=-0x3e8;
this['trophyWin']['pos']['x']=ig['system']['width']/0x2-0x14c;
this['trophyWin']['tween']({
'pos':{
'x':_0x3ff8cc['x'],'y':_0x3ff8cc['y']
}
},0.8,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'loseTrophyTween':function(){
var _0x2a3143=new Vector2(this['trophyLose']['pos']['x'],this['trophyLose']['pos']['y']);
this['trophyLose']['pos']['y']=-0x3e8;
this['trophyLose']['pos']['x']=ig['system']['realWidth']/0x2;
this['endScoreTxt']['pos']['y']=-0x3e8;
this['trophyLose']['tween']({
'pos':{
'x':_0x2a3143['x'],'y':_0x2a3143['y']
}
},0.8,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();
this['endScoreTxt']['tween']({
'pos':{
'x':this['endScoreTxt']['x'],'y':ig['system']['realHeight']/0x2+0x2d
}
},0.8,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'spawnEntities':function(){
ig['player']=ig['game']['spawnEntity'](EntityPlayer,0xbe,0xfa);
ig['enemy']=ig['game']['spawnEntity'](EntityEnemy,0x3e8,0x15e);
ig['player']['setScale'](0.8,0.8);
ig['enemy']['setScale'](0.8,0.8);
this['buff']=ig['game']['spawnEntity'](EntityBuff,0x1e0,Math['floor'](Math['random']()*(ig['globalFloor']-0x64-0x64+0x1)+0x64));
this['buff2']=ig['game']['spawnEntity'](EntityBuff2,0x2bc,Math['floor'](Math['random']()*(ig['globalFloor']-0x64-0x64+0x1)+0x64));
this['playerscoretxt']=ig['game']['spawnEntity'](EntityText,0x258,0x5f,{
'zIndex':0xc8,'fontStyle':'built-titling-bd','fontColor':'white','fontSize':0x50,'text':''
});
this['cpuscoretxt']=ig['game']['spawnEntity'](EntityText,0x2bc,0x5f,{
'zIndex':0xc8,'fontStyle':'built-titling-bd','fontColor':'white','fontSize':0x50,'text':''
});
ig['tutorialDone']||(ig['player']['pos']['x']=-0x3e8,ig['enemy']['pos']['x']=-0x3e8,this['buff']['pos']['x']=-0x5dc,this['buff2']['pos']['x']=-0x5dc);

},'respawnBullets':function(){
ig['isPaused']&&!0x0!=this['gameOver']&&(0x1>ig['game']['getEntitiesByType'](EntityBuff)['length']&&(this['bulletTimer1']+=ig['system']['tick'],0x4<this['bulletTimer1']&&(this['bulletTimer1']=0x0,ig['game']['spawnEntity'](EntityBuff,0x1e0,Math['floor'](Math['random']()*(ig['globalFloor']-0x64-0x64+0x1)+0x64)))),0x1>ig['game']['getEntitiesByType'](EntityBuff2)['length']&&(this['bulletTimer2']+=ig['system']['tick'],0x4<this['bulletTimer2']&&(this['bulletTimer2']=0x0,ig['game']['spawnEntity'](EntityBuff2,0x2bc,Math['floor'](Math['random']()*(ig['globalFloor']-0x64-0x64+0x1)+0x64)))));

},'endGame':function(){
if((this['getPlayerScore']()==this['goal']||this['getCpuScore']()==this['goal'])&&!0x1==this['gameOver'])this['youLost']=this['getCpuScore']()>this['getPlayerScore']()?!0x1:!0x0,this['spawnButtons']();

},'spawnButtons':function(){
this['ticker']-=ig['system']['tick'];
0x0>=this['ticker']&&(console['log']('you\x20can\x20restart'),this['blackBg']=ig['game']['spawnEntity'](EntityBlackScreen,0x0,0x0),this['winText']=ig['game']['spawnEntity'](EntityText,ig['system']['realWidth']/0x2,0xaa,{
'zIndex':0xd7a0,'fontStyle':'built-titling-bd','fontColor':'#ffe383','fontSize':0x64,'text':''
}),this['finalscoretxt']=ig['game']['spawnEntity'](EntityText,ig['system']['realWidth']/0x2,0x136,{
'zIndex':0xd7a0,'fontStyle':'built-titling-bd','fontColor':'#ffe383','fontSize':0x32,'text':''
}),this['getPlayerScore']()>this['getCpuScore']()?ig['soundHandler']['sfxPlayer']['play']('lose'):ig['soundHandler']['sfxPlayer']['play']('victory'),this['btnRestart']=ig['game']['spawnEntity'](EntityButtonRestart,0.5*ig['system']['width']+0x19,0x208,{
'controller':this
}),this['btnHome']=ig['game']['spawnEntity'](EntityButtonHome,0.5*ig['system']['width']-0x64,0x208,{
'controller':this
}),this['gameOver']=!0x0);

},'spawnPauseBtn':function(){
this['btnPause']=ig['game']['spawnEntity'](EntityButtonPause,0x47e,0x19,{
'controller':this
});
ig['tutorialDone']||(this['btnPause']['pos']['y']=-0x3e8);

},'getPlayerScore':function(){
var _0x43f22d=ig['game']['load']('playerscore');
null==_0x43f22d&&(_0x43f22d=0x0);
return _0x43f22d;

},'getCpuScore':function(){
var _0x220adf=ig['game']['load']('cpuscore');
null==_0x220adf&&(_0x220adf=0x0);
return _0x220adf;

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
ig['module']('game.entities.others.marketjs-entity')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityMarketjsEntity=ig['Entity']['extend']({
'idleSheetInfo':null,'scaling':!0x1,'bodyScale':0x1,'init':function(_0x1741cc,_0x29458b,_0x1dca54){
null!=this['idleSheetInfo']&&(this['setSpriteSheet']('idle'),this['setSize']('idle'));
this['parent'](_0x1741cc,_0x29458b,_0x1dca54);

},'setSpriteSheet':function(_0x49b5bb){
this[_0x49b5bb+'Sheet']=new ig['AnimationSheet'](this[_0x49b5bb+'SheetInfo']['sheetImage']['path'],this[_0x49b5bb+'SheetInfo']['sheetImage']['width']/this[_0x49b5bb+'SheetInfo']['sheetX'],this[_0x49b5bb+'SheetInfo']['sheetImage']['height']/this[_0x49b5bb+'SheetInfo']['sheetY']);

},'setSize':function(_0x445677){
this['size']['x']=this[_0x445677+'SheetInfo']['sheetImage']['width']/this[_0x445677+'SheetInfo']['sheetX'];
this['size']['y']=this[_0x445677+'SheetInfo']['sheetImage']['height']/this[_0x445677+'SheetInfo']['sheetY'];

},'update':function(){
this['parent']();
!0x0==this['scaling']&&this['setScale'](this['bodyScale'],this['bodyScale']);

},'setTopMiddlePosition':function(_0x5a3497,_0x24f64a){
this['pos']['x']=_0x5a3497-this['size']['x']/0x2;
this['pos']['y']=_0x24f64a;

},'getTopMiddlePosition':function(){
var _0x2ec138=new Vector2();
_0x2ec138['x']=this['pos']['x']+this['size']['x']/0x2;
_0x2ec138['y']=this['pos']['y'];
return _0x2ec138;

},'setMiddlePosition':function(_0x515082,_0x50a9f5){
this['pos']['x']=_0x515082-this['size']['x']/0x2;
this['pos']['y']=_0x50a9f5-this['size']['y']/0x2;

},'getMiddlePosition':function(){
var _0x4b4075=new Vector2();
_0x4b4075['x']=this['pos']['x']+this['size']['x']/0x2;
_0x4b4075['y']=this['pos']['y']+this['size']['y']/0x2;
return _0x4b4075;

},'setBottomMiddlePosition':function(_0xf15d12,_0x49b696){
this['pos']['x']=_0xf15d12-this['size']['x']/0x2;
this['pos']['y']=_0x49b696-this['size']['y'];

},'getBottomMiddlePosition':function(){
var _0x2b6344=new Vector2();
_0x2b6344['x']=this['pos']['x']+this['size']['x']/0x2;
_0x2b6344['y']=this['pos']['y']+this['size']['y'];
return _0x2b6344;

},'stringPosition':function(){
return'pos:\x20{
'+this['pos']['x']+',\x20'+this['pos']['y']+'
}';

},'stringSize':function(){
return'size:\x20{
'+this['size']['x']+',\x20'+this['size']['y']+'
}';

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.menu.game-title')['requires']('game.entities.others.marketjs-entity')['defines'](function(){
EntityGameTitle=EntityMarketjsEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/sprites/main-menu/logo.png'),'sheetX':0x1,'sheetY':0x1
},'init':function(_0x4d0208,_0x5b9f4b,_0x337b29){
this['parent'](_0x4d0208,_0x5b9f4b,_0x337b29);
this['currentAnim']=this['idle']=new ig['Animation'](this['idleSheet'],0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-play')['requires']('impact.entity','game.entities.text','game.entities.buttons.button')['defines'](function(){
EntityButtonPlay=EntityButton['extend']({
'zIndex':0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/main-menu/play-btn.png',0x98,0x90),'size':{
'x':0x98,'y':0x90
},'init':function(_0x203581,_0x413afc,_0x4ae763){
this['parent'](_0x203581,_0x413afc,_0x4ae763);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();
!0x0==ig['globalCanBeClicked']&&!0x1==ig['globalSettingsClicked']&&this['play']();

},'offsetText':{
'x':0x0,'y':0x0
},'play':function(){
var _0x1dc600=!0x1,_0x324f6d=this['tween']({
'pos':{
'y':this['pos']['y']+0x5
},'offsetText':{
'y':-0x5
}
},0.05),_0x38d4f1=this['tween']({
'pos':{
'y':this['pos']['y']-0x5
},'offsetText':{
'y':0x0
}
},0.05,{
'onComplete':function(){
this['setPlayerScore']();
this['setCpuScore']();
ig['game']['director']['loadLevel'](ig['game']['director']['levels']['indexOf'](LevelGame));

}['bind'](this)
});
ig['input']['state']('click')&&(this['isKeyDown']=!0x0);
var _0x20ac9b=ig['game']['io']['mouse']['getPos']();
!ig['input']['state']('click')&&this['isKeyDown']&&(this['isKeyDown']=!0x1,_0x20ac9b['x']>this['pos']['x']&&_0x20ac9b['x']<this['pos']['x']+this['size']['x']&&(_0x20ac9b['y']>this['pos']['y']&&_0x20ac9b['y']<this['pos']['y']+this['size']['y'])&&(_0x1dc600=!0x0));
_0x1dc600&&(ig['soundHandler']['sfxPlayer']['play']('click'),_0x324f6d['chain'](_0x38d4f1),_0x324f6d['start']());

},'setPlayerScore':function(){
ig['game']['load']('playerscore');
ig['game']['save']('playerscore',0x0);

},'setCpuScore':function(){
ig['game']['load']('cpuscore');
ig['game']['save']('cpuscore',0x0);

}
});
EntityButtonPlayPause=EntityButton['extend']({
'type':ig['Entity']['TYPE']['NONE'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/paused/resume-btn.png',0x53,0x4f),'size':{
'x':0x53,'y':0x4f
},'init':function(_0x39587d,_0x1ff3f9,_0x555783){
this['parent'](_0x39587d,_0x1ff3f9,_0x555783);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();
this['play']();

},'offsetText':{
'x':0x0,'y':0x0
},'play':function(){
var _0x4cbb13=!0x1,_0x48e971=this['tween']({
'pos':{
'y':this['pos']['y']+0x5
},'offsetText':{
'y':-0x5
}
},0.05),_0x1b5a5c=this['tween']({
'pos':{
'y':this['pos']['y']-0x5
},'offsetText':{
'y':0x0
}
},0.05,{
'onComplete':function(){
ig['canPause']=!0x0;
ig['isPaused']=!0x0;
ig['pauseClickable']=!0x0;
this['controller']['hidePausePanel']();

}['bind'](this)
});
ig['input']['state']('click')&&(this['isKeyDown']=!0x0);
var _0x31f91a=ig['game']['io']['mouse']['getPos']();
!ig['input']['state']('click')&&this['isKeyDown']&&(this['isKeyDown']=!0x1,_0x31f91a['x']>this['pos']['x']&&_0x31f91a['x']<this['pos']['x']+this['size']['x']&&(_0x31f91a['y']>this['pos']['y']&&_0x31f91a['y']<this['pos']['y']+this['size']['y'])&&(_0x4cbb13=!0x0));
_0x4cbb13&&(ig['soundHandler']['sfxPlayer']['play']('click'),_0x48e971['chain'](_0x1b5a5c),_0x48e971['start']());

},'clicked':function(){
this['parent']();

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-setting')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityButtonSetting=EntityButton['extend']({
'zIndex':0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/main-menu/settings-btn.png',0x53,0x4f),'size':{
'x':0x53,'y':0x4f
},'init':function(_0x34bf15,_0x55c9b9,_0x4438e0){
this['parent'](_0x34bf15,_0x55c9b9,_0x4438e0);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();
!0x1==ig['globalSettingsClicked']&&this['setting']();

},'ready':function(){

},'clicked':function(){

},'clicking':function(){

},'offsetText':{
'x':0x0,'y':0x0
},'setting':function(){
var _0x338975=!0x1,_0xb4243c=this['tween']({
'pos':{
'y':this['pos']['y']+0x5
},'offsetText':{
'y':-0x5
}
},0.05),_0x350555=this['tween']({
'pos':{
'y':this['pos']['y']
},'offsetText':{
'y':0x0
}
},0.05,{
'onComplete':function(){
this['pausePanel']=ig['game']['spawnEntity'](EntitySettingsController,0x0,0x0,{

});
ig['globalSettingsClicked']=!0x0;

}['bind'](this)
});
ig['input']['state']('click')&&(this['isKeyDown']=!0x0);
var _0x2c7e22=ig['game']['io']['mouse']['getPos']();
!ig['input']['state']('click')&&this['isKeyDown']&&(this['isKeyDown']=!0x1,_0x2c7e22['x']>this['pos']['x']&&_0x2c7e22['x']<this['pos']['x']+this['size']['x']&&(_0x2c7e22['y']>this['pos']['y']&&_0x2c7e22['y']<this['pos']['y']+this['size']['y'])&&(_0x338975=!0x0));
_0x338975&&(ig['soundHandler']['sfxPlayer']['play']('click'),_0xb4243c['chain'](_0x350555),_0xb4243c['start']());

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.setting-box')['requires']('impact.entity')['defines'](function(){
EntitySettingBox=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'zIndex':0x226,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/common/menu-panel.png',0x1d4,0x23f),'init':function(_0x3bf724,_0x3c98d7,_0x2a2296){
this['parent'](_0x3bf724,_0x3c98d7,_0x2a2296);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-music')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonMusic=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'zIndex':0x2711,'size':{
'x':0xef,'y':0x4e
},'animSheet':new ig['AnimationSheet']('media/graphics/sprites/settings/music-off-on.png',0xef,0x4e),'mutetest':!0x1,'name':'soundtest','init':function(_0x447a0c,_0x2e07a8,_0x2fba8f){
this['parent'](_0x447a0c,_0x2e07a8,_0x2fba8f);
ig['global']['wm']||(this['addAnim']('Unmute',0x1,[0x0]),this['addAnim']('Mute',0x1,[0x1]));

},'update':function(){
this['parent']();
this['hello']();

},'draw':function(){
this['parent']();
this['currentAnim']=0.5>ig['game']['getMusicVolume']()?this['anims']['Mute']:this['anims']['Unmute'];

},'offsetText':{
'x':0x0,'y':0x0
},'hello':function(){
var _0x43ba3e=!0x1;
ig['input']['state']('click')&&(this['isKeyDown1']=!0x0);
var _0x3e7be9=this['tween']({
'pos':{
'y':this['pos']['y']
},'offsetText':{
'y':-0x5
}
},0.05),_0x36a70d=this['tween']({
'pos':{
'y':this['pos']['y']
},'offsetText':{
'y':0x0
}
},0.05,{
'onComplete':function(){
console['log']('pressed');
0.5>ig['game']['getMusicVolume']()?(console['log']('unmute'),ig['soundHandler']['unmuteBGM'](!0x0),this['mutetest']=!0x1,ig['game']['setMusicVolume'](0.8),ig['soundHandler']['bgmPlayer']['volume'](0.8)):(console['log']('mute'),ig['soundHandler']['muteBGM'](!0x0),this['mutetest']=!0x0,ig['game']['setMusicVolume'](0x0),ig['soundHandler']['bgmPlayer']['volume'](0x0));

}['bind'](this)
}),_0x1e4b1a=ig['game']['io']['mouse']['getPos']();
!ig['input']['state']('click')&&this['isKeyDown1']&&(this['isKeyDown1']=!0x1,_0x1e4b1a['x']>this['pos']['x']&&_0x1e4b1a['x']<this['pos']['x']+this['size']['x']&&(_0x1e4b1a['y']>this['pos']['y']&&_0x1e4b1a['y']<this['pos']['y']+this['size']['y'])&&(_0x43ba3e=!0x0));
_0x43ba3e&&(_0x3e7be9['chain'](_0x36a70d),_0x3e7be9['start']());

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.settings-controller')['requires']('impact.entity','plugins.io.storage-manager','impact.entity-pool','game.entities.controllers.popup-controller','game.entities.buttons.button-home','game.entities.ui.black-screen','game.entities.ui.setting-box','game.entities.buttons.button-music')['defines'](function(){
EntitySettingsController=ig['Entity']['extend']({
'init':function(_0x195aa1,_0x529d08,_0x4ca947){
this['parent'](_0x195aa1,_0x529d08,_0x4ca947);
ig['game']['settingsController']=this;
ig['game']['pauseController']=null;
ig['game']['tutorialController']=null;
this['buttonSound']=ig['game']['spawnEntity'](EntityButtonSound,0.5*ig['system']['width']-119.5,0xf0);
this['buttonMusic']=ig['game']['spawnEntity'](EntityButtonMusic,0.5*ig['system']['width']-119.5,0x17c);
this['btnHome']=ig['game']['spawnEntity'](EntityButtonHome,0.5*ig['system']['width']-41.5,0x1f4,{
'controller':this
});
this['settingsTxt']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['realWidth'],0xb4,{
'zIndex':0x1450,'fontStyle':'built-titling-bd','fontSize':0x55,'fontColor':'#ffe383','text':''+_STRINGS['Game']['Settings']
});
this['blackBg']=ig['game']['spawnEntity'](EntityBlackScreen,0x0,0x0);
this['settingBox']=ig['game']['spawnEntity'](EntitySettingBox,0.5*ig['system']['realWidth']-0xea,0x50);
ig['game']['sortEntitiesDeferred']();

},'changeBGMVolume':function(_0x18a738){
ig['soundHandler']['bgmPlayer']['volume'](_0x18a738);
ig['game']['setMusicVolume'](_0x18a738);

},'changeSFXVolume':function(_0x3dd890){
ig['soundHandler']['sfxPlayer']['volume'](_0x3dd890);
ig['game']['setSoundVolume'](_0x3dd890);

},'update':function(){
this['parent']();

},'hideSettingPanel':function(){
this['btnHome']['kill']();
this['blackBg']['kill']();
this['settingBox']['kill']();
this['musicSliderBg']['kill']();
this['soundSliderBg']['kill']();

}
});
ig['EntityPool']['enableFor'](EntitySettingsController);

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.menu-controller')['requires']('game.entities.menu.game-title','game.entities.buttons.button-play','game.entities.buttons.button-setting','game.entities.buttons.button-more-games','game.entities.controllers.settings-controller')['defines'](function(){
EntityMenuController=ig['Entity']['extend']({
'zIndex':-0xa,'size':{
'x':0x528,'y':0x2ee
},'bg':new ig['Image']('media/graphics/sprites/game/background.png'),'rWidth':null,'rHeight':null,'rHeightH':null,'rWidthH':null,'menuOpened':'mainmenu','menuList':['mainmenu','settings'],'init':function(_0x20ddde,_0x5d207e,_0x200dc1){
this['parent'](_0x20ddde,_0x5d207e,_0x200dc1);
ig['globalSettingsClicked']=!0x1;
ig['game']['gravity']=0x0;
ig['globalShopClicked']=!0x1;
if(!ig['global']['wm']){
this['rWidth']=ig['system']['realWidth'];
this['rHeight']=ig['system']['realHeight'];
this['rHeightH']=this['rHeight']/0x2;
this['rWidthH']=this['rWidth']/0x2;
_0x20ddde=0.3*this['rHeight'];
_0x5d207e=0.6*this['rHeight'];
_0x200dc1=0.81*this['rHeight'];
var _0x456d36=0.81*this['rHeight'];
this['title']=ig['game']['spawnEntity'](EntityGameTitle,0x0,0x0,{
'controller':this
});
this['title']['setMiddlePosition'](this['rWidthH'],_0x20ddde+0x64);
this['btnPlay']=ig['game']['spawnEntity'](EntityButtonPlay,0x0,0x0,{
'controller':this
});
this['btnPlay']['setMiddlePosition'](this['rWidthH'],_0x5d207e+0xa0);
this['btnSettings']=ig['game']['spawnEntity'](EntityButtonSetting,0x0,0x0,{
'controller':this
});
this['btnSettings']['setMiddlePosition'](0.5*this['rWidth']-0x87,_0x200dc1+0x28);
_SETTINGS['MoreGames']['Enabled']&&(this['btnMoreGames']=ig['game']['spawnEntity'](EntityButtonMoreGames,0x0,0x0,{
'controller':this
}),this['btnMoreGames']['setMiddlePosition'](0.5*this['rWidth']+0x87,_0x456d36+0x28),this['btnMoreGames']['setButtonLink']());
this['mainMenuIn']();
ig['tutorialDone']=this['getTutorial']();
this['btn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x14,0x19,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen.png'),'exitImage':new ig['Image']('media/graphics/misc/full-screen-exit.png')
});

}ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
this['bg']['draw'](-ig['game']['screen']['x']-0x14,-ig['game']['screen']['y']);

},'getTutorial':function(){
var _0x20c865=ig['game']['load']('tutorial');
null==_0x20c865&&(_0x20c865=!0x1);
return _0x20c865;

},'mainMenuIn':function(){
var _0x4364c1=new Vector2(this['title']['pos']['x'],this['title']['pos']['y']);
this['title']['pos']['y']=0x3e8;
this['title']['pos']['x']=-0x3e8;
this['title']['tween']({
'pos':{
'x':_0x4364c1['x'],'y':_0x4364c1['y']
}
},0.8,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
ig['globalCanBeClicked']=!0x0;

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.menu')['requires']('impact.image','game.entities.controllers.menu-controller')['defines'](function(){
LevelMenu={
'entities':[{
'type':'EntityMenuController','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-sound')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSound=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'zIndex':0x2711,'size':{
'x':0xef,'y':0x4e
},'animSheet':new ig['AnimationSheet']('media/graphics/sprites/settings/sound-off-on.png',0xef,0x4e),'mutetest':!0x1,'name':'soundtest','init':function(_0x7b51a,_0x550c49,_0x5a7cb7){
this['parent'](_0x7b51a,_0x550c49,_0x5a7cb7);
ig['global']['wm']||(this['addAnim']('Unmute',0x1,[0x0]),this['addAnim']('Mute',0x1,[0x1]));

},'update':function(){
this['parent']();
this['hello']();

},'draw':function(){
this['parent']();
this['currentAnim']=0.5>ig['game']['getSoundVolume']()?this['anims']['Mute']:this['anims']['Unmute'];

},'offsetText':{
'x':0x0,'y':0x0
},'hello':function(){
var _0x2238be=!0x1;
ig['input']['state']('click')&&(this['isKeyDown1']=!0x0);
var _0x5be054=this['tween']({
'pos':{
'y':this['pos']['y']
},'offsetText':{
'y':-0x5
}
},0.05),_0x1a11d3=this['tween']({
'pos':{
'y':this['pos']['y']
},'offsetText':{
'y':0x0
}
},0.05,{
'onComplete':function(){
console['log']('pressed');
0.5>ig['game']['getSoundVolume']()?(console['log']('unmute'),ig['soundHandler']['unmuteSFX'](!0x0),this['mutetest']=!0x1,ig['game']['setSoundVolume'](0x1),ig['soundHandler']['sfxPlayer']['volume'](0x1)):(console['log']('mute'),ig['soundHandler']['muteSFX'](!0x0),this['mutetest']=!0x0,ig['game']['setSoundVolume'](0x0),ig['soundHandler']['sfxPlayer']['volume'](0x0));

}['bind'](this)
}),_0x5a2250=ig['game']['io']['mouse']['getPos']();
!ig['input']['state']('click')&&this['isKeyDown1']&&(this['isKeyDown1']=!0x1,_0x5a2250['x']>this['pos']['x']&&_0x5a2250['x']<this['pos']['x']+this['size']['x']&&(_0x5a2250['y']>this['pos']['y']&&_0x5a2250['y']<this['pos']['y']+this['size']['y'])&&(_0x2238be=!0x0));
_0x2238be&&(_0x5be054['chain'](_0x1a11d3),_0x5be054['start']());

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.test')['requires']('impact.entity')['defines'](function(){
EntityTest=ig['Entity']['extend']({
'zIndex':0x1869f,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'init':function(_0x18a75d,_0x38c999,_0x52e280){
this['parent'](_0x18a75d,_0x38c999,_0x52e280);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x4da962=ig['system']['context'];
_0x4da962['fillStyle']=this['color']['getHex']();
_0x4da962['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.test-control')['requires']('impact.entity','game.entities.test')['defines'](function(){
EntityTestControl=ig['Entity']['extend']({
'zIndex':0x1869f,'size':new Vector2(0x14,0x14),'testEnt':null,'tween':null,'init':function(_0x1b0cb2,_0x469451,_0x328a8c){
this['parent'](_0x1b0cb2,_0x469451,_0x328a8c);
ig['global']['wm']||(ig['game']['testControl']=this,this['initTestCase3'](),ig['game']['spawnEntity'](ig['FullscreenButton'],0x5,0x5,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
}));

},'ready':function(){
this['parent']();
console['log']('ready');

},'initTestCase1':function(){
this['initTestCase1Initialized']=!0x0;
this['testEnt']=ig['game']['spawnEntity'](EntityTest,0xc8,0xc8);
this['tweenSlow']=new ig['TweenDef'](this['testEnt']['pos'])['to']({
'x':0x64,'y':0x64
},0x7d0)['easing'](ig['Tween']['Easing']['Bounce']['EaseOut'])['interpolation'](ig['Tween']['Interpolation']['Bezier'])['repeat'](0x2)['yoyo'](!0x0);
this['tweenFast']=new ig['TweenDef'](this['testEnt']['pos'])['to']({
'x':0x12c,'y':0x12c
},0x1f4)['repeat'](0x4)['yoyo'](!0x0);
this['tweenSlow']['chain'](this['tweenFast']);
this['tweenFast']['chain'](this['tweenSlow']);
this['tweenFast']['start']();

},'initTestCase2':function(){
this['initTestCase2Initialized']=!0x0;
this['coordsTween']=new ig['TweenDef']({
'x':0x0,'y':0x0
})['to']({
'x':0x64,'y':0x64
},0x3e8)['easing'](ig['Tween']['Easing']['Bounce']['EaseInOut'])['onStart'](function(_0x520d49){
console['log']('Start',_0x520d49);
this['coordsTween']['pause']();

}['bind'](this))['onUpdate'](function(){
0.5<=this['coordsTween']['_currentElapsed']&&this['coordsTween']['stop']();

}['bind'](this))['onStop'](function(_0x445da9){
console['log']('Stop',_0x445da9);

}['bind'](this))['onComplete'](function(_0x266c10){
console['log']('Complete',_0x266c10);

}['bind'](this))['onPause'](function(_0x3a7097){
console['log']('Pause',_0x3a7097);
this['coordsTween']['resume']();

}['bind'](this))['onResume'](function(_0xf4a570){
console['log']('Resume',_0xf4a570);

}['bind'](this))['start']();

},'initTestCase3':function(){
this['initTestCase3Initialized']=!0x0;
this['spawnTweenEntity']();
this['spawnTweenControlButtons']();

},'initTestCase4':function(){
this['initTestCase4Initialized']=!0x0;
this['testEntityA']=ig['game']['spawnEntity'](EntityTest,0x1c2,0xc8,{
'control':this,'size':new Vector2(0x14,0x28)
});
this['testEntityB']=ig['game']['spawnEntity'](EntityTest,0x1db,0xc8,{
'control':this,'size':new Vector2(0x28,0x14)
});
this['testEntityB']['color']['r']=0xff;
this['testEntityB']['color']['g']=0x0;
this['testEntityB']['color']['b']=0x0;

},'spawnTweenEntity':function(){
this['tweenEntity']=ig['game']['spawnEntity'](EntityTest,0x37f,0x31,{
'control':this,'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
});
this['tweenControl']=new ig['TweenDef'](this['tweenEntity']['pos'])['to']({
'y':0x14a
},0x1388);

},'spawnTweenControlButtons':function(){
this['tweenControlButtons']={
'start':ig['game']['spawnEntity'](EntityButton,0x320,0x32,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),'stop':ig['game']['spawnEntity'](EntityButton,0x320,0x64,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),'pause':ig['game']['spawnEntity'](EntityButton,0x320,0x96,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),'resume':ig['game']['spawnEntity'](EntityButton,0x320,0xc8,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),'end':ig['game']['spawnEntity'](EntityButton,0x320,0xfa,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),'pGame':ig['game']['spawnEntity'](EntityButton,0x320,0x12c,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
})
};
this['setupTweenControlButtons']();

},'setupTweenControlButtons':function(){
var _0x1cefc5=null;
for(buttonKey in this['tweenControlButtons'])_0x1cefc5=this['tweenControlButtons'][buttonKey],_0x1cefc5['name']=buttonKey,_0x1cefc5['backgroundColor']=_0x1cefc5['color']['getStyle'](),_0x1cefc5['foregroundColor']=_0x1cefc5['color']['getInvertedColor']()['getStyle'](),_0x1cefc5['draw']=function(){
ig['system']['context']['fillStyle']=this['backgroundColor'];
ig['system']['context']['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
ig['system']['context']['fillStyle']=this['foregroundColor'];
ig['system']['context']['font']='18px\x20Arial';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](this['name'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']);

};
this['tweenControlButtons']['start']['clicked']=function(){
console['log']('start');
this['control']['tweenControl']['start']();

};
this['tweenControlButtons']['start']['clicking']=function(){

};
this['tweenControlButtons']['start']['released']=function(){

};
this['tweenControlButtons']['stop']['clicked']=function(){
console['log']('stop');
this['control']['tweenControl']['stop']();

};
this['tweenControlButtons']['stop']['clicking']=function(){

};
this['tweenControlButtons']['stop']['released']=function(){

};
this['tweenControlButtons']['pause']['clicked']=function(){
console['log']('pause');
this['control']['tweenControl']['pause']();

};
this['tweenControlButtons']['pause']['clicking']=function(){

};
this['tweenControlButtons']['pause']['released']=function(){

};
this['tweenControlButtons']['resume']['clicked']=function(){
console['log']('resume');
this['control']['tweenControl']['resume']();

};
this['tweenControlButtons']['resume']['clicking']=function(){

};
this['tweenControlButtons']['resume']['released']=function(){

};
this['tweenControlButtons']['end']['clicked']=function(){
console['log']('end');
this['control']['tweenControl']['end']();

};
this['tweenControlButtons']['end']['clicking']=function(){

};
this['tweenControlButtons']['end']['released']=function(){

};
this['tweenControlButtons']['pGame']['clicked']=function(){
ig['game']['pauseGame']();

};
this['tweenControlButtons']['pGame']['clicking']=function(){

};
this['tweenControlButtons']['pGame']['released']=function(){

};

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
!0x0===this['testCase3Initialized']&&this['drawTestCase3Info']();

},'drawTestCase3Info':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.test-desktop')['requires']('impact.image','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.buttons.button-sound','game.entities.test-control')['defines'](function(){
LevelTestDesktop={
'entities':[{
'type':'EntityBrandingLogoPlaceholder','x':0x128,'y':0x18c,'settings':{
'div_layer_name':'layer_mainmenu','centralize':'true'
}
},{
'type':'EntityButtonMoreGames','x':0x244,'y':0x11c,'settings':{
'div_layer_name':'layer_moregames_mainmenu'
}
},{
'type':'EntityPointer','x':0x260,'y':0x78
},{
'type':'EntityButtonSound','x':0x14c,'y':0x11c
},{
'type':'EntityTestControl','x':0x0,'y':0x0
}],'layer':[{
'name':'background','width':0x10,'height':0x9,'linkWithCollision':!0x1,'visible':0x1,'tilesetName':'media/graphics/backgrounds/desktop/background.jpg','repeat':!0x1,'preRender':!0x0,'distance':'1','tilesize':0x3c,'foreground':!0x1,'data':[[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa,0xb,0xc,0xd,0xe,0xf,0x10],[0x11,0x12,0x13,0x14,0x15,0x16,0x17,0x18,0x19,0x1a,0x1b,0x1c,0x1d,0x1e,0x1f,0x20],[0x21,0x22,0x23,0x24,0x25,0x26,0x27,0x28,0x29,0x2a,0x2b,0x2c,0x2d,0x2e,0x2f,0x30],[0x31,0x32,0x33,0x34,0x35,0x36,0x37,0x38,0x39,0x3a,0x3b,0x3c,0x3d,0x3e,0x3f,0x40],[0x41,0x42,0x43,0x44,0x45,0x46,0x47,0x48,0x49,0x4a,0x4b,0x4c,0x4d,0x4e,0x4f,0x50],[0x51,0x52,0x53,0x54,0x55,0x56,0x57,0x58,0x59,0x5a,0x5b,0x5c,0x5d,0x5e,0x5f,0x60],[0x61,0x62,0x63,0x64,0x65,0x66,0x67,0x68,0x69,0x6a,0x6b,0x6c,0x6d,0x6e,0x6f,0x70],[0x71,0x72,0x73,0x74,0x75,0x76,0x77,0x78,0x79,0x7a,0x7b,0x7c,0x7d,0x7e,0x7f,0x80],[0x81,0x82,0x83,0x84,0x85,0x86,0x87,0x88,0x89,0x8a,0x8b,0x8c,0x8d,0x8e,0x8f,0x90]]
}]
};
LevelTestDesktopResources=[new ig['Image']('media/graphics/backgrounds/desktop/background.jpg')];

});
ig['baked']=!0x0;
ig['module']('game.levels.test-mobile')['requires']('impact.image','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.buttons.button-sound','game.entities.test-control')['defines'](function(){
LevelTestMobile={
'entities':[{
'type':'EntityBrandingLogoPlaceholder','x':0xd8,'y':0x224,'settings':{
'div_layer_name':'layer_mainmenu','centralize':'true'
}
},{
'type':'EntityButtonMoreGames','x':0xee,'y':0x271,'settings':{
'div_layer_name':'layer_moregames_mainmenu'
}
},{
'type':'EntityPointer','x':0x1bc,'y':0xc0
},{
'type':'EntityButtonSound','x':0xf5,'y':0x1ea
},{
'type':'EntityTestControl','x':0x0,'y':0x0
}],'layer':[{
'name':'background','width':0x9,'height':0x10,'linkWithCollision':!0x1,'visible':0x1,'tilesetName':'media/graphics/backgrounds/mobile/background.jpg','repeat':!0x1,'preRender':!0x0,'distance':'1','tilesize':0x3c,'foreground':!0x1,'data':[[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9],[0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12],[0x13,0x14,0x15,0x16,0x17,0x18,0x19,0x1a,0x1b],[0x1c,0x1d,0x1e,0x1f,0x20,0x21,0x22,0x23,0x24],[0x25,0x26,0x27,0x28,0x29,0x2a,0x2b,0x2c,0x2d],[0x2e,0x2f,0x30,0x31,0x32,0x33,0x34,0x35,0x36],[0x37,0x38,0x39,0x3a,0x3b,0x3c,0x3d,0x3e,0x3f],[0x40,0x41,0x42,0x43,0x44,0x45,0x46,0x47,0x48],[0x49,0x4a,0x4b,0x4c,0x4d,0x4e,0x4f,0x50,0x51],[0x52,0x53,0x54,0x55,0x56,0x57,0x58,0x59,0x5a],[0x5b,0x5c,0x5d,0x5e,0x5f,0x60,0x61,0x62,0x63],[0x64,0x65,0x66,0x67,0x68,0x69,0x6a,0x6b,0x6c],[0x6d,0x6e,0x6f,0x70,0x71,0x72,0x73,0x74,0x75],[0x76,0x77,0x78,0x79,0x7a,0x7b,0x7c,0x7d,0x7e],[0x7f,0x80,0x81,0x82,0x83,0x84,0x85,0x86,0x87],[0x88,0x89,0x8a,0x8b,0x8c,0x8d,0x8e,0x8f,0x90]]
}]
};
LevelTestMobileResources=[new ig['Image']('media/graphics/backgrounds/mobile/background.jpg')];

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.nimpact','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.game','game.levels.menu','game.levels.test-desktop','game.levels.test-mobile')['defines'](function(){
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
'name':'MJS-Heli-Battle','version':'1.0.0','frameworkVersion':'1.0.13','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['finalize']();
ig['input']['bind'](ig['KEY']['SPACE'],'fly');
var _0x38f82b=ig['game']['getMusicVolume']();
var _0x50b96f=ig['game']['getSoundVolume']();
ig['soundHandler']['bgmPlayer']['volume'](_0x38f82b);
ig['soundHandler']['sfxPlayer']['volume'](_0x50b96f);

},'initData':function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x227cf9=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x227cf9,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x227cf9);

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

}catch(_0x39dfb0){
console['log'](_0x39dfb0);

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

}catch(_0x5800c4){
console['log'](_0x5800c4);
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

},'showOverlay':function(_0x37d231){
for(i=0x0;
i<_0x37d231['length'];
i++){
if($('#'+_0x37d231[i]))$('#'+_0x37d231[i])['show']();
if(document['getElementById'](_0x37d231[i]))document['getElementById'](_0x37d231[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x3602fd){
for(i=0x0;
i<_0x3602fd['length'];
i++){
if($('#'+_0x3602fd[i]))$('#'+_0x3602fd[i])['hide']();
if(document['getElementById'](_0x3602fd[i]))document['getElementById'](_0x3602fd[i])['style']['visibility']='hidden';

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
for(var _0x279c6f=0x0;
_0x279c6f<this['entities']['length'];
_0x279c6f++){
if(this['entities'][_0x279c6f]['ignorePause']){
this['entities'][_0x279c6f]['update']();

}
}
},'checkWhilePaused':function(){
var _0x5e58e1={

};
for(var _0x57ba2f=0x0;
_0x57ba2f<this['entities']['length'];
_0x57ba2f++){
var _0xba472f=this['entities'][_0x57ba2f];
if(_0xba472f['ignorePause']){
if(_0xba472f['type']==ig['Entity']['TYPE']['NONE']&&_0xba472f['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0xba472f['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x7e37ad={

},_0xbf2550=Math['floor'](_0xba472f['pos']['x']/this['cellSize']),_0x58b502=Math['floor'](_0xba472f['pos']['y']/this['cellSize']),_0x22adb3=Math['floor']((_0xba472f['pos']['x']+_0xba472f['size']['x'])/this['cellSize'])+0x1,_0x455189=Math['floor']((_0xba472f['pos']['y']+_0xba472f['size']['y'])/this['cellSize'])+0x1;
for(var _0x41fe30=_0xbf2550;
_0x41fe30<_0x22adb3;
_0x41fe30++){
for(var _0x35ce2b=_0x58b502;
_0x35ce2b<_0x455189;
_0x35ce2b++){
if(!_0x5e58e1[_0x41fe30]){
_0x5e58e1[_0x41fe30]={

};
_0x5e58e1[_0x41fe30][_0x35ce2b]=[_0xba472f];

}else if(!_0x5e58e1[_0x41fe30][_0x35ce2b]){
_0x5e58e1[_0x41fe30][_0x35ce2b]=[_0xba472f];

}else{
var _0x1111f5=_0x5e58e1[_0x41fe30][_0x35ce2b];
for(var _0x5602d8=0x0;
_0x5602d8<_0x1111f5['length'];
_0x5602d8++){
if(_0xba472f['touches'](_0x1111f5[_0x5602d8])&&!_0x7e37ad[_0x1111f5[_0x5602d8]['id']]){
_0x7e37ad[_0x1111f5[_0x5602d8]['id']]=!![];
ig['Entity']['checkPair'](_0xba472f,_0x1111f5[_0x5602d8]);

}
}_0x1111f5['push'](_0xba472f);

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

},'clearCanvas':function(_0x1b118b,_0x1e64f5,_0x1768e2){
var _0x28a12c=_0x1b118b['canvas'];
_0x1b118b['clearRect'](0x0,0x0,_0x1e64f5,_0x1768e2);
_0x28a12c['style']['display']='none';
_0x28a12c['offsetHeight'];
_0x28a12c['style']['display']='inherit';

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
},'debugCL':function(_0x99b245){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x99b245);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x99b245);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x99b245);

}this['debugLine']++;

}console['log'](_0x99b245);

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
},'gotoGame':function(){
ig['game']['director']['jumpTo'](LevelGame);

},'setSoundVolume':function(_0x58caaa){
ig['game']['save']('sound',_0x58caaa);

},'getSoundVolume':function(){
var _0x28cd36=ig['game']['load']('sound');
if(_0x28cd36==null)_0x28cd36=0x1;
return _0x28cd36;

},'setMusicVolume':function(_0x5abf8b){
ig['game']['save']('music',_0x5abf8b);

},'getMusicVolume':function(){
var _0x4bbf5c=ig['game']['load']('music');
if(_0x4bbf5c==null)_0x4bbf5c=0x1;
return _0x4bbf5c;

}
});
ig['domHandler']=null;
ig['domHandler']=new ig['DomHandler']();
ig['domHandler']['forcedDeviceDetection']();
ig['domHandler']['forcedDeviceRotation']();
ig['apiHandler']=new ig['ApiHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x5f1854=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x5f1854,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x5f1854,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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
